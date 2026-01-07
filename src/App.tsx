import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/splash-screen';
import { LoginScreen } from './components/login-screen';
import { RegisterScreen } from './components/register-screen';
import { DashboardScreen } from './components/dashboard-screen';
import { AnalyticsScreen } from './components/analytics-screen';
import { ControlScreen } from './components/control-screen';
import { SettingsScreen } from './components/settings-screen';
import { BottomNavigation } from './components/bottom-navigation';
import { FirebaseApiService } from './services/firebase-api';

type AppState = 'splash' | 'login' | 'register' | 'main';

interface User {
  uid: string;
  email: string;
  name: string;
  avatar_url?: string;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>('splash');
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Add Permissions-Policy meta tag for FedCM support
  useEffect(() => {
    // Add the meta tag for identity-credentials-get permission
    const existingMeta = document.querySelector('meta[http-equiv="Permissions-Policy"]');
    if (!existingMeta) {
      const meta = document.createElement('meta');
      meta.httpEquiv = 'Permissions-Policy';
      meta.content = 'identity-credentials-get=(self "https://accounts.google.com")';
      document.head.appendChild(meta);
    }
  }, []);

  // Check if user was previously logged in using Firebase Auth
  useEffect(() => {
    const checkAuthStatus = async () => {
      const unsubscribe = FirebaseApiService.onAuthStateChange((user) => {
        if (user) {
          setCurrentUser(user);
          setIsLoggedIn(true);
          setAppState('main');
        } else {
          setIsLoggedIn(false);
          // Don't change appState here to allow splash screen to complete
        }
      });

      return unsubscribe;
    };

    checkAuthStatus();
  }, []);

  const handleSplashComplete = () => {
    if (isLoggedIn) {
      setAppState('main');
    } else {
      setAppState('login');
    }
  };

  const handleLogin = (user?: User) => {
    setIsLoggedIn(true);
    if (user) {
      setCurrentUser(user);
    }
    setAppState('main');
  };

  const handleRegister = (user?: User) => {
    if (user) {
      // If registration was successful and user is provided, log them in
      setIsLoggedIn(true);
      setCurrentUser(user);
      setAppState('main');
    } else {
      // If registration was successful but no user provided, go to login
      setAppState('login');
    }
  };

  const handleShowRegister = () => {
    setAppState('register');
  };

  const handleBackToLogin = () => {
    setAppState('login');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    FirebaseApiService.signOut();
    setAppState('login');
    setActiveScreen('dashboard');
  };

  const renderMainScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <DashboardScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'control':
        return <ControlScreen />;
      case 'settings':
        return <SettingsScreen onLogout={handleLogout} isLoggedIn={isLoggedIn} user={currentUser} />;
      default:
        return <DashboardScreen />;
    }
  };

  if (appState === 'splash') {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  if (appState === 'login') {
    return <LoginScreen onLogin={handleLogin} onRegister={handleShowRegister} />;
  }

  if (appState === 'register') {
    return <RegisterScreen onRegister={handleRegister} onBackToLogin={handleBackToLogin} />;
  }

  return (
    <div className="h-screen bg-white flex flex-col max-w-md mx-auto border-x border-gray-200 shadow-xl">
      <div className="flex-1 overflow-y-auto pb-20">
        {renderMainScreen()}
      </div>
      <BottomNavigation activeScreen={activeScreen} onScreenChange={setActiveScreen} />
    </div>
  );
}