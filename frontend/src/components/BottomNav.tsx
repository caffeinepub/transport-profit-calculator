import React from 'react';
import { useNavigate, useLocation } from '@tanstack/react-router';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', label: 'Dashboard' },
  { path: '/vehicles', label: 'Vehicles' },
  { path: '/entry', label: 'Entry' },
  { path: '/market', label: 'Market' },
];

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-bottom">
      <div className="flex items-stretch">
        {navItems.map(({ path, label }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate({ to: path })}
              className={cn(
                'flex-1 flex flex-col items-center justify-center py-3 min-h-[56px] transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <span className={cn(
                'text-sm font-medium leading-none',
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground'
              )}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
