import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Sprout,
  Building2,
  Scissors,
  Layers,
  Droplets,
  ShieldAlert,
  Calculator,
  BookOpen,
  Search,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { Language } from '../types';
import {
  NurseryTabId,
  PropagationMethodId,
  NURSERY_ZONES,
  PROPAGATION_METHODS,
  PROPAGATION_SPECIES_TABLE,
  SUBSTRATE_RECIPES,
  SUBSTRATE_CONTAINERS,
  SUBSTRATE_COMPONENTS_GUIDE,
  FERTIGATION_STAGES,
  NURSERY_PROTECTION_ISSUES,
  NURSERY_SANITATION_CHECKLIST,
  nt,
  nPick,
} from '../data/nurseryData';

interface NurseryWorkspaceProps {
  lang: Language;
  currency: string;
  onBack: () => void;
  onOpenCourse?: () => void;
  onToast?: (msg: string) => void;
}

const SANITATION_STORAGE_KEY = 'agri_nursery_sanitation_v1';

export const NurseryWorkspace: React.FC<NurseryWorkspaceProps> = ({
  lang,
  currency,
  onBack,
  onOpenCourse,
  onToast,
}) => {
  const isAr = lang === 'ar';
  const BackChevron = isAr ? ArrowRight : ArrowLeft;
  const currLabel = currency || 'DZD';

  const [activeTab, setActiveTab] = useState<NurseryTabId>('setup');

  // 1. Setup Capacity Calculator State
  const [totalAreaM2, setTotalAreaM2] = useState<number>(200);
  const [benchUtilizationPct, setBenchUtilizationPct] = useState<number>(68);

  // 2. Propagation Filter State
  const [selectedMethod, setSelectedMethod] = useState<PropagationMethodId>('cuttings');
  const [propQuery, setPropQuery] = useState('');

  // 3. Substrate Calculator State
  const [recipeId, setRecipeId] = useState<string>('seedling_plug');
  const [containerId, setContainerId] = useState<string>('tray_128');
  const [containerCount, setContainerCount] = useState<number>(50);
  const [wastePct, setWastePct] = useState<number>(8);

  // 4. Fertigation Calculator State
  const [selectedStageId, setSelectedStageId] = useState<string>('vegetative_growth');
  const [tankLiters, setTankLiters] = useState<number>(500);

  // 5. Protection Filter & Sanitation Checklist State
  const [protectionFilter, setProtectionFilter] = useState<'all' | 'disease' | 'pest'>('all');
  const [protectionQuery, setProtectionQuery] = useState('');
  const [sanitationChecked, setSanitationChecked] = useState<Record<number, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.localStorage.getItem(SANITATION_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(SANITATION_STORAGE_KEY, JSON.stringify(sanitationChecked));
    } catch {
      // Ignore quota errors
    }
  }, [sanitationChecked]);

  // 6. Economics Calculator State
  const [econPreset, setEconPreset] = useState<'veg_plugs' | 'fruit_saplings'>('veg_plugs');
  const [batchUnits, setBatchUnits] = useState<number>(10000);
  const [seedUnitCost, setSeedUnitCost] = useState<number>(4);
  const [mediaAndPotUnitCost, setMediaAndPotUnitCost] = useState<number>(3);
  const [waterFertEnergyTotal, setWaterFertEnergyTotal] = useState<number>(12000);
  const [laborTotal, setLaborTotal] = useState<number>(25000);
  const [fixedOverheadTotal, setFixedOverheadTotal] = useState<number>(15000);
  const [lossRatePct, setLossRatePct] = useState<number>(6);
  const [sellingPricePerUnit, setSellingPricePerUnit] = useState<number>(18);

  const applyEconPreset = (preset: 'veg_plugs' | 'fruit_saplings') => {
    setEconPreset(preset);
    if (preset === 'veg_plugs') {
      setBatchUnits(10000);
      setSeedUnitCost(4);
      setMediaAndPotUnitCost(3);
      setWaterFertEnergyTotal(12000);
      setLaborTotal(25000);
      setFixedOverheadTotal(15000);
      setLossRatePct(6);
      setSellingPricePerUnit(18);
    } else {
      setBatchUnits(2000);
      setSeedUnitCost(80);
      setMediaAndPotUnitCost(65);
      setWaterFertEnergyTotal(35000);
      setLaborTotal(90000);
      setFixedOverheadTotal(60000);
      setLossRatePct(12);
      setSellingPricePerUnit(450);
    }
    onToast?.(
      preset === 'veg_plugs'
        ? nPick(lang, 'تم تحميل نموذج شتلات الخضروات (صواني).', 'Loaded vegetable plug preset.')
        : nPick(lang, 'تم تحميل نموذج شتلات الأشجار المطعمة (أكياس).', 'Loaded grafted sapling preset.')
    );
  };

  // Calculations
  const setupMetrics = useMemo(() => {
    const area = Math.max(20, Number(totalAreaM2) || 20);
    const util = Math.min(85, Math.max(40, Number(benchUtilizationPct) || 68)) / 100;
    const usableBenchM2 = area * util;
    const aisleM2 = area - usableBenchM2;
    // Standard 128-cell tray footprint ~0.165 m2 (54 x 30 cm approx)
    const maxTrays128 = Math.floor(usableBenchM2 / 0.165);
    // Standard 3L bag footprint ~0.04 m2 (~25 bags/m2 with airflow spacing)
    const maxBags3L = Math.floor(usableBenchM2 * 25);
    const stickyCards = Math.max(2, Math.ceil((area / 100) * 2));
    // Side walls + roof mesh approx 1.45 x floor area
    const meshAreaM2 = Math.ceil(area * 1.45);
    return { area, usableBenchM2, aisleM2, maxTrays128, maxBags3L, stickyCards, meshAreaM2 };
  }, [totalAreaM2, benchUtilizationPct]);

  const activeRecipe = useMemo(
    () => SUBSTRATE_RECIPES.find((r) => r.id === recipeId) || SUBSTRATE_RECIPES[0],
    [recipeId]
  );

  const activeContainer = useMemo(
    () => SUBSTRATE_CONTAINERS.find((c) => c.id === containerId) || SUBSTRATE_CONTAINERS[1],
    [containerId]
  );

  const substrateResults = useMemo(() => {
    const count = Math.max(1, Number(containerCount) || 1);
    const waste = 1 + Math.max(0, Math.min(30, Number(wastePct) || 0)) / 100;
    const baseLiters = count * activeContainer.litersPerUnit;
    const totalLiters = baseLiters * waste;
    return {
      totalLiters,
      peatL: (totalLiters * activeRecipe.peatPct) / 100,
      cocoL: (totalLiters * activeRecipe.cocoPct) / 100,
      perliteL: (totalLiters * activeRecipe.perlitePct) / 100,
      vermiculiteL: (totalLiters * activeRecipe.vermiculitePct) / 100,
      sandL: (totalLiters * activeRecipe.sandPct) / 100,
      compostL: (totalLiters * activeRecipe.compostPct) / 100,
      limeG: (totalLiters / 100) * activeRecipe.limeGramsPer100L,
      starterG: (totalLiters / 100) * activeRecipe.starterNpkGramsPer100L,
    };
  }, [activeRecipe, activeContainer, containerCount, wastePct]);

  const activeStage = useMemo(
    () => FERTIGATION_STAGES.find((s) => s.id === selectedStageId) || FERTIGATION_STAGES[2],
    [selectedStageId]
  );

  const fertigationTank = useMemo(() => {
    const vol = Math.max(10, Number(tankLiters) || 10);
    return {
      vol,
      npkGrams: (vol / 100) * activeStage.doseGramsPer100L,
      calciumGrams: (vol / 100) * activeStage.calciumNitrateGramsPer100L,
    };
  }, [activeStage, tankLiters]);

  const filteredSpecies = useMemo(() => {
    const q = propQuery.trim().toLowerCase();
    return PROPAGATION_SPECIES_TABLE.filter((sp) => {
      if (!sp.methods.includes(selectedMethod)) return false;
      if (!q) return true;
      return `${sp.name.ar} ${sp.name.en} ${sp.name.fr} ${sp.rootstockOrMedia.ar} ${sp.rootstockOrMedia.en}`
        .toLowerCase()
        .includes(q);
    });
  }, [selectedMethod, propQuery]);

  const filteredIssues = useMemo(() => {
    const q = protectionQuery.trim().toLowerCase();
    return NURSERY_PROTECTION_ISSUES.filter((item) => {
      if (protectionFilter !== 'all' && item.category !== protectionFilter) return false;
      if (!q) return true;
      return `${item.name.ar} ${item.name.en} ${item.symptoms.ar} ${item.symptoms.en}`
        .toLowerCase()
        .includes(q);
    });
  }, [protectionFilter, protectionQuery]);

  const economics = useMemo(() => {
    const sown = Math.max(1, Number(batchUnits) || 1);
    const loss = Math.min(80, Math.max(0, Number(lossRatePct) || 0));
    const salableUnits = Math.max(1, Math.round(sown * (1 - loss / 100)));
    const directSeeds = sown * Math.max(0, Number(seedUnitCost) || 0);
    const directMediaPot = sown * Math.max(0, Number(mediaAndPotUnitCost) || 0);
    const ops = Math.max(0, Number(waterFertEnergyTotal) || 0);
    const labor = Math.max(0, Number(laborTotal) || 0);
    const fixed = Math.max(0, Number(fixedOverheadTotal) || 0);
    const totalCost = directSeeds + directMediaPot + ops + labor + fixed;
    const unitCostSalable = totalCost / salableUnits;
    const price = Math.max(0, Number(sellingPricePerUnit) || 0);
    const revenue = salableUnits * price;
    const netProfit = revenue - totalCost;
    const marginPct = revenue > 0 ? (netProfit / revenue) * 100 : 0;
    const breakEvenPrice = unitCostSalable;
    const healthyLossThreshold = econPreset === 'veg_plugs' ? 8 : 15;
    return {
      sown,
      loss,
      salableUnits,
      totalCost,
      unitCostSalable,
      revenue,
      netProfit,
      marginPct,
      breakEvenPrice,
      healthyLossThreshold,
      directSeeds,
      directMediaPot,
      ops,
      labor,
      fixed,
    };
  }, [
    batchUnits,
    lossRatePct,
    seedUnitCost,
    mediaAndPotUnitCost,
    waterFertEnergyTotal,
    laborTotal,
    fixedOverheadTotal,
    sellingPricePerUnit,
    econPreset,
  ]);

  const checkedCount = Object.values(sanitationChecked).filter(Boolean).length;

  const tabs: { id: NurseryTabId; label: string; icon: React.ReactNode }[] = [
    { id: 'setup', label: nPick(lang, 'التهيئة والإنشاء', 'Setup & Zones', 'Installation'), icon: <Building2 className="size-4 shrink-0" /> },
    { id: 'propagation', label: nPick(lang, 'الإكثار (عقل/تطعيم/بذور)', 'Propagation', 'Multiplication'), icon: <Scissors className="size-4 shrink-0" /> },
    { id: 'substrates', label: nPick(lang, 'التربة والوسائط', 'Soils & Media', 'Substrats'), icon: <Layers className="size-4 shrink-0" /> },
    { id: 'fertigation', label: nPick(lang, 'الري والتسميد', 'Fertigation', 'Fertigation'), icon: <Droplets className="size-4 shrink-0" /> },
    { id: 'protection', label: nPick(lang, 'الحماية والآفات', 'Protection & IPM', 'Protection'), icon: <ShieldAlert className="size-4 shrink-0" /> },
    { id: 'economics', label: nPick(lang, 'التسيير الاقتصادي', 'Economics & ROI', 'Économie'), icon: <Calculator className="size-4 shrink-0" /> },
  ];

  const activeMethodObj = PROPAGATION_METHODS.find((m) => m.id === selectedMethod) || PROPAGATION_METHODS[0];

  const fmt = (n: number, digits = 0) =>
    n.toLocaleString(isAr ? 'ar-DZ' : 'en-US', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });

  return (
    <div className="space-y-5 pb-8">
      {/* Header Banner */}
      <div className="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            id="btn-nursery-back"
            onClick={onBack}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 text-xs font-extrabold transition cursor-pointer"
          >
            <BackChevron className="size-4 shrink-0" />
            <span>{nPick(lang, 'رجوع للرئيسية', 'Back to Home', 'Retour')}</span>
          </button>

          {onOpenCourse && (
            <button
              type="button"
              id="btn-nursery-open-course"
              onClick={onOpenCourse}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900 px-3.5 py-2 text-xs font-bold transition cursor-pointer"
            >
              <BookOpen className="size-4 text-emerald-700 shrink-0" />
              <span>{nPick(lang, 'الدورة العلمية والاختبار', 'Full Course & Quiz', 'Cours & Quiz')}</span>
            </button>
          )}
        </div>

        <div className="flex items-start gap-3.5">
          <div className="size-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <Sprout className="size-6 text-emerald-700" />
          </div>
          <div className="space-y-1 min-w-0">
            <h1 className="text-lg sm:text-xl font-black text-slate-900">
              {nPick(
                lang,
                'مركز المشتلة الزراعية المتكاملة (إنشاء، إكثار، وسائط، تسميد، وقاية وتسيير)',
                'Complete Agricultural Nursery Hub (Setup, Propagation, Media, Fertigation, IPM & Economics)',
                'Centre Pépinière Agricole Complète'
              )}
            </h1>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              {nPick(
                lang,
                'دليل هندسي وحاسبات عملية لإدارة مشتلة الخضروات والأشجار المثمرة من تصميم البيت المحمي والشبك الحشري حتى حساب تكلفة الشتلة الصالحة للبيع وهامش الربح.',
                'Engineering guide and interactive calculators covering biosecurity zones, grafting/cuttings/seed propagation, substrate blending, EC/pH fertigation, IPM, and seedling unit-cost accounting.',
                'Guide technique et calculateurs pour gérer une pépinière maraîchère et fruitière de A à Z.'
              )}
            </p>
          </div>
        </div>

        {/* 6 Main Pillar Tabs */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                id={`nursery-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================== */}
      {/* TAB 1: NURSERY SETUP & BIOSECURITY ZONES                           */}
      {/* ================================================================== */}
      {activeTab === 'setup' && (
        <div className="space-y-4">
          {/* Interactive Area & Capacity Calculator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Calculator className="size-4 text-emerald-700 shrink-0" />
                <span>{nPick(lang, 'حاسبة تخطيط سعة المشتلة ومستلزمات الحماية', 'Nursery Capacity & Screening Planner')}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">
                  {nPick(lang, 'المساحة الإجمالية للمشتلة (م²)', 'Total Nursery Floor Area (m²)')}
                </span>
                <input
                  type="number"
                  min={20}
                  max={20000}
                  value={totalAreaM2}
                  onChange={(e) => setTotalAreaM2(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">
                  {nPick(lang, 'نسبة الطاولات الفعلية (%) — الباقي ممرات', 'Usable Bench Ratio (%) — rest aisles')}
                </span>
                <input
                  type="number"
                  min={40}
                  max={85}
                  value={benchUtilizationPct}
                  onChange={(e) => setBenchUtilizationPct(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <div className="text-[11px] font-bold text-emerald-800">{nPick(lang, 'مساحة الطاولات الفعلية', 'Usable Bench Area')}</div>
                <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">{fmt(setupMetrics.usableBenchM2, 0)} م²</div>
                <div className="text-[11px] text-slate-600">{nPick(lang, 'الممرات:', 'Aisles:')} {fmt(setupMetrics.aisleM2, 0)} م²</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-[11px] font-bold text-slate-700">{nPick(lang, 'السعة (صواني 128 خلية)', 'Max 128-Cell Trays')}</div>
                <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">{fmt(setupMetrics.maxTrays128)}</div>
                <div className="text-[11px] text-slate-600">≈ {fmt(setupMetrics.maxTrays128 * 128)} {nPick(lang, 'شتلة', 'plugs')}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-[11px] font-bold text-slate-700">{nPick(lang, 'السعة (أكياس أشجار 3 لتر)', 'Max 3 L Fruit Bags')}</div>
                <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">{fmt(setupMetrics.maxBags3L)}</div>
                <div className="text-[11px] text-slate-600">{nPick(lang, '25 كيس / م² للتهوية', '25 bags/m² airflow')}</div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                <div className="text-[11px] font-bold text-amber-800">{nPick(lang, 'شبك حشري 40–50 Mesh ومصائد', 'Insect Net & Traps')}</div>
                <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">{fmt(setupMetrics.meshAreaM2)} م²</div>
                <div className="text-[11px] text-slate-600">{setupMetrics.stickyCards} {nPick(lang, 'مصيدة لاصقة (رصد)', 'sticky cards')}</div>
              </div>
            </div>
          </div>

          {/* 4 Biosecurity Zones */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {NURSERY_ZONES.map((zone) => (
              <div key={zone.id} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-slate-900">{nt(zone.title, lang)}</h3>
                  <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800 shrink-0">
                    {zone.order} / 4
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{nt(zone.purpose, lang)}</p>
                <ul className="space-y-1.5 pt-1">
                  {zone.specs.map((spec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-800 leading-relaxed">
                      <CheckCircle2 className="size-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{nt(spec, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 2: PLANT PROPAGATION (CUTTINGS / GRAFTING / SEEDS / LAYERING)  */}
      {/* ================================================================== */}
      {activeTab === 'propagation' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {PROPAGATION_METHODS.map((m) => {
                const active = selectedMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {nt(m.label, lang)}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-2.5">
              <h2 className="text-sm font-extrabold text-slate-900">{nt(activeMethodObj.label, lang)}</h2>
              <p className="text-xs text-slate-700 leading-relaxed">{nt(activeMethodObj.summary, lang)}</p>
              <ol className="space-y-1.5 pt-1">
                {activeMethodObj.criticalSteps.map((st, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-800 leading-relaxed">
                    <span className="size-5 rounded-md bg-white border border-emerald-200 text-emerald-800 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{nt(st, lang)}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Searchable Species Propagation Benchmarks */}
            <div className="space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {nPick(lang, 'دليل الأنواع الزراعية حسب طريقة الإكثار', 'Species Technical Guide by Method')}
                </h3>
                <div className="relative w-full sm:w-64">
                  <Search className="size-4 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                  <input
                    type="text"
                    value={propQuery}
                    onChange={(e) => setPropQuery(e.target.value)}
                    placeholder={nPick(lang, 'ابحث عن زيتون، حمضيات، طماطم...', 'Search olive, citrus, tomato...')}
                    className="w-full min-h-[38px] rounded-xl border border-slate-300 bg-slate-50 ps-9 pe-3 text-xs text-slate-900 placeholder:text-slate-500 focus:border-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredSpecies.map((sp) => (
                  <div key={sp.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-extrabold text-slate-900">{nt(sp.name, lang)}</h4>
                      <span className="rounded-md border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-mono font-bold text-slate-700 shrink-0">
                        {sp.daysToSuccess}
                      </span>
                    </div>
                    <div className="text-xs text-slate-700 space-y-1">
                      <div><span className="font-bold text-slate-900">{nPick(lang, 'الموسم:', 'Season:')} </span>{nt(sp.bestSeason, lang)}</div>
                      <div><span className="font-bold text-slate-900">{nPick(lang, 'الأصل / الوسط:', 'Stock / Media:')} </span>{nt(sp.rootstockOrMedia, lang)}</div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-emerald-800 font-bold pt-0.5">
                        <span>IBA: {sp.hormonePpm}</span>
                        <span>{sp.tempAndRh}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed border-t border-slate-200 pt-1.5">
                      {nt(sp.tip, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 3: SOILS & GROWING MEDIA (SUBSTRATE MIX CALCULATOR)            */}
      {/* ================================================================== */}
      {activeTab === 'substrates' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Layers className="size-4 text-emerald-700 shrink-0" />
              <span>{nPick(lang, 'حاسبة خلطات التربة والوسائط الزراعية', 'Growing Media & Substrate Mix Calculator')}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, 'نوع الخلطة', 'Recipe')}</span>
                <select
                  value={recipeId}
                  onChange={(e) => setRecipeId(e.target.value)}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-2.5 text-xs font-bold text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  {SUBSTRATE_RECIPES.map((r) => (
                    <option key={r.id} value={r.id}>{nt(r.label, lang)}</option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, 'نوع الصينية أو الكيس', 'Tray / Bag Size')}</span>
                <select
                  value={containerId}
                  onChange={(e) => {
                    setContainerId(e.target.value);
                    const next = SUBSTRATE_CONTAINERS.find((c) => c.id === e.target.value);
                    if (next) setContainerCount(next.defaultCount);
                  }}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-2.5 text-xs font-bold text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  {SUBSTRATE_CONTAINERS.map((c) => (
                    <option key={c.id} value={c.id}>{nt(c.label, lang)}</option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, 'العدد (صينية / كيس)', 'Quantity')}</span>
                <input
                  type="number"
                  min={1}
                  max={50000}
                  value={containerCount}
                  onChange={(e) => setContainerCount(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, 'هامش هدر التعبئة (%)', 'Filling Waste (%)')}</span>
                <input
                  type="number"
                  min={0}
                  max={30}
                  value={wastePct}
                  onChange={(e) => setWastePct(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-emerald-800">{nt(activeRecipe.useCase, lang)}</div>
                <div className="text-sm font-black text-slate-900 tabular-nums">
                  {nPick(lang, 'إجمالي الخلطة المطلوبة:', 'Total Mix Required:')} {fmt(substrateResults.totalLiters, 1)} {nPick(lang, 'لتر', 'L')}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {[
                  { label: nPick(lang, 'بيتموس', 'Peat Moss'), val: substrateResults.peatL, pct: activeRecipe.peatPct },
                  { label: nPick(lang, 'كوكوبيت', 'Coco Coir'), val: substrateResults.cocoL, pct: activeRecipe.cocoPct },
                  { label: nPick(lang, 'بيرليت', 'Perlite'), val: substrateResults.perliteL, pct: activeRecipe.perlitePct },
                  { label: nPick(lang, 'فيرميكوليت', 'Vermiculite'), val: substrateResults.vermiculiteL, pct: activeRecipe.vermiculitePct },
                  { label: nPick(lang, 'رمل نهري مغسول', 'Washed Sand'), val: substrateResults.sandL, pct: activeRecipe.sandPct },
                  { label: nPick(lang, 'كمبوست متحلل', 'Compost'), val: substrateResults.compostL, pct: activeRecipe.compostPct },
                ]
                  .filter((x) => x.pct > 0)
                  .map((item) => (
                    <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-2.5 text-center">
                      <div className="text-[11px] font-bold text-slate-600">{item.label} ({item.pct}%)</div>
                      <div className="text-base font-black text-slate-900 tabular-nums mt-0.5">
                        {fmt(item.val, 1)} {nPick(lang, 'لتر', 'L')}
                      </div>
                    </div>
                  ))}
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-semibold text-slate-800 pt-1 border-t border-emerald-200">
                <span>pH: <strong className="font-mono">{activeRecipe.targetPh}</strong></span>
                <span>EC: <strong className="font-mono">{activeRecipe.targetEc}</strong></span>
                <span>{nPick(lang, 'مسامية هوائية:', 'Air Porosity:')} <strong className="font-mono">{activeRecipe.airPorosityPct}</strong></span>
                <span>{nPick(lang, 'احتفاظ بالماء:', 'Water Retention:')} <strong className="font-mono">{activeRecipe.waterRetentionPct}</strong></span>
                {substrateResults.limeG > 0 && (
                  <span>{nPick(lang, 'جير دولوميتي:', 'Dolomitic Lime:')} <strong className="font-mono">{fmt(substrateResults.limeG)} g</strong></span>
                )}
                {substrateResults.starterG > 0 && (
                  <span>{nPick(lang, 'سماد بادئ:', 'Starter Charge:')} <strong className="font-mono">{fmt(substrateResults.starterG)} g</strong></span>
                )}
              </div>
            </div>

            {/* Component Reference Guide */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {SUBSTRATE_COMPONENTS_GUIDE.map((comp, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900">{nt(comp.material, lang)}</span>
                    <span className="font-mono text-[11px] font-bold text-emerald-800 shrink-0">pH {comp.ph}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{nt(comp.role, lang)}</p>
                  <p className="text-[11px] text-amber-800 font-semibold leading-relaxed">{nt(comp.keyCaution, lang)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 4: FERTIGATION & IRRIGATION                                    */}
      {/* ================================================================== */}
      {activeTab === 'fertigation' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Droplets className="size-4 text-emerald-700 shrink-0" />
              <span>{nPick(lang, 'حاسبة محلول الري والتسميد حسب عمر الشتلة', 'Stage-Based Fertigation Tank Calculator')}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, 'المرحلة الفسيولوجية للشتلة', 'Growth Stage')}</span>
                <select
                  value={selectedStageId}
                  onChange={(e) => setSelectedStageId(e.target.value)}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-2.5 text-xs font-bold text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  {FERTIGATION_STAGES.map((st) => (
                    <option key={st.id} value={st.id}>
                      {nt(st.label, lang)} ({nt(st.duration, lang)})
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, 'سعة خزان الري (لتر)', 'Irrigation Tank Volume (L)')}</span>
                <input
                  type="number"
                  min={10}
                  max={50000}
                  value={tankLiters}
                  onChange={(e) => setTankLiters(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <div className="text-[11px] font-bold text-emerald-800">{nPick(lang, 'السماد الذائب NPK', 'Soluble NPK Dose')}</div>
                <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">{fmt(fertigationTank.npkGrams)} g</div>
                <div className="text-[11px] text-slate-600">{activeStage.npkRatio}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-[11px] font-bold text-slate-700">{nPick(lang, 'نترات الكالسيوم (خزان منفصل)', 'Calcium Nitrate (Tank B)')}</div>
                <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">{fmt(fertigationTank.calciumGrams)} g</div>
                <div className="text-[11px] text-slate-600">{nPick(lang, 'لا تخلطها مع الفوسفور', 'Never mix with P')}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-[11px] font-bold text-slate-700">{nPick(lang, 'الهدف EC / pH', 'Target EC / pH')}</div>
                <div className="text-base font-black text-slate-900 font-mono mt-0.5">{activeStage.ecTarget}</div>
                <div className="text-[11px] font-mono text-slate-600">pH {activeStage.phTarget}</div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                <div className="text-[11px] font-bold text-amber-800">{nPick(lang, 'الاحتياج المائي التقريبي', 'Daily Water Rate')}</div>
                <div className="text-base font-black text-slate-900 font-mono mt-0.5">{activeStage.waterLitersPerM2Day}</div>
                <div className="text-[11px] text-slate-600">{nPick(lang, 'ري صباحي فقط', 'Morning irrigation')}</div>
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs font-semibold text-amber-800 leading-relaxed flex items-start gap-2">
              <AlertTriangle className="size-4 shrink-0 mt-0.5" />
              <span>{nt(activeStage.notes, lang)}</span>
            </div>

            {/* Full Stage Schedule */}
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-xs text-start">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="py-2.5 px-3 font-extrabold text-start">{nPick(lang, 'المرحلة', 'Stage')}</th>
                    <th className="py-2.5 px-3 font-extrabold text-start">{nPick(lang, 'المدة', 'Days')}</th>
                    <th className="py-2.5 px-3 font-extrabold text-start">EC</th>
                    <th className="py-2.5 px-3 font-extrabold text-start">pH</th>
                    <th className="py-2.5 px-3 font-extrabold text-start">{nPick(lang, 'التركيبة', 'NPK')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {FERTIGATION_STAGES.map((st) => (
                    <tr key={st.id} className={st.id === selectedStageId ? 'bg-emerald-50' : 'bg-white'}>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{nt(st.label, lang)}</td>
                      <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">{nt(st.duration, lang)}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-emerald-800 whitespace-nowrap">{st.ecTarget}</td>
                      <td className="py-2.5 px-3 font-mono text-slate-700 whitespace-nowrap">{st.phTarget}</td>
                      <td className="py-2.5 px-3 text-slate-700">{st.npkRatio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 5: PLANT PROTECTION, IPM & SANITATION CHECKLIST                */}
      {/* ================================================================== */}
      {activeTab === 'protection' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all' as const, label: nPick(lang, 'الكل', 'All') },
                  { id: 'disease' as const, label: nPick(lang, 'أمراض فطرية', 'Diseases') },
                  { id: 'pest' as const, label: nPick(lang, 'آفات وحشرات', 'Pests') },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setProtectionFilter(btn.id)}
                    className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      protectionFilter === btn.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="size-4 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="text"
                  value={protectionQuery}
                  onChange={(e) => setProtectionQuery(e.target.value)}
                  placeholder={nPick(lang, 'ابحث بمرض أو عرض...', 'Search disease or symptom...')}
                  className="w-full min-h-[38px] rounded-xl border border-slate-300 bg-slate-50 ps-9 pe-3 text-xs text-slate-900 placeholder:text-slate-500 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredIssues.map((issue) => (
                <div key={issue.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900">{nt(issue.name, lang)}</h3>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[10px] font-bold shrink-0 ${
                        issue.category === 'disease'
                          ? 'border-amber-200 bg-amber-50 text-amber-800'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      {issue.category === 'disease'
                        ? nPick(lang, 'مرض', 'Disease')
                        : nPick(lang, 'آفة', 'Pest')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">{nPick(lang, 'الأعراض:', 'Symptoms:')} </strong>
                    {nt(issue.symptoms, lang)}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-800">{nPick(lang, 'سبب الظهور:', 'Trigger:')} </strong>
                    {nt(issue.trigger, lang)}
                  </p>
                  <p className="text-xs text-emerald-800 leading-relaxed font-semibold border-t border-slate-200 pt-1.5">
                    {nPick(lang, 'الوقاية (IPM):', 'IPM Prevention:')} {nt(issue.preventionIpm, lang)}
                  </p>
                  <p className="text-xs text-slate-800 leading-relaxed">
                    <strong className="text-slate-900">{nPick(lang, 'مكافحة آمنة/حيوية:', 'Bio / Safe Control:')} </strong>
                    {nt(issue.bioOrSafeControl, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Sanitation & Biosecurity Checklist */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900">
                {nPick(lang, 'قائمة الفحص الصحي اليومي والأسبوعي للمشتلة', 'Daily & Weekly Sanitation Checklist')}
                <span className="ms-2 text-emerald-700 font-mono">({checkedCount}/{NURSERY_SANITATION_CHECKLIST.length})</span>
              </h3>
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setSanitationChecked({})}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 cursor-pointer"
                >
                  <RotateCcw className="size-3 shrink-0" />
                  <span>{nPick(lang, 'إعادة الضبط', 'Reset')}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {NURSERY_SANITATION_CHECKLIST.map((item, idx) => {
                const done = Boolean(sanitationChecked[idx]);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setSanitationChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className={`flex items-start gap-2.5 rounded-xl border p-3 text-start transition cursor-pointer ${
                      done
                        ? 'border-emerald-300 bg-emerald-50 text-slate-900'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="size-4 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="size-4 text-slate-500 shrink-0 mt-0.5" />
                    )}
                    <span className={`text-xs leading-relaxed ${done ? 'line-through text-slate-600' : 'font-semibold'}`}>
                      {nt(item, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 6: NURSERY ECONOMIC MANAGEMENT & UNIT COST CALCULATOR          */}
      {/* ================================================================== */}
      {activeTab === 'economics' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Sparkles className="size-4 text-emerald-700 shrink-0" />
                <span>{nPick(lang, `حاسبة تكلفة الشتلة والربحية ونقطة التعادل (${currLabel})`, `Seedling Unit Cost, Loss Rate & Profit (${currLabel})`)}</span>
              </h2>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => applyEconPreset('veg_plugs')}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    econPreset === 'veg_plugs'
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {nPick(lang, 'نموذج شتلات خضروات', 'Vegetable Plugs')}
                </button>
                <button
                  type="button"
                  onClick={() => applyEconPreset('fruit_saplings')}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    econPreset === 'fruit_saplings'
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {nPick(lang, 'نموذج شتلات أشجار مطعمة', 'Grafted Fruit Saplings')}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, 'عدد البذور/الشتلات المزروعة بالدفعة', 'Batch Units Sown/Started')}</span>
                <input type="number" min={10} value={batchUnits} onChange={(e) => setBatchUnits(Number(e.target.value))} className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, `تكلفة البذرة/الطُعم للوحدة (${currLabel})`, `Seed / Scion Cost per Unit`)}</span>
                <input type="number" min={0} step="0.5" value={seedUnitCost} onChange={(e) => setSeedUnitCost(Number(e.target.value))} className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, `الوسيط والصينية/الكيس للوحدة (${currLabel})`, `Media + Tray/Bag per Unit`)}</span>
                <input type="number" min={0} step="0.5" value={mediaAndPotUnitCost} onChange={(e) => setMediaAndPotUnitCost(Number(e.target.value))} className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, 'نسبة الفاقد والفرز (%)', 'Loss / Culling Rate (%)')}</span>
                <input type="number" min={0} max={80} step="0.5" value={lossRatePct} onChange={(e) => setLossRatePct(Number(e.target.value))} className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, `الماء والتسميد والطاقة للدفعة (${currLabel})`, `Water/Fert/Energy Total`)}</span>
                <input type="number" min={0} value={waterFertEnergyTotal} onChange={(e) => setWaterFertEnergyTotal(Number(e.target.value))} className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, `أجور اليد العاملة للدفعة (${currLabel})`, `Labor Total`)}</span>
                <input type="number" min={0} value={laborTotal} onChange={(e) => setLaborTotal(Number(e.target.value))} className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, `إهلاك البيت والمصاريف الثابتة (${currLabel})`, `Fixed Overhead / Depreciation`)}</span>
                <input type="number" min={0} value={fixedOverheadTotal} onChange={(e) => setFixedOverheadTotal(Number(e.target.value))} className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">{nPick(lang, `سعر البيع المتوقع للشتلة (${currLabel})`, `Selling Price per Salable Unit`)}</span>
                <input type="number" min={0} step="0.5" value={sellingPricePerUnit} onChange={(e) => setSellingPricePerUnit(Number(e.target.value))} className="w-full min-h-[40px] rounded-xl border border-emerald-400 bg-emerald-50 px-3 text-sm font-black text-slate-900 focus:border-emerald-700 focus:outline-none" />
              </label>
            </div>

            {/* KPI Outputs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-[11px] font-bold text-slate-600">{nPick(lang, 'الشتلات الصالحة للبيع', 'Salable Seedlings')}</div>
                <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">{fmt(economics.salableUnits)}</div>
                <div className="text-[11px] text-slate-600">{nPick(lang, 'من أصل', 'of')} {fmt(economics.sown)}</div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                <div className="text-[11px] font-bold text-amber-800">{nPick(lang, 'التكلفة الفعلية للشتلة (التعادل)', 'Actual Unit Cost (Break-Even)')}</div>
                <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">{fmt(economics.breakEvenPrice, 2)} {currLabel}</div>
                <div className="text-[11px] text-slate-600">{nPick(lang, 'إجمالي التكاليف:', 'Total:')} {fmt(economics.totalCost)} {currLabel}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-[11px] font-bold text-slate-600">{nPick(lang, 'إجمالي المبيعات', 'Gross Revenue')}</div>
                <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">{fmt(economics.revenue)} {currLabel}</div>
                <div className="text-[11px] text-slate-600">{nPick(lang, 'هامش الربح:', 'Margin:')} {fmt(economics.marginPct, 1)}%</div>
              </div>
              <div
                className={`rounded-xl border p-3.5 ${
                  economics.netProfit >= 0
                    ? 'border-emerald-300 bg-emerald-50'
                    : 'border-amber-300 bg-amber-50'
                }`}
              >
                <div className="text-[11px] font-bold text-slate-800">{nPick(lang, 'صافي الربح للدفعة', 'Net Batch Profit')}</div>
                <div
                  className={`text-lg font-black tabular-nums mt-0.5 ${
                    economics.netProfit >= 0 ? 'text-emerald-800' : 'text-rose-700'
                  }`}
                >
                  {fmt(economics.netProfit)} {currLabel}
                </div>
                <div className="text-[11px] text-slate-600">
                  {economics.netProfit >= 0
                    ? nPick(lang, 'مشروع رابح', 'Profitable')
                    : nPick(lang, 'تحت نقطة التعادل', 'Below break-even')}
                </div>
              </div>
            </div>

            {economics.loss > economics.healthyLossThreshold && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs font-bold text-amber-800 flex items-start gap-2">
                <AlertTriangle className="size-4 shrink-0 mt-0.5" />
                <span>
                  {nPick(
                    lang,
                    `تنبيه اقتصادي: نسبة الفاقد (${economics.loss}%) تتجاوز المعيار الموصى به (${economics.healthyLossThreshold}%). راجع التعقيم والري وحرارة الإنبات لأن كل 5% فاقد إضافي ترفع تكلفة الشتلة وتلتهم هامش الربح.`,
                    `Economic Alert: Loss rate (${economics.loss}%) exceeds the recommended benchmark (${economics.healthyLossThreshold}%). Audit sanitation, germination temp, and overwatering.`
                  )}
                </span>
              </div>
            )}

            {/* Cost Breakdown Visual Bars */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
              <h3 className="text-xs font-extrabold text-slate-900">
                {nPick(lang, 'هيكل التكاليف وتوزيع المصاريف للدفعة', 'Cost Structure Breakdown')}
              </h3>
              {[
                { label: nPick(lang, 'البذور / الطعوم / الأصول', 'Seeds / Scions'), val: economics.directSeeds },
                { label: nPick(lang, 'الوسائط والصواني / الأكياس', 'Substrates & Trays/Bags'), val: economics.directMediaPot },
                { label: nPick(lang, 'اليد العاملة', 'Labor'), val: economics.labor },
                { label: nPick(lang, 'إهلاك البيت والمصاريف الثابتة', 'Fixed Overhead'), val: economics.fixed },
                { label: nPick(lang, 'الماء والتسميد والطاقة', 'Water, Fert & Energy'), val: economics.ops },
              ].map((row) => {
                const pct = economics.totalCost > 0 ? (row.val / economics.totalCost) * 100 : 0;
                return (
                  <div key={row.label} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                      <span>{row.label}</span>
                      <span className="font-mono tabular-nums text-slate-900">
                        {fmt(row.val)} {currLabel} ({fmt(pct, 1)}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-700 transition-all"
                        style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
