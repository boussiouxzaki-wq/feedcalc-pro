import { Language } from '../types';

export type ItelvSupportedSpeciesId =
  | 'broiler'
  | 'rabbit'
  | 'sheep'
  | 'dairy_goat'
  | 'dairy_cow'
  | 'beef_cow'
  | 'honeybee'
  | 'camel'
  | 'poultry_hatchery';

const ITELV_SUPPORTED_SET = new Set<string>([
  'broiler',
  'rabbit',
  'sheep',
  'dairy_goat',
  'dairy_cow',
  'beef_cow',
  'honeybee',
  'camel',
  'poultry_hatchery',
]);

export function isItelvSupportedSpecies(speciesId?: string | null): speciesId is ItelvSupportedSpeciesId {
  return !!speciesId && ITELV_SUPPORTED_SET.has(speciesId);
}

function pick(
  lang: Language,
  ar: string,
  en: string,
  fr?: string,
  es?: string,
  de?: string,
  zh?: string
): string {
  switch (lang) {
    case 'ar':
      return ar;
    case 'fr':
      return fr || en;
    case 'es':
      return es || en;
    case 'de':
      return de || en;
    case 'zh':
      return zh || en;
    default:
      return en;
  }
}

export interface BroilerCurvePoint {
  day: number;
  weightG: number;
  feedGDay: number;
  cumFcr: number;
  targetTempC: number;
  lightHours: number;
}

export const BROILER_ITELV_CURVE: BroilerCurvePoint[] = [
  { day: 1, weightG: 43, feedGDay: 13, cumFcr: 0.90, targetTempC: 32.5, lightHours: 23 },
  { day: 7, weightG: 185, feedGDay: 34, cumFcr: 0.95, targetTempC: 30.0, lightHours: 22 },
  { day: 14, weightG: 475, feedGDay: 65, cumFcr: 1.12, targetTempC: 27.5, lightHours: 20 },
  { day: 21, weightG: 940, feedGDay: 105, cumFcr: 1.28, targetTempC: 25.0, lightHours: 18 },
  { day: 28, weightG: 1520, feedGDay: 142, cumFcr: 1.44, targetTempC: 22.5, lightHours: 18 },
  { day: 35, weightG: 2180, feedGDay: 174, cumFcr: 1.58, targetTempC: 21.0, lightHours: 19 },
  { day: 42, weightG: 2850, feedGDay: 198, cumFcr: 1.72, targetTempC: 20.0, lightHours: 20 },
];

export function interpolateBroilerDay(day: number): BroilerCurvePoint {
  const clamped = Math.max(1, Math.min(49, day));
  const curve = BROILER_ITELV_CURVE;
  if (clamped <= curve[0].day) return curve[0];
  if (clamped >= curve[curve.length - 1].day) return curve[curve.length - 1];
  for (let i = 0; i < curve.length - 1; i++) {
    const p1 = curve[i];
    const p2 = curve[i + 1];
    if (clamped >= p1.day && clamped <= p2.day) {
      const t = (clamped - p1.day) / (p2.day - p1.day);
      const lerp = (a: number, b: number) => a + (b - a) * t;
      return {
        day: Math.round(clamped),
        weightG: Math.round(lerp(p1.weightG, p2.weightG)),
        feedGDay: Math.round(lerp(p1.feedGDay, p2.feedGDay)),
        cumFcr: Number(lerp(p1.cumFcr, p2.cumFcr).toFixed(2)),
        targetTempC: Number(lerp(p1.targetTempC, p2.targetTempC).toFixed(1)),
        lightHours: Math.round(lerp(p1.lightHours, p2.lightHours)),
      };
    }
  }
  return curve[curve.length - 1];
}

export interface ItelvWarningItem {
  signal: string;
  cause: string;
  action: string;
}

export interface ItelvProphylaxisItem {
  timing: string;
  intervention: string;
  details: string;
}

export interface ItelvSpecRow {
  label: string;
  value: string;
}

export interface ItelvLivestockTelemetry {
  speciesId: ItelvSupportedSpeciesId;
  guideSourceTitle: string;
  stageTitle: string;
  kpi1Label: string;
  kpi1Value: string;
  kpi1Sub: string;
  kpi2Label: string;
  kpi2Value: string;
  kpi2Sub: string;
  kpi3Label: string;
  kpi3Value: string;
  kpi3Sub: string;
  kpi4Label: string;
  kpi4Value: string;
  kpi4Sub: string;
  heatStressAlert: boolean;
  heatAlertTitle?: string;
  heatAlertBody?: string;
  housingSpecs: ItelvSpecRow[];
  managementSpecs: ItelvSpecRow[];
  warnings: ItelvWarningItem[];
  prophylaxis: ItelvProphylaxisItem[];
  summaryNotes: string[];
  broilerCurveDay?: number;
  broilerActualWeightG?: number;
  broilerStdWeightG?: number;
}

export function computeItelvLivestockMetrics(params: {
  speciesId: ItelvSupportedSpeciesId;
  weightKg: number;
  count: number;
  ageDays?: number;
  ambientTempC?: number;
  lang: Language;
}): ItelvLivestockTelemetry {
  const { speciesId, weightKg, count, ageDays, ambientTempC, lang } = params;
  const safeCount = Math.max(1, count);
  const safeTemp = ambientTempC && !isNaN(ambientTempC) ? ambientTempC : 22;
  const totalLiveKg = Math.max(0.5, weightKg * safeCount);

  if (speciesId === 'broiler') {
    const inferredDay =
      ageDays && !isNaN(ageDays) && ageDays > 0
        ? Math.max(1, Math.min(49, ageDays))
        : weightKg < 0.25
        ? 7
        : weightKg < 0.7
        ? 15
        : weightKg < 1.3
        ? 24
        : 35;
    const std = interpolateBroilerDay(inferredDay);
    const actualG = Math.round(weightKg * 1000);
    const devPct = Number((((actualG - std.weightG) / std.weightG) * 100).toFixed(1));

    const maxBirdsPerSqm = safeTemp > 27 ? 9.5 : 11.5;
    const floorAreaSqm = Number((safeCount / maxBirdsPerSqm).toFixed(1));
    const starterBrooderSqm = Number((safeCount / 25).toFixed(1));
    const feederPans = Math.max(1, Math.ceil(safeCount / 55));
    const nippleDrinkers = Math.max(1, Math.ceil(safeCount / 10));
    const ventMin = Math.round(totalLiveKg * 0.7);
    const ventMax = Math.round(totalLiveKg * 5.0);
    const litterBagsKg = Math.round(floorAreaSqm * 4.5); // ~6cm wood shavings
    const heatAlert = safeTemp > std.targetTempC + 5;

    return {
      speciesId,
      guideSourceTitle: pick(lang, 'دليل المعهد التقني ITELV لتسمين الدجاج اللاحم', 'ITELV / Aviagen Broiler Management Guide', 'Guide ITELV Poulet de Chair', 'Guía ITELV Pollo de Engorde', 'ITELV Masthühner-Leitfaden', 'ITELV 肉鸡饲养与棚舍规范'),
      stageTitle: pick(lang, `اليوم ${inferredDay} — مقارنة السلالة ومبنى التسمين`, `Day ${inferredDay} — Growth Curve & Barn Sizing`, `Jour ${inferredDay} — Courbe & Bâtiment`, `Día ${inferredDay} — Curva y Nave`, `Tag ${inferredDay} — Wachstum & Stallnorm`, `第 ${inferredDay} 天 — 生长曲线与鸡舍参数`),
      kpi1Label: pick(lang, `الوزن القياسي (يوم ${inferredDay})`, `Std Weight (Day ${inferredDay})`, `Poids cible (J${inferredDay})`, `Peso meta (Día ${inferredDay})`, `Zielgewicht (Tag ${inferredDay})`, `第${inferredDay}天标准体重`),
      kpi1Value: `${std.weightG} g`,
      kpi1Sub: `${pick(lang, 'الفعلي', 'Actual', 'Réel', 'Real', 'Ist', '实测')}: ${actualG}g (${devPct > 0 ? '+' : ''}${devPct}%)`,
      kpi2Label: pick(lang, 'الحرارة المثلى للعمر', 'Target House Temp', 'Temp. idéale âge', 'Temp. ideal edad', 'Solltemperatur', '当前日龄目标舍温'),
      kpi2Value: `${std.targetTempC} °C`,
      kpi2Sub: `${std.lightHours}h ${pick(lang, 'إضاءة / يوم', 'light/day', 'lumière/j', 'luz/día', 'Licht/Tag', '光照/天')} · FCR ${std.cumFcr}`,
      kpi3Label: pick(lang, 'مساحة العنبر (ITELV)', 'Barn Area (ITELV)', 'Surface Bâtiment', 'Superficie Nave', 'Stallfläche (ITELV)', '鸡舍面积（ITELV）'),
      kpi3Value: `${floorAreaSqm} m²`,
      kpi3Sub: `${maxBirdsPerSqm} ${pick(lang, 'طائر/م² نهائي', 'birds/m² final', 'sujets/m²', 'aves/m²', 'Tiere/m²', '只/m²')} · ${starterBrooderSqm}m² ${pick(lang, 'تحضين', 'brood', 'garde', 'cría', 'Start', '育雏区')}`,
      kpi4Label: pick(lang, 'المعالف والتهوية القصوى', 'Feeders & Max Airflow', 'Mangeoires & Débit', 'Comederos y Aire', 'Tröge & Lüftung', '料盘与最大通风'),
      kpi4Value: `${feederPans} ${pick(lang, 'معلف دائري', 'pans', 'assiettes', 'platos', 'Schalen', '料盘')}`,
      kpi4Sub: `${nippleDrinkers} ${pick(lang, 'نيبل', 'nipples')} · ${ventMin}–${ventMax.toLocaleString()} m³/h`,
      heatStressAlert: heatAlert,
      heatAlertTitle: pick(lang, 'تنبيه إجهاد حراري للدجاج اللاحم!', 'Broiler Heat Stress Alert!'),
      heatAlertBody: pick(
        lang,
        `حرارة العنبر (${safeTemp}°م) أعلى من مثالية هذا العمر (${std.targetTempC}°م): خفض الكثافة لـ 9.5 طائر/م²، ارفع سرعة الهواء، وأضف فيتامين C والإلكترولايت في ماء الشرب صباحاً وظهراً.`,
        `House temp (${safeTemp}°C) exceeds target (${std.targetTempC}°C): drop density to ≤9.5 birds/m², boost airspeed, and add Vitamin C + electrolytes in cool drinking water.`
      ),
      housingSpecs: [
        { label: pick(lang, 'الكثافة الموصى بها (تسمين)', 'Finisher stocking density'), value: `${maxBirdsPerSqm} birds/m² (≤30 kg/m²) → ${floorAreaSqm} m²` },
        { label: pick(lang, 'مساحة التحضين الأسبوع الأول', 'Week 1 brooding zone (25/m²)'), value: `${starterBrooderSqm} m²` },
        { label: pick(lang, 'سمك الفرشة (نشارة/تبن مقطع)', 'Dry litter bedding (5–7 cm)'), value: `~${litterBagsKg} kg` },
        { label: pick(lang, 'حلمات الشرب / المعالف الدائرية', 'Nipple drinkers & Round pans'), value: `${nippleDrinkers} nipples · ${feederPans} pans` },
        { label: pick(lang, 'سعة التهوية (شتاء ↔ صيف)', 'Ventilation (Min Winter ↔ Max Summer)'), value: `${ventMin} – ${ventMax.toLocaleString()} m³/h` },
      ],
      managementSpecs: [
        { label: pick(lang, 'جدول الحرارة الأسبوعي', 'Temperature step-down curve'), value: '32.5°C (D1) → 27.5°C (D14) → 20–22°C (D35+)' },
        { label: pick(lang, 'ساعات الظلام للنمو السليم', 'Darkness hours (leg/ascites guard)'), value: `${24 - std.lightHours}h dark / ${std.lightHours}h light` },
        { label: pick(lang, 'حد الأمونيا NH₃ المسموح', 'Max ammonia NH₃ threshold'), value: '< 20 ppm' },
        { label: pick(lang, 'استهلاك العلف القياسي للعمر', 'Standard daily feed for age'), value: `${std.feedGDay} g/bird/day (Cum. FCR ${std.cumFcr})` },
      ],
      warnings: [
        {
          signal: pick(lang, 'تجمع الصيصان تحت الدفايات أو تباعدها للحواف', 'Chicks huddling under heaters vs crowding walls'),
          cause: pick(lang, 'برد زائد (تجمع) أو حر شديد وتيار هوائي (تباعد)', 'Draft/chilling (huddling) or overheating (spreading to walls)'),
          action: pick(lang, 'اضبط ارتفاع الدفايات ودرجة التحضين بـ 1–2°م واختبر حرارة الفرشة 30°م', 'Adjust heater height ±1–2°C and check litter floor temperature (30°C)'),
        },
        {
          signal: pick(lang, 'تحجر أو تبلل الفرشة والتهاب باطن القدم', 'Wet caked litter & footpad dermatitis'),
          cause: pick(lang, 'تسرب مشاريب النيبل، تهوية ضعيفة، أو كوكسيديا مبكرة', 'Leaking nipple lines, under-ventilation, or early coccidiosis'),
          action: pick(lang, 'افحص ضغط الماء، قلّب/استبدل الفرشة الرطبة، واستشر الطبيب البيطري', 'Check water pressure regulator, replace wet spots & consult vet'),
        },
      ],
      prophylaxis: [
        { timing: pick(lang, 'يوم 1–3', 'Days 1–3'), intervention: pick(lang, 'استقبال وفيتامينات/جلوكوز + نيوكاسل IB1', 'Hydration + Primary ND/IB spray/drop'), details: pick(lang, 'تحفيز المناعة وتجنب الجفاف', 'Early mucosal immunity & gut start') },
        { timing: pick(lang, 'يوم 12–14', 'Days 12–14'), intervention: pick(lang, 'جامبورو (IBD) منشط', 'IBD (Gumboro) drinking water'), details: pick(lang, 'تعطيش ساعتين + مثبت لقاح', '2h water withdrawal + vaccine stabilizer') },
        { timing: pick(lang, 'يوم 18–21', 'Days 18–21'), intervention: pick(lang, 'جرعة منشطة نيوكاسل (LaSota)', 'ND LaSota booster'), details: pick(lang, 'حماية فترة التسمين النهائي', 'Finisher respiratory protection') },
      ],
      summaryNotes: [
        pick(
          lang,
          `📊 معيار التسمين ITELV (يوم ${inferredDay}): الوزن القياسي ${std.weightG} جم (الفعلي ${actualG} جم | انحراف ${devPct > 0 ? '+' : ''}${devPct}%) | FCR مرجعي ${std.cumFcr} | حرارة مستهدفة ${std.targetTempC}°م`,
          `📊 ITELV Broiler Benchmark (Day ${inferredDay}): Std weight ${std.weightG}g (Actual ${actualG}g, ${devPct > 0 ? '+' : ''}${devPct}%) | Ref FCR ${std.cumFcr} | Target temp ${std.targetTempC}°C`
        ),
        pick(
          lang,
          `🏭 مبنى التسمين ITELV: مساحة ${floorAreaSqm} م² (${maxBirdsPerSqm} طائر/م²) | ${feederPans} معلف دائري | ${nippleDrinkers} نيبل | تهوية ${ventMin}–${ventMax.toLocaleString()} م³/ساعة`,
          `🏭 ITELV Broiler Housing: ${floorAreaSqm} m² barn (${maxBirdsPerSqm}/m²) | ${feederPans} pans | ${nippleDrinkers} nipples | Airflow ${ventMin}–${ventMax.toLocaleString()} m³/h`
        ),
      ],
      broilerCurveDay: inferredDay,
      broilerActualWeightG: actualG,
      broilerStdWeightG: std.weightG,
    };
  }

  if (speciesId === 'rabbit') {
    const isBreeder = weightKg >= 3.2;
    const rabbitsPerSqm = isBreeder ? 2.2 : 16; // 1 doe/nest cage (~0.45 m²) OR 15–18 fattening/m²
    const cageAreaSqm = Number((safeCount / rabbitsPerSqm).toFixed(2));
    const maternityCages = isBreeder ? safeCount : Math.ceil(safeCount / 7);
    const ventMin = Math.round(totalLiveKg * 2.0);
    const ventMax = Math.round(totalLiveKg * 4.5);
    const heatAlert = safeTemp >= 27;

    return {
      speciesId,
      guideSourceTitle: pick(lang, 'دليل المعهد التقني للحيوانات الصغيرة ITELV للأرانب (Cuniculture)', 'ITELV Cuniculture & Battery Cage Rabbit Guide', 'Guide ITELV Cuniculture (Lapins)', 'Guía ITELV Cunicultura (Conejos)', 'ITELV Kaninchenhaltung-Leitfaden', 'ITELV 兔场笼养与温控规范'),
      stageTitle: isBreeder ? pick(lang, 'أمهات وذكور التربية — عنبر الأقفاص الشبكية', 'Breeding Does & Nest Cages') : pick(lang, 'أرانب التسمين (بعد الفطام 35 يوم)', 'Fattening Growers (Post-Weaning)'),
      kpi1Label: pick(lang, 'مساحة الأقفاص (ITELV)', 'Cage Area (ITELV)'),
      kpi1Value: `${cageAreaSqm} m²`,
      kpi1Sub: isBreeder ? `${maternityCages} ${pick(lang, 'قفص ولادة (85×55 سم)', 'nest cages (85×55cm)')}` : `15–18 ${pick(lang, 'أرنب/م² تسمين', 'rabbits/m²')}`,
      kpi2Label: pick(lang, 'الحرارة المثلى والخطر', 'Ideal & Critical Temp'),
      kpi2Value: '15–20 °C',
      kpi2Sub: `${pick(lang, 'خطر ضربة الشمس', 'Heatstroke >')}: 28–30 °C`,
      kpi3Label: pick(lang, 'تجديد الهواء والأمونيا', 'Airflow & Ammonia'),
      kpi3Value: `${ventMin}–${ventMax} m³/h`,
      kpi3Sub: `NH₃ < 10–20 ppm · 60–75% RH`,
      kpi4Label: pick(lang, 'برنامج الإضاءة', 'Doe Photoperiod'),
      kpi4Value: isBreeder ? '16h Light' : '10h Light',
      kpi4Sub: pick(lang, 'تحفيز الخصوبة للأمهات', 'Oestrus & fertility stability'),
      heatStressAlert: heatAlert,
      heatAlertTitle: pick(lang, 'تحذير حرج: خطر ضربة شمس وعقم الذكور (>27°م)!', 'Critical Heat Alert: Rabbit Heatstroke & Sterility (>27°C)!'),
      heatAlertBody: pick(
        lang,
        `الأرانب لا تتعرق! عند حرارة ${safeTemp}°م شغّل التبريد/الخلايا التبخيرية فوراً، ضع قوارير ماء مثلجة في أقفاص الأمهات، وانقل كل العلف للمساء والليل فقط.`,
        `Rabbits cannot sweat! At ${safeTemp}°C run evaporative cooling immediately, place frozen water bottles in doe cages, and shift all feeding to evening/night.`
      ),
      housingSpecs: [
        { label: pick(lang, 'أبعاد قفص الأم والولادة (ITELV)', 'Maternity doe cage dimensions'), value: '85×55×45 cm + nest box (30×40 cm)' },
        { label: pick(lang, 'كثافة التسمين (الحد الأقصى)', 'Fattening density & max mass'), value: '15–18 rabbits/m² (≤35 kg/m²)' },
        { label: pick(lang, 'تهوية العنبر المطلوبة', 'Required air exchange'), value: `2–4 m³/h/kg → ${ventMin}–${ventMax} m³/h` },
        { label: pick(lang, 'الرطوبة والأمونيا (حساسية تنفسية)', 'Humidity & Max Ammonia NH₃'), value: '60–75% RH · NH₃ < 10–15 ppm' },
      ],
      managementSpecs: [
        { label: pick(lang, 'إدخال بيت الولادة والفرشة', 'Kindling nest box placement'), value: pick(lang, 'يوم 28 من الحمل (قبل الولادة بـ 3 أيام)', 'Day 28 of gestation (3 days pre-kindling)') },
        { label: pick(lang, 'الفطام القياسي للخرانق', 'Standard weaning age'), value: pick(lang, '30–35 يوماً (فصل الأمهات عن الصغار)', '30–35 days (move kits to grower cages)') },
        { label: pick(lang, 'الألياف الخام بالعلب لمنع الانتفاخ', 'Min crude fiber (enteritis guard)'), value: '14–16% CF + clean dry straw' },
      ],
      warnings: [
        {
          signal: pick(lang, 'إسهال مخاطي أو انتفاخ بطن بعد الفطام', 'Mucoid diarrhea or post-weaning bloat'),
          cause: pick(lang, 'تغيير علف مفاجئ، نقص ألياف (<13%)، أو كوكسيديا/كلوستريديا', 'Sudden diet switch, low fiber (<13%), or coccidiosis/enterotoxemia'),
          action: pick(lang, 'قدّم تبناً جافاً نظيفاً وماءً محمّضاً واستشر البيطري فوراً', 'Supply clean dry hay only temporarily and contact veterinarian'),
        },
        {
          signal: pick(lang, 'عطاس وإفرازات أنفية + قشور بالأذن/الأطراف', 'Sneezing/nasal discharge or ear/foot crusts'),
          cause: pick(lang, 'باستوريلا (Pasteurellosis/Snuffles) بسبب الأمونيا، أو جرب الأذن', 'Pasteurellosis triggered by ammonia drafts, or ear mites/sore hocks'),
          action: pick(lang, 'اعزل المصاب، حسّن التهوية دون تيارات، وأصلح أرضية القفص', 'Quarantine affected rabbits, eliminate NH₃ drafts & install footrests'),
        },
      ],
      prophylaxis: [
        { timing: pick(lang, 'يوم 35–42 (بعد الفطام)', 'Days 35–42 (Post-weaning)'), intervention: pick(lang, 'التسمم الفيروسي النزفي (VHD1/VHD2)', 'RHDV1 + RHDV2 Vaccination'), details: pick(lang, 'جرعة تحت الجلد بأعلى الرقبة', 'SC neck injection per vet schedule') },
        { timing: pick(lang, 'يوم 45–60', 'Days 45–60'), intervention: pick(lang, 'الميكسوماتوز (Myxomatosis) والوقاية من الكوكسيديا', 'Myxomatosis & Coccidiostat check'), details: pick(lang, 'عزل وحماية من البعوض', 'Mosquito netting + hygiene cycle') },
      ],
      summaryNotes: [
        pick(
          lang,
          `🐇 معايير ITELV للأرانب: مساحة ${cageAreaSqm} م² | حرارة مثلى 15–20°م (خطر >28°م) | تهوية ${ventMin}–${ventMax} م³/ساعة (أمونيا <15 ppm) | إضاءة أمهات 16 ساعة`,
          `🐇 ITELV Rabbit Standards: ${cageAreaSqm} m² cages | Optimal 15–20°C (heat risk >28°C) | Airflow ${ventMin}–${ventMax} m³/h (NH₃ <15 ppm) | 16h doe lighting`
        ),
      ],
    };
  }

  if (speciesId === 'sheep' || speciesId === 'dairy_goat') {
    const isGoat = speciesId === 'dairy_goat';
    const barnPerHead = weightKg < 25 ? 0.65 : isGoat ? 1.5 : 1.35; // ITELV 1.2-1.5 m² adult ewe/doe
    const barnAreaSqm = Number((safeCount * barnPerHead).toFixed(1));
    const troughCm = weightKg < 25 ? 25 : 38; // 35-40 cm per adult for simultaneous feeding
    const troughLengthM = Number(((safeCount * troughCm) / 100).toFixed(1));
    const ramsNeeded = Math.max(1, Math.ceil(safeCount / (isGoat ? 30 : 35)));
    const flushingBarleyG = Math.round(weightKg * 8); // +~350-450 g barley/concentrate boost pre-mating

    return {
      speciesId,
      guideSourceTitle: pick(
        lang,
        isGoat
          ? 'دليل المعهد التقني ITELV لتربية الماعز الحلوب والتهوية والتغذية'
          : 'دليل المعهد التقني ITELV للحظائر (Bergerie) والتدفيق الغذائي للأغنام (أولاد جلال/رامبي)',
        isGoat
          ? 'ITELV Dairy Goat Management, Barn Density & Nutrition Guide'
          : 'ITELV Sheep Bergerie Housing, Flushing & Local Breeds Guide'
      ),
      stageTitle: isGoat ? pick(lang, 'إدارة القطيع الحلوب والمرابي', 'Dairy Herd Housing & Nutrition') : pick(lang, 'إدارة الحظيرة والتدفيق التناسلي (Flushing)', 'Bergerie Sizing & Reproductive Flushing'),
      kpi1Label: pick(lang, 'مساحة الحظيرة (ITELV)', 'Barn Area (ITELV)'),
      kpi1Value: `${barnAreaSqm} m²`,
      kpi1Sub: `${barnPerHead} m²/${pick(lang, 'رأس', 'head')} + ${Number((barnAreaSqm * 1.5).toFixed(0))} m² ${pick(lang, 'حوش خارجي', 'outdoor run')}`,
      kpi2Label: pick(lang, 'طول المعلف المتزامن', 'Simultaneous Feeder Bunk'),
      kpi2Value: `${troughLengthM} m`,
      kpi2Sub: `${troughCm} cm/${pick(lang, 'رأس', 'head')} (${pick(lang, 'منع التدافع', 'zero crowding')})`,
      kpi3Label: pick(lang, 'دعم التدفيق (Flushing)', 'Flushing Energy Boost'),
      kpi3Value: `+${flushingBarleyG} g/${pick(lang, 'رأس', 'hd')}`,
      kpi3Sub: pick(lang, 'شعير/مركز قبل 21 يوم من الطلوقة', 'Barley/conc. 3 wks pre- & post-mating'),
      kpi4Label: pick(lang, 'نسبة الفحول للتلقيح', 'Breeding Sire Ratio'),
      kpi4Value: `1 : ${isGoat ? 30 : 35}`,
      kpi4Sub: `${ramsNeeded} ${pick(lang, isGoat ? 'تيوس' : 'كباش بالغة', 'mature bucks/rams')}`,
      heatStressAlert: safeTemp > 32,
      heatAlertTitle: pick(lang, 'تنبيه حر شديد في الحظيرة!', 'Barn Heat Stress Notice!'),
      heatAlertBody: pick(
        lang,
        `عند ${safeTemp}°م: ظلل الأحواش بالكامل، وفر مياه شرب باردة متواصلة، واجعل الرعي والوجبات المركزة فجراً ومساءً لتفادي إجهاض النعاج العشار أو عقم الكباش.`,
        `At ${safeTemp}°C: provide full shade, double fresh water flow, and shift grazing & concentrates to dawn/dusk.`
      ),
      housingSpecs: [
        { label: pick(lang, 'المساحة الداخلية المغطاة', 'Covered bergerie area'), value: `${barnPerHead} m²/head → ${barnAreaSqm} m²` },
        { label: pick(lang, 'طول المعلف والشارب', 'Feeder trough & water line'), value: `${troughLengthM} m (${troughCm} cm/head) · 1 trough / 35 head` },
        { label: pick(lang, 'التهوية الطبيعية ومنع التيارات', 'Ventilation & bedding'), value: pick(lang, 'شبابيك عالية >1.8م لمنع التيار المباشر + جفاف الفرشة', 'High ridge vents (>1.8m) + dry straw') },
      ],
      managementSpecs: [
        { label: pick(lang, 'بروتوكول Flushing (للتوائم)', 'ITELV Flushing protocol'), value: pick(lang, `+${flushingBarleyG} جم/رأس 3 أسابيع قبل وبعد التلقيح`, `+${flushingBarleyG} g/head 3 wks pre/post-mating`) },
        { label: pick(lang, 'الـ Steaming-up (آخر 6 أسابيع حمل)', 'Late gestation steaming-up'), value: pick(lang, '+300–500 جم مركز/يوم للنعجة التوأمية لمنع تسمم الحمل', '+300–500 g/day conc. last 6 wks gestation') },
        { label: pick(lang, 'التدرج العلفـي للحبوب (10–14 يوم)', 'Grain transition (acidosis prevention)'), value: pick(lang, 'تدرج بطيء مع توفر تبن/ألياف >35% وحجر لعق ملحي', '10–14d ramp-up + >35% forage + mineral blocks') },
      ],
      warnings: [
        {
          signal: pick(lang, 'نفوق مفاجئ للحملان السمينة أو إسهال داكن', 'Sudden death in fast-growing lambs or dark diarrhea'),
          cause: pick(lang, 'التسمم المعوي (Enterotoxemia / كلوستريديا) أو الحماض من الشعير', 'Enterotoxemia (Clostridium) or acute grain ruminal acidosis'),
          action: pick(lang, 'أوقف المركز فجأة، أضف بيكربونات الصوديوم/الألياف، واستشر البيطري فوراً للتلقيح العلاجي', 'Stop concentrate surge, offer dry hay & contact vet for enterotoxemia control'),
        },
        {
          signal: pick(lang, 'عرج وتورم الظلف أو قشور بالفم/الأنف', 'Lameness/foot rot or scabs around mouth'),
          cause: pick(lang, 'فرشة رطبة مسببة لتعفن الظلف (Piétin) أو الجدري/التهاب الفم المعدي', 'Wet muddy bedding (Foot rot) or Orf/Sheep pox'),
          action: pick(lang, 'حمام ظلف بكبريتات الزنك 10% + جفف الحظيرة واعزل الحالات واستشر البيطري', 'Run 10% zinc sulfate footbath, dry bedding, quarantine & consult vet'),
        },
      ],
      prophylaxis: [
        { timing: pick(lang, 'قبل الولادة بـ 4–6 أسابيع', '4–6 wks pre-lambing'), intervention: pick(lang, 'التسمم المعوي الكلوستريدي (تذكير الأمهات)', 'Clostridial 8-way / Enterotoxemia booster'), details: pick(lang, 'نقل مناعة السرسوب للمواليد', 'Transfers colostral immunity to lambs/kids') },
        { timing: pick(lang, 'موسمي (ربيع/خريف)', 'Seasonal (Spring/Autumn)'), intervention: pick(lang, 'الحمى القلاعية + جدري الأغنام + الباستوريلا + الديدان', 'FMD, Sheep Pox, Pasteurella & Deworming'), details: pick(lang, 'حسب حملة المصالح الفلاحية والبيطري', 'Aligned with veterinary campaign') },
      ],
      summaryNotes: [
        pick(
          lang,
          `🐑 معيار الحظيرة والتدفيق ITELV: مساحة ${barnAreaSqm} م² | معلف ${troughLengthM} م (${troughCm} سم/رأس) | دعم Flushing +${flushingBarleyG} جم شعير/يوم لرفع التوائم`,
          `🐑 ITELV Barn & Flushing: ${barnAreaSqm} m² covered area | ${troughLengthM} m trough (${troughCm} cm/head) | Flushing +${flushingBarleyG} g/day barley`
        ),
      ],
    };
  }

  if (speciesId === 'dairy_cow' || speciesId === 'beef_cow') {
    const isDairy = speciesId === 'dairy_cow';
    const areaPerHead = isDairy ? 7.5 : weightKg > 350 ? 5.5 : 3.8;
    const barnAreaSqm = Number((safeCount * areaPerHead).toFixed(1));
    const bunkCm = weightKg > 400 ? 70 : 50;
    const bunkLengthM = Number(((safeCount * bunkCm) / 100).toFixed(1));
    // Approximate THI (assuming 55% RH baseline if RH unknown)
    const rhAssumed = 55;
    const thi = Math.round(0.8 * safeTemp + (rhAssumed / 100) * (safeTemp - 14.4) + 46.4);
    const heatAlert = thi >= 72;

    return {
      speciesId,
      guideSourceTitle: pick(
        lang,
        isDairy ? 'دليل المعهد التقني ITELV لإسطبلات ومراعي الأبقار الحلوب' : 'دليل المعهد التقني ITELV لتسمين العجول وإدارة المرابط',
        isDairy ? 'ITELV Dairy Cow Étable Housing, THI & Ration Guide' : 'ITELV Beef Feedlot Housing, Ration & Bunk Management Guide'
      ),
      stageTitle: isDairy ? pick(lang, 'تخطيط الإسطبل والوقاية من الإجهاد الحراري (THI)', 'Stall Layout & Heat Stress THI') : pick(lang, 'حظيرة التسمين والطاولة العلفية', 'Feedlot Bunk & Growth Control'),
      kpi1Label: pick(lang, 'مساحة الإسطبل (ITELV)', 'Barn Area (ITELV)'),
      kpi1Value: `${barnAreaSqm} m²`,
      kpi1Sub: `${areaPerHead} m²/${pick(lang, 'رأس', 'head')} · ${pick(lang, 'فرشة جافة مريحة', 'dry bedding')}`,
      kpi2Label: pick(lang, 'طول المعلف (Mangeoire)', 'Feed Bunk Length'),
      kpi2Value: `${bunkLengthM} m`,
      kpi2Sub: `${bunkCm} cm/${pick(lang, 'رأس', 'head')} · ${pick(lang, 'ماء حر دائم', 'ad-lib water')}`,
      kpi3Label: pick(lang, 'مؤشر الحرارة والرطوبة (THI)', 'Heat Stress Index (THI)'),
      kpi3Value: `THI ${thi}`,
      kpi3Sub: thi >= 72 ? pick(lang, '⚠️ إجهاد حراري (>72)', '⚠️ Heat Stress (>72)') : pick(lang, '✅ منطقة راحة (<72)', '✅ Comfort Zone (<72)'),
      kpi4Label: pick(lang, 'الحد الأدنى للألياف NDF/خشن', 'Min Effective Forage (Acidosis Guard)'),
      kpi4Value: isDairy ? '40–45% DM' : '25–30% DM',
      kpi4Sub: pick(lang, 'نسبة المادة المالئة لمنع الحماض', 'Minimum roughage share in DM'),
      heatStressAlert: heatAlert,
      heatAlertTitle: pick(lang, `مؤشر الإجهاد الحراري THI = ${thi} (أعلى من حد 72 للبقرة)!`, `Dairy Heat Stress THI = ${thi} (>72 Threshold)!`),
      heatAlertBody: pick(
        lang,
        'انخفاض الحليب قد يصل لـ 15–25%: شغّل مراوح التبريد ورذاذ الاستحمام في رواق الانتظار، أضف 150–200 جم بيكربونات صوديوم/رأس بالعلف، وقدم 65% من العليقة ليلاً.',
        'Milk yield can drop 15–25%: run fans + intermittent sprinklers, buffer diets with 150–200 g/day sodium bicarbonate, and feed 65% of TMR at dusk/night.'
      ),
      housingSpecs: [
        { label: pick(lang, 'المساحة في التربية الحرة / المرابط', 'Loose housing / cubicle size'), value: `${areaPerHead} m²/head → ${barnAreaSqm} m² (cubicles 2.4×1.2 m)` },
        { label: pick(lang, 'طول الطاولة العلفية والشارب', 'Linear feed bunk & water trough'), value: `${bunkLengthM} m (${bunkCm} cm/head) · 10 cm water/cow` },
        { label: pick(lang, 'سرعة التهوية (صيف حار)', 'Summer airflow capacity'), value: `${Math.round(safeCount * 450).toLocaleString()}–${Math.round(safeCount * 700).toLocaleString()} m³/h` },
      ],
      managementSpecs: [
        { label: pick(lang, 'مراقبة الحموضة الكرشية (SARA)', 'Subacute ruminal acidosis guard'), value: pick(lang, 'نسبة المركز ≤55% + قش/سيلاج ≥35–40% + خميرة/بيكربونات', 'Concentrate ≤55% + long fiber + NaHCO₃ buffer') },
        { label: pick(lang, 'فترة الجفاف (Tarissement 60 يوم)', 'Dry cow transition (21d pre-calving)'), value: pick(lang, 'كالسيوم منخفض + أملاح أنيونية لمنع حمى الحليب', 'Low-Ca pre-fresh DCAD to prevent milk fever') },
      ],
      warnings: [
        {
          signal: pick(lang, 'انخفاض دهن الحليب <3.2% أو روث مائي بفقاعات وحبوب غير مهضومة', 'Milk fat drop (<3.2%) or bubbly watery manure with whole grain'),
          cause: pick(lang, 'حماض الكرش تحت الحاد (SARA) لفرط الحبوب المطحونة ونقص التبن', 'Subacute Ruminal Acidosis (SARA) from excessive fine grain / low NDF'),
          action: pick(lang, 'أرفع التبن الطويل (3–5 سم)، خفّض الشعير/الذرة، وأضف بيكربونات الصوديوم 150 جم/رأس', 'Increase long dry hay, step down grain, add NaHCO₃ & call nutritionist/vet'),
        },
        {
          signal: pick(lang, 'تورم الضرع / كتل بالحليب أو عرج وتقوّس الظهر', 'Swollen udder/clots in milk or arched-back lameness'),
          cause: pick(lang, 'التهاب الضرع (Mammite) أو التهاب الصفائح الحساسة للظلف', 'Clinical mastitis or laminitis from wet concrete / acidosis'),
          action: pick(lang, 'افحص باختبار كاليفورنيا (CMT)، عقم الحلمات قبل/بعد الحلب، واتصل بالبيطري', 'Run CMT paddle test, enforce teat-dipping hygiene & consult veterinarian'),
        },
      ],
      prophylaxis: [
        { timing: pick(lang, 'دوري سنوياً', 'Annual / Campaign'), intervention: pick(lang, 'الحمى القلاعية (FMD) + داء الكلب + البروسيلا', 'FMD, Rabies & Brucellosis program'), details: pick(lang, 'وفق البروتوكول البيطري الوطني الرسمي', 'Mandatory national veterinary prophylaxis') },
        { timing: pick(lang, 'جفاف الضرع (قبل الولادة بـ 60 يوم)', 'Dry-off (-60d pre-calving)'), intervention: pick(lang, 'تغطيس/أنابيب الجفاف + حمام ظلف فورمالين/نحاس', 'Dry-cow udder sealant & weekly 5% CuSO₄ footbath'), details: pick(lang, 'حماية الضرع والأظلاف للموسم القادم', 'Mastitis & digital dermatitis prevention') },
      ],
      summaryNotes: [
        pick(
          lang,
          `🐄 معيار ITELV للأبقار: مساحة إسطبل ${barnAreaSqm} م² | معلف ${bunkLengthM} م | مؤشر الحرارة الرطوبي THI=${thi} (${thi >= 72 ? 'تفعيل التبريد!' : 'طبيعي'})`,
          `🐄 ITELV Cattle Standards: ${barnAreaSqm} m² barn | ${bunkLengthM} m bunk | Heat Index THI=${thi} (${thi >= 72 ? 'Cooling alert!' : 'Comfort zone'})`
        ),
      ],
    };
  }

  if (speciesId === 'honeybee') {
    const langstrothSupers = safeCount;
    const varroaLimitBees = 3; // 3 mites per 100 bees (3%) intervention threshold
    const framesTotal = safeCount * 10;

    return {
      speciesId,
      guideSourceTitle: pick(lang, 'دليل المعهد التقني ITELV لتربية النحل (التلي والصحراوي)', 'ITELV Apiculture Management & Varroa Control Guide', 'Guide ITELV Apiculture (Ruche Langstroth)', 'Guía ITELV Apicultura', 'ITELV Imkerei-Leitfaden', 'ITELV 养蜂与蜂病防控规范'),
      stageTitle: pick(lang, 'إدارة خلايا لانغستروث ومراقبة الفاروا والترحال', 'Langstroth Hive Setup, Transhumance & Varroa Thresholds'),
      kpi1Label: pick(lang, 'نظام الخلايا (ITELV 90%)', 'Standard Hive Box'),
      kpi1Value: `Langstroth 10F`,
      kpi1Sub: `${framesTotal} ${pick(lang, 'إطار حضنة/عسل كلي', 'total brood frames')} · ${langstrothSupers} ${pick(lang, 'عاسلات محتملة', 'potential supers')}`,
      kpi2Label: pick(lang, 'حرارة الكشف المثلى', 'Safe Inspection Temp'),
      kpi2Value: '> 16–18 °C',
      kpi2Sub: pick(lang, 'تجنب فتح الخلية بالرياح والبرد', 'Never open brood below 15°C'),
      kpi3Label: pick(lang, 'عتبة خطر الفاروا (Varroa)', 'Varroa Action Threshold'),
      kpi3Value: '> 3% (3/100)',
      kpi3Sub: pick(lang, 'علاج عضوي (أوكساليك/ثيمول) خارج موسم العسل', 'Organic oxalic/thymol outside honey flow'),
      kpi4Label: pick(lang, 'مساحة المنحل والتوجيه', 'Apiary Layout & Direction'),
      kpi4Value: `${Math.round(safeCount * 4)} m²`,
      kpi4Sub: pick(lang, 'واجهة جنوب شرق + مصدات رياح', 'SE sunrise facing + windbreak'),
      heatStressAlert: safeTemp > 36,
      heatAlertTitle: pick(lang, 'حرارة شديدة بالمنحل (>36°م): خطر ذوبان الشمع!', 'Apiary Heat Wave (>36°C): Comb Melt Risk!'),
      heatAlertBody: pick(
        lang,
        'ظلّل الخلايا بغطاء عازل أبيض أو قصب، افتح بوابات التهوية الكاملة، ووفر شارب ماء قريب مزود بفلين عائم لتبريد الخلية وتفادي إجهاد الحضنة.',
        'Shade lids, widen bottom entrances for ventilation, and place shallow waterers with floating corks within 10m for hive evaporative cooling.'
      ),
      housingSpecs: [
        { label: pick(lang, 'الخلايا المعتمدة (ITELV الجزائر)', 'Preferred hive systems'), value: 'Langstroth (90%) 44.8×23.2cm · Dadant (10%)' },
        { label: pick(lang, 'التباعد والتثبيت بالمربى', 'Hive spacing & stand height'), value: '1.5–2.0m spacing · 30–40cm off damp soil' },
        { label: pick(lang, 'الترحال الموسمي (Transhumance)', 'Algerian/Med transhumance calendar'), value: pick(lang, 'ربيع (حمضيات/إكليل) ← صيف (كاليتوس) ← خريف (سدر)', 'Spring (Citrus) → Summer (Eucalyptus) → Autumn (Sidr/Jujube)') },
      ],
      managementSpecs: [
        { label: pick(lang, 'قاعدة فحص الكثافة والتطريد', 'Swarm & queen check frequency'), value: pick(lang, 'كل 7–10 أيام ربيعاً: هدم البيوت الملكية أو التقسيم', 'Every 7–10d in spring: split or control swarm cells') },
        { label: pick(lang, 'تغذية مسائية (1:1 ربيع / 2:1 خريف)', 'Robbing-safe evening feeding'), value: pick(lang, 'أوقف كل التغذية السكرية 15 يوم قبل وضع العاسلة', 'Stop sugar syrup 15 days before supering') },
      ],
      warnings: [
        {
          signal: pick(lang, 'نحل بأجنحة مشوهة أو تساقط حلم بني على الصدر', 'Deformed-wing bees or visible reddish-brown mites'),
          cause: pick(lang, `إصابة بطفيل الفاروا (Varroa destructor) تتجاوز ${varroaLimitBees} لكل 100 نحلة`, `Varroa infestation >${varroaLimitBees}% transmitting Deformed Wing Virus`),
          action: pick(lang, 'افحص بالغسيل السكري/الكحولي وعالج بالأوكساليك أو الثيمول بعد الفرز مباشرة', 'Run sugar-roll test & treat with approved oxalic/thymol strips post-harvest'),
        },
        {
          signal: pick(lang, 'حضنة مثقبة متقطعة ورائحة عفنة مطاطية في اليرقات', 'Spotty perforated cappings with ropy foul-smelling larvae'),
          cause: pick(lang, 'اشتباه تعفن الحضنة الأمريكي (AFB) أو الأوروبي أو النوزيما', 'Suspected American/European Foulbrood or Nosema'),
          action: pick(lang, 'أغلق الخلية فوراً، عقم العتلة باللهب، واستدعِ الطبيب البيطري المختص بالنحل', 'Quarantine hive, flame-sterilize hive tool & consult apiary veterinarian'),
        },
      ],
      prophylaxis: [
        { timing: pick(lang, 'خريف (بعد فرز العسل)', 'Autumn (Post-harvest)'), intervention: pick(lang, 'مكافحة الفاروا + توحيد الطوائف الضعيفة', 'Varroa organic treatment + unite weak colonies'), details: pick(lang, 'ضمان شتاء قوي بـ >6 إطارات نحل', 'Enter winter with ≥6 dense bee frames') },
        { timing: pick(lang, 'شتاء (انعدام الحضنة)', 'Winter (Broodless period)'), intervention: pick(lang, 'تقطير حمض الأوكساليك + عجينة كاندي', 'Oxalic acid dribble + winter fondant'), details: pick(lang, 'كفاءة >95% ضد الفاروا دون بقايا بالعسل', '>95% mite knockdown with zero honey residue') },
      ],
      summaryNotes: [
        pick(
          lang,
          `🐝 مرجع النحل ITELV: ${safeCount} خلية (${framesTotal} إطار) | كشف فوق 16°م | عتبة الفاروا ${varroaLimitBees}% | ترحال: حمضيات ← كاليتوس ← سدر`,
          `🐝 ITELV Apiculture: ${safeCount} Langstroth hives (${framesTotal} frames) | Inspect >16°C | Varroa threshold >3%`
        ),
      ],
    };
  }

  if (speciesId === 'camel') {
    const yardAreaSqm = safeCount * 15;
    return {
      speciesId,
      guideSourceTitle: pick(lang, 'دليل المعهد التقني ITELV / ITDAS لتربية الإبل في المناطق الجافة وشبه الجافة', 'ITELV / ITDAS Arid-Zone Camel Husbandry Guide'),
      stageTitle: pick(lang, 'إدارة قطيع الإبل والأملاح المعدنية والوقاية الصحراوية', 'Desert Yard, Mineral Balance & Health Management'),
      kpi1Label: pick(lang, 'مساحة الحظيرة/المربض', 'Corral Area (ITELV)'),
      kpi1Value: `${yardAreaSqm} m²`,
      kpi1Sub: `15 m²/${pick(lang, 'رأس بالغة', 'mature camel')} + ${pick(lang, 'تظليل جزئي', 'partial shade')}`,
      kpi2Label: pick(lang, 'المكعبات المعدنية الضرورية', 'Essential Mineral Lick'),
      kpi2Value: `NaCl + P + Cu`,
      kpi2Sub: pick(lang, 'وقاية من مرض الكراف (لين العظام)', 'Prevents Krafft osteomalacia & Pica'),
      kpi3Label: pick(lang, 'القدرة الاستيعابية للشرب', 'Watering Capacity'),
      kpi3Value: `${safeCount * 35} L/d`,
      kpi3Sub: pick(lang, 'أو 90–120 لتر كل 3 أيام بالرعي', 'Or 90–120 L every 3–4 days grazing'),
      kpi4Label: pick(lang, 'مدة الحمل وتأمين الحوار', 'Gestation & Calf Colostrum'),
      kpi4Value: '12–13 mo',
      kpi4Sub: pick(lang, 'أول رضعة لبأ خلال 4 ساعات', 'Colostrum critical within <4–6 hours'),
      heatStressAlert: false,
      housingSpecs: [
        { label: pick(lang, 'المساحة والسياج', 'Pen size & fence height'), value: `15–20 m²/head → ${yardAreaSqm} m² (fence ≥1.8m)` },
        { label: pick(lang, 'تصريف الرمل ومنع الرطوبة', 'Dry sandy bedding'), value: pick(lang, 'أرضية رملية جافة مرتفعة لمنع التهاب الضرع والخف', 'Elevated dry sand pad for footpad health') },
      ],
      managementSpecs: [
        { label: pick(lang, 'توازن الشعير ونوى التمر والألياف', 'Energy & date-pit meal balance'), value: pick(lang, 'طحن نوى التمر جيداً + تبن/شجيرات ملحة + أملاح', 'Finely ground date pits + roughage + mineral salt') },
        { label: pick(lang, 'ألياف الكرش المطلوبة', 'Minimum forage fiber'), value: '> 55–65% coarse browse / straw' },
      ],
      warnings: [
        {
          signal: pick(lang, 'ضعف وتورم مفاصل أو قرض العظام (Pica)', 'Bone chewing (Pica), stiff gait, or weak ribs'),
          cause: pick(lang, 'نقص الفوسفور والكالسيوم والنحاس (مرض الكراف الصحراوي)', 'Phosphorus / Calcium / Copper deficiency (Krafft disease)'),
          action: pick(lang, 'وفّر حجارة لعق فوسفاتية ونحاسية يومياً واستشر البيطري', 'Provide P-Cu mineral blocks & consult camel veterinarian'),
        },
        {
          signal: pick(lang, 'هزال مستمر وحمى متقطعة أو حكّة بالجلد', 'Progressive wasting, fever spikes, or skin crusts'),
          cause: pick(lang, 'مرض الذباب (Trypanosomiasis / Surra) أو الجرب (Gale)', 'Trypanosomiasis (El-Debab / Surra) or Sarcoptic mange'),
          action: pick(lang, 'اعزل، افحص مسحة دم مخبرية، وطبق العلاج البيطري النوعي', 'Isolate, request blood smear microscopy & veterinary treatment'),
        },
      ],
      prophylaxis: [
        { timing: pick(lang, 'قبل وبعد موسم الذباب', 'Pre/post fly season'), intervention: pick(lang, 'فحص ومكافحة الطفيليات الداخلية والخارجية + الذباب', 'Trypanosoma screening & mange/tick treatment'), details: pick(lang, 'حماية الحملان ومنع الإجهاض', 'Prevents late-term abortion & wasting') },
      ],
      summaryNotes: [
        pick(lang, `🐪 دليل الإبل ITELV/ITDAS: حظيرة رملية ${yardAreaSqm} م² | إلزامي حجر أملاح NaCl+P+Cu للوقاية من الكراف | فحص دوري ضد الذباب والجرب`, `🐪 ITELV/ITDAS Camel Guide: ${yardAreaSqm} m² sandy yard | Essential NaCl+P+Cu salt blocks | Periodic Debab/mange checks`),
      ],
    };
  }

  // poultry_hatchery
  const traysCount = Math.max(1, Math.ceil(safeCount / 150));
  const setterDay = ageDays && !isNaN(ageDays) && ageDays > 0 ? Math.min(21, ageDays) : 10;
  const isLockdown = setterDay >= 18;
  const estChicks = Math.round(safeCount * 0.85);

  return {
    speciesId,
    guideSourceTitle: pick(lang, 'دليل المعهد التقني ITELV للفقاسات ومعامل التفريخ والأمن الحيوي', 'ITELV Hatchery, Setter-Hatcher & Chick Sanitation Guide'),
    stageTitle: isLockdown ? pick(lang, `اليوم ${setterDay} — مرحلة المفقس الحرجة (Lockdown)`, `Day ${setterDay} — Hatcher Lockdown Phase`) : pick(lang, `اليوم ${setterDay} — مرحلة التحضين والتقليب`, `Day ${setterDay} — Setter Turning Phase`),
    kpi1Label: pick(lang, 'حرارة ورطوبة المرحلة الحالية', 'Stage Temp & Humidity'),
    kpi1Value: isLockdown ? '37.2°C / 72% RH' : '37.7°C / 55% RH',
    kpi1Sub: isLockdown ? pick(lang, 'أوقف التقليب نهائياً!', 'STOP turning eggs!') : pick(lang, 'تقليب 45° كل ساعة', 'Turn 45° hourly'),
    kpi2Label: pick(lang, 'الصيصان المتوقعة (85%)', 'Expected Chicks (85%)'),
    kpi2Value: `~${estChicks.toLocaleString()}`,
    kpi2Sub: `${safeCount.toLocaleString()} ${pick(lang, 'بيضة مخصبة', 'fertile eggs')} · ${traysCount} ${pick(lang, 'أدراج', 'trays')}`,
    kpi3Label: pick(lang, 'فقدان الوزن المثالي باليوم 18', 'Target Egg Weight Loss (D18)'),
    kpi3Value: '11–13 %',
    kpi3Sub: pick(lang, 'مؤشر دقة الرطوبة ونضج الغرفة الهوائية', 'Air-cell maturation benchmark'),
    kpi4Label: pick(lang, 'تطهير البيض والأمن الحيوي', 'Egg Disinfection & Biosecurity'),
    kpi4Value: '16–18 °C / 75%',
    kpi4Sub: pick(lang, 'تخزين البيض قبل الإدخال < 7 أيام', 'Pre-set storage ≤7d max'),
    heatStressAlert: false,
    housingSpecs: [
      { label: pick(lang, 'ضبط الحاضنة (أيام 1–18)', 'Setter targets (Days 1–18)'), value: '37.7°C · 53–55% RH · 24 turns/day' },
      { label: pick(lang, 'ضبط المفقس (أيام 19–21)', 'Hatcher lockdown (Days 19–21)'), value: '37.2°C · 70–75% RH · 0 turns' },
      { label: pick(lang, 'تخزين البيض المخصب (ITELV)', 'Hatching egg holding room'), value: '16–18°C · 75–80% RH · turn daily if >4d' },
    ],
    managementSpecs: [
      { label: pick(lang, 'الفحص الضوئي (Mirage/Candling)', 'Candling milestones'), value: pick(lang, 'اليوم 7 (استبعاد اللائح) + اليوم 18 (النقل للمفقس)', 'Day 7 (clear infertiles) + Day 18 (transfer)') },
      { label: pick(lang, 'فحص الصيصان عند الخروج', 'Day-old chick quality check'), value: pick(lang, 'سرة مغلقة نظيفة، حيوية، عدم انتفاخ البطن', 'Closed dry navel, bright eyes, firm hocks') },
    ],
    warnings: [
      {
        signal: pick(lang, 'سرة مفتوحة رطبة أو نفوق أول 3 أيام مع رائحة كريهة', 'Unhealed wet navels or Days 1–3 omphalitis mortality'),
        cause: pick(lang, 'عدوى بكتيرية (E. coli / Pseudomonas) من بيض متسخ أو مفقس غير معقم', 'Yolk sac infection (Omphalitis) from floor eggs or poor hatcher sanitation'),
        action: pick(lang, 'امنع إدخال البيض المتسخ، طهر بالرباعي أمونيوم/بيروكسيد، وعاير الرطوبة', 'Reject dirty floor eggs, sanitize baskets & verify hatcher humidity/ventilation'),
      },
      {
        signal: pick(lang, 'فقس متأخر (بعد يوم 21) أو صيصان ملتصقة بالقشرة', 'Delayed hatch (>21.5d) or chicks stuck in dry membrane'),
        cause: pick(lang, 'برودة بالحاضنة أو انخفاض الرطوبة أثناء النقر (<65%)', 'Low setter temp (slow) or low hatcher RH (<65% sticky)'),
        action: pick(lang, 'عاير الحساسات بميزان طبي زئبقي/رقمي معياري وتأكد من نظافة منافذ الهواء', 'Calibrate thermometer against certified glass/medical probe & clean dampers'),
      },
    ],
    prophylaxis: [
      { timing: pick(lang, 'قبل التحضين بـ 24 ساعة', '24h pre-set'), intervention: pick(lang, 'تطهير الحاضنة والبيض بمطهرات معتمدة', 'Sanitize setter/hatcher & disinfect clean eggs'), details: pick(lang, 'تدفئة الماكينة 6 ساعات قبل رص الأدراج', 'Pre-warm machine 6h before egg loading') },
      { timing: pick(lang, 'اليوم 1 بعد الفقس', 'Day 1 post-hatch'), intervention: pick(lang, 'لقاح ماريك + رذاذ IB/ND بالمفقس', 'Marek + coarse ND/IB hatchery spray'), details: pick(lang, 'بإشراف الطبيب البيطري المعتمد', 'Administered under poultry vet supervision') },
    ],
    summaryNotes: [
      pick(
        lang,
        `🐣 بروتوكول المفرخة ITELV (يوم ${setterDay}): ${isLockdown ? 'مفقس 37.2°م و72% رطوبة (بدون تقليب)' : 'حاضنة 37.7°م و55% رطوبة (تقليب كل ساعة)'} | المتوقع ~${estChicks} صوص`,
        `🐣 ITELV Hatchery (Day ${setterDay}): ${isLockdown ? 'Hatcher 37.2°C / 72% RH (STOP turning)' : 'Setter 37.7°C / 55% RH (turn hourly)'} | Est ~${estChicks} chicks`
      ),
    ],
  };
}
