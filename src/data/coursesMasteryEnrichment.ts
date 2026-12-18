import type {
  IconCourse,
  ScientificBenchmark,
  ProjectPhaseChecklist,
  RiskDiagnosticRow,
  ProjectEconomicsProfile,
} from './coursesDataPart1';
import { BLUEPRINTS_LAND_AND_SPECIALTY } from './blueprintsLandAndSpecialty';
import { BLUEPRINTS_AQUATIC_AND_CROPS } from './blueprintsAquaticAndCrops';
import { BLUEPRINTS_AGRO } from './blueprintsAgro';
import { BLUEPRINTS_OFFGRID_AND_KNOWLEDGE } from './blueprintsOffgridAndKnowledge';

export interface CourseProjectBlueprint {
  benchmarks: ScientificBenchmark[];
  checklist: ProjectPhaseChecklist[];
  diagnostics: RiskDiagnosticRow[];
  economics: ProjectEconomicsProfile;
  references: string[];
}

const NEUTRAL_SAFE_FALLBACK: CourseProjectBlueprint = {
  benchmarks: [
    {
      id: 'gen-baseline',
      labelAr: 'المؤشر المرجعي الأساسي للمشروع',
      labelEn: 'Primary Operational Benchmark',
      optimalRange: 'ضمن المدى القياسي المعتمد',
      criticalLimit: 'انحراف > 15% عن المعيار',
      unit: 'مؤشر نوعي',
      noteAr: 'راقب المعايير الكمية الخاصة بهذا النشاط أسبوعياً.',
      noteEn: 'Track the domain-specific quantitative parameters weekly.',
    },
    {
      id: 'gen-quality',
      labelAr: 'جودة المدخلات والرقابة الوقائية',
      labelEn: 'Input Quality & Preventive QC',
      optimalRange: 'فحص قبل كل دورة إنتاج',
      criticalLimit: 'إهمال الفحص الدوري',
      unit: 'دورة',
      noteAr: 'الوقاية المبكرة وتوثيق الدفعات أقل كلفة بـ 5 أضعاف من الإصلاح.',
      noteEn: 'Preventive inspection and batch logs cost 5× less than rework.',
    },
  ],
  checklist: [
    {
      phaseId: 'g-1',
      phaseAr: 'المرحلة 1: دراسة الموقع وتجهيز البنية الأساسية',
      phaseEn: 'Phase 1: Site Readiness & Infrastructure',
      itemsAr: ['تأمين الظروف البيئية والفنية الملائمة للنشاط.', 'تجهيز أدوات القياس المعايرة ووسائل السلامة.', 'فحص التراخيص المحلية وجودة المدخلات الأساسية.'],
      itemsEn: ['Prepare appropriate site and environmental controls.', 'Calibrate measurement tools and safety gear.', 'Verify permits and baseline input quality.'],
    },
    {
      phaseId: 'g-2',
      phaseAr: 'المرحلة 2: الإعداد الدقيق وبدء الدورة',
      phaseEn: 'Phase 2: Precision Setup & Launch',
      itemsAr: ['البدء بنطاق تجريبي مضبوط قبل التوسع الكامل.', 'تطبيق البروتوكول العلمي المحدد لهذا النشاط.', 'تسجيل كل الكميات والتواريخ في دفتر التشغيل.'],
      itemsEn: ['Pilot cleanly at controlled scale before expanding.', 'Follow domain-specific scientific launch protocol.', 'Log quantities and timestamps in operations ledger.'],
    },
    {
      phaseId: 'g-3',
      phaseAr: 'المرحلة 3: المتابعة اليومية والضبط الوقائي',
      phaseEn: 'Phase 3: Daily Monitoring & Preventive Care',
      itemsAr: ['تفقد المؤشرات الحرجة بانتظام والتدخل عند أول انحراف.', 'الحفاظ على النظافة والصيانة الوقائية للمعدات.', 'تحديث السجلات الفنية ومقارنتها بالأهداف.'],
      itemsEn: ['Check critical indicators regularly and act early.', 'Maintain strict hygiene and preventive upkeep.', 'Compare field logs against target benchmarks.'],
    },
    {
      phaseId: 'g-4',
      phaseAr: 'المرحلة 4: التقييم المالي والتطوير المستمر',
      phaseEn: 'Phase 4: Economics & Continuous Improvement',
      itemsAr: ['حساب التكلفة الصافية لكل وحدة منتجة بدقة.', 'تثمين المنتجات الثانوية والمخلفات بأمان.', 'توثيق الدروس المستفادة لتحسين الدورة القادمة.'],
      itemsEn: ['Calculate net unit cost across all expenses.', 'Valorize compatible byproducts safely.', 'Capture lessons learned for the next cycle.'],
    },
  ],
  diagnostics: [
    {
      symptomAr: 'تراجع غير مبرر في الأداء أو الجودة عن المعيار المتوقع',
      symptomEn: 'Unexpected drop in performance or output quality',
      causeAr: 'انحراف أحد المعايير التشغيلية الأساسية أو ضعف جودة المدخلات.',
      causeEn: 'Drift in core operating parameter or degraded input quality.',
      actionAr: 'مراجعة سجل القياسات ومعايرة الأدوات وتصحيح العامل المختل فوراً.',
      actionEn: 'Audit logbook, recalibrate instruments, and correct the drifting variable.',
    },
    {
      symptomAr: 'ارتفاع تكلفة التشغيل مقارنة بالإنتاج الفعلي',
      symptomEn: 'Rising operating cost relative to output',
      causeAr: 'هدر في المدخلات أو غياب الصيانة الوقائية المنتظمة.',
      causeEn: 'Input waste or skipped preventive maintenance.',
      actionAr: 'قياس المردود لكل مرحلة وحصر أكبر بند فاقد ومعالجته.',
      actionEn: 'Measure stage-by-stage yield and eliminate the largest loss driver.',
    },
    {
      symptomAr: 'تكرار نفس الأعطال أو التوقفات في كل دورة',
      symptomEn: 'Recurring faults or bottlenecks each cycle',
      causeAr: 'غياب توثيق الأسباب الجذرية وعدم تحديث قائمة التحقق.',
      causeEn: 'Missing root-cause notes or checklist updates.',
      actionAr: 'توثيق سبب العطل وتعديل خطوة الفحص المسبق لتفادي تكراره.',
      actionEn: 'Document root cause and tighten the pre-launch check.',
    },
  ],
  economics: {
    cycleAr: 'تختلف الدورة الزمنية حسب طبيعة النشاط والمناخ المحلي',
    cycleEn: 'Cycle length depends on activity type and local climate',
    mainCostDriverAr: 'احصر أكبر بندي تكلفة لتحسين هامش الربح مباشرة',
    mainCostDriverEn: 'Focus optimization on the top two operating cost drivers',
    yieldTargetAr: 'مقارنة الإنتاج الفعلي بالمعيار العلمي لهذا النشاط',
    yieldTargetEn: 'Benchmark actual output strictly against this activity’s standard',
    marginTipAr: 'التوثيق المالي الدقيق وإغلاق الفاقد هما أسرع طريق لرفع العائد.',
    marginTipEn: 'Tight unit-cost tracking and waste reduction lift margins fastest.',
  },
  references: ['FAO Technical Manuals & Good Agricultural Practices', 'Regional Agricultural Extension & Research Institutes'],
};

export const ICON_BLUEPRINTS: Record<string, CourseProjectBlueprint> = {
  ...BLUEPRINTS_LAND_AND_SPECIALTY,
  ...BLUEPRINTS_AQUATIC_AND_CROPS,
  ...BLUEPRINTS_AGRO,
  ...BLUEPRINTS_OFFGRID_AND_KNOWLEDGE,
};

export function getCourseProjectBlueprint(course: IconCourse): CourseProjectBlueprint {
  const dedicated = ICON_BLUEPRINTS[course.iconId] ?? NEUTRAL_SAFE_FALLBACK;

  return {
    benchmarks: course.scientificBenchmarks ?? dedicated.benchmarks,
    checklist: course.projectChecklist ?? dedicated.checklist,
    diagnostics: course.riskDiagnostics ?? dedicated.diagnostics,
    economics: course.economicsSummary ?? dedicated.economics,
    references: course.scientificReferences ?? dedicated.references,
  };
}
