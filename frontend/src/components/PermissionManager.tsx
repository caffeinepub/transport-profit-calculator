import React from 'react';
import { Bell, X, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNotificationPermission } from '@/hooks/useNotificationPermission';

const PermissionManager: React.FC = () => {
  const { showPrompt, requestPermission, dismissPrompt } = useNotificationPermission();

  if (!showPrompt) return null;

  return (
    <div className="mx-3 mt-2 mb-1 rounded-xl border border-primary/30 bg-card shadow-amber overflow-hidden">
      <div className="flex items-start gap-3 p-4">
        {/* Icon */}
        <div className="flex-shrink-0 mt-0.5 w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center">
          <Bell className="w-4 h-4 text-primary" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground leading-snug">
            Enable Fleet Alerts
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
            Get notified about daily profit summaries and important fleet updates.
          </p>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-3">
            <Button
              size="sm"
              className="h-8 px-4 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5"
              onClick={requestPermission}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              Allow
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 px-3 text-xs text-muted-foreground hover:text-foreground"
              onClick={dismissPrompt}
            >
              Not Now
            </Button>
          </div>
        </div>

        {/* Dismiss X */}
        <button
          onClick={dismissPrompt}
          className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors p-0.5 rounded"
          aria-label="Dismiss notification prompt"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default PermissionManager;
