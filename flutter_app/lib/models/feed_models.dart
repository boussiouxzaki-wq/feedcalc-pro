enum AnimalCategory { land, aquatic, specialty, crops }

enum AppLanguage { ar, en, fr, es, de, zh }

enum WeightUnit { kg, lb }

enum PumpMotorType { ac3Phase, dcBldc, ac1Phase }

enum SolarPanelType { monoBlack, polyBlue, topconN }

enum InverterType { solarVfd, hybrid, dcMppt }

enum GridStatus { yes, no }

enum QualityTier { economic, premium }

class CurrencyConfig {
  final String code;
  final String symbol;
  final String name;

  const CurrencyConfig({
    required this.code,
    required this.symbol,
    required this.name,
  });
}

class FeedType {
  final String id;
  final String nameAr;
  final String nameEn;
  final String nameFr;
  final String nameEs;
  final String nameZh;
  final String nameDe;
  final String descriptionAr;
  final String descriptionEn;
  final String descriptionFr;
  final String descriptionEs;
  final String descriptionZh;
  final String descriptionDe;
  final double protein;
  final double energy;
  final double fiber;
  final double moisture;
  final double ash;
  final double? fat;
  final bool isCustom;

  const FeedType({
    required this.id,
    required this.nameAr,
    required this.nameEn,
    required this.nameFr,
    required this.nameEs,
    required this.nameZh,
    required this.nameDe,
    required this.descriptionAr,
    required this.descriptionEn,
    required this.descriptionFr,
    required this.descriptionEs,
    required this.descriptionZh,
    required this.descriptionDe,
    required this.protein,
    required this.energy,
    required this.fiber,
    required this.moisture,
    required this.ash,
    this.fat,
    this.isCustom = false,
  });

  String localizedName(AppLanguage lang) {
    switch (lang) {
      case AppLanguage.ar:
        return nameAr;
      case AppLanguage.en:
        return nameEn;
      case AppLanguage.fr:
        return nameFr;
      case AppLanguage.es:
        return nameEs;
      case AppLanguage.zh:
        return nameZh;
      case AppLanguage.de:
        return nameDe;
    }
  }

  String localizedDescription(AppLanguage lang) {
    switch (lang) {
      case AppLanguage.ar:
        return descriptionAr;
      case AppLanguage.en:
        return descriptionEn;
      case AppLanguage.fr:
        return descriptionFr;
      case AppLanguage.es:
        return descriptionEs;
      case AppLanguage.zh:
        return descriptionZh;
      case AppLanguage.de:
        return descriptionDe;
    }
  }

  FeedType copyWith({
    String? nameAr,
    String? nameEn,
    String? nameFr,
    String? nameEs,
    String? nameZh,
    String? nameDe,
    double? protein,
    double? energy,
    double? fiber,
    double? moisture,
    double? ash,
    double? fat,
    bool? isCustom,
  }) {
    return FeedType(
      id: id,
      nameAr: nameAr ?? this.nameAr,
      nameEn: nameEn ?? this.nameEn,
      nameFr: nameFr ?? this.nameFr,
      nameEs: nameEs ?? this.nameEs,
      nameZh: nameZh ?? this.nameZh,
      nameDe: nameDe ?? this.nameDe,
      descriptionAr: descriptionAr,
      descriptionEn: descriptionEn,
      descriptionFr: descriptionFr,
      descriptionEs: descriptionEs,
      descriptionZh: descriptionZh,
      descriptionDe: descriptionDe,
      protein: protein ?? this.protein,
      energy: energy ?? this.energy,
      fiber: fiber ?? this.fiber,
      moisture: moisture ?? this.moisture,
      ash: ash ?? this.ash,
      fat: fat ?? this.fat,
      isCustom: isCustom ?? this.isCustom,
    );
  }
}

class Species {
  final String id;
  final String nameAr;
  final String nameEn;
  final String nameFr;
  final String nameEs;
  final String nameZh;
  final String nameDe;
  final String iconKey;
  final String unitAr;
  final String unitEn;
  final String unitFr;
  final String unitEs;
  final String unitZh;
  final String unitDe;
  final AnimalCategory category;
  final String descriptionAr;
  final String descriptionEn;
  final String descriptionFr;
  final String descriptionEs;
  final String descriptionZh;
  final String descriptionDe;
  final double defaultFcr;
  final double feedingRate;
  final double proteinMin;
  final double proteinMax;

  const Species({
    required this.id,
    required this.nameAr,
    required this.nameEn,
    required this.nameFr,
    required this.nameEs,
    required this.nameZh,
    required this.nameDe,
    required this.iconKey,
    required this.unitAr,
    required this.unitEn,
    required this.unitFr,
    required this.unitEs,
    required this.unitZh,
    required this.unitDe,
    required this.category,
    required this.descriptionAr,
    required this.descriptionEn,
    required this.descriptionFr,
    required this.descriptionEs,
    required this.descriptionZh,
    required this.descriptionDe,
    required this.defaultFcr,
    required this.feedingRate,
    required this.proteinMin,
    required this.proteinMax,
  });

  String localizedName(AppLanguage lang) {
    switch (lang) {
      case AppLanguage.ar:
        return nameAr;
      case AppLanguage.en:
        return nameEn;
      case AppLanguage.fr:
        return nameFr;
      case AppLanguage.es:
        return nameEs;
      case AppLanguage.zh:
        return nameZh;
      case AppLanguage.de:
        return nameDe;
    }
  }

  String localizedUnit(AppLanguage lang) {
    switch (lang) {
      case AppLanguage.ar:
        return unitAr;
      case AppLanguage.en:
        return unitEn;
      case AppLanguage.fr:
        return unitFr;
      case AppLanguage.es:
        return unitEs;
      case AppLanguage.zh:
        return unitZh;
      case AppLanguage.de:
        return unitDe;
    }
  }

  String localizedDescription(AppLanguage lang) {
    switch (lang) {
      case AppLanguage.ar:
        return descriptionAr;
      case AppLanguage.en:
        return descriptionEn;
      case AppLanguage.fr:
        return descriptionFr;
      case AppLanguage.es:
        return descriptionEs;
      case AppLanguage.zh:
        return descriptionZh;
      case AppLanguage.de:
        return descriptionDe;
    }
  }
}

class BreedingSchedule {
  final String cycleAr;
  final String cycleEn;
  final String cycleFr;
  final String cycleEs;
  final String cycleZh;
  final String cycleDe;
  final String optimalTimeAr;
  final String optimalTimeEn;
  final String optimalTimeFr;
  final String optimalTimeEs;
  final String optimalTimeZh;
  final String optimalTimeDe;
  final String gestationAr;
  final String gestationEn;
  final String gestationFr;
  final String gestationEs;
  final String gestationZh;
  final String gestationDe;
  final String signsAr;
  final String signsEn;
  final String signsFr;
  final String signsEs;
  final String signsZh;
  final String signsDe;
  final String adviceAr;
  final String adviceEn;
  final String adviceFr;
  final String adviceEs;
  final String adviceZh;
  final String adviceDe;

  const BreedingSchedule({
    required this.cycleAr,
    required this.cycleEn,
    required this.cycleFr,
    required this.cycleEs,
    required this.cycleZh,
    required this.cycleDe,
    required this.optimalTimeAr,
    required this.optimalTimeEn,
    required this.optimalTimeFr,
    required this.optimalTimeEs,
    required this.optimalTimeZh,
    required this.optimalTimeDe,
    required this.gestationAr,
    required this.gestationEn,
    required this.gestationFr,
    required this.gestationEs,
    required this.gestationZh,
    required this.gestationDe,
    required this.signsAr,
    required this.signsEn,
    required this.signsFr,
    required this.signsEs,
    required this.signsZh,
    required this.signsDe,
    required this.adviceAr,
    required this.adviceEn,
    required this.adviceFr,
    required this.adviceEs,
    required this.adviceZh,
    required this.adviceDe,
  });

  String cycle(AppLanguage l) => _pick(l, cycleAr, cycleEn, cycleFr, cycleEs, cycleZh, cycleDe);
  String optimalTime(AppLanguage l) => _pick(l, optimalTimeAr, optimalTimeEn, optimalTimeFr, optimalTimeEs, optimalTimeZh, optimalTimeDe);
  String gestation(AppLanguage l) => _pick(l, gestationAr, gestationEn, gestationFr, gestationEs, gestationZh, gestationDe);
  String signs(AppLanguage l) => _pick(l, signsAr, signsEn, signsFr, signsEs, signsZh, signsDe);
  String advice(AppLanguage l) => _pick(l, adviceAr, adviceEn, adviceFr, adviceEs, adviceZh, adviceDe);

  static String _pick(AppLanguage l, String ar, String en, String fr, String es, String zh, String de) {
    switch (l) {
      case AppLanguage.ar:
        return ar;
      case AppLanguage.en:
        return en;
      case AppLanguage.fr:
        return fr;
      case AppLanguage.es:
        return es;
      case AppLanguage.zh:
        return zh;
      case AppLanguage.de:
        return de;
    }
  }
}

class QuickPreset {
  final String id;
  final String nameAr;
  final String nameEn;
  final String nameFr;
  final String nameEs;
  final String nameZh;
  final String nameDe;
  final String speciesId;
  final String age;
  final String weight;
  final String count;
  final String feedTypeId;

  const QuickPreset({
    required this.id,
    required this.nameAr,
    required this.nameEn,
    required this.nameFr,
    required this.nameEs,
    required this.nameZh,
    required this.nameDe,
    required this.speciesId,
    required this.age,
    required this.weight,
    required this.count,
    required this.feedTypeId,
  });

  String localizedName(AppLanguage lang) {
    switch (lang) {
      case AppLanguage.ar:
        return nameAr;
      case AppLanguage.en:
        return nameEn;
      case AppLanguage.fr:
        return nameFr;
      case AppLanguage.es:
        return nameEs;
      case AppLanguage.zh:
        return nameZh;
      case AppLanguage.de:
        return nameDe;
    }
  }
}

class CalculationInput {
  final String speciesId;
  final String age;
  final String weight;
  final String count;
  final String feedTypeId;
  final String customFcr;
  final bool useCustomFcr;
  final String costPerKg;
  final String currency;
  final WeightUnit weightUnit;
  final bool isCustomFeed;
  final String customFeedName;
  final String customProtein;
  final String customEnergy;
  final String customFiber;
  final String customFat;
  final String customMoisture;
  final String customAsh;

  const CalculationInput({
    required this.speciesId,
    required this.age,
    required this.weight,
    required this.count,
    required this.feedTypeId,
    required this.customFcr,
    required this.useCustomFcr,
    required this.costPerKg,
    required this.currency,
    required this.weightUnit,
    required this.isCustomFeed,
    required this.customFeedName,
    required this.customProtein,
    required this.customEnergy,
    required this.customFiber,
    required this.customFat,
    required this.customMoisture,
    required this.customAsh,
  });

  CalculationInput copyWith({
    String? speciesId,
    String? age,
    String? weight,
    String? count,
    String? feedTypeId,
    String? customFcr,
    bool? useCustomFcr,
    String? costPerKg,
    String? currency,
    WeightUnit? weightUnit,
    bool? isCustomFeed,
    String? customFeedName,
    String? customProtein,
    String? customEnergy,
    String? customFiber,
    String? customFat,
    String? customMoisture,
    String? customAsh,
  }) {
    return CalculationInput(
      speciesId: speciesId ?? this.speciesId,
      age: age ?? this.age,
      weight: weight ?? this.weight,
      count: count ?? this.count,
      feedTypeId: feedTypeId ?? this.feedTypeId,
      customFcr: customFcr ?? this.customFcr,
      useCustomFcr: useCustomFcr ?? this.useCustomFcr,
      costPerKg: costPerKg ?? this.costPerKg,
      currency: currency ?? this.currency,
      weightUnit: weightUnit ?? this.weightUnit,
      isCustomFeed: isCustomFeed ?? this.isCustomFeed,
      customFeedName: customFeedName ?? this.customFeedName,
      customProtein: customProtein ?? this.customProtein,
      customEnergy: customEnergy ?? this.customEnergy,
      customFiber: customFiber ?? this.customFiber,
      customFat: customFat ?? this.customFat,
      customMoisture: customMoisture ?? this.customMoisture,
      customAsh: customAsh ?? this.customAsh,
    );
  }
}

class CalculationResult {
  final double dailyFeedPerUnit;
  final double dailyFeedTotal;
  final double totalFeedNeeded;
  final double fcr;
  final double dailyProtein;
  final double dailyEnergy;
  final double feedConversionEfficiency;
  final int feedingFrequency;
  final List<String> feedingTimes;
  final double feedPerMealTotal;
  final double feedPerMealPerUnit;
  final double? dailyCost;
  final double? monthlyCost;

  const CalculationResult({
    required this.dailyFeedPerUnit,
    required this.dailyFeedTotal,
    required this.totalFeedNeeded,
    required this.fcr,
    required this.dailyProtein,
    required this.dailyEnergy,
    required this.feedConversionEfficiency,
    required this.feedingFrequency,
    required this.feedingTimes,
    required this.feedPerMealTotal,
    required this.feedPerMealPerUnit,
    this.dailyCost,
    this.monthlyCost,
  });
}

class ServiceItem {
  final String id;
  final String code;
  final String nameAr;
  final String nameEn;
  final String emoji;

  const ServiceItem({
    required this.id,
    required this.code,
    required this.nameAr,
    required this.nameEn,
    required this.emoji,
  });
}

class ActivatedServiceRecord {
  final String serviceId;
  final String serviceCode;
  final String serviceName;
  final String clientName;
  final String key;
  final String activatedAt;
  final String? expiresAt;
  final int daysRemaining;
  final bool isLifetime;

  const ActivatedServiceRecord({
    required this.serviceId,
    required this.serviceCode,
    required this.serviceName,
    required this.clientName,
    required this.key,
    required this.activatedAt,
    required this.expiresAt,
    required this.daysRemaining,
    required this.isLifetime,
  });

  Map<String, dynamic> toJson() => {
        'serviceId': serviceId,
        'serviceCode': serviceCode,
        'serviceName': serviceName,
        'clientName': clientName,
        'key': key,
        'activatedAt': activatedAt,
        'expiresAt': expiresAt,
        'daysRemaining': daysRemaining,
        'isLifetime': isLifetime,
      };

  factory ActivatedServiceRecord.fromJson(Map<String, dynamic> json) {
    return ActivatedServiceRecord(
      serviceId: json['serviceId'] as String? ?? 'all',
      serviceCode: json['serviceCode'] as String? ?? 'ALL',
      serviceName: json['serviceName'] as String? ?? '',
      clientName: json['clientName'] as String? ?? '',
      key: json['key'] as String? ?? '',
      activatedAt: json['activatedAt'] as String? ?? '',
      expiresAt: json['expiresAt'] as String?,
      daysRemaining: (json['daysRemaining'] as num?)?.toInt() ?? 30,
      isLifetime: json['isLifetime'] as bool? ?? false,
    );
  }
}

class LicenseStatus {
  final bool isActivated;
  final bool hasMasterAccess;
  final int unlockedServicesCount;
  final List<ActivatedServiceRecord> activeServices;
  final String? clientName;
  final String tier;

  const LicenseStatus({
    required this.isActivated,
    required this.hasMasterAccess,
    required this.unlockedServicesCount,
    required this.activeServices,
    required this.clientName,
    required this.tier,
  });
}

class KeyVerificationResult {
  final bool valid;
  final bool expired;
  final DateTime? expiresAt;
  final int? daysRemaining;
  final String? planName;
  final String tier;
  final String? client;
  final String? error;
  final String? serviceId;
  final String? serviceCode;
  final String? serviceNameAr;
  final bool isSingleService;

  const KeyVerificationResult({
    required this.valid,
    required this.expired,
    this.expiresAt,
    this.daysRemaining,
    this.planName,
    required this.tier,
    this.client,
    this.error,
    this.serviceId,
    this.serviceCode,
    this.serviceNameAr,
    this.isSingleService = false,
  });
}

class SolarPumpCalculationResult {
  final double waterQ;
  final double totalHead;
  final double peakSunHours;
  final double pumpEfficiency;
  final double pumpPowerKw;
  final double pumpPowerHp;
  final double totalPvWatts;
  final double totalPvKw;
  final double panelWatt;
  final int panelCount;
  final double inverterKw;
  final double hourlyFlow;
  final double dailyHydraulicEnergy;
  final double recommendedInverterHp;
  final PumpMotorType pumpType;
  final SolarPanelType panelType;
  final InverterType inverterType;
  final String stringConfig;
  final int? backupGeneratorKva;
  final double tempDeratingPercent;
  final GridStatus gridStatus;
  final QualityTier qualityTier;

  const SolarPumpCalculationResult({
    required this.waterQ,
    required this.totalHead,
    required this.peakSunHours,
    required this.pumpEfficiency,
    required this.pumpPowerKw,
    required this.pumpPowerHp,
    required this.totalPvWatts,
    required this.totalPvKw,
    required this.panelWatt,
    required this.panelCount,
    required this.inverterKw,
    required this.hourlyFlow,
    required this.dailyHydraulicEnergy,
    required this.recommendedInverterHp,
    required this.pumpType,
    required this.panelType,
    required this.inverterType,
    required this.stringConfig,
    this.backupGeneratorKva,
    required this.tempDeratingPercent,
    required this.gridStatus,
    required this.qualityTier,
  });
}
