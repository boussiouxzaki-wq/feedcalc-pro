import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown, Zap, KeyRound, ShieldCheck, Eye, Moon, ArrowRight, ArrowLeft, Search } from 'lucide-react';
import { QUICK_PRESETS, QuickPreset } from '../data/speciesData';
import { EyeComfortMode, Language } from '../types';

export type AppTab = 'calculator' | 'climate' | 'solar' | 'account';

interface AppTopBarProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  onSelectPreset: (preset: QuickPreset) => void;
  onOpenAdmin?: () => void;
  onGoToAccountTab: () => void;
  isActivated: boolean;
  activeTab: AppTab;
  eyeMode: EyeComfortMode;
  onCycleEyeMode: () => void;
  showBackButton?: boolean;
  onBack?: () => void;
  onOpenSearch?: () => void;
}

const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'ar', label: 'العربية', flag: '🇩🇿' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
];

export const AppTopBar: React.FC<AppTopBarProps> = ({
  lang,
  onSelectLang,
  onSelectPreset,
  onOpenAdmin,
  onGoToAccountTab,
  isActivated,
  activeTab,
  eyeMode,
  onCycleEyeMode,
  showBackButton = false,
  onBack,
  onOpenSearch,
}) => {
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const [langOpen, setLangOpen] = useState(false);
  const [presetsOpen, setPresetsOpen] = useState(false);
  const [adminClicks, setAdminClicks] = useState(0);

  const langRef = useRef<HTMLDivElement>(null);
  const presetsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
      if (presetsRef.current && !presetsRef.current.contains(e.target as Node)) {
        setPresetsOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleTitleTap = () => {
    const next = adminClicks + 1;
    setAdminClicks(next);
    if (next >= 5) {
      setAdminClicks(0);
      onOpenAdmin?.();
    }
  };

  const getPresetName = (preset: QuickPreset) => {
    switch (lang) {
      case 'de':
        return preset.nameDe || preset.nameEn;
      case 'zh':
        return preset.nameZh || preset.nameEn;
      case 'fr':
        return preset.nameFr;
      case 'es':
        return preset.nameEs;
      case 'en':
        return preset.nameEn;
      case 'ar':
      default:
        return preset.name;
    }
  };

  const currentLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  const tabSubtitle: Record<AppTab, Record<Language, string>> = {
    calculator: {
      ar: 'حاسبة الأعلاف والكورسات المدمجة',
      en: 'Feed Calculator & Icon Courses',
      fr: 'Calculateur & Cours Intégrés',
      es: 'Calculadora y Cursos Integrados',
      de: 'Futterrechner & Kurse',
      zh: '饲料计算与内置课程',
    },
    climate: {
      ar: 'تنبيهات المناخ ونصائح الأنشطة الفلاحية',
      en: 'Climate Alerts & Farm Advisories',
      fr: 'Alertes Météo & Conseils Agricoles',
      es: 'Alertas Climáticas y Consejos Agrícolas',
      de: 'Wetteralarme & Agrarberatung',
      zh: '农业气象预警与作业指导',
    },
    solar: {
      ar: 'الضخ الشمسي والكورس التدريبي',
      en: 'Solar Pumping & Training',
      fr: 'Pompage Solaire & Cours',
      es: 'Bombeo Solar y Curso',
      de: 'Solarpumpen & Kurs',
      zh: '太阳能水泵与课程',
    },
    account: {
      ar: 'الترخيص والإعدادات',
      en: 'License & App Info',
      fr: 'Licence & Infos',
      es: 'Licencia e Info',
      de: 'Lizenz & Info',
      zh: '授权与信息',
    },
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md pt-[env(safe-area-inset-top)] no-print">
      <div className="mx-auto w-full max-w-6xl px-2.5 sm:px-3.5 h-14 flex items-center justify-between gap-1.5 sm:gap-2">
        {/* Back button when inside any workspace or sub-tab OR App Identity */}
        {showBackButton && onBack ? (
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <button
              type="button"
              id="btn-topbar-back"
              onClick={onBack}
              aria-label={lang === 'ar' ? 'رجوع' : 'Back'}
              className="min-h-[38px] inline-flex items-center gap-1 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-2.5 sm:px-3 py-1.5 text-xs font-extrabold shadow-xs transition cursor-pointer shrink-0"
            >
              <BackIcon className="size-4 shrink-0" />
              <span>{lang === 'ar' ? 'رجوع' : 'Back'}</span>
            </button>
            <div className="min-w-0">
              <div className="font-extrabold text-xs sm:text-sm tracking-tight text-slate-900 truncate">
                Smart Feed <span className="text-emerald-700">Calculator</span>
              </div>
              <div className="text-[10px] font-medium text-slate-600 truncate">
                {tabSubtitle[activeTab][lang]}
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleTitleTap}
            className="flex items-center gap-2 text-start cursor-pointer select-none min-w-0 flex-1"
          >
            <img
              src="/icon.svg"
              alt="Smart Feed Calculator"
              className="size-8 sm:size-9 rounded-xl border border-emerald-600/20 shadow-xs shrink-0"
            />
            <div className="min-w-0">
              <div className="font-extrabold text-xs sm:text-base tracking-tight text-slate-900 truncate">
                Smart Feed <span className="text-emerald-700">Calculator</span>
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-slate-600 truncate">
                {tabSubtitle[activeTab][lang]}
              </div>
            </div>
          </button>
        )}

        {/* Native-style Actions */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {showBackButton && onOpenSearch && (
            <button
              type="button"
              id="btn-topbar-quick-search"
              onClick={onOpenSearch}
              aria-label={lang === 'ar' ? 'بحث في المشاريع' : 'Search modules'}
              className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-2 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <Search className="size-4 text-emerald-700" />
            </button>
          )}
          {activeTab === 'calculator' && (
            <div className="relative" ref={presetsRef}>
              <button
                type="button"
                onClick={() => setPresetsOpen(!presetsOpen)}
                aria-label="Quick Presets"
                className="min-h-[38px] inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50/80 px-2 sm:px-2.5 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition cursor-pointer"
              >
                <Zap className="size-3.5 text-emerald-600" />
                <span className="hidden sm:inline">
                  {lang === 'ar' ? 'نماذج' : 'Presets'}
                </span>
              </button>

              {presetsOpen && (
                <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-64 max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl z-50">
                  <div className="px-2.5 py-1.5 text-[11px] font-bold text-slate-500 border-b border-slate-100 mb-1">
                    {lang === 'ar' ? 'اختر نموذجاً جاهزاً' : 'Quick Presets'}
                  </div>
                  {QUICK_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        onSelectPreset(preset);
                        setPresetsOpen(false);
                      }}
                      className="w-full text-start rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition cursor-pointer"
                    >
                      {getPresetName(preset)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Eye Protection Mode Toggle */}
          <button
            type="button"
            id="btn-topbar-eye-comfort"
            onClick={onCycleEyeMode}
            aria-label={lang === 'ar' ? 'وضع حماية العينين' : 'Eye Protection Mode'}
            title={
              lang === 'ar'
                ? eyeMode === 'warm'
                  ? 'حماية العينين: فلتر دافئ مُفعّل'
                  : eyeMode === 'night'
                  ? 'حماية العينين: الوضع الليلي مُفعّل'
                  : 'تفعيل حماية العينين للقراءة المريحة'
                : 'Toggle Eye Protection Mode'
            }
            className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              eyeMode === 'warm'
                ? 'border-amber-400 bg-amber-100 text-amber-950 shadow-2xs'
                : eyeMode === 'night'
                ? 'border-indigo-400 bg-indigo-900 text-indigo-100 shadow-2xs'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {eyeMode === 'night' ? (
              <Moon className="size-3.5 text-amber-300" />
            ) : (
              <Eye className={`size-3.5 ${eyeMode === 'warm' ? 'text-amber-700' : 'text-emerald-600'}`} />
            )}
            <span className="hidden sm:inline text-[11px]">
              {lang === 'ar'
                ? eyeMode === 'warm'
                  ? 'حماية العين'
                  : eyeMode === 'night'
                  ? 'ليلي'
                  : 'حماية العين'
                : eyeMode === 'warm'
                ? 'Warm Eye'
                : eyeMode === 'night'
                ? 'Night'
                : 'Eye Care'}
            </span>
          </button>

          {/* Language Selector */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen(!langOpen)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              aria-label="Language"
            >
              <Globe className="size-3.5 text-emerald-600" />
              <span>{currentLang.flag}</span>
              <ChevronDown className="size-3 text-slate-600" />
            </button>

            {langOpen && (
              <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-36 rounded-2xl border border-slate-200 bg-white p-1 shadow-xl z-50">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      onSelectLang(item.code);
                      setLangOpen(false);
                    }}
                    className={`w-full flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition cursor-pointer ${
                      lang === item.code
                        ? 'bg-emerald-50 text-emerald-800 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{item.flag}</span>
                      <span>{item.label}</span>
                    </span>
                    {lang === item.code && <Check className="size-3.5 text-emerald-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* License Status Chip */}
          <button
            type="button"
            onClick={onGoToAccountTab}
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-extrabold transition cursor-pointer ${
              isActivated
                ? 'bg-emerald-600 text-white'
                : 'bg-amber-400 text-slate-950'
            }`}
          >
            {isActivated ? (
              <ShieldCheck className="size-3.5" />
            ) : (
              <KeyRound className="size-3.5" />
            )}
            <span>{isActivated ? 'PRO' : 'DEMO'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
