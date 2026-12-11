import { Language } from '../types';

export interface IsaWeeklyPoint {
  week: number;
  bodyWeightG: number;
  feedIntakeGDay: number;
  layPct: number;
  lightHours: number;
  lightLux: number;
  calciumPct: number;
  coarseCaSharePct: number;
  phaseKey: 'starter' | 'grower' | 'developer' | 'prelay' | 'peak' | 'late';
}

/**
 * Reference weekly curve derived from ISA Brown Commercial Management Guide
 * & ITELV (Institut Technique des Élevages - Algeria) battery cage standards.
 */
export const ISA_BROWN_WEEKLY_CURVE: IsaWeeklyPoint[] = [
  { week: 1, bodyWeightG: 65, feedIntakeGDay: 12, layPct: 0, lightHours: 22, lightLux: 35, calciumPct: 1.0, coarseCaSharePct: 0, phaseKey: 'starter' },
  { week: 2, bodyWeightG: 125, feedIntakeGDay: 19, layPct: 0, lightHours: 18, lightLux: 25, calciumPct: 1.0, coarseCaSharePct: 0, phaseKey: 'starter' },
  { week: 4, bodyWeightG: 265, feedIntakeGDay: 31, layPct: 0, lightHours: 14, lightLux: 15, calciumPct: 1.0, coarseCaSharePct: 0, phaseKey: 'starter' },
  { week: 6, bodyWeightG: 455, feedIntakeGDay: 42, layPct: 0, lightHours: 12, lightLux: 10, calciumPct: 0.95, coarseCaSharePct: 0, phaseKey: 'grower' },
  { week: 9, bodyWeightG: 740, feedIntakeGDay: 54, layPct: 0, lightHours: 10, lightLux: 10, calciumPct: 0.95, coarseCaSharePct: 0, phaseKey: 'grower' },
  { week: 12, bodyWeightG: 1025, feedIntakeGDay: 64, layPct: 0, lightHours: 10, lightLux: 10, calciumPct: 0.95, coarseCaSharePct: 0, phaseKey: 'developer' },
  { week: 15, bodyWeightG: 1280, feedIntakeGDay: 73, layPct: 0, lightHours: 10, lightLux: 10, calciumPct: 1.0, coarseCaSharePct: 20, phaseKey: 'developer' },
  { week: 17, bodyWeightG: 1410, feedIntakeGDay: 79, layPct: 0, lightHours: 12, lightLux: 15, calciumPct: 2.2, coarseCaSharePct: 40, phaseKey: 'prelay' },
  { week: 18, bodyWeightG: 1475, feedIntakeGDay: 85, layPct: 3, lightHours: 13, lightLux: 15, calciumPct: 2.5, coarseCaSharePct: 50, phaseKey: 'prelay' },
  { week: 20, bodyWeightG: 1620, feedIntakeGDay: 96, layPct: 50, lightHours: 14.5, lightLux: 18, calciumPct: 3.7, coarseCaSharePct: 60, phaseKey: 'peak' },
  { week: 22, bodyWeightG: 1730, feedIntakeGDay: 107, layPct: 86, lightHours: 15.5, lightLux: 18, calciumPct: 3.85, coarseCaSharePct: 65, phaseKey: 'peak' },
  { week: 25, bodyWeightG: 1805, feedIntakeGDay: 112, layPct: 95.5, layPctRounded: undefined, lightHours: 16, lightLux: 18, calciumPct: 3.9, coarseCaSharePct: 65, phaseKey: 'peak' } as IsaWeeklyPoint,
  { week: 30, bodyWeightG: 1845, feedIntakeGDay: 114, layPct: 94.5, lightHours: 16, lightLux: 18, calciumPct: 3.95, coarseCaSharePct: 65, phaseKey: 'peak' },
  { week: 40, bodyWeightG: 1890, feedIntakeGDay: 115, layPct: 91.5, lightHours: 16, lightLux: 18, calciumPct: 4.0, coarseCaSharePct: 68, phaseKey: 'peak' },
  { week: 50, bodyWeightG: 1920, feedIntakeGDay: 115, layPct: 88.0, lightHours: 16, lightLux: 18, calciumPct: 4.1, coarseCaSharePct: 70, phaseKey: 'late' },
  { week: 65, bodyWeightG: 1945, feedIntakeGDay: 114, layPct: 82.0, lightHours: 16, lightLux: 18, calciumPct: 4.2, coarseCaSharePct: 72, phaseKey: 'late' },
  { week: 80, bodyWeightG: 1965, feedIntakeGDay: 112, layPct: 75.5, lightHours: 16, lightLux: 18, calciumPct: 4.25, coarseCaSharePct: 75, phaseKey: 'late' },
  { week: 90, bodyWeightG: 1975, feedIntakeGDay: 110, layPct: 70.0, lightHours: 16, lightLux: 18, calciumPct: 4.3, coarseCaSharePct: 75, phaseKey: 'late' },
];

export interface LayerVaccinationMilestone {
  ageLabel: Record<Language, string>;
  vaccine: Record<Language, string>;
  route: Record<Language, string>;
  purpose: Record<Language, string>;
}

export const LAYER_VACCINATION_MILESTONES: LayerVaccinationMilestone[] = [
  {
    ageLabel: { ar: 'اليوم 1 (بالمفقس)', en: 'Day 1 (Hatchery)', fr: 'Jour 1 (Couvoir)', es: 'Día 1 (Incubadora)', de: 'Tag 1 (Brüterei)', zh: '第1日龄（孵化场）' },
    vaccine: { ar: 'ماريك (Marek HVT/Rispens)', en: 'Marek’s Disease (HVT / Rispens)', fr: 'Maladie de Marek', es: 'Enfermedad de Marek', de: 'Marek-Krankheit', zh: '马立克氏病疫苗' },
    route: { ar: 'حقن تحت الجلد / In-ovo', en: 'Subcutaneous / In-ovo', fr: 'Sous-cutané / In-ovo', es: 'Subcutánea / In-ovo', de: 'Subkutan / In-ovo', zh: '颈部皮下 / 胚内注射' },
    purpose: { ar: 'حماية من الأورام اللمفاوية المبكرة', en: 'Lifelong Marek tumor protection', fr: 'Immunité précoce', es: 'Protección de por vida', de: 'Frühschutz', zh: '预防早期神经与内脏肿瘤' },
  },
  {
    ageLabel: { ar: 'الأسبوع 1–2', en: 'Weeks 1–2', fr: 'Semaines 1–2', es: 'Semanas 1–2', de: 'Woche 1–2', zh: '第1–2周龄' },
    vaccine: { ar: 'نيوكاسل (HB1/LaSota) + التهاب الشعب IB', en: 'Newcastle (ND) + Infectious Bronchitis (IB)', fr: 'Newcastle + Bronchite Infectieuse', es: 'Newcastle + Bronquitis Infecciosa', de: 'Newcastle + Infektiöse Bronchitis', zh: '新城疫 + 传染性支气管炎' },
    route: { ar: 'تقطير عيني / رش ناعم', en: 'Eye drop / Coarse spray', fr: 'Goutte oculaire / Nébulisation', es: 'Gota ocular / Aspersión', de: 'Augentropfen / Grobspray', zh: '点眼 / 粗雾滴喷雾' },
    purpose: { ar: 'تأسيس المناعة المخاطية التنفسية', en: 'Primary respiratory & reproductive tract immunity', fr: 'Immunité respiratoire', es: 'Inmunidad mucosa primaria', de: 'Schleimhaut-Immunität', zh: '建立呼吸道黏膜基础免疫' },
  },
  {
    ageLabel: { ar: 'الأسبوع 2–4', en: 'Weeks 2–4', fr: 'Semaines 2–4', es: 'Semanas 2–4', de: 'Woche 2–4', zh: '第2–4周龄' },
    vaccine: { ar: 'جامبورو (IBD)', en: 'Infectious Bursal Disease (IBD / Gumboro)', fr: 'Maladie de Gumboro (IBD)', es: 'Gumboro (IBD)', de: 'Gumboro-Krankheit (IBD)', zh: '传染性法氏囊病 (IBD)' },
    route: { ar: 'ماء الشرب (بعد تعطيش 2 ساعة)', en: 'Drinking water', fr: 'Eau de boisson', es: 'Agua de bebida', de: 'Trinkwasser', zh: '饮水免疫（控水2小时后）' },
    purpose: { ar: 'حماية غدة فابريشيا والجهاز المناعي', en: 'Bursal protection & immune competence', fr: 'Protection immunitaire', es: 'Protección de la bolsa', de: 'Schutz der Bursa', zh: '保护法氏囊及整体免疫应答' },
  },
  {
    ageLabel: { ar: 'الأسبوع 6–10', en: 'Weeks 6–10', fr: 'Semaines 6–10', es: 'Semanas 6–10', de: 'Woche 6–10', zh: '第6–10周龄' },
    vaccine: { ar: 'جدري الطيور (Fowl Pox) + منشط ND/IB', en: 'Fowl Pox + ND/IB Booster', fr: 'Variole aviaire + Rappel ND/IB', es: 'Viruela aviar + Refuerzo ND/IB', de: 'Geflügelpocken + ND/IB-Booster', zh: '鸡痘刺种 + 新传二免' },
    route: { ar: 'وخز بغشاء الجناح / ماء شرب', en: 'Wing-web stab / Spray', fr: 'Transfixion aile / Eau', es: 'Punción alar / Aspersión', de: 'Flügelstich / Spray', zh: '翼膜刺种 / 喷雾' },
    purpose: { ar: 'منع آفات الجدري وتقوية المناعة', en: 'Prevent pox lesions & sustain ND/IB titers', fr: 'Prévention variole', es: 'Prevención de viruela', de: 'Pockenschutz', zh: '预防夏秋蚊媒鸡痘与抗体强化' },
  },
  {
    ageLabel: { ar: 'الأسبوع 10–12', en: 'Weeks 10–12', fr: 'Semaines 10–12', es: 'Semanas 10–12', de: 'Woche 10–12', zh: '第10–12周龄' },
    vaccine: { ar: 'التهاب الدماغ والرشاش (AE)', en: 'Avian Encephalomyelitis (AE)', fr: 'Encéphalomyélite aviaire (AE)', es: 'Encefalomielitis aviar (AE)', de: 'Aviäre Enzephalomyelitis (AE)', zh: '禽脑脊髓炎 (AE)' },
    route: { ar: 'ماء الشرب', en: 'Drinking water', fr: 'Eau de boisson', es: 'Agua de bebida', de: 'Trinkwasser', zh: '饮水免疫' },
    purpose: { ar: 'منع هبوط الإنتاج المفاجئ عند البلوغ', en: 'Prevent laying drops from AE', fr: 'Éviter chutes de ponte', es: 'Evitar caídas de postura', de: 'Legeleistung sichern', zh: '防止开产后不明原因产蛋下降' },
  },
  {
    ageLabel: { ar: 'الأسبوع 15–17 (قبل التبشير)', en: 'Weeks 15–17 (Pre-Lay)', fr: 'Semaines 15–17 (Pré-ponte)', es: 'Semanas 15–17 (Pre-postura)', de: 'Woche 15–17 (Vorlegereife)', zh: '第15–17周龄（开产前）' },
    vaccine: { ar: 'اللقاح الزيتي الميت (ND + IB + EDS-76)', en: 'Inactivated Oil-Emulsion (ND + IB + EDS-76)', fr: 'Vaccin inactivé huilé (ND + IB + EDS)', es: 'Emulsión oleosa (ND + IB + EDS-76)', de: 'Inaktivierte Ölemulsion (ND+IB+EDS)', zh: '新支减三联油乳剂灭活苗' },
    route: { ar: 'حقن عضلي بالصدر (أو تحت جلد الرقبة)', en: 'IM breast / SC neck injection', fr: 'Injection IM / SC', es: 'Inyección intramuscular', de: 'IM-Brust / SC-Nacken', zh: '胸部肌肉或颈部皮下注射' },
    purpose: { ar: 'تثبيت المناعة طول موسم البيض وجودة القشرة', en: 'Full-cycle antibody plateau & shell protection', fr: 'Protection ponte & coquille', es: 'Inmunidad de todo el ciclo', de: 'Schutz für gesamte Legeperiode', zh: '保护全产蛋期抗体水平及蛋壳质量（防EDS）' },
  },
];

export interface EarlyWarningSignal {
  signal: Record<Language, string>;
  possibleCause: Record<Language, string>;
  immediateCheck: Record<Language, string>;
}

export const LAYER_EARLY_WARNING_SIGNALS: EarlyWarningSignal[] = [
  {
    signal: {
      ar: 'انخفاض مفاجئ في استهلاك الماء > 10%',
      en: 'Sudden water intake drop > 10%',
      fr: 'Baisse soudaine conso d’eau > 10%',
      es: 'Caída súbita de consumo de agua > 10%',
      de: 'Plötzlicher Wasserrückgang > 10%',
      zh: '饮水量骤降 > 10%',
    },
    possibleCause: {
      ar: 'مؤشر مبكر قبل بـ 24–48 ساعة لأي مرض أو عطل خطوط النيبل أو ارتفاع حرارة الماء',
      en: 'Earliest 24–48h warning before disease signs, clogged nipples, or hot pipes',
      fr: 'Signe précoce 24–48h avant symptômes, pipettes bouchées ou eau chaude',
      es: 'Alerta temprana 24–48h previa a brotes, niples tapados o agua caliente',
      de: 'Frühwarnzeichen 24–48h vor Symptomen, verstopften Nippeln oder warmem Wasser',
      zh: '比临床症状早24–48小时出现的信号（警惕感染、水线堵塞或水温过高）',
    },
    immediateCheck: {
      ar: 'افحص ضغط خط الشرب، طهّر بالكلور المعاير، وراقب حرارة العنبر فوراً',
      en: 'Inspect nipple pressure, flush lines, verify water temperature & alert vet',
      fr: 'Vérifiez la pression des pipettes, purgez les lignes et prévenez le vétérinaire',
      es: 'Verifique presión de bebederos, purgue tuberías y consulte al veterinario',
      de: 'Nippeldruck prüfen, Leitungen spülen und Tierarzt informieren',
      zh: '立即检查水线水压、冲洗管道并排查早期病鸡',
    },
  },
  {
    signal: {
      ar: 'زرق مائي / أخضر / مدمم أو رغوي',
      en: 'Watery, greenish, bloody, or foamy droppings',
      fr: 'Fientes liquides, verdâtres, sanguinolentes ou mousseuses',
      es: 'Heces acuosas, verdosas, con sangre o espumosas',
      de: 'Wässriger, grünlicher, blutiger oder schaumiger Kot',
      zh: '拉水样稀便、黄绿便、血便或泡沫便',
    },
    possibleCause: {
      ar: 'كوكسيديا، التهاب أمعاء، إصابات فيروسية (ND/AI)، أو سموم فطرية/ملح زائد',
      en: 'Coccidiosis, necrotic enteritis, viral challenge (ND/AI), mycotoxins, or excess salt',
      fr: 'Coccidiose, entérite, atteinte virale (ND), mycotoxines ou excès de sel',
      es: 'Coccidiosis, enteritis, desafío viral (ND), micotoxinas o exceso de sal',
      de: 'Kokzidiose, Enteritis, Virusinfektion, Mykotoxine oder Salzüberschuss',
      zh: '球虫病、坏死性肠炎、病毒挑战、霉菌毒素或盐分超标',
    },
    immediateCheck: {
      ar: 'اعزل الطيور الخاملة وخذ عينات للطبيب البيطري للتشريح المخبرّي دون تأخير',
      en: 'Isolate lethargic birds and submit fresh samples for veterinary necropsy',
      fr: 'Isolez les sujets abattus et consultez immédiatement le vétérinaire',
      es: 'Aísle aves decaídas y solicite necropsia veterinaria de inmediato',
      de: 'Auffällige Tiere isolieren und umgehend tierärztlich abklären lassen',
      zh: '隔离精神沉郁鸡只并立即送检兽医诊断',
    },
  },
  {
    signal: {
      ar: 'بيض بقشرة هشة أو بيض بدون قشرة (برشت) أو باهت',
      en: 'Thin-shelled, shell-less, or pale depigmented eggs',
      fr: 'Œufs à coquille fragile, sans coquille ou décolorés',
      es: 'Huevos con cáscara débil, sin cáscara o despigmentados',
      de: 'Dünnschalige, schalenlose oder blasse Eier',
      zh: '薄壳蛋、软壳蛋或褐壳蛋颜色变浅发白',
    },
    possibleCause: {
      ar: 'نقص الكالسيوم الخشن الليلي، إجهاد حراري (>27°م)، التهاب شعب IB، أو EDS-76',
      en: 'Insufficient evening coarse Ca, heat stress (>27°C), IB, or EDS-76 challenge',
      fr: 'Manque de calcium grossier le soir, stress thermique (>27°C), BI ou EDS-76',
      es: 'Falta de calcio grueso vespertino, estrés calórico (>27°C), BI o EDS-76',
      de: 'Zu wenig grobes Kalzium abends, Hitzestress (>27°C), IB oder EDS-76',
      zh: '晚间粗粒钙不足、热应激（>27°C）、传支（IB）或减蛋综合征（EDS）',
    },
    immediateCheck: {
      ar: 'قدّم 65% كالسيوم خشن مساءً، شغّل التبريد، وافحص العناوين المصلية مع البيطري',
      en: 'Supply 65% coarse grit PM, cool the house & consult vet on IB/EDS titers',
      fr: 'Apportez 65% de calcaire grossier le soir, refroidissez et testez IB/EDS',
      es: 'Aporte 65% calcita gruesa PM, refrigere y verifique títulos IB/EDS',
      de: 'Abends 65% Muschelgrit füttern, Stall kühlen & Titer tierärztlich prüfen',
      zh: '增加晚间粗粒石粉比例至65%，加强降温并咨询兽医检测抗体',
    },
  },
  {
    signal: {
      ar: 'حشرجة تنفسية / عطس / تورم وجه أو خمول ليلي',
      en: 'Respiratory rales, sneezing, swollen sinuses, or huddling',
      fr: 'Râles respiratoires, éternuements, sinus enflés ou prostration',
      es: 'Estertores respiratorios, estornudos, senos inflamados o postración',
      de: 'Atemgeräusche, Niesen, geschwollene Nebenhöhlen oder Apathie',
      zh: '呼吸道啰音、甩鼻打喷嚏、肿头或夜间缩颈扎堆',
    },
    possibleCause: {
      ar: 'أمراض تنفسية معدية (CRD/Mycoplasma، كوريزا، ILT، IB) أو ارتفاع الأمونيا > 20 ppm',
      en: 'Mycoplasma/CRD, Coryza, ILT, IB, or high ammonia (>20 ppm) from poor ventilation',
      fr: 'Mycoplasmose/CRD, Coryza, LTI, BI ou excès d’ammoniac > 20 ppm',
      es: 'Micoplasma/ERC, Coriza, LTI, BI o amoníaco elevado > 20 ppm',
      de: 'Mykoplasmose, Coryza, ILT, IB oder zu hohes Ammoniak (>20 ppm)',
      zh: '支原体、鼻炎、传喉、传支或通风不良导致氨气浓度过高（>20 ppm）',
    },
    immediateCheck: {
      ar: 'ارفع التهوية الصغرى لتفريغ الأمونيا والرطوبة وطبق الحجر الصارم واستشارة البيطري',
      en: 'Increase minimum ventilation for ammonia/humidity control & call poultry vet',
      fr: 'Augmentez le renouvellement d’air (ammoniac) et appliquez la biosécurité stricte',
      es: 'Aumente ventilación mínima para evacuar amoníaco y llame al veterinario',
      de: 'Mindestlüftung gegen Ammoniak erhöhen & Geflügeltierarzt rufen',
      zh: '增大最小通风量排除氨气并严格执行生物安全隔离，联系禽病兽医',
    },
  },
];

export interface LayerEngineeringMetrics {
  weekAge: number;
  phaseKey: IsaWeeklyPoint['phaseKey'];
  phaseName: string;
  targetBodyWeightG: number;
  actualBodyWeightG: number;
  weightDeviationPct: number;
  targetFeedIntakeGDay: number;
  expectedLayPct: number;
  effectiveLayPct: number;
  estimatedDailyEggs: number;
  targetLightHours: number;
  targetLightLux: number;
  midnightFeedingNeeded: boolean;
  targetCalciumPct: number;
  coarseCalciumSharePct: number;
  // ITELV Cage & Housing Benchmarks
  cageAreaTotalSqm: number;
  cageAreaCm2PerHen: number;
  feederLengthTotalM: number;
  feederCmPerHen: number;
  nippleDrinkersCount: number;
  ventilationMinM3h: number;
  ventilationMaxM3h: number;
  idealTempRange: string;
  idealRhRange: string;
  heatStressAlert: boolean;
  coldStressAlert: boolean;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function interpolateIsaWeekly(weekAge: number): IsaWeeklyPoint {
  const clamped = Math.max(1, Math.min(90, weekAge));
  const curve = ISA_BROWN_WEEKLY_CURVE;
  if (clamped <= curve[0].week) return curve[0];
  if (clamped >= curve[curve.length - 1].week) return curve[curve.length - 1];

  for (let i = 0; i < curve.length - 1; i++) {
    const p1 = curve[i];
    const p2 = curve[i + 1];
    if (clamped >= p1.week && clamped <= p2.week) {
      const t = (clamped - p1.week) / (p2.week - p1.week);
      return {
        week: Number(clamped.toFixed(1)),
        bodyWeightG: Math.round(lerp(p1.bodyWeightG, p2.bodyWeightG, t)),
        feedIntakeGDay: Math.round(lerp(p1.feedIntakeGDay, p2.feedIntakeGDay, t)),
        layPct: Number(lerp(p1.layPct, p2.layPct, t).toFixed(1)),
        lightHours: Number(lerp(p1.lightHours, p2.lightHours, t).toFixed(1)),
        lightLux: Math.round(lerp(p1.lightLux, p2.lightLux, t)),
        calciumPct: Number(lerp(p1.calciumPct, p2.calciumPct, t).toFixed(2)),
        coarseCaSharePct: Math.round(lerp(p1.coarseCaSharePct, p2.coarseCaSharePct, t)),
        phaseKey: t < 0.5 ? p1.phaseKey : p2.phaseKey,
      };
    }
  }
  return curve[curve.length - 1];
}

function getPhaseLabel(phaseKey: IsaWeeklyPoint['phaseKey'], lang: Language): string {
  const map: Record<IsaWeeklyPoint['phaseKey'], Record<Language, string>> = {
    starter: { ar: 'بادي صيصان (0–4 أسابيع)', en: 'Chick Starter (0–4 wks)', fr: 'Démarrage (0–4 sem)', es: 'Iniciación (0–4 sem)', de: 'Kükenstarter (0–4 Wo)', zh: '育雏前期（0–4周）' },
    grower: { ar: 'نامي بوليت (5–10 أسابيع)', en: 'Pullet Grower (5–10 wks)', fr: 'Croissance (5–10 sem)', es: 'Crecimiento (5–10 sem)', de: 'Aufzucht (5–10 Wo)', zh: '育成生长（5–10周）' },
    developer: { ar: 'بوليت تطوير (11–16 أسبوعاً)', en: 'Pullet Developer (11–16 wks)', fr: 'Développement (11–16 sem)', es: 'Desarrollo (11–16 sem)', de: 'Entwicklung (11–16 Wo)', zh: '育成骨架（11–16周）' },
    prelay: { ar: 'ما قبل التبشير (17–18 أسبوعاً)', en: 'Pre-Lay Transition (17–18 wks)', fr: 'Pré-ponte (17–18 sem)', es: 'Pre-postura (17–18 sem)', de: 'Vorlegephase (17–18 Wo)', zh: '预产期（17–18周）' },
    peak: { ar: 'ذروة الإنتاج Phase 1 (19–45 أسبوعاً)', en: 'Peak Lay Phase 1 (19–45 wks)', fr: 'Pic de ponte Phase 1 (19–45 sem)', es: 'Pico de postura Fase 1 (19–45 sem)', de: 'Legehochphase 1 (19–45 Wo)', zh: '产蛋高峰一期（19–45周）' },
    late: { ar: 'إنتاج متأخر Phase 2 (46+ أسبوع)', en: 'Late Lay Phase 2 (46+ wks)', fr: 'Fin de ponte Phase 2 (46+ sem)', es: 'Postura tardía Fase 2 (46+ sem)', de: 'Spätlegephase 2 (46+ Wo)', zh: '产蛋后期二期（46周以上）' },
  };
  return map[phaseKey][lang] || map[phaseKey].en;
}

export function computeLayerEngineeringMetrics(params: {
  ageDays?: number;
  weightKg: number;
  count: number;
  ambientTempC?: number;
  layRatePct?: number;
  lang: Language;
}): LayerEngineeringMetrics {
  const { ageDays, weightKg, count, ambientTempC, layRatePct, lang } = params;
  const safeCount = Math.max(1, count);
  const actualBodyWeightG = Math.round(weightKg * 1000);

  // Estimate week from ageDays if entered, otherwise infer reasonable point from weight
  let inferredWeek = 25;
  if (ageDays && !isNaN(ageDays) && ageDays > 0) {
    inferredWeek = Math.max(1, Math.min(90, Math.round(ageDays / 7)));
  } else if (actualBodyWeightG < 300) {
    inferredWeek = 4;
  } else if (actualBodyWeightG < 850) {
    inferredWeek = 9;
  } else if (actualBodyWeightG < 1350) {
    inferredWeek = 14;
  } else if (actualBodyWeightG < 1550) {
    inferredWeek = 18;
  } else {
    inferredWeek = 28;
  }

  const std = interpolateIsaWeekly(inferredWeek);
  const weightDeviationPct =
    std.bodyWeightG > 0
      ? Number((((actualBodyWeightG - std.bodyWeightG) / std.bodyWeightG) * 100).toFixed(1))
      : 0;

  const effectiveLayPct =
    layRatePct && !isNaN(layRatePct) && layRatePct > 0
      ? Math.min(100, Math.max(0, layRatePct))
      : std.layPct;
  const estimatedDailyEggs = Math.round((safeCount * effectiveLayPct) / 100);

  const safeTemp = ambientTempC && !isNaN(ambientTempC) ? ambientTempC : 21;
  const heatStressAlert = safeTemp > 27;
  const coldStressAlert = safeTemp < 13;
  const midnightFeedingNeeded = heatStressAlert && inferredWeek >= 18;

  // ITELV Cage & Housing Norms: 425 cm²/hen (adults) vs 300 cm² (pullets), 10 cm feeder, 1 nipple / 8 hens
  const cageAreaCm2PerHen = inferredWeek < 16 ? 300 : 425;
  const cageAreaTotalSqm = Number(((safeCount * cageAreaCm2PerHen) / 10000).toFixed(2));
  const feederCmPerHen = inferredWeek < 16 ? 7.5 : 10.0;
  const feederLengthTotalM = Number(((safeCount * feederCmPerHen) / 100).toFixed(1));
  const nippleDrinkersCount = Math.max(1, Math.ceil(safeCount / 8));

  // Ventilation rates (m³/h per kg live weight: ~0.7 min winter, ~4.5 max summer heat)
  const totalLiveKg = Math.max(0.5, weightKg * safeCount);
  const ventilationMinM3h = Math.round(totalLiveKg * 0.7);
  const ventilationMaxM3h = Math.round(totalLiveKg * 4.5);

  return {
    weekAge: inferredWeek,
    phaseKey: std.phaseKey,
    phaseName: getPhaseLabel(std.phaseKey, lang),
    targetBodyWeightG: std.bodyWeightG,
    actualBodyWeightG,
    weightDeviationPct,
    targetFeedIntakeGDay: std.feedIntakeGDay,
    expectedLayPct: std.layPct,
    effectiveLayPct,
    estimatedDailyEggs,
    targetLightHours: std.lightHours,
    targetLightLux: std.lightLux,
    midnightFeedingNeeded,
    targetCalciumPct: std.calciumPct,
    coarseCalciumSharePct: std.coarseCaSharePct,
    cageAreaTotalSqm,
    cageAreaCm2PerHen,
    feederLengthTotalM,
    feederCmPerHen,
    nippleDrinkersCount,
    ventilationMinM3h,
    ventilationMaxM3h,
    idealTempRange: inferredWeek < 5 ? '26–32°C' : '15–22°C',
    idealRhRange: '55–65% RH',
    heatStressAlert,
    coldStressAlert,
  };
}
