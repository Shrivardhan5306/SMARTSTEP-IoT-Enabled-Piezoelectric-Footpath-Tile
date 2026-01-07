import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Lightbulb, Power, Wifi, WifiOff } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

interface ControlScreenProps {
  onNavigate: (screen: string) => void;
}

export function ControlScreen({ onNavigate }: ControlScreenProps) {
  const [ledOn, setLedOn] = useState(false);
  const [brightness, setBrightness] = useState(50);
  const [autoMode, setAutoMode] = useState(false);
  const [connected, setConnected] = useState(true);

  const handleToggleLED = () => {
    setLedOn(!ledOn);
    toast.success(`LED turned ${!ledOn ? 'on' : 'off'}`);
  };

  const handleBrightnessChange = (value: number[]) => {
    setBrightness(value[0]);
  };

  const handleAutoModeToggle = () => {
    setAutoMode(!autoMode);
    toast.success(`Auto mode ${!autoMode ? 'enabled' : 'disabled'}`);
  };

  const handleReconnect = () => {
    toast.loading('Reconnecting to ESP32...', { duration: 1500 });
    setTimeout(() => {
      setConnected(true);
      toast.success('Connected to ESP32');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-white">
            Remote Control
          </h2>
        </div>

        {/* Connection Status */}
        <div className={`flex items-center justify-between p-4 rounded-2xl ${
          connected ? 'bg-green-500/20' : 'bg-red-500/20'
        }`}>
          <div className="flex items-center gap-3">
            {connected ? (
              <>
                <Wifi className="w-5 h-5" />
                <div>
                  <p className="text-white">
                    ESP32 Connected
                  </p>
                  <p className="text-white/80">
                    192.168.1.100
                  </p>
                </div>
              </>
            ) : (
              <>
                <WifiOff className="w-5 h-5" />
                <div>
                  <p className="text-white">
                    Disconnected
                  </p>
                  <p className="text-white/80">
                    Tap to reconnect
                  </p>
                </div>
              </>
            )}
          </div>
          {!connected && (
            <Button
              onClick={handleReconnect}
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-white/90"
            >
              Reconnect
            </Button>
          )}
        </div>
      </div>

      {/* Control Cards */}
      <div className="p-6 space-y-6">
        {/* LED Control */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                ledOn ? 'bg-yellow-100' : 'bg-gray-100'
              }`}>
                <Lightbulb 
                  className={`w-7 h-7 ${ledOn ? 'text-yellow-500' : 'text-gray-400'}`}
                  fill={ledOn ? 'currentColor' : 'none'}
                />
              </div>
              <div>
                <h3 className="text-gray-800">
                  LED Control
                </h3>
                <p className="text-gray-600">
                  {ledOn ? 'Currently on' : 'Currently off'}
                </p>
              </div>
            </div>
            <Switch
              checked={ledOn}
              onCheckedChange={handleToggleLED}
              disabled={!connected}
            />
          </div>

          {/* Brightness Control */}
          {ledOn && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-gray-700">
                  Brightness
                </p>
                <p className="text-gray-600">
                  {brightness}%
                </p>
              </div>
              <Slider
                value={[brightness]}
                onValueChange={handleBrightnessChange}
                max={100}
                step={1}
                disabled={!connected}
                className="w-full"
              />
            </motion.div>
          )}
        </motion.div>

        {/* Auto Mode */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                autoMode ? 'bg-green-100' : 'bg-gray-100'
              }`}>
                <Power 
                  className={`w-7 h-7 ${autoMode ? 'text-green-600' : 'text-gray-400'}`}
                />
              </div>
              <div>
                <h3 className="text-gray-800">
                  Auto Mode
                </h3>
                <p className="text-gray-600">
                  Energy-based control
                </p>
              </div>
            </div>
            <Switch
              checked={autoMode}
              onCheckedChange={handleAutoModeToggle}
              disabled={!connected}
            />
          </div>

          {autoMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 p-4 bg-green-50 rounded-xl border border-green-200"
            >
              <p className="text-green-800">
                LED will automatically turn on when sufficient energy is generated
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* System Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-gray-800 mb-4">
            System Information
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <p className="text-gray-600">
                Device Name
              </p>
              <p className="text-gray-800">
                ESP32-SMARTSTEP
              </p>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <p className="text-gray-600">
                Firmware Version
              </p>
              <p className="text-gray-800">
                v1.2.0
              </p>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <p className="text-gray-600">
                Uptime
              </p>
              <p className="text-gray-800">
                2d 14h 32m
              </p>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <p className="text-gray-600">
                Signal Strength
              </p>
              <p className="text-green-600">
                Excellent (-45 dBm)
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-4"
        >
          <Button
            onClick={() => toast.success('System restarted')}
            disabled={!connected}
            className="h-20 bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200 rounded-2xl shadow-lg"
          >
            <div className="flex flex-col items-center gap-2">
              <Power className="w-6 h-6" />
              <span>Restart</span>
            </div>
          </Button>

          <Button
            onClick={() => toast.success('Calibration started')}
            disabled={!connected}
            className="h-20 bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200 rounded-2xl shadow-lg"
          >
            <div className="flex flex-col items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              <span>Calibrate</span>
            </div>
          </Button>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentScreen="control" onNavigate={onNavigate} />
    </div>
  );
}
