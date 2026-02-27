import React from 'react';

interface EmptyStateProps {
  message: string;
  subMessage?: string;
  action?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message, subMessage, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center animate-fade-in">
      <img
        src="/assets/generated/fleet-logo.dim_256x256.png"
        alt="Fleet Logo"
        className="w-24 h-24 object-contain opacity-30 mb-5"
      />
      <h3 className="font-display font-semibold text-lg text-foreground mb-1">{message}</h3>
      {subMessage && (
        <p className="text-sm text-muted-foreground mb-5">{subMessage}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
