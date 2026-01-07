import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, ScatterChart, Scatter, Tooltip } from 'recharts';
import { LeafIcon, BatteryIcon, RefreshCwIcon } from 'lucide-react';
import { FirebaseIoTService, type DailyAnalytics } from '../services/firebase-iot';

export function AnalyticsScreen() {
  const [timeFilter, setTimeFilter] = useState('week');
  const [analyticsData, setAnalyticsData] = useState<DailyAnalytics[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [weeklyTotal, setWeeklyTotal] = useState(0);
  const [dailyAverage, setDailyAverage] = useState(0);

  // Load analytics data
  const loadAnalyticsData = async () => {
    setIsLoading(true);
    try {
      const device = await FirebaseIoTService.getCurrentDeviceStatus();
      if (device) {
        const days = timeFilter === 'week' ? 7 : timeFilter === 'month' ? 30 : 1;
        const response = await FirebaseIoTService.getDeviceAnalytics(device.device_id, days);
        
        if (response.success && response.analytics) {
          setAnalyticsData(response.analytics);
          
          // Calculate totals
          const total = response.analytics.reduce((sum, day) => sum + day.total_energy, 0);
          setWeeklyTotal(total);
          setDailyAverage(total / response.analytics.length);
        }
      }
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Load data when component mounts or filter changes
  useEffect(() => {
    loadAnalyticsData();
  }, [timeFilter]);

  // Transform data for charts
  const energyTimeData = analyticsData.map(day => ({
    time: new Date(day.date).toLocaleDateString('en', { weekday: 'short' }),
    energy: Number(day.total_energy),
    steps: day.total_steps
  }));

  const correlationData = analyticsData.map(day => ({
    steps: day.total_steps,
    energy: Number(day.total_energy)
  }));

  return (
    <div className="min-h-screen bg-white p-4 space-y-6">

      {/* Header */}
      <div className="text-center py-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <h1 style={{ color: '#28a745' }}>Energy Analytics</h1>
          <button
            onClick={loadAnalyticsData}
            disabled={isLoading}
            className="p-2 transition-colors"
            style={{ color: isLoading ? '#6c757d' : '#28a745' }}
          >
            <RefreshCwIcon className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
        <p style={{ fontSize: '0.875rem', color: '#6c757d' }}>Performance Insights & Trends</p>
      </div>

      {/* Animated Icons */}
      <div className="flex justify-center space-x-8 py-4">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full flex items-center justify-center animate-pulse" style={{ backgroundColor: 'rgba(40, 167, 69, 0.1)' }}>
            <LeafIcon className="w-6 h-6" style={{ color: '#28a745' }} />
          </div>
          <span style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: '0.5rem' }}>Eco-Friendly</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full flex items-center justify-center animate-pulse" style={{ backgroundColor: 'rgba(0, 123, 255, 0.1)' }}>
            <BatteryIcon className="w-6 h-6" style={{ color: '#007bff' }} />
          </div>
          <span style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: '0.5rem' }}>Energy Smart</span>
        </div>
      </div>

      {/* Time Filter */}
      <div className="flex justify-center">
        <Select value={timeFilter} onValueChange={setTimeFilter}>
          <SelectTrigger className="w-40 bg-white rounded-xl border-gray-300 focus:ring-2" style={{ borderColor: '#e9ecef' }}>
            <SelectValue placeholder="Select Time Range" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Energy vs Time Chart */}
      <Card className="bg-white rounded-2xl shadow-md border hover:shadow-lg transition duration-300" style={{ borderColor: '#e9ecef' }}>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2" style={{ color: '#28a745' }}>
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#28a745' }}></div>
            <span>Energy vs Time</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-56">
            {energyTimeData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={energyTimeData}>
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #28a745', borderRadius: '8px', color: '#212529', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                    formatter={(value: any, name: string) => [
                      `${Number(value).toFixed(1)}${name === 'energy' ? 'J' : ''}`,
                      name === 'energy' ? 'Energy' : 'Steps'
                    ]}
                  />
                  <Bar dataKey="energy" fill="#28a745" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full" style={{ color: '#6c757d' }}>
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <RefreshCwIcon className="w-5 h-5 animate-spin" style={{ color: '#28a745' }} />
                    <span>Loading analytics...</span>
                  </div>
                ) : (
                  <span>No data available</span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Steps vs Energy Correlation */}
      <Card className="bg-white rounded-2xl shadow-md border hover:shadow-lg transition duration-300" style={{ borderColor: '#e9ecef' }}>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2" style={{ color: '#007bff' }}>
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#007bff' }}></div>
            <span>Steps vs Energy Correlation</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-56">
            {correlationData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart data={correlationData}>
                  <XAxis dataKey="steps" name="Steps" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                  <YAxis dataKey="energy" name="Energy" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #007bff', borderRadius: '8px', color: '#212529', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                    formatter={(value: any, name: string) => [
                      `${Number(value).toFixed(name === 'energy' ? 1 : 0)}${name === 'energy' ? 'J' : ''}`,
                      name === 'energy' ? 'Energy' : 'Steps'
                    ]}
                  />
                  <Scatter data={correlationData} fill="#007bff" />
                </ScatterChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full" style={{ color: '#6c757d' }}>
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <RefreshCwIcon className="w-5 h-5 animate-spin" style={{ color: '#007bff' }} />
                    <span>Loading correlation data...</span>
                  </div>
                ) : (
                  <span>No correlation data</span>
                )}
              </div>
            )}
          </div>
          {correlationData.length > 0 && (
            <p style={{ fontSize: '0.75rem', color: '#6c757d', textAlign: 'center', marginTop: '0.5rem' }}>
              Correlation shows energy efficiency: <span style={{ color: '#007bff', fontWeight: '600' }}>
                {correlationData.length} data points
              </span>
            </p>
          )}
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-white rounded-2xl shadow-md border hover:shadow-lg transform hover:scale-105 transition duration-300" style={{ borderColor: '#28a745' }}>
          <CardContent className="p-4 text-center">
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#28a745' }}>
              {weeklyTotal.toFixed(1)}J
            </div>
            <p style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: '0.25rem' }}>
              {timeFilter === 'week' ? 'Weekly' : timeFilter === 'month' ? 'Monthly' : 'Daily'} Total
            </p>
          </CardContent>
        </Card>
        <Card className="bg-white rounded-2xl shadow-md border hover:shadow-lg transform hover:scale-105 transition duration-300" style={{ borderColor: '#007bff' }}>
          <CardContent className="p-4 text-center">
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#007bff' }}>
              {dailyAverage.toFixed(1)}J
            </div>
            <p style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: '0.25rem' }}>Daily Average</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}