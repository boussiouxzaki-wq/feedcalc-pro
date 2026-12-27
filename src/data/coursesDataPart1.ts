export interface CourseConceptNode {
  id: string;
  labelAr: string;
  labelEn: string;
  tagAr: string;
  tagEn: string;
  learnAnythingTopic: string;
}

export interface CourseModule {
  id: string;
  titleAr: string;
  titleEn: string;
  durationMin: number;
  objectiveAr: string;
  objectiveEn: string;
  keyPointsAr: string[];
  keyPointsEn: string[];
  exerciseAr: string;
  exerciseEn: string;
}

export interface CourseQuizQuestion {
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export interface ScientificBenchmark {
  id: string;
  labelAr: string;
  labelEn: string;
  optimalRange: string;
  criticalLimit: string;
  unit: string;
  noteAr: string;
  noteEn: string;
}

export interface ProjectPhaseChecklist {
  phaseId: string;
  phaseAr: string;
  phaseEn: string;
  itemsAr: string[];
  itemsEn: string[];
}

export interface RiskDiagnosticRow {
  symptomAr: string;
  symptomEn: string;
  causeAr: string;
  causeEn: string;
  actionAr: string;
  actionEn: string;
}

export interface ProjectEconomicsProfile {
  cycleAr: string;
  cycleEn: string;
  mainCostDriverAr: string;
  mainCostDriverEn: string;
  yieldTargetAr: string;
  yieldTargetEn: string;
  marginTipAr: string;
  marginTipEn: string;
}

export interface IconCourse {
  iconId: string;
  category: 'land' | 'aquatic' | 'specialty' | 'crops' | 'solar' | 'agro' | 'offgrid' | 'knowledge';
  emoji: string;
  levelAr: string;
  levelEn: string;
  durationMinutes: number;
  learnAnythingSlug: string;
  learnAnythingTitleEn: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  prerequisitesAr: string[];
  prerequisitesEn: string[];
  conceptNodes: CourseConceptNode[];
  modules: CourseModule[];
  quiz: CourseQuizQuestion[];
  scientificBenchmarks?: ScientificBenchmark[];
  projectChecklist?: ProjectPhaseChecklist[];
  riskDiagnostics?: RiskDiagnosticRow[];
  economicsSummary?: ProjectEconomicsProfile;
  scientificReferences?: string[];
}

export const COURSES_PART_1: IconCourse[] = [
  {
    iconId: 'broiler',
    category: 'land',
    emoji: '🍗',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 65,
    learnAnythingSlug: 'biology',
    learnAnythingTitleEn: 'Biology & Poultry Nutrition',
    titleAr: 'دورة إدارة وتغذية دجاج التسمين (البرويلر)',
    titleEn: 'Broiler Chicken Nutrition & FCR Mastery',
    summaryAr: 'مسار تدريبي عملي مدمج داخل التطبيق يغطي التحضين الحراري، تدرج البروتين (البادئ/النامي/الناهي)، وضبط معامل التحويل FCR لتحقيق أعلى ربحية.',
    summaryEn: 'Structured roadmap covering brooding thermal curves, 3-phase ration transitions, water sanitation, and FCR optimization.',
    prerequisitesAr: ['حساب الكتلة الحيوية للقطيع', 'فهم أساسيات البروتين والطاقة الأيضية (ME)'],
    prerequisitesEn: ['Flock biomass calculation', 'Protein & metabolizable energy (ME) fundamentals'],
    conceptNodes: [
      { id: 'br-1', labelAr: 'منحنى التحضين والتهوية', labelEn: 'Brooding & Ventilation', tagAr: 'بيئة', tagEn: 'Environment', learnAnythingTopic: 'thermodynamics' },
      { id: 'br-2', labelAr: 'العلف البادئ (22-23%)', labelEn: 'Starter Ration (22-23%)', tagAr: 'تغذية', tagEn: 'Nutrition', learnAnythingTopic: 'biochemistry' },
      { id: 'br-3', labelAr: 'ضبط معامل التحويل FCR', labelEn: 'FCR & Growth Curve', tagAr: 'كفاءة', tagEn: 'Efficiency', learnAnythingTopic: 'statistics' },
      { id: 'br-4', labelAr: 'الأمن الحيوي واللقاحات', labelEn: 'Biosecurity & Vaccines', tagAr: 'وقاية', tagEn: 'Health', learnAnythingTopic: 'immunology' },
    ],
    modules: [
      {
        id: 'broiler-m1',
        titleAr: 'التحضين الأولي وأهمية الأيام السبعة الأولى',
        titleEn: 'Early Brooding & First 7 Days Weight Target',
        durationMin: 15,
        objectiveAr: 'ضمان مضاعفة وزن الصوص 4.5 مرات خلال الأسبوع الأول عند درجة حرارة 32-33°م.',
        objectiveEn: 'Achieve 4.5x day-old chick weight by Day 7 under 32-33°C floor temperature.',
        keyPointsAr: [
          'تجهيز العنبر قبل الوصول بـ 24 ساعة: حرارة الفرشة 31-33°م ورطوبة 60-65%.',
          'الماء النظيف بدرجة 18-22°م يسبق العلف بساعتين لتنشيط الامتصاص المعوي.',
          'معدل الشرب الطبيعي يكون 1.8 إلى 2 ضعف وزن العلف المستهلك يومياً.'
        ],
        keyPointsEn: [
          'Preheat litter 24h prior to arrival: 31-33°C floor temperature and 60-65% RH.',
          'Provide 18-22°C clean water 2 hours before first feed intake.',
          'Maintain a water-to-feed intake ratio between 1.8:1 and 2.0:1.'
        ],
        exerciseAr: 'افتح حاسبة دجاج التسمين واضبط الوزن على 0.18 كجم (عمر 7 أيام) لمراقبة الكمية اليومية بالغرام لكل طائر.',
        exerciseEn: 'Set Broiler weight to 0.18 kg (Day 7) in the calculator and note daily grams per bird.'
      },
      {
        id: 'broiler-m2',
        titleAr: 'تدرج العلائق (بادئ - نامي - ناهي)',
        titleEn: 'Three-Phase Diet Progression',
        durationMin: 20,
        objectiveAr: 'مواءمة نسبة البروتين والطاقة مع المرحلة العمرية لتفادي الإجهاد والهدر.',
        objectiveEn: 'Match crude protein and ME kcal/kg across starter, grower, and finisher phases.',
        keyPointsAr: [
          'البادئ (1-12 يوم): بروتين 22-23%، طاقة ~2950-3000 ك.كال/كجم (ناعم/مفتت).',
          'النامي (13-24 يوم): بروتين 20-21%، طاقة ~3100 ك.كال/كجم لتسريع بناء اللحم.',
          'الناهي (25 يوم حتى البيع): بروتين 18.5-19.5%، طاقة ~3200 ك.كال/كجم مع سحب الأدوية.'
        ],
        keyPointsEn: [
          'Starter (Days 1-12): 22-23% CP, ~3000 kcal/kg crumble form.',
          'Grower (Days 13-24): 20-21% CP, ~3100 kcal/kg pellets for muscle deposition.',
          'Finisher (Day 25-market): 18.5-19.5% CP, ~3200 kcal/kg with strict withdrawal compliance.'
        ],
        exerciseAr: 'قارن تكلفة العلف في الحاسبة بين علف البادئ والناهي لقطيع من 1000 طائر.',
        exerciseEn: 'Compare daily feed cost between Starter and Finisher formulas for 1,000 birds.'
      },
      {
        id: 'broiler-m3',
        titleAr: 'إدارة معامل التحويل الغذائي FCR وتقليل الفاقد',
        titleEn: 'Controlling FCR & Eliminating Feed Waste',
        durationMin: 15,
        objectiveAr: 'الحفاظ على FCR ما بين 1.48 و 1.65 طوال الدورة.',
        objectiveEn: 'Keep flock FCR between 1.48 and 1.65 through feed height and lighting discipline.',
        keyPointsAr: [
          'رفع المعالف باستمرار لتكون حافتها بمستوى ظهر الطائر لتقليل البعثرة بنسبة 5-8%.',
          'تطبيق برنامج إظلام 4-6 ساعات يومياً يحسّن الهضم ويقلل حالات الموت المفاجئ.',
          'التحقق الأسبوعي من الأوزان العشوائية (عينة 5%) وضبط الحصص فوراً.'
        ],
        keyPointsEn: [
          'Raise feeders to bird back height continuously to cut feed spillage by 5-8%.',
          'Provide 4-6 hours dark period daily to improve digestion and reduce sudden death syndrome.',
          'Weigh a 5% random sample weekly and update average weight in Smart Feed Calculator.'
        ],
        exerciseAr: 'أدخل وزن 2.1 كجم وبدّل معامل التحويل المخصص من 1.6 إلى 1.85 لتلاحظ أثره على الربح.',
        exerciseEn: 'Test Custom FCR at 1.60 vs 1.85 at 2.1 kg live weight to measure financial impact.'
      },
      {
        id: 'broiler-m4',
        titleAr: 'الإجهاد الحراري والتهوية الدنيا والانتقالية',
        titleEn: 'Heat Stress Prevention & Tunnel Ventilation',
        durationMin: 15,
        objectiveAr: 'منع نفوق الأوزان الثقيلة في الحر وتعديل أوقات تقديم العلف.',
        objectiveEn: 'Prevent late-stage heat mortality and reschedule feeding times during summer peaks.',
        keyPointsAr: [
          'تقديم 70% من الحصة اليومية ليلاً وفي الصباح الباكر وسحب العلف وقت الذروة الحرارية.',
          'إضافة فيتامين C والإلكتروليت في مياه الشرب عندما تتجاوز الحرارة 30°م.',
          'سرعة الهواء لا تقل عن 2.0-2.5 م/ث في مرحلة النهائي صيفاً.'
        ],
        keyPointsEn: [
          'Deliver 70% of daily feed during cool night and early morning hours.',
          'Supplement Vitamin C and electrolytes in water whenever ambient temperature exceeds 30°C.',
          'Maintain tunnel air velocity at 2.0-2.5 m/s for heavy birds in warm climates.'
        ],
        exerciseAr: 'راجع جدول مواعيد التغذية الناتج من الحاسبة واضبط أوقات الوجبات لأوقات اعتدال الحرارة.',
        exerciseEn: 'Review the calculator feeding schedule and align peak meals with cooler hours.'
      },
      {
        id: 'broiler-m5',
        titleAr: 'مواصفات العنبر والكثافة والتلقيح حسب دليل المعهد التقني ITELV',
        titleEn: 'ITELV Broiler Barn Sizing, Thermal Curve & Biosecurity',
        durationMin: 15,
        objectiveAr: 'تطبيق الكثافة المثلى (10–11.5 طائر/م²)، التدرج الحراري D1–D42، ومؤشرات أمراض الدواجن المبكرة.',
        objectiveEn: 'Size barns at 10–11.5 birds/m² (≤30 kg/m²), follow D1–D42 temperature step-downs, and triage litter/respiratory signs early.',
        keyPointsAr: [
          'الكثافة النهائية الآمنة حسب ITELV: 10 إلى 11.5 طائر/م² (ولا تتجاوز 9.5 صيفاً) مع معلف دائري كل 55 طائر وحلمة نيبل كل 10 طيور.',
          'تخفيض الحرارة تدريجياً من 32.5°م يوم الوصول إلى 27.5°م باليوم 14 ثم 20–21°م بالأسبوع الخامس مع إبقاء الأمونيا أقل من 20 ppm.',
          'تجمع الصيصان يعني برداً وتياراً، بينما تبلل الفرشة والتهاب الأقدام ينذر بخلل ضغط النيبل أو بداية كوكسيديا تستلزم فحصاً بيطرياً.'
        ],
        keyPointsEn: [
          'Target ITELV finisher density of 10–11.5 birds/m² (≤9.5 in summer), 1 pan feeder per 55 birds, and 1 nipple per 10 birds.',
          'Step down brooding temperature smoothly from 32.5°C (D1) to 20–21°C (D35) while keeping NH₃ below 20 ppm.',
          'Watch chick distribution and litter dryness daily as early warning triggers before calling your poultry veterinarian.'
        ],
        exerciseAr: 'افتح تبويب "المبنى والكثافة ITELV" في لوحة النتائج لمراجعة مساحة العنبر المطلوبة والمنحنى القياسي.',
        exerciseEn: 'Inspect the ITELV Housing & Biosecurity panel in ResultsView for barn sizing and D1–D42 curves.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما هي نسبة البروتين المثالية في علف البادئ (Starter) لدجاج التسمين في الأيام 1-12؟',
        questionEn: 'What is the ideal crude protein level for Broiler Starter feed (Days 1-12)?',
        optionsAr: ['14 - 15%', '22 - 23%', '32 - 35%'],
        optionsEn: ['14 - 15%', '22 - 23%', '32 - 35%'],
        correctIndex: 1,
        explanationAr: 'يحتاج الصوص في أيامه الأولى لبروتين مرتفع (22-23%) لبناء الهيكل العضلي والأعضاء.',
        explanationEn: 'Young broilers require 22-23% crude protein for rapid organ and muscle growth.',
      },
      {
        questionAr: 'ما الذي يدل عليه ارتفاع معامل التحويل FCR من 1.6 إلى 2.1؟',
        questionEn: 'What does an FCR increase from 1.6 to 2.1 indicate?',
        optionsAr: ['تحسّن كبير في الربح', 'هدر في العلف أو مشكلة صحية وتراجع الكفاءة', 'ثبات الوزن'],
        optionsEn: ['Higher profit efficiency', 'Feed waste, health issue, or poor conversion efficiency', 'No change'],
        correctIndex: 1,
        explanationAr: 'كلما ارتفع رقم FCR احتجت كمية علف أكبر لإنتاج كل 1 كجم لحم، ما يعني تراجع الكفاءة.',
        explanationEn: 'Higher FCR means more feed is required per kg of live weight gain, lowering profitability.',
      },
      {
        questionAr: 'ما الكثافة القصوى الموصى بها في دليل ITELV لدجاج التسمين عند التسويق لتفادي الاختناق الحراري وتبلل الفرشة؟',
        questionEn: 'What is the safe ITELV finisher stocking density ceiling for broiler houses?',
        optionsAr: ['25 طائر/م²', '10 إلى 11.5 طائر/م² (وتخفض إلى ≤9.5 صيفاً)', 'طائر واحد لكل 3 م²'],
        optionsEn: ['25 birds/m²', '10–11.5 birds/m² (drop to ≤9.5 in summer heat)', '1 bird per 3 m²'],
        correctIndex: 1,
        explanationAr: 'التزام كثافة 10–11.5 طائر/م² يمنع تجاوز الكتلة الحيوية 30 كجم/م² ويحافظ على جفاف الفرشة وجودة التهوية.',
        explanationEn: 'Keeping density at 10–11.5 birds/m² limits biomass ≤30 kg/m², preserving dry litter and thermal comfort.',
      },
    ],
  },
  {
    iconId: 'layer',
    category: 'land',
    emoji: '🥚',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 60,
    learnAnythingSlug: 'biology',
    learnAnythingTitleEn: 'Avian Physiology & Egg Production',
    titleAr: 'دورة تغذية وإنتاج دجاج البيض (البيّاض)',
    titleEn: 'Layer Hens Nutrition, Calcium & Photoperiod',
    summaryAr: 'تعلم موازنة الكالسيوم والفوسفور، برامج الإضاءة (16 ساعة)، وضبط الحصص اليومية للوصول إلى ذروة إنتاج +92% بيض بجودة قشرة عالية.',
    summaryEn: 'Master calcium-phosphorus ratios, 16-hour lighting programs, and daily gram intake per hen for >92% peak lay.',
    prerequisitesAr: ['حساب نسبة الإنتاج اليومي (%)', 'فهم العلاقة بين وزن البيضة وحصة البروتين'],
    prerequisitesEn: ['Daily hen-day egg production %', 'Amino acid vs egg mass balance'],
    conceptNodes: [
      { id: 'ly-1', labelAr: 'تغذية ما قبل التبشير (Pre-Lay)', labelEn: 'Pre-Lay Transition', tagAr: 'مرحلة', tagEn: 'Stage', learnAnythingTopic: 'biology' },
      { id: 'ly-2', labelAr: 'الكالسيوم وبناء القشرة (3.8-4.2%)', labelEn: 'Calcium & Shell Strength', tagAr: 'معادن', tagEn: 'Minerals', learnAnythingTopic: 'chemistry' },
      { id: 'ly-3', labelAr: 'برنامج الإضاءة 16 ساعة', labelEn: 'Photoperiod Control', tagAr: 'إضاءة', tagEn: 'Lighting', learnAnythingTopic: 'optics' },
      { id: 'ly-4', labelAr: 'اقتصاديات تكلفة البيضة', labelEn: 'Feed Cost per Egg', tagAr: 'اقتصاد', tagEn: 'Economics', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'layer-m1',
        titleAr: 'فترة البوليت والتحضير للتبشير (16-18 أسبوع)',
        titleEn: 'Pullet Uniformity & Pre-Lay Calcium Loading',
        durationMin: 15,
        objectiveAr: 'تحقيق تجانس وزن فوق 85% وتعبئة العظم النخاعي بالكالسيوم قبل أول بيضة.',
        objectiveEn: 'Achieve >85% flock uniformity and build medullary bone calcium reserves.',
        keyPointsAr: [
          'بدء علف ما قبل البيض (كالسيوم 2.0-2.5%) عند عمر 16-17 أسبوعاً ولمدة أسبوعين.',
          'عدم رفع الإضاءة قبل وصول القطيع للوزن القياسي المستهدف للسلالة.',
          'العلف المجروش الخشن يحفز القانصة ويزيد استيعاب الدجاجة لاحقاً.'
        ],
        keyPointsEn: [
          'Switch to Pre-Lay diet (2.0-2.5% Ca) at 16-17 weeks for bone mineral storage.',
          'Never light-stimulate before pullets reach target body weight.',
          'Coarse mash particle size develops gizzard capacity.'
        ],
        exerciseAr: 'شغّل حاسبة دجاج البيض بوزن 1.75 كجم لـ 500 دجاجة وتحقق من إجمالي البروتين اليومي.',
        exerciseEn: 'Run the Layer calculator at 1.75 kg avg weight for 500 hens and check daily protein.'
      },
      {
        id: 'layer-m2',
        titleAr: 'تغذية ذروة الإنتاج وجودة القشرة',
        titleEn: 'Peak Lay Nutrition & Shell Integrity',
        durationMin: 15,
        objectiveAr: 'توفير 110-120 غرام علف متوازن يومياً مع كالسيوم خشن ليلي.',
        objectiveEn: 'Deliver 110-120 g/hen/day with coarse limestone for nighttime shell calcification.',
        keyPointsAr: [
          'نسبة البروتين 16.5-17.5% والمثيونين متوازن للحفاظ على وزن البيضة فوق 60 جم.',
          'الكالسيوم 3.8-4.2% مع تقديم ثلثيه كحبيبات جير خشنة (2-4 مم) في المساء.',
          'الفوسفور المتاح 0.40-0.45% لمنع إجهاد الأقفاص وهشاشة العظام.'
        ],
        keyPointsEn: [
          'Provide 16.5-17.5% CP with balanced methionine to maintain >60 g egg weight.',
          'Supply 3.8-4.2% Calcium with 65% coarse grit (2-4 mm) consumed in late afternoon.',
          'Maintain 0.40-0.45% available phosphorus to prevent cage layer fatigue.'
        ],
        exerciseAr: 'جرّب علف الذروة (Phase 1) مقابل علف المرحلة المتأخرة (Phase 2) في الحاسبة.',
        exerciseEn: 'Compare Phase 1 Peak feed vs Phase 2 Late-lay feed inside the calculator.'
      },
      {
        id: 'layer-m3',
        titleAr: 'جدول الوجبات وتوزيع الإضاءة المحفز للغدة النخامية',
        titleEn: 'Meal Timing & Midnight Calcium Feeding',
        durationMin: 15,
        objectiveAr: 'تنظيم تقديم العلف بحيث لا ينقص الكالسيوم أثناء تكوّن القشرة ليلاً.',
        objectiveEn: 'Schedule afternoon feeding so calcium peaks during nocturnal shell formation.',
        keyPointsAr: [
          'يُستحسن تقديم 60% من العلف بعد الظهيرة لأن القشرة تتشكل في الساعات الليلية.',
          'ثبات الإضاءة عند 16 ساعة بشدة 15-20 لوكس بدون أي نقصان في الساعات.',
          'تنظيف المعالف لمرة واحدة منتصف النهار لإجبار الدجاج على أكل الجسيمات الدقيقة.'
        ],
        keyPointsEn: [
          'Feed 60% of the daily ration in the afternoon to support overnight shell calcification.',
          'Hold daylength steady at 16 hours (15-20 lux) — never decrease light hours during lay.',
          'Allow a midday feeder clean-up window so fine vitamin premix particles are consumed.'
        ],
        exerciseAr: 'راجع مواعيد الوجبات التي توفرها الحاسبة وقارنها بجدول الإضاءة في حظيرتك.',
        exerciseEn: 'Match calculator feeding times with your poultry house lighting schedule.'
      },
      {
        id: 'layer-m4',
        titleAr: 'حساب تكلفة البيضة ومراقبة الأداء الاقتصادي',
        titleEn: 'Egg Cost Accounting & Culling Metrics',
        durationMin: 15,
        objectiveAr: 'حساب كمية العلف اللازمة لإنتاج كرتون بيض (30 بيضة) وضبط السعر.',
        objectiveEn: 'Track kg of feed per kg of egg mass and cull unproductive hens early.',
        keyPointsAr: [
          'متوسط الاستهلاك الفعال لإنتاج كل دزينة بيض (12 بيضة) هو ~1.55 - 1.75 كجم علف.',
          'فرز الدجاج غير المنتج (عرف شاحب وجاف، عظام حوض ضيقة) يوفّر 8-12% من فاتورة العلف.',
          'مراقبة الكتلة الإجمالية للبيض = (نسبة الإنتاج × عدد الدجاج × متوسط وزن البيضة).'
        ],
        keyPointsEn: [
          'Efficient layer flocks require 1.55-1.75 kg of feed per dozen eggs.',
          'Curling pale, narrow-pelvis non-layers trims feed expenses by 8-12%.',
          'Calculate daily egg mass to accurately evaluate your feed conversion ratio.'
        ],
        exerciseAr: 'أدخل سعر كيلو العلف في عملتك المحلية داخل الحاسبة لحساب التكلفة الشهرية للقطيع.',
        exerciseEn: 'Enter local feed price/kg and inspect the 30-day feed budget.',
      },
      {
        id: 'layer-m5',
        titleAr: 'التربية في الأقفاص (ITELV) والأمن الحيوي والوقاية من الأمراض',
        titleEn: 'Battery Cage Norms (ITELV), Ventilation & Poultry Biosecurity',
        durationMin: 18,
        objectiveAr: 'تطبيق معايير الكثافة (400–450 سم²/طائر) والتهوية (55–65% رطوبة) واكتشاف الأعراض المبكرة قبل انتشار المرض.',
        objectiveEn: 'Apply 400–450 cm²/hen cage density, thermal/airflow limits, and spot early disease red flags.',
        keyPointsAr: [
          'دليل ITELV للأقفاص: 400–450 سم²/دجاجة بالغة، وطول معلف 10 سم/طائر لتفادي الافتراس وهدر العلف.',
          'مراقبة المناخ: الحرارة المثالية 15–22°م والرطوبة 55–65%؛ وفوق 27°م يُفعّل التبريد مع إضاءة ليلية 1.5 ساعة.',
          'المؤشر المبكر للأمراض (مرجع أمراض الدواجن): انخفاض استهلاك الماء >10% يسبق الأعراض بـ 24–48 ساعة، مع مراقبة الزرق والعرف والتنفس.'
        ],
        keyPointsEn: [
          'ITELV cage standard: 400–450 cm² floor area and 10 cm feeder trough per adult hen to curb feed waste.',
          'Optimal climate: 15–22°C & 55–65% RH; above 27°C add cooling + 1.5h midnight lighting for calcium/feed recovery.',
          'Early health warning: A >10% drop in daily water intake warns of disease 24–48h early; verify with a poultry veterinarian.'
        ],
        exerciseAr: 'افتح تبويب "الأقفاص والبيئة ITELV" و"الأمراض والتحصين" في نتائج حاسبة دجاج البيض وقارن أبعاد عنبرك.',
        exerciseEn: 'Inspect the ITELV Housing and Biosecurity tabs inside the Layer Results dashboard.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يُفضّل تقديم جزء أكبر من الكالسيوم الخشن لدجاج البيض في فترة العصر/المساء؟',
        questionEn: 'Why is coarse limestone preferably fed to layers in the late afternoon?',
        optionsAr: ['لتحسين لون الريش', 'لأن تكوّن قشرة البيضة يتم أساساً أثناء الليل', 'لتقليل شرب الماء'],
        optionsEn: ['To improve feather color', 'Because eggshell calcification happens primarily overnight', 'To reduce water intake'],
        correctIndex: 1,
        explanationAr: 'تُفرز قشرة الكالسيوم حول البيضة ليلاً داخل الرحم، لذا وجود كالسيوم بطيء الذوبان مساءً يحمي عظام الدجاجة ويقوّي القشرة.',
        explanationEn: 'Eggshell calcification occurs overnight in the shell gland; coarse evening calcium prevents bone depletion.',
      },
      {
        questionAr: 'كم ساعة إضاءة إجمالية يُنصح بها خلال ذروة إنتاج دجاج البيض؟',
        questionEn: 'What total daily photoperiod is standard for peak-laying hens?',
        optionsAr: ['8 ساعات', '16 ساعة ثابتة', '24 ساعة متواصلة'],
        optionsEn: ['8 hours', '16 steady hours', '24 continuous hours'],
        correctIndex: 1,
        explanationAr: '16 ساعة إضاءة مع 8 ساعات راحة توفر تحفيزاً هرمونياً مثالياً دون إجهاد.',
        explanationEn: '16 hours light paired with 8 hours dark optimizes reproductive hormones without stress.',
      },
      {
        questionAr: 'ما هو المؤشر السلوكي الأبكر الذي ينبهك لوجود مرض أو خلل قبل ظهور الأعراض الظاهرية بـ 24–48 ساعة؟',
        questionEn: 'Which early indicator typically warns of flock illness 24–48 hours before outward symptoms?',
        optionsAr: ['تغير لون قشرة البيض فقط', 'انخفاض مفاجئ في استهلاك الماء بأكثر من 10%', 'تساقط الريش الطبيعي آخر الموسم'],
        optionsEn: ['Mild shell tint change alone', 'A sudden >10% drop in water intake', 'Normal end-of-season molt'],
        correctIndex: 1,
        explanationAr: 'انخفاض شرب الماء هو أسرع مؤشر إنذار مبكر، ويستوجب فحص خطوط الشرب واستشارة الطبيب البيطري فوراً.',
        explanationEn: 'Sudden water drop is the earliest warning sign and warrants immediate line inspection and veterinary consultation.',
      },
      {
        questionAr: 'ما هي الكثافة القياسية التقريبية لدجاج البيض البالغ داخل الأقفاص (ITELV)؟',
        questionEn: 'What is the standard adult cage floor area per hen in battery housing (ITELV)?',
        optionsAr: ['150–200 سم²/دجاجة', '400–450 سم²/دجاجة', '1200 سم²/دجاجة'],
        optionsEn: ['150–200 cm²/hen', '400–450 cm²/hen', '1200 cm²/hen'],
        correctIndex: 1,
        explanationAr: 'مساحة 400–450 سم² مع 10 سم طول معلف لكل دجاجة تمنع الازدحام وتكسر البيض وهدر العلف.',
        explanationEn: '400–450 cm²/hen paired with 10 cm linear feeder space prevents crowding and feed wastage.',
      },
    ],
  },
  {
    iconId: 'swine',
    category: 'land',
    emoji: '🐖',
    levelAr: 'مبتدئ ← متقدم',
    levelEn: 'Beginner → Advanced',
    durationMinutes: 55,
    learnAnythingSlug: 'agriculture',
    learnAnythingTitleEn: 'Swine Nutrition & Herd Growth',
    titleAr: 'كورس تغذية وتسمين الخنازير (مراحل النمو والتحويل)',
    titleEn: 'Swine Feeding Programs & Amino Acid Balancing',
    summaryAr: 'منهجية متكاملة لإدارة تغذية الفطام والتسمين والنمو، موازنة اللايسين والطاقة الصافية (NE)، وضبط معامل التحويل من الفطام حتى التسويق.',
    summaryEn: 'Structured feeding roadmap covering nursery weaning, grower-finisher lysine ratios, and feed conversion optimization.',
    prerequisitesAr: ['مراحل العمر (فطام / نمو / تسمين)', 'مفهوم الطاقة الصافية والأحماض الأمينية'],
    prerequisitesEn: ['Nursery vs grower-finisher stages', 'SID Lysine to energy ratio'],
    conceptNodes: [
      { id: 'sw-1', labelAr: 'تغذية ما بعد الفطام', labelEn: 'Nursery Weaning Transition', tagAr: 'بداية', tagEn: 'Starter', learnAnythingTopic: 'biology' },
      { id: 'sw-2', labelAr: 'توازن اللايسين والطاقة', labelEn: 'Lysine & Net Energy', tagAr: 'أحماض', tagEn: 'Amino Acids', learnAnythingTopic: 'biochemistry' },
      { id: 'sw-3', labelAr: 'منع الإهدار في المعالف', labelEn: 'Feeder Pan Management', tagAr: 'إدارة', tagEn: 'Management', learnAnythingTopic: 'engineering' },
      { id: 'sw-4', labelAr: 'تهوية الحظائر ونظافة المياه', labelEn: 'Pen Hygiene & Biosecurity', tagAr: 'صحة', tagEn: 'Biosecurity', learnAnythingTopic: 'microbiology' },
    ],
    modules: [
      {
        id: 'swine-m1',
        titleAr: 'تجاوز صدمة الفطام (7 - 25 كجم)',
        titleEn: 'Overcoming Post-Weaning Lag (7-25 kg)',
        durationMin: 15,
        objectiveAr: 'حماية الزغابات المعوية بالانتقال السلس إلى العلف الجاف مرتفع الهضم.',
        objectiveEn: 'Protect gut villi using highly digestible starter diets immediately post-weaning.',
        keyPointsAr: [
          'تقديم علف غني بالبروتين السهل الهضم (19-21%) ومسحوق مصل اللبن أول 10 أيام.',
          'حرارة الحظيرة 26-28°م عند الفطام لتجنب الإسهال البكتيري.',
          'معدل الشرب يجب أن يتجاوز 2.5 لتر ماء نظيف لكل 1 كجم علف.'
        ],
        keyPointsEn: [
          'Feed high-digestibility 19-21% CP diets during early nursery days.',
          'Keep nursery room temperature at 26-28°C to reduce enteric stress.',
          'Ensure drinker flow rates deliver 0.7-1.0 L/min of clean water.'
        ],
        exerciseAr: 'احسب الحصة اليومية لـ 100 رأس بوزن 25 كجم في حاسبة Smart Feed Calculator.',
        exerciseEn: 'Calculate daily ration for 100 head at 25 kg in Smart Feed Calculator.'
      },
      {
        id: 'swine-m2',
        titleAr: 'مرحلة النمو والتسمين السريع (25 - 110 كجم)',
        titleEn: 'Grower-Finisher Lean Gain (25-110 kg)',
        durationMin: 15,
        objectiveAr: 'ضبط البروتين التدريجي بين 17% و14% لتحسين جودة اللحم وخفض النيتروجين.',
        objectiveEn: 'Step protein down from 17% to 14% to support lean deposition and trim feed cost.',
        keyPointsAr: [
          'تقليل البروتين الخام تدريجياً من 17% (نمو) إلى 14% (ناهي) يخفض تكلفة العلف 10%.',
          'الطحن المثالي للحبوب بمتوسط حجم 600-700 ميكرون يرفع الهضمية 5%.',
          'متوسط الزيادة اليومية المستهدفة في التسمين الجيد 800-950 غرام/يوم.'
        ],
        keyPointsEn: [
          'Phase-down CP from 17% (grower) to 14% (finisher) to cut nitrogen excretion and cost.',
          'Target 600-700 micron grain particle size for ~5% better digestibility.',
          'Target 800-950 g daily weight gain with 2.4-2.8 overall FCR.'
        ],
        exerciseAr: 'اختبر فرق الاستهلاك اليومي بين وزن 45 كجم ووزن 95 كجم في الحاسبة.',
        exerciseEn: 'Compare daily feed totals at 45 kg vs 95 kg average weight.'
      },
      {
        id: 'swine-m3',
        titleAr: 'إدارة المعالف وتقليل البعثرة (FCR)',
        titleEn: 'Feeder Pan Coverage & FCR Control',
        durationMin: 15,
        objectiveAr: 'ضبط فتحة المعلف بحيث تغطي الحبوب 40-50% من قاع الحوض فقط.',
        objectiveEn: 'Adjust feeder pan openings to 40-50% coverage to prevent waste.',
        keyPointsAr: [
          'انكشاف أكثر من 70% من قاع حوض العلف يرفع الهدر بنسبة قد تصل إلى 12%.',
          'توفير مساحة تغذية كافية (حوض لكل 10-12 رأس) يمنع التنافس غير العادل.',
          'الخلط الرطب/شبه الجاف يرفع شهية النمو الصيفي.'
        ],
        keyPointsEn: [
          'Overfilled pans (>70% coverage) can spike feed wastage above 10-12%.',
          'Allow adequate feeder spaces to avoid social hierarchy stress.',
          'Wet/dry feeders increase feed intake and gain during warm weather.'
        ],
        exerciseAr: 'عدّل سعر الكيلو في الحاسبة وشاهد كم يوفر خفض FCR بـ 0.2 شهرياً.',
        exerciseEn: 'Check 30-day savings when improving custom FCR by 0.2 points.'
      },
      {
        id: 'swine-m4',
        titleAr: 'الأمن الحيوي والتبريد الصيفي',
        titleEn: 'Biosecurity & Evaporative Cooling',
        durationMin: 10,
        objectiveAr: 'تطبيق نظام الكل يدخل الكل يخرج (All-In / All-Out) وحماية القطيع.',
        objectiveEn: 'Apply All-In/All-Out hygiene and cooling above 25°C.',
        keyPointsAr: [
          'الغسيل والتطهير والجفاف التام 48 ساعة بين الدفعات يقطع دورة الطفيليات.',
          'استخدام الرشاشات المتقطعة مع التهوية عند تجاوز 26°م لمنع تراجع الشهية.',
          'عزل أي حيوان مريض فوراً في حظيرة استشفاء مستقلة.'
        ],
        keyPointsEn: [
          'Wash, disinfect, and dry pens completely for 48h between batches.',
          'Trigger intermittent sprinkler cooling above 26°C to sustain intake.',
          'Isolate sick animals promptly in dedicated hospital pens.'
        ],
        exerciseAr: 'استخدم قسم مواعيد التغذية في النتائج لتوحيد أوقات فحص المعالف والمياه.',
        exerciseEn: 'Use generated feeding times to standardize twice-daily pen checks.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما النسبة المثالية لتغطية العلف لقاع حوض المعلف لتقليل الهدر؟',
        questionEn: 'What percentage of the feeder pan bottom should feed cover to minimize waste?',
        optionsAr: ['100% ممتلئ للحافة', '40 - 50% فقط', '0% فارغ تماماً'],
        optionsEn: ['100% full to the rim', '40 - 50% coverage', '0% empty'],
        correctIndex: 1,
        explanationAr: 'تغطية 40-50% من قاع المعلف تضمن سهولة الأكل دون انسكاب الحبوب على الأرضية.',
        explanationEn: '40-50% pan coverage gives effortless access without spilling feed onto slats.',
      },
      {
        questionAr: 'ما الغرض من الانتقال التدريجي في نسبة البروتين من 17% إلى 14% خلال التسمين؟',
        questionEn: 'Why is protein reduced gradually from 17% to 14% toward finishing?',
        optionsAr: ['تقليل التكلفة ومنع فائض النيتروجين دون التأثير على النمو', 'إيقاف الوزن', 'زيادة العطش'],
        optionsEn: ['Lowering cost and excess nitrogen while matching lower lean requirements', 'Stopping growth', 'Increasing thirst'],
        correctIndex: 0,
        explanationAr: 'حاجة الحيوان للبروتين النسبي تقل مع التقدم في الوزن بينما تزداد الحاجة للطاقة.',
        explanationEn: 'Relative protein requirements decline with maturity while energy needs dominate.',
      },
      {
        questionAr: 'ما الإجراء الأساسي عند ارتفاع حرارة العنبر فوق 26°م مع تطبيق نظام الدفعة الواحدة (All-In / All-Out)؟',
        questionEn: 'What key step prevents heat appetite collapse above 26°C alongside All-In/All-Out sanitation?',
        optionsAr: ['تشغيل الرشاشات المتقطعة والتهوية مع تطهير وتجفيف العنبر 48 ساعة بين الدفعات', 'تقليل ماء الشرب تماماً', 'إغلاق كافة نوافذ التهوية'],
        optionsEn: ['Run intermittent cooling sprinklers/ventilation plus 48h wash/disinfect/dry pen downtime', 'Restrict drinking water', 'Seal all air vents shut'],
        correctIndex: 0,
        explanationAr: 'الرش المتقطع مع التهوية يخفض الإجهاد الحراري ويحافظ على الشهية، بينما تجفيف 48 ساعة بعد التطهير يكسر دورة الطفيليات.',
        explanationEn: 'Evaporative misting sustains intake while 48h dry sanitation downtime breaks pathogen carryover cleanly.',
      },
    ],
  },
  {
    iconId: 'honeybee',
    category: 'specialty',
    emoji: '🐝',
    levelAr: 'مبتدئ ← متقدم',
    levelEn: 'Beginner → Pro',
    durationMinutes: 55,
    learnAnythingSlug: 'entomology',
    learnAnythingTitleEn: 'Entomology & Apiculture',
    titleAr: 'دورة تربية وتغذية النحل وإدارة المناحل',
    titleEn: 'Apiculture Feeding, Syrup Ratios & Varroa Control',
    summaryAr: 'مسار عملي متدرج حول التغذية السكرية التنشيطية (1:1) والتخزينية (2:1)، عجينة البروتين (حبوب اللقاح)، والتحضير للشتاء وموسم الفيض.',
    summaryEn: 'Learn spring stimulative syrup (1:1), winter storage syrup (2:1), pollen patties, and Varroa mite monitoring.',
    prerequisitesAr: ['التمييز بين التغذية التنشيطية والتخزينية', 'تشريح عش الحضنة والملكة'],
    prerequisitesEn: ['Stimulative vs storage feeding goals', 'Brood nest biology'],
    conceptNodes: [
      { id: 'hb-1', labelAr: 'المحلول السكري 1:1 و 2:1', labelEn: 'Sugar Syrup Ratios (1:1 vs 2:1)', tagAr: 'تغذية', tagEn: 'Feeding', learnAnythingTopic: 'chemistry' },
      { id: 'hb-2', labelAr: 'بدائل حبوب اللقاح (البروتين)', labelEn: 'Pollen Substitutes', tagAr: 'بروتين', tagEn: 'Protein', learnAnythingTopic: 'nutrition' },
      { id: 'hb-3', labelAr: 'وقاية الشتاء والفاروا', labelEn: 'Wintering & Varroa Mites', tagAr: 'صحة', tagEn: 'Health', learnAnythingTopic: 'ecology' },
      { id: 'hb-4', labelAr: 'تجييش النحل لموسم العسل', labelEn: 'Flow Build-Up Strategy', tagAr: 'إنتاج', tagEn: 'Yield', learnAnythingTopic: 'botany' },
    ],
    modules: [
      {
        id: 'bee-m1',
        titleAr: 'التغذية التنشيطية الربيعية (محلول 1:1)',
        titleEn: 'Spring Build-Up & 1:1 Stimulative Syrup',
        durationMin: 15,
        objectiveAr: 'تحفيز الملكة على وضع البيض مبكراً لبناء جيش جامع للرحيق.',
        objectiveEn: 'Stimulate queen egg-laying ahead of peak nectar flow using 1:1 syrup.',
        keyPointsAr: [
          'المحلول 1:1 = 1 كجم سكر أبيض + 1 لتر ماء دافئ (لا يُغلى السكر مباشرة على النار لتجنب HMF السام).',
          'يُقدّم بكميات صغيرة (250-500 مل) كل يومين في الغذايات الداخلية عند المساء لمنع السرقة.',
          'إيقاف التغذية السكرية قبل تركيب العاسلات بـ 10-14 يوماً لضمان نقاء العسل الطبيعي.'
        ],
        keyPointsEn: [
          '1:1 ratio: 1 kg white sucrose dissolved in 1 L warm water (never boil sugar directly to avoid toxic HMF).',
          'Feed small evening doses (250-500 mL) inside the hive to prevent robbing.',
          'Stop all sugar feeding 14 days before honey supers go on to preserve pure honey.'
        ],
        exerciseAr: 'افتح حاسبة النحل وأدخل عدد الخلايا عندك وتابع حصة التغذية اليومية في الربيع.',
        exerciseEn: 'Select Honeybees in Smart Feed Calculator with your hive count to plan spring syrup batches.'
      },
      {
        id: 'bee-m2',
        titleAr: 'التغذية الخريفية والشتوية (2:1 و الكاندي)',
        titleEn: 'Autumn Storage (2:1) & Winter Fondant',
        durationMin: 15,
        objectiveAr: 'رفع مخزون الخلية الشتوي من دون زيادة الرطوبة داخل الصندوق.',
        objectiveEn: 'Build winter carbohydrate reserves without causing moisture condensation.',
        keyPointsAr: [
          'المحلول المركز 2:1 (2 كجم سكر : 1 لتر ماء) يُستعمل في الخريف لبناء المخزون بسرعة.',
          'في الشتاء البارد (<10°م)، استبدل السائل بعجينة الكاندي الصلبة فوق الإطارات.',
          'خلية قياسية من 10 إطارات تحتاج 15-18 كجم عسل/مخزون لعبور شتاء قاسٍ بأمان.'
        ],
        keyPointsEn: [
          'Heavy 2:1 syrup (2 parts sugar : 1 part water) helps bees cap winter stores fast with minimal drying.',
          'Below 10°C ambient temperature, use dry candy/fondant boards rather than liquid syrup.',
          'A full hive typically needs 15-18 kg of sealed stores to overwinter safely.'
        ],
        exerciseAr: 'اختبر الفارق بين المحلول المخفف والمركز في خيارات العلف داخل الحاسبة.',
        exerciseEn: 'Compare 1:1 syrup vs 2:1 syrup & fondant options in the calculator.'
      },
      {
        id: 'bee-m3',
        titleAr: 'عجائن البروتين ومغذيات الحضنة',
        titleEn: 'Pollen Patties & Brood Rearing',
        durationMin: 15,
        objectiveAr: 'دعم المربيات بالبروتين (15-22%) عندما تشح حبوب اللقاح الطبيعية.',
        objectiveEn: 'Maintain brood nursing capacity during pollen dearth periods.',
        keyPointsAr: [
          'الخلط المتوازن يحتوي خميرة بيرة منزوعة المرارة + دقيق صويا منزوع الدهن + حبوب لقاح طبيعية.',
          'الكمية الزائدة من العجينة غير المستهلكة تجذب خنفساء الخلية وعثة الشمع؛ ضع ما يُستهلك في أسبوع فقط.',
          'مصدر المياه النظيف المستمر بجانب المنحل ضروري لتخفيف غذاء اليرقات.'
        ],
        keyPointsEn: [
          'Balanced patties blend debittered brewer yeast, defatted soy flour, and clean pollen.',
          'Place only what bees consume within 7 days to deter wax moths and hive beetles.',
          'Provide a shallow, clean water source with floating landing corks near the apiary.'
        ],
        exerciseAr: 'اختبر "عجينة بروتينية وحبوب لقاح" في الحاسبة وشاهد إجمالي البروتين بالغرام.',
        exerciseEn: 'Select Protein Pollen Patty feed type to calculate total weekly protein demand.'
      },
      {
        id: 'bee-m4',
        titleAr: 'مكافحة الفاروا ومنع ظاهرة السرقة',
        titleEn: 'Varroa Monitoring & Robbing Prevention',
        durationMin: 10,
        objectiveAr: 'إبقاء نسبة الفاروا أقل من 2% وحماية الطوائف الضعيفة.',
        objectiveEn: 'Keep Varroa mite load below 2% and protect weak nucs.',
        keyPointsAr: [
          'تضييق مداخل الخلايا خلال أوقات الجفاف وقبل الفحص وتقليل سكب الشراب على الأرض.',
          'فحص الفاروا بغسيل السكر البودرة أو الكحول كل 45 يوماً خارج موسم الفيض.',
          'استعمال الأحماض العضوية (الأوكساليك / الفورميك) المصرّح بها بعد الفرز.'
        ],
        keyPointsEn: [
          'Install entrance reducers during dearth periods and never spill syrup near hives.',
          'Perform sugar-roll or alcohol-wash Varroa counts every 45 days outside nectar flow.',
          'Apply approved organic acids (oxalic/formic) after honey harvest according to temperature labels.'
        ],
        exerciseAr: 'راجع جدول التغذية المسائي في النتائج لضمان عدم تحفيز السرقة نهاراً.',
        exerciseEn: 'Align feeding sessions using evening hours to minimize robbing risk.'
      },
      {
        id: 'bee-m5',
        titleAr: 'خلايا لانغستروث، روزنامة الترحال، وعتبة الفاروا (ITELV)',
        titleEn: 'ITELV Langstroth Standards, Transhumance & Varroa Threshold (>3%)',
        durationMin: 15,
        objectiveAr: 'تطبيق توصيات المعهد التقني لتربية النحل في توجيه المنحل، الترحال الموسمي، والعلاج العضوي خارج الفيض.',
        objectiveEn: 'Apply ITELV apiary orientation, seasonal citrus-eucalyptus-sidr transhumance, and organic Varroa control at >3%.',
        keyPointsAr: [
          'تعتمد نحو 90% من المناحل المهنية خلية لانغستروث (10 إطارات) موجهة للجنوب الشرقي مع رفعها 30–40 سم عن الرطوبة الأرضية.',
          'ممنوع فتح الخلية وفحص الحضنة إذا كانت الحرارة أقل من 16°م، وتُوقف التغذية السكرية قبل وضع العاسلات بـ 15 يوماً.',
          'عتبة التدخل للفاروا هي 3 حلمات لكل 100 نحلة (3%): عالج بالأوكساليك أو الثيمول بعد الفرز، وعقّم العتلة باللهب عند الاشتباه بتعفن الحضنة.'
        ],
        keyPointsEn: [
          'Orient Langstroth hives (used by ~90% of professionals) Southeast on 30–40 cm stands away from damp ground.',
          'Avoid opening brood chambers below 16°C and halt sugar syrup 15 days before placing honey supers.',
          'Treat Varroa with organic oxalic/thymol outside honey flow once mite load exceeds 3 per 100 bees.'
        ],
        exerciseAr: 'استعرض لوحة النحل التقنية (ITELV) في صفحة النتائج للتحقق من مساحة المنحل وعتبات الفحص.',
        exerciseEn: 'Inspect the ITELV Apiculture Panel inside ResultsView for apiary footprint and Varroa action limits.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الخطر الرئيسي عند غلي السكر مباشرةً فوق النار لإعداد محلول النحل؟',
        questionEn: 'What is the main risk of boiling sugar directly over heat when making bee syrup?',
        optionsAr: ['تكوّن مركب HMF السام للنحل', 'تغيّر لون الخلية إلى الأزرق', 'انخفاض نسبة السكر'],
        optionsEn: ['Formation of HMF which is toxic to bees', 'Turning the hive blue', 'Losing sweetness'],
        correctIndex: 0,
        explanationAr: 'غلي السكر أو تسخينه الزائد ينتج هيدروكسي ميثيل فورفورال (HMF) المضر بأمعاء النحل؛ لذا يُذوّب السكر في ماء دافئ فقط.',
        explanationEn: 'Overheating sugar forms hydroxymethylfurfural (HMF), toxic to honeybee guts.',
      },
      {
        questionAr: 'متى يُفضّل استخدام المحلول المركز (2 سكر : 1 ماء)؟',
        questionEn: 'When is heavy 2:1 sugar syrup preferred over 1:1?',
        optionsAr: ['في الخريف لبناء مخزون الشتاء', 'أثناء موسم جني العسل الصافي', 'لتحفيز التطريد صيفاً'],
        optionsEn: ['In autumn to build winter stores', 'During pure honey harvest flow', 'To force summer swarming'],
        correctIndex: 0,
        explanationAr: 'المحلول 2:1 يحتوي ماءً أقل، ما يسهّل على النحل تجفيفه وختمه بسرعة كمخزون للشتاء.',
        explanationEn: '2:1 syrup has less water to evaporate, making it ideal for fast autumn winter-store storage.',
      },
      {
        questionAr: 'ما عتبة الإصابة بحلم الفاروا التي تستدعي تدخلاً علاجياً فورياً حسب مراجع النحل ITELV؟',
        questionEn: 'At what Varroa infestation rate is immediate post-harvest treatment mandatory?',
        optionsAr: ['أكثر من 3 حلمات لكل 100 نحلة (3%)', '50% فقط', 'حلمة واحدة في كل المنحل'],
        optionsEn: ['More than 3 mites per 100 bees (3%)', '50% only', '1 mite in the entire apiary'],
        correctIndex: 0,
        explanationAr: 'تجاوز عتبة 3% يؤدي لانتشار فيروس تشوه الأجنحة وانهيار الطوائف شتاءً إذا لم تُعالج عضوياً بعد الفرز.',
        explanationEn: 'Exceeding 3 mites/100 bees accelerates viral wing deformities and winter colony collapse.',
      },
    ],
  },
  {
    iconId: 'sheep',
    category: 'land',
    emoji: '🐑',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 105,
    learnAnythingSlug: 'agriculture',
    learnAnythingTitleEn: 'Ruminant & Sheep Nutrition',
    titleAr: 'دورة تغذية وتسمين الأغنام والحملان',
    titleEn: 'Sheep & Lamb Fattening, Rumen Balance & Flushes',
    summaryAr: 'تعلم التوازن الحرج بين العلف المركز والمالئ لتفادي الحموضة، برامج التسمين السريع للحملان، العناصر المعدنية الكبرى والصغرى، خطر تسمم النحاس، والمقارنة بين قوالب اللّحس والخلطات السائبة.',
    summaryEn: 'Master concentrate-to-forage ratios, acidosis prevention, creep feeding, essential macro/trace minerals, sheep copper toxicity limits, and loose minerals vs lick blocks.',
    prerequisitesAr: ['تشريح الكرش الأربعة لدى المجترات', 'الفرق بين المادة الجافة (DM) والوزن الرطب'],
    prerequisitesEn: ['Ruminant 4-chamber digestion', 'Dry Matter (DM) vs As-Fed intake'],
    conceptNodes: [
      { id: 'sh-1', labelAr: 'توازن المركزات والأعلاف الخشنة', labelEn: 'Concentrate : Forage Ratio', tagAr: 'كرش', tagEn: 'Rumen', learnAnythingTopic: 'biology' },
      { id: 'sh-2', labelAr: 'الوقاية من الحماض الكرشي', labelEn: 'Acidosis & Enterotoxemia', tagAr: 'وقاية', tagEn: 'Health', learnAnythingTopic: 'veterinary-medicine' },
      { id: 'sh-3', labelAr: 'الدفع الغذائي للتلقيح (Flushing)', labelEn: 'Ewe Flushing Nutrition', tagAr: 'تكاثر', tagEn: 'Breeding', learnAnythingTopic: 'reproduction' },
      { id: 'sh-4', labelAr: 'الأملاح والوقاية من حصوات البول', labelEn: 'Ca:P Ratio & Urinary Calculi', tagAr: 'معادن', tagEn: 'Minerals', learnAnythingTopic: 'chemistry' },
      { id: 'sh-5', labelAr: 'سمية النحاس ونسبة Cu:Mo:S', labelEn: 'Copper Toxicity & Cu:Mo:S', tagAr: 'سمية', tagEn: 'Toxicology', learnAnythingTopic: 'veterinary-medicine' },
      { id: 'sh-6', labelAr: 'الخلطات السائبة مقابل قوالب اللّحس', labelEn: 'Loose Minerals vs Blocks', tagAr: 'مكملات', tagEn: 'Supplements', learnAnythingTopic: 'nutrition' },
    ],
    modules: [
      {
        id: 'sheep-m1',
        titleAr: 'تشغيل الكرش والتدرج في الأعلاف المركزة',
        titleEn: 'Rumen Adaptation & Step-Up Concentrates',
        durationMin: 15,
        objectiveAr: 'منع الحماض الكرشي وتسمم الدم (Enterotoxemia) عند بدء التسمين.',
        objectiveEn: 'Prevent lactic acidosis and pulpy kidney during feedlot entry.',
        keyPointsAr: [
          'التدرج في رفع العلف المركز من 25% إلى 65% على مدار 14-21 يوماً.',
          'تقديم العلف الماليء الخشن (تبن/دريس) أولاً قبل الحبوب المركزية لتحفيز اللعاب واللعاب يعادل الحموضة.',
          'إضافة بيكربونات الصوديوم (0.5-1% من العليقة المركزة) كمُنظّم لحموضة الكرش.'
        ],
        keyPointsEn: [
          'Step concentrates up slowly from 25% to 65% over 14-21 days.',
          'Feed long-stem hay before concentrates to stimulate buffering saliva.',
          'Include 0.5-1.0% sodium bicarbonate in intensive fattening rations.'
        ],
        exerciseAr: 'شغّل حاسبة الأغنام على 40 رأس بوزن 35 كجم وراقب الحصة اليومية وقسّمها إلى 60% مركز و40% خشن.',
        exerciseEn: 'Calculate daily intake for 40 sheep at 35 kg and plan a 60:40 concentrate-to-hay split.'
      },
      {
        id: 'sheep-m2',
        titleAr: 'موازنة الكالسيوم والفوسفور ومنع الحصوات البولية في الذكور',
        titleEn: 'Preventing Urinary Calculi in Ram Lambs',
        durationMin: 15,
        objectiveAr: 'حماية ذكور التسمين من انسداد المجاري البولية عند الإكثار من الحبوب.',
        objectiveEn: 'Maintain a 2:1 Ca:P ratio to protect fattening rams from urolithiasis.',
        keyPointsAr: [
          'الحبوب كالشعير والذرة غنية بالفوسفور وفقيرة بالكالسيوم؛ يجب إبقاء نسبة Ca:P فوق 2:1.',
          'إضافة كلوريد الأمونيوم بنسبة 0.5% في علائق التسمين يحمي الذكور من الترسبات.',
          'ممنوع استخدام أعلاف تحتوي نسبة نحاس مرتفعة (أعلاف الأبقار قد تكون سامة للأغنام!).'
        ],
        keyPointsEn: [
          'Grains are high in P and low in Ca — maintain a strict 2:1 minimum Ca:P ratio.',
          'Add 0.5% ammonium chloride for intensively fed ram lambs to acidify urine.',
          'Strictly avoid cattle mineral mixes high in copper (>15 ppm causes sheep toxicity).'
        ],
        exerciseAr: 'افحص نوع العلف المخصّص للأغنام في الحاسبة وتأكد من توافق البروتين بين 14-16%.',
        exerciseEn: 'Review protein % in Sheep feed types (14-16% target for finishing lambs).'
      },
      {
        id: 'sheep-m3',
        titleAr: 'الرضاعة المبكرة (Creep Feeding) والدفع الغذائي للنعاج',
        titleEn: 'Lamb Creep Feeding & Ewe Flushing',
        durationMin: 15,
        objectiveAr: 'رفع نسبة التوائم في النعاج وتخفيف صدمة فطام الحملان.',
        objectiveEn: 'Increase twinning rate via pre-mating flushing and prepare lambs for weaning.',
        keyPointsAr: [
          'الدفع الغذائي (Flushing): زيادة الطاقة للنعاج قبل التلقيح بـ 3 أسابيع ترفع التوائم 15-20%.',
          'إتاحة علف بادئ (18% بروتين) للحملان من عمر 10 أيام يطوّر حليمات الكرش قبل الفطام.',
          'تجنب تسمين النعاج أكثر من الدرجة 3.5 لأن الدهون الزائدة تعيق الولادة.'
        ],
        keyPointsEn: [
          'Boost energy allowance 3 weeks before breeding (flushing) to increase ovulation.',
          'Offer 18% CP creep feed from Day 10 to develop rumen papillae prior to weaning.',
          'Keep ewe body condition score around 3.0-3.5 before late pregnancy.'
        ],
        exerciseAr: 'راجع جدول التلقيح والحمل للأغنام أسفل نتائج الحاسبة (تبويب التكاثر).',
        exerciseEn: 'Inspect the Sheep Breeding Schedule card under ResultsView.'
      },
      {
        id: 'sheep-m4',
        titleAr: 'تجنب الإجهاد المائي والتسمم المعوي',
        titleEn: 'Vaccination & Fresh Water Discipline',
        durationMin: 15,
        objectiveAr: 'الوقاية باللقاح الرباعي وضمان شرب الماء المستمر.',
        objectiveEn: 'Administer Clostridial vaccines prior to diet step-up and keep troughs clean.',
        keyPointsAr: [
          'التحصين ضد التسمم المعوي (الكولستريديا) قبل تغييرات العلف المكثفة بأسبوعين.',
          'نقص الماء ولو لنصف يوم يقلل أكل العلف فوراً ويزيد خطر الحصوات.',
          'توفير مكمل معدني سائب (أو قالب عند الضرورة) خالٍ من النحاس المضاف وبشكل حر في مكان جاف ومظلل.'
        ],
        keyPointsEn: [
          'Vaccinate against enterotoxemia (CD&T) 2 weeks before intensive grain feeding.',
          'Clean, unrestricted water prevents feed refusal and concentrates dilution.',
          'Provide copper-free free-choice loose mineral supplements in a dry shaded feeder.'
        ],
        exerciseAr: 'استخدم زر تصدير PDF من نتائج الحاسبة لطباعة جدول الحصص للعمال.',
        exerciseEn: 'Export a PDF ration schedule from ResultsView for daily barn feeding staff.'
      },
      {
        id: 'sheep-m5',
        titleAr: 'هندسة الحظائر (Bergerie) والتدفيق الغذائي حسب دليل ITELV',
        titleEn: 'ITELV Sheep Bergerie Sizing & Reproductive Flushing',
        durationMin: 15,
        objectiveAr: 'تطبيق معايير المساحة المغطاة (1.2–1.5 م²/نعجة)، طول المعلف المتزامن، وبروتوكول Flushing لرفع نسبة التوائم.',
        objectiveEn: 'Size barns at 1.2–1.5 m²/ewe with 35–40 cm bunk access and run 3-week pre/post-mating barley flushing.',
        keyPointsAr: [
          'تحتاج النعجة البالغة 1.2 إلى 1.5 م² مساحة مغطاة وحظيرة خارجية مضاعفة، مع 35–40 سم طول معلف لكل رأس لمنع التدافع والإجهاض.',
          'تطبيق التدفيق (Flushing): رفع الشعير/المركز بنحو +300–450 جم/رأس يومياً قبل الطلوقة بـ 3 أسابيع وبعدها بـ 3 أسابيع لزيادة التبويض والتوائم.',
          'راقب بؤر تعفن الظلف (Piétin) في الفرشة الرطبة ونفوق الحملان المفاجئ، والتزم بتلقيح الكلوستريديا قبل الولادة بـ 4–6 أسابيع.'
        ],
        keyPointsEn: [
          'Provide 1.2–1.5 m² covered pen area per mature ewe plus 35–40 cm linear feeder space so all ewes eat simultaneously.',
          'Run Flushing (+300–450 g/day barley/concentrate) 3 weeks pre- and post-mating to lift ovulation and twinning rates.',
          'Keep straw bedding bone-dry to stop foot rot and administer pre-lambing clostridial boosters 4–6 weeks before birth.'
        ],
        exerciseAr: 'افحص بطاقة ITELV للأغنام في صفحة النتائج لمعرفة طول المعلف وبروتوكول التدفيق حسب عدد رؤوسك.',
        exerciseEn: 'Check the ITELV Sheep panel in ResultsView for trough length and flushing supplement by herd size.'
      },
      {
        id: 'sheep-m6',
        titleAr: 'أهم العناصر المعدنية الكبرى والصغرى وعلامات النقص وكيفية ملاحظتها',
        titleEn: 'Essential Macro & Trace Minerals and Deficiency Observation Guide',
        durationMin: 15,
        objectiveAr: 'التمييز بين المعادن الأساسية للقطيع واكتشاف علامات النقص الميدانية مبكراً قبل تدهور الإنتاج والخصوبة.',
        objectiveEn: 'Identify core macro/trace mineral requirements and catch clinical deficiency signs early in the barn.',
        keyPointsAr: [
          'المعادن الكبرى (تُقاس بالنسبة المئوية): الكالسيوم والفوسفور (نسبة Ca:P لا تقل عن 2:1 لمنع الحصوات البولية في الذكور)، المغنيسيوم (نقصه يسبب كزاز المراعي وتشنجات مفاجئة في النعاج المرضعة)، الملح/الصوديوم (ينظم الشهية والماء)، والكبريت والبوتاسيوم.',
          'السيلينيوم (0.10–0.20 ppm DM) مع فيتامين E: نقصه يظهر فوراً بـ"مرض العضلة البيضاء" في الحملان (تيبس الأرجل الخلفية، تقوس الظهر، عدم القدرة على الوقوف، أو نفوق قلبي مفاجئ)، وضعف الخصوبة واحتباس المشيمة في النعاج.',
          'الكوبالت (0.10–0.20 ppm DM): تحتاجه بكتيريا الكرش لصنع فيتامين B12؛ نقصه يسبب هزالاً شديداً، فقدان الشهية، صوفاً خشناً جافاً، وفقر دم رغم وفرة العلف.',
          'الزنك (20–33 ppm DM) واليود (0.50 ppm DM): نقص الزنك يظهر بتقشر الجلد حول الخطم والأظلاف وضعف تماسك الصوف وتراجع خصوبة الكباش؛ بينما يسبب نقص اليود تضخم الغدة الدرقية (الجويتر) في الرقبة وولادة حملان ضعيفة أو قليلة الصوف.',
          'كيف تلاحظ النقص مبكراً؟ راقب القطيع يومياً عند المعلف بحثاً عن: "الوحم/البيكا" (أكل الصوف والتراب والبلاستيك = نقص فوسفور أو ملح أو كوبالت)، بطء نهوض الحملان، جفاف ولمعان الصوف، وحالات احتباس المشيمة وتأخر الشبق.'
        ],
        keyPointsEn: [
          'Macro minerals: Calcium & Phosphorus (keep Ca:P ≥ 2:1 to prevent ram urinary calculi), Magnesium (deficiency triggers grass tetany tremors in lactating ewes), Salt/Sodium (intake drive), Sulfur & Potassium.',
          'Selenium (0.10–0.20 ppm DM) + Vitamin E: deficiency causes White Muscle Disease (stiff rear legs, arched back, inability to stand, sudden cardiac death in lambs) plus retained placentas.',
          'Cobalt (0.10–0.20 ppm DM): required by rumen microbes to synthesize Vitamin B12; deficiency causes wasting, poor appetite, rough wool, and anemia even on good forage.',
          'Zinc (20–33 ppm DM) & Iodine (0.50 ppm DM): low Zn causes scaly skin (parakeratosis), hoof cracks, brittle wool, and poor ram fertility; low I causes thyroid goiter swelling and weak newborn lambs.',
          'How to observe early: watch for pica (wool/dirt/plastic chewing), stiff lambs rising slowly, faded brittle fleece, low appetite, and retained placentas.'
        ],
        exerciseAr: 'افحص 10 نعاج و5 حملان أسبوعياً: تحسس منطقة الرقبة (الغدة الدرقية)، راقب الجلد حول الأنف والأظلاف، وتأكد من عدم وجود ظاهرة أكل الصوف أو لعق الجدران.',
        exerciseEn: 'Run a weekly walk-through checking neck throat area (goiter), muzzle/hoof skin (Zn), lamb gait (Se), and any wool-chewing behavior (P/Co/salt).'
      },
      {
        id: 'sheep-m7',
        titleAr: 'خطر النحاس على الأغنام مقارنة بالماعز والأبقار ونسبة Cu:Mo:S',
        titleEn: 'Copper Toxicity in Sheep vs Goats/Cattle & Cu:Mo:S Balance',
        durationMin: 15,
        objectiveAr: 'حماية القطيع من التسمم النحاسي المزمن والحاد وضبط التوازن الدقيق مع الموليبدينوم والكبريت.',
        objectiveEn: 'Prevent lethal hepatic copper accumulation in sheep by managing Cu limits and Mo/S antagonists.',
        keyPointsAr: [
          'الأغنام هي الأكثر حساسية للنحاس بين المجترات: احتياجها الضيق جداً هو 7–10 ppm فقط من المادة الجافة (DM)، وقد يبدأ التسمم المزمن فوق 10–25 ppm، بينما تتحمل الأبقار والماعز مستويات أعلى بكثير (تُصمّم لها خلطات تحتوي 25–100+ ppm نحاس تكون قاتلة للأغنام).',
          'كيف يحدث التسمم؟ يتراكم النحاس بصمت في الكبد لأسابيع أو أشهر دون أعراض واضحة، ثم عند أي إجهاد مفاجئ (نقل، جز صوف، طقس قاسٍ، تغيير علف) ينفجر الكبد ويطلق كمية هائلة من النحاس بالدم (أزمة انحلال دم حادة).',
          'العلامات الحقلية والخطر القاتل: اصفرار بياض العينين واللثة (يرقان)، بول داكن بلون القهوة أو الشوكولاتة، خمول وانهيار سريع ثم نفوق مفاجئ خلال 24–48 ساعة (وبالتشريح تظهر كلى سوداء/رمادية معدنية).',
          'تفاعل الموليبدينوم (Mo) والكبريت (S): يُفترض إبقاء نسبة النحاس إلى الموليبدينوم بين 5:1 و10:1 مع كبريت 0.15%–0.26% DM. ارتفاع النسبة عن 10:1 يضاعف خطر التسمم، بينما زيادتهما المفرطة تربط النحاس وتسبب نقصاً ثانوياً.',
          'قاعدة ذهبية: يُمنع منعاً باتاً تقديم أملاح أو أعلاف الأبقار أو الماعز أو الدواجن أو الخنازير للأغنام، ويُمنع شرب الأغنام من أحواض غطس الأظلاف المحتوية على كبريتات النحاس، كما تزداد الحساسية في بعض السلالات المستوردة (مثل تيكسيل وسافولك).'
        ],
        keyPointsEn: [
          'Sheep have the narrowest copper safety margin of all ruminants: NRC (2007) requirement is ~7–10 ppm DM, with chronic toxicity starting at >10–25 ppm DM. Cattle/goat/horse mixes (25–100+ ppm Cu) can kill sheep.',
          'Silent mechanism: excess copper stores quietly in the liver for weeks/months until stress (transport, shearing, handling, diet shift) triggers sudden massive liver release and fatal hemolytic crisis.',
          'Clinical warning signs: yellow eyes/gums (jaundice), dark coffee/chocolate-colored urine, sudden weakness and death within 24–48 hours (post-mortem gunmetal-dark kidneys).',
          'Antagonist balance: keep dietary Cu:Mo ratio strictly between 5:1 and 10:1 with sulfur around 0.15%–0.26% DM. Ratios above 10:1 drive toxicity; excess Mo/S binds copper in the rumen.',
          'Strict rule: NEVER feed cattle, goat, poultry, or swine minerals to sheep, and never allow drinking from copper-sulfate footbaths.'
        ],
        exerciseAr: 'اقرأ بطاقة المكونات على كيس العلف أو المكمل المعدني في مزرعتك وتأكد من عبارة "مخصّص للأغنام / بدون نحاس مضاف" وأن النحاس لا يتجاوز 10 ppm.',
        exerciseEn: 'Audit every mineral bag and concentrate label in your barn to confirm sheep-specific formulation with zero added excess copper.'
      },
      {
        id: 'sheep-m8',
        titleAr: 'المقارنة والاختيار بين قوالب اللّحس والخلطات المعدنية السائبة',
        titleEn: 'Mineral Lick Blocks vs Loose Mineral Mixes: Which Fits Your Flock?',
        durationMin: 15,
        objectiveAr: 'اختيار شكل المكمل المعدني الأضمن لصحة القطيع وميزانية المربي حسب نظام التربية.',
        objectiveEn: 'Select between loose mineral mixes and salt/lick blocks based on sheep oral anatomy and target intake.',
        keyPointsAr: [
          'المأكول الفعلي (الفارق الحاسم): نظراً لبنية فم ولسان الأغنام الناعمين، غالباً لا تستطيع لعق سوى أقل من 5 جم/رأس/يوم من القالب الصلب (ما يسبب نقصاً خفياً في السيلينيوم والزنك والكوبالت)، بينما تستهلك الخلطة المعدنية السائبة بسهولة وبانتظام بمعدل 10–25 جم/رأس/يوم.',
          'تجانس الجرعة داخل القطيع: في الخلطة السائبة يحصل كل رأس تقريباً على حصته الكاملة دون تدافع طويل أو تآكل الأسنان الأمامية؛ أما القوالب الصلبة فيحتكرها الحيوان القوي بينما تبقى النعاج الضعيفة والحملان بلا مكملات.',
          'حماية الجو والهدر: تتفوق قوالب اللّحس فقط في سهولة التخزين ومقاومة الرطوبة بالهواء الطلق؛ أما الخلطة السائبة فتحتاج معلفاً معلقاً مظللاً ومقاوماً للمطر والغبار (ويُفضل تغطيته لحماية الفيتامينات).',
          'الاستخدام الأمثل والتكلفة الحقيقية: لا تعتمد على القالب الصلب وحده لتغطية العناصر النادرة في النعاج العشار والمرضعة أو حملان التسمين. اختر **خلطة معدنية سائبة خاصة بالأغنام** (خالِية من النحاس المضاف) كمصدر أساسي، ويمكن الإبقاء على قالب ملح بسيط فقط كعنصر تكميلي أو في المراعي الجافة البعيدة.',
          'نصيحة عملية للمربي: اوزن كمية الخلطة السائبة الموضوعة أسبوعياً واقسمها على عدد الرؤوس لتتأكد من أن الاستهلاك اليومي فعلاً داخل نطاق 10–25 جم/رأس/يوم (إن زاد عن ذلك فامزجها بنسبة ملح أعلى قليلاً للتحكم بالشهية، وإن قلّ فتأكد من نظافة المعلف وجفافه وتوفر الماء).'
        ],
        keyPointsEn: [
          'Actual intake advantage: due to sheep soft tongues/mouths, hard lick blocks typically yield <5 g/head/day (risking hidden Se/Zn/Co deficiency), whereas loose mineral mixes reliably deliver the target 10–25 g/head/day.',
          'Uniform intake & teeth health: loose mixes let weaker ewes and lambs meet requirements quickly without incisor wear; dominant sheep monopolize single hard blocks.',
          'Weather & storage trade-off: blocks tolerate outdoor rain better; loose mixes require a covered, elevated, wind-shielded mineral feeder to prevent clumping and vitamin degradation.',
          'Best-practice choice: always prefer **sheep-specific copper-free loose mineral mixes** as the primary program for breeding ewes and fattening lambs. Use plain salt/mineral blocks only as a backup on distant dry pastures.',
          'Weekly intake check: weigh loose mineral placed minus leftover each week divided by headcount to verify consumption sits cleanly near 10–25 g/head/day.'
        ],
        exerciseAr: 'احسب الكمية الأسبوعية المطلوبة لقطيعك: (عدد الرؤوس × 15 جم × 7 أيام) بالكيلوجرام، وقارنها بما يستهلكه القطيع فعلياً من القالب أو الخلطة السائبة.',
        exerciseEn: 'Calculate target weekly loose mineral weight for your flock (headcount × 15 g × 7 days) and audit real consumption.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما المعدن الخطير على الأغنام عند إعطائها بالخطأ أعلاف أو أملاح أبقار؟',
        questionEn: 'Which mineral is toxic to sheep if cattle mineral mixes are fed by mistake?',
        optionsAr: ['الكالسيوم', 'النحاس (Copper)', 'الصوديوم'],
        optionsEn: ['Calcium', 'Copper', 'Sodium'],
        correctIndex: 1,
        explanationAr: 'الأغنام حساسة جداً لتراكم النحاس في الكبد مقارنة بالأبقار والماعز.',
        explanationEn: 'Sheep accumulate dietary copper rapidly in the liver and suffer hemolytic crisis above ~15-20 ppm.',
      },
      {
        questionAr: 'ما الترتيب الأفضل عند تقديم الوجبة الصباحية للأغنام؟',
        questionEn: 'What is the safest feeding order for intensive sheep rations?',
        optionsAr: ['الأعلاف الخشنة (دريس/تبن) أولاً ثم المركزات', 'المركزات وحدها ثم منع الماء', 'لا فرق'],
        optionsEn: ['Forage/hay first, followed by concentrates', 'Concentrates only without water', 'No difference'],
        correctIndex: 0,
        explanationAr: 'العلف الخشن يحفز إفراز اللعاب القاعدي الذي يبطّن الكرش ويمنع هبوط الأس الهيدروجيني pH عند أكل الحبوب.',
        explanationEn: 'Long-fiber forage triggers alkaline saliva production, buffering rumen acidity before grain fermentation.',
      },
      {
        questionAr: 'ما الهدف من بروتوكول التدفيق الغذائي (Flushing) قبل موسم التلقيح في دليل ITELV للأغنام؟',
        questionEn: 'What is the primary goal of ITELV pre-mating Flushing in breeding ewes?',
        optionsAr: ['تنشيط المبيض ورفع نسبة التوائم وتثبيت الأجنة', 'إزالة الصوف فقط', 'منع شرب الماء'],
        optionsEn: ['Boost ovulation, twinning percentage, and embryo implantation', 'Shear wool faster', 'Reduce water intake'],
        correctIndex: 0,
        explanationAr: 'الدفعة الطاقية بالشعير أو المركز (+20–30%) قبل الطلوقة وبعدها بـ 3 أسابيع ترفع معدل التبويض وإنتاجية القطيع.',
        explanationEn: 'A 20–30% energy/barley boost around mating elevates ovulation rate and twin lambing.',
      },
      {
        questionAr: 'لماذا تُفضَّل الخلطات المعدنية السائبة الخاصة بالأغنام على قوالب اللّحس الصلبة كبرنامج أساسي؟',
        questionEn: 'Why are sheep-specific loose mineral mixes preferred over hard lick blocks?',
        optionsAr: [
          'لأن الأغنام تستهلك منها الكمية الكافية (10–25 جم/يوم) بانتظام مقارنة بأقل من 5 جم/يوم من القالب الصلب',
          'لأن قوالب اللّحس تحتوي دائماً على بروتين خام أعلى من العلف',
          'لأن الأغنام لا تحتاج لأي أملاح معدنية في المراعي',
        ],
        optionsEn: [
          'Sheep reliably consume target 10–25 g/day from loose mixes vs often <5 g/day from hard blocks',
          'Lick blocks contain more crude protein than forage',
          'Sheep need zero trace minerals on pasture',
        ],
        correctIndex: 0,
        explanationAr: 'بنية فم ولسان الأغنام تحدّ من كمية المعادن المستخلصة من القالب الصلب، مما يعرض النعاج والحملان لنقص خفي في السيلينيوم والزنك والكوبالت.',
        explanationEn: 'Sheep mouth anatomy limits scraping from hard blocks, risking chronic trace mineral under-supplementation.',
      },
      {
        questionAr: 'ما هو النطاق الآمن لنسبة النحاس إلى الموليبدينوم (Cu:Mo) لتقليل خطر التسمم النحاسي في الأغنام؟',
        questionEn: 'What dietary Cu:Mo ratio keeps sheep protected from both copper toxicity and secondary deficiency?',
        optionsAr: ['بين 5:1 و 10:1 (مع نحاس 7–10 ppm DM فقط)', 'أعلى من 30:1', 'خلط أملاح الأبقار مع أغنام التسمين'],
        optionsEn: ['Between 5:1 and 10:1 (with 7–10 ppm Cu DM)', 'Above 30:1', 'Feeding cattle minerals to fattening lambs'],
        correctIndex: 0,
        explanationAr: 'الموليبدينوم والكبريت يربطان النحاس الزائد في الكرش؛ وتجاوز نسبة Cu:Mo حاجز 10:1 يرفع خطر تراكم النحاس القاتل في الكبد.',
        explanationEn: 'Molybdenum and sulfur form thiomolybdates that bind excess copper; ratios above 10:1 elevate hemolytic toxicity risk.',
      },
    ],
  },
  {
    iconId: 'dairy_cow',
    category: 'land',
    emoji: '🐄',
    levelAr: 'متوسط ← محترف',
    levelEn: 'Intermediate → Pro',
    durationMinutes: 75,
    learnAnythingSlug: 'biology',
    learnAnythingTitleEn: 'Dairy Cow Metabolism & TMR',
    titleAr: 'دورة تغذية الأبقار الحلوب والخلطة الكاملة (TMR)',
    titleEn: 'Dairy Cattle TMR, Negative Energy Balance & Milk Yield',
    summaryAr: 'إتقان حساب المادة الجافة (DMI)، تغذية بقرة الجفاف قبل الولادة (DCAD) لتفادي حمى الحليب، ورفع دهن وبروتين الحليب.',
    summaryEn: 'Master Dry Matter Intake (DMI), Transition Cow DCAD, Ketosis prevention, and TMR particle-size management.',
    prerequisitesAr: ['حساب نسبة المادة الجافة (%) للسيلاج والتبن', 'فهم مراحل الحلابة (بداية / ذروة / نهاية / جفاف)'],
    prerequisitesEn: ['Forage Dry Matter % testing', 'Lactation stage dynamics (Early/Peak/Dry)'],
    conceptNodes: [
      { id: 'dc-1', labelAr: 'تناول المادة الجافة (DMI)', labelEn: 'Dry Matter Intake (DMI)', tagAr: 'مقياس', tagEn: 'Metric', learnAnythingTopic: 'nutrition' },
      { id: 'dc-2', labelAr: 'المرحلة الانتقالية وحمى الحليب', labelEn: 'Transition Cow & Milk Fever', tagAr: 'رعاية', tagEn: 'Health', learnAnythingTopic: 'veterinary-medicine' },
      { id: 'dc-3', labelAr: 'الخلطة الشاملة (TMR) والألياف', labelEn: 'TMR Mixing & PeNDF', tagAr: 'خلط', tagEn: 'Ration', learnAnythingTopic: 'chemistry' },
      { id: 'dc-4', labelAr: 'حساب العائد فوق تكلفة العلف IOFC', labelEn: 'Income Over Feed Cost (IOFC)', tagAr: 'اقتصاد', tagEn: 'Economics', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'dairy-m1',
        titleAr: 'قاعدة المادة الجافة (DMI) وارتباطها بإدرار الحليب',
        titleEn: 'Maximizing Dry Matter Intake (DMI)',
        durationMin: 20,
        objectiveAr: 'رفع تناول المادة الجافة إلى 3.5-4.0% من وزن البقرة في مرحلة الذروة.',
        objectiveEn: 'Achieve 3.5-4.0% BW dry matter intake during peak lactation.',
        keyPointsAr: [
          'كل 1 كجم مادة جافة إضافية تستهلكه البقرة في الذروة ينتج ~2.0-2.4 كجم حليب إضافي.',
          'دفع العلف قرب البقرة 8-10 مرات يومياً يزيد الاستهلاك بنسبة 5-7%.',
          'بقرة تنتج 35 لتر حليب تشرب ~110-130 لتر ماء يومياً؛ طول الحوض والنظافة عنصر حاسم.'
        ],
        keyPointsEn: [
          'Every extra 1 kg of DMI in early lactation supports 2.0-2.4 kg more milk.',
          'Push up feed 8-10 times per day so fresh TMR stays within reach.',
          'A 35-L milking cow drinks 110-130 L of water daily — sanitize troughs weekly.'
        ],
        exerciseAr: 'أدخل وزن 650 كجم في حاسبة الأبقار الحلوب وتحقق من إجمالي الطاقة (Mcal) والبروتين اليومي.',
        exerciseEn: 'Enter 650 kg average weight for Dairy Cattle in Smart Feed Calculator to inspect Mcal and CP output.'
      },
      {
        id: 'dairy-m2',
        titleAr: 'بقرة الجفاف والوقاية من الكيتوزيس وحمى الحليب',
        titleEn: 'Close-Up Dry Cow & Milk Fever Prevention',
        durationMin: 20,
        objectiveAr: 'تطبيق توازن الأيونات السالبة والموجبة (DCAD) وتقليص الطاقة السالبة بعد الولادة.',
        objectiveEn: 'Use low-DCAD close-up rations to prevent hypocalcemia and ketosis.',
        keyPointsAr: [
          'فترة الجفاف الكلية 55-60 يوماً: (فترة بعيدة + 21 يوماً تحضيرية Close-up قبل الولادة).',
          'خفض البوتاسيوم والصوديوم في علف التحضير (تجنب البرسيم المرتفع البوتاسيوم قبل الولادة) يقي من شلل الولادة.',
          'الحفاظ على NDF الكلي في TMR الحلابة عند 28-32% لضمان اجترار 55-60% من الأبقار وهي مستلقية.'
        ],
        keyPointsEn: [
          'Allow a 55-60 day dry period ending with a specialized 21-day close-up diet.',
          'Avoid high-potassium forages before calving to trigger natural calcium mobilization.',
          'Maintain TMR total NDF at 28-32% so >55% of resting cows chew their cud.'
        ],
        exerciseAr: 'قارن بين علف الذروة وعلف الجفاف داخل الحاسبة ولاحظ تغيّر البروتين والطاقة.',
        exerciseEn: 'Compare Peak Milk vs Dry Cow feed specs in the Dairy Cattle menu.'
      },
      {
        id: 'dairy-m3',
        titleAr: 'منع فرز العلف في الخلطة الكاملة TMR',
        titleEn: 'Penn State Sieve & Anti-Sorting',
        durationMin: 15,
        objectiveAr: 'التأكد أن أول لقمة وآخر لقمة في الطاولة متماثلتان تماماً.',
        objectiveEn: 'Ensure uniform TMR bite consistency to protect milk fat %.',
        keyPointsAr: [
          'إضافة 2-3 لترات ماء أو دبس (مولاس) إذا كانت الخلطة جافة لتلتصق المركزات بالسيلاج.',
          'عدم المبالغة في الخلط (Over-mixing) حتى لا تتكسر الألياف الفعالة فيهبط دهن الحليب.',
          'ارتفاع دهن الحليب دون <3.2% يعكس سلامة صحة الكرش وتوازن الخلطة.'
        ],
        keyPointsEn: [
          'Add water or liquid molasses to dry TMR mixes so fines adhere to forage particles.',
          'Avoid over-mixing long-stem hay that destroys effective fiber (peNDF).',
          'Bulk tank butterfat drops (>0.4% decline) signal sub-acute ruminal acidosis (SARA).'
        ],
        exerciseAr: 'استخدم خصائص العلف المخصّص في الحاسبة لإدخال نسبة البروتين والألياف الخاصة بمزرعتك.',
        exerciseEn: 'Toggle Custom Feed Nutrients in InputForm to match your lab-tested TMR.'
      },
      {
        id: 'dairy-m4',
        titleAr: 'اقتصاديات الكفاءة (كجم حليب / كجم مادة جافة)',
        titleEn: 'Feed Efficiency & IOFC Profitability',
        durationMin: 20,
        objectiveAr: 'استهداف كفاءة 1.4 إلى 1.6 كجم حليب لكل 1 كجم مادة جافة.',
        objectiveEn: 'Maintain Dairy Feed Efficiency at 1.40-1.60 kg ECM per kg DMI.',
        keyPointsAr: [
          'راقب مقياس IOFC = دخل الحليب اليومي - تكلفة العلف اليومية بدلاً من تقليل التكلفة على حساب الحليب.',
          'تبريد حظائر الحلابة بالمراوح والرشاشات يمنع تراجع الإدرار صيفاً بمقدار 20-30%.',
          'اختبار التهاب الضرع الخفي CMT شهرياً يحافظ على إنتاجية الأرباع كاملة.'
        ],
        keyPointsEn: [
          'Optimize Income Over Feed Cost (IOFC) rather than minimizing feed bill blindly.',
          'Provide heat-abatement fans and soakers in holding pens whenever THI exceeds 68.',
          'Run monthly CMT mastitis screening to protect persistent lactation yields.'
        ],
        exerciseAr: 'راقب مؤشر كفاءة الحلابة (kg milk/kg DM) في نتائج الحاسبة عند تغيير السلالة/الوزن.',
        exerciseEn: 'Inspect milk efficiency ratio directly inside ResultsView.'
      },
      {
        id: 'dairy-m5',
        titleAr: 'مؤشر الإجهاد الحراري THI وتخطيط الإسطبلات (دليل ITELV)',
        titleEn: 'ITELV Dairy Étable Layout, THI>=72 & SARA Acidosis Guard',
        durationMin: 15,
        objectiveAr: 'تطبيق أبعاد الإسطبل (7.5 م²/بقرة، 70 سم معلف)، عتبة THI=72، والوقاية من الحماض والتهاب الضرع.',
        objectiveEn: 'Design stalls (7.5 m²/cow, 70 cm bunk), monitor Heat Index THI >= 72, and prevent subacute ruminal acidosis (SARA).',
        keyPointsAr: [
          'مساحة التربية الحرة حسب ITELV: 6–8 م² للبقرة (أو مربط 2.4×1.2 م) مع 70 سم طول معلف و10 سم حوض شرب نظيف لكل بقرة.',
          'بمجرد بلوغ مؤشر الحرارة والرطوبة THI = 72 تنخفض الشهية والحليب 15–25%: شغّل التبريد بالرذاذ والمراوح وأضف بيكربونات الصوديوم 150–200 جم.',
          'تجنب الحماض الكرشي (SARA) بالحفاظ على حصة الأعلاف الخشنة ≥40% من المادة الجافة وفحص الحليب دورياً باختبار كاليفورنيا (CMT).'
        ],
        keyPointsEn: [
          'Provide 7.5 m²/cow loose housing (2.4×1.2 m cubicles), 70 cm feed bunk, and 10 cm clean water trough access per cow.',
          'Above THI 72 run fan-soaker cooling cycles, supplement 150–200 g sodium bicarbonate, and feed 65% of TMR at night.',
          'Keep forage ≥40% of dry matter to prevent SARA acidosis and run routine CMT checks with your vet.'
        ],
        exerciseAr: 'أدخل حرارة الصيف (مثلاً 31°م) في الحاسبة لملاحظة تفعيل إنذار THI في لوحة ITELV للأبقار.',
        exerciseEn: 'Test 31°C ambient temp in InputForm to observe automatic THI >= 72 cooling alerts in ResultsView.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما العلامة الحقلية السريعة التي تدل على كفاءة الألياف الفعالة في الكرش لدى الأبقار الحلوب؟',
        questionEn: 'What quick barn observation confirms adequate effective fiber in dairy cows?',
        optionsAr: ['اجترار أكثر من 55% من الأبقار أثناء استلقائها', 'عدم شرب الماء', 'نوم القطيع طوال اليوم بدون اجترار'],
        optionsEn: ['Over 55% of resting cows chewing their cud', 'Refusing water', 'Zero rumination'],
        correctIndex: 0,
        explanationAr: 'أكثر من 55% اجترار عند الراحة يدل على صحة الكرش واستقرار الأس الهيدروجيني.',
        explanationEn: 'Seeing >55% of resting cows ruminating indicates healthy rumen mat formation.',
      },
      {
        questionAr: 'ما طول فترة الجفاف القياسية الموصى بها لراحة الضرع وتجديد خلايا الحليب قبل الولادة؟',
        questionEn: 'What is the recommended dry period length for high-yielding dairy cows?',
        optionsAr: ['5 أيام', '55 - 60 يوماً', '150 يوماً'],
        optionsEn: ['5 days', '55 - 60 days', '150 days'],
        correctIndex: 1,
        explanationAr: 'فترة 55-60 يوماً تتيح تجدد الأنسجة الحلبية وبناء اللبأ الجيد وتحضير الكرش.',
        explanationEn: 'A 55-60 day dry period allows mammary involution, colostrum quality, and close-up prep.',
      },
      {
        questionAr: 'عند أي قيمة لمؤشر الحرارة والرطوبة (THI) تبدأ البقرة الحلوب في الدخول بمرحلة الإجهاد الحراري وهبوط الحليب؟',
        questionEn: 'At which THI (Temperature-Humidity Index) threshold do dairy cows enter heat stress?',
        optionsAr: ['THI = 45', 'THI >= 72 (يبدأ التبريد من 68–72)', 'THI = 110 فقط'],
        optionsEn: ['THI = 45', 'THI >= 72 (cooling begins around 68–72)', 'THI = 110 only'],
        correctIndex: 1,
        explanationAr: 'تبدأ الأبقار الحلوب بالتأثر الحراري عند THI 68–72، مما يستلزم تبريدها ومنحها 65% من العليقة ليلاً.',
        explanationEn: 'High-yielding cows experience thermal strain starting at THI 68–72, requiring active cooling and night feeding.',
      },
    ],
  },
  {
    iconId: 'beef_cow',
    category: 'land',
    emoji: '🐂',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 60,
    learnAnythingSlug: 'agriculture',
    learnAnythingTitleEn: 'Feedlot Beef & ADG Growth',
    titleAr: 'دورة تسمين العجول وأبقار اللحم (ADG & FCR)',
    titleEn: 'Beef Feedlot Finishing, ADG Targets & Carcass Yield',
    summaryAr: 'منهجية تسمين العجول من مرحلة الشراء والتأقلم إلى مرحلة النهائي لزيادة الوزن اليومي (+1.3-1.6 كجم/يوم) بأقل نسبة دهون زائدة.',
    summaryEn: 'Step-by-step feedlot nutrition from receiving adaptation to high-energy finishing for >1.4 kg ADG.',
    prerequisitesAr: ['تقييم الهيكل العظمي وسلالة العجل', 'تقدير معامل التحويل بين العلائق العالية والخشنة'],
    prerequisitesEn: ['Frame score & breed selection', 'Forage vs concentrate energy density'],
    conceptNodes: [
      { id: 'bf-1', labelAr: 'استقبال العجول وتقليل الإجهاد', labelEn: 'Receiving & Gut Health', tagAr: 'استقبال', tagEn: 'Receiving', learnAnythingTopic: 'veterinary-medicine' },
      { id: 'bf-2', labelAr: 'الترحيل التدريجي للطاقة العالية', labelEn: 'Step-Up Energy Ration', tagAr: 'طاقة', tagEn: 'Energy', learnAnythingTopic: 'nutrition' },
      { id: 'bf-3', labelAr: 'تحليل جودة الذبيحة والتصافي', labelEn: 'Dressing Percentage & Finish', tagAr: 'تسويق', tagEn: 'Yield', learnAnythingTopic: 'economics' },
      { id: 'bf-4', labelAr: 'إدارة المعلف وقراءة البقايا', labelEn: 'Bunk Scoring System', tagAr: 'إدارة', tagEn: 'Bunk', learnAnythingTopic: 'statistics' },
    ],
    modules: [
      {
        id: 'beef-m1',
        titleAr: 'بروتوكول الاستقبال والتأقلم (أول 21 يوماً)',
        titleEn: 'Feedlot Receiving & Stress Recovery',
        durationMin: 15,
        objectiveAr: 'معالجة إجهاد النقل والطفيليات قبل تحميل الكرش بالطاقة.',
        objectiveEn: 'Restore hydration, deworm, and adapt rumen microbes before high-grain rations.',
        keyPointsAr: [
          'أول 3 أيام: دريس جيد + ماء بالفيتامينات والإلكتروليت لتعويض نقص وزن النقل.',
          'مكافحة الطفيليات الداخلية والخارجية وتطعيم التسمم الدموي والمعوي خلال الأسبوع الأول.',
          'فرز العجول حسب الوزن (فروق <50 كجم) يمنع سيطرة الكبار على المعالف.'
        ],
        keyPointsEn: [
          'Days 1-3: High-quality grass hay + electrolytes before pushing concentrates.',
          'Deworm and vaccinate in Week 1 after calves stabilize.',
          'Sort pens by uniform starting weight (<50 kg spread) to stop bunk bullying.'
        ],
        exerciseAr: 'اختبر حساب حصة 20 عجل بوزن 280 كجم مقارنة بمرحلة 450 كجم في الحاسبة.',
        exerciseEn: 'Compare daily feed requirements at 280 kg vs 450 kg for 20 steers.'
      },
      {
        id: 'beef-m2',
        titleAr: 'قراءة المعلف (Bunk Scoring) ومنع التذبذب',
        titleEn: 'Daily Bunk Scoring & Clean-Bunk Discipline',
        durationMin: 15,
        objectiveAr: 'إبقاء الشهية ثابتة دون ترك بقايا حامضة أو تجويع العجول.',
        objectiveEn: 'Eliminate boom-and-bust intake patterns that cause rumen acidosis.',
        keyPointsAr: [
          'السجل المثالي للمعلف قبل الوجبة الصباحية هو "أثر خفيف من الفتات أو فارغ تماماً دون لعق الأرضية بشراهة".',
          'إذا بقيت بقايا >5% ليومين متتاليين، خفّض الوجبة 5% ونظف البقايا المتخمرة فوراً.',
          'التثبيت الدقيق لمواعيد الوجبات (تفاوت أقل من 20 دقيقة يومياً) يحسن FCR بنسبة 4%.'
        ],
        keyPointsEn: [
          'Target Score 0.5 before morning drop: slick bunk with scattered crumbs, calm calves.',
          'Remove spoiled refusals immediately and adjust drop by max 5% per 2 days.',
          'Fixed drop times (±20 min) prevent acidosis and improve gain by ~4%.'
        ],
        exerciseAr: 'استخدم جدول الأوقات الثابت من الحاسبة لبرمجة وجبتين أو 3 وجبات يومياً.',
        exerciseEn: 'Lock your daily drop schedule using the generated calculator feeding intervals.'
      },
      {
        id: 'beef-m3',
        titleAr: 'تسمين المرحلة النهائية والدهون العضلية',
        titleEn: 'High-Energy Finishing & Dressing Yield',
        durationMin: 15,
        objectiveAr: 'تحقيق نسبة تصافي ذبيحة (Dressing %) تفوق 56-60% في السلالات اللحمية.',
        objectiveEn: 'Reach 56-60% dressing yield with balanced marbling.',
        keyPointsAr: [
          'علف النهائي يعتمد 75-80% مركزات غنية بالذرة والشعير المجروش مع 20-25% ألياف خشنة.',
          'تغيير نسبة البروتين من 14.5% في البداية إلى 12-12.5% عند الأوزان الثقيلة يوفر مالاً كبيراً.',
          'جعل حبوب الذرة مجروشة خشنة وليس بودرة ناعمة يقلل خطر خراجات الكبد.'
        ],
        keyPointsEn: [
          'Finisher diets run ~75-80% grain concentrate + 20-25% effective roughage.',
          'Lower CP toward 12-12.5% above 400 kg live weight to cut protein cost without slowing gain.',
          'Cracked/rolled corn reduces rapid fermentation spikes and liver abscesses compared to flour.'
        ],
        exerciseAr: 'بدّل نوع العلف بين التسمين المتوسط والنهائي في الحاسبة وقارن البروتين والطاقة.',
        exerciseEn: 'Compare Grower vs Finisher feed types under Beef Cattle.'
      },
      {
        id: 'beef-m4',
        titleAr: 'اكتشاف نقطة البيع المثالية حسابياً',
        titleEn: 'Marginal Cost vs Marginal Gain Exit Point',
        durationMin: 15,
        objectiveAr: 'تحديد متى يصبح إبقاء العجل في الحظيرة أقل ربحية من بيعه.',
        objectiveEn: 'Identify when rising FCR makes additional days on feed unprofitable.',
        keyPointsAr: [
          'كلما اقترب العجل من النضج الكامل، يتجه الوزن المضاف للدهون لا اللحم ويرتفع FCR إلى >8.',
          'احسب تكلفة كل 1 كجم زيادة يومية = (تكلفة العلف اليومية ÷ الزيادة اليومية)؛ بع عندما تقترب من سعر السوق.',
          'تجفيف أرضية الحظيرة باستمرار يمنع تعفن الحوافر الذي يوقف الأكل ويهبط بالوزن.'
        ],
        keyPointsEn: [
          'As steers finish, fat deposition drives FCR up from ~5.5 to >8.0.',
          'Calculate daily cost per kg gain and market stock before marginal cost exceeds meat price.',
          'Maintain dry, well-bedded pens to prevent foot rot that stalls intake.'
        ],
        exerciseAr: 'أدخل وزن 520 كجم وسعر العلف لترى التكلفة الشهرية ومقارنة الجدوى.',
        exerciseEn: 'Run a 520 kg weight check with feed pricing to assess marginal monthly feeding cost.'
      },
      {
        id: 'beef-m5',
        titleAr: 'مواصفات حظائر التسمين ومراقبة الحماض والظلف (ITELV)',
        titleEn: 'ITELV Feedlot Pen Sizing, Bunk Space & Acidosis Control',
        durationMin: 12,
        objectiveAr: 'تطبيق كثافة العجول (3.8–5.5 م²/رأس)، التهوية، والتوقي من الحماض الكرشي.',
        objectiveEn: 'Apply 3.8–5.5 m²/head feedlot space, 70 cm bunk length, and 25–30% roughage minimum to prevent grain bloat.',
        keyPointsAr: [
          'خصص 3.8 م² للعجل المتوسط و5.5 م² للعجول الثقيلة (>350 كجم) مع 70 سم طاولة علفية عند التغذية المحدودة.',
          'لا تنزل الألياف الفعالة عن 25–30% من المادة الجافة، وراقب الروث الرغوي أو العرج الدال على التهاب الصفائح (Laminitis).',
          'الالتزام بحمامات الظلف الأسبوعية وبرامج التلقيح الرسمية (الحمى القلاعية والكلوستريديا) تحت إشراف البيطري.'
        ],
        keyPointsEn: [
          'Allocate 3.8–5.5 m² per feedlot animal and 70 cm feed bunk length for equal access.',
          'Never drop effective forage below 25–30% of DM; monitor frothy watery manure or arched-back lameness.',
          'Run weekly copper-sulfate footbaths and stay aligned with national FMD & clostridial vaccination schedules.'
        ],
        exerciseAr: 'راجع مساحة الحظيرة وطول الطاولة العلفية في لوحة ITELV داخل صفحة النتائج.',
        exerciseEn: 'Review feedlot barn area and bunk sizing in the ITELV panel inside ResultsView.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يُنصح بفرز العجول حسب تقارب الوزن في نفس الحظيرة؟',
        questionEn: 'Why should feedlot calves be penned in uniform weight groups?',
        optionsAr: ['لتجميل شكل المزرعة', 'لمنع العجول الكبيرة من منع الصغيرة عن المعلف', 'لتغيير لون العلف'],
        optionsEn: ['For aesthetics', 'To prevent heavy calves from dominating lighter ones at the bunk', 'To change ration color'],
        correctIndex: 1,
        explanationAr: 'التنافس الاجتماعي يجعل العجول الأصغر تبقى جائعة ثم تأكل بشراهة فتصاب بالحموضة.',
        explanationEn: 'Social dominance causes timid lighter calves to miss meals or binge unevenly.',
      },
      {
        questionAr: 'ماذا يحدث لمعامل التحويل FCR كلما اقترب العجل من الوزن الثقيل الكامل؟',
        questionEn: 'What happens to FCR as beef cattle get heavier toward full market maturity?',
        optionsAr: ['يرتفع الرقم (تقل الكفاءة) لارتفاع الطاقة اللازمة لتكوين الدهن', 'ينخفض إلى الصفر', 'يبقى ثابتاً للأبد'],
        optionsEn: ['FCR increases because fat requires more energy than lean muscle', 'Drops to zero', 'Never changes'],
        correctIndex: 0,
        explanationAr: 'بناء اللحم يحتوي ماءً كثيراً وتكلفته الحرارية أقل من الدهون؛ لذا كلما زاد التسمين زاد استهلاك العلف لكل 1 كجم وزن.',
        explanationEn: 'Fat tissue contains far less water and more energy per kg than lean muscle, raising FCR.',
      },
      {
        questionAr: 'ما العلامة الحقلية التي تحذّر من إصابة عجول التسمين بحماض الكرش تحت الحاد (SARA)؟',
        questionEn: 'Which field sign warns of subacute ruminal acidosis (SARA) in finishing beef cattle?',
        optionsAr: ['روث مائي رغوي بفقاعات وحبوب غير مهضومة مع عرج الصفائح', 'زيادة الاجترار المريح', 'شرب الماء بانتظام'],
        optionsEn: ['Bubbly watery manure with undigested grain & laminitis', 'Steady relaxed rumination', 'Normal drinking'],
        correctIndex: 0,
        explanationAr: 'الإفراط في الحبوب المطحونة يخفض pH الكرش ويسبب إسهالاً رغوياً والتهاباً في الظلف؛ العلاج بالرفع التدريجي للتبن الطويل والبيكربونات.',
        explanationEn: 'Excess finely ground grain crashes rumen pH, causing bubbly scours and laminitis.',
      },
    ],
  },
  {
    iconId: 'camel',
    category: 'land',
    emoji: '🐪',
    levelAr: 'مبتدئ ← متقدم',
    levelEn: 'Beginner → Pro',
    durationMinutes: 60,
    learnAnythingSlug: 'biology',
    learnAnythingTitleEn: 'Camelid Physiology & Desert Nutrition',
    titleAr: 'كورس تغذية ورعاية الإبل (الحليب، التسمين، الهجن)',
    titleEn: 'Dromedary Camel Nutrition, Racing & Dairy Rations',
    summaryAr: 'فهم الكفاءة الفريدة للكرش الكاذب لدى الإبل (إعادة تدوير اليوريا)، علائق النوق الحلوب، الحاشي، وهجن السباق.',
    summaryEn: 'Master camelid pseudo-ruminant urea recycling, dairy camel rations, young calf fattening, and racing stamina.',
    prerequisitesAr: ['فسيولوجيا الإبل الصحراوية والكرش ذو الـ 3 حجرات', 'تحمّل الملوحة والأعلاف الخشنة'],
    prerequisitesEn: ['3-chamber pseudo-ruminant anatomy', 'Desert browse & salt tolerance'],
    conceptNodes: [
      { id: 'cm-1', labelAr: 'كفاءة هضم الألياف وتدوير اليوريا', labelEn: 'Urea Recycling & Low Protein Need', tagAr: 'فسيولوجيا', tagEn: 'Biology', learnAnythingTopic: 'biology' },
      { id: 'cm-2', labelAr: 'تغذية النوق الحلوب والحاشي', labelEn: 'Dairy She-Camels & Calves', tagAr: 'إنتاج', tagEn: 'Dairy', learnAnythingTopic: 'nutrition' },
      { id: 'cm-3', labelAr: 'علائق هجن السباق والطاقة', labelEn: 'Racing Camel Stamina', tagAr: 'طاقة', tagEn: 'Sport', learnAnythingTopic: 'biochemistry' },
      { id: 'cm-4', labelAr: 'التوازن المعدني والملوحة', labelEn: 'Minerals & Salt Balance', tagAr: 'معادن', tagEn: 'Minerals', learnAnythingTopic: 'chemistry' },
    ],
    modules: [
      {
        id: 'camel-m1',
        titleAr: 'أسرار كفاءة الإبل الغذائية والاحتياج الحقيقي للمادة الجافة',
        titleEn: 'Camel Digestive Efficiency & Low Maintenance Intake',
        durationMin: 15,
        objectiveAr: 'تجنب الإفراط في العلف المركز واحترام معدل 1.8 - 2.2% من وزن الجسم.',
        objectiveEn: 'Respect camels natural 1.8-2.2% BW dry matter intake and avoid overfeeding grain.',
        keyPointsAr: [
          'تستهلك الإبل كمية مادة جافة أقل من الأبقار (~2% من الوزن)، لكنها تهضم الألياف القاسية بكفاءة مدهشة.',
          'تعيد الإبل تدوير اليوريا عبر اللعاب للكرش، لذا لا تحتاج بروتيناً خاماً يتجاوز 11-14%.',
          'الإكثار المفاجئ من الشعير يسبب "البشمة" (تخمة الكرش) أو التهاب الحافر الحاد.'
        ],
        keyPointsEn: [
          'Camels require lower DMI (~2% BW) than cattle yet extract more energy from coarse roughage.',
          'Superior salivary urea recycling keeps maintenance CP requirements modest (11-14%).',
          'Excessive abrupt barley causes acute rumen impaction and metabolic laminitis.'
        ],
        exerciseAr: 'شغّل حاسبة الإبل لقطيع من 15 ناقة بوزن 520 كجم ولاحظ فرق الكمية عن الأبقار.',
        exerciseEn: 'Compare 15 camels at 520 kg vs cattle feed volume inside Smart Feed Calculator.'
      },
      {
        id: 'camel-m2',
        titleAr: 'تغذية النوق الحلوب وإنتاج حليب الإبل',
        titleEn: 'Lactating She-Camel Rations',
        durationMin: 15,
        objectiveAr: 'رفع إنتاج حليب النوق الغني بفيتامين C مع الحفاظ على خصوبة القطيع.',
        objectiveEn: 'Support sustained lactation yields (6-14 L/day) with adequate water & minerals.',
        keyPointsAr: [
          'تحتاج الناقة الحلوب بروتين 13-15% مع إضافة البرسيم الجاف أو السيلاج بجانب الشعير والنخالة.',
          'توفير مياه شرب عذبة (أو قليلة الملوحة) باستمرار يرفع الإدرار بنسبة تصل إلى 25%.',
          'معدل التحويل في تسمين الحاشي الصغير (عمر 6-18 شهراً) أفضل بكثير من الإبل البالغة.'
        ],
        keyPointsEn: [
          'Lactating camels thrive on 13-15% CP mixing quality alfalfa hay with moderate grains.',
          'Unrestricted fresh water raises daily milk output by up to 25% compared to desert restriction.',
          'Weaned calves (6-18 months) convert feed much more efficiently than mature camels.'
        ],
        exerciseAr: 'جرّب علائق الحليب والتسمين والهجن في قائمة الأعلاف الخاصة بالإبل في الحاسبة.',
        exerciseEn: 'Switch between Dairy, Fattening, and Racing feed options for Camels.'
      },
      {
        id: 'camel-m3',
        titleAr: 'تغذية هجن السباق واستدامة الطاقة',
        titleEn: 'Racing Camel Energy & Electrolyte Management',
        durationMin: 15,
        objectiveAr: 'توفير طاقة نظيفة للسباقات بدون زيادة الوزن الدهني أو التهابات العضلات.',
        objectiveEn: 'Optimize slow-release energy and electrolyte recovery for endurance/sprint racing.',
        keyPointsAr: [
          'الاعتماد على الشوفان والشعير المقشور أو المنقوع والتمور منزوعة النوى كمصدر طاقة سريع قبل التدريب.',
          'السيلينيوم وفيتامين E أساسيان جداً لوقاية عضلات القوائم والظهر أثناء المضمار.',
          'الراحة المائية وإعادة الشوارد بعد السباقات الطويلة ضرورة قصوى.'
        ],
        keyPointsEn: [
          'Blend oats, soaked barley, and pitted dates alongside quality dry hay.',
          'Supplement Selenium and Vitamin E to protect hindquarter and back muscles.',
          'Administer balanced electrolyte hydration after intense speed trials.'
        ],
        exerciseAr: 'راجع جدول الوجبات الثلاثي الموصى به للهجن وحسب التكلفة الشهرية للرأس.',
        exerciseEn: 'Inspect meal scheduling and cost per racing camel in ResultsView.'
      },
      {
        id: 'camel-m4',
        titleAr: 'المعادن الصحراوية ومشاكل نقص الأملاح',
        titleEn: 'Desert Mineral Deficiencies & Pica Control',
        durationMin: 15,
        objectiveAr: 'تجنب ظاهرة أكل الرمل والعظام بسبب نقص الفوسفور والنحاس.',
        objectiveEn: 'Stop osteophagia (bone/sand chewing) by supplying balanced P, Salt, and Trace minerals.',
        keyPointsAr: [
          'تستهلك الإبل كميات أعلى من ملح الطعام (NaCl) مقارنة ببقية المجترات الصحراوية.',
          'قوالب الملح والأملاح الدقيقة (زنك، منغنيز، نحاس، سيلينيوم) ضرورية للخصوبة ومقاومة الجرب.',
          'مراقبة فترة العشار (12.5-13 شهراً) ودعم آخر شهرين بفيتامينات A-D3-E.'
        ],
        keyPointsEn: [
          'Camels require higher sodium chloride levels than temperate ruminants.',
          'Trace mineral blocks (Zn, Cu, Se, Mn) curb pica and improve coat & fertility.',
          'Support the final 2 months of the ~390-day gestation with A-D3-E supplementation.'
        ],
        exerciseAr: 'تصفّح بطاقة جدول التكاثر والحمل للإبل أسفل نتائج الحاسبة.',
        exerciseEn: 'Check the Camel gestation and breeding timeline card in ResultsView.'
      },
      {
        id: 'camel-m5',
        titleAr: 'مرض الكراف (نقص الفوسفور)، الذباب (Trypanosoma) ومعايير الحظائر الصحراوية',
        titleEn: 'ITELV/ITDAS Camel Health: Krafft, Surra (El-Debab) & Yard Standards',
        durationMin: 12,
        objectiveAr: 'تشخيص مؤشرات أمراض الإبل الصحراوية المبكرة (الكراف، الذباب، الجرب) وتخطيط المربض الرملي.',
        objectiveEn: 'Recognize early signs of Krafft disease, trypanosomiasis (El-Debab), and sarcoptic mange, and size arid-zone yards.',
        keyPointsAr: [
          'مساحة المربض الموصى بها 15–20 م² للرأس البالغة بأرضية رملية جافة مرتفعة وسياج ≥1.8 م وتظليل جزئي.',
          'مكعبات الملح + الفوسفور + النحاس (NaCl + P + Cu) تمنع مرض "الكراف" (لين العظام والعرج وقرض العظام/Pica).',
          'فحص مسحات الدم قبل وبعد موسم الذباب للوقاية من داء المثقبيات (الذباب/Surra) المسبب للهزال والإجهاض، مع استشارة البيطري فوراً.'
        ],
        keyPointsEn: [
          'Provide 15–20 m² per adult camel on well-drained dry sand pads with ≥1.8 m fencing and partial shade.',
          'Supply NaCl + Phosphorus + Copper mineral licks year-round to prevent Krafft osteomalacia and bone chewing.',
          'Screen blood smears for Trypanosomiasis (El-Debab) before and after fly season with a licensed camel vet.'
        ],
        exerciseAr: 'راجع لوحة ITELV/ITDAS للإبل في النتائج لمطالعة مساحة المربض والوقاية الصحراوية.',
        exerciseEn: 'Open the ITELV/ITDAS Camel tab in ResultsView to review mineral blocks and early health triage.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا تحتاج الإبل نسبة بروتين أقل في العلف مقارنة بالأبقار عالية الإدرار؟',
        questionEn: 'Why can camels thrive on lower dietary crude protein % than cattle?',
        optionsAr: ['لإعادة تدوير اليوريا بكفاءة عالية عبر اللعاب إلى الكرش', 'لأنها لا تهضم البروتين', 'لأنها تأكل البلاستيك'],
        optionsEn: ['High urea recycling efficiency via saliva back into the forestomach', 'They do not use protein', 'Because of hump fat'],
        correctIndex: 0,
        explanationAr: 'الإبل تحتفظ باليوريا وتعيد ضخها للكرش لتُصنّع بها الميكروبات بروتيناً حيوياً حتى مع مراعٍ جافة.',
        explanationEn: 'Camels recycle blood urea back to microbes, synthesizing protein efficiently from poor forage.',
      },
      {
        questionAr: 'كم تبلغ مدة حمل الناقة تقريباً؟',
        questionEn: 'Approximately how long is a dromedary camel gestation period?',
        optionsAr: ['5 أشهر', '9 أشهر', '12.5 إلى 13 شهراً (~390 يوماً)'],
        optionsEn: ['5 months', '9 months', '12.5 to 13 months (~390 days)'],
        correctIndex: 2,
        explanationAr: 'تمتد فترة حمل الناقة قرابة 380-395 يوماً (قرابة 13 شهراً).',
        explanationEn: 'Dromedary gestation lasts roughly 380-395 days (about 13 months).',
      },
      {
        questionAr: 'ما السبب الرئيسي وراء "مرض الكراف" وقرض العظام والرمل (Pica) عند الإبل في الصحراء؟',
        questionEn: 'What causes Krafft osteomalacia and bone-chewing (Pica) in desert camels?',
        optionsAr: ['نقص الفوسفور والكالسيوم والنحاس والملح', 'شرب ماء بارد', 'أكل الشعير'],
        optionsEn: ['Deficiency of Phosphorus, Calcium, Copper & Salt', 'Cold drinking water', 'Eating barley'],
        correctIndex: 0,
        explanationAr: 'المراعي الصحراوية فقيرة بالفوسفور والنحاس، مما يوجب توفير قوالب أملاح NaCl+P+Cu بانتظام.',
        explanationEn: 'Arid browse lacks P and Cu, making daily P-Cu-NaCl mineral blocks mandatory.',
      },
    ],
  },
  {
    iconId: 'dairy_goat',
    category: 'land',
    emoji: '🐐',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 55,
    learnAnythingSlug: 'agriculture',
    learnAnythingTitleEn: 'Dairy Goat Husbandry',
    titleAr: 'دورة تربية وتغذية الماعز الحلوب (سانين، ألبين، دمشقي)',
    titleEn: 'Dairy Goat Nutrition, Milk Solids & Browser Habits',
    summaryAr: 'تعلّم كيف تختلف تغذية الماعز الحلوب (المنتقي القضمِي) عن الأغنام، ضبط المادة الجافة إلى 4-4.5%، وحماية الحليب والأجبان من النكهات غير المرغوبة.',
    summaryEn: 'Understand goats natural browsing behavior, high 4-4.5% BW intake, forage selectivity, and cheese milk quality.',
    prerequisitesAr: ['فهم السلوك الغذائي الانتقائي للماعز', 'الفرق في احتياج النحاس بين الماعز والأغنام'],
    prerequisitesEn: ['Selective browser feeding behavior', 'Higher mineral & copper needs vs sheep'],
    conceptNodes: [
      { id: 'dg-1', labelAr: 'الانتقائية وسعة الكرش', labelEn: 'Selective Browsing & High Intake', tagAr: 'سلوك', tagEn: 'Behavior', learnAnythingTopic: 'biology' },
      { id: 'dg-2', labelAr: 'تغذية السلالات عالية الإدرار', labelEn: 'Saanen / Alpine Rationing', tagAr: 'ألبان', tagEn: 'Dairy', learnAnythingTopic: 'nutrition' },
      { id: 'dg-3', labelAr: 'رفع نسبة الدهن وبروتين الجبن', labelEn: 'Milk Fat & Cheese Yield', tagAr: 'جودة', tagEn: 'Quality', learnAnythingTopic: 'chemistry' },
      { id: 'dg-4', labelAr: 'الطفيليات المعوية والتجفيف', labelEn: 'Parasite Resistance & Dry-Off', tagAr: 'صحة', tagEn: 'Health', learnAnythingTopic: 'veterinary-medicine' },
    ],
    modules: [
      {
        id: 'goat-m1',
        titleAr: 'سلوك الماعز الانتقائي واحتياجه المرتفع من الوزن',
        titleEn: 'Browser Habits & 4% Body Weight Intake',
        durationMin: 15,
        objectiveAr: 'رفع نظافة المعلف واستغلال انتقائية الماعز بدلاً من خسارة العلف.',
        objectiveEn: 'Design feeders and rations matching goats higher DMI per kg body weight.',
        keyPointsAr: [
          'تستهلك العنزة الحلوب مادة جافة تعادل 4.0-4.5% من وزنها (أعلى نسبياً من الأبقار والأغنام!).',
          'الماعز يرفض العلف الملوث بالبراز أو الأرضية؛ المعالف المرتفعة توفر 20% هدر.',
          'يحتاج الماعز إلى نسبة نحاس أعلى من الأغنام لصحة الشعر والخصوبة ومناعة الطفيليات.'
        ],
        keyPointsEn: [
          'High-yield dairy goats consume 4.0-4.5% of BW in dry matter daily.',
          'Raised keyhole feeders prevent wastage since goats refuse soiled or trampled hay.',
          'Unlike sheep, goats tolerate and require higher dietary copper (10-20 ppm).'
        ],
        exerciseAr: 'اختر الماعز الحلوب في الحاسبة بوزن 60 كجم ولاحظ الحصة لكل رأس بالغرام يومياً.',
        exerciseEn: 'Test a 60 kg Dairy Goat in Smart Feed Calculator and note daily feed per head.'
      },
      {
        id: 'goat-m2',
        titleAr: 'تحسين دهن الحليب وصناعة الأجبان',
        titleEn: 'Protecting Milk Butterfat for Cheese Yield',
        durationMin: 15,
        objectiveAr: 'منع ظاهرة انخفاض الدهن بالحفاظ على الألياف الطويلة.',
        objectiveEn: 'Prevent milk-fat depression using long-stem legume and grass hay.',
        keyPointsAr: [
          'إبقاء نسبة العلف الخشن (أوراق البرسيم والأعلاف المالئة) فوق 45-50% يحفظ دهن الحليب للأجبان.',
          'الذرة المجروشة واللب البنجري (Beet Pulp) مصادر ممتازة للألياف المهضومة والطاقة النظيفة.',
          'إبعاد التيوس (الذكور) عن حظائر الإناث وقت الحلابة يمنع انتقال الرائحة إلى الحليب.'
        ],
        keyPointsEn: [
          'Keep roughage at 45-50%+ of total ration to maintain butterfat for cheesemaking.',
          'Beet pulp provides highly digestible fiber without spiking rumen acid.',
          'House bucks separately downwind from milking does to avoid off-flavors in milk.'
        ],
        exerciseAr: 'قارن بين علف السانين عالي الإدرار وعلف الصيانة في قائمة أعلاف الماعز.',
        exerciseEn: 'Compare high-production vs maintenance Dairy Goat feed types.'
      },
      {
        id: 'goat-m3',
        titleAr: 'رعاية الكيدز (الجديان) ومرحلة العشار',
        titleEn: 'Kids Colostrum & Pregnancy Toxemia',
        durationMin: 15,
        objectiveAr: 'حماية الأمهات متعددة الأجنة من تسمم الحمل في الأسابيع الـ 6 الأخيرة.',
        objectiveEn: 'Prevent late-pregnancy ketosis in does carrying twins or triplets.',
        keyPointsAr: [
          'الجنين ينمو بنسبة 70% في آخر 6 أسابيع؛ هنا نرفع الطاقة المركزة مع تقليل الحجم الماليء المزعج للرحم.',
          'تقديم السرسوب (اللبأ) خلال أول ساعتين بنسبة 10% من وزن الجدي يضمن المناعة.',
          'النظافة وتجفيف الفرشة يحميان الحوافر من التعفن والمفاصل من التورم.'
        ],
        keyPointsEn: [
          '70% of fetal growth happens in the final 6 weeks — gradually raise energy density.',
          'Feed 10% BW clean colostrum within 2 hours of birth.',
          'Regular hoof trimming and dry bedding stop foot rot.'
        ],
        exerciseAr: 'استخدم قسم مواعيد التغذية لتحديد 3 وجبات متوازنة تقلل امتلاء الكرش المفاجئ.',
        exerciseEn: 'Split concentrates into 2-3 small meals using the calculator schedule.'
      },
      {
        id: 'goat-m4',
        titleAr: 'الوقاية من الديدان والمراقبة عبر فحص جفن العين (FAMACHA)',
        titleEn: 'Targeted Deworming & FAMACHA Checks',
        durationMin: 10,
        objectiveAr: 'حفظ فعالية مضادات الطفيليات والحد من فقر الدم الناتج عن دودة الهيمونكوس.',
        objectiveEn: 'Control Haemonchus stomach worms selectively without breeding drug resistance.',
        keyPointsAr: [
          'فحص باطن جفن العين السفلي كل 3 أسابيع؛ الجفن الشاحب يعني حاجة فورية للعلاج والحديد.',
          'التناوب الرعوي وعدم الرعي في الساعات الأولى الندية يقللان ابتلاع اليرقات.',
          'معدل التحويل للتر الحليب ممتاز إذا توفرت حصة الماء (8-12 لتر/يوم/عنزة).'
        ],
        keyPointsEn: [
          'Score lower eyelid color every 3 weeks; treat anemic pale eyelids promptly.',
          'Avoid grazing wet morning dew pasture where larvae migrate onto grass tips.',
          'Guarantee 8-12 L clean water daily per milking doe.'
        ],
        exerciseAr: 'احسب التكلفة الشهرية لقطيع ماعز مكون من 30 رأس في الحاسبة.',
        exerciseEn: 'Calculate monthly feed cost for a 30-doe herd in your local currency.'
      },
      {
        id: 'goat-m5',
        titleAr: 'مساحة حظيرة الماعز، نسبة الفحول، والتحصين (ITELV)',
        titleEn: 'ITELV Dairy Goat Barn Density, Flushing & Biosecurity',
        durationMin: 12,
        objectiveAr: 'تجهيز الحظيرة بـ 1.5 م²/عنزة ومنع تيارات الهواء والرطوبة.',
        objectiveEn: 'Provide 1.5 m²/doe covered pen area, 1:30 buck ratio, and dry draft-free bedding.',
        keyPointsAr: [
          'خصص 1.5 م² مساحة مغطاة للعنزة البالغة + 38–40 سم طول معلف + فحل (تيس) واحد لكل 25–30 عنزة.',
          'الماعز شديد الحساسية للرطوبة والبرد وتيارات الهواء: ارفع الشبابيك فوق 1.8 م وحافظ على جفاف الفرشة تماماً.',
          'تحضير الماعز في آخر 6 أسابيع قبل الولادة (Steaming-up) يمنع تسمم الحمل ويرفع إنتاج السرسوب.'
        ],
        keyPointsEn: [
          'Provide 1.5 m² covered space per mature doe, 38–40 cm trough length, and a 1:30 buck-to-doe breeding ratio.',
          'Goats are highly sensitive to damp drafts: use high ventilation louvers (>1.8 m) and deep dry straw.',
          'Gradual late-gestation steaming-up protects twin-bearing does against ketosis and boosts colostrum quality.'
        ],
        exerciseAr: 'تفقد بطاقة ITELV للماعز الحلوب أسفل نتائج الحاسبة لمراجعة المساحة والوقاية.',
        exerciseEn: 'Check the ITELV panel under ResultsView for dairy goat stall area and prophylaxis timing.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما السبب الأهم لاستخدام معالف مرتفعة ومقسّمة للماعز الحلوب؟',
        questionEn: 'Why are elevated keyhole feeders essential for dairy goats?',
        optionsAr: ['لأن الماعز يرفض أكل العلف الملوث أو المداس بالأقدام فيزيد الهدر', 'لإطالة رقبته', 'لتقليل الضوء'],
        optionsEn: ['Goats reject soiled/trampled feed, cutting up to 20% waste', 'To stretch necks', 'To block sunlight'],
        correctIndex: 0,
        explanationAr: 'الماعز نظيف وانتقائي في غذائه ويرفض الأعلاف التي سقطت على الأرضية، مما يجعل المعالف المرتفعة استثماراً يوفر العلف.',
        explanationEn: 'Goats will starve rather than eat soiled forage; raised feeders slash hay wastage drastically.',
      },
      {
        questionAr: 'ما خطورة تجويع أو نقص الطاقة للعنزة الحامل بتوأم في آخر شهر قبل الولادة؟',
        questionEn: 'What happens if twin-bearing does lack sufficient energy in late pregnancy?',
        optionsAr: ['الإصابة بتسمم الحمل (Ketosis)', 'زيادة عمر الأسنان', 'سقوط القرون'],
        optionsEn: ['Pregnancy toxemia (Ketosis)', 'Longer teeth', 'Horn shedding'],
        correctIndex: 0,
        explanationAr: 'حجم الأجنة يضغط على الكرش مما يقلل السعة؛ إن لم تكن الطاقة مركزة في العلف تحلّلت دهون الأم مسببة تسمم الحمل.',
        explanationEn: 'Limited rumen space plus high fetal energy demand causes rapid fat mobilization and fatal ketosis.',
      },
      {
        questionAr: 'ما المساحة المغطاة الموصى بها للعنزة الحلوب البالغة في حظائر ITELV؟',
        questionEn: 'What covered barn area per mature dairy doe does ITELV recommend?',
        optionsAr: ['0.3 م² فقط', '1.5 م² مع حوش خارجي وتهوية مرتفعة خالية من التيارات', '12 م²'],
        optionsEn: ['0.3 m² only', '1.5 m² plus outdoor run & high draft-free vents', '12 m²'],
        correctIndex: 1,
        explanationAr: 'تحتاج العنزة الحلوب نحو 1.5 م² داخل الحظيرة لتفادي التزاحم والانزلاق على الأرضية الرطبة.',
        explanationEn: '1.5 m² indoor space per doe avoids crowding, udder bruising, and damp pneumonia.',
      },
    ],
  },
  {
    iconId: 'rabbit',
    category: 'land',
    emoji: '🐇',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 55,
    learnAnythingSlug: 'biology',
    learnAnythingTitleEn: 'Lagomorph Digestion & Cuniculture',
    titleAr: 'دورة تربية وتغذية الأرانب (تسمين وأمهات)',
    titleEn: 'Rabbit Farming: Cecotrophy, Fiber & Weaning Care',
    summaryAr: 'أسرار الجهاز الهضمي للأرانب (الاجترار الكاذب/السيكوتروفي)، أهمية الألياف الخام (14-16%) لمنع الانتفاخ، والتسمين الاقتصادي في 70-75 يوماً.',
    summaryEn: 'Master hindgut cecotrophy, minimum 14-16% crude fiber to prevent mucoid enteritis, and 70-day market finishing.',
    prerequisitesAr: ['معرفة ظاهرة الاجترار الأعوري (الزبل الليلي اللين)', 'عدم تقبل الأرانب للتغيير المفاجئ في العلف'],
    prerequisitesEn: ['Cecotrophy soft-pellet digestion', 'Sensitivity to sudden ration changes'],
    conceptNodes: [
      { id: 'rb-1', labelAr: 'الألياف الفعالة وصحة الأعور', labelEn: 'Cecum Health & 15% Fiber', tagAr: 'هضم', tagEn: 'Gut', learnAnythingTopic: 'biology' },
      { id: 'rb-2', labelAr: 'الاجترار الأعوري والفيتامينات', labelEn: 'Cecotrophy & B-Vitamins', tagAr: 'تغذية', tagEn: 'Nutrition', learnAnythingTopic: 'nutrition' },
      { id: 'rb-3', labelAr: 'الأم المرضعة وصندوق الولادة', labelEn: 'Kindling Box & Milk Yield', tagAr: 'إنتاج', tagEn: 'Breeding', learnAnythingTopic: 'reproduction' },
      { id: 'rb-4', labelAr: 'تهوية العنبر وطرد الأمونيا', labelEn: 'Ammonia Control & Cooling', tagAr: 'بيئة', tagEn: 'Climate', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'rabbit-m1',
        titleAr: 'قاعدة الألياف والوقاية من الانتفاخ والإسهال عند الفطام',
        titleEn: 'Preventing Weaning Bloat & Enteritis',
        durationMin: 15,
        objectiveAr: 'حماية الفطام في أصعب مرحلة (عمر 30-45 يوماً) بضبط الألياف والنشا.',
        objectiveEn: 'Protect weaned rabbits (Days 30-45) using high-fiber, moderate-starch pellets.',
        keyPointsAr: [
          'أكبر عدو للأرنب الفطيم هو النشويات العالية والألياف المنخفضة (<12%)؛ حافظ دائماً على 14-16% ألياف.',
          'تجنب الأعلاف الرطبة أو البرسيم الأخضر غير الذابل لمنع الانتفاخ الغازي.',
          'التغيير التدريجي عند شراء علف جديد على 5 أيام (20% يومياً).'
        ],
        keyPointsEn: [
          'Never drop crude fiber below 14% or overload starch after weaning (causes fatal enterotoxemia).',
          'Wilt fresh greens for 12-24h before feeding to avoid gas bloat.',
          'Transition to new feed batches gradually over 5 days.'
        ],
        exerciseAr: 'شغّل حاسبة الأرانب لـ 200 أرنب بوزن 1.8 كجم وافحص جدول الوجبات.',
        exerciseEn: 'Calculate feed rations for 200 rabbits at 1.8 kg in Smart Feed Calculator.'
      },
      {
        id: 'rabbit-m2',
        titleAr: 'تغذية الأمهات المرضعات والعشار',
        titleEn: 'Lactating Does & Nest Management',
        durationMin: 15,
        objectiveAr: 'رفع إنتاج حليب الأم (المركّز جداً) دون إرهاقها بين الولادات.',
        objectiveEn: 'Support rich doe milk production (14% fat/12% protein) without body loss.',
        keyPointsAr: [
          'تحتاج الأم المرضعة علفاً ببروتين 17-18% وألياف 14% متاحاً بحرية مع ماء عذب دائم.',
          'يرضع الصغار مرة أو مرتين في 24 ساعة فقط ولمدة 3-5 دقائق (هذا طبيعي تماماً!).',
          'التبني (توحيد عدد الصغار لـ 7-8 لكل أم) يرفع نسبة البقاء والوزن عند الفطام.'
        ],
        keyPointsEn: [
          'Feed nursing does ad-lib 17-18% CP lactation pellets with continuous clean water.',
          'Does nurse kits only once or twice daily for ~4 minutes — avoid disturbing the nest.',
          'Cross-foster litters to 7-8 kits per doe for uniform weaning weights.'
        ],
        exerciseAr: 'راجع جدول الولادات والحمل للأرانب (31 يوماً) من بطاقة التكاثر.',
        exerciseEn: 'Check the 31-day Rabbit gestation & re-mating timeline in Breeding Schedule.'
      },
      {
        id: 'rabbit-m3',
        titleAr: 'تحويل الأرنب وتوقيت التسويق الاقتصادي',
        titleEn: 'Growth Curve & Optimal 2.2 kg Market Finish',
        durationMin: 15,
        objectiveAr: 'الوصول إلى 2.0-2.3 كجم في عمر 70-75 يوماً بمعامل تحويل ~3.0-3.4.',
        objectiveEn: 'Finish fryers to 2.0-2.3 kg by Days 70-75 at ~3.2 FCR.',
        keyPointsAr: [
          'التسويق بعد عمر 80-85 يوماً يرفع معامل التحويل بسرعة ويقلل هامش الربح.',
          'الأرانب تنشط في الأكل ليلاً وفي الفجر؛ قدّم 65% من العلف عند الغروب.',
          'تنظيف العلافات من البودرة الناعمة المتبقية يقي من مشاكل الجهاز التنفسي والعطاس.'
        ],
        keyPointsEn: [
          'FCR rises sharply after 80 days; harvest meat rabbits efficiently at 2.0-2.3 kg.',
          'Rabbits are crepuscular/nocturnal eaters — provide 65% of daily feed at dusk.',
          'Sift fine dust from pellets to prevent respiratory pasteurellosis irritation.'
        ],
        exerciseAr: 'غيّر وزن الأرنب إلى 2.2 كجم وراجع كمية البروتين والتكلفة الشهرية.',
        exerciseEn: 'Test 2.2 kg weight and review 30-day feed cost estimates.'
      },
      {
        id: 'rabbit-m4',
        titleAr: 'درجة الحرارة الحرجة (الإجهاد الحراري وتوقف الإخصاب)',
        titleEn: 'Heat Stress Control (<28°C) & Hygiene',
        durationMin: 10,
        objectiveAr: 'حماية الذكور من العقم الحراري المؤقت فوق 30°م.',
        objectiveEn: 'Protect buck fertility and prevent heatstroke above 28-30°C.',
        keyPointsAr: [
          'فوق 30°م تتراجع خصوبة الذكور لمدة قد تصل لـ 45 يوماً ويقل أكل الأمهات 40%.',
          'وضع زجاجات مياه مجمدة في الأقفاص وقت الحر أو التبريد التبخيري البسيط ينقذ القطيع.',
          'الأمونيا الزائدة من البول تسبب التهاب الأنف؛ تخلص من المخلفات بانتظام وتحت الشبك.'
        ],
        keyPointsEn: [
          'Above 30°C, bucks suffer temporary infertility lasting up to 45 days.',
          'Place frozen water bottles inside cages or use pad cooling during summer heatwaves.',
          'Remove manure trays frequently to prevent ammonia-induced snuffles.'
        ],
        exerciseAr: 'اضبط وجبة المساء المتأخرة باستخدام نتائج الحاسبة لدعم الأكل أثناء اعتدال الجو.',
        exerciseEn: 'Schedule primary dusk feeding via ResultsView timing table.'
      },
      {
        id: 'rabbit-m5',
        titleAr: 'بطاريات الأرانب، التهوية والأمونيا، وتلقيح VHD/Myxomatosis (دليل ITELV)',
        titleEn: 'ITELV Cuniculture Battery Cages, Airflow & VHD Biosecurity',
        durationMin: 15,
        objectiveAr: 'تطبيق أبعاد أقفاص الأمهات (85×55×45 سم)، التهوية (2–4 م³/ساعة/كجم)، وبروتوكول VHD1/VHD2.',
        objectiveEn: 'Apply ITELV 85×55×45 cm maternity cage norms, 2–4 m³/h/kg airflow (NH₃ <15 ppm), and VHD vaccination timing.',
        keyPointsAr: [
          'مقاس قفص الأم والولادة القياسي عند ITELV: 85×55×45 سم مع إدخال صندوق الولادة يوم 28 من الحمل، وكثافة 15–18 أرنب/م² للتسمين.',
          'الحرارة المثالية 15–20°م (خطر ضربة الشمس >28°م)، مع تجديد هواء 2–4 م³/ساعة/كجم وإبقاء الأمونيا < 10–15 ppm لحماية الجهاز التنفسي من الباستوريلا.',
          'الالتزام بعد الفطام (يوم 35–42) بالتلقيح ضد التسمم الفيروسي النزفي VHD1/VHD2 والميكسوماتوز بإشراف البيطري.'
        ],
        keyPointsEn: [
          'Use 85×55×45 cm maternity cages (insert nest box at Day 28 gestation) and limit growers to 15–18 rabbits/m².',
          'Maintain 15–20°C (heatstroke >28°C) and 2–4 m³/h/kg ventilation keeping NH₃ <15 ppm to prevent Pasteurella snuffles.',
          'Administer RHDV1/RHDV2 and Myxomatosis vaccines post-weaning (D35–42) with a veterinarian.'
        ],
        exerciseAr: 'افحص تبويب "المبنى والكثافة ITELV" و"الأمراض والوقاية" في نتائج الأرانب لحساب مساحة الأقفاص والتهوية.',
        exerciseEn: 'Inspect the ITELV Rabbit Housing & Biosecurity tabs in ResultsView for exact cage area and airflow.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الحد الأدنى الآمن للألياف الخام في علف الأرانب لحماية الأعور من الانتفاخ؟',
        questionEn: 'What is the safe minimum crude fiber level in rabbit pellets to prevent bloat?',
        optionsAr: ['3%', '14 - 16%', '45%'],
        optionsEn: ['3%', '14 - 16%', '45%'],
        correctIndex: 1,
        explanationAr: 'الألياف الخام بين 14 و16% تحافظ على حركة الأمعاء السليمة وصحة بكتيريا الأعور.',
        explanationEn: '14-16% crude fiber keeps gut motility steady and prevents dysbiosis.',
      },
      {
        questionAr: 'لماذا ترضع الأم صغارها مرة واحدة تقريباً في اليوم؟',
        questionEn: 'Why does a mother rabbit nurse her kits only once or twice a day?',
        optionsAr: ['لأنها ترفضهم', 'لأن حليب الأرانب مركز جداً بالدهون والبروتين وهذا طبيعتها الفطرية', 'لعدم وجود حليب'],
        optionsEn: ['Rejection', 'Rabbit milk is extremely concentrated; 4-minute daily nursing is completely normal', 'Lack of milk'],
        correctIndex: 1,
        explanationAr: 'حليب الأرانب أغنى بـ 3 أضعاف من حليب البقر، فتكفي رضعة قصيرة في الفجر/الليل.',
        explanationEn: 'Doe milk is extremely nutrient-dense; brief dawn/night nursing sessions are completely normal.',
      },
      {
        questionAr: 'في أي عمر يُدخل صندوق الولادة للأرنبة الحامل وما هي أقصى درجة حرارة قبل خطر ضربة الشمس؟',
        questionEn: 'When is the kindling nest box added, and what temperature triggers acute heatstroke risk in rabbits?',
        optionsAr: ['يوم 5 من الحمل — والخطر عند 45°م', 'يوم 28 من الحمل (قبل الولادة بـ 3 أيام) — والخطر فوق 28°م', 'بعد الفطام — والخطر تحت 15°م'],
        optionsEn: ['Day 5 — heat risk 45°C', 'Day 28 of gestation — acute heatstroke risk >28°C', 'Post-weaning — cold risk <15°C'],
        correctIndex: 1,
        explanationAr: 'حمل الأرنبة 31 يوماً؛ إدخال بيت الولادة يوم 28 يمنع اتساخه، كما أن الأرانب لا تتعرق وتصاب بالإجهاد الحرج فوق 27–28°م.',
        explanationEn: 'Adding the nest box at Day 28 keeps bedding clean before Day 31 birth; rabbits lack sweat glands and overheat quickly above 28°C.',
      },
    ],
  },
  {
    iconId: 'tilapia',
    category: 'aquatic',
    emoji: '🐟',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 95,
    learnAnythingSlug: 'biology',
    learnAnythingTitleEn: 'Aquaculture & Tilapia Bioenergetics',
    titleAr: 'كورس استزراع وتغذية سمك البلطي (النظام المكثف)',
    titleEn: 'Tilapia Aquaculture: Water Quality, Dissolved Oxygen & FCR',
    summaryAr: 'الدورة الشاملة من تربية الزريعة حتى التسويق (350-500 غرام)، إدارة الأكسجين المذاب والأمونيا، وتقنين العلف الطافي لتحقيق FCR ~1.2-1.4.',
    summaryEn: 'Complete Tilapia production roadmap: DO/NH3 water chemistry, floating pellet sizing, feeding tables, and 1.25 FCR control.',
    prerequisitesAr: ['فهم الأكسجين المذاب (DO) والأمونيا السامة (NH3)', 'تقدير الكتلة الحيوية داخل الحوض'],
    prerequisitesEn: ['Dissolved Oxygen & Ammonia limits', 'Pond biomass calculation'],
    conceptNodes: [
      { id: 'tl-1', labelAr: 'كيمياء المياه (DO، pH، الأمونيا)', labelEn: 'Water Chemistry (DO, pH, NH3)', tagAr: 'مياه', tagEn: 'Water', learnAnythingTopic: 'chemistry' },
      { id: 'tl-2', labelAr: 'تدرج مقاس الحبيبات والبروتين', labelEn: 'Pellet Size & Protein Curve', tagAr: 'علف', tagEn: 'Feed', learnAnythingTopic: 'nutrition' },
      { id: 'tl-3', labelAr: 'التغذية حسب الحرارة والموسم', labelEn: 'Temperature-Driven Feeding', tagAr: 'بيئة', tagEn: 'Thermal', learnAnythingTopic: 'physics' },
      { id: 'tl-4', labelAr: 'الحصاد والفرز وحساب الربحية', labelEn: 'Grading & Biofloc / RAS Yield', tagAr: 'اقتصاد', tagEn: 'Yield', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'tilapia-m1',
        titleAr: 'جودة المياه: المحرّك الأول لتحويل العلف',
        titleEn: 'Water Quality: Dissolved Oxygen, pH & Nitrite',
        durationMin: 15,
        objectiveAr: 'ضمان بقاء الأكسجين فوق 5 ملغ/ل والحرارة بين 26-30°م قبل تقديم أي وجبة.',
        objectiveEn: 'Keep DO >5 mg/L and temperature at 26-30°C so fish actually convert feed.',
        keyPointsAr: [
          'أفضل حرارة للبلطي للنمو والتحويل هي 27-30°م؛ تحت 18°م تتوقف عن الأكل وتحت 12°م يبدأ النفوق.',
          'الأكسجين المذاب يجب ألا ينخفض عن 4-5 ملغ/ل؛ عند هبوطه تتوقف الأسماك عن الهضم وتهدر العلف.',
          'قياس الأمونيا NH3 (<0.05 ملغ/ل) والأس الهيدروجيني pH (7.0-8.2) يومياً قبل التغذية.'
        ],
        keyPointsEn: [
          'Optimal Tilapia growth temperature is 27-30°C; stop feeding below 18°C.',
          'Maintain Dissolved Oxygen >4.5-5.0 mg/L; low oxygen ruins FCR and causes hypoxia.',
          'Test toxic unionized ammonia (<0.05 mg/L) and pH (7.0-8.2) daily.'
        ],
        exerciseAr: 'شغّل حاسبة البلطي المجانية على 2000 سمكة بوزن 0.25 كجم (250 جم) وتعرّف على الوزن الطافي اليومي.',
        exerciseEn: 'Test 2,000 Tilapia at 0.25 kg in the free Tilapia calculator.'
      },
      {
        id: 'tilapia-m2',
        titleAr: 'مقاس الحبيبة الطافية ونسبة البروتين حسب الحجم',
        titleEn: 'Floating Pellet Diameter & Protein Phase-Down',
        durationMin: 20,
        objectiveAr: 'مواءمة حجم الحبيبة لفم السمكة وخفض البروتين تدريجياً من 40% إلى 28%.',
        objectiveEn: 'Match pellet diameter to fish mouth size and step CP down from 40% to 28%.',
        keyPointsAr: [
          'إصبعيات (1-15 جم): بودرة أو حبيبات 0.8-1.5 مم ببروتين 38-40%.',
          'مرحلة النمو (20-150 جم): حبيبات 2-3 مم ببروتين 32-34% بنظام الطفو للمراقبة.',
          'مرحلة التسمين (150-500 جم): حبيبات 4-5 مم ببروتين 28-30% بسعر اقتصادي أفضل.'
        ],
        keyPointsEn: [
          'Fry/Fingerlings (1-15 g): 0.8-1.5 mm crumble with 38-40% CP.',
          'Juveniles (20-150 g): 2-3 mm floating pellets at 32-34% CP.',
          'Grow-out/Market (150-500 g): 4-5 mm floating pellets at 28-30% CP.'
        ],
        exerciseAr: 'غيّر الوزن في الحاسبة من 0.05 كجم إلى 0.40 كجم وشاهد تغيّر معدل التغذية (%).',
        exerciseEn: 'Adjust Tilapia weight from 0.05 kg to 0.40 kg and compare daily % feed intake.'
      },
      {
        id: 'tilapia-m3',
        titleAr: 'استراتيجية "قاعدة الـ 15 دقيقة" ومنع العلف الغارق',
        titleEn: 'The 15-Minute Satiation Observation Rule',
        durationMin: 15,
        objectiveAr: 'تقليص الهدر العضوي المسبب لتسمم القاع وتخفيض FCR إلى ~1.25.',
        objectiveEn: 'Feed only what fish actively consume within 15 minutes to keep FCR near 1.25.',
        keyPointsAr: [
          'العلف الطافي يتيح رؤية استجابة الأسماك؛ إن تبقى علف على السطح بعد 15 دقيقة فالأكسجين ناقص أو الحصة زائدة.',
          'تقسيم الوجبة إلى 3 أو 4 دفعات يومية خلال ساعات ذروة الأكسجين (بعد شروق الشمس حتى العصر).',
          'عدم إطعام الأسماك ليلاً في الأحواض غير المهواة ميكانيكياً لأن الطحالب تستهلك الأكسجين ليلاً.'
        ],
        keyPointsEn: [
          'Floating feed lets you visually stop feeding if pellets remain uneaten after 15 minutes.',
          'Split daily rations into 3-4 meals between mid-morning and late afternoon when pond DO peaks.',
          'Never feed after dark in static ponds without mechanical aerators.'
        ],
        exerciseAr: 'تعرّف على مواعيد التغذية المولّدة في الحاسبة وتأكد أنها بين النهار المعتدل والعصر.',
        exerciseEn: 'Review generated daytime feeding windows inside ResultsView.'
      },
      {
        id: 'tilapia-m4',
        titleAr: 'الفرز الدوري (Grading) وأخذ العينات كل أسبوعين',
        titleEn: 'Biweekly Sampling & Size Grading',
        durationMin: 15,
        objectiveAr: 'منع التهام الأسماك الكبيرة لحصة الصغيرة وضبط كمية العلف للوزن الفعلي.',
        objectiveEn: 'Grade cohorts to prevent size disparity and recalculate biomass biweekly.',
        keyPointsAr: [
          'اصطياد عينة عشوائية من 50 سمكة كل 14 يوماً وحساب متوسط الوزن لتحديث الحاسبة.',
          'تصويم الأسماك 24 ساعة قبل النقل أو الفرز أو الحصاد يفرغ الأمعاء ويمنع تلوث الماء بالأمونيا.',
          'دمج مياه الأحواض في الزراعة المائية (أكوابونيك) أو سقي المزروعات يضاعف العائد المالي.'
        ],
        keyPointsEn: [
          'Sample 50 fish every 14 days to measure true biomass and update Smart Feed Calculator.',
          'Fasting fish 24h before transport or harvest lowers oxygen demand and ammonia buildup.',
          'Reuse nutrient-rich tilapia effluent for crop irrigation or aquaponics for extra profit.'
        ],
        exerciseAr: 'اختبر استخدام نظام الطاقة الشمسية في التطبيق لحساب تشغيل مضخات أو هوايات الحوض.',
        exerciseEn: 'Switch to the Solar Pump tab to size water pumping for pond exchange.'
      },
      {
        id: 'tilapia-m5',
        titleAr: 'الاستزراع الصحراوي المتكامل، كثافة الأحواض وجودة المياه (CNRDPA & FAO)',
        titleEn: 'CNRDPA & FAO Irrigation-Basin Integration, Stocking Density & DO/NH₃ Limits',
        durationMin: 15,
        objectiveAr: 'تطبيق معايير المركز الوطني CNRDPA للكثافة (1–2 سمكة/م² بساتين أو 25 كجم/م³ مكثف) وضبط الأكسجين والأمونيا.',
        objectiveEn: 'Size integrated farm basins (1–2 fish/m²) or RAS tanks (20–30 kg/m³) and hold DO >4.5 mg/L & NH₃ <0.05 mg/L.',
        keyPointsAr: [
          'في السقي الفلاحي الصحراوي حسب CNRDPA: يُستزرع البلطي بكثافة 1–2 سمكة/م² في أحواض الري لإثراء مياه المحاصيل بالنيترات العضوية.',
          'في النظام المكثف (20–30 كجم/م³): يلزم إبقاء الأكسجين المذاب فوق 4.5–5.0 mg/L والأمونيا الحرة NH₃ تحت 0.05 mg/L.',
          'طفو الأسماك فجراً للسطح (Piping) أو جحوظ العين ينذر بهبوط الأكسجين أو تسمم بكتيري يتطلب تدخلاً فورياً مع بيطري مائي.'
        ],
        keyPointsEn: [
          'Integrate Nile tilapia in farm irrigation reservoirs at 1–2 fish/m² (CNRDPA model) to enrich crop irrigation water naturally.',
          'For intensive 20–30 kg/m³ tanks, guarantee DO >4.5–5.0 mg/L and un-ionized NH₃ <0.05 mg/L.',
          'Dawn surface gasping signals acute DO depletion; cut feed immediately and boost mechanical aeration.'
        ],
        exerciseAr: 'افتح لوحة المركز الوطني CNRDPA / FAO أسفل نتائج البلطي لمراجعة حجم الحوض المكثف وحوض السقي.',
        exerciseEn: 'Review the CNRDPA/FAO Telemetry Panel in ResultsView for tank volume and water-chemistry guardrails.'
      },
      {
        id: 'tilapia-m6',
        titleAr: 'ديناميكية الأمونيا السامة (NH₃ مقابل NH₄⁺) ومفاجآت المساء وتصحيح أخطاء العلاج',
        titleEn: 'Ammonia Dynamics (NH₃ vs NH₄⁺), Afternoon pH Spikes & Treatment Myths',
        durationMin: 15,
        objectiveAr: 'التمييز العملي بين الأمونيا السامة وغير السامة وتجنب التدخلات الخاطئة التي تفاقم النفوق في الأحواض.',
        objectiveEn: 'Distinguish toxic NH₃ from NH₄⁺ across afternoon pH/temp swings and avoid harmful pond fixes.',
        keyPointsAr: [
          'الأمونيا الكلية (TAN) تنقسم إلى طورين: أمونيا غير متأينة سامة (NH₃) تسبب خمول الأسماك وحروق الخياشيم والنفوق، وأيون أمونيوم (NH₄⁺) غير سام نسبياً.',
          'ذروة السمية تكون عصراً وأوائل المساء: نشاط التمثيل الضوئي للطحالب يرفع الـ pH فوق 8.0–8.5، ومع دفء الماء يتضاعف تحوّل الأمونيوم إلى غاز NH₃ السام فجأة!',
          'تصحيح 3 أخطاء شائعة في الميدان: (1) التهوية العنيفة وحدها لا تزيل الأمونيا من حجم حوض كبير وقد تزيدها إذا قلّبت رواسب الطين، (2) إضافة الجير أثناء الأزمة ترفع الـ pH فتضاعف السمية، (3) إيقاف العلف إجراء وقائي للمدى المتوسط لا يعالج التسمم الحاد لحظياً.',
          'استخدم «حاسبة سمية الأمونيا (NH₃)» في تبويب المعايير لقياس الخطر الفعلي قبل أي تدخل.'
        ],
        keyPointsEn: [
          'Total Ammonia Nitrogen (TAN) splits into toxic un-ionized NH₃ (causes lethargy, gill burn, death) and much less toxic NH₄⁺.',
          'Toxicity peaks in late afternoon / early evening when intense phytoplankton photosynthesis pushes pH above 8.0–8.5 in warm water.',
          'Avoid 3 common pond myths: (1) heavy bottom aeration alone rarely clears gas-phase ammonia and can worsen it by stirring sludge, (2) adding lime during a spike raises pH and worsens NH₃ toxicity, (3) pausing feed helps long-term control rather than curing an acute crisis instantly.',
          'Use the built-in Ammonia Risk Calculator in the Benchmarks tab before treating any pond.'
        ],
        exerciseAr: 'افتح حاسبة سمية الأمونيا في تبويب المعايير وأدخل TAN = 2.0 مع حرارة 29°م، ثم قارن النتيجة بين pH = 7.2 وpH = 8.6.',
        exerciseEn: 'Test TAN = 2.0 mg/L at 29°C inside the Ammonia Risk Calculator comparing pH 7.2 vs pH 8.6.'
      },
      {
        id: 'tilapia-m7',
        titleAr: 'خصوبة تربة الأحواض، الغذاء الطبيعي (الهائمات)، التسميد بالمخلفات الزراعية ومصادر المياه البديلة',
        titleEn: 'Pond Soil Fertility, Plankton Management, Agricultural-Waste Fertilization & Water Sources',
        durationMin: 15,
        objectiveAr: 'إدارة القاع الترابي والهائمات النباتية/الحيوانية وتوظيف المخلفات الزراعية بأمان دون اختناق ليلي أو إجهاد كيميائي.',
        objectiveEn: 'Manage earthen pond fertility, natural plankton blooms, balanced agricultural-waste fertilization, and alternative water inputs.',
        keyPointsAr: [
          'تربة قاع الحوض الخصبة والهائمات النباتية والحيوانية (Phytoplankton & Zooplankton) تشكل غذاءً طبيعياً غنياً يخفض تكلفة العلف التجاري في الاستزراع شبه المكثف والمختلط (بلطي + بوري + كارب).',
          'التسميد المتوازن بالمخلفات الزراعية والأسمدة العضوية/المعدنية يجب أن يكون مضبوطاً على شفافية قرص سيكي (30–40 سم): الإفراط يؤدي لازدهار مفرط للطحالب ينهار فجراً ويستهلك الأكسجين ويخلّ بالقلوية والكربونات/البيكربونات.',
          'عند الاعتماد على مصادر مياه بديلة (قنوات الري أو مياه الصرف الزراعي المعالجة): افحص بانتظام الملوحة، الأمونيا، القلوية الكلية، العناصر الصغرى، وأي مؤشرات إجهاد على الأسماك قبل تعميم استخدامها.'
        ],
        keyPointsEn: [
          'Fertile pond soil and natural phytoplankton/zooplankton cut commercial feed bills markedly in semi-intensive polyculture (tilapia + mullet + carp).',
          'Dose agricultural-waste, organic, or inorganic fertilization conservatively to hold Secchi visibility at 30–40 cm—over-fertilization triggers algae crashes, pre-dawn hypoxia, and carbonate/alkalinity swings.',
          'When using alternative water sources (irrigation canals or treated agricultural drainage), routinely monitor salinity, total alkalinity, NH₃, micro-elements, and fish stress indicators.'
        ],
        exerciseAr: 'افتح كورس الكارب والبوري وقارن دور التسميد الأخضر والاستزراع المختلط في خفض تكلفة الكيلو.',
        exerciseEn: 'Compare carp and mullet blueprints to evaluate how natural plankton polyculture cuts feed cost/kg.'
      },
    ],
    quiz: [
      {
        questionAr: 'في الأحواض التقليدية بدون تهوية، متى يجب تجنّب تقديم العلف لأسماك البلطي؟',
        questionEn: 'When should feeding be avoided in ponds without mechanical nighttime aeration?',
        optionsAr: ['منتصف الصباح', 'ليلاً وفي الصباح الباكر جداً قبل شروق الشمس عندما ينخفض الأكسجين', 'الساعة 11 صباحاً'],
        optionsEn: ['Mid-morning', 'At night and pre-dawn when dissolved oxygen is lowest', '11:00 AM'],
        correctIndex: 1,
        explanationAr: 'تستهلك الأسماك والطحالب الأكسجين ليلاً دون بناء ضوئي، وهضم العلف يحتاج أكسجيناً مضاعفاً؛ لذا أفضّل أوقات الإطعام بين 9 صباحاً و4 عصراً.',
        explanationEn: 'Algae consume oxygen overnight; fish digestion increases O2 demand, so daytime feeding between 9 AM and 4 PM is safest.',
      },
      {
        questionAr: 'كم المدة التي يجب أن تستهلك فيها الأسماك وجبة العلف الطافي بالكامل؟',
        questionEn: 'Within how many minutes should fish consume floating pellets cleanly?',
        optionsAr: ['10 - 15 دقيقة', '4 ساعات', 'نصف يوم'],
        optionsEn: ['10 - 15 minutes', '4 hours', 'Half a day'],
        correctIndex: 0,
        explanationAr: 'الالتزام بـ 10-15 دقيقة يمنع تحلل العلف في الماء وتسمم الأمونيا ويبقي FCR منخفضاً.',
        explanationEn: 'A 10-15 minute clean-up time prevents feed leaching, ammonia spikes, and high FCR.',
      },
      {
        questionAr: 'ما الحد الأقصى الآمن للأمونيا الحرة غير المتأينة (NH₃) في أحواض البلطي حسب دليل CNRDPA وFAO؟',
        questionEn: 'What is the maximum safe un-ionized ammonia (NH₃) threshold in intensive Nile tilapia tanks?',
        optionsAr: ['5.0 mg/L', 'أقل من 0.05 mg/L', '2.5 mg/L'],
        optionsEn: ['5.0 mg/L', '< 0.05 mg/L', '2.5 mg/L'],
        correctIndex: 1,
        explanationAr: 'تجاوز الأمونيا 0.05 mg/L يتلف خياشيم الأسماك ويوقف الأكل ويرفع النفوق خاصة مع ارتفاع pH والحرارة.',
        explanationEn: 'Un-ionized NH₃ above 0.05 mg/L burns gill filaments, suppresses intake, and invites bacterial mortality.',
      },
      {
        questionAr: 'في أي وقت من اليوم تبلغ سمية الأمونيا (NH₃) ذروتها غالباً في الأحواض الترابية الغنية بالطحالب؟',
        questionEn: 'When does toxic unionized ammonia (NH₃) typically peak in green-water earthen ponds?',
        optionsAr: ['بعد العصر وأوائل المساء عند ارتفاع pH مع التمثيل الضوئي', 'عند الفجر عندما ينخفض pH', 'لا يتغير تركيزها أبداً طوال اليوم'],
        optionsEn: ['Late afternoon / early evening as photosynthesis raises pH', 'At pre-dawn when pH is lowest', 'It never changes during the day'],
        correctIndex: 0,
        explanationAr: 'التمثيل الضوئي نهاراً يسحب CO₂ فيرفع الـ pH فوق 8.0 عصراً، ومع دفء الماء تتحول نسبة أكبر من الأمونيوم إلى طور NH₃ السام.',
        explanationEn: 'Daytime photosynthesis consumes CO₂, pushing pH above 8.0 by late afternoon and shifting ammonium toward toxic NH₃.',
      },
      {
        questionAr: 'لماذا يُحذَّر من إضافة الجير عشوائياً لعلاج أزمة ارتفاع أمونيا في حوض أسماك دافئ؟',
        questionEn: 'Why should farmers avoid dumping lime blindly during an acute high-ammonia event?',
        optionsAr: ['لأن الجير يخفض حرارة الماء بشدة', 'لأن الجير يرفع الـ pH فيزيد نسبة الأمونيا السامة NH₃ فوراً', 'لأن الجير يقتل الطحالب المفيدة فقط دون أي أثر كيميائي'],
        optionsEn: ['Because lime freezes the water', 'Because lime raises pH and sharply converts more ammonium into toxic NH₃', 'Because lime has no chemical effect on pH'],
        correctIndex: 1,
        explanationAr: 'كل ارتفاع في الـ pH (خاصة فوق 8.0) يضاعف حصة الأمونيا الغازية السامة (NH₃) حتى لو بقي رقم الأمونيا الكلية (TAN) ثابتاً.',
        explanationEn: 'Raising pH—especially above 8.0—exponentially increases toxic unionized NH₃ even when total ammonia remains unchanged.',
      },
    ],
  },
  {
    iconId: 'carp',
    category: 'aquatic',
    emoji: '🐠',
    levelAr: 'مبتدئ ← متقدم',
    levelEn: 'Beginner → Pro',
    durationMinutes: 55,
    learnAnythingSlug: 'biology',
    learnAnythingTitleEn: 'Cyprinid Polyculture & Carp Farming',
    titleAr: 'دورة تربية وتغذية سمك الشبوط / الكارب (العادي والفضي)',
    titleEn: 'Carp Polyculture, Natural Pond Productivity & Grain Feeds',
    summaryAr: 'إتقان الاستزراع متعدد الأنواع (الكارب العادي + العشبي + الفضي) لاستغلال كافة طبقات الحوض الغذائية مع تخفيض تكلفة العلف التجاري.',
    summaryEn: 'Learn polyculture pond layering (Common, Grass, and Silver Carp), bottom feeding behavior, and supplemental grain use.',
    prerequisitesAr: ['سلوك الكارب قاعي التغذية مقارنة بالبلطي السطحي', 'تسميد الحوض الترابي لتحفيز العوالق الطبيعية'],
    prerequisitesEn: ['Benthic bottom-feeding vs surface feeders', 'Natural plankton pond fertilization'],
    conceptNodes: [
      { id: 'cp-1', labelAr: 'الاستزراع المتعدد الطبقات', labelEn: '3-Layer Polyculture', tagAr: 'نظام', tagEn: 'System', learnAnythingTopic: 'ecology' },
      { id: 'cp-2', labelAr: 'كفاءة الأعلاف الغاطسة والحبوب', labelEn: 'Sinking Pellets & Grains', tagAr: 'علف', tagEn: 'Feed', learnAnythingTopic: 'nutrition' },
      { id: 'cp-3', labelAr: 'استغلال الغذاء الطبيعي والشتاء', labelEn: 'Natural Food & Wintering', tagAr: 'مواسم', tagEn: 'Seasons', learnAnythingTopic: 'biology' },
      { id: 'cp-4', labelAr: 'صحة الغلاصم وإدارة القاع', labelEn: 'Pond Bottom & Gill Health', tagAr: 'صحة', tagEn: 'Health', learnAnythingTopic: 'microbiology' },
    ],
    modules: [
      {
        id: 'carp-m1',
        titleAr: 'مبدأ الاستزراع المتعدد الطبقات (Polyculture)',
        titleEn: 'Multi-Species Pond Layer Synergy',
        durationMin: 15,
        objectiveAr: 'رفع الإنتاجية 40% عبر جمع الأنواع التي لا تتنافس على نفس الغذاء.',
        objectiveEn: 'Increase pond biomass yield by 40% pairing benthic, herbivorous, and filter-feeding carps.',
        keyPointsAr: [
          'الكارب العادي يتغذى من القاع؛ الكارب الفضي يصفّي الطحالب المائية؛ كارب الحشائش يأكل الأزولا والأعشاب.',
          'التسميد العضوي/المعدني المنضبط قبل التخزين ينشّط البلانكتون كغذاء مجاني للزريعة.',
          'يتحمل الكارب درجات حرارة أبرد من البلطي (مثالي عند 20-26°م).'
        ],
        keyPointsEn: [
          'Combine bottom-foraging Common Carp, filter-feeding Silver Carp, and weed-eating Grass Carp.',
          'Controlled pond fertilization stimulates free natural zooplankton for fingerlings.',
          'Carp thrive in slightly cooler temperate waters (20-26°C) than Tilapia.'
        ],
        exerciseAr: 'افتح حاسبة الكارب بوزن 0.6 كجم لـ 1500 سمكة واحسب الاحتياج اليومي.',
        exerciseEn: 'Calculate feed totals for 1,500 Common Carp at 0.6 kg in Smart Feed Calculator.'
      },
      {
        id: 'carp-m2',
        titleAr: 'الأعلاف الغاطسة vs الطافية ومناطق التغذية الثابتة',
        titleEn: 'Feeding Zones & Sinking vs Floating Feed',
        durationMin: 15,
        objectiveAr: 'تقديم العلف على منصات أو مناطق صلبة لكي لا يغوص في الطين ويضيع.',
        objectiveEn: 'Serve sinking feeds on hard feeding trays or sandy spots to avoid mud loss.',
        keyPointsAr: [
          'يفضل الكارب العادي البحث في القاع؛ وضع صواني فحص (Feeding Trays) يكشف نسبة الاستهلاك الحقيقية.',
          'يحتاج بروتين 26-32%؛ ويمكن دعمه بالذرة والشعير المجروش أو الأزولا عند توفر غذاء طبيعي غني.',
          'تثبيت أماكن التغذية بعلامات عائمة يجمع الأسماك في دقيقة واحدة من بدء الرش.'
        ],
        keyPointsEn: [
          'Check sunken feeding trays 2 hours after feeding to verify clean intake.',
          'Supply 26-32% CP pellets, optionally supplemented with Azolla or cracked grains in rich earthen ponds.',
          'Feed at fixed flagged pond stations so carp learn to congregate quickly.'
        ],
        exerciseAr: 'اختبر نوع العلف الاقتصادي مقابل المتكامل في الحاسبة.',
        exerciseEn: 'Compare Standard vs High-Protein Carp feeds inside Smart Feed Calculator.'
      },
      {
        id: 'carp-m3',
        titleAr: 'إدارة الموسم البارد وإيقاف التغذية الشتوية',
        titleEn: 'Cold Season Feeding & Winter Fast',
        durationMin: 15,
        objectiveAr: 'تعديل نسبة العلف مع هبوط الحرارة وتجنيب الأسماك تعفن العلف غير المهضوم.',
        objectiveEn: 'Scale back rations below 15°C and pause below 10°C.',
        keyPointsAr: [
          'ما بين 15-18°م، اخفض الحصة إلى النصف مرة كل يومين لأن الأيض يتباطأ.',
          'تحت 10°م، تتوقف الكارب عن الهضم النشط فلا تقدم لها علفاً تجارياً.',
          'في الربيع، أعد رفع الحصة تدريجياً عند ارتفاع حرارة الماء فوق 15°م.'
        ],
        keyPointsEn: [
          'Between 15-18°C, cut feeding rate by 50% and feed on alternate days.',
          'Below 10°C, cease commercial feeding until spring warming.',
          'Ramp feeding gradually in spring as morning water warms above 15°C.'
        ],
        exerciseAr: 'استخدم خيار الفلترة والوجبات في الحاسبة لحساب حصة مخفضة لنهاية الخريف.',
        exerciseEn: 'Use half-count simulation to plan late-autumn maintenance rations.'
      },
      {
        id: 'carp-m4',
        titleAr: 'أحواض التحضين والحماية من الطيور والطفيليات',
        titleEn: 'Ectoparasite Baths & Predator Netting',
        durationMin: 10,
        objectiveAr: 'رفع نسبة النجاة (Survival Rate) فوق 85% حتى الحصاد.',
        objectiveEn: 'Protect juvenile survival above 85% through predator and gill-fluke controls.',
        keyPointsAr: [
          'حمام الملح القصير (2% لمدة دقيقة واحدة عند النقل) يزيل معظم طفيليات الجلد والغلاصم.',
          'تغيير وتهوية ثلث المياه في حالات ازدهار الطحالب الخضراء الزائد صيفاً.',
          'تغطية أحواض التحضين الصغيرة بشبك علوي ضد طيور البلشون.'
        ],
        keyPointsEn: [
          'Apply controlled salt dips (2% for 60s during transfers) to strip external gill flukes.',
          'Flush excess algal blooms in summer to stabilize nighttime dissolved oxygen.',
          'Net nursery ponds overhead to block fish-eating birds.'
        ],
        exerciseAr: 'صدّر التقرير المالي السنوي لجدول تغذية الكارب واحتفظ به في هاتفك.',
        exerciseEn: 'Generate the PDF feed budget report from ResultsView.'
      },
      {
        id: 'carp-m5',
        titleAr: 'الاستزراع متعدد الطبقات وتطهير البرك بالجير الحي (FAO & CNRDPA)',
        titleEn: 'FAO & CNRDPA Polyculture Guilds, Quicklime Prep & Secchi Control',
        durationMin: 12,
        objectiveAr: 'رفع إنتاجية البرك الترابية بالمزج بين الكارب الشائع والفضي والعاشب مع الحفاظ على شفافية 25–35 سم.',
        objectiveEn: 'Combine Common, Silver, and Grass carp to utilize every pond layer cleanly with 25–35 cm Secchi depth.',
        keyPointsAr: [
          'الكثافة القياسية بالبرك السمادية 0.8–1.5 كجم/م² بعمق 1.2–1.5 م، مع تجفيف القاع وتطهيره بالجير الحي 500 كجم/هكتار قبل التحضين بـ 15 يوماً.',
          'مراقبة قرص سيشي (Secchi 25–35 سم): الازدهار الطحلبي المفرط (<20 سم) يرفع خطر هبوط الأكسجين المذاب ليلاً.',
          'الاستزراع المختلط يستثمر العوالق والحشائش والقاع معاً ويخفض تكلفة العلف التجاري بنسبة 30–40%.'
        ],
        keyPointsEn: [
          'Maintain 0.8–1.5 kg/m² polyculture biomass at 1.2–1.5 m depth after 15d sun-drying and 500 kg/ha quicklime sanitation.',
          'Keep Secchi disk transparency at 25–35 cm; dense green water (<20 cm) risks overnight oxygen collapse.',
          'Balanced Common + Silver + Grass carp stocking cuts commercial pellet spending by 30–40%.'
        ],
        exerciseAr: 'افحص بطاقة FAO/CNRDPA للكارب أسفل نتائج الحاسبة لمساحة البركة المثالية.',
        exerciseEn: 'Review the FAO/CNRDPA Carp sizing panel inside ResultsView.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما أفضل وسيلة للتأكد من تناول الكارب للعلف الغاطس وعدم هدره في الطين؟',
        questionEn: 'How can you verify sinking carp pellets are eaten rather than lost in pond mud?',
        optionsAr: ['استخدام صواني فحص مغمورة في أماكن محددة ومراجعتها بعد ساعة', 'إلقاء العلف ليلاً بدون متابعة', 'رفع الملوحة 50%'],
        optionsEn: ['Inspect submerged feeding trays 1-2 hours post-drop', 'Broadcast blindly at night', 'Add 50% salt'],
        correctIndex: 0,
        explanationAr: 'صواني الفحص تسمح بقياس البقايا بدقة ومنع تعفن العلف الزائد في قاع الحوض الترابي.',
        explanationEn: 'Submerged check-trays reveal exact intake speed and keep pond bottoms clean.',
      },
      {
        questionAr: 'عند أي درجة حرارة للماء يُنصح بالتوقف عن إطعام الكارب العلف الصناعي شتاءً؟',
        questionEn: 'Below which water temperature should commercial feeding for carp stop?',
        optionsAr: ['أقل من 10°م', '25°م', '35°م'],
        optionsEn: ['Below 10°C', '25°C', '35°C'],
        correctIndex: 0,
        explanationAr: 'أسفل 10 درجات مئوية ينخفض نشاط الإنزيمات الهاضمة جداً ويدخل الكارب شبه سكون شتوي.',
        explanationEn: 'Below 10°C metabolic enzyme activity stalls and feed stays undigested.',
      },
      {
        questionAr: 'ما الهدف من تجفيف بركة الكارب الترابية ونثر الجير الحي قبل إدخال الإصبعيات بـ 15 يوماً؟',
        questionEn: 'Why are earthen carp ponds drained, sun-dried, and limed 15 days before stocking?',
        optionsAr: ['لتطهير القاع من بيض الطفيليات والأسماك الدخيلة وتثبيت pH التربة', 'لجعل الماء مالحاً مثل البحر', 'لتقليل عمق البركة'],
        optionsEn: ['To eliminate parasite eggs/wild competitors and buffer soil pH', 'To turn the pond into saltwater', 'To shrink pond depth'],
        correctIndex: 0,
        explanationAr: 'التشميس والجير الحي يقضيان على الطفيليات والجراثيم اللاهوائية ويحفزان نمو العوالق الطبيعية المفيدة.',
        explanationEn: 'Sun-drying plus quicklime eradicates wild predators/parasites and primes healthy natural plankton blooms.',
      },
    ],
  },
  {
    iconId: 'seabass',
    category: 'aquatic',
    emoji: '🌊',
    levelAr: 'متوسط ← محترف',
    levelEn: 'Intermediate → Pro',
    durationMinutes: 95,
    learnAnythingSlug: 'marine-biology',
    learnAnythingTitleEn: 'Marine Aquaculture & Seabass',
    titleAr: 'دورة استزراع وتغذية سمك القاروص البحري (اللوبار)',
    titleEn: 'European Seabass: Marine Cages, High Protein & Fish Oil Diets',
    summaryAr: 'إتقان تغذية الأسماك البحرية اللاحمة (42-48% بروتين)، إدارة الأقفاص البحرية وأنظمة التدوير المغلقة RAS، وضبط جودة الدهون أوميغا-3.',
    summaryEn: 'Master carnivorous marine fish diets (42-48% CP), sea-cage feeding tables, salinity tolerance, and RAS biofiltration.',
    prerequisitesAr: ['الاختلاف الجوهري بين الأسماك العاشبة (بلطي) واللاحمة (قاروص)', 'مراقبة الملوحة (‰) والأكسجين'],
    prerequisitesEn: ['Carnivorous vs omnivorous protein needs', 'Salinity (ppt) & marine DO saturation'],
    conceptNodes: [
      { id: 'sb-1', labelAr: 'العلائق البحرية عالية البروتين (45%)', labelEn: '42-48% Marine Fishmeal Diets', tagAr: 'تغذية', tagEn: 'Nutrition', learnAnythingTopic: 'biochemistry' },
      { id: 'sb-2', labelAr: 'ديناميكية التيار في الأقفاص البحرية', labelEn: 'Sea Cage Current & Feeding Rings', tagAr: 'أقفاص', tagEn: 'Engineering', learnAnythingTopic: 'physics' },
      { id: 'sb-3', labelAr: 'التفادي المبكر لظاهرة الافتراس', labelEn: 'Early Size Grading (Cannibalism)', tagAr: 'إدارة', tagEn: 'Grading', learnAnythingTopic: 'biology' },
      { id: 'sb-4', labelAr: 'الحصاد الجليدي وجودة التسويق', labelEn: 'Ice-Slurry Harvest & Cold Chain', tagAr: 'تسويق', tagEn: 'Market', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'seabass-m1',
        titleAr: 'الاحتياجات العالية للبروتين البحري وزيت السمك',
        titleEn: 'Carnivore Protein & Omega-3 Requirements',
        durationMin: 15,
        objectiveAr: 'منع دهون الكبد وتحقيق نمو عضلي سريع في القاروص البحري.',
        objectiveEn: 'Prevent fatty liver syndrome using 42-48% CP and balanced EPA/DHA lipids.',
        keyPointsAr: [
          'القاروص سمكة لاحمة لا تهضم الكربوهيدرات بكفاءة؛ النشا لا يجب أن يتجاوز 15-18% من العلف.',
          'الإصبعيات تحتاج 46-48% بروتين و14-16% دهون، بينما مرحلة الحجم التسويقي تحتاج 42-44% بروتين.',
          'تخزين العلف الغني بزيت السمك في مكان بارد وجاف (<22°م) يمنع تزنّخ الدهون السام للكبد.'
        ],
        keyPointsEn: [
          'As strict carnivores, Seabass poorly digest >18% starch; prioritize marine protein.',
          'Juveniles need 46-48% CP; grow-out sizes use 42-44% CP with 16-20% marine lipids.',
          'Store high-oil marine feeds cool (<22°C) to prevent lipid rancidity.'
        ],
        exerciseAr: 'اختر القاروص البحري في الحاسبة وقارن البروتين اليومي المطلوب مقارنة بالبلطي لنفس الوزن.',
        exerciseEn: 'Compare Seabass vs Tilapia daily protein kg at equal biomass in Smart Feed Calculator.'
      },
      {
        id: 'seabass-m2',
        titleAr: 'منع الافتراس في الأحواض المبكرة عبر الفرز',
        titleEn: 'Strict Grading to Prevent Cannibalism',
        durationMin: 15,
        objectiveAr: 'إبقاء نسبة التباين الحجمي متقاربة خلال أول 90 يوماً.',
        objectiveEn: 'Eliminate shoot-fish predation via scheduled juvenile grading.',
        keyPointsAr: [
          'القاروص الصغير يبتلع أقرانه الأصغر بفرق 30% في الطول إذا جاع أو تأخر الفرز.',
          'الفرز كل 20-30 يوماً حتى وزن 50 جم يرفع البقاء بأكثر من 15%.',
          'الرش البطيء المتواصل للعلف ينشّر الحبيبات لكل الأسماك لا للمتصدرين فقط.'
        ],
        keyPointsEn: [
          'Un-graded juveniles swallow siblings >30% smaller when hungry.',
          'Grade every 20-30 days until 50 g to boost survival rate above 85%.',
          'Spread pellets evenly across the cage surface so shy fish also feed.'
        ],
        exerciseAr: 'اختبر حسبة 5000 إصبعية بوزن 0.05 كجم ثم وزن 0.35 كجم.',
        exerciseEn: 'Compare rations for 5,000 fish at 50 g vs 350 g market weight.'
      },
      {
        id: 'seabass-m3',
        titleAr: 'ضبط الفقد في الأقفاص البحرية والتيارات',
        titleEn: 'Sea-Cage Feeding Rings & Tidal Timing',
        durationMin: 20,
        objectiveAr: 'عدم ضياع العلف الغالي مع التيارات البحرية القوية.',
        objectiveEn: 'Keep floating/slow-sinking pellets inside cages during coastal currents.',
        keyPointsAr: [
          'استخدام حلقات احتجاز علف عائمة بعمق 40 سم لمنع انجراف الحبيبات خارج القفص.',
          'تقديم الوجبات في فترات هدأة المد والجزر (Slack Tide) وليس وقت الذروة.',
          'الحبيبات بطيئة الغطس (Slow-sinking) تزيد نسبة الالتقاط في الأقفاص العميقة.'
        ],
        keyPointsEn: [
          'Install 40-cm deep feeding skirts/rings to keep pellets from drifting out of net pens.',
          'Schedule primary feedings during slack tide rather than peak current velocity.',
          'Slow-sinking extruded pellets suit Seabass mid-water strike habits.'
        ],
        exerciseAr: 'استخدم مواعيد التغذية المرنة وحدد وجبتين يومياً في موسم البرد و3-4 وجبات في الصيف.',
        exerciseEn: 'Adjust feeding frequency for cool vs summer sea temperatures.'
      },
      {
        id: 'seabass-m4',
        titleAr: 'تقنية التبريد الفوري بالثلج المجروش عند الحصاد',
        titleEn: 'Slurry Ice Stunning & Cold Chain Value',
        durationMin: 15,
        objectiveAr: 'الحفاظ على لمعان العيون وطراوة اللحم للحصول على سعر تصدير مميز.',
        objectiveEn: 'Preserve eye clarity and rigor mortis quality with immediate 0°C ice slurry.',
        keyPointsAr: [
          'التصويم 48 ساعة في البحر (72 ساعة في الشتاء) لتفريغ الأمعاء وتثبيت النكهة.',
          'الغمر المباشر في خليط ماء البحر والثلج المجروش (-1°م) يوقف الأنزيمات المحللة فوراً.',
          'تجنب تكديس الأسماك فوق بعضها لمنع الكدمات وفتح بطن السمكة.'
        ],
        keyPointsEn: [
          'Fasting 48-72h pre-harvest purges the gut and extends shelf life.',
          'Immerse live-harvested fish immediately in -1°C seawater ice slurry.',
          'Pack fish belly-down in single layers with flake ice for export grade.'
        ],
        exerciseAr: 'احسب إجمالي التكلفة للدورة كاملة عبر أداة الحساب الشهري في الحاسبة.',
        exerciseEn: 'Track 30-day feed spend using your local seabass pellet price.'
      },
      {
        id: 'seabass-m5',
        titleAr: 'كثافة الأقفاص البحرية، حد الأكسجين (>5.5 mg/L)، وخطر الفيبريو (CNRDPA)',
        titleEn: 'CNRDPA & FAO Seabass Density (15–30 kg/m³), Strict DO & Vibriosis Guard',
        durationMin: 12,
        objectiveAr: 'إبقاء كثافة القاروص ضمن 15–25 كجم/م³ وحماية القطيع الصيفي عند حرارة >26.5°م.',
        objectiveEn: 'Hold harvest density at 15–25 kg/m³, NH₃ <0.02 mg/L, and prevent summer Vibriosis blooms.',
        keyPointsAr: [
          'مياه البحر المالحة تحمل أكسجيناً مذاباً أقل من المياه العذبة؛ لذا يجب إبقاء DO فوق 5.5 mg/L وتنظيف الشباك كل 15–30 يوماً.',
          'حساسية القاروص للأمونيا السامة شديدة جداً (NH₃ < 0.02 mg/L) وتبرز بؤر الـ Vibriosis عند حرارة البحر فوق 26.5°م.',
          'التحصين المبكر في وزن 5–15 جم ضد Vibriosis وPhotobacteriosis تحت إشراف البيطري المائي يرفع النجاة بالأقفاص.'
        ],
        keyPointsEn: [
          'Seawater holds less dissolved O₂; maintain DO >5.5 mg/L and swap biofouled cage nets every 15–30 days.',
          'Keep un-ionized NH₃ <0.02 mg/L and cut feeding 30% during heat spikes above 26.5°C to suppress Vibriosis.',
          'Vaccinate 5–15g juveniles against Vibriosis/Pasteurellosis before sea-cage transfer.'
        ],
        exerciseAr: 'أدخل حرارة ماء 27°م في الحاسبة لمعاينة تنبيه الإجهاد الحراري البحري في لوحة CNRDPA.',
        exerciseEn: 'Test 27°C water temp in InputForm to view automated marine Vibriosis & DO alerts in ResultsView.'
      },
      {
        id: 'seabass-m6',
        titleAr: 'هندسة الأقفاص البحرية العائمة (HDPE) ونظم الإرساء الشبكي (Grid Mooring)',
        titleEn: 'Floating HDPE Cage Design, Site Assessment & Grid Mooring Systems',
        durationMin: 15,
        objectiveAr: 'تطبيق قواعد اختيار الموقع البحري وأعماق الأمان وتكوين شبكة الإرساء لامتصاص طاقة الأمواج والتيارات.',
        objectiveEn: 'Apply marine site bathymetry, wave/current limits, and grid mooring layouts to keep cages storm-safe.',
        keyPointsAr: [
          'تقييم الموقع قبل التثبيت: عمق المياه يجب أن يضمن خلوصاً كافياً بين قاع الشبكة والتربة البحرية لتشتيت الفضلات (عادة ≥ ضعف عمق الشبكة أو عمق الشبكة + 6 إلى 10 م على الأقل).',
          'أنظمة الإرساء الشبكي (Grid Mooring) تربط عدة أقفاص HDPE بشبكة حبال رئيسية (Mainlines) وأعنة ربط (Bridles) وألواح ربط مثلثية وطوافات تحت سطحية ومراسي (كتل ثقيلة أو مراسي انغراز) حسب نوع القاع (طيني/رملي/صخري).',
          'في المواقع المكشوفة وبعيدة عن الشاطئ تُستخدم أنظمة أقفاص مغمورة أو طافية معززة مع هوامش أمان لمقياس بوفورت للأمواج والرياح.'
        ],
        keyPointsEn: [
          'Site selection requires generous seabed clearance beneath the net bottom (typically ≥ 2× net depth or at least net depth + 6–10 m) for waste dispersion.',
          'Grid mooring interconnects floating HDPE collars via mainlines, bridles, triangular steel plates, subsurface buoys, chains, shackles, and deadweight/drag-embedment anchors matched to seabed substrate.',
          'Exposed offshore sites shift toward reinforced submerged or drifting cage designs engineered for extreme wave height and current velocity.'
        ],
        exerciseAr: 'افتح حاسبة الأقفاص البحرية في تبويب المعايير وجرّب قطر 20 م وعمق 8 م مع سرعة تيار 0.7 م/ث لمعاينة هبوط الحجم الفعّال ونطاق المرساة.',
        exerciseEn: 'Test a 20m diameter, 8m deep cage at 0.7 m/s current inside the Sea-Cage Estimator in Benchmarks.'
      },
      {
        id: 'seabass-m7',
        titleAr: 'هندسة الشباك، أثقال القاع (Sinker Tubes)، المفترسات ومكافحة الحشف الحيوي (Biofouling)',
        titleEn: 'Netting Polymers, Sinker Tubes, Predator/Bird Guards & Biofouling Cycles',
        durationMin: 15,
        objectiveAr: 'حفظ حجم الشبكة أمام التيارات، منع الهروب والمفترسات، وضمان تجدد الأكسجين بالتنظيف والتبديل المجدول.',
        objectiveEn: 'Preserve rearing-net geometry, deter predators, choose durable polymers, and prevent biofouling DO drops.',
        keyPointsAr: [
          'تكوين الحماية الثلاثية: (1) شبكة التربية الرئيسية (بولياميد/نايلون أو بولي إيثيلين عالي الأداء)، (2) شبكة خارجية ضد المفترسات البحرية، (3) شبكة علوية ضد الطيور البحرية.',
          'استخدام أنابيب الثقل السفلية (Sinker Tubes) يحافظ على استدارة وعمق الشبكة ويمنع انكماشها أو التفافها بالتيار القوي مقارنة بالأوزان المفردة فقط.',
          'الحشف الحيوي (تراكم الطحالب وبلح البحر والبارنكلز) يسد عيون الشبكة ويضاعف مقاومة التيار ويخفض الأكسجين المذاب؛ لذا يجب جدولة تبديل/غسيل الشباك بانتظام مع فحص الغوص لعقد الإرساء والأغلال.'
        ],
        keyPointsEn: [
          'Layer containment properly: primary rearing net (PA/nylon, PE, or high-performance polymers), outer anti-predator net, and raised top bird net.',
          'Sinker tubes distribute vertical tension cleanly around the lower perimeter, preventing current-driven net deformation better than isolated hanging weights.',
          'Biofouling restricts water exchange and skyrockets mooring drag; schedule net swaps/washes alongside regular dive inspections of shackles, ropes, and seams.'
        ],
        exerciseAr: 'راجع جدول تبديل الشباك في حاسبة الأقفاص وقارن أثر التيار الهادئ (0.15 م/ث) مع التيار المتوسط (0.45 م/ث).',
        exerciseEn: 'Compare net-swap intervals inside the calculator for calm (0.15 m/s) vs moderate (0.45 m/s) currents.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الخطأ الأكثر شيوعاً وتكلفة عند تغذية صغار القاروص البحري دون فرز دوري؟',
        questionEn: 'What is the most costly error when rearing juvenile Seabass without size grading?',
        optionsAr: ['التهام الأسماك الكبيرة للأصغر حجماً (الافتراس)', 'انخفاض الملوحة', 'نوم الأسماك طويلاً'],
        optionsEn: ['Cannibalism by faster-growing individuals', 'Low salinity', 'Oversleeping'],
        correctIndex: 0,
        explanationAr: 'أسماك القاروص مفترسة بطبعها وتميل لالتهام الأصغر منها في أول 3 أشهر؛ الفرز الدوري ضروري جداً.',
        explanationEn: 'Juvenile Seabass are strongly cannibalistic; regular grading saves up to 20% of stock.',
      },
      {
        questionAr: 'ما الحد الأقصى الآمن تقريباً للنشويات في علف الأسماك اللاحمة كالقاروص؟',
        questionEn: 'Why must starch/carbohydrates be limited (<18%) in European Seabass feed?',
        optionsAr: ['لأن جهازها الهضمي قصير ولا يهضم النشويات بكفاءة', 'لأنها تزيد الطفو', 'لأن لونها أبيض'],
        optionsEn: ['Short carnivore digestive tract poorly metabolizes high starch', 'Starch increases buoyancy', 'Color issues'],
        correctIndex: 0,
        explanationAr: 'الأسماك اللاحمة تعتمد على الأحماض الأمينية والدهون كمصدر طاقة وتُصاب بتضخم الكبد مع ارتفاع الكربوهيدرات.',
        explanationEn: 'Carnivorous fish metabolize protein and lipid efficiently while excess starch stresses the liver.',
      },
      {
        questionAr: 'لماذا يجب الحفاظ على أكسجين مذاب أعلى (>5.5 mg/L) في القاروص البحري مقارنة بالكارب أو البلطي؟',
        questionEn: 'Why does marine Seabass culture require stricter DO (>5.5 mg/L) than freshwater carp or tilapia?',
        optionsAr: ['لأن الملوحة العالية تقلل ذوبان الأكسجين بالماء والقاروص نشط وسريع الأيض', 'لأنه لا يتنفس بالأكسجين', 'لتغيير لون العلف'],
        optionsEn: ['High salinity lowers O₂ saturation and active marine predators have high oxygen demand', 'It does not breathe O₂', 'To color pellets'],
        correctIndex: 0,
        explanationAr: 'كلما زادت الملوحة والحرارة قلت قدرة الماء على حمل الأكسجين، مما يجعل نظافة الشباك والتهوية أساسية لبقاء القاروص.',
        explanationEn: 'Salinity plus warmth shrinks water oxygen capacity, requiring clean nets and higher DO floors.',
      },
      {
        questionAr: 'ما الفائدة الهندسية الأساسية من تركيب أنبوب ثقل سفلي (Sinker Tube) في الأقفاص البحرية HDPE؟',
        questionEn: 'What is the main engineering benefit of fitting a bottom sinker tube to a floating HDPE cage net?',
        optionsAr: ['الحفاظ على حجم وشكل الشبكة ومنع انكماشها أمام التيار البحري', 'زيادة ملوحة الماء داخل القفص', 'إيقاف حاجة السمك للأكسجين'],
        optionsEn: ['Preserves net geometry and rearing volume against current deformation', 'Increases water salinity', 'Eliminates fish oxygen needs'],
        correctIndex: 0,
        explanationAr: 'تيار البحر القوي قد يدفع الشباك غير المثقّلة بشكل صحيح فيقلص حجمها الفعّال ويزيد كثافة وإجهاد الأسماك.',
        explanationEn: 'Strong currents deform poorly weighted nets, sharply shrinking effective volume and crowding fish.',
      },
      {
        questionAr: 'ما أبرز خطر مباشر لتراكم الحشف الحيوي (الطحالب والبارنكلز) على شباك الأقفاص البحرية؟',
        questionEn: 'What is the primary operational risk of heavy biofouling on marine rearing nets?',
        optionsAr: ['انسداد تبادل المياه وانخفاض الأكسجين المذاب ومضاعفة الشد على المراسي', 'رفع نقاوة الماء دائماً', 'منع الأسماك من النمو الزائد بشكل مفيد'],
        optionsEn: ['Blocks water exchange, drops DO, and massively spikes drag load on moorings', 'Improves water purity', 'Safely slows harvest'],
        correctIndex: 0,
        explanationAr: 'الحشف يخنق القفص من الأكسجين ويُحمّل حبال ومراسي الإرساء أوزاناً وقوى سحب عالية أثناء العواصف.',
        explanationEn: 'Biofouling suffocates the cage while dramatically multiplying hydrodynamic drag on mooring lines and anchors.',
      },
    ],
  },
  {
    iconId: 'mushroom',
    category: 'crops',
    emoji: '🍄',
    levelAr: 'مبتدئ ← متقدم',
    levelEn: 'Beginner → Pro',
    durationMinutes: 60,
    learnAnythingSlug: 'biology',
    learnAnythingTitleEn: 'Mycology & Controlled Environment',
    titleAr: 'دورة زراعة الفطر الزراعي (المحاري والأجاريكوس)',
    titleEn: 'Mushroom Cultivation: Pasteurization, Spawn Run & Fruiting',
    summaryAr: 'مسار تطبيقي لزراعة الفطر في الغرف المغلقة: تعقيم القش بالبسترة، تحضين الميسيليوم (Spawn Run)، والصدمة الحرارية وتهوية ثاني أكسيد الكربون.',
    summaryEn: 'Learn substrate pasteurization, sterile inoculation, 24°C mycelium colonization, and CO2/humidity fruiting control.',
    prerequisitesAr: ['الفرق بين الفطر المحاري (Oyster) والشمبينيون (Button)', 'معايير النظافة ومنع العفن الأخضر'],
    prerequisitesEn: ['Oyster vs Button substrate differences', 'Contamination & Trichoderma hygiene'],
    conceptNodes: [
      { id: 'ms-1', labelAr: 'تجهيز الركيزة والبسترة الحرارية', labelEn: 'Substrate & Pasteurization', tagAr: 'تحضير', tagEn: 'Prep', learnAnythingTopic: 'microbiology' },
      { id: 'ms-2', labelAr: 'التلقيح ونمو الميسيليوم', labelEn: 'Inoculation & Spawn Run', tagAr: 'تحضين', tagEn: 'Incubation', learnAnythingTopic: 'biology' },
      { id: 'ms-3', labelAr: 'تنظيم الرطوبة وثاني أكسيد الكربون', labelEn: '85-90% RH & CO2 Flush', tagAr: 'بيئة', tagEn: 'Climate', learnAnythingTopic: 'engineering' },
      { id: 'ms-4', labelAr: 'القطاف والدورات المتتالية (Flushes)', labelEn: 'Harvest Timing & 3 Flushes', tagAr: 'إنتاج', tagEn: 'Yield', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'mush-m1',
        titleAr: 'إعداد القش والبسترة الذكية (65-75°م)',
        titleEn: 'Straw Chopping & 70°C Pasteurization',
        durationMin: 15,
        objectiveAr: 'قتل أبواغ العفن الضارة مع إبقاء البكتيريا النافعة الداعمة للركيزة.',
        objectiveEn: 'Eliminate mold competitors while keeping substrate moisture near 70%.',
        keyPointsAr: [
          'تقطيع قش القمح إلى طول 3-5 سم ونقعه ليصل محتواه المائي إلى 65-70% (اختبار عصر اليد: لا تقطر إلا قطرة أو قطرتان).',
          'البسترة بالبخار أو الماء الساخن عند 65-75°م لمدة 60-90 دقيقة أو بالبسترة الكيميائية بالجير المطفأ.',
          'التبريد النظيف على طاولة معقمة بالكلور أو الكحول حتى حرارة <26°م قبل وضع التقاوي.'
        ],
        keyPointsEn: [
          'Chop clean wheat straw to 3-5 cm and hydrate to 65-70% moisture (squeeze test: 1-2 drops).',
          'Pasteurize at 65-75°C for 60-90 minutes to kill mold spores while sparing helpful thermophiles.',
          'Cool below 26°C on sanitized tarps before spawning.'
        ],
        exerciseAr: 'شغّل حاسبة الفطر لعدد 100 كيس ركيزة وتعرّف على نسب المكونات المطلوبة.',
        exerciseEn: 'Select Mushrooms in Smart Feed Calculator for 100 substrate bags to compute mix quantities.'
      },
      {
        id: 'mush-m2',
        titleAr: 'التلقيح بالتقاوي (Spawn) ومرحلة التحضين المظلم',
        titleEn: 'Spawning Rate (3-5%) & Dark Colonization',
        durationMin: 15,
        objectiveAr: 'تغطية الكيس بالكامل بالخيط الفطري الأبيض خلال 14-18 يوماً.',
        objectiveEn: 'Achieve full white mycelium colonization in 14-18 days without Trichoderma.',
        keyPointsAr: [
          'معدل التلقيح التجاري الموصى به 3-5% من وزن الركيزة الرطبة لتسريع الغزو ومنع العفن.',
          'التحضين في الظلام عند حرارة 22-25°م؛ ارتفاع حرارة لب الكيس فوق 30°م يقتل الميسيليوم.',
          'عمل ثقوب تنفس صغيرة مغطاة بشريط طبي مسامي في الأكياس لمنع الاختناق.'
        ],
        keyPointsEn: [
          'Mix 3-5% grain spawn by wet substrate weight for rapid colonization.',
          'Incubate at 22-25°C room temp; monitor bag core temp stays under 30°C.',
          'Filter gas-exchange vents prevent anaerobic souring.'
        ],
        exerciseAr: 'اختبر نوع ركيزة التبن المدعوم بالنخالة مقابل الكومبوست المعقّم في الحاسبة.',
        exerciseEn: 'Compare Enriched Straw vs Compost substrate formulas in the calculator.'
      },
      {
        id: 'mush-m3',
        titleAr: 'الصدمة البيئية وظهور الرؤوس الدبوسية (Pinning)',
        titleEn: 'Fruiting Trigger: Cooling, Fresh Air & Humidity',
        durationMin: 15,
        objectiveAr: 'تحفيز التحوّل من النمو الخضري إلى إنتاج ثمار الفطر.',
        objectiveEn: 'Shift mycelium into fruiting bodies via cold shock, fresh O2, and misting.',
        keyPointsAr: [
          'بعد ابيضاض الكيس بالكامل: اخفض الحرارة لـ 15-18°م وأدخل هواءً نقياً لطرد CO2 لأقل من 800 ppm.',
          'ارفع الرطوبة بالرذاذ الضبابي إلى 85-90% وشغّل إضاءة نهارية غير مباشرة (تقرأ بها جريدة) لمدة 8-10 ساعات.',
          'سيقان طويلة وقبعات صغيرة جداً تعني حاجة عاجلة لمزيد من الهواء النقي!'
        ],
        keyPointsEn: [
          'Drop temperature 4-6°C, introduce fresh air (<800 ppm CO2), and provide diffuse 8-10h light.',
          'Keep Relative Humidity at 85-90% without pooling water directly on pins.',
          'Long stems with tiny caps indicate high CO2 buildup — increase fresh air exchange.'
        ],
        exerciseAr: 'استخدم جدول الرطوبة والتهوية الصباحية والمسائية بناءً على فواصل الفحص.',
        exerciseEn: 'Use generated intervals to automate misting and fresh-air fan cycles.'
      },
      {
        id: 'mush-m4',
        titleAr: 'توقيت القطاف وتدوير الفطر بعد الحصاد',
        titleEn: 'Harvest Before Spore Drop & Spent Substrate Reuse',
        durationMin: 15,
        objectiveAr: 'تحقيق كفاءة حيوية 80-120% (كجم فطر لكل كجم قش جاف).',
        objectiveEn: 'Reach 80-120% biological efficiency across 3 flushes and recycle spent substrate.',
        keyPointsAr: [
          'اقطف الفطر المحاري عندما تنبسط حواف القبعة وقبل أن تلتف للأعلى وتطلق الأبواغ بكثافة.',
          'ثلاث قطفات (Flushes) تفصل بينها أسبوع راحة وترطيب تعطي 85% من محصول الكيس.',
          'الركيزة المستنفدة بعد القطاف غذاء غني جداً للدود الأحمر (الفيرمي) أو كسماد ممتاز!'
        ],
        keyPointsEn: [
          'Harvest Oyster clusters just before cap margins curl upward and release heavy spore loads.',
          'First 2-3 flushes deliver ~85% of total biological efficiency.',
          'Feed spent mushroom substrate straight to red wigglers (Vermicompost) for zero waste!'
        ],
        exerciseAr: 'تعرّف على كورس "الفيرمي كومبوست" المرتبط لاستثمار مخلفات المزرعة بالكامل.',
        exerciseEn: 'Check out the linked Vermicomposting course to recycle spent mushroom bags.'
      },
      {
        id: 'mush-m5',
        titleAr: 'دمج ألياف النخيل، نسبة C:N، ومكافحة العفن الأخضر (FAO & ARC)',
        titleEn: 'FAO & ARC Date-Palm Fiber Blending, pH/C:N Balance & Trichoderma Control',
        durationMin: 12,
        objectiveAr: 'استغلال ألياف النخيل والتبن المحلي مع الحفاظ على pH 5.5–6.5 ومنع ارتفاع حرارة التحضين فوق 27°م.',
        objectiveEn: 'Blend straw with 10–20% palm fiber, balance C:N 25–35:1, and block green-mold outbreaks.',
        keyPointsAr: [
          'أثبتت أبحاث FAO إمكانية دمج 10–20% من ألياف النخيل المقطعة مع تبن القمح + 2% جبس/كربونات كالسيوم لضبط pH عند 5.5–6.5.',
          'التلقيح بنسبة 3% من وزن البيئة المبسترة والرطوبة 65% (اختبار العصر بدون تقطير ماء مستمر) يمنع التعفن البكتيري الحامضي.',
          'تجاوز الحرارة 27°م داخل غرفة التحضين يحفز فطر التريكوديرما الأخضر؛ يجب إخراج أي كيس ملوث فوراً وتبريد الغرفة لـ 22–24°م.'
        ],
        keyPointsEn: [
          'FAO trials support blending 10–20% shredded date-palm fiber with wheat straw plus 2% gypsum/CaCO₃ at pH 5.5–6.5.',
          'Inoculate cleanly at 3% spawn rate on 65% moisture pasteurized substrate (squeeze-test dry to stop sour rot).',
          'Keep spawn rooms below 26°C so Trichoderma green mold does not outcompete Pleurotus mycelium.'
        ],
        exerciseAr: 'راجع لوحة معايير FAO/ARC للفطر المحاري في صفحة النتائج لحساب عدد الأكياس وكمية التقاوي.',
        exerciseEn: 'Open the FAO/ARC Mushroom telemetry card in ResultsView to size bag counts and 3% spawn mass.'
      },
    ],
    quiz: [
      {
        questionAr: 'على ماذا يدل ظهور سيقان طويلة جداً مع قبعات صغيرة مشوّهة في الفطر المحاري؟',
        questionEn: 'What causes long, spindly stems with tiny malformed caps in Oyster mushrooms?',
        optionsAr: ['ارتفاع تركيز ثاني أكسيد الكربون CO2 وضعف التهوية بالهواء النقي', 'كثرة الضوء', 'برودة زائدة'],
        optionsEn: ['Excess CO2 buildup / insufficient fresh air exchange', 'Too much light', 'Excess cold'],
        correctIndex: 0,
        explanationAr: 'ارتفاع CO2 فوق 1000 ppm يدفع الفطر للاستطالة بحثاً عن الهواء النقي وتصغر قبعته.',
        explanationEn: 'High CO2 makes fruiting bodies stretch upward looking for oxygen, shrinking the cap.',
      },
      {
        questionAr: 'ما الحرارة المثالية لبسترة قش الفطر؟',
        questionEn: 'What is the ideal temperature range for straw pasteurization in mushroom farming?',
        optionsAr: ['20°م', '65 - 75°م لمدة ساعة تقريباً', '250°م حرق'],
        optionsEn: ['20°C', '65 - 75°C for ~60-90 minutes', '250°C'],
        correctIndex: 1,
        explanationAr: 'البسترة عند 65-75°م تقضي على أبواغ العفن الأخضر وتُبقي البكتيريا المفيدة التي تحمي الركيزة.',
        explanationEn: '65-75°C selectively kills mold spores while keeping beneficial microbes that block contamination.',
      },
      {
        questionAr: 'ما الإجراء الفوري الصحيح عند ظهور بقع عفن أخضر (Trichoderma) داخل كيس الفطر أو تجاوز الحرارة 27°م؟',
        questionEn: 'What is the mandatory action if Trichoderma green mold appears in mushroom bags or room temp exceeds 27°C?',
        optionsAr: ['عزل وإخراج الكيس الملوث فوراً خارج الغرفة وتخفيض الحرارة والتهوية', 'فتح الكيس ورشه في نفس الغرفة', 'إغلاق كل المنافذ لترتفع الحرارة'],
        optionsEn: ['Remove/quarantine infected bags outside immediately, cool chamber & boost fresh air', 'Open bag inside growing room', 'Seal vents to raise heat'],
        correctIndex: 0,
        explanationAr: 'أبواغ العفن الأخضر تنتشر بالهواء وتدمر باقي الأكياس، لذا يُستبعد الكيس فوراً وتُخفض الحرارة دون مساس بميسليوم الأكياس السليمة.',
        explanationEn: 'Trichoderma spores spread explosively if opened indoors; remove sealed contaminated bags and drop room temp below 25°C.',
      },
    ],
  },
];
