import React, { useState, useEffect } from 'react';
import { Badge } from './ui/badge';
import { Database, Wifi } from 'lucide-react';
import { FirebaseApiService } from '../services/firebase-api';

export function ApiStatus() {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      setIsChecking(true);
      try {
        // Check if Firebase is initialized and user is authenticated
        const user = await FirebaseApiService.getCurrentUser();
        setIsConnected(user !== null);
      } catch (error) {
        setIsConnected(false);
      } finally {
        setIsChecking(false);
      }
    };

    checkStatus();
    
    // Check status every 30 seconds
    const interval = setInterval(checkStatus, 30000);
    
    return () => clearInterval(interval);
  }, []);

  if (isChecking) {
    return (
      <Badge variant="secondary" className="text-xs">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse mr-1"></div>
        Checking...
      </Badge>
    );
  }

  return (
    <Badge 
      variant={isConnected ? "default" : "secondary"} 
      className="text-xs"
      style={isConnected ? { backgroundColor: '#28a745', color: 'white' } : undefined}
    >
      {isConnected ? (
        <>
          <Database className="w-3 h-3 mr-1" />
          Firebase Connected
        </>
      ) : (
        <>
          <Wifi className="w-3 h-3 mr-1" />
          Offline Mode
        </>
      )}
    </Badge>
  );
}