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

export const BLUEPRINTS_AGRO: Record<string, CourseProjectBlueprint> = {
  cheese_making: {
    benchmarks: [
      b('ch-past', 'البسترة والإنفحة (Rennet)', 'Pasteurization & Coagulation Temp', '63°م/30د أو 72°م/15ث | تجبن 30–35°م', '> 78°م (تلف خثرة الكالسيوم)', '°C', 'البسترة اللطيفة تحافظ على بنية الكازين وتمنع البروسيلا والليستيريا.', 'Gentle pasteurization kills pathogens while keeping clean curd yield.'),
      b('ch-ph', 'حموضة التخثر والتمليح', 'Curd pH & Brine Salinity', 'pH 5.1–5.3 (شيدر/صلب) | محلول ملحي 18–20%', 'pH > 5.8 (تلوث/انتفاخ غازي)', 'pH / % NaCl', 'المراقبة الدقيقة للحموضة تقرر القوام وذوبان الجبن وعمر الرف.', 'Controlled acidification locks texture, melt, and shelf safety.'),
      b('ch-yield', 'مردود الجبن من الحليب', 'Cheese Yield Ratio', '10%–12% (بقر) | 14%–18% (غنم/ماعز)', '< 8% (حليب مضاف ماء/ضعيف)', '% وزن/وزن', 'كلما ارتفع البروتين والدهن في الحليب تضاعفت ربحية الورشة.', 'Higher casein/fat milk boosts artisan yield per 100 L dramatically.'),
    ],
    checklist: [
      p('ch-1', 'المرحلة 1: خط ستانلس 304 وبروتوكول CIP', 'Phase 1: Food-Grade SS304 & CIP Hygiene', [
        'تجهيز قدور/أحواض Inox 304 ومقياس pH رقمي وميزان دقيق 0.1 جم.',
        'اعتماد دورة غسيل قلوي (65°م) وحامضي أسبوعياً لإزالة حجر الحليب.',
        'فصل غرفة التصنيع الرطبة عن غرفة التعتيق الباردة (10–13°م، RH 80–85%).',
      ], [
        'Equip SS304 vats, calibrated pH meter, thermometer, and 0.1 g scale.',
        'Run alkali (65°C) + weekly acid CIP wash to dissolve milkstone.',
        'Separate wet make-room from aging cave (10–13°C, 80–85% RH).',
      ]),
      p('ch-2', 'المرحلة 2: فحص الحليب، البسترة والتجبن', 'Phase 2: Raw Milk QC, Starter & Rennet', [
        'فحص الحليب ضد المضادات الحيوية، الكثافة، والحموضة (pH 6.6–6.8).',
        'إضافة كلوريد الكالسيوم للحليب المبستر + البادئ البكتيري ثم الإنفحة.',
        'تقطيع الخثرة عند الكسر النظيف (Clean Break) والتقليب الهادئ لطرد المصل.',
      ], [
        'Screen raw milk for antibiotics, adulteration, and pH 6.6–6.8.',
        'Add CaCl₂ for pasteurized milk, culture starter, then diluted rennet.',
        'Cut curd at clean break and stir gently to release whey evenly.',
      ]),
      p('ch-3', 'المرحلة 3: الكبس، التمليح والتعتيق', 'Phase 3: Pressing, Brining & Affinage', [
        'الكبس التدريجي في قوالب مثقبة والتقليب الدوري لتوحيد القشرة.',
        'النقع في محلول ملحي بارد معقم (18–20% NaCl، pH 5.2) لمدة محسوبة.',
        'تعتيق الأجبان الصلبة وتقليبها مع مراقبة الرطوبة والأعفان المرغوبة/غير المرغوبة.',
      ], [
        'Press progressively in perforated molds, flipping for even rind.',
        'Brine in chilled 18–20% salt bath matched to pH 5.2.',
        'Age cheeses on clean boards with regular turning and humidity tracking.',
      ]),
      p('ch-4', 'المرحلة 4: التعبئة وتثمين مصل اللبن (الشرش)', 'Phase 4: Packaging & Whey Valorization', [
        'تعبئة الأجبان الطازجة بالتفريغ الهوائي وطباعة رقم الدفعة وتاريخ الصلاحية.',
        'استخلاص جبن الريكوتا من مصل اللبن الحلو (يرفع العائد +10–15%).',
        'تحويل الشرش المتبقي إلى علف حيواني أو تخمير EM/أسمدة عضوية.',
      ], [
        'Vacuum-seal finished cheese with Lot ID and cold-chain label.',
        'Heat-precipitate fresh whey into ricotta for +10–15% extra yield.',
        'Route residual whey safely to pig/calf feed or soil ferments.',
      ]),
    ],
    diagnostics: [
      d('تكتل غير متماسك أو خثرة ضعيفة كاللبن الممزق', 'Weak shattered curd and poor whey separation', 'حليب مبستر على حرارة عالية (> 76°م) بلا كلوريد كالسيوم، أو بقايا مضاد حيوي.', 'Over-heated pasteurization, missing CaCl₂, or antibiotic residue.', 'إضافة CaCl₂ (0.02%) وفحص كل شحنة حليب لاختبار المضادات الحيوية قبل البدء.', 'Dose 0.02% CaCl₂ and run antibiotic strip tests on every intake.'),
      d('انتفاخ القوالب ووجود ثقوب إسفنجية كثيرة مع رائحة نفاذة', 'Early blowing with spongy pinholes and off-odor', 'تلوث بكتيري بالقولونيات (Coliforms) أو خمائر بسبب غياب البسترة/CIP.', 'Coliform/yeast contamination from raw milk or skipped CIP wash.', 'إيقاف توزيع الدفعة المصابة، مراجعة حرارة البسترة، وتطهير كامل المعدات بالبخار/CIP.', 'Pull batch, validate pasteurizer curve, perform full caustic+acid CIP.'),
      d('قوام طباشيري متفتت أو طعم شديد المرارة بعد التعتيق', 'Crumbly chalky body or bitter flavor after aging', 'حموضة زائدة قبل التمليح أو جرعة إنفحة مرتفعة جداً.', 'Excessive starter acidification or overdosed rennet enzyme.', 'مراجعة وقت التقطيع وحرارة الطبخ وخفض كمية البادئ/الإنفحة بنسبة 15%.', 'Adjust starter/rennet dosage downward ~15% and monitor pH curve.'),
    ],
    economics: {
      cycleAr: '1 – 2 يوم (طازج/ريكوتا) | 3 – 12 أسبوعاً (أجبان معتقة صلبة)',
      cycleEn: '1–2 days (fresh/ricotta) | 3–12 weeks (aged semi-hard)',
      mainCostDriverAr: 'الحليب الخام (65–75% من الكلفة الكلية)',
      mainCostDriverEn: 'Raw milk input accounts for 65%–75% of total cost',
      yieldTargetAr: '10–12 كجم جبن + 2–3 كجم ريكوتا لكل 100 لتر حليب بقر',
      yieldTargetEn: '10–12 kg cheese + 2–3 kg ricotta per 100 L cow milk',
      marginTipAr: 'أجبان الماعز والغنم والأجبان المعتقة بالزعتر/الحبة السوداء تضاعف هامش الربح 2.5×.',
      marginTipEn: 'Herb-infused and aged goat/sheep cheeses fetch 2.5× fluid milk margins.',
    },
    references: ['FAO Practical Dairy Processing & Cheese Manuals', 'Codex Alimentarius General Standard for Cheese (CXS 283)'],
  },

  olive_oil: {
    benchmarks: [
      b('oo-temp', 'حرارة العجن والاستخلاص البارد', 'Cold-Extraction Malaxation Temp', '≤ 27°م (معيار البكر الممتاز)', '> 32°م (تأكسد وفقد فينولات)', '°C', 'الالتزام بأقل من 27°م يحفظ البوليفينولات والرائحة الطازجة.', 'Staying ≤ 27°C preserves polyphenols and green fruity aroma.'),
      b('oo-acid', 'الحموضة الحرة للزيت البكر الممتاز (EVOO)', 'Free Fatty Acidity (EVOO)', '≤ 0.8% (كمكافئ حمض أوليك)', '> 2.0% (بكر عادي/مكرر)', '%', 'العصر خلال 24 ساعة من الجني يخفض الحموضة تحت 0.3%.', 'Milling within 24h of harvest keeps acidity below 0.3%.'),
      b('oo-yield', 'مردود الزيت حسب الصنف والنضج', 'Oil Extraction Yield', '16% – 24% (شملال/سيڨواز)', '< 12% (جني مبكر جداً/تالف)', '% وزن/وزن', 'يتأثر بالتقليم وموعد الجني (مؤشر النضج 2.5–4.0).', 'Peaks when ripeness index balances oil mass and antioxidants.'),
    ],
    checklist: [
      p('oo-1', 'المرحلة 1: الجني النظيف والنقل السريع', 'Phase 1: Bruise-Free Harvest & Rapid Milling', [
        'قطف الزيتون يدوياً أو بهزازات لطيفة فوق شبك (تجنب جمع ثمار الأرض).',
        'نقل الزيتون في صناديق بلاستيكية مهوّاة (ممنوع الأكياس المكتومة لتجنب التخمر).',
        'بدء العصر خلال 12–24 ساعة كحد أقصى من لحظة القطف.',
      ], [
        'Harvest cleanly onto nets; keep fallen ground olives strictly separate.',
        'Transport in slatted ventilated crates (never sealed sacks).',
        'Mill within 12–24 hours maximum from picking.',
      ]),
      p('oo-2', 'المرحلة 2: الغسيل، الجرش والعجن البارد (≤27°م)', 'Phase 2: Washing, Crushing & Cold Malaxation', [
        'إزالة الأوراق والغصون وغسل الزيتون بماء نظيف متدفق وتصفيته.',
        'ضبط زمن العجن (30–45 دقيقة) عند حرارة لا تتعدى 27°م لتقليل الأكسدة.',
        'تنظيف القاطعة والفرز الطردي (Decanter) بانتظام كل شحنة.',
      ], [
        'De-leaf, wash in clean water, and drain before crushing.',
        'Malax 30–45 min strictly ≤ 27°C minimizing air exposure.',
        'Flush decanter/separator bowls regularly between lots.',
      ]),
      p('oo-3', 'المرحلة 3: الترشيح والتخزين الخالي من الأكسجين', 'Phase 3: Filtration & Nitrogen-Blanketed Tanks', [
        'ترشيح الزيت فوراً لإزالة بقايا الماء واللب (تسبب عيب التخمّر الرسوبي).',
        'تخزين الزيت في خزانات ستانلس 304 محكمة مملوءة للحافة/بالنيتروجين عند 14–18°م.',
        'فحص عينات مخبرية (الحموضة الحرة، البيروكسيد K232/K270).',
      ], [
        'Filter freshly extracted oil promptly to remove water/sediment dregs.',
        'Store in full airtight SS304 tanks (nitrogen headspace) at 14–18°C.',
        'Lab-verify free acidity, peroxide value, and UV K232/K270.',
      ]),
      p('oo-4', 'المرحلة 4: التعبئة الداكنة وتثمين الجفت والمرجين', 'Phase 4: Dark Glass Packing & Byproducts', [
        'التعبئة في زجاج داكن أو صفيح مطلي داخلياً لحماية الزيت من الضوء.',
        'توجيه الجفت (التفل الصلب) لتصنيع الوقود الحيوي/البايوشار أو علف الأغنام.',
        'تدوير مياه المرجين بحفر تبخير شمسية أو سماد حيوي مخفف طبقاً للنظام.',
      ], [
        'Bottle in UV-blocking dark glass or lined tins with harvest date.',
        'Upcycle dry pomace (grignons) into heating pellets, biochar, or feed.',
        'Evaporate or bio-treat olive mill wastewater safely per regulation.',
      ]),
    ],
    diagnostics: [
      d('حموضة > 1.2% مع رائحة نبيذية أو تخمر حامض (Fusty/Winey)', 'Acidity > 1.2% with fusty/vinegary fermented off-odor', 'تكدس الزيتون داخل أكياس بلاستيكية ساخنة أكثر من 48 ساعة قبل العصر.', 'Olives stored in hot unventilated sacks > 48h pre-milling.', 'التحول لصناديق مهوّاة والعصر الفوري خلال 24 ساعة من القطف.', 'Switch strictly to ventilated crates and mill inside 24h.'),
      d('طعم زيتي تالف أو حراق كالزبدة الفاسدة (Rancid)', 'Flat stale greasy/rancid flavor', 'تخزين في بلاستيك شفاف تحت الضوء/الحرارة أو هواء فوق الزيت في الخزان.', 'Light, heat, oxygen exposure, or plastic jugs over time.', 'استعمال خزانات Inox معزولة مع غطاء عائم/نيتروجين وزجاج داكن بارد.', 'Use full SS304 tanks with dark-glass bottling kept 14–18°C.'),
      d('انخفاض المردود عن المعتاد رغم جودة الثمار', 'Lower-than-expected oil yield from good fruit', 'عجينة باردة جداً (< 18°م) أو قصر وقت العجن أو ثمار عالية الرطوبة بعد مطر.', 'Paste too cold (< 18°C), too-short malaxation, or wet rainy harvest.', 'رفع حرارة العجن بلطف لـ 25–27°م وضبط زمن الخلط 40–45 دقيقة.', 'Warm malaxer gently to 25–27°C and optimize 40–45 min residence.'),
    ],
    economics: {
      cycleAr: 'موسم عصر سنوي (أكتوبر – يناير) ومبيعات متواصلة 12 شهراً',
      cycleEn: 'Annual milling season (Oct–Jan), year-round bottled sales',
      mainCostDriverAr: 'شراء الزيتون الخام، أجرة الجني، وتكلفة العبوات الزجاجية الفاخرة',
      mainCostDriverEn: 'Raw olives, harvest labor, and UV-blocking packaging',
      yieldTargetAr: '16 – 24 كجم زيت لكل 100 كجم زيتون (سعر EVOO ضعف العادي)',
      yieldTargetEn: '16–24 kg oil per 100 kg olives (EVOO doubles bulk value)',
      marginTipAr: 'البيع المعبأ بشهادة مخبرية EVOO وتثمين الجفت يرفع صافي الربح +50–80%.',
      marginTipEn: 'Lab-certified bottled EVOO + pomace valorization lifts margin +50%–80%.',
    },
    references: ['IOC (International Olive Council) Trade Standards', 'ITAFV — معهد الأشجار المثمرة والزيتون (الجزائر)'],
  },

  dairy_butter_ghee: {
    benchmarks: [
      b('bg-churn', 'حرارة خضّ القشدة (Churning)', 'Cream Churning Temp', '10 – 13°م (صيفاً) | 13 – 15°م (شتاءً)', '> 18°م (زبدة دهنية لزجة)', '°C', 'تبريد القشدة 12 ساعة قبل الخضّ يبلور الدهن لرفع المردود والنكهة.', '12h cold aging crystallizes milk fat for firm yield and aroma.'),
      b('bg-moist', 'رطوبة الزبدة مقابل السمن الصافي', 'Moisture: Butter vs Clarified Ghee', 'زبدة ≤ 16% | سمن < 0.3%', 'سمن > 0.5% (تعفن سريع)', '%', 'إزالة الماء والمواد الصلبة تماماً تعطي السمن صلاحية 12+ شهراً بلا تبريد.', 'Removing water and milk solids gives ghee 12+ mo shelf-life.'),
      b('bg-yield', 'مردود القشدة/الزبدة من الحليب', 'Butter Yield from Whole Milk', '4 – 5 كجم زبدة/100 لتر (4% دهن)', '< 3 كجم (غش/فرز سيئ)', 'كجم/100 لتر', 'تحويل الزبدة لسمن بلدي يضبط الوزن لـ ~80–82% من وزن الزبدة.', 'Clarifying butter yields ~80–82% pure aromatic ghee.'),
    ],
    checklist: [
      p('bg-1', 'المرحلة 1: بسترة القشدة وتخميرها/تبريدها', 'Phase 1: Cream Separation, Pasteurization & Aging', [
        'فرز الحليب لجمع قشدة بتركيز دهن 35–42% على فراز ستانلس معقم.',
        'بسترة القشدة عند 75–85°م لقتل الليباز وإنزيمات التزنخ ثم التبريد السريع.',
        'تعتيق القشدة عند 4–6°م لمدة 12 ساعة قبل بدء الخضّ.',
      ], [
        'Separate clean milk to 35–42% fat cream using SS304 separator.',
        'Pasteurize cream (75–85°C) to deactivate lipase, then rapid-cool.',
        'Cold-age cream 12h at 4–6°C to crystallize fat globules.',
      ]),
      p('bg-2', 'المرحلة 2: الخضّ، الغسيل والعجن المتقن', 'Phase 2: Churning, Cold Washing & Working', [
        'الخضّ عند 11–14°م حتى انفصال حبيبات الزبدة عن اللبن الرائب (Buttermilk).',
        'غسل حبيبات الزبدة 2–3 مرات بماء بارد نقي (4–6°م) لإزالة بقايا اللاكتوز.',
        'عجن الزبدة لتوحيد الرطوبة (≤ 16%) وإضافة الملح حسب طلب السوق.',
      ], [
        'Churn at 11–14°C until pea-sized butter grains break cleanly.',
        'Wash grains 2–3× in chilled clean water (4–6°C) to expel buttermilk.',
        'Work evenly to hold ≤ 16% moisture and salt cleanly if desired.',
      ]),
      p('bg-3', 'المرحلة 3: التوضيح البطيء لإنتاج السمن (Ghee)', 'Phase 3: Slow Clarification into Pure Ghee', [
        'تسخين الزبدة ببطء (105–112°م) لتبخير كل الماء مع تقليب خفيف.',
        'الانتظار حتى ترسب البروتينات الذهبية بالأسفل وصفاء الزيت الذهبي.',
        'التصفية الساخنة عبر شاش مزدوج أو مرشح دقيق وتجنب حرق الرواسب.',
      ], [
        'Simmer butter gently to 105–112°C evaporating all free moisture.',
        'Stop once milk solids caramelize golden and oil turns crystal-clear.',
        'Filter hot cleanly through double muslin without scorching dregs.',
      ]),
      p('bg-4', 'المرحلة 4: التعبئة الداكنة وتثمين اللبن الرائب', 'Phase 4: Bottling & Buttermilk Reuse', [
        'تعبئة السمن بعبوات زجاجية جافة تماماً مع إحكام الإغلاق ضد الأكسجين.',
        'تبريد الزبدة الطازجة عند 2–4°م (ورق شمع غير منفذ للضوء).',
        'تسويق اللبن الرائب (اللبن الخضّ/Raib) كمنتج جانبي يومي مربح.',
      ], [
        'Seal pure ghee hot into bone-dry dark glass jars.',
        'Wrap butter in foil-parchment kept chilled at 2–4°C.',
        'Sell fresh buttermilk immediately to recover extra plant cashflow.',
      ]),
    ],
    diagnostics: [
      d('زبدة طرية دهنية لزجة ونسبة فاقد عالية باللبن', 'Greasy soft butter losing fat into buttermilk', 'خضّ قشدة دافئة (> 17°م) أو تخطي مرحلة التبريد 12 ساعة.', 'Warm cream (> 17°C) or skipped cold crystallization aging.', 'تبريد القشدة لـ 4–6°م ثم الخضّ عند 11–13°م بالصيف.', 'Cold-age cream 12h at 4–6°C and churn firmly at 11–13°C.'),
      d('تعفن سريع أو طعم زيتي صابوني/مر في الزبدة', 'Rapid soapy rancidity or off-mold smell in butter', 'غسيل غير كافٍ ترك بقايا لبن رائب (لاكتوز وبروتين) أو غياب البسترة.', 'Incomplete butter-grain washing or raw unpasteurized lipase activity.', 'تطبيق البسترة عند 80°م والغسل بماء بارد نقي حتى صفاء الماء.', 'Pasteurize cream at 80°C and wash until rinse water runs clear.'),
      d('سمن متعكر بروائح دخان أو محترق القاع', 'Cloudy smoky ghee with burnt dark sediment', 'غليان سريع أعلى من 120°م أو تصفية متسرعة قبل الترسيب.', 'Scorched milk solids from excess heat (> 120°C).', 'ضبط نار هادئة 105–112°م، إيقاف التسخين عند اللون الكهرماني الذهبي، والتصفية.', 'Hold gentle 105–112°C clarify heat; pull right at golden clarity.'),
    ],
    economics: {
      cycleAr: 'دفعات يومية سريعة (1 – 2 يوم لكل دورة كاملة)',
      cycleEn: 'Rapid 1–2 day turnaround per butter/ghee batch',
      mainCostDriverAr: 'الحليب/القشدة الخام (75–85% من التكلفة الإجمالية)',
      mainCostDriverEn: 'Whole milk / raw cream (75%–85% of cost)',
      yieldTargetAr: 'سمن بلدي نقي = 3–4% من وزن الحليب لكن بسعر بيع ×4–×6',
      yieldTargetEn: 'Ghee yields ~3.5–4 kg per 100 L milk at 4×–6× value density',
      marginTipAr: 'بيع اللبن الرائب (اللبن البلدي) مع السمن والزبدة يغطي تكاليف الكهرباء والتعبئة.',
      marginTipEn: 'Co-selling fresh buttermilk covers energy and packaging overhead.',
    },
    references: ['Codex Alimentarius Milkfat Products Standard (CXS 280)', 'FAO Small-Scale Dairy Processing & Ghee Guide'],
  },

  essential_oils: {
    benchmarks: [
      b('eo-temp', 'ضغط وحرارة البخار بالتقطير', 'Steam Distillation Pressure & Temp', 'بخار رطب لطيف (0.2–0.5 بار | 100–105°م)', 'ضغط عالٍ يحرق الإسترات الحساسة', 'bar / °C', 'التقطير البطيء يحمي المركبات العطرية الدقيقة (Linalool/Geraniol).', 'Gentle low-pressure steam protects delicate aromatic esters.'),
      b('eo-yield', 'مردود الزيت العطري حسب العشبة', 'Essential Oil Yield', 'إكليل الجبل 1.2–2% | زعتر 0.8–1.5% | خزامى 1.5–2.5%', '< 0.4% (توقيت حصاد خاطئ)', '%', 'الحصاد بعد شروق الشمس وجفاف الندى يضاعف التركيز العطري.', 'Harvesting warm dry midday peaks terpene concentration.'),
      b('eo-water', 'رطوبة الزيت المفصول بعد الإسينسيير', 'Separated Oil Dryness', 'خلو تام من قطرات الماء الحر', 'عكارة مائية (أكسدة وتخمّر)', 'فحص بصري', 'يجفف الزيت العطري إن لزم بكبريتات الصوديوم اللامائية ثم يصفى.', 'Residual moisture ruins shelf-life; decant cleanly in florentine flask.'),
    ],
    checklist: [
      p('eo-1', 'المرحلة 1: الحصاد الصحيح وتجفيف جزئي (Wilting)', 'Phase 1: Peak Harvest & Light Wilting', [
        'حصاد النباتات الطبية في طور الإزهار الكامل بيوم جاف دافئ.',
        'تذبيل النبات بالظل 12–24 ساعة (يقلل حجم البخار ويزيد كفاءة المقطر).',
        'تجهيز مياه ناعمة قليلة الكلس لتغذية المرجل.',
      ], [
        'Harvest herbs at peak flowering on dry sunny days.',
        'Light-wilt 12–24h in shade to boost batch density and yield.',
        'Use soft low-mineral water inside boiler to stop scaling.',
      ]),
      p('eo-2', 'المرحلة 2: جهاز التقطير ستانلس 316L والتبريد', 'Phase 2: SS316L Still & Condenser Control', [
        'تعبئة السلة جيداً دون قنوات فراغ جانبية (تمنع هروب البخار بلا استخلاص).',
        'ضبط تدفق ماء المكثف لإخراج المقطّر بارداً (25–30°م لمنع تبخر الزيوت).',
        'تحديد زمن التقطير المثالي (60–120 دقيقة لمعظم الأعشاب العطرية).',
      ], [
        'Pack basket evenly to eliminate steam channeling.',
        'Keep condenser exit cool (25–30°C) so volatiles do not escape.',
        'Stop run promptly at depletion (60–120 min typical herb batch).',
      ]),
      p('eo-3', 'المرحلة 3: الفصل، التجفيف والتخزين الداكن', 'Phase 3: Florentine Separation & Storage', [
        'جمع الزيت الطافي (أو القاعي كالقرنفل) من الإسينسيير وتجنب الهواء الزائد.',
        'حفظ الماء العطري (Hydrosol) في براميل مظلمة باردة (منتج مزدوج مربح!).',
        'إجراء تحليل GC-MS عند التصدير لتحديد النمط الكيميائي (Chemotype).',
      ], [
        'Decant pure oil cleanly via Florentine separator into dark glass.',
        'Bottle hydrosol floral water cleanly (high-value co-product).',
        'Run GC-MS chemotype profile for commercial/export buyers.',
      ]),
      p('eo-4', 'المرحلة 4: تثمين المتبقيات النباتية المقطرة', 'Phase 4: Spent Biomass Reuse', [
        'تحويل الأعشاب المقطرة المعقمة بالبخار إلى ركيزة فطر أو كمبوست سريع.',
        'تجفيف جزء منها لاستخدامه كوقود للمرجل (يخفض فاتورة الغاز/الحطب 60%).',
        'توثيق المردود (% وزن/وزن) لكل منطقة وموسم جني.',
      ], [
        'Compost steamed herbs or route as clean mulch/mushroom substrate.',
        'Sun-dry woody stems to fuel boiler reducing gas cost ~60%.',
        'Log batch % yield by cultivar, altitude, and harvest date.',
      ]),
    ],
    diagnostics: [
      d('مردود زيت منخفض جداً رغم كثافة العشبة', 'Very low oil yield despite rich aromatic herb', 'هروب البخار عبر فراغات جانبية بالسلة (Channeling) أو وقت جني رطب.', 'Steam channeling along basket walls or wet rainy harvest.', 'ضغط العشبة بتجانس بالحواف ومراعاة الجفاف والتذبيل المسبق.', 'Pack biomass firmly around basket rim; avoid wet harvests.'),
      d('رائحة «مطبوخة» أو محترقة في الزيت والهيدروسول', 'Cooked, burnt, or flat aroma in oil and hydrosol', 'حرارة مكثف عالية (> 40°م) أو ملامسة العشبة للماء المغلي مباشرة.', 'Hot distillate (> 40°C) or scorching inside direct-fire alembic.', 'تقوية ماء التبريد، رفع السلة فوق الماء، واستعمال التقطير بالبخار المنفصل.', 'Boost condenser cooling < 30°C and keep herbs above boiling water.'),
      d('تعكر الزيت وظهور رواسب أو تغير لونه سريعاً', 'Cloudy hazy oil oxidizing fast in bottle', 'وجود قطرات ماء عالقة بالزيت أو تعبئة في عبوات شفافة معرضة للشمس.', 'Trapped moisture droplets or clear glass light exposure.', 'إعادة فصل/تجفيف الزيت وتخزينه في زجاج كهرماني مملوء للحافة.', 'Dry/re-decant clean oil into brim-filled amber glass at cool temps.'),
    ],
    economics: {
      cycleAr: 'دفعات سريعة (2 – 4 ساعات لكل شحنة تقطير)',
      cycleEn: '2–4 hours per distillation batch',
      mainCostDriverAr: 'المادة النباتية والطاقة (غاز/حطب/بخار) وجهاز التقطير Inox',
      mainCostDriverEn: 'Raw aromatic biomass, steam fuel, and SS316L still CAPEX',
      yieldTargetAr: 'سعر 1 لتر زيت نقي يغطي 50–100 كجم نبات + 40–60 لتر هيدروسول',
      yieldTargetEn: 'High-value oil plus 40–60 L hydrosol per distillation batch',
      marginTipAr: 'بيع الهيدروسول الطبيعي (ماء إكليل/خزامى/ورد) يغطي وحده تكاليف الوقود والعمالة.',
      marginTipEn: 'Selling bottled hydrosols alone often covers fuel and labor costs.',
    },
    references: ['ISO 9235 / ISO 3515 Essential Oils Quality Standards', 'FAO Non-Wood Forest Products — Essential Oils Manual'],
  },

  agro_preserves: {
    benchmarks: [
      b('ap-ph', 'حموضة الأمان للمخللات والصلصات', 'Safe Preservation pH Ceiling', 'pH ≤ 4.2 (أمان تام بالبسترة العادية)', 'pH > 4.6 (خطر البوتولينيوم القاتل)', 'pH', 'تجاوز pH 4.6 داخل عبوة مغلقة بدون تعقيم ضغطي خطر سمّي قاتل.', 'pH > 4.6 in sealed jars risks lethal Clostridium botulinum.'),
      b('ap-brix', 'تركيز السكر للمربيات والمركزات', 'Refractometer °Brix Standard', '60° – 65° Brix (مربى) | 28°–30° (معجون)', '< 55° (تعفن بالرف)', '°Brix', 'القياس بالريفراكتوميتر يحسم توقيت إغلاق النار بدقة علمية.', 'Optical refractometer locks exact jam endpoint and shelf life.'),
      b('ap-aw', 'النشاط المائي للتجفيف والمربيات', 'Water Activity (aw)', 'aw < 0.65 (مجففات) | < 0.85 (مربيات)', 'aw > 0.85 بدون حموضة/حرارة', 'aw', 'النشاط المائي يمنع نمو العفن والخمائر بدون مواد حافظة.', 'Low aw halts mold/yeast spoilage naturally with zero preservatives.'),
    ],
    checklist: [
      p('ap-1', 'المرحلة 1: خط التحضير النظيف ومعايرة الأجهزة', 'Phase 1: GMP Line & Instrument Calibration', [
        'تجهيز أدوات Inox 304، مقياس pH معاير، ريفراكتوميتر، وثيرموميتر.',
        'فرز الثمار/الخضار بدقة لاستبعاد أي تلف أو بقع عفن قبل الغسل.',
        'تعقيم البرطمانات الزجاجية والأغطية المعدنية الجديدة بماء مغلي/بخار.',
      ], [
        'Equip SS304 surfaces, calibrated pH meter, refractometer, and probe.',
        'Sort out bruised/moldy produce strictly before washing.',
        'Sanitize glass jars and new twist-off lids with boiling water/steam.',
      ]),
      p('ap-2', 'المرحلة 2: التركيب الدقيق (سكر/بكتين أو ملح/خل)', 'Phase 2: Exact Formulation & Safe Acidity', [
        'المربى: ضبط البكتين وحمض الليمون (pH 3.0–3.4) والطهي حتى 60–65° Brix.',
        'المخللات/الصلصات: حساب الملح بالوزن الكلي (2–3% للمخمر، pH ≤ 4.2 للخل).',
        'استخدام حمام الضغط (121°م) حصراً لأي خضار منخفضة الحموضة (pH > 4.6).',
      ], [
        'Jams: tune pectin + citric acid (pH 3.0–3.4) to 60–65° Brix.',
        'Pickles/sauces: weigh exact salt % (2–3%) and keep pH ≤ 4.2.',
        'Use pressure-canning (121°C) strictly for low-acid foods (pH > 4.6).',
      ]),
      p('ap-3', 'المرحلة 3: التعبئة الساخنة، التفريغ وفحص الغلق', 'Phase 3: Hot-Fill, Headspace & Vacuum Check', [
        'تعبئة دافئة مع ترك فراغ رأسي 5–10 مم ثم الإغلاق الفوري وتنفيذ البسترة.',
        'اختبار انكماش الغطاء (نقرة أمان محكمة) بعد التبريد التام.',
        'الاحتفاظ بعينة مرجعية من كل دفعة (Lot Code) لمراقبة الثبات.',
      ], [
        'Hot-fill with 5–10 mm headspace; cap immediately and pasteurize.',
        'Verify concave vacuum seal button click after cooling.',
        'Retain batch control sample per Lot ID for shelf-life verification.',
      ]),
      p('ap-4', 'المرحلة 4: البطاقة التسويقية وتمديد موسم البيع', 'Phase 4: Labeling & Off-Season Pricing', [
        'طباعة المكونات، الوزن الصافي، تاريخ الإنتاج/الانتهاء، وتوجيهات الحفظ بعد الفتح.',
        'البيع خارج موسم وفرة الثمار الطازجة يضاعف سعر الكيلو الخام.',
        'إدخال التجفيف الشمسي للفائض (طماطم، تين، فلفل، مشمش).',
      ], [
        'Print clean ingredient, net weight, Lot/Expiry, and refrigeration notes.',
        'Sell processed jars off-season to capture 2×–4× raw fruit price.',
        'Pair canning with solar drying of tomatoes, figs, and chilies.',
      ]),
    ],
    diagnostics: [
      d('انتفاخ غطاء البرطمان أو فوران وغازات داخل العبوة', 'Bulging lid, hissing gas, or bubbling ferment inside jar', 'فشل الغلق الحراري، عدم كفاية الحموضة (pH > 4.6)، أو تلوث ما بعد البسترة.', 'Failed vacuum seal, under-acidified pH > 4.6, or post-fill spoilage.', 'التخلص الفوري دون تذوق! ومراجعة وقت البسترة ومقياس pH.', 'Discard unopened (never taste); audit pasteurization time and pH logs.'),
      d('مربى سائل لا يتماسك أو يتبلور بالسكر لاحقاً', 'Runny unset jam or grainy sugar crystallization', 'نقص البكتين/الحمض أو غلي طويل فاق 68° Brix.', 'Low pectin/acid ratio or overcooked beyond 68° Brix.', 'القياس بالريفراكتوميتر عند 62–65° Brix وضبط pH بين 3.0 و3.3.', 'Stop cooking strictly at 62–65° Brix and verify pH 3.0–3.3.'),
      d('عكارة بيضاء أو لزوجة بالمخلل/تليّن الثمار', 'Cloudy slime or mushy softened pickles', 'نقص تركيز الملح (< 2%) أو حرارة تخزين دافئة (> 26°م).', 'Low salt brine (< 2%) or overly warm curing temp (> 26°C).', 'ضبط الملح بالوزن (2.5–3.5%) والتخمير عند 18–22°م في الظل.', 'Weigh salt precisely (2.5–3.5%) and ferment cool at 18–22°C.'),
    ],
    economics: {
      cycleAr: 'دفعات سريعة 1–2 يوم (تحفظ المنتجات لمدة 12–24 شهراً)',
      cycleEn: '1–2 day batches yielding 12–24 mo shelf-stable goods',
      mainCostDriverAr: 'العبوات الزجاجية والأغطية (25–35%) والخام الزراعي الموسمي (40%)',
      mainCostDriverEn: 'Glass jars/lids (25%–35%) and seasonal raw produce (40%)',
      yieldTargetAr: 'رفع القيمة المضافة للخام +200% إلى +350%',
      yieldTargetEn: '+200% to +350% value uplift over raw seasonal crop prices',
      marginTipAr: 'شراء الثمار الناضجة وقت الذروة السعرية المنخفضة يخفض تكلفة الخام للنصف.',
      marginTipEn: 'Procuring ripe surplus at peak harvest cuts raw material cost in half.',
    },
    references: ['FAO Codex Alimentarius (CAC/RCP 1 & Preserved Fruits)', 'USDA Complete Guide to Home & Artisan Canning'],
  },

  feed_pelleting: {
    benchmarks: [
      b('fp-moist', 'رطوبة الحبيبات بعد التبريد العكسي', 'Final Cooled Pellet Moisture', '≤ 12.0% – 12.5%', '> 14.0% (تعفن/أفلاتوكسين)', '%', 'التعبئة الساخنة تسبب تكثف البخار ونمو السموم الفطرية داخل الأكياس.', 'Bagging hot traps condensation triggering mold and mycotoxins.'),
      b('fp-pdi', 'مؤشر متانة الحبيبات (PDI)', 'Pellet Durability Index (PDI)', '≥ 92% – 96%', '< 85% (ناعم ومهدر)', '%', 'التفكك لمسحوق يرفع الفاقد بالمعالف ويخفض الأداء الحيواني.', 'Excess fines waste expensive feed and depress intake.'),
      b('fp-sil', 'حموضة سيلاج الذرة الناجح', 'Maize Silage Fermentation pH', '3.8 – 4.2 (رائحة خل/فاكهة)', '> 4.8 (تعفن كلوستريديا)', 'pH', 'الدك الجيد والتغطية المحكمة يضمنان النزول السريع للحموضة.', 'Tight packing and air-tight sealing guarantee clean lactic drop.'),
    ],
    checklist: [
      p('fp-1', 'المرحلة 1: استلام الخام، الطحن والغربلة', 'Phase 1: Grain Screening, Grinding & Storage', [
        'فحص رطوبة الذرة/الشعير/الصويا (< 13%) وخلوها من العفن والأفلاتوكسين.',
        'وضع مغناطيس قوي قبل المطرقة لإزالة المسامير والحديد وحماية القالب (Die).',
        'ضبط مقاس الغربال حسب النوع (ناعم للدواجن/الأسماك، خشن للمجترات).',
      ], [
        'Check grain moisture < 13% and screen visually/lab for mycotoxins.',
        'Mount magnet trap ahead of hammer mill to protect die/rollers.',
        'Match sieve size (fine for fish/chicks, coarse for ruminants).',
      ]),
      p('fp-2', 'المرحلة 2: الخلط المتجانس والتكييف بالبخار', 'Phase 2: Uniform Mixing & Conditioning', [
        'إضافة المركزات الدقيقة (فيتامينات/أحماض أمينية) في خلط مسبق (Premix).',
        'الخلط حتى تجانس CV < 10% (3–5 دقائق للخلاط الأفقي).',
        'التكييف بالبخار (75–85°م، رطوبة 15–16%) لجلتنة النشا ورفع متانة الحبيبة.',
      ], [
        'Premix vitamins/trace minerals separately before main batch add.',
        'Mix to uniformity CV < 10% (3–5 min horizontal ribbon mixer).',
        'Steam-condition to 75–85°C (15–16% moisture) for gelatinization.',
      ]),
      p('fp-3', 'المرحلة 3: الكبس والتبريد العكسي الإلزامي', 'Phase 3: Extrusion/Pelleting & Cooling', [
        'اختيار نسبة ضغط القالب (Die L:D) المناسبة (دواجن 8:1، أسماك 10:1).',
        'تمرير الحبيبات بمبرد هوائي عكسي للنزول بالحرارة لـ +5°م فوق الجو ورطوبة ≤12.5%.',
        'نخل الناعم (Fines) وإعادة كبسه قبل التعبئة في أكياس محكمة.',
      ], [
        'Match die L:D compression ratio to species formula.',
        'Counter-flow cool pellets down to ≤ 12.5% moisture and ambient +5°C.',
        'Sieve fines back into press before sealing breathable bags.',
      ]),
      p('fp-4', 'المرحلة 4: التخزين الآمن والبدائل المحلية (سيلاج/UMMB)', 'Phase 4: Storage & Farm Byproduct Blocks', [
        'رص الأكياس فوق منصات خشبية (Pallets) بعيداً عن الجدران والرطوبة.',
        'تصنيع قوالب المولاس/اليوريا (UMMB) للمجترات المتأقلمة فقط وحفظها جافة من المطر.',
        'توثيق تكلفة الطن مقارنة بالعلف التجاري الجاهز.',
      ], [
        'Stack bags on pallets off floors/walls in cool dry stores.',
        'Formulate rain-proof UMMB blocks strictly for adapted ruminants.',
        'Benchmark DIY cost per ton against commercial mill quotes.',
      ]),
    ],
    diagnostics: [
      d('تفتت الحبيبات إلى مسحوق ناعم داخل الكيس', 'Crumbly pellets breaking into dust/fines', 'نقص الرطوبة/البخار قبل الكبس، طحن خشن جداً، أو تآكل القالب.', 'Low conditioning moisture, coarse grind, or worn die holes.', 'رفع التكييف البخاري إلى 16% رطوبة أو إضافة مولاس/بنتونيت رابط (1.5%).', 'Boost steam conditioning to 16% or add 1.5% molasses/bentonite binder.'),
      d('تعفن وتكتل ساخن داخل الأكياس بعد أيام من الكبس', 'Moldy hot caked clumps inside bagged pellets', 'تعبئة الحبيبات دافئة قبل تمام التبريد وخفض الرطوبة لـ ≤ 12.5%.', 'Bagged hot before moisture dropped below 12.5%.', 'تركيب/توسيع المبرد العكسي والتأكد من حرارة الكيس قبل الإغلاق.', 'Extend cooling dwell time until pellets read ambient +5°C dry.'),
      d('تعفن أسود ورائحة زبدة فاسدة/نشادر بالسيلاج', 'Black slimy rancid ammonia odor in maize silage', 'دخول هواء بسبب ضعف الدك أو تمزق الغطاء البلاستيكي أو رطوبة > 72%.', 'Air leaks from poor compaction, torn plastic, or overly wet chop.', 'زيادة ضغط الدك بالجرار وإصلاح الشقوق فوراً والتغطية بأكياس رملية.', 'Re-seal tears airtight immediately and discard rotten spoiled pockets.'),
    ],
    economics: {
      cycleAr: 'إنتاج يومي مستمر (0.5 – 5 طن/ساعة حسب سعة المكبس)',
      cycleEn: 'Continuous production (0.5–5 t/hr by pellet mill scale)',
      mainCostDriverAr: 'الخامات الحبوبية والبروتينية (85–90% من سعر الطن)',
      mainCostDriverEn: 'Raw grains and protein meals (85%–90% of ton cost)',
      yieldTargetAr: 'توفير 15% – 25% مقارنة بشراء الأعلاف المصنعة الجاهزة',
      yieldTargetEn: '15%–25% cost savings versus buying commercial sacked feeds',
      marginTipAr: 'استغلال مخلفات المطاحن وكسبة البذور والأزولا يضاعف الجدوى الاقتصادية.',
      marginTipEn: 'Blending local bran, oilseed cake, and Azolla boosts margins further.',
    },
    references: ['FAO Feed Manufacturing Technology & UMMB Manuals', 'NRC Animal Feed Quality & Mycotoxin Standards'],
  },

  bee_products: {
    benchmarks: [
      b('bp-pol', 'رطوبة تجفيف حبوب اللقاح', 'Bee Pollen Drying Moisture', '6% – 8% (تجفيف ≤ 40°م)', '> 10% (تعفن سريع)', '%', 'الحرارة فوق 42°م تدمر الإنزيمات والفيتامينات ومضادات الأكسدة.', 'Drying > 42°C denatures enzymes, vitamins, and floral aroma.'),
      b('bp-rj', 'حفظ الغذاء الملكي الطازج', 'Royal Jelly Cold Chain', '-18°م (تجميد) | 2–4°م (توزيع)', '> 10°م (تفكك سريع)', '°C', 'شديد الحساسية للضوء والحرارة والأكسجين؛ يُحفظ بزجاج كهرماني.', 'Ultra-sensitive to light/heat; pack in chilled dark glass.'),
      b('bp-prop', 'نسبة استخلاص البروبوليس النقي', 'Propolis Tincture Ratio', '20% – 30% (في كحول غذائي 70–96% أو جليكول)', 'تسخين فوق 50°م', '% وزن/حجم', 'يبرد الخام أولاً في الفريزر لتسهيل طحنه بدون التصاق.', 'Freeze raw propolis before grinding to prevent clumping.'),
    ],
    checklist: [
      p('bp-1', 'المرحلة 1: تركيب مصائد اللقاح وشباك العكبر', 'Phase 1: Pollen Traps & Propolis Grids', [
        'تركيب مصائد اللقاح لمدة متقطعة (يومين تشغيل/يومين راحة) لعدم تجويع الحضنة.',
        'وضع شباك العكبر البلاستيكية أعلى الإطارات لتحفيز النحل على سد الفتحات.',
        'تحديد مناطق جمع بعيدة عن رش المبيدات الزراعية.',
      ], [
        'Run pollen traps intermittently so brood nutrition never crashes.',
        'Lay food-grade propolis mats over top bars to stimulate collection.',
        'Site hives far from pesticide-sprayed monocultures.',
      ]),
      p('bp-2', 'المرحلة 2: الجمع النظيف، التجفيف والتبريد', 'Phase 2: Hygienic Harvest & Cold Preservation', [
        'تفريغ مصائد حبوب اللقاح كل 24 ساعة صيفاً وتجفيفها بهواء دافئ ≤ 40°م.',
        'جمع الغذاء الملكي بعد 68–72 ساعة من التطعيم داخل غرفة نظيفة مبردة.',
        'فحص العكبر لاستبعاد الشمع وبقايا النحل ثم تجميده للتنظيف والطحن.',
      ], [
        'Empty pollen traps daily; gently dry with moving air ≤ 40°C.',
        'Harvest royal jelly at 68–72h post-grafting under cool clean conditions.',
        'Sort debris from propolis, freeze brittle, and grind cleanly.',
      ]),
      p('bp-3', 'المرحلة 3: تنقية شمع النحل والتجهيز الدقيق', 'Phase 3: Beeswax Refining & Processing', [
        'إذابة قشور الشمع بحمام مائي دافئ أو مصهر شمسي (ممنوع اللهب المباشر!).',
        'الترشيح عبر قماش ناعم وإبعاد الحديد والنحاس (يسود لون الشمع).',
        'تخصيص الشمع النظيف لأساسات الخلايا أو الكريمات والمرطبات الطبيعية.',
      ], [
        'Melt cappings gently in solar melter or stainless water-bath (never open flame).',
        'Filter through fine mesh; avoid iron/copper pots that darken wax.',
        'Channel pure yellow wax to foundation sheets or natural balms.',
      ]),
      p('bp-4', 'المرحلة 4: التعبئة الفاخرة والبطاقة العلمية', 'Phase 4: Amber Packaging & Origin Labeling', [
        'تعبئة البروبوليس والغذاء الملكي بعبوات زجاجية داكنة مع تحديد ظروف الحفظ.',
        'تركيب خلايا تجميد/تبريد صغيرة لدعم البيع المباشر للصيدليات والعطارين.',
        'الدمج مع خلطات العسل (عسل + لقاح + غذاء ملكي + عكبر) لرفع سعر العبوة.',
      ], [
        'Pack tinctures/royal jelly in UV-amber glass with storage label.',
        'Keep small cold-chain freezer for pharmacy/retail supply.',
        'Craft value-added blends (honey + pollen + royal jelly + propolis).',
      ]),
    ],
    diagnostics: [
      d('تعفن أخضر أو أسود على حبوب اللقاح داخل البرطمان', 'Moldy green/black growth on bottled bee pollen', 'تعبئة اللقاح رطباً (> 10%) أو تركه بالمصيدة تحت المطر/الندى.', 'Bottled moist (> 10%) or wet condensation inside trap.', 'تفريغ يومي للمصائد وتجفيف ≤ 40°م حتى قرمشة خفيفة (6–8%).', 'Empty daily and dry ≤ 40°C until crisp 6–8% moisture.'),
      d('اسمرار وفقدان طعم الغذاء الملكي الحامض المميز', 'Darkened color and lost sharp flavor in royal jelly', 'ترك الغذاء الملكي خارج الثلاجة (> 10°م) أو تعرضه للهواء والضوء.', 'Heat (> 10°C), UV light, or oxygen exposure degrading 10-HDA.', 'النقل المباشر للمبرد (2–4°م) والتجميد (-18°م) بعبوة داكنة محكمة.', 'Transfer straight to 2–4°C / -18°C freezer in amber glass.'),
      d('شمع نحل رمادي غامق هش أو سيء الرائحة', 'Dark grey brittle wax with burnt or sour odor', 'استخدام أواني حديد/نحاس أو غليان مباشر أعلى من 85°م.', 'Iron/copper pot reaction or overheating > 85°C.', 'استخدام أواني ستانلس أو ألمنيوم بحمام مائي لا يتعدى 75°م.', 'Use stainless vessels in gentle water bath below 75°C.'),
    ],
    economics: {
      cycleAr: 'موسم متواصل بالتوازي مع تربية النحل (ربيع – خريف)',
      cycleEn: 'Parallel harvest across spring–autumn beekeeping season',
      mainCostDriverAr: 'التجهيز الأولي للمصائد، المجفف، ومعدات التبريد',
      mainCostDriverEn: 'Pollen traps, gentle dehydrator, and compact freezer',
      yieldTargetAr: '2–5 كجم لقاح + 150–300 جم عكبر/خلية سنوياً',
      yieldTargetEn: '2–5 kg pollen + 150–300 g propolis per strong hive/yr',
      marginTipAr: 'منتجات النحل الثانوية ترفع ربح الخلية بنسبة +80% إلى +150% فوق العسل وحده.',
      marginTipEn: 'Secondary hive products lift per-hive profit +80%–150% over honey alone.',
    },
    references: ['FAO Value-Added Products from Beekeeping (Bulletin 124)', 'IHC Pollen, Propolis & Royal Jelly Standards'],
  },

  date_palm_processing: {
    benchmarks: [
      b('dp-moist', 'رطوبة التمور القياسية (دقلة نور)', 'Date Moisture Content', '18% – 22% (طري/نصف جاف)', '> 26% (تخمر وعفن)', '%', 'الرطوبة الصحيحة مع التبريد تحفظ التمر 12+ شهراً بلا حشرات.', 'Target moisture + cold storage secures 12+ mo insect-free life.'),
      b('dp-brix', 'تركيز دبس التمر (الرب)', 'Date Syrup (Dibs) °Brix', '70° – 75° Brix', '< 65° (تخمر فطري)', '°Brix', 'التركيز بالتبخير المنخفض الضغط يحافظ على اللون الكهرماني الفاتح.', 'Vacuum/gentle evaporation prevents scorched dark bitterness.'),
      b('dp-cold', 'حرارة التخزين البارد لقتل السوس', 'Cold Storage / Freeze Disinfestation', '0 – 4°م (حفظ) | -18°م / 48س (مكافحة)', '> 15°م (انتشار سوس التمر)', '°C', 'التجميد الصدمي بديل عضوي آمن عن التبخير الكيميائي.', 'Shock freezing replaces chemical fumigation organically.'),
    ],
    checklist: [
      p('dp-1', 'المرحلة 1: الفرز والتدريج ومكافحة حشرة التمر', 'Phase 1: Grading & Non-Chemical Disinfestation', [
        'الفرز إلى درجات (A فاخر، B تجاري، C للتحويل الغذائي والدبس/العجينة).',
        'المعالجة الحرارية/التجميد (-18°م 48 ساعة) لقتل بيوض دودة التمر بأمان.',
        'الغسل السريع بالرذاذ والتجفيف بالهواء الدافئ (ممنوع النقع الطويل!).',
      ], [
        'Grade strictly: A (whole table), B (retail), C (syrup/paste/vinegar).',
        'Disinfest organically via 48h freeze (-18°C) or controlled heat.',
        'Spray-wash briefly and air-dry immediately (never soak dates).',
      ]),
      p('dp-2', 'المرحلة 2: خطوط التحويل (دبس، عجينة، سكر، خل)', 'Phase 2: Value-Add Processing Lines', [
        'الدبس: الاستخلاص بماء ساخن (65–75°م)، الترشيح الدقيق، والتركيز لـ 72° Brix.',
        'العجينة (الغرس): نزع النوى والفرم الناعم بالبخار اللطيف والتفريغ الهوائي.',
        'الخل الطبيعي: تخمير كحولي أولاً ثم تحويله لخل التمر (pH ≤ 3.5).',
      ], [
        'Syrup: extract 65–75°C, filter clear, concentrate gently to 72° Brix.',
        'Paste: pit, lightly steam-soften, mince, and vacuum-pack.',
        'Date vinegar: two-stage yeast then acetic ferment to pH ≤ 3.5.',
      ]),
      p('dp-3', 'المرحلة 3: التعبئة الواقية من الرطوبة والحشرات', 'Phase 3: Moisture-Barrier Packaging', [
        'تعبئة التمر بعلب محكمة الإغلاق وحفظ المخزون في غرف مبردة (0–4°م).',
        'فحص عينات دوري للرطوبة و°Brix وخلوها من السكر المتبلور/الخميرة.',
        'الالتزام بسجلات التتبع والمنطقة الجغرافية (الصحراء/الواحات).',
      ], [
        'Pack in insect-proof moisture barriers held at 0–4°C.',
        'Test Brix, water activity, and visual mold per production lot.',
        'Highlight regional oasis provenance for export branding.',
      ]),
      p('dp-4', 'المرحلة 4: تثمين النوى وتفل التمر (صفر هدر)', 'Phase 4: Pit Coffee & Pomace Valorization', [
        'غسل وتجفيف وتحميص نوى التمر لإنتاج «قهوة النوى» أو طحنها كعلف.',
        'تحويل التفل المتبقي من الدبس لعلف مركز للأغنام والإبل أو وسط تخمير.',
        'توثيق العائد المجمع من الكيلو الواحد عبر كل خط تصنيع.',
      ], [
        'Roast and mill clean date pits into caffeine-free pit coffee or meal.',
        'Route syrup press-cake directly to camel/sheep feed rations.',
        'Sum total revenue recovered per 100 kg raw date processed.',
      ]),
    ],
    diagnostics: [
      d('تخمّر ورغوة حامضية وظهور رائحة كحول بالتمور/الدبس', 'Sour fermented alcohol odor in dates or syrup', 'رطوبة تمر > 25% أو تركيز دبس < 65° Brix وتخزين دافئ.', 'Date moisture > 25% or syrup < 65° Brix stored warm.', 'خفض الرطوبة بالتجفيف، تركيز الدبس لـ 72° Brix، وتبريد المخزن لـ 0–4°م.', 'Dry dates to 18–22%, concentrate syrup to 72° Brix, store chilled.'),
      d('ظهور خيوط وفضلات يرقات داخل العلب بعد أسابيع', 'Webbing and tiny larval frass inside boxed dates', 'غياب التجميد الصدمي أو التغطية ضد فراشة التمر في المخزن.', 'Skipped disinfestation or unsealed storage against date moth.', 'تجميد صدمي -18°م لمدة 48 ساعة واستعمال شباك حشرات ناعمة وغلق محكم.', 'Apply -18°C 48h shock freeze and upgrade sealed packaging.'),
      d('تبلور السكر على السطح وتصلب التمر أو الدبس', 'White crusty sugar crystals on surface (sugaring)', 'تقلب حرارة المخزن أو تخزين شديد الجفاف لفترات طويلة.', 'Wide temperature swings driving surface sucrose crystallization.', 'تثبيت حرارة الغرفة عند 2–4°م ورطوبة 65–70% وتعبئة محكمة.', 'Hold steady 2–4°C, 65–70% RH inside vapor-tight packs.'),
    ],
    economics: {
      cycleAr: 'موسم جني خريفي وتصنيع/توزيع على مدار 12 شهراً',
      cycleEn: 'Autumn harvest supporting year-round processing & export',
      mainCostDriverAr: 'التمور الخام (55–65%)، غرف التبريد والعبوات الفاخرة',
      mainCostDriverEn: 'Raw dates (55%–65%), cold storage, and export packaging',
      yieldTargetAr: 'تحويل تمور الدرجة C (رخيصة) إلى دبس وعجينة وخل يرفع قيمتها 3×–4×',
      yieldTargetEn: 'Converting C-grade dates to syrup/paste/vinegar boosts value 3×–4×',
      marginTipAr: 'قهوة نوى التمر والتمور المحشوة بالمكسرات تحقق أعلى هامش ربح تصديري.',
      marginTipEn: 'Roasted date-pit coffee and stuffed gift dates command luxury margins.',
    },
    references: ['FAO Date Palm Cultivation & Processing Manual (Bulletin 156)', 'ITDAS — تقنيات حفظ وتحويل التمور بالصحراء الجزائرية'],
  },

  botanical_perfumery: {
    benchmarks: [
      b('pf-conc', 'تركيز الزيوت العطرية (EdP / EdT / Oil)', 'Fragrance Oil Dilution Tiers', 'EdT 8–12% | EdP 15–20% | عطر زيتي 20–30%', 'تجاوز حدود الأمان IFRA على الجلد', '%', 'الالتزام بحدود IFRA لكل زيت أساسي يمنع التحسس الجلدي والسمية الضوئية.', 'Adhering to IFRA dermal limits avoids skin burns and photosensitivity.'),
      b('pf-mac', 'مدة التعتيق والتبريد (Maceration & Chill)', 'Maceration & Cold Filtration', '4 – 8 أسابيع بالظلام | تبريد 0–4°م ثم ترشيح', 'تعبئة فورية بدون تعتيق (رائحة كحولية)', 'أسابيع', 'التعتيق البارد يمزج القاعدة والقلب والقمة ويصفّي الشموع العكرة.', 'Maceration marries accords; chill-filtering clears waxy haze.'),
      b('pf-eth', 'نقاء الكحول العطري', 'Perfumer’s Alcohol Purity', 'إيثانول نباتي نقي 96% غير مغير الرائحة', 'كحول طبي 70% أو ميثانول سام', '% ABV', 'الماء الزائد يسبب عكارة وعدم ذوبان الزيوت الثقيلة والراتنجات.', 'Excess water clouds fragrances and refuses resinoids.'),
    ],
    checklist: [
      p('pf-1', 'المرحلة 1: هرم العطر والالتزام بمعايير IFRA', 'Phase 1: Accord Pyramid & IFRA Compliance', [
        'توازن الهرم العطري: نوتات قمة (20%)، قلب (35%)، وقاعدة مثبتة (45%).',
        'مراجعة حدود IFRA لكل مركب (خصوصاً الحمضيات الحساسة للشمس).',
        'الوزن بدقة 0.01 جم على ميزان مخبري وتوثيق كل معادلة برقم نسخة.',
      ], [
        'Balance Top (20%), Heart (35%), and Base fixative (45%) accords.',
        'Cross-check IFRA maximum dermal limits per essential oil/absolute.',
        'Weigh strictly to 0.01 g accuracy and version-log every formula.',
      ]),
      p('pf-2', 'المرحلة 2: النقع والتعتيق (Maceration) البارد', 'Phase 2: Blending & Dark Maceration', [
        'خلط المركز العطري أولاً ثم إضافة الكحول النباتي 96% تدريجياً.',
        'ترك المزيج في زجاجات داكنة محكمة بمكان بارد مظلم 4–8 أسابيع.',
        'تثبيت العطور الزيتية بزيت الجوجوبا أو MCT النقي لمنع التزنخ.',
      ], [
        'Blend concentrate first, then incorporate 96% perfumer ethanol.',
        'Rest sealed dark glass in cool darkness for 4–8 weeks.',
        'Use oxidation-stable Jojoba/MCT carriers for oil-based roll-ons.',
      ]),
      p('pf-3', 'المرحلة 3: التبريد والترشيح الدقيق (Winterization)', 'Phase 3: Chill-Filtering & Clarity QC', [
        'تبريد العطر إلى 0–4°م لمدة 24–48 ساعة لترسيب الشموع والراتنجات.',
        'الترشيح بورق ترشيح مختبري أو فلتر 1 ميكرون للحصول على صفاء كريستالي.',
        'اختبار ثبات الرائحة على شريط ورقي (Blotter) عبر 0–2–8–24 ساعة.',
      ], [
        'Chill-hold at 0–4°C for 24–48h to precipitate natural waxes.',
        'Pass through 1 µm filter paper for crystal clarity.',
        'Evaluate sillage and dry-down on blotter strips across 24h.',
      ]),
      p('pf-4', 'المرحلة 4: التعبئة الفاخرة وملف الأمان', 'Phase 4: Crimping & Retail Presentation', [
        'التعبئة بأدوات زجاجية/ستانلس مع تغليف يحجب الأشعة فوق البنفسجية.',
        'طباعة المكونات والمواد المسببة للحساسية (Allergens) وتاريخ الدفعة.',
        'تسعير العلامة الخاصة بتغطية هامش توزيع التجزئة (3×–5× كلفة الخام).',
      ], [
        'Bottle in UV-safe glass using stainless/glass transfer equipment.',
        'Declare INCI ingredients, allergens, and Batch ID on carton.',
        'Price retail tier at 3×–5× COGS to protect distributor margin.',
      ]),
    ],
    diagnostics: [
      d('تعكر ضبابي بالعطر فور إضافة الكحول أو بالتخزين البارد', 'Cloudy hazy turbidity after dilution or cold storage', 'استخدام كحول < 95% أو ترسب شموع طبيعية من الزيوت والراتنجات.', 'Low-proof ethanol (< 95%) or natural wax/resin precipitation.', 'استعمال إيثانول 96%، التبريد لـ 0°م 48 ساعة، والترشيح الدقيق.', 'Use 96% ethanol, cold-crash 48h at 0°C, and fine-filter.'),
      d('رائحة كحول حادة وسرعة تبخر العطر خلال أقل من ساعة', 'Sharp alcohol sting and fragrance vanishing inside 1h', 'تخطي فترة التعتيق أو ضعف نسبة نوتات القاعدة المثبتة.', 'Skipped maceration window or insufficient base fixatives.', 'إضافة مثبتات طبيعية (لبان، خشب الصندل، عنبر نباتي، فيتيفر) وتعتيق 6 أسابيع.', 'Reinforce base fixatives (benzoin, vetiver, sandalwood) and rest 6 wks.'),
      d('تهيج جلدي أو بقع بنية بعد التعرض للشمس', 'Skin redness or phototoxic dark spots after sun exposure', 'ارتفاع تركيز زيوت حمضيات مضغوطة بارداً (برغموت/ليمون) فوق حد IFRA.', 'Cold-pressed citrus bergapten phototoxicity exceeding IFRA limits.', 'استبدالها بزيوت خالية من الفوروكومارين (FCF) أو الالتزام بالحد الآمن.', 'Swap to FCF (bergapten-free) citrus oils and obey IFRA caps.'),
    ],
    economics: {
      cycleAr: '4 – 8 أسابيع تعتيق لكل دفعة (صلاحية 3+ سنوات)',
      cycleEn: '4–8 week maceration per batch (3+ yr shelf life)',
      mainCostDriverAr: 'الزيوت العطرية النقية والأبسولوت (40–55%) والزجاجة والعلبة (30%)',
      mainCostDriverEn: 'Pure essential oils/absolutes (40%–55%) and packaging (30%)',
      yieldTargetAr: 'هامش ربح مرتفع جداً (3× – 5× كلفة الإنتاج) بالعلامة الخاصة',
      yieldTargetEn: 'High-margin brand positioning (3×–5× raw COGS)',
      marginTipAr: 'خط العطور الزيتية المركزة (Roll-on/Attar) يتجاوز تكلفة الكحول ويُصدّر بسهولة.',
      marginTipEn: 'Alcohol-free botanical attar/roll-on oils ship easily with top margins.',
    },
    references: ['IFRA Standards (International Fragrance Association)', 'ISO 9235 Natural Aromatic Raw Materials'],
  },

  natural_soap_cosmetics: {
    benchmarks: [
      b('ns-sf', 'نسبة الدهن الفائض (Superfat) في الصابون', 'Cold-Process Superfat Range', '5% – 8% (ترطيب لطيف)', '< 2% (قاسٍ/حارق) أو > 12% (تزنخ)', '%', 'الحساب الدقيق لقيمة التصبن (SAP) بالوزن الجاف إلزامي في كل وصفة.', 'Strict SAP-value weight math is mandatory on every oil recipe.'),
      b('ns-cure', 'مدة التعتيق والتصلب وتوازن pH', 'Curing Time & Safe Final pH', '4 – 6 أسابيع | pH 8.5 – 9.8', 'pH > 10.5 (هيدروكسيد غير متفاعل)', 'أسابيع / pH', 'الصابون الطازج يحتوي بقايا قلوية غير ناضجة قبل اكتمال التعتيق.', 'Fresh soap stays alkaline until full 4–6 week cure completes.'),
      b('ns-temp', 'حرارة خلط الزيوت والمحلول القلوي', 'Lye / Oil Mixing Temp', '35 – 48°م (تفاعل هادئ)', '> 65°م (انفصال/بركانية)', '°C', 'تبريد محلول الصودا الكاوية قبل الخلط يحمي الزيوت والأعشاب الحساسة.', 'Cooling lye solution preserves delicate botanical oils and clays.'),
    ],
    checklist: [
      p('ns-1', 'المرحلة 1: السلامة الكيميائية وحساب التصبن (SAP)', 'Phase 1: PPE Safety & SAP Formulation', [
        'ارتداء نظارة واقية، قفازات نتريل، وكمامة في مكان جيد التهوية.',
        'حساب وزن NaOH (صلب) أو KOH (سائل) باستخدام حاسبة التصبن بدقة 0.1 جم.',
        'إضافة الصودا الكاوية فوق الماء المقطر البارد ببطء (ممنوع العكس!).',
      ], [
        'Wear goggles, nitrile gloves, and mask in ventilated workspace.',
        'Compute NaOH (bars) / KOH (liquid) strictly via SAP table.',
        'Always pour lye into cold distilled water — NEVER water into lye.',
      ]),
      p('ns-2', 'المرحلة 2: الخلط (Trace) وإضافة الأعشاب والعطور', 'Phase 2: Emulsification to Trace & Molding', [
        'خلط الزيوت (زيتون/جوز هند/شيا/لوز) مع المحلول القلوي عند 38–45°م.',
        'الخفق حتى مرحلة الأثر (Light Trace) ثم إضافة الطين أو الزيوت العطرية الآمنة.',
        'الصب بقوالب السيليكون وتغطيتها 24–48 ساعة لاكتمال التصبن ثم التقطيع.',
      ], [
        'Blend oils + cooled lye at 38–45°C until light trace forms.',
        'Fold in cosmetic clays, oat, or IFRA-safe essential oils gently.',
        'Pour into silicone molds, insulate 24–48h, unmold and slice.',
      ]),
      p('ns-3', 'المرحلة 3: التعتيق الهوائي وفحص الأمان', 'Phase 3: 4–6 Week Rack Cure & pH Test', [
        'ترتيب القوالب على رفوف خشبية/شبكية متباعدة بمكان جاف مظلم 4–6 أسابيع.',
        'قياس وزن التبخر وفحص pH قبل التسويق (8.5–9.8 طبيعي للصابون الصلب).',
        'استعمال مضادات أكسدة طبيعية (فيتامين E/روزماري) لإطالة مدة الحفظ.',
      ], [
        'Space bars on airy racks in cool dark room for 4–6 weeks.',
        'Confirm weight stabilization and pH 8.5–9.8 before wrapping.',
        'Include natural vitamin E / rosemary oleoresin against rancidity.',
      ]),
      p('ns-4', 'المرحلة 4: التغليف المستدام وشروط الكريمات', 'Phase 4: Labeling & Cosmetic Emulsion Hygiene', [
        'طباعة قائمة المكونات INCI والوزن وتاريخ الإنتاج والتحذيرات.',
        'للكريمات المائية: إلزامية استخدام مادة حافظة طبيعية معتمدة ومضاد أكسدة.',
        'بيع الصابون الطبيعي كمنتج علاجي/تجميلي فاخر (زيت زيتون، غار، حليب ماعز/إبل).',
      ], [
        'Print full INCI ingredients, net weight, Lot Code, and safety notes.',
        'For water-based lotions/creams, include broad-spectrum preservative.',
        'Position artisan bars (olive/laurel/camel milk) at premium retail tiers.',
      ]),
    ],
    diagnostics: [
      d('بقع برتقالية زيتية متزنخة (DOS) على سطح الصابون', 'Dreaded Orange Spots (DOS) oozing rancid oil', 'زيادة نسبة الزيوت غير المشبعة، ماء صنبور غني بالمعادن، أو رطوبة تخزين.', 'Oxidized fragile oils, hard tap water metals, or damp storage.', 'استخدام ماء مقطر فقط، خفض الزيوت سريعة التأكسد، وإضافة فيتامين E.', 'Use distilled water, limit linoleic oils, add vitamin E/rosemary extract.'),
      d('تفتت وتشقق الصابون عند التقطيع أو جفاف حاد بالجلد', 'Brittle crumbly soap bars burning dry skin', 'حساب NaOH خاطئ (زيادة قلوية) أو تأخر التقطيع بعد التصلب.', 'Over-counted NaOH excess or cutting too late.', 'إعادة التحقق بحاسبة SAP قبل كل وصفة وعدم استعمال دفعة pH > 10.5.', 'Re-check SAP calculator strictly; rebatch or discard lye-heavy bars.'),
      d('انفصال طبقي بين الزيت والماء أثناء الخفق أو في الكريم', 'Oil/water separation in soap batter or lotion jar', 'فارق حراري كبير، خلط غير كافٍ للوصول للأثر، أو خلل المستحلب.', 'Thermal mismatch, under-mixing before trace, or weak emulsifier.', 'توحيد حرارة الطورين، استخدام خلاط غاطس للتجانس، وضبط نسبة المستحلب.', 'Match both phase temps closely and stick-blend cleanly to emulsion.'),
    ],
    economics: {
      cycleAr: 'يوم تصنيع + 4 إلى 6 أسابيع تعتيق للصابون الصلب',
      cycleEn: '1-day pour + 4–6 weeks curing cycle',
      mainCostDriverAr: 'الزيوت النباتية النقية (55–65%) والزيوت العطرية والتغليف (25%)',
      mainCostDriverEn: 'Carrier oils/butters (55%–65%), essential oils & wrap (25%)',
      yieldTargetAr: 'هامش ربح مرتفع (+200% إلى +350%) بالعلامات المحلية والهدايا',
      yieldTargetEn: '+200%–350% gross uplift selling artisan skincare direct',
      marginTipAr: 'استخدام زيت الزيتون المحلي وحليب الماعز/الإبل أو الطين الأخضر يصنع ميزة تنافسية فريدة.',
      marginTipEn: 'Local olive oil, camel/goat milk, and mineral clays differentiate instantly.',
    },
    references: ['ISO 22716 Cosmetics Good Manufacturing Practices (GMP)', 'IFRA Safe Essential Oil Usage in Leave-on/Wash-off Products'],
  },

  cold_oil_seeds: {
    benchmarks: [
      b('co-moist', 'رطوبة البذور المثالية قبل العصر', 'Pre-Press Seed Moisture', '6.0% – 8.0%', '< 4.5% (انخفاض مردود) أو > 9.5% (عجينة)', '%', 'ضبط الرطوبة يرفع المردود 20–30% ويحمي العمود الحلزوني.', 'Optimal 6–8% moisture maximizes screw-press yield & protects shaft.'),
      b('co-temp', 'حرارة خروج الزيت في العصر البارد', 'Cold-Press Exit Oil Temp', '< 40°م – 45°م', '> 55°م (أكسدة وفقد فيتامينات)', '°C', 'الاحتفاظ بالحرارة تحت 42°م يضمن تسمية «بكر معصور على البارد».', 'Keeping oil below 42°C preserves vitamin E, lignans, and aroma.'),
      b('co-yield', 'مردود الزيت حسب نوع البذرة', 'Seed Oil Extraction Yield', 'سمسم 42–48% | حبة سوداء 25–32% | كتان 30–35%', '< 18% (بذور رطبة/معصرة باردة)', '% وزن/وزن', 'المتبقي (الكسبة) يحتفظ بـ 30–40% بروتين ويُباع كعلف فاخر.', 'Presscake retains 30–40% protein as valuable livestock feed.'),
    ],
    checklist: [
      p('co-1', 'المرحلة 1: تنظيف، غربلة وتجفيف البذور', 'Phase 1: Seed Cleaning, Magnet & Moisture Control', [
        'غربلة البذور لإزالة الحصى والغبار وتمريرها بمغناطيس (حصوة واحدة تكسر العمود!).',
        'فحص الرطوبة وضبطها عند 6–8% (تجفيف لطيف < 45°م إن كانت رطبة).',
        'استبعاد أي بذور متعفنة أو ذات رائحة تزنخ قبل التشغيل.',
      ], [
        'Sieve out grit/stones and pass over magnet (prevents screw breakage).',
        'Adjust seed moisture to 6–8% strictly prior to feeding hopper.',
        'Reject moldy or rancid lots before starting press.',
      ]),
      p('co-2', 'المرحلة 2: تسخين الفوهة وتشغيل المعصرة الحلزونية', 'Phase 2: Cold-Press Operation & Nozzle Tuning', [
        'تسخين فوهة المعصرة مبدئياً (60–70°م) لتفادي الحشر ثم إغلاق السخان أثناء الجري.',
        'مراقبة تيار المحرك وخروج الكسبة كشرائح رقيقة متماسكة ليست عجينة.',
        'قياس حرارة الزيت الخارج للتأكد من بقائه دون 42°م.',
      ], [
        'Pre-warm nozzle briefly at startup, then rely on gentle friction heat.',
        'Tune nozzle gap so dry presscake extrudes in crisp flakes/pellets.',
        'Check exit oil temp stays below 42°C throughout run.',
      ]),
      p('co-3', 'المرحلة 3: الترسيب الطبيعي أو الترشيح البارد', 'Phase 3: Settling & Fine Filtration', [
        'ترك الزيت ليرسب طبيعياً في خزانات ستانلس 48–72 ساعة بالظلام.',
        'أو استخدام مرشح قماشي/صفائحي لإزالة الشوائب العالقة (تسرع التزنخ).',
        'فحص رقم البيروكسيد والحموضة الحرة قبل التعبئة.',
      ], [
        'Gravity-settle raw oil 48–72h in cool dark SS tanks.',
        'Optionally plate-filter clear to remove moisture/meal solids.',
        'Check peroxide value and acidity for export/retail quality.',
      ]),
      p('co-4', 'المرحلة 4: التعبئة الداكنة وتثمين الكسبة', 'Phase 4: Dark Glass Packing & Presscake Sale', [
        'التعبئة بعبوات زجاج داكن مع فراغ رأسي صغير (أو نيتروجين لزيوت الكتان الحساسة).',
        'تعبئة وبيع الكسبة الغنية بالبروتين لمزارع الأبقار والأغنام والدواجن.',
        'تحويل زيت الخروع أو الجوجوبا أو الأركان للتطبيقات التجميلية الفاخرة.',
      ], [
        'Bottle in UV-dark glass (flush flax oil with N₂; keep chilled).',
        'Sell protein-rich presscake immediately to local livestock farms.',
        'Route cosmetic oils (argan, castor, prickly pear) to beauty lines.',
      ]),
    ],
    diagnostics: [
      d('توقف المعصرة وحشر العجينة بالعمود أو خروج زيت عكر جداً', 'Press jamming or oily muddy paste exiting nozzle', 'رطوبة بذور مرتفعة (> 9.5%) أو فوهة ضيقة جداً.', 'Over-moist seed (> 9.5%) or nozzle clearance too tight.', 'إيقاف الآلة، تفكيك الفوهة، وتجفيف البذور إلى 6–8% قبل الاستئناف.', 'Clear nozzle, pre-dry seed down to 6–8%, reopen gap slightly.'),
      d('زيت مرّ أو سريع التزنخ خلال أسابيع قليلة', 'Bitter oil turning rancid inside weeks', 'حرارة عصر > 55°م أو عدم ترسيب/ترشيح رواسب البذور أو ضوء شفاف.', 'Overheated press (> 55°C), unfiltered cake sludge, or clear glass.', 'خفض حرارة العصر، الترشيح الجيد، وتعبئة في زجاج كهرماني بارد.', 'Stay ≤ 42°C, filter clear, bottle cold in dark amber glass.'),
      d('هبوط حاد بمردود الزيت وخروج كسبة دهنية رطبة', 'Sharp oil yield drop with greasy oily presscake', 'تآكل حلقات العمود الحلزوني أو بذور جافة جداً (< 4.5%).', 'Worn screw shaft flights or over-dried brittle seeds.', 'فحص خلوص العمود وترطيب البذور الجافة برذاذ خفيف قبل العصر بـ 12 ساعة.', 'Inspect worm wear; lightly temper dry seeds 12h before pressing.'),
    ],
    economics: {
      cycleAr: 'إنتاج يومي فوري (10 – 100 كجم بذور/ساعة للوحدات المتوسطة)',
      cycleEn: 'Instant daily runs (10–100 kg seed/hr)',
      mainCostDriverAr: 'شراء البذور الخام (75–85% من التكلفة الإجمالية)',
      mainCostDriverEn: 'Raw oilseeds account for 75%–85% of cost',
      yieldTargetAr: 'بيع الزيت + الكسبة يغطي الكلفة ويوفر هامش ربح +45% إلى +90%',
      yieldTargetEn: 'Oil + presscake combined delivers +45%–90% margin',
      marginTipAr: 'عصر الزيوت التجميلية النادرة (التين الشوكي، الحبة السوداء، السمسم) يضاعف العائد.',
      marginTipEn: 'Specialty cosmetic seeds (prickly pear, black cumin) multiply profit.',
    },
    references: ['Codex Standard for Named Vegetable Oils (CXS 210)', 'FAO Rural Oilseed Pressing Technical Guide'],
  },

  biogas_biofertilizer: {
    benchmarks: [
      b('bg-ch4', 'نسبة الميثان (CH₄) بالغاز الحيوي', 'Biogas Methane Purity', '55% – 68% CH₄', '< 45% (غير قابل للاشتعال)', '% CH₄', 'تنظيف كبريتيد الهيدروجين H₂S بصوف حديدي يحمي الموقد والمحرك.', 'Iron-wool H₂S scrubber protects burners and generators from corrosion.'),
      b('bg-cn', 'نسبة C:N وتخفيف الروث بالماء', 'Feedstock C:N & Slurry Ratio', 'C:N 25–30:1 | 1 روث : 1 ماء (8–10% جوامد)', 'زرق دواجن صافي > 30% (تسمم أمونيا)', 'نسبة', 'التغذية المتوازنة تمنع الحمضية وتبقي الهاضم نشطاً لسنوات.', 'Balanced C:N stabilizes methanogens without ammonia or acid shock.'),
      b('bg-temp', 'حرارة الهضم اللاهوائي (الميزوفيلي)', 'Mesophilic Digester Temp', '35 – 37°م | pH 6.8 – 7.4', '< 20°م (تراجع إنتاج الغاز)', '°C / pH', 'دفن الهاضم تحت الأرض أو عزله شتاءً يثبت الإنتاج اليومي.', 'Insulating or burying the digester keeps steady winter gas.'),
    ],
    checklist: [
      p('bg-1', 'المرحلة 1: بناء الهاضم المحكم واختبار التسريب', 'Phase 1: Airtight Digester & Leak Test', [
        'تحديد الحجم (ثابت القبة أو بالون PVC أو خزان HDPE) وموقع مشمس قريب من الحظيرة.',
        'اختبار إحكام التسربات بالماء والصابون/الضغط قبل التغذية الأولى.',
        'تركيب مرشح H₂S (برادة/صوف حديدي) ومصيدة تكثف ماء ومانع ارتداد لهب.',
      ], [
        'Size fixed-dome, tubular PVC, or HDPE digester close to livestock.',
        'Pressure-test all gas joints for leaks before first charging.',
        'Install iron-wool H₂S scrubber, moisture trap, and flame arrestor.',
      ]),
      p('bg-2', 'المرحلة 2: التلقيح البكتيري والتخفيف السليم', 'Phase 2: Inoculation & Slurry Feed', [
        'تعبئة أولية بنسبة 1:1 (روث بقري طازج : ماء) مع بادئ من هاضم نشط إن توفر.',
        'إضافة المخلفات النباتية المفرومة بحذر لتثبيت نسبة C:N حول 25–30:1.',
        'الانتظار 14–21 يوماً حتى يبدأ الغاز النقي (تفرغ أول كمية CO₂ غير المشتعلة).',
      ], [
        'Charge 1:1 fresh cow manure + water (add active seed slurry if handy).',
        'Balance chopped green waste gently around C:N 25–30:1.',
        'Vent early CO₂ startup gas for 14–21 days until clean blue flame burns.',
      ]),
      p('bg-3', 'المرحلة 3: التغذية اليومية ومراقبة الحموضة', 'Phase 3: Daily Charging & pH Stability', [
        'إدخال دفعات صغيرة يومية ثابتة بدلاً من صدمة أسبوعية كبيرة.',
        'حظر دخول المنظفات الكيميائية أو المضادات الحيوية المركزة إلى الهاضم.',
        'فحص pH السائل الخارج (6.8–7.4) وتفريغ مصيدة الماء أسبوعياً.',
      ], [
        'Feed consistent small daily loads rather than huge weekly dumps.',
        'Keep harsh disinfectants, bleach, and heavy antibiotics out.',
        'Log effluent pH (6.8–7.4) and drain moisture trap weekly.',
      ]),
      p('bg-4', 'المرحلة 4: استخدام الغاز والسماد الحيوي السائل (Digestate)', 'Phase 4: Gas Use & Liquid Biofertilizer', [
        'توظيف الغاز للطبخ أو التدفئة أو تشغيل مولد بعد إزالة H₂S والماء.',
        'توجيه السماد الحيوي الخارج (غني بالنيتروجين المتاح وخالٍ من بذور الأعشاب) للري.',
        'حساب وفر أسطوانات الغاز والسماد الكيميائي شهرياً.',
      ], [
        'Burn scrubbed biogas for cooking, brooding heat, or generator.',
        'Apply odorless pathogen-reduced digestate directly through fertigation.',
        'Track monthly savings in LPG cylinders and chemical NPK.',
      ]),
    ],
    diagnostics: [
      d('توقف إنتاج الغاز أو شعلة ضعيفة غير مشتعلة ورائحة حموضة', 'Gas stops or fails to ignite with sour odor', 'تحمّض الهاضم (pH < 6.4) بسبب فرط التغذية بسكريات/مخلفات سريعة التخمر.', 'Acidification (pH < 6.4) from excess food/sugar shock.', 'وقف التغذية 5 أيام، إضافة قليل من الرماد/كربونات الكالسيوم لرفع pH لـ 7.0.', 'Pause feeding 5 days; buffer gently with lime/wood-ash back to pH 7.0.'),
      d('انخفاض ضغط الغاز فجأة رغم نشاط الهاضم', 'Sudden gas pressure drop despite active slurry', 'تراكم ماء متكثف بالأنبوب، انسداد صمام، أو تسريب بالخزان/الأنابيب.', 'Condensate water block, clogged valve, or pinhole leak.', 'فتح مصيدة الماء وفحص جميع الوصلات برغوة صابون للكشف عن التسرب.', 'Drain low-point trap and soap-test fittings for pinhole leaks.'),
      d('رائحة بيض فاسد وتآكل سريع برأس الموقد/المولد', 'Rotten-egg odor and blackened corroded burners', 'مرور غاز كبريتيد الهيدروجين (H₂S) بسبب نفاذ الصوف الحديدي.', 'Saturated/missing iron-wool H₂S scrubber media.', 'تجديد حشوة الصوف/أكسيد الحديد بالمرشح وتهوية غرفة التشغيل.', 'Replace saturated iron-wool scrubber media and ventilate shed.'),
    ],
    economics: {
      cycleAr: 'عمر تشغيلي 15–25 سنة | استرداد الكلفة في 1.5–3 سنوات',
      cycleEn: '15–25 yr service life | 1.5–3 yr CAPEX payback',
      mainCostDriverAr: 'تكلفة إنشاء الهاضم لمرة واحدة؛ التشغيل يومي شبه مجاني من الروث',
      mainCostDriverEn: 'One-time digester build; free daily manure feedstock',
      yieldTargetAr: '1 م³ غاز حيوي ≈ 0.5 كجم بوتان/LPG + سماد حيوي غني عالي القيمة',
      yieldTargetEn: '1 m³ biogas ≈ 0.5 kg LPG plus free pathogen-free biofertilizer',
      marginTipAr: 'قيمة السماد الحيوي السائل (Digestate) وحدها تفوق قيمة الغاز في المزارع الكبرى.',
      marginTipEn: 'Nutrient-rich digestate often rivals or exceeds the value of the gas itself.',
    },
    references: ['FAO A System Approach to Biogas Technology', 'SNV / GIZ Domestic & Farm Biogas Engineering Manual'],
  },

  animal_manure_fertilizer: {
    benchmarks: [
      b('am-temp', 'الحرارة القاتلة لبذور الأعشاب والممرضات', 'Thermophilic Sanitation Core Temp', '55 – 65°م (لمدة 3–5 أيام متصلة)', '< 45°م (لا يقتل البذور) أو > 70°م (فقد نيتروجين)', '°C', 'هذه الدورة الحرارية تحول الروث لسماد آمن خالٍ من النيماتودا والحشائش.', 'Thermophilic phase destroys weed seeds, fly larvae, and pathogens.'),
      b('am-cn', 'نسبة الكربون إلى النيتروجين (C:N)', 'Initial Pile C:N Ratio', '25 : 1 إلى 30 : 1', '< 15:1 (فقد أمونيا/رائحة)', 'نسبة', 'خلط زرق الدواجن/الغنم الحار بالقش/الأوراق الجافة يضبط النسبة.', 'Balancing hot manure with dry straw/leaves locks nitrogen inside humus.'),
      b('am-moist', 'رطوبة كومة الكمبوست (اختبار العصر)', 'Compost Pile Moisture', '50% – 60% (رطوبة إسفنجة)', '< 40% (توقف) أو > 70% (تعفن لا هوائي)', '%', 'تغطية الكومة تحفظ الرطوبة وتمنع غسل النترات بمياه الأمطار.', 'Covers prevent both drying and nitrate leaching in heavy rain.'),
    ],
    checklist: [
      p('am-1', 'المرحلة 1: الفرز وخلط النسب (روث حار + كربون)', 'Phase 1: Feedstock Balancing & Pile Build', [
        'الابتعاد عن روث الحيوانات المعالجة حديثاً بمضادات أو مبيدات أعشاب معمرة.',
        'خلط الروث الغني بالنيتروجين مع مواد كربونية (تبن، قش، نشارة غير معالجة) لـ C:N 30:1.',
        'بناء الكومة بارتفاع 1.2–1.5 متر لضمان الاحتفاظ بالحرارة الذاتية.',
      ], [
        'Avoid herbicide-contaminated straw and freshly medicated manure.',
        'Blend N-rich manure with dry straw/leaves targeting C:N ~30:1.',
        'Build pile ≥ 1.2–1.5 m high to retain thermophilic core heat.',
      ]),
      p('am-2', 'المرحلة 2: التخمير الهوائي الحراري والتقليب', 'Phase 2: Active Thermophilic Turning', [
        'قياس حرارة القلب يومياً بثيرموميتر طويل الساق (الهدف 55–65°م).',
        'تقليب الكومة كل 4–7 أيام عند هبوط الحرارة أو وصولها لـ 65°م لضمان التهوية.',
        'ترطيب الطبقات الجافة برذاذ ماء أثناء التقليب للحفاظ على 55% رطوبة.',
      ], [
        'Probe core temp daily with long-stem compost thermometer (55–65°C).',
        'Turn pile every 4–7 days as core cools or hits 65°C for fresh O₂.',
        'Mist dry pockets during turns to hold ~55% moisture.',
      ]),
      p('am-3', 'المرحلة 3: التعتيق النهائي (Curing) وفحص النضج', 'Phase 3: Curing & Maturity Bioassay', [
        'ترك الكمبوست 3–4 أسابيع بعد هدوء الحرارة لاستكمال استقرار الدوبال.',
        'التحقق من النضج: لون بني داكن، رائحة تراب غابات، وحرارة مساوية للجو.',
        'إجراء اختبار إنبات بسيط لبذور الجرجير/الفجل قبل التسويق.',
      ], [
        'Cure 3–4 weeks post-heating so humus and biology stabilize.',
        'Confirm dark earthy aroma, ambient temp, and zero ammonia smell.',
        'Run quick cress/radish germination bioassay to verify zero phytotoxicity.',
      ]),
      p('am-4', 'المرحلة 4: النخل، التحليل والتسويق الزراعي', 'Phase 4: Screening & Farm Bagging', [
        'نخل السماد وتجهيز أكياس مسمّدة خالية من الحصى والزجاج.',
        'تسجيل مصدر الروث ومحتواه التقريبي من NPK والمادة العضوية.',
        'إضافة الجبس الزراعي أو صخر الفوسفات لرفع تثبيت النيتروجين وتخصيب المنتج.',
      ], [
        'Screen out coarse sticks/debris into uniform retail bags.',
        'Document manure source and baseline NPK + organic matter %.',
        'Optionally blend agricultural gypsum or rock phosphate to enrich.',
      ]),
    ],
    diagnostics: [
      d('رائحة أمونيا خانقة وارتفاع حرارة > 70°م', 'Sharp choking ammonia odor and core > 70°C', 'نقص الكربون (C:N < 18:1) أو زرق دواجن مركز بدون قش.', 'Excess nitrogen (C:N < 18:1) volatilizing ammonia gas.', 'إضافة طبقة وفيرة من القش/النشارة الجافة والتقليب والترطيب فوراً.', 'Blend generous dry straw/sawdust, water lightly, and turn pile.'),
      d('الكومة باردة لا تسخن ولا تتحلل بعد أسبوعين', 'Cold pile failing to heat after 14 days', 'جفاف شديد (< 40%)، صغر حجم الكومة، أو زيادة كربون/نشارة بلا روث.', 'Too dry (< 40%), pile too small, or excess dry carbon.', 'الترطيب المتدرج إلى 55% وإضافة روث/بقوليات خضراء وتكبير الكومة لـ 1.2 م.', 'Moisten evenly to 55%, add fresh N-rich manure, rebuild taller.'),
      d('رائحة تعفن حامضي/مجاري ولون لزج أخضر بالقلب', 'Foul sewer odor and wet slimy green core', 'تكدس مائي (> 70% رطوبة) وطرد الأكسجين فتحولت لتخمر لا هوائي.', 'Waterlogged anaerobic compaction shutting off oxygen.', 'فتح الكومة وتهويتها فوراً مع خلط مواد خشبية خشنة وقش جاف.', 'Break pile open, mix coarse dry woodchips/straw to restore airflow.'),
    ],
    economics: {
      cycleAr: '45 – 75 يوماً (كمبوست حراري سريع بالتقليب المنتظم)',
      cycleEn: '45–75 days for finished pathogen-free compost',
      mainCostDriverAr: 'اليد العاملة/آلة التقليب؛ الخام شبه مجاني من مزارع المواشي والدواجن',
      mainCostDriverEn: 'Labor/turning fuel; raw manure feedstock is abundant/low-cost',
      yieldTargetAr: 'تحويل 1 طن روث رطب إلى ~500 كجم كمبوست معبأ مضاعف السعر 4×',
      yieldTargetEn: '1 t raw manure yields ~500 kg screened compost at 4× value',
      marginTipAr: 'استعمال الكمبوست بالمزرعة يخفض فاتورة الأسمدة الكيميائية بنسبة 35–50%.',
      marginTipEn: 'On-farm compost replaces 35%–50% of synthetic NPK fertilizer bills.',
    },
    references: ['FAO On-Farm Composting Methods (Land & Water Paper 2)', 'Cornell Composting Science & C:N Engineering Guide'],
  },

  charcoal_all_methods: {
    benchmarks: [
      b('chc-temp', 'حرارة التفحيم / البايوشار المثلى', 'Pyrolysis / Biochar Temp', '400 – 550°م (كربنة نظيفة)', '> 650°م مع هواء (يتحول لرماد)', '°C', 'المعوجة المغلقة (Retort) تحرق غاز الدخان وتضاعف المردود إلى 30–35%.', 'Closed retort kilns burn syngas smoke cleanly lifting yield to 30–35%.'),
      b('chc-moist', 'رطوبة الخشب أو قشور الزيتون المسبقة', 'Feedstock Pre-Dry Moisture', '< 15% – 18%', '> 28% (دخان كثيف ومردود منخفض)', '%', 'تجفيف الخشب مسبقاً بالظل/الشمس يختصر وقت الحرق للنصف.', 'Air-drying feedstock < 18% halves firing time and boosts density.'),
      b('chc-yield', 'المردود الكتلي للفحم', 'Charcoal Mass Yield', '28%–35% (Retort) | 15%–20% (مكمورة تقليدية)', '< 12% (تسرب هواء وحرق)', '% وزن جاف', 'التكربن الجيد ينتج فحماً رناناً صلباً سهل الاشتعال بلا دخان.', 'Properly carbonized char rings metallic and burns smokeless.'),
    ],
    checklist: [
      p('chc-1', 'المرحلة 1: فرز وتجفيف الكتلة الحيوية وتصنيع الفرن', 'Phase 1: Dry Biomass Prep & Kiln Safety', [
        'تجفيف أخشاب التقليم أو قشور الزيتون/نوى التمر تحت 18% رطوبة.',
        'بناء معوجة مغلقة (Retort) أو حفرة Kon-Tiki بموقع مفتوح بعيد عن الحرائق.',
        'تجهيز ماء/رمل إطفاء ومعدات حماية من الحرارة وأول أكسيد الكربون.',
      ], [
        'Air-dry prunings, olive pits, or shells below 18% moisture.',
        'Build closed steel retort or Kon-Tiki kiln clear of dry brush.',
        'Stage sand/water extinguishing gear and heat/CO PPE.',
      ]),
      p('chc-2', 'المرحلة 2: إدارة التفحيم وحرق الغازات الدخانية', 'Phase 2: Clean Carbonization Cycle', [
        'بدء التسخين حتى خروج غاز الخشب الأبيض ثم إعادة توجيهه للاحتراق أسفل المعوجة.',
        'تقليل دخول الهواء تدريجياً عند تحول اللهب لأزرق صافٍ بدون دخان.',
        'مراقبة تغير لون الدخان من أبيض كثيف (بخار) لأصفر ثم أزرق خفيف (تمام الفحم).',
      ], [
        'Heat steadily until syngas vents; route gas beneath kiln to self-fuel.',
        'Restrict oxygen sharply as smoke clears to faint blue flame.',
        'Track exhaust color: dense white steam → yellow → translucent blue.',
      ]),
      p('chc-3', 'المرحلة 3: الإغلاق المحكم والتبريد اللاهوائي', 'Phase 3: Sealed Cooling & Safety', [
        'إحكام قفل كل الفتحات بالطين أو الأغطية المعدنية دون دخول نقطة أكسجين.',
        'ترك المعوجة تبرد طبيعياً 12–24 ساعة قبل الفتح لمنع الاشتعال المفاجئ.',
        'للفحم الحيوي (Biochar): الإطفاء بالماء (Quenching) أو شحنه بسماد عضوي.',
      ], [
        'Seal every vent airtight with clay/gaskets blocking oxygen.',
        'Allow 12–24h sealed cooling so hot char does not re-ignite.',
        'For agricultural biochar, quench safely and inoculate with compost.',
      ]),
      p('chc-4', 'المرحلة 4: شحن البايوشار أو تعبئة فحم الشواء', 'Phase 4: Biochar Charging or Retail Packing', [
        'فصل الفحم الكتلي النظيف للشواء أو كبسه قوالب بنشا طبيعي (Briquettes).',
        'نقع الفحم الحيوي الزراعي بالكمبوست/السماد السائل 7 أيام قبل خلطه بالتربة!',
        'إضافة 5–10% بايوشار مشحون لرفع احتفاظ التربة الصحراوية بالماء والسماد.',
      ], [
        'Screen lump charcoal for retail BBQ or bind dust into briquettes.',
        'Charge raw biochar in compost/liquid manure 7 days before soil use!',
        'Blend 5–10% charged biochar into sandy soils to retain water/NPK.',
      ]),
    ],
    diagnostics: [
      d('مردود رماد أبيض مرتفع ونقص حاد بكمية الفحم', 'Excess white ash and very low lump charcoal yield', 'تسرب هواء/أكسجين أثناء الحرق أو فتح الفرن قبل اكتمال التبريد.', 'Air leak during firing or premature opening while still hot.', 'فحص إحكام الأغطية واللحام بالطين والالتزام بتبريد 12–24 ساعة.', 'Reseal joints/gaskets with clay and wait full 12–24h cooling.'),
      d('قطع خشب غير متفحمة من الداخل (Brands) ودخان كثيف', 'Half-raw brown uncharred wood brands and heavy smoke', 'خشب رطب جداً (> 25%) أو إغلاق الفرن مبكراً قبل تمام التسخين.', 'Wet feedstock (> 25%) or shutting down firing too soon.', 'تجفيف الخشب تحت 18% وعدم الغلق حتى يتحول الدخان لأزرق شفاف.', 'Pre-dry below 18% and fire until exhaust clears to faint blue.'),
      d('اصفرار النباتات بعد خلط بايوشار خام بالتربة مباشرة', 'Yellowing stunted crops after raw biochar soil mix', 'استخدام بايوشار خام غير مشحون يمتص النيتروجين مؤقتاً من التربة.', 'Raw uncharged biochar adsorbing free soil nitrogen transiently.', 'شحن البايوشار دائماً بالكمبوست أو FAA/السماد السائل لمدة أسبوع مسبقاً.', 'Always charge biochar in compost or liquid bio-ferment before applying.'),
    ],
    economics: {
      cycleAr: 'دفعة 6–12 ساعة تفحيم + 12–24 ساعة تبريد',
      cycleEn: '6–12h firing + 12–24h cooling per kiln run',
      mainCostDriverAr: 'الخشب/بقايا التقليم رخيصة أو مجانية؛ المعوجة تدوم سنوات',
      mainCostDriverEn: 'Prunings/shells are abundant; steel retort lasts many years',
      yieldTargetAr: '30–35% فحم نقي + رفع احتفاظ التربة بالماء +30% لسنوات طويلة',
      yieldTargetEn: '30%–35% yield plus permanent +30% sandy-soil moisture boost',
      marginTipAr: 'كبس نشارة الفحم وقشور الزيتون إلى قوالب (Briquettes) يضاعف سعر الطن.',
      marginTipEn: 'Briquetting olive-pit fines and char dust doubles selling price.',
    },
    references: ['FAO Simple Technologies for Charcoal Making (Paper 41)', 'IBI (International Biochar Initiative) Soil Standards'],
  },

  vinegar_probiotic_em: {
    benchmarks: [
      b('em-ph', 'حموضة التخمر الناجح (خل / EM1 / LAB)', 'Ferment Final Acidification', 'pH 3.2 – 3.8 (ثابت ومحفوظ)', 'pH > 4.5 (تعفن غير آمن)', 'pH', 'الرائحة يجب أن تكون حمضية حلوة/خلية منعشة وليست عفنة.', 'Healthy brew smells crisp sweet-sour, never putrid.'),
      b('em-temp', 'حرارة التخمر الهوائي/اللاهوائي', 'Fermentation Temperature', '22 – 30°م (مستقر بالظل)', '< 12°م (توقف) أو > 42°م (قتل الميكروبات)', '°C', 'الابتعاد التام عن الشمس المباشرة ومياه الصنبور المكلورة.', 'Keep strictly shaded and use chlorine-free water only.'),
      b('em-dil', 'تخفيف الرش والتسميد الحيوي (EM1/LAB)', 'Safe Application Dilution', '1 : 200 إلى 1 : 500 (تربة/أوراق)', 'أعلى من 1 : 50 (حموضة مفرطة)', 'نسبة تخفيف', 'الخل الطبيعي 5% يُستخدم لتخليط/حفظ الطعام أو خفض قلوية مياه الرش.', 'Natural 5% vinegar serves culinary use or buffers alkaline spray tanks.'),
    ],
    checklist: [
      p('em-1', 'المرحلة 1: تحضير الماء غير المكلور والأواني', 'Phase 1: Dechlorinated Water & Food-Grade Drums', [
        'ترك ماء الصنبور 24 ساعة في وعاء مفتوح لتبخر الكلور (يقتل البكتيريا النافعة).',
        'تجهيز براميل بلاستيك غذائي (HDPE) بأغطية محكمة وقفل هوائي (Airlock).',
        'تجهيز مقياس pH وشرائط قياس ومولاس/سكر بني نقي خالٍ من المواد الحافظة.',
      ], [
        'Stand tap water 24h in open tank to off-gas lethal chlorine.',
        'Use clean food-grade HDPE drums with airtight lid/airlock.',
        'Stock pH strips/meter and preservative-free molasses or brown sugar.',
      ]),
      p('em-2', 'المرحلة 2: تحضير الخل الطبيعي / تنشيط EM1 / LAB', 'Phase 2: Starter Brewing (LAB, EM1 or Vinegar)', [
        'مصل LAB: تخمير ماء غسيل الأرز 5–7 أيام ثم إضافة حليب (1:10) وفصل المصل الأصفر.',
        'تنشيط EM1: 1 لتر أم + 1 لتر مولاس + 18 لتر ماء غير مكلور مغلق 7–14 يوماً.',
        'الخل الطبيعي (تمر/تفاح): تخمير كحولي أولاً ثم خَلّي مفتوح بغطاء شاش.',
      ], [
        'LAB serum: ferment rice wash 5–7d, add 1:10 milk, collect clear yellow whey.',
        'Activate EM1: 1 L mother + 1 L molasses + 18 L soft water sealed 7–14d.',
        'Vinegar: two-stage yeast (sealed) then Acetobacter (cloth-covered).',
      ]),
      p('em-3', 'المرحلة 3: المراقبة وفحص pH وتنفيس الغاز', 'Phase 3: Gas Venting & pH Verification', [
        'تنفيس الغازات برفق كل يومين لمنع انفجار البرميل أثناء التخمر.',
        'اختبار pH يوم 7–14 للتأكد من النزول السليم تحت 3.8.',
        'إضافة مولاس/سكر بني عند التخزين الطويل لحفظ مصل LAB بدرجة الغرفة.',
      ], [
        'Burp sealed drums gently every 2 days to avoid over-pressure.',
        'Confirm pH drop cleanly below 3.8 by day 7–14.',
        'Stabilize stored LAB serum 1:1 with brown sugar or refrigerate.',
      ]),
      p('em-4', 'المرحلة 4: التطبيق الزراعي والحيواني الآمن', 'Phase 4: Field Dosing & Odor Control', [
        'رش 1:200–1:500 على الكمبوست وفرشات الدواجن/الأبقار لإخماد رائحة الأمونيا.',
        'خلط الخل الطبيعي المخفف أو البروبيوتيك بحذر ضمن مياه شرب المزرعة.',
        'التحفظ من استخدام الخل كـمبيد أعشاب غير انتقائي قرب جذور المحاصيل.',
      ], [
        'Spray 1:200–1:500 over manure/litter to lock down ammonia odor.',
        'Dose mild probiotic/organic vinegar carefully for farm animal guts.',
        'Keep full-strength vinegar clear of desired crop foliage/roots.',
      ]),
    ],
    diagnostics: [
      d('رائحة تعفن كريهة بدلاً من رائحة حمضية حلوة', 'Putrid rotten odor instead of clean tangy aroma', 'دخول ماء مكلور أو تلوث بكتيري مع ارتفاع pH فوق 4.6.', 'Chlorinated water killed lactic bacteria or pH stayed > 4.6.', 'التخلص من الدفعة وإعادة البدء بماء خالٍ من الكلور وزيادة المولاس قليلاً.', 'Discard batch, start fresh with dechlorinated water and clean molasses.'),
      d('طبقة عفن أبيض أو أخضر زغبي على سطح البرميل', 'Fuzzy green/blue mold mat floating on top', 'تسرب هواء دائم في التخمير اللاهوائي أو عدم تنظيف البرميل.', 'Oxygen exposure in anaerobic stage or dirty rim.', 'نزع السطح أو تجديد الدفعة بوعاء نظيف ممتلئ تقريباً بدون هواء زائد.', 'Minimize headspace air and seal airtight with clean water-lock.'),
      d('عدم تحول عصير التمر/التفاح لخل رغم مرور شهر', 'Fruit juice stays sweet/alcoholic failing to turn acidic', 'إغلاق البرميل عن الأكسجين (بكتيريا الخل هوائية!) أو وجود مواد حافظة.', 'Sealed lid starves Acetobacter of oxygen or sulfite preservatives.', 'استبدال الغطاء بشاش مسامي نظيف وتركه بمكان دافئ (25–30°م) مظلل.', 'Cover mouth with breathable cloth and hold warm 25–30°C in shade.'),
    ],
    economics: {
      cycleAr: '7 – 14 يوماً (EM1/LAB) | 45 – 90 يوماً (الخل الطبيعي)',
      cycleEn: '7–14 days (EM1/LAB) | 45–90 days (natural fruit vinegar)',
      mainCostDriverAr: 'تكلفة منخفضة جداً (مولاس، ماء، وبراميل معادة الاستخدام)',
      mainCostDriverEn: 'Ultra-low input cost (molasses, water, reusable drums)',
      yieldTargetAr: 'توفير 60–80% من مشتريات المحسنات الحيوية وإزالة الأمونيا',
      yieldTargetEn: 'Saves 60%–80% on commercial probiotics and barn deodorizers',
      marginTipAr: 'الخل الطبيعي للتمر/التفاح يُباع أيضاً كمنتج غذائي ممتاز عالي الربحية.',
      marginTipEn: 'Bottled raw date/apple vinegar sells at high artisanal retail margins.',
    },
    references: ['KNF / Cho — Korean Natural Farming (LAB & Inputs)', 'FAO Practical Vinegar & Small-Scale Fermentation Guide'],
  },

  fish_amino_acid: {
    benchmarks: [
      b('faa-ratio', 'نسبة خلط مخلفات السمك والدبس', 'Fish-to-Brown-Sugar/Molasses Ratio', '1 : 1 بالوزن الكامل', 'نقص السكر < 0.8:1 (تعفن نشادري)', 'وزن : وزن', 'السكر البني أو الدبس يحفز التخمير اللاهوائي ويمنع بكتيريا التعفن.', 'Equal weight brown sugar/molasses prevents rot via osmotic cure.'),
      b('faa-time', 'مدة النضج اللاهوائي الكاملة', 'Full Anaerobic Cure Duration', '60 – 90 يوماً (إلى 6 أشهر للأجود)', '< 30 يوماً (سائل نيء غير متحلل)', 'أيام', 'كلما زادت المدة تحولت البروتينات لأحماض أمينية حرة سريعة الامتصاص.', 'Longer cure breaks peptides down into instant plant-available aminos.'),
      b('faa-dil', 'معامل التخفيف في الرش الورقي والأرضي', 'Field Application Dilution', '1 : 500 إلى 1 : 1000', '> 1 : 100 (حرق ورقي/ملحي)', 'نسبة', 'سماد نيتروجيني عضوي ممتاز للنمو الخضري المبكر (تُخفف الكمية عند الإزهار).', 'Potent organic N boost for early leaf growth; ease back at bloom.'),
    ],
    checklist: [
      p('faa-1', 'المرحلة 1: تجهيز المخلفات والسكر البني والبرميل', 'Phase 1: Clean Fish Offal & Sugar Ratio', [
        'استخدام مخلفات سمك طازجة (رؤوس/أحشاء/عظام) غير مملحة وغير متعفنة.',
        'وزن نفس الكمية تماماً (1:1) من السكر البني الخام أو دبس السكر/التمر.',
        'الاحتفاظ بطبقة تغطية كاملة من السكر بالأعلى لعزل الهواء والحشرات.',
      ], [
        'Source fresh unsalted fish scraps (heads, guts, bones).',
        'Weigh exact 1:1 matching mass of brown sugar or dark molasses.',
        'Top-cap entire surface with 2–3 cm sugar layer blocking air/flies.',
      ]),
      p('faa-2', 'المرحلة 2: التغطية المانعة للذباب والتخمير الهادئ', 'Phase 2: Breathable Seal & Dark Resting', [
        'تعبئة 70–75% من البرميل فقط لترك مساحة توسع للرغوة الأولية.',
        'تغطية الفوهة بورق كرافت/شاش مشدود بمطاط في أول أسبوعين ثم إحكام الإغلاق.',
        'وضع البرميل بمكان مظلل دافئ معتدل (20–28°م) لمدة 60–90 يوماً.',
      ], [
        'Fill drum 70–75% full allowing space for initial liquid pull.',
        'Tie breathable paper/cloth tight against flies; rest in shade.',
        'Hold cool-warm 20–28°C undisturbed for 60–90 days.',
      ]),
      p('faa-3', 'المرحلة 3: التصفية الدقيقة وإزالة الشوائب', 'Phase 3: Straining & Cold Storage', [
        'فصل السائل البني الداكن ذي الرائحة الحلوة الشبيهة بصلصة السمك/الصويا.',
        'التصفية عبر قماش/مصفاة 120 ميش لحماية نقاطات الري من الانسداد.',
        'الاحتفاظ بالسائل في عبوات مثقبة ثقب تنفيس صغير أو مبردة بعيداً عن الشمس.',
      ], [
        'Strain amber-brown sweet-savory amino extract through 120-mesh.',
        'Keep bones cleanly out so drip emitters never clog.',
        'Store vented slightly in cool dark jugs away from UV light.',
      ]),
      p('faa-4', 'المرحلة 4: التسميد الموضعي وتثمين العظام المتبقية', 'Phase 4: Vegetative Dosing & Bone Calcium', [
        'تطبيق 1:1000 رشاً ورقياً صباحاً أو 1:500 بالتنقيط في مرحلة النمو الخضري.',
        'استخلاص الكالسيوم الذائب (WCA) من العظام المتبقية بنقعها بالخل الطبيعي.',
        'وقف أو تقليل FAA بشدة قبل الحصاد بـ 10 أيام للورقيات.',
      ], [
        'Apply 1:1000 foliar morning spray or 1:500 drip in vegetative phase.',
        'Upcycle remaining fish bones with vinegar into Water-Soluble Calcium.',
        'Pause foliar FAA 10 days before harvesting fresh leafy greens.',
      ]),
    ],
    diagnostics: [
      d('رائحة جيفة نتنة وظهور ديدان ذباب داخل البرميل', 'Putrid carcass odor and fly maggots inside drum', 'نقص نسبة السكر (< 0.8:1)، سمك فاسد أصلاً، أو غطاء مفتوح للذباب.', 'Low sugar ratio, spoiled start scraps, or unscreened opening.', 'تغطية فورية بطبقة سكر سميكة + قفل محكم أو تحويل الدفعة للكمبوست الحراري.', 'Top-cap thickly with brown sugar and fly-proof, or bury in hot compost.'),
      d('حرق حواف أوراق النبات بعد الرش بالسماد', 'Scorched yellow leaf margins after foliar FAA', 'تخفيف مركز جداً (أقل من 1:200) أو الرش تحت شمس الظهيرة الحارة.', 'Over-concentrated mix or spraying under midday sun.', 'الالتزام بتخفيف 1:1000 ورقياً والرش عند الفجر أو الغروب فقط.', 'Strictly dilute 1:1000 foliar and spray cool mornings/dusk only.'),
      d('نمو خضري مفرط وضعف الإزهار وعقد الثمار', 'Lush dark leaves but sparse flowering and poor fruit set', 'الإفراط في النيتروجين الأميني أثناء مرحلة التزهير والإثمار.', 'Excess nitrogen pushed past vegetative stage into bloom.', 'إيقاف FAA فور بدء التزهير والتحول لأسمدة غنية بالفوسفور والبوتاسيوم والكالسيوم.', 'Stop FAA at flowering and shift to K/P/Ca nutrient sources.'),
    ],
    economics: {
      cycleAr: '60 – 90 يوماً تخمير لمرة واحدة (يُستخدم لشهور بتخفيف 1:1000)',
      cycleEn: '60–90 day ferment yielding months of 1:1000 concentrate',
      mainCostDriverAr: 'السكر البني أو الدبس فقط؛ مخلفات السمك مجانية من الأسواق والمطاعم',
      mainCostDriverEn: 'Molasses/brown sugar only; fish offal is free/near-free',
      yieldTargetAr: '10 كجم سمك + 10 كجم دبس تنتج ~12 لتر مركز يكفي 12,000 لتر رش!',
      yieldTargetEn: '10 kg fish + 10 kg sugar makes ~12 L → 12,000 L diluted spray!',
      marginTipAr: 'أرخص سماد نيتروجين وأحماض أمينية عضوي يُغني عن المستحضرات المستوردة الباهظة.',
      marginTipEn: 'Replaces costly imported liquid amino fertilizers at a fraction of price.',
    },
    references: ['KNF (Korean Natural Farming) FAA & WCA Protocol', 'JADAM Ultra-Low-Cost Liquid Amino Inputs'],
  },

  wool_yarn_mill: {
    benchmarks: [
      b('wy-wash', 'حرارة الغسل وإزالة اللانولين (Scouring)', 'Scouring Water Temp & pH', '55 – 62°م (بدون فرك عنيف)', '> 70°م أو تحريك قوي (تلبد الصوف)', '°C', 'الفرك في الماء الساخن يُلبد الألياف نهائياً ويفسد الغزل.', 'Agitation in hot water irreversibly felts raw fleece fibers.'),
      b('wy-yield', 'مردود الصوف النظيف من الخام الجزّي', 'Clean Scoured Wool Yield', '52% – 65% (أغنام محلية/أولاد جلال)', '< 45% (نسبة شحم وتراب عالية)', '%', 'تُجمع دهون اللانولين الطبيعية من مياه الغسل لتطبيقات التجميل.', 'Clean natural lanolin fat can be recovered for balm/cosmetic value.'),
      b('wy-moist', 'رطوبة التخزين والغزل الآمنة', 'Spinning Fiber Regain Moisture', '13% – 16%', '> 20% (تعفن/عث الصوف)', '%', 'التحفظ من رطوبة المخزن يمنع العفن وحشرات عثة الملابس.', 'Dry airy storage paired with cedar/lavender prevents moth damage.'),
    ],
    checklist: [
      p('wy-1', 'المرحلة 1: الفرز اليدوي (Skirting) وتنقية الشوائب', 'Phase 1: Fleece Skirting & Grading', [
        'إزالة حواف البطن الملوثة بالروث، العشب الشائك (Burrs)، والخيوط الصناعية.',
        'تصنيف الجزة حسب نعومة الألياف (الظهر والكتف الأفضل) واللون (أبيض/بني/أسود).',
        'تفكيك الكتل برفق لرفع كفاءة الغسل الأولي.',
      ], [
        'Skirt away dung tags, burrs, belly scraps, and twine.',
        'Grade clean fleece by fineness (shoulder/back prime) and color.',
        'Open locks gently before entering scouring tubs.',
      ]),
      p('wy-2', 'المرحلة 2: الغسل التدريجي واسترجاع اللانولين', 'Phase 2: Multi-Bath Scouring & Gentle Rinse', [
        'غسل في 3 أحواض متتالية (نقع دافئ، غسل بمنظف لطيف 55–62°م، ثم شطف متدرج).',
        'عدم الفرك أو العصر الميكانيكي العنيف لتفادي التلبد (Felting).',
        'التجفيف فوق شبك هوائي مظلل بعيداً عن أشعة الشمس الحارقة.',
      ], [
        'Wash in 3 calm baths: soak, mild-detergent scour (55–62°C), clean rinse.',
        'Never stir violently or shock temp (causes permanent felting).',
        'Air-dry flat on mesh screens out of direct scorching sun.',
      ]),
      p('wy-3', 'المرحلة 3: التمشيط (Carding) والغزل والتفتيل', 'Phase 3: Picking, Carding & Spinning', [
        'تمرير الصوف الجاف بآلة الفتح ثم التمشيط (Carding) لتسوية الألياف بشكل متوازٍ.',
        'ضبط نسبة برم الخيط (TPI) حسب المنتج (ناعم للتريكو، متين للسجاد/البرنوس).',
        'برم خيطين أو أكثر (Plying) لتحقيق توازن ومتانة عالية للخيوط.',
      ], [
        'Run dry fiber through picker then drum carder to align staples.',
        'Set Twist Per Inch (TPI) for intended use (soft knit vs rug/bernous).',
        'Ply 2–3 singles evenly to balance torque and tensile strength.',
      ]),
      p('wy-4', 'المرحلة 4: الصباغة الطبيعية، التغليف والوقاية من العث', 'Phase 4: Natural Dyeing & Moth-Safe Packing', [
        'صباغة طبيعية بقشور الرمان، الحناء، النيلة، أو قشور البصل لميزة تراثية.',
        'اللف بشلات أو بوبينات موثقة بالوزن والنعومة ونسبة الاستعمال.',
        'التخزين بأكياس قطنية مع خشب الأرز/الخزامى للحماية من عثة الصوف.',
      ], [
        'Natural-dye with pomegranate rind, henna, walnut, or indigo.',
        'Wind neat skeins/cones labeled by weight, ply, and fiber origin.',
        'Store in breathable cotton sacks with cedar/lavender vs moths.',
      ]),
    ],
    diagnostics: [
      d('تكتل وتلبد الصوف ليصبح كالبساط الصلب بعد الغسل', 'Matting/felting raw fleece into tight hard clump', 'فرك قوي أثناء الغسل، صدمة حرارة مفاجئة، أو ماء يغلي (> 70°م).', 'Mechanical agitation, sudden thermal shock, or boiling water.', 'ثبت الحرارة على 55–60°م بالضغط اللطيف فقط دون فرك أو عصر باللف.', 'Hold 55–60°C calm soak; press vertically, never scrub or wring.'),
      d('خيوط متقطعة أو متجعدة تلتف على نفسها بعد الغزل', 'Snapping weak yarn or corkscrewing over-twisted skeins', 'ألياف قصيرة ممزقة بالتمشيط أو عدم موازنة البرم عند التفتيل (Plying).', 'Too-short broken staples or unbalanced spin-vs-ply twist.', 'تحسين فرز الجزة وتعديل شد ماكينة الغزل والتفتيل العكسي المتوازن.', 'Select longer prime staples and match reverse plying twist evenly.'),
      d('بقاء رائحة شحم ثقيلة ولزوجة في الخيوط الجاهزة', 'Heavy greasy waxy yarn attracting dust fast', 'حرارة غسل باردة (< 45°م) عجزت عن إذابة اللانولين أو منظف ضعيف.', 'Scour bath too cool (< 45°C) failing to melt lanolin.', 'رفع حرارة حوض الغسل لـ 58–62°م بمنظف محايد خاص بالصوف.', 'Scour firmly at 58–62°C with dedicated non-ionic wool wash.'),
    ],
    economics: {
      cycleAr: 'دفعات معالجة 3–7 أيام من الجزّ إلى الشلات الجاهزة للنسج',
      cycleEn: '3–7 days batch run from raw fleece to finished yarn skeins',
      mainCostDriverAr: 'الصوف الخام (رخيص جداً بالمناطق الرعوية!) والطاقة والمشط/المغزل',
      mainCostDriverEn: 'Cheap raw fleece; primary cost is equipment and labor',
      yieldTargetAr: 'تحويل كيلو صوف خام رخيص إلى خيوط غزل يرفع قيمته 6× إلى 12×',
      yieldTargetEn: 'Spinning raw fleece into finished yarn multiplies value 6×–12×',
      marginTipAr: 'استهداف سوق الحرف اليدوية، الزرابي التقليدية، والبرنوس يضمن مبيعات تصديرية مربحة.',
      marginTipEn: 'Artisan knitters, rugs, and traditional garments capture top margins.',
    },
    references: ['FAO Wool Production & Value Chain Manuals', 'IWTO (International Wool Textile Organisation) Scouring Standards'],
  },

  circular_farm_hub: {
    benchmarks: [
      b('cfh-loop', 'نسبة تدوير المخلفات داخل المزرعة', 'Internal Waste-to-Input Loop', '≥ 75% – 90% من المخلفات العضوية', '< 30% (هدر/شراء مدخلات غالية)', '%', 'روث ← بيوغاز/كمبوست/دود؛ ماء سمك ← خضار؛ أعشاب/أزولا ← علف.', 'Manure → biogas/worms; fish effluent → crops; Azolla/BSF → feed.'),
      b('cfh-water', 'إنتاجية المتر المكعب من المياه', 'Integrated Water Productivity', 'مضاعفة 2×–3× عن المزرعة الأحادية', 'هدر ري بالغمر أحادي المحصول', 'عائد مالي/م³', 'تدوير ماء الأسماك للزراعة يعطي محصولين من نفس الضخ.', 'Dual-use aquaculture water produces protein and veggies per m³.'),
      b('cfh-self', 'نسبة الاكتفاء الذاتي من الأعلاف والأسمدة', 'On-Farm Input Self-Sufficiency', '50% – 75% من المدخلات السنوية', '< 15% (اعتماد كامل على السوق)', '%', 'تحمي المزرعة من تقلبات أسعار الأعلاف والطاقة والأسمدة.', 'Shields the farm against market spikes in feed, fuel, and NPK.'),
    ],
    checklist: [
      p('cfh-1', 'المرحلة 1: خريطة تدفق الكتلة والطاقة والماء', 'Phase 1: Mass, Water & Energy Flow Map', [
        'توزيع الوحدات قرب بعضها بالجاذبية لتقليص المضخات والعمالة (الحظيرة ← البيوغاز ← الحوض ← الحقل).',
        'تحديد 3 حلقات رئيسية أولى وعدم بناء كل الأنظمة في يوم واحد.',
        'ربط الطاقة الشمسية لتأمين الضخ والتهوية الدائمة.',
      ], [
        'Cluster units downhill by gravity (barn → digester → pond → beds).',
        'Launch 3 proven loops first before scaling full farm complexity.',
        'Anchor pumping and aeration on solar power storage tanks.',
      ]),
      p('cfh-2', 'المرحلة 2: حلقة البروتين (مخلفات ← حشرات/أزولا ← طيور/سمك)', 'Phase 2: Protein & Feed Loop', [
        'زراعة أحواض أزولا/برسيم وتدوير مخلفات المطبخ/الروث ليرقات BSF.',
        'استبدال 20–30% من العلف التجاري بالبروتين الذاتي المزرعي.',
        'إدارة توازن البروتين والكالسيوم بعناية عند دمج البدائل.',
      ], [
        'Produce Azolla, alfalfa, and BSF larvae from organic leftovers.',
        'Replace 20–30% of commercial feed safely with homegrown protein.',
        'Balance calcium/energy accurately inside mixed rations.',
      ]),
      p('cfh-3', 'المرحلة 3: حلقة التربة والمغذيات والمياه', 'Phase 3: Water & Nutrient Recovery Loop', [
        'توجيه مياه أحواض الأسماك الغنية بالنترات لري الخضار/الأشجار.',
        'تحويل الروث ومخلفات الدفيئة لبيوغاز، كمبوست حراري، وفيرمي كومبوست.',
        'استعمال الخل/FAA/EM1 لخفض الأسمدة والمبيدات الكيميائية.',
      ], [
        'Route nitrate-rich aquaculture effluent straight to crop drip lines.',
        'Process manure/crop trash into biogas, compost, and worm castings.',
        'Substitute synthetic NPK/sprays with FAA, EM1, and compost tea.',
      ]),
      p('cfh-4', 'المرحلة 4: التصنيع الغذائي والميزانية الموحدة', 'Phase 4: Value-Add Hub & Unified Ledger', [
        'تثمين منتجات المزرعة الأولية (ألبان ← جبن/زبدة، زيتون ← زيت/صابون، عسل ← منتجات خلية).',
        'فصل حسابات كل وحدة لتعرفة الوحدات المربحة من الخاسرة.',
        'توثيق العائد المجمع لكل هكتار ولكل متر مكعب ماء سنوياً.',
      ], [
        'Process raw output into cheese, ghee, oil, soap, and hive goods.',
        'Maintain unit-level ledgers to identify true profit drivers.',
        'Audit total combined revenue per ha and per m³ water yearly.',
      ]),
    ],
    diagnostics: [
      d('تشتت المجهود وانهيار أكثر من وحدة في وقت واحد', 'Overwhelmed operator and stalled parallel units', 'إطلاق 8 أنشطة معقدة معاً بدون إتقان الوحدات الأساسية والتدريب.', 'Launching too many complex modules simultaneously.', 'التوقف عن التوسع وتثبيت 2–3 وحدات مدرة للدخل أولاً ثم ربطها تدريجياً.', 'Focus strictly on stabilizing 2–3 core revenue loops before adding next.'),
      d('تراكم مخلفات غير مستغلة مع استمرار شراء علف وسماد غالٍ', 'Stockpiled manure/waste alongside high input bills', 'انقطاع الربط اللوجستي أو غياب توازن الطاقة (مثل مضخة مياه أو نقل يدوي).', 'Broken physical transfer link between producer and consumer unit.', 'إعادة تصميم موقع الأنشطة لتسهيل النقل بالجاذبية وعربة المزرعة.', 'Reconnect units by gravity piping or short cart distances.'),
      d('اختلال أمان حيوي ونقل أمراض بين الطيور والأسماك والنبات', 'Disease spillover across integrated farm species', 'اختلاط مخلفات غير معاملة حرارياً مع أحواض السمك أو مياه الشرب.', 'Using raw uncomposted manure near water or poultry.', 'تمرير الروث دائماً عبر كمبوست حراري (60°م) أو هاضم بيوغاز قبل أي دمج.', 'Thermophilically compost or anaerobically digest wastes before reuse.'),
    ],
    economics: {
      cycleAr: 'دخل متواصل أسبوعي وشهري وموسمي (تخفيض مخاطر السوق)',
      cycleEn: 'Layered weekly/monthly/seasonal cashflow reducing risk',
      mainCostDriverAr: 'التصميم الأولي للمياه والطاقة (يُسترد خلال 2–4 سنوات)',
      mainCostDriverEn: 'Initial water/energy hub CAPEX (2–4 yr payback)',
      yieldTargetAr: 'تخفيض المصروفات الخارجية 35%–60% ومضاعفة ربحية الهكتار',
      yieldTargetEn: '35%–60% lower external input bills; 2×–3× profit per hectare',
      marginTipAr: 'أقوى ميزة للمزرعة الدائرية هي بيع منتجات نهائية متنوعة مباشرة للمستهلك.',
      marginTipEn: 'Selling diversified finished goods direct-to-consumer seals profitability.',
    },
    references: ['FAO Integrated Food-Energy Systems & Circular Agriculture', 'Access Agriculture & Permaculture Design Principles'],
  },
};
