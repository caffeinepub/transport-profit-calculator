import React, { useEffect, useState } from 'react';
import SplashBackground from './SplashBackground';

interface SplashScreenProps {
  onDismiss: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onDismiss }) => {
  const [phase, setPhase] = useState<'enter' | 'visible' | 'exit'>('enter');

  useEffect(() => {
    // Phase 1: enter animation plays (0 → 0.6s)
    const enterTimer = setTimeout(() => {
      setPhase('visible');
    }, 600);

    // Phase 2: auto-dismiss after 3.5s total
    const dismissTimer = setTimeout(() => {
      handleDismiss();
    }, 3500);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(dismissTimer);
    };
  }, []);

  const handleDismiss = () => {
    if (phase === 'exit') return;
    setPhase('exit');
    setTimeout(() => {
      onDismiss();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] overflow-hidden cursor-pointer select-none"
      onClick={handleDismiss}
      aria-label="Welcome screen, tap to skip"
    >
      {/* Animated canvas background */}
      <SplashBackground />

      {/* Overlay gradient for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, rgba(5,13,26,0.5) 100%)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center h-full px-8"
        style={{
          opacity: phase === 'exit' ? 0 : 1,
          transform: phase === 'exit' ? 'scale(0.96)' : 'scale(1)',
          transition: 'opacity 0.6s ease-in-out, transform 0.6s ease-in-out',
        }}
      >
        {/* Logo */}
        <div
          style={{
            opacity: phase === 'enter' ? 0 : 1,
            transform: phase === 'enter' ? 'translateY(30px) scale(0.85)' : 'translateY(0) scale(1)',
            transition: 'opacity 0.7s cubic-bezier(0.34,1.56,0.64,1), transform 0.7s cubic-bezier(0.34,1.56,0.64,1)',
          }}
        >
          <div className="relative mb-6">
            {/* Amber glow ring behind logo */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(245,158,11,0.35) 0%, transparent 70%)',
                transform: 'scale(1.8)',
                animation: 'splashGlow 2s ease-in-out infinite alternate',
              }}
            />
            <img
              src="/assets/generated/fleet-logo.dim_256x256.png"
              alt="FleetProfit Logo"
              className="relative w-24 h-24 rounded-2xl shadow-2xl"
              style={{
                boxShadow: '0 0 40px rgba(245,158,11,0.4), 0 8px 32px rgba(0,0,0,0.6)',
              }}
            />
          </div>
        </div>

        {/* App name */}
        <div
          style={{
            opacity: phase === 'enter' ? 0 : 1,
            transform: phase === 'enter' ? 'translateY(24px)' : 'translateY(0)',
            transition: 'opacity 0.7s ease-out 0.15s, transform 0.7s ease-out 0.15s',
          }}
        >
          <h1
            className="text-5xl font-bold tracking-tight text-center mb-1"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 40%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
            }}
          >
            FleetProfit
          </h1>
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: phase === 'enter' ? 0 : 1,
            transform: phase === 'enter' ? 'translateY(20px)' : 'translateY(0)',
            transition: 'opacity 0.7s ease-out 0.3s, transform 0.7s ease-out 0.3s',
          }}
        >
          <p
            className="text-base text-center font-medium tracking-widest uppercase mt-2 mb-10"
            style={{ color: 'rgba(251,191,36,0.75)', letterSpacing: '0.2em' }}
          >
            Track Your Fleet. Maximize Your Profit.
          </p>
        </div>

        {/* Animated divider */}
        <div
          style={{
            opacity: phase === 'enter' ? 0 : 1,
            transform: phase === 'enter' ? 'scaleX(0)' : 'scaleX(1)',
            transition: 'opacity 0.5s ease-out 0.45s, transform 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.45s',
            transformOrigin: 'center',
          }}
        >
          <div
            className="w-32 h-0.5 rounded-full mb-10"
            style={{
              background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)',
            }}
          />
        </div>

        {/* Feature pills */}
        <div
          className="flex gap-3 flex-wrap justify-center"
          style={{
            opacity: phase === 'enter' ? 0 : 1,
            transform: phase === 'enter' ? 'translateY(16px)' : 'translateY(0)',
            transition: 'opacity 0.6s ease-out 0.55s, transform 0.6s ease-out 0.55s',
          }}
        >
          {['📦 Fleet Management', '💰 Profit Tracking', '📊 Analytics'].map((pill) => (
            <span
              key={pill}
              className="px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                background: 'rgba(245,158,11,0.12)',
                border: '1px solid rgba(245,158,11,0.25)',
                color: 'rgba(251,191,36,0.9)',
              }}
            >
              {pill}
            </span>
          ))}
        </div>

        {/* Skip hint */}
        <div
          className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-2"
          style={{
            opacity: phase === 'enter' ? 0 : 0.5,
            transition: 'opacity 0.6s ease-out 0.8s',
          }}
        >
          {/* Pulsing dots loader */}
          <div className="flex gap-1.5 mb-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: '#f59e0b',
                  animation: `splashDot 1.2s ease-in-out ${i * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Tap anywhere to continue
          </p>
        </div>
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes splashGlow {
          from { opacity: 0.6; transform: scale(1.6); }
          to   { opacity: 1;   transform: scale(2.0); }
        }
        @keyframes splashDot {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.3; }
          40%            { transform: scale(1.0); opacity: 1;   }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
