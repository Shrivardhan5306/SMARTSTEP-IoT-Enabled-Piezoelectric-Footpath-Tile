import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  BugIcon, 
  Database, 
  Wifi, 
  CheckCircleIcon, 
  XCircleIcon,
  RefreshCwIcon 
} from 'lucide-react';
import { FirebaseApiService } from '../services/firebase-api';
import { FirebaseIoTService } from '../services/firebase-iot';

export function DebugPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const loadUserInfo = async () => {
      const user = await FirebaseApiService.getCurrentUser();
      setCurrentUser(user);
    };
    loadUserInfo();
  }, [isOpen]);

  const checkHealth = async () => {
    setIsChecking(true);
    try {
      const user = await FirebaseApiService.getCurrentUser();
      setHealthStatus({ 
        available: user !== null,
        message: user ? `Connected as ${user.email}` : 'Not authenticated'
      });
    } catch (error) {
      setHealthStatus({ 
        available: false, 
        message: error instanceof Error ? error.message : 'Unknown error' 
      });
    } finally {
      setIsChecking(false);
    }
  };

  const runAPITests = async () => {
    setIsChecking(true);
    const tests = [];

    // Test 1: Firebase Auth check
    try {
      const user = await FirebaseApiService.getCurrentUser();
      tests.push({
        name: 'Firebase Authentication',
        success: user !== null,
        message: user ? `Logged in as ${user.email}` : 'Not authenticated',
        url: 'Firebase Auth'
      });
    } catch (error) {
      tests.push({
        name: 'Firebase Authentication',
        success: false,
        message: error instanceof Error ? error.message : 'Failed',
        url: 'Firebase Auth'
      });
    }

    // Test 2: Realtime Database connection
    try {
      const summary = await FirebaseIoTService.getDashboardSummary();
      tests.push({
        name: 'Realtime Database',
        success: true,
        message: `Retrieved ${summary.hourlyData.length} data points`,
        url: 'Firebase Realtime DB'
      });
    } catch (error) {
      tests.push({
        name: 'Realtime Database',
        success: false,
        message: error instanceof Error ? error.message : 'Failed',
        url: 'Firebase Realtime DB'
      });
    }

    // Test 3: Device status
    try {
      const device = await FirebaseIoTService.getDeviceStatus('esp32_device_001');
      tests.push({
        name: 'Device Status',
        success: device !== null,
        message: device ? `Device: ${device.name}` : 'No device found',
        url: 'Firebase /devices'
      });
    } catch (error) {
      tests.push({
        name: 'Device Status',
        success: false,
        message: error instanceof Error ? error.message : 'Failed',
        url: 'Firebase /devices'
      });
    }

    setTestResults(tests);
    setIsChecking(false);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-20 right-4 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          size="sm"
          variant="outline"
          className="bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700"
        >
          <BugIcon className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-20 right-4 z-50 w-80">
      <Card className="bg-gray-900 border-gray-700 text-gray-100">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm flex items-center gap-2">
              <BugIcon className="w-4 h-4" />
              API Debug Panel
            </CardTitle>
            <Button
              onClick={() => setIsOpen(false)}
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
            >
              ×
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* API Status */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium">Backend Status</span>
              <Button
                onClick={checkHealth}
                size="sm"
                variant="ghost"
                className="h-6 px-2"
                disabled={isChecking}
              >
                <RefreshCwIcon className={`w-3 h-3 ${isChecking ? 'animate-spin' : ''}`} />
              </Button>
            </div>
            
            {healthStatus && (
              <div className="flex items-center gap-2">
                {healthStatus.available ? (
                  <>
                    <CheckCircleIcon className="w-4 h-4 text-green-400" />
                    <Badge variant="default" className="text-xs">Connected</Badge>
                  </>
                ) : (
                  <>
                    <XCircleIcon className="w-4 h-4 text-red-400" />
                    <Badge variant="secondary" className="text-xs">Mock Mode</Badge>
                  </>
                )}
              </div>
            )}
            
            {healthStatus && (
              <p className="text-xs text-gray-400 mt-1">
                {healthStatus.message}
              </p>
            )}
          </div>

          {/* Backend URL */}
          <div>
            <span className="text-xs font-medium">Backend URL</span>
            <p className="text-xs text-gray-400 font-mono">
              http://localhost:3001/api
            </p>
          </div>

          {/* Test Results */}
          {testResults.length > 0 && (
            <div>
              <span className="text-xs font-medium">API Tests</span>
              <div className="space-y-2 mt-2">
                {testResults.map((test, index) => (
                  <div key={index} className="flex items-start gap-2">
                    {test.success ? (
                      <CheckCircleIcon className="w-3 h-3 text-green-400 mt-0.5" />
                    ) : (
                      <XCircleIcon className="w-3 h-3 text-red-400 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-xs font-medium">{test.name}</p>
                      <p className="text-xs text-gray-400">{test.url}</p>
                      <p className="text-xs text-gray-500">{test.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2">
            <Button
              onClick={runAPITests}
              size="sm"
              className="w-full"
              disabled={isChecking}
            >
              {isChecking ? 'Testing...' : 'Run API Tests'}
            </Button>
            
            <div className="text-xs text-gray-500 space-y-1">
              <p>💡 <strong>Backend not running?</strong></p>
              <p>1. Navigate to backend-setup/</p>
              <p>2. Run: npm install && npm run dev</p>
              <p>3. Backend should start on port 3001</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}