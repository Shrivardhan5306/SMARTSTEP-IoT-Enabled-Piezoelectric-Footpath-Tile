const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const auth = require('../middleware/auth');
const { body, validationResult, param } = require('express-validator');

const router = express.Router();

// Get all devices for authenticated user
router.get('/devices', auth, async (req, res) => {
  try {
    const [devices] = await pool.execute(`
      SELECT 
        d.device_id,
        d.name,
        d.location,
        d.is_active,
        d.last_seen,
        d.firmware_version,
        COALESCE(sd.step_count, 0) as current_steps,
        COALESCE(sd.battery_voltage, 0) as current_voltage,
        COALESCE(sd.energy_generated, 0) as current_energy,
        COALESCE(sd.temperature, 0) as current_temperature,
        COALESCE(sd.pressure, 0) as current_pressure,
        sd.timestamp as last_data_timestamp
      FROM devices d
      LEFT JOIN sensor_data sd ON d.device_id = sd.device_id 
        AND sd.timestamp = (
          SELECT MAX(timestamp) 
          FROM sensor_data 
          WHERE device_id = d.device_id
        )
      WHERE d.user_id = ?
      ORDER BY d.name
    `, [req.user.id]);

    res.json({
      success: true,
      devices
    });
  } catch (error) {
    console.error('Get devices error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch devices'
    });
  }
});

// Get sensor data for a specific device (last 24 hours)
router.get('/devices/:deviceId/data', 
  param('deviceId').notEmpty().withMessage('Device ID is required'),
  auth, 
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { deviceId } = req.params;

      // Verify device belongs to user
      const [deviceCheck] = await pool.execute(
        'SELECT id FROM devices WHERE device_id = ? AND user_id = ?',
        [deviceId, req.user.id]
      );

      if (deviceCheck.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Device not found or access denied'
        });
      }

      // Get sensor data for last 24 hours
      const [sensorData] = await pool.execute(`
        SELECT 
          step_count,
          battery_voltage,
          energy_generated,
          temperature,
          pressure,
          timestamp
        FROM sensor_data 
        WHERE device_id = ? 
          AND timestamp >= DATE_SUB(NOW(), INTERVAL 24 HOUR)
        ORDER BY timestamp ASC
      `, [deviceId]);

      res.json({
        success: true,
        device_id: deviceId,
        data: sensorData
      });
    } catch (error) {
      console.error('Get sensor data error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch sensor data'
      });
    }
  }
);

// Get daily analytics for a device
router.get('/devices/:deviceId/analytics',
  param('deviceId').notEmpty().withMessage('Device ID is required'),
  auth,
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { deviceId } = req.params;
      const days = parseInt(req.query.days) || 7; // Default to 7 days

      // Verify device belongs to user
      const [deviceCheck] = await pool.execute(
        'SELECT id FROM devices WHERE device_id = ? AND user_id = ?',
        [deviceId, req.user.id]
      );

      if (deviceCheck.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Device not found or access denied'
        });
      }

      // Get daily analytics
      const [analytics] = await pool.execute(`
        SELECT 
          date,
          total_steps,
          total_energy,
          avg_voltage,
          max_voltage,
          min_voltage,
          avg_temperature,
          peak_activity_hour
        FROM daily_analytics 
        WHERE device_id = ? 
          AND date >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
        ORDER BY date DESC
      `, [deviceId, days]);

      res.json({
        success: true,
        device_id: deviceId,
        analytics
      });
    } catch (error) {
      console.error('Get analytics error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch analytics'
      });
    }
  }
);

// Get LED settings for a device
router.get('/devices/:deviceId/led',
  param('deviceId').notEmpty().withMessage('Device ID is required'),
  auth,
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { deviceId } = req.params;

      // Verify device belongs to user
      const [deviceCheck] = await pool.execute(
        'SELECT id FROM devices WHERE device_id = ? AND user_id = ?',
        [deviceId, req.user.id]
      );

      if (deviceCheck.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Device not found or access denied'
        });
      }

      // Get LED settings
      const [ledSettings] = await pool.execute(`
        SELECT 
          led_mode,
          brightness,
          color_r,
          color_g,
          color_b,
          blink_interval,
          updated_at
        FROM led_settings 
        WHERE device_id = ?
      `, [deviceId]);

      if (ledSettings.length === 0) {
        // Create default LED settings if none exist
        await pool.execute(`
          INSERT INTO led_settings (device_id, led_mode, brightness, color_r, color_g, color_b)
          VALUES (?, 'off', 100, 0, 255, 0)
        `, [deviceId]);

        return res.json({
          success: true,
          led_settings: {
            led_mode: 'off',
            brightness: 100,
            color_r: 0,
            color_g: 255,
            color_b: 0,
            blink_interval: 1000
          }
        });
      }

      res.json({
        success: true,
        led_settings: ledSettings[0]
      });
    } catch (error) {
      console.error('Get LED settings error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch LED settings'
      });
    }
  }
);

// Update LED settings for a device
router.put('/devices/:deviceId/led',
  param('deviceId').notEmpty().withMessage('Device ID is required'),
  body('led_mode').isIn(['off', 'on', 'blink', 'pulse', 'rainbow']).withMessage('Invalid LED mode'),
  body('brightness').isInt({ min: 0, max: 100 }).withMessage('Brightness must be 0-100'),
  body('color_r').isInt({ min: 0, max: 255 }).withMessage('Red value must be 0-255'),
  body('color_g').isInt({ min: 0, max: 255 }).withMessage('Green value must be 0-255'),
  body('color_b').isInt({ min: 0, max: 255 }).withMessage('Blue value must be 0-255'),
  body('blink_interval').optional().isInt({ min: 100, max: 10000 }).withMessage('Blink interval must be 100-10000ms'),
  auth,
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { deviceId } = req.params;
      const { led_mode, brightness, color_r, color_g, color_b, blink_interval = 1000 } = req.body;

      // Verify device belongs to user
      const [deviceCheck] = await pool.execute(
        'SELECT id FROM devices WHERE device_id = ? AND user_id = ?',
        [deviceId, req.user.id]
      );

      if (deviceCheck.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Device not found or access denied'
        });
      }

      // Update or insert LED settings
      await pool.execute(`
        INSERT INTO led_settings (device_id, led_mode, brightness, color_r, color_g, color_b, blink_interval)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          led_mode = VALUES(led_mode),
          brightness = VALUES(brightness),
          color_r = VALUES(color_r),
          color_g = VALUES(color_g),
          color_b = VALUES(color_b),
          blink_interval = VALUES(blink_interval),
          updated_at = CURRENT_TIMESTAMP
      `, [deviceId, led_mode, brightness, color_r, color_g, color_b, blink_interval]);

      res.json({
        success: true,
        message: 'LED settings updated successfully',
        led_settings: {
          led_mode,
          brightness,
          color_r,
          color_g,
          color_b,
          blink_interval
        }
      });
    } catch (error) {
      console.error('Update LED settings error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update LED settings'
      });
    }
  }
);

// Add new sensor data (for ESP32 to post data)
router.post('/devices/:deviceId/data',
  param('deviceId').notEmpty().withMessage('Device ID is required'),
  body('step_count').isInt({ min: 0 }).withMessage('Step count must be a positive integer'),
  body('battery_voltage').isFloat({ min: 0, max: 5 }).withMessage('Battery voltage must be 0-5V'),
  body('energy_generated').isFloat({ min: 0 }).withMessage('Energy generated must be positive'),
  body('temperature').optional().isFloat().withMessage('Temperature must be a number'),
  body('pressure').optional().isFloat({ min: 0 }).withMessage('Pressure must be positive'),
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { deviceId } = req.params;
      const { step_count, battery_voltage, energy_generated, temperature, pressure } = req.body;

      // Check if device exists
      const [deviceCheck] = await pool.execute(
        'SELECT id FROM devices WHERE device_id = ?',
        [deviceId]
      );

      if (deviceCheck.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Device not found'
        });
      }

      // Insert sensor data
      await pool.execute(`
        INSERT INTO sensor_data (device_id, step_count, battery_voltage, energy_generated, temperature, pressure)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [deviceId, step_count, battery_voltage, energy_generated, temperature || null, pressure || null]);

      // Update device last_seen
      await pool.execute(
        'UPDATE devices SET last_seen = CURRENT_TIMESTAMP WHERE device_id = ?',
        [deviceId]
      );

      res.json({
        success: true,
        message: 'Sensor data recorded successfully'
      });
    } catch (error) {
      console.error('Add sensor data error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to record sensor data'
      });
    }
  }
);

// Get hourly energy data for charts (last 24 hours)
router.get('/devices/:deviceId/hourly',
  param('deviceId').notEmpty().withMessage('Device ID is required'),
  auth,
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { deviceId } = req.params;

      // Verify device belongs to user
      const [deviceCheck] = await pool.execute(
        'SELECT id FROM devices WHERE device_id = ? AND user_id = ?',
        [deviceId, req.user.id]
      );

      if (deviceCheck.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Device not found or access denied'
        });
      }

      // Get hourly data for the last 24 hours
      const [hourlyData] = await pool.execute(`
        SELECT 
          DATE_FORMAT(timestamp, '%H:00') as time,
          MAX(energy_generated) as energy,
          MAX(step_count) as steps,
          AVG(battery_voltage) as voltage
        FROM sensor_data 
        WHERE device_id = ? 
          AND timestamp >= DATE_SUB(NOW(), INTERVAL 24 HOUR)
        GROUP BY DATE_FORMAT(timestamp, '%Y-%m-%d %H')
        ORDER BY time
      `, [deviceId]);

      res.json({
        success: true,
        device_id: deviceId,
        hourly_data: hourlyData
      });
    } catch (error) {
      console.error('Get hourly data error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch hourly data'
      });
    }
  }
);

module.exports = router;