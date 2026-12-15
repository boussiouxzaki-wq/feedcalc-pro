import React from 'react';
import {
  Calculator,
  Weight,
  Ruler,
  TrendingUp,
  FlaskConical,
  Coins,
  Calendar,
  Sparkles,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import { Species, CalculationInput, Language, FeedType } from '../types';
import { FEEDS_BY_SPECIES } from '../data/speciesData';
import { CURRENCIES } from '../data/currencies';
import { TRANSLATIONS, normalizeDigits } from '../utils/translations';
import { getDomainUiCopy } from '../utils/iconDomain';

interface InputFormProps {
  species: Species;
  input: CalculationInput;
  onChange: (key: keyof CalculationInput, value: string | boolean) => void;
  onCalculate: () => void;
  lang: Language;
}

export const InputForm: React.FC<InputFormProps> = ({
  species,
  input,
  onChange,
  onCalculate,
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const availableFeeds = FEEDS_BY_SPECIES[species.id] || [];

  const getSpeciesName = (s: Species) => {
    switch (lang) {
      case 'de':
        return s.nameDe || s.nameEn;
      case 'zh':
        return s.nameZh || s.nameEn;
      case 'fr':
        return s.nameFr;
      case 'es':
        return s.nameEs;
      case 'en':
        return s.nameEn;
      case 'ar':
      default:
        return s.name;
    }
  };

  const getSpeciesUnit = (s: Species) => {
    switch (lang) {
      case 'de':
        return s.unitDe || s.unitEn;
      case 'zh':
        return s.unitZh || s.unitEn;
      case 'fr':
        return s.unitFr;
      case 'es':
        return s.unitEs;
      case 'en':
        return s.unitEn;
      case 'ar':
      default:
        return s.unit;
    }
  };

  const getFeedName = (feed: FeedType) => {
    switch (lang) {
      case 'de':
        return feed.nameDe || feed.nameEn;
      case 'zh':
        return feed.nameZh || feed.nameEn;
      case 'fr':
        return feed.nameFr;
      case 'es':
        return feed.nameEs;
      case 'en':
        return feed.nameEn;
      case 'ar':
      default:
        return feed.name;
    }
  };

  const getFeedDesc = (feed: FeedType) => {
    switch (lang) {
      case 'de':
        return feed.descriptionDe || feed.descriptionEn;
      case 'zh':
        return feed.descriptionZh || feed.descriptionEn;
      case 'fr':
        return feed.descriptionFr;
      case 'es':
        return feed.descriptionEs;
      case 'en':
        return feed.descriptionEn;
      case 'ar':
      default:
        return feed.description;
    }
  };

  const handleFeedSelect = (feed: FeedType) => {
    onChange('feedTypeId', feed.id);
    if (input.isCustomFeed) {
      onChange('customProtein', String(feed.protein));
      onChange('customEnergy', String(feed.energy));
      onChange('customFiber', String(feed.fiber));
      onChange('customFat', String(feed.fat || 4.5));
      onChange('customMoisture', String(feed.moisture));
      onChange('customAsh', String(feed.ash));
    }
  };

  const handleToggleCustomFeed = (enabled: boolean) => {
    onChange('isCustomFeed', enabled);
    if (enabled) {
      const currentFeed = availableFeeds.find((f) => f.id === input.feedTypeId) || availableFeeds[0];
      if (currentFeed) {
        if (!input.customProtein) onChange('customProtein', String(currentFeed.protein));
        if (!input.customEnergy) onChange('customEnergy', String(currentFeed.energy));
        if (!input.customFiber) onChange('customFiber', String(currentFeed.fiber));
        if (!input.customFat) onChange('customFat', String(currentFeed.fat || 4.5));
        if (!input.customMoisture) onChange('customMoisture', String(currentFeed.moisture));
        if (!input.customAsh) onChange('customAsh', String(currentFeed.ash));
      }
    }
  };

  const handleResetToCurrentFeedDefaults = () => {
    const currentFeed = availableFeeds.find((f) => f.id === input.feedTypeId) || availableFeeds[0];
    if (currentFeed) {
      onChange('customFeedName', '');
      onChange('customProtein', String(currentFeed.protein));
      onChange('customEnergy', String(currentFeed.energy));
      onChange('customFiber', String(currentFeed.fiber));
      onChange('customFat', String(currentFeed.fat || 4.5));
      onChange('customMoisture', String(currentFeed.moisture));
      onChange('customAsh', String(currentFeed.ash));
    }
  };

  const speciesName = getSpeciesName(species);
  const speciesUnit = getSpeciesUnit(species);
  const domainUi = getDomainUiCopy(species, lang);
  const isFeedDomain = domainUi.isFeed;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5">
      <div className="border-b border-slate-100 pb-3">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Calculator className="size-4 text-emerald-600" />
          <span>{t.step2Title(speciesName)}</span>
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          {domainUi.step2Desc}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Weight input - Required */}
        <div className="space-y-1.5 sm:col-span-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="input-weight"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
            >
              <Weight className="size-3.5 text-emerald-600" />
              <span>
                {species.id === 'hydraulic_ram_pump'
                  ? lang === 'ar' ? 'تدفق المصدر المائي المتاح (لتر/ثا)' : 'Source Water Flow (L/s)'
                  : species.id === 'vortex_cold_room' || species.id === 'vortex_hybrid_plant'
                  ? lang === 'ar' ? 'حجم غرفة التبريد المعزولة (م³)' : 'Cold Room Volume (m³)'
                  : species.id === 'evaporative_cooler'
                  ? lang === 'ar' ? 'حجم غرفة/صندوق التبريد (م³)' : 'Cooler Chamber Volume (m³)'
                  : species.id === 'solar_chimney_dryer'
                  ? lang === 'ar' ? 'كمية المحصول الطازج للتجفيف (كجم)' : 'Fresh Crop Load (kg)'
                  : species.id === 'olla_coil_irrigation'
                  ? lang === 'ar' ? 'عدد الأشجار / نقاط الري المستهدفة' : 'Target Trees / Irrigation Points'
                  : species.id === 'animal_manure_fertilizer'
                  ? lang === 'ar' ? 'كمية الروث والمخلفات الحيوانية (كجم)' : 'Raw Animal Manure Batch (kg)'
                  : species.id === 'trompe_air_compressor'
                  ? lang === 'ar' ? 'تدفق الساقية المتاح (لتر/ثا)' : 'Stream Water Flow (L/s)'
                  : species.id === 'charcoal_all_methods'
                  ? lang === 'ar' ? 'كمية الخشب أو البودرة/القشور (كجم)' : 'Wood / Char Fines / Shells Batch (kg)'
                  : species.id === 'fog_dew_harvester'
                  ? lang === 'ar' ? 'مساحة شبكة الضباب / السطح (م²)' : 'Collector Net / Foil Surface (m²)'
                  : species.id === 'thermal_egg_incubator'
                  ? lang === 'ar' ? 'عدد البيض المخصب في المفرّخة' : 'Fertile Eggs in Incubator'
                  : species.id === 'vinegar_probiotic_em'
                  ? lang === 'ar' ? 'حجم الدفعة باللتر (خل أو EM1)' : 'Brew Volume (Liters)'
                  : species.id === 'fish_amino_acid'
                  ? lang === 'ar' ? 'وزن مخلفات الأسماك أو العظام (كجم)' : 'Fish Offal or Bone Mass (kg)'
                  : species.id === 'wool_yarn_mill'
                  ? lang === 'ar' ? 'كمية الصوف أو الوبر الخام (كجم)' : 'Raw Wool or Fiber Batch (kg)'
                  : species.id === 'protected_vegetables'
                  ? lang === 'ar' ? 'مساحة البيت المحمي أو الحقل (م²)' : 'Greenhouse / Field Area (m²)'
                  : species.id === 'circular_farm_hub'
                  ? lang === 'ar' ? 'إجمالي الروث والمخلفات العضوية (كجم/يوم)' : 'Daily Manure & Organic Waste (kg/day)'
                  : species.id === 'marine_fishing'
                  ? lang === 'ar' ? 'كمية الصيد المستهدفة للرحلة (كجم)' : 'Target Catch per Trip (kg)'
                  : species.id === 'inland_fishing'
                  ? lang === 'ar' ? 'كمية الصيد المستهدفة بالسد/البحيرة (كجم)' : 'Target Catch per Outing (kg)'
                  : species.id === 'aquaponics'
                  ? lang === 'ar' ? 'متوسط وزن السمكة في نظام الأكوابونيك (كجم)' : 'Average Fish Weight in Aquaponics (kg)'
                  : species.id === 'mullet'
                  ? lang === 'ar' ? 'متوسط وزن سمكة البوري العذب (كجم)' : 'Average Freshwater Mullet Weight (kg)'
                  : species.id === 'eel'
                  ? lang === 'ar' ? 'وزن الأنقليس أو الحصة الواحدة (كجم)' : 'Average Eel Weight / Catch Unit (kg)'
                  : species.id === 'catfish_clarias'
                  ? lang === 'ar' ? 'متوسط وزن سمكة السلور الأفريقي (كجم)' : 'Average African Catfish Weight (kg)'
                  : species.id === 'pikeperch_trout'
                  ? lang === 'ar' ? 'متوسط وزن التروتة / الساندر (كجم)' : 'Average Trout / Pikeperch Weight (kg)'
                  : t.weightLabel}
              </span>
              <span className="text-rose-600">*</span>
            </label>

            {/* Metric / Imperial Unit Switcher */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-slate-400 font-normal hidden sm:inline">
                {species.category === 'offgrid' || species.id === 'vinegar_probiotic_em' ? speciesUnit : t.weightSub(speciesUnit)}
              </span>
              {species.category !== 'offgrid' && species.id !== 'vinegar_probiotic_em' && (
                <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[10px] font-bold">
                  <button
                    type="button"
                    id="btn-unit-kg"
                    onClick={() => onChange('weightUnit', 'kg')}
                    className={`px-2 py-0.5 rounded-md transition cursor-pointer ${
                      input.weightUnit !== 'lb'
                        ? 'bg-white text-emerald-700 shadow-2xs'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    kg
                  </button>
                  <button
                    type="button"
                    id="btn-unit-lb"
                    onClick={() => onChange('weightUnit', 'lb')}
                    className={`px-2 py-0.5 rounded-md transition cursor-pointer ${
                      input.weightUnit === 'lb'
                        ? 'bg-white text-emerald-700 shadow-2xs'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    lb
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="relative">
            <input
              id="input-weight"
              type="text"
              inputMode="decimal"
              placeholder={species.id === 'hydraulic_ram_pump' ? '2.5' : species.id === 'trompe_air_compressor' ? '40' : species.id === 'fog_dew_harvester' ? '20' : species.id === 'thermal_egg_incubator' ? '200' : species.id === 'vortex_hybrid_plant' ? '6.0' : species.id === 'vortex_cold_room' ? '4.0' : species.id === 'evaporative_cooler' ? '2.0' : species.id === 'olla_coil_irrigation' ? '100' : species.id === 'protected_vegetables' ? '400' : species.id === 'circular_farm_hub' ? '250' : species.id === 'marine_fishing' ? '350' : species.id === 'inland_fishing' ? '120' : (species.id === 'aquaponics' || species.id === 'mullet') ? '0.4' : species.id === 'eel' ? '0.25' : species.id === 'catfish_clarias' ? '0.6' : species.id === 'pikeperch_trout' ? '0.35' : (species.id === 'olive_oil' || species.id === 'feed_pelleting' || species.id === 'botanical_perfumery' || species.id === 'animal_manure_fertilizer') ? '1000' : (species.id === 'date_palm_processing' || species.id === 'cold_oil_seeds' || species.id === 'biogas_biofertilizer' || species.id === 'charcoal_all_methods') ? '500' : (species.id === 'vinegar_probiotic_em' || species.id === 'wool_yarn_mill') ? '200' : species.id === 'fish_amino_acid' ? '100' : (species.id === 'bee_products' || species.id === 'natural_soap_cosmetics') ? '10' : species.id === 'poultry_hatchery' ? '0.06' : (species.category === 'agro' || species.id === 'solar_chimney_dryer') ? '100' : species.id === 'fruit_trees' ? '50.0' : species.id === 'bsf_insects' ? '5.0' : species.id === 'hydroponics' ? '4.0' : species.id === 'mariculture' ? '2.0' : species.id === 'snail' ? '1.5' : (species.id === 'spirulina' || species.id === 'vermicompost') ? '1.0' : species.category === 'aquatic' ? '0.35' : species.category === 'crops' ? '1.0' : '2.0'}
              value={input.weight}
              onChange={(e) => onChange('weight', normalizeDigits(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-emerald-500/15 transition-all"
            />
            <span className="pointer-events-none absolute inset-y-0 ltr:right-3.5 rtl:left-3.5 flex items-center text-xs font-bold text-slate-500">
              {species.id === 'hydraulic_ram_pump' || species.id === 'trompe_air_compressor'
                ? 'L/s'
                : species.id === 'vortex_cold_room' || species.id === 'vortex_hybrid_plant' || species.id === 'evaporative_cooler'
                ? 'm³'
                : species.id === 'fog_dew_harvester' || species.id === 'protected_vegetables'
                ? 'm²'
                : species.id === 'thermal_egg_incubator'
                ? lang === 'ar' ? 'بيضة' : 'eggs'
                : species.id === 'vinegar_probiotic_em'
                ? 'L'
                : species.id === 'olla_coil_irrigation'
                ? lang === 'ar' ? 'نقطة' : 'pts'
                : input.weightUnit === 'lb'
                ? 'lb'
                : 'kg'}
            </span>
          </div>
        </div>

        {/* Count input */}
        <div className="space-y-1.5">
          <label
            htmlFor="input-count"
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
          >
            <Ruler className="size-3.5 text-emerald-600" />
            {species.id === 'vortex_cold_room' || species.id === 'vortex_hybrid_plant'
              ? lang === 'ar' ? 'عدد أنابيب الفورتكس الموازية' : 'Number of Vortex Tubes'
              : species.id === 'hydraulic_ram_pump'
              ? lang === 'ar' ? 'عدد مضخات الكبس على التوازي' : 'Parallel Ram Units'
              : species.id === 'trompe_air_compressor'
              ? lang === 'ar' ? 'عدد آبار/مواسير الترومب' : 'Number of Trompe Shafts'
              : species.id === 'fog_dew_harvester'
              ? lang === 'ar' ? 'عدد الشبكات / الأسطح' : 'Number of Nets / Panels'
              : species.id === 'thermal_egg_incubator'
              ? lang === 'ar' ? 'عدد المفرّخات الحرارية' : 'Number of Incubators'
              : species.id === 'protected_vegetables'
              ? lang === 'ar' ? 'عدد البيوت البلاستيكية / القطع' : 'Number of Tunnels / Plots'
              : species.id === 'circular_farm_hub'
              ? lang === 'ar' ? 'عدد المزارع / الوحدات المرتبطة' : 'Number of Linked Farm Loops'
              : species.id === 'marine_fishing'
              ? lang === 'ar' ? 'عدد قوارب / مراكب الصيد' : 'Number of Boats / Vessels'
              : species.id === 'inland_fishing'
              ? lang === 'ar' ? 'عدد الفلوكات / فرق الصيد القاري' : 'Number of Skiffs / Crews'
              : species.category === 'offgrid'
              ? lang === 'ar' ? 'عدد الوحدات / الأنظمة' : 'Number of Units'
              : t.countLabel(speciesUnit)}
          </label>
          <input
            id="input-count"
            type="text"
            inputMode="numeric"
            placeholder={species.id === 'vortex_cold_room' || species.id === 'vortex_hybrid_plant' || species.id === 'fog_dew_harvester' ? '2' : species.id === 'poultry_hatchery' ? '1000' : '1'}
            value={input.count}
            onChange={(e) => onChange('count', normalizeDigits(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-emerald-500/15 transition-all"
          />
        </div>

        {/* Age input */}
        <div className="space-y-1.5">
          <label
            htmlFor="input-age"
            className="flex items-center justify-between text-xs font-semibold text-slate-800"
          >
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3.5 text-slate-500" />
              {species.id === 'hydraulic_ram_pump'
                ? lang === 'ar' ? 'ارتفاع السقوط الابتدائي H1 (متر)' : 'Drive Head Drop H1 (m)'
                : species.id === 'vortex_cold_room' || species.id === 'vortex_hybrid_plant'
                ? lang === 'ar' ? 'ضغط الهواء المضغوط (بار Bar)' : 'Air Supply Pressure (Bar)'
                : species.id === 'evaporative_cooler'
                ? lang === 'ar' ? 'الرطوبة النسبية للجو (%)' : 'Ambient Relative Humidity (%)'
                : species.id === 'solar_chimney_dryer'
                ? lang === 'ar' ? 'الرطوبة الأولية للمحصول (%)' : 'Initial Crop Moisture (%)'
                : species.id === 'olla_coil_irrigation'
                ? lang === 'ar' ? 'عمق البئر أو ارتفاع الرفع (متر)' : 'Well Depth / Lift Head (m)'
                : species.id === 'animal_manure_fertilizer'
                ? lang === 'ar' ? 'أيام التخمير والنضج (يوم)' : 'Compost Curing Days'
                : species.id === 'trompe_air_compressor'
                ? lang === 'ar' ? 'عمق/ارتفاع عمود السقوط H (متر)' : 'Vertical Drop Head H (m)'
                : species.id === 'charcoal_all_methods'
                ? lang === 'ar' ? 'زمن التفحيم/التجفيف (ساعة)' : 'Pyrolysis / Drying Hours'
                : species.id === 'fog_dew_harvester'
                ? lang === 'ar' ? 'ساعات الضباب/الندى باليوم' : 'Humid Hours per Day'
                : species.id === 'thermal_egg_incubator'
                ? lang === 'ar' ? 'عمر دورة التفقيس (يوم 1–28)' : 'Incubation Day (1–28)'
                : species.id === 'vinegar_probiotic_em'
                ? lang === 'ar' ? 'مدة التخمير (أيام)' : 'Fermentation Days'
                : species.id === 'fish_amino_acid'
                ? lang === 'ar' ? 'أيام الهضم/النقع (يوم)' : 'Digestion / Steep Days'
                : species.id === 'wool_yarn_mill'
                ? lang === 'ar' ? 'عدد طيات الخيط المبروم (1–3 Ply)' : 'Yarn Strand Count (1–3 Ply)'
                : species.id === 'protected_vegetables'
                ? lang === 'ar' ? 'عمر المحصول بعد الشتل/البذر (يوم)' : 'Days Since Transplant / Sowing'
                : species.id === 'circular_farm_hub'
                ? lang === 'ar' ? 'الشهر في التقويم السنوي (1–12)' : 'Calendar Month (1–12)'
                : species.id === 'marine_fishing' || species.id === 'inland_fishing'
                ? lang === 'ar' ? 'مدة رحلة الصيد (أيام)' : 'Fishing Trip Duration (Days)'
                : t.ageLabel}
            </span>
            <span className="text-[10px] text-slate-400">
              {species.id === 'hydraulic_ram_pump'
                ? '1 - 10 m'
                : species.id === 'trompe_air_compressor'
                ? '3 - 15 m'
                : species.id === 'vortex_cold_room' || species.id === 'vortex_hybrid_plant'
                ? '4 - 8 Bar'
                : species.id === 'evaporative_cooler'
                ? '10 - 70%'
                : species.id === 'solar_chimney_dryer'
                ? '45 - 88%'
                : species.id === 'fog_dew_harvester'
                ? '6 - 24 h'
                : species.id === 'thermal_egg_incubator'
                ? '1 - 28 d'
                : species.id === 'charcoal_all_methods'
                ? '8 - 48 h'
                : species.id === 'vinegar_probiotic_em'
                ? '5 - 45 d'
                : species.id === 'fish_amino_acid'
                ? '10 - 60 d'
                : species.id === 'olla_coil_irrigation'
                ? '1.5 - 20 m'
                : species.id === 'animal_manure_fertilizer'
                ? '14 - 28 d'
                : species.id === 'wool_yarn_mill'
                ? '1 - 3 Ply'
                : species.id === 'protected_vegetables'
                ? '1 - 150 d'
                : species.id === 'circular_farm_hub'
                ? '1 - 12 Mo'
                : species.id === 'marine_fishing' || species.id === 'inland_fishing'
                ? '1 - 14 d'
                : lang === 'ar' ? 'يضبط مرحلة النمو' : 'Stage curve'}
            </span>
          </label>
          <input
            id="input-age"
            type="text"
            inputMode="numeric"
            placeholder={species.id === 'hydraulic_ram_pump' ? '3' : species.id === 'trompe_air_compressor' ? '8' : species.id === 'vortex_hybrid_plant' ? '7' : species.id === 'vortex_cold_room' ? '6' : species.id === 'evaporative_cooler' ? '25' : species.id === 'solar_chimney_dryer' ? '75' : species.id === 'fog_dew_harvester' ? '14' : species.id === 'thermal_egg_incubator' ? '18' : species.id === 'charcoal_all_methods' ? '18' : species.id === 'vinegar_probiotic_em' ? '10' : species.id === 'fish_amino_acid' ? '60' : species.id === 'wool_yarn_mill' ? '2' : species.id === 'protected_vegetables' ? '60' : species.id === 'circular_farm_hub' ? '3' : species.id === 'marine_fishing' ? '2' : species.id === 'inland_fishing' ? '1' : species.id === 'olla_coil_irrigation' ? '8' : species.id === 'animal_manure_fertilizer' ? '21' : '30'}
            value={input.age}
            onChange={(e) => onChange('age', normalizeDigits(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-emerald-500/15 transition-all"
          />
        </div>

        {/* Ambient or Water Temperature (°C) */}
        <div className="space-y-1.5">
          <label
            htmlFor="input-ambient-temp"
            className="flex items-center justify-between text-xs font-semibold text-slate-800"
          >
            <span>
              {species.id === 'hydraulic_ram_pump'
                ? lang === 'ar'
                  ? 'ارتفاع الضخ النهائي H2 (متر)'
                  : 'Delivery Lift Height H2 (m)'
                : species.id === 'vortex_cold_room' || species.id === 'vortex_hybrid_plant'
                ? lang === 'ar'
                  ? 'حرارة الجو المحيط (°م)'
                  : 'Ambient Air Temp (°C)'
                : species.id === 'animal_manure_fertilizer'
                ? lang === 'ar'
                  ? 'حرارة قلب كومة الكمبوست (°م)'
                  : 'Compost Pile Core Temp (°C)'
                : species.id === 'charcoal_all_methods'
                ? lang === 'ar'
                  ? 'حرارة الفرن أو المجفف (°م)'
                  : 'Kiln / Briquette Dryer Temp (°C)'
                : species.id === 'vinegar_probiotic_em'
                ? lang === 'ar'
                  ? 'حرارة التخمير (°م)'
                  : 'Brew Fermentation Temp (°C)'
                : species.id === 'fish_amino_acid'
                ? lang === 'ar'
                  ? 'حرارة التحضير / الغلي (°م)'
                  : 'Digestion / Extract Temp (°C)'
                : species.id === 'wool_yarn_mill'
                ? lang === 'ar'
                  ? 'حرارة أحواض غسل الصوف (°م)'
                  : 'Scouring Tub Water Temp (°C)'
                : species.id === 'trompe_air_compressor'
                ? lang === 'ar'
                  ? 'حرارة ماء الساقية (°م)'
                  : 'Stream Water Temp (°C)'
                : species.id === 'fog_dew_harvester'
                ? lang === 'ar'
                  ? 'حرارة الفجر / الندى (°م)'
                  : 'Dawn Dew Temp (°C)'
                : species.id === 'thermal_egg_incubator'
                ? lang === 'ar'
                  ? 'حرارة الغرفة المحيطة (°م)'
                  : 'Room Ambient Temp (°C)'
                : species.id === 'evaporative_cooler'
                ? lang === 'ar'
                  ? 'حرارة الجو الخارجي (°م)'
                  : 'Outside Air Temp (°C)'
                : species.id === 'solar_chimney_dryer'
                ? lang === 'ar'
                  ? 'حرارة الشمس / الجو الخارجي (°م)'
                  : 'Ambient Solar Temp (°C)'
                : species.id === 'olla_coil_irrigation'
                ? lang === 'ar'
                  ? 'حرارة الجو الصيفية (°م)'
                  : 'Summer Air Temp (°C)'
                : species.id === 'olive_oil'
                ? lang === 'ar'
                  ? 'حرارة العصر (°م)'
                  : 'Press Temp (°C)'
                : species.id === 'feed_pelleting'
                ? lang === 'ar'
                  ? 'حرارة البخار / الكبس (°م)'
                  : 'Steam Temp (°C)'
                : species.id === 'botanical_perfumery'
                ? lang === 'ar'
                  ? 'حرارة التعتيق (°م)'
                  : 'Maceration Temp (°C)'
                : species.id === 'natural_soap_cosmetics'
                ? lang === 'ar'
                  ? 'حرارة الزيوت والصودا (°م)'
                  : 'Oil & Lye Temp (°C)'
                : species.id === 'cold_oil_seeds'
                ? lang === 'ar'
                  ? 'حرارة العصر البارد (°م)'
                  : 'Cold Press Temp (°C)'
                : species.id === 'biogas_biofertilizer'
                ? lang === 'ar'
                  ? 'حرارة الهاضم (°م)'
                  : 'Digester Temp (°C)'
                : species.id === 'poultry_hatchery'
                ? lang === 'ar'
                  ? 'حرارة الفقاسة (°م)'
                  : 'Incubator Temp (°C)'
                : species.id === 'protected_vegetables'
                ? lang === 'ar'
                  ? 'حرارة البيت المحمي / الحقل (°م)'
                  : 'Tunnel / Field Temp (°C)'
                : species.id === 'circular_farm_hub'
                ? lang === 'ar'
                  ? 'متوسط حرارة المزرعة (°م)'
                  : 'Farm Ambient Temp (°C)'
                : species.category === 'agro'
                ? lang === 'ar'
                  ? 'حرارة التصنيع / الحليب (°م)'
                  : 'Process Temp (°C)'
                : species.id === 'marine_fishing'
                ? lang === 'ar'
                  ? 'حرارة سطح البحر / الجو (°م)'
                  : 'Sea / Air Temp (°C)'
                : species.id === 'inland_fishing'
                ? lang === 'ar'
                  ? 'حرارة البحيرة / الجو (°م)'
                  : 'Lake / Air Temp (°C)'
                : species.category === 'aquatic'
                ? lang === 'ar'
                  ? 'حرارة الماء (°م)'
                  : 'Water Temp (°C)'
                : lang === 'ar'
                ? 'حرارة الجو/الحظيرة (°م)'
                : 'Ambient Temp (°C)'}
            </span>
            <span className="text-[10px] text-slate-400">{t.optional}</span>
          </label>
          <div className="relative">
            <input
              id="input-ambient-temp"
              type="text"
              inputMode="decimal"
              placeholder={species.id === 'hydraulic_ram_pump' ? '25' : species.id === 'trompe_air_compressor' ? '18' : species.id === 'fog_dew_harvester' ? '16' : species.id === 'thermal_egg_incubator' ? '22' : species.id === 'vortex_cold_room' || species.id === 'vortex_hybrid_plant' ? '32' : species.id === 'evaporative_cooler' ? '38' : species.id === 'solar_chimney_dryer' ? '36' : species.id === 'olla_coil_irrigation' ? '32' : species.id === 'animal_manure_fertilizer' || species.id === 'wool_yarn_mill' ? '60' : species.id === 'charcoal_all_methods' ? '480' : species.id === 'vinegar_probiotic_em' ? '32' : species.id === 'fish_amino_acid' ? '24' : species.id === 'feed_pelleting' ? '80' : species.id === 'natural_soap_cosmetics' ? '40' : species.id === 'cold_oil_seeds' ? '38' : species.id === 'poultry_hatchery' ? '37.7' : species.id === 'biogas_biofertilizer' ? '37' : species.id === 'cheese_making' ? '35' : species.id === 'olive_oil' ? '25' : species.id === 'botanical_perfumery' ? '14' : species.id === 'protected_vegetables' || species.id === 'circular_farm_hub' || species.id === 'marine_fishing' ? '24' : species.id === 'inland_fishing' ? '22' : species.category === 'agro' ? '20' : species.category === 'aquatic' ? '26' : '24'}
              value={input.ambientTemp || ''}
              onChange={(e) => onChange('ambientTemp', normalizeDigits(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-emerald-500/15 transition-all"
            />
            <span className="pointer-events-none absolute inset-y-0 ltr:right-3 rtl:left-3 flex items-center text-xs font-bold text-slate-400">
              {species.id === 'hydraulic_ram_pump' ? 'm' : '°C'}
            </span>
          </div>
        </div>

        {/* Contextual Production Yield (Milk L/day or Egg Lay %) */}
        {(species.id === 'dairy_cow' || species.id === 'dairy_goat' || species.id === 'layer') && (
          <div className="space-y-1.5 sm:col-span-2">
            <label
              htmlFor="input-production-yield"
              className="flex items-center justify-between text-xs font-semibold text-slate-800"
            >
              <span>
                {species.id === 'layer'
                  ? lang === 'ar'
                    ? 'نسبة وضع البيض الحالية (%)'
                    : 'Current Egg Laying Rate (%)'
                  : lang === 'ar'
                  ? 'معدل إنتاج الحليب اليومي للرأس (لتر/يوم)'
                  : 'Daily Milk Yield per Head (L/day)'}
              </span>
              <span className="text-[10px] text-emerald-700 font-bold">
                {lang === 'ar' ? 'معايرة الإنتاج' : 'Yield Calibration'}
              </span>
            </label>
            <input
              id="input-production-yield"
              type="text"
              inputMode="decimal"
              placeholder={species.id === 'layer' ? '88' : species.id === 'dairy_cow' ? '25' : '3.5'}
              value={input.productionYield || ''}
              onChange={(e) => onChange('productionYield', normalizeDigits(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-emerald-500/15 transition-all"
            />
          </div>
        )}

        {/* Feed Type / Method Selection */}
        <div className="space-y-2.5 sm:col-span-2">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <FlaskConical className="size-3.5 text-emerald-600" />
              {domainUi.methodSelectorLabel}
            </label>
            <span className="text-[10px] text-slate-400 font-medium">
              {availableFeeds.length} {domainUi.methodCountSuffix}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {availableFeeds.map((feed) => {
              const isSelected = feed.id === input.feedTypeId;
              return (
                <button
                  key={feed.id}
                  type="button"
                  id={`feed-btn-${feed.id}`}
                  onClick={() => handleFeedSelect(feed)}
                  className={`flex flex-col items-start rounded-xl border p-2.5 text-start transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/60 shadow-2xs ring-2 ring-emerald-600/15'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1.5">
                    <span className="font-bold text-xs text-slate-900 leading-snug">
                      {getFeedName(feed)}
                    </span>
                    {isFeedDomain && (
                      <span className="rounded bg-emerald-100/70 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 shrink-0">
                        {feed.protein}% P
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                    {getFeedDesc(feed)}
                  </span>
                  {isFeedDomain && (
                    <div className="mt-2 flex w-full items-center justify-between text-[10px] text-slate-400 border-t border-slate-100 pt-1">
                      <span>{feed.energy} kcal</span>
                      <span>{feed.fiber}% F</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Feed Nutrients Customization Panel — Shown only for livestock/aquaculture feed modules */}
          {isFeedDomain && (
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3 shadow-2xs transition-all">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex size-8 items-center justify-center rounded-lg transition-colors ${
                    input.isCustomFeed ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <SlidersHorizontal className="size-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {t.customizeFeedNutrients}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        input.isCustomFeed
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {input.isCustomFeed ? t.customFeedBadge : t.standardFeedBadge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {t.customFeedDesc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {input.isCustomFeed && (
                  <button
                    type="button"
                    onClick={handleResetToCurrentFeedDefaults}
                    className="flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 border border-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                    title={t.resetToDefault}
                  >
                    <RotateCcw className="size-3" />
                    <span>{t.resetToDefault}</span>
                  </button>
                )}

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    id="toggle-custom-feed"
                    checked={input.isCustomFeed}
                    onChange={(e) => handleToggleCustomFeed(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5.5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:start-[3px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
            </div>

            {input.isCustomFeed && (
              <div className="pt-3 border-t border-slate-100 space-y-3">
                {/* Optional Custom Feed Brand / Title */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    {t.customFeedNameLabel}
                  </label>
                  <input
                    type="text"
                    id="input-custom-feed-name"
                    placeholder={
                      lang === 'ar'
                        ? 'مثال: علف بادي سوبر 22% (تسمين محلي)'
                        : lang === 'fr'
                        ? 'ex. Aliment croissance 20% (sac du commerce)'
                        : 'e.g. Starter Feed 22% (commercial bag)'
                    }
                    value={input.customFeedName}
                    onChange={(e) => onChange('customFeedName', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15"
                  />
                </div>

                {/* 6 Nutrient Inputs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {/* Crude Protein */}
                  <div className="space-y-1">
                    <label htmlFor="input-custom-protein" className="block text-[11px] font-semibold text-slate-700">
                      {t.crudeProtein} (%)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        id="input-custom-protein"
                        step="0.1"
                        min="1"
                        max="70"
                        value={input.customProtein}
                        onChange={(e) => onChange('customProtein', normalizeDigits(e.target.value))}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15"
                      />
                      <span className="absolute end-2 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                    </div>
                  </div>

                  {/* Metabolizable Energy */}
                  <div className="space-y-1">
                    <label htmlFor="input-custom-energy" className="block text-[11px] font-semibold text-slate-700 truncate">
                      {t.metabolizableEnergy} (kcal)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="decimal"
                        id="input-custom-energy"
                        placeholder="3000"
                        value={input.customEnergy}
                        onChange={(e) => onChange('customEnergy', normalizeDigits(e.target.value))}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15"
                      />
                      <span className="absolute end-2 top-1.5 text-[10px] text-slate-400 font-bold">kcal</span>
                    </div>
                  </div>

                  {/* Crude Fat */}
                  <div className="space-y-1">
                    <label htmlFor="input-custom-fat" className="block text-[11px] font-semibold text-slate-700">
                      {t.crudeFat} (%)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="decimal"
                        id="input-custom-fat"
                        placeholder="4.5"
                        value={input.customFat}
                        onChange={(e) => onChange('customFat', normalizeDigits(e.target.value))}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15"
                      />
                      <span className="absolute end-2 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                    </div>
                  </div>

                  {/* Crude Fiber */}
                  <div className="space-y-1">
                    <label htmlFor="input-custom-fiber" className="block text-[11px] font-semibold text-slate-700">
                      {t.crudeFiber} (%)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="decimal"
                        id="input-custom-fiber"
                        placeholder="4.0"
                        value={input.customFiber}
                        onChange={(e) => onChange('customFiber', normalizeDigits(e.target.value))}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15"
                      />
                      <span className="absolute end-2 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                    </div>
                  </div>

                  {/* Moisture */}
                  <div className="space-y-1">
                    <label htmlFor="input-custom-moisture" className="block text-[11px] font-semibold text-slate-700">
                      {t.moisture} (%)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="decimal"
                        id="input-custom-moisture"
                        placeholder="12.0"
                        value={input.customMoisture}
                        onChange={(e) => onChange('customMoisture', normalizeDigits(e.target.value))}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15"
                      />
                      <span className="absolute end-2 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                    </div>
                  </div>

                  {/* Total Ash */}
                  <div className="space-y-1">
                    <label htmlFor="input-custom-ash" className="block text-[11px] font-semibold text-slate-700">
                      {t.totalAsh} (%)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="decimal"
                        id="input-custom-ash"
                        placeholder="6.0"
                        value={input.customAsh}
                        onChange={(e) => onChange('customAsh', normalizeDigits(e.target.value))}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15"
                      />
                      <span className="absolute end-2 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          )}
        </div>

        {/* Advanced Options accordion / toggle */}
        <div className="sm:col-span-2 rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 space-y-3">
          <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <TrendingUp className="size-3.5 text-slate-500" />
            {domainUi.advancedOptionsLabel}
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {/* Custom FCR / Factor toggle */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="input-custom-fcr"
                  className="text-xs font-medium text-slate-700"
                >
                  {domainUi.customFactorToggle}
                </label>
                <input
                  id="checkbox-use-custom-fcr"
                  type="checkbox"
                  checked={input.useCustomFcr}
                  onChange={(e) => onChange('useCustomFcr', e.target.checked)}
                  className="size-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
              </div>

              {input.useCustomFcr && (
                <input
                  id="input-custom-fcr"
                  type="text"
                  inputMode="decimal"
                  placeholder={String(species.defaultFcr)}
                  value={input.customFcr}
                  onChange={(e) => onChange('customFcr', normalizeDigits(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              )}
            </div>

            {/* Optional Feed / Material Cost Per Unit with Currency selector */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="input-cost-kg"
                  className="flex items-center gap-1 text-xs font-medium text-slate-700"
                >
                  <Coins className="size-3 text-slate-500" />
                  <span>{domainUi.costLabel}</span>
                </label>
                <span className="text-[10px] text-slate-400 font-bold">
                  {t.currencyLabel}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <select
                  id="select-currency"
                  aria-label={t.currencyLabel}
                  value={input.currency || 'USD'}
                  onChange={(e) => onChange('currency', e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer shadow-2xs"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code === 'DZD' && lang !== 'ar' ? 'DA' : c.symbol} ({c.code})
                    </option>
                  ))}
                </select>

                <div className="relative flex-1">
                  <input
                    id="input-cost-kg"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={input.costPerKg}
                    onChange={(e) => onChange('costPerKg', normalizeDigits(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {species.category !== 'offgrid' && species.id !== 'vinegar_probiotic_em' && (
                    <span className="pointer-events-none absolute inset-y-0 ltr:right-3 rtl:left-3 flex items-center text-[10px] font-bold text-slate-400">
                      /{input.weightUnit === 'lb' ? 'lb' : 'kg'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calculate Button */}
      <button
        type="button"
        id="btn-calculate"
        onClick={onCalculate}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm shadow-emerald-600/20 hover:bg-emerald-700 active:scale-[0.99] transition-all cursor-pointer"
      >
        <Sparkles className="size-4" />
        <span>{domainUi.calculateBtn}</span>
      </button>
    </div>
  );
};
