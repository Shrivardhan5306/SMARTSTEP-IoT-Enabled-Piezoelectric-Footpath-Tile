import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Shield, 
  Info, 
  ChevronRight,
  Moon,
  Volume2,
  Vibrate,
  LogOut
} from 'lucide-react';
import { BottomNav } from './BottomNav';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

interface SettingsScreenProps {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
  user: any;
}

export function SettingsScreen({ onNavigate, onLogout, user }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [sound, setSound] = useState(true);
  const [vibration, setVibration] = useState(true);

  const handleLogout = () => {
    toast.success('Logged out successfully');
    onLogout();
  };

  const settingsSections = [
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Profile Settings',
          value: user?.email,
          action: () => toast.info('Profile settings coming soon')
        },
        {
          icon: Shield,
          label: 'Privacy & Security',
          action: () => toast.info('Privacy settings coming soon')
        }
      ]
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: Bell,
          label: 'Notifications',
          toggle: true,
          value: notifications,
          onChange: setNotifications
        },
        {
          icon: Moon,
          label: 'Dark Mode',
          toggle: true,
          value: darkMode,
          onChange: setDarkMode
        },
        {
          icon: Volume2,
          label: 'Sound',
          toggle: true,
          value: sound,
          onChange: setSound
        },
        {
          icon: Vibrate,
          label: 'Vibration',
          toggle: true,
          value: vibration,
          onChange: setVibration
        }
      ]
    },
    {
      title: 'About',
      items: [
        {
          icon: Info,
          label: 'App Version',
          value: 'v1.0.0',
          action: () => toast.info('You are using the latest version')
        },
        {
          icon: Info,
          label: 'Terms & Conditions',
          action: () => toast.info('Terms & Conditions')
        },
        {
          icon: Info,
          label: 'Privacy Policy',
          action: () => toast.info('Privacy Policy')
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-white">
            Settings
          </h2>
        </div>

        {/* User Profile Card */}
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-white">
                {user?.name || 'User'}
              </h3>
              <p className="text-white/80">
                {user?.email || 'user@email.com'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="p-6 space-y-6">
        {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sectionIndex * 0.1 }}
            className="space-y-3"
          >
            <h3 className="text-gray-700 px-2">
              {section.title}
            </h3>
            
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {section.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`${
                    itemIndex !== section.items.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  {item.toggle ? (
                    <div className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-purple-600" />
                        </div>
                        <p className="text-gray-800">
                          {item.label}
                        </p>
                      </div>
                      <Switch
                        checked={item.value as boolean}
                        onCheckedChange={(checked) => {
                          item.onChange?.(checked);
                          toast.success(`${item.label} ${checked ? 'enabled' : 'disabled'}`);
                        }}
                      />
                    </div>
                  ) : (
                    <button
                      onClick={item.action}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-purple-600" />
                        </div>
                        <div className="text-left">
                          <p className="text-gray-800">
                            {item.label}
                          </p>
                          {item.value && (
                            <p className="text-gray-600">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            onClick={handleLogout}
            className="w-full h-14 bg-red-500 hover:bg-red-600 text-white rounded-2xl shadow-lg"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center space-y-2 pb-4"
        >
          <p className="text-gray-600">
            SMARTSTEP IoT Monitor
          </p>
          <p className="text-gray-500">
            Made with ❤️ for sustainable energy
          </p>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentScreen="settings" onNavigate={onNavigate} />
    </div>
  );
}
