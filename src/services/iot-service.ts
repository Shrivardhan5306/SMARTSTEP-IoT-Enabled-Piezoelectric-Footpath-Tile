// IoT Data Service for SMARTSTEP devices
import { ApiService } from './api';

export interface Device {
  device_id: string;
  name: string;
  location: string;
  is_active: boolean;
  last_seen: string;
  firmware_version: string;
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

export class IoTService {
  private static getAuthToken(): string {
    const token = localStorage.getItem('smartstep_token');
    if (!token) {
      throw new Error('Authentication required');
    }
    return token;
  }

  private static async makeAuthenticatedRequest(endpoint: string, options: RequestInit = {}) {
    const token = this.getAuthToken();
    
    return ApiService['makeRequest'](endpoint, {
      ...options,
      headers: {
        'Authorization': `Bearer ${token}`,
        ...options.headers
      }
    });
  }

  // Get all devices for current user
  static async getDevices(): Promise<{ success: boolean; devices?: Device[]; message?: string }> {
    try {
      return await this.makeAuthenticatedRequest('/iot/devices');
    } catch (error) {
      console.error('Get devices error:', error);
      throw error;
    }
  }

  // Get sensor data for a device (last 24 hours)
  static async getDeviceData(deviceId: string): Promise<{ success: boolean; data?: SensorData[]; message?: string }> {
    try {
      return await this.makeAuthenticatedRequest(`/iot/devices/${deviceId}/data`);
    } catch (error) {
      console.error('Get device data error:', error);
      throw error;
    }
  }

  // Get daily analytics for a device
  static async getDeviceAnalytics(deviceId: string, days: number = 7): Promise<{ success: boolean; analytics?: DailyAnalytics[]; message?: string }> {
    try {
      return await this.makeAuthenticatedRequest(`/iot/devices/${deviceId}/analytics?days=${days}`);
    } catch (error) {
      console.error('Get analytics error:', error);
      throw error;
    }
  }

  // Get hourly energy data for charts
  static async getHourlyData(deviceId: string): Promise<{ success: boolean; hourly_data?: HourlyData[]; message?: string }> {
    try {
      return await this.makeAuthenticatedRequest(`/iot/devices/${deviceId}/hourly`);
    } catch (error) {
      console.error('Get hourly data error:', error);
      throw error;
    }
  }

  // Get LED settings for a device
  static async getLEDSettings(deviceId: string): Promise<{ success: boolean; led_settings?: LEDSettings; message?: string }> {
    try {
      return await this.makeAuthenticatedRequest(`/iot/devices/${deviceId}/led`);
    } catch (error) {
      console.error('Get LED settings error:', error);
      throw error;
    }
  }

  // Update LED settings for a device
  static async updateLEDSettings(deviceId: string, settings: LEDSettings): Promise<{ success: boolean; message?: string }> {
    try {
      return await this.makeAuthenticatedRequest(`/iot/devices/${deviceId}/led`, {
        method: 'PUT',
        body: JSON.stringify(settings)
      });
    } catch (error) {
      console.error('Update LED settings error:', error);
      throw error;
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
      return await this.makeAuthenticatedRequest(`/iot/devices/${deviceId}/data`, {
        method: 'POST',
        body: JSON.stringify(data)
      });
    } catch (error) {
      console.error('Add sensor data error:', error);
      throw error;
    }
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