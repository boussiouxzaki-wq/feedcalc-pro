import type {
  IconCourse,
  ScientificBenchmark,
  ProjectPhaseChecklist,
  RiskDiagnosticRow,
  ProjectEconomicsProfile,
} from './coursesDataPart1';

export interface CourseProjectBlueprint {
  benchmarks: ScientificBenchmark[];
  checklist: ProjectPhaseChecklist[];
  diagnostics: RiskDiagnosticRow[];
  economics: ProjectEconomicsProfile;
  references: string[];
}

type BlueprintPartial = Partial<CourseProjectBlueprint>;

const CATEGORY_BLUEPRINTS: Record<IconCourse['category'], CourseProjectBlueprint> = {
  land: {
    benchmarks: [
      {
        id: 'land-fcr',
        labelAr: 'معامل التحويل الغذائي (FCR)',
        labelEn: 'Feed Conversion Ratio (FCR)',
        optimalRange: '1.6 – 4.2',
        criticalLimit: '> 15% فوق المعيار',
        unit: 'كجم علف / كجم نمو',
        noteAr: 'يتفاوت حسب النوع (دواجن 1.65، عجول 5.5، أغنام 4.5).',
        noteEn: 'Species-dependent benchmark; excess signals energy imbalance or disease.',
      },
      {
        id: 'land-water',
        labelAr: 'نسبة الماء النظيف إلى العلف',
        labelEn: 'Water-to-Feed Intake Ratio',
        optimalRange: '1.8 – 3.5 : 1',
        criticalLimit: '< 1.2 : 1 أو TDS > 3000 ppm',
        unit: 'لتر / كجم علف',
        noteAr: 'انخفاض شرب الماء يسبق تراجع الشهية بـ 24 ساعة.',
        noteEn: 'Water intake drop precedes feed refusal by ~24 hours.',
      },
      {
        id: 'land-ammonia',
        labelAr: 'تركيز الأمونيا في الحظيرة (NH₃)',
        labelEn: 'Barn Ammonia Ceiling (NH₃)',
        optimalRange: '< 10',
        criticalLimit: '> 25',
        unit: 'ppm',
        noteAr: 'فوق 20 ppm يدمر أهداب القصبة الهوائية ويهيئ للأمراض التنفسية.',
        noteEn: 'Above 20 ppm damages respiratory cilia and spikes mortality.',
      },
      {
        id: 'land-space',
        labelAr: 'طول المعلف والكثافة الحيوية',
        labelEn: 'Feeder Space & Stocking Density',
        optimalRange: '100% وصول متزامن',
        criticalLimit: 'تزاحم > 20%',
        unit: 'سم / رأس',
        noteAr: 'تجانس القطيع (CV < 10%) يتطلب وصول جميع الأفراد للعلف معاً.',
        noteEn: 'Flock uniformity requires simultaneous trough/nipple access.',
      },
    ],
    checklist: [
      {
        phaseId: 'l-p1',
        phaseAr: 'المرحلة 1: البنية التحتية والتهوية والأمن الحيوي',
        phaseEn: 'Phase 1: Housing, Ventilation & Biosecurity',
        itemsAr: [
          'تحديد الكثافة القصوى للمتر المربع وعزل الأرضية والأسقف حرارياً.',
          'تجهيز حوض تطهير أحذية وعجلات عند المدخل مع سجل زيارات وحجر صحي 21 يوماً.',
          'تأمين مصدر مياه مفحوص (pH 6.5–7.5، ملوحة TDS < 1500 ppm) وخزان معزول.',
        ],
        itemsEn: [
          'Size barn floor density, thermal insulation, and minimum/tunnel ventilation.',
          'Install entry footbath/vehicle disinfection and 21-day quarantine pen.',
          'Secure tested water source (pH 6.5–7.5, TDS < 1500 ppm) and shaded tank.',
        ],
      },
      {
        phaseId: 'l-p2',
        phaseAr: 'المرحلة 2: التغذية المتوازنة وتخزين الأعلاف',
        phaseEn: 'Phase 2: Ration Formulation & Feed Storage',
        itemsAr: [
          'ضبط نسبة البروتين الخام والطاقة الأيضية حسب العمر والإنتاج باستخدام حاسبة الخلطة.',
          'تخزين الحبوب والأعلاف على منصات خشبية (Pallets) بعيداً عن الرطوبة لمنع الأفلاتوكسين.',
          'إضافة الأملاح المعدنية، الكالسيوم/الفوسفور (2:1)، والفيتامينات ومضادات السموم.',
        ],
        itemsEn: [
          'Balance Crude Protein, ME/NE, and Ca:P (~2:1) by growth or lactation phase.',
          'Store grain on pallets below 12% moisture to prevent mycotoxin growth.',
          'Include trace minerals, toxin binders, and clean structural fiber.',
        ],
      },
      {
        phaseId: 'l-p3',
        phaseAr: 'المرحلة 3: التشغيل اليومي والبرنامج الوقائي',
        phaseEn: 'Phase 3: Daily Operations & Vaccination',
        itemsAr: [
          'رصد الوزن الأسبوعي لعينة 5% من القطيع ومقارنتها بالمنحنى القياسي.',
          'تطبيق جدول التطعيمات ومكافحة الطفيليات الداخلية والخارجية بانتظام.',
          'إدارة الفرشة أو التنظيف الدوري لتثبيت الأمونيا تحت 10 ppm.',
        ],
        itemsEn: [
          'Weigh a 5% sample weekly to verify growth curve and uniformity.',
          'Maintain strict vaccination and endo/ecto-parasite drench calendar.',
          'Manage litter/bedding daily to keep NH₃ below 10 ppm.',
        ],
      },
      {
        phaseId: 'l-p4',
        phaseAr: 'المرحلة 4: التسويق وتثمين المخلفات والجدوى',
        phaseEn: 'Phase 4: Offtake, Byproducts & Unit Economics',
        itemsAr: [
          'البيع أو الذبح عند وزن الذروة قبل تراجع كفاءة التحويل وارتفاع استهلاك الحفظ.',
          'تثمين الروث والزرق بتحويله إلى كمبوست حراري أو غاز حيوي بدلاً من التخلص منه.',
          'تسجيل مصاريف العلف (تمثل 65–75% من التكلفة) والدواء والنفوق لحساب صافي الربح.',
        ],
        itemsEn: [
          'Market animals at peak feed-efficiency weight before maintenance costs spike.',
          'Monetize manure into thermophilic compost or biogas digestate.',
          'Track feed cost (65–75% OPEX), mortalities, and net margin per kg produced.',
        ],
      },
    ],
    diagnostics: [
      {
        symptomAr: 'تراجع مفاجئ في استهلاك العلف وارتفاع معدل النفوق أو الخمول',
        symptomEn: 'Sudden drop in feed intake with lethargy or mortality spike',
        causeAr: 'حماض كرشي، إجهاد حراري، تسمم فطري (Mycotoxins)، أو بداية عدوى فيروسية/بكتيرية.',
        causeEn: 'Ruminal acidosis, heat stress, mycotoxicosis, or acute infectious outbreak.',
        actionAr: 'فحص درجة حرارة الحظيرة والماء فوراً، سحب العلف المشكوك فيه، عزل المصابين، واستشارة الطبيب البيطري.',
        actionEn: 'Check ambient temp and water quality immediately, quarantine suspects, pull suspect feed, and call veterinarian.',
      },
      {
        symptomAr: 'ارتفاع تكلفة الكيلوجرام المنتج وتضخم معامل التحويل FCR',
        symptomEn: 'Rising cost per kg gain and deteriorating FCR',
        causeAr: 'هدر العلف في المعالف، طفيليات معوية غير معالجة، أو عدم توازن الطاقة مع البروتين.',
        causeEn: 'Feeder spillage, subclinical intestinal parasites, or protein-to-energy mismatch.',
        actionAr: 'رفع المعالف لمستوى ظهر الحيوان، إجراء تحليل روث للطفيليات، وإعادة موازنة الخلطة.',
        actionEn: 'Adjust feeder height to shoulder/back level, run fecal egg count, and rebalance ration density.',
      },
      {
        symptomAr: 'تفاوت كبير في أوزان الأفراد داخل نفس الدفعة',
        symptomEn: 'Wide weight variance across animals in the same batch',
        causeAr: 'نقص طول المعالف أو عدد النبلات مما يسمح للأقوياء باحتكار العلف.',
        causeEn: 'Insufficient feeder/drinker frontage allowing dominant animals to monopolize intake.',
        actionAr: 'فرز القطيع إلى فئات وزنية وزيادة نقاط التغذية والماء بنسبة 25%.',
        actionEn: 'Grade flock/herd by body weight and expand feeder/drinker access by 25%.',
      },
    ],
    economics: {
      cycleAr: '35 يوماً (دواجن) إلى 4–8 أشهر (تسمين مجترات)',
      cycleEn: '35 days (broilers) to 4–8 months (ruminant finishing)',
      mainCostDriverAr: 'الأعلاف تمثل 65% – 75% من إجمالي تكاليف التشغيل',
      mainCostDriverEn: 'Feed accounts for 65% – 75% of total operating cost',
      yieldTargetAr: 'تحسين معامل التحويل بنسبة 10% يرفع صافي الربح 25–35%',
      yieldTargetEn: 'A 10% FCR improvement lifts net profit by 25%–35%',
      marginTipAr: 'تصنيع العلف محلياً مع الأعلاف الخضراء (أزولا/برسيم) يخفض فاتورة العلف 15–22%.',
      marginTipEn: 'On-farm ration mixing with green forages cuts feed bill by 15%–22%.',
    },
    references: [
      'NRC Nutrient Requirements Series (Poultry, Dairy, Small Ruminants, Swine)',
      'ITELV — المعهد التقني لتربية الحيوانات (الجزائر): المرجع الوطني للتسمين والألبان',
      'FAO Animal Production and Health Manuals & Biosecurity Guidelines',
      'WOAH (OIE) Terrestrial Animal Health Code — Farm Biosecurity Standards',
    ],
  },
  aquatic: {
    benchmarks: [
      {
        id: 'aq-do',
        labelAr: 'الأكسجين المذاب في الماء (DO)',
        labelEn: 'Dissolved Oxygen (DO)',
        optimalRange: '5.5 – 8.5',
        criticalLimit: '< 3.0 (اختناق حاد)',
        unit: 'mg/L (ppm)',
        noteAr: 'أدنى قراءة تكون فجراً؛ التهوية القوية تمنع توقف النمو والنفوق.',
        noteEn: 'Lowest before dawn; below 3.0 mg/L halts feeding and causes mortality.',
      },
      {
        id: 'aq-nh3',
        labelAr: 'الأمونيا غير المتأينة السامة (NH₃)',
        labelEn: 'Un-ionized Toxic Ammonia (NH₃)',
        optimalRange: '< 0.02',
        criticalLimit: '> 0.05',
        unit: 'mg/L',
        noteAr: 'ترتفع سميّة الأمونيا أضعافاً كلما زاد pH الماء فوق 8.0 وارتفعت الحرارة.',
        noteEn: 'Toxicity multiplies exponentially as water pH rises above 8.0 and temp rises.',
      },
      {
        id: 'aq-no2',
        labelAr: 'النيتريت (NO₂⁻) والنترات',
        labelEn: 'Nitrite (NO₂⁻) Ceiling',
        optimalRange: '< 0.1',
        criticalLimit: '> 0.5',
        unit: 'mg/L',
        noteAr: 'يسبب داء الدم البني؛ يضاف ملح الطعام (Cl⁻) كإسعاف أولي في المياه العذبة.',
        noteEn: 'Causes brown-blood disease; chloride salt mitigates acute toxicity in freshwater.',
      },
      {
        id: 'aq-ph',
        labelAr: 'درجة الحموضة والقلوية (pH / Alkalinity)',
        labelEn: 'Water pH & Total Alkalinity',
        optimalRange: 'pH 6.8 – 8.2 | Alk 80–200',
        criticalLimit: 'pH < 6.0 أو > 9.2',
        unit: 'pH / mg CaCO₃/L',
        noteAr: 'ثبات القلوية يمنع تأرجح pH القاتل بين الليل والنهار في الأحواض الترابية.',
        noteEn: 'Adequate carbonate alkalinity prevents lethal diurnal pH swings.',
      },
    ],
    checklist: [
      {
        phaseId: 'aq-p1',
        phaseAr: 'المرحلة 1: هندسة الأحواض ومصدر المياه والتهوية',
        phaseEn: 'Phase 1: Pond/Tank Hydraulics, Water & Aeration',
        itemsAr: [
          'فحص مصدر الماء (خلوه من الكلور والمعادن الثقيلة والملوحة المناسبة للنوع).',
          'تركيب نافورات/بدالات تهوية أو مضخات هواء مع مولد احتياطي أوتوماتيكي (ATS).',
          'تحضير الحوض (تجفيف 10 أيام، كلس حي للتربة، ثم تسميد أو تدوير بيولوجي 14–21 يوماً).',
        ],
        itemsEn: [
          'Test source water for chlorine, heavy metals, salinity, and carbonate hardness.',
          'Size paddlewheels/blowers plus automatic backup power (generator/solar battery).',
          'Sun-dry/lime earthen ponds or cycle RAS biofilters 14–21 days before stocking.',
        ],
      },
      {
        phaseId: 'aq-p2',
        phaseAr: 'المرحلة 2: الاستزراع والأعلاف العائمة عالية الهضم',
        phaseEn: 'Phase 2: Fingerling Acclimation & Feed Management',
        itemsAr: [
          'أقلمة الزريعة حرارياً وكيميائياً لمدة 45–60 دقيقة مع حمام ملحي وقائي خفيف.',
          'توزيع العلف بنسبة من الكتلة الحيوية (8–10% للزريعة تتناقص إلى 1.5–2.5% للتسمين).',
          'تدرج قطر الحبيبة (من مسحوق 0.5 مم إلى 2 مم ثم 4–6 مم) وبروتين يلائم النوع.',
        ],
        itemsEn: [
          'Acclimate fingerlings over 45–60 min with gentle temperature and water-chemistry matching.',
          'Feed by biomass % (8–10% fry down to 1.5–2.5% grow-out) split into 2–5 meals/day.',
          'Match extruded pellet diameter (0.5 mm → 6 mm) and protein level to fish size.',
        ],
      },
      {
        phaseId: 'aq-p3',
        phaseAr: 'المرحلة 3: المراقبة اليومية لجودة المياه والأمان الحيوي',
        phaseEn: 'Phase 3: Water Quality Monitoring & Biosecurity',
        itemsAr: [
          'قياس الأكسجين والحرارة يومياً (فجراً وعصراً) والأمونيا/النيتريت مرتين أسبوعياً.',
          'إزالة الرواسب والأسماك النافقة يومياً، وتطبيق إستراتيجية الجوع الوقائي قبل الفرز والنقل.',
          'تقييد تبديل المياه وتطهير الشباك والأدوات بالكلور أو اليود بين الأحواض.',
        ],
        itemsEn: [
          'Log dawn/dusk DO and temperature daily; test NH₃, NO₂⁻, and pH twice weekly.',
          'Remove mortalities and sludge daily; fast fish 24h prior to grading or transport.',
          'Disinfect nets and boots between tanks/ponds to halt parasite transfer.',
        ],
      },
      {
        phaseId: 'aq-p4',
        phaseAr: 'المرحلة 4: الحصاد، سلسلة التبريد واقتصاديات الدورة',
        phaseEn: 'Phase 4: Harvest, Ice Slurry & Unit Economics',
        itemsAr: [
          'تصويم الأسماك 24–48 ساعة قبل الحصاد لتفريغ الأمعاء وتحسين جودة اللحم ومدة حفظه.',
          'التبريد الفوري في خليط ثلج وماء (0–2°م) بنسبة 1:1 خلال أول 15 دقيقة بعد الصيد.',
          'حساب معامل التحويل الاقتصادي (eFCR) وسعر التكلفة للكيلو شامل الكهرباء والعمالة.',
        ],
        itemsEn: [
          'Fast fish 24–48 hours before harvest to purge gut and extend shelf-life.',
          'Chill harvest immediately in 1:1 ice-slurry (0–2°C) within 15 minutes.',
          'Calculate economic FCR and energy cost per kg to safeguard profitability.',
        ],
      },
    ],
    diagnostics: [
      {
        symptomAr: 'طفو الأسماك قرب السطح أو عند مدخل الماء مع لهث سريع خاصة فجراً',
        symptomEn: 'Fish gasping at surface or water inlet, especially at dawn',
        causeAr: 'هبوط حاد في الأكسجين المذاب (< 3 mg/L) أو تلف الخياشيم بسبب الأمونيا/الطفيليات.',
        causeEn: 'Acute DO crash (< 3.0 mg/L) or gill damage from ammonia/parasites.',
        actionAr: 'إيقاف التغذية فوراً، تشغيل أقصى طاقة للتهوية، وتبديل 20–30% من الماء بماء مهوّى.',
        actionEn: 'Halt feeding immediately, maximize aeration, and flush 20–30% with oxygenated water.',
      },
      {
        symptomAr: 'احمرار الزعانف، جحوظ العينين، أو تقرحات جلدية وسباحة غير متزنة',
        symptomEn: 'Fin hemorrhaging, exophthalmia (pop-eye), ulcers, or erratic swimming',
        causeAr: 'عدوى بكتيرية (Aeromonas / Streptococcus) محفزة بإجهاد التزاحم أو تغير الحرارة.',
        causeEn: 'Bacterial septicemia triggered by crowding, handling stress, or thermal shock.',
        actionAr: 'تخفيف الكثافة، تحسين جودة المياه، إرسال عينة للتشخيص، وتطبيق علاج موجه.',
        actionEn: 'Reduce stocking density, stabilize water parameters, confirm pathogen, and treat.',
      },
      {
        symptomAr: 'بقاء العلف طافياً دون استهلاك وارتفاع الأمونيا بعد الوجبات',
        symptomEn: 'Uneaten floating pellets accompanied by post-feeding ammonia rise',
        causeAr: 'تغذية مفرطة، انخفاض الحرارة عن المدى الاستقلابي للنوع، أو تعفن العلف.',
        causeEn: 'Overfeeding, water temp below species metabolic window, or rancid feed.',
        actionAr: 'خفض الحصة فوراً بنسبة 30–50%، فحص صلاحية العلف، وسحب الفضلات من القاع.',
        actionEn: 'Cut ration by 30–50%, check feed freshness/peroxides, and siphon bottom waste.',
      },
    ],
    economics: {
      cycleAr: '5 – 9 أشهر (بلطي/قرموط) إلى 12 – 24 شهراً (أصناف بحرية/قاروص/أنقليس)',
      cycleEn: '5–9 months (tilapia/catfish) up to 12–24 months (seabass/eel)',
      mainCostDriverAr: 'العلف السمكي (55% – 70%) والطاقة الكهربائية للتهوية/الضخ (10% – 20%)',
      mainCostDriverEn: 'Aquafeed (55%–70%) and aeration/pumping electricity (10%–20%)',
      yieldTargetAr: 'معامل تحويل مستهدف eFCR 1.2 – 1.7 وكثافة 15–60 كجم/م³ حسب النظام',
      yieldTargetEn: 'Target eFCR 1.2–1.7; yield 15–60 kg/m³ depending on aeration/RAS level',
      marginTipAr: 'استخدام التغذية بالصواني أو مراقبة النشاط والزراعة المدمجة (أكوابونيك) يضاعف العائد.',
      marginTipEn: 'Demand-based feeding trays and aquaponic nutrient recovery maximize net ROI.',
    },
    references: [
      'FAO Fisheries & Aquaculture Technical Papers — Feed & Water Quality Manuals',
      'CNRDPA — المركز الوطني للبحث والتنمية في الصيد البحري وتربية المائيات (الجزائر)',
      'NRC (2011) Nutrient Requirements of Fish and Shrimp',
      'GFCM / CITES Sustainable Aquaculture & Stock Management Guidelines',
    ],
  },
  specialty: {
    benchmarks: [
      {
        id: 'sp-temp',
        labelAr: 'المدى الحراري الحرج للبيئة الدقيقة',
        labelEn: 'Microclimate Temperature Window',
        optimalRange: 'تحكم ضمن ±2°م من المعيار',
        criticalLimit: 'انحراف > 6°م',
        unit: '°C',
        noteAr: 'الأنواع الدقيقة (الفطر، السبيرولينا، الحلزون، الفيرمي، الحشرات) تتوقف عند تذبذب الحرارة.',
        noteEn: 'Micro-organisms and invertebrates stop growing or perish outside tight thermal bounds.',
      },
      {
        id: 'sp-rh',
        labelAr: 'الرطوبة النسبية أو المائية',
        labelEn: 'Relative / Substrate Moisture',
        optimalRange: '65% – 90%',
        criticalLimit: '< 50% (جفاف) أو > 95% (اختناق)',
        unit: '% RH',
        noteAr: 'الموازنة بين الترطيب وتجدد الهواء تمنع الأعصاب والأعفان التنافسية.',
        noteEn: 'Balancing moisture with fresh-air exchange prevents competitive molds.',
      },
      {
        id: 'sp-ph',
        labelAr: 'درجة الحموضة والملوحة (pH / EC)',
        labelEn: 'Medium pH & Salinity',
        optimalRange: 'حسب الكائن (pH 5.5–10.5)',
        criticalLimit: 'انحراف > 1.0 وحدة pH',
        unit: 'pH',
        noteAr: 'مثال: الفطر المحاري 5.5–6.5، دود الفيرمي 6.5–7.5، السبيرولينا 9.5–10.5.',
        noteEn: 'Oyster mushroom 5.5–6.5, vermicompost 6.5–7.5, Spirulina 9.5–10.5.',
      },
    ],
    checklist: [
      {
        phaseId: 'sp-p1',
        phaseAr: 'المرحلة 1: تجهيز الوحدة المغلقة أو الحاضنة الدقيقة',
        phaseEn: 'Phase 1: Controlled Chamber & Media Setup',
        itemsAr: [
          'تجهيز مجسات الحرارة والرطوبة والتهوية (حساسات رقمية أو ترموهيدرومتر معاير).',
          'بسترة أو تعقيم الركائز أو الأوساط قبل التلقيح وفق البروتوكول القياسي للنوع.',
          'عزل الموقع عن القوارض، النمل، والذباب الطفيلي بشباك دقيقة (Insect-proof mesh).',
        ],
        itemsEn: [
          'Install calibrated temp, humidity, pH, or EC sensors inside the unit.',
          'Pasteurize or sanitize media/substrates before inoculation.',
          'Seal enclosure against mites, ants, rodents, and parasitic flies.',
        ],
      },
      {
        phaseId: 'sp-p2',
        phaseAr: 'المرحلة 2: التلقيح وموازنة الكربون والنيتروجين (C:N)',
        phaseEn: 'Phase 2: Inoculation & Carbon-to-Nitrogen Balance',
        itemsAr: [
          'تحقيق نسبة C:N المثالية للوسط (مثلاً 30:1 للفيرمي والفطر) مع نسبة التلقيح الموصى بها.',
          'ترطيب الركيزة حتى نقطة التشبع دون تقطير ماء حر (اختبار العصر باليد).',
          'إضافة مصادر الكالسيوم والمنظمات (كربونات الكالسيوم أو الجبس الزراعي).',
        ],
        itemsEn: [
          'Balance C:N ratio (~25–35:1 for fungi/worms) and clean starter inoculum rate.',
          'Hydrate substrate to 65–75% moisture (squeeze test without dripping runoff).',
          'Buffer pH with agricultural gypsum, lime, or bicarbonate per organism.',
        ],
      },
      {
        phaseId: 'sp-p3',
        phaseAr: 'المرحلة 3: ضبط التهوية والإضاءة ومكافحة الملوثات',
        phaseEn: 'Phase 3: Gas Exchange, Photoperiod & Contamination Control',
        itemsAr: [
          'طرد غاز ثاني أكسيد الكربون الزائد أو توفيره حسب الحاجة (تبادل هوائي منظم).',
          'الفحص اليومي لاكتشاف العفن الأخضر أو القوارض أو الحشرات الغازية وعزل أي وحدة مصابة.',
          'تجنب استخدام أي مبيدات كيميائية داخل وحدات النحل أو الدود أو الفطر.',
        ],
        itemsEn: [
          'Regulate fresh air exchange and photoperiod schedule.',
          'Inspect daily for Trichoderma green mold, mites, or wild algae.',
          'Zero synthetic insecticide use inside bee, worm, snail, or mushroom rooms.',
        ],
      },
      {
        phaseId: 'sp-p4',
        phaseAr: 'المرحلة 4: الحصاد، التجفيف/التبريد وتدوير المخلفات',
        phaseEn: 'Phase 4: Harvest, Drying/Grading & Zero-Waste Loop',
        itemsAr: [
          'القطاف في مرحلة النضج التجاري القصوى قبل هبوط القيمة الغذائية أو تشتت الأبواغ.',
          'التجفيف اللطيف (< 45°م للسبيرولينا وحبوب اللقاح) أو التبريد (2–4°م للفطر).',
          'إعادة تدوير الركيزة المستنفدة أو الفرشة لإنتاج الفيرمي كومبوست أو الفحم الحيوي.',
        ],
        itemsEn: [
          'Harvest at peak nutritional/market maturity prior to senescence.',
          'Preserve gently (< 45°C solar/shade drying for Spirulina/BSF; 2–4°C cold chain for fungi).',
          'Loop spent media directly into vermicomposting or soil amendment.',
        ],
      },
    ],
    diagnostics: [
      {
        symptomAr: 'ظهور بقع عفن أخضر أو أسود أو روائح تخمر حامضية كريهة',
        symptomEn: 'Green/black mold patches or sour anaerobic odor',
        causeAr: 'نقص البسترة، زيادة رطوبة الركيزة وتجمع الماء، أو ضعف تجديد الهواء.',
        causeEn: 'Incomplete pasteurization, waterlogging, or anaerobic stagnation.',
        actionAr: 'إخراج الأكياس/الأحواض الملوثة فوراً، تصريف الماء الزائد، وتحسين التهوية وخفض الحرارة.',
        actionEn: 'Quarantine/remove contaminated batch, drain standing water, and boost aeration.',
      },
      {
        symptomAr: 'توقف التكاثر أو هروب الكائنات (دود/حلزون/حشرات) من البيئة',
        symptomEn: 'Stalled reproduction or mass escape attempt',
        causeAr: 'ارتفاع الحرارة فوق الحد الحرج، تحمّض البيئة (pH < 5.5)، أو ارتفاع الملوحة/الأمونيا.',
        causeEn: 'Thermal spike, acidic fermentation (pH < 5.5), or ammonia buildup.',
        actionAr: 'وقف التغذية مؤقتاً، رش ماء نقي بارد، وإضافة مادة كربونية جافة وكربونات كالسيوم.',
        actionEn: 'Pause feeding, mist cool fresh water, and buffer with dry carbon bedding + CaCO₃.',
      },
      {
        symptomAr: 'غزو العث (Mites) أو ذباب الفاكهة وذباب الفطر داخل أحواض التربية',
        symptomEn: 'Mite swarm, fungus gnats, or fruit-fly infestation inside bins/beds',
        causeAr: 'تراكم أغذية متعفنة مكشوفة، رطوبة تتجاوز 85% بدون تصريف، أو تهوية راكدة.',
        causeEn: 'Uncovered fermenting leftovers, stagnant >85% moisture, or poor intake filtration.',
        actionAr: 'إزالة البقايا المتعفنة، تغطية الأكل بطبقة كرتون/نشارة، وتركيب شبك حشرات ناعم 0.4 مم.',
        actionEn: 'Clear rotting scraps, cap feed under dry carbon/cardboard, and fit 0.4 mm insect screen.',
      },
    ],
    economics: {
      cycleAr: '14 يوماً (حشرات/علف مستنبت) إلى 45–90 يوماً (فطر/سبيرولينا/فيرمي)',
      cycleEn: '14 days (BSF/fodder) to 45–90 days (mushroom/Spirulina/vermicompost)',
      mainCostDriverAr: 'البنية التحتية للتحكم البيئي والتقاوي/البادئ (35–50% من الكلفة الأولية)',
      mainCostDriverEn: 'Microclimate equipment and clean starter spawn/culture (35–50% initial CAPEX)',
      yieldTargetAr: 'عائد مرتفع للمتر المربع (نظام رأسي أو مكثف بأقل استهلاك للمياه)',
      yieldTargetEn: 'High profit per m² using vertical stacking and minimal water footprint',
      marginTipAr: 'التعبئة الصحية والتجفيف أو التغليف ذو القيمة المضافة يضاعف سعر البيع 2–3 مرات.',
      marginTipEn: 'Hygienic retail packaging or solar drying increases selling price 2x–3x.',
    },
    references: [
      'FAO Edible Insects, Apiculture & Urban Micro-Farming Technical Manuals',
      'MindLuster & Access Agriculture Practical Specialty Production Guides',
      'NRC / CNRS Standards for Algae, Vermiculture & Biological Waste Bioconversion',
    ],
  },
  crops: {
    benchmarks: [
      {
        id: 'cr-ec',
        labelAr: 'ملوحة محلول التسميد والتربة (EC)',
        labelEn: 'Electrical Conductivity (EC)',
        optimalRange: '1.2 – 2.8',
        criticalLimit: '> 4.0 (إجهاد أسموزي)',
        unit: 'mS/cm',
        noteAr: 'تتغير حسب المرحلة (شتلة 1.0–1.4، إزهار وإثمار 2.0–2.8 mS/cm).',
        noteEn: 'Scale EC from 1.0 mS/cm at transplant to 2.0–2.8 mS/cm at fruiting.',
      },
      {
        id: 'cr-ph',
        labelAr: 'حموضة الوسط ومياه الري (pH)',
        labelEn: 'Root-Zone / Hydroponic pH',
        optimalRange: '5.6 – 6.5 (مائية) | 6.2 – 7.2 (تربة)',
        criticalLimit: '< 5.0 أو > 8.0',
        unit: 'pH',
        noteAr: 'خارج هذا المدى يتجمد امتصاص الفوسفور والحديد والزنك والبورون.',
        noteEn: 'Outside this band, P, Fe, Zn, and B lock out chemically.',
      },
      {
        id: 'cr-vpd',
        labelAr: 'عجز ضغط البخار في الدفيئة (VPD)',
        labelEn: 'Vapor Pressure Deficit (VPD)',
        optimalRange: '0.8 – 1.2',
        criticalLimit: '< 0.4 (أعفان) أو > 2.0 (إغلاق الثغور)',
        unit: 'kPa',
        noteAr: 'يوازن بين سرعة النتح وامتصاص الكالسيوم ومنع البياض واللفحات.',
        noteEn: 'Drives optimal transpiration, calcium uptake, and fungal suppression.',
      },
    ],
    checklist: [
      {
        phaseId: 'cr-p1',
        phaseAr: 'المرحلة 1: تحليل التربة/الماء وتجهيز شبكة الري والتغطية',
        phaseEn: 'Phase 1: Soil/Water Lab Test & Irrigation Design',
        itemsAr: [
          'إجراء تحليل فيزيائي وكيميائي للتربة ومياه الري (pH، EC، كربونات، كلور).',
          'تصميم شبكة التنقيط (فلاتر رملية/قرصية، منظمات ضغط 1–1.5 بار، حاقن فنتوري).',
          'تعقيم التربة شمسياً (Solarization) أو تجهيز القنوات المائية خالية من الطحالب.',
        ],
        itemsEn: [
          'Run lab tests on soil and source water (pH, EC, bicarbonates, sodium).',
          'Install filtration, pressure regulation (1.0–1.5 bar), and venturi fertigation.',
          'Solarize beds or light-proof hydroponic channels prior to planting.',
        ],
      },
      {
        phaseId: 'cr-p2',
        phaseAr: 'المرحلة 2: التأسيس والشتلات المعتمدة وبرنامج التسميد (NPK+TE)',
        phaseEn: 'Phase 2: Certified Seedlings & Stage-Matched Fertigation',
        itemsAr: [
          'استخدام شتلات/بذور معتمدة مقاومة للفيروسات والنيماتودا.',
          'فصل خزان A (نترات الكالسيوم + الحديد) عن خزان B (الفوسفور + البوتاسيوم + المغنيسيوم).',
          'تعديل التسميد لكل طور: نيتروجين للنمو الخضري، فوسفور للتجذير، بوتاسيوم وكالسيوم للإثمار.',
        ],
        itemsEn: [
          'Source certified virus/nematode-resistant cultivars adapted to local GDD.',
          'Keep Tank A (Ca(NO₃)₂ + Fe) separate from Tank B (P, K, Mg, sulfates).',
          'Shift N:K ratios from vegetative establishment to reproductive fruit fill.',
        ],
      },
      {
        phaseId: 'cr-p3',
        phaseAr: 'المرحلة 3: التقليم والملقحات والإدارة المتكاملة للآفات (IPM)',
        phaseEn: 'Phase 3: Canopy Management, Pollination & IPM',
        itemsAr: [
          'نصب المصائد الصفراء والزرقاء والفرمونية لرصد الذبابة البيضاء والتربس وتوتا أبسولوتا.',
          'تطبيق التلقيح بالنحل الطنان أو الهز الميكانيكي وتقليم الأوراق السفلية لتحسين التهوية.',
          'استخدام المكافحة الحيوية (تريكوديرما، عصوية تورانجية، مستخلص النيم) قبل المبيدات الكيميائية.',
        ],
        itemsEn: [
          'Deploy yellow/blue sticky traps and pheromone lures for early scouting.',
          'Prune basal leaves for airflow and ensure pollination.',
          'Prioritize biologicals (Trichoderma, Bt, Neem) and strictly obey PHI intervals.',
        ],
      },
      {
        phaseId: 'cr-p4',
        phaseAr: 'المرحلة 4: الجني عند ذروة البريكس (Brix) وسلسلة ما بعد الحصاد',
        phaseEn: 'Phase 4: Harvest at Peak Brix & Post-Harvest Cooling',
        itemsAr: [
          'قطف المحصول في الصباح الباكر وتبريده مبدئياً لإزالة حرارة الحقل.',
          'الفرز والتدريج حسب الحجم والخلو من العيوب وتعبئته في صناديق مهوّاة.',
          'توثيق الإنتاجية بالكيلوجرام/م² (أو طن/هكتار) وحساب العائد لكل متر مكعب ماء.',
        ],
        itemsEn: [
          'Harvest in early morning coolness and pre-cool rapidly to remove field heat.',
          'Grade by size/quality into ventilated food-safe crates.',
          'Track kg/m² yield and crop water productivity (kg per m³ irrigation water).',
        ],
      },
    ],
    diagnostics: [
      {
        symptomAr: 'تعفن الطرف الزهري الأسود في ثمار الطماطم والفلفل',
        symptomEn: 'Blossom-end rot (dark leathery base) on tomato/pepper',
        causeAr: 'نقص موضعي في الكالسيوم نتيجة تذبذب الرطوبة أو ارتفاع EC أو زيادة البوتاسيوم/الأمونيوم.',
        causeEn: 'Localized calcium deficiency caused by erratic irrigation or excess EC/K.',
        actionAr: 'انتظام نبضات الري، ضبط EC، ومنع إغلاق الثغور مع إضافة نترات الكالسيوم.',
        actionEn: 'Stabilize irrigation frequency, flush high EC, and supply Ca(NO₃)₂.',
      },
      {
        symptomAr: 'اصفرار الأوراق الحديثة مع بقاء العروق خضراء (كلوروز)',
        symptomEn: 'Interveinal chlorosis on young leaves while veins remain green',
        causeAr: 'نقص امتصاص الحديد أو المنغنيز بسبب ارتفاع pH التربة/الماء فوق 7.5.',
        causeEn: 'Iron/manganese lockout due to alkaline pH (> 7.5) or cold root zone.',
        actionAr: 'حقن حمض آمن لخفض pH إلى 6.0 وإضافة حديد مخلبي EDDHA.',
        actionEn: 'Acidify irrigation water to pH 6.0 and apply chelated Fe-EDDHA.',
      },
      {
        symptomAr: 'ذبول مفاجئ أو بقع بيضاء دقيقية (بياض دقيقي/زغبي) داخل البيت المحمي',
        symptomEn: 'Sudden midday wilt or white/grey fungal patches inside greenhouses',
        causeAr: 'تكثف الندى الليلي فوق 85% RH نتيجة غياب التهوية الصباحية أو عفن الجذور البيثيوم.',
        causeEn: 'Nighttime condensation (>85% RH) without sunrise venting or root-zone Pythium.',
        actionAr: 'فتح النوافذ باكراً لطرد الرطوبة، تخفيف الري الليلي، وتطبيق معالجة حيوية بالتريكوديرما.',
        actionEn: 'Vent early at sunrise, stop late-evening watering, and drench beneficial Trichoderma.',
      },
    ],
    economics: {
      cycleAr: '35 – 60 يوماً (ورقيات/علف مائي) إلى 90 – 180 يوماً (خضر دفيئة/أشجار موسمية)',
      cycleEn: '35–60 days (leafy/hydro) up to 90–180 days (greenhouse fruiting/orchard)',
      mainCostDriverAr: 'التجهيز الأولي (الدفيئة/الشبكة) والأسمدة والشتلات (50–65%)',
      mainCostDriverEn: 'Protected infrastructure, seedlings, and soluble fertilizers (50–65%)',
      yieldTargetAr: 'طماطم دفيئة 18–30 كجم/م² | برسيم 18–25 طن مادة جافة/هكتار',
      yieldTargetEn: 'Greenhouse tomato 18–30 kg/m² | Alfalfa 18–25 t DM/ha/year',
      marginTipAr: 'استخدام المحاصيل المبكرة في البيوت المحمية والتسميد الموضعي (Fertigation) يرفع السعر 2x.',
      marginTipEn: 'Early off-season greenhouse cropping + precision fertigation doubles market price.',
    },
    references: [
      'ITCMI — المعهد التقني للزراعات المحمية والصناعية (الجزائر)',
      'ITGC & ITDAS — المعاهد التقنية للزراعات الواسعة والصحراوية',
      'FAO Irrigation and Drainage Papers (No. 56 Crop Evapotranspiration)',
    ],
  },
  solar: {
    benchmarks: [
      {
        id: 'sol-tdh',
        labelAr: 'الرفع المانومتري الكلي (TDH)',
        labelEn: 'Total Dynamic Head (TDH)',
        optimalRange: 'ضغط التشغيل الاسمي + < 10% فاقد احتكاك',
        criticalLimit: 'فاقد احتكاك > 20% من العمق',
        unit: 'متر (m)',
        noteAr: 'يشمل العمق الديناميكي + ارتفاع الخزان + فواقد الأنابيب والأكواع.',
        noteEn: 'Static drawdown + elevation + friction losses across pipe & fittings.',
      },
      {
        id: 'sol-pr',
        labelAr: 'نسبة الأداء الفعلي للنظام الشمسي (PR)',
        labelEn: 'Solar Array Performance Ratio',
        optimalRange: '75% – 85%',
        criticalLimit: '< 60% (سخونة أو غبار)',
        unit: '%',
        noteAr: 'تنظيف الألواح وإبقاء التهوية خلفها يستعيد 12–20% من القدرة الضائعة.',
        noteEn: 'Cleaning dust and ensuring rear airflow recovers 12%–20% lost output.',
      },
    ],
    checklist: [
      {
        phaseId: 'so-p1',
        phaseAr: 'المرحلة 1: قياس البئر والتدفق وحساب القدرة الهيدروليكية',
        phaseEn: 'Phase 1: Well Drawdown & Hydraulic Sizing',
        itemsAr: [
          'قياس عمق الماء الساكن والديناميكي وتصريف البئر المستدام (م³/ساعة).',
          'حساب TDH بالمعادلة الهيدروليكية مع اختيار قطر أنبوب يقلل سرعة الماء تحت 2 م/ث.',
          'تحجيم مصفوفة الألواح بمعامل أمان ×1.3 لتعويض الحرارة والغبار.',
        ],
        itemsEn: [
          'Measure static/dynamic water level and sustainable well recharge rate.',
          'Compute TDH and size pipe diameter for velocity < 2 m/s.',
          'Oversize PV array by 1.25x–1.35x to compensate thermal derating.',
        ],
      },
      {
        phaseId: 'so-p2',
        phaseAr: 'المرحلة 2: الحماية الكهربائية والتركيب الميكانيكي',
        phaseEn: 'Phase 2: Electrical Protection & Mounting',
        itemsAr: [
          'تركيب قاطع DC، مانع صواعق SPD، وحساس جفاف البئر لحماية المضخة من العمل على الفارغ.',
          'ضبط زاوية ميل الألواح حسب خط العرض للموقع مع التأريض التام للهياكل.',
          'تركيب صمام عدم رجوع فوق المضخة لمنع المطرقة المائية (Water Hammer).',
        ],
        itemsEn: [
          'Install DC isolator, surge protection (SPD), dry-run probe, and earthing.',
          'Tilt array to site latitude and anchor against local wind loads.',
          'Fit non-return check valve above pump to prevent water hammer.',
        ],
      },
      {
        phaseId: 'so-p3',
        phaseAr: 'المرحلة 3: الصيانة الدورية والتشغيل الآمن',
        phaseEn: 'Phase 3: Maintenance & Safe Operations',
        itemsAr: [
          'غسل الألواح أسبوعياً صباحاً أو مساءً بماء منخفض الكلس دون منظفات كاشطة.',
          'فحص شد الكابلات المقاومة للشمس ودرجة حرارة العاكس (MPPT/VFD).',
          'تخزين المياه في خزانات مرتفعة لتشغيل الري بالجاذبية بدون بطاريات باهظة.',
        ],
        itemsEn: [
          'Rinse panels in cool hours with low-lime water (no abrasive scrubbing).',
          'Inspect UV-rated cabling, MPPT/VFD cooling fans, and surge indicators.',
          'Use elevated water storage tanks instead of costly chemical batteries.',
        ],
      },
      {
        phaseId: 'so-p4',
        phaseAr: 'المرحلة 4: حساب الاسترداد المالي مقارنة بالديزل',
        phaseEn: 'Phase 4: Diesel Displacement & Payback ROI',
        itemsAr: [
          'حساب تكلفة اللتر المكعب المرفوع ومقارنتها بمصاريف الوقود وصيانة مولد الديزل.',
          'توظيف فائض الطاقة وقت الذروة في التبريد أو الضخ للتخزين الاحتياطي.',
          'مراقبة العمر الافتراضي للمضخة (8–12 سنة) والألواح (25 سنة).',
        ],
        itemsEn: [
          'Benchmark cost per m³ pumped against diesel fuel and generator overhauls.',
          'Divert midday solar surplus into cold storage or reserve irrigation tanks.',
          'Monitor pump bearing service life (8–12 yrs) and 25-yr PV warranty curve.',
        ],
      },
    ],
    diagnostics: [
      {
        symptomAr: 'انخفاض حاد في تصريف الماء رغم سطوع الشمس القوي',
        symptomEn: 'Sharp drop in water flow despite clear intense sunlight',
        causeAr: 'انخفاض منسوب البئر (تشغيل متقطع لحساس الجفاف)، انسداد المصفاة، أو تآكل المروحة.',
        causeEn: 'Well drawdown cutoff, clogged intake strainer, or worn pump impellers.',
        actionAr: 'مراقبة قراءة التردد والتيار على محرك MPPT وفحص انخفاض الجهد عند الحرارة العالية.',
        actionEn: 'Inspect VFD/MPPT amp draw, clean suction strainer, and verify dynamic head.',
      },
      {
        symptomAr: 'توقف العاكس (Inverter Fault) صباحاً في الشتاء مع رمز جهد مرتفع',
        symptomEn: 'Inverter trips on cold winter mornings displaying Over-Voltage (OV) code',
        causeAr: 'ارتفاع جهد الدائرة المفتوحة (Voc) للألواح الموصولة على التوالي عند انخفاض الحرارة عن 5°م.',
        causeEn: 'Series string Voc rises sharply in freezing dawn weather exceeding inverter DC ceiling.',
        actionAr: 'تقليل عدد الألواح في السلسلة وإعادة التوصيل على التوازي ضمن نافذة MPPT الآمنة.',
        actionEn: 'Reduce panels per series string and balance parallel strings within safe MPPT limits.',
      },
      {
        symptomAr: 'اهتزاز عنيف في المواسير أو رجوع الماء للخلف عند الغروب',
        symptomEn: 'Violent pipe banging (water hammer) or backflow when sunset shuts pump',
        causeAr: 'عطل أو غياب صمام عدم الرجوع (Check Valve) أو صغر قطر أنبوب الصعود (>2 م/ث).',
        causeEn: 'Missing/faulty non-return check valve or undersized riser pipe causing friction shock.',
        actionAr: 'تركيب صمام عدم رجوع نحاسي كل 60 متر صعود وتكبير القطر حسب الحساب الهيدروليكي.',
        actionEn: 'Install heavy brass check valves along riser column and verify pipe flow velocity <2 m/s.',
      },
    ],
    economics: {
      cycleAr: 'استثمار رأسمالي يسترد تكلفته خلال 1.5 – 3 سنوات مقارنة بالديزل',
      cycleEn: 'CAPEX payback in 1.5 – 3.0 years vs diesel pumping',
      mainCostDriverAr: 'الألواح والعاكس والمضخة الغاطسة (90% تكلفة أولية، تشغيل شبه مجاني)',
      mainCostDriverEn: 'PV array, VFD/MPPT, and submersible pump (90% CAPEX, near-zero OPEX)',
      yieldTargetAr: 'توفير 75–90% من فاتورة الطاقة الزراعية السنوية',
      yieldTargetEn: '75%–90% reduction in annual farm pumping energy bills',
      marginTipAr: 'استبدال البطاريات بخزان ماء مرتفع يختصر 40% من التكلفة ويزيد الموثوقية.',
      marginTipEn: 'Replacing batteries with elevated reservoir storage cuts CAPEX by 40%.',
    },
    references: [
      'FAO Toolbox on Solar Powered Irrigation Systems (SPIS)',
      'IRENA / IEC 61724 Solar Pumping Engineering Standards',
    ],
  },
  agro: {
    benchmarks: [
      {
        id: 'ag-aw',
        labelAr: 'النشاط المائي / نسبة الرطوبة النهائية',
        labelEn: 'Water Activity (aw) / Final Moisture',
        optimalRange: 'aw < 0.65 (تجفيف) | < 0.85 (مربيات)',
        criticalLimit: 'aw > 0.85 دون حفظ',
        unit: 'aw / %',
        noteAr: 'النشاط المائي هو الضامن العلمي لوقف نمو العفن والبكتيريا على الرف.',
        noteEn: 'Water activity below 0.65 prevents mold/yeast spoilage without refrigeration.',
      },
      {
        id: 'ag-brix',
        labelAr: 'درجة الحموضة (pH) والتركيز (Brix)',
        labelEn: 'Safe Food Acidity (pH) & Brix',
        optimalRange: 'pH < 4.3 (مخللات/صلصات) | 60–65° Brix',
        criticalLimit: 'pH > 4.6 في المعلبات المغلقة',
        unit: 'pH / °Brix',
        noteAr: 'تجاوز pH 4.6 في المعلبات اللاهوائية يعرض لخطر بكتيريا التسمم الغذائي (Clostridium).',
        noteEn: 'pH > 4.6 in anaerobic jars risks Clostridium botulinum; acidify or pressure-can.',
      },
      {
        id: 'ag-yield',
        labelAr: 'نسبة الاستخلاص / كفاءة التصنيع',
        labelEn: 'Extraction Yield & Mass Balance',
        optimalRange: 'مراقبة المردود الكتلي',
        criticalLimit: 'انخفاض > 15% عن المعيار',
        unit: '% وزن/وزن',
        noteAr: 'تسجيل وزن المادة الخام مقابل المنتج النهائي يضبط الربحية والجودة.',
        noteEn: 'Tracking input-to-output mass ratio locks down unit margin and consistency.',
      },
    ],
    checklist: [
      {
        phaseId: 'ag-p1',
        phaseAr: 'المرحلة 1: خط التصنيع الغذائي ومعايير النظافة (GMP/HACCP)',
        phaseEn: 'Phase 1: Food-Grade Layout, GMP & HACCP Prep',
        itemsAr: [
          'استخدام أسطح وأوانٍ من الفولاذ المقاوم للصدأ (Inox 304/316) وتدفق حركة باتجاه واحد.',
          'معايرة أدوات القياس الدقيقة: ميزان 0.1 جم، مقياس pH، ريفراكتوميتر (°Brix)، وثيرموميتر.',
          'تجهيز محطة تعقيم بالبخار أو الماء المغلي للعبوات الزجاجية والأغطية المعدنية.',
        ],
        itemsEn: [
          'Equip food-grade SS304/316 surfaces with clean one-way raw-to-finished flow.',
          'Calibrate digital scale (0.1g), pH meter, Brix refractometer, and probe thermometer.',
          'Set up jar steam/hot-water sanitization station before filling.',
        ],
      },
      {
        phaseId: 'ag-p2',
        phaseAr: 'المرحلة 2: استلام الخام والتركيب الدقيق للمعادلات',
        phaseEn: 'Phase 2: Raw Material Grading & Formulation Math',
        itemsAr: [
          'فرز الثمار أو البذور أو الحليب الخام واستبعاد أي تلف أو عفن قبل الغسيل.',
          'ضبط نسب المكونات بالوزن الجاف (ملح بالوزن المئوي، محلول قلوي 100% نقي للصابون، بكتين وحموضة).',
          'الالتزام بحرارة التفاعل الآمنة (العصر البارد < 40°م، البسترة 72°م، التقطير اللطيف).',
        ],
        itemsEn: [
          'Sort incoming raw materials strictly to discard moldy/bruised lots.',
          'Formulate strictly by weight (w/w % salt brine, exact SAP value NaOH/KOH, Brix).',
          'Hold thermal processing thresholds (< 40°C cold-press, 72°C pasteurization).',
        ],
      },
      {
        phaseId: 'ag-p3',
        phaseAr: 'المرحلة 3: اختبار الجودة المخبرية وحفظ العينات',
        phaseEn: 'Phase 3: In-Process QC & Shelf-Life Validation',
        itemsAr: [
          'فحص pH والحموضة الكلية والبيروكسيد أو الرطوبة لكل دفعة إنتاج برقم تشغيل (Lot ID).',
          'تعبئة دافئة مع تفريغ الهواء (Headspace 5–10 مم) وفحص إغلاق الأغطية بعد التبريد.',
          'حفظ عينة مرجعية من كل دفعة لمراقبة الثبات واللون والطعم على المدى المتوسط.',
        ],
        itemsEn: [
          'Log pH, moisture/Brix, and Lot Code for every production batch.',
          'Maintain 5–10 mm headspace and verify vacuum lid seal upon cooling.',
          'Retain reference sample per batch to validate shelf stability.',
        ],
      },
      {
        phaseId: 'ag-p4',
        phaseAr: 'المرحلة 4: التغليف التسويقي وتثمين المخلفات الصناعية',
        phaseEn: 'Phase 4: Packaging, Branding & Byproduct Valorization',
        itemsAr: [
          'استخدام عبوات داكنة أو عازلة للأشعة فوق البنفسجية والأكسجين للزيوت والأعشاب والمنتجات الحساسة.',
          'بطاقة بيانات واضحة: المكونات، الوزن الصافي، تاريخ الإنتاج والصلاحية، وطريقة الحفظ.',
          'تثمين المتبقيات (التفل/الكسبة/مصل اللبن) كأعلاف حيوانية أو أسمدة عضوية لرفع العائد.',
        ],
        itemsEn: [
          'Use UV-blocking dark glass or moisture-barrier pouches for oils and botanicals.',
          'Print compliant labels: ingredients, net weight, batch date, storage guidance.',
          'Upcycle press-cake, pomace, or whey into livestock feed or bio-ferments.',
        ],
      },
    ],
    diagnostics: [
      {
        symptomAr: 'انتفاخ غطاء العبوة أو فوران وتشكل طبقة بيضاء أو عفن سطحي',
        symptomEn: 'Bulging jar lid, fizzing, or surface mold growth',
        causeAr: 'فشل إحكام الغلق الحراري، عدم كفاية الحموضة (pH > 4.6)، أو تلوث ما بعد البسترة.',
        causeEn: 'Failed vacuum seal, insufficient acidification (pH > 4.6), or post-fill contamination.',
        actionAr: 'عدم استهلاك العبوة، التخلص منها بأمان، ومراجعة حرارة البسترة وحموضة الدفعة.',
        actionEn: 'Discard batch safely (never taste), and audit pH/time-temp pasteurization logs.',
      },
      {
        symptomAr: 'انخفاض نسبة الاستخلاص أو تزنخ الزيت/المنتج سريعاً',
        symptomEn: 'Low extraction yield or rapid rancidity/off-flavor',
        causeAr: 'ارتفاع رطوبة البذور (> 9%) قبل العصر، حرارة مفرطة، أو عبوات منفذة للضوء والأكسجين.',
        causeEn: 'High seed moisture (> 9%), overheating, or light/oxygen-permeable bottles.',
        actionAr: 'تجفيف المادة الخام لـ 6–8% رطوبة، خفض حرارة العصر < 42°م، والتعبئة بالنيتروجين أو زجاج داكن.',
        actionEn: 'Pre-dry seed to 6–8%, keep press < 42°C, and pack in dark airtight glass.',
      },
      {
        symptomAr: 'تبقع/عكارة في الزبدة والأجبان أو فصل طبقي في الكريمات والصابون',
        symptomEn: 'Texture graininess in butter/cheese or emulsion separation in soaps/balms',
        causeAr: 'نقص أو تجاوز حرارة الخلط/الخضّ المثالية، أو غياب دورة التعقيم القلوي/الحامضي CIP.',
        causeEn: 'Thermal drift during churning/blending or milkstone biofilm from skipped CIP sanitation.',
        actionAr: 'معايرة الميزان الحراري، تثبيت خطوة التبريد قبل الخضّ، وتنفيذ دورة غسيل قلوي 65°م + حامضي.',
        actionEn: 'Verify digital probes, respect pre-churn aging temp, and run full caustic + acid CIP wash.',
      },
    ],
    economics: {
      cycleAr: 'دورة إنتاج سريعة (1 – 14 يوماً لكل دفعة؛ التعتيق من 2 إلى 6 أسابيع لبعض المنتجات)',
      cycleEn: 'Rapid batch turnaround (1–14 days; 2–6 week cure for cheese/soap)',
      mainCostDriverAr: 'المادة الخام الزراعية (45–65%) والعبوات الزجاجية الفاخرة (15–25%)',
      mainCostDriverEn: 'Raw agricultural inputs (45–65%) and food/cosmetic packaging (15–25%)',
      yieldTargetAr: 'رفع القيمة المضافة للخام الزراعي بنسبة +150% إلى +400%',
      yieldTargetEn: '+150% to +400% value-add uplift over selling raw commodity crops',
      marginTipAr: 'بيع المنتجات الجانبية (الهيدروسول مع الزيت، الكسبة مع العصر، المصل مع الجبن) يغطي تكاليف الطاقة.',
      marginTipEn: 'Selling co-products (hydrosol, oilseed cake, whey) covers energy & packaging costs.',
    },
    references: [
      'FAO Codex Alimentarius — Food Hygiene (HACCP) & Good Manufacturing Practices',
      'ISO 22000 / IOC Olive Oil & Essential Oil Quality Standards',
      'MindLuster Agro-Processing & Value-Added Dairy/Cosmetic Practical Standards',
    ],
  },
  offgrid: {
    benchmarks: [
      {
        id: 'og-eff',
        labelAr: 'الكفاءة الحرارية أو الهيدروليكية للنظام',
        labelEn: 'Thermodynamic / Hydraulic System Efficiency',
        optimalRange: 'تحقق من التدرج الفيزيائي',
        criticalLimit: 'تسرب ضغط أو فقد عزل > 20%',
        unit: '% / ΔT°C',
        noteAr: 'الأنظمة السالبة (التبخر، التدويم، المضخة الصدمية، الري الفخاري) تعتمد على غياب التسريبات.',
        noteEn: 'Passive/gravity systems depend strictly on airtight seals and head stability.',
      },
      {
        id: 'og-maint',
        labelAr: 'فحص الصمامات أو الأنسجة الحيوية',
        labelEn: 'Valve / Membrane / Bio-Media Integrity',
        optimalRange: 'فحص كل 7 – 14 يوماً',
        criticalLimit: 'انسداد أو تكلس > 25%',
        unit: 'دورة صيانة',
        noteAr: 'إزالة الأملاح والرواسب تضمن استمرارية العمل 24/7 بدون كهرباء.',
        noteEn: 'Descaling pores and check-valves guarantees continuous off-grid autonomy.',
      },
    ],
    checklist: [
      {
        phaseId: 'og-p1',
        phaseAr: 'المرحلة 1: الدراسة الفيزيائية للموقع والتحجيم الهندسي',
        phaseEn: 'Phase 1: Site Physics Survey & Engineering Sizing',
        itemsAr: [
          'قياس الفارق الجغرافي: الارتفاع المائي (للمضخة/الترومب)، الرطوبة النسبية (للمبرد)، أو الإشعاع.',
          'اختيار خامات محلية متينة (حديد مجلفن، PVC ضغط عالي، فخار مسامي، طوب عازل).',
          'الالتزام بزوايا الميل والأقطار المحسوبة (مثل نسبة أنبوب التغذية ≥ 4× الرفع الصدمي).',
        ],
        itemsEn: [
          'Measure site boundary conditions: hydraulic head, ambient RH%, wind/fog velocity.',
          'Select durable locally repairable materials (GI steel, Schedule-80 PVC, clay).',
          'Enforce geometric ratios (drive-pipe length, airflow cross-section, slope).',
        ],
      },
      {
        phaseId: 'og-p2',
        phaseAr: 'المرحلة 2: التركيب ومنع التسربات ومعايرة الصمامات',
        phaseEn: 'Phase 2: Assembly, Sealing & Valve Calibration',
        itemsAr: [
          'فحص جميع الوصلات ضد تسرب الهواء أو الماء قبل التشغيل الكامل.',
          'ضبط وزن صمام النبض أو سرعة الهواء أو نسبة خلط C:N/الهواء في المفاعلات.',
          'تركيب مصفاة دخول (Strainer) لمنع الحصى أو الحشرات من تعطيل الصمامات.',
        ],
        itemsEn: [
          'Pressure/smoke-test all joints for airtightness before commissioning.',
          'Calibrate clack-valve stroke, air-lock damper, or reactor feed rate.',
          'Fit coarse/fine intake screen to prevent grit fouling valves.',
        ],
      },
      {
        phaseId: 'og-p3',
        phaseAr: 'المرحلة 3: المراقبة الفيزيائية والكيميائية أثناء التشغيل',
        phaseEn: 'Phase 3: Telemetry & Passive Performance Tracking',
        itemsAr: [
          'تسجيل الفارق الحراري (ΔT)، أو التدفق اليومي (لتر/يوم)، أو درجة العزل/الحموضة.',
          'تنظيف المسامات والأقمشة والأنابيب دورياً بماء عذب أو خل مخفف لإزالة التكلس.',
          'تأمين فتحات التهوية والأبواب ضد القوارض والهواء الساخن الخارجي.',
        ],
        itemsEn: [
          'Log daily ΔT, flow yield (L/day), pressure, or pH/temperature stability.',
          'Flush mineral deposits from clay pores, cooling pads, or fog meshes periodically.',
          'Maintain thermal gaskets and check-valves against wear.',
        ],
      },
      {
        phaseId: 'og-p4',
        phaseAr: 'المرحلة 4: التوسع الميداني وحساب الوفورات التراكمية',
        phaseEn: 'Phase 4: Scaling & Zero-Fuel ROI Accounting',
        itemsAr: [
          'حساب تكلفة وحدة البناء الذاتي مقارنة بالحلول التجارية الكهربائية أو الديزل.',
          'ربط الوحدة بسلسلة القيمة المضافة في المزرعة (تبريد الحليب/الخضر، إنتاج السماد الحيوي).',
          'إعداد قطع غيار سريعة (جوانات، صمامات، شباك) في الورشة للصيانة في أقل من 30 دقيقة.',
        ],
        itemsEn: [
          'Compare DIY fabrication cost against grid/diesel commercial alternatives.',
          'Connect passive unit to high-value farm outputs (cold-chain, organic inputs).',
          'Stock low-cost spare gaskets and check-valves for sub-30-minute repairs.',
        ],
      },
    ],
    diagnostics: [
      {
        symptomAr: 'توقف الضخ أو تراجع كفاءة التبريد/التجفيف بشكل تدريجي',
        symptomEn: 'Gradual loss of pumping head, cooling ΔT, or drying rate',
        causeAr: 'انحشار تكلسات أو شوائب في الصمام أو تسرب هواء من خزان الضغط أو انسداد المسام.',
        causeEn: 'Scale/debris fouling check-valves, air-chamber leak, or clogged porous media.',
        actionAr: 'تفكيك الصمام وتنظيفه، إعادة ملء جرس الهواء أو تغيير جوان الغطاء، وغسل الوسائط.',
        actionEn: 'Flush intake/valves, recharge air chamber, inspect gaskets, and wash media.',
      },
      {
        symptomAr: 'رائحة عفنة أو توقف التخمر في الأسمدة الحيوية أو المفاعلات اللاهوائية',
        symptomEn: 'Putrid ammonia odor or stalled fermentation inside bio-fertilizer reactors',
        causeAr: 'نقص الهواء في السماد الهوائي (JMS/EM) أو اختلال نسبة C:N أو دخول ماء مكلور.',
        causeEn: 'Oxygen depletion in aerobic brews, skewed C:N ratio, or chlorinated wash water.',
        actionAr: 'التأكد من خلو الماء من الكلور، ضبط نسبة السكر/المولاس أو القش، وبدء دفعة بتربة غابات نشطة.',
        actionEn: 'Dechlorinate water 24h, rebalance C:N with straw or molasses, and re-inoculate fresh.',
      },
      {
        symptomAr: 'عدم انخفاض حرارة الغرفة الباردة أو تكثف الماء في المجفف الشمسي',
        symptomEn: 'Cooling chamber failing to drop ΔT or moisture condensing in solar dryer',
        causeAr: 'نقص سرعة سحب الهواء (مدخنة قصيرة/مظللة) أو تسرّب هواء ساخن رطب من حواف الأبواب.',
        causeEn: 'Weak chimney thermal draft or warm humid air leaking past door/roof seals.',
        actionAr: 'فحص مطاط الأبواب، زيادة ارتفاع المدخنة المظللة بالأسود، وتقليل سماكة الشرائح على الصواني.',
        actionEn: 'Reseal gaskets, extend matte-black chimney height, and spread produce thinner on trays.',
      },
    ],
    economics: {
      cycleAr: 'عمر تشغيلي 10–25 سنة بتكلفة تشغيل شهرية تقارب الصفر',
      cycleEn: '10–25 year service life with near-zero monthly energy bills',
      mainCostDriverAr: 'تكلفة البناء الأولي لمرة واحدة فقط بالخامات المحلية',
      mainCostDriverEn: 'One-time local fabrication material cost',
      yieldTargetAr: 'توفير 100% من كهرباء الضخ أو التبريد أو الأسمدة المشتراة',
      yieldTargetEn: '100% elimination of grid power or purchased chemical input bills',
      marginTipAr: 'تصميم الأنظمة بورش محلية يمكن تسويقها أيضاً كخدمة تركيب للمزارع المجاورة.',
      marginTipEn: 'Fabricating these off-grid units can double as a profitable service for neighbors.',
    },
    references: [
      'FAO / Practical Action Appropriate & Off-Grid Rural Engineering Manuals',
      'JADAM Ultra-Low-Cost Organic Agriculture (Natural Inputs & Microbes)',
      'ASHRAE Passive & Evaporative Cooling Principles',
    ],
  },
  knowledge: {
    benchmarks: [
      {
        id: 'kn-cal',
        labelAr: 'دقة التوقيت المناخي والحيوي',
        labelEn: 'Climate-Zone & Phenological Timing',
        optimalRange: 'ضبط ±7 أيام حسب الإقليم',
        criticalLimit: 'انحراف > 21 يوماً عن موعد الصقيع/الحر',
        unit: 'يوم / درجة نمو',
        noteAr: 'الالتزام بالتقويم المناخي المحلي يرفع الإنبات والإنتاجية 25–40%.',
        noteEn: 'Aligning operations to local frost/heat windows raises yields by 25%–40%.',
      },
      {
        id: 'kn-pm',
        labelAr: 'الصيانة الوقائية والتشخيص المبكر',
        labelEn: 'Preventive Maintenance & Early Scouting',
        optimalRange: 'فحص أسبوعي موثق',
        criticalLimit: 'إهمال الفحص > 14 يوماً',
        unit: 'دورة تفقد',
        noteAr: 'تكلفة الوقاية والتشخيص المبكر أقل بـ 6 أضعاف من تكلفة العلاج أو الإصلاح.',
        noteEn: 'Early diagnosis and preventive upkeep cost 6x less than emergency repair.',
      },
    ],
    checklist: [
      {
        phaseId: 'kn-p1',
        phaseAr: 'المرحلة 1: تحديد الإقليم المناخي والجدولة الزمنية',
        phaseEn: 'Phase 1: Regional Climate Profiling & Scheduling',
        itemsAr: [
          'تحديد المنطقة المناخية الدقيقة (ساحلي، سهوب، صحراوي، جبلي) ومعدلات الأمطار.',
          'مراجعة درجات الحرارة الصغرى والعظمى وتجنب فترات الصقيع والرياح الساخنة.',
          'ربط خطة العمل بالتنبيهات الجوية الحية في التطبيق قبل الرش أو الزراعة أو الترحيل.',
        ],
        itemsEn: [
          'Lock the farm climate zone (coastal, steppe, arid, highland) before scheduling.',
          'Identify last frost dates and peak heat stress thresholds.',
          'Cross-check live 7-day climate alerts prior to seeding, spraying, or hive moves.',
        ],
      },
      {
        phaseId: 'kn-p2',
        phaseAr: 'المرحلة 2: تجهيز المدخلات المعتمدة والمعدات المعايرة',
        phaseEn: 'Phase 2: Input Quality & Equipment Calibration',
        itemsAr: [
          'فحص ومعايرة فوهات الرش ومنقطات الري وأجهزة القياس الميدانية (pH/EC).',
          'إعداد المدخلات الطبيعية والحيوية بتركيزات دقيقة وحفظها في أوعية محكمة.',
          'تجهيز سجلات تتبع الدفعات والحقول لكل موسم.',
        ],
        itemsEn: [
          'Calibrate sprayers, irrigation emitters, and pH/EC field meters.',
          'Prepare bio-inputs/composts to target C:N and pH specs.',
          'Maintain field and herd logbooks for seasonal comparison.',
        ],
      },
      {
        phaseId: 'kn-p3',
        phaseAr: 'المرحلة 3: الرصد الميداني والتشخيص المتكامل',
        phaseEn: 'Phase 3: Field Scouting & Integrated Diagnostics',
        itemsAr: [
          'تفقد العينة الممثلة (5–10% من الحقل أو المنحل) مرتين أسبوعياً للآفات أو نقص العناصر.',
          'التفريق العلمي بين الأمراض الفطرية والبكتيرية والفيروسية ونقص التغذية قبل التدخل.',
          'تطبيق التوجيهات الإرشادية الرسمية والاحتفاظ بنسخ خطط الطوارئ.',
        ],
        itemsEn: [
          'Scout representative transects twice weekly for pests, mites, or deficiencies.',
          'Differentiate fungal, bacterial, viral, and abiotic nutrient symptoms before spraying.',
          'Apply extension protocols and respect post-harvest waiting periods (PHI).',
        ],
      },
      {
        phaseId: 'kn-p4',
        phaseAr: 'المرحلة 4: التقييم الاقتصادي ونقل المعرفة',
        phaseEn: 'Phase 4: Performance Review & Extension Feedback',
        itemsAr: [
          'مقارنة النتائج المحققة بالمعايير المرجعية الوطنية والدولية (FAO/ITELV/ITCMI).',
          'الاستثمار في التكوين المستمر والاختبارات المعرفية لتحسين قرارات الموسم القادم.',
          'مشاركة البيانات المحققة مع المستشارين والمرشدين الفلاحيين لتطوير المزرعة.',
        ],
        itemsEn: [
          'Benchmark seasonal output against FAO/ITELV/ITCMI reference targets.',
          'Complete refresher quizzes and checklists before every seasonal transition.',
          'Review operational KPIs with regional agricultural advisors.',
        ],
      },
    ],
    diagnostics: [
      {
        symptomAr: 'فشل الإنبات، ضعف العقد، أو فوضى العمليات الحقلية بالموسم',
        symptomEn: 'Poor germination, fruit drop, or missed seasonal operations',
        causeAr: 'الاعتماد على مواعيد تقليدية دون مراعاة المنطقة المناخية أو تدهور التربة والري.',
        causeEn: 'Copying generic calendar dates from another climate zone or uncalibrated irrigation.',
        actionAr: 'اختيار المنطقة المناخية الصحيحة في الدليل، تعديل الموعد، وإعادة معايرة المياه والتسميد.',
        actionEn: 'Switch to exact local climate zone calendar and recalibrate water/nutrient schedule.',
      },
      {
        symptomAr: 'فشل الرش العلاجي رغم استخدام مبيد أو مستحضر طبيعي صحيح',
        symptomEn: 'Treatment failure despite spraying the recommended bio-input or active',
        causeAr: 'ارتفاع قلوية ماء الخزان (pH >8.0) أو تكرار نفس المادة الفعالة مما ولّد مناعة بالآفة.',
        causeEn: 'Alkaline spray-tank hydrolysis (pH >8.0) or repeated single-mode spraying.',
        actionAr: 'تعديل pH ماء الرش لـ 6.0 قبل الخلط، وتدوير مجموعات المكافحة مع الرش عند الفجر أو الغروب.',
        actionEn: 'Buffer spray tank to pH 6.0 first, rotate FRAC/IRAC modes, and spray at cool twilight.',
      },
      {
        symptomAr: 'انسداد نقاطات الري أو التوزيع غير المتجانس من مرش الجرار',
        symptomEn: 'Clogged drip emitters or uneven field spray distribution',
        causeAr: 'تجاهل تنظيف الفلتر الشبكي/الرملي، حقن سماد حيوي غير مصفى، أو تآكل فوهات الرش.',
        causeEn: 'Skipping sand/screen filter backwash, unfiltered bio-fertilizer, or worn spray tips.',
        actionAr: 'اختبار فوهات المرش بالدلو لمدة 60 ثانية، تصفية المستخلصات عبر 120 ميش، وغسل الشبكة بحمض خفيف.',
        actionEn: 'Bucket-calibrate nozzles (60s), sieve liquid inputs through 120-mesh, and acid-flush drip lines.',
      },
    ],
    economics: {
      cycleAr: 'تقويم سنوي متواصل يقلل المخاطر الموسمية بنسبة 30% – 50%',
      cycleEn: 'Year-round management schedule cutting seasonal risk by 30%–50%',
      mainCostDriverAr: 'قرارات التوقيت الخاطئة والآفات والمعدات غير المعطاة صيانة هي أكبر مهدر للمال',
      mainCostDriverEn: 'Mistimed seeding/spraying and unmaintained machinery cause biggest losses',
      yieldTargetAr: 'تحسين كفاءة الموارد (ماء، سماد، دواء) بنسبة 20% – 35%',
      yieldTargetEn: '20%–35% efficiency gain across water, fertilizer, and labor inputs',
      marginTipAr: 'الاعتماد على المخصبات الطبيعية المصنوعة ذاتياً (JADAM/EM/كمبوست) يخفض التكاليف الكيميائية 60%.',
      marginTipEn: 'Self-made natural inputs (JADAM/EM/compost) cut chemical input bills by 60%.',
    },
    references: [
      'FAO eLearning Academy & Global Agro-Ecological Zoning (GAEZ)',
      'MindLuster Agricultural Extension, JADAM & Equipment Maintenance Courses',
      'المعاهد التقنية المتخصصة (ITGC, ITCMI, ITELV, ITDAS, CNRDPA)',
    ],
  },
};

const ICON_OVERRIDES: Record<string, BlueprintPartial> = {
  broiler: {
    benchmarks: [
      { id: 'b-fcr', labelAr: 'معامل التحويل (FCR) لعمر 35 يوماً', labelEn: '35-Day Cumulative FCR', optimalRange: '1.50 – 1.65', criticalLimit: '> 1.85', unit: 'كجم/كجم', noteAr: 'وزن حي مستهدف ~2.1–2.3 كجم بعمر 35–38 يوماً.', noteEn: 'Target live weight 2.1–2.3 kg by day 35–38.' },
      { id: 'b-temp', labelAr: 'حرارة التحضين (أسبوع 1 ← 5)', labelEn: 'Brooding Temp (Week 1 → 5)', optimalRange: '32–33°م ← 20–21°م', criticalLimit: '< 28°م بالأسبوع الأول', unit: '°C', noteAr: 'حرارة الأرضية يجب أن لا تقل عن 28°م عند الاستقبال.', noteEn: 'Litter floor temperature must be ≥ 28°C at placement.' },
      { id: 'b-cp', labelAr: 'تدرج البروتين والطاقة (Starter/Grower/Finisher)', labelEn: '3-Phase CP & ME Curve', optimalRange: '22.5% (3000) / 20.5% (3100) / 19% (3200)', criticalLimit: 'نقص ليزين < 1.0%', unit: '% CP (kcal/kg)', noteAr: 'توازن الأحماض الأمينية (ليزين وميثيونين) حاسم للصدر.', noteEn: 'Digestible Lysine & Methionine ratios govern breast yield.' },
      { id: 'b-mort', labelAr: 'نسبة النفوق التراكمي المقبولة', labelEn: 'Cumulative Mortality Ceiling', optimalRange: '< 3.0', criticalLimit: '> 5.0', unit: '%', noteAr: 'فحص نفوق الأسبوع الأول يجب أن يكون < 1.0%.', noteEn: 'First-week mortality > 1.0% points to brooding or chick quality failure.' },
    ],
    economics: {
      cycleAr: '35 – 42 يوماً لكل دفعة (6 – 7 دورات سنوياً)',
      cycleEn: '35–42 days per cycle (6–7 cycles/year)',
      mainCostDriverAr: 'العلف (68–72%) ثم الكتكوت (15–18%) والتدفئة (5%)',
      mainCostDriverEn: 'Feed (68–72%), day-old chicks (15–18%), brooding fuel (5%)',
      yieldTargetAr: 'مؤشر الكفاءة الإنتاجية الأوروبي EPEF > 340',
      yieldTargetEn: 'Target European Production Efficiency Factor (EPEF) > 340',
      marginTipAr: 'وزن اليوم السابع ≥ 4.2× وزن الاستقبال هو أقوى مؤشر لربحية الدورة.',
      marginTipEn: 'Day-7 weight ≥ 4.2x day-old weight is the single best profit predictor.',
    },
    references: ['NRC (1994) Nutrient Requirements of Poultry', 'Ross 308 / Cobb 500 Management Handbooks', 'MindLuster Poultry Nutrition & Biosecurity Track', 'ITELV Poultry Standards'],
  },
  layer: {
    benchmarks: [
      { id: 'ly-hd', labelAr: 'نسبة وضع البيض في الذروة', labelEn: 'Peak Hen-Day Lay Rate', optimalRange: '92% – 96%', criticalLimit: '< 85%', unit: '%', noteAr: 'تبدأ الذروة حول الأسبوع 24–28 وتستمر 15 أسبوعاً.', noteEn: 'Peak occurs weeks 24–28; protect body weight uniformity.' },
      { id: 'ly-ca', labelAr: 'الكالسيوم وحجم الحبيبات', labelEn: 'Calcium & Coarse Limestone', optimalRange: '3.8% – 4.3% (50% خشن)', criticalLimit: '< 3.4% (قشرة هشة)', unit: '% Ca', noteAr: 'تغذية الكلس الخشن عصراً توفر الكالسيوم لتكوين القشرة ليلاً.', noteEn: 'Coarse limestone particle supply sustains nocturnal shell calcification.' },
      { id: 'ly-light', labelAr: 'برنامج الإضاءة التحفيزي', labelEn: 'Photoperiod Schedule', optimalRange: '16 – 16.5 ساعة (20–30 لوكس)', criticalLimit: 'تذبذب أو نقص طول النهار', unit: 'ساعة/يوم', noteAr: 'ممنوع تقليل ساعات الإضاءة إطلاقاً بعد بدء الإنتاج.', noteEn: 'Never decrease day-length once hens enter lay.' },
    ],
    economics: {
      cycleAr: '18 أسبوعاً تربية + 55–65 أسبوعاً إنتاج (300–325 بيضة/دجاجة)',
      cycleEn: '18 wk pullet rearing + 55–65 wk lay (300–325 eggs/hen)',
      mainCostDriverAr: 'العلف اليومي (110–120 جم/طائر/يوم يمثل ~70% من الكلفة)',
      mainCostDriverEn: 'Daily feed (110–120 g/bird/day represents ~70% OPEX)',
      yieldTargetAr: '2.0 – 2.2 كجم علف لكل كجم بيض',
      yieldTargetEn: '2.0–2.2 kg feed per kg egg mass produced',
      marginTipAr: 'ضبط الإضاءة في الأسبوع 17 حسب وزن البوليت يمنع هبوط الإباضة والبيض صغير الحجم.',
      marginTipEn: 'Trigger light stimulation only once pullets hit target 1.45–1.55 kg frame.',
    },
  },
  honeybee: {
    benchmarks: [
      { id: 'hb-var', labelAr: 'عتبة الإصابة بالفاروا (Varroa)', labelEn: 'Varroa Mite Infestation Threshold', optimalRange: '< 1% (خارج الصيف) | < 2% (خريف)', criticalLimit: '> 3% (خطر انهيار الخلية)', unit: '% غسيل سكر/كحول', noteAr: 'الفحص الشهري بـ 300 نحلة يمنع خسائر الشتاء.', noteEn: 'Monthly 300-bee alcohol/sugar wash prevents winter colony collapse.' },
      { id: 'hb-syrup', labelAr: 'تركيز التغذية السكرية (شتوي / ربيعي)', labelEn: 'Sugar Syrup Ratio (Spring / Autumn)', optimalRange: '1:1 (تحفيز) | 2:1 (تخزين)', criticalLimit: 'التغذية أثناء العاسلة (غش)', unit: 'سكر : ماء', noteAr: 'توقف التغذية كلياً قبل وضع عاسلات العسل بـ 21 يوماً.', noteEn: 'Cease all sugar feeding 21 days before placing honey supers.' },
      { id: 'hb-moist', labelAr: 'رطوبة العسل الناضج عند الفرز', labelEn: 'Mature Honey Moisture', optimalRange: '16.5% – 18.2%', criticalLimit: '> 20.0% (تخمر)', unit: '%', noteAr: 'اقطف الأقراص المختومة بنسبة ≥ 80% لضمان ثبات العسل.', noteEn: 'Extract only ≥ 80% capped frames to keep moisture below 18.5%.' },
    ],
    references: ['FAO Practical Beekeeping Manual', 'International Honey Commission Standards', 'ITELV Apiculture Calendar'],
  },
  beekeeper_calendar: {
    benchmarks: [
      { id: 'bc-insp', labelAr: 'وتيرة فحص المنحل (ربيع / شتاء)', labelEn: 'Hive Inspection Cadence', optimalRange: '7–10 أيام (تطريد) | 21 يوماً (شتاء)', criticalLimit: 'فتح > 20 دقيقة في البرد (< 14°م)', unit: 'أيام', noteAr: 'الفحص في الطقس الهادئ المشمس فوق 16°م يحفظ حضنة الملكة من البرد.', noteEn: 'Inspect only on calm days > 16°C to protect open brood from chilling.' },
      { id: 'bc-stores', labelAr: 'الاحتياطي الشتوي الإلزامي للعسل', labelEn: 'Minimum Winter Honey Stores', optimalRange: '12 – 18 (3–5 إطارات ممتلئة)', criticalLimit: '< 5 (جوع شتوي)', unit: 'كجم/خلية', noteAr: 'توحيد الخلايا الضعيفة قبل الخريف أفضل من دخول الشتاء بنحل ضعيف.', noteEn: 'Unite weak colonies before late autumn; weak hives starve even with feed.' },
    ],
    references: ['توجيهات المعهد التقني لتربية الحيوانات ITELV للنحالين', 'FAO Beekeeping Calendar for Mediterranean & Semi-Arid Zones'],
  },
  mullet: {
    benchmarks: [
      { id: 'mu-do', labelAr: 'الأكسجين المذاب وملوحة البوري', labelEn: 'Mullet DO & Salinity Window', optimalRange: 'DO ≥ 5.0 mg/L | 0–35 ppt', criticalLimit: 'DO < 2.8 mg/L | NH₃ > 0.04', unit: 'mg/L & ppt', noteAr: 'البوري يتحمل العذبة والمالحة لكنه حساس جداً لنقص الأكسجين عند الفجر.', noteEn: 'Euryhaline (0–35 ppt), yet sensitive to dawn hypoxia in fertile ponds.' },
      { id: 'mu-cp', labelAr: 'البروتين الغذائي للزريعة والتسمين', labelEn: 'Mullet Dietary Protein', optimalRange: '34–38% (زريعة) ← 26–30% (تسمين)', criticalLimit: '< 22% في النظام المكثف', unit: '% CP', noteAr: 'يقتات في الأحواض الترابية على الفتات والطحالب، مما يخفض FCR إلى 1.2–1.5.', noteEn: 'Benthic detritus grazing in green-water ponds cuts commercial eFCR to 1.2–1.5.' },
      { id: 'mu-poly', labelAr: 'نسبة الدمج في الاستزراع المتعدد', labelEn: 'Polyculture Share (with Tilapia/Carp)', optimalRange: '15% – 25% من إجمالي السمك', criticalLimit: '> 40% بدون تغذية إضافية', unit: '% من المخزون', noteAr: 'يعمل كمنظف حيوي لقاع الحوض دون منافسة سمك البلطي على الطبقة السطحية.', noteEn: 'Acts as ecological bottom cleaner alongside tilapia or silver carp.' },
    ],
    economics: {
      cycleAr: '10 – 14 شهراً للوصول إلى وزن تسويقي 350–600 جم',
      cycleEn: '10–14 months to reach 350–600 g market size',
      mainCostDriverAr: 'الأعلاف (50–60%) مع انخفاض حاد للكلفة في الاستزراع المختلط والبيوفلوك',
      mainCostDriverEn: 'Feed (50–60%); sharply reduced in fertilized green-water polyculture',
      yieldTargetAr: 'بطارخ البوري المجففة (Boutargue) تضاعف عائد السمكة 3 أضعاف',
      yieldTargetEn: 'Salted/dried mullet roe (Boutargue) triples value per female',
      marginTipAr: 'تسويق البوري كسمك بلدي في المزارع الساحلية أو استخراج البوتارغ يحقق هامش ربح > 45%.',
      marginTipEn: 'Harvesting females for Bottarga curing pushes gross margins above 45%.',
    },
    references: ['FAO Mugil cephalus Cultured Aquatic Species Fact Sheet', 'CNRDPA — استزراع البوري في الأحواض والسدود الجزائرية'],
  },
  eel: {
    benchmarks: [
      { id: 'ee-cp', labelAr: 'البروتين والدهن في علف الأنقليس', labelEn: 'Eel Paste / Pellet Protein & Fat', optimalRange: '45–50% CP | 14–22% Lipid', criticalLimit: '< 40% CP (نقص حاد بالنمو)', unit: '% المادة الجافة', noteAr: 'الأنقليس سمك لاحم عالي الطاقة ويحتاج دقيق سمك عالي الهضم وزيت سمك.', noteEn: 'Strict carnivore requiring fishmeal-rich high-digestibility paste/pellets.' },
      { id: 'ee-temp', labelAr: 'المدى الحراري النشط للأنقليس الأوروبي', labelEn: 'Anguilla anguilla Thermal Zone', optimalRange: '22 – 25°م', criticalLimit: '< 12°م (توقف تغذية) أو > 29°م', unit: '°C', noteAr: 'تحت 12°م يدفن نفسه في الطين ويصوم شتاءً.', noteEn: 'Below 12°C eels burrow and cease feeding.' },
      { id: 'ee-grade', labelAr: 'وتيرة الفرز الدوري لمنع الافتراس', labelEn: 'Mandatory Size Grading Interval', optimalRange: 'كل 4 – 6 أسابيع', criticalLimit: 'تفاوت طول > 30%', unit: 'أسابيع', noteAr: 'تباين الأحجام يؤدي لافتراس اليرقات الأكبر لليرقات الصغيرة.', noteEn: 'Without 4–6 week grading, fast-growing eels cannibalize smaller glass eels.' },
    ],
    economics: {
      cycleAr: '14 – 24 شهراً (من زريعة الزجاج 0.3 جم إلى 200–400 جم أو > 800 جم للتصدير)',
      cycleEn: '14–24 months (0.3g glass eel to 200–800g export grade)',
      mainCostDriverAr: 'الزريعة المرخصة وعلف البروتين البحري والتدفئة في RAS (65–75%)',
      mainCostDriverEn: 'Licensed seed/elvers, marine-protein feed, and RAS heating (65–75%)',
      yieldTargetAr: 'FCR 1.3 – 1.7 | سعر تصدير مرتفع جداً في أسواق البحر المتوسط وآسيا وأوروبا',
      yieldTargetEn: 'FCR 1.3–1.7; ultra-high export value in European & Mediterranean markets',
      marginTipAr: 'الالتزام بتراخيص الحصص (CITES/CNRDPA في الجزائر وتونس) وبيع الأنقليس حياً في خزانات مهوّاة يضمن أعلى سعر.',
      marginTipEn: 'Strict CITES/national quota traceability & live aerated transport unlock export pricing.',
    },
    references: ['FAO Anguilla anguilla Aquaculture Fact Sheet', 'CITES Appendix II & GFCM Eel Stock Management Regulations', 'CNRDPA — استزراع وصيد الأنقليس في السدود والبحيرات المغاربية (الطارف / إشكل)'],
  },
  catfish_clarias: {
    benchmarks: [
      { id: 'cf-dens', labelAr: 'كثافة الاستزراع في الأحواض الخرسانية/RAS', labelEn: 'Clarias High-Density Stocking', optimalRange: '40 – 100 (إلى 150 بالماء الجاري)', criticalLimit: 'NH₃ > 0.08 أو تفاوت أحجام', unit: 'سمكة / م³', noteAr: 'يتنفس الهواء الجوي عبر عضو شجيري؛ أخطر عامل لديه هو التفاوت الحجمي والافتراس.', noteEn: 'Accessory air-breathing organ allows high density; cannibalism is main risk.' },
      { id: 'cf-temp', labelAr: 'الحرارة المثلى للنمو', labelEn: 'Optimal Metabolic Temp', optimalRange: '26 – 30°م', criticalLimit: '< 18°م (توقف المناعة)', unit: '°C', noteAr: 'ينخفض التحويل تحت 22°م وتظهر بقع فطرية جلدية.', noteEn: 'Below 22°C immune response drops sharply.' },
      { id: 'cf-cp', labelAr: 'البروتين الغذائي للبادئ والتسمين', labelEn: 'Dietary Crude Protein', optimalRange: '40–42% (إصبعيات) ← 30–34% (تسمين)', criticalLimit: '< 26% CP', unit: '%', noteAr: 'يمكن دمج مسحوق ذباب الجندي الأسود BSF بنجاح بنسبة 20–30%.', noteEn: 'Tolerates 20–30% BSF larval meal substitution with strong FCR.' },
    ],
    economics: {
      cycleAr: '4.5 – 6 أشهر للوصول إلى وزن 800 – 1200 جم (أسرع سمك مياه عذبة)',
      cycleEn: '4.5–6 months to 800–1200 g (fastest-growing freshwater fish)',
      mainCostDriverAr: 'العلف العائم (65%) وتجديد المياه يومياً بنسبة 20–50% لمنع تعفن القاع',
      mainCostDriverEn: 'Floating feed (65%) and daily 20–50% water flush',
      yieldTargetAr: 'FCR 1.1 – 1.4 | إنتاجية تصل إلى 80–120 كجم/م³',
      yieldTargetEn: 'FCR 1.1–1.4; production up to 80–120 kg/m³',
      marginTipAr: 'الفرز كل 3 أسابيع والتدخين أو التقطيع فيليه يرفع القيمة التسويقية 60%.',
      marginTipEn: '3-weekly grading plus filleting or smoking increases retail margin by 60%.',
    },
    references: ['FAO Clarias gariepinus Technical Profile', 'WorldFish African Catfish Hatchery & Grow-Out Manual'],
  },
  pikeperch_trout: {
    benchmarks: [
      { id: 'pt-do', labelAr: 'الأكسجين المذاب الإلزامي (تراوت/ساندر)', labelEn: 'Mandatory Coldwater DO', optimalRange: '7.5 – 10.5', criticalLimit: '< 5.5 (اختناق سريع)', unit: 'mg/L', noteAr: 'الأسماك النهرية الباردة لا تحتمل انخفاض الأكسجين إطلاقاً.', noteEn: 'Salmonids and percids require ≥ 7.5 mg/L DO continuously.' },
      { id: 'pt-temp', labelAr: 'حرارة المياه للتراوت vs الساندر', labelEn: 'Water Temp: Trout vs Pikeperch', optimalRange: 'تراوت 12–16°م | ساندر 20–24°م', criticalLimit: 'تراوت > 21°م | ساندر > 28°م', unit: '°C', noteAr: 'لا يُزرع التراوت في الأحواض الدافئة إلا في المرتفعات أو الينابيع الباردة.', noteEn: 'Rainbow trout strictly requires spring/mountain cold water (< 18°C).' },
      { id: 'pt-cp', labelAr: 'نسبة البروتين والدهن', labelEn: 'High-Protein Carnivore Feed', optimalRange: '44–48% CP | 14–18% Lipid', criticalLimit: '< 40% CP', unit: '%', noteAr: 'يحتاج إلى أحماض دهنية أوميغا-3 (EPA/DHA) للحفاظ على صحة الكبد.', noteEn: 'Requires marine omega-3s (EPA/DHA) to avoid fatty liver.' },
    ],
    references: ['FAO Oncorhynchus mykiss & Sander lucioperca Manuals', 'CNRDPA — تربية الترويت والساندر في المياه القارية الجزائرية'],
  },
  marine_fishing: {
    benchmarks: [
      { id: 'mf-ice', labelAr: 'نسبة الثلج المجروش إلى السمك على القارب', labelEn: 'Onboard Flake Ice-to-Fish Ratio', optimalRange: '1 : 1 (أو 1.5 : 1 صيفاً)', criticalLimit: '< 0.5 : 1 (فساد هستامين)', unit: 'كجم ثلج : كجم سمك', noteAr: 'السمك الأزرق (السردين والتونة) ينتج الهستامين سريعاً إذا ارتفعت حرارته فوق 4°م.', noteEn: 'Scombroids (tuna/sardine) accumulate toxic histamine rapidly above 4°C.' },
      { id: 'mf-mesh', labelAr: 'مقاس عين الشبكة القانونية', labelEn: 'Legal Cod-End Mesh Size', optimalRange: '≥ 40 مم (مربع) أو ≥ 50 مم (معيني)', criticalLimit: 'صيد أسماك دون الطول الأول للتكاثر', unit: 'mm', noteAr: 'حماية الأمهات والصغار يضمن استدامة المصيدة وفق معايير GFCM.', noteEn: 'Protects juveniles until first spawning maturity under GFCM rules.' },
    ],
    economics: {
      cycleAr: 'رحلات يومية (12–24 ساعة صيد تقليدي) أو أسبوعية (سفن الجيب/الجر)',
      cycleEn: '12–24h coastal artisanal trips or multi-day purse-seine/trawl voyages',
      mainCostDriverAr: 'الوقود البحري (35–50%) والثلج وصيانة الشباك والمحرك (20%)',
      mainCostDriverEn: 'Marine diesel (35–50%) and ice/gear maintenance (20%)',
      yieldTargetAr: 'خفض فاقد ما بعد الصيد من 20% إلى < 3% يرفع العائد الصافي مباشرة',
      yieldTargetEn: 'Cutting post-catch spoilage from 20% to < 3% boosts net boat share',
      marginTipAr: 'استخدام الصناديق المعزولة والبيع المباشر المصنف (A/B) يحقق أسعاراً أعلى بـ 35%.',
      marginTipEn: 'Insulated boxes + onboard grade sorting (A/B) improves dockside price 35%.',
    },
    references: ['FAO Code of Conduct for Responsible Fisheries', 'GFCM Mediterranean Minimum Conservation Reference Sizes', 'CNRDPA Marine Stock & Gear Regulations'],
  },
  inland_fishing: {
    benchmarks: [
      { id: 'if-cpue', labelAr: 'الجهد الصيدي المستدام (CPUE) وفترات الراحة', labelEn: 'Sustainable CPUE & Closed Spawning Season', optimalRange: 'منع الصيد فترة التبويض (ربيع/شتاء)', criticalLimit: 'صيد مستمر خلال التكاثر', unit: 'كجم / شباك / يوم', noteAr: 'حظر الشباك الخيشومية الضيقة وقت التكاثر يرفع مخزون السدود 40% خلال موسمين.', noteEn: 'Closed spawning windows and minimum mesh sizes rebuild dam stocks by 40%.' },
      { id: 'if-cold', labelAr: 'زمن النقل للتبريد بعد الرفع من السد', labelEn: 'Time-to-Chill After Landing', optimalRange: '< 20 دقيقة إلى 0–2°م', criticalLimit: '> 60 دقيقة بدون ثلج', unit: 'دقيقة', noteAr: 'سمك السدود حساس للطعم الطيني إذا لم يُطهر في ماء جارٍ نظيف.', noteEn: 'Purging live catch in clean aerated flow removes muddy geosmin off-flavors.' },
    ],
    references: ['FAO Inland Fisheries Management Guidelines', 'CNRDPA — الصيد القاري في السدود والبحيرات الجزائرية'],
  },
  aquaponics: {
    benchmarks: [
      { id: 'ap-ratio', labelAr: 'معدل تغذية الأسماك لتغذية النبات (FPR)', labelEn: 'Feed Rate Ratio (Fish Feed to Plant Area)', optimalRange: '40–50 (ورقيات) | 60–100 (مثمرات)', criticalLimit: '< 25 (شحوب) أو > 120 (حرق أمونيوم)', unit: 'جم علف/م² نبات/يوم', noteAr: 'معدل 50 جم علف/يوم يغذي ~1 م² من الخس بكفاءة كاملة.', noteEn: 'UVI benchmark: 50g feed/day sustains ~1 m² leafy greens; 80g/m² fruiting.' },
      { id: 'ap-ph', labelAr: 'حموضة التسوية الثلاثية (سمك + بكتيريا + نبات)', labelEn: 'Compromise Ecosystem pH', optimalRange: '6.8 – 7.0', criticalLimit: '< 6.2 (توقف النترتة) أو > 7.6 (قفل حديد)', unit: 'pH', noteAr: 'أهم رقم في الأكوابونيك؛ يتم تعديله بهيدروكسيد الكالسيوم أو البوتاسيوم.', noteEn: 'Golden compromise between fish (7.5), nitrifiers (7.5), and plants (6.0).' },
      { id: 'ap-do', labelAr: 'الأكسجين في حوض الأسماك والمرشح الحيوي', labelEn: 'Tank & Biofilter DO', optimalRange: '> 6.0', criticalLimit: '< 4.0', unit: 'mg/L', noteAr: 'بكتيريا النترتة تستهلك كمية ضخمة من الأكسجين لتحويل الأمونيا لنترات.', noteEn: 'Nitrifying bacteria consume heavy oxygen loads to convert NH₃ to NO₃⁻.' },
    ],
    references: ['FAO Small-Scale Aquaponic Food Production (Technical Paper 589)', 'University of the Virgin Islands (UVI) Aquaponics Standard'],
  },
  dairy_cow: {
    benchmarks: [
      { id: 'dc-ndf', labelAr: 'الألياف المتعادلة (NDF) وموازنة الأمعاء', labelEn: 'Forage NDF & Effective Fiber', optimalRange: '28% – 34% من المادة الجافة (DM)', criticalLimit: '< 25% (حماض حاد وعرج)', unit: '% DM', noteAr: 'تجنب طحن التبن ناعماً؛ طول التقطيع 2–4 سم ينشط الاجترار وإنتاج الدهن.', noteEn: 'Minimum 28% NDF with 2–4 cm chop length sustains rumination & milk fat.' },
      { id: 'dc-dmi', labelAr: 'المأكول اليومي من المادة الجافة (DMI)', labelEn: 'Dry Matter Intake (DMI)', optimalRange: '3.2% – 4.0% من الوزن الحي', criticalLimit: '< 2.6% بعد الولادة', unit: '% وزن حي', noteAr: 'كل 1 كجم مادة جافة متوازنة ينتج قرابة 1.4–1.6 لتر حليب.', noteEn: 'Target 20–24 kg DMI for high-yielding 650 kg Holstein cows.' },
      { id: 'dc-scc', labelAr: 'عدد الخلايا الجسدية للحليب (التهاب الضرع)', labelEn: 'Milk Somatic Cell Count (SCC)', optimalRange: '< 200,000', criticalLimit: '> 400,000', unit: 'cells/mL', noteAr: 'اختبار كاليفورنيا الأسبوعي يكشف التهاب الضرع تحت السريري مبكراً.', noteEn: 'Weekly CMT screening preserves yield and cheese coagulation quality.' },
    ],
    references: ['NASEM / NRC (2021) Nutrient Requirements of Dairy Cattle', 'ITELV — المرجع الوطني لتربية أبقار الحليب في الجزائر'],
  },
  sheep: {
    benchmarks: [
      { id: 'sh-fl', labelAr: 'التدفيع الغذائي قبل التزاوج (Flushing)', labelEn: 'Pre-Mating Flushing Gain', optimalRange: '+15 – 20% طاقة لمدة 21 يوماً', criticalLimit: 'نقص الطاقة وقت التلقيح', unit: 'نسبة التوائم +25%', noteAr: 'يرفع نسبة التوائم من 1.15 إلى 1.45 حمل لكل نعجة.', noteEn: 'Stepping up grain 3 wks pre-tupping raises lambing prolificacy 20–30%.' },
      { id: 'sh-et', labelAr: 'الوقاية من التسمم المعوي (Enterotoxemia)', labelEn: 'Clostridial Vaccination Schedule', optimalRange: 'تطعيم قبل رفع المركزات بـ 15 يوماً', criticalLimit: 'التحول المفاجئ للشعير الكثيف', unit: 'جرعة + تنشيط', noteAr: 'أكبر قاتل مفاجئ للخراف في مرحلة التسمين المكثف.', noteEn: 'Vaccinate 15 days prior to intensive concentrate transition.' },
    ],
    references: ['NRC (2007) Nutrient Requirements of Small Ruminants', 'ITELV — تغذية الأغنام والماعز وتثمين السلالات المحلية (أولاد جلال/الحمرا/الدمان)'],
  },
  natural_fertilizers: {
    benchmarks: [
      { id: 'nf-jms', labelAr: 'مؤشر نجاح محلول الكائنات الدقيقة (JMS/JADAM)', labelEn: 'JADAM JMS Microbial Bloom', optimalRange: 'رغوة كثيفة 24–48 ساعة (22–30°م)', criticalLimit: 'رائحة تعفن حادة بعد 72 ساعة', unit: 'ساعة / °C', noteAr: 'ملح بحري خشن 0.1% + بطاطس مسلوقة + تربة غابية/أوراق متحللة في برميل.', noteEn: 'MindLuster / JADAM standard: 1% boiled potato/starch + 0.1% sea salt + leaf mold.' },
      { id: 'nf-cn', labelAr: 'نسبة الكربون إلى النيتروجين في الكمبوست', labelEn: 'Thermophilic Compost C:N & Temp', optimalRange: 'C:N 25–30:1 | 55–65°م', criticalLimit: '< 45°م (لا يقتل البذور) أو > 70°م', unit: 'C:N & °C', noteAr: 'الحفاظ على 55–65°م لمدة 3–5 أيام يقضي على بذور الأعشاب والممرضات.', noteEn: 'Maintaining 55–65°C core temp for 3–5 days sanitizes weed seeds & pathogens.' },
      { id: 'nf-js', labelAr: 'تركيز كبريت JADAM السائل (JS)', labelEn: 'JADAM Sulfur (JS) Dilution Rate', optimalRange: '1.5 – 2.5 مل/لتر ماء (رش ورقي)', criticalLimit: '> 5 مل/لتر (حرق أوراق)', unit: 'mL / L', noteAr: 'يُخفف في ماء قليل الملوحة (EC < 0.5) لعدم إبطال مفعول الصابون المبلل JWA.', noteEn: 'Always dilute in soft water (< 0.5 mS/cm) paired with JWA natural surfactant.' },
    ],
    references: ['Youngsang Cho — JADAM Organic Farming (MindLuster & Korean Natural Farming)', 'FAO On-Farm Composting Methods (Technical Paper)'],
  },
  planting_calendar: {
    benchmarks: [
      { id: 'pc-soil', labelAr: 'حرارة التربة الصغرى للإنبات الآمن', labelEn: 'Minimum Soil Temp for Germination', optimalRange: 'قمح/فول 8–12°م | طماطم 16°م | ذرة/بطيخ 20°م', criticalLimit: 'الزراعة في تربة < الحد الأدنى', unit: '°C (عمق 10 سم)', noteAr: 'تاريخ الزراعة مرتبط بحرارة التربة والمناخ المحلي (ساحلي/سهوب/صحراوي) وليس بالشهر وحده.', noteEn: 'Soil temperature at 10 cm dictates safe seeding far better than calendar month.' },
      { id: 'pc-gdd', labelAr: 'تعديل الإقليم المناخي', labelEn: 'Climate Zone Offset Adjustment', optimalRange: 'تعديل ±25 إلى ±45 يوماً بين الساحل والصحراء', criticalLimit: 'تطبيق جدول الساحل على الهضاب العليا', unit: 'أيام', noteAr: 'الزراعة الصحراوية المبكرة (أدرار/بسكرة/وادي سوف) تسبق الشمال بـ 4–6 أسابيع.', noteEn: 'Saharan regions precede northern highlands by 4–6 weeks for warm-season crops.' },
    ],
    references: ['ITCMI / ITGC / ITDAS Regional Cropping Calendars', 'FAO Agro-Ecological Zoning & CropWat'],
  },
  modern_irrigation: {
    benchmarks: [
      { id: 'mi-eff', labelAr: 'كفاءة توصيل الري (تنقيط vs غمر)', labelEn: 'Application Efficiency by System', optimalRange: 'تنقيط 90–95% | رش محوري 80% | غمر 45–55%', criticalLimit: 'تفاوت ضغط > 15% بين أول الخط وآخره', unit: '%', noteAr: 'توحيد التصريف (EU > 90%) عبر منقطات التعويض الذاتي للضغط (PC).', noteEn: 'Target Emission Uniformity (EU) > 90% with Pressure-Compensating emitters.' },
      { id: 'mi-bar', labelAr: 'ضغط التشغيل الاسمي لنقاطات التنقيط', labelEn: 'Nominal Drip Lateral Pressure', optimalRange: '1.0 – 1.5 بار (10–15 متر ماء)', criticalLimit: '< 0.6 بار أو > 2.5 بار', unit: 'Bar', noteAr: 'الضغط الزائد يمزق خراطيم الـ PE ويدمر انتظام توزيع السماد.', noteEn: 'Excess pressure bursts thin-wall drip tape; low pressure starves tail ends.' },
    ],
    references: ['FAO Irrigation & Drainage Paper 56 (ET₀ Penman-Monteith)', 'ASABE Precision Drip Design Standards'],
  },
  livestock_beekeeping_hub: {
    benchmarks: [
      { id: 'lb-bio', labelAr: 'بروتوكول التنظيف والتطهير (All-In / All-Out)', labelEn: 'Downtime & Sanitization Protocol', optimalRange: '10–14 يوماً جفاف + تطهير مزدوج', criticalLimit: 'خلط أعمار متباينة في نفس الحظيرة', unit: 'أيام راحة', noteAr: 'تطبيق نظام الدفعة الواحدة يقطع دورة الأمراض المزمنة بنسبة 80%.', noteEn: 'Single-age All-In/All-Out houses cut chronic respiratory outbreaks by 80%.' },
      { id: 'lb-nutr', labelAr: 'استقرار العليقة وتدرج الانتقال الغذائي', labelEn: 'Ration Transition Period', optimalRange: '7 – 14 يوماً تدرج للمجترات', criticalLimit: 'تغيير العلف في يوم واحد', unit: 'أيام', noteAr: 'ميكروبات الكرش تحتاج 10–14 يوماً للتأقلم مع أي مكون جديد كالشعير أو السيلاج.', noteEn: 'Rumen flora requires 10–14 days to adapt safely to grain or silage shifts.' },
    ],
    references: ['MindLuster Poultry & Livestock Nutrition & Biosecurity Curriculum', 'ITELV & FAO Good Animal Husbandry Practices'],
  },
  farm_equipment: {
    benchmarks: [
      { id: 'fe-oil', labelAr: 'فترات صيانة الجرار ومضخات الرش', labelEn: 'Tractor Oil & Sprayer Calibration Cycle', optimalRange: 'زيت محرك كل 200–250 ساعة | فلاتر هواء 100 ساعة', criticalLimit: '> 400 ساعة دون تغيير زيت', unit: 'ساعة عمل', noteAr: 'إهمال فلتر الهواء في المناطق الترابية يتلف أسطوانات المحرك خلال موسم واحد.', noteEn: 'Clogged air filters in dusty tillage cut diesel engine life dramatically.' },
      { id: 'fe-cal', labelAr: 'اختبار معايرة مرش المبيدات (حجم/هكتار)', labelEn: 'Boom Sprayer Nozzle Tolerance', optimalRange: '±5% بين كل الفوهات', criticalLimit: 'تفاوت > 10% (استبدال فوري)', unit: '% تدفق', noteAr: 'قياس تصريف كل فوهة بدلو لمدة 60 ثانية قبل كل موسم رش.', noteEn: 'Bucket-test each nozzle for 60s; replace tips exceeding ±10% rated L/min.' },
    ],
    references: ['MindLuster Farm Equipment & Machinery Management', 'ASABE Agricultural Machinery Maintenance Standards'],
  },
  plant_pathology: {
    benchmarks: [
      { id: 'pp-ipm', labelAr: 'عتبة التدخل الاقتصادي للآفة (ETL)', labelEn: 'Economic Threshold Level (ETL)', optimalRange: 'التدخل عند بلوغ العتبة وليس بالرش الأعمى', criticalLimit: 'رش وقائي أسبوعي بلا رصد (مقاومة حشرية)', unit: 'آفة / ورقة / مصيدة', noteAr: 'مثال: 5–10 حشرات ترِبس/زهرة أو رصد ذبابة بيضاء في المصائد الصفراء.', noteEn: 'Spray only once pest count hits Economic Threshold; rotate FRAC/IRAC modes.' },
      { id: 'pp-phi', labelAr: 'فترة ما قبل الحصاد (PHI) ومعايرة pH الرش', labelEn: 'Spray Water pH & Pre-Harvest Interval', optimalRange: 'pH محلول الرش 5.5 – 6.5 | الالتزام بـ 100% PHI', criticalLimit: 'رش في مياه قلوية > 8.0 (تحلل المبيد)', unit: 'pH & أيام', noteAr: 'المياه القلوية تكسر العديد من المبيدات الحيوية والفوسفورية في الخزان خلال ساعة.', noteEn: 'Alkaline spray water (> 8.0) hydrolyzes actives rapidly; buffer to pH 6.0.' },
    ],
    references: ['FAO Integrated Pest Management (IPM) & Pesticide Resistance Action (FRAC/IRAC)', 'EPPO Diagnostic Protocols & ITCMI Plant Protection Guides'],
  },
  agri_extension: {
    benchmarks: [
      { id: 'ae-kpi', labelAr: 'مؤشرات الأداء الفني والمالي السنوية', labelEn: 'Annual Farm Technical-Economic KPIs', optimalRange: 'مقارنة 100% دفاتر الحقل بالموازنة', criticalLimit: 'غياب السجلات (إدارة عشوائية)', unit: 'نسبة تغطية', noteAr: 'تطبيق 3 دورات إرشادية سريعة يرفع جودة القرار الاستثماري بنسبة 40%.', noteEn: 'Structured extension audits lift seasonal capital efficiency up to 40%.' },
      { id: 'ae-wp', labelAr: 'إنتاجية المياه الزراعية (Water Productivity)', labelEn: 'Agricultural Water Productivity', optimalRange: 'زيادة المحصول/م³ بمقدار +25% سنوياً', criticalLimit: 'ري بالغمر وهدر > 45%', unit: 'كجم / م³', noteAr: 'مراقبة العائد الصافي مقابل كل متر مكعب ماء تضمن استدامة المزرعة في المواسم الجافة.', noteEn: 'Tracking kg/m³ pumped secures profitability across dry-year pumping limits.' },
    ],
    references: ['FAO Agricultural Extension & Advisory Services Manuals', 'Access Agriculture & AOAD Arab Extension Guides', 'ITCMI / ITGC / ITELV National Field Advisory Bulletins'],
  },
  agri_news_quiz: {
    benchmarks: [
      { id: 'aqz-sc', labelAr: 'معيار الإتقان المعرفي لمدير المشروع', labelEn: 'Project Manager Competency Score', optimalRange: '≥ 80% في الاختبارات الميدانية', criticalLimit: '< 60% قبل إطلاق رأس المال', unit: '%', noteAr: 'اختبر معلوماتك في الري، التغذية، والأمراض قبل الشروع في الاستثمار الفعلي.', noteEn: 'Validate core agronomy/vet proficiency above 80% prior to capital deployment.' },
      { id: 'aqz-upd', labelAr: 'تواتر التحديث المعرفي والمناخي', labelEn: 'Seasonal Knowledge & Pest Alert Sync', optimalRange: 'مراجعة أسبوعية للتنبيهات والأسعار', criticalLimit: '> 30 يوماً دون متابعة', unit: 'أيام', noteAr: 'الاطلاع المستمر على إنذارات الآفات والمناخ يمنع المفاجآت السعرية أو الوبائية.', noteEn: 'Weekly tracking of pest/weather alerts prevents sudden crop or market shocks.' },
    ],
    references: ['FAO Knowledge Repository & AOAD Agricultural Bulletins', 'MindLuster Agronomy, Aquaculture & Farm Business Assessments'],
  },
};

function generateSpeciesSmartBenchmarks(course: IconCourse): ScientificBenchmark[] {
  const base = CATEGORY_BLUEPRINTS[course.category] || CATEGORY_BLUEPRINTS.agro;
  const override = ICON_OVERRIDES[course.iconId];
  if (override?.benchmarks) return override.benchmarks;

  const id = course.iconId;
  if (id === 'tilapia' || id === 'carp' || id === 'seabass') {
    return [
      { id: `${id}-do`, labelAr: 'الأكسجين المذاب (DO)', labelEn: 'Dissolved Oxygen (DO)', optimalRange: id === 'seabass' ? '6.0 – 8.5' : '5.0 – 8.0', criticalLimit: '< 3.0', unit: 'mg/L', noteAr: 'التهوية المستمرة تحافظ على معامل تحويل منخفض.', noteEn: 'Continuous aeration keeps eFCR optimal.' },
      { id: `${id}-cp`, labelAr: 'البروتين الغذائي للبادئ والتسمين', labelEn: 'Starter to Grower Protein', optimalRange: id === 'seabass' ? '45% ← 42%' : id === 'tilapia' ? '36% ← 28%' : '32% ← 24%', criticalLimit: '< 22% (تدهور النمو)', unit: '% CP', noteAr: 'استخدام علف عائم مقذوف Extruded يخفض الفاقد.', noteEn: 'Floating extruded feed slashes waste.' },
      { id: `${id}-temp`, labelAr: 'الحرارة المثلى للنمو', labelEn: 'Thermal Growth Optimum', optimalRange: id === 'seabass' ? '20 – 25°م' : '25 – 29°م', criticalLimit: id === 'tilapia' ? '< 14°م (نفوق)' : '> 31°م', unit: '°C', noteAr: 'تحت 18°م في البلطي تقل الشهية ويجب خفض الوجبة 60%.', noteEn: 'Adjust feeding rate strictly by water temp.' },
    ];
  }
  if (id === 'hydraulic_ram_pump') {
    return [
      { id: 'hrp-ratio', labelAr: 'نسبة الرفع إلى الهبوط (Head Ratio)', labelEn: 'Delivery-to-Fall Head Ratio', optimalRange: '1 : 4 إلى 1 : 10', criticalLimit: '> 1 : 20 (انخفاض الكفاءة)', unit: 'م هبوط : م رفع', noteAr: 'كل 1 متر سقوط مائي يرفع حتى 7–10 أمتار عمودياً دون وقود.', noteEn: '1 m drive fall pumps reliably 7–10 m vertical without external power.' },
      { id: 'hrp-pipe', labelAr: 'طول أنبوب التغذية الصلب (Drive Pipe)', labelEn: 'Drive Pipe Length Rule', optimalRange: '5× إلى 10× ارتفاع السقوط (حديد مجلفن)', criticalLimit: 'استخدام أنبوب مرن PVC (يمتص الصدمة)', unit: 'متر', noteAr: 'الأنبوب المرن يمتص موجة الصدمة الهيدروليكية ويفشل المضخة.', noteEn: 'Drive pipe must be rigid galvanized steel/HDPE; flexible hose kills hammer.' },
    ];
  }
  if (id === 'vortex_cold_room' || id === 'evaporative_cooler' || id === 'vortex_hybrid_plant') {
    return [
      { id: `${id}-dt`, labelAr: 'الانخفاض الحراري الفعال (ΔT)', labelEn: 'Cooling Differential (ΔT)', optimalRange: id === 'evaporative_cooler' ? '8 – 14°م (بجفاف الهواء)' : 'تخزين 2 – 6°م', criticalLimit: 'رطوبة خارجية > 75% (للمبرد التبخيري)', unit: '°C', noteAr: 'العزل الجيد وسد تسريبات الهواء يضاعف فترة حفظ المحاصيل والحليب 3–5 مرات.', noteEn: 'Vapor-sealed insulation multiplies crop & milk shelf-life 3x–5x.' },
      { id: `${id}-rh`, labelAr: 'الرطوبة النسبية داخل الحفظ', labelEn: 'Cold Storage Humidity', optimalRange: '85% – 95% (خضار) | 75% (تمر/أجبان)', criticalLimit: '< 65% (ذبول وانكماش)', unit: '% RH', noteAr: 'حفظ الرطوبة يمنع فقدان وزن الخضروات بالبخر.', noteEn: 'High chamber RH prevents produce weight shrinkage.' },
    ];
  }
  if (id === 'thermal_egg_incubator' || id === 'poultry_hatchery') {
    return [
      { id: `${id}-temp`, labelAr: 'حرارة التحضين والفقس الدقيقة', labelEn: 'Setter & Hatcher Temperature', optimalRange: '37.7°م (أيام 1–18) ← 37.2°م (19–21)', criticalLimit: '< 36.5°م أو > 38.8°م (تشوهات/نفوق)', unit: '°C', noteAr: 'خطأ 0.5°م لمدة يوم كامل يدمر نسبة الفقس بنسبة 25%.', noteEn: '±0.5°C drift over 24h cuts hatchability by 25%.' },
      { id: `${id}-rh`, labelAr: 'الرطوبة وفقدان وزن البيضة', labelEn: 'Humidity & Egg Weight Loss', optimalRange: '52–55% (أول 18 يوم) ← 68–75% (أيام الفقس)', criticalLimit: 'فقد وزن خارج 11% – 13%', unit: '% RH', noteAr: 'التقليب 5–8 مرات يومياً حتى اليوم 18 ثم التوقف بالفقاسة.', noteEn: 'Turn eggs 5–8x/day until Day 18; stop turning on transfer to hatcher.' },
    ];
  }
  if (id === 'biogas_biofertilizer' || id === 'animal_manure_fertilizer') {
    return [
      { id: `${id}-cn`, labelAr: 'نسبة C:N وتخفيف الماء بالروث', labelEn: 'C:N Ratio & Slurry Dilution', optimalRange: 'C:N 25–30:1 | تخفيف 1 روث : 1 ماء (8–10% جوامد)', criticalLimit: 'تكتل جامد أو زيادة أمونيا زرق الدواجن (> 30%)', unit: 'نسبة', noteAr: 'الحرارة المثلى للهضم اللاهوائي (الميزوفيلي) هي 35–37°م.', noteEn: 'Mesophilic digestion peaks at 35–37°C with neutral pH 6.8–7.4.' },
      { id: `${id}-ch4`, labelAr: 'جودة الغاز الحيوي والسماد الناتج', labelEn: 'Biogas Methane % & Digestate', optimalRange: '55% – 68% CH₄ (ميثان)', criticalLimit: '< 45% (غير قابل للاشتعال)', unit: '% CH₄', noteAr: 'نزع غاز كبريتيد الهيدروجين H₂S ببرادة الحديد يحمي الموقد والمحرك.', noteEn: 'Iron-wool H₂S scrubber prevents corrosion of burners and generators.' },
    ];
  }
  if (id === 'charcoal_all_methods') {
    return [
      { id: 'chr-temp', labelAr: 'درجة حرارة التفحيم / البايوشار', labelEn: 'Pyrolysis / Biochar Temp', optimalRange: '400 – 550°م (لاحتراق نظيف بدون رماد)', criticalLimit: '> 650°م مع أكسجين زائد (يتحول لرماد)', unit: '°C', noteAr: 'تفحيم المعوجات المغلقة (Retort) يحرق الدخان ويزيد المردود إلى 30–35%.', noteEn: 'Closed retort kilns burn syngas smoke cleanly and lift yield to 30–35%.' },
      { id: 'chr-moist', labelAr: 'رطوبة الخشب أو قشور الزيتون الأولية', labelEn: 'Feedstock Pre-Dry Moisture', optimalRange: '< 15% – 18%', criticalLimit: '> 28% (طاقة مهدورة ودخان)', unit: '%', noteAr: 'تجفيف الخشب مسبقاً يضاعف إنتاجية الفحم ويقلل وقت الدورة للنصف.', noteEn: 'Air-drying feedstock below 18% moisture halves cycle time and boosts carbon density.' },
    ];
  }
  if (id === 'vinegar_probiotic_em' || id === 'fish_amino_acid') {
    return [
      { id: `${id}-ph`, labelAr: 'حموضة التخمر الناجح والنضج', labelEn: 'Fermentation Acidification & Maturity', optimalRange: id === 'vinegar_probiotic_em' ? 'pH 3.2 – 3.8 (خل/EM1)' : 'تخمر لاهوائي 1:1 مع دبس السكر 60 يوماً', criticalLimit: 'pH > 4.5 مع تعفن نشادري كريه', unit: 'pH / أيام', noteAr: 'الرائحة يجب أن تكون حمضية حلوة تشبه التخليل، وليست رائحة جيفة.', noteEn: 'Healthy ferment smells sweet-sour, never putrid; seal tightly or vent via airlock.' },
      { id: `${id}-dil`, labelAr: 'معامل التخفيف في الرش الأرضي والورقي', labelEn: 'Field Application Dilution', optimalRange: '1 : 500 إلى 1 : 1000 (FAA) | 1 : 200 (EM1)', criticalLimit: 'أعلى من 1 : 100 (إجهاد ملحي/حمضي)', unit: 'نسبة تخفيف', noteAr: 'سماد الأحماض الأمينية للسمك غني بالنيتروجين للنمو الخضري المبكر.', noteEn: 'Fish Amino Acid (FAA) fuels vegetative leaf growth cleanly when diluted 1:500–1:1000.' },
    ];
  }
  return base.benchmarks;
}

export function getCourseProjectBlueprint(course: IconCourse): CourseProjectBlueprint {
  const base = CATEGORY_BLUEPRINTS[course.category] || CATEGORY_BLUEPRINTS.agro;
  const override = ICON_OVERRIDES[course.iconId];

  return {
    benchmarks: course.scientificBenchmarks ?? generateSpeciesSmartBenchmarks(course),
    checklist: course.projectChecklist ?? override?.checklist ?? base.checklist,
    diagnostics: course.riskDiagnostics ?? override?.diagnostics ?? base.diagnostics,
    economics: course.economicsSummary ?? override?.economics ?? base.economics,
    references: course.scientificReferences ?? override?.references ?? base.references,
  };
}
