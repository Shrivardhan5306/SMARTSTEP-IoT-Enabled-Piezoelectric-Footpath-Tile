-- SMARTSTEP IoT Energy Harvesting Database Setup
-- Run this script to create the database and tables

-- Create database
CREATE DATABASE IF NOT EXISTS smartstepdb;
USE smartstepdb;

-- Drop existing tables if they exist (for clean setup)
DROP TABLE IF EXISTS daily_analytics;
DROP TABLE IF EXISTS led_settings;
DROP TABLE IF EXISTS sensor_data;
DROP TABLE IF EXISTS devices;
DROP TABLE IF EXISTS google_users;
DROP TABLE IF EXISTS users;

-- Users table for email/password authentication
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL, -- Hashed password
  name VARCHAR(255) NOT NULL,
  avatar_url TEXT, -- Profile picture URL
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Separate table for Google OAuth users
CREATE TABLE google_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  google_id VARCHAR(255) UNIQUE NOT NULL, -- Google OAuth ID
  avatar_url TEXT, -- Profile picture URL from Google
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- IoT Devices table (ESP32 tiles)
CREATE TABLE devices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  device_id VARCHAR(100) UNIQUE NOT NULL, -- ESP32 unique identifier
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  user_id INT NOT NULL,
  user_type ENUM('regular', 'google') DEFAULT 'regular', -- Identifies user table
  is_active BOOLEAN DEFAULT TRUE,
  last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  firmware_version VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_user_type_id (user_type, user_id)
);

-- Sensor Data table (step count, voltage, energy)
CREATE TABLE sensor_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  device_id VARCHAR(100) NOT NULL,
  step_count INT DEFAULT 0,
  battery_voltage DECIMAL(5,2), -- e.g., 3.70V
  energy_generated DECIMAL(8,3), -- Joules, e.g., 21.456J
  temperature DECIMAL(5,2), -- Celsius
  pressure DECIMAL(10,2), -- kPa (tile pressure)
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_device_timestamp (device_id, timestamp),
  INDEX idx_timestamp (timestamp)
);

-- LED Control Settings table
CREATE TABLE led_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  device_id VARCHAR(100) NOT NULL,
  led_mode ENUM('off', 'on', 'blink', 'pulse', 'rainbow') DEFAULT 'off',
  brightness TINYINT UNSIGNED DEFAULT 100, -- 0-100%
  color_r TINYINT UNSIGNED DEFAULT 0,     -- RGB values 0-255
  color_g TINYINT UNSIGNED DEFAULT 255,
  color_b TINYINT UNSIGNED DEFAULT 0,
  blink_interval INT DEFAULT 1000,        -- milliseconds
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_device_id (device_id)
);

-- Daily Analytics table (pre-computed daily summaries)
CREATE TABLE daily_analytics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  device_id VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  total_steps INT DEFAULT 0,
  total_energy DECIMAL(10,3) DEFAULT 0, -- Total energy generated that day
  avg_voltage DECIMAL(5,2),
  max_voltage DECIMAL(5,2),
  min_voltage DECIMAL(5,2),
  avg_temperature DECIMAL(5,2),
  peak_activity_hour TINYINT, -- Hour of day with most activity (0-23)
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_device_date (device_id, date),
  INDEX idx_device_date (device_id, date)
);

-- Add indexes for better performance  
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_google_users_email ON google_users(email);
CREATE INDEX idx_google_users_google_id ON google_users(google_id);
CREATE INDEX idx_devices_user ON devices(user_id);
CREATE INDEX idx_sensor_device ON sensor_data(device_id);

-- Insert sample regular users for testing (password is 'password123' hashed with bcrypt)
INSERT INTO users (email, password, name) VALUES 
('admin@smartstep.com', '$2b$10$rX8K1VNm8bHJ4iGdK3WF9.WYc7bHj9y6vXGcB8oZpWxLs1nBfN2YG', 'SMARTSTEP Admin'),
('user@smartstep.com', '$2b$10$rX8K1VNm8bHJ4iGdK3WF9.WYc7bHj9y6vXGcB8oZpWxLs1nBfN2YG', 'Test User'),
('demo@smartstep.com', '$2b$10$rX8K1VNm8bHJ4iGdK3WF9.WYc7bHj9y6vXGcB8oZpWxLs1nBfN2YG', 'Demo User');

-- Insert sample Google users for testing
INSERT INTO google_users (email, name, google_id, avatar_url) VALUES 
('googleuser@gmail.com', 'Google Test User', '123456789012345678901', 'https://lh3.googleusercontent.com/a/default-user'),
('admin.google@smartstep.com', 'Google Admin', '987654321098765432109', 'https://lh3.googleusercontent.com/a/google-admin');

-- Insert sample IoT devices (mix of regular and Google users)
INSERT INTO devices (device_id, name, location, user_id, user_type, firmware_version) VALUES 
('ESP32-TILE-001', 'Main Entrance Tile', 'Building Entrance', 1, 'regular', 'v2.1.0'),
('ESP32-TILE-002', 'Lobby Tile', 'Reception Lobby', 1, 'regular', 'v2.1.0'),
('ESP32-TILE-003', 'Corridor Tile', 'Main Corridor', 2, 'regular', 'v2.0.5'),
('ESP32-TILE-004', 'Google User Tile', 'Google Office', 1, 'google', 'v2.1.0');

-- Insert sample sensor data for the last 24 hours
INSERT INTO sensor_data (device_id, step_count, battery_voltage, energy_generated, temperature, pressure, timestamp) VALUES 
-- ESP32-TILE-001 data
('ESP32-TILE-001', 0, 3.65, 0.000, 22.5, 0.0, DATE_SUB(NOW(), INTERVAL 24 HOUR)),
('ESP32-TILE-001', 8, 3.68, 1.245, 22.8, 125.3, DATE_SUB(NOW(), INTERVAL 20 HOUR)),
('ESP32-TILE-001', 23, 3.72, 4.567, 23.1, 89.7, DATE_SUB(NOW(), INTERVAL 16 HOUR)),
('ESP32-TILE-001', 47, 3.75, 8.234, 23.4, 156.2, DATE_SUB(NOW(), INTERVAL 12 HOUR)),
('ESP32-TILE-001', 78, 3.78, 12.891, 24.0, 203.5, DATE_SUB(NOW(), INTERVAL 8 HOUR)),
('ESP32-TILE-001', 95, 3.81, 15.672, 24.3, 178.9, DATE_SUB(NOW(), INTERVAL 4 HOUR)),
('ESP32-TILE-001', 124, 3.84, 21.456, 24.1, 198.4, NOW()),

-- ESP32-TILE-002 data
('ESP32-TILE-002', 0, 3.62, 0.000, 21.8, 0.0, DATE_SUB(NOW(), INTERVAL 24 HOUR)),
('ESP32-TILE-002', 3, 3.65, 0.789, 22.1, 45.2, DATE_SUB(NOW(), INTERVAL 20 HOUR)),
('ESP32-TILE-002', 12, 3.69, 2.345, 22.4, 78.9, DATE_SUB(NOW(), INTERVAL 16 HOUR)),
('ESP32-TILE-002', 28, 3.73, 5.123, 22.8, 134.7, DATE_SUB(NOW(), INTERVAL 12 HOUR)),
('ESP32-TILE-002', 45, 3.76, 8.456, 23.2, 187.3, DATE_SUB(NOW(), INTERVAL 8 HOUR)),
('ESP32-TILE-002', 67, 3.79, 12.234, 23.5, 203.8, DATE_SUB(NOW(), INTERVAL 4 HOUR)),
('ESP32-TILE-002', 89, 3.82, 16.789, 23.3, 189.6, NOW()),

-- ESP32-TILE-003 data  
('ESP32-TILE-003', 0, 3.60, 0.000, 22.2, 0.0, DATE_SUB(NOW(), INTERVAL 24 HOUR)),
('ESP32-TILE-003', 15, 3.64, 2.567, 22.6, 98.4, DATE_SUB(NOW(), INTERVAL 20 HOUR)),
('ESP32-TILE-003', 42, 3.71, 6.789, 23.0, 156.7, DATE_SUB(NOW(), INTERVAL 16 HOUR)),
('ESP32-TILE-003', 73, 3.77, 11.234, 23.6, 234.5, DATE_SUB(NOW(), INTERVAL 12 HOUR)),
('ESP32-TILE-003', 108, 3.81, 16.456, 24.1, 298.7, DATE_SUB(NOW(), INTERVAL 8 HOUR)),
('ESP32-TILE-003', 142, 3.85, 22.123, 24.4, 312.9, DATE_SUB(NOW(), INTERVAL 4 HOUR)),
('ESP32-TILE-003', 178, 3.88, 28.567, 24.2, 289.3, NOW());

-- Insert LED control settings
INSERT INTO led_settings (device_id, led_mode, brightness, color_r, color_g, color_b, blink_interval) VALUES 
('ESP32-TILE-001', 'pulse', 75, 0, 255, 0, 2000),
('ESP32-TILE-002', 'blink', 60, 0, 0, 255, 1500),
('ESP32-TILE-003', 'off', 0, 0, 0, 0, 1000);

-- Insert daily analytics for the past week
INSERT INTO daily_analytics (device_id, date, total_steps, total_energy, avg_voltage, max_voltage, min_voltage, avg_temperature, peak_activity_hour) VALUES 
-- ESP32-TILE-001 analytics
('ESP32-TILE-001', CURDATE(), 124, 21.456, 3.75, 3.84, 3.65, 23.4, 14),
('ESP32-TILE-001', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 156, 28.234, 3.72, 3.89, 3.61, 22.8, 16),
('ESP32-TILE-001', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 189, 34.567, 3.69, 3.85, 3.58, 23.1, 15),
('ESP32-TILE-001', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 201, 36.789, 3.71, 3.88, 3.62, 22.9, 17),
('ESP32-TILE-001', DATE_SUB(CURDATE(), INTERVAL 4 DAY), 176, 31.245, 3.68, 3.82, 3.59, 22.5, 13),
('ESP32-TILE-001', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 143, 25.678, 3.74, 3.86, 3.64, 23.2, 15),
('ESP32-TILE-001', DATE_SUB(CURDATE(), INTERVAL 6 DAY), 167, 29.123, 3.70, 3.83, 3.61, 22.7, 16),

-- ESP32-TILE-002 analytics
('ESP32-TILE-002', CURDATE(), 89, 16.789, 3.72, 3.82, 3.62, 22.8, 12),
('ESP32-TILE-002', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 102, 19.456, 3.69, 3.79, 3.58, 22.4, 14),
('ESP32-TILE-002', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 78, 14.234, 3.71, 3.81, 3.61, 22.6, 11),
('ESP32-TILE-002', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 95, 17.567, 3.68, 3.78, 3.57, 22.3, 13),

-- ESP32-TILE-003 analytics
('ESP32-TILE-003', CURDATE(), 178, 28.567, 3.77, 3.88, 3.60, 23.5, 18),
('ESP32-TILE-003', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 203, 32.789, 3.74, 3.85, 3.63, 23.2, 17),
('ESP32-TILE-003', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 187, 29.456, 3.76, 3.87, 3.65, 23.4, 16);

-- Create views for easier data access (combining both user types)
CREATE VIEW current_device_status AS
SELECT 
  d.device_id,
  d.name,
  d.location,
  d.is_active,
  d.last_seen,
  d.firmware_version,
  d.user_type,
  CASE 
    WHEN d.user_type = 'regular' THEN u.name
    WHEN d.user_type = 'google' THEN gu.name
  END as owner_name,
  CASE 
    WHEN d.user_type = 'regular' THEN u.email
    WHEN d.user_type = 'google' THEN gu.email
  END as owner_email,
  COALESCE(sd.step_count, 0) as current_steps,
  COALESCE(sd.battery_voltage, 0) as current_voltage,
  COALESCE(sd.energy_generated, 0) as current_energy,
  COALESCE(sd.temperature, 0) as current_temperature,
  COALESCE(sd.pressure, 0) as current_pressure,
  led.led_mode,
  led.brightness,
  led.color_r,
  led.color_g,
  led.color_b,
  led.blink_interval
FROM devices d
LEFT JOIN users u ON d.user_id = u.id AND d.user_type = 'regular'
LEFT JOIN google_users gu ON d.user_id = gu.id AND d.user_type = 'google'
LEFT JOIN sensor_data sd ON d.device_id = sd.device_id 
  AND sd.timestamp = (
    SELECT MAX(timestamp) 
    FROM sensor_data 
    WHERE device_id = d.device_id
  )
LEFT JOIN led_settings led ON d.device_id = led.device_id;

-- Create view for hourly energy data (last 24 hours)
CREATE VIEW hourly_energy_data AS
SELECT 
  device_id,
  DATE_FORMAT(timestamp, '%H:00') as hour,
  MAX(energy_generated) as energy_at_hour,
  MAX(step_count) as steps_at_hour,
  AVG(battery_voltage) as avg_voltage,
  AVG(temperature) as avg_temperature
FROM sensor_data 
WHERE timestamp >= DATE_SUB(NOW(), INTERVAL 24 HOUR)
GROUP BY device_id, DATE_FORMAT(timestamp, '%Y-%m-%d %H')
ORDER BY device_id, hour;

SHOW TABLES;

-- Display setup summary
SELECT 'SMARTSTEP Database with IoT tables setup completed successfully!' as status;
SELECT COUNT(*) as total_regular_users FROM users;
SELECT COUNT(*) as total_google_users FROM google_users;
SELECT COUNT(*) as total_devices FROM devices;
SELECT COUNT(*) as total_sensor_records FROM sensor_data;
SELECT COUNT(*) as total_led_settings FROM led_settings;
SELECT COUNT(*) as total_daily_analytics FROM daily_analytics;

-- Show current device status
SELECT 'Current Device Status:' as info;
SELECT device_id, name, current_steps, current_voltage, current_energy, led_mode FROM current_device_status;