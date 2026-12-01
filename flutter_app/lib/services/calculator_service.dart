import '../models/feed_models.dart';
import '../data/translations.dart';

class FeedingScheduleResult {
  final int feedingFrequency;
  final List<String> feedingTimes;

  const FeedingScheduleResult({
    required this.feedingFrequency,
    required this.feedingTimes,
  });
}

FeedingScheduleResult getFeedingSchedule(Species species, AppLanguage lang) {
  List<String> pick(List<String> ar, List<String> en, List<String> fr, List<String> es, List<String> de, List<String> zh) {
    switch (lang) {
      case AppLanguage.ar:
        return ar;
      case AppLanguage.en:
        return en;
      case AppLanguage.fr:
        return fr;
      case AppLanguage.es:
        return es;
      case AppLanguage.de:
        return de;
      case AppLanguage.zh:
        return zh;
    }
  }

  if (species.id == 'honeybee') {
    return FeedingScheduleResult(
      feedingFrequency: 1,
      feedingTimes: pick(
        ['المساء قبل الغروب (17:30 - منعاً للسرقة بين الخلايا)'],
        ['Late Afternoon / Sunset (5:30 PM - prevents robbing)'],
        ['Fin d\'après-midi (17:30 - évite le pillage)'],
        ['Tarde / Puesta de sol (17:30 - evita el pillaje)'],
        ['Spätnachmittag vor Sonnenuntergang (17:30 - Räuberei vorbeugen)'],
        ['傍晚日落前 (17:30 - 避免盗蜂发生)'],
      ),
    );
  }

  if (species.id == 'spirulina') {
    return FeedingScheduleResult(
      feedingFrequency: 2,
      feedingTimes: pick(
        ['الصباح الباكر: حصاد 25-30% على شاش 35µm وتعويض الأملاح pH 9.8 (07:30)', 'بعد الظهيرة: فحص حرارة 30-35°م ودوران البدالات (15:00)'],
        ['Early Morning 25–30% Harvest (35 µm) & Nutrient Replenishment (7:30 AM)', 'Afternoon Temp (30–35°C), pH (9.5–10.5) & Flow Check (3:00 PM)'],
        ['Tôt le matin : Récolte 25-30% (35 µm) & sels Zarrouk (07:30)', 'Après-midi : Contrôle 30-35°C, pH 9,5-10,5 & agitation (15:00)'],
        ['Mañana temprano: Cosecha 25-30% (35 µm) y reposición de sales (07:30)', 'Tarde: Control 30-35°C, pH 9.5-10.5 y agitación (15:00)'],
        ['Frühmorgens: 25-30% Ernte (35 µm) & Nährsalze (07:30)', 'Nachmittags: 30-35°C, pH 9,5-10,5 & Strömung (15:00)'],
        ['清晨：35µm网筛采收25-30%并补盐 (07:30)', '午后：检测30-35°C、pH 9.5-10.5及推水轮循环 (15:00)'],
      ),
    );
  }

  if (species.id == 'mariculture') {
    return FeedingScheduleResult(
      feedingFrequency: 2,
      feedingTimes: pick(
        ['الصباح: فحص الملوحة 20-40 ppt والتيار المائي وتدفق N-P (07:00)', 'المساء: تقييم امتصاص المغذيات IMTA وتنظيف الطحالب العالقة (17:30)'],
        ['Morning Salinity (20–40 ppt) & Water Circulation Check (7:00 AM)', 'Evening IMTA Nutrient Uptake & Epiphyte Inspection (5:30 PM)'],
        ['Matin : Contrôle salinité (20-40 ppt) & brassage (07:00)', 'Soir : Suivi absorption N-P en IMTA & nettoyage (17:30)'],
        ['Mañana: Control de salinidad (20-40 ppt) y flujo marino (07:00)', 'Tarde: Absorción IMTA y limpieza de epífitos (17:30)'],
        ['Morgens: Salinität (20-40 ppt) & Strömungskontrolle (07:00)', 'Abends: IMTA-Nährstoffaufnahme & Check (17:30)'],
        ['清晨：盐度(20-40 ppt)与换水监测 (07:00)', '傍晚：IMTA氮磷吸收监测与杂藻清理 (17:30)'],
      ),
    );
  }

  if (species.category == AnimalCategory.aquatic) {
    if (species.id == 'seabass') {
      return FeedingScheduleResult(
        feedingFrequency: 2,
        feedingTimes: pick(
          ['الصباح (7:00)', 'المساء (17:00)'],
          ['Morning (7:00 AM)', 'Evening (5:00 PM)'],
          ['Matin (07:00)', 'Soir (17:00)'],
          ['Mañana (07:00)', 'Tarde (17:00)'],
          ['Morgens (07:00)', 'Abends (17:00)'],
          ['早晨 (07:00)', '傍晚 (17:00)'],
        ),
      );
    }
    return FeedingScheduleResult(
      feedingFrequency: 3,
      feedingTimes: pick(
        ['الصباح (7:00)', 'الظهيرة (12:00)', 'المساء (17:00)'],
        ['Morning (7:00 AM)', 'Noon (12:00 PM)', 'Evening (5:00 PM)'],
        ['Matin (07:00)', 'Midi (12:00)', 'Soir (17:00)'],
        ['Mañana (07:00)', 'Mediodía (12:00)', 'Tarde (17:00)'],
        ['Morgens (07:00)', 'Mittags (12:00)', 'Abends (17:00)'],
        ['早晨 (07:00)', '中午 (12:00)', '傍晚 (17:00)'],
      ),
    );
  }

  if (species.id == 'broiler') {
    return FeedingScheduleResult(
      feedingFrequency: 4,
      feedingTimes: pick(
        ['الصباح (6:00)', 'الظهيرة (11:00)', 'العصر (15:00)', 'المساء (19:00)'],
        ['Morning (6:00 AM)', 'Midday (11:00 AM)', 'Afternoon (3:00 PM)', 'Evening (7:00 PM)'],
        ['Matin (06:00)', 'Midi (11:00)', 'Après-midi (15:00)', 'Soir (19:00)'],
        ['Mañana (06:00)', 'Mediodía (11:00)', 'Tarde (15:00)', 'Noche (19:00)'],
        ['Morgens (06:00)', 'Vormittags (11:00)', 'Nachmittags (15:00)', 'Abends (19:00)'],
        ['清晨 (06:00)', '上午 (11:00)', '下午 (15:00)', '傍晚 (19:00)'],
      ),
    );
  }

  if (species.id == 'swine' || species.id == 'dairy_cow' || species.id == 'dairy_goat') {
    return FeedingScheduleResult(
      feedingFrequency: 3,
      feedingTimes: pick(
        ['الصباح (6:00)', 'الظهيرة (12:30)', 'المساء (18:00)'],
        ['Morning (6:00 AM)', 'Midday (12:30 PM)', 'Evening (6:00 PM)'],
        ['Matin (06:00)', 'Midi (12:30)', 'Soir (18:00)'],
        ['Mañana (06:00)', 'Mediodía (12:30)', 'Tarde (18:00)'],
        ['Morgens (06:00)', 'Mittags (12:30)', 'Abends (18:00)'],
        ['早晨 (06:00)', '中午 (12:30)', '傍晚 (18:00)'],
      ),
    );
  }

  if (species.id == 'mushroom') {
    return FeedingScheduleResult(
      feedingFrequency: 3,
      feedingTimes: pick(
        ['الصباح: ترطيب وتهوية (07:00)', 'الظهيرة: فحص رطوبة 85-92% وCO₂ (13:00)', 'المساء: رذاذ مائي ناعم (19:00)'],
        ['Morning Misting & Fresh Air (7:00 AM)', 'Midday 85-92% RH & CO₂ Check (1:00 PM)', 'Evening Mist & Cycle Check (7:00 PM)'],
        ['Matin : Brumisation & Aération (07:00)', 'Midi : Contrôle HR 85-92% & CO₂ (13:00)', 'Soir : Brouillard fin (19:00)'],
        ['Mañana: Nebulización y Aire (07:00)', 'Mediodía: Control HR 85-92% y CO₂ (13:00)', 'Tarde: Riego fino (19:00)'],
        ['Morgens: Sprühnebel & Frischluft (07:00)', 'Mittags: 85-92% LF & CO₂ (13:00)', 'Abends: Feinbefeuchtung (19:00)'],
        ['清晨：喷雾换气 (07:00)', '午间：85-92%湿度与CO₂检测 (13:00)', '傍晚：微雾巡检 (19:00)'],
      ),
    );
  }

  if (species.id == 'hydroponics') {
    return FeedingScheduleResult(
      feedingFrequency: 3,
      feedingTimes: pick(
        ['الصباح: فحص pH (5.5-6.2) وEC (1.5-2.5) (07:00)', 'الظهيرة: دورة ري/رذاذ قصيرة وتهوية (13:00)', 'المساء: الأكسجين الذائب (>6.5 ملغ/ل) والتصريف (19:00)'],
        ['Morning pH (5.5–6.2), EC (1.5–2.5 mS/cm) & Mist Cycle (7:00 AM)', 'Midday Irrigation Pulse & Airflow (1:00 PM)', 'Evening Dissolved Oxygen (>6.5 mg/L) & Drain (7:00 PM)'],
        ['Matin : Contrôle pH (5,5-6,2) & EC (07:00)', 'Midi : Impulsion & ventilation (13:00)', 'Soir : O₂ (>6,5 mg/L) & drainage (19:00)'],
        ['Mañana: Control pH (5.5-6.2) y CE (07:00)', 'Mediodía: Pulso de riego (13:00)', 'Tarde: O₂ (>6.5 mg/L) y drenaje (19:00)'],
        ['Morgens: pH (5,5-6,2) & EC prüfen (07:00)', 'Mittags: Bewässerungsimpuls (13:00)', 'Abends: Sauerstoff (>6,5 mg/L) (19:00)'],
        ['清晨：检测pH与EC (07:00)', '午间：短脉冲补液通风 (13:00)', '傍晚：溶氧与回水检查 (19:00)'],
      ),
    );
  }

  if (species.id == 'snail') {
    return FeedingScheduleResult(
      feedingFrequency: 1,
      feedingTimes: pick(
        ['المساء عند الغروب: توزيع العلف الكلسي + ترطيب 75-85% RH (18:30)'],
        ['Sunset Feeding & Misting to 75–85% RH (6:30 PM — Nocturnal peak)'],
        ['Crépuscule : Farine calcique + brumisation 75-85% HR (18:30)'],
        ['Atardecer: Pienso cálcico + nebulización 75-85% HR (18:30)'],
        ['Sonnenuntergang: Kalkfutter & Befeuchtung 75-85% LF (18:30)'],
        ['傍晚投喂高钙粉料并保湿 75-85% RH (18:30)'],
      ),
    );
  }

  if (species.id == 'bsf_insects') {
    return FeedingScheduleResult(
      feedingFrequency: 2,
      feedingTimes: pick(
        ['الصباح: توزيع ركيزة رطبة 65% وفحص التهوية (08:00)', 'المساء: فحص الحرارة (27-30°م) ومنع السوائل الزائدة (18:00)'],
        ['Morning 65%-Moisture Substrate Feeding & Airflow (8:00 AM)', 'Evening Temp (27–30°C) & Moisture Check (6:00 PM)'],
        ['Matin : Substrat 65% & aération (08:00)', 'Soir : Contrôle thermique 27-30°C (18:00)'],
        ['Mañana: Sustrato al 65% y aireación (08:00)', 'Tarde: Control 27-30°C y drenaje (18:00)'],
        ['Morgens: Substrat bei 65% Feuchte (08:00)', 'Abends: Temperaturcheck 27-30°C (18:00)'],
        ['上午：投喂65%湿底物并通风 (08:00)', '傍晚：核查温度 27-30°C (18:00)'],
      ),
    );
  }

  if (species.id == 'vermicompost') {
    return FeedingScheduleResult(
      feedingFrequency: 1,
      feedingTimes: pick(
        ['المساء: إضافة دفعة رقيقة (بعد استهلاك 80%) وترطيب 75% (18:00)'],
        ['Evening Thin-Layer Organic Feeding (after 80% consumed) & 75% Misting (6:00 PM)'],
        ['Soir : Apport en couche mince (après 80% consommé) & 75% humidité (18:00)'],
        ['Tarde: Capa fina tras 80% de consumo y riego al 75% (18:00)'],
        ['Abends: Dünne Schicht (nach 80% Verzehr) & 75% Feuchte (18:00)'],
        ['傍晚：待消化80%后薄层投喂并维持75%湿度 (18:00)'],
      ),
    );
  }

  if (species.id == 'azolla' || species.id == 'alfalfa' || species.id == 'fruit_trees') {
    return FeedingScheduleResult(
      feedingFrequency: 2,
      feedingTimes: pick(
        ['الصباح الباكر: الري / التسميد / الحصاد الدوري (06:30)', 'المساء: فحص النمو والمغذيات ومراقبة الآفات (18:00)'],
        ['Early Morning Irrigation / Fertigation / Harvest (6:30 AM)', 'Evening Nutrient & Health Check (6:00 PM)'],
        ['Tôt le matin : Irrigation / Récolte / Fertigation (06:30)', 'Soir : Contrôle nutritif & sanitaire (18:00)'],
        ['Mañana temprano: Riego / Fertirrigación / Cosecha (06:30)', 'Tarde: Revisión nutricional y sanitaria (18:00)'],
        ['Frühmorgens: Bewässerung / Düngung / Ernte (06:30)', 'Abends: Nährstoff- & Bestandskontrolle (18:00)'],
        ['清晨：水肥管理 / 采收作业 (06:30)', '傍晚：营养与病虫害巡检 (18:00)'],
      ),
    );
  }

  return FeedingScheduleResult(
    feedingFrequency: 2,
    feedingTimes: pick(
      ['الصباح (7:00)', 'المساء (17:00)'],
      ['Morning (7:00 AM)', 'Evening (5:00 PM)'],
      ['Matin (07:00)', 'Soir (17:00)'],
      ['Mañana (07:00)', 'Tarde (17:00)'],
      ['Morgens (07:00)', 'Abends (17:00)'],
      ['早晨 (07:00)', '傍晚 (17:00)'],
    ),
  );
}

CalculationResult? calculateFeed({
  required Species species,
  required FeedType feedType,
  required CalculationInput input,
  AppLanguage lang = AppLanguage.ar,
}) {
  final weight = double.tryParse(normalizeDigits(input.weight));
  final count = int.tryParse(normalizeDigits(input.count)) ?? 1;
  final rawCustomFcr = normalizeDigits(input.customFcr);
  final fcr = (input.useCustomFcr && rawCustomFcr.isNotEmpty)
      ? (double.tryParse(rawCustomFcr) ?? species.defaultFcr)
      : species.defaultFcr;

  if (weight == null || weight <= 0 || fcr <= 0) {
    return null;
  }

  final dailyFeedPerUnit = weight * species.feedingRate;
  final dailyFeedTotal = dailyFeedPerUnit * count;
  final totalFeedNeeded = weight * fcr;
  final dailyProtein = dailyFeedTotal * (feedType.protein / 100.0);

  final dailyFeedTotalKg = input.weightUnit == WeightUnit.lb
      ? dailyFeedTotal * 0.45359237
      : dailyFeedTotal;
  final dailyEnergy = dailyFeedTotalKg * (feedType.energy / 1000.0);
  final feedConversionEfficiency = (1.0 / fcr) * 100.0;

  final schedule = getFeedingSchedule(species, lang);
  final feedPerMealTotal = dailyFeedTotal / schedule.feedingFrequency;
  final feedPerMealPerUnit = dailyFeedPerUnit / schedule.feedingFrequency;

  double? dailyCost;
  double? monthlyCost;
  final costKg = double.tryParse(normalizeDigits(input.costPerKg));
  if (costKg != null && costKg > 0) {
    dailyCost = (dailyFeedTotal * costKg * 100).round() / 100.0;
    monthlyCost = (dailyCost * 30 * 100).round() / 100.0;
  }

  double round3(double v) => (v * 1000).round() / 1000.0;
  double round2(double v) => (v * 100).round() / 100.0;

  return CalculationResult(
    dailyFeedPerUnit: round3(dailyFeedPerUnit),
    dailyFeedTotal: round3(dailyFeedTotal),
    totalFeedNeeded: round3(totalFeedNeeded),
    fcr: round2(fcr),
    dailyProtein: round3(dailyProtein),
    dailyEnergy: round2(dailyEnergy),
    feedConversionEfficiency: round2(feedConversionEfficiency),
    feedingFrequency: schedule.feedingFrequency,
    feedingTimes: schedule.feedingTimes,
    feedPerMealTotal: round3(feedPerMealTotal),
    feedPerMealPerUnit: round3(feedPerMealPerUnit),
    dailyCost: dailyCost,
    monthlyCost: monthlyCost,
  );
}

SolarPumpCalculationResult? calculateSolarPump({
  required double waterQ,
  required double totalHead,
  required double panelWatt,
  required double peakSunHours,
  required PumpMotorType pumpType,
  required SolarPanelType panelType,
  required InverterType inverterType,
  required GridStatus gridStatus,
  required QualityTier qualityTier,
  required AppLanguage lang,
}) {
  if (waterQ <= 0 || totalHead <= 0 || panelWatt <= 0 || peakSunHours <= 0) {
    return null;
  }

  double pumpEfficiency = 0.52;
  double pvOversizeRatio = 1.35;

  if (pumpType == PumpMotorType.dcBldc) {
    pumpEfficiency = 0.78;
    pvOversizeRatio = 1.15;
  } else if (pumpType == PumpMotorType.ac1Phase) {
    pumpEfficiency = 0.46;
    pvOversizeRatio = 1.45;
  }

  final pumpPowerKw = (waterQ * totalHead) / (367.0 * peakSunHours * pumpEfficiency);
  final pumpPowerHp = pumpPowerKw * 1.34102;

  double panelDeratingFactor = 1.0;
  double tempDeratingPercent = 7.5;

  if (panelType == SolarPanelType.polyBlue) {
    panelDeratingFactor = 1.15;
    tempDeratingPercent = 16.0;
  } else if (panelType == SolarPanelType.topconN) {
    panelDeratingFactor = 0.94;
    tempDeratingPercent = 5.0;
  }

  final totalPvWatts = pumpPowerKw * 1000.0 * pvOversizeRatio * panelDeratingFactor;
  final totalPvKw = totalPvWatts / 1000.0;

  var panelCount = (totalPvWatts / panelWatt).ceil();
  late String stringConfig;

  if (pumpType == PumpMotorType.ac3Phase) {
    if (panelCount <= 18) {
      if (panelCount % 2 != 0) panelCount++;
      stringConfig = lang == AppLanguage.ar
          ? 'مصفوفة مفردة: $panelCount لوح على التوالي لتأمين جهد MPPT (~${(panelCount * 42).round()}V)'
          : 'Single String: $panelCount panels in series for optimal MPPT (~${(panelCount * 42).round()}V)';
    } else {
      const strings = 2;
      var perString = (panelCount / strings).ceil();
      if (perString % 2 != 0) perString++;
      panelCount = perString * strings;
      stringConfig = lang == AppLanguage.ar
          ? 'مصفوفتان متوازيتان: كل مصفوفة تضم $perString لوح على التوالي (إجمالي $panelCount لوح)'
          : '2 Parallel Strings: $perString panels per string in series (Total $panelCount panels)';
    }
  } else if (pumpType == PumpMotorType.ac1Phase) {
    if (panelCount % 2 != 0) panelCount++;
    stringConfig = lang == AppLanguage.ar
        ? 'مصفوفة $panelCount لوح (توصيل هجين توالي/توازي حسب جهد VFD 220V)'
        : 'Array of $panelCount panels matched to 220V single-phase VFD MPPT window';
  } else {
    if (panelCount % 2 != 0) panelCount++;
    stringConfig = lang == AppLanguage.ar
        ? 'توصيل منخفض الجهد DC: $panelCount لوح متوافقة مباشرة مع محكم DC MPPT'
        : '$panelCount panels directly configured for the DC MPPT controller voltage';
  }

  double inverterMultiplier = 1.25;
  if (inverterType == InverterType.hybrid) {
    inverterMultiplier = 1.30;
  } else if (inverterType == InverterType.dcMppt) {
    inverterMultiplier = 1.15;
  }

  final inverterKw = double.parse((pumpPowerKw * inverterMultiplier).toStringAsFixed(1));
  final recommendedInverterHp = double.parse((pumpPowerHp * inverterMultiplier).toStringAsFixed(1));
  final int? backupGeneratorKva =
      inverterType == InverterType.hybrid ? ((pumpPowerKw * 1.55) / 0.8).ceil() : null;

  final hourlyFlow = waterQ / peakSunHours;
  final dailyHydraulicEnergy = (waterQ * totalHead) / (367.0 * pumpEfficiency);

  return SolarPumpCalculationResult(
    waterQ: waterQ,
    totalHead: totalHead,
    peakSunHours: peakSunHours,
    pumpEfficiency: pumpEfficiency,
    pumpPowerKw: pumpPowerKw,
    pumpPowerHp: pumpPowerHp,
    totalPvWatts: totalPvWatts,
    totalPvKw: totalPvKw,
    panelWatt: panelWatt,
    panelCount: panelCount,
    inverterKw: inverterKw,
    hourlyFlow: hourlyFlow,
    dailyHydraulicEnergy: dailyHydraulicEnergy,
    recommendedInverterHp: recommendedInverterHp,
    pumpType: pumpType,
    panelType: panelType,
    inverterType: inverterType,
    stringConfig: stringConfig,
    backupGeneratorKva: backupGeneratorKva,
    tempDeratingPercent: tempDeratingPercent,
    gridStatus: gridStatus,
    qualityTier: qualityTier,
  );
}
