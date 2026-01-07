import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { RefreshCwIcon, LightbulbIcon, WifiIcon, PaletteIcon } from 'lucide-react';
import { FirebaseIoTService, type Device, type LEDSettings } from '../services/firebase-iot';

export function ControlScreen() {
  const [currentDevice, setCurrentDevice] = useState<Device | null>(null);
  const [ledSettings, setLedSettings] = useState<LEDSettings>({
    led_mode: 'off',
    brightness: 100,
    color_r: 0,
    color_g: 255,
    color_b: 0,
    blink_interval: 1000
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [syncing, setSyncing] = useState(false);

  // Load device and LED settings
  const loadDeviceData = async () => {
    setIsLoading(true);
    try {
      const device = await FirebaseIoTService.getCurrentDeviceStatus();
      if (device) {
        setCurrentDevice(device);
        
        const ledResponse = await FirebaseIoTService.getLEDSettings(device.device_id);
        if (ledResponse.success && ledResponse.led_settings) {
          setLedSettings(ledResponse.led_settings);
        }
      }
    } catch (error) {
      console.error('Failed to load device data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Update LED settings
  const updateLEDSettings = async (newSettings: Partial<LEDSettings>) => {
    if (!currentDevice) return;
    
    setIsUpdating(true);
    try {
      const updatedSettings = { ...ledSettings, ...newSettings };
      const response = await FirebaseIoTService.updateLEDSettings(currentDevice.device_id, updatedSettings);
      
      if (response.success) {
        setLedSettings(updatedSettings);
      } else {
        console.error('Failed to update LED settings:', response.message);
      }
    } catch (error) {
      console.error('Failed to update LED settings:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  // Sync data from device
  const handleSync = async () => {
    setSyncing(true);
    try {
      await loadDeviceData();
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setSyncing(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    loadDeviceData();
  }, []);

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center py-4">
        <h1 className="text-2xl font-semibold text-gray-800">Remote Control</h1>
        <p className="text-sm text-gray-600 mt-1">ESP32 Device Management</p>
      </div>

      {/* Connection Status */}
      <Card className="shadow-lg border-0 bg-white rounded-2xl overflow-hidden">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <WifiIcon className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-medium text-gray-800">Device Connection</p>
                <p className="text-sm text-gray-600">
                  {currentDevice ? currentDevice.device_id : 'No device selected'}
                </p>
              </div>
            </div>
            <div className={`w-3 h-3 rounded-full ${
              currentDevice?.is_active 
                ? 'bg-green-500 animate-pulse' 
                : 'bg-red-500'
            }`}></div>
          </div>
        </CardContent>
      </Card>

      {/* LED Control */}
      <Card className="shadow-lg border-0 bg-white rounded-2xl overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800 flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              ledSettings.led_mode !== 'off' ? 'bg-yellow-100' : 'bg-gray-100'
            }`}>
              <LightbulbIcon className={`w-5 h-5 ${
                ledSettings.led_mode !== 'off' ? 'text-yellow-600' : 'text-gray-400'
              }`} />
            </div>
            <span>LED Control</span>
            {isUpdating && (
              <RefreshCwIcon className="w-4 h-4 text-blue-500 animate-spin" />
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* LED Mode Control */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-800">LED Mode</p>
                <p className="text-sm text-gray-600 capitalize">
                  Currently: {ledSettings.led_mode}
                </p>
              </div>
              <Switch
                checked={ledSettings.led_mode !== 'off'}
                onCheckedChange={(checked) => 
                  updateLEDSettings({ led_mode: checked ? 'on' : 'off' })
                }
                disabled={isUpdating || !currentDevice}
                className="data-[state=checked]:bg-green-600"
              />
            </div>

            {/* LED Mode Selection */}
            {ledSettings.led_mode !== 'off' && (
              <div className="grid grid-cols-2 gap-2">
                {(['on', 'blink', 'pulse', 'rainbow'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => updateLEDSettings({ led_mode: mode })}
                    disabled={isUpdating}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      ledSettings.led_mode === mode
                        ? 'bg-blue-100 text-blue-700 border border-blue-300'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Brightness Control */}
          {ledSettings.led_mode !== 'off' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-medium text-gray-800">Brightness</p>
                <span className="text-sm text-gray-600">{ledSettings.brightness}%</span>
              </div>
              <Slider
                value={[ledSettings.brightness]}
                onValueChange={(value) => updateLEDSettings({ brightness: value[0] })}
                max={100}
                min={0}
                step={5}
                disabled={isUpdating}
                className="w-full"
              />
            </div>
          )}

          {/* Color Control */}
          {ledSettings.led_mode !== 'off' && ledSettings.led_mode !== 'rainbow' && (
            <div className="space-y-3">
              <p className="font-medium text-gray-800">Color</p>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-gray-600 block mb-1">Red</label>
                  <Slider
                    value={[ledSettings.color_r]}
                    onValueChange={(value) => updateLEDSettings({ color_r: value[0] })}
                    max={255}
                    min={0}
                    disabled={isUpdating}
                    className="w-full"
                  />
                  <span className="text-xs text-gray-500">{ledSettings.color_r}</span>
                </div>
                <div>
                  <label className="text-xs text-gray-600 block mb-1">Green</label>
                  <Slider
                    value={[ledSettings.color_g]}
                    onValueChange={(value) => updateLEDSettings({ color_g: value[0] })}
                    max={255}
                    min={0}
                    disabled={isUpdating}
                    className="w-full"
                  />
                  <span className="text-xs text-gray-500">{ledSettings.color_g}</span>
                </div>
                <div>
                  <label className="text-xs text-gray-600 block mb-1">Blue</label>
                  <Slider
                    value={[ledSettings.color_b]}
                    onValueChange={(value) => updateLEDSettings({ color_b: value[0] })}
                    max={255}
                    min={0}
                    disabled={isUpdating}
                    className="w-full"
                  />
                  <span className="text-xs text-gray-500">{ledSettings.color_b}</span>
                </div>
              </div>
              
              {/* Color Preview */}
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Preview:</span>
                <div 
                  className="w-8 h-8 rounded-full border-2 border-gray-300"
                  style={{
                    backgroundColor: `rgb(${ledSettings.color_r}, ${ledSettings.color_g}, ${ledSettings.color_b})`
                  }}
                />
              </div>
            </div>
          )}

          {/* Blink Interval for blink mode */}
          {ledSettings.led_mode === 'blink' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-medium text-gray-800">Blink Speed</p>
                <span className="text-sm text-gray-600">{ledSettings.blink_interval}ms</span>
              </div>
              <Slider
                value={[ledSettings.blink_interval]}
                onValueChange={(value) => updateLEDSettings({ blink_interval: value[0] })}
                max={3000}
                min={100}
                step={100}
                disabled={isUpdating}
                className="w-full"
              />
            </div>
          )}

          {/* Status Display */}
          {ledSettings.led_mode !== 'off' && currentDevice && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
              <div className="text-sm text-blue-700 flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  ledSettings.led_mode === 'blink' ? 'bg-blue-500 animate-pulse' : 'bg-blue-500'
                }`}></div>
                <span>
                  LED is active on {currentDevice.name} - {ledSettings.led_mode} mode
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Sync Data */}
      <Card className="shadow-lg border-0 bg-white rounded-2xl overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">Data Synchronization</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-600">
            Sync the latest sensor data from your ESP32 device
          </p>
          
          <Button 
            onClick={handleSync}
            disabled={syncing}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6"
          >
            <RefreshCwIcon className={`w-5 h-5 mr-2 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Syncing...' : 'Sync Data'}
          </Button>

          {syncing && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
              <p className="text-sm text-blue-700">
                Connecting to ESP32 and retrieving latest sensor readings...
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Device Info */}
      {currentDevice ? (
        <Card className="shadow-lg border-0 bg-gray-50 rounded-2xl overflow-hidden">
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Device ID:</span>
                <span className="text-sm font-medium text-gray-800 font-mono">
                  {currentDevice.device_id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Name:</span>
                <span className="text-sm font-medium text-gray-800">
                  {currentDevice.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Location:</span>
                <span className="text-sm font-medium text-gray-800">
                  {currentDevice.location}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Firmware:</span>
                <span className="text-sm font-medium text-gray-800">
                  {currentDevice.firmware_version}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Last Seen:</span>
                <span className="text-sm font-medium text-gray-800">
                  {new Date(currentDevice.last_seen).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Status:</span>
                <span className={`text-sm font-medium ${
                  currentDevice.is_active ? 'text-green-600' : 'text-red-600'
                }`}>
                  {currentDevice.is_active ? 'Active' : 'Offline'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="shadow-lg border-0 bg-gray-50 rounded-2xl overflow-hidden">
          <CardContent className="p-4">
            <div className="text-center text-gray-500">
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <RefreshCwIcon className="w-4 h-4 animate-spin" />
                  <span>Loading device info...</span>
                </div>
              ) : (
                <span>No device connected</span>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}