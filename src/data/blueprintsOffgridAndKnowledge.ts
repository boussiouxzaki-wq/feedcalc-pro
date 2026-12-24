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

export const BLUEPRINTS_OFFGRID_AND_KNOWLEDGE: Record<string, CourseProjectBlueprint> = {
  hydraulic_ram_pump: {
    benchmarks: [
      b('hrp-ratio', 'نسبة الرفع إلى الهبوط (Head Ratio)', 'Delivery-to-Fall Head Ratio', '1 : 4 إلى 1 : 10', '> 1 : 20 (تراجع الكفاءة)', 'م هبوط : م رفع', 'كل 1 م سقوط مائي يرفع 7–10 م عمودياً 24/7 بلا كهرباء أو وقود.', 'Every 1 m fall lifts water 7–10 m vertically 24/7 without fuel.'),
      b('hrp-pipe', 'طول ونوع أنبوب التغذية (Drive Pipe)', 'Drive Pipe Length & Rigidity', '5× إلى 10× ارتفاع السقوط (حديد مجلفن)', 'أنبوب مرن (يمتص الصدمة)', 'متر', 'يجب أن يكون الأنبوب صلباً تماماً لحفظ موجة المطرقة المائية.', 'Rigid steel/schedule-80 pipe is essential for sharp water hammer.'),
      b('hrp-eff', 'كفاءة الضخ الحجمية (10–15%)', 'Pumped-to-Source Flow Share', '10% – 15% من الجريان الداخلي', '< 3% (تسرب صمام)', '% تدفق', 'المضخة ترفع جزءاً متواصلاً على مدار اليوم للخزان المرتفع.', 'Modest flow × 24 hours fills huge elevated irrigation tanks.'),
    ],
    checklist: [
      p('hrp-1', 'المرحلة 1: مسح فرق المنسوب والتدفق المائي', 'Phase 1: Source Flow & Elevation Survey', [
        'قياس التدفق الدائم للساقية أو النبع (لتر/دقيقة) وأدنى سقوط متاح (≥ 0.8 م).',
        'تثبيت صندوق التغذية (Drive Tank) بشبك مصفاة خشن لمنع الحصى والأوراق.',
        'حساب فرق الارتفاع المستهدف للخزان العلوي بنسبة ≤ 1:10.',
      ], [
        'Measure perennial stream flow (L/min) and vertical fall (≥ 0.8 m).',
        'Install screened drive-tank intake blocking gravel and leaves.',
        'Confirm delivery lift stays within ≤ 1:10 ratio for best yield.',
      ]),
      p('hrp-2', 'المرحلة 2: تركيب أنبوب الدفع الصلب وجرس الهواء', 'Phase 2: Rigid Drive Pipe & Pressure Chamber', [
        'تركيب أنبوب حديد مجلفن صلب بطول 5–10× السقوط وبميل مستقيم ثابت.',
        'تثبيت قاعدة المضخة بخرسانة صلبة لامتصاص ارتجاج الصدمة الهيدروليكية.',
        'تركيب صمام النبض (Waste Valve)، صمام عدم الرجوع، وجرس الهواء المحكم.',
      ], [
        'Run rigid straight galvanized drive pipe (5–10× fall length).',
        'Bolt ram body onto heavy concrete pad absorbing hammer vibration.',
        'Fit clack waste valve, check valve, and airtight pressure vessel.',
      ]),
      p('hrp-3', 'المرحلة 3: ضبط الصمام وفتحة هواء التنفس (Snifter)', 'Phase 3: Valve Stroke & Air-Charge Tuning', [
        'معايرة ثقل/مشوار صمام النبض لتحقيق 40–80 ضربة إيقاعية منتظمة بالدقيقة.',
        'التأكد من وجود ثقب تنفس دقيق (Snifter Valve) يجدد هواء جرس الضغط تلقائياً.',
        'عدم ترك جرس الهواء يمتلئ بالكامل بالماء لتجنب تلف الصمامات.',
      ], [
        'Tune waste-valve weight/stroke to steady 40–80 beats/min.',
        'Ensure tiny snifter valve replenishes pressure-chamber air cushion.',
        'Prevent chamber waterlogging that knocks out smooth flow.',
      ]),
      p('hrp-4', 'المرحلة 4: شبكة الري بالجاذبية والصيانة', 'Phase 4: Gravity Storage & Maintenance', [
        'توجيه أنبوب الدفع (HDPE مرن) لخزان مرتفع وتشغيل التنقيط بالجاذبية.',
        'الاحتفاظ بصمامات وجوانات احتياطية للتبديل السريع خلال 20 دقيقة.',
        'تنظيف المصفاة أسبوعياً وفحص عدم رجوع الماء عبر الصمام.',
      ], [
        'Pipe output to elevated reservoir feeding gravity drip irrigation.',
        'Keep spare flapper gaskets for 20-minute servicing.',
        'Clear intake screen weekly after rainstorms or debris surges.',
      ]),
    ],
    diagnostics: [
      d('توقف المضخة عن النبض رغم توفر الماء بالمصدر', 'Ram stops beating despite full source flow', 'انحشار حصوة/ورقة بصمام النبض أو امتلاء أنبوب التغذية بالهواء.', 'Debris jammed under waste valve or airlock inside drive pipe.', 'فتح صمام النبض وتنظيفه وتفريغ الهواء بتعبئة الأنبوب ثم الدفع اليدوي مرتين.', 'Flush valve debris, bleed drive-pipe air, restart with 2–3 strokes.'),
      d('ارتجاج عنيف وضعف شديد بتدفق الماء للخزان العلوي', 'Hard hammering bang with weak upper-tank flow', 'فقدان وسادة الهواء داخل جرس الضغط (Waterlogged air chamber).', 'Pressure vessel flooded with water (no air cushion).', 'تفريغ جرس الهواء وإعادة تشغيل الصمام والتأكد من عمل ثقب التنفس.', 'Drain air vessel completely and verify snifter valve is clear.'),
      d('فشل الإغلاق المتكرر لصمام النبض وتدفق هدر متواصل', 'Waste valve fails to slam shut, dumping all water', 'وزن صمام النبض ثقيل جداً مقارنة بضغط السقوط، أو استخدام أنبوب تغذية مرن.', 'Weighted valve too heavy for fall head, or flexible drive pipe.', 'تخفيف وزن الصمام قليلاً واستبدال أي خرطوم مرن بحديد مجلفن صلب.', 'Reduce valve stroke weight and install rigid steel drive pipe.'),
    ],
    economics: {
      cycleAr: 'عمل مستمر 24/7 لعمر تشغيلي 20+ سنة بلا وقود ولا كهرباء',
      cycleEn: 'Continuous 24/7 pumping for 20+ years with zero fuel bill',
      mainCostDriverAr: 'شراء المضخة وأنبوب الدفع الحديدي مرة واحدة فقط',
      mainCostDriverEn: 'One-time ram body and galvanized drive pipe',
      yieldTargetAr: 'توفير 100% من كهرباء أو ديزل الضخ طوال السنة',
      yieldTargetEn: '100% elimination of pumping electricity/diesel costs',
      marginTipAr: 'استخدام فائض السواقي والينابيع الجبلية يضاعف مساحة الري دون أي كلفة تشغيل.',
      marginTipEn: 'Unlocks gravity drip on high hillside terraces at zero running cost.',
    },
    references: ['FAO Water-Lifting Devices (Hydraulic Ram Pumps)', 'Practical Action Ram Pump Engineering Manual'],
  },

  vortex_cold_room: {
    benchmarks: [
      b('vcr-temp', 'حرارة التخزين المستهدفة للخضار والحليب', 'Target Cold-Room Temperature', '2 – 6°م (أو 8–12°م للموز/الطماطم)', '> 14°م (نمو سريع للبكتيريا)', '°C', 'عزل الجدران والباب بسمك ≥ 10 سم يمنع تسرب الحرارة صيفاً.', '≥ 10 cm continuous insulation cuts thermal heat gain dramatically.'),
      b('vcr-rh', 'الرطوبة النسبية لحفظ المحاصيل', 'Storage Chamber Humidity', '85% – 95% (ورقيات) | 75% (بصل/تمر)', '< 65% (ذبول وانكماش)', '% RH', 'منع جفاف الهواء يضاعف وزن المبيعات الطازجة 8–12%.', 'High chamber RH protects fresh produce weight from shriveling.'),
      b('vcr-dt', 'فرق التبريد الفعلي (ΔT)', 'Sustained Thermal Drop (ΔT)', '18 – 28°م تحت حرارة الظهيرة', '< 10°م (تسرب عزل/ضعف مبادل)', '°C', 'إغلاق الباب بشريط مطاطي محكم يضاعف كفاءة الدوامة التبريدية.', 'Airtight vapor gaskets multiply passive/System Z retention 3×.'),
    ],
    checklist: [
      p('vcr-1', 'المرحلة 1: العزل الحراري الفائق ومنع الجسور الحرارية', 'Phase 1: Vapor-Sealed Insulation & Siting', [
        'تظليل الغرفة خارجياً بسقف ثانٍ مزدوج لتجنب الإشعاع الشمسي المباشر.',
        'عزل الجدران والأرضية والسقف بسماكة ≥ 10 سم (فوم/ساندوتش بانل/عازل محلي).',
        'تركيب باب معزول بجوانات مطاطية محكمة وستارة PVC شفافة.',
      ], [
        'Build reflective double-roof shade canopy overhead.',
        'Insulate floor, walls, and ceiling ≥ 10 cm continuous barrier.',
        'Fit gasketed cold door plus clear PVC strip curtain.',
      ]),
      p('vcr-2', 'المرحلة 2: المبادل الدوامي ومسارات تدوير الهواء', 'Phase 2: System Z Heat Exchanger & Airflow', [
        'توجيه مسار الهواء البارد في قنوات نظيفة وتفادي اصطدامه مباشرة بالخضار.',
        'تجهيز مصفاة تكثف وتصريف سليم للماء المتكثف خارج الغرفة.',
        'وضع ترمومتر وهيدرومتر رقمي مع إنذار حرارة مرتفعة.',
      ], [
        'Duct System Z-cooled air uniformly without freezing direct jets.',
        'Slope floor drain for clean condensate removal.',
        'Mount digital temp/RH data logger with high-temp alert.',
      ]),
      p('vcr-3', 'المرحلة 3: الترتيب، التبريد المسبق وإدارة الدفعات', 'Phase 3: Pre-Cooling & Crate Stacking', [
        'تجنب تكديس الصناديق ملاصقة للجدار (اترك فراغ 10–15 سم للتدوير).',
        'جني الخضار صباحاً لإزالة حرارة الحقل قبل إدخالها الغرفة.',
        'تطبيق قاعدة FIFO (الداخل أولاً يخرج أولاً) وفصل التفاح عن الخضار الحساسة للإيثيلين.',
      ], [
        'Leave 10–15 cm wall clearance around vented stacked crates.',
        'Harvest cool mornings so field heat does not overload cooling.',
        'Rotate FIFO and separate ethylene emitters from leafy greens.',
      ]),
      p('vcr-4', 'المرحلة 4: التوفير وتمديد عمر التسويق', 'Phase 4: Shrinkage Tracking & Profit', [
        'مراقبة نسبة الهدر قبل وبعد استخدام غرفة التبريد.',
        'تخزين المحصول أيام وفرة السوق والبيع عند تحسن الأسعار.',
        'غسل وتعقيم الغرفة بماء مؤكسج/خل مخفف بين المواسم.',
      ], [
        'Quantify post-harvest loss drop (often 30% → < 5%).',
        'Buffer harvest during market gluts to capture higher prices.',
        'Sanitize walls/floors cleanly with food-safe wash between seasons.',
      ]),
    ],
    diagnostics: [
      d('عجز الغرفة عن هبوط الحرارة تحت 14°م ظهراً', 'Chamber stalling above 14°C at midday', 'تسرب هواء حار من جوان الباب، ضعف عزل السقف، أو حرارة حقلية زائدة.', 'Leaky door gasket, thin roof insulation, or warm produce overload.', 'سد الفجوات بشريط مطاطي، تركيب ستارة PVC، والتظليل المزدوج للسقف.', 'Replace door seals, hang strip curtain, and add solar shade roof.'),
      d('ذبول وانكماش الخضار الورقية داخل التبريد', 'Shriveling limp leafy greens in storage', 'انخفاض الرطوبة النسبية (< 70%) أو تيار هواء جاف مباشر.', 'Low chamber RH (< 70%) or direct high-speed draft.', 'خفض سرعة المروحة على المحاصيل الورقية واستعمال صناديق مبطنة مثقبة.', 'Soften airflow, line crates with vented liners, boost RH to 90%.'),
      d('تلف وتسارع تعفن الخضار رغم انخفاض الحرارة', 'Rapid soft rot despite cold chamber reading', 'تكديس صناديق بلا فراغ تهوية أو دخول ثمار مبللة متضررة.', 'Blocked crate airflow or bruised wet spoiled intake.', 'الفرز الصارم قبل التخزين وترك ممرات هواء بين كل رصة.', 'Sort out bruised items pre-entry and space crates for circulation.'),
    ],
    economics: {
      cycleAr: 'عمر تشغيلي 15+ سنة مع وفر ضخم في فاقد المحاصيل',
      cycleEn: '15+ yr life saving 20–35% of seasonal harvest',
      mainCostDriverAr: 'العزل الحراري وتكلفة البناء لمرة واحدة فقط',
      mainCostDriverEn: 'One-time insulated enclosure and heat exchanger',
      yieldTargetAr: 'إطالة عمر الحفظ 3×–5× وخفض الفاقد تحت 5%',
      yieldTargetEn: '3×–5× longer shelf-life slashing spoilage below 5%',
      marginTipAr: 'تأجير جزء من سعة التبريد للمزارعين المجاورين يسرع استرداد التكلفة.',
      marginTipEn: 'Renting spare cooling bays to neighboring farms pays back CAPEX fast.',
    },
    references: ['FAO Cold Chain & Post-Harvest Storage Manuals', 'ASHRAE Agricultural Cold Storage Principles'],
  },

  evaporative_cooler: {
    benchmarks: [
      b('ev-dt', 'الانخفاض الحراري الفعال بالتبخير (ΔT)', 'Evaporative Cooling Drop (ΔT)', '8 – 14°م (في الجو الجاف RH < 40%)', 'RH خارجية > 75% (توقف التبريد)', '°C', 'يزداد أداء المبرد التبخيري كلما انخفضت الرطوبة الخارجية (صحراء/سهوب).', 'Cooling power peaks in hot arid/semi-arid climates (RH < 40%).'),
      b('ev-rh', 'الرطوبة النسبية للخروج', 'Chamber Outlet Humidity', '75% – 90% RH', 'نقص الماء (جفاف الوسادة)', '% RH', 'يحفظ الخضار الطازجة (خس، طماطم، جزر) بدون ذبول.', 'Maintains crisp moisture-rich air ideal for produce holding.'),
      b('ev-pad', 'سرعة الهواء عبر الوسادة (Pad)', 'Air Velocity Across Wet Pad', '1.0 – 1.8', '> 2.5 (رذاذ مائي متطاير)', 'm/s', 'الترطيب المتجانس بلا بقع جافة يضمن أقصى كفاءة تبريد.', 'Evenly wet media with zero dry streaks maximizes ΔT.'),
    ],
    checklist: [
      p('ev-1', 'المرحلة 1: ملاءمة المناخ وبناء الغرفة الظليلة', 'Phase 1: Climate Fit & Shaded Orientation', [
        'التحقق من أن الرطوبة الخارجية الصيفية < 55% (مثالي للصحراء والهضاب).',
        'توجيه الوسادة المبللة (الفحم/السلولوز/القش/الطوب الرملي) نحو اتجاه الرياح.',
        'بناء سقف مظلل جيد التهوية لحماية الهيكل من الشمس المباشرة.',
      ], [
        'Verify summer ambient RH stays < 55% for strong wet-bulb drop.',
        'Face wet pad wall toward prevailing dry breeze.',
        'Add ventilated shade roof above cooler keeping direct sun off.',
      ]),
      p('ev-2', 'المرحلة 2: نظام الترطيب المتجانس وتصريف الأملاح', 'Phase 2: Water Distribution & Bleed-Off', [
        'ضبط أنبوب تقطير منتظم لترطيب كامل الوسادة دون رش فائض.',
        'تركيب خزان ماء نظيف مع عوامة وتصريف دوري 10% لمنع تراكم الكلس.',
        'لغرف Zeer الفخارية: ملء الفراغ بين الإناءين برمل نهري نظيف رطب.',
      ], [
        'Tune drip header so full pad stays evenly damp with no dry streaks.',
        'Fit float valve and periodic bleed-off to stop mineral salt scaling.',
        'For clay Zeer pots, pack clean river sand evenly between vessels.',
      ]),
      p('ev-3', 'المرحلة 3: النظافة الصحية ومنع الطحالب والروائح', 'Phase 3: Hygiene & Algae Control', [
        'ترك الوسادة تجف ساعة صباحاً إن لزم أو استخدام إضافات طبيعية آمنة لمنع الطحالب.',
        'غسل الوسائد بماء نقي وخل مخفف شهرياً لإزالة الترسبات الكلسية.',
        'فحص خلو الغرفة من روائح العفن أو تجمع الماء الراكد.',
      ], [
        'Descale pads monthly with clean water/mild vinegar flush.',
        'Avoid stagnant sump water that grows algae and foul odors.',
        'Keep interior floor clean, slatted, and free of pooling water.',
      ]),
      p('ev-4', 'المرحلة 4: ترتيب المحصول والاستفادة القصوى', 'Phase 4: Produce Placement & Zero-Power Gain', [
        'وضع الصناديق على رفوف مشبكة مرتفعة للسماح بدوران الهواء البارد الرطب.',
        'حفظ البصل والثوم في مكان جاف آخر (لا يناسبها التبريد الرطب العالي).',
        'قياس الوزن المحفوظ وحساب زيادة مدة الصلاحية (3–5 أيام إضافية).',
      ], [
        'Stack produce on slatted raised shelves for even cool flow.',
        'Keep dry crops (onions, garlic, dry grain) outside humid chamber.',
        'Log extended freshness window (+3–7 extra saleable days).',
      ]),
    ],
    diagnostics: [
      d('ضعف التبريد وتحول الهواء إلى دافئ خانق رطب', 'Poor cooling; air feels warm and muggy', 'رطوبة خارجية عالية (> 75%) أو غياب فتحة خروج الهواء الساخن.', 'High ambient humidity (> 75%) or closed exhaust opening.', 'فتح نافذة إخراج الهواء بالجهة المقابلة وتفعيل التبريد فقط أثناء جفاف النهار.', 'Open opposite exhaust vent fully; operate strictly in drier air.'),
      d('انسداد الوسائد بترسبات بيضاء كلسية وانخفاض ΔT', 'White hard mineral scale crusting cooling pads', 'تبخر ماء مالح/عسر بدون تصريف دوري (Bleed-off).', 'Hard water mineral deposits from zero bleed-off.', 'غسل الوسائد بالخل المخفف أو استبدالها، وتطبيق تفريغ 10% من ماء الخزان أسبوعياً.', 'Descale gently with vinegar wash and bleed 10% sump water weekly.'),
      d('رائحة طحالب أو عفونة في الهواء الداخل', 'Musty algae or fishy odor blowing out', 'ماء راكد ملوث في الحوض السفلي وعدم تنظيف الوسادة.', 'Stagnant biological biofilm growing inside sump/pad.', 'تفريغ وتنظيف الحوض بالكامل وتجفيف الوسائد بالشمس دورياً.', 'Drain/scrub sump thoroughly and sun-dry pad periodically.'),
    ],
    economics: {
      cycleAr: 'تشغيل منخفض الكلفة جداً (أقل بـ 85% كهرباء من الفريون/الكمبريسور)',
      cycleEn: 'Up to 85% lower power use than mechanical AC/refrigeration',
      mainCostDriverAr: 'هيكل محلي ووسادة تبخير (أو أواني فخار) رخيصة الصيانة',
      mainCostDriverEn: 'Low-cost local walls/pads or porous clay vessels',
      yieldTargetAr: 'إطالة صلاحية الخضار والحليب 2×–4× في المناطق الجافة',
      yieldTargetEn: '2×–4× longer produce freshness in hot arid zones',
      marginTipAr: 'مثالي كمبرد ميداني بجوار الحقل لإزالة حرارة القطاف فورياً.',
      marginTipEn: 'Ideal zero-grid field cooler removing harvest heat on the spot.',
    },
    references: ['FAO / Practical Action Evaporative Cooling (Zeer & ECCD)', 'ASHRAE Direct Evaporative Cooling Design Guide'],
  },

  solar_chimney_dryer: {
    benchmarks: [
      b('sd-temp', 'حرارة التجفيف الآمنة للثمار والأعشاب', 'Safe Drying Chamber Temp', '40–45°م (أعشاب) | 50–60°م (طماطم/فاكهة)', '> 68°م (احتراق اللون والفيتامينات)', '°C', 'حماية المحصول من الشمس المباشرة تحفظ اللون الطبيعي والنكهة.', 'Indirect airflow drying preserves natural color, aroma, and vitamin C.'),
      b('sd-moist', 'الرطوبة النهائية الآمنة للتخزين', 'Final Dried Moisture Target', '8% – 12% (aw < 0.60)', '> 16% (تعفن داخل العبوة)', '%', 'النزول تحت 12% يمنع نمو العفن لـ 12–24 شهراً بلا ثلاجة.', 'Below 12% moisture guarantees mold-free storage for 12–24 mo.'),
      b('sd-draft', 'ارتفاع المجمع والمدخنة السوداء', 'Collector & Black Chimney Draft', 'مدخنة سوداء ≥ 2–3 م بسحب حراري قوي', 'مدخنة قصيرة مظللة (تكثف بخار)', 'متر', 'التدرج الحراري بالمدخنة يسحب الرطوبة دون أي مروحة كهربائية.', 'Tall matte-black solar chimney pulls steady air without electricity.'),
    ],
    checklist: [
      p('sd-1', 'المرحلة 1: توجيه المجمع الشمسي وعزل القاع', 'Phase 1: Solar Collector Tilt & Insulation', [
        'توجيه المجمع نحو الجنوب (شمال خط الاستواء) بزاوية ميل تعادل خط العرض.',
        'طلاء اللوح الماص بالأسود المطفي وعزل القاع بـ 5 سم صوف صخري أو فوم.',
        'تأمين شبك حشرات ناعم (Insect Mesh) على مدخل الهواء ومخرج المدخنة.',
      ], [
        'Orient matte-black collector toward equator tilted to latitude.',
        'Insulate collector floor with ≥ 5 cm rockwool or rigid foam.',
        'Screen both bottom air inlet and chimney top with fine insect mesh.',
      ]),
      p('sd-2', 'المرحلة 2: تحضير الشرائح المتساوية والتحميل', 'Phase 2: Uniform Slicing & Tray Loading', [
        'غسل وتقطيع الثمار بشرائح متجانسة (3–6 مم) لتجف معاً بنفس الوقت.',
        'استعمال ليمون/حمض طبيعي للوقاية من اسمرار التفاح والمشمش والموز.',
        'فرد الشرائح في طبقة واحدة فوق صواني ستانلس/شبك غذائي دون تكديس.',
      ], [
        'Slice uniformly (3–6 mm) so every piece dries at the same rate.',
        'Dip apples/apricots lightly in lemon juice against browning.',
        'Load single layer on food-safe mesh trays leaving airflow gaps.',
      ]),
      p('sd-3', 'المرحلة 3: ضبط التهوية ومراقبة الحرارة والقلب', 'Phase 3: Airflow Venting & Tray Rotation', [
        'مراقبة حرارة الغرفة (ضبط بوابة الهواء لمنع تجاوز 45°م للأعشاب).',
        'تبديل ترتيب الصواني (أعلى/أسفل) مرة يومياً لتوحيد التجفيف.',
        'إغلاق البوابات ليلاً لمنع عودة الندى والرطوبة للمنتج الجاف.',
      ], [
        'Modulate damper so herbs hold ≤ 45°C and fruit 50–60°C.',
        'Swap top/bottom trays daily for even moisture removal.',
        'Close inlet/exit flaps overnight to block dew re-absorption.',
      ]),
      p('sd-4', 'المرحلة 4: التبريد والتعبئة المحكمة (Conditioning)', 'Phase 4: Conditioning & Moisture-Safe Pack', [
        'إجراء التجانس (Conditioning) بوضع المنتج 3 أيام بوعاء محكم لمعادلة الرطوبة.',
        'التعبئة بأكياس ألمنيوم أو زجاج داكن محكم بعيداً عن الضوء.',
        'حساب نسبة التجفيف (مثال: 10 كجم طماطم ← 1 كجم مجفف) وتسعير القيمة المضافة.',
      ], [
        'Condition dried goods 3 days in sealed jar checking zero fogging.',
        'Seal airtight in foil pouches or UV-safe dark glass.',
        'Price retail weight accurately covering dry-down ratio (e.g. 10:1).',
      ]),
    ],
    diagnostics: [
      d('تقطر ماء وتكثف بخار داخل الزجاج وعفن بالثمار', 'Moisture condensation inside chamber and surface mold', 'ضعف سحب الهواء بالمدخنة، تحميل سميك جداً، أو انسداد شبك الحشرات.', 'Weak chimney draft, overloaded trays, or choked inlet mesh.', 'تطويل المدخنة السوداء، فرد الشرائح بطبقة واحدة، وتنظيف الشبك.', 'Extend matte-black chimney height, thin tray load, clear mesh.'),
      d('تصلب الطبقة الخارجية وبقاء القلب رطباً (Case Hardening)', 'Dry leathery outer crust trapping wet raw center', 'حرارة مفرطة سريعة (> 70°م) في الساعات الأولى.', 'Excessive initial heat (> 70°C) sealing surface pores.', 'خفض الحرارة بإدخال هواء أكثر وتوسيع فتحات التهوية في البداية.', 'Open damper fully to keep gentle 50–55°C steady drying.'),
      d('اسمرار وفقدان رائحة الأعشاب العطرية بعد التجفيف', 'Browning herbs with flat lost volatile aroma', 'تعريض مباشر للأشعة فوق البنفسجية أو حرارة > 45°م.', 'Direct UV sunlight or drying heat exceeding 45°C.', 'التجفيف غير المباشر بغرفة مظلمة دافئة ≤ 42°م فقط.', 'Dry herbs strictly indirectly under shade below 42°C.'),
    ],
    economics: {
      cycleAr: '1 – 3 أيام لدفعة التجفيف (صفر استهلاك كهرباء/غاز)',
      cycleEn: '1–3 days per batch with zero electricity or gas bill',
      mainCostDriverAr: 'تكلفة الخشب/الحديد/الزجاج لمرة واحدة (عمر 10–15 سنة)',
      mainCostDriverEn: 'One-time frame and glazing CAPEX (10–15 yr life)',
      yieldTargetAr: 'تحويل فائض الخضار والفاكهة إلى منتج جاف يدوم عاماً بسعر 4×–8×',
      yieldTargetEn: 'Turns perishable surplus into shelf-stable goods at 4×–8× price',
      marginTipAr: 'الطماطم المجففة بالزيت والأعشاب العطرية تفتح أسواق التصدير والمطاعم الفاخرة.',
      marginTipEn: 'Sun-dried tomatoes and culinary herbs command top gourmet prices.',
    },
    references: ['FAO Solar Drying Technology & Fruit Dehydration Manual', 'GIZ / Practical Action Indirect Solar Dryer Handbook'],
  },

  olla_coil_irrigation: {
    benchmarks: [
      b('ol-save', 'توفير مياه الري بالفخار المسامي (Ollas)', 'Water Savings vs Surface Drip', '50% – 70% أقل استهلاكاً', 'أواني مزججة (لا تنفذ الماء)', '% وفر', 'تفرز المسام الماء فقط عند جفاف التربة المجاورة للجذور تلقائياً.', 'Micropores release moisture strictly as roots dry the soil.'),
      b('ol-rad', 'نصف قطر ترطيب الإناء الفخاري', 'Effective Wetting Radius', '≈ 1.0× إلى 1.5× قطر الإناء (30–50 سم)', 'غرس النبات بعيداً > 80 سم', 'سم', 'يُدفن الإناء بحيث يبقى عنقه فوق السطح 3–5 سم لإعادة الملء.', 'Bury pot rim 3–5 cm above soil surface with lid against evaporation.'),
      b('ol-coil', 'ضخ الناعورة الحلزونية (Wirtz Coil)', 'Spiral Stream Pump Head', 'يرفع 1 – 6 م بتيار النهر فقط (0 كهرباء)', 'انخفاض سرعة التيار < 0.5 م/ث', 'متر', 'بديل هيدروليكي رائع لرفع الماء من الأنهار البطيئة دون وقود.', 'Zero-fuel helical coil lifts river water using gentle current alone.'),
    ],
    checklist: [
      p('ol-1', 'المرحلة 1: اختيار الفخار غير المزجج وفحص النفاذية', 'Phase 1: Unglazed Terracotta Porosity Test', [
        'التأكد أن الفخار من طين طبيعي محروق بدون طلاء زجاجي مانع للنفاذية.',
        'إجراء اختبار التعرق (ملء الإناء بالماء ومراقبة رطوبة سطحه الخارجي بعد ساعتين).',
        'غلق الثقب السفلي (إن وجد) بسدادة طين/سيليكون غذائي مقاوم للماء.',
      ], [
        'Verify low-fire unglazed terracotta clay pots (no glaze).',
        'Run sweat test: filled pot should feel cool/damp outside in 2h.',
        'Seal any bottom drainage hole watertight before burying.',
      ]),
      p('ol-2', 'المرحلة 2: الدفن حول الجذور والغطاء المانع للتبخر', 'Phase 2: Burying, Planting & Mulching', [
        'دفن الأواني على بعد 20–40 سم من شتلات الخضار أو محيط الأشجار الصغيرة.',
        'تغطية فوهة الإناء بغطاء/حجر لمنع التبخر وتوالد البعوض.',
        'فرش التربة حول النبات بمالش عضوي (قش/أوراق) لتعظيم حفظ الرطوبة.',
      ], [
        'Bury pots 20–40 cm from roots leaving neck 3–5 cm above ground.',
        'Cap every pot with lid/tile stopping evaporation and mosquitoes.',
        'Spread dry organic mulch around plants to amplify water savings.',
      ]),
      p('ol-3', 'المرحلة 3: ربط التعبئة الآلية أو الناعورة الحلزونية', 'Phase 3: Refill Schedule & Wirtz Coil Pump', [
        'إعادة ملء الأواني كل 3–7 أيام حسب الموسم وعمر الجذور.',
        'للمشاريع الكبرى: ربط عدة أواني بخط تنقيط علوي بضغط منخفض أو خزان مرتفع.',
        'استعمال ماء قليل الملوحة لإطالة عمر مسامات الفخار لعدة مواسم.',
      ], [
        'Refill pots every 3–7 days depending on crop heat demand.',
        'Daisy-chain large plots via float-fed low-pressure header line.',
        'Use low-salt water so clay micropores stay open multiple years.',
      ]),
      p('ol-4', 'المرحلة 4: التنظيف الشتوي ومضاعفة الكفاءة', 'Phase 4: Descaling & Off-Season Care', [
        'غسل السطح الخارجي سنوياً بماء/خل مخفف لإزالة الأملاح والكلس المتراكم.',
        'تفريغ الأواني قبل الصقيع القارس بالمناطق الباردة لمنع تشقق الفخار.',
        'تسجيل التوفير الشهري بمياه الري مقارنة بالرش أو الغمر.',
      ], [
        'Scrub mineral crust gently with diluted vinegar each off-season.',
        'Drain pots prior to hard freezes preventing clay cracking.',
        'Log seasonal water-volume reduction vs conventional irrigation.',
      ]),
    ],
    diagnostics: [
      d('توقف تسرب الماء وجفاف التربة حول الإناء الممتلئ', 'Pot stays full while surrounding soil turns bone dry', 'تكلس المسامات بأملاح المياه العسرة أو التفاف كثيف لجذور الأشجار.', 'Mineral salt pore clogging or dense choking root mat.', 'إخراج الإناء، نقع/غسل سطحه بخل مخفف ثم تنظيفه بالفرشاة وإعادة دفنه.', 'Lift pot, scrub exterior lightly in mild vinegar, clear roots, re-bury.'),
      d('نفاذ الماء خلال أقل من 12 ساعة رغم صغر النبات', 'Pot empties in under 12 hours despite tiny seedling', 'شرخ غير مرئي أو سدادة سفلية مسربة أو تربة رملية نفاذة جداً.', 'Hairline clay crack, leaky bottom plug, or pure gravel soil.', 'فحص تسريب القاع وإضافة كمبوست/طين حول محيط التربة الرملية.', 'Inspect crack/plug and blend clay/compost into sandy backfill.'),
      d('انتشار البعوض والطحالب داخل فوهة الإناء', 'Mosquito larvae and green algae inside pot neck', 'ترك الأواني مكشوفة للشمس دون أغطية محكمة.', 'Open sun-exposed pots without lids.', 'تغطية كل إناء فوراً بحجر أو غطاء فخاري/بلاستيكي داكن.', 'Cover every pot opening tightly with opaque lid/stone.'),
    ],
    economics: {
      cycleAr: 'عمر الفخار 5–10 سنوات في التربة دون استهلاك طاقة',
      cycleEn: '5–10 yr pot lifespan operating purely by soil suction',
      mainCostDriverAr: 'شراء/تصنيع الفخار المحلي لمرة واحدة فقط',
      mainCostDriverEn: 'One-time local artisan terracotta purchase',
      yieldTargetAr: 'خفض استهلاك مياه الري 50%–70% في البساتين الصحراوية والجافة',
      yieldTargetEn: '50%–70% irrigation water savings in arid/desert gardens',
      marginTipAr: 'أكبر عائد ملموس يظهر في غرس الأشجار الجديدة بالصحراء والسهوب الجافة.',
      marginTipEn: 'Boosts young desert orchard survival dramatically during summer droughts.',
    },
    references: ['FAO Subsurface Clay-Pot (Olla) Irrigation Guide', 'Bainbridge — Gardening with Less Water (Academic Press)'],
  },

  vortex_hybrid_plant: {
    benchmarks: [
      b('vhp-rec', 'نسبة استرداد المياه والطاقة في المحطة الهجينة', 'Integrated Recovery Efficiency', '≥ 70% تبريد + حرارة + ري متكامل', '< 35% (فقدان حراري/تسرب)', '%', 'تجمع بين الدوامة التبريدية، الهواء/الماء، والكتلة الحيوية في دورة واحدة.', 'Unifies System Z cooling, waste heat, water, and biogas seamlessly.'),
      b('vhp-dt', 'فرق التبريد والتسخين عبر المبادل', 'Thermal Cascade ΔT', 'حفظ 2–6°م + ماء دافئ 45–60°م', 'عدم فصل الخطوط الحرارية', '°C', 'الاستفادة من حرارة طرد المبرد لتسخين الماء أو التجفيف الشمسي.', 'Heat rejected by cooling side feeds drying or digester warmth.'),
      b('vhp-pow', 'نسبة الاعتماد على الطاقة المتجددة', 'Renewable Off-Grid Autonomy', '80% – 100% شمسي/بيوغاز/جاذبية', 'اعتماد > 50% على مولد ديزل', '%', 'توزيع الأحمال الحرارية يقلل حجم البطاريات المطلوبة بنسبة كبيرة.', 'Thermal storage reduces expensive battery bank needs sharply.'),
    ],
    checklist: [
      p('vhp-1', 'المرحلة 1: دراسة الأحمال المترابطة للمزرعة', 'Phase 1: Load Synergy & Site Layout', [
        'تحديد احتياج الغرفة الباردة، المجفف، والماء الساخن/البيوغاز بالموقع.',
        'وضع الوحدات متجاورة لتقصير أنابيب التبادل الحراري وعزلها جيداً.',
        'اعتماد خزانات الماء والكتل الحرارية كبديل عن البطاريات الكيميائية.',
      ], [
        'Map cold-storage, drying, hot-water, and biogas loads together.',
        'Cluster modules tightly minimizing insulated pipe runs.',
        'Use water tanks and phase-change buffers instead of big batteries.',
      ]),
      p('vhp-2', 'المرحلة 2: عزل الدوائر وتركيب الصمامات والمقاييس', 'Phase 2: Insulated Loops & Gauges', [
        'عزل كل أنابيب البارد عن الساخن مع صمامات عدم رجوع ومحابس عزل.',
        'تركيب ترمومترات عند كل مدخل ومخرج لمراقبة كفاءة التبادل.',
        'حماية المراوح والمضخات الكهربائية بقواطع وحساسات جهد.',
      ], [
        'Insulate hot vs cold loops cleanly with check/isolation valves.',
        'Fit inlet/outlet thermometers monitoring real-time ΔT.',
        'Protect DC/AC blowers and pumps with voltage cutoffs.',
      ]),
      p('vhp-3', 'المرحلة 3: جدولة التشغيل المتزامن مع ذروة الشمس', 'Phase 3: Solar-Synced Operation', [
        'تشغيل أعلى حمل تبريد وضخ خلال ذروة الإشعاع الشمسي (10ص–4م).',
        'استغلال حرارة النهار الفائضة لتسخين الهاضم أو غرفة التجفيف.',
        'تنظيف المبادل الهوائي والفلاتر أسبوعياً لضمان ثبات التدفق.',
      ], [
        'Peak-load cooling/pumping inside strong solar window (10am–4pm).',
        'Direct rejected midday heat to digester warming or crop drying.',
        'Wash dust off heat-exchanger fins and intake filters weekly.',
      ]),
      p('vhp-4', 'المرحلة 4: حساب الجدوى المجمعة والربط الزراعي', 'Phase 4: Multi-Unit ROI Accounting', [
        'توثيق الوفورات مجتمعة (تبريد + تجفيف + طاقة + سماد حيوي).',
        'إعداد مخطط صيانة ربع سنوي لكل صمام وحساس ومضخة.',
        'توسيع السعة تدريجياً بوحدات نمطية (Modular) حسب نمو المحصول.',
      ], [
        'Sum combined savings across cold chain, drying, fuel, and inputs.',
        'Maintain quarterly valve/seal/pump maintenance schedule.',
        'Scale capacity modularly as farm harvest tonnage grows.',
      ]),
    ],
    diagnostics: [
      d('تراجع كفاءة التبريد والتسخين معاً في نفس الوقت', 'Simultaneous drop in both cooling and heat output', 'انسداد فلاتر الهواء بالغبار أو تسرب وصلات بين الدائرتين.', 'Dust-choked fins or short-circuit air leaks across baffle.', 'تنظيف المبادلات الهوائية وفحص الجوانات العازلة بين المسار البارد والساخن.', 'Clean fins/filters and reseal insulated partition gaskets.'),
      d('توقف النظام مساءً رغم شمس النهار القوية', 'Premature evening shutdown despite bright midday sun', 'نقص سعة التخزين الحراري/المائي أو ترك الأبواب مفتوحة بالظهيرة.', 'Undersized thermal buffer or open afternoon doors.', 'إغلاق الستائر المحكمة وتكبير خزان الماء/الكتلة الحرارية العازلة.', 'Enforce closed door strip-curtains and expand thermal mass tank.'),
      d('تراكم مياه وتكثف زائد حول الأنابيب', 'Heavy condensation pooling beneath pipes', 'تلف عزل أنبوب البرودة أو انسداد خط تصريف الماء المتكثف.', 'Degraded cold-pipe foam wrap or clogged drain.', 'استبدال العزل المغلق الخلايا وتسليك أنبوب الصرف الخارجي.', 'Re-wrap with closed-cell foam insulation and clear drain line.'),
    ],
    economics: {
      cycleAr: 'تشغيل مستدام 15+ سنة بتآزر ثلاثي يختصر رأس المال',
      cycleEn: '15+ yr life cutting standalone equipment CAPEX',
      mainCostDriverAr: 'الإنشاء الهيكلي والمبادل الحراري مرة واحدة فقط',
      mainCostDriverEn: 'One-time insulated modular hub build',
      yieldTargetAr: 'استقلالية طاقية للمزرعة تصل لـ 80%–100% وخفض الفاقد < 5%',
      yieldTargetEn: '80%–100% farm thermal autonomy with < 5% spoilage',
      marginTipAr: 'الدمج الحراري أرخص بكثير من شراء مبرد وسخان ومجفف منفصلين.',
      marginTipEn: 'Cascade integration beats buying separate AC, dryer & heater by ~40%.',
    },
    references: ['IRENA Renewable Energy for Agri-Food Systems', 'ASHRAE Heat-Recovery & Thermal Storage Standards'],
  },

  trompe_air_compressor: {
    benchmarks: [
      b('tr-head', 'عمق عمود الماء الهابط والضغط الناتج', 'Fall Depth & Compressed Air Pressure', '1 م ضغط ≈ 10 م هبوط مائي (1 بار)', 'تسرب هواء بالغرفة السفلية', 'بار / م', 'ضغط 0.3–0.6 بار يكفي بكفاءة هائلة لتهوية أحواض الأسماك والأكوابونيك.', '0.3–0.6 bar supplies continuous zero-power aquaculture aeration.'),
      b('tr-oil', 'نقاء الهواء المضغوط المنتج', 'Oil-Free Cool Air Quality', '100% خالٍ من الزيت وبارد/مرطب', 'وجود غاز مشبع زائد', 'نوعية هواء', 'مثالي لتهوية المفرخات والأسماك وورش المزرعة بأمان بيئي.', '100% oil-free isothermal air perfect for fish tanks & biofilters.'),
      b('tr-ratio', 'نسبة سحب الهواء إلى الماء', 'Air-to-Water Entrainment', '15% – 30% حجمياً بتدفق متواصل', '< 5% (رأس سحب مسدود/غير مضبوط)', '% حجمي', 'ضبط فوهة سحب الهواء العلوية (Venturi) يضاعف إنتاج الهواء.', 'Tuned venturi air-inlet jets maximize continuous bubble draw.'),
    ],
    checklist: [
      p('tr-1', 'المرحلة 1: قياس السقوط المائي وحساب الضغط المطلوب', 'Phase 1: Hydraulic Drop & Pressure Sizing', [
        'قياس فرق الارتفاع المتاح بين القناة العلوية ومخرج الماء السفلي.',
        'تحديد الضغط المطلوب (مثال: 2 م هبوط لتهوية حوض عمقه 1.2 م بسهولة).',
        'حفر بئر عمودي أو تركيب عمود رأسي محكم مع غرفة فصل سفلية (Separation Chamber).',
      ], [
        'Survey available vertical drop between source weir and tailrace.',
        'Match fall depth to tank depth (e.g. 2 m fall aerates 1.2 m pond).',
        'Construct airtight vertical shaft and sealed lower air-water tank.',
      ]),
      p('tr-2', 'المرحلة 2: تركيب رأس الشفط (Venturi) وخط الهواء', 'Phase 2: Venturi Head & Air Header Pipe', [
        'تجهيز مدخل هواء متعدد الثقوب أو فوهات فنتوري بشبك لمنع دخول الحشرات.',
        'تثبيت مخرج الهواء بأعلى سقف الغرفة السفلية فوق منسوب الماء دوماً.',
        'تركيب صمام تخفيف ضغط ومقياس بار لسلامة التشغيل.',
      ], [
        'Fit multi-tube venturi air intake protected by insect screen.',
        'Tap compressed air strictly from highest crown of lower chamber.',
        'Install pressure gauge and safety relief valve on output line.',
      ]),
      p('tr-3', 'المرحلة 3: ضبط منسوب خرج الماء (Tailrace) والتهوية', 'Phase 3: Water Seal Level & Bubble Stones', [
        'رفع أنبوب خروج الماء للمستوى المطلوب لتوليد الضغط الهيدروستاتيكي بالداخل.',
        'توصيل خط الهواء لأحجار التهوية (Air Stones/Diffusers) بأحواض السمك.',
        'فحص خلو الخط من تجمعات الماء المتكثف في المنخفضات.',
      ], [
        'Set exit tailrace riser height to lock desired back-pressure.',
        'Plumb dry air line directly to pond diffusers/air-stones.',
        'Drain low spots preventing water plugs in delivery hose.',
      ]),
      p('tr-4', 'المرحلة 4: التشغيل المستمر والصيانة', 'Phase 4: 24/7 Run & Seasonal Clean', [
        'تنظيف شبك المصفاة العلوية من أوراق الشجر والطمي بعد الفيضانات.',
        'مراقبة ثبات ضغط الهواء وعدم وجود تسريبات بمفاصل الأنابيب.',
        'تسجيل وفر الكهرباء الشهري مقارنة بمنافيخ الهواء (Blowers) التجارية.',
      ], [
        'Clear upper intake debris rack after heavy rains.',
        'Soap-check threaded air joints periodically for quiet efficiency.',
        'Log monthly kWh savings vs electric aquaculture blowers.',
      ]),
    ],
    diagnostics: [
      d('خروج ماء فقط من أنبوب الهواء المضغوط', 'Water surging up into air-delivery pipe', 'انسداد أنبوب خروج الماء السفلي أو ضغط راجع أعلى من السقوط.', 'Blocked tailrace exit or back-pressure exceeding water fall.', 'تسليك مخرج الماء السفلي وخفض عمق أحجار التهوية بـ 30 سم.', 'Clear tailrace drain and raise pond diffusers slightly shallower.'),
      d('ضغط هواء ضعيف جداً رغم جريان الماء الكامل', 'Very weak air flow despite strong water drop', 'انسداد فوهات سحب الهواء العلوية أو تسرب هواء من سقف غرفة الفصل.', 'Clogged venturi air holes or leak at lower chamber dome.', 'تنظيف شبك الشفط وفحص إحكام غطاء/مفصل سقف الغرفة السفلية.', 'Clear venturi air tubes and seal dome joints airtight.'),
      d('انقطاع التيار الهوائي شتاءً/صيفاً أثناء تذبذب النبع', 'Intermittent air loss as stream flow drops', 'انخفاض تدفق الماء دون الحد الأدنى لدفع الفقاعات للأسفل.', 'Water velocity fell below bubble drag velocity (~0.3 m/s).', 'سد جزء من فوهات النزول لتقليل القطر ورفع سرعة سقوط الماء.', 'Blank off spare down-pipe tubes to keep velocity above 0.4 m/s.'),
    ],
    economics: {
      cycleAr: 'تهوية وضغط هواء 24/7 لمدة 20+ سنة بلا كهرباء ولا أجزاء متحركة',
      cycleEn: '20+ yr zero-moving-parts 24/7 air compressor',
      mainCostDriverAr: 'أنابيب PVC ضغط عالي/حديد وخزان فصل محكم لمرة واحدة',
      mainCostDriverEn: 'One-time rigid pipes and sealed separation tank',
      yieldTargetAr: 'توفير 100% من كهرباء تهوية أحواض الأسماك والأكوابونيك',
      yieldTargetEn: '100% savings on continuous fish-pond aeration power',
      marginTipAr: 'أكثر نظام تهوية أماناً لمزارع التراوت والأسماك لأنه لا ينقطع مع انطفاء الكهرباء!',
      marginTipEn: 'Immune to grid blackouts — ideal failsafe aeration for fish farms.',
    },
    references: ['Practical Action / Historical Hydraulic Air Compressor Engineering', 'FAO Small-Scale Aeration & Gravity Systems'],
  },

  fog_dew_harvester: {
    benchmarks: [
      b('fg-yield', 'مردود جمع الضباب / الندى', 'Daily Water Collection Yield', '3–10 لتر/م²/يوم (ضباب) | 0.2–0.6 (ندى)', 'رياح جافة < 60% RH', 'L/m²/day', 'السواحل والمرتفعات الضبابية تحقق أعلى مردود للمتر المربع من الشبك.', 'Coastal/mountain ridges with fog deliver 10× more water than dew alone.'),
      b('fg-mesh', 'مقاس ومادة شبك جمع الضباب', 'Optimal Fog Collector Mesh', 'بولي بروبيلين (Raschel 35–40% تظليل طبقتين)', 'شبك كثيف جداً (> 70% يصد الرياح)', '% shade', 'الكثافة المتوسطة تلتقط القطيرات دون تحويل التيار الهوائي جانباً.', 'Dual-layer 35–40% Raschel mesh captures droplets without blocking wind.'),
      b('fg-wind', 'توجيه الشبك عمودياً على الرياح', 'Wind Orientation Angle', '90° عمودي على اتجاه الضباب السائد', 'موازٍ لاتجاه الرياح (صفر إنتاج)', '°', 'تثبيت الكابلات المعدنية والأساسات ضروري ضد العواصف.', 'Perpendicular facing + guy-wires maximize yield and storm survival.'),
    ],
    checklist: [
      p('fg-1', 'المرحلة 1: رصد اتجاه الرياح واختيار الشبك', 'Phase 1: Wind Survey & Dual-Layer Mesh', [
        'مراقبة اتجاه الضباب السائد وسرعة الرياح في الموقع (مثالي 3–8 م/ث).',
        'تجهيز شبك Raschel مقاوم للأشعة UV بطبقتين مزدوجتين.',
        'تدعيم الأعمدة بأساسات خرسانية وأسلاك شد (Guy-wires) مقاومة للرياح العاتية.',
      ], [
        'Confirm prevailing fog-bearing wind direction and speed (3–8 m/s).',
        'Source UV-stabilized dual-layer 35% Raschel fog mesh.',
        'Anchor masts firmly with concrete footings and tensioned guy-wires.',
      ]),
      p('fg-2', 'المرحلة 2: تركيب الميزاب، الفلتر وخزان التخزين', 'Phase 2: Gutter, First-Flush & Clean Tank', [
        'تثبيت ميزاب مائل (3–5%) أسفل الشبك لتجميع القطيرات دون تسرب.',
        'تركيب مصفاة أوراق وحشرات قبل دخول الماء لخزان مغلق مظلم (يمنع الطحالب).',
        'للندى الإشعاعي: عزل السطح اللامع من الأسفل بـ 5 سم فوم/صوف صخري.',
      ], [
        'Hang sloped collection gutter (3–5%) neatly below bottom mesh edge.',
        'Screen leaves/insects ahead of covered opaque water tank.',
        'For radiative dew roofs, insulate underside ≥ 5 cm against heat.',
      ]),
      p('fg-3', 'المرحلة 3: النظافة الصحية وفحص جودة المياه', 'Phase 3: Dust Wash & Potability Check', [
        'تحويل أول 5 دقائق من المياه بعد العواصف الرملية خارج الخزان.',
        'فحص pH والميكروبات (معاملة UV أو فلتر سيراميك قبل الشرب البشري).',
        'مشدودية الشبك بانتظام لتفادي تمزق الرياح.',
      ], [
        'Divert dirty first-flush runoff after dust storms.',
        'Filter/UV-treat harvested water before direct human drinking.',
        'Retension mesh cables seasonally preventing storm flapping.',
      ]),
      p('fg-4', 'المرحلة 4: التوظيف الذكي بالري والتشجير', 'Phase 4: Targeted High-Value Irrigation', [
        'ربط الخزان بنظام ري فخاري (Ollas) أو تنقيط للشتلات الحديثة.',
        'تسجيل الحجم اليومي لتقدير المساحة النباتية الممكن دعمها.',
        'مشاركة الصيانة في القرى والمدارس الجافة لخفض تكلفة نقل الصهاريج.',
      ], [
        'Feed collected water into terracotta Ollas or young saplings.',
        'Log daily L/m² yield by month to size supported tree count.',
        'Cut costly trucked water deliveries in remote ridge communities.',
      ]),
    ],
    diagnostics: [
      d('تمزق أو ارتخاء الشبك وتجمع الماء خارج الميزاب', 'Torn sagging mesh missing gutter edge', 'رياح عاتية مع نقص كابلات الشد أو شبك غير مقاوم للأشعة UV.', 'High gusts with loose guy-wires or non-UV plastic.', 'استعمال شبك UV مزدوج مع تقوية كابلات الشد الجانبية وتعميق الميزاب.', 'Upgrade UV-rated mesh, tension guy-wires, and widen gutter lip.'),
      d('ماء ضبابي ذو طعم غبار أو نمو طحالب خضراء بالخزان', 'Dusty cloudy water or green algae in storage tank', 'خزان شفاف معرض للشمس أو غياب مصفاة الغسيل الأولي.', 'Transparent sunlit tank or missing first-flush diverter.', 'تغطية الخزان بلون أسود/داكن وإضافة مصفاة رمل/أوراق عند المدخل.', 'Swap to dark opaque tank and install first-flush screen.'),
      d('تدني المردود إلى قرب الصفر في موقع مرتفع', 'Near-zero harvest on an open hilltop', 'تركيب الشبك موازياً للرياح أو عدم توفر ضباب فعلي (> 85% RH).', 'Mesh aligned parallel to wind or dry air without fog events.', 'إعادة توجيه الواجهة 90° عمودياً على اتجاه الريح الرطبة.', 'Rotate collector frame 90° perpendicular to humid wind.'),
    ],
    economics: {
      cycleAr: 'إنتاج مجاني للماء العذب 10–15 سنة بدون كهرباء أو حفر آبار',
      cycleEn: '10–15 yr passive fresh water harvest with zero pumping power',
      mainCostDriverAr: 'تكلفة الأعمدة والشبك والخزان لمرة واحدة فقط',
      mainCostDriverEn: 'One-time masts, Raschel mesh, gutter, and storage tank',
      yieldTargetAr: '200 – 500 لتر/يوم من وحدة 40–50 م² في مناطق الضباب',
      yieldTargetEn: '200–500 L/day from a single 40–50 m² fog collector',
      marginTipAr: 'أرخص بكثير من نقل المياه بالصهاريج لإرواء غرس الأشجار في القمم الجافة.',
      marginTipEn: 'Crushes ongoing water-trucking costs for remote orchards/flocks.',
    },
    references: ['FogQuest & UNEP Fog/Dew Harvesting Technical Manuals', 'WMO Passive Atmospheric Water Guidelines'],
  },

  thermal_egg_incubator: {
    benchmarks: [
      b('ti-temp', 'استقرار حرارة الحضانة والفقس', 'Setter / Hatcher Thermal Stability', '37.7°م (أيام 1–18) ← 37.2°م (19–21)', '±0.8°م (موت الأجنة)', '°C', 'المبادل المائي الحراري يمنع تذبذب الحرارة عند انقطاع الكهرباء.', 'Water-jacket thermal mass stabilizes heat smoothly off-grid.'),
      b('ti-rh', 'الرطوبة وفقدان وزن البيضة', 'RH% & 18-Day Weight Loss', '52–55% ← 68–75% | فقد 11–13%', '< 9% أو > 15% فقد', '%', 'الوزن الرقمي للبيض أدق من مقياس الرطوبة وحده.', 'Weighing eggs day 0 vs 18 beats cheap hygrometers alone.'),
      b('ti-turn', 'التقليب والتهوية بدون كهرباء', 'Manual/Passive Turning & Venting', '3–5 مرات يومياً (أيام 1–18)', 'نسيان التقليب (التصاق الجنين)', 'مرات/يوم', 'رسم علامة X/O بقلم رصاص يضمن دقة التقليب اليدوي.', 'Pencil X/O marks guarantee exact 180°/90° turning each day.'),
    ],
    checklist: [
      p('ti-1', 'المرحلة 1: بناء الجسم المعزول والكتلة الحرارية', 'Phase 1: Insulated Box & Thermal Water Jacket', [
        'استعمال جسم معزول جيداً (فوم/صوف صخري ≥ 5 سم) بفتحات تهوية قابلة للضبط.',
        'تركيب خزان ماء دافئ/حجارة حرارية موصولة بمبادل شمسي أو شعلة بيوغاز هادئة.',
        'معايرة ميزان حرارة رقمي دقيق (0.1°م) في مستوى ارتفاع البيض تماماً.',
      ], [
        'Build well-insulated chamber (≥ 5 cm foam) with adjustable vents.',
        'Integrate solar/biogas water-jacket thermal buffer smoothing swings.',
        'Calibrate 0.1°C thermometer strictly at egg-center elevation.',
      ]),
      p('ti-2', 'المرحلة 2: اختبار التشغيل المسبق وفحص البيض', 'Phase 2: 24h Dry Run & Egg Prep', [
        'تشغيل الحاضنة فارغة 24 ساعة للتأكد من ثبات 37.5–37.8°م ليلاً ونهاراً.',
        'اختيار بيض نظيف غير مغسول عمره < 7 أيام وبدرجة حرارة الغرفة.',
        'كتابة X على وجه و O على الوجه الآخر لكل بيضة للتقليب الدقيق.',
      ], [
        'Dry-run chamber 24h proving 37.5–37.8°C night/day stability.',
        'Load clean unwashed fertile eggs < 7 days old, pre-warmed.',
        'Mark X/O in pencil on opposite sides for tracked hand-turning.',
      ]),
      p('ti-3', 'المرحلة 3: التقليب، الرطوبة والفحص الضوئي (يوم 7)', 'Phase 3: Turning, RH & Day-7 Candling', [
        'تقليب البيض 3–5 مرات يومياً بهدوء وإغلاق الباب سريعاً لحفظ الحرارة.',
        'تعبئة صواني الماء حسب مساحة السطح (المساحة تتحكم بالرطوبة وليس العمق!).',
        'الفحص الضوئي في اليوم 7–10 لعزل البيض الرائق غير المخصب.',
      ], [
        'Turn eggs gently 3–5×/day closing lid immediately.',
        'Control humidity by water pan surface area (not depth!).',
        'Candle at day 7–10 discarding clear infertile eggs.',
      ]),
      p('ti-4', 'المرحلة 4: الإغلاق النهائي (Lockdown) والفقس النظيف', 'Phase 4: Lockdown Days 19–21 & Sanitization', [
        'التوقف عن التقليب يوم 18 ورفع الرطوبة لـ 70% مع فتحات تهوية للأكسجين.',
        'منع فتح الباب خلال الفقس إلا بعد جفاف الكتاكيت.',
        'غسل وتطهير الصواني الداخلية وتعريضها للشمس بعد كل دورة.',
      ], [
        'Halt turning Day 18; raise RH to 70% keeping fresh air vents open.',
        'Avoid lifting lid repeatedly during pip/zip preventing shrink-wrap.',
        'Clean, disinfect, and sun-dry chamber thoroughly between hatches.',
      ]),
    ],
    diagnostics: [
      d('تأخر الفقس بعد اليوم 22 أو أجنة ميتة غير مكتملة', 'Late hatch past Day 22 or unabsorbed yolks', 'انخفاض متوسط الحرارة (< 37.0°م) خلال الليالي الباردة.', 'Average incubation temp ran cool (< 37.0°C) overnight.', 'تقوية العزل الحراري وزيادة الكتلة المائية الدافئة قبل الغروب.', 'Thicken insulation and charge thermal water buffer hotter at dusk.'),
      d('نقر مبكر وتشوه أرجل أو التصاق الكتكوت بالقشرة', 'Early day-19 hatch with splayed legs or stuck shells', 'حرارة مرتفعة (> 38.5°م) مع جفاف الرطوبة (< 45%).', 'Overheating (> 38.5°C) combined with dry chamber air.', 'إبعاد شعلة/سخان المبادل، زيادة مساحة سطح الماء، وتوسيع التهوية.', 'Back down heat input, widen water pan area, open vent slightly.'),
      d('عدم فقس بيض مكتمل النمو قبل الخروج مباشرة', 'Fully formed chicks dead-in-shell at hatching', 'اختناق نقص أكسجين (إغلاق كل الفتحات) أو غرق رطوبة مفرطة (> 82%).', 'CO₂ buildup from sealed vents or excess condensation drowning chick.', 'تأمين فتحات تهوية عليا وسفلى متوازنة وتصحيح الرطوبة لـ 68–72%.', 'Ensure upper+lower oxygen vents stay open; hold RH at 68–72%.'),
    ],
    economics: {
      cycleAr: '21 يوماً لدجاج البلدي (صفر اعتماد على شبكة الكهرباء)',
      cycleEn: '21-day cycle completely independent of grid power',
      mainCostDriverAr: 'بيض التفريخ المخصب فقط؛ خامات الصندوق متوفرة محلياً',
      mainCostDriverEn: 'Fertile eggs; insulated box/heater uses local materials',
      yieldTargetAr: 'فقس 75% – 85% للكتاكيت البلدية بتشغيل مستمر وقت انقطاع الكهرباء',
      yieldTargetEn: '75%–85% hatchability even in off-grid rural zones',
      marginTipAr: 'بيع الكتاكيت البلدية بعمر يوم يدر عائداً سريعاً يفوق بيع البيض العادي ×3.',
      marginTipEn: 'Selling day-old heritage chicks triples revenue per fertile egg.',
    },
    references: ['FAO Small-Scale Poultry Hatchery & Off-Grid Incubation Guide', 'Practical Action Thermal-Mass Incubator Manual'],
  },

  beekeeper_calendar: {
    benchmarks: [
      b('bc-insp', 'وتيرة فحص المنحل حسب الفصل', 'Seasonal Hive Inspection Cadence', '7–10 أيام (ربيع/تطريد) | 21 يوماً (شتاء)', 'فتح > 20 دقيقة بالبرد (< 14°م)', 'أيام', 'الفحص بالجو المشمس الهادئ (> 16°م) يحمي الحضنة المفتوحة.', 'Inspect only on calm sunny days > 16°C to protect open brood.'),
      b('bc-stores', 'الاحتياطي الشتوي الإلزامي للعسل', 'Minimum Winter Honey Stores', '12 – 18 كجم (3–5 إطارات ممتلئة)', '< 5 كجم (مجاعة شتوية)', 'كجم/خلية', 'توحيد الخلايا الضعيفة قبل الخريف أفضل من إدخالها الشتاء.', 'Unite weak colonies before autumn; weak hives starve easily.'),
      b('bc-var', 'توقيت فحص وعلاج الفاروا الموسمي', 'Seasonal Varroa Monitoring', 'بعد فرز العسل + قبل التشتية', 'تجاوز 3% بدون تدخل', '% غسيل', 'حماية نحل الشتاء الفسيولوجي تقرر قوة الانطلاقة الربيعية.', 'Healthy autumn winter-bees dictate spring colony explosion.'),
    ],
    checklist: [
      p('bc-1', 'الشتاء: الحماية، التشتية والهدوء التام', 'Winter: Insulation, Stores & Minimal Disturbance', [
        'تضييق مداخل الخلايا وحمايتها من الرياح والأمطار ورفعها عن الأرض.',
        'التحقق من وزن الخلية باليد من الخلف وتقديم الكاندي السكري إن خف وزنها.',
        'إتمام معالجة الأوكساليك الشتوية في غياب الحضنة (إن أمكن).',
      ], [
        'Reduce entrances, block wind/rain, keep stands elevated dry.',
        'Heft hives from rear; add sugar fondant if dangerously light.',
        'Apply winter oxalic treatment cleanly during broodless window.',
      ]),
      p('bc-2', 'الربيع: التحفيز، التوسيع ومنع التطريد', 'Spring: Build-Up, Swarm Prevention & Supers', [
        'فحص كل 7–10 أيام لمتابعة نشاط الملكة وإزالة البيوت الملكية عند الاكتظاظ.',
        'تبديل الإطارات السوداء بأساسات شمعية جديدة وإضافة العاسلة عند تغطية 80%.',
        'وقف كل تغذية سكرية قبل موسم الفيض والعاسلة بـ 21 يوماً.',
      ], [
        'Inspect every 7–10 days checking laying pattern and queen cells.',
        'Rotate dark brood frames out; add supers at 80% frame coverage.',
        'Stop sugar feeding 21 days prior to nectar flow supering.',
      ]),
      p('bc-3', 'الصيف: الفيض، التظليل والماء النظيف والفرز', 'Summer: Flow, Shading, Water & Harvest', [
        'تأمين مصدر ماء نظيف مظلل بقطع فلين/حصى لوقاية النحل من الغرق.',
        'فرز الإطارات المختومة ≥ 80% فقط (رطوبة < 18.2%) وحفظ العسل في الظل.',
        'الترحيل للمراعي الصيفية (كالزعتر/الأوكالبتوس/السدر) بمركبة مهوّاة ليلاً.',
      ], [
        'Provide clean shaded waterers with floats preventing drowning.',
        'Extract strictly ≥ 80% capped frames (< 18.2% moisture).',
        'Migrate hives at cool night hours to seasonal summer flows.',
      ]),
      p('bc-4', 'الخريف: علاج الفاروا، الدمج والتجهيز للشتاء', 'Autumn: Varroa Treatment, Uniting & Stores', [
        'قياس الفاروا مباشرة بعد الفرز والعلاج المعتمد قبل جيل نحل الشتاء.',
        'دمج الطوائف الضعيفة/اليتمية مع خلايا قوية وتضييق عش الحضنة.',
        'التغذية الخريفية المركزة (2 سكر : 1 ماء) لإكمال مخزون 15 كجم.',
      ], [
        'Measure and treat Varroa promptly post-harvest protecting winter bees.',
        'Unite weak/queenless colonies before cold sets in.',
        'Feed thick 2:1 syrup in cool autumn to lock 15 kg winter stores.',
      ]),
    ],
    diagnostics: [
      d('تطريد مفاجئ وخسارة نصف قوة الخلية بالربيع', 'Sudden spring swarming losing half the workforce', 'التأخر في تركيب العاسلة وتجاوز 10 أيام بين الفحوصات.', 'Delayed supering and > 10-day inspection gap.', 'إجراء تقسيم وقائي للخلايا القوية وتركيب عاسلات مبكراً.', 'Split congested strong hives proactively and super earlier.'),
      d('انهيار وموت خلايا رغم وجود عسل وفير شتاءً', 'Dead colonies left behind full honey frames', 'ارتفاع الفاروا بالخريف أو رطوبة وتكثف برد داخل سقف الخلية.', 'Untreated autumn Varroa or icy ceiling condensation dripping.', 'معالجة الفاروا في أواخر الصيف مع فتحة تهوية عليا لطرد الرطوبة.', 'Treat Varroa late summer and vent upper moisture cleanly.'),
      d('شجار وهجوم سرقة شرس أمام أبواب الخلايا الصيفية', 'Fierce robbing frenzy at hive entrances in dearth', 'سكب شراب سكري أو فتح الخلايا طويلاً في فترة شح المرعى.', 'Spilled syrup or long open inspections during nectar dearth.', 'تضييق المداخل لإصبع واحد، العمل صباحاً/غسقاً، ووقف التغذية المكشوفة.', 'Narrow entrances to 1–2 cm; never expose open syrup during dearth.'),
    ],
    economics: {
      cycleAr: 'دورة إدارية سنوية عبر 4 فصول متكاملة',
      cycleEn: 'Year-round 4-season beekeeping calendar',
      mainCostDriverAr: 'قرارات التوقيت الخاطئة (تطريد/فاروا/مجاعة) تسبب 70% من الخسائر',
      mainCostDriverEn: 'Mistimed swarm/Varroa/store actions drive 70% of apiary loss',
      yieldTargetAr: 'رفع إنتاج العسل +35% وخفض نفوق الشتاء تحت 8%',
      yieldTargetEn: '+35% honey output and < 8% winter colony loss',
      marginTipAr: 'جدولة الترحيل نحو 2–3 مواسم فيض بالسنة تضاعف إنتاج الخلية.',
      marginTipEn: 'Scheduling 2–3 regional blooms yearly doubles per-hive yield.',
    },
    references: ['ITELV — الرزنامة الوطنية لمربي النحل في الجزائر', 'FAO Beekeeping Calendar for Mediterranean & Semi-Arid Zones'],
  },

  planting_calendar: {
    benchmarks: [
      b('pc-soil', 'حرارة التربة الصغرى للإنبات الآمن', 'Min Soil Temp for Safe Seeding', 'قمح/فول 8–12°م | طماطم 16°م | ذرة/بطيخ 20°م', 'البذر بأرض أبرد من الحد الأدنى', '°C (عمق 10 سم)', 'حرارة التربة أهم من اسم الشهر لضمان إنبات متجانس وتفادي التعفن.', 'Soil temperature at 10 cm governs germination far better than dates.'),
      b('pc-gdd', 'إزاحة التقويم حسب الإقليم المناخي', 'Climate Zone Date Offset', '±25 إلى ±45 يوماً (ساحل vs صحراء vs هضاب)', 'تطبيق جدول الساحل على الهضاب العليا', 'أيام', 'الصحراء المبكرة (بسكرة/وادي سوف) تسبق الشمال بـ 4–6 أسابيع.', 'Arid Saharan oasis windows lead northern highlands by 4–6 weeks.'),
      b('pc-rot', 'الدورة الزراعية لمنع إجهاد التربة', 'Crop Rotation Cycle', 'تدوير 3–4 سنوات (بقوليات/حبوب/جذريات)', 'زراعة نفس العائلة سنتين متتاليتين', 'سنوات', 'يكسر دورة النيماتودا، الأعفان، وتآكل العناصر الدقيقة.', 'Breaks soil-borne pathogen cycles and fixes natural nitrogen.'),
    ],
    checklist: [
      p('pc-1', 'المرحلة 1: تحديد منطقتك المناخية بدقة', 'Phase 1: Lock Exact Agro-Climate Zone', [
        'اختيار الإقليم (ساحلي، سهوب/هضاب، صحراوي، جبلي، مداري) في حاسبة المواعيد.',
        'مراجعة متوسط آخر صقيع ربيعي وأول صقيع خريفي بمنطقتك.',
        'مطابقة أصناف البذور مع عدد أيام النضج (Short vs Long Season).',
      ], [
        'Select your true local climate belt (coastal, steppe, arid, highland).',
        'Mark last spring frost and peak summer heat windows.',
        'Match cultivar days-to-maturity cleanly inside safe season.',
      ]),
      p('pc-2', 'المرحلة 2: اختبار حرارة التربة وتحضير مهد البذور', 'Phase 2: Soil Temp & Seedbed Check', [
        'قياس حرارة التربة بعمق 10 سم الساعة 8 صباحاً لـ 3 أيام متتالية.',
        'تطبيق الرطوبة المسبقة ومكافحة الأعشاب قبل البذر.',
        'اختيار عمق الغرس (عادة 2–3× قطر البذرة).',
      ], [
        'Check 10 cm soil temp at 8am for 3 consecutive mornings.',
        'Pre-irrigate stale seedbed flushing early weeds before planting.',
        'Sow at proper depth (~2–3× seed diameter).',
      ]),
      p('pc-3', 'المرحلة 3: التخطيط المتدرج للحصاد (Succession)', 'Phase 3: Succession Sowing & Frost Alerts', [
        'زراعة الورقيات والخضر على دفعات كل 14–21 يوماً لتجنب فائض السوق.',
        'متابعة النشرة الجوية الأسبوعية لحماية الشتلات الحديثة من الصقيع أو الرياح.',
        'تخطيط الدورة الزراعية القادمة بإدخال محصول بقولي (فول/حمص/برسيم).',
      ], [
        'Stagger fast-growing crops every 14–21 days avoiding market gluts.',
        'Watch 7-day weather alerts for late frosts or hot desert winds.',
        'Rotate nitrogen-fixing legumes immediately after heavy feeders.',
      ]),
      p('pc-4', 'المرحلة 4: سجل المواسم ومقارنة الإنتاجية', 'Phase 4: Multi-Season Logbook', [
        'تسجيل تاريخ الزراعة الفعلي، تاريخ الإزهار، وأول حصاد لكل صنف.',
        'مقارنة مردود الموسم بالمعيار الإقليمي لتطوير جدول العام المقبل.',
        'حفظ البذور البلدية السليمة في عبوات محكمة باردة مظلمة.',
      ], [
        'Record actual sow, bloom, and harvest dates per cultivar.',
        'Compare yield vs regional benchmark refining next year plan.',
        'Save healthy open-pollinated seed dry, cool, and dark.',
      ]),
    ],
    diagnostics: [
      d('تعفن البذور تحت التربة وعدم الإنبات', 'Rotting seeds failing to emerge', 'الزراعة المبكرة في تربة باردة مبللة أقل من حرارة الإنبات الدنيا.', 'Sowing warm crops into cold waterlogged soil.', 'انتظار ارتفاع حرارة التربة للحد المطلوب وتقليل عمق الغرس.', 'Wait for target soil temp and avoid over-watering cold beds.'),
      d('إزهار مبكر (Bolting) في الخس والسبانخ دون نمو رأسي', 'Premature bolting/flowering in lettuce or spinach', 'زراعة المحاصيل الباردة متأخراً في موجات حر وطول نهار صيفي.', 'Planting cool-season greens too late into rising heat/long days.', 'تعديل الجدول للزراعة الخريفية/الشتوية أو إضافة تظليل 40%.', 'Shift sowing earlier/cooler or deploy 40% shade cloth.'),
      d('تساقط الأزهار وفشل العقد في الطماطم والفلفل صيفاً', 'Flower blast and failed fruit set in summer heat', 'ارتفاع حرارة النهار > 34°م أو الليل > 22°م في مناطق السهوب/الصحراء.', 'Peak desert thermal stress sterilizing pollen.', 'التبكير بموعد الشتل 3–4 أسابيع أو الزراعة الخريفية المحمية.', 'Advance transplant date 3–4 weeks or shift to protected fall cycle.'),
    ],
    economics: {
      cycleAr: 'رزنامة سنوية 12 شهراً تتكيف مع كل بلد ومنطقة مناخية',
      cycleEn: '12-month adaptive calendar matched to every climate zone',
      mainCostDriverAr: 'البذر في الوقت الخطأ يُهدر البذور والمياه وكامل الموسم',
      mainCostDriverEn: 'Mistimed planting wastes seed, water, and the entire season',
      yieldTargetAr: 'زيادة الإنتاجية 25%–40% والبيع خارج موسم الذروة بضعف السعر',
      yieldTargetEn: '+25%–40% yield boost plus early-market price advantage',
      marginTipAr: 'استباق السوق بـ 3 أسابيع في الزراعات المبكرة يضاعف صافي ربح الهكتار.',
      marginTipEn: 'Hitting market 3 weeks early multiplies per-hectare profit.',
    },
    references: ['FAO Agro-Ecological Zoning (GAEZ) & CropWat', 'ITCMI / ITGC / ITDAS Regional Cropping Calendars'],
  },

  modern_irrigation: {
    benchmarks: [
      b('mi-eff', 'كفاءة توصيل المياه حسب نظام الري', 'Water Application Efficiency', 'تنقيط 90–95% | رش محوري 80% | غمر 45–55%', 'تفاوت > 15% بين أول الخط وآخره', '%', 'انتظام التوزيع (EU > 90%) يحمي المحصول من العطش والإغراق.', 'Target Emission Uniformity > 90% with PC drip emitters.'),
      b('mi-bar', 'ضغط التشغيل لنقاطات التنقيط', 'Nominal Drip Lateral Pressure', '1.0 – 1.5 بار (10–15 م ماء)', '< 0.6 أو > 2.5 بار', 'bar', 'الضغط الزائد يمزق خراطيم الـ PE ويدمر انتظام توزيع السماد.', 'Over-pressure splits thin tape; under-pressure starves tail ends.'),
      b('mi-ph', 'ملوحة وحموضة مياه التسميد (Fertigation)', 'Irrigation Water EC / pH', 'EC < 1.5–2.5 | pH 5.8–6.8', 'ترسب كلس > 250 ppm بيكربونات', 'mS/cm & pH', 'الفلترة القرصية/الرملية 120 ميش شرط أساسي قبل الحقن.', '120-mesh filtration is mandatory ahead of drip emitters.'),
    ],
    checklist: [
      p('mi-1', 'المرحلة 1: حساب الاحتياج المائي ET₀ ومحطة الفلترة', 'Phase 1: Crop ETc Sizing & Filtration', [
        'حساب الاحتياج المائي اليومي (ETc = ET₀ × Kc) حسب المحصول والفصل.',
        'تركيب فلتر رملي لمياه الأحواض + فلتر قرصي/شبكي 120 ميش + عداد ماء.',
        'إضافة منظم ضغط 1.2–1.5 بار ومقاييس ضغط قبل الفلتر وبعده.',
      ], [
        'Compute daily crop demand (ETc = ET₀ × Kc) per stage.',
        'Install sand filter (ponds) + 120-mesh disc filter + flow meter.',
        'Fit pressure regulator (1.2–1.5 bar) and dual pre/post gauges.',
      ]),
      p('mi-2', 'المرحلة 2: تصميم الشبكة وتوزيع النقاطات', 'Phase 2: Lateral Layout & PC Emitters', [
        'اختيار نقاطات تعويض ذاتي للضغط (PC) في الأراضي المائلة أو الخطوط الطويلة.',
        'حساب قطر الخط الرئيسي لبقاء سرعة الماء < 1.8 م/ث ومنع الهبوط.',
        'تركيب حاقن فنتوري (Venturi) أو مضخة حقن لربط الري بالتسميد.',
      ], [
        'Pick pressure-compensating (PC) emitters for sloped or long runs.',
        'Size mainline keeping velocity < 1.8 m/s minimizing head drop.',
        'Add venturi or dosing pump for precision soluble fertigation.',
      ]),
      p('mi-3', 'المرحلة 3: جدولة النبضات وفحص التوزيع (EU)', 'Phase 3: Pulse Scheduling & EU Test', [
        'تشغيل ري صباحي متكرر بنبضات قصيرة لمنع الغسل العميق للسماد.',
        'اختبار تصريف 16 نقطة موزعة بأكواب قياس للتأكد أن EU ≥ 90%.',
        'غسل الخطوط الفرعية بفتح نهاياتها كل أسبوعين لطرد الرواسب الدقيقة.',
      ], [
        'Run short morning irrigation pulses avoiding deep leaching.',
        'Catch-cup test 16 random emitters confirming ≥ 90% uniformity.',
        'Flush lateral end-caps every 2 weeks clearing trapped silt.',
      ]),
      p('mi-4', 'المرحلة 4: الوقاية من الكلس وتوثيق وفر المياه', 'Phase 4: Acid Flushing & Water Productivity', [
        'غسل دوري بتركيز خفيف من حمض الفوسفوريك/الستريك إذا كان الماء عسراً.',
        'الجمع بين التنقيط والملش البلاستيكي/العضوي لخفض البخر 40% إضافية.',
        'حساب إنتاجية المتر المكعب ماء (كجم محصول/م³).',
      ], [
        'Pulse mild citric/phosphoric acid flush if water is high-lime.',
        'Pair drip with mulch cutting soil evaporation another 40%.',
        'Track crop water productivity (kg harvested per m³ pumped).',
      ]),
    ],
    diagnostics: [
      d('انسداد النقاطات وضعف نمو النباتات في نهاية الخطوط', 'Clogged emitters and stunted tail-end plants', 'إهمال غسل الفلتر أو حقن سماد حيوي غير مصفى أو ترسب كلس.', 'Skipped backwash, unfiltered liquid feed, or calcium scale.', 'غسل الفلتر، التصفية عبر 120 ميش، وغسل الشبكة بحمض خفيف وفتح النهايات.', 'Backwash filters, sieve inputs 120-mesh, acid-flush, open end-caps.'),
      d('ارتفاع فرق الضغط بين قبل الفلتر وبعده (> 0.5 بار)', 'Gauge differential > 0.5 bar across filter', 'امتلاء الفلتر الشبكي/الرملي بالطحالب أو الرمل الناعم.', 'Filter choked with silt or green pond algae.', 'تنظيف عكسي (Backwash) فوري للفلتر الرملي وغسل الأقراص جيداً.', 'Run backwash immediately and hand-rinse disc cartridge.'),
      d('انفجار خراطيم التنقيط أو ترشح نافورات من الوصلات', 'Split drip tape or blowing riser fittings', 'ارتفاع الضغط فوق 2.2 بار أو غياب منظم الضغط وصمام تفريغ الهواء.', 'Over-pressure > 2.2 bar or missing air-relief/regulator.', 'ضبط منظم الضغط عند 1.2–1.5 بار وتركيب صمام هواء ببداية الخط.', 'Set regulator to 1.2–1.5 bar and fit air-release valve at manifold.'),
    ],
    economics: {
      cycleAr: 'استرداد كلفة الشبكة خلال 1 – 2 موسم فقط',
      cycleEn: 'System CAPEX recovered inside 1–2 growing seasons',
      mainCostDriverAr: 'الأنابيب الرئيسية، الفلترة، وخراطيم التنقيط (عمر 3–7 سنوات)',
      mainCostDriverEn: 'Mainlines, filter head, and lateral drip lines (3–7 yr life)',
      yieldTargetAr: 'توفير 40%–60% من الماء ورفع الإنتاجية 25%–50%',
      yieldTargetEn: '40%–60% water savings with +25%–50% yield uplift',
      marginTipAr: 'دمج الري بالتنقيط مع التسميد الذواب (Fertigation) يخفض فاتورة السماد 30%.',
      marginTipEn: 'Precision fertigation trims annual fertilizer bills by ~30%.',
    },
    references: ['FAO Irrigation & Drainage Paper 56 (Penman-Monteith)', 'ASABE Precision Drip Design Standards'],
  },

  natural_fertilizers: {
    benchmarks: [
      b('nf-jms', 'نشاط محلول الكائنات الدقيقة (JMS)', 'JADAM JMS Microbial Bloom', 'رغوة كثيفة 24–48 ساعة (22–30°م)', 'رائحة تعفن حادة بعد 72 ساعة', 'ساعة / °C', 'بطاطس مسلوقة + ملح بحري 0.1% + تربة غابات/أوراق متحللة.', 'Boiled potato + 0.1% sea salt + leaf mold sparks rapid bloom.'),
      b('nf-cn', 'نسبة C:N وحرارة الكمبوست المثلى', 'Compost C:N & Core Temp', 'C:N 25–30:1 | 55–65°م', '< 45°م أو > 70°م', 'C:N & °C', 'الحفاظ على 55–65°م لمدة 3–5 أيام يقضي على بذور الأعشاب.', 'Holding 55–65°C for 3–5 days sanitizes weed seeds & pathogens.'),
      b('nf-js', 'تركيز كبريت JADAM السائل (JS)', 'JADAM Sulfur (JS) Dilution', '1.5 – 2.5 مل/لتر ماء ناعم', '> 5 مل/لتر (حرق أوراق)', 'mL/L', 'يُخفف في ماء عذب (EC < 0.5) مع صابون JWA الطبيعي المبلل.', 'Dilute only in soft water paired with JWA natural surfactant.'),
    ],
    checklist: [
      p('nf-1', 'المرحلة 1: تجهيز براميل التخمر والماء غير المكلور', 'Phase 1: Non-Chlorinated Water & Raw Inputs', [
        'جمع تربة غابات نشطة (Leaf Mold)، بقايا محاصيل، وبطاطس/دبس/ملح بحري خشن.',
        'استخدام ماء مطر أو ماء صنبور متروك 24 ساعة لإزالة الكلور.',
        'تخصيص براميل نظيفة لكل مستحضر مع لصق تاريخ الإعداد والتخفيف الآمن.',
      ], [
        'Gather forest leaf mold, crop greens, potato, molasses, sea salt.',
        'Use rainwater or dechlorinated water (stood 24h open).',
        'Label dedicated drums clearly with batch date and dilution ratio.',
      ]),
      p('nf-2', 'المرحلة 2: تصنيع المستخلصات (JLF / JMS / JWA)', 'Phase 2: Brewing JLF, JMS & Natural Surfactant', [
        'سماد النبات المخمر (JLF): ملء البرميل بقايا المحصول نفسه + ماء + تربة غابات 3–6 أشهر.',
        'محلول JMS: يوضع للتهوية/الدفء ويُستعمل فور ذروة الرغوة (24–48 ساعة).',
        'المبلل الطبيعي (JWA): تصبن زيت نباتي مع هيدروكسيد بوتاسيوم KOH وماء ناعم.',
      ], [
        'JLF: soak crop-matched weeds/residues + water + leaf mold 3–6 mo.',
        'JMS: brew warm 24–48h and apply straight at peak foam bloom.',
        'JWA wetting agent: saponify plant oil + KOH cleanly in soft water.',
      ]),
      p('nf-3', 'المرحلة 3: اختبار التركيز قبل الرش العام', 'Phase 3: Test-Patch & Soft-Water Mixing', [
        'اختبار أي رش ورقي جديد (JS / JWA) على 3 نباتات قبل رش كامل الحقل.',
        'تصفية المستخلصات السائلة عبر مصفاة 120 ميش لحماية فوهات الرش والتنقيط.',
        'تجنب الرش في شمس الظهيرة أو على أوراق عطشى.',
      ], [
        'Spot-test new foliar JS/JWA dilutions on 3 plants 48h prior.',
        'Sieve liquids through 120-mesh preventing nozzle/emitter clogs.',
        'Spray strictly early morning/twilight on turgid unstressed crops.',
      ]),
      p('nf-4', 'المرحلة 4: التكامل مع التربة وخفض كلفة المدخلات', 'Phase 4: Soil Life Integration & Savings', [
        'الجمع بين الكمبوست الصلب، الفيرمي، وJMS/JLF لإعادة بناء المادة العضوية.',
        'قياس تحسن لون الأوراق وقوة الجذور ومقارنة التوفير بالمبيدات والكيماويات.',
        'الاحتفاظ بالمستخلصات اللاهوائية مغلقة في الظل لسنوات.',
      ], [
        'Pair solid compost + castings with monthly JMS/JLF drenches.',
        'Track root vigor and organic NPK cost savings per hectare.',
        'Keep mature sealed JLF drums shaded for multi-year stability.',
      ]),
    ],
    diagnostics: [
      d('احتراق أوراق النبات بعد رش كبريت JS أو صابون JWA', 'Leaf scorch burn after JS or JWA foliar spray', 'جرعة مركزة أو استخدام ماء مالح/عسر أو رش تحت شمس قوية.', 'Over-concentrated dose, hard water, or midday sun.', 'إعادة الحساب (1.5 مل JS/لتر ماء ناعم)، الرش غسقاً، والاختبار على 3 أوراق.', 'Recheck dilution (1.5 mL/L soft water), spray cool dusk only.'),
      d('عدم تكون رغوة بـ JMS بعد 48 ساعة من التحضير', 'No active foam bloom on JMS after 48h', 'ماء مكلور أو حرارة باردة (< 16°م) أو تربة قديمة جافة خالية من الميكروبات.', 'Chlorinated water, cold weather (< 16°C), or dead dry soil.', 'استعمال ماء مطر، وضع البرميل بمكان دافئ (25°م)، وجلب تربة غابات رطبة.', 'Dechlorinate, warm toward 25°C, use fresh forest leaf-mold.'),
      d('تكتل وترسب صابون في خزان المرش عند الخلط', 'White curdled soapy clumps choking sprayer tank', 'خلط صابون JWA مع مياه آبار عسرة غنية بالكالسيوم والمغنيسيوم.', 'Hard well water reacts with JWA forming insoluble soap scum.', 'استخدام ماء مطر/تناضح عكسي أو تليين الماء أولاً قبل إضافة JWA.', 'Always use soft rain/RO water for JWA natural sprays.'),
    ],
    economics: {
      cycleAr: '24–48 ساعة (JMS) | 2–6 أشهر (JLF عالي النضج لسنوات)',
      cycleEn: '24–48h (JMS) | 2–6 mo (stable multi-year JLF)',
      mainCostDriverAr: 'تكلفة زهيدة جداً (مواد محلية + براميل تعمر لسنوات)',
      mainCostDriverEn: 'Ultra-low local inputs inside reusable plastic drums',
      yieldTargetAr: 'خفض مصروفات الأسمدة والمبيدات الكيميائية بنسبة 60%–85%',
      yieldTargetEn: '60%–85% savings on bought chemical fertilizers & sprays',
      marginTipAr: 'أقوى خطة لتحويل المزرعة تدريجياً إلى الإنتاج العضوي الأعلى سعراً.',
      marginTipEn: 'Fastest low-cost bridge to premium organic market pricing.',
    },
    references: ['Youngsang Cho — JADAM Organic Farming', 'FAO On-Farm Natural Fertilizer & Composting Manuals'],
  },

  livestock_beekeeping_hub: {
    benchmarks: [
      b('lb-bio', 'فترة الراحة والتطهير (All-In / All-Out)', 'Downtime & Sanitization Protocol', '10–14 يوماً جفاف + تطهير مزدوج', 'خلط أعمار متباينة بالحظيرة', 'أيام', 'الدفعة الواحدة تقطع دورة الأمراض التنفسية والمعوية المزمنة 80%.', 'Single-age All-In/All-Out cuts chronic disease outbreaks 80%.'),
      b('lb-nutr', 'تدرج الانتقال الغذائي للمجترات', 'Ruminant Ration Transition', '7 – 14 يوماً تدرجاً', 'تغيير العلف في يوم واحد', 'أيام', 'ميكروبات الكرش تحتاج أسبوعين للتأقلم مع أي مكون جديد.', 'Rumen microbes need 10–14 days to adapt safely to grain/silage.'),
      b('lb-water', 'جودة ونظافة مياه الشرب', 'Clean Livestock Water Limit', 'pH 6.5–7.5 | TDS < 1500 ppm', 'TDS > 3000 أو تلوث بكتيري', 'ppm', 'هبوط استهلاك الماء يسبق هبوط العلف بـ 24 ساعة دائماً.', 'Water intake drop always precedes feed refusal by ~24h.'),
    ],
    checklist: [
      p('lb-1', 'المرحلة 1: خطة الأمن الحيوي والحجر الصحي', 'Phase 1: Biosecurity & 21-Day Quarantine', [
        'تخصيص حوض تطهير أحذية وعجلات عند المدخل وسجل دخول الزوار.',
        'حجر أي حيوان أو خلية جديدة 21 يوماً بعيداً عن القطيع الأساسي.',
        'إحكام الحظائر والمناحل ضد القوارض والطيور البرية والحيوانات المفترسة.',
      ], [
        'Maintain entry footbaths, wheel dips, and visitor logs.',
        'Quarantine every incoming animal 21 days away from main herd.',
        'Screen barns against rodents, wild birds, and predators.',
      ]),
      p('lb-2', 'المرحلة 2: إدارة التغذية، التخزين والماء', 'Phase 2: Ration Math & Dry Feed Storage', [
        'تخزين الأعلاف والحبوب فوق منصات خشبية برطوبة < 12% منعاً للأفلاتوكسين.',
        'ضبط نسب البروتين والطاقة والألياف والمعادن حسب النوع وطور الإنتاج.',
        'غسل المعالف والمشارب يومياً لتفادي الطحالب والأعفان.',
      ], [
        'Store grains on pallets < 12% moisture preventing mycotoxins.',
        'Match CP, ME, fiber, and minerals to exact species and stage.',
        'Scrub troughs and waterers daily preventing algae/mold biofilm.',
      ]),
      p('lb-3', 'المرحلة 3: التلقيح الوقائي ومكافحة الطفيليات', 'Phase 3: Preventive Health Calendar', [
        'تطبيق جدول التحصينات الرسمي (تسمم معوي، نيوكاسل، حمى قلاعية...) قبل المواسم.',
        'فحص دوري للطفيليات الداخلية (الروث) والخارجية (القراد/الفاروا).',
        'تدوين كل جرعة دوائية وتاريخ انتهاء فترة السحب قبل الذبح أو الحلب.',
      ], [
        'Follow national vaccination calendar ahead of stress seasons.',
        'Screen endoparasites (FEC) and ectoparasites (ticks/Varroa).',
        'Log every drug dose and enforce withdrawal times strictly.',
      ]),
      p('lb-4', 'المرحلة 4: السجل الاقتصادي وتثمين المخلفات', 'Phase 4: Herd KPIs & Byproduct Loop', [
        'تتبع تكلفة العلف (65–75% من الكلفة)، النفوق، ومعامل التحويل أسبوعياً.',
        'تدوير الروث والزرق إلى كمبوست حراري أو بيوغاز بدلاً من التراكم.',
        'إشراك المنحل بجانب الحظائر والمحاصيل لتكامل التلقيح والدخل.',
      ], [
        'Track feed share (65–75% OPEX), mortality, and FCR weekly.',
        'Route manure straight to thermophilic compost or biogas.',
        'Co-locate hives beside orchards/forage boosting pollination + honey.',
      ]),
    ],
    diagnostics: [
      d('تراجع جماعي للشهية وهبوط الإنتاج بالحظيرة', 'Herd-wide appetite drop and falling output', 'تسمم فطري بالعلف، انقطاع/تلوث ماء الشرب، أو إجهاد حراري.', 'Mycotoxicosis, bad water supply, or ambient heat stress.', 'فحص الماء فوراً، سحب العلف المشكوك فيه، تبريد المكان، واستدعاء البيطري.', 'Check water first, pull suspect feed, cool barn, alert vet.'),
      d('ارتفاع متواصل للنفوق عند إدخال حيوانات مشتراة حديثاً', 'Mortality spike shortly after adding bought stock', 'تخطي فترة الحجر الصحي 21 يوماً وخلط قطعان مختلفة المناعة.', 'Skipped 21-day quarantine mixing naive and carrier animals.', 'عزل المصابين، تطهير الحظيرة، والالتزام بالحجر والتحصين المسبق.', 'Isolate immediately, sanitize pens, enforce quarantine protocol.'),
      d('تفاوت أحجام وتدني كفاءة التحويل رغم توفر العلف', 'Wide weight scatter and worsening FCR', 'طفيليات داخلية مزمنة أو نقص طول المعالف والمشارب.', 'Subclinical worms or crowded feeder/drinker access.', 'إجراء تحليل روث، فرز المجموعات حسب الوزن، وتوسيع نقاط التغذية 25%.', 'Run fecal check, grade pens by weight, add 25% feeder frontage.'),
    ],
    economics: {
      cycleAr: 'برنامج إداري وقائي متواصل على مدار السنة',
      cycleEn: 'Year-round preventive livestock & apiary program',
      mainCostDriverAr: 'العلف يمثل 65%–75% من الكلفة؛ الوقاية أوفر 6× من العلاج',
      mainCostDriverEn: 'Feed is 65–75% of OPEX; prevention costs 6× less than outbreaks',
      yieldTargetAr: 'خفض النفوق تحت 3% ورفع الكفاءة الإنتاجية 15%–25%',
      yieldTargetEn: '< 3% mortality target and +15%–25% flock/herd efficiency',
      marginTipAr: 'الأمن الحيوي والماء النظيف هما أسرع استثمار لرفع أرباح أي مزرعة حيوانية.',
      marginTipEn: 'Biosecurity + clean water deliver the fastest ROI in livestock.',
    },
    references: ['ITELV & FAO Good Animal Husbandry Practices', 'WOAH Terrestrial Animal Health Code'],
  },

  farm_equipment: {
    benchmarks: [
      b('fe-oil', 'صيانة الجرار وتبديل الزيت والفلاتر', 'Tractor Oil & Air-Filter Cycle', 'زيت 200–250 س | فلتر هواء 100 س', '> 400 ساعة دون تغيير زيت', 'ساعة عمل', 'إهمال فلتر الهواء بالأجواء الترابية يتلف أسطوانات المحرك بموسم واحد.', 'Clogged air filters in dust ruin diesel cylinders rapidly.'),
      b('fe-cal', 'دقة معايرة فوهات المرش (Boom Sprayer)', 'Nozzle Flow Tolerance', '±5% بين جميع الفوهات', 'تفاوت > 10% (استبدال فوري)', '% تدفق', 'فحص كل فوهة بدلو لمدة 60 ثانية يوفر 20–30% من المبيدات.', '60-second bucket check saves 20–30% wasted agrochemicals.'),
      b('fe-tire', 'ضغط إطارات الجرار للجر والتوفير', 'Tractor Tire Pressure Check', 'مطابقة كتالوج الحمولة (1.0–1.6 بار)', 'انفخ زائد/ناقص (انزلاق وانضغاط تربة)', 'bar', 'الضبط الصحيح يوفر 8–12% وقود ويحمي التربة من التصلب.', 'Proper ballast/pressure cuts diesel burn 8–12% and compaction.'),
    ],
    checklist: [
      p('fe-1', 'المرحلة 1: الفحص الصباحي قبل التشغيل (Walk-Around)', 'Phase 1: Daily Pre-Start Walk-Around', [
        'فحص مستوى زيت المحرك، سائل التبريد، الوقود، وخلو الأسلاك من القوارض.',
        'التأكد من وجود غطاء حماية عمود الإدارة PTO (سبب أول للحوادث!).',
        'تفقد الإطارات، تسريب الهيدروليك، والفرامل قبل الخروج للحقل.',
      ], [
        'Check engine oil, coolant, fuel water-trap, and wiring daily.',
        'Verify intact PTO shaft shield guard (critical life safety!).',
        'Inspect tire pressure, hydraulic leaks, and brakes before rolling.',
      ]),
      p('fe-2', 'المرحلة 2: معايرة المرش والبذارة قبل الموسم', 'Phase 2: Sprayer & Planter Calibration', [
        'غسل خزان المرش بماء نظيف وفحص تصريف كل فوهة بدلو 60 ثانية.',
        'استبدال الفوهات البالية (> ±10%) وتثبيت فوهات مضادة للتطاير بالرياح.',
        'معايرة معدل البذر وتساوي عمق البذارة قبل دخول كامل الحقل.',
      ], [
        'Flush tank and bucket-test every spray nozzle for 60 seconds.',
        'Replace worn tips (> ±10% drift) with low-drift nozzles.',
        'Calibrate planter seed-drop rate and uniform furrow depth.',
      ]),
      p('fe-3', 'المرحلة 3: التشحيم، تنظيف الرادياتير والصيانة الدورية', 'Phase 3: Greasing, Radiators & Filters', [
        'تشحيم المفاصل، محاور الدوران، ورومان البلي أسبوعياً حسب ساعات العمل.',
        'نفخ غبار القش والتراب من شبكة الرادياتير وفلتر الهواء الجاف بلطف.',
        'تسجيل كل ساعة تشغيل وتغيير زيوت وفلاتر الديزل بالدفتر الخاص.',
      ], [
        'Grease zerks, pivots, and bearings per operator hour log.',
        'Blow chaff/dust out of radiator fins and dry air filter gently.',
        'Log exact hours for 200h oil, hydraulic, and fuel filter changes.',
      ]),
      p('fe-4', 'المرحلة 4: التخزين الشتوي وتصريف المياه', 'Phase 4: Off-Season Storage & Asset Life', [
        'غسل المعدات من بقايا الأسمدة والأملاح المسببة للصدأ وطلاء الخدوش.',
        'إضافة مانع تجمد لنظام التبريد أو تفريغ مضخات الرش قبل الصقيع.',
        'ركن الآلات تحت مظلة جافة لحفظ الإطارات والخراطيم من الشمس.',
      ], [
        'Wash off corrosive fertilizer salts and touch up bare steel.',
        'Add antifreeze or drain sprayer pumps/booms ahead of frost.',
        'Store under dry shade preserving rubber tires and hoses.',
      ]),
    ],
    diagnostics: [
      d('ارتفاع حرارة محرك الجرار وتراجع عزم السحب', 'Engine overheating and power loss under tillage', 'انسداد الرادياتير بالتبن/الغبار أو تلف فلتر الديزل أو تآكل السير.', 'Choked radiator core, clogged fuel filter, or slipping fan belt.', 'تنظيف الرادياتير بضغط هواء لطيف، شد السير، وتغيير فلاتر الوقود والهواء.', 'Blow radiator clean, check belt tension, swap fuel/air filters.'),
      d('بقع حرق أو ضعف مكافحة بخطوط متكررة في الحقل', 'Striped burn or missed pest bands across field', 'فوهات مرش متآكلة أو مسدودة أو عدم استقرار ضغط المضخة.', 'Worn/clogged boom nozzles or erratic pump pressure.', 'معايرة الفوهات بالدلو، تنظيف فلاتر الخط، وتغيير الفوهات المهترئة.', 'Bucket-calibrate nozzles, clear line strainers, swap worn tips.'),
      d('اهتزاز عنيف أو تسرب زيت في ذراع الهيدروليك أو PTO', 'Shuddering hydraulics or leaking PTO seals', 'نقص زيت الهيدروليك، هواء في الدائرة، أو تلف جوانات الضغط.', 'Low oil, trapped air, or worn hydraulic O-rings/seals.', 'إيقاف الآلة، فحص منسوب الزيت وتفريغ الضغط قبل تبديل الجوان.', 'Shut off engine, release pressure safely, inspect oil & seals.'),
    ],
    economics: {
      cycleAr: 'صيانة وقائية ترفع عمر الجرار والمعدات من 7 إلى 20+ سنة',
      cycleEn: 'Preventive care extends asset life from 7 to 20+ years',
      mainCostDriverAr: 'الوقود، الإطارات، وقطع الغيار الوقائية (أوفر 5× من الأعطال)',
      mainCostDriverEn: 'Fuel, tires, and timely filters (5× cheaper than overhauls)',
      yieldTargetAr: 'توفير 10%–20% وقود و20%–30% مبيدات عبر المعايرة الدقيقة',
      yieldTargetEn: '10%–20% diesel + 20%–30% chemical spray savings',
      marginTipAr: 'أكبر توفير مخفي في المزرعة هو صيانة فلاتر الهواء ومعايرة فوهات المرش.',
      marginTipEn: 'Clean air filters and calibrated spray tips yield highest hidden ROI.',
    },
    references: ['ASABE Agricultural Machinery Management Standards', 'FAO Farm Power & Machinery Maintenance Guide'],
  },

  agri_news_quiz: {
    benchmarks: [
      b('aqz-sc', 'معيار الإتقان المعرفي لمدير المشروع', 'Project Competency Benchmark', '≥ 80% في الاختبارات الميدانية', '< 60% قبل ضخ رأس المال', '%', 'تحقق من إتقان الري والتغذية والوقاية قبل الشروع في التوسع.', 'Validate core agronomy/vet competence ≥ 80% before investing.'),
      b('aqz-upd', 'تواتر متابعة التنبيهات المناخية والأسعار', 'Market & Pest Alert Review Cadence', 'أسبوعياً (رصد آفات وأسعار وطقس)', '> 30 يوماً دون تحديث', 'أيام', 'مراقبة إنذارات الجراد والأوبئة والأسعار تحمي المزرعة من المفاجآت.', 'Weekly tracking shields farms from sudden pest or price shocks.'),
    ],
    checklist: [
      p('aqz-1', 'المرحلة 1: تأسيس عادة المتابعة الموثوقة', 'Phase 1: Trusted Information Sourcing', [
        'الاعتماد على النشرات الرسمية (FAO، ITELV، ITCMI، ITGC، CNRDPA) بدل الإشاعات.',
        'متابعة تقارير الأرصاد الجوية وتحذيرات الصقيع وموجات الحر الأسبوعية.',
        'رصد أسعار المدخلات والمحاصيل في أسواق الجملة قبل اتخاذ قرار البيع.',
      ], [
        'Verify updates strictly against FAO/national institute bulletins.',
        'Check weekly weather alerts for frost, hail, or heat spikes.',
        'Track wholesale input and crop price trends prior to selling.',
      ]),
      p('aqz-2', 'المرحلة 2: الاختبار الذاتي في الركائز الأربع', 'Phase 2: 4-Pillar Self-Assessment', [
        'اختبار معرفتك في: التربة والري، تغذية الحيوان/السمك، الأمراض، واقتصاديات المشروع.',
        'مراجعة الأسئلة الخاطئة وتدوين القاعدة العلمية الصحيحة فوراً.',
        'تحديد الدورات التكميلية التي تحتاج تقوية قبل بداية الموسم.',
      ], [
        'Self-test across irrigation, nutrition, pathology, and economics.',
        'Review missed explanations to lock accurate field reflexes.',
        'Pick targeted academy courses closing weak spots pre-season.',
      ]),
      p('aqz-3', 'المرحلة 3: تدريب فريق العمل في المزرعة', 'Phase 3: Farm-Team Micro-Training', [
        'إجراء جلسة تذكير قصيرة (15 دقيقة) مع العمال حول السلامة والرش والتبريد.',
        'تشجيع العمال على التبليغ المبكر عن أي أعراض غير طبيعية بالمحصول أو القطيع.',
        'الالتزام بقواعد الوقاية (ملابس واقية، غسيل اليدين، معايير النظافة).',
      ], [
        'Run quick 15-min team briefings on safety, spraying, and hygiene.',
        'Reward early reporting of abnormal crop/livestock symptoms.',
        'Enforce PPE, handwashing, and equipment sanitation routines.',
      ]),
      p('aqz-4', 'المرحلة 4: توثيق الدروس المستفادة لكل موسم', 'Phase 4: Seasonal Lessons Learned', [
        'كتابة 3 نجاحات و3 أخطاء مكلفة لتفادي تكرارها بالموسم القادم.',
        'مشاركة النتائج والملاحظات مع المرشدين والتعاونيات المحلية.',
        'تحديث خطة الطوارئ المالية والمناخية سنوياً.',
      ], [
        'Log 3 wins and 3 costly mistakes right after every harvest.',
        'Share field lessons with regional advisors/cooperatives.',
        'Refresh annual climate and cashflow contingency plans.',
      ]),
    ],
    diagnostics: [
      d('تطبيق نصائح خاطئة متداولة عبر وسائل التواصل تسبب خسارة', 'Crop/flock loss after following viral unverified advice', 'الاعتماد على تجارب غير علمية أو من منطقة مناخية مختلفة تماماً.', 'Copying unverified social tips from an incompatible climate zone.', 'التحقق دائماً من مصدر علمي رسمي (FAO/المعاهد التقنية) والاختبار على عينة صغيرة.', 'Cross-check official FAO/institute guides and pilot on tiny sample.'),
      d('تكرار نفس أخطاء الموسم الماضي رغم توفر المعرفة', 'Repeating identical avoidable seasonal losses', 'غياب سجل التوثيق والمراجعة المنهجية قبل كل موسم جديد.', 'No written review habit linking past lessons to next plan.', 'استخدام قوائم التحقق (Checklist) والاختبار القصير قبل انطلاق كل دورة.', 'Complete checklists and brief refresher quiz before every cycle.'),
      d('تفاجؤ المزرعة بموجة صقيع أو آفة منتشرة إقليمياً', 'Blindsided by regional frost or spreading pest wave', 'انقطاع المتابعة الأسبوعية لنشرات الطقس والإنذار المبكر.', 'Ignoring weekly weather and pest-outbreak bulletins.', 'تفعيل متابعة أسبوعية منتظمة للإنذارات الفلاحية في المنطقة.', 'Set fixed weekly check on local pest and weather advisories.'),
    ],
    economics: {
      cycleAr: 'تعلم مستمر طوال السنة بتكلفة صفر وعائد ضخم بالقرارات',
      cycleEn: 'Zero-cost continuous learning compounding every decision',
      mainCostDriverAr: 'الجهل بالقاعدة العلمية البسيطة هو أغلى كلفة في الزراعة',
      mainCostDriverEn: 'Preventable mistakes cost far more than investing in knowledge',
      yieldTargetAr: 'تجاوز درجة 80% في الاختبارات يقلص الأخطاء الاستثمارية المكلفة',
      yieldTargetEn: 'Scoring ≥ 80% cuts costly rookie capital mistakes sharply',
      marginTipAr: 'أفضل ساعة استثمارية لأي مزارع هي ساعة مراجعة أسبوعية للأرقام والمعرفة.',
      marginTipEn: 'One weekly hour of review protects the whole season’s profit.',
    },
    references: ['FAO Knowledge Repository & eLearning Academy', 'AOAD Arab Agricultural Bulletins & Technical Institutes'],
  },

  plant_pathology: {
    benchmarks: [
      b('pp-ipm', 'عتبة التدخل الاقتصادي للآفة (ETL)', 'Economic Threshold Level (ETL)', 'التدخل عند بلوغ العتبة فقط', 'رش وقائي أعمى أسبوعياً (مقاومة حشرية)', 'آفة/ورقة/مصيدة', 'الرش العشوائي يقتل الأعداء الحيوية ويولّد سلالات حشرية مقاومة.', 'Blind calendar spraying destroys beneficials and breeds resistance.'),
      b('pp-phi', 'فترة ما قبل الحصاد (PHI) وpH ماء الرش', 'Spray Tank pH & Mandatory PHI', 'pH 5.5 – 6.5 | الالتزام بـ 100% PHI', 'رش بمياه قلوية > 8.0 (تحلل المبيد)', 'pH & أيام', 'قلوية ماء الرش تكسر فعالية المبيدات الحيوية والفوسفورية بالخزان.', 'Alkaline tank water (> 8.0) hydrolyzes actives within an hour.'),
      b('pp-rot', 'تدوير مجموعات المقاومة (FRAC/IRAC)', 'Mode-of-Action Rotation', 'تغيير المجموعة الكيميائية كل رشتين', 'تكرار نفس المادة الفعالة طوال الموسم', 'كود', 'الضمان العلمي لبقاء فعالية المبيدات والوقاية الحيوية.', 'Alternating FRAC/IRAC codes prevents resistant pest outbreaks.'),
    ],
    checklist: [
      p('pp-1', 'المرحلة 1: الرصد المبكر والمصائد (Scouting)', 'Phase 1: Weekly Transect Scouting & Traps', [
        'فحص عينة ممثلة (5–10% من الحقل) مرتين أسبوعياً خصوصاً أسفل الأوراق.',
        'نصب مصائد صفراء (ذبابة بيضاء/منّ)، زرقاء (تربس)، وفرمونية (توتا/فراشات).',
        'تمييز موقع الأعراض: قديمة سفلية vs حديثة علوية، بؤر متناثرة vs كامل الحقل.',
      ], [
        'Inspect 5–10% representative plants twice weekly checking leaf undersides.',
        'Hang yellow (whitefly/aphid), blue (thrips), and pheromone lures.',
        'Map symptom location: old vs young leaves, focal patch vs uniform.',
      ]),
      p('pp-2', 'المرحلة 2: التشخيص العلمي قبل أي رش', 'Phase 2: Differential Diagnosis First', [
        'التفريق بين الفطري (زغب/مسحوق/هالات)، البكتيري (نقع مائي/رائحة)، الفيروسي (تجعد/تبرقش)، ونقص العناصر (متماثل).',
        'عدم استخدام مبيد فطري لحل نقص حديد أو إصابة فيروسية (هدر تام!).',
        'تصوير العينة وإرسالها لمختبر الإرشاد الفلاحي عند عدم اليقين.',
      ], [
        'Differentiate fungal, bacterial, viral, and abiotic nutrient patterns.',
        'Never spray fungicide on viral mosaic or nutrient chlorosis.',
        'Confirm uncertain samples with extension diagnostic lab.',
      ]),
      p('pp-3', 'المرحلة 3: المكافحة المتكاملة IPM والتطبيق الآمن', 'Phase 3: Biological First & Safe Spraying', [
        'تقديم الحلول الزراعية والحيوية (إزالة المصاب، شبك، Bt، تريكوديرما، نيم، JS/JWA).',
        'تعديل pH ماء الرش إلى 5.5–6.5 والرش فجراً أو غسقاً بلا رياح.',
        'ارتداء كامل ملابس الوقاية (كمامة، نظارة، قفازات) واحترام فترة الدخول REI.',
      ], [
        'Prioritize cultural/biological options (Bt, Trichoderma, neem, nets).',
        'Buffer tank pH 5.5–6.5; spray calm dawn/dusk hours only.',
        'Wear full PPE and strictly respect re-entry (REI) intervals.',
      ]),
      p('pp-4', 'المرحلة 4: احترام PHI وتدوير الفاعلية', 'Phase 4: PHI Compliance & Record Keeping', [
        'توثيق اسم المادة، التركيز، التاريخ، والالتزام التام بعدد أيام PHI قبل القطاف.',
        'تدوير مجموعة الفاعلية (FRAC/IRAC) بالدفعة التالية.',
        'تدمير بقايا المحصول المصاب خارج الحقل وعدم وضعها بالكمبوست البارد.',
      ], [
        'Log active ingredient, rate, date, and obey 100% PHI days.',
        'Rotate FRAC/IRAC chemical groups on every follow-up spray.',
        'Destroy heavily infected debris off-site (never cold-compost).',
      ]),
    ],
    diagnostics: [
      d('فشل كامل للرش وبقاء الآفة/الفطر نشطاً رغم التكرار', 'Total spray failure with pests surviving repeat passes', 'قلوية ماء الرش (> 8.0)، فوهات مهترئة، أو مناعة وراثية للآفة.', 'Alkaline tank hydrolysis, worn tips, or pesticide resistance.', 'فحص وتعديل pH الخزان لـ 6.0، معايرة الفوهات، وتغيير مجموعة FRAC/IRAC.', 'Buffer tank to pH 6.0, calibrate nozzles, rotate FRAC/IRAC mode.'),
      d('اصفرار الأوراق الحديثة أو تشوهها بدون وجود حشرات أو فطريات', 'Chlorotic/distorted young flush with zero pests visible', 'اضطراب فيزيولوجي (نقص حديد/كالسيوم/بورون أو ملوحة EC عالية).', 'Abiotic nutrient lockout (Fe/Ca/B) or excess salinity/pH.', 'إجراء فحص EC/pH التربة والماء بدلاً من رش المبيدات الخاطئة.', 'Run soil/water pH & EC check instead of spraying needless chemicals.'),
      d('تلف وتقرح واصفرار حواف النباتات بعد الرش الصباحي', 'Chemical leaf burn and necrotic margins after spraying', 'الرش بتركيز زائد، خلط مواد غير متوافقة، أو حرارة شمس مرتفعة.', 'Tank-mix incompatibility, overdose, or hot sun application.', 'إجراء اختبار البرطمان (Jar Test) قبل الخلط والرش في المساء المعتدل.', 'Run jar-compatibility test pre-mix and spray cool twilight.'),
    ],
    economics: {
      cycleAr: 'رصد أسبوعي متواصل طوال الموسم الزراعي',
      cycleEn: 'Continuous weekly scouting through crop life',
      mainCostDriverAr: 'تشخيص خاطئ واحد يضيع تكلفة 3–4 رشات وكامل جودة المحصول',
      mainCostDriverEn: 'One misdiagnosis wastes 3–4 sprays and risks harvest quality',
      yieldTargetAr: 'خفض فاتورة المبيدات 35%–55% مع حماية صحة التربة والمستهلك',
      yieldTargetEn: '35%–55% pesticide bill cut protecting soil & residue safety',
      marginTipAr: 'الالتزام بالـ PHI وإنتاج خالٍ من المتبقيات يفتح أسواق التصدير الكبرى.',
      marginTipEn: 'Residue-safe PHI compliance unlocks strict supermarket/export buyers.',
    },
    references: ['FAO Integrated Pest Management (IPM) Manuals', 'FRAC / IRAC Resistance Management & EPPO Diagnostic Protocols'],
  },

  agri_extension: {
    benchmarks: [
      b('ae-kpi', 'مؤشرات الأداء الفني والمالي (KPIs)', 'Annual Farm KPI Tracking', 'توثيق 100% للعمليات والمصروفات', 'إدارة عشوائية بلا سجلات', '% تغطية', 'التسجيل المنتظم يحسن جودة قرار الاستثمار ويرفع العائد 30–40%.', 'Consistent field records boost seasonal capital efficiency up to 40%.'),
      b('ae-wp', 'إنتاجية المياه الزراعية', 'Agricultural Water Productivity', 'نمو +20%–30% كجم/م³ عند التحديث', 'ري بالغمر وهدر > 45%', 'كجم / م³', 'تتبع العائد مقابل كل متر مكعب ماء يضمن استدامة المزرعة جفافاً.', 'Tracking kg/m³ secures resilience under scarce water rules.'),
      b('ae-plan', 'التخطيط المسبق لمخاطر السوق والمناخ', 'Pre-Season Business & Risk Plan', 'تأمين/تنويع ≥ 2–3 محاصيل/أنشطة', 'اعتماد 100% على محصول واحد', 'عدد الأنشطة', 'التنويع الزراعي والتصنيعي يحمي المزرعة من انهيار سعر محصول وحيد.', 'Diversifying crops + value-add insulates cashflow from price crashes.'),
    ],
    checklist: [
      p('ae-1', 'المرحلة 1: تشخيص المزرعة والموارد الحالية', 'Phase 1: Farm Audit & Resource Inventory', [
        'حصر المساحة، تحليل التربة والمياه، الطاقة المتاحة، ورأس المال التشغيلي.',
        'تحديد نقاط القوة (مناخ مبكر، سوق قريب، مياه عذبة) وأكبر عنق زجاجة.',
        'التحقق من التراخيص والتأمينات وتسهيلات القروض/الدعم الفلاحي.',
      ], [
        'Inventory land, soil/water lab reports, power, and working capital.',
        'Pinpoint competitive edge (early climate, market access, byproducts).',
        'Verify water/land permits and agricultural support programs.',
      ]),
      p('ae-2', 'المرحلة 2: دراسة الجدوى وخطة التدفق النقدي', 'Phase 2: Feasibility & Cashflow Planning', [
        'حساب تكلفة الإنتاج للوحدة (لتر حليب/كجم سمك/كجم طماطم) بدقة.',
        'تخصيص احتياطي طوارئ (15–20%) لتقلبات الطقس وأسعار المدخلات.',
        'الاتفاق المبدئي مع المشترين/المطاعم/التعاونيات قبل ذروة الحصاد.',
      ], [
        'Compute exact break-even cost per kg/liter before launch.',
        'Hold 15–20% working-capital reserve against climate/feed shocks.',
        'Line up buyers, co-ops, or retail offtake ahead of harvest.',
      ]),
      p('ae-3', 'المرحلة 3: التوجيه الفني الدوري وزيارة الخبراء', 'Phase 3: Advisory Audits & Benchmarking', [
        'جدولة زيارات استشارية (بيطري، مهندس زراعي/مائي) بالمحطات الحرجة.',
        'مقارنة أرقام المزرعة (FCR، طن/هكتار، SCC) بالمعايير الوطنية (ITELV/ITCMI).',
        'الاستثمار بالانضمام للتعاونيات لتخفيض أسعار شراء المدخلات بالجملة.',
      ], [
        'Book vet/agronomist check-ins at key seasonal milestones.',
        'Benchmark FCR, t/ha, and milk SCC against national institute guides.',
        'Join purchasing cooperatives to cut bulk seed/feed input prices.',
      ]),
      p('ae-4', 'المرحلة 4: التوسع المدروس وإغلاق الحلقات', 'Phase 4: Smart Scaling & Annual Review', [
        'عدم التوسع بالديون قبل تحقيق ربحية مستقرة بدورتين متتاليتين.',
        'تحويل الأرباح لإغلاق حلقات القيمة المضافة (تبريد، تعبئة، تصنيع، طاقة شمسية).',
        'إعداد تقرير أداء سنوي لتوجيه استثمارات العام القادم.',
      ], [
        'Scale only after proving two consecutive profitable pilot cycles.',
        'Reinvest margins into cold-chain, packaging, solar, or processing.',
        'Publish annual internal KPI scorecard steering next year CAPEX.',
      ]),
    ],
    diagnostics: [
      d('مزرعة كثيرة الإنتاج لكنها تعاني عجزاً مالياً بنهاية السنة', 'Strong harvest tonnage yet cashflow loss at year-end', 'غياب محاسبة التكلفة الفعلية للوحدة أو البيع وسط ذروة رخص السوق.', 'Missing unit-cost accounting or selling blind during peak gluts.', 'فصل سجل التكاليف لكل وحدة وتطوير التخزين المبرد أو التحويل الغذائي.', 'Track exact cost/kg per plot; add cold storage or value-add lines.'),
      d('فشل مشاريع جديدة رغم ضخ أموال كبيرة في التجهيزات', 'New investments stalling despite heavy CAPEX spending', 'تجاوز مرحلة التجربة المصغرة وإهمال التدريب الميداني أو دراسة السوق.', 'Skipping pilot scale, training, or buyer validation upfront.', 'البدء بوحدة تجريبية مصغرة (10–20%) وضبط الإتقان قبل التوسع.', 'Pilot at 10–20% scale proving margin before expanding CAPEX.'),
      d('تأخر اكتشاف المشكلات حتى تفاقم الخسارة', 'Problems caught only after severe financial damage', 'غياب مؤشرات إنذار مبكر (FCR أسبوعي، فحص ماء، استشارة فنية).', 'No weekly KPI dashboard or scheduled expert walkthrough.', 'وضع روتين قياس أسبوعي بسيط ومقارنة فورية بالأهداف القياسية.', 'Adopt simple weekly KPI checks flagging deviations early.'),
    ],
    economics: {
      cycleAr: 'إرشاد وتوجيه مستمر يضاعف نجاح أي مشروع زراعي أو حيواني',
      cycleEn: 'Structured advisory doubling long-term farm survival',
      mainCostDriverAr: 'قرار إرشادي مبكر يختصر عشرات الآلاف من الخسائر التشغيلية',
      mainCostDriverEn: 'One timely expert decision prevents huge seasonal losses',
      yieldTargetAr: 'رفع كفاءة استخدام الماء ورأس المال بنسبة 20%–35%',
      yieldTargetEn: '20%–35% uplift in capital and water efficiency',
      marginTipAr: 'أنجح المزارع هي التي تدمج الدقة العلمية اليومية بالانضباط المالي والتعاوني.',
      marginTipEn: 'Top farms pair daily scientific discipline with cooperative buying power.',
    },
    references: ['FAO Agricultural Extension & Advisory Services Manuals', 'AOAD Arab Extension Guides & National Technical Institutes (ITELV/ITCMI/ITGC/ITDAS/CNRDPA)'],
  },

  agri_nursery: {
    benchmarks: [
      b('ns-loss', 'نسبة الفاقد والفرز (Loss Rate)', 'Nursery Culling & Loss Rate', '≤ 5–8% (خضروات) | ≤ 12–15% (أشجار مطعمة)', '> 15–20% (تآكل سريع للربحية)', '% فاقد', 'التحكم في التعقيم والري وحرارة الإنبات يضاعف صافي ربح كل دفعة.', 'Controlling sanitation and germination temp keeps margins intact.'),
      b('ns-ec', 'ملوحة وحموضة الوسط (EC / pH)', 'Substrate EC & pH Target', 'pH 5.5–5.8 | EC < 1.0 (إنبات) → 1.3–1.7 (نمو)', 'EC > 2.2 (حرق الجذير الأولي)', 'mS/cm & pH', 'تعديل حموضة البيتموس بالجير الدولوميتي يمنع احتجاز العناصر الصغرى.', 'Liming acidic peat stops micronutrient lockout early.'),
      b('ns-mesh', 'الحماية الحشرية والأمن الحيوي', 'Insect-Proof Screen Mesh', '40–50 Mesh + باب مزدوج (Airlock)', 'فتحات مكشوفة لدخول الفيروسات', 'كثافة الشبك', 'منع الذبابة البيضاء والتربس يحمي الشتلات من فيروسات قاتلة قبل خروجها للحقل.', 'Blocking vectors keeps stock virus-free prior to farm dispatch.'),
    ],
    checklist: [
      p('ns-1', 'المرحلة 1: اختيار الموقع وبناء مناطق الأمن الحيوي', 'Phase 1: Site Selection & Biosecurity Zones', [
        'توفير مصدر ماء عذب منخفض الملوحة (EC < 0.8–1.0 mS/cm) مع شبكة صرف بميل 1–2%.',
        'الفصل بين منطقة الحجر الصحي والاستقبال، ومنطقة الإكثار، والتربية المحمية، وساحة التقسية.',
        'تركيب طاولات مرتفعة (75–85 سم) وشبك حشري 40–50 Mesh ومصدات رياح خارجية.',
      ], [
        'Secure low-EC water (<0.8–1.0 mS/cm) and 1–2% floor drainage slope.',
        'Separate Quarantine, Propagation, Protected Growing, and Hardening zones.',
        'Install raised mesh benches (75–85 cm), 40–50 mesh screens, and windbreaks.',
      ]),
      p('ns-2', 'المرحلة 2: تجهيز الوسائط ومصدر الأمهات والبذور', 'Phase 2: Media Prep & Certified Genetics', [
        'تأمين بذور معتمدة (إنبات ≥85%) وأخشاب تطعيم وأصول خالية من الفيروسات.',
        'خلط البيتموس أو الكوكوبيت المغسول مع البيرليت والفيرميكوليت بنسب تتوافق مع نوع النبات.',
        'تعقيم الصواني والمقصات والأدوات بمحلول كلور مخفف أو كحول 70% قبل كل دفعة.',
      ], [
        'Source certified seed (≥85% germ) and virus-free budwood/rootstocks.',
        'Blend peat/coir with perlite and vermiculite matched to crop aeration needs.',
        'Disinfect trays, blades, and potting tables prior to every batch.',
      ]),
      p('ns-3', 'المرحلة 3: برنامج الري والتسميد والوقاية الأسبوعي', 'Phase 3: Stage Fertigation & IPM Routine', [
        'استعمال خزانين منفصلين (A لنترات الكالسيوم وB للفوسفور والكبريتات) وقياس EC/pH أسبوعياً.',
        'تعليق مصائد صفراء وزرقاء (1–2 لكل 100 م²) والبدء بالوقاية الحيوية (Trichoderma / Encarsia).',
        'الامتناع عن الري المسائي وتفعيل التهوية الصباحية لتفادي العفن الرمادي وذبول البادرات.',
      ], [
        'Run separate Stock A (Ca) and B (P/S) tanks; verify EC/pH weekly.',
        'Hang 1–2 yellow/blue sticky cards per 100 m² and drench preventive Trichoderma.',
        'Skip late-afternoon watering and ventilate at dawn to halt Botrytis/Pythium.',
      ]),
      p('ns-4', 'المرحلة 4: التقسية والفرز والتتبع المالي', 'Phase 4: Hardening, Grading & Batch Economics', [
        'تنفيذ تقسية متدرجة لآخر 7–10 أيام (خفض النيتروجين، رفع البوتاسيوم، تقليل الري وزيادة الشمس).',
        'فرز وإبعاد الشتلات الضعيفة قبل التسليم وإرفاق بطاقة تتبع الصنف والأصل والتاريخ.',
        'تسجيل التكلفة الفعلية للشتلة الصالحة للبيع (لا المزروعة) لحماية هامش الربح الدفعي.',
      ], [
        'Harden off 7–10 days (cut N, boost K, stretch watering, step up sun).',
        'Grade out weak seedlings and attach cultivar/rootstock/date traceability tags.',
        'Audit exact unit cost per SALABLE seedling to safeguard profitability.',
      ]),
    ],
    diagnostics: [
      d('سقوط البادرات وهي خضراء مع تعفن وانخناق عند سطح الوسط', 'Seedlings collapsing green with pinched wet collars', 'ذبول البادرات (Pythium/Rhizoctonia) بسبب الإفراط في الري أو الري المسائي أو تلوث الصواني.', 'Damping-off caused by overwatering, sunset irrigation, or unsterilized trays.', 'أوقف الري المسائي، هوِّ المكان، اعزل الصواني المصابة، وطبّق سقي وقائي بالتريكوديرما.', 'Stop evening watering, boost airflow, isolate trays, drench Trichoderma harzianum.'),
      d('فشل تجذير العقل وتسوُّد قواعدها خلال أسبوعين', 'Cuttings turning black at the base without rooting', 'ضعف تهوية الوسط (نسبة بيرليت منخفضة) أو تشبع ماء يخنق الأكسجين.', 'Low substrate air-filled porosity or soggy media causing hypoxia.', 'ارفع نسبة البيرليت إلى 40% واضبط الرذاذ لترطيب الورقة فقط دون إغراق الوسط.', 'Raise coarse perlite to 40% and dial back misting intervals.'),
      d('موت الطُعم وجفافه بعد التطعيم رغم التئام جزئي', 'Scion drying out weeks after grafting', 'عدم تطابق طبقة الكامبيوم أو جفاف الجرح أو خروج سرطانات من الأصل تسحب العصارة.', 'Poor cambium alignment, unsealed wound, or unremoved rootstock suckers.', 'طابق الكامبيوم جيداً، شمّع القمة، وأزل سرطانات الأصل فور ظهورها أسبوعياً.', 'Align green cambium cleanly, wax cuts, and rub off rootstock suckers weekly.'),
      d('احتراق حواف الأوراق وتقزم شتلات صواني البذور', 'Scorched leaf margins and stunted plug growth', 'ارتفاع ملوحة الوسط (EC > 1.8) أو خلط سماد بادئ ثقيل في مرحلة الإنبات.', 'Excess soluble salts (EC >1.8) or heavy starter fertilizer burning roots.', 'اغسل الصواني بماء عذب منخفض الملوحة وأعد التدرج في التسميد من EC 0.7 mS/cm.', 'Leach plugs with low-EC water and restart fertigation at 0.7 mS/cm.'),
    ],
    economics: {
      cycleAr: '28–45 يوماً (شتلات خضروات) | 6–12 شهراً (شتلات أشجار مثمرة مطعمة)',
      cycleEn: '28–45 days (veg plugs) | 6–12 months (grafted fruit saplings)',
      mainCostDriverAr: 'البذور الهجينة/الأصول، الوسائط والصواني، اليد العاملة، ونسبة الفاقد',
      mainCostDriverEn: 'Hybrid seed/rootstock, media & trays, labor, and culling loss %',
      yieldTargetAr: 'معدل بقاء ≥92% للخضروات و≥85% للأشجار المطعمة (أعلى سعر للشتلة الموثقة)',
      yieldTargetEn: '≥92% survival (veg plugs) and ≥85% (grafted saplings)',
      marginTipAr: 'التعاقد المسبق مع المزارع (الزراعة بالطلب) يقلص المخزون الراكد ويحسّن التدفق النقدي.',
      marginTipEn: 'Pre-booked contract orders slash unsold waste and stabilize cashflow.',
    },
    references: [
      'FAO — Good Agricultural Practices for Greenhouse Vegetable Production & Nursery Management',
      'Hartmann & Kester’s Plant Propagation: Principles and Practices',
      'ITCMI / ITAFV Technical Guides — Protected Seedlings & Fruit Tree Nursery Certification',
      'EPPO Nursery Phytosanitary & Quarantine Standards',
    ],
  },
};
