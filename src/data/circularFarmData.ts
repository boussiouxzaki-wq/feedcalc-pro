import { Language } from '../types';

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

export type CalendarDomain =
  | 'all'
  | 'livestock'
  | 'cereals_fodder'
  | 'vegetables'
  | 'orchards_palm'
  | 'aquaculture_bees';

export interface FarmCalendarEntry {
  monthIndex: number; // 1..12
  monthName: string;
  seasonName: string;
  domain: Exclude<CalendarDomain, 'all'>;
  institute: string;
  taskTitle: string;
  actionDetails: string;
  criticalAlert?: string;
}

export interface CircularLoopTelemetry {
  loopId: string;
  manureInputKgDay: number;
  biogasM3Day: number;
  lpgCylindersPerMonth: number;
  digestateLitersDay: number;
  vermicompostKgDay: number;
  azollaFreshKgDay: number;
  hydroponicFodderKgDay: number;
  bsfLarvaeKgDay: number;
  concentrateReplacedKgDay: number;
  concentrateSavingsPct: number;
  annualConcentrateSavedTons: number;
  waterReusedLitersDay: number;
  flowSteps: {
    stage: string;
    inputDesc: string;
    outputValue: string;
    targetIconId: string;
    targetLabel: string;
  }[];
  synergyLinks: {
    moduleId: string;
    moduleTitle: string;
    roleInLoop: string;
  }[];
  summaryNotes: string[];
}

export function computeCircularFarmMetrics(params: {
  loopId: string;
  manureKgPerUnit: number;
  unitsCount: number;
  ambientTempC?: number;
  lang: Language;
}): CircularLoopTelemetry {
  const { loopId, manureKgPerUnit, unitsCount, ambientTempC, lang } = params;
  const safeUnits = Math.max(1, unitsCount);
  const manureInputKgDay = Math.max(10, manureKgPerUnit * safeUnits);
  const temp = ambientTempC && !isNaN(ambientTempC) ? ambientTempC : 24;
  const digesterTempFactor = temp >= 30 ? 1.12 : temp >= 20 ? 1.0 : 0.78;

  // Anaerobic biogas & digestate sizing (based on CDER / FAO farm biodigester ratios)
  const isProteinLoop = loopId === 'circ_poultry_azolla_bsf';
  const isOasisLoop = loopId === 'circ_saharan_palm_camel';
  const isOrchardLoop = loopId === 'circ_olive_sheep_bees';

  const biogasFactor = isProteinLoop ? 0.032 : isOrchardLoop ? 0.036 : isOasisLoop ? 0.035 : 0.044;
  const biogasM3Day = Number((manureInputKgDay * biogasFactor * digesterTempFactor).toFixed(2));
  // 13 kg LPG cylinder ~ 26 m³ farm biogas equivalent energy
  const lpgCylindersPerMonth = Number(((biogasM3Day * 30) / 26).toFixed(1));
  const digestateLitersDay = Math.round(manureInputKgDay * (isOasisLoop ? 0.8 : 1.35));
  const vermicompostKgDay = Number((manureInputKgDay * (isOrchardLoop ? 0.42 : 0.34)).toFixed(1));

  // Green protein & fodder recovery links
  const azollaFreshKgDay = Number(
    (manureInputKgDay * (isProteinLoop ? 0.38 : isOasisLoop ? 0.14 : 0.24)).toFixed(1)
  );
  const hydroponicFodderKgDay = Number(
    (manureInputKgDay * (isOasisLoop ? 0.48 : isProteinLoop ? 0.18 : 0.55)).toFixed(1)
  );
  const bsfLarvaeKgDay = Number(
    (manureInputKgDay * (isProteinLoop ? 0.18 : isOrchardLoop ? 0.04 : 0.06)).toFixed(1)
  );

  // Equivalent dry concentrate DM replaced (Azolla DM ~6%, Hydro DM ~16%, BSF DM ~35%, plus date pit/pomace recovery)
  const rawDmReplaced =
    azollaFreshKgDay * 0.075 +
    hydroponicFodderKgDay * 0.19 +
    bsfLarvaeKgDay * 0.48 +
    (isOasisLoop ? manureInputKgDay * 0.11 : isOrchardLoop ? manureInputKgDay * 0.09 : 0);

  const concentrateReplacedKgDay = Number(rawDmReplaced.toFixed(1));
  const annualConcentrateSavedTons = Number(((concentrateReplacedKgDay * 365) / 1000).toFixed(2));
  const concentrateSavingsPct = isProteinLoop ? 34 : isOasisLoop ? 28 : isOrchardLoop ? 26 : 29;
  const waterReusedLitersDay = Math.round(manureInputKgDay * (isOasisLoop ? 6.5 : 10.5));

  const flowSteps = [
    {
      stage: pick(lang, '1. المدخل العضوي والروث', '1. Livestock & Organic Waste', '1. Fumier & Résidus'),
      inputDesc: `${Math.round(manureInputKgDay).toLocaleString()} kg/${pick(lang, 'يوم', 'day')}`,
      outputValue: `${biogasM3Day} m³ ${pick(lang, 'بيوغاز', 'biogas')}/d`,
      targetIconId: 'biogas_biofertilizer',
      targetLabel: pick(lang, 'وحدة البيوغاز CDER', 'CDER Biogas Digester'),
    },
    {
      stage: pick(lang, '2. الهضم والدبال الحيوي', '2. Bio-Slurry & Vermicompost', '2. Digestat & Lombricompost'),
      inputDesc: `${digestateLitersDay.toLocaleString()} L ${pick(lang, 'سماد سائل', 'digestate')}`,
      outputValue: `${vermicompostKgDay} kg ${pick(lang, 'فيرمي', 'castings')}/d`,
      targetIconId: 'vermicompost',
      targetLabel: pick(lang, 'الفيرمي والكمبوست', 'Vermicompost Beds'),
    },
    {
      stage: pick(lang, '3. إنتاج البروتين والأعلاف الخضراء', '3. Green Protein & Fodder', '3. Protéines & Fourrage Vert'),
      inputDesc: `${azollaFreshKgDay} kg Azolla + ${hydroponicFodderKgDay} kg Hydro`,
      outputValue: `${bsfLarvaeKgDay} kg ${pick(lang, 'يرقات BSF', 'BSF larvae')}/d`,
      targetIconId: isProteinLoop ? 'azolla' : isOasisLoop ? 'date_palm_processing' : 'alfalfa',
      targetLabel: isProteinLoop
        ? pick(lang, 'الأزولا + BSF', 'Azolla + BSF')
        : isOasisLoop
        ? pick(lang, 'تثمين النخيل ITDAS', 'ITDAS Date Loop')
        : pick(lang, 'الفصة والشعير ITGC', 'ITGC Alfalfa & Hydro'),
    },
    {
      stage: pick(lang, '4. التوفير الصافي في العلف المركز', '4. Net Concentrate Feed Offset', '4. Économie Concentrés'),
      inputDesc: `-${concentrateSavingsPct}% ${pick(lang, 'فاتورة العلف', 'feed bill')}`,
      outputValue: `${concentrateReplacedKgDay} kg/d (${annualConcentrateSavedTons} t/yr)`,
      targetIconId: isProteinLoop ? 'broiler' : isOrchardLoop ? 'sheep' : 'dairy_cow',
      targetLabel: isProteinLoop
        ? pick(lang, 'قطيع الدواجن والأسماك', 'Poultry & Fish Stock')
        : pick(lang, 'الأغنام والأبقار ITELV', 'ITELV Ruminants'),
    },
  ];

  const synergyLinks = [
    {
      moduleId: 'biogas_biofertilizer',
      moduleTitle: pick(lang, 'الغاز الحيوي والسماد السائل (CDER)', 'Farm Biogas & Bio-Slurry (CDER)'),
      roleInLoop: pick(
        lang,
        `ينتج ~${biogasM3Day} م³/يوم طاقة طهي/تدفئة (${lpgCylindersPerMonth} قارورة غاز/شهر) + ${digestateLitersDay} لتر سماد نظيف`,
        `Produces ~${biogasM3Day} m³/day methane (${lpgCylindersPerMonth} LPG cylinders/mo) + ${digestateLitersDay} L bio-slurry`
      ),
    },
    {
      moduleId: 'azolla',
      moduleTitle: pick(lang, 'أحواض الأزولا والسبيرولينا (FAO / INRAA)', 'Azolla & Algae Basins (FAO / INRAA)'),
      roleInLoop: pick(
        lang,
        `تستثمر السماد السائل وماء الأسماك لإنتاج ~${azollaFreshKgDay} كجم أزولا غنية بالبروتين يومياً`,
        `Upcycles slurry & fish pond water into ~${azollaFreshKgDay} kg/day high-protein fresh Azolla`
      ),
    },
    {
      moduleId: 'hydroponics',
      moduleTitle: pick(lang, 'الشعير المستنبت المائي (ICARDA)', 'Hydroponic Green Barley (ICARDA)'),
      roleInLoop: pick(
        lang,
        `يوفر ~${hydroponicFodderKgDay} كجم علف أخضر طازج باقتصاد 95% من مياه السقي`,
        `Supplies ~${hydroponicFodderKgDay} kg/day fresh green fodder using 95% less irrigation water`
      ),
    },
    {
      moduleId: 'protected_vegetables',
      moduleTitle: pick(lang, 'الخضر المحمية والبساتين (ITCMI / ITAFV)', 'Protected Veg & Orchards (ITCMI / ITAFV)'),
      roleInLoop: pick(
        lang,
        `تستهلك ${vermicompostKgDay} كجم/يوم فيرمي كومبوست لرفع الخصوبة وتقليل السماد الكيميائي 50%`,
        `Absorbs ${vermicompostKgDay} kg/day worm castings to replace ~50% synthetic NPK fertilizers`
      ),
    },
  ];

  const summaryNotes: string[] = [
    pick(
      lang,
      `♻️ عائد الدائرة المغلقة من ${Math.round(manureInputKgDay)} كجم روث/يوم: ${biogasM3Day} م³ بيوغاز (${lpgCylindersPerMonth} قارورة/شهر) + ${vermicompostKgDay} كجم فيرمي كومبوست + توفير ~${concentrateReplacedKgDay} كجم علف مركز/يوم (-${concentrateSavingsPct}%)`,
      `♻️ Closed-Loop Yield from ${Math.round(manureInputKgDay)} kg/d manure: ${biogasM3Day} m³ biogas (${lpgCylindersPerMonth} LPG/mo) + ${vermicompostKgDay} kg castings + ~${concentrateReplacedKgDay} kg/d concentrate saved (-${concentrateSavingsPct}%)`,
      `♻️ Boucle fermée (${Math.round(manureInputKgDay)} kg/j fumier) : ${biogasM3Day} m³ biogaz (${lpgCylindersPerMonth} bouteilles/mois) + ${vermicompostKgDay} kg lombricompost + ~${concentrateReplacedKgDay} kg/j d'aliment économisé (-${concentrateSavingsPct}%)`
    ),
  ];

  return {
    loopId,
    manureInputKgDay,
    biogasM3Day,
    lpgCylindersPerMonth,
    digestateLitersDay,
    vermicompostKgDay,
    azollaFreshKgDay,
    hydroponicFodderKgDay,
    bsfLarvaeKgDay,
    concentrateReplacedKgDay,
    concentrateSavingsPct,
    annualConcentrateSavedTons,
    waterReusedLitersDay,
    flowSteps,
    synergyLinks,
    summaryNotes,
  };
}

export function getAnnualFarmCalendar(lang: Language): FarmCalendarEntry[] {
  const seasons = {
    winter: pick(lang, 'الشتاء', 'Winter', 'Hiver', 'Invierno', 'Winter', '冬季'),
    spring: pick(lang, 'الربيع', 'Spring', 'Printemps', 'Primavera', 'Frühling', '春季'),
    summer: pick(lang, 'الصيف', 'Summer', 'Été', 'Verano', 'Sommer', '夏季'),
    autumn: pick(lang, 'الخريف', 'Autumn', 'Automne', 'Otoño', 'Herbst', '秋季'),
  };

  const monthNames = [
    pick(lang, 'جانفي (يناير)', 'January', 'Janvier', 'Enero', 'Januar', '一月'),
    pick(lang, 'فيفري (فبراير)', 'February', 'Février', 'Febrero', 'Februar', '二月'),
    pick(lang, 'مارس', 'March', 'Mars', 'Marzo', 'März', '三月'),
    pick(lang, 'أفريل (أبريل)', 'April', 'Avril', 'Abril', 'April', '四月'),
    pick(lang, 'ماي (مايو)', 'May', 'Mai', 'Mayo', 'Mai', '五月'),
    pick(lang, 'جوان (يونيو)', 'June', 'Juin', 'Junio', 'Juni', '六月'),
    pick(lang, 'جويلية (يوليو)', 'July', 'Juillet', 'Julio', 'Juli', '七月'),
    pick(lang, 'أوت (أغسطس)', 'August', 'Août', 'Agosto', 'August', '八月'),
    pick(lang, 'سبتمبر', 'September', 'Septembre', 'Septiembre', 'September', '九月'),
    pick(lang, 'أكتوبر', 'October', 'Octobre', 'Octubre', 'Oktober', '十月'),
    pick(lang, 'نوفمبر', 'November', 'Novembre', 'Noviembre', 'November', '十一月'),
    pick(lang, 'ديسمبر', 'December', 'Décembre', 'Diciembre', 'Dezember', '十二月'),
  ];

  const entries: Omit<FarmCalendarEntry, 'monthName' | 'seasonName'>[] = [
    // Month 1 - Jan
    {
      monthIndex: 1,
      domain: 'orchards_palm',
      institute: 'ITAFV',
      taskTitle: pick(lang, 'التقليم الشتوي للأشجار المثمرة والزيتون وتطهير الجروح', 'Winter Orchard & Olive Pruning + Wound Seal'),
      actionDetails: pick(lang, 'فتح قلب الشجرة، إزالة السرطانات، والرش بالنحاس ضد عين الطاووس وتلقيح الزيتون', 'Open canopy centers, remove suckers, disinfect tools & apply winter copper wash'),
    },
    {
      monthIndex: 1,
      domain: 'livestock',
      institute: 'ITELV',
      taskTitle: pick(lang, 'تدفئة العنابر الشتوية والوقاية من التسمم المعوي للأغنام', 'Winter Barn Ventilation & Enterotoxemia Booster'),
      actionDetails: pick(lang, 'فحص الأقفاص وتأمين هواء بدون تيارات باردة مع لقاح الانتيروتوكسيميا للحملان والأمهات', 'Hold minimum airflow without drafts; schedule Clostridial enterotoxemia vaccination'),
    },
    // Month 2 - Feb
    {
      monthIndex: 2,
      domain: 'vegetables',
      institute: 'ITCMI',
      taskTitle: pick(lang, 'شتل الطماطم والفلفل بالبيوت المحمية وزراعة البطاطس المبكرة', 'Greenhouse Tomato/Pepper Transplanting & Early Potato'),
      actionDetails: pick(lang, 'تجهيز خطوط التنقيط، تعقيم التربة شمسياً أو بالكمبوست، وبذر البطاطس المبكرة (42 ألف درنة/هـ)', 'Set drip lines, transplant 2.5 plants/m² tomatoes & plant early coastal potatoes'),
    },
    {
      monthIndex: 2,
      domain: 'aquaculture_bees',
      institute: 'ITELV / FAO',
      taskTitle: pick(lang, 'الفحص الربيعي المبكر للمناحل والتحفيز بالمحلول السكري 1:1', 'Early Spring Hive Inspection & 1:1 Stimulative Syrup'),
      actionDetails: pick(lang, 'تقييم الحضنة، ضغط الأقراص لحفظ الدفء، ومكافحة الفاروا قبل الفيض', 'Assess brood frames, tighten hive volume for warmth & prep Varroa check pre-flow'),
    },
    // Month 3 - Mar
    {
      monthIndex: 3,
      domain: 'cereals_fodder',
      institute: 'ITGC / ICARDA',
      taskTitle: pick(lang, 'التسميد الآزوتي الربيعي للحبوب وغرس الفصة الربيعية', 'Spring Cereal N Top-Dressing & Spring Alfalfa Seeding'),
      actionDetails: pick(lang, 'إضافة الدفعة الثانية من النيتروجين في طور التفريع وبذر الفصة المسقية 20–25 كجم/هـ', 'Apply tillering-stage nitrogen top-dress & sow inoculated alfalfa at 20–25 kg/ha'),
    },
    {
      monthIndex: 3,
      domain: 'orchards_palm',
      institute: 'ITDAS',
      taskTitle: pick(lang, 'تلقيح النخيل (التدكار / الذكار) بالواحات الصحراوية', 'Saharan Date Palm Pollination Peak (ITDAS)'),
      actionDetails: pick(lang, 'جمع الطلع الذكري الفعال وإجراء التلقيح خلال 3 أيام من تفتح الإغريض الأنثوي صباحاً', 'Dust fresh viable pollen strands within 3 days of female spathe cracking'),
      criticalAlert: pick(lang, 'تأخر التلقيح >4 أيام يخفض العقد بحدة', '>4 days delay sharply lowers fruit set'),
    },
    // Month 4 - Apr
    {
      monthIndex: 4,
      domain: 'vegetables',
      institute: 'ITCMI',
      taskTitle: pick(lang, 'مراقبة حشرة Tuta absoluta والعفن الرمادي بالبيوت المحمية', 'Tuta absoluta Traps & Botrytis Control'),
      actionDetails: pick(lang, 'تركيب المصائد الفيرومونية واللاصقة الصفراء ورفع التهوية الصباحية لخفض الرطوبة <80%', 'Deploy pheromone/sticky traps & open greenhouse vents at sunrise to keep RH <80%'),
    },
    {
      monthIndex: 4,
      domain: 'livestock',
      institute: 'ITELV',
      taskTitle: pick(lang, 'إعداد موسم التلقيح الربيعي (Flushing) وقص الصوف الدافئ', 'Spring Breeding Flushing & Sheep Shearing Prep'),
      actionDetails: pick(lang, 'دفع غذائي للأغنام قبل الدفع الجنسي بـ 21 يوم وتوجيه الصوف لآلة الغسل والغزل', 'Start pre-mating flushing ration + prepare sheared fleece for 60°C mini-mill scouring'),
    },
    // Month 5 - May
    {
      monthIndex: 5,
      domain: 'aquaculture_bees',
      institute: 'CNRDPA / ITELV',
      taskTitle: pick(lang, 'انطلاق تسمين البلطي بأحواض السقي وذروة التطريد وجني عسل الربيع', 'Pond Tilapia Stocking & Honeybee Swarm/Harvest Peak'),
      actionDetails: pick(lang, 'إدخال زريعة البلطي عند استقرار الماء >22°م، إضافة العاسلات ومنع التطريد في المناحل', 'Stock Tilapia fingerlings as water hits >22°C; add honey supers & split swarm cells'),
    },
    {
      monthIndex: 5,
      domain: 'cereals_fodder',
      institute: 'ITGC',
      taskTitle: pick(lang, 'أولى حشات الفصة (10% إزهار) وتكوين سيلاج الشعير والذرة', 'First Alfalfa Cut (10% Bloom) & Spring Silage Making'),
      actionDetails: pick(lang, 'قطع على ارتفاع 6–8 سم فوق التاج وتجفيف الدريس بسرعة لتفادي سقوط الأوراق البروتينية', 'Mow at 6–8 cm stubble height & bale cleanly to conserve high-protein leaves'),
    },
    // Month 6 - Jun
    {
      monthIndex: 6,
      domain: 'cereals_fodder',
      institute: 'ITGC / FAO',
      taskTitle: pick(lang, 'حصاد القمح والشعير وتجميع التبن وتفريش أقفاص البياض الصيفية', 'Winter Cereal Harvest, Straw Baling & Summer Heat Guard'),
      actionDetails: pick(lang, 'تخزين الحبوب برطوبة <13% وحماية مخازن العلف من السوس والرطوبة', 'Harvest dry grain <13% moisture; stock clean straw for ruminants & mushroom substrate'),
    },
    {
      monthIndex: 6,
      domain: 'vegetables',
      institute: 'ITCMI',
      taskTitle: pick(lang, 'تظليل البيوت المحمية بالجير وبدء التجفيف الشمسي للفائض', 'Whitewash Greenhouse Shade & Solar Drying Run'),
      actionDetails: pick(lang, 'طلاء البلاستيك بكربونات الكالسيوم لخفض الحرارة الداخلية -5°م وتشغيل المجفف الشمسي 0-مراوح', 'Shade tunnel roofs by 30% & channel excess tomatoes/peppers to solar chimney dryers'),
    },
    // Month 7 - Jul
    {
      monthIndex: 7,
      domain: 'livestock',
      institute: 'ITELV / ISA',
      taskTitle: pick(lang, 'بروتوكول الإجهاد الحراري الصيفي + الإضاءة الليلية للبياض', 'Peak Summer Heat-Stress & Midnight Feeding Protocol'),
      actionDetails: pick(lang, 'شغل المبرد التبخيري والرشاشات، قدّم ماءً بارداً + فيتامين C وبوتاسيوم، وإضاءة 1.5س ليلاً', 'Activate evaporative pads, supplement Electrolytes/Vit-C & enable 1.5h midnight light'),
      criticalAlert: pick(lang, 'خطر >32°م: نفوق مفاجئ في التسمين والأرانب', '>32°C mortality risk in broilers & rabbits'),
    },
    {
      monthIndex: 7,
      domain: 'orchards_palm',
      institute: 'ITDAS / ITAFV',
      taskTitle: pick(lang, 'الري الليلي التكميلي والوقاية من بوفروة النخيل وتجمد النواة', 'Night Drip Irrigation & Date Palm Boufaroua Mite Guard'),
      actionDetails: pick(lang, 'تغطية عراجين دقلة نور (التكميم)، الري بالتنقيط ليلاً، ومراقبة التظليل بأحواض الأزولا', 'Bag Deglet Noor bunches vs dust mites/rain; run night irrigation + 50% Azolla shade'),
    },
    // Month 8 - Aug
    {
      monthIndex: 8,
      domain: 'vegetables',
      institute: 'ITCMI / FAO',
      taskTitle: pick(lang, 'التشميس الصيفي (Solarization) لتربة البيوت المحمية', 'Greenhouse Soil Solarization (6-Week Pathogen Reset)'),
      actionDetails: pick(lang, 'تغطية التربة المروية ببلاستيك شفاف لـ 45 يوم لقتل النيماتودا والفطريات مجاناً قبل الخريف', 'Tarp moist soil with clear PE film 45d to sterilize nematodes & Fusarium naturally'),
    },
    {
      monthIndex: 8,
      domain: 'aquaculture_bees',
      institute: 'CNRDPA / ITELV',
      taskTitle: pick(lang, 'حماية أحواض الأسماك من نقص الأكسجين الساخن وعلاج الفاروا بالخريف', 'Pond O₂ Emergency Vigil & Post-Harvest Varroa Treatment'),
      actionDetails: pick(lang, 'مضاعفة التهوية ليلاً في الأحواض الساخنة >30°م، وإجراء علاج الفاروا الشامل للمناحل بعد جني الصيف', 'Run 24h pond aerators (>30°C) & administer post-harvest thymol/oxalic Varroa strips'),
    },
    // Month 9 - Sep
    {
      monthIndex: 9,
      domain: 'cereals_fodder',
      institute: 'ITGC / ICARDA',
      taskTitle: pick(lang, 'بذر الفصة الخريفية وتجهيز بذور التناوب البقولي (فول/بازلاء)', 'Prime Autumn Alfalfa Seeding & Pulse Rotation Prep'),
      actionDetails: pick(lang, 'بذر الفصة قبل أمطار الخريف (أفضل موعد سنوي) وتجهيز حقول الفول والشعير العلفي', 'Optimal autumn alfalfa sowing before rains; prep fava beans & green barley plots'),
    },
    {
      monthIndex: 9,
      domain: 'orchards_palm',
      institute: 'ITDAS',
      taskTitle: pick(lang, 'بداية قطاف التمور المبكرة وفرز الدرجات للتبريد أو الدبس', 'Early Date Harvest, Grading & Cold-Room Prep (0–4°C)'),
      actionDetails: pick(lang, 'فرز التمر الرطب (>28% رطوبة) عن الجاف والتبريد السريع لحماية دقلة نور من سوسة التمر', 'Sort >28% wet grades for paste/dibs & shock-freeze dry lots vs Ectomyelois moth'),
    },
    // Month 10 - Oct
    {
      monthIndex: 10,
      domain: 'orchards_palm',
      institute: 'ITAFV / IOC',
      taskTitle: pick(lang, 'قطاف الزيتون البكر الممتاز والعصر البارد <27°م', 'Early Olive Harvest & Cold-Extraction (<27°C EVOO)'),
      actionDetails: pick(lang, 'عصر الثمار في صناديق مهواة خلال <24 ساعة، فصل الثمار الأرضية، وتحويل الجفت للكمبوست', 'Press ventilated crates within 24h <27°C for EVOO; route olive pomace to compost'),
    },
    {
      monthIndex: 10,
      domain: 'vegetables',
      institute: 'ITCMI',
      taskTitle: pick(lang, 'الزراعة الخريفية المبكرة للطماطم المحمية والملفوف والفول', 'Autumn Tunnel Planting (Tomato, Crucifers & Fava Beans)'),
      actionDetails: pick(lang, 'تغذية بالكمبوست الناضج/الفيرمي وتطبيق الفول المثبت للنيتروجين بالدورات المكشوفة', 'Incorporate cured vermicompost/manure & seed open-field fava bean rotation'),
    },
    // Month 11 - Nov
    {
      monthIndex: 11,
      domain: 'cereals_fodder',
      institute: 'ITGC',
      taskTitle: pick(lang, 'انطلاق حملة بذر القمح والشعير والتسميد الفوسفو-بوتاسي الأساسي', 'Main Cereal Sowing Campaign & Foundation P-K Fertilization'),
      actionDetails: pick(lang, 'بذر القمح الصلب والشعير (120–150 كجم/هـ) مع تسميد العمق والفوسفور', 'Seed durum wheat & barley (120–150 kg/ha) at 3–4 cm with starter P₂O₅'),
    },
    {
      monthIndex: 11,
      domain: 'livestock',
      institute: 'ITELV',
      taskTitle: pick(lang, 'تدعيم نعاج الولادات الخريفية (Steaming-up) وعلف الخضر والأعشاب', 'Late-Pregnancy Steaming-up & Winter Shelter Prep'),
      actionDetails: pick(lang, 'رفع طاقة وبروتين النعاج في الأسابيع الستة الأخيرة قبل الولادة وإغلاق فتحات تيارات البرد', 'Boost energy/protein in final 6 weeks gestation & seal cold-draft gaps cleanly'),
    },
    // Month 12 - Dec
    {
      monthIndex: 12,
      domain: 'livestock',
      institute: 'ITELV / CDER',
      taskTitle: pick(lang, 'تدفئة بيوت الفقس والحظائر بالبيوغاز وصيانة الجرارات والمجففات', 'Biogas Heating Integration & Off-Grid Hardware Maintenance'),
      actionDetails: pick(lang, 'تشغيل مفرّخات القميص المائي، تحضير مزارع الفطر الشتوية (18°م مثالية)، ومراجعة دفاتر الربحية', 'Run biogas water-jacket incubators, peak winter oyster mushrooms & audit year-end P&L'),
    },
    {
      monthIndex: 12,
      domain: 'aquaculture_bees',
      institute: 'ITELV / CNRDPA',
      taskTitle: pick(lang, 'التغذية الشتوية الجافة للنحل (كاندي) وفحص انخفاض حرارة المياه', 'Bee Winter Candy Reserves & Pond Cold-Dormancy Watch'),
      actionDetails: pick(lang, 'تقديم عجينة الكاندي للنحل دون سوائل ترفع الرطوبة، وخفض/وقف علف الكارب والبلطي تحت 14°م', 'Feed dry bee fondant (no cold syrup) & cut fish rations below 14–16°C water temp'),
    },
  ];

  const getSeason = (m: number) => {
    if (m === 12 || m <= 2) return seasons.winter;
    if (m >= 3 && m <= 5) return seasons.spring;
    if (m >= 6 && m <= 8) return seasons.summer;
    return seasons.autumn;
  };

  return entries.map((e) => ({
    ...e,
    monthName: monthNames[e.monthIndex - 1],
    seasonName: getSeason(e.monthIndex),
  }));
}
