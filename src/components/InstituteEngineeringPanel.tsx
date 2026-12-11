import React, { useMemo, useState } from 'react';
import {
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
  computeInstituteTechnicalMetrics,
  InstituteSupportedSpeciesId,
} from '../data/instituteTechnicalStandards';
import { normalizeDigits } from '../utils/translations';

interface InstituteEngineeringPanelProps {
  speciesId: InstituteSupportedSpeciesId;
  input: CalculationInput;
  lang: Language;
}

type InstituteTab = 'facility' | 'protocol' | 'quality';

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

export const InstituteEngineeringPanel: React.FC<InstituteEngineeringPanelProps> = ({
  speciesId,
  input,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<InstituteTab>('facility');

  const count = Math.max(1, parseInt(normalizeDigits(input.count), 10) || 1);
  const rawWeight = Math.max(0.03, parseFloat(normalizeDigits(input.weight)) || 1.0);
  const weightKg = input.weightUnit === 'lb' ? rawWeight * 0.45359237 : rawWeight;
  const ageDays = parseInt(normalizeDigits(input.age), 10);
  const ambientTempC = parseFloat(normalizeDigits(input.ambientTemp || ''));

  const metrics = useMemo(
    () =>
      computeInstituteTechnicalMetrics({
        speciesId,
        weightKg,
        count,
        ageDays: !isNaN(ageDays) && ageDays > 0 ? ageDays : undefined,
        ambientTempC: !isNaN(ambientTempC) ? ambientTempC : undefined,
        lang,
      }),
    [speciesId, weightKg, count, ageDays, ambientTempC, lang]
  );

  return (
    <section
      id="institute-technical-engineering-panel"
      aria-label={metrics.instituteSourceTitle}
      className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5"
    >
      {/* Header & Single-Line Segmented Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
            <span>{metrics.instituteSourceTitle}</span>
            <span aria-hidden="true">·</span>
            <span>
              {pick(
                lang,
                'أدلة المعاهد الرسمية والبحثية',
                'Official Institute & Research Benchmarks',
                'Guides Techniques Officiels',
                'Guías Técnicas Oficiales',
                'Offizielle Fachnormen',
                '官方研究机构技术规范'
              )}
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900">{metrics.stageTitle}</h3>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0 overflow-x-auto max-w-full">
          <button
            type="button"
            id="institute-tab-facility"
            onClick={() => setActiveTab('facility')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'facility'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'الأحواض والمنشآت', 'Facility & Sizing', 'Infrastructures', 'Instalaciones', 'Anlagenbau', '设施与规格')}
          </button>
          <button
            type="button"
            id="institute-tab-protocol"
            onClick={() => setActiveTab('protocol')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'protocol'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'المسار التقني', 'Technical Protocol', 'Itinéraire Technique', 'Protocolo Técnico', 'Verfahrensplan', '技术规程')}
          </button>
          <button
            type="button"
            id="institute-tab-quality"
            onClick={() => setActiveTab('quality')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'quality'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(lang, 'الجودة والوقاية', 'Quality & Hygiene', 'Qualité & Prévention', 'Calidad y Control', 'Qualität & Schutz', '品控与防控')}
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

      {/* Thermal or Quality Alert */}
      {metrics.alertTriggered && metrics.alertBody && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
          <AlertTriangle className="size-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            {metrics.alertTitle && <div className="font-bold">{metrics.alertTitle}</div>}
            <p className="mt-0.5 leading-relaxed text-amber-900">{metrics.alertBody}</p>
          </div>
        </div>
      )}

      {/* Tab 1: Facility Sizing & Equipment */}
      {activeTab === 'facility' && (
        <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <Building2 className="size-4 text-emerald-600 shrink-0" />
            <span>
              {pick(
                lang,
                'تخطيط الأحواض أو المساحات والتجهيزات القياسية',
                'Standard Basin, Acreage & Facility Sizing Specs',
                'Dimensionnement des Bassins, Parcelles & Équipements',
                'Dimensionamiento de Estanques, Parcelas y Equipos',
                'Becken-, Flächen- & Anlagenbemessung',
                '池塘、田块与设施标准尺寸'
              )}
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {metrics.facilitySpecs.map((row, idx) => (
              <div key={idx} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-600">{row.label}</span>
                <span className="font-bold text-slate-900 font-mono tabular-nums">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Technical Itinerary & Protocols */}
      {activeTab === 'protocol' && (
        <div className="space-y-4 text-xs">
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <ClipboardCheck className="size-4 text-sky-600 shrink-0" />
              <span>
                {pick(
                  lang,
                  'المسار التقني الموصى به (Itinéraire Technique)',
                  'Recommended Technical Protocol & Operational Benchmarks',
                  'Itinéraire Technique et Protocoles Opérationnels',
                  'Itinerario Técnico y Protocolos Operativos',
                  'Technischer Ablaufplan & Betriebsparameter',
                  '标准技术规程与工艺参数'
                )}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {metrics.protocolSpecs.map((row, idx) => (
                <div key={idx} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-slate-600">{row.label}</span>
                  <span className="font-bold text-slate-900 font-mono tabular-nums">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 flex items-start gap-2.5 text-slate-700">
            <Thermometer className="size-4 text-emerald-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {pick(
                lang,
                'حدّث درجة الحرارة في الحاسبة أعلاه لمحاكاة عتبات الخطر الحرارية والتشغيلية لحظياً حسب دليل المعهد.',
                'Update the temperature field above to simulate thermal thresholds, water DO bounds, or cold-extraction limits in real time.',
                'Modifiez la température ci-dessus pour tester en temps réel les alertes thermiques et limites de qualité.',
                'Actualice la temperatura arriba para simular alertas térmicas, oxígeno o límite de extracción en frío.',
                'Ändern Sie die Temperatur oben, um thermische Grenzwerte und Qualitätsalarme live zu prüfen.',
                '修改上方温度输入栏，即可实时模拟温度阈值、溶氧下限及冷榨温控预警。'
              )}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Quality Control, Early Warnings & Hygiene Roadmap */}
      {activeTab === 'quality' && (
        <div className="space-y-4 text-xs">
          <div className="space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-rose-600 shrink-0" />
              <span>
                {pick(
                  lang,
                  'المؤشرات المبكرة للخلل التشغيلي والأمراض أو الفساد',
                  'Early Operational, Phytosanitary & Quality Warning Signals',
                  'Signes Précoces de Dérive, Maladies ou Altération',
                  'Señales Tempranas de Alerta Sanitaria o de Calidad',
                  'Frühwarnsignale für Qualität, Wasser & Pflanzenschutz',
                  '早期水质、病害与品质偏差预警'
                )}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {metrics.warnings.map((w, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 space-y-1">
                  <div className="font-bold text-rose-900">{w.signal}</div>
                  <div className="text-slate-700 leading-relaxed">{w.cause}</div>
                  <div className="text-emerald-800 font-medium pt-0.5">
                    {pick(lang, 'الإجراء الفوري:', 'Immediate action:', 'Action:', 'Acción:', 'Sofortmaßnahme:', '立即处理:')} {w.action}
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
                  'جدول المتابعة الدورية وضبط الجودة والوقاية',
                  'Periodic Inspection, Quality & Sanitation Roadmap',
                  'Calendrier de Suivi, Qualité & Prévention',
                  'Calendario de Seguimiento, Calidad y Prevención',
                  'Prüf-, Qualitäts- & Hygieneplan',
                  '周期检查、品控与卫生规程表'
                )}
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-start border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <th className="py-2 px-3 text-start">{pick(lang, 'التوقيت', 'Timing', 'Fréquence', 'Momento', 'Zeitpunkt', '频次')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'الاختبار / التدخل', 'Check / Control', 'Contrôle', 'Control', 'Kontrolle', '监测项目')}</th>
                    <th className="py-2 px-3 text-start">{pick(lang, 'المعيار التطبيقي', 'Details', 'Détails', 'Detalles', 'Hinweise', '应用说明')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {metrics.qualityRoadmap.map((step, idx) => (
                    <tr key={idx} className="text-slate-700">
                      <td className="py-2 px-3 font-semibold text-slate-900 whitespace-nowrap">{step.timing}</td>
                      <td className="py-2 px-3 font-semibold text-emerald-800">{step.control}</td>
                      <td className="py-2 px-3">{step.details}</td>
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
                'مرجع إرشادي مستند لأدلة المعاهد العمومية والبحثية (CNRDPA، ITGC، ITAFV، ITDAS، ICARDA، IOC، FAO). التزم بالتحاليل المخبرية وإرشادات المهندس الزراعي أو الطبيب البيطري المختص في منطقتك.',
                'Reference benchmarks synthesized from CNRDPA, ITGC, ITAFV, ITDAS, ICARDA, IOC & FAO technical guides. Always confirm lab assays and treatments with certified local agronomists or veterinarians.',
                'Repères techniques issus des manuels publics (CNRDPA, ITGC, ITAFV, ITDAS, ICARDA, COI, FAO). Confirmez toujours vos analyses avec un agronome ou vétérinaire agréé.',
                'Parámetros basados en manuales públicos (CNRDPA, ITGC, ITAFV, ITDAS, ICARDA, COI, FAO). Confirme análisis con agrónomos o veterinarios certificados.',
                'Richtwerte basierend auf öffentlichen Fachinstituten (CNRDPA, ITGC, ITAFV, ITDAS, ICARDA, IOC, FAO). Laborwerte stets mit Fachberatern abstimmen.',
                '技术标准整理自 CNRDPA、ITGC、ITAFV、ITDAS、ICARDA、IOC 及 FAO 公开技术指南；检测与防控方案请结合当地农艺师或兽医指导执行。'
              )}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
