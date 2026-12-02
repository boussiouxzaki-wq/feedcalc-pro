import { useEffect, useState } from 'react';

function detectStandaloneApp(): boolean {
  if (typeof window === 'undefined') return false;

  const isStandaloneMedia =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches;

  const isIOSStandalone =
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;

  const isAndroidTWA =
    typeof document !== 'undefined' &&
    typeof document.referrer === 'string' &&
    document.referrer.startsWith('android-app://');

  const hasAppQueryParam =
    new URLSearchParams(window.location.search).get('app') === '1';

  return isStandaloneMedia || isIOSStandalone || isAndroidTWA || hasAppQueryParam;
}

export function useAppEnvironment() {
  const [isStandaloneApp, setIsStandaloneApp] = useState<boolean>(() => detectStandaloneApp());
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    setIsStandaloneApp(detectStandaloneApp());

    const mqStandalone = window.matchMedia('(display-mode: standalone)');
    const mqFullscreen = window.matchMedia('(display-mode: fullscreen)');
    const handleDisplayChange = () => setIsStandaloneApp(detectStandaloneApp());

    mqStandalone.addEventListener?.('change', handleDisplayChange);
    mqFullscreen.addEventListener?.('change', handleDisplayChange);
    window.addEventListener('appinstalled', handleDisplayChange);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      mqStandalone.removeEventListener?.('change', handleDisplayChange);
      mqFullscreen.removeEventListener?.('change', handleDisplayChange);
      window.removeEventListener('appinstalled', handleDisplayChange);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return {
    isStandaloneApp,
    isOnline,
  };
}
