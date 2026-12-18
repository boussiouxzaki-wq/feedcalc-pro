import { Language } from '../types';

export type FarmActivityId =
  | 'poultry'
  | 'ruminants'
  | 'rabbits'
  | 'beekeeping'
  | 'aquaculture'
  | 'greenhouse_veg'
  | 'orchards'
  | 'forage_crops'
  | 'agro_processing'
  | 'offgrid_solar';

export type ClimateHazardId =
  | 'frost'
  | 'cold'
  | 'heatwave'
  | 'high_humidity'
  | 'arid_drought'
  | 'high_wind'
  | 'heavy_rain'
  | 'temp_swing'
  | 'nominal';

export type AlertSeverity = 'critical' | 'warning' | 'ok';

export interface WeatherMetrics {
  tempCurrent: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  windSpeed: number;
  windGust: number;
  rainMm: number;
  uvMax?: number;
  et0Mm?: number;
  weatherCode?: number;
}

export interface DailyForecastItem {
  dateIso: string;
  tempMin: number;
  tempMax: number;
  rainMm: number;
  windGustMax: number;
  et0Mm?: number;
  weatherCode: number;
}

export interface ClimatePresetLocation {
  id: string;
  label: string;
  regionNote: string;
  lat: number;
  lon: number;
  fallbackWeather: WeatherMetrics;
}

export interface DetectedClimateAlert {
  id: ClimateHazardId;
  severity: AlertSeverity;
  title: string;
  metricBadge: string;
  summary: string;
}

export interface ActivityClimateAdvice {
  activityId: FarmActivityId;
  activityName: string;
  comfortRange: string;
  riskLevel: AlertSeverity;
  headline: string;
  actions: string[];
  criticalThresholdNote: string;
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

export function mapSpeciesIdToActivity(speciesId?: string): FarmActivityId {
  switch (speciesId) {
    case 'broiler':
    case 'layer':
    case 'poultry_hatchery':
    case 'thermal_egg_incubator':
      return 'poultry';
    case 'sheep':
    case 'dairy_cow':
    case 'beef_cow':
    case 'dairy_goat':
    case 'camel':
    case 'swine':
      return 'ruminants';
    case 'rabbit':
      return 'rabbits';
    case 'honeybee':
    case 'bee_products':
    case 'beekeeper_calendar':
    case 'livestock_beekeeping_hub':
      return 'beekeeping';
    case 'tilapia':
    case 'carp':
    case 'seabass':
    case 'mariculture':
    case 'spirulina':
    case 'marine_fishing':
    case 'inland_fishing':
    case 'aquaponics':
    case 'mullet':
    case 'eel':
    case 'catfish_clarias':
    case 'pikeperch_trout':
      return 'aquaculture';
    case 'protected_vegetables':
    case 'mushroom':
    case 'snail':
    case 'planting_calendar':
    case 'plant_pathology':
    case 'agri_extension':
    case 'agri_nursery':
      return 'greenhouse_veg';
    case 'fruit_trees':
    case 'olive_oil':
    case 'date_palm_processing':
      return 'orchards';
    case 'alfalfa':
    case 'azolla':
    case 'hydroponics':
    case 'bsf_insects':
    case 'vermicompost':
    case 'modern_irrigation':
    case 'natural_fertilizers':
      return 'forage_crops';
    case 'cheese_making':
    case 'dairy_butter_ghee':
    case 'essential_oils':
    case 'agro_preserves':
    case 'feed_pelleting':
    case 'botanical_perfumery':
    case 'natural_soap_cosmetics':
    case 'cold_oil_seeds':
    case 'biogas_biofertilizer':
    case 'animal_manure_fertilizer':
    case 'charcoal_all_methods':
    case 'vinegar_probiotic_em':
    case 'fish_amino_acid':
    case 'wool_yarn_mill':
    case 'circular_farm_hub':
    case 'farm_equipment':
    case 'agri_news_quiz':
      return 'agro_processing';
    case 'hydraulic_ram_pump':
    case 'vortex_cold_room':
    case 'evaporative_cooler':
    case 'solar_chimney_dryer':
    case 'olla_coil_irrigation':
    case 'vortex_hybrid_plant':
    case 'trompe_air_compressor':
    case 'fog_dew_harvester':
      return 'offgrid_solar';
    default:
      return 'poultry';
  }
}

export function getFarmActivities(lang: Language): { id: FarmActivityId; label: string; shortLabel: string; comfort: string }[] {
  return [
    {
      id: 'poultry',
      label: pick(lang, 'تربية الدواجن (لاحم، بياض ومفاقس)', 'Poultry (Broilers, Layers & Hatchery)', 'Aviculture (Chair, Ponte & Couvoir)', 'Avicultura (Engorde, Ponedoras e Incubación)', 'Geflügelhaltung (Mast, Lege & Brüterei)', '家禽养殖（肉鸡、蛋鸡与孵化）'),
      shortLabel: pick(lang, 'الدواجن', 'Poultry', 'Aviculture', 'Avicultura', 'Geflügel', '家禽'),
      comfort: '18–25°C · 50–70% RH',
    },
    {
      id: 'ruminants',
      label: pick(lang, 'المواشي والمجترات (أبقار، أغنام، ماعز، إبل)', 'Livestock & Ruminants (Cattle, Sheep, Goats, Camels)', 'Élevage Ruminants (Bovins, Ovins, Caprins)', 'Ganadería Rumiantes (Bovino, Ovino, Caprino)', 'Wiederkäuer (Rinder, Schafe, Ziegen)', '反刍家畜（牛、羊、山羊、骆驼）'),
      shortLabel: pick(lang, 'المواشي', 'Livestock', 'Ruminants', 'Ganado', 'Vieh', '牛羊'),
      comfort: 'THI < 72 · 5–26°C',
    },
    {
      id: 'rabbits',
      label: pick(lang, 'تربية الأرانب والأمهات', 'Rabbit Farming & Breeding Does', 'Cuniculture (Lapins & Reproducteurs)', 'Cunicultura (Conejos)', 'Kaninchenzucht', '肉兔与种兔养殖'),
      shortLabel: pick(lang, 'الأرانب', 'Rabbits', 'Lapins', 'Conejos', 'Kaninchen', '兔业'),
      comfort: '15–22°C · <28°C',
    },
    {
      id: 'beekeeping',
      label: pick(lang, 'تربية النحل والمناحل', 'Beekeeping & Apiary Management', 'Apiculture & Ruchers', 'Apicultura y Colmenas', 'Imkerei & Bienenstand', '蜜蜂养殖与蜂场管理'),
      shortLabel: pick(lang, 'النحل', 'Beekeeping', 'Apiculture', 'Apicultura', 'Imkerei', '养蜂'),
      comfort: '12–32°C · Wind <35 km/h',
    },
    {
      id: 'aquaculture',
      label: pick(lang, 'تربية الأسماك والسبيرولينا', 'Aquaculture & Spirulina Ponds', 'Aquaculture & Spiruline', 'Acuicultura y Espirulina', 'Aquakultur & Spirulina', '水产养殖与螺旋藻'),
      shortLabel: pick(lang, 'الأسماك', 'Aquaculture', 'Aquaculture', 'Acuicultura', 'Aquakultur', '水产'),
      comfort: '22–29°C · DO >4.5 mg/L',
    },
    {
      id: 'greenhouse_veg',
      label: pick(lang, 'البيوت المحمية والخضر (ITCMI)', 'Greenhouse & Field Vegetables (ITCMI)', 'Serres & Maraîchage (ITCMI)', 'Invernaderos y Hortalizas (ITCMI)', 'Gewächshaus & Gemüsebau', '大棚设施蔬菜 (ITCMI)'),
      shortLabel: pick(lang, 'الخضر والمحمية', 'Vegetables', 'Maraîchage', 'Hortalizas', 'Gemüse', '大棚蔬菜'),
      comfort: '15–28°C · 55–75% RH',
    },
    {
      id: 'orchards',
      label: pick(lang, 'الأشجار المثمرة، الزيتون والنخيل', 'Fruit Orchards, Olives & Date Palms', 'Arboriculture, Oliviers & Palmiers', 'Frutales, Olivo y Palma', 'Obstbau, Oliven & Palmen', '果园、油橄榄与椰枣'),
      shortLabel: pick(lang, 'الأشجار', 'Orchards', 'Arboriculture', 'Frutales', 'Obstbau', '果园'),
      comfort: 'No frost <2°C · Moderate ET0',
    },
    {
      id: 'forage_crops',
      label: pick(lang, 'الأعلاف الخضراء (برسيم، أزولا، شعير مستنبت)', 'Forage Crops, Azolla & Sprouted Barley', 'Fourrages (Luzerne, Azolla, Orge Germée)', 'Forrajes, Azolla y Germinados', 'Futterbau, Azolla & Keimfutter', '牧草、满江红与水培大麦'),
      shortLabel: pick(lang, 'الأعلاف', 'Forage', 'Fourrages', 'Forrajes', 'Futterbau', '牧草'),
      comfort: '16–30°C · Dry hay window',
    },
    {
      id: 'agro_processing',
      label: pick(lang, 'التصنيع الغذائي، التجفيف والبيوغاز والكمبوست', 'Agro-Processing, Solar Drying, Biogas & Compost', 'Transformation, Séchage, Biogaz & Compost', 'Agroindustria, Secado y Biogás', 'Verarbeitung, Trocknung & Biogas', '农产品加工、干燥、沼气与堆肥'),
      shortLabel: pick(lang, 'التصنيع والكمبوست', 'Processing', 'Agro-Transfo', 'Agroindustria', 'Verarbeitung', '加工/沼气'),
      comfort: 'RH <65% drying · >18°C biogas',
    },
    {
      id: 'offgrid_solar',
      label: pick(lang, 'الضخ الشمسي ومنظومات 0 كهرباء', 'Solar Well Pumping & Off-Grid Systems', 'Pompage Solaire & Systèmes 0 Électricité', 'Bombeo Solar y Sistemas Sin Red', 'Solarpumpen & Netzunabhängige Technik', '光伏水泵与零电力设备'),
      shortLabel: pick(lang, 'الطاقة والمضخات', 'Solar/Off-Grid', 'Solaire/0-Réseau', 'Solar/Off-Grid', 'Solar/Technik', '光伏/零电'),
      comfort: 'Clear Sun · Temp <35°C · No Freeze',
    },
  ];
}

export function getClimatePresets(lang: Language): ClimatePresetLocation[] {
  return [
    {
      id: 'algiers',
      label: pick(lang, 'الجزائر / متيجة (ساحلي معتدل)', 'Algiers / Mitidja (Coastal)', 'Alger / Mitidja (Côtier)'),
      regionNote: pick(lang, 'رطوبة ساحلية متوسطة وشتاء معتدل', 'Moderate coastal humidity & mild winter'),
      lat: 36.7538,
      lon: 3.0588,
      fallbackWeather: { tempCurrent: 16, tempMin: 10, tempMax: 18, humidity: 74, windSpeed: 18, windGust: 28, rainMm: 4, uvMax: 4, et0Mm: 2.1, weatherCode: 2 },
    },
    {
      id: 'guelma_setif',
      label: pick(lang, 'قالمة / سطيف (هضاب وداخلية)', 'Guelma / Setif (Highlands)', 'Guelma / Sétif (Hauts Plateaux)'),
      regionNote: pick(lang, 'برد شتوي وصقيع فجري، صيف حار', 'Cold winter frost risk & hot summer'),
      lat: 36.4621,
      lon: 7.4261,
      fallbackWeather: { tempCurrent: 11, tempMin: 3, tempMax: 14, humidity: 68, windSpeed: 20, windGust: 34, rainMm: 6, uvMax: 4, et0Mm: 1.9, weatherCode: 3 },
    },
    {
      id: 'biskra_sahara',
      label: pick(lang, 'بسكرة / وادي سوف (صحراوي وواحات)', 'Biskra / El Oued (Oasis & Desert)', 'Biskra / El Oued (Oasis Saharien)'),
      regionNote: pick(lang, 'تباين حراري، شهيلي صيفي وجفاف', 'High diurnal swing, hot wind & aridity'),
      lat: 34.8504,
      lon: 5.7281,
      fallbackWeather: { tempCurrent: 21, tempMin: 9, tempMax: 24, humidity: 34, windSpeed: 22, windGust: 38, rainMm: 0, uvMax: 6, et0Mm: 4.5, weatherCode: 1 },
    },
    {
      id: 'oran_west',
      label: pick(lang, 'وهران / مستغانم (غرب شبه جاف)', 'Oran / Mostaganem (Semi-Arid West)', 'Oran / Mostaganem (Semi-Aride)'),
      regionNote: pick(lang, 'رياح غربية ورطوبة متذبذبة', 'Western winds & variable humidity'),
      lat: 35.6971,
      lon: -0.6308,
      fallbackWeather: { tempCurrent: 17, tempMin: 11, tempMax: 20, humidity: 65, windSpeed: 24, windGust: 41, rainMm: 2, uvMax: 5, et0Mm: 2.8, weatherCode: 2 },
    },
    {
      id: 'cairo_delta',
      label: pick(lang, 'القاهرة / دلتا النيل', 'Cairo / Nile Delta', 'Le Caire / Delta du Nil'),
      regionNote: pick(lang, 'حار جاف مع ذروة حرارية صيفية', 'Warm arid valley with high summer heat'),
      lat: 30.0444,
      lon: 31.2357,
      fallbackWeather: { tempCurrent: 22, tempMin: 13, tempMax: 24, humidity: 48, windSpeed: 15, windGust: 24, rainMm: 0, uvMax: 6, et0Mm: 3.9, weatherCode: 0 },
    },
    {
      id: 'riyadh',
      label: pick(lang, 'الرياض (صحراوي قاري)', 'Riyadh (Continental Arid)', 'Riyad (Aride Continental)'),
      regionNote: pick(lang, 'إجهاد حراري وجفاف مرتفع', 'Severe heatwave & dry-air demand'),
      lat: 24.7136,
      lon: 46.6753,
      fallbackWeather: { tempCurrent: 25, tempMin: 14, tempMax: 27, humidity: 26, windSpeed: 19, windGust: 31, rainMm: 0, uvMax: 7, et0Mm: 5.2, weatherCode: 0 },
    },
  ];
}

export function computeLivestockTHI(tempC: number, humidityPct: number): number {
  const rh = Math.min(100, Math.max(0, humidityPct));
  return Number((0.8 * tempC + (rh / 100) * (tempC - 14.4) + 46.4).toFixed(1));
}

export function computeDewPoint(tempC: number, humidityPct: number): number {
  const rh = Math.min(100, Math.max(5, humidityPct));
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * tempC) / (b + tempC) + Math.log(rh / 100);
  return Number(((b * alpha) / (a - alpha)).toFixed(1));
}

export function decodeWmoWeatherLabel(code: number | undefined, lang: Language): string {
  if (code === undefined) return pick(lang, 'متغير', 'Variable', 'Variable');
  if (code === 0) return pick(lang, 'صحو ومشمس', 'Clear Sky', 'Ciel dégagé', 'Despejado', 'Klar', '晴朗');
  if (code >= 1 && code <= 3) return pick(lang, 'غائم جزئياً', 'Partly Cloudy', 'Partiellement nuageux', 'Parcialmente nublado', 'Teilweise bewölkt', '多云');
  if (code === 45 || code === 48) return pick(lang, 'ضباب / ندى كثيف', 'Fog / Heavy Dew', 'Brouillard / Rosée', 'Niebla', 'Nebel', '大雾/露水');
  if (code >= 51 && code <= 67) return pick(lang, 'أمطار / رذاذ', 'Rain / Drizzle', 'Pluie / Bruine', 'Lluvia', 'Regen', '降雨');
  if (code >= 71 && code <= 77) return pick(lang, 'ثلوج / صقيع', 'Snow / Freeze', 'Neige / Gel', 'Nieve', 'Schnee', '降雪/霜冻');
  if (code >= 80 && code <= 82) return pick(lang, 'زخات مطرية غزيرة', 'Heavy Rain Showers', 'Averses intenses', 'Chubascos fuertes', 'Starke Schauer', '强阵雨');
  if (code >= 95) return pick(lang, 'عاصفة رعدية وبَرَد', 'Thunderstorm / Hail', 'Orage / Grêle', 'Tormenta', 'Gewitter', '雷暴/冰雹');
  return pick(lang, 'طقس معتدل', 'Moderate Weather', 'Temps modéré');
}

export function detectClimateAlerts(w: WeatherMetrics, lang: Language): DetectedClimateAlert[] {
  const alerts: DetectedClimateAlert[] = [];
  const swing = w.tempMax - w.tempMin;

  if (w.tempMin <= 4) {
    const isCritical = w.tempMin <= 0;
    alerts.push({
      id: 'frost',
      severity: isCritical ? 'critical' : 'warning',
      title: isCritical
        ? pick(lang, 'تحذير صقيع متجمد (≤ 0°م)', 'Severe Freeze / Frost Alert (≤ 0°C)', 'Alerte Gel Sévère (≤ 0°C)', 'Alerta Helada Severa', 'Starker Frost (≤ 0°C)', '严重霜冻预警 (≤ 0°C)')
        : pick(lang, 'خطر صقيع فجري (≤ 4°م)', 'Dawn Frost Risk (≤ 4°C)', 'Risque de Gelée Matinale (≤ 4°C)', 'Riesgo de Helada (≤ 4°C)', 'Bodenfrostgefahr (≤ 4°C)', '清晨霜冻风险 (≤ 4°C)'),
      metricBadge: `${w.tempMin.toFixed(1)}°C`,
      summary: pick(
        lang,
        'انخفاض خطير ليلاً يهدد الخضر المكشوفة، الأزهار، الحضنة في النحل، وأنابيب الضخ المكشوفة.',
        'Overnight chill threatens tender crops, orchard blooms, bee brood & exposed irrigation pipes.'
      ),
    });
  } else if (w.tempMin <= 10) {
    alerts.push({
      id: 'cold',
      severity: 'warning',
      title: pick(lang, 'برودة تحت 10°م (تنبيه النحل والحيوانات الفتية)', 'Cold Alert <10°C (Bees & Young Stock)', 'Froid <10°C (Abeilles & Jeunes)', 'Frío <10°C', 'Kälte <10°C', '低温低于10°C预警'),
      metricBadge: `${w.tempMin.toFixed(1)}°C`,
      summary: pick(
        lang,
        'يُمنع فتح خلايا النحل تحت 10°م، ويزيد احتياج الكتاكيت والحملان للتدفئة والعزل.',
        'Do not open beehives below 10°C; protect chicks, lambs & tilapia ponds from cold stress.'
      ),
    });
  }

  if (w.tempMax >= 34) {
    const isCritical = w.tempMax >= 39;
    alerts.push({
      id: 'heatwave',
      severity: isCritical ? 'critical' : 'warning',
      title: isCritical
        ? pick(lang, 'موجة حر وإجهاد حراري حرج (≥ 39°م)', 'Extreme Heatwave Alert (≥ 39°C)', 'Canicule Critique (≥ 39°C)', 'Ola de Calor Extrema', 'Extreme Hitzewelle', '极端高温热应激预警')
        : pick(lang, 'ارتفاع حرارة النهار (≥ 34°م)', 'High Daytime Heat (≥ 34°C)', 'Forte Chaleur Diurne (≥ 34°C)', 'Calor Alto Diurno', 'Hohe Tageshitze', '日间高温预警'),
      metricBadge: `${w.tempMax.toFixed(1)}°C`,
      summary: pick(
        lang,
        'خطر نفوق الأرانب والدواجن، هبوط الحليب والأكسجين في الأسماك، وذوبان شمع النحل.',
        'High risk of poultry/rabbit mortality, dairy yield drop, fish O2 crash & comb collapse.'
      ),
    });
  }

  if (w.windGust >= 40) {
    const isCritical = w.windGust >= 60;
    alerts.push({
      id: 'high_wind',
      severity: isCritical ? 'critical' : 'warning',
      title: isCritical
        ? pick(lang, 'عاصفة وهبات رياح عنيفة (≥ 60 كم/س)', 'Severe Gale Gusts (≥ 60 km/h)', 'Rafales Violentes (≥ 60 km/h)', 'Rachas Violentas', 'Sturmwarnung', '强风/烈风预警')
        : pick(lang, 'رياح نشطة (≥ 40 كم/س)', 'Strong Wind Gusts (≥ 40 km/h)', 'Vents Forts (≥ 40 km/h)', 'Viento Fuerte', 'Starker Wind', '大风预警'),
      metricBadge: `${Math.round(w.windGust)} km/h`,
      summary: pick(
        lang,
        'تهدد أغطية البيوت المحمية، أغطية خلايا النحل، وتمنع الرش الورقي أو حرق الفحم المكشوف.',
        'Threatens greenhouse plastic, beehive lids, solar trackers & causes pesticide spray drift.'
      ),
    });
  }

  if (w.rainMm >= 15) {
    const isCritical = w.rainMm >= 35;
    alerts.push({
      id: 'heavy_rain',
      severity: isCritical ? 'critical' : 'warning',
      title: isCritical
        ? pick(lang, 'أمطار غزيرة وخطر سيول (≥ 35 ملم)', 'Heavy Rain & Flood Risk (≥ 35 mm)', 'Pluies Diluviennes / Crues (≥ 35 mm)', 'Lluvias Intensas', 'Starkregen / Hochwasser', '暴雨与内涝预警')
        : pick(lang, 'تساقطات مطرية غزيرة (≥ 15 ملم)', 'Significant Rain Alert (≥ 15 mm)', 'Fortes Pluies (≥ 15 mm)', 'Lluvia Fuerte', 'Starker Niederschlag', '强降雨预警'),
      metricBadge: `${w.rainMm.toFixed(1)} mm`,
      summary: pick(
        lang,
        'احمِ المناحل من مجاري السيول، امنع جريان المياه العكرة لبرك السمك، وأجّل حش الأعلاف.',
        'Elevate apiaries off flood paths, divert muddy runoff from fish ponds & pause hay baling.'
      ),
    });
  }

  if (w.humidity >= 78) {
    alerts.push({
      id: 'high_humidity',
      severity: w.humidity >= 88 ? 'critical' : 'warning',
      title: pick(lang, 'رطوبة مرتفعة وخطر الفطريات (≥ 78%)', 'High Humidity & Fungal Risk (≥ 78%)', 'Humidité Élevée / Mildiou (≥ 78%)', 'Humedad Alta / Hongos', 'Hohe Luftfeuchte / Pilzgefahr', '高湿与真菌病害预警'),
      metricBadge: `${Math.round(w.humidity)}% RH`,
      summary: pick(
        lang,
        'تنشّط الميلديو والبياض بالبيوت المحمية، ترطب فرشة الدواجن، وتعفن الأعلاف والتجفيف الشمسي.',
        'Triggers greenhouse blight, damp poultry litter/coccidiosis, moldy stored hay & slow drying.'
      ),
    });
  } else if (w.humidity <= 30 || (w.et0Mm !== undefined && w.et0Mm >= 5.5)) {
    alerts.push({
      id: 'arid_drought',
      severity: 'warning',
      title: pick(lang, 'جفاف وتبخر مرتفع (حاجة سقي مضاعفة)', 'Dry Air & High Evapotranspiration', 'Air Sec & Forte Évaporation', 'Sequía / Alta Evapotranspiración', 'Trockenheit & Hohe Verdunstung', '干燥与高蒸散预警'),
      metricBadge: `${Math.round(w.humidity)}% RH`,
      summary: pick(
        lang,
        'استهلاك الماء يقفز في المواشي والزراعات ويزداد نشاط العنكبوت الأحمر.',
        'Water demand surges for livestock & crops; watch for spider mites in dry greenhouses.'
      ),
    });
  }

  if (swing >= 14) {
    alerts.push({
      id: 'temp_swing',
      severity: 'warning',
      title: pick(lang, 'تذبذب حراري حاد بين الليل والنهار (ΔT ≥ 14°م)', 'Sharp Day/Night Swing (ΔT ≥ 14°C)', 'Écart Thermique Brutal (ΔT ≥ 14°C)', 'Oscilación Térmica Brusca', 'Starke Tag-Nacht-Schwankung', '昼夜温差剧烈预警'),
      metricBadge: `Δ${swing.toFixed(0)}°C`,
      summary: pick(
        lang,
        'يسبب التهاب رئوي لدى العجول والحملان والأرانب وتكثف قطرات الندى داخل الدفيئات.',
        'Triggers respiratory pneumonia in calves/lambs/rabbits & condensation inside tunnels.'
      ),
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      id: 'nominal',
      severity: 'ok',
      title: pick(lang, 'ظروف مناخية مستقرة وملائمة للعمل الميداني', 'Favorable & Stable Weather Window', 'Météo Favorable et Stable', 'Clima Estable y Favorable', 'Stabile & Günstige Wetterlage', '气象平稳适宜农事作业'),
      metricBadge: `${w.tempMin.toFixed(0)}–${w.tempMax.toFixed(0)}°C`,
      summary: pick(
        lang,
        'لا توجد أخطار مناخية حرجة حالياً — فرصة مثالية للتهوية، الفحص، الرش الحيوي، أو الترحيل.',
        'No severe hazards detected — optimal window for inspections, pruning, bio-sprays or planting.'
      ),
    });
  }

  return alerts;
}

export function getActivityClimateAdvice(
  activityId: FarmActivityId,
  w: WeatherMetrics,
  lang: Language
): ActivityClimateAdvice {
  const hasFrost = w.tempMin <= 4;
  const hasCold = w.tempMin <= 10;
  const hasHeat = w.tempMax >= 34;
  const hasSevereHeat = w.tempMax >= 38;
  const hasWind = w.windGust >= 40;
  const hasRain = w.rainMm >= 15;
  const hasHighRh = w.humidity >= 78;
  const hasSwing = w.tempMax - w.tempMin >= 14;
  const thi = computeLivestockTHI(w.tempMax, w.humidity);

  switch (activityId) {
    case 'poultry': {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (hasHeat || thi >= 78) {
        riskLevel = hasSevereHeat ? 'critical' : 'warning';
        actions.push(pick(lang, 'ارفع العلف من أمام الطيور في ذروة الحر (11:00–16:00) وركّز التغذية ليلاً وفجراً لتفادي نفوق الإجهاد الحراري.', 'Withdraw feed during peak heat (11:00–16:00) and shift feeding to cool dawn/night hours to prevent heat stroke.'));
        actions.push(pick(lang, 'أضف فيتامين C (1–2 غ/10 ل) أو بيكربونات الصوديوم في ماء شرب بارد (<20°م) وشغّل خلايا التبريد/الرش الضبابي.', 'Add Vitamin C + electrolytes in cool (<20°C) water and run cooling pads/misters carefully without soaking litter.'));
      }
      if (hasFrost || hasCold || hasSwing) {
        if (riskLevel === 'ok') riskLevel = hasFrost ? 'critical' : 'warning';
        actions.push(pick(lang, 'أغلق فتحات التيارات الباردة المباشرة مع إبقاء تهوية دنيا (Minimum Ventilation) لطرد الأمونيا وثاني أكسيد الكربون.', 'Seal direct cold drafts while keeping minimum exhaust ventilation to prevent toxic ammonia & ascites.'));
        actions.push(pick(lang, 'راقب حرارة التحضين للأسبوع الأول (32–34°م) وزد سماكة الفرشة الجافة (نشارة/تبن) لعزل الأرجل عن الأرضية الباردة.', 'Maintain 32–34°C brooding floor warmth and add dry deep litter (straw/shavings) for insulation.'));
      }
      if (hasHighRh) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'رطوبة >78% ترفع خطر الكوكسيديا والتصاق الفرشة: قلّب الفرشة وأضف الجير المطفي أو الزيوليت تحت السقايات.', 'RH >78% triggers wet litter & coccidiosis: turn caked bedding and inspect drinker nipple leaks immediately.'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, 'طقس مثالي (18–25°م): حافظ على برنامج الإضاءة القياسي (16 ساعة للبياض) ومراقبة استهلاك الماء اليومي (1.8× العلف).', 'Optimal thermal comfort: maintain standard photoperiod (16h layers) and 1.8–2.0 L water per kg feed.'));
        actions.push(pick(lang, 'مناسبة ممتازة لتنفيذ التحصينات الدورية وتنظيف خطوط الشرب دون إجهاد على القطيع.', 'Ideal window for routine water-line sanitation and scheduled poultry vaccinations.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'poultry')!.label,
        comfortRange: '18–25°C · RH 50–70%',
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, 'حالة طوارئ مناخية لعنابر الدواجن — تدخّل فوري!', 'Critical Poultry Climate Risk — Act Now!')
          : riskLevel === 'warning'
          ? pick(lang, 'تنبيه ضبط التهوية والحرارة داخل العنبر', 'Barn Ventilation & Microclimate Adjustment Needed')
          : pick(lang, 'أجواء مريحة للقطيع ومعامل التحويل مثالي', 'Optimal Poultry House Conditions'),
        actions,
        criticalThresholdNote: pick(lang, 'مؤشر الخطر: <12°م أو ΔT >14°م (تسمين فروج) | ≥30°م مع رطوبة >70% (إجهاد بياض)', 'Threshold: <12°C or ΔT >14°C (broilers) | ≥30°C + >70% RH (layer drop & heat mortality)'),
      };
    }

    case 'ruminants': {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (thi >= 72 || hasHeat) {
        riskLevel = thi >= 80 || hasSevereHeat ? 'critical' : 'warning';
        actions.push(pick(lang, `مؤشر الحرارة والرطوبة THI يبلغ ${thi}: للأبقار الحلوب فوق 72 يبدأ هبوط الحليب — قدّم العلف الأخضر ليلاً وركّز المراوح والمظلات.`, `THI is ${thi} (>72 heat threshold): dairy cows drop yield — shift fresh feed/TMR to night and provide full shade + fans.`));
        actions.push(pick(lang, 'ضاعف نقاط الشرب بماء نظيف غير ساخن وأضف بيكربونات الصوديوم (150–200 غ/بقرة) والأملاح لتعويض اللهاث.', 'Double cool water trough access and supply sodium bicarbonate + electrolytes to prevent rumen acidosis.'));
      }
      if (hasFrost || hasCold || hasRain || hasSwing) {
        if (riskLevel === 'ok') riskLevel = hasFrost || (hasCold && hasRain) ? 'critical' : 'warning';
        actions.push(pick(lang, 'برد + مطر أو تذبذب حراري يهدد الحملان والعجول بالالتهاب الرئوي: أمّن مأوى جاف خالٍ من تيارات الهواء وأرضية قش سميكة.', 'Cold wet wind or sharp ΔT threatens lambs/calves with pneumonia: provide dry draft-free shelter & thick straw bedding.'));
        if (hasRain) {
          actions.push(pick(lang, 'بعد المطر تجنب إخراج الأغنام للمرعى الغض صباحاً على معدة فارغة للوقاية من التسمم المعوي (Enterotoxemia)، وقدّم تبناً جافاً أولاً.', 'After rain, feed dry hay before morning grazing to prevent enterotoxemia (pulpy kidney) on lush wet pasture.'));
        }
      }
      if (hasHighRh && !hasRain) {
        actions.push(pick(lang, 'افحص السيلاج والتبن المخزن منعاً لتكون العفن والسموم الفطرية (أفلاتوكسين) مع الرطوبة المرتفعة.', 'Check stored silage & concentrates for mold/aflatoxin buildup during high humidity.'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, `مؤشر THI مستقر (${thi} < 72): شهية المجترات ومعامل التحويل الغذائي في أعلى مستوياتهما.`, `THI nominal (${thi} < 72): feed intake, rumen fermentation & dairy performance are optimal.`));
        actions.push(pick(lang, 'وقت مناسب للرعي المنتظم وتقليم الأظلاف وإعطاء مضادات الطفيليات الموسمية.', 'Good weather window for pasture grazing, hoof trimming & scheduled deworming.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'ruminants')!.label,
        comfortRange: `THI ${thi} (مثالي < 72)`,
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, `إجهاد حرج للمجترات (THI ${thi}) — حماية فورية`, `Critical Livestock Stress (THI ${thi})`)
          : riskLevel === 'warning'
          ? pick(lang, 'تنبيه حماية القطيع وتعديل التغذية والمأوى', 'Adjust Herd Shelter & Feeding Timing')
          : pick(lang, 'مناخ مستقر وملائم للإنتاج والرعي', 'Favorable Grazing & Barn Conditions'),
        actions,
        criticalThresholdNote: pick(lang, 'حد الأبقار: THI ≥ 72 يبدأ الإجهاد، THI ≥ 84 خطر نفوق | الحملان: بلل + برد <8°م', 'Dairy threshold: THI ≥ 72 milk drop, ≥ 84 danger | Lambs/kids: wet wind <8°C'),
      };
    }

    case 'rabbits': {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (w.tempMax >= 28) {
        riskLevel = w.tempMax >= 32 ? 'critical' : 'warning';
        actions.push(pick(lang, 'تحذير قاتل للأرانب (≥28–30°م): الأرانب لا تتعرق! ضع قارورات ماء مثلجة داخل الأقفاص، رطّب الستائر الخيشية، وأوقف التلقيح نهاراً.', 'Critical Rabbit Heat Warning (≥28–30°C): Rabbits cannot sweat! Place frozen water bottles in cages, wet burlap shades & pause daytime mating.'));
      }
      if (hasCold || hasSwing) {
        if (riskLevel === 'ok') riskLevel = w.tempMin <= 6 ? 'critical' : 'warning';
        actions.push(pick(lang, 'برودة أو تذبذب حراري: أضف قشاً نظيفاً في بيوت الولادة لحماية الخلفات العمياء وأغلق النوافذ المواجهة للتيارات الباردة.', 'Protect newborn kits in nest boxes with clean dry straw and eliminate cross-drafts completely.'));
      }
      if (hasHighRh) {
        actions.push(pick(lang, 'رطوبة >78% داخل العنبر تنشط الجرب والتهاب الأنف (البستريلا): نظف الزبل يومياً وحسّن التهوية العليا.', 'High humidity boosts ear mites & Pasteurella snuffles: remove manure daily and keep upper vents clear.'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, 'درجة الحرارة مثالية للأرانب (15–22°م): أنسب توقيت للتلقيح وجس الأمهات ورفع الخصوبة.', 'Ideal rabbit house zone (15–22°C): peak fertility window for breeding & kindling.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'rabbits')!.label,
        comfortRange: '15–22°C · حد قاتل >30°C',
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, 'خطر حراري أو برد حرج في عنبر الأرانب!', 'Critical Rabbitry Temperature Alert!')
          : riskLevel === 'warning'
          ? pick(lang, 'تنبيه ضبط الحرارة والتيارات في بيت الأرانب', 'Rabbitry Microclimate Warning')
          : pick(lang, 'حرارة مثالية للتكاثر والتسمين', 'Optimal Breeding & Fattening Climate'),
        actions,
        criticalThresholdNote: pick(lang, 'الأرانب تتوقف عن التبويض وتنفق فجأة فوق 30–32°م دون تبريد مائي/خيشي.', 'Does stop conceiving & risk fatal heatstroke above 30–32°C without evaporative cooling.'),
      };
    }

    case 'beekeeping': {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (hasCold || hasFrost) {
        riskLevel = 'critical';
        actions.push(pick(lang, 'توجيه الأستاذ خضراوي (<10°م): يُمنع فتح الخلايا وتبريد الحضنة! تأكد من ثقل الصندوق من الخارج وقدّم الكاندي أو العجينة البروتينية عند الضرورة فقط.', 'Below 10°C: DO NOT open brood nests! Heft hive weight quietly and supply dry candy or protein paste only if light.'));
      }
      if (hasWind) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'رياح قوية (≥40 كم/س): ثبّت أغطية الصناديق بأحجار ثقيلة وراجع مصدات الرياح وغطاء الباش (bâche).', 'High wind alert: place heavy weights on hive lids and inspect windbreaks & winter tarps.'));
      }
      if (hasRain) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'أمطار غزيرة: تفقد عدم تسرب المياه للأغطية وتأكد أن أرضية المنحل مرتفعة بعيدة عن مجاري السيول.', 'Heavy rain: check lid waterproofing and verify hives are elevated above flash-flood runoff paths.'));
      }
      if (hasHeat) {
        if (riskLevel === 'ok') riskLevel = hasSevereHeat ? 'critical' : 'warning';
        actions.push(pick(lang, 'حر شديد: ركّب مظلات شمسية فوق المنحل، أضف عاسلة فارغة للتهوية، وجدّد ماء أواني الشرب بالعوامات وادهن أرجل الحوامل بالشحم.', 'Heatwave: erect sunshades, add an empty ventilation super, refill float waterers & grease stand legs vs pests.'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, 'نافذة مناخية مثالية (>15°م ورياح هادئة): مناسب لفتح الخلايا، الفحص الأسبوعي، تقييم الملكة أو إجراء علاج الفاروا/التقسيم في موسمه.', 'Optimal apiary window (>15°C, calm wind): safe to open hives for weekly inspection, queen checks or seasonal work.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'beekeeping')!.label,
        comfortRange: 'سروح ≥ 14°م · ممنوع الفتح <10°م',
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, 'تنبيه منحل حرج: احمِ الطوائف ولا تفتح عش الحضنة!', 'Critical Apiary Alert — Protect Colonies!')
          : riskLevel === 'warning'
          ? pick(lang, 'إرشادات وقائية للمنحل (رياح/مطر/شمس)', 'Apiary Weather Precaution Active')
          : pick(lang, 'طقس مثالي لسروح النحل وفحص الخلايا', 'Ideal Foraging & Inspection Window'),
        actions,
        criticalThresholdNote: pick(lang, 'مرتبط بروزنامة النحال: الفتح <10°م يبرد الحضنة | الحر >36°م يذيب الشمع.', 'Synced with Beekeeper Almanac: Opening <10°C chills brood | >36°C melts comb.'),
      };
    }

    case 'aquaculture': {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (hasHeat) {
        riskLevel = hasSevereHeat ? 'critical' : 'warning';
        actions.push(pick(lang, 'الحر الشديد يخفض ذوبان الأكسجين بالماء! شغّل البدالات/المهويات طوال الليل والفجر وخفّض العلف 30–50% لتجنب الاختناق.', 'Heat cuts dissolved oxygen! Run aerators all night/dawn and reduce daily feed 30–50% to avoid mass asphyxia.'));
      }
      if (w.tempMin < 15) {
        if (riskLevel === 'ok') riskLevel = w.tempMin < 10 ? 'critical' : 'warning';
        actions.push(pick(lang, 'برد (البلطي حساس تحت 16°م): يبطؤ الهضم، لذا خفّض كمية العلف بشدة أو أوقفه تحت 14°م لمنع تعفن العلف وارتفاع الأمونيا، وغطِّ الأحواض بالبلاستيك.', 'Cold alert (Tilapia slows <16°C): cut feed drastically (halt <14°C) to stop ammonia spikes and cover ponds if needed.'));
      }
      if (hasRain) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'أمطار غزيرة: امنع دخول مياه السيول الطينية والمحملة ببقايا المبيدات للأحواض، وافحص درجة الحموضة pH ومستوى الأكسجين بعد العاصفة.', 'Heavy rain: block muddy field runoff from entering ponds and re-test pond pH, salinity & DO afterwards.'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, 'حرارة مريحة لأحواض البلطي والكارب والسبيرولينا: التغذية الكاملة ممكنة مع مراقبة الأكسجين قبل الشروق (>4.5 ملغ/ل).', 'Favorable water-pond climate: normal feeding & Spirulina harvest; keep pre-dawn DO >4.5 mg/L.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'aquaculture')!.label,
        comfortRange: 'بلطي/أكوابونيك 24–28°م · pH 6.8–7.0',
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, 'تنبيه حرج لأحواض السمك والأكوابونيك (أكسجين/برودة)', 'Critical Pond & Aquaponics Oxygen / Temp Alert')
          : riskLevel === 'warning'
          ? pick(lang, 'تنبيه ضبط التغذية والتهوية المائية والأكوابونيك', 'Adjust Pond/Aquaponics Feeding & Aeration')
          : pick(lang, 'أحواض مائية وأكوابونيك مستقرة وملائمة للنمو', 'Optimal Pond & Aquaponics Climate'),
        actions,
        criticalThresholdNote: pick(lang, 'CNRDPA/FAO: البلطي يتوقف عن الأكل <15°م وبكتيريا النترجة بالأكوابونيك تضعف <18°م | الحر يرفع سمية NH₃.', 'CNRDPA/FAO: Tilapia stops feeding <15°C & aquaponic nitrifiers slow <18°C | High heat spikes toxic NH₃.'),
      };
    }

    case 'greenhouse_veg': {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (hasFrost) {
        riskLevel = 'critical';
        actions.push(pick(lang, 'تنبيه صقيع (ITCMI): أغلق أبواب البيوت المحمية قبل الغروب (16:00) لإحتباس الحرارة، وركّب أغطية P17 الواقية للشتلات المكشوفة.', 'ITCMI Frost Guard: Seal greenhouse flaps by 16:00 to trap solar heat and deploy P17 frost fleece on field beds.'));
      }
      if (hasHighRh || (hasRain && w.tempMax >= 15)) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'إنذار مرض الميلديو (Mildiou) والبياض: الرطوبة >78% تشجع الفطريات؛ هوِّ الدفيئة باكراً عند الشروق لطرد الندى وتجنب السقي ليلاً.', 'High Late Blight / Botrytis Alert: Open top/side vents at sunrise to flush condensation; never irrigate late evening.'));
      }
      if (hasWind) {
        if (riskLevel === 'ok') riskLevel = w.windGust >= 55 ? 'critical' : 'warning';
        actions.push(pick(lang, 'رياح قوية: أحكم غلق النوافذ الجانبية وشدّ أسلاك البلاستيك قبل هبوب العاصفة لمنع تمزق الغطاء.', 'Strong wind: lock roll-up sidewalls and tighten plastic retention wires BEFORE peak gusts hit.'));
      }
      if (hasHeat) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'حرارة >34°م تسبب عقم حبوب اللقاح (الطماطم والفلفل) وتعفن الطرف الزهري: رُش تظليلاً كلسياً/شبك 35% وزِد عدد ريات التنقيط مع الكالسيوم.', 'Heat >34°C sterilizes tomato/pepper pollen & triggers blossom-end rot: apply 35% shade screen + split Ca drip pulses.'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, 'مناخ معتدل ومثالي للنمو الخضري والتلقيح داخل البيوت المحمية والحقول المفتوحة.', 'Ideal microclimate for pollination, fruit set & drip fertigation per ITCMI curves.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'greenhouse_veg')!.label,
        comfortRange: '15–28°C · 55–75% RH',
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, 'خطر صقيع أو رياح أو إجهاد حرج على الخضر والمحميات!', 'Critical Greenhouse & Vegetable Weather Threat!')
          : riskLevel === 'warning'
          ? pick(lang, 'تنبيه تهوية البيوت المحمية والوقاية من الميلديو', 'Greenhouse Ventilation & Blight Alert')
          : pick(lang, 'أجواء مثالية للزراعات المحمية والحقلية', 'Ideal Greenhouse & Field Climate'),
        actions,
        criticalThresholdNote: pick(lang, 'ITCMI: عقم لقاح الطماطم >35°م | ذروة الميلديو: RH ≥80% مع 16–24°م.', 'ITCMI: Tomato pollen sterilizes >35°C | Blight surges at RH ≥80% & 16–24°C.'),
      };
    }

    case 'orchards': {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (hasFrost) {
        riskLevel = 'critical';
        actions.push(pick(lang, 'صقيع فجري (≤4°م): خطر حرق أزهار اللوزيات والزيتون — رطّب التربة نهاراً لتحتفظ بالحرارة وتجنب عزق الأعشاب ليلة الصقيع.', 'Frost Alert: Keep orchard soil moist beforehand (higher thermal mass) and avoid tilling/disturbing cover right before frost night.'));
      }
      if (hasWind) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'رياح نشطة (≥40 كم/س): أوقف أي رش وقائي (نحاس/كبريت/أحماض أمينية) فوراً لتفادي انجراف المحلول، وثبّت الغرسات الجديدة.', 'Stop foliar/copper spraying to prevent drift and inspect young tree stakes & wind ties.'));
      }
      if (hasHeat || w.humidity <= 30) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'تبخر مرتفع وإجهاد جفاف: زد سعة السقي بالتنقيط 25–35% فجراً ومساءً وحافظ على التغطية (Mulch) حول الجذور.', 'High ET0/dry heat: increase drip irrigation 25–35% at dawn/dusk and maintain organic mulch around root zones.'));
      }
      if (hasHighRh && w.tempMax >= 15) {
        actions.push(pick(lang, 'رطوبة دافئة ترفع خطر عين الطاووس بالزيتون وتعفن التمور (الموسم الرطب): هوِّ الأفرع بالتقليم الدوري وتفقد المصائد.', 'Warm humidity favors olive peacock spot & fungal rot: ensure open canopy airflow.'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, 'طقس هادئ وملائم لتقليم الأشجار، التسميد الأرضي أو الرش الورقي الحيوي في ساعات الصباح الباكر.', 'Calm window ideal for pruning, foliar micronutrient sprays (morning) & orchard drip maintenance.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'orchards')!.label,
        comfortRange: 'لا صقيع أثناء الإزهار · رياح <25 للرش',
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, 'تحذير صقيع أو جفاف قاسٍ على البساتين!', 'Critical Orchard Frost / Stress Alert!')
          : riskLevel === 'warning'
          ? pick(lang, 'تعديل برامج السقي أو إيقاف الرش بسبب الرياح/الحر', 'Adjust Irrigation & Pause Spraying')
          : pick(lang, 'أجواء مثالية لأعمال البساتين والأشجار', 'Favorable Orchard Management Window'),
        actions,
        criticalThresholdNote: pick(lang, 'تُمنع المعالجات بالرش الورقي عند رياح >20–25 كم/س أو حرارة >30°م منعاً لاحتراق الأوراق.', 'Avoid foliar spraying when wind >20–25 km/h or air >30°C to prevent leaf scorch & drift.'),
      };
    }

    case 'forage_crops': {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (hasRain || hasHighRh) {
        riskLevel = hasRain ? 'critical' : 'warning';
        actions.push(pick(lang, 'لا تحش البرسيم/الفصة للتجفيف اليوم! المطر أو الرطوبة >78% يسببان تعفن البالات وفقدان البروتين.', 'DO NOT cut alfalfa/clover for hay today! Rain or >78% RH causes baled hay mold & nutrient loss.'));
        actions.push(pick(lang, 'في غرف الشعير المستنبت: شغّل المراوح وطهّر الصواني لمنع تعفن البذور بفعل الرطوبة الزائدة.', 'In hydroponic barley fodder rooms: boost air circulation and sanitize trays to stop mold.'));
      }
      if (hasHeat) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'حرارة >34°م تحرق أحواض الأزولا (Azolla): ركّب شبك تظليل 50% فوراً وعوّض التبخر في البرك الضحلة.', 'Azolla heat guard (>34°C): cover ponds with 50% shade net immediately and top up water depth.'));
      }
      if (hasFrost) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'أحواض الأزولا تتوقف عن النمو وقد تتلف عند الصقيع: غطِّ الحوض ليلاً بالبلاستيك الشفاف لحفظ الدفء.', 'Cover Azolla ponds with clear poly film overnight during frost to sustain biomass survival.'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, 'ظروف مشمسة وجافة ممتازة لحش وتجفيف بالات البرسيم (الفصة) خلال 48–72 ساعة، ونمو مثالي للأزولا والشعير المستنبت.', 'Ideal sunny dry conditions for hay curing/baling and vigorous Azolla / sprouted barley growth.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'forage_crops')!.label,
        comfortRange: 'جاف ومشمس لحش التبن · أزولا 18–30°م',
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, 'أجّل حش الأعلاف — خطر أمطار وتعفن البالات!', 'Postpone Hay Cutting — Rain / Mold Risk!')
          : riskLevel === 'warning'
          ? pick(lang, 'تنبيه حماية أحواض الأزولا والمستنبت', 'Azolla Shade / Fodder Humidity Notice')
          : pick(lang, 'نافذة ممتازة لحش الأعلاف وإنتاج المستنبت', 'Prime Forage Harvest & Curing Window'),
        actions,
        criticalThresholdNote: pick(lang, 'التبن يحتاج ≤15% رطوبة قبل الكبس؛ الأزولا تذبل >33°م وتتجمد <5°م.', 'Baled hay needs ≤15% moisture; Azolla burns >33°C and halts <5°C.'),
      };
    }

    case 'agro_processing': {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (hasHighRh || hasRain) {
        riskLevel = hasRain ? 'warning' : 'warning';
        actions.push(pick(lang, 'رطوبة عالية/مطر: تجنب تحميل المجففات الشمسية بالطماطم أو الفواكه الآن لتفادي بطء التجفيف والتعفن، واستخدم إغلاق التهوية أو السخان المساند.', 'High RH/rain slows solar drying & risks mold: defer batch loading or activate auxiliary dehumidification.'));
      }
      if (hasCold || hasFrost) {
        if (riskLevel === 'ok') riskLevel = 'warning';
        actions.push(pick(lang, 'برودة الجو (<10°م) تبطئ بكتيريا الغاز الحيوي (البيوغاز) والكمبوست: عزّل الهاضم حرارياً وأضف طبقة روث طازج لرفع التدفئة الحيوية.', 'Cold <10°C slows biogas & compost microbes: insulate digesters (target 35–37°C) and cover compost piles.'));
      }
      if (hasWind) {
        riskLevel = 'critical';
        actions.push(pick(lang, 'خطر حريق في صناعة الفحم المكشوفة (المردومة/الأفران) بسبب الرياح ≥40 كم/س: أوقف التشغيل في العراء وأغلق مداخل الهواء فوراً.', 'Fire hazard for outdoor charcoal kilns in winds ≥40 km/h: seal air intakes and defer outdoor burns!'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, 'شمس مستقرة ورطوبة متوازنة: ظروف مثالية للتجفيف الشمسي، إنتاج البيوغاز، تخمير الخل/الأجبان ونضج الكمبوست.', 'Ideal sunshine & low-moderate RH for solar drying, biogas digesters, dairy curing & composting.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'agro_processing')!.label,
        comfortRange: 'RH <65% للتجفيف · 35°م للبيوغاز',
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, 'تحذير حرج: إيقاف حرق الفحم المكشوف بسبب الرياح!', 'Critical Wind Fire Warning for Charcoal Kilns!')
          : riskLevel === 'warning'
          ? pick(lang, 'تنبيه رطوبة المجففات أو برودة البيوغاز', 'Dryer Humidity / Biogas Insulation Notice')
          : pick(lang, 'أجواء ممتازة للتصنيع الغذائي والتجفيف الشمسي', 'Optimal Agro-Processing & Drying Conditions'),
        actions,
        criticalThresholdNote: pick(lang, 'التجفيف الشمسي يتطلب RH <65%؛ البيوغاز ينخفض إنتاجه بشدة تحت 15°م؛ الفحم خطر في رياح >35 كم/س.', 'Solar drying needs <65% RH; Biogas drops <15°C; Charcoal open burns unsafe >35 km/h.'),
      };
    }

    case 'offgrid_solar':
    default: {
      const actions: string[] = [];
      let riskLevel: AlertSeverity = 'ok';
      if (hasFrost) {
        riskLevel = 'critical';
        actions.push(pick(lang, 'تنبيه تجمد (≤4°م): فرّغ أنابيب مضخة الكبس الهيدروليكية (Ram Pump) والصمامات والخطوط السطحية ليلاً منعاً لتشقق الصمامات بالجليد.', 'Freeze Warning: Drain exposed Hydraulic Ram Pump lines, valves & Trompe water pipes overnight to prevent burst fittings!'));
      }
      if (hasWind) {
        if (riskLevel === 'ok') riskLevel = w.windGust >= 55 ? 'critical' : 'warning';
        actions.push(pick(lang, 'رياح قوية (≥40 كم/س): افحص براغي تثبيت الألواح الشمسية، ووجّه مصدات شباك حاصدة الضباب.', 'High wind alert: verify PV panel mounting bolts and tension fog-harvester mesh anchors.'));
      }
      if (hasHeat) {
        actions.push(pick(lang, 'حرارة >34°م ترفع حرارة الألواح الشمسية وتخفض كفاءة الضخ ~8–12%: املأ خزان الاحتياط صباحاً عند اعتدال حرارة الألواح.', 'Heat >34°C reduces PV voltage efficiency ~8–12%: pump into cisterns early morning while panels stay cooler.'));
      }
      if (hasRain) {
        actions.push(pick(lang, 'أيام غائمة/ممطرة تقلل إشعاع الضخ الشمسي: حافظ على خزان الماء ممتلئاً مسبقاً واستفد من حصاد مياه المطر والندى.', 'Cloudy rain cuts solar pumping hours: keep storage tanks topped up ahead of storm fronts.'));
      }
      if (actions.length === 0) {
        actions.push(pick(lang, 'إشعاع شمسي ممتاز وأجواء مستقرة: ذروة إنتاجية مضخات الآبار الشمسية، المجففات بدون مراوح ومنظومات 0 كهرباء.', 'Clear solar irradiation & calm wind: peak output for solar well pumps and zero-power farm systems.'));
      }
      return {
        activityId,
        activityName: getFarmActivities(lang).find(a => a.id === 'offgrid_solar')!.label,
        comfortRange: 'إشعاع صافٍ · تجنّب الصقيع <1°م',
        riskLevel,
        headline: riskLevel === 'critical'
          ? pick(lang, 'تنبيه حماية المضخات والألواح من الصقيع أو العواصف!', 'Protect Pumps & Solar Arrays from Freeze/Gale!')
          : riskLevel === 'warning'
          ? pick(lang, 'ملاحظة ضبط التثبيت وتخزين المياه الاحتياطي', 'System Anchoring & Water Reserve Notice')
          : pick(lang, 'كفاءة شمسية وهندسية مثالية طوال اليوم', 'Peak Solar & Off-Grid Operating Conditions'),
        actions,
        criticalThresholdNote: pick(lang, 'توصية فنية: كل +10°م فوق 25°م على اللوح يخفض إنتاج الضخ ~4%؛ الصقيع يشقق الصمامات الحديدية المملوءة.', 'Rule: Every +10°C panel rise above 25°C trims output ~4%; freeze cracks water-filled valves.'),
      };
    }
  }
}
