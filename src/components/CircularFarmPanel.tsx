import React, { useMemo, useState } from 'react';
import {
  CalendarDays,
  RefreshCw,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  Link2,
} from 'lucide-react';
import { CalculationInput, Language } from '../types';
import {
  CalendarDomain,
  computeCircularFarmMetrics,
  getAnnualFarmCalendar,
} from '../data/circularFarmData';
import { normalizeDigits } from '../utils/translations';

interface CircularFarmPanelProps {
  input: CalculationInput;
  lang: Language;
}

type CircularTab = 'loop' | 'calendar' | 'synergy';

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

export const CircularFarmPanel: React.FC<CircularFarmPanelProps> = ({ input, lang }) => {
  const initialMonth = useMemo(() => {
    const parsed = parseInt(normalizeDigits(input.age), 10);
    if (!isNaN(parsed) && parsed >= 1 && parsed <= 12) return parsed;
    return new Date().getMonth() + 1;
  }, [input.age]);

  const [activeTab, setActiveTab] = useState<CircularTab>('loop');
  const [selectedMonth, setSelectedMonth] = useState<number | 'all'>(initialMonth);
  const [domainFilter, setDomainFilter] = useState<CalendarDomain>('all');

  const count = Math.max(1, parseInt(normalizeDigits(input.count), 10) || 1);
  const rawWeight = Math.max(1, parseFloat(normalizeDigits(input.weight)) || 250);
  const manureKg = input.weightUnit === 'lb' ? rawWeight * 0.45359237 : rawWeight;
  const ambientTempC = parseFloat(normalizeDigits(input.ambientTemp || ''));

  const metrics = useMemo(
    () =>
      computeCircularFarmMetrics({
        loopId: input.feedTypeId,
        manureKgPerUnit: manureKg,
        unitsCount: count,
        ambientTempC: !isNaN(ambientTempC) ? ambientTempC : undefined,
        lang,
      }),
    [input.feedTypeId, manureKg, count, ambientTempC, lang]
  );

  const calendarEntries = useMemo(() => getAnnualFarmCalendar(lang), [lang]);

  const filteredCalendar = useMemo(() => {
    return calendarEntries.filter((entry) => {
      if (selectedMonth !== 'all' && entry.monthIndex !== selectedMonth) return false;
      if (domainFilter !== 'all' && entry.domain !== domainFilter) return false;
      return true;
    });
  }, [calendarEntries, selectedMonth, domainFilter]);

  const FlowArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const domainOptions: { id: CalendarDomain; label: string }[] = [
    { id: 'all', label: pick(lang, 'كل القطاعات', 'All Sectors') },
    { id: 'livestock', label: pick(lang, 'الدواجن والمواشي ITELV', 'Livestock ITELV') },
    { id: 'cereals_fodder', label: pick(lang, 'الحبوب والأعلاف ITGC', 'Cereals & Fodder ITGC') },
    { id: 'vegetables', label: pick(lang, 'الخضر المحمية ITCMI', 'Protected Veg ITCMI') },
    { id: 'orchards_palm', label: pick(lang, 'الأشجار والنخيل ITAFV/ITDAS', 'Orchards & Palm') },
    { id: 'aquaculture_bees', label: pick(lang, 'الأسماك والنحل CNRDPA', 'Aqua & Bees') },
  ];

  return (
    <section
      id="circular-farm-hub-panel"
      aria-label={pick(lang, 'لوحة المزرعة الدائرية والتقويم السنوي', 'Circular Farm Loop & 12-Month Calendar')}
      className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5"
    >
      {/* Header & Single-Line Segmented Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
            <RefreshCw className="size-3.5 text-emerald-600 shrink-0" />
            <span>
              {pick(
                lang,
                'نموذج التكامل الدائري للمزرعة (CDER · ITELV · ITGC · ITCMI · CNRDPA · FAO)',
                'Integrated Farm Circularity Model (CDER · ITELV · ITGC · ITCMI · FAO)'
              )}
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900">
            {pick(
              lang,
              'اقتصاديات إغلاق الدائرة الزراعية وتقويم الـ 12 شهراً',
              'Closed-Loop Feed Replacement & 12-Month Agricultural Calendar'
            )}
          </h3>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0 overflow-x-auto max-w-full">
          <button
            type="button"
            id="circular-tab-loop"
            onClick={() => setActiveTab('loop')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'loop'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'تدفق الدائرة', 'Circular Flow')}
          </button>
          <button
            type="button"
            id="circular-tab-calendar"
            onClick={() => setActiveTab('calendar')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'calendar'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'التقويم (12 شهراً)', '12-Month Calendar')}
          </button>
          <button
            type="button"
            id="circular-tab-synergy"
            onClick={() => setActiveTab('synergy')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'synergy'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'ربط الوحدات', 'Synergy Links')}
          </button>
        </div>
      </div>

      {/* KPI Telemetry Strip (Clean flat slate-200 cards + monospace tabular numerals) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500">
            {pick(lang, 'علف مركز موفّر يومياً', 'Concentrate Saved / Day')}
          </div>
          <div className="text-lg font-mono font-bold text-emerald-700 tabular-nums">
            {metrics.concentrateReplacedKgDay} kg/d
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">
            -{metrics.concentrateSavingsPct}% ({metrics.annualConcentrateSavedTons} t/yr)
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500">
            {pick(lang, 'إنتاج البيوغاز الحيوي', 'Methane Biogas Yield')}
          </div>
          <div className="text-lg font-mono font-bold text-slate-900 tabular-nums">
            {metrics.biogasM3Day} m³/d
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">
            ~{metrics.lpgCylindersPerMonth} {pick(lang, 'قارورة 13 كجم/شهر', 'LPG cyl/mo')}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500">
            {pick(lang, 'سماد سائل + فيرمي يومياً', 'Bio-Slurry & Castings')}
          </div>
          <div className="text-lg font-mono font-bold text-slate-900 tabular-nums">
            {metrics.vermicompostKgDay} kg/d
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">
            +{metrics.digestateLitersDay.toLocaleString()} L/d {pick(lang, 'سماد سائل', 'digestate')}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500">
            {pick(lang, 'أعلاف وبروتين مسترجع', 'Green Feed & Larvae')}
          </div>
          <div className="text-lg font-mono font-bold text-slate-900 tabular-nums">
            {(metrics.azollaFreshKgDay + metrics.hydroponicFodderKgDay).toFixed(1)} kg/d
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">
            +{metrics.bsfLarvaeKgDay} kg BSF · {metrics.waterReusedLitersDay} L H₂O
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'loop' && (
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-700">
            {pick(lang, 'مسار تحويل المخلفات ← الطاقة ← البروتين والسماد:', '4-Stage Bio-Conversion Mass Flow:')}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {metrics.flowSteps.map((step) => (
              <div
                key={step.stage}
                className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">{step.stage}</span>
                  <span className="text-[11px] font-mono text-slate-500">{step.targetLabel}</span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                  <span className="font-mono tabular-nums text-slate-600">{step.inputDesc}</span>
                  <FlowArrow className="size-3.5 text-emerald-600 shrink-0" />
                  <span className="font-mono font-bold tabular-nums text-emerald-700">
                    {step.outputValue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="space-y-4">
          {/* Month Selector (1..12 + All) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <CalendarDays className="size-3.5 text-emerald-600" />
                <span>{pick(lang, 'اختر الشهر أو استعرض كل الأشهر:', 'Select Month (1–12) or Full Year:')}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMonth(selectedMonth === 'all' ? initialMonth : 'all')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition cursor-pointer ${
                  selectedMonth === 'all'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {selectedMonth === 'all'
                  ? pick(lang, 'عرض الشهر المحدد فقط', 'Show Single Month')
                  : pick(lang, 'عرض جدول السنة كاملة (24 عملية)', 'Show All 12 Months (24 Tasks)')}
              </button>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
              {Array.from({ length: 12 }, (_, idx) => idx + 1).map((m) => {
                const isSelected = selectedMonth === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedMonth(m)}
                    className={`py-1.5 rounded-md text-xs font-mono font-semibold border transition cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    M{m}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Domain Filter */}
          <div className="flex flex-wrap gap-1.5">
            {domainOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDomainFilter(opt.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition cursor-pointer ${
                  domainFilter === opt.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Calendar Entries */}
          {filteredCalendar.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center text-xs text-slate-500">
              {pick(
                lang,
                'لا توجد عمليات مجدولة لهذا الفلتر في هذا الشهر — جرّب "كل القطاعات" أو "عرض السنة كاملة".',
                'No tasks match this sector in the selected month — switch to All Sectors or Full Year.'
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredCalendar.map((entry, idx) => (
                <div
                  key={`${entry.monthIndex}-${entry.domain}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-mono font-semibold text-emerald-700">
                      {entry.monthName} · {entry.seasonName}
                    </div>
                    <div className="text-[11px] font-mono font-semibold text-slate-500">
                      {entry.institute}
                    </div>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{entry.taskTitle}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{entry.actionDetails}</p>
                  {entry.criticalAlert && (
                    <div className="flex items-center gap-1.5 pt-1 text-[11px] font-semibold text-amber-800">
                      <AlertTriangle className="size-3.5 text-amber-600 shrink-0" />
                      <span>{entry.criticalAlert}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'synergy' && (
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <Link2 className="size-3.5 text-emerald-600" />
            <span>
              {pick(
                lang,
                'كيف تترابط الأيقونات في المزرعة الدائرية:',
                'Connected Calculator Modules in Your Circular Farm:'
              )}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {metrics.synergyLinks.map((link) => (
              <div
                key={link.moduleId}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 space-y-1"
              >
                <div className="text-xs font-bold text-slate-900">{link.moduleTitle}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{link.roleInLoop}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
