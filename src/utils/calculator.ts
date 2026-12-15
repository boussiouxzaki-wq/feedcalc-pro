import { Species, FeedType, CalculationInput, CalculationResult, Language } from '../types';
import { normalizeDigits } from './translations';
import { computeLayerEngineeringMetrics } from '../data/layerStandards';
import { isItelvSupportedSpecies, computeItelvLivestockMetrics } from '../data/itelvLivestockStandards';
import { isInstituteSupportedSpecies, computeInstituteTechnicalMetrics } from '../data/instituteTechnicalStandards';
import { computeCircularFarmMetrics } from '../data/circularFarmData';

export function getFeedingSchedule(species: Species, lang: Language = 'ar'): {
  feedingFrequency: number;
  feedingTimes: string[];
} {
  if (species.id === 'honeybee') {
    const times: Record<Language, string[]> = {
      ar: ['المساء قبل الغروب (17:30 - منعاً للسرقة بين الخلايا)'],
      en: ['Late Afternoon / Sunset (5:30 PM - prevents robbing)'],
      fr: ['Fin d\'après-midi (17:30 - évite le pillage)'],
      es: ['Tarde / Puesta de sol (17:30 - evita el pillaje)'],
      de: ['Spätnachmittag vor Sonnenuntergang (17:30 - Räuberei vorbeugen)'],
      zh: ['傍晚日落前 (17:30 - 避免盗蜂发生)'],
    };
    return {
      feedingFrequency: 1,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.category === 'aquatic') {
    if (species.id === 'marine_fishing') {
      const times: Record<Language, string[]> = {
        ar: [
          'قبل الإبحار (04:00): تعبئة الثلج المجروش 1.2–1.5× داخل الصناديق المعزولة وفحص الشباك (≥40 ملم)',
          'فور السحب على السطح: نزع الأحشاء/الغسل بماء بحر نظيف ودفن السمك بطبقات ثلج 0–2°م مباشرة',
          'الإنزال بالميناء: إبقاء الحفظ تحت 2°م لمنع الهيستامين مع تسجيل كمية الصيد (Logbook)',
        ],
        en: [
          'Pre-Departure (04:00): Load 1.2–1.5× flake ice into insulated boxes & verify min mesh (≥40 mm)',
          'On-Deck Hauling: Rinse with clean seawater & alternate layers of fish + flake ice (0–2°C) immediately',
          'Port Landing: Maintain core <2°C to block histamine buildup & log catch tonnage/zone',
        ],
        fr: [
          'Avant départ (04:00) : Embarquer glace écaille 1,2–1,5× et contrôler maillage min (≥40 mm)',
          'À bord dès halage : Rincer à l\'eau de mer propre et glacer en couches alternées (0–2°C)',
          'Débarquement au port : Maintenir cœur <2°C anti-histamine et renseigner le journal de pêche',
        ],
        es: [
          'Pre-zarpe (04:00): Cargar hielo en escamas 1.2–1.5× y verificar malla mínima (≥40 mm)',
          'En cubierta: Lavar con agua de mar limpia y enhielar por capas alternas (0–2°C)',
          'Desembarque: Mantener núcleo <2°C anti-histamina y registrar captura por zona',
        ],
        de: [
          'Vor Auslaufen (04:00): 1,2–1,5× Scherbeneis laden & Mindestmaschenweite (≥40 mm) prüfen',
          'An Deck: Mit sauberem Meerwasser spülen und sofort schichtweise auf 0–2°C vereisen',
          'Anlandung: Kerntemperatur <2°C gegen Histamin halten & Fang loggen',
        ],
        zh: [
          '出港前 (04:00)：装足1.2–1.5倍碎冰于保温箱并核验合法网目(≥40mm)',
          '甲板起网：洁净海水冲洗后立即鱼冰交错层叠速冷至0–2°C',
          '靠港卸鱼：全程中心温度<2°C防组胺积累并登记渔获台账',
        ],
      };
      return {
        feedingFrequency: 3,
        feedingTimes: times[lang] || times.en,
      };
    }
    if (species.id === 'inland_fishing') {
      const times: Record<Language, string[]> = {
        ar: [
          'الفجر (05:30): تجهيز حافظات الثلج وفحص شباك الصيد الانتقائية (≥60 ملم) بعيداً عن مواسم التكاثر',
          'أثناء الرفع: غسل السمك بماء عذب جارٍ غير راكد وإعادة صغار السمك الحية تحت الحجم القانوني للماء فوراً',
          'التفريغ والتسويق: خلط طبقات ثلج كافية (0–2°م) والبيع طازجاً أو تفريغ فوري مبرد',
        ],
        en: [
          'Dawn Setup (05:30): Pack clean flake ice chests & deploy selective nets (≥60 mm) outside spawning closures',
          'Haul & Sorting: Rinse catch in clean non-stagnant water & release undersized juveniles alive immediately',
          'Landing & Dispatch: Layer catch in 0–2°C flake ice & move rapidly to chilled market or processing',
        ],
        fr: [
          'Aube (05:30) : Préparer caisses isothermes et filets sélectifs (≥60 mm) hors repos biologique',
          'Remontée & tri : Rincer à l\'eau propre et relâcher vivants les juvéniles sous taille légale',
          'Débarquement : Glacer en couches 0–2°C et acheminer rapidement vers la chaîne du froid',
        ],
        es: [
          'Alba (05:30): Preparar neveras con hielo y redes selectivas (≥60 mm) fuera de veda',
          'Cobrado y triaje: Lavar con agua limpia y devolver vivos los juveniles bajo talla mínima',
          'Desembarque: Enhielar a 0–2°C en capas y distribuir en cadena de frío',
        ],
        de: [
          'Morgengrauen (05:30): Eisboxen packen & selektive Netze (≥60 mm) außerhalb der Schonzeit ausbringen',
          'Einholen: Sauber abspülen und untermaßige Jungfische sofort lebend zurücksetzen',
          'Anlandung: Auf 0–2°C vereisen und zügig gekühlt vermarkten',
        ],
        zh: [
          '清晨 (05:30)：备好清洁碎冰保温箱，严格在非禁渔期布设≥60mm选择性网具',
          '起网分选：用清洁流水冲洗，未达合法体长幼鱼立即活体放流',
          '上岸转运：0–2°C冰鲜层叠保鲜并快速冷链销售',
        ],
      };
      return {
        feedingFrequency: 3,
        feedingTimes: times[lang] || times.en,
      };
    }
    if (species.id === 'eel') {
      const times: Record<Language, string[]> = {
        ar: [
          'الفجر (05:30 — إضاءة خافتة): صيد الكابيتشاد أو توزيع عجينة/حبيبات الأنقليس بزاوية مظللة',
          'الظهيرة (13:00 — RAS فقط): تغذية 35% من الحصة مع فحص الأكسجين (>6 ملغ/ل) والمصافي',
          'الغروب والليل (19:30): الوجبة الرئيسية للأنقليس أو تبريد المصيد الحي فوراً عند 6–10°م',
        ],
        en: [
          'Dawn (05:30 dim light): Harvest fyke nets OR offer morning eel paste/sinking ration in shaded corner',
          'Midday (13:00 RAS): Feed 35% split ration while verifying DO (>6 mg/L) & fine overflow screens',
          'Dusk / Night (19:30): Primary nocturnal eel feed OR chill live lagoon catch immediately to 6–10°C O₂',
        ],
        fr: [
          'Aube (05:30 pénombre) : Relevage des capetchades OU ration matinale granulés/pâte à l\'ombre',
          'Midi (13:00 RAS) : 35% de ration et contrôle O₂ (>6 mg/L) + grilles anti-évasion',
          'Crépuscule (19:30) : Repas nocturne principal ou mise en vivier oxygéné à 6–10°C',
        ],
        es: [
          'Alba (05:30 penumbra): Levante de nasas fyke O ración matutina sumergible bajo sombra',
          'Mediodía (13:00 RAS): 35% de ración verificando O₂ (>6 mg/L) y mallas antifuga',
          'Anochecer (19:30): Comida nocturna principal o enfriado vivo oxigenado a 6–10°C',
        ],
        de: [
          'Morgengrauen (05:30): Reusen heben ODER gedimmte Morgenfütterung',
          'Mittag (13:00 RAS): 35%-Teilration mit O₂-Kontrolle (>6 mg/L) & Ausbruchsschutz',
          'Abenddämmerung (19:30): Hauptnachtfütterung oder 6–10°C Lebendkühlung',
        ],
        zh: [
          '黎明 (05:30 弱光)：起收鳗笼或遮光区投喂开口糊料/沉性料',
          '午后 (13:00 RAS)：补喂35%日粮并核查溶氧(>6 mg/L)及溢流防逃网',
          '黄昏夜间 (19:30)：夜行主餐投喂或野生鳗6–10°C纯氧活运降温',
        ],
      };
      return {
        feedingFrequency: 3,
        feedingTimes: times[lang] || times.en,
      };
    }
    if (species.id === 'catfish_clarias') {
      const times: Record<Language, string[]> = {
        ar: ['الصباح الباكر (06:30)', 'العصر (16:00)', 'أول الليل (20:30 — قمة نشاط السلور)'],
        en: ['Early Morning (06:30 AM)', 'Late Afternoon (4:00 PM)', 'Evening Dusk (8:30 PM — peak Clarias activity)'],
        fr: ['Tôt le matin (06:30)', 'Fin d\'après-midi (16:00)', 'Début de nuit (20:30 — pic d\'activité)'],
        es: ['Madrugada (06:30)', 'Tarde (16:00)', 'Noche temprana (20:30 — pico de actividad)'],
        de: ['Frühmorgens (06:30)', 'Nachmittags (16:00)', 'Abends (20:30 — Clarias-Aktivitätsgipfel)'],
        zh: ['清晨 (06:30)', '傍晚 (16:00)', '入夜 (20:30 — 鲶鱼摄食高峰)'],
      };
      return {
        feedingFrequency: 3,
        feedingTimes: times[lang] || times.en,
      };
    }
    if (species.id === 'seabass' || species.id === 'pikeperch_trout') {
      const times: Record<Language, string[]> = {
        ar: ['الصباح (07:30 — بعد فحص DO >7 ملغ/ل للتروتة)', 'المساء (17:00 — خافت الإضاءة للساندر)'],
        en: ['Morning (07:30 AM — verify DO >7 mg/L)', 'Evening (5:00 PM — dim light for Pikeperch)'],
        fr: ['Matin (07:30 — contrôle O₂ >7 mg/L)', 'Soir (17:00 — lumière tamisée pour sandre)'],
        es: ['Mañana (07:30 — verificar O₂ >7 mg/L)', 'Tarde (17:00 — luz tenue para lucioperca)'],
        de: ['Morgens (07:30 — O₂ >7 mg/L prüfen)', 'Abends (17:00 — gedimmt für Zander)'],
        zh: ['早晨 (07:30 — 核查溶氧>7 mg/L)', '傍晚 (17:00 — 梭鲈需遮光投喂)'],
      };
      return {
        feedingFrequency: 2,
        feedingTimes: times[lang] || times.en,
      };
    }
    const times: Record<Language, string[]> = {
      ar: ['الصباح (7:00)', 'الظهيرة (12:00)', 'المساء (17:00)'],
      en: ['Morning (7:00 AM)', 'Noon (12:00 PM)', 'Evening (5:00 PM)'],
      fr: ['Matin (07:00)', 'Midi (12:00)', 'Soir (17:00)'],
      es: ['Mañana (07:00)', 'Mediodía (12:00)', 'Tarde (17:00)'],
      de: ['Morgens (07:00)', 'Mittags (12:00)', 'Abends (17:00)'],
      zh: ['早晨 (07:00)', '中午 (12:00)', '傍晚 (17:00)'],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'broiler') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح (6:00)', 'الظهيرة (11:00)', 'العصر (15:00)', 'المساء (19:00)'],
      en: ['Morning (6:00 AM)', 'Midday (11:00 AM)', 'Afternoon (3:00 PM)', 'Evening (7:00 PM)'],
      fr: ['Matin (06:00)', 'Midi (11:00)', 'Après-midi (15:00)', 'Soir (19:00)'],
      es: ['Mañana (06:00)', 'Mediodía (11:00)', 'Tarde (15:00)', 'Noche (19:00)'],
      de: ['Morgens (06:00)', 'Vormittags (11:00)', 'Nachmittags (15:00)', 'Abends (19:00)'],
      zh: ['清晨 (06:00)', '上午 (11:00)', '下午 (15:00)', '傍晚 (19:00)'],
    };
    return {
      feedingFrequency: 4,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'swine') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح (7:00)', 'الظهيرة (12:30)', 'المساء (18:00)'],
      en: ['Morning (7:00 AM)', 'Midday (12:30 PM)', 'Evening (6:00 PM)'],
      fr: ['Matin (07:00)', 'Midi (12:30)', 'Soir (18:00)'],
      es: ['Mañana (07:00)', 'Mediodía (12:30)', 'Tarde (18:00)'],
      de: ['Morgens (07:00)', 'Mittags (12:30)', 'Abends (18:00)'],
      zh: ['早晨 (07:00)', '中午 (12:30)', '傍晚 (18:00)'],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'dairy_goat') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح مع الحلب (6:00)', 'الظهيرة (12:30)', 'المساء بعد الحلب (18:30)'],
      en: ['Morning Milking (6:00 AM)', 'Midday (12:30 PM)', 'Evening Milking (6:30 PM)'],
      fr: ['Matin à la traite (06:00)', 'Midi (12:30)', 'Soir après la traite (18:30)'],
      es: ['Mañana con el ordeño (06:00)', 'Mediodía (12:30)', 'Tarde tras el ordeño (18:30)'],
      de: ['Morgens beim Melken (06:00)', 'Mittags (12:30)', 'Abends nach dem Melken (18:30)'],
      zh: ['晨间挤奶配合饲喂 (06:00)', '中午加饲 (12:30)', '傍晚挤奶后饲喂 (18:30)'],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'camel') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح الباكر بعد الشروق (6:30)', 'العصر قبل الغروب (17:30)'],
      en: ['Early Morning (6:30 AM)', 'Late Afternoon / Sunset (5:30 PM)'],
      fr: ['Tôt le matin (06:30)', 'Fin d\'après-midi (17:30)'],
      es: ['Temprano en la mañana (06:30)', 'Tarde antes del anochecer (17:30)'],
      de: ['Frühmorgens nach Sonnenaufgang (06:30)', 'Spätnachmittags (17:30)'],
      zh: ['清晨日出后 (06:30)', '傍晚日落前 (17:30)'],
    };
    return {
      feedingFrequency: 2,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'dairy_cow') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح (5:00)', 'الظهيرة (12:00)', 'المساء (18:00)'],
      en: ['Morning (5:00 AM)', 'Noon (12:00 PM)', 'Evening (6:00 PM)'],
      fr: ['Matin (05:00)', 'Midi (12:00)', 'Soir (18:00)'],
      es: ['Mañana (05:00)', 'Mediodía (12:00)', 'Tarde (18:00)'],
      de: ['Morgens (05:00)', 'Mittags (12:00)', 'Abends (18:00)'],
      zh: ['清晨 (05:00)', '中午 (12:00)', '傍晚 (18:00)'],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'mushroom') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح: ترطيب وتهوية (07:00)', 'الظهيرة: فحص رطوبة 85-92% وCO₂ (13:00)', 'المساء: رذاذ مائي ناعم وإغلاق الإضاءة (19:00)'],
      en: ['Morning Misting & Fresh Air (7:00 AM)', 'Midday 85-92% RH & CO₂ Check (1:00 PM)', 'Evening Mist & Cycle Check (7:00 PM)'],
      fr: ['Matin : Brumisation & Aération (07:00)', 'Midi : Contrôle HR 85-92% & CO₂ (13:00)', 'Soir : Brouillard fin & Ventilation (19:00)'],
      es: ['Mañana: Nebulización y Aire (07:00)', 'Mediodía: Control HR 85-92% y CO₂ (13:00)', 'Tarde: Riego fino y Ventilación (19:00)'],
      de: ['Morgens: Sprühnebel & Frischluft (07:00)', 'Mittags: 85-92% LF & CO₂-Check (13:00)', 'Abends: Feinbefeuchtung (19:00)'],
      zh: ['清晨：喷雾保湿与换气 (07:00)', '午间：85-92%湿度与CO₂检测 (13:00)', '傍晚：微雾补湿巡检 (19:00)'],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'azolla') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح: قشط وحصاد 25-30% من الحوض (07:00)', 'المساء: فحص مستوى الماء 5-15 سم والتسميد الفوسفاتي (17:30)'],
      en: ['Morning Skim & 25-30% Biomass Harvest (7:00 AM)', 'Evening Water Depth (5-15 cm) & P-Nutrient Check (5:30 PM)'],
      fr: ['Matin : Récolte 25-30% de la biomasse (07:00)', 'Soir : Niveau d\'eau 5-15 cm & Apport P/SSP (17:30)'],
      es: ['Mañana: Cosecha diaria 25-30% (07:00)', 'Tarde: Nivel 5-15 cm y Control de Fósforo (17:30)'],
      de: ['Morgens: 25-30% Biomasse ernten (07:00)', 'Abends: Wasserstand 5-15 cm & P-Check (17:30)'],
      zh: ['清晨：打捞采收25-30%鲜萍 (07:00)', '傍晚：检查5-15厘米水深与磷肥营养液 (17:30)'],
    };
    return {
      feedingFrequency: 2,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'alfalfa') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح الباكر: ري وفحص رطوبة التربة قبل الحرارة (06:30)', 'المساء: فحص التسميد البوتاسي/الفوسفاتي والآفات (18:00)'],
      en: ['Early Morning Irrigation & Soil Moisture Check (6:30 AM)', 'Evening P-K Nutrient & Pest Inspection (6:00 PM)'],
      fr: ['Tôt le matin : Irrigation & Humidité du sol (06:30)', 'Soir : Suivi P-K & État sanitaire (18:00)'],
      es: ['Mañana temprano: Riego y Humedad del suelo (06:30)', 'Tarde: Revisión P-K y Plagas (18:00)'],
      de: ['Frühmorgens: Bewässerung & Bodenfeuchte (06:30)', 'Abends: P-K-Nährstoff- & Bestandskontrolle (18:00)'],
      zh: ['清晨：避高温灌溉与土壤墒情巡查 (06:30)', '傍晚：磷钾肥追施与病虫害监测 (18:00)'],
    };
    return {
      feedingFrequency: 2,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'snail') {
    const times: Record<Language, string[]> = {
      ar: ['المساء عند الغروب: توزيع العلف الكلسي + ترطيب 75-85% RH (18:30)'],
      en: ['Sunset Feeding & Misting to 75–85% RH (6:30 PM — Nocturnal peak)'],
      fr: ['Crépuscule : Distribution farine calcique + brumisation 75-85% HR (18:30)'],
      es: ['Atardecer: Reparto pienso cálcico + nebulización 75-85% HR (18:30)'],
      de: ['Sonnenuntergang: Kalkfutter-Gabe & Befeuchtung 75-85% LF (18:30)'],
      zh: ['傍晚日落投喂高钙精料并喷雾保湿 75-85% RH (18:30 夜间采食高峰)'],
    };
    return {
      feedingFrequency: 1,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'mariculture') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح: فحص الملوحة 20-40 ppt والتيار المائي وتدفق N-P (07:00)', 'المساء: تقييم امتصاص المغذيات IMTA وتنظيف الطحالب العالقة (17:30)'],
      en: ['Morning Salinity (20–40 ppt) & Water Circulation Check (7:00 AM)', 'Evening IMTA Nutrient Uptake & Epiphyte Inspection (5:30 PM)'],
      fr: ['Matin : Contrôle salinité (20-40 ppt) & brassage d\'eau (07:00)', 'Soir : Suivi absorption N-P en IMTA & nettoyage (17:30)'],
      es: ['Mañana: Control de salinidad (20-40 ppt) y flujo marino (07:00)', 'Tarde: Absorción de nutrientes IMTA y limpieza de epífitos (17:30)'],
      de: ['Morgens: Salinität (20-40 ppt) & Strömungskontrolle (07:00)', 'Abends: IMTA-Nährstoffaufnahme & Epiphyten-Check (17:30)'],
      zh: ['清晨：盐度(20-40 ppt)与水体流动换水监测 (07:00)', '傍晚：IMTA氮磷吸收监测与杂藻清理 (17:30)'],
    };
    return {
      feedingFrequency: 2,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'fruit_trees') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح الباكر: تسميد بالتنقيط HFLC وضبط الري ETc = ETo×Kc (06:00)', 'المساء: فحص الأوراق والرش الورقي Ca-B دون رياح (18:30)'],
      en: ['Early Morning HFLC Drip Fertigation & ETc Run (6:00 AM)', 'Calm Evening Foliar Ca/B & Canopy Moisture Check (6:30 PM)'],
      fr: ['Tôt le matin : Fertigation HFLC & pilotage ETc (06:00)', 'Soir sans vent : Pulvérisation foliaire Ca-B & suivi hydrique (18:30)'],
      es: ['Mañana temprano: Fertirrigación HFLC y riego ETc (06:00)', 'Tarde sin viento: Aplicación foliar Ca-B y control hídrico (18:30)'],
      de: ['Frühmorgens: HFLC-Tropffertigation & ETc-Bewässerung (06:00)', 'Windstiller Abend: Blattdüngung Ca-B & Kronenkontrolle (18:30)'],
      zh: ['清晨：HFLC水肥一体化滴灌与ETc精准补水 (06:00)', '傍晚无风：叶面钙硼喷施及树冠墒情检查 (18:30)'],
    };
    return {
      feedingFrequency: 2,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'spirulina') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح الباكر: حصاد 25-30% على شاش 35µm وتعويض الأملاح pH 9.8 (07:30)', 'بعد الظهيرة: فحص حرارة 30-35°م ودوران البدالات ومنع التكتل (15:00)'],
      en: ['Early Morning 25–30% Harvest (35 µm) & Nutrient Salt Replenishment (7:30 AM)', 'Afternoon Temp (30–35°C), pH (9.5–10.5) & Paddlewheel Flow Check (3:00 PM)'],
      fr: ['Tôt le matin : Récolte 25-30% (35 µm) & rééquilibrage sels Zarrouk (07:30)', 'Après-midi : Contrôle 30-35°C, pH 9,5-10,5 & agitation (15:00)'],
      es: ['Mañana temprano: Cosecha 25-30% (35 µm) y reposición de sales (07:30)', 'Tarde: Control 30-35°C, pH 9.5-10.5 y agitación uniforme (15:00)'],
      de: ['Frühmorgens: 25-30% Ernte (35 µm) & Nährsalz-Nachdosierung (07:30)', 'Nachmittags: 30-35°C, pH 9,5-10,5 & Schaufelrad-Strömung (15:00)'],
      zh: ['清晨：35µm网筛采收25-30%藻泥并按比例补加培养基盐分 (07:30)', '午后：检测水温30-35°C、pH 9.5-10.5及推水轮均匀循环 (15:00)'],
    };
    return {
      feedingFrequency: 2,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'hydroponics') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح: فحص pH (5.5-6.2) وEC (1.5-2.5) ودورات الرش/التنقيط (07:00)', 'الظهيرة: دورة ري/رذاذ قصيرة وتهوية لمنع التعفن (13:00)', 'المساء: قياس الأكسجين الذائب (>6.5 ملغ/ل) وتصريف المياه الزائدة (19:00)'],
      en: ['Morning pH (5.5–6.2), EC (1.5–2.5 mS/cm) & Mist Cycle (7:00 AM)', 'Midday Short Irrigation Pulse & Airflow Check (1:00 PM)', 'Evening Dissolved Oxygen (>6.5 mg/L) & Drain Verification (7:00 PM)'],
      fr: ['Matin : Contrôle pH (5,5-6,2), EC (1,5-2,5) & brumisation (07:00)', 'Midi : Impulsion courte & ventilation anti-moisissure (13:00)', 'Soir : Vérification O₂ (>6,5 mg/L) & drainage complet (19:00)'],
      es: ['Mañana: Control pH (5.5-6.2), CE (1.5-2.5) y nebulización (07:00)', 'Mediodía: Pulso corto de riego y ventilación activa (13:00)', 'Tarde: Medición O₂ disuelto (>6.5 mg/L) y drenaje limpio (19:00)'],
      de: ['Morgens: pH (5,5-6,2), EC (1,5-2,5) & Sprühzyklus prüfen (07:00)', 'Mittags: Kurzer Bewässerungsimpuls & Umluftcheck (13:00)', 'Abends: Gelöster Sauerstoff (>6,5 mg/L) & Ablaufkontrolle (19:00)'],
      zh: ['清晨：检测pH(5.5-6.2)、EC(1.5-2.5)并开启首轮循环雾化 (07:00)', '午间：短脉冲补液与风机换气防霉菌巡检 (13:00)', '傍晚：溶氧(>6.5 mg/L)复核与回水排空检查 (19:00)'],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'bsf_insects') {
    const times: Record<Language, string[]> = {
      ar: ['الصباح: توزيع ركيزة غذائية رطبة 65% وفحص تهوية الصناديق (08:00)', 'المساء: فحص الحرارة (27-30°م) وتقليب الطبقة العليا دون سوائل زائدة (18:00)'],
      en: ['Morning 65%-Moisture Substrate Feeding & Crate Airflow Check (8:00 AM)', 'Evening Temperature (27–30°C) & Surface Moisture Inspection (6:00 PM)'],
      fr: ['Matin : Distribution substrat à 65% d\'humidité & aération caisses (08:00)', 'Soir : Contrôle thermique (27-30°C) & humidité de surface (18:00)'],
      es: ['Mañana: Alimentación con sustrato al 65% humedad y aireación (08:00)', 'Tarde: Control térmico (27-30°C) y drenaje sin encharcamiento (18:00)'],
      de: ['Morgens: Substratgabe bei 65% Feuchte & Kistenbelüftung (08:00)', 'Abends: Temperatur- (27-30°C) & Oberflächenfeuchtecheck (18:00)'],
      zh: ['上午：投喂65%含水率均衡底物并巡检虫箱通风 (08:00)', '傍晚：核查温度(27-30°C)与表层干湿度防积水厌氧 (18:00)'],
    };
    return {
      feedingFrequency: 2,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'vermicompost') {
    const times: Record<Language, string[]> = {
      ar: ['المساء: إضافة دفعة رقيقة من المخلفات (بعد استهلاك 80%) وترطيب 75% (18:00)'],
      en: ['Evening Thin-Layer Organic Feeding (after 80% consumption) & 75% Misting (6:00 PM)'],
      fr: ['Soir : Apport en couche mince (après 80% de consommation) & humidification 75% (18:00)'],
      es: ['Tarde: Alimentación en capa fina (tras 80% consumo) y riego al 75% (18:00)'],
      de: ['Abends: Dünne Futterzugabe (nach 80% Verzehr) & 75% Befeuchtung (18:00)'],
      zh: ['傍晚：待旧料消化80%后薄层投喂碳氮混合料并喷水维持75%湿度 (18:00)'],
    };
    return {
      feedingFrequency: 1,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'cheese_making') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: بسترة الحليب 63°م/30د وتبريده لـ 35°م وإضافة CaCl₂ والبادئ (08:00)',
        'المرحلة 2: إضافة المنفحة وتقطيع الخثرة مكعبات وتصفية الشرش (09:30)',
        'المرحلة 3: التمليح والكبس أو التمديد بالماء الساخن 80°م والتعبئة/التعتيق (11:30)',
      ],
      en: [
        'Stage 1: Pasteurize (63°C/30m), cool to 35°C & add CaCl₂ + culture (8:00 AM)',
        'Stage 2: Rennet set (40m), cut curd cubes & drain sweet whey (9:30 AM)',
        'Stage 3: Salt/brine, press or hot-stretch (80°C Mozzarella) & cave-age (11:30 AM)',
      ],
      fr: [
        'Étape 1 : Pasteurisation 63°C/30min, refroidissement 35°C, CaCl₂ & ferments (08:00)',
        'Étape 2 : Emprésurage, décaillage en cubes & égouttage du lactosérum (09:30)',
        'Étape 3 : Salage, pressage ou filage à 80°C et mise en affinage (11:30)',
      ],
      es: [
        'Fase 1: Pasteurizar 63°C/30m, templar a 35°C y añadir CaCl₂ + fermento (08:00)',
        'Fase 2: Cuajar, cortar la cuajada en cubos y desuerar suavemente (09:30)',
        'Fase 3: Salado, prensado o hilado en agua a 80°C y cámara de maduración (11:30)',
      ],
      de: [
        'Phase 1: Pasteurisieren (63°C/30m), auf 35°C kühlen, CaCl₂ & Kultur (08:00)',
        'Phase 2: Einlaben, Bruch schneiden & Molke ablaufen lassen (09:30)',
        'Phase 3: Salzen, Pressen oder Brühen (80°C) & Reifekeller (11:30)',
      ],
      zh: [
        '阶段1：63°C巴氏杀菌30分钟后降温至35°C，添加氯化钙与发酵剂 (08:00)',
        '阶段2：加入凝乳酶静置凝固、切块并缓缓排出甜乳清 (09:30)',
        '阶段3：干盐/盐水浸渍、压榨定型或80°C热水拉伸并入窖成熟 (11:30)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'olive_oil') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: فرز وغسل الزيتون وجرشه خلال <24 ساعة من القطف (07:30)',
        'المرحلة 2: العجن البارد ≤27°م لمدة 25–35 دقيقة ثم الفرز بالطرد المركزي (09:00)',
        'المرحلة 3: فصل الماء والزيت وحفظه في خزانات ستانلس معتمة + تجميع الجفت (11:00)',
      ],
      en: [
        'Stage 1: Leaf removal, cold wash & hammer-crushing within 24h of harvest (7:30 AM)',
        'Stage 2: Cold malaxation ≤27°C (25–35 min) & decanter oil separation (9:00 AM)',
        'Stage 3: Vertical centrifuge polishing, dark stainless storage & pomace recovery (11:00 AM)',
      ],
      fr: [
        'Étape 1 : Effeuillage, lavage à froid et broyage sous 24h post-récolte (07:30)',
        'Étape 2 : Malaxage à froid ≤27°C (25–35 min) et décantation centrifuge (09:00)',
        'Étape 3 : Stockage en cuve inox à l\'abri de l\'air & récupération des grignons (11:00)',
      ],
      es: [
        'Fase 1: Deshojado, lavado en frío y molienda antes de 24h de recolección (07:30)',
        'Fase 2: Batido en frío ≤27°C (25–35 min) y separación en decánter (09:00)',
        'Fase 3: Decantación limpia en inox opaco y aprovechamiento del orujo (11:00)',
      ],
      de: [
        'Phase 1: Entlaubung, Kaltwäsche & Mahlung binnen 24 Std. nach Ernte (07:30)',
        'Phase 2: Kaltkneten ≤27°C (25–35 Min.) & Dekanter-Trennung (09:00)',
        'Phase 3: Lichtgeschützte Edelstahllagerung & Trester-Futtergewinnung (11:00)',
      ],
      zh: [
        '阶段1：采摘24小时内去叶冷水清洗并粉碎鲜果 (07:30)',
        '阶段2：≤27°C冷揉搓25–35分钟后经离心机油水渣分离 (09:00)',
        '阶段3：深色不锈钢罐避光氮封储存及橄榄油渣饲料化回收 (11:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'dairy_butter_ghee') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: فرز القشدة وتبريدها 12 ساعة عند 6–8°م لتصلب الدهون (07:00)',
        'المرحلة 2: الخضّ عند 11–13°م حتى تكتل الزبدة وغسلها بماء بارد معقم (09:00)',
        'المرحلة 3: عجن الزبدة أو تصفية السمن الحر عند 105–110°م وتعبئة الرايب (11:00)',
      ],
      en: [
        'Stage 1: Separate cream & age 12h at 6–8°C for fat crystallization (7:00 AM)',
        'Stage 2: Churn at 11–13°C until butter grains form & wash with chilled water (9:00 AM)',
        'Stage 3: Knead salted butter or render clarified ghee (105–110°C) & chill buttermilk (11:00 AM)',
      ],
      fr: [
        'Étape 1 : Écrémage et maturation 12h à 6–8°C (07:00)',
        'Étape 2 : Barattage à 11–13°C & lavage à l\'eau glacée pure (09:00)',
        'Étape 3 : Malaxage du beurre ou clarification du smen à 105–110°C (11:00)',
      ],
      es: [
        'Fase 1: Desnatado y maduración en frío 12h a 6–8°C (07:00)',
        'Fase 2: Batido a 11–13°C hasta formar grano de mantequilla y lavado frío (09:00)',
        'Fase 3: Amasado o clarificado a ghee (105–110°C) y envasado hermético (11:00)',
      ],
      de: [
        'Phase 1: Rahmabtrennung und 12 Std. Kühlreifung bei 6–8°C (07:00)',
        'Phase 2: Buttern bei 11–13°C & Auswaschen mit Eiswasser (09:00)',
        'Phase 3: Butterkneten oder Klären zu Butterschmalz bei 105–110°C (11:00)',
      ],
      zh: [
        '阶段1：分离稀奶油并在6–8°C下低温熟成结晶12小时 (07:00)',
        '阶段2：11–13°C搅打至黄油粒凝结并经冰水淘洗去酪乳 (09:00)',
        '阶段3：揉捏成形或105–110°C熬制澄清无水酥油并罐装封存 (11:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'essential_oils') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: قطف صباحي بعد جفاف الندى وتذبيل 18 ساعة بالظل وتعبئة المقطر (07:00)',
        'المرحلة 2: تقطير بخاري 90–120 دقيقة مع ضبط ماء التبريد على 20–25°م (09:00)',
        'المرحلة 3: فصل الزيت العطري في الفلورنسي وتعبئة ماء الزهر في زجاج داكن (12:00)',
      ],
      en: [
        'Stage 1: Morning harvest after dew evaporates, shade-wilt & pack still cleanly (7:00 AM)',
        'Stage 2: Steam distillation (90–120 min) keeping condenser outlet at 20–25°C (9:00 AM)',
        'Stage 3: Florentine separator decanting & amber glass bottling of oil + hydrosol (12:00 PM)',
      ],
      fr: [
        'Étape 1 : Récolte matinale sans rosée, pré-fanage & chargement homogène de l\'alambic (07:00)',
        'Étape 2 : Distillation vapeur 90–120 min avec condenseur réglé à 20–25°C (09:00)',
        'Étape 3 : Décantation en essencier florentin & flaconnage verre ambré (12:00)',
      ],
      es: [
        'Fase 1: Cosecha matinal tras secar rocío, oreo y carga uniforme del alambique (07:00)',
        'Fase 2: Destilación al vapor 90–120 min con condensador a 20–25°C (09:00)',
        'Fase 3: Separación en vaso florentino y envasado en vidrio ámbar (12:00)',
      ],
      de: [
        'Phase 1: Morgenernte nach Abtrocknung, Anwelken & gleichmäßiges Befüllen der Blase (07:00)',
        'Phase 2: Wasserdampfdestillation (90–120 Min.) bei 20–25°C Kühlwassertemp. (09:00)',
        'Phase 3: Trennung im Florentiner Gefäß & Braunglas-Abfüllung (12:00)',
      ],
      zh: [
        '阶段1：露水散去后清晨采收并阴干萎凋18小时，均匀装入蒸馏锅 (07:00)',
        '阶段2：蒸汽蒸馏90–120分钟并保持冷凝水温度20–25°C (09:00)',
        '阶段3：佛罗伦萨油水分离瓶提取精油，纯露与精油避光棕色瓶灌装 (12:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'agro_preserves') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: الفرز والغسل والغمر بمحلول حامض الليمون 1% أو المحلول الملحي 8–10% (07:30)',
        'المرحلة 2: التجفيف الشمسي المحمي 45–58°م أو الطهي حتى 65° بريكس (10:00)',
        'المرحلة 3: فحص الرطوبة (<14%) أو التعقيم الحراري بالمرطبانات الزجاجية المعكوسة (16:00)',
      ],
      en: [
        'Stage 1: Sort, wash & pre-treat (1% citric acid, pectin or 8–10% sea-salt brine) (7:30 AM)',
        'Stage 2: Protected solar dehydration (45–58°C) or cook down to 65° Brix (10:00 AM)',
        'Stage 3: Verify final <14% moisture or hot-fill vacuum seal sterilized glass jars (4:00 PM)',
      ],
      fr: [
        'Étape 1 : Triage, lavage et prétraitement (acide citrique 1% ou saumure 8–10%) (07:30)',
        'Étape 2 : Séchage solaire ventilé (45–58°C) ou cuisson à 65° Brix (10:00)',
        'Étape 3 : Contrôle humidité (<14%) ou mise en bocaux stérilisés à chaud (16:00)',
      ],
      es: [
        'Fase 1: Selección, lavado y pretratamiento (ácido cítrico 1% o salmuera 8–10%) (07:30)',
        'Fase 2: Secado solar protegido (45–58°C) o concentración a 65° Brix (10:00)',
        'Fase 3: Verificación humedad <14% o envasado hermético esterilizado (16:00)',
      ],
      de: [
        'Phase 1: Sortieren, Waschen & Vorbehandeln (1% Zitronensäure oder 8–10% Salzlake) (07:30)',
        'Phase 2: Geschützte Solartrocknung (45–58°C) oder Einkochen auf 65° Brix (10:00)',
        'Phase 3: Restfeuchte <14% prüfen bzw. sterile Heißabfüllung in Gläser (16:00)',
      ],
      zh: [
        '阶段1：挑选清洗并以1%柠檬酸护色或8–10%海盐水预处理 (07:30)',
        '阶段2：防虫太阳能风干(45–58°C)或熬煮浓缩至65°Brix糖度 (10:00)',
        '阶段3：核验终水分<14%防霉，或玻璃罐高温真空灭菌灌装 (16:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'feed_pelleting') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: جرش الحبوب (2–4 مم) والخلط المتجانس وإضافة البريمكس والزيت (07:30)',
        'المرحلة 2: التبخير عند 78–82°م (17% رطوبة) والكبس عبر القالب الفولاذي (09:30)',
        'المرحلة 3: التبريد السريع للمحببات إلى +5°م فوق حرارة الجو وغربلة الفتات (11:30)',
      ],
      en: [
        'Stage 1: Hammer-mill grinding (2–4 mm), uniform batch mixing & premix dosing (7:30 AM)',
        'Stage 2: Steam conditioning at 78–82°C (17% moisture) & high-pressure die pelleting (9:30 AM)',
        'Stage 3: Counter-flow cooling to ≤ambient+5°C, fines screening & breathable bagging (11:30 AM)',
      ],
      fr: [
        'Étape 1 : Broyage (2–4 mm), mélange homogène & dosage des prémix minéraux (07:30)',
        'Étape 2 : Conditionnement vapeur 78–82°C (17% HR) & pressage en filière (09:30)',
        'Étape 3 : Refroidissement contre-courant ≤ambiante+5°C, tamisage & ensachage (11:30)',
      ],
      es: [
        'Fase 1: Molienda (2–4 mm), mezclado uniforme y dosificación de premezcla (07:30)',
        'Fase 2: Acondicionamiento al vapor 78–82°C (17% humedad) y peletizado en matriz (09:30)',
        'Fase 3: Enfriado rápido a ≤ambiente+5°C, cribado de finos y ensacado (11:30)',
      ],
      de: [
        'Phase 1: Vermahlung (2–4 mm), homogenes Mischen & Prämix-Dosierung (07:30)',
        'Phase 2: Dampfkonditionierung bei 78–82°C (17% Feuchte) & Matrizenpressung (09:30)',
        'Phase 3: Gegenstromkühlung auf ≤Raumtemp.+5°C, Absiebung & Absackung (11:30)',
      ],
      zh: [
        '阶段1：粉碎谷物(2–4mm)并均匀混合预混料与油脂 (07:30)',
        '阶段2：78–82°C蒸汽调质(17%含水)经钢模高压压制成粒 (09:30)',
        '阶段3：逆流风机冷却至室温+5°C以内并过筛打包 (11:30)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'bee_products') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: الجني النظيف (تجميد العكبر / تطعيم 72 ساعة للملكات / مصائد اللقاح) (07:00)',
        'المرحلة 2: النقع الدوائي للعكبر أو التجفيف اللطيف ≤40°م للقاح والتبريد 0–4°م (10:00)',
        'المرحلة 3: الترشيح البارد والتعبئة في زجاج داكن معقم بعيداً عن الضوء (15:00)',
      ],
      en: [
        'Stage 1: Clean harvest (freeze propolis traps / 72h queen grafting / morning pollen traps) (7:00 AM)',
        'Stage 2: Cold tincture maceration, ≤40°C enzyme-safe drying or 0–4°C chilling (10:00 AM)',
        'Stage 3: Fine filtration & airtight dark amber glass bottling shielded from UV light (3:00 PM)',
      ],
      fr: [
        'Étape 1 : Récolte propre (congélation propolis / prélèvement 72h gelée royale / trappes à pollen) (07:00)',
        'Étape 2 : Macération hydro-alcoolique, séchage doux ≤40°C ou mise au froid 0–4°C (10:00)',
        'Étape 3 : Filtration fine & mise en flacons verre ambré hermétiques à l\'abri de la lumière (15:00)',
      ],
      es: [
        'Fase 1: Cosecha limpia (mallas congeladas de propóleo / extracción 72h jalea real / trampas polen) (07:00)',
        'Fase 2: Maceración hidroalcohólica, secado suave ≤40°C o cadena fría 0–4°C (10:00)',
        'Fase 3: Filtrado fino y envasado en vidrio ámbar oscuro hermético (15:00)',
      ],
      de: [
        'Phase 1: Saubere Ernte (Propolisgitter einfrieren / 72h Gelée-Ernte / Pollenfallen) (07:00)',
        'Phase 2: Kaltextraktion, schonende Trocknung ≤40°C oder sofortige Kühlung 0–4°C (10:00)',
        'Phase 3: Feinfiltration & lichtgeschützte Abfüllung in dunkles Braunglas (15:00)',
      ],
      zh: [
        '阶段1：洁净采收(冷冻刮取蜂胶/移虫72h取王浆/清晨花粉器收集) (07:00)',
        '阶段2：避光乙醇浸提、≤40°C保酶烘干或立即入0–4°C冷链储藏 (10:00)',
        '阶段3：冷滤除蜡并密封灌装于避光棕色玻璃瓶中 (15:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'date_palm_processing') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: الفرز والغسل بالرشاشات ونزع النوى وتجفيفها لطحنها كعلف طاقة (07:30)',
        'المرحلة 2: الاستخلاص المائي ≤75°م والترشيح الدقيق أو التخمير الكحولي عند 26°م (10:30)',
        'المرحلة 3: التركيز حتى 72° بريكس للدبس أو التخمير الخلي حتى 5–6% حموضة والتعبئة (15:30)',
      ],
      en: [
        'Stage 1: Wash, sort & pit dates (dry leftover pits for high-energy cattle/sheep meal) (7:30 AM)',
        'Stage 2: Gentle 70–75°C aqueous extraction & cloth filtration or 26°C alcoholic ferment (10:30 AM)',
        'Stage 3: Concentrate Dibs to 72° Brix or complete Acetobacter phase to 5–6% natural vinegar (3:30 PM)',
      ],
      fr: [
        'Étape 1 : Lavage, triage & dénoyautage (récupération des noyaux pour aliment bétail) (07:30)',
        'Étape 2 : Extraction douce à 70–75°C & filtration ou fermentation alcoolique à 26°C (10:30)',
        'Étape 3 : Concentration du sirop à 72° Brix ou acétification naturelle à 5–6% d\'acidité (15:30)',
      ],
      es: [
        'Fase 1: Lavado, selección y deshuesado (reciclado de huesos para harina ganadera) (07:30)',
        'Fase 2: Extracción acuosa suave 70–75°C y filtrado o fermentación alcohólica a 26°C (10:30)',
        'Fase 3: Concentración a 72° Brix para sirope o fermentación acética al 5–6% acidez (15:30)',
      ],
      de: [
        'Phase 1: Waschen, Sortieren & Entsteinen (Kerne trocknen für Energiemehl-Futter) (07:30)',
        'Phase 2: Schonende Extraktion bei 70–75°C & Filtration oder Gärung bei 26°C (10:30)',
        'Phase 3: Einkochen auf 72° Brix Sirup oder Essigsäuregärung auf 5–6% Säuregehalt (15:30)',
      ],
      zh: [
        '阶段1：清洗分级与去核（椰枣核烘干粉碎回收做牛羊饲料） (07:30)',
        '阶段2：70–75°C温水提糖精密过滤，或26°C接种酵母发酵 (10:30)',
        '阶段3：浓缩至72°Brix椰枣蜜，或有氧醋化达5–6%天然酸度封装 (15:30)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'botanical_perfumery') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: وزن القاعدة ← القلب ← المقدمة بدقة الميزان 0.01 جم ومزجها بالمثبت (08:00)',
        'المرحلة 2: التخفيف بالكحول العطري 96° أو الجوجوبا والتعتيق المظلم 14–28 يوماً على 14°م (12:00)',
        'المرحلة 3: التبريد 48 ساعة عند 0–4°م (Winterization) والترشيح النهائي والتعبئة الفاخرة (16:00)',
      ],
      en: [
        'Stage 1: Precision weigh Base → Heart → Top notes (0.01 g scale) & homogenize concentrate (8:00 AM)',
        'Stage 2: Dilute in 96° ethanol/jojoba & age in sealed dark glass 14–28 days at 12–16°C (12:00 PM)',
        'Stage 3: Chill 48h at 0–4°C (winterization), paper-filter waxes crystal-clear & bottle (4:00 PM)',
      ],
      fr: [
        'Étape 1 : Pesée précise (0,01 g) Fond → Cœur → Tête & homogénéisation du concentré (08:00)',
        'Étape 2 : Dilution dans l\'alcool 96°/jojoba & macération à l\'obscurité 14–28j à 12–16°C (12:00)',
        'Étape 3 : Glaçage 48h à 0–4°C, filtration cristalline à froid & flaconnage serti (16:00)',
      ],
      es: [
        'Fase 1: Pesaje preciso (0.01 g) Fondo → Corazón → Salida y homogeneizado del concentrado (08:00)',
        'Fase 2: Dilución en alcohol 96°/jojoba y maceración oscura 14–28 días a 12–16°C (12:00)',
        'Fase 3: Enfriado 48h a 0–4°C, filtrado en frío cristalino y envasado sellado (16:00)',
      ],
      de: [
        'Phase 1: Präzisionswaage (0,01 g) Basis → Herz → Kopfnote exakt abwiegen & reifen lassen (08:00)',
        'Phase 2: Verdünnung in 96°-Ethanol/Jojoba & Dunkelmazeration 14–28 Tage bei 12–16°C (12:00)',
        'Phase 3: 48 Std. Kaltlagerung bei 0–4°C, klare Feinfiltration & Abfüllung (16:00)',
      ],
      zh: [
        '阶段1：0.01克高精度秤按 后调→中调→前调 顺序融合香精基底 (08:00)',
        '阶段2：兑入96°脱臭乙醇或荷荷巴油，避光12–16°C静置熟化14–28天 (12:00)',
        '阶段3：0–4°C冷冻析蜡48小时，精密过滤至透亮并压口封瓶 (16:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'natural_soap_cosmetics') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: إذابة الصودا الكاوية في الماء/الحليب المجمد والتبريد حتى 40°م (08:00)',
        'المرحلة 2: المزج بالخلاط (Trace) وإضافة الزيوت العطرية والصب في القوالب 24 ساعة (09:30)',
        'المرحلة 3: التقطيع والتعتيق الهوائي في الظل 4–6 أسابيع قبل التغليف (11:00)',
      ],
      en: [
        'Stage 1: Dissolve lye cleanly into chilled water/frozen milk & equilibrate at 38–42°C (8:00 AM)',
        'Stage 2: Stick-blend to light Trace, fold botanical essential oils & insulate molds 24h (9:30 AM)',
        'Stage 3: Wire-cut bars cleanly & rack-cure in cool dry airflow for 4–6 weeks (11:00 AM)',
      ],
      fr: [
        'Étape 1 : Dissoudre la soude dans l\'eau/lait glacé & stabiliser vers 38–42°C (08:00)',
        'Étape 2 : Mixer jusqu\'à la Trace, parfumer aux huiles essentielles & mouler 24h (09:30)',
        'Étape 3 : Découper et faire sécher en cure aérée à l\'ombre 4–6 semaines (11:00)',
      ],
      es: [
        'Fase 1: Disolver sosa en agua/leche helada y equilibrar a 38–42°C (08:00)',
        'Fase 2: Batir hasta traza ligera, añadir esencias y enmoldar 24h aislado (09:30)',
        'Fase 3: Cortar pastillas y curar con ventilación seca durante 4–6 semanas (11:00)',
      ],
      de: [
        'Phase 1: Lauge in Eiswasser/Milch lösen & auf 38–42°C abkühlen (08:00)',
        'Phase 2: Bis zum Trace pürieren, Duftöle unterrühren & 24h in der Form gelen (09:30)',
        'Phase 3: In Stücke schneiden und 4–6 Wochen luftig trocken reifen lassen (11:00)',
      ],
      zh: [
        '阶段1：碱液溶于冰水/冻羊奶中静置降温至38–42°C平衡 (08:00)',
        '阶段2：打至轻Trace浓稠态，拌入植物精油入模保温皂化24小时 (09:30)',
        '阶段3：脱模切块后于阴凉通风处晾置熟化4–6周降碱至温和 (11:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'cold_oil_seeds') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: تنظيف البذور وغربلتها من الشوائب وضبط رطوبتها عند 6–7% (07:30)',
        'المرحلة 2: العصر الحلزوني على البارد ≤42°م وفصل الكسبة الغنية بالبروتين (09:30)',
        'المرحلة 3: الترقيد 72 ساعة والترشيح عبر القماش الدقيق في زجاج داكن (14:00)',
      ],
      en: [
        'Stage 1: Sieve foreign grit/stones & verify optimal 6–7% seed moisture (7:30 AM)',
        'Stage 2: Slow-RPM cold screw expelling ≤42°C & collect protein feed presscake (9:30 AM)',
        'Stage 3: Gravity settle 72h, multi-layer cloth filter & bottle into dark glass (2:00 PM)',
      ],
      fr: [
        'Étape 1 : Triage, dépoussiérage & contrôle d\'humidité optimale 6–7% des graines (07:30)',
        'Étape 2 : Extraction lente à froid ≤42°C & collecte du tourteau fourrager (09:30)',
        'Étape 3 : Décantation naturelle 72h, filtration fine & flaconnage teinté (14:00)',
      ],
      es: [
        'Fase 1: Cribado de impurezas y verificación de humedad óptima 6–7% (07:30)',
        'Fase 2: Prensado mecánico lento ≤42°C y recogida de torta proteica (09:30)',
        'Fase 3: Decantado 72h, filtrado fino por lienzo y envasado oscuro (14:00)',
      ],
      de: [
        'Phase 1: Saatgut reinigen & auf 6–7% optimale Pressfeuchte prüfen (07:30)',
        'Phase 2: Schonende Kaltpressung ≤42°C & Eiweißkuchen auffangen (09:30)',
        'Phase 3: 72 Std. absetzen lassen, feinfiltrieren & lichtgeschützt abfüllen (14:00)',
      ],
      zh: [
        '阶段1：过筛除石沙杂质并确认6–7%最佳冷榨含水率 (07:30)',
        '阶段2：≤42°C低转速螺旋冷榨出油并同步收集高蛋白饲料油粕 (09:30)',
        '阶段3：静置沉降72小时、多层精细过滤后避光深色瓶灌装 (14:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'biogas_biofertilizer') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1: تذويب الروث بالماء (1:1 أبقار أو 1:2 دواجن) وإزالة الرمل والقش الطويل (08:00)',
        'المرحلة 2: تغذية مدخل الهاضم اللاهوائي ومراقبة ضغط كيس الغاز وحرارة 37°م (12:00)',
        'المرحلة 3: سحب السماد السائل الخارج وتصفيته لشبكة التسميد بالتنقيط (17:00)',
      ],
      en: [
        'Stage 1: Blend fresh manure slurry with water (1:1 cattle or 1:2 poultry) & screen grit (8:00 AM)',
        'Stage 2: Feed digester inlet cleanly, verify 35–37°C warmth & check gas dome pressure (12:00 PM)',
        'Stage 3: Collect displaced liquid NPK digestate from outlet & filter for drip irrigation (5:00 PM)',
      ],
      fr: [
        'Étape 1 : Diluer le fumier frais (1:1 bovin ou 1:2 volaille) et tamiser cailloux/sables (08:00)',
        'Étape 2 : Alimenter le digesteur, vérifier la température 35–37°C & la pression du biogaz (12:00)',
        'Étape 3 : Récupérer le digestat liquide en sortie & filtrer pour l\'irrigation des cultures (17:00)',
      ],
      es: [
        'Fase 1: Mezclar estiércol fresco con agua (1:1 vacuno o 1:2 aves) libre de arena (08:00)',
        'Fase 2: Cargar entrada del biodigestor, revisar 35–37°C y presión del gasómetro (12:00)',
        'Fase 3: Recolectar biol líquido NPK de salida y filtrar para fertirriego (17:00)',
      ],
      de: [
        'Phase 1: Frischmist mit Wasser anrühren (1:1 Rind / 1:2 Geflügel) & Steine aussieben (08:00)',
        'Phase 2: Fermenter beschicken, 35–37°C Prozesstemp. & Gasdruck prüfen (12:00)',
        'Phase 3: Flüssiggärrest entnehmen & als NPK-Dünger für Kulturen filtern (17:00)',
      ],
      zh: [
        '阶段1：鲜粪按比例混水调浆(牛1:1/鸡1:2)并沉沙滤去长草石块 (08:00)',
        '阶段2：定时推料进沼气池并监测35–37°C发酵温度与贮气柜压力 (12:00)',
        '阶段3：出料口收集高肥效NPK沼液，过滤后接入作物滴灌管线 (17:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'poultry_hatchery') {
    const times: Record<Language, string[]> = {
      ar: [
        'الفحص الصباحي: معايرة الحرارة (37.7°م ← 37.2°م بالفقس) والرطوبة وتفقد خزان الماء (08:00)',
        'المتابعة النهارية: تقليب البيض آلياً كل ساعتين + تبريد 15 دقيقة للبط والرومي بعد اليوم 10 (14:00)',
        'الفحص المسائي: فحص التلقيح بالضوء (Candling اليوم 7) ونقل الفقس لمرحلة Lockdown (20:00)',
      ],
      en: [
        'Morning Check: Verify 37.7°C (37.2°C hatch), humidity reservoir & clean airflow vents (8:00 AM)',
        'Midday Run: Auto-turn every 2h + 15-min cool/mist cycle for duck/turkey Days 10–25 (2:00 PM)',
        'Evening Check: Candle eggs (Day 7/14) & prepare Lockdown non-turning hatcher mesh (8:00 PM)',
      ],
      fr: [
        'Contrôle Matin : Vérifier 37,7°C (37,2°C éclosion), réserve d\'eau et ventilation (08:00)',
        'Suivi Midi : Retournement auto 2h + refroidissement/brumisage palmipèdes dès J10 (14:00)',
        'Contrôle Soir : Mirage lumineux (J7/J14) & passage en éclosoir sans retournement (20:00)',
      ],
      es: [
        'Revisión Mañana: Verificar 37.7°C (37.2°C eclosión), agua de humedad y ventilación (08:00)',
        'Mediodía: Volteo automático cada 2h + enfriado/rociado en pato/pavo desde Día 10 (14:00)',
        'Noche: Ovoscopía (Día 7/14) y preparación de nacedora sin volteo en Lockdown (20:00)',
      ],
      de: [
        'Morgenkontrolle: 37,7°C (37,2°C Schlupf), Wasserstand & Frischluftklappen prüfen (08:00)',
        'Mittagsroutine: Autom. Wenden alle 2h + 15-Min.-Kühlung bei Enten/Puten ab Tag 10 (14:00)',
        'Abendkontrolle: Schieren (Tag 7/14) & Umlegen auf die Schlupfhorde ohne Wenden (20:00)',
      ],
      zh: [
        '早班巡检：核对温度37.7°C(出雏37.2°C)、加湿水槽水位及通风换气口 (08:00)',
        '午间运行：确认每2小时翻蛋正常；鸭鹅蛋第10天起执行15分钟凉蛋喷水 (14:00)',
        '晚间检查：第7/14天照蛋挑出死胚无精蛋，满期及时落盘停翻进入Lockdown出雏 (20:00)',
      ],
    };
    return {
      feedingFrequency: 3,
      feedingTimes: times[lang] || times.en,
    };
  }

  if (species.id === 'hydraulic_ram_pump') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (التركيب): مدّ أنبوب الدفع الحديدي مستقيماً مائلاً (4–6× السقوط) مع مصفاة عند الساقية لمنع الأوراق',
        'المرحلة 2 (التشغيل): ضغط صمام الكبس يدوياً 3–5 مرات حتى تنتظم ضربات المطرقة المائية ويتشبع خزان الهواء',
        'المرحلة 3 (الصيانة الأسبوعية): تفريغ وتجديد وسادة الهواء بغرفة الضغط وفحص جلبة صمام النحاس من الرمل',
      ],
      en: [
        'Phase 1 (Install): Lay rigid steel drive pipe straight & sloped (4–6× drop H1) with leaf/gravel intake screen',
        'Phase 2 (Prime): Pump impulse valve manually 3–5 strokes until rhythmic hammering fills delivery riser cleanly',
        'Phase 3 (Weekly Care): Confirm brass snifter hole replenishes 2/3 air cushion in pressure tank & flush grit screen',
      ],
      fr: [
        'Phase 1 (Pose) : Poser le tuyau d\'acier droit et rigide (4–6× chute H1) avec crépine d\'entrée propre',
        'Phase 2 (Amorçage) : Actionner manuellement le clapet de choc 3–5 fois pour lancer le battement continu',
        'Phase 3 (Entretien) : Purger les sables et vérifier le coussin d\'air (2/3) dans la cloche de pression',
      ],
      es: [
        'Fase 1 (Montaje): Tender tubería rígida de acero (4–6× caída H1) recta y con rejilla anti-hojas en la toma',
        'Fase 2 (Cebado): Pulsar manualmente la válvula de golpe 3–5 veces hasta estabilizar el martilleo continuo',
        'Fase 3 (Mantenimiento): Revisar válvula de aire (2/3 cámara) semanalmente y limpiar arena en asientos de bronce',
      ],
      de: [
        'Phase 1 (Einbau): Starres Stahl-Treibrohr (4–6× Fallhöhe H1) geradlinig verlegen & Einlaufsieb montieren',
        'Phase 2 (Start): Stoßventil 3–5× manuell drücken, bis gleichmäßiger Taktschlag das Wasser hochpumpt',
        'Phase 3 (Wartung): Luftpolster im Windkessel (2/3) prüfen & Messingventile wöchentlich von Sand spülen',
      ],
      zh: [
        '阶段1（管路铺设）：将刚性钢管按4–6倍落差直线倾斜连接溪流进水滤网，杜绝空气口袋',
        '阶段2（启动引水）：手动按压冲击底阀3–5次建立周期性水锤拍击，顶开压力单向阀上水',
        '阶段3（每周巡检）：检查鼻阀自动补气使稳压罐维持2/3空气垫，并清理黄铜阀座泥沙',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'vortex_cold_room') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (التنقية والجفاف): تشغيل فلتر فاصل الماء والزيت قبل دخول الهواء المضغوط 5–7 بار لمنع التجمد داخل الفوهة',
        'المرحلة 2 (التبريد الفوري): ضبط صمام النسبة الباردة على ~65% وتوجيه الدفع البارد (-20°م) داخل الغرفة المعزولة بـ 10سم PIR',
        'المرحلة 3 (استرداد الحرارة): توجيه عادم الطرف الساخن (+65°م) خارج الغرفة أو نحو رف تجفيف الأعشاب والذرة',
      ],
      en: [
        'Phase 1 (Dry Air): Run compressed air (5–7 Bar) through dual water/oil coalescing dryer to stop nozzle icing',
        'Phase 2 (Chill Blast): Set cold-fraction screw ~65% routing -20°C blast inside 10cm PIR insulated chamber',
        'Phase 3 (Heat Loop): Duct +65°C hot exhaust completely outside cold box or straight into herb/grain dryer',
      ],
      fr: [
        'Phase 1 (Air Sec) : Filtrer eau et huile de l\'air comprimé (5–7 Bar) pour éviter le givrage de la buse',
        'Phase 2 (Froid) : Régler fraction froide à ~65% et injecter l\'air glacé (-20°C) dans la chambre PIR 10cm',
        'Phase 3 (Récupération) : Évacuer le flux chaud (+65°C) hors chambre vers un caisson de séchage agricole',
      ],
      es: [
        'Fase 1 (Aire Seco): Pasar aire comprimido (5–7 Bar) por filtro coalescente antihumedad para no congelar boquilla',
        'Fase 2 (Frío): Ajustar válvula fría al ~65% dirigiendo el chorro gélido en cabina aislada con PIR 10cm',
        'Fase 3 (Recuperación): Conducir el escape caliente (+65°C) fuera de la cámara o hacia bandeja de secado',
      ],
      de: [
        'Phase 1 (Trockenluft): Druckluft (5–7 Bar) zwingend über Wasser-/Ölabscheider leiten (Vereisungsschutz)',
        'Phase 2 (Kühlung): Kaltluftanteil auf ~65% justieren und in 10 cm PIR-gedämmte Kammer einblasen',
        'Phase 3 (Abwärme): +65°C Heißluft sauber abführen oder direkt zur Kräuter-/Saatguttrocknung nutzen',
      ],
      zh: [
        '阶段1（除水干燥）：5–7 Bar压缩空气务必经精密油水干燥过滤器，防止涡流喷嘴结冰堵塞',
        '阶段2（旋流冷吹）：调整热端调节阀使冷气比约65%，冷气流直吹10cm聚氨酯全密封库体',
        '阶段3（余热利用）：将+65°C热端废气严密导至冷库外，并可直接接入农产品烘干架二次创收',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'evaporative_cooler') {
    const times: Record<Language, string[]> = {
      ar: [
        'الصباح الباكر (07:00): إعادة ترطيب الرمل أو الفحم النباتي بماء بارد ووضع الخزانات/الصناديق في ظل كامل جيد التهوية',
        'الظهيرة الحارة (13:00): فحص بلل الجدران والتأكد من وجود نسيم هوائي مار دون إغلاق الغرفة كلياً حتى لا ترتفع الرطوبة الداخلية',
        'المساء (19:00): تهوية إضافية لاستغلال برد الليل وتنظيف أرفف الحليب والأجبان والخضر يومياً',
      ],
      en: [
        'Morning (7:00 AM): Saturate sand/charcoal walls evenly with water & ensure full roof shade over cooler',
        'Midday Peak (1:00 PM): Maintain steady cross-breeze airflow without hermetically sealing chamber walls',
        'Evening Flush (7:00 PM): Open upper vent for cool night air purge & wipe dairy/produce shelves clean',
      ],
      fr: [
        'Matin (07:00) : Réhydrater sable ou charbon végétal sous ombrage intégral ventilé',
        'Midi (13:00) : Maintenir une brise traversante douce (ne jamais bloquer complètement la ventilation)',
        'Soir (19:00) : Profiter du rafraîchissement nocturne et nettoyer les étagères à fromages/légumes',
      ],
      es: [
        'Mañana (07:00): Humedecer arena o paredes de carbón bajo sombra total y buena ventilación cruzada',
        'Mediodía (13:00): Comprobar humedad constante en muros sin sellar la entrada natural de aire seco',
        'Noche (19:00): Abrir compuerta superior para aprovechar aire fresco nocturno e higienizar estantes',
      ],
      de: [
        'Morgens (07:00): Sand- oder Holzkohlewände im Vollschatten gleichmäßig befeuchten',
        'Mittags (13:00): Leichten Durchzug sichern — niemals komplett luftdicht verschließen',
        'Abends (19:00): Kühle Nachtluft durchlassen und Milch-/Gemüseregale sauber wischen',
      ],
      zh: [
        '清晨 (07:00)：在全遮阳通风处均匀浇湿夹层河沙或木炭墙体，准备全天蒸发吸热',
        '正午 (13:00)：保持穿堂微风带动湿墙蒸发带走潜热，切勿密闭导致闷热',
        '傍晚 (19:00)：利用夜间低温空气换气蓄冷，擦净鲜奶蔬菜货架防止霉菌',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'solar_chimney_dryer') {
    const times: Record<Language, string[]> = {
      ar: [
        'الصباح (08:30): فرد طبقة رقيقة متجانسة (1–1.5 سم) على شبك الستانلس وتوجيه اللوح الأسود نحو الجنوب بزاوية شمسية',
        'المنتصف (13:00): تقليب الشرائح وتنظيف شبك دخول الهواء السفلي لضمان تصاعد تيار المدخنة بقوة و0 مراوح',
        'قبل الغروب (17:30): إغلاق بوابة الهواء ليلاً أو جمع الأوراق الهشة في أوعية محكمة حتى لا تمتص ندى الليل',
      ],
      en: [
        'Morning Load (8:30 AM): Spread thin uniform 1cm trays in shaded dryer chamber & point black collector south',
        'Midday Flip (1:00 PM): Stir slices gently & clear lower mesh intake to sustain buoyancy draft with 0 fans',
        'Pre-Sunset Seal (5:30 PM): Close lower intake flap at dusk or bag crisp herbs tight away from night dew',
      ],
      fr: [
        'Matin (08:30) : Étaler une couche fine homogène (1 cm) et orienter le capteur noir plein sud',
        'Midi (13:00) : Remuer doucement les tranches et dégager l\'entrée d\'air basse (tirage naturel)',
        'Soir (17:30) : Fermer les trappes avant la rosée nocturne ou ensacher les herbes déjà sèches',
      ],
      es: [
        'Mañana (08:30): Extender capa fina (1 cm) sobre mallas inox y orientar el colector negro al sur/sol',
        'Mediodía (13:00): Voltear piezas y mantener limpia la malla inferior para flujo ascendente 0-ventilador',
        'Tarde (17:30): Cerrar compuertas al caer el sol o guardar hierbas crujientes libres de rocío',
      ],
      de: [
        'Morgens (08:30): Dünn (1 cm) auf Siebhorden auslegen und schwarzen Kollektor zur Sonne ausrichten',
        'Mittags (13:00): Gut wenden und unteres Zuluftgitter für starken Kaminzug ohne Lüfter freihalten',
        'Abends (17:30): Klappen vor Nachtfeuchte schließen bzw. knistertrockene Ware luftdicht verpacken',
      ],
      zh: [
        '上午 (08:30)：将物料薄摊(1 cm)于阴影不锈钢网盘，黑色集热板朝向正南迎光蓄热',
        '正午 (13:00)：翻动料层并清理底部防虫进风网，维持热压烟囱高流速无风扇自然脱水',
        '日落前 (17:30)：关闭风口挡板防夜露回潮，达标干品立即密封入袋',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'olla_coil_irrigation') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (التأسيس): دفن القدور الفخارية المسامية حتى عنقها بجانب الجذور (أو تثبيت الناعورة الحلزونية بتيار الساقية)',
        'المرحلة 2 (التشغيل): ملء القدور بالماء مرة كل 4–7 أيام وتغطيتها بحجر/غطاء لمنع التبخر والبعوض',
        'المرحلة 3 (المتابعة): فحص تشابك الجذور بالربيع وتنظيف أنبوب الحبل/الناعورة الحلزونية من الأعشاب المائية',
      ],
      en: [
        'Stage 1 (Setup): Bury unglazed Olla pots neck-deep near active roots (or anchor river spiral wheel frame)',
        'Stage 2 (Run): Top up covered clay pots every 4–7 days; verify spiral coil discharge or rope-washer tension',
        'Stage 3 (Season Care): Keep clay lids sealed against mosquitoes/evaporation & clear weeds off stream wheel',
      ],
      fr: [
        'Étape 1 (Pose) : Enterrer les ollas jusqu\'au col près des racines (ou ancrer la roue spirale au courant)',
        'Étape 2 (Service) : Remplir les jarres couvertes tous les 4–7 jours ou contrôler l\'élévation continue',
        'Étape 3 (Suivi) : Garder les couvercles fermés (anti-évaporation) et dégager les herbes de la roue',
      ],
      es: [
        'Fase 1 (Instalación): Enterrar vasijas Olla hasta el cuello junto a raíces (o fijar rueda espiral en acequia)',
        'Fase 2 (Operación): Rellenar vasijas tapadas cada 4–7 días o verificar bombeo continuo de soga/rueda',
        'Fase 3 (Cuidado): Mantener tapas cerradas contra mosquitos y retirar malezas de la rueda hidráulica',
      ],
      de: [
        'Phase 1 (Einbau): Unglasierte Ollas bis zum Hals neben Wurzeln eingraben (bzw. Spiralrad im Bach verankern)',
        'Phase 2 (Betrieb): Bedeckte Tontöpfe alle 4–7 Tage füllen oder konstante Seil-/Radförderung prüfen',
        'Phase 3 (Pflege): Deckel stets aufsetzen (Verdunstungsschutz) und Treibgut vom Wasserrad entfernen',
      ],
      zh: [
        '阶段1（布置）：将未上釉陶罐齐口深埋作物根旁（或在溪流中固定螺旋盘管水轮机架）',
        '阶段2（运行）：每4–7天为陶罐加满净水并加盖防蚊防蒸发；确认水轮/绳索提水稳定上水',
        '阶段3（季护）：防止盖口泥沙淤塞并定期清理溪流螺旋叶片缠绕的水草杂物',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'vortex_hybrid_plant') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (شحن الخزان والمجفف 5µm): ضغط خزان الهواء ميكانيكياً (ماء/رياح) وتجفيف الهواء لنقطة ندى -20°م (07:00)',
        'المرحلة 2 (النبضة الفائقة وتجميد PCM): تشغيل أنابيب الفورتكس 4–5 ساعات لتجميد ألواح الملح NaCl 23% داخل عزل PIR 12سم (11:00)',
        'المرحلة 3 (استرداد الحرارة + الحفظ 24س): توجيه العادم الساخن +75°م لخزانة تجفيف الأعشاب مع ثبات تبريد الغرفة ليلاً ونهاراً (16:00)',
      ],
      en: [
        'Phase 1 (Air Charge & 5µm Dry): Fill pressure receiver via hydro/wind pump & dry air to -20°C dew point (7:00 AM)',
        'Phase 2 (Burst Chill & PCM Freeze): Pulse Vortex bank 4–5h to freeze 23% NaCl brine plates inside 12cm PIR chamber (11:00 AM)',
        'Phase 3 (Dual Exhaust Harvest): Duct +75°C hot exhaust cleanly into herb/fruit dryer while PCM holds cold 24h (4:00 PM)',
      ],
      fr: [
        'Phase 1 (Charge Air & 5µm) : Remplir la cuve par pompe vent/eau et déshydrater l\'air à -20°C point de rosée (07:00)',
        'Phase 2 (Impulsion PCM) : Activer le Vortex 4–5h pour geler les plaques eutectiques NaCl 23% sous PIR 12cm (11:00)',
        'Phase 3 (Double Récolte) : Orienter l\'échappement chaud +75°C au séchoir pendant que le PCM tient le froid 24h (16:00)',
      ],
      es: [
        'Fase 1 (Carga y Secado 5µm): Presurizar tanque por bomba eólica/hidráulica y secar aire a -20°C rocío (07:00)',
        'Fase 2 (Pulso PCM): Operar Vórtice 4–5h para congelar placas salinas NaCl 23% en cámara PIR 12cm (11:00)',
        'Fase 3 (Cosecha Dual 24h): Enviar escape +75°C al secador de hierbas mientras el banco PCM mantiene el frío 24h (16:00)',
      ],
      de: [
        'Phase 1 (Druckspeicher & 5µm): Kessel per Wind/Wasser laden und Druckluft auf -20°C Taupunkt entfeuchten (07:00)',
        'Phase 2 (PCM-Kältepuls): Wirbelrohre 4–5h takten, um 23%-NaCl-Eisplatten in 12cm PIR-Kammer einzufrieren (11:00)',
        'Phase 3 (Doppelertrag 24h): +75°C-Abluft in den Trocknerschrank leiten während PCM 24h Kälte hält (16:00)',
      ],
      zh: [
        '阶段1（蓄压除水5µm）：风/水机械压气充罐，经硅胶干燥器除水至-20°C露点防冰堵 (07:00)',
        '阶段2（脉冲充冷PCM）：高气压脉冲运行4–5小时，将12cm PIR库内23%盐水PCM板冻结蓄冷 (11:00)',
        '阶段3（热端烘干与24h保冷）：+75°C热风送入烘干箱加工草药，盐水PCM板实现24小时恒温保鲜 (16:00)',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'animal_manure_fertilizer') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (الخلط C:N والجبس): خلط الروث بالتبن/نشارة الخشب + 4% فحم حيوي/جبس + ترطيب 58% لبناء المصفوفة (07:30)',
        'المرحلة 2 (التخمير الحراري والقلب): وصول قلب الكومة لـ 55–68°م (3–5 أيام) وقلبها كل 3–4 أيام للتهوية وقتل بذور الأعشاب',
        'المرحلة 3 (النضج والغربلة/التحبيب): تراجع الحرارة لـ ~28°م واختفاء رائحة الأمونيا ← غربلة أو تحبيب NPK أو استخلاص شاي الكمبوست',
      ],
      en: [
        'Stage 1 (C:N & Fixative Blend): Mix manure + chopped straw/sawdust + 4% biochar/gypsum & moisten to 58% (7:30 AM)',
        'Stage 2 (Thermophilic Sanitation): Hold pile core at 55–68°C (3–5 days) & aerate/turn every 3–4 days to kill weed seeds',
        'Stage 3 (Curing & Finishing): Core drops stably to ~28°C with forest-soil aroma -> screen humus, pelletize NPK, or brew tea',
      ],
      fr: [
        'Étape 1 (Mélange C/N) : Assembler fumier + paille/sciure + 4% biochar/gypse à 58% d\'humidité (07:30)',
        'Étape 2 (Phase Thermophile) : Maintenir 55–68°C (3–5 jours) et retourner tous les 3–4 jours pour assainir le tas',
        'Étape 3 (Maturation & Fini) : Refroidissement stable à ~28°C sans odeur -> tamiser l\'humus, granuler NPK ou infuser le thé',
      ],
      es: [
        'Fase 1 (Mezcla C:N): Integrar estiércol + paja/aserrín + 4% biochar/yeso con 58% de humedad (07:30)',
        'Fase 2 (Sanitización Termófila): Mantener centro a 55–68°C (3–5 días) y voltear cada 3–4 días para oxigenar',
        'Fase 3 (Maduración y Acabado): Estabilización a ~28°C olor tierra de bosque -> tamizar compost, peletizar NPK o extraer té',
      ],
      de: [
        'Phase 1 (C:N-Mischung): Mist + Häckselstroh/Sägemehl + 4% Pflanzenkohle/Gips auf 58% Feuchte mischen (07:30)',
        'Phase 2 (Thermophile Rotte): Kern 3–5 Tage auf 55–68°C halten und alle 3–4 Tage belüftet wenden',
        'Phase 3 (Reife & Veredelung): Stabile ~28°C ohne Ammoniak -> sieben, NPK-pelletieren oder Komposttee ansetzen',
      ],
      zh: [
        '阶段1（碳氮比调配）：将鲜粪与秸秆木屑 + 4%生物炭/石膏混合并调水至手握不滴水58% (07:30)',
        '阶段2（高温好氧灭活）：维持堆芯55–68°C连续3–5天杀灭草籽虫卵，每3–4天翻堆供氧 (12:00)',
        '阶段3（腐熟过筛/造粒）：堆温平稳回落至~28°C并具泥土清香 -> 过筛装袋、制NPK颗粒或发酵肥茶 (16:30)',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'trompe_air_compressor') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (مدخل الساقية والتهوية Venturi): تنقية الماء بالشبكة ودخول الهواء مع التدفق الساقط عبر فتحات الشفط',
        'المرحلة 2 (غرفة الفصل السفلية): انضغاط الفقاعات عند عمق H وهروب الهواء النظيف لأعلى القبة بضغط ثابت 24/24',
        'المرحلة 3 (التوزيع المباشر): ربط صمام الهواء العلوي بأنابيب الفورتكس للتبريد أو بمضخات Airlift أو بأحواض الأسماك',
      ],
      en: [
        'Stage 1 (Intake & Venturi Entrainment): Screen stream debris and draw atmospheric air bubbles down vertical fall shaft',
        'Stage 2 (Subsurface Separation Dome): Hydrostatic pressure compresses air isothermally at depth while clean degassed water exits',
        'Stage 3 (24/7 Pneumatic Dispatch): Pipe cool oil-free air directly to Vortex Cold Rooms, Airlift well risers, or fish ponds',
      ],
      fr: [
        'Étape 1 (Prise d\'eau & Venturi) : Filtrer feuilles et aspirer les bulles d\'air dans la colonne de chute',
        'Étape 2 (Cloche de séparation) : La colonne d\'eau comprime l\'air froid sans huile sous la cloche pendant le rejet d\'eau',
        'Étape 3 (Distribution 24/24) : Raccorder l\'air sec aux tubes Vortex, élévateurs Airlift ou bassins piscicoles',
      ],
      es: [
        'Fase 1 (Bocatoma y Venturi): Filtrar hojas y succionar burbujas de aire por la tubería vertical de caída',
        'Fase 2 (Cámara Separadora): La presión hidrostática comprime aire frío sin aceite en la campana superior',
        'Fase 3 (Suministro 24h): Conectar aire comprimido directo a tubos Vórtice, bombeo Airlift o estanques acuícolas',
      ],
      de: [
        'Phase 1 (Einlauf & Venturi): Laub sieben und Luftblasen in das vertikale Fallrohr mitreißen',
        'Phase 2 (Trennkammer): Wasserdruck verdichtet Luft isotherm unter der Haube; entgastes Wasser steigt ruhig ab',
        'Phase 3 (Dauerversorgung 24h): Kühle Druckluft direkt in Wirbelrohre, Airlift-Brunnen oder Fischteiche einspeisen',
      ],
      zh: [
        '阶段1（进水拦截与文丘里吸气）：过滤上游枯叶杂物，水流下落同时负压吸入大量空气泡',
        '阶段2（深水气水分离钟罩）：静水压力等温压缩气泡并在顶罩聚集成洁净冷干高压气',
        '阶段3（24小时供气）：直供涡流冷库管、气举提水灌溉或高密度鱼塘增氧',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'charcoal_all_methods') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (تجهيز وتجفيف الخشب ≤15% رطوبة): رص الخشب أو المخلفات داخل البرميل المزدوج / فرن TLUD وتجفيف البودرة',
        'المرحلة 2 (التفحيم الحراري 450–550°م + استخلاص الخل الخشبي): حرق غازات الخشب دون دخان وإحكام الإغلاق حتى يبرد <50°م',
        'المرحلة 3 (للمضغوط والمكعبات): طحن <1 مم + خلط 7% نشا مطبوخ كغراء + كبس حلزوني + تجفيف 65°م',
      ],
      en: [
        'Step 1 (Pre-Dry Biomass ≤15%): Stack dry wood/shells tightly in double-drum Retort or TLUD flame-cap kiln',
        'Step 2 (Clean Pyrolysis 450–550°C): Burn syngas cleanly under drum + condense wood vinegar until exhaust turns blue, then seal <50°C',
        'Step 3 (For Briquettes/Cubes): Mill char <1mm + mix 7% cooked starch binder + screw press + dry gently at 65°C',
      ],
      fr: [
        'Étape 1 (Séchage ≤15%) : Charger bois ou coques secs dans la cornue Retort ou four TLUD',
        'Étape 2 (Pyrolyse 450–550°C) : Brûler le gaz sans fumée, condenser le vinaigre de bois et sceller jusqu\'à <50°C',
        'Étape 3 (Briquettes) : Broyer <1mm + pétrir avec 7% empois d\'amidon cuit + extruder et sécher à 65°C',
      ],
      es: [
        'Paso 1 (Presecado ≤15%): Cargar madera o cáscaras secas en retorta doble o TLUD',
        'Paso 2 (Pirólisis 450–550°C): Recircular gas sin humo, condensar vinagre de madera y sellar hasta <50°C',
        'Paso 3 (Briquetas): Moler carbón <1mm + amasar con 7% almidón cocido + extruir y secar a 65°C',
      ],
      de: [
        'Schritt 1 (Vortrocknen ≤15%): Trockenes Holz oder Schalen dicht in Retorte oder TLUD-Meiler packen',
        'Schritt 2 (Pyrolyse 450–550°C): Holzgas rauchfrei verbrennen, Holzessig kondensieren & bis <50°C abkühlen',
        'Schritt 3 (Briketts): Staub <1mm mahlen + mit 7% gekochtem Stärkekleister pressen & bei 65°C trocknen',
      ],
      zh: [
        '步骤1（原料预干≤15%）：装满干燥木块/果壳入双筒热解炉或TLUD炉',
        '步骤2（450–550°C无烟炭化）：燃气回烧及冷凝收集木醋液，排蓝烟后立即泥封闷冷却至<50°C',
        '步骤3（机制挤压炭块）：炭粉粉碎至<1mm + 拌7%熟淀粉胶浆 + 螺杆压块并65°C烘干',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'fog_dew_harvester') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (التقاط الفجر والليل): توجيه شبكات Raschel لرياح الرطوبة وتبريد ألواح الندى نحو السماء الصافية',
        'المرحلة 2 (التوجيه والصرف): تجميع القطرات في ميزاب الفولاذ مع طرد الغبار الأولي (First-Flush 5 دقائق)',
        'المرحلة 3 (التخزين والفلترة): ترشيح بالرمل والفحم الحيوي إلى صهريج مظلم مغطى للشرب والري بالتنقيط',
      ],
      en: [
        'Phase 1 (Dawn & Night Harvest): Face Raschel mesh 90° to damp fog winds & radiate night dew heat skyward',
        'Phase 2 (Gutter & First-Flush): Funnel droplets cleanly down stainless trough skipping initial dust surge',
        'Phase 3 (Clean Cistern Storage): Filter through sand/biochar screen into dark sealed tank for drinking or drip irrigation',
      ],
      fr: [
        'Phase 1 (Collecte Aube/Nuit) : Exposer filets Raschel face aux vents humides ou capter le refroidissement nocturne',
        'Phase 2 (Gouttière & First-Flush) : Éliminer les premières poussières puis dériver vers l\'arrivée propre',
        'Phase 3 (Stockage Sain) : Filtrer sur sable/biochar dans une citerne sombre étanche pour boisson ou goutte-à-goutte',
      ],
      es: [
        'Fase 1 (Captura Alba/Noche): Orientar malla Raschel 90° al viento húmedo o radiar calor nocturno al cielo',
        'Fase 2 (Canaleta y Desvío): Canalizar gotas con desviador de primer lavado libre de polvo',
        'Fase 3 (Aljibe Filtrado): Filtrar en arena/carbón activado hacia tanque oscuro sellado para consumo y riego',
      ],
      de: [
        'Phase 1 (Morgen-/Nachtgewinnung): Raschel-Netz 90° gegen Feuchtwind richten bzw. Taufeld abstrahlen lassen',
        'Phase 2 (Rinne & Vorlauf): Erste Staubspülung ableiten und klares Tauwasser in Rinne sammeln',
        'Phase 3 (Dunkle Zisterne): Über Sand/Pflanzenkohle in lichtdichten Vorratstank filtern',
      ],
      zh: [
        '阶段1（清晨/夜间自动集水）：捕雾网正对湿海风或凝露板朝晴朗夜空辐射降温结露',
        '阶段2（导流与首冲排污）：经集水槽过滤最初5分钟灰尘杂质',
        '阶段3（洁净蓄水）：经过滤网与生物炭滤层流入避光密封储水罐直饮或滴灌',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'thermal_egg_incubator') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (الشحن الحراري للقميص المائي / PCM): تسخين خزان الماء للـ 41°م بالغاز الحيوي أو الشمس صباحاً ومساءً',
        'المرحلة 2 (الثبات 37.7°م والتقليب 3–5 مرات): فحص الترمومتر ورطوبة 55% + تقليب يدوي كل 6 ساعات حتى اليوم 18',
        'المرحلة 3 (التثبيت والفقس اليوم 18–21): إيقاف التقليب، رفع الرطوبة لـ 70%، وتوسيع تهوية الأكسجين قليلاً للصيصان',
      ],
      en: [
        'Phase 1 (Thermal Tank / PCM Charge): Heat water jacket or 40°C wax PCM via biogas flame or solar panel morning & dusk',
        'Phase 2 (37.7°C & Turning Days 1–18): Hold 37.7°C & 55% RH steadily with gentle manual egg turns 3–5× daily',
        'Phase 3 (Lockdown Days 18–21): Stop turning, boost wet-sponge humidity to ~70% RH, and widen upper fresh-air vents',
      ],
      fr: [
        'Phase 1 (Charge Thermique) : Chauffer chemise d\'eau ou tubes PCM au biogaz/solaire matin et soir',
        'Phase 2 (37,7°C J1–18) : Maintenir 37,7°C / 55% HR et retourner les œufs manuellement 3 à 5 fois par jour',
        'Phase 3 (Éclosion J18–21) : Stopper retournement, monter l\'humidité à 70% et ouvrir l\'aération haute',
      ],
      es: [
        'Fase 1 (Carga Térmica): Calentar camisa de agua o cera PCM con biogás o colector solar mañana y tarde',
        'Fase 2 (37.7°C Días 1–18): Mantener 37.7°C y 55% HR volteando suavemente los huevos 3–5 veces al día',
        'Fase 3 (Eclosión Días 18–21): Detener volteo, subir humedad al 70% y abrir ligeramente ventilación superior',
      ],
      de: [
        'Phase 1 (Wärmespeicher laden): Wassermantel oder PCM-Wachs morgens & abends per Biogas/Solar aufheizen',
        'Phase 2 (37,7°C Tag 1–18): Temperatur auf 37,7°C / 55% LF halten und Bruteier 3–5× täglich wenden',
        'Phase 3 (Schlupf Tag 18–21): Wenden stoppen, Feuchte auf ~70% steigern und Luftklappen leicht öffnen',
      ],
      zh: [
        '阶段1（早晚热蓄能）：早晚用沼气或太阳热加热水套/PCM蜡管维持蓄热量',
        '阶段2（第1–18天37.7°C稳温翻蛋）：保持37.7°C与55%湿度，每天手动轻柔翻蛋3–5次',
        '阶段3（第18–21天落盘出雏）：停止翻蛋，加水湿布升湿至70%，适当开大上透气孔',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'vinegar_probiotic_em') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (المزج الخالي من الكلور): إذابة الدبس بالماء الفاتر وإضافة أم EM1 أو هرس الفواكه بالخميرة',
        'المرحلة 2 (التخمير المحكم عند 28–35°م): تفريغ الغازات ببطء في أول 4 أيام لـ EM1؛ أو تغطية بقماش مهوى بعد اليوم 14 للخل',
        'المرحلة 3 (الاستحصاد والتخفيف): فحص الحموضة pH ≤3.5 ورائحة التفاح، ثم تخفيف 1:500 إلى 1:1000 للسقي والحظائر',
      ],
      en: [
        'Phase 1 (Chlorine-Free Blend): Dissolve molasses/fruit sugar completely in warm rain/well water + seed mother culture',
        'Phase 2 (Controlled Brew 28–35°C): Burp EM1 gas softly days 1–4; switch vinegar brew to aerated cheesecloth after day 14',
        'Phase 3 (Test pH & Apply): Confirm crisp sweet-tart aroma (pH ≤3.5), strain & dilute 1:500–1:1000 for stock & soils',
      ],
      fr: [
        'Phase 1 (Mélange Sans Chlore) : Dissoudre mélasse/fruits dans eau de pluie/puits tiède et ensemencer la souche mère',
        'Phase 2 (Fermentation 28–35°C) : Dégazer l\'EM1 les premiers jours ; aérer le vinaigre sous étamine après le jour 14',
        'Phase 3 (Contrôle pH & Usage) : Vérifier pH ≤3,5 et arôme cidre puis diluer 1:500 à 1:1000 en élevage et culture',
      ],
      es: [
        'Fase 1 (Mezcla sin Cloro): Disolver melaza o fruta en agua tibia pura e inocular cultivo madre',
        'Fase 2 (Fermentación 28–35°C): Liberar gas de EM1 los primeros días; destapar con tela tras día 14 para vinagre',
        'Fase 3 (Uso y Dilución): Confirmar aroma dulce-ácido (pH ≤3.5) y diluir 1:500–1:1000 en bebederos o abonos',
      ],
      de: [
        'Phase 1 (Chlorfreier Ansatz): Melasse/Obstmaische in warmem Regenwasser lösen und Mutterkultur zugeben',
        'Phase 2 (Gärung 28–35°C): EM1-Gefäß anfangs entgasen; Essig nach Tag 14 mit Lufttuch abdecken',
        'Phase 3 (pH-Prüfung & Einsatz): Süß-säuerliches Aroma (pH ≤3,5) prüfen und 1:500–1:1000 verdünnt einsetzen',
      ],
      zh: [
        '阶段1（无氯配液）：用温雨水/井水充分溶化红糖或捣碎果泥并接入菌母',
        '阶段2（28–35°C发酵调控）：EM1前4天定期排气密封；果醋第14天后换纱布透氧促醋化',
        '阶段3（测pH与稀释）：确认呈果醋香(pH≤3.5)即可过滤并按1:500–1:1000稀释使用',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'fish_amino_acid') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (الوزن المتساوي 1:1): تقطيع مخلفات الأسماك وخلطها بنفس الوزن سكر بني/دبس، وتغطية سطح البرميل بطبقة سكر مانعة للذباب',
        'المرحلة 2 (الهضم الإنزيمي البارد 60 يوماً): حفظ البرميل بالظل وتغطيته بقماش أول أسبوعين ثم غلق لطيف حتى تتحلل الأشواك كلياً',
        'المرحلة 3 (التصفية 120 ميش والتخفيف): عزل السائل العنبري برائحة صوص الصويا وتخفيفه 1:800 للرش الورقي والتنقيط',
      ],
      en: [
        'Stage 1 (Exact 1:1 Blend): Chop fish offal cleanly, mix 1:1 by weight with brown sugar/molasses + top cap sugar layer',
        'Stage 2 (Cool 60-Day Digestion): Store in cool shade covered by cloth days 1–14, then lid softly until soft solids liquefy',
        'Stage 3 (120-Mesh Strain & Dilute): Harvest dark soy-scented concentrate and dilute 1:800 for explosive plant vigor',
      ],
      fr: [
        'Étape 1 (Ratio 1:1) : Hacher déchets de poisson avec poids égal de sucre roux/mélasse + couche supérieure de sucre',
        'Étape 2 (Digestion 60j à l\'ombre) : Couvrir de toile 14j puis fermer doucement jusqu\'à liquéfaction totale',
        'Étape 3 (Filtration 120 mesh) : Récolter le jus concentré sans odeur putride et diluer à 1:800 sur cultures',
      ],
      es: [
        'Fase 1 (Proporción 1:1): Picar restos de pescado y mezclar con peso igual de melaza/azúcar más tapa protectora de azúcar',
        'Fase 2 (Digestión 60 Días): Guardar a la sombra 60 días hasta disolución enzimática completa',
        'Fase 3 (Tamizado 120 mallas): Extraer el concentrado limpio y aplicar diluido 1:800 vía foliar o goteo',
      ],
      de: [
        'Phase 1 (1:1-Mischung): Fischreste zerkleinern, 1:1 mit Rohrzucker mischen und mit Zuckerschicht abdecken',
        'Phase 2 (60 Tage Reifung): Im kühlen Schatten mit Tuch abgedeckt fermentieren bis Gräten weich werden',
        'Phase 3 (120-Mesh-Filter): Bernsteinfarbenes Konzentrat abseihen und 1:800 verdünnt düngen',
      ],
      zh: [
        '阶段1（精准1:1配比）：切碎鱼杂按1:1拌匀红糖/糖蜜，顶部铺一层厚封口糖防蝇蛆',
        '阶段2（阴凉60天酶解）：前两周盖纱布随后轻掩盖避光存放60天至鱼肉骨渣彻底液化',
        '阶段3（120目过滤稀释）：收集酱香味琥珀色浓液，按1:800兑水喷施或滴灌作物',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'wool_yarn_mill') {
    const times: Record<Language, string[]> = {
      ar: [
        'المرحلة 1 (الفرز والتفكيك + الغسل 60°م): إزالة الأجزاء الملوثة ← تفكيك الخصل ← نقع هادئ بـ 3 أحواض 58–62°م بدون فرك وكشط اللانولين (08:00)',
        'المرحلة 2 (التجفيف والتمشيط Carding): تجفيف في الظل لـ 11% رطوبة ← رش 1% زيت زيتون ← تمرير على أسطوانة التمشيط (كهربائية أو بدّال 0 كهرباء) (11:00)',
        'المرحلة 3 (الغزل والزوي والتثبيت بالبخار): برم الخيط منفرداً ← زوي 2 أو 3 طيات (Ply) ← لف الشلات وتعريضها للبخار 10 دقائق لثبات الفتل (15:00)',
      ],
      en: [
        'Stage 1 (Sort, Pick & 60°C Still Scour): Skirt tags -> Picker machine -> 3-tub soak at 58–62°C with zero agitation & skim lanolin (8:00 AM)',
        'Stage 2 (Dry & Drum Card): Shade-dry cleanly to 11% moisture -> mist 1% oil emulsion -> feed electric or pedal drum carder into roving batts (11:00 AM)',
        'Stage 3 (Spin, Ply & Steam-Set): Spin single bobbin -> ply 2–3 strands counter-twist -> wind hanks & steam-set 10 min so yarn hangs straight (3:00 PM)',
      ],
      fr: [
        'Étape 1 (Triage, Loup & Lavage 60°C) : Éliminer souillures -> Loupeuse -> 3 bacs calmes 58–62°C sans brassage + écrémage lanoline (08:00)',
        'Étape 2 (Séchage & Cardage) : Sécher à 11% d\'humidité -> brume 1% huile -> carder sur tambour électrique ou pédalier 0 électricité (11:00)',
        'Étape 3 (Filage, Retordage & Vapeur) : Filer le brin simple -> retordre 2–3 brins en sens inverse -> écheveaux fixés à la vapeur 10 min (15:00)',
      ],
      es: [
        'Fase 1 (Clasificado y Lavado 60°C): Abrir vellón -> 3 tinas quietas a 58–62°C sin agitar para no afieltrar y espumar lanolina (08:00)',
        'Fase 2 (Secado y Cardado): Secar al 11% -> rociar 1% emulsión oleosa -> pasar por tambor cardador eléctrico o de pedal 0 electricidad (11:00)',
        'Fase 3 (Hilado, Retorcido y Vapor): Hilar cabo simple -> retorcer 2–3 cabos -> madejas con fijado suave al vapor 10 min (15:00)',
      ],
      de: [
        'Phase 1 (Sortieren, Wolf & 60°C-Wäsche): Öffnen -> 3 ruhige Wannen bei 58–62°C ohne Rühren & Lanolin abschöpfen (08:00)',
        'Phase 2 (Trocknen & Kardieren): Auf 11% Feuchte trocknen -> 1% Ölnebel -> Elektro- oder Tret-Trommelkarde speisen (11:00)',
        'Phase 3 (Spinnen, Zwirnen & Dämpfen): Einzelfaden spinnen -> 2–3-fach gegenzwirnen -> Stränge 10 Min. spannungsfrei dämpfen (15:00)',
      ],
      zh: [
        '阶段1（分选开松与60°C静洗）：剔除脏边毛→开松→58–62°C三槽静泡零搅拌去脂并撇取羊毛脂 (08:00)',
        '阶段2（阴干与滚筒梳理）：晾至11%回潮→喷1%植物油雾→经电动或脚踏梳理机成条成网 (11:00)',
        '阶段3（纺线、合股与蒸汽定型）：单股纺管→反向加捻2–3股成线→摇绞并蒸汽定型10分钟消除回缩 (15:00)',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'protected_vegetables') {
    const times: Record<Language, string[]> = {
      ar: [
        'الصباح الباكر (06:30): فتح التهوية لطرد رطوبة الليل وفحص شاش التوتا أسبوعياً + الدورة 1 للتنقيط والتسميد',
        'منتصف النهار (12:30): مراقبة حرارة النفق (<32°م) والظل + نبضة ري خفيفة عند الحاجة',
        'العصر (17:00): الدورة 2 للتنقيط بالكالسيوم/البوتاسيوم ثم إغلاق الستائر قبل الغروب في الشتاء',
      ],
      en: [
        'Early Morning (6:30 AM): Open vents to purge night dew, inspect Tuta traps & run Drip Fertigation Pulse #1',
        'Midday (12:30 PM): Monitor tunnel temp (<32°C) & shade curtains + short cooling drip pulse in peak summer',
        'Late Afternoon (5:00 PM): Run Drip Pulse #2 (K/Ca balance) & lower side curtains before cold sunset',
      ],
      fr: [
        'Tôt le matin (06:30) : Aérer pour chasser la rosée nocturne, relever les pièges Tuta & lancer Fertigation #1',
        'Midi (12:30) : Surveiller la température serre (<32°C) + courte impulsion goutte-à-goutte si besoin',
        'Fin d\'après-midi (17:00) : Lancer Fertigation #2 (K/Ca) & fermer les ouvrants avant la fraîcheur nocturne',
      ],
      es: [
        'Mañana temprano (06:30): Ventilar humedad nocturna, revisar trampas Tuta y activar Pulso de Fertirriego #1',
        'Mediodía (12:30): Vigilar temperatura del túnel (<32°C) + pulso breve de riego en días calurosos',
        'Tarde (17:00): Activar Pulso #2 (equilibrio K/Ca) y cerrar cortinas antes del atardecer frío',
      ],
      de: [
        'Frühmorgens (06:30): Lüften gegen Nachtkondensat, Tuta-Fallen prüfen & Tropfdüngung Puls 1 starten',
        'Mittags (12:30): Tunneltemperatur (<32°C) kontrollieren + kurzer Kühl-Bewässerungsimpuls im Sommer',
        'Spätnachmittags (17:00): Fertigation Puls 2 (K/Ca) starten & Seitenlüftung vor kühler Nacht schließen',
      ],
      zh: [
        '清晨 (06:30)：通风排湿防灰霉病、巡检潜叶蛾诱捕器并启动首轮滴灌施肥',
        '午间 (12:30)：监测棚温 (<32°C) 与遮阳网，高温季补充短脉冲滴灌',
        '傍晚 (17:00)：执行第二轮钾钙水肥滴灌，冬季日落前及时闭棚保温',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  if (species.id === 'circular_farm_hub') {
    const times: Record<Language, string[]> = {
      ar: [
        '07:30 صباحاً (جمع الروث وتغذية الهاضم): تجميع المخلفات ← شحن خزان البيوغاز (ماء 1:1) وتبريد دفعة للفيرمي/BSF',
        '13:00 ظهراً (حصاد البروتين الحي): قشط 25–30% أزولا + قص صواني الشعير المستنبت لخلطتها مع العلف',
        '17:00 مساءً (استرجاع السماد السائل): سحب السماد السائل Digestat إلى خطوط الفصة والبساتين لحفظ المياه',
      ],
      en: [
        '7:30 AM (Manure Harvest & Digester Feed): Load daily manure + warm water (1:1) to biodigester & feed BSF/worm beds',
        '1:00 PM (Green Protein Harvest): Skim 25–30% Azolla ponds + slice fresh hydroponic barley mats to cut concentrate ration',
        '5:00 PM (Digestate Return Loop): Route biogas bio-slurry back into Alfalfa, Cactus & Orchard drip tanks',
      ],
      fr: [
        '07:30 (Collecte Fumier & Digesteur) : Charger le biodigesteur (1:1 eau) + alimenter lits lombrics/BSF',
        '13:00 (Récolte Protéines Vertes) : Écrémer 25–30% d\'Azolla + couper tapis d\'orge hydroponique pour le cheptel',
        '17:00 (Bouclage Digestat) : Injecter le digestat liquide vers la luzerne, les serres et le verger',
      ],
      es: [
        '07:30 (Carga Estiércol y Biodigestor): Alimentar digestor (1:1 agua) y camas de lombriz/larva BSF',
        '13:00 (Cosecha Proteína Verde): Extraer 25–30% Azolla + cortar forraje hidropónico para bajar concentrado',
        '17:00 (Retorno de Biol): Canalizar bioabono líquido hacia alfalfa, hortalizas y frutales',
      ],
      de: [
        '07:30 (Mist-Eintrag & Biogas): Fermenter (1:1 Wasser) füttern + Wurm-/BSF-Beete beschicken',
        '13:00 (Grünprotein-Ernte): 25–30% Azolla abschöpfen + Hydroponik-Gerstenmatten an Tiere verfüttern',
        '17:00 (Gärrest-Rückführung): Flüssigdigestat direkt in Luzerne-, Gemüse- und Obsttropfbewässerung leiten',
      ],
      zh: [
        '07:30（清粪入沼）：收集鲜粪按1:1加水投喂沼气池，并将部分堆料投入蚯蚓/黑水虻床',
        '13:00（青绿蛋白采收）：捞取25–30%鲜满江红并收割水培大麦草替代精料投喂畜禽',
        '17:00（沼液还田闭环）：将洁净沼液引流回苜蓿、大棚蔬菜及果园滴灌系统',
      ],
    };
    return { feedingFrequency: 3, feedingTimes: times[lang] || times.en };
  }

  // Default: sheep, beef, layers, rabbits
  const times: Record<Language, string[]> = {
    ar: ['الصباح (7:00)', 'المساء (17:00)'],
    en: ['Morning (7:00 AM)', 'Evening (5:00 PM)'],
    fr: ['Matin (07:00)', 'Soir (17:00)'],
    es: ['Mañana (07:00)', 'Tarde (17:00)'],
    de: ['Morgens (07:00)', 'Abends (17:00)'],
    zh: ['早晨 (07:00)', '傍晚 (17:00)'],
  };
  return {
    feedingFrequency: 2,
    feedingTimes: times[lang] || times.en,
  };
}

function getLocalizedNote(lang: Language, ar: string, en: string, fr?: string, es?: string, de?: string, zh?: string): string {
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
    case 'en':
    default:
      return en;
  }
}

export function calculateFeed(
  species: Species,
  feedType: FeedType,
  input: CalculationInput,
  lang: Language = 'ar'
): CalculationResult | null {
  const rawWeight = parseFloat(normalizeDigits(input.weight));
  const parsedCount = parseInt(normalizeDigits(input.count), 10);
  const count = !isNaN(parsedCount) && parsedCount > 0 ? parsedCount : 1;
  const ageDays = parseFloat(normalizeDigits(input.age));
  const tempC = input.ambientTemp ? parseFloat(normalizeDigits(input.ambientTemp)) : NaN;
  const prodYield = input.productionYield ? parseFloat(normalizeDigits(input.productionYield)) : NaN;

  const rawCustomFcr = normalizeDigits(input.customFcr);
  const fcr = input.useCustomFcr && rawCustomFcr
    ? parseFloat(rawCustomFcr)
    : species.defaultFcr;

  if (isNaN(rawWeight) || rawWeight <= 0 || isNaN(fcr) || fcr <= 0) {
    return null;
  }

  // Convert weight to kg internally for thermal/production/water physiology, keep output in selected weightUnit.
  // Non-mass volumetric/unit species (offgrid L/s, m³, m², eggs, pts & liquid EM/vinegar L) are never lb-scaled.
  const isNonMassInput =
    species.category === 'offgrid' ||
    species.id === 'vinegar_probiotic_em' ||
    species.id === 'protected_vegetables';
  const isLb = !isNonMassInput && input.weightUnit === 'lb';
  const weightKg = isLb ? rawWeight * 0.45359237 : rawWeight;

  // 1. Age-Stage Multiplier & Growth Phase
  let ageFactor = 1.0;
  let stageLabel = getLocalizedNote(lang, 'المرحلة القياسية', 'Standard Phase', 'Phase standard', 'Fase estándar', 'Standardphase', '标准阶段');
  const notes: string[] = [];
  const isBiologicalFeedingSpecies =
    species.category !== 'agro' &&
    species.category !== 'offgrid' &&
    species.id !== 'poultry_hatchery' &&
    species.id !== 'protected_vegetables' &&
    species.id !== 'marine_fishing' &&
    species.id !== 'inland_fishing';

  if (isBiologicalFeedingSpecies && !isNaN(ageDays) && ageDays > 0) {
    if (species.id === 'broiler') {
      if (ageDays <= 10) {
        ageFactor = 1.32;
        stageLabel = getLocalizedNote(lang, 'بادي (0–10 يوم)', 'Starter (0–10d)', 'Démarrage (0–10j)', 'Inicio (0–10d)', 'Starter (0–10T)', '育雏期 (0–10天)');
      } else if (ageDays <= 24) {
        ageFactor = 1.12;
        stageLabel = getLocalizedNote(lang, 'نامي (11–24 يوم)', 'Grower (11–24d)', 'Croissance (11–24j)', 'Crecimiento (11–24d)', 'Grower (11–24T)', '生长期 (11–24天)');
      } else {
        ageFactor = 0.96;
        stageLabel = getLocalizedNote(lang, 'ناهي (25+ يوم)', 'Finisher (25+d)', 'Finition (25+j)', 'Finalizador (25+d)', 'Finisher (25+T)', '育肥期 (25+天)');
      }
    } else if (species.id === 'layer') {
      if (ageDays <= 28) {
        ageFactor = 0.72;
        stageLabel = getLocalizedNote(lang, 'بادي صيصان البياض (0–4 أسابيع)', 'Chick Starter (0–4 wks)', 'Démarrage (0–4 sem)', 'Inicio (0–4 sem)', 'Kükenstarter (0–4 Wo)', '蛋雏开口期 (0–4周)');
      } else if (ageDays <= 70) {
        ageFactor = 0.80;
        stageLabel = getLocalizedNote(lang, 'نامي بوليت (5–10 أسابيع)', 'Pullet Grower (5–10 wks)', 'Poulette croissance (5–10 sem)', 'Pollita crecimiento (5–10 sem)', 'Aufzucht (5–10 Wo)', '育成生长期 (5–10周)');
      } else if (ageDays <= 112) {
        ageFactor = 0.86;
        stageLabel = getLocalizedNote(lang, 'تطوير بوليت (11–16 أسبوعاً)', 'Pullet Developer (11–16 wks)', 'Poulette développement (11–16 sem)', 'Pollita desarrollo (11–16 sem)', 'Entwicklung (11–16 Wo)', '育成后期 (11–16周)');
      } else if (ageDays <= 130) {
        ageFactor = 0.94;
        stageLabel = getLocalizedNote(lang, 'ما قبل التبشير Pre-Lay (17–18 أسبوعاً)', 'Pre-Lay (17–18 wks)', 'Pré-ponte (17–18 sem)', 'Pre-postura (17–18 sem)', 'Vorlegephase (17–18 Wo)', '预产过渡期 (17–18周)');
      } else if (ageDays <= 320) {
        ageFactor = 1.05;
        stageLabel = getLocalizedNote(lang, 'ذروة إنتاج البيض Phase 1', 'Peak Lay Phase 1', 'Pic de ponte Phase 1', 'Pico de postura Fase 1', 'Legehochphase 1', '产蛋高峰期');
      } else {
        ageFactor = 0.97;
        stageLabel = getLocalizedNote(lang, 'إنتاج متأخر Phase 2 (46+ أسبوع)', 'Late Lay Phase 2 (46+ wks)', 'Fin de ponte Phase 2', 'Postura tardía Fase 2', 'Spätphase 2 (46+ Wo)', '产蛋后期 (46周+)');
      }
    } else if (species.category === 'aquatic') {
      if (ageDays <= 45 || weightKg < 0.05) {
        ageFactor = 1.38;
        stageLabel = getLocalizedNote(lang, 'إصبعيات سريعة النمو', 'Fingerlings', 'Alevins', 'Alevines', 'Jungfische', '鱼苗期');
      } else if (ageDays <= 120 || weightKg < 0.25) {
        ageFactor = 1.08;
        stageLabel = getLocalizedNote(lang, 'مرحلة التسمين الوسطى', 'Grow-out', 'Grossissement', 'Engorde medio', 'Wachstumsphase', '中鱼育肥期');
      } else {
        ageFactor = 0.86;
        stageLabel = getLocalizedNote(lang, 'تسمين نهائي قبل التسويق', 'Market Finish', 'Finition', 'Cosecha', 'Endmast', '上市育肥期');
      }
    } else if (species.id === 'sheep' || species.id === 'beef_cow' || species.id === 'rabbit') {
      if (ageDays <= 60) {
        ageFactor = 1.18;
        stageLabel = getLocalizedNote(lang, 'فطام ونمو مبكر', 'Early Grower', 'Post-sevrage', 'Recría temprana', 'Frühmast', '断奶幼畜期');
      } else if (ageDays <= 180) {
        ageFactor = 1.04;
        stageLabel = getLocalizedNote(lang, 'تسمين مكثف', 'Intensive Fattening', 'Engraissement', 'Engorde intensivo', 'Intensivmast', '快速育肥期');
      } else {
        ageFactor = 0.94;
        stageLabel = getLocalizedNote(lang, 'تشطيب وتسويق', 'Finisher Stage', 'Finition', 'Acabado', 'Endmast', '出栏育肥期');
      }
    }
    notes.push(
      getLocalizedNote(
        lang,
        `ضبط العمر (${ageDays} يوم): تم تكييف معدل التغذية لمرحلة "${stageLabel}"`,
        `Age-adjusted (${ageDays}d): feeding curve calibrated for "${stageLabel}"`,
        `Ajusté selon l'âge (${ageDays}j) : phase "${stageLabel}"`,
        `Ajustado por edad (${ageDays}d): fase "${stageLabel}"`,
        `Alterskorrektur (${ageDays}T): Phase "${stageLabel}"`,
        `日龄校准 (${ageDays}天)：按"${stageLabel}"营养曲线调整`
      )
    );
  }

  // 2. Ambient / Water Temperature Factor
  let tempFactor = 1.0;
  let tempAdjustmentPct = 0;
  let waterTempMultiplier = 1.0;

  if (!isNaN(tempC)) {
    if (species.id === 'pikeperch_trout') {
      const isPikeperch = feedType.id === 'pikeperch_ras_48';
      if (tempC < 8) {
        tempFactor = 0.55;
        notes.push(getLocalizedNote(lang, `❄️ ماء بارد جداً (${tempC}°م): خفض تغذية التروتة/الساندر إلى 55%`, `❄️ Very cold water (${tempC}°C): trim trout/pikeperch feed to 55%`));
      } else if (tempC <= (isPikeperch ? 24 : 18)) {
        tempFactor = 1.0;
        notes.push(getLocalizedNote(lang, `✅ حرارة المياه الباردة/المعتدلة مثالية (${tempC}°م): أقصى كفاءة تحويل (${isPikeperch ? '18–24°م للساندر' : '10–17°م للتروتة'})`, `✅ Optimal coolwater zone (${tempC}°C): peak growth conversion (${isPikeperch ? '18–24°C Pikeperch' : '10–17°C Trout'})`));
      } else {
        tempFactor = tempC > 25 ? 0.35 : 0.7;
        notes.push(getLocalizedNote(lang, `🔥 تنبيه حراري قاتل (${tempC}°م): المياه الدافئة تسبب نقص الأكسجين الحاد للتروتة (>20°م) والساندر (>25°م) — خفّض/أوقف العلف وزد التهوية فوراً!`, `🔥 Critical heat stress (${tempC}°C): reduce/halt feeding above 20°C (trout) or 25°C (pikeperch) & boost oxygen!`));
      }
    } else if (
      species.category === 'aquatic' &&
      species.id !== 'marine_fishing' &&
      species.id !== 'inland_fishing'
    ) {
      if (tempC < 16) {
        tempFactor = 0.45;
        notes.push(getLocalizedNote(lang, `⚠️ حرارة الماء منخفضة (${tempC}°م): خفض العلف لـ 45% لتفادي تعفن الأعلاف`, `⚠️ Cold water (${tempC}°C): ration reduced to 45% to prevent feed waste`));
      } else if (tempC < 22) {
        tempFactor = 0.78;
        notes.push(getLocalizedNote(lang, `حرارة الماء معتدلة-باردة (${tempC}°م): تقليل الحصة 22%`, `Cool water (${tempC}°C): intake adjusted -22%`));
      } else if (tempC <= 30) {
        tempFactor = 1.0;
        notes.push(getLocalizedNote(lang, `✅ حرارة الماء مثالية (${tempC}°م): أقصى كفاءة تحويل غذائي`, `✅ Optimal water temp (${tempC}°C): peak metabolic conversion`));
      } else {
        tempFactor = 0.80;
        notes.push(getLocalizedNote(lang, `🔥 إجهاد حراري مائي (${tempC}°م): خفّض العلف 20% وشغّل الهوايات (الأكسجين الذائب)`, `🔥 Warm water stress (${tempC}°C): cut feed 20% & run aerators`));
      }
    } else if (species.id === 'poultry_hatchery') {
      if (tempC >= 37.0 && tempC <= 38.0) {
        notes.push(getLocalizedNote(lang, `✅ حرارة الفقاسة مثالية (${tempC}°م): نمو جنيني متوازن (37.7°م للحضانة و37.2°م أيام التفقيس)`, `✅ Optimal incubator temp (${tempC}°C): steady embryonic development (37.7°C setter / 37.2°C hatcher)`));
      } else if (tempC < 37.0) {
        notes.push(getLocalizedNote(lang, `❄️ تنبيه: حرارة الفقاسة منخفضة (${tempC}°م) — تؤخر التفقيس وتضعف الصيصان؛ اضبطها على 37.6–37.8°م`, `❄️ Incubator too cool (${tempC}°C): delays hatch and lowers chick vigor — set to 37.6–37.8°C`));
      } else {
        notes.push(getLocalizedNote(lang, `🔥 خطر قاتل على الأجنة (${tempC}°م): فوق 38.2°م يسبب التفقيس المبكر والتشوهات؛ اضبط التبريد فوراً`, `🔥 Lethal overheat risk (${tempC}°C): exceeding 38.2°C causes early mortality & deformities`));
      }
    } else if (species.category === 'land' || species.category === 'specialty') {
      if (tempC < 10) {
        tempFactor = 1.10;
        notes.push(getLocalizedNote(lang, `❄️ طقس بارد (${tempC}°م): +10% طاقة إضافية للتدفئة والبقاء`, `❄️ Cold weather (${tempC}°C): +10% maintenance energy ration`));
      } else if (tempC > 34) {
        tempFactor = 0.86;
        waterTempMultiplier = 1.65;
        notes.push(getLocalizedNote(lang, `🔥 إجهاد حراري شديد (${tempC}°م): خفض العلف 14% نهاراً مع تقديم وجبة ليلية وماء بارد +65%`, `🔥 Severe heat stress (${tempC}°C): -14% daytime feed, feed at night & +65% cool water`));
      } else if (tempC > 28) {
        tempFactor = 0.93;
        waterTempMultiplier = 1.35;
        notes.push(getLocalizedNote(lang, `☀️ حرارة مرتفعة (${tempC}°م): خفض الحصة 7% وزيادة مياه الشرب 35%`, `☀️ Warm weather (${tempC}°C): -7% feed & +35% drinking water`));
      } else {
        notes.push(getLocalizedNote(lang, `✅ درجة حرارة مريحة (${tempC}°م): شهية وتحويل مثاليان`, `✅ Thermal comfort zone (${tempC}°C): optimal intake & FCR`));
      }
    } else if (species.category === 'agro') {
      if (species.id === 'cheese_making') {
        if (tempC >= 31 && tempC <= 37) {
          notes.push(getLocalizedNote(lang, `✅ حرارة الحليب مثالية للتجبن بالمنفحة (${tempC}°م): تخثر متماسك خلال 35–45 دقيقة`, `✅ Ideal milk renneting temp (${tempC}°C): firm curd set in 35–45 min`));
        } else if (tempC < 31) {
          notes.push(getLocalizedNote(lang, `❄️ حرارة الحليب منخفضة (${tempC}°م): ارفعها بلطف إلى 33–36°م لتفعيل المنفحة وبكتيريا البادئ`, `❄️ Milk too cool (${tempC}°C): warm gently to 33–36°C for clean coagulation`));
        } else {
          notes.push(getLocalizedNote(lang, `⚠️ حرارة عالية للمنفحة (${tempC}°م): برّد الحليب إلى 35°م قبل إضافة المنفحة حتى لا تضعف الإنزيمات`, `⚠️ Too hot for rennet (${tempC}°C): cool milk to 35°C before renneting`));
        }
      } else if (species.id === 'olive_oil') {
        if (tempC <= 27) {
          notes.push(getLocalizedNote(lang, `✅ حرارة العجن مثالية للعصر البارد (${tempC}°م ≤ 27°م): زيت بكر ممتاز EVOO غني بالبوليفينولات`, `✅ True Cold-Pressed olive temp (${tempC}°C ≤ 27°C): preserves polyphenols & EVOO grade`));
        } else {
          notes.push(getLocalizedNote(lang, `🔥 تنبيه: الحرارة (${tempC}°م) فوق حد العصر البارد (27°م) — تقلل الجودة والنكهة والعمر التخزيني`, `🔥 Warning: ${tempC}°C exceeds 27°C Cold-Press limit — reduce malaxation heat`));
        }
      } else if (species.id === 'feed_pelleting') {
        if (tempC >= 75 && tempC <= 85) {
          notes.push(getLocalizedNote(lang, `✅ حرارة التبخير مثالية للكبس (${tempC}°م): تجلطن ممتاز للنشا وتعقيم من البكتيريا مع حفظ الفيتامينات`, `✅ Optimal pellet conditioning temp (${tempC}°C): full starch gelatinization & hygiene without vitamin scorch`));
        } else if (tempC < 75) {
          notes.push(getLocalizedNote(lang, `⚠️ حرارة التبخير منخفضة (${tempC}°م): قد تتفتت المحببات بسهولة — ارفع البخار إلى 78–82°م`, `⚠️ Low conditioning temp (${tempC}°C): weak pellet durability — aim steam for 78–82°C`));
        } else {
          notes.push(getLocalizedNote(lang, `🔥 تنبيه: حرارة التبخير مرتفعة (${tempC}°م) — قد تدمر الليسين والفيتامينات وترفع استهلاك الكهرباء`, `🔥 Conditioning too hot (${tempC}°C): risks lysine binding & vitamin degradation`));
        }
      } else if (species.id === 'botanical_perfumery') {
        if (tempC >= 10 && tempC <= 18) {
          notes.push(getLocalizedNote(lang, `✅ حرارة التعتيق العطري مثالية (${tempC}°م): اندماج متناغم للنوتات دون تطاير المقدمة`, `✅ Ideal fragrance maceration temp (${tempC}°C): smooth blending without top-note evaporation`));
        } else if (tempC > 24) {
          notes.push(getLocalizedNote(lang, `🔥 تنبيه: حرارة التعتيق (${tempC}°م) مرتفعة وتؤكسد الزيوت العطرية — انقل القوارير إلى مكان مظلم بارد 12–16°م`, `🔥 Warm maceration alert (${tempC}°C): accelerates top-note loss — move batch to dark 12–16°C storage`));
        } else {
          notes.push(getLocalizedNote(lang, `❄️ حرارة مناسبة للترشيح البارد وفصل الشموع (${tempC}°م)`, `❄️ Good chill-filtering temperature (${tempC}°C) to clarify botanical waxes cleanly`));
        }
      } else if (species.id === 'natural_soap_cosmetics') {
        if (tempC >= 34 && tempC <= 46) {
          notes.push(getLocalizedNote(lang, `✅ حرارة مزج الصودا والزيوت مثالية (${tempC}°م): أثر سلس وقوالب متماسكة بدون انفصال أو بركان`, `✅ Ideal soap mixing temp (${tempC}°C): smooth trace without separation or overheating`));
        } else if (tempC < 34) {
          notes.push(getLocalizedNote(lang, `❄️ حرارة باردة (${tempC}°م) — ممتازة لصابون حليب الماعز لمنع اسمرار السكريات، لكن راقب تجانس شمع النحل`, `❄️ Cool blend (${tempC}°C): protects milk sugars from scorching; watch hard oil solidifying`));
        } else {
          notes.push(getLocalizedNote(lang, `🔥 تنبيه (${tempC}°م): برّد خليط الصودا والزيوت حتى 40°م لتفادي التسارع المفاجئ أو احتراق العطور`, `🔥 Too warm (${tempC}°C): let oils & lye cool to ~40°C to prevent volcano overheating`));
        }
      } else if (species.id === 'cold_oil_seeds') {
        if (tempC <= 42) {
          notes.push(getLocalizedNote(lang, `✅ حرارة العصر باردة مثالية (${tempC}°م ≤ 42°م): زيت بكر خام غني بفيتامين E ومضادات الأكسدة`, `✅ True Cold-Pressed seed temp (${tempC}°C ≤ 42°C): preserves vitamins & active phytonutrients`));
        } else {
          notes.push(getLocalizedNote(lang, `🔥 تحذير: حرارة العصار (${tempC}°م) تفوق 42°م — خفّف سرعة اللولب للحفاظ على تصنيف البكر البارد`, `🔥 Warning (${tempC}°C > 42°C): slow down expeller speed to protect cold-pressed oil quality`));
        }
      } else if (species.id === 'biogas_biofertilizer') {
        if (tempC >= 32 && tempC <= 39) {
          notes.push(getLocalizedNote(lang, `✅ نطاق حرارة متوسطي مثالي لبكتيريا الميثان (${tempC}°م): ذروة إنتاج البيوغاز`, `✅ Peak mesophilic methane digestion (${tempC}°C): maximum daily biogas yield`));
        } else if (tempC < 20) {
          tempFactor = 0.55;
          notes.push(getLocalizedNote(lang, `❄️ شتاء بارد (${tempC}°م): ينخفض إنتاج الغاز ~45% — اعزل الهاضم بالبوليسترين أو سخّنه شمسياً`, `❄️ Cold slurry (${tempC}°C): methane rate drops ~45% — insulate tank or use solar water warming`));
        } else {
          notes.push(getLocalizedNote(lang, `🌡️ نشاط بكتيري متوسط (${tempC}°م): إنتاج مستقر في الهاضم اللاهوائي`, `🌡️ Moderate digester activity (${tempC}°C): steady anaerobic fermentation`));
        }
      } else if (species.id === 'wool_yarn_mill') {
        if (tempC >= 57 && tempC <= 63) {
          notes.push(getLocalizedNote(lang, `✅ حرارة الغسل مثالية (${tempC}°م): يذوب شمع اللانولين بسهولة دون إتلاف قشور الصوف أو تلبّده`, `✅ Ideal wool scouring temp (${tempC}°C): melts raw lanolin cleanly without felting scales`));
        } else if (tempC < 52) {
          notes.push(getLocalizedNote(lang, `❄️ ماء الغسل بارد (${tempC}°م): يتجمد اللانولين على الصوف — ارفع الحرارة إلى 58–62°م لتنظيف ناصع`, `❄️ Scour water too cool (${tempC}°C): lanolin re-sticks to fleece — warm tubs to 58–62°C`));
        } else if (tempC > 68) {
          notes.push(getLocalizedNote(lang, `🔥 حرارة الغسل مرتفعة (${tempC}°م): تزيد خطر تلبّد الصوف واصفراره — اخفضها إلى 58–62°م`, `🔥 Scour water too hot (${tempC}°C): risks yellowing and rapid felting — lower to 58–62°C`));
        }
      } else {
        notes.push(getLocalizedNote(lang, `🌡️ حرارة العملية المسجلة: ${tempC}°م`, `🌡️ Process temperature logged: ${tempC}°C`));
      }
    }
    tempAdjustmentPct = Math.round((tempFactor - 1) * 100);
  }

  // 3. Production Yield Factor (Milk L/day or Egg Lay %) & Agro-Processing Calibration
  let productionSupplementKg = 0;
  let productionMultiplier = 1.0;

  if (species.category === 'agro') {
    const batchInputTotalKg = weightKg * count;
    if (species.id === 'cheese_making') {
      if (feedType.id === 'cheese_soft_white') productionMultiplier = 1.40; // ~17.5% yield
      else if (feedType.id === 'cheese_mozzarella_pasta') productionMultiplier = 0.88; // ~11% yield
      else productionMultiplier = 0.84; // ~10.5% hard aged/feta
      const estCheeseKg = batchInputTotalKg * species.feedingRate * productionMultiplier;
      const estWheyL = Math.max(0, batchInputTotalKg - estCheeseKg);
      const rennetMl = (batchInputTotalKg / 10) * (feedType.id === 'cheese_soft_white' ? 2.2 : 2.5);
      const cacl2G = (batchInputTotalKg / 10) * 2.0;
      const saltKg = estCheeseKg * (feedType.id === 'cheese_aged_cheddar_feta' ? 0.032 : 0.022);
      stageLabel = feedType.id === 'cheese_soft_white'
        ? getLocalizedNote(lang, 'تصنيع جبن أبيض طري / بلدي', 'Fresh White Cheese Batch', 'Fromage Frais', 'Queso Fresco', 'Frischkäse', '鲜软白奶酪工艺')
        : feedType.id === 'cheese_mozzarella_pasta'
        ? getLocalizedNote(lang, 'تصنيع موتزاريلا / حلوم (شد ساخن)', 'Mozzarella / Pasta Filata', 'Mozzarella Filée', 'Mozzarella Hilado', 'Mozzarella Pasta Filata', '马苏里拉拉伸工艺')
        : getLocalizedNote(lang, 'تصنيع فيتا / شيدر معتق', 'Aged Hard / Brined Feta', 'Feta / Affiné', 'Curado / Feta', 'Hartkäse / Feta', '成熟硬酪/菲达工艺');
      notes.push(
        getLocalizedNote(
          lang,
          `🧀 ناتج الجبن التقديري: ~${estCheeseKg.toFixed(1)} كجم | الشرش الثانوي (للعلف): ~${estWheyL.toFixed(1)} لتر`,
          `🧀 Expected Cheese Yield: ~${estCheeseKg.toFixed(1)} kg | Sweet Whey byproduct: ~${estWheyL.toFixed(1)} L`
        ),
        getLocalizedNote(
          lang,
          `🧪 المضافات الدقيقة لدفعة ${batchInputTotalKg.toFixed(0)} لتر حليب: المنفحة السائلة ${rennetMl.toFixed(1)} مل | كلوريد الكالسيوم CaCl₂: ${cacl2G.toFixed(1)} جم | ملح خالٍ من اليود: ${(saltKg * 1000).toFixed(0)} جم`,
          `🧪 Exact Batch Additives (${batchInputTotalKg.toFixed(0)} L milk): Rennet ${rennetMl.toFixed(1)} mL | CaCl₂ ${cacl2G.toFixed(1)} g | Non-iodized salt ${(saltKg * 1000).toFixed(0)} g`
        )
      );
    } else if (species.id === 'olive_oil') {
      if (feedType.id === 'olive_evoo_early') productionMultiplier = 0.87; // ~16.5% early oil
      else if (feedType.id === 'olive_mature_high_yield') productionMultiplier = 1.15; // ~22% mature oil
      else productionMultiplier = 2.40; // ~45% olive pomace feed cake recovery
      const estOutputKg = batchInputTotalKg * species.feedingRate * productionMultiplier;
      const estPomaceKg = batchInputTotalKg * 0.45;
      notes.push(
        getLocalizedNote(
          lang,
          `🫒 المردود المتوقع للدفعة (${batchInputTotalKg.toFixed(0)} كجم زيتون): ~${estOutputKg.toFixed(1)} كجم ناتج رئيسي | الجفت العلفي المتبقي: ~${estPomaceKg.toFixed(0)} كجم`,
          `🫒 Batch Output (${batchInputTotalKg.toFixed(0)} kg olives): ~${estOutputKg.toFixed(1)} kg primary yield | Livestock Pomace Cake: ~${estPomaceKg.toFixed(0)} kg`
        )
      );
    } else if (species.id === 'dairy_butter_ghee') {
      if (feedType.id === 'butter_cultured_raw') productionMultiplier = 0.88; // ~4.8% from whole milk
      else if (feedType.id === 'ghee_clarified_traditional') productionMultiplier = 0.70; // ~3.85% anhydrous ghee from milk
      else productionMultiplier = 16.8; // ~92% probiotic laban/yogurt yield
      const estDairyKg = batchInputTotalKg * species.feedingRate * productionMultiplier;
      notes.push(
        getLocalizedNote(
          lang,
          `🧈 ناتج التصنيع التقديري من ${batchInputTotalKg.toFixed(0)} لتر حليب: ~${estDairyKg.toFixed(1)} كجم منتج جاهز (+ لبن مخيض/شرش طازج)`,
          `🧈 Estimated Output from ${batchInputTotalKg.toFixed(0)} L raw milk: ~${estDairyKg.toFixed(1)} kg finished dairy product`
        )
      );
    } else if (species.id === 'essential_oils') {
      if (feedType.id === 'hydro_rose_orange_blossom') productionMultiplier = 22.0; // high hydrosol floral water yield (~40%)
      else if (feedType.id === 'hydro_mint_eucalyptus') productionMultiplier = 0.82; // ~1.5% EO
      else productionMultiplier = 1.0; // ~1.8% rosemary/lavender EO
      const estOilKg = batchInputTotalKg * species.feedingRate * productionMultiplier;
      const estHydrosolL = batchInputTotalKg * 0.85;
      notes.push(
        getLocalizedNote(
          lang,
          `🌿 ناتج التقطير لـ ${batchInputTotalKg.toFixed(0)} كجم عشب: ~${estOilKg.toFixed(2)} كجم ناتج أساسي (~${(estOilKg * 1000).toFixed(0)} جم/مل) + ماء عطري مقطر ~${estHydrosolL.toFixed(0)} لتر`,
          `🌿 Distillation Yield (${batchInputTotalKg.toFixed(0)} kg herbs): ~${estOilKg.toFixed(2)} kg (~${(estOilKg * 1000).toFixed(0)} mL) + ~${estHydrosolL.toFixed(0)} L floral hydrosol`
        )
      );
    } else if (species.id === 'agro_preserves') {
      if (feedType.id === 'dried_figs_dates_tomato') productionMultiplier = 0.88; // ~22% dry yield
      else if (feedType.id === 'agro_fruit_jam_confit') productionMultiplier = 2.60; // ~65% jam yield with fruit sugar
      else productionMultiplier = 3.60; // ~90% brined pickled olives
      const estPreservesKg = batchInputTotalKg * species.feedingRate * productionMultiplier;
      const brineSaltKg = feedType.id === 'agro_olives_pickles_brine' ? batchInputTotalKg * 0.055 : 0;
      notes.push(
        getLocalizedNote(
          lang,
          `🍅 الصافي النهائي لـ ${batchInputTotalKg.toFixed(0)} كجم ثمار: ~${estPreservesKg.toFixed(1)} كجم منتج نهائي${brineSaltKg > 0 ? ` | ملح خشن للمحلول 9%: ${brineSaltKg.toFixed(1)} كجم` : ''}`,
          `🍅 Net Final Preserve (${batchInputTotalKg.toFixed(0)} kg fresh produce): ~${estPreservesKg.toFixed(1)} kg finished product${brineSaltKg > 0 ? ` | Coarse sea salt: ${brineSaltKg.toFixed(1)} kg` : ''}`
        )
      );
    } else if (species.id === 'feed_pelleting') {
      if (feedType.id === 'pellet_poultry_dairy') productionMultiplier = 1.0; // 96% net pellet yield
      else if (feedType.id === 'corn_alfalfa_silage') productionMultiplier = 0.9375; // ~90% stabilized silage
      else productionMultiplier = 1.02; // ~98% UMMB block
      const estNetKg = batchInputTotalKg * species.feedingRate * productionMultiplier;
      const binderOrInoculant =
        feedType.id === 'corn_alfalfa_silage'
          ? `دبس مخفف ~${(batchInputTotalKg * 0.03).toFixed(1)} كجم + لقاح لاكتيك ${(batchInputTotalKg * 0.005).toFixed(2)} جم`
          : feedType.id === 'uroa_molasses_blocks'
          ? `مولاس ${(batchInputTotalKg * 0.40).toFixed(0)} كجم | يوريا علفية ${(batchInputTotalKg * 0.10).toFixed(1)} كجم | كلس/إسمنت ${(batchInputTotalKg * 0.10).toFixed(1)} كجم`
          : `إضافة بخار جاف ~${(batchInputTotalKg * 0.045).toFixed(1)} كجم (ماء/بخار تبريد لاحق)`;
      const binderEn =
        feedType.id === 'corn_alfalfa_silage'
          ? `Molasses ~${(batchInputTotalKg * 0.03).toFixed(1)} kg + LAB inoculant ${(batchInputTotalKg * 0.005).toFixed(2)} g`
          : feedType.id === 'uroa_molasses_blocks'
          ? `Molasses ${(batchInputTotalKg * 0.40).toFixed(0)} kg | Urea ${(batchInputTotalKg * 0.10).toFixed(1)} kg | CaO binder ${(batchInputTotalKg * 0.10).toFixed(1)} kg`
          : `Steam moisture injection ~${(batchInputTotalKg * 0.045).toFixed(1)} kg before counter-flow cooling`;
      notes.push(
        getLocalizedNote(
          lang,
          `🏭 صافي الإنتاج للدفعة (${batchInputTotalKg.toFixed(0)} كجم خام): ~${estNetKg.toFixed(1)} كجم منتج متماسك | ${binderOrInoculant}`,
          `🏭 Net Batch Yield (${batchInputTotalKg.toFixed(0)} kg input): ~${estNetKg.toFixed(1)} kg finished feed | ${binderEn}`
        )
      );
    } else if (species.id === 'bee_products') {
      if (feedType.id === 'bee_propolis_tincture') productionMultiplier = 0.65; // ~29% extractable resin yield in tincture
      else if (feedType.id === 'bee_royal_jelly_fresh') productionMultiplier = 0.11; // ~50g per royal jelly frame/unit
      else productionMultiplier = 1.0; // ~45% cleaned pollen/wax yield per crude harvest
      const estBeeKg = batchInputTotalKg * species.feedingRate * productionMultiplier;
      const solventNoteAr = feedType.id === 'bee_propolis_tincture'
        ? ` | كحول طبي 70° للنقع (1:3): ${(batchInputTotalKg * 3.0).toFixed(1)} لتر`
        : feedType.id === 'bee_royal_jelly_fresh'
        ? ` | إمكانية خلط عسل ملكي (2.5%): ~${(estBeeKg * 40).toFixed(1)} كجم عسل مدعم`
        : '';
      const solventNoteEn = feedType.id === 'bee_propolis_tincture'
        ? ` | 70% Neutral Spirit (1:3 soak): ${(batchInputTotalKg * 3.0).toFixed(1)} L`
        : feedType.id === 'bee_royal_jelly_fresh'
        ? ` | 2.5% Royal Honey blend potential: ~${(estBeeKg * 40).toFixed(1)} kg`
        : '';
      notes.push(
        getLocalizedNote(
          lang,
          `💎 المردود الصافي لمنتجات النحل: ~${estBeeKg.toFixed(2)} كجم/لتر مركز طبيعي${solventNoteAr}`,
          `💎 Net Hive Product Output: ~${estBeeKg.toFixed(2)} kg/L pure yield${solventNoteEn}`
        )
      );
    } else if (species.id === 'date_palm_processing') {
      if (feedType.id === 'date_syrup_dibs') productionMultiplier = 0.96; // ~48% dibs syrup
      else if (feedType.id === 'date_paste_pitted') productionMultiplier = 1.66; // ~83% pitted paste
      else productionMultiplier = 3.0; // ~150% volumetric natural date vinegar (diluted 1:2 prior to ferment)
      const estDateKg = batchInputTotalKg * species.feedingRate * productionMultiplier;
      const pitMealKg = batchInputTotalKg * 0.14;
      notes.push(
        getLocalizedNote(
          lang,
          `🌴 الصافي المتوقع من ${batchInputTotalKg.toFixed(0)} كجم تمر: ~${estDateKg.toFixed(1)} كجم/لتر | نوى التمر المسترجع لعلف المواشي: ~${pitMealKg.toFixed(1)} كجم`,
          `🌴 Net Yield from ${batchInputTotalKg.toFixed(0)} kg dates: ~${estDateKg.toFixed(1)} kg/L | Recovered date pit meal (ruminant feed): ~${pitMealKg.toFixed(1)} kg`
        )
      );
    } else if (species.id === 'botanical_perfumery') {
      const batchMl = batchInputTotalKg; // weight field represents total batch mL/g
      const oilPct = feedType.id === 'perfume_edp_alcohol' ? 0.20 : feedType.id === 'perfume_oil_attar' ? 0.35 : 0.08;
      productionMultiplier = oilPct / species.feedingRate; // make result dailyFeedTotal represent pure fragrance oil concentrate needed!
      const oilMl = batchMl * oilPct;
      const topNoteMl = oilMl * 0.20;
      const heartNoteMl = oilMl * 0.50;
      const baseNoteMl = oilMl * 0.30;
      const carrierMl = feedType.id === 'perfume_edp_alcohol' ? batchMl * 0.75 : feedType.id === 'perfume_oil_attar' ? batchMl * 0.63 : batchMl * 0.62;
      const hydrosolOrVitMl = Math.max(0, batchMl - oilMl - carrierMl);
      stageLabel = feedType.id === 'perfume_edp_alcohol'
        ? getLocalizedNote(lang, 'تركيبة أو دو بارفان (20% زيت عطري)', 'Eau de Parfum 20%', 'Eau de Parfum 20%', 'Eau de Parfum 20%', 'Eau de Parfum 20%', '植物浓香水 20%')
        : feedType.id === 'perfume_oil_attar'
        ? getLocalizedNote(lang, 'عطر زيتي خالٍ من الكحول (35%)', 'Alcohol-Free Oil Attar 35%', 'Parfum Huileux 35%', 'Attar en Aceite 35%', 'Parfümöl 35%', '无醇香油 35%')
        : getLocalizedNote(lang, 'كولونيا ومعطر هيدروسول (8%)', 'Botanical Cologne Mist 8%', 'Eau de Cologne 8%', 'Colonia Botánica 8%', 'Eau de Cologne 8%', '植物纯露古龙水 8%');
      notes.push(
        getLocalizedNote(
          lang,
          `🌸 تقسيمة دفعة ${batchMl.toFixed(0)} مل: إجمالي الزيت العطري النقي ${oilMl.toFixed(1)} مل (مقدمة 20%: ${topNoteMl.toFixed(1)} مل | قلب 50%: ${heartNoteMl.toFixed(1)} مل | قاعدة 30%: ${baseNoteMl.toFixed(1)} مل)`,
          `🌸 ${batchMl.toFixed(0)} mL Formula Pyramid: ${oilMl.toFixed(1)} mL Fragrance Oils (Top 20%: ${topNoteMl.toFixed(1)} mL | Heart 50%: ${heartNoteMl.toFixed(1)} mL | Base 30%: ${baseNoteMl.toFixed(1)} mL)`
        ),
        getLocalizedNote(
          lang,
          `🧪 الحامل والمثبت: ${feedType.id === 'perfume_oil_attar' ? 'زيت الجوجوبا/اللوز الحلو' : 'كحول عطري 96°'}: ${carrierMl.toFixed(1)} مل | ${feedType.id === 'perfume_oil_attar' ? 'فيتامين E' : 'ماء مقطر/هيدروسول زهر'}: ${hydrosolOrVitMl.toFixed(1)} مل (عبوات 50 مل ≈ ${Math.floor(batchMl / 50)} زجاجة)`,
          `🧪 Base & Solvent: ${feedType.id === 'perfume_oil_attar' ? 'Jojoba/Sweet Almond' : 'Perfumer Ethanol 96°'}: ${carrierMl.toFixed(1)} mL | ${feedType.id === 'perfume_oil_attar' ? 'Vitamin E' : 'Hydrosol/Pure Water'}: ${hydrosolOrVitMl.toFixed(1)} mL (~${Math.floor(batchMl / 50)} × 50mL bottles)`
        )
      );
    } else if (species.id === 'natural_soap_cosmetics') {
      const oilKg = batchInputTotalKg;
      const isPotash = feedType.id === 'soap_liquid_potash_balm';
      productionMultiplier = isPotash ? 1.27 : 1.0; // 1.75x liquid paste or 1.38x cured bar
      const lyeKg = isPotash ? oilKg * 0.210 : feedType.id === 'soap_goatmilk_honey' ? oilKg * 0.135 : oilKg * 0.128;
      const liquidKg = isPotash ? oilKg * 0.65 : oilKg * 0.30;
      const soapOutKg = oilKg * species.feedingRate * productionMultiplier;
      const eoGrams = oilKg * 25; // ~2.5% essential oil scenting
      notes.push(
        getLocalizedNote(
          lang,
          `🧼 ناتج الصابون التقديري لـ ${oilKg.toFixed(1)} كجم زيوت: ~${soapOutKg.toFixed(1)} كجم (~${Math.floor(soapOutKg * 10)} قطعة × 100 جم)`,
          `🧼 Estimated Soap Output (${oilKg.toFixed(1)} kg oils): ~${soapOutKg.toFixed(1)} kg (~${Math.floor(soapOutKg * 10)} × 100g bars)`
        ),
        getLocalizedNote(
          lang,
          `🧪 الميزان الدقيق (سوبرفات 5%): ${isPotash ? 'هيدروكسيد البوتاسيوم KOH (90%)' : 'صودا كاوية NaOH'}: ${(lyeKg * 1000).toFixed(0)} جم | ${feedType.id === 'soap_goatmilk_honey' ? 'حليب ماعز مجمد' : 'ماء مقطر/هيدروسول'}: ${(liquidKg * 1000).toFixed(0)} جم | زيت عطري 2.5%: ${eoGrams.toFixed(0)} جم`,
          `🧪 Exact Lye Mix (5% Superfat): ${isPotash ? 'KOH (90%)' : 'NaOH'}: ${(lyeKg * 1000).toFixed(0)} g | ${feedType.id === 'soap_goatmilk_honey' ? 'Frozen Goat Milk' : 'Distilled/Hydrosol Water'}: ${(liquidKg * 1000).toFixed(0)} g | Essential Oil: ${eoGrams.toFixed(0)} g`
        )
      );
    } else if (species.id === 'cold_oil_seeds') {
      if (feedType.id === 'seed_argan_almond_cosmetic') productionMultiplier = 1.58; // ~45%
      else if (feedType.id === 'seed_prickly_pear_flax') productionMultiplier = 0.85; // ~24% avg (flax 34% / prickly pear 8%)
      else productionMultiplier = 1.23; // ~35% black seed/sesame
      const estOilKg = batchInputTotalKg * species.feedingRate * productionMultiplier;
      const estCakeKg = Math.max(0, batchInputTotalKg - estOilKg);
      notes.push(
        getLocalizedNote(
          lang,
          `🌰 صافي الزيت البكر لـ ${batchInputTotalKg.toFixed(0)} كجم بذور: ~${estOilKg.toFixed(1)} كجم/لتر | الكسبة البروتينية للعلف (36% بروتين): ~${estCakeKg.toFixed(1)} كجم`,
          `🌰 Virgin Seed Oil Yield (${batchInputTotalKg.toFixed(0)} kg seeds): ~${estOilKg.toFixed(1)} kg/L | High-Protein Livestock Presscake: ~${estCakeKg.toFixed(1)} kg`
        )
      );
    } else if (species.id === 'biogas_biofertilizer') {
      const m3Rate = feedType.id === 'biogas_poultry_high_methane' ? 0.070 : feedType.id === 'biogas_compost_digestate' ? 0.062 : 0.042;
      productionMultiplier = m3Rate / species.feedingRate;
      const biogasM3 = batchInputTotalKg * m3Rate * tempFactor;
      const lpgEquivKg = biogasM3 * 0.45;
      const slurryWaterL = feedType.id === 'biogas_poultry_high_methane' ? batchInputTotalKg * 2.0 : batchInputTotalKg * 1.0;
      const digestateL = batchInputTotalKg * 0.85 + slurryWaterL;
      notes.push(
        getLocalizedNote(
          lang,
          `🔥 الغاز الحيوي اليومي المتوقع: ~${biogasM3.toFixed(1)} م³/يوم (يعادل ~${lpgEquivKg.toFixed(1)} كجم غاز بوتان/طهي يومياً!)`,
          `🔥 Daily Biogas Production: ~${biogasM3.toFixed(1)} m³/day (equals ~${lpgEquivKg.toFixed(1)} kg LPG cooking/heating fuel daily!)`
        ),
        getLocalizedNote(
          lang,
          `💧 ماء التخفيف المطلوب: ${slurryWaterL.toFixed(0)} لتر | السماد العضوي السائل NPK الناتج: ~${digestateL.toFixed(0)} لتر/يوم`,
          `💧 Dilution Water Needed: ${slurryWaterL.toFixed(0)} L | Pathogen-Free Liquid NPK Digestate: ~${digestateL.toFixed(0)} L/day`
        )
      );
    } else if (species.id === 'animal_manure_fertilizer') {
      const cureDays = !isNaN(ageDays) && ageDays > 0 ? ageDays : 21;
      const coreTempC = !isNaN(tempC) ? tempC : 60;
      const isPoultryPellet = feedType.id === 'manure_poultry_pelleted_npk';
      const isTea = feedType.id === 'manure_aerated_compost_tea';
      const carbonRatio = isPoultryPellet ? 0.35 : isTea ? 0.15 : 0.25;
      const strawWoodKg = batchInputTotalKg * carbonRatio;
      const fixativeKg = batchInputTotalKg * (isPoultryPellet ? 0.04 : 0.02);
      const outMultiplier = isTea ? 4.5 : isPoultryPellet ? 0.44 : 0.54;
      const estFertilizerYield = (batchInputTotalKg + strawWoodKg) * outMultiplier;
      productionMultiplier = outMultiplier / species.feedingRate;
      const addWaterL = isTea ? batchInputTotalKg * 4.5 : batchInputTotalKg * 0.22;
      const sanitationOk = coreTempC >= 55 && coreTempC <= 70;
      stageLabel = isTea
        ? getLocalizedNote(lang, `شاي كمبوست مؤكسج (${cureDays <= 4 ? cureDays : 2} يوم)`, `Aerated Tea Brew (48h)`)
        : sanitationOk
        ? getLocalizedNote(lang, `تعقيم حراري نشط ${coreTempC}°م (${cureDays} يوم)`, `Active Thermophilic ${coreTempC}°C (${cureDays}d)`)
        : getLocalizedNote(lang, `تخمير ونضج (${cureDays} يوم | ${coreTempC}°م)`, `Compost Cure (${cureDays}d | ${coreTempC}°C)`);
      notes.push(
        getLocalizedNote(
          lang,
          isTea
            ? `🌱 شاي الكمبوست الجاهز للتقطير: ~${estFertilizerYield.toFixed(0)} لتر | دبس السكر المغذي للميكروبات: ${(estFertilizerYield * 0.005).toFixed(1)} كجم`
            : `🌱 صافي السماد العضوي الناضج الناتج من ${batchInputTotalKg.toFixed(0)} كجم روث: ~${estFertilizerYield.toFixed(0)} كجم (${isPoultryPellet ? 'حبيبات جافة NPK 4-3-2.5' : 'دبال كمبوست خالٍ من الأعشاب'})`,
          isTea
            ? `🌱 Aerated Drip Compost Tea Output: ~${estFertilizerYield.toFixed(0)} L | Microbial Molasses Feed: ${(estFertilizerYield * 0.005).toFixed(1)} kg`
            : `🌱 Finished Organic Fertilizer from ${batchInputTotalKg.toFixed(0)} kg manure: ~${estFertilizerYield.toFixed(0)} kg (${isPoultryPellet ? 'Dry NPK 4-3-2.5 Pellets' : 'Weed-Free Humus Compost'})`
        ),
        getLocalizedNote(
          lang,
          `⚖️ موازنة C:N (28:1): أضف ${strawWoodKg.toFixed(0)} كجم تبن/نشارة + ${fixativeKg.toFixed(1)} كجم فحم حيوي/جبس لتثبيت النيتروجين + ${addWaterL.toFixed(0)} لتر ماء للترطيب المثالي 58%`,
          `⚖️ C:N 28:1 Balance: Blend ${strawWoodKg.toFixed(0)} kg straw/sawdust + ${fixativeKg.toFixed(1)} kg biochar/gypsum to lock N + ${addWaterL.toFixed(0)} L water for 58% moisture`
        )
      );
      if (!isTea && coreTempC < 55) {
        notes.push(
          getLocalizedNote(
            lang,
            `⚠️ حرارة الكومة (${coreTempC}°م) أقل من عتبة التعقيم (55°م): قلّب الكومة وزد التهوية أو النيتروجين لضمان قتل بذور الأعشاب والسالمونيلا`,
            `⚠️ Core Temp (${coreTempC}°C) below 55°C sanitation threshold: turn pile & balance moisture/N to kill weed seeds and pathogens`
          )
        );
      }
    } else if (species.id === 'charcoal_all_methods') {
      const targetTempC = !isNaN(tempC) ? tempC : 480;
      const isRetortLump = feedType.id === 'chr_lump_retort';
      const isBriquette = feedType.id === 'chr_compressed_briquettes';
      const isCubeShisha = feedType.id === 'chr_coconut_olive_shisha';
      const isBiocharTlud = feedType.id === 'chr_biochar_tlud';
      const yieldRatio = isBriquette
        ? 0.88 // pressing already-carbonized fines/pomace char + starch binder into briquettes
        : isCubeShisha
        ? 0.29 // dense coconut/almond/olive shell cubes
        : isBiocharTlud
        ? 0.26 // high-surface microporous biochar
        : 0.32; // double-drum smoke-free retort lump charcoal
      const estCharcoalKg = batchInputTotalKg * yieldRatio;
      const starchBinderKg = isBriquette || isCubeShisha ? estCharcoalKg * 0.07 : 0;
      const clayLubricantKg = isBriquette ? estCharcoalKg * 0.025 : 0;
      const mixWaterL = isBriquette || isCubeShisha ? estCharcoalKg * 0.28 : 0;
      const woodVinegarL = isBiocharTlud || isRetortLump ? batchInputTotalKg * 0.08 : 0;
      productionMultiplier = yieldRatio / species.feedingRate;
      stageLabel = isBriquette
        ? getLocalizedNote(lang, 'تصنيع الفحم المضغوط (Briquettes)', 'Compressed Charcoal Briquettes')
        : isCubeShisha
        ? getLocalizedNote(lang, 'فحم المكعبات الفاخر (قشور/جفت)', 'Premium Nut/Olive Shell Cubes')
        : isBiocharTlud
        ? getLocalizedNote(lang, 'الفحم الحيوي TLUD + خل خشبي', 'TLUD Biochar + Wood Vinegar')
        : getLocalizedNote(lang, 'الفحم العادي بالبرميل المزدوج (Retort)', 'Smoke-Free Retort Lump Charcoal');
      notes.push(
        getLocalizedNote(
          lang,
          isBriquette
            ? `🪨 فحم مضغوط صافي الناتج من ${batchInputTotalKg.toFixed(0)} كجم بودرة فحم: ~${estCharcoalKg.toFixed(1)} كجم قوالب صلبة | النشا المطبوخ الرابط (7%): ${starchBinderKg.toFixed(1)} كجم | طين أبيض: ${clayLubricantKg.toFixed(1)} كجم + ${mixWaterL.toFixed(0)} لتر ماء`
            : isCubeShisha
            ? `🪨 مكعبات شواء/شيشة صافية من ${batchInputTotalKg.toFixed(0)} كجم قشور لوز/جفت زيتون خام: ~${estCharcoalKg.toFixed(1)} كجم (رماد <3%) | النشا المطبوخ (7%): ${starchBinderKg.toFixed(1)} كجم + ${mixWaterL.toFixed(0)} لتر ماء للعجن`
            : isBiocharTlud
            ? `🪨 فحم حيوي للتربة والكمبوست: ~${estCharcoalKg.toFixed(1)} كجم + تقطير الخل الخشبي المبيد الطبيعي: ~${woodVinegarL.toFixed(1)} لتر (يكفي لرش عشرات الدونمات!)`
            : `🪨 الفحم العادي المطور (Retort بلا دخان) من ${batchInputTotalKg.toFixed(0)} كجم خشب: ~${estCharcoalKg.toFixed(1)} كجم (مردود ~32% ضعف الحفرة!) + إمكانية تقطير ~${woodVinegarL.toFixed(0)} لتر خل خشبي`,
          isBriquette
            ? `🪨 Net Compressed Briquettes from ${batchInputTotalKg.toFixed(0)} kg char fines: ~${estCharcoalKg.toFixed(1)} kg dense blocks | Cooked Starch Binder (7%): ${starchBinderKg.toFixed(1)} kg | White Clay: ${clayLubricantKg.toFixed(1)} kg + ${mixWaterL.toFixed(0)} L water`
            : isCubeShisha
            ? `🪨 Premium Shell Cubes from ${batchInputTotalKg.toFixed(0)} kg raw pits/shells: ~${estCharcoalKg.toFixed(1)} kg (<3% white ash) | Cooked Starch (7%): ${starchBinderKg.toFixed(1)} kg + ${mixWaterL.toFixed(0)} L kneading water`
            : isBiocharTlud
            ? `🪨 Agricultural Soil Biochar Output: ~${estCharcoalKg.toFixed(1)} kg + Condensed Natural Wood Vinegar Pesticide: ~${woodVinegarL.toFixed(1)} L`
            : `🪨 Double-Drum Retort Lump Charcoal from ${batchInputTotalKg.toFixed(0)} kg dry wood: ~${estCharcoalKg.toFixed(1)} kg (~32% yield — double earth pits!) + ~${woodVinegarL.toFixed(0)} L wood vinegar`
        ),
        getLocalizedNote(
          lang,
          isBriquette || isCubeShisha
            ? `🔥 سر التماسك: اطحن التراب <1 مم، اطبخ النشا في الماء المغلي ليصبح غراءً شفافاً قبل العجن، وجفف المكعبات عند 65°م حتى رطوبة <6%.`
            : `🔥 حرارة التفحيم المسجلة (${targetTempC}°م): حافظ على 450–550°م وأغلق البرميل بالطين المحكم ولا تفتحه قبل هبوطه لما دون 50°م!`,
          isBriquette || isCubeShisha
            ? `🔥 Binding Secret: Grind fines <1 mm, pre-cook starch into translucent paste before mixing, and dry finished briquettes at 65°C below 6% moisture.`
            : `🔥 Pyrolysis Target (${targetTempC}°C): Maintain 450–550°C peak heat, seal air vents airtight once exhaust turns blue, and cool below 50°C before opening!`
        )
      );
    } else if (species.id === 'vinegar_probiotic_em') {
      const daysBrew = !isNaN(ageDays) && ageDays > 0 ? ageDays : 10;
      const fermentTempC = !isNaN(tempC) ? tempC : 32;
      const isVinegar = feedType.id === 'vem_fruit_vinegar';
      const isEm1 = feedType.id === 'vem_em1_activation';
      const motherL = isEm1 ? batchInputTotalKg * 0.05 : isVinegar ? batchInputTotalKg * 0.1 : batchInputTotalKg * 0.1;
      const molassesKg = isEm1 ? batchInputTotalKg * 0.05 : isVinegar ? batchInputTotalKg * 0.08 : 0;
      const dilutionSprayL = isEm1 || feedType.id === 'vem_lab_lacto' ? batchInputTotalKg * 500 : batchInputTotalKg;
      productionMultiplier = isEm1 ? 2.0 : 1.5;
      stageLabel = isVinegar
        ? getLocalizedNote(lang, `تخمير الخل الطبيعي (${daysBrew} يوم)`, `Fruit Vinegar Brew (${daysBrew}d)`)
        : isEm1
        ? getLocalizedNote(lang, `إكثار البروبيوتيك EM1 النشط (${daysBrew} يوم)`, `EM1 Activation (${daysBrew}d)`)
        : getLocalizedNote(lang, `مصل اللاكتيك LAB الصافي (${daysBrew} يوم)`, `LAB Probiotic Serum (${daysBrew}d)`);
      notes.push(
        getLocalizedNote(
          lang,
          isVinegar
            ? `🍶 ناتج الخل الطبيعي (6% حموضة): ~${(batchInputTotalKg * 0.85).toFixed(0)} لتر خل نقي | السكر/الدبس المضاف للتسريع: ${molassesKg.toFixed(1)} كجم | أم الخل البادئة: ${motherL.toFixed(1)} لتر`
            : isEm1
            ? `🍶 تحضير ${batchInputTotalKg.toFixed(0)} لتر EM1 نشط: اخلط ${motherL.toFixed(1)} لتر EM1 أم + ${molassesKg.toFixed(1)} كجم دبس قصب + ${(batchInputTotalKg - motherL - molassesKg).toFixed(0)} لتر ماء غير مكلور (يكفي لتحضير ${dilutionSprayL.toLocaleString()} لتر محلول رش/شرب!)`
            : `🍶 استخلاص مصل LAB: استخدم ${(batchInputTotalKg * 0.1).toFixed(1)} لتر ماء غسل الأرز المخمر + ${(batchInputTotalKg * 0.9).toFixed(1)} لتر حليب طازج — ينتج ~${(batchInputTotalKg * 0.72).toFixed(0)} لتر مصل نقي (تخفيف 1:1000 لماء المواشي!)`,
          isVinegar
            ? `🍶 Finished 6% Natural Vinegar Output: ~${(batchInputTotalKg * 0.85).toFixed(0)} L | Starting Fruit Sugar/Molasses: ${molassesKg.toFixed(1)} kg | Starter Vinegar: ${motherL.toFixed(1)} L`
            : isEm1
            ? `🍶 Mixing ${batchInputTotalKg.toFixed(0)} L Active EM1: Blend ${motherL.toFixed(1)} L Mother EM1 + ${molassesKg.toFixed(1)} kg sugarcane molasses + ${(batchInputTotalKg - motherL - molassesKg).toFixed(0)} L chlorine-free water (treats ${dilutionSprayL.toLocaleString()} L water/stalls!)`
            : `🍶 Fresh LAB Probiotic Brew: Combine ${(batchInputTotalKg * 0.1).toFixed(1)} L fermented rice-wash + ${(batchInputTotalKg * 0.9).toFixed(1)} L fresh milk -> ~${(batchInputTotalKg * 0.72).toFixed(0)} L potent serum (1:1000 livestock dose!)`
        ),
        getLocalizedNote(
          lang,
          `🌡️ ضوابط النجاح (${fermentTempC}°م): حافظ على 28–35°م وماء خالٍ تماماً من الكلور حتى الوصول لحموضة pH ≤3.5 ورائحة عصير مخمر حلو.`,
          `🌡️ Fermentation Control (${fermentTempC}°C): Keep 28–35°C using 100% chlorine-free water until crisp pH ≤3.5 & pleasant sweet-tart aroma.`
        )
      );
    } else if (species.id === 'fish_amino_acid') {
      const cureDays = !isNaN(ageDays) && ageDays > 0 ? ageDays : 60;
      const isFaa = feedType.id === 'faa_fish_amino';
      const isWca = feedType.id === 'faa_wca_calcium_bones';
      const isGelatin = feedType.id === 'faa_collagen_gelatin';
      const coIngredKg = isFaa ? batchInputTotalKg * 1.0 : isWca ? batchInputTotalKg * 10.0 : batchInputTotalKg * 4.0;
      const concentrateOutL = isFaa ? batchInputTotalKg * 1.2 : isWca ? batchInputTotalKg * 9.2 : batchInputTotalKg * 0.18;
      const fieldSprayL = isFaa ? concentrateOutL * 800 : isWca ? concentrateOutL * 1000 : 0;
      productionMultiplier = isWca ? 18.0 : isFaa ? 2.6 : 0.4;
      stageLabel = isFaa
        ? getLocalizedNote(lang, `تخمير أحماض السمك FAA (${cureDays} يوم)`, `FAA Cold Digestion (${cureDays}d)`)
        : isWca
        ? getLocalizedNote(lang, `استخلاص كالسيوم العظام WCA (10 أيام)`, `Bone WCA Dissolution (10d)`)
        : getLocalizedNote(lang, `استخلاص الجيلاتين والكولاجين (78°م)`, `Gelatin Simmer Extraction (78°C)`);
      notes.push(
        getLocalizedNote(
          lang,
          isFaa
            ? `🧬 سماد FAA مركز صافي من ${batchInputTotalKg.toFixed(0)} كجم سمك + ${coIngredKg.toFixed(0)} كجم سكر بني/دبس: ~${concentrateOutL.toFixed(0)} لتر (يغطي ~${fieldSprayL.toLocaleString()} لتر محلول تقطير/رش بتخفيف 1:800!)`
            : isWca
            ? `🦴 كالسيوم وفسفور ذائب WCA: حوّل ${batchInputTotalKg.toFixed(0)} كجم عظام محمّصة في ${coIngredKg.toFixed(0)} لتر خل طبيعي إلى ~${concentrateOutL.toFixed(0)} لتر مركز (تغطي ${fieldSprayL.toLocaleString()} لتر رش 1:1000 لمنع عفن الطماطم!)`
            : `🍯 جيلاتين وكولاجين جاف من ${batchInputTotalKg.toFixed(0)} كجم عظام/جلود منقوعة: ~${concentrateOutL.toFixed(1)} كجم جيلاتين نقي عند الغلي الهاديء 75–82°م`,
          isFaa
            ? `🧬 Concentrated FAA Bio-Fertilizer (${batchInputTotalKg.toFixed(0)} kg fish scrap + ${coIngredKg.toFixed(0)} kg brown sugar): ~${concentrateOutL.toFixed(0)} L concentrate (makes ${fieldSprayL.toLocaleString()} L spray/drip at 1:800!)`
            : isWca
            ? `🦴 Soluble Bone Calcium WCA: Dissolve ${batchInputTotalKg.toFixed(0)} kg charred bone in ${coIngredKg.toFixed(0)} L natural vinegar -> ~${concentrateOutL.toFixed(0)} L (dilute 1:1000 for fruiting & zero blossom-end rot!)`
            : `🍯 Dry Pure Gelatin/Collagen Yield from ${batchInputTotalKg.toFixed(0)} kg washed bone/hide: ~${concentrateOutL.toFixed(1)} kg sheets simmered gently at 75–82°C`
        ),
        getLocalizedNote(
          lang,
          isGelatin
            ? `⚠️ تنبيه هندسي: حافظ على حرارة الماء 75–82°م تماماً؛ الغليان العنيف فوق 95°م يكسر سلاسل الكولاجين ويضعف قوة التماسك.`
            : `🔍 تذكير التحضير: غطِّ الوعاء بطبقة إضافية من السكر أو خل مخفف مع مصفاة 120 ميش قبل التقطير.`,
          isGelatin
            ? `⚠️ Engineering Alert: Hold water extract strictly between 75–82°C — boiling >95°C shears collagen chains and ruins gel Bloom strength.`
            : `🔍 Prep Reminder: Seal fish layer under a protective brown-sugar cap and always strain at 120-mesh before drip lines.`
        )
      );
    } else if (species.id === 'wool_yarn_mill') {
      const plyCount = !isNaN(ageDays) && ageDays >= 1 ? Math.min(4, Math.max(1, Math.round(ageDays))) : 2;
      const isElectric = feedType.id === 'wool_electric_minimill';
      const isZeroElec = feedType.id === 'wool_zero_electric_pedal';
      const isCamelGoat = feedType.id === 'camel_goat_hair_yarn';
      const isFeltLanolin = feedType.id === 'wool_felt_lanolin_dual';
      const cleanYieldRatio = isCamelGoat ? 0.65 : isFeltLanolin ? 0.62 : isZeroElec ? 0.56 : 0.58;
      const estCleanOutKg = batchInputTotalKg * cleanYieldRatio;
      const lanolinRecoveredKg = isCamelGoat ? batchInputTotalKg * 0.015 : isFeltLanolin ? batchInputTotalKg * 0.09 : batchInputTotalKg * 0.07;
      const scourWaterL = batchInputTotalKg * 12.0; // ~4L per tub × 3 tubs
      const neutralDetergentG = batchInputTotalKg * 12.0; // ~12 g mild pH-neutral soap per kg raw wool
      const metersPerKgBase = isCamelGoat ? 950 : 1850;
      const yarnMeters = Math.round((estCleanOutKg * metersPerKgBase) / plyCount);
      const feltSqMeters = Math.round(estCleanOutKg / 0.85); // ~850 g/m² dense 4mm acoustic felt
      const hoursElectric = Math.max(1, Math.round((batchInputTotalKg / 14) * 10) / 10);
      const hoursPedal = Math.max(2, Math.round((batchInputTotalKg / 3.5) * 10) / 10);
      productionMultiplier = cleanYieldRatio / species.feedingRate;
      stageLabel = isFeltLanolin
        ? getLocalizedNote(lang, `كبس لبّاد صوفي + لانولين (${lanolinRecoveredKg.toFixed(1)} كجم)`, `Pressed Felt + Lanolin (${lanolinRecoveredKg.toFixed(1)} kg)`)
        : isZeroElec
        ? getLocalizedNote(lang, `غزل 0 كهرباء بالدواسة (${plyCount}-Ply)`, `0-Power Pedal Spinning (${plyCount}-Ply)`)
        : isCamelGoat
        ? getLocalizedNote(lang, `غزل وبر إبل/ماعز (${plyCount}-Ply)`, `Camel/Goat Hair Yarn (${plyCount}-Ply)`)
        : getLocalizedNote(lang, `خط ميني-ميل كهربائي (${plyCount}-Ply)`, `Electric Mini-Mill (${plyCount}-Ply)`);
      notes.push(
        getLocalizedNote(
          lang,
          isFeltLanolin
            ? `🧶 ناتج اللباد المضغوط من ${batchInputTotalKg.toFixed(0)} كجم صوف خام: ~${estCleanOutKg.toFixed(1)} كجم لبّاد (~${feltSqMeters} م² بسماكة 4 مم) + استرجاع شمع اللانولين الخام: ~${lanolinRecoveredKg.toFixed(1)} كجم من حوض الغسل 1!`
            : `🧶 صافي الخيوط المبرومة (${plyCount}-Ply) من ${batchInputTotalKg.toFixed(0)} كجم خام: ~${estCleanOutKg.toFixed(1)} كجم خيوط (طول إجمالي ~${(yarnMeters / 1000).toFixed(1)} كم) + استرجاع لانولين من الحوض الأول: ~${lanolinRecoveredKg.toFixed(1)} كجم`,
          isFeltLanolin
            ? `🧶 Pressed Wool Felt from ${batchInputTotalKg.toFixed(0)} kg fleece: ~${estCleanOutKg.toFixed(1)} kg dense felt (~${feltSqMeters} m² @ 4mm) PLUS recovered crude Lanolin wax: ~${lanolinRecoveredKg.toFixed(1)} kg from Tub #1!`
            : `🧶 Clean ${plyCount}-Ply Yarn Output from ${batchInputTotalKg.toFixed(0)} kg greasy fiber: ~${estCleanOutKg.toFixed(1)} kg yarn (~${(yarnMeters / 1000).toFixed(1)} km total length) + recoverable Lanolin wax: ~${lanolinRecoveredKg.toFixed(1)} kg`
        ),
        getLocalizedNote(
          lang,
          `🛁 تجهيز الغسل والتشغيل: ماء دافئ 60°م (3 أحواض): ${scourWaterL.toLocaleString()} لتر | منظف متعادل pH 7: ${(neutralDetergentG / 1000).toFixed(2)} كجم | ${isZeroElec ? `زمن العمل بدولاب الدواسة والتمشيط الميكانيكي (0 كهرباء): ~${hoursPedal} ساعة` : `قدرة الخط الكهربائي (~14 كجم/سا): ~${hoursElectric} ساعة تشغيل (~${(hoursElectric * 2.2).toFixed(1)} ك.و.سا)`}`,
          `🛁 Scouring & Machine Run: 3-Tub 60°C Water: ${scourWaterL.toLocaleString()} L | pH-Neutral Soap: ${(neutralDetergentG / 1000).toFixed(2)} kg | ${isZeroElec ? `0-Electricity Pedal Carder & Treadle Wheel time: ~${hoursPedal} hrs` : `Mini-Mill (~14 kg/h electric line): ~${hoursElectric} hrs (~${(hoursElectric * 2.2).toFixed(1)} kWh)`}`
        )
      );
      if (isElectric) {
        notes.push(
          getLocalizedNote(
            lang,
            `💡 نصيحة الماكينات: رش الصوف المغسول الجاف برذاذ 1% زيت زيتون قبل دخول ماكينة الكاردنج لتفادي الشحنات الساكنة وتقصف الشعيرات!`,
            `💡 Machine Tip: Mist dried scoured locks lightly with 1% olive-oil emulsion before drum carding to kill static flyaway and fiber snap!`
          )
        );
      }
    } else if (species.id === 'circular_farm_hub') {
      const circStats = computeCircularFarmMetrics({
        loopId: feedType.id,
        manureKgPerUnit: weightKg,
        unitsCount: count,
        ambientTempC: !isNaN(tempC) ? tempC : undefined,
        lang,
      });
      productionMultiplier =
        (circStats.concentrateReplacedKgDay / Math.max(1, batchInputTotalKg)) /
        Math.max(0.01, species.feedingRate);
      stageLabel = getLocalizedNote(
        lang,
        `توفير علف -${circStats.concentrateSavingsPct}% | ${circStats.biogasM3Day} م³ بيوغاز`,
        `Feed Saved -${circStats.concentrateSavingsPct}% | ${circStats.biogasM3Day} m³ Biogas`
      );
      notes.push(...circStats.summaryNotes);
    }
  } else if (species.id === 'protected_vegetables') {
    const cropDay = !isNaN(ageDays) && ageDays > 0 ? Math.round(ageDays) : 60;
    const isPotato = feedType.id === 'itcmi_field_potato';
    const isLegume = feedType.id === 'itcmi_legumes_fava';
    productionMultiplier = isPotato ? 1.15 : isLegume ? 0.72 : cropDay > 75 ? 1.2 : 1.0;
    stageLabel = cropDay <= 30
      ? getLocalizedNote(lang, `تأسيس وتجذير (اليوم ${cropDay})`, `Rooting & Vegetative (Day ${cropDay})`)
      : cropDay <= 70
      ? getLocalizedNote(lang, `إزهار وعقد الثمار (اليوم ${cropDay})`, `Flowering & Fruit Set (Day ${cropDay})`)
      : getLocalizedNote(lang, `تضخم الثمار والحصاد (اليوم ${cropDay})`, `Bulking & Harvest Peak (Day ${cropDay})`);
  } else if (species.id === 'marine_fishing' || species.id === 'inland_fishing') {
    const isMarine = species.id === 'marine_fishing';
    const tripDays = !isNaN(ageDays) && ageDays > 0 ? Math.min(14, Math.max(0.5, ageDays)) : (isMarine ? 2 : 1);
    const ambientC = !isNaN(tempC) ? tempC : (isMarine ? 24 : 22);
    const gearFactor =
      feedType.id === 'marine_purse_seine'
        ? 1.15
        : feedType.id === 'marine_artisanal_longline'
        ? 1.05
        : feedType.id === 'marine_trawl_demersal'
        ? 1.25
        : feedType.id === 'inland_dam_reservoir'
        ? 1.05
        : feedType.id === 'inland_river_wetland'
        ? 0.95
        : 1.0;
    const heatFactor = ambientC >= 32 ? 1.35 : ambientC >= 26 ? 1.18 : ambientC <= 14 ? 0.85 : 1.0;
    const tripFactor = 1 + Math.max(0, tripDays - 1) * 0.22;
    const iceRatio = Number((gearFactor * heatFactor * tripFactor).toFixed(2));
    productionMultiplier = iceRatio / Math.max(0.1, species.feedingRate);
    const totalCatchKg = weightKg * count;
    const totalIceKg = Math.round(totalCatchKg * iceRatio);
    const boxesNeeded = Math.max(1, Math.ceil(totalCatchKg / 30));
    const edibleYieldKg = Math.round(totalCatchKg * (isMarine ? 0.62 : 0.56));
    const minMeshMm = isMarine ? (feedType.id === 'marine_trawl_demersal' ? '40–50 mm' : '20–40 mm') : '≥ 60 mm';
    stageLabel = isMarine
      ? getLocalizedNote(lang, `رحلة بحرية (${tripDays} يوم | ثلج ${iceRatio}:1)`, `Marine Trip (${tripDays}d | Ice ${iceRatio}:1)`, `Marée (${tripDays}j | Glace ${iceRatio}:1)`, `Marea (${tripDays}d | Hielo ${iceRatio}:1)`, `Fangfahrt (${tripDays}T | Eis ${iceRatio}:1)`, `出海作业 (${tripDays}天 | 冰鱼比 ${iceRatio}:1)`)
      : getLocalizedNote(lang, `صيد قاري (${tripDays} يوم | ثلج ${iceRatio}:1)`, `Inland Trip (${tripDays}d | Ice ${iceRatio}:1)`, `Pêche Continentale (${tripDays}j | Glace ${iceRatio}:1)`, `Pesca Continental (${tripDays}d | Hielo ${iceRatio}:1)`, `Binnenfischerei (${tripDays}T | Eis ${iceRatio}:1)`, `内陆捕捞 (${tripDays}天 | 冰鱼比 ${iceRatio}:1)`);
    notes.push(
      getLocalizedNote(
        lang,
        `🧊 سلسلة التبريد (CNRDPA/FAO): لـ ${Math.round(totalCatchKg)} كجم مصيد على ${tripDays} يوم (${ambientC}°م) يلزم ~${totalIceKg} كجم ثلج مجروش (نسبة ${iceRatio}:1) و~${boxesNeeded} صندوق معزول (سعة 30 كجم/صندوق) لحفظ لب السمك عند 0–2°م.`,
        `🧊 Cold-Chain Sizing (FAO/CNRDPA): For ${Math.round(totalCatchKg)} kg catch over ${tripDays}d (${ambientC}°C), load ~${totalIceKg} kg flake ice (${iceRatio}:1) & ~${boxesNeeded} insulated 30-kg boxes to lock core temp at 0–2°C.`
      ),
      getLocalizedNote(
        lang,
        `⚖️ الصافي التسويقي وتنظيم المصايد: صافي لحم قابل للاستهلاك ~${edibleYieldKg} كجم | حد أدنى لعين الشبكة ${minMeshMm} مع احترام فترة الراحة البيولوجية ومنع إرجاع الصيد المخالف دون تسجيل.`,
        `⚖️ Net Edible Yield & Gear Compliance: Est. fillet/edible yield ~${edibleYieldKg} kg | Respect min codend/gillnet mesh ${minMeshMm} & seasonal biological rest closures.`
      )
    );
    if (ambientC >= 28 && isMarine && feedType.id === 'marine_purse_seine') {
      notes.push(
        getLocalizedNote(
          lang,
          `⚠️ تنبيه الهيستامين للأسماك السطحية (${ambientC}°م): السردين والماكريل والتونة تفرز الهيستامين بسرعة فوق 4°م — استخدم التبريد المسبق بمزيج الثلج وماء البحر (Slurry Ice 0°م) فور انتشال الشبكة!`,
          `⚠️ Histamine Alert for Oily Pelagics (${ambientC}°C): Sardines/mackerel accumulate toxic histamine rapidly >4°C — pre-chill immediately in 0°C seawater-ice slurry!`
        )
      );
    }
  } else if (species.id === 'poultry_hatchery') {
    const hatchRate = feedType.id === 'hatch_quail_17d' ? 0.84 : feedType.id === 'hatch_duck_turkey_28d' ? 0.78 : 0.85;
    const totalDays = feedType.id === 'hatch_quail_17d' ? 17 : feedType.id === 'hatch_duck_turkey_28d' ? 28 : 21;
    const lockStartDay = feedType.id === 'hatch_quail_17d' ? 14 : feedType.id === 'hatch_duck_turkey_28d' ? 25 : 18;
    const estChicks = Math.round(count * hatchRate);
    const dayClamped = !isNaN(ageDays) && ageDays > 0 ? Math.min(totalDays, Math.round(ageDays)) : 1;
    const isLockdown = dayClamped >= lockStartDay;
    stageLabel = isLockdown
      ? getLocalizedNote(lang, `مرحلة الفقس / التثبيت (اليوم ${dayClamped}/${totalDays})`, `Lockdown Hatch Phase (Day ${dayClamped}/${totalDays})`)
      : getLocalizedNote(lang, `الحضانة والتقليب (اليوم ${dayClamped}/${totalDays})`, `Setter Turning Phase (Day ${dayClamped}/${totalDays})`);
    notes.push(
      getLocalizedNote(
        lang,
        `🐣 الصيصان المتوقعة من ${count} بيضة مخصبة: ~${estChicks} صوص حي (نسبة فقس قياسية ~${Math.round(hatchRate * 100)}%)`,
        `🐣 Expected Live Chicks from ${count} fertile eggs: ~${estChicks} chicks (~${Math.round(hatchRate * 100)}% hatchability)`
      ),
      getLocalizedNote(
        lang,
        isLockdown
          ? `💧 تنبيه Lockdown: أوقف التقليب تماماً، اضبط الحرارة على 37.2°م وارفع الرطوبة إلى ${feedType.id === 'hatch_duck_turkey_28d' ? '78%' : '70–75%'}`
          : `🔄 ضبط اليوم ${dayClamped}: الحرارة 37.7°م | الرطوبة 55% | تقليب آلي 12 مرة/يوم${feedType.id === 'hatch_duck_turkey_28d' && dayClamped >= 10 ? ' + تبريد ورش مائي 15 دقيقة يومياً' : ''}`,
        isLockdown
          ? `💧 Lockdown Active: STOP turning eggs, set temp 37.2°C & boost humidity to ${feedType.id === 'hatch_duck_turkey_28d' ? '78%' : '70–75%'}`
          : `🔄 Day ${dayClamped} Target: 37.7°C | 55% RH | Auto-turn 12×/day${feedType.id === 'hatch_duck_turkey_28d' && dayClamped >= 10 ? ' + 15m cool & warm mist daily' : ''}`
      )
    );
  } else if (species.category === 'offgrid') {
    if (species.id === 'hydraulic_ram_pump') {
      const q1SourceLps = Math.max(0.2, weightKg * count); // L/s total source feed
      const h1DropM = !isNaN(ageDays) && ageDays > 0 ? Math.max(0.5, ageDays) : 3.0;
      const h2LiftM = !isNaN(tempC) && tempC > 0 ? Math.max(h1DropM + 1, tempC) : 25.0;
      const eff = feedType.id === 'ram_mountain_high' ? 0.68 : feedType.id === 'ram_farm_steel' ? 0.62 : 0.55;
      const q2LiftLps = (q1SourceLps * h1DropM * eff) / h2LiftM;
      const dailyPumpedLiters = Math.round(q2LiftLps * 86400);
      const minDrivePipeM = Math.round(h1DropM * 4.5 * 10) / 10;
      const maxDrivePipeM = Math.round(h1DropM * 6.5 * 10) / 10;
      const airVesselL = Math.max(10, Math.round(q1SourceLps * 8));
      productionMultiplier = (dailyPumpedLiters / 1000) / Math.max(0.01, q1SourceLps * species.feedingRate);
      stageLabel = getLocalizedNote(
        lang,
        `سقوط H1=${h1DropM}م ← رفع H2=${h2LiftM}م (0 كهرباء)`,
        `Drop H1=${h1DropM}m -> Lift H2=${h2LiftM}m (0-Power)`
      );
      notes.push(
        getLocalizedNote(
          lang,
          `⚙️ الصبيب الواصل للخزان الأعلى (24 ساعة / 0 كهرباء): ~${dailyPumpedLiters.toLocaleString()} لتر/يوم (~${(dailyPumpedLiters / 24).toFixed(0)} لتر/ساعة عند ارتفاع ${h2LiftM}م)`,
          `⚙️ Daily Pumped Water (24/7 with 0 Electricity): ~${dailyPumpedLiters.toLocaleString()} L/day (~${(dailyPumpedLiters / 24).toFixed(0)} L/hr up to ${h2LiftM}m lift)`
        ),
        getLocalizedNote(
          lang,
          `🔧 مواصفات البناء الذاتي: أنبوب دفع حديدي بطول ${minDrivePipeM}–${maxDrivePipeM} م | غرفة ضغط هوائية ${airVesselL} لتر (ثلثاها هواء) | فائض الساقية الراجع: ${(q1SourceLps * 86400 - dailyPumpedLiters).toLocaleString()} لتر/يوم`,
          `🔧 DIY Build Specs: Rigid steel drive pipe ${minDrivePipeM}–${maxDrivePipeM} m | Pressure tank ${airVesselL} L (2/3 air cushion) | Tailrace overflow: ${(q1SourceLps * 86400 - dailyPumpedLiters).toLocaleString()} L/day`
        )
      );
      if (h2LiftM / h1DropM > 14) {
        notes.push(
          getLocalizedNote(
            lang,
            `⚠️ تنبيه هندسي: نسبة الرفع/السقوط (${(h2LiftM / h1DropM).toFixed(1)}×) مرتفعة جداً — استخدم صمام كبس نحاسي ثقيل أو ارفع H1 لـ ${(h2LiftM / 10).toFixed(1)}م لكفاءة عالية`,
            `⚠️ Head Ratio Alert: H2/H1 (${(h2LiftM / h1DropM).toFixed(1)}×) is steep — use heavy brass impulse valve or raise drop head H1 to ${(h2LiftM / 10).toFixed(1)}m`
          )
        );
      }
    } else if (species.id === 'vortex_cold_room') {
      const roomVolM3 = Math.max(0.2, weightKg);
      const tubesCount = Math.max(1, count);
      const barPressure = !isNaN(ageDays) && ageDays > 0 ? Math.min(9, Math.max(3, ageDays)) : 6.0;
      const ambC = !isNaN(tempC) ? tempC : 32.0;
      const freeAirLpm = Math.round(tubesCount * 425 * (barPressure / 6.0));
      const deltaTCold = Math.round((25 + (barPressure - 3.5) * 5.2) * 10) / 10;
      const coldJetC = Math.round((ambC - deltaTCold) * 10) / 10;
      const hotExhaustC = Math.round((ambC + 36 + (barPressure - 4) * 5.5) * 10) / 10;
      const coolingWatts = Math.round(tubesCount * 360 * (barPressure / 6.0));
      const estCompressorKw = Math.round((freeAirLpm / 115) * 10) / 10;
      productionMultiplier = (coolingWatts / 1000) / Math.max(0.01, roomVolM3 * tubesCount * species.feedingRate);
      stageLabel = getLocalizedNote(
        lang,
        `ضغط ${barPressure} بار | ${tubesCount} أنبوب فورتكس | نفث بارد ${coldJetC}°م`,
        `${barPressure} Bar | ${tubesCount} Vortex Tube(s) | Cold Jet ${coldJetC}°C`
      );
      notes.push(
        getLocalizedNote(
          lang,
          `❄️ أداء الفورتكس (65% بارد): نفث الهواء البارد ≈ ${coldJetC}°م (انخفاض ΔT = ${deltaTCold}°م عن الجو ${ambC}°م) | قدرة التبريد: ~${coolingWatts} وات (${Math.round(coolingWatts * 3.41)} BTU/h) لغرفة ${roomVolM3} م³`,
          `❄️ Vortex Blast (65% Cold Fraction): Outlet Temp ≈ ${coldJetC}°C (ΔT ${deltaTCold}°C drop from ${ambC}°C) | Cooling Power: ~${coolingWatts} W (${Math.round(coolingWatts * 3.41)} BTU/h) for ${roomVolM3} m³`
        ),
        getLocalizedNote(
          lang,
          `💨 احتياج الهواء المضغوط: ~${freeAirLpm} لتر/دقيقة عند ${barPressure} بار (كمبريسور/توربين ≈ ${estCompressorKw} ك.و) | استرداد الطرف الساخن: +${hotExhaustC}°م صالح لتجفيف الأعشاب والذرة!`,
          `💨 Compressed Air Need: ~${freeAirLpm} L/min @ ${barPressure} Bar (≈${estCompressorKw} kW compressor) | Hot Exhaust: +${hotExhaustC}°C reusable for crop drying!`
        ),
        getLocalizedNote(
          lang,
          `🛡️ شرط أساسي قبل الفوهة: تركيب فلتر مجفف للرطوبة والزيت + عزل الغرفة بـ 10 سم بولي يوريثان PIR؛ وملاحظة أمانة هندسية: استهلاك ضاغط الفورتكس أعلى من ثلاجة الفريون للعمل المستمر 24س، لذا يُنصح به للتبريد السريع أو مع هواء مضغوط مجاني (تربين مائي/رياح).`,
          `🛡️ Critical Engineering Note: Fit an air-drying water trap before nozzle + 10cm PIR insulation. Note: Continuous compressor power exceeds a normal fridge, so Vortex excels best for shock-chilling, free mechanical/wind air storage, or dual hot+cold recovery.`
        )
      );
    } else if (species.id === 'evaporative_cooler') {
      const coolerVolM3 = Math.max(0.2, weightKg * count);
      const ambRhPct = !isNaN(ageDays) && ageDays > 0 ? Math.min(95, Math.max(10, ageDays)) : 25;
      const ambC = !isNaN(tempC) ? tempC : 38;
      // Wet-bulb evaporative depression model (~75% evaporative effectiveness in dry air)
      const maxDepression = (100 - ambRhPct) * 0.215;
      const tempDropC = Math.round(Math.max(1.5, maxDepression * (feedType.id === 'cooler_zeer_clay' ? 0.92 : 0.85)) * 10) / 10;
      const insideTempC = Math.round((ambC - tempDropC) * 10) / 10;
      const dailyEvapWaterL = Math.round(coolerVolM3 * (feedType.id === 'cooler_passive_underground' ? 5.5 : 11.5) * (tempDropC / 10) * 10) / 10;
      productionMultiplier = 1.0;
      stageLabel = getLocalizedNote(
        lang,
        `حرارة داخلية متوقعة: ${insideTempC}°م (-${tempDropC}°م | 0 كهرباء)`,
        `Expected Internal Temp: ${insideTempC}°C (-${tempDropC}°C | 0-Power)`
      );
      notes.push(
        getLocalizedNote(
          lang,
          `🏺 التبريد التبخيري (0 كهرباء / رطوبة الجو ${ambRhPct}%): ينخفض البراد من ${ambC}°م إلى ~${insideTempC}°م (فارق -${tempDropC}°م) مما يضاعف عمر الخضر والحليب 3–5 مرات`,
          `🏺 Evaporative Cooling (0-Power @ ${ambRhPct}% RH): Chamber drops from ${ambC}°C down to ~${insideTempC}°C (-${tempDropC}°C), extending milk & produce life 3–5×`
        ),
        getLocalizedNote(
          lang,
          `💧 ماء الترطيب اليومي للرمل/الفحم: ~${dailyEvapWaterL} لتر/يوم لسعة ${coolerVolM3} م³`,
          `💧 Daily Wetting Water Needed (sand/charcoal): ~${dailyEvapWaterL} L/day for ${coolerVolM3} m³ chamber`
        )
      );
      if (ambRhPct > 65) {
        notes.push(
          getLocalizedNote(
            lang,
            `⚠️ رطوبة الجو مرتفعة (${ambRhPct}%): التبريد التبخيري فعال في المناطق الجافة، وعند >70% رطوبة يقل فرق الحرارة (-${tempDropC}°م فقط)`,
            `⚠️ Humid Climate Warning (${ambRhPct}% RH): Evaporative drop shrinks above 65% RH; dry climates get up to -17°C`
          )
        );
      }
    } else if (species.id === 'solar_chimney_dryer') {
      const freshKg = Math.max(5, weightKg * count);
      const initMoisturePct = !isNaN(ageDays) && ageDays > 0 ? Math.min(92, Math.max(25, ageDays)) : 75;
      const targetMoisturePct = 12;
      const netDryKg = Math.round((freshKg * ((100 - initMoisturePct) / (100 - targetMoisturePct))) * 10) / 10;
      const waterToEvapL = Math.round((freshKg - netDryKg) * 10) / 10;
      const solarCollectorM2 = Math.round((waterToEvapL / 4.2) * 10) / 10;
      const chimneyHeightM = Math.max(1.5, Math.min(3.0, 1.4 + solarCollectorM2 * 0.08)).toFixed(1);
      productionMultiplier = netDryKg / Math.max(0.1, freshKg * species.feedingRate);
      notes.push(
        getLocalizedNote(
          lang,
          `☀️ الصافي المجفف من ${freshKg} كجم (رطوبة ${initMoisturePct}% ← 12%): ~${netDryKg} كجم منتج جاف | ماء مبخر: ${waterToEvapL} لتر`,
          `☀️ Net Dry Yield from ${freshKg} kg (${initMoisturePct}% -> 12%): ~${netDryKg} kg dried output | Moisture Removed: ${waterToEvapL} L`
        ),
        getLocalizedNote(
          lang,
          `🔥 تصميم المجمّع بـ 0 مراوح: مساحة اللوح الأسود المطلوبة ~${solarCollectorM2} م² | ارتفاع المدخنة الحرارية ~${chimneyHeightM} م لتحريك الهواء طبيعياً`,
          `🔥 0-Fan Chimney Sizing: Black solar absorber area ~${solarCollectorM2} m² | Thermal stack height ~${chimneyHeightM} m for natural convective flow`
        )
      );
    } else if (species.id === 'olla_coil_irrigation') {
      const unitsCount = Math.max(1, weightKg * count);
      const depthOrDistM = !isNaN(ageDays) && ageDays > 0 ? ageDays : 8;
      if (feedType.id === 'olla_clay_pots') {
        const weeklyOllaWaterL = Math.round(unitsCount * 14); // ~14 L per pot/tree week vs ~40 L flood
        const savedWaterL = Math.round(unitsCount * 26);
        productionMultiplier = 1.0;
        notes.push(
          getLocalizedNote(
            lang,
            `🏺 الري بالقدور الفخارية Olla لـ ${unitsCount} شجرة (0 كهرباء): يكفي ملء القدور أسبوعياً بـ ~${weeklyOllaWaterL} لتر مقابل ~${weeklyOllaWaterL + savedWaterL} لتر في الغمر (توفير ~${savedWaterL} لتر/أسبوع = 65%!)`,
            `🏺 Subsurface Clay Olla for ${unitsCount} trees (0-Power): ~${weeklyOllaWaterL} L/week vs ~${weeklyOllaWaterL + savedWaterL} L flood irrigation (saves ~${savedWaterL} L/week = 65%!)`
          )
        );
      } else {
        const dailyLiftL = Math.round(unitsCount * (feedType.id === 'spiral_stream_coil' ? 180 : 120) * (10 / Math.max(3, depthOrDistM)));
        notes.push(
          getLocalizedNote(
            lang,
            `🌀 ${feedType.id === 'spiral_stream_coil' ? 'الناعورة الحلزونية بتيار النهر' : 'مضخة الحبل PVC للأبار'} لعمق/ارتفاع ${depthOrDistM}م (0 كهرباء): تدفق يومي تقديري ~${dailyLiftL.toLocaleString()} لتر/يوم`,
            `🌀 ${feedType.id === 'spiral_stream_coil' ? 'River Spiral Coil Pump' : 'PVC Rope-Washer Pump'} @ ${depthOrDistM}m lift (0-Power): est. ~${dailyLiftL.toLocaleString()} L/day`
          )
        );
      }
    } else if (species.id === 'vortex_hybrid_plant') {
      const roomVolM3 = Math.max(0.5, weightKg);
      const tubesCount = Math.max(1, count);
      const barPressure = !isNaN(ageDays) && ageDays > 0 ? Math.min(10, Math.max(4, ageDays)) : 7.0;
      const ambC = !isNaN(tempC) ? tempC : 32.0;
      const freeAirLpm = Math.round(tubesCount * 420 * (barPressure / 6.0));
      const deltaTCold = Math.round((27 + (barPressure - 3.5) * 5.6) * 10) / 10;
      const coldJetC = Math.round((ambC - deltaTCold) * 10) / 10;
      const hotExhaustC = Math.round((ambC + 40 + (barPressure - 4) * 5.8) * 10) / 10;
      const pcmBrineKg = Math.round(roomVolM3 * 18); // 23% NaCl eutectic plates for 24h hold
      const burstHours = feedType.id === 'vhp_deep_freeze_solar' ? 6.0 : 4.5;
      const receiverTankL = Math.round(freeAirLpm * 1.8);
      const dryCropBatchKg = Math.round(tubesCount * burstHours * 4.5);
      const pirThicknessCm = feedType.id === 'vhp_deep_freeze_solar' ? 12 : 10;
      productionMultiplier = (pcmBrineKg / 20) / Math.max(0.01, roomVolM3 * species.feedingRate);
      stageLabel = getLocalizedNote(
        lang,
        `🔒 المنظومة السرية: ${barPressure} بار | PCM ${pcmBrineKg} كجم | نبض ${burstHours} س/يوم`,
        `🔒 Flagship Secret: ${barPressure} Bar | ${pcmBrineKg} kg PCM | ${burstHours}h/d Pulsed`
      );
      notes.push(
        getLocalizedNote(
          lang,
          `🛸 السر الهندسي الهجين (حفظ 24 ساعة بأقل طاقة): نفث بارد ${coldJetC}°م يشحن ${pcmBrineKg} كجم ألواح ملحية PCM (-18°م) داخل غرفة PIR ${pirThicknessCm}سم لتبريد 24 ساعة مقابل ${burstHours} ساعات نبض هوائي فقط!`,
          `🛸 Proprietary Hybrid Secret (24h Hold): ${coldJetC}°C cold blast charges ${pcmBrineKg} kg 23% NaCl PCM eutectic plates inside ${pirThicknessCm}cm PIR chamber for 24h cooling from just ${burstHours}h pulsed runtime!`
        ),
        getLocalizedNote(
          lang,
          `🔥 العائد المزدوج 100%: الطرف الحار (+${hotExhaustC}°م) يجفف مجاناً ~${dryCropBatchKg} كجم أعشاب/خضر يومياً، وخزان الهواء الضغطي (${receiverTankL} لتر + مجفف سيليكا 5µm لنقطة ندى -20°م) يُشحن بضغط ميكانيكي هوائي/مائي لتلافي التجمّد بالصمام!`,
          `🔥 Dual-End Profit & Protection: Hot exhaust (+${hotExhaustC}°C) dries ~${dryCropBatchKg} kg herbs/produce simultaneously; air buffer (${receiverTankL} L + 5µm -20°C silica dryer) charges mechanically to stop nozzle freeze!`
        )
      );
    } else if (species.id === 'trompe_air_compressor') {
      const flowLps = Math.max(2, weightKg);
      const dropHeadM = !isNaN(ageDays) && ageDays > 0 ? Math.min(20, Math.max(2, ageDays)) : 8.0;
      const systemCount = Math.max(1, count);
      const outputBar = Math.round((dropHeadM * 0.92 * (feedType.id === 'trp_vortex_feed' ? 0.95 : 0.85)) * 10) / 10;
      const airEntrainLpm = Math.round(flowLps * 60 * 0.28 * systemCount); // ~28% air-to-water volumetric entrainment
      const freePowerKw = Math.round(((flowLps * 9.81 * dropHeadM * 0.62) / 1000) * systemCount * 100) / 100;
      const dailyKwhSaved = Math.round(freePowerKw * 24 * 10) / 10;
      productionMultiplier = (outputBar / 5) / Math.max(0.01, species.feedingRate);
      stageLabel = getLocalizedNote(
        lang,
        `ضغط ساقية ${dropHeadM}م → ${outputBar} بار (0 كهرباء)`,
        `Stream Head ${dropHeadM}m -> ${outputBar} Bar (0-Grid)`
      );
      notes.push(
        getLocalizedNote(
          lang,
          `🌊 إنتاج كمبريسور شلال المياه (Trompe) لتدفق ${flowLps} ل/ث × ${systemCount}: ضغط هواء بارد مستمر ~${outputBar} بار بتدفق ~${airEntrainLpm.toLocaleString()} لتر/دقيقة هواء حر بدون أي موتور أو زيت!`,
          `🌊 Trompe Output (${flowLps} L/s × ${systemCount} shaft): continuous cool oil-free air at ~${outputBar} Bar & ~${airEntrainLpm.toLocaleString()} L/min free air — ZERO pistons or electricity!`
        ),
        getLocalizedNote(
          lang,
          `⚡ طاقة مجانية صافية: تكافئ ضاغطاً كهربائياً بقدرة ${freePowerKw} كيلووات يعمل 24 ساعة (~${dailyKwhSaved} ك.و.س/يوم مجاناً) — ${outputBar >= 5.5 ? 'الضغط ممتاز لتغذية أنابيب الفورتكس مباشرة!' : 'مثالي لتهوية أحواض الأسماك ورفع الماء بالهواء Airlift!'}`,
          `⚡ Free Pneumatic Power: Replaces a ${freePowerKw} kW compressor running 24/7 (~${dailyKwhSaved} kWh/day saved) — ${outputBar >= 5.5 ? 'Strong enough to drive Vortex cooling directly!' : 'Ideal for high-DO aquaculture & Airlift water pumping!'}`
        )
      );
    } else if (species.id === 'fog_dew_harvester') {
      const areaM2 = Math.max(1, weightKg);
      const units = Math.max(1, count);
      const totalM2 = areaM2 * units;
      const hoursActive = !isNaN(ageDays) && ageDays > 0 ? Math.min(24, ageDays) : 14;
      const isRaschel = feedType.id === 'fog_raschel_mesh';
      const isDew = feedType.id === 'fog_radiative_condenser';
      const yieldPerM2Day = isRaschel ? 18.5 : isDew ? 0.65 : 2.8;
      const dailyCleanWaterL = Math.round(totalM2 * yieldPerM2Day * (hoursActive / 12) * 10) / 10;
      const monthlyCleanM3 = Math.round((dailyCleanWaterL * 30 / 1000) * 10) / 10;
      productionMultiplier = (yieldPerM2Day / 5) / Math.max(0.01, species.feedingRate);
      stageLabel = isRaschel
        ? getLocalizedNote(lang, `شبكات ضباب Raschel (${totalM2} م²)`, `Raschel Fog Wall (${totalM2} m²)`)
        : isDew
        ? getLocalizedNote(lang, `مكثف ندى إشعاعي (${totalM2} م²)`, `Radiative Dew Foil (${totalM2} m²)`)
        : getLocalizedNote(lang, `بئر هوائي أرضي (${totalM2} م²)`, `Subsurface Air-Well (${totalM2} m²)`);
      notes.push(
        getLocalizedNote(
          lang,
          `🌫️ حصاد الماء النقي بدون كهرباء (${totalM2} م² × ${hoursActive}س رطوبة): ~${dailyCleanWaterL.toLocaleString()} لتر/يوم ماء عذب (~${monthlyCleanM3} متر مكعب/شهر!)`,
          `🌫️ Zero-Grid Pure Water Harvest (${totalM2} m² @ ${hoursActive}h humid): ~${dailyCleanWaterL.toLocaleString()} L/day sweet water (~${monthlyCleanM3} m³/month!)`
        ),
        getLocalizedNote(
          lang,
          isRaschel
            ? `💨 توجيه الشبكة: ضعها عمودياً 90° على اتجاه الرياح الرطبة وركّب أنبوب تصريف أولي 5 دقائق لغسل الغبار قبل دخول الخزان.`
            : `❄️ سر التكثيف: اعزل ظهر لوح الندى بالفوم الأبيض أو مد مواسير البئر الهوائي على عمق 2.5–3 أمتار لتفريغ الحرارة.`,
          isRaschel
            ? `💨 Wind Orientation: Mount Raschel mesh 90° into humid prevailing winds + add a 5-min first-flush dust bypass before cistern.`
            : `❄️ Cooling Trick: Insulate the underside of dew foils cleanly or bury earth-tubes 2.5–3m deep for max temperature drop.`
        )
      );
    } else if (species.id === 'thermal_egg_incubator') {
      const eggsCount = Math.max(10, weightKg * count);
      const incDay = !isNaN(ageDays) && ageDays > 0 ? Math.min(28, Math.round(ageDays)) : 18;
      const roomC = !isNaN(tempC) ? tempC : 22;
      const isBiogas = feedType.id === 'tinc_biogas_jacket';
      const isSolarPcm = feedType.id === 'tinc_solar_pcm_buffer';
      const jacketWaterL = Math.round(Math.max(25, eggsCount * 0.25));
      const pcmWaxKg = isSolarPcm ? Math.round(Math.max(8, eggsCount * 0.08)) : 0;
      const outageHoldHours = isSolarPcm ? 48 : isBiogas ? 18 : 20;
      const estChicks = Math.round(eggsCount * 0.84);
      const rhTarget = incDay >= 18 ? '65–72%' : '52–55%';
      productionMultiplier = (jacketWaterL / eggsCount) / Math.max(0.01, species.feedingRate);
      stageLabel = isSolarPcm
        ? getLocalizedNote(lang, `شمسي + شمع PCM (صمود ${outageHoldHours}س | يوم ${incDay})`, `Solar + PCM (${outageHoldHours}h Safe | Day ${incDay})`)
        : getLocalizedNote(lang, `قميص مائي بالبيوغاز (صمود ${outageHoldHours}س | يوم ${incDay})`, `Biogas Jacket (${outageHoldHours}h Safe | Day ${incDay})`);
      notes.push(
        getLocalizedNote(
          lang,
          `🐣 سعة المفرّخة الهجينة (${eggsCount} بيضة → ~${estChicks} صوص): خزان القميص المائي العازل ${jacketWaterL} لتر${pcmWaxKg > 0 ? ` + ${pcmWaxKg} كجم أنابيب شمع بارافين PCM (40°م)` : ''} يحفظ 37.7°م تلقائياً حتى ${outageHoldHours} ساعة عند انقطاع الكهرباء!`,
          `🐣 Outage-Proof Hatcher (${eggsCount} eggs -> ~${estChicks} chicks): ${jacketWaterL} L insulated water jacket${pcmWaxKg > 0 ? ` + ${pcmWaxKg} kg 40°C paraffin PCM tubes` : ''} holds steady 37.7°C up to ${outageHoldHours}h without power!`
        ),
        getLocalizedNote(
          lang,
          `🌡️ ضبط اليوم ${incDay} (حرارة الغرفة ${roomC}°م): ثبّت حرارة البيض على 37.7°م ورطوبة ${rhTarget} (${incDay >= 18 ? 'أوقف التقليب وافتح التهوية قليلاً للفقس!' : 'قلب البيض برفق 3–5 مرات يومياً'}).`,
          `🌡️ Day ${incDay} Target (Ambient ${roomC}°C): Hold eggs at 37.7°C & ${rhTarget} RH (${incDay >= 18 ? 'STOP turning & open vents slightly for hatch!' : 'Turn eggs gently 3–5× daily'}).`
        )
      );
    }
  }

  if (!isNaN(prodYield) && prodYield > 0) {
    if (species.id === 'dairy_cow' || species.id === 'dairy_goat') {
      // ~0.40 kg DM concentrate equivalent per liter milk above 5L baseline (cow) or 1L (goat)
      const baseMilk = species.id === 'dairy_cow' ? 8 : 1.2;
      const extraLiters = Math.max(0, prodYield - baseMilk);
      productionSupplementKg = extraLiters * 0.42;
      notes.push(
        getLocalizedNote(
          lang,
          `🥛 دعم إنتاج الحليب (${prodYield} لتر/يوم): +${productionSupplementKg.toFixed(2)} كجم مركز لكل رأس`,
          `🥛 Milk yield ration (${prodYield} L/day): +${productionSupplementKg.toFixed(2)} kg DM/head`
        )
      );
    } else if (species.id === 'layer') {
      // Scale around 85% baseline lay rate
      const layClamped = Math.min(100, Math.max(20, prodYield));
      productionMultiplier = 0.86 + (layClamped / 100) * 0.20;
      notes.push(
        getLocalizedNote(
          lang,
          `🥚 ضبط نسبة البيض (${layClamped}%): معايرة البروتين والطاقة للإنتاج الفعلي`,
          `🥚 Egg production calibration (${layClamped}% lay rate)`,
          `🥚 Calibrage ponte (${layClamped}% taux de ponte)`,
          `🥚 Calibración postura (${layClamped}% tasa de postura)`,
          `🥚 Legeleistungskalibrierung (${layClamped}% Legerate)`,
          `🥚 实际产蛋率校准 (${layClamped}%)`
        )
      );
    }
  }

  if (species.id === 'layer') {
    const layerStats = computeLayerEngineeringMetrics({
      ageDays: !isNaN(ageDays) && ageDays > 0 ? ageDays : undefined,
      weightKg,
      count,
      ambientTempC: !isNaN(tempC) ? tempC : undefined,
      layRatePct: !isNaN(prodYield) && prodYield > 0 ? prodYield : undefined,
      lang,
    });
    notes.push(
      getLocalizedNote(
        lang,
        `📊 معيار ISA Brown (الأسبوع ${layerStats.weekAge}): الوزن المستهدف ${layerStats.targetBodyWeightG} جم (الحالي ${layerStats.actualBodyWeightG} جم | انحراف ${layerStats.weightDeviationPct > 0 ? '+' : ''}${layerStats.weightDeviationPct}%) | إنتاج متوقع ~${layerStats.expectedLayPct}% (${layerStats.estimatedDailyEggs.toLocaleString()} بيضة/يوم)`,
        `📊 ISA Brown Std (Week ${layerStats.weekAge}): Target ${layerStats.targetBodyWeightG}g (Actual ${layerStats.actualBodyWeightG}g, ${layerStats.weightDeviationPct > 0 ? '+' : ''}${layerStats.weightDeviationPct}%) | Std Lay ~${layerStats.expectedLayPct}% (~${layerStats.estimatedDailyEggs.toLocaleString()} eggs/day)`,
        `📊 Standard ISA Brown (Sem. ${layerStats.weekAge}) : Poids cible ${layerStats.targetBodyWeightG}g (Réel ${layerStats.actualBodyWeightG}g, ${layerStats.weightDeviationPct}%) | Ponte ~${layerStats.expectedLayPct}% (~${layerStats.estimatedDailyEggs} œufs/j)`,
        `📊 Estándar ISA Brown (Sem. ${layerStats.weekAge}): Peso meta ${layerStats.targetBodyWeightG}g (Actual ${layerStats.actualBodyWeightG}g) | Postura ~${layerStats.expectedLayPct}% (~${layerStats.estimatedDailyEggs} huevos/día)`,
        `📊 ISA-Standard (Woche ${layerStats.weekAge}): Zielgewicht ${layerStats.targetBodyWeightG}g (Ist ${layerStats.actualBodyWeightG}g) | Legerate ~${layerStats.expectedLayPct}% (~${layerStats.estimatedDailyEggs} Eier/Tag)`,
        `📊 ISA海兰标准（第${layerStats.weekAge}周）：标准体重 ${layerStats.targetBodyWeightG}g（实测 ${layerStats.actualBodyWeightG}g）| 参考产蛋率 ${layerStats.expectedLayPct}%（日产约 ${layerStats.estimatedDailyEggs} 枚）`
      ),
      getLocalizedNote(
        lang,
        `💡 إضاءة وكالسيوم ISA/ITELV: ${layerStats.targetLightHours} ساعة ضوء يومياً بشدة ${layerStats.targetLightLux} لوكس | الكالسيوم المطلوب ${layerStats.targetCalciumPct}% (${layerStats.coarseCalciumSharePct}% منه حبيبات جير خشنة مساءً)${layerStats.midnightFeedingNeeded ? ' + إضاءة ليلية 1.5 ساعة منتصف الليل لتعويض نقص الأكل في الحر!' : ''}`,
        `💡 Light & Calcium (ISA/ITELV): ${layerStats.targetLightHours}h photoperiod @ ${layerStats.targetLightLux} lux | Calcium ${layerStats.targetCalciumPct}% (${layerStats.coarseCalciumSharePct}% coarse afternoon grit)${layerStats.midnightFeedingNeeded ? ' + 1.5h midnight snack light due to heat!' : ''}`,
        `💡 Éclairement & Calcium : ${layerStats.targetLightHours}h/j à ${layerStats.targetLightLux} lux | Calcium ${layerStats.targetCalciumPct}% (${layerStats.coarseCalciumSharePct}% granulés grossiers le soir)`,
        `💡 Luz y Calcio: ${layerStats.targetLightHours}h luz @ ${layerStats.targetLightLux} lux | Calcio ${layerStats.targetCalciumPct}% (${layerStats.coarseCalciumSharePct}% calcita gruesa PM)`,
        `💡 Licht & Kalzium: ${layerStats.targetLightHours}h bei ${layerStats.targetLightLux} Lux | Kalzium ${layerStats.targetCalciumPct}% (${layerStats.coarseCalciumSharePct}% grober Grit abends)`,
        `💡 光照与钙质（ISA/ITELV）：每日 ${layerStats.targetLightHours}h 光照（${layerStats.targetLightLux} lux）| 日粮钙 ${layerStats.targetCalciumPct}%（晚间粗粒石粉占 ${layerStats.coarseCalciumSharePct}%）`
      ),
      getLocalizedNote(
        lang,
        `🏭 مواصفات الأقفاص والتهوية (دليل ITELV): مساحة أقفاص ${layerStats.cageAreaTotalSqm} م² (${layerStats.cageAreaCm2PerHen} سم²/طائر) | طول معالف ${layerStats.feederLengthTotalM} م (${layerStats.feederCmPerHen} سم/طائر) | ${layerStats.nippleDrinkersCount} حلمة نيبل | تهوية ${layerStats.ventilationMinM3h}–${layerStats.ventilationMaxM3h.toLocaleString()} م³/ساعة`,
        `🏭 ITELV Cage & Ventilation Sizing: ${layerStats.cageAreaTotalSqm} m² cages (${layerStats.cageAreaCm2PerHen} cm²/hen) | ${layerStats.feederLengthTotalM} m feeder (${layerStats.feederCmPerHen} cm/hen) | ${layerStats.nippleDrinkersCount} nipples | Airflow ${layerStats.ventilationMinM3h}–${layerStats.ventilationMaxM3h.toLocaleString()} m³/h`,
        `🏭 Normes Cages ITELV : ${layerStats.cageAreaTotalSqm} m² de cages (${layerStats.cageAreaCm2PerHen} cm²/poule) | ${layerStats.feederLengthTotalM} m mangeoire | ${layerStats.nippleDrinkersCount} pipettes | Débit d'air ${layerStats.ventilationMinM3h}–${layerStats.ventilationMaxM3h} m³/h`,
        `🏭 Dimensionamiento Jaulas ITELV: ${layerStats.cageAreaTotalSqm} m² (${layerStats.cageAreaCm2PerHen} cm²/ave) | ${layerStats.feederLengthTotalM} m comedero | ${layerStats.nippleDrinkersCount} niples | Ventilación ${layerStats.ventilationMinM3h}–${layerStats.ventilationMaxM3h} m³/h`,
        `🏭 ITELV-Käfig- & Lüftungsnorm: ${layerStats.cageAreaTotalSqm} m² Käfigfläche | ${layerStats.feederLengthTotalM} m Troglänge | ${layerStats.nippleDrinkersCount} Nippeltränken | Luftdurchsatz ${layerStats.ventilationMinM3h}–${layerStats.ventilationMaxM3h} m³/h`,
        `🏭 笼养与通风设计（ITELV规范）：笼底面积 ${layerStats.cageAreaTotalSqm} m²（${layerStats.cageAreaCm2PerHen} cm²/只）| 料槽长度 ${layerStats.feederLengthTotalM} 米 | 乳头饮水器 ${layerStats.nippleDrinkersCount} 个 | 通风量 ${layerStats.ventilationMinM3h}–${layerStats.ventilationMaxM3h} m³/h`
      )
    );
  } else if (isItelvSupportedSpecies(species.id)) {
    const itelvStats = computeItelvLivestockMetrics({
      speciesId: species.id,
      weightKg,
      count,
      ageDays: !isNaN(ageDays) && ageDays > 0 ? ageDays : undefined,
      ambientTempC: !isNaN(tempC) ? tempC : undefined,
      lang,
    });
    notes.push(...itelvStats.summaryNotes);
    if (itelvStats.heatStressAlert && itelvStats.heatAlertBody) {
      notes.push(`🚨 ${itelvStats.heatAlertTitle || ''} ${itelvStats.heatAlertBody}`);
    }
  } else if (isInstituteSupportedSpecies(species.id)) {
    const instStats = computeInstituteTechnicalMetrics({
      speciesId: species.id,
      weightKg,
      count,
      ageDays: !isNaN(ageDays) && ageDays > 0 ? ageDays : undefined,
      ambientTempC: !isNaN(tempC) ? tempC : undefined,
      lang,
    });
    notes.push(...instStats.summaryNotes);
    if (instStats.alertTriggered && instStats.alertBody) {
      notes.push(`🚨 ${instStats.alertTitle || ''} ${instStats.alertBody}`);
    }
  }

  const supplementInSelectedUnit = isLb ? productionSupplementKg / 0.45359237 : productionSupplementKg;

  // Compute dailyFeedPerUnit in selected unit (kg or lb)
  const effectiveRate = species.feedingRate * ageFactor * tempFactor * productionMultiplier;
  const dailyFeedPerUnit = rawWeight * effectiveRate + supplementInSelectedUnit;
  const dailyFeedTotal = dailyFeedPerUnit * count;
  const totalFeedNeeded = rawWeight * fcr;

  // Protein & Energy
  const dailyProtein = dailyFeedTotal * (feedType.protein / 100);
  const dailyFeedTotalKg = isLb ? dailyFeedTotal * 0.45359237 : dailyFeedTotal;
  const dailyEnergy = dailyFeedTotalKg * (feedType.energy / 1000);
  const feedConversionEfficiency = (1 / fcr) * 100;

  if (species.id === 'aquaponics') {
    const ratioGPerSqm =
      feedType.id === 'aquaponics_fruiting_coupled'
        ? 70
        : feedType.id === 'aquaponics_media_bed'
        ? 55
        : 45;
    const dailyFeedG = dailyFeedTotalKg * 1000;
    const coupledPlantSqm = Math.max(0.5, Number((dailyFeedG / ratioGPerSqm).toFixed(1)));
    const totalBiomassKg = weightKg * count;
    const recommendedTankM3 = Math.max(0.5, Number((totalBiomassKg / 22).toFixed(1)));
    const biofilterK1L = Math.max(25, Math.round(((dailyFeedG * 0.032) / 0.35 / 500) * 1000 * 1.35));
    const estMonthlyVegKg = Math.round(coupledPlantSqm * (ratioGPerSqm === 70 ? 5.8 : 4.5));
    notes.push(
      getLocalizedNote(
        lang,
        `🌿 ربط الأكوابونيك الفعلي (${ratioGPerSqm} جم علف/م²/يوم): علف الأسماك اليومي (${dailyFeedTotalKg.toFixed(2)} كجم) يغذّي ${coupledPlantSqm} م² خضر مائية، ينتج ~${estMonthlyVegKg} كجم خضر/شهر، ويحتاج فلتر K1 حيوي ${biofilterK1L} لتر وحوض ${recommendedTankM3} م³ عند pH 6.8–7.0.`,
        `🌿 Coupled Aquaponics Balance (${ratioGPerSqm} g/m²/day): ${dailyFeedTotalKg.toFixed(2)} kg daily fish pellets sustain ${coupledPlantSqm} m² hydroponic crops (~${estMonthlyVegKg} kg veg/mo) with ${biofilterK1L} L K1 biofilter & ${recommendedTankM3} m³ tank @ pH 6.8–7.0.`
      )
    );
  } else if (species.id === 'mullet') {
    const totalBiomassKg = weightKg * count;
    const pondSqm = Math.max(20, Math.round(count / 2.0));
    const polycultureCarpTilapia = Math.round(count * 1.5);
    notes.push(
      getLocalizedNote(
        lang,
        `🐟 بوري المياه العذبة (استزراع مختلط FAO): لكتلة ${Math.round(totalBiomassKg)} كجم يُنصح ببركة ترابية ${pondSqm} م² (2 سمكة/م²) مع إمكانية دمج ~${polycultureCarpTilapia} كارب/بلطي؛ ضع شبك منع القفز بارتفاع 40 سم وخفّض ملوحة الزريعة تدريجياً (≤5 ppt/يوم).`,
        `🐟 Freshwater Mullet Polyculture: ${Math.round(totalBiomassKg)} kg biomass fits a ${pondSqm} m² pond (~2 fish/m²) alongside ~${polycultureCarpTilapia} carp/tilapia; install 40 cm jump nets & acclimate estuary fry ≤5 ppt/day.`
      )
    );
  } else if (species.id === 'eel') {
    const totalBiomassKg = weightKg * count;
    const isCapture = feedType.id === 'eel_lagoon_capture_live';
    const tankM3 = Math.max(0.5, Number((totalBiomassKg / 65).toFixed(1)));
    const iceOrLiveTankL = Math.max(80, Math.round(totalBiomassKg * 2.5));
    notes.push(
      isCapture
        ? getLocalizedNote(
            lang,
            `🐍 صيد أنقليس البحيرات (الأوبيرة/الملاح/إشكل/بنزرت): لكمية ${Math.round(totalBiomassKg)} كجم جهّز حوض نقل حي مبرد 6–10°م بسعة ~${iceOrLiveTankL} لتر وأكسجين نقي، مع الالتزام بالحجم القانوني >30–35 سم وحصص GFCM/CITES.`,
            `🐍 Lagoon Eel Capture (Algeria/Tunisia): For ${Math.round(totalBiomassKg)} kg catch prepare ~${iceOrLiveTankL} L chilled oxygenated transport (6–10°C), honor >30–35 cm minimum size & GFCM/CITES quotas.`
          )
        : getLocalizedNote(
            lang,
            `🐍 تربية الأنقليس RAS: لكتلة ${Math.round(totalBiomassKg)} كجم يلزم حوض RAS معتم نسبياً بحجم ${tankM3} م³ (~65 كجم/م³)، أكسجين >6 ملغ/ل، مصافي فائض محكمة ضد التسلق، وفرز حجمي كل 4 أسابيع.`,
            `🐍 Eel RAS Farming: ${Math.round(totalBiomassKg)} kg biomass requires ~${tankM3} m³ shaded RAS tank (~65 kg/m³), DO >6 mg/L, anti-escape overflow mesh & 4-week size grading.`
          )
    );
  } else if (species.id === 'catfish_clarias') {
    const totalBiomassKg = weightKg * count;
    const tankM3 = Math.max(1, Number((totalBiomassKg / 80).toFixed(1)));
    notes.push(
      getLocalizedNote(
        lang,
        `🐟 السلور الأفريقي (Clarias): لكتلة ${Math.round(totalBiomassKg)} كجم يكفي حوض إسمنتي/RAS بحجم ${tankM3} م³ (كثافة ~80 كجم/م³) مع تغيير ماء 25%/يوم لخفض الأمونيا وفرز الصغار كل 2–3 أسابيع.`,
        `🐟 African Catfish (Clarias): ${Math.round(totalBiomassKg)} kg biomass requires ~${tankM3} m³ tank (~80 kg/m³); flush 25% water daily for ammonia control & size-grade juveniles every 2–3 weeks.`
      )
    );
  } else if (species.id === 'pikeperch_trout') {
    const totalBiomassKg = weightKg * count;
    const tankM3 = Math.max(1, Number((totalBiomassKg / 28).toFixed(1)));
    notes.push(
      getLocalizedNote(
        lang,
        `🐟 المياه الباردة (تروتة/ساندر): لكتلة ${Math.round(totalBiomassKg)} كجم يلزم مجرى/قفص بحجم ${tankM3} م³ بأكسجين عالٍ >7 ملغ/ل وإضاءة خافتة للساندر مع مراقبة صارمة لعدم تجاوز الحرارة 20°م للتروتة.`,
        `🐟 Coldwater Trout / Pikeperch: ${Math.round(totalBiomassKg)} kg biomass needs ~${tankM3} m³ raceway/cage with DO >7 mg/L; keep water <20°C for trout and dim lighting for sandre.`
      )
    );
  }

  // 4. Daily Drinking / Process Water Requirement (Liters)
  let waterRatioPerKgDm = 2.4;
  if (species.id === 'broiler' || species.id === 'layer') waterRatioPerKgDm = 2.0;
  else if (species.id === 'dairy_cow' || species.id === 'dairy_goat') waterRatioPerKgDm = 3.8;
  else if (species.category === 'aquatic') waterRatioPerKgDm = 0; // fish live in water
  else if (species.id === 'protected_vegetables') waterRatioPerKgDm = 84.0; // scales to ~3.8 L/m² drip daily
  else if (species.category === 'crops') waterRatioPerKgDm = 1.8;
  else if (species.category === 'agro') {
    waterRatioPerKgDm =
      species.id === 'essential_oils'
        ? 25.0
        : species.id === 'date_palm_processing'
        ? 2.2
        : species.id === 'cheese_making'
        ? 1.5
        : species.id === 'biogas_biofertilizer'
        ? 1.2
        : species.id === 'circular_farm_hub'
        ? 4.2
        : species.id === 'animal_manure_fertilizer'
        ? 0.25
        : species.id === 'charcoal_all_methods'
        ? (feedType.id === 'chr_compressed_briquettes' || feedType.id === 'chr_coconut_olive_shisha' ? 0.30 : 0.05)
        : species.id === 'vinegar_probiotic_em'
        ? 0.90
        : species.id === 'fish_amino_acid'
        ? 0.20
        : species.id === 'wool_yarn_mill'
        ? 12.0
        : species.id === 'natural_soap_cosmetics'
        ? 0.32
        : species.id === 'botanical_perfumery'
        ? 0.25
        : 0.6;
  } else if (species.category === 'offgrid') {
    waterRatioPerKgDm =
      species.id === 'hydraulic_ram_pump'
        ? 4500.0
        : species.id === 'evaporative_cooler'
        ? 11.5
        : species.id === 'olla_coil_irrigation'
        ? 2.0
        : species.id === 'thermal_egg_incubator'
        ? 0.08
        : 0;
  }

  const milkWaterExtraLiters =
    (species.id === 'dairy_cow' || species.id === 'dairy_goat') && !isNaN(prodYield) && prodYield > 0
      ? prodYield * 3.0 * count
      : 0;

  const dailyWaterLiters =
    waterRatioPerKgDm > 0
      ? Math.round((dailyFeedTotalKg * waterRatioPerKgDm * waterTempMultiplier + milkWaterExtraLiters) * 10) / 10
      : undefined;
  const waterPerUnitLiters = dailyWaterLiters !== undefined ? Math.round((dailyWaterLiters / count) * 100) / 100 : undefined;

  const schedule = getFeedingSchedule(species, lang);
  const feedPerMealTotal = dailyFeedTotal / schedule.feedingFrequency;
  const feedPerMealPerUnit = dailyFeedPerUnit / schedule.feedingFrequency;

  let dailyCost: number | undefined;
  let monthlyCost: number | undefined;
  if (input.costPerKg) {
    const costKg = parseFloat(normalizeDigits(input.costPerKg));
    if (!isNaN(costKg) && costKg > 0) {
      dailyCost = Math.round(dailyFeedTotal * costKg * 100) / 100;
      monthlyCost = Math.round(dailyCost * 30 * 100) / 100;
    }
  }

  return {
    dailyFeedPerUnit: Math.round(dailyFeedPerUnit * 1000) / 1000,
    dailyFeedTotal: Math.round(dailyFeedTotal * 1000) / 1000,
    totalFeedNeeded: Math.round(totalFeedNeeded * 1000) / 1000,
    fcr: Math.round(fcr * 100) / 100,
    dailyProtein: Math.round(dailyProtein * 1000) / 1000,
    dailyEnergy: Math.round(dailyEnergy * 100) / 100,
    feedConversionEfficiency: Math.round(feedConversionEfficiency * 100) / 100,
    feedingFrequency: schedule.feedingFrequency,
    feedingTimes: schedule.feedingTimes,
    feedPerMealTotal: Math.round(feedPerMealTotal * 1000) / 1000,
    feedPerMealPerUnit: Math.round(feedPerMealPerUnit * 1000) / 1000,
    dailyCost,
    monthlyCost,
    dailyWaterLiters,
    waterPerUnitLiters,
    effectiveFeedingRatePct: Math.round(effectiveRate * 10000) / 100,
    stageLabel,
    tempAdjustmentPct,
    productionSupplementKg: productionSupplementKg > 0 ? Math.round(productionSupplementKg * 100) / 100 : undefined,
    engineNotes: notes,
  };
}

