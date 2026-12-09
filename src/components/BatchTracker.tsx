import React, { useState, useMemo } from 'react';
import {
  ClipboardList,
  Plus,
  Trash2,
  AlertTriangle,
  TrendingUp,
  Coins,
  Lock,
  CheckCircle2,
  CalendarPlus,
} from 'lucide-react';
import { Species, CalculationInput, Language } from '../types';
import {
  FarmBatch,
  BatchLogEntry,
  loadFarmBatches,
  saveFarmBatches,
  computeBatchMetrics,
} from '../utils/batchTracker';
import { getCurrencySymbol, convertUsdToLocalApprox, getDefaultCurrencyForLang } from '../data/currencies';
import { isProToolsUnlocked } from '../utils/license';
import { formatNum, normalizeDigits } from '../utils/translations';
import { getDomainUiCopy } from '../utils/iconDomain';

interface BatchTrackerProps {
  species: Species;
  input: CalculationInput;
  lang: Language;
  onRequirePro: (speciesId?: string) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const BatchTracker: React.FC<BatchTrackerProps> = ({
  species,
  input,
  lang,
  onRequirePro,
  onToast,
}) => {
  const isAr = lang === 'ar';
  const domainUi = getDomainUiCopy(species, lang);
  const isFeedDomain = domainUi.isFeed;
  const proUnlocked = isProToolsUnlocked(species.id);

  const [batches, setBatches] = useState<FarmBatch[]>(() => loadFarmBatches());
  const speciesBatches = useMemo(
    () => batches.filter((b) => b.speciesId === species.id),
    [batches, species.id]
  );

  const [selectedBatchId, setSelectedBatchId] = useState<string>('');
  const activeBatch = useMemo(() => {
    if (speciesBatches.length === 0) return null;
    return speciesBatches.find((b) => b.id === selectedBatchId) || speciesBatches[0];
  }, [speciesBatches, selectedBatchId]);

  const [showNewForm, setShowNewForm] = useState(false);

  const activeCurrency = input.currency || getDefaultCurrencyForLang(lang);

  // New batch fields
  const [title, setTitle] = useState('');
  const [initialCount, setInitialCount] = useState(() => input.count || '500');
  const [stockCost, setStockCost] = useState(() => String(convertUsdToLocalApprox(350, activeCurrency)));
  const [otherCosts, setOtherCosts] = useState(() => String(convertUsdToLocalApprox(120, activeCurrency)));
  const [feedCostKg, setFeedCostKg] = useState(() => input.costPerKg || String(convertUsdToLocalApprox(0.65, activeCurrency)));
  const [salePriceKg, setSalePriceKg] = useState(() => String(convertUsdToLocalApprox(2.8, activeCurrency)));

  // Daily log fields
  const [logDay, setLogDay] = useState('');
  const [logFeedKg, setLogFeedKg] = useState('');
  const [logMortality, setLogMortality] = useState('0');
  const [logAvgWeight, setLogAvgWeight] = useState(() => input.weight || '');
  const [logNotes, setLogNotes] = useState('');

  const persist = (next: FarmBatch[]) => {
    setBatches(next);
    saveFarmBatches(next);
  };

  const handleOpenCreateForm = () => {
    // Free visitors can create 1 active batch; Pro unlocks unlimited batches
    if (!proUnlocked && batches.length >= 1) {
      onRequirePro(species.id);
      return;
    }
    setTitle(
      isAr
        ? `دفعة ${species.name} — ${new Date().toLocaleDateString('ar-u-nu-latn')}`
        : `${species.nameEn} Batch — ${new Date().toLocaleDateString('en-US')}`
    );
    setInitialCount(input.count || '500');
    setStockCost(String(convertUsdToLocalApprox(350, activeCurrency)));
    setOtherCosts(String(convertUsdToLocalApprox(120, activeCurrency)));
    setFeedCostKg(input.costPerKg || String(convertUsdToLocalApprox(0.65, activeCurrency)));
    setSalePriceKg(String(convertUsdToLocalApprox(2.8, activeCurrency)));
    setShowNewForm(true);
  };

  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proUnlocked && batches.length >= 1) {
      onRequirePro(species.id);
      return;
    }

    const cnt = Math.max(1, parseInt(normalizeDigits(initialCount), 10) || 100);
    const sCost = Math.max(0, parseFloat(normalizeDigits(stockCost)) || 0);
    const oCost = Math.max(0, parseFloat(normalizeDigits(otherCosts)) || 0);
    const rawFCost = parseFloat(normalizeDigits(feedCostKg));
    const fCost = !isNaN(rawFCost) && rawFCost > 0 ? rawFCost : 0.5;
    const rawSPrice = parseFloat(normalizeDigits(salePriceKg));
    const sPrice = !isNaN(rawSPrice) && rawSPrice > 0 ? rawSPrice : 2.5;

    const newBatch: FarmBatch = {
      id: `BCH-${Date.now().toString(36).toUpperCase()}`,
      speciesId: species.id,
      title: title.trim() || (isAr ? `دفعة ${species.name}` : `${species.nameEn} Batch`),
      startDate: new Date().toISOString().split('T')[0],
      initialCount: cnt,
      stockPurchaseCost: sCost,
      otherCosts: oCost,
      feedCostPerKg: fCost,
      expectedSalePricePerKg: sPrice,
      currency: activeCurrency,
      targetFcr: species.defaultFcr,
      logs: [],
    };

    const next = [newBatch, ...batches];
    persist(next);
    setSelectedBatchId(newBatch.id);
    setShowNewForm(false);
    setLogDay('1');
    onToast(isAr ? 'تم إنشاء الدفعة بنجاح' : 'Farm batch created', 'success');
  };

  const handleAddDailyLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeBatch) return;

    const feedVal = parseFloat(normalizeDigits(logFeedKg));
    const avgWVal = parseFloat(normalizeDigits(logAvgWeight));
    const mortVal = parseInt(normalizeDigits(logMortality), 10) || 0;
    const dayNum = parseInt(normalizeDigits(logDay), 10) || activeBatch.logs.length + 1;

    if (isNaN(feedVal) || feedVal < 0 || isNaN(avgWVal) || avgWVal <= 0) {
      onToast(
        isAr ? 'يرجى إدخال كمية العلف ومتوسط الوزن الفعلي' : 'Please enter feed used and average weight',
        'error'
      );
      return;
    }

    const entry: BatchLogEntry = {
      id: `LOG-${Date.now().toString(36)}`,
      date: new Date().toISOString().split('T')[0],
      dayNumber: dayNum,
      feedUsedKg: feedVal,
      mortalityCount: Math.max(0, mortVal),
      avgWeightKg: avgWVal,
      notes: logNotes.trim() || undefined,
    };

    const next = batches.map((b) =>
      b.id === activeBatch.id ? { ...b, logs: [entry, ...b.logs] } : b
    );
    persist(next);
    setLogDay(String(dayNum + 1));
    setLogFeedKg('');
    setLogMortality('0');
    setLogNotes('');
    onToast(isAr ? 'تم تسجيل بيانات اليوم وتحديث الأرباح' : 'Daily log recorded', 'success');
  };

  const handleDeleteLog = (logId: string) => {
    if (!activeBatch) return;
    const next = batches.map((b) =>
      b.id === activeBatch.id ? { ...b, logs: b.logs.filter((l) => l.id !== logId) } : b
    );
    persist(next);
  };

  const handleDeleteBatch = (batchId: string) => {
    const next = batches.filter((b) => b.id !== batchId);
    persist(next);
    setSelectedBatchId('');
    onToast(isAr ? 'تم حذف الدفعة' : 'Batch deleted', 'info');
  };

  const metrics = useMemo(() => (activeBatch ? computeBatchMetrics(activeBatch) : null), [activeBatch]);
  const currencySymbol = getCurrencySymbol(activeBatch?.currency || activeCurrency, lang);

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
            <ClipboardList className="size-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {domainUi.batchPageTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {domainUi.batchPageDesc}
            </p>
          </div>
        </div>

        <button
          type="button"
          id="btn-new-batch"
          onClick={handleOpenCreateForm}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-xs transition cursor-pointer"
        >
          {!proUnlocked && batches.length >= 1 ? <Lock className="size-3.5" /> : <Plus className="size-4" />}
          <span>{isAr ? 'إنشاء دفعة جديدة' : 'New Batch'}</span>
        </button>
      </div>

      {/* Create Batch Form */}
      {showNewForm && (
        <form
          onSubmit={handleCreateBatch}
          className="rounded-2xl border border-emerald-300 bg-emerald-50/40 p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-emerald-200/70 pb-2">
            <h3 className="text-sm font-extrabold text-slate-900">
              {domainUi.batchCreateTitle}
            </h3>
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                {domainUi.batchNamePlaceholder}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                {isAr ? 'العدد الأولي' : 'Initial Count'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={initialCount}
                onChange={(e) => setInitialCount(normalizeDigits(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                {domainUi.isAnimal
                  ? isAr ? `تكلفة شراء القطيع / الدفعة (${currencySymbol})` : `Stock Cost (${currencySymbol})`
                  : isAr ? `رأس مال البداية / المعدات (${currencySymbol})` : `Initial Batch Capital (${currencySymbol})`}
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={stockCost}
                onChange={(e) => setStockCost(normalizeDigits(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                {domainUi.isAnimal
                  ? isAr ? `مصاريف أخرى: لقاحات/عمالة (${currencySymbol})` : `Vaccines & Overhead (${currencySymbol})`
                  : isAr ? `مصاريف أخرى: عمالة/نقل/تغليف (${currencySymbol})` : `Labor, Packaging & Overhead (${currencySymbol})`}
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={otherCosts}
                onChange={(e) => setOtherCosts(normalizeDigits(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                {isFeedDomain
                  ? isAr ? `سعر بيع الكيلو الحي المتوقع (${currencySymbol}/kg)` : `Expected Sale Price (${currencySymbol}/kg)`
                  : isAr ? `سعر بيع المنتج النهائي (${currencySymbol}/وحدة)` : `Expected Product Sale Price (${currencySymbol}/unit)`}
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={salePriceKg}
                onChange={(e) => setSalePriceKg(normalizeDigits(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                {domainUi.batchUnitCostLabel} ({currencySymbol})
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={feedCostKg}
                onChange={(e) => setFeedCostKg(normalizeDigits(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 tabular-nums"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs font-extrabold text-white cursor-pointer"
          >
            <CheckCircle2 className="size-4" />
            <span>{isAr ? 'حفظ وبدء المتابعة' : 'Save & Start Tracking'}</span>
          </button>
        </form>
      )}

      {/* Batch Selector Pills if multiple */}
      {speciesBatches.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {speciesBatches.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedBatchId(b.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                activeBatch?.id === b.id
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {b.title}
            </button>
          ))}
        </div>
      )}

      {/* Active Batch View */}
      {activeBatch && metrics ? (
        <div className="space-y-5">
          {/* Financial & FCR KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="text-[11px] font-bold text-slate-500">
                {isFeedDomain
                  ? isAr ? 'العدد المتبقي / النافق' : 'Surviving / Mortality'
                  : isAr ? `الوحدات النشطة / ${domainUi.batchLossLabel}` : `Active Units / ${domainUi.batchLossLabel}`}
              </div>
              <div className="text-xl font-black text-slate-900 tabular-nums mt-1">
                {formatNum(metrics.survivingCount, 0)}
              </div>
              <div className="text-[11px] text-rose-600 font-bold tabular-nums mt-0.5">
                {`${domainUi.batchLossLabel}: ${metrics.totalMortality} (${metrics.mortalityPct}%)`}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="text-[11px] font-bold text-slate-500">
                {isFeedDomain ? (isAr ? 'معامل التحويل الفعلي FCR' : 'Actual FCR') : domainUi.factorLabel}
              </div>
              <div className="text-xl font-black text-slate-900 tabular-nums mt-1">
                {metrics.actualFcr > 0 ? formatNum(metrics.actualFcr, 2) : '—'}
              </div>
              <div
                className={`text-[11px] font-bold tabular-nums mt-0.5 ${
                  metrics.fcrStatus === 'alert'
                    ? 'text-rose-600'
                    : metrics.fcrStatus === 'watch'
                    ? 'text-amber-600'
                    : 'text-emerald-700'
                }`}
              >
                {isAr ? `المرجعي ${activeBatch.targetFcr}` : `Target ${activeBatch.targetFcr}`}
                {metrics.actualFcr > 0 && ` (${metrics.fcrDriftPct > 0 ? '+' : ''}${metrics.fcrDriftPct}%)`}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="text-[11px] font-bold text-slate-500">
                {isAr ? 'نقطة التعادل (سعر التكلفة)' : 'Break-Even Price'}
              </div>
              <div className="text-xl font-black text-slate-900 tabular-nums mt-1">
                {metrics.breakEvenPricePerKg > 0
                  ? `${currencySymbol}${formatNum(metrics.breakEvenPricePerKg, 2)}`
                  : '—'}
              </div>
              <div className="text-[11px] text-slate-500 font-semibold tabular-nums mt-0.5">
                {isAr ? `المصروف الكلي: ${currencySymbol}${formatNum(metrics.totalInvestedCost, 0)}` : `Invested: ${currencySymbol}${formatNum(metrics.totalInvestedCost, 0)}`}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
              <div className="text-[11px] font-bold text-emerald-900">
                {isAr ? 'صافي الربح / الخسارة المتوقعة' : 'Projected Net Profit'}
              </div>
              <div
                className={`text-xl font-black tabular-nums mt-1 ${
                  metrics.projectedNetProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {metrics.projectedNetProfit >= 0 ? '+' : ''}
                {currencySymbol}{formatNum(metrics.projectedNetProfit, 0)}
              </div>
              <div className="text-[11px] font-bold text-slate-600 tabular-nums mt-0.5">
                {isAr ? `العائد ROI: ${metrics.roiPct}%` : `ROI: ${metrics.roiPct}%`}
              </div>
            </div>
          </div>

          {/* Performance Drift Alert */}
          {metrics.actualFcr > 0 && metrics.fcrStatus !== 'optimal' && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 flex items-start gap-2.5 text-xs text-amber-950 font-semibold">
              <AlertTriangle className="size-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                {isFeedDomain
                  ? isAr
                    ? `تنبيه انحراف معامل التحويل: التحويل الفعلي (${metrics.actualFcr}) أعلى من المعدل القياسي (${activeBatch.targetFcr}). راجع هدر المعالف، حرارة العنبر/الحوض، أو جودة العلف.`
                    : `FCR Drift Alert: Actual FCR (${metrics.actualFcr}) is above target (${activeBatch.targetFcr}). Check feed wastage, ventilation/temp, or ration quality.`
                  : isAr
                  ? `تنبيه كفاءة التشغيل: النسبة الفعلية (${metrics.actualFcr}) انحرفت عن المرجعي (${activeBatch.targetFcr}). راجع الفاقد والضبط الحراري وجودة المواد الخام.`
                  : `Process Efficiency Alert: Actual ratio (${metrics.actualFcr}) drifted from target (${activeBatch.targetFcr}). Check waste losses, process temperature & material quality.`}
              </span>
            </div>
          )}

          {/* Add Daily Entry Form */}
          <form
            onSubmit={handleAddDailyLog}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                <CalendarPlus className="size-4 text-sky-600" />
                <span>{isAr ? 'تسجيل يومي للدفعة' : 'Add Daily Log Entry'}</span>
              </h3>
              <button
                type="button"
                onClick={() => handleDeleteBatch(activeBatch.id)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:text-rose-800 cursor-pointer"
              >
                <Trash2 className="size-3.5" />
                <span>{isAr ? 'حذف الدفعة' : 'Delete Batch'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">
                  {isAr ? 'اليوم رقم' : 'Day #'}
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder={String(activeBatch.logs.length + 1)}
                  value={logDay}
                  onChange={(e) => setLogDay(normalizeDigits(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 tabular-nums"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">
                  {domainUi.batchDailyMaterialLabel}
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="50"
                  value={logFeedKg}
                  onChange={(e) => setLogFeedKg(normalizeDigits(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 tabular-nums"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">
                  {domainUi.batchLossLabel}
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  value={logMortality}
                  onChange={(e) => setLogMortality(normalizeDigits(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 tabular-nums"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">
                  {isFeedDomain ? (isAr ? 'متوسط الوزن (كجم)' : 'Avg Weight (kg)') : (isAr ? 'مخرجات الوحدة (كجم/قيمة)' : 'Unit Output (kg/val)')}
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="1.85"
                  value={logAvgWeight}
                  onChange={(e) => setLogAvgWeight(normalizeDigits(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 tabular-nums"
                />
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-end">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-sky-600 hover:bg-sky-700 px-3 py-2 text-xs font-extrabold text-white transition cursor-pointer"
                >
                  {isAr ? 'تسجيل' : 'Log Day'}
                </button>
              </div>
            </div>
          </form>

          {/* Daily Logs History */}
          {activeBatch.logs.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="px-4 py-3 border-b border-slate-100 text-xs font-extrabold text-slate-800 flex items-center justify-between">
                <span>{isAr ? 'سجل الأيام المسجلة' : 'Recorded Logs'}</span>
                <span className="text-slate-500 tabular-nums">
                  {isFeedDomain
                    ? isAr ? `إجمالي العلف: ${metrics.totalFeedConsumedKg} كجم` : `Total Feed: ${metrics.totalFeedConsumedKg} kg`
                    : isAr ? `إجمالي الخامات/المدخلات: ${metrics.totalFeedConsumedKg} كجم` : `Total Material: ${metrics.totalFeedConsumedKg} kg`}
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {activeBatch.logs.map((l) => (
                  <div key={l.id} className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-black text-sky-700 tabular-nums">
                        {isAr ? `يوم ${l.dayNumber}` : `Day ${l.dayNumber}`}
                      </span>
                      <span className="text-slate-500 tabular-nums">{l.date}</span>
                    </div>
                    <div className="flex items-center gap-3 tabular-nums font-bold text-slate-800">
                      <span>{l.feedUsedKg} kg</span>
                      <span>·</span>
                      <span>{l.avgWeightKg} kg/u</span>
                      {l.mortalityCount > 0 && (
                        <>
                          <span>·</span>
                          <span className="text-rose-600">-{l.mortalityCount}</span>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteLog(l.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                        aria-label="Delete log"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-8 text-center space-y-3">
          <div className="mx-auto size-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
            <TrendingUp className="size-6" />
          </div>
          <h3 className="text-sm font-extrabold text-slate-900">
            {isAr ? 'لا توجد دفعات مسجلة لهذه الأيقونة بعد' : 'No batches tracked yet'}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {domainUi.batchPageDesc}
          </p>
          <button
            type="button"
            onClick={handleOpenCreateForm}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 px-4 py-2.5 text-xs font-extrabold text-white transition cursor-pointer"
          >
            <Coins className="size-4" />
            <span>{isAr ? 'بدء متابعة دفعة جديدة' : 'Start Tracking a Batch'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
