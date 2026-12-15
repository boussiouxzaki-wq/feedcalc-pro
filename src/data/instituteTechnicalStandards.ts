import { Language } from '../types';

export type InstituteSupportedSpeciesId =
  | 'tilapia'
  | 'carp'
  | 'seabass'
  | 'mariculture'
  | 'spirulina'
  | 'alfalfa'
  | 'hydroponics'
  | 'azolla'
  | 'fruit_trees'
  | 'olive_oil'
  | 'date_palm_processing'
  | 'mushroom'
  | 'vermicompost'
  | 'bsf_insects'
  | 'protected_vegetables'
  | 'marine_fishing'
  | 'inland_fishing'
  | 'aquaponics'
  | 'mullet'
  | 'eel'
  | 'catfish_clarias'
  | 'pikeperch_trout';

const INSTITUTE_SUPPORTED_SET = new Set<string>([
  'tilapia',
  'carp',
  'seabass',
  'mariculture',
  'spirulina',
  'alfalfa',
  'hydroponics',
  'azolla',
  'fruit_trees',
  'olive_oil',
  'date_palm_processing',
  'mushroom',
  'vermicompost',
  'bsf_insects',
  'protected_vegetables',
  'marine_fishing',
  'inland_fishing',
  'aquaponics',
  'mullet',
  'eel',
  'catfish_clarias',
  'pikeperch_trout',
]);

export function isInstituteSupportedSpecies(
  speciesId?: string | null
): speciesId is InstituteSupportedSpeciesId {
  return !!speciesId && INSTITUTE_SUPPORTED_SET.has(speciesId);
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

export interface InstituteSpecRow {
  label: string;
  value: string;
}

export interface InstituteWarningItem {
  signal: string;
  cause: string;
  action: string;
}

export interface InstituteQualityStep {
  timing: string;
  control: string;
  details: string;
}

export interface InstituteTechnicalTelemetry {
  speciesId: InstituteSupportedSpeciesId;
  instituteSourceTitle: string;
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
  alertTriggered: boolean;
  alertTitle?: string;
  alertBody?: string;
  facilitySpecs: InstituteSpecRow[];
  protocolSpecs: InstituteSpecRow[];
  warnings: InstituteWarningItem[];
  qualityRoadmap: InstituteQualityStep[];
  summaryNotes: string[];
}

export function computeInstituteTechnicalMetrics(params: {
  speciesId: InstituteSupportedSpeciesId;
  weightKg: number;
  count: number;
  ageDays?: number;
  ambientTempC?: number;
  lang: Language;
}): InstituteTechnicalTelemetry {
  const { speciesId, weightKg, count, ambientTempC, lang } = params;
  const safeCount = Math.max(1, count);
  const totalKg = Math.max(0.1, weightKg * safeCount);
  const temp = ambientTempC && !isNaN(ambientTempC) ? ambientTempC : 24;

  // 1. CNRDPA + FAO Fisheries — Tilapia, Carp, Seabass, Mariculture, Spirulina
  if (speciesId === 'tilapia') {
    const tankM3Intensive = Number((totalKg / 25).toFixed(1)); // 25 kg/m³ conservative CNRDPA RAS/tank
    const irrigationPondSqm = Number((safeCount / 1.5).toFixed(0)); // 1.5 fish/m² integrated Saharan irrigation basin
    const minDoMgL = temp >= 28 ? 5.0 : 4.5;
    const tempAlert = temp < 17 || temp > 33;

    return {
      speciesId,
      instituteSourceTitle: pick(
        lang,
        'المركز الوطني CNRDPA بوسماعيل ومنظمة FAO — دليل تربية البلطي النيلي',
        'CNRDPA (Bou-Ismail) & FAO Nile Tilapia Technical Manual',
        'Manuel CNRDPA & FAO — Tilapia du Nil',
        'Manual CNRDPA & FAO — Tilapia del Nilo',
        'CNRDPA & FAO — Nil-Tilapia-Handbuch',
        'CNRDPA 与 FAO 尼罗罗非鱼养殖技术手册'
      ),
      stageTitle: pick(
        lang,
        'تخطيط الأحواض أو أحواض السقي الصحراوي وجودة المياه',
        'Tank / Irrigation-Basin Sizing & Water Chemistry',
        'Dimensionnement des Bassins & Qualité d’Eau',
        'Dimensionamiento de Estanques y Calidad de Agua',
        'Beckenauslegung & Wasserqualität',
        '养殖池/灌溉蓄水池规格与水质控制'
      ),
      kpi1Label: pick(lang, 'حجم الحوض المكثف (25 كجم/م³)', 'Intensive Tank Vol (25 kg/m³)'),
      kpi1Value: `${tankM3Intensive} m³`,
      kpi1Sub: `${Math.round(totalKg).toLocaleString()} kg ${pick(lang, 'كتلة حيوية', 'biomass')} · ${irrigationPondSqm} m² ${pick(lang, 'حوض سقي', 'pond')}`,
      kpi2Label: pick(lang, 'الأكسجين المذاب المطلوب (DO)', 'Min Dissolved Oxygen'),
      kpi2Value: `> ${minDoMgL} mg/L`,
      kpi2Sub: pick(lang, 'تهوية ميكانيكية مستمرة ليلاً', 'Aeration essential overnight'),
      kpi3Label: pick(lang, 'الأمونيا السامة (NH₃)', 'Toxic Ammonia Ceiling'),
      kpi3Value: '< 0.05 mg/L',
      kpi3Sub: `pH 6.8–8.2 · NO₂ < 0.2 mg/L`,
      kpi4Label: pick(lang, 'الحرارة المثلى للتحويل', 'Optimal Growth Temp'),
      kpi4Value: '26–30 °C',
      kpi4Sub: pick(lang, 'التغذية تنخفض تحت 20°م', 'Feeding slows <20°C'),
      alertTriggered: tempAlert,
      alertTitle:
        temp < 17
          ? pick(lang, 'حرارة ماء منخفضة (<17°م): توقف عن التغذية الثقيلة!', 'Low Water Temp (<17°C): Reduce/Halt Feeding!')
          : pick(lang, 'حرارة ماء حرجة (>33°م): خطر نقص الأكسجين!', 'High Water Temp (>33°C): Hypoxia Alert!'),
      alertBody:
        temp < 17
          ? pick(
              lang,
              'البلطي استوائي؛ دون 17°م يتباطأ الهضم بشدة. قلل العلف 70% أو أوقفه مؤقتاً واستخدم تغطية الدفيئة.',
              'Tilapia metabolism stalls below 17°C; cut rations sharply to prevent rot and cover basins.'
            )
          : pick(
              lang,
              'ذوبان الأكسجين ينخفض بالماء الساخن؛ شغل البدالات طوال 24 ساعة وأجرِ تبديلاً جزئياً بماء أبرد.',
              'Warm water holds less O₂; run paddlewheels/blowers 24/7 and perform cool water exchange.'
            ),
      facilitySpecs: [
        { label: pick(lang, 'الكتلة الحيوية وحجم الحوض المكثف', 'Biomass & intensive RAS tank'), value: `${Math.round(totalKg)} kg → ${tankM3Intensive} m³ (20–30 kg/m³)` },
        { label: pick(lang, 'حوض السقي الفلاحي المتكامل (CNRDPA)', 'Integrated farm irrigation basin'), value: `1–2 fish/m² → ${irrigationPondSqm} m² (water reuse for crops)` },
        { label: pick(lang, 'نسبة التبديل المائي أو البيوفلتر', 'Daily water exchange / biofilter'), value: pick(lang, '10–20% يومياً (أو فلتر بيولوجي + تهوية)', '10–20%/day or recirculating biofilter') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'أحجام العلف الطافي (FAO)', 'Floating pellet sizing'), value: pick(lang, '<15 جم (فتات 35% بروتين) ← >100 جم (3-4 مم 28-32%)', '<15g (crumble 35% CP) → >100g (3–4mm 28–32% CP)') },
        { label: pick(lang, 'توزيع الوجبات بالسطوع والماء', 'Meal timing discipline'), value: pick(lang, 'بعد شروق الشمس بـ 2 ساعة وقبل الغروب (تجنب هبوط DO فجراً)', 'Mid-morning to late afternoon after DO recovers') },
      ],
      warnings: [
        {
          signal: pick(lang, 'طفو الأسماك قرب السطح في الفجر مع فتح الأفواه (Piping)', 'Fish gasping at surface at dawn'),
          cause: pick(lang, 'انهيار الأكسجين المذاب (<2.5 mg/L) بسبب كثافة عالية أو بقايا علف متعفنة', 'Dissolved oxygen crash (<2.5 mg/L) from biomass/decay'),
          action: pick(lang, 'أوقف العلف فوراً، شغّل التهوية القصوى، واضخ ماءً عذباً متأكسجاً', 'Stop feeding, boost aeration immediately & flush fresh water'),
        },
        {
          signal: pick(lang, 'جحوظ العين (Exophthalmia) أو بقع حمراء على الزعانف', 'Pop-eye or hemorrhagic fin lesions'),
          cause: pick(lang, 'بكتيريا Streptococcus / Aeromonas غالباً بسبب تذبذب الحرارة أو ارتفاع الأمونيا', 'Streptococcosis / Aeromonas triggered by ammonia or thermal shock'),
          action: pick(lang, 'افحص NH₃ و pH، اعزل المصاب، واستشر الطبيب البيطري المائي', 'Test NH₃/pH, isolate sick fish & consult aquatic vet'),
        },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'يومي (فجراً ومساءً)', 'Daily (Dawn & Dusk)'), control: pick(lang, 'قياس DO والحرارة والشفافية (Secchi 30–40 سم)', 'Check DO, Temp & Secchi disk (30–40 cm)'), details: pick(lang, 'ضمان >4.5 mg/L أكسجين قبل وجبة الصباح', 'Never feed if dawn DO < 3.5 mg/L') },
        { timing: pick(lang, 'أسبوعي', 'Weekly'), control: pick(lang, 'تحليل الأمونيا NH₃ والنيتريت NO₂ وأخذ عينة وزن 5%', 'NH₃/NO₂ test & 5% sample weighing'), details: pick(lang, 'تحديث كمية العلف حسب الوزن الفعلي', 'Recalculate ration for actual biomass') },
      ],
      summaryNotes: [
        pick(
          lang,
          `🐟 مرجع CNRDPA/FAO للبلطي: كتلة ${Math.round(totalKg)} كجم | حوض مكثف ${tankM3Intensive} م³ (أو ${irrigationPondSqm} م² سقي متكامل) | DO > ${minDoMgL} mg/L | أمونيا < 0.05 mg/L`,
          `🐟 CNRDPA/FAO Tilapia: ${Math.round(totalKg)} kg biomass | ${tankM3Intensive} m³ intensive tank (or ${irrigationPondSqm} m² farm pond) | DO > ${minDoMgL} mg/L`
        ),
      ],
    };
  }

  if (speciesId === 'carp') {
    const pondSqm = Number((totalKg / 1.2).toFixed(0)); // 1.2 kg/m² polyculture semi-intensive
    const tankM3 = Number((totalKg / 15).toFixed(1));
    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'دليل FAO وCNRDPA لاستزراع أسماك الشبوط (الكارب) بالاستزراع المختلط', 'FAO & CNRDPA Carp Polyculture Pond Manual'),
      stageTitle: pick(lang, 'تخطيط برك التسميد والكارب المختلط وجودة المياه', 'Polyculture Pond Sizing & Water Quality'),
      kpi1Label: pick(lang, 'مساحة البركة الموصى بها', 'Polyculture Pond Area'),
      kpi1Value: `${pondSqm} m²`,
      kpi1Sub: `${tankM3} m³ ${pick(lang, 'في نظام مكثف', 'if tank-cultured')}`,
      kpi2Label: pick(lang, 'الأكسجين المذاب الأدنى', 'Minimum Dissolved Oxygen'),
      kpi2Value: '> 4.0 mg/L',
      kpi2Sub: pick(lang, 'يتحمل انخفاضاً مؤقتاً لـ 3.0 mg/L', 'Brief tolerance to 3.0 mg/L'),
      kpi3Label: pick(lang, 'الأمونيا الحرة (NH₃)', 'Max Free Ammonia'),
      kpi3Value: '< 0.05 mg/L',
      kpi3Sub: `pH 6.8–8.5 · Secchi 25–35 cm`,
      kpi4Label: pick(lang, 'الحرارة المثلى للتسمين', 'Optimal Temp Range'),
      kpi4Value: '20–28 °C',
      kpi4Sub: pick(lang, 'يخمل الغذاء تحت 10°م شتاءً', 'Winter dormancy <10°C'),
      alertTriggered: temp > 31,
      alertTitle: pick(lang, 'ارتفاع حرارة البركة (>31°م): خطر تعفن الأعلاف السفلية!', 'High Pond Temp (>31°C): Bottom Decay Risk!'),
      alertBody: pick(lang, 'زد التهوية وتدفق الماء العذب، وقلل التسميد العضوي لتفادي نضوب الأكسجين ليلاً.', 'Boost aeration/fresh inflow and pause organic pond manuring to avert overnight oxygen crash.'),
      facilitySpecs: [
        { label: pick(lang, 'الاستزراع متعدد الطبقات (Polyculture)', 'Polyculture density'), value: `0.8–1.5 kg/m² → ${pondSqm} m² (depth 1.2–1.5 m)` },
        { label: pick(lang, 'الشفافية بالقرص (البلانكتون)', 'Secchi disk bloom target'), value: '25–35 cm (plankton natural feed)' },
      ],
      protocolSpecs: [
        { label: pick(lang, 'المزج النوعي المثالي (FAO)', 'Optimal species polyculture mix'), value: pick(lang, 'كارب شائع (قاع) + فضي (عوالق نباتية) + عاشب (حشائش)', 'Common (bottom) + Silver (phytoplankton) + Grass carp') },
        { label: pick(lang, 'نقاط التغذية الثابتة', 'Fixed feeding stations'), value: pick(lang, 'تقديم العلف بمكان محدد يومياً لتقليل هدر الحبوب بالطين', 'Feed on fixed platforms/trays to monitor intake') },
      ],
      warnings: [
        { signal: pick(lang, 'حكة واحتكاك بجدران البركة أو قروح جلدية', 'Flashing against pond walls or skin ulcers'), cause: pick(lang, 'طفيليات خارجية (Ich / Lernea) أو بكتيريا موسم الربيع', 'Ectoparasites or spring Ulcer/Aeromonas infection'), action: pick(lang, 'افحص العينة مجهرياً مع بيطري مائي وجدد الماء', 'Microscopic gill/mucus check via aquatic vet & water flush') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'قبل التحضين بـ 15 يوم', '15 days pre-stocking'), control: pick(lang, 'تجفيف البركة + جير حي 500 كجم/هكتار', 'Pond sun-drying & quicklime sanitation'), details: pick(lang, 'قتل بيض الطفيليات وضبط قلوية التربة', 'Eliminates wild fish eggs & stabilizes pH') },
      ],
      summaryNotes: [
        pick(lang, `🐟 معيار FAO/CNRDPA للكارب: بركة ${pondSqm} م² (أو ${tankM3} م³ مكثف) | DO > 4.0 mg/L | شفافية 25–35 سم | حرارة مثلى 20–28°م`, `🐟 FAO/CNRDPA Carp: ${pondSqm} m² pond (${tankM3} m³ tank) | DO > 4.0 mg/L | Secchi 25–35 cm`),
      ],
    };
  }

  if (speciesId === 'seabass' || speciesId === 'mariculture') {
    const isMari = speciesId === 'mariculture';
    const tankM3 = Number((totalKg / 20).toFixed(1)); // 20 kg/m³ safe CNRDPA marine grow-out
    const tempAlert = temp > 26.5;

    return {
      speciesId,
      instituteSourceTitle: pick(
        lang,
        'المركز الوطني CNRDPA ومنظمة FAO — دليل تربية القاروص والأقفاص البحرية',
        'CNRDPA & FAO Mediterranean Marine Fish / Cage Culture Manual'
      ),
      stageTitle: isMari ? pick(lang, 'إدارة الأقفاص البحرية والتيارات والصحة السمكية', 'Marine Sea-Cage Sizing & Biofouling Control') : pick(lang, 'تربية القاروص البحري وضبط الملوحة والأكسجين', 'Seabass Grow-Out, Salinity & DO Control'),
      kpi1Label: pick(lang, 'حجم القفص / الحوض (20 كجم/م³)', 'Cage / Tank Volume (20 kg/m³)'),
      kpi1Value: `${tankM3} m³`,
      kpi1Sub: `${Math.round(totalKg)} kg · ${pick(lang, 'حد أقصى 25–30 كجم/م³', 'max 25–30 kg/m³')}`,
      kpi2Label: pick(lang, 'الأكسجين المذاب الصارم', 'Strict Min DO (>5.5 mg/L)'),
      kpi2Value: '> 5.5 mg/L',
      kpi2Sub: pick(lang, 'حساسية عالية مقارنة بالمياه العذبة', 'Salinity lowers O₂ solubility'),
      kpi3Label: pick(lang, 'الأمونيا السامة (بحري)', 'Toxic Ammonia NH₃'),
      kpi3Value: '< 0.02 mg/L',
      kpi3Sub: `Salinity 25–37 ppt · pH 7.8–8.3`,
      kpi4Label: pick(lang, 'حرارة البحر/الحوض المثلى', 'Optimal Marine Temp'),
      kpi4Value: '18–24 °C',
      kpi4Sub: pick(lang, 'خطر الفيبريو >26.5°م', 'Vibriosis risk >26.5°C'),
      alertTriggered: tempAlert,
      alertTitle: pick(lang, 'تنبيه حرارة بحرية مرتفعة (>26.5°م) — خطر Vibriosis!', 'Marine Heat Alert (>26.5°C) — Vibriosis Risk!'),
      alertBody: pick(lang, 'ماء البحر الدافئ يحمل أكسجيناً أقل ويسرّع البكتيريا البحرية؛ خفض التغذية 30%، ضاعف الأكسجين/تغيير الشباك، واستشر البيطري.', 'Warm seawater drops dissolved O₂ and triggers Vibriosis; trim rations 30%, boost oxygenation & clean cage nets.'),
      facilitySpecs: [
        { label: pick(lang, 'الكثافة النهائية الآمنة (CNRDPA)', 'Safe harvest stocking density'), value: `15–25 kg/m³ → ${tankM3} m³` },
        { label: pick(lang, 'تبادل المياه / نظافة الشباك', 'Net biofouling & current flow'), value: pick(lang, 'تغيير/تنظيف الشباك كل 15–30 يوماً لضمان مرور التيار', 'Clean/swap nets every 15–30d for O₂ exchange') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'علف بحري غني بالبروتين والأحماض', 'Marine carnivorous ration specs'), value: '42–48% CP · 14–18% Lipid · EPA/DHA rich' },
        { label: pick(lang, 'الفرز الدوري للأحجام (Grading)', 'Regular size grading'), value: pick(lang, 'كل 30–45 يوم لمنع التنافس والافتراس في الأحجام الصغيرة', 'Every 30–45d to prevent cannibalism in juveniles') },
      ],
      warnings: [
        { signal: pick(lang, 'فقدان الشهية + بقع دموية عند قاعدة الزعانف أو جحوظ العين', 'Anorexia + fin-base hemorrhages or cloudy eyes'), cause: pick(lang, 'تسمم الفيبريو (Vibriosis) أو بايستوريلا بحرية أو طفيلي الغلاصم', 'Marine Vibriosis, Photobacteriosis, or Sparicotyle gill flukes'), action: pick(lang, 'أوقف العلف يوماً، أرسل عينة لمخبر CNRDPA/بيطري، وفحص الغلاصم', 'Fast 24h, submit fresh sample to aquatic vet lab & verify net O₂ flow') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'عند وزن 5–15 جم', 'At 5–15g fingerlings'), control: pick(lang, 'تلقيح ضد Vibriosis + باستوريلوز بالغطس/الحقن', 'Immersion/IP vaccine vs Vibrio & Pasteurella'), details: pick(lang, 'يرفع بقاء الأقفاص البحرية بشكل كبير', 'Critical pre-cage transfer protection') },
      ],
      summaryNotes: [
        pick(lang, `🐟 معيار CNRDPA/FAO البحري: حجم ${tankM3} م³ (20 كجم/م³) | DO > 5.5 mg/L | NH₃ < 0.02 mg/L | ملوحة 25–37 ppt`, `🐟 CNRDPA/FAO Marine Standard: ${tankM3} m³ (20 kg/m³) | DO > 5.5 mg/L | NH₃ < 0.02 mg/L`),
      ],
    };
  }

  if (speciesId === 'marine_fishing' || speciesId === 'inland_fishing') {
    const isMarine = speciesId === 'marine_fishing';
    const tripDays = Math.min(14, Math.max(0.5, params.ageDays ?? (isMarine ? 2 : 1)));
    const tempRatio = temp >= 32 ? 1.35 : temp >= 26 ? 1.18 : temp <= 14 ? 0.85 : 1.0;
    const iceRatio = Number(((isMarine ? 1.15 : 1.02) * tempRatio * (1 + Math.max(0, tripDays - 1) * 0.22)).toFixed(2));
    const iceKg = Math.round(totalKg * iceRatio);
    const boxes = Math.max(1, Math.ceil(totalKg / 30));
    const heatRisk = temp >= 28;

    return {
      speciesId,
      instituteSourceTitle: pick(
        lang,
        isMarine
          ? 'المركز الوطني CNRDPA ومنظمة FAO — دليل المصايد البحرية المستدامة وسلسلة التبريد'
          : 'المركز الوطني CNRDPA ومنظمة FAO — دليل الصيد القاري بالسدود وتقنين الشباك',
        isMarine
          ? 'CNRDPA & FAO Code of Conduct — Marine Capture Cold-Chain & Gear Standards'
          : 'CNRDPA & FAO Inland Fisheries — Reservoir Stock Management & Cold-Chain'
      ),
      stageTitle: isMarine
        ? pick(lang, 'موازنة الثلج المجروش (0–2°م)، الصناديق المعزولة، وشباك الصيد القانونية', 'On-Board Flake Ice Sizing (0–2°C), Insulated Boxes & Mesh Compliance')
        : pick(lang, 'حفظ مصيد السدود والبحيرات بالثلج، الشباك الانتقائية، ومنع صيد الزريعة', 'Reservoir Catch Icing (0–2°C), Selective ≥60mm Nets & Spawning Rest'),
      kpi1Label: pick(lang, `كمية الثلج المجروش (${iceRatio}:1)`, `Flake Ice Required (${iceRatio}:1)`),
      kpi1Value: `${iceKg} kg`,
      kpi1Sub: `${Math.round(totalKg)} kg ${pick(lang, 'مصيد مستهدف', 'catch')} · ${tripDays} d`,
      kpi2Label: pick(lang, 'الصناديق المعزولة (30 كجم)', 'Insulated 30-kg Fish Boxes'),
      kpi2Value: `${boxes} ${pick(lang, 'صندوق', 'boxes')}`,
      kpi2Sub: pick(lang, 'حرارة اللب 0–2°م طوال الرحلة', 'Maintain 0–2°C core continuously'),
      kpi3Label: pick(lang, 'الحد الأدنى لعين الشبكة', 'Legal Minimum Net Mesh'),
      kpi3Value: isMarine ? '≥ 40 mm' : '≥ 60 mm',
      kpi3Sub: isMarine ? pick(lang, '20 ملم للسردين — 40–50 ملم جيب قاع', '20mm pelagic / 40–50mm trawl codend') : pick(lang, 'تحرير الزريعة دون 20 سم فوراً', 'Release juveniles <20 cm alive'),
      kpi4Label: pick(lang, 'سقف حرارة الأمان (الهيستامين)', 'Safe Hold Core Ceiling'),
      kpi4Value: '≤ 2.0 °C',
      kpi4Sub: isMarine ? pick(lang, 'خطر الهيستامين فوق 4°م بالأسماك السطحية', 'Histamine risk >4°C in oily fish') : pick(lang, 'غسل بماء نقي لا بماء طين الشاطئ', 'Rinse in clean water, never silt'),
      alertTriggered: heatRisk,
      alertTitle: pick(lang, `تنبيه إجهاد حراري للمصيد (${temp}°م) — خطر التلف السريع والهيستامين!`, `Warm Ambient Alert (${temp}°C) — Rapid Spoilage & Histamine Risk!`),
      alertBody: pick(lang, 'الحرارة المرتفعة تضاعف ذوبان الثلج وتنشّط الهيستامين خلال ساعات. برد المصيد فوراً بخليط الثلج والماء (0°م) وضع غطاءً عاكساً للصناديق.', 'High air/sea temp speeds ice melt and histamine buildup. Pre-chill catch in 0°C slurry ice immediately and shield boxes from direct sun.'),
      facilitySpecs: [
        { label: pick(lang, 'مخزون الثلج والصناديق (CNRDPA/FAO)', 'Cold-chain loading target'), value: `${iceKg} kg ${pick(lang, 'ثلج', 'ice')} / ${boxes} ${pick(lang, 'صندوق 50–60 لتر', 'boxes')}` },
        { label: pick(lang, 'تنظيم الراحة البيولوجية', 'Biological Rest & Zone Logbook'), value: isMarine ? pick(lang, 'وقف الجر والصيد في فترات التكاثر وتدوين منطقة الصيد', 'Honor seasonal closures & log catch/zone') : pick(lang, 'احترام فترة تكاثر الكارب/الشبوط بالسد (أفريل–جوان)', 'Respect Apr–Jun reservoir spawning closures') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'نسبة الثلج حسب الجو', 'Ice-to-fish ratio'), value: pick(lang, `1:1 شتاءً إلى 1.6:1 صيفاً والرحلات المتعددة (${iceRatio}:1 الآن)`, `1:1 winter up to 1.6:1 warm/multi-day (${iceRatio}:1 active)`) },
        { label: pick(lang, 'الصحة والنظافة على المتن', 'Deck hygiene & sorting'), value: pick(lang, 'فصل الأنواع والأحجام + تطهير الصناديق بعد كل تفريغ بالكلور الغذائي', 'Sort by species/size & sanitize boxes post-landing') },
      ],
      warnings: [
        { signal: pick(lang, 'رائحة نشادر/أمونيا أو انتفاخ أحشاء أو عين غائرة', 'Ammonia smell, belly burn or sunken cloudy eyes'), cause: pick(lang, 'تأخر التثليج بعد الصيد أو ارتفاع حرارة اللب فوق 4°م', 'Delayed deck icing or core temp >4°C'), action: pick(lang, 'استبعد الدفعة من التسويق الطازج وراجع التبريد الفوري قبل انقضاء 30 دقيقة من السحب', 'Withdraw spoiled lot from fresh sale & ice catch <30 min after hauling') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'من لحظة السحب بالميناء/السد', 'Deck hauling to landing'), control: pick(lang, 'تثليج طبقي 0–2°م + تفادي الدهس في أكوام عالية', 'Layered 0–2°C icing & shallow crates (<40 cm)'), details: pick(lang, 'يمنع تهشم لحم السردين والكارب ويضاعف مدة الصلاحية إلى 5–8 أيام', 'Prevents crushing delicate flesh & extends shelf-life to 5–8 days') },
      ],
      summaryNotes: [
        pick(
          lang,
          `⚓ معيار CNRDPA/FAO للصيد: ${iceKg} كجم ثلج (${iceRatio}:1) | ${boxes} صندوق 30 كجم | عين شبكة ${isMarine ? '≥40 ملم' : '≥60 ملم'} | حفظ ≤ 2°م`,
          `⚓ CNRDPA/FAO Capture Standard: ${iceKg} kg ice (${iceRatio}:1) | ${boxes} × 30-kg boxes | Mesh ${isMarine ? '≥40 mm' : '≥60 mm'} | Core ≤ 2°C`
        ),
      ],
    };
  }

  if (speciesId === 'aquaponics') {
    const tankM3 = Number(Math.max(1, totalKg / 22).toFixed(1)); // FAO 589: 20–25 kg/m³ fish tank density
    const dailyFeedKgEst = Math.max(0.1, totalKg * 0.025);
    const dailyFeedG = Math.round(dailyFeedKgEst * 1000);
    const leafyBedSqm = Number((dailyFeedG / 45).toFixed(1)); // 40–50 g feed/m²/day leafy greens
    const fruitingBedSqm = Number((dailyFeedG / 70).toFixed(1)); // 60–80 g feed/m²/day fruiting crops
    const tanGPerDay = Number((dailyFeedG * 0.032).toFixed(1)); // ~3.2% of feed turns into TAN
    const biofilterK1Liters = Math.max(50, Math.round((tanGPerDay / 0.35 / 500) * 1000 * 1.35)); // K1 media ~500 m²/m³ @ ~55% fill -> ~1.35x volume
    const dailyMakeupWaterL = Math.round(tankM3 * 1000 * 0.018); // ~1.8% daily ET makeup (90% savings)
    const estMonthlyVegKg = Math.round(leafyBedSqm * 4.5);
    const bioStress = temp < 18 || temp > 31;

    return {
      speciesId,
      instituteSourceTitle: pick(
        lang,
        'دليل الفاو FAO (الورقة التقنية 589) وجامعة جزر العذراء UVI للأكوابونيك المتكامل',
        'FAO Fisheries Paper 589 & UVI Aquaponics Engineering Standard'
      ),
      stageTitle: pick(
        lang,
        'موازنة كتلة الأسماك، مساحة أحواض الزراعة، حجم الفلتر الحيوي وتثبيت pH 6.8–7.0',
        'Fish Biomass, Feeding-Rate Grow-Bed Sizing, Biofilter & pH 6.8–7.0 Balance'
      ),
      kpi1Label: pick(lang, 'حجم حوض الأسماك (22 كجم/م³)', 'Fish Rearing Tank (22 kg/m³)'),
      kpi1Value: `${tankM3} m³`,
      kpi1Sub: `${Math.round(totalKg)} kg ${pick(lang, 'كتلة سمك حية', 'fish biomass')}`,
      kpi2Label: pick(lang, 'مساحة أحواض الخضر (45–70 جم/م²)', 'Coupled Plant Grow Area'),
      kpi2Value: `${leafyBedSqm} m²`,
      kpi2Sub: `${pick(lang, 'ورقيات DWC', 'Leafy DWC')} · ${fruitingBedSqm} m² ${pick(lang, 'ثمرية', 'fruiting')}`,
      kpi3Label: pick(lang, 'الفلتر الحيوي (حشوة K1 / حصى)', 'Biofilter Media (K1 MBBR)'),
      kpi3Value: `${biofilterK1Liters} L`,
      kpi3Sub: `${tanGPerDay} g TAN/day · ${pick(lang, 'نترجة كاملة', 'nitrification')}`,
      kpi4Label: pick(lang, 'نطاق pH التوافقي والأكسجين', 'Compromise pH & DO'),
      kpi4Value: '6.8–7.0 pH',
      kpi4Sub: `DO > 5.5 mg/L · +${dailyMakeupWaterL} L/d ${pick(lang, 'ماء تعويضي', 'makeup')}`,
      alertTriggered: bioStress,
      alertTitle: temp < 18
        ? pick(lang, `برودة الماء (${temp}°م): تباطؤ بكتيريا النترجة والبلطي!`, `Cold Water (${temp}°C): Nitrifiers & Tilapia Slowing!`)
        : pick(lang, `حرارة مرتفعة (${temp}°م): هبوط الأكسجين الذائب واحتراق الجذور!`, `High Water Temp (${temp}°C): Low DO & Root Rot Risk!`),
      alertBody: temp < 18
        ? pick(lang, 'تحت 18°م تتباطأ بكتيريا Nitrosomonas فتتراكم الأمونيا والنيتريت؛ خفض العلف للنصف وغطِّ الحوض بدفيئة أو شغّل سخاناً شمسياً.', 'Below 18°C nitrifying bacteria slow sharply risking ammonia spikes; cut feed 50% and insulate greenhouse/tanks.')
        : pick(lang, 'فوق 31°م يهبط الأكسجين الذائب فتختنق الأسماك والجذور؛ ظلّل الخزانات وشغّل مهويات فينتوري/ديسك 24 ساعة.', 'Above 31°C DO crashes threaten fish and plant roots; deploy 50% shade cloth and continuous air diffusers.'),
      facilitySpecs: [
        { label: pick(lang, 'الإنتاج الخضري المتوقع (FAO 589)', 'Monthly harvest potential'), value: `~${estMonthlyVegKg} kg/${pick(lang, 'شهر خضر', 'mo greens')} + ${Math.round(totalKg)} kg ${pick(lang, 'سمك', 'fish')}` },
        { label: pick(lang, 'نسبة التدوير والفلتر الميكانيكي', 'Water turnover & solids removal'), value: pick(lang, `1–2× حجم الحوض/ساعة عبر فاصل دوامي (Swirl Separator) قبل الفلتر الحيوي`, `1–2× tank volume/hr via swirl/radial clarifier before biofilter`) },
      ],
      protocolSpecs: [
        { label: pick(lang, 'التوازن الكيميائي والتسميد المكمل', 'Buffering & trace micronutrients'), value: pick(lang, 'معادلة الحموضة بـ Ca(OH)₂ / KHCO₃ + إضافة حديد مخلبي DTPA 2 ملغ/ل كل 2–3 أسابيع', 'Buffer pH with Ca(OH)₂ / KHCO₃ + dose chelated Fe-DTPA (2 mg/L) every 2–3 wks') },
        { label: pick(lang, 'قاعدة السمية الحرجة (Zero-Biocide)', 'Strict zero-pesticide safeguard'), value: pick(lang, 'ممنوع استخدام أي مبيد كيميائي أو نحاس؛ استعمل المكافحة الحيوية أو صابون البوتاسيوم خارج الماء', 'NEVER dose copper or synthetic pesticides; use biocontrols or neem away from water') },
      ],
      warnings: [
        { signal: pick(lang, 'اصفرار الأوراق الحديثة مع بقاء العروق خضراء (Chlorosis) أو ارتفاع NO₂ > 1 mg/L', 'Interveinal chlorosis on new leaves or Nitrite NO₂⁻ > 1.0 mg/L'), cause: pick(lang, 'نقص الحديد الميسّر فوق pH 7.2 أو تراكم رواسب عضوية لا هوائية', 'Iron lockup at pH >7.2 or clogged anaerobic solids in biofilter'), action: pick(lang, 'اضبط pH إلى 6.8، أضف حديد مخلبي DTPA/EDDHA، ونظف الفلتر الميكانيكي (Swirl) وزد التهوية', 'Lower pH gently to 6.8, add chelated Fe-DTPA, purge swirl solids & boost aeration') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'يومي / كل 3 أيام', 'Daily / Every 3 days'), control: pick(lang, 'قياس DO، الحرارة، pH، وNH₃/NO₂ عند البدء', 'Log DO, Water Temp, pH & NH₃/NO₂'), details: pick(lang, 'أوقف العلف فوراً إذا تجاوزت NH₃ أو NO₂ الحد 1.0 ملغ/ل', 'Halt feeding immediately if NH₃ or NO₂ exceeds 1.0 mg/L') },
      ],
      summaryNotes: [
        pick(
          lang,
          `🐟🌿 هندسة FAO 589 للأكوابونيك: حوض ${tankM3} م³ | مساحات زراعة ${leafyBedSqm} م² ورقيات (أو ${fruitingBedSqm} م² ثمرية) | فلتر حيوي ${biofilterK1Liters} لتر K1 | pH 6.8–7.0 | توفير ماء 90% (+${dailyMakeupWaterL} ل/يوم فقط)`,
          `🐟🌿 FAO 589 Aquaponics: ${tankM3} m³ fish tank | ${leafyBedSqm} m² leafy beds (${fruitingBedSqm} m² fruiting) | ${biofilterK1Liters} L K1 biofilter | pH 6.8–7.0 | 90% water saved (${dailyMakeupWaterL} L/d makeup)`
        ),
      ],
    };
  }

  if (speciesId === 'mullet') {
    const pondSqm = Math.max(25, Math.round(safeCount / 2.0));
    const tankM3 = Number(Math.max(1, totalKg / 18).toFixed(1));
    const salinityRisk = temp < 14 || temp > 32;
    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'المركز الوطني CNRDPA ومنظمة FAO — دليل تربية بوري المياه العذبة والبحيرات', 'CNRDPA & FAO Freshwater Mullet & Polyculture Technical Guide'),
      stageTitle: pick(lang, 'تأقلم الزريعة مع المياه العذبة، مساحة البرك المختلطة ومنع القفز', 'Freshwater Acclimation, Polyculture Pond Area & Jump Protection'),
      kpi1Label: pick(lang, 'مساحة البركة المختلطة (2 سمكة/م²)', 'Polyculture Pond Area (2 fish/m²)'),
      kpi1Value: `${pondSqm} m²`,
      kpi1Sub: `${tankM3} m³ ${pick(lang, 'في حوض مكثف (18 كجم/م³)', 'if intensive tank')}`,
      kpi2Label: pick(lang, 'الأكسجين المذاب الأدنى', 'Min Dissolved Oxygen'),
      kpi2Value: '> 4.5 mg/L',
      kpi2Sub: pick(lang, 'البوري نشط قرب السطح فجراً', 'Active near surface at dawn'),
      kpi3Label: pick(lang, 'عتبة تأقلم الملوحة', 'Salinity Step-Down Target'),
      kpi3Value: '0–5 ppt',
      kpi3Sub: pick(lang, 'خفض ≤5 ppt/يوم من ماء المصب', 'Reduce ≤5 ppt/day smoothly'),
      kpi4Label: pick(lang, 'حرارة المياه المثلى', 'Optimal Water Temp'),
      kpi4Value: '20–28 °C',
      kpi4Sub: pick(lang, 'يتحمل 14–31°م', 'Tolerates 14–31°C'),
      alertTriggered: salinityRisk,
      alertTitle: temp < 14 ? pick(lang, 'برودة الماء (<14°م): تباطؤ الهضم!', 'Cold Water (<14°C): Slow Digestion!') : pick(lang, 'حرارة ماء مرتفعة (>32°م): خطر تعكر ونقص أكسجين!', 'High Pond Heat (>32°C): DO Crash Alert!'),
      alertBody: pick(lang, 'حافظ على تهوية سطحية ليلاً وشبك ارتفاع 40 سم حول الحوض لمنع قفز البوري قرب أنابيب الصب.', 'Keep night aeration active and install 40 cm jump barriers around pond banks near water inlets.'),
      facilitySpecs: [
        { label: pick(lang, 'الدور البيئي في البركة المختلطة', 'Polyculture ecological role'), value: pick(lang, 'يتغذى على الفتات والطحالب القاعية مع الكارب والبلطي', 'Detritus/periphyton grazer beside carp & tilapia') },
        { label: pick(lang, 'التصميم المحيطي ضد القفز', 'Anti-jump perimeter net'), value: pick(lang, 'شبك ناعم بارتفاع 40–50 سم أعلى حافة الحوض', '40–50 cm net rim above tank/pond waterline') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'تأقلم الزريعة البحرية', 'Fry freshwater weaning'), value: pick(lang, 'تخفيض تدريجي على 3–5 أيام (≤5 ppt يومياً) مع تهوية مستمرة', 'Step down salinity over 3–5 days with steady aeration') },
      ],
      warnings: [
        { signal: pick(lang, 'قفز الأسماك أو نفوق زريعة بعد النقل', 'Surface jumping or fry mortality post-stocking'), cause: pick(lang, 'صدمة أسموزية من خفض الملوحة السريع أو اضطراب عند صب الماء', 'Rapid salinity osmotic shock or inflow disturbance'), action: pick(lang, 'تأكد من التطابق الحراري والأسموزي تدريجياً وركّب شبك الحماية', 'Slow salinity transition & add 40 cm jump screen') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'الأسبوع الأول بعد التحضين', 'Week 1 post-stocking'), control: pick(lang, 'مراقبة الحيوية وتوزيع العلف الناعم 38% بروتين', 'Monitor schooling & feed 38% CP starter crumble'), details: pick(lang, 'الانتقال إلى 28–34% بروتين بعد بلوغ 30 جم', 'Switch to 28–34% CP grower above 30 g') },
      ],
      summaryNotes: [
        pick(lang, `🐟 معيار البوري العذب CNRDPA/FAO: بركة ${pondSqm} م² | تأقلم ≤5 ppt/يوم | DO > 4.5 mg/L | شبك 40 سم`, `🐟 CNRDPA/FAO Mullet: ${pondSqm} m² pond | Step-down ≤5 ppt/d | DO > 4.5 mg/L`),
      ],
    };
  }

  if (speciesId === 'eel') {
    const tankM3 = Number(Math.max(0.5, totalKg / 65).toFixed(1));
    const chillTankL = Math.max(80, Math.round(totalKg * 2.5));
    const bioAlert = temp < 14 || temp > 28;
    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'CNRDPA الجزائر / تونس وGFCM/CITES — صيد البحيرات وتربية الأنقليس الأوروبي', 'CNRDPA Algeria/Tunisia & GFCM/CITES — European Eel Fishery & RAS Standard'),
      stageTitle: pick(lang, 'تسيير مصايد البحيرات (الأوبيرة، الملاح، إشكل، بنزرت)، سلسلة النقل الحي وحظائر RAS', 'Lagoon Capture Management, Live Cold-Chain (6–10°C) & RAS Tank Specs'),
      kpi1Label: pick(lang, 'حجم حوض RAS (65 كجم/م³)', 'RAS Tank Volume (65 kg/m³)'),
      kpi1Value: `${tankM3} m³`,
      kpi1Sub: `${chillTankL} L ${pick(lang, 'حوض نقل حي 6–10°م', 'live transport @ 6–10°C')}`,
      kpi2Label: pick(lang, 'الأكسجين المذاب الصارم', 'Strict Dissolved Oxygen'),
      kpi2Value: '> 6.0 mg/L',
      kpi2Sub: pick(lang, 'حساس لنقص الأكسجين والأمونيا NH₃ <0.02', 'NH₃ must remain <0.02 mg/L'),
      kpi3Label: pick(lang, 'الحجم القانوني بالبحيرات (CITES)', 'Legal Capture Minimum (GFCM)'),
      kpi3Value: '> 35 cm',
      kpi3Sub: pick(lang, 'شباك كابيتشاد + تحرير الصغار حية', 'Release elvers/undersized alive'),
      kpi4Label: pick(lang, 'حرارة التسمين مقابل النقل الحي', 'RAS Grow vs Live Transport'),
      kpi4Value: '23–25 °C',
      kpi4Sub: pick(lang, '6–10°م للنقل الحي بالثلج والأكسجين', '6–10°C for chilled live transport'),
      alertTriggered: bioAlert,
      alertTitle: temp > 28 ? pick(lang, 'إجهاد حراري للأنقليس (>28°م)!', 'Eel Heat Stress (>28°C)!') : pick(lang, 'انخفاض حرارة التربية (<14°م): خمول الهضم!', 'Cool Water (<14°C): Eel Feeding Dormancy!'),
      alertBody: pick(lang, 'بالنسبة للنقل الحي من البحيرات تُبرد المياه إلى 6–10°م مع أكسجين؛ أما للتسمين في RAS فتُضبط الحرارة عند 23–25°م مع فرز كل 4 أسابيع.', 'Keep live transport chilled 6–10°C with pure O₂; maintain RAS farming at 23–25°C and size-grade every 4 weeks.'),
      facilitySpecs: [
        { label: pick(lang, 'البحيرات المرجعية (الجزائر وتونس)', 'Maghreb reference lagoons'), value: pick(lang, 'الأوبيرة، الملاح، تونغا (الطارف) | إشكل، بنزرت، غار الملح', 'Oubeira, Mellah, Tonga (DZ) | Ichkeul, Bizerte, Ghar El Melh (TN)') },
        { label: pick(lang, 'الحماية ضد الهروب (RAS)', 'Anti-escape tank security'), value: pick(lang, 'شبك دقيق على الفائض + حافة مرتفعة 30 سم (يتسلق الأنابيب الرطبة)', 'Fine overflow screens + 30 cm lip (eels climb wet surfaces)') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'الامتثال لحصص CITES و GFCM', 'GFCM / CITES compliance'), value: pick(lang, 'احترام الراحة البيولوجية الموسمية، تسجيل التصدير، وفرز الأحجام شهرياً بالتربية', 'Honor seasonal lagoon closures, traceability & monthly grading in RAS') },
      ],
      warnings: [
        { signal: pick(lang, 'تآكل الذيل أو تقرحات جلدية + تفاوت أحجام كبير', 'Tail bite / mucus lesions + wide size spread'), cause: pick(lang, 'تأخر الفرز الحجمي أو طفيلي Anguillicola / جودة ماء سيئة', 'Missed 4-week grading causing cannibalism or water stress'), action: pick(lang, 'افرز الحوض فوراً، عالج الملوحة الوقائية (1–2 ppt) واستشر بيطرياً مائياً', 'Grade sizes immediately, verify biofilter NH₃/NO₂ & consult aquatic vet') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'كل 4 أسابيع (RAS) / بعد كل صيد', 'Every 4 weeks (RAS) / Per haul'), control: pick(lang, 'فرز الأحجام (Grading) أو تطهير 24–48 س في ماء نظيف قبل الشحن', 'Size grading OR 24–48h clean-water purging pre-shipping'), details: pick(lang, 'يرفع السعر التصديري ويمنع الخسائر', 'Ensures top export quality & zero mortality') },
      ],
      summaryNotes: [
        pick(lang, `🐍 مرجع الأنقليس الجزائر/تونس (CNRDPA/GFCM): حوض RAS ${tankM3} م³ (23–25°م) | نقل حي ${chillTankL} ل (6–10°م) | حجم صيد >35 سم`, `🐍 Maghreb Eel Standard: ${tankM3} m³ RAS (23–25°C) | ${chillTankL} L live cold-chain (6–10°C) | Catch >35 cm`),
      ],
    };
  }

  if (speciesId === 'catfish_clarias') {
    const tankM3 = Number(Math.max(1, totalKg / 80).toFixed(1));
    const dailyExchangeL = Math.round(tankM3 * 1000 * 0.25);
    const tempAlert = temp < 20 || temp > 34;
    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'دليل الفاو FAO لتربية السلور الأفريقي المكثف (Clarias gariepinus)', 'FAO Intensive African Catfish (Clarias gariepinus) Farming Standard'),
      stageTitle: pick(lang, 'سعة الأحواض عالية الكثافة (80 كجم/م³)، التبديل المائي ومنع الافتراس', 'High-Density Tank Sizing (80 kg/m³), Ammonia Flush & Grading'),
      kpi1Label: pick(lang, 'حجم الحوض المكثف (80 كجم/م³)', 'Intensive Tank Vol (80 kg/m³)'),
      kpi1Value: `${tankM3} m³`,
      kpi1Sub: `${Math.round(totalKg)} kg ${pick(lang, 'كتلة حيوية', 'biomass')}`,
      kpi2Label: pick(lang, 'تجديد الماء اليومي (ضد الأمونيا)', 'Daily Water Exchange'),
      kpi2Value: `${dailyExchangeL.toLocaleString()} L`,
      kpi2Sub: pick(lang, '25% يومياً (أو ربط بالأكوابونيك)', '25%/day flush or aquaponic reuse'),
      kpi3Label: pick(lang, 'الحرارة المثلى للنمو الصاروخي', 'Peak Growth Temp'),
      kpi3Value: '25–30 °C',
      kpi3Sub: `FCR 1.15–1.35 · 5–6 mo`,
      kpi4Label: pick(lang, 'دورية الفرز الإلزامية', 'Mandatory Grading Cycle'),
      kpi4Value: '14–21 d',
      kpi4Sub: pick(lang, 'ضروري أول 60 يوماً ضد الافتراس', 'Critical first 60d anti-cannibalism'),
      alertTriggered: tempAlert,
      alertTitle: temp < 20 ? pick(lang, 'ماء بارد للسلور (<20°م)!', 'Water Too Cool for Clarias (<20°C)!') : pick(lang, 'حرارة حرجة (>34°م)!', 'Extreme Heat (>34°C)!'),
      alertBody: pick(lang, 'دون 20°م تنخفض مناعة السلور وشهيته وتظهر الفطريات؛ حافظ على 25–30°م مع سيفون قاعي للفضلات.', 'Below 20°C catfish immunity and feed conversion drop sharply; stabilize 25–30°C and siphon bottom sludge daily.'),
      facilitySpecs: [
        { label: pick(lang, 'ميزة التنفس الجوي للسلور', 'Air-breathing adaptation'), value: pick(lang, 'يتحمل نقص الأكسجين لكنه يختنق بتراكم الأمونيا >0.1 mg/L', 'Breathes air but still requires NH₃ <0.05 mg/L via flushing') },
        { label: pick(lang, 'ربط ماء الصرف بالزراعة', 'Nutrient-rich effluent reuse'), value: pick(lang, 'ماء السلور الغني بالنترات ممتاز لسقي الخضر والأشجار', 'Ideal nitrogen-rich water for crops & date palms') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'توزيع الوجبات بالظلام والغسق', 'Evening/twilight ration bias'), value: pick(lang, 'تقديم 60% من الحصة بعد العصر وأول الليل لشهية قصوى', 'Feed 60% of daily ration late afternoon/dusk for peak FCR') },
      ],
      warnings: [
        { signal: pick(lang, 'تآكل الشوارب أو تشقق الرأس (Crack-head / Broken skull)', 'Worn barbels or "broken-skull" necrotic syndrome'), cause: pick(lang, 'نقص فيتامين C أو مياه ملوثة عالية الأمونيا', 'Vitamin C deficiency or chronic high ammonia/nitrite'), action: pick(lang, 'تبديل ماء فوري 40% + تدعيم العلف بفيتامين C 200 ملغ/كجم علف', 'Flush 40% water immediately & supplement 200 mg Vitamin C/kg feed') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'كل أسبوعين في الشهر الأول', 'Biweekly first 2 months'), control: pick(lang, 'فرز الإصبعيات لغربال موحد الحجم', 'Grade fingerlings into uniform size classes'), details: pick(lang, 'يحقق بقاءً >90% إلى الوزن التسويقي', 'Boosts harvest survival past 90%') },
      ],
      summaryNotes: [
        pick(lang, `🐟 معيار FAO للسلور: حوض ${tankM3} م³ (80 كجم/م³) | تجديد ${dailyExchangeL} ل/يوم | 25–30°م | فرز كل 14–21 يوماً`, `🐟 FAO Clarias Standard: ${tankM3} m³ tank (80 kg/m³) | ${dailyExchangeL} L/d exchange | 25–30°C`),
      ],
    };
  }

  if (speciesId === 'pikeperch_trout') {
    const tankM3 = Number(Math.max(1, totalKg / 28).toFixed(1));
    const tempDanger = temp > 21;
    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'معايير FAO / CNRDPA لمياه السدود الجبلية الباردة (التروتة القزحية والساندر)', 'FAO / CNRDPA Coldwater Trout & Pikeperch Engineering Standard'),
      stageTitle: pick(lang, 'حساب حجم المجاري والأقفاص، سقف الأكسجين العالي (>7 ملغ/ل) والوقاية الحرارية', 'Raceway/Cage Volume, High Dissolved Oxygen (>7 mg/L) & Thermal Cutoff'),
      kpi1Label: pick(lang, 'حجم المجرى / القفص (28 كجم/م³)', 'Raceway / Cage Vol (28 kg/m³)'),
      kpi1Value: `${tankM3} m³`,
      kpi1Sub: `${Math.round(totalKg)} kg ${pick(lang, 'كتلة حيوية', 'biomass')}`,
      kpi2Label: pick(lang, 'الأكسجين الإلزامي الحرج', 'Strict Dissolved Oxygen'),
      kpi2Value: '> 7.0 mg/L',
      kpi2Sub: pick(lang, 'خطر اختناق التروتة دون 5.5 ملغ/ل', 'Trout hypoxia below 5.5 mg/L'),
      kpi3Label: pick(lang, 'حرارة الماء المثلى', 'Optimal Temp Window'),
      kpi3Value: '10–18 °C',
      kpi3Sub: pick(lang, 'التروتة 10–17°م · الساندر 18–24°م', 'Trout 10–17°C · Sandre 18–24°C'),
      kpi4Label: pick(lang, 'كفاءة التحويل عالية البروتين', 'High-Protein Feed Spec'),
      kpi4Value: '42–48% CP',
      kpi4Sub: `FCR 1.05–1.22 · ${pick(lang, 'علف غارق', 'sinking')}`,
      alertTriggered: tempDanger,
      alertTitle: pick(lang, `خطر حرارة المياه (>21°م): تهديد فوري للتروتة القزحية!`, `Water Overheat Alert (>21°C): Immediate Trout Mortality Risk!`),
      alertBody: pick(lang, 'فوق 20°م أوقف التغذية كلياً للتروتة، ضخ أكسجين نقي/شغّل الشلالات وزد ضخ مياه العيون الباردة (أو خصص الحوض للساندر الذي يتحمل حتى 24°م).', 'Above 20°C halt trout feeding completely, inject pure oxygen/cool spring water, or reserve warm periods strictly for Pikeperch (<25°C).'),
      facilitySpecs: [
        { label: pick(lang, 'إضاءة وهندسة الساندر (Pikeperch)', 'Pikeperch dim-light tank spec'), value: pick(lang, 'إضاءة خافتة <50 لوكس + جدران داكنة لتفادي صدمة التوتر', 'Low light (<50 lux) & dark walls to minimize handling stress') },
        { label: pick(lang, 'تجديد المياه بالعيون/المجاري', 'Cold spring exchange rate'), value: pick(lang, 'تدفق ≥ 0.8–1.5 لتر/ثانية لكل 100 كجم تروتة', 'Flow ≥ 0.8–1.5 L/s per 100 kg trout biomass') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'سلامة المناولة والشباك', 'Stress-free knotless handling'), value: pick(lang, 'شباك ناعمة بدون عقد + منع الصدمات الحادة أثناء الفرز', 'Use fine knotless dip nets & handle gently in low light') },
      ],
      warnings: [
        { signal: pick(lang, 'التفاف قرب فتحات التدفق أو بهتان الخياشيم', 'Crowding near fresh inlets or pale swollen gills'), cause: pick(lang, 'نقص DO أو ارتفاع المواد العالقة TSS أو حرارة >20°م', 'DO drop, high suspended silt/solids or >20°C water'), action: pick(lang, 'أوقف العلف فوراً، نظف الشبكة، وزد الأكسجين النقي', 'Stop feeding, clear intake screens & inject supplemental O₂') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'مراقبة مرتين يومياً صيفاً', 'Twice daily summer check'), control: pick(lang, 'فحص الحرارة القصوى عند 16:00 والأكسجين قبل الفجر', 'Log 16:00 peak temp & pre-dawn DO daily'), details: pick(lang, 'تأمين التروتة قبل حلول موجات الحر', 'Prevents sudden summer fish kills') },
      ],
      summaryNotes: [
        pick(lang, `🐟 معيار التروتة والساندر: حجم ${tankM3} م³ (28 كجم/م³) | DO > 7.0 mg/L | علف 42–48% غارق | حرارة تروتة 10–17°م`, `🐟 Trout & Sandre Standard: ${tankM3} m³ (28 kg/m³) | DO > 7.0 mg/L | 42–48% CP sinking`),
      ],
    };
  }

  if (speciesId === 'spirulina') {
    // 1000L unit or kg totalKg -> Raceway volume (0.45 kg/m³ optimal harvest density)
    const pondM3 = Number(Math.max(1, totalKg / 0.45).toFixed(1));
    const pondSqm = Number((pondM3 / 0.20).toFixed(0)); // 20 cm raceway culture depth
    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'دليل FAO وCNRDPA لزراعة وحصاد الطحالب الدقيقة (Spirulina / Arthrospira)', 'FAO & CNRDPA Spirulina Raceway Production Guide'),
      stageTitle: pick(lang, 'تخطيط حوض المجرى (Raceway 20 سم)، القلوية العالية، والحصاد اليومي', '20cm Raceway Sizing, High-pH Control & Daily Harvest'),
      kpi1Label: pick(lang, 'مساحة الحوض (عمق 20 سم)', 'Raceway Area (20 cm depth)'),
      kpi1Value: `${pondSqm} m²`,
      kpi1Sub: `${pondM3} m³ · 0.4–0.6 kg/m³ ${pick(lang, 'كثافة الحصاد', 'harvest density')}`,
      kpi2Label: pick(lang, 'نطاق القلوية الواقي (pH)', 'Protective Alkaline pH'),
      kpi2Value: '9.5–10.5 pH',
      kpi2Sub: pick(lang, 'بيكربونات صوديوم ~8–12 جم/لتر', 'NaHCO₃ buffer prevents contamination'),
      kpi3Label: pick(lang, 'شفافية القرص (Secchi)', 'Secchi Concentration Depth'),
      kpi3Value: '1.5–2.5 cm',
      kpi3Sub: pick(lang, 'الحصاد بمصفاة 30–40 ميكرون', 'Harvest via 30–40 μm mesh screen'),
      kpi4Label: pick(lang, 'الحرارة المثلى والتظليل', 'Temp & Solar Shade'),
      kpi4Value: '30–35 °C',
      kpi4Sub: pick(lang, 'حماية بظل 30% في ذروة الصيف', '30% shade cloth if UV saturates'),
      alertTriggered: temp < 18 || temp > 38,
      alertTitle: temp < 18 ? pick(lang, 'برودة (<18°م): توقف الانقسام!', 'Cold Culture (<18°C): Growth Stalled!') : pick(lang, 'حرارة حرجة (>38°م): موت الخيوط الطحلبية!', 'Overheating (>38°C): Culture Crash Risk!'),
      alertBody: pick(lang, 'أبقِ المحلول بين 25–35°م عبر دفيئة شتاءً وشبكة تظليل 30–50% صيفاً مع تقليب مستمر بالبدالة.', 'Stabilize 25–35°C using greenhouse covers in winter, 30–50% shade in summer & gentle paddlewheel mixing.'),
      facilitySpecs: [
        { label: pick(lang, 'أبعاد الحوض القياسي (FAO)', 'Raceway pond geometry'), value: `Depth 15–22 cm → ${pondSqm} m² (${pondM3} m³)` },
        { label: pick(lang, 'تقليب الماء بالبدالة (Paddlewheel)', 'Paddlewheel circulation speed'), value: '20–30 cm/s (prevent settling & UV burn)' },
      ],
      protocolSpecs: [
        { label: pick(lang, 'تعويض المغذيات بعد كل حصاد', 'Post-harvest nutrient dosing'), value: pick(lang, 'يوريا/نترات + فوسفات + حديد مخلبي حسب جفاف الحصاد', 'Replenish N, P, Fe proportional to dry mass harvested') },
        { label: pick(lang, 'تجفيف سريع يحفظ الفيكوسيانين', 'Low-temp solar/air drying (<45°C)'), value: pick(lang, 'تجفيف سريع في الظل/تيار هواء <45°م لحفظ الفيتامينات', 'Dry thinly below 45°C away from direct sun') },
      ],
      warnings: [
        { signal: pick(lang, 'اصفرار الخيوط أو تكتلها وظهور رغوة بنية/خضراء فاتحة', 'Yellowing filaments, clumping or pale foam'), cause: pick(lang, 'صدمة ضوئية على مزرعة خفيفة، هبوط pH <9، أو جفاف النيتروجين', 'Photo-oxidation in thin culture, pH drop <9.0 or N depletion'), action: pick(lang, 'زد التظليل 50%، أضف بيكربونات + يوريا، وافحص تحت المجهر', 'Increase shade, buffer pH back >9.5, check trichome spirals under scope') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'يومي قبل 10 صباحاً', 'Daily before 10:00 AM'), control: pick(lang, 'فحص pH + درجة الحرارة + قرص سيشي', 'Log pH, Temp & Secchi density'), details: pick(lang, 'الحصاد صباحاً يقلل محتوى النيترات ويعظم البروتين', 'Morning harvest yields peak protein %') },
      ],
      summaryNotes: [
        pick(lang, `🌿 دليل FAO/CNRDPA للسبيرولينا: حوض ${pondSqm} م² بعمق 20 سم | pH 9.5–10.5 | قرص سيشي 1.5–2.5 سم | حرارة 30–35°م`, `🌿 FAO/CNRDPA Spirulina: ${pondSqm} m² pond (20cm depth) | pH 9.5–10.5 | Secchi 1.5–2.5 cm`),
      ],
    };
  }

  // 2. ITGC Algeria + ICARDA + FAO/INRAA — Alfalfa, Hydroponics, Azolla
  if (speciesId === 'alfalfa') {
    // Assume weightKg * count = target fresh tonnage or hectares check
    const targetFreshTon = Math.max(1, totalKg / 1000);
    const estHectares = Number((targetFreshTon / 65).toFixed(2)); // 60-80 t/ha green yield ITGC irrigated
    const seedKg = Math.round(Math.max(5, estHectares * 22)); // 20-25 kg/ha ITGC seeding rate

    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'المعهد التقني للمحاصيل الكبرى ITGC وICARDA — الدليل التقني للفصة (البرسيم الحجازي)', 'ITGC (itgc.dz) & ICARDA Alfalfa Cropping Itinerary'),
      stageTitle: pick(lang, 'الكثافة البذرية، التسميد الفوسفو-بوتاسي، ودورة الحش (4–5+ حشات)', 'Seeding Rate, P-K Fertilization & 30–45d Cutting Schedule'),
      kpi1Label: pick(lang, 'المساحة التقديرية والبذور (ITGC)', 'Est. Area & Seed Rate'),
      kpi1Value: `${estHectares} ha`,
      kpi1Sub: `${seedKg} kg ${pick(lang, 'بذور (20–25 كجم/هكتار)', 'seed (20–25 kg/ha)')}`,
      kpi2Label: pick(lang, 'الإنتاجية المرجوة (مسقي)', 'Irrigated Green Yield'),
      kpi2Value: '60–80 t/ha',
      kpi2Sub: pick(lang, 'أو 12–16 طن دريس جاف/هكتار/سنة', '12–16 t DM hay/ha/yr'),
      kpi3Label: pick(lang, 'فاصل الحشات المثالي', 'Optimal Cutting Interval'),
      kpi3Value: '30–45 d',
      kpi3Sub: pick(lang, 'الحش عند 10% إزهار لحفظ البروتين', 'Cut at 10% bloom for peak protein'),
      kpi4Label: pick(lang, 'تسميد الأساس الأساسي (P-K)', 'Foundation P₂O₅ & K₂O'),
      kpi4Value: 'High P + K',
      kpi4Sub: pick(lang, 'عقد جذرية تثبت N ذاتياً (+ستارتر خفيف)', 'N-fixing legume (low N starter)'),
      alertTriggered: false,
      facilitySpecs: [
        { label: pick(lang, 'بذر وتأسيس الحقل (ITGC)', 'Seedbed & inoculation'), value: '20–25 kg/ha · depth 1–1.5 cm · Rhizobium meliloti' },
        { label: pick(lang, 'احتياج التربة والملوحة', 'Soil drainage & pH'), value: 'Well-drained loam · pH 6.5–7.8 (no standing water)' },
      ],
      protocolSpecs: [
        { label: pick(lang, 'تسميد الفوسفور والبوتاسيوم السنوي', 'Annual P & K maintenance (ITGC)'), value: pick(lang, '90–120 وحدة P₂O₅ + 120–150 وحدة K₂O/هكتار', '90–120 U P₂O₅ + 120–150 U K₂O/ha') },
        { label: pick(lang, 'ارتفاع الحش للحفاظ على التاج', 'Mower cutting stubble height'), value: '6–8 cm above crown (faster regrowth)' },
      ],
      warnings: [
        { signal: pick(lang, 'اصفرار الأوراق السفلية وتقزّم الحقل بعد السنة الثانية', 'Stunted pale plants & thinning stand'), cause: pick(lang, 'نقص الفوسفور/البوتاسيوم، غدق التربة، أو الحش المبكر المستمر', 'P/K depletion, waterlogging root rot, or cutting before 10% bloom'), action: pick(lang, 'اضبط الري لعدم ركود الماء، أضف سوبر فوسفات، واترك حشة تزهر 25%', 'Eliminate ponding, top-dress P-K & let 1 cut reach 25% bloom') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'بداية الخريف (سبتمبر–أكتوبر)', 'Early Autumn Seeding'), control: pick(lang, 'تجهيز مزدوج + دحل ناعم + تطعيم العقدين', 'Fine firm seedbed + roller + Rhizobium inoculant'), details: pick(lang, 'يسبق أمطار الخريف ويغلب الأعشاب الضارة', 'Outcompetes spring weeds cleanly') },
      ],
      summaryNotes: [
        pick(lang, `🌾 دليل ITGC/ICARDA للفصة: بذور 20–25 كجم/هـ (~${seedKg} كجم) | مردود مسقي 60–80 طن/هـ | حش كل 30–45 يوم عند 10% إزهار`, `🌾 ITGC/ICARDA Alfalfa: 20–25 kg/ha seed (~${seedKg} kg) | 60–80 t/ha irrigated green yield | Cut every 30–45d at 10% bloom`),
      ],
    };
  }

  if (speciesId === 'hydroponics') {
    // fresh green fodder kg target = totalKg -> dry barley seed needed ~ totalKg / 6.5
    const seedNeededKg = Number((totalKg / 6.5).toFixed(1));
    const traysNeeded = Math.max(1, Math.ceil(seedNeededKg / 1.5)); // 1.5 kg seed per standard 60x40cm tray
    const tempAlert = temp > 24 || temp < 14;

    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'دليل ICARDA وFAO والغرف الفلاحية — إنتاج الشعير المستنبت المائي', 'ICARDA & FAO Hydroponic Green Fodder Manual'),
      stageTitle: pick(lang, 'دورة 7–8 أيام، كفاءة المياه 95%، ومكافحة عفن الصواني', '7–8 Day Cycle, 95% Water Saving & Mold Control'),
      kpi1Label: pick(lang, 'البذور الجافة المطلوبة يومياً', 'Daily Dry Barley Seed Input'),
      kpi1Value: `${seedNeededKg} kg`,
      kpi1Sub: `${traysNeeded} ${pick(lang, 'صينية/يوم (1.5 كجم/صينية)', 'trays/day (1.5 kg/tray)')}`,
      kpi2Label: pick(lang, 'معامل التحويل الأخضر', 'Fresh Fodder Multiplier'),
      kpi2Value: '6.0–7.0 ×',
      kpi2Sub: `${Math.round(totalKg)} kg ${pick(lang, 'أخضر من', 'fresh from')} ${seedNeededKg} kg ${pick(lang, 'حبوب', 'grain')}`,
      kpi3Label: pick(lang, 'حرارة ورطوبة غرفة الاستنبات', 'Chamber Temp & RH'),
      kpi3Value: '18–22 °C',
      kpi3Sub: '65–75% RH · 4–6 min mist / 3–4h',
      kpi4Label: pick(lang, 'اقتصاد المياه مقارنة بالحقل', 'Water Savings vs Field'),
      kpi4Value: '~95 %',
      kpi4Sub: pick(lang, '1.5–2 لتر ماء/كجم علف أخضر', '1.5–2 L water / kg green fodder'),
      alertTriggered: tempAlert,
      alertTitle: temp > 24 ? pick(lang, 'حرارة غرفة الاستنبات >24°م — خطر العفن الفطري الحاد!', 'Chamber Temp >24°C — Severe Mold Alert!') : pick(lang, 'حرارة منخفضة (<14°م): تباطؤ النمو!', 'Low Temp (<14°C): Slow Germination!'),
      alertBody: temp > 24 ? pick(lang, 'فوق 24°م تنشط فطريات Pythium وFusarium بالصواني: برّد الغرفة لـ 20°م، ارفع التهوية، وعقّم البذور قبل النقع.', 'Above 24°C mold spoils root mats rapidly; cool chamber to 19–21°C, boost ventilation & sanitize grain before soak.') : pick(lang, 'أبقِ الحرارة 18–22°م للوصول لارتفاع 18–22 سم خلال 7 أيام.', 'Hold 18–22°C for 18–22 cm tender green mats in 7 days.'),
      facilitySpecs: [
        { label: pick(lang, 'صواني الاستنبات والتدوير (7 رفوف)', '7-day staggered tray capacity'), value: `${traysNeeded} trays/day × 8d = ${traysNeeded * 8} total trays` },
        { label: pick(lang, 'التصريف المائل وتجديد الهواء', 'Tray slope & air turnover'), value: pick(lang, 'ميل 3–5% للتصريف + 4 مرات تبديل هواء/ساعة', '3–5% drain slope + 4 air changes/hour') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'تعقيم ونقع البذور (ICARDA)', 'Pre-soak sanitation protocol'), value: pick(lang, 'غسل + نقع 12 ساعة بماء + كلور مخفف/خل 1% ثم كمر 24 ساعة', 'Wash + 12h soak with mild bleach/vinegar + 24h dark drain') },
        { label: pick(lang, 'ضبط الإضاءة (من اليوم 3–8)', 'LED grow-light photoperiod'), value: '12–16h cool-white LED from Day 3 (avoid mold)' },
      ],
      warnings: [
        { signal: pick(lang, 'خيوط بيضاء/خضراء أو رائحة تخمر حامضة بأسفل الجذور', 'Fuzz/mold or sour smell under root mat'), cause: pick(lang, 'حرارة >24°م، ركود ماء في الصينية، أو بذور مكسورة غير معقمة', 'Temp >24°C, clogged tray drains, or cracked unwashed grain'), action: pick(lang, 'تخلص من الصينية المصابة فوراً، نظف الرفوف بكلور 2%، واخفض الري والحرارة', 'Discard infected tray, bleach-sanitize rack, widen drain slots & cool to 20°C') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'يوم 7–8 (قبل الإزهار/التشابك)', 'Day 7–8 Harvest'), control: pick(lang, 'طول 18–22 سم، جذور بيضاء ناصعة', '18–22 cm shoots, bright white roots'), details: pick(lang, 'تجاوز اليوم 9 يخفض الطاقة الجافة لصالح الليجنين', 'Harvesting after Day 9 loses dry energy') },
      ],
      summaryNotes: [
        pick(lang, `🌱 معيار ICARDA/FAO للاستنبات: ${seedNeededKg} كجم بذور/يوم (${traysNeeded} صينية) ← ${Math.round(totalKg)} كجم علف خلال 7–8 أيام | 18–22°م | توفير ماء 95%`, `🌱 ICARDA/FAO Hydroponic Fodder: ${seedNeededKg} kg grain/day (${traysNeeded} trays) → ${Math.round(totalKg)} kg fresh fodder in 7–8d @ 18–22°C`),
      ],
    };
  }

  if (speciesId === 'azolla') {
    // Pond area yielding totalKg fresh Azolla/day (~0.25 kg/m²/day harvest rate per FAO/INRAA)
    const pondAreaSqm = Number(Math.max(2, totalKg / 0.25).toFixed(0));
    const starterInoculumKg = Number((pondAreaSqm * 0.4).toFixed(0));
    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'دليل FAO وINRAA (المعهد الوطني للبحوث الزراعية) لإنتاج السرخس البروتيني الأزولا', 'FAO & INRAA Azolla Protein Production Guide'),
      stageTitle: pick(lang, 'عمق الحوض (10–30 سم)، التظليل، والتسميد الفوسفاتي', 'Pond Depth (10–30 cm), Shade & Phosphorus Schedule'),
      kpi1Label: pick(lang, 'مساحة الأحواض (0.25 كجم/م²/يوم)', 'Harvest Pond Area'),
      kpi1Value: `${pondAreaSqm} m²`,
      kpi1Sub: `${starterInoculumKg} kg ${pick(lang, 'لقاح بدئي للانطلاق', 'starter inoculum')}`,
      kpi2Label: pick(lang, 'عمق الماء والحموضة pH', 'Water Depth & pH'),
      kpi2Value: '15–25 cm',
      kpi2Sub: 'pH 5.0–7.2 (optimum)',
      kpi3Label: pick(lang, 'الحرارة المثلى والتظليل', 'Optimal Temp & Shade'),
      kpi3Value: '18–28 °C',
      kpi3Sub: pick(lang, 'تظليل 25–50% صيفاً', '25–50% summer shade net'),
      kpi4Label: pick(lang, 'دورة التضاعف الحيوي', 'Biomass Doubling Time'),
      kpi4Value: '3–5 Days',
      kpi4Sub: pick(lang, 'بروتين خام 24–30% بالمادة الجافة', '24–30% CP dry basis'),
      alertTriggered: temp > 32 || temp < 12,
      alertTitle: temp > 32 ? pick(lang, 'حرارة حرجة (>32°م): احمرار واحتراق الأزولا!', 'Heat Alert (>32°C): Red/Scorched Azolla!') : pick(lang, 'برودة (<12°م): توقف التضاعف!', 'Cold Alert (<12°C): Stagnant Growth!'),
      alertBody: pick(lang, 'ركّب شبك تظليل 50% وعمّق الماء إلى 25–30 سم لتخفيض درجة حرارة السطح.', 'Install 50% shade net and raise water depth to 25–30 cm to buffer surface heat.'),
      facilitySpecs: [
        { label: pick(lang, 'بناء الأحواض والتبطين (FAO)', 'Shallow flat basin specs'), value: `${pondAreaSqm} m² (15–25 cm depth + 3 cm soil base)` },
        { label: pick(lang, 'محلول المغذيات (سوبر فوسفات + روث)', 'Limiting P fertilization'), value: pick(lang, '5–10 جم سوبر فوسفات ثلاثي/م² كل 7–10 أيام + تربة طينية', '5–10g TSP/m² every 7–10d + micro-nutrients') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'الحصاد المستدام (لا تفْرغ الحوض)', 'Sustainable partial skimming'), value: pick(lang, 'احصد 25–35% فقط كل يومين للحفاظ على غطاء كامل يمنع الطحالب', 'Skim 25–35% every 2d; keep full surface cover') },
        { label: pick(lang, 'الغسل قبل تقديمه للدواجن/الأسماك', 'Pre-feeding clean rinse'), value: pick(lang, 'اشطف الأزولا بماء نظيف لإزالة رائحة التسميد وتجفيفها جزئياً', 'Rinse cleanly before feeding poultry/ruminants') },
      ],
      warnings: [
        { signal: pick(lang, 'احمرار أو اسوداد الأطراف وموت السجادة الطافية', 'Reddening/browning fronds & thinning mat'), cause: pick(lang, 'شمس حارقة دون تظليل، نقص الفوسفور، أو ارتفاع pH > 8', 'Intense sun without shade, phosphorus deficit, or pH >8.0'), action: pick(lang, 'أضف تظليل 40%، سوبر فوسفات، وبدل ثلث الماء إن ارتفع pH', 'Add 40% shade cloth, dose TSP & refresh 30% water') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'كل 20–30 يوماً', 'Every 20–30 days'), control: pick(lang, 'تبديل 25% من الماء وتجديد السوبر فوسفات', '25% water refresh & TSP top-up'), details: pick(lang, 'يمنع تراكم الأملاح وغزو الطحالب الخيطية', 'Prevents salt buildup & algal blooms') },
      ],
      summaryNotes: [
        pick(lang, `🌿 دليل FAO/INRAA للأزولا: مساحة أحواض ${pondAreaSqm} م² لإنتاج ${Math.round(totalKg)} كجم/يوم | عمق 15–25 سم | حرارة 18–28°م + فوسفور دوري`, `🌿 FAO/INRAA Azolla: ${pondAreaSqm} m² ponds for ${Math.round(totalKg)} kg/day | 15–25cm depth | 18–28°C + weekly P`),
      ],
    };
  }

  // 3. ITAFV Algeria + IOC (International Olive Council) — Fruit Trees & Olive Oil
  if (speciesId === 'fruit_trees') {
    const treesCount = Math.max(1, safeCount);
    const areaExtensiveHa = Number((treesCount / 110).toFixed(2));
    const areaIntensiveHa = Number((treesCount / 400).toFixed(2));

    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'المعهد التقني لزراعة الأشجار المثمرة والكروم ITAFV — دليل التقليم والكثافة والري', 'ITAFV (Algeria) Fruit Arboriculture & Olive Spacing Manual'),
      stageTitle: pick(lang, 'كثافات الغرس، التقليم (تكوين/إثمار/تجديد)، والتسميد بالتقطير', 'Planting Densities, Pruning Systems & Fertigation'),
      kpi1Label: pick(lang, 'المساحة التقديرية (بستان مثمر)', 'Estimated Orchard Area'),
      kpi1Value: `${areaExtensiveHa} ha`,
      kpi1Sub: `${treesCount} ${pick(lang, 'شجرة (مكثف ~', 'trees (intensive ~')}${areaIntensiveHa} ha)`,
      kpi2Label: pick(lang, 'كثافة الزيتون/الأشجار (ITAFV)', 'ITAFV Tree Density Tiers'),
      kpi2Value: '100–400 /ha',
      kpi2Sub: pick(lang, 'بعلية 100 | شبه مكثف 200 | مكثف 400', 'Dry 100 | Semi 200 | Intensive 400'),
      kpi3Label: pick(lang, 'فترة التقليم الرئيسية', 'Pruning Window'),
      kpi3Value: 'Nov–Mar',
      kpi3Sub: pick(lang, 'فتح القلب (Gobelet / Monocône)', 'Open canopy light penetration'),
      kpi4Label: pick(lang, 'المراحل الحرجة للري التكميلي', 'Critical Irrigation Stages'),
      kpi4Value: '3 Peaks',
      kpi4Sub: pick(lang, 'التزهير، العقد، وتصلب النواة/التلوين', 'Bloom, fruit set & pit-hardening'),
      alertTriggered: temp > 38,
      alertTitle: pick(lang, 'موجة حر شديدة (>38°م) — خطر تساقط الأزهار والثمار الصغيرة!', 'Heat Wave (>38°C) — Flower/Fruit Drop Risk!'),
      alertBody: pick(lang, 'قدّم ريات مسائية ليلية عميقة ولا تُرش أي مبيد أو سماد ورقي نهاراً أثناء الحر الشديد.', 'Shift drip irrigation to night hours and suspend daytime foliar sprays.'),
      facilitySpecs: [
        { label: pick(lang, 'أنظمة الغرس المعتمدة (ITAFV)', 'ITAFV planting spacings'), value: pick(lang, 'تقليدي (10×10م = 100) | شبه مكثف (7×5م = 285) | مكثف (5×5م = 400)', '10×10m (100/ha) · 7×5m (285/ha) · 5×5m (400/ha)') },
        { label: pick(lang, 'التقطير الموضعي (2–4 قطارات/شجرة)', 'Drip emitters per mature tree'), value: `${treesCount * 4} ${pick(lang, 'قطارة 4–8 لتر/ساعة', 'drippers @ 4–8 L/h')}` },
      ],
      protocolSpecs: [
        { label: pick(lang, 'أنواع التقليم الثلاثة (ITAFV)', '3-stage pruning taxonomy'), value: pick(lang, 'تقليم التكوين (سنة 1–3) ← الإثمار (سنوي معتدل) ← التجديد للأشجار الهرمة', 'Formation (Y1–3) → Production (light annual) → Rejuvenation') },
        { label: pick(lang, 'مكافحة تبادل الحمل (Alternance)', 'Mitigating biennial bearing'), value: pick(lang, 'جني مبكر نسبياً + تقليم خفيف منتظم + تسميد بوتاسي وبورون', 'Timely harvest + moderate pruning + K & Boron balance') },
      ],
      warnings: [
        { signal: pick(lang, 'بقع دائرية سوداء/صفراء على أوراق الزيتون وتساقط مبكر (عين الطاووس)', 'Peacock-spot circular leaf lesions & defoliation'), cause: pick(lang, 'فطر Spilocaea oleagina في التجمعات الرطبة وقلة تهوية القلب', 'Fungal Cycloconium favored by dense humid canopies'), action: pick(lang, 'قلّم لإدخال الشمس والهواء ورش مركبات النحاس المعتمدة خريفاً وربيعاً', 'Open interior branches & apply authorized copper fungicide sprays') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'أواخر الشتاء — قبل التزهير', 'Late Winter Pre-Bloom'), control: pick(lang, 'تقليم، تعقيم المقصات، ورش البورون والزنك', 'Pruning, tool disinfection & Boron/Zinc support'), details: pick(lang, 'يرفع نسبة عقد الأزهار والخصوبة', 'Boosts pollen viability & fruit set') },
      ],
      summaryNotes: [
        pick(lang, `🌳 دليل ITAFV للأشجار المثمرة: ${treesCount} شجرة (${areaExtensiveHa} هـ تقليدي / ${areaIntensiveHa} هـ مكثف) | ${treesCount * 4} قطارة | تقليم نوفمبر–مارس`, `🌳 ITAFV Orchard Standards: ${treesCount} trees (${areaExtensiveHa} ha ext / ${areaIntensiveHa} ha int) | ${treesCount * 4} drippers`),
      ],
    };
  }

  if (speciesId === 'olive_oil') {
    const expectedOilKg = Number((totalKg * 0.18).toFixed(1)); // ~18% oil yield benchmark
    const tempAlert = temp > 27;

    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'المجلس الدولي للزيتون (IOC) والمعهد التقني ITAFV — دليل العصر البارد (<27°م)', 'IOC (International Olive Council) & ITAFV Cold-Extraction Guide'),
      stageTitle: pick(lang, 'ضبط العجين (<27°م)، الفصل الطارد المركزي، وجودة البكر الممتاز (<0.8%)', 'Malaxation (<27°C), Decanter Separation & Extra Virgin Standards'),
      kpi1Label: pick(lang, 'كمية الزيت المتوقعة (~18%)', 'Est. Olive Oil Output (~18%)'),
      kpi1Value: `${expectedOilKg.toLocaleString()} kg`,
      kpi1Sub: `${Math.round(totalKg).toLocaleString()} kg ${pick(lang, 'ثمر زيتون خام', 'olives processed')}`,
      kpi2Label: pick(lang, 'الحد الأقصى لحرارة العجن', 'Cold Extraction Ceiling'),
      kpi2Value: '< 27.0 °C',
      kpi2Sub: pick(lang, 'حماية البوليفينول والنكهة', 'Preserves polyphenols & aroma'),
      kpi3Label: pick(lang, 'حموضة البكر الممتاز (IOC)', 'Extra Virgin Acidity Limit'),
      kpi3Value: '≤ 0.8 %',
      kpi3Sub: pick(lang, 'أوليك حرة · البيروكسيد ≤ 20 meq', 'Free oleic · Peroxide ≤20 meq'),
      kpi4Label: pick(lang, 'التخزين الخامل (Stainless)', 'Inert Tank Storage'),
      kpi4Value: '14–18 °C',
      kpi4Sub: pick(lang, 'أوعية ستانلس 304/316 بعيداً عن الضوء', 'Dark inert stainless tanks'),
      alertTriggered: tempAlert,
      alertTitle: pick(lang, 'تجاوز حد العصر البارد (>27°م): فقدان صفة "البكر الممتاز البارد"!', 'Cold-Extraction Breach (>27°C): Quality Loss!'),
      alertBody: pick(lang, `حرارة العجين الحالية (${temp}°م) فوق 27°م تؤكسد مضادات الأكسدة وتُفقد الزيت نكهته الفاكهية؛ برّد العجان فوراً وحافظ على مدة عجن ≤35 دقيقة.`, `Current temp (${temp}°C) exceeds 27°C cold limit, oxidizing polyphenols and aroma; cool malaxer jackets immediately and cap malaxation ≤35 min.`),
      facilitySpecs: [
        { label: pick(lang, 'سلسلة العصر الميكانيكية (IOC)', 'Standard continuous line'), value: pick(lang, 'نزع أوراق + غسل بارد ← جرش ← عجن 30–40 د ← طرد مركزي 2 أو 3 أطوار', 'Deleaf & wash → Crush → Malax 30–40m → Decanter → Centrifuge') },
        { label: pick(lang, 'تأثير العصر ثنائي الطور (2-Phase)', '2-Phase vs 3-Phase water'), value: pick(lang, 'الطوران يوفران 70% ماءً ويحفظان البوليفينول أعلى', '2-phase cuts water 70% & boosts polyphenols') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'مهلة الجني ← العصر الحرجة', 'Harvest-to-mill max delay'), value: pick(lang, '< 24–48 ساعة في صناديق مهواة (لا للأكياس البلاستيكية!)', '<24–48h in ventilated crates (never plastic sacks!)') },
        { label: pick(lang, 'فصل الرواسب (Débourbage / Filtration)', 'Post-press filtration'), value: pick(lang, 'ترشيح سريع بسيلولوز/قطن نظيف لتفادي التزنخ من الرطوبة', 'Filter promptly to strip moisture/lees & stop rancidity') },
      ],
      warnings: [
        { signal: pick(lang, 'نكهة الخمر أو الفطر أو الحرارة (Atrojado / Fusty defect)', 'Fusty, muddy or vinegary off-flavor'), cause: pick(lang, 'تكديس الزيتون بأكياس بلاستيك أياماً قبل العصر أو وجود ثمار أرضية مصابة', 'Stacking olives in airtight sacks causing anaerobic fermentation'), action: pick(lang, 'افرز ثمار الشجرة عن المتساقطة أرضاً واعصر خلال 24 ساعة في صناديق مثقبة', 'Separate ground-fallen olives & mill hand-picked fruit within 24h') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'يوم العصر والموسم', 'Mill Batch Release'), control: pick(lang, 'تحليل الحموضة (<0.8%) والبيروكسيد', 'Lab test Free Acidity (≤0.8%) & PV'), details: pick(lang, 'تصنيف رسمي: بكر ممتاز / بكر / وقاد', 'Certifies Extra Virgin grade per IOC norms') },
      ],
      summaryNotes: [
        pick(lang, `🫒 معيار IOC/ITAFV لزيت الزيتون: ناتج متوقع ~${expectedOilKg} كجم زيت | سقف العجن البارد <27°م | تخزين ستانلس 14–18°م | حموضة ≤0.8%`, `🫒 IOC/ITAFV Olive Oil: Est ~${expectedOilKg} kg oil | Cold ceiling <27°C | Stainless storage 14–18°C | EVOO ≤0.8% acidity`),
      ],
    };
  }

  // 4. ITDAS (Biskra, Algeria) + UNECE — Date Palm Processing & Deglet Noor
  if (speciesId === 'date_palm_processing') {
    const coldVolM3 = Number(Math.max(1, totalKg / 280).toFixed(1)); // ~280 kg/m³ ventilated date crates
    const tempAlert = temp > 22;

    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'المعهد التقني لتنمية الزراعة الصحراوية ITDAS ومعيار UNECE — حفظ وتثمين التمور (دقلة نور)', 'ITDAS (Algeria) & UNECE Date Palm Storage & Processing Manual'),
      stageTitle: pick(lang, 'الفرز، التبخير الآمن، التبريد (0–4°م) ومنتجات الدبس وعجين التمر', 'Grading, Thermal Hygiene, Cold Storage (0–4°C) & Value-Chain'),
      kpi1Label: pick(lang, 'سعة غرفة التبريد (280 كجم/م³)', 'Cold-Room Volume Needed'),
      kpi1Value: `${coldVolM3} m³`,
      kpi1Sub: `${Math.round(totalKg).toLocaleString()} kg ${pick(lang, 'في صناديق مهواة', 'in slotted crates')}`,
      kpi2Label: pick(lang, 'تبريد الحفظ الطويل (ITDAS/FAO)', 'Long-Term Cold Target'),
      kpi2Value: '0–4 °C',
      kpi2Sub: '65–75% RH · (-18°C freeze 12mo)',
      kpi3Label: pick(lang, 'الحد الآمن لرطوبة دقلة نور', 'Max Deglet Noor Moisture'),
      kpi3Value: '≤ 26 %',
      kpi3Sub: pick(lang, 'نشاط مائي aw < 0.65 لمنع التخمر', 'Water activity aw < 0.65'),
      kpi4Label: pick(lang, 'تركيز الدبس القياسي (Brix)', 'Date Syrup Standard Brix'),
      kpi4Value: '70–72 °Bx',
      kpi4Sub: pick(lang, 'يمنع التخمّر دون مواد حافظة', 'Self-preserving sugar density'),
      alertTriggered: tempAlert,
      alertTitle: pick(lang, 'حرارة تخزين عالية (>22°م): خطر سوس التمر والتخمر الداكن!', 'Warm Storage (>22°C): Ectomyelois Moth & Darkening Risk!'),
      alertBody: pick(lang, 'بعد الفرز أوقف تكاثر دودة التمر بالتجميد الصدمي (-18°م لـ 48 ساعة) ثم احفظ على 0–4°م.', 'Run 48h shock-freeze at -18°C to halt date moth larvae without chemicals, then hold at 0–4°C.'),
      facilitySpecs: [
        { label: pick(lang, 'تخزين الصناديق والغرفة المبردة', 'Cold room & airflow spacing'), value: `${coldVolM3} m³ (0–4°C · 65–75% RH · 20cm wall gap)` },
        { label: pick(lang, 'المعالجة الحرارية البديلة للتدخين', 'Eco insect control (ITDAS)'), value: pick(lang, 'تجميد -18°م (48 ساعة) أو تسخين متحكم به 55–60°م / 30 دقيقة', '-18°C shock-freeze (48h) or gentle 55–60°C thermal pass') },
      ],
      protocolSpecs: [
        { label: pick(lang, 'فرز الرطوبة (فرز أصناف الجاف واللين)', 'Moisture sorting'), value: pick(lang, 'عزل التمر الرطب (>28% رطوبة) للتجفيف عند 45–50°م أو تحويله لعجينة/دبس', 'Sort wet fruit (>28%) for 48°C drying or paste/syrup') },
        { label: pick(lang, 'رفع قيمة فرز التمور ونوى التمر', 'Zero-waste byproduct valorization'), value: pick(lang, 'استخلاص الدبس + طحن النوى (0.5 مم) كعلف طاقي للمجترات والإبل', 'Syrup extraction + fine-ground date pits for ruminants/camels') },
      ],
      warnings: [
        { signal: pick(lang, 'تبلور السكر على السطح أو رائحة كحولية حامضة بالصناديق', 'Sugar crusting or sour alcoholic smell'), cause: pick(lang, 'تذبذب رطوبة المخزن (>75%) أو تعبئة تمر رطب دافئ', 'Humidity swings (>75% RH) or sealing warm high-moisture dates'), action: pick(lang, 'أجرِ تكييفاً بارداً جافاً 65% RH وخفّض رطوبة الدفعة لـ ≤24–26%', 'Stabilize RH to 65–70% and pre-dry high-moisture batches to ≤25%') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'الاستلام بعد القطاف', 'Post-Harvest Intake'), control: pick(lang, 'نسبة الرطوبة + خلو من دودة التمر (Ectomyelois)', 'Moisture check & moth infestation screening'), details: pick(lang, 'فرز أولي قبل الغسل والتجفيف الهوائي', 'Prevents cross-contamination in cold room') },
      ],
      summaryNotes: [
        pick(lang, `🌴 مرجع ITDAS/UNECE للتمور: غرفة تبريد ${coldVolM3} م³ (0–4°م | 65–75% RH) | رطوبة ≤26% | دبس 70–72° Brix`, `🌴 ITDAS/UNECE Dates: ${coldVolM3} m³ cold room (0–4°C, 65–75% RH) | Moisture ≤26% | Syrup 70–72° Bx`),
      ],
    };
  }

  // 5. FAO / INRAA / ARC Egypt — Mushroom, Vermicompost, BSF
  if (speciesId === 'mushroom') {
    const substrateKg = Math.round(totalKg);
    const bagsCount = Math.max(1, Math.round(substrateKg / 3.0)); // ~3 kg wet straw bag
    const estFreshYieldKg = Number((substrateKg * 0.25).toFixed(1)); // 25% biological efficiency of wet substrate (~80-100% of dry)
    const tempAlert = temp > 27;

    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'دليل FAO ومركز البحوث الزراعية ARC لإنتاج الفطر المحاري (Pleurotus)', 'FAO & ARC Oyster Mushroom Substrate & Climate Guide'),
      stageTitle: pick(lang, 'بسترة التبن/ألياف النخيل، التحضين (24–26°م)، والإثمار (85–90% رطوبة)', 'Substrate Pasteurization, Spawn Run & Fruiting Control'),
      kpi1Label: pick(lang, 'عدد أكياس الزراعة (~3 كجم/كيس)', 'Cultivation Bags (~3 kg wet)'),
      kpi1Value: `${bagsCount.toLocaleString()}`,
      kpi1Sub: `${substrateKg.toLocaleString()} kg ${pick(lang, 'بيئة مبللة مبسترة', 'pasteurized substrate')}`,
      kpi2Label: pick(lang, 'الإنتاج الكلي المتوقع (~25%)', 'Est. Mushroom Harvest (~25%)'),
      kpi2Value: `${estFreshYieldKg} kg`,
      kpi2Sub: pick(lang, 'على 3 موجات قطاف (Flushes)', 'Across 3 fruiting flushes'),
      kpi3Label: pick(lang, 'التحضين ↔ الإثمار', 'Spawn Run ↔ Fruiting'),
      kpi3Value: '24°C → 18°C',
      kpi3Sub: '85–90% RH · CO₂ < 800 ppm',
      kpi4Label: pick(lang, 'ضبط حموضة ونسبة C:N', 'Substrate pH & C:N'),
      kpi4Value: 'pH 5.5–6.5',
      kpi4Sub: 'C:N 25–35:1 + 2% CaCO₃',
      alertTriggered: tempAlert,
      alertTitle: pick(lang, 'حرارة >27°م داخل غرفة التحضين — خطر فطر التريكوديرما الأخضر!', 'Room >27°C — Green Mold (Trichoderma) Risk!'),
      alertBody: pick(lang, 'نشاط الميسليوم يرفع حرارة لب الكيس +3°م؛ برّد الغرفة لـ 20–24°م وافتح التهوية فوراً.', 'Mycelium respiration warms bag cores +3°C; cool chamber to 20–24°C and raise fresh air exchange.'),
      facilitySpecs: [
        { label: pick(lang, 'خليط البيئة المرجعي (FAO)', 'Substrate blend & lime'), value: pick(lang, 'تبن قمح مقطع + 10–20% نشارة/ليف نخيل + 1–2% جبس/كربونات كالسيوم', 'Wheat straw + 10–20% palm fiber/sawdust + 2% gypsum') },
        { label: pick(lang, 'البسترة الحرارية الدقيقة', 'Hot-water / steam pasteurization'), value: '65–75°C × 60–90 min (cool clean to 24°C)' },
      ],
      protocolSpecs: [
        { label: pick(lang, 'التلقيح (التقاوي / Spawn rate)', 'Spawn inoculation ratio'), value: `${(substrateKg * 0.03).toFixed(1)} kg spawn (3% wet weight)` },
        { label: pick(lang, 'محفزات الإثمار بعد اكتمال البياض', 'Fruiting pinning triggers'), value: pick(lang, 'صدمة برودة 16–20°م + رذاذ رطوبة 85–90% + هواء نقي وإضاءة قراءة', 'Temp drop + 85–90% RH + fresh air + diffuse light') },
      ],
      warnings: [
        { signal: pick(lang, 'بقع خضراء داخل الأكياس أو سيقان طويلة بقبعات صغيرة', 'Green mold patches or leggy trumpet caps'), cause: pick(lang, 'ضعف البسترة/التعقيم (تريكوديرما) أو تراكم ثاني أكسيد الكربون >1000 ppm (سيقان طويلة)', 'Incomplete pasteurization (green mold) or poor air venting/high CO₂ (leggy caps)'), action: pick(lang, 'أخرج الأكياس الخضراء فوراً خارج المزرعة وزد مروحة الهواء النقي عند الإثمار', 'Remove green bags immediately & boost fresh-air intake during pinning') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'بعد البسترة (يوم 0)', 'Inoculation Day 0'), control: pick(lang, 'اختبار العصر (رطوبة 65%: نقطة ماء خفيفة)', 'Squeeze test (~65% moisture, no dripping)'), details: pick(lang, 'الرطوبة الزائدة تخنق الميسليوم وتنبت بكتيريا حامضة', 'Excess water causes sour anaerobic rot') },
      ],
      summaryNotes: [
        pick(lang, `🍄 مرجع FAO/ARC للفطر المحاري: ${bagsCount} كيس (متوقع ~${estFreshYieldKg} كجم فطر) | بسترة 65–75°م | إثمار 85–90% RH وCO₂ <800 ppm`, `🍄 FAO/ARC Oyster Mushroom: ${bagsCount} bags (~${estFreshYieldKg} kg yield) | Pasteurize 65–75°C | Fruit 85–90% RH`),
      ],
    };
  }

  if (speciesId === 'vermicompost') {
    const bedAreaSqm = Number(Math.max(1, totalKg / 35).toFixed(1)); // ~35 kg organic waste feed layer / m² bed
    const wormsKg = Number(Math.max(0.5, bedAreaSqm * 1.5).toFixed(1)); // 1.5 kg Eisenia fetida / m²
    const tempAlert = temp > 30 || temp < 10;

    return {
      speciesId,
      instituteSourceTitle: pick(lang, 'دليل FAO للفيرمي كومبوست (تربية ديدان الأرض Eisenia fetida)', 'FAO Vermicomposting & Red Wiggler Technical Guide'),
      stageTitle: pick(lang, 'رطوبة الفرشة (70–80%)، الحرارة (15–25°م)، ونضج الدبال (C:N <15)', 'Bed Moisture (70–80%), Mesophilic Temp (15–25°C) & Maturity'),
      kpi1Label: pick(lang, 'مساحة الأحواض والديدان', 'Bed Footprint & Worms'),
      kpi1Value: `${bedAreaSqm} m²`,
      kpi1Sub: `${wormsKg} kg Eisenia fetida (1.5 kg/m²)`,
      kpi2Label: pick(lang, 'الرطوبة الحرجة للفرشة', 'Mandatory Moisture Band'),
      kpi2Value: '70–80 %',
      kpi2Sub: pick(lang, 'الديدان تتنفس عبر الجلد الرطب', 'Worms breathe via moist skin'),
      kpi3Label: pick(lang, 'الحرارة المثالية والخطر', 'Ideal & Lethal Temp'),
      kpi3Value: '15–25 °C',
      kpi3Sub: pick(lang, 'قاتل فوق 35°م (لا للتخمير الساخن)', 'Lethal >35°C (pre-compost manure!)'),
      kpi4Label: pick(lang, 'معيار نضج السماد النهائي', 'Finished Compost Target'),
      kpi4Value: 'C:N < 15:1',
      kpi4Sub: 'pH 6.5–7.5 · 45–60 days cycle',
      alertTriggered: tempAlert,
      alertTitle: temp > 30 ? pick(lang, 'حرارة المهد >30°م — خطر هروب أو نفوق الديدان!', 'Bed Temp >30°C — Worm Escape / Mortality Alert!') : pick(lang, 'برودة (<10°م): بطء التكاثر والهضم!', 'Cold Bed (<10°C): Dormant Digestion!'),
      alertBody: temp > 30 ? pick(lang, 'لا تضع روثاً طازجاً ساخناً! برد الحوض برش الماء، وسع التهوية، وظلل بالكامل.', 'Never add un-composted hot manure; sprinkle cool water, fluff edges & shade deeply.') : pick(lang, 'غطِّ الأحواض بالقش العازل للحفاظ على دفء 15–22°م.', 'Insulate top layer with 10 cm dry straw to keep 15–22°C.'),
      facilitySpecs: [
        { label: pick(lang, 'التخمير المسبق للمخلفات (Pre-composting)', 'Mandatory 15–21d pre-compost'), value: pick(lang, 'غسل وتبريد الروث 2–3 أسابيع لزوال الأمونيا والحرارة قبل إضافته للديدان', 'Age/wash manure 15–21d to strip ammonia & thermophilic heat') },
        { label: pick(lang, 'عمق الحوض وتصريف شاي الكمبوست', 'Bed depth & leachate drain'), value: '30–40 cm bed height · 2% slope for vermiwash' },
      ],
      protocolSpecs: [
        { label: pick(lang, 'تغذية طبقية رقيقة لمنع التسخين', 'Thin surface feeding schedule'), value: pick(lang, 'طبقات 5–7 سم كل 4–7 أيام على السطح فقط', 'Add 5–7 cm thin layers every 4–7 days') },
        { label: pick(lang, 'الأطعمة الممنوعة لحماية الحوض', 'Strictly excluded inputs'), value: pick(lang, 'ممنوع الحمضيات، اللحوم، البصل المفرط، أو الروث المملح', 'No meat, heavy citrus, garlic/onion, or salty manure') },
      ],
      warnings: [
        { signal: pick(lang, 'هروب الديدان جماعياً ليلاً على الجدران أو تحول القاع لعجينة كريهة الرائحة', 'Worms climbing walls to escape or sour anaerobic sludge'), cause: pick(lang, 'حموضة/سخونة ناتجة عن طعام متعفن أو نقص الأكسجين بالمياه الراكدة', 'Thermal/acidic spike from fresh scraps or waterlogged bottom'), action: pick(lang, 'أوقف التغذية أسبوعاً، قلّب برفق مع إضافة كرتون جاف ممزق وقشر بيض مطحون', 'Pause feeding 7d, mix dry shredded cardboard + crushed eggshells & drain excess water') },
      ],
      qualityRoadmap: [
        { timing: pick(lang, 'كل أسبوع (اختبار اليد)', 'Weekly Squeeze Check'), control: pick(lang, 'رطوبة 70–80% و pH 6.5–7.5', 'Moisture squeeze & pH check'), details: pick(lang, 'يجب نزول قطرة أو اثنتين عند عصر حفنة فرشة فقط', '1–2 drops on squeeze = ideal 75% moisture') },
      ],
      summaryNotes: [
        pick(lang, `🪱 معيار FAO للفيرمي كومبوست: حوض ${bedAreaSqm} م² (${wormsKg} كجم دود) | رطوبة 70–80% | حرارة 15–25°م | تخمير مسبق للروث 21 يوم`, `🪱 FAO Vermicompost: ${bedAreaSqm} m² beds (${wormsKg} kg worms) | 70–80% moisture | 15–25°C | Pre-compost manure 21d`),
      ],
    };
  }

  if (speciesId === 'protected_vegetables') {
    const areaSqm = Math.max(10, Math.round(totalKg));
    const tunnelsEq = Number((areaSqm / 400).toFixed(2)); // 1 ITCMI standard tunnel = 50m × 8m = 400 m²
    const plantsTomato = Math.round(areaSqm * 2.5); // 2.5 plants/m² (staked 80×50 cm)
    const plantsPepper = Math.round(areaSqm * 3.0);
    const dripLitersPerDay = Math.round(areaSqm * (temp > 30 ? 5.2 : temp < 16 ? 2.6 : 3.8));
    const estYieldTon = Number(((areaSqm * 11.5) / 1000).toFixed(2)); // ~11.5 kg/m² protected tomato benchmark
    const tempAlert = temp > 34 || temp < 10;

    return {
      speciesId,
      instituteSourceTitle: pick(
        lang,
        'المعهد التقني للزراعات الصناعية والخضرية (ITCMI) + مرجع FAO للزراعة المحمية',
        'ITCMI Protected Horticulture & FAO Greenhouse Vegetable Standards',
        'ITCMI Cultures Maraîchères & Serres Plastiques (Algérie / FAO)',
        'Estándares ITCMI de Horticultura Protegida y Campo (FAO)',
        'ITCMI-Richtwerte für Gewächshaus- & Feldgemüse (FAO)',
        'ITCMI 设施大棚与露地蔬菜种植技术规范（参考 FAO）'
      ),
      stageTitle: pick(
        lang,
        'سعة النفق البلاستيكي، الكثافة المثلى، التسميد بالتنقيط والإنذار الفطري والحشري',
        'Tunnel Area Sizing, Stand Density, Drip Fertigation (EC/pH) & Pest Guard',
        'Dimensionnement Tunnel, Densité de Plantation, Fertigation & Alertes',
        'Dimensionamiento Túnel, Densidad, Fertirriego NPK y Control Fúngico',
        'Tunnel-Auslegung, Pflanzdichte, Tropffertigation & Pflanzenschutz',
        '标准拱棚配置、定植密度、水肥滴灌及病虫害预警'
      ),
      kpi1Label: pick(lang, 'مكافئ البيوت المحمية (50×8م)', 'Standard Tunnels (50×8m)', 'Équivalent Tunnels (50×8m)', 'Túneles Estándar', 'Folientunnel-Äquiv.', '标准拱棚折算 (50×8m)'),
      kpi1Value: `${tunnelsEq} ${pick(lang, 'بيوت', 'tunnels', 'serres', 'túneles', 'Tunnel', '棚')}`,
      kpi1Sub: `${areaSqm.toLocaleString()} m² (${plantsTomato.toLocaleString()} tomato / ${plantsPepper.toLocaleString()} pepper)`,
      kpi2Label: pick(lang, 'الري والتسميد اليومي بالتنقيط', 'Daily Drip Volume & EC', 'Volume Goutte-à-Goutte', 'Riego por Goteo Diario', 'Tages-Tropfbewässerung', '每日滴灌需水量与EC'),
      kpi2Value: `${dripLitersPerDay.toLocaleString()} L/d`,
      kpi2Sub: 'EC 1.8–2.4 mS/cm · pH 5.8–6.4',
      kpi3Label: pick(lang, 'برنامج NPK المرجعي (طماطم)', 'Reference NPK Ration', 'Plan NPK Référence', 'Programa NPK Base', 'NPK-Düngeschema', '参考水肥NPK总量'),
      kpi3Value: '180-100-320',
      kpi3Sub: pick(lang, 'وحدة/هكتار (عالي البوتاسيوم)', 'kg/ha (High-K fruiting)', 'u/ha (Forte potasse)', 'u/ha (Alto K)', 'kg/ha (Kalibetont)', 'kg/ha 膨果高钾配方'),
      kpi4Label: pick(lang, 'المردود الموسمي المتوقع', 'Est. Tunnel Harvest', 'Rendement Attendu', 'Cosecha Estimada', 'Erwarteter Ertrag', '单季预期总产量'),
      kpi4Value: `${estYieldTon} t`,
      kpi4Sub: pick(lang, 'طماطم محمية (~11.5 كجم/م²)', 'Protected tomato (~11.5 kg/m²)', 'Tomate serre (~11,5 kg/m²)', 'Tomate (~11.5 kg/m²)', 'Tomate (~11,5 kg/m²)', '设施番茄 (~11.5 kg/m²)'),
      alertTriggered: tempAlert,
      alertTitle:
        temp > 34
          ? pick(lang, 'حرارة >34°م داخل البيت المحمي — عقم حبوب اللقاح وتكاثر Tuta absoluta!', 'Tunnel >34°C — Pollen Sterility & Tuta absoluta Surge!', 'Serre >34°C — Stérilité Pollinique & Pullulation Tuta absoluta !')
          : pick(lang, 'برودة (<10°م) ورطوبة ليلية — خطر الندوة المتأخرة والعفن الرمادي!', 'Cold Night (<10°C) — Late Blight & Botrytis Risk!', 'Froid (<10°C) — Risque Mildiou & Pourriture Grise Botrytis !'),
      alertBody:
        temp > 34
          ? pick(
              lang,
              'بيّض غطاء البلاستيك بالجير الفلاحي (تظليل 30%)، افتح الأبواب والنوافذ الجانبية عند الفجر، ونشّط مصائد التوتا الفيرومونية.',
              'Apply 30% roof whitewash shade, open side curtains/roof vents at dawn & boost Tuta pheromone traps.'
            )
          : pick(
              lang,
              'أغلق النوافذ قبل الغروب بساعة للاحتفاظ بالدفء، وافتح للتهوية صباحاً فور شروق الشمس لطرد التكثف عن الأوراق.',
              'Close tunnel vents 1h before sunset to trap heat, and vent aggressively at sunrise to dry leaf dew.'
            ),
      facilitySpecs: [
        {
          label: pick(lang, 'أبعاد النفق القياسي وتباعد الخطوط', 'Tunnel footprint & row spacing'),
          value: `${areaSqm.toLocaleString()} m² · ${tunnelsEq}× (50×8m) · ${pick(lang, 'خطوط 1.2م × 0.4م', '1.2m rows × 0.4m')}`,
        },
        {
          label: pick(lang, 'منظومة التنقيط والتظليل الصيفي', 'Drip emitters & summer shade'),
          value: pick(lang, 'نقاطات 2 لتر/ساعة كل 30 سم + شباك مانع للحشرات 50 مش على النوافذ', '2 L/h emitters @ 30 cm + 50-mesh anti-thrips side screens'),
        },
      ],
      protocolSpecs: [
        {
          label: pick(lang, 'توازن التسميد (نمو خضري ← إزهار ← عقد)', 'Stage NPK shifts (Vegetative -> Fruit)'),
          value: pick(lang, 'بداية فوسفور (10-52-10) ثم متوازن (20-20-20) ثم بوتاسيوم + كالسيوم للعفن الطرفي', 'Rooting High-P -> Balanced -> High-K + Calcium Nitrate vs BER'),
        },
        {
          label: pick(lang, 'المكافحة المندمجة للآفات (IPM / ITCMI)', 'ITCMI Integrated Pest Guard'),
          value: pick(lang, 'مصائد صفراء للذبابة البيضاء + مصائد فيرومونية ومائية لحافرة الطماطم (Tuta)', 'Yellow sticky cards (Bemisia) + pheromone water traps (Tuta absoluta)'),
        },
      ],
      warnings: [
        {
          signal: pick(lang, 'تعفن طرف الثمرة الأسود (Blossom End Rot) أو أنفاق شفافة بالأوراق', 'Black tomato bottom rot (BER) or papery leaf mines'),
          cause: pick(lang, 'تذبذب الري المسبّب لنقص الكالسيوم الموضعي، أو فقس يرقات Tuta absoluta', 'Irregular drip moisture blocking Calcium uptake, or Tuta absoluta larvae'),
          action: pick(lang, 'ثبّت جدول الري اليومي بإضافة نترات الكالسيوم، وأزل الأوراق المصابة بـ Tuta مع الرش بـ Bacillus thuringiensis', 'Stabilize daily drip schedule with Calcium Nitrate & prune mined leaves + Bt spray'),
        },
      ],
      qualityRoadmap: [
        {
          timing: pick(lang, 'أسبوعياً (مياه التنقيط والتربة)', 'Weekly Drip & Root Check'),
          control: pick(lang, 'قياس EC (1.8–2.4) وpH (6.0)', 'Verify dripper EC (1.8–2.4) & pH (6.0)'),
          details: pick(lang, 'تجاوز الملوحة 3.0 mS/cm يوقف امتصاص الكالسيوم ويحرق الجذور الفتية', 'EC >3.0 mS/cm locks out Calcium and stunts young feeders'),
        },
      ],
      summaryNotes: [
        pick(
          lang,
          `🍅 معيار ITCMI للخضر المحمية (${areaSqm.toLocaleString()} م² ≈ ${tunnelsEq} نفق 50×8م): ${plantsTomato.toLocaleString()} شتلة طماطم | ري تنقيط ${dripLitersPerDay.toLocaleString()} ل/يوم (EC 1.8–2.4 · pH 5.8–6.4) | NPK مرجعي 180-100-320`,
          `🍅 ITCMI Protected Veg (${areaSqm.toLocaleString()} m² ≈ ${tunnelsEq}× 50×8m tunnels): ${plantsTomato.toLocaleString()} tomato plants | Drip ${dripLitersPerDay.toLocaleString()} L/d (EC 1.8–2.4 · pH 5.8–6.4) | NPK 180-100-320`,
          `🍅 Norme ITCMI Serres (${areaSqm.toLocaleString()} m² ≈ ${tunnelsEq} tunnels) : ${plantsTomato.toLocaleString()} plants tomate | Goutte-à-goutte ${dripLitersPerDay.toLocaleString()} L/j | NPK 180-100-320`
        ),
      ],
    };
  }

  // bsf_insects (Black Soldier Fly — Hermetia illucens)
  const dailyWasteKg = Math.round(totalKg);
  const trayAreaSqm = Number(Math.max(0.5, dailyWasteKg / 12).toFixed(1)); // ~12 kg wet food waste / m² / batch footprint
  const harvestLarvaeKg = Number((dailyWasteKg * 0.20).toFixed(1)); // ~18–22% wet bioconversion yield
  const tempAlert = temp < 20 || temp > 36;

  return {
    speciesId,
    instituteSourceTitle: pick(lang, 'دليل FAO وEawag لمعامل يرقات ذبابة الجندي الأسود (Hermetia illucens / BSF)', 'FAO & Eawag Black Soldier Fly Bioconversion Manual'),
    stageTitle: pick(lang, 'تغذية اليرقات (60–70% رطوبة)، بيت التزاوج، والحصاد قبل مرحلة التشرنق', 'Larval Rearing (60–70% Moisture), Mating Cage & Pre-Pupal Harvest'),
    kpi1Label: pick(lang, 'مساحة صواني التسمين', 'Larval Tray Surface'),
    kpi1Value: `${trayAreaSqm} m²`,
    kpi1Sub: `${dailyWasteKg} kg ${pick(lang, 'مخلفات عضوية', 'organic feed')}`,
    kpi2Label: pick(lang, 'حصاد اليرقات الحي (~20%)', 'Est. Fresh Larvae Output'),
    kpi2Value: `${harvestLarvaeKg} kg`,
    kpi2Sub: pick(lang, 'دورة 14–16 يوماً (42% بروتين)', '14–16d cycle · 42% dry protein'),
    kpi3Label: pick(lang, 'رطوبة البيئة وحرارتها', 'Substrate Moisture & Temp'),
    kpi3Value: '27–30 °C',
    kpi3Sub: '60–70% Moisture (no free water)',
    kpi4Label: pick(lang, 'التزاوج وإنتاج البيض (Love Cage)', 'Adult Mating Requirements'),
    kpi4Value: '60–90% RH',
    kpi4Sub: pick(lang, 'ضوء شمس مباشر أو LED خاص', 'Direct sunlight or BSF spectrum LED'),
    alertTriggered: tempAlert,
    alertTitle: temp < 20 ? pick(lang, 'برودة (<20°م): توقف التزاوج وبطء النمو!', 'Low Temp (<20°C): Slow Growth & Zero Mating!') : pick(lang, 'حرارة >36°م: هروب اليرقات من الصواني!', 'Overheating (>36°C): Larval Crawl-Off!'),
    alertBody: temp < 20 ? pick(lang, 'يرقات الجندي الأسود والأمهات تتوقف تحت 20°م؛ دفئ حجرة الأمهات لـ 27–30°م.', 'Hold rearing & mating rooms at 27–30°C to keep larval metabolism and egg laying active.') : pick(lang, 'فرّق سمك طبقة العلف (≤8 سم) لتبديد حرارة التخمير وزد التهوية.', 'Keep waste depth ≤8 cm per tray to vent metabolic heat and prevent crawl-offs.'),
    facilitySpecs: [
      { label: pick(lang, 'صواني التربية + بيت التزاوج (Love Cage)', 'Tray depth & adult mating cage'), value: `${trayAreaSqm} m² (≤8 cm substrate depth) · 60–90% RH love cage` },
      { label: pick(lang, 'ضبط الرطوبة بنخالة القمح/نشارة جافة', 'Moisture balance (65% rule)'), value: pick(lang, 'مزج المخلفات الرطبة بنخالة أو تفل جاف لمنع غرق اليرقات', 'Blend wet fruit/veg waste with dry bran to lock 60–70% moisture') },
    ],
    protocolSpecs: [
      { label: pick(lang, 'الحصاد المثالي قبل السواد (Day 14–16)', 'Peak nutrient harvest window'), value: pick(lang, 'احصد اليرقات وهي بلون كريمي مائل للبني الفاتح قبل تحولها لعذراء سوداء', 'Harvest late-instar creamy larvae before black chitin pupation') },
      { label: pick(lang, 'مصائد البيض بالخشب المفرّز', 'Fluted corrugated eggies'), value: pick(lang, 'ثبّت شرائح خشب/كرتون بفتحات 2–3 مم فوق جاذب متخمر 3–4 أيام', 'Place 2–3mm fluted traps above fermented attractant') },
    ],
    warnings: [
      { signal: pick(lang, 'هروب اليرقات بكثافة من جوانب الصواني قبل نضجها', 'Mass premature larval crawl-off from bins'), cause: pick(lang, 'حرارة قلب الصينية >38°م أو طغيان الماء (>78% رطوبة) وانقطاع الأكسجين', 'Core overheating (>38°C) or soupy anaerobic feed (>78% moisture)'), action: pick(lang, 'امزج نخالة جافة فوراً، افرد اليرقات بصواني أوسع، وهـوِّ الغرفة', 'Mix dry bran/chaff immediately, split tray thickness & vent heat') },
    ],
    qualityRoadmap: [
      { timing: pick(lang, 'قبل تقديم اليرقات للدواجن/الأسماك', 'Pre-Feeding Safety Step'), control: pick(lang, 'تطهير/شطف وغلي سريع (Blanching) أو تجفيف حراري', 'Wash & hot-blanch/oven dry 70–85°C'), details: pick(lang, 'يرفع الصلاحية ويمنع نقل أي ممرضات بالفضلات', 'Eliminates pathogens & preserves fat quality') },
    ],
    summaryNotes: [
      pick(lang, `🪰 دليل FAO/Eawag للـ BSF: مساحة صواني ${trayAreaSqm} م² لإنتاج ~${harvestLarvaeKg} كجم يرقات/دورة | رطوبة 60–70% | حرارة 27–30°م | رطوبة تزاوج 60–90%`, `🪰 FAO/Eawag BSF: ${trayAreaSqm} m² trays (~${harvestLarvaeKg} kg larvae) | 60–70% moisture | 27–30°C | 60–90% RH mating`),
    ],
  };
}
