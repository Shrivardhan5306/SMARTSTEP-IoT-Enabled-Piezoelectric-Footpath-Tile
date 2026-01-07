import React, { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade in animation
    setTimeout(() => setIsVisible(true), 100);

    // Complete splash screen
    const timer = setTimeout(() => {
      onComplete();
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden transition-opacity duration-1000"
      style={{
        background: 'linear-gradient(135deg, #28a745 0%, #20c997 50%, #007bff 100%)',
        opacity: isVisible ? 1 : 0
      }}
    >
      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full opacity-5"></div>
      <div className="absolute bottom-32 right-16 w-40 h-40 bg-white rounded-full opacity-5"></div>
      <div className="absolute top-1/2 right-10 w-24 h-24 bg-white rounded-full opacity-5"></div>
      
      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center space-y-8 px-6">
        {/* Animated logo container */}
        <div className="relative flex items-center justify-center">
          {/* Outer glow rings */}
          <div className="absolute w-32 h-32 rounded-full bg-white opacity-20 animate-ping"></div>
          <div className="absolute w-28 h-28 rounded-full bg-white opacity-30 animate-pulse"></div>
          
          {/* Logo circle */}
          <div 
            className="relative w-24 h-24 rounded-full flex items-center justify-center shadow-2xl"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}
          >
            <Zap className="w-14 h-14" style={{ color: '#28a745' }} fill="#28a745" />
          </div>
        </div>

        {/* App name and tagline */}
        <div className="text-center space-y-3">
          <h1 
            className="tracking-wider"
            style={{
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#ffffff',
              textShadow: '0 2px 10px rgba(0,0,0,0.2)',
              letterSpacing: '0.1em'
            }}
          >
            SMARTSTEP
          </h1>
          
          <div 
            className="w-20 h-1 mx-auto rounded-full"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)' }}
          ></div>
          
          <p 
            className="max-w-xs leading-relaxed px-4"
            style={{
              fontSize: '1.125rem',
              color: 'rgba(255, 255, 255, 0.95)',
              textShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}
          >
            Energy Harvesting Tile with<br />
            Wireless Monitoring
          </p>
        </div>

        {/* Tagline */}
        <div 
          className="text-center px-6 py-3 rounded-full"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <p 
            style={{
              fontSize: '0.875rem',
              color: 'rgba(255, 255, 255, 0.9)',
              fontWeight: 500,
              letterSpacing: '0.05em'
            }}
          >
            🌱 Harvesting Energy. Powering Tomorrow.
          </p>
        </div>
      </div>

      {/* Loading indicator */}
      <div className="absolute bottom-20 flex flex-col items-center space-y-3">
        <div 
          className="w-10 h-10 rounded-full animate-spin"
          style={{
            border: '3px solid rgba(255, 255, 255, 0.2)',
            borderTopColor: '#ffffff'
          }}
        ></div>
        <p 
          style={{
            fontSize: '0.875rem',
            color: 'rgba(255, 255, 255, 0.8)',
            letterSpacing: '0.05em'
          }}
        >
          Loading your dashboard...
        </p>
      </div>

      {/* Floating particles */}
      <div 
        className="absolute top-24 right-12 w-2 h-2 rounded-full animate-bounce"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
      ></div>
      <div 
        className="absolute top-40 left-16 w-1.5 h-1.5 rounded-full animate-pulse"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.6)' }}
      ></div>
      <div 
        className="absolute bottom-40 left-20 w-2 h-2 rounded-full animate-ping"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}
      ></div>
      <div 
        className="absolute bottom-1/3 right-24 w-1 h-1 rounded-full animate-pulse"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
      ></div>
    </div>
  );
}