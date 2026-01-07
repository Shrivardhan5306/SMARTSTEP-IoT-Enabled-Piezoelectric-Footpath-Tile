import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { UserIcon, WifiIcon, BellIcon, LogOutIcon, InfoIcon, SettingsIcon } from 'lucide-react';

interface User {
  uid: string;
  email: string;
  name: string;
  avatar_url?: string;
}

interface SettingsScreenProps {
  onLogout?: () => void;
  isLoggedIn?: boolean;
  user?: User | null;
}

export function SettingsScreen({ onLogout, isLoggedIn = false, user }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState(true);
  const [wifiConnected, setWifiConnected] = useState(true);

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center py-4">
        <h1 className="text-2xl font-semibold text-gray-800">Settings</h1>
        <p className="text-sm text-gray-600 mt-1">App Configuration</p>
      </div>

      {/* User Profile */}
      <Card className="shadow-lg border-0 bg-white rounded-2xl overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800 flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-blue-600" />
            </div>
            <span>User Profile</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center overflow-hidden">
              {user?.avatar_url ? (
                <img 
                  src={user.avatar_url} 
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white font-semibold text-xl">
                  {isLoggedIn && user ? user.name.charAt(0).toUpperCase() : 'G'}
                </span>
              )}
            </div>
            <div>
              <p className="font-medium text-gray-800">
                {isLoggedIn && user ? user.name : 'Guest User'}
              </p>
              <p className="text-sm text-gray-600">
                {isLoggedIn && user ? user.email : 'Limited access mode'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Project ID: {isLoggedIn && user ? `SMART-${user.uid.toString().padStart(3, '0')}` : 'GUEST-SESSION'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Device Settings */}
      <Card className="shadow-lg border-0 bg-white rounded-2xl overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800 flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <SettingsIcon className="w-5 h-5 text-gray-600" />
            </div>
            <span>Device Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* WiFi Setup */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <WifiIcon className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-gray-800">WiFi Connection</p>
                <p className="text-sm text-gray-600">SMARTSTEP_Network</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${wifiConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm text-gray-600">{wifiConnected ? 'Connected' : 'Disconnected'}</span>
            </div>
          </div>

          <Separator />

          {/* Notifications */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <BellIcon className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-gray-800">Notifications</p>
                <p className="text-sm text-gray-600">Energy alerts & updates</p>
              </div>
            </div>
            <Switch
              checked={notifications}
              onCheckedChange={setNotifications}
              className="data-[state=checked]:bg-green-600"
            />
          </div>
        </CardContent>
      </Card>

      {/* App Information */}
      <Card className="shadow-lg border-0 bg-gray-50 rounded-2xl overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800 flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
              <InfoIcon className="w-5 h-5 text-gray-600" />
            </div>
            <span>App Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">App Version:</span>
            <span className="text-sm font-medium text-gray-800">1.2.4</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Build Number:</span>
            <span className="text-sm font-medium text-gray-800">2024.09.001</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Last Updated:</span>
            <span className="text-sm font-medium text-gray-800">Sept 10, 2024</span>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button 
          variant="outline" 
          className="w-full rounded-xl py-6 border-gray-200 text-gray-700 hover:bg-gray-50"
        >
          <WifiIcon className="w-5 h-5 mr-2" />
          Configure WiFi Settings
        </Button>

        <Button 
          variant="outline" 
          onClick={onLogout}
          className="w-full rounded-xl py-6 border-red-200 text-red-600 hover:bg-red-50"
        >
          <LogOutIcon className="w-5 h-5 mr-2" />
          {isLoggedIn ? 'Logout' : 'Return to Login'}
        </Button>
      </div>

      {/* Footer */}
      <div className="text-center py-4">
        <p className="text-xs text-gray-500">
          SMARTSTEP © 2024 • Energy Harvesting Technology
        </p>
      </div>
    </div>
  );
}