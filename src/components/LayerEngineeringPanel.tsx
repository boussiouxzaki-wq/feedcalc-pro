import React, { useState, useMemo } from 'react';
import {
  Activity,
  Sun,
  Wind,
  ShieldCheck,
  Syringe,
  AlertTriangle,
  Thermometer,
  Egg,
} from 'lucide-react';
import { CalculationInput, Language } from '../types';
import {
  computeLayerEngineeringMetrics,
  ISA_BROWN_WEEKLY_CURVE,
  LAYER_EARLY_WARNING_SIGNALS,
  LAYER_VACCINATION_MILESTONES,
} from '../data/layerStandards';
import { formatNum, normalizeDigits } from '../utils/translations';

interface LayerEngineeringPanelProps {
  input: CalculationInput;
  lang: Language;
}

type LayerPanelTab = 'curve' | 'housing' | 'biosecurity';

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

export const LayerEngineeringPanel: React.FC<LayerEngineeringPanelProps> = ({ input, lang }) => {
  const [activeTab, setActiveTab] = useState<LayerPanelTab>('curve');

  const count = Math.max(1, parseInt(normalizeDigits(input.count), 10) || 1);
  const rawWeight = Math.max(0.03, parseFloat(normalizeDigits(input.weight)) || 1.8);
  const weightKg = input.weightUnit === 'lb' ? rawWeight * 0.45359237 : rawWeight;
  const ageDays = parseInt(normalizeDigits(input.age), 10);
  const ambientTempC = parseFloat(normalizeDigits(input.ambientTemp || ''));
  const layRatePct = parseFloat(normalizeDigits(input.productionYield || ''));

  const metrics = useMemo(
    () =>
      computeLayerEngineeringMetrics({
        ageDays: !isNaN(ageDays) && ageDays > 0 ? ageDays : undefined,
        weightKg,
        count,
        ambientTempC: !isNaN(ambientTempC) ? ambientTempC : undefined,
        layRatePct: !isNaN(layRatePct) && layRatePct > 0 ? layRatePct : undefined,
        lang,
      }),
    [ageDays, weightKg, count, ambientTempC, layRatePct, lang]
  );

  // SVG Dual Curve dimensions
  const svgW = 640;
  const svgH = 220;
  const padL = 42;
  const padR = 42;
  const padT = 18;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const xForWeek = (w: number) => padL + ((w - 1) / (90 - 1)) * plotW;
  const yForWeightG = (g: number) => padT + plotH - (Math.min(2200, Math.max(0, g)) / 2200) * plotH;
  const yForLayPct = (p: number) => padT + plotH - (Math.min(100, Math.max(0, p)) / 100) * plotH;

  const weightPath = ISA_BROWN_WEEKLY_CURVE.map(
    (pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xForWeek(pt.week).toFixed(1)} ${yForWeightG(pt.bodyWeightG).toFixed(1)}`
  ).join(' ');

  const layPath = ISA_BROWN_WEEKLY_CURVE.map(
    (pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xForWeek(pt.week).toFixed(1)} ${yForLayPct(pt.layPct).toFixed(1)}`
  ).join(' ');

  const currentX = xForWeek(metrics.weekAge);
  const currentStdY = yForWeightG(metrics.targetBodyWeightG);
  const currentActualY = yForWeightG(metrics.actualBodyWeightG);

  const isDeviationWarning = Math.abs(metrics.weightDeviationPct) > 8;

  return (
    <section
      id="layer-standards-engineering-panel"
      aria-label={pick(lang, 'لوحة معايير ISA Brown وITELV والأمن الحيوي', 'ISA Brown, ITELV & Biosecurity Panel')}
      className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5"
    >
      {/* Header & Single-Line Segmented Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
            <span>{pick(lang, 'مرجع ISA Brown التجاري', 'ISA Brown Guide', 'Guide ISA Brown', 'Guía ISA Brown', 'ISA Brown Leitfaden', 'ISA褐壳蛋鸡标准')}</span>
            <span aria-hidden="true">·</span>
            <span>{pick(lang, 'معهد ITELV للأقفاص', 'ITELV Cage Norms', 'Normes ITELV', 'Normas ITELV', 'ITELV-Käfignorm', 'ITELV笼养规范')}</span>
            <span aria-hidden="true">·</span>
            <span>{pick(lang, 'الوقاية والتحصين', 'Biosecurity & Vaccines', 'Biosécurité', 'Bioseguridad', 'Biosicherheit', '生物安全')}</span>
          </div>
          <h3 className="text-base font-bold text-slate-900">
            {pick(
              lang,
              'لوحة قياس الأداء والمباني والأمن الحيوي للدجاج البياض',
              'Layer Performance, Housing & Biosecurity Telemetry',
              'Tableau Technique Ponte, Cages & Biosécurité',
              'Panel Técnico de Postura, Jaulas y Bioseguridad',
              'Legeleistungs-, Stall- & Biosicherheits-Cockpit',
              '蛋鸡生产性能、笼舍工程与生物安全面板'
            )}
          </h3>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0 overflow-x-auto max-w-full">
          <button
            type="button"
            id="layer-tab-curve"
            onClick={() => setActiveTab('curve')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'curve'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'منحنى السلالة', 'ISA Curve', 'Courbe ISA', 'Curva ISA', 'ISA-Kurve', '生产曲线')}
          </button>
          <button
            type="button"
            id="layer-tab-housing"
            onClick={() => setActiveTab('housing')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'housing'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'الأقفاص والبيئة ITELV', 'ITELV Housing', 'Cages ITELV', 'Jaulas ITELV', 'Stall & Käfige', '笼舍通风')}
          </button>
          <button
            type="button"
            id="layer-tab-biosecurity"
            onClick={() => setActiveTab('biosecurity')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'biosecurity'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'الأمراض والتحصين', 'Biosecurity', 'Biosécurité', 'Bioseguridad', 'Biosicherheit', '疫病防控')}
          </button>
        </div>
      </div>

      {/* Top 4 Precision Telemetry Readouts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500">
            {pick(lang, `الوزن القياسي (أسبوع ${metrics.weekAge})`, `Std Weight (Week ${metrics.weekAge})`, `Poids Cible (Sem. ${metrics.weekAge})`, `Peso Meta (Sem. ${metrics.weekAge})`, `Zielgewicht (Wo. ${metrics.weekAge})`, `第${metrics.weekAge}周标准体重`)}
          </div>
          <div className="text-xl font-bold text-slate-900 font-mono tabular-nums">
            {formatNum(metrics.targetBodyWeightG, 0)}{' '}
            <span className="text-xs font-normal text-slate-500">g</span>
          </div>
          <div className={`text-[11px] font-mono tabular-nums font-semibold ${isDeviationWarning ? 'text-amber-700' : 'text-emerald-700'}`}>
            {pick(lang, 'الفعلي:', 'Actual:', 'Réel:', 'Real:', 'Ist:', '实测:')} {metrics.actualBodyWeightG}g ({metrics.weightDeviationPct > 0 ? '+' : ''}{metrics.weightDeviationPct}%)
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
            <Egg className="size-3 text-amber-600 shrink-0" />
            <span>{pick(lang, 'إنتاج البيض المتوقع', 'Expected Lay Output', 'Ponte Attendue', 'Postura Esperada', 'Erwartete Legerate', '参考产蛋能力')}</span>
          </div>
          <div className="text-xl font-bold text-slate-900 font-mono tabular-nums">
            {formatNum(metrics.effectiveLayPct, 1)}{' '}
            <span className="text-xs font-normal text-slate-500">%</span>
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">
            ~{metrics.estimatedDailyEggs.toLocaleString()} {pick(lang, 'بيضة/يوم', 'eggs/day', 'œufs/j', 'huevos/d', 'Eier/Tag', '枚/天')}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
            <Sun className="size-3 text-sky-600 shrink-0" />
            <span>{pick(lang, 'الإضاءة والكالسيوم', 'Photoperiod & Ca', 'Lumière & Calcium', 'Luz y Calcio', 'Licht & Kalzium', '光照与钙需求')}</span>
          </div>
          <div className="text-xl font-bold text-slate-900 font-mono tabular-nums">
            {metrics.targetLightHours}h{' '}
            <span className="text-xs font-normal text-slate-500">@ {metrics.targetLightLux} lux</span>
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">
            Ca {metrics.targetCalciumPct}% ({metrics.coarseCalciumSharePct}% {pick(lang, 'خشن ليلاً', 'coarse PM', 'grossier soir', 'grueso PM', 'grob abends', '晚间粗钙')})
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
            <Wind className="size-3 text-emerald-600 shrink-0" />
            <span>{pick(lang, 'مساحة الأقفاص (ITELV)', 'ITELV Cage Space', 'Surface Cages ITELV', 'Área Jaulas ITELV', 'ITELV-Käfigfläche', 'ITELV 笼底面积')}</span>
          </div>
          <div className="text-xl font-bold text-slate-900 font-mono tabular-nums">
            {formatNum(metrics.cageAreaTotalSqm, 1)}{' '}
            <span className="text-xs font-normal text-slate-500">m²</span>
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">
            {metrics.cageAreaCm2PerHen} cm²/{pick(lang, 'طائر', 'hen', 'poule', 'ave', 'Huhn', '只')} · {metrics.feederLengthTotalM}m {pick(lang, 'معالف', 'feeder', 'mangeoire', 'comedero', 'Trog', '料槽')}
          </div>
        </div>
      </div>

      {/* Tab 1: ISA Brown Standard Curve & Weekly Reference Table */}
      {activeTab === 'curve' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                <Activity className="size-3.5 text-emerald-600 shrink-0" />
                <span>
                  {pick(
                    lang,
                    `منحنى ISA Brown القياسي (الأسبوع 1–90) — المرحلة الحالية: ${metrics.phaseName}`,
                    `ISA Brown Trajectory (Weeks 1–90) — Current: ${metrics.phaseName}`,
                    `Courbe ISA Brown (Semaines 1–90) — ${metrics.phaseName}`,
                    `Curva ISA Brown (Semanas 1–90) — ${metrics.phaseName}`,
                    `ISA Brown Kurve (Woche 1–90) — ${metrics.phaseName}`,
                    `ISA Brown 标准曲线（1–90周）— ${metrics.phaseName}`
                  )}
                </span>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono">
                <span className="text-emerald-700 font-semibold">― {pick(lang, 'الوزن القياسي (g)', 'Std Weight (g)')}</span>
                <span className="text-amber-600 font-semibold">― {pick(lang, 'إنتاج البيض (%)', 'Egg Lay (%)')}</span>
                <span className="text-sky-700 font-semibold">● {pick(lang, 'قطيعك', 'Your Flock')}</span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[460px] h-auto select-none">
                {/* Horizontal grid lines */}
                {[0, 25, 50, 75, 100].map((pct) => {
                  const y = yForLayPct(pct);
                  return (
                    <g key={pct}>
                      <line x1={padL} y1={y} x2={svgW - padR} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                      <text x={svgW - padR + 5} y={y + 3} fontSize="9" fill="#d97706" fontFamily="monospace">
                        {pct}%
                      </text>
                      <text x={padL - 5} y={y + 3} fontSize="9" fill="#059669" textAnchor="end" fontFamily="monospace">
                        {Math.round((pct / 100) * 2200)}g
                      </text>
                    </g>
                  );
                })}

                {/* Week ticks */}
                {[1, 10, 18, 25, 40, 60, 80, 90].map((wk) => (
                  <text key={wk} x={xForWeek(wk)} y={svgH - 8} fontSize="9" fill="#64748b" textAnchor="middle" fontFamily="monospace">
                    W{wk}
                  </text>
                ))}

                {/* Curves */}
                <path d={weightPath} fill="none" stroke="#059669" strokeWidth="2.2" />
                <path d={layPath} fill="none" stroke="#d97706" strokeWidth="2.2" />

                {/* Current flock age vertical line & points */}
                <line x1={currentX} y1={padT} x2={currentX} y2={padT + plotH} stroke="#0284c7" strokeDasharray="3 3" strokeWidth="1.2" />
                <circle cx={currentX} cy={currentStdY} r="4" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx={currentX} cy={currentActualY} r="4.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          {/* Weekly Reference Milestones Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-xs text-start border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <th className="py-2 px-3 text-start">{pick(lang, 'الأسبوع', 'Week', 'Sem.', 'Sem.', 'Woche', '周龄')}</th>
                  <th className="py-2 px-3 text-start">{pick(lang, 'الوزن القياسي', 'Body Wt', 'Poids', 'Peso', 'Gewicht', '标准体重')}</th>
                  <th className="py-2 px-3 text-start">{pick(lang, 'العلف (جم/طائر)', 'Feed g/day', 'Aliment/j', 'Pienso/d', 'Futter/Tag', '采食克/天')}</th>
                  <th className="py-2 px-3 text-start">{pick(lang, 'نسبة البيض', 'Lay %', 'Ponte %', 'Postura %', 'Legerate', '产蛋率')}</th>
                  <th className="py-2 px-3 text-start">{pick(lang, 'الإضاءة', 'Light', 'Lumière', 'Luz', 'Licht', '光照')}</th>
                  <th className="py-2 px-3 text-start">{pick(lang, 'الكالسيوم', 'Calcium', 'Calcium', 'Calcio', 'Kalzium', '钙%')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {ISA_BROWN_WEEKLY_CURVE.filter((pt) => [1, 6, 12, 17, 20, 25, 40, 65, 80].includes(pt.week)).map((pt) => {
                  const isNear = Math.abs(pt.week - metrics.weekAge) <= 3;
                  return (
                    <tr key={pt.week} className={isNear ? 'bg-emerald-50/70 font-semibold text-slate-900' : 'text-slate-700'}>
                      <td className="py-2 px-3">W{pt.week}</td>
                      <td className="py-2 px-3">{pt.bodyWeightG} g</td>
                      <td className="py-2 px-3">{pt.feedIntakeGDay} g</td>
                      <td className="py-2 px-3">{pt.layPct}%</td>
                      <td className="py-2 px-3">{pt.lightHours}h ({pt.lightLux} lx)</td>
                      <td className="py-2 px-3">{pt.calciumPct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: ITELV Housing, Cage Density, Ventilation & Climate */}
      {activeTab === 'housing' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Wind className="size-4 text-emerald-600 shrink-0" />
                <span>{pick(lang, 'معايير الأقفاص والمعالف (دليل ITELV)', 'Battery Cage & Equipment Norms (ITELV)')}</span>
              </div>
              <div className="divide-y divide-slate-100 font-mono tabular-nums">
                <div className="py-1.5 flex justify-between">
                  <span className="font-sans text-slate-600">{pick(lang, 'المساحة الأرضية للقفص/دجاجة', 'Cage area per bird')}</span>
                  <span className="font-bold text-slate-900">{metrics.cageAreaCm2PerHen} cm² → {metrics.cageAreaTotalSqm} m²</span>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="font-sans text-slate-600">{pick(lang, 'طول المعلف الخطي المطلوب', 'Linear feeder trough space')}</span>
                  <span className="font-bold text-slate-900">{metrics.feederCmPerHen} cm → {metrics.feederLengthTotalM} m</span>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="font-sans text-slate-600">{pick(lang, 'حلمات الشرب (Nipples 1:8)', 'Water nipple drinkers (1:8)')}</span>
                  <span className="font-bold text-slate-900">{metrics.nippleDrinkersCount} nipples</span>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="font-sans text-slate-600">{pick(lang, 'التهوية الدنيا شتاءً ↔ القصوى صيفاً', 'Ventilation (Min Winter ↔ Max Summer)')}</span>
                  <span className="font-bold text-emerald-700">{metrics.ventilationMinM3h.toLocaleString()} – {metrics.ventilationMaxM3h.toLocaleString()} m³/h</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Thermometer className="size-4 text-amber-600 shrink-0" />
                <span>{pick(lang, 'المناخ الداخلي وبرامج الإضاءة والوقاية الحرارية', 'Thermal Comfort, Humidity & Lighting Control')}</span>
              </div>
              <div className="divide-y divide-slate-100 font-mono tabular-nums">
                <div className="py-1.5 flex justify-between">
                  <span className="font-sans text-slate-600">{pick(lang, 'الحرارة المثلى للإنتاج', 'Optimal Laying Temperature')}</span>
                  <span className="font-bold text-slate-900">{metrics.idealTempRange}</span>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="font-sans text-slate-600">{pick(lang, 'الرطوبة النسبية الموصى بها', 'Recommended Relative Humidity')}</span>
                  <span className="font-bold text-slate-900">{metrics.idealRhRange}</span>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="font-sans text-slate-600">{pick(lang, 'برنامج الإضاءة للمرحلة الحالية', 'Current Stage Photoperiod')}</span>
                  <span className="font-bold text-sky-700">{metrics.targetLightHours}h @ {metrics.targetLightLux} lux</span>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="font-sans text-slate-600">{pick(lang, 'توزيع الكالسيوم اليومي', 'Evening Coarse Calcium Ratio')}</span>
                  <span className="font-bold text-amber-700">{metrics.targetCalciumPct}% Ca ({metrics.coarseCalciumSharePct}% PM grit)</span>
                </div>
              </div>
            </div>
          </div>

          {metrics.heatStressAlert && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
              <AlertTriangle className="size-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">
                  {pick(lang, 'تنبيه الإجهاد الحراري (>27°م) — توصية التغذية الليلية:', 'Heat Stress Protocol (>27°C) — Midnight Feeding Triggered:')}
                </div>
                <p className="mt-0.5 leading-relaxed text-amber-900">
                  {pick(
                    lang,
                    'عند ارتفاع الحرارة فوق 27°م يقل استهلاك العلف وتضعف القشرة؛ شغّل التبريد/التهوية القصوى، واضف إضاءة ليلية 1.5 ساعة منتصف الليل لتناول 60% من العلف مع الكالسيوم الخشن.',
                    'Above 27°C intake drops and shells thin; run maximum air velocity/cooling pads, offer 1.5h midnight lighting for extra coarse-calcium intake, and avoid daytime feeding during peak heat.'
                  )}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Poultry Diseases Early Warning & Layer Vaccination Reference */}
      {activeTab === 'biosecurity' && (
        <div className="space-y-4 text-xs">
          <div className="space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-rose-600 shrink-0" />
              <span>
                {pick(
                  lang,
                  'المؤشرات المبكرة للأمراض وإجراءات الأمن الحيوي (مرجع أمراض الدواجن)',
                  'Early Behavioral Warning Signs & Biosecurity Triage'
                )}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {LAYER_EARLY_WARNING_SIGNALS.map((item, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 space-y-1">
                  <div className="font-bold text-rose-900">{item.signal[lang] || item.signal.en}</div>
                  <div className="text-slate-700 leading-relaxed">{item.possibleCause[lang] || item.possibleCause.en}</div>
                  <div className="text-emerald-800 font-medium pt-0.5">
                    {pick(lang, 'الفحص الفوري:', 'Immediate check:')} {item.immediateCheck[lang] || item.immediateCheck.en}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <Syringe className="size-4 text-emerald-700 shrink-0" />
              <span>
                {pick(
                  lang,
                  'خريطة التحصين القياسية لدجاج البيض (تُضبط مع الطبيب البيطري حسب وبائية المنطقة)',
                  'Standard Layer Vaccination Roadmap (Verify with Regional Poultry Veterinarian)'
                )}
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-start border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <th className="py-2 px-3 text-start">{pick(lang, 'العمر', 'Age')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'اللقاح', 'Vaccine')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'طريقة الإعطاء', 'Route')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'الهدف الوقائي', 'Target Protection')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {LAYER_VACCINATION_MILESTONES.map((v, i) => (
                    <tr key={i} className="text-slate-700">
                      <td className="py-2 px-3 font-semibold text-slate-900 whitespace-nowrap">{v.ageLabel[lang] || v.ageLabel.en}</td>
                      <td className="py-2 px-3 font-semibold text-emerald-800">{v.vaccine[lang] || v.vaccine.en}</td>
                      <td className="py-2 px-3">{v.route[lang] || v.route.en}</td>
                      <td className="py-2 px-3">{v.purpose[lang] || v.purpose.en}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
