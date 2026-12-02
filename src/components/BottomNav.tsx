import React from 'react';
import { Calculator, Sun, ShieldCheck } from 'lucide-react';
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
    en: 'Solar Pump',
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
    { id: 'account', icon: ShieldCheck, badge: !isActivated },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className={`${visibilityClass} fixed bottom-0 inset-x-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(15,23,42,0.06)] pb-[env(safe-area-inset-bottom)] no-print`}
    >
      <div className="mx-auto max-w-xl grid grid-cols-3 h-16">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors cursor-pointer ${
                isActive ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div
                className={`relative flex items-center justify-center rounded-2xl px-4 py-1 transition-colors ${
                  isActive ? 'bg-emerald-100/90 text-emerald-700' : 'bg-transparent'
                }`}
              >
                <Icon className="size-5" />
                {item.badge && (
                  <span className="absolute top-0.5 right-2.5 size-2 rounded-full bg-amber-500" />
                )}
              </div>
              <span className="leading-none">{LABELS[item.id][lang]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
