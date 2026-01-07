// Firebase IoT Service for SMARTSTEP devices
// This replaces the MySQL-based IoT service with Firebase Realtime Database

import { ref, set, get, update, query, orderByChild, limitToLast, push, onValue, off } from 'firebase/database';
import { database, auth } from '../config/firebase';

export interface Device {
  device_id: string;
  name: string;
  location: string;
  is_active: boolean;
  last_seen: string;
  firmware_version: string;
  user_id: string;
  current_steps: number;
  current_voltage: number;
  current_energy: number;
  current_temperature: number;
  current_pressure: number;
  last_data_timestamp: string;
}

export interface SensorData {
  step_count: number;
  battery_voltage: number;
  energy_generated: number;
  temperature: number;
  pressure: number;
  timestamp: string;
}

export interface DailyAnalytics {
  date: string;
  total_steps: number;
  total_energy: number;
  avg_voltage: number;
  max_voltage: number;
  min_voltage: number;
  avg_temperature: number;
  peak_activity_hour: number;
}

export interface LEDSettings {
  led_mode: 'off' | 'on' | 'blink' | 'pulse' | 'rainbow';
  brightness: number; // 0-100
  color_r: number;    // 0-255
  color_g: number;    // 0-255
  color_b: number;    // 0-255
  blink_interval: number; // milliseconds
}

export interface HourlyData {
  time: string;
  energy: number;
  steps: number;
  voltage: number;
}

export class FirebaseIoTService {
  private static getCurrentUserId(): string {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('Authentication required');
    }
    return user.uid;
  }

  // Register a new device
  static async registerDevice(deviceId: string, deviceInfo: {
    name: string;
    location: string;
    firmware_version: string;
  }): Promise<{ success: boolean; message?: string }> {
    try {
      const userId = this.getCurrentUserId();
      const deviceRef = ref(database, `devices/${deviceId}`);
      
      await set(deviceRef, {
        device_id: deviceId,
        user_id: userId,
        name: deviceInfo.name,
        location: deviceInfo.location,
        firmware_version: deviceInfo.firmware_version,
        is_active: true,
        last_seen: new Date().toISOString(),
        created_at: new Date().toISOString()
      });

      // Initialize default LED settings
      const ledRef = ref(database, `devices/${deviceId}/led_settings`);
      await set(ledRef, {
        led_mode: 'off',
        brightness: 100,
        color_r: 0,
        color_g: 255,
        color_b: 0,
        blink_interval: 1000
      });

      return {
        success: true,
        message: 'Device registered successfully'
      };
    } catch (error: any) {
      console.error('Register device error:', error);
      return {
        success: false,
        message: error.message || 'Failed to register device'
      };
    }
  }

  // Get all devices for current user
  static async getDevices(): Promise<{ success: boolean; devices?: Device[]; message?: string }> {
    try {
      const userId = this.getCurrentUserId();
      const devicesRef = ref(database, 'devices');
      const snapshot = await get(devicesRef);

      if (!snapshot.exists()) {
        return {
          success: true,
          devices: []
        };
      }

      const devices: Device[] = [];
      snapshot.forEach((childSnapshot) => {
        const device = childSnapshot.val();
        if (device.user_id === userId) {
          // Get current sensor data
          const current = device.current || {};
          devices.push({
            device_id: device.device_id,
            name: device.name,
            location: device.location,
            is_active: device.is_active,
            last_seen: device.last_seen,
            firmware_version: device.firmware_version,
            user_id: device.user_id,
            current_steps: current.step_count || 0,
            current_voltage: current.battery_voltage || 0,
            current_energy: current.energy_generated || 0,
            current_temperature: current.temperature || 0,
            current_pressure: current.pressure || 0,
            last_data_timestamp: current.timestamp || ''
          });
        }
      });

      return {
        success: true,
        devices
      };
    } catch (error: any) {
      console.error('Get devices error:', error);
      return {
        success: false,
        message: error.message || 'Failed to fetch devices'
      };
    }
  }

  // Get sensor data for a device (last 24 hours)
  static async getDeviceData(deviceId: string): Promise<{ success: boolean; data?: SensorData[]; message?: string }> {
    try {
      const sensorDataRef = ref(database, `sensor_data/${deviceId}`);
      const snapshot = await get(sensorDataRef);

      if (!snapshot.exists()) {
        return {
          success: true,
          data: []
        };
      }

      const data: SensorData[] = [];
      const now = new Date().getTime();
      const oneDayAgo = now - (24 * 60 * 60 * 1000);

      snapshot.forEach((childSnapshot) => {
        const reading = childSnapshot.val();
        const timestamp = new Date(reading.timestamp).getTime();
        
        if (timestamp >= oneDayAgo) {
          data.push(reading);
        }
      });

      // Sort by timestamp
      data.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

      return {
        success: true,
        data
      };
    } catch (error: any) {
      console.error('Get device data error:', error);
      return {
        success: false,
        message: error.message || 'Failed to fetch sensor data'
      };
    }
  }

  // Get daily analytics for a device
  static async getDeviceAnalytics(deviceId: string, days: number = 7): Promise<{ success: boolean; analytics?: DailyAnalytics[]; message?: string }> {
    try {
      const analyticsRef = ref(database, `analytics/${deviceId}`);
      const snapshot = await get(analyticsRef);

      if (!snapshot.exists()) {
        return {
          success: true,
          analytics: []
        };
      }

      const analytics: DailyAnalytics[] = [];
      const now = new Date();
      const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));

      snapshot.forEach((childSnapshot) => {
        const data = childSnapshot.val();
        const date = new Date(data.date);
        
        if (date >= startDate) {
          analytics.push(data);
        }
      });

      // Sort by date descending
      analytics.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      return {
        success: true,
        analytics
      };
    } catch (error: any) {
      console.error('Get analytics error:', error);
      return {
        success: false,
        message: error.message || 'Failed to fetch analytics'
      };
    }
  }

  // Get hourly energy data for charts
  static async getHourlyData(deviceId: string): Promise<{ success: boolean; hourly_data?: HourlyData[]; message?: string }> {
    try {
      const sensorDataRef = ref(database, `sensor_data/${deviceId}`);
      const snapshot = await get(sensorDataRef);

      if (!snapshot.exists()) {
        return {
          success: true,
          hourly_data: []
        };
      }

      // Group data by hour
      const hourlyMap = new Map<string, { energy: number; steps: number; voltages: number[]; count: number }>();
      const now = new Date().getTime();
      const oneDayAgo = now - (24 * 60 * 60 * 1000);

      snapshot.forEach((childSnapshot) => {
        const reading = childSnapshot.val();
        const timestamp = new Date(reading.timestamp).getTime();
        
        if (timestamp >= oneDayAgo) {
          const date = new Date(reading.timestamp);
          const hourKey = `${date.getHours().toString().padStart(2, '0')}:00`;
          
          if (!hourlyMap.has(hourKey)) {
            hourlyMap.set(hourKey, { energy: 0, steps: 0, voltages: [], count: 0 });
          }
          
          const hourData = hourlyMap.get(hourKey)!;
          hourData.energy = Math.max(hourData.energy, reading.energy_generated || 0);
          hourData.steps = Math.max(hourData.steps, reading.step_count || 0);
          hourData.voltages.push(reading.battery_voltage || 0);
          hourData.count++;
        }
      });

      // Convert to array and calculate averages
      const hourly_data: HourlyData[] = Array.from(hourlyMap.entries()).map(([time, data]) => ({
        time,
        energy: data.energy,
        steps: data.steps,
        voltage: data.voltages.reduce((a, b) => a + b, 0) / data.voltages.length
      }));

      // Sort by time
      hourly_data.sort((a, b) => a.time.localeCompare(b.time));

      return {
        success: true,
        hourly_data
      };
    } catch (error: any) {
      console.error('Get hourly data error:', error);
      return {
        success: false,
        message: error.message || 'Failed to fetch hourly data'
      };
    }
  }

  // Get LED settings for a device
  static async getLEDSettings(deviceId: string): Promise<{ success: boolean; led_settings?: LEDSettings; message?: string }> {
    try {
      const ledRef = ref(database, `devices/${deviceId}/led_settings`);
      const snapshot = await get(ledRef);

      if (!snapshot.exists()) {
        // Return default settings
        return {
          success: true,
          led_settings: {
            led_mode: 'off',
            brightness: 100,
            color_r: 0,
            color_g: 255,
            color_b: 0,
            blink_interval: 1000
          }
        };
      }

      return {
        success: true,
        led_settings: snapshot.val()
      };
    } catch (error: any) {
      console.error('Get LED settings error:', error);
      return {
        success: false,
        message: error.message || 'Failed to fetch LED settings'
      };
    }
  }

  // Update LED settings for a device (ESP32 will listen to this)
  static async updateLEDSettings(deviceId: string, settings: LEDSettings): Promise<{ success: boolean; message?: string }> {
    try {
      const ledRef = ref(database, `devices/${deviceId}/led_settings`);
      await set(ledRef, {
        ...settings,
        updated_at: new Date().toISOString()
      });

      return {
        success: true,
        message: 'LED settings updated successfully'
      };
    } catch (error: any) {
      console.error('Update LED settings error:', error);
      return {
        success: false,
        message: error.message || 'Failed to update LED settings'
      };
    }
  }

  // Add sensor data (for ESP32 devices to post data)
  static async addSensorData(deviceId: string, data: {
    step_count: number;
    battery_voltage: number;
    energy_generated: number;
    temperature?: number;
    pressure?: number;
  }): Promise<{ success: boolean; message?: string }> {
    try {
      const timestamp = new Date().toISOString();
      
      // Add to sensor_data with timestamp as key
      const sensorDataRef = ref(database, `sensor_data/${deviceId}/${Date.now()}`);
      await set(sensorDataRef, {
        step_count: data.step_count,
        battery_voltage: data.battery_voltage,
        energy_generated: data.energy_generated,
        temperature: data.temperature || 0,
        pressure: data.pressure || 0,
        timestamp
      });

      // Update current values in device
      const currentRef = ref(database, `devices/${deviceId}/current`);
      await set(currentRef, {
        step_count: data.step_count,
        battery_voltage: data.battery_voltage,
        energy_generated: data.energy_generated,
        temperature: data.temperature || 0,
        pressure: data.pressure || 0,
        timestamp
      });

      // Update device last_seen
      const deviceRef = ref(database, `devices/${deviceId}`);
      await update(deviceRef, {
        last_seen: timestamp
      });

      return {
        success: true,
        message: 'Sensor data recorded successfully'
      };
    } catch (error: any) {
      console.error('Add sensor data error:', error);
      return {
        success: false,
        message: error.message || 'Failed to record sensor data'
      };
    }
  }

  // Real-time listener for device updates (for live dashboard)
  static onDeviceUpdate(deviceId: string, callback: (data: any) => void): () => void {
    const currentRef = ref(database, `devices/${deviceId}/current`);
    onValue(currentRef, (snapshot) => {
      if (snapshot.exists()) {
        callback(snapshot.val());
      }
    });

    // Return unsubscribe function
    return () => off(currentRef);
  }

  // Real-time listener for LED settings (for ESP32)
  static onLEDSettingsUpdate(deviceId: string, callback: (settings: LEDSettings) => void): () => void {
    const ledRef = ref(database, `devices/${deviceId}/led_settings`);
    onValue(ledRef, (snapshot) => {
      if (snapshot.exists()) {
        callback(snapshot.val());
      }
    });

    // Return unsubscribe function
    return () => off(ledRef);
  }

  // Get current device status (primary device or first device)
  static async getCurrentDeviceStatus(): Promise<Device | null> {
    try {
      const response = await this.getDevices();
      if (response.success && response.devices && response.devices.length > 0) {
        // Return the first active device or just the first device
        return response.devices.find(d => d.is_active) || response.devices[0];
      }
      return null;
    } catch (error) {
      console.error('Get current device status error:', error);
      return null;
    }
  }

  // Get dashboard summary data
  static async getDashboardSummary(): Promise<{
    currentDevice: Device | null;
    todaySteps: number;
    currentVoltage: number;
    todayEnergy: number;
    hourlyData: HourlyData[];
  }> {
    try {
      const device = await this.getCurrentDeviceStatus();
      
      if (!device) {
        return {
          currentDevice: null,
          todaySteps: 0,
          currentVoltage: 0,
          todayEnergy: 0,
          hourlyData: []
        };
      }

      const hourlyResponse = await this.getHourlyData(device.device_id);
      
      return {
        currentDevice: device,
        todaySteps: device.current_steps,
        currentVoltage: device.current_voltage,
        todayEnergy: device.current_energy,
        hourlyData: hourlyResponse.hourly_data || []
      };
    } catch (error) {
      console.error('Get dashboard summary error:', error);
      return {
        currentDevice: null,
        todaySteps: 0,
        currentVoltage: 0,
        todayEnergy: 0,
        hourlyData: []
      };
    }
  }
}
