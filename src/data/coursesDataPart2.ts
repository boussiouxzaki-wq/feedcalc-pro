import { IconCourse } from './coursesDataPart1';

export const COURSES_PART_2: IconCourse[] = [
  {
    iconId: 'azolla',
    category: 'crops',
    emoji: '🌿',
    levelAr: 'مبتدئ ← متوسط',
    levelEn: 'Beginner → Intermediate',
    durationMinutes: 45,
    learnAnythingSlug: 'botany',
    learnAnythingTitleEn: 'Botany & Aquatic Bio-Fodder',
    titleAr: 'دورة زراعة الأزولا كعلف بروتيني مجاني متجدد',
    titleEn: 'Azolla Cultivation: Symbiotic Nitrogen & Daily Harvesting',
    summaryAr: 'إنتاج أرخص مصدر بروتين (24-30% بروتين خام) في أحواض ضحلة دون أرض زراعية: تحضير الحوض، التسميد الفوسفاتي، والحصاد اليومي المتجدد.',
    summaryEn: 'Grow 24-30% protein floating fern biomass doubling every 3-5 days in shallow lined ponds.',
    prerequisitesAr: ['العلاقة التكافلية للأزولا مع بكتيريا Anabaena المثبتة للنيتروجين', 'الظل الجزئي وحفظ الحوض'],
    prerequisitesEn: ['Anabaena azollae nitrogen symbiosis', 'Shallow pond shade management'],
    conceptNodes: [
      { id: 'az-1', labelAr: 'تصميم حوض الأزولا الضحل', labelEn: 'Shallow Pond Design (15-20 cm)', tagAr: 'إنشاء', tagEn: 'Setup', learnAnythingTopic: 'engineering' },
      { id: 'az-2', labelAr: 'عنصر الفوسفور وتثبيت الأزوت', labelEn: 'Phosphorus & N-Fixation', tagAr: 'تسميد', tagEn: 'Nutrients', learnAnythingTopic: 'chemistry' },
      { id: 'az-3', labelAr: 'معدل التضاعف والحصاد 30%', labelEn: '30% Daily Sustainable Harvest', tagAr: 'حصاد', tagEn: 'Harvest', learnAnythingTopic: 'biology' },
      { id: 'az-4', labelAr: 'تغذية الدواجن والبط والبلطي', labelEn: 'Poultry, Tilapia & Cattle Integration', tagAr: 'تغذية', tagEn: 'Feed Use', learnAnythingTopic: 'nutrition' },
    ],
    modules: [
      {
        id: 'azolla-m1',
        titleAr: 'بناء الحوض المثالي وتعديل التربة والماء',
        titleEn: 'Pond Construction, Soil Base & Shade',
        durationMin: 12,
        objectiveAr: 'تجهيز بيئة مائية بعمق 15-20 سم وpH 6.0-7.2 محمية من الشمس الحارقة.',
        objectiveEn: 'Build a 15-20 cm pond lined safely with 50% shade cloth.',
        keyPointsAr: [
          'أضف طبقة طينية خصبة بسمك 5 سم أو ماء برك سمكية في القاع لإمداد الأملاح الدقيقة.',
          'استعمل شبكة تظليل (Shade Net 50%) لأن أشعة الشمس الحارقة فوق 35°م تصبغ الأزولا باللون الأحمر وتوقف نموها.',
          'بذرة البداية: 250-350 غرام أزولا نضرة لكل 1 متر مربع من سطح الماء.'
        ],
        keyPointsEn: [
          'Add a thin 5 cm fertile soil layer or use nutrient-rich aquaculture effluent.',
          'Install 50% shade cloth; intense heat (>35°C) turns Azolla red and stalls growth.',
          'Seed pond with 250-350 g fresh Azolla per square meter.'
        ],
        exerciseAr: 'شغّل حاسبة الأزولا بمساحة أحواضك وتعرّف على الإنتاج اليومي المتوقع بالكيلو.',
        exerciseEn: 'Enter your Azolla pond area in Smart Feed Calculator to calculate sustainable daily harvest.'
      },
      {
        id: 'azolla-m2',
        titleAr: 'سر التضاعف السريع: السوبر فوسفات وزبل الماشية المتحلل',
        titleEn: 'Phosphorus Boosting Without Nitrogen Overload',
        durationMin: 11,
        objectiveAr: 'تضاعف الكتلة كل 3-4 أيام دون تحفّز الطحالب الخضراء المنافسة.',
        objectiveEn: 'Double biomass every 3-4 days using phosphorus rather than excess nitrogen.',
        keyPointsAr: [
          'الأزولا تصنع النيتروجين بنفسها من الجو، لذا عنصرها المحدد للنمو هو الفوسفور (سوبر فوسفات 20 جم/10 م² أسبوعياً).',
          'إضافة مستخلص روث أبقار قديم متحلل بانتظام تمنع اصفرار الأوراق ونقص الحديد.',
          'البياض الطحيني أو تحول اللون للبني دليل ارتفاع حرارة الماء أو تزاحم السطح.'
        ],
        keyPointsEn: [
          'Azolla fixes its own atmospheric N; weekly superphosphate (2 g/m²) drives rapid fronds.',
          'Micro-dosing aged cow dung slurry supplies trace iron and micronutrients.',
          'Thin mats promptly whenever fronds overlap vertically to prevent browning.'
        ],
        exerciseAr: 'تحقق من نسب البروتين والألياف للأزولا الخضراء vs المجففة في الحاسبة.',
        exerciseEn: 'Compare fresh vs dried Azolla nutrient values in Smart Feed Calculator.'
      },
      {
        id: 'azolla-m3',
        titleAr: 'قاعدة حصاد الثلث يومياً والغسل',
        titleEn: 'Daily 25-35% Harvest & Fresh Rinse',
        durationMin: 11,
        objectiveAr: 'حصد ما لا يتجاوز ثلث الحوض يومياً ليبقى النمو أسياً ومتجدداً للأبد.',
        objectiveEn: 'Skim 25-35% of surface cover daily to keep exponential growth uninterrupted.',
        keyPointsAr: [
          'بمجرد تغطية الحوض 100%، اقطف بمصفاة 25-35% يومياً فقط؛ ترك التكدس يخنق الطبقة السفلية.',
          'اغسل الأزولا المحصودة بماء عذب دقيقة واحدة لإزالة رائحة الروث قبل تقديمها للدواجن.',
          'ينتج كل متر مربع واحد ~200 إلى 350 غرام أزولا خضراء يومياً بانتظام.'
        ],
        keyPointsEn: [
          'Once 100% surface coverage is reached, harvest 25-35% daily with a perforated scoop.',
          'Rinse harvested Azolla briefly in clean water to remove earthy odors before feeding poultry.',
          'One square meter consistently yields 200-350 g of fresh protein biomass per day.'
        ],
        exerciseAr: 'احسب كم كيس علف تجاري توفره مزرعة أزولا 100 م² شهرياً.',
        exerciseEn: 'Estimate 30-day savings from integrating Azolla into poultry or fish diets.'
      },
      {
        id: 'azolla-m4',
        titleAr: 'نسب الدمج الآمنة في أعلاف الطيور والأسماك والمواشي',
        titleEn: 'Safe Inclusion Rates by Species',
        durationMin: 11,
        objectiveAr: 'توفير 15-30% من فاتورة العلف دون إضعاف الطاقة الأيضية.',
        objectiveEn: 'Replace 15-30% of commercial protein feeds safely without diluting energy.',
        keyPointsAr: [
          'البط والإوز والبلطي: تتحمل حتى 25-40% من الحصة الغذائية خضراء مباشرة.',
          'دجاج البياض والتسمين: استبدال 10-15% (جافة أو طازجة) يلون صفار البيض بالأحمر الذهبي الطبيعي.',
          'الأبقار والأغنام: خلط 1.5-2 كجم أزولا طازجة يومياً لكل بقرة يرفع إنتاج الحليب.'
        ],
        keyPointsEn: [
          'Ducks, geese, and tilapia readily accept 25-40% fresh Azolla supplementation.',
          'Broilers/Layers thrive with 10-15% replacement, enhancing deep golden yolk pigmentation.',
          'Dairy cows fed 1.5-2 kg fresh Azolla daily show boosted milk yield and fat.'
        ],
        exerciseAr: 'شغّل حاسبة البلطي أو دجاج البيض واجمع حصتها مع إنتاج حوض الأزولا.',
        exerciseEn: 'Pair Azolla daily output with your Tilapia or Layer feed ration calculation.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما العنصر الغذائي الأساسي الذي يدفع نمو الأزولا وتضاعفها الأسبوعي؟',
        questionEn: 'Which nutrient is the primary growth-limiting driver for Azolla?',
        optionsAr: ['الفوسفور (P)', 'الكالسيوم فقط', 'السكر'],
        optionsEn: ['Phosphorus (P)', 'Calcium only', 'Sugar'],
        correctIndex: 0,
        explanationAr: 'الأزولا تثبت النيتروجين الجوي عبر بكتيريا Anabaena، لكنها تعتمد بشدة على الفوسفور لمضاعفة نموها.',
        explanationEn: 'Azolla fixes atmospheric nitrogen naturally but requires steady phosphorus replenishment.',
      },
      {
        questionAr: 'لماذا يتغير لون الأزولا إلى الأحمر البني في الصيف الحار؟',
        questionEn: 'Why does Azolla turn reddish-brown during peak summer?',
        optionsAr: ['شدة الإجهاد الحراري وضوء الشمس المباشر الزائد (>35°م)', 'زيادة النضج', 'نقص الملح'],
        optionsEn: ['Heat and intense direct sunlight stress (>35°C)', 'Normal maturity', 'Low salt'],
        correctIndex: 0,
        explanationAr: 'الاحمرار استجابة وقائية للإجهاد الحراري أو نقص الفوسفور؛ ويُحل فوراً بتظليل 50% ورفع مستوى الماء لـ 20 سم.',
        explanationEn: 'Red anthocyanin pigment indicates high UV/heat stress or low phosphorus; add 50% shade.',
      },
    ],
  },
  {
    iconId: 'alfalfa',
    category: 'crops',
    emoji: '🍀',
    levelAr: 'مبتدئ ← متقدم',
    levelEn: 'Beginner → Pro',
    durationMinutes: 55,
    learnAnythingSlug: 'agriculture',
    learnAnythingTitleEn: 'Agronomy & Forage Crops',
    titleAr: 'دورة زراعة البرسيم الحجازي والمصري (تغذية وإنتاج الدريس)',
    titleEn: 'Alfalfa & Berseem Clover: Cutting Stage, Protein & Baling',
    summaryAr: 'تعلم متى تحشّ البرسيم (عند 10% إزهار) للحصول على أعلى نسبة بروتين (18-22%) ومنع تساقط الأوراق والانتفاخ الكرشي.',
    summaryEn: 'Optimize alfalfa stand establishment, Rhizobium inoculation, 10% bloom cutting, and leaf-loss prevention during hay making.',
    prerequisitesAr: ['تثبيت الآزوت البكتيري في البقوليات', 'خطورة الرعي الأخضر الغض على الأبقار والأغنام'],
    prerequisitesEn: ['Legume Rhizobium symbiosis', 'Pasture bloat mechanism'],
    conceptNodes: [
      { id: 'af-1', labelAr: 'تجهيز التربة وتلقيح العقد البكتيرية', labelEn: 'pH & Rhizobium Inoculation', tagAr: 'زراعة', tagEn: 'Soil', learnAnythingTopic: 'biology' },
      { id: 'af-2', labelAr: 'توقيت الحش الذهبي (10% إزهار)', labelEn: 'Optimal 10% Bloom Cutting', tagAr: 'حصاد', tagEn: 'Timing', learnAnythingTopic: 'botany' },
      { id: 'af-3', labelAr: 'تجفيف الدريس ومنع نفض الأوراق', labelEn: 'Leaf Retention & Hay Baling', tagAr: 'تخزين', tagEn: 'Baling', learnAnythingTopic: 'engineering' },
      { id: 'af-4', labelAr: 'الوقاية من نفاخ الرغوة (Bloat)', labelEn: 'Frothy Bloat Prevention', tagAr: 'تغذية', tagEn: 'Safety', learnAnythingTopic: 'veterinary-medicine' },
    ],
    modules: [
      {
        id: 'alfalfa-m1',
        titleAr: 'التأسيس الجيد وطول عمر حقل البرسيم (4-6 سنوات)',
        titleEn: 'Stand Establishment & Soil pH (6.8-7.5)',
        durationMin: 15,
        objectiveAr: 'تحضير مهد البذور وتجنب الحموضة لتعمّر المزرعة لعدة سنوات.',
        objectiveEn: 'Achieve dense root establishment in well-drained neutral soil.',
        keyPointsAr: [
          'عمق الزراعة السطحي جداً (1-1.5 سم فقط) لأن البذرة صغيرة ولا تخرج من الأعماق.',
          'ممنوع غمر التربة بالماء الراكد؛ البرسيم يختنق جذره بعد 24 ساعة في التربة السيئة الصرف.',
          'تلقيح البذور ببكتيريا الرايزوبيوم الخاصة يغنيك عن 80% من الأسمدة النيتروجينية.'
        ],
        keyPointsEn: [
          'Seed shallow (1-1.5 cm deep) into a firm, weed-free seedbed.',
          'Ensure excellent soil drainage; standing water >24h causes Phytophthora root rot.',
          'Inoculate seed with Sinorhizobium meliloti for autonomous nitrogen fixation.'
        ],
        exerciseAr: 'افتح حاسبة البرسيم وحدد وزن الحشة المتوقع ومعدل البروتين والري.',
        exerciseEn: 'Test Alfalfa yield planning and nutritional value inside Smart Feed Calculator.'
      },
      {
        id: 'alfalfa-m2',
        titleAr: 'قاعدة الـ 10% إزهار: الجودة مقابل الكمية',
        titleEn: 'Cutting at Early Bloom (10% Flower)',
        durationMin: 15,
        objectiveAr: 'حصد أكبر قدر من البروتين والأوراق في كل حشّة.',
        objectiveEn: 'Balance high forage tonnage with >19% CP and high RFQ digestibility.',
        keyPointsAr: [
          '70% من بروتين البرسيم ومعادنه مركّزة في الأوراق لا السيقان!',
          'الحش المتأخر (إزهار كامل) يرفع الوزن الخشن لكنه يرفع اللجنين فيهبط البروتين لـ 13% فقط.',
          'الحش بارتفاع 6-8 سم فوق سطح الأرض يحمي التيجان والبراعم للحشّة التالية.'
        ],
        keyPointsEn: [
          '70% of alfalfa protein and vitamins reside in the leaves, not the woody stems.',
          'Late cutting boosts bulk stem fiber while dropping crude protein down to 13%.',
          'Cut leaving 6-8 cm stubble height to protect crown regrowth buds.'
        ],
        exerciseAr: 'قارن القيمة البروتينية في الحاسبة بين الدريس الممتاز (حشة مبكرة) والمتأخر.',
        exerciseEn: 'Compare Early-Cut Alfalfa Hay vs Mature Hay inside Smart Feed Calculator.'
      },
      {
        id: 'alfalfa-m3',
        titleAr: 'صناعة الدريس دون فقدان الأوراق أو التعفن',
        titleEn: 'Conditioning, Raking & Moisture (<15% Baling)',
        durationMin: 15,
        objectiveAr: 'كبْس البالات عند رطوبة 14-16% أثناء الندى الخفيف لحفظ الأوراق الخضراء.',
        objectiveEn: 'Bale at 14-16% moisture with gentle dew to keep green leaves attached.',
        keyPointsAr: [
          'تقليب الدريس في منتصف النهار الجاف يفتّت الأوراق وتطير قيمتها؛ قلّب بالصباح الباكر.',
          'لا تكبس بالات بوجود رطوبة فوق 18-20% لتفادي التعفن الفطري (السموم) أو احتراق المخزن التلقائي.',
          'خزّن البالات فوق منصات خشبية (Pallets) بعيداً عن رطوبة الأرضية.'
        ],
        keyPointsEn: [
          'Rake hay with light morning dew rather than brittle midday heat to retain leaves.',
          'Never bale above 18% moisture to avoid toxic mold heating and spontaneous combustion.',
          'Stack bales on wooden pallets off bare soil under ventilated cover.'
        ],
        exerciseAr: 'أدخل مساحة مزرعة البرسيم وحجم التوريد المطلوب للماشية عبر الحاسبة.',
        exerciseEn: 'Cross-check Alfalfa output against your Dairy or Sheep daily hay demand.'
      },
      {
        id: 'alfalfa-m4',
        titleAr: 'منع النفاخ الرغوي القاتل عند الرعي أو التغذية الخضراء',
        titleEn: 'Preventing Pasture Frothy Bloat',
        durationMin: 10,
        objectiveAr: 'إدخال البرسيم الأخضر بأمان تام لكرش الأبقار والأغنام.',
        objectiveEn: 'Feed lush legume forage without triggering lethal foam gas trap.',
        keyPointsAr: [
          'لا ترعَ البرسيم الأخضر المبتل بالندى على معدة فارغة أبداً؛ أطعم تبن قمح جاف أولاً.',
          'تذبيل البرسيم المقطوع 12-24 ساعة تحت الشمس يطيّر الرطوبة المفرطة ويمنع 90% من حالات النفخة.',
          'الحفاظ على توفر زيت نباتي أو مضاد رغوة في عيادة المزرعة للطوارئ.'
        ],
        keyPointsEn: [
          'Never turn hungry ruminants onto wet, lush alfalfa without feeding dry grass hay first.',
          'Wilting fresh-cut alfalfa for 12-24h drops bloat incidence drastically.',
          'Keep anti-foaming poloxalene or emergency rumen trocars in the barn medical kit.'
        ],
        exerciseAr: 'راجع قسم التنبيهات البيطرية وأوقات الوجبات في التقارير.',
        exerciseEn: 'Review veterinary safety notes inside exported farm reports.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما المرحلة المثالية لحشّ البرسيم الحجازي للحصول على أفضل توازن بين الكمية والبروتين؟',
        questionEn: 'At what growth stage should Alfalfa be cut for optimal protein and yield?',
        optionsAr: ['عند بداية الإزهار (10% أزهار)', 'بعد جفاف البذور كاملة', 'عند طول 5 سم'],
        optionsEn: ['Early bloom (~10% flowering)', 'After seed pods dry', 'At 5 cm seedling height'],
        correctIndex: 0,
        explanationAr: 'مرحلة 10% إزهار تعطي قرابة 19-21% بروتين وأعلى هضمية مع راحة كافية لتخزين جذر النبات الطاقة.',
        explanationEn: '10% bloom combines 19-21% CP, high digestibility, and root carbohydrate reserves.',
      },
      {
        questionAr: 'لماذا ينصح بتقديم قش أو دريس جاف قبل تقديم البرسيم الأخضر الغض؟',
        questionEn: 'Why should dry hay be fed before turning cattle onto fresh lush alfalfa?',
        optionsAr: ['لإبطاء سرعة التخمّر ومنع النفاخ الرغوي القاتل', 'لتلوين الصوف', 'لتقليل الحليب'],
        optionsEn: ['To buffer fermentation and prevent fatal frothy bloat', 'For wool color', 'To stop milk'],
        correctIndex: 0,
        explanationAr: 'التبن الجاف يبطّن الكرش ويحفز اللعاب مما يكسر الرغوة الصابونية التي يسببها بروتين البرسيم الأخضر.',
        explanationEn: 'Dry fiber stimulates saliva and prevents stable protein foam from trapping rumen gas.',
      },
    ],
  },
  {
    iconId: 'snail',
    category: 'specialty',
    emoji: '🐌',
    levelAr: 'مبتدئ ← متقدم',
    levelEn: 'Beginner → Pro',
    durationMinutes: 50,
    learnAnythingSlug: 'biology',
    learnAnythingTitleEn: 'Heliciculture & Shell Calcification',
    titleAr: 'دورة تربية وتغذية الحلزون البري (الهيليكالتشر)',
    titleEn: 'Snail Farming: Calcium Shells, Humidity & Cycle Management',
    summaryAr: 'إتقان تربية الحلزون التجاري (Helix aspersa / maxima): تصميم المسايج والرذاذ الليلي، التغذية عالية الكالسيوم للصدفة (15-20% Ca)، والسبات والتفريخ.',
    summaryEn: 'Master heliciculture pens, nocturnal misting cycles, high-calcium shell diets, egg clutches, and hibernation prep.',
    prerequisitesAr: ['حساسية الحلزون للملح والكلور والجفاف', 'متطلب الكالسيوم الاستثنائي لبناء القوقعة'],
    prerequisitesEn: ['Toxicity of salt & chlorine', 'Extreme calcium demand for shells'],
    conceptNodes: [
      { id: 'sn-1', labelAr: 'الصدفة والكالسيوم (CaCO3)', labelEn: 'Calcium & Shell Hardening', tagAr: 'معادن', tagEn: 'Minerals', learnAnythingTopic: 'chemistry' },
      { id: 'sn-2', labelAr: 'دورة النشاط الليلي والرذاذ', labelEn: 'Nocturnal Misting & RH 80%', tagAr: 'رطوبة', tagEn: 'Climate', learnAnythingTopic: 'physics' },
      { id: 'sn-3', labelAr: 'أحواض التفريخ والتربة الخالية من الملح', labelEn: 'Loam Soil & Egg Clutches', tagAr: 'تكاثر', tagEn: 'Breeding', learnAnythingTopic: 'biology' },
      { id: 'sn-4', labelAr: 'منع الهروب والنظافة', labelEn: 'Escape Barriers & Predators', tagAr: 'تصميم', tagEn: 'Pens', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'snail-m1',
        titleAr: 'مسكن الحلزون وحواجز منع الهروب',
        titleEn: 'Pen Layout, Shade & Escape Barriers',
        durationMin: 12,
        objectiveAr: 'بناء بيئة رطبة جيدة التهوية تمنع الطفيليات وهروب الأمهات.',
        objectiveEn: 'Build shaded pens with zero-salt soil and reliable escape-proof borders.',
        keyPointsAr: [
          'الحرارة المثالية 20-23°م والرطوبة 75-85%؛ فوق 28°م يدخل الحلزون في خمول صيفي.',
          'حواجز كهربائية خفيفة (6 فولت) أو حواف مقلوبة بطلاء شحمي/نحاسي تبقي القطيع داخل المسايج.',
          'استعمال مياه خالية من الكلور والملوحة، مع أرضية تربة خصبة غير حمضية.'
        ],
        keyPointsEn: [
          'Keep temperature 20-23°C and RH 75-85%; above 28°C snails seal up into estivation.',
          'Copper tape strips or safe low-voltage borders prevent escaping.',
          'Use dechlorinated water only and salt-free neutral loam soil.'
        ],
        exerciseAr: 'شغّل حاسبة الحلزون وأدخل عدد الرؤوس (مثلاً 5000 حلزون) لمتابعة الاحتياج الجاف.',
        exerciseEn: 'Enter 5,000 snails in Smart Feed Calculator to check calcium-rich dry mash intake.'
      },
      {
        id: 'snail-m2',
        titleAr: 'علف الصدفة: لماذا يحتاج الحلزون كالسيوم بمستويات قياسية؟',
        titleEn: 'High-Calcium Rations for Hard Market Shells',
        durationMin: 15,
        objectiveAr: 'منع هشاشة القوقعة التي تفقد الحلزون قيمته التسويقية.',
        objectiveEn: 'Prevent soft/cracked shells using 15-20% dietary calcium carbonate.',
        keyPointsAr: [
          'خليط العلف الجاف التجاري يحوي ذرة وصويا مع كربونات كالسيوم (حجر جيري مطحون) بنسبة 25-35% من الخلطة.',
          'إضافة خضراوات وأوراق اللفت والقرع مع تجنب أي بقايا مملحة أو حمضيات حارقة.',
          'الصدفة القوية تمنح وزناً وتمنع تكسّر الحلزون أثناء الشحن والتعليب.'
        ],
        keyPointsEn: [
          'Blend corn/soy dry mash with 25-35% finely ground agricultural limestone (calcium carbonate).',
          'Supplement with squash and leafy greens — strictly zero table salt or citrus.',
          'Thick shells boost market grade and protect stock during transport.'
        ],
        exerciseAr: 'قارن علائق التسمين vs التزاوج في حاسبة الحلزون.',
        exerciseEn: 'Switch between Grower and Breeder snail rations in Smart Feed Calculator.'
      },
      {
        id: 'snail-m3',
        titleAr: 'رذاذ الغروب: تنشيط الشهية الليلية',
        titleEn: 'Dusk Water Misting & Feeding Rhythm',
        durationMin: 13,
        objectiveAr: 'دفع الحلزون للأكل السريع عند الغروب ومنع تعفن العلف نهاراً.',
        objectiveEn: 'Trigger active feeding at dusk and remove leftovers each morning.',
        keyPointsAr: [
          'شغّل مرشات الرذاذ الخفيف 10 دقائق قبل غروب الشمس بساعة ثم ضع العلف على ألواح التغذية.',
          'اجمع فضلات الأكل والورق المتحلل صباح كل يوم لمنع تكاثر العث والديدان.',
          'الكثافة القياسية للتسمين 80-120 حلزون/م² فقط حتى لا يتقزم النمو.'
        ],
        keyPointsEn: [
          'Mist pens gently at dusk for 10 min right before placing dry feed on boards.',
          'Clean uneaten scraps every morning to prevent flies and mites.',
          'Limit stocking density to 80-120 market snails per square meter.'
        ],
        exerciseAr: 'اضبط الوجبة المسائية عبر مؤقت الري في النتائج.',
        exerciseEn: 'Follow evening feeding timestamps generated by ResultsView.'
      },
      {
        id: 'snail-m4',
        titleAr: 'تفريخ البيض، التصويم، والتنظيف قبل البيع',
        titleEn: 'Clutch Incubation & Market Purging',
        durationMin: 10,
        objectiveAr: 'إعداد الحلزون ذي الحافة المطوية الصلبة للتصدير أو الطهي الآمن.',
        objectiveEn: 'Purge market-ready "bordered" snails for 5-7 days prior to packaging.',
        keyPointsAr: [
          'تضع الأنثى 80-120 بيضة في التربة الرطبة؛ تُنقل البيوض لتربة معقمة بدرجة 20°م لتفقس خلال 15-20 يوماً.',
          'العلامة الحاسمة للنضج والبيع هي تكوّن "الشفة الصلبة الملتفة" على حافة فتحة القوقعة.',
          'التصويم 5-7 أيام في صناديق مهواة مع تنظيف يومي يفرغ الجهاز الهضمي قبل البيع.'
        ],
        keyPointsEn: [
          'Incubate 80-120 egg clutches in clean moist humus at 20°C (hatches in 15-20 days).',
          'Snails reach harvest maturity once the outer shell lip curls and hardens.',
          'Purge mature snails 5-7 days in dry ventilated crates before sale.'
        ],
        exerciseAr: 'استخدم بطاقة دورة التكاثر للحلزون لمعرفة تواريخ الفقس المتوقعة.',
        exerciseEn: 'View Snail Breeding Schedule under ResultsView.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما هي العلامة الشكلية التي تدل على تمام نضج الحلزون وجاهزيته للبيع أو التزاوج؟',
        questionEn: 'Which physical shell sign confirms a snail has reached full market maturity?',
        optionsAr: ['تكوّن شفة سميكة وصلبة ملتفة حول حافة فتحة القوقعة', 'ذوبان القوقعة', 'تغير اللون للأحمر'],
        optionsEn: ['Formation of a thickened curled lip around the shell aperture', 'Soft shell', 'Red coloring'],
        correctIndex: 0,
        explanationAr: 'الشفة الصلبة الملتفة (The Bordered Lip) تعني توقف نمو القوقعة وبلوغ الحلزون تمام نضجه الجنسي والتسويقي.',
        explanationEn: 'A hardened curled shell lip signals completed skeletal growth and full sexual/market maturity.',
      },
      {
        questionAr: 'أي مادة تقتل الحلزون بسرعة فائقة ويجب خلوّ المزرعة والتربة منها تماماً؟',
        questionEn: 'Which common household substance is rapidly lethal to snails?',
        optionsAr: ['ملح الطعام (كلوريد الصوديوم) والكلور', 'كربونات الكالسيوم', 'دقيق الذرة'],
        optionsEn: ['Table salt (NaCl) and chlorine', 'Calcium carbonate', 'Cornmeal'],
        correctIndex: 0,
        explanationAr: 'الملح يسحب سوائل جسم الحلزون بالتناضح ويقتله؛ بينما كربونات الكالسيوم ضرورية لبناء قوقعته.',
        explanationEn: 'Salt causes fatal osmotic dehydration while calcium carbonate is mandatory for shell strength.',
      },
    ],
  },
  {
    iconId: 'mariculture',
    category: 'aquatic',
    emoji: '⚓',
    levelAr: 'متوسط ← محترف',
    levelEn: 'Intermediate → Pro',
    durationMinutes: 65,
    learnAnythingSlug: 'marine-biology',
    learnAnythingTitleEn: 'Blue Economy & Mariculture',
    titleAr: 'دورة الاستزراع البحري والاقتصاد الأزرق (المحار، القشريات، الأخطبوط)',
    titleEn: 'Blue Economy Mariculture: Shrimp, Bivalves & Coastal Systems',
    summaryAr: 'إدارة تغذية القشريات (الجمبري/الكروفيت) والأنواع البحرية، نظم IMTA التكاملية (سمك + محار + طحالب بحرية)، وحماية القاع البحري.',
    summaryEn: 'Master marine shrimp feeding rhythms, Integrated Multi-Trophic Aquaculture (IMTA), and tidal cage management.',
    prerequisitesAr: ['مفهوم التغذية المتدرجة الطبقات IMTA في البحر', 'الفرق بين تغذية الأسماك والقشريات'],
    prerequisitesEn: ['IMTA circular marine farming', 'Crustacean molting & bottom feeding'],
    conceptNodes: [
      { id: 'mr-1', labelAr: 'الاستزراع البحري التكاملي IMTA', labelEn: 'IMTA Circular Ecosystem', tagAr: 'نظام', tagEn: 'IMTA', learnAnythingTopic: 'ecology' },
      { id: 'mr-2', labelAr: 'تغذية الجمبري ودورات الانسلاخ', labelEn: 'Shrimp Feeding & Molting', tagAr: 'قشريات', tagEn: 'Biology', learnAnythingTopic: 'marine-biology' },
      { id: 'mr-3', labelAr: 'المحاريات كمصفاة طبيعية (بدون علف)', labelEn: 'Bivalve Bio-Filtration', tagAr: 'بيئة', tagEn: 'Filter', learnAnythingTopic: 'oceanography' },
      { id: 'mr-4', labelAr: 'أمن السواحل ومراقبة الملوحة', labelEn: 'Coastal Security & Salinity', tagAr: 'هندسة', tagEn: 'Site', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'mari-m1',
        titleAr: 'نموذج الاقتصاد الأزرق المتكامل (IMTA)',
        titleEn: 'Integrated Multi-Trophic Aquaculture (IMTA)',
        durationMin: 15,
        objectiveAr: 'تحويل فضلات الأسماك في البحر إلى دخل إضافي عبر المحار والأعشاب البحرية.',
        objectiveEn: 'Turn fish waste nutrients into secondary harvests via bivalves and seaweeds.',
        keyPointsAr: [
          'تزرع الأسماك في القفص الداخلي، ويحاط بها بحبال بلح البحر والمحار (تلتقط الجزيئات العالقة مجاناً).',
          'في الصف الخارجي تزرع الطحالب البحرية التي تمتص النيتروجين والفوسفور المذاب وتمنع التلوث.',
          'يزيد نظام IMTA العائد لكل متر مربع بحري 25-35% ويحصل على شهادات بيئية عالية السعر.'
        ],
        keyPointsEn: [
          'Pair fed fish cages with down-current mussel/oyster lines and kelp rafts.',
          'Bivalves filter fine organic particles while macroalgae absorb dissolved N & P.',
          'Boosts farm output per hectare by 25-35% while protecting coastal water clarity.'
        ],
        exerciseAr: 'شغّل حاسبة الاستزراع البحري وحدد وزن الجمبري/القشريات ومتابعة الاستهلاك.',
        exerciseEn: 'Select Blue Economy Mariculture in Smart Feed Calculator and check daily marine feed totals.'
      },
      {
        id: 'mari-m2',
        titleAr: 'تغذية القشريات (الجمبري) ودورة الانسلاخ',
        titleEn: 'Shrimp Slow-Feeding & Molting Synchronization',
        durationMin: 20,
        objectiveAr: 'منع ضياع العلف لأن القشريات تأكل ببطء وتنتقي الحبيبات بملامساتها.',
        objectiveEn: 'Accommodate slow benthic grazing with stable water-resistant pellets.',
        keyPointsAr: [
          'الجمبري يأكل ببطء على مدار ساعات؛ الحبيبات يجب أن تصمد متماسكة تحت الماء ساعتين على الأقل.',
          'خلال مرحلة الانسلاخ (تبديل القشرة عند القمر الجديد/البدر)، ينخفض أكل الجمبري 30-40% فلا تضخ علفاً زائداً.',
          'استعمل شبكات رفع التغذية (Lift Nets) لمراجعة القاع بعد ساعة ونصف بالضبط.'
        ],
        keyPointsEn: [
          'Shrimp nibble slowly; extruded pellets must retain water stability for >2 hours.',
          'Cut feeding 30-40% during peak molting phases around full and new moons.',
          'Check feed lift-nets 90 minutes post-feeding to dial rations precisely.'
        ],
        exerciseAr: 'غيّر نوع العلف في الحاسبة إلى "علف جمبري وقشريات غاطس" ولاحظ الحصة.',
        exerciseEn: 'Compare Crustacean Sinking vs Seabream/Marine Finfish options in Smart Feed Calculator.'
      },
      {
        id: 'mari-m3',
        titleAr: 'الأمن الهندسي للأقفاص والتيارات الساحلية',
        titleEn: 'Mooring Integrity & Foul Control',
        durationMin: 15,
        objectiveAr: 'حماية الشباك من نمو الطحالب المانعة لتجديد الأكسجين.',
        objectiveEn: 'Keep net-pen mesh clear of biofouling for uninterrupted tidal oxygen exchange.',
        keyPointsAr: [
          'انسداد فتحات الشباك بالطحالب والقواقع يخفض تدفق الأكسجين داخل القفص للنصف ويفسد التحويل.',
          'تبديل الشباك أو غسلها بالضغط العالي دورياً يحافظ على صحة الغلاصم.',
          'المراقبة اليومية لدرجة الحرارة عند عمق 3 أمتار وليس السطح فقط.'
        ],
        keyPointsEn: [
          'Biofouled nets restrict water flow by >50%, lowering DO and spiking FCR.',
          'Schedule regular net cleaning or rotation before summer blooms intensify.',
          'Measure salinity and temperature at 3-meter cage depth rather than surface alone.'
        ],
        exerciseAr: 'استخدم 4-5 وجبات صغيرة متباعدة لتغذية القشريات وتنشيط الالتقاط.',
        exerciseEn: 'Schedule 4-5 smaller daytime/evening drops for marine crustaceans.'
      },
      {
        id: 'mari-m4',
        titleAr: 'التصويم والجودة التسويقية للمنتج البحري',
        titleEn: 'Coastal Cold Chain & Export Compliance',
        durationMin: 15,
        objectiveAr: 'إيصال القشريات والمحار طازجة تماماً بلا تغير لون أو رائحة.',
        objectiveEn: 'Prevent melanosis black-spot in shrimp and maintain cold-chain freshness.',
        keyPointsAr: [
          'تبريد الجمبري فوراً في الماء المثلج يوقف تغيّر لون الرأس للأسود (Melanosis).',
          'إلزامية فحص السموم البحرية قبل حصاد المحاريات لتفادي المد الأحمر.',
          'الالتزام التام بفترة سحب أي مضادات أو مكملات لضمان قبول التصدير.'
        ],
        keyPointsEn: [
          'Shock-chill harvested shrimp immediately in ice slurry to prevent black-spot melanosis.',
          'Run biotoxin screening on shellfish prior to harvesting during seasonal algal blooms.',
          'Maintain strict traceability logs for European and Gulf export markets.'
        ],
        exerciseAr: 'احسب إجمالي التكاليف عبر زر التصدير لجدول التمويل البحري.',
        exerciseEn: 'Export your mariculture feeding forecast PDF via ResultsView.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الفكرة الأساسية وراء الاستزراع البحري التكاملي (IMTA)؟',
        questionEn: 'What is the core principle of Integrated Multi-Trophic Aquaculture (IMTA)?',
        optionsAr: ['استغلال مخلفات الأسماك كغذاء طبيعي للمحار والطحالب البحرية في نفس الموقع', 'تخفيف ملوحة البحر', 'استخدام علف واحد للكل'],
        optionsEn: ['Using waste nutrients from fed fish to grow shellfish & seaweeds simultaneously', 'Desalinating ocean water', 'Feeding algae with pellets'],
        correctIndex: 0,
        explanationAr: 'النظام يربط كائنات من مستويات غذائية مختلفة لتحقيق إنتاج مضاعف وحماية البيئة الساحلية.',
        explanationEn: 'IMTA converts excess organic particles and dissolved nutrients into valuable filter-feeder & kelp crops.',
      },
      {
        questionAr: 'ما الخاصية الضرورية في علف الجمبري والقشريات مقارنة بعلف البلطي؟',
        questionEn: 'What physical pellet property is crucial for marine shrimp feed?',
        optionsAr: ['الثبات والتماسك طويلاً تحت الماء دون تفتت سريع', 'الطفو على السطح ليومين', 'الطعم الحلو'],
        optionsEn: ['High water stability without dissolving on the bottom for >2 hours', 'Long surface floating', 'Sweet flavor'],
        correctIndex: 0,
        explanationAr: 'الجمبري يأكل ببطء من القاع؛ لذا يجب ألا يتفتت العلف في الماء سريعاً فتضيع العناصر.',
        explanationEn: 'Shrimp nibble slowly on the bottom, requiring dense, water-stable sinking binders.',
      },
    ],
  },
  {
    iconId: 'fruit_trees',
    category: 'crops',
    emoji: '🌳',
    levelAr: 'مبتدئ ← متقدم',
    levelEn: 'Beginner → Pro',
    durationMinutes: 60,
    learnAnythingSlug: 'botany',
    learnAnythingTitleEn: 'Pomology, Drip Irrigation & NPK',
    titleAr: 'دورة العناية بالأشجار المثمرة والري والتسميد (الفرتيجيشن)',
    titleEn: 'Orchard Management: NPK Stages, Drip Fertigation & Pruning',
    summaryAr: 'إدارة بساتين الزيتون والحمضيات والتفاح والنخيل: برنامج التسميد الفصلي (N-P-K)، التقليم الهيكلي والثمار، وحساب المقنن المائي بالتنقيط.',
    summaryEn: 'Master seasonal orchard fertigation (budbreak N, bloom B/Zn, sizing K), structural pruning, and drip irrigation sizing.',
    prerequisitesAr: ['وظائف العناصر الكبرى NPK والصغرى (بورون، زنك، حديد)', 'فهم الري التكميلي بالتنقيط'],
    prerequisitesEn: ['Roles of N, P, K, B, Zn, Fe', 'Drip emitter flow calculation'],
    conceptNodes: [
      { id: 'ft-1', labelAr: 'تغذية المراحل الفينولوجية (NPK)', labelEn: 'Phenological NPK Program', tagAr: 'تسميد', tagEn: 'Fertigation', learnAnythingTopic: 'chemistry' },
      { id: 'ft-2', labelAr: 'عقد الأزهار (بورون + زنك)', labelEn: 'Bloom & Fruit Set (B + Zn)', tagAr: 'إزهار', tagEn: 'Bloom', learnAnythingTopic: 'botany' },
      { id: 'ft-3', labelAr: 'الري بالتنقيط وتجنب الإجهاد', labelEn: 'Drip Scheduling & Solar Pumps', tagAr: 'ري', tagEn: 'Irrigation', learnAnythingTopic: 'solar-energy' },
      { id: 'ft-4', labelAr: 'التقليم الشتوي ومكافحة الآفات', labelEn: 'Winter Pruning & IPM', tagAr: 'وقاية', tagEn: 'Pruning', learnAnythingTopic: 'ecology' },
    ],
    modules: [
      {
        id: 'fruit-m1',
        titleAr: 'برنامج التسميد حسب مراحل الشجرة (الربيع - الصيف - الخريف)',
        titleEn: 'Seasonal Fertigation Timing (NPK Split)',
        durationMin: 15,
        objectiveAr: 'توصيل كل عنصر في مرحلته الدقيقة بدل التسميد العشوائي المكلف.',
        objectiveEn: 'Match nitrogen, phosphorus, and potassium delivery to budbreak, fruit fill, and root storage.',
        keyPointsAr: [
          'بداية الربيع (تفتح البراعم): التركيز على النيتروجين والفوسفور لتنشيط الجذور والمجموع الخضري.',
          'قبل التزهير مباشرةً: رشة ورقية من البورون والزنك ترفع نسبة عقد الأزهار بنسبة 20-35%.',
          'مرحلة تحجيم الثمار وتلوينها: رفع البوتاسيوم (K) وخفض النيتروجين للحصول على ثمار صلبة وحلوة.'
        ],
        keyPointsEn: [
          'Budbreak: emphasize N & P to drive early canopy and root flush.',
          'Pre-bloom: foliar Boron + Zinc sprays raise flower pollination and fruit set markedly.',
          'Fruit sizing/ripening: pivot strongly to Potassium (K) while tapering N for firm, sweet fruit.'
        ],
        exerciseAr: 'شغّل حاسبة الأشجار المثمرة على بستان 300 شجرة مثلاً واحسب الاحتياج الموسمي.',
        exerciseEn: 'Test 300 orchard trees in Smart Feed Calculator to quantify seasonal inputs.'
      },
      {
        id: 'fruit-m2',
        titleAr: 'توزيع نقاط الري بالتنقيط ومنطقة الجذور الفعالة',
        titleEn: 'Drip Line Placement & Soil Moisture Zone',
        durationMin: 15,
        objectiveAr: 'وضع المياه تحت مظلة الشجرة (خط الظل) لا ملاصقاً للجذع.',
        objectiveEn: 'Position drip emitters along the canopy drip-line rather than against the trunk.',
        keyPointsAr: [
          'ملاصقة النقاطات للجذع تسبب عفن الرقبة (Phytophthora) ولا تغذي الشعيرات الماصة البعيدة.',
          'حلقات خطي تنقيط على بعد 40-100 سم من الجذع حسب عمر الشجرة تضاعف كفاءة الامتصاص.',
          'الري العميق المتباعد يشجع الجذور على التعمق ومقاومة رياح الصيف الحارة.'
        ],
        keyPointsEn: [
          'Keep emitters away from the main trunk collar to stop Phytophthora collar rot.',
          'Use dual drip lines at the active feeder-root perimeter under the canopy.',
          'Deep, properly spaced irrigation builds drought-resilient root depth.'
        ],
        exerciseAr: 'انتقل لتبويب "الطاقة الشمسية" لحساب قدرة المضخة اللازمة لري البستان يومياً.',
        exerciseEn: 'Open the Solar Pump tab to size water delivery for your exact orchard tree count.'
      },
      {
        id: 'fruit-m3',
        titleAr: 'التقليم الذكي لإدخال الشمس والهواء ومنع تبادل الحمل',
        titleEn: 'Pruning for Light Penetration & Regular Bearing',
        durationMin: 15,
        objectiveAr: 'منع ظاهرة المعاومة (سنة حمل وسنة راحة) في الزيتون والمانجو والحمضيات.',
        objectiveEn: 'Open the inner canopy to sunlight and smooth out alternate-bearing cycles.',
        keyPointsAr: [
          'التقليم الشتوي بزاوية مائلة فوق برعم خارجي يفتح قلب الشجرة لدخول الشمس (يمنع الأمراض الفطرية).',
          'تعقيم مقص التقليم بالكلور المخفف أو الكحول بين الأشجار المريضة والسليمة.',
          'تغطية الجروح الكبيرة بعجينة بوردو أو شمع التطعيم يمنع تسوس الأخشاب.'
        ],
        keyPointsEn: [
          'Remove inward-crossing water sprouts and open an airy goblet center.',
          'Sanitize pruning shears between trees to prevent bacterial or viral transfer.',
          'Seal large saw cuts to block wood-boring pests and rot fungi.'
        ],
        exerciseAr: 'اختبر إضافة الأسمدة العضوية/الكمبوست في القائمة المخصصة داخل الحاسبة.',
        exerciseEn: 'Toggle Organic Compost or Winter Maintenance plans for orchard trees.'
      },
      {
        id: 'fruit-m4',
        titleAr: 'الإدارة المتكاملة للآفات (IPM) وفحص الورقة',
        titleEn: 'Integrated Pest Management & Leaf Nutrient Checks',
        durationMin: 15,
        objectiveAr: 'تقليل الرش الكيميائي بـ 50% عبر المصائد الفرمونية ومراقبة العتبة الاقتصادية.',
        objectiveEn: 'Cut unnecessary sprays using pheromone traps and visual threshold monitoring.',
        keyPointsAr: [
          'نشر مصائد ذبابة الفاكهة والزيتون الفرمونية مبكراً يحدد موعد التدخل الدقيق قبل فوات الأوان.',
          'تجنب الرش وقت التزهير الكامل تماماً لحماية نحل التلقيح الحيوي للمحصول.',
          'دفن أو إتلاف الثمار المتساقطة المصابة يقطع جيل الآفة القادم بالكامل.'
        ],
        keyPointsEn: [
          'Hang pheromone traps early to detect fruit fly thresholds before damage occurs.',
          'Never apply insecticides during open blossom hours to protect pollinator bees.',
          'Sanitize orchard floors by destroying dropped infested fruit.'
        ],
        exerciseAr: 'احسب تكلفة برنامج التسميد والري الشهري عبر تصدير PDF من الحاسبة.',
        exerciseEn: 'Generate a PDF seasonal care budget for your orchard.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما العنصران الصغريان الأكثر تأثيراً على نجاح تلقيح وعقد الأزهار في الأشجار المثمرة؟',
        questionEn: 'Which two micronutrients directly drive pollination and fruit set before bloom?',
        optionsAr: ['البورون والزنك (B + Zn)', 'النيتروجين والكلور', 'الرصاص'],
        optionsEn: ['Boron and Zinc (B + Zn)', 'Chlorine only', 'Lead'],
        correctIndex: 0,
        explanationAr: 'البورون ضروري لإنبات حبة اللقاح وعقد الزهرة، والزنك يفعّل هرمون النمو؛ رشهما قبل التفتح يقلل تساقط الأزهار.',
        explanationEn: 'Boron guides pollen-tube growth while Zinc synthesizes auxins critical for fruit set.',
      },
      {
        questionAr: 'لماذا يجب إبعاد نقاطات الري بالتنقيط عن ملاصقة جذع الشجرة المثمرة؟',
        questionEn: 'Why should drip emitters be placed along the canopy edge rather than against the trunk?',
        optionsAr: ['لتفادي تعفن الجذع والرقبة وتوجيه الماء للجذور الماصة النشطة', 'لتوفير الأنابيب', 'لحماية اللحاء من اللون'],
        optionsEn: ['To prevent collar rot and target active feeder roots under the canopy drip-line', 'To save tubing', 'For bark color'],
        correctIndex: 0,
        explanationAr: 'تتجمع الجذور الشعرية الممتصة عند محيط المظلة لا تحت الجذع الخشبي.',
        explanationEn: 'Active root hairs reside under the canopy outer circle while standing water at the trunk invites Phytophthora.',
      },
    ],
  },
  {
    iconId: 'spirulina',
    category: 'aquatic',
    emoji: '🧬',
    levelAr: 'متوسط ← محترف',
    levelEn: 'Intermediate → Pro',
    durationMinutes: 65,
    learnAnythingSlug: 'microbiology',
    learnAnythingTitleEn: 'Algal Biotechnology & Spirulina',
    titleAr: 'دورة زراعة طحالب السبيرولينا (الغذاء السوبر عالي البروتين 65%)',
    titleEn: 'Spirulina Microalgae: Alkaline Medium (Zarrouk), Agitation & Drying',
    summaryAr: 'تعلم علم زراعة الطحالب الدقيقة في أحواض المدار (Raceway Ponds): تحضير الوسط القلوي (pH 9.5-10.5)، التقليب المستمر، والحصاد بالتصفية المجهرية.',
    summaryEn: 'Master Spirulina Raceway production: alkaline pH 9.5-10.5 defense, Zarrouk nutrient dosing, paddlewheel mixing, and gentle low-heat drying.',
    prerequisitesAr: ['لماذا تحمي القلوية المرتفعة (pH 10) السبيرولينا من التلوث البكتيري', 'دور الكربون المذاب والبيكربونات'],
    prerequisitesEn: ['Why pH 9.5-10.5 blocks contaminants', 'Bicarbonate carbon nutrition'],
    conceptNodes: [
      { id: 'sp-1', labelAr: 'الوسط القلوي (Zarrouk Medium)', labelEn: 'Alkaline Zarrouk Medium', tagAr: 'كيمياء', tagEn: 'Medium', learnAnythingTopic: 'chemistry' },
      { id: 'sp-2', labelAr: 'القلابة المائية والإضاءة المثلى', labelEn: 'Paddlewheel Mixing & Light', tagAr: 'هندسة', tagEn: 'Optics', learnAnythingTopic: 'engineering' },
      { id: 'sp-3', labelAr: 'الحصاد بشباك 30-40 ميكرون', labelEn: '35-Micron Filtration Harvest', tagAr: 'حصاد', tagEn: 'Harvest', learnAnythingTopic: 'microbiology' },
      { id: 'sp-4', labelAr: 'التجفيف البارد وحفظ الفيكوسيانين', labelEn: 'Low-Heat Drying (<45°C)', tagAr: 'جودة', tagEn: 'Quality', learnAnythingTopic: 'biochemistry' },
    ],
    modules: [
      {
        id: 'spir-m1',
        titleAr: 'بناء حوض المدار (Raceway Pond) وتحضير الوسط القلوي',
        titleEn: 'Raceway Pond & High-pH Alkaline Culture',
        durationMin: 15,
        objectiveAr: 'تشغيل مزرعة نقية في بيئة قلوية تقتل الطحالب والبكتيريا الدخيلة تلقائياً.',
        objectiveEn: 'Keep Spirulina monoculture pure at pH 9.5-10.5 using sodium bicarbonate.',
        keyPointsAr: [
          'عمق الماء المثالي فقط 15-20 سم لكي تصل الشمس إلى كل الخلايا أثناء الدوران.',
          'نبدأ الوسط ببيكربونات الصوديوم (10-16 جم/لتر) مع نترات البوتاسيوم والفوسفات والمغنيسيوم والحديد المخلب.',
          'بقاء الأس الهيدروجيني pH بين 9.5 و10.5 يمنع 98% من الجراثيم والبروتوزوا من المعيشة.'
        ],
        keyPointsEn: [
          'Keep culture depth shallow (15-20 cm) for optimal photon penetration.',
          'Formulate modified Zarrouk medium starting with 10-16 g/L sodium bicarbonate + NPK/Mg/Fe.',
          'Maintaining pH 9.5-10.5 naturally suppresses almost all contaminating algae and protozoa.'
        ],
        exerciseAr: 'شغّل حاسبة السبيرولينا لحساب احتياجات المغذيات والإنتاج اليومي الجاف.',
        exerciseEn: 'Select Spirulina in Smart Feed Calculator to check nutrient inputs and yield metrics.'
      },
      {
        id: 'spir-m2',
        titleAr: 'التحريك اللطيف بالبدالات (Paddlewheel) وقياس الكثافة بالقرص الأبيض',
        titleEn: 'Gentle Agitation & Secchi Disk Density',
        durationMin: 15,
        objectiveAr: 'تجنب تكسّر خيوط السبيرولينا ومنع ترسبها وتلفها في الشمس.',
        objectiveEn: 'Circulate at 20-30 cm/s without shear damage and harvest at 2-3 cm Secchi depth.',
        keyPointsAr: [
          'ممنوع استخدام مضخات طرد مركزي قوية داخل الحوض لأنها تُمزق خيوط السبيرولينا اللولبية!',
          'السرعة المثالية للتيار بالبدالات ~20-30 سم/ثانية ترفع الخلايا باستمرار للتنفس الضوئي.',
          'عندما يختفي قرص قياس الشفافية (Secchi Disk) على عمق 2.5-3.0 سم يصبح الحوض جاهزاً للحصاد اليومي.'
        ],
        keyPointsEn: [
          'Avoid high-shear centrifugal pumps that shred delicate spiral trichomes; use paddlewheels.',
          'Target 20-30 cm/s circulation speed so cells rotate evenly through light zones.',
          'Harvest daily once Secchi disk visibility drops to 2.5-3.0 cm.'
        ],
        exerciseAr: 'احسب استهلاك الكهرباء الشمسية للقلابة الصغيرة باستخدام حاسبة الضخ الشمسي.',
        exerciseEn: 'Review daily operating power requirements in the Solar Calculator.'
      },
      {
        id: 'spir-m3',
        titleAr: 'التصفية بفلتر 35 ميكرون وإعادة تدوير الوسط المائي',
        titleEn: 'Micro-Screen Filtration & Medium Recycling',
        durationMin: 15,
        objectiveAr: 'حصد العجينة الخضراء دون خسارة أملاح الحوض الثمينة.',
        objectiveEn: 'Filter biomass over 35-micron nylon screens and return nutrient water back to the pond.',
        keyPointsAr: [
          'تُصفى السبيرولينا عبر قماش نايلون 30-40 ميكرون ويعود الماء القلوي المصفى للحوض لتعويض الأملاح فقط.',
          'غسل العجينة المصفاة سريعاً بماء عذب بارد يزيل القلوية المرة ويطيب الطعم.',
          'إنتاج ~10 إلى 14 غرام سبيرولينا جافة لكل 1 متر مربع في اليوم في البيوت المحمية الدافئة (30-35°م).'
        ],
        keyPointsEn: [
          'Catch spirals on 30-40 micron screens while returning the alkaline filtrate back into the pond.',
          'Rinse wet paste quickly with cool fresh water to remove excess bicarbonate taste.',
          'Warm greenhouses (30-35°C) yield 10-14 g dry Spirulina/m²/day.'
        ],
        exerciseAr: 'اختبر إعدادات التغذية بالأملاح المكثفة مقابل الوسط الاقتصادي في الحاسبة.',
        exerciseEn: 'Compare Zarrouk Standard vs Economic Ag-Grade medium in Smart Feed Calculator.'
      },
      {
        id: 'spir-m4',
        titleAr: 'التجفيف تحت 45°م لحفظ الفيكوسيانين والقيمة الدوائية',
        titleEn: 'Extruding Pasta & <45°C Gentle Drying',
        durationMin: 20,
        objectiveAr: 'تصدير بودرة خضراء داكنة تحافظ على 65% بروتين والصبغات الفعالة.',
        objectiveEn: 'Preserve phycocyanin, beta-carotene, and 65% bioavailable protein.',
        keyPointsAr: [
          'تشكيل العجينة كخيوط "سباجيتي" رفيعة عبر مصفاة يضاعف سرعة الجفاف ويمنع التعفن من الداخل.',
          'درجة حرارة التجفيف يجب ألا تتعدى 42-45°م أبداً وإلا تدمّر صبغة الفيكوسيانين والفيتامينات.',
          'تُستخدم السبيرولينا بنسبة 1-2% في أعلاف الزريعة والروبيان لتعزيز المناعة واللون بمضاعفة السعر.'
        ],
        keyPointsEn: [
          'Extrude dewatered paste into thin 2 mm noodles on drying trays for fast airflow dehydration.',
          'Keep dryer air below 45°C to protect heat-sensitive phycocyanin and vitamins.',
          'Add 1-2% Spirulina to ornamental fish or shrimp starter feeds for dramatic immunity boosts.'
        ],
        exerciseAr: 'راجع قائمة العوائد المالية وحسب الميزانية الشهرية للمشروع.',
        exerciseEn: 'Calculate monthly nutrient medium expenditure inside ResultsView.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا تُمنع مضخات الطرد المركزي القوية داخل أحواض السبيرولينا وتُستبدل ببدالات هادئة؟',
        questionEn: 'Why are gentle paddlewheels preferred over high-speed centrifugal pumps in Spirulina ponds?',
        optionsAr: ['لأن المضخات القوية تمزق وتكسر خيوط الطحلب وتُفسد النمو', 'لأنها باردة', 'لأنها تغيّر الملوحة'],
        optionsEn: ['High-shear impellers shred the fragile spiral filaments', 'Because they cool water', 'They change salinity'],
        correctIndex: 0,
        explanationAr: 'تمزّق الشعيرات المجهرية يطلق المادة الخلوية في الماء مما يسبب رغوة وتلف المستعمرة.',
        explanationEn: 'Sheared trichomes release cellular fluid into the pond, causing foaming and culture collapse.',
      },
      {
        questionAr: 'ما أهمية بقاء الأس الهيدروجيني pH عند 9.5 إلى 10.5 في وسط السبيرولينا؟',
        questionEn: 'What does maintaining pH 9.5-10.5 protect the Spirulina culture from?',
        optionsAr: ['يمنع نمو أغلب الطحالب والبكتيريا المتطفلة بشكل طبيعي', 'يجمد الماء', 'يقلل الشمس'],
        optionsEn: ['Naturally blocks contaminating microbes and competing wild algae', 'Freezes water', 'Reduces sunlight'],
        correctIndex: 0,
        explanationAr: 'الوسط شديد القلوية هو الحماية الطبيعية الأهم التي تسمح بإنتاج سبيرولينا نقية تجارياً.',
        explanationEn: 'Extreme alkalinity provides selective ecological protection against contaminants.',
      },
    ],
  },
  {
    iconId: 'hydroponics',
    category: 'crops',
    emoji: '💧',
    levelAr: 'مبتدئ ← متقدم',
    levelEn: 'Beginner → Pro',
    durationMinutes: 60,
    learnAnythingSlug: 'botany',
    learnAnythingTitleEn: 'Hydroponics & Sprouted Barley Fodder',
    titleAr: 'دورة الشعير المستنبت والزراعة المائية للأعلاف (7 أيام للحصاد)',
    titleEn: 'Sprouted Barley Fodder & Hydroponics: Zero-Mold 7-Day Cycles',
    summaryAr: 'إنتاج علف أخضر طازج على مدار السنة بدون تربة عبر استنبات الشعير والقمح في صوانٍ عمودية: تعقيم البذور ضد العفن، الرش الآلي، والدمج في العليقة.',
    summaryEn: 'Grow 6-7 kg fresh sprouted fodder from 1 kg barley seed in 7 days: seed sterilization, mist scheduling, and mold prevention.',
    prerequisitesAr: ['حساب معدل التحويل (1 كجم جاف ← 6-7 كجم علف أخضر)', 'التحكم في العفن الفطري والحرارة'],
    prerequisitesEn: ['Seed-to-fodder conversion (1:6 ratio)', 'Mold prevention & 18-22°C room control'],
    conceptNodes: [
      { id: 'hy-1', labelAr: 'تعقيم وغسيل البذور (الأهم!)', labelEn: 'Seed Sanitization (Bleach/Peroxide)', tagAr: 'بداية', tagEn: 'Step 1', learnAnythingTopic: 'microbiology' },
      { id: 'hy-2', labelAr: 'غرفة 18-22°م والتهوية الأفقية', labelEn: '18-22°C Climate & Airflow', tagAr: 'بيئة', tagEn: 'Climate', learnAnythingTopic: 'engineering' },
      { id: 'hy-3', labelAr: 'دورة الرش كل 2-3 ساعات بدون ركود', labelEn: 'Drainage & Misting Schedule', tagAr: 'ري', tagEn: 'Irrigation', learnAnythingTopic: 'physics' },
      { id: 'hy-4', labelAr: 'توازن الشعير المستنبت مع التبن', labelEn: 'Combining Sprouts with Dry Forage', tagAr: 'تغذية', tagEn: 'Ration', learnAnythingTopic: 'nutrition' },
    ],
    modules: [
      {
        id: 'hydro-m1',
        titleAr: 'الاختيار الصح للبذور والتعقيم الصارم (منع العفن 99%)',
        titleEn: 'High-Germination Seed & Sanitization Protocol',
        durationMin: 15,
        objectiveAr: 'القضاء على أبواغ العفن قبل وضع البذرة في الصينية.',
        objectiveEn: 'Achieve >90% germination and zero mold using sanitized whole barley.',
        keyPointsAr: [
          'استخدم شعيراً كاملاً غير مقشور وبنسبة إنبات >90% خالياً من البذور المكسورة التي تتعفن فوراً.',
          'الغسيل الجيد لإزالة الأتربة والطفو (إزالة القش الخفيف) ثم النقع 4-6 ساعات في محلول كلور خفيف (أو هيدروجين بيروكسيد 0.5%) ثم الشطف.',
          'الكثافة القياسية في الصينية ~4-5 كجم شعير جاف لكل متر مربع صينية لتلافي اختناق الجذور.'
        ],
        keyPointsEn: [
          'Use whole, uncracked barley with >90% germination rate (cracked seeds rot rapidly).',
          'Wash away dust and floaters, soak 4-6h with mild food-grade sanitizer, and rinse thoroughly.',
          'Spread evenly at 4-5 kg dry seed per m² tray area for unobstructed airflow.'
        ],
        exerciseAr: 'شغّل حاسبة الزراعة المائية والشعير المستنبت وأدخل عدد الصواني أو الكجم الجاف.',
        exerciseEn: 'Enter your Hydroponics batch size in Smart Feed Calculator to inspect output and rations.'
      },
      {
        id: 'hydro-m2',
        titleAr: 'الرش، الصرف الممتاز، ودرجة حرارة الغرفة',
        titleEn: 'Mist Frequency, Drainage & 19-21°C Cooling',
        durationMin: 15,
        objectiveAr: 'توفير الرطوبة للإنبات دون إغراق الصينية أو ارتفاع الحرارة.',
        objectiveEn: 'Keep mats moist without standing puddles inside a 19-21°C room.',
        keyPointsAr: [
          'القاعدة الذهبية: رش لـ 1-2 دقيقة كل 2-3 ساعات نهاراً مع انحدار بسيط بالصينية لصرف الماء الزائد فوراً!',
          'ارتفاع حرارة الغرفة فوق 24-25°م يشعل نمو العفن الأسود والأبيض خلال 24 ساعة.',
          'إضاءة LED بيضاء معتدلة (12-16 ساعة من اليوم الرابع) تحول الساق إلى خضراء غنية بالكلوروفيل والفيتامينات.'
        ],
        keyPointsEn: [
          'Mist for 60-90 seconds every 2-3 hours on sloped racks so excess water drains immediately.',
          'Room temps above 24°C invite rapid Aspergillus mold growth.',
          'Turn on cool-white LEDs from Day 4 (12-16h/day) to build chlorophyll and beta-carotene.'
        ],
        exerciseAr: 'راجع جدول الساعات المقترح في النتائج لتنظيم تشغيل رشاشات الماء.',
        exerciseEn: 'Check interval tables inside ResultsView for misting alignment.'
      },
      {
        id: 'hydro-m3',
        titleAr: 'اليوم 6-7: الحصاد الأقصى للقيمة الغذائية',
        titleEn: 'Harvesting at Day 6-7 Peak Dry Matter',
        durationMin: 15,
        objectiveAr: 'عدم تأخير الحصاد بعد اليوم الثامن لأن البذرة تبدأ بخسارة مادتها الجافة.',
        objectiveEn: 'Harvest at 15-18 cm height (Days 6-7) before plant respiration consumes dry nutrients.',
        keyPointsAr: [
          'بعد اليوم 7-8 ينمو الطول لكن تنخفض المادة الجافة والطاقة الكلية للمجموعة.',
          'كيلو واحد من الشعير الجاف يعطي 6-7 كجم حصيرة جذور وأوراق خضراء تؤكل بالكامل (جذراً وبذرةً وساقاً).',
          'تزيد الفيتامينات (خاصة E وC) والإنزيمات الهاضمة عدة أضعاف خلال الإنبات.'
        ],
        keyPointsEn: [
          'Growing past Day 8 burns dry matter energy without extra nutritional gain.',
          '1 kg dry barley yields 6-7 kg edible root-mat and green shoots.',
          'Sprouting multiplies Vitamin E, enzymes, and digestible sugars.'
        ],
        exerciseAr: 'قارن تغذية الأبقار والأغنام والطيور بالشعير المستنبت في قائمة الأعلاف.',
        exerciseEn: 'Compare Hydroponic Barley vs other forage crops in Smart Feed Calculator.'
      },
      {
        id: 'hydro-m4',
        titleAr: 'الدمج الصحيح في عليقة المواشي (لماذا نحتاج الدريس بجانبه؟)',
        titleEn: 'Balancing High-Moisture Sprouts with Dry Forage',
        durationMin: 15,
        objectiveAr: 'منع الإسهال المائي وتكملة المادة الجافة لدى المجترات.',
        objectiveEn: 'Keep dry matter balanced by feeding sprouts alongside dry hay.',
        keyPointsAr: [
          'الشعير المستنبت يحتوي ~82-85% ماء؛ لذلك لا يُقدم وحده كمصدر وحيد للمواشي (يجعل الروث ليناً).',
          'الدمج المثالي للمجترات: استبدال جزء من المركزات بـ 10-15 كجم شعير مستنبت/بقرة أو 1.5-2 كجم/شاة مع إتاحة التبن الجاف.',
          'الأرانب والدجاج تلتهم سجادات الشعير المستنبت بشراهة وتتحسن خصوبتها بوضوح.'
        ],
        keyPointsEn: [
          'Sprouted fodder is ~85% water — always pair with dry straw/hay so rumen DM stays balanced.',
          'Feed 1.5-2 kg sprouts/sheep or 10-15 kg/cow alongside long-stem dry forage.',
          'Poultry and rabbits love picking green shoots and enzymes, boosting egg fertility.'
        ],
        exerciseAr: 'احسب القيمة الغذائية المتوقعة لقطيعك مع توفير تكاليف المركزات.',
        exerciseEn: 'Calculate your livestock daily savings when replacing concentrates with sprouts.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا ينبغي الحصاد عند اليوم السادس إلى السابع (طول ~15-18 سم) في استنبات الشعير؟',
        questionEn: 'Why should hydroponic barley fodder be harvested around Days 6-7 rather than Day 12?',
        optionsAr: ['لأنه بعد اليوم 7 تبدأ البذرة باستنزاف طاقتها والمادة الجافة دون ماء تسميد كافٍ', 'لأن لونه يصير أزرق', 'لأنه يتجمد'],
        optionsEn: ['After Day 7 net dry matter drops as shoots respire stored seed starch', 'Color turns blue', 'Stems freeze'],
        correctIndex: 0,
        explanationAr: 'اليوم 6-7 هو نقطة التوازن الذهبية لأعلى مادة جافة وأعلى إنزيمات وفيتامينات.',
        explanationEn: 'Days 6-7 hit the ideal nutrient/vitamin peak before seed endosperm reserves deplete.',
      },
      {
        questionAr: 'ما الشرط الأهم عند تجهيز صواني الزراعة المائية لمنع العفن وتلف الجذور؟',
        questionEn: 'What is the #1 rule for preventing mold inside hydroponic fodder trays?',
        optionsAr: ['تصريف الماء الزائد تماماً وعدم وقوف الماء + حرارة 18-21°م وتطهير البذور', 'غمر البذور طوال الأسبوع', 'إغلاق التهوية تماماً'],
        optionsEn: ['Instant tray drainage, 18-21°C cooling, and seed pre-sanitization', 'Submerging trays continuously', 'Zero ventilation'],
        correctIndex: 0,
        explanationAr: 'الماء الراكد والحرارة المرتفعة هما البيئة المباشرة لنمو الفطريات.',
        explanationEn: 'Standing water and temperatures above 24°C rapidly trigger mold outbreaks.',
      },
    ],
  },
  {
    iconId: 'bsf_insects',
    category: 'specialty',
    emoji: '🪲',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 60,
    learnAnythingSlug: 'entomology',
    learnAnythingTitleEn: 'Insect Bioconversion & BSF Protein',
    titleAr: 'دورة تربية ذبابة الجندي الأسود (إنتاج البروتين الحشري 42%)',
    titleEn: 'Black Soldier Fly (BSF): Biowaste Conversion to 42% Larvae Protein',
    summaryAr: 'تحويل المخلفات العضوية إلى يرقات غنية بالبروتين والدهون للدواجن والأسماك (بديل مسحوق السمك) + سماد فراس عالي الجودة في دورة 14 يوماً.',
    summaryEn: 'Convert organic food scraps into 42% protein larvae in 14 days: Love Cage mating, 5-day nursery, grow-out bins, and self-harvesting.',
    prerequisitesAr: ['دورة حياة ذبابة الجندي الأسود (بيضة ← يرقة ← عذراء ← حشرة بالغة لا تأكل)', 'انعدام نقل الأمراض عند BSF'],
    prerequisitesEn: ['Holometabolous 4-stage BSF life cycle', 'Why adults do not feed or carry disease'],
    conceptNodes: [
      { id: 'bs-1', labelAr: 'قفص التزاوج والإضاءة (Love Cage)', labelEn: 'Mating Cage & UV Sunlight', tagAr: 'تكاثر', tagEn: 'Mating', learnAnythingTopic: 'entomology' },
      { id: 'bs-2', labelAr: 'حضّانة الخمس أيام (5-DOL)', labelEn: '5-Day Hatchling Nursery', tagAr: 'تحضين', tagEn: 'Nursery', learnAnythingTopic: 'biology' },
      { id: 'bs-3', labelAr: 'التسمين السريع بالعضويات ورطوبة 70%', labelEn: '70% Moisture Biowaste Feeding', tagAr: 'تحويل', tagEn: 'Conversion', learnAnythingTopic: 'ecology' },
      { id: 'bs-4', labelAr: 'الحصاد الذاتي وتغذية الدجاج والسمك', labelEn: 'Self-Harvest & Poultry/Fish Use', tagAr: 'بروتين', tagEn: 'Feed', learnAnythingTopic: 'nutrition' },
    ],
    modules: [
      {
        id: 'bsf-m1',
        titleAr: 'قفص التزاوج الذهبي وتجميع البيض (Eggies)',
        titleEn: 'Love Cage Conditions & Egg Trap Design',
        durationMin: 15,
        objectiveAr: 'الحصول على كتل بيض غزيرة باستخدام الإضاءة المناسبة ورطوبة القفص.',
        objectiveEn: 'Achieve fertile mating at 27-30°C under bright sunlight or 4000K-6500K LED lights.',
        keyPointsAr: [
          'الحشرة البالغة لا تمتلك فماً للأكل ولا تنقل أي أمراض؛ تعيش فقط 5-8 أيام على الماء والضوء للتزاوج.',
          'التزاوج يحتاج ضوء شمس طبيعي مشرق (أو إضاءة LED قوية تحاكي الشمس) وحرارة 27-30°م.',
          'الأنثى تضع 500-900 بيضة في شقوق الخشب أو الكرتون المموج فوق وعاء جذاب مخمّر دون ملامسة السائل.'
        ],
        keyPointsEn: [
          'Adult BSF lack functional mouthparts and do not spread disease — mist cages lightly with water.',
          'Mating requires bright natural sun or high-CRI LED lighting at 27-30°C and 65%+ RH.',
          'Provide stacked corrugated wood/cardboard strips suspended above fermenting attractant.'
        ],
        exerciseAr: 'شغّل حاسبة BSF في التطبيق لمعرفة حجم المخلفات اليومية وإنتاج اليرقات المتوقع.',
        exerciseEn: 'Select Black Soldier Fly in Smart Feed Calculator to quantify substrate feeding rates.'
      },
      {
        id: 'bsf-m2',
        titleAr: 'حضّانة الصغار الخمسة أيام الأولى (5-DOL)',
        titleEn: 'Critical 5-Day Nursery Stage',
        durationMin: 15,
        objectiveAr: 'حفظ نسبة الفقس والبقاء لأعلى معدل قبل نقلها لأحواض التسمين.',
        objectiveEn: 'Raise resilient 5-day-old larvae (5-DOL) on moist chicken starter mash.',
        keyPointsAr: [
          'اليرقات حديثة الفقس مجهرية؛ تحتاج بيئة ناعمة وسهلة البلع مثل علف بادئ الدواجن المبلل (70% ماء).',
          'بعد 5 أيام تكبر 20 ضعفاً وتصبح قوية ومقاومة لبدء أكل فضلات الخضار والفواكه والمطابخ.',
          'تغطية حوض التحضين بمسحوق نخالة جافة عند الحواف يمنع تسلق اليرقات الصغار ليلاً.'
        ],
        keyPointsEn: [
          'Neonates start tiny on damp poultry starter mash (70% moisture) for Days 1-5.',
          'By Day 5 (5-DOL), larvae handle coarse vegetable, bakery, and kitchen scraps effortlessly.',
          'Keep upper bin walls dry and dusted with dry bran to stop nocturnal crawling escapes.'
        ],
        exerciseAr: 'راجع مستويات البروتين والدهون في حاسبة الحشرات ومقارنتها بمسحوق السمك.',
        exerciseEn: 'Inspect BSF protein (42%) and fat levels inside Smart Feed Calculator.'
      },
      {
        id: 'bsf-m3',
        titleAr: 'التحويل الحيوي وضبط الرطوبة (لا إغراق ولا جفاف)',
        titleEn: 'Bioconversion Ratios & Odor-Free Aeration',
        durationMin: 15,
        objectiveAr: 'تحويل كل 100 كجم فضلات عضوية إلى ~18-22 كجم يرقات حية في أسبوعين.',
        objectiveEn: 'Convert 100 kg food scraps into 18-22 kg live larvae without foul odor.',
        keyPointsAr: [
          'الرطوبة المثالية للخلطة 65-72% (عصرة الخفّ لا تسبّح اليرقات)؛ إذا ارتفعت أكثر تخلط بنخالة قمح جافة.',
          'عمق المخلفات في الحوض لا يزيد عن 10-12 سم لضمان التهوية وتنفس اليرقات.',
          'خلال 12-14 يوماً تكون اليرقات قد كبرت واستعدت للحصاد وهي بلون كريمي ممتليء.'
        ],
        keyPointsEn: [
          'Maintain substrate moisture at 65-72%; absorb excess juice using dry wheat bran or sawdust.',
          'Keep substrate depth under 12 cm so aerobic heat dissipates naturally.',
          'Harvest creamy plump white larvae around Days 12-14 before dark prepupa skin hardening.'
        ],
        exerciseAr: 'اختبر إعدادات الكمية المستهدفة لليرقات واحسب الحصة اليومية للمخلفات.',
        exerciseEn: 'Adjust biomass settings in Smart Feed Calculator for your BSF grow-out trays.'
      },
      {
        id: 'bsf-m4',
        titleAr: 'الحصاد الذاتي والتجفيف والاستخدام في الأعلاف',
        titleEn: 'Self-Harvest Ramps, Microwave/Drying & Poultry Feeding',
        durationMin: 15,
        objectiveAr: 'تجهيز يرقات آمنة حية أو مجففة للدجاج والأسماك والاستفادة من الفراس.',
        objectiveEn: 'Use 45° climbing ramps for prepupae and process clean feed pellets.',
        keyPointsAr: [
          'اليرقات التي تصبح داكنة اللون (ما قبل العذراء) تزحف تلقائياً للأعلى وتصعد منحدر 45° لتسقط في دلو تجميع نظيف.',
          'تقديم اليرقات الحية للدجاج والبلطي بنسبة 10-20% من العليقة يرفع المناعة بفضل حمض اللوريك الطبيعي!',
          'البقايا المتبقية في الحوض هي "فراس" (Frass) وهو سماد عضوي جاف ممتاز ومطرد طبيعي لبعض الآفات.'
        ],
        keyPointsEn: [
          'Mature dark prepupae naturally migrate up 45° crawl ramps into clean collection buckets.',
          'Rich in lauric acid, feeding 10-20% larvae dramatically strengthens poultry and fish gut immunity.',
          'Cure leftover BSF frass before applying as high-value organic garden fertilizer.'
        ],
        exerciseAr: 'اربط إنتاج BSF اليومي كإضافة طبيعية لحاسبة دجاج التسمين أو البلطي.',
        exerciseEn: 'Combine BSF larvae harvest output with your Broiler or Tilapia protein ration.'
      },
    ],
    quiz: [
      {
        questionAr: 'هل تنقل ذبابة الجندي الأسود البالغة الأمراض أو تلسع البشر مثل الذباب المنزلي؟',
        questionEn: 'Do adult Black Soldier Flies bite or spread diseases like houseflies?',
        optionsAr: ['لا، فالحشرة البالغة لا تمتلك فماً للأكل ولا تهبط على القمامة وتعيش أياماً قليلة للتزاوج فقط', 'نعم تنقل الأمراض بشدة', 'تتغذى على الدم'],
        optionsEn: ['No, adults have no feeding mouthparts and do not land on waste to eat', 'Yes, heavily', 'They feed on blood'],
        correctIndex: 0,
        explanationAr: 'لعدم وجود جهاز هضمي عامل لدى الحشرة البالغة، فهي لا تزور المنازل ولا تنقل مسببات الأمراض بل تتجه للماء والضوء.',
        explanationEn: 'Adult BSF only drink moisture/mist to live 5-8 days for reproduction — completely hygienic.',
      },
      {
        questionAr: 'ما الرطوبة المثالية لخلطة المخلفات في حوض تسمين يرقات BSF؟',
        questionEn: 'What is the ideal substrate moisture level in BSF grow-out bins?',
        optionsAr: ['65 - 72% (رطب بدون ماء سائل عائم)', '100% غرق كامل', '5% جاف كالصحراء'],
        optionsEn: ['65 - 72% moist without standing liquid', '100% flooded', '5% bone dry'],
        correctIndex: 0,
        explanationAr: 'الغرق بالماء يخنق اليرقات ويسبب روائح تعفن، بينما 65-72% تجعلها تتغذى وتنمو بأقصى سرعة.',
        explanationEn: '65-72% moisture allows effortless feeding while keeping bins aerobic and odor-free.',
      },
    ],
  },
  {
    iconId: 'vermicompost',
    category: 'specialty',
    emoji: '🪱',
    levelAr: 'مبتدئ ← متوسط',
    levelEn: 'Beginner → Intermediate',
    durationMinutes: 50,
    learnAnythingSlug: 'ecology',
    learnAnythingTitleEn: 'Soil Ecology & Vermicomposting',
    titleAr: 'دورة تربية الدود الأحمر والفيرمي كومبوست (الذهب الأسود)',
    titleEn: 'Vermicomposting: Red Wigglers, C:N Ratios & Worm Castings',
    summaryAr: 'إنتاج أغنى سماد عضوي حيوي (Vermicompost & Worm Tea) باستخدام ديدان الريد ويجلر والتايجر، وضبط التوازن الكربوني والنيتروجيني والحرارة.',
    summaryEn: 'Produce nutrient-dense worm castings and liquid tea using Eisenia fetida: C:N balancing, pH safety, and harvesting.',
    prerequisitesAr: ['مبادئ السلالة (Eisenia fetida) والفرق عن ديدان التربة', 'موازنة الكربون (البني) والنيتروجين (الأخضر)'],
    prerequisitesEn: ['Red Wiggler vs earthworm ecology', 'Carbon (Brown) to Nitrogen (Green) balancing'],
    conceptNodes: [
      { id: 'vm-1', labelAr: 'توازن الكربون والنيتروجين (30:1)', labelEn: 'Carbon : Nitrogen Ratio (30:1)', tagAr: 'توازن', tagEn: 'Balance', learnAnythingTopic: 'chemistry' },
      { id: 'vm-2', labelAr: 'الحرارة (15-25°م) والرطوبة 75%', labelEn: 'Temp (15-25°C) & 75% Moisture', tagAr: 'بيئة', tagEn: 'Habitat', learnAnythingTopic: 'ecology' },
      { id: 'vm-3', labelAr: 'الأغذية الممنوعة والحموضة', labelEn: 'Toxic Items & pH 6.5-7.5', tagAr: 'سلامة', tagEn: 'Safety', learnAnythingTopic: 'biology' },
      { id: 'vm-4', labelAr: 'صناعة شاي الكمبوست ومضاعفة المحاصيل', labelEn: 'Aerated Worm Tea & Harvest', tagAr: 'تطبيق', tagEn: 'Usage', learnAnythingTopic: 'botany' },
    ],
    modules: [
      {
        id: 'vermi-m1',
        titleAr: 'إعداد الفرشة وتوازن الكربون والنيتروجين',
        titleEn: 'Bedding Setup & Carbon-Nitrogen Balance',
        durationMin: 12,
        objectiveAr: 'توفير بيئة هوائية دافئة دون حرارة تخمر قاتلة للديدان.',
        objectiveEn: 'Build breathable bedding that never heats up above 28°C.',
        keyPointsAr: [
          'ابدأ بفرشة كربونية (كرتون ممزق خالٍ من الشمع، أوراق شجر جافة، ألياف جوز هند) رطوبة 75%.',
          'الدمج المتوازن: ثلثين مواد بنية (كربون) مع ثلث مخلفات خضراء (قشور فواكه وخضار أو روث أرانب/أبقار متحلل مسبقاً).',
          'لا تضع أبداً روث طيور طازج غير مختمر لأن حرارته والأمونيا تقتل الديدان فوراً.'
        ],
        keyPointsEn: [
          'Layer moist shredded unbleached cardboard, dry leaves, or coco coir at 75% moisture.',
          'Feed ~2 parts brown carbon bedding to 1 part green kitchen scraps or pre-aged manure.',
          'Never add fresh hot poultry manure — ammonia and thermophilic heat kill worms.'
        ],
        exerciseAr: 'شغّل حاسبة الفيرمي كومبوست لمعرفة معدل التغذية اليومي بالنسبة لوزن الدود لديك.',
        exerciseEn: 'Select Vermicomposting in Smart Feed Calculator and check daily scrap rations by worm kg.'
      },
      {
        id: 'vermi-m2',
        titleAr: 'قاعدة الأكل بمقدار النصف والممنوعات',
        titleEn: 'Feed Rate Rule & Forbidden Items',
        durationMin: 13,
        objectiveAr: 'حفظ رائحة الصندوق نظيفة كرائحة تراب الغابة وتفادي النمل والهاموش.',
        objectiveEn: 'Feed only what worms digest cleanly without attracting pests or sour odors.',
        keyPointsAr: [
          'يأكل الدود نحو 50% من وزنه يومياً في الظروف المثالية (مثلاً 2 كجم دود يستهلك ~1 كجم فضلات يومياً).',
          'ممنوع إضافة الحمضيات، البصل والثوم، الملح، الزيوت، اللحوم، ومنتجات الألبان في المزارع الصغيرة.',
          'دفن الأكل الجديد تحت طبقة 3 سم من الفرشة أو الكرتون يمنع ذباب الفاكهة نهائياً.'
        ],
        keyPointsEn: [
          'Red wigglers consume roughly half their body weight in organic scraps daily.',
          'Keep citrus peels, onions, garlic, dairy, meats, and salty foods out of worm bins.',
          'Bury fresh food scraps under 3 cm bedding to eliminate fruit flies completely.'
        ],
        exerciseAr: 'غيّر نوع الغذاء في الحاسبة بين بقايا النباتات وروث الحيوانات المختمر ولاحظ المعدلات.',
        exerciseEn: 'Compare Plant Scraps vs Aged Manure conversion inside Smart Feed Calculator.'
      },
      {
        id: 'vermi-m3',
        titleAr: 'فصل الديدان (المصيدة الضوئية) وتضاعف العدد',
        titleEn: 'Light-Migration Harvest & Rapid Reproduction',
        durationMin: 13,
        objectiveAr: 'فرز السماد الصافي عن الديدان والشرانق بسهولة تامة.',
        objectiveEn: 'Separate finished castings cleanly using worms natural light aversion.',
        keyPointsAr: [
          'الديدان تكره الضوء؛ اصنع هرم سماد تحت شمس خفيفة وانتظر 20 دقيقة فتتعمق كل الديدان للقاع وتأخذ الطبقة العلوية.',
          'أو استخدم نظام الصواني المتراكبة فتصعد الديدان تلقائياً للطبقات الجديدة للأكل وتترك السماد نقياً.',
          'يتضاعف عدد الديدان الحمراء كل 60-90 يوماً بالشرانق الصفراء الجميلة.'
        ],
        keyPointsEn: [
          'Dump castings into cones under bright light; worms dive downward leaving pure topsoil to scoop off.',
          'Stacked flow-through trays draw worms upward to fresh food automatically.',
          'Populations double every 60-90 days under stable 18-24°C shelter.'
        ],
        exerciseAr: 'استخدم جدول الفحص الأسبوعي لضمان بقاء الرطوبة والحرارة في النطاق الآمن.',
        exerciseEn: 'Follow scheduled moisture checks to maintain optimum cocoon hatching.'
      },
      {
        id: 'vermi-m4',
        titleAr: 'إنتاج "شاي الفيرمي كومبوست" للرش وتسميد البساتين',
        titleEn: 'Aerated Vermicompost Tea for Soil & Crops',
        durationMin: 12,
        objectiveAr: 'مضاعفة الميكروبات النافعة لزيادة مناعة المزروعات في المزرعة.',
        objectiveEn: 'Brew microbe-rich aerated worm tea for foliar immunity and drip lines.',
        keyPointsAr: [
          'نقع 1 كجم فيرمي كومبوست في قماش مسامي داخل 20 لتر ماء خالٍ من الكلور مع ملعقة دبس قصب ومضخة هواء حوض سمك 24 ساعة.',
          'يُرش الشاي طازجاً خلال 4 ساعات على أوراق الأشجار المثمرة والمزروعات أو عبر نظام التنقيط.',
          'يرفع الفيرمي كومبوست احتفاظ التربة بالماء ويُغني عن كثير من الأسمدة الكيميائية.'
        ],
        keyPointsEn: [
          'Steep 1 kg castings in 20 L dechlorinated water with 1 tbsp molasses and an aquarium air-stone for 24h.',
          'Apply freshly brewed tea within 4 hours to orchard roots or leaves.',
          'Beneficial microbes boost plant vigor and improve sandy soil water retention.'
        ],
        exerciseAr: 'ادرس دمج الفيرمي مع كورس الفطر والأشجار المثمرة لدائرة إنتاج متكاملة في المزرعة.',
        exerciseEn: 'Connect Vermicompost castings back to the Fruit Trees & Mushroom courses.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما كمية الغذاء اليومي التقريبية التي يلتهمها الدود الأحمر في الظروف المثالية؟',
        questionEn: 'Approximately how much scrap weight can Red Wigglers consume per day?',
        optionsAr: ['نحو 50% (نصف) وزن الدود نفسه يومياً', '100 ضعف وزنها في الساعة', 'لا تأكل شيئاً'],
        optionsEn: ['Roughly 50% of their own body weight daily', '100x their weight hourly', 'Nothing'],
        correctIndex: 0,
        explanationAr: 'كيلو واحد من الدود السليم في حرارة 20°م يستهلك قرابة نصف كيلو مخلفات مجهزة يومياً.',
        explanationEn: 'Healthy Eisenia fetida worms process about half their body mass daily without overheating.',
      },
      {
        questionAr: 'لماذا يُمنع وضع روث الدواجن الطازج مباشرة دون تكمير في صندوق الدود؟',
        questionEn: 'Why must fresh poultry manure never be placed un-composted into worm bins?',
        optionsAr: ['لارتفاع حرارته وتركيز الأمونيا الذي يقتل الديدان فوراً', 'لأنه أبيض اللون', 'لأنه يجذب الفراشات'],
        optionsEn: ['High ammonia and thermophilic heating quickly kill worms', 'Because it is white', 'Attracts butterflies'],
        correctIndex: 0,
        explanationAr: 'يجب تبريد وتخمير أي سماد حيواني حار هوائياً أولاً لمدة أسابيع وغسله قبل إضافته تدريجياً.',
        explanationEn: 'Hot manures must be pre-composted and leached of ammonia salts before feeding.',
      },
    ],
  },
  {
    iconId: 'solar_pump',
    category: 'solar',
    emoji: '☀️',
    levelAr: 'مبتدئ ← مهندس مشروع',
    levelEn: 'Beginner → Project Engineer',
    durationMinutes: 70,
    learnAnythingSlug: 'solar-energy',
    learnAnythingTitleEn: 'Solar Photovoltaics & Well Hydraulics',
    titleAr: 'دورة هندسة منظومات الضخ الشمسي للآبار الفلاحية (كامبردج & FAO)',
    titleEn: 'Solar Well Pumping Engineering: TDH, VFD Inverters & Array Strings',
    summaryAr: 'الكورس الهندسي التطبيقي لحساب الرفع الديناميكي الكلي (TDH)، اختيار مضخة AC vs DC، توزيع سلاسل الألواح (Series/Parallel) لحماية الإنفرتير، والحماية المزدوجة.',
    summaryEn: 'Master Total Dynamic Head (TDH) hydraulics, AC 3-phase VFD vs DC BLDC pumps, open-circuit voltage string limits (Voc), and hybrid sizing.',
    prerequisitesAr: ['الفرق بين عمق البئر الساكن والرفع الكلي TDH', 'فهم فولتية الألواح Voc مقابل جهد الإنفرتير'],
    prerequisitesEn: ['Static water level vs Total Dynamic Head (TDH)', 'PV Voc voltage vs inverter DC limits'],
    conceptNodes: [
      { id: 'sl-1', labelAr: 'هيدروليك البئر والرفع الكلي TDH', labelEn: 'Hydraulic Head (TDH) & Flow', tagAr: 'هيدروليك', tagEn: 'Hydraulics', learnAnythingTopic: 'physics' },
      { id: 'sl-2', labelAr: 'المضخات المترددة AC vs المستمرة DC', labelEn: 'AC VFD vs DC BLDC Pumps', tagAr: 'محركات', tagEn: 'Motors', learnAnythingTopic: 'electrical-engineering' },
      { id: 'sl-3', labelAr: 'سلاسل الألواح (Voc & MPPT Range)', labelEn: 'PV String Wiring & Voc Safety', tagAr: 'طاقة', tagEn: 'Solar PV', learnAnythingTopic: 'solar-energy' },
      { id: 'sl-4', labelAr: 'المنظومة الهجينة والحماية من الصواعق', labelEn: 'Hybrid Backup & SPD Earthing', tagAr: 'أمان', tagEn: 'Protection', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'solar-m1',
        titleAr: 'حساب الرفع الديناميكي الكلي TDH ومعدل التدفق اليومي',
        titleEn: 'Calculating True Total Dynamic Head (TDH)',
        durationMin: 20,
        objectiveAr: 'عدم شراء مضخة تضعف عن دفع الماء بسبب نسيان الانخفاض والاحتكاك.',
        objectiveEn: 'Include static depth, drawdown, tank elevation, and pipe friction losses accurately.',
        keyPointsAr: [
          'الرفع الكلي TDH = مستوى الماء الديناميكي أثناء السحب + ارتفاع الخزان فوق الأرض + فاقد الاحتكاك في الأنابيب.',
          'تكبير قطر الأنبوب من 2 إلى 3 بوصة يخفض ضياع الاحتكاك بأكثر من النصف!',
          'قانون الطاقة الهيدروليكية: الطاقة = (التدفق م³/س × الرفع م × 9.81) ÷ (3600 × كفاءة المضخة).'
        ],
        keyPointsEn: [
          'TDH = Dynamic drawdown depth + above-ground tank height + pipe friction loss.',
          'Upsizing pipe diameter significantly lowers friction head loss and pump wattage.',
          'Always apply safety sizing based on Peak Sun Hours (PSH ~4.5-6.0h depending on season).'
        ],
        exerciseAr: 'افتح حاسبة الطاقة الشمسية (تبويب الطاقة الشمسية) وأدخل عمق بئرك والتدفق اليومي م³.',
        exerciseEn: 'Open the Solar Pump tab and enter your well depth and m³/day flow target.'
      },
      {
        id: 'solar-m2',
        titleAr: 'الاختيار بين مضخة DC بدون فحمات ومضخة AC بالعاكس VFD',
        titleEn: 'Choosing Between DC BLDC and AC 3-Phase VFD Pumps',
        durationMin: 15,
        objectiveAr: 'تجنب هدر المال في النظام الخطأ حسب قدرة المحرك.',
        objectiveEn: 'Match DC BLDC for small wells (<2.2 kW) vs AC 3-phase VFD for large agricultural bores.',
        keyPointsAr: [
          'تحت 2 حصان / آبار قريبة وسقي مواشي: مضخات DC BLDC ممتازة (تعمل حتى مع الغيوم الخفيفة بدون عاكس ضخ ضخم).',
          'فوق 3 حصان وللأعماق الكبيرة: محركات AC 3-Phase مع عاكس VFD هي المعيار الصناعي الأرخص صيانة وتوفراً.',
          'ضرب قدرة المضخة بمعامل 1.3 إلى 1.45 عند تحديد قدرة ألواح الطاقة الشمسية (Wp) لتشغيل مستقر طوال النهار.'
        ],
        keyPointsEn: [
          'Small wells (<2 HP) excel with DC brushless pumps that start effortlessly in low morning light.',
          'Larger bores (>3 HP) standardize on 3-phase AC submersible pumps driven by Solar VFD inverters.',
          'Oversize PV array wattage by 1.3x-1.45x over motor kW to sustain full speed across morning/afternoon.'
        ],
        exerciseAr: 'جرّب مقارنة التقرير الهندسي بين مضخة AC و DC في نفس الحاسبة.',
        exerciseEn: 'Compare AC vs DC motor recommendations in SolarPumpCalculator.'
      },
      {
        id: 'solar-m3',
        titleAr: 'تصميم سلاسل الألواح (Strings) وحماية مدخل الإنفرتير',
        titleEn: 'String Sizing (Series vs Parallel) & Cold-Weather Voc',
        durationMin: 20,
        objectiveAr: 'حساب الحد الأقصى للجهد حتى لا يحترق العاكس في شتاء الفجر البارد.',
        objectiveEn: 'Keep cold-morning Series Voc safely below Inverter Max DC Voltage limit.',
        keyPointsAr: [
          'في توصيل التوالي (Series): يجمع الفولت ويثبت الأمبير. وفي التوازي (Parallel): يثبت الفولت ويجمع الأمبير.',
          'الإنفرتير 380V يعمل أفضل عند نطاق MPPT قرابة 520-620 فولت؛ ولا يتخطى أبداً 800 فولت أقصى حد في الشتاء!',
          'يرتفع فولت الدائرة المفتوحة Voc للألواح في الشتاء البارد بنسبة ~10-12% — راعِ معامل الأمان هذا دائماً.'
        ],
        keyPointsEn: [
          'Series strings sum voltage while parallel strings sum amperage.',
          '380V Solar VFDs operate ideally around 520-620V Vmp, always keeping cold-weather Voc <800V max.',
          'Never skip the ~10-12% cold-temperature Voc voltage spike margin.'
        ],
        exerciseAr: 'راجع جدول "توزيع سلاسل الألواح" الذي تحسبه أداة الطاقة الشمسية وتحقّق من عدد الألواح في السلسلة.',
        exerciseEn: 'Check the generated Series × Parallel string breakdown inside the Solar report.'
      },
      {
        id: 'solar-m4',
        titleAr: 'منظومات الحماية، التأريض، والربط الهجين مع المولد',
        titleEn: 'Surge Arresters, Dry-Run Sensors & Hybrid Generators',
        durationMin: 15,
        objectiveAr: 'حماية استثمار المضخة الغاطسة داخل البئر لعشرات السنين.',
        objectiveEn: 'Install dry-run probes, lightning SPDs, and earthing for long motor life.',
        keyPointsAr: [
          'ممنوع تماماً ترك مضخة بدون حساس انخفاض منسوب الماء (Dry-Run Probe) أو حماية VFD ضد الدوران الجاف.',
          'تركيب مانعة صواعق DC Surge Arrester وتأريض إطارات الألواح ومبنى العاكس يحمي اللوحات الإلكترونية.',
          'عند التوصيل بمولد ديزل احتياطي: اختر عاكساً هجيناً واضبط قدرة المولد 1.8 إلى 2.2 ضعف قدرة المضخة.'
        ],
        keyPointsEn: [
          'Always wire dry-run water-level sensors to stop the pump instantly if drawdown drops below intake.',
          'Fit DC/AC Surge Protection Devices (SPDs) and ground all PV aluminum rails properly.',
          'Backup diesel generators should be sized 1.8-2.2x pump kW to handle motor inertia cleanly.'
        ],
        exerciseAr: 'صدّر التقرير الهندسي الكامل لمنظومتك بصيغة PDF أو HTML عبر زر التصدير في الحاسبة.',
        exerciseEn: 'Export the full engineering Solar PDF report directly from SolarPumpCalculator.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يجب ضرب قدرة المحرك بمعامل 1.3 إلى 1.45 عند اختيار إجمالي واط الألواح الشمسية؟',
        questionEn: 'Why are solar panels typically oversized by 1.3x-1.45x relative to pump motor wattage?',
        optionsAr: ['لتعويض حرارة الألواح، الغبار، الفواقد، وتشغيل المضخة بكفاءة صباحاً وعصراً', 'لإضاعة الكهرباء', 'لتلوين الألواح'],
        optionsEn: ['To offset panel heat derating, inverter/cable losses, and maintain flow outside noon', 'To waste energy', 'For panel appearance'],
        correctIndex: 0,
        explanationAr: 'اللوح يفقد نحو 15-20% من قدرته الاسمية تحت شمس الصحراء الحارة؛ لذا المعامل 1.35x يضمن تدفقاً مستقراً 6-8 ساعات.',
        explanationEn: 'Hot ambient conditions reduce panel wattage by ~15-20%; oversizing ensures 6-8 hours of full flow.',
      },
      {
        questionAr: 'ماذا يحدث لفولتية سلسلة الألواح (Voc) في الصباح الشتوي البارد مقارنة بالظهر الصيفي؟',
        questionEn: 'What happens to a solar PV string Open-Circuit Voltage (Voc) on a freezing winter morning?',
        optionsAr: ['ترتفع الفولتية وقد تتلف الإنفرتير إذا كانت قريبة من الحد الأقصى', 'تهبط إلى الصفر', 'تنعكس الأقطاب'],
        optionsEn: ['Voc rises significantly and can damage an inverter if oversized in series', 'Drops to zero', 'Reverses polarity'],
        correctIndex: 0,
        explanationAr: 'جهد الألواح له معامل حراري سالب: كلما انخفضت الحرارة ارتفع الجهد Voc؛ لذا يجب ترك هامش أمان 12-15% عن أقصى تحمل للعاكس.',
        explanationEn: 'Solar cells generate higher voltage when cold; always leave a 12-15% Voc safety headroom.',
      },
    ],
  },
];
