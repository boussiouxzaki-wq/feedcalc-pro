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
      {
        questionAr: 'ما هي الكثافة القياسية المثلى لتسمين الحلزون ومتى يُفعّل رذاذ الغروب؟',
        questionEn: 'What is the ideal fattening density for heliciculture and when should dusk misting run?',
        optionsAr: ['80–120 حلزون/م² ورذاذ خفيف قبل الغروب لتنشيط الشهية الليلية مع إزالة البقايا صباحاً', '800 حلزون/م² بدون ماء', 'الرش بالماء المالح وقت الظهيرة'],
        optionsEn: ['80–120 snails/m² with gentle dusk misting before feeding and morning leftover cleanup', '800 snails/m² dry', 'Noon saltwater spray'],
        correctIndex: 0,
        explanationAr: 'الكثافة الزائدة تقزم النمو وتنقل الأمراض، ورذاذ الغروب يوقظ الحلزون للأكل الليلي في أوج رطوبته.',
        explanationEn: 'Exceeding 120 snails/m² stunts shell size; dusk misting triggers clean nocturnal feeding without midday mold.',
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
      {
        questionAr: 'ما التجهيز الوقائي الإلزامي داخل البئر العميقة لحماية الغاطس عند انخفاض منسوب الماء؟',
        questionEn: 'Which mandatory protection stops a submersible borehole pump instantly when well drawdown exposes the intake?',
        optionsAr: ['حساس جفاف البئر (Dry-Run Probe) مع مانع الصواعق وصمام عدم رجوع', 'إزالة صمام عدم الرجوع تماماً', 'تشغيل المضخة دون ماء لتبريدها'],
        optionsEn: ['Dry-run water-level sensor alongside SPD surge arresters and a non-return check valve', 'Remove check valves', 'Run dry to cool bearings'],
        correctIndex: 0,
        explanationAr: 'الدوران الجاف يحرق ملفات وعوازل الغاطس خلال دقائق؛ وحساس الجفاف يوقف الإنفرتير فوراً.',
        explanationEn: 'Dry running overheats submerged motor seals within minutes; a level probe cuts power automatically.',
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
      {
        questionAr: 'ما أفضل تثمين مباشر للشرش الحلو المتبقي (~88% من حجم الحليب) بعد تصنيع الجبن بالمنفحة؟',
        questionEn: 'What is the highest-value circular way to utilize fresh sweet whey (~88% of raw milk volume)?',
        optionsAr: ['تسخينه إلى 88°م لإنتاج جبن الريكوتا الغني ببروتين الألبومين ثم استخدام الباقي علفاً', 'سكبه في مجرى الصرف غير المعالج', 'إعادته لحوض البسترة لصنع جبن شيدر'],
        optionsEn: ['Heat whey to ~88°C to precipitate creamy Ricotta albumin cheese, then feed leftover liquid safely', 'Dump raw into drains', 'Repasteurize to make Cheddar'],
        correctIndex: 0,
        explanationAr: 'بروتينات الشرش لا تتخثر بالمنفحة بل تتجمع بالحرارة عند 88°م لتنتج الريكوتا، مما يرفع عائد مصنع الألبان دون نفايات.',
        explanationEn: 'Whey albumins coagulate at 88°C with mild acid into fresh Ricotta, turning waste into dual revenue.',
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
    levelAr: 'مبتدئ ← وحدة ألبان احترافية',
    levelEn: 'Beginner → Dairy Micro-Plant Pro',
    durationMinutes: 90,
    learnAnythingSlug: 'food-science',
    learnAnythingTitleEn: 'Dairy Pasteurization, Butter Churning, Ghee & Cultured Ferments',
    titleAr: 'دورة الألبان المتكاملة: ضبط جودة الحليب، البسترة، الزبدة، السمن الحر واللبن الرائب',
    titleEn: 'Complete Dairy Processing: Raw QA, Pasteurization, Butter, Ghee & Probiotic Laban',
    summaryAr: 'مشروع مصغر متكامل لتثمين الحليب: اختبارات الكشف عن الغش والحموضة pH، البسترة الدقيقة LTLT/HTST، تعتيق القشدة والخضّ (11–13°م)، تصفية السمن الحر (105–110°م)، تصنيع اللبن الرائب وحفظ سلسلة التبريد.',
    summaryEn: 'End-to-end dairy enterprise engineering: raw milk density/alcohol QA, LTLT/HTST pasteurization, 12h cream crystallization (6–8°C), 11–13°C butter churning, anhydrous ghee (105–110°C), cultured laban & CIP sanitation.',
    prerequisitesAr: ['التمييز بين الحليب الطازج والحليب المرتفع الحموضة قبل القبول', 'فهم حساسية دهن الحليب للأكسدة والروائح'],
    prerequisitesEn: ['Accept/reject screening via lactometer & 68% alcohol test', 'Milkfat sensitivity to heat, light & lipolysis'],
    conceptNodes: [
      { id: 'bg-1', labelAr: 'فحص الحليب والبسترة (63–72°م)', labelEn: 'Milk QA & Pasteurization (63–72°C)', tagAr: 'سلامة', tagEn: 'QA', learnAnythingTopic: 'microbiology' },
      { id: 'bg-2', labelAr: 'تعتيق القشدة والخضّ (11–13°م)', labelEn: '12h Cream Aging & 11–13°C Churn', tagAr: 'زبدة', tagEn: 'Butter', learnAnythingTopic: 'physics' },
      { id: 'bg-3', labelAr: 'تصفية السمن الحر (105–110°م)', labelEn: 'Anhydrous Ghee (105–110°C)', tagAr: 'سمن حر', tagEn: 'Ghee', learnAnythingTopic: 'chemistry' },
      { id: 'bg-4', labelAr: 'اللبن الرائب، التعقيم CIP والجدوى', labelEn: 'Laban Cultures, CIP & Economics', tagAr: 'إدارة', tagEn: 'ROI', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'butter-m1',
        titleAr: 'اختبارات استلام الحليب، الفرز القشدي والبسترة الآمنة',
        titleEn: 'Raw Milk Acceptance Testing, Cream Separation & Safe Pasteurization',
        durationMin: 22,
        objectiveAr: 'ضمان خلو الحليب من الغش أو البكتيريا الممرضة وفصل القشدة بنسبة 38–42% دهن.',
        objectiveEn: 'Screen incoming raw milk rapidly and standardize cream fat separation cleanly.',
        keyPointsAr: [
          'افحص كل شحنة بالمقياس الكثافي (Lactometer: 1.028–1.032 جم/سم³ عند 20°م) وبمخلط الكحول 68% (1:1)؛ التجبن الفوري يعني حموضة عالية >0.18% أو بقايا سرسوب غير صالحة للتسخين.',
          'بسترة الحليب قبل الفرز أو التخمير عند 63°م لمدة 30 دقيقة (LTLT) أو 72°م لـ 15 ثانية (HTST) تقتل البروسيلا والسل والليستيريا دون كسر نكهة الحليب الطازج.',
          'افرز القشدة دافئة عند 40–45°م بالفرّاز الطردي حتى تركيز دهن 38–42% لتعطي أعلى كفاءة خضّ بأقل فاقد دهني في الفرز (Skim Milk <0.1%).'
        ],
        keyPointsEn: [
          'Screen deliveries with a lactometer (1.028–1.032 g/cm³ at 20°C) and 68% ethanol test; clotting indicates high acidity (>0.18% lactic acid) unsuitable for heating.',
          'Pasteurize at 63°C for 30 min (LTLT) or 72°C for 15 sec (HTST) to eliminate Brucella, Salmonella & Listeria cleanly.',
          'Separate warm milk at 40–45°C into 38–42% butterfat cream so skim loss stays below 0.1% fat.'
        ],
        exerciseAr: 'قس كثافة ودرجة حرارة عينة حليب قبل التشغيل، وسجل نسبة القشدة المفروزة من 100 لتر.',
        exerciseEn: 'Test lactometer gravity on raw milk and measure skim vs cream fraction yield per 100 L.'
      },
      {
        id: 'butter-m2',
        titleAr: 'تعتيق القشدة (12 ساعة عند 6–8°م) والخضّ وغسل الزبدة بالماء المثلج',
        titleEn: '12-Hour Cream Crystallization (6–8°C), Churning (11–13°C) & Ice Washing',
        durationMin: 22,
        objectiveAr: 'فصل 98%+ من دهن الحليب في زبدة متماسكة منخفضة الرطوبة (<16%) وطويلة الحفظ.',
        objectiveEn: 'Achieve crisp butter grain formation with maximum fat recovery and low moisture.',
        keyPointsAr: [
          'برّد القشدة المبسترة 12–16 ساعة عند 6–8°م لتتبلور الثلاثيات الدهنية بصلابة متوازنة وتمنع خروج زبدة دهنية رخوة.',
          'اضبط حرارة الخضّ على 11–13°م صيفاً (أو 13–15°م شتاءً) وأوقف الخضّاعة فور تشكل حبيبات بحجم حبة الذرة وبقاء المخيض أبيض مزرق.',
          'اغسل حبيبات الزبدة بماء معقم مبرد لـ 4–5°م من مرتين إلى ثلاث مع العجن لطرد بقايا اللاكتوز والماء الحر (<16% رطوبة نهائية) ومضاعفة صلاحية التبريد.'
        ],
        keyPointsEn: [
          'Age pasteurized cream 12–16h at 6–8°C so milkfat crystals solidify cleanly before agitation.',
          'Churn strictly at 11–13°C (summer) or 13–15°C (winter), stopping at popcorn-sized butter grains.',
          'Wash and knead grains 2–3 times in sterile 4–5°C ice water to remove lactose/casein and hold moisture ≤16%.'
        ],
        exerciseAr: 'شغّل حاسبة الزبدة والسمن في التطبيق لحساب صافي الزبدة والسمن المتوقع من 100 لتر حليب.',
        exerciseEn: 'Enter 100 L raw milk inside Dairy Butter/Ghee calculator to compare butter vs ghee output.'
      },
      {
        id: 'butter-m3',
        titleAr: 'تصنيع السمن البلدي الحر (105–110°م)، اللبن الرائب وتنظيف CIP',
        titleEn: 'Anhydrous Ghee Rendering (105–110°C), Cultured Laban & Dairy CIP Sanitation',
        durationMin: 24,
        objectiveAr: 'تبخير رطوبة الزبدة دون احتراق، إنتاج لبن رائب متجانس، ومنع البيوفيلم بستانلس 304.',
        objectiveEn: 'Produce shelf-stable 99.6% fat ghee, smooth cultured buttermilk, and biofilm-free equipment.',
        keyPointsAr: [
          'لصنع السمن الحر: ذوّب الزبدة ببطء عند 105–110°م حتى يختفي أزيز تبخر الماء (16%)، ثم عند ظهور رغوة ذهبية ناعمة وترسب المورتة بلون عسلي أطفئ النار فوراً وصفِّ بشاش معقم.',
          'حفظ السمن النقي (رطوبة <0.3%) في مرطبانات زجاجية معتمة مملوءة حتى الحافة يبقيه مستقراً 9–12 شهراً دون ثلاجة.',
          'التنظيف القياسي CIP بعد كل دفعة: شطف دافئ 40°م ← غسل قلوي 1% صودا عند 65°م لإزالة الدهون ← شطف حامضي أسبوعي (حامض نيتريك/ليمون 0.5%) لإزالة حجر الحليب (Milkstone).'
        ],
        keyPointsEn: [
          'Simmer butter slowly at 105–110°C until moisture crackle ends and secondary golden foam + nutty milk-solid sediment appear, then strain immediately.',
          'Anhydrous ghee (<0.3% moisture, 99.6% fat) keeps 9–12 months ambient in dark airtight jars.',
          'Execute 3-step CIP daily: 40°C warm rinse → 65°C 1% caustic detergent → weekly 0.5% acid rinse to strip mineral milkstone.'
        ],
        exerciseAr: 'قارن عائد اللتر الخام بين بيع زبدة مملحة، سمن بلدي، أو إضافة خط اللبن الرائب المعقم في الحاسبة.',
        exerciseEn: 'Test Butter vs Ghee vs Cultured Laban yield models inside the Dairy calculator.'
      },
      {
        id: 'butter-m4',
        titleAr: 'سلسلة التبريد (2–4°م)، تثمين الشرش والمخيض واقتصاديات الوحدة',
        titleEn: 'Cold-Chain Storage (2–4°C), Buttermilk/Whey Valorization & Unit Economics',
        durationMin: 22,
        objectiveAr: 'تعظيم هامش الربح بتسويق المخيض والجبن القريش وحساب تكلفة اللتر المنتج.',
        objectiveEn: 'Monetize skim milk and buttermilk into cottage cheese/probiotic drinks while guarding cold-chain margins.',
        keyPointsAr: [
          'الحليب الفرز والمخيض يمثلان ~90% من حجم الحليب الداخلي؛ تحويلهما إلى لبن رائب ببادئ بكتيري (42°م ثم 4°م) أو جبن قريش خالٍ من الدسم يغطي مصاريف الطاقة والتغليف.',
          'سلسلة التبريد إلزامية للألبان الرطبة: انقل الزبدة والرائب فوراً لغرفة 2–4°م؛ كل ساعة تأخير فوق 12°م ترفع الحمل البكتيري وتقصر العمر التجاري للربع.',
          'يحتاج إنتاج 1 كجم زبدة طبيعية 20–22 لتر حليب بقري (3.8–4.2% دهن) أو ~26 لتر لإنتاج 1 كجم سمن حر نقي، لذا البيع المباشر للمنتجين المدمجين (زبدة + قريش + رائب) يضاعف صافي العائد.'
        ],
        keyPointsEn: [
          'Skim milk and buttermilk represent ~90% of incoming volume; fermenting into probiotic laban or low-fat cottage cheese covers plant utility & labor.',
          'Hold wet dairy strictly at 2–4°C immediately after packaging; exposure above 12°C cuts retail shelf life sharply.',
          'Expect ~20–22 L cow milk (3.8–4.2% fat) per kg butter and ~25–27 L per kg clarified ghee; dual-product valorization stabilizes unit ROI.'
        ],
        exerciseAr: 'احسب هامش الربح لدفعة 200 لتر حليب عند تسعير الزبدة + اللبن الرائب مقارنة ببيع الحليب الخام.',
        exerciseEn: 'Compare gross revenue of 200 L raw milk sold fresh vs converted into butter + cultured buttermilk.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الغرض من غسل حبيبات الزبدة بماء مثلج (4–5°م) بعد الخضّ؟',
        questionEn: 'Why are fresh butter grains washed and kneaded in sterile 4–5°C ice water after churning?',
        optionsAr: ['لطرد بقايا اللبن الرائب واللاكتوز المسببة للحموضة السريعة والتزنخ', 'لتقليل وزن الزبدة عمداً', 'لإضافة السكر والحموضة'],
        optionsEn: ['To flush out residual buttermilk/lactose that triggers rapid souring and rancidity', 'To deliberately lower weight', 'To sweeten butter'],
        correctIndex: 0,
        explanationAr: 'بقايا المخيض المحبوسة داخل الزبدة تتخمر بسرعة وتفسد الطعم خلال أيام إذا لم تُغسل وتُعجن لإبقاء الرطوبة ≤16%.',
        explanationEn: 'Residual buttermilk spoils quickly; ice washing removes lactose, stabilizes fat crystals, and locks moisture ≤16%.',
      },
      {
        questionAr: 'ما العلامة الدقيقة لجاهزية السمن البلدي الحر (Ghee) وإطفاء النار عنه؟',
        questionEn: 'What signals the exact finish point when simmering butter into anhydrous ghee?',
        optionsAr: ['توقف أزيز تبخر الماء، ظهور رغوة ذهبية ناعمة ورائحة محمصة وترسب المورتة بلون عسلي فاتح', 'فور ذوبان الزبدة في الدقيقة الأولى', 'تصاعد دخان أسود كثيف'],
        optionsEn: ['Moisture crackling ceases, fine secondary golden foam forms with nutty aroma and tan milk solids', 'Right when cold butter melts', 'Dense black smoke'],
        correctIndex: 0,
        explanationAr: 'استمرار الحرارة فوق 112°م بعد تبخر الماء يحرق بروتينات الكازين ويحول السمن لطعم مر ولون داكن.',
        explanationEn: 'Heating past moisture boil-off (105–110°C) scorches milk solids and gives ghee a bitter burnt flavor.',
      },
      {
        questionAr: 'لماذا يُشطف خط الألبان بالمحلول الحامضي أسبوعياً ضمن برنامج التنظيف CIP بعد الغسيل القلوي؟',
        questionEn: 'Why is a periodic 0.5% acid rinse included in dairy CIP sanitation after caustic alkali washing?',
        optionsAr: ['لإذابة ترسبات أملاح الكالسيوم والفوسفات (حجر الحليب Milkstone) التي تأوي البكتيريا', 'لتسخين الزبدة داخل المواسير', 'لزيادة نسبة الكحول في الحليب'],
        optionsEn: ['To dissolve mineral calcium-phosphate milkstone deposits that harbor heat-resistant bacteria', 'To heat butter in pipes', 'To raise alcohol content'],
        correctIndex: 0,
        explanationAr: 'المنظف القلوي يزيل الدهون والبروتين بينما الأحماض تذيب حجر الحليب المعدني فتمنع تكون البيوفيلم.',
        explanationEn: 'Caustic cleans fat/protein while dilute acid strips inorganic mineral scale (milkstone) cleanly.',
      },
    ],
  },

  {
    iconId: 'essential_oils',
    category: 'agro',
    emoji: '🌿',
    levelAr: 'مبتدئ ← مقطر صناعي محترف',
    levelEn: 'Beginner → Essential Oil Distiller Pro',
    durationMinutes: 95,
    learnAnythingSlug: 'chemistry',
    learnAnythingTitleEn: 'Steam Distillation Engineering, Hydrosols & GC Quality Control',
    titleAr: 'دورة تقطير الزيوت العطرية والهيدروسول (التصميم البخاري وضبط الجودة)',
    titleEn: 'Complete Essential Oil & Hydrosol Distillation: Biomass, Steam & GC-MS Quality',
    summaryAr: 'منهجيّة احترافية لتقطير إكليل الجبل والخزامى والزعتر والنعناع وزهر البرتقال: توقيت الحصاد والـ Chemotype، التذبيل لتوفير 30% طاقة، معادلات ضغط البخار والمكثف (20–25°م)، فصل الفلورنسي، ومطابقة النقاء التجاري.',
    summaryEn: 'Commercial distillation engineering: harvest maturity & chemotypes, 24h shade-wilting (-30% fuel), non-contact steam vs flower hydro-distillation, 20–25°C condenser control, Florentine decanting & ISO storage.',
    prerequisitesAr: ['التمييز بين التقطير المائي للأزهار والتقطير البخاري للأعشاب والأخشاب', 'توفر مصدر مياه تبريد مستمر ومنخفض العسرة'],
    prerequisitesEn: ['Hydro-distillation (delicate flowers) vs dry steam (leafy herbs)', 'Continuous low-hardness condenser cooling loop'],
    conceptNodes: [
      { id: 'eo-1', labelAr: 'النضج النباتي والتذبيل 24 ساعة', labelEn: 'Bloom Peak & 24h Shade Wilt', tagAr: 'حصاد', tagEn: 'Biomass', learnAnythingTopic: 'botany' },
      { id: 'eo-2', labelAr: 'كفاءة البخار ومبرد 20–25°م', labelEn: 'Steam Load & 20–25°C Condenser', tagAr: 'تقطير', tagEn: 'Still', learnAnythingTopic: 'physics' },
      { id: 'eo-3', labelAr: 'الفصل الفلورنسي والهيدروسول المعقم', labelEn: 'Florentine Decanter & Hydrosol', tagAr: 'تنقية', tagEn: 'Purity', learnAnythingTopic: 'chemistry' },
      { id: 'eo-4', labelAr: 'فحص الانكسار، التخزين وتثمين التفل', labelEn: 'Amber ISO Storage & Spent Mash ROI', tagAr: 'تسويق', tagEn: 'Economics', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'eoil-m1',
        titleAr: 'القطف حسب الطراز الكيميائي (Chemotype) والتذبيل المظلل (-30% وقود)',
        titleEn: 'Harvest Chemotype Timing & 24h Shade-Wilting (-30% Energy Cost)',
        durationMin: 22,
        objectiveAr: 'قطف النبات في أعلى تركيز للمركب الفعال وتقليص الرطوبة الحرة قبل ملء المقطّر.',
        objectiveEn: 'Harvest at peak active terpene window and strip free water without volatilizing glandular oils.',
        keyPointsAr: [
          'اقطف إكليل الجبل والخزامى والزعتر عند 30–50% تزهير صباحاً بعد زوال الندى مباشرة (فالأمطار والندى يغرقان البخار، وشمس الظهيرة تبخر التربينات الخفيفة).',
          'اترك الأعشاب العطرية (نعناع، إكليل جبل، عطرة) تذبل في الظل المهوى 18–24 ساعة؛ ينخفض الوزن المائي ~35% فتضاعف الشحنة داخل المقطر وتوفر ~30% من الغاز دون فقدان الزيت.',
          'أما الأزهار الرقيقة (زهر البرتقال النارنج، الورد الدمشقي، الياسمين) فتدخل التقطير المائي فوراً خلال 3 ساعات من القطف الفجري.'
        ],
        keyPointsEn: [
          'Harvest rosemary, lavender & thyme at 30–50% bloom after morning dew evaporates; midday heat strips delicate monoterpenes.',
          'Shade-wilt herbaceous stalks 18–24h on airy racks to shed ~35% excess water, doubling still capacity and cutting fuel ~30%.',
          'Hydro-distill delicate petals (neroli orange blossom, Rosa damascena) within 3 hours of dawn picking.'
        ],
        exerciseAr: 'شغّل حاسبة الزيوت العطرية لحساب صافي الزيت العطري بالجرام/مل وكمية ماء الزهر المقطر لـ 100 كجم.',
        exerciseEn: 'Compare 100 kg Rosemary vs Orange Blossom yields inside the Essential Oils calculator.'
      },
      {
        id: 'eoil-m2',
        titleAr: 'هندسة المقطّر الستانلس 316L، تعبئة العشب وضبط المكثف (20–25°م)',
        titleEn: '316L Stainless Still Loading, Steam Rate & Condenser Tuning (20–25°C)',
        durationMin: 24,
        objectiveAr: 'منع قنوات هروب البخار (Channeling) والحفاظ على حرارة مخرج المكثف المثالية.',
        objectiveEn: 'Pack biomass evenly to eliminate steam channeling and regulate condensate exit temperature.',
        keyPointsAr: [
          'رصّ الأعشاب بتجانس حول حواف السلة دون تكديس زائد يخنق البخار ودون فراغات تسمح بهروب البخار في مسارات جانبية (Channeling) تترك وسط الشحنة غير مقطر.',
          'اضبط معدل تدفق البخار المعتدل (حوالي 5–8% من وزن الكتلة في الساعة)؛ فالغليان العنيف يكسر الإسترات الثمينة (أسيتات الليناليل في الخزامى) بالتحلل المائي.',
          'ثبّت حرارة ماء التقطير عند مخرج المكثف بين 20–25°م (أو 30°م للنعناع الفلفلي) لمنع تجمد المينثول وانسداد المواسير أو تطاير المركبات الطيارة.'
        ],
        keyPointsEn: [
          'Pack biomass uniformly especially along basket walls to avoid steam channeling that leaves center pockets unextracted.',
          'Maintain gentle steam flow (~5–8% biomass weight/hour); aggressive boiling hydrolyzes delicate esters like linalyl acetate in lavender.',
          'Keep distillate exit at 20–25°C (30°C for peppermint so high menthol never crystallizes and clogs condenser coils!).'
        ],
        exerciseAr: 'راجع جدول مراحل التقطير وزمن الشحنة لكل نبات وتابع منحنى نزول الزيت في أول 30 دقيقة.',
        exerciseEn: 'Track distillate oil-to-water cut over time to know when heavy sesquiterpenes stop justifying fuel.'
      },
      {
        id: 'eoil-m3',
        titleAr: 'الفصل الفلورنسي، إعادة تقطير الهيدروسول (Cohobation) ومعالجة الأعطال',
        titleEn: 'Florentine Separation, Cohobation & Hydrosol Micro-Safety',
        durationMin: 24,
        objectiveAr: 'رفع استخلاص الزيوت شبه الذائبة وحفظ الهيدروسول التجميلي خالياً من التلوث البكتيري.',
        objectiveEn: 'Recover dissolved oil fractions via cohobation and keep floral hydrosols stable without preservatives.',
        keyPointsAr: [
          'في أزهار الورد وزهر البرتقال يذوب جزء مهم من الزيت داخل الماء المقطّر؛ أعد تدوير ماء الهيدروسول الأول للغلاية (Cohobation) أو صمّم خط تعبئة للهيدروسول البكر.',
          'تجنب تلوث الهيدروسول بالبكتيريا: صفّه بمرشح ميكروني (0.45 µm) وعقّم القوارير واحفظه في مكان مظلم بارد (<15°م) مع فحص pH (4.5–6.0).',
          'مشكلة تعكر الزيت أو خضاره؟ استخدم ستانلس غذائي 316L بدلاً من النحاس غير المبطن أو الحديد، وتخلص من أول قطرات مائية متجمعة تحت الزيت.'
        ],
        keyPointsEn: [
          'For neroli and rose, up to 30% of aromatic volatiles dissolve in water; either cohobate water back or bottle Grade-A virgin hydrosol.',
          'Micro-filter (0.45 µm) pure hydrosol into UV-protected sanitized bottles stored <15°C (natural pH 4.5–6.0).',
          'Cloudy or green-tinted oil signals residual water droplets or brass/iron corrosion — switch to 316L stainless and decant cleanly.'
        ],
        exerciseAr: 'قارن صافي العائد بإضافة مبيعات ماء الزهر/الورد (الهيدروسول) إلى حسابات الزيت الصافي.',
        exerciseEn: 'Model combined Essential Oil + bottled Floral Hydrosol revenue in your batch workbook.'
      },
      {
        id: 'eoil-m4',
        titleAr: 'التخزين في الزجاج الكهرماني، تحاليل الجودة وتثمين التفل المقطّر',
        titleEn: 'Amber Glass Aging, ISO Quality Checks & Spent Biomass Valorization',
        durationMin: 25,
        objectiveAr: 'تجهيز زيت عالي النقاء للتصدير وتحويل بقايا التقطير إلى علف معقم أو فرشة أو وقود.',
        objectiveEn: 'Standardize batch GC/density documentation and monetize steamed herbal residue on-farm.',
        keyPointsAr: [
          'أزل آخر قطرات الرطوبة العالقة بالزيت عبر الترقيد البارد 48 ساعة ثم عبّئ في زجاج كهرماني أو ألمنيوم مبطن بالإيبوكسي مملوء حتى العنق لمنع الأكسدة.',
          'احتفظ لكل دفعة برقم تشغيلة (Batch ID) وتاريخ القطف والكثافة النوعية؛ مشترو العطور والصيدلة يطلبون مطابقة الطراز الكيميائي (Chemotype) قبل التعاقد.',
          'القش المتبقي بعد التقطير معقم حرارياً بنسبة 100%؛ يباع مباشرة كركيزة ممتازة لزراعة فطر المحار أو يُجفف لصناعة البخور أو كوقود للغلاية.'
        ],
        keyPointsEn: [
          'Let oil settle cold 48h to drop micro-water droplets, then fill amber glass or epoxy-lined aluminum flasks to neck (zero air headspace).',
          'Log harvest location, distillation curve, and specific gravity per lot so cosmetic & pharma buyers verify purity easily.',
          'Steamed spent biomass is sterile and pathogen-free: ideal oyster mushroom substrate, dry bio-briquettes, or compost mulch.'
        ],
        exerciseAr: 'وثّق بيانات تشغيلة افتراضية كاملة: الوزن الأخضر، الوزن بعد التذبيل، مدة التقطير، اللترات الناتجة، والزجاجات المطلوبة.',
        exerciseEn: 'Complete a full batch production log covering wilted kg, oil yield %, hydrosol liters, and amber bottles needed.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يُفضّل تذبيل الأعشاب العطرية كإكليل الجبل والنعناع في الظل 18–24 ساعة قبل التقطير البخاري؟',
        questionEn: 'Why should hardy herbs like rosemary and mint be shade-wilted 18–24h prior to steam distillation?',
        optionsAr: ['لتبخر الماء الحر فيستوعب المقطر ضعف الكمية ويقل استهلاك الوقود ~30% دون ضياع الزيت', 'لحرق الورق قبل العصر', 'لإذابة الزيت في الشمس'],
        optionsEn: ['Sheds ~35% free water so still holds larger biomass batches and cuts fuel ~30% safely', 'Burns leaves', 'Melts oil in direct sun'],
        correctIndex: 0,
        explanationAr: 'التذبيل في الظل يتخلص من الرطوبة المائية غير المفيدة مع إبقاء الغدد الزيتية مغلقة، مما يضاعف إنتاج الشحنة.',
        explanationEn: 'Shade-wilting removes dead water weight while volatile oils stay locked inside trichomes until steamed.',
      },
      {
        questionAr: 'ماذا يحدث إذا انخفضت حرارة ماء التبريد في المكثف تحت 10°م أثناء تقطير النعناع الفلفلي؟',
        questionEn: 'What hazard occurs if condenser water runs too cold (<10°C) during peppermint steam distillation?',
        optionsAr: ['يتبلور المينثول ويتجمد داخل المواسير مسبباً انسداداً وارتفاعاً خطيراً في الضغط', 'يتضاعف إنتاج الهيدروسول الأحمر', 'يتحول الزيت إلى حليب'],
        optionsEn: ['High-menthol oil crystallizes solid inside condenser coils, blocking steam and spiking boiler pressure', 'Red hydrosol doubles', 'Oil turns into milk'],
        correctIndex: 0,
        explanationAr: 'النعناع غني بالمينثول الذي يتجمد حول 15–20°م، لذلك يُضبط مخرج المكثف دافئاً نسبياً (25–30°م) مقارنة بغيره.',
        explanationEn: 'Menthol solidifies easily when over-cooled; keeping peppermint condenser exit around 25–30°C prevents blockage.',
      },
      {
        questionAr: 'ما أفضل استخدام زراعي فوري للأعشاب المعصورة المتبقية بعد التقطير البخاري؟',
        questionEn: 'What makes spent herbs discharged from a steam still especially valuable for on-farm circularity?',
        optionsAr: ['خرجت معقمة بالبخار فتصلح فوراً لتربية فطر المحار أو ككمبوست خالٍ من الأعشاب الضارة', 'تحرق في المحركات البنزين', 'ترسب كملح طعام'],
        optionsEn: ['They are steam-sterilized and weed-free, making ideal oyster mushroom substrate or clean compost mulch', 'Used as gasoline', 'Sold as table salt'],
        correctIndex: 0,
        explanationAr: 'البخار يعقم الكتلة الحيوية تماماً من بذور الأعشاب والفطريات المنافسة، ما يخفض كلفة تعقيم ركيزة الفطر.',
        explanationEn: 'Thermal steam strips competing molds and weed seeds cleanly, ready for mushroom bags or boiler briquettes.',
      },
    ],
  },

  {
    iconId: 'agro_preserves',
    category: 'agro',
    emoji: '🍅',
    levelAr: 'مبتدئ ← مصنع غذائي تصديري',
    levelEn: 'Beginner → Export Agro-Preserves Pro',
    durationMinutes: 90,
    learnAnythingSlug: 'food-science',
    learnAnythingTitleEn: 'Solar Dehydration, 65° Brix Concentrates & Safe Lacto-Fermentation',
    titleAr: 'دورة حفظ وتثمين المحاصيل: التجفيف الشمسي، المربيات 65° بريكس والتخليل الآمن',
    titleEn: 'Complete Agro-Preservation: Solar Dehydration, 65° Brix Concentrates & HACCP Brining',
    summaryAr: 'تحويل فوائض التين والطماطم والمشمش والزيتون إلى منتجات تصديرية آمنة: فيزياء النشاط المائي (Aw <0.60)، نفق التجفيف (<14% رطوبة)، تركيز المربى لـ 65° بريكس، التخليل بالملح البحري (pH <4.0)، وسلامة HACCP ضد البوتولينيوم والأفلاتوكسين.',
    summaryEn: 'Convert seasonal surpluses into export-grade shelf-stable lines: water activity (<0.60 aw), solar tunnel drying (<14% moisture), 65° Brix refractometer jams, pH <4.0 lacto-olives & HACCP safety.',
    prerequisitesAr: ['استخدام ميزان إلكتروني ومقياس رفراكتوميتر (0–80° Brix) وشرائط pH', 'الالتزام بقواعد النظافة الغذائية HACCP'],
    prerequisitesEn: ['Handheld Brix refractometer (0–80°) and pH meter/strips', 'Basic kitchen HACCP cross-contamination hygiene'],
    conceptNodes: [
      { id: 'ap-1', labelAr: 'النشاط المائي والتجفيف الشمسي (<14%)', labelEn: 'Water Activity & Solar Tunnel (<14%)', tagAr: 'تجفيف', tagEn: 'Dehydration', learnAnythingTopic: 'food-science' },
      { id: 'ap-2', labelAr: 'تركيز 65° بريكس والوقاية من البكتين', labelEn: '65° Brix Refractometer & Pectin Gel', tagAr: 'مربى ودبس', tagEn: 'Concentrates', learnAnythingTopic: 'chemistry' },
      { id: 'ap-3', labelAr: 'التخليل اللبني 8–10% وpH <4.0', labelEn: '8–10% Brine & pH <4.0 Safety', tagAr: 'تخليل', tagEn: 'Fermentation', learnAnythingTopic: 'microbiology' },
      { id: 'ap-4', labelAr: 'اختبارات الصلاحية، التعبئة والربحية', labelEn: 'Vacuum Seal, Shelf-Life & ROI', tagAr: 'تصدير', tagEn: 'HACCP', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'pres-m1',
        titleAr: 'فيزياء التجفيف الشمسي غير المباشر وكسر النشاط المائي (Aw <0.60)',
        titleEn: 'Indirect Solar Tunnel Drying Physics & Water Activity Safety (Aw <0.60)',
        durationMin: 22,
        objectiveAr: 'تخفيض الرطوبة تحت 13–14% دون اسوداد أنزيمي أو تلوث حشري أو أفلاتوكسين.',
        objectiveEn: 'Dry figs, tomatoes, and apricots cleanly below 13–14% moisture without dust or UV loss.',
        keyPointsAr: [
          'النشاط المائي الآمن (<0.60 Aw، ما يعادل <13–14% رطوبة) يوقف كل البكتيريا والخمائر وفطريات الأفلاتوكسين؛ الفواكه الرطبة >18% تتعفن خلال أسابيع.',
          'السلق السريع بالبخار 2 دقيقة أو الغمر في حامض الليمون 1% (أو أسكوربيك 0.5%) يوقف أنزيمات الأكسدة ويحافظ على اللون الذهبي للمشمش والأحمر للطماطم.',
          'جفف داخل نفق شمسي غير مباشر بتدفق هواء مستمر عند 48–58°م مع صواني ستانلس 304 وشاش حشرات؛ ولا تعبئ المنتج أبداً قبل أن يبرد تماماً لدرجة الغرفة.'
        ],
        keyPointsEn: [
          'Target Aw <0.60 (≤13–14% residual moisture) to halt bacterial and aflatoxin mold growth completely.',
          'Pre-treat slices in 1% citric acid (or light steam blanching) to inactivate browning polyphenol oxidase.',
          'Dry at 48–58°C in screened indirect solar tunnels for vivid color; always cool completely before sealing bags.'
        ],
        exerciseAr: 'شغّل حاسبة المنتجات الفلاحية لمعرفة الصافي الجاف المتوقع من 100 كجم تين أو طماطم طازجة.',
        exerciseEn: 'Enter 100 kg fresh figs or tomatoes in Agro Preserves to estimate net dry export weight.'
      },
      {
        id: 'pres-m2',
        titleAr: 'هندسة المربيات ودبس التمر والربّ على مقياس 65° بريكس',
        titleEn: '65° Brix Jam Formulation, Natural Pectin Binding & Paste Concentration',
        durationMin: 22,
        objectiveAr: 'تحقيق قوام هلامي متوازن ودرجة حفظ طبيعية بعمر 24 شهراً دون مواد حافظة صناعية.',
        objectiveEn: 'Standardize every batch by refractometer and pH for reliable shelf-stable gelling.',
        keyPointsAr: [
          'المربى التجاري المتوازن يتطلب مثلث التثبيت: 63–65° بريكس سكريات ذائبة + حموضة pH 3.0–3.4 (بعصير الليمون) + بكتين طبيعي 0.8–1.2% ليتمسك الجيل.',
          'عند تركيز معجون الطماطم أو دبس التمر/الرمان، لا تغلِ بشدة طويلة بعد الوصول لـ 28–30° بريكس للطماطم أو 70° بريكس للدبس حتى لا يتكرمل الطعم ويسود.',
          'التعبئة الساخنة فوق 85°م في مرطبانات زجاجية معقمة مع إحكام الغطاء المعدني (Twist-Off) وقلبه 5 دقائق تطرد الأكسجين وتغنيك عن الباستور الحراري المرهق.'
        ],
        keyPointsEn: [
          'Pectin gelling strictly requires the triangle: 63–65° Brix soluble solids, pH 3.0–3.4, and natural pectin.',
          'Stop tomato paste concentration cleanly at 28–30° Brix (and date syrup at 70° Brix) to prevent dark caramel scorching.',
          'Hot-fill jars at ≥85°C, cap tightly with plastisol twist-off lids, and invert 5 minutes to pull a sanitary vacuum button seal.'
        ],
        exerciseAr: 'قارن تكلفة وإنتاجية تحويل 100 كجم طماطم إلى مجففة مقابل مركز معجون 28° بريكس.',
        exerciseEn: 'Compare net output value of 100 kg fresh tomatoes dried vs concentrated to 28° Brix paste.'
      },
      {
        id: 'pres-m3',
        titleAr: 'التخليل بالملح البحري (8–10%) وضمان الأمان ضد البوتولينيوم (pH <4.0)',
        titleEn: 'Sea-Salt Lacto-Fermentation (8–10% Brine) & Clostridium botulinum Safety',
        durationMin: 24,
        objectiveAr: 'تسيير تخمر لاكتيكي نظيف للزيتون والخضر مع منع تمام سموم البوتولينيوم والعفن السطحي.',
        objectiveEn: 'Achieve crisp probiotic acidity below pH 4.0 cleanly without mushy softening.',
        keyPointsAr: [
          'الماء المكلور أو المعالج باليود يقتل بكتيريا Lactobacillus؛ استعمل ماء بئر نظيفاً أو ماءً مغلياً ومبرداً مع ملح بحري نقي بدون يود بتركيز 8–10% (80–100 جم/لتر).',
          'قاعدة الأمان الميكروبي: يجب أن ينخفض pH المحلول خلال أسبوعين تحت 4.0 (ويُستحسن 3.6–3.8)؛ في الأصناف قليلة السكر كالجزر والزيتون أضف 1–2% سكر أو بادئ لبني لتسريع التحمض.',
          'أبقِ الثمار مغمورة 100% تحت سطح المحلول بثقل زجاجي/غذائي لمنع الخمائر الهوائية (Kahm Yeast) واغلق بسدادة مائية (Airlock) أو طبقة زيت زيتون بكر.'
        ],
        keyPointsEn: [
          'Avoid chlorinated tap water and iodized table salt; use 8–10% non-iodized sea salt in dechlorinated water.',
          'Microbial safety gate: pH must drop below 4.0 cleanly (target 3.6–3.8) to rule out Clostridium botulinum risk permanently.',
          'Keep olives and vegetables 100% submerged under weights with an airlock or EVOO surface barrier.'
        ],
        exerciseAr: 'استخدم الحاسبة لحساب جرامات الملح البحري وحامض الليمون اللازمة لبراميل 50 و100 كجم زيتون.',
        exerciseEn: 'Run Olive Pickling mode in Smart Calculator for 50 kg and 100 kg brine formulations.'
      },
      {
        id: 'pres-m4',
        titleAr: 'فحص العبوات، التغليف التصديري، التسعير وحساب هامش التثمين',
        titleEn: 'Packaging Barriers, Shelf-Life Validation & Agro Value-Add Economics',
        durationMin: 22,
        objectiveAr: 'رفع قيمة الطن الزراعي 3–5 مرات مقارنة ببيعه طازجاً وقت ذروة الموسم.',
        objectiveEn: 'Design retail-ready moisture/oxygen packaging and price processed SKUs for strong ROI.',
        keyPointsAr: [
          'للمجففات: عبّئ في أكياس متعددة الطبقات عالية الحاجز (PET/AL/PE) مع سحب الهواء أو شطف النيتروجين لحمايتها من عودة امتصاص الرطوبة (Re-hydration) وسوس التين.',
          'اتبع نظام التتبع اللوني ورقم التشغيلة: كل علبة مربى أو زيتون تُصان بتفقد غطاء الفراغ (عدم وجود طقطقة) واختبار عينة معيارية كل 3 أشهر.',
          'تحويل الطماطم أو التين الفائض وقت الوفرة (سعر مزرعة منخفض) إلى معجون 28° بريكس أو مجفف فاخر يحول خسارة الموسم إلى هامش ربح صافي 35–55% بعد خصم الزجاج والطاقة.'
        ],
        keyPointsEn: [
          'Pack dried fruits in moisture/oxygen barrier pouches (vacuum or N₂ flush) to block pantry moths and caking.',
          'Verify vacuum button depression on every cooled jar and store 1% retention samples per lot.',
          'Processing glut-season surplus yields 35–55% net margin uplift once glass jars, labels, and fuel are budgeted.'
        ],
        exerciseAr: 'أعدّ خطة تكلفة مبسطة لدفعة 500 مرطبان (تكلفة فاكهة + زجاج + غطاء + طاقة + ملصق) وحدد سعر التعادل.',
        exerciseEn: 'Build a unit-cost breakdown for 500 jars (raw crop + jar/lid + fuel + label) to lock retail pricing.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما نسبة الرطوبة النهائية الآمنة للخضر والفواكه المجففة لمنع نمو العفن وسموم الأفلاتوكسين؟',
        questionEn: 'What maximum moisture content guarantees mold and aflatoxin safety in dried figs and tomatoes?',
        optionsAr: ['أقل من 13–14% (نشاط مائي Aw <0.60)', '45% رطوبة', '75% رطوبة'],
        optionsEn: ['Below 13–14% moisture (Aw <0.60)', '45% moisture', '75% moisture'],
        correctIndex: 0,
        explanationAr: 'عند رطوبة >15–16% يرتفع النشاط المائي فتنتشر فطريات التخزين والسموم الفطرية داخل الأكياس المغلقة.',
        explanationEn: 'Above 15% moisture, water activity crosses the fungal threshold inside sealed pouches.',
      },
      {
        questionAr: 'ما درجة الحموضة الحرجة الواجب النزول تحتها في تخليل الزيتون والخضر بالمحلول الملحي لمنع تسمم البوتولينيوم؟',
        questionEn: 'Below which pH ceiling must lacto-fermented olives and pickled vegetables stabilize for microbiological safety?',
        optionsAr: ['pH أقل من 4.0 (والمثالي 3.6–3.8)', 'pH 7.0 متعادل تماماً', 'pH 9.5 قلوي'],
        optionsEn: ['Below pH 4.0 (ideally 3.6–3.8)', 'Neutral pH 7.0', 'Alkaline pH 9.5'],
        correctIndex: 0,
        explanationAr: 'بكتيريا Clostridium botulinum لا تنمو ولا تنتج سموماً نهائياً في أوساط حمضية تحت pH 4.2، والمثالي ≤3.8.',
        explanationEn: 'Acidification below pH 4.0 (especially 3.6–3.8) forms an ironclad barrier against Clostridium botulinum.',
      },
      {
        questionAr: 'في صناعة المربيات الطبيعية، ما هي درجة السكرية القياسية على الرفراكتوميتر لضمان الحفظ دون مواد حافظة؟',
        questionEn: 'Which refractometer sugar concentration (°Brix) naturally preserves artisan jams without chemical preservatives?',
        optionsAr: ['63–65° بريكس مع pH 3.0–3.4 وتعبئة ساخنة ≥85°م', '15° بريكس فقط', '95° بريكس محترق'],
        optionsEn: ['63–65° Brix paired with pH 3.0–3.4 and ≥85°C hot-fill', 'Only 15° Brix', 'Burnt 95° Brix'],
        correctIndex: 0,
        explanationAr: 'تركيز 65° بريكس يرفع الضغط الأسموزي ويربط الماء الحر تماماً مع البكتين والحموضة فلا ينمو ميكروب داخل المرطبان.',
        explanationEn: '63–65° Brix binds free water osmotically while pH 3.2 activates pectin gelling cleanly.',
      },
    ],
  },

  {
    iconId: 'feed_pelleting',
    category: 'agro',
    emoji: '🏭',
    levelAr: 'مبتدئ ← مدير خط تصنيع أعلاف',
    levelEn: 'Beginner → Commercial Feed Mill Pro',
    durationMinutes: 95,
    learnAnythingSlug: 'agricultural-engineering',
    learnAnythingTitleEn: 'Hammer Milling, Steam Pelleting, Anaerobic Silage & UMMB Formulation',
    titleAr: 'دورة هندسة الأعلاف المركزة: الجرش، الكبس البخاري، السيلاج وقوالب UMMB',
    titleEn: 'Complete Feed Mill Engineering: Particle Sizing, 80°C Pelleting, Silage & UMMB',
    summaryAr: 'منهجيّة إنشاء وإدارة وحدة أعلاف اقتصادية: تدرج حجم الجرش بالمليمترات حسب الحيوان، دقة الخلط والـ Micro-Ingredients، التبخير عند 78–82°م ومعدل المتانة PDI، التبريد العكسي، السيلاج اللاهوائي pH 4.0، وقوالب المولاس.',
    summaryEn: 'Build and operate a profitable on-farm feed unit: species-specific hammer-mill sizing, premix uniformity, 78–82°C steam conditioning, PDI durability, counter-flow cooling, pH 4.0 silage & UMMB blocks.',
    prerequisitesAr: ['القدرة على قراءة بطاقة التركيب العلفية (% البروتين والطاقة والرماد)', 'منع تلوث مخزن الخامات بالقوارض والرطوبة'],
    prerequisitesEn: ['Understanding Crude Protein, ME, and Ash percentages', 'Dry rodent-proof raw ingredient warehousing'],
    conceptNodes: [
      { id: 'fp-1', labelAr: 'الجرش (D50) ودقة الخلط المتجانس', labelEn: 'Milling Particle Size & Mixer CV', tagAr: 'تحضير', tagEn: 'Milling', learnAnythingTopic: 'engineering' },
      { id: 'fp-2', labelAr: 'التبخير 78–82°م ونسبة L/D للقالب', labelEn: '78–82°C Steam & Die L/D Ratio', tagAr: 'كبس', tagEn: 'Pelleting', learnAnythingTopic: 'physics' },
      { id: 'fp-3', labelAr: 'التبريد العكسي والسيلاج pH 4.0', labelEn: 'Cooling (<5% Fines) & Silage pH 4.0', tagAr: 'حفظ', tagEn: 'Storage', learnAnythingTopic: 'microbiology' },
      { id: 'fp-4', labelAr: 'قوالب المولاس UMMB وجدوى التكلفة', labelEn: 'UMMB Blocks & Feed Cost/Ton', tagAr: 'اقتصاد', tagEn: 'ROI', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'pellet-m1',
        titleAr: 'هندسة الجرش بالملم حسب النوع الحيواني واختبار كفاءة الخلّاط',
        titleEn: 'Species Particle Sizing (500–1200 µm) & Mixer Homogeneity Engineering',
        durationMin: 22,
        objectiveAr: 'رفع كفاءة الهضم بنسبة 8% ومنع فشل الحبيبات الناتج عن خشن أو نعومة مفرطة.',
        objectiveEn: 'Grind grains to species-optimal micron size and blend trace premixes uniformly.',
        keyPointsAr: [
          'اضبط غربال المجروشة (Hammer Mill): الدواجن اللاحمة والأسماك تحتاج جرشاً ناعماً (500–750 ميكرون / غربال 2–3 مم) لتماسك الحبة؛ أما المجترات والأرانب فتحتاج خشناً (1000–1500 ميكرون) لتحفيز الكرش.',
          'رتب التسلسل داخل الخلاط الرأسي أو الأفقي: أضف الكميات الكبيرة أولاً (ذرة وصويا)، ثم اخلط البريمكس والإنزيمات في 10 كجم نخالة كناقل (Premix Carrier) قبل إضافتها لضمان توزيع <10% تباين (CV).',
          'فحص الرطوبة الأولية للخامات (<12%) ووجود مضاد سموم فطرية ضروري قبل الكبس لحماية الكبد والكلى.'
        ],
        keyPointsEn: [
          'Match hammer-mill screen size: broilers & aquafeed need fine 2–3 mm grinds (500–750 µm) for water/pellet stability, while ruminants thrive on 4–6 mm coarse fiber.',
          'Premix trace vitamins/minerals into 10 kg carrier bran before loading the mixer so mixing CV stays <10%.',
          'Verify incoming grain moisture ≤12% before milling to prevent downstream pellet mold.'
        ],
        exerciseAr: 'راجع حجم حبيبة العلف المطلوب لثلاثة مشاريع بمزرعتك (بادئ تسمين 2 مم، نامي أرانب 4 مم، أسماك عائمة 3 مم).',
        exerciseEn: 'Match target grind micron size and die hole diameter across poultry, rabbit, and fish diets.'
      },
      {
        id: 'pellet-m2',
        titleAr: 'فيزياء التبخير (78–82°م)، اختيار القالب (Die L/D) ومؤشر المتانة PDI',
        titleEn: '78–82°C Steam Conditioning, Die Compression (L/D) & Pellet Durability Index',
        durationMin: 24,
        objectiveAr: 'إنتاج حبة صلبة لامعة متانة PDI >92% مع قتل السالمونيلا دون حرق اللايسين.',
        objectiveEn: 'Achieve >92% Pellet Durability Index while gelatinizing starch and killing Salmonella.',
        keyPointsAr: [
          'التبخير الجاف في المكيف (Conditioner) عند 78–82°م ورطوبة إجمالية 16–17% لمدة 30–45 ثانية يجلطن النشا الطبيعي ليلتحم العلف دون غراء صناعي.',
          'لا تتجاوز 85°م في علائق الدواجن وإلا تضرر اللايسين (تفاعل ميلارد) والإنزيمات؛ بينما علف الأسماك يحتاج 90–105°م (أو أكسترودر) لطول ثباته في الماء.',
          'أضف 1–1.5% زيت أو دبس ساخن داخل المكيف لتقليل تآكل الـ Ring Die، واختبر المتانة (PDI) بهز العلف والغربلة لضمان ناتج فتات <5%.'
        ],
        keyPointsEn: [
          'Apply dry saturated steam for 30–45s to hit 78–82°C at 16–17% moisture so natural starch binds tightly.',
          'Do not exceed 85°C for poultry/vitamins (avoids Maillard lysine damage), whereas sinking/floating aquafeed demands 90–105°C.',
          'Use 1–1.5% oil or molasses to lubricate die holes and confirm >92% PDI durability (<5% fines).'
        ],
        exerciseAr: 'جرّب حاسبة كبس الأعلاف على 1,000 كجم خام وأدخل حرارة 80°م لرؤية الصافي وتوصيات المتانة.',
        exerciseEn: 'Simulate a 1,000 kg batch at 80°C in the Feed Pelleting calculator to inspect die wear & conditioning alerts.'
      },
      {
        id: 'pellet-m3',
        titleAr: 'التبريد العكسي الإجباري وهندسة السيلاج اللاهوائي النظيف (pH 3.8–4.2)',
        titleEn: 'Mandatory Counter-Flow Cooling & Anaerobic Forage Silage (pH 3.8–4.2)',
        durationMin: 25,
        objectiveAr: 'منع تكثف بخار الماء داخل الأكياس وصناعة سيلاج ذرة أو برسيم عالي الاستساغة.',
        objectiveEn: 'Cool extruded pellets below +5°C over ambient and clamp oxygen-free silage rapidly.',
        keyPointsAr: [
          'أخطر غلطة في مصانع الأعلاف هي تعبئة المحببات ساخنة (>40°م)؛ يجب أن تمر 10–15 دقيقة في مبرد تيار معكوس (Counter-Flow Cooler) لتصل لـ +5°م فوق جو المخزن ورطوبة ≤12.5%.',
          'لصنع السيلاج: احصد الذرة عند 65% رطوبة (خط الحليب بنصف الحبة)، وافرم لطول 1.5–2 سم ثم ادكك جيداً على طبقات 15 سم لإخراج الهواء.',
          'رش دبس تمر/قصب مخفف (2–3% من الوزن) مع بكتيريا لاكتيك، ثم غطِّ بطبقتين بلاستيك UV وأوزان رملية لمنع دخول الهواء وحصول تعفن البيوتريك.'
        ],
        keyPointsEn: [
          'Always pass 80°C pellets through a counter-flow cooler for 10–15 min down to ambient +5°C and ≤12.5% moisture before bagging.',
          'Chop maize silage at 65% moisture (half-milk line) to 1.5–2 cm and pack in thin 15 cm compacted layers.',
          'Inoculate with 2–3% diluted molasses + Lactobacillus and seal double-layered airtight to hit pH 3.8–4.2 fast.'
        ],
        exerciseAr: 'شغّل حاسبة السيلاج على 10 أطنان ذرة خضراء لمعرفة حجم الكمر المطلوب وكمية المولاس.',
        exerciseEn: 'Calculate bunker volume and molasses inoculation rate for a 10-ton maize silage batch.'
      },
      {
        id: 'pellet-m4',
        titleAr: 'صناعة قوالب المولاس (UMMB) واقتصاديات التوفير العلفي بالمزرعة',
        titleEn: 'Urea-Molasses Mineral Blocks (UMMB) & On-Farm Feed Economics',
        durationMin: 24,
        objectiveAr: 'إنتاج مكمل بروتيني-معدني بطيء الإطلاق للمجترات وتخفيض تكلفة العلف الكلية 15–22%.',
        objectiveEn: 'Cast low-cost slow-release nitrogen blocks for dry forage and quantify feed mill payback.',
        keyPointsAr: [
          'الخلطة القياسية لقوالب UMMB (للمجترات فقط، ممنوعة عن الخيول والأرانب والدواجن!): 40% مولاس/دبس تمر + 25% نخالة قمح + 10% يوريا زراعية مذابة + 10% كلس/إسمنت أبيض + 5% ملح + 10% فوسفات ومعادن.',
          'تقدم قوالب UMMB للأبقار والأغنام فقط كملحق مع التبن والقش الجاف فتزيد هضم الألياف 20%؛ تحفظ بعيداً عن المطر حتى لا تذوب اليوريا وتسبب تسمماً!',
          'كبس العلف يقلل الهدر والانتقاء العلفي 6–10% ويحسن معامل التحويل، مما يسترد تكلفة مكبس 500 كجم/ساعة خلال 4–8 أشهر تشغيل للمزارع المتوسطة.'
        ],
        keyPointsEn: [
          'Standard UMMB formula (ruminants ONLY — strictly toxic to horses/rabbits/poultry!): 40% molasses + 25% wheat bran + 10% dissolved urea + 10% lime/cement binder + 5% salt + 10% minerals.',
          'Offer UMMB dry under roof alongside straw to boost fiber digestibility 20%; shield from rain so dissolved urea is never drunk.',
          'On-farm pelleting reduces feed wastage & selective sorting by 6–10%, paying back small mills within 4–8 months.'
        ],
        exerciseAr: 'استخرج في الحاسبة كميات اليوريا والمولاس والرابط لدفعة 100 كجم قوالب UMMB وتحقق من حدود الأمان.',
        exerciseEn: 'Select UMMB Blocks in Feed Pelleting to compute exact urea, molasses & binder quantities.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يُمنع تعبئة الأعلاف المحببة مباشرة في الأكياس وهي ساخنة بعد خروجها من المكبس؟',
        questionEn: 'Why must freshly extruded feed pellets NEVER be sealed into sacks while hot?',
        optionsAr: ['يتكثف البخار داخل الكيس وتنمو الفطريات السامة (الأفلاتوكسين) وتتكتل الحبيبات', 'يتغير لون الشوال للأزرق', 'لتقليل وزن الطن للنصف'],
        optionsEn: ['Residual steam condenses inside bags, triggering caking, mold growth and mycotoxins', 'Bags turn blue', 'Cuts ton weight in half'],
        correctIndex: 0,
        explanationAr: 'التبريد العكسي ينزل بالحرارة لـ +5°م فوق الجو ويخفض الرطوبة لـ ≤12.5% فيضمن خزناً آمناً لشهور.',
        explanationEn: 'Counter-flow cooling drops pellet temperature and moisture safely to ≤12.5% before bagging.',
      },
      {
        questionAr: 'ما درجة الحموضة (pH) والرائحة الدالة على نجاح تخمير سيلاج الذرة للأبقار والأغنام؟',
        questionEn: 'Which pH and smell confirm successful anaerobic maize silage fermentation?',
        optionsAr: ['pH 3.8–4.2 مع رائحة خل/فاكهة نظيفة بدون عفن أو نشادر', 'pH 7.8 ورائحة زبدة فاسدة لزجة', 'pH 9.2 جاف تماماً كالرماد'],
        optionsEn: ['pH 3.8–4.2 with clean tangy fruit/vinegar aroma and zero rancid ammonia', 'pH 7.8 slimy rotten odor', 'pH 9.2 dry ash'],
        correctIndex: 0,
        explanationAr: 'النزول السريع لـ pH 4.0 بفضل بكتيريا اللاكتيك يوقف بكتيريا الكلوستريديا المسببة لتعفن البروتين.',
        explanationEn: 'Acidic pH 3.8–4.2 locks out clostridial spoilage and protects digestible forage protein.',
      },
      {
        questionAr: 'ما التحذير الحرج عند استخدام قوالب المولاس واليوريا (UMMB) في المزرعة؟',
        questionEn: 'What critical safety precaution applies when feeding Urea-Molasses Mineral Blocks (UMMB)?',
        optionsAr: ['مخصصة للمجترات الكبيرة/الصغيرة فقط بعد تعود الكرش وتُحفظ بعيداً عن المطر؛ وتُمنع عن الخيول والدواجن', 'تُخلط بالماء لتشربها الخيول والكتاكيت', 'تُذاب وتُرش كسماد ورقي على الطماطم'],
        optionsEn: ['Strictly for adapted ruminants only under rain-proof shelter; never give to horses, rabbits or poultry', 'Dissolve for horses & chicks to drink', 'Foliar spray on tomatoes'],
        correctIndex: 0,
        explanationAr: 'الخيول والدواجن لا تملك بكتيريا كرش تحول اليوريا لبروتين فتتسمم فوراً، كما أن ذوبان القالب بالمطر يرفع جرعة اليوريا السائلة للحد القاتل.',
        explanationEn: 'Non-ruminants cannot detoxify urea and puddle water over dissolved blocks causes acute ammonia toxicity even in cattle.',
      },
    ],
  },

  {
    iconId: 'bee_products',
    category: 'agro',
    emoji: '💎',
    levelAr: 'مبتدئ ← خبير منتجات النحل العلاجية',
    levelEn: 'Beginner → Apitherapy & Hive Products Pro',
    durationMinutes: 95,
    learnAnythingSlug: 'apiculture',
    learnAnythingTitleEn: 'Propolis Extractions, Royal Jelly Cold-Chain, Pollen & Beeswax Refining',
    titleAr: 'دورة تثمين منتجات الخلية: العكبر، غذاء الملكات، اللقاح والشمع (مضاعفة ربح المنحل)',
    titleEn: 'Complete Hive Value-Addition: Propolis Tinctures, Royal Jelly, Pollen & Beeswax',
    summaryAr: 'حوّل المنحل من بيع العسل فقط إلى مصنع منتجات علاجية وتجميلية بربحية 5x: حصاد العكبر بالتجميد وصبغة 25%، تقنية إنتاج غذاء الملكات (دورة 72 ساعة وسلسلة <4°م / فحص 10-HDA)، مصائد اللقاح وتجفيف ≤40°م، وتصفية الشمع البكر.',
    summaryEn: 'Multiply apiary revenue 5x beyond bulk honey: food-grade propolis grid harvesting & 25% tinctures, 72h royal jelly grafting & 0–4°C cold chain, ≤40°C pollen dehydration & capping beeswax refining.',
    prerequisitesAr: ['تنظيم خلايا قوية مكونة من 8–10 إطارات نحل سليمة من الفاروا', 'الالتزام بتعقيم الزجاج الكهرماني وسلسلة التبريد المستمرة'],
    prerequisitesEn: ['Strong healthy 8–10 frame colonies under Varroa control', 'Strict dark glass hygiene and cold-chain discipline'],
    conceptNodes: [
      { id: 'bp-1', labelAr: 'العكبر: الشبكة والتجميد وصبغة 25%', labelEn: 'Propolis Traps, Freeze & 25% Tincture', tagAr: 'عكبر', tagEn: 'Propolis', learnAnythingTopic: 'chemistry' },
      { id: 'bp-2', labelAr: 'تربية الملكات وحصاد الـ 72 ساعة (<4°م)', labelEn: '72h Royal Jelly & 0–4°C Cold Chain', tagAr: 'ملكات', tagEn: 'Royal Jelly', learnAnythingTopic: 'biology' },
      { id: 'bp-3', labelAr: 'مصائد اللقاح وتجفيف ≤40°م (<8%)', labelEn: 'Pollen Trapping & ≤40°C (<8%) Dry', tagAr: 'لقاح', tagEn: 'Pollen', learnAnythingTopic: 'food-science' },
      { id: 'bp-4', labelAr: 'تصفية الشمع البكر وتسعير Apitherapy', labelEn: '65°C Capping Wax & Apitherapy ROI', tagAr: 'شمع وجدوى', tagEn: 'Economics', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'beeprod-m1',
        titleAr: 'العكبر (البروبوليس): الحصاد النظيف بالشبكة وتحضير المستخلص 25%',
        titleEn: 'Clean Screen Harvesting of Propolis & 25% Bio-Active Tincture Extraction',
        durationMin: 24,
        objectiveAr: 'إنتاج عكبر صافي بدون شوائب خشبية أو رصاص وتحضير صبغات كحولية ومائية قياسية.',
        objectiveEn: 'Harvest debris-free propolis off food-grade grids and filter sparkling amber tinctures.',
        keyPointsAr: [
          'امنع تماماً كشط العكبر من إطارات مدهونة بطلاء كيميائي أو معالجات كيماوية سابقة؛ استخدم حصراً شبكات بلاستيكية غذائية مرنة فوق الإطارات في الخريف والربيع.',
          'جمّد الشبكات في الفريزر (-18°م) لمدة 4 ساعات ثم اثنها فيسقط العكبر هشا نقياً كالزجاج بعيداً عن الخشب والشمع.',
          'للصبغة القياسية 25%: اطحن العكبر المثلج ناعماً وانقع 250 جم في 1 لتر كحول غذائي 70° (وليس 96° لأن 70° يذيب المركبات القطبية والراتنجية معاً) مدة 30 يوماً مع الرج اليومي ثم التبريد والترشيح.'
        ],
        keyPointsEn: [
          'Never scrape painted wood propolis contaminated with hive treatments; place flexible food-grade propolis traps on top bars.',
          'Freeze filled traps at -18°C for 4h and flex cleanly so brittle resin shatters off wax-free.',
          'Macerate 250 g chilled ground propolis in 1 L 70% food ethanol (extracts both flavonoids and resins better than 96%) for 30 days, then chill & paper-filter.'
        ],
        exerciseAr: 'أدخل وزن دفعة العكبر في الحاسبة لمعرفة حجم الكحول 70° المطلوب وعدد عبوات القطارة 30 مل.',
        exerciseEn: 'Enter propolis grams in the calculator to determine 70% ethanol solvent and 30 mL dropper bottle output.'
      },
      {
        id: 'beeprod-m2',
        titleAr: 'إنتاج غذاء الملكات التجاري: التطعيم ودورة 72 ساعة وسلسلة التبريد 0–4°م',
        titleEn: 'Commercial Royal Jelly Production: 72-Hour Cycle & Unbroken 0–4°C Cold Chain',
        durationMin: 24,
        objectiveAr: 'إنتاج 40–60 جم/خلية أسبوعياً غني بحمض 10-HDA دون أكسدة إنزيمية.',
        objectiveEn: 'Optimize grafting yield and preserve heat-labile royalactin & 10-HDA fatty acids.',
        keyPointsAr: [
          'انقل يرقات بعمر 18–24 ساعة إلى كؤوس بلاستيكية على براويز تربية في طائفة مزدحمة يتيّمت أو فُصلت بحاجز ملكات (نظام Cloake Board) مع توفر غزير لحبوب اللقاح.',
          'الذروة القصوى لحجم وجودة الغذاء الملكي هي الساعة 72 تماماً بعد التطعيم؛ اسحبه بملعقة غير معدنية أو مضخة شفط زجاجية (تجنب النحاس والحديد لأنها تؤكسده).',
          'ضعه فوراً داخل المنحل في براد محمول (0–4°م) بقوارير داكنة، وللبيع خارج الثلاجة امزجه فوراً في عسل خام صافي بنسبة 2–3%.'
        ],
        keyPointsEn: [
          'Graft 18–24h larvae into nurse-rich queenless finishers well supplied with fresh pollen.',
          'Harvest strictly at 72h using wooden/silicone spatulas or glass vacuum tips (metals degrade enzymes).',
          'Chill immediately on-site to 0–4°C in amber vials (shelf life 6 months chilled / 2 years frozen at -18°C), or blend 2–3% into raw honey.'
        ],
        exerciseAr: 'احسب في الحاسبة عائد غذاء الملكات لـ 10 خلايا وكمية العسل اللازمة لمزيج العسل الملكي 2.5%.',
        exerciseEn: 'Model 10-hive royal jelly output and calculate honey blend ratios inside the Royal Jelly tab.'
      },
      {
        id: 'beeprod-m3',
        titleAr: 'إدارة مصائد حبوب اللقاح وتجفيفها تحت 40°م (كسر حاجز 8% رطوبة)',
        titleEn: 'Pollen Trap Rotation & Nutrient-Safe Drying Below 40°C (<8% Moisture)',
        durationMin: 24,
        objectiveAr: 'جمع لقاح نقي خالٍ من تلوث الطين والرطوبة دون إضعاف حضنة النحل.',
        objectiveEn: 'Harvest high-antioxidant bee pollen hygienically without starving nurse brood.',
        keyPointsAr: [
          'لا تترك مصيدة حبوب اللقاح مفعّلة طوال الأسبوع فتضعف الحضنة؛ فعّلها 3 أيام وأرح الخلية 4–7 أيام أو استخدم مصائد تترك 30–40% مرور حر.',
          'أفرغ درج المصيدة كل مساء خلال الربيع الرطب لأن اللقاح الطازج (25% رطوبة) يتعفن بخمائر وميكوتوكسينات خلال 24 ساعة فقط.',
          'جففه فوراً في مجفف هواء دافئ مظلم عند 38–40°م لمدة 12–18 ساعة حتى رطوبة <8%، ثم فرّغه بالتذرية الهوائية من قشور النحل واخزنه بـ -18°م أو عبوات مفرغة.'
        ],
        keyPointsEn: [
          'Rotate traps 3 days ON / 4–7 days OFF (or use 60%-capture traps) so brood nutrition never crashes.',
          'Empty pollen drawers every evening; fresh 25% moisture pollen ferments or molds within 24 hours.',
          'Dry inside a dark fan dehydrator strictly at 38–40°C until ≤8% moisture, winnow light debris, and freeze/vacuum-seal.'
        ],
        exerciseAr: 'راجع جدول تشغيل مصائد اللقاح وجرب وزن 50 كجم لقاح طازج في الحاسبة لحساب الصافي الجاف.',
        exerciseEn: 'Test 50 kg fresh pollen input to compute dry weight loss and vacuum pouch sizing.'
      },
      {
        id: 'beeprod-m4',
        titleAr: 'تنقية الشمع البكر (أغطية العيون)، شمع الأساس والتسويق العلاجي',
        titleEn: 'Capping Beeswax Refining (65°C), Foundation Sheets & Apitherapy Economics',
        durationMin: 23,
        objectiveAr: 'عزل أنقى شمع طبي للتجميل وتجنب تلوثه بمبيدات الفاروا ومضاعفة دخل الخلية.',
        objectiveEn: 'Refine white virgin capping wax for cosmetics and structure high-margin apitherapy bundles.',
        keyPointsAr: [
          'استخلص شمع الأغطية البيضاء (Capping Wax) لمستحضرات التجميل والبلسم لأنه خالٍ تقريباً من تراكمات الدهون ومبيدات الفاروا بعكس أقراص الحضنة القديمة الداكنة.',
          'أذب الشمع دائماً في حمام مائي بوعاء ستانلس عند 63–68°م مع ماء مطر أو مقطر؛ الغلي المباشر أو استخدام الحديد يسود الشمع ويفقده رائحة العسل.',
          'اقتصادياً: خلية قوية تنتج سنوياً 25 كجم عسل فقط، أو بدمج 2 كجم لقاح + 150 جم عكبر + 80 جم غذاء ملكات + 0.5 كجم شمع يتضاعف إجمالي ربح الخلية 3.5 إلى 5 مرات.'
        ],
        keyPointsEn: [
          'Reserve pure white capping wax for skin balms and candles; old brood comb accumulates lipophilic miticides.',
          'Render wax slowly at 63–68°C in soft rainwater/distilled stainless water baths (never iron or open flame).',
          'Adding 2 kg pollen, 150 g propolis, 80 g royal jelly & 0.5 kg wax lifts annual per-hive revenue 3.5x–5x over bulk honey.'
        ],
        exerciseAr: 'صمم باقة منتجات خلية متكاملة (عسل + لقاح + قطارة عكبر + بلسم شمع) واحسب هامش الربح للمنحل.',
        exerciseEn: 'Compare revenue per hive from bulk honey vs an Apitherapy bundle (honey + pollen + propolis + balm).'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الحرارة القصوى لتجفيف حبوب اللقاح الطازجة وما نسبة الرطوبة النهائية الآمنة؟',
        questionEn: 'What are the maximum safe drying temperature and target residual moisture for fresh bee pollen?',
        optionsAr: ['38–40°م في الظل الهوائي حتى رطوبة أقل من 8%', '85°م على حرارة 40% رطوبة', 'نشره تحت شمس الظهيرة ليومين'],
        optionsEn: ['38–40°C dark warm airflow down below 8% moisture', '85°C to 40% moisture', 'Direct scorching sun'],
        correctIndex: 0,
        explanationAr: 'الحرارة فوق 42°م والضوء يتلفان الفيتامينات والإنزيمات والألوان، بينما الرطوبة فوق 8% تعرّض اللقاح للعفن.',
        explanationEn: 'Temperatures >42°C and UV destroy antioxidants and vitamins while >8% moisture risks storage mold.',
      },
      {
        questionAr: 'متى يتم حصاد غذاء الملكات لتحقيق التوازن الذهبي بين أعلى وزن ونقاء الأحماض الفعالة، وبأي أداة؟',
        questionEn: 'At what exact hour post-grafting is royal jelly harvested, and what contact material is safe?',
        optionsAr: ['بعد 72 ساعة بأداة خشبية أو زجاجية/بلاستيك غذائي مع التبريد الفوري عند 0–4°م', 'بعد 14 يوماً بملعقة حديدية', 'بعد ساعتين في حرارة الغرفة'],
        optionsEn: ['Strictly at 72h using non-reactive wood, glass or silicone tools with immediate 0–4°C chilling', 'At 14 days with iron spoons', 'After 2h at ambient'],
        correctIndex: 0,
        explanationAr: 'تبلغ كمية الغذاء ذروتها عند 72 ساعة قبل تكوين الشرنقة، والمعادن كالحديد والنحاس تؤكسد حموضته العالية.',
        explanationEn: 'Volume peaks at 72h; iron/copper reacts with acidic royal jelly while immediate 0–4°C chilling saves 10-HDA.',
      },
      {
        questionAr: 'لماذا يُفضّل كحول 70° على كحول 96° عند استخلاص صبغة العكبر القياسية؟',
        questionEn: 'Why is 70% neutral ethanol preferred over 96% pure alcohol for standard propolis maceration?',
        optionsAr: ['لأن وجود 30% ماء مع الإيثانول يستخلص الفلافونويدات القابلة للماء والراتنجات الزيتية معاً', 'لأن الكحول 70° يجمد العكبر', 'لتغيير لون الصبغة للأخضر'],
        optionsEn: ['30% water + 70% ethanol extracts both water-soluble flavonoids/phenolics and lipid resins cleanly', '70% freezes propolis', 'Dyes liquid green'],
        correctIndex: 0,
        explanationAr: 'العكبر يحتوي على مركبات راتنجية غير قطبية وأخرى فينولية قطبية، ونسبة 70° تحقق أعلى طيف استخلاص حيوي.',
        explanationEn: '70% ethanol offers the optimal polarity balance to extract both resins and phenolic acids.',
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
    levelAr: 'مبتدئ ← صانع عطور حرفي محترف',
    levelEn: 'Beginner → Botanical Perfumer Pro',
    durationMinutes: 95,
    learnAnythingSlug: 'perfumery',
    learnAnythingTitleEn: 'Natural Perfumery Accord Design, Maceration, Winterization & IFRA',
    titleAr: 'دورة صناعة العطور النباتية الاحترافية: الهرم العطري، التعتيق والامتثال لمعايير IFRA',
    titleEn: 'Complete Botanical Perfumery: Accords, Maceration, Chill-Filtering & IFRA Safety',
    summaryAr: 'حوّل الزيوت العطرية وماء الورد والزهر المقطّر بالمزرعة إلى علامة عطور فاخرة آمنة: الوزن المعملي الدقيق (W/W)، هندسة الهرم العطري (20/50/30)، الفارق بين EDP والزيتي الخالي من الكحول، التعتيق 21 يوماً والترشيح البارد (0–4°م)، وحدود IFRA الجلدية.',
    summaryEn: 'Build an IFRA-compliant botanical fragrance house: gravimetric W/W formulation (0.01 g), 20/50/30 olfactory accord architecture, 96° ethanol EDP vs 35% jojoba attars, 21–30d cold maceration & chill winterization.',
    prerequisitesAr: ['ميزان معملي رقمي بدقة 0.01 جم وماصات زجاجية معقمة', 'معرفة أساسية بنواتج المقطرة من الزيوت العطرية والهيدروسول'],
    prerequisitesEn: ['0.01 g digital scale and clean glass pipettes', 'Understanding essential oils vs floral hydrosols'],
    conceptNodes: [
      { id: 'pf-1', labelAr: 'الهرم العطري والتركيب الوزني W/W', labelEn: '20/50/30 Pyramid & W/W Gravity', tagAr: 'توليف', tagEn: 'Accord', learnAnythingTopic: 'chemistry' },
      { id: 'pf-2', labelAr: 'EDP (20%) vs المسك الزيتي والهيدروسول', labelEn: '96° EDP vs 35% Jojoba & Mist', tagAr: 'تركيز', tagEn: 'Strength', learnAnythingTopic: 'formulation' },
      { id: 'pf-3', labelAr: 'التعتيق 21 يوماً والترشيح (0–4°م)', labelEn: '21d Maceration & 0–4°C Filter', tagAr: 'تعتيق', tagEn: 'Maturation', learnAnythingTopic: 'physics' },
      { id: 'pf-4', labelAr: 'حدود الأمان الجلدية IFRA والتكلفة', labelEn: 'IFRA Limits & Luxury Unit ROI', tagAr: 'أمان وجدوى', tagEn: 'IFRA', learnAnythingTopic: 'safety' },
    ],
    modules: [
      {
        id: 'perf-m1',
        titleAr: 'هندسة الهرم العطري (20% مقدمة، 50% قلب، 30% قاعدة) والوزن الدقيق W/W',
        titleEn: 'Olfactory Pyramid Architecture (20/50/30) & Precision Gravimetric Weighing',
        durationMin: 24,
        objectiveAr: 'بناء عطر متدرج التبخر يدوم 6–10 ساعات على الجلد بالوزن الكتلي المنضبط.',
        objectiveEn: 'Design balanced fragrance volatility curves by exact gram mass rather than imprecise drop counts.',
        keyPointsAr: [
          'يُحظر في العطور الاحترافية القياس بالقطرات لاختلاف كثافة ولزوجة الزيوت؛ زن كل مكون بالجرام (0.01 جم) واكتب التركيبة بالنسب المئوية وزناً إلى وزن (W/W).',
          'ابني الهرم عكسياً في وعاء المرجع: 30% قاعدة مثبتة عالية الوزن الجزيئي (لبان، صندل، أرز أطلسي، باتشولي، نجيل الهند) أولاً، ثم 50% قلب (ورد دمشقي، زهر برتقال، خزامى، ياسمين)، ثم 20% مقدمة فواحة (برغموت، ليمون، نعناع).',
          'أضف مثبتات نباتية طبيعية كـ راتنج البنزوين (1–2%) أو أمبروكسان نباتي/مرّ مكي لحبس النوتات الزهرية وإطالة الثبات لساعات إضافية.'
        ],
        keyPointsEn: [
          'Professional perfumery always formulates by mass (0.01 g W/W), never imprecise drops across varying oil densities.',
          'Build upward: 30% heavy fixative Base (Atlas cedar, sandalwood, frankincense, vetiver, patchouli), 50% floral/herbal Heart, 20% volatile Top citrus.',
          'Anchor delicate flowers with 1–2% natural resinous benzoin or labdanum tincture to boost skin longevity.'
        ],
        exerciseAr: 'شغّل حاسبة صناعة العطور لدفعة 1,000 مل (20 عبوة × 50 مل) لمراجعة أوزان القاعدة والقلب والمقدمة.',
        exerciseEn: 'Test a 1,000 mL batch inside Botanical Perfumery to inspect exact Base/Heart/Top weights.'
      },
      {
        id: 'perf-m2',
        titleAr: 'تركيزات EDP الكحولي، العطور الزيتية الخالية من الكحول، ومعطرات الهيدروسول',
        titleEn: '96° Ethanol EDP vs Alcohol-Free Jojoba Attars & Hydrosol Linen Mists',
        durationMin: 22,
        objectiveAr: 'تنويع خط الإنتاج لتناسب كل فئات المستهلكين وتثمين ماء الزهر والورد.',
        objectiveEn: 'Formulate high-projection sprays, skin-gentle roll-on attars, and refreshing botanical hydrosol mists.',
        keyPointsAr: [
          'ماء العطر الفاخر (EDP): 18–22% خلاصة عطرية في كحول نباتي نقي 96° (عالي النقاء بلا رائحة ميثيل) مع 3–5% ماء مقطر فقط لتعديل الفوحان.',
          'العطر الزيتي / المسك الخالي من الكحول (Attar): 30–35% خلاصة نباتية في زيت جوجوبا بكر عديم الرائحة + 1.5% فيتامين E لمنع التزنخ؛ يعطي ثباتاً أطول وفوحاناً حميمياً.',
          'تثمين الهيدروسول: صمم معطر جسم ومنسوجات بدمج 30% هيدروسول ورد/زهر مقطر + 6% خلاصة عطرية + 64% كحول خفيف أو مذيب نباتي.'
        ],
        keyPointsEn: [
          'Eau de Parfum (EDP) standardizes at 18–22% fragrance oil inside deodorized 96° neutral grain ethanol plus 3–5% distilled water.',
          'Alcohol-free oil attars use 30–35% oil blend in non-oxidizing golden jojoba + 1.5% Vitamin E for gentle long wear.',
          'Upcycle floral hydrosols at 30% inside sparkling summer colognes and natural linen sprays.'
        ],
        exerciseAr: 'بدّل وضع الحساب في الأداة بين EDP كحولي وعطر زيتي 35% لمعرفة فارق استهلاك الزيوت والمذيبات.',
        exerciseEn: 'Compare 20% EDP Ethanol vs 35% Jojoba Attar material requirements inside the calculator.'
      },
      {
        id: 'perf-m3',
        titleAr: 'كيمياء التعتيق المظلم (21–30 يوماً) والتبريد الترشيحي (Winterization 0–4°م)',
        titleEn: 'Dark Maceration Maturation (21–30d) & Cold Winterization (0–4°C)',
        durationMin: 24,
        objectiveAr: 'إذابة النوتات بعمق وتنقية الشموع النباتية للحصول على عطر بلوري دائم الصفاء.',
        objectiveEn: 'Round off sharp aldehyde/ethanol edges and precipitate waxes for sparkling shelf clarity.',
        keyPointsAr: [
          'أخلط الزيوت العطرية المركزة أولاً واتركها 48 ساعة في قارورة داكنة تتجانس، ثم أضف الكحول 96° بالتدريج واترك المزيج في الظلام على 12–16°م لمدة 21–30 يوماً.',
          'بعد التعتيق، برّد المحلول 48 ساعة عند 0–4°م (تشتية / Winterization) ثم رشّحه بورق ترشيح معملي بارد لفصل الشمع والراتنجات الثقيلة التي تسبب العكارة.',
          'لا تحفظ العطور في البلاستيك أبداً؛ الزيوت تذيب الملدنات فتغيّر الرائحة خلال أسابيع.'
        ],
        keyPointsEn: [
          'Pre-blend pure concentrate 48h in dark glass, dilute into 96° ethanol, and mature airtight at 12–16°C for 21–30 days.',
          'Chill matured juice 48h at 0–4°C and paper-filter cold to drop insoluble natural plant waxes cleanly.',
          'Never store concentrated perfume juice in plastics; terpenes leach phthalates rapidly.'
        ],
        exerciseAr: 'أدخل حرارة التعتيق 14°م في الحاسبة وسجل جدول التصفية البارد قبل التعبئة.',
        exerciseEn: 'Log a 21-day maturation + 48h chill-filtration schedule inside your perfume batch card.'
      },
      {
        id: 'perf-m4',
        titleAr: 'ضوابط السلامة الجلدية (IFRA) للمحسسات والشمس واقتصاديات العبوة',
        titleEn: 'IFRA Phototoxicity/Allergen Safety Caps & Artisan Fragrance Unit ROI',
        durationMin: 25,
        objectiveAr: 'ضمان أمان المنتج 100% من التحسس الضوئي والجلدي وتحقيق هامش ربحي مرتفع.',
        objectiveEn: 'Respect strict IFRA maximum usage limits on citrus/clove/cinnamon and optimize glass packaging costs.',
        keyPointsAr: [
          'التزم بحدود الجمعية الدولية للعطور (IFRA Cat. 4): زيت البرغموت المعصور على البارد محدود بـ 0.4% فقط في المنتج النهائي لأنه يسبب تصبغات شمسية (الفوروكومارين) — استعمل البرغموت FCF أو المقطر بالبخار.',
          'زيوت القرفة اللحاء والقرنفل (الأوجينول) والياسمين لها سقوف صارمة (0.05–0.7%) لتجنب حساسية التلامس الجلدي.',
          'زجاجات العطر الفاخرة (50 مل + بخاخ كبس Crimp) ترفع القيمة السوقية 10–15 ضعفاً فوق تكلفة الزيت والكحول، مع إبقاء تكلفة الإنتاج عادة بين 15–22% فقط من سعر التجزئة.'
        ],
        keyPointsEn: [
          'Enforce IFRA Category 4 safety limits strictly: cold-pressed bergamot caps at ~0.4% final product unless bergapten-free (FCF) or steam-distilled.',
          'Cap eugenol/cinnamaldehyde/oakmoss tightly (0.05–0.7%) and declare natural allergens (limonene, linalool, geraniol) on labels.',
          'Raw concentrate + alcohol usually accounts for only 15–22% of retail price, offering exceptional value-add for farm distilleries.'
        ],
        exerciseAr: 'تحقق من نسبة كل زيت أساسي في تركيبتك النهائية للتأكد من خلوها من التجاوز الشمسي (IFRA).',
        exerciseEn: 'Audit final % concentration of every essential oil in a 50 mL bottle against IFRA Category 4 caps.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الهدف الرئيسي من تبريد العطر الكحولي عند 0–4°م لمدة 48 ساعة ثم ترشيحه قبل التعبئة؟',
        questionEn: 'Why is an alcohol-based botanical perfume chilled at 0–4°C for 48h before filtration?',
        optionsAr: ['لترسيب الشموع والدهون الثقيلة للزيوت النباتية ومنع تعكر العطر لاحقاً في الزجاجات', 'لغليان الكحول وإزالته', 'لتغيير لون العطر للأخضر'],
        optionsEn: ['To precipitate natural plant waxes cleanly so retail bottles never cloud up', 'To boil away ethanol', 'To tint perfume green'],
        correctIndex: 0,
        explanationAr: 'عملية التشتية (Winterization) تجمد الشموع الطبيعية غير الذائبة في البرد فيمسكها ورق الترشيح ويبقى العطر بلورياً رائقاً.',
        explanationEn: 'Cold winterization crystallizes insoluble botanical waxes so paper filtration leaves liquid crystal-clear.',
      },
      {
        questionAr: 'ما الخطر الصحي عند تجاوز نسبة زيت البرغموت المعصور على البارد (~0.4%) في عطور الجسم؟',
        questionEn: 'What dermal risk arises when exceeding IFRA limits (~0.4%) for cold-pressed bergamot peel oil?',
        optionsAr: ['تحسس ضوئي وحروق/تصبغات شمسية شديدة بسبب مركبات الفوروكومارين (البرغابتين)', 'انخفاض حرارة الزجاجة', 'تبخر العطر خلال ثانيتين'],
        optionsEn: ['Severe phototoxicity and UV skin pigmentation caused by furocoumarins (bergapten)', 'Freezing glass bottle', 'Instant odor disappearance'],
        correctIndex: 0,
        explanationAr: 'معيار IFRA يشترط استخدام برغموت منزوع الفوروكومارين (FCF) أو الالتزام بالحد الأقصى الآمن لحماية الجلد.',
        explanationEn: 'IFRA requires FCF (bergapten-free) or steam-distilled citrus oils to eliminate sunburn/hyperpigmentation reactions.',
      },
      {
        questionAr: 'في الهرم العطري الاحترافي، ما هي النسب الكلاسيكية التقريبية لخلاصة العطر (المقدمة : القلب : القاعدة)؟',
        questionEn: 'In a classical balanced botanical perfume concentrate, what are the proportions of Top : Heart : Base notes?',
        optionsAr: ['مقدمة 20% : قلب 50% : قاعدة مثبتة 30%', 'مقدمة 90% : قلب 10% : قاعدة 0%', 'مقدمة 5% : قلب 5% : قاعدة 90% ماء'],
        optionsEn: ['20% Top : 50% Heart : 30% fixative Base', '90% Top : 10% Heart : 0% Base', '5% Top : 5% Heart : 90% water'],
        correctIndex: 0,
        explanationAr: 'هذا التوزيع يمنح إشراقة أولية منعشة ثم قلباً زهرياً/عشبياً غنياً مع ثبات ساعات طويلة على القاعدة.',
        explanationEn: '20/50/30 delivers an inviting opening lift, a rounded floral heart, and sustained base longevity.',
      },
    ],
  },

  {
    iconId: 'natural_soap_cosmetics',
    category: 'agro',
    emoji: '🧼',
    levelAr: 'مبتدئ ← مصنع صابون حرفي معتمد',
    levelEn: 'Beginner → Certified Artisan Soapmaker',
    durationMinutes: 95,
    learnAnythingSlug: 'soapmaking',
    learnAnythingTitleEn: 'Cold/Hot Process Saponification, SAP Chemistry, Milk Soaps & Safety',
    titleAr: 'دورة صناعة الصابون الطبيعي والتجميل الفلاحي (كيمياء التصبن NaOH/KOH)',
    titleEn: 'Complete Natural Soap & Skincare: SAP Math, Goat Milk Bars, Beldi Paste & Curing',
    summaryAr: 'منهج علمي كامل لإنتاج صابون وتجميل آمنين: حساب معامل التصبن SAP لكل زيت، السوبرفات 5–7% وتوازن الصلابة/الرغوة، تقنية حليب الماعز والناقة المثلج، الصابون الأسود (KOH) وبلسم شمع النحل، التعتيق 4–6 أسابيع وفحص pH والربحية.',
    summaryEn: 'Master lipid saponification chemistry: exact SAP math for NaOH/KOH, 5–7% superfat skin care, ice-slurry goat/camel milk technique, Moroccan Beldi paste, beeswax balms & 4–6 week curing QA.',
    prerequisitesAr: ['ارتداء نظارة الأمان وقفازات النيتريل في غرفة مهواة تماماً', 'ميزان إلكتروني بدقة 1 جرام وثيرموميتر رقمي'],
    prerequisitesEn: ['Chemical goggles, nitrile gloves & strong exhaust ventilation', '1-gram precision digital scale and infrared thermometer'],
    conceptNodes: [
      { id: 'sp-1', labelAr: 'قيم التصبن SAP والسوبرفات 5–7%', labelEn: 'SAP Values, NaOH/KOH & 5% Superfat', tagAr: 'كيمياء', tagEn: 'SAP', learnAnythingTopic: 'chemistry' },
      { id: 'sp-2', labelAr: 'صابون حليب الماعز المثلج والعسل', labelEn: 'Frozen Milk Ice-Slurry Soap', tagAr: 'حرفية', tagEn: 'Milk Soap', learnAnythingTopic: 'formulation' },
      { id: 'sp-3', labelAr: 'حرارة الخلط (38–42°م)، التصبن الجيلي وKOH', labelEn: '38–42°C Blending, Gel & KOH Beldi', tagAr: 'تشغيل', tagEn: 'Process', learnAnythingTopic: 'physics' },
      { id: 'sp-4', labelAr: 'التعتيق 4–6 أسابيع، pH 8.5–9.5 والربحية', labelEn: '4–6 Wk Cure, pH Check & Margin', tagAr: 'جودة', tagEn: 'QA & ROI', learnAnythingTopic: 'safety' },
    ],
    modules: [
      {
        id: 'soap-m1',
        titleAr: 'كيمياء التصبن: حساب SAP بدقة، موازنة الزيوت والسوبرفات 5–7%',
        titleEn: 'Saponification Chemistry: Exact SAP Calculation, Oil Profiles & 5–7% Superfat',
        durationMin: 24,
        objectiveAr: 'تركيب وصفة خالية تماماً من الصودا الحرة الكاوية مع رغوة كريمية وصلابة طويلة الأمد.',
        objectiveEn: 'Balance cleansing coconut, moisturizing olive/shea, and 5–7% unsaponified superfat safety margin.',
        keyPointsAr: [
          'لكل زيت رقم تصبن خاص (SAP): جوز الهند يحتاج 0.178 جم NaOH/جم، بينما زيت الزيتون يحتاج 0.135 جم؛ لذا لا تبدل زيتاً بآخر دون إعادة حساب القلوي.',
          'السوبرفات (Superfat 5–7%) هو خصم نسبة من الصودا الكاوية لإبقاء جزء من الزيوت البكر حراً يغذي البشرة ويحمي من أي خطأ وزني طفيف.',
          'قاعدة الأمان الصارمة: صب حبيبات NaOH ببطء في الماء المقطر البارد (وليس الماء على الصودا!) بأوعية ستانلس 304 أو HDPE فقط، وتجنب الألمنيوم تماماً لأنه ينتج غاز الهيدروجين السام.'
        ],
        keyPointsEn: [
          'Every fat has a unique SAP value (coconut 0.178 vs olive 0.135 g NaOH/g oil); never swap oils without recalculating lye.',
          'A 5–7% superfat discounts lye intentionally so un-reacted oils nourish skin and guard against scale variance.',
          'Always pour dry NaOH into cold distilled water (never water onto lye) inside 304 stainless or HDPE; aluminum reacts explosively.'
        ],
        exerciseAr: 'أدخل 10 كجم زيوت في حاسبة الصابون الطبيعي وقارن وزن NaOH عند سوبرفات 5% بين زيت الزيتون والنخيل/جوز الهند.',
        exerciseEn: 'Test 10 kg oils inside Natural Soap Calculator to compute exact NaOH weight and bar count.'
      },
      {
        id: 'soap-m2',
        titleAr: 'تقنية صابون حليب الماعز/الناقة المثلج ومستحضرات شمع النحل',
        titleEn: 'Frozen Goat/Camel Milk Ice-Slurry Technique & Botanical Beeswax Balms',
        durationMin: 24,
        objectiveAr: 'حماية بروتينات وفيتامينات الحليب والعسل من الاحتراق والاسوداد أثناء التفاعل الطارد للحرارة.',
        objectiveEn: 'Dissolve caustic lye safely into frozen milk without scorching lactose or generating ammonia odor.',
        keyPointsAr: [
          'تجميد الحليب إجباري: صب حليب الماعز أو الناقة في قوالب ثلج حتى يتجمد تماماً، وضع الوعاء داخل حمام ثلج ثم رش الصودا على دفعات صغيرة مع التحريك حتى تذوب دون تجاوز 20°م.',
          'أضف العسل (1–2% كحد أقصى مخفف بماء دافئ) والطين المغربي أو النيلة عند أثر خفيف (Light Trace) وضع القالب بالثلاجة إذا دخل حليب أو عسل لمنع التفاعل البركاني الحراري.',
          'لصناعة بلسم الشفاه والكريمات الفلاحية الخالية من الماء: ادمج 20% شمع نحل بكر + 60% زيت زيتون/لوز + 20% زبدة شيا عند 70°م مع 1% فيتامين E (لا تحتاج مادة حافظة طالما خلت من الماء!).'
        ],
        keyPointsEn: [
          'Freeze goat/camel milk solid in cubes, set bowl in an ice bath, and sprinkle lye gradually so temp stays ≤20°C.',
          'Add raw honey (≤1.5%) or clays at light trace and refrigerate dairy loaves to prevent thermal volcano cracking.',
          'Anhydrous beeswax salves (20% capping wax + 60% infused oil + 20% shea butter + 1% Vit E) require zero preservatives.'
        ],
        exerciseAr: 'راجع وزن مكعبات الحليب المجمدة المطلوبة لإذابة NaOH بديلًا للماء المقطر لـ 5 كجم زيوت.',
        exerciseEn: 'Verify milk-cube mass replacement ratios for a 5 kg cold-process goat-milk soap loaf.'
      },
      {
        id: 'soap-m3',
        titleAr: 'ضبط حرارة الخلط (38–42°م)، الصابون البلدي الأسود (KOH) وتجنب الـ Seizing',
        titleEn: '38–42°C Blending Discipline, Moroccan Beldi (KOH) & Preventing False Trace',
        durationMin: 24,
        objectiveAr: 'السيطرة على قوام العجينة قبل الصب وإنتاج الصابون المعجون البوتاسي عالي النقاء.',
        objectiveEn: 'Achieve clean medium trace smoothly and cook traditional KOH potassium black soap.',
        keyPointsAr: [
          'ساوي حرارة الزيوت ومحلول الصودا عند 38–42°م: تحت 30°م تتجمد زبدة الشيا والكاكاو وتعطي "أثراً كاذباً" (False Trace) فتتفتت القطع، وفوق 50°م تتصلب العجينة فجأة مع الزيوت التوابلية (Seizing).',
          'امزج بالخلاط الغاطس نبضات متقطعة (10 ثوانٍ تشغيل ثم تقليب يدوي) وتوقف فور تشكل أثر خفيف على السطح، وأضف الزيوت العطرية بنسبة 2–3% فقط.',
          'لصنع الصابون البلدي المغربي والصابون السائل: استبدل الصودا بهيدروكسيد البوتاسيوم KOH بنسبة ×1.402 واطبخ بالطريقة الساخنة (80°م) مع زيت الزيتون والغار أو الأركان.'
        ],
        keyPointsEn: [
          'Match oils & lye at 38–42°C; <30°C triggers stearic false trace, while >50°C causes instant seizing with clove/floral oils.',
          'Pulse-blend to medium trace and restrict essential oil fragrances to 2–3% total oil weight.',
          'Use Potassium Hydroxide (KOH) instead of NaOH (multiplied by 1.402 molar factor) for smooth Beldi black paste & liquid soaps.'
        ],
        exerciseAr: 'حوّل الوضع إلى "صابون بلدي KOH" في الحاسبة لقراءة فرق القلوي ومؤشر خطوات الطبخ.',
        exerciseEn: 'Toggle Potassium Hydroxide (Beldi KOH) mode to compute KOH vs NaOH weights.'
      },
      {
        id: 'soap-m4',
        titleAr: 'تعتيق 4–6 أسابيع، فحص pH (8.5–9.5)، الأمان والتسعير',
        titleEn: '4–6 Week Rack Curing, pH Verification (8.5–9.5) & Artisan Margins',
        durationMin: 23,
        objectiveAr: 'تخفيض رطوبة القالب لزيادة عمر الاستهلاك وإثبات اعتدال القلوية قبل البيع.',
        objectiveEn: 'Cure bars to dense mild lather, validate finished pH safety, and price retail gift lines.',
        keyPointsAr: [
          'قطّع القالب بعد 24–48 ساعة وضع القطع متباعدة على رفوف خشبية غير معدنية مهواة بعيداً عن الشمس لمدة 4–6 أسابيع (و12 أسبوعاً لصابون الزيتون الصافي Castile).',
          'يتبخر ~15–20% من الماء خلال التعتيق فتصبح الصابونة صلبة لا تذوب بسرعة في الحمام وتزداد نعومة الرغوة.',
          'افحص كل دفعة قبل التغليف: بلل الصابونة بماء مقطر واغمس شريط pH؛ الصابون البارد الجاهز يقرأ pH 8.5–9.5 تماماً (أما فوق 10.5 فلا زال حارقاً ويجب عدم بيعه).'
        ],
        keyPointsEn: [
          'Slice bars at 24–48h and air-cure on slatted non-metal racks for 4–6 weeks (12 weeks for 100% olive Castile).',
          'Evaporating excess water locks dense hard bars that last 2x longer in wet bathrooms.',
          'Test finished wet bar pH: cured cold-process soap must read pH 8.5–9.5 (never release >10.5 bars to customers).'
        ],
        exerciseAr: 'احسب تكلفة قالب 100 جم شاملاً زيت الزيتون البكر + NaOH + زيت عطري + تغليف كرافت وحدد سعر الجملة والقطاعي.',
        exerciseEn: 'Calculate per-100g-bar cost (virgin oil + lye + EO + kraft sleeve) to lock wholesale & retail margins.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما القاعدة الصارمة والوحيدة لخلط حبيبات الصودا الكاوية (NaOH) مع الماء المقطر بأمان؟',
        questionEn: 'What is the non-negotiable safety order when combining caustic soda (NaOH) and distilled water?',
        optionsAr: ['صب حبيبات الصودا ببطء فوق الماء البارد مع التحريك في مكان مهوّى', 'صب الماء الساخن فوق الصودا داخل زجاجة مغلقة', 'استخدام دلو ألمنيوم للخلط'],
        optionsEn: ['Slowly pour dry NaOH pearls into cold water while stirring in ventilation', 'Pour hot water onto NaOH in closed glass', 'Mix in aluminum pots'],
        correctIndex: 0,
        explanationAr: 'إضافة الصودا للماء البارد تمنع الغليان الفوري والانفجار الكيميائي، كما يُمنع الألمنيوم لتفاعله بإطلاق غاز الهيدروجين.',
        explanationEn: 'Pouring lye into cold water disperses heat safely; aluminum corrodes violently releasing flammable hydrogen gas.',
      },
      {
        questionAr: 'لماذا يتم تجميد حليب الماعز أو الناقة كمكعبات ثلج قبل إذابة الصودا الكاوية فيه؟',
        questionEn: 'Why must goat or camel milk be frozen solid before adding NaOH lye?',
        optionsAr: ['لامتصاص حرارة التفاعل وحماية سكر اللاكتوز وبروتينات الحليب من الاحتراق والرائحة الكريهة', 'لمضاعفة الرغوة 10 مرات', 'لتحويل الحليب إلى ملح'],
        optionsEn: ['To absorb exothermic dissolution heat so milk sugars and proteins never scorch brown or smell of ammonia', 'To make 10x foam', 'To turn milk into salt'],
        correctIndex: 0,
        explanationAr: 'التفاعل بين NaOH والماء يرفع الحرارة فوراً لـ 90°م، وتجميد الحليب يبقي الخليط بارداً بلون كريمي لطيف.',
        explanationEn: 'Lye dissolution spikes past 90°C; frozen milk absorbs latent heat, keeping bars ivory-white and gentle.',
      },
      {
        questionAr: 'ما درجة الـ pH الدالة على اكتمال تعتيق الصابون الطبيعي وأمانه للجلد بعد 4–6 أسابيع؟',
        questionEn: 'Which pH reading verifies that a cured cold-process soap bar is safe and ready for skin use?',
        optionsAr: ['pH 8.5 إلى 9.5', 'pH 13.5 قلوية حارقة', 'pH 2.0 حامض كالليمون'],
        optionsEn: ['pH 8.5 to 9.5', 'Caustic pH 13.5', 'Acidic pH 2.0'],
        correctIndex: 0,
        explanationAr: 'التصبن الكامل والتعتيق يستهلكان الصودا الحرة فتستقر قلوية الصابون الطبيعي اللطيف بين 8.5 و9.5.',
        explanationEn: 'Full saponification plus 4–6 week curing brings mild natural soap safely into pH 8.5–9.5.',
      },
    ],
  },

  {
    iconId: 'cold_oil_seeds',
    category: 'agro',
    emoji: '🌰',
    levelAr: 'مبتدئ ← معصرة زيوت بكر وتثمين الكسبة',
    levelEn: 'Beginner → Virgin Cold-Press Oil Mill Pro',
    durationMinutes: 90,
    learnAnythingSlug: 'oil-extraction',
    learnAnythingTitleEn: 'Cold Screw-Press Engineering, Oxidation Control & Presscake Valorization',
    titleAr: 'دورة هندسة عصر البذور والزيوت التجميلية على البارد (≤42°م) وتثمين الكسبة',
    titleEn: 'Complete Cold-Pressed Seed Oils: Screw-Press Mechanics, ≤42°C Bioactives & Presscake',
    summaryAr: 'تشغيل معصرة بذور تجميلية وطبية باحترافية: تنظيف البذور وضبط رطوبة 6–8%، هندسة فوهة المكبس ودرجة الحرارة (≤42°م) لصون الثيموكينون والتوكوفيرول، حساب التصافي (حبة البركة، سمسم، أركان، تين شوكي)، الترقيد والترشيح الداكن، ودمج الكسبة البروتينية (28–38%) في الأعلاف.',
    summaryEn: 'Build and run a precision virgin seed oil unit: seed cleaning & 6–8% moisture prep, screw-head ≤42°C temperature calibration, yield economics (nigella, argan, sesame, prickly pear), 72h gravity settling & 28–38% CP presscake feed valorization.',
    prerequisitesAr: ['نخل البذور وتخفيض رطوبتها إلى 6–8% قبل العصر', 'عدم استخدام المذيبات الكيميائية أو التكرير الحراري في الزيوت البكر'],
    prerequisitesEn: ['Seed winnowing/cleaning and 6–8% moisture standardization', 'Pure mechanical cold extraction without chemical solvents'],
    conceptNodes: [
      { id: 'sd-1', labelAr: 'تنظيف البذور وضبط رطوبة 6–8%', labelEn: 'Cleaning & 6–8% Seed Moisture', tagAr: 'تجهيز', tagEn: 'Prep', learnAnythingTopic: 'physics' },
      { id: 'sd-2', labelAr: 'ضبط الفوهة وحرارة ≤42°م (عائد الزيت)', labelEn: 'Nozzle & ≤42°C Oil Exit Temp', tagAr: 'عصر بارد', tagEn: 'Cold Press', learnAnythingTopic: 'biochemistry' },
      { id: 'sd-3', labelAr: 'الترقيد 72 ساعة، الفلترة ومنع التزنخ', labelEn: '72h Settling & Peroxide Control', tagAr: 'نقاء بكر', tagEn: 'Clarity', learnAnythingTopic: 'chemistry' },
      { id: 'sd-4', labelAr: 'الكسبة (28–38% بروتين) واقتصاد المعصرة', labelEn: '28–38% Feed Cake & Mill ROI', tagAr: 'علف وعائد', tagEn: 'Economics', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'seed-m1',
        titleAr: 'تحضير البذور، الغربلة ومنحنى رطوبة العصر الذهبية (6–8%)',
        titleEn: 'Seed Cleaning, De-stoning & Optimal 6–8% Moisture Conditioning',
        durationMin: 20,
        objectiveAr: 'حماية عمود المكبس من التآكل ومنع انزلاق البذور أو احتراقها.',
        objectiveEn: 'Protect screw flights from stone damage and stabilize friction for peak oil release.',
        keyPointsAr: [
          'النخل والفرز المغناطيسي خطوة لا يُتنازل عنها؛ حبة حصى أو مسمار واحد يكسر فوهة أو عمود المعصرة الحلزونية (Screw Shaft).',
          'اضبط رطوبة البذور على 6–8% تماماً: أقل من 5% (شديدة الجفاف) يرفع الاحتكاك وحرارة الزيت فوق 60°م ويسحق العمود؛ وأكثر من 10% يحول البذور لعجينة تنزلق دون خروج الزيت.',
          'بذور التين الشوكي الصغيرة جداً (~5–6% زيت فقط) تحتاج فوهة ضيقة وسرعة دوران منخفضة (20–30 RPM) لتحقيق ضغط عصر عالٍ دون حرارة زائدة.'
        ],
        keyPointsEn: [
          'Clean and pass seeds over a magnet + sieve; one stray stone or nail can shear a costly screw shaft.',
          'Hold moisture strictly at 6–8%: <5% spikes barrel friction & heat >60°C, while >10% slips into wet paste with poor yield.',
          'Tiny low-oil seeds like prickly pear (~5–6% oil) require a tight die nozzle and slow screw RPM (20–30 RPM).'
        ],
        exerciseAr: 'قس نسبة الرطوبة وتأكد من نقاء دفعة سمسم أو حبة بركة قبل تحميل قادوس المعصرة.',
        exerciseEn: 'Verify cleanliness and moisture range on your target seed batch prior to hopper loading.'
      },
      {
        id: 'seed-m2',
        titleAr: 'ضبط المكبس الحلزوني (≤42°م)، مقارنة التصافي وحماية الفيتامينات',
        titleEn: 'Screw-Press Thermal Calibration (≤42°C), Yield Benchmarks & Bioactives',
        durationMin: 24,
        objectiveAr: 'عصر زيوت بكر غنية بالثيموكينون والتوكوفيرول والأوميغا دون تلف حراري.',
        objectiveEn: 'Maintain cold-press exit temperature ≤42°C and verify realistic extraction yields.',
        keyPointsAr: [
          'سخّن رأس الفوهة 5 دقائق بالهيتر في البداية ليتفتح الخرج فقط، ثم أطفئ التسخين وقس حرارة الزيت الخارج بالمسبار لتبقى ≤42°م طوال التشغيل.',
          'معدل الاستخلاص البارد الواقعي: السمسم (40–46%)، اللوز الحلو (38–42%)، الأركان البكر (32–36%)، الكتان (28–33%)، حبة البركة (24–28%)، بذور التين الشوكي (5–6%).',
          'المحاولة الجشعة لإغلاق الفوهة أكثر من اللازم ترفع الكسبة المطحونة وتضاعف الحرارة فتدمر رائحة الزيت الطبيعية وتخفض قيمة البكر التجاري.'
        ],
        keyPointsEn: [
          'Pre-warm nozzle briefly at startup only, then turn heater OFF and monitor oil exit temperature ≤42°C continuously.',
          'Realistic cold-press yields: Sesame 40–46%, Sweet Almond 38–42%, Argan 32–36%, Flax 28–33%, Nigella 24–28%, Prickly Pear 5–6%.',
          'Over-tightening choke gaps chases +1% extra oil at the cost of burnt flavor and destroyed bioactives.'
        ],
        exerciseAr: 'أدخل 500 كجم بذور في الحاسبة وقارن اللترات الصافية وكمية الكسبة بين السمسم وحبة البركة والتين الشوكي.',
        exerciseEn: 'Compare 500 kg extraction outputs across Sesame, Nigella, Argan, and Prickly Pear inside the calculator.'
      },
      {
        id: 'seed-m3',
        titleAr: 'الترقيد 72 ساعة، الترشيح الورقي ومنع التزنخ الأكسدي',
        titleEn: '72-Hour Gravity Settling, Plate Filtration & Preventing Lipid Rancidity',
        durationMin: 22,
        objectiveAr: 'الحصول على زيت رائق بلون أصيل وصلاحية 18–24 شهراً دون تسخين أو تكرير.',
        objectiveEn: 'Clarify oil naturally without bleaching earths and block UV/oxygen peroxide buildup.',
        keyPointsAr: [
          'انقل الزيت المعصور إلى براميل ستانلس 304 مخروطية القاع بمكان مظلم (16–20°م) ليرقد 48–72 ساعة؛ تترسب 85% من العكارة (Foots) بالجاذبية.',
          'رشّح الطبقة الرائقة العلوية عبر مكبس ترشيح ورقي (Plate & Frame Filter) عند الضغط اللطيف؛ أما الراسب العكر فيمكن خلطه مجدداً مع البذور بنسبة 3% أو إضافته للعلف.',
          'عبئ فوراً في زجاج كهرماني أو قوارير معتمة محكمة الغلق، وخاصة زيوت الأوميغا (الكتان/التين الشوكي) التي تتزنخ بسرعة بالضوء والحرارة.'
        ],
        keyPointsEn: [
          'Rest freshly pressed oil 48–72h in dark conical 304 stainless vats (16–20°C) so 85% of sediment settles naturally.',
          'Polish-filter the clear upper phase through gentle food-grade paper plates; blend bottom oil foots back into livestock feed.',
          'Bottle polyunsaturated omega oils (flax, prickly pear, nigella) immediately in UV-amber glass filled to neck.'
        ],
        exerciseAr: 'لاحظ نسبة الفاقد في العكر والصفاء بعد ترقيد عينة 5 لترات لمدة 72 ساعة دون تدفئة.',
        exerciseEn: 'Measure clear recovery vs bottom sediment sludge on a 5 L trial jar after 72h gravity settling.'
      },
      {
        id: 'seed-m4',
        titleAr: 'تثمين الكسبة (28–38% بروتين)، زيت التين الشوكي التجميلي واقتصاديات المعصرة',
        titleEn: 'Presscake Feed Valorization (28–38% CP), Luxury Prickly Pear & Mill Payback',
        durationMin: 24,
        objectiveAr: 'تحقيق دخل مزدوج من الزيت والكسبة أو دمجها بمزرعتك لخفض فاتورة الصويا.',
        objectiveEn: 'Turn residual oil cakes into profitable feed protein and price cosmetic micro-batches effectively.',
        keyPointsAr: [
          'كسبة العصر البارد تحتفظ بـ 8–11% زيت متبقٍ و28–38% بروتين خام نظيف (خاصة كسبة السمسم واللوز وحبة البركة) — تغطي جزءاً مهماً من ثمن البذور كعلف تسمين وحلاب ممتاز.',
          'للحفاظ على الكسبة: كسر القشور الساخنة وبردها على أرضية جافة قبل التعبئة لأنها تتكتل وتتعفن إن خُزنت دافئة.',
          'على المستوى التسويقي، دمج 18–20 كجم بذور تين شوكي معزولة ينتج لتراً واحداً يباع بالتقطير التجميلي بعبوات 30 مل بعائد أضعاف الزيت الغذائي التقليدي.'
        ],
        keyPointsEn: [
          'Cold-press cakes retain 8–11% energy oil plus 28–38% clean protein (sesame, nigella, almond), cutting farm soybean meal costs.',
          'Always cool warm extruded presscake pellets before sacking to prevent condensation molding.',
          'Luxury cosmetic oils (18–20 kg prickly pear seeds per L) retail profitably in 15–30 mL amber droppers.'
        ],
        exerciseAr: 'أدخل وزن الكسبة الناتجة في أداة خلطة الأعلاف لخفض تكلفة الصويا لمزرعتك أو تسعيرها كمنتج ثانٍ.',
        exerciseEn: 'Import your mill cake kilograms into Ration Mix to calculate soybean-meal savings.'
      },
    ],
    quiz: [
      {
        questionAr: 'ماذا يحدث عند عصر بذور برطوبة مرتفعة (>11%) داخل المعصرة الحلزونية الباردة؟',
        questionEn: 'What occurs when seeds loaded into a cold screw press have excessive moisture (>11%)?',
        optionsAr: ['تنزلق البذور كعجينة لزجة في الماسورة ويهبط استخلاص الزيت بشكل حاد', 'يتضاعف إنتاج الزيت الصافي', 'تتحول الكسبة لحديد'],
        optionsEn: ['Seeds slip into a mushy paste inside the barrel, sharply cutting oil extraction yield', 'Oil yield doubles', 'Cake turns to iron'],
        correctIndex: 0,
        explanationAr: 'الرطوبة فوق 10–11% تمنع الاحتكاك المطلوب لعصر الخلايا الزيتية، لذا الرطوبة الذهبية هي 6–8%.',
        explanationEn: 'Excess water kills barrel friction needed to rupture oil cells; hold seeds strictly at 6–8% moisture.',
      },
      {
        questionAr: 'ما درجة الحرارة القصوى للزيت الخارج حتى يصنّف "معصوراً على البارد بكر" وتُصان مركباته الحيوية؟',
        questionEn: 'Which maximum oil-exit temperature preserves bioactive compounds for true Virgin Cold-Pressed classification?',
        optionsAr: ['≤ 42° مئوية عند رأس الفوهة', '95–110° مئوية', '180° مئوية مع المذيب'],
        optionsEn: ['≤ 42°C at oil exit', '95–110°C', '180°C with hexane'],
        correctIndex: 0,
        explanationAr: 'تجاوز 45–50°م يبدأ بتكسير فيتامين E والثيموكينون والأحماض الدهنية غير المشبعة.',
        explanationEn: 'Temperatures ≤42°C protect sensitive tocopherols, thymoquinone, and omega fatty acids cleanly.',
      },
      {
        questionAr: 'ما القيمة الغذائية التقريبية لكسبة السمسم وحبة البركة والأركان بعد العصر البارد؟',
        questionEn: 'What protein level do cold-pressed sesame, nigella, and argan oil cakes typically offer for livestock feed?',
        optionsAr: ['28% إلى 38% بروتين خام غني بالأحماض الأمينية', '2% فقط كالتبن', '95% بروتين نقي'],
        optionsEn: ['28% to 38% crude protein alongside residual oil energy', '2% like straw', '95% pure protein'],
        correctIndex: 0,
        explanationAr: 'استخلاص الزيت يركز البروتين داخل الكسبة المتبقية فتصبح بديلاً اقتصادياً ممتازاً لجزء من الصويا في العلائق.',
        explanationEn: 'Expelling oil concentrates amino acids in presscake, forming a high-value livestock and aquaculture supplement.',
      },
    ],
  },

  {
    iconId: 'biogas_biofertilizer',
    category: 'agro',
    emoji: '🔥',
    levelAr: 'مبتدئ ← مهندس طاقة حيوية وأسمدة',
    levelEn: 'Beginner → Biogas & Bio-NPK Engineer',
    durationMinutes: 95,
    learnAnythingSlug: 'anaerobic-digestion',
    learnAnythingTitleEn: 'Anaerobic Biogas Sizing, C:N Balance, H2S Scrubbing & Liquid NPK Digestate',
    titleAr: 'دورة هندسة وحدات البيوغاز بالمزرعة وتصنيع السماد العضوي السائل NPK',
    titleEn: 'Complete Farm Biogas Engineering: HRT Sizing, C:N Balance, H2S Scrubbing & Bio-NPK',
    summaryAr: 'بناء وتشغيل هاضم بيوغاز مستقر طول السنة: المراحل الميكروبية الأربع، ضبط نسبة الكربون:النيتروجين (25–30:1) وتخفيف المواد الصلبة (TS 8–10%)، منع سمّية الأمونيا والمطهرات، حساب حجم الهاضم (HRT 30–40 يوم)، مصفاة H₂S والضغط، وتسميد التنقيط بالدايجستيت.',
    summaryEn: 'Engineer and run a reliable farm digester: 4 anaerobic phases, C:N 25–30:1 feedstock blending, 8–10% total solids dilution, HRT sizing at 35–38°C, iron-oxide H2S scrubbing & drip-ready liquid NPK bio-fertilizer.',
    prerequisitesAr: ['حساب الكمية اليومية المتوفرة من الروث أو زرق الدواجن بالكيلوجرام', 'عدم خلط مياه الكلور أو المطهرات الكيميائية داخل مجرى الهاضم'],
    prerequisitesEn: ['Daily farm manure availability in kg/day', 'Zero bleach, copper footbath, or antibiotic wash entering digester inlet'],
    conceptNodes: [
      { id: 'bg-1', labelAr: 'المواد الصلبة TS (8–10%) وتوازن C:N', labelEn: '8–10% Solids & C:N (25–30:1)', tagAr: 'تغذية', tagEn: 'Feedstock', learnAnythingTopic: 'chemistry' },
      { id: 'bg-2', labelAr: 'تصميم الخزان وزمن المكوث HRT (37°م)', labelEn: 'HRT Digester Sizing & 37°C Biology', tagAr: 'تصميم', tagEn: 'Sizing', learnAnythingTopic: 'engineering' },
      { id: 'bg-3', labelAr: 'تنقية H2S وأمان الغاز والمواقد', labelEn: 'H2S Scrubbing & LPG Equivalents', tagAr: 'طاقة', tagEn: 'Methane', learnAnythingTopic: 'safety' },
      { id: 'bg-4', labelAr: 'الدايجستيت السائل NPK والري بالتنقيط', labelEn: 'Liquid Bio-NPK & Fertilizer ROI', tagAr: 'تسميد', tagEn: 'Fertilizer', learnAnythingTopic: 'agronomy' },
    ],
    modules: [
      {
        id: 'bio-m1',
        titleAr: 'البيولوجيا الدقيقة (4 مراحل)، توازن الكربون:النيتروجين (25–30:1) والتخفيف',
        titleEn: 'Four Anaerobic Stages, C:N Ratio Balance (25–30:1) & Slurry Solids (8–10% TS)',
        durationMin: 24,
        objectiveAr: 'تجنب توقف الهاضم بالتحمض أو سمية الأمونيا وبناء مجتمع بكتيري متوازن.',
        objectiveEn: 'Feed balanced C:N slurry at 8–10% total solids so acidogens and methanogens stay in equilibrium.',
        keyPointsAr: [
          'تعمل بكتيريا الهضم في 4 مراحل مترابطة وتكون حساسة جداً للـ pH (6.8–7.4): التغذية الزائدة فجأة تُراكم الأحماض العضوية فتخنق بكتيريا الميثان.',
          'اضبط نسبة المواد الصلبة (TS) حول 8–10%: روث الأبقار الطازج يُخلط 1 روث : 1 ماء دافئ خالٍ من الكلور؛ أما زرق الدواجن (غني بالنيتروجين، C:N منخفض ~10:1) فيُخلط 1 زرق : 2–3 ماء مع قش مفروم أو نشارة ناعمة لموازنة الكربون عند 25–30:1.',
          'ممنوع دخول الكلور أو مطهرات الحظائر الفينولية أو مخلفات المضادات الحيوية المكثفة للخزان لأنها تبيد البكتيريا خلال ساعات.'
        ],
        keyPointsEn: [
          'Methanogens require neutral pH 6.8–7.4; sudden shock overfeeding builds volatile fatty acids that crash gas yield.',
          'Target 8–10% total solids: mix cow/sheep dung 1:1 with dechlorinated water, while poultry litter needs 1:2–3 water plus chopped straw to raise C:N to 25–30:1.',
          'Keep bleach, formalin, and copper sulfate footbaths completely isolated from the biogas slurry pit.'
        ],
        exerciseAr: 'شغّل حاسبة البيوغاز لوزن الروث المتاح يومياً بمزرعتك وقارن م³/اليوم بين روث البقر وزرق الدواجن.',
        exerciseEn: 'Compare m³/day methane output between cattle manure and poultry litter in the Biogas calculator.'
      },
      {
        id: 'bio-m2',
        titleAr: 'تصميم حجم الهاضم (زمن المكوث HRT) والعزل الحراري عند 35–38°م',
        titleEn: 'Digester Volume Sizing (HRT 35–40 Days) & Winter Mesophilic Thermal Control',
        durationMin: 24,
        objectiveAr: 'حساب الحجم الهندسي الدقيق للخزان ومنع انهيار الإنتاج في برد الشتاء.',
        objectiveEn: 'Match daily slurry flow to hydraulic retention time and stabilize 35–38°C year-round.',
        keyPointsAr: [
          'المعادلة الهندسية الميدانية: حجم خزان التخمير الفعّال (م³) = [كمية الروث اليومية + الماء بالمتر المكعب] × زمن المكوث HRT (35 يوماً بالصيف، 40–45 يوماً بالمناطق الباردة) + 25% حيز تجميع الغاز.',
          'مثال عملي: 200 كجم روث بقر + 200 لتر ماء = 0.4 م³/يوم × 40 يوماً = 16 م³ حجم سائل + 4 م³ قبة غاز = هاضم إجمالي 20 م³.',
          'إذا هبطت حرارة السائل تحت 18°م في الشتاء ينهار الغاز للنصف؛ ادفن الخزان في التربة مع غلاف عازل أو غطّه بدفيئة بلاستيكية مزدوجة ودفئ ماء الخلط شمسياً.'
        ],
        keyPointsEn: [
          'Sizing formula: Liquid Volume (m³) = Daily Slurry (manure + water in m³/day) × HRT (35–40 days), plus +25% gas dome headroom.',
          'Example: 200 kg cow manure + 200 L water (0.4 m³/day) × 40 days requires ~16 m³ slurry tank + 4 m³ gas storage.',
          'Below 18°C methanogenesis halves; bury tanks below frost depth, cover with solar greenhouse film, and mix warm water.'
        ],
        exerciseAr: 'احسب حجم الهاضم المناسب بالمتر المكعب لإنتاج مزرعتك اليومي من الروث والماء على زمن مكوث 40 يوماً.',
        exerciseEn: 'Compute required digester m³ size for your daily manure + water volume using a 40-day retention time.'
      },
      {
        id: 'bio-m3',
        titleAr: 'تنقية H₂S بأكسيد الحديد، مصيدة الرطوبة وضوابط الأمان للغاز',
        titleEn: 'Iron-Oxide H₂S Scrubbing, Moisture Traps & Biogas Burner Safety',
        durationMin: 24,
        objectiveAr: 'الحصول على ميثان نظيف بلا رائحة بيض فاسد يشتعل بثبات دون تآكل المواقد أو المحركات.',
        objectiveEn: 'Strip corrosive hydrogen sulfide and condensed water before cookstoves, brooders, or gensets.',
        keyPointsAr: [
          'مرّر الغاز الخام في أنبوب عمودي مملوء بصوف حديدي صدئ أو كريات أكسيد الحديد (Iron Oxide Scrubber) للتفاعل مع غاز H₂S ومنع صدأ الشعلات ومولدات الكهرباء.',
          'ركّب مصيدة بخار ماء (Water Trap) في أخفض نقطة من خط الأنابيب لأن الغاز يخرج مشبعاً ببخار 100%؛ تراكم الماء بالأنبوب يطفئ الشعلات أو يعطي لهباً متقطعاً.',
          'صمام أمان ضغط (Manometer المائي): اجعله ينفّس الزيادة فوق 15–20 سم ماء، وحذّر من دخول أي لهب داخل حوض الخلط ولا تفحص التسرب بالنار أبداً (بالماء والصابون فقط!).'
        ],
        keyPointsEn: [
          'Route biogas through a replaceable iron-oxide / steel-wool cartridge to neutralize corrosive H2S.',
          'Install a U-bend moisture drain trap at the lowest pipe point so condensation never blocks gas flow to burners.',
          'Add a simple water manometer pressure relief valve and leak-test solely with soap suds (never open flame).'
        ],
        exerciseAr: 'راجع في النتائج عدد أسطوانات غاز البوتان المكافئة يومياً وحدد موقع مصيدة الماء ومصفاة H2S في المخطط.',
        exerciseEn: 'Convert daily m³ biogas into LPG bottle equivalents and map condensate trap + H2S filter placement.'
      },
      {
        id: 'bio-m4',
        titleAr: 'الدايجستيت العضوي NPK: الفرز والري بالتنقيط وعائد استرداد التكلفة',
        titleEn: 'Nutrient-Rich Bio-Fertilizer (NPK Digestate), Drip Filtration & Payback ROI',
        durationMin: 23,
        objectiveAr: 'استبدال 40–60% من الأسمدة الكيميائية بسماد معقم خالٍ من بذور الأعشاب وقياس فترة استرداد رأس المال.',
        objectiveEn: 'Filter nutrient-dense effluent for drip systems and verify project payback from LPG + fertilizer savings.',
        keyPointsAr: [
          'الهضم اللاهوائي يحفظ 100% من النيتروجين والفوسفور والبوتاسيوم ويحوله إلى أمونيوم NH₄⁺ سريع الامتصاص مع قتل 95%+ من بذور الأعشاب الضارة وبكتيريا الإيكولاي.',
          'افصل الصلب عن السائل بغربال 120 ميش قبل ضخ الدايجستيت السائل في شبكة الري بالتنقيط مخففاً 1:4 في الماء حتى لا تنسد النقاطات.',
          'معظم مزارع الأبقار أو الدواجن التي تشغل هاضماً لتغطية تدفئة الحضانات أو الطبخ وتسميد الخضر تسترد تكلفة البناء خلال 18–26 شهراً.'
        ],
        keyPointsEn: [
          'Anaerobic digestion preserves NPK cleanly in plant-available ammonium form while killing >95% of weed seeds and pathogens.',
          'Sieve effluent through 120-mesh screening and dilute 1:4 in irrigation tanks to run smoothly through drip emitters.',
          'Combined savings on LPG/brooder fuel plus chemical NPK fertilizers typically recover digester CAPEX within 18–26 months.'
        ],
        exerciseAr: 'اختبر 15°م مقابل 37°م في الحاسبة وقارن وفر أسطوانات الغاز + لترات السماد NPK السنوية.',
        exerciseEn: 'Test 15°C vs 37°C operating temps and calculate combined yearly LPG + NPK fertilizer savings.'
      },
    ],
    quiz: [
      {
        questionAr: 'لماذا يجب تخفيف زرق الدواجن بالماء بنسبة أعلى (1 زرق : 2–3 ماء) وإضافة قش مقارنة بروث الأبقار؟',
        questionEn: 'Why does poultry manure require extra dilution (1:2–3) plus straw/carbon inside a biogas digester?',
        optionsAr: ['لأنه غني جداً بالنيتروجين وتخفيضه مع الكربون يمنع تسمم البكتيريا بالأمونيا الحرة', 'لأن زرق الدواجن لا ينتج غازاً أصلاً', 'لتجميد السائل تحت الصفر'],
        optionsEn: ['High nitrogen causes toxic free ammonia that kills methanogens unless diluted and balanced to C:N 25–30:1', 'Poultry yields no methane', 'To freeze the tank'],
        correctIndex: 0,
        explanationAr: 'زرق الدواجن يمتاز بعائد غاز مضاعف ولكنه منخفض الكربون نسبياً؛ ضبط C:N عند 25–30:1 يطلق إنتاجيته بأمان تام.',
        explanationEn: 'Balancing nitrogen-rich poultry litter with water and straw prevents ammonia toxicity and maximizes methane.',
      },
      {
        questionAr: 'ما وظيفة المصفاة المملوءة بالصوف المعدني أو أكسيد الحديد على خط خروج البيوغاز؟',
        questionEn: 'What does an inline iron-oxide / steel-wool scrubber cartridge remove from raw farm biogas?',
        optionsAr: ['غاز كبريتيد الهيدروجين H₂S المسبب لرائحة البيض الفاسد وصدأ الشعلات والمولدات', 'غاز الميثان نفسه', 'نشارة القش الصلبة'],
        optionsEn: ['Corrosive hydrogen sulfide (H2S) gas that smells of rotten eggs and destroys burners/generators', 'Methane fuel itself', 'Solid dry straw'],
        correctIndex: 0,
        explanationAr: 'يتحد أكسيد الحديد كيميائياً مع H₂S ويحبسه كمعدن صلب، فيخرج الميثان نظيفاً آمناً للشعلات والمولدات.',
        explanationEn: 'Iron oxide binds H2S cleanly into solid iron sulfide, protecting copper fittings, stoves, and biogas engines.',
      },
      {
        questionAr: 'ما حجم خزان السائل التقريبي اللازم لمزرعة تنتج 250 كجم روث بقر/يوم وتخلطه مع 250 لتر ماء عند زمن مكوث 40 يوماً؟',
        questionEn: 'How much active liquid digester volume (excluding gas headroom) is required for 250 kg cow dung + 250 L water/day at a 40-day HRT?',
        optionsAr: ['حوالي 20 متراً مكعباً (0.5 م³/يوم × 40 يوماً) بالإضافة لقبة الغاز', '2 متر مكعب فقط', '200 متر مكعب'],
        optionsEn: ['Around 20 m³ active slurry volume (0.5 m³/day × 40 days) plus ~25% gas dome', 'Only 2 m³', '200 m³'],
        correctIndex: 0,
        explanationAr: 'القاعدة الهندسية البسيطة هي ضرب التدفق اليومي بالمتر المكعب في عدد أيام المكوث HRT لضمان تحلل كامل وإنتاج مستقر.',
        explanationEn: 'Daily slurry input (0.5 m³/day) multiplied by 40-day HRT requires 20 m³ liquid chamber plus headspace.',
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
    durationMinutes: 60,
    learnAnythingSlug: 'fluid-mechanics',
    learnAnythingTitleEn: 'Hydraulic Ram Pump & Water Hammer Engineering',
    titleAr: 'دورة تصميم وبناء مضخة الكبس الهيدروليكية 0 كهرباء (الرام المائي بقطع السباكة)',
    titleEn: 'DIY Hydraulic Ram Pump: Water Hammer Physics & Pressure Chamber Assembly',
    summaryAr: 'منصة مشروع كاملة لمضخة الرام المائي (0 كهرباء): مسح السقوط الهيدروليكي وأنبوب الدفع الحديدي (4–6× H₁)، تجميع صمام الكبس النحاسي وغرفة الضغط + ثقب السنيفر 1 مم، الخزانات العازلة وحماية التجمّد/الطمى، والجدوى طوال العام.',
    summaryEn: 'End-to-end Hydraulic Ram Pump blueprint: intake creek surveying & rigid steel drive-pipe sizing (4–6× H₁), brass waste/delivery valve assembly + 1mm snifter hole, uphill pipeline friction sizing, silt protection & 24/7 water ROI.',
    prerequisitesAr: ['توفر مصدر مائي جارٍ (عين أو ساقية) بسقوط رأسي لا يقل عن 1–1.5 متر', 'عدم استخدام أنبوب PVC مرن في خط الدفع الواصل للمضخة'],
    prerequisitesEn: ['Flowing creek or canal with ≥1–1.5m vertical elevation drop', 'Rigid galvanized steel drive pipe (never flexible PVC) on intake side'],
    conceptNodes: [
      { id: 'rm-1', labelAr: 'المطرقة المائية وأنبوب الدفع الحديدي (4–6× H1)', labelEn: 'Rigid Drive Pipe & Water Hammer', tagAr: 'تأسيس', tagEn: 'Drive Line', learnAnythingTopic: 'physics' },
      { id: 'rm-2', labelAr: 'صمام الكبس المتأرجح وغرفة الهواء + السنيفر 1 مم', labelEn: 'Impulse Valve, Air Dome & 1mm Snifter', tagAr: 'تجميع', tagEn: 'Assembly', learnAnythingTopic: 'mechanics' },
      { id: 'rm-3', labelAr: 'خط التوصيل العلوي وحوض الترقيد ضد الرواسب', labelEn: 'Delivery Line Friction & Silt Box', tagAr: 'صيانة', tagEn: 'Silt & Pipe', learnAnythingTopic: 'engineering' },
      { id: 'rm-4', labelAr: 'ضبط الضربات (45–75/د) وتشغيل مزارع الري 24/7', labelEn: 'Tuning Beats/Min & Gravity Drip ROI', tagAr: 'تشغيل', tagEn: 'Tuning & ROI', learnAnythingTopic: 'irrigation' },
    ],
    modules: [
      {
        id: 'ram-m1',
        titleAr: 'قوانين السقوط وأنبوب الدفع الحديدي (4.5–6× H₁): لماذا يفشل الرام بأنبوب بلاستيكي؟',
        titleEn: 'Drive Pipe Sizing (4.5–6× Drop): Why Steel Beats Plastic on Water Hammer Shock',
        durationMin: 15,
        objectiveAr: 'ضبط زخم العمود المائي لضمان ارتداد ضغط قوي يفتح صمام الخزان العلوي.',
        objectiveEn: 'Design intake inertia and angle so every valve slam converts cleanly into vertical delivery head.',
        keyPointsAr: [
          'أهم قاعدة على الإطلاق: أنبوب الدفع (Drive Pipe) بين البركة والمضخة يجب أن يكون حديداً صلباً (Galvanized Steel Schedule 40) بطول 4.5 إلى 6 أضعاف ارتفاع السقوط H₁ (زاوية ميل 10–15° تقريباً)؛ البلاستيك المرن يمتص الضربة فيموت الضخ!',
          'تثبيت المضخة بالخرسانة (الباطون) أو بوتد حديدي في الأرض ضروري حتى لا تضيع طاقة الصدمة في اهتزاز الهيكل أو كسر السنون النحاسية.',
          'بما أن الرام يضخ بدون كهرباء 24 ساعة، تكفي كفاءة تحويل 50–65% (رفع ~10–20% من ماء الساقية إلى ارتفاع 8–15 ضعف ارتفاع السقوط مجاناً طوال العام).'
        ],
        keyPointsEn: [
          'Golden rule: the drive pipe must be heavy rigid galvanized steel sized 4.5–6× vertical drop H1 (around 10–15° slope); plastic tubing flexes and absorbs water-hammer energy.',
          'Anchor the ram body tightly to a concrete pad or timber crib so 100% of surge momentum slams into the pressure dome instead of vibrating fittings loose.',
          'Running 24/7 at 50–65% mechanical efficiency raises ~10–20% of source creek water up to 8–15× your drop head at zero power cost.'
        ],
        exerciseAr: 'أدخل في حاسبة مضخة الكبس صبيب 2.5 لتر/ثانية وسقوط 3 م ورفع 25 م لمعرفة عدد اللترات الصاعدة يومياً.',
        exerciseEn: 'Enter 2.5 L/s source flow, 3m drop H1, and 25m lift H2 to compute exact daily liters pumped and drive pipe length.'
      },
      {
        id: 'ram-m2',
        titleAr: 'تجميع صمام الكبس النحاسي وغرفة الضغط الهوائية وثقب السنيفر (Snifter)',
        titleEn: 'Building Brass Impulse Valve, Air Chamber & 1mm Snifter Air Replenisher',
        durationMin: 16,
        objectiveAr: 'ضمان استمرار الضخ شهوراً دون أن يمتلئ خزان الهواء بالماء ويتوقف الارتداد.',
        objectiveEn: 'Assemble off-the-shelf plumbing fittings with auto air replenishment so the ram runs unattended.',
        keyPointsAr: [
          'ضع صمام عدم رجوع نحاسي (Clapet) متأرجح أو بياي خفيف رأسياً بحيث يندفع الماء سريعاً ثم يغلقه بقوة فينعكس الضغط نحو الصمام الثاني المتصل بخزان الضغط.',
          'غرفة الضغط الهوائية (أنبوب عمودي واسع مسدود القمة بحجم ≥10–25 لتر، حوالي 40× حجم الماء المندفع في الضربة الواحدة) تمتص الصدمات وتدفع الماء بسلاسة في أنبوب التوصيل الطويل حتى القمة.',
          'بدون ثقب إبرة 1 مم (Snifter Hole) أسفل صمام التوصيل، يذوب الهواء داخل الماء تحت الضغط بعد أيام وتتوقف المضخة؛ هذا الثقب يسحب فقاعة هواء صغيرة مع كل ارتداد لإبقاء الخزان مشحوناً دائماً!'
        ],
        keyPointsEn: [
          'Mount an upside-down brass swing check valve as the waste valve so accelerating flow slams it shut and spikes pressure past the delivery check valve.',
          'Top the vertical assembly with an airtight pressure dome (2/3 air pocket, volume ~40× single-stroke delivery) that smooths violent pulses into steady pipe flow.',
          'Drill a tiny 1 mm snifter pinhole just below the delivery check valve so negative rebound pressure pulls tiny air bubbles every cycle, keeping the pressure chamber alive forever.'
        ],
        exerciseAr: 'اختبر نسبة رفع عالية جداً (مثل 50م من سقوط 2م) لمراقبة تحذير النسبة الهندسية H2/H1.',
        exerciseEn: 'Test a steep lift ratio like 50m from 2m drop to observe mechanical head-ratio advisories.'
      },
      {
        id: 'ram-m3',
        titleAr: 'حماية الرواسب، خزان التغذية (Standpipe)، وتصميم خط التوصيل العلوي الطويل',
        titleEn: 'Drive-Box Silt Traps, Intermediate Standpipes & Low-Friction Delivery Piping',
        durationMin: 14,
        objectiveAr: 'حماية الصمامات من الرمل والحصى وتقليل فاقد الاحتكاك في أنبوب الصعود الطويل للمزرعة.',
        objectiveEn: 'Prevent valve jamming from river grit and minimize uphill friction losses across 100–500 m pipelines.',
        keyPointsAr: [
          'إذا كان مصدر الماء نهراً بعيداً بطول >25 م عن المضخة، لا تمد أنبوب الدفع الحديدي 50 متراً! ضع خزاناً صغيراً مفتوحاً (Standpipe / Drive Box) عند الطول المثالي 4–6× H₁ تغذيه الساقية بماسورة واسعة عادية.',
          'ركّب مصفاة مزدوجة من الشبك المعدني + حوض ترسيب رمل قبل دخول أنبوب الدفع؛ فحصوة واحدة عالقة تحت الصمام النحاسي توقف الضخ فوراً.',
          'في أنبوب التوصيل العلوي (Delivery Pipe): يمكنك استخدام HDPE رخيص ومرن، لكن اختر قطراً مناسباً (25–32 مم للمزارع) لتجنب فاقد الاحتكاك عبر المسافات الطويلة (>200 م) وركّب حنفية تفريغ ضد التجمّد في الجبال.'
        ],
        keyPointsEn: [
          'If your creek sits >25 m away, never build a 50 m rigid drive pipe! Run a cheap wide feeder pipe into a small open masonry Drive Box positioned cleanly at 4.5–6× H1 above the ram.',
          'Fit a sediment settling trap and fine intake mesh screen—one tiny pebble wedged under the brass check seat stalls water-hammer cycling.',
          'Uphill delivery lines can safely use flexible HDPE pipe (25–32 mm) sized carefully so pipe friction stays <5% of static lift H2, with drain valves in frost zones.'
        ],
        exerciseAr: 'احسب طول أنبوب الدفع المثالي وأفضل قطر لخط التوصيل الصاعد لمسافة 180 م وارتفاع 22 م.',
        exerciseEn: 'Calculate ideal steel drive-pipe length and HDPE delivery diameter for a 180 m run climbing 22 m.'
      },
      {
        id: 'ram-m4',
        titleAr: 'معايرة عدد الضربات (45–75/دقيقة)، تخزين الجاذبية، والعائد الاقتصادي طوال العام',
        titleEn: 'Tuning Stroke Cadence (45–75 BPM), Hilltop Storage & Gravity Drip Economics',
        durationMin: 15,
        objectiveAr: 'ضبط وزن الصمام لزيادة كمية الماء الصاعد وربط الخزان العلوي بشبكة ري جاذبية صفر تكلفة.',
        objectiveEn: 'Fine-tune waste valve spring/weight for peak daily liters and pair rooftop/hilltop cisterns with drip lines.',
        keyPointsAr: [
          'عدِّل وزن صمام الكبس أو شد النابض حتى تسمع إيقاعاً ثابتاً يتراوح بين 45 و75 ضربة/دقيقة (الضربات البطيئة جداً ترفع لارتفاع أعلى بصبيب أقل، والسريعة تضاعف الصبيب للارتفاعات المتوسطة).',
          'بما أن الرام يضخ بصبيب هادئ متواصل 24 ساعة، خزّن ماء الليل والنهار في صهريج أرضي أو بركة مبطنة بأعلى نقطة في المزرعة (ضغط 0.8–1.5 بار بالجاذبية) لتشغيل شبكة التنقيط مجاناً!',
          'قارن اقتصادياً: رام نحاسي 2 بوصة يضخ ~6,000–12,000 لتر/يوم على ارتفاع 25 م يكلف مرة واحدة في العمر ويوفر سنوياً ما قيمته 600–1,400$ من الديزل أو الألواح الشمسية وبطارياتها.'
        ],
        keyPointsEn: [
          'Adjust waste valve bolt weights or spring tension to tune cadence between 45–75 beats/minute (slower strokes maximize head pressure, faster strokes maximize volume at modest lifts).',
          'Collect gentle 24/7 continuous discharge in a hilltop lined pond or masonry tank (10–15 m above crops = 1–1.5 Bar natural gravity drip pressure).',
          'Unit economics: a sturdy 2-inch ram pump delivering 6,000–12,000 L/day up 25 m replaces $600–$1,400/yr in diesel or battery replacements with 20+ year brass longevity.'
        ],
        exerciseAr: 'شاهد في النتائج كيف يغطي الرام احتياج بساتين المزرعة بالتنقيط مع توفير 100% من فاتورة الطاقة.',
        exerciseEn: 'Compare 24/7 ram pump daily tank accumulation against orchard drip water demand at zero fuel cost.'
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
      {
        questionAr: 'إذا كانت الساقية تبعد 60 متراً عن نقطة المضخة المناسبة، ما التصميم الهندسي الصحيح لأنبوب الدفع؟',
        questionEn: 'If your stream intake sits 60 meters away from the ideal lower ram site, how should you connect the drive pipe?',
        optionsAr: ['استخدام ماسورة عادية لنقل الماء إلى خزان مفتوح (Drive Box) يوضع عند المسافة المثالية 4.5–6× H₁ ومنه أنبوب دفع حديدي قصير للمضخة', 'مد 60 متراً من أنبوب الدفع الحديدي الرفيع بالكامل', 'وضع المضخة في الأعلى وسحب الماء من الأسفل بالشفط'],
        optionsEn: ['Feed a wide open pipe into a small masonry Drive Box located at 4.5–6× H1 above the ram, then run the rigid steel drive pipe from there', 'Run 60 m of narrow steel drive pipe directly', 'Mount the ram uphill and suck water up'],
        correctIndex: 0,
        explanationAr: 'طول أنبوب الدفع المفرط يبطئ التسارع المائي ويضعف الصدمة؛ والخزان الوسيط المفتوح يحافظ على الطول الهيدروليكي القياسي.',
        explanationEn: 'Overly long drive pipes choke flow acceleration; an open standpipe Drive Box resets the rigid drive length strictly to 4.5–6× H1.',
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
    summaryAr: 'تصميم متكامل لغرف التبريد بالفورتكس دون فريون: فيزياء مولد الدوامة وضبط نسبة البرد 65%، تجفيف الهواء (-20°م ندى) لمنع الجليد، بناء غرفة PIR 10 سم مانعة للتسرب، وتقييم كفاءة COP مع استغلال الطرف الحار +70°م.',
    summaryEn: 'Full Ranque-Hilsch cold storage project: vortex swirl internals & 65% cold mass tuning, 5µm moisture-trap drying, airtight 10cm PIR box design, +70°C hot-side drying recovery & honest COP economics.',
    prerequisitesAr: ['فهم حاجة أنبوب الفورتكس إلى هواء مضغوط جاف (5–8 بار) وتجفيف الرطوبة لمنع تجمد الفوهة', 'عزل حراري سميك 10 سم PIR لتقليل الفاقد الحراري لأدنى حد'],
    prerequisitesEn: ['Clean dry compressed air supply (5–8 Bar) with coalescing moisture trap', 'High-R-value 10cm polyurethane/PIR insulation to retain cooling inside cabinet'],
    conceptNodes: [
      { id: 'vx-1', labelAr: 'فصل الدوامة البارد 65% ومولد السويرل', labelEn: 'Swirl Generator & 65% Cold Split', tagAr: 'فيزياء', tagEn: 'Vortex', learnAnythingTopic: 'physics' },
      { id: 'vx-2', labelAr: 'تجفيف الهواء 5µm (منع انسداد الجليد)', labelEn: '5µm Air Dryer (Freeze Prevention)', tagAr: 'هواء جاف', tagEn: 'Filtration', learnAnythingTopic: 'engineering' },
      { id: 'vx-3', labelAr: 'غرفة عزل PIR 10 سم والأختام المغناطيسية', labelEn: '10cm PIR Panel & Magnetic Seals', tagAr: 'بناء الغرفة', tagEn: 'Cold Box', learnAnythingTopic: 'thermodynamics' },
      { id: 'vx-4', labelAr: 'أمانة COP واسترداد الطرف الساخن للتجفيف', labelEn: 'Honest COP & +70°C Dryer Loop', tagAr: 'كفاءة وجدوى', tagEn: 'Dual Heat', learnAnythingTopic: 'energy' },
    ],
    modules: [
      {
        id: 'vortex-m1',
        titleAr: 'فيزياء أنبوب الدوامة ومولد السويرل وضبط صمام المخروط على 65% تدفق بارد',
        titleEn: 'Vortex Internals: Swirl Generator, Counter-Vortex Mixing & Peak BTU 65% Cold Fraction',
        durationMin: 15,
        objectiveAr: 'توليد أقصى قدرة تبريد فعلية (واط/BTU) بدلاً من التبريد الوهمي منخفض التدفق.',
        objectiveEn: 'Tune hot-side cone valve to 65–70% cold mass fraction for peak refrigeration wattage.',
        keyPointsAr: [
          'يدخل الهواء المضغوط (5–7 بار) عبر 4–6 ثقوب مماسية دقيقة (Swirl Generator) ليدور بسرعة تفوق 500,000 دورة/دقيقة؛ الهواء المحيطي يسخن (+70°م) بينما اللب الداخلي يتمدد ويبرد حتى -20°م.',
          'الخطأ الشائع للمبتدئ: إغلاق صمام الساخن ليعطي -35°م في فوهة البرد — هذا يخفض كمية الهواء الباردة لـ 20% فتكون طاقة التبريد بالواط ضعيفة جداً! لغرف التبريد افتح البرد لـ 65–70% من التدفق الكلي لأعلى BTU.',
          'اختر طول الأنبوب الداخلي بحوالي 25–30× القطر الداخلي للأنبوب مع كاتم صوت (Muffler) عند المخارج لتخفيض الضجيج لما دون 72 dBA.'
        ],
        keyPointsEn: [
          'Compressed air (5–7 Bar) enters tangentially past a 4–6 slot swirl generator above 500,000 RPM—outer gas heats to +70°C while core air expands below -20°C.',
          'Common mistake: pinching the cone valve down for extreme -35°C cold air leaves only 20% mass flow! Target 65–70% cold fraction for maximum total refrigeration watts.',
          'Match vortex barrel length at 25–30× bore diameter and attach acoustic mufflers to both outlets to keep shop noise <72 dBA.'
        ],
        exerciseAr: 'أدخل حجم غرفة 4 م³ وأنبوبين عند ضغط 6 بار في حاسبة الفورتكس لقراءة كمية الهواء (لتر/دقيقة) وحرارة النفث البارد.',
        exerciseEn: 'Enter 4 m³ chamber, 2 active tubes, and 6 Bar pressure in the Vortex Cold Room calculator to review airflow & BTU/h output.'
      },
      {
        id: 'vortex-m2',
        titleAr: 'حماية الفوهة من التجمّد: مصفاة الماء 5µm وخط الأنابيب النظيف الخالي من الزيت',
        titleEn: 'Preventing Freeze Blockages: 5µm Coalescing Water/Oil Trap & Pneumatic Piping',
        durationMin: 14,
        objectiveAr: 'ضمان استقرار حرارة الفورتكس ساعات طويلة بدون توقف فجائي بسبب تشكل الثلج.',
        objectiveEn: 'Strip compressor oil mist and water condensate completely before the supersonic swirl nozzle.',
        keyPointsAr: [
          'الخطر رقم 1 في الورش الفلاحية: الهواء القادم من الكمبريسور أو الترومب الرطب يحتوي بخار ماء يتجمد فوراً على حافة الفوهة (-15°م) ويسد الأنبوب!',
          'الحل الإلزامي: ركّب وحدة FRL عالية التدفق تتكون من فاصل طرد مركزي للماء + فلتر 5 ميكرون (Coalescing Filter) + مصرف أوتوماتيكي قبل أنبوب الفورتكس مباشرة (دون مزيتة طبعاً!).',
          'استخدم خراطيم هواء بقطر لا يقل عن 12–16 مم (½ بوصة) لتفادي هبوط الضغط، لأن هبوط الضغط من 7 إلى 4 بار يخفض قدرة التبريد للنصف.'
        ],
        keyPointsEn: [
          '#1 field failure: damp compressor air freezes solid inside tiny swirl slots at -15°C!',
          'Mandatory hardware: fit an oversized 5-micron coalescing water/oil separator with auto-drain right at the vortex inlet (NEVER install an inline oil lubricator!).',
          'Pipe ≥12–16 mm (1/2-inch) supply lines close to the chamber so line pressure drop never steals precious cooling ΔT.'
        ],
        exerciseAr: 'تأكد في نتائج الفورتكس من متطلب التدفق (L/min) واختر ضاغطاً أو ترومب يغطي الضغط بوفرة.',
        exerciseEn: 'Inspect L/min compressed-air flow in Vortex results to verify pipe diameter and dryer capacity.'
      },
      {
        id: 'vortex-m3',
        titleAr: 'هندسة غرفة التبريد المعزولة (PIR 10 سم)، تهوية الضغط الزائد وتوزيع البرودة',
        titleEn: '10cm PIR Cold Box Construction, Overpressure Exhaust Venting & Uniform Air Circulation',
        durationMin: 15,
        objectiveAr: 'منع تسرب البرودة عبر الأبواب وتفادي اختناق تدفق الفورتكس بضغط راجع داخل الغرفة.',
        objectiveEn: 'Seal high-R polyurethane walls cleanly while providing a controlled warm air return bleed port.',
        keyPointsAr: [
          'ابنِ جدران وسقف وأرضية الغرفة بألواح الساندوتش المعزولة بولي يوريثان PIR سماكة 10 سم (قيمة R-30 تقريباً) مع غلق كل الفواصل بسيليكون البولي يوريثان وباب بأختام مطاطية مغناطيسية.',
          'ملاحظة فيزيائية دقيقة: أنبوب الفورتكس يضخ هواءً متجدداً إلى داخل الغرفة! لو كانت الغرفة محكمة 100% بلا ثقب عادم، سيرتفع الضغط الداخلي وتنخفض كفاءة الفورتكس؛ الحل: أنبوب عادم خلفي بقطر صغير أعلى نقطة سحب دافئة مزود بصمام رفرف خفيف يطرد الهواء الدافئ فقط.',
          'وزّع النفث البارد عبر قناة أفقية مثقبة في سقف الغرفة لتسقط البرودة بانتظام فوق الصناديق دون تجميد المحصول الملاصق للفوهة.'
        ],
        keyPointsEn: [
          'Build walls, roof, and floor with tongue-and-groove 10 cm PIR polyurethane panels (~R-30), sealing joints tightly with closed-cell foam and magnetic door gaskets.',
          'Critical detail: unlike sealed Freon coils, a Vortex tube pushes fresh air into the box! Add a small weighted flapper bleed port at the warm floor/door return so positive pressure never chokes nozzle velocity.',
          'Diffuse the cold jet along a perforated overhead PVC plenum so produce chills evenly without localized frostbite.'
        ],
        exerciseAr: 'قارن ساعات التشغيل اليومي لغرفة 4 م³ بعزل 10 سم PIR مقابل عزل رقيق 3 سم في حساب الأحمال.',
        exerciseEn: 'Compare daily runtime requirements for a 4 m³ chamber built with 10 cm PIR vs thin 3 cm foam.'
      },
      {
        id: 'vortex-m4',
        titleAr: 'أمانة تقييم الطاقة (COP) ومتى يكون الفورتكس مجدياً vs التبريد التقليدي + استرداد +70°م',
        titleEn: 'Honest COP Physics (~0.15), Ideal Use Cases & +70°C Hot-Side Heat Recovery',
        durationMin: 16,
        objectiveAr: 'اتخاذ القرار الهندسي والمالي الصائب قبل شراء المعدات وتوظيف الطرف الحار للربح.',
        objectiveEn: 'Deploy Vortex tubes where free hydro/wind air or dual cooling+drying offsets grid electrical cost.',
        keyPointsAr: [
          'التقييم العلمي الأمين: تشغيل أنبوب فورتكس عبر ضاغط كهربائي يستهلك طاقة أكبر بـ 6–10 مرات لكل وحدة تبريد من ضاغط الفريون العادي (COP ~0.12–0.18 مقابل ~2.5 للفريون) — لذا لا ينصح به للتشغيل المستمر 24/7 على كهرباء الشبكة!',
          'متى يتفوق الفورتكس مالياً وفنياً؟ 1) عند توفر ضغط هواء مجاني 24/7 من الترومب المائي أو طواحين الهواء 2) للتبريد الصدمي السريع لبضائع قصيرة المدى أو في ورش بلا فنيي فريون (صيانة = صفر قطع متحركة) 3) للاستفادة المزدوجة.',
          'الاستغلال المزدوج: وجّه الهواء الحار الجاف (+65–75°م، 35% من الإمداد) مباشرة إلى نفق تجفيف للأعشاب والتمور والطماطم فتغطي قيمة المجففات كلفة التشغيل بالكامل!'
        ],
        keyPointsEn: [
          'Engineering honesty: driving a Vortex tube with a grid electric piston compressor has COP ~0.12–0.18 vs ~2.5 for standard vapor chillers—never run electric compressors 24/7 for bulk cold storage.',
          'Where Vortex wins decisively: 1) paired with zero-watt Water Trompe or wind-driven air banks, 2) zero-maintenance spot shock chilling in harsh dust, and 3) co-generation.',
          'Dual monetization: duct the bone-dry +65–75°C hot exhaust directly through herb, date, or tomato drying trays so dried crop sales pay off the air supply!'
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
      {
        questionAr: 'عند ضبط صمام أنبوب الفورتكس لغرفة تبريد، لماذا نختار نسبة تدفق بارد ~65–70% بدلاً من 20% رغم أن 20% يعطي درجة برودة أدنى في المخرج؟',
        questionEn: 'When cooling an insulated chamber with a Vortex tube, why adjust the cone valve to ~65–70% cold fraction instead of 20% even though 20% yields a lower thermometer reading?',
        optionsAr: ['لأن كمية الهواء الكبيرة عند 65% تمنح أقصى قدرة تبريد إجمالية بالواط (BTU/h) مقارنة بهواء شحيح جداً عند 20%', 'لأن 20% يحرق المحاصيل', 'لإخراج الماء السائل من الفوهة'],
        optionsEn: ['Higher cold air mass flow at 65% extracts maximum total refrigeration watts (BTU/h) compared to tiny airflow at 20%', 'Because 20% burns produce', 'To pump liquid water'],
        correctIndex: 0,
        explanationAr: 'قدرة التبريد تساوي التدفق الكتلي × السعة الحرارية × فرق الحرارة؛ وتتحقق ذروة هذا الجداء عند نسبة بارد 65–70%.',
        explanationEn: 'Total cooling power equals mass flow × specific heat × ΔT; maximum total watts consistently peaks around 65–70% cold mass fraction.',
      },
    ],
  },
  {
    iconId: 'evaporative_cooler',
    category: 'offgrid',
    emoji: '🏺',
    levelAr: 'مبتدئ ← مصمم برادات تبخيرية',
    levelEn: 'Beginner → Zero-Power Evaporative Cooler Maker',
    durationMinutes: 50,
    learnAnythingSlug: 'thermodynamics',
    learnAnythingTitleEn: 'Passive Evaporative Cooling (Zeer Pot & Charcoal Walls)',
    titleAr: 'دورة صناعة البراد الصحراوي الفلاحي بدون كهرباء (جرار الفخار وغرف الفحم)',
    titleEn: 'Zero-Electricity Evaporative Cold Storage: Clay Zeer Pots & Charcoal Sheds',
    summaryAr: 'بناء برادات مزارع بـ 0 كهرباء لحفظ الحليب والأجبان والخضر 3–5 مرات أطول: فيزياء التبخر وحدود الرطوبة النسبية RH%، تصنيع جرار Zeer غير المطلية، هندسة غرف الفحم ذات التقطير الجاذبي، والنظافة وإطالة عمر المحاصيل.',
    summaryEn: 'Zero-electricity cold chain engineering: psychrometric wet-bulb ΔT limits vs RH%, nested unglazed clay Zeer pot fabrication, walk-in wet-charcoal wall sheds & anti-mold produce storage rules.',
    prerequisitesAr: ['التأكد من أن الفخار المستخدم غير مطلي بطلاء زجاجي حتى يعبر الماء بمسامه', 'تحديد مكان ظل كامل يتعرض لنسيم هواء مستمر'],
    prerequisitesEn: ['Use unglazed porous terracotta or coarse lump charcoal mesh', 'Locate chamber under full ventilated roof shade'],
    conceptNodes: [
      { id: 'ev-1', labelAr: 'فيزياء التبخر والرطوبة النسبية RH%', labelEn: 'Wet-Bulb Physics & RH% Boundaries', tagAr: 'مناخ', tagEn: 'Wet-Bulb', learnAnythingTopic: 'weather' },
      { id: 'ev-2', labelAr: 'جرار Zeer المسامية والرمل النهري المغسول', labelEn: 'Clay Zeer Pots & River Sand Pack', tagAr: 'فخار', tagEn: 'Zeer Pot', learnAnythingTopic: 'physics' },
      { id: 'ev-3', labelAr: 'غرفة الجدران الفحمية بالتنقيط الجاذبي', labelEn: 'Gravity-Drip Charcoal Walk-In Shed', tagAr: 'غرف الخضر', tagEn: 'Charcoal Shed', learnAnythingTopic: 'engineering' },
      { id: 'ev-4', labelAr: 'تصنيف المحاصيل ومنع العفن والترتيب الصحي', labelEn: 'Crop Compatibility & Hygiene Guard', tagAr: 'حفظ الغذاء', tagEn: 'Post-Harvest', learnAnythingTopic: 'agriculture' },
    ],
    modules: [
      {
        id: 'evap-m1',
        titleAr: 'فيزياء الرطوبة الكامنة (Wet-Bulb): أين ينجح التبريد التبخيري ومتى تضعف كفاءته؟',
        titleEn: 'Evaporative Psychrometrics: Exact Wet-Bulb ΔT Drop & Climate Zones',
        durationMin: 12,
        objectiveAr: 'تجنب الفشل في الأجواء الساحلية الرطبة والتنبؤ الدقيق بدرجة الحرارة الداخلية قبل البناء.',
        objectiveEn: 'Predict achievable internal temperature from ambient dry-bulb temperature and relative humidity (RH%).',
        keyPointsAr: [
          'كل غرام ماء يتبخر يمتص 2,260 جول من الحرارة المحيطة؛ عندما يتبخر الماء من الجدار نحو تيار هواء جاف، تسقط درجة حرارة الغرفة مقتربة من "حرارة البصلة الرطبة" (Wet-Bulb).',
          'في الصحراء والهضاب الداخلية الجافة (رطوبة 15–35% RH وحرارة 38°م): ينخفض البراد 12–17°م ليعمل بفعالية مذهلة (21–24°م مع رطوبة عالية تمنع ذبول الورقيات).',
          'في السواحل الرطبة جداً (>75% RH): الهواء مشبع بالبخار فلا يتبخر الماء بسرعة (<3–4°م هبوط فقط) — هنا يُنصح بالعزل الأرضي العميق أو الطاقة الشمسية بدلاً من الاعتماد الكلي على التبخر.'
        ],
        keyPointsEn: [
          'Every gram of water evaporating absorbs 2,260 Joules of latent heat, chilling chamber air steadily toward ambient Wet-Bulb temperature.',
          'In arid/semi-arid interiors (15–35% RH at 38°C), passive coolers deliver a sharp 12–17°C drop alongside crisp high storage humidity.',
          'Along humid coasts (>75% RH), air moisture saturation shrinks ΔT to ~3–4°C—understand local climate limits before investing.'
        ],
        exerciseAr: 'أدخل في الحاسبة رطوبة جو 25% مقابل 75% لترى الفرق الدرامي في درجة الحرارة الداخلية للبراد.',
        exerciseEn: 'Compare 25% RH vs 75% RH inside Evaporative Cooler to see wet-bulb cooling limits immediately.'
      },
      {
        id: 'evap-m2',
        titleAr: 'صناعة براد Zeer الفخاري المزدوج: اختيار الطين، الرمل المغسول، والوضع الظلي',
        titleEn: 'Double Clay Zeer Fabrication: Unglazed Porosity, Clean Sand & Shade Placement',
        durationMin: 13,
        objectiveAr: 'تجنب انسداد مسام الفخار بالأملاح أو تشققه والحصول على أقصى هبوط حراري منزلي أو مخبري.',
        objectiveEn: 'Construct leak-free nested terracotta coolers with washed river sand and zero ceramic glaze.',
        keyPointsAr: [
          'اختر وعاءين من الفخار الأحمر غير المطلي نهائياً بالورنيش أو الطلاء الزجاجي، بفارق قطر ≥10 سم؛ ضع الوعاء الصغير فوق طبقة 5 سم رمل في قاع الكبير ثم املأ الفراغ برمل نهري مغسول جيداً من الطين.',
          'أشبع الرمل بالماء البارد تدريجياً دون غمر حافة الوعاء الداخلي، وغطّ الفوهة بقطعة خيش أو قطن مبللة تتلامس أطرافها مع الرمل الرطب.',
          'ضع البراد دائماً فوق منصب شبكي (بعيداً 20 سم عن الأرض الساخنة) في ظل تام مع تيار نسيم مستمر، وافرك جدار الفخار الخارجي بفرشاة كل شهر لإزالة أملاح الماء العسر.'
        ],
        keyPointsEn: [
          'Nest a smaller unglazed terracotta pot inside a 10cm-wider outer pot over a 5 cm base layer of washed coarse river sand (never fine salty clay sand).',
          'Keep the sand damp—not flooded—twice daily and drape clean damp cotton burlap across the mouth touching the wet sand perimeter.',
          'Elevate pots 20 cm on slatted racks under deep ventilated shade and monthly brush off white mineral crusts deposited by hard water.'
        ],
        exerciseAr: 'احسب في الحاسبة كمية الماء اللازمة يومياً للحفاظ على براد سعة 100 كجم خضر أو أجبان.',
        exerciseEn: 'Estimate daily wetting water for a clay Zeer bank storing 100 kg milk/cheese or greens.'
      },
      {
        id: 'evap-m3',
        titleAr: 'بناء غرفة الخضر الواسعة بجدران الفحم النباتي المبلل (Charcoal Cooler Shed)',
        titleEn: 'Walk-In Produce Shed Using Wet Charcoal Wire-Mesh Walls & Gravity Drip',
        durationMin: 13,
        objectiveAr: 'بناء مخزن يتسع لـ 2–10 أطنان صناديق مزرعة بـ 0 واط كهرباء وبمواد رخيصة متوفرة محلياً.',
        objectiveEn: 'Engineer durable termite-proof wire-framed charcoal walls with closed-loop drip collection.',
        keyPointsAr: [
          'اصنع هيكلاً مزدوج الشبك المعدني المجلفن بسمك 12–15 سم حول جدران الغرفة (أو في اتجاه الرياح السائدة + الجانبين) واملأه بقطع فحم الخشب الخشن مقاس 3–6 سم (الفحم مقاوم للتعفن ويمتص الماء بسخاء).',
          'أنشئ سقفاً مزدوجاً: سقف داخلي معزول + مظلة علوية بارتفاع 40 سم فوقه تسمح بمرور الهواء الحار وتمنع شمس الظهيرة من لمس سقف الغرفة، مع مدخنة تهوية صغيرة.',
          'ثبّت خزان ماء جاذبي فوق المظلة ينقط ببطء عبر خراطيم مثقبة أعلى جدران الفحم، واجمع الفائض في قناة خرسانية سفلية لإعادة استعماله بعد الترشيح.'
        ],
        keyPointsEn: [
          'Frame double 12–15 cm galvanized weld-mesh walls packed with clean 3–6 cm lump hardwood charcoal—rot-resistant and massive evaporative surface area.',
          'Build a double-roof fly-shade (40 cm ventilated air gap between sun roof and insulated ceiling) to block 100% solar radiation.',
          'Gravity-drip water along perforated top wall headers from an overhead tank and recapture excess runoff cleanly in bottom gutters.'
        ],
        exerciseAr: 'احسب ماء الترطيب اليومي المطلوب لغرفة فحم بسعة 2 م³ أو 6 م³ عند حرارة الصيف 38°م.',
        exerciseEn: 'Size daily wetting water for a 2 m³ or 6 m³ charcoal cooler shed under 38°C summer air.'
      },
      {
        id: 'evap-m4',
        titleAr: 'جدول توافق المحاصيل داخل الغرف الرطبة وإطالة العمر التسويقي 3–5 مرات',
        titleEn: 'Crop Storage Compatibility, Ethylene Separation & Anti-Mold Shelf Hygiene',
        durationMin: 12,
        objectiveAr: 'تفادي تعفن البصل والثوم بسبب الرطوبة العالية أو اسوداد الموز وتلف الخضر بغاز الإيثيلين.',
        objectiveEn: 'Store leafy greens, tomatoes, dairy & berries safely inside high-RH coolers while keeping dry alliums outside.',
        keyPointsAr: [
          'ممتاز داخل البراد التبخيري (رطوبة 80–90% باردة): الطماطم الناضجة، الخيار، الفلفل، الباذنجان، الورقيات، الجزر، التين، العنب، الحليب واللبن والبيض (تدوم 3–5× أطول دون ذبول!).',
          'ممنوع وضعه داخل غرفة الفحم الرطبة: البصل الجاف، الثوم، البطاطا المخزنة طويلاً، والتمور الجافة لأن الرطوبة العالية (85%) تنشط إنباتها وتعفنها! هذه تُحفظ في مخزن جاف مظلل.',
          'رتّب الصناديق على طبليات بلاستيكية مرفوعة عن الأرضية بمسافات هوائية، ولا تخلط الطماطم/التفاح المنتج للإيثيلين قرب الخيار والخس في نفس الرف.'
        ],
        keyPointsEn: [
          'Ideal for evaporative high-RH storage: tomatoes, cucumbers, peppers, leafy greens, carrots, okra, fresh figs, milk cans & eggs—staying crisp 3–5× longer.',
          'Keep OUT of wet evaporative sheds: cured dry onions, garlic, bulk potatoes, and dry dates—high 85% RH triggers sprouting and storage mold!',
          'Stack vented crates on raised pallets off the floor and keep ethylene emitters (ripe tomatoes/apples) separated from sensitive greens and cucumbers.'
        ],
        exerciseAr: 'خطّط تقسيم الرفوف داخل غرفة الفحم لمحاصيل مزرعتك الموسمية لتخفيض نسبة التلف لما دون 5%.',
        exerciseEn: 'Plan ventilated crate zoning for farm produce inside your charcoal shed to cut post-harvest losses below 5%.'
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
      {
        questionAr: 'أي من المحاصيل التالية يُمنع تخزينه داخل غرف الفحم التبخيرية ذات الرطوبة النسبية المرتفعة (85% RH)؟',
        questionEn: 'Which crops should NOT be stored inside high-humidity (~85% RH) evaporative charcoal rooms?',
        optionsAr: ['البصل الجاف والثوم والتمور الجافة لأن الرطوبة العالية تحفز نمو الفطريات والإنبات', 'الطماطم والخيار والسبانخ والجزر', 'الألبان والجبن الطازج في أوانٍ مغلقة'],
        optionsEn: ['Cured dry onions, garlic, and dry dates because 85% moisture triggers mold & premature sprouting', 'Tomatoes, cucumbers, greens, and carrots', 'Sealed dairy jars and fresh eggs'],
        correctIndex: 0,
        explanationAr: 'البصل والثوم والحبوب والتمور تحتاج هواءً جافاً (<65% RH)، بينما تتألق الخضر الطازجة والورقيات في البراد التبخيري.',
        explanationEn: 'Cured alliums and dry dates require <65% RH airflow, whereas high-moisture vegetables thrive in cool 85% RH evaporative sheds.',
      },
    ],
  },
  {
    iconId: 'solar_chimney_dryer',
    category: 'offgrid',
    emoji: '☀️',
    levelAr: 'مبتدئ ← مهندس تجفيف شمسي',
    levelEn: 'Beginner → Passive Solar Dryer Builder',
    durationMinutes: 55,
    learnAnythingSlug: 'solar-drying',
    learnAnythingTitleEn: 'Thermosyphon & Solar Chimney Dryer Engineering',
    titleAr: 'دورة تصميم المجفف الشمسي الطبيعي بتيار المدخنة (0 مراوح و0 كهرباء)',
    titleEn: 'Passive Solar Chimney Dryers: Black Collector Sizing & Convective Draft',
    summaryAr: 'بناء مجفف شمسي احترافي بـ 0 مراوح و0 كهرباء: معادلة مساحة المجمّع الأسود (0.24 م²/كجم ماء) والمدخنة السوداء، التجفيف غير المباشر ≤42°م للأعشاب مقابل المباشر للثمار، بناء الصواني الغذائية وبوابة منع ندى الليل، والتعبئة الآمنة (<12% حبوب / <13% فاكهة).',
    summaryEn: 'Full passive solar dryer blueprint: matte-black collector area (0.24 m²/kg moisture) & buoyancy stack sizing, indirect ≤42°C herb cabinet vs tomato/fig tunnels, stainless tray airflow spacing, night-dew damper control & aflatoxin-safe storage.',
    prerequisitesAr: ['تمييز الفرق بين المجفف المباشر (للطماطم/التين) وغير المباشر (للأعشاب والنعناع)', 'لوح امتصاص أسود مطفي وبولي كربونات مزدوج مقاوم لـ UV'],
    prerequisitesEn: ['Direct vs indirect UV-shielded herb drying chambers', 'Matte-black absorber sheet + UV polycarbonate/glass glazing'],
    conceptNodes: [
      { id: 'sc-1', labelAr: 'المجمع الشمسي الأسود وزاوية خط العرض', labelEn: 'Black Collector Area & Tilt Angle', tagAr: 'تسخين', tagEn: 'Collector', learnAnythingTopic: 'solar' },
      { id: 'sc-2', labelAr: 'تيار المدخنة الحرارية (0 مراوح)', labelEn: 'Buoyancy Thermal Chimney Stack', tagAr: 'تهوية', tagEn: 'Chimney', learnAnythingTopic: 'physics' },
      { id: 'sc-3', labelAr: 'المباشر (طماطم/تين) vs غير المباشر (أعشاب)', labelEn: 'Direct Fruit vs Shaded ≤42°C Herbs', tagAr: 'جودة اللون', tagEn: 'Quality', learnAnythingTopic: 'botany' },
      { id: 'sc-4', labelAr: 'شبك ستانلس، بوابة الندى، وتخزين <12%', labelEn: 'Night Dew Damper & <12% Storage', tagAr: 'تخزين', tagEn: 'Hygiene', learnAnythingTopic: 'food-science' },
    ],
    modules: [
      {
        id: 'dry-m1',
        titleAr: 'معادلة المجمّع الشمسي وطول المدخنة: كيف يصعد الهواء بدون مروحة كهربائية؟',
        titleEn: 'Collector Area (0.24 m²/kg Water) & Vertical Stack Physics Without Electric Fans',
        durationMin: 14,
        objectiveAr: 'توليد سحب هوائي دافئ مستمر عبر صواني المنتج لمنع العفن وتسريع التجفيف دون كهرباء.',
        objectiveEn: 'Size intake vents, black absorber plate & black exhaust chimney for strong natural convective draft.',
        keyPointsAr: [
          'الهواء الساخن أخف من البارد: عند تسخينه في الصندوق الأسود المائل (زاوية ميل ≈ خط العرض الجغرافي + 10°، مثل 35–42° شمالاً بالمنطقة المغاربية) يرتفع طبيعياً، وتزيد المدخنة السوداء العلوية (1.5–2.5 م) فرق الكثافة لتضاعف سرعة السحب!',
          'قاعدة التصميم القياسية: كل 1 كجم ماء مطلوب تبخيره باليوم المشمس يحتاج ~0.24 م² من مساحة المجمّع الشمسي الأسود المعزول من الأسفل بـ 5 سم صوف صخري أو فوم.',
          'اجعل مساحة مدخل الهواء السفلي المزود بشبك حشرات، ومساحة المقطع العرضي للمدخنة مساوية لـ ~5–8% من إجمالي مساحة المجمّع لمنع اختناق السحب (Choking).'
        ],
        keyPointsEn: [
          'Warm air rises naturally up an insulated matte-black collector sloped ~latitude + 10° (e.g., 35–42° tilt); adding a matte-black 1.5–2.5 m chimney boosts buoyancy draft dramatically.',
          'Sizing rule: budget ~0.24 m² of bottom-insulated (5 cm rockwool) black absorber plate per kg of water moisture evaporated per sunny day.',
          'Keep both lower screened air intake and upper chimney cross-section at 5–8% of collector area so convective draft flows freely without stalling.'
        ],
        exerciseAr: 'أدخل دفعة 100 كجم برطوبة 75% في حاسبة المجفف الشمسي لحساب مساحة اللوح الأسود وارتفاع المدخنة وكمية الماء المتبخر.',
        exerciseEn: 'Enter 100 kg batch @ 75% initial moisture inside Passive Solar Dryer to read m² collector area & chimney height.'
      },
      {
        id: 'dry-m2',
        titleAr: 'المباشر للطماطم والتين vs غير المباشر (≤42°م) لحماية الزيوت والكلوروفيل بالأعشاب',
        titleEn: 'Indirect Shaded Cabinets (≤42°C Herbs) vs Direct Solar Tunnels (Tomatoes & Figs)',
        durationMin: 14,
        objectiveAr: 'الحصول على نعناع وزعتر أخضر عطري بدرجة تصدير وطماطم وتين مجفف بلون جذاب.',
        objectiveEn: 'Pick exact UV shielding and max thermal limits per crop type so sensitive flavors never bleach or scorch.',
        keyPointsAr: [
          'للمنتجات العطرية والطبية (نعناع، زعتر، ورد، إكليل، زعفران، حبوب لقاح): اجعل غرفة الصواني معتمة مظللة يدخلها فقط الهواء الدافئ النظيف القادم من المجمّع (≤40–42°م)؛ الشمس المباشرة فوق البنفسجية تبيض اللون وتبخر الزيوت الثمينة!',
          'للخضر والفواكه السميكة (طماطم، تين، مشمش، فلفل أحمر): يُمكن استخدام التجفيف شبه المباشر أو غرف البولي كربونات ذات الحماية UV عند 50–58°م لتسريع التبخر بأمان.',
          'التحضير القبلي (Blanching/Citric): غمس الطماطم أو التين والمشمش 30 ثانية في محلول حامض الليمون 1% (أو ملح خشن على شرائح الطماطم) يحافظ على اللون الزاهي ويمنع الأكسدة.'
        ],
        keyPointsEn: [
          'Delicate culinary/medicinal herbs (mint, thyme, rosemary, rose, pollen): keep trays inside a shaded opaque cabinet fed solely by warm ≤40–42°C collector air—direct UV bleaches chlorophyll and volatilizes essential oils.',
          'Fleshy produce (sliced tomatoes, halved figs, apricots, chili): thrives in semi-direct UV-filtering polycarbonate tunnels reaching 50–58°C safely.',
          'Pre-treat thick fruit/tomato slices with a 1% citric acid dip or coarse sea-salt dusting to preserve vibrant crimson/gold color naturally.'
        ],
        exerciseAr: 'قارن ساعات التجفيف ودرجة الحرارة القصوى لـ 100 كجم نعناع مقابل 100 كجم طماطم في الحاسبة.',
        exerciseEn: 'Compare collector airflow settings between delicate herbs (≤42°C) and tomatoes/figs (55°C).'
      },
      {
        id: 'dry-m3',
        titleAr: 'هندسة الصواني، سمك الفرش (≤1.5 سم)، وتوزيع التهوية المتساوي داخل الخزانة',
        titleEn: 'Food-Grade Mesh Tray Spacing, Thin Loading (≤1.5 cm) & Baffle Airflow Balancing',
        durationMin: 13,
        objectiveAr: 'منع وجود بقع رطبة في الصواني العليا أو احتراق الصواني القريبة من المخرج الحراري.',
        objectiveEn: 'Load trays for uniform laminar airflow without choking buoyancy draft or starving upper shelves.',
        keyPointsAr: [
          'اصنع الصواني من شبك ستانلس غذائي 304 (أو شبك فيبرغلاس خالي من الألمنيوم المطلي/المعادن الصدئة) بمسافة رأسية ≥10–12 سم بين كل صينية والتي فوقها.',
          'أكبر خطأ يسبب العفن: تكديس الأوراق أو شرائح الفاكهة بسمك >2 سم؛ افرد طبقة رقيقة ≤1.5 سم (حمل قياسي 3–5 كجم/م² للخضر و1.5–2 كجم/م² للأعشاب) وبادل مكان الصواني العليا بالسفلى منتصف النهار.',
          'استخدم حاجز توجيه مائل (Deflector Baffle) في قاع غرفة الصواني لتوزيع الهواء الدافئ من الأمام والخلف بالتساوي على كل الأرفف.'
        ],
        keyPointsEn: [
          'Fabricate trays from food-safe 304 stainless wire mesh with ≥10–12 cm vertical gap between shelves so warm air washes both faces.',
          'Loading rule: never pile slices >1.5 cm thick! Stick to 3–5 kg/m² for sliced fruit or 1.5–2 kg/m² for leafy herbs, rotating top/bottom trays midday.',
          'Mount an angled aluminum air-deflector baffle at the cabinet floor inlet so warm draft splits uniformly across every tray shelf.'
        ],
        exerciseAr: 'احسب عدد الصواني المطلوب (1×1 م لكل صينية) لتجفيف 60 كجم محصول طازج في دورة واحدة.',
        exerciseEn: 'Calculate number of 1×1 m mesh trays required for a single 60 kg batch without over-stacking.'
      },
      {
        id: 'dry-m4',
        titleAr: 'بوابة إغلاق ندى المساء وفحص الرطوبة القاطع (<12% حبوب / <14% ثمار) ضد الأفلاتوكسين',
        titleEn: 'Night-Dew Damper Protocol & Safe Moisture Thresholds (<12% Seeds) vs Aflatoxin',
        durationMin: 14,
        objectiveAr: 'حماية المنتج الجاف من إعادة امتصاص رطوبة الليل ومنع السموم الفطرية في المخزن.',
        objectiveEn: 'Shut nighttime humidity out via intake/exhaust dampers and verify conditioning <12–14% before sealing bags.',
        keyPointsAr: [
          'أهم خطوة ينساها المبتدئ: قبل غروب الشمس بنصف ساعة، أغلق بوابتي الهواء (السفلية والعليا) لكي لا يمتص المحصول المبرد رطوبة ندى الليل ويعود رطباً في الصباح!',
          'في صومعة تجفيف البذور والحبوب (Thermosyphon Grain): جفف الذرة والفول السوداني والسمسم وحبة البركة لما دون 11–12% رطوبة لمنع فطريات Aspergillus والسموم الفطرية المسرطنة (Aflatoxin).',
          'اترك المنتج الجاف يبرد في أوعية محكمة مفتوحة ببطء ساعة (Conditioning) حتى لا يتكثف البخار داخل أكياس التغليف، ثم عبئه محكماً بعيداً عن الضوء.'
        ],
        keyPointsEn: [
          'Mandatory sunset habit: shut both lower intake and chimney exhaust damper flaps 30 minutes before sundown so cooling produce never re-absorbs humid night dew!',
          'For grain and oilseeds (maize, sesame, nigella, peanuts), dry strictly below 11–12% moisture to eliminate toxic Aspergillus / Aflatoxin storage molds.',
          'Cool batches completely out of direct sun prior to moisture-barrier vacuum or mylar bagging so zero internal condensation forms.'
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
      {
        questionAr: 'ما الإجراء الإجباري قبل غروب الشمس في المجفف الشمسي الطبيعي لمنع عودة الرطوبة للمحصول؟',
        questionEn: 'What mandatory daily action must operators perform 30 minutes before sunset in a passive solar dryer?',
        optionsAr: ['إغلاق بوابات دخول الهواء والمدخنة لمنع تسلل ندى الليل الرطب إلى الصواني الباردة', 'رش الصواني بالماء البارد ليلاً', 'فتح جميع الأبواب على مصراعيها طوال الليل'],
        optionsEn: ['Close lower intake and chimney exhaust dampers tightly so cooling crops do not re-absorb humid night dew', 'Mist trays with cold water overnight', 'Leave every door wide open overnight'],
        correctIndex: 0,
        explanationAr: 'إغلاق البوابات ليلاً يحبس الدفء المتبقي ويعزل المنتج شبه الجاف عن رطوبة الندى المرتفعة ليلاً.',
        explanationEn: 'Sealing dampers overnight retains residual warmth and stops cool dry produce from re-absorbing night moisture.',
      },
    ],
  },
  {
    iconId: 'olla_coil_irrigation',
    category: 'offgrid',
    emoji: '🌀',
    levelAr: 'مبتدئ ← خبير ري ومضخات نهرية',
    levelEn: 'Beginner → Olla & Spiral Wheel Builder',
    durationMinutes: 60,
    learnAnythingSlug: 'irrigation',
    learnAnythingTitleEn: 'Buried Clay Olla Irrigation, Spiral Coil & Rope Pumps',
    titleAr: 'دورة الري بالقدور الفخارية المدفونة والناعورة الحلزونية ومضخة الحبل (0 كهرباء)',
    titleEn: 'Buried Olla Irrigation (-65% Water), River Spiral Wheel & PVC Rope Pump',
    summaryAr: 'ثلاث تقنيات ري وضخ ميكانيكية بـ 0 كهرباء: فيزياء التوازن الأسموزي بقدور Olla المدفونة (-65% هدر ماء) ومسافات الغرس، تصنيع عجلة الناعورة الحلزونية Wirtz بتيار النهر، وبناء مضخة الحبل والغسالات للآبار ≤15م مع الصيانة السريعة.',
    summaryEn: 'Complete zero-electricity irrigation & water-lifting toolkit: porous buried clay Olla tension seepage (-65% water), Wirtz river spiral coil wheel engineering, DIY PVC rope-washer well pump construction & seasonal orchard scaling.',
    prerequisitesAr: ['للقدور: استخدام جرار طينية غير مطلية تسرّب الماء ببطء وبمسافة مناسبة للجذور', 'للناعورة: ساقية/نهر جارٍ بتيار ≥0.7 م/ث'],
    prerequisitesEn: ['Porous unglazed terracotta clay jars for Ollas', 'Flowing stream ≥0.7 m/s for spiral river wheel pumps'],
    conceptNodes: [
      { id: 'ol-1', labelAr: 'قدور Olla المدفونة والتوازن الجذري (-65%)', labelEn: 'Subsurface Clay Olla Root Seepage', tagAr: 'ري موفر', tagEn: 'Olla', learnAnythingTopic: 'agronomy' },
      { id: 'ol-2', labelAr: 'تركيب الجرار وحمايتها من التملح والشتل', labelEn: 'Olla Spacing, Covers & Salt Flush', tagAr: 'تطبيق حقلي', tagEn: 'Layout', learnAnythingTopic: 'soil-science' },
      { id: 'ol-3', labelAr: 'الناعورة الحلزونية Wirtz بتيار النهر', labelEn: 'Wirtz Stream Spiral Hose Pump', tagAr: 'ضخ نهري', tagEn: 'Spiral Wheel', learnAnythingTopic: 'mechanics' },
      { id: 'ol-4', labelAr: 'مضخة الحبل والغسالات PVC للآبار ≤15م', labelEn: 'DIY PVC Rope-Washer Well Pump', tagAr: 'ضخ آبار', tagEn: 'Rope Pump', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'olla-m1',
        titleAr: 'الري المدفون بالقدور الفخارية Olla: التوازن الهيدروليكي للتربة وتوفير 65% ماء',
        titleEn: 'Porous Buried Clay Olla Physics: Suction Equilibrium & 65% Water Conservation',
        durationMin: 15,
        objectiveAr: 'تطبيق تقنية الري الأقدم والأكثر كفاءة للبساتين والشجيرات بدون مضخات أو أنابيب منقطات تنسد.',
        objectiveEn: 'Cut desert/arid orchard watering frequency to once weekly with zero mechanical clogging.',
        keyPointsAr: [
          'ادفن جرة فخارية غير مطلية مسامية (8–15 لتر للأشجار، 3–5 لتر للخضر) حتى عنقها، على بُعد 25–40 سم من ساق الشتلة أو بين كل شجرتين؛ واملأها بماء نظيف مغطى دائماً بغطاء فخاري/حجر لمنع البعوض والتبخر.',
          'تلتف الجذور الدقيقة حول الجدار الرطب: حين تجف التربة تسحب الرطوبة من مسام الفخار بفضل التوتر المائي للتربة، وحين تصل التربة للسعة الحقلية يتوقف الرشح تلقائياً (صمام ذاتي بـ 0 إلكترونيات!).',
          'السطح العلوي للتربة يبقى جافاً تماماً فتتموت الحشائش الضارة ويتضاعف المحصول بتوفير 60–70% من مياه السقي!'
        ],
        keyPointsEn: [
          'Bury unglazed porous terracotta jars (8–15 L for trees, 3–5 L for row vegetables) up to the neck with a fitted stone/clay lid blocking mosquitoes and surface evaporation.',
          'Root-zone soil moisture tension pulls water outward gently when dry and automatically shuts off seepage once soil reaches field capacity.',
          'Dry topsoil starves competitive surface weeds and slashes total desert orchard water demand by 60–70%.'
        ],
        exerciseAr: 'أدخل 100 شجرة مثمرة في الحاسبة وقارن استهلاك الماء الأسبوعي بالقدور الفخارية مع الري السطحي.',
        exerciseEn: 'Enter 100 orchard trees inside Olla & Spiral Wheel Irrigation to compare weekly water savings.'
      },
      {
        id: 'olla-m2',
        titleAr: 'الربط التسلسلي للجرار بالخزان المركزي وصيانة المسام من أملاح الماء العسر',
        titleEn: 'Gravity Auto-Fill Daisy-Chaining & Descaling Terracotta Pores',
        durationMin: 13,
        objectiveAr: 'التحول من ملء مئات القدور يدوياً بالسطل إلى شبكة أوتوماتيكية بعوامة واحدة + حماية المسام.',
        objectiveEn: 'Automate filling across hundreds of orchard Ollas via a low-pressure buried float manifold.',
        keyPointsAr: [
          'لبساتين الأشجار الكبيرة (>50 جرة): اثقب قاع الجرات وربطها بخراطيم PVC/PE رفيعة موصولة لبرميل أرضي ذي عوامة ميكانيكية منخفضة الضغط (~0.5–1 م ارتفاع فوق سطح الأرض)، فتبقى جميع الجرار ممتلئة أوتوماتيكياً!',
          'اختبر نفاذية الجرة قبل الدفن: يجب أن تسرب 10–15% من حجمها خلال 24 ساعة في الهواء؛ الفخار المخبوز بدرجة حرارة مفرطة لا يرشح الماء جيداً.',
          'استعمل ماءً مصفّى قليل الملوحة نسبياً (EC <2.5 dS/m) وفي حال انسداد المسام بعد سنوات، انقع الجرة 24س في ماء مع 5% خل طبيعي لإذابة الكلس واستعادة المسامية.'
        ],
        keyPointsEn: [
          'For large >50-tree orchards, connect buried Olla bases in parallel via thin 12 mm PE tubing fed from a single low-head float barrel (~0.5 m head) for hands-free automatic refilling!',
          'Pre-test raw pots before burying: good low-fire unglazed clay sweats ~10–15% of capacity over 24 hours in shaded open air.',
          'Feed sediment-filtered water and flush any calcium-crusted pots after 3–5 seasons in a 5% natural vinegar bath to reopen clay pores.'
        ],
        exerciseAr: 'خطّط شبكة ربط تسلسلي لـ 60 جرة بحوض مركزي واحسب سعة البرميل اللازم لإمداد أسبوعي.',
        exerciseEn: 'Size a low-pressure header barrel serving 60 daisy-chained orchard Ollas over a 7-day autonomous cycle.'
      },
      {
        id: 'olla-m3',
        titleAr: 'هندسة عجلة الناعورة الحلزونية (Wirtz Spiral Pump): اللفات 50/50 والوصلة الدوارة',
        titleEn: 'Wirtz Stream Spiral Coil Wheel Engineering: 50/50 Air-Water Slugs & Rotary Seal',
        durationMin: 16,
        objectiveAr: 'رفع ماء الأنهار والسواقي الجارية لارتفاع 5–12م بتيار النهر فقط بدون أي وقود.',
        objectiveEn: 'Coil HDPE hose on a stream paddle wheel with leak-free rotary hub union to push uphill.',
        keyPointsAr: [
          'لف خرطوم البولي إيثيلين (قطر 32–50 مم) بلفات متلاصقة دائرية (4–7 لفات) حول محيط عجلة تطفو نصفها مغموراً في تيار نهر ≥0.7–1.2 م/ث مزودة بزعانف دفع خشبية/معدنية.',
          'سر الضغط (50% ماء + 50% هواء): لأن العجلة تدور وتخرج فوهة الخرطوم من الماء ثم تغطس، يدخل نصف لفة ماء ونصف لفة هواء بالتناوب؛ تتضاعف هذه الأعمدة المتعاقبة لتضغط الماء عبر المحور المركزي لارتفاع 5–12 م!',
          'أهم قطعة بالصيانة: وصلة المحور الدوارة (Rotary Union Seal) الموصلة بأنبوب الضفة الثابت؛ استعمل وصلة نحاسية ذات حلقتي O-Ring مشحمة جيداً أو عمود غلفنة بختم مطاطي لتجنب ضياع الضغط.'
        ],
        keyPointsEn: [
          'Coil 4–7 tight spiral turns of 32–50 mm polyethylene hose around a stream-driven paddle wheel submerged roughly 50% into a ≥0.7–1.2 m/s current.',
          'Hydrostatic secret: alternating water scoops and air gulps compress cumulatively inside consecutive spiral turns, building 5–12 meters of delivery head through the hub!',
          'Mount a heavy-duty dual O-ring brass Rotary Union Seal at the axle exit so high-pressure water enters the fixed bank delivery pipe cleanly without leaking.'
        ],
        exerciseAr: 'اختبر "مضخة الناعورة الحلزونية" لقطر عجلة 1.5م و4 لفات لمعرفة الصبيب اليومي باللتر.',
        exerciseEn: 'Simulate a 1.5 m Wirtz Spiral Wheel in the calculator to inspect hourly & daily river pumping liters.'
      },
      {
        id: 'olla-m4',
        titleAr: 'تصنيع مضخة الحبل والغسالات PVC للآبار ≤15 م (بدّال يدوي/دراجة/رياح)',
        titleEn: 'Fabricating DIY PVC Rope-Washer Well Pumps (≤15m Depth) With Scrap Tire Pistons',
        durationMin: 16,
        objectiveAr: 'تركيب مضخة آبار سطحية رخيصة يصونها الفلاح بنفسه بمفك وسكين في 10 دقائق.',
        objectiveEn: 'Build zero-seal vertical PVC riser rope pumps driven by hand crank, pedal bicycle or small windmill.',
        keyPointsAr: [
          'البساطة المطلقة: حبل نايلون مضفر (8–10 مم) متواصل الحلقات تمر عليه أقراص مطاطية دائرية مقطوعة من إطارات سيارات مستعملة كل 35–40 سم، مع فاصل عقدة في الحبل لتثبيت كل قرص.',
          'يدخل الحبل من أسفل البئر داخل دليل خرساني مقلوب ليلتف ويصعد داخل أنبوب PVC مقوى (قطر يتطابق بدقة مع الأقراص بفارق خلوص 1–1.5 مم فقط) — فترتفع أعمدة الماء بانسيابية رائعة دون صمامات معدنية معقدة!',
          'اربط البكرة العلوية (المصنوعة من إطارين حديديين ملحومين على شكل V) بذراع تدوير يدوي أو بدال دراجة قديمة أو مروحة رياح لتضخ 1,200–2,500 لتر/ساعة من عمق 10–15 م بأقل مجهود.'
        ],
        keyPointsEn: [
          'Zero seals or brass valves: cut tight rubber washer pistons from old car tires, knot-lock them every 35–40 cm along a continuous 8–10 mm braided nylon rope loop.',
          'Guide the rope around a submerged concrete/PVC bottom pulley and pull it up a rigid PVC riser pipe sized just 1–1.5 mm wider than the rubber pistons.',
          'Drive the top V-rimmed tire pulley via hand crank, stationary bicycle frame, or farm windmill to raise 1,200–2,500 L/hr reliably from 10–15 m wells.'
        ],
        exerciseAr: 'اختر وضع "مضخة الحبل PVC" واحسب عدد اللترات اليومية عند عمق 8 أمتار وقطر أنبوب 32 مم.',
        exerciseEn: 'Test PVC Rope-Washer Pump @ 8m well depth and 32 mm riser diameter inside the calculator.'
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
      {
        questionAr: 'ما الفجوة المثالية (الخلوص) بين قطر الأقراص المطاطية والقطر الداخلي لأنبوب الصعود في مضخة الحبل (Rope Pump)؟',
        questionEn: 'What clearance gap between rubber washer pistons and the inner PVC riser pipe yields smooth high efficiency in a DIY Rope Pump?',
        optionsAr: ['خلوص دقيق بنحو 1 إلى 1.5 مم لمنع التسرب السريع دون احتكاك قاسٍ يمزق الحبل', 'فجوة واسعة 25 مم يمر منها كل الماء ساقطاً', 'تثبيت الأقراص بالمسامير داخل الأنبوب'],
        optionsEn: ['Tight 1–1.5 mm clearance so water seals cleanly upward with minimal sliding friction', 'Wide 25 mm gap letting water drop back down', 'Nailing pistons solidly to pipe walls'],
        correctIndex: 0,
        explanationAr: 'خلوص 1–1.5 مم يسمح بانزلاق الحبل بخفة مع حجز 90%+ من عمود الماء الصاعد عند السرعة المعتدلة.',
        explanationEn: 'A slim 1–1.5 mm gap balances low pulling resistance with >90% volumetric water capture up the riser pipe.',
      },
    ],
  },
  {
    iconId: 'vortex_hybrid_plant',
    category: 'offgrid',
    emoji: '🛸',
    levelAr: 'حصري وسري 🔒 — خبير هندسي',
    levelEn: 'Exclusive Secret 🔒 — Flagship Engineering',
    durationMinutes: 65,
    learnAnythingSlug: 'thermodynamics',
    learnAnythingTitleEn: 'Hybrid Vortex Cold Storage & Exhaust Recovery',
    titleAr: 'منظومة الفورتكس الهجينة المستقلة: السر الهندسي لبنك الثلج PCM وتجفيف +75°م 🔒',
    titleEn: 'Exclusive Flagship Blueprint: Hybrid Vortex + Eutectic PCM Bank + +75°C Dryer 🔒',
    summaryAr: 'المخطط الحصري المتكامل لكسر استهلاك الكمبريسور بنسبة 80%: شحن خزان الهواء ميكانيكياً (ترومب/رياح) + عمود السيليكا (-20°م ندى)، هندسة ألواح الثلج الملحي 23% NaCl PCM للثبات 24س، نفق التجفيف المضاد للتيار +75°م، وإدارة النبض والجدوى.',
    summaryEn: 'Proprietary flagship multi-stage cold-chain & crop-dryer system: mechanical air receiver charging, -20°C dew-point silica dryer, sealed 23% NaCl eutectic PCM bank (24h hold from 4h pulsed run), counter-flow +75°C crop dryer & dual-revenue ROI.',
    prerequisitesAr: ['أنابيب الفورتكس الأساسية', 'عزل PIR 12 سم', 'تحضير ألواح المحلول الملحي 23% NaCl PCM محكمة اللحام'],
    prerequisitesEn: ['Basic Ranque-Hilsch Vortex Tubes', '12 cm PIR insulation', 'Hermetically sealed 23% NaCl eutectic brine PCM plates'],
    conceptNodes: [
      { id: 'vhp-1', labelAr: 'شحن خزان الهواء (12 بار) وعمود -20°م ندى', labelEn: '12 Bar Receiver & -20°C Silica Dryer', tagAr: 'تغذية هوائية', tagEn: 'Air & Dew', learnAnythingTopic: 'mechanics' },
      { id: 'vhp-2', labelAr: 'بنك الثلج الملحي 23% NaCl PCM (ثبات 24س)', labelEn: '23% NaCl Eutectic PCM Cold Bank', tagAr: 'تخزين 24س', tagEn: 'PCM Bank', learnAnythingTopic: 'refrigeration' },
      { id: 'vhp-3', labelAr: 'نفق الاسترجاع المضاد +75°م لتجفيف المحاصيل', labelEn: '+75°C Counter-Flow Crop Dryer', tagAr: 'تجفيف مجاني', tagEn: 'Heat Recovery', learnAnythingTopic: 'thermodynamics' },
      { id: 'vhp-4', labelAr: 'برمجة النبضات 4–5س والجدوى المزدوجة', labelEn: '4–5h Pulsed Dispatch & Dual ROI', tagAr: 'اقتصاديات', tagEn: 'Dual ROI', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'vhp-m1',
        titleAr: 'السر الهندسي الأول: خزان الضغط 12 بار وتجفيف الهواء إلى نقطة ندى -20°م',
        titleEn: 'Stage 1 Air Conditioning: 12 Bar Receiver Banks & Regenerable -20°C Silica Desiccant',
        durationMin: 16,
        objectiveAr: 'القضاء نهائياً على تجمد الفوهة وتخزين الطاقة الهوائية من الرياح أو الماء أو PTO الجرار.',
        objectiveEn: 'Eliminate nozzle icing 100% and buffer off-grid wind/hydro air into high-pressure steel receivers.',
        keyPointsAr: [
          'سر الحماية الأول: الهواء المضغوط الرطب يتجمد داخل فوهة الفورتكس عند وصوله لما دون الصفر! بعد فاصل الماء والطرد المركزي 5 ميكرون، يمر الهواء عبر عمودين توأميين مملوءين بحبيبات السيليكا جل الزرقاء لخفض نقطة الندى إلى -20°م قبل الفورتكس.',
          'لأعلى استقلالية عن الكهرباء: اشحن خزانات استقبال فولاذية تتحمل 10–12 بار عبر ترومب مائي أو مكبس يديره طاحونة رياح أو تشغيل سريع نصف ساعة لـ PTO الجرار مع صمام تخفيض ضغط (Regulator) يثبت الإمداد للفورتكس عند 6.8 بار.',
          'سر الصيانة الذكي: استغل عادم الفورتكس الحار (+75°م) مرة أسبوعياً لمدة 20 دقيقة لإعادة تنشيط وتجفيف عمود السيليكا المشبع بالرطوبة مجاناً!'
        ],
        keyPointsEn: [
          'Protection #1: after the 5µm coalescing trap, route supply air through twin packed silica-gel desiccant towers dropping dew point strictly below -20°C so internal swirl slots never frost shut.',
          'Buffer mechanical wind/hydro/PTO energy inside 10–12 Bar steel receiver tanks behind a precision regulator feeding steady 6.8 Bar to the vortex manifold.',
          'Zero-waste regeneration: pipe a 20-minute weekly bypass of the +75°C hot vortex exhaust back through the saturated desiccant column to bone-dry and reactivate silica beads for free!'
        ],
        exerciseAr: 'راجع حجم خزان الاستقبال والضغط التشغيلي اللازمين لتشغيل نبضي لمدة ساعة في الحاسبة.',
        exerciseEn: 'Calculate air receiver liter capacity and pressure drop margin for pulsed off-grid runs.'
      },
      {
        id: 'vhp-m2',
        titleAr: 'السر الثاني: ألواح الثلج الملحي الأيوتكتيكي 23% NaCl PCM (ثبات الغرفة 24 ساعة)',
        titleEn: 'Stage 2 Thermal Battery: 23% NaCl Eutectic Brine PCM Plates for 24h Autonomy',
        durationMin: 17,
        objectiveAr: 'تخزين البرودة الكامنة داخل ألواح معدنية لتحويل 4–5 ساعات تشغيل نبضي إلى تبريد مستمر 24س.',
        objectiveEn: 'Store massive -21°C latent cold in sealed HDPE/stainless brine plates so cold rooms hold steady 24/7.',
        keyPointsAr: [
          'بدلاً من تبريد هواء فارغ يتبدد بمجرد فتح الباب، وجّه نفث الفورتكس المتجمد (-22°م) مباشرة عبر صفوف ألواح رقيقة مسطحة (سمك 3 سم) مصنوعة من ستانلس 316 أو HDPE محكم مملوءة بمحلول ملحي أيوتكتيكي مشبع (23.3% ملح نقي NaCl + 76.7% ماء مع ترك 10% فراغ للتمدد!).',
          'هذا الخليط يتجمد بالكامل عند -21.1°م ويمتص حرارة كامنة هائلة (~230 ك.جول/كجم)؛ وبإضافة عزل PIR سمك 12 سم حول الغرفة، يكفي شحن الألواح 4–5 ساعات فقط نهاراً لتبقى الغرفة باردة 24 ساعة بدون ضجيج!',
          'تستطيع تعديل التركيز الملحِي لـ 10% NaCl إذا أردت درجة حفظ خضر وألبان هادئة عند -6°م إلى +2°م بدلاً من التجميد.'
        ],
        keyPointsEn: [
          'Instead of chilling empty air that escapes on every door opening, blast the -22°C vortex jet across slim 3 cm sealed 316 stainless or HDPE plates filled with 23.3% NaCl eutectic brine (leaving 10% expansion headspace!).',
          'Eutectic 23.3% brine freezes crisp at -21.1°C (~230 kJ/kg latent enthalpy); inside a 12 cm PIR chamber, charging plates for just 4–5 hours holds steady storage temperatures for a full 24h silent cycle!',
          'Swap salt mix down to 10% NaCl for -6°C chilled dairy/produce plate buffers without deep-freezing fresh greens.'
        ],
        exerciseAr: 'في حاسبة المنظومة الهجينة، اضبط الضغط على 7 بار وغرفة 6 م³ وقارن عدد ساعات النبض مع وزن ألواح PCM المطلوبة.',
        exerciseEn: 'Set 7 Bar and 6 m³ chamber inside the calculator to inspect required PCM plate mass & daily pulse hours.'
      },
      {
        id: 'vhp-m3',
        titleAr: 'السر الثالث: استرداد 100% من الطرف الحار +75°م في نفق التجفيف المضاد للتيار',
        titleEn: 'Stage 3 Dual Monetization: Counter-Flow +75°C Dry Exhaust Crop Tunnel',
        durationMin: 16,
        objectiveAr: 'تحويل العادم الحار الجاف من طاقة مهدرة إلى خط تجفيف عالي القيمة للأعشاب والتين والطماطم.',
        objectiveEn: 'Monetize bone-dry +65–85°C hot exhaust through insulated multi-tray herb and fruit drying ducts.',
        keyPointsAr: [
          'الربح المزدوج: كل أنبوب فورتكس يضخ 35% من الهواء جافاً تماماً (رطوبة نسبية <2%) وساخناً (+65 إلى +85°م). مرر هذا الهواء داخل قناة معزولة تمر عبر صواني الأعشاب والطماطم أو الفحم المضغوط فتجف بسرعة فائقة!',
          'اضبط صمام المخروط الحار بحيث يحقق 65% تدفق بارد لـ PCM و35% هواء تجفيف حار، وإذا احتجت تجفيف أعشاب عطرية لا تتحمل >42°م، افتح صمام خلط هواء محيط بارد تلقائياً ليعدل حرارة مدخل الصواني.',
          'معدل الاسترداد: كل 1,000 لتر/دقيقة هواء فورتكس يخرج ~350 لتر/دقيقة هواء تجفيف خالٍ من البخار يجفف دفعات مستمرة بالتوازي مع حفظ المنتجات بالثلاجة.'
        ],
        keyPointsEn: [
          'Dual revenue: 35% of supply exits completely moisture-stripped (<2% RH) at +65–85°C—duct it counter-flow across insulated produce or briquette drying trays.',
          'Set the hot-end cone valve cleanly at 65% cold fraction; when drying delicate mint/chamomile (≤42°C cap), bleed controlled ambient air via a bypass louver ahead of the first tray.',
          'Every 1,000 L/min total supply generates ~350 L/min bone-dry heated air alongside peak cold storage output.'
        ],
        exerciseAr: 'افتح وضع "التبريد الصدمي + تجفيف الأعشاب" واحسب كمية المحصول المجفف يومياً من عادم التبريد.',
        exerciseEn: 'Select Dual Flash Chiller mode to check daily dry herb output recovered directly from cold-room exhaust.'
      },
      {
        id: 'vhp-m4',
        titleAr: 'نظام التحكم بالنبض الأوتوماتيكي (Thermal Duty Cycle) وتحليل الجدوى المزدوجة للمزرعة',
        titleEn: 'Automated Pulsed Control Loops & Combined Cold+Dry ROI Engineering',
        durationMin: 16,
        objectiveAr: 'أتمتة إيقاف وتزويد النظام حسب درجة ذوبان PCM وحساب العائد الشامل للمزرعة.',
        objectiveEn: 'Use simple thermostatic valves on PCM core temperature to slash air demand 80% and compute full payback.',
        keyPointsAr: [
          'اربط حساس حرارة مغروساً في وسط أحد ألواح الـ PCM بصمام سولينويد كهربائي صغير (12 فولت شمسية) أو صمام تمدد ميكانيكي: يفتح تدفق الفورتكس فقط عندما تصعد حرارة اللوح فوق -14°م ويغلق تلقائياً عند بلوغ -20°م، مما يكسر الاستهلاك 75–80%!',
          'في فترات الذروة الزراعية (حصاد التين، التمر، التوت، الأسماك أو الأعشاب): تبيع المزرعة الأعشاب المجففة ناصعة الخضرة بالتوازي مع تأمين تبريد صدمي يحفظ الفواكه والألبان دون كهرباء شبكة.',
          'عمر المنظومة يتجاوز 15 عاماً لأن أنبوب الفورتكس الستانلس وألواح HDPE لا تحتوي أي ضاغط فريون يحترق أو غاز تبريد ينضب.'
        ],
        keyPointsEn: [
          'Control pulsed operation via a single thermal switch bolted to the core PCM plate (opening 12V air valve above -14°C and shutting off at -20°C), cutting daily air demand by 75–80%!',
          'During peak seasonal harvest (figs, berries, fish, milk, herbs), the dual plant earns high-margin dried botanical sales directly off the cold room’s waste heat.',
          'With zero refrigerant leaks and zero moving parts inside the chamber, hardware lasts >15 years reliably in off-grid zones.'
        ],
        exerciseAr: 'قارن اقتصاديات غرفة الفورتكس الهجينة PCM لمدة 5 سنوات مع تكلفة تشغيل مولد ديزل ومبرد تقليدي.',
        exerciseEn: 'Review 5-year net farm payback when co-monetizing dried produce alongside zero-Freon cold storage.'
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
      {
        questionAr: 'لماذا يجب ترك 10% فراغاً هوائياً داخل ألواح المحلول الملحي 23% NaCl PCM قبل إغلاقها، وكيف يُعاد تنشيط السيليكا جل مجاناً؟',
        questionEn: 'Why leave 10% headspace inside sealed 23% NaCl PCM plates, and how can saturated silica-gel towers be regenerated at zero cost?',
        optionsAr: ['لمنع انفجار الألواح عند تمدد التجمّد عند -21°م، وتجفيف السيليكا أسبوعياً بتمرير عادم الفورتكس الحار +75°م', 'لمنع خروج الملح للطبخ فقط وتبريد السيليكا بالماء', 'لرفع درجة الانجماد إلى +40°م'],
        optionsEn: ['To prevent burst rupture during -21°C ice expansion, while regenerating silica gel weekly using hot +75°C vortex exhaust air', 'Only to pour cooking salt later', 'To raise freeze point to +40°C'],
        correctIndex: 0,
        explanationAr: 'يتمدد الماء المتجمد ~9% حجماً داخل اللوح، كما أن عادم الفورتكس الجاف +75°م يعيد للسيليكا جل قدرتها على الامتصاص بسهولة.',
        explanationEn: 'Brine freezing expands ~9% in volume inside rigid containers, and bone-dry +75°C exhaust reactivates desiccant beads cleanly.',
      },
    ],
  },
  {
    iconId: 'animal_manure_fertilizer',
    category: 'agro',
    emoji: '🌱',
    levelAr: 'مبتدئ ← خبير أسمدة عضوية',
    levelEn: 'Beginner → Organic NPK Producer',
    durationMinutes: 55,
    learnAnythingSlug: 'composting',
    learnAnythingTitleEn: 'Thermophilic Animal Manure Composting & NPK Pelleting',
    titleAr: 'صناعة الأسمدة العضوية والمركبة NPK من المخلفات الحيوانية',
    titleEn: 'Animal Manure Composting, NPK Granulation & Aerated Bio-Tea Production',
    summaryAr: 'منصة عملية لتحويل روث الأبقار والأغنام وزرق الدواجن إلى ثروة سمادية معقمة: هندسة الكومة، ضبط C:N عند 28:1 وتثبيت الأمونيا، التعقيم الحراري 55–68°م، التحبيب NPK التجاري وشاي التنقيط.',
    summaryEn: 'Complete project masterclass converting cattle, sheep & poultry manure into sanitized humic compost: windrow engineering, C:N 28:1 N-locking, 55–68°C thermophilic sanitation & NPK pelleting/drip tea.',
    prerequisitesAr: ['فهم نسبة الكربون للنيتروجين C:N', 'مقياس حرارة طويل 60 سم للكومة ومقياس EC/pH'],
    prerequisitesEn: ['Understanding C:N 28:1 carbon-nitrogen stoichiometry', '60 cm long-stem core thermometer & EC/pH meter'],
    conceptNodes: [
      { id: 'mnf-1', labelAr: 'تأسيس المكمورة والصرف ومنصة الهواء', labelEn: 'Impervious Pad & Windrow Sizing', tagAr: 'تأسيس', tagEn: 'Pad Design', learnAnythingTopic: 'engineering' },
      { id: 'mnf-2', labelAr: 'موازنة C:N 28:1 وتثبيت الأمونيا بالجبس', labelEn: 'C:N 28:1 & Biochar/Gypsum N-Lock', tagAr: 'خلطة', tagEn: 'C:N 28:1', learnAnythingTopic: 'chemistry' },
      { id: 'mnf-3', labelAr: 'التعقيم الحراري 55–68°م (منحنى الفحص)', labelEn: '55–68°C Thermophilic Sanitation', tagAr: 'تعقيم', tagEn: 'Sanitation', learnAnythingTopic: 'microbiology' },
      { id: 'mnf-4', labelAr: 'التحبيب NPK (رطوبة 12%) وشاي 120 ميش', labelEn: 'NPK Pelleting & 120-Mesh Drip Tea', tagAr: 'تسويق', tagEn: 'NPK Value', learnAnythingTopic: 'irrigation' },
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
          'المخلفات الحيوانية (وخصوصاً زرق الدجاج C:N ≈ 7:1) تفقد 40–55% من النيتروجين كغاز أمونيا وتحرق الجذور إن استُعملت طازجة بدون تخمير.',
          'اضبط الخلطة إلى C:N = 25–30:1 بمزج 3 أجزاء روث + 1.5 جزء تبن أو قش مفروم (2–5 سم)، وأضف 3–5% فحم حيوي مطحون (Biochar) و2% جبس زراعي لتثبيت الأمونيوم (NH₄⁺).',
          'اضبط الرطوبة الأولية عند 55–60% (اختبار العصر باليد: يتماسك الخليط كإسفنجة رطبة دون تساقط قطرات ماء).'
        ],
        keyPointsEn: [
          'Raw poultry manure (C:N ~7:1) volatilizes 40–55% of nitrogen as ammonia and scorches roots via excess salts and organic acids.',
          'Blend 3 parts manure with ~1.5 parts chopped dry straw (2–5 cm) to reach C:N 25–30:1, plus 3–5% crushed biochar & 2% gypsum to bind ammonium.',
          'Target 55–60% starting moisture (squeeze test: holds firm clump shape with moist sheen but zero dripping).'
        ],
        exerciseAr: 'جرب في الحاسبة 1000 كجم روث في وضع "سماد الدواجن المحبب" لمشاهدة كمية التبن والفحم الحيوي والجبس اللازمة.',
        exerciseEn: 'Test 1,000 kg poultry manure in the calculator to get exact straw, biochar/gypsum & watering quantities.'
      },
      {
        id: 'mnf-m2',
        titleAr: 'هندسة المكمورة (Windrow) والتهوية القسرية لمنع التعفن اللاهوائي',
        titleEn: 'Windrow Geometry, Impervious Concrete Pad & Passive/Forced Aeration',
        durationMin: 12,
        objectiveAr: 'بناء موقع تسميد منظم يمنع تلوث المياه الجوفية ويحفظ الأكسجين >10% داخل الكومة.',
        objectiveEn: 'Design trapezoidal windrows (1.5–1.8m high) over sloped seepage pads to maintain >10% pore O₂.',
        keyPointsAr: [
          'ابنِ الكومة بارتفاع 1.5–1.7 م وعرض قاعدة 2.2–2.5 م على أرضية مائلة (1–2%) نحو حوض جمع العصارة لإعادة رشها على الكومة.',
          'في المزارع الصغيرة، ضع أنابيب PVC مثقبة بقطر 110 مم أفقياً أسفل الكومة لخلق تهوية طبيعية مدفوعة بالحرارة الصاعدة (Passive Chimney Aeration).',
          'تحكم في حجم الجزيئات حتى تتراوح المسامية الهوائية بين 35–45%؛ فالكبس الزائد يطرد الأكسجين وينتج غاز كبريتيد الهيدروجين H₂S.'
        ],
        keyPointsEn: [
          'Stack trapezoidal windrows 1.5–1.7 m tall and 2.2–2.5 m wide on a 1–2% sloped pad draining leachate into a recirculation sump.',
          'Embed perforated 110 mm PVC aeration pipes horizontally under small farm piles to induce natural convective chimney O₂ inflow.',
          'Maintain 35–45% free air space—excess compaction excludes oxygen and triggers sour H₂S odor.'
        ],
        exerciseAr: 'احسب أبعاد المكمورة اللازمة لاستيعاب روث حظيرتك الأسبوعي بكثافة رطبة ~650 كجم/م³.',
        exerciseEn: 'Calculate trapezoidal windrow length needed for your weekly barn manure tonnage (~650 kg/m³ wet bulk density).'
      },
      {
        id: 'mnf-m3',
        titleAr: 'التعقيم الحراري 55–68°م (قتل بذور الأعشاب)، وبروتوكول التقليب 3-6-9-15',
        titleEn: 'Thermophilic 55–68°C Pathogen Sanitation & Core-Temp Turning Protocol',
        durationMin: 14,
        objectiveAr: 'ضمان القضاء التام على بذور الحشائش والنيماتودا والسالمونيلا دون احتراق الكائنات المفيدة.',
        objectiveEn: 'Hold the 55–68°C thermophilic window safely for >72h consecutive cycles per zone without over-heating (>72°C).',
        keyPointsAr: [
          'تصل الكومة إلى 55–65°م خلال 48–72 ساعة؛ حافظ على بقاء القلب ≥55°م لمدة 3 أيام متواصلة ثم قلّب الكومة بوضع الطبقة الخارجية في المركز (تغطية شاملة بحد أدنى 3–5 تقليبات خلال 21 يوماً).',
          'إذا تجاوزت الحرارة 70–72°م قَلّب فوراً ورش ماءً لأن الحرارة المفرطة تقتل البكتيريا المحبة للحرارة وتحول السماد إلى رماد عقيم.',
          'معيار النضج الكيميائي الآمن للزرع: C:N < 18:1، موصلية EC < 3.5 dS/m (مخفف 1:5)، ودرجة حرارة مستقرة قريبة من حرارة الجو مع رائحة تراب الغابات.'
        ],
        keyPointsEn: [
          'Hold core temp ≥55°C for 3 consecutive days per turn—fold outer cool edges into the core over 3–5 turns across 21 days for 100% weed-seed & Salmonella destruction.',
          'If core temperature spikes past 70–72°C, turn and moisten immediately to avoid killing beneficial thermophiles and inducing chemical charring.',
          'Finished compost QA thresholds: final C:N <18:1, 1:5 EC <3.5 dS/m, pH 6.8–7.8, and ambient stability with sweet forest-humus smell.'
        ],
        exerciseAr: 'اختبر كومة بدرجة حرارة 45°م داخل الحاسبة لملاحظة التنبيه الذكي لمرحلة التعقيم الحراري، ثم بدّل إلى 62°م.',
        exerciseEn: 'Test 45°C vs 62°C pile core temp in the calculator to observe pathogen sanitation threshold feedback.'
      },
      {
        id: 'mnf-m4',
        titleAr: 'التحبيب التجاري NPK، شاي الكمبوست المهوى 48س، واقتصاديات التعبئة 25 كجم',
        titleEn: 'NPK Pellet Granulation (<12% Moisture), 120-Mesh Compost Tea & Commercial Margins',
        durationMin: 14,
        objectiveAr: 'رفع هامش الربح 4–6 أضعاف عبر التحبيب المخصب أو تصنيع المستخلصات السائلة القابلة للضخ.',
        objectiveEn: 'Convert cured humic compost into dust-free bagged NPK granules or drip-ready bio-tea concentrates.',
        keyPointsAr: [
          'لإنتاج حبيبات NPK عضوية معدنية: جفف الكمبوست الناضج لغربلته على 2–3 مم (رطوبة 18–22% عند الكبس)، أضف صخر الفوسفات الطبيعي وبودرة الكبريت الزراعي والبنتونيت (2%) كمادة رابطة، ثم جفف الحبيبات لـ ≤12% رطوبة.',
          'لشاي الكمبوست السائل: انقع 10 كجم كمبوست ناضج في كيس مسامي داخل 200 لتر ماء خالٍ من الكلور مع 0.5–1 لتر دبس سكر وتهوية مستمرة 24–48 ساعة (DO >6 مجم/لتر)، وصفِّ عبر شبكة 120 ميش قبل التقطير.',
          'تعبئة الكمبوست المحبب في شوالات UV 25 كجم مضاد للرطوبة ترفع السعر التجاري للطن من 30$ (روث خام) إلى 180–260$/طن.'
        ],
        keyPointsEn: [
          'For organo-mineral NPK pellets: screen cured compost to 2–3 mm at 18–22% moisture, fortify with rock phosphate/elemental sulfur + 2% bentonite binder, extrude, and dry ≤12% moisture.',
          'For 48h Aerated Compost Tea: steep 10 kg mature compost in a porous mesh sock inside 200 L dechlorinated water + 0.5–1 L molasses with vigorous air stone bubbling (DO >6 mg/L), then strain 120-mesh for drip.',
          'Value upgrade: bagging granulated bio-NPK into 25 kg UV-lined sacks multiplies net farm revenue 5–8× above raw manure dumping.'
        ],
        exerciseAr: 'قارن صافي العائد في الحاسبة بين بيع طن كمبوست سائب مقابل التحبيب 25 كجم وإنتاج شاي التنقيط.',
        exerciseEn: 'Compare loose compost tonnage revenue vs bagged NPK pellet value & liquid drip tea yield in the calculator.'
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
      {
        questionAr: 'ما الشرطان الأساسيان لضخ شاي الكمبوست في شبكات الري بالتنقيط دون انسداد النقاطات أو نمو بكتيريا لاهوائية ضارة؟',
        questionEn: 'What two conditions guarantee safe drip-fertigation of Aerated Compost Tea without emitter clogging or anaerobic pathogens?',
        optionsAr: ['تهوية نشطة مستمرة (DO >6 مجم/ل) طوال 24–48س والترشيح عبر مصفاة 120 ميش قبل الحقن', 'تخزين الشاي في برميل مغلق بدون هواء لمدة شهر', 'حقن الشاي مع التبن غير المصفى'],
        optionsEn: ['Vigorous continuous aeration (DO >6 mg/L) for 24–48h plus 120-mesh fine filtration before injection', 'Storing un-aerated for 30 days sealed', 'Injecting unfiltered straw sludge'],
        correctIndex: 0,
        explanationAr: 'الأكسجين المذاب المرتفع يحفظ تفوق البكتيريا الهوائية النافعة، ومصفاة 120 ميش تحمي فتحات النقاطات من الانسداد.',
        explanationEn: 'High dissolved oxygen prevents anaerobic pathogens while 120-mesh screening protects narrow drip emitters.',
      },
    ],
  },
  {
    iconId: 'trompe_air_compressor',
    category: 'offgrid',
    emoji: '🌊',
    levelAr: 'مبتدئ ← خبير هندسة هيدروليكية',
    levelEn: 'Beginner → Zero-Grid Pneumatic Builder',
    durationMinutes: 55,
    learnAnythingSlug: 'fluid-mechanics',
    learnAnythingTitleEn: 'Water Trompe Hydraulic Air Compression',
    titleAr: 'دورة كمبريسور شلال المياه (Trompe — ضغط 3 إلى 8 بار بلا كهرباء)',
    titleEn: 'Hydraulic Trompe Air Compressor: 3–8 Bar Compressed Air With Zero Moving Parts',
    summaryAr: 'بناء أقدم وأذكى كمبريسور في التاريخ يعمل بجاذبية الماء فقط: فيزياء الشفط الفنتوري وتوازن العمود الهيدروستاتيكي (10م/بار)، تصميم البئر وغرفة الفصل تحت الأرض، والربط مع الفورتكس وتهوية الأسماك.',
    summaryEn: 'End-to-end zero-moving-part Trompe blueprint: Venturi air entrainment sizing, 10m-per-bar isothermal shaft & chamber construction, H2O mist separation, Vortex/Airlift coupling & seasonal flow stabilization.',
    prerequisitesAr: ['ساقية أو قناة جارية بفرق ارتفاع 3–10 أمتار', 'خزان فصل غاز/ماء محكم الغلق يتحمل الضغط'],
    prerequisitesEn: ['Flowing stream with 3–10m elevation head', 'Pressure-rated underground air/water separation vessel'],
    conceptNodes: [
      { id: 'trp-1', labelAr: 'رأس السحب الفنتوري وشبك التصفية', labelEn: 'Intake Screens & Venturi Head', tagAr: 'شفط الهواء', tagEn: 'Venturi', learnAnythingTopic: 'physics' },
      { id: 'trp-2', labelAr: 'عمود الضغط الإيزوثيرمي 10م/بار', labelEn: 'Isothermal Column (10m/Bar)', tagAr: 'فيزياء الضغط', tagEn: 'Hydrostatics', learnAnythingTopic: 'thermodynamics' },
      { id: 'trp-3', labelAr: 'خزان الفصل السفلي ومصيدة التكثيف', labelEn: 'Underground Separator & Drain', tagAr: 'تصميم الخزان', tagEn: 'Separator', learnAnythingTopic: 'engineering' },
      { id: 'trp-4', labelAr: 'الربط مع الفورتكس والآبار والمزارع السمكية', labelEn: 'Vortex, Airlift & Pond Aeration', tagAr: 'تطبيقات 24/7', tagEn: 'Coupling', learnAnythingTopic: 'aquaculture' },
    ],
    modules: [
      {
        id: 'trp-m1',
        titleAr: 'الفيزياء العبقرية للترومب: كيف يضغط الماء الساقط الهواء بدون أجزاء متحركة؟',
        titleEn: 'Trompe Physics: How Falling Water Compresses Air Without Any Pistons',
        durationMin: 14,
        objectiveAr: 'فهم سر الضغط الإيزوثيرمي البارد الذي يتفوق على الضاغط الكهربائي في جفاف الهواء.',
        objectiveEn: 'Understand isothermal hydrostatic compression and why Trompe air exits cooler and drier than piston compressors.',
        keyPointsAr: [
          'عند سقوط ماء الساقية داخل أنبوب عمودي عبر فوهة شفط متعددة الفتحات (Venturi)، تنسحب فقاعات الهواء معه للأسفل رغماً عن طفوها طالما سرعة النزول >1.2–1.5 م/ث.',
          'بمجرد دخول الخليط لغرفة فصل مدفونة، ينفصل الهواء لأعلى القبة مضغوطاً بوزن عمود الماء الصاعد (~1 بار لكل 10.2 أمتار عمق عمود ماء!).',
          'لأن الماء يمتص حرارة الانضغاط أولاً بأول (انضغاط إيزوثيرمي)، يخرج الهواء بارداً، خالياً 100% من أي زيوت، وأقل رطوبة من الضاغط الميكانيكي الساخن.'
        ],
        keyPointsEn: [
          'As stream water drops down a vertical shaft past radial air intake tubes (Venturi), tiny bubbles get entrained downward as long as shaft velocity exceeds bubble rise rate (>1.2–1.5 m/s).',
          'Inside a deep buried separation chamber, air floats to the domed ceiling compressed strictly by the rising tailwater column (~1 Bar per 10.2 m head).',
          'Because water absorbs all heat of compression isothermally, Trompe air exits cool, 100% oil-free, and drier than hot piston compressors.'
        ],
        exerciseAr: 'في حاسبة Trompe، أدخل 40 لتر/ثانية وسقوط 8 أمتار ولاحظ قدرة الكيلووات المجانية المستمرة 24/24 ساعة.',
        exerciseEn: 'Enter 40 L/s stream flow and 8m head inside the Trompe calculator to inspect 24/7 free kW & output Bar.'
      },
      {
        id: 'trp-m2',
        titleAr: 'تصميم رأس الشفط، عمود السقوط، وتلافي فقدان الهواء عبر المخرج المائي',
        titleEn: 'Air-Entrainment Head Sizing, Shaft Velocity & Tailpipe Seal Engineering',
        durationMin: 14,
        objectiveAr: 'منع هروب فقاعات الهواء مع الماء العائد للنهر وضمان صبيب هواء مضغوط مستقر.',
        objectiveEn: 'Prevent air blow-by out the discharge riser while avoiding intake vortex choking.',
        keyPointsAr: [
          'اجعل سرعة نزول الماء في الماسورة الهابطة بين 1.5 و2.5 م/ث (حجم الهواء المسحوب ≈ 0.4–0.6× حجم الماء تقريباً عند السقوط الحر المناسب).',
          'يجب أن يكون قطر حجرة الفصل واسعاً (≥4× قطر ماسورة السقوط) لتنخفض سرعة الماء داخلها إلى <0.3 م/ث فتتحرر كل الفقاعات للأعلى قبل خروج الماء.',
          'اربط أنبوب المخرج المائي بـ U-Trap أو قاعدة منخفضة في أسفل الغرفة لتشكل ختماً مائياً دائماً يمنع تسرب الهواء المضغوط إلى النهر.'
        ],
        keyPointsEn: [
          'Keep downward water velocity in the downcomer pipe at 1.5–2.5 m/s so air entrainment reaches 40–60% of water volume flow.',
          'Size the underground separator width ≥4× the downcomer diameter so water slows below 0.3 m/s and 100% of air bubbles disengage upward.',
          'Draw tailwater discharge from the bottom sump floor to maintain a permanent water seal and stop pressurized air from blowing out the outlet.'
        ],
        exerciseAr: 'احسب قطر أنبوب النزول وغرفة الفصل في الحاسبة لتدفق نهر 35 لتر/ثانية بحيث لا تهرب الفقاعات.',
        exerciseEn: 'Size downcomer diameter and separator cross-section for 35 L/s stream flow inside the Trompe calculator.'
      },
      {
        id: 'trp-m3',
        titleAr: 'الصيانة الوقائية: مصفاة المأخذ المزدوجة وحماية الضغط ومجفف الهواء',
        titleEn: 'Intake Trash Screens, Over-Pressure Safety Valve & Downstream Air Filtration',
        durationMin: 13,
        objectiveAr: 'تشغيل المنظومة لسنوات بلا انسداد أو تآكل أو أخطار انفجار في غرفة الفصل.',
        objectiveEn: 'Guard Venturi tubes against leaves/silt, prevent oxygen depletion hazards, and dry output air.',
        keyPointsAr: [
          'ركّب شبكتي تصفية متتاليتين عند المأخذ (خشنة 20 مم ثم ناعمة 4 مم بمساحة مائلة كبيرة للتنظيف الذاتي) حتى لا تسد أوراق الأشجار أنابيب الشفط الرفيعة.',
          'انتبه لظاهرة ذوبان بعض الأكسجين في الماء تحت الضغط العالي: الهواء الخارج من الترومب قد تنخفض نسبة الأكسجين فيه من 21% إلى ~16–18% (ممتاز للفورتكس والتجفيف لكن لا يُنصح بتنفسه مباشرة داخل غرف مغلقة!).',
          'أضف خزان استقبال سطحي مزود بصمام تفريغ تكثيف وصمام أمان ميكانيكي (PRV) قبل خط التشغيل.'
        ],
        keyPointsEn: [
          'Install angled dual trash racks (20 mm coarse bar screen + 4 mm fine mesh) at the canal intake so leaves never clog radial air intake tubes.',
          'Note Henry’s Law oxygen stripping: dissolved O₂ transfers slightly into pressurized water, dropping exit air O₂ to ~16–18% (perfect for pneumatic tools & Vortex cooling, never for breathing air lines!).',
          'Fit an aboveground receiver buffer tank with a moisture drain trap and mechanical pressure relief valve (PRV).'
        ],
        exerciseAr: 'صمّم خط التصفية وصمام الأمان اللازمين لغرفة فصل بضغط تشغيلي 6 بار.',
        exerciseEn: 'Check safety relief pressure settings and moisture trap sizing for a 6 Bar Trompe line.'
      },
      {
        id: 'trp-m4',
        titleAr: 'تشغيل أنابيب الفورتكس ومضخات Airlift وتهوية المزارع السمكية 24/24',
        titleEn: 'Coupling With Vortex Cold Rooms, Well Airlifts & Aquaculture Ponds 24/7',
        durationMin: 14,
        objectiveAr: 'تحويل الهواء المجاني 24/7 إلى تبريد للمزرعة وضخ آبار وتهوية أحواض الأسماك.',
        objectiveEn: 'Monetize continuous compressed air into off-grid cold rooms, borehole airlifting & pond aeration.',
        keyPointsAr: [
          'إذا توفر فرق ارتفاع 6.5–8.5 م (أو بئر عمود ماء 60 م في الوادي الجبلي)، يغذي الترومب أنابيب الفورتكس بضغط 6–7 بار على مدار الساعة لصفر فاتورة كهرباء!',
          'في الآبار السطحية والترع (حتى ولو بضغط منخفض 1.5–2.5 بار من سقوط 15–25م عمود): تشغيل مضخة الفقاعات Airlift يرفع آلاف اللترات يومياً بدون أي غاطس كهربائي يحترق.',
          'للمزارع السمكية الكثيفة والبيوفلوك: التهوية المستمرة 24 ساعة بالترومب (2 بار تكفي لحوض عمقه 1.5–2 م) تحمي الأسماك من نفوق انقطاع الكهرباء نهائياً.'
        ],
        keyPointsEn: [
          'When steep site head yields 6–7.5 Bar continuous air, feed Ranque-Hilsch Vortex cooling rooms 24/7 at zero electric cost.',
          'Even at modest 1.5–2.5 Bar head, Trompe drives Airlift riser pumps in shallow wells cleanly with zero burnable submerged motors.',
          'In dense aquaculture or biofloc ponds, continuous 2 Bar Trompe air lines eliminate blackout DO crashes forever.'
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
      {
        questionAr: 'لماذا يجب أن يكون قطر حجرة الفصل السفلية في الترومب أكبر بكثير من قطر أنبوب السقوط، مع وضع مخرج الماء في القاع؟',
        questionEn: 'Why must the underground separation chamber be much wider than the downcomer pipe with its water outlet at the bottom?',
        optionsAr: ['لإبطاء سرعة الماء حتى تصعد كل الفقاعات للقبة ومنع هروب الهواء المضغوط مع المخرج المائي', 'لزيادة حرارة الماء للغليان', 'لخلط الطين مع الهواء'],
        optionsEn: ['To slow water velocity so bubbles rise cleanly to the dome and maintain a bottom water seal blocking air escape', 'To boil water', 'To mix mud into air'],
        correctIndex: 0,
        explanationAr: 'هبوط سرعة الماء دون 0.3 م/ث يسمح بانفصال الفقاعات، وختم الماء في القاع يمنع تنفيس الضغط عبر أنبوب الصرف.',
        explanationEn: 'Slowing flow below 0.3 m/s frees buoyant bubbles while bottom water draw creates a continuous hydraulic seal.',
      },
    ],
  },
  {
    iconId: 'charcoal_all_methods',
    category: 'agro',
    emoji: '🪨',
    levelAr: 'مبتدئ ← مصنع فحم متكامل',
    levelEn: 'Beginner → Multi-Method Charcoal Plant',
    durationMinutes: 60,
    learnAnythingSlug: 'pyrolysis',
    learnAnythingTitleEn: 'Retort Charcoal, Briquetting & Biochar Pyrolysis',
    titleAr: 'الدورة الشاملة لصناعة الفحم بكل الطرق: العادي Retort، المضغوط، قوالب القشور، والحيوي',
    titleEn: 'Complete Charcoal Masterclass: Smokeless Retort Lump, Briquettes, Shell Cubes & Biochar',
    summaryAr: 'إتقان خط تصنيع الفحم الاحترافي من الصفر: فرز الرطوبة ≤15%، هندسة أفران Retort المزدوجة (32% مردود بلا دخان) وتكثيف الخل الخشبي، جلتنة النشا 7% للفحم المضغوط ومكعبات القشور (<3% رماد)، والتجفيف الآمن والتعبئة.',
    summaryEn: 'Full commercial charcoal engineering: ≤15% wood drying, smokeless double-drum Retort kilns (32% yield) + wood vinegar capture, cooked 7% starch briquettes, <3% ash nut-shell cubes, TLUD Biochar & cooling safety.',
    prerequisitesAr: ['تجفيف الخشب أو القشور لرطوبة ≤15%', 'ميزان دقيق لخلطة الغراء (النشا 7%) وأجهزة قياس حرارة الفرن'],
    prerequisitesEn: ['Pre-dry biomass ≤15% moisture', 'Digital scale for 7% starch binder cooking & kiln thermometer'],
    conceptNodes: [
      { id: 'chr-1', labelAr: 'تجفيف الخشب ≤15% وهندسة فرن Retort', labelEn: '≤15% Wood Moisture & Retort Design', tagAr: 'تجهيز', tagEn: 'Retort Prep', learnAnythingTopic: 'chemistry' },
      { id: 'chr-2', labelAr: 'دورة التفحيم 450–520°م وتقطير الخل الخشبي', labelEn: '450–520°C Pyrolysis & Wood Vinegar', tagAr: 'تفحيم', tagEn: 'Pyrolysis', learnAnythingTopic: 'thermodynamics' },
      { id: 'chr-3', labelAr: 'الفحم المضغوط بغراء النشا المطبوخ 7%', labelEn: 'Briquetting (7% Cooked Starch)', tagAr: 'فحم مضغوط', tagEn: 'Briquettes', learnAnythingTopic: 'manufacturing' },
      { id: 'chr-4', labelAr: 'مكعبات القشور <3% رماد والبيوتشار TLUD', labelEn: '<3% Ash Shell Cubes & Biochar', tagAr: 'قيمة مضافة', tagEn: 'Shell & Biochar', learnAnythingTopic: 'agronomy' },
    ],
    modules: [
      {
        id: 'chr-m1',
        titleAr: 'الفحم العادي المطور (Retort) بلا دخان ومضاعفة المردود إلى 32%',
        titleEn: 'Smokeless Double-Drum Retort Charcoal Engineering (32% Yield vs 15% Earth Pit)',
        durationMin: 16,
        objectiveAr: 'استبدال الحفر التقليدية المهدرة بأفران استرجاع غاز التفحيم لإنتاج كربون ثابت >75%.',
        objectiveEn: 'Replace smoky earth pits (15% yield) with gas-recirculating Retort kilns hitting 30–35% dense lump yield.',
        keyPointsAr: [
          'جفف الأخشاب (بلوط، زيتون، حمضيات، كينا) في الشمس والظل حتى رطوبة ≤15%؛ كل 10% رطوبة زائدة تضيع ساعات من الوقود لتبخير الماء بدل التفحيم.',
          'الحفرة الترابية تحرق نصف الخشب لتفحيم الباقي (15% مردود + غازات سامة)، بينما يضع فرن Retort الخشب في حجرة معدنية مغلقة ويوجه غازات الانحلال الحراري القابلة للاشتعال أسفل الحجرة للتسخين الذاتي.',
          'ذروة التفحيم الصحيحة تكون عند 450–520°م (بعد 300°م يتحول التفاعل لطارد للحرارة) ويُمنع تماماً فتح البرميل قبل أن تهبط حرارته الخارجية إلى <50°م.'
        ],
        keyPointsEn: [
          'Season dense hardwoods (olive, oak, eucalyptus, citrus) down to ≤15% moisture before loading—wet wood burns extra fuel just boiling water.',
          'Earth pits sacrifice half the charge (15% yield + dense smoke), whereas Retort kilns isolate wood in a sealed chamber and burn expelled wood-gas underneath for self-sustaining heating (30–35% yield).',
          'Pyrolysis peaks at 450–520°C (exothermic past 300°C); NEVER unseal the retort drum until exterior shell cools below 50°C or oxygen triggers flash combustion.'
        ],
        exerciseAr: 'افتح الحاسبة على وضع "الفحم العادي المطور Retort" وأدخل 500 كجم خشب لمقارنة المردود وكمية الخل الخشبي.',
        exerciseEn: 'Select Smoke-Free Retort Lump inside the calculator for 500 kg dry wood to inspect charcoal & wood vinegar yields.'
      },
      {
        id: 'chr-m2',
        titleAr: 'الفحم الحيوي الزراعي TLUD وتكثيف وتصفية الخل الخشبي (Pyroligneous Acid)',
        titleEn: 'TLUD Soil Biochar Inoculation & Condensing Pure Wood Vinegar Pesticide',
        durationMin: 14,
        objectiveAr: 'تحويل تقليم الأشجار وأغصان البساتين إلى بيوتشار وخل خشبي يباعان للقطاع الزراعي.',
        objectiveEn: 'Turn orchard prunings into charged Biochar soil sponges plus refined wood vinegar biostimulant.',
        keyPointsAr: [
          'أفران TLUD (التغويز الموقّد من الأعلى) تحرق الغازات الصاعدة بشعلة زرقاء نظيفة فتنتج فحماً مسامياً نقياً (Biochar) بمساحة سطحية >250 م²/جم من أغصان التقليم.',
          'مهم زراعياً: لا تضع البيوتشار جافاً مباشرة في التربة لأنه يسحب الرطوبة والنيتروجين أول موسم! اشحنه أولاً بنقعه 14 يوماً في شاي الكمبوست أو الدايجستيت أو FAA.',
          'مرّر دخان المدخنة المائلة في أنبوب تبريد مائي عند خروج بخار 90–150°م لجمع الخل الخشبي الخام، ثم اتركه يرقد 90 يوماً لفصل القطران السفلي قبل تخفيفه 1:200–1:500 للرش.'
        ],
        keyPointsEn: [
          'TLUD top-lit updraft kilns carbonize thin orchard pruning twigs cleanly into high-porosity Biochar (>250 m²/g surface area).',
          'Always charge/inoculate raw Biochar for 14 days in compost tea, biogas digestate, or FAA before soil incorporation so it never locks up early nitrogen.',
          'Condense cool chimney smoke (90–150°C window) into raw Wood Vinegar, settle 90 days to separate heavy tars cleanly, and dilute clear amber middle layer 1:300 as natural antifungal foliar spray.'
        ],
        exerciseAr: 'احسب في الحاسبة عائد الخل الخشبي والبيوتشار اللازمين لشحن هكتار زراعي بـ 1.5–2 طن/هكتار.',
        exerciseEn: 'Calculate Wood Vinegar and Biochar output required to enrich vegetable or orchard soil plots.'
      },
      {
        id: 'chr-m3',
        titleAr: 'صناعة الفحم المضغوط ومكعبات جفت الزيتون والقشور الفاخرة (<3% رماد)',
        titleEn: 'Briquetting Charcoal Fines & Premium <3% Ash Nut-Shell / Olive-Pit Cubes',
        durationMin: 16,
        objectiveAr: 'تصنيع قوالب فحم عالية الكثافة تحترق >3 ساعات بدون شرار أو دخان أو تفتت.',
        objectiveEn: 'Mill <1 mm char, cook 7% starch gel binder, extrude dense briquettes & olive-pit/almond-shell cubes.',
        keyPointsAr: [
          'اطحن تراب الفحم أو قشور اللوز/جوز الهند وجفت الزيتون المتفحم بمطرقة دوارة (Hammer Mill) لقياس <1 مم للحصول على كبس محكم خالٍ من الشقوق.',
          'قاعدة الربط الذهبية: اطبخ 6–8% نشا (ذرة أو بطاطا/تابيوكا) في الماء المغلي (30–35% ماء من وزن الفحم) حتى يتكون غراء هلامي شفاف، ثم اعجن معه الفحم مع 2% طين كاولين أبيض فقط.',
          'فحم قشور اللوز وجفت الزيتون المفحّم يعطي طاقة حرارية ~7,400 كيلو كالوري/كجم ورماداً أبيض <3% ويفوق فحم الخشب سعراً في التصدير.'
        ],
        keyPointsEn: [
          'Hammer-mill carbonized fines, olive pits, or almond/coconut shells finer than 1 mm so screw or cube presses compact particles solidly.',
          'Golden Binder Rule: cook 6–8% starch in boiling water (30–35% total kneading moisture) until a clear adhesive gel forms, then knead thoroughly with 2% white kaolin clay.',
          'Nut-shell & olive-pomace cubes burn >3 hours at ~7,400 kcal/kg with <3% white ash and zero odor—commanding export pricing.'
        ],
        exerciseAr: 'اختبر وضع "الفحم المضغوط التجاري" لمعرفة وزن النشا والطين والماء المطلوب لعجن 500 كجم بودرة فحم.',
        exerciseEn: 'Run Compressed Charcoal Briquettes @ 500 kg fines inside the calculator for exact cooked-starch, clay & kneading water amounts.'
      },
      {
        id: 'chr-m4',
        titleAr: 'التجفيف المحكم لـ ≤6% رطوبة، اختبارات الجودة، وسلامة التعبئة في المصنع',
        titleEn: 'Controlled Briquette Drying (≤6% Moisture), Drop/Burn QA & Safe Bagging',
        durationMin: 14,
        objectiveAr: 'منع تعفن القوالب بسبب النشا أو تشققها بالحرارة الزائدة أو اشتعالها الذاتي بالمخزن.',
        objectiveEn: 'Dry starch-bound briquettes gently at 60–70°C without thermal cracking and prevent self-heating fires.',
        keyPointsAr: [
          'جفف الفحم المضغوط على رفوف جيدة التهوية داخل مجفف شمسي أو غرف تسخين هوائي لطيف (60–70°م) لـ 24–48 ساعة حتى تنخفض الرطوبة دون 6% (الحرارة >95°م تشقق القوالب فوراً!).',
          'اختبار الجودة قبل التغليف: إسقاط القالب من ارتفاع 1.2 م على خرسانة يجب ألا يفتته (Shatter Index >92%)، وحرقه يجب ألا يطلق دخاناً أو فرقعة أو رائحة كيميائية.',
          'لا تكدّس شوالات الفحم الجديد داخل مستودع مغلق قبل مرور 48 ساعة تهوية (Conditioning) في منطقة مفتوحة مظللة لتفادي التفاعل الطارد للحرارة مع أكسجين الجو.'
        ],
        keyPointsEn: [
          'Dry pressed briquettes gently at 60–70°C inside solar tunnels or convective racks for 24–48h until moisture <6% (never blast >95°C or steam bursts crack cubes!).',
          'QA benchmark: a 1.2 m concrete drop should keep >92% mass intact, with smokeless ignition and >3 hour ember life.',
          'Condition freshly made charcoal 48 hours under shaded ventilation before stacking closed pallets to prevent spontaneous oxidation self-heating.'
        ],
        exerciseAr: 'تحقق من السعة المطلوبة لصواني التجفيف الشمسي لمعدل إنتاجك اليومي من القوالب.',
        exerciseEn: 'Check tray rack surface needed to dry your daily briquette batch below 6% moisture within 48h.'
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
      {
        questionAr: 'لماذا يُنصح بـ "شحن" الفحم الحيوي (Biochar) في شاي الكمبوست أو السماد السائل 14 يوماً قبل خلطه بتربة المحاصيل؟',
        questionEn: 'Why must raw Biochar be charged/inoculated in compost tea or digestate for 14 days before incorporating into crop soil?',
        optionsAr: ['لملء مسامه الدقيقة بالميكروبات والمغذيات ومنع سحب النيتروجين من التربة في الموسم الأول', 'لجعله يحترق بسرعة في الحقل', 'لإزالة كل الكربون منه'],
        optionsEn: ['To load its high-surface-area micropores with nutrients and microbes so raw char does not lock up soil nitrogen first season', 'To make it burn in the field', 'To strip out carbon'],
        correctIndex: 0,
        explanationAr: 'الفحم الحيوي الخام يشبه إسفنجة عطشى تلتهم الرطوبة والنيتروجين ما لم يُشبع عضوياً وميكروبياً أولاً.',
        explanationEn: 'Uncharged biochar adsorbs soluble nitrate and moisture initially; pre-charging turns it into a slow-release microbial reef.',
      },
    ],
  },
  {
    iconId: 'fog_dew_harvester',
    category: 'offgrid',
    emoji: '🌫️',
    levelAr: 'مبتدئ ← خبير حصاد المياه الجوي',
    levelEn: 'Beginner → Atmospheric Water Harvester',
    durationMinutes: 50,
    learnAnythingSlug: 'hydrology',
    learnAnythingTitleEn: 'Fog Net, Radiative Dew & Air-Well Water Harvesting',
    titleAr: 'دورة حصد المياه من الضباب والندى والبئر الهوائي بدون كهرباء',
    titleEn: 'Zero-Power Atmospheric Water: Raschel Fog Nets, Dew Panels & Earth Air-Wells',
    summaryAr: 'تصميم أنظمة حصاد المياه الجوية بدون طاقة: مسح كفاءة المواقع والرياح (LWC)، شبكات Raschel المزدوجة المشدودة للرياح العاتية، أسطح الندى الإشعاعية المعزولة، البئر الهوائي الأرضي على عمق 3م، وفصل الغبار الأولي والمعالجة.',
    summaryEn: 'Complete atmospheric water project design: coastal/ridge wind & LWC site scouting, wind-engineered double Raschel fog collectors, rear-insulated radiative dew roofs, 3m earth air-wells & potable first-flush filtration.',
    prerequisitesAr: ['قياس اتجاه الرياح الرطبة السائدة وسرعتها بالأنيمومتر', 'إنشاء ميزاب مائل نحو خزان مظلم مغطى'],
    prerequisitesEn: ['Survey prevailing humid wind direction & speed', 'Gravity gutter leading into dark covered cistern'],
    conceptNodes: [
      { id: 'fog-1', labelAr: 'تقييم الموقع والرياح وشبك Raschel المزدوج', labelEn: 'Site LWC Survey & Double Raschel', tagAr: 'صيد الضباب', tagEn: 'Fog Net', learnAnythingTopic: 'hydrology' },
      { id: 'fog-2', labelAr: 'هندسة الأعمدة والكابلات لمقاومة العواصف', labelEn: 'Wind-Load Rigging & Turnbuckles', tagAr: 'إنشاءات', tagEn: 'Structural', learnAnythingTopic: 'engineering' },
      { id: 'fog-3', labelAr: 'التبريد الإشعاعي الليلي والبئر الهوائي 3م', labelEn: 'Radiative Dew & 3m Earth Air-Well', tagAr: 'تكثيف', tagEn: 'Dew & Earth', learnAnythingTopic: 'thermodynamics' },
      { id: 'fog-4', labelAr: 'فصل الغبار First-Flush والتمعدن للشرب', labelEn: 'First-Flush & Potable Mineralizing', tagAr: 'جودة المياه', tagEn: 'Potable QA', learnAnythingTopic: 'chemistry' },
    ],
    modules: [
      {
        id: 'fog-m1',
        titleAr: 'تقييم الموقع وشبكات الضباب Raschel المزدوجة (35–50% تظليل) ومردود 12–32 لتر/م²',
        titleEn: 'Fog Site Selection (3–8 m/s Wind) & Double-Layer 35–50% Raschel Collectors',
        durationMin: 13,
        objectiveAr: 'اختيار الموقع الجغرافي ذي العائد المائي الحقيقي وضبط كثافة خيوط الشبك لعدم صد الرياح.',
        objectiveEn: 'Pick mountain/coastal ridges with high LWC and select 35–50% shade mesh so wind passes through efficiently.',
        keyPointsAr: [
          'أفضل المواقع هي المرتفعات الساحلية المواجهة للبحر (ارتفاع 400–1,200 م) ذات ضباب متكرر ورياح رطبة بسرعة 3–8 م/ث.',
          'استخدم شبكة بولي إيثيلين Raschel مقاومة للأشعة UV بنسبة تظليل 35–50% مطوية طبقتين: المسام المفتوحة تسمح بمرور الهواء بينما تصطدم قطيرات الضباب بالخيوط وتندمج وتسقط للأسفل.',
          'تجنب الشبك الضيق جداً (>75% تظليل) لأنه يعمل كجدار صلد يصد الرياح حول الحواف ويمزق الأعمدة في العواصف.'
        ],
        keyPointsEn: [
          'Target mountain ridges or coastal escarpments (400–1,200 m elevation) receiving steady 3–8 m/s advection fog.',
          'Fold UV-stabilized 35–50% shade Raschel polyethylene mesh double-layer: fine ribbons strip droplets cleanly while letting airflow pass through.',
          'Avoid overly dense >75% shade tarps—wind deflects around solid walls instead of flowing through, cutting harvest and ripping posts.'
        ],
        exerciseAr: 'أدخل مساحة 20 م² لـ 2 شبكة في الحاسبة واحسب الحصاد الشهري بالمتر المكعب.',
        exerciseEn: 'Enter 20 m² across 2 Raschel collectors in the calculator to compute monthly m³ pure water output.'
      },
      {
        id: 'fog-m2',
        titleAr: 'الهندسة الإنشائية للشبكات: شد الكابلات، الزوايا 90°، والمزاب المانع للتبخر',
        titleEn: 'Structural Rigging Against High Gusts, 90° Orientation & Wind-Safe Gutters',
        durationMin: 12,
        objectiveAr: 'تصميم حائط صيد ضباب يتحمل رياحاً بسرعة >90 كم/س دون تمزق أو تدمير للمزاب.',
        objectiveEn: 'Anchor 4×10m frames against storm gusts with guy-wires, turnbuckles & low-sag troughs.',
        keyPointsAr: [
          'وجّه جدار الشبكة عمودياً بزاوية 90° على اتجاه الرياح الحاملة للضباب، مع ترك فجوة ≥5 م بين كل وحدة وأخرى لمنع حجب الهواء.',
          'قسّم المشاريع الكبيرة إلى ألواح قياسية (مثال 4م ارتفاع × 10م طول = 40 م²) مثبتة بأعمدة حديد مجلفن وكابلات فولاذية مشدودة بشدادات (Turnbuckles) إلى كتل خرسانية أو أوتاد صخرية.',
          'ركّب ميزاباً نصف دائري مبطناً بشريط مطاطي ملامساً لحافة الشبكة السفلية لمنع تطاير القطرات الساقطة بفعل الرياح.'
        ],
        keyPointsEn: [
          'Align frames strictly 90° perpendicular to fog wind with ≥5 m lateral spacing between units so wakes never starve adjacent collectors.',
          'Build modular 4 m × 10 m panels supported by galvanized poles, tensioned steel aircraft cables, turnbuckles, and concrete/rock anchors.',
          'Suspend a deep PVC half-pipe gutter tucked cleanly under the bottom mesh hem with rubber bungee tension to prevent wind-blown drip loss.'
        ],
        exerciseAr: 'راجع مساحة المزرعة لتقدير عدد الألواح القياسية 4×10 م المطلوبة لتأمين 500 لتر/يوم.',
        exerciseEn: 'Calculate how many standard 4×10 m fog collector modules deliver 500 L/day across coastal fog months.'
      },
      {
        id: 'fog-m3',
        titleAr: 'مكثفات الندى الإشعاعي الليلي والبئر الهوائي الأرضي على عمق 2.5–3 أمتار',
        titleEn: 'Radiative Night Dew Foil Roofs (0.3–0.6 L/m²) & Subsurface 3m Earth Air-Wells',
        durationMin: 13,
        objectiveAr: 'تأمين مصدر مائي بديل في الأيام الصافية والرطبة أو المناطق الصحراوية الخالية من الضباب الكثيف.',
        objectiveEn: 'Harvest atmospheric humidity via clear-sky radiative cooling plates and buried ground-cooled conduits.',
        keyPointsAr: [
          'أسطح الندى الإشعاعية: صفائح معدنية أو بوليمرية بزاوية 30° مطلية بطلاء أبيض تيتاني عالي الانبعاث الحراري IR مع عزل بوليسترين/صوف صخري 5 سم من الأسفل لعزل حرارة السقف.',
          'في الليالي الصافية الهادئة (رياح <2 م/ث)، يفقد السطح حرارته بالاشعاع للسماء فتبرد الصفيحة 3–6°م تحت نقطة الندى وتجمع 0.3–0.6 لتر/م² في الفجر.',
          'البئر الهوائي الأرضي: مد حزمة أنابيب مموجة/خزفية على عمق 2.5–3 م تحت التربة (حرارة مستقرة ~17–19°م) ووصلها بمدخنة سحب شمسية في المخرج ليلاً ونهاراً لتكثيف الرطوبة على الجدران الباردة.'
        ],
        keyPointsEn: [
          'Radiative Dew Roofs: tilt high-IR-emissivity TiO₂-white foils at 30° with 5 cm rear foam insulation blocking warm roof conduction underneath.',
          'On calm clear nights (<2 m/s breeze), sky radiation chills the top foil 3–6°C below ambient dew point, yielding 0.3–0.6 L/m² by dawn.',
          'Earth-Tube Air Wells: bury manifold pipes 2.5–3 m underground (~17–19°C constant earth sink) coupled to a solar chimney stack to draw & condense warm humid air.'
        ],
        exerciseAr: 'قارن عائد 50 م² بين "شبكة ضباب Raschel" و"مكثف الندى الإشعاعي" داخل الحاسبة.',
        exerciseEn: 'Compare 50 m² daily yield between Raschel Fog Wall and Radiative Night Dew Foil inside the calculator.'
      },
      {
        id: 'fog-m4',
        titleAr: 'التصفية الأولية First-Flush، التخزين المعتم، وإعادة تمعدن المياه للشرب الآمن',
        titleEn: 'First-Flush Dust Bypass, Dark Cistern Storage & Mineralizing Water for Drinking/Irrigation',
        durationMin: 12,
        objectiveAr: 'رفع جودة المياه الجوية لتطابق معايير WHO للشرب وحفظها من الطحالب والبكتيريا.',
        objectiveEn: 'Divert airborne dust, filter microbes cleanly, and restore balanced minerals to ultra-soft atmospheric water.',
        keyPointsAr: [
          'ركّب عمود طرد أولي أوتوماتيكي (First-Flush Diverter بسعة 0.5–1 لتر/م² شبكة) لصرف غبار ورواسب أول دقائق الضباب أو الندى قبل التحويل للخزان الرئيسي.',
          'خزّن الماء في خزانات معتمة 100% ومدفونة جزئياً لمنع نمو الطحالب والتسخين، مع مصفاة رملية بطيئة ومرشح كربون نشط + تعقيم UV أو غلي عند الاستخدام للشرب.',
          'بما أن مياه الضباب والندى مقطرة تقريباً (TDS <30 ppm)، تمريرها على طبقة حصى جيري/دولوميت نظيف يعيد إليها الكالسيوم والمغنيسيوم (TDS ~60–100 ppm، pH 7.2) لطعم صحي ومنع تآكل المواسير.'
        ],
        keyPointsEn: [
          'Install an automatic First-Flush diverter column (0.5–1 L per m² collector) to dump settled dry-day dust before water enters the main tank.',
          'Store harvest in 100% light-tight shaded/buried cisterns, polishing drinking output through slow-sand/activated-carbon filters and UV sterilization.',
          'Pass ultra-soft low-TDS (<30 ppm) dew/fog water over washed food-grade limestone/dolomite gravel to restore Ca/Mg minerals (pH ~7.2, TDS 60–100 ppm).'
        ],
        exerciseAr: 'احسب سعة عمود First-Flush وحجم خزان الطوارئ اللازمين لشبكة بمساحة 80 م².',
        exerciseEn: 'Size the First-Flush diverter volume and dark reserve cistern capacity for an 80 m² atmospheric collector setup.'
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
        optionsAr: ['بشكل عمودي (90°) مواجهاً لاتجاه هبوب الرياح الرطبة والضباب وبنسبة تظليل 35–50%', 'بشكل أفقي ملتصق بالتراب', 'داخل غرفة مغلقة دون تيار هواء'],
        optionsEn: ['Vertically at 90° perpendicular to prevailing fog winds using 35–50% shade open mesh', 'Laid flat horizontally on dirt', 'Inside a closed airless room'],
        correctIndex: 0,
        explanationAr: 'المواجهة العمودية مع مسامية 50–65% تسمح بمرور أقصى حجم من الضباب مع تصادم القطيرات دون صد الرياح كجدار صلب.',
        explanationEn: 'Perpendicular interception with 35–50% open mesh captures fog droplets without deflecting wind around the frame.',
      },
      {
        questionAr: 'لماذا تُمرر مياه الضباب والندى فوق طبقة حصى جيري نظيف (Limestone) قبل الشرب وتُجهز بنظام First-Flush؟',
        questionEn: 'Why do atmospheric water systems include a First-Flush diverter and a clean limestone mineral bed for potable supply?',
        optionsAr: ['لطرد الغبار العالق أول التشغيل واستعادة أملاح الكالسيوم/المغنيسيوم المفقودة في الماء شبه المقطر', 'لإضافة الطحالب الخضراء عمداً', 'لرفع ملوحة الماء إلى مستوى ماء البحر'],
        optionsEn: ['To dump initial settled dust and remineralize ultra-soft (low-TDS) water up to balanced Ca/Mg drinking pH ~7.2', 'To grow green algae intentionally', 'To make seawater brine'],
        correctIndex: 0,
        explanationAr: 'الـ First-Flush يحمي الخزان من الأتربة المتراكمة، والحجر الجيري يوازن الرقم الهيدروجيني والمعادن الصحية للماء.',
        explanationEn: 'First-Flush eliminates accumulated dust while limestone chips replenish healthy Ca/Mg balance and stabilize pH.',
      },
    ],
  },
  {
    iconId: 'thermal_egg_incubator',
    category: 'offgrid',
    emoji: '🐣',
    levelAr: 'مبتدئ ← خبير تفقيس مقاوم للانقطاع',
    levelEn: 'Beginner → Off-Grid Hatchery Engineer',
    durationMinutes: 55,
    learnAnythingSlug: 'thermodynamics',
    learnAnythingTitleEn: 'Water-Jacket & PCM Thermal Incubator Engineering',
    titleAr: 'دورة مفرّخة البيض الحرارية الهجينة (صمود 48 ساعة عند انقطاع الكهرباء)',
    titleEn: 'Outage-Proof Hybrid Egg Incubator: Water Jacket, Biogas & 40°C Paraffin PCM',
    summaryAr: 'هندسة كاملة لفقاسة صامدة لانقطاعات الكهرباء: حساب الكتلة الحرارية للقميص المائي وأنابيب البارافين PCM (40°م)، التدفئة الهجينة بالبيوغاز/الشمسي، ضبط الرطوبة والتقليب والتهوية الحرجة في أيام التفقيس 18–21، ومعايرة واستبعاد البيض غير المخصب.',
    summaryEn: 'Complete off-grid hatchery engineering: Water-Jacket & 40°C paraffin PCM thermal battery design, solar/biogas heat exchange, Day 1–21 humidity/turning/ventilation control, candling QA & emergency sanitation.',
    prerequisitesAr: ['ضبط حرارة 37.7°م بمقياس زئبقي/رقمي معاير في مستوى البيض', 'عزل حراري خارجي PIR/بوليسترين 6–10 سم'],
    prerequisitesEn: ['Calibrated 37.7°C egg-level thermometer', '6–10cm foam/PIR perimeter insulation'],
    conceptNodes: [
      { id: 'tinc-1', labelAr: 'القميص المائي العازل وبنك 40°م PCM', labelEn: 'Water Jacket & 40°C Paraffin PCM', tagAr: 'صمود 48س', tagEn: 'Thermal Mass', learnAnythingTopic: 'thermodynamics' },
      { id: 'tinc-2', labelAr: 'التبادل الحراري الهجين (بيوغاز/شمسي)', labelEn: 'Biogas & Solar Heat Exchanger', tagAr: 'طاقة هجينة', tagEn: 'Dual Heat', learnAnythingTopic: 'energy' },
      { id: 'tinc-3', labelAr: 'فحص الشفوفية 7/14 وضبط 11–13% فقدان وزن', labelEn: 'Candling & 11–13% Egg Weight Loss', tagAr: 'ضبط الفقس', tagEn: 'Humidity QA', learnAnythingTopic: 'biology' },
      { id: 'tinc-4', labelAr: 'مرحلة التثبيت 18–21 (تهوية O₂ & تعقيم)', labelEn: 'Day 18–21 Lockdown & Biosecurity', tagAr: 'تفقيس آمن', tagEn: 'Hatching', learnAnythingTopic: 'poultry' },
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
          'المفرخات الكهربائية العادية (الهواء فقط) تبرد خلال 30 دقيقة من انقطاع الكهرباء لأن الهواء لا يخزن حرارة! أما الماء فله سعة حرارية تفوق الهواء بأكثر من 3,000 ضعف لكل لتر (4.18 ك.جول/كجم.°م).',
          'ابْنِ قميصاً مائياً معدنياً (أو حائطين من الصاج المجلفن بينهما 4–6 سم ماء معزول خارجياً بـ 8 سم PIR)؛ عند تسخين الماء لـ 38.5–39.5°م يثبت جو البيض عند 37.7°م >14 ساعة.',
          'بإضافة أنابيب نحاسية/ألمنيوم مغلقة تحتوي شمع بارافين نقي ذي نقطة انصهار 39–41°م (حرارة كامنة ~200 ك.جول/كجم)، تصمد الفقاسة حتى 48 ساعة مع فقدان حراري <0.4°م فقط!'
        ],
        keyPointsEn: [
          'Air-box electric incubators crash thermally within 30 minutes of an outage; water holds >3,000× more thermal energy per liter than air!',
          'Enclose the egg bay in a sealed 4–6 cm metal water jacket wrapped in 8 cm PIR insulation; heated to 38.5–39.5°C it stabilizes eggs at 37.7°C >14 hours unattended.',
          'Embed sealed tubes of 39–41°C melting paraffin wax PCM (~200 kJ/kg latent heat) to stretch blackout resilience up to 48 hours with <0.4°C drift!'
        ],
        exerciseAr: 'أدخل 200 بيضة في وضع "شمسي + شمع PCM" وتحقق من سعة خزان الماء ووزن شمع البارافين المحسوب.',
        exerciseEn: 'Enter 200 eggs inside Solar Thermal + PCM mode to size exact water jacket liters & paraffin tube mass.'
      },
      {
        id: 'tinc-m2',
        titleAr: 'التدفئة بالغاز الحيوي والسخان الشمسي والثرموستات الميكانيكي (Ether Wafer)',
        titleEn: 'Biogas/Solar Thermal Heat Exchange & Non-Electric Ether-Wafer Dampers',
        durationMin: 13,
        objectiveAr: 'تحقيق استقلالية طاقوية 100% أو ربط احتياطي ذكي يفصل اللهب/التيار تلقائياً عند 37.8°م.',
        objectiveEn: 'Regulate thermal input automatically without microprocessors using thermostatic mixing valves or ether wafers.',
        keyPointsAr: [
          'لا تدخل عادم شعلة الغاز داخل غرفة البيض أبداً! سخّن خزان ماء خارجي بالبيوغاز أو المجمّع الشمسي ودوّر الماء الساخن عبر مبادل أو القميص المائي فقط لمنع تسمم الأجنة بـ CO₂ وCO.',
          'عند غياب الكهرباء، يتحكم صمام ثرموستاتي ميكانيكي (Ether Wafer Thermostat) بتمدد الإيثر عند 37.7°م ليفتح فتحة تنفيس علوية أو يخفض تدفق الهواء الساخن تلقائياً.',
          'عاير الثرمومتر دائماً بوضع حساسه تماماً في منتصف ارتفاع صف البيض، لأن الهواء الساخن يتجمع في القمة أعلى بـ 0.8–1.5°م.'
        ],
        keyPointsEn: [
          'NEVER route open burner exhaust fumes inside the egg chamber! Heat an external water boiler via biogas/solar collector and circulate clean hot water through the closed jacket only.',
          'In 100% non-electric units, an expanding ether-wafer bellows automatically cracks a top relief damper whenever chamber air rises past 37.8°C.',
          'Always calibrate thermometer probes horizontally at exact egg-center height—ceiling air can read 1°C hotter than the tray.'
        ],
        exerciseAr: 'اختبر سيناريو انقطاع الكهرباء لمدة 24 ساعة وتحقق من كمية الماء الدافئ البديل المطلوب للحفاظ على 37.7°م.',
        exerciseEn: 'Verify standby hot-water reserve volume needed for an unattended 24-hour solar-cloud or outage stretch.'
      },
      {
        id: 'tinc-m3',
        titleAr: 'جدول التقليب (1–18 يوماً)، الرطوبة 52–55%، وفحص الشفوفية ووزن البيض',
        titleEn: 'Days 1–18 Turning, 52–55% RH, Day-7/14 Candling & 11–13% Moisture Loss Tracking',
        durationMin: 14,
        objectiveAr: 'رفع نسبة الفقس الفعلي للبيض المخصب إلى >88% عبر مراقبة تبخر الغرفة الهوائية.',
        objectiveEn: 'Track egg moisture loss (target 11–13% by Day 18) and purge dead-in-shell clears early at Day 7 & 14.',
        keyPointsAr: [
          'الأيام 1–18: قلّب البيض بلطف بزاوية ±45° 3–5 مرات يومياً (أو أوتوماتيكياً بمؤقت بطارية 12 فولت) لمنع التصاق الجنين بالغشاء الداخلي، مع وعاء ماء يعطي رطوبة 50–55%.',
          'الطريقة العلمية الوحيدة لضبط الرطوبة هي وزن سلة من 20 بيضة بالجرام يوم الوضع ثم يوم 18: الفقدان المثالي للوزن 11–13%؛ أقل من 10% (رطوبة زائدة) يغرق الصوص عند الفقس.',
          'افحص البيض ضوئياً (Candling) في اليوم 7 و14 وأخرج البيض اللائح (الشفاف) والفاسد فوراً قبل أن ينفجر ويعدي سائر الفقاسة بالبكتيريا.'
        ],
        keyPointsEn: [
          'Days 1–18: Gently tilt eggs ±45° 3–5× daily to prevent embryonic membrane adhesion while holding 50–55% RH.',
          'Weigh a marked 20-egg sample tray at set and Day 18: target 11–13% cumulative weight loss (under 10% loss indicates excessive humidity that drowns chicks).',
          'Candle eggs at Days 7 and 14—promptly cull infertile clears and dead blood-rings before gas-pressure "exploders" contaminate the tray.'
        ],
        exerciseAr: 'احسب الوزن المستهدف لصينية بيض وزنها الأولي 1,200 جم عند وصولها لليوم 18.',
        exerciseEn: 'Compute the Day-18 target tray weight (11–13% moisture loss) for a starting batch of twenty 60 g eggs (1,200 g).'
      },
      {
        id: 'tinc-m4',
        titleAr: 'أيام التثبيت القاتلة 18–21: تهوية الأكسجين وتصريف الحرارة الذاتية والتعقيم',
        titleEn: 'Critical Lockdown Days 18–21: Raising Vents, O₂ Cooling & Post-Hatch Sanitation',
        durationMin: 13,
        objectiveAr: 'منع اختناق الأجنة وارتفاع الحرارة الذاتي في آخر 3 أيام من التفقيس.',
        objectiveEn: 'Balance 65–72% hatching humidity with wide open exhaust vents to dissipate late metabolic embryo heat.',
        keyPointsAr: [
          'في اليوم 18: أوقف التقليب تماماً، انقل البيض لصواني التفقيس المسطحة ذات الشبك مانع الانزلاق، وارفع الرطوبة لـ 65–72% لتليين غشاء القشرة.',
          'أخطر خطأ يقتل الكتاكيت جاهزة الفقس هو إغلاق التهوية لرفع الرطوبة! الأجنة في اليوم 19–20 تنتج حرارة ذاتية كبيرة وتحتاج فتحة تهوية أوسع لتبادل O₂ وCO₂.',
          'بعد إخراج الكتاكيت الجافة، اغسل كامل الفقاسة بماء ساخن وطهرها بمركب أمونيوم رباعي أو بيروكسيد الهيدروجين (H₂O₂) قبل الدفعة التالية.'
        ],
        keyPointsEn: [
          'At Day 18 lockdown: halt turning, transfer eggs onto non-slip hatch mesh trays, and widen sponge/water surface for 65–72% RH.',
          'Deadly novice mistake: closing air vents completely to trap moisture! Day 19–20 embryos generate heavy metabolic heat and demand wider top exhaust vents for fresh O₂.',
          'After chicks fluff dry, strip hatch down completely, scrub trays hot, and disinfect with quaternary ammonium or H₂O₂ before reloading.'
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
      {
        questionAr: 'ما نسبة فقدان الوزن المثالية للبيض من يوم وضعه حتى اليوم 18 لضمان حجم صحيح لغرفة الهواء؟',
        questionEn: 'What cumulative egg weight loss from set day to Day 18 confirms ideal air-cell size and incubation humidity?',
        optionsAr: ['نحو 11% إلى 13% من الوزن الأولي للبيضة', '0% (لا يفقد البيض أي وزن)', '50% من الوزن'],
        optionsEn: ['Around 11% to 13% of initial fresh egg weight', '0% weight loss', '50% weight loss'],
        correctIndex: 0,
        explanationAr: 'تبخر 11–13% من ماء البيضة ينشئ الغرفة الهوائية المناسبة لكي يبدأ الكتكوت تنفسه الرئوي الأول بأمان.',
        explanationEn: 'Losing 11–13% moisture forms the correct internal air cell volume needed for internal pipping before hatch.',
      },
    ],
  },
  {
    iconId: 'vinegar_probiotic_em',
    category: 'agro',
    emoji: '🍶',
    levelAr: 'مبتدئ ← مصنع حيويات زراعية',
    levelEn: 'Beginner → Bio-Fermentation & Probiotic Maker',
    durationMinutes: 50,
    learnAnythingSlug: 'microbiology',
    learnAnythingTitleEn: 'Natural Vinegar Brewing & EM1 / LAB Probiotic Expansion',
    titleAr: 'دورة صناعة الخل الطبيعي وإكثار بكتيريا EM1 ومصل اللاكتيك LAB',
    titleEn: 'Farm Fermentation: Artisan Fruit Vinegar, 20× Active EM1 & Zero-Cost LAB Serum',
    summaryAr: 'بروتوكول التخمير الميكروبي المضمون في المزرعة: تحضير ماء 0 كلور وتعقيم الأواني، إكثار EM1 بـ 20 ضعفاً (pH ≤3.5)، عزل مصل اللاكتيك المجاني LAB من الأرز والحليب، التخمير الثنائي للخل (5–6% حمض أسيتيك)، وجرعات الحظائر والمحاصيل.',
    summaryEn: 'Complete bio-fermentation protocol: 0-chlorine water & sanitation, 20× EM1 expansion (pH ≤3.5), zero-cost wild LAB whey serum, two-stage 6% raw vinegar brewing, plus livestock barn odor & soil application rates.',
    prerequisitesAr: ['ماء بئر أو مطر خالٍ 100% من الكلور', 'دبس قصب أو سكر غير مكرر ومقياس pH رقمي أو شرائط'],
    prerequisitesEn: ['100% chlorine-free rain or well water', 'Unrefined sugarcane molasses & pH strips/meter'],
    conceptNodes: [
      { id: 'vem-1', labelAr: 'الماء الخالي من الكلور وتعقيم المخمرات', labelEn: '0-Chlorine Water & Vessel Hygiene', tagAr: 'تجهيز', tagEn: 'Hygiene', learnAnythingTopic: 'safety' },
      { id: 'vem-2', labelAr: 'إكثار 20× لبكتيريا EM1 (pH ≤3.5)', labelEn: '20× Active EM1 (pH ≤3.5)', tagAr: 'بروبيوتيك', tagEn: 'EM1', learnAnythingTopic: 'microbiology' },
      { id: 'vem-3', labelAr: 'مصل LAB من غسيل الأرز والحليب', labelEn: 'Zero-Cost Rice-Milk LAB Serum', tagAr: 'مصل لاكتيك', tagEn: 'LAB Serum', learnAnythingTopic: 'livestock' },
      { id: 'vem-4', labelAr: 'التخمير الثنائي للخل 6% وتطبيقات الحقل', labelEn: '6% Vinegar Brewing & Field Dosing', tagAr: 'خل وجرعات', tagEn: 'Vinegar', learnAnythingTopic: 'fermentation' },
    ],
    modules: [
      {
        id: 'vem-m1',
        titleAr: 'التجهيز الميكروبي: تحضير ماء 0 كلور وتعقيم البراميل الغذائية بدون صابون كيماوي',
        titleEn: 'Bio-Clean Water Setup: Off-Gassing Chlorine & Safe Vessel Sanitation',
        durationMin: 12,
        objectiveAr: 'منع تلوث المزارع الميكروبية ببكتيريا التعفن أو موتها بقايا الكلور والمنظفات.',
        objectiveEn: 'Ensure fermenters favor beneficial lactic/yeast flora without chlorine kill or toxic detergents.',
        keyPointsAr: [
          'ممنوع تماماً ماء الصنبور المعالج بالكلور! اترك الماء في حوض مفتوح 48 ساعة مع تهوية، أو غليه وتبريده، أو استخدم ماء المطر/البئر النقي.',
          'استخدم براميل HDPE غذائية أو زجاجية ونظّفها بماء ساخن وقليل من الخل أو البيكربونات بدلاً من منظفات الكلور أو الفينول التي تقتل اللقاح الأولي.',
          'احتفظ بدبس قصب السكر الأسود غير الكبريتي (Unsulphured Blackstrap Molasses) لتغذية الميكروبات بالمعادن النادرة والسكريات.'
        ],
        keyPointsEn: [
          'NEVER use chlorinated tap water! Off-gas water 48 hours under aeration or draw clean rainwater/well water so residual chlorine does not sterilize cultures.',
          'Ferment strictly in food-grade HDPE drums or glass carboys rinsed with hot water & vinegar—never bleach or phenolic residues.',
          'Source unsulphured blackstrap molasses or raw date syrup to supply clean carbon energy plus trace minerals.'
        ],
        exerciseAr: 'اختبر pH الماء المجهز وتأكد من خلوه التام من رائحة الكلور قبل بدء أي مزرعة بكتيرية.',
        exerciseEn: 'Test prepared batch water for zero residual chlorine and neutral starting pH prior to inoculation.'
      },
      {
        id: 'vem-m2',
        titleAr: 'قواعد إكثار EM1 بـ 20 ضعفاً (5% أم + 5% دبس + 90% ماء عند pH ≤3.5)',
        titleEn: 'Multiplying EM1 20× Cheaply (5% Mother : 5% Molasses : 90% Water @ 32–36°C)',
        durationMin: 13,
        objectiveAr: 'مضاعفة كل 1 لتر EM1 أصلي إلى 20 لتر نشط بتكلفة زهيدة مع ضمان حموضة الأمان.',
        objectiveEn: 'Expand mother EM1 anaerobically for 7–10 days until crisp cider aroma and stable pH 3.3–3.5.',
        keyPointsAr: [
          'الخلطة القياسية: 5% أم EM1 أصلية + 5% دبس قصب مذاب في ماء دافئ + 90% ماء 0 كلور داخل غالون مملوء حتى العنق لتقليل الأكسجين، ويُحفظ مظلماً على 32–36°م لمدة 7–10 أيام.',
          'نفس عنه الغاز قليلاً (أو ركّب Airlock) خلال الأيام 2–5؛ تتوقف الفقاعات ويهبط الرقم الهيدروجيني إلى pH 3.3–3.5 مع رائحة خل وتفاح لطيفة.',
          'تجنب إعادة إكثار EM1 المنشط نفسه من الجيل الثاني أو الثالث (أعد التوسيع دائماً من الأم الأصلية للمحافظة على توازن البكتيريا الفوتوتروفية واللاكتيك والخمائر).'
        ],
        keyPointsEn: [
          'Standard 20× formula: 5% Mother EM1 + 5% warm-dissolved molasses + 90% pure water filled nearly to the rim (minimal headspace) at 32–36°C for 7–10 days.',
          'Vent CO₂ pressure gently days 2–5 (or fit an airlock) until gas subsides and pH reaches 3.3–3.5 with pleasant sweet-sour cider scent.',
          'Never multiply F1 Extended EM again for F2/F3 batches—always expand directly from the pure balanced stock bottle.'
        ],
        exerciseAr: 'احسب في الحاسبة كميات الأم والدبس لتحضير دفعة 200 لتر EM1 نشط وتعرف على حجم محلول الرش الناتج.',
        exerciseEn: 'Calculate a 200 L Active EM1 batch inside the calculator to inspect mother culture, molasses & diluted spray reach.'
      },
      {
        id: 'vem-m3',
        titleAr: 'عزل واستخلاص مصل حمض اللاكتيك المجاني LAB من غسيل الأرز والحليب',
        titleEn: 'Culturing Wild Zero-Cost LAB Serum From Rice-Wash Water & Fresh Milk',
        durationMin: 12,
        objectiveAr: 'إنتاج أقوى معزز مناعة ومزيل روائح أمونيا الحظائر من خامات المطبخ بـ 0 تكلفة شراء.',
        objectiveEn: 'Isolate vigorous wild Lactobacillus cultures locally and preserve shelf-stable serum.',
        keyPointsAr: [
          'الخطوة 1: اشطف 250 جم أرز في 500 مل ماء 0 كلور واحفظ الماء فقط في وعاء مغطى بشاش بمكان مظلم 3 أيام (25–30°م) لتكاثر بكتيريا اللاكتيك البرية.',
          'الخطوة 2: اسكب 1 جزء من ماء الأرز المخمر الصافي (الطبقة الوسطى) في 10 أجزاء حليب طازج غير مبستر/كامل الدسم واتركه مغطى بشاش 5–7 أيام حتى ينفصل خثر الجبن في الأعلى ومصل أصفر رائق بالأسفل.',
          'اسحب المصل الأصفر الصافي (هذا هو LAB!)، وامزجه بوزن مساوٍ (1:1) من السكر البني أو الدبس لحفظه حياً خارج الثلاجة لشهور طويلة.'
        ],
        keyPointsEn: [
          'Step 1: Rinse raw rice in chlorine-free water, pour cloudy rice-wash liquid into a cloth-covered jar in dark room temp (25–30°C) for 3 days.',
          'Step 2: Siphon 1 part middle rice-wash liquid into 10 parts fresh milk and rest 5–7 days until fat curds float above bright yellow whey.',
          'Extract the clear yellow whey (pure concentrated LAB) and mix 1:1 by weight with brown sugar/molasses so it stabilizes at room temperature for months.'
        ],
        exerciseAr: 'صمّم دفعة مصل LAB من 5 لتر حليب وقدّر كمية الجبن البروتيني المفصول (طعام للدواجن والأسماك) ولترات المصل.',
        exerciseEn: 'Plan a 5 L LAB batch estimating both recovered protein curds (for poultry/fish feed) and stabilized serum yield.'
      },
      {
        id: 'vem-m4',
        titleAr: 'التخمير الثنائي للخل الطبيعي (5–6% أسيتيك) وبروتوكولات الاستخدام بالحظيرة والحقل',
        titleEn: 'Two-Stage 6% Fruit Vinegar Brewing & Barn/Crop Dosing Protocols',
        durationMin: 13,
        objectiveAr: 'إنتاج خل غذائي وعلاجي عالي الجودة وضبط تركيزات التطبيق الآمنة دون حرق النباتات.',
        objectiveEn: 'Separate anaerobic ethanol stage from aerobic acetic oxidation, then apply safe EM/LAB/Vinegar dilutions.',
        keyPointsAr: [
          'الخل الطبيعي (مرحلتان صارمتان): 14 يوماً مغلقاً بقفل هوائي (خمائر تحول سكر التمر/التفاح لكحول 6–8%) ثم تصفية وإضافة 10% أم خل مع تغطية بشاش مسامي لـ 30–45 يوماً (بكتيريا Acetobacter تستهلك الأكسجين وتحوله لخل 5–6%).',
          'جرعات الحيوان: 1–2 مل EM1 أو LAB في كل لتر ماء شرب للدواجن والمجترات يحسن التحويل الغذائي ويخفض الإسهال، والرش 1:50 على فرشة الدجاج والاسطبل يمتص الأمونيا.',
          'جرعات التربة والمحاصيل: ضخ 5–10 لتر EM1/هكتار بالتنقيط لتنشيط تحلل المادة العضوية، أو رش 1:300 مع FAA لتعزيز المناعة الورقية.'
        ],
        keyPointsEn: [
          'Two-Stage Vinegar: 14d airlock yeast fermentation (fruit sugar -> 6–8% alcohol), followed by siphoning, seeding 10% vinegar mother, and 30–45d breathable cheesecloth aeration until 5–6% acetic acidity.',
          'Livestock Dosing: dose 1–2 mL/L EM1 or LAB in drinking water for gut health & lower FCR, plus 1:50 barn-litter misting to drop toxic ammonia.',
          'Crop Dosing: fertigate 5–10 L/ha active EM1 into root zones or foliar mist at 1:300 alongside plant bio-nutrients.'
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
      {
        questionAr: 'كيف يُحفظ مصل حمض اللاكتيك المستخلص من الحليب (LAB) ليبقى نشطاً شهوراً خارج الثلاجة؟',
        questionEn: 'How can harvested yellow LAB whey serum be stabilized at room temperature for months without refrigeration?',
        optionsAr: ['بخلطه مع وزن مساوٍ 1:1 من السكر البني أو الدبس الأسود في وعاء مهوى بغطاء غير محكم', 'بغليه على نار قوية ساعة كاملة', 'بإضافة مبيض الكلور'],
        optionsEn: ['Mixing equal weight 1:1 with brown sugar or blackstrap molasses via osmotic dormancy', 'Boiling hard for one hour', 'Adding bleach'],
        correctIndex: 0,
        explanationAr: 'الضغط الأسموزي للسكر بنسبة 1:1 يدخل البكتيريا في سكون حيوي آمن دون موتها، وتنشط فور تخفيفها بالماء.',
        explanationEn: 'Equal-weight sugar places lactobacilli into safe osmotic dormancy until diluted back into water.',
      },
    ],
  },
  {
    iconId: 'fish_amino_acid',
    category: 'agro',
    emoji: '🧬',
    levelAr: 'مبتدئ ← خبير تثمين البروتين الحيوي',
    levelEn: 'Beginner → Bio-Nutrient & Gelatin Formulator',
    durationMinutes: 50,
    learnAnythingSlug: 'biochemistry',
    learnAnythingTitleEn: 'Fish Amino Acid (FAA), Bone WCA & Gelatin Extraction',
    titleAr: 'دورة استخلاص الأحماض الأمينية السمكية FAA، كالسيوم العظام WCA والجيلاتين',
    titleEn: 'Upcycling Fish Offal & Bones: Liquid FAA Bio-Fertilizer, WCA Calcium & Pure Gelatin',
    summaryAr: 'بروتوكول تثمين مخلفات الأسماك والذبائح بمستوى JADAM/KNF: فرز وتقطيع المخلفات والتهوية، التخمير الأسموزي 1:1 مع السكر (منع الدود والتعفن)، استخلاص الكالسيوم WCA والفوسفور WCP بالخل، الجيلاتين على 78°م، وبرامج الرش والتنقيط.',
    summaryEn: 'Full circular bio-extraction guide: fish offal & bone prep, 1:1 osmotic FAA digestion (zero putrid odor), charcoal-roasted Bone WCA/WCP with vinegar, precision 78°C gelatin extraction & 1:800 crop dosing.',
    prerequisitesAr: ['تقطيع بقايا الأسماك دون غسلها أو تعريضها للشمس المباشرة', 'ميزان لضبط نسبة 1:1 ومقياس حرارة رقمي دقيق للجيلاتين'],
    prerequisitesEn: ['Chop fresh fish waste cleanly without sun-baking', 'Scale for exact 1:1 ratio & probe thermometer for gelatin'],
    conceptNodes: [
      { id: 'faa-1', labelAr: 'تجهيز مخلفات السمك ونظام 1:1 الأسموزي', labelEn: 'Fish Offal Prep & 1:1 Osmotic Sugar', tagAr: 'أحماض أمينية', tagEn: 'FAA Prep', learnAnythingTopic: 'agriculture' },
      { id: 'faa-2', labelAr: 'منع الذباب والرائحة وإضافة LAB/الفحم', labelEn: 'Zero-Odor Sealing & LAB Polish', tagAr: 'تخمير نظيف', tagEn: 'Fermentation', learnAnythingTopic: 'microbiology' },
      { id: 'faa-3', labelAr: 'كالسيوم العظام WCA وفوسفور WCP بالخل', labelEn: 'Vinegar Bone WCA & WCP', tagAr: 'إزهار وثمار', tagEn: 'Bone WCA/WCP', learnAnythingTopic: 'chemistry' },
      { id: 'faa-4', labelAr: 'الجيلاتين عند 78°م وجرعات 1:800', labelEn: '78°C Gelatin & 1:800 Drip Programs', tagAr: 'تثمين', tagEn: 'Gelatin & Dosing', learnAnythingTopic: 'biochemistry' },
    ],
    modules: [
      {
        id: 'faa-m1',
        titleAr: 'إنتاج سماد الأحماض الأمينية السمكي FAA بوزن 1:1 (سر التغلب على الرائحة)',
        titleEn: 'Brewing High-Value Fish Amino Acid (1:1 Weight Ratio & Zero Foul Odor)',
        durationMin: 13,
        objectiveAr: 'تحويل 100 كجم نفايات أسماك إلى محفز نمو عضوي برائحة الصويا يغطي ~80,000 لتر رش.',
        objectiveEn: 'Digest fish trimmings cleanly into soy-scented liquid amino acids via osmotic sugar extraction.',
        keyPointsAr: [
          'السر الأساسي لمنع التعفن وظهور الدود: يجب أن يكون وزن السكر البني أو الدبس **مساوياً تماماً 1:1 لوزن مخلفات السمك** (مثال: 50 كجم رأس وأحشاء سمك مقطعة + 50 كجم دبس/سكر بني).',
          'الضغط الأسموزي للسكر يسحب العصارة فوراً ويحفظها؛ ضع نصف السكر مخلوطاً بالسمك ورش النصف الثاني كغطاء عازل فوق السطح ثم أضف 2% مصل LAB ومصيدة قماش تنفسية.',
          'بما أن دهن السمك أحياناً يطفو بعد أسابيع، رش طبقة رقيقة من الفحم النباتي المسحوق أو كشط الدهن قبل التصفية بعد 45–60 يوماً في الظل.'
        ],
        keyPointsEn: [
          'The Secret Against Putrefaction: Match brown sugar or molasses **1:1 by exact weight** to chopped fish offal (50 kg fish + 50 kg sugar)!',
          'Blend 60% of the sugar through the fish pieces, cap the top tightly with the remaining 40% dry sugar, mist 2% LAB serum, and fit a fly-proof breathable cotton cloth.',
          'After 45–60 days in cool shade, skim floating oil cleanly and strain clear soy-scented amino concentrate.'
        ],
        exerciseAr: 'أدخل 100 كجم مخلفات سمك في الحاسبة وشاهد كمية اللترات الزراعية المغطاة بعد التخفيف 1:800.',
        exerciseEn: 'Enter 100 kg fish waste inside FAA mode to calculate total concentrated yield & 1:800 diluted spray liters.'
      },
      {
        id: 'faa-m2',
        titleAr: 'تذويب كالسيوم القشور WCA وفوسفور العظام المحمصة بالخل WCP',
        titleEn: 'Soluble Eggshell Calcium (WCA) & Roasted Bone Phosphorus (WCP) via Natural Vinegar',
        durationMin: 12,
        objectiveAr: 'صناعة مكملات التزهير ومنع عفن الطرف الزهري للثمار محلياً بكلفة لا تذكر.',
        objectiveEn: 'React roasted calcium carbonate and bone hydroxyapatite with natural acetic acid for ionic availability.',
        keyPointsAr: [
          'لكالسيوم WCA (منع تشقق الثمار وعفن الطرف الزهري في الطماطم والفلفل): حمّص قشور البيض أو المحار في مقلاة جافة حتى يصبح لونها بنياً فاتحاً لحرق الأغشية البروتينية، ثم اسحقها وضع 1 جزء قشور : 10 أجزاء خل طبيعي 5–6%.',
          'لفوسفور WCP (تحفيز التزهير والعقد ونمو الجذور): أشوِ عظام الأبقار/الأغنام أو عظام السمك على نار هادئة حتى تفقد الدهن وتسود تماماً دون تحولها لرماد أبيض، ثم انقع 1 عظام : 10 خل طبيعي لمدة 15–20 يوماً.',
          'اترك الوعاء غير محكم الغلق أثناء التفاعل لأن تحرير غاز CO₂ مستمر، وبعد توقف الفقاعات تماماً صفّ المستخلص للرش الورقي أو التقطير.'
        ],
        keyPointsEn: [
          'For WCA (blocks blossom-end rot & fruit cracking): toast clean crushed eggshells or oyster shells lightly brown to burn off membrane proteins, then react 1 part shell : 10 parts 5–6% raw vinegar.',
          'For WCP (bloom, root & fruit-set booster): char animal or fish bones gently over coals until black (not white ash), crush, and steep 1 part bone : 10 parts raw vinegar for 15–20 days.',
          'Leave lids loosely vented during fizzing until all CO₂ bubbling stops, then strain liquid Ca/P concentrate cleanly.'
        ],
        exerciseAr: 'بدّل في الحاسبة إلى "كالسيوم العظام WCA" لحساب لترات الخل المطلوبة لـ 25 كجم عظام أو قشور.',
        exerciseEn: 'Switch to Bone/Shell WCA inside the calculator to inspect exact vinegar volume for 25 kg bone material.'
      },
      {
        id: 'faa-m3',
        titleAr: 'استخلاص الجيلاتين والكولاجين النقي عند 75–82°م (بدون غليان مدمر للبوليمر)',
        titleEn: 'Precision Gelatin & Hydrolyzed Collagen Extraction at 75–82°C',
        durationMin: 13,
        objectiveAr: 'تجنب سلق العظام والجلود عند 100°م وإنتاج جيلاتين شفاف بقوة تماسك Bloom عالية.',
        objectiveEn: 'Degrease & acid-condition collagen tissue cleanly, then extract strictly at 75–82°C for crisp gelling.',
        keyPointsAr: [
          'تحضير المادة الخام: نظّف العظام المسامية وأرجل الدجاج/جلود السمك والماشية بالماء البارد، وانزع كل الشحوم الطافية ثم انقعها 24س في ماء بارد محمض بـ 1% خل لتطريّة ألياف الكولاجين.',
          'القانون الذهبي للاستخلاص: **لا تترك الماء يغلي أبداً!** حافظ على حرارة الوعاء 75–82°م (أو 60°م لجيلاتين قشور وأشواك السمك البارد) لمدة 4–6 ساعات؛ الغليان 100°م يقص سلاسل البروتين ويُفقد الجيلاتين تماسكه.',
          'صفِّ السائل الدافئ عبر قماش دقيق، برّده في صوانٍ ستانلس مسطحة بعمق 1 سم على 4°م ليتجمد ثم قطّعه وجففه بتيار هواء دافئ ≤45°م حتى <10% رطوبة.'
        ],
        keyPointsEn: [
          'Raw Prep: trim and wash bones, hides, or fish skins cold, skim all lipids, and condition 24h in 1% diluted vinegar soak to swell collagen matrix.',
          'Golden Rule: **NEVER hard boil!** Hold water gently at 75–82°C (or 60°C for cold-water fish skins) for 4–6h—100°C boiling shears protein polymers and kills gel Bloom strength.',
          'Filter hot through fine cloth, cast 1 cm deep sheets in chilled stainless pans at 4°C, slice, and dry in clean airflow ≤45°C down below 10% moisture.'
        ],
        exerciseAr: 'بدّل في الحاسبة إلى "استخلاص الجيلاتين" لمعرفة الوزن المتوقع من الجيلاتين الجاف لكل 100 كجم عظام/جلود.',
        exerciseEn: 'Select Collagen Gelatin mode in the calculator to compute expected dry high-Bloom gelatin yield per 100 kg bones.'
      },
      {
        id: 'faa-m4',
        titleAr: 'جدول التغذية المتكامل للمحاصيل: تحويل المراحل الخضرية والزهرية بتخفيف 1:500 – 1:1000',
        titleEn: 'Crop Stage Fertigation Program: Vegetative FAA vs Reproductive WCA/WCP Ratios',
        durationMin: 12,
        objectiveAr: 'تطبيق الأحماض الأمينية والكالسيوم في التوقيت الفيزيولوجي الصحيح لتفادي النمو الخضري الزائد.',
        objectiveEn: 'Match nitrogen-heavy FAA to vegetative flush and shift cleanly to WCA/WCP once flowering begins.',
        keyPointsAr: [
          'المرحلة الخضرية (إنشاء السيقان والأوراق): رُش أو قطّر FAA مخففاً 1:500–1:800 (1.5–2 مل/لتر ماء) أسبوعياً لتفجير النموات الجديدة بـ N العضوي الجاهز.',
          'عند التزهير وعقد الثمار: أوقف FAA الصافي أو قلله إلى 1:1000 وأضف 1:500 من WCP (عظام بالخل) لدفع التزهير، ثم 1:500 من WCA (قشور/عظام) لمنع عفن الطرف الزهري وتشقق الطماطم والرمان.',
          'قيمة اقتصادية: 1 لتر FAA مركز يغطي 800 لتر محلول رش، أي ما يعادل عشرات الدولارات من الأسمدة الأمينية المستوردة بكلفة تصنيع متواضعة جداً.'
        ],
        keyPointsEn: [
          'Vegetative Growth: drench or foliar spray FAA diluted 1:500–1:800 (1.5–2 mL/L) weekly for rapid leaf expansion without chemical nitrate burn.',
          'Transition to Bloom & Fruit Set: taper pure N-rich FAA and shift to 1:500 WCP (for flower induction) followed by 1:500 WCA (to harden fruit skins and stop blossom-end rot).',
          'Economics: 1 L concentrated FAA extends across 800 L foliar spray—replacing expensive imported liquid amino fertilizers at <10% cost.'
        ],
        exerciseAr: 'صمّم خطة رش لـ 1,000 م² بيوت محمية باستعمال 1.5 مل/لتر من ناتج مشروعك المحلي.',
        exerciseEn: 'Plan an 800 L greenhouse fertigation & foliar pass showing exact mL concentrate needed from your farm batch.'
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
      {
        questionAr: 'في أي مرحلة فسيولوجية للنبات يُنصح بتقليل سماد FAA الغني بالنيتروجين والتحول إلى رش WCA و WCP؟',
        questionEn: 'At which crop growth transition should growers taper high-N FAA and shift toward WCA (calcium) and WCP (phosphorus)?',
        optionsAr: ['عند بداية التزهير وعقد الثمار لمنع الهياج الخضري وتقوية القشرة ومنع عفن الطرف الزهري', 'قبل زراعة البذرة بـ 6 أشهر', 'بعد حصاد المحصول وجفاف النبات'],
        optionsEn: ['At flower induction and fruit set to avoid excessive leafy growth and harden fruit skins against blossom-end rot', '6 months before planting', 'After dead harvest'],
        correctIndex: 0,
        explanationAr: 'الإفراط في النيتروجين وقت التزهير يسقط الأزهار، بينما الفوسفور WCP والكالسيوم WCA يرفعان نسبة العقد وجودة الثمار.',
        explanationEn: 'Excess nitrogen during bloom drops blossoms; WCP phosphorus boosts fruit set while WCA calcium prevents blossom-end rot.',
      },
    ],
  },
  {
    iconId: 'wool_yarn_mill',
    category: 'agro',
    emoji: '🧶',
    levelAr: 'مبتدئ ← مشغل مصنع غزل صوفي',
    levelEn: 'Beginner → Mini-Mill Fiber & Yarn Operator',
    durationMinutes: 55,
    learnAnythingSlug: 'textile-engineering',
    learnAnythingTitleEn: 'Wool Scouring, Drum Carding, Spinning & Felt Pressing',
    titleAr: 'دورة العمل على آلات تحويل الصوف والوبر لخيوط ولبّاد (كهربائية و0 كهرباء)',
    titleEn: 'Mini-Mill & Pedal Wool Spinning: Scouring, Carding, Twisting, Felt & Lanolin',
    summaryAr: 'سلسلة تصنيع الصوف والوبر التجارية واليدوية بالكامل: الفرز الجاف والتدريج (Skirting)، الغسل الهادئ في 3 أحواض عند 60°م واستخلاص شمع اللانولين، التفكيك والتمشيط Carding (محرك vs دواسة 0 كهرباء)، الغزل والزوي المعاكس 2-Ply وتثبيت البخار، وصناعة اللباد المضغوط.',
    summaryEn: 'End-to-end wool & camel-hair mini-mill blueprint: dry fleece skirting/grading, zero-agitation 60°C 3-tub scouring + crude lanolin recovery, picker & drum carder settings, motorized vs 0-power pedal Z/S spinning & felt pressing.',
    prerequisitesAr: ['فرز الصوف المتسخ وإزالة الروث (Skirting) جافاً قبل أي غسل', 'ميزان حرارة مائي لضبط 58–62°م ومصفاة أو طارد مركزي لعصر الماء بدون عصر التوائي'],
    prerequisitesEn: ['Skirt soiled fleece tags dry before washing', '60°C water thermometer & gentle spin/press drainer'],
    conceptNodes: [
      { id: 'wol-1', labelAr: 'الفرز الجاف Skirting وتصنيف النعومة بالميكرون', labelEn: 'Dry Skirting & Micron Grading', tagAr: 'فرز أولي', tagEn: 'Grading', learnAnythingTopic: 'agriculture' },
      { id: 'wol-2', labelAr: 'الغسل في 3 أحواض على 60°م وكشط اللانولين', labelEn: '3-Tub 60°C Scour & Lanolin Wax', tagAr: 'غسيل', tagEn: 'Scouring', learnAnythingTopic: 'chemistry' },
      { id: 'wol-3', labelAr: 'التفكيك والتمشيط Carder (كهربائي / بدّال دراجة)', labelEn: 'Picker & Carder (Motor / Pedal)', tagAr: 'تمشيط', tagEn: 'Carding', learnAnythingTopic: 'mechanics' },
      { id: 'wol-4', labelAr: 'الغزل، الزوي 2-Ply، تثبيت البخار واللباد', labelEn: 'Spin, 2-Ply Steam-Set & Pressed Felt', tagAr: 'منتج نهائي', tagEn: 'Yarn & Felt', learnAnythingTopic: 'textiles' },
    ],
    modules: [
      {
        id: 'wol-m1',
        titleAr: 'الفرز الجاف والتدريج (Skirting): فصل الكتف عن الأطراف وإزالة الشوائب النباتية',
        titleEn: 'Dry Fleece Skirting & Grading: Separating Fine Shoulder Locks From Skirt Waste',
        durationMin: 12,
        objectiveAr: 'رفع جودة الخيط وتوحيد نعومته ومنع تكسر أسنان الماكينات بالأشواك والكتل الطينية.',
        objectiveEn: 'Protect carding cloth teeth and separate high-value fine spinning wool from coarse felting wool.',
        keyPointsAr: [
          'افرد الجزة كاملة على طاولة شبكية (سلك 25 مم) ليتساقط التراب والقصاصات القصيرة تلقائياً (Second Cuts) التي تفسد الخيط بعمل كريات (Pills).',
          'انزع الحواف الملوثة بالروث والأطراف المتشابكة وأزل الأشواك والحسك يدوياً؛ استخدم صوف الكتف والظهر الناعم للغزل، والأطراف الخشنة لصناعة اللباد.',
          'توقع خسارة وزن شوائب ودهن اللانولين بين 35–50% عند غسل صوف الأغنام، لذا احسب التسعير على الصافي المغسول وليس الوزن الدهني الخام.'
        ],
        keyPointsEn: [
          'Spread the skirted fleece over a 25 mm wire mesh table so loose dirt, manure dags, and short double-cuts drop straight through.',
          'Grade clean soft shoulder/rib wool for fine yarn spinning while routing coarser leg britch wool into acoustic or footwear felt.',
          'Account for 35–50% scouring shrinkage (lanolin grease, suint salts, and sand) when pricing raw fleece vs clean scoured yield.'
        ],
        exerciseAr: 'قدّر نسبة التصافي النظيفة لـ 200 كجم صوف مغربي/جزائري خشن مقابل صوف رفيع في الحاسبة.',
        exerciseEn: 'Test clean scoured yield on 200 kg coarse vs fine fleece inside the Wool Mini-Mill calculator.'
      },
      {
        id: 'wol-m2',
        titleAr: 'الغسل الهادئ في 3 أحواض على 58–62°م واستخلاص شمع اللانولين',
        titleEn: 'Zero-Agitation 3-Tub 60°C Scouring & Crude Lanolin Wax Recovery',
        durationMin: 15,
        objectiveAr: 'تنظيف الصوف ببياض ناصع ومنع تلبده القاتل وحجز اللانولين التجميلي ذي القيمة العالية.',
        objectiveEn: 'Dissolve wool grease cleanly without felting scales and skim valuable natural lanolin cream.',
        keyPointsAr: [
          'أخطر خطأ يدمّر الصوف قبل دخول الماكينة هو فركه أو تحريكه دائرياً في الماء! لأن حراشف الصوف تشتبك فوراً وتتحول لكتلة صلبة لا تفكها الآلات.',
          'استخدم 3 أحواض على حرارة **58–62°م**: الحوض 1 بمنظف متعادل (pH 7 مثل صابون قشتالي أو منظف صوف) لنقع 20 دقيقة وكشط طبقة شمع اللانولين الطافي من السطح؛ الحوض 2 شطف دافئ بنفس الحرارة؛ الحوض 3 شطف أخير بالضغط العمودي فقط.',
          'يُعصر الصوف في نشافة طرد مركزي (Spin Extractor بدون تسخين أو فرك) ويُجفف بالظل لرطوبة ~11%؛ لا تلوِ الصوف باليد ولا تنقله فجأة من ماء ساخن إلى بارد (صدمة التلبيد!).'
        ],
        keyPointsEn: [
          'The #1 disaster is stirring or rubbing wet fleece—microscopic cuticle scales interlock permanently into hard felt!',
          'Run 3 tubs held strictly at **58–62°C**: Tub #1 dissolves wax with pH-neutral scour (20 min still soak + skim golden lanolin fat); Tubs #2–3 rinse gently via mesh lift baskets.',
          'Extract water using a spin dryer (never wring by hand) and shade-dry cleanly to ~11% moisture; avoid sudden cold rinse shocks.'
        ],
        exerciseAr: 'أدخل 200 كجم صوف خام في الحاسبة وشاهد كمية اللتر المائي للأحواض الثلاثة ووزن اللانولين المسترجع تلقائياً.',
        exerciseEn: 'Enter 200 kg raw wool inside the calculator to inspect 3-tub water volume and recoverable crude lanolin kg.'
      },
      {
        id: 'wol-m3',
        titleAr: 'آلات التفكيك Picker والتمشيط Carder (خط المصنع الكهربائي vs بدّال الدراجة 0 كهرباء)',
        titleEn: 'Mechanical Picker Opening & Electric vs 0-Power Pedal Drum Carding',
        durationMin: 14,
        objectiveAr: 'توجيه الألياف المتشابكة في فتائل متوازية ناعمة دون تقطيعها أو حرقها بالكهرباء الساكنة.',
        objectiveEn: 'Open scoured locks, mist 1% conditioning oil, and card smooth roving batts on motorized or pedal drums.',
        keyPointsAr: [
          'رش الصوف المغسول الجاف برذاذ خفيف (1% زيت زيتون أو زيت تمشيط + 9% ماء) ثم ادفعه في صندوق التفكيك (Swing Picker) لفتح الكتل وإسقاط بقية القش.',
          'في ماكينة التمشيط (Drum Carder): مرره على أسنان خشنة (72 TPI) أولاً ثم ناعمة (120 TPI) لسحب شرائط متساوية (Roving Sliver)؛ اضبط سرعة الأسطوانة الصغيرة Licker-in بنسبة أقل من الأسطوانة الكبرى لعدم تمزيق طول الشعيرة.',
          'في الورش بدون كهرباء: تُربط أسطوانة التمشيط ببدّال وترس دراجة هوائية (نسبة تروس 1:4) لتعطي نفس انسيابية التمشيط بمجهود ساقي مريح.'
        ],
        keyPointsEn: [
          'Mist scoured dry wool lightly with a 1% olive-oil emulsion + water (anti-static lubricant), then pass through a Swing Picker to fluff locks and drop chaff.',
          'Feed locks slowly across Drum Carder teeth (72 TPI coarse pass, then 120 TPI finish pass) to produce uniform smooth roving strips without snapping staple length.',
          'Zero-Grid Option: drive the carding cylinder off a 1:4 bicycle crankset and chain sprocket for steady, effortless leg-powered output.'
        ],
        exerciseAr: 'احسب في الحاسبة الزمن والعمالة المطلوبة لتجهيز 50 كجم فتائل ممشطة مقارنة بالتشغيل الكهربائي vs البدّال.',
        exerciseEn: 'Compare throughput hours between an Electric Mini-Mill vs Zero-Power Pedal Carder for 50 kg roving.'
      },
      {
        id: 'wol-m4',
        titleAr: 'الغزل، الزوي المعاكس 2-Ply وتثبيت البخار، وصناعة اللباد التجاري + تنقية اللانولين',
        titleEn: 'Ring/Treadle Spinning, Counter-Twisting 2-Ply, Steam Setting, Felt & Lanolin Refining',
        durationMin: 14,
        objectiveAr: 'إنتاج خيوط احترافية متزنة صالحة للنسيج والزرابي، أو صفائح لباد صوفي مضغوط، وتنقية اللانولين.',
        objectiveEn: 'Balance S/Z ply twist permanently, steam-set hanks, hot-press 4-layer acoustic felt & clarify lanolin balm.',
        keyPointsAr: [
          'اغزل الخيط المفرد باتجاه عقارب الساعة (Z-Twist) على غزّالة الحلقة Ring Spinner أو دولاب الدواسة الثقيل، ثم ازوِ خيطين أو ثلاثة معاً بعكس الاتجاه (S-Ply) ليتعادل العزم ولا يلتف الخيط عند الحياكة.',
          'عرّض شلات الخيوط لبخار دافئ 10 دقائق ثم علقها لتجف بلا شد مفرط لترتاح ألياف الكيراتين وتثبت استقامتها نهائياً.',
          'لصناعة اللباد المضغوط (Felt): صف 4 طبقات متعامدة (90°) من الصوف الممشط، بللها بماء ساخن وصابون، واضغطها بالمكبس الاهتزازي لصنع العوازل والسجاد والنعال؛ وصفِّ شمع اللانولين بالترشيح والغسل لصنع مراهم طبيعية مربحة.'
        ],
        keyPointsEn: [
          'Spin single strands clockwise (Z-twist) on motorized Ring Spinners or heavy-flywheel treadle wheels, then ply 2–3 strands counter-clockwise (S-ply) so finished yarn hangs dead straight.',
          'Steam-bath loose hanks for 10 minutes and air dry unstretched so wool keratin locks in its balanced ply memory.',
          'For Pressed Felt: cross-lay 4 carded batts at 90°, wet with hot soapy water, and agitate under press plates for insulation/footwear felt while refining skimmed lanolin for natural skincare balms.'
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
      {
        questionAr: 'لماذا يجب فرد الجزة جافة فوق طاولة شبكية وعمل "Skirting" قبل إنزالها في أحواض الغسيل؟',
        questionEn: 'Why must wool fleeces undergo dry table skirting and grading before entering hot scouring tubs?',
        optionsAr: ['لإزالة الكتل الطينية والقصاصات القصيرة (Second Cuts) وفصل الكتف الناعم عن الأطراف الخشنة قبل التلف', 'لزيادة كمية التراب داخل حوض اللانولين', 'لجعل الصوف أصعب في التمشيط'],
        optionsEn: ['To drop sand and short double-cuts dry while separating soft yarn locks from coarse felting wool', 'To dirty lanolin wax intentionally', 'To make carding harder'],
        correctIndex: 0,
        explanationAr: 'الفرز الجاف يخفض تلوث اللانولين، يحمي أسنان الماكينة من الأشواك، ويمنع تكون كرات الوبر من الشعيرات القصيرة.',
        explanationEn: 'Dry skirting removes dirt before washing, protects carding teeth from burrs, and eliminates pilling short fibers.',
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
      {
        id: 'veg-m3',
        titleAr: 'برنامج التسميد بالتنقيط حسب المراحل (إنبات ← إزهار ← تسمين ثمار) وتفادي سمية الأملاح',
        titleEn: 'Stage-Matched Drip NPK Curve (Vegetative → Flowering → Bulking) & Salinity Leaching',
        durationMin: 16,
        objectiveAr: 'رفع الإنتاجية إلى 20–28 كجم/م² للطماطم عبر موازنة البوتاسيوم والنيتروجين والكالسيوم.',
        objectiveEn: 'Reach 20–28 kg/m² greenhouse tomato yields by shifting N:K ratios cleanly per phenological stage.',
        keyPointsAr: [
          'طور الشتلة والنمو الخضري (أول 30 يوماً): يغلب الفوسفور للتجذير + نيتروجين معتدل (1.2–1.6 mS/cm) مع فصل خزان نترات الكالسيوم A عن خزان البوتاسيوم والفوسفات B.',
          'طور العقد وإثمار الدفعات الأولى: ارفع نسبة البوتاسيوم K إلى النيتروجين N بمعدل 1.6 : 1 حتى لا تستطيل النباتات خضرياً على حساب الأزهار وتقل حلاوة الثمار.',
          'قم بدفعة غسيل ملحي (Leaching 15% ماء صافي) كل 14 يوماً إذا ارتفع EC مستخلص التربة فوق 3.0 mS/cm.'
        ],
        keyPointsEn: [
          'Days 1–30 vegetative stage: focus on P-rooting and balanced N (1.2–1.6 mS/cm) keeping Tank A (Ca) separate from Tank B (P/K/Mg).',
          'Fruiting stage: shift K:N ratio toward 1.6:1 to maximize fruit fill, firmness, and °Brix instead of excessive leafy vigor.',
          'Run a 15% clear-water leaching flush every 14 days whenever root-zone extract EC climbs above 3.0 mS/cm.'
        ],
        exerciseAr: 'راجع جدول التسميد المرحلي لـ ITCMI داخل التطبيق وافصل أسمدة الكالسيوم عن الكبريتات والفوسفات.',
        exerciseEn: 'Set up separate Tank A and Tank B mixing schedules following ITCMI fertigation curves.'
      },
      {
        id: 'veg-m4',
        titleAr: 'التلقيح، التقليم والتوريب، وسلسلة ما بعد الحصاد لرفع الربحية',
        titleEn: 'Trellising, Bumblebee Pollination, Cold-Room Pre-Cooling & Unit Margin',
        durationMin: 15,
        objectiveAr: 'تخفيض الفاقد التسويقي إلى <5% ومضاعفة العائد بالحصاد المبكر.',
        objectiveEn: 'Cut post-harvest shrink below 5% and capture early-season off-peak pricing.',
        keyPointsAr: [
          'أزل السرطانات الجانبية (الأفرع الإبطية) أسبوعياً في الطماطم غير محدودة النمو وابقِ ساقاً رئيسياً واحداً أو ساقين للتهوية وتكبير الثمار.',
          'تنظيف الأوراق السفلية أسفل العنقود الثمري الأول بعد تلونه يسرع النضج ويمنع زحف الندوة والأعفان من التربة.',
          'اجنِ الثمار صباحاً وبرّدها مبدئياً إلى 10–12°م (تجنب التبريد دون 8°م للطماطم حتى لا تفقد النكهة) في صناديق مهواة.'
        ],
        keyPointsEn: [
          'Prune axillary suckers weekly on indeterminate greenhouse tomatoes to channel energy into uniform marketable clusters.',
          'Strip yellowing lower leaves below the ripening truss to speed airflow and stop soil-splash fungal transfer.',
          'Harvest in cool morning hours and pre-cool tomatoes to 10–12°C (never <8°C chilling injury) in vented crates.'
        ],
        exerciseAr: 'احسب نقطة التعادل في محصولك مقارنةً بالزراعة المكشوفة بناءً على فرق السعر المبكر.',
        exerciseEn: 'Estimate early tunnel revenue uplift vs open-field harvest pricing inside your crop budget.'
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
      {
        questionAr: 'ما النسبة المتوازنة للبوتاسيوم مقابل النيتروجين (K:N) خلال مرحلة العقد وتسمين الثمار في البيوت المحمية؟',
        questionEn: 'How should the Potassium-to-Nitrogen (K:N) ratio shift during greenhouse fruit fill?',
        optionsAr: ['رفع البوتاسيوم ليصبح أعلى من النيتروجين (~1.6 : 1) لتثبيت العقد وزيادة الحلاوة والصلابة', 'مضاعفة اليوريا 300% فقط', 'منع البوتاسيوم تماماً'],
        optionsEn: ['Elevate Potassium above Nitrogen (~1.6:1 K:N) for firm fruit fill & sugar accumulation', 'Triple urea', 'Eliminate K'],
        correctIndex: 0,
        explanationAr: 'الإفراط في النيتروجين وقت الإثمار يؤدي لنمو خضري غزير على حساب الثمار ويجذب حشرات المن والذبابة البيضاء.',
        explanationEn: 'Excess N during fruiting causes leafy overgrowth, hollow fruit, and heavy aphid/whitefly attraction.',
      },
    ],
  },
  {
    iconId: 'circular_farm_hub',
    category: 'agro',
    emoji: '♻️',
    levelAr: 'متقدم ← مدير مزرعة مستدامة متكاملة',
    levelEn: 'Advanced → Integrated Circular Farm Director',
    durationMinutes: 65,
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
      { id: 'cir-4', labelAr: 'تحليل الجدوى وحماية المياه المغلقة', labelEn: 'ROI Cashflow & Biosecurity Barrier', tagAr: 'اقتصاد', tagEn: 'Economics', learnAnythingTopic: 'economics' },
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
      {
        id: 'cir-m3',
        titleAr: 'حاجز الأمان الحيوي الدائري: منع انتقال الأمراض والمعادن عبر الدورات المغلقة',
        titleEn: 'Circular Biosecurity Barrier: Preventing Pathogen Carryover Between Units',
        durationMin: 15,
        objectiveAr: 'ضمان ألا ينقل الروث أو مياه الصرف طفيليات أو سالمونيلا إلى الأحواض أو المحاصيل الورقية.',
        objectiveEn: 'Insert thermal/retention kill-steps (biogas/compost/UV) so waste-to-feed loops stay 100% pathogen-safe.',
        keyPointsAr: [
          'لا تطعم الأزولا أو الدود روثاً طازجاً محتوياً على مضادات حيوية أو أدوية ديدان حديثة (Ivermectin يقتل دود الفيرمي خلال ساعات!).',
          'المرور عبر الهاضم اللاهوائي (≥25 يوماً) أو الكمبوست الحراري (55–65°م) يعقم الروث تماماً قبل دخوله للخضروات الورقية.',
          'تُروى الخضروات التي تؤكل نيئة في التربة أو تحت الجذر بالسماد السائل وليس رشاً مباشراً على الأوراق.'
        ],
        keyPointsEn: [
          'Never feed manure from animals recently dosed with dewormers (Ivermectin kills vermicompost earthworms immediately!) or strong antibiotics.',
          'Always pass raw manure through a ≥25-day biogas retention or 55–65°C thermophilic compost before applying to crops.',
          'Apply bio-slurry exclusively to root zones (sub-canopy drip), never sprayed directly onto raw salad leaves.'
        ],
        exerciseAr: 'أنشئ جدول فاصل زمني (7–14 يوماً) بين الجرعات الدوائية للقطيع واستغلال مخلفاته في الفيرمي والبيوغاز.',
        exerciseEn: 'Add a 10-day post-deworming manure hold rule to your farm SOP before worm-bed feeding.'
      },
      {
        id: 'cir-m4',
        titleAr: 'تحليل الجدوى المالية وتدفق النقد بين الدورات السريعة والموسمية',
        titleEn: 'Circular Cashflow Architecture: Pairing Weekly Income With Seasonal Harvests',
        durationMin: 15,
        objectiveAr: 'تحقيق تمويل ذاتي للمزرعة بحيث تغطي منتجات الدورة القصيرة نفقات المشاريع الطويلة.',
        objectiveEn: 'Eliminate cashflow gaps by matching fast weekly products to seasonal crop/livestock cycles.',
        keyPointsAr: [
          'اربط نشاطاً مدرّاً للسيولة الأسبوعية (بيض المائدة، الخضروات الورقية، الزبدة/الجبن، الفطر المحاري) لتمويل علف التسمين (أغنام/أبقار/بوري) دون قروض.',
          'احسب التوفير المركب: توفير العلف (30%) + توفير السماد الكيميائي (70%) + توفير غاز التدفئة (80%) يرفع صافي الربح الصافي أكثر من 45%.'
        ],
        keyPointsEn: [
          'Pair weekly cash-flow units (eggs, greens, fresh cheese, oyster mushrooms) to self-fund slower 6–12 month grow-out livestock/fish.',
          'Stacked savings (30% feed + 70% chemical fertilizer + 80% heating fuel) elevate whole-farm net margin by >45%.'
        ],
        exerciseAr: 'دوّن صافي الوفر الشهري المحسوب في الحاسبة للسماد والغاز والعلف واحسب مدة استرداد استثمار المزرعة الدائرية.',
        exerciseEn: 'Sum monthly biogas, digestate NPK & Azolla/BSF savings to determine circular CAPEX payback months.'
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
      {
        questionAr: 'ما الإجراء الوقائي الإلزامي عند استغلال روث ماشية تم علاجها حديثاً بمضادات الطفيليات (مثل الإيفرمكتين) في وحدة الفيرمي كومبوست؟',
        questionEn: 'What safety rule applies before feeding manure from recently dewormed livestock into red-wiggler vermicompost beds?',
        optionsAr: ['عزل الروث لمدة 10–14 يوماً وتحويله للكمبوست الحراري أولاً لأن بقايا الإيفرمكتين تقتل ديدان الأرض', 'وضعه طازجاً على الدود فوراً', 'خلطه بالكلور'],
        optionsEn: ['Hold/pre-compost the manure 10–14 days because residual dewormers like ivermectin kill earthworms rapidly', 'Feed fresh immediately', 'Add bleach'],
        correctIndex: 0,
        explanationAr: 'مبيدات الديدان والمضادات القوية تخرج مع الروث وتبيد مزرعة الفيرمي كومبوست أو تعطل بكتيريا البيوغاز ما لم تُعزل.',
        explanationEn: 'Anthelmintic residues pass into feces and can wipe out earthworm colonies unless held and aerobically pre-composted.',
      },
    ],
  },
  {
    iconId: 'marine_fishing',
    category: 'aquatic',
    emoji: '⚓',
    levelAr: 'مبتدئ ← محترف',
    levelEn: 'Beginner → Pro',
    durationMinutes: 60,
    learnAnythingSlug: 'fisheries',
    learnAnythingTitleEn: 'Sustainable Marine Capture Fisheries & Cold-Chain',
    titleAr: 'دورة الصيد البحري المستدام وسلسلة التبريد على متن القوارب (CNRDPA/FAO)',
    titleEn: 'Marine Capture Fisheries: Gear Selectivity, Cold-Chain & Histamine Defense',
    summaryAr: 'تعلم تقنين شباك الصيد البحري (≥40 ملم)، احترام الراحة البيولوجية، حساب الثلج المجروش 1.2–1.6:1، ومنع تكون الهيستامين في الأسماك الزرقاء واقتصاديات القارب.',
    summaryEn: 'Master FAO/CNRDPA capture fishery rules: legal mesh sizes, biological rest closures, 1.2–1.6:1 flake ice cold-chain, pelagic histamine prevention & boat economics.',
    prerequisitesAr: ['حساب نسبة الثلج للمصيد والرحلة', 'معايير الفرز والصناديق المعزولة 30 كجم'],
    prerequisitesEn: ['Flake ice sizing per trip', 'Histamine control below 4°C'],
    conceptNodes: [
      { id: 'mrf-1', labelAr: 'سلسلة التبريد 0–2°م على السطح', labelEn: 'On-Board 0–2°C Flake Ice Chain', tagAr: 'تبريد', tagEn: 'Cold-Chain', learnAnythingTopic: 'food-preservation' },
      { id: 'mrf-2', labelAr: 'منع الهيستامين في السردين والتونة', labelEn: 'Pelagic Histamine Prevention', tagAr: 'سلامة', tagEn: 'Safety', learnAnythingTopic: 'food-safety' },
      { id: 'mrf-3', labelAr: 'انتقائية الشباك والراحة البيولوجية', labelEn: 'Mesh Selectivity & Biological Rest', tagAr: 'استدامة', tagEn: 'Sustainability', learnAnythingTopic: 'marine-biology' },
      { id: 'mrf-4', labelAr: 'التفريغ والصيانة واقتصاديات الميناء', labelEn: 'Landing QC & Boat Economics', tagAr: 'اقتصاد', tagEn: 'Port Economics', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'mrf-m1',
        titleAr: 'ضبط سلسلة التبريد بالثلج المجروش والماء المبرد (Slurry Ice)',
        titleEn: 'Sizing Flake Ice (1.2–1.6:1) & Seawater Slurry Pre-Chilling',
        durationMin: 16,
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
        durationMin: 15,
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
      {
        id: 'mrf-m3',
        titleAr: 'منع التسمم بالهيستامين، التدريج الحجمي، وسلامة القارب',
        titleEn: 'Histamine Control, Sensory Freshness Grading & Crew Safety',
        durationMin: 15,
        objectiveAr: 'رفع جودة الإنزال لتصنيف الدرجة الأولى (Extra) ومنع رفض الشحنات عند الفحص البيطري.',
        objectiveEn: 'Achieve top Extra-Grade dockside inspections and zero spoiled-crate rejections.',
        keyPointsAr: [
          'غسل ظهر السفينة والصناديق بمطهر غذائي بعيداً عن مياه الميناء الملوثة بالوقود قبل كل إبحار.',
          'فحص علامات الطزاجة الثلاث عند الفرز: خياشيم حمراء زاهية دون مخاط، عيون محدبة صافية غير غائرة، وجلد مرن يرتد عند الضغط.',
          'تجويف الأسماك الكبيرة (>1.5 كجم) ونزع الأحشاء بسرعة على لوح نظيف مبرّد يطيل فترة الصلاحية إلى 10 أيام على الثلج.'
        ],
        keyPointsEn: [
          'Sanitize deck boards and fish holds cleanly before departure using food-safe disinfectant away from harbor fuel slicks.',
          'Grade catch visually by bright red gills, clear convex eyes, and firm elastic flesh.',
          'Gut and bleed large demersal fish (>1.5 kg) promptly into clean ice slush to stretch chilled shelf life past 10 days.'
        ],
        exerciseAr: 'أنشئ قائمة تفتيش نظافة الصناديق المعزولة والثلج ومضخة النزح قبل الخروج من الميناء.',
        exerciseEn: 'Log pre-departure insulated hold sanitation and ice-weight checks.'
      },
      {
        id: 'mrf-m4',
        titleAr: 'اقتصاديات القارب وتقليل استهلاك الديزل والفاقد ما بعد الصيد',
        titleEn: 'Vessel Fuel Efficiency & Reducing Post-Harvest Loss Below 3%',
        durationMin: 14,
        objectiveAr: 'تعظيم صافي حصة الطاقم بخفض كلفة الوقود وتعظيم سعر البيع في المزاد.',
        objectiveEn: 'Boost crew net profit by trimming diesel burn and selling sorted Extra-grade boxes.',
        keyPointsAr: [
          'الوقود البحري يمثل 35–50% من كلفة الرحلة؛ خفض سرعة الإبحار 10% يخفض استهلاك الديزل بنسبة ~25% (قانون المكعب الهيدروديناميكي).',
          'البيع المفروز حسب الحجم والنوع في صناديق معزولة يرفع سعر المزاد بمقدار 30–40% مقارنة بالبيع العشوائي المختلط.',
          'تحويل مخلفات التنظيف والرؤوس غير القابلة للبيع إلى سماد أحماض أمينية FAA (تخفيف 1:800) يدر دخلاً جانبياً ممتازاً.'
        ],
        keyPointsEn: [
          'Marine diesel consumes 35–50% of trip expenses; slowing steaming speed by 10% cuts fuel burn roughly 25%.',
          'Pre-sorting catch by species and size inside clean iced boxes lifts port auction price by 30–40%.',
          'Upcycle unsellable trimmings and offal into high-value Fish Amino Acid (FAA) bio-fertilizer.'
        ],
        exerciseAr: 'احسب في الحاسبة فارق الخسارة عند بقاء 200 كجم دون ثلج كافٍ مقارنةً بسلسلة تبريد 1.5:1.',
        exerciseEn: 'Compare spoilage penalty vs full 1.5:1 flake ice investment for a 200 kg summer haul.'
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
      {
        questionAr: 'ما الذي تحققه خفض سرعة القارب بنسبة 10% أثناء الذهاب والعودة من منطقة الصيد اقتصادياً؟',
        questionEn: 'What economic gain comes from reducing vessel cruising speed by 10% on transit runs?',
        optionsAr: ['انخفاض استهلاك وقود الديزل بنسبة تصل إلى ~25%', 'تضاعف استهلاك الوقود', 'تلف الشباك'],
        optionsEn: ['Cuts diesel fuel consumption by roughly ~25%', 'Doubles fuel burn', 'Damages nets'],
        correctIndex: 0,
        explanationAr: 'مقاومة الماء تزداد مع مكعب السرعة، لذا فإن التهدئة الطفيفة توفر ثلث ميزانية الوقود تقريباً.',
        explanationEn: 'Hydrodynamic drag scales sharply with speed; modest throttling saves roughly a quarter of marine fuel bills.',
      },
      {
        questionAr: 'لماذا يجب ألا يتعدى وزن السمك في الصندوق المعزول الواحد 30 كجم مع تبادل طبقات الثلج القشري؟',
        questionEn: 'Why should onboard fish crates stay capped around 30 kg layered with soft flake ice?',
        optionsAr: ['لمنع تهشم الطبقات السفلية وضمان تلامس الثلج مع كل سمكة بسرعة', 'لزيادة مساحة المخلفات', 'لإذابة البلاستيك'],
        optionsEn: ['Prevents crushing lower layers and ensures uniform zero-delay heat extraction', 'Creates waste', 'Melts crates'],
        correctIndex: 0,
        explanationAr: 'الضغط الميكانيكي يمزق جدار البطن ويطلق إنزيمات التحلل، والثلج القشري يبرد بلطف دون جرح الجلد.',
        explanationEn: 'Overstacking crushes viscera and accelerates enzymatic spoilage; 30 kg flake-iced layers keep Extra grade intact.',
      },
    ],
  },
  {
    iconId: 'inland_fishing',
    category: 'aquatic',
    emoji: '🛶',
    levelAr: 'مبتدئ ← متوسط',
    levelEn: 'Beginner → Intermediate',
    durationMinutes: 55,
    learnAnythingSlug: 'freshwater-fisheries',
    learnAnythingTitleEn: 'Inland Reservoir & Dam Fisheries Management',
    titleAr: 'دورة الصيد القاري المستدام بالسدود والبحيرات العذبة (CNRDPA)',
    titleEn: 'Inland Capture Fisheries: Selective Nets, Spawning Rest & Ice Preservation',
    summaryAr: 'تطبيق تقنيات الصيد الرشيد في السدود والبحيرات: الشباك الانتقائية ≥60 ملم، تحرير الزريعة الحية، احترام موسم التكاثر الربيعي، التطهير من الطعم الطيني، والتثليج الصحي.',
    summaryEn: 'Manage reservoir and river fisheries sustainably with ≥60 mm selective nets, live juvenile release, spring spawning closures, geosmin purging, and clean freshwater icing.',
    prerequisitesAr: ['مبادئ استدامة المخزون في السدود', 'نظافة غسل وحفظ سمك المياه العذبة'],
    prerequisitesEn: ['Reservoir stock sustainability', 'Clean freshwater catch sanitation'],
    conceptNodes: [
      { id: 'inf-1', labelAr: 'الشباك الانتقائية ≥60 ملم وإطلاق الصغار', labelEn: 'Selective ≥60mm Nets & Release', tagAr: 'حماية المخزون', tagEn: 'Stock', learnAnythingTopic: 'fisheries' },
      { id: 'inf-2', labelAr: 'الوقاية من الشباك المهملة Ghost Nets', labelEn: 'Zero Ghost-Net Recovery', tagAr: 'بيئة', tagEn: 'Ecology', learnAnythingTopic: 'ecology' },
      { id: 'inf-3', labelAr: 'التطهير بالماء الجاري والتثليج 0–2°م', labelEn: 'Clean Purging & 0–2°C Icing', tagAr: 'جودة', tagEn: 'Hygiene', learnAnythingTopic: 'food-safety' },
      { id: 'inf-4', labelAr: 'تنظيم جمعيات الصيادين والاستزراع التكميلي', labelEn: 'Co-op Restocking & Market Prep', tagAr: 'إدارة', tagEn: 'Management', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'inf-m1',
        titleAr: 'إدارة مخزون السدود والشباك الانتقائية ومواسم التكاثر',
        titleEn: 'Reservoir Stock Stewardship, Selective ≥60mm Gear & Spawning Bans',
        durationMin: 15,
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
        durationMin: 14,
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
      {
        id: 'inf-m3',
        titleAr: 'إزالة الطعم الطيني (Geosmin Purging) وحفظ الحيوية للأنواع عالية القيمة',
        titleEn: 'Live Tank Purging (Geosmin Removal) for Carp, Barbel & Pikeperch',
        durationMin: 14,
        objectiveAr: 'رفع جودة الطعم وإزالة أي نكهة طحلبية لسمك السدود خلال 24–48 ساعة.',
        objectiveEn: 'Purge off-flavor compounds cleanly in aerated flow-through holding tanks before marketing.',
        keyPointsAr: [
          'في السدود التي تنشط فيها الطحالب صيفاً، يكتسب الكارب والشبوط نكهة طينية (Geosmin/MIB) تخفض سعره في السوق.',
          'وضع المصيد الحى في أحواض إسمنتية أو أقفاص ماء نظيف متجدد ومهوّى لمدة 24–48 ساعة دون تغذية يصفّي الأمعاء ويزيل الطعم الطيني تماماً!',
          'فرز الأسماك الثمينة (الساندر والأنقليس) وتسويقها حية أو مبردة عند 0–2°م يضاعف هامش الربح.'
        ],
        keyPointsEn: [
          'Summer algae blooms in warm dams impart muddy geosmin/MIB flavors into benthic fish.',
          'Holding live catch 24–48h in clean aerated flow-through water without feed flushes gut contents and clears off-flavors.',
          'Grade premium species (Pikeperch, Eel) live or 0–2°C chilled to capture upper urban market tiers.'
        ],
        exerciseAr: 'جهز حوض تطهير (Purging Tank) صغيراً بماء نقي ومهوى بالقرب من نقطة التفريغ في السد.',
        exerciseEn: 'Design a clean aerated 48-hour live purging trough at your landing site.'
      },
      {
        id: 'inf-m4',
        titleAr: 'القيمة المضافة والتثمين: التقطيع فيليه والتدخين وتوثيق الحصص',
        titleEn: 'Value-Added Freshwater Processing (Filleting/Smoking) & Stock Records',
        durationMin: 12,
        objectiveAr: 'زيادة مبيعات السد عبر التنظيف الصحي والتجفيف والتدخين ومراقبة الجهد الصيدي CPUE.',
        objectiveEn: 'Add fillet/smoked value while monitoring Catch Per Unit Effort (CPUE) seasonally.',
        keyPointsAr: [
          'السمك المنظف والمفرغ من الحراشف والأشواك (فيليه كارب/ساندر) يجد إقبالاً واسعاً في المطاعم بضعف سعر السمك الكامل.',
          'تتبع الجهد الصيدي (CPUE = كجم مصطاد ÷ طول الشباك × ساعات النصب) ينبه الجمعية مبكراً إذا بدأ مخزون السد بالتراجع.'
        ],
        keyPointsEn: [
          'Descaled, gutted, and filleted carp/pikeperch cuts unlock urban restaurant contracts at double whole-fish prices.',
          'Tracking Catch Per Unit Effort (CPUE) lets co-ops tighten mesh rules before reservoir stocks decline.'
        ],
        exerciseAr: 'احسب مؤشر CPUE للرحلات الثلاث الأخيرة وقارنه بمتوسط الموسم الماضي.',
        exerciseEn: 'Compute CPUE across your last 3 reservoir deployments to monitor stock health.'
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
      {
        questionAr: 'كيف يُزال الطعم الطيني أو الطحلبي (Geosmin) من أسماك السدود صيفاً قبل البيع؟',
        questionEn: 'How are muddy geosmin off-flavors cleared from reservoir fish before retail sale?',
        optionsAr: ['حفظها حية في ماء نقي متجدد ومهوى 24–48 ساعة بدون تغذية (تطهير حي)', 'رشها بالعطر', 'تركها تحت الشمس'],
        optionsEn: ['Hold live catch 24–48h in clean aerated flow-through water without feeding', 'Spray perfume', 'Sun-bake'],
        correctIndex: 0,
        explanationAr: 'الماء النقي المتجدد يطرد مركبات الجيوسمين من الخياشيم والدم خلال يومين ويعيد للطعم نقاءه.',
        explanationEn: 'Clean water depuration flushes geosmin naturally across gills within 48 hours.',
      },
      {
        questionAr: 'ما الفائدة المباشرة من الالتزام بفتحة عين شبكة ≥60 ملم وتجنب الشباك المهملة في السد؟',
        questionEn: 'What does enforcing ≥60 mm mesh selectivity and recovering lost nets achieve?',
        optionsAr: ['السماح للصغار بالوصول لسن التكاثر ورفع متوسط وزن وحجم المصيد المستدام', 'منع وصول الماء للسد', 'رفع ملوحة السد'],
        optionsEn: ['Lets juveniles reach spawning maturity and boosts sustainable harvest weight', 'Blocks dam inflow', 'Raises salinity'],
        correctIndex: 0,
        explanationAr: 'ترك الأمهات والشباك الآمنة يحافظ على تجدد الكتلة الحيوية ويمنع القتل الصامت بالشباك المفقودة.',
        explanationEn: 'Selective mesh secures breeding cohorts while net retrieval stops ghost-fishing depletion.',
      },
    ],
  },
  {
    iconId: 'aquaponics',
    category: 'aquatic',
    emoji: '🐟',
    levelAr: 'مبتدئ ← خبير أكوابونيك',
    levelEn: 'Beginner → Aquaponics Pro',
    durationMinutes: 70,
    learnAnythingSlug: 'aquaponics',
    learnAnythingTitleEn: 'Integrated Aquaponics & Biofilter Engineering',
    titleAr: 'دورة الأكوابونيك المتكاملة (تربية المائيات مع الزراعة بدون تربة — FAO 589)',
    titleEn: 'Aquaponics Mastery: Nitrification, Feeding Rate Ratios & Coupled Crop Design',
    summaryAr: 'صمّم مزرعة أكوابونيك متوازنة توفّر 90% من الماء: دورة النيتروجين وتدوير الفلتر الحيوي، حساب مساحة الخضر من علف الأسماك (45–70 جم/م²)، وحل لغز pH 6.8–7.0 والحديد المخلبي والطوارئ.',
    summaryEn: 'Design balanced closed-loop farms saving 90% water: biofilter cycling, sizing DWC/media/fruiting beds by FAO feeding-rate ratio (45–70 g/m²), managing pH 6.8–7.0 + chelated iron & failover.',
    prerequisitesAr: ['أساسيات تربية أسماك البلطي', 'الزراعة المائية NFT وDWC'],
    prerequisitesEn: ['Freshwater tilapia basics', 'Hydroponic plant nutrition'],
    conceptNodes: [
      { id: 'aqp-1', labelAr: 'الترشيح الميكانيكي والحيوي (النترجة)', labelEn: 'Swirl Solids + Biofilter Nitrification', tagAr: 'بكتيريا', tagEn: 'Biofilter', learnAnythingTopic: 'microbiology' },
      { id: 'aqp-2', labelAr: 'نسبة العلف للمساحة (45–70 جم/م²)', labelEn: 'FAO Feeding Rate Ratio (45–70 g/m²)', tagAr: 'تصميم', tagEn: 'Sizing', learnAnythingTopic: 'agriculture' },
      { id: 'aqp-3', labelAr: 'توازن pH 6.8–7.0 والحديد والكالسيوم', labelEn: 'pH 6.8–7.0 Compromise & Fe/Ca/K', tagAr: 'كيمياء الماء', tagEn: 'Chemistry', learnAnythingTopic: 'aquaponics' },
      { id: 'aqp-4', labelAr: 'هندسة التدفق، الطوارئ والربحية', labelEn: 'Hydraulics, Backup Power & ROI', tagAr: 'تشغيل', tagEn: 'Engineering', learnAnythingTopic: 'engineering' },
    ],
    modules: [
      {
        id: 'aqp-m1',
        titleAr: 'الثالوث الحيوي في الأكوابونيك وتدوير الفلتر الحيوي (Cycling)',
        titleEn: 'The Aquaponic Triad & 21–35 Day Biofilter Nitrification Cycling',
        durationMin: 18,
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
        durationMin: 18,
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
      {
        id: 'aqp-m3',
        titleAr: 'هندسة التدفق، أنبوب السيفون الجرسي (Bell Siphon)، وحماية انقطاع الكهرباء',
        titleEn: 'Flow Rates, Bell Siphon Hydraulics & Zero-Loss Blackout Protection',
        durationMin: 17,
        objectiveAr: 'منع جفاف حوض الأسماك عند تسرب أو انسداد، وتوفير 24 ساعة هواء احتياطي.',
        objectiveEn: 'Design flood-proof standpipes and solar/battery air backup so fish survive any power cut.',
        keyPointsAr: [
          'ثبّت مضخة الغمر في حوض السامب (Sump Tank) وليس داخل حوض الأسماك مباشرة، حتى لا يفرغ حوض الأسماك كله لو انقطع أنبوب أو تسربت أحواض الزراعة!',
          'معدل التدوير القياسي: تدوير حجم حوض الأسماك 1–2 مرة في الساعة عبر الفلاتر وأحواض الطوافات.',
          'اربط منفاخ الهواء بعاكس وبطارية شمسية أوتوماتيكية (12V UPS)؛ توقف الهواء 45 دقيقة فقط في كثافة 30 كجم/م³ يكفي لنفوق القطيع.'
        ],
        keyPointsEn: [
          'Place the main water pump inside the lowest Sump Tank — never at the bottom of the fish tank — so plumbing leaks never drain the fish dry.',
          'Target 1x–2x hourly fish-tank volume turnover through swirl filter, biofilter, and plant beds.',
          'Back up air blowers with a 12V solar/battery UPS transfer switch; dense tanks lose lethal DO within 45 minutes of power outage.'
        ],
        exerciseAr: 'افحص ارتفاع ماسورة الفائض (Standpipe) للتأكد من بقاء 75% على الأقل من ماء حوض السمك محمياً وقت الطوارئ.',
        exerciseEn: 'Verify standpipe safety height so fish tanks stay ≥75% filled even if pump stops.'
      },
      {
        id: 'aqp-m4',
        titleAr: 'التعدين الحيوي للرواسب والوقاية العضوية واقتصاديات المزرعة المدمجة',
        titleEn: 'Solids Mineralization, Bio-Pest Control & Coupled Farm Economics',
        durationMin: 17,
        objectiveAr: 'تسميد الأنظمة بعناصر التمعدن العضوي وتحقيق عائد مزدوج (سمك + خضر فاخرة).',
        objectiveEn: 'Recover trapped phosphorus/potassium from fish sludge safely and balance dual-crop margins.',
        keyPointsAr: [
          'أضف أحجار تهوية لخزان تعدين الرواسب (Mineralization Tank) لمدة 14 يوماً لإطلاق الفوسفور والعناصر النادرة من الفضلات الصلبة وإرجاع السائل الصافي للنظام.',
          'استخدم المكافحة الحيوية فقط: النيم الطبيعي على الأوراق (دون تنقيط بالماء)، بكتيريا Bt، وصابون البوتاسيوم JWA بعيداً عن الماء.',
          'الورقيات السريعة (خس/ريحان/نعناع 28–35 يوماً) تغطي الكاش فلو الشهري بينما ينمو البلطي على مدى 6–7 أشهر.'
        ],
        keyPointsEn: [
          'Aerate captured solids in a separate mineralization vat for 14 days to liberate locked P, K, and micronutrients before returning clear supernatant.',
          'Apply strictly fish-safe biocontrols (Bt, neem/soft soap cautiously off-water, zero copper or synthetic pesticides).',
          'Cycle 30-day leafy crops (lettuce, basil, mint) continuously to pay monthly power/feed bills while fish mature.'
        ],
        exerciseAr: 'احسب دورة الخس الشهرية × سعر السوق وأضفها لعائد حصاد البلطي لمعرفة استرداد رأس المال.',
        exerciseEn: 'Model 10 annual lettuce crops + 1.8 fish harvests/year to map coupled payback timelines.'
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
      {
        questionAr: 'أين يجب وضع مضخة رفع الماء في نظام الأكوابونيك المغلق لحماية الأسماك من الجفاف عند أي تسرب؟',
        questionEn: 'Where must the main circulation pump sit inside an aquaponics loop to prevent draining the fish tank during leaks?',
        optionsAr: ['داخل خزان التجميع السفلي (Sump Tank) وليس في قاع حوض الأسماك', 'في قاع حوض الأسماك مباشرة', 'فوق سطح الدفيئة بدون أنابيب'],
        optionsEn: ['Inside the lowest Sump Tank — never on the fish tank bottom', 'On fish tank bottom', 'On roof'],
        correctIndex: 0,
        explanationAr: 'الاعتماد على فائض الجاذبية من حوض الأسماك إلى السامب يعني أن أي عطل أو تسرب لن يفرغ حوض الأسماك أبداً.',
        explanationEn: 'Gravity overflow into the sump ensures fish remain fully submerged even if a pipe bursts downstream.',
      },
    ],
  },
  {
    iconId: 'mullet',
    category: 'aquatic',
    emoji: '🐟',
    levelAr: 'مبتدئ ← مستثمر مائيات عذبة',
    levelEn: 'Beginner → Polyculture Specialist',
    durationMinutes: 60,
    learnAnythingSlug: 'mullet-aquaculture',
    learnAnythingTitleEn: 'Freshwater Mullet Acclimation, Polyculture & Bottarga',
    titleAr: 'دورة تربية سمك بوري المياه العذبة وتأقلم الزريعة في البرك المختلطة',
    titleEn: 'Freshwater Mullet Farming: Salinity Step-Down, Polyculture & Bottarga Value',
    summaryAr: 'منهج علمي متكامل لتربية البوري الرمادي والطوبار: تأقلم الزريعة، تحضير البرك الترابية والأسمدة الخضراء، التغذية المركبة (26–34% بروتين)، وشبك القفز وتصنيع البوتارغ.',
    summaryEn: 'Complete project masterclass on Mugil cephalus & Liza ramada: gradual salinity acclimation, pond fertilization, polyculture FCR (1.2–1.5), jump barriers & Bottarga roe processing.',
    prerequisitesAr: ['قياس ملوحة الحوض ومياه المصدر بالرفراكتوميتر', 'تجهيز شبك محيطي بارتفاع 40 سم لمنع قفز البوري'],
    prerequisitesEn: ['Salinity refractometer during acclimation', '40 cm jump-net perimeter around tanks/ponds'],
    conceptNodes: [
      { id: 'mlt-1', labelAr: 'تخفيض الملوحة التدريجي (≤5 ppt/يوم)', labelEn: 'Step-Down Acclimation (≤5 ppt/d)', tagAr: 'تأقلم', tagEn: 'Osmotic', learnAnythingTopic: 'biology' },
      { id: 'mlt-2', labelAr: 'إخصاب البرك والغذاء الطبيعي القاعي', labelEn: 'Green-Water Pond & Detritus', tagAr: 'تغذية', tagEn: 'Nutrition', learnAnythingTopic: 'ecology' },
      { id: 'mlt-3', labelAr: 'الدمج مع البلطي والكارب (15–25%)', labelEn: 'Polyculture With Tilapia & Carp', tagAr: 'كفاءة', tagEn: 'Polyculture', learnAnythingTopic: 'aquaculture' },
      { id: 'mlt-4', labelAr: 'الحصاد وصناعة بطارخ البوتارغ الفاخرة', labelEn: 'Harvest & Bottarga Roe Value-Add', tagAr: 'اقتصاد', tagEn: 'Bottarga', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'mlt-m1',
        titleAr: 'الانتقال الأسموزي السليم من المصب إلى الماء العذب وتأقلم الزريعة (>90% بقاء)',
        titleEn: 'Safe Salinity Step-Down Protocol & Nursery Pond Stocking (>90% Survival)',
        durationMin: 15,
        objectiveAr: 'نقل زريعة البوري (2–5 سم) من ماء المصبات المالح للماء العذب دون صدمة خلوية.',
        objectiveEn: 'Acclimate wild or hatchery mullet fry cleanly from brackish water to <1 ppt freshwater.',
        keyPointsAr: [
          'افحص ملوحة أكياس النقل بالرفراكتوميتر وأعدّل ملوحة حوض الاستقبال لتطابقها بالضبط في أول ساعة.',
          'خفّض الملوحة ببطء شديد (3–5 ppt كل 24 ساعة) على مدى 4–6 أيام مع تهوية مستمرة (>6 ملغ/ل) حتى تتأقلم خلايا الخياشيم.',
          'ركّب شبكاً محيطياً بارتفاع 40–50 سم فوق منسوب الماء خاصة قرب مداخل الضخ لأن البوري يقفز عالياً ضد التيار.'
        ],
        keyPointsEn: [
          'Match receiving tank salinity to transport bag salinity initially using a refractometer.',
          'Step down salinity gradually at 3–5 ppt per 24h over 4–6 days under continuous aeration (>6 mg/L DO).',
          'Fit 40–50 cm vertical jump-netting around walls and inflow chutes to prevent fry jumping onto banks.'
        ],
        exerciseAr: 'احسب في حاسبة البوري مساحة البركة وشبك الحماية المطلوب لاستقبال 2,000 إصبعية بوري.',
        exerciseEn: 'Size a 2,000-fry Mugil nursery pond and jump perimeter barrier inside the Mullet calculator.'
      },
      {
        id: 'mlt-m2',
        titleAr: 'تجهيز البرك الترابية وتغذية البوري (28–34% بروتين + الفيتوبلانكتون)',
        titleEn: 'Pond Fertilization, Benthic Biofilm & Mullet Dietary Protein (28–34% CP)',
        durationMin: 15,
        objectiveAr: 'خفض كلفة العلف بنسبة 25–35% عبر استغلال طبيعة البوري الرعوية في قاع البركة.',
        objectiveEn: 'Cut artificial feed reliance 25–35% by cultivating natural benthic diatoms and detritus.',
        keyPointsAr: [
          'قبل الغمر بـ 10 أيام، جفف قاع البركة، ورش 100–150 كجم جير زراعي/هكتار لتعقيم الطفيليات وتثبيت القلوية، ثم اسمد بكمبوست معقم لإنتاج لون أخضر (شفافية قرص سيكي 30–35 سم).',
          'البوري ينتقل من 36% بروتين في الحضانة إلى 26–30% بروتين في التسمين، ويهضم نخالة الأرز والقمح والأزولا المفرومة ببراعة.',
          'راقب الأكسجين فجراً (>4.5 ملغ/ل) لأن تحلل رواسب القاع ليلاً قد يستنزف الأكسجين فجأة.'
        ],
        keyPointsEn: [
          'Sun-dry and lime earthen ponds (100–150 kg CaCO₃/ha) then fertilize for a healthy green plankton bloom (30–35 cm Secchi visibility).',
          'Step protein down from 36% in fry starter to 26–30% during pond grow-out; mullets digest rice bran and Azolla efficiently.',
          'Monitor dawn DO (>4.5 mg/L) strictly in fertile green-water ponds.'
        ],
        exerciseAr: 'شغّل وضع الاستزراع المختلط في الحاسبة وقارن استهلاك العلف اليومي مع التسمين المكثف.',
        exerciseEn: 'Toggle Polyculture vs Intensive mode in the calculator to evaluate daily feed savings.'
      },
      {
        id: 'mlt-m3',
        titleAr: 'دمج البوري مع البلطي والكارب (Polyculture) والوقاية من الأمراض',
        titleEn: 'Polyculture Synergy (15–25% Mullet Share) & Gill Biosecurity',
        durationMin: 15,
        objectiveAr: 'تنظيف قاع الأحواض من بقايا علف البلطي ومنع طفيليات الخياشيم البكتيرية.',
        objectiveEn: 'Use mullet as biological pond cleaners alongside tilapia/carp while guarding gill health.',
        keyPointsAr: [
          'نسبة 15–25% بوري مع 75–85% بلطي أو كارب شائع تجعل البوري يستهلك فضلات الأعلاف والطحالب الساقطة بالقاع فيحسن جودة الماء للجميع.',
          'تجنب الإمساك بالبوري بشباك خشنة؛ قشوره تسقط بسهولة فتفتح المجال لبكتيريا Aeromonas والفطريات (Saprolegnia) شتاءً.',
          'حافظ على حرارة الماء بين 18 و28°م وخزّن العلف جافاً بعيداً عن السموم الفطرية.'
        ],
        keyPointsEn: [
          'Stocking 15–25% mullet with 75–85% tilapia/carp clears bottom organic waste and boosts total pond tonnage.',
          'Handle fish gently with soft knotless nets; scale loss rapidly invites Aeromonas or winter Saprolegnia fungus.',
          'Keep temperature 18–28°C and feed mold-free extruded/pelleted rations.'
        ],
        exerciseAr: 'صمم تركيبة حوض مدمج بمساحة 1,000 م²: كم سمكة بلطي وكم سمكة بوري؟',
        exerciseEn: 'Design a 1,000 m² polyculture pond splitting tilapia/carp and 20% mullet stocks.'
      },
      {
        id: 'mlt-m4',
        titleAr: 'الحصاد الانتقائي بعد 12 شهراً وتثمين بطارخ البوتارغ (Boutargue)',
        titleEn: 'Harvest Handling & High-Margin Bottarga (Cured Mullet Roe) Processing',
        durationMin: 15,
        objectiveAr: 'رفع العائد الاقتصادي للسمكة 3 أضعاف عبر التسويق الطازج والبطارخ المملحة.',
        objectiveEn: 'Triple gross profit per fish through iced fresh sales and traditional salt-cured Bottarga.',
        keyPointsAr: [
          'تستغرق الدورة 10–14 شهراً للوصول إلى وزن 400–650 جم (مع وصول الإناث السليمة لأعلى وزن قبل التبويض الخريفي).',
          'في السدود الساحلية والبحيرات، استخراج بطارخ الإناث السليمة وتمليحها بملح بحري خشن 4–6 ساعات ثم تجفيفها بين لوحين وتشميعها بشمع النحل يدر عائداً فاخراً (Boutargue).',
          'صوّم الأسماك 24 ساعة بماء نظيف جارٍ قبل البيع لإفراغ الأمعاء وإزالة أي أثر لرائحة الطمي.'
        ],
        keyPointsEn: [
          'Grow-out reaches 400–650 g market weight in 10–14 months, with females carrying prized autumn roe.',
          'Carefully excise intact egg sacs, cure lightly in coarse sea salt 4–6h, press-dry under shade, and seal in beeswax as premium Bottarga.',
          'Fast fish 24h in clean running water before harvest to ensure sweet, mud-free flesh.'
        ],
        exerciseAr: 'احسب عائد بيع 1,000 سمكة بوري طازجة مقارنة باستخلاص 15% بطارخ مجففة.',
        exerciseEn: 'Compare whole fresh fish revenue vs added Bottarga cured roe value in your business plan.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما السر الهندسي المهم عند حواف برك أو أحواض تربية سمك البوري؟',
        questionEn: 'What physical safeguard is essential along pond or tank walls when farming Mullet?',
        optionsAr: ['تركيب شبك حماية بارتفاع 40–50 سم فوق السطح لمنع قفز البوري للخارج', 'إطفاء الأكسجين نهاراً', 'زيادة الملح إلى 80 ppt'],
        optionsEn: ['Install a 40–50 cm perimeter jump barrier because mullet leap over banks when startled', 'Turn off aeration', 'Raise salt to 80 ppt'],
        correctIndex: 0,
        explanationAr: 'سمك البوري يمتاز بسلوك القفز القوي عند التدفقات المائية والفزع، لذا تحمي الشباك المحيطية المحصول الكامل.',
        explanationEn: 'Mullets strongly leap at inflow currents and disturbances; perimeter netting prevents costly stock losses.',
      },
      {
        questionAr: 'بأي معدل يُسمح بخفض الملوحة يومياً عند تأقلم زريعة البوري من المصبات المالحة إلى أحواض المياه العذبة؟',
        questionEn: 'At what daily rate should salinity be stepped down when acclimating marine/estuarine mullet fry to freshwater?',
        optionsAr: ['تدريجياً ببطء 3–5 ppt كل 24 ساعة على مدى 4–6 أيام', 'نقلها فوراً في دقيقة واحدة', 'رفع الملوحة 50 ppt'],
        optionsEn: ['Gradually at 3–5 ppt per 24h over 4–6 days with full aeration', 'Drop directly in 1 minute', 'Raise to 50 ppt'],
        correctIndex: 0,
        explanationAr: 'التدرج الأسموزي يمكّن خلايا الكلوريد في الخياشيم من التحول لحبس الأملاح بدلاً من طردها، فترتفع نسبة النجاة فوق 90%.',
        explanationEn: 'Slow osmoregulatory transition lets gill chloride cells switch polarity safely, keeping fry survival >90%.',
      },
      {
        questionAr: 'ما الدور البيئي والاقتصادي لدمج 15–25% بوري مع أسماك البلطي أو الكارب في الأحواض الترابية؟',
        questionEn: 'What benefit comes from stocking 15–25% mullet alongside tilapia or carp in green-water ponds?',
        optionsAr: ['يلتقط بقايا العلف والطحالب من القاع فينظف الحوض ويخفض معامل التحويل FCR الإجمالي', 'يفترس البلطي الكبير', 'يرفع ملوحة الماء'],
        optionsEn: ['Benthic grazing cleans bottom detritus/algae, boosting water quality and lowering whole-pond FCR', 'Eats adult tilapia', 'Salinizes water'],
        correctIndex: 0,
        explanationAr: 'البوري يقتات في القاع بينما يقتات البلطي في الطبقة الوسطى والسطحية، فتتكامل السلسلة الغذائية بأقل هدر.',
        explanationEn: 'Bottom detritus feeding turns wasted pond nutrients into marketable mullet biomass with zero competition.',
      },
    ],
  },
  {
    iconId: 'eel',
    category: 'aquatic',
    emoji: '🐍',
    levelAr: 'متخصص ← صيد البحيرات وتربية RAS',
    levelEn: 'Specialist → Lagoon & RAS Operator',
    durationMinutes: 70,
    learnAnythingSlug: 'european-eel-management',
    learnAnythingTitleEn: 'European Eel Lagoon Capture & RAS Grow-Out',
    titleAr: 'دورة صيد وتربية الأنقليس الأوروبي (الجزائر: الأوبيرة/الملاح | تونس: إشكل/بنزرت)',
    titleEn: 'European Eel Capture & RAS Farming (Algeria & Tunisia Lagoons — CITES/GFCM)',
    summaryAr: 'الدليل المتكامل لمهنيي البحيرات الجزائرية والتونسية ومستثمري RAS: الصيد الانتقائي بشباك الكابيتشاد، تغذية وفطام الزريعة (52% ← 46%)، الفرز، النقل الحي (6–10°م)، والامتثال CITES/GFCM.',
    summaryEn: 'Complete technical manual for Algeria & Tunisia lagoons and RAS farms: selective capetchade fyke capture, paste weaning (52% → 46% CP), 4-week grading, 6–10°C live transport & CITES compliance.',
    prerequisitesAr: ['الالتزام بتراخيص الصيد والحجم القانوني (>30–35 سم) وفترات الراحة البيولوجية', 'مصافي فائض محكمة ضد تسلق الأنقليس ليلاً'],
    prerequisitesEn: ['Compliance with national quotas, minimum size (>30–35 cm) & seasonal closures', 'Escape-proof fine overflow mesh screens for RAS tanks'],
    conceptNodes: [
      { id: 'eel-1', labelAr: 'صيد البحيرات بالكابيتشاد (الأوبيرة/إشكل)', labelEn: 'Lagoon Capetchade Fyke Capture', tagAr: 'مغاربي', tagEn: 'Lagoons', learnAnythingTopic: 'fisheries' },
      { id: 'eel-2', labelAr: 'فطام الزريعة وتسمين RAS (52% ← 46%)', labelEn: 'Glass Eel Weaning & RAS (52%→46%)', tagAr: 'تسمين', tagEn: 'RAS', learnAnythingTopic: 'aquaculture' },
      { id: 'eel-3', labelAr: 'الفرز كل 4 أسابيع والأمان الصحي', labelEn: '4-Wk Grading & Gill Biosecurity', tagAr: 'وقاية', tagEn: 'Biosecurity', learnAnythingTopic: 'pathology' },
      { id: 'eel-4', labelAr: 'النقل الحي بالأكسجين 6–10°م وCITES', labelEn: '6–10°C O₂ Live Chain & CITES', tagAr: 'تصدير', tagEn: 'Compliance', learnAnythingTopic: 'coldchain' },
    ],
    modules: [
      {
        id: 'eel-m1',
        titleAr: 'صيد البحيرات بالجزائر وتونس (الأوبيرة، الملاح، إشكل، بنزرت) وضوابط CITES/GFCM',
        titleEn: 'Maghreb Lagoon Fyke Capture, Live Cold-Chain & GFCM/CITES Quotas',
        durationMin: 18,
        objectiveAr: 'تعظيم قيمة التصدير الحي مع حماية المخزون المهاجر وفق المعاهدات الدولية.',
        objectiveEn: 'Protect migrating silver eel stocks while preserving export quality through clean purging and cold transport.',
        keyPointsAr: [
          'تستخدم شباك الكابيتشاد (Capetchade/Fyke) خلال الليالي المظلمة وبعد أمطار الخريف/الشتاء مع إطلاق الصغار الأقل من الحجم القانوني (>35 سم) حية.',
          'قبل الشحن للتصدير، يُحفظ الأنقليس في ماء نقي متجدد 24–48 ساعة لتفريغ الأمعاء ثم يُبرد إلى 6–10°م مع أكسجين نقي.',
          'حماية الأنقليس الأوروبي (Anguilla anguilla) تتطلب تتبعاً كاملاً للفواتير وحصص CNRDPA وINSTM وهيئة GFCM/CITES.'
        ],
        keyPointsEn: [
          'Deploy capetchade/fyke gear on dark autumn-winter runoff nights and immediately release undersized catch alive.',
          'Purge live eels 24–48h in clean flowing water prior to chilled 6–10°C oxygenated transport.',
          'Document every catch batch strictly under GFCM & CITES quota traceability rules.'
        ],
        exerciseAr: 'بدّل الخيار إلى "خطة صيد البحيرات والتبريد الحي CITES" في حاسبة الأنقليس لحساب سعة حوض التبريد الحي باللترات.',
        exerciseEn: 'Select Lagoon Fyke Capture in the Eel calculator to inspect live chilled tank capacity and minimum size rules.'
      },
      {
        id: 'eel-m2',
        titleAr: 'إدارة أحواض التسمين RAS: الفرز كل 4 أسابيع ومنع الهروب',
        titleEn: 'RAS Intensive Tank Management: 4-Week Size Grading & Anti-Escape Screens',
        durationMin: 18,
        objectiveAr: 'تفادي الافتراس الداخلي والحفاظ على جودة ماء RAS (>6 ملغ/ل أكسجين و<0.02 أمونيا).',
        objectiveEn: 'Prevent cannibalism losses via regular grading and keep biofiltration stable at 23–25°C.',
        keyPointsAr: [
          'الأنقليس يملك قدرة مدهشة على التسلق عبر الجدران المبللة وأنابيب الفائض ليلاً؛ استخدم شبكاً فولاذياً دقيقاً وحافة علوية 30 سم.',
          'الفرز الحجمي كل 4 أسابيع ضروري لفصل سريعي النمو عن الصغار ومنع تآكل الذيل.',
          'حافظ على حرارة الماء 22–25°م وثبات الأكسجين المذاب فوق 6.5 ملغ/ل والأمونيا السامة NH₃ دون 0.02 ملغ/ل.'
        ],
        keyPointsEn: [
          'Fit fine stainless screens over every overflow pipe and build 30 cm dry overhang rims.',
          'Size-grade batches strictly every 4 weeks so larger shooters never dominate smaller eels.',
          'Hold RAS temperature cleanly at 22–25°C with DO >6.5 mg/L and NH₃ <0.02 mg/L.'
        ],
        exerciseAr: 'شغّل حاسبة الأنقليس بـ 500 سمكة (0.25 كجم) وحرارة 24°م لقياس حجم حوض RAS.',
        exerciseEn: 'Run 500 eels (0.25 kg) at 24°C to check RAS volume and 4-week grading schedules.'
      },
      {
        id: 'eel-m3',
        titleAr: 'بروتوكول فطام الزريعة (Elvers) من العجينة البروتينية (52%) إلى الحبيبات الغارقة (46%)',
        titleEn: 'Glass-Eel & Elver Weaning: 52% Cod-Roe Paste to 46% Sinking RAS Pellets',
        durationMin: 17,
        objectiveAr: 'تجنب نفوق الزريعة جوعاً في الأسبوعين الأولين وتعظيم التحول إلى العلف الجاف.',
        objectiveEn: 'Achieve >85% successful weaning off natural roe/pastes onto high-energy dry pellets.',
        keyPointsAr: [
          'تبدأ الزريعة الشفافة على عجينة مبللة (50–52% بروتين من دقيق سمك/بيض قدّ منخفض الحرارة) تُوضع في صوانٍ غاطسة أو معلقات شبكية في الظلام الخافت.',
          'يُدرّج خلط الحبيبات الناعمة (0.5–1.0 مم) في العجينة بين الأسبوع 3 و6 حتى تقبل 100% الحبيبات الغارقة الجافة.',
          'غسل صواني العلف بعد 30 دقيقة وإزالة البقايا إلزامي لمنع تحلل الدهن وتسمم الخياشيم بالنيتريت.'
        ],
        keyPointsEn: [
          'Start glass eels on fresh moist paste (50–52% CP fishmeal/fish-roe blend) served on submerged feeding trays under dim light.',
          'Blend fine 0.5–1.0 mm dry starter pellets into the paste across weeks 3–6 until fully weaned onto dry sinking feed.',
          'Siphon uneaten paste after 30 minutes to prevent lipid spoilage and RAS nitrite spikes.'
        ],
        exerciseAr: 'افتح خيار تغذية الزريعة في حاسبة الأنقليس وشاهد توزيع الوجبات الخمس اليومية.',
        exerciseEn: 'Test glass-eel paste mode in the Eel calculator to structure 5 daily feeding checks.'
      },
      {
        id: 'eel-m4',
        titleAr: 'الأمن الحيوي (الوقاية من طفيل المثانة Anguillicoloides) واقتصاديات التصدير الحي',
        titleEn: 'Parasite Control (Anguillicoloides), Live Export Packaging & Economics',
        durationMin: 17,
        objectiveAr: 'تصدير أنقليس خالٍ من الطفيليات والعلامات الجلدية بأسعار أوروبا وشرق آسيا.',
        objectiveEn: 'Eliminate swim-bladder parasites and skin lesions to unlock premium live-export pricing.',
        keyPointsAr: [
          'حجر أي شحنة جديدة 21 يوماً مع فحص الخياشيم تحت المجهر لطفيليات الديدان الخيشومية (Pseudodactylogyrus) قبل إدخالها للفلتر الرئيسي.',
          'التصدير الجوي/البري يتم في صناديق فوم معزولة بماء مبرّد 6–8°م مع كمادات ثلج معزولة وضغط أكسجين نقي أو شاحنات صهاريج حية.',
          'عائد الأنقليس الفضي والأنقليس المسمّن (200–400 جم أو >700 جم) يعد الأعلى سعراً للكيلو بين أسماك البحر المتوسط.'
        ],
        keyPointsEn: [
          'Quarantine incoming batches 21 days and microscopy-check gill lamellae for Pseudodactylogyrus flukes prior to RAS entry.',
          'Ship export batches in insulated 6–8°C oxygenated boxes or aerated live-haul tanks after 48h gut purging.',
          'Market yellow eels (200–400g) or silver export grades (>700g) with verified CITES origin documents for top ROI.'
        ],
        exerciseAr: 'أعدّ خطة الحجر الصحي ووثائق تتبع الصيد القانوني (CITES) قبل تسويق أول دفعة.',
        exerciseEn: 'Assemble a 21-day quarantine and CITES batch-traceability log before shipping live eels.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما درجة حرارة الماء المثالية لنقل الأنقليس الحي المبرّد للتصدير بأقل إجهاد؟',
        questionEn: 'What chilled water temperature range ensures lowest stress during live oxygenated European Eel transport?',
        optionsAr: ['6 إلى 10 درجات مئوية مع أكسجين نقي', '35 درجة مئوية بدون هواء', 'تحت -5°م (تجميد صلب)'],
        optionsEn: ['6–10°C with pure oxygenation', '35°C stagnant water', '-5°C solid freeze'],
        correctIndex: 0,
        explanationAr: 'التبريد الحي عند 6–10°م يخفض استقلاب الأنقليس ويحافظ على حيويته التصديرية بنسبة بقاء تفوق 98%.',
        explanationEn: 'Chilling cleanly to 6–10°C lowers eel metabolism for high-survival live oxygenated export.',
      },
      {
        questionAr: 'كم مرة يجب فرز الأنقليس حسب الحجم داخل أحواض التسمين RAS ولماذا؟',
        questionEn: 'How frequently must eels be size-graded inside intensive RAS tanks, and why?',
        optionsAr: ['كل 4 أسابيع لمنع سيطرة الأفراد الكبيرة وافتراس أو تآكل ذيول الصغار', 'مرة واحدة كل سنتين', 'لا يُفرز أبداً'],
        optionsEn: ['Every 4 weeks to stop fast-growing shooters from outcompeting and biting smaller eels', 'Every 2 years', 'Never'],
        correctIndex: 0,
        explanationAr: 'التباين الشديد في نمو الأنقليس يؤدي لاختفاء الأحجام الصغيرة أو توقف نموها جراء الخوف والافتراس.',
        explanationEn: 'Extreme growth divergence leads to tail biting and stunted subordinate fish unless graded monthly.',
      },
      {
        questionAr: 'ما الشرط القانوني والبيئي الإلزامي لصيد وتسويق الأنقليس الأوروبي في الجزائر وتونس؟',
        questionEn: 'What legal & ecological requirement applies to European Eel harvest and export in Algeria and Tunisia?',
        optionsAr: ['احترام الحجم الأدنى القانوني (>35 سم)، فترات الراحة، وتتبع شهادات المنشأ CITES وGFCM', 'صيد كل الزريعة دون ترخيص', 'تجفيف البحيرة'],
        optionsEn: ['Enforcing minimum legal size (>35 cm), closed windows, and CITES/GFCM traceability permits', 'Unlicensed juvenile capture', 'Draining lagoons'],
        correctIndex: 0,
        explanationAr: 'الأنقليس الأوروبي مصنف في الملحق الثاني لاتفاقية CITES، ويحظر تصديره بدون توثيق الحصة الوطنية والمصدر.',
        explanationEn: 'Anguilla anguilla is CITES Appendix II protected; legal export strictly requires national quota origin papers.',
      },
    ],
  },
  {
    iconId: 'catfish_clarias',
    category: 'aquatic',
    emoji: '🐋',
    levelAr: 'مبتدئ ← تسمين مكثف 5 أشهر',
    levelEn: 'Beginner → Intensive Clarias Farmer',
    durationMinutes: 60,
    learnAnythingSlug: 'clarias-catfish',
    learnAnythingTitleEn: 'African Catfish Intensive Tank Farming',
    titleAr: 'دورة تربية سمك السلور الأفريقي في المياه العذبة (1.2 كجم في 5 أشهر)',
    titleEn: 'Intensive African Catfish (Clarias gariepinus): Fast Growth & Ammonia Control',
    summaryAr: 'استثمر في أسرع سمك مياه عذبة نمواً (5–6 أشهر للدورة، FCR 1.2): تصميم الأحواض عالية الكثافة (80 كجم/م³)، تغذية البادئ 42% إلى 30%، التبديل المائي ضد الأمونيا، والفرز ضد الافتراس والتسويق.',
    summaryEn: 'Master high-density Clarias gariepinus tank culture (1.2 kg in 5–6 months, FCR 1.2): ammonia flushing, 42%→30% protein staging, biweekly grading, disease checks & smoking value-add.',
    prerequisitesAr: ['حرارة ماء دافئة 25–30°م وتغيير 20–30% يومياً', 'فرز كل 2–3 أسابيع في أول شهرين'],
    prerequisitesEn: ['25–30°C warm water with 20–30% daily exchange', 'Biweekly size grading during first 60 days'],
    conceptNodes: [
      { id: 'cat-1', labelAr: 'كثافة 80 كجم/م³ وتنفس جوي', labelEn: '80 kg/m³ Air-Breathing Density', tagAr: 'كثافة', tagEn: 'Intensive', learnAnythingTopic: 'engineering' },
      { id: 'cat-2', labelAr: 'تغذية 42% ← 32% ومصادر BSF/الأزولا', labelEn: '42%→32% CP & Local BSF/Azolla', tagAr: 'تغذية', tagEn: 'Nutrition', learnAnythingTopic: 'nutrition' },
      { id: 'cat-3', labelAr: 'الفرز كل 14–21 يوماً وتبديل الماء', labelEn: '14–21d Grading & NH3 Flush', tagAr: 'إدارة', tagEn: 'Grading', learnAnythingTopic: 'management' },
      { id: 'cat-4', labelAr: 'الحصاد والتدخين وتثمين مياه الصرف', labelEn: 'Harvest, Smoking & Effluent Crop Reuse', tagAr: 'تسويق', tagEn: 'Economics', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'cat-m1',
        titleAr: 'كثافة الحوض، السيطرة على الأمونيا السامة والفرز الحجمي المبكر',
        titleEn: 'Tank Density (80 kg/m³), Ammonia Flushing & Preventing Early Cannibalism',
        durationMin: 15,
        objectiveAr: 'بلوغ وزن 1.0–1.5 كجم خلال 5 أشهر مع بقاء >90% وأقل تكلفة علف.',
        objectiveEn: 'Reach 1.0–1.5 kg in 5–6 months with >90% survival and ~1.20 FCR.',
        keyPointsAr: [
          'يتنفس السلور الهواء من السطح لكنه يختنق ويمرض سريعاً إذا تراكمت الأمونيا؛ بدّل 25% من الماء يومياً واسحب الرواسب بالسيفون.',
          'الإصبعيات تنمو بسرعات متفاوتة؛ افرزها بشباك التدريج كل أسبوعين بأول 60 يوماً لمنع التهام الكبيرة للصغيرة.',
          'استغل مياه الصرف الغنية بفضلات السلور مباشرة لسقي الأشجار المثمرة والخضر أو الأكوابونيك.'
        ],
        keyPointsEn: [
          'Clarias tolerates low O₂ via surface breathing, yet high ammonia still kills appetite — flush 25% water daily.',
          'Grade juveniles every 14 days during the first two months to eliminate shooter cannibalism.',
          'Reuse nutrient-rich catfish effluent as organic liquid fertilizer for orchards or hydroponics.'
        ],
        exerciseAr: 'أدخل 800 سمكة سلور بوزن 0.6 كجم في الحاسبة لتحديد حجم الحوض بالمتر المكعب ولتر تغيير الماء اليومي.',
        exerciseEn: 'Test 800 catfish at 0.6 kg to inspect m³ tank size and daily ammonia-flush exchange liters.'
      },
      {
        id: 'cat-m2',
        titleAr: 'التغذية المرحلية للسلور (42% ← 34% ← 28%) وخفض التكلفة بالـ BSF',
        titleEn: '3-Phase Protein Feeding (42% → 34% → 28%) & Black Soldier Fly Substitution',
        durationMin: 15,
        objectiveAr: 'تحقيق معامل تحويل غذائي 1.15–1.35 بأقل كلفة للبروتين المستورد.',
        objectiveEn: 'Achieve 1.15–1.35 FCR while cutting imported fishmeal costs with farm-grown BSF meal.',
        keyPointsAr: [
          'الإصبعيات (5–50 جم) تحتاج 40–42% بروتين بحبيبات عائمة 1.5–2 مم؛ مرحلة التسمين (50–500 جم) 34% بروتين؛ التسمين النهائي 28–30% بروتين.',
          'يمتلك السلور إنزيمات هاضمة قوية تسمح بإدماج مسحوق يرقات الذباب الأسود BSF بنسبة 20–30% أو الأزولا المفرومة بنسبة 10–15% بأمان.',
          'أطعم في العاشرة صباحاً وقبل الغروب 3–4% من الكتلة الحية حتى تتوقف حركة الرضاعة.'
        ],
        keyPointsEn: [
          'Step down floating extruded pellets cleanly: 42% CP starter (1.5–2mm) → 34% grower → 28–30% finisher.',
          'Clarias digests farm-grown Black Soldier Fly (BSF) meal at 20–30% dietary inclusion cleanly.',
          'Split rations morning and dusk; feed strictly to active satiation over 15 minutes.'
        ],
        exerciseAr: 'قارن تكلفة العلف في الحاسبة بين بادئ 42% وناهي 28% في مرحلة الوزن فوق 600 جم.',
        exerciseEn: 'Compare 42% starter vs 28% finisher daily costs for >600 g grow-out stock.'
      },
      {
        id: 'cat-m3',
        titleAr: 'التشخيص والعلاج الوقائي: مرض تشقق الجمجمة وتقرحات البكتيريا',
        titleEn: 'Water-Temperature Disease Defense: Cracked Head Syndrome & Aeromonas Ulcers',
        durationMin: 15,
        objectiveAr: 'تجنب الإجهاد البارد دون 20°م والحفاظ على صحة الجلد والزعانف الخالية من الفطريات.',
        objectiveEn: 'Prevent winter immunosuppression below 20°C and treat bacterial tail rot fast.',
        keyPointsAr: [
          'تحت حرارة 20°م يضعف جهاز المناعة بشدة وتظهر بقع بيضاء أو تقرحات جلدية؛ لذا يجب تغطية الأحواض ببيت بلاستيكي شتاءً للحفاظ على 25–29°م.',
          'مرض تشقق الرأس (Cracked Head) ناتج عن نقص فيتامين C أو سوء جودة المياه وسحب الكالسيوم؛ أضف فيتامين C مستقراً للعلف ونظف القاع.',
          'حمام الملح الخشن غير المعالج باليود (3 جم/لتر لمدة 30 دقيقة) يعالج الطفيليات الخارجية وإجهاد الفرز بأمان.'
        ],
        keyPointsEn: [
          'Below 20°C immunity drops sharply; cover outdoor concrete tanks with greenhouse poly-film in cool seasons to hold 25–29°C.',
          'Cracked-head erosion stems from poor water quality or Vitamin C deficiency; flush water and supplement stable Vit-C.',
          'Use non-iodized salt baths (3 g/L for 30 min) cleanly during fingerling grading to cut handling stress.'
        ],
        exerciseAr: 'افحص درجة حرارة الحوض صباحاً واضبط جدول الفرز مع حمام ملحي وقائي خفيف.',
        exerciseEn: 'Log morning tank temps and pair biweekly grading with a gentle salt-bath dip.'
      },
      {
        id: 'cat-m4',
        titleAr: 'الحصاد بدون ألم وتقنيات التدخين والفيليه لتضاعف الربح',
        titleEn: 'Harvest Purging, Filleting & Hot-Smoking for Urban Market Margins',
        durationMin: 15,
        objectiveAr: 'تجاوز عوائق تقبل الشكل التقليدي للسمكة عبر التقطيع والتدخين الحراري.',
        objectiveEn: 'Expand urban consumer demand via clean fillet cuts and oven-dried smoked catfish.',
        keyPointsAr: [
          'صوّم السلور 24–36 ساعة في ماء نظيف قبل الذبح لتصريف الدهون والرائحة وضمان لحم أبيض متماسك.',
          'التدخين الدافئ (70–80°م لمدة 6–8 ساعات على حطب الزيتون أو الحمضيات بعد التمليح 5%) يحول السلور لمنتج فاخر يحفظ أسابيع.',
          'نسبة التصافي في فيليه السلور الخالي من الأشواك تتجاوز 48–52% مع سعر بيع ممتاز للمطاعم.'
        ],
        keyPointsEn: [
          'Fast 24–36h in clean flushed water before harvest for crisp, odor-free white flesh.',
          'Hot-smoking over olive or citrus wood at 70–80°C after a 5% brine cure yields gourmet shelf-stable fish.',
          'Skinless boneless Clarias fillets yield 48–52% recovery with strong restaurant uptake.'
        ],
        exerciseAr: 'قدّر نسبة الفيليه أو الوزن المدخن من حصاد 1,000 كجم حي لحساب أرباح القيمة المضافة.',
        exerciseEn: 'Model 50% fillet yield vs whole live weight to price value-added processing.'
      },
    ],
    quiz: [
      {
        questionAr: 'ما الإجراء الأهم في أول شهرين من تربية صغار السلور الأفريقي لتفادي تناقص العدد المفاجئ؟',
        questionEn: 'Which management practice during the first 60 days prevents sudden fingerling losses in African Catfish?',
        optionsAr: ['الفرز الحجمي المنتظم كل 2–3 أسابيع لفصل الأحجام الكبيرة عن الصغيرة', 'إظلام المكان ومنع تغيير الماء لـ 6 أشهر', 'إطعام الخبز اليابس فقط'],
        optionsEn: ['Grading fingerlings into uniform size classes every 2–3 weeks to stop cannibalism', 'No water changes for 6 months', 'Feeding dry bread only'],
        correctIndex: 0,
        explanationAr: 'إصبعيات السلور تتفاوت في النمو وتفترس بعضها إذا لم تُفرز كل أسبوعين إلى ثلاثة أسابيع.',
        explanationEn: 'Frequent biweekly grading eliminates size gaps and cannibalism, securing >90% harvest survival.',
      },
      {
        questionAr: 'على الرغم من قدرة السلور على استنشاق الهواء الجوي، لماذا يجب تبديل 20–30% من ماء الحوض أو سحبه يومياً في النظام المكثف؟',
        questionEn: 'Even though Clarias breathes atmospheric air, why is daily 20–30% water exchange vital in high-density tanks?',
        optionsAr: ['لإزالة الأمونيا السامة (NH₃) والرواسب التي تمنع الشهية وتقرح الجلد', 'لتبريد الماء إلى الصفر', 'لأن السمك يشرب كل الماء'],
        optionsEn: ['To flush toxic ammonia (NH₃) and organic sludge that halt appetite and burn skin', 'To freeze water', 'Fish drink the tank dry'],
        correctIndex: 0,
        explanationAr: 'العضو الشجيري يعوّض نقص الأكسجين فقط، لكن تراكم الأمونيا والنيتريت يتلف الخياشيم ويوقف النمو تماماً.',
        explanationEn: 'Air-breathing solves hypoxia, not ammonia/nitrite toxicity; daily flushing protects feed intake and FCR.',
      },
      {
        questionAr: 'ما نسبة البروتين الخام الموصى بها لعلف السلور في مرحلة البادئ (الإصبعيات) مقابل مرحلة التسمين النهائي فوق 600 جم؟',
        questionEn: 'What protein shift matches Clarias starter fingerlings versus >600 g finisher fish?',
        optionsAr: ['40–42% للبادئ تتناقص تدريجياً إلى 28–30% في التسمين النهائي', '10% للبادئ و60% للناهي', '5% طوال الدورة'],
        optionsEn: ['40–42% CP starter stepping down to 28–30% CP finisher', '10% starter to 60% finisher', '5% constant'],
        correctIndex: 0,
        explanationAr: 'الإصبعيات تبني الأنسجة العضلية بسرعة وتتطلب بروتيناً عالياً، بينما تتجه الأسماك الكبيرة لاستهلاك الطاقة بسعر علف أوفر.',
        explanationEn: 'Fast fingerling protein accretion needs 40–42% CP, while larger fish achieve strong gain economically at 28–30% CP.',
      },
    ],
  },
  {
    iconId: 'pikeperch_trout',
    category: 'aquatic',
    emoji: '🏔️',
    levelAr: 'متوسط ← مستثمر مياه باردة',
    levelEn: 'Intermediate → Coldwater / RAS Pro',
    durationMinutes: 65,
    learnAnythingSlug: 'trout-pikeperch',
    learnAnythingTitleEn: 'Rainbow Trout & Pikeperch Coldwater Farming',
    titleAr: 'دورة تربية التروتة القزحية والساندر في السدود الجبلية والمياه الباردة',
    titleEn: 'Rainbow Trout & Pikeperch (Sandre): High-DO Coldwater & Reservoir Cages',
    summaryAr: 'أسماك القيمة السوقية الرفيعة للمناطق الجبلية والعيون الباردة: الحفاظ على الأكسجين >7 ملغ/ل، سقف الحرارة الصارم (<20°م للتروتة)، هندسة الممرات المائية Raceways، وإضاءة الساندر واقتصاديات الفيليه.',
    summaryEn: 'High-value cold & coolwater aquaculture for mountain dams & RAS: maintaining DO >7 mg/L, <20°C trout ceiling, raceway hydraulics, dim lighting for Pikeperch & 42–48% CP fillet economics.',
    prerequisitesAr: ['مصدر مياه صافية باردة 10–18°م غنية بالأكسجين (>7 ملغ/ل)', 'علف غارق عالي البروتين (42–48%) ودهون السمك'],
    prerequisitesEn: ['Clean cold spring or dam water 10–18°C with DO >7 mg/L', 'High-protein (42–48% CP) low-starch sinking diets'],
    conceptNodes: [
      { id: 'trt-1', labelAr: 'سقف الحرارة والأكسجين >7 ملغ/ل', labelEn: 'Strict <20°C Temp & DO >7 mg/L', tagAr: 'مياه باردة', tagEn: 'Oxygen', learnAnythingTopic: 'water' },
      { id: 'trt-2', labelAr: 'هندسة الممرات الجارية والأقفاص السدية', labelEn: 'Flow-Through Raceways & Dam Cages', tagAr: 'هندسة', tagEn: 'Hydraulics', learnAnythingTopic: 'engineering' },
      { id: 'trt-3', labelAr: 'إضاءة خافتة وشباك ناعمة للساندر', labelEn: 'Dim Light & Soft Nets (Sandre)', tagAr: 'تخفيف التوتر', tagEn: 'Stress-Free', learnAnythingTopic: 'management' },
      { id: 'trt-4', labelAr: 'العلف الغارق 44–48% واقتصاديات الفاخر', labelEn: 'High-Lipid Sinking Feed & Luxury ROI', tagAr: 'اقتصاد', tagEn: 'Economics', learnAnythingTopic: 'economics' },
    ],
    modules: [
      {
        id: 'trt-m1',
        titleAr: 'فروق الحرارة والأكسجين بين التروتة القزحية والساندر (Pikeperch)',
        titleEn: 'Thermal Limits, Oxygen Saturation & Low-Starch Nutrition (Trout vs Sandre)',
        durationMin: 16,
        objectiveAr: 'تجنب النفوق الصيفي الحراري وتجهيز السدود الجبلية والأنظمة المغلقة بكفاءة عالية.',
        objectiveEn: 'Prevent summer heat-kill in trout and raise stress-sensitive pikeperch smoothly in RAS or dams.',
        keyPointsAr: [
          'التروتة القزحية تزدهر عند 10–17°م وتتعرض لخطر قاتل فوق 21°م؛ أوقف التغذية فوراً عند 20°م وزد تدفق المياه الباردة.',
          'الساندر (Sander lucioperca) يتحمل حتى 24°م لكنه حساس للإضاءة الساطعة واللمس، لذا يُربى في أحواض مظللة مع شباك بدون عقد.',
          'يُستخدم علف غارق 42–48% بروتين وقليل الكربوهيدرات لحماية الكبد وتحقيق معامل تحويل مذهل (1.05–1.20).'
        ],
        keyPointsEn: [
          'Rainbow Trout thrives at 10–17°C and suffers lethal oxygen crisis above 21°C — halt feeding at 20°C.',
          'Pikeperch handles 18–24°C well in indoor RAS under dim <50 lux lighting and knotless fine handling nets.',
          'Feed 42–48% protein sinking pellets with minimal starch for lean fillets and ~1.10 FCR.'
        ],
        exerciseAr: 'اختبر تغيير حرارة الماء إلى 15°م ثم 22°م في حاسبة التروتة والساندر لترى تعديل الحصة وإنذارات الأكسجين.',
        exerciseEn: 'Compare 15°C vs 22°C water temp in the Trout & Pikeperch calculator to see thermal cutoffs.'
      },
      {
        id: 'trt-m2',
        titleAr: 'هندسة الممرات المائية (Raceways) وأقفاص السدود الجبلية العميقة',
        titleEn: 'Flow-Through Raceway Design & Stratified Mountain Reservoir Cages',
        durationMin: 16,
        objectiveAr: 'تأمين تجدد مائي كامل كل 20–30 دقيقة وطرد الفضلات قبل تعفنها.',
        objectiveEn: 'Achieve self-cleaning raceway velocities and site dam cages in clean oxygenated strata.',
        keyPointsAr: [
          'في أحواض الينابيع الجبلية (Raceways)، تتدفق المياه طولياً بمعدل استبدال كامل كل 25–35 دقيقة، مع ترك منطقة ترسيب هادئة في نهاية الممر لمنع تلويث النهر.',
          'في أقفاص السدود الجبلية، انزل الأقفاص إلى عمق 4–6 أمتار حيث المياه أبرد من السطح الساخن صيفاً، مع تغيير الشباك دورياً لمنع انسدادها بالطحالب.',
          'أضف شلالاً صغيراً أو مهويات قمعية LHO بين كل حوضين لإعادة شحن الأكسجين المذاب إلى 95–100% إشباع.'
        ],
        keyPointsEn: [
          'Design concrete raceways for a complete 25–35 min water exchange and settle effluent solids in a quiescent zone.',
          'In mountain reservoirs, suspend cages 4–6 m deep below warm summer surface layers and brush biofouling weekly.',
          'Drop water across screened gravity cascades between raceway tiers to restore 95–100% O₂ saturation.'
        ],
        exerciseAr: 'احسب معدل التدفق المطلوب باللتر/ثانية لحوض تروتة بطول 10م وعرض 2م وعمق 1م.',
        exerciseEn: 'Size flow-through L/sec rate for a 20 m³ trout raceway targeting 2 full exchanges per hour.'
      },
      {
        id: 'trt-m3',
        titleAr: 'إضاءة الساندر الخافتة (<50 لوكس) ومنع صدمة الفرز والتهاب المثانة',
        titleEn: 'Dim-Light Pikeperch RAS Husbandry & Coldwater Gill Biosecurity',
        durationMin: 16,
        objectiveAr: 'منع نفوق الساندر بعد الفرز والوقاية من أمراض الجلد والخياشيم (Columnaris/IPN).',
        objectiveEn: 'Eliminate handling shock mortalities in Pikeperch and control coldwater gill/bacterial threats.',
        keyPointsAr: [
          'الساندر سمك مفترس حساس جداً للضوء المباشر؛ إضاءة الغرفة الدائمة <50 لوكس مع جدران داكنة تخفض الكورتيزول والاصطدام بالجدران.',
          'لا ترفع الساندر خارج الماء بشبكة عادية؛ انقله داخل دلو ماء مضاف له مخدر خفيف معتمد أو محلول ملحي لطيف عند الفرز.',
          'النظافة الصارمة للأدوات والحفاظ على أمونيا NH₃ < 0.015 ملغ/ل تمنع تآكل الخياشيم البكتيري.'
        ],
        keyPointsEn: [
          'Pikeperch thrive under dim <50 lux dark-walled tanks that curb stress hormones and wall-rubbing.',
          'Transfer pikeperch submerged in water troughs with knotless socks rather than exposing them to air in harsh nets.',
          'Strict equipment disinfection and <0.015 mg/L NH₃ safeguard delicate coldwater gill membranes.'
        ],
        exerciseAr: 'حدد مواصفات حوض الساندر الداخلي (الإضاءة، الشبك، معدل تدوير RAS) في خطة مشروعك.',
        exerciseEn: 'Add <50 lux canopy shading and knotless net requirements to your Pikeperch hatchery checklist.'
      },
      {
        id: 'trt-m4',
        titleAr: 'العلف الغارق عالي الطاقة واقتصاديات التسويق الفاخر (Fresh & Smoked)',
        titleEn: 'High-Energy Carnivore Nutrition, FCR 1.1 & Premium Fillet Economics',
        durationMin: 17,
        objectiveAr: 'تحقيق معامل تحويل 1.05–1.20 وبيع الساندر والتروتة للفنادق والمطاعم الراقية.',
        objectiveEn: 'Optimize ~1.10 FCR and capture upscale restaurant pricing via chilled whole/smoked cuts.',
        keyPointsAr: [
          'التروتة والساندر لا يهضمان النشويات (>18% تسبب تضخم الكبد الدهني)؛ استثمر في علف ذي هضمية عالية بروتين 44–48% ودهن 16% غني بأوميغا-3.',
          'وزن الحصاد القياسي للتروتة 300–450 جم (للوجبات) أو >1.2 كجم (للسالمون/التدخين)، وللساندر 800–1200 جم.',
          'تبريد المصيد فور الرفع في ثلج قشري نظيف 0°م والتسويق المباشر للمطاعم يحقق هامش ربح يضاعف الأسماك الشائعة.'
        ],
        keyPointsEn: [
          'Restrict dietary starch below 15–18% to avoid fatty liver; use 44–48% CP / 16% marine-oil sinking pellets.',
          'Harvest trout at 350–450 g portion size (or >1.2 kg smoked) and pikeperch at 800–1200 g prime fillet weight.',
          'Slurry-chill harvest to 0°C immediately for direct hotel and gourmet market contracts.'
        ],
        exerciseAr: 'احسب كلفة العلف للكيلو المنتج عند FCR = 1.15 وقارنها بسعر بيع الساندر أو التروتة.',
        exerciseEn: 'Calculate feed cost per kg gain at 1.15 FCR against gourmet wholesale pikeperch/trout prices.'
      },
    ],
    quiz: [
      {
        questionAr: 'ماذا يجب أن يفعل المربي فوراً إذا ارتفعت حرارة مياه حوض التروتة القزحية فوق 20–21°م؟',
        questionEn: 'What immediate action is mandatory if Rainbow Trout water climbs past 20–21°C?',
        optionsAr: ['إيقاف التغذية فوراً وزيادة ضخ الأكسجين النقي والماء البارد', 'مضاعفة كمية العلف ليأكل أكثر', 'إغلاق فتحات تدفق الماء'],
        optionsEn: ['Stop feeding immediately and maximize oxygenation & cool spring inflow', 'Double feed rations', 'Shut water flow'],
        correctIndex: 0,
        explanationAr: 'الهضم يستهلك أكسجيناً كبيراً بينما يحمل الماء الدافئ أكسجيناً أقل؛ إيقاف العلف ينقذ التروتة من الاختناق.',
        explanationEn: 'Digestion increases oxygen demand just as warm water holds less dissolved O₂; fasting prevents fatal hypoxia.',
      },
      {
        questionAr: 'لماذا يجب ألا تتجاوز نسبة النشويات (الكربوهيدرات) 15–18% في علف التروتة والساندر؟',
        questionEn: 'Why must dietary starch stay below 15–18% in Rainbow Trout and Pikeperch rations?',
        optionsAr: ['لأنهما أسماك لاحمة لا تهضم النشا بكفاءة وارتفاعه يسبب تضخم الكبد الدهني وانخفاض المناعة', 'لأنه يطفو فوق الماء', 'لأنه يزرق لون اللحم'],
        optionsEn: ['Carnivorous trout/pikeperch digest starch poorly; excess carbohydrate triggers fatty liver & weak immunity', 'Makes pellets float', 'Turns flesh blue'],
        correctIndex: 0,
        explanationAr: 'الأسماك اللاحمة تعتمد على البروتين والدهون كمصدر أساسي للطاقة، وزيادة الحبوب النشوية تتلف الكبد.',
        explanationEn: 'Carnivorous salmonids & percids oxidize lipids/protein for energy; excess grain starch causes hepatic glycogen/fat overload.',
      },
      {
        questionAr: 'ما شرط الإضاءة والتعامل الخاص المطلوب عند تربية سمك الساندر (Pikeperch) في الأحواض المغلقة؟',
        questionEn: 'What specialized lighting and handling regime keeps Pikeperch stress-free in indoor RAS tanks?',
        optionsAr: ['إضاءة خافتة جداً (<50 لوكس) ونقل السمك مغموراً بالماء بدون شباك ذات عقد', 'كشافات شمسية ساطعة 24 ساعة', 'تركه في السلة جافاً 10 دقائق'],
        optionsEn: ['Dim lighting (<50 lux) and submerged water transfers using smooth knotless nets', 'Bright floodlights 24/7', 'Dry air exposure'],
        correctIndex: 0,
        explanationAr: 'الساندر يمتلك عيوناً حساسة للضوء ويصاب بصدمة حادة عند التعرض للضوء الساطع أو جرح جلده بالشباك الخشنة.',
        explanationEn: 'Light-adapted tapetum eyes make pikeperch photophobic; dim light and wet handling prevent deadly cortisol shock.',
      },
    ],
  },
];






