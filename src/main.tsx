import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  error: Error | null;
}

class RootErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  declare props: Readonly<{ children: React.ReactNode }>;
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          dir="rtl"
          className="min-h-screen flex items-center justify-center bg-slate-50 p-6 text-slate-900 font-sans"
        >
          <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 text-center">
            <h1 className="text-base font-bold text-slate-900">
              حدث خلل مؤقت أثناء عرض الصفحة
            </h1>
            <p className="text-xs text-slate-600 leading-relaxed">
              {this.state.error.message || 'تعذر تحميل الواجهة بسبب بيانات محفوظة قديمة.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold cursor-pointer"
              >
                إعادة تحميل الصفحة
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.clear();
                  } catch {}
                  window.location.reload();
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                مسح الذاكرة المؤقتة وإعادة التشغيل
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

if (import.meta.env.PROD) {
  // Automatically register & aggressively keep the Service Worker updated in production PWA/TWA builds
  const RELOAD_GUARD_KEY = 'feedcalc_sw_reloaded_at';
  let isReloadingForUpdate = false;
  const hadControllerInitially =
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    Boolean(navigator.serviceWorker.controller);

  const safelyReloadOnce = () => {
    if (isReloadingForUpdate) return;
    try {
      const last = Number(sessionStorage.getItem(RELOAD_GUARD_KEY) || '0');
      if (Date.now() - last < 15000) return;
      sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
    } catch {
      // Ignore storage access errors
    }
    isReloadingForUpdate = true;
    window.location.reload();
  };

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      // Only auto-reload when upgrading an existing installed controller (not first-time install)
      if (hadControllerInitially) {
        safelyReloadOnce();
      }
    });
  }

  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      updateSW(true);
    },
    onRegisteredSW(swUrl, registration) {
      if (!registration) return;

      const checkForUpdate = () => {
        if (!navigator.onLine) return;
        fetch(swUrl, { cache: 'no-store' })
          .then((res) => {
            if (res.status === 200) {
              return registration.update();
            }
          })
          .catch(() => {
            // Silently ignore offline/network errors
          });
      };

      // Check shortly after launch, on foreground focus, on reconnect, and every 15 minutes
      setTimeout(checkForUpdate, 3000);
      setInterval(checkForUpdate, 15 * 60 * 1000);
      window.addEventListener('online', checkForUpdate);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          checkForUpdate();
        }
      });
    },
    onOfflineReady() {
      console.log('Smart Feed Calculator is ready for 100% offline usage.');
    },
  });
} else {
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((reg) => reg.unregister());
    }).catch(() => {});
  }
  if (typeof window !== 'undefined' && 'caches' in window) {
    window.caches.keys().then((keys) => {
      keys.forEach((key) => window.caches.delete(key));
    }).catch(() => {});
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </StrictMode>,
);
