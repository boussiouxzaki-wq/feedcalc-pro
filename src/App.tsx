import { useState, useMemo, useEffect } from 'react';
import { Lock, KeyRound, Sun, Zap } from 'lucide-react';
import { CalculationInput, Language, FeedType } from './types';
import { SPECIES_LIST, FEEDS_BY_SPECIES, QuickPreset } from './data/speciesData';
import { calculateFeed } from './utils/calculator';
import { Header } from './components/Header';
import { AppTopBar, AppTab } from './components/AppTopBar';
import { BottomNav } from './components/BottomNav';
import { AccountTab } from './components/AccountTab';
import { OfflineScreen } from './components/OfflineScreen';
import { CoursesAcademy } from './components/CoursesAcademy';
import { SpeciesSelector } from './components/SpeciesSelector';
import { InputForm } from './components/InputForm';
import { ResultsView } from './components/ResultsView';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage } from './components/Toast';
import { AppExportModal } from './components/AppExportModal';
import { GlobalPricingModal } from './components/GlobalPricingModal';
import { IntellectualPropertyModal } from './components/IntellectualPropertyModal';
import { ActivationModal } from './components/ActivationModal';
import { AutoCheckoutModal } from './components/AutoCheckoutModal';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminModal } from './components/AdminModal';
import { SolarPumpCalculator } from './components/SolarPumpCalculator';
import { SolarReportPage } from './components/SolarReportPage';
import { getLicenseStatus, resetToVisitorMode, isSpeciesUnlocked } from './utils/license';
import { isMasterAdminUrl } from './utils/adminSecret';
import { useAppEnvironment } from './hooks/useAppEnvironment';
import {
  CourseProgressMap,
  loadCourseProgress,
  saveCourseProgress,
} from './data/coursesData';

export default function App() {
  const isSolarReportMode = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('solar_report') === '1';

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('feedcalc_lang') as Language;
      return saved && ['ar', 'en', 'fr', 'es', 'de', 'zh'].includes(saved) ? saved : 'ar';
    } catch {
      return 'ar';
    }
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [isIpModalOpen, setIsIpModalOpen] = useState(false);
  const [isActivationModalOpen, setIsActivationModalOpen] = useState(false);
  const [isAutoCheckoutOpen, setIsAutoCheckoutOpen] = useState(false);
  const [autoCheckoutSpeciesId, setAutoCheckoutSpeciesId] = useState<string>('broiler');
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isSolarModalOpen, setIsSolarModalOpen] = useState(false);
  const [isAdminDirectMode, setIsAdminDirectMode] = useState(false);
  const [isAdminView, setIsAdminView] = useState(() => isMasterAdminUrl());
  const [isActivated, setIsActivated] = useState(() => getLicenseStatus().isActivated);
  const { isStandaloneApp, isOnline } = useAppEnvironment();
  const [activeTab, setActiveTab] = useState<AppTab>('calculator');
  const [offlineDismissed, setOfflineDismissed] = useState(false);
  const [courseProgress, setCourseProgress] = useState<CourseProgressMap>(() =>
    loadCourseProgress()
  );
  const [tabCourseId, setTabCourseId] = useState<string | null>(null);
  const [modalCourseId, setModalCourseId] = useState<string | null>(null);

  useEffect(() => {
    if (isOnline) {
      setOfflineDismissed(false);
    }
  }, [isOnline]);

  // Default state initialized with an illustrative broiler setup
  const [input, setInput] = useState<CalculationInput>({
    speciesId: 'broiler',
    age: '35',
    weight: '2.0',
    count: '1000',
    feedTypeId: 'grower',
    customFcr: '',
    useCustomFcr: false,
    costPerKg: '0.85',
    currency: 'USD',
    weightUnit: 'kg',
    isCustomFeed: false,
    customFeedName: '',
    customProtein: '20.0',
    customEnergy: '3100',
    customFiber: '3.8',
    customFat: '4.5',
    customMoisture: '12.0',
    customAsh: '6.0',
  });

  // Keep dir and lang synced with DOM
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('feedcalc_lang', lang);
    } catch {}
  }, [lang]);

  // فحص الرابط السري لمطور التطبيقات زكريا للدخول الفوري للوحة الإدارة المستقلة
  useEffect(() => {
    if (isMasterAdminUrl()) {
      setIsAdminView(true);
    }

    const handleHashChange = () => {
      if (isMasterAdminUrl()) {
        setIsAdminView(true);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const selectedSpecies = useMemo(
    () => SPECIES_LIST.find((s) => s.id === input.speciesId) || null,
    [input.speciesId]
  );

  const availableFeeds = useMemo(() => {
    if (!input.speciesId) return [];
    return FEEDS_BY_SPECIES[input.speciesId] || [];
  }, [input.speciesId]);

  const selectedFeedType = useMemo(() => {
    return availableFeeds.find((f) => f.id === input.feedTypeId) || availableFeeds[0] || null;
  }, [availableFeeds, input.feedTypeId]);

  // Handle species change: automatically switch feed type to first available of new species
  const handleSelectSpecies = (speciesId: string) => {
    const feeds = FEEDS_BY_SPECIES[speciesId] || [];
    const firstFeed = feeds.length > 0 ? feeds[0] : null;
    setInput((prev) => ({
      ...prev,
      speciesId,
      feedTypeId: firstFeed ? firstFeed.id : '',
      customFcr: '',
      useCustomFcr: false,
      isCustomFeed: false,
      customFeedName: '',
      customProtein: firstFeed ? String(firstFeed.protein) : '20.0',
      customEnergy: firstFeed ? String(firstFeed.energy) : '3000',
      customFiber: firstFeed ? String(firstFeed.fiber) : '4.0',
      customFat: firstFeed && firstFeed.fat ? String(firstFeed.fat) : '4.5',
      customMoisture: firstFeed ? String(firstFeed.moisture) : '12.0',
      customAsh: firstFeed ? String(firstFeed.ash) : '6.0',
    }));
  };

  const openCheckoutForSpecies = (speciesId?: string) => {
    if (speciesId && speciesId !== 'tilapia') {
      setAutoCheckoutSpeciesId(speciesId);
    }
    setIsAutoCheckoutOpen(true);
  };

  const handleAutoCheckoutSuccess = (unlockedServiceId: string) => {
    setIsActivated(true);
    if (unlockedServiceId && unlockedServiceId !== 'all') {
      handleSelectSpecies(unlockedServiceId);
    }
  };

  const handleInputChange = (key: keyof CalculationInput, value: string | boolean) => {
    setInput((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSelectPreset = (preset: QuickPreset) => {
    const isUnlocked = isSpeciesUnlocked(preset.speciesId);
    if (!isUnlocked) {
      openCheckoutForSpecies(preset.speciesId);
      return;
    }

    const feeds = FEEDS_BY_SPECIES[preset.speciesId] || [];
    const matchedFeed = feeds.find((f) => f.id === preset.feedTypeId) || (feeds.length > 0 ? feeds[0] : null);

    setInput((prev) => ({
      ...prev,
      speciesId: preset.speciesId,
      age: preset.age,
      weight: preset.weight,
      count: preset.count,
      feedTypeId: preset.feedTypeId,
      customFcr: '',
      useCustomFcr: false,
      costPerKg: prev.costPerKg || '0.85',
      isCustomFeed: false,
      customFeedName: '',
      customProtein: matchedFeed ? String(matchedFeed.protein) : '20.0',
      customEnergy: matchedFeed ? String(matchedFeed.energy) : '3000',
      customFiber: matchedFeed ? String(matchedFeed.fiber) : '4.0',
      customFat: matchedFeed && matchedFeed.fat ? String(matchedFeed.fat) : '4.5',
      customMoisture: matchedFeed ? String(matchedFeed.moisture) : '12.0',
      customAsh: matchedFeed ? String(matchedFeed.ash) : '6.0',
    }));

    const presetName =
      lang === 'fr'
        ? preset.nameFr
        : lang === 'es'
        ? preset.nameEs
        : lang === 'en'
        ? preset.nameEn
        : preset.name;

    const msg =
      lang === 'fr'
        ? `Modèle chargé : ${presetName}`
        : lang === 'es'
        ? `Plantilla cargada: ${presetName}`
        : lang === 'en'
        ? `Loaded preset: ${presetName}`
        : `تم تحميل نموذج: ${presetName}`;

    showToast(msg, 'success');
  };

  const handleCalculate = () => {
    if (!input.speciesId) {
      const err =
        lang === 'fr'
          ? 'Veuillez sélectionner une espèce'
          : lang === 'es'
          ? 'Por favor seleccione una especie'
          : lang === 'en'
          ? 'Please select a species'
          : 'الرجاء اختيار نوع الحيوان أو السمك';
      showToast(err, 'error');
      return;
    }
    const weightNum = parseFloat(input.weight);
    if (isNaN(weightNum) || weightNum <= 0) {
      const err =
        lang === 'fr'
          ? 'Veuillez indiquer un poids valide en kg'
          : lang === 'es'
          ? 'Por favor ingrese un peso válido en kg'
          : lang === 'en'
          ? 'Please enter a valid weight in kg'
          : 'الرجاء إدخال وزن صحيح للوحدة الواحدة (كجم)';
      showToast(err, 'error');
      return;
    }
    if (!input.feedTypeId) {
      const err =
        lang === 'fr'
          ? 'Veuillez sélectionner un type d\'aliment'
          : lang === 'es'
          ? 'Por favor seleccione un tipo de pienso'
          : lang === 'en'
          ? 'Please select a feed type'
          : 'الرجاء اختيار نوع العلف';
      showToast(err, 'error');
      return;
    }

    const successMsg =
      lang === 'fr'
        ? 'Ration et planning calculés avec succès'
        : lang === 'es'
        ? 'Ración y horario calculados con éxito'
        : lang === 'en'
        ? 'Feed rations calculated successfully'
        : 'تم حساب كمية الحصص الغذائية بنجاح';
    showToast(successMsg, 'success');
  };

  const handleReset = () => {
    setInput((prev) => ({
      speciesId: '',
      age: '',
      weight: '',
      count: '1',
      feedTypeId: '',
      customFcr: '',
      useCustomFcr: false,
      costPerKg: '',
      currency: prev.currency || 'USD',
      weightUnit: prev.weightUnit || 'kg',
      isCustomFeed: false,
      customFeedName: '',
      customProtein: '20.0',
      customEnergy: '3000',
      customFiber: '4.0',
      customFat: '4.5',
      customMoisture: '12.0',
      customAsh: '6.0',
    }));

    const resetMsg =
      lang === 'fr'
        ? 'Formulaire réinitialisé pour un nouveau calcul'
        : lang === 'es'
        ? 'Formulario restablecido para nuevo cálculo'
        : lang === 'en'
        ? 'Form reset for new calculation'
        : 'تم مسح البيانات والبدء بحساب جديد';
    showToast(resetMsg, 'info');
  };

  const effectiveFeedType = useMemo<FeedType | null>(() => {
    if (!selectedFeedType) return null;
    if (!input.isCustomFeed) {
      return selectedFeedType;
    }

    const p = parseFloat(input.customProtein);
    const e = parseFloat(input.customEnergy);
    const f = parseFloat(input.customFiber);
    const fat = parseFloat(input.customFat);
    const m = parseFloat(input.customMoisture);
    const a = parseFloat(input.customAsh);
    const customName = input.customFeedName.trim();

    return {
      ...selectedFeedType,
      name: customName || selectedFeedType.name,
      nameEn: customName || selectedFeedType.nameEn,
      nameFr: customName || selectedFeedType.nameFr,
      nameEs: customName || selectedFeedType.nameEs,
      protein: !isNaN(p) && p > 0 ? p : selectedFeedType.protein,
      energy: !isNaN(e) && e > 0 ? e : selectedFeedType.energy,
      fiber: !isNaN(f) && f >= 0 ? f : selectedFeedType.fiber,
      fat: !isNaN(fat) && fat >= 0 ? fat : (selectedFeedType.fat || 4.5),
      moisture: !isNaN(m) && m >= 0 ? m : selectedFeedType.moisture,
      ash: !isNaN(a) && a >= 0 ? a : selectedFeedType.ash,
      isCustom: true,
    };
  }, [
    selectedFeedType,
    input.isCustomFeed,
    input.customFeedName,
    input.customProtein,
    input.customEnergy,
    input.customFiber,
    input.customFat,
    input.customMoisture,
    input.customAsh,
  ]);

  const calculationResult = useMemo(() => {
    if (!selectedSpecies || !effectiveFeedType) return null;
    return calculateFeed(selectedSpecies, effectiveFeedType, input, lang);
  }, [selectedSpecies, effectiveFeedType, input, lang]);

  const handleSwitchToVisitor = () => {
    resetToVisitorMode();
    setIsAdminView(false);
    setIsAdminModalOpen(false);
    setIsActivationModalOpen(false);
    setIsActivated(false);
    showToast(
      lang === 'ar'
        ? '🔒 تم التحويل إلى وضع الزائر (المعاينة): سمك البلطي متاح للتجربة مجاناً، ودجاج اللحم وباقي السلالات تتطلب كود تفعيل بـ 3$.'
        : 'Switched to Visitor Trial Mode: Tilapia is free, Broiler and other species require $3 license.',
      'info'
    );
  };

  // عرض صفحة تقرير الضخ الشمسي المستقلة للتحميل المباشر بدون قيود المتصفح
  if (isSolarReportMode) {
    return <SolarReportPage lang={lang} />;
  }

  // إذا كان مطور التطبيقات زكريا في وضع لوحة التحكم المستقلة
  if (isAdminView) {
    return (
      <AdminDashboard
        onBackToApp={() => {
          setIsAdminView(false);
          try {
            if (window.location.hash) {
              window.history.pushState('', document.title, window.location.pathname + window.location.search);
            }
          } catch {}
        }}
        onSwitchToVisitor={handleSwitchToVisitor}
      />
    );
  }

  const handleRetryConnection = () => {
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      setOfflineDismissed(false);
      showToast(
        lang === 'ar' ? 'تم استعادة الاتصال بالإنترنت' : 'Internet connection restored',
        'success'
      );
    } else {
      showToast(
        lang === 'ar'
          ? 'لا يزال الاتصال غير متوفر — يمكنك المتابعة بدون إنترنت'
          : 'Still offline — local calculators remain available',
        'info'
      );
    }
  };

  const handleToggleCourseModule = (iconId: string, moduleId: string) => {
    setCourseProgress((prev) => {
      const existing = prev[iconId] || {
        completedModuleIds: [],
        quizPassed: false,
        lastStudiedAt: new Date().toISOString(),
      };
      const exists = existing.completedModuleIds.includes(moduleId);
      const nextModules = exists
        ? existing.completedModuleIds.filter((id) => id !== moduleId)
        : [...existing.completedModuleIds, moduleId];
      const next: CourseProgressMap = {
        ...prev,
        [iconId]: {
          ...existing,
          completedModuleIds: nextModules,
          lastStudiedAt: new Date().toISOString(),
        },
      };
      saveCourseProgress(next);
      return next;
    });
  };

  const handleCourseQuizPassed = (iconId: string) => {
    setCourseProgress((prev) => {
      const existing = prev[iconId] || {
        completedModuleIds: [],
        quizPassed: false,
        lastStudiedAt: new Date().toISOString(),
      };
      const next: CourseProgressMap = {
        ...prev,
        [iconId]: {
          ...existing,
          quizPassed: true,
          lastStudiedAt: new Date().toISOString(),
        },
      };
      saveCourseProgress(next);
      return next;
    });
    showToast(
      lang === 'ar' ? 'أحسنت! تم توثيق إتمام الكورس التدريبي 🎓' : 'Course mastery badge earned! 🎓',
      'success'
    );
  };

  const handleOpenCalculatorFromCourse = (iconId: string) => {
    setModalCourseId(null);
    if (iconId === 'solar_pump') {
      if (isStandaloneApp || window.innerWidth < 768) {
        setActiveTab('solar');
      } else {
        setActiveTab('calculator');
        setIsSolarModalOpen(true);
      }
      return;
    }
    if (isSpeciesUnlocked(iconId)) {
      handleSelectSpecies(iconId);
      setActiveTab('calculator');
    } else {
      setActiveTab('calculator');
      openCheckoutForSpecies(iconId);
    }
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-50/70 text-slate-900 font-sans flex flex-col justify-between selection:bg-emerald-500 selection:text-white"
    >
      <div>
        <OfflineScreen
          lang={lang}
          isOnline={isOnline}
          dismissed={offlineDismissed}
          onRetry={handleRetryConnection}
          onContinueOffline={() => setOfflineDismissed(true)}
        />

        {/* Native-style compact Top App Bar in standalone app / mobile */}
        <div className={isStandaloneApp ? 'block' : 'md:hidden'}>
          <AppTopBar
            lang={lang}
            onSelectLang={setLang}
            onSelectPreset={(preset) => {
              handleSelectPreset(preset);
              setActiveTab('calculator');
            }}
            onOpenAdmin={() => setIsAdminModalOpen(true)}
            onGoToAccountTab={() => setActiveTab('account')}
            isActivated={isActivated}
            activeTab={activeTab}
          />
        </div>

        {/* Full web header only on desktop browser when not running inside installed app */}
        {!isStandaloneApp && (
          <div className="hidden md:block">
            <Header
              lang={lang}
              onSelectLang={setLang}
              onSelectPreset={handleSelectPreset}
              onOpenExportModal={() => setIsExportModalOpen(true)}
              onOpenPricingModal={() => setIsPricingModalOpen(true)}
              onOpenIpModal={() => setIsIpModalOpen(true)}
              onOpenActivationModal={() => {
                setIsAdminDirectMode(false);
                setIsActivationModalOpen(true);
              }}
              onOpenAdmin={() => setIsAdminModalOpen(true)}
              onOpenSolarCalc={() => setIsSolarModalOpen(true)}
              onOpenCourses={() => {
                setTabCourseId(null);
                setActiveTab((prev) => (prev === 'courses' ? 'calculator' : 'courses'));
              }}
              isActivated={isActivated}
            />
          </div>
        )}

        <main className={`mx-auto max-w-6xl px-4 py-5 sm:py-8 sm:px-6 lg:px-8 ${isStandaloneApp ? 'pb-24' : 'pb-24 md:pb-8'}`}>
          {activeTab === 'solar' ? (
            <SolarPumpCalculator
              lang={lang}
              isModal={false}
              onToast={showToast}
              onOpenCourse={(iconId) => setModalCourseId(iconId)}
            />
          ) : activeTab === 'courses' ? (
            <CoursesAcademy
              lang={lang}
              selectedCourseId={tabCourseId}
              onSelectCourse={setTabCourseId}
              progress={courseProgress}
              onToggleModule={handleToggleCourseModule}
              onQuizPassed={handleCourseQuizPassed}
              onOpenCalculatorForIcon={handleOpenCalculatorFromCourse}
            />
          ) : activeTab === 'account' ? (
            <AccountTab
              lang={lang}
              isActivated={isActivated}
              isOnline={isOnline}
              onOpenActivation={() => {
                setIsAdminDirectMode(false);
                setIsActivationModalOpen(true);
              }}
              onOpenCheckout={() => openCheckoutForSpecies()}
              onOpenPricing={() => setIsPricingModalOpen(true)}
              onOpenIpModal={() => setIsIpModalOpen(true)}
              onOpenAdmin={() => setIsAdminModalOpen(true)}
            />
          ) : (
            <>
              {/* Visitor trial banner when not activated */}
              {!isActivated && (
                <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50/95 p-4 text-amber-900 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 no-print">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                      <Lock className="size-4" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold flex items-center gap-2">
                        <span>{lang === 'ar' ? 'وضع الزائر (معاينة تجريبية مجانية)' : 'Visitor Trial Mode'}</span>
                        <span className="rounded-full bg-emerald-600 text-white text-[10px] px-2 py-0.5 font-bold">
                          {lang === 'ar' ? 'سمك البلطي متاح مجاناً للتجربة' : 'Tilapia Free Demo'}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-amber-800/85 mt-0.5">
                        {lang === 'ar'
                          ? 'سمك البلطي متاح للتجربة الحرة مجاناً. دجاج اللحم وباقي السلالات تتطلب كود تفعيل بـ 3$ مع توليد فوري.'
                          : 'Tilapia aquaculture is 100% free for demo. Broiler chicken and all other species require $3 license.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openCheckoutForSpecies()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black px-3.5 py-2 text-xs shadow-xs transition cursor-pointer"
                    >
                      <Zap className="size-3.5 text-amber-300 fill-amber-300" />
                      <span>{lang === 'ar' ? 'تفعيل فوري بـ 3$ ⚡' : 'Instant Unlock ($3) ⚡'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsActivationModalOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-3 py-2 text-xs shadow-xs transition cursor-pointer"
                    >
                      <KeyRound className="size-3.5" />
                      <span>{lang === 'ar' ? 'إدخال كود 🔑' : 'Enter Key 🔑'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* بطاقة حاسبة الطاقة الشمسية للآبار الفلاحية - إعداد وتطوير مطور التطبيقات والبرامج الحر زكريا بسيود */}
              <div className="mb-8 rounded-2xl border border-amber-200/90 bg-gradient-to-r from-amber-50/90 via-white to-emerald-50/70 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="size-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-white flex items-center justify-center shadow-xs shrink-0">
                    <Sun className="size-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold text-slate-900 flex flex-wrap items-center gap-2">
                      <span>{lang === 'ar' ? 'حاسبة الطاقة الشمسية للآبار الفلاحية' : 'Solar Pump Calculator for Wells'}</span>
                      <span className="rounded-full bg-emerald-600 text-white text-[10px] px-2.5 py-0.5 font-bold shadow-2xs">
                        {lang === 'ar' ? 'معايير كامبردج و FAO ☀️' : 'Cambridge & FAO Standards ☀️'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed max-w-2xl">
                      {lang === 'ar'
                        ? 'تصميم دقيق لمنظومات الضخ: مضخات متناوبة AC / مستمرة DC، ألواح مونو سوداء وبولي زرقاء، انفرترات هجينة VFD مع مولد احتياطي، وتوزيع سلاسل الألواح.'
                        : 'Precision solar pump sizing: AC vs DC motors, Black Mono vs Blue Poly panels, Hybrid VFD inverters with generator backup, and string configuration.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  id="btn-open-solar-banner"
                  onClick={() => {
                    if (isStandaloneApp || window.innerWidth < 768) {
                      setActiveTab('solar');
                    } else {
                      setIsSolarModalOpen(true);
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 text-xs shadow-xs transition cursor-pointer shrink-0"
                >
                  <Sun className="size-4 text-amber-300" />
                  <span>{lang === 'ar' ? 'احسب المنظومة المطلوبة' : 'Open Solar Calculator'}</span>
                </button>
              </div>

              {/* دجاج اللحم وسمك البلطي متاحان دائماً ومجاناً للجميع للتجربة والمعاينة، وباقي الحيوانات تطلب التفعيل */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Species & Inputs (5 cols on lg) */}
                <div className="lg:col-span-5 space-y-6 no-print">
                  <SpeciesSelector
                    selectedSpeciesId={input.speciesId}
                    onSelectSpecies={handleSelectSpecies}
                    lang={lang}
                    isActivated={isActivated}
                    onRequireActivation={(speciesId) => openCheckoutForSpecies(speciesId)}
                    onOpenCourse={(iconId) => setModalCourseId(iconId)}
                    courseProgress={courseProgress}
                  />

                  {selectedSpecies && (
                    <InputForm
                      species={selectedSpecies}
                      input={input}
                      onChange={handleInputChange}
                      onCalculate={handleCalculate}
                      lang={lang}
                    />
                  )}
                </div>

                {/* Right Column: Calculations & Results (7 cols on lg) */}
                <div className="lg:col-span-7 space-y-6 print:w-full print:col-span-12">
                  <ResultsView
                    species={selectedSpecies}
                    feedType={effectiveFeedType}
                    input={input}
                    result={calculationResult}
                    onReset={handleReset}
                    lang={lang}
                    onToast={showToast}
                    onOpenCourse={(iconId) => setModalCourseId(iconId)}
                  />
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Hide web footer inside standalone app and mobile bottom-nav shell */}
      {!isStandaloneApp && (
        <div className="hidden md:block">
          <Footer
            lang={lang}
            onOpenExportModal={() => setIsExportModalOpen(true)}
            onOpenIpModal={() => setIsIpModalOpen(true)}
            onOpenAdmin={() => setIsAdminModalOpen(true)}
            onOpenSolarCalc={() => setIsSolarModalOpen(true)}
          />
        </div>
      )}

      <BottomNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        lang={lang}
        isStandaloneApp={isStandaloneApp}
        isActivated={isActivated}
      />
      <AppExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        lang={lang}
        onOpenIpModal={() => setIsIpModalOpen(true)}
      />
      <GlobalPricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        lang={lang}
        onOpenCheckout={(speciesId) => openCheckoutForSpecies(speciesId)}
      />
      <IntellectualPropertyModal
        isOpen={isIpModalOpen}
        onClose={() => setIsIpModalOpen(false)}
        lang={lang}
      />
      <ActivationModal
        isOpen={isActivationModalOpen}
        onClose={() => {
          setIsActivationModalOpen(false);
          setIsAdminDirectMode(false);
          setIsActivated(getLicenseStatus().isActivated);
        }}
        lang={lang}
        initialAdminMode={isAdminDirectMode}
        onOpenAutoCheckout={(speciesId) => openCheckoutForSpecies(speciesId)}
        onActivationSuccess={() => {
          setIsActivated(true);
          showToast(
            lang === 'ar' ? 'تم تفعيل النسخة الاحترافية بنجاح! مبروك 🎉' : 'Pro License Activated Successfully! 🎉',
            'success'
          );
        }}
        onDeactivate={handleSwitchToVisitor}
      />
      <AutoCheckoutModal
        isOpen={isAutoCheckoutOpen}
        onClose={() => {
          setIsAutoCheckoutOpen(false);
          setIsActivated(getLicenseStatus().isActivated);
        }}
        lang={lang}
        initialSpeciesId={autoCheckoutSpeciesId}
        onSuccess={handleAutoCheckoutSuccess}
      />
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onSwitchToVisitor={handleSwitchToVisitor}
        onActivationSuccess={() => {
          setIsActivated(true);
          showToast(
            lang === 'ar' ? 'تم تفعيل النسخة الاحترافية بنجاح! 🎉' : 'Activated Successfully! 🎉',
            'success'
          );
        }}
      />
      {isSolarModalOpen && (
        <SolarPumpCalculator
          lang={lang}
          isModal={true}
          onClose={() => setIsSolarModalOpen(false)}
          onToast={showToast}
          onOpenCourse={(iconId) => {
            setIsSolarModalOpen(false);
            setModalCourseId(iconId);
          }}
        />
      )}
      {modalCourseId && (
        <div
          id="course-reader-modal"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5 overflow-y-auto"
          onClick={() => setModalCourseId(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-slate-50 p-3 sm:p-5 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <CoursesAcademy
              lang={lang}
              selectedCourseId={modalCourseId}
              onSelectCourse={(nextId) => {
                if (nextId === null) {
                  setModalCourseId(null);
                  setTabCourseId(null);
                  setActiveTab('courses');
                } else {
                  setModalCourseId(nextId);
                }
              }}
              progress={courseProgress}
              onToggleModule={handleToggleCourseModule}
              onQuizPassed={handleCourseQuizPassed}
              onOpenCalculatorForIcon={handleOpenCalculatorFromCourse}
              isModal={true}
              onCloseModal={() => setModalCourseId(null)}
            />
          </div>
        </div>
      )}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
