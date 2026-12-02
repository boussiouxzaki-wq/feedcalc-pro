import React from 'react';
import { WifiOff, RefreshCw, Calculator } from 'lucide-react';
import { Language } from '../types';

interface OfflineScreenProps {
  lang: Language;
  isOnline: boolean;
  dismissed: boolean;
  onRetry: () => void;
  onContinueOffline: () => void;
}

const COPY: Record<
  Language,
  {
    title: string;
    desc: string;
    retry: string;
    continueBtn: string;
    banner: string;
  }
> = {
  ar: {
    title: 'لا يوجد اتصال بالإنترنت',
    desc: 'تعذّر الاتصال بالشبكة حالياً. يمكنك إعادة المحاولة أو متابعة استخدام حاسبة الأعلاف والطاقة الشمسية محلياً بدون إنترنت.',
    retry: 'إعادة المحاولة',
    continueBtn: 'المتابعة بدون إنترنت',
    banner: 'وضع عدم الاتصال — الحسابات تعمل محلياً بالكامل',
  },
  en: {
    title: 'No Internet Connection',
    desc: 'You appear to be offline. You can retry connecting or continue using Feed & Solar calculators locally offline.',
    retry: 'Retry Connection',
    continueBtn: 'Continue Offline',
    banner: 'Offline Mode — Local calculators are active',
  },
  fr: {
    title: 'Pas de connexion Internet',
    desc: 'Vous êtes actuellement hors ligne. Réessayez ou continuez à utiliser les calculateurs localement sans Internet.',
    retry: 'Réessayer',
    continueBtn: 'Continuer hors ligne',
    banner: 'Mode hors ligne — Calculs locaux actifs',
  },
  es: {
    title: 'Sin conexión a Internet',
    desc: 'No hay conexión en este momento. Puedes reintentar o continuar usando las calculadoras sin conexión.',
    retry: 'Reintentar',
    continueBtn: 'Continuar sin conexión',
    banner: 'Modo sin conexión — Cálculos locales activos',
  },
  de: {
    title: 'Keine Internetverbindung',
    desc: 'Sie sind derzeit offline. Sie können es erneut versuchen oder die Rechner lokal ohne Internet weiter nutzen.',
    retry: 'Erneut versuchen',
    continueBtn: 'Offline fortfahren',
    banner: 'Offline-Modus — Lokale Rechner aktiv',
  },
  zh: {
    title: '无网络连接',
    desc: '当前处于离线状态。您可以重试连接，或继续离线使用本地饲料与太阳能计算器。',
    retry: '重试连接',
    continueBtn: '离线继续使用',
    banner: '离线模式 — 本地计算可用',
  },
};

export const OfflineScreen: React.FC<OfflineScreenProps> = ({
  lang,
  isOnline,
  dismissed,
  onRetry,
  onContinueOffline,
}) => {
  if (isOnline) return null;

  const copy = COPY[lang];

  // Slim top bar once user chooses to continue offline
  if (dismissed) {
    return (
      <div className="bg-amber-500 text-white px-4 py-2 text-xs font-bold flex items-center justify-between gap-2 no-print">
        <div className="flex items-center gap-2 min-w-0">
          <WifiOff className="size-4 shrink-0" />
          <span className="truncate">{copy.banner}</span>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1 rounded-lg bg-white/20 hover:bg-white/30 px-2.5 py-1 text-[11px] font-extrabold shrink-0 cursor-pointer transition"
        >
          <RefreshCw className="size-3" />
          <span>{copy.retry}</span>
        </button>
      </div>
    );
  }

  // Dedicated native-style Offline Screen overlay
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-50 flex flex-col items-center justify-center p-6 text-center"
    >
      <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-7 shadow-xl space-y-5">
        <div className="mx-auto size-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
          <WifiOff className="size-8" />
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-slate-900">{copy.title}</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{copy.desc}</p>
        </div>

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={onRetry}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-3 text-sm shadow-sm transition cursor-pointer"
          >
            <RefreshCw className="size-4" />
            <span>{copy.retry}</span>
          </button>

          <button
            type="button"
            onClick={onContinueOffline}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold px-4 py-3 text-sm transition cursor-pointer"
          >
            <Calculator className="size-4 text-emerald-600" />
            <span>{copy.continueBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
