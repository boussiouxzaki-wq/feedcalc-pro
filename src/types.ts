export type AnimalCategory = 'land' | 'aquatic' | 'specialty' | 'crops' | 'agro' | 'offgrid' | 'knowledge';

export type Language = 'en' | 'ar' | 'fr' | 'es' | 'de' | 'zh';

export type EyeComfortMode = 'off' | 'warm' | 'night';

export type WeightUnit = 'kg' | 'lb';

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
}

export interface FeedType {
  id: string;
  name: string;
  nameEn: string;
  nameFr: string;
  nameEs: string;
  nameZh: string;
  nameDe?: string;
  description: string;
  descriptionEn: string;
  descriptionFr: string;
  descriptionEs: string;
  descriptionZh: string;
  descriptionDe?: string;
  protein: number; // percentage e.g. 22
  energy: number;  // kcal / kg e.g. 3000
  fiber: number;   // percentage e.g. 3.5
  moisture: number;// percentage e.g. 12
  ash: number;     // percentage e.g. 6
  fat?: number;    // percentage e.g. 4.5
  isCustom?: boolean;
}

export interface Species {
  id: string;
  name: string;
  nameEn: string;
  nameFr: string;
  nameEs: string;
  nameZh: string;
  nameDe?: string;
  iconName: 'bird' | 'egg' | 'wheat' | 'cow' | 'trending-up' | 'fish' | 'pig' | 'bee' | 'rabbit' | 'camel' | 'goat' | 'mushroom' | 'azolla' | 'alfalfa' | 'snail' | 'mariculture' | 'fruit_trees' | 'spirulina' | 'hydroponics' | 'aquaponics' | 'bsf_insects' | 'vermicompost' | 'cheese_making' | 'olive_oil' | 'dairy_butter_ghee' | 'essential_oils' | 'agro_preserves' | 'feed_pelleting' | 'bee_products' | 'date_palm_processing' | 'botanical_perfumery' | 'natural_soap_cosmetics' | 'cold_oil_seeds' | 'biogas_biofertilizer' | 'poultry_hatchery' | 'hydraulic_ram_pump' | 'vortex_cold_room' | 'evaporative_cooler' | 'solar_chimney_dryer' | 'olla_coil_irrigation' | 'vortex_hybrid_plant' | 'animal_manure_fertilizer' | 'trompe_air_compressor' | 'charcoal_all_methods' | 'fog_dew_harvester' | 'thermal_egg_incubator' | 'vinegar_probiotic_em' | 'fish_amino_acid' | 'wool_yarn_mill' | 'protected_vegetables' | 'circular_farm_hub' | 'beekeeper_calendar' | 'marine_fishing' | 'inland_fishing' | 'planting_calendar' | 'modern_irrigation' | 'natural_fertilizers' | 'livestock_beekeeping_hub' | 'farm_equipment' | 'agri_news_quiz' | 'plant_pathology' | 'agri_extension' | 'agri_nursery' | 'mullet' | 'eel' | 'catfish_clarias' | 'pikeperch_trout';
  unit: string;
  unitEn: string;
  unitFr: string;
  unitEs: string;
  unitZh: string;
  unitDe?: string;
  category: AnimalCategory;
  description: string;
  descriptionEn: string;
  descriptionFr: string;
  descriptionEs: string;
  descriptionZh: string;
  descriptionDe?: string;
  defaultFcr: number;
  feedingRate: number; // fraction of body weight per day (e.g., 0.1 for 10%)
  proteinRange: [number, number];
}

export interface BreedingSchedule {
  cycle: string;
  cycleEn: string;
  cycleFr: string;
  cycleEs: string;
  cycleZh: string;
  cycleDe?: string;
  optimalTime: string;
  optimalTimeEn: string;
  optimalTimeFr: string;
  optimalTimeEs: string;
  optimalTimeZh: string;
  optimalTimeDe?: string;
  gestation: string;
  gestationEn: string;
  gestationFr: string;
  gestationEs: string;
  gestationZh: string;
  gestationDe?: string;
  signs: string;
  signsEn: string;
  signsFr: string;
  signsEs: string;
  signsZh: string;
  signsDe?: string;
  advice: string;
  adviceEn: string;
  adviceFr: string;
  adviceEs: string;
  adviceZh: string;
  adviceDe?: string;
}

export interface CalculationInput {
  speciesId: string;
  age: string;
  weight: string;
  count: string;
  feedTypeId: string;
  customFcr: string;
  useCustomFcr: boolean;
  costPerKg: string;
  currency?: string;
  weightUnit?: WeightUnit;
  ambientTemp?: string; // °C (air temp for land/specialty, water temp for aquatic)
  productionYield?: string; // L milk/day (dairy) or lay % (layers)
  // Custom Feed Nutrients Override
  isCustomFeed: boolean;
  customFeedName: string;
  customProtein: string;
  customEnergy: string;
  customFiber: string;
  customFat: string;
  customMoisture: string;
  customAsh: string;
}

export interface CalculationResult {
  dailyFeedPerUnit: number; // kg
  dailyFeedTotal: number;   // kg
  totalFeedNeeded: number;  // kg
  fcr: number;
  dailyProtein: number;     // kg
  dailyEnergy: number;      // Mcal
  feedConversionEfficiency: number; // %
  feedingFrequency: number;
  feedingTimes: string[];
  feedPerMealTotal: number; // kg
  feedPerMealPerUnit: number; // kg
  dailyCost?: number;
  monthlyCost?: number;
  // Smart multi-factor engine outputs
  dailyWaterLiters?: number;
  waterPerUnitLiters?: number;
  effectiveFeedingRatePct?: number;
  stageLabel?: string;
  tempAdjustmentPct?: number;
  productionSupplementKg?: number;
  engineNotes?: string[];
}
