import type { CourseProjectBlueprint } from './coursesMasteryEnrichment';

const p = (
  phaseId: string,
  phaseAr: string,
  phaseEn: string,
  itemsAr: [string, string, string],
  itemsEn: [string, string, string],
) => ({ phaseId, phaseAr, phaseEn, itemsAr, itemsEn });

const b = (
  id: string,
  labelAr: string,
  labelEn: string,
  optimalRange: string,
  criticalLimit: string,
  unit: string,
  noteAr: string,
  noteEn: string,
) => ({ id, labelAr, labelEn, optimalRange, criticalLimit, unit, noteAr, noteEn });

const d = (
  symptomAr: string,
  symptomEn: string,
  causeAr: string,
  causeEn: string,
  actionAr: string,
  actionEn: string,
) => ({ symptomAr, symptomEn, causeAr, causeEn, actionAr, actionEn });

export const BLUEPRINTS_LAND_AND_SPECIALTY: Record<string, CourseProjectBlueprint> = {
  broiler: {
    benchmarks: [
      b('br-fcr', 'معامل التحويل (FCR) لعمر 35 يوماً', '35-Day Cumulative FCR', '1.50 – 1.65', '> 1.85', 'كجم/كجم', 'وزن حي مستهدف ~2.1–2.3 كجم بعمر 35–38 يوماً.', 'Target live weight 2.1–2.3 kg by day 35–38.'),
      b('br-temp', 'حرارة التحضين (أسبوع 1 ← 5)', 'Brooding Temp (Week 1 → 5)', '32–33°م ← 20–21°م', '< 28°م بالأسبوع الأول', '°C', 'حرارة الفرشة يجب ألا تقل عن 28°م عند الاستقبال.', 'Litter floor temperature must be ≥ 28°C at placement.'),
      b('br-cp', 'تدرج البروتين والطاقة (بادئ/نامي/ناهي)', '3-Phase CP & ME Curve', '22.5% / 20.5% / 19%', 'نقص ليزين < 1.0%', '% CP', 'توازن الليزين والميثيونين المهضوم يحكم إنتاج الصدر.', 'Digestible lysine and methionine govern breast yield.'),
      b('br-mort', 'النفوق التراكمي المقبول', 'Cumulative Mortality Ceiling', '< 3.0', '> 5.0', '%', 'نفوق الأسبوع الأول > 1.0% يشير لخلل تحضين أو كتكوت.', 'Week-1 mortality > 1.0% signals brooding or chick quality failure.'),
    ],
    checklist: [
      p('br-1', 'المرحلة 1: تطهير العنبر والتحضين المسبق', 'Phase 1: House Sanitation & Pre-Heating', [
        'إتمام فترة راحة صحية 12–14 يوماً بعد الغسيل والتطهير المزدوج.',
        'تسخين العنبر قبل وصول الكتاكيت بـ 24 ساعة للوصول لحرارة فرشة 28–30°م.',
        'فحص خطوط النبل (تدفق 40–60 مل/دقيقة) وخلو الماء من الكلور الزائد والنترات.',
      ], [
        'Complete 12–14 days All-In/All-Out downtime after double disinfection.',
        'Pre-heat house 24h before arrival so litter reaches 28–30°C.',
        'Verify nipple flow (40–60 mL/min) and clean drinking water quality.',
      ]),
      p('br-2', 'المرحلة 2: الاستقبال وأطباق التحضين', 'Phase 2: Placement & First-Week Crop Fill', [
        'توزيع الكتاكيت على فرش جاف (نشارة 5–7 سم) مع إضاءة 23 ساعة/يوم وأطباق علف بادئ.',
        'فحص امتلاء الحوصلة بعد 24 ساعة (الهدف ≥ 95% حوصلة طرية ممتلئة).',
        'تقديم ماء دافئ نسبياً (18–22°م) مدعم بإلكتروليت وفيتامينات أول 48 ساعة.',
      ], [
        'Place chicks on 5–7 cm dry shavings with 23h light and starter paper/trays.',
        'Check crop fill at 24h (target ≥ 95% soft, full crops).',
        'Provide tempered water (18–22°C) with electrolytes for first 48h.',
      ]),
      p('br-3', 'المرحلة 3: التهوية وتدرج العلف والوقاية', 'Phase 3: Ventilation, Feed Phases & Vaccines', [
        'الانتقال التدريجي من البادئ (1–10 أيام) للنامي (11–24) ثم الناهي (25–38).',
        'إبقاء الأمونيا NH₃ < 10 ppm والرطوبة 55–65% عبر تهوية دنيا مضبوطة.',
        'تنفيذ برنامج التحصين (نيوكاسل، غامبورو، التهاب شعبي) ومراقبة وزن اليوم السابع.',
      ], [
        'Transition smoothly: Starter (d1–10) → Grower (d11–24) → Finisher (d25–38).',
        'Keep NH₃ < 10 ppm and RH 55–65% via calibrated minimum ventilation.',
        'Execute vaccination schedule (ND, IBD, IB) and log Day-7 weight.',
      ]),
      p('br-4', 'المرحلة 4: التصويم والتسويق وحساب EPEF', 'Phase 4: Withdrawal, Catching & EPEF Review', [
        'الالتزام بفترة السحب الدوائي وتصويم الطيور من العلف 8–10 ساعات قبل الذبح.',
        'الإمساك بالطيور ليلاً بإضاءة خافتة لتجنب الكدمات والنفوق أثناء النقل.',
        'حساب مؤشر الكفاءة الأوروبي EPEF ومقارنة تكلفة الكيلو بسعر السوق.',
      ], [
        'Observe drug withdrawal times and fast birds 8–10h pre-slaughter (water on).',
        'Catch gently under dim blue light at night to prevent bruising.',
        'Compute European Production Efficiency Factor (EPEF) and net profit/kg.',
      ]),
    ],
    diagnostics: [
      d('تجمع الكتاكيت تحت الدفايات مع صفير متواصل', 'Chicks huddling tightly under heaters and peeping loudly', 'برد أرضية التحضين (< 28°م) أو تيار هواء بارد مباشر على الكتاكيت.', 'Cold floor/litter (< 28°C) or direct cold air draft.', 'رفع حرارة التحضين فوراً، سد شقوق الهواء، وفحص حرارة الفرشة.', 'Raise brooding temp immediately, seal drafts, and recheck floor temp.'),
      d('لهاث الطيور وفرد الأجنحة مع تراجع أكل العلف ظهراً', 'Panting, wing-spreading, and midday feed drop', 'إجهاد حراري (> 28°م في عمر التسويق) مع رطوبة عالية تمنع التبريد التنفسي.', 'Heat stress (> 28°C near market age) compounded by high humidity.', 'تشغيل التبريد التبخيري/الأنفاق، رفع سرعة الهواء، وتقديم فيتامين C وإلكتروليت.', 'Activate tunnel fans/cooling pads, boost air speed, add vitamin C + electrolytes.'),
      d('فرشة مبللة متعجنة مع التهاب باطن القدم وارتفاع الأمونيا', 'Wet, caked litter with footpad lesions and sharp ammonia', 'خلل ضبط ارتفاع/ضغط النبل، زيادة الصوديوم في العلف، أو ضعف التهوية.', 'Incorrect nipple height/pressure, excess dietary salt, or under-ventilation.', 'ضبط خط النبل لمستوى العين، استبدال البقع المبللة، وزيادة التهوية الدنيا.', 'Adjust nipple height to eye level, strip wet spots, and raise minimum airflow.'),
    ],
    economics: {
      cycleAr: '35 – 42 يوماً لكل دفعة (6 – 7 دورات سنوياً)',
      cycleEn: '35–42 days per cycle (6–7 cycles/year)',
      mainCostDriverAr: 'العلف (68–72%) ثم الكتكوت (15–18%) والتدفئة والطاقة (5%)',
      mainCostDriverEn: 'Feed (68–72%), day-old chicks (15–18%), brooding energy (5%)',
      yieldTargetAr: 'مؤشر الكفاءة الإنتاجية الأوروبي EPEF > 340',
      yieldTargetEn: 'Target European Production Efficiency Factor (EPEF) > 340',
      marginTipAr: 'وزن اليوم السابع ≥ 4.2× وزن الاستقبال هو أقوى مؤشر لربحية الدورة.',
      marginTipEn: 'Day-7 weight ≥ 4.2× day-old weight is the single best profit predictor.',
    },
    references: ['NRC (1994) Nutrient Requirements of Poultry', 'Ross 308 / Cobb 500 Broiler Management Handbooks', 'ITELV Poultry Standards (Algeria)'],
  },

  layer: {
    benchmarks: [
      b('ly-hd', 'نسبة وضع البيض في الذروة', 'Peak Hen-Day Lay Rate', '92% – 96%', '< 85%', '%', 'تبلغ الذروة في الأسبوع 24–28 وتستمر ~15 أسبوعاً.', 'Peak hits weeks 24–28; protect pullet uniformity.'),
      b('ly-ca', 'الكالسيوم وحجم الحبيبات', 'Calcium & Coarse Limestone', '3.8% – 4.3% (50% خشن)', '< 3.4% (قشرة هشة)', '% Ca', 'الكلس الخشن يمد القشرة بالكالسيوم ليلاً أثناء التكلس.', 'Coarse limestone sustains nocturnal eggshell calcification.'),
      b('ly-light', 'برنامج الإضاءة التحفيزي', 'Photoperiod Schedule', '16 – 16.5 ساعة (20–30 لوكس)', 'تقليل الإضاءة أثناء الإنتاج', 'ساعة/يوم', 'ممنوع تقليص ساعات الإضاءة إطلاقاً بعد بدء الإنتاج.', 'Never reduce day-length once hens enter lay.'),
    ],
    checklist: [
      p('ly-1', 'المرحلة 1: تربية البوليت (0–17 أسبوعاً) وتجانس الهيكل', 'Phase 1: Pullet Rearing & Frame Uniformity', [
        'الالتزام بعلف البادئ والنامي للحصول على تجانس وزني CV < 10%.',
        'تخصيص 18–22 ساعة إضاءة أول أسبوع ثم خفضها تدريجياً لـ 9–10 ساعات.',
        'استكمال تحصينات ما قبل الإنتاج (نيوكاسل، IB، EDS) قبل الأسبوع 16.',
      ], [
        'Feed starter/grower rations to achieve flock uniformity CV < 10%.',
        'Step down photoperiod from 22h to 9–10h during growing phase.',
        'Complete killed pre-lay vaccines (ND, IB, EDS) before week 16.',
      ]),
      p('ly-2', 'المرحلة 2: التحفيز الضوئي وتجهيز الأعشاش', 'Phase 2: Light Stimulation & Nest Setup', [
        'عدم تحفيز الإضاءة قبل بلوغ الوزن القياسي (1.45–1.55 كجم حسب السلالة).',
        'التحول لعلف ما قبل البيض (2.5% كالسيوم) ثم علف الإنتاج (3.8–4.3%).',
        'توفير عش لكل 4–5 دجاجات ومجاثم مريحة لمنع البيض الأرضي.',
      ], [
        'Do not stimulate light until pullets reach target frame weight (1.45–1.55 kg).',
        'Transition from pre-lay diet (2.5% Ca) to layer diet (3.8–4.3% Ca).',
        'Provide 1 nest per 4–5 hens plus perches to prevent floor eggs.',
      ]),
      p('ly-3', 'المرحلة 3: إدارة الذروة وجودة القشرة', 'Phase 3: Peak Lay & Shell Quality Management', [
        'جمع البيض 3–4 مرات يومياً وتبريد المخزن إلى 15–18°م (رطوبة 70%).',
        'مراقبة استهلاك العلف اليومي (110–120 جم/دجاجة) ونسبة البيض المكسور (< 1.5%).',
        'إضافة الإنزيمات (فيتاز) ومضادات السموم الفطرية لحماية الكبد.',
      ], [
        'Collect eggs 3–4× daily and store cool at 15–18°C (70% RH).',
        'Track daily feed intake (110–120 g/hen) and cracks (< 1.5%).',
        'Include phytase enzyme and toxin binders to protect liver and shell.',
      ]),
      p('ly-4', 'المرحلة 4: نهاية الدورة وتدبير الدجاج المستبعد', 'Phase 4: End-of-Lay & Economics Review', [
        'حساب تكلفة طبق البيض (30 بيضة) ومقارنتها بسعر البيع وتعديل موعد الاستبعاد.',
        'تسويق الدجاج المستبعد (أسبوع 75–80) بعد استشارة الجدوى مع القلش الإجباري.',
        'تطهير شامل للأقفاص والعنبر واستغلال الزرق المجفف في الكمبوست.',
      ], [
        'Track cost per egg tray (30 eggs) to decide optimal depletion week.',
        'Market spent hens at week 75–80 based on egg-to-feed margin.',
        'Sanitize cages thoroughly and route dry manure to composting.',
      ]),
    ],
    diagnostics: [
      d('بيض بقشرة رقيقة أو بدون قشرة وارتفاع نسبة الكسر', 'Thin-shelled, shell-less eggs and rising crack rate', 'نقص الكالسيوم الخشن، ضعف فيتامين D₃، إجهاد حراري، أو عدوى IB/EDS.', 'Low coarse calcium, vitamin D₃ deficit, heat stress, or IB/EDS virus.', 'تزويد كلس خشن (2–4 مم) عصراً، إضافة فيتامين D₃/C، وفحص السجل التحصيني.', 'Supply coarse limestone (2–4 mm) in afternoon, boost D₃/C, check vaccine titers.'),
      d('انخفاض مفاجئ في نسبة البيض عن المنحنى القياسي', 'Sudden drop in hen-day egg production', 'عطل في مؤقت الإضاءة، نقص ماء الشرب، تسمم فطري، أو بداية عدوى فيروسية.', 'Lighting timer failure, water outage, mycotoxins, or viral challenge.', 'فحص خطوط الماء والإضاءة فوراً، سحب عينة علف للتحليل، ومراجعة بيطري.', 'Verify water and light timer immediately, assay feed, and call veterinarian.'),
      d('افتراس الريش أو ظهور دم في مؤخرة الدجاج (نقر)', 'Feather pecking or vent cannibalism', 'إضاءة شديدة (> 35 لوكس)، ازدحام، أو نقص الميثيونين والألياف والأملاح.', 'Excess light (> 35 lux), overcrowding, or low methionine/fiber/salt.', 'خفض شدة الإضاءة لـ 15–20 لوكس، زيادة الألياف، وموازنة الميثيونين والصوديوم.', 'Dim lights to 15–20 lux, add dietary fiber, and rebalance methionine/Na.'),
    ],
    economics: {
      cycleAr: '18 أسبوعاً تربية + 55–65 أسبوعاً إنتاج (300–325 بيضة/دجاجة)',
      cycleEn: '18 wk pullet rearing + 55–65 wk lay (300–325 eggs/hen)',
      mainCostDriverAr: 'العلف اليومي (110–120 جم/طائر/يوم يمثل ~70% من الكلفة)',
      mainCostDriverEn: 'Daily feed (110–120 g/bird/day represents ~70% OPEX)',
      yieldTargetAr: '2.0 – 2.2 كجم علف لكل كجم بيض',
      yieldTargetEn: '2.0–2.2 kg feed per kg egg mass produced',
      marginTipAr: 'حماية وزن البوليت وتجانسه قبل الأسبوع 17 ترفع إنتاج الدورة 12–18 بيضة إضافية.',
      marginTipEn: 'Hitting target pullet frame uniformity adds 12–18 extra eggs per hen housed.',
    },
    references: ['NRC (1994) Nutrient Requirements of Poultry', 'Hy-Line / Lohmann Layer Management Guides', 'ITELV Poultry Production Manuals'],
  },

  swine: {
    benchmarks: [
      b('sw-fcr', 'معامل التحويل الغذائي (FCR) في التسمين', 'Grow-Finish FCR', '2.5 – 3.0', '> 3.4', 'كجم علف/كجم نمو', 'حيوان أحادي المعدة يعتمد بشدة على الليزين المهضوم.', 'Monogastric species highly responsive to standardized ileal digestible lysine.'),
      b('sw-temp', 'الحرارة المثلى حسب العمر (رضيع / تسمين)', 'Comfort Temp (Piglet / Finisher)', '28–32°م ← 16–20°م', '> 27°م للتسمين', '°C', 'الخنازير تفتقر للغدد العرقية وتتأثر بسرعة بالإجهاد الحراري.', 'Pigs lack functional sweat glands and suffer heat stress rapidly.'),
      b('sw-ls', 'حجم البطن والمفطومات لكل أنثى سنوياً', 'Pigs Weaned / Sow / Year', '26 – 30', '< 22', 'رأس/أنثى/سنة', 'المؤشر الرئيسي لربحية مزارع التفريخ والتسمين.', 'Core KPI driving breeding-unit profitability.'),
    ],
    checklist: [
      p('sw-1', 'المرحلة 1: الأرضيات، التهوية والأمن الحيوي الصارم', 'Phase 1: Flooring, Climate & Strict Biosecurity', [
        'إنشاء حظائر مقسمة (مناطق نوم جافة، تغذية، وإخراج) مع تهوية لطرد الأمونيا NH₃.',
        'تطبيق حجر صحي 30 يوماً للوافدين الجدد وحوض تطهير أحذية إلزامي.',
        'ضبط ضغط الحلمات (1–1.5 بار) وتدفقها حسب الفئة العمرية (0.5–2.0 لتر/دقيقة).',
      ], [
        'Zone pens into dry resting, feeding, and dunging areas with NH₃ control.',
        'Enforce 30-day isolation quarantine and mandatory footbath/shower-in.',
        'Set drinker nipple flow (0.5–2.0 L/min) matched to pig weight.',
      ]),
      p('sw-2', 'المرحلة 2: تغذية أحادية المعدة وتوازن الأحماض الأمينية', 'Phase 2: Monogastric Ration & Amino Acids', [
        'استخدام علف سهل الهضم بالذرة والصويا ومصل اللبن في الفطام (19–21% بروتين).',
        'حظر تقديم الفضلات الغذائية غير المعاملة حرارياً منعاً لحمى الخنازير الأفريقية.',
        'خفض البروتين تدريجياً في التسمين (16% ← 14%) مع موازنة الليزين والكالسيوم/الفوسفور.',
      ], [
        'Feed digestible creep diet (19–21% CP + whey powder) at weaning.',
        'Ban untreated swill/food-waste feeding to prevent African Swine Fever.',
        'Step down finisher CP (16% → 14%) keeping SID lysine and Ca:P balanced.',
      ]),
      p('sw-3', 'المرحلة 3: رعاية الصغار وإدارة الفطام والوقاية', 'Phase 3: Nursery Care & Health Schedule', [
        'ضمان شرب اللبأ خلال أول 6 ساعات وحقن الحديد (200 ملجم) للصغار في اليوم الثالث.',
        'تثبيت حرارة الحضانة على 26–28°م عند الفطام لمنع الإسهال بعد الفطام.',
        'تطبيق برنامج التحصين (PRRS/Circovirus/Mycoplasma) ومراقبة الإسهالات يومياً.',
      ], [
        'Ensure colostrum within 6h and inject 200 mg iron dextran on Day 3.',
        'Hold nursery at 26–28°C at weaning to prevent post-weaning scours.',
        'Follow veterinary vaccination plan and monitor daily scour/cough signs.',
      ]),
      p('sw-4', 'المرحلة 4: وزن التسويق ومعالجة المخلفات', 'Phase 4: Market Weight & Slurry Management', [
        'البيع عند وزن 105–118 كجم قبل تراكم الدهون وتضخم معامل التحويل.',
        'توجيه الروث السائل (Slurry) نحو هاضم البيوغاز أو فصل الجوامد للكمبوست.',
        'تسجيل تكلفة العلف للكيلو المكتسب ونسبة النفوق في كل مرحلة.',
      ], [
        'Market pigs at 105–118 kg before late-stage fat slows feed conversion.',
        'Route liquid slurry into biogas digesters or solid-liquid compost separation.',
        'Track feed cost per kg gain and phase-by-phase mortality.',
      ]),
    ],
    diagnostics: [
      d('إسهال حاد مائي لدى الصغار بعد الفطام', 'Watery post-weaning diarrhea in nursery pigs', 'انخفاض حرارة الحظيرة، صدمة غذائية، أو عدوى E. coli المعوية.', 'Chilling at weaning, abrupt diet shift, or enterotoxigenic E. coli.', 'رفع الحرارة لـ 28°م، إضافة إلكتروليت وأكسيد زنك/أحماض عضوية، وتخفيف البروتين مؤقتاً.', 'Raise pen temp to 28°C, add electrolytes/acidifiers, and gently lower starter CP.'),
      d('سعال متكرر وبطء نمو في حظيرة التسمين', 'Persistent coughing and poor gain in grow-finish pens', 'ارتفاع الأمونيا (> 20 ppm) أو التهاب رئوي (Mycoplasma / PRDC).', 'High NH₃ (> 20 ppm) or porcine respiratory disease complex.', 'تحسين التهوية دون تيارات، تقليل الكثافة، واستشارة الطبيب البيطري للعلاج الموجه.', 'Improve draft-free ventilation, lower stocking density, and consult vet.'),
      d('شحوب الصغار وبطء النمو وتأخر عمر الفطام', 'Pale, lethargic piglets with stunted weaning weights', 'فقر دم بسبب عدم حقن الحديد عند اليوم 3–5 في الأرضيات الخرسانية.', 'Iron-deficiency anemia on concrete floors lacking soil access.', 'حقن دكستران الحديد بالعضل (200 ملجم) وفحص إمداد الحليب من الأم.', 'Administer 200 mg IM iron dextran and verify sow milk output.'),
    ],
    economics: {
      cycleAr: '5.5 – 6.5 أشهر من الولادة إلى وزن التسويق (105–118 كجم)',
      cycleEn: '5.5–6.5 months birth-to-market (105–118 kg)',
      mainCostDriverAr: 'العلف يمثل 65–72% من الكلفة الإنتاجية الكلية',
      mainCostDriverEn: 'Feed accounts for 65%–72% of total production cost',
      yieldTargetAr: 'زيادة وزن يومية (ADG) 750–900 جم/يوم في مرحلة التسمين',
      yieldTargetEn: 'Average daily gain (ADG) 750–900 g/day during finishing',
      marginTipAr: 'الأمن الحيوي الصارم والتهوية المستقرة يمنعان خسائر الأمراض التنفسية.',
      marginTipEn: 'Strict biosecurity and climate stability protect margins from respiratory losses.',
    },
    references: ['NRC (2012) Nutrient Requirements of Swine', 'FAO Biosecurity for African Swine Fever & Pig Production Manuals', 'WOAH Terrestrial Animal Health Code'],
  },

  sheep: {
    benchmarks: [
      b('sh-fl', 'التدفيع الغذائي قبل التزاوج (Flushing)', 'Pre-Mating Flushing Gain', '+15% – 20% طاقة (21 يوماً)', 'نقص الطاقة وقت التلقيح', 'معدل توائم +25%', 'يرفع خصوبة النعاج من ~1.15 إلى 1.40 حمل/نعجة.', 'Stepping up energy 3 wks pre-tupping lifts prolificacy 20–30%.'),
      b('sh-et', 'الوقاية من التسمم المعوي (Enterotoxemia)', 'Clostridial Vaccination', 'تطعيم قبل رفع الشعير بـ 15 يوماً', 'رفع المركزات فجأة بلا تحصين', 'جرعة + تنشيط', 'أكبر سبب للنفوق المفاجئ في خراف التسمين المكثف.', 'Leading cause of sudden death in intensive lamb feedlots.'),
      b('sh-fcr', 'معامل التحويل الغذائي للحملان', 'Lamb Finishing FCR', '4.0 – 5.2', '> 6.0', 'كجم علف/كجم نمو', 'النمو اليومي المستهدف 250–350 جم/يوم في التسمين.', 'Target 250–350 g/day ADG in intensive lamb finishing.'),
      b('sh-cu', 'حد النحاس ونسبة Cu:Mo', 'Copper Limit & Cu:Mo Ratio', '7–10 ppm DM | Cu:Mo 5:1–10:1', '> 15–25 ppm (سمية كبدية قاتلة)', 'ppm DM', 'يُمنع تقديم أملاح الأبقار/الماعز للأغنام وتُفضَّل الخلطات السائبة (10–25 جم/يوم).', 'Never feed cattle/goat minerals; prefer copper-free loose mixes (10–25 g/day).'),
    ],
    checklist: [
      p('sh-1', 'المرحلة 1: الحظائر والتهوية وتقسيم القطيع', 'Phase 1: Sheds, Shading & Group Pens', [
        'تخصيص 1.5–2 م² للنعجة و0.8–1 م² للحمل مع أرضية جافة غير موحلة.',
        'فصل الفحول عن النعاج والحملان المفطومة، وإنشاء حظيرة ولادة هادئة ومعزولة.',
        'توفير ماء نظيف متجدد (4–8 لتر/يوم للنعجة المرضعة) وخلطة معدنية سائبة خالية من النحاس المضاف في معلف جاف ومظلل.',
      ], [
        'Allocate 1.5–2 m²/ewe and 0.8–1 m²/lamb on dry well-drained bedding.',
        'Separate rams, ewes, and weaned lambs; build clean lambing cubicles.',
        'Supply fresh water (4–8 L/ewe/day) and copper-free loose mineral mix in a covered feeder.',
      ]),
      p('sh-2', 'المرحلة 2: التغذية التناسلية والتدرج العلفي', 'Phase 2: Flushing & Safe Ration Transition', [
        'تطبيق التدفيع الغذائي قبل موسم التزاوج بـ 3 أسابيع لتحسين نسبة التوائم.',
        'الانتقال التدريجي للعلف المركز خلال 10–14 يوماً لتأقلم بكتيريا الكرش.',
        'تقديم تبن أو دريس عالي الألياف مع كل وجبة حبوب لتفادي الحماض الكرشي.',
      ], [
        'Run 21-day flushing diet pre-mating to lift lambing percentage.',
        'Transition concentrates slowly over 10–14 days for rumen adaptation.',
        'Pair grain meals with coarse hay/straw to stabilize rumen pH.',
      ]),
      p('sh-3', 'المرحلة 3: التحصين ومكافحة الطفيليات والجز', 'Phase 3: Vaccination, Drenching & Shearing', [
        'تطعيم التسمم المعوي (Enterotoxemia) وجدولة علاج الطفيليات الداخلية والخارجية.',
        'فحص الأغنام قبل الولادة وتقديم اللبأ للحمل خلال أول ساعتين من الولادة.',
        'جز الصوف في الطقس الدافئ وتوجيهه للغسل والتثمين (غزل الصوف).',
      ], [
        'Vaccinate against enterotoxemia and run seasonal parasite drenching.',
        'Ensure newborn lambs receive colostrum within 2 hours of birth.',
        'Shear in warm dry weather and route raw fleece for scouring/valorization.',
      ]),
      p('sh-4', 'المرحلة 4: تسويق الحملان وتثمين المخلفات', 'Phase 4: Lamb Marketing & Byproducts', [
        'تسويق الخراف عند عمر 5–7 أشهر (35–48 كجم) قبل ارتفاع تكلفة الحفظ.',
        'حساب تكلفة التغذية اليومية ومعدل النمو الأسبوعي لكل مجموعة.',
        'تحويل السماد الطبيعي (الغنم/المراح) إلى كمبوست حراري ممتاز.',
      ], [
        'Market lambs at 5–7 months (35–48 kg) at peak feed efficiency.',
        'Monitor feed cost per kg gain across finishing cohorts.',
        'Compost sheep manure thermophilically for high-value crop use.',
      ]),
    ],
    diagnostics: [
      d('نفوق مفاجئ لأكبر الحملان صحةً بعد زيادة الشعير', 'Sudden death of healthiest fast-growing lambs after grain increase', 'التسمم المعوي (Clostridium perfringens) أو حماض كرشي حاد.', 'Enterotoxemia (pulpy kidney) or acute ruminal acidosis.', 'التحصين المسبق إلزامياً، خفض المركزات فوراً، وإضافة بيكربونات الصوديوم (1%) والدريس.', 'Vaccinate proactively, cut grain immediately, add 1% NaHCO₃ buffer and coarse hay.'),
      d('فقدان وزن وشحوب جفن العين وإسهال مع رغبة ضعيفة بالأكل', 'Weight loss, pale inner eyelids (FAMACHA), and scours', 'طفيليات معوية (Haemonchus) أو ديدان كبدية منتشرة بالمراعي الرطبة.', 'Internal barber-pole worms or liver flukes from damp pastures.', 'فحص عينات الروث، إعطاء مضاد طفيليات مناسب للوزن، وتدوير المراعي.', 'Run fecal egg count, drench accurately by body weight, and rotate pastures.'),
      d('عرج في أكثر من رأس مع رائحة كريهة بين الأظلاف', 'Multi-animal lameness with foul interdigital odor', 'تعفن الأظلاف البكتيري (Footrot) بسبب الأرضيات المبللة والروث.', 'Bacterial footrot driven by muddy, manure-soaked flooring.', 'تقليم الأظلاف المصابة، حمام كبريتات الزنك (أو النحاس مع منع شرب الأغنام للمحلول تماماً)، وتجفيف الفرشة فوراً.', 'Trim hooves, pass through zinc sulfate footbath (never let sheep drink copper bath), and dry pens.'),
      d('اصفرار العينين واللثة، بول بني داكن كالقهوة ونفوق مفاجئ بعد إجهاد', 'Jaundice (yellow eyes), chocolate-dark urine & sudden death after stress', 'تسمم مزمن بالنحاس تحوّل لأزمة انحلال دم (بسبب أملاح أبقار/ماعز أو علف غني بالنحاس).', 'Copper toxicity hemolytic crisis (from cattle/goat minerals or high-Cu feeds).', 'أوقف كل الخلطات المشتبه فيها فوراً، واستدعِ الطبيب البيطري لعلاج طارئ بموليبدات الأمونيوم وكبريتات الصوديوم.', 'Stop suspect feed/mineral immediately; call vet for emergency ammonium molybdate/sulfate therapy.'),
      d('تيبس الأرجل الخلفية وتقوس الظهر وعجز الحملان عن الوقوف', 'Stiff hind legs, arched back & lambs unable to stand', 'مرض العضلة البيضاء نتيجة نقص السيلينيوم وفيتامين E.', 'White Muscle Disease from Selenium / Vitamin E deficiency.', 'تدخل بيطري بالحقن (سيلينيوم + فيتامين E) وتوفير خلطة معدنية سائبة متوازنة للنعاج قبل الولادة.', 'Vet-dosed Se/Vit-E injection and balanced copper-free loose mineral for pregnant ewes.'),
      d('أكل الصوف والتراب وهزال وضعف الشهية وتقشر الجلد حول الفم', 'Wool/dirt chewing (pica), poor appetite & scaly muzzle/cracked hooves', 'نقص معادن نادرة (كوبالت، فوسفور، ملح أو زنك) وغالباً لاعتماد القطيع على قالب لحس صلب وحده.', 'Trace mineral deficit (Co, P, salt, Zn), often from relying solely on hard lick blocks (<5 g/d).', 'استبدل القالب الصلب بخلطة معدنية سائبة مخصصة للأغنام (10–25 جم/رأس/يوم) داخل معلف مغطى.', 'Switch from hard block to sheep-specific loose mineral mix (10–25 g/head/day) in covered feeder.'),
    ],
    economics: {
      cycleAr: '5 – 7 أشهر لتسمين الحملان (ومواسم ولادة 1–1.5/سنة)',
      cycleEn: '5–7 months lamb finishing (1–1.5 lambings/year)',
      mainCostDriverAr: 'الأعلاف (60–70% من التكلفة الإجمالية)',
      mainCostDriverEn: 'Feed and forage (60%–70% of total cost)',
      yieldTargetAr: '1.2 – 1.5 حمل مفطوم/نعجة سنوياً ونمو 250–350 جم/يوم',
      yieldTargetEn: '1.2–1.5 lambs weaned/ewe/year; 250–350 g/day gain',
      marginTipAr: 'استهداف مواسم الطلب المرتفع (عيد الأضحى ورمضان) يرفع صافي الربح +35%.',
      marginTipEn: 'Timing finishing to seasonal peak markets boosts net margin +35%.',
    },
    references: ['NRC (2007) Nutrient Requirements of Small Ruminants', 'ITELV — دليل تربية الأغنام وتثمين السلالات المحلية (أولاد جلال/الحمرا/الدمان)', 'FAO Small Ruminant Production Manuals'],
  },

  dairy_cow: {
    benchmarks: [
      b('dc-ndf', 'الألياف المتعادلة (NDF) وطول التقطيع', 'Forage NDF & Effective Fiber', '28% – 34% DM', '< 25% (حماض وعرج)', '% DM', 'طول تقطيع 2–4 سم يحفز الاجترار ويرفع نسبة دهن الحليب.', '2–4 cm chop length sustains rumination and milk fat %.'),
      b('dc-dmi', 'المأكول اليومي من المادة الجافة (DMI)', 'Dry Matter Intake (DMI)', '3.2% – 4.0% من الوزن الحي', '< 2.6% بعد الولادة', '% وزن حي', 'كل 1 كجم مادة جافة متوازنة ينتج قرابة 1.4–1.6 لتر حليب.', 'Target 20–24 kg DMI for high-yielding 650 kg dairy cows.'),
      b('dc-scc', 'عدد الخلايا الجسدية (SCC)', 'Milk Somatic Cell Count (SCC)', '< 200,000', '> 400,000', 'cells/mL', 'اختبار كاليفورنيا الأسبوعي يكشف التهاب الضرع المبكر.', 'Weekly CMT screening safeguards milk yield and cheese quality.'),
    ],
    checklist: [
      p('dc-1', 'المرحلة 1: هندسة الحظيرة، الراحة والتبريد', 'Phase 1: Comfort Stalls, Heat Abatement & Water', [
        'توفير مرابط/أسرة مريحة جافة (1 سرير لكل بقرة) وظل وتبريد مائي+مراوح صيفاً.',
        'أحواض شرب واسعة (4–5 لتر ماء لكل 1 لتر حليب منتج؛ 80–130 لتر/يوم).',
        'تصميم صالة الحلب الآلي بسهولة غسيل وانحدار أرضية يمنع الانزلاق.',
      ], [
        'Provide dry cushioned free-stalls (1 per cow) plus shade/fans/soakers.',
        'Ensure clean water access (4–5 L per L milk; 80–130 L/cow/day).',
        'Grade milking parlor floors for slip-free drainage and sanitation.',
      ]),
      p('dc-2', 'المرحلة 2: صياغة عليقة TMR والانتقال الغذائي', 'Phase 2: TMR Ration & Dry-Cow Transition', [
        'تقسيم القطيع حسب الإدرار (مرتفع، متوسط، متأخر، وجاف).',
        'موازنة البروتين (16–18% للعشار/المدرة) والطاقة والألياف الفعالة NDF (≥28%).',
        'إدارة فترة الجفاف (60 يوماً) وتغذية ما قبل الولادة لمنع حمى الحليب.',
      ], [
        'Group cows by lactation stage (high, mid, late, and dry).',
        'Balance CP (16–18%), net energy, and forage NDF (≥28% DM).',
        'Manage 60-day dry period with low-K close-up diet to stop milk fever.',
      ]),
      p('dc-3', 'المرحلة 3: روتين الحلب الصحي (DIP) والتبريد', 'Phase 3: Hygienic Milking & Rapid Cooling', [
        'تطهير الحلمات قبل الحلب وبعده (Pre/Post-Dip) مع فحص أولى للالتهاب.',
        'فحص ضغط الفراغ ونبضات الحلبة شهرياً لتجنب تلف نسيج الضرع.',
        'تبريد الحليب إلى ≤ 4°م خلال ساعتين داخل خزان Inox معزول.',
      ], [
        'Apply pre- and post-milking teat dipping and strip-cup checks.',
        'Verify vacuum level and pulsation ratio monthly to prevent teat edema.',
        'Cool bulk milk to ≤ 4°C within 2 hours in insulated SS tank.',
      ]),
      p('dc-4', 'المرحلة 4: التلقيح الاصطناعي وإدارة العجول والعائد', 'Phase 4: Reproduction KPIs & Milk Margin', [
        'استهداف فترة بين ولادتين 12.5–13.5 شهراً وأيام إدرار 305 أيام.',
        'ضمان تغذية العجل باللبأ (4 لتر خلال 6 ساعات) للحصانة.',
        'مقارنة الدخل الصافي فوق تكلفة العلف (IOFC) أسبوعياً لكل بقرة.',
      ], [
        'Target 12.5–13.5 month calving interval and 305-day lactation.',
        'Feed 4 L high-IgG colostrum within 6h to newborn calves.',
        'Track Income Over Feed Cost (IOFC) weekly per lactating cow.',
      ]),
    ],
    diagnostics: [
      d('تكتل أو تخثر في الحليب مع تورم وسخونة ربع الضرع', 'Clots/flakes in milk with hot swollen quarter', 'التهاب ضرع سريري (Staph/Strep/E. coli) بسبب تلوث أو خلل آلة الحلب.', 'Clinical mastitis caused by environmental pathogens or faulty liner vacuum.', 'حلب الربع المصاب أخيراً وعزل الحليب، اختبار حساسية بكتيرية، وعلاج بيطري فوري.', 'Milk affected quarter last, discard milk, culture pathogen, and treat per vet.'),
      d('انخفاض دهن الحليب (< 3.2%) مع روث سائل وعرج متزايد', 'Milk fat depression (< 3.2%), loose manure, and lameness', 'حماض كرشي تحت سريري (SARA) من فرط الحبوب أو طحن التبن ناعماً.', 'Sub-acute ruminal acidosis (SARA) from excess starch or short-chopped fiber.', 'رفع نسبة الألياف الخشنة (2–4 سم)، تقليل المركزات بالوجبة الواحدة، وإضافة بيكربونات.', 'Boost effective long fiber (2–4 cm), split starch meals, add sodium bicarbonate.'),
      d('سقوط البقرة وعدم قدرتها على الوقوف خلال 48 ساعة بعد الولادة', 'Cow down/unable to stand within 48h post-calving', 'حمى الحليب (نقص كالسيوم حاد) بسبب زيادة بوتاسيوم/كالسيوم عليقة الجفاف.', 'Milk fever (acute hypocalcemia) triggered by high-DCAD dry diet.', 'تدخل بيطري فوري بكالسيوم وريدي بطيء وضبط عليقة ما قبل الولادة مستقبلاً.', 'Immediate slow IV calcium by vet; balance anionic salts pre-calving next cycle.'),
    ],
    economics: {
      cycleAr: 'دورة إدرار 305 أيام + 60 يوماً جفاف (ولادة سنوياً)',
      cycleEn: '305-day lactation + 60-day dry period',
      mainCostDriverAr: 'العلف يمثل 60–70% من كلفة إنتاج لتر الحليب',
      mainCostDriverEn: 'Feed drives 60%–70% of milk production cost',
      yieldTargetAr: '22 – 35 لتراً/يوم (للسلالات المحسنة) بنسبة دهن ≥ 3.6%',
      yieldTargetEn: '22–35 L/day (improved genetics) with ≥ 3.6% butterfat',
      marginTipAr: 'تحويل جزء من الحليب إلى جبن أو زبدة/سمن بلدي يرفع هامش الربح +60% إلى +120%.',
      marginTipEn: 'On-farm processing into cheese or butter lifts net margin +60%–120%.',
    },
    references: ['NASEM / NRC (2021) Nutrient Requirements of Dairy Cattle', 'ITELV — المرجع الوطني لأبقار الحليب والتلقيح الاصطناعي', 'FAO Dairy Herd Management & Mastitis Control Manual'],
  },

  beef_cow: {
    benchmarks: [
      b('bf-adg', 'معدل النمو اليومي في التسمين (ADG)', 'Feedlot Average Daily Gain', '1.1 – 1.6', '< 0.8', 'كجم/يوم', 'يحقق أفضل كفاءة تحويل عند وزن 450–600 كجم حسب السلالة.', 'Optimal conversion up to 450–600 kg depending on breed frame.'),
      b('bf-fcr', 'معامل التحويل الغذائي (FCR)', 'Beef Feed Conversion (DM basis)', '5.5 – 7.0', '> 8.2', 'كجم DM/كجم نمو', 'استعمال السيلاج والحبوب المجرشة يخفض كلفة الكيلو.', 'Maize silage + cracked grain cuts feed cost per kg gain.'),
      b('bf-ndf', 'الألياف الدنيا لحماية الكرش', 'Minimum Effective Roughage', '18% – 25% DM', '< 14% (حماض وخراجات كبد)', '% DM', 'تجنب الإفراط المفاجئ في الشعير أو الذرة المطحونة ناعماً.', 'Avoid excessive finely ground starch to prevent liver abscesses.'),
    ],
    checklist: [
      p('bf-1', 'المرحلة 1: الاستقبال والحجر الصحي والفرز', 'Phase 1: Arrival Quarantine & Weight Sorting', [
        'حجر العجول الجديدة 21 يوماً مع تطعيم وتجريع للطفيليات الداخلية والخارجية.',
        'فرز العجول حسب الوزن والسلالة (4–6 م²/رأس في حظيرة جافة مظللة).',
        'توفير ماء بارد نظيف وأملاح ومعادن عالية الذوبان.',
      ], [
        'Quarantine incoming calves 21 days with vaccines and deworming.',
        'Sort into uniform weight pens (4–6 m²/head shaded dry floor).',
        'Ensure clean cool water and trace mineral access.',
      ]),
      p('bf-2', 'المرحلة 2: التدرج العلفي وبناء العليقة', 'Phase 2: Step-Up Ration & Protein/Energy Mix', [
        'رفع نسبة المركزات تدريجياً على مدى 14–21 يوماً للوصول لعليقة التسمين.',
        'ضبط البروتين الخام 14–15% للأصغر سناً و12–13% للنهاية.',
        'تضمين بيكربونات الصوديوم (0.8–1%) لتثبيت حموضة الكرش.',
      ], [
        'Step up concentrates over 14–21 days to safe finishing density.',
        'Target 14–15% CP for growers, tapering to 12–13% CP for finishers.',
        'Add 0.8–1% sodium bicarbonate buffer to stabilize rumen pH.',
      ]),
      p('bf-3', 'المرحلة 3: المراقبة اليومية وصحة الأظلاف', 'Phase 3: Daily Bunk Reading & Hoof Care', [
        'مراقبة بقايا العلف صباحاً (تعديل الوجبة بقاعدة أقل من 5% بقايا).',
        'الوزن كل 30 يوماً لمراقبة ADG واكتشاف الأفراد ضعيفة التحويل.',
        'إبقاء الفرشة جافة لمنع تعفن الأظلاف والأمراض التنفسية.',
      ], [
        'Score bunks daily (target < 5% clean-up refusal) for steady intake.',
        'Weigh monthly to verify ADG and cull non-performing animals.',
        'Keep bedding dry to reduce footrot and bovine respiratory disease.',
      ]),
      p('bf-4', 'المرحلة 4: البيع عند وزن الذروة وتثمين السماد', 'Phase 4: Optimal Finish Sale & Manure Loop', [
        'تحديد وزن البيع الاقتصادي قبل أن يرتفع تكوين الدهن المكلف.',
        'مراعاة فترات السحب الدوائي وتوثيق كلفة الكيلو المنتج.',
        'تحويل الروث الوفير إلى كمبوست حراري أو غاز حيوي.',
      ], [
        'Sell at optimal finish weight before costly fat deposition spikes FCR.',
        'Confirm drug withdrawal periods and reconcile cost per kg live gain.',
        'Route abundant manure to thermophilic compost or biogas digester.',
      ]),
    ],
    diagnostics: [
      d('نفاخ حاد في الخاصرة اليسرى وضيق تنفس', 'Severe left-flank distension and respiratory distress', 'انسداد مريء أو نفاخ رغوي/غازي من تخمر سريع للحبوب أو البقوليات الغضة.', 'Frothy or free-gas bloat from rapid grain/fresh legume fermentation.', 'توقيف العلف فوراً، إعطاء مضاد نفاخ فموي، أو تدخل بيطري لتفريغ الغاز.', 'Withdraw feed immediately, administer anti-bloat drench, call vet if acute.'),
      d('إسهال رمادي مع رائحة حامضية وتوقف الاجترار', 'Sour grey diarrhea, off-feed, and halted rumination', 'حماض كرشي حاد من رفع سريع للحبوب أو خلو الخلطة من الألياف الخشنة.', 'Acute ruminal acidosis from abrupt grain overload or fine grinding.', 'تقديم قش/دريس جاف فوراً، سحب الحبوب 48 ساعة، وإعطاء بيكربونات صوديوم/علاج بيطري.', 'Offer long hay immediately, pull grain 48h, drench buffer/consult vet.'),
      d('سيلان أنفي وسعال وحرارة > 40°م بعد النقل', 'Nasal discharge, fever > 40°C, and cough post-transport', 'مرض الجهاز التنفسي البقري (BRD / حمى النقل).', 'Bovine Respiratory Disease (shipping fever) triggered by stress.', 'عزل العجل في حظيرة جافة دافئة، قياس الحرارة، وعلاج بيطري فوري.', 'Isolate in dry pen, log rectal temp, initiate veterinary antibiotic therapy.'),
    ],
    economics: {
      cycleAr: '5 – 9 أشهر حسب الوزن الابتدائي والسلالة',
      cycleEn: '5–9 months depending on start weight and breed',
      mainCostDriverAr: 'سعر شراء العجل (45–55%) والعلف (35–45%)',
      mainCostDriverEn: 'Feeder calf purchase (45–55%) and feed (35–45%)',
      yieldTargetAr: 'تصافي الذبيحة 55% – 62% ونمو ≥ 1.2 كجم/يوم',
      yieldTargetEn: 'Dressing percentage 55%–62% with ≥ 1.2 kg/day gain',
      marginTipAr: 'استخدام مخلفات التصنيع المحلي (كسبة، نخالة، تفل بنجر) يخفض الكلفة 15–20%.',
      marginTipEn: 'Local agro-byproducts (presscake, bran, beet pulp) trim feed cost 15%–20%.',
    },
    references: ['NASEM (2016) Nutrient Requirements of Beef Cattle', 'ITELV — التسمين المكثف للعجول في الجزائر', 'FAO Beef Cattle Feedlot Management Guide'],
  },

  camel: {
    benchmarks: [
      b('cm-water', 'تحمل العطش واحتياج الماء في الحر', 'Water Requirement & Dehydration Tolerance', '25 – 60 لتر/يوم (أو كل 3–5 أيام)', 'حرمان طويل للمُدرّات', 'لتر/يوم', 'النوق الحلوب تحتاج سقياً منتظماً يومياً لثبات الإدرار.', 'Lactating she-camels require daily clean water to sustain milk output.'),
      b('cm-milk', 'إنتاج الحليب وتركيز الدهن', 'Daily Milk Yield & Composition', '4 – 12 لتر/يوم | دهن 3.5–4.5%', '< 2.5 لتر في الإدرار', 'لتر/يوم', 'حليب الإبل غني بفيتامين C ومضادات البكتيريا الطبيعية.', 'Camel milk is rich in vitamin C and natural antimicrobials.'),
      b('cm-cp', 'البروتين والألياف في عليقة الإبل', 'Dietary CP & Roughage Ratio', '10% – 13% CP | ألياف ≥ 35%', 'زيادة الحبوب السريعة', '% DM', 'تتكيف الإبل مع النباتات الشوكية والملحية الجافة بكفاءة عالية.', 'Superior utilization of thorny, halophytic, and fibrous arid browse.'),
    ],
    checklist: [
      p('cm-1', 'المرحلة 1: المراح الواسع، الظل والأملاح', 'Phase 1: Spacious Yard, Shade & Salt Blocks', [
        'تخصيص مساحة 10–15 م²/رأس في سياج جاف محمي من الرياح الرملية مع ظل كافٍ.',
        'توفير قوالب أملاح معدنية غنية بالنحاس والسيلينيوم واليود.',
        'فحص خلو المساحة من الحصى الحاد أو الأسلاك والنايلون (تلتهم الإبل الأجسام الغريبة).',
      ], [
        'Provide 10–15 m²/head dry sand yard with windbreak and shade.',
        'Supply trace mineral licks (copper, selenium, iodine, sodium).',
        'Clear yards of wire, nails, and plastic bags (high pica risk).',
      ]),
      p('cm-2', 'المرحلة 2: التغذية الصحراوية المتوازنة', 'Phase 2: Arid Forage & Concentrate Balance', [
        'تقديم خليط من الألياف الجافة (تبن شعير، سعف معالج، أرطى، دريس).',
        'تكميل النوق الحلوب والحوار بمركزات معتدلة (1.5–3 كجم/يوم مقسمة).',
        'سقي يومي منتظم للوقاية من تراجع إنتاج الحليب أو الحصوات البولية.',
      ], [
        'Base ration on coarse desert browse, hay, and barley straw.',
        'Supplement lactating dams with 1.5–3 kg/day balanced concentrate.',
        'Offer clean water daily to maintain lactation and urinary health.',
      ]),
      p('cm-3', 'المرحلة 3: الوقاية من الجرب والتريبانوسوما والجدري', 'Phase 3: Parasite, Trypanosoma & Pox Control', [
        'برنامج رصد ومكافحة الجرب (Sarcoptes) والقراد في المواسم الانتقالية.',
        'فحص ومكافحة ذباب الإبل (Tabanids) الناقل لطفيل السُّرى (Trypanosoma evansi).',
        'الالتزام بنظافة الحلب وتبريد الحليب فوراً لأن حليب الإبل حساس للحفظ.',
      ], [
        'Monitor and treat sarcoptic mange and ticks seasonally.',
        'Control biting flies transmitting Trypanosoma evansi (Surra).',
        'Practice strict udder hygiene and chill camel milk rapidly to ≤ 4°C.',
      ]),
      p('cm-4', 'المرحلة 4: تسويق الحليب واللحم والوبر', 'Phase 4: Camel Milk, Meat & Hair Valorization', [
        'التسويق المباشر لحليب الإبل الطازج أو المبستر بالبسترة اللطيفة.',
        'تسمين الحواشي (القعدان) حتى عمر 12–18 شهراً للحصول على أفضل لحم طري.',
        'جمع الوبر وتصنيفه للأنسجة التقليدية الفاخرة.',
      ], [
        'Market fresh or gently pasteurized camel milk in cold chain.',
        'Finish young males to 12–18 months for tender prime camel meat.',
        'Collect and grade fine camel down/hair for high-value textiles.',
      ]),
    ],
    diagnostics: [
      d('حكة شديدة وتساقط الوبر مع قشور سميكة بالرقبة والفخذ', 'Intense itching, hair loss, and crusty skin folds', 'جرب الإبل الطفيلي (Sarcoptes scabiei var. cameli).', 'Camel sarcoptic mange spreading rapidly by contact.', 'عزل المصاب، إعطاء الإيفرمكتين بيطرياً بجرعتين (فاصل 14 يوماً)، وتطهير المراح.', 'Isolate, administer two ivermectin doses 14 days apart per vet, disinfect yard.'),
      d('هزال تدريجي وفقر دم وحمى متقطعة واستسقاء بالبطن', 'Progressive wasting, anemia, recurrent fever, edema', 'داء السُّرى الطفيلي (Trypanosoma evansi) المنقول بالذباب.', 'Surra (Trypanosoma evansi) spread by biting tabanid flies.', 'فحص مسحة دم بيطرية وعلاج موجه بمضاد تريبانوسوما مع مكافحة الذباب.', 'Blood-smear confirmation and targeted trypanocide per veterinarian.'),
      d('تراكم الغازات أو التواء وعجز عن الوقوف مع لعق مستمر', 'Abdominal pain, loss of appetite, constipation or pica', 'ابتلاع أكياس بلاستيك/أجسام غريبة أو حماض بسبب حبوب مفاجئة.', 'Foreign-body ingestion (plastic) or sudden grain overload.', 'تنظيف المراح، توفير المعادن والأملاح، وفحص بيطري عاجل.', 'Clear plastics/wire, correct mineral deficiency, call veterinarian urgently.'),
    ],
    economics: {
      cycleAr: 'فترة حمل 13 شهراً | حلب 12–18 شهراً | تسمين قعدان 12–18 شهراً',
      cycleEn: '13-mo gestation | 12–18 mo lactation | 12–18 mo meat finish',
      mainCostDriverAr: 'الأعلاف والمكملات الصحراوية والنقل والماء (50–60%)',
      mainCostDriverEn: 'Dryland forage, supplements, and water haulage (50%–60%)',
      yieldTargetAr: 'سعر لتر حليب الإبل أعلى بـ 2.5–4× من حليب البقر في الأسواق العربية',
      yieldTargetEn: 'Camel milk commands 2.5×–4× cow-milk price in regional markets',
      marginTipAr: 'تطوير منتجات القيمة المضافة (حليب مبستر، شوكولاتة/صابون حليب الإبل) يضاعف الربح.',
      marginTipEn: 'Pasteurized bottled milk, soaps, or dairy goods sharply expand margins.',
    },
    references: ['FAO Camel Milk: Production, Quality & Value Chain Manual', 'ITDAS — تربية الإبل في المناطق الصحراوية والسهوبية (الجزائر)', 'ISOCARD International Camel Research Bulletins'],
  },

  dairy_goat: {
    benchmarks: [
      b('dg-milk', 'الإنتاج اليومي للسلالات الحلوب', 'Daily Dairy Goat Yield', '2.5 – 4.5 (ألبين/سانين)', '< 1.2 في الذروة', 'لتر/يوم', 'حليب الماعز سهل الهضم ومثالي لإنتاج الأجبان الفاخرة.', 'Superior digestibility and prime yield for artisan cheese making.'),
      b('dg-ndf', 'الألياف المتعادلة (NDF) ومعدل التغذية', 'Ration NDF & Intake', '28% – 36% DM | 3.5–4.5% DMI', '< 25% NDF', '% DM', 'الماعز ينتقي الأوراق ويهمل العيدان؛ قدم أليافاً عالية الاستساغة.', 'Goats are selective browsers; prioritize leafy palatable forage.'),
      b('dg-scc', 'الخلايا الجسدية الطبيعية في الماعز', 'Normal Goat Milk SCC', '< 750,000', '> 1,200,000', 'cells/mL', 'الحد الطبيعي في الماعز أعلى فسيولوجياً منه في الأبقار.', 'Goats physiologically exhibit higher SCC baselines than dairy cows.'),
    ],
    checklist: [
      p('dg-1', 'المرحلة 1: الحظيرة الجافة والمرتفعة والأسوار', 'Phase 1: Dry Draft-Free Barn & Goat-Proof Fencing', [
        'رفع الأرضية أو فرش قش جاف سميك (الماعز يكره الرطوبة والوحل بشدة).',
        'تصميم معالف تمنع دخول الأقدام وهدر العلف (Headlocks).',
        'تخصيص 1.8–2.2 م² للرأس مع سياج محكم بارتفاع ≥ 1.4 متر.',
      ], [
        'Ensure bone-dry flooring or deep clean bedding (goats detest mud/damp).',
        'Build keyhole feeders to eliminate trampling and feed wastage.',
        'Allocate 1.8–2.2 m²/head inside ≥ 1.4 m secure fencing.',
      ]),
      p('dg-2', 'المرحلة 2: التغذية عالية الكثافة والماء الدافئ', 'Phase 2: Palatable Forage & Clean Water', [
        'تقديم دريس بقولي نظيف (برسيم/فصة) مع علف مركز متدرج حسب الإدرار.',
        'إبقاء نسبة Ca:P قريبة من 2:1 لمنع الحصوات البولية لدى التيوس والذكور.',
        'توفير ماء نقي غير بارد جداً (> 10°م شتاءً) لدعم استهلاك المادة الجافة.',
      ], [
        'Supply leafy legume hay paired with yield-scaled concentrate.',
        'Maintain Ca:P ratio ≥ 2:1 to prevent urinary calculi in bucks.',
        'Offer clean water > 10°C in winter to keep DMI high.',
      ]),
      p('dg-3', 'المرحلة 3: الحلب الصحي ومراقبة CAE والضرع', 'Phase 3: Sanitary Milking & Disease Screening', [
        'تطهير الحلمات قبل وبعد الحلب وتبريد الحليب فوراً لـ ≤ 4°م.',
        'فحص القطيع ضد التهاب المفاصل والدماغ الفيروسي (CAE) والسل الكاذب (CL).',
        'تقليم الأظلاف كل 6–8 أسابيع ومراقبة الطفيليات الداخلية دورياً.',
      ], [
        'Pre/post-dip teats at milking and chill milk promptly to ≤ 4°C.',
        'Screen herd regularly for CAE virus and caseous lymphadenitis (CL).',
        'Trim hooves every 6–8 weeks and manage GI parasites strategically.',
      ]),
      p('dg-4', 'المرحلة 4: تحويل الحليب إلى جبن وبيع الجداء', 'Phase 4: Cheese Value-Add & Kid Sales', [
        'تحويل فائض الحليب لأجبان الماعز الطازجة أو المعتقة (مردود 1 كجم جبن/5–7 لتر).',
        'رعاية الجداء باللبأ وفطامها على 60–90 يوماً بأوزان جيدة.',
        'حساب صافي الربح لكل عنزة سنوياً مع دمج إيرادات الأجبان والسماد.',
      ], [
        'Process surplus into artisan chèvre (1 kg cheese per 5–7 L milk).',
        'Feed kids colostrum promptly and wean strong at 60–90 days.',
        'Audit annual net margin per doe across milk, cheese, and kids.',
      ]),
    ],
    diagnostics: [
      d('تضخم وتصلب العقد اللمفاوية قرب الرقبة والفك مع صديد', 'Swollen abscessed lymph nodes near jaw/neck', 'مرض السل الكاذب (CLA - Corynebacterium pseudotuberculosis).', 'Caseous lymphadenitis (CL) contagious via burst abscess pus.', 'عزل المصاب قبل انفجار الخراج، فتحه وتعقيمه باليود في مكان منفصل، وحرق النفايات.', 'Isolate before rupture, drain/flush with iodine cleanly, and incinerate swabs.'),
      d('عرج ومفاصل ركبة متضخمة وضعف الإدرار في الكبار', 'Swollen knee joints, stiffness, and falling milk yield', 'التهاب المفاصل والدماغ الفيروسي (CAE) أو تعفن أظلاف.', 'Caprine Arthritis Encephalitis (CAE) or severe footrot.', 'فحص مخبري (ELISA) وعزل الجداء عن الأمهات المصابة وتغذيتها بلبأ مبستر.', 'Confirm via ELISA test; separate kids and rear on heat-treated colostrum.'),
      d('تعثر التبول لدى الذكور وصرير أسنان وألم بطني', 'Straining to urinate, teeth grinding, belly pain in bucks', 'حصوات بولية بسبب ارتفاع الفوسفور عن الكالسيوم أو قلة شرب الماء.', 'Urinary calculi from inverted Ca:P ratio or low water intake.', 'استدعاء بيطري فوراً، خفض الحبوب وإضافة كلوريد الأمونيوم للذكور وتعديل Ca:P لـ 2:1.', 'Urgent vet intervention; cut grain, ensure water, and balance Ca:P to 2:1.'),
    ],
    economics: {
      cycleAr: 'إدرار 270–300 يوم في السنة (تلد 1.5–2 جدي سنوياً)',
      cycleEn: '270–300 day lactation (1.5–2 kids/year)',
      mainCostDriverAr: 'الأعلاف الخضراء والدريس والمركزات (60–68%)',
      mainCostDriverEn: 'Quality hay and lactation concentrate (60%–68%)',
      yieldTargetAr: '550 – 950 لتر حليب/رأس/سنة (السلالات المحسنة)',
      yieldTargetEn: '550–950 L/doe/year (improved dairy breeds)',
      marginTipAr: 'تصنيع أجبان الماعز الفاخرة يرفع العائد الصافي 2.5× مقارنة ببيع الحليب خاماً.',
      marginTipEn: 'Artisan goat cheese boosts net revenue 2.5× over selling fluid milk.',
    },
    references: ['NRC (2007) Nutrient Requirements of Small Ruminants', 'FAO Dairy Goat Production & Cheese Manuals', 'ITELV Small Ruminant Standards'],
  },

  rabbit: {
    benchmarks: [
      b('rb-fcr', 'معامل التحويل الغذائي للحوم الأرانب', 'Rabbit Grow-Out FCR', '2.8 – 3.5', '> 4.2', 'كجم علف/كجم نمو', 'أرانب التسمين تُسوق بعمر 70–85 يوماً ووزن 2.0–2.4 كجم.', 'Market fryers at 70–85 days weighing 2.0–2.4 kg.'),
      b('rb-fiber', 'الألياف الخام (CF) للوقاية من الإسهال', 'Dietary Crude Fiber (CF)', '14% – 18%', '< 12% (انتفاخ/إسهال)', '% DM', 'الأرنب مخمر أعوري (Cecotrophy) وليس مجتراً؛ نقص الألياف قاتل.', 'Hindgut fermenter (cecotrophy); low fiber disrupts gut motility fatally.'),
      b('rb-temp', 'الحرارة المثلى للأرانب', 'Optimal Rabbitry Temperature', '16 – 22°م', '> 29°م (إجهاد/عقم)', '°C', 'الأرانب لا تتعرق وتفقد خصوبتها فوق 28°م.', 'Rabbits cannot sweat; heat > 28°C causes male sterility and death.'),
    ],
    checklist: [
      p('rb-1', 'المرحلة 1: البطاريات، التهوية ومنع الإجهاد الحراري', 'Phase 1: Wire Cages, Ventilation & Cooling', [
        'استخدام أقفاص سلكية مجلفنة مرتفعة بأرضية مانعة لتقرحات العرقوب.',
        'تثبيت نظام تهوية هادئ يبقي الأمونيا < 10 ppm والحرارة بين 16 و22°م.',
        'تركيب حلمات شرب نظيفة ومصائد لمنع دخول الفئران والقطط.',
      ], [
        'Install galvanized raised wire cages with anti-sore-hock resting mats.',
        'Maintain draft-free airflow keeping NH₃ < 10 ppm and temp 16–22°C.',
        'Equip clean nipple drinkers and rodent-proof screens.',
      ]),
      p('rb-2', 'المرحلة 2: العلف المحبب عالي الألياف', 'Phase 2: High-Fiber Pelleted Diet', [
        'استخدام حبيبات مصنعة (3–4 مم) تحتوي على 15–17% ألياف و16% بروتين.',
        'منع تغيير تركيبة العلف فجأة (تدرج 7–10 أيام) لحماية الميكروبيوم الأعوري.',
        'عدم تقديم الخضر المبللة بالندى أو المخزنة الرطبة لصغار الفطام.',
      ], [
        'Feed 3–4 mm pellets with 15–17% crude fiber and 16% protein.',
        'Transition diets slowly over 7–10 days to protect cecal flora.',
        'Avoid wet, wilted, or moldy greens especially post-weaning.',
      ]),
      p('rb-3', 'المرحلة 3: التزاوج، بيوت الولادة والتحصين', 'Phase 3: Nest Boxes, Kindling & Vaccines', [
        'تركيب صندوق الولادة قبل الموعد بـ 3 أيام مع قش جاف نظيف.',
        'فحص الخلفة يومياً وتبني الزائدة (> 8–9 خِرْنِق) لأم أخرى متزامنة.',
        'التحصين ضد التسمم الدموي الفيروسي (RHD) والميكسوماتوزيس دورياً.',
      ], [
        'Insert sanitized nest box with clean shavings 3 days pre-kindling.',
        'Check nest daily and cross-foster excess kits beyond 8–9 per doe.',
        'Vaccinate against RHDV1/2 and Myxomatosis per local vet schedule.',
      ]),
      p('rb-4', 'المرحلة 4: الفطام والتسويق وتثمين الروث البارد', 'Phase 4: Weaning, Harvest & Cold Manure', [
        'الفطام بعمر 30–35 يوماً مع عزل الخلفة في أقفاص تسمين نظيفة ومطهرة.',
        'التسويق عند وزن 2.0–2.4 كجم قبل تباطؤ التحويل.',
        'تسويق زبل الأرانب (أفضل سماد عضوي بارد) لمشاتل النباتات أو دود الفيرمي.',
      ], [
        'Wean kits at 30–35 days into disinfected grow-out cages.',
        'Market fryers at 2.0–2.4 kg before feed conversion deteriorates.',
        'Sell dry rabbit manure (cold-safe) directly to nurseries or vermicompost.',
      ]),
    ],
    diagnostics: [
      d('انتفاخ البطن وإسهال مخاطي أو مائي ونفوق مفاجئ للفطيم', 'Bloated belly, mucoid/watery scours, sudden weaning death', 'داء الكوكسيديا المعوي أو خلل بكتيري بسبب نقص الألياف أو تلوث العلف.', 'Intestinal coccidiosis or enteropathy from low fiber / wet feed.', 'وقف الحبوب المركزة، تقديم دريس جاف عالي الألياف، مضاد كوكسيديا بيطري، وتنظيف الأقفاص.', 'Offer dry hay only, sanitize cages, and apply vet-prescribed anticoccidial.'),
      d('عطاس وإفرازات أنفية بيضاء سميكة على الأقدام الأمامية', 'Sneezing and thick white nasal discharge staining front paws', 'الباستوريلا التنفسية (الزكام المعدي) بسبب أمونيا وتهوية رديئة.', 'Snuffles (Pasteurella multocida) aggravated by NH₃/drafts.', 'عزل الأرانب المصابة فوراً، خفض الأمونيا، واستبدال الحاملات المزمنة.', 'Cull/isolate chronic carriers immediately and eliminate ammonia buildup.'),
      d('قشور سميكة داخل صيوان الأذن وهز مستمر للرأس', 'Thick crusty scabs inside ears and persistent head-shaking', 'تصمغ الأذن (عث الأذن Psoroptes cuniculi).', 'Ear canker caused by ear mites (Psoroptes cuniculi).', 'تنظيف الأذن بزيت معدني دافئ وعلاج بيطري بالإيفرمكتين مع تطهير القفص.', 'Soften crusts with mineral oil and treat mites with vet ivermectin.'),
    ],
    economics: {
      cycleAr: 'حمل 31 يوماً | تسويق 70–85 يوماً (6–8 ولادات/أم/سنة)',
      cycleEn: '31-day gestation | 70–85 day grow-out (6–8 litters/doe/yr)',
      mainCostDriverAr: 'العلف المحبب (60–70% من كلفة الإنتاج)',
      mainCostDriverEn: 'Pelleted high-fiber feed (60%–70% of OPEX)',
      yieldTargetAr: '35 – 50 أرنباً مسوقاً لكل أم سنوياً (لحم خفيف الدهون)',
      yieldTargetEn: '35–50 market rabbits per doe per year',
      marginTipAr: 'بيع الروث العضوي المباشر لمزارعي الزهور والفطر يضيف دخلاً ثانوياً مجزياً.',
      marginTipEn: 'Selling bagged rabbit manure to nurseries adds high-margin secondary income.',
    },
    references: ['FAO The Rabbit: Husbandry, Health and Production', 'Lebas / INRA Rabbit Nutrition Standards', 'ITELV Cuniculture Technical Guide'],
  },

  poultry_hatchery: {
    benchmarks: [
      b('ph-temp', 'حرارة الحاضنة والفقاسة الدقيقة', 'Setter & Hatcher Temperature', '37.7°م (أيام 1–18) ← 37.2°م (19–21)', '±0.8°م (تشوهات/نفوق)', '°C', 'انحراف 0.5°م ليوم كامل يهبط بالفقس بنسبة 20–25%.', 'Even ±0.5°C drift over 24h can slash hatchability 20%–25%.'),
      b('ph-rh', 'الرطوبة النسبية وفقدان وزن البيض', 'RH% & 18-Day Weight Loss', '52–55% ← 68–75% | فقد 11–13%', 'فقد < 9% أو > 15%', '% RH / %', 'وزن صواني البيض يوم 1 و18 هو أدق مقياس للرطوبة.', 'Weighing egg trays on day 0 & 18 is the gold standard for RH tuning.'),
      b('ph-hatch', 'نسبة الفقس من البيض المخصب', 'Hatch of Fertile (HOF)', '≥ 86% – 92%', '< 78%', '%', 'نسبة الإخصاب تحكمها الأمهات والذكور، والفقس تحكمه المفقسة.', 'Fertility reflects breeder flock; HOF reflects hatchery control.'),
    ],
    checklist: [
      p('ph-1', 'المرحلة 1: استلام وتخزين وتطهير بيض التفريخ', 'Phase 1: Egg Selection, Storage & Sanitization', [
        'انتقاء بيض نظيف سليم القشرة بوزن متجانس (55–68 جم للدجاج).',
        'تخزين البيض برأس مدبب لأسفل عند 15–18°م (رطوبة 75%) بحد أقصى 7 أيام.',
        'تدفئة البيض تدريجياً (Pre-warming 24°م لـ 6–8 ساعات) قبل إدخاله الحاضنة.',
      ], [
        'Select clean, uncracked hatching eggs (55–68 g for broiler/layer).',
        'Store point-down at 15–18°C, 75% RH for max 7 days.',
        'Pre-warm eggs at 24°C for 6–8h before setting to prevent condensation.',
      ]),
      p('ph-2', 'المرحلة 2: الحضانة (أيام 1–18) والتقليب والفحص الضوئي', 'Phase 2: Incubation, Turning & Candling', [
        'تثبيت الحرارة على 37.7°م والرطوبة 52–55% وتقليب 45° كل 1–2 ساعة.',
        'فحص ضوئي (Candling) يوم 7–10 لعزل البيض اللائح (الرائق) والنافق المبكر.',
        'التحقق من فتحات التهوية لتثبيت CO₂ تحت 0.3–0.4%.',
      ], [
        'Hold setter at 37.7°C, 52–55% RH, turning 45° every 1–2 hours.',
        'Candle at day 7–10 to remove clear infertiles and early dead.',
        'Vent fresh air steadily to keep CO₂ below 0.3–0.4%.',
      ]),
      p('ph-3', 'المرحلة 3: النقل للفقاسة (أيام 19–21) وظروف الخروج', 'Phase 3: Transfer to Hatcher & Pull Window', [
        'وقف التقليب يوم 18 ونقل البيض بهدوء لسلال الفقس المسطحة.',
        'خفض الحرارة إلى 37.2°م ورفع الرطوبة لـ 68–75% لترطيب الأغشية.',
        'إخراج الكتاكيت حين تجف 95% منها (النافذة المثالية دون جفاف زائد).',
      ], [
        'Stop turning on Day 18 and transfer gently into flat hatcher baskets.',
        'Lower temp to 37.2°C and raise RH to 68–75% for clean pipping.',
        'Pull chicks when 95% are dry and fluffy to avoid dehydration.',
      ]),
      p('ph-4', 'المرحلة 4: الفرز، التحصين، التطهير وتشريح البيض غير الفاقس', 'Phase 4: Grading, Breakout Analysis & Hygiene', [
        'فرز الكتاكيت السليمة (سرة مغلقة، حيوية عالية) وتحصينها بالمفقسة.',
        'تشريح عينة من البيض غير الفاقس لتحديد سبب النفوق (مبكر/متأخر/حرارة).',
        'تنظيف وتطهير كل سلة وحاضنة وفصل منطقة الوسخ عن منطقة النظيف.',
      ], [
        'Grade chicks (healed navels, alert) and apply hatchery vaccines.',
        'Break out unhatched eggs to diagnose early vs late mortality causes.',
        'Maintain one-way clean-to-dirty flow with thorough post-hatch washdown.',
      ]),
    ],
    diagnostics: [
      d('كتاكيت لزجة مبتلة ذات بطن متورم وسرة غير مغلقة', 'Sticky, wet chicks with bloated abdomens and unhealed navels', 'رطوبة زائدة أثناء الحضانة (فقد وزن < 10%) أو حرارة منخفضة جداً.', 'Excess incubation humidity (< 10% weight loss) or low setter temp.', 'خفض الرطوبة لـ 48–50% بالدورة التالية ومعايرة ميزان الحرارة الدقيق.', 'Lower setter RH to 48–50% next run and verify digital temperature probe.'),
      d('كتاكيت عالقة داخل القشرة بأغشية بيضاء جافة كالجلد', 'Chicks pipped but stuck inside leathery dry shell membranes', 'رطوبة فقاسة منخفضة (< 60%) أو تهوية عالية تجفف الأغشية.', 'Low hatcher humidity (< 60% RH) or excessive hatcher venting.', 'رفع الرطوبة لـ 72% وتقليل فتح الأبواب أثناء الفقس.', 'Increase hatcher RH to 72% and avoid opening door during hatch window.'),
      d('انفجار بيض داخل الحاضنة ورائحة كبريت كريهة', 'Exploding eggs ("bangers") and rotten sulfur odor', 'استخدام بيض أرضي ملوث بالروث أو غسله بماء بارد أدخل البكتيريا بالمسام.', 'Floor-laid fecal-soiled eggs or cold-water washing pulling bacteria inside.', 'منع وضع البيض المتسخ بالماكينة، التطهير الجاف فقط، وتطهير الحاضنة فوراً.', 'Reject dirty floor eggs, never cold-wash, sanitize incubator thoroughly.'),
    ],
    economics: {
      cycleAr: '21 يوماً (دجاج) | 28 يوماً (بط/رومي) | 17 يوماً (سمان)',
      cycleEn: '21 days (chicken) | 28 days (duck/turkey) | 17 days (quail)',
      mainCostDriverAr: 'بيض التفريخ المخصب (70–80%) والطاقة والعمالة (15–20%)',
      mainCostDriverEn: 'Fertile hatching eggs (70%–80%) and reliable power/backup (15%–20%)',
      yieldTargetAr: 'رفع نسبة الفقس +5% يضاعف صافي ربح المفقسة مباشرة',
      yieldTargetEn: 'Every +5% hatchability gain dramatically multiplies net hatchery margin',
      marginTipAr: 'تجهيز مولد احتياطي/بطاريات تلقائية (ATS) شرط إلزامي لحماية الدفعة بأكملها.',
      marginTipEn: 'Automatic backup power (UPS/ATS generator) is mandatory to protect batches.',
    },
    references: ['Petersime & Pas Reform Incubation Technical Guides', 'FAO Family & Commercial Poultry Hatchery Manuals', 'NRC Hatching Egg Biosecurity Standards'],
  },

  honeybee: {
    benchmarks: [
      b('hb-var', 'عتبة الإصابة بالفاروا (Varroa)', 'Varroa Mite Threshold', '< 1% (ربيع) | < 2% (خريف)', '> 3% (انهيار الخلية)', '% غسيل 300 نحلة', 'الفحص الشهري بالكحول/السكر المطحون يمنع خسارة الشتاء.', 'Monthly 300-bee alcohol/sugar wash prevents winter collapse.'),
      b('hb-syrup', 'تركيز التغذية السكرية', 'Sugar Syrup Ratio', '1:1 (تحفيز) | 2:1 (تخزين)', 'التغذية مع العاسلة', 'سكر : ماء', 'أوقف كل تغذية سكرية قبل تركيب العاسلات بـ 21 يوماً.', 'Stop all sugar feeding 21 days before placing honey supers.'),
      b('hb-moist', 'رطوبة العسل الناضج عند الفرز', 'Mature Honey Moisture', '16.5% – 18.2%', '> 20.0% (تخمر)', '%', 'اقطف الأقراص المختومة ≥ 80% لضمان ثبات وجودة العسل.', 'Extract only ≥ 80% capped frames to keep moisture < 18.5%.'),
    ],
    checklist: [
      p('hb-1', 'المرحلة 1: اختيار الموقع وتجهيز الخلايا والمعدات', 'Phase 1: Apiary Siting & Woodenware Prep', [
        'توجيه الخلايا للجنوب/الجنوب الشرقي بعيداً عن الرياح وبمصدر ماء قريب.',
        'رفع الخلايا عن الأرض 30–40 سم لحمايتها من الرطوبة والنمل.',
        'تجهيز فراز ستانلس، مدخن، بدلة واقية، وإطارات شمع أساس نظيف.',
      ], [
        'Face hives south/southeast sheltered from wind near clean water.',
        'Elevate stands 30–40 cm off ground to block dampness and ants.',
        'Prepare SS extractor, smoker, protective gear, and fresh wax foundation.',
      ]),
      p('hb-2', 'المرحلة 2: إدارة التوسع الربيعي ومنع التطريد', 'Phase 2: Spring Build-Up & Swarm Control', [
        'فحص الخلايا كل 7–10 أيام في الربيع لمراقبة البيض والملكة والبيوت الملكية.',
        'توسيع عش الحضنة وتبديل الإطارات السوداء القديمة بأساسات شمعية.',
        'تركيب العاسلة فور تغطية النحل لـ 80% من الإطارات وقبل موسم الفيض.',
      ], [
        'Inspect hives every 7–10 days in spring for eggs, queen, and swarm cells.',
        'Cycle out dark old brood comb and expand space before congestion.',
        'Add honey supers once bees cover 80% of lower brood box frames.',
      ]),
      p('hb-3', 'المرحلة 3: المكافحة الحيوية للفاروا وحماية التشتية', 'Phase 3: Varroa IPM & Winterization', [
        'استعمال علاجات معتمدة (أوكساليك/فورميك/ثيمول) خارج موسم العسل فقط.',
        'ترك احتياطي كافٍ من العسل (12–18 كجم) وتضييق مدخل الخلية شتاءً.',
        'دمج الخلايا الضعيفة قبل الخريف لتفادي الموت البارد والسرقة.',
      ], [
        'Treat Varroa strictly outside honey flow with oxalic/formic/thymol.',
        'Leave 12–18 kg honey stores and reduce hive entrances for winter.',
        'Unite weak colonies before autumn to prevent chilling and robbing.',
      ]),
      p('hb-4', 'المرحلة 4: الفرز الصحي وتثمين المنتجات الثانوية', 'Phase 4: Hygienic Extraction & Co-Products', [
        'قشط وفرز العسل المختوم وتصفيته ثم تعبئته في عبوات زجاجية محكمة.',
        'توثيق رطوبة العسل بالريفراكتوميتر (< 18.2%) والمنطقة الزهرية.',
        'تثمين حبوب اللقاح والعكبر (البروبوليس) وشمع النحل والغذاء الملكي.',
      ], [
        'Extract capped frames hygienically, strain, and seal in airtight glass.',
        'Verify moisture < 18.2% with refractometer and label floral origin.',
        'Harvest pollen, propolis, beeswax, and royal jelly to diversify income.',
      ]),
    ],
    diagnostics: [
      d('تراجع الحضنة وأجنحة مشوهة ونحل زاحف أمام الباب', 'Spotty brood, deformed wings, crawling bees at entrance', 'إصابة حادة بطفيل الفاروا الفيروسية (DWV).', 'Severe Varroa destructor infestation vectoring Deformed Wing Virus.', 'إجراء اختبار غسيل 300 نحلة فوراً والتدخل بحمض أوكساليك/فورميك بعد رفع العاسلات.', 'Run 300-bee wash immediately and treat with organic acid post-super removal.'),
      d('عسل رائق يتخمر ويفوح برائحة خميرة داخل العبوة', 'Honey fermenting with sour yeast foam inside jars', 'قطف أقراص غير مختومة برطوبة تتجاوز 19.5%–20%.', 'Harvesting uncapped nectar above 19.5%–20% moisture.', 'الفرز فقط بعد ختم ≥ 80%، وقياس كل دفعة بريفراكتوميتر العسل.', 'Extract only ≥ 80% capped comb and verify < 18.2% Brix/moisture.'),
      d('وجود حضنة محدبة (ذكور) بكثرة وعدم وجود بيضة واحدة بوسط العين', 'Bullet-shaped drone brood in worker cells, multiple eggs per cell', 'فقدان الملكة وظهور أمهات كاذبة (عاملات بائضة).', 'Queenless colony developing laying workers.', 'دمج الخلية الضعيفة مع خلية سليمة على جريدة أو إدخال إطار حضنة مفتوحة/ملكة.', 'Unite over newspaper with a queenright colony or introduce mated queen.'),
    ],
    economics: {
      cycleAr: 'مواسم فيض متتابعة (حمضيات، سدر، زعتر، أوكالبتوس) طوال العام',
      cycleEn: 'Sequential seasonal nectar flows (citrus, jujube, thyme, eucalyptus)',
      mainCostDriverAr: 'تكلفة تأسيس الصناديق والشمع والترحيل للمراعي (55–65%)',
      mainCostDriverEn: 'Hives, wax foundation, and seasonal migratory transport (55%–65%)',
      yieldTargetAr: '15 – 35 كجم عسل/خلية سنوياً + طرود وحبوب لقاح وعكبر',
      yieldTargetEn: '15–35 kg honey/hive/year plus nucs, pollen, and propolis',
      marginTipAr: 'بيع الطرود الربيعية ومنتجات العكبر يضاعف ربح المنحل دون انتظار موسم العسل وحده.',
      marginTipEn: 'Selling spring nucs, pollen, and propolis doubles annual apiary margin.',
    },
    references: ['FAO Practical Beekeeping Manual', 'International Honey Commission (IHC) Quality Standards', 'ITELV Apiculture Production Guide'],
  },

  snail: {
    benchmarks: [
      b('sn-rh', 'الرطوبة النسبية المثالية (الليل / النهار)', 'Night / Day Humidity Window', '80% – 92% (ليلاً) | 60% – 70% (نهاراً)', '< 50% (سبات) أو > 96%', '% RH', 'يرش الرذاذ مساءً لتحفيز نشاط الحلزون وتغذيته ليلاً.', 'Evening misting awakens foraging while daytime drying curbs fungi.'),
      b('sn-ca', 'الكالسيوم لبناء القوقعة السميكة', 'Dietary Calcium for Shell Hardening', '12% – 16% CaCO₃ في العليقة', '< 8% (قواقع هشة شفافة)', '% DM', 'صلابة حافة القوقعة (Bordered Lip) هي علامة النضج التسويقي.', 'Flared hardened shell lip signals harvest maturity.'),
      b('sn-temp', 'الحرارة النشطة (Helix aspersa)', 'Active Thermal Zone', '16 – 22°م', '< 10°م أو > 28°م', '°C', 'الالتزام بتظليل الحظيرة يمنع السبات الصيفي القسري.', 'Shading prevents forced summer estivation and stunting.'),
    ],
    checklist: [
      p('sn-1', 'المرحلة 1: الحظائر المغطاة بالشبك وموانع الهروب', 'Phase 1: Netted Pens & Escape Barriers', [
        'إقامة حظائر شبكية مظللة (نسبة تظليل 60–75%) مع حواجز كهربائية/ملحية للفرار.',
        'زراعة نباتات المأوى والعلف (سلق، كرنب، خس، برسيم) قبل الإدخال.',
        'تركيب نظام ضبابي رذاذي (Misting) متدرج بماء خالٍ من الكلور.',
      ], [
        'Build shaded insect-netted pens (60–75% shade) with anti-escape strips.',
        'Establish green shelter/forage beds (chard, kale, clover) pre-stocking.',
        'Install dechlorinated evening misting nozzles.',
      ]),
      p('sn-2', 'المرحلة 2: التغذية المركزة بالكالسيوم والكثافة', 'Phase 2: Calcium Feed & Safe Density', [
        'تقديم علف حلزون متوازن (دقيق ذرة/شعير + كربونات كالسيوم 12–16%) بأطباق مسطحة.',
        'ضبط الكثافة على 60–100 حلزون/م² للتسمين دون تزاحم.',
        'إزالة بقايا العلف العفنة صباح كل يوم لمنع ذباب الفاكهة والأمراض.',
      ], [
        'Offer dry meal (grain + 12–16% CaCO₃) on shallow raised boards.',
        'Stock 60–100 snails/m² (Petit-Gris) to avoid overcrowding.',
        'Remove stale wet meal each morning to prevent pests/molds.',
      ]),
      p('sn-3', 'المرحلة 3: التنظيف ومراقبة القوارض والآفات', 'Phase 3: Hygiene & Predator Exclusion', [
        'تحصين الأرضية والمحيط ضد الفئران والنمل والخنافس الآكلة للحلزون.',
        'تهوية الحظيرة جيداً نهاراً لخفض العفن ومراقبة حافة القوقعة.',
        'فصل الأمهات المنتجة للبيض في صناديق تربة رطبة مخصصة للتفقيس.',
      ], [
        'Exclude rats, ants, shrews, and carabid beetles tightly.',
        'Air pens gently during daytime to prevent slime/mold buildup.',
        'Keep breeders in clean soil-tray egg boxes for hatching.',
      ]),
      p('sn-4', 'المرحلة 4: التطهير المعوي (Purging) والتسويق', 'Phase 4: Purging, Drying & Offtake', [
        'تصويم الحلزون الناضج (حافة قوقعة صلبة) 4–6 أيام داخل سلال مهوّاة لإفراغ الأمعاء.',
        'التخزين المبرد عند 4–6°م للدخول في سبات آمن قبل التصدير.',
        'تثمين مخاط الحلزون أو بيعه طازجاً/معلباً للمطاعم والتصدير.',
      ], [
        'Purge mature lip-hardened snails 4–6 days in dry ventilated crates.',
        'Store at 4–6°C in breathable sacks for safe dormant shipping.',
        'Diversify into fresh/canned culinary snails or filtered mucin.',
      ]),
    ],
    diagnostics: [
      d('تآكل وهشاشة القوقعة وثقوب بيضاء بها', 'Thin, pitted, brittle translucent shells', 'نقص حاد بالكالسيوم أو حموضة تربة عالية تذيب القوقعة.', 'Severe CaCO₃ deficit or acidic substrate eroding shell.', 'رفع كربونات الكالسيوم في العلف لـ 15% وتنثر طبقة كلس زراعي بالتربة.', 'Boost dietary CaCO₃ to 15% and dust sweet agricultural lime on soil.'),
      d('التصاق الحلزون بأسقف الحظيرة ودخوله بسبات مبكر', 'Snails sealed onto netting/walls in forced dormancy', 'انخفاض الرطوبة (< 55%) أو ارتفاع الحرارة فوق 27°م.', 'Low humidity (< 55% RH) or excessive heat (> 27°C).', 'زيادة التظليل، وتفعيل الرذاذ الليلي دون إغراق الأرضية.', 'Upgrade shade cloth and run balanced cool-hour evening misting.'),
      d('رائحة عفنة ونفوق جماعي في زوايا التغذية', 'Foul slime odor and die-offs near feeding trays', 'تراكم علف مبلل متعفن أو غياب التهوية وديدان/نيماتودا.', 'Moldy soggy feed residue, stagnant humid air, or nematode bloom.', 'تنظيف يومي لأطباق العلف، تهوية نهارية، وعزل البقع المصابة.', 'Scrub feed boards daily, dry corners, and thin out affected stock.'),
    ],
    economics: {
      cycleAr: '5 – 7 أشهر (Petit-Gris / Helix aspersa) حتى البلوغ الكامل',
      cycleEn: '5–7 months (Helix aspersa) to bordered-lip maturity',
      mainCostDriverAr: 'التجهيز الشبكي والرذاذ المائي والعلف الكلسي (50–60%)',
      mainCostDriverEn: 'Shade-net enclosures, misting, and calcium feed (50%–60%)',
      yieldTargetAr: '1.0 – 1.8 كجم/م² صافٍ مع طلب تصدير مرتفع في أوروبا والمغرب',
      yieldTargetEn: '1.0–1.8 kg/m² harvest with strong Mediterranean/EU export demand',
      marginTipAr: 'استخراج مخاط الحلزون أو البيع المباشر بعد التطهير (Purged) يرفع العائد 3×.',
      marginTipEn: 'Properly purged retail packs or mucin serum multiply margins 3×.',
    },
    references: ['FAO Snail Farming (Heliciculture) Practical Manual', 'ITRE / French Heliciculture Technical Guides (Helix aspersa)'],
  },

  bsf_insects: {
    benchmarks: [
      b('bsf-temp', 'الحرارة المثلى لليرقات ومقاومة العفن', 'Larval Optimal Temperature', '27 – 32°م (تزاوج البالغين 28–32°م)', '< 20°م (تباطؤ شديد) أو > 38°م', '°C', 'تقلص دورة التسمين لـ 12–14 يوماً عند ثبات الحرارة حول 30°م.', 'Steady 30°C compresses larval cycle to 12–14 days.'),
      b('bsf-moist', 'رطوبة الركيزة الغذائية لليرقات', 'Feed Substrate Moisture', '65% – 75% (اختبار العصر)', '> 82% (غرق/لا هوائي)', '%', 'إذا طفح الماء بين أصابعك أضف نخالة أو نشارة لضبط القوام.', 'If free water drips, blend dry bran or sawdust immediately.'),
      b('bsf-red', 'نسبة خفض المخلفات وتحويل البروتين', 'Waste Reduction & Larval Protein', 'خفض 50–70% | بروتين 38–44%', 'انخفاض عن 30%', '% وزن جاف', 'تنتج اليرقة 38–44% بروتين و25–32% دهن عالي القيمة للدواجن والأسماك.', 'Prepupae deliver 38–44% CP and 25–32% lipid ideal for poultry/fish.'),
    ],
    checklist: [
      p('bsf-1', 'المرحلة 1: قفص التزاوج (Love Cage) والإضاءة', 'Phase 1: Breeding Cage & Mating Light', [
        'تخصيص قفص شبكي ناعم بإضاءة شمسية طبيعية أو مصابيح LED كاملة الطيف.',
        'وضع مصائد بيض خشبية أو كرتون مموج فوق مادة جاذبة مخمرة.',
        'رش رذاذ ماء يومياً للبالغين (الذباب لا يأكل، يشرب الماء فقط!).',
      ], [
        'Set fine-mesh mating cage with bright sunlight or full-spectrum LED.',
        'Place corrugated cardboard eggies above fermented attractant bait.',
        'Mist clean water daily (adult flies only drink, never eat).',
      ]),
      p('bsf-2', 'المرحلة 2: التفقيس وحضانة اليرقات (5DOL)', 'Phase 2: Hatching & 5-Day Nursery', [
        'نقل كتل البيض لصواني حضانة جافة فوق علف ناعم (نخالة قمح/مخلفات مطبخ رطبة 70%).',
        'حفظ الصواني عند 28–30°م مع رطوبة 70% لمدة 5 أيام أولى.',
        'تقدير وزن اليرقات الصغيرة قبل توزيعها على أحواض التسمين الرئيسية.',
      ], [
        'Suspend egg clutches over moist nursery feed (bran/soft organics 70% RH).',
        'Hold nursery trays at 28–30°C for the first 5 days (5DOL).',
        'Weigh/count 5DOL juveniles to seed grow-out crates accurately.',
      ]),
      p('bsf-3', 'المرحلة 3: التسمين السريع وتثبيت الرطوبة والتهوية', 'Phase 3: Grow-Out Feeding & Moisture Balance', [
        'إضافة المخلفات العضوية (خضار/مطبخ/مخلفات مطاحن) على دفعات دون تعفن.',
        'تقليل سماكة الطبقة تحت 8–10 سم لمنع ارتفاع الحرارة الداخلية فوق 40°م.',
        'تحويل المخلفات شديدة البلل بمواد كربونية جافة (نخالة/تفل جاف).',
      ], [
        'Feed organic waste in thin batches to avoid anaerobic stagnation.',
        'Keep bed depth ≤ 8–10 cm so metabolic heat stays below 40°C.',
        'Blend soggy fruit/veg scraps with dry bran/spent grain.',
      ]),
      p('bsf-4', 'المرحلة 4: الحصاد، التجفيف وتثمين السماد (Frass)', 'Phase 4: Harvest, Drying & Frass Loop', [
        'الحصاد عند اليوم 12–15 (اليرقات البيضاء الكثيفة قبل تحولها للون البني الداكن).',
        'فصل اليرقات بالغربلة، غسلها، وتجفيفها (ميكروويف/مجفف 60–70°م) أو تقديمها حية.',
        'نخل السماد العضوي الناتج (Frass) وبيعه كسماد غني بالكيتين محفز للمناعة.',
      ], [
        'Harvest plump cream larvae at day 12–15 before heavy chitinization.',
        'Sieve, rinse, and dry gently (60–70°C) or feed fresh to poultry/catfish.',
        'Screen dry frass into premium chitin-rich organic crop fertilizer.',
      ]),
    ],
    diagnostics: [
      d('هروب اليرقات خارج الصندوق ورائحة نشادر قوية', 'Mass larval crawl-off and sharp ammonia smell', 'إغراق الحوض برطوبة (> 82%) ونقص أكسجين أو ارتفاع حرارة > 38°م.', 'Waterlogged anaerobic bed (> 82% RH) or core overheating (> 38°C).', 'إضافة نخالة جافة فوراً، تخفيف السماكة لـ 5 سم، وتحسين تدفق الهواء.', 'Mix dry bran immediately, split trays thinner (5 cm), and boost airflow.'),
      d('قلة وضع البيض داخل قفص التزاوج', 'Sparse egg laying in adult breeding cage', 'نقص شدة الإضاءة (< 200 µmol/m²/s)، جفاف الجو، أو حرارة < 25°م.', 'Insufficient light intensity, low humidity, or cool air (< 25°C).', 'ضبط إضاءة الشمس المباشرة أو لمبات خاصة ورفع الرطوبة لـ 60–70% والحرارة لـ 29°م.', 'Upgrade full-spectrum light, mist humidity to 60–70%, hold temp ~29°C.'),
      d('غزو ذباب منزلي أو عث في أحواض التغذية', 'Housefly maggots or mites invading waste crates', 'ترك مخلفات مكشوفة رطبة ذات رائحة لحوم/سمك أو نقص شبك الحشرات.', 'Exposed fermenting meat/high-odor slurry or coarse screening.', 'استعمال شبك ناعم وتفادي اللحوم النيئة بمرحلة البداية ورفع كثافة يرقات BSF.', 'Screen trays tightly, start with plant wastes, increase BSF stocking density.'),
    ],
    economics: {
      cycleAr: '12 – 15 يوماً للتسمين (أسرع منتج بروتين حيواني في الزراعة)',
      cycleEn: '12–15 day larval grow-out cycle',
      mainCostDriverAr: 'المدخلات شبه مجانية (مخلفات عضوية)؛ التكلفة الرئيسية عمالة وتجفيف',
      mainCostDriverEn: 'Near-zero feedstock cost (organic waste); main OPEX is drying/labor',
      yieldTargetAr: '200 – 250 كجم يرقات رطبة + 250 كجم سماد لكل طن مخلفات',
      yieldTargetEn: '200–250 kg fresh larvae + 250 kg frass per ton of waste',
      marginTipAr: 'استبدال 20–30% من فول الصويا/مسحوق السمك باليرقات يرفع ربح مزارع الدواجن والأسماك.',
      marginTipEn: 'Substituting 20–30% fishmeal/soy in farm feed captures huge dual savings.',
    },
    references: ['FAO Edible Insects & Circular Feed Production Manuals', 'Eawag-Sandec Black Soldier Fly Biowaste Processing Guide'],
  },

  vermicompost: {
    benchmarks: [
      b('vm-moist', 'رطوبة فرشة دود الفيرمي', 'Bedding Moisture Target', '70% – 80% (رطوبة إسفنجة معصورة)', '< 55% (جفاف) أو > 85% (اختناق)', '%', 'يتنفس الدود عبر جلده الرطب؛ الجفاف يقتله خلال ساعات.', 'Worms breathe through moist skin; drying below 55% is rapidly lethal.'),
      b('vm-ph', 'حموضة الوسط المناسبة (Eisenia fetida)', 'Worm Bed pH Range', '6.5 – 7.5', '< 5.5 (هروب جماعي) أو > 8.2', 'pH', 'تجنب قشور الحمضيات والبصل بكميات كبيرة لتفادي التحمض.', 'Avoid excess citrus/onions that push bedding sharply acidic.'),
      b('vm-temp', 'الحرارة الآمنة لنشاط وتكاثر الدود', 'Safe Thermal Window', '15 – 25°م', '< 5°م أو > 32°م', '°C', 'يرتفع التكاثر في بيئة مظللة ثابتة الحرارة.', 'Steady shaded microclimate maximizes cocoon production.'),
    ],
    checklist: [
      p('vm-1', 'المرحلة 1: تجهيز الأحواض والفرشة الكربونية', 'Phase 1: Bin Drainage & Carbon Bedding', [
        'استخدام أحواض مثقبة القاع للتصريف مع طبقة فرشة (كرتون مبلل، أوراق جافة، روث معتق).',
        'غسل الروث الطازج أو تعتيقه 2–3 أسابيع لضمان انتهاء الحرارة الأولية.',
        'وضع الأحواض في مكان مظلل كلياً ومحمي من الصقيع والمطر الغزير.',
      ], [
        'Drill bottom drainage and fill base with damp shredded cardboard/aged manure.',
        'Pre-compost/age fresh manure 2–3 weeks until thermophilic heat subsides.',
        'Place beds under full shade shielded from frost and torrential rain.',
      ]),
      p('vm-2', 'المرحلة 2: التطعيم بسلالة إيسينيا والتغذية المتزنة', 'Phase 2: Stocking Eisenia & Balanced Feeding', [
        'إدخال الدود الأحمر (Eisenia fetida) بكثافة 2–4 كجم/م² للبدء السريع.',
        'موازنة C:N بوضع طبقة رقيقة من المخلفات ثم تغطيتها بكربون جاف.',
        'الابتعاد عن اللحوم، الزيوت، الأملاح، والأسمدة الكيميائية والمنظفات.',
      ], [
        'Stock Eisenia fetida at 2–4 kg/m² for fast bioconversion.',
        'Layer thin food/manure scraps topped with dry carbon mulch.',
        'Strictly exclude meat, oils, high salt, and synthetic chemicals.',
      ]),
      p('vm-3', 'المرحلة 3: ضبط الرطوبة وجمع شاي الفيرمي', 'Phase 3: Moisture Control & Leachate Hygiene', [
        'الرش برذاذ ماء خالٍ من الكلور (ترك الماء 24 ساعة بالهواء قبل الاستخدام).',
        'تهوية السطح برفق مرة أسبوعياً وإضافة قشر بيض مطحون لضبط pH.',
        'الحصاد الجيد لا يخلط الراشح الخام مع «شاي الفيرمي» المخمر بالهواء.',
      ], [
        'Mist with dechlorinated water (stand tap water 24h first).',
        'Aerate top layer lightly weekly and dust ground eggshell to buffer pH.',
        'Distinguish raw bin leachate from aerated brewed vermicompost tea.',
      ]),
      p('vm-4', 'المرحلة 4: الفرز، النخل والتعبئة الزراعية', 'Phase 4: Harvesting, Screening & Packaging', [
        'فصل الفيرمي كومبوست الناضج (أسود، رائحة تراب غابات) بطريقة الضوء أو المصيدة.',
        'نخل المنتج على غربال 3–5 مم وتخزينه برطوبة 30–35% للحفاظ على الميكروبات.',
        'بيع الفيرمي كومبوست، الدود للتكاثر، وشاي الفيرمي المهوى للمزارع العضوية.',
      ], [
        'Separate dark earthy castings via light migration or bait-mesh method.',
        'Screen through 3–5 mm mesh; keep 30–35% moisture to stay biologically alive.',
        'Market screened castings, starter worms, and aerated compost tea.',
      ]),
    ],
    diagnostics: [
      d('هروب الدود بأعداد كبيرة على جدران الحوض', 'Mass worm migration climbing bin walls', 'تحمض البيئة (pH < 5.5)، ارتفاع الحرارة فوق 30°م، أو غياب الأكسجين.', 'Acidic media (< 5.5), overheating (> 30°C), or waterlogging/anaerobia.', 'وقف التغذية مؤقتاً، إضافة كربون جاف وكربونات كالسيوم، وتبريد الموقع.', 'Pause feeding, mix dry cardboard + CaCO₃, and shade/cool bin.'),
      d('رائحة حامضة كريهة وغزو عث أبيض صغير', 'Sour rancid odor and swarming white mites', 'الإفراط في تقديم بقايا طعام رطبة لا يستطيع الدود استهلاكها.', 'Overfeeding wet scraps faster than worm population can process.', 'إزالة البقايا المتعفنة فوراً، تغطية السطح بالكرتون الجاف، وخفض كمية الطعام.', 'Remove rotting layer, cap bed with dry carbon, halve feeding rate.'),
      d('توقف النمو وظهور انتفاخات شبيهة بالخرز على جسم الدود', 'Stunted worms showing beaded segments ("string of pearls")', 'تسمم بروتيني (حمضية عالية) من تراكم طعام غني بالبروتين والأمونيا.', 'Protein poisoning (sour crop) from excess rich nitrogenous scraps.', 'إيقاف العلف الغني فوراً، خلط كمية وفيرة من قشر البيض المطحون والكرتون المبلل.', 'Stop rich scraps, flush gently, add powdered eggshell + fresh wet bedding.'),
    ],
    economics: {
      cycleAr: '60 – 90 يوماً لدورة تحويل كاملة (وتضاعف الدود كل ~60–90 يوماً)',
      cycleEn: '60–90 days per batch (worm biomass doubles every 60–90 days)',
      mainCostDriverAr: 'تكلفة تأسيس البادئ (أمهات الدود) والأحواض الأولية فقط',
      mainCostDriverEn: 'One-time starter worm stock and simple drained beds',
      yieldTargetAr: 'إنتاج 400–500 كجم فيرمي كومبوست صافٍ لكل طن روث ومخلفات',
      yieldTargetEn: '400–500 kg screened castings per ton of raw organic feedstock',
      marginTipAr: 'بيع الدود الحي للمزارعين الجدد يولد عوائد أسرع من بيع السماد وحده.',
      marginTipEn: 'Selling starter breeder worms delivers faster cashflow than castings alone.',
    },
    references: ['FAO On-Farm Vermicomposting Manuals', 'Edwards & Arancon — Biology and Ecology of Earthworms'],
  },
};
