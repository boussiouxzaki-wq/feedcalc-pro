import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bug,
  Calendar,
  Check,
  CheckCircle2,
  CheckSquare,
  CloudSun,
  Compass,
  Droplet,
  ExternalLink,
  FlaskConical,
  Globe,
  Grid2x2,
  HeartPulse,
  Leaf,
  MapPin,
  Newspaper,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Sprout,
  Square,
  Stethoscope,
  Trophy,
  Wind,
  Wrench,
  XCircle,
} from 'lucide-react';
import { Language } from '../types';
import {
  ClimateZoneId,
  getAgriExtensionProtocols,
  getAgriNewsFeed,
  getAgriQuizQuestions,
  getClimateZoneOptions,
  getFarmEquipmentCatalog,
  getLivestockBeekeepingGuide,
  getLocalizedCropCalendarEntries,
  getModernIrrigationMethods,
  getNaturalFertilizerRecipes,
  getPlantPathologyCases,
  inferClimateZoneFromLat,
  KnowledgeHubTopicId,
  SymptomTag,
} from '../data/agriKnowledgeHubData';

interface AgriKnowledgeHubWorkspaceProps {
  topicId: KnowledgeHubTopicId;
  lang: Language;
  onBack: () => void;
  onSelectModule: (speciesId: string) => void;
  onOpenClimateAlerts: () => void;
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const EQUIP_STORAGE_KEY = 'agri_equipment_checklist_v1';
const QUIZ_BEST_KEY = 'agri_quiz_best_v1';
const CLIMATE_ZONE_KEY = 'agri_hub_climate_zone_v1';
const CLIMATE_PREFS_KEY = 'smart_feed_climate_prefs_v1';

function pick(
  lang: Language,
  ar: string,
  en: string,
  fr?: string,
  es?: string,
  de?: string,
  zh?: string
): string {
  switch (lang) {
    case 'ar':
      return ar;
    case 'fr':
      return fr || en;
    case 'es':
      return es || en;
    case 'de':
      return de || en;
    case 'zh':
      return zh || en;
    default:
      return en;
  }
}

const MONTH_LABELS: Record<Language, string[]> = {
  ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  de: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
  zh: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
};

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key: string, val: unknown): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(val));
    }
  } catch {
    // ignore storage quota errors
  }
}

export const AgriKnowledgeHubWorkspace: React.FC<AgriKnowledgeHubWorkspaceProps> = ({
  topicId,
  lang,
  onBack,
  onSelectModule,
  onOpenClimateAlerts,
  onToast,
}) => {
  const isRtl = lang === 'ar';
  const BackChevron = isRtl ? ArrowRight : ArrowLeft;
  const monthNames = MONTH_LABELS[lang] || MONTH_LABELS.en;
  const currentMonth = new Date().getMonth() + 1;

  // Shared search query
  const [searchQuery, setSearchQuery] = useState('');

  // 0. Regional / Country climate zone state (auto-inferred from saved Climate Alerts latitude if not manually chosen)
  const savedClimateLocation = useMemo(
    () => safeReadStorage<{ locationName?: string; lat?: number } | null>(CLIMATE_PREFS_KEY, null),
    []
  );
  const [climateZone, setClimateZone] = useState<ClimateZoneId>(() => {
    const savedZone = safeReadStorage<ClimateZoneId | null>(CLIMATE_ZONE_KEY, null);
    if (savedZone) return savedZone;
    return inferClimateZoneFromLat(savedClimateLocation?.lat);
  });

  // 1. Planting calendar states
  const [selectedMonth, setSelectedMonth] = useState<number | 'all'>('all');
  const [cropGroup, setCropGroup] = useState<'all' | 'veg' | 'fruit' | 'forage'>('all');

  // 2. Irrigation estimator states
  const [areaM2, setAreaM2] = useState('1000');
  const [etcMm, setEtcMm] = useState(() => {
    const z = safeReadStorage<ClimateZoneId | null>(CLIMATE_ZONE_KEY, null) || inferClimateZoneFromLat(savedClimateLocation?.lat);
    return z === 'arid_gulf' ? '8.0' : z === 'cold_highlands' ? '4.0' : z === 'tropical' ? '5.0' : '5.5';
  });
  const [efficiencyPct, setEfficiencyPct] = useState('92');

  // 4. Livestock hub tab
  const [livestockTab, setLivestockTab] = useState<'poultry' | 'ruminants' | 'rabbits' | 'bees'>('poultry');

  // 5. Equipment category & maintenance checklist
  const [equipFilter, setEquipFilter] = useState<'all' | 'soil' | 'water' | 'livestock' | 'harvest'>('all');
  const [checkedEquipIds, setCheckedEquipIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(EQUIP_STORAGE_KEY, [])
  );

  // 6. Agri News & Quiz states
  const [newsQuizTab, setNewsQuizTab] = useState<'quiz' | 'news'>('quiz');
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number>(() =>
    safeReadStorage<number>(QUIZ_BEST_KEY, 0)
  );

  // 7. Plant Pathology states
  const [symptomFilter, setSymptomFilter] = useState<SymptomTag>('all');

  // 8. Agri Extension spray-drift safety audit states
  const [sprayWindKmh, setSprayWindKmh] = useState('8');
  const [sprayTempC, setSprayTempC] = useState('22');
  const [sprayRainSoon, setSprayRainSoon] = useState(false);
  const [sprayBeesForaging, setSprayBeesForaging] = useState(false);

  // Reset search when switching between hub topics
  useEffect(() => {
    setSearchQuery('');
  }, [topicId]);

  useEffect(() => {
    safeWriteStorage(EQUIP_STORAGE_KEY, checkedEquipIds);
  }, [checkedEquipIds]);

  const climateZones = useMemo(() => getClimateZoneOptions(lang), [lang]);
  const activeZoneMeta = useMemo(
    () => climateZones.find((z) => z.id === climateZone) || climateZones[0],
    [climateZones, climateZone]
  );

  const handleSelectZone = (zoneId: ClimateZoneId) => {
    setClimateZone(zoneId);
    safeWriteStorage(CLIMATE_ZONE_KEY, zoneId);
    const meta = climateZones.find((z) => z.id === zoneId);
    if (meta) {
      setEtcMm(meta.defaultEtcMm);
    }
  };

  const crops = useMemo(() => getLocalizedCropCalendarEntries(climateZone, lang), [climateZone, lang]);
  const irrigationMethods = useMemo(() => getModernIrrigationMethods(lang), [lang]);
  const fertilizerRecipes = useMemo(() => getNaturalFertilizerRecipes(lang), [lang]);
  const livestockSections = useMemo(() => getLivestockBeekeepingGuide(lang), [lang]);
  const equipmentCatalog = useMemo(() => getFarmEquipmentCatalog(lang), [lang]);
  const newsFeed = useMemo(() => getAgriNewsFeed(lang), [lang]);
  const quizQuestions = useMemo(() => getAgriQuizQuestions(lang), [lang]);
  const pathologyCases = useMemo(() => getPlantPathologyCases(lang), [lang]);
  const extensionProtocols = useMemo(() => getAgriExtensionProtocols(lang), [lang]);

  // Topic metadata header
  const headerMeta = useMemo(() => {
    switch (topicId) {
      case 'planting_calendar':
        return {
          title: pick(lang, 'مواعيد الزراعة وموسوعة المحاصيل', 'Planting Calendar & Crop Encyclopedia', 'Calendrier de Semis & Cultures'),
          subtitle: pick(lang, 'تحديد شهور الزراعة والحصاد للخضروات والفاكهة ومسافات الغرس والرفقة النباتية', 'Monthly sowing windows, harvest duration, spacing & companion planting'),
          icon: <Calendar className="size-5 text-emerald-700" />,
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        };
      case 'modern_irrigation':
        return {
          title: pick(lang, 'الري والزراعة الحديثة وتقدير التوفير المائي', 'Modern Irrigation & Smart Farming Systems', 'Irrigation Moderne & Agriculture de Précision'),
          subtitle: pick(lang, 'مقارنة طرق الري بالتنقيط، الجرة الفخارية، الزراعة المائية والأكوابونيك وحساب الحاجة اليومية', 'Compare drip, subsurface clay Olla, hydroponics & aquaponics with live water estimator'),
          icon: <Droplet className="size-5 text-sky-700" />,
          badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
        };
      case 'natural_fertilizers':
        return {
          title: pick(lang, 'موسوعة صناعة الأسمدة والمغذيات الطبيعية', 'Natural Fertilizers & Bio-Nutrients Lab', 'Engrais Naturels & Biostimulants'),
          subtitle: pick(lang, 'وصفات مضبوطة للكمبوست، الفيرمي، الأحماض الأمينية للسمك FAA، الكالسيوم WCA وEM1', 'Proven farm recipes for compost, vermicompost, fish amino acid FAA, WCA & EM1'),
          icon: <FlaskConical className="size-5 text-lime-700" />,
          badgeColor: 'bg-lime-100 text-lime-800 border-lime-200',
        };
      case 'livestock_beekeeping_hub':
        return {
          title: pick(lang, 'دليل الإنتاج الحيواني والدواجن والنحل', 'Livestock, Poultry & Beekeeping Guide Hub', 'Élevage, Aviculture & Apiculture'),
          subtitle: pick(lang, 'معايير الكثافة، الحرارة، الوقاية، الاحتياج المائي والربط المباشر مع حاسبات التطبيق', 'Stocking density, thermal zones, biosecurity & quick links to feed calculators'),
          icon: <HeartPulse className="size-5 text-amber-700" />,
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
        };
      case 'farm_equipment':
        return {
          title: pick(lang, 'المعدات والأدوات الزراعية وقائمة الصيانة', 'Farm Equipment Catalog & Maintenance Checklist', 'Équipements Agricoles & Maintenance'),
          subtitle: pick(lang, 'المواصفات والمعايرة الصحيحة لآلات الحراثة والرش والفلاتر والمضخات والمكابس مع حفظ الفحص', 'Specifications, calibration targets & saved pre-season maintenance checklist'),
          icon: <Wrench className="size-5 text-slate-700" />,
          badgeColor: 'bg-slate-200 text-slate-800 border-slate-300',
        };
      case 'agri_news_quiz':
        return {
          title: pick(lang, 'الأخبار والمستجدات والمسابقات الزراعية', 'Agri News, Practical Briefings & Quiz Contest', 'Actualités Agricoles & Concours Quiz'),
          subtitle: pick(lang, 'معلومات وتقنيات زراعية محدثة + مسابقة أسئلة تفاعلية فورية لقياس وتطوير معرفتك', 'Curated technical insights + interactive quiz competition with score tracking'),
          icon: <Trophy className="size-5 text-violet-700" />,
          badgeColor: 'bg-violet-100 text-violet-800 border-violet-200',
        };
      case 'plant_pathology':
        return {
          title: pick(lang, 'عيادة أمراض النباتات والآفات: التشخيص والوقاية والعلاج', 'Plant Pathology Clinic: Symptom Diagnosis & IPM Cure', 'Clinique des Plantes : Diagnostic & Traitements'),
          subtitle: pick(lang, 'شخّص المرض أو الآفة حسب الأعراض الظاهرة واحصل على التوصيات العلاجية والوقائية الآمنة', 'Identify fungal, pest & deficiency symptoms fast with biological cures and safe rules'),
          icon: <Bug className="size-5 text-rose-700" />,
          badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
        };
      case 'agri_extension':
      default:
        return {
          title: pick(lang, 'الإرشاد الفلاحي والتوجيه السريع للمزارعين والمهندسين', 'Agricultural Extension & Rapid Field Guidance Hub', 'Vulgarisation & Conseil Agronomique Rapide'),
          subtitle: pick(lang, 'بروتوكولات توجيه سريعة، فاحص أمان الرش، أخذ عينات التربة، واستجابة طوارئ الصقيع والحر', 'Fast workflows for farmers & agronomists: lab sampling, spray-drift checker & triage'),
          icon: <BookOpen className="size-5 text-teal-700" />,
          badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
        };
    }
  }, [topicId, lang]);

  // Filtered datasets
  const filteredCrops = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return crops.filter((c) => {
      if (cropGroup !== 'all' && c.group !== cropGroup) return false;
      if (selectedMonth !== 'all' && !c.plantMonths.includes(selectedMonth)) return false;
      if (!q) return true;
      return `${c.name} ${c.keyTip} ${c.companions}`.toLowerCase().includes(q);
    });
  }, [crops, cropGroup, selectedMonth, searchQuery]);

  const filteredFertilizers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return fertilizerRecipes;
    return fertilizerRecipes.filter((f) =>
      `${f.name} ${f.npkBadge} ${f.ingredients} ${f.processSteps}`.toLowerCase().includes(q)
    );
  }, [fertilizerRecipes, searchQuery]);

  const filteredEquipment = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return equipmentCatalog.filter((e) => {
      if (equipFilter !== 'all' && e.category !== equipFilter) return false;
      if (!q) return true;
      return `${e.name} ${e.specs} ${e.calibrationTip}`.toLowerCase().includes(q);
    });
  }, [equipmentCatalog, equipFilter, searchQuery]);

  const filteredPathology = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pathologyCases.filter((p) => {
      if (symptomFilter !== 'all' && p.symptomTag !== symptomFilter) return false;
      if (!q) return true;
      return `${p.diseaseName} ${p.cropTargets} ${p.visualSigns} ${p.organicBiologicalCure}`.toLowerCase().includes(q);
    });
  }, [pathologyCases, symptomFilter, searchQuery]);

  // Irrigation estimation math
  const irrigationCalc = useMemo(() => {
    const area = Math.max(1, parseFloat(areaM2) || 1000);
    const etc = Math.max(0.5, Math.min(20, parseFloat(etcMm) || 5.5));
    const eff = Math.max(30, Math.min(99, parseFloat(efficiencyPct) || 92)) / 100;
    const netLitersDay = area * etc; // 1 mm/m2 = 1 liter
    const grossLitersDay = netLitersDay / eff;
    const floodLitersDay = netLitersDay / 0.45; // surface flood avg ~45% efficiency
    const savedLitersDay = Math.max(0, floodLitersDay - grossLitersDay);
    const monthlyM3 = (grossLitersDay * 30) / 1000;
    return {
      grossLitersDay: Math.round(grossLitersDay),
      savedLitersDay: Math.round(savedLitersDay),
      monthlyM3: monthlyM3.toFixed(1),
    };
  }, [areaM2, etcMm, efficiencyPct]);

  // Spray safety check math
  const sprayVerdict = useMemo(() => {
    const wind = parseFloat(sprayWindKmh) || 0;
    const temp = parseFloat(sprayTempC) || 20;
    if (sprayRainSoon || sprayBeesForaging || wind > 15 || temp >= 32) {
      return {
        status: 'stop' as const,
        label: pick(lang, 'أوقف الرش فوراً — شروط غير آمنة', 'HOLD SPRAYING — Unsafe Conditions', 'STOP PULVÉRISATION — Conditions à Risque'),
        reason: sprayBeesForaging
          ? pick(lang, 'النحل ينشط الآن فوق الأزهار؛ أجّل الرش للغروب لحماية المناحل والتلقيح.', 'Active honeybees on blossoms: defer spray until dusk to protect pollinators.')
          : sprayRainSoon
          ? pick(lang, 'احتمال المطر يغسل المادة الفعالة ويلوث المياه الجوفية.', 'Imminent rain will wash active ingredient off foliage and waste budget.')
          : wind > 15
          ? pick(lang, 'سرعة الرياح (>15 كم/س) تسبب انجراف الرذاذ وضعف التغطية.', 'Wind >15 km/h causes severe spray drift and uneven leaf coverage.')
          : pick(lang, 'الحرارة المرتفعة (>=32°م) تبخر القطرات وتزيد خطر احتراق الأوراق.', 'High temperature (>=32°C) rapidly evaporates droplets and risks phytotoxicity burn.'),
      };
    }
    if (wind > 11 || temp >= 28) {
      return {
        status: 'caution' as const,
        label: pick(lang, 'رش بحذر (فوهات خشنة منخفضة الضغط)', 'CAUTION — Use Coarse Nozzles & Low Boom'),
        reason: pick(lang, 'الظروف مقبولة مؤقتاً لكن يُفضّل الرش في الصباح الباكر أو المساء مع خفض ضغط الرش.', 'Marginal temp/wind: prefer early dawn or sunset with drift-reducing nozzles.'),
      };
    }
    return {
      status: 'safe' as const,
      label: pick(lang, 'الظروف مثالية وآمنة للرش الورقي', 'SAFE — Optimal Foliar Spray Window'),
      reason: pick(lang, 'الرياح هادئة، الحرارة معتدلة، والنحل خارج فترة الطيران: امتصاص ورقي عالٍ وتبخر ضعيف.', 'Calm breeze, moderate temp, no wash-off or bee risk: ideal leaf absorption.'),
    };
  }, [sprayWindKmh, sprayTempC, sprayRainSoon, sprayBeesForaging, lang]);

  const toggleEquipCheck = (id: string) => {
    setCheckedEquipIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAnswerQuiz = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    const currentQ = quizQuestions[quizIndex];
    if (idx === currentQ.correctIndex) {
      const nextScore = score + 1;
      setScore(nextScore);
      setStreak((s) => s + 1);
      if (nextScore > bestScore) {
        setBestScore(nextScore);
        safeWriteStorage(QUIZ_BEST_KEY, nextScore);
      }
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 >= quizQuestions.length) {
      setQuizFinished(true);
      if (score > bestScore) {
        setBestScore(score);
        safeWriteStorage(QUIZ_BEST_KEY, score);
      }
    } else {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setScore(0);
    setStreak(0);
    setQuizFinished(false);
  };

  const symptomChips: { id: SymptomTag; label: string }[] = [
    { id: 'all', label: pick(lang, 'جميع الأعراض والآفات', 'All Symptoms') },
    { id: 'white_powder', label: pick(lang, 'مسحوق أبيض على الأوراق', 'White Powder') },
    { id: 'dark_spots', label: pick(lang, 'بقع داكنة / لفحة', 'Dark Spots / Blight') },
    { id: 'tunnels_borer', label: pick(lang, 'أنفاق وثقوب يرقات', 'Mines & Borers') },
    { id: 'sap_suckers', label: pick(lang, 'تجعد + مادة لزجة (منّ)', 'Curling / Sticky Sap') },
    { id: 'wilt_rot', label: pick(lang, 'ذبول أو تعقد الجذور', 'Wilt & Root Galls') },
    { id: 'yellow_chlorosis', label: pick(lang, 'اصفرار ونقص عناصر', 'Leaf Yellowing') },
  ];

  const activeLivestockSection = livestockSections.find((s) => s.id === livestockTab) || livestockSections[0];
  const currentQ = quizQuestions[quizIndex];

  return (
    <div className="space-y-4 w-full min-w-0">
      {/* Sticky / Top Workspace Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            id="btn-back-to-icons"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-extrabold text-slate-700 transition cursor-pointer shrink-0 min-h-[40px]"
          >
            <BackChevron className="size-3.5 text-emerald-600" />
            <Grid2x2 className="size-3.5 text-slate-500" />
            <span>{pick(lang, 'كل الأيقونات', 'All Icons', 'Toutes les icônes')}</span>
          </button>

          <button
            type="button"
            onClick={onOpenClimateAlerts}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 px-3 py-2 text-xs font-bold text-sky-800 transition cursor-pointer shrink-0 min-h-[40px]"
          >
            <CloudSun className="size-3.5" />
            <span>{pick(lang, 'تنبيهات المناخ', 'Climate Alerts')}</span>
          </button>
        </div>

        <div className="flex items-start gap-3">
          <div className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${headerMeta.badgeColor}`}>
            {headerMeta.icon}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
              {headerMeta.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
              {headerMeta.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* ============================================================
          GLOBAL REGION / CLIMATE ZONE SELECTOR FOR DATES & IRRIGATION
      ============================================================ */}
      {(topicId === 'planting_calendar' ||
        topicId === 'modern_irrigation' ||
        topicId === 'plant_pathology' ||
        topicId === 'agri_extension') && (
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/60 p-3.5 sm:p-4 shadow-sm space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Globe className="size-4 text-emerald-700 shrink-0" />
              <span className="text-xs sm:text-sm font-black text-slate-900">
                {pick(lang, 'نطاق البلد والمناخ (تتغير المواعيد وتبخر الري تلقائياً حسب منطقتك):', 'Country & Climate Zone (Auto-Adapts Planting Windows & ETc):')}
              </span>
            </div>
            {savedClimateLocation?.locationName && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 border border-sky-200 px-2 py-0.5 text-[11px] font-bold text-sky-800">
                <MapPin className="size-3" />
                <span>{savedClimateLocation.locationName}</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-1.5">
            {climateZones.map((z) => {
              const active = climateZone === z.id;
              return (
                <button
                  key={z.id}
                  type="button"
                  id={`btn-zone-${z.id}`}
                  onClick={() => handleSelectZone(z.id)}
                  className={`rounded-xl border p-2 text-start transition cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40'
                  }`}
                >
                  <div className="text-xs font-extrabold leading-tight">{z.label}</div>
                  <div className={`text-[10px] mt-0.5 line-clamp-2 leading-snug ${active ? 'text-emerald-100' : 'text-slate-500'}`}>
                    {z.countriesExample}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-white/90 border border-emerald-100 px-3 py-2 text-[11px] text-slate-700">
            <strong className="text-emerald-800">{pick(lang, 'توجيه المنطقة المختارة:', 'Regional Guidance:')}</strong> {activeZoneMeta.generalAdvisory}
          </div>
        </div>
      )}

      {/* ============================================================
          TOPIC 1: PLANTING CALENDAR & CROP ENCYCLOPEDIA
      ============================================================ */}
      {topicId === 'planting_calendar' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'veg', 'fruit', 'forage'] as const).map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setCropGroup(grp)}
                    className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                      cropGroup === grp
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {grp === 'all'
                      ? pick(lang, 'كل المحاصيل', 'All Crops')
                      : grp === 'veg'
                      ? pick(lang, 'الخضروات', 'Vegetables')
                      : grp === 'fruit'
                      ? pick(lang, 'الفاكهة والأشجار', 'Fruits & Orchards')
                      : pick(lang, 'الأعلاف الخضراء', 'Forages')}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="size-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={pick(lang, 'ابحث عن محصول...', 'Search crop...')}
                  className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:outline-none ps-9 pe-3 text-xs text-slate-900"
                />
              </div>
            </div>

            {/* Month Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                <span>{pick(lang, 'تصفية حسب شهر الزراعة أو الغرس:', 'Filter by Sowing / Planting Month:')}</span>
                <button
                  type="button"
                  onClick={() => setSelectedMonth(selectedMonth === currentMonth ? 'all' : currentMonth)}
                  className="text-emerald-700 hover:underline cursor-pointer"
                >
                  {pick(lang, `الشهر الحالي (${monthNames[currentMonth - 1]})`, `This Month (${monthNames[currentMonth - 1]})`)}
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedMonth('all')}
                  className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-bold border transition cursor-pointer ${
                    selectedMonth === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {pick(lang, 'كل السنة', 'All Year')}
                </button>
                {monthNames.map((label, idx) => {
                  const mNum = idx + 1;
                  const active = selectedMonth === mNum;
                  return (
                    <button
                      key={mNum}
                      type="button"
                      onClick={() => setSelectedMonth(active ? 'all' : mNum)}
                      className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-bold border transition cursor-pointer ${
                        active
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : mNum === currentMonth
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredCrops.map((crop) => (
              <div key={crop.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="text-sm font-black text-slate-900">{crop.name}</h3>
                      {crop.zoneSuitability && (
                        <span
                          className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                            crop.zoneSuitability === 'optimal'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              : crop.zoneSuitability === 'protected_or_cultivar'
                              ? 'bg-amber-50 border-amber-200 text-amber-800'
                              : 'bg-rose-50 border-rose-200 text-rose-800'
                          }`}
                        >
                          {crop.zoneSuitability === 'optimal'
                            ? pick(lang, 'ملائم ومثالي لمنطقتك', 'Optimal for Selected Zone')
                            : crop.zoneSuitability === 'protected_or_cultivar'
                            ? pick(lang, 'يتطلب صنفاً خاصاً أو دفيئة', 'Needs Specific Cultivar / Shelter')
                            : pick(lang, 'محدود مناخياً بالهواء الطلق', 'Climatically Limited Outdoors')}
                        </span>
                      )}
                    </div>
                    <span className="rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-bold text-emerald-800 shrink-0">
                      pH {crop.soilPh}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[11px]">
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
                      <div className="text-slate-400 font-semibold">{pick(lang, 'المسافة', 'Spacing')}</div>
                      <div className="font-bold text-slate-800 mt-0.5">{crop.spacingCm}</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
                      <div className="text-slate-400 font-semibold">{pick(lang, 'حتى الحصاد', 'Maturity')}</div>
                      <div className="font-bold text-slate-800 mt-0.5">{crop.daysToHarvest}</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
                      <div className="text-slate-400 font-semibold">{pick(lang, 'الحرارة المثلى', 'Opt. Temp')}</div>
                      <div className="font-bold text-slate-800 mt-0.5">{crop.tempRange}</div>
                    </div>
                  </div>

                  <div className="text-xs space-y-1">
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="font-bold text-emerald-700">{pick(lang, 'شهور الزراعة:', 'Planting:')}</span>
                      {crop.plantMonths.map((m) => (
                        <span key={m} className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                          {monthNames[m - 1]}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="font-bold text-amber-700">{pick(lang, 'شهور الجني:', 'Harvest:')}</span>
                      {crop.harvestMonths.map((m) => (
                        <span key={m} className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">
                          {monthNames[m - 1]}
                        </span>
                      ))}
                    </div>
                  </div>

                  {crop.zoneNote && (
                    <div className="rounded-xl bg-sky-50/80 border border-sky-100 p-2 text-[11px] text-sky-950 leading-relaxed">
                      <strong className="text-sky-800">{pick(lang, 'ملاحظة المناخ المحلي:', 'Regional Note:')}</strong> {crop.zoneNote}
                    </div>
                  )}

                  <p className="text-[11px] text-slate-600">
                    <strong className="text-slate-800">{pick(lang, 'الزراعة المرافقة:', 'Companions:')}</strong> {crop.companions}
                  </p>
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-2.5 text-xs text-slate-700 leading-relaxed">
                    <strong className="text-emerald-800">{pick(lang, 'توصية عملية:', 'Key Tip:')}</strong> {crop.keyTip}
                  </div>
                </div>

                {crop.linkedModuleId && (
                  <button
                    type="button"
                    onClick={() => onSelectModule(crop.linkedModuleId!)}
                    className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-bold text-emerald-800 transition cursor-pointer"
                  >
                    <ExternalLink className="size-3.5" />
                    <span>{pick(lang, 'افتح الحاسبة المتخصصة لهذا المحصول', 'Open Dedicated Calculator')}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================
          TOPIC 2: MODERN IRRIGATION & SMART FARMING
      ============================================================ */}
      {topicId === 'modern_irrigation' && (
        <div className="space-y-4">
          {/* Interactive Quick Water Estimator */}
          <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <Droplet className="size-4 text-sky-600" />
              <h3 className="text-sm font-black text-slate-900">
                {pick(lang, 'مقدّر الاحتياج المائي والتوفير الفوري مقارنة بالغمر', 'Instant Water Requirement & Savings Estimator')}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  {pick(lang, 'المساحة المروية (م²)', 'Irrigated Area (m²)')}
                </label>
                <input
                  type="number"
                  min={10}
                  value={areaM2}
                  onChange={(e) => setAreaM2(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-900"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  {pick(lang, 'الاحتياج اليومي ETc (مم/يوم)', 'Daily Crop ETc (mm/day)')}
                </label>
                <input
                  type="number"
                  step="0.5"
                  min={1}
                  max={15}
                  value={etcMm}
                  onChange={(e) => setEtcMm(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-900"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  {pick(lang, 'كفاءة نظام الري (%)', 'System Efficiency (%)')}
                </label>
                <select
                  value={efficiencyPct}
                  onChange={(e) => setEfficiencyPct(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-900"
                >
                  <option value="96">{pick(lang, '96% — ري فخاري جوفي / Olla', '96% — Clay Olla / SDI')}</option>
                  <option value="92">{pick(lang, '92% — تنقيط حديث', '92% — Precision Drip')}</option>
                  <option value="95">{pick(lang, '95% — زراعة مائية / أكوابونيك', '95% — Hydroponics / Aquaponics')}</option>
                  <option value="84">{pick(lang, '84% — رش موضعي / محوري', '84% — Micro-Sprinkler')}</option>
                  <option value="45">{pick(lang, '45% — سقي بالغمر التقليدي', '45% — Flood Irrigation')}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="rounded-xl bg-white border border-sky-200 p-2.5 text-center">
                <div className="text-[11px] text-slate-500 font-semibold">{pick(lang, 'الاحتياج اليومي', 'Daily Volume')}</div>
                <div className="text-sm sm:text-base font-black text-sky-700 tabular-nums mt-0.5">
                  {irrigationCalc.grossLitersDay.toLocaleString()} {pick(lang, 'لتر', 'L')}
                </div>
              </div>
              <div className="rounded-xl bg-white border border-emerald-200 p-2.5 text-center">
                <div className="text-[11px] text-slate-500 font-semibold">{pick(lang, 'الوفر عن الغمر', 'Saved vs Flood')}</div>
                <div className="text-sm sm:text-base font-black text-emerald-700 tabular-nums mt-0.5">
                  {irrigationCalc.savedLitersDay.toLocaleString()} {pick(lang, 'لتر/يوم', 'L/d')}
                </div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-2.5 text-center">
                <div className="text-[11px] text-slate-500 font-semibold">{pick(lang, 'الاستهلاك الشهري', 'Monthly (30d)')}</div>
                <div className="text-sm sm:text-base font-black text-slate-800 tabular-nums mt-0.5">
                  {irrigationCalc.monthlyM3} m³
                </div>
              </div>
            </div>
          </div>

          {/* Methods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {irrigationMethods.map((m) => (
              <div key={m.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-black text-slate-900">{m.name}</h3>
                    <span className="rounded-lg bg-sky-50 border border-sky-200 px-2 py-0.5 text-[11px] font-bold text-sky-800 shrink-0">
                      {m.pressureBar}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-2">
                      <span className="text-slate-500">{pick(lang, 'الكفاءة الحقلية:', 'Efficiency:')} </span>
                      <strong className="text-emerald-800">{m.efficiencyPct}%</strong>
                    </div>
                    <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-2">
                      <span className="text-slate-500">{pick(lang, 'توفير ماء:', 'Water Saved:')} </span>
                      <strong className="text-sky-800">{m.waterSavedVsFloodPct}%</strong>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{m.summary}</p>
                  <p className="text-[11px] text-slate-500">
                    <strong className="text-slate-800">{pick(lang, 'الأنسب لـ:', 'Ideal for:')}</strong> {m.idealCrops}
                  </p>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-700">
                    <strong className="text-slate-900">{pick(lang, 'قاعدة التشغيل:', 'Key Rule:')}</strong> {m.keyRule}
                  </div>
                </div>

                {m.linkedModuleId && (
                  <button
                    type="button"
                    onClick={() => onSelectModule(m.linkedModuleId!)}
                    className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-xs font-bold text-sky-800 transition cursor-pointer"
                  >
                    <ExternalLink className="size-3.5" />
                    <span>{pick(lang, 'فتح الحاسبة الهندسية / الزراعية', 'Open System Calculator')}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================
          TOPIC 3: NATURAL FERTILIZERS & BIO-NUTRIENTS
      ============================================================ */}
      {topicId === 'natural_fertilizers' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="relative">
              <Search className="size-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pick(lang, 'ابحث في وصفات الأسمدة (كمبوست، فيرمي، كالسيوم، سمك، EM1...)', 'Search natural fertilizer recipe (compost, FAA, WCA, EM1...)')}
                className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:outline-none ps-9 pe-3 text-xs text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredFertilizers.map((recipe) => (
              <div key={recipe.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between space-y-3">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-black text-slate-900">{recipe.name}</h3>
                    <span className="rounded-lg bg-lime-100 border border-lime-300 px-2 py-0.5 text-[11px] font-bold text-lime-900 shrink-0">
                      {recipe.npkBadge}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
                      <span className="text-slate-400">{pick(lang, 'مدة التجهيز:', 'Prep Time:')} </span>
                      <strong className="text-slate-800">{recipe.prepTime}</strong>
                    </div>
                    <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-2">
                      <span className="text-emerald-700 font-bold">{recipe.doseRule}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">{pick(lang, 'المكونات:', 'Ingredients:')}</strong> {recipe.ingredients}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">{pick(lang, 'طريقة التحضير:', 'Process:')}</strong> {recipe.processSteps}
                  </p>
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-[11px] text-amber-900 flex items-start gap-1.5">
                    <AlertTriangle className="size-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{recipe.safetyCaution}</span>
                  </div>
                </div>

                {recipe.linkedModuleId && (
                  <button
                    type="button"
                    onClick={() => onSelectModule(recipe.linkedModuleId!)}
                    className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-lime-300 bg-lime-50 hover:bg-lime-100 text-xs font-bold text-lime-900 transition cursor-pointer"
                  >
                    <ExternalLink className="size-3.5" />
                    <span>{pick(lang, 'حاسبة الدفعة والكميات لهذا السماد', 'Open Batch Calculator')}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================
          TOPIC 4: LIVESTOCK, POULTRY & BEEKEEPING HUB
      ============================================================ */}
      {topicId === 'livestock_beekeeping_hub' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
            {livestockSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setLivestockTab(sec.id)}
                className={`min-h-[40px] flex-1 min-w-[120px] rounded-xl px-3 py-2 text-xs font-extrabold transition cursor-pointer ${
                  livestockTab === sec.id
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {sec.id === 'poultry'
                  ? pick(lang, 'الدواجن والتفقيس', 'Poultry & Hatchery')
                  : sec.id === 'ruminants'
                  ? pick(lang, 'المواشي والمجترات', 'Cattle, Sheep & Camels')
                  : sec.id === 'rabbits'
                  ? pick(lang, 'الأرانب', 'Rabbits')
                  : pick(lang, 'النحل والرزنامة', 'Bees & Almanac')}
              </button>
            ))}
          </div>

          {activeLivestockSection && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
              <h3 className="text-base font-black text-slate-900">{activeLivestockSection.title}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeLivestockSection.keyBenchmarks.map((b, i) => (
                  <div key={i} className="rounded-xl border border-amber-100 bg-amber-50/50 p-3">
                    <div className="text-[11px] font-bold text-amber-800">{b.label}</div>
                    <div className="text-xs sm:text-sm font-black text-slate-900 mt-1">{b.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                  <ShieldAlert className="size-4 text-rose-600" />
                  <span>{pick(lang, 'نقاط الإدارة الحرجة والأمن الحيوي:', 'Critical Husbandry & Biosecurity Rules:')}</span>
                </h4>
                <ul className="space-y-1.5">
                  {activeLivestockSection.criticalAlerts.map((alert, i) => (
                    <li key={i} className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 text-xs text-slate-700 flex items-start gap-2">
                      <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{alert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="text-xs font-bold text-slate-500">
                  {pick(lang, 'افتح الحاسبة العلمية أو الرزنامة مباشرة:', 'Launch Live Feed Calculator or Almanac:')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeLivestockSection.calculatorLinks.map((lnk) => (
                    <button
                      key={lnk.speciesId}
                      type="button"
                      onClick={() => onSelectModule(lnk.speciesId)}
                      className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800 transition cursor-pointer"
                    >
                      <ExternalLink className="size-3.5" />
                      <span>{lnk.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          TOPIC 5: FARM EQUIPMENT & MAINTENANCE CHECKLIST
      ============================================================ */}
      {topicId === 'farm_equipment' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'soil', 'water', 'livestock', 'harvest'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setEquipFilter(cat)}
                    className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                      equipFilter === cat
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat === 'all'
                      ? pick(lang, 'الكل', 'All')
                      : cat === 'soil'
                      ? pick(lang, 'حراثة ورش', 'Tillage & Spray')
                      : cat === 'water'
                      ? pick(lang, 'فلاتر ومضخات', 'Filters & Pumps')
                      : cat === 'livestock'
                      ? pick(lang, 'أعلاف وفقاسات', 'Mills & Incubators')
                      : pick(lang, 'مجففات ومناحل', 'Dryers & Apiary')}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                <span>
                  {pick(lang, 'جاهزية الصيانة:', 'Checked:')} {checkedEquipIds.length}/{equipmentCatalog.length}
                </span>
                {checkedEquipIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setCheckedEquipIds([]);
                      onToast(pick(lang, 'تم تصفير قائمة صيانة المعدات', 'Equipment checklist reset'), 'info');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    <RotateCcw className="size-3" />
                    <span>{pick(lang, 'إعادة', 'Reset')}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="relative">
              <Search className="size-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pick(lang, 'ابحث عن معدة (محراث، مرش، فنتوري، مكبس أعلاف، فراز...)', 'Search equipment (subsoiler, sprayer, venturi, pellet mill...)')}
                className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:outline-none ps-9 pe-3 text-xs text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredEquipment.map((eq) => {
              const isDone = checkedEquipIds.includes(eq.id);
              return (
                <div key={eq.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <h3 className="text-sm font-black text-slate-900">{eq.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{eq.specs}</p>
                    <div className="rounded-xl bg-sky-50 border border-sky-100 p-2.5 text-xs text-sky-900">
                      <strong>{pick(lang, 'المعايرة:', 'Calibration:')}</strong> {eq.calibrationTip}
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleEquipCheck(eq.id)}
                      className={`w-full min-h-[40px] rounded-xl border px-3 py-2 text-start text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {isDone ? <CheckSquare className="size-4 text-emerald-600 shrink-0" /> : <Square className="size-4 text-slate-400 shrink-0" />}
                      <span className="flex-1">{eq.maintenanceTask}</span>
                    </button>

                    {eq.linkedModuleId && (
                      <button
                        type="button"
                        onClick={() => onSelectModule(eq.linkedModuleId!)}
                        className="w-full min-h-[36px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition cursor-pointer"
                      >
                        <ExternalLink className="size-3.5 text-emerald-600" />
                        <span>{pick(lang, 'افتح وحدة الحساب المرتبطة', 'Open Related Calculator')}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================
          TOPIC 6: AGRI NEWS & INTERACTIVE QUIZ CONTEST
      ============================================================ */}
      {topicId === 'agri_news_quiz' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
            <div className="flex gap-1.5 flex-1">
              <button
                type="button"
                onClick={() => setNewsQuizTab('quiz')}
                className={`min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition cursor-pointer ${
                  newsQuizTab === 'quiz'
                    ? 'bg-violet-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Trophy className="size-3.5" />
                <span>{pick(lang, 'المسابقة والأسئلة التفاعلية', 'Interactive Agri Quiz')}</span>
              </button>
              <button
                type="button"
                onClick={() => setNewsQuizTab('news')}
                className={`min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition cursor-pointer ${
                  newsQuizTab === 'news'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Newspaper className="size-3.5" />
                <span>{pick(lang, 'أخبار ومعلومات زراعية', 'Agri News & Briefings')}</span>
              </button>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
              <Award className="size-3.5 text-amber-600" />
              <span>{pick(lang, 'أعلى نتيجة:', 'Best:')} {bestScore}/{quizQuestions.length}</span>
            </div>
          </div>

          {newsQuizTab === 'quiz' ? (
            quizFinished ? (
              <div className="rounded-2xl border border-violet-200 bg-white p-6 text-center shadow-sm space-y-4">
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                  <Trophy className="size-8" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    {pick(lang, 'انتهت جولة المسابقة الزراعية!', 'Quiz Round Complete!')}
                  </h3>
                  <p className="text-sm font-bold text-violet-700 mt-1">
                    {pick(lang, 'نتيجتك:', 'Your Score:')} {score} / {quizQuestions.length} ({Math.round((score / quizQuestions.length) * 100)}%)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="min-h-[42px] inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 px-5 py-2.5 text-xs font-extrabold text-white cursor-pointer"
                >
                  <RotateCcw className="size-4" />
                  <span>{pick(lang, 'ابدأ تحدياً جديداً', 'Start New Challenge')}</span>
                </button>
              </div>
            ) : currentQ ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-lg bg-violet-50 border border-violet-200 px-2.5 py-1 font-bold text-violet-800">
                    {currentQ.category}
                  </span>
                  <div className="flex items-center gap-3 font-bold text-slate-600 tabular-nums">
                    <span>{pick(lang, 'السؤال', 'Q')} {quizIndex + 1}/{quizQuestions.length}</span>
                    <span className="text-emerald-700">{pick(lang, 'النقاط:', 'Score:')} {score}</span>
                    {streak > 1 && (
                      <span className="text-amber-600 flex items-center gap-0.5">
                        <Sparkles className="size-3.5" /> {streak}×
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-black text-slate-900 leading-relaxed">
                  {currentQ.question}
                </h3>

                <div className="space-y-2">
                  {currentQ.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctIndex;
                    const showResult = selectedOption !== null;
                    let cls = 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800';
                    if (showResult && isCorrect) {
                      cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                    } else if (showResult && isPicked && !isCorrect) {
                      cls = 'border-rose-500 bg-rose-50 text-rose-900';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={showResult}
                        onClick={() => handleAnswerQuiz(idx)}
                        className={`w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-start text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition ${showResult ? 'cursor-default' : 'cursor-pointer'} ${cls}`}
                      >
                        <span>{opt}</span>
                        {showResult && isCorrect && <Check className="size-4 text-emerald-600 shrink-0" />}
                        {showResult && isPicked && !isCorrect && <XCircle className="size-4 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="space-y-3 pt-1">
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">{pick(lang, 'التفسير العلمي:', 'Scientific Explanation:')}</strong> {currentQ.explanation}
                    </div>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="w-full min-h-[42px] rounded-xl bg-violet-600 hover:bg-violet-700 text-xs font-extrabold text-white transition cursor-pointer"
                    >
                      {quizIndex + 1 >= quizQuestions.length
                        ? pick(lang, 'عرض النتيجة النهائية', 'View Final Score')
                        : pick(lang, 'السؤال التالي', 'Next Question')}
                    </button>
                  </div>
                )}
              </div>
            ) : null
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {newsFeed.map((item) => (
                <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="inline-block rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                      {item.tag}
                    </span>
                    <h3 className="text-sm font-black text-slate-900 leading-snug">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="rounded-xl bg-sky-50 border border-sky-100 p-2.5 text-xs text-sky-900">
                    <strong>{pick(lang, 'تطبيق ميداني:', 'Field Action:')}</strong> {item.actionTip}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          TOPIC 7: PLANT PATHOLOGY, PEST DIAGNOSTIC CLINIC & IPM
      ============================================================ */}
      {topicId === 'plant_pathology' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm space-y-3">
            <div className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Stethoscope className="size-4 text-rose-600" />
              <span>{pick(lang, 'اختر العرض الظاهر على النبات لتسريع التشخيص:', 'Select Observed Plant Symptom to Diagnose:')}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {symptomChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setSymptomFilter(chip.id)}
                  className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                    symptomFilter === chip.id
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="size-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pick(lang, 'ابحث بالمرض أو المحصول (بياض، توتا أبسولوتا، نيماتودا، سوسة، طماطم...)', 'Search disease, pest or crop (mildew, Tuta, blight, nematode...)')}
                className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-rose-500 focus:outline-none ps-9 pe-3 text-xs text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredPathology.map((c) => (
              <div key={c.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900">{c.diseaseName}</h3>
                  <span className="rounded-lg bg-rose-50 border border-rose-200 px-2 py-0.5 text-[11px] font-bold text-rose-800 shrink-0">
                    {c.agentType}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-slate-500">
                  <strong className="text-slate-700">{pick(lang, 'المحاصيل المستهدفة:', 'Crops:')}</strong> {c.cropTargets}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">{pick(lang, 'أعراض التشخيص:', 'Diagnostic Signs:')}</strong> {c.visualSigns}
                </p>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-xs text-emerald-950 leading-relaxed">
                  <strong className="text-emerald-800">{pick(lang, 'العلاج الحيوي والعضوي الموصى به:', 'Bio & Organic Cure:')}</strong> {c.organicBiologicalCure}
                </div>
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-xs text-amber-950 leading-relaxed">
                  <strong className="text-amber-800">{pick(lang, 'تنبيه التدخل الآمن:', 'Safe Intervention Rule:')}</strong> {c.safeControlAction}
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">{pick(lang, 'الوقاية قبل الإصابة:', 'Prevention:')}</strong> {c.preventionRule}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================
          TOPIC 8: AGRICULTURAL EXTENSION & RAPID FIELD GUIDANCE
      ============================================================ */}
      {topicId === 'agri_extension' && (
        <div className="space-y-4">
          {/* Interactive Spray-Weather & Drift Safety Audit */}
          <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-slate-50 p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <Wind className="size-4 text-teal-700" />
              <h3 className="text-sm font-black text-slate-900">
                {pick(lang, 'أداة التوجيه الفوري: فحص جاهزية الطقس قبل الرش الحقلي', 'Rapid Extension Checker: Pre-Spray Weather & Drift Audit')}
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  {pick(lang, 'سرعة الرياح (كم/س)', 'Wind Speed (km/h)')}
                </label>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={sprayWindKmh}
                  onChange={(e) => setSprayWindKmh(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-900"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  {pick(lang, 'الحرارة (°م)', 'Air Temp (°C)')}
                </label>
                <input
                  type="number"
                  min={-5}
                  max={50}
                  value={sprayTempC}
                  onChange={(e) => setSprayTempC(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-900"
                />
              </div>
              <button
                type="button"
                onClick={() => setSprayRainSoon((v) => !v)}
                className={`min-h-[40px] mt-auto rounded-xl border px-3 py-2 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  sprayRainSoon ? 'bg-rose-50 border-rose-300 text-rose-800' : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <span>{sprayRainSoon ? '🌧️ ' : '☀️ '}{pick(lang, 'أمطار قريبة؟', 'Rain <4h?')}</span>
              </button>
              <button
                type="button"
                onClick={() => setSprayBeesForaging((v) => !v)}
                className={`min-h-[40px] mt-auto rounded-xl border px-3 py-2 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  sprayBeesForaging ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <span>{sprayBeesForaging ? '🐝 ' : '🌸 '}{pick(lang, 'نحل يسرح؟', 'Bees Active?')}</span>
              </button>
            </div>

            <div
              className={`rounded-xl border p-3 text-xs ${
                sprayVerdict.status === 'safe'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : sprayVerdict.status === 'caution'
                  ? 'bg-amber-50 border-amber-300 text-amber-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <div className="font-black text-sm">{sprayVerdict.label}</div>
              <div className="mt-1">{sprayVerdict.reason}</div>
            </div>
          </div>

          {/* Extension Protocols */}
          <div className="space-y-3">
            {extensionProtocols.map((prot) => (
              <div key={prot.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900">{prot.title}</h3>
                  <span className="rounded-lg bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[11px] font-bold text-teal-800">
                    {prot.audience} · {prot.timing}
                  </span>
                </div>
                <ol className="space-y-1.5">
                  {prot.steps.map((st, idx) => (
                    <li key={idx} className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 text-xs text-slate-700">
                      {st}
                    </li>
                  ))}
                </ol>
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-xs text-amber-950 flex items-start gap-1.5">
                  <AlertTriangle className="size-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{prot.criticalWarning}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Cross-Hub Jump */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5">
            <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
              <Compass className="size-4 text-emerald-600" />
              <span>{pick(lang, 'وصول سريع لأدوات التشخيص والتوجيه:', 'Quick Launch Extension Tools:')}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onSelectModule('plant_pathology')}
                className="min-h-[38px] rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 text-xs font-bold text-rose-800 cursor-pointer"
              >
                <Sprout className="size-3.5 inline me-1" />
                {pick(lang, 'عيادة أمراض النباتات', 'Plant Pathology Clinic')}
              </button>
              <button
                type="button"
                onClick={() => onSelectModule('planting_calendar')}
                className="min-h-[38px] rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800 cursor-pointer"
              >
                <Leaf className="size-3.5 inline me-1" />
                {pick(lang, 'مواعيد الزراعة والمحاصيل', 'Planting Calendar')}
              </button>
              <button
                type="button"
                onClick={onOpenClimateAlerts}
                className="min-h-[38px] rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 text-xs font-bold text-sky-800 cursor-pointer"
              >
                <CloudSun className="size-3.5 inline me-1" />
                {pick(lang, 'تنبيهات المناخ حسب النشاط', 'Climate Alerts')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
