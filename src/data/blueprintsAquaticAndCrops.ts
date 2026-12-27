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

export const BLUEPRINTS_AQUATIC_AND_CROPS: Record<string, CourseProjectBlueprint> = {
  tilapia: {
    benchmarks: [
      b('ti-do', 'الأكسجين المذاب للبلطي (DO)', 'Tilapia Dissolved Oxygen', '5.0 – 8.0', '< 3.0 (توقف التغذية)', 'mg/L', 'أدنى قراءة فجراً؛ التهوية المستمرة تضمن أفضل معامل تحويل.', 'Lowest pre-dawn; steady aeration secures optimal eFCR.'),
      b('ti-temp', 'الحرارة المثلى للنمو (Tilapia)', 'Thermal Growth Optimum', '25 – 29°م', '< 14°م (نفوق بارد)', '°C', 'تحت 18°م تقل الشهية بحدة ويجب خفض الوجبة 50–70%.', 'Below 18°C appetite collapses; cut ration 50–70%.'),
      b('ti-cp', 'تدرج البروتين الغذائي', 'Starter to Grower Protein', '36% ← 28%', '< 24% CP', '% CP', 'علف عائم مقذوف يخفض الفاقد ويثبت FCR بين 1.3 و1.6.', 'Extruded floating pellets keep eFCR between 1.3 and 1.6.'),
      b('ti-nh3', 'الأمونيا السامة غير المتأينة (NH₃)', 'Toxic Un-ionized Ammonia (NH₃)', '< 0.02 – 0.05', '> 0.05 (حروق خياشيم)', 'mg/L', 'تبلغ ذروتها عصراً مع ارتفاع pH > 8.0 والماء الدافئ — قسها عبر حاسبة الأمونيا بالأسفل.', 'Peaks late afternoon as pH climbs above 8.0 in warm water — verify below.'),
      b('ti-alk', 'القلوية الكلية وشفافية سيكي', 'Total Alkalinity & Secchi Depth', '80–180 mg/L | 30–40 cm', '< 50 mg/L أو < 20 cm', 'mg CaCO₃/L · cm', 'توازن القلوية والكربونات يحد من تأرجح pH النهاري والاختناق الليلي.', 'Balanced alkalinity buffers daily pH swings and algae crashes.'),
    ],
    checklist: [
      p('ti-1', 'المرحلة 1: تحضير الأحواض والتهوية وجودة الماء', 'Phase 1: Pond/Tank Prep & Aeration', [
        'فحص خلو الماء من الكلور، ضبط pH 6.8–8.2 والقلوية 80–180 ملجم CaCO₃/لتر.',
        'تشغيل بدالات/مضخات هواء مع مصدر احتياطي تلقائي (بطارية/مولد).',
        'تدوير الفلتر الحيوي 14–21 يوماً في أنظمة RAS/بيوفلوك قبل الإنزال.',
      ], [
        'Verify chlorine-free water, pH 6.8–8.2, alkalinity 80–180 mg CaCO₃/L.',
        'Size blowers/paddlewheels plus automatic backup power.',
        'Cycle RAS/biofloc filter 14–21 days prior to stocking.',
      ]),
      p('ti-2', 'المرحلة 2: أقلمة الزريعة وحصة العلف اليومية', 'Phase 2: Fingerling Acclimation & Feeding', [
        'إنزال زريعة وحيدة الجنس (ذكور) بأقلمة حرارية وكيميائية 45–60 دقيقة.',
        'التغذية بنسبة 8–10% للزريعة تتناقص إلى 2.0–2.5% عند التسمين.',
        'تقسيم العلف على 3–5 وجبات وتعديلها فوراً عند تغير حرارة الماء.',
      ], [
        'Stock all-male fingerlings after 45–60 min thermal/pH acclimation.',
        'Scale feeding from 8–10% biomass down to 2.0–2.5% at harvest.',
        'Split across 3–5 daily meals adjusted to morning water temp.',
      ]),
      p('ti-3', 'المرحلة 3: مراقبة الأمونيا والأكسجين والأمن الحيوي', 'Phase 3: Daily Water QC & Biosecurity', [
        'قياس DO والحرارة فجراً وعصراً، والأمونيا NH₃ والنيتريت مرتين أسبوعياً.',
        'سحب الرواسب والنافقة يومياً وتطهير الشباك بين الأحواض.',
        'فرز الأسماك إن ظهر تباين أحجام ومنع الإفراط في العلف.',
      ], [
        'Log dawn/dusk DO & temp; test NH₃ and NO₂⁻ twice weekly.',
        'Siphon bottom sludge/mortalities daily; disinfect nets between tanks.',
        'Grade uneven cohorts and prevent uneaten pellet waste.',
      ]),
      p('ti-4', 'المرحلة 4: التصويم والتبريد والحصاد الاقتصادي', 'Phase 4: Purging, Ice Slurry & Unit Margin', [
        'تصويم البلطي 24–36 ساعة قبل الصيد لتفريغ الأمعاء وتحسين الطعم.',
        'التبريد الفوري في ثلج/ماء (1:1 عند 0–2°م) خلال أول 15 دقيقة.',
        'توثيق eFCR وتكلفة الطاقة للكيلو المنتج عند وزن 350–600 جم.',
      ], [
        'Fast fish 24–36h before harvest to purge gut and improve flavor.',
        'Chill immediately in 1:1 ice-slurry (0–2°C) within 15 minutes.',
        'Audit eFCR and energy/kg at 350–600 g market weight.',
      ]),
    ],
    diagnostics: [
      d('لهث البلطي على السطح فجراً ورفض العلف', 'Tilapia gasping at water surface pre-dawn', 'هبوط الأكسجين المذاب (< 3 mg/L) نتيجة كثافة عالية أو توقف التهوية.', 'DO crash (< 3 mg/L) from high biomass or aerator failure.', 'إيقاف التغذية فوراً، تشغيل التهوية القصوى، وتجديد 25% بماء مهوّى.', 'Halt feed, maximize aeration, and flush 25% oxygenated water.'),
      d('بقع سوداء/بيضاء بالخياشيم مع سباحة بطيئة', 'Swollen gills or sluggish dark fish in high-pH pond', 'ارتفاع الأمونيا غير المتأينة (NH₃ > 0.05) أو النيتريت.', 'Un-ionized ammonia toxicity (> 0.05 mg/L) or nitrite spike.', 'تبديل جزئي للماء، خفض العلف 50%، وإضافة ملح طعام 1–2 كجم/م³ لمواجهة النيتريت.', 'Partial water exchange, halve feed, add 1–2 g/L salt if nitrite high.'),
      d('دوران حلزوني، جحوظ عينين واحمرار الزعانف', 'Spiraling swimming, exophthalmia, fin hemorrhage', 'عدوى بكتيرية (Streptococcus) محفزة بإجهاد حرارة > 31°م أو تداول عنيف.', 'Streptococcosis triggered by heat (> 31°C) or handling stress.', 'خفض الكثافة، تحسين الأكسجين، عزل النافق، واستشارة بيطري مائي.', 'Reduce density, boost DO, remove mortalities, consult aquatic vet.'),
      d('تفاقم النفوق عصراً بعد إضافة الجير أو تشغيل تهوية قاعية عنيفة', 'Mortality surge after afternoon liming or vigorous bottom aeration', 'رفع الجير للـ pH ضاعف الأمونيا السامة NH₃، أو قلّبت التهوية رواسب القاع الملوثة.', 'Lime raised pH amplifying toxic NH₃, or aeration stirred up anoxic sludge.', 'إيقاف الجير فوراً، الاكتفاء بتهوية سطحية هادئة وتبديل جزئي للماء وفحص TAN/pH.', 'Stop liming, use gentle surface aeration only, perform partial water exchange, test TAN/pH.'),
      d('تذبذب حاد بالـ pH مع ماء أخضر داكن وموت أسماك فجراً بعد التسميد', 'Wide pH swings, dark green bloom & dawn deaths after fertilization', 'إفراط في التسميد العضوي/المخلفات الزراعية أدى لانفجار طحالب وتهاوي الأكسجين ليلاً.', 'Over-fertilization with manure/agri-waste caused dense bloom crash & dawn hypoxia.', 'إيقاف التسميد والعلف، سحب/تجديد 20–30% من الماء وإعادة ضبط شفافية سيكي عند 30–40 سم.', 'Halt fertilizer/feed, flush 20–30% water, stabilize Secchi depth at 30–40 cm.'),
    ],
    economics: {
      cycleAr: '5 – 7 أشهر للوصول لوزن تسويقي 350 – 550 جم',
      cycleEn: '5–7 months to 350–550 g market weight',
      mainCostDriverAr: 'العلف السمكي (55–65%) والتهوية/التدفئة الشتوية (15–20%)',
      mainCostDriverEn: 'Aquafeed (55%–65%) and aeration/winter heating (15%–20%)',
      yieldTargetAr: 'eFCR 1.3 – 1.6 | كثافة 20–50 كجم/م³ في RAS/بيوفلوك',
      yieldTargetEn: 'eFCR 1.3–1.6; 20–50 kg/m³ in aerated/RAS units',
      marginTipAr: 'استغلال مياه الأحواض الغنية بالنترات في الأكوابونيك أو الري يضيف محصولاً مجانياً.',
      marginTipEn: 'Routing nitrate-rich effluent to crops/aquaponics generates bonus income.',
    },
    references: [
      'FAO Nile Tilapia Technical Production Manual',
      'WorldFish Better Management Practices for Tilapia',
      'CNRDPA — تربية البلطي في الجزائر',
      'أ.د. زينب عطية نجدي وآخرون — تطبيقات في الاستزراع السمكي وإدارة الأمونيا (المعمل المركزي لبحوث الثروة السمكية، مصر)',
      'أ.د. عمرو محمد النجعاوي — تأثير استخدام المخلفات الزراعية في تسميد الأحواض السمكية وإدارة جودة المياه (جامعة عين شمس، مصر)',
    ],
  },

  carp: {
    benchmarks: [
      b('cp-do', 'الأكسجين المذاب للشبوط (Carp)', 'Carp Dissolved Oxygen', '5.0 – 8.0', '< 2.5', 'mg/L', 'يتحمل الشبوط الشائع/الفضي ملوحة ومياه أقل صفاءً من الأسماك الحساسة.', 'Hardy carp tolerates wider turbidity yet thrives at DO ≥ 5 mg/L.'),
      b('cp-temp', 'الحرارة المثلى للنمو', 'Thermal Growth Range', '22 – 28°م', '< 10°م (توقف تغذية)', '°C', 'ينخفض التمثيل الغذائي تدريجياً شتاءً دون نفوق.', 'Metabolism slows safely in winter without cold mortality.'),
      b('cp-cp', 'البروتين الغذائي للكارب', 'Carp Dietary Protein', '32% ← 24%', '< 20% CP', '% CP', 'تسميد الأحواض الترابية بالزبل المختمر ينتج غذاءً طبيعياً مجانياً.', 'Fertilized green-water ponds supply free plankton/benthos protein.'),
      b('cp-secchi', 'شفافية سيكي والتسميد المتوازن', 'Secchi Visibility & Safe Fertilization', '30 – 40 cm', '< 20 cm (ازدهار مفرط)', 'cm', 'ضبط جرعات المخلفات الزراعية/العضوية يمنع تأرجح pH واختناق الفجر.', 'Balanced agri-waste fertilization prevents algae crashes & dawn hypoxia.'),
    ],
    checklist: [
      p('cp-1', 'المرحلة 1: تحضير الحوض الترابي والتسميد الأخضر', 'Phase 1: Earthen Pond Prep & Green Water', [
        'تجفيف الحوض شمسياً 10–14 يوماً ونثر كلس حي/زراعي لتعديل pH التربة.',
        'ملء الحوض عبر مصفاة دقيقة وتسميده لإنتاج العوالق الطبيعية (شفافية سيكي 30–40 سم).',
        'تجهيز بدالة تهوية لحماية الكتلة الحيوية عند ذروة الصيف فجراً.',
      ], [
        'Sun-dry earthen pond 10–14 days and lime bottom soil.',
        'Fill through fine screen; fertilize for plankton bloom (Secchi 30–40 cm).',
        'Install emergency paddlewheel aerator for dawn summer dips.',
      ]),
      p('cp-2', 'المرحلة 2: الاستزراع المتعدد (Polyculture)', 'Phase 2: Polyculture Stocking Ratio', [
        'دمج الشبوط الشائع (قاع) والفضي (طحالب) والعاشب (أعشاب) لتعظيم الإنتاج.',
        'أقلمة الزريعة حرارياً وكيميائياً لمدة 45 دقيقة قبل الإطلاق.',
        'تعديل العلف التكميلي حسب شفافية الماء ودرجة حرارته.',
      ], [
        'Combine common (bottom), silver (phytoplankton), and grass carp.',
        'Acclimate fingerlings 45 min prior to pond release.',
        'Adjust supplemental feed strictly by Secchi clarity and temp.',
      ]),
      p('cp-3', 'المرحلة 3: جودة المياه والوقاية من KHV', 'Phase 3: Water Monitoring & Biosecurity', [
        'قياس الأكسجين فجراً وpH أسبوعياً لمنع تأرجح القلوية.',
        'شراء زريعة من مفرخات معتمدة خالية من فيروس KHV وطفيلي Lernaea.',
        'تنظيف الحواف من الأعشاب الزائدة لمنع اختناق الحوض ليلاً.',
      ], [
        'Log pre-dawn DO and weekly pH/alkalinity stability.',
        'Source fingerlings from KHV-free hatcheries; screen for anchor worm.',
        'Trim excess pond-edge vegetation to stop nighttime oxygen draw.',
      ]),
      p('cp-4', 'المرحلة 4: التطهير من الطعم الطيني والحصاد', 'Phase 4: Purging & Market Harvest', [
        'نقل السمك لماء جارٍ نظيف 48–72 ساعة لإزالة طعم الطين (Geosmin).',
        'تبريد سريع بالثلج فور الرفع أو النقل حياً في خزانات مهوّاة.',
        'حساب العائد للهكتار ومقارنة تكلفة العلف مع وزن السمك المسوّق.',
      ], [
        'Purge harvested carp 48–72h in clean flowing water to clear geosmin.',
        'Chill on flake ice immediately or sell live in aerated tanks.',
        'Track kg/ha yield and feed cost per kg sold.',
      ]),
    ],
    diagnostics: [
      d('تجمع الشبوط حول مداخل المياه فجراً مع غيوم خضراء كثيفة', 'Carp crowding water inlet at dawn in thick green bloom', 'انهيار الأكسجين ليلاً بسبب إفراط التسميد أو الطحالب (Secchi < 20 سم).', 'Nighttime oxygen depletion from excessive algae bloom (Secchi < 20 cm).', 'تشغيل التهوية القصوى، وقف التسميد والعلف، وتبديل 20% بماء نظيف.', 'Run full aeration, pause feed/fertilizer, flush 20% fresh water.'),
      d('ديدان دقيقة متدلية من الجلد والقشور مع حك الأسماك', 'Visible tiny hair-like parasites attached to skin/fins', 'طفيلي الدودة المرساة (Lernaea / Anchor worm).', 'Anchor worm (Lernaea) crustacean parasite.', 'رفع المصاب وعزله، تعقيم الحوض وفق إرشاد بيطري، ومنع دخول مياه غير مصفاة.', 'Isolate severe cases, apply vet-approved pond treatment, screen inflow.'),
      d('نفوق حاد في حرارة 18–25°م مع خياشيم متآكلة بيضاء', 'Acute die-off at 18–25°C with pale necrotic gills', 'احتمال فيروس الهربس للكارب (KHV) أو عدوى Columnaris.', 'Suspect Koi Herpesvirus (KHV) or acute Columnaris gill rot.', 'حجر فوري للحوض وعدم نقل أي سمكة أو شباك، وإبلاغ المختبر البيطري.', 'Quarantine pond strictly, halt all movements, notify aquatic lab.'),
      d('خمول عصراً مع قراءة pH > 8.3 بعد التسميد أو إضافة جير', 'Afternoon lethargy with pH > 8.3 after fertilizing or liming', 'تحول الأمونيا الكلية إلى طور NH₃ السام بسبب ارتفاع pH وحرارة الماء.', 'High pH shifted TAN rapidly into toxic unionized NH₃.', 'تجنب الجير أثناء الذروة، تبديل جزئي للماء وفحص NH₃ بحاسبة الأمونيا بالأسفل.', 'Avoid lime during peak pH; exchange water partially and check NH₃ calculator below.'),
    ],
    economics: {
      cycleAr: '8 – 14 شهراً للوصول إلى 1.0 – 2.0 كجم (الأكثر اقتصاداً بالماء)',
      cycleEn: '8–14 months to 1.0–2.0 kg (low-input earthen ponds)',
      mainCostDriverAr: 'العلف التكميلي (40–55%) وهو الأقل بين جميع الأسماك المستزرعة',
      mainCostDriverEn: 'Supplemental feed (40%–55%) — lowest among farmed finfish',
      yieldTargetAr: '3 – 8 طن/هكتار/سنة في الأحواض الترابية المسمّدة',
      yieldTargetEn: '3–8 t/ha/year in managed polyculture ponds',
      marginTipAr: 'الاستزراع المتعدد (مع البوري أو البلطي) يرفع الإنتاج 35% بنفس كمية العلف.',
      marginTipEn: 'Polyculture (with mullet/tilapia) raises output 35% at zero extra feed.',
    },
    references: [
      'FAO Common Carp Cultured Aquatic Species Fact Sheet',
      'CNRDPA — الاستزراع السمكي القاري في السدود والأحواض',
      'أ.د. زينب عطية نجدي وآخرون — تطبيقات في الاستزراع السمكي وإدارة الأمونيا (المعمل المركزي لبحوث الثروة السمكية، مصر)',
      'أ.د. عمرو محمد النجعاوي — تأثير استخدام المخلفات الزراعية في تسميد الأحواض السمكية وإدارة جودة المياه (جامعة عين شمس، مصر)',
    ],
  },

  seabass: {
    benchmarks: [
      b('sb-do', 'الأكسجين المذاب للقاروص البحري (DO)', 'Seabass Dissolved Oxygen', '6.0 – 8.5', '< 4.0', 'mg/L', 'نوع بحري نشط شديد الحساسية لهبوط الأكسجين خصوصاً فوق 24°م.', 'Active marine fish highly sensitive to DO drops above 24°C.'),
      b('sb-cp', 'البروتين والدهن في علف القاروص', 'High-Protein Marine Diet', '45% ← 42% CP | 14–18% دهن', '< 38% CP', '%', 'يحتاج زيت سمك وأوميغا-3 للحفاظ على المناعة وسرعة النمو.', 'Needs marine omega-3 oils for immunity and feed conversion.'),
      b('sb-temp', 'الحرارة والملوحة المثلى', 'Thermal & Salinity Window', '20 – 25°م | 20 – 38 ppt', '> 28°م أو < 12°م', '°C / ppt', 'يُربى في أقفاص بحرية أو RAS ساحلي بنجاح كبير.', 'Ideal for Mediterranean sea cages or coastal RAS.'),
      b('sb-cage-depth', 'خلوص عمق القاع تحت الأقفاص HDPE', 'Net-to-Seabed Clearance', '≥ ضعف عمق الشبكة (+6–10 م)', '< 3 م فوق القاع', 'm', 'يضمن تشتيت الفضلات وتقليل عكارة القاع ونقص الأكسجين.', 'Ensures clean waste dispersion beneath floating HDPE net pens.'),
      b('sb-moor-sf', 'كثافة الحصاد في الأقفاص البحرية', 'HDPE Cage Harvest Density', '15 – 25 kg/m³', '> 30 kg/m³ (إجهاد/فيبريو)', 'kg/m³', 'يجب فحص حجم الشبكة الفعّال بعد أثر التيار عبر حاسبة الأقفاص بالأسفل.', 'Account for current-driven net deformation using the cage estimator below.'),
    ],
    checklist: [
      p('sb-1', 'المرحلة 1: دراسة الموقع البحري / نظام RAS', 'Phase 1: Site Current Survey / RAS Loop', [
        'اختيار موقع أقفاص بعمق ≥ 10 م وتيار بحري متجدد (> 10 سم/ث).',
        'في RAS: تجهيز مقشط بروتين (Protein Skimmer)، تعقيم UV، وتبريد/تدفئة.',
        'فحص تصاريح الاستزراع البحري وسلامة الشباك من التآكل والتمزق.',
      ], [
        'Site sea cages at ≥ 10 m depth with steady flushing current.',
        'For RAS: size protein skimmer, UV sterilizer, and thermal control.',
        'Confirm marine permits and double-check predator/net integrity.',
      ]),
      p('sb-2', 'المرحلة 2: أقلمة الزريعة والتغذية الموجهة', 'Phase 2: Fingerling Stocking & Precision Feeding', [
        'إنزال زريعة مفرخة (2–5 جم) خالية من فيروس النخور العصبي (VNN).',
        'ضبط وجبات علف بحري عالي الهضم حسب الحرارة والوزن (eFCR 1.4–1.7).',
        'تنظيف وتبديل الشباك بانتظام لمنع انسداد التيار بالأحياء الملتصقة.',
      ], [
        'Stock hatchery fingerlings (2–5 g) certified VNN-free.',
        'Deliver high-digestibility marine pellets scaled strictly by water temp.',
        'Rotate/clean fouling nets regularly to sustain dissolved oxygen.',
      ]),
      p('sb-3', 'المرحلة 3: رصد الأمراض والفرز الحجمي', 'Phase 3: Health Monitoring & Size Grading', [
        'التحصين ضد مرض الفيبرية (Vibrio) قبل صعود حرارة الصيف.',
        'فرز القاروص كل 6–8 أسابيع لمنع الافتراس والتنافس على العلف.',
        'سحب الأسماك النافقة يومياً وتحليل جودة المياه باستمرار.',
      ], [
        'Vaccinate against Vibriosis ahead of warm summer temperatures.',
        'Grade every 6–8 weeks to stop aggressive size dominance.',
        'Remove mortalities daily and monitor DO/NH₃ continuously.',
      ]),
      p('sb-4', 'المرحلة 4: الحصاد بالصدمة الثلجية والتسويق', 'Phase 4: Thermal-Shock Harvest & Export Pack', [
        'تصويم 48 ساعة قبل الحصاد لصفاء اللحم وطول مدة الحفظ.',
        'الصدمة الفورية بخليط ماء بحر وثلج (-1 إلى 1°م) وتعبئة بصناديق معزولة.',
        'تتبع تكلفة الكيلو مع ارتفاع سعر التصدير والمطاعم الساحلية.',
      ], [
        'Fast 48h pre-harvest to maximize freshness and shelf-life.',
        'Harvest directly into seawater-ice slurry (-1 to 1°C) insulated boxes.',
        'Track kg cost against high coastal restaurant/export pricing.',
      ]),
    ],
    diagnostics: [
      d('دوران لولبي غير طبيعي واضطراب توازن لدى الزريعة', 'Corkscrew swimming and loss of balance in fry/juveniles', 'فيروس النخر العصبي (VNN / Betanodavirus) خاصة بحرارة > 24°م.', 'Viral Nervous Necrosis (VNN) outbreak above 24°C.', 'عزل القفص/الحوض، خفض الكثافة والإجهاد، والالتزام بزريعة مفحوصة PCR.', 'Isolate unit, cut handling stress, source strictly PCR-certified VNN-free fry.'),
      d('تقرحات دموية جلدية مع تورم بطني ورفض العلف', 'Hemorrhagic skin ulcers, swollen belly, anorexia', 'عدوى بكتيريا Vibrio anguillarum البحرية.', 'Marine Vibriosis bacterial septicemia.', 'خفض حرارة/كثافة الحوض، إرسال عينة للتشخيص المخبري وتطبيق علاج/تحصين.', 'Confirm via culture, reduce stress, apply prescribed treatment/vaccination.'),
      d('حك الأسماك بالشباك مع بهتان لون الخياشيم', 'Flashing against nets and pale irritated gills', 'طفيليات الخياشيم (Diplectanum / Isopods).', 'Gill monogeneans or marine isopod parasites.', 'تنظيف الشباك المتراكمة وتطبيق حمامات وقائية بإشراف مختص مائي.', 'Swap fouled nets and run vet-supervised bath treatments.'),
      d('انكماش شكل الشبكة وتزاحم الأسماك أثناء التيارات القوية', 'Net bag deforming & crowding fish in strong current', 'نقص وزن أنبوب القاع (Sinker Tube) أو تراكم حشف حيوي يزيد مقاومة التيار.', 'Undersized sinker tube or heavy biofouling spiking hydrodynamic drag.', 'تركيب/تثقيل أنبوب القاع، استبدال الشبكة المتسخة، وفحص ألواح وأغلال الإرساء بالغوص.', 'Upgrade sinker-tube weighting, swap fouled net, dive-check shackles and plates.'),
      d('انزياح طوق القفص أو تآكل حبال الإرساء بعد عاصفة', 'Cage collar drift or chafed mooring bridles after storm', 'زحف مرساة أو احتكاك حبال/سلاسل على قاع غير مناسب أو حمل مفرط.', 'Anchor drag or rope/shackle chafing under peak wave/current loads.', 'فحص غوص فوري كامل لشبكة الإرساء (Grid Mooring)، استبدال الأغلال التالفة وتقوية المرساة وفق دراسة مهندس بحري.', 'Run immediate dive audit of grid mooring, replace worn shackles/ropes, re-engineer anchor capacity.'),
    ],
    economics: {
      cycleAr: '14 – 18 شهراً للوصول إلى وزن 350 – 500 جم (أو 24 شهراً للكبير)',
      cycleEn: '14–18 months to 350–500 g portion size',
      mainCostDriverAr: 'العلف البحري (55–65%) والزريعة المفرخة وصيانة الأقفاص (20%)',
      mainCostDriverEn: 'Marine feed (55%–65%), hatchery fry, and cage/RAS power (20%)',
      yieldTargetAr: 'eFCR 1.4 – 1.7 | سعر سوق ممتاز ومرتفع الطلب بالمتوسط',
      yieldTargetEn: 'eFCR 1.4–1.7 with strong Mediterranean retail & export prices',
      marginTipAr: 'البيع كمنتج مبرد طازج مصنف حسب الوزن يرفع الهامش +30%.',
      marginTipEn: 'Selling graded fresh-on-ice portions lifts price +30%.',
    },
    references: [
      'FAO Dicentrarchus labrax Cultured Aquatic Species Fact Sheet',
      'GFCM Mediterranean Finfish Aquaculture Guides',
      'FAO Technical Paper No. 593 — Aquaculture Operations in Floating HDPE Cages (Francesco Cardia & Alessandro Lovatelli)',
      'FAO Offshore/Artisanal Marine Cage Field Manuals (Fabrizio Piccolotti & Alessandro Lovatelli)',
      'Global Offshore Mariculture Engineering Contributions (Trond Severinsen — AKVA Group, Stendert Zuurbier — Aq.Ad Srl, Alessandro Ciattaglia — Badinotti Group SpA, Neil Anthony Sims — Kampachi Farms)',
    ],
  },

  mariculture: {
    benchmarks: [
      b('mc-sal', 'الملوحة والصفاء والتيار البحري', 'Salinity, Clarity & Flushing Flow', '32 – 38 ppt | تيار 10–30 سم/ث', '< 25 ppt (نفوق محار)', 'ppt / cm·s⁻¹', 'المحار وبلح البحر تتغذى بالترشيح؛ جودة الماء وتجديده أساسيان.', 'Filter-feeding bivalves depend strictly on clean high-turnover sea flow.'),
      b('mc-temp', 'الحرارة الآمنة لبلح البحر والمحار', 'Bivalve Thermal Comfort', '14 – 24°م', '> 27°م (إجهاد/مد أحمر)', '°C', 'راقب إنذارات المد الأحمر والسموم الحيوية دورياً.', 'Track harmful algal bloom (HAB) biotoxin alerts continuously.'),
      b('mc-dep', 'فترة التطهير (Depuration) قبل البيع', 'Mandatory Shellfish Depuration', '24 – 48 ساعة في ماء بحري معقم UV', 'البيع المباشر من منطقة مشبوهة', 'ساعة', 'ضرورية صحياً لسلامة المستهلك وتصدير المحاريات.', 'Critical food-safety step before marketing live bivalves.'),
      b('mc-offshore', 'هوامش الأمان للأقفاص والحبال المكشوفة', 'Exposed Offshore Gear Rating', 'ربط شبكي + طوافات مغمورة', 'حبال خفيفة بلا هامش أمواج', 'Safety Factor', 'في المواقع المفتوحة يُصمم الإرساء وفق أقصى ارتفاع موج وسرعة تيار.', 'Design offshore moorings & submerged gear for storm wave/current peaks.'),
    ],
    checklist: [
      p('mc-1', 'المرحلة 1: التصاريح البيئية ودراسة التيارات والسموم', 'Phase 1: Marine Zoning & HAB Testing', [
        'التحقق من تصنيف المياه (Class A/B) وخلوها من الصرف الصحي والمعادن.',
        'تصميم الحبال الطويلة (Longlines) أو الطوف المقاومة للعواصف والأمواج.',
        'إعداد خطة فحص بكتيري (E. coli) وسموم بحرية (ASP/DSP/PSP) دورياً.',
      ], [
        'Verify water classification (Class A/B) clear of sewage and metals.',
        'Anchor storm-resistant longlines, socks, or lantern nets safely.',
        'Establish routine E. coli and biotoxin (ASP/DSP/PSP) testing.',
      ]),
      p('mc-2', 'المرحلة 2: جمع الزريعة (Spat) والتخفيف الدوري', 'Phase 2: Spat Collection & Thinning', [
        'تركيب مجمعات الزريعة البحرية أو الشراء من مفرخات معتمدة.',
        'التخفيف وإعادة التعبئة في جوارب/سلال بأقطار أوسع كل 2–3 أشهر.',
        'ضبط عمق الحبال ليكون بعيداً عن القاع الطيني وحرارة السطح صيفاً.',
      ], [
        'Collect natural spat or buy certified hatchery seed.',
        'Thin and re-sock/re-cage growing shellfish every 2–3 months.',
        'Suspend lines off muddy bottoms and below hot summer surface layer.',
      ]),
      p('mc-3', 'المرحلة 3: التنظيف الحيوي ومقاومة المفترسات', 'Phase 3: Biofouling & Predator Control', [
        'إزالة الأعشاب والبارنكلز والأسفنج التي تنافس المحار على الغذاء.',
        'مراقبة هجمات نجم البحر والسلطعون والطيور البحرية.',
        'تعليق الحصاد فوراً عند أي إنذار مد أحمر (Red Tide).',
      ], [
        'Control biofouling tunicates/barnacles competing for phytoplankton.',
        'Guard lines against starfish, crabs, and diving sea birds.',
        'Halt harvesting immediately on harmful algal bloom warnings.',
      ]),
      p('mc-4', 'المرحلة 4: التطهير UV والتغليف المبرد الحي', 'Phase 4: Depuration & Cold-Chain Dispatch', [
        'نقل المحصول لمحطة تطهير UV 24–48 ساعة (حسب تصنيف المنطقة).',
        'الفرز والغسل والتعبئة المشدودة بأكياس شبكية مبردة (4–8°م).',
        'تسجيل إحداثيات الموقع وتاريخ الحصاد لتتبع السلامة الغذائية.',
      ], [
        'Run 24–48h UV-sterilized seawater depuration if required.',
        'Wash, grade, and pack tight in breathable sacks kept 4–8°C.',
        'Label harvest zone coordinates and timestamp for traceability.',
      ]),
    ],
    diagnostics: [
      d('تباطؤ النمو وذبول لحم المحار مع صدفة خفيفة', 'Poor meat yield and stunted thin shells', 'اكتظاظ الحبال أو قلة العوالق أو تلوث الأعشاب الملتصقة.', 'Overcrowding, low phytoplankton flow, or heavy fouling.', 'تخفيف الكثافة 40%، تنظيف الشباك، وإبعاد الحبال عن المناطق الراكدة.', 'Thin socks by 40%, clear fouling, relocate to stronger current.'),
      d('فتح الأصداف ونفوق صيفي مفاجئ', 'Gaping valves and abrupt summer die-offs', 'موجة حر بحري (> 27°م) أو نقص ملوحة/أكسجين بعد سيول ساحلية.', 'Thermal spike (> 27°C) or freshwater runoff salinity drop.', 'إنزال الحبال لعمق أبرد بـ 2–4 أمتار ومراقبة الحرارة يومياً.', 'Lower longlines 2–4 m into cooler deeper water and log temp.'),
      d('إنذار سموم بحرية (Red Tide) أو ارتفاع E. coli', 'Positive HAB biotoxin or E. coli advisory', 'ازدهار طحالب سامة أو جريان صرف بعد أمطار غزيرة.', 'Harmful algal bloom or storm-drain coastal contamination.', 'إيقاف الحصاد والتسويق فوراً حتى صدور نتيجتين مخبريتين سلبيتين متتاليتين.', 'Close harvest immediately until two consecutive clean lab clearances.'),
      d('غوص وهبوط الطوافات أو ارتخاء خطوط الإرساء البحرية', 'Submerging surface floats or slack mooring lines', 'تضاعف وزن المحار والحشف الحيوي أو فقدان طفو مع تيار عاصف.', 'Excess bivalve/biofouling weight or storm buoyancy loss.', 'إضافة طوافات احتياطية مضغوطة وتخفيف الجوارب فوراً وفحص المراسي والسلاسل بالغوص.', 'Add buoyancy floats, thin socks immediately, and inspect anchors/chains by dive.'),
    ],
    economics: {
      cycleAr: '10 – 18 شهراً (بلح البحر) إلى 18 – 30 شهراً (محار/أوستر)',
      cycleEn: '10–18 months (mussels) up to 18–30 months (oysters)',
      mainCostDriverAr: 'لا يوجد علف! التكلفة الرئيسية القارب، الحبال، ومحطة التطهير',
      mainCostDriverEn: 'Zero feed cost! Main OPEX is boat fuel, gear, and depuration',
      yieldTargetAr: '20 – 60 كجم/م حبل طويل (إنتاجية بحرية مستدامة عالية)',
      yieldTargetEn: '20–60 kg per meter of suspended longline',
      marginTipAr: 'الشهادة الصحية والمطابقة للتصدير تفتح أسواق المطاعم والفنادق بضعف السعر.',
      marginTipEn: 'Certified depuration unlocks premium hotel/export pricing.',
    },
    references: [
      'FAO Bivalve Hatchery & Culture Manual (Alessandro Lovatelli)',
      'CNRDPA Marine Shellfish Farming Guidelines (Algeria)',
      'FAO Technical Paper No. 593 — Floating HDPE Cages (Francesco Cardia & Alessandro Lovatelli)',
      'Offshore Mariculture & Submersible/Drifting Cage Expertise (Neil Anthony Sims — Kampachi Farms, Stendert Zuurbier — Aq.Ad Srl, Fabrizio Piccolotti, Trond Severinsen, Alessandro Ciattaglia)',
    ],
  },

  spirulina: {
    benchmarks: [
      b('sp-ph', 'حموضة الوسط القلوي للسبيرولينا (pH)', 'Alkaline Culture pH', '9.5 – 10.5', '< 8.8 (غزو طحالب غريبة)', 'pH', 'القلوية العالية هي الدرع الطبيعي الذي يمنع تلوث السبيرولينا.', 'High alkalinity naturally blocks competing wild algae and bacteria.'),
      b('sp-temp', 'الحرارة المثلى للنمو الضوئي', 'Optimal Culture Temperature', '32 – 37°م', '< 20°م (توقف) أو > 42°م (موت)', '°C', 'البيوت المحمية الشفافة ترفع الموسم الإنتاجي من 5 لـ 10 أشهر.', 'Covered greenhouses extend productive season from 5 to 10 months.'),
      b('sp-sal', 'الملوحة وكثافة السيكي (OD)', 'Salinity & Secchi Density', '12 – 18 g/L | سيكي 2–4 سم', 'سيكي > 8 سم (تخفيف مفرط)', 'g/L & cm', 'الزراعة بوسط Zarrouk أو بدائله الاقتصادية (بيكربونات + نترات).', 'Use Zarrouk or low-cost food-grade bicarbonate-based nutrient media.'),
    ],
    checklist: [
      p('sp-1', 'المرحلة 1: تصميم أحواض المدار (Raceway Ponds)', 'Phase 1: Raceway Pond & Paddlewheel Setup', [
        'بناء أحواض بطانة غذائية (PE/PVC أبيض) بعمق ماء ضحل 15–20 سم فقط.',
        'تركيب بدالات تحريك (سرعة تدفق 20–30 سم/ث) لضمان تعرض كل خلية للضوء.',
        'تغطية الأحواض ببيت محمي وشبك تظليل 30–50% للتحكم بالضوء والحرارة.',
      ], [
        'Line shallow raceways (15–20 cm water depth) with food-grade white liner.',
        'Fit paddlewheel flowing at 20–30 cm/s for uniform light cycling.',
        'Enclose under greenhouse film + 30–50% shade cloth for new inoculations.',
      ]),
      p('sp-2', 'المرحلة 2: تحضير الوسط القلوي والتلقيح', 'Phase 2: Alkaline Media & Inoculation', [
        'تجهيز ماء مفلتر خالٍ من الكلور وإضافة بيكربونات الصوديوم، الملح، النيتروجين، والفوسفور.',
        'إضافة لقاح نقي (Arthrospira platensis) بنسبة 1:5 إلى 1:10 تدريجياً.',
        'الحفاظ على تظليل إضافي أول أسبوعين حتى يصل عمق سيكي إلى < 4 سم.',
      ], [
        'Mix dechlorinated filtered water with food-grade bicarbonate, salts, N & P.',
        'Inoculate clean Arthrospira strain at 1:5 to 1:10 step-up ratio.',
        'Shade extra during first 2 weeks until Secchi depth hits < 4 cm.',
      ]),
      p('sp-3', 'المرحلة 3: المتابعة اليومية ونقاوة السلالة', 'Phase 3: Daily Microscopy & Nutrient Dosing', [
        'قياس pH والحرارة والسيكي يومياً، وتفقد الخيوط الحلزونية بالمجهر أسبوعياً.',
        'تعويض المغذيات المستهلكة بعد كل حصاد (يوريا/نترات وفوسفور وحديد مخلبي).',
        'حظر الحصاد بعد الغروب وتنظيف جدران الحوض من التكتلات المتعفنة.',
      ], [
        'Check pH, temp, Secchi daily; inspect spiral trichomes under microscope weekly.',
        'Replenish N, P, Fe, and bicarbonate proportionally to biomass harvested.',
        'Harvest at cool morning hours and skim dead surface clumps.',
      ]),
      p('sp-4', 'المرحلة 4: الترشيح، الغسيل والتجفيف اللطيف', 'Phase 4: Filtration, Pressing & <45°C Drying', [
        'الترشيح عبر شبك دقيق 30–40 ميكرون ثم عصر القماش وغسله لإزالة الملوحة.',
        'بثق خيوط رفيعة (Spaghetti) وتجفيفها شمسياً مظللاً أو كهربائياً عند ≤ 45°م.',
        'طحنها وتعبئتها فوراً بأكياس ألمنيوم مانعة للرطوبة والضوء والأكسجين.',
      ], [
        'Filter over 30–40 µm screen, press gently, and briefly rinse residual salts.',
        'Extrude thin noodles and dry below 45°C to protect phycocyanin.',
        'Seal immediately in UV/oxygen-barrier foil pouches.',
      ]),
    ],
    diagnostics: [
      d('تغير لون الحوض من أخضر مزرق داكن إلى أصفر مصفر باهت', 'Culture shifts from deep blue-green to pale yellow-green', 'نقص النيتروجين، إجهاد ضوئي حاد (شمس مباشرة لحوض مخفف)، أو حرارة > 40°م.', 'Nitrogen starvation, photo-bleaching from high UV, or heat > 40°C.', 'إضافة 50% تظليل فوراً، قياس وتصحيح النيتروجين/الحديد، وتخفيف درجة الحرارة.', 'Add 50% shade cloth immediately, dose N + chelated Fe, cool water.'),
      d('رغوة كثيفة بيضاء أو بقع طحالب خيطية متكتلة ورائحة غير مستحبة', 'Thick foam, clumped wild algae, or foul odor', 'تراجع pH تحت 9.0 مما سمح بغزو أوليات/طحالب غريبة، أو حرارة مفرطة.', 'pH dropped below 9.0 allowing wild algae/protozoa contamination.', 'رفع القلوية ببيكربونات الصوديوم إلى pH 10.0، كشط التكتلات، وفحص مجهري.', 'Restore pH to 10.0 with bicarbonate, skim clumps, verify via microscope.'),
      d('لون المسحوق المجفف باهت مع رائحة سمكية قوية', 'Dull brownish powder with strong fishy odor', 'تجفيف بحرارة مرتفعة (> 55°م) أو رطوبة تخزين عالية وتأكسد الدهون.', 'Over-temperature drying (> 55°C) or moist storage causing oxidation.', 'خفض حرارة التجفيف لـ ≤ 45°م مع تيار هواء جاف وتفريغ الهواء عند التعبئة.', 'Keep drying ≤ 45°C with rapid airflow and vacuum/nitrogen pack.'),
    ],
    economics: {
      cycleAr: 'حصاد مستمر كل 2–3 أيام (أغزر إنتاج بروتين/هكتار في العالم)',
      cycleEn: 'Continuous harvest every 2–3 days during warm season',
      mainCostDriverAr: 'بيكربونات الصوديوم والمغذيات النقية والتجفيف (50–60%)',
      mainCostDriverEn: 'Food-grade bicarbonate, nutrients, and gentle drying (50%–60%)',
      yieldTargetAr: '8 – 15 جم مادة جافة/م²/يوم (بروتين 60–68%)',
      yieldTargetEn: '8–15 g dry biomass/m²/day (~60%–68% crude protein)',
      marginTipAr: 'البيع كمكمل غذائي نقي معبأ أو لمنتجي مستحضرات التجميل يضاعف العائد 4×.',
      marginTipEn: 'Retail dietary capsules or cosmetic-grade phycocyanin multiply price 4×.',
    },
    references: ['FAO A Review on Culture, Production and Use of Spirulina (Circular 1034)', 'Jourdan — Cultivate Your Spirulina Manual'],
  },

  marine_fishing: {
    benchmarks: [
      b('mf-ice', 'نسبة الثلج المجروش إلى السمك على القارب', 'Onboard Flake Ice-to-Fish Ratio', '1 : 1 (و1.5 : 1 صيفاً)', '< 0.5 : 1 (خطر هستامين)', 'كجم ثلج : كجم سمك', 'السمك الأزرق (سردين/تونة) يراكم الهستامين السام سريعاً فوق 4°م.', 'Scombroids (tuna/sardine) form toxic histamine rapidly above 4°C.'),
      b('mf-mesh', 'مقاس عين الشبكة القانونية', 'Legal Minimum Mesh Size', '≥ 40 مم (مربع) أو ≥ 50 مم (معيني)', 'صيد صغار دون سن التكاثر', 'mm', 'حماية الأمهات يضمن استمرار المصيدة وفق قواعد GFCM.', 'Protects juveniles until first spawning under GFCM rules.'),
      b('mf-time', 'الحد الزمني للتبريد بعد رفع الشباك', 'Time-to-Chill After Hauling', '< 15 دقيقة إلى 0–2°م', '> 60 دقيقة مكشوفاً للشمس', 'دقيقة', 'التبريد الفوري يمنع انفجار البطن ويزيد سعر البيع 35%.', 'Immediate chilling avoids belly-burst and lifts dockside price 35%.'),
    ],
    checklist: [
      p('mf-1', 'المرحلة 1: سلامة القارب، الشباك وتجهيز الثلج', 'Phase 1: Vessel Safety, Gear & Ice Loading', [
        'فحص المحرك، الوقود الاحتياطي، سترة النجاة، البوصلة/GPS والاتصال البحري.',
        'تحميل صناديق معزولة مملوءة بثلج مجروش نظيف بنسبة 1:1 للحمولة المتوقعة.',
        'التحقق من مطابقة مقاس عين الشباك والتصاريح والطقس البحري قبل الإبحار.',
      ], [
        'Inspect engine, reserve fuel, lifejackets, GPS/VHF, and weather forecast.',
        'Load insulated fish boxes with clean flake ice (1:1 expected catch).',
        'Verify legal cod-end mesh size and coastal fishing permits.',
      ]),
      p('mf-2', 'المرحلة 2: الصيد المسؤول والانتقائية', 'Phase 2: Selective Catch & Bycatch Care', [
        'تجنب مناطق تكاثر الأمهات والالتزام بفترات الراحة البيولوجية الموسمية.',
        'تحرير الصغار والأنواع غير المستهدفة حية فوراً في البحر.',
        'رفع الشباك بهدوء لتجنب سحق السمك وتلف القشور.',
      ], [
        'Respect seasonal biological closures and nursery habitats.',
        'Release undersized juveniles and non-target species alive immediately.',
        'Haul nets smoothly to minimize crushing and scale loss.',
      ]),
      p('mf-3', 'المرحلة 3: التنظيف، الفرز والتبريد الفوري على المتن', 'Phase 3: Onboard Sorting & Slurry Chilling', [
        'فرز المصيد مباشرة (سردين/أزرق vs أبيض/قشريات) ونزع الأحشاء للأسماك الكبيرة.',
        'غسل السمك بماء بحري نظيف ودفنه بطبقات ثلج مجروش (أو خليط ماء+ثلج 0°م).',
        'تغطية الصناديق بعيداً عن الشمس وعن الوقود ومخلفات المحرك.',
      ], [
        'Sort catch by species/grade and bleed/gut large pelagic fish.',
        'Layer clean fish tightly with flake ice (or 0°C RSW slush).',
        'Keep insulated lids closed away from sun, fuel, and bilge odors.',
      ]),
      p('mf-4', 'المرحلة 4: الإنزال، التسويق وسجل الوقود', 'Phase 4: Landing Hygiene & Voyage Economics', [
        'التفريغ السريع داخل سوق السمك بسلسلة تبريد متواصلة دون كدمات.',
        'البيع المصنف (درجة A فائقة الطراوة vs B) لتحقيق أعلى سعر بالمزاد.',
        'تسجيل المصيد (كجم) مقابل استهلاك الوقود وصيانة الشباك لحساب حصة القارب.',
      ], [
        'Offload swiftly into chilled auction hall without dropping crates.',
        'Market graded A/B boxes separately for top dockside pricing.',
        'Log catch weight, diesel burn, and gear repairs per trip.',
      ]),
    ],
    diagnostics: [
      d('انتفاخ البطن، خياشيم رمادية، ورائحة حامضة/هستامين', 'Soft belly-burst, grey-brown gills, sharp sour odor', 'نقص الثلج المجروش أو تأخر التبريد تحت أشعة الشمس على المتن.', 'Insufficient flake ice or sun exposure delaying chilling.', 'رفع نسبة الثلج إلى 1.5:1 صيفاً واستعمال صناديق معزولة مغلقة.', 'Double ice ratio to 1.5:1 in summer and enforce lidded insulated boxes.'),
      d('تراجع مستمر في كمية الصيد وزيادة نسبة الأسماك الصغيرة', 'Falling catch per trip and high juvenile ratio', 'استخدام عيون شباك ضيقة أو الصيد في موسم التفريخ والتكاثر.', 'Undersized mesh or fishing during spawning closure.', 'الالتزام بالراحة البيولوجية وتكبير عين الشبكة وتغيير مناطق الجهد.', 'Observe spawning closures, upgrade legal mesh, rotate fishing grounds.'),
      d('تضخم فاتورة الوقود مقابل انخفاض عائد الرحلة', 'High diesel burn relative to landing revenue', 'صيانة محرك متأخرة، قارب مثقل بالحشف، أو إبحار عشوائي دون سونار/تيارات.', 'Fouled hull, overdue engine tune-up, or unguided searching.', 'تنظيف قاع القارب، ضبط الخانق، واستخدام خرائط الحرارة السطحية والطقس.', 'Scrape hull fouling, tune injectors, plan trips with SST/weather charts.'),
    ],
    economics: {
      cycleAr: 'رحلات يومية (12–24 ساعة تقليدي) أو أسبوعية (جيب/جر)',
      cycleEn: '12–24h artisanal day trips or multi-day commercial voyages',
      mainCostDriverAr: 'الوقود البحري (35–50%) والثلج وصيانة الشباك والمحرك (20%)',
      mainCostDriverEn: 'Marine diesel (35%–50%), flake ice, and gear upkeep (20%)',
      yieldTargetAr: 'خفض فاقد ما بعد الصيد من 20% إلى < 3% عبر التبريد الفوري',
      yieldTargetEn: 'Cut post-harvest spoilage from 20% to < 3% via rapid icing',
      marginTipAr: 'تصنيف السمك على المتن والبيع المباشر بدرجة A يرفع الدخل الصافي +35%.',
      marginTipEn: 'Onboard grading into insulated A-grade boxes lifts revenue +35%.',
    },
    references: ['FAO Code of Conduct for Responsible Fisheries', 'GFCM Mediterranean Minimum Conservation Reference Sizes', 'CNRDPA Marine Stock & Gear Regulations'],
  },

  inland_fishing: {
    benchmarks: [
      b('if-cpue', 'الجهد الصيدي المستدام (CPUE)', 'Sustainable CPUE & Closed Season', 'حظر الصيد فترة التبويض (ربيع/شتاء)', 'صيد مستمر خلال التكاثر', 'كجم/شباك/يوم', 'احترام الراحة البيولوجية يرفع مخزون السدود 40% خلال موسمين.', 'Respecting spawning bans rebuilds reservoir stocks ~40% in 2 seasons.'),
      b('if-mesh', 'مقاس الشباك الانتقائية في السدود', 'Selective Dam Gillnet Mesh', '≥ 60 مم (حماية الصغار)', '< 40 مم (استنزاف المخزون)', 'mm', 'يسمح بمرور الأسماك الصغيرة لاستدامة الصيد القاري.', 'Allows juveniles to escape and reproduce for future seasons.'),
      b('if-cold', 'زمن التبريد بعد الرفع من السد', 'Post-Landing Time-to-Chill', '< 20 دقيقة إلى 0–2°م', '> 60 دقيقة بلا ثلج', 'دقيقة', 'النقل الحي بماء نظيف جارٍ يزيل طعم الطين (Geosmin).', 'Clean aerated live purging clears muddy geosmin flavor.'),
    ],
    checklist: [
      p('if-1', 'المرحلة 1: الترخيص، القوارب الصغيرة والشباك الانتقائية', 'Phase 1: Permit, Boat Safety & Legal Gear', [
        'استخراج رخصة الصيد القاري ومراجعة حدود السد أو البحيرة وموسم الحظر.',
        'تجهيز قارب ثابت، سترات نجاة، وشباك خيشومية قانونية (≥ 60 مم).',
        'تجهيز صناديق تبريد معزولة بالثلج المجروش أو خزان ماء مهوّى للحي.',
      ], [
        'Secure inland license and verify reservoir boundaries & closed season.',
        'Inspect boat stability, lifejackets, and legal selective gillnets (≥ 60 mm).',
        'Pack insulated ice boxes or aerated live-holding tank.',
      ]),
      p('if-2', 'المرحلة 2: وضع الشباك واستدامة المخزون', 'Phase 2: Net Deployment & Juvenile Release', [
        'وضع الشباك بأعماق وفترات مدروسة (غسق/فجر) دون سد الممرات المائية.',
        'رفع الشباك خلال 6–10 ساعات فقط لتجنب نفوق وفساد السمك بالماء الدافئ.',
        'إعادة إطلاق الأنواع المحمية أو الصغار (مثل الأنقليس الصغير) حية فوراً.',
      ], [
        'Set nets outside narrow channels at dusk/dawn target depths.',
        'Retrieve within 6–10h so warm water does not spoil gilled fish.',
        'Release juveniles and protected species alive immediately.',
      ]),
      p('if-3', 'المرحلة 3: التطهير من الطعم الطيني والتبريد', 'Phase 3: Geosmin Purging & Cold Storage', [
        'حفظ الأسماك الحية في ماء نقي متدفق 24–48 ساعة لتحسين الطعم.',
        'غسل المصيد بماء نظيف وتغطيته بالثلج بنسبة 1:1 داخل صناديق محكمة.',
        'تنظيف الشباك وتجفيفها بالظل لإزالة الوحل والأعشاب الملتصقة.',
      ], [
        'Purge live catch 24–48h in clean aerated flow to clear mud flavor.',
        'Wash and ice catch 1:1 inside sealed insulated boxes.',
        'Clean and shade-dry nets away from harsh UV sun.',
      ]),
      p('if-4', 'المرحلة 4: التصنيع البسيط والتسويق المحلي', 'Phase 4: Value-Add & Local Offtake', [
        'تسويق السمك طازجاً، مقطعاً فيليه، أو مدخناً/مملحاً لرفع سعر البيع.',
        'توثيق المصيد اليومي بالنوع والوزن لمتابعة صحة مخزون السد.',
        'الحفاظ على نظافة الضفاف وعدم ترك خيوط شباك مهملة في الماء.',
      ], [
        'Market fresh, filleted, or smoked/salted for higher local margins.',
        'Record daily species/weight catch log for stock trend awareness.',
        'Remove all torn netting from shorelines to stop ghost fishing.',
      ]),
    ],
    diagnostics: [
      d('طعم أو رائحة طين/أعشاب (Geosmin) في لحم السمك', 'Muddy/earthy geosmin off-flavor in flesh', 'صيد في مياه سدود ضحلة راكدة كثيرة الطحالب صيفاً.', 'Harvest from warm eutrophic shallow reservoir water.', 'تطهير الأسماك الحية في حوض ماء نظيف جارٍ 48 ساعة أو التنظيف والتبهر.', 'Purge live fish 48h in clean flowing water before processing.'),
      d('انخفاض متوسط وزن الأسماك المصطادة عاماً بعد عام', 'Declining average fish weight year over year', 'الصيد الجائر بشباك ضيقة وإهمال فترات التبويض.', 'Overfishing with small mesh and ignoring spawning bans.', 'رفع مقاس عين الشبكة وإعطاء السد راحة خلال فترة التفريخ.', 'Shift to larger selective mesh and honor spawning closures.'),
      d('فساد السمك وتلين اللحم قبل وصوله للسوق', 'Soft mushy flesh prior to market arrival', 'ترك السمك في الشباك فترة طويلة أو نقله بدون ثلج.', 'Long net soak times in warm water or un-iced transport.', 'تقصير مدة النقع لـ 6–8 ساعات والتبريد الفوري 1:1 بالثلج.', 'Shorten soak time to 6–8h and ice immediately 1:1.'),
    ],
    economics: {
      cycleAr: 'مواسم صيد منظمة (8–9 أشهر بالسنة خارج فترة التبويض)',
      cycleEn: 'Managed seasonal inland fishing (8–9 months/year)',
      mainCostDriverAr: 'الشباك والصيانة، الثلج، ونقل التبريد للسوق المحلي (50–60%)',
      mainCostDriverEn: 'Nets, ice, and chilled transport to inland towns (50%–60%)',
      yieldTargetAr: 'استدامة طويلة الأمد مع هامش ربح مرتفع بالتسويق المباشر',
      yieldTargetEn: 'Sustained zero-feed wild catch with strong local direct-sale margins',
      marginTipAr: 'بيع الفيليه أو السمك المدخن/المطهو يضاعف سعر الكيلو مقارنة بالخام.',
      marginTipEn: 'Selling clean fillets or smoked inland fish doubles price per kg.',
    },
    references: ['FAO Inland Fisheries Management Guidelines', 'CNRDPA — دليل الصيد القاري في السدود والبحيرات الجزائرية'],
  },

  aquaponics: {
    benchmarks: [
      b('ap-ratio', 'نسبة علف الأسماك لمساحة النبات (FPR)', 'Feed Rate Ratio', '40–50 (ورقيات) | 60–100 (مثمرات)', '< 25 أو > 120', 'جم علف/م²/يوم', 'معدل 50 جم علف/يوم يغذي ~1 م² خس بكفاءة متكاملة.', 'UVI rule: 50 g fish feed/day sustains ~1 m² leafy greens.'),
      b('ap-ph', 'حموضة التسوية الثلاثية (سمك/بكتيريا/نبات)', 'Compromise Ecosystem pH', '6.8 – 7.0', '< 6.2 أو > 7.6', 'pH', 'الحل الوسط الذهبي بين السمك (7.5)، النترتة (7.5)، والنبات (6.0).', 'Golden balance across fish, nitrifying bacteria, and plant roots.'),
      b('ap-do', 'الأكسجين في الأحواض والمرشح الحيوي', 'Tank & Biofilter DO', '> 6.0', '< 4.0 (فشل النترتة)', 'mg/L', 'بكتيريا النترتة تستهلك أكسجيناً كثيفاً لتحويل الأمونيا لنترات.', 'Nitrifying bacteria consume heavy DO converting NH₃ to NO₃⁻.'),
    ],
    checklist: [
      p('ap-1', 'المرحلة 1: الموازنة الهيدروليكية والتصميم المغلق', 'Phase 1: Hydraulic Balance & Sump Design', [
        'تحديد نوع النظام: أحواض حصى (Media Bed)، قنوات NFT، أو طوافات DWC.',
        'إضافة فلتر ترسيب صلب (Swirl/Radial Flow) قبل المرشح الحيوي والنباتات.',
        'ضبط دورة تدوير كاملة لحجم حوض السمك عبر النباتات كل ساعة (1–2×/ساعة).',
      ], [
        'Select layout: Media Bed, DWC rafts, or NFT channels matched to crop.',
        'Install swirl/radial solids separator before biofilter and plant beds.',
        'Size pump to cycle fish tank volume once every 30–60 minutes.',
      ]),
      p('ap-2', 'المرحلة 2: تدوير البكتيريا النافعة (Cycling)', 'Phase 2: Biofilter Cycling (4–6 Weeks)', [
        'إطلاق النترتة بمصدر أمونيا تدريجي حتى تستقر البكتيريا (NH₃=0، NO₂⁻=0، NO₃⁻>20).',
        'عدم إنزال كامل كثافة الأسماك قبل انتهاء دورة النترتة تماماً.',
        'تركيب طوارئ هواء وكهرباء (مضخة هواء 12V احتياطية).',
      ], [
        'Cycle nitrifiers until NH₃ = 0, NO₂⁻ = 0, and NO₃⁻ rises steadily.',
        'Avoid full fish stocking until biofilter matures fully.',
        'Add 12V solar/battery backup air pump for power outages.',
      ]),
      p('ap-3', 'المرحلة 3: ضبط pH والمغذيات الصغرى الآمنة', 'Phase 3: Compromise pH & Safe Micros', [
        'رفع pH المنخفض بهيدروكسيد الكالسيوم Ca(OH)₂ أو البوتاسيوم KOH (يفيد النبات!).',
        'تعويض نقص الحديد بإضافة حديد مخلبي DTPA الآمن على الأسماك (2–3 mg/L).',
        'حظر المبيدات الكيميائية داخل النظام لحماية الأسماك والبكتيريا.',
      ], [
        'Buffer dropping pH gently using Ca(OH)₂ and KOH (doubles as plant food!).',
        'Dose fish-safe Fe-DTPA chelate (2–3 mg/L) when young leaves pale.',
        'Ban synthetic pesticides; use biological IPM strictly.',
      ]),
      p('ap-4', 'المرحلة 4: الحصاد المتزامن والحفاظ على النسبة', 'Phase 4: Staggered Harvest & Economics', [
        'زراعة وحصاد متدرج للخضار أسبوعياً حتى لا تنقطع قدرة تنقية الماء.',
        'بيع الخضار العضوية الطازجة مع الأسماك لنفس الزبائن (سلة عائلية/مطاعم).',
        'توثيق توفير المياه (توفير 90% مقارنة بالزراعة التقليدية).',
      ], [
        'Stagger planting/harvesting weekly so nitrate uptake stays constant.',
        'Bundle pesticide-free greens + fresh fish for restaurant subscriptions.',
        'Track ~90% water savings versus open-field soil agriculture.',
      ]),
    ],
    diagnostics: [
      d('اصفرار الأوراق الحديثة للنبات رغم صحة الأسماك', 'Interveinal chlorosis on young leaves while fish look fine', 'نقص الحديد المخلبي أو ارتفاع pH فوق 7.4 يمنع امتصاص الحديد.', 'Iron deficiency or alkaline pH > 7.4 locking out Fe.', 'إضافة حديد مخلبي Fe-DTPA (2 mg/L) وخفض pH تدريجياً إلى 6.8–7.0.', 'Dose Fe-DTPA (2 mg/L) and gently buffer pH back to 6.8–7.0.'),
      d('تلف جذور النبات ورائحة كبريت بالحصى وارتفاع نيتريت', 'Dark slimy plant roots, sulfur odor, rising nitrite', 'انسداد الجذور برواسب علف السمك بسبب ضعف فلتر الترسيب الأولي.', 'Solids accumulation causing anaerobic root rot and fouling.', 'تنظيف فلتر الرواسب يومياً، زيادة تهوية الجذور، وتقليل كثافة العلف مؤقتاً.', 'Flush swirl filter daily, aerate root zone, reduce feed rate briefly.'),
      d('ارتفاع الأمونيا أو هبوط pH الحاد تحت 6.2', 'Spiking ammonia or pH crashing below 6.2', 'تفاعل النترتة يستهلك القلوية طبيعياً مما يوقف البكتيريا فجأة.', 'Nitrification consumes carbonate alkalinity naturally until pH collapses.', 'إضافة Ca(OH)₂/KOH تدريجياً لرفع pH إلى 6.8 وفحص الأكسجين.', 'Buffer steadily with Ca(OH)₂/KOH back to pH 6.8 and check DO.'),
    ],
    economics: {
      cycleAr: 'ورقيات كل 30–40 يوماً + أسماك كل 6–8 أشهر (دخل مزدوج)',
      cycleEn: 'Leafy greens every 30–40d + fish every 6–8 mo (dual revenue)',
      mainCostDriverAr: 'التجهيز الأولي للمضخات والأحواض (65%)؛ التشغيل كهرباء وعلف سمك',
      mainCostDriverEn: 'Initial tank/plumbing CAPEX (65%); OPEX is feed & pump power',
      yieldTargetAr: 'توفير 90% من المياه واستثمار مزدوج لنفس المتر المربع',
      yieldTargetEn: '~90% water savings with dual protein + produce yield per m²',
      marginTipAr: 'الأعشاب العطرية (ريحان، نعناع، خس ملون) تدرّ 70–80% من أرباح الأكوابونيك.',
      marginTipEn: 'Culinary herbs (basil, mint, gourmet lettuce) generate 70–80% of profit.',
    },
    references: ['FAO Small-Scale Aquaponic Food Production (Technical Paper 589)', 'UVI Aquaponics Standard'],
  },

  mullet: {
    benchmarks: [
      b('mu-do', 'الأكسجين المذاب وملوحة البوري', 'Mullet DO & Salinity Window', 'DO ≥ 5.0 mg/L | 0–35 ppt', 'DO < 2.8 mg/L | NH₃ > 0.04', 'mg/L & ppt', 'البوري يتحمل العذبة والمالحة لكنه حساس لنقص الأكسجين فجراً.', 'Euryhaline (0–35 ppt) yet sensitive to pre-dawn hypoxia.'),
      b('mu-cp', 'البروتين الغذائي للزريعة والتسمين', 'Mullet Dietary Protein', '34–38% ← 26–30%', '< 22% CP', '% CP', 'يرعى الفتات والطحالب بالقاع فيخفض معامل التحويل لـ 1.2–1.5.', 'Detritus grazing in green-water ponds cuts eFCR to 1.2–1.5.'),
      b('mu-poly', 'نسبة الدمج في الاستزراع المتعدد', 'Polyculture Share', '15% – 25% من إجمالي السمك', '> 40% بلا تغذية', '% من المخزون', 'منظف بيئي ممتاز لقاع الحوض بجانب البلطي أو الكارب.', 'Ideal ecological bottom cleaner beside tilapia or carp.'),
    ],
    checklist: [
      p('mu-1', 'المرحلة 1: تحضير الأحواض وتوفير الزريعة المرخصة', 'Phase 1: Pond Prep & Licensed Seed', [
        'تجفيف الحوض وتكلس القاع وتسميده لإنتاج غذاء القاع الطبيعي.',
        'جلب زريعة بوري مرخصة والتأكد من نقاوة النوع (Mugil cephalus).',
        'تركيب شباك حاجزة لمنع القفز (البوري سمك قافز ماهر!).',
      ], [
        'Sun-dry, lime, and fertilize earthen pond for benthic productivity.',
        'Source licensed Mugil cephalus seed verified by species.',
        'Raise net jump-barriers around tank edges (mullet leap actively).',
      ]),
      p('mu-2', 'المرحلة 2: الأقلمة اللطيفة للملوحة والتغذية', 'Phase 2: Salinity Acclimation & Feeding', [
        'أقلمة الزريعة تدريجياً (لا تتجاوز 2–3 ppt/ساعة عند النقل للعذبة).',
        'تقديم علف مطحون/حبيبات ناعمة (بروتين 34%) مع الاستفادة من الطحالب.',
        'إدماجه بنسبة 15–25% مع البلطي أو الكارب لتحسين بيئة القاع.',
      ], [
        'Acclimate salinity gradually (≤ 2–3 ppt/hour toward freshwater).',
        'Feed fine pellets (34% CP) complementing natural benthic film.',
        'Co-stock 15–25% with tilapia or carp to clean pond bottom.',
      ]),
      p('mu-3', 'المرحلة 3: التعامل الهادئ والوقاية من سقوط القشور', 'Phase 3: Gentle Handling & Scale Care', [
        'تجنب الإمساك العنيف بالشباك لأن قشور البوري تسقط بسهولة وتصاب بـ Saprolegnia.',
        'مراقبة الأكسجين فجراً والحرارة (المدى الأمثل 18–28°م).',
        'حفظ نظافة الحوض لمنع الطعم الطيني عند التسمين العذب.',
      ], [
        'Handle minimally with soft knotless nets to avoid scale loss/fungus.',
        'Track dawn DO and hold temp ideally 18–28°C.',
        'Prevent excessive sludge buildup to avoid earthy off-flavors.',
      ]),
      p('mu-4', 'المرحلة 4: الحصاد، البوتارغ وتثمين الإناث', 'Phase 4: Harvest & Bottarga Processing', [
        'الفرز والتصويم 48 ساعة في ماء جارٍ نظيف لتحسين الطعم.',
        'استغلال بطارخ الإناث الناضجة خريفاً لتجفيف البوتارغ (Boutargue).',
        'التبريد الفوري بالثلج والتسويق كسمك بلدي فاخر.',
      ], [
        'Purge/fast 48h in flowing clean water prior to harvest.',
        'Process ripe autumn female roe into high-value cured Bottarga.',
        'Chill on ice immediately for premium coastal/local markets.',
      ]),
    ],
    diagnostics: [
      d('تآكل أبيض قطني على الجسم بعد الفرز أو شتاءً', 'White cottony patches on body after handling or cold snap', 'سقوط قشور وإصابة بفطر Saprolegnia أو بكتيريا Aeromonas.', 'Lost scales infected by Saprolegnia fungus or Aeromonas.', 'تجنب الفرز في الماء البارد (< 16°م)، إضافة ملح خفيف (1–3 ppt) وعلاج وقائي.', 'Avoid handling below 16°C; hold mild salinity (1–3 ppt) to aid healing.'),
      d('قفز عصبي للأسماك أو تجمع فجراً بالسطح', 'Frantic jumping or gulping at dawn surface', 'نقص أكسجين مذاب (< 3 mg/L) أو هبوط مفاجئ بالضغط.', 'Dawn dissolved oxygen crash (< 3 mg/L).', 'تشغيل البدالات فوراً وتجديد جزئي للماء وتغطية الحواف بشباك.', 'Activate aerators immediately, flush water, secure jump netting.'),
      d('طعم طيني واضح عند البيع في أحواض المياه العذبة', 'Muddy geosmin flavor in freshwater pond harvest', 'تراكم الطحالب الزرقاء الخضراء (Cyanobacteria) بالقاع الراكد.', 'Benthic cyanobacteria bloom producing geosmin.', 'نقل السمك لماء نظيف جارٍ لمدة 3–5 أيام قبل التسويق.', 'Purge harvested mullet 3–5 days in clean flowing water.'),
      d('إجهاد واضح وخمول عصراً عند استخدام مياه ري أو صرف زراعي', 'Afternoon stress & lethargy using canal or drainage water', 'تقلب القلوية والعناصر الصغرى أو ارتفاع NH₃ السامة مع pH > 8.0 عصراً.', 'Alkalinity/micro-element shifts or afternoon NH₃ surge at pH > 8.0.', 'فحص مصدر المياه بانتظام واستخدام حاسبة الأمونيا (NH₃) وتخفيف الحمل العضوي بالقاع.', 'Screen source water routinely, run NH₃ calculator below, avoid raw manure overload.'),
    ],
    economics: {
      cycleAr: '10 – 14 شهراً للوصول إلى وزن تسويقي 350 – 600 جم',
      cycleEn: '10–14 months to reach 350–600 g market size',
      mainCostDriverAr: 'الأعلاف (50–60%) مع انخفاض واضح في الاستزراع المتعدد',
      mainCostDriverEn: 'Feed (50%–60%); much lower in green-water polyculture',
      yieldTargetAr: 'بطارخ البوري المجففة (Boutargue) تضاعف عائد الأنثى 3 مرات',
      yieldTargetEn: 'Cured mullet roe (Bottarga) triples revenue per female',
      marginTipAr: 'دمج البوري مع البلطي واستخراج البوتارغ يرفع هامش الربح فوق 45%.',
      marginTipEn: 'Polyculture plus Bottarga curing pushes gross margins > 45%.',
    },
    references: [
      'FAO Mugil cephalus Cultured Aquatic Species Fact Sheet',
      'CNRDPA — استزراع البوري في الأحواض والسدود الجزائرية',
      'أ.د. زينب عطية نجدي وآخرون — تطبيقات في الاستزراع السمكي وإدارة الأمونيا (المعمل المركزي لبحوث الثروة السمكية، مصر)',
      'أ.د. عمرو محمد النجعاوي — تأثير استخدام المخلفات الزراعية في تسميد الأحواض السمكية وإدارة جودة المياه (جامعة عين شمس، مصر)',
    ],
  },

  eel: {
    benchmarks: [
      b('ee-cp', 'البروتين والدهن في علف الأنقليس', 'Eel Paste / Pellet Protein & Fat', '45–50% CP | 14–22% دهن', '< 40% CP', '% DM', 'سمك لاحم عالي الطاقة يحتاج دقيق سمك عالي الهضم وزيت سمك.', 'Strict carnivore needing high-fishmeal digestible paste/pellets.'),
      b('ee-temp', 'المدى الحراري للأنقليس الأوروبي', 'Anguilla anguilla Thermal Zone', '22 – 25°م', '< 12°م (صوم/دفن)', '°C', 'تحت 12°م يدفن نفسه في الطين ويوقف التغذية كلياً.', 'Below 12°C eels burrow and halt feeding.'),
      b('ee-grade', 'الفرز الدوري لمنع الافتراس', 'Mandatory Size Grading', 'كل 4 – 6 أسابيع', 'تفاوت طول > 30%', 'أسابيع', 'ترك تفاوت الحجم يؤدي لافتراس الكبار للزريعة الصغيرة.', 'Without regular grading, large eels cannibalize smaller elvers.'),
    ],
    checklist: [
      p('ee-1', 'المرحلة 1: التراخيص القانونية (CITES) ونظام RAS المظلم', 'Phase 1: CITES Permits & Dark RAS Setup', [
        'التحقق من التراخيص القانونية والحصص (CNRDPA/CITES بالجزائر وتونس).',
        'تصميم أحواض RAS مظللة معزولة حرارياً (22–25°م) مع أغطية محكمة (يخرج بالليل!).',
        'تجهيز مرشحات بيولوجية عالية الكفاءة وأكسجين نقي ومولد طوارئ.',
      ], [
        'Secure national/CITES quotas and full traceability records.',
        'Build insulated, dim-lit escape-proof RAS tanks (22–25°C).',
        'Size heavy nitrification biofilter, oxygen injector, and backup generator.',
      ]),
      p('ee-2', 'المرحلة 2: تدريب زريعة الزجاج (Weaning) على العلف', 'Phase 2: Glass-Eel Weaning to Paste', [
        'أقلمة الزريعة حرارياً وإبقاء إضاءة خافتة وحرارة 23–25°م.',
        'التدريب بعلف طازج/عجينة عالية البروتين (48–50%) ثم حبيبات مقذوفة.',
        'التغذية فوق صوانٍ معلقة ومراقبة الاستهلاك بدقة لمنع تعفن الماء.',
      ], [
        'Acclimate glass eels gently under dark calm lighting at 23–25°C.',
        'Wean onto high-protein paste (48–50% CP) before extruded pellets.',
        'Feed on suspended trays to keep water clean and measure intake.',
      ]),
      p('ee-3', 'المرحلة 3: الفرز الحجمي المنتظم وفحص الطفيليات', 'Phase 3: Frequent Grading & Health Screen', [
        'فرز القطيع كل 4–6 أسابيع وتوحيد الأحجام داخل كل حوض.',
        'فحص الخياشيم من طفيلي Anguillicola/Monogeneans بانتظام.',
        'الحفاظ على الأمونيا < 0.02 والنيتريت < 0.1 والـ DO > 6.5 mg/L.',
      ], [
        'Grade every 4–6 weeks strictly to suppress cannibalism.',
        'Inspect gills/swim-bladder for Anguillicola or monogeneans.',
        'Hold NH₃ < 0.02, NO₂⁻ < 0.1, and DO > 6.5 mg/L.',
      ]),
      p('ee-4', 'المرحلة 4: التصويم والنقل الحي للتصدير', 'Phase 4: Purging & Live Export Dispatch', [
        'تصويم الأنقليس 5–7 أيام في ماء بارد نظيف (12–15°م) لتفريغ الأمعاء.',
        'الفرز لدرجات التصدير (200–400 جم أو > 800 جم) وفق طلب السوق.',
        'النقل الحي في خزانات معزولة مهوّاة مع وثائق التتبع القانونية.',
      ], [
        'Purge/fast 5–7 days in chilled clean water (12–15°C).',
        'Sort export grades (200–400 g or > 800 g) for buyers.',
        'Ship live in insulated oxygenated tanks with CITES paperwork.',
      ]),
    ],
    diagnostics: [
      d('تفاوت أحجام شديد واختفاء جزء من الزريعة ليلاً', 'Wide size spread and missing smaller elvers', 'افتراس داخلي بسبب تأخر الفرز أو فرار ليلي من غطاء غير محكم.', 'Cannibalism from skipped grading or nocturnal tank escape.', 'إجراء فرز فوري وإحكام إغلاق حواف الأغطية والفائض بشباك ناعمة.', 'Grade immediately and seal tank rims/overflow pipes tightly.'),
      d('امتناع عن الطعام واحمرار الخياشيم وسباحة عمودية', 'Feed refusal, swollen red gills, vertical gasping', 'طفيلي خيشومي أو ارتفاع الأمونيا/النيتريت أو هبوط أكسجين.', 'Gill parasites, ammonia/nitrite toxicity, or low DO.', 'قياس سريع لـ NH₃/NO₂⁻/DO، فحص خياشيم مجهري، وعلاج بيطري موجه.', 'Test water chemistry immediately, microscopy check gills, treat per vet.'),
      d('بقع جلدية فاتحة أو مخاط كثيف وحكة بالجدران', 'Excess mucus, skin lesions, rubbing tank walls', 'إصابة طفيلية (Ich/Trichodina) أو إجهاد حراري.', 'Ectoparasite bloom (Ich/Trichodina) or thermal stress.', 'تحسين التعقيم UV وتطبيق حمام ملحي/علاجي بإشراف خبير مائي.', 'Boost UV sterilization and run supervised therapeutic bath.'),
    ],
    economics: {
      cycleAr: '14 – 24 شهراً (من زريعة 0.3 جم إلى 200–800 جم للتصدير)',
      cycleEn: '14–24 months (0.3 g glass eel to 200–800 g export grade)',
      mainCostDriverAr: 'الزريعة المرخصة وعلف البروتين البحري والتدفئة في RAS (65–75%)',
      mainCostDriverEn: 'Licensed seed, marine-protein feed, and RAS heating (65%–75%)',
      yieldTargetAr: 'FCR 1.3 – 1.7 | من أعلى الأسماك قيمة تصديرية في العالم',
      yieldTargetEn: 'FCR 1.3–1.7; ultra-high export price in EU/Mediterranean/Asia',
      marginTipAr: 'الالتزام بتراخيص الحصص (CITES/CNRDPA بالجزائر وتونس) والبيع حياً يضمن أعلى عائد.',
      marginTipEn: 'Full quota traceability and live aerated sales unlock top export pricing.',
    },
    references: ['FAO Anguilla anguilla Aquaculture Fact Sheet', 'CITES Appendix II & GFCM Eel Regulations', 'CNRDPA — استزراع وصيد الأنقليس في السدود المغاربية (الطارف / إشكل)'],
  },

  catfish_clarias: {
    benchmarks: [
      b('cf-dens', 'كثافة الاستزراع للقرموط الأفريقي', 'Clarias High-Density Stocking', '40 – 100 (حتى 150 بماء جارٍ)', 'تفاوت أحجام أو NH₃ > 0.08', 'سمكة/م³', 'يتنفس الهواء الجوي عبر عضو شجيري؛ التفاوت الحجمي هو الخطر الأكبر.', 'Air-breathing organ allows high density; cannibalism is primary risk.'),
      b('cf-temp', 'الحرارة المثلى للنمو', 'Optimal Metabolic Temp', '26 – 30°م', '< 18°م (تراجع المناعة)', '°C', 'تحت 20°م تظهر فطريات جلدية وتتوقف الشهية.', 'Below 20°C fungal skin issues rise and feeding slows.'),
      b('cf-cp', 'البروتين الغذائي للبادئ والتسمين', 'Dietary Crude Protein', '40–42% ← 30–34%', '< 26% CP', '%', 'يقبل دمج مسحوق يرقات BSF بنسبة 20–30% بكفاءة ممتازة.', 'Handles 20–30% BSF larval meal substitution smoothly.'),
    ],
    checklist: [
      p('cf-1', 'المرحلة 1: أحواض خرسانية/تاربالين بصرف سفلي', 'Phase 1: Tanks & Bottom-Drain Flushing', [
        'تصميم أحواض ملساء مع مصرف سفلي مركزي وشبك تغطية مانع للقفز.',
        'توفير مصدر ماء يسمح بتبديل يومي 20–50% لإزالة الرواسب الكثيفة.',
        'ضمان حرارة ≥ 25°م (تدفئة/غطاء دفيئة شتاءً).',
      ], [
        'Build smooth concrete/tarpaulin tanks with bottom drains and jump lids.',
        'Size water supply for 20–50% daily waste flushing.',
        'Maintain ≥ 25°C year-round (greenhouse cover for winter).',
      ]),
      p('cf-2', 'المرحلة 2: الاستزراع المتجانس والتغذية العائمة', 'Phase 2: Uniform Stocking & Extruded Feed', [
        'شراء إصبعيات متجانسة (5–10 جم) لتجنب التفاوت المبكر.',
        'التغذية بعلف عائم عالي البروتين (2–4 وجبات/يوم حسب الحرارة).',
        'عدم ترك علف زائد يتعفن في القاع ويرفع الأمونيا.',
      ], [
        'Stock strictly uniform juveniles (5–10 g) to curb cannibalism.',
        'Deliver extruded floating pellets (2–4 meals/day scaled by temp).',
        'Stop each meal once feeding slows to prevent fouling.',
      ]),
      p('cf-3', 'المرحلة 3: الفرز الإلزامي كل 3 أسابيع وتجديد الماء', 'Phase 3: 3-Week Grading & Sludge Flush', [
        'الفرز كل 2–3 أسابيع خلال أول شهرين وفصل الأسماك الأكبر (Jumpers).',
        'تصريف الرواسب يومياً قبل التغذية أو بعدها بانتظام.',
        'تغذية معتدلة وتجنب الإفراط في الطحالب واللون الأخضر الكثيف.',
      ], [
        'Grade every 2–3 weeks in early months to separate fast-growing jumpers.',
        'Flush bottom sludge daily to control ammonia and bacteria.',
        'Replace water smoothly to prevent harsh bacterial blooms.',
      ]),
      p('cf-4', 'المرحلة 4: التصويم والتدخين/التقطيع فيليه', 'Phase 4: Purging & Value-Added Processing', [
        'تصويم القرموط 24 ساعة في ماء نظيف قبل التسويق.',
        'البيع حياً، أو فيليه نظيف، أو مدخن لرفع سعر الكيلو +60%.',
        'توظيف مياه الصرف الغنية بالنيتروجين لري الخضار والأعلاف.',
      ], [
        'Fast 24h in clean water prior to harvest.',
        'Offer live, clean fillets, or smoked catfish for +60% margin.',
        'Reuse nutrient-rich effluent to irrigate forage or vegetable plots.',
      ]),
    ],
    diagnostics: [
      d('أسماك كبيرة ممتلئة البطن ونقص واضح في العدد', 'Plump jumpers alongside vanishing cohort counts', 'افتراس داخلي (Cannibalism) لعدم الفرز الحجمي أو الجوع.', 'Cannibalism driven by size gap or missed feeding.', 'فرز فوري لأحجام متقاربة وزيادة عدد الوجبات اليومية المنتظمة.', 'Grade immediately by size and increase evenly spread meals.'),
      d('ذوبان الشوارب وبقع حمراء/بيضاء على الجلد (Crack-head)', 'Eroded barbels, pale skin ulcers, cracked skull line', 'سوء جودة الماء (NH₃ عالية)، فطريات بالماء البارد، أو نقص فيتامين C.', 'Poor water quality, cold-water fungi, or vitamin C deficiency.', 'تبديل 50% ماء فوراً، رفع الحرارة لـ 27°م، وإضافة ملح خفيف وفيتامين C.', 'Flush 50% water, raise temp to 27°C, supplement salt/vitamin C.'),
      d('انتفاخ البطن وطفو رأسي غير متزن', 'Swollen belly and head-up vertical floating', 'تسمم بكتيري (Aeromonas) أو عفونة علف رطب منتهي الصلاحية.', 'Bacterial septicemia or rancid/moldy feed bloat.', 'وقف العلف 48 ساعة، تجديد الماء، واستبدال العلف وعزل المصاب.', 'Fast 48h, flush tanks, discard bad feed, isolate severe fish.'),
    ],
    economics: {
      cycleAr: '4.5 – 6 أشهر للوصول إلى وزن 800 – 1200 جم (أسرع سمك عذب)',
      cycleEn: '4.5–6 months to 800–1200 g (fastest freshwater fish)',
      mainCostDriverAr: 'العلف العائم (65%) وتجديد المياه يومياً لمنع تعفن القاع',
      mainCostDriverEn: 'Floating feed (65%) and daily water exchange',
      yieldTargetAr: 'FCR 1.1 – 1.4 | إنتاجية تصل إلى 80–120 كجم/م³',
      yieldTargetEn: 'FCR 1.1–1.4; production up to 80–120 kg/m³',
      marginTipAr: 'الفرز كل 3 أسابيع والتدخين/التقطيع فيليه يرفع القيمة التسويقية 60%.',
      marginTipEn: '3-weekly grading plus smoking/filleting boosts retail value 60%.',
    },
    references: ['FAO Clarias gariepinus Technical Profile', 'WorldFish African Catfish Grow-Out Manual'],
  },

  pikeperch_trout: {
    benchmarks: [
      b('pt-do', 'الأكسجين المذاب الإلزامي', 'Mandatory Coldwater DO', '7.5 – 10.5', '< 5.5 (اختناق سريع)', 'mg/L', 'الأسماك النهرية الباردة لا تحتمل أي هبوط بالأكسجين.', 'Salmonids/percids require ≥ 7.5 mg/L DO continuously.'),
      b('pt-temp', 'الحرارة: تراوت vs ساندر', 'Temp: Trout vs Pikeperch', 'تراوت 12–16°م | ساندر 20–24°م', 'تراوت > 21°م | ساندر > 28°م', '°C', 'الترويت يحتاج ينابيع أو مرتفعات جبلية باردة صيفاً.', 'Rainbow trout strictly requires spring/mountain water < 18°C.'),
      b('pt-cp', 'البروتين والدهن للعلف اللاحم', 'Carnivore Protein & Lipid', '44–48% CP | 14–18% دهن', '< 40% CP', '%', 'أوميغا-3 البحرية ضرورية لمنع تنكس الكبد الدهني.', 'Marine omega-3 (EPA/DHA) prevents fatty liver disease.'),
    ],
    checklist: [
      p('pt-1', 'المرحلة 1: قياس حرارة الينبوع ومعدل التدفق', 'Phase 1: Spring Temp & Raceway Hydraulics', [
        'تأكيد ثبات حرارة الماء صيفاً تحت 18°م للتراوت أو 25°م للساندر.',
        'إنشاء قنوات اسمنتية متتالية (Raceways) بمدرجات تهوية شلالية.',
        'تركيب حساسات أكسجين آلية وإنذار فوري مع أسطوانة أكسجين طوارئ.',
      ], [
        'Verify peak summer water stays < 18°C (trout) or < 25°C (pikeperch).',
        'Build stepped raceways with cascading gravity aeration.',
        'Install automated DO probes/alarms plus emergency liquid O₂.',
      ]),
      p('pt-2', 'المرحلة 2: الأقلمة والتغذية عالية الهضم', 'Phase 2: Stocking & High-Energy Feed', [
        'إنزال زريعة خالية من فيروسات IPN/VHS مع أقلمة حرارية دقيقة.',
        'إطعام علف مقذوف غني بالبروتين (45%) بدون إفراط لتجنب تلوث المياه.',
        'تقليل شدة الضوء للساندر لتقليل الإجهاد ورفع الإقبال على العلف.',
      ], [
        'Stock IPN/VHS-certified fingerlings with careful thermal matching.',
        'Feed high-energy 45% CP extruded pellets scaled to temp.',
        'Keep low dim lighting for pikeperch to reduce stress.',
      ]),
      p('pt-3', 'المرحلة 3: النظافة الصحية والفرز', 'Phase 3: Hygiene & Size Grading', [
        'إزالة الأسماك النافقة والرواسب يومياً وتنظيف شبكات المداخل.',
        'فرز ساندر/تراوت دورياً لمنع افتراس الصغار ورفع التجانس.',
        'مراقبة صحة الخياشيم والتنفس بعد كل تغير في درجة الحرارة.',
      ], [
        'Clean intake screens and siphon mortalities/waste daily.',
        'Grade periodically to maximize uniformity and halt nipping.',
        'Monitor gill clarity closely following thermal or flow changes.',
      ]),
      p('pt-4', 'المرحلة 4: الحصاد والتبريد الفوري', 'Phase 4: Fast Chill & Gourmet Markets', [
        'تصويم 48 ساعة في ماء بارد صافٍ قبل الصيد.',
        'التبريد الفوري بخليط ثلج 0°م والتسويق للمطاعم الراقية والفنادق.',
        'بيع الساندر/الترويت فيليه طازج أو مدخن لزيادة هامش الربح.',
      ], [
        'Fast 48h in clear cold flow before harvesting.',
        'Chill straight into 0°C ice slurry for premium hotels/restaurants.',
        'Offer smoked or fresh boneless fillets to expand margins.',
      ]),
    ],
    diagnostics: [
      d('تجمع الأسماك عند الشلال/المدخل ولهث شديد', 'Crowding inlet waterfall with rapid opercular flaring', 'هبوط الأكسجين (< 6 mg/L) أو ارتفاع حرارة الينبوع صيفاً.', 'Low DO (< 6 mg/L) or summer stream heating.', 'إيقاف العلف فوراً، تشغيل أكسجين طوارئ/رشاشات، وتخفيف الكثافة.', 'Halt feed, open emergency O₂/splashing, lower stocking biomass.'),
      d('تآكل الزعنفة الظهرية وبقع رمادية وتقرحات', 'Frayed dorsal fins and grey necrotic patches', 'ازدحام شديد أو عدوى بكتيرية (Flavobacterium/Columnaris).', 'Crowding aggression or Flavobacterium gill/fin rot.', 'خفض الكثافة، تحسين سرعة التدفق، وفحص بيطري للعلاج.', 'Lower density, boost water velocity, verify pathogen with vet.'),
      d('خياشيم شاحبة وبطء نمو رغم توفر العلف', 'Pale gills and stalled growth despite full meals', 'أمراض طفيلية أو علف قديم منخفض أوميغا-3/فيتامينات.', 'Gill parasites or oxidized/low-omega-3 feed.', 'استبدال العلف بطازج مخزن بارداً وفحص خياشيم مجهري.', 'Switch to fresh chilled feed and run microscopic gill check.'),
    ],
    economics: {
      cycleAr: '10 – 14 شهراً (تراوت 300–450 جم) | 14 – 20 شهراً (ساندر 0.8–1.5 كجم)',
      cycleEn: '10–14 mo (trout 300–450 g) | 14–20 mo (pikeperch 0.8–1.5 kg)',
      mainCostDriverAr: 'العلف البحري الفاخر (55–65%) وضخ/تأمين الأكسجين النقي',
      mainCostDriverEn: 'High-protein marine feed (55%–65%) and oxygenation/pumping',
      yieldTargetAr: 'eFCR 1.1 – 1.3 (الأفضل بين الأسماك) وسعر سوق فاخر',
      yieldTargetEn: 'eFCR 1.1–1.3 with strong premium restaurant pricing',
      marginTipAr: 'استثمار الينابيع الجبلية بالجاذبية يلغي فاتورة الكهرباء كلياً.',
      marginTipEn: 'Gravity-fed mountain spring raceways cut pumping power to zero.',
    },
    references: ['FAO Oncorhynchus mykiss & Sander lucioperca Manuals', 'CNRDPA — تربية الترويت والساندر في المياه القارية الجزائرية'],
  },

  mushroom: {
    benchmarks: [
      b('ms-rh', 'الرطوبة النسبية (التحضين ← الإثمار)', 'Chamber RH% (Spawn Run → Fruiting)', '60–70% ← 85–92%', '< 70% أثناء الإثمار (جفاف/تشقق)', '% RH', 'رطوبة الإثمار العالية ضرورية لتفادي تشقق حواف القبعات وتوقف النمو.', 'High fruiting RH stops cap cracking, curling, and pin abortion.'),
      b('ms-co2', 'ثاني أكسيد الكربون (CO₂) والهواء النقي', 'CO₂ Level: Incubation vs Fruiting', '1500–5000 ← 500–800 ppm', '> 1200 ppm أثناء الإثمار', 'ppm', 'ارتفاع CO₂ أثناء الإثمار ينتج سيقاناً طويلة رفيعة وقبعات صغيرة جداً.', 'Excess CO₂ during fruiting stretches stems and dwarfs caps.'),
      b('ms-be', 'الكفاءة البيولوجية (المردود لكل 100 كجم جاف)', 'Biological Efficiency (BE)', '75% – 110% (محاري) | 55% – 85% (أبيض)', '< 45% (نقص بسترة/تلوث)', '% BE', 'أي 100 كجم قش جاف تنتج 75–110 كجم فطر طازج عبر 2–3 قطفات.', '100 kg dry straw yields 75–110 kg fresh oyster mushroom across flushes.'),
    ],
    checklist: [
      p('ms-1', 'المرحلة 1: غرفة النمو النظيفة والبسترة', 'Phase 1: Clean Grow Room & Substrate Pasteurization', [
        'عزل الغرفة حرارياً بأرضية قابلة للغسل وباب مزدوج ومصفاة هواء دقيقة.',
        'تجهيز قش قمح/نشارة صلبة مع جير/جبس زراعي (1–2%) وبسترتها (65–75°م لمدة 60–90 دقيقة) أو تعقيم أوتوكلاف.',
        'توفير ضبابي رذاذ (Fogger) وحساس رقمي للحرارة والرطوبة وCO₂.',
      ], [
        'Build washable insulated room with airlock and filtered intake.',
        'Supplement straw/hardwood sawdust with 1–2% gypsum; pasteurize (65–75°C, 60–90 min).',
        'Install fine ultrasonic/misting fogger plus digital temp/RH/CO₂ sensors.',
      ]),
      p('ms-2', 'المرحلة 2: التلقيح (Spawning) والتحضين بالظلام', 'Phase 2: Spawning & Dark Spawn Run', [
        'خلط لقاح (Spawn) نقي خالٍ من التلوث بنسبة 3–5% من وزن الركيزة الرطبة (65% رطوبة).',
        'التعبئة بأكياس/بلوكات مع ثقوب تهوية مقفلة بقطن/فلتر وتخزينها في الظلام.',
        'ثبات الحرارة (22–25°م للمحاري، 24°م للأبيض) لمدة 14–21 يوماً حتى يكتمل الميسيليوم الأبيض.',
      ], [
        'Mix clean certified spawn at 3–5% wet substrate weight (65% moisture).',
        'Pack tightly in bags with filtered vent holes; incubate in darkness.',
        'Hold 22–25°C (oyster) for 14–21 days until fully colonized white.',
      ]),
      p('ms-3', 'المرحلة 3: الصدمة التحفيزية والإثمار (Pinning & Fruiting)', 'Phase 3: Pinning Shock & Fruiting Climate', [
        'إحداث شقوق نظيفة بالأكياس مع إدخال إضاءة منتشرة (8–12 ساعة) وخفض الحرارة 4–5°م.',
        'تأمين 4–6 تبديلات هواء نقي في الساعة لخفض CO₂ تحت 800 ppm.',
        'رش الضباب بالهواء (لا تغمر الأجسام الثمرية بالماء مباشرة منعاً للبكتيريا).',
      ], [
        'Slit bags cleanly, add diffuse light (8–12h), drop temp 4–5°C.',
        'Provide 4–6 fresh air exchanges/hour to keep CO₂ below 800 ppm.',
        'Humidify ambient air without soaking caps to prevent bacterial blotch.',
      ]),
      p('ms-4', 'المرحلة 4: القطاف، التبريد وتدوير الركيزة المستنفدة', 'Phase 4: Harvest, Cold Chain & SMS Loop', [
        'القطف بليّ العنقود قبل انحناء حواف القبعات للأعلى وتناثر الأبواغ.',
        'تبريد سريع إلى 2–4°م داخل عبوات مهوّاة (عمر رف 5–7 أيام) أو تجفيف.',
        'تحويل الكتل المستنفدة (SMS) إلى فيرمي كومبوست أو سماد حدائق عالي الجودة.',
      ], [
        'Twist-harvest clusters before cap edges curl upward and drop spores.',
        'Pre-cool promptly to 2–4°C in vented punnets (or slice & dry < 50°C).',
        'Route spent mushroom substrate (SMS) straight into vermicompost/mulch.',
      ]),
    ],
    diagnostics: [
      d('بقع عفن أخضر مخملي أو أسود فوق الأكياس الملقحة', 'Green velvety mold patches (Trichoderma) on blocks', 'بسترة غير مكتملة، تلقيح ملوث، أو رطوبة حرة مجمعة بقاع الكيس.', 'Incomplete pasteurization, dirty inoculation, or pooled water inside bag.', 'إخراج الكيس المصاب فوراً خارج الغرفة دون فتحه، وتعقيم الرفوف والرفع من دقة البسترة.', 'Remove sealed bag immediately before spores spread; bleach shelves and audit pasteurization.'),
      d('سيقان طويلة رفيعة وقبعات صغيرة جداً (شكل المرجان/البوق)', 'Long spindly stems and tiny underdeveloped caps', 'تراكم غاز ثاني أكسيد الكربون (CO₂ > 1200 ppm) ونقص الهواء النقي.', 'Excessive CO₂ buildup (> 1200 ppm) from weak fresh air exchange.', 'زيادة تبديل الهواء النقي (4–6 مرات/ساعة) مع الحفاظ على الرطوبة 85–90%.', 'Increase fresh air exchange (4–6 ACH) while compensating humidity back to 85–90%.'),
      d('جفاف حواف القبعات وتشققها أو اصفرار البراعم الصغيرة وموتها', 'Cracked dry cap margins or yellowing aborting pins', 'هبوط الرطوبة النسبية (< 70%) أو تيار هواء جاف مسلط مباشرة على الكتل.', 'Low RH (< 70%) or direct dry fan draft across fruiting bodies.', 'رفع الضبابية إلى 85–92% RH وتوجيه فتحات الهواء بعيداً عن الأكياس.', 'Restore RH to 85–92% and deflect intake airflow indirectly off bags.'),
    ],
    economics: {
      cycleAr: '35 – 55 يوماً (محاري: 2–3 قطفات) | 50 – 70 يوماً (أبيض/شيتاكي)',
      cycleEn: '35–55 days (oyster: 2–3 flushes) | 50–70 days (button/shiitake)',
      mainCostDriverAr: 'الركيزة (قش/نشارة)، لقاح البذار (Spawn)، وكهرباء التحكم البيئي',
      mainCostDriverEn: 'Substrate, clean spawn, and climate-control electricity',
      yieldTargetAr: '75 – 110 كجم فطر طازج لكل 100 كجم قش جاف (إنتاج رأسي كثيف)',
      yieldTargetEn: '75–110 kg fresh oyster mushroom per 100 kg dry straw',
      marginTipAr: 'استخدام مخلفات التبن أو تفل القهوة/نشارة البلوط يضاعف صافي الربح للمتر المربع.',
      marginTipEn: 'Vertical racks using free straw/coffee/sawdust waste maximize profit per m².',
    },
    references: ['FAO Mushroom Cultivation for People with Disabilities & Smallholders', 'Stamets — Growing Gourmet and Medicinal Mushrooms'],
  },

  azolla: {
    benchmarks: [
      b('az-double', 'زمن تضاعف الكتلة الحيوية', 'Biomass Doubling Time', '2.5 – 4 أيام', '> 8 أيام (نقص فوسفور/حرارة)', 'أيام', 'أغزر محصول بروتين أخضر عائم على سطح الماء.', 'Fastest floating aquatic protein fern (20–30% dry-weight CP).'),
      b('az-ph', 'حموضة وملوحة ماء الحوض', 'Pond Water pH & EC', 'pH 5.5 – 7.0 | EC < 1.2', 'pH > 8.2 أو ملوحة > 2.0', 'pH / mS/cm', 'يموت الأزولا بسرعة في المياه المالحة أو شديدة القلوية.', 'Azolla declines quickly in brackish or alkaline water.'),
      b('az-temp', 'الحرارة المثلى والتظليل', 'Thermal Window & Shade', '20 – 30°م | تظليل 30–50%', '> 35°م (احمرار وموت)', '°C', 'ضبط عمق الماء الضحل (10–15 سم) يحسن ثبات المغذيات.', 'Shallow 10–15 cm beds keep root nutrient access optimal.'),
    ],
    checklist: [
      p('az-1', 'المرحلة 1: تجهيز الحوض الضحل والتظليل', 'Phase 1: Shallow Pond & Partial Shade', [
        'حفر حوض ضحل مبطن بالبلاستيك (عمق ماء 10–15 سم) في مكان نصف مظلل.',
        'إضافة طبقة 2–3 سم تربة طينية غنية في القاع مع ماء خالٍ من الكلور.',
        'تغطية بشبك تظليل 30–50% صيفاً لمنع الاحتراق الضوئي.',
      ], [
        'Construct plastic-lined shallow beds (10–15 cm water) under partial shade.',
        'Spread 2–3 cm fertile clay silt base under dechlorinated water.',
        'Stretch 30–50% shade cloth during intense summer sun.',
      ]),
      p('az-2', 'المرحلة 2: التغذية الفوسفورية والتلقيح', 'Phase 2: Phosphorus Media & Inoculation', [
        'خلط سماد بقري/غنم معتق ومصفى (1 كجم/م²) مع سوبر فوسفات أو مصدر فوسفور.',
        'نثر بادئ الأزولا النظيف (0.3–0.5 كجم/م²) وتثبيت pH بين 5.5 و7.0.',
        'تجنب الإضافة المباشرة للروث الطازج الحار أو الزرق غير المخمر.',
      ], [
        'Add strained aged cow manure (1 kg/m²) plus soluble phosphorus.',
        'Seed clean Azolla inoculum at 0.3–0.5 kg/m² (pH 5.5–7.0).',
        'Avoid raw unaged poultry litter that burns roots.',
      ]),
      p('az-3', 'المرحلة 3: الحصاد المنتظم ومنع التكدس', 'Phase 3: Routine Skimming & pH Check', [
        'كشط 25–30% من السطح يومياً أو كل يومين ليبقى مكان للنمو الجديد.',
        'غسل الأزولا بالماء العذب قبل تقديمه للطيور أو الأسماك لإزالة رائحة التسميد.',
        'فحص أسبوعي للآفات (يرقات فراشة الأزولا) أو غزو الطحالب.',
      ], [
        'Skim 25–30% of the mat every 1–2 days to prevent crowding.',
        'Rinse harvested fronds cleanly before feeding poultry or fish.',
        'Scout weekly for leaf-eating moths or green filamentous algae.',
      ]),
      p('az-4', 'المرحلة 4: الإدماج العلفي وتوفير التكلفة', 'Phase 4: Ration Substitution & Savings', [
        'دمج الأزولا الطازجة بنسبة 15–25% بديلاً عن علف الدواجن/البط/الأرانب/البلطي.',
        'تجفيف الفائض بالظل وتخزينه كمسحوق بروتين (22–28%) للشتاء.',
        'حساب الوفر الشهري في فاتورة الصويا والأعلاف المركزة.',
      ], [
        'Replace 15–25% of poultry, duck, rabbit, or tilapia ration.',
        'Shade-dry surplus into 22–28% CP meal for winter storage.',
        'Track monthly feed-bill savings directly on the farm.',
      ]),
    ],
    diagnostics: [
      d('احمرار أو بنّي غامق في الأوراق وتوقف التمدد', 'Reddish-brown frond discoloration and stalled growth', 'نقص الفوسفور، شمس مباشرة حارقة (> 34°م)، أو تزاحم وتراكم طبقات.', 'Phosphorus deficiency, intense heat (> 34°C), or dense crowding.', 'زيادة التظليل لـ 50%، كشط 40% من الحوض، وإضافة فوسفور وروث معتق مصفى.', 'Shade to 50%, harvest 40%, replenish soluble phosphorus and aged manure.'),
      d('تكتل جذور مبللة سوداء مع ظهور طحالب خيطية', 'Slimy black roots choked by green algae', 'ملوحة أو قلوية مرتفعة (pH > 8.0) أو نيتروجين زائد.', 'High alkalinity/salinity (> 8.0) or excessive free nitrogen.', 'تبديل جزئي للماء بمياه عذبة وخفض pH تدريجياً لـ 6.5.', 'Partial flush with soft fresh water and lower pH toward 6.5.'),
      d('تآكل الأوراق بوجود خيوط عنكبوت دقيقة ويرقات', 'Chewed mats webbed with small caterpillars', 'هجوم دودة أو عثة الأزولا (Pyralidae).', 'Azolla moth/webworm infestation.', 'كشط الأجزاء المصابة وحرقها، تغطية الحوض بشبك حشرات، واستخدام Bt الحيوي.', 'Remove damaged pockets, fit insect screen, spray biological Bt.'),
    ],
    economics: {
      cycleAr: 'حصاد يومي مستمر طوال المواسم الدافئة (8–10 أشهر/سنة)',
      cycleEn: 'Continuous daily harvest across 8–10 warm months/year',
      mainCostDriverAr: 'تكلفة تأسيس الحوض لمرة واحدة (تشغيل شبه مجاني!)',
      mainCostDriverEn: 'One-time shallow lined bed; near-zero daily running cost',
      yieldTargetAr: '150 – 300 جم رطب/م² يومياً (50–90 طن/هكتار/سنة)',
      yieldTargetEn: '150–300 g fresh/m²/day (~50–90 t/ha/year)',
      marginTipAr: 'يوفر 20–30% من فاتورة علف الدجاج البلدي والبط والأرانب والبلطي.',
      marginTipEn: 'Cuts backyard/semi-intensive poultry, duck & fish feed costs 20%–30%.',
    },
    references: ['FAO Azolla as a Sustainable Animal Feed Resource', 'IRRI Azolla Culture & Fertilizer Manual'],
  },

  alfalfa: {
    benchmarks: [
      b('af-cut', 'الموعد الذهبي للحشّ (بداية الإزهار)', 'Optimal Harvest Stage', '10% إزهار (كل 28–35 يوماً صيفاً)', 'التأخير > 50% إزهار (تخشب)', '% أزهار', 'يوازن بين أعلى إنتاجية وأعلى بروتين قابل للهضم (18–22% CP).', 'Balances maximum dry-matter yield against digestible CP (18–22%).'),
      b('af-ph', 'حموضة وملوحة تربة الفصة', 'Soil pH & Salinity Limit', 'pH 6.5 – 7.8 | EC < 2.0', 'pH < 5.8 (موت بكتيريا العقد)', 'pH / mS/cm', 'بكتيريا الريزوبيوم تثبت النيتروجين الجوي بشرط توفر الفوسفور والبوتاسيوم.', 'Rhizobium nodules fix nitrogen provided P, K, and neutral pH hold.'),
      b('af-hay', 'رطوبة الكبس الآمن للدريس', 'Safe Baling Moisture', '14% – 17%', '> 20% (تعفن/اشتعال ذاتي)', '%', 'الكبس برطوبة زائدة يولّد حرارة تحرق السكر والبروتين وتسبب العفن.', 'Baling wet destroys digestibility and risks mold or spontaneous combustion.'),
    ],
    checklist: [
      p('af-1', 'المرحلة 1: تحليل التربة وتلقيح البذور', 'Phase 1: Soil Prep & Inoculated Seeding', [
        'حرث وتنعيم مهد البذور بدقة مع تسوية الأرض لمنع تجمع الماء (عدو الجذور).',
        'تسميد تأسيسي بالفوسفور P₂O₅ والبوتاسيوم K₂O وتعديل pH فوق 6.5.',
        'استعمال بذور معتمدة ملقحة ببكتيريا Sinorhizobium meliloti.',
      ], [
        'Level and firm a fine weed-free seedbed with good drainage.',
        'Apply basal P₂O₅ and K₂O and lime acidic soils above pH 6.5.',
        'Sow certified seeds inoculated with Sinorhizobium meliloti.',
      ]),
      p('af-2', 'المرحلة 2: الري المنتظم والوقاية من الأعشاب', 'Phase 2: Precision Irrigation & Weed Control', [
        'الري بالرش المحوري أو التنقيط تحت السطحي يرفع الإنتاج 25% ويوفر الماء.',
        'حش مبكر خفيف في الحشة الأولى لتحفيز التفريع وكبت الأعشاب الضارة.',
        'منع الرعي الجائر في السنة الأولى حتى يقوى التاج الجذري.',
      ], [
        'Use sprinkler or subsurface drip for +25% yield per m³ water.',
        'Perform light early first cut to stimulate tillering and suppress weeds.',
        'Prevent overgrazing in Year 1 to protect crown establishment.',
      ]),
      p('af-3', 'المرحلة 3: جدولة الحش والتجفيف السريع للدريس', 'Phase 3: Cutting Height & Leaf Retention', [
        'الحش على ارتفاع 5–7 سم لحماية البراعم القاعدية (التاج).',
        'التحشيش عند 10% إزهار وتقليب خفيف لمنع تساقط الأوراق الغنية بالبروتين.',
        'كبس البالات عند رطوبة 14–17% وتخزينها تحت مظلة جافة.',
      ], [
        'Cut 5–7 cm above crown buds to guarantee vigorous regrowth.',
        'Cut at 10% bloom; rake gently at light dew to keep protein-rich leaves.',
        'Bale strictly at 14–17% moisture and stack under dry ventilated cover.',
      ]),
      p('af-4', 'المرحلة 4: التسميد الصياني والوقاية من النفاخ', 'Phase 4: Annual Top-Dress & Feeding Safety', [
        'إضافة دفعة بوتاسيوم وفوسفور بعد كل حشتين أو سنوياً لتطويل عمر الحقل (4–6 سنوات).',
        'إطعام تبن/دريس جاف أولاً قبل البرسيم الأخضر الغض لمنع النفاخ الرغوي في المجترات.',
        'توثيق طن المادة الجافة/هكتار وحساب تكلفة وحدة البروتين المنتجة.',
      ], [
        'Top-dress P and K annually to sustain stand life 4–6 years.',
        'Feed dry hay before lush green alfalfa to avoid frothy bloat.',
        'Track t DM/ha/year and cost per kg crude protein produced.',
      ]),
    ],
    diagnostics: [
      d('اصفرار عام وبطء النمو بعد الحش رغم وجود الري', 'Stunted pale yellowing despite ample moisture', 'نقص البوتاسيوم (تبقع أبيض بحواف الأوراق) أو الفوسفور أو موت العقد البكتيرية.', 'Potassium (marginal white spots), phosphorus, or failed nodulation.', 'تحليل تربة/عقد جذرية وإضافة سماد PK متوازن وتصحيح pH.', 'Check root nodules and soil test; top-dress P₂O₅ + K₂O and lime if acidic.'),
      d('تعفن التاج الجذري وموت بقع دائرية بالحقل', 'Dead circular patches with rotting brown crowns', 'تجمع مياه راكدة (Phytophthora) أو حرث/دهس بالجرار على أرض مبللة.', 'Standing water Phytophthora root rot or wet wheel traffic.', 'تحسين التسوية والصرف السطحي وتجنب الري بالغمر الثقيل.', 'Improve laser leveling/drainage and switch away from flood pooling.'),
      d('تآكل شديد بأوراق البرسيم وبقع شاحبة قبل الحش', 'Shredded silvered leaves just prior to cutting', 'يرقات سوسة البرسيم (Hypera postica) أو منّ البرسيم.', 'Alfalfa weevil larvae or blue alfalfa aphid outbreak.', 'التبكير بالحش لتكسير دورة الآفة واستعمال مكافحة متكاملة عند العتبة.', 'Cut early to break larval cycle; apply targeted IPM above threshold.'),
    ],
    economics: {
      cycleAr: 'محصول معمر (4 – 6 سنوات) | 5 – 8 حشات سنوياً في المناطق المروية',
      cycleEn: 'Perennial stand (4–6 years) | 5–8 cuts/year irrigated',
      mainCostDriverAr: 'الري (الماء والكهرباء) والسماد الفوسفوري/البوتاسي والحصاد',
      mainCostDriverEn: 'Irrigation energy, P/K maintenance, and baling',
      yieldTargetAr: '18 – 25 طن مادة جافة/هكتار/سنة (بروتين 18–22%)',
      yieldTargetEn: '18–25 t DM/ha/year (18%–22% crude protein)',
      marginTipAr: 'أرخص مصدر بروتين خشن للأبقار والأغنام والماعز يخفض الأعلاف المركزة 30%.',
      marginTipEn: 'Cheapest homegrown dairy/sheep protein cutting bought concentrates 30%.',
    },
    references: ['ITGC — الدليل التقني لإنتاج الفصة (البرسيم الحجازي)', 'FAO Grassland & Alfalfa Agronomy Manuals', 'UC Davis Alfalfa Production Guide'],
  },

  fruit_trees: {
    benchmarks: [
      b('ft-chill', 'ساعات البرودة (Chilling Hours) للوزيات والتفاح', 'Winter Chilling Requirement', 'ملائمة الصنف للمناخ المحلي (200–1200 س)', 'زراعة صنف بارد بالصحراء', 'ساعة < 7.2°م', 'أخطر خطأ استثماري هو اختيار صنف لا يحقق ساعات برودته شتاءً.', 'Mismatched chill hours cause irregular bloom and near-zero fruit set.'),
      b('ft-ec', 'ملوحة ماء الري ومستوى pH', 'Irrigation Water EC & Soil pH', 'EC < 1.5 (حمضيات) | < 3.0 (زيتون/نخيل)', 'تملح حروق حواف الأوراق', 'mS/cm', 'الحمضيات والأفوكادو حساسة للكلور؛ الزيتون والنخيل أكثر تحملاً.', 'Citrus is salt-sensitive; olive and date palm tolerate higher EC.'),
      b('ft-brix', 'مؤشر النضج والسكريات (°Brix)', 'Harvest Maturity Index', 'حساب °Brix والحموضة حسب الصنف', 'قطاف غير ناضج/زائد النضج', '°Brix', 'القطاف بالذروة يضمن طعماً فاخراً وقدرة تخزين مثالية.', 'Harvesting at target Brix maximizes market grade and storage life.'),
    ],
    checklist: [
      p('ft-1', 'المرحلة 1: تحليل التربة والملاءمة المناخية والغرس', 'Phase 1: Site Audit, Rootstock & Planting', [
        'اختيار أصل (Rootstock) مقاوم للملوحة والكلس والنيماتودا وملائم للصنف.',
        'تحضير حفر الغرس (60×60×60 سم) مع كمبوست معتق بعيداً عن الجذور مباشرة.',
        'إنشاء شبكة تنقيط مزدوجة تبتعد تدريجياً عن الجذع مع نمو الشجرة.',
      ], [
        'Match grafted rootstock to soil lime, salinity, and nematodes.',
        'Dig 60×60×60 cm holes amended cleanly with aged compost.',
        'Lay double drip laterals widening outward as canopy grows.',
      ]),
      p('ft-2', 'المرحلة 2: تقليم التكوين والإثمار والتلقيح', 'Phase 2: Training, Pruning & Pollination', [
        'تشكيل هيكل الشجرة بأول 3 سنوات لتسرب الشمس والهواء لكل الأغصان.',
        'إزالة السرطانات والأغصان المتقاطعة واليابسة بعد الحصاد/شتاءً.',
        'زراعة أصناف ملقحة وخلايا نحل لرفع نسبة العقد 30–50%.',
      ], [
        'Train scaffold limbs in Years 1–3 for sunlit airy canopy.',
        'Prune suckers, deadwood, and crossing branches annually.',
        'Interplant pollinizers and rent bee hives to lift fruit set 30–50%.',
      ]),
      p('ft-3', 'المرحلة 3: التسميد الموضعي (Fertigation) ومكافحة الآفات', 'Phase 3: Stage Fertigation & Orchard IPM', [
        'ضبط N-P-K والكالسيوم والبورون والزنك حسب طور التبرعم والعقد وتلوين الثمار.',
        'نصب المصائد الفرمونية لمراقبة ذبابة الفاكهة، دودة التفاح، أو سوسة النخيل.',
        'الالتزام بالـ PHI قبل القطاف وحماية الحشرات النافعة.',
      ], [
        'Schedule N-P-K + Ca/B/Zn fertigation from budbreak to sizing.',
        'Deploy pheromone traps for fruit fly, codling moth, or borers.',
        'Respect PHI intervals and conserve beneficial orchard predators.',
      ]),
      p('ft-4', 'المرحلة 4: الجني والتبريد الأولي وتثمين الفائض', 'Phase 4: Harvest, Pre-Cooling & Processing', [
        'الجني صباحاً بدون كدمات مع التدريج حسب القطر واللون.',
        'تبريد سريع لإزالة حرارة الحقل والفرز لتمديد عمر التخزين.',
        'تحويل الفائض/الثمار الثانية إلى مربيات، عصائر، زيت أو تجفيف.',
      ], [
        'Pick gently in cool morning hours; grade by size and blemish.',
        'Pre-cool rapidly to pull out field heat for extended cold storage.',
        'Route second-grade fruit to preserves, juice, oil, or drying.',
      ]),
    ],
    diagnostics: [
      d('اصفرار الأوراق الحديثة مع بقاء العروق خضراء (كلوروز)', 'Interveinal chlorosis on young flush leaves', 'ارتفاع كلس/قلوية التربة (pH > 7.8) يحبس الحديد والزنك.', 'Iron/zinc lockout in alkaline calcareous soils (pH > 7.8).', 'حقن حديد مخلبي EDDHA + خفض pH ماء الري وإضافة مادة عضوية.', 'Apply Fe-EDDHA drench, mildly acidify irrigation water, add compost.'),
      d('تساقط كثيف للثمار الصغيرة أو تشقق الثمار', 'Heavy June fruit drop or fruit splitting', 'إجهاد مائي/تذبذب ري حاد، نقص بورون/كالسيوم، أو رياح ساخنة.', 'Erratic irrigation swing, boron/calcium shortage, or dry winds.', 'تثبيت نبضات الري اليومية، رش كالسيوم/بورون لطيف، وتوفير مصدات رياح.', 'Stabilize drip cycles, supply foliar Ca/B, establish windbreaks.'),
      d('نشارة خشبية وصمغ يخرج من الجذع أو أنفاق بالثمار', 'Frass/gum oozing from bark or tunneled fruit', 'حفارات الساق أو ذبابة الفاكهة أو فطر التصمغ (Phytophthora).', 'Wood borers, fruit fly larvae, or Phytophthora gummosis.', 'تنظيف التربة حول الجذع من الرطوبة، دهن الجروح بعجينة بوردو، والمصائد الفرمونية.', 'Keep graft union dry, prune/treat wounds, run pheromone mass trapping.'),
    ],
    economics: {
      cycleAr: '3 – 5 سنوات لدخول الإنتاج التجاري | عمر إنتاجي 20 – 60 سنة',
      cycleEn: '3–5 years to commercial bearing | 20–60 yr orchard life',
      mainCostDriverAr: 'الاستثمار الأولي (غرس، شبكة ري، مصدات رياح) واليد العاملة في الجني والتقليم',
      mainCostDriverEn: 'Establishment CAPEX (nursery stock, drip, windbreak) + harvest labor',
      yieldTargetAr: '20 – 45 طن/هكتار (حمضيات/تفاح) | 8 – 18 طن/هكتار (زيتون/نخيل)',
      yieldTargetEn: '20–45 t/ha (citrus/apple) | 8–18 t/ha (olive/date palm)',
      marginTipAr: 'التخزين المبرد أو التحويل الغذائي يضاعف السعر خارج موسم الذروة.',
      marginTipEn: 'Cold storage or agro-processing doubles revenue past peak harvest.',
    },
    references: ['UC Davis / Cornell Fruit Production Manuals', 'FAO Irrigation & Orchard Agronomy Guides', 'ITCMI / ITAFV Arboriculture Bulletins (Algeria)'],
  },

  hydroponics: {
    benchmarks: [
      b('hy-ec', 'تركيز الأملاح المذابة (EC)', 'Nutrient Solution EC', '1.0–1.6 (ورقيات) | 2.0–3.2 (مثمرات)', '> 4.0 (حرق جذور)', 'mS/cm', 'يتم ضبطه يومياً بعد تعويض تبخر الماء أولاً.', 'Adjust EC daily only after topping up evaporated pure water.'),
      b('hy-ph', 'حموضة المحلول المغذي (pH)', 'Solution pH Band', '5.5 – 6.2', '< 4.8 أو > 7.2', 'pH', 'أعلى بقليل أو أقل يحجب امتصاص P، Fe، Mn، وZn.', 'Tight pH control keeps all macro and micronutrients bioavailable.'),
      b('hy-do', 'أكسجين وحرارة منطقة الجذور', 'Root-Zone DO & Temp', 'DO > 6.0 mg/L | 18–22°م', '> 26°م (عفن جذور Pythium)', 'mg/L & °C', 'كلما ارتفعت حرارة الماء قل الأكسجين وزاد خطر البيثيوم القاتل.', 'Warm reservoirs drop DO rapidly and invite fatal Pythium root rot.'),
    ],
    checklist: [
      p('hy-1', 'المرحلة 1: تحليل الماء الخام وبناء الدائرة المغلقة', 'Phase 1: Water Test & Light-Proof Channels', [
        'تحليل الماء (EC < 0.5 مثالي) أو تركيب فلتر تناضح عكسي RO عند الملوحة العالية.',
        'تغطية جميع القنوات والخزانات بمواد عاكسة بيضاء لمنع الطحالب وتسخين الماء.',
        'تجهيز مضخة هواء (Air stones) ومؤقت ري ومقياس رقمي EC/pH معاير.',
      ], [
        'Test source water (target EC < 0.5 mS/cm) or fit RO filtration.',
        'Keep reservoirs and NFT/DWC channels opaque/white against algae & heat.',
        'Supply airstones, irrigation timers, and calibrated EC/pH pens.',
      ]),
      p('hy-2', 'المرحلة 2: تحضير خزاني A و B (منع الترسب)', 'Phase 2: Tank A / Tank B Mixing Rule', [
        'وضع نترات الكالسيوم + الحديد المخلبي في خزان A منفرداً.',
        'وضع الفوسفات + البوتاسيوم + المغنيسيوم + الصغرى في خزان B منفرداً.',
        'عدم خلط المركزين إطلاقاً؛ تُضاف الكميات المتساوية لخزان الري بالتناوب ثم يُعدل pH.',
      ], [
        'Keep Ca(NO₃)₂ + Fe chelate strictly in Tank A concentrate.',
        'Keep P, K, Mg, sulfates, and micros in Tank B concentrate.',
        'Inject equal parts A and B sequentially into main water, then set pH.',
      ]),
      p('hy-3', 'المرحلة 3: المتابعة اليومية وتبديل المحلول', 'Phase 3: Daily EC/pH & Solution Refresh', [
        'فحص pH وEC وحرارة الماء يومياً في الصباح الباكر.',
        'تعويض مستوى الماء قبل أي تعديل لـ EC لتفادي التركيز الزائد.',
        'تفريغ الخزان وتجديده كلياً كل 14–21 يوماً لتجنب تراكم الصوديوم والاختلال.',
      ], [
        'Log pH, EC, and reservoir temp every morning.',
        'Top up lost water volume before adjusting EC.',
        'Flush and replace entire nutrient tank every 14–21 days.',
      ]),
      p('hy-4', 'المرحلة 4: القطاف بالوزن الطازج والنظافة والتعقيم', 'Phase 4: Harvest & Between-Crop Sanitization', [
        'القطاف في الصباح الباكر والبيع بالجذور المعبأة لإطالة عمر الرف.',
        'غسل وتعقيم القنوات ببيروكسيد الهيدروجين (H₂O₂) بين كل دورة.',
        'توثيق توفير المياه (90%) ومردود كجم/م² لكل محصول.',
      ], [
        'Harvest crisp early morning (living roots extend shelf-life).',
        'Sanitize channels with food-grade H₂O₂ between crop turns.',
        'Track ~90% water savings and kg/m² per crop cycle.',
      ]),
    ],
    diagnostics: [
      d('جذور بنية لزجة ذات رائحة عفن مع ذبول ظهري', 'Brown slimy roots with sour odor and midday wilt', 'عفن جذور Pythium بسبب حرارة ماء > 25°م ونقص الأكسجين.', 'Pythium root rot from warm (> 25°C) hypoxic reservoir water.', 'خفض الحرارة لـ 18–21°م، تعزيز الضخ الهوائي، وتنظيف/إضافة بكتيريا نافعة.', 'Chill tank to 18–21°C, boost air stones, apply Bacillus beneficials.'),
      d('حروق بأطراف أوراق الخس الداخلية (Tipburn)', 'Dry brown crispy tips on inner lettuce leaves', 'نقص وصول الكالسيوم نتيجة ضعف النتح (رطوبة عالية أو غياب مراوح تقليب).', 'Calcium transport failure from stagnant humid air.', 'تشغيل مراوح تدوير الهواء داخل الدفيئة وتقليل EC قليلاً ليلاً.', 'Run gentle horizontal airflow fans and trim nighttime EC slightly.'),
      d('ترسب أبيض عكر في الخزان واصفرار حاد بالأوراق', 'Cloudy white sludge precipitate and acute chlorosis', 'خلط خزان A وB مركزين معاً فترسب فوسفات وكبريتات الكالسيوم.', 'Mixing Tank A + B directly precipitated CaSO₄/CaHPO₄.', 'تفريغ الخزان وغسله وإعادة تحضير محلول جديد بإدخال متناوب منفصل.', 'Drain, scrub tank, remix fresh solution dosing A then B separately.'),
    ],
    economics: {
      cycleAr: '28 – 42 يوماً (ورقيات وأعشاب) | 90 – 180 يوماً (خيار/طماطم/فراولة)',
      cycleEn: '28–42 days (leafy greens) | 90–180 days (fruiting crops)',
      mainCostDriverAr: 'التجهيز الأولي (45–60%)، الكهرباء والأملاح النقية القابلة للذوبان',
      mainCostDriverEn: 'Initial structure/plumbing (45–60%), power & soluble salts',
      yieldTargetAr: 'إنتاجية 3–5× الحقل المفتوح بـ 10% فقط من استهلاك المياه',
      yieldTargetEn: '3×–5× open-field yield using only 10% of water volume',
      marginTipAr: 'عقود التوريد الأسبوعي للمطاعم والفنادق والسوبرماركت تضمن سعراً ثابتاً ومربحاً.',
      marginTipEn: 'Weekly restaurant/supermarket contracts lock premium steady pricing.',
    },
    references: ['Resh — Hydroponic Food Production', 'FAO Soilless Culture & Greenhouse Manuals'],
  },

  protected_vegetables: {
    benchmarks: [
      b('pv-vpd', 'عجز ضغط البخار بالدفيئة (VPD)', 'Greenhouse VPD Target', '0.8 – 1.2', '< 0.4 (أعفان) أو > 2.0 (إجهاد)', 'kPa', 'يوازن النتح وامتصاص الكالسيوم ويمنع البياض واللفحات.', 'Drives calcium uptake and naturally suppresses fungal condensation.'),
      b('pv-ec', 'ملوحة محلول التسميد (EC) للطماطم والفلفل', 'Fertigation EC (Fruiting)', '1.5 (شتل) ← 2.4 – 3.0 (إثمار)', '> 4.2 (صغر ثمار)', 'mS/cm', 'يتدرج حسب مرحلة النمو ونسبة الإشعاع الشمسي.', 'Scale EC upward carefully from transplant through peak fruit load.'),
      b('pv-ph', 'حموضة مياه الري والوسط (pH)', 'Root-Zone pH', '5.8 – 6.5 (ركائز) | 6.2 – 7.0 (تربة)', '< 5.0 أو > 7.8', 'pH', 'تعديل pH يمنع قفل الفوسفور والحديد والعناصر الصغرى.', 'Prevents chemical lockout of phosphorus, iron, and zinc.'),
    ],
    checklist: [
      p('pv-1', 'المرحلة 1: تعقيم الدفيئة وشبك الحشرات والري', 'Phase 1: Solarization, Insect Mesh & Drip', [
        'تعقيم التربة شمسياً صيفاً (4–6 أسابيع تحت بلاستيك شفاف) ضد النيماتودا.',
        'إحكام تركيب شبك الحشرات (50 Mesh) على كل النوافذ وباب مزدوج (SAS).',
        'اختبار شبكة التنقيط وحاقن السماد الفنتوري وضغط 1–1.5 بار.',
      ], [
        'Solarize moist soil 4–6 summer weeks under clear PE vs nematodes.',
        'Seal vents with 50-mesh insect screen and double-door vestibule.',
        'Test drip uniformity, sand/disc filters, and venturi injector.',
      ]),
      p('pv-2', 'المرحلة 2: الشتلات المعتمدة وبروتوكول التسميد', 'Phase 2: Certified Seedlings & Tank A/B', [
        'غرس شتلات معتمدة مقاومة للفيروسات (TYLCV) والنيماتودا بكثافة قياسية.',
        'فصل خزان A (نترات الكالسيوم + حديد) عن خزان B (فوسفور/بوتاسيوم/مغنيسيوم).',
        'زيادة البوتاسيوم والكالسيوم فور بدء العقد لتحسين الصلابة واللون.',
      ], [
        'Transplant virus-resistant cultivars matched to local season.',
        'Keep Ca(NO₃)₂/Fe in Tank A separate from P/K/Mg in Tank B.',
        'Raise K and Ca ratios once flowering transitions to fruit fill.',
      ]),
      p('pv-3', 'المرحلة 3: التلقيح، التقليم والإدارة المتكاملة IPM', 'Phase 3: Pollination, Pruning & IPM', [
        'تربية الخضر على خيط واحد، إزالة الإبطيات (السرطانات) والأوراق السفلية للتهوية.',
        'إدخال خلايا النحل الطنان أو الهز الميكانيكي صباحاً لرفع العقد.',
        'نصب المصائد الصفراء والزرقاء والفرمونية ضد الذبابة البيضاء وتوتا أبسولوتا.',
      ], [
        'Train vertical vines, prune lateral suckers, and strip lower leaves.',
        'Deploy bumblebee hives or gentle vibration for reliable fruit set.',
        'Scout weekly using yellow/blue sticky cards and Tuta pheromone traps.',
      ]),
      p('pv-4', 'المرحلة 4: الجني عند ذروة البريكس وسلسلة التبريد', 'Phase 4: Harvest & Post-Harvest Cooling', [
        'القطف صباحاً، إزالة حرارة الحقل سريعاً والفرز لصناديق مهوّاة.',
        'الالتزام الكامل بفترات ما قبل الحصاد (PHI) لأي معالجة وقاية.',
        'توثيق المردود كجم/م² والعائد لكل متر مكعب ماء.',
      ], [
        'Harvest cool mornings into vented crates and pre-cool immediately.',
        'Strictly honor pre-harvest intervals (PHI) on every treatment.',
        'Benchmark kg/m² yield and net return per m³ water pumped.',
      ]),
    ],
    diagnostics: [
      d('تعفن الطرف الزهري الأسود في ثمار الطماطم والفلفل', 'Blossom-end rot (dark leathery base) on tomato/pepper', 'نقص موضعي بالكالسيوم نتيجة تذبذب الري أو ارتفاع EC/البوتاسيوم.', 'Localized calcium deficit from erratic moisture or excess EC.', 'تثبيت نبضات الري اليومية، خفض EC الزائد، ودعم نترات الكالسيوم.', 'Stabilize irrigation pulses, flush excess EC, apply Ca(NO₃)₂.'),
      d('أنفاق متعرجة بيضاء بأوراق الطماطم وثقوب في الثمار', 'Serpentine leaf mines and bored tomato fruits', 'حافرة الطماطم (Tuta absoluta) أو الذبابة البيضاء.', 'Tuta absoluta leafminer or whitefly/TYLCV pressure.', 'مصائد فرمونية جماعية، إحكام شبك الحشرات، واستعمال Bt مع تدوير المبيدات.', 'Run mass pheromone traps, seal 50-mesh screens, rotate Bt/IRAC.'),
      d('بقع بيضاء دقيقية أو رمادية على الأوراق مع ندى صباحي', 'White powdery patches or grey Botrytis mold on leaves/stems', 'تكثف الندى الليلي (> 85% RH) بسبب غياب التهوية عند الشروق.', 'Nighttime condensation (> 85% RH) from late morning venting.', 'فتح النوافذ عند أول ضوء لطرد الرطوبة، وقف الري المسائي، وتطبيق تريكوديرما.', 'Vent early at sunrise, stop late watering, apply Trichoderma/sulfur.'),
    ],
    economics: {
      cycleAr: '90 – 180 يوماً (خيار، فلفل، طماطم، باذنجان داخل البيت المحمي)',
      cycleEn: '90–180 days (greenhouse tomato, pepper, cucumber)',
      mainCostDriverAr: 'البلاستيك/الحديد، الشتلات، الأسمدة الذوابة، واليد العاملة (55–65%)',
      mainCostDriverEn: 'Protected structure, certified seedlings, soluble NPK, labor (55–65%)',
      yieldTargetAr: 'طماطم دفيئة 18–30 كجم/م² | خيار 20–35 كجم/م²',
      yieldTargetEn: 'Greenhouse tomato 18–30 kg/m² | cucumber 20–35 kg/m²',
      marginTipAr: 'استهداف الإنتاج المبكر خارج الموسم يرفع سعر البيع 2×–3×.',
      marginTipEn: 'Early off-season cropping fetches 2×–3× open-field prices.',
    },
    references: ['ITCMI — المعهد التقني للزراعات المحمية والصناعية (الجزائر)', 'FAO Good Agricultural Practices for Greenhouse Vegetable Crops (Paper 217)'],
  },

  solar_pump: {
    benchmarks: [
      b('sp-tdh', 'الرفع المانومتري الكلي (TDH)', 'Total Dynamic Head (TDH)', 'الرفع الاسمي + < 10% احتكاك', 'فاقد احتكاك > 20%', 'متر (m)', 'يشمل العمق الديناميكي + ارتفاع الخزان + فواقد الأنابيب والأكواع.', 'Static drawdown + lift + pipe/fitting friction losses.'),
      b('sp-pr', 'نسبة الأداء الفعلي للألواح (PR)', 'Solar Array Performance Ratio', '75% – 85%', '< 60% (سخونة/غبار)', '%', 'تنظيف الغبار وتهوية ظهر الألواح يستعيد 12–20% من القدرة.', 'Cleaning dust and back-airflow restores 12%–20% lost output.'),
      b('sp-vel', 'سرعة الماء في أنبوب الصعود', 'Riser Pipe Flow Velocity', '1.0 – 1.8', '> 2.5 (مطرقة مائية/فاقد)', 'm/s', 'تكبير القطر يقلل استهلاك الطاقة الضائعة بالاحتكاك بحدة.', 'Correct pipe sizing slashes hydraulic friction losses dramatically.'),
    ],
    checklist: [
      p('so-1', 'المرحلة 1: قياس البئر والتدفق وحساب TDH', 'Phase 1: Well Drawdown & Hydraulic Sizing', [
        'قياس منسوب الماء الساكن والديناميكي ومعدل التدفق المستدام (م³/ساعة).',
        'حساب TDH بالمعادلة الهيدروليكية واختيار قطر أنبوب لسرعة < 2 م/ث.',
        'تحجيم مصفوفة الألواح بمعامل أمان ×1.25–1.35 لتعويض الحرارة والغبار.',
      ], [
        'Measure static/dynamic water levels and safe well recharge yield.',
        'Calculate TDH and select pipe diameter keeping velocity < 2 m/s.',
        'Oversize PV array 1.25×–1.35× for thermal and dust derating.',
      ]),
      p('so-2', 'المرحلة 2: الحماية الكهربائية والتركيب الميكانيكي', 'Phase 2: Protection & Mounting', [
        'تركيب قاطع DC، مانع صواعق SPD، وحساس جفاف البئر لمنع التشغيل الفارغ.',
        'ضبط ميل الألواح على خط عرض الموقع مع تأريض كامل للهياكل.',
        'تركيب صمامات عدم رجوع (Check valves) كل 60 متر صعود لمنع المطرقة المائية.',
      ], [
        'Fit DC isolator, SPD surge arrestor, dry-run sensor, and grounding.',
        'Tilt panels to site latitude and bolt securely against wind gusts.',
        'Install brass check valves every ~60 m lift to stop water hammer.',
      ]),
      p('so-3', 'المرحلة 3: التخزين المائي والصيانة الوقائية', 'Phase 3: Elevated Storage & Cleaning', [
        'الضخ نهاراً لخزان مرتفع للري بالجاذبية بدون بطاريات مكلفة.',
        'غسل الألواح صباحاً أو مساءً بماء قليل الكلس دون مواد كاشطة.',
        'فحص شد الكابلات المقاومة للأشعة UV وتبريد مراوح العاكس MPPT/VFD.',
      ], [
        'Pump midday surplus into elevated tanks rather than pricey batteries.',
        'Wash panels cool mornings/evenings with low-lime soft water.',
        'Inspect UV cables, connectors, and VFD cooling fans quarterly.',
      ]),
      p('so-4', 'المرحلة 4: حساب الاسترداد مقارنة بالديزل', 'Phase 4: Diesel Displacement ROI', [
        'حساب تكلفة المتر المكعب المرفوع مقابل الوقود وصيانة مولد الديزل.',
        'توظيف الطاقة الفائضة صيفاً في التبريد أو الضخ للزراعات المحمية.',
        'تسجيل عمر المضخة الغاطسة (8–12 سنة) والألواح (25 سنة).',
      ], [
        'Compare cost per m³ pumped against diesel fuel and overhauls.',
        'Redirect peak midday power into cold storage or reserve tanks.',
        'Track pump bearing life (8–12 yr) against 25-yr PV warranty.',
      ]),
    ],
    diagnostics: [
      d('انخفاض حاد بالتدفق رغم سطوع الشمس القوي', 'Low water discharge under bright full sun', 'نزول منسوب البئر (قطع حساس الجفاف)، انسداد المصفاة، أو تآكل المراوح.', 'Well drawdown cutoff, clogged suction screen, or worn impellers.', 'مراقبة التردد والتيار على VFD وفحص مستوى الماء ونظافة المصفاة.', 'Check VFD amps/Hz, confirm dynamic head, and clean intake strainer.'),
      d('توقف العاكس صباحاً شتاءً بخطأ جهد مرتفع (OV)', 'Inverter OV fault on freezing winter dawns', 'ارتفاع جهد الدائرة المفتوحة Voc للألواح المتسلسلة في البرد الشديد.', 'Cold-morning Voc spike exceeding inverter DC voltage ceiling.', 'تقليل عدد الألواح بالسلسلة وإعادة التوصيل على التوازي الآمن.', 'Shorten series string count and rebalance parallel MPPT input.'),
      d('ارتجاج وطرق عنيف بالأنابيب عند الغروب', 'Loud banging water hammer when sunset stops pump', 'تلف أو غياب صمام عدم الرجوع أو قطر أنبوب صعود ضيق جداً.', 'Missing/failed check valve or undersized riser pipe.', 'تركيب صمام عدم رجوع نحاسي وتعديل قطر الأنبوب لسرعة < 2 م/ث.', 'Fit quality brass check valves and verify pipe velocity < 2 m/s.'),
    ],
    economics: {
      cycleAr: 'استرداد رأس المال خلال 1.5 – 3 سنوات مقارنة بالديزل',
      cycleEn: 'CAPEX payback in 1.5–3.0 years vs diesel generator',
      mainCostDriverAr: 'الألواح والعاكس والمضخة (90% استثمار أولي؛ تشغيل شبه مجاني)',
      mainCostDriverEn: 'PV array, VFD, pump (90% upfront; near-zero operating cost)',
      yieldTargetAr: 'توفير 75% – 90% من فاتورة طاقة الري السنوية',
      yieldTargetEn: '75%–90% savings on annual farm pumping energy bills',
      marginTipAr: 'اعتماد خزان مائي مرتفع يلغي تكلفة البطاريات (~40%) ويضاعف الاعتمادية.',
      marginTipEn: 'Elevated water reservoirs eliminate battery costs (~40%) completely.',
    },
    references: ['FAO Toolbox on Solar Powered Irrigation Systems (SPIS)', 'IRENA / IEC 61724 Solar Pumping Engineering Standards'],
  },
};
