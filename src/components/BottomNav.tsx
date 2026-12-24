import React from 'react';
import { Calculator, CloudSun, Sun, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { AppTab } from './AppTopBar';

interface BottomNavProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  lang: Language;
  isStandaloneApp: boolean;
  isActivated: boolean;
}

const LABELS: Record<AppTab, Record<Language, string>> = {
  calculator: {
    ar: 'الحاسبة',
    en: 'Calculator',
    fr: 'Calculateur',
    es: 'Calculadora',
    de: 'Rechner',
    zh: '计算器',
  },
  climate: {
    ar: 'تنبيهات المناخ',
    en: 'Climate Alerts',
    fr: 'Météo & Alertes',
    es: 'Clima y Alertas',
    de: 'Wetteralarme',
    zh: '气象预警',
  },
  solar: {
    ar: 'الطاقة الشمسية',
    en: 'Solar',
    fr: 'Solaire',
    es: 'Solar',
    de: 'Solar',
    zh: '太阳能',
  },
  account: {
    ar: 'التفعيل',
    en: 'License',
    fr: 'Licence',
    es: 'Licencia',
    de: 'Lizenz',
    zh: '授权',
  },
};

interface TabTheme {
  activeBg: string;
  activeText: string;
  activeRing: string;
  idleBg: string;
  idleIcon: string;
  idleText: string;
  indicator: string;
}

const TAB_THEMES: Record<AppTab, TabTheme> = {
  calculator: {
    activeBg: 'bg-emerald-600 text-white shadow-sm',
    activeText: 'text-emerald-800 font-extrabold',
    activeRing: 'ring-1 ring-emerald-200',
    idleBg: 'bg-emerald-50 group-hover:bg-emerald-100',
    idleIcon: 'text-emerald-700',
    idleText: 'text-slate-700 group-hover:text-emerald-900',
    indicator: 'bg-emerald-600',
  },
  climate: {
    activeBg: 'bg-sky-600 text-white shadow-sm',
    activeText: 'text-sky-800 font-extrabold',
    activeRing: 'ring-1 ring-sky-200',
    idleBg: 'bg-sky-50 group-hover:bg-sky-100',
    idleIcon: 'text-sky-700',
    idleText: 'text-slate-700 group-hover:text-sky-900',
    indicator: 'bg-sky-600',
  },
  solar: {
    activeBg: 'bg-amber-600 text-white shadow-sm',
    activeText: 'text-amber-800 font-extrabold',
    activeRing: 'ring-1 ring-amber-200',
    idleBg: 'bg-amber-50 group-hover:bg-amber-100',
    idleIcon: 'text-amber-700',
    idleText: 'text-slate-700 group-hover:text-amber-900',
    indicator: 'bg-amber-600',
  },
  account: {
    activeBg: 'bg-slate-800 text-white shadow-sm',
    activeText: 'text-slate-900 font-extrabold',
    activeRing: 'ring-1 ring-slate-300',
    idleBg: 'bg-slate-100 group-hover:bg-slate-200',
    idleIcon: 'text-slate-700',
    idleText: 'text-slate-700 group-hover:text-slate-900',
    indicator: 'bg-slate-800',
  },
};

const SHORT_LABELS: Record<AppTab, Record<Language, string>> = {
  calculator: {
    ar: 'الحاسبة',
    en: 'Calc',
    fr: 'Calcul',
    es: 'Calc.',
    de: 'Rechner',
    zh: '计算',
  },
  climate: {
    ar: 'المناخ',
    en: 'Climate',
    fr: 'Météo',
    es: 'Clima',
    de: 'Wetter',
    zh: '气象',
  },
  solar: {
    ar: 'الشمسية',
    en: 'Solar',
    fr: 'Solaire',
    es: 'Solar',
    de: 'Solar',
    zh: '光伏',
  },
  account: {
    ar: 'التفعيل',
    en: 'License',
    fr: 'Licence',
    es: 'Licencia',
    de: 'Lizenz',
    zh: '授权',
  },
};

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
  lang,
  isActivated,
}) => {
  const items: {
    id: AppTab;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'calculator', icon: Calculator },
    { id: 'climate', icon: CloudSun },
    { id: 'solar', icon: Sun },
    { id: 'account', icon: ShieldCheck },
  ];

  return (
    <nav
      aria-label="Primary Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 w-full z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] no-print"
    >
      <div className="mx-auto w-full max-w-2xl grid grid-cols-4 min-h-[64px] py-1.5 px-1 sm:px-3 gap-0.5 sm:gap-1 items-stretch">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const theme = TAB_THEMES[item.id];
          return (
            <button
              key={item.id}
              id={`bottom-nav-${item.id}`}
              type="button"
              onClick={() => onChangeTab(item.id)}
              aria-label={LABELS[item.id][lang]}
              aria-current={isActive ? 'page' : undefined}
              className="group relative flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-w-0 w-full min-h-[46px] px-1 sm:px-2 py-1 text-[11px] sm:text-xs font-bold transition-colors duration-150 cursor-pointer overflow-hidden"
            >
              <span
                className={`absolute top-0 h-[3px] w-10 sm:w-14 rounded-b-full transition-transform duration-150 ${
                  isActive ? `${theme.indicator} opacity-100 scale-x-100` : 'opacity-0 scale-x-0'
                }`}
              />
              <div
                className={`relative flex items-center justify-center rounded-xl px-2.5 sm:px-2 py-1 sm:py-1.5 shrink-0 transition-all duration-150 ${
                  isActive
                    ? `${theme.activeBg} ${theme.activeRing}`
                    : `${theme.idleBg} ${theme.idleIcon}`
                }`}
              >
                <Icon className="size-4 sm:size-4.5" />
                {item.id === 'account' && !isActivated && (
                  <span className="sr-only">Demo</span>
                )}
              </div>
              <span
                className={`leading-tight whitespace-nowrap truncate max-w-full transition-colors ${
                  isActive ? theme.activeText : theme.idleText
                }`}
              >
                <span className="sm:hidden">{SHORT_LABELS[item.id][lang]}</span>
                <span className="hidden sm:inline">{LABELS[item.id][lang]}</span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
