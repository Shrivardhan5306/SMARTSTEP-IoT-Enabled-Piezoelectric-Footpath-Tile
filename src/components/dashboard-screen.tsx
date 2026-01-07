import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { FootprintsIcon, BatteryIcon, ZapIcon, CircleIcon, RefreshCwIcon } from 'lucide-react';
import { ref, onValue, off } from 'firebase/database';
import { database } from '../config/firebase';

export function DashboardScreen() {
  const [steps, setSteps] = useState(0);
  const [voltage, setVoltage] = useState(0);
  const [energyMJ, setEnergyMJ] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isRealTimeConnected, setIsRealTimeConnected] = useState(false);

  // Setup real-time listener for live updates from ESP32
  useEffect(() => {
    console.log('🔥 Setting up real-time listener for /liveData');
    
    // Reference to Firebase liveData path
    const liveDataRef = ref(database, 'liveData');
    
    // Subscribe to real-time updates
    const unsubscribe = onValue(liveDataRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('📡 Real-time data received:', data);
        
        // Update state with new values
        setSteps(data.steps || 0);
        setVoltage(data.voltage || 0);
        setEnergyMJ(data.energy_mJ || 0);
        setLastUpdated(new Date());
        setIsRealTimeConnected(true);
      } else {
        console.log('⚠️ No data found at /liveData');
        setIsRealTimeConnected(false);
      }
    }, (error) => {
      console.error('❌ Firebase listener error:', error);
      setIsRealTimeConnected(false);
    });

    // Cleanup listener on unmount
    return () => {
      console.log('🔌 Disconnecting real-time listener');
      off(liveDataRef);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white p-4 space-y-6">

      {/* Header */}
      <div className="text-center py-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <h1 style={{ color: '#28a745' }}>SMARTSTEP Dashboard</h1>
        </div>
        <p style={{ fontSize: '0.875rem', color: '#6c757d' }}>
          Energy Harvesting Monitor
        </p>
        <p style={{ fontSize: '0.75rem', color: '#adb5bd', marginTop: '0.25rem' }}>
          Last updated: {lastUpdated.toLocaleTimeString()}
        </p>
      </div>

      {/* Status Indicator */}
      <div className="flex items-center justify-center space-x-2">
        <CircleIcon 
          className={`w-3 h-3 ${isRealTimeConnected ? 'animate-pulse' : ''}`}
          style={{ 
            fill: isRealTimeConnected ? '#28a745' : '#dc3545',
            color: isRealTimeConnected ? '#28a745' : '#dc3545'
          }}
        />
        <span style={{ fontSize: '0.875rem', color: '#495057', fontWeight: '500' }}>
          {isRealTimeConnected ? 'System Active' : 'System Offline'}
        </span>
        {isRealTimeConnected && (
          <span className="flex items-center gap-1 ml-2 px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(40, 167, 69, 0.1)', fontSize: '0.75rem', color: '#28a745' }}>
            <CircleIcon className="w-2 h-2 animate-pulse" style={{ fill: '#28a745' }} />
            Live
          </span>
        )}
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Steps Today */}
        <Card className="bg-white rounded-2xl shadow-md border hover:shadow-lg transform transition duration-300 hover:scale-105" style={{ borderColor: '#e9ecef' }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-3" style={{ color: '#28a745' }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(40, 167, 69, 0.1)' }}>
                <FootprintsIcon className="w-5 h-5" />
              </div>
              <span>Steps</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div style={{ fontSize: '1.875rem', fontWeight: '700', color: '#212529' }}>{steps.toLocaleString()}</div>
            <p style={{ fontSize: '0.875rem', color: '#6c757d', marginTop: '0.25rem' }}>Total steps</p>
          </CardContent>
        </Card>

        {/* Battery */}
        <Card className="bg-white rounded-2xl shadow-md border hover:shadow-lg transform transition duration-300 hover:scale-105" style={{ borderColor: '#e9ecef' }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2" style={{ color: '#007bff' }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(0, 123, 255, 0.1)' }}>
                <BatteryIcon className="w-5 h-5" />
              </div>
              <span>Battery</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#212529' }}>{voltage.toFixed(2)}V</div>
            <p style={{ 
              fontSize: '0.75rem', 
              color: voltage >= 3.7 ? '#28a745' : voltage >= 3.5 ? '#ffc107' : '#dc3545',
              marginTop: '0.25rem',
              fontWeight: '500'
            }}>
              {voltage >= 3.7 ? 'Optimal' : voltage >= 3.5 ? 'Good' : 'Low'}
            </p>
          </CardContent>
        </Card>

        {/* Energy */}
        <Card className="bg-white rounded-2xl shadow-md border hover:shadow-lg transform transition duration-300 hover:scale-105" style={{ borderColor: '#e9ecef' }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2" style={{ color: '#28a745' }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(40, 167, 69, 0.1)' }}>
                <ZapIcon className="w-5 h-5" />
              </div>
              <span>Energy</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#212529' }}>{energyMJ.toFixed(1)} mJ</div>
            <p style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: '0.25rem' }}>Generated energy</p>
          </CardContent>
        </Card>
      </div>

      {/* Live Data Info */}
      <Card className="bg-white rounded-2xl shadow-md border hover:shadow-lg transition duration-300" style={{ borderColor: '#e9ecef' }}>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2" style={{ color: '#495057' }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#f8f9fa' }}>
              <ZapIcon className="w-4 h-4" style={{ color: '#6c757d' }} />
            </div>
            <span>Device Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span style={{ fontSize: '0.875rem', color: '#6c757d' }}>Steps:</span>
              <span style={{ fontSize: '0.875rem', color: '#212529', fontFamily: 'monospace' }}>{steps}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ fontSize: '0.875rem', color: '#6c757d' }}>Voltage:</span>
              <span style={{ fontSize: '0.875rem', color: '#212529', fontFamily: 'monospace' }}>{voltage.toFixed(2)}V</span>
            </div>
            <div className="flex justify-between">
              <span style={{ fontSize: '0.875rem', color: '#6c757d' }}>Energy:</span>
              <span style={{ fontSize: '0.875rem', color: '#212529', fontFamily: 'monospace' }}>{energyMJ.toFixed(1)} mJ</span>
            </div>
            <div className="flex justify-between">
              <span style={{ fontSize: '0.875rem', color: '#6c757d' }}>Status:</span>
              <span style={{ 
                fontSize: '0.875rem', 
                color: isRealTimeConnected ? '#28a745' : '#dc3545',
                fontWeight: '500'
              }}>
                {isRealTimeConnected ? '🟢 Connected' : '🔴 Disconnected'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Firebase Path Info */}
      <Card className="bg-white rounded-2xl shadow-md border" style={{ borderColor: '#e9ecef' }}>
        <CardContent className="pt-6">
          <div className="text-center space-y-2">
            <p style={{ fontSize: '0.875rem', color: '#6c757d' }}>
              Listening to Firebase path: <code style={{ 
                backgroundColor: '#f8f9fa', 
                padding: '0.25rem 0.5rem', 
                borderRadius: '0.25rem',
                fontFamily: 'monospace',
                color: '#28a745',
                fontSize: '0.8rem'
              }}>/liveData</code>
            </p>
            <p style={{ fontSize: '0.75rem', color: '#adb5bd' }}>
              Data updates automatically when ESP32 sends new values
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}