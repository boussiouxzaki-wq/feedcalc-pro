import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Building2,
  ClipboardCheck,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Thermometer,
} from 'lucide-react';
import { CalculationInput, Language } from '../types';
import {
  BROILER_ITELV_CURVE,
  computeItelvLivestockMetrics,
  ItelvSupportedSpeciesId,
} from '../data/itelvLivestockStandards';
import { normalizeDigits } from '../utils/translations';

interface ItelvEngineeringPanelProps {
  speciesId: ItelvSupportedSpeciesId;
  input: CalculationInput;
  lang: Language;
}

type ItelvTab = 'housing' | 'management' | 'biosecurity';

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

export const ItelvEngineeringPanel: React.FC<ItelvEngineeringPanelProps> = ({
  speciesId,
  input,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<ItelvTab>('housing');

  const count = Math.max(1, parseInt(normalizeDigits(input.count), 10) || 1);
  const rawWeight = Math.max(0.03, parseFloat(normalizeDigits(input.weight)) || 1.0);
  const weightKg = input.weightUnit === 'lb' ? rawWeight * 0.45359237 : rawWeight;
  const ageDays = parseInt(normalizeDigits(input.age), 10);
  const ambientTempC = parseFloat(normalizeDigits(input.ambientTemp || ''));

  const metrics = useMemo(
    () =>
      computeItelvLivestockMetrics({
        speciesId,
        weightKg,
        count,
        ageDays: !isNaN(ageDays) && ageDays > 0 ? ageDays : undefined,
        ambientTempC: !isNaN(ambientTempC) ? ambientTempC : undefined,
        lang,
      }),
    [speciesId, weightKg, count, ageDays, ambientTempC, lang]
  );

  // Broiler D1-D42 SVG curve coordinates
  const svgW = 640;
  const svgH = 200;
  const padL = 44;
  const padR = 40;
  const padT = 18;
  const padB = 28;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const xForDay = (d: number) => padL + ((Math.min(42, Math.max(1, d)) - 1) / 41) * plotW;
  const yForWeightG = (g: number) => padT + plotH - (Math.min(3000, Math.max(0, g)) / 3000) * plotH;
  const yForTemp = (t: number) => padT + plotH - ((Math.min(36, Math.max(16, t)) - 16) / 20) * plotH;

  const broilerWtPath = BROILER_ITELV_CURVE.map(
    (pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xForDay(pt.day).toFixed(1)} ${yForWeightG(pt.weightG).toFixed(1)}`
  ).join(' ');

  const broilerTempPath = BROILER_ITELV_CURVE.map(
    (pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xForDay(pt.day).toFixed(1)} ${yForTemp(pt.targetTempC).toFixed(1)}`
  ).join(' ');

  return (
    <section
      id="itelv-livestock-engineering-panel"
      aria-label={metrics.guideSourceTitle}
      className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5"
    >
      {/* Header & Single-Line Segmented Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
            <span>{metrics.guideSourceTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{pick(lang, 'المعايير التقنية والأمن الحيوي', 'Technical Norms & Biosecurity', 'Normes Techniques', 'Normas Técnicas', 'Technische Normen', '技术与生物安全规范')}</span>
          </div>
          <h3 className="text-base font-bold text-slate-900">{metrics.stageTitle}</h3>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0 overflow-x-auto max-w-full">
          <button
            type="button"
            id="itelv-tab-housing"
            onClick={() => setActiveTab('housing')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'housing'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'المبنى والكثافة ITELV', 'ITELV Housing', 'Bâtiment ITELV', 'Nave ITELV', 'Stall & Dichte', '棚舍与密度')}
          </button>
          <button
            type="button"
            id="itelv-tab-management"
            onClick={() => setActiveTab('management')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'management'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'الإدارة والمناخ', 'Management & Climate', 'Conduite & Climat', 'Manejo y Clima', 'Steuerung & Klima', '管理与环境')}
          </button>
          <button
            type="button"
            id="itelv-tab-biosecurity"
            onClick={() => setActiveTab('biosecurity')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'biosecurity'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'الأمراض والوقاية', 'Biosecurity', 'Biosécurité', 'Bioseguridad', 'Biosicherheit', '疫病防控')}
          </button>
        </div>
      </div>

      {/* Top 4 Precision Telemetry Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500">{metrics.kpi1Label}</div>
          <div className="text-lg font-bold text-slate-900 font-mono tabular-nums">{metrics.kpi1Value}</div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">{metrics.kpi1Sub}</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500">{metrics.kpi2Label}</div>
          <div className="text-lg font-bold text-slate-900 font-mono tabular-nums">{metrics.kpi2Value}</div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">{metrics.kpi2Sub}</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500">{metrics.kpi3Label}</div>
          <div className="text-lg font-bold text-slate-900 font-mono tabular-nums">{metrics.kpi3Value}</div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">{metrics.kpi3Sub}</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
          <div className="text-[11px] font-medium text-slate-500">{metrics.kpi4Label}</div>
          <div className="text-lg font-bold text-slate-900 font-mono tabular-nums">{metrics.kpi4Value}</div>
          <div className="text-[11px] font-mono tabular-nums text-slate-600">{metrics.kpi4Sub}</div>
        </div>
      </div>

      {/* Heat Stress Banner if triggered */}
      {metrics.heatStressAlert && metrics.heatAlertBody && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
          <AlertTriangle className="size-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            {metrics.heatAlertTitle && <div className="font-bold">{metrics.heatAlertTitle}</div>}
            <p className="mt-0.5 leading-relaxed text-amber-900">{metrics.heatAlertBody}</p>
          </div>
        </div>
      )}

      {/* Tab 1: Housing, Density & Sizing (plus Broiler D1-D42 SVG Curve) */}
      {activeTab === 'housing' && (
        <div className="space-y-4">
          {speciesId === 'broiler' &&
            typeof metrics.broilerCurveDay === 'number' &&
            typeof metrics.broilerStdWeightG === 'number' &&
            typeof metrics.broilerActualWeightG === 'number' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <Activity className="size-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {pick(
                        lang,
                        `منحنى نمو وحرارة التسمين (يوم 1–42) — اليوم الحالي: ${metrics.broilerCurveDay}`,
                        `Broiler Growth & Thermal Step-Down Curve (D1–D42) — Day ${metrics.broilerCurveDay}`,
                        `Courbe Croissance & Température (J1–J42) — J${metrics.broilerCurveDay}`,
                        `Curva Crecimiento y Temp. (D1–D42) — Día ${metrics.broilerCurveDay}`,
                        `Wachstums- & Temperaturkurve (Tag 1–42) — Tag ${metrics.broilerCurveDay}`,
                        `肉鸡生长与降温曲线（1–42天）— 当前第 ${metrics.broilerCurveDay} 天`
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] font-mono">
                    <span className="text-emerald-700 font-semibold">― {pick(lang, 'الوزن القياسي (g)', 'Std Weight (g)', 'Poids cible', 'Peso meta', 'Sollgewicht', '标准体重')}</span>
                    <span className="text-amber-600 font-semibold">― {pick(lang, 'حرارة العنبر (°C)', 'Target Temp (°C)', 'Température (°C)', 'Temp. (°C)', 'Temp. (°C)', '目标舍温')}</span>
                    <span className="text-sky-700 font-semibold">● {pick(lang, 'وزنك', 'Actual', 'Réel', 'Real', 'Ist', '实测')}</span>
                  </div>
                </div>

                <div className="w-full overflow-x-auto">
                  <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[460px] h-auto select-none">
                    {[0, 750, 1500, 2250, 3000].map((wt, i) => {
                      const y = yForWeightG(wt);
                      const tempLabel = 16 + i * 5;
                      return (
                        <g key={wt}>
                          <line x1={padL} y1={y} x2={svgW - padR} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                          <text x={padL - 5} y={y + 3} fontSize="9" fill="#059669" textAnchor="end" fontFamily="monospace">
                            {wt}g
                          </text>
                          <text x={svgW - padR + 5} y={y + 3} fontSize="9" fill="#d97706" fontFamily="monospace">
                            {tempLabel}°C
                          </text>
                        </g>
                      );
                    })}
                    {[1, 7, 14, 21, 28, 35, 42].map((d) => (
                      <text key={d} x={xForDay(d)} y={svgH - 7} fontSize="9" fill="#64748b" textAnchor="middle" fontFamily="monospace">
                        D{d}
                      </text>
                    ))}
                    <path d={broilerWtPath} fill="none" stroke="#059669" strokeWidth="2.2" />
                    <path d={broilerTempPath} fill="none" stroke="#d97706" strokeWidth="2.0" strokeDasharray="4 3" />
                    <line
                      x1={xForDay(metrics.broilerCurveDay)}
                      y1={padT}
                      x2={xForDay(metrics.broilerCurveDay)}
                      y2={padT + plotH}
                      stroke="#0284c7"
                      strokeDasharray="3 3"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx={xForDay(metrics.broilerCurveDay)}
                      cy={yForWeightG(metrics.broilerStdWeightG)}
                      r="4"
                      fill="#059669"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={xForDay(metrics.broilerCurveDay)}
                      cy={yForWeightG(metrics.broilerActualWeightG)}
                      r="4.5"
                      fill="#0284c7"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>
            )}

          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <Building2 className="size-4 text-emerald-600 shrink-0" />
              <span>
                {pick(
                  lang,
                  'مواصفات المبنى والكثافة والتجهيزات (المعهد التقني ITELV)',
                  'ITELV Building Sizing, Density & Equipment Specifications',
                  'Normes de Bâtiment, Densité et Équipement (ITELV)',
                  'Dimensionamiento de Nave, Densidad y Equipos (ITELV)',
                  'Stallgröße, Besatzdichte & Ausstattung (ITELV)',
                  '棚舍尺寸、饲养密度与设备规范（ITELV）'
                )}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {metrics.housingSpecs.map((row, idx) => (
                <div key={idx} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-slate-600">{row.label}</span>
                  <span className="font-bold text-slate-900 font-mono tabular-nums">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Management, Nutrition & Thermal Protocols */}
      {activeTab === 'management' && (
        <div className="space-y-4 text-xs">
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <ClipboardCheck className="size-4 text-sky-600 shrink-0" />
              <span>
                {pick(
                  lang,
                  'البروتوكولات الفنية للإدارة والتغذية والمناخ',
                  'Technical Husbandry, Feeding & Climate Protocols',
                  'Protocoles Techniques de Conduite, Alimentation & Climat',
                  'Protocolos Técnicos de Manejo, Alimentación y Clima',
                  'Technische Haltungs-, Fütterungs- & Klimaprotokolle',
                  '饲养管理、饲喂与环境控制技术规程'
                )}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {metrics.managementSpecs.map((row, idx) => (
                <div key={idx} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-slate-600">{row.label}</span>
                  <span className="font-bold text-slate-900 font-mono tabular-nums">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {speciesId === 'broiler' && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-start border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <th className="py-2 px-3 text-start">{pick(lang, 'اليوم', 'Day', 'Jour', 'Día', 'Tag', '日龄')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'الوزن القياسي', 'Target Wt', 'Poids', 'Peso', 'Gewicht', '标准体重')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'العلف جم/يوم', 'Feed g/d', 'Aliment/j', 'Pienso/d', 'Futter/Tag', '采食克/天')}</th>
                    <th className="py-2 px-3 text-start">FCR</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'الحرارة', 'Temp', 'Temp.', 'Temp.', 'Temp.', '舍温')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'الإضاءة', 'Light', 'Lumière', 'Luz', 'Licht', '光照')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                  {BROILER_ITELV_CURVE.map((pt) => {
                    const isNear = typeof metrics.broilerCurveDay === 'number' && Math.abs(pt.day - metrics.broilerCurveDay) <= 3;
                    return (
                      <tr key={pt.day} className={isNear ? 'bg-emerald-50/70 font-semibold text-slate-900' : 'text-slate-700'}>
                        <td className="py-2 px-3">D{pt.day}</td>
                        <td className="py-2 px-3">{pt.weightG} g</td>
                        <td className="py-2 px-3">{pt.feedGDay} g</td>
                        <td className="py-2 px-3">{pt.cumFcr}</td>
                        <td className="py-2 px-3">{pt.targetTempC}°C</td>
                        <td className="py-2 px-3">{pt.lightHours}h</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 flex items-start gap-2.5 text-slate-700">
            <Thermometer className="size-4 text-emerald-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {pick(
                lang,
                'أدخل العمر بالأيام ودرجة الحرارة المحيطة في الحقول الاختيارية بالأعلى لتحديث حسابات المساحة، التهوية، وتنبيهات الإجهاد الحراري لحظياً.',
                'Enter animal age (days) and ambient temperature (°C) in the optional inputs above to dynamically calibrate barn sizing, airflow, and heat-stress alerts.',
                'Renseignez l’âge (jours) et la température ambiante (°C) ci-dessus pour ajuster automatiquement le dimensionnement et les alertes thermiques.',
                'Ingrese edad (días) y temperatura ambiente (°C) arriba para calibrar automáticamente densidad, ventilación y alertas de calor.',
                'Geben Sie Alter (Tage) und Temperatur (°C) oben ein, um Stallgröße, Lüftung und Hitzestress-Warnungen dynamisch zu berechnen.',
                '在上方可选栏中输入日龄（天）与环境温度（°C），即可实时校准棚舍面积、通风量及热应激预警。'
              )}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Biosecurity, Early Warnings & Prophylaxis */}
      {activeTab === 'biosecurity' && (
        <div className="space-y-4 text-xs">
          <div className="space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-rose-600 shrink-0" />
              <span>
                {pick(
                  lang,
                  'المؤشرات السلوكية المبكرة للأمراض وإجراءات الفحص الأولي',
                  'Early Disease Warning Signals & Immediate Field Checks',
                  'Signes Précoces de Maladies & Actions Immédiates',
                  'Señales Tempranas de Enfermedad y Acciones Inmediatas',
                  'Frühe Krankheitsanzeichen & Sofortmaßnahmen',
                  '早期疫病预警信号与现场应急措施'
                )}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {metrics.warnings.map((w, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 space-y-1">
                  <div className="font-bold text-rose-900">{w.signal}</div>
                  <div className="text-slate-700 leading-relaxed">{w.cause}</div>
                  <div className="text-emerald-800 font-medium pt-0.5">
                    {pick(lang, 'الإجراء الأولي:', 'Immediate action:', 'Action immédiate:', 'Acción inmediata:', 'Sofortmaßnahme:', '应急处置:')} {w.action}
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
                  'البرنامج الوقائي المرجعي (يُطبق حصراً تحت إشراف الطبيب البيطري)',
                  'Reference Prophylaxis Roadmap (Apply Exclusively Under Veterinary Supervision)',
                  'Calendrier Prophylactique de Référence (Sous Contrôle Vétérinaire)',
                  'Calendario Profiláctico de Referencia (Bajo Supervisión Veterinaria)',
                  'Referenz-Prophylaxeplan (Nur unter tierärztlicher Aufsicht)',
                  '参考免疫与预防规程（须在执业兽医指导下执行）'
                )}
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-start border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <th className="py-2 px-3 text-start">{pick(lang, 'التوقيت', 'Timing', 'Moment', 'Momento', 'Zeitpunkt', '时间节点')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'التدخل الوقائي', 'Intervention', 'Intervention', 'Intervención', 'Maßnahme', '防控项目')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'ملاحظات تطبيقية', 'Notes', 'Notes', 'Notas', 'Hinweise', '要点说明')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {metrics.prophylaxis.map((p, idx) => (
                    <tr key={idx} className="text-slate-700">
                      <td className="py-2 px-3 font-semibold text-slate-900 whitespace-nowrap">{p.timing}</td>
                      <td className="py-2 px-3 font-semibold text-emerald-800">{p.intervention}</td>
                      <td className="py-2 px-3">{p.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 flex items-start gap-2 text-[11px] text-slate-600">
            <Stethoscope className="size-4 text-slate-500 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {pick(
                lang,
                'تنبيه بيطري: الجداول والمؤشرات أعلاه مرجع وقائي وهندسي مستند لأدلة المعهد التقني (ITELV)، ولا تُغني عن التشخيص المخبري أو الوصفة العلاجية من الطبيب البيطري المعتمد بمنطقتك.',
                'Veterinary Notice: These benchmarks follow ITELV husbandry & hygiene manuals for prevention and monitoring; always rely on a licensed veterinarian for clinical diagnosis and prescriptions.',
                'Avis Vétérinaire : Ces repères techniques s’appuient sur les guides ITELV pour la prévention ; consultez toujours un vétérinaire agréé pour tout diagnostic ou traitement.',
                'Aviso Veterinario: Estos parámetros siguen guías técnicas ITELV de prevención; acuda siempre a un veterinario autorizado para diagnóstico clínico y prescripción.',
                'Tierärztlicher Hinweis: Diese Richtwerte basieren auf ITELV-Leitfäden zur Prävention; klinische Diagnosen und Behandlungen erfordern stets einen zugelassenen Tierarzt.',
                '兽医提示：以上指标基于 ITELV 饲养与生物安全指南，仅作预防与监测参考；临床诊断与用药处方请务必咨询当地执业兽医。'
              )}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
