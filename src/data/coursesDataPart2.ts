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
      {
        id: 'azolla-m5',
        titleAr: 'ضبط عمق الحوض، التظليل الصيفي، والتسميد الفوسفاتي (FAO & INRAA)',
        titleEn: 'FAO & INRAA Pond Depth (15–25 cm), Summer Shade & Phosphorus Balance',
        durationMin: 12,
        objectiveAr: 'تطبيق معايير المعهد الوطني INRAA ومنظمة الفاو لإنتاج مستدام قدره ~0.25 كجم/م²/يوم.',
        objectiveEn: 'Hold 15–25 cm water depth, 25–50% shade cloth, and weekly TSP doses for 3–5 day doubling.',
        keyPointsAr: [
          'يُحفظ عمق الماء عند 15–25 سم مع قاعدة تربة طينية 3 سم، وتُجدد 25% من المياه كل شهر لتفادي تراكم الأملاح والطحالب الخيطية.',
          'أضف 5–10 جم سوبر فوسفات ثلاثي/م² كل 7–10 أيام وركّب تظليل 25–50% لمنع احمرار السرخس فوق 32°م.',
          'احصد 25–35% من الغطاء كل يومين فقط واغسلها بماء نظيف قبل تقديمها للدواجن أو البلطي.'
        ],
        keyPointsEn: [
          'Maintain 15–25 cm stagnant water depth over a 3 cm soil base and swap 25% water monthly.',
          'Dose 5–10 g TSP/m² every 7–10 days and install 25–50% shade net above 30°C.',
          'Skim only 25–35% of mat every 2 days and rinse cleanly before feeding poultry or fish.'
        ],
        exerciseAr: 'راجع لوحة FAO/INRAA للأزولا في صفحة النتائج لتقدير مساحة الأحواض واللقاح البدئي.',
        exerciseEn: 'Open the FAO/INRAA Azolla panel inside ResultsView to verify pond area and starter inoculum kg.'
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
      {
        questionAr: 'كم نسبة الحصاد المثالية من سطح حوض الأزولا في المرة الواحدة لمنع غزو الطحالب واستدامة النمو؟',
        questionEn: 'What sustainable fraction of the pond surface should be skimmed per harvest cycle?',
        optionsAr: ['25–35% فقط مع ترك غطاء متواصل على السطح', '100% تفريغ كامل يومياً', '0% عدم الحصاد'],
        optionsEn: ['25–35% only to preserve continuous floating cover', '100% stripped bare daily', '0% never harvest'],
        correctIndex: 0,
        explanationAr: 'إبقاء 65–75% من السطح مغطى يحجب الضوء عن الطحالب المنافسة ويضمن تضاعف الكتلة خلال 3–5 أيام.',
        explanationEn: 'Leaving 65–75% mat coverage shades out competing algae and keeps doubling times under 5 days.',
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
      {
        id: 'alfalfa-m5',
        titleAr: 'المسار التقني للزراعة والتسميد الفوسفو-بوتاسي (دليل ITGC & ICARDA)',
        titleEn: 'ITGC (itgc.dz) & ICARDA Seeding Density, P-K Fertilization & Cutting Frequency',
        durationMin: 12,
        objectiveAr: 'تطبيق معيار المعهد التقني للمحاصيل الكبرى (ITGC): 20–25 كجم بذور/هـ وتسميد P-K لتحقيق 60–80 طن أخضر/هـ.',
        objectiveEn: 'Apply 20–25 kg/ha inoculated seed, 90–150 U P-K dressings, and 30–45d cuts at 6–8 cm stubble.',
        keyPointsAr: [
          'معدل البذر القياسي في دليل ITGC: 20–25 كجم/هكتار على عمق سطحي 1–1.5 سم مع تطعيم البذور ببكتيريا العقد الجذرية.',
          'تستغني الفصة الناضجة عن الآزوت المعدني الكبير لكنها تستهلك الفوسفور (90–120 وحدة P₂O₅) والبوتاسيوم (120–150 وحدة K₂O) سنوياً.',
          'ترك ارتفاع حش 6–8 سم فوق التاج يسرّع النمو ويؤمّن 4–6 حشات بفاصل 30–45 يوماً في الأنظمة المسقية.'
        ],
        keyPointsEn: [
          'ITGC recommends 20–25 kg/ha Rhizobium-inoculated seed sown shallowly (1–1.5 cm) onto a rolled firm bed.',
          'Supply 90–120 U P₂O₅ and 120–150 U K₂O annually for stand longevity and 60–80 t/ha green yields.',
          'Cut cleanly 6–8 cm above the crown every 30–45 days at 10% flowering.'
        ],
        exerciseAr: 'تفقد بطاقة ITGC/ICARDA أسفل النتائج لمعرفة كمية البذور والمساحة التقديرية.',
        exerciseEn: 'Inspect the ITGC/ICARDA Alfalfa Telemetry Panel in ResultsView.'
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
      {
        questionAr: 'ما العنصران اللذان تستهلكهما الفصة (البرسيم الحجازي) بكثرة في التسميد السنوي حسب دليل ITGC رغم تثبيتها للنيتروجين؟',
        questionEn: 'Which two macronutrients require heavy annual replenishment in ITGC alfalfa itineraries?',
        optionsAr: ['الفوسفور (P₂O₅) والبوتاسيوم (K₂O)', 'الرصاص والكلور', 'السكر واليوريا المفرطة'],
        optionsEn: ['Phosphorus (P₂O₅) and Potassium (K₂O)', 'Lead and chlorine', 'Heavy nitrogen alone'],
        correctIndex: 0,
        explanationAr: 'تثبت الفصة الآزوت حيوياً، لكن كثافة الحشات تستنزف الفوسفور والبوتاسيوم اللازمين لصحة الجذور ومقاومة البرد.',
        explanationEn: 'Frequent cuts deplete soil P and K reserves rapidly despite biological nitrogen fixation.',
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
      {
        id: 'mar-m5',
        titleAr: 'كثافة الأقفاص البحرية، صيانة الشباك، والأمونيا (CNRDPA & FAO)',
        titleEn: 'CNRDPA & FAO Sea-Cage Density (15–25 kg/m³), Net Swap & Strict DO',
        durationMin: 12,
        objectiveAr: 'الالتزام بحدود CNRDPA/FAO للكثافة، الأكسجين (>5.5 mg/L)، وتجنب الفيبريو في الصيف.',
        objectiveEn: 'Hold harvest density at 15–25 kg/m³, swap biofouled nets every 15–30 days, and track DO/NH₃ limits.',
        keyPointsAr: [
          'إبقاء الكثافة النهائية في الأقفاص البحرية عند 15–25 كجم/م³ مع نظافة وتبديل الشباك كل 15–30 يوماً لضمان تجدد الأكسجين.',
          'ضبط الأمونيا غير المتأينة NH₃ أقل من 0.02 mg/L والأكسجين المذاب فوق 5.5 mg/L خاصة عند حرارة >26.5°م.',
          'التحصين المبكر وإرسال عينات مائية لمخبر CNRDPA أو البيطري عند ملاحظة قرح الزعانف.'
        ],
        keyPointsEn: [
          'Maintain harvest sea-cage biomass at 15–25 kg/m³ and clean/swap nets every 15–30 days.',
          'Hold NH₃ <0.02 mg/L and DO >5.5 mg/L, cutting feeds 30% during thermal peaks >26.5°C.',
          'Coordinate juvenile vaccination and rapid fin-lesion diagnostics with a marine veterinarian.'
        ],
        exerciseAr: 'افحص لوحة CNRDPA/FAO للاستزراع البحري في صفحة النتائج.',
        exerciseEn: 'Review the CNRDPA/FAO Mariculture Telemetry Panel in ResultsView.'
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
      {
        questionAr: 'كل كم يوم ينصح بتبديل أو تنظيف شباك الأقفاص البحرية وفق إرشادات CNRDPA وFAO لتفادي هبوط الأكسجين؟',
        questionEn: 'How often should marine cage nets be cleaned or swapped to prevent biofouling hypoxia?',
        optionsAr: ['كل 15–30 يوماً حسب نمو العوالق', 'مرة كل 10 سنوات', 'لا تنظف أبداً'],
        optionsEn: ['Every 15–30 days depending on biofouling rate', 'Once every 10 years', 'Never'],
        correctIndex: 0,
        explanationAr: 'انسداد مسام الشبكة بالطحالب والمحار يمنع مرور التيار البحري، مما يخفض الأكسجين المذاب داخل القفص بسرعة.',
        explanationEn: 'Algal biofouling chokes water flow inside cages, causing localized hypoxia during summer calm tides.',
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
      {
        id: 'fruit-m5',
        titleAr: 'كثافات الغرس الثلاثية، التقليم، ومكافحة عين الطاووس (دليل ITAFV)',
        titleEn: 'ITAFV Planting Density Tiers, 3-Stage Pruning & Peacock Spot Protection',
        durationMin: 12,
        objectiveAr: 'الاختيار بين النظام التقليدي (100 شجرة/هـ) وشبه المكثف والمكثف (400 شجرة/هـ) وتطبيق تقليم التكوين والإثمار والتجديد.',
        objectiveEn: 'Select 100 vs 200 vs 400 trees/ha spacings, apply 3-stage canopy pruning, and control leaf spot.',
        keyPointsAr: [
          'أدلة ITAFV تحدد 100–120 شجرة/هكتار للزيتون البعلي (10×10م)، 150–285 لشبه المكثف، وحوالي 400 شجرة/هـ للمكثف المسقي.',
          'التقليم (نوفمبر–مارس) ينقسم لـ: تقليم التكوين (سنة 1–3)، الإثمار السنوي لفتح القلب للإضاءة، والتجديد للأشجار الهرمة.',
          'فتح قلب الشجرة (Gobelet) ومعالجة النحاس خريفاً وربيعاً يقيان من مرض عين الطاووس وتبادل الحمل.'
        ],
        keyPointsEn: [
          'ITAFV spacing guides span 100–120 trees/ha (rainfed 10×10m), 150–285 (semi-intensive), and 400+ (fertigated).',
          'Schedule November–March pruning across formation, light annual production, and rejuvenation phases.',
          'Open canopy interiors plus spring/autumn copper protect leaves from peacock-spot defoliation.'
        ],
        exerciseAr: 'افتح لوحة ITAFV للأشجار المثمرة في النتائج لمقارنة المساحة البعلية بالمكثفة وعدد القطارات.',
        exerciseEn: 'Check the ITAFV Orchard panel inside ResultsView for extensive vs intensive area and drip emitters.'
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
      {
        questionAr: 'كم شجرة زيتون يُغرس في الهكتار الواحد في النظام البعلي التقليدي مقابل النظام المكثف وفق دليل ITAFV؟',
        questionEn: 'What planting densities correspond to extensive rainfed vs intensive fertigated olive orchards in ITAFV guides?',
        optionsAr: ['100–120 شجرة/هـ تقليدي مقابل ~400 شجرة/هـ مكثف', '5 شجرات/هـ مقابل 10 شجرات', '10,000 شجرة بعلية'],
        optionsEn: ['100–120 trees/ha extensive vs ~400 trees/ha intensive', '5 vs 10 trees/ha', '10,000 rainfed'],
        correctIndex: 0,
        explanationAr: 'النظام البعلي يحتاج مساحة واسعة (10×10م) للتزود بماء الأمطار، بينما يسمح التقطير الموضعي بغرس 400 شجرة/هكتار.',
        explanationEn: 'Rainfed trees require wide 10×10m moisture catchments whereas fertigated orchards sustain 400+ trees/ha.',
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
      {
        id: 'spir-m5',
        titleAr: 'كثافة الحصاد (0.4–0.6 كجم/م³)، قرص سيشي والدمج مع الأسماك (FAO & CNRDPA)',
        titleEn: 'FAO & CNRDPA Harvest Density (0.4–0.6 kg/m³), Secchi & Effluent Reuse',
        durationMin: 12,
        objectiveAr: 'تحديد توقيت الحصاد بقرص سيشي 1.5–2.5 سم والحماية بالتظليل 30% في ذروة الصيف.',
        objectiveEn: 'Time morning harvests at 1.5–2.5 cm Secchi depth and protect thin cultures from photo-oxidation.',
        keyPointsAr: [
          'أدلة FAO تحدد الكثافة الإنتاجية المستدامة عند 0.4–0.6 كجم/م³ (400–600 ملغم/لتر) وعمق حوض مجرى 20 سم.',
          'الحصاد الصباحي قبل العاشرة عند شفافية سيشي 1.5–2.5 سم بمصفاة 30–40 ميكرون يعظّم محتوى البروتين.',
          'تجديد المغذيات (نيتروجين، فوسفات، حديد) يتناسب طردياً مع الوزن الجاف المحصود يومياً.'
        ],
        keyPointsEn: [
          'Maintain 20 cm raceway ponds at 0.4–0.6 kg/m³ biomass to avoid self-shading crashes.',
          'Skim before 10:00 AM via 30–40 μm screens once Secchi depth reaches 1.5–2.5 cm.',
          'Dose N, P & Fe strictly proportional to dry weight harvested each morning.'
        ],
        exerciseAr: 'افحص لوحة FAO/CNRDPA للسبيرولينا في نتائج الحاسبة لحساب مساحة المجرى وحجمه.',
        exerciseEn: 'Check the FAO/CNRDPA Spirulina panel in ResultsView for raceway area and pond m³.'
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
      {
        questionAr: 'ما قراءة قرص سيشي (Secchi Disk) التي تشير إلى جاهزية حوض السبيرولينا للحصاد الصباحي؟',
        questionEn: 'What Secchi disk reading signals optimal Spirulina density (0.4–0.6 kg/m³) ready for harvest?',
        optionsAr: ['نحو 1.5 إلى 2.5 سم', '200 سم (ماء صافٍ تماماً)', '0.1 سم أسود'],
        optionsEn: ['Roughly 1.5 to 2.5 cm visibility', '200 cm crystal clear', '0.1 cm black sludge'],
        correctIndex: 0,
        explanationAr: 'تكاثف الخضرة إلى شفافية 1.5–2.5 سم يعني بلوغ كثافة الحصاد 0.4–0.6 كجم/م³ دون حجب للضوء أو تدهور المزرعة.',
        explanationEn: 'A 1.5–2.5 cm Secchi depth marks peak 0.4–0.6 kg/m³ density ready for 30–40 μm harvesting.',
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
      {
        id: 'hydro-m5',
        titleAr: 'اقتصاديات المياه 95% وهندسة الغرفة المستنبتة (دليل ICARDA & FAO)',
        titleEn: 'ICARDA & FAO Hydroponic Fodder Room Engineering & 95% Water Economy',
        durationMin: 12,
        objectiveAr: 'حساب كمية الشعير الجاف اليومية، عدد الصواني، وميلان الصرف 3–5% لمنع الفطريات.',
        objectiveEn: 'Calculate dry barley seed inputs (1:6.5 ratio), 3–5% drain slope, and mold prevention.',
        keyPointsAr: [
          'يوفر نظام الشعير المستنبت نحو 95% من مياه الري التقليدي (1.5–2 لتر/كجم علف أخضر) وينتج 6–7 أضعاف وزن البذور خلال 7 أيام.',
          'تصميم الرفوف بميل 3–5% مع نقع وتعقيم البذور قبل التبريد على 18–22°م يقطع الطريق على عفن Pythium.',
          'يتطلب تجديد الهواء 4 مرات/ساعة مع إضاءة LED من اليوم الثالث لتحسين الكلوروفيل والقيمة الفيتامينية.'
        ],
        keyPointsEn: [
          'Save ~95% water (1.5–2 L/kg fodder) while converting 1 kg dry barley into 6–7 kg fresh green mats in 7 days.',
          'Slope trays 3–5% for zero standing water, sanitize seeds pre-soak, and cool room below 22°C.',
          'Provide 4 air changes/hour plus cool-white LEDs from Day 3 to boost chlorophyll & vitamins.'
        ],
        exerciseAr: 'افتح لوحة ICARDA/FAO للاستنبات في النتائج لمراجعة وزن البذور اليومي وعدد الصواني الكلي.',
        exerciseEn: 'Open the ICARDA/FAO Hydroponics panel inside ResultsView for daily seed & total 8-day tray counts.'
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
      {
        questionAr: 'كم ضعفاً ينتج 1 كجم من حبوب الشعير الجافة علفاً مستنبتاً طازجاً خلال دورة 7 أيام في أنظمة ICARDA؟',
        questionEn: 'Roughly how much fresh green fodder does 1 kg dry barley seed produce over a 7-day ICARDA cycle?',
        optionsAr: ['6 إلى 7 كجم علف أخضر طازج', '0.5 كجم فقط', '50 كجم'],
        optionsEn: ['6 to 7 kg fresh green fodder', '0.5 kg only', '50 kg'],
        correctIndex: 0,
        explanationAr: 'يرتفع الوزن الطازج 6–7 أضعاف بامتصاص الماء ونمو الجذور والبراعم، مما يوفر إنتاجاً مستمراً على مدار السنة بأقل مساحة.',
        explanationEn: 'Fresh weight scales 6–7× within 7 days using ~95% less water than field-irrigated forage.',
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
      {
        id: 'bsf-m5',
        titleAr: 'ضبط الحرارة (<36°م)، بيت التزاوج، ومعاملة اليرقات صحياً (FAO & Eawag)',
        titleEn: 'FAO & Eawag Thermal Control, Love-Cage Lighting & Blanching Safety',
        durationMin: 12,
        objectiveAr: 'منع هروب اليرقات بالحفاظ على سمك ≤8 سم بالصينية وضمان أمان التغذية للدواجن والأسماك.',
        objectiveEn: 'Cap waste tray depth at ≤8 cm, stimulate adult mating at 60–90% RH, and blanch larvae cleanly.',
        keyPointsAr: [
          'أدلة FAO وEawag تحدد عمق المخلفات في الصينية بـ ≤8 سم لتفادي سخونة القلب >36°م وهروب اليرقات.',
          'تزاوج الحشرات البالغة يحتاج رطوبة 60–90% وإضاءة شمسية طبيعية أو مصابيح طيفية خاصة في بيت التزاوج.',
          'غلي اليرقات سريعاً (Blanching) أو تجفيفها على 70–85°م بعد الحصاد يرفع الصلاحية ويمنع نقل ممرضات المخلفات.'
        ],
        keyPointsEn: [
          'Keep substrate tray layers ≤8 cm thick so core metabolic heat never exceeds 36°C.',
          'Provide 60–90% RH plus bright natural sunlight or BSF-spectrum LEDs in the adult mating cage.',
          'Rinse and blanch or oven-dry larvae (70–85°C) to ensure feed hygiene and shelf life.'
        ],
        exerciseAr: 'راجع لوحة FAO/Eawag للـ BSF أسفل النتائج لمعرفة مساحة الصواني والمحصول المتوقع.',
        exerciseEn: 'Review the FAO/Eawag BSF telemetry panel in ResultsView for tray m² and harvest output.'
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
      {
        questionAr: 'متى يوصى بحصاد يرقات ذبابة الجندي الأسود للحصول على أعلى قيمة من البروتين والدهون القابلة للهضم؟',
        questionEn: 'At which larval stage does FAO/Eawag recommend harvesting BSF for peak digestible protein & fat?',
        optionsAr: ['الطور الخامس الكريمي-الفاتح قبيل التحول لعذراء سوداء صلبة', 'بعد خروج الذبابة الطائرة', 'وهي بيض مجهري'],
        optionsEn: ['Late 5th-instar creamy stage right before black chitin pupation', 'After adults fly away', 'As microscopic eggs'],
        correctIndex: 0,
        explanationAr: 'قبل اسوداد القشرة (Chitin) تصل اليرقة لأعلى وزن وتركيز غذائي بأقل نسبة ألياف كيتينية غير مهضومة.',
        explanationEn: 'Pre-darkening late instars maximize lipid/protein digestibility without tough black chitin shells.',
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
      {
        id: 'vermi-m5',
        titleAr: 'رطوبة 70–80%، العتبة القاتلة >35°م، ونسبة نضج C:N <15 (دليل FAO)',
        titleEn: 'FAO Moisture Band (70–80%), Lethal Temp Guard & Final C:N <15 Standard',
        durationMin: 12,
        objectiveAr: 'تطبيق حدود الفاو لأحواض الدود الأحمر: رطوبة 70–80%، حرارة 15–25°م، وتخمير مسبق 21 يوماً.',
        objectiveEn: 'Hold 70–80% bed moisture, 15–25°C temp, pre-compost manure 21d, and test maturity at C:N <15.',
        keyPointsAr: [
          'أدلة FAO تحدد رطوبة الفرشة عند 70–80% لأن الدود يتنفس عبر جلده الرطب، مع تصريف ميلان 2% لجمع شاي الفيرمي.',
          'الحرارة المثالية 15–25°م (قاتلة فوق 35°م)، لذا تضاف التغذية على شكل طبقات رقيقة 5–7 سم على السطح فقط.',
          'ينضج الفيرمي كومبوست خلال 45–60 يوماً عند توازن pH 6.5–7.5 ونسبة كربون إلى نيتروجين أقل من 15:1.'
        ],
        keyPointsEn: [
          'Hold bed moisture strictly at 70–80% (1–2 drops on squeeze) with a 2% floor slope to drain excess vermiwash.',
          'Keep core temperature 15–25°C (lethal >35°C) by feeding thin 5–7 cm surface ribbons only.',
          'Mature castings harvest in 45–60 days once neutral pH 6.5–7.5 and C:N <15:1 are reached.'
        ],
        exerciseAr: 'راجع لوحة FAO للفيرمي كومبوست في صفحة النتائج لحساب مساحة الحوض وكتلة الدود.',
        exerciseEn: 'Review the FAO Vermicompost panel in ResultsView for bed footprint and worm starter mass.'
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
      {
        questionAr: 'ما درجة الحرارة التي تصبح قاتلة لديدان الفيرمي (Eisenia fetida) داخل الحوض وفق دليل FAO؟',
        questionEn: 'Above what temperature does a worm bed become fatal for Eisenia fetida per FAO standards?',
        optionsAr: ['فوق 35°م (والمثالية 15–25°م)', 'تحت 20°م', 'عند 18°م'],
        optionsEn: ['Above 35°C (ideal band is 15–25°C)', 'Below 20°C', 'At 18°C'],
        correctIndex: 0,
        explanationAr: 'التسخين فوق 30–35°م يحرق الديدان أو يدفعها للهروب ليلاً؛ يُمنع التخمير الحراري النشط داخل حوض الدود.',
        explanationEn: 'Temperatures exceeding 35°C desiccate and kill earthworms rapidly; avoid thermophilic feeding loads.',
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
  {
    iconId: 'cheese_making',
    category: 'agro',
    emoji: '🧀',
    levelAr: 'مبتدئ ← صانع أجبان محترف',
    levelEn: 'Beginner → Master Cheesemaker',
    durationMinutes: 75,
    learnAnythingSlug: 'food-science',
    learnAnythingTitleEn: 'Dairy Chemistry & Artisan Cheesemaking',
    titleAr: 'الدورة التطبيقية لصناعة الجبن بأنواعه (أبيض، موتزاريلا، فيتا ومعتق)',
    titleEn: 'Complete Cheesemaking: Fresh Soft, Mozzarella, Feta & Aged Hard Cheeses',
    summaryAr: 'كورس تطبيقي متكامل داخل التطبيق لتحويل حليب البقر والماعز والأغنام إلى أجبان مربحة: البسترة اللطيفة، توازن الكالسيوم، المنفحة، تمديد الموتزاريلا، التعتيق، واستغلال الشرش.',
    summaryEn: 'Master milk pasteurization, CaCl₂ replenishment, rennet coagulation, pH targets for stretchy Mozzarella, 18% brining, cave aging & sweet whey upcycling.',
    prerequisitesAr: ['الفرق بين الجبن بالمنفحة والجبن الحامضي', 'فهم أهمية الملح الخالي من اليود وبسترة الحليب'],
    prerequisitesEn: ['Rennet vs acid coagulation fundamentals', 'Importance of non-iodized salt & gentle pasteurization'],
    conceptNodes: [
      { id: 'ch-1', labelAr: 'البسترة اللطيفة + كلوريد الكالسيوم', labelEn: '63°C Pasteurization & CaCl₂', tagAr: 'تجهيز', tagEn: 'Prep', learnAnythingTopic: 'food-science' },
      { id: 'ch-2', labelAr: 'التجبن بالمنفحة وتقطيع الخثرة', labelEn: 'Renneting & Clean Break', tagAr: 'تخثر', tagEn: 'Curd', learnAnythingTopic: 'biochemistry' },
      { id: 'ch-3', labelAr: 'سر شد الموتزاريلا (pH 5.25 & 80°م)', labelEn: 'Pasta Filata Stretch Window', tagAr: 'موتزاريلا', tagEn: 'Mozzarella', learnAnythingTopic: 'chemistry' },
      { id: 'ch-4', labelAr: 'الكبس، المحلول الملحي 18%، والتعتيق', labelEn: 'Pressing, Brining & Aging Cave', tagAr: 'تعتيق', tagEn: 'Aging', learnAnythingTopic: 'microbiology' },
    ],
    modules: [
      {
        id: 'cheese-m1',
        titleAr: 'جودة الحليب، البسترة 63°م، وتعويض الكالسيوم CaCl₂',
        titleEn: 'Raw Milk Quality, Gentle Pasteurization & Calcium Chloride',
        durationMin: 18,
        objectiveAr: 'تلافي الخثرة الضعيفة أو المتفتتة وضمان أعلى تصافي للجبن.',
        objectiveEn: 'Pasteurize cleanly at 63°C/30min without denaturing whey proteins and restore soluble calcium.',
        keyPointsAr: [
          'لا تغلِ الحليب لصناعة الجبن (الغليان يدمر قدرة الكازين على التشابك) — البسترة المثالية 63°م لـ 30 دقيقة ثم التبريد السريع لـ 35°م.',
          'البسترة ترسّب جزءاً من الكالسيوم؛ لذا أضف 2 جم كلوريد كالسيوم (CaCl₂) مذاب في ماء نقي لكل 10 لتر حليب لتماسك الخثرة.',
          'الأجبان التي تنتج أعلى تصافي: حليب الأغنام (18–22%) ← حليب الجاموس/الأبقار الكامل (11–14%) ← حليب الماعز (10–12%).'
        ],
        keyPointsEn: [
          'Never boil cheesemaking milk — use gentle LTLT pasteurization (63°C for 30 min), then cool immediately to 35°C.',
          'Add 2 g food-grade CaCl₂ (pre-dissolved in chlorine-free water) per 10 L milk to restore crisp curd firmness.',
          'Milk fat & casein drive yield: sheep milk delivers 18–22%, whole cow 11–14%, and dairy goat 10–12%.'
        ],
        exerciseAr: 'شغّل حاسبة صناعة الجبن في التطبيق لحجم حوضك (مثلاً 100 لتر) واطلع على الجرعة الدقيقة لـ CaCl₂ والمنفحة والشرش الناتج.',
        exerciseEn: 'Select Cheese Making in Smart Feed Calculator with 100 L milk to view exact CaCl₂, rennet & whey output.'
      },
      {
        id: 'cheese-m2',
        titleAr: 'التجبن بالمنفحة، اختبار الكسر النظيف، وتصنيع الجبن الأبيض الطري والفيتا',
        titleEn: 'Rennet Coagulation, Clean Break & Soft White / Brined Feta',
        durationMin: 20,
        objectiveAr: 'ضبط حرارة التجبن والتمليح الآمن للجبن الطري والدوميّاتي والفيتا.',
        objectiveEn: 'Cut firm curds at Clean Break (40 min) and salt with non-iodized dairy salt.',
        keyPointsAr: [
          'خفّف المنفحة السائلة (2–2.5 مل/10 لتر) في ربع كوب ماء بارد خالٍ من الكلور وقلّب دقيقة فقط للأعلى والأسفل ثم اترك الحوض ساكناً 40 دقيقة.',
          'اختبر "الكسر النظيف" (Clean Break): أدخل سكيناً وارفع الخثرة؛ إذا انشقت بخط حاد نظيف والشرش أخضر رائق، حان التقطيع مكعبات.',
          'للجبن الأبيض الطري يملح بالشرش أو يضاف 2–3% ملح خالٍ من اليود؛ أما الفيتا فتُنقع في محلول ملحي 18% (مع قليل من الشرش الحامضي وكالسيوم).'
        ],
        keyPointsEn: [
          'Dilute liquid rennet (2.2 mL/10L) in cool dechlorinated water, stir gently 60s, and keep vat undisturbed 35–45 min.',
          'Wait for a glossy Clean Break over clear greenish whey before cutting curds into even 1.5–2 cm cubes.',
          'Always use pure non-iodized salt (~2.5% dry weight for fresh cheese or 18% salted whey-brine for Feta).'
        ],
        exerciseAr: 'بدّل نوع الجبن في الحاسبة بين الطري والموتزاريلا والمعتق وشاهد تغير المردود والملح ونسب الدهون.',
        exerciseEn: 'Compare Soft White vs Feta/Aged yield curves inside the Cheese calculator tab.'
      },
      {
        id: 'cheese-m3',
        titleAr: 'أسرار جبن الموتزاريلا والمشلل والحلوم (عائلة Pasta Filata)',
        titleEn: 'Mozzarella & Halloumi Pasta Filata Stretching Secrets',
        durationMin: 20,
        objectiveAr: 'إتقان نقطة الحموضة pH 5.25 والشد بالماء الساخن 80°م دون تقطع الخثرة.',
        objectiveEn: 'Hit the exact pH 5.20–5.35 demineralization window so curd stretches smoothly in 78–82°C water.',
        keyPointsAr: [
          'نجاح الموتزاريلا يعتمد كلياً على الحموضة الدقيقة (pH 5.20–5.35): إذا كانت أعلى يتقطع الخيط ولا يذوب، وإذا قلت يذوب ويفرط.',
          'في التصنيع السريع بحمض السيتريك (~1.5 جم/لتر قبل التسخين عند 5°م) أو بالبادئ الثيرموفيليك، يُجرى "اختبار الشد" على قطعة صغيرة في ماء 80°م قبل تمديد كامل الخثرة.',
          'للحلوم: تُغلى القوالب في الشرش عند 90°م لمدة 30–40 دقيقة حتى تطفو (مما يعطيه خاصية الشوي دون أن يذوب)، أما الشرش المتبقي فيُخرج جبن الريكوتا الدسم!'
        ],
        keyPointsEn: [
          'Elastic stretch only unlocks when curd reaches pH 5.20–5.35 (test a small strip in 80°C water before stretching the batch).',
          'For 30-min quick citric mozzarella, dissolve ~1.5 g citric acid/L into cold 5°C milk before warming to 32°C for rennet.',
          'Halloumi blocks are poached inside heated 90°C whey for 30–40 min until floating, preserving structure on the grill.'
        ],
        exerciseAr: 'أدخل حرارة 35°م في حقل الحرارة بالحاسبة لملاحظة التحقق التلقائي من بيئة المنفحة.',
        exerciseEn: 'Enter 35°C in Ambient Temp inside Smart Feed Calculator to verify coagulation alerts.'
      },
      {
        id: 'cheese-m4',
        titleAr: 'الكبس، التعتيق بالأجبان الصلبة (شيدر/جودة)، واستثمار الشرش 100%',
        titleEn: 'Hard Cheese Pressing, Cave Aging & Zero-Waste Whey Valorization',
        durationMin: 17,
        objectiveAr: 'منع انتفاخ أو تشقق الأجبان الصلبة وتحويل الشرش إلى ربح إضافي.',
        objectiveEn: 'Press progressively, age cleanly at 11°C/85% RH, and convert whey into Ricotta or animal feed.',
        keyPointsAr: [
          'اكبس الخثرة تدريجياً (ثقل 1× ← 2× ← 4× وزن الجبنة) بقلب القالب كل ساعة لتكوين قشرة ملساء متماسكة دون فتحات.',
          'حجرة التعتيق المثالية للأجبان الصلبة والصفراء: حرارة ثابتة 10–13°م ورطوبة 82–86% RH مع تقليب يومي ومسح بماء مملح خفيف.',
          'كل 100 لتر حليب تترك نحو 85–90 لتراً من الشرش الغني باللاكتوز وبروتين الألبومين: إما تصنع منه "الريكوتا" أو تقدمه علفاً سائلاً رائعاً للعجول والدجاج والماعز.'
        ],
        keyPointsEn: [
          'Press incrementally (1x -> 2x -> 4x weight) while flipping hoops every hour to seal a smooth, closed rind.',
          'Cave-age Cheddar/Gouda at steady 10–13°C and 85% relative humidity, turning wheels regularly.',
          'Sweet drained whey (~88% of milk volume) makes creamy Ricotta at 88°C or high-value liquid livestock nutrition.'
        ],
        exerciseAr: 'اطّلع على التقرير الهندسي لتقدير كمية الشرش ومستوى الكلفة والربحية الشهرية لمصنع الألبان.',
        exerciseEn: 'Export PDF/HTML reports for your cheese batches including cost per batch.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يُشترط استخدام ملح خالٍ تماماً من اليود وإضافة CaCl₂ بعد البسترة في صناعة الجبن؟',
        questionEn: 'Why must cheesemakers use 100% non-iodized salt and add CaCl₂ after milk pasteurization?',
        optionsAr: ['اليود يقتل بكتيريا التجبن، وCaCl₂ يعوض الكالسيوم المترسب في البسترة لتماسك الخثرة', 'لإعطاء لون أزرق', 'لتسريع غليان الحليب'],
        optionsEn: ['Iodine kills starter bacteria and CaCl₂ restores soluble calcium for firm rennet curd', 'To turn cheese blue', 'To make milk boil faster'],
        correctIndex: 0,
        explanationAr: 'اليود مطهر يوقف نشاط البادئ البكتيري، بينما كلوريد الكالسيوم ضروري لبناء شبكة كازين قوية لا تتفتت أثناء التقطيع.',
        explanationEn: 'Iodine inhibits dairy starter microbes while CaCl₂ rebuilds strong casein gel networks post-pasteurization.',
      },
      {
        questionAr: 'ما السبب الرئيسي الذي يجعل جبن الموتزاريلا يمتط بسلاسة عند وضعه في الماء الساخن (78–82°م)؟',
        questionEn: 'What key factor unlocks smooth elastic stretching for Mozzarella in 78–82°C hot water?',
        optionsAr: ['وصول الخثرة بدقة إلى حموضة pH 5.20–5.35', 'إضافة كمية كبيرة من الملح قبل التجبن', 'غلي الحليب على 100°م لمدة ساعة'],
        optionsEn: ['Curd reaching exact acidity window of pH 5.20–5.35', 'Adding heavy salt before rennet', 'Boiling milk at 100°C for an hour'],
        correctIndex: 0,
        explanationAr: 'عند pH 5.20–5.35 يتحرر القدر الدقيق من الكالسيوم المرتبط بالكازين فتتحول ألياف البروتين إلى خيوط مطاطية متصلة.',
        explanationEn: 'At pH 5.20–5.35 partial demineralization allows casein strands to align and stretch cleanly under heat.',
      },
    ],
  },

  {
    iconId: 'olive_oil',
    category: 'agro',
    emoji: '🫒',
    levelAr: 'مبتدئ ← خبير معاصر',
    levelEn: 'Beginner → Mill Master',
    durationMinutes: 55,
    learnAnythingSlug: 'food-science',
    learnAnythingTitleEn: 'Cold-Pressed Olive Oil & Pomace Valorization',
    titleAr: 'دورة عصر زيت الزيتون البكر الممتاز (EVOO) وتثمين الجفت',
    titleEn: 'Olive Oil Milling Excellence: Cold Extraction (≤27°C) & Pomace Feed',
    summaryAr: 'من القطف السليم إلى المعصرة الثنائية/الثلاثية: كيف تحافظ على حموضة <0.3%، تضبط العجن البارد ≤27°م، وتستفيد من جفت الزيتون كعلف اقتصادي للماشية.',
    summaryEn: 'Master veraison harvest timing, <24h aeration crates, cold malaxation ≤27°C, decanter yields (15–24%), tank racking & olive cake livestock rations.',
    prerequisitesAr: ['معايير المجلس الدولي للزيتون (IOC)', 'تأثير الحرارة والاختناق في الصناديق على الحموضة'],
    prerequisitesEn: ['International Olive Council (IOC) EVOO acidity limits', 'Post-harvest bruising effects'],
    conceptNodes: [
      { id: 'ol-1', labelAr: 'القطف عند التحول اللوني <24 ساعة', labelEn: 'Veraison Pick & <24h Milling', tagAr: 'جودة', tagEn: 'Quality', learnAnythingTopic: 'botany' },
      { id: 'ol-2', labelAr: 'العجن البارد ≤27°م (البوليفينول)', labelEn: 'Cold Malaxation ≤27°C', tagAr: 'عصر بارد', tagEn: 'Cold Press', learnAnythingTopic: 'food-science' },
      { id: 'ol-3', labelAr: 'الترقيد والحفظ بالستانلس المعتم', labelEn: 'Racking & Stainless Storage', tagAr: 'تخزين', tagEn: 'Storage', learnAnythingTopic: 'chemistry' },
      { id: 'ol-4', labelAr: 'تثمين الجفت والأوراق علفاً', labelEn: 'Olive Cake Ruminant Feed', tagAr: 'علف', tagEn: 'Byproduct', learnAnythingTopic: 'agriculture' },
    ],
    modules: [
      {
        id: 'olive-m1',
        titleAr: 'توقيت القطف (Veraison) والصناديق المهواة: سر الحموضة المنخفضة <0.3%',
        titleEn: 'Harvest Ripeness & <24h Aerated Handling for Ultra-Low Acidity',
        durationMin: 15,
        objectiveAr: 'القضاء على التزنخ والتخمر الذي يرفع حموضة الزيت قبل دخول المعصرة.',
        objectiveEn: 'Eliminate pile heating and anaerobic bruising that spike free fatty acidity.',
        keyPointsAr: [
          'ممنوع تكديس الزيتون في أكياس البلاستيك المغلقة لأيام (ترفع الحرارة لـ 45°م وتُفسد الحموضة والعطر نهائياً).',
          'القطف في صناديق بلاستيكية مثقبة ومهواة والوصول للمعصرة خلال أقل من 24 ساعة.',
          'ثمرة التحول اللوني (نصف خضراء نصف بنفسجية) تمنح زيتاً غنياً بمضادات الأكسدة وتوازناً ممتازاً في التصافي.'
        ],
        keyPointsEn: [
          'Never stack olives inside sealed plastic sacks where heat climbs past 45°C and ferments the oil.',
          'Use slotted aerated harvest crates and mill within 24 hours of picking.',
          'Harvest at ~50% veraison color change for peak polyphenols, peppery freshness & reliable oil yield.'
        ],
        exerciseAr: 'قارن في الحاسبة بين تصافي القطف المبكر (15–18%) والناضج (20–24%) لحساب الكمية لـ 1000 كجم زيتون.',
        exerciseEn: 'Compare Early-Harvest EVOO vs Mature olive milling yields for 1,000 kg inside Smart Feed Calculator.'
      },
      {
        id: 'olive-m2',
        titleAr: 'ضوابط العصر على البارد الحقيقي (≤27°م) داخل المعصرة',
        titleEn: 'True Cold-Pressed Malaxation Control (≤27°C)',
        durationMin: 15,
        objectiveAr: 'التمييز بين العصر البارد الصحي والتسخين التجاري المضر بالجودة.',
        objectiveEn: 'Keep malaxation pastes ≤27°C for <35 min to preserve volatile esters and antioxidants.',
        keyPointsAr: [
          'للحصول على تصنيف "معصور على البارد" (Cold Extracted) حسب IOC، يجب ألا تتعدى حرارة العجينة 27°م خلال العجن والفصل.',
          'مدة العجن المثالية 25–35 دقيقة فقط؛ إطالة العجن تزيد الزيت قليلاً لكنها تؤكسد النكهات العطرية وتُفقد البوليفينولات.',
          'معاصر الطورين (2-Phase) تستهلك ماء أقل وتحافظ على قدر أكبر من مضادات الأكسدة الذائبة في الماء مقارنة بالثلاثي.'
        ],
        keyPointsEn: [
          'True Cold Extraction (IOC/EU) mandates olive paste stays at or below 27°C throughout kneading and separation.',
          'Cap malaxation at 25–35 minutes; prolonged mixing oxidizes delicate green aromas.',
          'Modern 2-phase decanters minimize wash-water dilution, retaining much higher polyphenol levels.'
        ],
        exerciseAr: 'أدخل حرارة 25°م ثم 32°م في حقل الحرارة بالحاسبة لمشاهدة تنبيه جودة العصر البارد.',
        exerciseEn: 'Test 25°C vs 32°C inside the Olive Oil calculator to verify cold-press alerts.'
      },
      {
        id: 'olive-m3',
        titleAr: 'التصفية، حفظ الستانلس المعتم، وإعادة الجفت للأغنام والأبقار',
        titleEn: 'Sediment Racking, Dark Storage & Olive Pomace Livestock Upcycling',
        durationMin: 15,
        objectiveAr: 'حفظ الزيت 18–24 شهراً دون أكسدة وتحويل مخلفات المعصرة إلى ثروة علفية.',
        objectiveEn: 'Store oil safely away from oxygen/light and incorporate pomace cake cleanly into farm rations.',
        keyPointsAr: [
          'افصل الزيت عن الرواسب القاعية (الحثالة) بعد 15–30 يوماً من العصر لأن الرواسب تتخمر وتسبب عيب "المرقد" (Muddy Sediment).',
          'الضوء والأكسجين والحرارة أعداء الزيت الثلاثة — خزّنه في ستانلس غذائي مغلق تماماً على 14–18°م.',
          'كل طن زيتون ينتج ~450 كجم جفت رطب؛ تجفيفه أو عمله سيلاج مع النخالة ودبس التمر يخفض كلفة أعلاف الأغنام والأبقار بوضوح!'
        ],
        keyPointsEn: [
          'Rack freshly settled oil off bottom lees within 15–30 days to prevent muddy anaerobic off-flavors.',
          'Store strictly at 14–18°C in lightproof airtight stainless steel drums or dark glass.',
          'Every 1,000 kg milled olives yields ~450 kg pomace cake — ensile with wheat bran/molasses for ruminant rations.'
        ],
        exerciseAr: 'اختر خيار "تثمين جفت الزيتون" داخل حاسبة زيت الزيتون ثم اربطه بحاسبة الأغنام.',
        exerciseEn: 'Select Olive Pomace Feed Valorization inside the calculator to estimate farm feed recovery.'
      },
      {
        id: 'olive-m4',
        titleAr: 'معايير الجودة للمجلس الدولي للزيتون (IOC) والمعهد ITAFV',
        titleEn: 'IOC & ITAFV Extra Virgin Standards (<0.8% Acidity, 2-Phase & Crates <24h)',
        durationMin: 12,
        objectiveAr: 'الوفاء بمعايير التصدير للبكر الممتاز: حموضة ≤0.8%، بيروكسيد ≤20، وعصر خلال <24 ساعة من الجني.',
        objectiveEn: 'Achieve IOC Extra Virgin certification: ≤0.8% free acidity, ≤20 meq peroxide, and <24h mill turnaround.',
        keyPointsAr: [
          'تجنب تكديس الزيتون في الأكياس البلاستيكية المغلقة؛ استخدم صناديق مثقبة مهواة واعصر خلال 24–48 ساعة لتفادي عيب التخمر (Atrojado).',
          'الاستخلاص ثنائي الطور (2-Phase) يقلل استهلاك المياه بنسبة 70% ويحتفظ بنسبة بوليفينولات أعلى في الزيت.',
          'التحقق المخبري بعد العصر من الحموضة الحرة (≤0.8%) ومؤشر البيروكسيد (≤20 meq O₂/kg) يصنّف الزيت كبكر ممتاز.'
        ],
        keyPointsEn: [
          'Transport olives solely in ventilated crates and mill within 24–48h to avoid fusty anaerobic spoilage.',
          '2-phase decanters slash mill water by 70% while retaining richer polyphenol antioxidants.',
          'Certify Extra Virgin grade chemically via Free Acidity ≤0.8% and Peroxide ≤20 meq O₂/kg.'
        ],
        exerciseAr: 'اختبر إدخال حرارة 29°م في حقل حرارة العصر لمراقبة تنبيه تجاوز حد العصر البارد (<27°م).',
        exerciseEn: 'Test 29°C press temp in InputForm to trigger the IOC cold-extraction quality alert.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الحد الأقصى لحرارة عجينة الزيتون حتى يُصنّف الزيت قانونياً وعلمياً "عصر على البارد" (Cold Extracted)؟',
        questionEn: 'What is the maximum olive paste temperature permitted for certified Cold-Pressed EVOO?',
        optionsAr: ['27 درجة مئوية أو أقل (≤27°C)', '65 درجة مئوية', '100 درجة مئوية'],
        optionsEn: ['27°C or lower (≤27°C)', '65°C', '100°C'],
        correctIndex: 0,
        explanationAr: 'ارتفاع الحرارة فوق 27°م يبخر المركبات العطرية الدقيقة ويسرّع أكسدة الزيت وتراجع البوليفينولات.',
        explanationEn: 'Exceeding 27°C strips delicate volatile aromas and degrades polyphenols.',
      },
      {
        questionAr: 'لماذا يجب فصل زيت الزيتون الطازج عن الرواسب في قاع الخزان خلال 15–30 يوماً؟',
        questionEn: 'Why must newly milled olive oil be racked off bottom sediment within 15–30 days?',
        optionsAr: ['لمنع تخمر الرواسب وظهور عيب الطعم الطيني واللاذع في الزيت', 'لزيادة ملوحة الزيت', 'لتجميد الزيت'],
        optionsEn: ['To stop sediment fermentation that creates muddy/fusty off-flavors', 'To make oil saltier', 'To freeze the oil'],
        correctIndex: 0,
        explanationAr: 'بقايا الماء واللب في الرواسب تتخمر لا هوائياً وتنقل طعم التزنخ والحموضة لباقي الخزان.',
        explanationEn: 'Water and fruit pulp trapped at the bottom ferment anaerobically and taint clean oil.',
      },
      {
        questionAr: 'ما الحد الأقصى للحموضة الحرة (Free Acidity) المطلوب لاعتماد زيت الزيتون كـ "بكر ممتاز" حسب المجلس الدولي للزيتون (IOC)؟',
        questionEn: 'What is the maximum IOC free oleic acidity allowed for Extra Virgin Olive Oil?',
        optionsAr: ['≤ 0.8% (أقل من 0.8 غرام/100 غرام)', '10%', '5.5%'],
        optionsEn: ['≤ 0.8% oleic acidity', '10%', '5.5%'],
        correctIndex: 0,
        explanationAr: 'الحموضة الحرة ≤0.8% هي المقياس الأساسي لسلامة الثمرة وسرعة العصر دون تخمر أو تلف.',
        explanationEn: 'Free acidity ≤0.8% reflects intact fresh olives milled promptly without enzymatic breakdown.',
      },
    ],
  },

  {
    iconId: 'dairy_butter_ghee',
    category: 'agro',
    emoji: '🧈',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 45,
    learnAnythingSlug: 'food-science',
    learnAnythingTitleEn: 'Butter Churning & Ghee Clarification',
    titleAr: 'دورة صناعة الزبدة الطبيعية والسمن الحر واللبن الرائب',
    titleEn: 'Farmhouse Butter, Clarified Ghee (Smen) & Probiotic Cultured Dairy',
    summaryAr: 'تحكم كامل في دهون الحليب: فصل القشدة، درجات الحرارة الذهبية للخضّ (11–13°م)، غسل الزبدة بالماء المثلج، تصفية السمن البلدي عند 108°م، واللبن الرائب.',
    summaryEn: 'Learn physical cream aging (6–8°C), crisp churning at 11–13°C, ice-water washing, anhydrous ghee rendering (105–110°C) & probiotic buttermilk.',
    prerequisitesAr: ['سلوك بلورات دهن الحليب تحت التبريد', 'تأثير بقايا اللاكتوز والماء على تلف الزبدة'],
    prerequisitesEn: ['Milkfat crystallization under refrigeration', 'Why buttermilk moisture accelerates rancidity'],
    conceptNodes: [
      { id: 'bg-1', labelAr: 'تعتيق وتبريد القشدة (6–8°م)', labelEn: '12h Cream Aging (6–8°C)', tagAr: 'تبلور', tagEn: 'Aging', learnAnythingTopic: 'food-science' },
      { id: 'bg-2', labelAr: 'خضّ الزبدة بالماء المثلج (11–13°م)', labelEn: '11–13°C Churn & Ice Wash', tagAr: 'خضّ', tagEn: 'Churning', learnAnythingTopic: 'physics' },
      { id: 'bg-3', labelAr: 'تصفية السمن الحر (105–110°م)', labelEn: 'Anhydrous Ghee (108°C)', tagAr: 'سمن حر', tagEn: 'Ghee', learnAnythingTopic: 'chemistry' },
      { id: 'bg-4', labelAr: 'استغلال الرايب والمخيض الحيوي', labelEn: 'Probiotic Laban & Buttermilk', tagAr: 'ألبان', tagEn: 'Cultured', learnAnythingTopic: 'microbiology' },
    ],
    modules: [
      {
        id: 'butter-m1',
        titleAr: 'سر تبلور القشدة (12 ساعة عند 6–8°م) وحرارة الخضّ 11–13°م',
        titleEn: 'Cream Crystallization & Golden Churning Temperature (11–13°C)',
        durationMin: 15,
        objectiveAr: 'فصل 98%+ من دهن الحليب في زبدة متماسكة دون ضياع في اللبن.',
        objectiveEn: 'Achieve crisp butter grain separation with maximum butterfat recovery.',
        keyPointsAr: [
          'لا تخضّ القشدة الطازجة وهي دافئة مباشرة بعد الحلب — برّدها 12 ساعة على 6–8°م لتتبلور كريات الدهن وتنتفخ.',
          'ارفع حرارتها قليلاً عند الخضّ إلى 11–13°م صيفاً (أو 13–15°م شتاءً) ثم خضّ حتى تتجمع حبيبات بحجم حبة الذرة.',
          'اغسل حبيبات الزبدة بماء مثلج معقم (5°م) 2–3 مرات حتى يصبح الماء صافياً؛ فإبقاء اللبن داخلها يسبب فسادها السريع.'
        ],
        keyPointsEn: [
          'Always chill separated cream 12 hours at 6–8°C so butterfat globules crystallize properly.',
          'Churn at 11–13°C until popcorn-sized butter grains separate cleanly from liquid buttermilk.',
          'Knead and rinse butter in 5°C ice water 2–3 times until rinse runs clear to double refrigerator shelf life.'
        ],
        exerciseAr: 'شغّل حاسبة الزبدة والسمن في التطبيق لحساب صافي الزبدة والسمن المتوقع من 100 لتر حليب.',
        exerciseEn: 'Enter 100 L raw milk inside Dairy Butter/Ghee calculator to see butter vs ghee output.'
      },
      {
        id: 'butter-m2',
        titleAr: 'صناعة السمن البلدي الحر (Ghee) واللبن الرائب والزبادي',
        titleEn: 'Anhydrous Ghee Rendering & Fermented Laban / Yogurt',
        durationMin: 15,
        objectiveAr: 'حفظ دهن الحليب لشهور طويلة بدون تبريد عبر التصفية الحرارية الدقيقة.',
        objectiveEn: 'Evaporate 16% butter moisture cleanly at 105–110°C without scorching proteins.',
        keyPointsAr: [
          'لصنع السمن البلدي (السمن الحر): ذوّب الزبدة على نار هادئة جداً عند 105–110°م حتى يتوقف صوت طقطقة تبخر الماء.',
          'عند ظهور الرغوة الثانية الذهبية الناعمة ورائحة البندق المحمص، أطفئ النار فوراً وصفّ السمن عبر شاش طبي معقم.',
          'السمن النقي (99.6% دهن) خالٍ من الرطوبة والبروتين ولذلك يحفظ طازجاً في أوانٍ معتمة لأشهر خارج الثلاجة.'
        ],
        keyPointsEn: [
          'Simmer butter slowly around 105–110°C until bubbling crackles stop as all free moisture boils away.',
          'Once nutty aroma develops and light golden-brown milk solids sink, strain through clean cheesecloth.',
          'Anhydrous ghee (99.6% milkfat) stays fresh at room temperature in sealed glass jars for months.'
        ],
        exerciseAr: 'جرّب مقارنة الزبدة مقابل السمن الحر مقابل اللبن الرائب في نفس الشاشة.',
        exerciseEn: 'Switch between Butter, Ghee, and Probiotic Laban presets inside the calculator.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما السبب في غسل حبيبات الزبدة بماء مثلج نقي عدة مرات بعد الخضّ؟',
        questionEn: 'Why are fresh butter grains rinsed thoroughly with ice-cold water after churning?',
        optionsAr: ['للتخلص من بقايا اللبن الرائب والبروتين المسببة للحموضة السريعة والتزنخ', 'لتقليل وزن الزبدة', 'لإضافة السكر'],
        optionsEn: ['To flush out trapped buttermilk solids/lactose that spoil and turn butter rancid', 'To reduce weight intentionally', 'To sweeten butter'],
        correctIndex: 0,
        explanationAr: 'بقايا اللبن (المخيض) المحصورة داخل الزبدة تتخمر بسرعة وتفسد الطعم خلال أيام إذا لم تُغسل وتعجن.',
        explanationEn: 'Residual buttermilk spoils quickly; ice washing removes lactose and keeps butter grains firm.',
      },
      {
        questionAr: 'ما العلامة الدقيقة لجاهزية السمن البلدي الحر (Ghee) وإطفاء النار عنه؟',
        questionEn: 'How do you identify the exact finished endpoint when simmering butter into clarified ghee?',
        optionsAr: ['توقف صوت غليان الماء، ظهور رغوة ناعمة ذهبية ورائحة محمصة وترسب المورتة بلون بني فاتح', 'فور ذوبان الزبدة في الدقيقة الأولى', 'تحول السمن إلى دخان أسود'],
        optionsEn: ['Steam crackling stops, secondary fine golden foam appears with nutty aroma and light tan sediment', 'Right when cold butter melts', 'Black smoke pours out'],
        correctIndex: 0,
        explanationAr: 'استمرار الحرارة بعد توقف تبخر الماء وترسب المورتة يحرق السمن ويحوله للون داكن وطعم مر.',
        explanationEn: 'Once moisture stops boiling out at 105–110°C and casein lightly tans, turn heat off immediately.',
      },
    ],
  },

  {
    iconId: 'essential_oils',
    category: 'agro',
    emoji: '🌿',
    levelAr: 'مبتدئ ← مقطر محترف',
    levelEn: 'Beginner → Distiller Pro',
    durationMinutes: 50,
    learnAnythingSlug: 'chemistry',
    learnAnythingTitleEn: 'Steam Distillation & Hydrosols',
    titleAr: 'دورة تقطير الزيوت العطرية وماء الزهر والنباتات الطبية',
    titleEn: 'Steam & Hydro-Distillation of Essential Oils and Floral Hydrosols',
    summaryAr: 'تحويل إكليل الجبل والخزامى والنعناع وزهر البرتقال إلى زيوت عطرية عالية القيمة وماء مقطر (الهيدروسول) مع حساب تصافي الشحنة وضبط المكثف.',
    summaryEn: 'Harvest timing, shade wilting to cut energy by 30%, non-contact steam vs flower hydro-distillation, condenser control (20–25°C) & amber glass storage.',
    prerequisitesAr: ['الفرق بين التقطير المائي والتقطير بالبخار', 'دور جهاز الفلورنسي لفصل الزيت عن الهيدروسول'],
    prerequisitesEn: ['Steam vs hydro-distillation setups', 'Florentine flask oil/hydrosol gravity separation'],
    conceptNodes: [
      { id: 'eo-1', labelAr: 'القطف الصباحي والتذبيل 24 ساعة', labelEn: 'Dew-Free Pick & Shade Wilt', tagAr: 'حصاد', tagEn: 'Harvest', learnAnythingTopic: 'botany' },
      { id: 'eo-2', labelAr: 'التقطير البخاري ومبرد 20–25°م', labelEn: 'Steam Extraction & 20–25°C Condenser', tagAr: 'تقطير', tagEn: 'Still', learnAnythingTopic: 'physics' },
      { id: 'eo-3', labelAr: 'الفاصل الفلورنسي والهيدروسول', labelEn: 'Florentine Separator & Hydrosol', tagAr: 'نقاء', tagEn: 'Purity', learnAnythingTopic: 'chemistry' },
    ],
    modules: [
      {
        id: 'eoil-m1',
        titleAr: 'التحضير والتذبيل: كيف ترفع المردود وتوفر 30% من الغاز والكهرباء؟',
        titleEn: 'Harvest Window & Shade-Wilting to Cut Distillation Fuel by 30%',
        durationMin: 15,
        objectiveAr: 'حصد النبات في قمة تركيز الزيت وتخفيف رطوبته دون تعريضه للشمس المباشرة.',
        objectiveEn: 'Harvest after morning dew dries and shade-wilt leafy herbs for faster steam penetration.',
        keyPointsAr: [
          'اقطف الأعشاب (إكليل الجبل، الخزامى، الزعتر، النعناع) في أول تزهيرها صباحاً بعد جفاف الندى وقبل شمس الظهر.',
          'اترك الأعشاب العشبية تذبل في الظل المهوى 18–24 ساعة — ذلك لا يفقد الزيت بل ينقص الماء الحر فيستوعب المقطّر ضعف الكمية ويقلل الغاز 30%.',
          'بالمقابل، الأزهار الحساسة (زهر البرتقال والورد الدمشقي) تُقطّر طازجة فوراً خلال ساعات من القطف.'
        ],
        keyPointsEn: [
          'Harvest rosemary, lavender, and thyme at 30–50% flower bloom after morning dew clears.',
          'Shade-wilt sturdy herbs for 18–24h to drop excess moisture, fit more biomass per batch, and cut fuel 30%.',
          'Delicate flowers (neroli/orange blossom & rose petals) must be hydro-distilled fresh right after dawn picking.'
        ],
        exerciseAr: 'شغّل حاسبة الزيوت العطرية لحساب صافي الزيت العطري بالجرام/مل وكمية ماء الزهر المقطر لـ 100 كجم.',
        exerciseEn: 'Test 100 kg Rosemary vs Orange Blossom in the Essential Oils calculator.'
      },
      {
        id: 'eoil-m2',
        titleAr: 'تنظيم التبريد (20–25°م) والفصل الفلورنسي والتخزين',
        titleEn: 'Condenser Temperature Control (20–25°C) & Glass Decanting',
        durationMin: 20,
        objectiveAr: 'منع تطاير المركبات الثمينة أو تجمد النعناع داخل أنبوب التبريد.',
        objectiveEn: 'Calibrate coil cooling water and separate essential oil cleanly inside the Florentine vessel.',
        keyPointsAr: [
          'اضبط ماء المبرد عند مخرج المكثف على 20–25°م (إذا سخن أكثر تطير الإسترات العطرية، وإذا برد جداً عند النعناع يتبلور المينثول ويسد الماسورة!).',
          'الزيت الأخف من الماء يطفو فوق سطح الفاصل الفلورنسي بينما ينزل الماء العطري (الهيدروسول) غنياً وقيّماً للتعبئة.',
          'خزّن الزيت في قوارير زجاج داكن (كهرماني) مملوءة حتى العنق لمنع الأكسجين وحفظ النقاء لسنوات.'
        ],
        keyPointsEn: [
          'Maintain distillate exit temperature around 20–25°C (too hot loses volatile esters; ice-cold freezes menthol in peppermint!).',
          'Use clean stainless steel or copper stills and separate oil cleanly in a glass Florentine separator.',
          'Fill dark amber glass bottles to the neck to minimize headspace oxygen degradation.'
        ],
        exerciseAr: 'راجع جدول مراحل التقطير والوقت المقترح في النتائج واستفد من عشب القش المعقم في الفطر أو الدواجن.',
        exerciseEn: 'Follow the generated 3-stage distillation steps and upcycle steamed botanical waste.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يُنصح بتذبيل الأعشاب العطرية كالنعناع وإكليل الجبل في الظل لمدة 18–24 ساعة قبل التقطير؟',
        questionEn: 'Why should hardy herbs like rosemary and mint be shade-wilted 18–24h before steam distillation?',
        optionsAr: ['لتقليل الماء الزائد فتدخل كمية أكبر للمقطر ويقل استهلاك الوقود ~30% وتسرع عملية التبخر', 'لحرق الزيت داخل الورق', 'لتلوين الماء باللون الأحمر'],
        optionsEn: ['Removes free water so more herbs fit in the still, saving ~30% energy and speeding separation', 'Burns oil off leaves', 'Dyes hydrosol red'],
        correctIndex: 0,
        explanationAr: 'التجفيف الجزئي في الظل يبخر الماء الزائد مع الحفاظ على الغدد الزيتية مغلقة فيرتفع مردود الشحنة.',
        explanationEn: 'Shade wilting strips bulky water weight while locking volatile oils cleanly inside leaf glands.',
      },
      {
        questionAr: 'ما المادة المناسبة لتعبئة وحفظ الزيوت العطرية النقية لفترات طويلة؟',
        questionEn: 'Which container material prevents oxidation and degradation of pure essential oils?',
        optionsAr: ['قوارير زجاجية داكنة اللون (كهرماني/أزرق) محكمة الإغلاق بعيداً عن الضوء والحرارة', 'قارورات بلاستيكية شفافة رقيقة تحت الشمس', 'دلاء حديدية مفتوحة'],
        optionsEn: ['Airtight dark amber or cobalt glass bottles stored cool', 'Thin clear plastic bottles in sun', 'Open iron buckets'],
        correctIndex: 0,
        explanationAr: 'الزيوت العطرية تتفاعل مع البلاستيك وتذيبه وتتأكسد بسرعة مع الضوء؛ الزجاج الداكن أو الألمنيوم المبطن هو المعيار الوحيد.',
        explanationEn: 'Essential oils dissolve many plastics and oxidize in UV light — dark glass or lined aluminum is mandatory.',
      },
    ],
  },

  {
    iconId: 'agro_preserves',
    category: 'agro',
    emoji: '🍅',
    levelAr: 'مبتدئ ← منتج تصديري',
    levelEn: 'Beginner → Export Grade',
    durationMinutes: 45,
    learnAnythingSlug: 'food-science',
    learnAnythingTitleEn: 'Solar Dehydration, Jams & Lacto-Pickling',
    titleAr: 'دورة التجفيف الشمسي والمربيات ومعجون الطماطم والمخللات الفلاحية',
    titleEn: 'Agro-Preservation: Solar Dehydration, 65° Brix Jams & Brined Olives',
    summaryAr: 'تحويل فائض المواسم الزراعية إلى منتجات طويلة الصلاحية عالية العائد: التين والطماطم المجففة (<14% رطوبة)، المربيات ودبس التمر (65° بريكس)، وتخليل الزيتون.',
    summaryEn: 'Turn seasonal harvest surpluses into high-margin shelf-stable foods: hygienic solar tunnels (<14% moisture), 65° Brix jams & safe pH <4.0 lacto-brined olives.',
    prerequisitesAr: ['مبدأ النشاط المائي (Water Activity) وحموضة pH الأمان الغذائي', 'الوقاية من الأفلاتوكسين والعفن في التجفيف'],
    prerequisitesEn: ['Water activity & pH food safety barriers', 'Mold & mycotoxin prevention during drying'],
    conceptNodes: [
      { id: 'ap-1', labelAr: 'نفق التجفيف الشمسي والشاش (<14%)', labelEn: 'Solar Tunnel Drying (<14% Moisture)', tagAr: 'تجفيف', tagEn: 'Dehydration', learnAnythingTopic: 'food-science' },
      { id: 'ap-2', labelAr: 'التركيز لـ 65° بريكس والتعقيم المعكوس', labelEn: '65° Brix Jam & Hot-Fill Seal', tagAr: 'مربى ودبس', tagEn: 'Preserves', learnAnythingTopic: 'chemistry' },
      { id: 'ap-3', labelAr: 'المحلول الملحي 8–10% والتخمير اللبني', labelEn: '8–10% Sea-Salt Lacto-Brine', tagAr: 'تخليل', tagEn: 'Pickling', learnAnythingTopic: 'microbiology' },
    ],
    modules: [
      {
        id: 'pres-m1',
        titleAr: 'التجفيف الشمسي المحمي للتين والطماطم والتمور (كسر حاجز 14% رطوبة)',
        titleEn: 'Hygienic Solar Tunnel Dehydration Below 14% Safe Moisture',
        durationMin: 15,
        objectiveAr: 'إنتاج فواكه وخضر مجففة نظيفة بلون جذاب خالية من الديدان والعفن.',
        objectiveEn: 'Eliminate dust, insects, and mold spores while drying figs, tomatoes, and dates evenly.',
        keyPointsAr: [
          'الغمر السريع في محلول حامض الليمون 1% (أو ملح خشن للطماطم) يحافظ على اللون الزاهي ويمنع الاسوداد والأكسدة.',
          'التجفيف داخل نفق شمسي مهوى ومحاط بشبكة حشرات ناعمة على حرارة 45–58°م بدلاً من ترك الثمار مكشوفة في العراء للغبار والذباب.',
          'لا تعبئ الثمار وهي دافئة؛ انتظر تبريدها حتى تصبح جلدية مرنة برطوبة <13–14% لا تندى عند إغلاق الكيس.'
        ],
        keyPointsEn: [
          'Quickly pre-dip fruits in 1% citric acid (or sprinkle coarse sea salt on sliced tomatoes) to lock vibrant color.',
          'Dry inside mesh-screened ventilated solar tunnels at 45–58°C rather than open dusty exposure.',
          'Condition cooled dried batches down below 13–14% moisture before airtight packaging so zero condensation develops.'
        ],
        exerciseAr: 'شغّل حاسبة المنتجات الفلاحية لمعرفة الصافي المتوقع من 100 كجم تين أو طماطم طازجة.',
        exerciseEn: 'Enter 100 kg fresh fruit inside Agro Preserves calculator to estimate dry output weight.'
      },
      {
        id: 'pres-m2',
        titleAr: 'المربيات عند 65° بريكس وتخليل الزيتون الآمن (pH <4.0)',
        titleEn: '65° Brix Artisan Jams & 8–10% Sea-Salt Olive Brining',
        durationMin: 15,
        objectiveAr: 'حفظ المربيات والزيتون لمدة عامين بدون مواد حافظة صناعية.',
        objectiveEn: 'Achieve commercial shelf stability naturally using Brix osmotic pressure and lactic fermentation.',
        keyPointsAr: [
          'للمربيات الطبيعية: استمر في التركيز حتى درجة 65° بريكس (أو 105°م في القدر) مع عصير الليمون لربط البكتين وحموضة pH 3.2.',
          'التعبئة الساخنة الفورية (≥85°م) في مرطبانات معقمة ثم قلب المرطبان 5 دقائق يعقم الغطاء ويخلق فراغاً هوائياً محكماً.',
          'في تخليل الزيتون: استخدم ماءً خالياً من الكلور مع 8–10% ملح بحري خشن (80–100 جم/لتر) وطبقة زيت زيتون رقيقة لمنع نمو الخمائر السطحية.'
        ],
        keyPointsEn: [
          'Cook jams down cleanly to 65° Brix (~105°C boil point) balanced with lemon juice (pH 3.0–3.4) for natural pectin gel.',
          'Hot-fill sterilized glass jars above 85°C and invert briefly to pull a clean vacuum seal.',
          'Lacto-ferment olives in dechlorinated 8–10% sea-salt brine (80–100 g/L) topped with olive oil until pH drops below 4.0.'
        ],
        exerciseAr: 'بدّل الخيار إلى تخليل الزيتون لمعرفة كمية الملح الخشن المطلوبة تلقائياً بالدفعة.',
        exerciseEn: 'Select Olive Pickling inside Smart Feed Calculator to compute exact sea-salt requirements.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما نسبة الرطوبة النهائية القصوى المسموح بها عند تخزين التين أو الطماطم المجففة لمنع العفن والسموم الفطرية؟',
        questionEn: 'What maximum residual moisture keeps dried figs and tomatoes safe against storage mold?',
        optionsAr: ['أقل من 13–14%', '50% رطوبة', '75% رطوبة'],
        optionsEn: ['Below 13–14% residual moisture', '50% moisture', '75% moisture'],
        correctIndex: 0,
        explanationAr: 'فوق 15–16% رطوبة يجد فطر العفن والأفلاتوكسين بيئة مثالية للنمو داخل العبوات المغلقة.',
        explanationEn: 'Above 15–16% moisture, storage molds flourish rapidly inside sealed bags or jars.',
      },
      {
        questionAr: 'لماذا يجب استخدام ماء خالٍ من الكلور (أو مغلي ومبرد) عند تخليل الزيتون والخضر بالمحلول الملحي 8–10%؟',
        questionEn: 'Why should brine for olive and vegetable lacto-fermentation use dechlorinated water?',
        optionsAr: ['الكلور يقتل بكتيريا حمض اللاكتيك النافعة المسؤولة عن التخليل الآمن والحموضة الطبيعية', 'الكلور يجعل الملح ينفجر', 'لأنه يزيد السكر'],
        optionsEn: ['Chlorine kills beneficial Lactobacillus bacteria needed for crisp safe acidification', 'Chlorine explodes salt', 'Adds extra sugar'],
        correctIndex: 0,
        explanationAr: 'بكتيريا اللاكتوباسيلوس الطبيعية هي التي تخفض pH إلى <4.0 لحفظ المخلل، ووجود الكلور يقتلها ويعرض المحلول للتعفن.',
        explanationEn: 'Beneficial lactic acid bacteria lower pH safely below 4.0; tap chlorine inhibits them.',
      },
    ],
  },
  {
    iconId: 'feed_pelleting',
    category: 'agro',
    emoji: '🏭',
    levelAr: 'مبتدئ ← مشرف مصنع أعلاف',
    levelEn: 'Beginner → Feed Mill Operator',
    durationMinutes: 50,
    learnAnythingSlug: 'agricultural-engineering',
    learnAnythingTitleEn: 'Steam Pelleting, Anaerobic Silage & UMMB',
    titleAr: 'دورة كبس الأعلاف الحبيبية والسيلاج وقوالب المولاس',
    titleEn: 'Feed Pelleting, Silage Fermentation & Urea-Molasses Blocks',
    summaryAr: 'تعلم تحويل الحبوب والأعلاف الخضراء إلى منتجات محببة طويلة الصلاحية: التبخير على 78–82°م لتقليل الفاقد وزيادة التسمين، حفظ السيلاج بدون تعفن، وصنع قوالب اللحس المعدنية.',
    summaryEn: 'Convert grains and forage surpluses into high-intake pellets (78–82°C conditioning), sweet lactic silage (pH 3.8–4.2) & mineral feed blocks.',
    prerequisitesAr: ['دور البخار والحرارة في تجلطن النشا', 'فهم التخمير اللاهوائي وبكتيريا حمض اللاكتيك'],
    prerequisitesEn: ['Starch gelatinization via dry steam', 'Anaerobic lactic fermentation principles'],
    conceptNodes: [
      { id: 'fp-1', labelAr: 'الجرش 2–4 مم والتبخير 80°م', labelEn: 'Grinding & 80°C Steam Conditioning', tagAr: 'كبس', tagEn: 'Pelleting', learnAnythingTopic: 'engineering' },
      { id: 'fp-2', labelAr: 'التبريد الإجباري وغربلة الفتات', labelEn: 'Counter-Flow Cooling (<5% Fines)', tagAr: 'تخزين', tagEn: 'Cooling', learnAnythingTopic: 'physics' },
      { id: 'fp-3', labelAr: 'السيلاج المحكم وقوالب المولاس', labelEn: 'Silage pH 4.0 & UMMB Blocks', tagAr: 'حفظ', tagEn: 'Silage', learnAnythingTopic: 'microbiology' },
    ],
    modules: [
      {
        id: 'pellet-m1',
        titleAr: 'ضوابط الكبس البخاري (78–82°م) وتبريد المحببات لمنع العفن',
        titleEn: 'Steam Conditioning Window (78–82°C) & Mandatory Pellet Cooling',
        durationMin: 18,
        objectiveAr: 'رفع صلابة الحبيبات وتقليل الفتات والسموم الفطرية دون إتلاف الفيتامينات.',
        objectiveEn: 'Achieve <5% fines, kill Salmonella cleanly, and cool hot pellets before bagging.',
        keyPointsAr: [
          'درجة حرارة التبخير الذهبية في المكابس هي 78–82°م برطوبة إجمالية 16–17%؛ أقل من ذلك تتفتت الحبة، وأعلى من 88°م يتأثر الحمض الأميني ليسين.',
          'إضافة 1–2% دبس أو زيت نباتي ساخن يحسن لمعان الحبة ويحمي مكابس الحلقات (Ring Die) من التآكل السريع.',
          'أخطر خطأ هو تعبئة الأعلاف الساخنة مباشرة؛ مررها في مبرد هواء معكوس حتى تنخفض إلى +5°م فوق جو المخزن لمنع تعرق الأكياس والتعفن.'
        ],
        keyPointsEn: [
          'Condition mash strictly to 78–82°C at 16–17% moisture so natural starch binds strongly without scorching vitamins.',
          'Always pass freshly extruded hot pellets through a counter-flow cooler until within 5°C of ambient air before sealing sacks.',
          'Pelleting reduces selective sorting by chickens and sheep, improving farm FCR by 6–10%.'
        ],
        exerciseAr: 'جرّب حاسبة كبس الأعلاف على 1,000 كجم خام وأدخل حرارة 80°م لرؤية الصافي وتوصيات المتانة.',
        exerciseEn: 'Test 1,000 kg batch at 80°C inside the Feed Pelleting tab to verify yield and conditioning feedback.'
      },
      {
        id: 'pellet-m2',
        titleAr: 'أسرار سيلاج الذرة والبرسيم pH 4.0 وقوالب المولاس للمواشي',
        titleEn: 'High-Quality Corn/Alfalfa Silage & Urea-Molasses Feed Blocks',
        durationMin: 17,
        objectiveAr: 'صناعة سيلاج نظيف خالٍ من حمض البيوتريك الضار وإنتاج قوالب لحس اقتصادية.',
        objectiveEn: 'Compact forage into airtight silage pits and cast slow-release UMMB supplement blocks.',
        keyPointsAr: [
          'اقطع الذرة عند 65% رطوبة (طور خط الحليب)، وادكك طبقات رقيقة 15 سم متتالية لإخراج كل الأكسجين قبل الإغلاق المزدوج بالبلاستيك.',
          'يمكن استخدام دبس التمر (3%) أو لقاح لاكتيك لتسريع هبوط الحموضة لـ pH 3.8–4.2 خلال أيام ومنع الفطريات.',
          'قوالب UMMB (40% دبس + 25% نخالة + 10% يوريا + 10% كلس/إسمنت + معادن) تدعم هضم القش الجاف لدى الأبقار والأغنام بتكلفة زهيدة.'
        ],
        keyPointsEn: [
          'Chop whole-plant maize at 65% moisture, pack 15 cm layers tightly, and seal double UV plastic sheets airtight.',
          'Feed 3% diluted molasses or LAB inoculants to drop pH below 4.2 rapidly.',
          'UMMB mineral blocks supply slow-release nitrogen & energy for dry pasture herds at fraction of concentrate costs.'
        ],
        exerciseAr: 'استخرج في الحاسبة كميات الدبس واليوريا اللازمة لدفعة قوالب UMMB أو السيلاج.',
        exerciseEn: 'Select Silage or UMMB Blocks in the calculator to get exact binder & molasses dosing.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يُمنع تماماً تعبئة الأعلاف المحببة داخل الأكياس مباشرة بعد خروجها من المكبس وهي ساخنة؟',
        questionEn: 'Why must freshly pelleted animal feed NEVER be bagged immediately while hot off the die?',
        optionsAr: ['لأن البخار الساخن يتكثف داخل الكيس ويسبب الرطوبة والتكتل ونمو العفن والسموم الفطرية', 'لأن الكيس يتغير لونه للأسود', 'لتسهيل الوزن'],
        optionsEn: ['Residual steam condenses inside closed sacks, triggering caking, mold growth and mycotoxins', 'Bags turn black', 'Only for easier weighing'],
        correctIndex: 0,
        explanationAr: 'التبريد السريع بعد الكبس يطرد الرطوبة والحرارة الفائضة ويثبّت قوام الحبيبة لحفظها شهوراً.',
        explanationEn: 'Counter-flow cooling strips excess moisture and latent heat so pellets stay hard and mold-free.',
      },
      {
        questionAr: 'ما درجة الحموضة (pH) والرائحة الدالة على نجاح تخمير السيلاج الجيد للأبقار والأغنام؟',
        questionEn: 'Which pH range and aroma confirm clean lactic-fermented farm silage?',
        optionsAr: ['pH 3.8–4.2 ورائحة خل/فاكهة لطيفة بدون رائحة نشادر أو عفونة', 'pH 7.5 ورائحة كريهة لزجة', 'pH 9.0 جاف كالتبن المحترق'],
        optionsEn: ['pH 3.8–4.2 with clean pleasant sweet-tart vinegar aroma and zero ammonia', 'pH 7.5 slimy rotten odor', 'pH 9.0 black charred'],
        correctIndex: 0,
        explanationAr: 'بكتيريا اللاكتيك تمنع تعفن البروتين وتثبت القيمة الغذائية للذرة والبرسيم لأكثر من عام.',
        explanationEn: 'Acidic pH 3.8–4.2 locks out clostridia and preserves green forage nutrients cleanly.',
      },
    ],
  },

  {
    iconId: 'bee_products',
    category: 'agro',
    emoji: '💎',
    levelAr: 'مبتدئ ← نحال منتجات علاجية',
    levelEn: 'Beginner → Apitherapy Specialist',
    durationMinutes: 55,
    learnAnythingSlug: 'apiculture',
    learnAnythingTitleEn: 'Propolis, Royal Jelly & Pollen Harvesting',
    titleAr: 'دورة منتجات الخلية العلاجية: العكبر، غذاء الملكات، اللقاح والشمع',
    titleEn: 'Value-Added Hive Products: Propolis Tincture, Royal Jelly & Pollen',
    summaryAr: 'ضاعف أرباح المنحل 5 مرات فوق بيع العسل فقط: تجميد وكشط العكبر، تحضير صبغة 25%، جني غذاء الملكات خلال 72 ساعة، وتجفيف اللقاح وحفظ الشمع.',
    summaryEn: 'Multiply apiary income beyond honey: cold propolis tincture extraction, 72h royal jelly harvest (<4°C cold chain), low-heat pollen drying & beeswax.',
    prerequisitesAr: ['خبرة أساسية في فتح خلايا النحل القوية', 'الالتزام بتعقيم الزجاج الداكن وسلسلة التبريد'],
    prerequisitesEn: ['Strong hive colony handling basics', 'Strict cold-chain & dark glass hygiene'],
    conceptNodes: [
      { id: 'bp-1', labelAr: 'تجميد العكبر وصبغة 70°', labelEn: 'Freeze-Scraped Propolis & 25% Tincture', tagAr: 'عكبر', tagEn: 'Propolis', learnAnythingTopic: 'chemistry' },
      { id: 'bp-2', labelAr: 'حصاد غذاء الملكات 72 ساعة <4°م', labelEn: '72h Royal Jelly & Cold Chain', tagAr: 'ملكات', tagEn: 'Royal Jelly', learnAnythingTopic: 'biology' },
      { id: 'bp-3', labelAr: 'تجفيف اللقاح ≤40°م وتصفية الشمع', labelEn: '≤40°C Pollen & Beeswax Refining', tagAr: 'لقاح وشمع', tagEn: 'Pollen', learnAnythingTopic: 'food-science' },
    ],
    modules: [
      {
        id: 'beeprod-m1',
        titleAr: 'العكبر (البروبوليس): الجمع بالشبكة والتجميد وصناعة الصبغة 25%',
        titleEn: 'Propolis Screen Trapping, Freezing & 25% Bio-Tincture Extraction',
        durationMin: 18,
        objectiveAr: 'استخلاص أنقى عكبر خالٍ من قطع الخشب والدهانات وتحويله لصبغة عالية الجودة.',
        objectiveEn: 'Harvest clean propolis off food-grade traps and filter clear mahogany tinctures.',
        keyPointsAr: [
          'ضع شبكة بلاستيكية مثقبة فوق الإطارات؛ يملأ النحل فتحاتها بالعكبر النقي، ثم ضعها في الفريزر لتكسر وتفصل العكبر بسهولة دون خشب.',
          'لصبغة البروبوليس: اخلط 250 جم عكبر مطحون بارداً في 1 لتر كحول طبي نقي 70° بزجاجة داكنة 30 يوماً مع الرج يومياً.',
          'برّد الزجاجة قبل الترشيح لترسيب الشمع غير المرغوب والحصول على خلاصة كهرمانية لامعة.'
        ],
        keyPointsEn: [
          'Place food-grade propolis grids above brood frames, freeze solid, and flex cleanly so pure propolis shatters free.',
          'Macerate 250 g ground propolis in 1 L 70% neutral food ethanol inside dark glass for 30 days.',
          'Chill prior to paper filtration to knock out insoluble beeswax for crystal-clear amber drops.'
        ],
        exerciseAr: 'أدخل وزن دفعة العكبر في الحاسبة لمعرفة حجم الكحول المطلوب بدقة والمركز الصافي.',
        exerciseEn: 'Test raw propolis batch weight in the calculator to compute exact 70% ethanol solvent.'
      },
      {
        id: 'beeprod-m2',
        titleAr: 'غذاء الملكات (72 ساعة) وتجفيف حبوب اللقاح ≤40°م',
        titleEn: '72-Hour Royal Jelly Harvest & ≤40°C Nutrient-Safe Pollen Drying',
        durationMin: 18,
        objectiveAr: 'حفظ الأحماض الدهنية الفعالة (10-HDA) والإنزيمات الحية دون تلف حراري.',
        objectiveEn: 'Maintain unbroken 0–4°C storage for royal jelly and dry pollen gently without scorching.',
        keyPointsAr: [
          'أفضل كمية وجودة لغذاء الملكات تكون بعد 72 ساعة تماماً من نقل اليرقة؛ اشفطه أو اجمعه بملعقة خشبية/بلاستيكية وتجنب المعادن.',
          'انقله مباشرة بالمنحل إلى حافظة ثلج 2°م داخل قوارير داكنة، أو اخلطه 2–3% في عسل صافي للتخزين.',
          'جفف حبوب اللقاح الطازجة بهواء دافئ لا يتجاوز 40°م حتى أقل من 8% رطوبة وأرح الخلايا من المصيدة كل 3 أيام.'
        ],
        keyPointsEn: [
          'Harvest royal jelly strictly at 72h post-grafting using non-reactive wood/glass tools and chill immediately at 0–4°C.',
          'Dry fresh bee pollen ≤40°C until moisture falls below 8%, rotating traps 3 days on / 7 days off per colony.',
          'Render clean white capping beeswax in a 65°C stainless water bath (never direct flame) for balms and candles.'
        ],
        exerciseAr: 'احسب في الحاسبة عائد غذاء الملكات وإمكانية دمجه مع العسل الملكي بنسبة 2.5%.',
        exerciseEn: 'Use the Royal Jelly option to plan cold-chain vials and 2.5% royal honey blends.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الحرارة القصوى المسموح بها عند تجفيف حبوب اللقاح الطازجة، وما رطوبة التخزين الآمنة؟',
        questionEn: 'What is the safe maximum drying temperature and target moisture for commercial bee pollen?',
        optionsAr: ['≤40°م ورطوبة نهائية أقل من 8%', '95°م ورطوبة 40%', 'التجفيف تحت الشمس الحارقة ليومين'],
        optionsEn: ['≤40°C warm air down below 8% moisture', '95°C to 40% moisture', 'Direct scorching midday sunlight'],
        correctIndex: 0,
        explanationAr: 'الحرارة فوق 42°م والضوء المباشر يتلفان الإنزيمات والفيتامينات، بينما الرطوبة فوق 8% تسبب العفن.',
        explanationEn: 'Temperatures >42°C destroy enzymes and delicate vitamins while moisture >8% risks spoilage.',
      },
      {
        questionAr: 'لماذا تُفصل شبكات جمع العكبر (البروبوليس) بعد وضعها في المجمد (الفريزر)؟',
        questionEn: 'Why should propolis collection screens be frozen before harvesting?',
        optionsAr: ['لأن العكبر اللزج يصبح صلباً وهشاً فيتكسر ويسقط نظيفاً بمجرد ثني الشبكة', 'لتغيير طعمه إلى حلو', 'لإذابة الشمع'],
        optionsEn: ['Sticky propolis turns brittle and snaps off cleanly when chilled', 'To make it sweet', 'To melt wax'],
        correctIndex: 0,
        explanationAr: 'العكبر مادة راتنجية لزجة في حرارة الجو، والتجميد يجعله يتقصف بنظافة تامة دون كشط الخشب أو تلوثه.',
        explanationEn: 'Chilling turns sticky resin glassy-brittle so pure propolis drops cleanly off flexible traps.',
      },
    ],
  },

  {
    iconId: 'date_palm_processing',
    category: 'agro',
    emoji: '🌴',
    levelAr: 'مبتدئ ← معمل تمور متكامل',
    levelEn: 'Beginner → Date Mill Pro',
    durationMinutes: 50,
    learnAnythingSlug: 'food-science',
    learnAnythingTitleEn: 'Date Syrup, Paste & Natural Date Vinegar',
    titleAr: 'دورة الصناعات التحويلية للتمور والنخيل (دبس، عجينة، وخل التمر)',
    titleEn: 'Date Palm Valorization: Dibs Syrup, Pitted Paste & Double Vinegar',
    summaryAr: 'رفع القيمة السوقية للتمور والفرزة الثانية بنسبة 400%: استخلاص دبس التمر الصافي 72° بريكس، إنتاج عجينة التمر، تخمير خل التمر الطبيعي، وطحن النوى علفاً للمواشي.',
    summaryEn: 'Turn surplus and Grade-2 dates into shelf-stable 72° Brix Dibs syrup, bakery date paste, 5–6% probiotic date vinegar & high-energy date pit meal.',
    prerequisitesAr: ['مبادئ النظافة الغذائية والترشيح الدقيق للسكريات', 'الفرق بين التخمير الكحولي والتخمير الخلّي'],
    prerequisitesEn: ['Food hygiene & sugar Brix concentration', 'Two-stage alcoholic -> acetic fermentation'],
    conceptNodes: [
      { id: 'dt-1', labelAr: 'الفرز ونزع النوى (النوى كعلف 14%)', labelEn: 'Sorting, Pitting & Pit Meal', tagAr: 'تجهيز', tagEn: 'Prep', learnAnythingTopic: 'food-science' },
      { id: 'dt-2', labelAr: 'دبس التمر الهادئ 72° بريكس', labelEn: '≤75°C Extraction & 72° Brix Dibs', tagAr: 'دبس', tagEn: 'Syrup', learnAnythingTopic: 'chemistry' },
      { id: 'dt-3', labelAr: 'تخمير خل التمر المزدوج (5–6%)', labelEn: 'Double Ferment Date Vinegar', tagAr: 'خل طبيعي', tagEn: 'Vinegar', learnAnythingTopic: 'microbiology' },
    ],
    modules: [
      {
        id: 'date-m1',
        titleAr: 'استخلاص دبس التمر الذهبي (≤75°م / 72° بريكس) وعجينة التمر',
        titleEn: 'Gentle Dibs Syrup Extraction (≤75°C / 72° Brix) & Pitted Date Paste',
        durationMin: 17,
        objectiveAr: 'تلافي الطعم المحروق ولون الاحتراق الداكن وضمان دبس لامع لا يتبلور.',
        objectiveEn: 'Extract clean natural sugars without caramel scorching and process vacuum-grade paste.',
        keyPointsAr: [
          'تجنب الغليان العنيف على نار مباشرة عند عمل الدبس؛ استخلص بالماء الدافئ ≤75°م (نسبة 1 تمر : 2 ماء) ساعة ونصف ثم صفّ بالقماش الدقيق.',
          'ركز العصير الصافي على نار هادئة أو مبخر مفرغ حتى 72° بريكس (ملمس عسلي متدفق لا يفسد بالثلاجة أو خارجها).',
          'في عجينة التمر: بخّر التمر المنزوع النوى 5 دقائق فقط لتعقيمه وتطريته قبل الكبس والتعبئة المفرغة من الهواء.'
        ],
        keyPointsEn: [
          'Steep washed dates in 70–75°C water (1:2 ratio) for 90 min, press through fine filter cloth, and never scorch over high flame.',
          'Concentrate clear juice down gently to 72° Brix — shelf-stable and resistant to sugar crystallization.',
          'Mill remaining 14% date pits finely after drying to replace barley/corn energy in sheep, camel & cattle feeds!'
        ],
        exerciseAr: 'شغّل حاسبة تحويل التمور على 500 كجم لمعرفة كمية الدبس أو العجينة والنوى العلفية الناتجة.',
        exerciseEn: 'Enter 500 kg dates inside Date Palm Processing to view syrup, paste & pit feed meal totals.'
      },
      {
        id: 'date-m2',
        titleAr: 'صناعة خل التمر الطبيعي 5–6% بالتخمير المزدوج وتثمين النوى',
        titleEn: 'Double-Ferment Natural Date Vinegar (5–6%) & Date Pit Feed Milling',
        durationMin: 18,
        objectiveAr: 'تحويل السكريات إلى خل نقي بحموضة مضمونة وتدوير 100% من المخلفات.',
        objectiveEn: 'Separate anaerobic alcohol phase from aerobic acetic phase cleanly with zero leftover waste.',
        keyPointsAr: [
          'المرحلة 1 (14 يوماً عند 26°م): انقع التمر بماء نقي خالٍ من الكلور (1:2.5) مغطى بـ Airlock (سدادة تخمير) حتى تتحول السكريات.',
          'المرحلة 2 (35 يوماً): صفّ السائل من الحثالة، أضف أم الخل (10% خل طبيعي غير مبستر)، وغطّه بشاش قطني يسمح بدخول الأكسجين لبكتيريا Acetobacter.',
          'النوى المطحونة (14% من الوزن) تدخل بنسبة 10–15% في علائق المجترات لرفع الطاقة وتوفير كلفة الشعير.'
        ],
        keyPointsEn: [
          'Phase 1 (14 days @ 26°C): anaerobic fermentation in dechlorinated water (1:2.5) under an airlock until bubbling stops.',
          'Phase 2 (35 days): siphon clear liquid, add 10% unpasteurized vinegar mother, and cover only with breathable cloth for Acetobacter oxidation to 5–6% acidity.',
          'Feed roasted-ground date pit meal at 10–15% to ruminants for reliable energy savings.'
        ],
        exerciseAr: 'بدّل الخيار في الحاسبة بين دبس التمر وخل التمر لمتابعة مراحل التخمير والأحجام.',
        exerciseEn: 'Switch between Dibs Syrup and Date Vinegar inside the calculator to inspect 3-stage fermentation steps.'
      },
      {
        id: 'date-m3',
        titleAr: 'حفظ دقلة نور، عتبة الرطوبة (≤26%)، ومكافحة سوس التمر (دليل ITDAS & UNECE)',
        titleEn: 'ITDAS & UNECE Deglet Noor Cold Storage (0–4°C), Moisture ≤26% & Pest Control',
        durationMin: 12,
        objectiveAr: 'تطبيق معايير المعهد التقني لتنمية الزراعة الصحراوية ITDAS لحفظ التمور 12 شهراً دون كيماويات.',
        objectiveEn: 'Apply 0–4°C cold storage (65–75% RH), ≤26% moisture thresholds, and -18°C shock-freezing vs Ectomyelois.',
        keyPointsAr: [
          'الحد الآمن لرطوبة دقلة نور حسب معيار UNECE وITDAS هو ≤26% (ونشاط مائي aw < 0.65) لمنع التخمر وتبلور السكر.',
          'التخزين التجاري الطويل يتم على 0–4°م ورطوبة 65–75%، بينما يحفظ التجميد على -18°م التمر طازجاً لمدة سنة كاملة.',
          'القضاء البيئي على سوسة ودودة التمر (Ectomyelois) يتم بالتجميد الصدمي -18°م لمدة 48 ساعة دون أي غاز سام.'
        ],
        keyPointsEn: [
          'Keep Deglet Noor moisture ≤26% (aw <0.65) to prevent sour fermentation and surface sugar crusting.',
          'Use 0–4°C at 65–75% RH for commercial cold storage or -18°C freezing for 12-month retention.',
          'Eradicate Ectomyelois moth larvae cleanly using a 48h -18°C shock-freeze pass.'
        ],
        exerciseAr: 'راجع لوحة ITDAS/UNECE في نتائج التمور لحساب سعة غرفة التبريد المطلوبة بالـ م³.',
        exerciseEn: 'Review the ITDAS/UNECE Date Palm panel in ResultsView for cold-room m³ volume.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما التركيز القياسي (Brix) الذي يحافظ على دبس التمر دون تخمر أو تبلور؟',
        questionEn: 'What sugar Brix level preserves natural date syrup (Dibs) without fermentation or crystallization?',
        optionsAr: ['نحو 70–72° بريكس', '20° بريكس فقط', '98° بريكس صلب كالحجر'],
        optionsEn: ['Around 70–72° Brix', 'Only 20° Brix', '98° Brix rock solid'],
        correctIndex: 0,
        explanationAr: 'عند 70–72° بريكس يكون الضغط الأسموزي عالياً بما يكفي لمنع الخمائر مع بقاء الدبس سلس القوام وسهل السكب.',
        explanationEn: '70–72° Brix builds natural osmotic stability against microbes while keeping smooth honey-like flow.',
      },
      {
        questionAr: 'في المرحلة الثانية من صناعة خل التمر (الأكسدة لبكتيريا الخل)، كيف يجب أن يكون غطاء البرطمان أو الخزان؟',
        questionEn: 'During Stage 2 (Acetobacter conversion) of making date vinegar, how should the vessel be covered?',
        optionsAr: ['بشاش قطني مسامي يسمح بدخول الأكسجين ويمنع الذباب والحشرات', 'إغلاق محكم تماماً باللحام ومنع أي هواء', 'تركه مكشوفاً كلياً بدون أي غطاء للغبار'],
        optionsEn: ['Breathable cotton cheesecloth letting oxygen in while keeping fruit flies out', 'Hermetically welded shut without air', 'Completely open with no cloth cover'],
        correctIndex: 0,
        explanationAr: 'بكتيريا الخل (Acetobacter) كائنات هوائية تحتاج الأكسجين للعمل، بخلاف مرحلة الخميرة الأولى التي تكون لا هوائية.',
        explanationEn: 'Acetobacter bacteria strictly require oxygen to oxidize ethanol into acetic acid while cheesecloth blocks vinegar flies.',
      },
      {
        questionAr: 'ما الدرجة الحرارية المثالية والرطوبة النسبية لغرف التبريد التجارية طويلة الأمد لتمور دقلة نور حسب ITDAS وFAO؟',
        questionEn: 'What commercial cold-storage temperature and relative humidity preserve Deglet Noor dates cleanly?',
        optionsAr: ['0 إلى 4°م ورطوبة نسبية 65–75%', '40°م ورطوبة 95%', '-2°م في ماء سائل'],
        optionsEn: ['0 to 4°C at 65–75% Relative Humidity', '40°C at 95% RH', 'Submerged at -2°C'],
        correctIndex: 0,
        explanationAr: 'درجة 0–4°م تحفظ اللون العسلي والطراوة وتوقف تطور الحشرات والاسمرار الإنزيمي شهوراً عديدة.',
        explanationEn: '0–4°C with 65–75% RH halts enzymatic darkening, sugar hardening, and insect activity.',
      },
    ],
  },

  {
    iconId: 'botanical_perfumery',
    category: 'agro',
    emoji: '🌸',
    levelAr: 'مبتدئ ← صانع عطور نباتية',
    levelEn: 'Beginner → Botanical Perfumer',
    durationMinutes: 60,
    learnAnythingSlug: 'perfumery',
    learnAnythingTitleEn: 'Natural Perfumery, Maceration & IFRA Standards',
    titleAr: 'دورة صناعة العطور النباتية والمستخلصات الفاخرة (من المزرعة للزجاجة)',
    titleEn: 'Botanical Perfumery: Olfactory Pyramids, Maceration & Natural Attars',
    summaryAr: 'حوّل الزيوت العطرية وماء الورد والزهر المقطر بمزرعتك إلى علامة عطور راقية: موازين الهرم العطري، تركيزات EDP والزيتي الخالي من الكحول، التعتيق البارد، والسلامة حسب IFRA.',
    summaryEn: 'Transform farm-distilled essential oils and floral hydrosols into artisan perfumes: Top/Heart/Base note pyramids, 20% EDP & 35% oil attars, 21-day cold maceration & IFRA safety.',
    prerequisitesAr: ['استخدام ميزان حساس بدقة 0.01 جم في التركيب', 'التعرف على دور الهيدروسول والزيوت المقطرة في العطور'],
    prerequisitesEn: ['Weighing formulas accurately (0.01 g scale)', 'Understanding natural oils vs hydrosol distillates'],
    conceptNodes: [
      { id: 'pf-1', labelAr: 'الهرم العطري (20% / 50% / 30%)', labelEn: 'Top 20% / Heart 50% / Base 30%', tagAr: 'توليف', tagEn: 'Accord', learnAnythingTopic: 'chemistry' },
      { id: 'pf-2', labelAr: 'EDP (20%) vs مسك زيتي (35%)', labelEn: 'Ethanol 96° vs Jojoba Attars', tagAr: 'تركيز', tagEn: 'Strength', learnAnythingTopic: 'formulation' },
      { id: 'pf-3', labelAr: 'التعتيق 21 يوماً + الترشيح 0–4°م', labelEn: '21d Maceration & Chill Filtering', tagAr: 'تعتيق', tagEn: 'Maturation', learnAnythingTopic: 'physics' },
      { id: 'pf-4', labelAr: 'حدود السلامة الجلدية IFRA', labelEn: 'IFRA Dermal Safety Caps', tagAr: 'أمان', tagEn: 'IFRA', learnAnythingTopic: 'safety' },
    ],
    modules: [
      {
        id: 'perf-m1',
        titleAr: 'بناء الهرم العطري (مقدمة 20%، قلب 50%، قاعدة 30%) والتركيزات العالمية',
        titleEn: 'Structuring the Olfactory Pyramid (20/50/30) & Dilution Strengths',
        durationMin: 20,
        objectiveAr: 'تركيب عطر متوازن الفوحان والثبات بالوزن الدقيق (W/W) دون طغيان نوتة على أخرى.',
        objectiveEn: 'Build balanced fragrance accords by weight with proper Top, Heart, and fixative Base proportions.',
        keyPointsAr: [
          'ابدأ دائماً بوزن نوتات القاعدة المثبتة 30% (خشب الصندل، الأرز، اللبان، البنزوين، نجيل الهند) ثم القلب 50% (ورد، ياسمين، زهر برتقال، خزامى) ثم المقدمة الطيارة 20% (برغموت، ليمون، نعناع).',
          'تركيز Eau de Parfum هو 15–22% خلاصة عطرية في كحول 96° نقي؛ أما العطور الزيتية الخالية من الكحول فتستخدم 30–35% في زيت جوجوبا بكر مع 2% فيتامين E.',
          'الكولونيا ومعطر المنسوجات يستفيد من ماء الزهر أو الورد المقطّر (30% هيدروسول + 8% زيت + 62% كحول) لتعظيم أرباح المقطّرة!'
        ],
        keyPointsEn: [
          'Weigh fixative Base notes first (30%: cedarwood, sandalwood, frankincense, benzoin), then Heart florals (50%: rose, neroli, lavender), then volatile Top citrus (20%).',
          'Standard Eau de Parfum uses 15–22% concentrate in 96° ethanol; alcohol-free attars use 30–35% in golden jojoba + 2% Vitamin E.',
          'Farm hydrosols (rose/neroli water) integrate wonderfully into 8% botanical colognes & linen mists.'
        ],
        exerciseAr: 'شغّل حاسبة صناعة العطور لدفعة 1,000 مل (20 عبوة × 50 مل) للحصول على الأوزان الدقيقة للقاعدة والقلب والمقدمة.',
        exerciseEn: 'Enter 1,000 mL inside Botanical Perfumery to inspect exact Top/Heart/Base oil weights and bottle counts.'
      },
      {
        id: 'perf-m2',
        titleAr: 'التعتيق المظلم (Maceration)، التبريد 0–4°م، وضوابط السلامة IFRA',
        titleEn: 'Dark Maceration, Winterization Chill-Filtering (0–4°C) & IFRA Limits',
        durationMin: 20,
        objectiveAr: 'الحصول على عطر رائق فخم خالٍ من الشوائب واللدغة الكحولية وآمن 100% على الجلد.',
        objectiveEn: 'Ensure crystal clarity, smooth aldehyde rounding, and zero dermal photosensitivity.',
        keyPointsAr: [
          'بعد المزج، أرح التركيبة في قارورة زجاجية داكنة مغلقة 21–30 يوماً بمكان بارد مظلم (12–16°م) لتتحد الجزيئات وتختفي حدة الكحول.',
          'قبل التعبئة، ضع الزجاجة 48 ساعة في الثلاجة (0–4°م) ثم رشحها بورق ترشيح معملي؛ هذا يرسب الشموع النباتية ويجعل العطر بلورياً لا يتعكر بالبرد.',
          'قاعدة سلامة IFRA: زيوت الحمضيات المعصورة على البارد (البرغموت/الليمون) تسبب تحسس الشمس إن تجاوزت ~0.4% من المنتج النهائي؛ استخدم المقطر بالبخار أو المجرد من الفوروكومارين.'
        ],
        keyPointsEn: [
          'Rest blended EDP in sealed dark glass for 21–30 days at 12–16°C so sharp alcohol tones soften completely.',
          'Chill batch for 48h at 0–4°C (winterization) then paper-filter cold to remove natural plant waxes so perfume stays sparkling clear.',
          'Follow IFRA dermal standards strictly: cold-pressed citrus peel oils (especially bergamot) have tight phototoxicity limits unless bergapten-free.'
        ],
        exerciseAr: 'أدخل حرارة التعتيق 14°م في الحاسبة وطبق خطوات المراحل الثلاث في دفعتك التجريبية.',
        exerciseEn: 'Enter 14°C maceration temperature in the calculator to verify chill/aging guidance.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الغرض الأساسي من وضع العطر الكحولي في الثلاجة (0–4°م) لمدة 48 ساعة ثم ترشيحه قبل التعبئة؟',
        questionEn: 'Why is an alcohol-based perfume chilled at 0–4°C for 48h and filtered prior to bottling?',
        optionsAr: ['لترسيب الشموع والدهون الثقيلة للزيوت الطبيعية ومنع تعكر العطر لاحقاً في الزجاجات', 'لزيادة درجة حرارة الكحول', 'لتغيير لونه إلى الأخضر'],
        optionsEn: ['To precipitate natural botanical waxes cleanly so the finished bottle remains crystal-clear', 'To heat alcohol', 'To dye juice green'],
        correctIndex: 0,
        explanationAr: 'عملية التشتية (Winterization) تفصل الجزيئات الشمعية غير الذائبة في البرد وتحفظ صفاء العطر وبريقه التجاري.',
        explanationEn: 'Cold winterization locks out insoluble natural waxes, preventing cloudy haze in retail bottles.',
      },
      {
        questionAr: 'في الهرم العطري المتوازن، ما هي النسب الكلاسيكية التقريبية لخلاصة العطر (المقدمة : القلب : القاعدة)؟',
        questionEn: 'In a classic balanced perfume accord, what are the standard proportions for Top : Heart : Base notes?',
        optionsAr: ['مقدمة 20% : قلب 50% : قاعدة مثبتة 30%', 'مقدمة 95% : قلب 5% : قاعدة 0%', 'مقدمة 0% : قلب 10% : قاعدة 90% ماء'],
        optionsEn: ['20% Top notes : 50% Heart notes : 30% fixative Base notes', '95% Top : 5% Heart : 0% Base', '0% Top : 10% Heart : 90% water'],
        correctIndex: 0,
        explanationAr: 'هذا التوزيع يمنح انطباعاً أولياً منعشاً (20%) يتبعه جسم العطر الغني (50%) مع بقاء طويل الأمد للقاعدة المثبتة (30%).',
        explanationEn: '20/50/30 gives sparkling opening lift, a rich floral/herbal core, and multi-hour base longevity.',
      },
    ],
  },

  {
    iconId: 'natural_soap_cosmetics',
    category: 'agro',
    emoji: '🧼',
    levelAr: 'مبتدئ ← صانع صابون طبيعي',
    levelEn: 'Beginner → Artisan Soapmaker',
    durationMinutes: 55,
    learnAnythingSlug: 'soapmaking',
    learnAnythingTitleEn: 'Cold Process Saponification & Natural Cosmetics',
    titleAr: 'دورة صناعة الصابون الطبيعي ومستحضرات التجميل الفلاحية (NaOH / KOH)',
    titleEn: 'Cold Process Natural Soap, Milk Bars & Botanical Balms',
    summaryAr: 'أتقن حساب الصودا الكاوية NaOH والبوتاس KOH بدقة، تطبيق خصم السوبرفات 5% لحماية البشرة، تجميد حليب الماعز والناقة قبل الخلط، وفترة التعتيق القياسية.',
    summaryEn: 'Master exact NaOH/KOH lye calculation, 5% superfat skin-nourishing formulation, frozen goat/camel milk technique, beeswax salves & 4–6 week curing.',
    prerequisitesAr: ['ارتداء القفازات المقاومة للقلويات ونظارة الحماية في مكان جيد التهوية', 'استخدام ميزان إلكتروني بدقة 1 غرام فقط (الوزن وليس الحجم)'],
    prerequisitesEn: ['Alkali-resistant gloves, goggles & ventilated workspace', 'Digital gram scale (always weigh lye, water & oils by mass)'],
    conceptNodes: [
      { id: 'sp-1', labelAr: 'قيم التصبن SAP (NaOH vs KOH)', labelEn: 'SAP Values & 5% Superfat', tagAr: 'كيمياء', tagEn: 'SAP', learnAnythingTopic: 'chemistry' },
      { id: 'sp-2', labelAr: 'صابون حليب الماعز والعسل المجمد', labelEn: 'Frozen Milk Ice-Slurry Soap', tagAr: 'حرفية', tagEn: 'Milk Soap', learnAnythingTopic: 'formulation' },
      { id: 'sp-3', labelAr: 'المرحلة الدافئة (38–42°م) والـ Trace', labelEn: '38–42°C Blending & Trace', tagAr: 'حرارة', tagEn: 'Trace', learnAnythingTopic: 'physics' },
      { id: 'sp-4', labelAr: 'تعتيق 4–6 أسابيع وفحص pH 8.5–9.5', labelEn: '4–6 Wk Cure & Safe pH Check', tagAr: 'جودة', tagEn: 'Curing', learnAnythingTopic: 'safety' },
    ],
    modules: [
      {
        id: 'soap-m1',
        titleAr: 'قوانين التصبن البارد: حساب NaOH والماء المثلج والسوبرفات 5%',
        titleEn: 'Cold Process Saponification: Lye Precision, Water Ratio & 5% Superfat',
        durationMin: 18,
        objectiveAr: 'إنتاج صابون طبيعي متوازن يغذي البشرة دون أي فائض قلوي كاوٍ أو تلف للحليب.',
        objectiveEn: 'Calculate zero-lye-excess soap formulations with balanced hardness and 5% protective free oils.',
        keyPointsAr: [
          'أضف هيدروكسيد الصوديوم NaOH ببطء إلى الماء المقطر البارد (وليس العكس أبداً لتجنب الفوران الكيميائي)، وحضّر المحلول في وعاء ستانلس 304 أو زجاج حراري.',
          'السوبرفات 5% يعني إنقاص 5% من الصودا الكاوية لتبقى زيوت بكر غير متصبنة تمنح نعومة ورطوبة فائقة للجلد.',
          'عند صناعة صابون حليب الماعز أو الناقة: جمّد الحليب تماماً على شكل مكعبات، وذوّب NaOH فوقه ببطء شديد في حمام ثلج حتى لا يحترق سكر اللاكتوز ويتحول لبني داكن!'
        ],
        keyPointsEn: [
          'Always pour NaOH slowly into chilled distilled water (never water onto dry lye) inside 304 stainless steel or HDPE.',
          'A 5% superfat discount intentionally leaves 5% unsaponified oil for rich conditioning and safe skin pH.',
          'For goat or camel milk soap, freeze milk solid into cubes first and sprinkle lye gradually over an ice bath so lactose never scorches brown.'
        ],
        exerciseAr: 'أدخل 10 كجم زيوت في حاسبة الصابون الطبيعي وقارن كمية NaOH وعدد القطع بين صابون الزيتون وصابون حليب الماعز.',
        exerciseEn: 'Enter 10 kg base oils in Natural Soap & Skincare to compare NaOH vs KOH weights and bar yield.'
      },
      {
        id: 'soap-m2',
        titleAr: 'حرارة الخلط المثالية (38–42°م)، الصابون الأسود (KOH) والتعتيق',
        titleEn: '38–42°C Emulsification, Moroccan KOH Black Paste & 4–6 Week Curing',
        durationMin: 18,
        objectiveAr: 'ضبط الوصول السريع إلى القوام الكريمي (Trace) وتجهيز الصابون للبيع بجودة تصديرية.',
        objectiveEn: 'Hit clean medium trace without false trace and cure bars to hard, gentle, long-lasting finish.',
        keyPointsAr: [
          'اسعَ لتطابق حرارة الزيوت مع محلول الصودا بين 38–42°م: فوق 50°م يسرّع التصلب المفاجئ ويبخر العطور، وتحت 30°م يسبب تكتل الزبدات (False Trace).',
          'في الصابون البلدي المغربي والصابون السائل يُستخدم هيدروكسيد البوتاسيوم KOH مع عجينة الزيتون وزيت الغار أو الأركان.',
          'غطِّ القالب 24 ساعة حتى التصبن الجيلي ثم قطّع الألواح واتركها تتبخر في رفوف جيدة التهوية 4–6 أسابيع وتأكد أن pH بين 8.5 و9.5.'
        ],
        keyPointsEn: [
          'Target 38–42°C for both oil and lye before blending; >50°C causes seizing while <30°C risks stearic false trace.',
          'Use Potassium Hydroxide (KOH) instead of NaOH for traditional soft black soap (Beldi) and liquid botanical washes.',
          'Unmold & slice after 24–48h, then rack-cure for 4–6 weeks (6+ weeks for 100% olive Castile) until bars harden and pH reads 8.5–9.5.'
        ],
        exerciseAr: 'بدّل الخيار إلى "صابون بلدي KOH وبلسم شمع النحل" لمراجعة كمية هيدروكسيد البوتاسيوم ومراحل الطبخ.',
        exerciseEn: 'Select Potassium Black Soap & Beeswax Balm to compare KOH ratios and phase schedule.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما القاعدة الذهبية لخلط الصودا الكاوية (NaOH) مع الماء المقطر بأمان تام؟',
        questionEn: 'What is the mandatory safety order when mixing sodium hydroxide (NaOH) and distilled water?',
        optionsAr: ['صب حبيبات الصودا ببطء داخل الماء البارد مع التحريك الهادئ في مكان مهوّى', 'صب الماء الساخن فوق الصودا الجافة في زجاجة مغلقة', 'استخدام علبة ألمنيوم لخلط الصودا'],
        optionsEn: ['Slowly pour NaOH pearls into cold water while stirring in a ventilated area', 'Pour hot water onto dry NaOH in a sealed jar', 'Mix lye inside an aluminum pot'],
        correctIndex: 0,
        explanationAr: 'إضافة الصودا للماء تتجنب التفاعل الانفجاري الفوري، ويُمنع منعاً باتاً استخدام الألمنيوم لأنه يتآكل ويطلق غاز الهيدروجين السام.',
        explanationEn: 'Adding lye into water avoids violent boil-over; aluminum reacts dangerously with caustic alkali releasing hydrogen gas.',
      },
      {
        questionAr: 'لماذا يجب تجميد حليب الماعز أو الناقة مكعبات قبل إذابة الصودا الكاوية فيه؟',
        questionEn: 'Why must goat or camel milk be frozen into ice cubes before adding lye?',
        optionsAr: ['لتفادي ارتفاع الحرارة المفاجئ الذي يحرق سكر الحليب (اللاكتوز) ويفسد رائحته ولونه', 'لزيادة كمية الرغوة بالصابون بمقدار 10 أضعاف', 'لتحويل الحليب إلى ملح'],
        optionsEn: ['To prevent exothermic lye heat from scorching milk sugars (lactose) brown with ammonia odor', 'To increase foam 10x', 'To convert milk to salt'],
        correctIndex: 0,
        explanationAr: 'ذوبان الصودا طارد للحرارة؛ وتجميد الحليب يمتص هذه الحرارة ويحافظ على لون كريمي فاتح وفوائد البروتينات والفيتامينات.',
        explanationEn: 'Frozen milk absorbs exothermic heat from dissolving lye, keeping milk soap pale creamy without burnt odors.',
      },
    ],
  },

  {
    iconId: 'cold_oil_seeds',
    category: 'agro',
    emoji: '🌰',
    levelAr: 'مبتدئ ← معصرة بذور تجميلية',
    levelEn: 'Beginner → Cold Oil Mill Pro',
    durationMinutes: 50,
    learnAnythingSlug: 'oil-extraction',
    learnAnythingTitleEn: 'Cold-Pressed Botanical Oils & Protein Presscake',
    titleAr: 'دورة عصر البذور والزيوت التجميلية على البارد وتثمين الكسبة (≤42°م)',
    titleEn: 'Virgin Cold-Pressed Seed Oils (Nigella, Argan, Sesame) & Presscake Feed',
    summaryAr: 'احصل على زيوت بكر تجميلية وطبية عالية القيمة دون إفساد الأحماض الدهنية، واستفد من الكسبة البروتينية (28–38%) كبديل اقتصادي لكسبة الصويا.',
    summaryEn: 'Press virgin nigella, sesame, argan, almond & prickly pear seed oils strictly below 42°C and recover 28–38% crude protein meal for livestock & aquaculture.',
    prerequisitesAr: ['نخل البذور وتخفيض رطوبتها إلى 6–8% قبل تشغيل المكبس الحلزوني', 'التفريق بين الترقيد الجاذبي والترشيح الورقي دون غسيل كيميائي'],
    prerequisitesEn: ['Seed cleaning and 6–8% optimal pre-press moisture', 'Gravity settling vs paper plate filtration without solvent refining'],
    conceptNodes: [
      { id: 'sd-1', labelAr: 'فوهة العصر ورطوبة 6–8%', labelEn: 'Nozzle Gap & 6–8% Moisture', tagAr: 'تشغيل', tagEn: 'Calibration', learnAnythingTopic: 'physics' },
      { id: 'sd-2', labelAr: 'العصر البارد ≤42°م (ثيموكينون/توكوفيرول)', labelEn: '≤42°C Bioactive Preservation', tagAr: 'جودة بكر', tagEn: 'Cold Press', learnAnythingTopic: 'biochemistry' },
      { id: 'sd-3', labelAr: 'تثمين الكسبة البروتينية 28–38%', labelEn: '28–38% Protein Cake Valorization', tagAr: 'علف', tagEn: 'Feed Cake', learnAnythingTopic: 'nutrition' },
    ],
    modules: [
      {
        id: 'seed-m1',
        titleAr: 'معايرة المكبس الحلزوني: الرطوبة، حرارة الفوهة (≤42°م)، وعائد الزيت حسب البذرة',
        titleEn: 'Screw-Press Calibration: Seed Moisture, ≤42°C Head Temp & Extraction Yield',
        durationMin: 18,
        objectiveAr: 'رفع استخلاص الزيت دون تسخين أو حرق البذور الغالية وضبط سرعة عمود الدوران RPM.',
        objectiveEn: 'Optimize oil recovery across nigella, sesame, argan, flax, and prickly pear without thermal degradation.',
        keyPointsAr: [
          'رطوبة البذرة تحكم الكفاءة: 6–8% مثالية للسمسم واللوز وحبة البركة؛ رطوبة أقل من 5% تزيد الاحتكاك والحرارة، وأكثر من 10% تجعل البذور تنزلق ولا تفرز زيتاً!',
          'حافظ على حرارة مخرج الزيت ≤42°م (مهم خاصة لثيموكينون حبة البركة وفيتامين E في زيت التين الشوكي والأركان).',
          'بذور التين الشوكي تحتوي فقط 5–6% زيت لذا تحتاج مكبساً بطيئاً قوياً وعائدها العالي من التين الشوكي يجعل اللتر يباع بأسعار تجميلية استثنائية.'
        ],
        keyPointsEn: [
          'Target 6–8% moisture: <5% spikes friction and head heat, while >10% creates wet mush that jams screw expulsion.',
          'Verify cold-press exit temperature ≤42°C with a probe to preserve thymoquinone in nigella and tocopherols in argan/prickly pear.',
          'Prickly pear seeds carry only ~5–6% extractable oil (~18–20 kg seeds per L), demanding slow screw RPM and high die pressure.'
        ],
        exerciseAr: 'أدخل 500 كجم بذور في الحاسبة وقارن لتر الزيت وكمية الكسبة العلفية بين حبة البركة والسمسم والأركان والتين الشوكي.',
        exerciseEn: 'Enter 500 kg seeds inside Cold-Pressed Seed Oils to inspect oil liters and residual high-protein feed cake.'
      },
      {
        id: 'seed-m2',
        titleAr: 'الترقيد 72 ساعة، الترشيح الداكن، ودمج الكسبة (28–38% بروتين) بالعلائق',
        titleEn: '72-Hour Gravity Settling, Dark Glass Storage & Animal Feed Cake Integration',
        durationMin: 16,
        objectiveAr: 'تصفية الزيت تلقائياً دون تسخين وضمان دخل مزدوج ببيع الكسبة أو استخدامها بمزرعتك.',
        objectiveEn: 'Clarify oil naturally without heat and turn presscake into profitable poultry/livestock protein.',
        keyPointsAr: [
          'لا تسخن الزيت بعد العصر! اتركه في خزانات ستانلس مخروطية 48–72 ساعة بمكان مظلم عند 16–20°م ليرسب "العكر" بالجاذبية قبل ترشيحه.',
          'خزّن زيوت الأوميغا والزيوت التجميلية (الكتان والأركان والتين الشوكي) في زجاج عنبري معتم محكم الغلق بعيداً عن الضوء والأكسجين.',
          'كسبة السمسم (38% بروتين) واللوز والأركان وحبة البركة (28% بروتين) تخفض تكلفة الصويا بنسبة 15–20% في علائق الأبقار والأغنام والأسماك!'
        ],
        keyPointsEn: [
          'Settle pressed oil undisturbed for 48–72h in shaded conical stainless vats (16–20°C) before paper filtration.',
          'Bottle delicate omega/vitamin-E oils in UV-amber glass flushed tight against air oxidation.',
          'Sesame presscake (up to 38% CP) and nigella/argan cakes (28–32% CP) cleanly replace costly soybean meal in sheep, dairy & fish rations!'
        ],
        exerciseAr: 'تحقق من كمية الكسبة الناتجة في النتائج واستخدمها مباشرة داخل أداة "خلطة الأعلاف" لخفض تكلفة القطيع.',
        exerciseEn: 'Check recovered presscake kilograms in Results and feed them straight into Ration Mix calculations.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما المشكلة التي تحدث عند محاولة عصر بذور برطوبة مرتفعة تتجاوز 11% في المكبس البارد؟',
        questionEn: 'What happens if seeds loaded into a cold screw press contain excessive moisture (>11%)?',
        optionsAr: ['تنزلق البذور وتتحول لعجينة طرية وتنخفض نسبة استخلاص الزيت بشكل حاد', 'يتضاعف إنتاج الزيت ثلاث مرات', 'يتحول الزيت إلى زبدة صلبة'],
        optionsEn: ['Seeds slip inside the barrel forming wet paste, drastically dropping oil yield', 'Oil yield triples', 'Oil turns into solid butter'],
        correctIndex: 0,
        explanationAr: 'الرطوبة الزائدة تمنع الاحتكاك اللازم للضغط الميكانيكي، لذا يجب ضبط رطوبة البذور حول 6–8% قبل العصر.',
        explanationEn: 'Excess water lubricates the barrel, eliminating pressure needed to rupture oil cells; aim for 6–8% moisture.',
      },
      {
        questionAr: 'كم نسبة البروتين الخام التقريبية في كسبة السمسم أو الأركان المتبقية بعد العصر البارد؟',
        questionEn: 'Approximately how much crude protein does residual cold-pressed sesame or argan cake contain?',
        optionsAr: ['ما بين 28% و 38% بروتين خام عالي القيمة للأعلاف', '2% فقط مثل التبن', '95% بروتين نقي'],
        optionsEn: ['Around 28% to 38% high-value livestock feed protein', 'Only 2% like straw', '95% pure protein'],
        correctIndex: 0,
        explanationAr: 'نزع الزيت يركز البروتين والألياف في الكسبة المتبقية، فتصبح مادة علفية غنية جداً تغطي ثمن البذور أو توفر كلفة الشراء.',
        explanationEn: 'Expelling oil concentrates amino acids in the remaining cake, turning presscake into a premium soybean-meal substitute.',
      },
    ],
  },

  {
    iconId: 'biogas_biofertilizer',
    category: 'agro',
    emoji: '🔥',
    levelAr: 'مبتدئ ← مهندس طاقة حيوية',
    levelEn: 'Beginner → Farm Biogas Operator',
    durationMinutes: 55,
    learnAnythingSlug: 'anaerobic-digestion',
    learnAnythingTitleEn: 'Anaerobic Biogas Digesters & NPK Bio-Fertilizer',
    titleAr: 'دورة تصميم وتشغيل وحدات البيوغاز والسماد العضوي السائل NPK بالمزرعة',
    titleEn: 'Farm Biogas Digester: Methane Yield, Slurry Ratios & NPK Liquid Digestat',
    summaryAr: 'حوّل روث الأبقار والأغنام وزرق الدواجن ومخلفات المعاصر إلى غاز ميثان مجاني للطبخ وتدفئة الحضانات، واستخلص مئات اللترات من السماد العضوي السائل يومياً.',
    summaryEn: 'Convert dairy cattle, sheep & poultry manure into clean methane fuel for cooking/brooder heating plus pathogen-free liquid NPK bio-fertilizer for drip irrigation.',
    prerequisitesAr: ['منع دخول المطهرات والكلور والمضادات الحيوية الحادة داخل الهاضم', 'فهم مبدأ الوسط اللاهوائي المحكم عند حرارة الميزوفيليك (35–38°م)'],
    prerequisitesEn: ['Zero chlorine/bleach/disinfectants inside digester feed', 'Sealed anaerobic tank operation at 35–38°C mesophilic range'],
    conceptNodes: [
      { id: 'bg-1', labelAr: 'تخفيف الروث بالماء (1:1 أبقار | 1:2 دواجن)', labelEn: 'Slurry Dilution (1:1 Cow | 1:2 Poultry)', tagAr: 'خلط', tagEn: 'Slurry', learnAnythingTopic: 'engineering' },
      { id: 'bg-2', labelAr: 'البكتيريا المنتجة للميثان (pH 6.8–7.4 / 37°م)', labelEn: 'Methanogenesis (pH 7 / 37°C)', tagAr: 'تخمير', tagEn: 'Biology', learnAnythingTopic: 'microbiology' },
      { id: 'bg-3', labelAr: 'تنقية H2S وحساب مكافئ أسطوانات الغاز', labelEn: 'H2S Scrubbing & LPG Savings', tagAr: 'طاقة', tagEn: 'Methane', learnAnythingTopic: 'energy' },
      { id: 'bg-4', labelAr: 'الدايجستيت السائل NPK للري بالتنقيط', labelEn: 'Liquid Bio-Fertilizer Filtration', tagAr: 'تسميد', tagEn: 'NPK', learnAnythingTopic: 'agronomy' },
    ],
    modules: [
      {
        id: 'bio-m1',
        titleAr: 'الخلط القياسي (TS 8–10%) وتوازن الكربون إلى النيتروجين C:N داخل الهاضم',
        titleEn: 'Slurry Mixing Ratios (8–10% Solids) & Balancing Carbon:Nitrogen (25–30:1)',
        durationMin: 18,
        objectiveAr: 'تشغيل الهاضم باستقرار تام دون توقف البكتيريا أو تكوّن قشرة صلبة.',
        objectiveEn: 'Feed balanced daily slurry so methanogenic bacteria thrive without ammonia toxicity or crusting.',
        keyPointsAr: [
          'روث الأبقار والأغنام يخلط بنسبة 1 روث : 1 ماء دافئ خالٍ من الكلور لتقليب سلس وبنسبة مواد صلبة مثالية ~9%.',
          'زرق الدواجن غني جداً بالنيتروجين والغاز (ضعف عائد البقر تقريباً) لكنه قد يسمم البكتيريا بالأمونيا إن لم يُخفف بـ 2 ماء : 1 زرق وتُضف معه مادة كربونية (تبن مفروم أو نفايات نباتية).',
          'تجنب تماماً إدخال مياه غسيل الحظائر المحتوية على صودا كاوية أو كلور أو مطهرات فينول لأنها تقتل بكتيريا الميثان خلال ساعات!'
        ],
        keyPointsEn: [
          'Mix fresh cow/sheep dung 1:1 with dechlorinated lukewarm water for smooth flow (~8–10% total solids).',
          'Poultry litter packs double methane potential but must be diluted 1:2 with water and balanced with chopped straw/carbon (C:N 25:1) to avoid ammonia toxicity.',
          'Never route bleach, copper footbaths, or strong disinfectants into the biogas inlet tank.'
        ],
        exerciseAr: 'أدخل 500 كجم روث يومي في حاسبة البيوغاز وشاهد الأمتار المكعبة من الغاز واللترات المكافئة لأسطوانات البوتان وكمية السماد السائل.',
        exerciseEn: 'Enter 500 kg/day manure inside Biogas Digester to inspect m³/day methane, LPG cylinder equivalents & daily liquid fertilizer.'
      },
      {
        id: 'bio-m2',
        titleAr: 'نزع رائحة H₂S، العزل الحراري 37°م، واستعمال السماد الحيوي السائل بالري',
        titleEn: 'Iron-Oxide H₂S Scrubber, 35–38°C Insulation & Safe Liquid Bio-Fertilizer Use',
        durationMin: 18,
        objectiveAr: 'حماية المواقد والهيتر من التآكل والاستفادة القصوى من السماد السائل المعقم طبيعياً.',
        objectiveEn: 'Remove corrosive H2S gas safely and maximize crop yields with clean filtered digestate.',
        keyPointsAr: [
          'مرّر الغاز في أنبوب يحتوي على صوف سلكي صلب/أكسيد حديد (مصفاة سلك المواعين أو الحديد الصدئ) لنزع كبريتيد الهيدروجين H₂S ومنع تآكل المواقد واختفاء الرائحة الكريهة.',
          'انخفاض حرارة الهاضم تحت 18°م في الشتاء يخفض الغاز للنصف؛ اعزل الهاضم بالتربة أو غطاء دفيئة أو استخدم جزءاً صغيراً للتسخين.',
          'السائل الخارج من الهاضم غني بالأمونيوم والفوسفور والبوتاسيوم وخالٍ من بذور الأعشاب واليرقات؛ صفّه بشبكة وادفعه بالري بالتنقيط مخففاً 1:4.'
        ],
        keyPointsEn: [
          'Pass raw biogas through an inline steel-wool/iron-oxide canister to scrub corrosive H2S before stoves or brooder heaters.',
          'Insulate digesters underground or inside a solar tunnel in winter; bacterial gas output drops steeply below 18°C.',
          'Filter effluent through fine mesh and inject 1:4 diluted digestate into drip irrigation — zero weed seeds and immediate plant-available NPK.'
        ],
        exerciseAr: 'اختبر حرارة 15°م مقابل 37°م في الحاسبة لترى تأثير الشتاء على الغاز واستعد بالعزل المناسب.',
        exerciseEn: 'Test 15°C vs 37°C inside the digester temperature field to observe winter yield warnings.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يجب خلط زرق الدواجن بنسبة ماء أكبر (1 زرق : 2 ماء) مع إضافة بعض القش عند إنتاج البيوغاز؟',
        questionEn: 'Why does poultry manure require extra dilution (1:2) plus carbon-rich straw inside a biogas digester?',
        optionsAr: ['لأنه مركز جداً بالنيتروجين وقد يتراكم غاز الأمونيا السام ويوقف بكتيريا الميثان إذا لم يُخفف', 'لأن الدواجن لا تنتج أي غاز أصلاً', 'لتبريد الخزان بالثلج'],
        optionsEn: ['High nitrogen concentration risks toxic ammonia buildup killing methanogens unless diluted and C:N balanced', 'Poultry manure yields zero gas', 'To freeze the tank'],
        correctIndex: 0,
        explanationAr: 'زرق الدواجن يرفع التركيز النيتروجيني (C:N منخفض)، والتخفيف بالماء مع الكربون يضبط التوازن ويحقق أعلى إنتاجية غاز بالمزرعة.',
        explanationEn: 'Poultry droppings have a low C:N ratio; 1:2 water dilution plus straw keeps pH neutral and boosts methane output safely.',
      },
      {
        questionAr: 'ما المادة البسيطة المستخدمة في فلتر الغاز لإزالة رائحة البيض الفاسد وحماية المواقد من الصدأ (H₂S)؟',
        questionEn: 'Which simple media inside an inline gas filter removes corrosive H₂S and rotten-egg odor?',
        optionsAr: ['نشارة الحديد / الصوف المعدني (أكسيد الحديد) + فلتر رطوبة', 'صبغ الخزان باللون الأحمر', 'خلط الغاز بالرمل المبلل بالزيت'],
        optionsEn: ['Iron-oxide filings / steel wool scrubber + condensate trap', 'Painting tank red', 'Oily sand filter'],
        correctIndex: 0,
        explanationAr: 'يتفاعل كبريتيد الهيدروجين H₂S مع أكسيد الحديد ليتحول إلى كبريتيد حديد صلب، فيخرج الميثان نظيفاً آمناً للشعلات والمولدات.',
        explanationEn: 'Iron oxide chemically binds corrosive H2S into solid iron sulfide, protecting burners and biogas generators.',
      },
    ],
  },

  {
    iconId: 'poultry_hatchery',
    category: 'land',
    emoji: '🐣',
    levelAr: 'مبتدئ ← مدير معمل تفقيس',
    levelEn: 'Beginner → Hatchery Specialist',
    durationMinutes: 60,
    learnAnythingSlug: 'poultry-incubation',
    learnAnythingTitleEn: 'Artificial Incubation, Candling & Hatchery Lockdown',
    titleAr: 'دورة إدارة معامل التفقيس والفقاسات الآلية للبيض المخصب (دجاج، سمان، بط ورومي)',
    titleEn: 'Precision Egg Incubation: Temperature, Turning, Candling & Lockdown Hatch',
    summaryAr: 'إتقان منحنيات التفقيس الكاملة للدجاج (21 يوماً)، السمان (17 يوماً)، والبط/الرومي (28 يوماً): ضبط 37.7°م بدقة، تقليب البيض، الفحص الضوئي باليوم 7، وأيام الحضانة الأخيرة Lockdown.',
    summaryEn: 'Master exact temperature (37.7°C), relative humidity, auto-turning intervals, Day-7 candling, and Lockdown boost curves for chicken (21d), quail (17d) & waterfowl/turkey (28d).',
    prerequisitesAr: ['جمع البيض المخصب النظيف خلال نفس اليوم وحفظه عند 14–16°م أقصى حد 7 أيام قبل التحضين', 'معايرة ترمومتر رقمي مستقل ومقياس رطوبة داخل صواني الفقاسة'],
    prerequisitesEn: ['Collect clean fertile eggs daily and store at 14–16°C (max 7 days) before setting', 'Verify incubator probe with an independent calibrated thermometer/hygrometer'],
    conceptNodes: [
      { id: 'ht-1', labelAr: 'التخزين قبل التحضين (14–16°م / ≤7 أيام)', labelEn: 'Pre-Set Egg Storage (14–16°C)', tagAr: 'انتقاء', tagEn: 'Egg Prep', learnAnythingTopic: 'biology' },
      { id: 'ht-2', labelAr: 'الضبط الحراري الصارم 37.5–37.8°م', labelEn: 'Precision 37.7°C Thermal Zone', tagAr: 'تحضين', tagEn: 'Thermal', learnAnythingTopic: 'physics' },
      { id: 'ht-3', labelAr: 'التقليب + الفحص الضوئي (اليوم 7)', labelEn: 'Turning & Day-7 Candling', tagAr: 'تخصيب', tagEn: 'Candling', learnAnythingTopic: 'biology' },
      { id: 'ht-4', labelAr: 'أيام القفل Lockdown (+68% رطوبة)', labelEn: 'Lockdown (Stop Turn & +68% RH)', tagAr: 'فقس', tagEn: 'Lockdown', learnAnythingTopic: 'management' },
    ],
    modules: [
      {
        id: 'hatch-m1',
        titleAr: 'اختيار البيض المخصب، تدفئته التدريجية، وضبط الحرارة 37.7°م والتقليب المبكر',
        titleEn: 'Egg Selection, Pre-Warming, 37.7°C Air Calibration & Auto-Turning Phase',
        durationMin: 20,
        objectiveAr: 'تفادي النفوق المبكر للأجنة بسبب الصدمة الحرارية أو التصاق الجنين بقشرة البيضة.',
        objectiveEn: 'Eliminate early embryonic mortality from thermal shock or failed turning mechanics.',
        keyPointsAr: [
          'تجنب وضع البيض المبرد (15°م) مباشرة في فقاسة 37.7°م حتى لا يتكثف الماء على القشرة ويسد المسام؛ أخرجه لغرفة 22°م لمدة 6 ساعات أولاً.',
          'اضبط الحرارة 37.7°م (37.5–37.8°م) في الفقاسات ذات المروحة؛ تجاوز 38.8°م يسبب تشوهات وموتاً سريعاً، والنزول عن 36.8°م يؤخر الفقس ويُضعف الكتاكيت.',
          'التقليب الإجباري 6–12 مرة يومياً خلال الثلثين الأولين يمنع التصاق الجنين بالغشاء الداخلي. في اليوم 7–8 افحص بالكشاف لاستبعاد البيض "الرايق" غير المخصب.'
        ],
        keyPointsEn: [
          'Pre-warm stored eggs (15°C) at room temperature (22°C) for 6h before setting so moisture does not condense and clog shell pores.',
          'Hold forced-air incubator steady at 37.7°C (99.8°F); even +1°C spikes cause malposition and late-dead chicks.',
          'Auto-turn every 2 hours until Lockdown day, and candle at Day 7 to pull clear infertile eggs before rot spoils batch hygiene.'
        ],
        exerciseAr: 'أدخل وزن البيضة (0.06 كجم) وعدد البيض (1000) وعمر التحضين (10 ثم 19 يوماً) لترى انتقال الفقاسة إلى مرحلة Lockdown.',
        exerciseEn: 'Enter 0.06 kg egg weight, 1,000 eggs, and set Day 10 vs Day 19 to watch stages flip into Lockdown.'
      },
      {
        id: 'hatch-m2',
        titleAr: 'مرحلة الحضانة الأخيرة (Lockdown): إيقاف التقليب، رفع الرطوبة 68–75% والتجفيف',
        titleEn: 'Lockdown Window: Stop Turning, 68–75% Humidity, Waterfowl Cooling & Chick Brooding',
        durationMin: 20,
        objectiveAr: 'تسهيل نقر القشرة بسلاسة ومنع التصاق الكتكوت بالغشاء الجاف أثناء الخروج.',
        objectiveEn: 'Optimize shell membrane softness during internal/external pipping and pull vigorous day-old chicks.',
        keyPointsAr: [
          'آخر 3 أيام قبل الفقس (يوم 18 للدجاج، 14 للسمان، 25 للبط/الرومي) أوقف التقليب تماماً، وانقل البيض لصواني الهاتشر (الفقس).',
          'ارفع الرطوبة النسبية فوراً إلى 68–75% (وللبط إلى 80%) واخفض الحرارة 0.3°م؛ هذا يمنع جفاف الغشاء والتصاق المنقار أثناء النقر!',
          'في بيض البط والإوز والرومي (28 يوماً): يلزم تبريد يومي 15 دقيقة مع رش برذاذ ماء دافئ بدءاً من اليوم 10 لتقليد خروج الأم والسباحة وتسهيل تكسير القشرة السميكة.'
        ],
        keyPointsEn: [
          'On Day 18 (chicken), Day 14 (quail), or Day 25 (duck/turkey): stop all egg turning and transfer carefully to flat hatcher baskets.',
          'Boost RH% to 68–75% (up to 80% for ducks) and drop temp ~0.3°C to keep inner membranes supple while chicks zip the shell.',
          'Waterfowl (duck/goose) need 15-min daily cool-down + warm misting from Day 10 onward to mimic broody hen damp plumage.'
        ],
        exerciseAr: 'جرّب تغيير حرارة الفقاسة في الحاسبة إلى 39.2°م أو 36.2°م لمراقبة إنذارات الجنين الحرجة الفورية.',
        exerciseEn: 'Test 39.2°C or 36.2°C in the Hatchery Temperature field to trigger thermal embryo warnings.'
      },
      {
        id: 'hatchery-m5',
        titleAr: 'تخزين البيض المخصب، الفحص الضوئي (Mirage) ومكافحة التهاب السرة (ITELV)',
        titleEn: 'ITELV Egg Storage (16–18°C), Candling (D7/D18) & Omphalitis Hygiene',
        durationMin: 15,
        objectiveAr: 'ضبط غرفة حفظ البيض المخصب وفقدان الوزن (11–13%) والوقاية من نفوق الأسبوع الأول.',
        objectiveEn: 'Manage pre-set egg room (16–18°C / 75% RH), track 11–13% weight loss by D18, and prevent yolk-sac omphalitis.',
        keyPointsAr: [
          'تخزن بيوض التفقيس قبل الإدخال في غرفة مبردة على 16–18°م ورطوبة 75% لأقل من 7 أيام (مع تقليب خفيف إذا تجاوزت 4 أيام).',
          'فحص ضوئي باليوم 7 لاستبعاد البيض اللائح (الشفاف) وباليوم 18 لنقل الأجنة السليمة للمفقس والتحقق من فقدان 11–13% من الوزن.',
          'عدم إدخال بيض متسخ أو ملامس للأرض وتطهير الأدراج بالرباعي أمونيوم/بيروكسيد يمنع التهاب السرة (Omphalitis) ونفوق أول 3 أيام.'
        ],
        keyPointsEn: [
          'Store hatching eggs ≤7 days at 16–18°C and 75–80% RH prior to setting.',
          'Candle on Day 7 to pull clear infertiles and Day 18 at transfer while verifying 11–13% cumulative moisture loss.',
          'Reject dirty floor eggs and sanitize trays thoroughly to prevent E. coli omphalitis mortality in days 1–3.'
        ],
        exerciseAr: 'افتح لوحة ITELV للمفرخة في صفحة النتائج لمراجعة حرارة الحاضنة مقابل المفقس ومؤشرات جودة الصوص.',
        exerciseEn: 'Open the ITELV Hatchery panel inside ResultsView to compare setter vs hatcher parameters and hygiene alerts.'
      },
    ],
    quiz: [
      {
        questionAr: 'في أي يوم يدخل بيض الدجاج مرحله "القفل" (Lockdown: إيقاف التقليب + رفع الرطوبة 70%)؟',
        questionEn: 'On what incubation day do chicken eggs enter Lockdown (stop turning + raise humidity ~70%)?',
        optionsAr: ['في اليوم 18 (قبل الفقس بـ 3 أيام)', 'في اليوم 1 من دخول البيض', 'في اليوم 25'],
        optionsEn: ['Day 18 (final 3 days prior to Day 21 hatch)', 'Day 1', 'Day 25'],
        correctIndex: 0,
        explanationAr: 'إيقاف التقليب باليوم 18 يسمح للكتكوت بأخذ وضعية الخروج الصحيحة، بينما رفع الرطوبة يمنع التصاق الغشاء بجسمه.',
        explanationEn: 'Stopping turns at Day 18 lets the chick orient head-up toward the air cell while 70% RH keeps membranes elastic.',
      },
      {
        questionAr: 'لماذا يُمنع فتح باب الفقاسة بشكل متكرر خلال أيام الفقس (Lockdown) وخاصة عند بدء نقر القشرة؟',
        questionEn: 'Why must you avoid opening the incubator repeatedly during active pipping and Lockdown?',
        optionsAr: ['لأن الرطوبة تهرب فوراً فيجف الغشاء حول الكتكوت (Shrink-Wrapping) ويعجز عن الخروج', 'لأن الضوء يذيب القشرة', 'لأنه يزيد عدد الإناث'],
        optionsEn: ['Opening dumps humidity rapidly, shrink-wrapping dry membrane tightly onto pipped chicks', 'Light melts shells', 'Changes sex ratio'],
        correctIndex: 0,
        explanationAr: 'هروب البخار يسحب الرطوبة من الغشاء الداخلي المنقور فيتصلب كالبلاستيك حول الكتكوت، لذا يُترك الكتكوت يجف داخل الفقاسة 12–24 ساعة.',
        explanationEn: 'Sudden humidity loss shrinks the inner membrane onto the chick; wait until chicks fluff out completely before batch pulls.',
      },
      {
        questionAr: 'ما نسبة فقدان الوزن المثالية لبيضة الدجاج المخصبة عند اليوم 18 لضمان تطور الغرفة الهوائية بشكل سليم؟',
        questionEn: 'What cumulative egg weight loss target by Day 18 confirms ideal setter humidity?',
        optionsAr: ['1–2% فقط', '11–13% من الوزن الأولي عند الدخول', '40–50%'],
        optionsEn: ['1–2% only', '11–13% of fresh set weight', '40–50%'],
        correctIndex: 1,
        explanationAr: 'فقدان 11–13% من رطوبة البيضة باليوم 18 ينشئ غرفة هوائية بالحجم المناسب ليبدأ الكتكوت التنفس داخلها قبل نقر القشرة.',
        explanationEn: 'A 11–13% weight loss forms an adequately sized air cell for internal pipping and pulmonary respiration.',
      },
    ],
  },

  {
    iconId: 'hydraulic_ram_pump',
    category: 'offgrid',
    emoji: '⚙️',
    levelAr: 'مبتدئ ← صانع مضخات 0 كهرباء',
    levelEn: 'Beginner → Hydraulic Ram Builder',
    durationMinutes: 55,
    learnAnythingSlug: 'fluid-mechanics',
    learnAnythingTitleEn: 'Hydraulic Ram Pump & Water Hammer Engineering',
    titleAr: 'دورة تصميم وبناء مضخة الكبس الهيدروليكية 0 كهرباء (الرام المائي بقطع السباكة)',
    titleEn: 'DIY Hydraulic Ram Pump: Water Hammer Physics & Pressure Chamber Assembly',
    summaryAr: 'تعلم بناء مضخة الرام المائية من أنبوب حديد وصمامي نحاس لتضخ الماء من العين أو الساقية إلى ارتفاعات تصل 100 متر بدون نقطة كهرباء أو وقود طوال 24 ساعة.',
    summaryEn: 'Build a maintenance-simple Hydraulic Ram Pump using galvanized steel pipe & brass check valves to lift creek water 24/7 with zero electricity or diesel.',
    prerequisitesAr: ['توفر مصدر مائي جارٍ (عين أو ساقية) بسقوط رأسي لا يقل عن 1–1.5 متر', 'عدم استخدام أنبوب PVC مرن في خط الدفع الواصل للمضخة'],
    prerequisitesEn: ['Flowing creek or canal with ≥1–1.5m vertical elevation drop', 'Rigid galvanized steel drive pipe (never flexible PVC) on intake side'],
    conceptNodes: [
      { id: 'rm-1', labelAr: 'المطرقة المائية وأنبوب الدفع الحديدي (4–6× H1)', labelEn: 'Rigid Drive Pipe & Water Hammer', tagAr: 'هيدروليك', tagEn: 'Drive Line', learnAnythingTopic: 'physics' },
      { id: 'rm-2', labelAr: 'صمام الكبس المتأرجح (Swing/Waste Valve)', labelEn: 'Brass Impulse Waste Valve', tagAr: 'صمام', tagEn: 'Impulse', learnAnythingTopic: 'mechanics' },
      { id: 'rm-3', labelAr: 'غرفة ضغط الهواء + ثقب السنيفر 1 مم', labelEn: 'Air Vessel & 1mm Snifter Hole', tagAr: 'ضغط', tagEn: 'Air Dome', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'ram-m1',
        titleAr: 'قوانين الطول والقطر: لماذا يفشل الرام إذا صُنع بأنبوب بلاستيكي في الدفع؟',
        titleEn: 'Drive Pipe Sizing (4–6× Drop): Why Steel Beats Plastic on Water Hammer Shock',
        durationMin: 18,
        objectiveAr: 'ضبط زخم العمود المائي لضمان ارتداد ضغط قوي يفتح صمام الخزان العلوي.',
        objectiveEn: 'Design intake inertia and angle so every valve slam converts cleanly into vertical delivery head.',
        keyPointsAr: [
          'أهم قاعدة على الإطلاق: أنبوب الدفع (Drive Pipe) بين البركة والمضخة يجب أن يكون حديداً صلباً (Galvanized Steel) بطول 4.5 إلى 6 أضعاف ارتفاع السقوط H₁؛ البلاستيك المرن يمتص الضربة فيموت الضخ!',
          'تثبيت المضخة بالخرسانة (الباطون) أو بوتد حديدي في الأرض ضروري حتى لا تضيع طاقة الصدمة في اهتزاز الهيكل.',
          'مضخة الرام لا تستهلك أي كهرباء وتستطيع عادة رفع ~10–20% من الماء الداخل إلى ارتفاع 8–15 ضعف ارتفاع السقوط مجاناً!'
        ],
        keyPointsEn: [
          'Golden rule: the drive pipe must be heavy rigid galvanized steel sized 4.5–6× vertical drop H1; plastic tubing flexes and absorbs water-hammer energy.',
          'Bolt the ram body onto a concrete block or timber anchor so 100% of surge momentum enters the pressure dome.',
          'Expect 10–20% continuous water recovery up to 8–15× your drop elevation 24 hours a day with zero power bills.'
        ],
        exerciseAr: 'أدخل في حاسبة مضخة الكبس صبيب 2.5 لتر/ثانية وسقوط 3 م ورفع 25 م لمعرفة عدد اللترات الصاعدة يومياً.',
        exerciseEn: 'Enter 2.5 L/s source flow, 3m drop H1, and 25m lift H2 to compute exact daily liters pumped and drive pipe length.'
      },
      {
        id: 'ram-m2',
        titleAr: 'تجميع صمام الكبس النحاسي وغرفة الضغط الهوائية وثقب السنيفر (Snifter)',
        titleEn: 'Building Brass Impulse Valve, Air Chamber & 1mm Snifter Air Replenisher',
        durationMin: 18,
        objectiveAr: 'ضمان استمرار الضخ شهوراً دون أن يمتلئ خزان الهواء بالماء ويتوقف الارتداد.',
        objectiveEn: 'Assemble off-the-shelf plumbing fittings with auto air replenishment so the ram runs unattended.',
        keyPointsAr: [
          'ضع صمام عدم رجوع نحاسي (Clapet) متأرجح أو بياي خفيف رأسياً بحيث يندفع الماء سريعاً ثم يغلقه بقوة فينعكس الضغط نحو الصمام الثاني المتصل بخزان الضغط.',
          'غرفة الضغط الهوائية (أنبوب عمودي واسع مسدود القمة بحجم ≥10–25 لتر) تمتص الصدمات وتدفع الماء بسلاسة في أنبوب التوصيل الطويل حتى القمة.',
          'بدون ثقب إبرة 1 مم (Snifter Hole) أسفل صمام التوصيل، يذوب الهواء داخل الماء بعد أيام وتتوقف المضخة؛ هذا الثقب يسحب فقاعة هواء صغيرة مع كل ضربة لإبقاء الخزان مشحوناً دائماً!'
        ],
        keyPointsEn: [
          'Mount an upside-down brass swing check valve as the waste valve so accelerating flow slams it shut and spikes pressure past the delivery check valve.',
          'Top the vertical assembly with an airtight pressure dome (2/3 air pocket) that smooths violent pulses into steady pipe flow.',
          'Drill a tiny 1mm snifter pinhole just below the delivery check valve so vacuum rebound sucks in tiny air bubbles every cycle, keeping the pressure chamber alive forever.'
        ],
        exerciseAr: 'اختبر نسبة رفع عالية جداً (مثل 50م من سقوط 2م) لمراقبة تحذير النسبة الهندسية H2/H1.',
        exerciseEn: 'Test a steep lift ratio like 50m from 2m drop to observe mechanical head-ratio advisories.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما وظيفة ثقب الإبرة الصغير (1 مم — Snifter Valve) أسفل صمام التوصيل في مضخة الكبس الهيدروليكية؟',
        questionEn: 'What critical job does the 1 mm snifter pinhole perform below the delivery check valve in a Hydraulic Ram Pump?',
        optionsAr: ['سحب فقاعات هواء صغيرة في كل ضربة لتعويض الهواء في غرفة الضغط ومنع توقف المضخة', 'تفريغ كامل ماء المزرعة على الأرض', 'تسخين أنبوب الماء'],
        optionsEn: ['Draws tiny air bubbles each stroke to keep the air-cushion chamber from flooding solid with water', 'Drains the whole creek', 'Heats water'],
        correctIndex: 0,
        explanationAr: 'الماء المضغوط يمتص الهواء تدريجياً من غرفة الضغط؛ وثقب السنيفر يدخل جرعة هواء دقيقة عند الارتداد فيمنع غرق الخزان وتوقف الضخ.',
        explanationEn: 'Pressurized water gradually dissolves air from the pressure dome; the snifter pinhole continually replaces lost air every beat.',
      },
      {
        questionAr: 'لماذا يجب أن يكون أنبوب الدفع (Drive Pipe) مصنوعاً من الحديد المجلفن الصلب وليس الخرطوم البلاستيكي المرن؟',
        questionEn: 'Why must the intake drive pipe of a Hydraulic Ram Pump be rigid steel rather than soft flexible hose?',
        optionsAr: ['لأن الأنبوب الصلب ينقل موجة صدمة المطرقة المائية بالكامل لصمام الكبس بدل امتصاصها بالتمدد', 'لأن الحديد يرفع حرارة الماء', 'لأن الخرطوم البلاستيكي لا يمرر الماء'],
        optionsEn: ['Rigid steel transmits 100% of water-hammer pressure spike cleanly instead of flexing and wasting energy', 'Steel warms the water', 'Hose blocks water'],
        correctIndex: 0,
        explanationAr: 'تمدد البلاستيك يشتت موجة الضغط (الارتداد الهيدروليكي) فتعجز المضخة عن فتح صمام التوصيل العالي.',
        explanationEn: 'Flexible pipe walls bulge on impact and kill the shock wave before it can force water upward past the check valve.',
      },
    ],
  },

  {
    iconId: 'vortex_cold_room',
    category: 'offgrid',
    emoji: '❄️',
    levelAr: 'مبتدئ ← مهندس تبريد فورتكس',
    levelEn: 'Beginner → Vortex Cold Room Engineer',
    durationMinutes: 60,
    learnAnythingSlug: 'thermodynamics',
    learnAnythingTitleEn: 'Ranque-Hilsch Vortex Tube Cooling & Insulation',
    titleAr: 'دورة صناعة ثلاجة وغرفة تبريد بأنابيب الفورتكس (Ranque-Hilsch Vortex Tube)',
    titleEn: 'Vortex Tube Refrigeration: Air Drying, 10cm PIR Insulation & Heat Recovery',
    summaryAr: 'افهم فيزياء أنبوب الدوامة الذي يقسم الهواء المضغوط إلى تيار متجمد (-20°م) وآخر ساخن (+70°م) بدون فريون، وكيفية بناء غرفة تبريد معزولة + تقييم كفاءة الطاقة بأمانة.',
    summaryEn: 'Understand Ranque-Hilsch physics splitting compressed air into sub-zero blast & +70°C hot stream with zero refrigerant, plus air drying, 10cm PIR box design & honest COP comparison.',
    prerequisitesAr: ['فهم حاجة أنبوب الفورتكس إلى هواء مضغوط جاف (5–8 بار) وتجفيف الرطوبة لمنع تجمد الفوهة', 'استخدام عزل حراري سميك 10 سم PIR / بولي يوريثان لتقليل الفاقد الحراري لأدنى حد'],
    prerequisitesEn: ['Clean dry compressed air supply (5–8 Bar) with coalescing moisture trap', 'High-R-value 10cm polyurethane/PIR insulation to retain cooling inside cabinet'],
    conceptNodes: [
      { id: 'vx-1', labelAr: 'فصل الدوامة البارد 65% والساخن 35%', labelEn: 'Ranque-Hilsch Flow Split (65% Cold)', tagAr: 'فيزياء', tagEn: 'Vortex', learnAnythingTopic: 'physics' },
      { id: 'vx-2', labelAr: 'مجفف الهواء 5µm (منع انسداد الجليد)', labelEn: '5µm Air Dryer (Freeze Prevention)', tagAr: 'هواء جاف', tagEn: 'Filtration', learnAnythingTopic: 'engineering' },
      { id: 'vx-3', labelAr: 'عزل PIR 10 سم واسترداد الطرف الساخن للتجفيف', labelEn: '10cm PIR Box + Hot-End Dryer Recovery', tagAr: 'كفاءة', tagEn: 'Dual Heat', learnAnythingTopic: 'energy' },
    ],
    modules: [
      {
        id: 'vortex-m1',
        titleAr: 'تصميم أنبوب الدوامة: مولد الدوامة، نسبة الفصل 65% ومشكلة الرطوبة المتجمدة',
        titleEn: 'Vortex Internals: Swirl Generator, 65% Cold Valve & Eliminating Nozzle Freeze-Ups',
        durationMin: 20,
        objectiveAr: 'منع تجمد الرطوبة داخل قلب الفورتكس والحصول على أقصى هبوط حراري مستقر.',
        objectiveEn: 'Ensure sub-zero vortex operation stays ice-free and achieves peak ΔT drop.',
        keyPointsAr: [
          'يدخل الهواء المضغوط (5–7 بار) عبر فوهة مماسية (Swirl Generator) ليدور بسرعة تفوق 500,000 دورة/دقيقة؛ الطبقة الخارجية تسخن وتخرج من صمام المخروط، واللب الداخلي يتمدد فيبرد فوراً حتى -20°م أو أقل!',
          'لأعلى قدرة تبريد (واط) داخل غرفة المزرعة: اضبط صمام المخروط الساخن ليخرج ~65–70% من الهواء نحو الجهة الباردة (وليس 20% التي تعطي حرارة أبرد جداً لكن كمية هواء قليلة جداً!).',
          'الخطر رقم 1 في الورش الفلاحية: الهواء القادم من الكمبريسور مشبع ببخار الماء فيتجمد مباشرة عند الفوهة ويسد الأنبوب! الحل الإلزامي هو فلتر مجفف 5 ميكرون فاصل للماء والزيت.'
        ],
        keyPointsEn: [
          'Compressed air (5–7 Bar) spins tangentially past a vortex generator: outer swirling gas warms to +70°C while core inner flow expands down to -20°C or lower.',
          'For highest total refrigeration watts inside a cold room, adjust the hot cone valve to ~65% cold mass fraction rather than 20% ultra-cold low-flow mode.',
          'Mandatory rule: install a 5-micron coalescing water/oil separator immediately before the vortex inlet—damp compressor air will freeze solid inside the nozzle!'
        ],
        exerciseAr: 'أدخل حجم غرفة 4 م³ وأنبوبين عند ضغط 6 بار في حاسبة الفورتكس لقراءة كمية الهواء (لتر/دقيقة) وحرارة النفث البارد.',
        exerciseEn: 'Enter 4 m³ chamber, 2 active tubes, and 6 Bar pressure in the Vortex Cold Room calculator to review airflow & BTU/h output.'
      },
      {
        id: 'vortex-m2',
        titleAr: 'بناء الغرفة المعزولة (10 سم PIR) + أمانة مقارنة الطاقة واسترداد الطرف الساخن',
        titleEn: '10cm PIR Cold Box + Honest Energy Trade-off & Hot-Side Crop Drying Loop',
        durationMin: 20,
        objectiveAr: 'اتخاذ القرار الهندسي الصائب متى تستخدم الفورتكس وكيف تضاعف عائده.',
        objectiveEn: 'Make smart economic choices comparing Vortex compressed-air cooling vs classic chillers.',
        keyPointsAr: [
          'تثبّت جسم الفورتكس خارج جدار الغرفة وتُوجّه فوهة البرد للداخل مع مانع تسرب مطاطي، وتُخرج أنبوب الهواء الساخن بعيداً تماماً عن الجدران.',
          'العزل الكثيف (ألواح بولي يوريثان PIR سماكة 10 سم بدون فواصل + باب مطاطي محكم) يقلل زمن احتياج تشغيل ضاغط الهواء للنصف.',
          'التقييم العلمي الأمين: كفاءة الفورتكس (COP ~0.15) أقل من ثلاجة الفريون العادية للعمل 24س كهربائياً؛ لكنه خارق في: 1) التبريد الموضعي اللحظي 2) استخدام خزانات هواء مشحونة بالرياح/الماء 3) توجيه الهواء الساخن +70°م مباشرة لتجفيف الأعشاب والذرة بينما البارد يبرد الغرفة!'
        ],
        keyPointsEn: [
          'Mount the stainless vortex tube body through the outer panel sealing the cold outlet inside and insulating the +70°C hot exhaust outside.',
          'Build chamber walls with airtight 10cm PIR polyurethane panels & magnetic door gaskets to slash compressor run duty cycle.',
          'Engineering honesty: Vortex COP (~0.15) uses more kWh than vapor compression if run 24/7 on a grid compressor—use it for instant shock chilling, wind/water compressed air banks, or dual cold-room + hot-air drying!'
        ],
        exerciseAr: 'غيّر الضغط من 4 إلى 8 بار في الحاسبة لملاحظة قفزة ΔT وتزايد استهلاك الهواء (لتر/دقيقة).',
        exerciseEn: 'Test 4 Bar vs 8 Bar in Vortex Cold Room to inspect temperature drop ΔT against compressed-air L/min demand.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما القطعة الإلزامية التي يجب تركيبها قبل دخول الهواء المضغوط إلى أنبوب الفورتكس لمنع انسداده المفاجئ؟',
        questionEn: 'Which component MUST be installed directly upstream of a Vortex Tube inlet to prevent sudden freeze blockage?',
        optionsAr: ['فلتر مجفف فاصل للماء والزيت (5 ميكرون) لمنع تجمد بخار الماء داخل الفوهة', 'وضع ماء ساخن داخل أنبوب الهواء', 'دهن الفوهة بالشحم الثقيل'],
        optionsEn: ['A 5-micron coalescing water/oil separator & air dryer so moisture does not ice-plug the nozzle', 'Pouring hot water into air hose', 'Heavy axle grease'],
        correctIndex: 0,
        explanationAr: 'الهبوط المفاجئ تحت الصفر يجمد قطرات الماء والضباب داخل مولد الدوامة فوراً، لذا يشترط هواء مضغوط جاف ونظيف.',
        explanationEn: 'Instant sub-zero expansion freezes humid compressor droplets right inside tiny vortex swirl slots unless filtered dry first.',
      },
      {
        questionAr: 'كيف تجعل أنبوب الفورتكس في المزرعة أكثر كفاءة واقتصادية رغم استهلاكه العالي للهواء المضغوط؟',
        questionEn: 'How can a farm maximize value from a Vortex Tube despite its high compressed-air demand?',
        optionsAr: ['عزل الغرفة بـ 10 سم PIR وتوجيه تيار الطرف الساخن (+70°م) لتجفيف الأعشاب/البذور بينما البارد يبرد الثلاجة', 'ترك باب الغرفة مفتوحاً طوال النهار', 'ضغط 1 بار فقط'],
        optionsEn: ['Use 10cm PIR insulation & pipe the +70°C hot exhaust into a crop dryer while cold blast cools the chamber', 'Leave door propped open', 'Run at only 1 Bar'],
        correctIndex: 0,
        explanationAr: 'الاستفادة المزدوجة من الطرف الساخن (تجفيف مجاني) مع العزل الجيد والتشغيل للتبريد السريع تحسن العائد الاقتصادي بشكل ملموس.',
        explanationEn: 'Combining airtight 10cm PIR insulation with simultaneous heat recovery (+70°C dryer exhaust) extracts value from both vortex outlets.',
      },
    ],
  },

  {
    iconId: 'evaporative_cooler',
    category: 'offgrid',
    emoji: '🏺',
    levelAr: 'مبتدئ ← مصمم برادات تبخيرية',
    levelEn: 'Beginner → Zero-Power Evaporative Cooler Maker',
    durationMinutes: 45,
    learnAnythingSlug: 'thermodynamics',
    learnAnythingTitleEn: 'Passive Evaporative Cooling (Zeer Pot & Charcoal Walls)',
    titleAr: 'دورة صناعة البراد الصحراوي الفلاحي بدون كهرباء (جرار الفخار وغرف الفحم)',
    titleEn: 'Zero-Electricity Evaporative Cold Storage: Clay Zeer Pots & Charcoal Sheds',
    summaryAr: 'احفظ الحليب والأجبان والخضر 3–5 مرات أطول بدون ثلاجة ولا كهرباء عبر فيزياء التبخر الكامن، واضبط التهوية والظل والرمل/الفحم حسب مناخ منطقتك.',
    summaryEn: 'Keep milk, eggs & produce crisp 3–5× longer with zero electricity using double clay Zeer pots or wet charcoal walls, tuned cleanly for your humidity zone.',
    prerequisitesAr: ['التأكد من أن الفخار المستخدم غير مطلي بطلاء زجاجي حتى يعبر الماء بمسامه', 'تحديد مكان ظل كامل يتعرض لنسيم هواء مستمر'],
    prerequisitesEn: ['Use unglazed porous terracotta or coarse lump charcoal mesh', 'Locate chamber under full ventilated roof shade'],
    conceptNodes: [
      { id: 'ev-1', labelAr: 'حرارة التبخر الكامنة والرمل المبلل', labelEn: 'Latent Heat of Evaporation (Zeer)', tagAr: 'فيزياء', tagEn: 'Evaporation', learnAnythingTopic: 'physics' },
      { id: 'ev-2', labelAr: 'أثر الرطوبة النسبية RH% على الهبوط الحراري', labelEn: 'Ambient RH% vs Cooling Drop ΔT', tagAr: 'مناخ', tagEn: 'Wet-Bulb', learnAnythingTopic: 'weather' },
      { id: 'ev-3', labelAr: 'غرفة الجدران الفحمية (Charcoal Shed)', labelEn: 'Gravity-Drip Charcoal Cold Room', tagAr: 'حفظ', tagEn: 'Cold Shed', learnAnythingTopic: 'agriculture' },
    ],
    modules: [
      {
        id: 'evap-m1',
        titleAr: 'صناعة براد Zeer الفخاري وحساب الهبوط الحراري حسب جفاف الجو (RH%)',
        titleEn: 'Building Double Clay Zeer Coolers & Wet-Bulb Temperature Drop Calibration',
        durationMin: 16,
        objectiveAr: 'تطبيق التصميم الصحيح لجرار الرمل المبلل وحساب درجة الحرارة المحققة بالداخل.',
        objectiveEn: 'Build leak-free porous coolers and predict exact internal cooling margins cleanly.',
        keyPointsAr: [
          'ضع إناءً فخارياً صغيراً داخل إناء أكبر منه بـ 10 سم في القطر، واملأ الفراغ بينهما برمل نهري نظيف مُشبع بالماء البارد، وغطِّ الفوهة بقطعة خيش/قماش مبلل.',
          'بخر الماء من السطح الخارجي يسحب الحرارة من الوعاء الداخلي فيخفضها 10–17°م في الأجواء الجافة (رطوبة <35%).',
          'في المناطق الساحلية الرطبة (>75% رطوبة) يضعف التبخر؛ لذا يظل البراد فعالاً خصوصاً في الصحراء والهضاب الداخلية والجبال الجافة!'
        ],
        keyPointsEn: [
          'Nest a smaller unglazed clay pot inside a 10cm-wider outer pot, pack coarse sand in the gap, wet the sand twice daily & top with damp burlap.',
          'Evaporation through outer clay pores strips latent heat steadily, dropping inside temps 10–17°C in dry <35% RH climates.',
          'Understand physics: evaporative coolers excel in arid/semi-arid farms; coastal >75% RH air suppresses evaporation drop.'
        ],
        exerciseAr: 'أدخل في الحاسبة رطوبة جو 25% مقابل 75% لترى الفرق الدرامي في درجة الحرارة الداخلية للبراد.',
        exerciseEn: 'Compare 25% RH vs 75% RH inside Evaporative Cooler to see wet-bulb cooling limits immediately.'
      },
      {
        id: 'evap-m2',
        titleAr: 'بناء غرفة خضر واسعة بجدران الفحم النباتي المبلل بالتنقيط الجاذبي',
        titleEn: 'Walk-In Produce Shed Using Wet Charcoal Wire-Mesh Walls',
        durationMin: 16,
        objectiveAr: 'الانتقال من جرار الفخار الصغيرة إلى مخزن حقيقي يسع عشرات الصناديق دون كهرباء.',
        objectiveEn: 'Scale zero-power cooling up to multi-crate walk-in farm cold storage.',
        keyPointsAr: [
          'اصنع هيكلاً مزدوج الشبك المعدني بسمك 10–15 سم حول جدران الغرفة، واملأه بقطع الفحم النباتي الخشن (Charcoal) الذي يحتفظ بالماء ولا يتعفن.',
          'ثبّت برميل ماء فوق السقف ينقط ببطء عبر خراطيم مثقبة أعلى جدران الفحم، واجمع الفائض في قناة سفلية لإعادة استعماله.',
          'الظل التام فوق السقف + مرور الرياح الطبيعية عبر جدران الفحم يحول الغرفة إلى مخزن رطب بارد يحافظ على الطماطم والخضر طازجة 2–3 أسابيع!'
        ],
        keyPointsEn: [
          'Build double 12cm galvanized mesh wall frames packed with coarse lump charcoal—rot-resistant and massive evaporative surface area.',
          'Feed perforated drip pipes along top wall ridges from a gravity header tank and collect drip runoff for clean reuse.',
          'Full overhead roof shade + natural cross-breeze drops shed temperature safely and cuts post-harvest produce shrink dramatically.'
        ],
        exerciseAr: 'احسب ماء الترطيب اليومي المطلوب لغرفة فحم بسعة 2 م³ أو 6 م³ عند حرارة الصيف 38°م.',
        exerciseEn: 'Size daily wetting water for a 2 m³ or 6 m³ charcoal cooler shed under 38°C summer air.'
      },
    ],
    quiz: [
      {
        questionAr: 'في أي نوع من المناخات يعطي البراد الصحراوي التبخيري (0 كهرباء) أكبر انخفاض في درجة الحرارة (-15°م)؟',
        questionEn: 'In which climate condition does a zero-power evaporative cooler deliver its sharpest temperature drop?',
        optionsAr: ['المناخ الحار الجاف منخفض الرطوبة (<35% RH) مع ظل وتهوية', 'غرفة مغلقة رطبة للغاية (>85% RH)', 'تحت الثلج'],
        optionsEn: ['Hot, dry low-humidity air (<35% RH) under ventilated shade', 'Sealed damp room (>85% RH)', 'Inside snow'],
        correctIndex: 0,
        explanationAr: 'الهواء الجاف يتعطش لامتصاص بخار الماء بسرعة فيسحب كمية كبيرة من الحرارة الكامنة ويبرد البراد بقوة.',
        explanationEn: 'Dry air accelerates water evaporation rate, pulling maximum latent heat cleanly out of the inner storage basket.',
      },
      {
        questionAr: 'لماذا يُحظر طلاء أوعية الفخار (Zeer Pot) بالورنيش أو الزجاج اللامع؟',
        questionEn: 'Why must terracotta pots used in a Zeer evaporative cooler remain unglazed and unpainted?',
        optionsAr: ['لأن الطلاء يسد المسام الدقيقة ويمنع خروج وتبخر الماء الذي يسبب التبريد', 'لأن الطلاء يذوب بالماء', 'لأن الطلاء يجذب الذباب فقط'],
        optionsEn: ['Glaze/paint seals microscopic clay pores, stopping surface evaporation that drives the cooling effect', 'Paint melts', 'Attracts flies'],
        correctIndex: 0,
        explanationAr: 'المسام الدقيقة في الفخار غير المطلي هي التي تسمح للماء بالتعرق والتبخر على السطح الخارجي لتبريد المحتوى.',
        explanationEn: 'Open porous clay lets moisture wick outward to evaporate; sealing it turns the pot into a normal warm jar.',
      },
    ],
  },

  {
    iconId: 'solar_chimney_dryer',
    category: 'offgrid',
    emoji: '☀️',
    levelAr: 'مبتدئ ← مهندس تجفيف شمسي',
    levelEn: 'Beginner → Passive Solar Dryer Builder',
    durationMinutes: 45,
    learnAnythingSlug: 'solar-drying',
    learnAnythingTitleEn: 'Thermosyphon & Solar Chimney Dryer Engineering',
    titleAr: 'دورة تصميم المجفف الشمسي الطبيعي بتيار المدخنة (0 مراوح و0 كهرباء)',
    titleEn: 'Passive Solar Chimney Dryers: Black Collector Sizing & Convective Draft',
    summaryAr: 'صمّم مجففاً شمسياً احترافياً يعمل بالحمل الحراري الصاعد (0 واط كهرباء) لحفظ النعناع، الورد، التين، الطماطم والحبوب بدون غبار أو ذباب أو تلف ضوئي.',
    summaryEn: 'Build 0-fan passive solar dryers driven purely by black collector heating and vertical chimney draft for vibrant green herbs, tomatoes, figs & dry seeds.',
    prerequisitesAr: ['تمييز الفرق بين المجفف المباشر (للطماطم/التين) وغير المباشر (للأعشاب والنعناع)', 'توفير لوح امتصاص أسود مطفي وزجاج أو بولي كربونات شفاف'],
    prerequisitesEn: ['Direct vs indirect UV-shielded herb drying chambers', 'Matte-black absorber sheet + clear polycarbonate/glass glazing'],
    conceptNodes: [
      { id: 'sc-1', labelAr: 'المجمع الشمسي الأسود وزاوية خط العرض', labelEn: 'Matte-Black Absorber Collector', tagAr: 'تسخين', tagEn: 'Collector', learnAnythingTopic: 'solar' },
      { id: 'sc-2', labelAr: 'تيار المدخنة الحرارية (0 مراوح)', labelEn: 'Buoyancy Thermal Chimney Stack', tagAr: 'تهوية', tagEn: 'Chimney', learnAnythingTopic: 'physics' },
      { id: 'sc-3', labelAr: 'شبك ستانلس وحماية المساء من الندى', labelEn: 'Mesh Trays & Night Dew Damper', tagAr: 'تخزين', tagEn: 'Hygiene', learnAnythingTopic: 'food-science' },
    ],
    modules: [
      {
        id: 'dry-m1',
        titleAr: 'معادلة المجمّع الشمسي وطول المدخنة: كيف يصعد الهواء بدون مروحة كهربائية؟',
        titleEn: 'Collector Area & Vertical Stack Physics: Driving Airflow with Zero Fans',
        durationMin: 16,
        objectiveAr: 'توليد سحب هوائي دافئ مستمر عبر صواني المنتج لمنع العفن وتسرع التجفيف.',
        objectiveEn: 'Size intake vents, black absorber plate & black exhaust chimney for strong natural flow.',
        keyPointsAr: [
          'الهواء الساخن أخف وزناً من البارد: عند تسخينه في الصندوق الأسود المائل يرتفع طبيعياً ويمر عبر الصواني، وتزيد المدخنة السوداء العلوية (1.5–2.5م) فرق الضغط لتضاعف سرعة السحب!',
          'قاعدة التصميم القياسية: كل 1 كجم ماء مطلوب تبخيره يحتاج ~0.24 م² من مساحة المجمّع الشمسي الأسود باليوم المشمس.',
          'للمنتجات العطرية (نعناع، زعتر، ورد، إكليل): اجعل غرفة الصواني مظللة ومعزولة عن أشعة الشمس المباشرة حتى يدخلها الهواء الدافئ النظيف (≤42°م) فتبقى خضراء عطرة!'
        ],
        keyPointsEn: [
          'Warm air rises naturally through insulated collector slope; adding a matte-black 1.5–2.5 m tall exhaust chimney amplifies pressure draft with zero fans.',
          'Rule of thumb: budget ~0.24 m² of black absorber surface per kg of moisture you plan to evaporate in sunny weather.',
          'For green culinary herbs and flowers, keep drying trays inside an opaque shaded cabinet fed by warm collector air (≤42°C) to preserve color & volatile oils.'
        ],
        exerciseAr: 'أدخل دفعة 100 كجم برطوبة 75% في حاسبة المجفف الشمسي لحساب مساحة اللوح الأسود وارتفاع المدخنة وكمية الماء المتبخر.',
        exerciseEn: 'Enter 100 kg batch @ 75% initial moisture inside Passive Solar Dryer to read m² collector area & chimney height.'
      },
      {
        id: 'dry-m2',
        titleAr: 'بناء الصواني وتفادي تكثف الندى ليلاً وحماية الحبوب من الأفلاتوكسين (<12%)',
        titleEn: 'Stainless Tray Loading, Night Damper Sealing & Safe <12% Seed Storage',
        durationMin: 15,
        objectiveAr: 'الانتقال بالمنتج من الجفاف الأولي إلى التعبئة المحكمة بدون عودة الرطوبة.',
        objectiveEn: 'Prevent night moisture backflow and dry cereal/oilseed harvests safely below 12%.',
        keyPointsAr: [
          'لا تفرش المنتج بسمك زائد (>2 سم) ولا تسد أكثر من 70% من مساحة الصينية حتى يمر الهواء الساخن بحرية بين القطع.',
          'أهم خطوة ينساها المبتدئ: قبل غروب الشمس أركب بوابة خشبية أو معدنية لإغلاق فتحة الدخول السفلية لكي لا يمتص المنتج المبرد ندى الليل ويعود رطباً في الصباح!',
          'افحص هشاشة الأوراق أو مقياس الرطوبة (<12% للحبوب والبذور) ثم خزّن فوراً في أكياس محكمة.'
        ],
        keyPointsEn: [
          'Spread thin layers (<1.5–2 cm) leaving air channels open around tray rims so draft never stalls.',
          'Shut lower intake flap just before sunset—cooling trays otherwise absorb humid night air overnight!',
          'Test dry brittleness or <12% seed moisture strictly prior to hermetic bagging.'
        ],
        exerciseAr: 'بدّل الخيار إلى صومعة تجفيف البذور (Thermosyphon Grain) لتحضير بذور المعصرة دون عفن.',
        exerciseEn: 'Switch to Thermosyphon Grain & Seed mode to prepare dry <12% seeds before cold oil pressing.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما وظيفة طلاء المدخنة العلوية باللون الأسود المطفي وجعلها بارتفاع 1.5–2.5 متر في المجفف بدون مراوح؟',
        questionEn: 'Why paint the top vertical exhaust chimney matte-black and extend it 1.5–2.5 m high in a fan-free solar dryer?',
        optionsAr: ['لإعادة تسخين الهواء الخارج وزيادة فرق الكثافة الحرارية فيتضاعف تيار السحب الصاعد طبيعياً', 'لمنع دخول الشمس من السقف فقط', 'لصنع دخان من الحطب'],
        optionsEn: ['Sun heats the black stack wall, increasing thermal buoyancy draft naturally without any electric fans', 'Just blocks rain', 'Burns wood smoke'],
        correctIndex: 0,
        explanationAr: 'المدخنة السوداء المشمسة تعمل كـ "محرك حراري صامت" يشفط الهواء الرطب من داخل الصواني بسرعة عالية دون استهلاك كهرباء.',
        explanationEn: 'A sun-warmed matte-black chimney intensifies natural updraft suction cleanly across drying trays at zero electrical watts.',
      },
      {
        questionAr: 'لماذا تُصمم غرفة صواني التجفيف مظللة (تجفيف غير مباشر) عند تجفيف النعناع والورد والنباتات الطبية؟',
        questionEn: 'Why use an indirect shaded drying cabinet for mint, rose petals, and medicinal herbs?',
        optionsAr: ['لأن أشعة الشمس المباشرة فوق البنفسجية تدمر اللون الأخضر والزيوت العطرية الحساسة', 'لأن النباتات لا تجف تحت الضوء أبداً', 'لتجميد النعناع'],
        optionsEn: ['Direct UV sunlight bleaches chlorophyll greenness and degrades delicate volatile essential oils', 'Plants never dry in sun', 'To freeze mint'],
        correctIndex: 0,
        explanationAr: 'الهواء الدافئ غير المباشر يحافظ على اللون الأخضر اللامع والأحماض العطرية التي تضاعف سعر البيع التصديري.',
        explanationEn: 'Indirect warm airflow protects vibrant color, aroma, and medicinal compounds from UV scorching.',
      },
    ],
  },

  {
    iconId: 'olla_coil_irrigation',
    category: 'offgrid',
    emoji: '🌀',
    levelAr: 'مبتدئ ← خبير ري ومضخات نهرية',
    levelEn: 'Beginner → Olla & Spiral Wheel Builder',
    durationMinutes: 50,
    learnAnythingSlug: 'irrigation',
    learnAnythingTitleEn: 'Buried Clay Olla Irrigation, Spiral Coil & Rope Pumps',
    titleAr: 'دورة الري بالقدور الفخارية المدفونة والناعورة الحلزونية ومضخة الحبل (0 كهرباء)',
    titleEn: 'Buried Olla Irrigation (-65% Water), River Spiral Wheel & PVC Rope Pump',
    summaryAr: 'بناء أنظمة سقي ورفع ماء بديلة بـ 0 كهرباء: جرار Olla الفخارية الموفرة لـ 65% من الماء، عجلة الناعورة الحلزونية بالواد، ومضخة الحبل والغسالات للأبار السطحية.',
    summaryEn: 'Save 65% orchard irrigation water using porous buried clay Ollas, build stream-powered spiral hose pumps & repairable PVC rope-washer well pumps at zero electricity.',
    prerequisitesAr: ['للقدور: استخدام جرار طينية غير مطلية تسرّب الماء ببطء', 'للناعورة: ساقية/نهر جارٍ بتيار ≥0.7 م/ث'],
    prerequisitesEn: ['Porous unglazed terracotta clay jars for Ollas', 'Flowing stream ≥0.7 m/s for spiral river wheel pumps'],
    conceptNodes: [
      { id: 'ol-1', labelAr: 'جرار Olla المدفونة (-65% هدر الماء)', labelEn: 'Subsurface Clay Olla Root Seepage', tagAr: 'ري موفر', tagEn: 'Olla', learnAnythingTopic: 'agronomy' },
      { id: 'ol-2', labelAr: 'الناعورة الحلزونية بتيار النهر (Spiral Coil)', labelEn: 'Stream Spiral Hose Wheel Pump', tagAr: 'ضخ نهري', tagEn: 'Spiral Wheel', learnAnythingTopic: 'mechanics' },
      { id: 'ol-3', labelAr: 'مضخة الحبل والغسالات المطاطية PVC', labelEn: 'DIY PVC Rope-Washer Well Pump', tagAr: 'آبار', tagEn: 'Rope Pump', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'olla-m1',
        titleAr: 'الري المدفون بالقدور الفخارية Olla: كيف توفر 65% من الماء وتقضي على الحشائش؟',
        titleEn: 'Porous Buried Clay Olla Science: 65% Water Savings & Zero Weed Growth',
        durationMin: 17,
        objectiveAr: 'تطبيق تقنية الري الأقدم والأكثر كفاءة للبساتين والشجيرات بدون مضخات أو أنابيب منقطات تنسد.',
        objectiveEn: 'Cut desert/arid orchard watering frequency to once weekly with zero mechanical clogging.',
        keyPointsAr: [
          'ادفن جرة فخارية مسامية (سعة 8–15 لتر للأشجار المثمرة) على عمق يبرز عنقها فوق التربة، واملأها بالماء وغطِّها بغطاء فخاري أو حجر.',
          'تلتف الجذور الدقيقة للشجرة حول الجدار الرطب للجرة؛ وعندما تروي الشجرة حاجتها يتوقف خروج الماء تلقائياً (توازن أسموزي ذاتي 100%)!',
          'تبقى التربة السطحية جافة فلا يتبخر الماء بالشمس ولا تنبت الأعشاب الضارة بين الأشجار، والنتيجة توفير 60–70% من مياه السقي!'
        ],
        keyPointsEn: [
          'Bury unglazed porous terracotta jars (8–15 L for fruit trees) up to the neck beside roots and keep a fitted lid on top.',
          'Micro-pores seep moisture strictly under root soil suction—when soil reaches field capacity, seepage stops naturally on its own!',
          'Dry topsoil completely cuts evaporation waste and starves surface weeds, slashing total orchard water needs by 60–70%.'
        ],
        exerciseAr: 'أدخل 100 شجرة مثمرة في الحاسبة وقارن استهلاك الماء الأسبوعي بالقدور الفخارية مع الري السطحي.',
        exerciseEn: 'Enter 100 orchard trees inside Olla & Spiral Wheel Irrigation to compare weekly water savings.'
      },
      {
        id: 'olla-m2',
        titleAr: 'صناعة الناعورة الحلزونية (تيار الواد) ومضخة الحبل PVC للآبار ≤15م',
        titleEn: 'Fabricating Stream Spiral Coil Wheel & Repairable PVC Rope-Washer Pumps',
        durationMin: 17,
        objectiveAr: 'رفع ماء الأنهار والآبار السطحية بوسائل رخيصة يُصلحها أي فلاح بنفسه في 10 دقائق.',
        objectiveEn: 'Lift river water and shallow well water mechanically using hoses, rope & scrap tire rubber.',
        keyPointsAr: [
          'الناعورة الحلزونية (Wirtz Pump): ثبّت عدة لفات حلزونية من خرطوم البولي إيثيلين (32–50 مم) حول محيط عجلة تطفو نصفها أو يديرها تيار الواد؛ في كل دورة يدخل نصفها ماء ونصفها هواء فتتكون أعمدة ضغط تدفع الماء 5–12 متراً للضفة!',
          'مضخة الحبل (Rope Pump) للآبار حتى عمق 15م: حبل نايلون متواصل تمر عليه أقراص مطاطية دائرية (مقطوعة من إطارات سيارات مستعملة) تصعد داخل أنبوب PVC نحو السطح باليد أو البدال أو المروحة الهوائية.',
          'تتميز هاتان المضختان بعدم احتياجهما لأي كهرباء أو أختام ميكانيكية معقدة — قطع الغيار متوفرة دائماً في المزرعة!'
        ],
        keyPointsEn: [
          'Wirtz Spiral Pump: coil polyethylene hose tightly around a stream-driven paddle wheel; each dip scoops alternating water & air slugs that build head pressure to push water 5–12m uphill!',
          'Rope-and-Washer Pump (wells ≤15m): continuous nylon loop fitted with rubber discs cut from scrap tires pulling smooth columns of water up a rigid PVC riser pipe via hand crank or wind.',
          'Zero seals, zero electronic burnout—farmers repair worn rubber discs or hose clamps on-site in minutes.'
        ],
        exerciseAr: 'اختر "مضخة الناعورة الحلزونية" أو "مضخة الحبل PVC" واحسب عدد اللترات اليومية عند عمق/ارتفاع 8 أمتار.',
        exerciseEn: 'Test Spiral Wheel or PVC Rope Pump @ 8m lift depth inside the calculator.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما السر العلمي الذي يجعل الري بالقدور الفخارية المدفونة (Olla) يوفر نحو 65% من الماء مقارنة بالري السطحي؟',
        questionEn: 'Why does subsurface buried clay Olla irrigation save around 65% water compared to surface watering?',
        optionsAr: ['لأن الماء يتسرب ببطء مباشرة في عمق الجذور دون أي تبخر من سطح التربة ومع توقف الترشح تلقائياً عند تشبع التربة', 'لأن الفخار يولّد ماءً جديداً من الهواء', 'لأن الأشجار تتوقف عن الشرب'],
        optionsEn: ['Water seeps slowly straight into the root zone without topsoil evaporation and stops seeping automatically once soil saturates', 'Clay generates water', 'Trees stop drinking'],
        correctIndex: 0,
        explanationAr: 'السحب الجذري يضبط خروج الماء بدقة في منطقة الجذور فقط دون فقدان بالبخر أو الجريان السطحي أو استهلاك الأعشاب.',
        explanationEn: 'Soil-root moisture tension acts as an automatic zero-power valve—zero evaporation, zero runoff, zero wasted weed growth.',
      },
      {
        questionAr: 'في مضخة الناعورة الحلزونية (Spiral Coil Pump) العاملة بتيار النهر، ماذا يجب أن يدخل في كل دورة لفوهة الخرطوم لتعمل وتضغط الماء للأعلى؟',
        questionEn: 'Inside a river-powered Spiral Coil Wheel Pump, what must scoop into the hose inlet on each revolution to build pumping pressure?',
        optionsAr: ['نصف دورة ماء ونصف دورة هواء بالتناوب (~50% ماء + 50% هواء) لتكوين أعمدة ضغط متعاقبة', 'غمر العجلة كاملة 100% تحت الماء دون أخذ أي هواء', 'تجميد الخرطوم'],
        optionsEn: ['Alternating slugs of ~50% water and ~50% air each turn to stack hydrostatic pressure columns', 'Submerging 100% completely without air', 'Freezing the hose'],
        correctIndex: 0,
        explanationAr: 'جيوب الهواء المضغوط بين أعمدة الماء المتتالية داخل اللفات الحلزونية هي التي تتراكم لتدفع الماء عدة أمتار خارج المحور!',
        explanationEn: 'Compressed air pockets trapped between alternating water coils sum together inside the spiral to push water uphill through the rotary hub.',
      },
    ],
  },
  {
    iconId: 'vortex_hybrid_plant',
    category: 'offgrid',
    emoji: '🛸',
    levelAr: 'حصري وسري 🔒 — خبير هندسي',
    levelEn: 'Exclusive Secret 🔒 — Flagship Engineering',
    durationMinutes: 35,
    learnAnythingSlug: 'thermodynamics',
    learnAnythingTitleEn: 'Hybrid Vortex Cold Storage & Exhaust Recovery',
    titleAr: 'منظومة الفورتكس الهجينة المستقلة: السر الهندسي لبنك الثلج PCM وتجفيف +75°م 🔒',
    titleEn: 'Exclusive Flagship Blueprint: Hybrid Vortex + Eutectic PCM Bank + +75°C Dryer 🔒',
    summaryAr: 'المخطط الحصري للمشتركين لكسر استهلاك الكمبريسور بنسبة 80% والجمع بين التبريد الدائم وتجفيف المحاصيل المجاني عبر بنك PCM وعزل PIR.',
    summaryEn: 'Proprietary multi-stage architecture cutting air duty cycle 80% via eutectic brine PCM thermal storage & dual-end counter-flow heat recovery.',
    prerequisitesAr: ['أنابيب الفورتكس الأساسية', 'عزل PIR 10–12 سم', 'تحضير ألواح المحلول الملحي 23% NaCl PCM'],
    prerequisitesEn: ['Basic Ranque-Hilsch Vortex Tubes', '10–12 cm PIR insulation', 'Sealed 23% NaCl eutectic brine PCM plates'],
    conceptNodes: [
      { id: 'vhp-1', labelAr: 'شحن الخزان ميكانيكياً (0 كهرباء)', labelEn: 'Wind/Hydro Mechanical Air Tank', tagAr: 'طاقة هوائية', tagEn: 'Air Tank', learnAnythingTopic: 'mechanics' },
      { id: 'vhp-2', labelAr: 'تجفيف الهواء 5µm (-20°م ندى)', labelEn: '5µm -20°C Dew Point Silica Dryer', tagAr: 'منع التجمد', tagEn: 'Dew Point', learnAnythingTopic: 'thermodynamics' },
      { id: 'vhp-3', labelAr: 'بنك الثلج الملحي 23% NaCl PCM', labelEn: '23% NaCl Eutectic PCM Cold Bank', tagAr: 'تخزين 24س', tagEn: 'PCM Bank', learnAnythingTopic: 'refrigeration' },
      { id: 'vhp-4', labelAr: 'استرجاع الطرف الحار +75°م للتجفيف', labelEn: '+75°C Counter-Flow Crop Dryer', tagAr: 'تجفيف مجاني', tagEn: 'Heat Recovery', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'vhp-m1',
        titleAr: 'السر الأول: التغلب على تجمّد الفوهة (-20°م نقطة ندى) وتخزين البرودة في ألواح PCM 24 ساعة',
        titleEn: 'Secret #1: Eliminating Nozzle Icing (-20°C Dew Point) & 24h Eutectic Brine PCM Storage',
        durationMin: 18,
        objectiveAr: 'تشغيل الفورتكس بنبضات قصيرة مركزة بدلاً من الهدر الكهربائي المستمر طوال اليوم.',
        objectiveEn: 'Store supersonic Vortex cooling into sealed 23% NaCl brine eutectic plates so the cold chamber stays frozen 24h/day.',
        keyPointsAr: [
          'سر الحماية الأول (منع الجليد): الهواء المضغوط الرطب يتجمد داخل فوهة الفورتكس عند وصوله لما دون الصفر! الحل الإلزامي هو فلتر فصل زيت/ماء + عمود حبيبات السيليكا جل بقدرة ترشيح 5 ميكرون لخفض نقطة الندى إلى -20°م قبل الدخول.',
          'سر الكفاءة الثاني (بنك الثلج الملحي PCM): بدلاً من تبريد هواء فارغ يتبدد عند فتح الباب، يمر نفث الفورتكس مباشرة عبر ألواح مسطحة مملوءة بمحلول ملحي مشبع 23% NaCl (يتجمد عند -21°م ويمتص حرارة ذوبان كامنة هائلة).',
          'النتيجة السحرية: يكفي تشغيل نبضات الفورتكس 4–5 ساعات يومياً من خزان ضغط مشحون بمضخة رياح أو تربين مائي لتبقى الغرفة المعزولة بـ 12 سم PIR باردة طوال 24 ساعة!'
        ],
        keyPointsEn: [
          'Trade Secret #1 (Zero Nozzle Frost): Moist compressed air freezes inside the vortex nozzle! A 5µm coalescing trap + silica desiccant column drops dew point to -20°C before the tube.',
          'Trade Secret #2 (Eutectic PCM Cold Bank): Direct the sub-zero jet across slim sealed plates filled with 23% NaCl eutectic brine (freezing at -21°C with massive latent heat storage).',
          'Result: Just 4–5 hours of pulsed operation from a wind/hydro-charged air tank holds a 12cm PIR chamber ice-cold for 24 hours nonstop!'
        ],
        exerciseAr: 'في حاسبة المنظومة الهجينة، اضبط الضغط على 7 بار وغرفة 6 م³ وقارن عدد ساعات النبض مع وزن ألواح PCM المطلوبة.',
        exerciseEn: 'Set 7 Bar and 6 m³ chamber inside the calculator to inspect required PCM plate mass & daily pulse hours.'
      },
      {
        id: 'vhp-m2',
        titleAr: 'السر الثاني: استرداد 100% من الطرف الحار (+75°م) وإدارة مخزن الهواء الميكانيكي',
        titleEn: 'Secret #2: 100% Counter-Flow Hot-Exhaust Crop Drying & Mechanical Air Tank Sizing',
        durationMin: 17,
        objectiveAr: 'تحويل الطرف الساخن من طاقة ضائعة إلى خط تجفيف مدر للدخل وتزويد الخزان ميكانيكياً.',
        objectiveEn: 'Monetize the +75°C exhaust stream and run zero-grid air compression bursts safely.',
        keyPointsAr: [
          'الربح المزدوج: كل أنبوب فورتكس يضخ 35% من الهواء ساخناً وجافاً تماماً (+65 إلى +85°م). مرر هذا الهواء عبر ممر مبطن بصواني الأعشاب والطماطم والفواكه فتجف بسرعة فائقة وخالية من الرطوبة!',
          'لأعلى جدوى بدون كهرباء: اربط خزان استقبال فولاذي يتحمل 10–12 بار بمكبس هواء ميكانيكي يديره طاحونة رياح زراعية أو ساقية نهرية أو جرار زراعي لـ 30 دقيقة فقط يشحن الخزان لنبضات التبريد.',
          'اضبط صمام التحكم على الطرف الساخن بنسبة تدفق بارد 65% لتحصل على أفضل توازن بين سعة التبريد BTU وحرارة التجفيف.'
        ],
        keyPointsEn: [
          'Dual Monetization: 35% of the supply exits completely bone-dry at +65 to +85°C — channel it counter-flow across herb, fig, and tomato trays.',
          'Zero-Grid Compression: Couple a 10–12 Bar steel receiver tank to a wind turbine, stream-driven crank piston, or short PTO run to buffer burst power cleanly.',
          'Tune hot-end needle valve precisely for a 65% cold fraction to maximize total BTU/h cold extraction alongside drying heat.'
        ],
        exerciseAr: 'افتح وضع "التبريد الصدمي + تجفيف الأعشاب" واحسب كمية المحصول المجفف يومياً من عادم التبريد.',
        exerciseEn: 'Select Dual Flash Chiller mode to check daily dry herb output recovered directly from cold-room exhaust.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما وظيفة ألواح المحلول الملحي المشبع 23% NaCl (بنك PCM) داخل غرفة الفورتكس الهجينة؟',
        questionEn: 'What secret engineering role do sealed 23% NaCl brine eutectic PCM plates play inside the Hybrid Vortex Chamber?',
        optionsAr: ['تخزين البرودة الشديدة لتبقى الغرفة باردة 24 ساعة مقابل 4–5 ساعات تشغيل نبضي فقط للأنابيب', 'تسخين الغرفة لأكثر من 70 درجة مئوية', 'زيادة استهلاك الكهرباء'],
        optionsEn: ['Store latent deep cold so the insulated chamber holds temperature 24h from only 4–5h of pulsed Vortex runtime', 'Heat the chamber to 70°C', 'Waste compressed air'],
        correctIndex: 0,
        explanationAr: 'الجمع بين عزل PIR السميك وألواح PCM الملحية يحول النبضات القوية القصيرة للفورتكس إلى تبريد مستقر طوال اليوم والليل.',
        explanationEn: 'Combining 12cm PIR insulation with eutectic 23% NaCl thermal plates converts short high-efficiency bursts into 24/7 steady storage.',
      },
      {
        questionAr: 'كيف نمنع انسداد فوهة الفورتكس بالجليد ونستفيد من الطرف الآخر للأنبوب؟',
        questionEn: 'How do we prevent internal nozzle icing while capturing maximum economic return from the Vortex tube?',
        optionsAr: ['بتركيب مجفف هواء 5 ميكرون بسيليكا جل (-20°م ندى) وتمرير العادم الساخن +75°م لتجفيف المحاصيل', 'برش الماء داخل فوهة الفورتكس', 'بإغلاق الطرف الساخن تماماً باللحام'],
        optionsEn: ['Install a 5µm silica air dryer (-20°C dew point) and route the bone-dry +75°C exhaust straight into a crop dryer', 'Spray water into nozzle', 'Weld hot end shut'],
        correctIndex: 0,
        explanationAr: 'الهواء الجاف يمنع التجمد الداخلي والطرف الحار الجاف يوفر طاقة تجفيف مجانية ترفع العائد الاقتصادي للنظام.',
        explanationEn: 'Dry air (-20°C dew point) guarantees smooth nozzle flow while the +75°C dry exhaust delivers free simultaneous crop drying.',
      },
    ],
  },
  {
    iconId: 'animal_manure_fertilizer',
    category: 'agro',
    emoji: '🌱',
    levelAr: 'مبتدئ ← خبير أسمدة عضوية',
    levelEn: 'Beginner → Organic NPK Producer',
    durationMinutes: 30,
    learnAnythingSlug: 'composting',
    learnAnythingTitleEn: 'Thermophilic Animal Manure Composting & NPK Pelleting',
    titleAr: 'صناعة الأسمدة العضوية والمركبة NPK من المخلفات الحيوانية',
    titleEn: 'Animal Manure Composting, NPK Granulation & Aerated Bio-Tea Production',
    summaryAr: 'تحويل روث الأبقار والأغنام وزرق الدواجن إلى ثروة سمادية معقمة بالتحكم العلمي في C:N والحرارة لإنتاج كمبوست وحبيبات NPK وشاي التقطير.',
    summaryEn: 'Convert cattle, sheep & poultry manure into weed-free thermophilic compost, dry NPK pellets & drip liquid fertilizer.',
    prerequisitesAr: ['فهم نسبة الكربون للنيتروجين C:N', 'مقياس حرارة طويل 60 سم للكومة'],
    prerequisitesEn: ['Understanding C:N 28:1 balance', 'Long-stem 60cm compost core thermometer'],
    conceptNodes: [
      { id: 'mnf-1', labelAr: 'موازنة الكربون والنيتروجين 28:1', labelEn: 'C:N 28:1 Carbon Balance', tagAr: 'توازن غذائي', tagEn: 'C:N 28:1', learnAnythingTopic: 'agronomy' },
      { id: 'mnf-2', labelAr: 'تثبيت الأمونيا بالجبس والفحم الحيوي', labelEn: 'Biochar & Gypsum N-Lock', tagAr: 'حفظ النيتروجين', tagEn: 'N-Lock', learnAnythingTopic: 'chemistry' },
      { id: 'mnf-3', labelAr: 'التعقيم الحراري 55–68°م', labelEn: '55–68°C Pathogen Sanitation', tagAr: 'تعقيم', tagEn: 'Sanitation', learnAnythingTopic: 'microbiology' },
      { id: 'mnf-4', labelAr: 'شاي الكمبوست والتقطير 120 ميش', labelEn: '48h Aerated Drip Tea', tagAr: 'سماد سائل', tagEn: 'Compost Tea', learnAnythingTopic: 'irrigation' },
    ],
    modules: [
      {
        id: 'mnf-m1',
        titleAr: 'التركيبة الذهبية C:N 28:1 وتثبيت النيتروجين ومنع حرق النباتات بالروث',
        titleEn: 'Golden C:N 28:1 Ratio, Ammonia N-Locking & Eliminating Root Burn',
        durationMin: 15,
        objectiveAr: 'منع ضياع النيتروجين الثمين كغاز أمونيا نتن وتجهيز بيئة مثالية للبكتيريا الهوائية.',
        objectiveEn: 'Balance high-N poultry or cattle manure with straw/sawdust and biochar to prevent odor and N loss.',
        keyPointsAr: [
          'المخلفات الحيوانية (وخصوصاً زرق الدجاج) غنية جداً بالنيتروجين (C:N ≈ 7:1): إذا كُوّمت وحدها تتعفن وتفقد 50% من قيمتها كغاز أمونيا سام وتحرق الجذور!',
          'الحل العلمي: اخلط 3 أجزاء روث + جزء إلى جزئين قش/تبن/نشارة خشب جافة للوصول لنسبة C:N = 25–30:1، مع إضافة 3–5% فحم حيوي مطحون (Biochar) أو جبس زراعي لامتصاص الأمونيا وتثبيتها.',
          'اختبار الرطوبة بقبضة اليد: اعصر قبضة من الخليط — يجب أن تتجمع وتلتصق كإسفنجة رطبة (55–60%) دون أن تتساقط منها قطرات ماء.'
        ],
        keyPointsEn: [
          'Fresh poultry manure is super nitrogen-heavy (C:N ~7:1): piling it raw causes foul anaerobic ammonia gas loss and burns tender plant roots.',
          'Blend chopped straw or dry sawdust (25–35% by weight) to hit ideal C:N = 25–30:1, plus 3–5% biochar or agricultural gypsum to chemically trap ammonium.',
          'Squeeze test target moisture: 55–60% — feels like a wrung-out sponge that holds shape without dripping water.'
        ],
        exerciseAr: 'جرب في الحاسبة 1000 كجم روث في وضع "سماد الدواجن المحبب" لمشاهدة كمية التبن والفحم الحيوي والجبس اللازمة.',
        exerciseEn: 'Test 1,000 kg poultry manure in the calculator to get exact straw, biochar/gypsum & watering quantities.'
      },
      {
        id: 'mnf-m2',
        titleAr: 'التعقيم الحراري 55–68°م (قتل بذور الأعشاب)، التحبيب NPK، وشاي الكمبوست',
        titleEn: 'Thermophilic 55–68°C Sanitation, Commercial NPK Pelleting & 48h Compost Tea',
        durationMin: 15,
        objectiveAr: 'إنتاج سماد تجاري معقم بالكامل يباع بأضعاف ثمن الروث الخام أو يضخ عبر أنابيب التنقيط.',
        objectiveEn: 'Run pathogen/weed-seed kill cycles and turn compost into marketable NPK pellets or 120-mesh fertigation tea.',
        keyPointsAr: [
          'خلال 48–72 ساعة ترتفع حرارة قلب الكومة ذاتياً إلى 55–68°م؛ الحفاظ على هذا النطاق 3–5 أيام (مع التقليب كل 3 أيام لإدخال الأكسجين) يقضي 100% على بذور الحشائش والذباب والسالمونيلا.',
          'علامة النضج التام (14–28 يوماً): تعود الحرارة لدرجة الجو (~28°م)، يختفي الأثر الأموني، ويصبح السماد داكناً برائحة تراب الغابات جاهزاً للتجفيف عند 12% والكبس لحبيبات NPK.',
          'لإنتاج شاي الكمبوست السائل: انقع كمبوستاً ناضجاً مع 0.5% دبس سكر داخل برميل مضخوخ بالأكسجين لمدة 48 ساعة ثم صفّه بمصفاة 120 ميش قبل التقطير.'
        ],
        keyPointsEn: [
          'Within 48–72 hours aerobic microbes heat the core to 55–68°C; maintaining that window 3–5 days with turning sterilizes all weed seeds and pathogens.',
          'Curing finish (14–28 days): temperature drops back to ambient (~28°C) with dark crumbly forest-soil aroma—ready to dry/pelletize at 12% moisture.',
          'For 48h Aerated Compost Tea: steep mature compost + 0.5% molasses with continuous air stone aeration, then screen through 120-mesh for drip lines.'
        ],
        exerciseAr: 'اختبر كومة بدرجة حرارة 45°م داخل الحاسبة لملاحظة التنبيه الذكي لمرحلة التعقيم الحراري، ثم بدّل إلى 62°م.',
        exerciseEn: 'Test 45°C vs 62°C pile core temp in the calculator to observe pathogen sanitation threshold feedback.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يجب خلط زرق الدجاج الغني بالنيتروجين بالتبن أو نشارة الخشب وبنسبة 3–5% فحم حيوي/جبس زراعي؟',
        questionEn: 'Why must nitrogen-rich poultry manure be mixed with straw/sawdust plus 3–5% biochar or gypsum before composting?',
        optionsAr: ['لضبط نسبة الكربون/النيتروجين عند 28:1 وتثبيت الأمونيا ومنع حرق الجذور وضياع النيتروجين', 'لرفع الملوحة وحرق الجذور', 'لتبريد الكومة بالثلج'],
        optionsEn: ['To hit C:N ~28:1, lock volatile ammonia nitrogen, prevent root burn, and enable fast aerobic heating', 'To increase salinity', 'To freeze the pile'],
        correctIndex: 0,
        explanationAr: 'الكربون يغذي البكتيريا التي تحول النيتروجين لصورة عضوية ثابتة، والفحم والجبس يمسكان الأمونيا داخل السماد بدلاً من تطايرها في الجو.',
        explanationEn: 'Carbon feeds microbes that immobilize nitrogen safely while biochar & gypsum trap ammonium inside the humus.',
      },
      {
        questionAr: 'ما درجة الحرارة المثالية في قلب كومة الكمبوست التي تضمن قتل بذور الأعشاب الضارة والطفيليات خلال 3–5 أيام؟',
        questionEn: 'Which compost pile core temperature range destroys weed seeds and pathogens cleanly in 3–5 days?',
        optionsAr: ['55 إلى 68 درجة مئوية مع تقليب الكومة للتهوية كل 3–4 أيام', 'أقل من 20 درجة مئوية فقط', 'أكثر من 150 درجة مئوية'],
        optionsEn: ['55–68°C maintained with periodic aeration turning every 3–4 days', 'Below 20°C only', 'Above 150°C'],
        correctIndex: 0,
        explanationAr: 'المدى الحراري 55–68°م يعقم السماد طبيعياً من الأعشاب الضارة والممرضات دون قتل الكائنات المفيدة المحبة للحرارة.',
        explanationEn: 'The 55–68°C thermophilic window kills weed seeds & pathogens without sterile incineration, leaving beneficial humus flora intact.',
      },
    ],
  },
  {
    iconId: 'trompe_air_compressor',
    category: 'offgrid',
    emoji: '🌊',
    levelAr: 'مبتدئ ← خبير هندسة هيدروليكية',
    levelEn: 'Beginner → Zero-Grid Pneumatic Builder',
    durationMinutes: 30,
    learnAnythingSlug: 'fluid-mechanics',
    learnAnythingTitleEn: 'Water Trompe Hydraulic Air Compression',
    titleAr: 'دورة كمبريسور شلال المياه (Trompe — ضغط 3 إلى 8 بار بلا كهرباء)',
    titleEn: 'Hydraulic Trompe Air Compressor: 3–8 Bar Compressed Air With Zero Moving Parts',
    summaryAr: 'بناء أقدم وأذكى كمبريسور في التاريخ يعمل بجاذبية الماء فقط: بدون مكبس، بدون زيت، وبدون كهرباء لتشغيل الورش وأنابيب الفورتكس.',
    summaryEn: 'Build the zero-maintenance Water Trompe compressor using stream head pressure to generate cool, dry, oil-free compressed air 24/7.',
    prerequisitesAr: ['ساقية أو قناة جارية بفرق ارتفاع 3–10 أمتار', 'خزان فصل غاز/ماء محكم الغلق'],
    prerequisitesEn: ['Flowing stream with 3–10m elevation head', 'Sealed underground separation pressure vessel'],
    conceptNodes: [
      { id: 'trp-1', labelAr: 'رأس السحب الفنتوري Venturi', labelEn: 'Venturi Air Entrainment Head', tagAr: 'شفط الهواء', tagEn: 'Venturi', learnAnythingTopic: 'physics' },
      { id: 'trp-2', labelAr: 'عمود الضغط الإيزوثيرمي 10م/بار', labelEn: 'Isothermal Hydrostatic Column', tagAr: 'فيزياء الضغط', tagEn: 'Hydrostatics', learnAnythingTopic: 'thermodynamics' },
      { id: 'trp-3', labelAr: 'الربط المباشر مع الفورتكس والآبار Airlift', labelEn: 'Direct Vortex & Airlift Coupling', tagAr: 'تشغيل 24/24', tagEn: 'Coupling', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'trp-m1',
        titleAr: 'الفيزياء العبقرية للترومب: كيف يضغط الماء الساقط الهواء بدون أجزاء متحركة؟',
        titleEn: 'Trompe Physics: How Falling Water Compresses Air Without Any Pistons',
        durationMin: 15,
        objectiveAr: 'فهم سر الضغط الإيزوثيرمي البارد الذي يتفوق على الضاغط الكهربائي في جفاف الهواء.',
        objectiveEn: 'Understand isothermal hydrostatic compression and why Trompe air exits cooler and drier than piston compressors.',
        keyPointsAr: [
          'عند سقوط ماء الساقية داخل أنبوب عمودي عبر فوهة شفط متعددة الفتحات (Venturi)، تنسحب فقاعات الهواء معه للأسفل رغماً عن طفوها.',
          'بمجرد دخول الخليط لغرفة فصل مدفونة على عمق 10–80 م (أو خزان عميق بمخرج مرتفع)، ينفصل الهواء لأعلى القبة مضغوطاً بوزن عمود الماء (= 1 بار لكل 10 أمتار ارتفاع عمود الماء)!',
          'أجمل ميزة: لأن الماء يمتص حرارة الانضغاط أولاً بأول (انضغاط إيزوثيرمي)، يخرج الهواء بارداً، جافاً نسبياً، وخالياً 100% من أي زيوت!'
        ],
        keyPointsEn: [
          'As stream water drops down a vertical shaft past radial air intake tubes (Venturi), tiny bubbles get entrained downward faster than buoyancy.',
          'Inside a deep buried separation chamber, air bubbles float to the domed ceiling compressed strictly by the water column height (~1 Bar per 10m column)!',
          'Because water absorbs all heat of compression isothermally, Trompe air exits cool, oil-free, and dramatically drier than piston compressors.'
        ],
        exerciseAr: 'في حاسبة Trompe، أدخل 40 لتر/ثانية وسقوط 8 أمتار ولاحظ قدرة الكيلووات المجانية المستمرة 24/24 ساعة.',
        exerciseEn: 'Enter 40 L/s stream flow and 8m head inside the Trompe calculator to inspect 24/7 free kW & output Bar.'
      },
      {
        id: 'trp-m2',
        titleAr: 'تشغيل أنابيب الفورتكس ومضخات Airlift وتهوية المزارع السمكية',
        titleEn: 'Driving Vortex Cooling, Airlift Pumps & Fish Ponds 24/7',
        durationMin: 15,
        objectiveAr: 'ربط الترومب بالمنظومات الإنتاجية في المزرعة لصفر فاتورة كهرباء.',
        objectiveEn: 'Pipe zero-cost compressed air into Vortex cooling rooms, well airlifts, and dense aquaculture tanks.',
        keyPointsAr: [
          'إذا توفرت ساقية بسقوط 6.5 إلى 8.5 أمتار، يعطيك الترومب هواءً بضغط ~6–7.5 بار مستمر يكفي لتغذية غرفة تبريد الفورتكس مجاناً دون دفع سنتيم كهرباء!',
          'في الآبار والترع، يمكن توجيه خط الترومب لأسفل ماسورة الغمر (Airlift Pump) لرفع آلاف اللترات يومياً بالفقاعات فقط بدون أي غاطس كهربائي يحترق.',
          'ثبت دائماً شبك تصفية ثنائي في مدخل الساقية حتى لا تسد أوراق الأشجار أنابيب الشفط.'
        ],
        keyPointsEn: [
          'With 6.5–8.5m head drop, Trompe supplies 6–7.5 Bar continuous compressed air—ideal zero-watt power for Vortex cooling tubes!',
          'In farm wells, piping Trompe air down an Airlift riser lifts thousands of liters daily using rising bubbles with zero submerged motors.',
          'Always install dual coarse/fine intake screens upstream to stop leaves or silt from blocking the Venturi intake ports.'
        ],
        exerciseAr: 'اختر وضع "ضخ الآبار Airlift" في الحاسبة وقارن تدفق الهواء مع وضع "مغذي الفورتكس".',
        exerciseEn: 'Switch between Airlift Pump mode and Vortex Feeder mode inside the calculator to inspect pressure targets.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يخرج الهواء المضغوط من جهاز الترومب (Trompe) بارداً وخالياً من الزيت مقارنة بالكمبريسور الكهربائي؟',
        questionEn: 'Why does Trompe compressed air come out cool and oil-free compared to electric piston compressors?',
        optionsAr: ['لأن الماء المتدفق يمتص حرارة الانضغاط مباشرة (انضغاط إيزوثيرمي) ولا توجد مكابس تحتاج تزييتاً', 'لأن الجهاز يحتوي على غاز فريون سري', 'لأن الماء يتجمد داخل الأنبوب'],
        optionsEn: ['Surrounding water absorbs heat of compression isothermally and there are zero lubricated pistons', 'It uses Freon refrigerant', 'Water freezes in the pipe'],
        correctIndex: 0,
        explanationAr: 'الماء يعمل كوسط ضغط ومبرد حراري في وقت واحد مع انعدام الاحتكاك الميكانيكي والزيوت.',
        explanationEn: 'Water acts simultaneously as the compression piston and heat sink with zero mechanical wear or oil carryover.',
      },
      {
        questionAr: 'كم متراً من عمود الماء العمودي في الترومب يعادل تقريباً زيادة ضغط قدرها 1 بار؟',
        questionEn: 'Approximately how many meters of vertical water column inside a Trompe generates 1 Bar of air pressure?',
        optionsAr: ['نحو 10 أمتار من عمود الماء', '0.5 متر فقط', '100 متر'],
        optionsEn: ['Roughly 10 meters of vertical water head', 'Only 0.5 meters', '100 meters'],
        correctIndex: 0,
        explanationAr: 'حسب الهيدروستاتيك، كل 10.2 أمتار من عمود الماء تولّد ضغطاً مقداره 1 بار (~14.5 PSI).',
        explanationEn: 'Hydrostatic pressure increases by ~1 Bar (14.5 PSI) per 10.2 meters of water column depth.',
      },
    ],
  },
  {
    iconId: 'charcoal_all_methods',
    category: 'agro',
    emoji: '🪨',
    levelAr: 'مبتدئ ← مصنع فحم متكامل',
    levelEn: 'Beginner → Multi-Method Charcoal Plant',
    durationMinutes: 40,
    learnAnythingSlug: 'pyrolysis',
    learnAnythingTitleEn: 'Retort Charcoal, Briquetting & Biochar Pyrolysis',
    titleAr: 'الدورة الشاملة لصناعة الفحم بكل الطرق: العادي Retort، المضغوط، قوالب القشور، والحيوي',
    titleEn: 'Complete Charcoal Masterclass: Smokeless Retort Lump, Briquettes, Shell Cubes & Biochar',
    summaryAr: 'إتقان جميع طرق التفحيم الحديثة: مضاعفة إنتاج الفحم العادي بدون دخان، وخلطات النشا المطبوخ لتصنيع الفحم المضغوط ومكعبات الشيشة والخل الخشبي.',
    summaryEn: 'Master double-drum Retort lump charcoal, gelatinized-starch compressed briquettes, <3% ash nut-shell cubes & TLUD soil Biochar + wood vinegar.',
    prerequisitesAr: ['تجفيف الخشب أو القشور لرطوبة ≤15%', 'ميزان دقيق لخلطة الغراء (النشا 7%)'],
    prerequisitesEn: ['Pre-dry biomass ≤15% moisture', 'Digital scale for exact 7% starch binder cooking'],
    conceptNodes: [
      { id: 'chr-1', labelAr: 'البرميل المزدوج Retort (مردود 32% بلا دخان)', labelEn: 'Double-Drum Retort (32% Smokeless)', tagAr: 'فحم عادي', tagEn: 'Lump Retort', learnAnythingTopic: 'chemistry' },
      { id: 'chr-2', labelAr: 'الفحم المضغوط بغراء النشا المطبوخ 7%', labelEn: 'Briquetting with 7% Cooked Starch', tagAr: 'فحم مضغوط', tagEn: 'Briquettes', learnAnythingTopic: 'manufacturing' },
      { id: 'chr-3', labelAr: 'مكعبات جفت الزيتون وقشور اللوز (رماد <3%)', labelEn: 'Olive Pit & Nut Shell Cubes', tagAr: 'فاخر', tagEn: 'Shell Cubes', learnAnythingTopic: 'materials' },
      { id: 'chr-4', labelAr: 'الفحم الحيوي TLUD وتقطير الخل الخشبي', labelEn: 'TLUD Biochar & Wood Vinegar', tagAr: 'زراعي', tagEn: 'Biochar', learnAnythingTopic: 'agronomy' },
    ],
    modules: [
      {
        id: 'chr-m1',
        titleAr: 'الفحم العادي المطور (Retort) بلا دخان + الفحم الحيوي TLUD والخل الخشبي',
        titleEn: 'Smokeless Retort Lump Charcoal (Double Yield) & TLUD Biochar + Wood Vinegar',
        durationMin: 20,
        objectiveAr: 'الانتقال من الحفرة التقليدية المهدرة إلى أفران مغلقة تضاعف الإنتاج وتستخلص الخل الخشبي.',
        objectiveEn: 'Replace smoky earth pits (15% yield) with gas-recirculating Retort kilns (32% yield) & TLUD condensers.',
        keyPointsAr: [
          'مشكلة الحفرة التقليدية: تحرق نصف الخشب لتفحم النصف الآخر فيكون المردود 15% فقط مع دخان خانق!',
          'الحل الهندسي (فرن Retort): برميل داخلي مغلق يوضع فيه الخشب الجاف (≤15% رطوبة) مع ماسورة توجه غازات الخشب المشتعلة لأسفل البرميل فتكمل التسخين ذاتياً — والنتيجة فحم عادي لامع بنسبة 30–35% بدون دخان!',
          'في وضع TLUD يتم التفحيم بحرق اللهب من الأعلى للأسفل، وبوضع ماسورة تبريد مائلة يتكثف الخل الخشبي (Wood Vinegar) لاستخدامه مبيداً فطرياً وطارد حشرات طبيعي!'
        ],
        keyPointsEn: [
          'Traditional earth pits burn away half the wood inside, giving just ~15% charcoal yield and heavy toxic smoke.',
          'Double-drum Retort kilns pipe hot pyrolysis wood-gas back underneath the sealed inner drum to self-heat cleanly—doubling yield to 30–35%!',
          'TLUD flame-cap kilns carbonize pruning twigs cleanly for agricultural Biochar while a tilted chimney pipe condenses organic Wood Vinegar pesticide.'
        ],
        exerciseAr: 'افتح الحاسبة على وضع "الفحم العادي المطور Retort" وأدخل 500 كجم خشب لمقارنة المردود وكمية الخل الخشبي.',
        exerciseEn: 'Select Smoke-Free Retort Lump inside the calculator for 500 kg dry wood to inspect charcoal & wood vinegar yields.'
      },
      {
        id: 'chr-m2',
        titleAr: 'صناعة الفحم المضغوط والمكعبات الفاخرة (تراب الفحم + جفت الزيتون + النشا المطبوخ)',
        titleEn: 'Commercial Compressed Briquettes & Premium Nut-Shell Cubes Formulation',
        durationMin: 20,
        objectiveAr: 'تحويل غبار الفحم الرخيص وجفت الزيتون وقشور اللوز/الجوز لقوالب صلبة عالية الربح.',
        objectiveEn: 'Turn waste char fines and carbonized shells into dense >3-hour smokeless briquettes without crumbling.',
        keyPointsAr: [
          'القاعدة الذهبية للتجهيز: اطحن الفحم المتفحم (أو جفت الزيتون/قشور اللوز المتفحمة) إلى بودرة ناعمة جداً أقل من 1 مم في المطرقة الدوارة.',
          'سر التماسك الذي يجهله المبتدئون: لا تخلط النشا بارداً أبداً! اطبخ 6–8% نشا (ذرة أو بطاطا/تابيوكا) في الماء المغلي حتى يصبح غراءً هلامياً شفافاً ثم اعجنه مع الفحم وبـ 2.5% طين أبيض.',
          'تُكبس العجينة بالمكبس الحلزوني أو مكبس المكعبات ثم تُجفف في مجفف شمسي أو غازي عند 60–70°م لمدة 24 ساعة حتى تهبط الرطوبة دون 6%.'
        ],
        keyPointsEn: [
          'Grind carbonized char fines, olive pomace, or almond/coconut shells finer than 1 mm so particles interlock densely under screw pressure.',
          'Secret Binder Rule: NEVER mix raw starch dry! Boil 6–8% cassava/cornstarch in water until translucent gel, then knead thoroughly with 2.5% white kaolin clay.',
          'Extrude or stamp into dense briquettes/cubes and gently dry at 60–70°C for 24–48h until moisture drops below 6%.'
        ],
        exerciseAr: 'اختبر وضع "الفحم المضغوط التجاري" لمعرفة وزن النشا والطين والماء المطلوب لعجن 500 كجم بودرة فحم.',
        exerciseEn: 'Run Compressed Charcoal Briquettes @ 500 kg fines inside the calculator for exact cooked-starch, clay & kneading water amounts.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يجب طبخ النشا بالماء الساخن ليصبح هلامياً قبل خلطه مع بودرة الفحم في صناعة الفحم المضغوط؟',
        questionEn: 'Why must starch be cooked/gelatinized in hot water before kneading it with charcoal fines for briquettes?',
        optionsAr: ['لأن جلتنة النشا تفعّل قوة اللصق الجزيئية فتخرج القوالب صلبة لا تتفتت أثناء النقل أو الاشتعال', 'لإطفاء النار فوراً', 'لرفع نسبة الرطوبة إلى 80%'],
        optionsEn: ['Gelatinizing unlocks strong sticky amylose binding so briquettes press solidly and never crumble during transport or burning', 'To extinguish fire immediately', 'To reach 80% moisture'],
        correctIndex: 0,
        explanationAr: 'النشا النيء البارد لا يلتصق ببودرة الفحم؛ طبخه بالماء المغلي يكوّن شبكة غرائية تتماسك فور التجفيف.',
        explanationEn: 'Uncooked starch stays powdery; boiling gelatinizes starch polymers into a powerful natural adhesive film once dried.',
      },
      {
        questionAr: 'ما أخطر خطأ عند فتح فرن التفحيم (Retort) بعد انتهاء حرق الغازات؟',
        questionEn: 'What is the most dangerous mistake when unsealing a charcoal Retort drum after pyrolysis ends?',
        optionsAr: ['فتح الغطاء قبل أن تنخفض حرارة الفحم لأقل من 50°م، مما يسبب اشتعاله الفوري وتحوله لرماد', 'ترك الغطاء مغلقاً ليبرد ببطء', 'عجن الفحم بعد تبريده'],
        optionsEn: ['Opening the drum before core charcoal cools below 50°C, causing sudden oxygen flash-ignition to ash', 'Leaving it sealed to cool naturally', 'Milling cooled fines'],
        correctIndex: 0,
        explanationAr: 'الفحم الساخن يتحد بعنف مع الأكسجين فور الفتح؛ انتظر دائماً هبوط حرارة البرميل لما دون 50°م.',
        explanationEn: 'Hot carbon flash-ignites immediately upon oxygen contact; always wait until drum exterior cools safely below 50°C.',
      },
    ],
  },
  {
    iconId: 'fog_dew_harvester',
    category: 'offgrid',
    emoji: '🌫️',
    levelAr: 'مبتدئ ← خبير حصاد المياه الجوي',
    levelEn: 'Beginner → Atmospheric Water Harvester',
    durationMinutes: 28,
    learnAnythingSlug: 'hydrology',
    learnAnythingTitleEn: 'Fog Net, Radiative Dew & Air-Well Water Harvesting',
    titleAr: 'دورة حصد المياه من الضباب والندى والبئر الهوائي بدون كهرباء',
    titleEn: 'Zero-Power Atmospheric Water: Raschel Fog Nets, Dew Panels & Earth Air-Wells',
    summaryAr: 'تعلم تصميم شبكات صيد الضباب في المرتفعات والسواحل وألواح التكثيف الليلي الإشعاعي والآبار الهوائية الأرضية لاستخلاص مياه شرب نقية.',
    summaryEn: 'Design wind-facing Raschel fog collectors, insulated radiative dew roofs & buried earth-tube condensers for zero-grid water independence.',
    prerequisitesAr: ['قياس اتجاه الرياح الرطبة السائدة', 'إنشاء ميزاب مائل نحو خزان مظلم'],
    prerequisitesEn: ['Survey prevailing humid wind direction', 'Gravity gutter leading into dark covered cistern'],
    conceptNodes: [
      { id: 'fog-1', labelAr: 'شبكة Raschel المزدوجة 35–50% تظليل', labelEn: 'Double Raschel Fog Mesh', tagAr: 'صيد الضباب', tagEn: 'Fog Net', learnAnythingTopic: 'hydrology' },
      { id: 'fog-2', labelAr: 'التبريد الإشعاعي الليلي للندى', labelEn: 'Radiative Sky-Cooling Dew', tagAr: 'الندى الليلي', tagEn: 'Dew Foil', learnAnythingTopic: 'thermodynamics' },
      { id: 'fog-3', labelAr: 'البئر الهوائي الأرضي على عمق 3 م', labelEn: '3m Subsurface Earth Air-Well', tagAr: 'تكثيف أرضي', tagEn: 'Air Well', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'fog-m1',
        titleAr: 'شبكات الضباب Raschel (12–32 لتر/م²) وأنظمة التنقية الأولية First-Flush',
        titleEn: 'Sizing Double-Layer Raschel Fog Collectors & Clean First-Flush Filtration',
        durationMin: 14,
        objectiveAr: 'بناء حائط صيد ضباب يصمد للرياح العاتية وينتج مئات اللترات يومياً.',
        objectiveEn: 'Rig durable coastal/mountain fog walls with taut tension cables and dust bypass valves.',
        keyPointsAr: [
          'استخدم شبكة بولي إيثيلين Raschel بنسبة تظليل 35–50% مطوية طبقتين: الخيوط الدقيقة تلتقط قطيرات الضباب المعلقة وتدمجها حتى تثقل وتسقط للميزاب!',
          'وجّه الشبكة عمودياً بزاوية 90° على اتجاه الرياح الرطبة السائدة، وثبّتها بكابلات فولاذية مشدودة حتى لا تتمزق عند الهبات القوية.',
          'لحماية مياه الشرب: ركب أنبوب طرد أولي (First-Flush) يفرّغ أول 5 دقائق من الغبار العالق على الشبكة قبل فتح المسار لخزان التخزين المظلم.'
        ],
        keyPointsEn: [
          'Fold 35–50% shade Raschel polyethylene mesh double-layer: fine ribbons intercept microscopic fog droplets until they coalesce and slide down.',
          'Orient frames 90° into humid prevailing coastal/ridge winds with tensioned guy-wires to survive high gusts safely.',
          'Add a 5-minute first-flush sediment bypass valve before the dark covered cistern so initial airborne dust never spoils drinking water.'
        ],
        exerciseAr: 'أدخل مساحة 20 م² لـ 2 شبكة في الحاسبة واحسب الحصاد الشهري بالمتر المكعب.',
        exerciseEn: 'Enter 20 m² across 2 Raschel collectors in the calculator to compute monthly m³ pure water output.'
      },
      {
        id: 'fog-m2',
        titleAr: 'مكثفات الندى الإشعاعي الليلي والبئر الهوائي على عمق 3 أمتار',
        titleEn: 'Radiative Night Dew Roofs & Buried 3m Subsurface Earth-Tube Air Wells',
        durationMin: 14,
        objectiveAr: 'جمع الماء من الرطوبة حتى في الأيام الصافية الخالية من الضباب.',
        objectiveEn: 'Harvest atmospheric dew every clear humid night or via deep soil-cooled air conduits without electricity.',
        keyPointsAr: [
          'أسطح الندى الإشعاعية: صفائح معدنية مائلة 30° مطلية بطلاء أبيض تيتاني عالي الانبعاث الحراري، مع عزل تام أسفل اللوح حتى تنخفض حرارتها تحت نقطة الندى بفقدان الحرارة نحو السماء الصافية.',
          'البئر الهوائي الأرضي: مد أنابيب متعرجة (تسهيلاً للتبادل الحراري) على عمق 2.5–3 أمتار موصولة بمدخنة سحب شمسية في الأعلى لتمرير هواء الليل والنهار وتكثيف رطوبته على الجدران الباردة!'
        ],
        keyPointsEn: [
          'Radiative Dew Roofs: tilt insulated titanium-white coated foils 30° skyward; thermal radiation into clear night skies chills the top foil below ambient dew point!',
          'Earth-Tube Air Wells: bury 2.5–3m deep drainage manifolds coupled to a passive solar chimney draft so humid air cools & condenses against cold soil walls.'
        ],
        exerciseAr: 'قارن عائد 50 م² بين "شبكة ضباب Raschel" و"مكثف الندى الإشعاعي" داخل الحاسبة.',
        exerciseEn: 'Compare 50 m² daily yield between Raschel Fog Wall and Radiative Night Dew Foil inside the calculator.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما شرط العزل الإجباري أسفل ألواح مكثف الندى الليلي الإشعاعي لكي تنخفض حرارتها تحت حرارة الهواء وتكثف الماء؟',
        questionEn: 'Why must the underside of a radiative night dew condenser panel be strictly insulated?',
        optionsAr: ['لمنع وصول حرارة الأرض أو الهواء الدافئ من الأسفل فيستمر الوجه العلوي بالإشعاع والبرودة تحت نقطة الندى', 'لتسخين اللوح إلى 90 درجة مئوية', 'لزيادة تبخر الماء'],
        optionsEn: ['To block ground & convective heat from warming the underside so the top radiates cold below dew point', 'To heat the panel to 90°C', 'To evaporate dew faster'],
        correctIndex: 0,
        explanationAr: 'العزل السفلي يعزل اللوح حرارياً عن السقف والأرض ليسمح للتبريد الإشعاعي بخفض حرارته 2–5°م دون الهواء المحيط.',
        explanationEn: 'Rear insulation isolates the radiator foil thermally so sky radiation drops surface temperature 2–5°C below air dew point.',
      },
      {
        questionAr: 'كيف نوجّه شبكة صيد الضباب Raschel لتحصيل أكبر كمية ماء ممكنة؟',
        questionEn: 'How must a Raschel fog collector mesh be oriented relative to local damp winds?',
        optionsAr: ['بشكل عمودي (90°) مواجهاً لاتجاه هبوب الرياح الرطبة والضباب', 'بشكل أفقي ملتصق بالتراب', 'داخل غرفة مغلقة دون تيار هواء'],
        optionsEn: ['Vertically at 90° perpendicular to the prevailing fog-bearing wind direction', 'Laid flat horizontally on dirt', 'Inside a closed airless room'],
        correctIndex: 0,
        explanationAr: 'المواجهة العمودية تعترض أكبر حجم ممكن من هواء الضباب المحمل بالقطرات.',
        explanationEn: 'Perpendicular interception maximizes total fog-air volume passing cleanly through the double mesh.',
      },
    ],
  },
  {
    iconId: 'thermal_egg_incubator',
    category: 'offgrid',
    emoji: '🐣',
    levelAr: 'مبتدئ ← خبير تفقيس مقاوم للانقطاع',
    levelEn: 'Beginner → Off-Grid Hatchery Engineer',
    durationMinutes: 30,
    learnAnythingSlug: 'thermodynamics',
    learnAnythingTitleEn: 'Water-Jacket & PCM Thermal Incubator Engineering',
    titleAr: 'دورة مفرّخة البيض الحرارية الهجينة (صمود 48 ساعة عند انقطاع الكهرباء)',
    titleEn: 'Outage-Proof Hybrid Egg Incubator: Water Jacket, Biogas & 40°C Paraffin PCM',
    summaryAr: 'صناعة فقاسة مقاومة لانقطاعات الكهرباء بقميص الماء الدافئ والغاز الحيوي أو شمع البارافين PCM المذبذب عند 40°م لحفظ 37.7°م تلقائياً.',
    summaryEn: 'Build resilient off-grid incubators combining insulated water-jacket reservoirs, biogas/solar warming, and 40°C PCM wax thermal batteries.',
    prerequisitesAr: ['ضبط حرارة 37.7°م بمقياس زئبقي/رقمي معاير', 'مادة عازلة فوم PIR/بوليسترين 5–10 سم'],
    prerequisitesEn: ['Calibrated 37.7°C egg-level thermometer', '5–10cm foam/clay perimeter insulation'],
    conceptNodes: [
      { id: 'tinc-1', labelAr: 'القميص المائي العازل (Thermal Mass)', labelEn: 'Insulated Water-Jacket Heat Mass', tagAr: 'ثبات حراري', tagEn: 'Water Jacket', learnAnythingTopic: 'thermodynamics' },
      { id: 'tinc-2', labelAr: 'أنابيب شمع البارافين PCM 40°م', labelEn: '40°C Paraffin Wax PCM Tubes', tagAr: 'صمود 48س', tagEn: 'PCM Buffer', learnAnythingTopic: 'materials' },
      { id: 'tinc-3', labelAr: 'التقليب وتوسيع التهوية في اليوم 18', labelEn: 'Day 1–18 Turning & Lockdown Vents', tagAr: 'نجاح الفقس', tagEn: 'Hatching', learnAnythingTopic: 'biology' },
    ],
    modules: [
      {
        id: 'tinc-m1',
        titleAr: 'السر الحراري للقميص المائي وشمع البارافين (PCM 40°م) لصمود 48 ساعة بلا كهرباء',
        titleEn: 'Water-Jacket Inertia & 40°C Paraffin PCM Buffers for 48-Hour Blackout Protection',
        durationMin: 15,
        objectiveAr: 'القضاء على الكارثة الكبرى في التفقيس وهي موت الأجنة أثناء انقطاع التيار ليلاً.',
        objectiveEn: 'Eliminate embryo mortality during grid failures using high-heat-capacity water jackets and phase-change wax tubes.',
        keyPointsAr: [
          'المفرخات الكهربائية العادية (الهواء فقط) تبرد خلال 30 دقيقة من انقطاع الكهرباء لأن الهواء لا يخزن حرارة! أما الماء فله سعة حرارية تفوق الهواء بأكثر من 3,000 ضعف لكل لتر!',
          'قم ببناء قميص مائي معدني يحيط بحجرة البيض من 4 جهات مع عزل خارجي 5–8 سم فوم؛ عند تسخين الماء بغاز الميثان (البيوغاز) أو السخان الشمسي، تبقى الحجرة عند 37.7°م أكثر من 14 ساعة تلقائياً.',
          'بإضافة أنابيب مملوءة بشمع البارافين ذي نقطة انصهار 39–41°م، تصمد الفقاسة حتى 48 ساعة في أيام الغيوم أو الانقطاع الطويل!'
        ],
        keyPointsEn: [
          'Standard air-box electric incubators crash thermally within 30 minutes of a blackout; water stores >3,000× more thermal energy per liter than air!',
          'Surround the egg chamber with an insulated metal water-jacket reservoir heated via biogas micro-burner or solar thermal loop to hold 37.7°C >14h per charge.',
          'Adding sealed tubes of 39–41°C melting paraffin wax PCM extends safe thermal hold up to 48 hours without sun or electricity!'
        ],
        exerciseAr: 'أدخل 200 بيضة في وضع "شمسي + شمع PCM" وتحقق من سعة خزان الماء ووزن شمع البارافين المحسوب.',
        exerciseEn: 'Enter 200 eggs inside Solar Thermal + PCM mode to size exact water jacket liters & paraffin tube mass.'
      },
      {
        id: 'tinc-m2',
        titleAr: 'ضبط الرطوبة وتهوية الأكسجين القاتلة في الأيام 18–21',
        titleEn: 'Humidity Bowls & Critical Day 18–21 Metabolic Heat Ventilation',
        durationMin: 15,
        objectiveAr: 'منع اختناق الأجنة وارتفاع الحرارة الذاتي في آخر 3 أيام من التفقيس.',
        objectiveEn: 'Balance lockdown humidity (70% RH) and natural convective fresh-air venting during hatching.',
        keyPointsAr: [
          'أول 18 يوماً: تقليب لطيف 3–5 مرات يومياً + وعاء ماء مفتوح بمساحة صغيرة يعطي رطوبة 52–55%.',
          'من اليوم 18 إلى 21: أوقف التقليب، زد مساحة تبخر الماء لـ 65–72% رطوبة لتليين الغشاء، وافتح ثقوب التهوية العلوية تدريجياً لأن الأجنة الحية تُنتج حرارة وأكسيد كربون كبيراً!'
        ],
        keyPointsEn: [
          'Days 1–18: Turn eggs gently 3–5×/day while a modest warm water pan holds 52–55% RH cleanly.',
          'Days 18–21 (Lockdown): Stop turning, widen sponge/water surface for 65–72% RH, and open top exhaust ports wider so living embryos get fresh O₂ without overheating!'
        ],
        exerciseAr: 'غيّر عمر الدورة إلى 10 مقابل 20 في الحاسبة لملاحظة تحديث خطة الرطوبة والتقليب فوراً.',
        exerciseEn: 'Compare Day 10 vs Day 20 in the calculator to verify exact lockdown turning & RH alerts.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا تفقد الفقاسة العادية حرارتها في نصف ساعة عند انقطاع الكهرباء بينما يصمد القميص المائي وشمع PCM لأيام؟',
        questionEn: 'Why do electric air-box incubators cool rapidly during outages while water-jacket + PCM incubators hold 37.7°C for hours or days?',
        optionsAr: ['لأن السعة الحرارية للماء والحرارة الكامنة لانصهار شمع PCM أكبر بآلاف المرات من الهواء داخل الصندوق', 'لأن شمع البارافين يولّد كهرباء 220 فولت', 'لأن البيض يتجمد عند 40°م'],
        optionsEn: ['Water heat capacity and PCM latent melting enthalpy hold thousands of times more thermal energy than air', 'Paraffin wax generates 220V electricity', 'Eggs freeze at 40°C'],
        correctIndex: 0,
        explanationAr: 'السعة الحرارية النوعية للماء مع الحرارة الكامنة لتصلّب البارافين عند ~40°م تطلق الدفء ببطء واستقرار تام.',
        explanationEn: 'Water sensible heat plus paraffin latent heat at ~40°C release steady warmth continuously as temperature tries to dip.',
      },
      {
        questionAr: 'ماذا يجب فعله بفتحات التهوية والرطوبة عندما يدخل بيض الدجاج اليوم 18 (مرحلة التثبيت)؟',
        questionEn: 'How should vents and humidity be adjusted when chicken eggs reach Day 18 lockdown?',
        optionsAr: ['إيقاف التقليب ورفع الرطوبة لـ ~70% مع فتح التهوية العليا لإدخال الأكسجين وتصريف حرارة الأجنة', 'إغلاق جميع فتحات الهواء باللاصق وتقليل الرطوبة للصفر', 'تبريد الفقاسة بالثلج'],
        optionsEn: ['Stop turning, raise humidity toward ~70% RH, and open top vents for oxygen & metabolic heat relief', 'Seal all air vents shut and drop humidity to zero', 'Pack eggs with ice'],
        correctIndex: 0,
        explanationAr: 'الصوص قبل الفقس يتنفس بقوة وينتج حرارة إضافية، بينما يحتاج رطوبة عالية حتى لا يجف الغشاء حوله.',
        explanationEn: 'Late embryos consume high oxygen and emit strong metabolic heat while needing ~70% RH so membranes stay supple.',
      },
    ],
  },
  {
    iconId: 'vinegar_probiotic_em',
    category: 'agro',
    emoji: '🍶',
    levelAr: 'مبتدئ ← مصنع حيويات زراعية',
    levelEn: 'Beginner → Bio-Fermentation & Probiotic Maker',
    durationMinutes: 28,
    learnAnythingSlug: 'microbiology',
    learnAnythingTitleEn: 'Natural Vinegar Brewing & EM1 / LAB Probiotic Expansion',
    titleAr: 'دورة صناعة الخل الطبيعي وإكثار بكتيريا EM1 ومصل اللاكتيك LAB',
    titleEn: 'Farm Fermentation: Artisan Fruit Vinegar, 20× Active EM1 & Zero-Cost LAB Serum',
    summaryAr: 'تحويل فائض الفاكهة لخل نقي 6%، ومضاعفة 1 لتر EM1 إلى 20 لتراً بكلفة رمزية لرفع مناعة الحيوان والقضاء على أمونيا الحظائر.',
    summaryEn: 'Brew 6% raw date/apple vinegar from surplus fruit, expand EM1 20× cheaply with molasses, and culture zero-cost LAB serum for livestock & soil.',
    prerequisitesAr: ['ماء بئر أو مطر خالٍ 100% من الكلور', 'دبس قصب أو سكر غير مكرر'],
    prerequisitesEn: ['100% chlorine-free rain or well water', 'Unrefined sugarcane molasses'],
    conceptNodes: [
      { id: 'vem-1', labelAr: 'التخمير الثنائي للخل (كحولي ← أسيتيك)', labelEn: 'Two-Stage Acetobacter Brewing', tagAr: 'خل طبيعي', tagEn: 'Vinegar', learnAnythingTopic: 'fermentation' },
      { id: 'vem-2', labelAr: 'إكثار 20× لبكتيريا EM1 النشطة', labelEn: '20× Active EM1 Multiplication', tagAr: 'بروبيوتيك', tagEn: 'EM1', learnAnythingTopic: 'microbiology' },
      { id: 'vem-3', labelAr: 'استخلاص مصل LAB من ماء الأرز والحليب', labelEn: 'Zero-Cost Rice-Milk LAB Serum', tagAr: 'مناعة القطيع', tagEn: 'LAB Serum', learnAnythingTopic: 'livestock' },
    ],
    modules: [
      {
        id: 'vem-m1',
        titleAr: 'قواعد إكثار EM1 (1:20) واستخلاص مصل حمض اللاكتيك LAB من الصفر',
        titleEn: 'Multiplying EM1 20× Cheaply & Culturing Wild LAB Serum From Rice-Wash Water',
        durationMin: 14,
        objectiveAr: 'خفض فاتورة البروبيوتيك والمطهرات الحيوية في المزرعة بنسبة 95%.',
        objectiveEn: 'Cut farm probiotic and barn odor-control costs 95% via safe anaerobic sugar fermentation.',
        keyPointsAr: [
          'ممنوع تماماً ماء الصنبور المعالج بالكلور! اترك الماء مكشوفاً 48 ساعة أو استخدم ماء بئر/مطر؛ لأن الكلور يقتل الميكروبات في لحظتها.',
          'خلطة EM1 النشط: 5% أم EM1 + 5% دبس سكر أسود + 90% ماء دافئ خالٍ من الكلور داخل غالون مغلق تماماً عند 32–36°م لـ 7–10 أيام (نفس عنه الغاز قليلاً أول 4 أيام) حتى ينخفض pH إلى 3.5.',
          'استخلاص LAB المجاني: احفظ ماء غسل الأرز في وعاء مهوى 3 أيام ثم أضف عليه 10 أضعاف حجمه حليباً طازجاً لـ 5 أيام؛ المصل الأصفر في الوسط هو بروبيوتيك نقي مذهل!'
        ],
        keyPointsEn: [
          'NEVER use chlorinated tap water! Let water off-gas 48h or use rainwater/well water so chlorine never kills your microbes.',
          'Active EM1 Formula: 5% Mother EM1 + 5% sugarcane molasses + 90% warm water sealed anaerobically at 32–36°C for 7–10 days (burp gas gently days 1–4) until pH ≤3.5.',
          'Zero-Cost LAB Serum: Capture lactobacilli in rice-wash water (3d covered cloth), then pour 1:10 into fresh milk for 5 days; siphon the bright yellow whey serum!'
        ],
        exerciseAr: 'احسب في الحاسبة كميات الأم والدبس لتحضير دفعة 200 لتر EM1 نشط وتعرف على حجم محلول الرش الناتج.',
        exerciseEn: 'Calculate a 200 L Active EM1 batch inside the calculator to inspect mother culture, molasses & diluted spray reach.'
      },
      {
        id: 'vem-m2',
        titleAr: 'صناعة الخل الطبيعي من فائض التمور والتفاح (تخمير مرحلتين لـ 6% حموضة)',
        titleEn: 'Turning Surplus Dates, Figs & Apples Into Pure 6% Raw Vinegar',
        durationMin: 14,
        objectiveAr: 'استغلال الفائض الزراعي لمنتج صحي مربح جداً وطويل العمر.',
        objectiveEn: 'Run distinct anaerobic yeast + aerobic Acetobacter phases for clean natural 6% acidity.',
        keyPointsAr: [
          'المرحلة الأولى (14 يوماً مغلقة): تُهرس الثمار مع ماء نقي وقليل من خميرة الخبز أو فواكه برية وتحفظ بقفل هوائي لتتحول السكريات لكحول طبيعي.',
          'المرحلة الثانية (30–45 يوماً مهواة): يُصفى السائل ويوضع مع قليل من "أم الخل" تحت قماش شاش نظيف يسمح للأكسجين بالدخول عند 26–30°م فتنتج البكتيريا خلاً نقياً بتركيز 5–6%!'
        ],
        keyPointsEn: [
          'Stage 1 (14d Anaerobic Airlock): Mash ripe dates/apples with pure water so yeasts cleanly convert fruit sugars into alcohol.',
          'Stage 2 (30–45d Aerobic Cheesecloth): Strain mash, seed Mother of Vinegar, and hold at 26–30°C under breathable cloth until Acetobacter converts alcohol cleanly into 5–6% acetic acid!'
        ],
        exerciseAr: 'اختبر وضع "خل التمر/التفاح الطبيعي" لدفعة 150 لتر وراجع الجدول المرحلي.',
        exerciseEn: 'Run Natural Vinegar mode for 150 L inside the calculator and inspect the two-phase brewing timeline.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يُمنع استخدام ماء الحنفية المباشر المعالج بالكلور في إكثار EM1 والخل؟',
        questionEn: 'Why must freshly chlorinated city tap water never be mixed straight into EM1 or LAB fermentations?',
        optionsAr: ['لأن الكلور المطهر يقتل البكتيريا النافعة ويُفشل التخمير', 'لأن الكلور يضاعف إنتاج السكر', 'لأن الماء غير المكلور يتجمد عند 40°م'],
        optionsEn: ['Residual chlorine sanitizer kills beneficial probiotic microbes and aborts fermentation', 'Chlorine creates extra sugar', 'Dechlorinated water freezes at 40°C'],
        correctIndex: 0,
        explanationAr: 'يجب استخدام ماء مطر أو بئر أو غلي الماء وتهويته 48 ساعة للتخلص التام من الكلور.',
        explanationEn: 'Use rainwater, well water, or aerate/dechlorinate tap water for 48 hours first.',
      },
      {
        questionAr: 'كيف تعرف أن دفعة البروبيوتيك EM1 قد نضجت بنجاح وأصبحت آمنة للاستخدام؟',
        questionEn: 'What clear sensory and pH signs verify a healthy, safe batch of Active EM1?',
        optionsAr: ['رائحة حامضة حلوة تشبه عصير التفاح مع حموضة pH 3.3 إلى 3.5 دون رائحة تعفن', 'رائحة عفنة نفاذة وطبقة عفن أسود', 'حموضة قلوية pH 10'],
        optionsEn: ['Crisp sweet-sour cider aroma with pH 3.3–3.5 and zero putrid mold', 'Putrid rot odor with black mold', 'Alkaline pH 10'],
        correctIndex: 0,
        explanationAr: 'انخفاض الرقم الهيدروجيني لـ ≤3.5 مع رائحة التخمير المنعشة يثبت غلبة بكتيريا اللاكتيك والخمائر المفيدة.',
        explanationEn: 'Dropping below pH 3.5 alongside a clean sweet-tart cider scent guarantees healthy lactic acid dominance.',
      },
    ],
  },
  {
    iconId: 'fish_amino_acid',
    category: 'agro',
    emoji: '🧬',
    levelAr: 'مبتدئ ← خبير تثمين البروتين الحيوي',
    levelEn: 'Beginner → Bio-Nutrient & Gelatin Formulator',
    durationMinutes: 28,
    learnAnythingSlug: 'biochemistry',
    learnAnythingTitleEn: 'Fish Amino Acid (FAA), Bone WCA & Gelatin Extraction',
    titleAr: 'دورة استخلاص الأحماض الأمينية السمكية FAA، كالسيوم العظام WCA والجيلاتين',
    titleEn: 'Upcycling Fish Offal & Bones: Liquid FAA Bio-Fertilizer, WCA Calcium & Pure Gelatin',
    summaryAr: 'تحويل أحشاء ورؤوس الأسماك وعظام الذبائح الرخيصة إلى أغلى المحفزات العضوية الزراعية (تخفيف 1:800) وكالسيوم فوري وجيلاتين نقي.',
    summaryEn: 'Turn cheap fish scrap and slaughter bones into premium 1:800 organic amino fertilizers, water-soluble fruiting calcium WCA, and 78°C gelatin.',
    prerequisitesAr: ['تقطيع بقايا الأسماك دون غسلها أو تعريضها للشمس المباشرة', 'ميزان لضبط نسبة 1:1'],
    prerequisitesEn: ['Chop fresh fish waste cleanly without sun-baking', 'Scale for exact 1:1 sugar balance'],
    conceptNodes: [
      { id: 'faa-1', labelAr: 'تخمير سمك + سكر 1:1 البارد (60 يوماً)', labelEn: '1:1 Cold Fish Amino Fermentation', tagAr: 'أحماض أمينية', tagEn: 'FAA 1:800', learnAnythingTopic: 'agriculture' },
      { id: 'faa-2', labelAr: 'تذويب كالسيوم العظام المحمصة بالخل WCA', labelEn: 'Vinegar Bone Calcium WCA', tagAr: 'منع عفن الثمار', tagEn: 'Bone WCA', learnAnythingTopic: 'chemistry' },
      { id: 'faa-3', labelAr: 'استخلاص الجيلاتين عند 75–82°م (بلا غليان)', labelEn: '75–82°C Gentle Gelatin Simmer', tagAr: 'كولاجين', tagEn: 'Gelatin', learnAnythingTopic: 'biochemistry' },
    ],
    modules: [
      {
        id: 'faa-m1',
        titleAr: 'إنتاج سماد الأحماض الأمينية السمكي FAA بوزن 1:1 (سر التغلب على الرائحة)',
        titleEn: 'Brewing High-Value Fish Amino Acid (1:1 Weight Ratio & Zero Foul Odor)',
        durationMin: 14,
        objectiveAr: 'تحويل 100 كجم نفايات أسماك إلى محفز نمو عضوي يغطي قرابة 100 ألف لتر رش.',
        objectiveEn: 'Digest fish trimmings cleanly into odor-free soy-scented liquid amino acids via osmotic sugar extraction.',
        keyPointsAr: [
          'السر الأساسي لمنع التعفن وظهور الدود: يجب أن يكون وزن السكر البني أو الدبس **مساوياً تماماً 1:1 لوزن مخلفات السمك** (مثال: 50 كجم سمك + 50 كجم دبس/سكر بني)!',
          'الضغط الأسموزي للسكر يسحب العصارة فوراً ويحفظها دون نار أو كهرباء؛ رش السطح بطبقة سكر إضافية واترك البرميل في الظل 45–60 يوماً بغطاء قماشي أول أسبوعين.',
          'السائل المصفى برائحة صوص الصويا اللذيذة يُخفف للزراعة بنسبة 1:500 إلى 1:1000 ويُعطي تفجيراً للبراعم والنمو الخضري!'
        ],
        keyPointsEn: [
          'The Secret Against Putrefaction: Match brown sugar or molasses **1:1 by exact weight** to fish offal (50 kg fish + 50 kg sugar)!',
          'Osmotic pressure pulls cellular amino acids out safely without heat; cap the surface with extra dry sugar and store in cool shade 45–60 days.',
          'The strained soy-sauce-scented liquid dilutes 1:500 to 1:1000 in drip or foliar spray, delivering instant bio-available nitrogen & peptides.'
        ],
        exerciseAr: 'أدخل 100 كجم مخلفات سمك في الحاسبة وشاهد كمية اللترات الزراعية المغطاة بعد التخفيف 1:800.',
        exerciseEn: 'Enter 100 kg fish waste inside FAA mode to calculate total concentrated yield & 1:800 diluted spray liters.'
      },
      {
        id: 'faa-m2',
        titleAr: 'تذويب كالسيوم العظام بالخل (WCA/WCP) واستخلاص الجيلاتين عند 78°م',
        titleEn: 'Soluble Bone Calcium (WCA) With Vinegar & Precision 78°C Gelatin Extraction',
        durationMin: 14,
        objectiveAr: 'تحويل عظام الذبائح إلى مكمل إزهار وتماسك ثمار (WCA) أو جيلاتين نقي.',
        objectiveEn: 'Extract ionic Ca/P cleanly with natural vinegar or gently simmer collagen into firm high-Bloom gelatin.',
        keyPointsAr: [
          'لكالسيوم WCA: حمّص العظام أو قشور البيض على النار حتى يسود لونها وتتفتت الرطوبة، ثم انقعها في 10 أضعاف وزنها خلاً طبيعياً (مثل خل التفاح أو التمر المصنوع في أيقونة الخل!) مدة 10 أيام حتى تتوقف الفقاعات.',
          'للجيلاتين والكولاجين: بعد تنظيف العظام وإزالة الدهون ونقعها بخل مخفف، لا تترك الماء يغلي أبداً! حافظ على 75–82°م لـ 4–6 ساعات ثم صفِّ وبرد السائل في صوانٍ ليتجمد ويجفف.'
        ],
        keyPointsEn: [
          'For WCA/WCP: Roast animal or fish bones gently until lightly charred/dry, then steep in 10× natural vinegar for 10 days until CO₂ bubbling ceases completely!',
          'For Gelatin/Collagen: Clean & degrease bones/hides, then extract STRICTLY at 75–82°C for 4–6 hours—never hard boil or collagen strands snap and lose gel strength!'
        ],
        exerciseAr: 'بدّل في الحاسبة بين "كالسيوم العظام WCA" و"استخلاص الجيلاتين" وقارن المكونات والناتج النهائي.',
        exerciseEn: 'Toggle between Bone WCA and Collagen Gelatin modes inside the calculator to inspect exact ingredient multipliers.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما السبب الأهم الذي يمنع تعفن مخلفات السمك ويحولها لرائحة صوص الصويا عند صناعة FAA؟',
        questionEn: 'What critical step prevents foul rotting odors and turns fish offal into soy-scented FAA fertilizer?',
        optionsAr: ['استخدام وزن متساوٍ تماماً 1:1 من السكر البني أو الدبس مع التغطية السطحية بالسكر وحفظه في الظل', 'غلي السمك في الزيت الحار 3 ساعات', 'إضافة الماء فقط بدون أي سكر'],
        optionsEn: ['Mixing an exact 1:1 weight ratio of brown sugar/molasses + surface sugar cap in cool shade', 'Deep-frying fish in hot oil', 'Adding plain water with zero sugar'],
        correctIndex: 0,
        explanationAr: 'السكر بنسبة 1:1 يرفع الضغط الأسموزي ويمنع بكتيريا التعفن اللاهوائية تماماً بينما ينتج الإنزيمات الحمضية النقية.',
        explanationEn: 'A 1:1 sugar balance provides osmotic preservation that starves putrefactive bacteria while enzymes liquefy amino proteins cleanly.',
      },
      {
        questionAr: 'لماذا يجب ألا تتجاوز حرارة استخلاص الجيلاتين والكولاجين 82°م أثناء السلق الهادئ؟',
        questionEn: 'Why must gelatin and collagen extraction water be held gently at 75–82°C instead of boiling hard at 100°C?',
        optionsAr: ['لأن الغليان العنيف يقص سلاسل البروتين الطويلة فيضعف تماسك الجيلاتين (Bloom) ويعكّر لونه', 'لأن الماء يتجمد عند 85°م', 'لتحويله إلى فحم'],
        optionsEn: ['Hard boiling shears long protein polymers, destroying gel Bloom firmness and clouding clarity', 'Water freezes at 85°C', 'To turn bone into charcoal'],
        correctIndex: 0,
        explanationAr: 'التسخين اللطيف 75–82°م يحافظ على طول سلاسل الكولاجين النقية التي تشكل القوام المطاطي المتماسك.',
        explanationEn: 'Gentle 75–82°C extraction preserves intact collagen peptide chains essential for crystal-clear high-Bloom gelling.',
      },
    ],
  },
  {
    iconId: 'wool_yarn_mill',
    category: 'agro',
    emoji: '🧶',
    levelAr: 'مبتدئ ← مشغل مصنع غزل صوفي',
    levelEn: 'Beginner → Mini-Mill Fiber & Yarn Operator',
    durationMinutes: 35,
    learnAnythingSlug: 'textile-engineering',
    learnAnythingTitleEn: 'Wool Scouring, Drum Carding, Spinning & Felt Pressing',
    titleAr: 'دورة العمل على آلات تحويل الصوف والوبر لخيوط ولبّاد (كهربائية و0 كهرباء)',
    titleEn: 'Mini-Mill & Pedal Wool Spinning: Scouring, Carding, Twisting, Felt & Lanolin',
    summaryAr: 'إتقان سلسلة تشغيل آلات غزل الصوف ووبر الإبل من الصفر: مفكك الصوف، الغسل في 3 أحواض عند 60°م بدون فرك، استخلاص شمع اللانولين، ماكينة التمشيط Carder، والغزل الكهربائي أو بدولاب الدواسة 0 كهرباء.',
    summaryEn: 'Master every fiber-mill machine from greasy fleece to 2-ply/3-ply yarn: Picker opening, zero-agitation 60°C scouring + lanolin capture, electric vs bicycle-pedal drum carders & flywheel spinning.',
    prerequisitesAr: ['فرز الصوف المتسخ وإزالة الروث (Skirting) قبل أي غسل', 'ميزان حرارة مائي لضبط 58–62°م'],
    prerequisitesEn: ['Skirt soiled fleece tags dry before washing', 'Water thermometer calibrated around 60°C'],
    conceptNodes: [
      { id: 'wol-1', labelAr: 'الغسل الهادئ عند 60°م واستخلاص اللانولين', labelEn: 'Zero-Agitation 60°C Scour & Lanolin', tagAr: 'منع التلبد', tagEn: 'Scouring', learnAnythingTopic: 'chemistry' },
      { id: 'wol-2', labelAr: 'آلة التمشيط Carder (كهربائية / بدّال دراجة)', labelEn: 'Drum Carder (Motor / Pedal Chain)', tagAr: 'تمشيط', tagEn: 'Carding', learnAnythingTopic: 'mechanics' },
      { id: 'wol-3', labelAr: 'الغزل، الزوي 2-Ply، وتثبيت البخار', labelEn: 'Ring/Treadle Spinning & Steam-Set Ply', tagAr: 'خيوط ولبّاد', tagEn: 'Spinning', learnAnythingTopic: 'textiles' },
    ],
    modules: [
      {
        id: 'wol-m1',
        titleAr: 'السر الأول للماكينات: الغسل الهادئ في 3 أحواض على 60°م وكشط اللانولين',
        titleEn: 'Machine Prep Secret: 3-Tub 60°C Still Scouring & Crude Lanolin Wax Recovery',
        durationMin: 17,
        objectiveAr: 'تنظيف الصوف ببياض ناصع ومنع تلبده القاتل الذي يتلف أسنان ماكينة التمشيط.',
        objectiveEn: 'Dissolve wool grease cleanly without felting scales so carding drums flow effortlessly.',
        keyPointsAr: [
          'أخطر خطأ يدمّر الصوف قبل دخول الماكينة هو فركه أو تحريكه دائرياً في الماء! لأن حراشف الصوف تشتبك فوراً وتتحول لكتلة صلبة لا تفكها حتى الآلات.',
          'استخدم 3 أحواض على حرارة **58–62°م**: الحوض 1 بمنظف متعادل (pH 7) لنقع 20 دقيقة وكشط طبقة شمع اللانولين الطافي من السطح؛ الحوض 2 شطف دافئ بنفس الحرارة؛ الحوض 3 شطف أخير منعش، بالضغط العمودي اللطيف فقط وبشبكة رفع!',
          'بعد التجفيف في الظل حتى رطوبة 11%، مرّر الصوف في آلة التفكيك (Picker) ورش رذاذ 1% زيت زيتون مع الماء لتليين الشعيرات ومنع تطايرها بالكهرباء الساكنة.'
        ],
        keyPointsEn: [
          'The #1 workshop disaster is stirring or rubbing fleece in water—microscopic wool scales interlock into solid felt before touching the carder!',
          'Use a 3-tub line held strictly at **58–62°C**: Tub #1 melts raw lanolin wax with pH-neutral soap (20-min still soak + skim golden lanolin cream off top); Tubs #2–3 rinse gently via mesh lift baskets with zero stirring.',
          'Shade-dry to 11% moisture, fluff through a mechanical Picker box, and lightly mist a 1% olive-oil emulsion before drum carding to prevent static snapping.'
        ],
        exerciseAr: 'أدخل 200 كجم صوف خام في الحاسبة وشاهد كمية اللتر المائي للأحواض الثلاثة ووزن اللانولين المسترجع تلقائياً.',
        exerciseEn: 'Enter 200 kg raw wool inside the calculator to inspect 3-tub water volume and recoverable crude lanolin kg.'
      },
      {
        id: 'wol-m2',
        titleAr: 'تشغيل الكاردنج والغزل (خط المصنع الكهربائي vs ورشة 0 كهرباء بالدواسة) + اللباد',
        titleEn: 'Electric Mini-Mill vs 0-Power Pedal Carding/Spinning, 2-Ply Twisting & Felt Pressing',
        durationMin: 18,
        objectiveAr: 'إنتاج خيوط متجانسة لا تلتف على نفسها أو صفائح لباد صوفي مضغوط في أي بيئة.',
        objectiveEn: 'Run drum carders and spinners cleanly (motorized or pedal-powered), balance S/Z ply twist, and wet-press acoustic felt.',
        keyPointsAr: [
          'في الخط الكهربائي: تتدرج الأسنان في ماكينة Carder من خشنة إلى ناعمة ثم تنسحب لفتائل (Roving) تدخل غزّالة الحلقة Ring Spinner ثم تُزوى بعكس اتجاه البرم الأول (Z ثم S) لصنع خيط 2-Ply متوازن.',
          'في نظام 0 كهرباء: يمكنك تشغيل أسطوانة التمشيط بربطها ببدّال وترس دراجة هوائية (نسبة سرعة 1:4) مع غزلها على دولاب دواسة ذي حدافة ثقيلة، وبري الشلات بالبخار 10 دقائق لإزالة أي التواء.',
          'لصناعة اللباد (Felt): رُصّ 4 طبقات متعامدة من الصوف الممشط، بلّلها بماء ساخن وصابون، واضغطها بالاهتزاز والمكبس لتصنيع عوازل، نعال، وزرابي.'
        ],
        keyPointsEn: [
          'Electric Mini-Mill flow: Picker -> Roller/Drum Carder creating uniform roving sliver -> Ring Spinner twisting clockwise (Z-twist) -> Plying Twister bundling 2–3 strands counter-clockwise (S-ply) so yarn hangs dead straight.',
          'Zero-Electricity Mechanical workflow: Chain-drive your drum carder using a 1:4 bicycle crankset coupled with a heavy-flywheel treadle wheel, then steam hanks 10 min to permanently set the twist.',
          'For Pressed Felt: Cross-layer 4 carded wool batts at 90°, soak with hot neutral soapy water, and agitate under compression plates for durable insulation & footwear felt.'
        ],
        exerciseAr: 'قارن في الحاسبة بين وضع "المصنع المصغر الكهربائي" و"ورشة 0 كهرباء بالدواسة" و"كبس اللباد + اللانولين".',
        exerciseEn: 'Switch between Electric Mini-Mill, Zero-Electricity Pedal Spinner, and Felt + Lanolin inside the calculator.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما درجة الحرارة المثالية لأحواض غسل الصوف الخام، وما المحظور الأكبر أثناء الغسل؟',
        questionEn: 'What is the ideal scouring water temperature range for raw sheep wool, and what must strictly be avoided?',
        optionsAr: ['58–62°م مع منع التحريك أو الفرك الدائري تماماً حتى لا يتلبّد الصوف', 'غلي الصوف عند 100°م مع التقليب الشديد بالعصا', 'غسل الصوف في ماء مثلج 2°م'],
        optionsEn: ['58–62°C with ZERO stirring or rubbing agitation so scales do not felt into mats', 'Boiling wool at 100°C with heavy stirring paddles', 'Washing in icy 2°C water'],
        correctIndex: 0,
        explanationAr: 'حرارة ~60°م تذيب شمع اللانولين بفعالية، بينما غياب الفرك والتحريك يمنع تشابك الحراشف وتلبّد الصوف قبل التمشيط.',
        explanationEn: 'Roughly 60°C melts natural lanolin grease cleanly, while still soaking avoids interlocking fiber scales prior to carding.',
      },
      {
        questionAr: 'كيف نمنع الخيوط المغزولة من الالتفاف والانكماش على نفسها بعد الغزل؟',
        questionEn: 'How do yarn operators keep newly spun wool yarn balanced so it hangs straight without kinking?',
        optionsAr: ['بزوي خيطين أو ثلاثة (Plying) في الاتجاه المعاكس لاتجاه البرم الأول ثم تعريض الشلة للبخار الدافئ 10 دقائق', 'بإضافة الغراء الخشبي على الخيط', 'بقص الخيط لقطع صغيرة'],
        optionsEn: ['Plying 2–3 singles together in the opposite twist direction followed by brief steam-setting of hanks', 'Coating yarn with wood glue', 'Chopping fiber into dust'],
        correctIndex: 0,
        explanationAr: 'الزوي المعاكس يعادل عزم الدوران الداخلي، وحمام البخار يريح ألياف الكيراتين ويثبت استقامة الخيط للأبد.',
        explanationEn: 'Opposite-direction plying neutralizes rotational torque, and moist steaming relaxes keratin memory permanently.',
      },
    ],
  },
  {
    iconId: 'protected_vegetables',
    category: 'crops',
    emoji: '🍅',
    levelAr: 'مبتدئ ← مشرف بيوت محمية ITCMI',
    levelEn: 'Beginner → ITCMI Protected Horticulture Supervisor',
    durationMinutes: 30,
    learnAnythingSlug: 'horticulture',
    learnAnythingTitleEn: 'Greenhouse Tunnel Fertigation, Density & Integrated Pest Guard',
    titleAr: 'دليل الزراعة المحمية والخضر الحقلية (معايير ITCMI)',
    titleEn: 'Protected Greenhouse & Field Vegetables: ITCMI Density, Drip NPK & Pest Control',
    summaryAr: 'تطبيق عملي لدلائل المعهد التقني للزراعات الخضرية (ITCMI): حساب سعة الأنفاق البلاستيكية 50×8م، الكثافة، التسميد بالتنقيط EC/pH، والوقاية من حافرة الطماطم والندوة المتأخرة.',
    summaryEn: 'Practical mastery of ITCMI vegetable manuals: 50×8m plastic tunnel capacity, stand density, drip NPK fertigation (EC/pH), and guarding tomatoes/potatoes against Tuta absoluta & Botrytis.',
    prerequisitesAr: ['حساب مساحة البيت المحمي بالمتر المربع (نفق قياسي = 400 م²)', 'توفر جهاز قياس الحموضة والملوحة pH/EC'],
    prerequisitesEn: ['Greenhouse tunnel or plot area in m² (standard 50×8m = 400 m²)', 'Basic EC and pH meter for drip water'],
    conceptNodes: [
      { id: 'veg-1', labelAr: 'النفق البلاستيكي وكثافة الشتل', labelEn: 'Tunnel Sizing & Stand Density', tagAr: 'تأسيس', tagEn: 'Layout', learnAnythingTopic: 'agriculture' },
      { id: 'veg-2', labelAr: 'التسميد بالتنقيط NPK وEC/pH', labelEn: 'Drip Fertigation & Ca Balance', tagAr: 'تغذية', tagEn: 'Fertigation', learnAnythingTopic: 'soil-science' },
      { id: 'veg-3', labelAr: 'Tuta absoluta والندوة المتأخرة', labelEn: 'IPM: Tuta & Blight Control', tagAr: 'وقاية', tagEn: 'IPM', learnAnythingTopic: 'entomology' },
    ],
    modules: [
      {
        id: 'veg-m1',
        titleAr: 'هندسة النفق 50×8م، الكثافة، وتفادي العفن الطرفي بالماء والكالسيوم',
        titleEn: '50×8m Tunnel Layout, Stand Density & Stopping Blossom End Rot via Drip Stability',
        durationMin: 15,
        objectiveAr: 'ضبط عدد الشتلات في المتر المربع واستقرار رطوبة منطقة الجذور والـ EC.',
        objectiveEn: 'Size plant stands accurately and hold dripper EC 1.8–2.4 mS/cm without moisture swings.',
        keyPointsAr: [
          'النفق البلاستيكي القياسي (50م × 8م = 400 م²) يستوعب نحو 1,000 شتلة طماطم (2.5 شتلة/م²) أو 1,200 شتلة فلفل، مع ترك ممرات تهوية تمنع تكدس الرطوبة.',
          'التذبذب الحاد في مياه التنقيط (عطش ثم غمر) يقطع صعود الكالسيوم لقمة الثمرة فيظهر السواد القاعدي (Blossom End Rot) حتى لو كانت التربة غنية بالكالسيوم!',
          'راقب ملوحة المحلول المغذي عند النقاطات (**EC 1.8–2.4 mS/cm**) والحموضة (**pH 5.8–6.4**) وحافظ على التشميس الصيفي (Solarization) 45 يوماً قبل الموسم.'
        ],
        keyPointsEn: [
          'A standard 50×8m ITCMI plastic tunnel (400 m²) holds ~1,000 staked tomato plants (2.5 plants/m²) or ~1,200 peppers cleanly with healthy airflow rows.',
          'Erratic irrigation (dry-out followed by heavy flooding) blocks internal Calcium transport to fruit tips, triggering Blossom End Rot even in chalky soils.',
          'Keep dripper solution strictly within **EC 1.8–2.4 mS/cm** and **pH 5.8–6.4**, and solarize wet soil under clear plastic for 45 days in August to neutralize nematodes naturally.'
        ],
        exerciseAr: 'أدخل 800 م² في حاسبة الخضر المحمية ولاحظ عدد الأنفاق القياسية وكمية ماء التنقيط اليومية.',
        exerciseEn: 'Enter 800 m² inside the calculator to verify tunnel equivalents and daily drip liter targets.'
      },
      {
        id: 'veg-m2',
        titleAr: 'حماية المحصول من حافرة الطماطم Tuta absoluta والعفن الرمادي',
        titleEn: 'Tuta absoluta Pheromone Traps, 50-Mesh Screens & Morning Humidity Purging',
        durationMin: 15,
        objectiveAr: 'تطبيق الوقاية المندمجة لتقليص الخسائر الحشرية والفطرية بأقل مبيدات ممكنة.',
        objectiveEn: 'Cut tunnel pest & fungus losses via screens, pheromone trapping, and thermal venting.',
        keyPointsAr: [
          'ركّب شباكاً ناعماً (50 مش) على أبواب ونوافذ البيت المحمي، وضع مصائد مائية وفيرومونية لمراقبة فراشات **Tuta absoluta** قبل تكاثر اليرقات داخل الأوراق.',
          'افتح النوافذ فور شروق الشمس لطرد الرطوبة المتكثفة ليلاً (<80% RH) لأن بقاء قطرات الماء على الأوراق في جو بارد يطلق وباء العفن الرمادي (Botrytis) والندوة المتأخرة.',
          'في أوج الحر (>34°م) يجب تبييض سطح البلاستيك بالجير الفلاحي لخفض الإشعاع ~30% ومنع عقم حبوب اللقاح.'
        ],
        keyPointsEn: [
          'Seal tunnel doors/vents with 50-mesh insect netting and run pheromone water traps continuously to intercept adult **Tuta absoluta** moths.',
          'Open side vents aggressively at sunrise to drop humidity <80% RH—trapped leaf dew under cool nights sparks Botrytis gray mold and Late Blight.',
          'Whitewash tunnel roofs by ~30% as soon as internal temperature climbs above 34°C so tomato pollen remains fertile.'
        ],
        exerciseAr: 'اختبر إدخال حرارة 37°م ثم 8°م في الحاسبة لملاحظة التنبيهات الفورية لنقص اللقاح أو الرطوبة الفطرية.',
        exerciseEn: 'Test 37°C and 8°C ambient temperatures in the calculator to trigger heat and blight advisories.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما السبب الفعلي الأكثر شيوعاً لتعفن طرف ثمرة الطماطم الأسود (Blossom End Rot)؟',
        questionEn: 'What is the #1 field cause of black Blossom End Rot at the bottom of greenhouse tomatoes?',
        optionsAr: ['تذبذب فترات الري بالتنقيط أو ارتفاع الملوحة (EC) مما يعيق صعود الكالسيوم للثمرة', 'زيادة التهوية الصباحية', 'نقص الحديد في الأوراق المسنة'],
        optionsEn: ['Irregular drip irrigation moisture swings or excessive salt EC blocking Calcium transport to fruit tips', 'Morning tunnel ventilation', 'Excess oxygen around roots'],
        correctIndex: 0,
        explanationAr: 'الكالسيوم يتحرك فقط مع تيار النتح المائي، لذلك يسبب العطش المتقطع أو الملوحة العالية نقصه الموضعي بالثمرة.',
        explanationEn: 'Calcium moves strictly via continuous transpiration flow; irregular water supply or high EC causes localized tip deficiency.',
      },
      {
        questionAr: 'متى يجب فتح نوافذ البيت المحمي لطرد الرطوبة والوقاية من العفن الرمادي Botrytis؟',
        questionEn: 'When should plastic tunnel vents be opened to keep humidity below 80% against Botrytis?',
        optionsAr: ['صباحاً فور شروق الشمس لتبديد الندى الليلي المتكثف داخل النفق', 'منتصف الليل في الشتاء', 'إغلاقها تماماً طوال الأسبوع'],
        optionsEn: ['Early morning at sunrise to flush condensed night dew before leaves warm up', 'Midnight during winter frost', 'Keep vents sealed all week'],
        correctIndex: 0,
        explanationAr: 'تهوية الصباح الباكر تخرج الهواء المشبع ببخار الماء المتراكم ليلاً قبل أن تتكاثر أبواغ الفطريات على الأوراق.',
        explanationEn: 'Dawn venting rapidly exhausts cold saturated air before condensation fuels fungal spore germination.',
      },
    ],
  },
  {
    iconId: 'circular_farm_hub',
    category: 'agro',
    emoji: '♻️',
    levelAr: 'متقدم ← مدير مزرعة مستدامة متكاملة',
    levelEn: 'Advanced → Integrated Circular Farm Director',
    durationMinutes: 35,
    learnAnythingSlug: 'permaculture',
    learnAnythingTitleEn: 'Closed-Loop Waste-to-Feed Economics & Seasonal Farm Planning',
    titleAr: 'هندسة المزرعة الدائرية وتقليص تكلفة العلف والوقود + التقويم السنوي',
    titleEn: 'Circular Farm Economics: Manure -> Biogas, Azolla & BSF Feed Offset + 12-Month Calendar',
    summaryAr: 'تصميم دورة مزرعة صفر-مخلفات تربط بين روث الأبقار والدواجن، وحدات الغاز الحيوي والفيرمي كومبوست، وأحواض الأزولا والشعير المستنبت لخفض فاتورة العلف المركز 26–34% على مدار 12 شهراً.',
    summaryEn: 'Design a zero-waste circular farm uniting manure biodigesters, vermicompost beds, Azolla protein basins, hydroponic barley & BSF larvae to slash concentrate feed costs 26–34% guided by a 12-month calendar.',
    prerequisitesAr: ['معرفة وزن الروث والمخلفات العضوية اليومية المتوفرة بالمزرعة', 'إلمام أساسي بأي من وحدات الدواجن أو المواشي أو الخضر'],
    prerequisitesEn: ['Estimated daily wet manure/organic waste weight (kg/day)', 'Familiarity with at least one livestock or crop unit'],
    conceptNodes: [
      { id: 'cir-1', labelAr: 'موازنة الكتلة: روث ← بيوغاز + سماد سائل', labelEn: 'Mass Balance: Manure -> Biogas + Slurry', tagAr: 'طاقة وسماد', tagEn: 'Biogas', learnAnythingTopic: 'renewable-energy' },
      { id: 'cir-2', labelAr: 'استرجاع البروتين (أزولا + شعير + BSF)', labelEn: 'Feed Offset (Azolla + Hydro + BSF)', tagAr: 'توفير علف', tagEn: 'Feed Loop', learnAnythingTopic: 'ecology' },
      { id: 'cir-3', labelAr: 'تخطيط التقويم الزراعي الـ 12 شهراً', labelEn: '12-Month Multi-Institute Calendar', tagAr: 'تخطيط سنوي', tagEn: 'Calendar', learnAnythingTopic: 'agriculture' },
    ],
    modules: [
      {
        id: 'cir-m1',
        titleAr: 'ربط الروث والسماد السائل بإنتاج البروتين البديل (الأزولا، الفصة وBSF)',
        titleEn: 'Linking Manure & Bio-Slurry to Azolla, Alfalfa & BSF Concentrate Replacement',
        durationMin: 18,
        objectiveAr: 'حساب العائد الكمي للمزرعة الدائرية وتفادي أخطاء التخمير أو التسمم بالروث الطازج.',
        objectiveEn: 'Quantify daily concentrate replacement while preventing fresh-manure toxicity in worms or ponds.',
        keyPointsAr: [
          'كل **100 كجم من الروث الرطب يومياً** تغذي هاضم بيوغاز لإنتاج ~3.5–4.4 م³ غاز طهي/تدفئة يومياً (~4 إلى 5 قوارير غاز شهرياً) مع إخراج ~130 لتر سماد سائل معقم من بذور الأعشاب.',
          'السماد السائل المستخرج يروي حقول الفصة والذرة أو أحواض الأزولا (التي تضاعف كتلتها كل 3–5 أيام وتوفر بروتيناً علفياً بـ ~25% مادة جافة).',
          'إضافة مسار الديدان الحمراء (الفيرمي) والـ BSF يعيد تدوير بقايا الدواجن والخضر ويقلص فاتورة العلف التجاري بنسبة **26–34%**.'
        ],
        keyPointsEn: [
          'Each **100 kg/day wet manure** charges a biogas unit yielding ~3.5–4.4 m³ clean fuel daily (4–5 LPG cylinders/mo) plus ~130 L weed-free liquid digestate.',
          'Routing that filtered bio-slurry into Alfalfa fields or shaded Azolla ponds multiplies low-cost green protein (~25% DM crude protein).',
          'Integrating vermicompost beds and BSF trays closes nutrient loops and sustainably replaces **26–34%** of bought concentrate feed.'
        ],
        exerciseAr: 'جرّب إدخال 250 كجم روث يومياً في حاسبة المزرعة الدائرية وبدّل بين دائرة المواشي ودائرة الدواجن-الأزولا-BSF.',
        exerciseEn: 'Enter 250 kg/day manure inside Circular Farm Hub and switch between Ruminant Loop and Poultry-Azolla-BSF presets.'
      },
      {
        id: 'cir-m2',
        titleAr: 'تطبيق التقويم السنوي الشامل (12 شهراً عبر جميع المعاهد)',
        titleEn: 'Executing the 12-Month Agricultural Calendar Across Livestock, Crops & Energy',
        durationMin: 17,
        objectiveAr: 'مواءمة التوقيتات الموسمية الحرجة مثل تلقيح النخيل (مارس)، إجهاد الصيف (جويلية) وبذر الفصة (سبتمبر).',
        objectiveEn: 'Synchronize seasonal operations from March palm pollination to July heat defense and autumn cereal/alfalfa sowing.',
        keyPointsAr: [
          'فصل الربيع (مارس–ماي): ذروة تلقيح النخيل (ITDAS) والتسميد الآزوتي وبذر الفصة الربيعية، مع انطلاق تسمين البلطي فور دفء الماء >22°م (CNRDPA).',
          'فصل الصيف (جوان–أوت): الإجهاد الحراري وتفعيل الإضاءة الليلية للبياض والمبرد التبخيري (ITELV/ISA) مع التشميس الصيفي لتربة البيوت المحمية في أوت (ITCMI).',
          'فصل الخريف والشتاء (سبتمبر–فيفري): بذر الفصة الخريفية، قطاف الزيتون <27°م (أكتوبر)، حملة بذر القمح والشعير (نوفمبر)، وتدفئة المفرخات بالبيوغاز (ديسمبر).'
        ],
        keyPointsEn: [
          'Spring (Mar–May): ITDAS palm pollination window, spring cereal top-dressing, alfalfa sowing & CNRDPA pond tilapia stocking once water passes 22°C.',
          'Summer (Jun–Aug): Layer/rabbit heat-stress defense (midnight lighting + evaporative pads) followed by August greenhouse soil solarization.',
          'Autumn–Winter (Sep–Feb): Prime autumn alfalfa seeding, October <27°C cold-press olive harvest, November durum/barley sowing & December biogas brooder heating.'
        ],
        exerciseAr: 'افتح تبويب "التقويم (12 شهراً)" في لوحة النتائج وجرّب فلترة الأشهر 3 و7 و10 لكل قطاع.',
        exerciseEn: 'Open the 12-Month Calendar tab in ResultsView and filter Months 3, 7, and 10 across sectors.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الفائدة المزدوجة التي يوفرها هاضم الغاز الحيوي (Biogas Digester) داخل المزرعة الدائرية؟',
        questionEn: 'What dual benefit does an anaerobic biogas digester deliver inside a circular farm loop?',
        optionsAr: ['إنتاج غاز ميثان للطهي والتدفئة + سماد سائل متوازن خالٍ من بذور الأعشاب يروي الأعلاف والخضر', 'تحويل الماء إلى رمل', 'رفع ملوحة التربة إلى أقصى حد'],
        optionsEn: ['Clean methane energy for heating/brooders PLUS weed-free liquid bio-slurry NPK for fodder and orchards', 'Turning water into dry sand', 'Maximizing soil salinity'],
        correctIndex: 0,
        explanationAr: 'الهضم اللاهوائي يستخرج الطاقة الحرارية من الروث مع الاحتفاظ بالنيتروجين والفوسفور والبوتاسيوم في صورة ذائبة سهلة الامتصاص.',
        explanationEn: 'Anaerobic digestion captures methane fuel while preserving 100% of N-P-K nutrients in odor-free liquid digestate.',
      },
      {
        questionAr: 'ما الشهر الأمثل في التقويم الزراعي لبذر الفصة الخريفية أو التشميس الصيفي للبيوت المحمية قبل الشتل؟',
        questionEn: 'In the 12-month farm calendar, when are soil solarization and prime autumn alfalfa sowing scheduled?',
        optionsAr: ['التشميس الصيفي في أوت (أغسطس) وبذر الفصة الخريفية في سبتمبر قبل أمطار الخريف', 'التشميس في جانفي وسط الجليد', 'زراعة الفصة في ذروة حر جولاي بدون ماء'],
        optionsEn: ['August solarization to sterilize tunnel soil, followed by prime September autumn alfalfa sowing', 'Solarizing soil under January frost', 'Seeding unirrigated alfalfa in peak July heat'],
        correctIndex: 0,
        explanationAr: 'حرارة أغسطس تعقم التربة مجاناً تحت البلاستيك، بينما يضمن بذر سبتمبر جذوراً قوية للفصة قبل برودة الشتاء.',
        explanationEn: 'August solar radiation sterilizes pathogens naturally under clear film, and September sowing establishes deep alfalfa roots before winter.',
      },
    ],
  },
  {
    iconId: 'marine_fishing',
    category: 'aquatic',
    emoji: '⚓',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 45,
    learnAnythingSlug: 'fisheries',
    learnAnythingTitleEn: 'Sustainable Marine Capture Fisheries & Cold-Chain',
    titleAr: 'دورة الصيد البحري المستدام وسلسلة التبريد على متن القوارب (CNRDPA/FAO)',
    titleEn: 'Marine Capture Fisheries: Gear Selectivity, Cold-Chain & Histamine Defense',
    summaryAr: 'تعلم تقنين شباك الصيد البحري (≥40 ملم)، احترام الراحة البيولوجية، حساب الثلج المجروش 1.2–1.6:1، ومنع تكون الهيستامين في الأسماك الزرقاء.',
    summaryEn: 'Master FAO/CNRDPA capture fishery rules: legal mesh sizes, biological rest closures, 1.2–1.6:1 flake ice cold-chain, and pelagic histamine prevention.',
    prerequisitesAr: ['حساب نسبة الثلج للمصيد والرحلة', 'معايير الفرز والصناديق المعزولة 30 كجم'],
    prerequisitesEn: ['Flake ice sizing per trip', 'Histamine control below 4°C'],
    conceptNodes: [
      { id: 'mrf-1', labelAr: 'سلسلة التبريد 0–2°م على السطح', labelEn: 'On-Board 0–2°C Flake Ice Chain', tagAr: 'تبريد', tagEn: 'Cold-Chain', learnAnythingTopic: 'food-preservation' },
      { id: 'mrf-2', labelAr: 'منع الهيستامين في السردين والتونة', labelEn: 'Pelagic Histamine Prevention', tagAr: 'سلامة', tagEn: 'Safety', learnAnythingTopic: 'food-safety' },
      { id: 'mrf-3', labelAr: 'انتقائية الشباك والراحة البيولوجية', labelEn: 'Mesh Selectivity & Biological Rest', tagAr: 'استدامة', tagEn: 'Sustainability', learnAnythingTopic: 'marine-biology' },
    ],
    modules: [
      {
        id: 'mrf-m1',
        titleAr: 'ضبط سلسلة التبريد بالثلج المجروش والماء المبرد (Slurry Ice)',
        titleEn: 'Sizing Flake Ice (1.2–1.6:1) & Seawater Slurry Pre-Chilling',
        durationMin: 20,
        objectiveAr: 'خفض حرارة لب السمك من +22°م إلى <2°م خلال أقل من 45 دقيقة بعد السحب.',
        objectiveEn: 'Pull fish core temperature down from 22°C to <2°C within 45 minutes of hauling.',
        keyPointsAr: [
          'السردين والماكريل والتونة تنتج الهيستامين السام بسرعة إذا بقيت فوق 4°م — غطّها فوراً بخليط ماء بحر نقي وثلج مجروش 0°م.',
          'تعبئة الصناديق المعزولة بسمك لا يتجاوز 30 كجم مع طبقات متبادلة (ثلج-سمك-ثلج) تمنع تهشم البطن وتضاعف السعر في الميناء.',
          'الثلج القشري (Flake Ice) أنعم ولا يجرح جلد السمك مقارنة بقطع الثلج الحادة.'
        ],
        keyPointsEn: [
          'Oily pelagics accumulate histamine rapidly above 4°C; drop immediately into 0°C ice-seawater slurry.',
          'Limit crate loads to 30 kg in alternating fish/flake-ice layers so bottom layers never crush.',
          'Soft flake ice maximizes contact cooling without puncturing delicate pelagic skin.'
        ],
        exerciseAr: 'شغّل حاسبة الصيد البحري وأدخل 350 كجم لرحلة يومين في حرارة 28°م لمراقبة نسبة الثلج والصناديق.',
        exerciseEn: 'Enter 350 kg catch for 2 days at 28°C inside Marine Fishing to inspect ice ratio and insulated crate counts.'
      },
      {
        id: 'mrf-m2',
        titleAr: 'انتقائية الشباك، الراحة البيولوجية، وسجل الصيد اليومي',
        titleEn: 'Legal Mesh Compliance, Biological Rest & Catch Logbooks',
        durationMin: 25,
        objectiveAr: 'حماية الأمهات والأسماك الصغيرة لضمان وفرة المصيد في المواسم القادمة.',
        objectiveEn: 'Protect spawning juveniles via legal mesh sizes and seasonal fishery closures.',
        keyPointsAr: [
          'التقيد بفتحة عين الشبكة القانونية (20 ملم للسردين السطحي و40–50 ملم لشباك الجر القاعية) يسمح بهروب الصغار للتكاثر.',
          'الالتزام بالراحة البيولوجية السنوية وسجل الصيد (Logbook) يحفظ حق البحار في الدعم والتأمين وتجدد المخزون.',
          'تجنب الإبحار عند هبوب رياح تتجاوز 4–5 بوفورت وراجع تبويب تنبيهات المناخ قبل كل رحلة.'
        ],
        keyPointsEn: [
          'Honoring min mesh openings (20mm sardine, 40–50mm bottom trawl) lets juveniles escape to spawn.',
          'Biological rest closures and daily zone logbooks safeguard biomass recovery and fleet profitability.',
          'Always check wind gusts and sea advisories in the Climate Alerts tab before leaving harbor.'
        ],
        exerciseAr: 'بدّل بين الصيد السطحي بالجياب والصيد القاعي وشاهد اختلاف احتياج التبريد وفتحة الشبكة.',
        exerciseEn: 'Compare Purse Seine vs Bottom Trawl vs Longline methods inside the calculator.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما درجة حرارة اللب المطلوبة لمنع تكون الهيستامين في الأسماك السطحية (السردين والتونة)؟',
        questionEn: 'Below what core temperature must oily pelagics (sardines/tuna) be held to prevent histamine buildup?',
        optionsAr: ['0 إلى 2 درجة مئوية (وأقل من 4°م دائماً)', '15 درجة مئوية في الهواء الطلق', '25 درجة مئوية تحت الشمس'],
        optionsEn: ['0 to 2°C (always strictly below 4°C)', '15°C in open air crates', '25°C under direct sun'],
        correctIndex: 0,
        explanationAr: 'تكوّن الهيستامين يتسارع فوق 4°م ولا يزول بالطبخ لاحقاً؛ التبريد الفوري للثلج 0–2°م هو الحل الوحيد.',
        explanationEn: 'Histamine forms quickly >4°C and is heat-stable even after cooking; rapid icing to 0–2°C is essential.',
      },
    ],
  },
  {
    iconId: 'inland_fishing',
    category: 'aquatic',
    emoji: '🛶',
    levelAr: 'مبتدئ ← متوسط',
    levelEn: 'Beginner → Intermediate',
    durationMinutes: 40,
    learnAnythingSlug: 'freshwater-fisheries',
    learnAnythingTitleEn: 'Inland Reservoir & Dam Fisheries Management',
    titleAr: 'دورة الصيد القاري المستدام بالسدود والبحيرات العذبة (CNRDPA)',
    titleEn: 'Inland Capture Fisheries: Selective Nets, Spawning Rest & Ice Preservation',
    summaryAr: 'تطبيق تقنيات الصيد الرشيد في السدود والبحيرات: الشباك الانتقائية ≥60 ملم، تحرير الزريعة الحية، احترام موسم التكاثر الربيعي، والتثليج الصحي.',
    summaryEn: 'Manage reservoir and river fisheries sustainably with ≥60 mm selective nets, live juvenile release, spring spawning closures, and clean freshwater icing.',
    prerequisitesAr: ['مبادئ استدامة المخزون في السدود', 'نظافة غسل وحفظ سمك المياه العذبة'],
    prerequisitesEn: ['Reservoir stock sustainability', 'Clean freshwater catch sanitation'],
    conceptNodes: [
      { id: 'inf-1', labelAr: 'الشباك الانتقائية ≥60 ملم وإطلاق الصغار', labelEn: 'Selective ≥60mm Nets & Release', tagAr: 'حماية المخزون', tagEn: 'Stock', learnAnythingTopic: 'fisheries' },
      { id: 'inf-2', labelAr: 'الوقاية من الشباك المهملة Ghost Nets', labelEn: 'Zero Ghost-Net Recovery', tagAr: 'بيئة', tagEn: 'Ecology', learnAnythingTopic: 'ecology' },
      { id: 'inf-3', labelAr: 'التثليج النظيف بعيداً عن طين الشاطئ', labelEn: 'Clean Freshwater Icing (0–2°C)', tagAr: 'جودة', tagEn: 'Hygiene', learnAnythingTopic: 'food-safety' },
    ],
    modules: [
      {
        id: 'inf-m1',
        titleAr: 'إدارة مخزون السدود والشباك الانتقائية ومواسم التكاثر',
        titleEn: 'Reservoir Stock Stewardship, Selective ≥60mm Gear & Spawning Bans',
        durationMin: 20,
        objectiveAr: 'رفع متوسط وزن السمكة المصطادة وحفظ التكاثر الطبيعي للكارب والشبوط والساندر.',
        objectiveEn: 'Increase average harvest weight while protecting natural spring carp and pikeperch spawning.',
        keyPointsAr: [
          'اعتماد فتحات شباك ≥60 ملم يمنع صيد الأسماك الصغيرة قبل بلوغها سن التكاثر ويضمن أسماكاً ذات وزن وقيمة تسويقية أعلى.',
          'تعليق الصيد في فترة التكاثر الربيعية (غالباً أفريل–جوان) أساسي لعدم استنزاف السد.',
          'عدم ترك أي شباك تالفة داخل السد لأنها تستمر في قتل الأسماك بصمت لسنوات (Ghost Fishing).'
        ],
        keyPointsEn: [
          'Using ≥60 mm mesh lets immature fish escape and grow into higher-value harvest sizes.',
          'Honoring April–June spawning closures prevents collapsing the reservoir broodstock.',
          'Recover 100% of nets after each haul so lost webbing never continues ghost-killing stocks.'
        ],
        exerciseAr: 'شغّل حاسبة الصيد القاري واحسب كمية الثلج اللازمة لـ 120 كجم مصيد من السد في جو صيفي.',
        exerciseEn: 'Test 120 kg catch inside Inland Fishing calculator and inspect crate and ice requirements.'
      },
      {
        id: 'inf-m2',
        titleAr: 'غسل وتثليج سمك المياه العذبة وتسويقه طازجاً دون تلوث',
        titleEn: 'Clean Washing, Chilled Packaging & Traceable Freshwater Sales',
        durationMin: 20,
        objectiveAr: 'منع التلوث البكتيري الناتج عن الطين أو الماء الراكد قرب ضفاف السدود.',
        objectiveEn: 'Eliminate muddy off-flavors and bacterial contamination during shoreline landing.',
        keyPointsAr: [
          'ممنوع غسل السمك بماء ضفة السد العكر بالطين — استعمل ماءً نظيفاً جارياً أو مفلْتراً قبل وضع الثلج.',
          'استخدم نسبة 1.0 إلى 1.3 كجم ثلج مجروش لكل 1 كجم سمك داخل حافظات مغلقة وبعيداً عن الشمس.',
          'الاستزراع التكميلي (Restocking) بالإصبعيات المرخصة من CNRDPA يضاعف إنتاج السد بالتعاون بين جمعيات الصيادين.'
        ],
        keyPointsEn: [
          'Never rinse gutted fish in muddy shallow shoreline water; use clean water prior to icing.',
          'Pack 1.0–1.3 kg flake ice per kg catch inside shaded insulated coolers immediately.',
          'Coordinate authorized fingerling restocking with fishery associations to boost sustainable annual tonnage.'
        ],
        exerciseAr: 'اطبع التقرير الفني للصيد القاري وتحقق من إرشادات الغسيل والشباك الانتقائية.',
        exerciseEn: 'Check the CNRDPA/FAO technical standard notes inside ResultsView for your catch plan.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يُمنع غسل سمك السدود في ماء الشاطئ العكر قبل وضعه في الثلج؟',
        questionEn: 'Why must reservoir fish never be washed in muddy shoreline water before icing?',
        optionsAr: ['لأن ماء الطين الراكد ينقل البكتيريا ويفسد النكهة ويسرّع التلف حتى مع الثلج', 'لأنه يثقب الصندوق', 'لأنه يغير لون الثلج إلى أزرق'],
        optionsEn: ['Muddy stagnant water introduces bacteria and off-flavors that speed spoilage', 'It melts plastic crates', 'It freezes fish faster'],
        correctIndex: 0,
        explanationAr: 'بكتيريا الطين والرواسب على سطح السد تلوث الغلاصم واللحم وتقصر مدة الصلاحية بسرعة.',
        explanationEn: 'Shoreline silt carries spoilage bacteria that taint gills and shorten chilled shelf life.',
      },
    ],
  },
  {
    iconId: 'aquaponics',
    category: 'aquatic',
    emoji: '🐟',
    levelAr: 'مبتدئ ← خبير أكوابونيك',
    levelEn: 'Beginner → Aquaponics Pro',
    durationMinutes: 60,
    learnAnythingSlug: 'aquaponics',
    learnAnythingTitleEn: 'Integrated Aquaponics & Biofilter Engineering',
    titleAr: 'دورة الأكوابونيك المتكاملة (تربية المائيات مع الزراعة بدون تربة — FAO 589)',
    titleEn: 'Aquaponics Mastery: Nitrification, Feeding Rate Ratios & Coupled Crop Design',
    summaryAr: 'صمّم مزرعة أكوابونيك متوازنة توفّر 90% من الماء: دورة النيتروجين وتدوير الفلتر الحيوي، حساب مساحة الخضر من علف الأسماك (45–70 جم/م²)، وحل لغز pH 6.8–7.0 والحديد المخلبي.',
    summaryEn: 'Design balanced closed-loop farms saving 90% water: biofilter cycling, sizing DWC/media/fruiting beds by FAO feeding-rate ratio (45–70 g/m²), and managing pH 6.8–7.0 + chelated iron.',
    prerequisitesAr: ['أساسيات تربية أسماك البلطي', 'الزراعة المائية NFT وDWC'],
    prerequisitesEn: ['Freshwater tilapia basics', 'Hydroponic plant nutrition'],
    conceptNodes: [
      { id: 'aqp-1', labelAr: 'الترشيح الميكانيكي والحيوي (النترجة)', labelEn: 'Swirl Solids + Biofilter Nitrification', tagAr: 'بكتيريا', tagEn: 'Biofilter', learnAnythingTopic: 'microbiology' },
      { id: 'aqp-2', labelAr: 'نسبة العلف للمساحة (45–70 جم/م²)', labelEn: 'FAO Feeding Rate Ratio (45–70 g/m²)', tagAr: 'تصميم', tagEn: 'Sizing', learnAnythingTopic: 'agriculture' },
      { id: 'aqp-3', labelAr: 'توازن pH 6.8–7.0 والحديد والكالسيوم', labelEn: 'pH 6.8–7.0 Compromise & Fe/Ca/K', tagAr: 'كيمياء الماء', tagEn: 'Chemistry', learnAnythingTopic: 'aquaponics' },
    ],
    modules: [
      {
        id: 'aqp-m1',
        titleAr: 'الثالوث الحيوي في الأكوابونيك وتدوير الفلتر الحيوي (Cycling)',
        titleEn: 'The Aquaponic Triad & 21–35 Day Biofilter Nitrification Cycling',
        durationMin: 20,
        objectiveAr: 'بناء مستعمرة بكتيريا Nitrosomonas وNitrobacter لتحويل أمونيا الأسماك السامة إلى نترات سماد نباتي.',
        objectiveEn: 'Establish Nitrosomonas & Nitrobacter biofilms converting toxic fish ammonia into clean plant nitrate.',
        keyPointsAr: [
          'ممنوع إدخال كامل كمية الأسماك قبل اكتمال دورة النترجة (انخفاض NH₃ و NO₂⁻ دون 0.5 ملغ/ل وارتفاع النترات NO₃⁻).',
          'الفاصل الدوامي (Swirl Separator) ضروري لالتقاط رواسب الفضلات قبل الفلتر الحيوي منعاً لاختناق البكتيريا ونقص الأكسجين.',
          'بكتيريا النترجة تحتاج أكسجيناً مذاباً >5.5 ملغ/ل وحرارة 20–30°م وتنجو في الظلام بعيداً عن أشعة الشمس المباشرة.'
        ],
        keyPointsEn: [
          'Never stock full fish load until ammonia and nitrite drop <0.5 mg/L and nitrates rise steadily.',
          'Always install a mechanical solids swirl separator BEFORE the biofilter so sludge never smothers nitrifiers.',
          'Keep biofilter aerated (>5.5 mg/L DO), shaded from UV sunlight, and within 20–30°C.'
        ],
        exerciseAr: 'شغّل حاسبة الأكوابونيك بـ 250 سمكة (0.4 كجم) وشاهد حجم حوض السمك وحشوة الفلتر الحيوي K1.',
        exerciseEn: 'Run Aquaponics with 250 tilapia (0.4 kg) to inspect fish tank m³ and K1 biofilter media sizing.'
      },
      {
        id: 'aqp-m2',
        titleAr: 'حساب مساحة الخضر من علف الأسماك، وتوازن pH 6.8–7.0 والعناصر النادرة',
        titleEn: 'Feeding-Rate Ratio Sizing, pH Compromise (6.8–7.0) & Chelated Iron',
        durationMin: 25,
        objectiveAr: 'تجنب تجويع النباتات أو تسميم الأسماك وضمان إنتاج طماطم وورقيات خضراء زاهية.',
        objectiveEn: 'Balance daily fish pellets cleanly to plant area and fix iron/calcium/potassium deficiencies safely.',
        keyPointsAr: [
          'القاعدة الذهبية لـ FAO 589: كل 40–50 جم علف/يوم تكفي 1 م² ورقيات (خس/ريحان)، و60–80 جم علف/يوم تكفي 1 م² ثمرية (طماطم/خيار/فلفل).',
          'الأسماك تفضل pH 7.5 والنباتات 6.0 والبكتيريا 7.8 — لذا نقطة الحل الوسط المثالية هي pH 6.8–7.0!',
          'الحديد المخلبي DTPA/EDDHA (2 ملغ/ل) وكربونات الكالسيوم/البوتاسيوم هما سر نجاح الإثمار ومنع اصفرار الأوراق دون الإضرار بالسمك.'
        ],
        keyPointsEn: [
          'FAO 589 Rule: 40–50 g fish feed/day feeds 1 m² leafy greens; 60–80 g/day feeds 1 m² fruiting tomatoes/cucumbers.',
          'Compromise pH 6.8–7.0 keeps fish, plants, and nitrifying bacteria thriving simultaneously.',
          'Supplement chelated Fe (DTPA/EDDHA at 2 mg/L) and alternate Ca(OH)₂ / KOH buffers when pH naturally drifts down.'
        ],
        exerciseAr: 'قارن في الحاسبة بين نظام طوافات DWC (45 جم/م²) ونظام الثمريات (70 جم/م²) لنفس وزن الأسماك.',
        exerciseEn: 'Switch between DWC Leafy Rafts and Fruiting Crops inside Aquaponics to compare grow-bed m² sizing.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما درجة الحموضة (pH) التوافقية المثالية التي تجمع بين راحة الأسماك والنباتات وبكتيريا النترجة في الأكوابونيك؟',
        questionEn: 'What is the ideal compromise water pH balancing fish, hydroponic plants, and nitrifying bacteria in Aquaponics?',
        optionsAr: ['pH 6.8 إلى 7.0', 'pH 4.0 حامضي جداً', 'pH 10.0 مثل السبيرولينا'],
        optionsEn: ['pH 6.8 to 7.0', 'pH 4.0 strongly acidic', 'pH 10.0 like Spirulina'],
        correctIndex: 0,
        explanationAr: 'درجة pH 6.8–7.0 تمنح البكتيريا كفاءة نترجة عالية مع الحفاظ على امتصاص المغذيات للنبات وسلامة الأسماك.',
        explanationEn: 'pH 6.8–7.0 sustains strong nitrification while keeping plant nutrients soluble and fish ammonia mostly non-toxic.',
      },
      {
        questionAr: 'لماذا يُحظر استخدام المبيدات الحشرية الكيميائية أو النحاس داخل نظام الأكوابونيك؟',
        questionEn: 'Why are synthetic chemical pesticides and copper strictly banned inside Aquaponics systems?',
        optionsAr: ['لأن نفس الماء يدور بين النبات والسمك والبكتيريا فيسبب نفوق الأسماك وموت الفلتر الحيوي فوراً', 'لأنه يجمد الماء', 'لأنه يلون الجذور بالأحمر'],
        optionsEn: ['Because recirculating water connects plants directly to fish gills and biofilter bacteria, killing both', 'It freezes water', 'It turns roots red'],
        correctIndex: 0,
        explanationAr: 'النحاس والمبيدات تقضي على الأسماك ومستعمرات النترجة في دقائق؛ لذا تعتمد الزراعة المدمجة على المكافحة الحيوية فقط.',
        explanationEn: 'Copper and pesticides rapidly kill both fish and nitrifiers in the closed loop; only biological pest control is safe.',
      },
    ],
  },
];





