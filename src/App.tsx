import { useState, useMemo, useEffect, useRef } from 'react';
import { Lock, KeyRound, Sun, Zap, ArrowRight, ArrowLeft, Calculator, BarChart3, GraduationCap, Grid2x2, FlaskConical, ClipboardList, Search } from 'lucide-react';
import { CalculationInput, EyeComfortMode, Language, FeedType } from './types';
import { SPECIES_LIST, FEEDS_BY_SPECIES, QuickPreset } from './data/speciesData';
import { calculateFeed } from './utils/calculator';
import { Header } from './components/Header';
import { AppTopBar, AppTab } from './components/AppTopBar';
import { BottomNav } from './components/BottomNav';
import { AccountTab } from './components/AccountTab';
import { OfflineScreen } from './components/OfflineScreen';
import { CoursesAcademy } from './components/CoursesAcademy';
import { RationFormulator } from './components/RationFormulator';
import { BatchTracker } from './components/BatchTracker';
import { SpeciesSelector } from './components/SpeciesSelector';
import { InputForm } from './components/InputForm';
import { ResultsView } from './components/ResultsView';
import { Footer } from './components/Footer';
import { InstitutesReferenceSection } from './components/InstitutesReferenceSection';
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
import { BeekeeperCalendarWorkspace } from './components/BeekeeperCalendarWorkspace';
import { AgriKnowledgeHubWorkspace } from './components/AgriKnowledgeHubWorkspace';
import { NurseryWorkspace } from './components/NurseryWorkspace';
import { isKnowledgeHubId } from './data/agriKnowledgeHubData';
import { ClimateAlertsWorkspace } from './components/ClimateAlertsWorkspace';
import { getLicenseStatus, resetToVisitorMode, isSpeciesUnlocked, FREE_CORE_SPECIES_IDS, SPECIALTY_PAID_COUNT } from './utils/license';
import { isFeedRationIcon, getDomainUiCopy } from './utils/iconDomain';
import { isMasterAdminUrl } from './utils/adminSecret';
import { useAppEnvironment } from './hooks/useAppEnvironment';
import {
  CourseProgressMap,
  getCourseByIconId,
  getCourseCompletionPercent,
  loadCourseProgress,
  saveCourseProgress,
} from './data/coursesData';
import {
  getDefaultCurrencyForLang,
  getDefaultFeedCostForCurrency,
  getLocalizedPlanPricing,
} from './data/currencies';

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
  const [isIconWorkspaceOpen, setIsIconWorkspaceOpen] = useState(false);
  const [iconSubTab, setIconSubTab] = useState<'inputs' | 'results' | 'ration' | 'batch' | 'course'>('inputs');
  const [searchFocusToken, setSearchFocusToken] = useState(0);
  const isPoppingHistoryRef = useRef(false);
  const prevNavDepthRef = useRef(0);
  const [eyeMode, setEyeMode] = useState<EyeComfortMode>(() => {
    try {
      const saved = localStorage.getItem('feedcalc_eye_comfort') as EyeComfortMode;
      return saved && ['off', 'warm', 'night'].includes(saved) ? saved : 'off';
    } catch {
      return 'off';
    }
  });

  useEffect(() => {
    if (isOnline) {
      setOfflineDismissed(false);
    }
  }, [isOnline]);

  // Default state initialized with an illustrative broiler setup & regional currency
  const [input, setInput] = useState<CalculationInput>(() => {
    const defaultCurr = getDefaultCurrencyForLang(lang);
    return {
      speciesId: 'broiler',
      age: '35',
      weight: '2.0',
      count: '1000',
      feedTypeId: 'grower',
      customFcr: '',
      useCustomFcr: false,
      costPerKg: getDefaultFeedCostForCurrency(defaultCurr),
      currency: defaultCurr,
      weightUnit: 'kg',
      ambientTemp: '24',
      productionYield: '',
      isCustomFeed: false,
      customFeedName: '',
      customProtein: '20.0',
      customEnergy: '3100',
      customFiber: '3.8',
      customFat: '4.5',
      customMoisture: '12.0',
      customAsh: '6.0',
    };
  });

  const handleSelectLang = (nextLang: Language) => {
    const prevDefaultCurr = getDefaultCurrencyForLang(lang);
    const prevDefaultCost = getDefaultFeedCostForCurrency(prevDefaultCurr);
    const nextDefaultCurr = getDefaultCurrencyForLang(nextLang);
    const nextDefaultCost = getDefaultFeedCostForCurrency(nextDefaultCurr);

    setLang(nextLang);
    setInput((prev) => {
      const shouldSyncCurrency = !prev.currency || prev.currency === prevDefaultCurr;
      const shouldSyncCost = !prev.costPerKg || prev.costPerKg === prevDefaultCost;
      if (!shouldSyncCurrency && !shouldSyncCost) return prev;
      return {
        ...prev,
        currency: shouldSyncCurrency ? nextDefaultCurr : prev.currency,
        costPerKg: shouldSyncCurrency && shouldSyncCost ? nextDefaultCost : prev.costPerKg,
      };
    });
  };

  const planPricing = getLocalizedPlanPricing(lang, undefined, input.currency);

  // Keep dir and lang synced with DOM
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('feedcalc_lang', lang);
    } catch {}
  }, [lang]);

  // Keep Eye Comfort Mode classes synced with <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('eye-warm', 'eye-night');
    if (eyeMode === 'warm') root.classList.add('eye-warm');
    if (eyeMode === 'night') root.classList.add('eye-night');
    try {
      localStorage.setItem('feedcalc_eye_comfort', eyeMode);
    } catch {}
  }, [eyeMode]);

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

  const scrollToTopImmediate = () => {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  // Handle species selection & jump straight into that icon's workspace
  const handleSelectSpecies = (speciesId: string, initialSubTab: 'inputs' | 'results' | 'ration' | 'batch' | 'course' = 'inputs') => {
    const feeds = FEEDS_BY_SPECIES[speciesId] || [];
    const firstFeed = feeds.length > 0 ? feeds[0] : null;
    const isAgro = ['cheese_making', 'olive_oil', 'dairy_butter_ghee', 'essential_oils', 'agro_preserves', 'feed_pelleting', 'bee_products', 'date_palm_processing', 'botanical_perfumery', 'natural_soap_cosmetics', 'cold_oil_seeds', 'biogas_biofertilizer', 'animal_manure_fertilizer', 'charcoal_all_methods', 'vinegar_probiotic_em', 'fish_amino_acid', 'wool_yarn_mill', 'circular_farm_hub'].includes(speciesId);
    const isOffgrid = ['hydraulic_ram_pump', 'vortex_cold_room', 'evaporative_cooler', 'solar_chimney_dryer', 'olla_coil_irrigation', 'vortex_hybrid_plant', 'trompe_air_compressor', 'fog_dew_harvester', 'thermal_egg_incubator'].includes(speciesId);
    const isHatchery = speciesId === 'poultry_hatchery';
    const agroDefaultWeight =
      speciesId === 'olive_oil' || speciesId === 'feed_pelleting' || speciesId === 'botanical_perfumery' || speciesId === 'animal_manure_fertilizer'
        ? '1000'
        : speciesId === 'date_palm_processing' || speciesId === 'cold_oil_seeds' || speciesId === 'biogas_biofertilizer' || speciesId === 'charcoal_all_methods'
        ? '500'
        : speciesId === 'circular_farm_hub'
        ? '250'
        : speciesId === 'vinegar_probiotic_em' || speciesId === 'wool_yarn_mill'
        ? '200'
        : speciesId === 'bee_products' || speciesId === 'natural_soap_cosmetics'
        ? '10'
        : '100';
    const agroDefaultTemp =
      speciesId === 'charcoal_all_methods'
        ? '480'
        : speciesId === 'feed_pelleting'
        ? '80'
        : speciesId === 'animal_manure_fertilizer' || speciesId === 'wool_yarn_mill'
        ? '60'
        : speciesId === 'natural_soap_cosmetics'
        ? '40'
        : speciesId === 'cold_oil_seeds'
        ? '38'
        : speciesId === 'biogas_biofertilizer'
        ? '37'
        : speciesId === 'cheese_making'
        ? '35'
        : speciesId === 'vinegar_probiotic_em'
        ? '32'
        : speciesId === 'olive_oil' || speciesId === 'fish_amino_acid'
        ? '25'
        : speciesId === 'botanical_perfumery'
        ? '14'
        : '20';
    const offgridDefaultWeight =
      speciesId === 'hydraulic_ram_pump'
        ? '2.5'
        : speciesId === 'trompe_air_compressor'
        ? '40'
        : speciesId === 'fog_dew_harvester'
        ? '20'
        : speciesId === 'thermal_egg_incubator'
        ? '200'
        : speciesId === 'vortex_hybrid_plant'
        ? '6.0'
        : speciesId === 'vortex_cold_room'
        ? '4.0'
        : speciesId === 'evaporative_cooler'
        ? '2.0'
        : '100';
    const offgridDefaultAge =
      speciesId === 'hydraulic_ram_pump'
        ? '3'
        : speciesId === 'trompe_air_compressor'
        ? '8'
        : speciesId === 'fog_dew_harvester'
        ? '14'
        : speciesId === 'thermal_egg_incubator'
        ? '18'
        : speciesId === 'vortex_hybrid_plant'
        ? '7'
        : speciesId === 'vortex_cold_room'
        ? '6'
        : speciesId === 'evaporative_cooler'
        ? '25'
        : speciesId === 'solar_chimney_dryer'
        ? '75'
        : '8';
    const offgridDefaultCount = (speciesId === 'vortex_cold_room' || speciesId === 'vortex_hybrid_plant' || speciesId === 'fog_dew_harvester') ? '2' : '1';
    const offgridDefaultTemp =
      speciesId === 'hydraulic_ram_pump'
        ? '25'
        : speciesId === 'trompe_air_compressor'
        ? '18'
        : speciesId === 'fog_dew_harvester'
        ? '16'
        : speciesId === 'thermal_egg_incubator'
        ? '22'
        : speciesId === 'evaporative_cooler'
        ? '38'
        : speciesId === 'solar_chimney_dryer'
        ? '36'
        : '32';
    const targetSpecies = SPECIES_LIST.find((s) => s.id === speciesId);
    const defaultSpeciesWeight = (() => {
      if (speciesId === 'broiler') return '2.0';
      if (speciesId === 'layer') return '1.8';
      if (speciesId === 'sheep') return '45';
      if (speciesId === 'dairy_cow') return '600';
      if (speciesId === 'beef_cow') return '450';
      if (speciesId === 'dairy_goat') return '55';
      if (speciesId === 'rabbit') return '2.5';
      if (speciesId === 'camel') return '500';
      if (speciesId === 'swine') return '75';
      if (speciesId === 'honeybee') return '3';
      if (speciesId === 'fruit_trees') return '50';
      if (speciesId === 'bsf_insects') return '5';
      if (speciesId === 'hydroponics') return '4';
      if (speciesId === 'mariculture') return '2';
      if (speciesId === 'snail') return '1.5';
      if (speciesId === 'protected_vegetables') return '400';
      if (speciesId === 'circular_farm_hub') return '250';
      if (speciesId === 'marine_fishing') return '350';
      if (speciesId === 'inland_fishing') return '120';
      if (speciesId === 'aquaponics') return '0.4';
      if (speciesId === 'eel') return '0.25';
      if (speciesId === 'catfish_clarias') return '0.6';
      if (speciesId === 'mullet') return '0.4';
      if (speciesId === 'pikeperch_trout') return '0.35';
      if (targetSpecies?.category === 'aquatic') return '0.35';
      if (targetSpecies?.category === 'crops') return '1.0';
      return '2.0';
    })();
    const isPrevNonBiologic = ['cheese_making', 'olive_oil', 'dairy_butter_ghee', 'essential_oils', 'agro_preserves', 'feed_pelleting', 'bee_products', 'date_palm_processing', 'botanical_perfumery', 'natural_soap_cosmetics', 'cold_oil_seeds', 'biogas_biofertilizer', 'animal_manure_fertilizer', 'charcoal_all_methods', 'vinegar_probiotic_em', 'fish_amino_acid', 'wool_yarn_mill', 'protected_vegetables', 'circular_farm_hub', 'marine_fishing', 'inland_fishing', 'hydraulic_ram_pump', 'vortex_cold_room', 'evaporative_cooler', 'solar_chimney_dryer', 'olla_coil_irrigation', 'vortex_hybrid_plant', 'trompe_air_compressor', 'fog_dew_harvester', 'thermal_egg_incubator', 'poultry_hatchery'].includes(input.speciesId);

    setInput((prev) => {
      const prevTempNum = parseFloat(prev.ambientTemp || '24');
      const keepPrevTemp = !isPrevNonBiologic && !isNaN(prevTempNum) && prevTempNum >= 0 && prevTempNum <= 45;
      const isCaptureFishery = speciesId === 'marine_fishing' || speciesId === 'inland_fishing';
      return {
        ...prev,
        speciesId,
        feedTypeId: firstFeed ? firstFeed.id : '',
        customFcr: '',
        useCustomFcr: false,
        weightUnit: isOffgrid || speciesId === 'vinegar_probiotic_em' || speciesId === 'protected_vegetables' ? 'kg' : prev.weightUnit,
        age: isOffgrid ? offgridDefaultAge : speciesId === 'aquaponics' ? '90' : speciesId === 'mullet' ? '180' : speciesId === 'eel' ? '240' : speciesId === 'catfish_clarias' ? '105' : speciesId === 'pikeperch_trout' ? '210' : speciesId === 'marine_fishing' ? '2' : speciesId === 'inland_fishing' ? '1' : speciesId === 'protected_vegetables' ? '60' : speciesId === 'circular_farm_hub' ? '3' : speciesId === 'animal_manure_fertilizer' ? '21' : speciesId === 'wool_yarn_mill' ? '2' : isHatchery ? '10' : isPrevNonBiologic ? '30' : prev.age,
        weight: isOffgrid ? offgridDefaultWeight : isAgro ? agroDefaultWeight : speciesId === 'protected_vegetables' ? '400' : (speciesId === 'aquaponics' || speciesId === 'mullet' || speciesId === 'eel' || speciesId === 'catfish_clarias' || speciesId === 'pikeperch_trout') ? defaultSpeciesWeight : isCaptureFishery ? defaultSpeciesWeight : isHatchery ? '0.06' : isPrevNonBiologic ? defaultSpeciesWeight : prev.weight,
        count: isOffgrid ? offgridDefaultCount : isAgro || speciesId === 'protected_vegetables' || isCaptureFishery ? '1' : speciesId === 'aquaponics' ? '250' : speciesId === 'mullet' ? '1000' : speciesId === 'eel' ? '500' : speciesId === 'catfish_clarias' ? '800' : speciesId === 'pikeperch_trout' ? '1200' : isHatchery ? '1000' : isPrevNonBiologic ? '100' : prev.count,
        ambientTemp: isOffgrid ? offgridDefaultTemp : isAgro ? agroDefaultTemp : speciesId === 'aquaponics' ? '25' : speciesId === 'mullet' ? '24' : speciesId === 'eel' ? '23' : speciesId === 'catfish_clarias' ? '27' : speciesId === 'pikeperch_trout' ? '15' : speciesId === 'marine_fishing' ? '24' : speciesId === 'inland_fishing' ? '22' : isHatchery ? '37.7' : keepPrevTemp ? prev.ambientTemp : '24',
        productionYield: '',
        isCustomFeed: false,
        customFeedName: '',
        customProtein: firstFeed ? String(firstFeed.protein) : '20.0',
        customEnergy: firstFeed ? String(firstFeed.energy) : '3000',
        customFiber: firstFeed ? String(firstFeed.fiber) : '4.0',
        customFat: firstFeed && firstFeed.fat ? String(firstFeed.fat) : '4.5',
        customMoisture: firstFeed ? String(firstFeed.moisture) : '12.0',
        customAsh: firstFeed ? String(firstFeed.ash) : '6.0',
      };
    });
    const canTargetUseRation = isFeedRationIcon(targetSpecies);
    const safeInitialSubTab = initialSubTab === 'ration' && !canTargetUseRation ? 'inputs' : initialSubTab;
    setActiveTab('calculator');
    setIsIconWorkspaceOpen(true);
    setIconSubTab(safeInitialSubTab);
    window.scrollTo(0, 0);
  };

  const openCheckoutForSpecies = (speciesId?: string) => {
    if (speciesId && !FREE_CORE_SPECIES_IDS.includes(speciesId)) {
      setAutoCheckoutSpeciesId(speciesId);
    } else if (!speciesId) {
      setAutoCheckoutSpeciesId('all');
    } else {
      setAutoCheckoutSpeciesId('all');
    }
    setIsAutoCheckoutOpen(true);
  };

  const handleAutoCheckoutSuccess = (unlockedServiceId: string) => {
    setIsActivated(true);
    if (unlockedServiceId && unlockedServiceId !== 'all') {
      handleSelectSpecies(unlockedServiceId, 'inputs');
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
      weightUnit: 'kg',
      ambientTemp: preset.speciesId === 'poultry_hatchery' ? '37.7' : '24',
      productionYield: '',
      feedTypeId: preset.feedTypeId,
      customFcr: '',
      useCustomFcr: false,
      costPerKg: prev.costPerKg || getDefaultFeedCostForCurrency(prev.currency || getDefaultCurrencyForLang(lang)),
      isCustomFeed: false,
      customFeedName: '',
      customProtein: matchedFeed ? String(matchedFeed.protein) : '20.0',
      customEnergy: matchedFeed ? String(matchedFeed.energy) : '3000',
      customFiber: matchedFeed ? String(matchedFeed.fiber) : '4.0',
      customFat: matchedFeed && matchedFeed.fat ? String(matchedFeed.fat) : '4.5',
      customMoisture: matchedFeed ? String(matchedFeed.moisture) : '12.0',
      customAsh: matchedFeed ? String(matchedFeed.ash) : '6.0',
    }));
    setActiveTab('calculator');
    setIsIconWorkspaceOpen(true);
    setIconSubTab('results');
    window.scrollTo(0, 0);

    const presetName =
      lang === 'de'
        ? preset.nameDe || preset.nameEn
        : lang === 'zh'
        ? preset.nameZh || preset.nameEn
        : lang === 'fr'
        ? preset.nameFr
        : lang === 'es'
        ? preset.nameEs
        : lang === 'en'
        ? preset.nameEn
        : preset.name;

    const msg =
      lang === 'de'
        ? `Vorlage geladen: ${presetName}`
        : lang === 'zh'
        ? `已加载预设：${presetName}`
        : lang === 'fr'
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
          ? 'Veuillez sélectionner un module ou une espèce'
          : lang === 'es'
          ? 'Por favor seleccione un módulo o especie'
          : lang === 'de'
          ? 'Bitte Modul oder Art auswählen'
          : lang === 'zh'
          ? '请先选择项目模块或养殖品种'
          : lang === 'en'
          ? 'Please select a module or species'
          : 'الرجاء اختيار الأيقونة أو الصنف المطلوب أولاً';
      showToast(err, 'error');
      return;
    }
    const weightNum = parseFloat(input.weight);
    if (isNaN(weightNum) || weightNum <= 0) {
      const err =
        lang === 'fr'
          ? 'Veuillez indiquer une valeur numérique valide'
          : lang === 'es'
          ? 'Por favor ingrese un valor numérico válido'
          : lang === 'de'
          ? 'Bitte einen gültigen positiven Wert eingeben'
          : lang === 'zh'
          ? '请输入有效的正数值'
          : lang === 'en'
          ? 'Please enter a valid positive value'
          : 'الرجاء إدخال قيمة رقمية صحيحة موجبة';
      showToast(err, 'error');
      return;
    }
    if (!input.feedTypeId) {
      const err =
        lang === 'fr'
          ? 'Veuillez sélectionner une méthode ou formule'
          : lang === 'es'
          ? 'Por favor seleccione un método o fórmula'
          : lang === 'de'
          ? 'Bitte Verfahren oder Mischung auswählen'
          : lang === 'zh'
          ? '请选择所需的配方或工艺方式'
          : lang === 'en'
          ? 'Please select a method or formula'
          : 'الرجاء اختيار الطريقة أو التركيبة المطلوبة';
      showToast(err, 'error');
      return;
    }

    setIconSubTab('results');
    scrollToTopImmediate();

    const successMsg = !isFeedRationIcon(selectedSpecies)
      ? (lang === 'ar'
          ? 'تم حساب المخرجات وخطة التشغيل بنجاح'
          : lang === 'fr'
          ? 'Production et planning calculés avec succès'
          : lang === 'es'
          ? 'Producción y plan calculados con éxito'
          : lang === 'de'
          ? 'Ergebnis & Betriebsplan erfolgreich berechnet'
          : lang === 'zh'
          ? '产出参数与运行方案计算成功'
          : 'Output & operational plan calculated successfully')
      : lang === 'fr'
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
      ...prev,
      age: '',
      weight: '',
      count: '1',
      customFcr: '',
      useCustomFcr: false,
      costPerKg: '',
      ambientTemp: '24',
      productionYield: '',
      currency: prev.currency || getDefaultCurrencyForLang(lang),
      weightUnit: prev.weightUnit || 'kg',
      isCustomFeed: false,
      customFeedName: '',
    }));
    setIconSubTab('inputs');
    scrollToTopImmediate();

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

  const handleApplyRationMix = (params: {
    mixName: string;
    protein: string;
    energy: string;
    fiber: string;
    fat: string;
    costPerKg: string;
  }) => {
    setInput((prev) => ({
      ...prev,
      isCustomFeed: true,
      customFeedName: params.mixName,
      customProtein: params.protein,
      customEnergy: params.energy,
      customFiber: params.fiber,
      customFat: params.fat,
      costPerKg: params.costPerKg,
    }));
    setIconSubTab('results');
    scrollToTopImmediate();
    showToast(
      lang === 'ar'
        ? 'تم تطبيق الخلطة الاقتصادية وسعرها على الحاسبة بنجاح!'
        : 'Least-cost ration mix & price applied to calculator!',
      'success'
    );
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
      nameDe: customName || selectedFeedType.nameDe,
      nameZh: customName || selectedFeedType.nameZh,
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
        ? 'تم التحويل إلى وضع الزائر: دجاج اللحم والبياض والأغنام والبلطي مجاناً مع معاينة الخلطات والدفعة.'
        : 'Switched to Visitor Mode: Broiler, Layer, Sheep & Tilapia are free.',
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

  const handleOpenCalculatorFromCourse = () => {
    setIconSubTab('inputs');
    window.scrollTo(0, 0);
  };

  const handleOpenIconCourse = (iconId: string) => {
    if (!isSpeciesUnlocked(iconId)) {
      openCheckoutForSpecies(iconId);
      return;
    }
    if (input.speciesId !== iconId || !isIconWorkspaceOpen) {
      handleSelectSpecies(iconId, 'course');
    } else {
      setIconSubTab('course');
      window.scrollTo(0, 0);
    }
  };

  const handleBackToIconsHome = () => {
    setIsSolarModalOpen(false);
    setIsIconWorkspaceOpen(false);
    setIconSubTab('inputs');
    setActiveTab('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToSearch = () => {
    setIsSolarModalOpen(false);
    setIsIconWorkspaceOpen(false);
    setIconSubTab('inputs');
    setActiveTab('calculator');
    setSearchFocusToken((prev) => prev + 1);
  };

  const handleSwitchBottomTab = (nextTab: AppTab) => {
    if (nextTab === 'calculator' && activeTab === 'calculator' && isIconWorkspaceOpen) {
      setIsIconWorkspaceOpen(false);
    }
    setActiveTab(nextTab);
    window.scrollTo(0, 0);
  };

  // Sync mobile/browser hardware Back button with in-app navigation stack
  const navDepth =
    (isSolarModalOpen ? 10 : 0) +
    (activeTab !== 'calculator' ? 1 : 0) +
    (isIconWorkspaceOpen ? 1 : 0) +
    (isIconWorkspaceOpen && iconSubTab !== 'inputs' ? 1 : 0);

  useEffect(() => {
    if (isPoppingHistoryRef.current) {
      isPoppingHistoryRef.current = false;
      prevNavDepthRef.current = navDepth;
      return;
    }
    if (navDepth > prevNavDepthRef.current) {
      try {
        window.history.pushState({ appDepth: navDepth }, '');
      } catch {}
    }
    prevNavDepthRef.current = navDepth;
  }, [navDepth]);

  useEffect(() => {
    const onPopState = () => {
      isPoppingHistoryRef.current = true;
      if (isSolarModalOpen) {
        setIsSolarModalOpen(false);
        return;
      }
      if (isIconWorkspaceOpen && iconSubTab !== 'inputs') {
        setIconSubTab('inputs');
        window.scrollTo(0, 0);
        return;
      }
      if (isIconWorkspaceOpen) {
        setIsIconWorkspaceOpen(false);
        window.scrollTo(0, 0);
        return;
      }
      if (activeTab !== 'calculator') {
        setActiveTab('calculator');
        window.scrollTo(0, 0);
        return;
      }
      isPoppingHistoryRef.current = false;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [isSolarModalOpen, isIconWorkspaceOpen, iconSubTab, activeTab]);

  const handleCycleEyeMode = () => {
    const next: EyeComfortMode =
      eyeMode === 'off' ? 'warm' : eyeMode === 'warm' ? 'night' : 'off';
    setEyeMode(next);
    const msg =
      lang === 'ar'
        ? next === 'warm'
          ? 'تم تفعيل وضع حماية العينين (فلتر دافئ) 👁️'
          : next === 'night'
          ? 'تم تفعيل وضع القراءة الليلية المريحة 🌙'
          : 'تمت العودة للوضع القياسي'
        : next === 'warm'
        ? 'Warm Eye Protection enabled 👁️'
        : next === 'night'
        ? 'Comfortable Night Reading enabled 🌙'
        : 'Standard display restored';
    showToast(msg, 'info');
  };

  const currentSpeciesCourse = selectedSpecies ? getCourseByIconId(selectedSpecies.id) : null;
  const currentCoursePct = currentSpeciesCourse
    ? getCourseCompletionPercent(currentSpeciesCourse, courseProgress)
    : 0;
  const BackChevron = lang === 'ar' ? ArrowRight : ArrowLeft;
  const selectedSpeciesTitle = selectedSpecies
    ? lang === 'de'
      ? selectedSpecies.nameDe || selectedSpecies.nameEn
      : lang === 'zh'
      ? selectedSpecies.nameZh || selectedSpecies.nameEn
      : lang === 'fr'
      ? selectedSpecies.nameFr
      : lang === 'es'
      ? selectedSpecies.nameEs
      : lang === 'en'
      ? selectedSpecies.nameEn
      : selectedSpecies.name
    : '';
  const canUseRation = isFeedRationIcon(selectedSpecies);
  const domainUi = getDomainUiCopy(selectedSpecies, lang);
  const mobileTabCount = 3 + (canUseRation ? 1 : 0) + (currentSpeciesCourse ? 1 : 0);
  const mobileTabGridClass =
    mobileTabCount === 5 ? 'grid-cols-5' : mobileTabCount === 4 ? 'grid-cols-4' : 'grid-cols-3';

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="w-full max-w-full min-h-screen bg-slate-100/80 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white"
    >
      {eyeMode === 'warm' && (
        <div
          aria-hidden="true"
          className="eye-comfort-shield fixed inset-0 pointer-events-none z-[90] bg-amber-300/20 mix-blend-multiply transition-opacity duration-300"
        />
      )}
      <div className="w-full min-w-0 flex flex-col justify-between min-h-screen overflow-x-clip">
        <div className="w-full min-w-0">
          <OfflineScreen
            lang={lang}
            isOnline={isOnline}
            dismissed={offlineDismissed}
            onRetry={handleRetryConnection}
            onContinueOffline={() => setOfflineDismissed(true)}
          />

          {/* Native-style compact Top App Bar in standalone app / mobile */}
          <div className={isStandaloneApp ? 'block w-full' : 'md:hidden w-full'}>
            <AppTopBar
              lang={lang}
              onSelectLang={handleSelectLang}
              onSelectPreset={handleSelectPreset}
              onOpenAdmin={() => setIsAdminModalOpen(true)}
              onGoToAccountTab={() => handleSwitchBottomTab('account')}
              isActivated={isActivated}
              activeTab={activeTab}
              eyeMode={eyeMode}
              onCycleEyeMode={handleCycleEyeMode}
              showBackButton={activeTab !== 'calculator' || isIconWorkspaceOpen}
              onBack={() => {
                if (isIconWorkspaceOpen && iconSubTab !== 'inputs') {
                  setIconSubTab('inputs');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  handleBackToIconsHome();
                }
              }}
              onOpenSearch={handleGoToSearch}
            />
          </div>

          {/* Full web header only on desktop browser when not running inside installed app */}
          {!isStandaloneApp && (
            <div className="hidden md:block w-full">
              <Header
                lang={lang}
                onSelectLang={handleSelectLang}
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
                onOpenClimateAlerts={() => handleSwitchBottomTab('climate')}
                isActivated={isActivated}
                eyeMode={eyeMode}
                onCycleEyeMode={handleCycleEyeMode}
              />
            </div>
          )}

          <main className="w-full min-w-0 mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 py-4 sm:py-6 pb-28">
          {activeTab === 'climate' ? (
            <ClimateAlertsWorkspace
              lang={lang}
              selectedSpeciesId={input.speciesId}
              onToast={showToast}
              onOpenActivityModule={(activityId) => {
                if (activityId === 'offgrid_solar') {
                  handleSwitchBottomTab('solar');
                  return;
                }
                const targetMap: Record<string, string> = {
                  poultry: 'broiler',
                  ruminants: 'sheep',
                  rabbits: 'rabbit',
                  beekeeping: 'beekeeper_calendar',
                  aquaculture: 'tilapia',
                  greenhouse_veg: 'protected_vegetables',
                  orchards: 'fruit_trees',
                  forage_crops: 'alfalfa',
                  agro_processing: 'circular_farm_hub',
                };
                const targetSpeciesId = targetMap[activityId] || 'broiler';
                if (isSpeciesUnlocked(targetSpeciesId)) {
                  handleSelectSpecies(targetSpeciesId, 'inputs');
                } else {
                  setIsIconWorkspaceOpen(false);
                  handleSwitchBottomTab('calculator');
                }
              }}
            />
          ) : activeTab === 'solar' ? (
            <SolarPumpCalculator
              lang={lang}
              currency={input.currency}
              isModal={false}
              onClose={handleBackToIconsHome}
              onOpenSearch={handleGoToSearch}
              onToast={showToast}
              courseProgress={courseProgress}
              onToggleCourseModule={handleToggleCourseModule}
              onCourseQuizPassed={handleCourseQuizPassed}
              eyeMode={eyeMode}
              onCycleEyeMode={handleCycleEyeMode}
            />
          ) : activeTab === 'account' ? (
            <AccountTab
              lang={lang}
              currency={input.currency}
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
              eyeMode={eyeMode}
              onChangeEyeMode={setEyeMode}
            />
          ) : isIconWorkspaceOpen && selectedSpecies && selectedSpecies.id === 'beekeeper_calendar' && iconSubTab !== 'course' ? (
            <BeekeeperCalendarWorkspace
              lang={lang}
              onBack={() => {
                setIsIconWorkspaceOpen(false);
                window.scrollTo(0, 0);
              }}
              onToast={showToast}
            />
          ) : isIconWorkspaceOpen && selectedSpecies && isKnowledgeHubId(selectedSpecies.id) && iconSubTab !== 'course' ? (
            <AgriKnowledgeHubWorkspace
              topicId={selectedSpecies.id}
              lang={lang}
              onBack={() => {
                setIsIconWorkspaceOpen(false);
                window.scrollTo(0, 0);
              }}
              onSelectModule={(targetId) => {
                if (isSpeciesUnlocked(targetId)) {
                  handleSelectSpecies(targetId, 'inputs');
                } else {
                  openCheckoutForSpecies(targetId);
                }
              }}
              onOpenClimateAlerts={() => handleSwitchBottomTab('climate')}
              onToast={showToast}
            />
          ) : isIconWorkspaceOpen && selectedSpecies && selectedSpecies.id === 'agri_nursery' && iconSubTab !== 'course' ? (
            <NurseryWorkspace
              lang={lang}
              currency={input.currency || getDefaultCurrencyForLang(lang)}
              onBack={handleBackToIconsHome}
              onOpenCourse={() => setIconSubTab('course')}
              onToast={showToast}
            />
          ) : isIconWorkspaceOpen && selectedSpecies ? (
            /* -------------------- FOCUSED ICON WORKSPACE (DIRECT VIEW, NO SCROLLING) -------------------- */
            <div className="space-y-4">
              {/* Top Sticky Workspace Bar with Instant Sub-Tabs */}
              <div className="rounded-2xl border border-emerald-200 bg-white p-3.5 sm:p-4 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <button
                      type="button"
                      id="btn-back-to-icons"
                      onClick={handleBackToIconsHome}
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 text-xs font-extrabold shadow-xs transition cursor-pointer shrink-0"
                    >
                      <BackChevron className="size-4 shrink-0" />
                      <span>{lang === 'ar' ? 'رجوع للرئيسية' : 'Back to Home'}</span>
                    </button>

                    <button
                      type="button"
                      id="btn-workspace-quick-search"
                      onClick={handleGoToSearch}
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-bold text-slate-800 transition cursor-pointer shrink-0"
                    >
                      <Search className="size-3.5 text-emerald-700 shrink-0" />
                      <span>{lang === 'ar' ? 'بحث' : 'Search'}</span>
                    </button>

                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-black text-slate-900 truncate flex items-center gap-1.5">
                        {currentSpeciesCourse && <span>{currentSpeciesCourse.emoji}</span>}
                        <span className="truncate">{selectedSpeciesTitle}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {domainUi.workspaceSubtitle}
                      </div>
                    </div>
                  </div>

                  {/* Desktop instant toggle: Calculator+Results | (Feed Ration Formulator if applicable) | Batch Tracker | Embedded Course */}
                  <div className="hidden lg:flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 text-xs font-extrabold">
                    <button
                      type="button"
                      onClick={() => {
                        setIconSubTab('inputs');
                        window.scrollTo(0, 0);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 transition cursor-pointer ${
                        iconSubTab === 'inputs' || iconSubTab === 'results'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Calculator className="size-3.5" />
                      <span>
                        {selectedSpecies.id === 'beekeeper_calendar' || isKnowledgeHubId(selectedSpecies.id)
                          ? (lang === 'ar' ? 'فتح الأداة التفاعلية' : 'Open Tool')
                          : (lang === 'ar' ? 'الحاسبة والنتائج' : 'Calculator')}
                      </span>
                    </button>

                    {canUseRation && selectedSpecies.id !== 'beekeeper_calendar' && !isKnowledgeHubId(selectedSpecies.id) && (
                      <button
                        type="button"
                        onClick={() => {
                          setIconSubTab('ration');
                          window.scrollTo(0, 0);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 transition cursor-pointer ${
                          iconSubTab === 'ration'
                            ? 'bg-amber-500 text-slate-950 shadow-xs'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        <FlaskConical className="size-3.5" />
                        <span>{lang === 'ar' ? 'خلطة الأعلاف' : 'Ration Mix'}</span>
                      </button>
                    )}

                    {selectedSpecies.id !== 'beekeeper_calendar' && !isKnowledgeHubId(selectedSpecies.id) && (
                      <button
                        type="button"
                        onClick={() => {
                          setIconSubTab('batch');
                          window.scrollTo(0, 0);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 transition cursor-pointer ${
                          iconSubTab === 'batch'
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        <ClipboardList className="size-3.5" />
                        <span>{domainUi.batchTabDesktop}</span>
                      </button>
                    )}

                    {currentSpeciesCourse && (
                      <button
                        type="button"
                        onClick={() => {
                          setIconSubTab('course');
                          window.scrollTo(0, 0);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 transition cursor-pointer ${
                          iconSubTab === 'course'
                            ? 'bg-violet-600 text-white shadow-xs'
                            : 'text-violet-800 hover:bg-violet-50'
                        }`}
                      >
                        <GraduationCap className="size-4.5 text-current fill-current shrink-0" />
                        <span>{lang === 'ar' ? 'الكورس' : 'Course'}</span>
                        {currentCoursePct > 0 && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                              iconSubTab === 'course'
                                ? 'bg-white/20 text-white'
                                : 'bg-violet-100 text-violet-800'
                            }`}
                          >
                            {currentCoursePct}%
                          </span>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* Mobile & Tablet Instant Sub-Tabs (Zero Scrolling Needed) */}
                <div className={`grid ${selectedSpecies.id === 'beekeeper_calendar' || isKnowledgeHubId(selectedSpecies.id) ? 'grid-cols-2' : mobileTabGridClass} gap-1 lg:hidden p-1 rounded-xl bg-slate-100 text-[11px] font-extrabold`}>
                  <button
                    type="button"
                    onClick={() => {
                      setIconSubTab('inputs');
                      window.scrollTo(0, 0);
                    }}
                    className={`min-h-[44px] flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 rounded-lg py-1.5 px-1 transition cursor-pointer ${
                      iconSubTab === 'inputs'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Calculator className="size-3.5 shrink-0" />
                    <span className="truncate">
                      {selectedSpecies.id === 'beekeeper_calendar' || isKnowledgeHubId(selectedSpecies.id)
                        ? (lang === 'ar' ? 'الأداة' : 'Tool')
                        : (lang === 'ar' ? 'الحاسبة' : 'Inputs')}
                    </span>
                  </button>

                  {selectedSpecies.id !== 'beekeeper_calendar' && !isKnowledgeHubId(selectedSpecies.id) && (
                    <button
                      type="button"
                      onClick={() => {
                        setIconSubTab('results');
                        window.scrollTo(0, 0);
                      }}
                      className={`min-h-[44px] flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 rounded-lg py-1.5 px-1 transition cursor-pointer ${
                        iconSubTab === 'results'
                          ? 'bg-emerald-700 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <BarChart3 className="size-3.5 shrink-0" />
                      <span className="truncate">{lang === 'ar' ? 'النتائج' : 'Results'}</span>
                    </button>
                  )}

                  {canUseRation && selectedSpecies.id !== 'beekeeper_calendar' && !isKnowledgeHubId(selectedSpecies.id) && (
                    <button
                      type="button"
                      onClick={() => {
                        setIconSubTab('ration');
                        window.scrollTo(0, 0);
                      }}
                      className={`min-h-[44px] flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 rounded-lg py-1.5 px-1 transition cursor-pointer ${
                        iconSubTab === 'ration'
                          ? 'bg-amber-500 text-slate-950 shadow-xs'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      <FlaskConical className="size-3.5 shrink-0" />
                      <span className="truncate">{lang === 'ar' ? 'خلطة' : 'Mix'}</span>
                    </button>
                  )}

                  {selectedSpecies.id !== 'beekeeper_calendar' && !isKnowledgeHubId(selectedSpecies.id) && (
                    <button
                      type="button"
                      onClick={() => {
                        setIconSubTab('batch');
                        window.scrollTo(0, 0);
                      }}
                      className={`min-h-[44px] flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 rounded-lg py-1.5 px-1 transition cursor-pointer ${
                        iconSubTab === 'batch'
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      <ClipboardList className="size-3.5 shrink-0" />
                      <span className="truncate">{domainUi.batchTabMobile}</span>
                    </button>
                  )}

                  {currentSpeciesCourse && (
                    <button
                      type="button"
                      onClick={() => {
                        setIconSubTab('course');
                        window.scrollTo(0, 0);
                      }}
                      className={`min-h-[44px] flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 rounded-lg py-1.5 px-1 transition cursor-pointer ${
                        iconSubTab === 'course'
                          ? 'bg-violet-600 text-white shadow-xs'
                          : 'text-violet-800 hover:bg-violet-50'
                      }`}
                    >
                      <GraduationCap className="size-4 text-current fill-current shrink-0" />
                      <span className="truncate">
                        {lang === 'ar' ? 'الكورس' : 'Course'}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Direct Sub-Tab Content */}
              {iconSubTab === 'course' && currentSpeciesCourse ? (
                <CoursesAcademy
                  lang={lang}
                  selectedCourseId={selectedSpecies.id}
                  progress={courseProgress}
                  onToggleModule={handleToggleCourseModule}
                  onQuizPassed={handleCourseQuizPassed}
                  onOpenCalculatorForIcon={handleOpenCalculatorFromCourse}
                  eyeMode={eyeMode}
                  onCycleEyeMode={handleCycleEyeMode}
                />
              ) : iconSubTab === 'ration' && canUseRation ? (
                <RationFormulator
                  species={selectedSpecies}
                  feedType={effectiveFeedType}
                  input={input}
                  lang={lang}
                  onApplyToCalculator={handleApplyRationMix}
                  onRequirePro={(speciesId) => openCheckoutForSpecies(speciesId)}
                  onToast={showToast}
                />
              ) : iconSubTab === 'batch' ? (
                <BatchTracker
                  species={selectedSpecies}
                  input={input}
                  lang={lang}
                  onRequirePro={(speciesId) => openCheckoutForSpecies(speciesId)}
                  onToast={showToast}
                />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div
                    className={`lg:col-span-5 no-print ${
                      iconSubTab === 'inputs' ? 'block' : 'hidden lg:block'
                    }`}
                  >
                    <InputForm
                      species={selectedSpecies}
                      input={input}
                      onChange={handleInputChange}
                      onCalculate={handleCalculate}
                      lang={lang}
                    />
                  </div>

                  <div
                    className={`lg:col-span-7 print:w-full print:col-span-12 ${
                      iconSubTab === 'results' ? 'block' : 'hidden lg:block'
                    }`}
                  >
                    <ResultsView
                      species={selectedSpecies}
                      feedType={effectiveFeedType}
                      input={input}
                      result={calculationResult}
                      onReset={handleReset}
                      lang={lang}
                      onToast={showToast}
                      onOpenRation={canUseRation ? () => {
                        setIconSubTab('ration');
                        window.scrollTo(0, 0);
                      } : undefined}
                      onOpenBatchTracker={() => {
                        setIconSubTab('batch');
                        window.scrollTo(0, 0);
                      }}
                      onOpenCourse={() => {
                        setIconSubTab('course');
                        window.scrollTo(0, 0);
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* -------------------- ICONS SELECTOR LANDING VIEW -------------------- */
            <>
              {/* Visitor trial banner when not activated */}
              {!isActivated && (
                <div className="mb-5 rounded-2xl border border-amber-300 bg-amber-50/95 p-4 text-amber-900 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 no-print">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                      <Lock className="size-4" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold flex flex-wrap items-center gap-2">
                        <span>
                          {lang === 'ar'
                            ? 'النسخة الحرة الذكية'
                            : lang === 'zh'
                            ? '智能免费版'
                            : 'Smart Free Edition'}
                        </span>
                        <span className="rounded-full bg-emerald-600 text-white text-[10px] px-2 py-0.5 font-bold">
                          {lang === 'ar'
                            ? 'دجاج اللحم، البياض، الأغنام والبلطي مجاناً'
                            : lang === 'zh'
                            ? '肉鸡、蛋鸡、绵羊与罗非鱼永久免费'
                            : 'Broiler, Layer, Sheep & Tilapia Free'}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-amber-800/85 mt-0.5">
                        {lang === 'ar'
                          ? `الأنواع الأربعة الأساسية متاحة مجاناً مع حاسبة العمر والحرارة وكورسها. التفعيل (${planPricing.singleBadge} أو ${planPricing.vipBadge} VIP) يفتح ${SPECIALTY_PAID_COUNT} مشروعاً متخصصاً، الـ 16 خامة للخلطات، والدفعات غير المحدودة.`
                          : lang === 'zh'
                          ? `4个核心品种、生长曲线及课程永久免费。开通专业版（${planPricing.singleBadge} 或 ${planPricing.vipBadge} VIP）即可解锁${SPECIALTY_PAID_COUNT}项专业养殖项目、16种原料配方及无限批次记录。`
                          : `4 core species + smart curve & courses are 100% free. Pro (${planPricing.singleBadge} / ${planPricing.vipBadge} VIP) unlocks ${SPECIALTY_PAID_COUNT} specialty species, all 16 ration ingredients & unlimited batch tracking.`}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto sm:shrink-0">
                    <button
                      type="button"
                      onClick={() => openCheckoutForSpecies()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black px-3.5 py-2 text-xs shadow-xs transition cursor-pointer"
                    >
                      <Zap className="size-3.5 text-amber-300 fill-amber-300" />
                      <span>
                        {lang === 'ar'
                          ? `ترقية Pro بـ ${planPricing.singlePriceText} ⚡`
                          : lang === 'zh'
                          ? `升级 Pro (${planPricing.singlePriceText}) ⚡`
                          : `Upgrade Pro (${planPricing.singlePriceText}) ⚡`}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsActivationModalOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-3 py-2 text-xs shadow-xs transition cursor-pointer"
                    >
                      <KeyRound className="size-3.5" />
                      <span>
                        {lang === 'ar'
                          ? 'إدخال كود 🔑'
                          : lang === 'zh'
                          ? '输入激活码 🔑'
                          : 'Enter Key 🔑'}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* بطاقة حاسبة الطاقة الشمسية للآبار الفلاحية */}
              <div className="mb-6 rounded-2xl border border-amber-300/80 bg-gradient-to-r from-amber-50/90 via-white to-emerald-50/70 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="size-11 rounded-xl bg-gradient-to-br from-amber-600 to-orange-600 text-white flex items-center justify-center shadow-xs shrink-0">
                    <Sun className="size-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold text-slate-900 flex flex-wrap items-center gap-2">
                      <span>{lang === 'ar' ? 'حاسبة الطاقة الشمسية للآبار الفلاحية' : 'Solar Pump Calculator for Wells'}</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-[11px] px-2.5 py-0.5 font-extrabold shadow-2xs">
                        <GraduationCap className="size-4.5 text-current fill-current shrink-0" />
                        <span>{lang === 'ar' ? 'مع كورس الضخ الشمسي المدمج ☀️' : 'Includes Embedded Solar Course ☀️'}</span>
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed max-w-2xl">
                      {lang === 'ar'
                        ? 'تصميم دقيق لمنظومات الضخ: مضخات AC / DC، ألواح مونو وبولي، انفرترات هجينة VFD، مع كورس تدريبي مدمج داخل الأيقونة.'
                        : 'Precision solar pump sizing: AC/DC motors, Mono/Poly panels, Hybrid VFD inverters, plus an embedded training course inside.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  id="btn-open-solar-banner"
                  onClick={() => {
                    if (isStandaloneApp || window.innerWidth < 768) {
                      handleSwitchBottomTab('solar');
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

              <SpeciesSelector
                selectedSpeciesId={isIconWorkspaceOpen ? input.speciesId : ''}
                onSelectSpecies={(speciesId) => handleSelectSpecies(speciesId, 'inputs')}
                lang={lang}
                currency={input.currency}
                isActivated={isActivated}
                onRequireActivation={(speciesId) => openCheckoutForSpecies(speciesId)}
                onOpenCourse={handleOpenIconCourse}
                courseProgress={courseProgress}
                focusSearchToken={searchFocusToken}
              />

              <InstitutesReferenceSection
                lang={lang}
                onOpenModule={(moduleId) => {
                  if (moduleId === 'solar_pump') {
                    if (isStandaloneApp || window.innerWidth < 768) {
                      handleSwitchBottomTab('solar');
                    } else {
                      setIsSolarModalOpen(true);
                    }
                    return;
                  }
                  handleSelectSpecies(moduleId, 'inputs');
                }}
              />
            </>
          )}
          </main>
        </div>

        {/* Hide web footer inside standalone app and mobile bottom-nav shell */}
        {!isStandaloneApp && (
          <div className="hidden md:block pb-20 w-full min-w-0">
            <Footer
              lang={lang}
              onOpenExportModal={() => setIsExportModalOpen(true)}
              onOpenIpModal={() => setIsIpModalOpen(true)}
              onOpenAdmin={() => setIsAdminModalOpen(true)}
              onOpenSolarCalc={() => setIsSolarModalOpen(true)}
            />
          </div>
        )}
      </div>

      <BottomNav
        activeTab={activeTab}
        onChangeTab={handleSwitchBottomTab}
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
        currency={input.currency}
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
        currency={input.currency}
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
        currency={input.currency}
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
          currency={input.currency}
          isModal={true}
          onClose={() => setIsSolarModalOpen(false)}
          onOpenSearch={handleGoToSearch}
          onToast={showToast}
          courseProgress={courseProgress}
          onToggleCourseModule={handleToggleCourseModule}
          onCourseQuizPassed={handleCourseQuizPassed}
          eyeMode={eyeMode}
          onCycleEyeMode={handleCycleEyeMode}
        />
      )}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
