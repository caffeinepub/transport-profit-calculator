import React from 'react';
import CurrencyPicker from './CurrencyPicker';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-card">
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="flex-1">
          <h1 className="font-display font-bold text-lg leading-tight text-amber-brand">
            FleetProfit
          </h1>
          <p className="text-xs text-muted-foreground leading-none">Transport Manager</p>
        </div>
        <CurrencyPicker />
      </div>
    </header>
  );
};

export default Header;
