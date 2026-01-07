import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Footprints, 
  Battery, 
  Zap, 
  TrendingUp,
  BarChart3,
  Lightbulb,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { BottomNav } from './BottomNav';

interface DashboardScreenProps {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
  user: any;
}

export function DashboardScreen({ onNavigate, onLogout, user }: DashboardScreenProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stepCount, setStepCount] = useState(0);
  const [batteryVoltage, setBatteryVoltage] = useState(0);
  const [energyGenerated, setEnergyGenerated] = useState(0);
  const [powerOutput, setPowerOutput] = useState(0);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStepCount(prev => prev + Math.floor(Math.random() * 5));
      setBatteryVoltage(3.2 + Math.random() * 0.5);
      setEnergyGenerated(prev => prev + Math.random() * 0.1);
      setPowerOutput(Math.random() * 5);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: 'Steps Today',
      value: stepCount.toLocaleString(),
      icon: Footprints,
      color: 'from-green-400 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Battery Voltage',
      value: `${batteryVoltage.toFixed(2)}V`,
      icon: Battery,
      color: 'from-blue-400 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Energy Generated',
      value: `${energyGenerated.toFixed(2)}Wh`,
      icon: Zap,
      color: 'from-yellow-400 to-yellow-600',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-600'
    },
    {
      title: 'Power Output',
      value: `${powerOutput.toFixed(2)}W`,
      icon: TrendingUp,
      color: 'from-purple-400 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-green-100">
              Welcome back,
            </p>
            <h2 className="text-white">
              {user?.name || 'User'}
            </h2>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Quick Stats */}
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">
                System Status
              </p>
              <p className="text-white">
                All Systems Online
              </p>
            </div>
            <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Menu Dropdown */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-24 right-6 bg-white rounded-2xl shadow-xl p-2 z-50 min-w-[200px]"
        >
          <button
            onClick={() => {
              setMenuOpen(false);
              onNavigate('settings');
            }}
            className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-xl transition-colors text-gray-700"
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          <button
            onClick={() => {
              setMenuOpen(false);
              onLogout();
            }}
            className="w-full flex items-center gap-3 p-3 hover:bg-red-50 rounded-xl transition-colors text-red-600"
          >
            <X className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </motion.div>
      )}

      {/* Stats Grid */}
      <div className="p-6 space-y-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-gray-600 mb-1">
                  {stat.title}
                </p>
                <p className={`${stat.textColor}`}>
                  {stat.value}
                </p>
              </div>
              <div className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center`}>
                <stat.icon className={`w-8 h-8 ${stat.textColor}`} />
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.random() * 100}%` }}
                transition={{ delay: index * 0.1 + 0.3, duration: 1 }}
                className={`h-full bg-gradient-to-r ${stat.color}`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="px-6 pb-6">
        <h3 className="text-gray-800 mb-4">
          Quick Actions
        </h3>
        
        <div className="grid grid-cols-3 gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('analytics')}
            className="bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-2">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-gray-700 text-center">
              Analytics
            </p>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('control')}
            className="bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Lightbulb className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-gray-700 text-center">
              Control
            </p>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('settings')}
            className="bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Settings className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-gray-700 text-center">
              Settings
            </p>
          </motion.button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
}
