import React from 'react';
import { Calculator, Sun, GraduationCap, ShieldCheck } from 'lucide-react';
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
  solar: {
    ar: 'الطاقة الشمسية',
    en: 'Solar',
    fr: 'Solaire',
    es: 'Solar',
    de: 'Solar',
    zh: '太阳能',
  },
  courses: {
    ar: 'الكورسات',
    en: 'Courses',
    fr: 'Cours',
    es: 'Cursos',
    de: 'Kurse',
    zh: '课程',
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
    activeBg: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/35',
    activeText: 'text-emerald-700 font-extrabold',
    activeRing: 'ring-2 ring-emerald-200',
    idleBg: 'bg-emerald-50 group-hover:bg-emerald-100',
    idleIcon: 'text-emerald-600',
    idleText: 'text-emerald-700/80 group-hover:text-emerald-800',
    indicator: 'bg-emerald-500',
  },
  solar: {
    activeBg: 'bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/35',
    activeText: 'text-orange-700 font-extrabold',
    activeRing: 'ring-2 ring-amber-200',
    idleBg: 'bg-amber-50 group-hover:bg-amber-100',
    idleIcon: 'text-amber-600',
    idleText: 'text-amber-700/85 group-hover:text-orange-800',
    indicator: 'bg-orange-500',
  },
  courses: {
    activeBg: 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/35',
    activeText: 'text-violet-700 font-extrabold',
    activeRing: 'ring-2 ring-violet-200',
    idleBg: 'bg-violet-50 group-hover:bg-violet-100',
    idleIcon: 'text-violet-600',
    idleText: 'text-violet-700/85 group-hover:text-violet-900',
    indicator: 'bg-violet-600',
  },
  account: {
    activeBg: 'bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-lg shadow-rose-500/35',
    activeText: 'text-rose-700 font-extrabold',
    activeRing: 'ring-2 ring-rose-200',
    idleBg: 'bg-rose-50 group-hover:bg-rose-100',
    idleIcon: 'text-rose-600',
    idleText: 'text-rose-700/85 group-hover:text-rose-900',
    indicator: 'bg-rose-500',
  },
};

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
  lang,
  isStandaloneApp,
  isActivated,
}) => {
  const visibilityClass = isStandaloneApp ? 'block' : 'md:hidden';

  const items: {
    id: AppTab;
    icon: React.ComponentType<{ className?: string }>;
    badge?: boolean;
  }[] = [
    { id: 'calculator', icon: Calculator },
    { id: 'solar', icon: Sun },
    { id: 'courses', icon: GraduationCap },
    { id: 'account', icon: ShieldCheck, badge: !isActivated },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className={`${visibilityClass} fixed bottom-0 inset-x-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-lg shadow-[0_-6px_24px_rgba(15,23,42,0.08)] pb-[env(safe-area-inset-bottom)] no-print`}
    >
      <div className="mx-auto max-w-xl grid grid-cols-4 h-[68px] px-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const theme = TAB_THEMES[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className="group relative flex flex-col items-center justify-center gap-1 px-1 text-[11px] font-bold transition-all duration-200 cursor-pointer"
            >
              <span
                className={`absolute top-0 h-[3px] w-8 rounded-b-full transition-all duration-200 ${
                  isActive ? `${theme.indicator} opacity-100 scale-x-100` : 'opacity-0 scale-x-50'
                }`}
              />
              <div
                className={`relative flex items-center justify-center rounded-2xl px-3.5 py-1.5 transition-all duration-200 ${
                  isActive
                    ? `${theme.activeBg} ${theme.activeRing} -translate-y-0.5 scale-105`
                    : `${theme.idleBg} ${theme.idleIcon}`
                }`}
              >
                <Icon className="size-5" />
                {item.badge && (
                  <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-amber-400 ring-2 ring-white animate-pulse" />
                )}
              </div>
              <span
                className={`leading-none truncate max-w-full transition-colors ${
                  isActive ? theme.activeText : theme.idleText
                }`}
              >
                {LABELS[item.id][lang]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
