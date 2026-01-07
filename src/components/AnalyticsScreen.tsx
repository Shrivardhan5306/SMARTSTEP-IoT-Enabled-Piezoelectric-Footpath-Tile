import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface AnalyticsScreenProps {
  onNavigate: (screen: string) => void;
}

export function AnalyticsScreen({ onNavigate }: AnalyticsScreenProps) {
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month'>('day');

  // Mock data for charts
  const energyData = [
    { time: '00:00', energy: 2.4, steps: 120 },
    { time: '04:00', energy: 1.8, steps: 80 },
    { time: '08:00', energy: 5.2, steps: 340 },
    { time: '12:00', energy: 8.4, steps: 520 },
    { time: '16:00', energy: 6.8, steps: 410 },
    { time: '20:00', energy: 4.2, steps: 280 },
  ];

  const voltageData = [
    { time: '00:00', voltage: 3.2 },
    { time: '04:00', voltage: 3.1 },
    { time: '08:00', voltage: 3.5 },
    { time: '12:00', voltage: 3.7 },
    { time: '16:00', voltage: 3.6 },
    { time: '20:00', voltage: 3.4 },
  ];

  const powerData = [
    { time: '00:00', power: 2.1 },
    { time: '04:00', power: 1.5 },
    { time: '08:00', power: 4.2 },
    { time: '12:00', power: 5.8 },
    { time: '16:00', power: 4.5 },
    { time: '20:00', power: 3.2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-white">
            Analytics
          </h2>
        </div>

        {/* Time Range Selector */}
        <div className="flex gap-2 bg-white/20 backdrop-blur-lg rounded-2xl p-1">
          {(['day', 'week', 'month'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`flex-1 py-2 rounded-xl transition-all ${
                timeRange === range
                  ? 'bg-white text-green-600 shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="p-6 space-y-6">
        {/* Energy Generation Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">
              Energy Generation
            </h3>
            <div className="flex items-center gap-2 text-green-600">
              <Calendar className="w-4 h-4" />
              <span>Today</span>
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={energyData}>
              <defs>
                <linearGradient id="energyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#28a745" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#28a745" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="energy" 
                stroke="#28a745" 
                strokeWidth={3}
                fill="url(#energyGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Steps vs Energy Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-gray-800 mb-4">
            Steps vs Energy
          </h3>
          
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={energyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Legend />
              <Bar dataKey="steps" fill="#007bff" radius={[8, 8, 0, 0]} />
              <Bar dataKey="energy" fill="#28a745" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Battery Voltage Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-gray-800 mb-4">
            Battery Voltage
          </h3>
          
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={voltageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[3.0, 4.0]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="voltage" 
                stroke="#007bff" 
                strokeWidth={3}
                dot={{ fill: '#007bff', r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Power Output Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-gray-800 mb-4">
            Power Output
          </h3>
          
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={powerData}>
              <defs>
                <linearGradient id="powerGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffc107" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ffc107" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="power" 
                stroke="#ffc107" 
                strokeWidth={3}
                fill="url(#powerGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white">
            <p className="text-green-100 mb-1">
              Total Energy
            </p>
            <p className="text-white">
              28.8 Wh
            </p>
            <p className="text-green-100 mt-2">
              +12.5% vs yesterday
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
            <p className="text-blue-100 mb-1">
              Avg. Voltage
            </p>
            <p className="text-white">
              3.42 V
            </p>
            <p className="text-blue-100 mt-2">
              Normal range
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentScreen="analytics" onNavigate={onNavigate} />
    </div>
  );
}
