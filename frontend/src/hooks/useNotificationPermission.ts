import { useState, useRef, useEffect } from 'react';

type PermissionStatus = 'granted' | 'denied' | 'default' | 'unsupported';

interface UseNotificationPermissionReturn {
  permission: PermissionStatus;
  showPrompt: boolean;
  requestPermission: () => Promise<void>;
  dismissPrompt: () => void;
}

export function useNotificationPermission(): UseNotificationPermissionReturn {
  const dismissed = useRef(false);

  const getInitialPermission = (): PermissionStatus => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return 'unsupported';
    }
    return Notification.permission as PermissionStatus;
  };

  const [permission, setPermission] = useState<PermissionStatus>(getInitialPermission);
  const [dismissed_, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    setPermission(Notification.permission as PermissionStatus);
  }, []);

  const requestPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    try {
      const result = await Notification.requestPermission();
      setPermission(result as PermissionStatus);
    } catch {
      // Some browsers throw if called outside user gesture; silently ignore
    }
  };

  const dismissPrompt = () => {
    dismissed.current = true;
    setDismissed(true);
  };

  const showPrompt =
    permission === 'default' &&
    !dismissed_ &&
    !dismissed.current;

  return { permission, showPrompt, requestPermission, dismissPrompt };
}
