import { Language } from '../types';

export type KnowledgeHubTopicId =
  | 'planting_calendar'
  | 'modern_irrigation'
  | 'natural_fertilizers'
  | 'livestock_beekeeping_hub'
  | 'farm_equipment'
  | 'agri_news_quiz'
  | 'plant_pathology'
  | 'agri_extension';

export function isKnowledgeHubId(id?: string | null): id is KnowledgeHubTopicId {
  return (
    id === 'planting_calendar' ||
    id === 'modern_irrigation' ||
    id === 'natural_fertilizers' ||
    id === 'livestock_beekeeping_hub' ||
    id === 'farm_equipment' ||
    id === 'agri_news_quiz' ||
    id === 'plant_pathology' ||
    id === 'agri_extension'
  );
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
    case 'en':
    default:
      return en;
  }
}

export type ClimateZoneId =
  | 'mediterranean'
  | 'cold_highlands'
  | 'arid_gulf'
  | 'tropical'
  | 'southern_hemisphere';

export interface ClimateZoneOption {
  id: ClimateZoneId;
  label: string;
  countriesExample: string;
  defaultEtcMm: string;
  generalAdvisory: string;
}

export function inferClimateZoneFromLat(lat?: number | null): ClimateZoneId {
  if (typeof lat !== 'number' || Number.isNaN(lat)) return 'mediterranean';
  if (lat <= -15) return 'southern_hemisphere';
  if (lat > -15 && lat < 15) return 'tropical';
  if (lat >= 15 && lat < 30.5) return 'arid_gulf';
  if (lat >= 43.5) return 'cold_highlands';
  return 'mediterranean';
}

export function getClimateZoneOptions(lang: Language): ClimateZoneOption[] {
  return [
    {
      id: 'mediterranean',
      label: pick(lang, 'حوض المتوسط والساحل المعتدل', 'Mediterranean & Mild Coastal', 'Méditerranée & Littoral Tempéré'),
      countriesExample: pick(lang, 'الجزائر (الساحل)، المغرب، تونس، ليبيا، الشام الساحلية، إسبانيا، إيطاليا، جنوب فرنسا', 'Coastal Algeria, Morocco, Tunisia, Levant Coast, S. Europe'),
      defaultEtcMm: '5.5',
      generalAdvisory: pick(lang, 'عروتان رئيسيتان في الهواء الطلق: ربيعية (فبراير–أبريل) وخريفية مبكرة (أغسطس–سبتمبر).', 'Two main open-field seasons: Spring (Feb–Apr) and early Autumn (Aug–Sep).'),
    },
    {
      id: 'cold_highlands',
      label: pick(lang, 'الهضاب العليا والبلدان الباردة (صقيع شتوي)', 'Cold Highlands & Northern Temperate (Winter Frost)', 'Hauts Plateaux & Zones Froides'),
      countriesExample: pick(lang, 'الهضاب الداخلية (>700م)، شمال/وسط أوروبا، تركيا الداخلية، كندا وشمال أمريكا', 'Inland Highlands (>700m), N/C Europe, Inland Anatolia, N. America'),
      defaultEtcMm: '4.0',
      generalAdvisory: pick(lang, 'يتأخر الغرس المكشوف لما بعد آخر صقيع ربيعي (أبريل–مايو)، وتُزرع الخضر المبكرة تحت الدفيئة.', 'Open-field planting delays until after last spring frost (Apr–May); start early transplants under glass/plastic.'),
    },
    {
      id: 'arid_gulf',
      label: pick(lang, 'المناطق الصحراوية والحارة والجافة (الخليج ومصر والواحات)', 'Hot Arid, Desert & Gulf (High Summer Heat)', 'Zones Arides, Désertiques & Golfe'),
      countriesExample: pick(lang, 'الصحراء الكبرى والواحات، السعودية والخليج، مصر، السودان، جنوب العراق واليمن السهلي', 'Sahara Oases, Saudi & Gulf, Egypt, Sudan, S. Iraq'),
      defaultEtcMm: '8.0',
      generalAdvisory: pick(lang, 'موسم الخضر المفتوح ينتقل إلى الخريف والشتاء (سبتمبر–فبراير) هرباً من حر الصيف (>42°م) مع ضرورة شبك التظليل صيفاً.', 'Open-field veg shifts to Autumn–Winter (Sep–Feb) avoiding >42°C summer heat; summer requires cooled greenhouses.'),
    },
    {
      id: 'tropical',
      label: pick(lang, 'المناطق الاستوائية وشبه الاستوائية الرطبة', 'Tropical & Humid Subtropical', 'Zones Tropicales & Humides'),
      countriesExample: pick(lang, 'غرب ووسط أفريقيا، جنوب شرق آسيا، الهند الموسمية، أمريكا الوسطى وشمال البرازيل', 'West/Central Africa, SE Asia, Monsoon India, Central America'),
      defaultEtcMm: '5.0',
      generalAdvisory: pick(lang, 'الزراعة تتبع موسمي الجفاف وبداية الأمطار بدلاً من الصقيع؛ تجنب غرق الجذور في ذروة الأمطار.', 'Planting follows wet/dry monsoon cycles instead of frost; raise beds to avoid monsoon waterlogging.'),
    },
    {
      id: 'southern_hemisphere',
      label: pick(lang, 'النصف الجنوبي للكرة الأرضية (فصول معكوسة)', 'Southern Hemisphere (Inverted Seasons)', 'Hémisphère Sud (Saisons Inversées)'),
      countriesExample: pick(lang, 'جنوب أفريقيا، أستراليا، الأرجنتين، تشيلي، جنوب البرازيل ونيوزيلندا', 'South Africa, Australia, Argentina, Chile, S. Brazil, New Zealand'),
      defaultEtcMm: '5.5',
      generalAdvisory: pick(lang, 'الفصول معكوسة بـ 6 أشهر: الربيع يبدأ في سبتمبر–أكتوبر والخريف في مارس–أبريل.', 'Seasons are inverted by 6 months: Spring starts Sep–Oct and Autumn falls Mar–Apr.'),
    },
  ];
}

export interface CropCalendarEntry {
  id: string;
  name: string;
  group: 'veg' | 'fruit' | 'forage';
  plantMonths: number[]; // 1..12
  harvestMonths: number[];
  spacingCm: string;
  daysToHarvest: string;
  tempRange: string;
  soilPh: string;
  companions: string;
  keyTip: string;
  linkedModuleId?: string;
  zoneSuitability?: 'optimal' | 'protected_or_cultivar' | 'limited';
  zoneNote?: string;
}

function shiftSouthern(months: number[]): number[] {
  return months.map((m) => ((m - 1 + 6) % 12) + 1);
}

const REGIONAL_CROP_OVERRIDES: Record<
  string,
  Partial<
    Record<
      Exclude<ClimateZoneId, 'mediterranean'>,
      {
        plantMonths: number[];
        harvestMonths: number[];
        suitability?: 'optimal' | 'protected_or_cultivar' | 'limited';
        noteAr: string;
        noteEn: string;
      }
    >
  >
> = {
  tomato: {
    cold_highlands: {
      plantMonths: [4, 5, 6],
      harvestMonths: [7, 8, 9, 10],
      suitability: 'optimal',
      noteAr: 'انقل الشتلات للحقل بعد زوال الصقيع (أبريل–مايو)؛ الزراعة المبكرة (فبراير–مارس) تتطلب دفيئة مدفأة.',
      noteEn: 'Transplant outdoors only after last frost (Apr–May); earlier sowing requires heated greenhouse.',
    },
    arid_gulf: {
      plantMonths: [9, 10, 11, 1, 2],
      harvestMonths: [12, 1, 2, 3, 4, 5],
      suitability: 'optimal',
      noteAr: 'في الحر الصحراوي والخليجي تُزرع بالعروة الخريفية-الشتوية؛ من مايو لأغسطس تتوقف الحقلية بسبب فشل العقد فوق 35°م.',
      noteEn: 'Shifted to Autumn–Winter open-field planting (Sep–Feb); avoid Jun–Aug outdoors unless cooled greenhouse.',
    },
    tropical: {
      plantMonths: [1, 2, 3, 10, 11, 12],
      harvestMonths: [3, 4, 5, 12, 1, 2],
      suitability: 'protected_or_cultivar',
      noteAr: 'تُفضل فترة الجفاف المعتدلة مع اختيار أصناف مقاومة للذبول البكتيري والرطوبة العالية تحت غطاء مطري.',
      noteEn: 'Best in dry/cool window using bacterial-wilt-resistant cultivars under rain shelter.',
    },
  },
  potato: {
    cold_highlands: {
      plantMonths: [3, 4, 5],
      harvestMonths: [7, 8, 9],
      suitability: 'optimal',
      noteAr: 'عروة واحدة رئيسية ربيعية بعد دفء التربة >8°م (تُلغى العروة الخريفية لخطر صقيع نوفمبر).',
      noteEn: 'Single spring-summer main crop once soil warms >8°C; autumn crop unsafe due to early frost.',
    },
    arid_gulf: {
      plantMonths: [10, 11, 12, 1],
      harvestMonths: [1, 2, 3, 4],
      suitability: 'optimal',
      noteAr: 'تُزرع شتاءً بالكامل لتشكل الدرنات عند حرارة تربة 15–22°م وتُحصد قبل موجة حر أبريل–مايو.',
      noteEn: 'Grown strictly as a winter crop so tuber bulking occurs at 15–22°C before Apr–May heat.',
    },
    tropical: {
      plantMonths: [11, 12, 1],
      harvestMonths: [2, 3, 4],
      suitability: 'protected_or_cultivar',
      noteAr: 'تنجح في المرتفعات الاستوائية (>1000م) خلال الأشهر الأبرد والأقل أمطاراً.',
      noteEn: 'Succeeds mainly in cooler tropical highlands (>1,000 m) during dry months.',
    },
  },
  cucumber: {
    cold_highlands: {
      plantMonths: [4, 5, 6],
      harvestMonths: [6, 7, 8, 9],
      suitability: 'optimal',
      noteAr: 'نبات محب للدفء؛ يُزرع بالهواء الطلق عند استقرار حرارة الليل فوق 12°م.',
      noteEn: 'Warm-season crop: direct-seed or transplant outdoors only once night temp exceeds 12°C.',
    },
    arid_gulf: {
      plantMonths: [9, 10, 11, 2, 3],
      harvestMonths: [11, 12, 1, 4, 5],
      suitability: 'optimal',
      noteAr: 'عروتان: خريفية (سبتمبر–نوفمبر) وربيعية مبكرة (فبراير)، وفي البيوت المبردة يمكن الزراعة طول السنة.',
      noteEn: 'Outdoor Autumn (Sep–Nov) & early Spring (Feb); year-round inside pad-and-fan cooled greenhouses.',
    },
    tropical: {
      plantMonths: [1, 2, 3, 4, 9, 10, 11, 12],
      harvestMonths: [3, 4, 5, 6, 11, 12, 1],
      suitability: 'optimal',
      noteAr: 'تنمو بسرعة طول السنة مع ضرورة التعريش العمودي والتهوية لتقليل البياض الزغبي في الرطوبة.',
      noteEn: 'Grows fast nearly year-round; trellis vertically for airflow against humid downy mildew.',
    },
  },
  pepper: {
    cold_highlands: {
      plantMonths: [4, 5],
      harvestMonths: [7, 8, 9, 10],
      suitability: 'optimal',
      noteAr: 'بذور المشتل الدافئ تبدأ في فبراير–مارس، ثم الغرس بالحقل في مايو بعد انتهاء الصقيع.',
      noteEn: 'Sow warm nursery in Feb–Mar; transplant outdoors in May once frost danger ends.',
    },
    arid_gulf: {
      plantMonths: [8, 9, 10, 1],
      harvestMonths: [11, 12, 1, 2, 3, 4],
      suitability: 'optimal',
      noteAr: 'تُزرع شتلاتها من أغسطس لأكتوبر للإنتاج الشتوي الوافر مع شبكة تظليل 30% في سبتمبر.',
      noteEn: 'Transplant Aug–Oct for winter production; deploy 30% shade net during early autumn heat.',
    },
    tropical: {
      plantMonths: [1, 2, 3, 9, 10, 11],
      harvestMonths: [4, 5, 6, 12, 1, 2],
      suitability: 'optimal',
      noteAr: 'مناسب جداً مع مصاطب مرتفعة لتصريف مياه الأمطار الغزيرة.',
      noteEn: 'Performs very well on raised ridges for rapid monsoon storm drainage.',
    },
  },
  onion_garlic: {
    cold_highlands: {
      plantMonths: [10, 11, 2, 3],
      harvestMonths: [6, 7, 8],
      suitability: 'optimal',
      noteAr: 'أصناف النهار الطويل تُغرس نهاية الشتاء/بداية الربيع وتُحصد في الصيف.',
      noteEn: 'Choose long-day cultivars planted late winter/early spring for mid-summer curing.',
    },
    arid_gulf: {
      plantMonths: [9, 10, 11, 12],
      harvestMonths: [3, 4, 5],
      suitability: 'optimal',
      noteAr: 'اختر أصناف البصل قصير النهار حصراً للزراعة الخريفية والحصاد الربيعي قبل الحر.',
      noteEn: 'Use short-day cultivars strictly: plant Sep–Dec for crisp spring bulb harvest Mar–May.',
    },
    tropical: {
      plantMonths: [10, 11, 12],
      harvestMonths: [2, 3, 4],
      suitability: 'protected_or_cultivar',
      noteAr: 'تُزرع أصناف النهار القصير فقط في بداية موسم الجفاف لتجفيف الأبصال دون تعفن.',
      noteEn: 'Short-day onions/shallots only during the cool dry season to cure bulbs rot-free.',
    },
  },
  watermelon: {
    cold_highlands: {
      plantMonths: [5, 6],
      harvestMonths: [8, 9],
      suitability: 'protected_or_cultivar',
      noteAr: 'يحتاج صيفاً دافئاً وقصير الدورة (<80 يوماً) مع ملش أسود لتدفئة التربة في مايو.',
      noteEn: 'Requires fast-maturing (<80 d) varieties planted May on black plastic mulch to warm soil.',
    },
    arid_gulf: {
      plantMonths: [1, 2, 3, 8, 9],
      harvestMonths: [4, 5, 6, 11, 12],
      suitability: 'optimal',
      noteAr: 'ممتاز في الأراضي الرملية والواحات في أواخر الشتاء/بداية الربيع وبداية الخريف مع مصدات الرياح.',
      noteEn: 'Thrives in sandy desert oases planted late winter (Jan–Mar) or Aug–Sep with windbreaks.',
    },
    tropical: {
      plantMonths: [1, 2, 11, 12],
      harvestMonths: [4, 5, 2, 3],
      suitability: 'optimal',
      noteAr: 'يُفضل الزراعة في الموسم الجاف لأن الأمطار الغزيرة عند النضج تُنقص الحلاوة وتشقق الثمار.',
      noteEn: 'Plant cleanly into dry season; heavy rains near ripening dilute °Brix sugar & crack fruit.',
    },
  },
  strawberry: {
    cold_highlands: {
      plantMonths: [3, 4, 8],
      harvestMonths: [5, 6, 7, 8],
      suitability: 'optimal',
      noteAr: 'في المناطق الباردة تُزهر وتثمر في أواخر الربيع والصيف (عكس المناخ المتوسطي الدافئ).',
      noteEn: 'Fruits primarily May–Aug in cool regions with winter straw mulch protecting crowns.',
    },
    arid_gulf: {
      plantMonths: [9, 10],
      harvestMonths: [12, 1, 2, 3, 4],
      suitability: 'protected_or_cultivar',
      noteAr: 'شتلات فريغو/طازجة تُزرع سبتمبر–أكتوبر لإنتاج شتوي مبكر؛ لا تتحمل حرارة الصيف المفتوح.',
      noteEn: 'Plant Sep–Oct for Dec–Apr winter fruit; crowns cannot survive >38°C summer outdoors.',
    },
    tropical: {
      plantMonths: [10, 11],
      harvestMonths: [1, 2, 3, 4],
      suitability: 'protected_or_cultivar',
      noteAr: 'تنجح فقط في المرتفعات الاستوائية الباردة (>1200م) بأصناف النهار المحايد.',
      noteEn: 'Restricted to cool tropical highlands (>1,200 m) using day-neutral cultivars.',
    },
  },
  olive: {
    cold_highlands: {
      plantMonths: [3, 4],
      harvestMonths: [10, 11, 12],
      suitability: 'protected_or_cultivar',
      noteAr: 'في الهضاب الباردة اختر أصنافاً مقاومة للصقيع مثل الشملال/السيغواز/أربيكينا، واغرس بالربيع بعد تجمد الشتاء (< -7°م يضر الأشجار).',
      noteEn: 'Plant hardy cultivars in Spring; severe freezes below -7°C injure olive cambium.',
    },
    arid_gulf: {
      plantMonths: [11, 12, 1, 2],
      harvestMonths: [9, 10, 11],
      suitability: 'protected_or_cultivar',
      noteAr: 'يحتاج الزيتون ~250–500 ساعة برودة شتوية (<12°م) للإزهار؛ في المناطق شديدة الحرارة جداً تنجح فقط الأصناف منخفضة البرودة أو شمال/مرتفعات الصحراء.',
      noteEn: 'Olive needs winter chill (<12°C) to flower; ultra-warm tropical/low-latitude desert zones see sparse fruit set.',
    },
    tropical: {
      plantMonths: [3, 4],
      harvestMonths: [9, 10],
      suitability: 'limited',
      noteAr: 'غير ملائم للمناطق الاستوائية الرطبة لغياب البرودة الشتوية الكافية لتحفيز البراعم الزهرية.',
      noteEn: 'Generally unsuitable in humid tropics due to lack of winter chill required for flower induction.',
    },
  },
  citrus: {
    cold_highlands: {
      plantMonths: [3, 4],
      harvestMonths: [11, 12, 1, 2],
      suitability: 'limited',
      noteAr: 'الحوامض تتضرر دون -2°م (الليمون عند 0°م)؛ في الهضاب الباردة تُزرع فقط بالمناطق المحمية من الصقيع.',
      noteEn: 'Frost-sensitive (< -2°C damages fruit/trees); avoid exposed continental frost pockets.',
    },
    arid_gulf: {
      plantMonths: [2, 3, 10, 11],
      harvestMonths: [10, 11, 12, 1, 2, 3],
      suitability: 'optimal',
      noteAr: 'مثالية في الواحات والترب جيدة الصرف (الليمون البنزهير والبرتقال) مع مصدات الرياح ضد السيروكو.',
      noteEn: 'Limes, grapefruit & oranges thrive with desert windbreaks and regular micronutrient Fe/Zn.',
    },
    tropical: {
      plantMonths: [5, 6, 9, 10],
      harvestMonths: [1, 2, 7, 8, 11, 12],
      suitability: 'optimal',
      noteAr: 'تثمر طول العام تقريباً في الرطوبة الدافئة؛ راقب مرض التصمغ والمن المداري على الأصول المقاومة.',
      noteEn: 'Produces multiple flushes yearly; graft onto Phytophthora-resistant rootstocks.',
    },
  },
  date_palm: {
    cold_highlands: {
      plantMonths: [4, 5],
      harvestMonths: [9, 10],
      suitability: 'limited',
      noteAr: 'النخيل غير منتج تجارياً في المناخات الباردة؛ يتطلب صيفاً طويلاً شديد الحرارة لتنضج التمور.',
      noteEn: 'Not commercially viable in cool highlands: insufficient heat units (<1,800 GDD) to ripen fruit.',
    },
    arid_gulf: {
      plantMonths: [2, 3, 9, 10],
      harvestMonths: [7, 8, 9, 10],
      suitability: 'optimal',
      noteAr: 'الموطن الذهبي للنخيل: التلقيح يبدأ أبكر في فبراير–مارس بالخليج وجنوب الصحراء والحصاد يوليو–سبتمبر.',
      noteEn: 'Prime homeland: hand pollination begins Feb–Mar and early-ripening harvests run Jul–Sep.',
    },
    tropical: {
      plantMonths: [11, 12, 1],
      harvestMonths: [4, 5],
      suitability: 'limited',
      noteAr: 'الأمطار الاستوائية أثناء النضج تتلف عراجين التمر بالتعفن؛ ينجح فقط بالسهول شبه القاحلة الجافة.',
      noteEn: 'Humid monsoon rains ruin ripening dates on the bunch; restricted to dry Sahel belts.',
    },
  },
  pome_stone: {
    cold_highlands: {
      plantMonths: [11, 12, 1, 2, 3],
      harvestMonths: [7, 8, 9, 10],
      suitability: 'optimal',
      noteAr: 'البيئة المثالية للتفاح والإجاص والكرز واللوز لتوفر 800–1200 ساعة برودة شتوية طبيعية.',
      noteEn: 'Ideal climate: ample winter chill (800–1,200 hrs) ensures uniform budbreak & heavy fruit set.',
    },
    arid_gulf: {
      plantMonths: [12, 1],
      harvestMonths: [5, 6, 7],
      suitability: 'protected_or_cultivar',
      noteAr: 'تنبيه حرج: يجب اختيار أصناف منخفضة البرودة فقط (مثل تفاح Anna / Dorsett Golden <250 ساعة برودة).',
      noteEn: 'Critical: select ultra-low-chill cultivars ONLY (e.g., Anna apple <250 chill hours) or buds fail to open.',
    },
    tropical: {
      plantMonths: [12, 1],
      harvestMonths: [5, 6],
      suitability: 'limited',
      noteAr: 'لا تنجح إلا في الجبال الاستوائية المرتفعة (>1500م) مع تعرية أوراق يدوية أو أصناف استوائية خاصة.',
      noteEn: 'Viable only in high tropical mountains (>1,500 m) with specialized low-chill cultivars.',
    },
  },
  alfalfa_forage: {
    cold_highlands: {
      plantMonths: [3, 4, 8, 9],
      harvestMonths: [5, 6, 7, 8, 9],
      suitability: 'optimal',
      noteAr: 'اختر أصنافاً ذات سكون شتوي عالٍ (FD 3–4)؛ تتوقف الحشات شتاءً من نوفمبر حتى أبريل.',
      noteEn: 'Plant dormant varieties (Fall Dormancy 3–4); expect 4–5 summer cuts with winter dormancy.',
    },
    arid_gulf: {
      plantMonths: [9, 10, 11, 2],
      harvestMonths: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12],
      suitability: 'optimal',
      noteAr: 'أصناف غير ساكنة (FD 8–10 مثل الحجازي) تعطي حتى 9–11 حشة بالسنة تحت المحوري أو التنقيط.',
      noteEn: 'Non-dormant cultivars (FD 8–10) yield 9–11 cuts/year under pivot/drip irrigation.',
    },
    tropical: {
      plantMonths: [10, 11, 12],
      harvestMonths: [1, 2, 3, 4, 5],
      suitability: 'protected_or_cultivar',
      noteAr: 'الرطوبة الشديدة تسبب أعفان التاج؛ يُفضّل استبدالها جزئياً بالأزولا واللوبينا العلفية صيفاً.',
      noteEn: 'Excess monsoon dampness causes crown rot; pair with Azolla or tropical legumes in wet months.',
    },
  },
};

export function getLocalizedCropCalendarEntries(zone: ClimateZoneId, lang: Language): CropCalendarEntry[] {
  const base = getCropCalendarEntries(lang);
  return base.map((entry) => {
    if (zone === 'mediterranean') {
      return {
        ...entry,
        zoneSuitability: 'optimal',
        zoneNote: pick(lang, 'التوقيت مضبوط للمناخ المتوسطي والساحلي المعتدل.', 'Calibrated for Mediterranean & mild coastal zones.'),
      };
    }
    if (zone === 'southern_hemisphere') {
      return {
        ...entry,
        plantMonths: shiftSouthern(entry.plantMonths),
        harvestMonths: shiftSouthern(entry.harvestMonths),
        zoneSuitability: 'optimal',
        zoneNote: pick(lang, 'تم عكس الشهور تلقائياً (+6 أشهر) لتوافق فصول النصف الجنوبي للأرض.', 'Months automatically shifted +6 months for Southern Hemisphere seasons.'),
      };
    }
    const ov = REGIONAL_CROP_OVERRIDES[entry.id]?.[zone];
    if (!ov) return entry;
    return {
      ...entry,
      plantMonths: ov.plantMonths,
      harvestMonths: ov.harvestMonths,
      zoneSuitability: ov.suitability || 'optimal',
      zoneNote: pick(lang, ov.noteAr, ov.noteEn),
    };
  });
}

export function getCropCalendarEntries(lang: Language): CropCalendarEntry[] {
  return [
    {
      id: 'tomato',
      name: pick(lang, 'الطماطم (الحقلية والمحمية)', 'Tomato (Field & Greenhouse)', 'Tomate (Plein champ & Serre)', 'Tomate', 'Tomate', '番茄（露地/温室）'),
      group: 'veg',
      plantMonths: [2, 3, 4, 8, 9],
      harvestMonths: [5, 6, 7, 10, 11],
      spacingCm: '45 × 100 cm',
      daysToHarvest: '70–90 d',
      tempRange: '18–28°C',
      soilPh: '6.0–6.8',
      companions: pick(lang, 'الريحان، الثوم، الجزر (تجنب البطاطا)', 'Basil, Garlic, Marigold (avoid Potato)', 'Basilic, Ail, Œillet d’Inde', 'Albahaca, Ajo', 'Basilikum, Knoblauch', '罗勒、大蒜（忌与马铃薯连作）'),
      keyTip: pick(lang, 'حافظ على انتظام الري بالكالسيوم لتفادي عفن الطرف الزهري، وازل السرطانات الجانبية أسبوعياً.', 'Keep moisture steady + soluble Calcium to prevent blossom-end rot; prune lateral suckers weekly.', 'Arrosage régulier + Calcium contre la nécrose apicale ; égourmander chaque semaine.'),
      linkedModuleId: 'protected_vegetables',
    },
    {
      id: 'potato',
      name: pick(lang, 'البطاطا (العروة الربيعية والخريفية)', 'Potato (Spring & Autumn Crops)', 'Pomme de Terre', 'Patata', 'Kartoffel', '马铃薯'),
      group: 'veg',
      plantMonths: [1, 2, 3, 9, 10],
      harvestMonths: [5, 6, 12, 1],
      spacingCm: '30 × 75 cm',
      daysToHarvest: '90–115 d',
      tempRange: '15–22°C',
      soilPh: '5.5–6.2',
      companions: pick(lang, 'الفول، الذرة، الكرنب', 'Faba bean, Corn, Cabbage', 'Fève, Maïs, Chou', 'Haba, Maíz', 'Ackerbohne, Mais', '蚕豆、玉米、甘蓝'),
      keyTip: pick(lang, 'عملية التحضين (الترديم) بارتفاع 20 سم تمنع اخضرار الدرنات وتحمي من فراشة البطاطا.', 'Hill soil 20 cm around stems twice to prevent green tubers and tuber moth entry.', 'Buttage à 20 cm indispensable contre le verdissement et la teigne.'),
      linkedModuleId: 'protected_vegetables',
    },
    {
      id: 'cucumber',
      name: pick(lang, 'الخيار والكوسة (القرعيات)', 'Cucumber & Zucchini (Cucurbits)', 'Concombre & Courgette', 'Pepino y Calabacín', 'Gurke & Zucchini', '黄瓜与西葫芦'),
      group: 'veg',
      plantMonths: [3, 4, 5, 8, 9],
      harvestMonths: [5, 6, 7, 10, 11],
      spacingCm: '40 × 120 cm',
      daysToHarvest: '45–60 d',
      tempRange: '20–30°C',
      soilPh: '6.0–7.0',
      companions: pick(lang, 'الذرة، الفاصوليا، الشبت', 'Beans, Corn, Dill', 'Haricots, Maïs, Aneth', 'Judías, Maíz', 'Bohnen, Dill', '菜豆、玉米、茴香'),
      keyTip: pick(lang, 'أوقف الري الرذاذي فوق الأوراق مساءً لتفادي البياض الزغبي، واجمع الثمار كل يومين لتحفيز العقد.', 'Avoid evening overhead wetting (downy mildew risk); harvest every 48h to stimulate continuous fruiting.', 'Éviter l’aspersion foliaire le soir ; récolter tous les 2 jours.'),
      linkedModuleId: 'protected_vegetables',
    },
    {
      id: 'pepper',
      name: pick(lang, 'الفلفل الحلو والحار والباذنجان', 'Bell/Chili Pepper & Eggplant', 'Poivron, Piment & Aubergine', 'Pimiento y Berenjena', 'Paprika & Aubergine', '甜椒/辣椒与茄子'),
      group: 'veg',
      plantMonths: [2, 3, 4, 8],
      harvestMonths: [6, 7, 8, 9, 10],
      spacingCm: '45 × 80 cm',
      daysToHarvest: '75–95 d',
      tempRange: '21–29°C',
      soilPh: '6.0–6.8',
      companions: pick(lang, 'البقدونس، الجزر، البصل', 'Parsley, Carrot, Onion', 'Persil, Carotte, Oignon', 'Perejil, Cebolla', 'Petersilie, Zwiebel', '欧芹、胡萝卜、洋葱'),
      keyTip: pick(lang, 'الارتفاع المفاجئ فوق 34°م يسبب تساقط الأزهار؛ استعمل شبك تظليل 30% في الصيف.', 'Temperatures above 34°C cause flower drop; install 30% shade net during peak summer heat.', 'Au-dessus de 34°C, les fleurs coulent : ombrière 30% conseillée.'),
      linkedModuleId: 'protected_vegetables',
    },
    {
      id: 'onion_garlic',
      name: pick(lang, 'البصل والثوم', 'Onion & Garlic', 'Oignon & Ail', 'Cebolla y Ajo', 'Zwiebel & Knoblauch', '洋葱与大蒜'),
      group: 'veg',
      plantMonths: [10, 11, 12, 1, 2],
      harvestMonths: [5, 6, 7],
      spacingCm: '12 × 30 cm',
      daysToHarvest: '130–160 d',
      tempRange: '13–24°C',
      soilPh: '6.2–7.0',
      companions: pick(lang, 'الجزر، الخس، الطماطم، الفراولة', 'Carrot, Lettuce, Tomato, Strawberry', 'Carotte, Laitue, Fraise', 'Zanahoria, Lechuga', 'Möhre, Kopfsalat', '胡萝卜、生菜、草莓'),
      keyTip: pick(lang, 'أوقف الري قبل الحصاد بـ 15 يوماً عند رقود الأعناق 50% لرفع قدرة التخزين ومنع التعفن.', 'Stop irrigation 15 days before harvest once 50% of tops fall over for long shelf curing.', 'Stopper l’irrigation 15 j avant arrachage dès verse à 50%.'),
    },
    {
      id: 'watermelon',
      name: pick(lang, 'البطيخ الأحمر والأصفر (الشمام)', 'Watermelon & Melon', 'Pastèque & Melon', 'Sandía y Melón', 'Wassermelone & Melone', '西瓜与甜瓜'),
      group: 'veg',
      plantMonths: [3, 4, 5],
      harvestMonths: [6, 7, 8],
      spacingCm: '100 × 200 cm',
      daysToHarvest: '80–95 d',
      tempRange: '24–32°C',
      soilPh: '6.0–6.8',
      companions: pick(lang, 'الذرة، دوار الشمس (يجذب النحل للتلقيح)', 'Corn, Sunflower (pollinators)', 'Maïs, Tournesol (abeilles)', 'Maíz, Girasol', 'Mais, Sonnenblume', '玉米、向日葵（吸引蜜蜂授粉）'),
      keyTip: pick(lang, 'وضع خلية نحل واحدة لكل هكتار يرفع نسبة العقد وحلاوة الثمار بشكل ملحوظ؛ خفف الري قبل النضج بـ 10 أيام لرفع السكر (Brix).', '1–2 beehives/ha boosts pollination; reduce water 10 days before harvest to concentrate sugar (°Brix).', '1–2 ruches/ha améliorent la nouaison ; réduire l’eau 10 j avant récolte.'),
    },
    {
      id: 'strawberry',
      name: pick(lang, 'الفراولة (الفريز)', 'Strawberry', 'Fraisier', 'Fresa', 'Erdbeere', '草莓'),
      group: 'fruit',
      plantMonths: [9, 10, 11],
      harvestMonths: [2, 3, 4, 5],
      spacingCm: '25 × 35 cm',
      daysToHarvest: '90–120 d',
      tempRange: '15–23°C',
      soilPh: '5.5–6.5',
      companions: pick(lang, 'الثوم، البصل، السبانخ', 'Garlic, Onion, Spinach', 'Ail, Oignon, Épinard', 'Ajo, Espinaca', 'Knoblauch, Spinat', '大蒜、洋葱、菠菜'),
      keyTip: pick(lang, 'تُزرع في مصاطب مغطاة بالملش الأسود؛ تجنب دفن "القلب التاجي" للشتلة لتفادي موت النبات.', 'Plant on black-mulched raised beds leaving the crown flush with soil surface — never bury the crown.', 'Planter sur buttes paillées sans jamais enterrer le cœur du plant.'),
      linkedModuleId: 'hydroponics',
    },
    {
      id: 'olive',
      name: pick(lang, 'الزيتون (الغرس والتقليم والعناية)', 'Olive Trees (Planting & Pruning)', 'Olivier (Plantation & Taille)', 'Olivo', 'Olivenbaum', '油橄榄'),
      group: 'fruit',
      plantMonths: [11, 12, 1, 2, 3],
      harvestMonths: [10, 11, 12],
      spacingCm: '600 × 600 cm',
      daysToHarvest: '3–4 yrs (perennial)',
      tempRange: '12–30°C',
      soilPh: '6.5–8.0',
      companions: pick(lang, 'بقوليات تغطية التربة (فصة/بيقية) بالشتاء', 'Winter cover legumes / vetch', 'Légumineuses d’hiver (vesce)', 'Veza invernal', 'Winterwicken', '冬季绿肥豆科作物'),
      keyTip: pick(lang, 'التقليم المثمر يكون بنهاية الشتاء قبل الإزهار مع رش النحاس بعد التقليم لحماية الجروح.', 'Prune in late winter before bloom and apply copper spray immediately after cuts to block olive knot.', 'Taille en fin d’hiver suivie d’une bouillie cuprique protectrice.'),
      linkedModuleId: 'olive_oil',
    },
    {
      id: 'citrus',
      name: pick(lang, 'الحوامض / الموالح (برتقال، ليمون، مندرين)', 'Citrus (Orange, Lemon, Mandarin)', 'Agrumes (Oranger, Citronnier)', 'Cítricos', 'Zitrusfrüchte', '柑橘（橙子、柠檬）'),
      group: 'fruit',
      plantMonths: [2, 3, 4, 9, 10],
      harvestMonths: [11, 12, 1, 2, 3, 4],
      spacingCm: '400 × 500 cm',
      daysToHarvest: '3 yrs (perennial)',
      tempRange: '18–30°C',
      soilPh: '6.0–7.2',
      companions: pick(lang, 'ترمس، برفان، نعناع حول المحيط', 'Lupine, Clovers away from trunk', 'Trèfle, Lupin en inter-rang', 'Trébol', 'Klee', '行间生草三叶草'),
      keyTip: pick(lang, 'لا تلامس مياه الري جذع الشجرة لتفادي التصمغ (Phytophthora)؛ عالج نقص الحديد بشيلات EDDHA.', 'Keep drip ring 30 cm away from trunk to prevent collar rot; use iron EDDHA chelate in calcareous soils.', 'Éloigner les goutteurs du tronc (gommose) ; fer chélaté EDDHA en sol calcaire.'),
      linkedModuleId: 'fruit_trees',
    },
    {
      id: 'date_palm',
      name: pick(lang, 'نخيل التمر (فسائل + تلقيح + تكميم)', 'Date Palm (Offshoots & Pollination)', 'Palmier Dattier', 'Palmera Datilera', 'Dattelpalme', '海枣椰枣树'),
      group: 'fruit',
      plantMonths: [3, 4, 9],
      harvestMonths: [8, 9, 10, 11],
      spacingCm: '800 × 800 cm',
      daysToHarvest: '4–5 yrs',
      tempRange: '25–42°C',
      soilPh: '7.0–8.2',
      companions: pick(lang, 'تحته: الفصة، الرمان، الخضر (زراعة طبقية بالواحات)', 'Understory: Alfalfa, Pomegranate, Veg (Oasis tiers)', 'Sous-étage : Luzerne, Grenadier', 'Alfalfa, Granado', 'Luzerne, Granatapfel', '林下套种：紫花苜蓿与石榴'),
      keyTip: pick(lang, 'التلقيح اليدوي من مارس لأبريل؛ ركّب مصائد فرمونية للمراقبة المبكرة لسوسة النخيل الحمراء.', 'Hand-pollinate Mar–Apr; maintain pheromone traps year-round for early Red Palm Weevil detection.', 'Pollinisation manuelle mars-avril ; piégeage phéromonal permanent contre le charançon rouge.'),
      linkedModuleId: 'date_palm_processing',
    },
    {
      id: 'pome_stone',
      name: pick(lang, 'التفاحيات واللوزيات (تفاح، إجاص، لوز، خوخ)', 'Apple, Pear, Almond & Peach Orchards', 'Pommacées & Noyaux (Pommier, Amandier)', 'Manzano, Almendro y Melocotonero', 'Apfel, Mandel & Pfirsich', '苹果、梨、扁桃与桃树'),
      group: 'fruit',
      plantMonths: [12, 1, 2],
      harvestMonths: [6, 7, 8, 9, 10],
      spacingCm: '400 × 500 cm',
      daysToHarvest: '2–3 yrs',
      tempRange: '8–26°C',
      soilPh: '6.0–7.0',
      companions: pick(lang, 'خلايا النحل (أساسية لتلقيح اللوز والتفاح)', 'Honeybees (essential for Almond/Apple set)', 'Ruches d’abeilles (indispensables)', 'Colmenas', 'Bienenstöcke', '果园放蜂授粉'),
      keyTip: pick(lang, 'الرش الشتوي بالزيت المعدني + النحاس في يناير يقتل بيض المن والقشريات قبل تفتح البراعم.', 'Apply dormant mineral oil + copper in Jan/Feb before bud-break to eliminate overwintering mites & scale.', 'Traitement d’hiver huile blanche + cuivre avant débourrement.'),
      linkedModuleId: 'fruit_trees',
    },
    {
      id: 'alfalfa_forage',
      name: pick(lang, 'الفصة (البرسيم الحجازي) والشعير العلفي', 'Alfalfa & Forage Barley', 'Luzerne & Orge Fourragère', 'Alfalfa y Cebada Forrajera', 'Luzerne & Futtergerste', '紫花苜蓿与饲用大麦'),
      group: 'forage',
      plantMonths: [9, 10, 11, 3, 4],
      harvestMonths: [4, 5, 6, 7, 8, 9, 10],
      spacingCm: 'Broadcast / 15 cm rows',
      daysToHarvest: '35–45 d/cut',
      tempRange: '15–30°C',
      soilPh: '6.5–7.5',
      companions: pick(lang, 'تثبت الآزوت وتسبق القمح والشعير في الدورة الزراعية', 'Fixes Nitrogen; ideal rotation before cereals', 'Fixe l’azote avant blé ou orge', 'Fija nitrógeno', 'Stickstofffixierung', '固氮肥田，极佳前茬轮作'),
      keyTip: pick(lang, 'احصد الفصة عند إزهار 10% فقط لتوازن مثالي بين أعلى بروتين (18–22%) واستدامة الجذور.', 'Cut alfalfa at 10% early bloom for peak crude protein (18–22%) without exhausting root reserves.', 'Faucher à 10% de floraison pour un taux optimal de protéines (18–22%).'),
      linkedModuleId: 'alfalfa',
    },
  ];
}

export interface IrrigationMethodItem {
  id: string;
  name: string;
  efficiencyPct: number;
  waterSavedVsFloodPct: number;
  pressureBar: string;
  idealCrops: string;
  summary: string;
  keyRule: string;
  linkedModuleId?: string;
}

export function getModernIrrigationMethods(lang: Language): IrrigationMethodItem[] {
  return [
    {
      id: 'drip',
      name: pick(lang, 'الري بالتنقيط والفرترغيشن (تسميد مع الري)', 'Precision Drip & Fertigation', 'Goutte-à-Goutte & Fertigation', 'Riego por Goteo y Fertirrigación', 'Tropfbewässerung & Fertigation', '精准滴灌与水肥一体化'),
      efficiencyPct: 92,
      waterSavedVsFloodPct: 55,
      pressureBar: '1.0–1.5 bar',
      idealCrops: pick(lang, 'الخضر، الأشجار المثمرة، الكروم، البطاطا', 'Vegetables, Fruit Orchards, Olives, Greenhouse', 'Maraîchage, Vergers, Serres', 'Hortalizas y Frutales', 'Gemüse & Obst', '蔬菜、果树与温室作物'),
      summary: pick(lang, 'يوصل الماء والمغذيات مباشرة لمنطقة الجذور الفعالة بجرعات متقطعة قليلة (HFLC) مع تبخر شبه معدوم.', 'Delivers water & soluble nutrients straight to active root zone with near-zero evaporation.', 'Apporte eau et engrais solubles au pied des racines avec évaporation minimale.'),
      keyRule: pick(lang, 'فلترة قرصية 120 ميش إلزامية + غسل الخطوط بالحمض الخفيف دورياً لمنع انسداد النقاطات.', 'Mandatory 120-mesh disc/sand filter + periodic line flushing to avoid emitter clogging.', 'Filtration 120 mesh obligatoire + purge périodique des rampes.'),
      linkedModuleId: 'protected_vegetables',
    },
    {
      id: 'subsurface_olla',
      name: pick(lang, 'الري الفخاري الجوفي (Olla) والتنقيط المدفون', 'Subsurface Clay Olla & SDI', 'Olla Enterrée & Goutte Enterré', 'Olla Subterránea y Goteo Enterrado', 'Unterirdische Ton-Olla & SDI', '地下陶罐微渗与地下滴灌'),
      efficiencyPct: 96,
      waterSavedVsFloodPct: 70,
      pressureBar: '0–0.8 bar',
      idealCrops: pick(lang, 'الشتلات الصحراوية، البساتين الحديثة، الحدائق المستدامة', 'Arid orchards, Young trees, Dryland vegetables', 'Vergers arides, jeunes plants', 'Frutales en zonas áridas', 'Trockengebiete & Jungbäume', '干旱区幼树与节水庭院'),
      summary: pick(lang, 'جرة فخار غير مزججة مدفونة تتشرب منها الجذور بالخاصية الشعرية فقط حسب حاجتها وبأقل فقد تبخري.', 'Unglazed buried clay pots weep water through micropores strictly when surrounding root suction pulls it.', 'Jarres poreuses enterrées libérant l’eau par succion racinaire sans aucune perte en surface.'),
      keyRule: pick(lang, 'تُدفن حتى الرقبة مع تغطية فوهتها وتعمل بدون كهرباء أو بضغط جاذبية منخفض جداً.', 'Bury flush to neck, keep lid closed to block mosquitoes & evaporation; works at zero electricity.', 'Enterrer jusqu’au col, couvrir le sommet ; fonctionne sans électricité.'),
      linkedModuleId: 'olla_coil_irrigation',
    },
    {
      id: 'hydroponics_nft',
      name: pick(lang, 'الزراعة المائية المغلقة (NFT / DWC) والشعير المستنبت', 'Closed Hydroponics (NFT / DWC) & Fodder', 'Hydroponie Fermée (NFT / DWC)', 'Hidroponía Cerrada y Forraje Verde', 'Geschlossene Hydroponik (NFT/DWC)', '闭环水培（NFT/深液流）'),
      efficiencyPct: 95,
      waterSavedVsFloodPct: 90,
      pressureBar: '0.3–0.6 bar',
      idealCrops: pick(lang, 'الخس، الفراولة، الأعشاب العطرية، الشعير العلفي', 'Leafy greens, Strawberry, Herbs, 7-day Sprouted Barley', 'Laitues, Fraises, Orge germée', 'Lechugas, Fresas y Forraje', 'Salat, Erdbeeren & Futter', '叶菜、草莓与7日大麦草'),
      summary: pick(lang, 'إعادة تدوير المحلول المغذي دون تربة؛ توفير 90% من الماء وإنتاج مضاعف في المتر المربع.', 'Recirculates nutrient solution without soil; saves 90% water and triples yield per square meter.', 'Recircule la solution nutritive hors-sol avec 90% d’économie d’eau.'),
      keyRule: pick(lang, 'اضبط pH بين 5.5 و6.2، والتوصيل الكهربائي EC حسب المحصول، والأكسجين الذائب >6 ملغ/ل.', 'Maintain pH 5.5–6.2, target EC by crop stage, and dissolved oxygen >6 mg/L.', 'Maintenir pH 5,5–6,2, EC adaptée et O₂ dissous > 6 mg/L.'),
      linkedModuleId: 'hydroponics',
    },
    {
      id: 'aquaponics_loop',
      name: pick(lang, 'الأكوابونيك (دمج تربية الأسماك مع الخضر)', 'Aquaponics (Integrated Fish + Crops)', 'Aquaponie (Poissons + Plantes)', 'Acuaponía Integrada', 'Aquaponik-Kreislauf', '鱼菜共生生态循环系统'),
      efficiencyPct: 94,
      waterSavedVsFloodPct: 90,
      pressureBar: '0.4 bar',
      idealCrops: pick(lang, 'الخس، الريحان، الطماطم + أسماك البلطي والكارب', 'Leafy veg, Tomatoes + Tilapia or Carp', 'Légumes feuilles + Tilapia/Carpe', 'Hortalizas + Tilapia', 'Gemüse + Tilapia/Karpfen', '叶菜果菜 + 罗非鱼/鲤鱼'),
      summary: pick(lang, 'فضلات الأسماك تتحول حيويّاً لنترات تغذي النبات ثم يعود الماء مصفّى للأحواض.', 'Fish ammonia becomes plant nitrate via nitrifying biofilter; plants clean water returning to fish.', 'Les déchets piscicoles nourrissent les légumes via le biofiltre avant retour d’eau pure.'),
      keyRule: pick(lang, 'نسبة 40–60 غ علف/يوم تغذي كل 1 م² من أحواض الخضر الورقية (pH مثالي 6.8–7.0).', 'Feed rate of 40–60 g/day sustains ~1 m² of leafy grow beds at balanced pH 6.8–7.0.', '40–60 g d’aliment/jour soutiennent ~1 m² de culture à pH 6,8–7,0.'),
      linkedModuleId: 'aquaponics',
    },
    {
      id: 'micro_sprinkler',
      name: pick(lang, 'الرش الموضعي الدقيقة (Micro-Sprinklers) والرش المحوري', 'Micro-Sprinklers & Low-Pressure Pivot', 'Micro-Aspersion & Pivot Basse Pression', 'Microaspersión y Pivote', 'Mikro-Beregnung & Pivot', '微喷与低压指针喷灌'),
      efficiencyPct: 84,
      waterSavedVsFloodPct: 35,
      pressureBar: '1.8–2.5 bar',
      idealCrops: pick(lang, 'الفصة، الأعلاف، البساتين الرملية، حماية الصقيع', 'Alfalfa, Cereal forage, Sandy orchards, Frost shield', 'Luzerne, Vergers sableux, Antigivre', 'Alfalfa y frutales en arena', 'Luzerne & Frostschutz', '紫花苜蓿、沙地果园与防霜喷灌'),
      summary: pick(lang, 'توزيع رذاذي متجانس بضغط منخفض كما يوفر الرش الليلي حماية فعالة لبراعم الفواكه من الصقيع الربيعي.', 'Uniform low-trajectory spray for forage & sandy soils; doubles as spring frost protection.', 'Distribution homogène basse pression ; protège aussi les bourgeons contre le gel printanier.'),
      keyRule: pick(lang, 'شغّل الرش قبل الفجر لتفادي خسائر التبخر والرياح (>15 كم/س) وتحقيق كفاءة 84%.', 'Irrigate night/pre-dawn when wind <15 km/h to avoid drift & evaporation losses.', 'Arroser de nuit ou à l’aube (vent <15 km/h).'),
      linkedModuleId: 'hydraulic_ram_pump',
    },
    {
      id: 'smart_etc',
      name: pick(lang, 'الجدولة الذكية بالتبخر-نتح (ETc) وحساسات الرطوبة', 'ETc Weather Scheduling & Soil Moisture Sensors', 'Pilotage ETc & Tensio-Capteurs', 'Programación ETc y Sensores', 'ETc-Steuerung & Bodenfeuchtesensoren', 'ETc蒸散模型与土壤墒情智能灌溉'),
      efficiencyPct: 95,
      waterSavedVsFloodPct: 60,
      pressureBar: 'Controller',
      idealCrops: pick(lang, 'جميع المشاريع المروية (حسب التربة والطور النمو)', 'All irrigated crops via Kc crop coefficient', 'Toutes cultures irriguées', 'Todos los cultivos', 'Alle bewässerten Kulturen', '所有灌溉农业'),
      summary: pick(lang, 'حساب حاجة النبات الفعلية بمعادلة ETc = ETo × Kc وتنسيومتر التربة لمنع الري الزائد وغسل الأسمدة.', 'Matches daily crop demand (ETc = ETo × Kc) + tensiometer feedback to stop leaching & root rot.', 'Adapte la dose exacte (ETc = ETo × Kc) via tensiomètres pour stopper le lessivage.'),
      keyRule: pick(lang, 'اروِ عندما تصل قراءة التوتر الرطوبي إلى 25–35 kPa في الخضروات (تربة طينية/طميية).', 'Trigger drip pulse at 25–35 kPa soil tension for vegetables instead of fixed calendar hours.', 'Déclencher à 25–35 kPa de tension hydrique plutôt qu’à l’aveugle.'),
      linkedModuleId: 'fruit_trees',
    },
  ];
}

export interface NaturalFertilizerRecipe {
  id: string;
  name: string;
  npkBadge: string;
  prepTime: string;
  doseRule: string;
  ingredients: string;
  processSteps: string;
  safetyCaution: string;
  linkedModuleId?: string;
}

export function getNaturalFertilizerRecipes(lang: Language): NaturalFertilizerRecipe[] {
  return [
    {
      id: 'compost_thermophilic',
      name: pick(lang, 'الكمبوست الحراري الهوائي (سماد بلدي ناضج)', 'Thermophilic Aerobic Manure Compost', 'Compost Thermophile Aérobie', 'Compost Termófilo Aeróbico', 'Thermophiler Heißkompost', '高温好氧堆肥'),
      npkBadge: 'NPK 2-1.5-2 + Humus',
      prepTime: '45–60 d',
      doseRule: pick(lang, '15–25 طن/هكتار قبل الغرس أو 2–3 كجم/شجرة', '15–25 t/ha pre-plant or 2–3 kg/tree', '15–25 t/ha ou 2–3 kg/arbre'),
      ingredients: pick(lang, '60% مواد بنية كربونية (تبن/قش/أغصان مفرومة) + 40% روث حيواني أو مخلفات خضراء (C:N ≈ 28:1).', '60% carbon browns (straw, woodchips) + 40% fresh manure/greens (target C:N ~28:1).', '60% carbone (paille, broyat) + 40% fumier/verts (C/N ≈ 28:1).'),
      processSteps: pick(lang, 'رطوبة 55% (مثل الإسفنجة المعصورة)؛ ارتفاع الحرارة 55–65°م لـ 5 أيام يقتل بذور الأعشاب والأمراض، مع التقليب كل 5–7 أيام.', 'Keep 55% moisture; core reaches 55–65°C for 5 days killing weed seeds & pathogens; turn every 5–7 days.', 'Humidité 55%, montée à 55–65°C pendant 5 jours, retournement chaque semaine.'),
      safetyCaution: pick(lang, 'لا تستعمل السماد غير الناضج (البارد أو ذو رائحة النشادر) مباشرة على الجذور الحساسة.', 'Never apply hot, ammonia-smelling immature compost directly against young roots.', 'Ne jamais épandre un compost frais sentant l’ammoniac sur jeunes racines.'),
      linkedModuleId: 'animal_manure_fertilizer',
    },
    {
      id: 'vermicompost',
      name: pick(lang, 'سماد الفيرمي كمبوست (مخرجات الديدان الحمراء)', 'Vermicompost (Red Wiggler Castings)', 'Lombricompost (Eisenia fetida)', 'Humus de Lombriz', 'Wurmkompost', '蚯蚓生物有机肥'),
      npkBadge: 'NPK 2.5-1.8-2.2 + Auxins',
      prepTime: '60–90 d',
      doseRule: pick(lang, '10–15% في خلطة التشتيل أو 300–500 غ/نبتة', '10–15% in seedling trays or 300–500 g/plant', '10–15% en substrat semis ou 300–500 g/plant'),
      ingredients: pick(lang, 'روث أبقار/خيل معتق خالٍ من الأملاح والأدوية + كرتون مبلل + قشور خضر (بدون حمضيات أو بصل كثير).', 'Pre-composted salt-free manure + shredded cardboard + kitchen/farm greens (no excess citrus/salt).', 'Fumier pré-composté sans sel + carton humide + résidus végétaux.'),
      processSteps: pick(lang, 'رطوبة 75% وحرارة 18–26°م في الظل؛ تغذية طبقات رقيقة أسبوعياً فور التهام الطبقة السابقة.', 'Maintain 75% moisture in shade (18–26°C); feed thin layers only after 80% prior feed intake.', 'Humidité 75%, température 18–26°C à l’ombre.'),
      safetyCaution: pick(lang, 'احذر من الروث الطازج المحتوي على مضادات طفيليات حديثة أو أمونيا ساخنة تقتل الديدان.', 'Avoid fresh manure from animals dewormed within 14 days (toxic to worms).', 'Éviter fumier issu d’animaux vermifugés récemment.'),
      linkedModuleId: 'vermicompost',
    },
    {
      id: 'faa_fish',
      name: pick(lang, 'الأحماض الأمينية المستخلصة من السمك (FAA)', 'Fish Amino Acid (FAA — Natural Nitrogen)', 'Acides Aminés de Poisson (FAA)', 'Aminoácidos de Pescado (FAA)', 'Fisch-Aminosäure (FAA)', '鱼蛋白氨基酸肥（FAA）'),
      npkBadge: 'High Organic N + Amino',
      prepTime: '45–90 d',
      doseRule: pick(lang, 'تخفيف 1 إلى 500–1000 (1–2 مل / لتر ماء ري أو رشي)', 'Dilute 1:500 to 1:1000 (1–2 ml / L water)', 'Diluer à 1–2 ml / litre d’eau'),
      ingredients: pick(lang, '1 كجم مخلفات سمك طازجة (رؤوس/أحشاء/عظام) + 1 كجم دبس سكر أو سكر بني + 50 مل EM1 أو رايب لتسريع التخمر.', '1 kg fresh fish trimmings + 1 kg brown sugar/molasses + 50 ml EM1/LAB starter.', '1 kg déchets de poisson + 1 kg mélasse/sucre brun + 50 ml EM1.'),
      processSteps: pick(lang, 'تُخلط في دلو محكم التغطية بقماش يسمح بخروج الغاز فقط في مكان مظلم؛ بعد 45 يوماً يُصفّى السائل العنبرِي.', 'Mix in dark vented jar (cloth-covered lid); filter clear amber liquid after 45–60 days.', 'Fermentation anaérobie à l’ombre 45–60 jours puis filtration.'),
      safetyCaution: pick(lang, 'يجب التخفيف الصارم؛ الجرعة المركزة تحرق الأوراق أو تجذب الحشرات.', 'Always dilute strictly to 1–2 ml/L; concentrated FAA scorches foliage.', 'Dilution stricte requise pour éviter toute brûlure foliaire.'),
      linkedModuleId: 'fish_amino_acid',
    },
    {
      id: 'wca_calcium',
      name: pick(lang, 'الكالسيوم الذائب الطبيعي من قشر البيض (WCA)', 'Water-Soluble Eggshell Calcium (WCA)', 'Calcium Soluble Naturel (WCA)', 'Calcio Soluble de Huevo (WCA)', 'Wasserlösliches Kalzium (WCA)', '水溶性蛋壳钙液（WCA）'),
      npkBadge: 'Ca²⁺ Fast Uptake',
      prepTime: '7–10 d',
      doseRule: pick(lang, '1–2 مل/لتر رشي عند بداية الإزهار وعقد الطماطم والفلفل', '1–2 ml/L foliar or drip at early bloom & fruit set', '1–2 ml/L en foliaire dès nouaison'),
      ingredients: pick(lang, '100 غ قشور بيض محمصة حتى تصبح بنية فاتحة + 1 لتر خل تفاح أو خل أرز طبيعي.', '100 g roasted lightly browned crushed eggshells + 1 L natural apple/rice vinegar (1:10 weight).', '100 g coquilles d’œufs grillées + 1 L vinaigre naturel.'),
      processSteps: pick(lang, 'يحدث فوران CO₂ لمدة 5–7 أيام؛ عندما يتوقف الفقاع يصبح أسيتات الكالسيوم جاهزاً للتصفية والاستعمال.', 'Wait 5–7 days until CO₂ bubbling stops completely, then strain clear calcium acetate solution.', 'Attendre la fin de l’effervescence (5–7 jours) puis filtrer.'),
      safetyCaution: pick(lang, 'لا تحكم إغلاق البرطمان أثناء التفاعل حتى لا ينفجر من ضغط الغاز.', 'Keep lid loose during effervescence so CO₂ escapes safely.', 'Ne pas fermer hermétiquement durant le dégagement gazeux.'),
      linkedModuleId: 'fish_amino_acid',
    },
    {
      id: 'compost_tea',
      name: pick(lang, 'شاي الكمبوست المهوى الحيوي (Compost Tea)', 'Aerated Compost Tea (ACT)', 'Thé de Compost Oxygéné', 'Té de Compost Oxigenado', 'Belüfteter Komposttee', '好氧曝气堆肥茶'),
      npkBadge: 'Beneficial Microbes ++',
      prepTime: '24–36 h',
      doseRule: pick(lang, 'تخفيف 1:5 في الري أو 1:10 رشي فوراً خلال 4 ساعات من إيقاف الهواء', 'Dilute 1:5 soil drench or 1:10 foliar within 4h', 'Diluer 1:5 au sol dans les 4 heures'),
      ingredients: pick(lang, '1 كجم فيرمي/كمبوست ناضج في كيس قماشي + 20 لتر ماء خالي من الكلور + 60 مل دبس أسود + مضخة هواء أحواض.', '1 kg cured compost/vermicompost in mesh bag + 20 L dechlorinated water + 60 ml molasses + air pump.', '1 kg compost mûr en sac + 20 L eau sans chlore + 60 ml mélasse + bulleur.'),
      processSteps: pick(lang, 'تُشغل مضخة الأكسجين بقوة 24–36 ساعة في الظل؛ تتضاعف البكتيريا والفطريات النافعة لمكافحة أعفان الجذور.', 'Bubble vigorously 24–36h in shade to multiply beneficial microbes & suppress soil pathogens.', 'Oxygéner 24–36 h en continu puis utiliser immédiatement.'),
      safetyCaution: pick(lang, 'يجب استخدام الماء الخالي من الكلور (اترك الماء مكشوفاً 24 ساعة) وعدم استخدام الشاي ذو الرائحة الكريهة.', 'Always dechlorinate tap water first; discard any foul-smelling anaerobic batch.', 'Toujours déchlorer l’eau ; jeter si odeur nauséabonde.'),
      linkedModuleId: 'vermicompost',
    },
    {
      id: 'em1_lab',
      name: pick(lang, 'منشط الميكروبات الفعالة EM1 وبكتيريا اللاكتيك LAB', 'Farm EM1 & Lactic Acid Bacteria (LAB)', 'Probiotiques EM1 & Bactéries Lactiques', 'Probióticos EM1 y Bacterias Lácticas', 'EM1 & Milchsäurebakterien (LAB)', '农场EM菌与乳酸菌生物菌剂'),
      npkBadge: 'Probiotic Soil & Odor',
      prepTime: '7–14 d',
      doseRule: pick(lang, '2–5 مل/لتر للتربة أو إزالة الروائح في الحظائر والسباخ', '2–5 ml/L soil drench or barn odor suppression', '2–5 ml/L au sol ou litières'),
      ingredients: pick(lang, 'ماء غسيل الأرز المخمر + حليب طازج بنسبة 1:10 + دبس سكر أو عسل أسود لحفظ المصل.', 'Fermented rice-wash water + fresh milk (1:10) + molasses for room-temp stabilization.', 'Eau de lavage du riz fermentée + lait frais (1:10) + mélasse.'),
      processSteps: pick(lang, 'تُفصل طبقة الشرش الصافية بعد 5 أيام في حرارة الغرفة ثم يُضاف مثل وزنها دبس سكر لحفظها عاماً كاملاً.', 'Collect clear amber serum after 5 days curd separation; mix 1:1 by weight with molasses.', 'Récupérer le petit-lait clair après 5 j et stabiliser avec autant de mélasse.'),
      safetyCaution: pick(lang, 'لا تستعمل عبوات زجاجية مغلقة دون تنفيس يومي؛ يُحفظ بعيداً عن الشمس المباشرة.', 'Vent gas during activation and store away from direct sunlight.', 'Dégazer régulièrement et stocker à l’abri du soleil.'),
      linkedModuleId: 'vinegar_probiotic_em',
    },
    {
      id: 'digestate_biogas',
      name: pick(lang, 'السماد السائل الحيوي من الهاضم اللاهوائي (Digestat)', 'Liquid Biogas Digestate Bio-Fertilizer', 'Digestat Liquide de Méthanisation', 'Biol Líquido de Biodigestor', 'Flüssiges Gärrest-Bio-Düngemittel', '沼气池沼液高效液体肥'),
      npkBadge: 'Rapid NPK + Trace',
      prepTime: 'Continuous',
      doseRule: pick(lang, 'تخفيف 1:4 في مياه السقي (قبل الحصاد بـ 14 يوماً للورقيات)', 'Dilute 1:4 in irrigation water (stop 14d pre-harvest on greens)', 'Diluer 1:4 dans l’eau d’irrigation'),
      ingredients: pick(lang, 'مخلفات حيوانية + ماء 1:1 داخل هاضم غاز حيوي معزول لا هوائي.', 'Animal slurry + water (1:1) fermented inside sealed anaerobic biogas digester.', 'Lisier/fumier + eau (1:1) issus du digesteur biogaz.'),
      processSteps: pick(lang, 'بعد استخلاص الميثان للطبخ/التدفئة يخرج السائل غنياً بالأمونيوم والفوسفور المتاح فوراً للنبات.', 'After extracting methane gas, effluent exits rich in plant-available ammonium & soluble P/K.', 'Effluent récupéré riche en azote ammoniacal immédiatement assimilable.'),
      safetyCaution: pick(lang, 'لا تَرش الأوراق القابلة للأكل النيئ مباشرة قبل القطاف؛ التزم بالخلط بالماء لتفادي الحرق الملحي.', 'Never spray directly onto raw leafy salads close to harvest; apply diluted to root zone.', 'Ne jamais pulvériser directement sur salades prêtes à consommer.'),
      linkedModuleId: 'biogas_biofertilizer',
    },
  ];
}

export interface LivestockGuideSection {
  id: 'poultry' | 'ruminants' | 'rabbits' | 'bees';
  title: string;
  keyBenchmarks: { label: string; value: string }[];
  criticalAlerts: string[];
  calculatorLinks: { speciesId: string; label: string }[];
}

export function getLivestockBeekeepingGuide(lang: Language): LivestockGuideSection[] {
  return [
    {
      id: 'poultry',
      title: pick(lang, 'الدواجن (اللاحم، البياض، والتفقيس)', 'Poultry (Broilers, Layers & Hatchery)', 'Aviculture (Chair, Ponte & Couvoir)', 'Avicultura e Incubación', 'Geflügel & Brüterei', '家禽养殖与孵化'),
      keyBenchmarks: [
        {
          label: pick(lang, 'الكثافة المثلى (دجاج اللحم)', 'Broiler Density'),
          value: pick(lang, '10–12 طير/م² (أو 30–33 كجم/م² صيفاً)', '10–12 birds/m² (max 30–33 kg/m² in heat)'),
        },
        {
          label: pick(lang, 'حرارة التحضين للأسبوع الأول', 'Week 1 Brooding Temp'),
          value: '32–34°C (-2.5°C / week)',
        },
        {
          label: pick(lang, 'الماء إلى العلف', 'Water : Feed Ratio'),
          value: pick(lang, '1.8–2.2 لتر لكل كجم علف (3.0× بالحر)', '1.8–2.2 L/kg feed (up to 3.0× in heatwave)'),
        },
        {
          label: pick(lang, 'إضاءة دجاج البياض', 'Layer Photoperiod'),
          value: pick(lang, '15.5–16 ساعة ضوء/يوم للذروة', '15.5–16 h light/day at peak lay'),
        },
      ],
      criticalAlerts: [
        pick(lang, 'التهوية الدنيا ضرورية لطرد الأمونيا (<20 ppm) وثاني أكسيد الكربون حتى شتاءً.', 'Maintain minimum winter ventilation to keep NH₃ <20 ppm and litter dry (<25% moisture).'),
        pick(lang, 'تحويل العلف بين البادئ والنامي والناهي يكون تدريجياً مع خفض البروتين ورفع الطاقة.', 'Transition cleanly from Starter (21–22% CP) -> Grower (19%) -> Finisher (17–18%).'),
        pick(lang, 'في التفقيس: 37.7°م و55% رطوبة ثم رفع الرطوبة إلى 70% في الأيام الـ3 الأخيرة دون تقليب.', 'Hatchery: 37.7°C & 55% RH days 1–18; stop turning & raise RH to 70% days 19–21.'),
      ],
      calculatorLinks: [
        { speciesId: 'broiler', label: pick(lang, 'حاسبة دجاج اللحم', 'Broiler Calculator') },
        { speciesId: 'layer', label: pick(lang, 'حاسبة دجاج البيض', 'Layer Calculator') },
        { speciesId: 'poultry_hatchery', label: pick(lang, 'حاسبة التفقيس', 'Hatchery Calculator') },
        { speciesId: 'thermal_egg_incubator', label: pick(lang, 'الفقاسة الحرارية', 'Thermal Incubator') },
      ],
    },
    {
      id: 'ruminants',
      title: pick(lang, 'المواشي والمجترات (الأبقار، الأغنام، الماعز، الإبل)', 'Ruminants (Cattle, Sheep, Goats & Camels)', 'Ruminants (Bovins, Ovins, Caprins, Camélidés)', 'Rumiantes (Vacuno, Ovino, Caprino)', 'Wiederkäuer', '反刍动物（牛、羊、骆驼）'),
      keyBenchmarks: [
        {
          label: pick(lang, 'احتياج المادة الجافة (DMI)', 'Daily Dry Matter (DMI)'),
          value: pick(lang, '2.5–3.8% من وزن الجسم (أعلى بالإرضاع)', '2.5–3.8% BW (higher for high-yield dairy)'),
        },
        {
          label: pick(lang, 'نسبة الخشن للمركز', 'Forage : Concentrate'),
          value: pick(lang, 'ألا تقل الألياف الفعالة NDF عن 30–35% لتفادي الحموضة', 'Minimum 30–35% effective fiber (NDF) to prevent acidosis'),
        },
        {
          label: pick(lang, 'معلف الأغنام والماعز', 'Feed Bunk Space'),
          value: pick(lang, '35–45 سم/رأس للأغنام و65–75 سم للأبقار', '35–45 cm/head sheep; 65–75 cm/head cattle'),
        },
        {
          label: pick(lang, 'ماء الشرب للأبقار الحلوب', 'Dairy Water Demand'),
          value: pick(lang, '80–130 لتر/يوم (أو 4 لتر ماء/كجم حليب + صيانة)', '80–130 L/day (approx 4 L water per L milk + base)'),
        },
      ],
      criticalAlerts: [
        pick(lang, 'أي تغيير في العليقة المركزة يتم تدريجياً خلال 10–14 يوماً لحماية فلورا الكرش.', 'Always transition grain/concentrate rations gradually over 10–14 days.'),
        pick(lang, 'توفير قوالب اللعق المعدنية (UMMB) يرفع هضم الألياف الجافة 15–20%.', 'Supply mineral salt & urea-molasses blocks (UMMB) to boost poor-forage digestibility by 15–20%.'),
        pick(lang, 'الحجر البيطري لمدة 21 يوماً لأي رأس مشترى جديد يمنع إدخال الحمى القلاعية والطفيليات.', 'Enforce strict 21-day quarantine on newly purchased livestock.'),
      ],
      calculatorLinks: [
        { speciesId: 'dairy_cow', label: pick(lang, 'أبقار الحليب', 'Dairy Cow') },
        { speciesId: 'beef_cow', label: pick(lang, 'عجول التسمين', 'Beef Cattle') },
        { speciesId: 'sheep', label: pick(lang, 'الأغنام', 'Sheep') },
        { speciesId: 'dairy_goat', label: pick(lang, 'الماعز الحلوب', 'Dairy Goats') },
        { speciesId: 'camel', label: pick(lang, 'الإبل', 'Camels') },
      ],
    },
    {
      id: 'rabbits',
      title: pick(lang, 'تربية الأرانب الاقتصادية', 'Commercial Rabbitry', 'Cuniculture', 'Cunicultura', 'Kaninchenzucht', '肉兔养殖'),
      keyBenchmarks: [
        {
          label: pick(lang, 'حرارة العنبر المثلى', 'Optimal House Temp'),
          value: '16–22°C (Danger >30°C)',
        },
        {
          label: pick(lang, 'الألياف الخام في العلف', 'Crude Fiber Floor'),
          value: pick(lang, '14–16% للوقاية من الانتفاخ والإسهال المعوي', '14–16% CF mandatory to prevent enteritis'),
        },
        {
          label: pick(lang, 'التلقيح والولادة', 'Re-breed & Kindling'),
          value: pick(lang, 'الحمل 31 يوماً؛ الفطام بعمر 30–35 يوماً', 'Gestation 31 d; weaning at 30–35 days'),
        },
      ],
      criticalAlerts: [
        pick(lang, 'الأرانب شديدة الحساسية للإجهاد الحراري فوق 30°م: استعمل البراد التبخيري أو زجاجات الثلج بالصيف.', 'Rabbits suffer severe heat stress >30°C; deploy evaporative cooling pads & zero-draft airflow.'),
        pick(lang, 'الماء الدائم النظيف شرط أساسي لامتصاص العلف الحبيبي والوقاية من الاحتباس.', 'Continuous clean nipple water (2–2.5× dry feed) is critical to prevent mucoid enteropathy.'),
      ],
      calculatorLinks: [
        { speciesId: 'rabbit', label: pick(lang, 'حاسبة الأرانب', 'Rabbit Calculator') },
        { speciesId: 'evaporative_cooler', label: pick(lang, 'تبريد تبخيري', 'Evaporative Cooler') },
      ],
    },
    {
      id: 'bees',
      title: pick(lang, 'النحل ومنتجات الخلية والرزنامة السنوية', 'Apiculture, Hive Products & Almanac', 'Apiculture & Calendrier Apicole', 'Apicultura', 'Imkerei', '蜜蜂养殖与蜂产品'),
      keyBenchmarks: [
        {
          label: pick(lang, 'فحص المنحل الربيعي', 'Spring Hive Inspection'),
          value: pick(lang, 'كل 7–10 أيام لكسر بيوت التطريد', 'Every 7–10 days to control swarming'),
        },
        {
          label: pick(lang, 'معدل تساقط الفاروا الحرج', 'Varroa Action Threshold'),
          value: pick(lang, '>2–3 حلمات لكل 100 نحلة (اختبار السكر)', '>2–3 mites / 100 bees (sugar roll test)'),
        },
        {
          label: pick(lang, 'تغذية الربيع مقابل الخريف', 'Spring vs Autumn Syrup'),
          value: pick(lang, '1:1 للتحفيز الربيعي | 2:1 (سكر:ماء) للتشتية', '1:1 Spring build-up | 2:1 Heavy winter stores'),
        },
      ],
      criticalAlerts: [
        pick(lang, 'توجيه مداخل الخلايا نحو الشرق/الجنوب الشرقي لاستقبال شمس الصباح وبداية السروح باكراً.', 'Face hive entrances East/South-East on dry stands 30–40 cm off the ground.'),
        pick(lang, 'افتح روزنامة النحال الـ12 شهراً المدمجة لجدولة الفاروا، رفع العاسلات، وحصاد الغذاء الملكي.', 'Use the built-in 12-Month Beekeeper Almanac for smart weekly reminders & seasonal work.'),
      ],
      calculatorLinks: [
        { speciesId: 'honeybee', label: pick(lang, 'حاسبة تغذية النحل', 'Bee Feed Calculator') },
        { speciesId: 'beekeeper_calendar', label: pick(lang, 'روزنامة النحال الـ12 شهراً', '12-Month Almanac') },
        { speciesId: 'bee_products', label: pick(lang, 'منتجات الخلية والعسل', 'Hive Products') },
      ],
    },
  ];
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: 'soil' | 'water' | 'livestock' | 'harvest';
  specs: string;
  calibrationTip: string;
  maintenanceTask: string;
  linkedModuleId?: string;
}

export function getFarmEquipmentCatalog(lang: Language): EquipmentItem[] {
  return [
    {
      id: 'subsoiler_plow',
      name: pick(lang, 'المحراث تحت التربة (Subsoiler) والقلّاب القرصي', 'Chisel / Subsoiler & Disc Harrow', 'Décompacteur & Pulvériseur', 'Subsolador y Grada', 'Tiefenlockerer', '深松机与圆盘耙'),
      category: 'soil',
      specs: pick(lang, 'عمق تفكيك 35–50 سم لكسر طبقة الصمغ دون قلب التربة الخصبة.', 'Working depth 35–50 cm to break hardpan without inverting topsoil biology.', 'Profondeur 35–50 cm pour briser la semelle de labour.'),
      calibrationTip: pick(lang, 'تأكد من استواء الإطار أفقياً وعمودياً على الجرار وضبط ضغط العجلات الخلفية لتقليل الانزلاق (<12%).', 'Level 3-point hitch horizontally; keep wheel slip under 12% for fuel savings.'),
      maintenanceTask: pick(lang, 'فحص تآكل الأسلحة وتشحيم مفاصل البكرات وتبديل المسامير المقطوعة قبل الحراثة', 'Inspect tines/shares, grease bearings & tighten bolts pre-tillage'),
    },
    {
      id: 'boom_knapsack_sprayer',
      name: pick(lang, 'مرشّات المبيدات المحمولة (Boom) والظهرية', 'Boom & Motorized Knapsack Sprayers', 'Pulvérisateurs à Rampe & à Dos', 'Pulverizadores de Barra y Mochila', 'Feldspritze & Rückenspritze', '喷杆式与背负式喷雾机'),
      category: 'soil',
      specs: pick(lang, 'ضغط رش قياسي 2.0–3.0 بار لمبيدات الأعشاب و3.0–5.0 بار للفطريات/الحشرات.', '2.0–3.0 bar for herbicides (coarse droplets); 3.0–5.0 bar for fungicides.', '2–3 bar herbicides ; 3–5 bar fongicides.'),
      calibrationTip: pick(lang, 'قِس تصرف الفوهة لمدة 60 ثانية في كوب مدرج؛ بدّل أي فوهة تزيد +10% عن المعدل القياسي.', 'Measure 60-sec nozzle output; replace any nozzle drifting >10% above spec.', 'Mesurer le débit/min ; remplacer toute buse à +10% d’écart.'),
      maintenanceTask: pick(lang, 'غسل الخزان والمصافي بالماء النظيف فوراً بعد كل رشة وتخزين الفوهات منفكّة', 'Triple-rinse tank, flush boom lines & clean strainer filters after every spray'),
    },
    {
      id: 'drip_filtration_venturi',
      name: pick(lang, 'محطة الفلترة (رملي + قرصي) وحاقن الفنتوري للتسميد', 'Sand/Disc Filtration Head & Venturi Injector', 'Station Filtration Sable/Disques & Venturi', 'Cabezal de Filtración y Venturi', 'Filterstation & Venturi-Injektor', '砂石叠片过滤与文丘里施肥器'),
      category: 'water',
      specs: pick(lang, 'فلترة 120–130 ميكرون؛ فرق الضغط بين الدخول والخروج ألا يتجاوز 0.5 بار.', '120–130 micron filtration; trigger backwash if pressure drop exceeds 0.5 bar.', 'Filtration 120-130 µm ; contre-lavage dès 0,5 bar d’écart.'),
      calibrationTip: pick(lang, 'شغّل الماء الصافي 10 دقائق قبل وبعد حقن الفنتوري لغسل الأنابيب من الأملاح.', 'Run 10 min clean water pre- & post-fertigation to flush lines cleanly.', '10 min eau claire avant et après injection engrais.'),
      maintenanceTask: pick(lang, 'تفكيك وغسل الأقراص البلاستيكية ومعايرة عداد الضخ وفحص صمام عدم الرجوع', 'Disassemble disc stack, flush backwash valve & verify backflow preventer'),
      linkedModuleId: 'modern_irrigation',
    },
    {
      id: 'solar_ram_pumps',
      name: pick(lang, 'المضخات الشمسية الغاطسة ومضخة الكبس بدون كهرباء', 'Solar Submersible & 0-Power Hydraulic Ram Pumps', 'Pompes Solaires & Bélier Hydraulique', 'Bombas Solares y Ariete Hidráulico', 'Solarpumpen & Widderpumpe', '太阳能水泵与零电水锤泵'),
      category: 'water',
      specs: pick(lang, 'مضخات MPPT تيار مستمر + ألواح مائلة بزاوية خط العرض؛ أو مضخة رام ترفع 6–10× السقوط.', 'MPPT DC pumps + tilted PV array; or Hydraulic Ram pumping 24/7 with zero electricity.', 'Pompes DC MPPT ou Bélier hydraulique 24h/24 sans électricité.'),
      calibrationTip: pick(lang, 'تنظيف الألواح من الغبار صباحاً يرفع الضخ اليومي 12–18%؛ وافحص ثلثي هواء خزان الكبس.', 'Wash dust from solar panels biweekly (+15% flow); inspect ram air chamber cushion.', 'Nettoyer les panneaux chaque quinzaine ; vérifier cloche à air du bélier.'),
      maintenanceTask: pick(lang, 'فحص التوصيلات الكهربائية/الأرضي أو صمامات الدفع النحاسية في مضخة الرام', 'Inspect MPPT DC breakers & grounding or brass check valves on ram pump'),
      linkedModuleId: 'hydraulic_ram_pump',
    },
    {
      id: 'feed_pellet_hammer_mill',
      name: pick(lang, 'مجرشة الحبوب ومكبس الأعلاف الحبيبية (Pellet Mill)', 'Hammer Feed Mill & Die Pelletizer', 'Broyeur à Marteaux & Presse à Granulés', 'Molino de Martillos y Peletizadora', 'Hammermühle & Pelletpresse', '锤片粉碎机与饲料颗粒机'),
      category: 'livestock',
      specs: pick(lang, 'قالب 2–3 مم للدواجن/الأسماك و4–6 مم للأرانب والمواشي عند رطوبة خلط 14–16%.', '2–3 mm die for poultry/fish, 4–6 mm for rabbits/ruminants at 14–16% mash moisture.', 'Filière 2–3 mm volaille/poisson ; 4–6 mm lapin/ovins à 14–16% humidité.'),
      calibrationTip: pick(lang, 'سخّن القالب بمخلوط نخالة وزيت عند بدء التشغيل، واضبط خلوص الرولات 0.1–0.3 مم.', 'Prime die with oiled bran mix on cold start; gap rollers 0.1–0.3 mm cleanly.', 'Amorcer la filière au son huilé ; jeu galets 0,1–0,3 mm.'),
      maintenanceTask: pick(lang, 'تشحيم رولمان بلي الرولات بشحم حراري عالي التحمل وتنظيف ثقوب القالب بعد التوقف', 'Grease roller bearings (high-temp EP) and pack die holes with oiled bran on shutdown'),
      linkedModuleId: 'feed_pelleting',
    },
    {
      id: 'incubator_hatchery_rig',
      name: pick(lang, 'الفقاسات الآلية والفقاسات الحرارية المقاومة لانقطاع الكهرباء', 'Digital & Thermal Backup Egg Incubators', 'Couveuses Automatiques & Thermiques', 'Incubadoras Digitales y Térmicas', 'Brutmaschinen & Thermobackup', '智能孵化机与断电蓄热孵化箱'),
      category: 'livestock',
      specs: pick(lang, 'دقة تحكم ±0.1°م (37.7°م) مع تقليب آلي كل ساعتين وخزان ماء حراري للطوارئ.', '±0.1°C thermostat (37.7°C), 2-hour auto turning, sealed thermal water jacket.', 'Précision ±0,1°C (37,7°C), retournement toutes les 2h.'),
      calibrationTip: pick(lang, 'عاير الحساس بميزان زئبقي طبي قبل كل دفعة بـ 48 ساعة في وضع التشغيل الجاف.', 'Calibrate probe against reference thermometer 48h prior to setting fertile eggs.', 'Étalonner la sonde 48h avant mise en incubation.'),
      maintenanceTask: pick(lang, 'تطهير الحجرة بمطهر آمن (بيروكسيد/رباعي أمونيوم) وفحص حزام موتور التقليب', 'Sanitize cabinet & turner motor chains cleanly between every hatch batch'),
      linkedModuleId: 'thermal_egg_incubator',
    },
    {
      id: 'solar_dryer_vortex',
      name: pick(lang, 'المجففات الشمسية الطبيعية وغرف تبريد المنظومة Z', 'Solar Chimney Dryers & System Z Cold Room', 'Séchoirs Solaires & Chambres System Z', 'Secadores Solares y Cámaras System Z', 'Solartrockner & System Z Kühlung', '烟囱式太阳能烘干房与Z 系统冷库'),
      category: 'harvest',
      specs: pick(lang, 'تجفيف الأعشاب والفواكه عند 40–55°م أو تبريد فوري 2–4°م لإطالة العمر التسويقي 3×.', 'Dries herbs/fruits at 40–55°C or chills harvest to 2–4°C extending shelf life 3×.', 'Séchage 40–55°C ou ressuyage froid 2–4°C triplant la conservation.'),
      calibrationTip: pick(lang, 'انشر الثمار في طبقة مفردة على شباك ستانلس غذائي مع ترك فراغ تهوية 25%.', 'Spread produce in single layer on food-grade trays leaving 25% airflow clearance.', 'Étalement en couche simple avec 25% de passage d’air.'),
      maintenanceTask: pick(lang, 'فحص عوازل الأبواب المطاطية وشبك منع الحشرات على مداخل ومخارج الهواء', 'Inspect door gaskets & anti-insect mesh screens on intake/exhaust vents'),
      linkedModuleId: 'solar_chimney_dryer',
    },
    {
      id: 'apiary_extractor_tools',
      name: pick(lang, 'فراز العسل الستانلس وأدوات النحال والوقاية', 'Stainless Honey Extractor, Smoker & Hive Tools', 'Extracteur Inox, Enfumoir & Lève-Cadres', 'Extractor Inox, Ahumador y Espátula', 'Honigschleuder, Smoker & Stockmeißel', '不锈钢摇蜜机与养蜂防蛰工具'),
      category: 'harvest',
      specs: pick(lang, 'ستانلس غذائي 304 (4 إلى 20 إطاراً) + بدلة مهواة مضادة للسع + مدخنة مزدوجة الجدار.', 'Food-grade 304 SS radial/tangential extractor + ventilated bee suit & double-wall smoker.', 'Inox alimentaire 304 + vareuse ventilée + enfumoir double paroi.'),
      calibrationTip: pick(lang, 'لا تعصر إلا الإطارات المختومة بأكثر من 80% لتفادي تخمر العسل (رطوبة <18%).', 'Extract only frames >80% capped so honey moisture stays below 18% without fermentation.', 'Extraire uniquement les cadres operculés à >80% (humidité <18%).'),
      maintenanceTask: pick(lang, 'غسل الفراز بماء بارد ثم دافئ وتجفيفه تماماً لمنع الصدأ أو التبلور بالمحور', 'Rinse extractor with cool then warm water and dry bearings thoroughly'),
      linkedModuleId: 'beekeeper_calendar',
    },
  ];
}

export interface AgriNewsItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  actionTip: string;
}

export function getAgriNewsFeed(lang: Language): AgriNewsItem[] {
  return [
    {
      id: 'news_smart_fertigation',
      tag: pick(lang, 'الري والتسميد الذكي', 'Smart Irrigation'),
      title: pick(lang, 'توفير حتى 45% من المياه والأسمدة بجدولة النبضات القصيرة (Pulse Drip)', 'Up to 45% Water & Fertilizer Savings via Short Pulse Drip Scheduling', 'Économie de 45% d’eau et d’engrais par irrigation pulsée', 'Ahorro del 45% en agua con riego por pulsos', 'Bis 45% Wasserersparnis durch Puls-Tropfbewässerung', '脉冲式滴灌可节水节肥达45%'),
      summary: pick(lang, 'توزيع كمية الري اليومية على 3–4 نبضات قصيرة في الترب الرملية والخفيفة يمنع تسرب النيترات أسفل الجذور ويرفع إنتاج الطماطم والخيار 18%.', 'Splitting daily irrigation into 3–4 short pulses on sandy/loam soils prevents nitrate leaching below the root zone and boosts greenhouse yields up to 18%.', 'Fractionner la dose quotidienne en 3–4 impulsions réduit le lessivage des nitrates et augmente les rendements de 18%.'),
      actionTip: pick(lang, 'قس عمق البلل بعد 30 دقيقة من السقي للتأكد من عدم تجاوز 35 سم للخضروات.', 'Probe wetting front 30 min after irrigation to verify moisture stays inside top 35 cm.'),
    },
    {
      id: 'news_tuta_ipm',
      tag: pick(lang, 'وقاية النباتات', 'Plant Protection'),
      title: pick(lang, 'المكافحة المتكاملة لحافرة أوراق الطماطم (Tuta absoluta) تقلل المبيدات الكيميائية 70%', 'Integrated IPM for Tomato Leafminer (Tuta absoluta) Cuts Pesticide Use 70%', 'La lutte intégrée contre Tuta absoluta réduit les pesticides de 70%', 'Control integrado de Tuta absoluta reduce pesticidas en 70%', 'Integrierter Schutz gegen Tuta absoluta spart 70% Pestizide', '番茄潜叶蛾综合绿色防控减少70%化学农药'),
      summary: pick(lang, 'الدمج بين الشباك الحشرية 40 ميش والمصائد الضوئية-الفرمونية وبكتيريا Bacillus thuringiensis يكسر دورة الآفة دون مقاومة سلالية.', 'Combining 40-mesh insect screens, pheromone-water traps, and Bacillus thuringiensis breaks pest resistance cycles.', 'Filets anti-insectes 40 mesh + pièges à phéromones + Bacillus thuringiensis brisent la résistance.'),
      actionTip: pick(lang, 'راقب المصائد الفرمونية مرتين أسبوعياً عند تجاوز 15 فراشة/مصيدة.', 'Inspect pheromone traps twice weekly; trigger Bt spray when trap counts exceed 15 moths/week.'),
    },
    {
      id: 'news_circular_aquaponics',
      tag: pick(lang, 'الفلاحة الدائرية والأكوابونيك', 'Circular Farming'),
      title: pick(lang, 'دمج تربية البلطي والخضر (الأكوابونيك) وإعادة تدوير مخلفات المزرعة يحقق اكتفاءً ذاتياً مزدوجاً', 'Closed Aquaponics + Farm Compost Loops Deliver Dual Protein & Veg Output', 'Aquaponie intégrée & recyclage organique : double revenu sur 90% moins d’eau', 'Acuaponía y granja circular multiplican ingresos', 'Aquaponik & Kreislaufwirtschaft steigern Hofrendite', '鱼菜共生与农场生态循环实现双倍收益'),
      summary: pick(lang, 'كل 100 كجم أسماك تنتج أمونيا تكفي بعد النترجة لتغذية 25–30 م² من الخس والأعشاب الطازجة مع توفير 90% من الماء مقارنة بالزراعة التقليدية.', 'Every 100 kg fish biomass sustains 25–30 m² of hydroponic greens via biofilter nitrification while saving 90% water.', '100 kg de poissons nourrissent 25–30 m² de légumes hors-sol avec 90% d’économie d’eau.'),
      actionTip: pick(lang, 'جرّب أيقونة الأكوابونيك في القسم المائي لحساب حجم الفلتر ومساحة الأحواض فوراً.', 'Open the Aquaponics icon to size your biofilter media and grow-bed area immediately.'),
    },
    {
      id: 'news_heatwave_livestock',
      tag: pick(lang, 'الإنتاج الحيواني والمناخ', 'Climate Resilience'),
      title: pick(lang, 'الإدارة الليلية للتغذية وخفض الإجهاد الحراري في الدواجن والمواشي', 'Night-Feeding & Mineral Electrolyte Shifts Prevent Summer Herd Losses', 'Alimentation nocturne & électrolytes contre le stress thermique', 'Alimentación nocturna contra estrés calórico', 'Nachtfütterung & Elektrolyte gegen Hitzestress', '夏季夜间饲喂与电解质调节防热应激'),
      summary: pick(lang, 'نقل 65% من العليقة إلى فترات المساء والفجر في موجات الحر (>33°م) مع إضافة بيكربونات الصوديوم وفيتامين C يقلل النفوق ويحافظ على إنتاج البيض والحليب.', 'Shifting 65% of feed intake to cool evening/dawn hours during >33°C heatwaves plus Vitamin C & electrolytes cuts heat mortality.', 'Déplacer 65% des repas aux heures fraîches + vitamine C limite fortement la mortalité estivale.'),
      actionTip: pick(lang, 'راجع تبويب "تنبيهات المناخ" في الشريط السفلي لأي تنبيه حرارة أو صقيع مرتبط بنشاطك.', 'Check the bottom Climate Alerts tab for instant activity-specific heat & frost advisories.'),
    },
  ];
}

export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export function getAgriQuizQuestions(lang: Language): QuizQuestion[] {
  return [
    {
      id: 'q1',
      category: pick(lang, 'التربة والتسميد', 'Soil & Fertility'),
      question: pick(lang, 'ما هي النسبة المثالية للكربون إلى النيتروجين (C:N) لبدء تخمر كمبوست حراري سريع بدون روائح كريهة؟', 'What is the ideal starting Carbon-to-Nitrogen (C:N) ratio for fast, odor-free thermophilic composting?', 'Quel est le rapport C/N optimal pour lancer un compostage thermophile sans odeurs ?'),
      options: ['10:1', '25:1 – 30:1', '80:1', '5:1'],
      correctIndex: 1,
      explanation: pick(lang, 'نسبة 25–30:1 توفر الطاقة الكافية للميكروبات (كربون) والنيتروجين لبناء بروتيناتها دون تصاعد غاز الأمونيا أو تعفن لاهوائي.', '25–30:1 balances carbon energy and microbial nitrogen without ammonia volatilization or foul odors.'),
    },
    {
      id: 'q2',
      category: pick(lang, 'أمراض النباتات', 'Plant Pathology'),
      question: pick(lang, 'ظهور بقع غائرة سوداء أسفل ثمرة الطماطم والفلفل (عفن الطرف الزهري) ناتج أساساً عن:', 'Sunken dark leathery rot at the blossom end of tomato or pepper fruits is primarily caused by:', 'La nécrose apicale (cul noir) de la tomate est principalement causée par :'),
      options: [
        pick(lang, 'نقص امتصاص الكالسيوم وتذبذب الري', 'Calcium uptake deficiency & irregular irrigation'),
        pick(lang, 'الإفراط في السماد البوتاسي فقط', 'Excess Potassium only'),
        pick(lang, 'حشرة المن الأخضر', 'Green Peach Aphid'),
        pick(lang, 'زيادة التظليل عن 10%', '10% shade net'),
      ],
      correctIndex: 0,
      explanation: pick(lang, 'اضطراب سقي التربة والملوحة يعيق انتقال الكالسيوم للثمار؛ الحل في انتظام الري وتسميد الكالسيوم الذائب WCA أو نترات الكالسيوم.', 'Irregular watering blocks Calcium transport to rapidly growing fruits; stabilize moisture + supply soluble Calcium.'),
    },
    {
      id: 'q3',
      category: pick(lang, 'الإنتاج الحيواني', 'Livestock'),
      question: pick(lang, 'لماذا يجب تحويل علائق المجترات (الأبقار والأغنام) تدريجياً على مدى 10–14 يوماً؟', 'Why must ruminant rations (cattle/sheep) be transitioned gradually over 10–14 days?', 'Pourquoi effectuer toute transition alimentaire des ruminants sur 10 à 14 jours ?'),
      options: [
        pick(lang, 'لتفادي حماض الكرش وموت البكتيريا النافعة', 'To prevent rumen acidosis & beneficial microflora shock'),
        pick(lang, 'لتقليل شرب الماء فقط', 'Only to reduce water intake'),
        pick(lang, 'لتأخير النمو', 'To slow down growth'),
        pick(lang, 'لزيادة حجم الروث', 'To increase manure volume'),
      ],
      correctIndex: 0,
      explanation: pick(lang, 'التغيير المفاجئ للمركزات يرفع حمض اللاكتيك في الكرش (حماض الكرش) مسبباً النفاخ والعرج وقد يؤدي للنفوق.', 'Sudden concentrate spikes drop rumen pH sharply (acidosis), damaging rumen papillae & microflora.'),
    },
    {
      id: 'q4',
      category: pick(lang, 'الري الحديث', 'Irrigation'),
      question: pick(lang, 'أي نطاق pH يُعد الأنسب لامتصاص المغذيات في الزراعة المائية (Hydroponics)؟', 'Which pH range maximizes nutrient uptake in soil-less Hydroponics?', 'Quelle plage de pH optimise l’absorption nutritive en hydroponie ?'),
      options: ['3.5 – 4.2', '5.5 – 6.2', '8.2 – 9.0', '9.5 – 10.5'],
      correctIndex: 1,
      explanation: pick(lang, 'بين 5.5 و6.2 تبقى العناصر الكبرى والصغرى (خاصة الحديد والفوسفور) ذائبة وجاهزة للامتصاص.', 'Between pH 5.5 and 6.2, iron, phosphorus, and micronutrients remain fully soluble.'),
    },
    {
      id: 'q5',
      category: pick(lang, 'النحل', 'Beekeeping'),
      question: pick(lang, 'أي محلول سكري يُستخدم لتشتية النحل في الخريف لتخزين الغذاء بدون رطوبة زائدة؟', 'Which sugar syrup concentration is recommended for heavy Autumn/Winter feeding in beehives?', 'Quel sirop est recommandé pour l’hivernage des abeilles en automne ?'),
      options: [
        pick(lang, '1 سكر : 1 ماء', '1 sugar : 1 water'),
        pick(lang, '2 سكر : 1 ماء (مكثف)', '2 sugar : 1 water (heavy syrup)'),
        pick(lang, '1 سكر : 4 ماء', '1 sugar : 4 water'),
        pick(lang, 'عسل مخمر بالخل', 'Fermented vinegar honey'),
      ],
      correctIndex: 1,
      explanation: pick(lang, 'المحلول المكثف 2:1 يقلل الجهد الذي يبذله النحل لتبخير الماء في الجو البارد ويمنع الإسهال الشتوي.', 'Heavy 2:1 syrup minimizes moisture evaporation work for winter bees and prevents dysentery.'),
    },
    {
      id: 'q6',
      category: pick(lang, 'الأكوابونيك والمائيات', 'Aquaponics & Fish'),
      question: pick(lang, 'ما هي البكتيريا المفيدة التي تحول أمونيا الأسماك السامة في الفلتر الحيوي إلى نترات تمتصها النباتات؟', 'Which nitrifying step converts toxic fish ammonia into plant-absorbable nitrate in aquaponics?', 'Quel processus transforme l’ammoniac toxique des poissons en nitrate assimilable en aquaponie ?'),
      options: [
        pick(lang, 'عملية النترجة (Nitrosomonas ثم Nitrobacter)', 'Nitrification (Nitrosomonas -> Nitrobacter)'),
        pick(lang, 'التخمر الكحولي', 'Alcoholic fermentation'),
        pick(lang, 'الأكسدة الضوئية فقط', 'Pure UV oxidation'),
        pick(lang, 'التبخر الحراري', 'Thermal evaporation'),
      ],
      correctIndex: 0,
      explanation: pick(lang, 'بكتيريا Nitrosomonas تحول الأمونيا إلى نيتريت، ثم Nitrobacter تحول النيتريت إلى نترات غذائية آمنة.', 'Nitrosomonas oxidizes ammonia to nitrite; Nitrobacter converts nitrite into safe plant nitrate.'),
    },
    {
      id: 'q7',
      category: pick(lang, 'الدواجن', 'Poultry'),
      question: pick(lang, 'متى يتم إيقاف تقليب البيض داخل الفقاسة ورفع الرطوبة إلى 70% في بيض الدجاج؟', 'On which day do you stop turning chicken eggs and raise incubator humidity to 70% (Lockdown)?', 'À quel jour arrête-t-on le retournement des œufs de poule (éclosoir 70% HR) ?'),
      options: [
        pick(lang, 'اليوم 5', 'Day 5'),
        pick(lang, 'اليوم 10', 'Day 10'),
        pick(lang, 'اليوم 18 (قبل الفقس بـ 3 أيام)', 'Day 18 (3 days before Day 21 hatch)'),
        pick(lang, 'اليوم 22', 'Day 22'),
      ],
      correctIndex: 2,
      explanation: pick(lang, 'في اليوم 18 يثبت الجنين وضعيته للنقْر؛ ورفع الرطوبة لـ 70% يمنع جفاف الغشاء والتصاق الصوص بالقشرة.', 'At Day 18 the chick positions for pipping; 70% RH prevents inner shell membrane drying ("shrink-wrapping").'),
    },
    {
      id: 'q8',
      category: pick(lang, 'وقاية النباتات', 'Plant Pathology'),
      question: pick(lang, 'ما هو الشرط الذهبي لرش المبيدات أو المغذيات الورقية بأمان دون تبخر أو انجراف؟', 'Which weather window ensures safe foliar spraying without rapid evaporation or chemical drift?', 'Quelle condition météo garantit une pulvérisation foliaire sûre sans dérive ?'),
      options: [
        pick(lang, 'الظهيرة بحرارة 38°م ورياح 30 كم/س', 'Noon at 38°C & 30 km/h wind'),
        pick(lang, 'الصباح الباكر أو قبل الغروب بحرارة <28°م ورياح <12 كم/س', 'Early morning or sunset, <28°C & wind <12 km/h'),
        pick(lang, 'قبل المطر بنصف ساعة', '30 minutes before heavy rain'),
        pick(lang, 'أثناء نشاط النحل الكثيف فوق الأزهار', 'During peak midday honeybee foraging'),
      ],
      correctIndex: 1,
      explanation: pick(lang, 'انخفاض الحرارة والرياح يضمن بقاء القطرات على الورقة لامتصاص فعّال، كما يحمي النحل الملقح.', 'Cool calm dawn/dusk hours keep droplets on leaf cuticles longer without scorching or harming foraging bees.'),
    },
    {
      id: 'q9',
      category: pick(lang, 'الأشجار والفاكهة', 'Orchards'),
      question: pick(lang, 'عند زراعة شتلات الفراولة، ما الخطأ القاتل الذي يؤدي لتعفن الشتلة وموتها؟', 'When transplanting strawberry runners, which common mistake kills the plant?', 'Lors de la plantation des fraisiers, quelle erreur détruit le plant ?'),
      options: [
        pick(lang, 'الري بالتنقيط', 'Using drip tape'),
        pick(lang, 'دفن قلب التاج النامي (Crown) تحت التراب', 'Burying the central growing crown under soil'),
        pick(lang, 'استخدام الملش البلاستيكي', 'Using mulch film'),
        pick(lang, 'الزراعة في الخريف', 'Planting in autumn'),
      ],
      correctIndex: 1,
      explanation: pick(lang, 'يجب أن يظل تاج الفراولة على مستوى سطح التربة تماماً؛ دفنه يخنقه ويسبب تعفنه، وكشفه الزائد يجففه.', 'Set the strawberry crown flush with the soil surface — burying it causes crown rot.'),
    },
    {
      id: 'q10',
      category: pick(lang, 'المعدات والصيانة', 'Farm Equipment'),
      question: pick(lang, 'ماذا يشير ارتفاع فرق الضغط (>0.5 بار) بين مدخل ومخرج فلتر الري بالتنقيط؟', 'What does a >0.5 bar pressure drop across a drip irrigation filter indicate?', 'Qu’indique une chute de pression >0,5 bar à travers le filtre d’irrigation ?'),
      options: [
        pick(lang, 'تراكم الأوساخ والطحالب وضرورة الغسيل العكسي فوراً', 'Clogged media/discs requiring immediate backwash/cleaning'),
        pick(lang, 'أن النقاطات نظيفة تماماً', 'All emitters are spotless'),
        pick(lang, 'ارتفاع جودة المياه', 'High water purity'),
        pick(lang, 'نقص حرارة الماء', 'Water is too cold'),
      ],
      correctIndex: 0,
      explanation: pick(lang, 'انسداد الفلتر يرفع فرق الضغط ويُضعف تدفق الحقل؛ نظّف الفلتر أو نفذ الغسيل العكسي فوراً.', 'A rising differential pressure means trapped silt/algae is choking flow; backwash immediately.'),
    },
  ];
}

export type SymptomTag = 'all' | 'white_powder' | 'dark_spots' | 'wilt_rot' | 'tunnels_borer' | 'sap_suckers' | 'yellow_chlorosis';

export interface PlantPathologyCase {
  id: string;
  symptomTag: Exclude<SymptomTag, 'all'>;
  cropTargets: string;
  diseaseName: string;
  agentType: string;
  visualSigns: string;
  organicBiologicalCure: string;
  safeControlAction: string;
  preventionRule: string;
}

export function getPlantPathologyCases(lang: Language): PlantPathologyCase[] {
  return [
    {
      id: 'powdery_mildew',
      symptomTag: 'white_powder',
      cropTargets: pick(lang, 'الكوسة، الخيار، العنب، الفلفل، التفاح', 'Cucurbits, Grapevine, Pepper, Apple'),
      diseaseName: pick(lang, 'البياض الدقيقي (Powdery Mildew)', 'Powdery Mildew (Fungal)'),
      agentType: pick(lang, 'فطري (Podosphaera / Erysiphe)', 'Fungal Pathogen'),
      visualSigns: pick(lang, 'بقع بيضاء تشبه الدقيق أو الطباشير على السطح العلوي للأوراق والبراعم مع التفاف وجفاف الورقة.', 'White talcum-powder spots on upper leaf surfaces & shoots causing curling and leaf drop.'),
      organicBiologicalCure: pick(lang, 'رش الكبريت الميكروني (بحرارة <28°م) أو بيكربونات البوتاسيوم (5 غ/ل + صابون بوتاسي 2 مل/ل) أو محلول الحليب المخفف 1:9.', 'Micronized Sulfur (<28°C only), Potassium Bicarbonate (5 g/L + spreader), or 1:9 milk spray.'),
      safeControlAction: pick(lang, 'لا تخلط الكبريت بالزيوت المعدنية إطلاقاً (اترك 15 يوماً بينهما) لمنع حرق الأوراق.', 'Never apply Sulfur within 15 days of horticultural oils to avoid severe leaf burn.'),
      preventionRule: pick(lang, 'تهوية جيدة، تقليم الأوراق الكثيفة، وتجنب الإفراط في التسميد الآزوتي الذي يُطري الأنسجة.', 'Prune dense canopy for airflow and avoid excessive Nitrogen forcing soft succulent leaves.'),
    },
    {
      id: 'downy_blight',
      symptomTag: 'dark_spots',
      cropTargets: pick(lang, 'الطماطم، البطاطا، الخيار، البصل، العنب', 'Tomato, Potato, Cucumber, Onion, Grape'),
      diseaseName: pick(lang, 'اللفحة المبكرة والمتأخرة / البياض الزغبي', 'Early & Late Blight / Downy Mildew'),
      agentType: pick(lang, 'فطري / شبه فطري (Phytophthora / Alternaria)', 'Oomycete / Fungal Blight'),
      visualSigns: pick(lang, 'بقع بنية بحلقات متداخلة (أو مائية مسودة) على الأوراق السفلى وزغب رمادي-بنفسجي بالوجه السفلي عند الرطوبة العالية.', 'Concentric brown rings or water-soaked dark blotches; purplish-gray fuzz on leaf undersides in dampness.'),
      organicBiologicalCure: pick(lang, 'الرش الوقائي المبكر بمركبات النحاس (هيدروكسيد النحاس / بوردو) + إزالة وحرق الأوراق السفلية المصابة.', 'Copper Hydroxide / Bordeaux spray early + remove and destroy lower infected foliage immediately.'),
      safeControlAction: pick(lang, 'في اللفحة المتأخرة الرطبة، استشر مهندس وقاية للتدخل بمبيد جهازي متخصص والتزم بفترة الأمان قبل القطاف (PHI).', 'Under persistent fog/rain, use targeted anti-oomycete treatment respecting Pre-Harvest Interval (PHI).'),
      preventionRule: pick(lang, 'أوقف الري الرذاذي، اسقِ صباحاً فقط، وأبعد الأوراق 25 سم عن ملامسة التربة بالملش.', 'Stop overhead watering; irrigate mornings only and mulch soil so splash cannot reach lower leaves.'),
    },
    {
      id: 'tuta_borer',
      symptomTag: 'tunnels_borer',
      cropTargets: pick(lang, 'الطماطم، الباذنجان، البطاطا', 'Tomato, Eggplant, Potato'),
      diseaseName: pick(lang, 'حافرة أوراق الطماطم (Tuta absoluta)', 'Tomato Leafminer (Tuta absoluta)'),
      agentType: pick(lang, 'حشري (يرقات عثّة الحافرة)', 'Lepidoptera Boring Larva'),
      visualSigns: pick(lang, 'أنفاق شفافة متعرجة داخل نصل الورقة مع وجود مخلفات سوداء صغيرة وثقوب دخول أسفل الكأس الثمري.', 'Transparent irregular blotch mines inside leaves with black frass and pinholes near tomato calyx.'),
      organicBiologicalCure: pick(lang, 'مصائد فرمونية مائية (20–30 مصيدة/هكتار) + بكتيريا Bacillus thuringiensis (Bt) + حشرة المفترس Nesidiocoris + زيت النيم.', 'Pheromone water traps + Bacillus thuringiensis (Bt) spray + Nesidiocoris predator + Azadirachtin (Neem).'),
      safeControlAction: pick(lang, 'نوّع بين المجموعات الفعالة (Spinosad / Emamectin) ولا تكرر نفس المادة الفعالة مرتين متتاليتين منعاً للمناعة.', 'Rotate active modes cleanly (e.g., Bt -> Spinosad) to prevent rapid pest resistance.'),
      preventionRule: pick(lang, 'إغلاق البيوت المحمية بشبك حشري 40 ميش مع باب مزدوج وجمع الثمار المصابة خارج المزرعة.', 'Seal greenhouse vents with 40-mesh insect net & double-entry doors; bury or solarize infested fruit.'),
    },
    {
      id: 'aphid_whitefly',
      symptomTag: 'sap_suckers',
      cropTargets: pick(lang, 'جميع الخضر والحوامض والورديات', 'All Vegetables, Citrus & Ornamentals'),
      diseaseName: pick(lang, 'المن، الذبابة البيضاء والتربس (ناقلات الفيروسات)', 'Aphids, Whitefly & Thrips (Virus Vectors)'),
      agentType: pick(lang, 'حشري ثاقب ماص', 'Sap-Sucking Insect Vectors'),
      visualSigns: pick(lang, 'تجعد القمم النامية، إفراز ندوة عسلية لزجة يتبعها عفن هبابي أسود، وتطاير ذباب أبيض صغير عند هز النبتة.', 'Curled shoots, sticky honeydew with black sooty mold, tiny whiteflies rising when leaves are shaken.'),
      organicBiologicalCure: pick(lang, 'مصائد صفراء لاصقة (للذبابة والمن) وزرقاء (للتربس) + رش الصابون البوتاسي (10–15 مل/ل) + مستخلص النيم.', 'Yellow sticky traps (whitefly/aphid) & blue traps (thrips) + Potassium insecticidal soap + Neem oil.'),
      safeControlAction: pick(lang, 'رش الوجه السفلي للأوراق مساءً مع تجنب فترة نشاط النحل.', 'Target leaf undersides at dusk when bees are back in the hive.'),
      preventionRule: pick(lang, 'نظف الأعشاب الضارة حول الحقل (حاضنات الفيروس) وازرع حواجز ذرة/زهور جاذبة للدعسوقة المفترسة.', 'Eliminate bordering weeds hosting TYLCV virus and encourage ladybugs & lacewings.'),
    },
    {
      id: 'palm_weevil_olive_fly',
      symptomTag: 'tunnels_borer',
      cropTargets: pick(lang, 'نخيل التمر، الزيتون، الأشجار المثمرة', 'Date Palm, Olive & Stone Fruits'),
      diseaseName: pick(lang, 'سوسة النخيل الحمراء / ذبابة ثمار الزيتون', 'Red Palm Weevil & Olive Fruit Fly'),
      agentType: pick(lang, 'حشري خطير', 'High-Impact Orchard Pests'),
      visualSigns: pick(lang, 'نشارة خشبية وعصارة بنية مخمرة ذات رائحة كريهة في جذع النخلة وميل القمة؛ أو ثقوب نخر وتساقط مبكر في ثمار الزيتون.', 'Fermenting brown ooze & fibrous frass at palm crown/trunk; or oviposition stings & premature olive drop.'),
      organicBiologicalCure: pick(lang, 'نصب مصائد فرمونية + كايرومون حول المحيط (خارج البستان بنحو 50 م) + طعم الكاولين الأبيض على الزيتون أو البروتين المتحلل الموضعي.', 'Perimeter pheromone traps + Kaolin clay film or spot protein bait traps for Olive Fly.'),
      safeControlAction: pick(lang, 'الإبلاغ السريع لمصالح حماية النباتات عند رصد سوسة النخيل الحمراء وعدم نقل أي فسائل دون فحص.', 'Quarantine offshoots strictly and notify local agricultural extension immediately on Red Palm Weevil signs.'),
      preventionRule: pick(lang, 'تطيين وتغطية جروح التقليم وقلع الكرب فوراً بمعجون نحاسي أو حشري حتى لا تجذب الرائحة السوسة.', 'Seal every fresh palm offshoot/pruning cut immediately with copper/protective paste.'),
    },
    {
      id: 'fusarium_root_rot',
      symptomTag: 'wilt_rot',
      cropTargets: pick(lang, 'الطماطم، البطيخ، الفلفل، الفاصوليا، الفراولة', 'Tomato, Watermelon, Pepper, Beans, Strawberry'),
      diseaseName: pick(lang, 'الذبول الوعائي وأعفان الجذور (Fusarium / Pythium)', 'Fusarium Wilt & Root / Collar Rot'),
      agentType: pick(lang, 'فطريات التربة', 'Soil-Borne Vascular/Root Fungi'),
      visualSigns: pick(lang, 'ذبول النبتة ظهراً رغم رطوبة التربة مع تلون بني داخل أوعية الساق عند قطعها طولياً أو تهرّؤ عنق الجذر.', 'Midday wilting despite moist soil; brown vascular ring inside cut stem or softened dark collar rot.'),
      organicBiologicalCure: pick(lang, 'حقن فطر الترايكوديرما (Trichoderma harzianum) وبكتيريا Bacillus subtilis في شبكة التنقيط + خفض رطوبة الساق.', 'Drip-apply Trichoderma harzianum & Bacillus subtilis bio-fungicides around root crown.'),
      safeControlAction: pick(lang, 'أوقف التسميد الآزوتي والري الغزير فوراً؛ اقتلع النباتات المصابة بشدة بكيس محكم خارج الحقل.', 'Halt excess water & nitrogen immediately; uproot & remove wilted plants in sealed bags.'),
      preventionRule: pick(lang, 'استعمال أصول مطعّمة مقاومة، التعقيم الشمسي للتربة صيفاً (45 يوماً)، والدورة الزراعية 3 سنوات.', 'Use grafted resistant rootstocks, summer soil solarization (45 days), and 3-year crop rotation.'),
    },
    {
      id: 'nematode_galls',
      symptomTag: 'wilt_rot',
      cropTargets: pick(lang, 'الأراضي الرملية: طماطم، خيار، موز، بطيخ', 'Sandy Soils: Tomato, Cucumber, Melon, Citrus'),
      diseaseName: pick(lang, 'نيماتودا تعقّد الجذور (Meloidogyne spp.)', 'Root-Knot Nematodes'),
      agentType: pick(lang, 'ديدان ثعبانية مجهرية بالتربة', 'Microscopic Soil Nematodes'),
      visualSigns: pick(lang, 'تقزّم متبقع في الحقل، ذبول حار، ووجود عُقد/تورمات خرزية متصلة على الجذور عند قلعها (عكس عُقد البقوليات).', 'Patchy stunting + root bead-like galls that do not rub off gently (unlike Rhizobium nodules).'),
      organicBiologicalCure: pick(lang, 'تسميد عضوي بالفيرمي كمبوست + خلاصة ثوم/قرنفل + فطر Paecilomyces lilacinus أو نباتات القطيفة (Marigold) المصيدة.', 'Incorporate aged compost/chitin, garlic extract, Paecilomyces bio-nematicide or intercrop Marigold.'),
      safeControlAction: pick(lang, 'في الإصابات الشديدة تُعالج التربة قبل الغرس ولا تُستعمل منشطات التغذية فوق جذور متعفنة.', 'Apply biological/solarized sanitation pre-plant before setting new seedlings.'),
      preventionRule: pick(lang, 'التشميس الصيفي بملش شفاف فوق تربة مبللة (50°م لـ 6 أسابيع) + استخدام شتلات نظيفة معقمة.', 'Moist soil solarization under clear UV film in summer (6 weeks) + certified clean transplants.'),
    },
    {
      id: 'chlorosis_deficiency',
      symptomTag: 'yellow_chlorosis',
      cropTargets: pick(lang, 'الحوامض، الزيتون، الفراولة، الخضر بالتربة الكلسية', 'Citrus, Orchards, Strawberry, Veg in High-pH Soil'),
      diseaseName: pick(lang, 'اصفرار الأوراق ونقص العناصر (حديد / نيتروجين / مغنيسيوم)', 'Nutrient Chlorosis (Fe, N, Mg Diagnostics)'),
      agentType: pick(lang, 'خلل تغذوي / ملوحة / pH مرتفع', 'Nutritional / Soil pH Lockout'),
      visualSigns: pick(lang, 'اصفرار الأوراق الحديثة مع بقاء العروق خضراء (نقص الحديد) | اصفرار الأوراق المسنّة أولاً (نقص النيتروجين أو المغنيسيوم).', 'Young leaves yellow with green veins = Iron lockout; Old lower leaves yellowing first = Nitrogen or Mg.'),
      organicBiologicalCure: pick(lang, 'لنقص الحديد في الترب الجيرية: شيلات حديد Fe-EDDHA + أحماض هيوميك | للنيتروجين: رش أحماض أمينية السمك FAA 2 مل/ل.', 'High-pH Iron lockout: Fe-EDDHA + humic acid | Nitrogen: Fish Amino Acid (FAA) 2 ml/L | Mg: Epsom salt 3 g/L.'),
      safeControlAction: pick(lang, 'قِس pH التربة وEC المياه قبل إضافة أي سماد غالٍ؛ أحياناً pH المرتفع (>7.8) يحبس السماد الموجود أصلاً.', 'Check soil pH & water EC before buying extra fertilizer; pH >7.8 locks out existing soil Iron/P.'),
      preventionRule: pick(lang, 'حافظ على المادة العضوية والكمبوست الناضج وإضافة الكبريت الزراعي لتعديل قلوية التربة تدريجياً.', 'Enrich soil with mature compost & elemental sulfur to gently buffer alkaline soils.'),
    },
  ];
}

export interface ExtensionProtocol {
  id: string;
  title: string;
  audience: string;
  timing: string;
  steps: string[];
  criticalWarning: string;
}

export function getAgriExtensionProtocols(lang: Language): ExtensionProtocol[] {
  return [
    {
      id: 'soil_water_sampling',
      title: pick(lang, 'بروتوكول أخذ عينات التربة والمياه للتحليل المخبري (خطوة بأولوية)', 'Rapid Soil & Water Lab Sampling Protocol', 'Protocole Prélèvement Sol & Eau pour Analyse', 'Protocolo de Muestreo de Suelo y Agua', 'Boden- & Wasserprobenahme-Protokoll', '土壤与灌溉水实验室取样规范'),
      audience: pick(lang, 'المزارعون والمهندسون قبل الغرس أو عند ضعف النمو', 'Farmers & Agronomists pre-planting'),
      timing: '30 min',
      steps: [
        pick(lang, 'قسّم المزرعة إلى قطع متجانسة (كل قطعة متشابهة اللون والميل لا تتجاوز 5 هكتارات).', 'Divide farm into uniform zones (<5 ha each) by soil color, slope & previous crop.'),
        pick(lang, 'خذ 12–15 عينة فرعية بشكل متعرج (Z أو W) بعمق 0–30 سم للخضروات و0–60 سم للأشجار.', 'Take 12–15 subsamples in W-pattern at 0–30 cm (veg) or 0–60 cm (orchards) removing surface litter.'),
        pick(lang, 'اخلط العينات جيداً في دلو نظيف وخذ 1 كجم متجانساً داخل كيس موثق بالاسم والتاريخ.', 'Mix thoroughly in a clean plastic bucket and submit 1 kg composite sample labeled clearly.'),
        pick(lang, 'للماء: شغّل البئر 15 دقيقة أولاً ثم املأ قارورة زجاجية/بلاستيكية نظيفة دون فقاعات لقياس EC وpH والملوحة.', 'Water: purge well 15 min first, rinse clean bottle 3×, fill completely to measure EC, pH & SAR.'),
      ],
      criticalWarning: pick(lang, 'لا تجمع العينات بعد التسميد مباشرة (انتظر 30 يوماً) ولا تستعمل أكياس أسمدة قديمة ملوثة.', 'Never sample within 30 days after fertilizing and never reuse old fertilizer bags for soil samples.'),
    },
    {
      id: 'emergency_climate_triage',
      title: pick(lang, 'خطة الطوارئ الإرشادية السريعة: موجات الحر، الرياح القوية، والصقيع', 'Emergency Heatwave, Gale Wind & Frost Field Triage', 'Protocole d’Urgence : Canicule, Vent & Gel', 'Protocolo de Emergencia Climática', 'Klima-Notfallhilfe (Hitze, Sturm, Frost)', '极端高温、大风与霜冻快速应急指南'),
      audience: pick(lang, 'التدخل العاجل للمحاصيل والمزارع الحساسة', 'Urgent Field & Greenhouse Intervention'),
      timing: pick(lang, 'فوري (قبل 24–48 ساعة)', 'Immediate (24–48h pre-event)'),
      steps: [
        pick(lang, 'قبل الصقيع (<2°م): اروِ التربة رية خفيفة لتخزين الحرارة، شغّل الرش تحت الأشجار فجراً، وأشعل التدفئة الآمنة خارج البيوت دون غازات.', 'Before frost (<2°C): wet soil lightly for thermal mass; clear weed cover under trees so bare soil radiates stored heat.'),
        pick(lang, 'أثناء موجات الحر (>36°م): انقل السقي ليلاً، انشر شبك التظليل أو رش طين الكاولين الأبيض على الثمار والبيوت.', 'During heatwave (>36°C): shift drip to night hours; deploy shade net or spray whitewash/kaolin shield.'),
        pick(lang, 'قبل الرياح العاتية (>50 كم/س): أحكم إغلاق جميع أبواب ونوافذ البيوت المحمية، ثبّت شدادات الأشجار الشابة.', 'Before windstorms (>50 km/h): seal all greenhouse roll-ups tightly and inspect tree stakes & guys.'),
      ],
      criticalWarning: pick(lang, 'لا تفتح مداخن أو سخانات غير معزولة داخل بيوت بلاستيكية مغلقة تفادياً للاختناق وتسمم المحصول بالإيثيلين.', 'Never burn unvented fuel indoors inside sealed greenhouses (CO toxicity & ethylene flower drop).'),
    },
    {
      id: 'extension_project_audit',
      title: pick(lang, 'مسار التوجيه الفني لتأسيس مشروع فلاحي أو حيواني ناجح', 'Rapid Feasibility & Advisory Checklist for New Agri Projects', 'Audit Rapide Lancement Projet Agricole', 'Guía Rápida para Nuevos Proyectos Agrícolas', 'Checkliste für neue Agrarprojekte', '新建农牧业项目快速技术评估流程'),
      audience: pick(lang, 'المستثمرون الشباب والتعاونيات ومهندسو الإرشاد', 'New Producers, Cooperatives & Extensionists'),
      timing: '4-Step Audit',
      steps: [
        pick(lang, '1. التحقق من الموارد (الماء أولاً): قِس الصبيب باللتر/ثانية والملوحة (EC) قبل اختيار نوع الزراعة أو الأسماك.', '1. Audit water volume (L/s) & salinity (EC) BEFORE choosing crops or aquaculture species.'),
        pick(lang, '2. حساب الميزان الغذائي والطاقة: استعمل الحاسبات داخل التطبيق لتقدير حاجة القطيع للعلف أو الطاقة الشمسية للضخ.', '2. Size feed, water & pumping kW inside the app calculators before purchasing animals or hardware.'),
        pick(lang, '3. الأمن الحيوي والحوضي: صمم مدخلاً واحداً مع حوض تطهير (Footbath)، وعزل مخزن الأعلاف عن الرطوبة والقوارض.', '3. Plan biosecurity: single-gate footbath, rodent-proof feed storage, and 21-day quarantine pen.'),
        pick(lang, '4. التسويق والتثمين الدائري: ادمج مخلفات المشروع (سماد عضوي/جبن/تجفيف/مبيعات منتظمة) لتأمين هامش ربح مستقر.', '4. Close the circular loop: convert by-products (compost, whey, solar drying, biogas) into second income.'),
      ],
      criticalWarning: pick(lang, 'لا تبدأ بطاقة قصوى 100% في أول موسم؛ ابدأ بـ 25–30% لاختبار السوق وضبط الكفاءة الفنية.', 'Avoid scaling 100% on Day 1; pilot at 25–30% capacity to master biosecurity and buyer off-take.'),
    },
  ];
}
