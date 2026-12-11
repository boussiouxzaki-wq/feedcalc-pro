import React, { useMemo, useState } from 'react';
import { Bird, Egg, Wheat, Milestone, TrendingUp, Fish, PiggyBank, Hexagon, Sparkles, Sun, Milk, Lock, Sprout, Leaf, Flower2, Snail, Waves, Trees, Dna, Droplets, Bug, Worm, GraduationCap, Check, CookingPot, Citrus, GlassWater, FlaskConical, Apple, Factory, Gem, Palmtree, SprayCan, Bath, Nut, Flame, Thermometer, Gauge, Snowflake, Wind, SunMedium, Cog, Orbit, Recycle, CloudRain, ThermometerSun, Spool, Tent, RefreshCw, CalendarDays, Search, X } from 'lucide-react';
import { Species, Language } from '../types';
import { SPECIES_LIST } from '../data/speciesData';
import { TRANSLATIONS } from '../utils/translations';
import { isSpeciesUnlocked } from '../utils/license';
import { getIconDomain, isFeedRationIcon } from '../utils/iconDomain';
import { CourseProgressMap, getCourseByIconId, getCourseCompletionPercent } from '../data/coursesData';
import { getLocalizedPlanPricing, getServicePlanPricing } from '../data/currencies';

interface SpeciesSelectorProps {
  selectedSpeciesId: string;
  onSelectSpecies: (speciesId: string) => void;
  lang: Language;
  currency?: string;
  isActivated?: boolean;
  onRequireActivation?: (speciesId?: string) => void;
  onOpenCourse?: (iconId: string) => void;
  courseProgress?: CourseProgressMap;
}

export const SpeciesSelector: React.FC<SpeciesSelectorProps> = ({
  selectedSpeciesId,
  onSelectSpecies,
  lang,
  currency,
  isActivated = false,
  onRequireActivation,
  onOpenCourse,
  courseProgress = {},
}) => {
  const [filter, setFilter] = useState<'all' | 'land' | 'aquatic' | 'specialty' | 'crops' | 'agro' | 'offgrid'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const t = TRANSLATIONS[lang];
  const planPricing = getLocalizedPlanPricing(lang, undefined, currency);

  const filteredSpecies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPECIES_LIST.filter((s) => {
      if (filter !== 'all' && s.category !== filter) return false;
      if (!q) return true;
      const haystack = [
        s.id,
        s.name,
        s.nameEn,
        s.nameFr,
        s.nameEs,
        s.nameDe || '',
        s.nameZh,
        s.description,
        s.descriptionEn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, searchQuery]);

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

  const getSpeciesDesc = (s: Species) => {
    switch (lang) {
      case 'de':
        return s.descriptionDe || s.descriptionEn;
      case 'zh':
        return s.descriptionZh || s.descriptionEn;
      case 'fr':
        return s.descriptionFr;
      case 'es':
        return s.descriptionEs;
      case 'en':
        return s.descriptionEn;
      case 'ar':
      default:
        return s.description;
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

  const getSpeciesIcon = (iconName: Species['iconName'], className: string) => {
    switch (iconName) {
      case 'bird':
        return <Bird className={className} />;
      case 'egg':
        return <Egg className={className} />;
      case 'wheat':
        return <Wheat className={className} />;
      case 'cow':
        return <Milestone className={className} />;
      case 'trending-up':
        return <TrendingUp className={className} />;
      case 'fish':
        return <Fish className={className} />;
      case 'pig':
        return <PiggyBank className={className} />;
      case 'bee':
        return <Hexagon className={className} />;
      case 'rabbit':
        return <Sparkles className={className} />;
      case 'camel':
        return <Sun className={className} />;
      case 'goat':
        return <Milk className={className} />;
      case 'mushroom':
        return <Flower2 className={className} />;
      case 'azolla':
        return <Sprout className={className} />;
      case 'alfalfa':
        return <Leaf className={className} />;
      case 'snail':
        return <Snail className={className} />;
      case 'mariculture':
        return <Waves className={className} />;
      case 'fruit_trees':
        return <Trees className={className} />;
      case 'spirulina':
        return <Dna className={className} />;
      case 'hydroponics':
        return <Droplets className={className} />;
      case 'bsf_insects':
        return <Bug className={className} />;
      case 'vermicompost':
        return <Worm className={className} />;
      case 'cheese_making':
        return <CookingPot className={className} />;
      case 'olive_oil':
        return <Citrus className={className} />;
      case 'dairy_butter_ghee':
        return <GlassWater className={className} />;
      case 'essential_oils':
        return <FlaskConical className={className} />;
      case 'agro_preserves':
        return <Apple className={className} />;
      case 'feed_pelleting':
        return <Factory className={className} />;
      case 'bee_products':
        return <Gem className={className} />;
      case 'date_palm_processing':
        return <Palmtree className={className} />;
      case 'botanical_perfumery':
        return <SprayCan className={className} />;
      case 'natural_soap_cosmetics':
        return <Bath className={className} />;
      case 'cold_oil_seeds':
        return <Nut className={className} />;
      case 'biogas_biofertilizer':
        return <Flame className={className} />;
      case 'poultry_hatchery':
        return <Thermometer className={className} />;
      case 'hydraulic_ram_pump':
        return <Gauge className={className} />;
      case 'vortex_cold_room':
        return <Snowflake className={className} />;
      case 'evaporative_cooler':
        return <Wind className={className} />;
      case 'solar_chimney_dryer':
        return <SunMedium className={className} />;
      case 'olla_coil_irrigation':
        return <Cog className={className} />;
      case 'vortex_hybrid_plant':
        return <Orbit className={className} />;
      case 'animal_manure_fertilizer':
        return <Recycle className={className} />;
      case 'trompe_air_compressor':
        return <Waves className={className} />;
      case 'charcoal_all_methods':
        return <Flame className={className} />;
      case 'fog_dew_harvester':
        return <CloudRain className={className} />;
      case 'thermal_egg_incubator':
        return <ThermometerSun className={className} />;
      case 'vinegar_probiotic_em':
        return <FlaskConical className={className} />;
      case 'fish_amino_acid':
        return <Dna className={className} />;
      case 'wool_yarn_mill':
        return <Spool className={className} />;
      case 'protected_vegetables':
        return <Tent className={className} />;
      case 'circular_farm_hub':
        return <RefreshCw className={className} />;
      case 'beekeeper_calendar':
        return <CalendarDays className={className} />;
      default:
        return <Wheat className={className} />;
    }
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-5 shadow-sm">
      <div className="flex flex-col gap-3 pb-4 border-b border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Wheat className="size-4 text-emerald-600 shrink-0" />
              <span>{t.step1Title}</span>
              <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                ({filteredSpecies.length})
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.step1Desc}
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="size-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="text"
              id="input-species-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'ابحث عن أي مشروع (نحل، دجاج، أزولا، طماطم...)'
                  : lang === 'fr'
                  ? 'Rechercher un module (abeilles, poulet, tomate...)'
                  : 'Search any module (poultry, bees, tomato...)'
              }
              className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:outline-none ps-9 pe-8 text-xs font-medium text-slate-900 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 -translate-y-1/2 end-2 p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter categories — spacious touch targets */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 text-xs">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'all'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterAll}
          </button>
          <button
            type="button"
            onClick={() => setFilter('land')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'land'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterLand}
          </button>
          <button
            type="button"
            onClick={() => setFilter('aquatic')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'aquatic'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterAquatic}
          </button>
          <button
            type="button"
            onClick={() => setFilter('specialty')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'specialty'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterSpecialty}
          </button>
          <button
            type="button"
            onClick={() => setFilter('crops')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'crops'
                ? 'bg-white text-emerald-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterCrops}
          </button>
          <button
            type="button"
            onClick={() => setFilter('agro')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'agro'
                ? 'bg-white text-amber-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterAgro}
          </button>
          <button
            type="button"
            onClick={() => setFilter('offgrid')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'offgrid'
                ? 'bg-white text-sky-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterOffgrid}
          </button>
        </div>
      </div>

      {/* Grid of species options */}
      {filteredSpecies.length === 0 ? (
        <div className="py-10 text-center space-y-2">
          <p className="text-xs font-semibold text-slate-500">
            {lang === 'ar' ? 'لا توجد أيقونة مطابقة لبحثك.' : 'No icons match your search.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilter('all');
            }}
            className="min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {lang === 'ar' ? 'عرض جميع الأيقونات' : 'Show all icons'}
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-4 w-full">
        {filteredSpecies.map((species) => {
          const isSelected = species.id === selectedSpeciesId;
          // فحص حالة الفتح الدقيقة للسلالة (دجاج اللحم والبلطي مجاناً، أو سلالة تم شراؤها بـ 3$)
          const isUnlocked = isSpeciesUnlocked(species.id);
          const isLocked = !isUnlocked;

          const handleClick = () => {
            if (isLocked && onRequireActivation) {
              onRequireActivation(species.id);
              return;
            }
            onSelectSpecies(species.id);
          };

          const course = getCourseByIconId(species.id);
          const coursePct = course ? getCourseCompletionPercent(course, courseProgress) : 0;
          const servicePricing = getServicePlanPricing(species.id, lang, undefined, currency);
          const isFlagship = servicePricing.isExclusiveFlagship;

          return (
            <div
              key={species.id}
              id={`species-btn-${species.id}`}
              role="button"
              tabIndex={0}
              onClick={handleClick}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleClick();
                }
              }}
              className={`group relative flex flex-col items-start min-w-0 w-full overflow-hidden rounded-xl border p-2.5 sm:p-3 text-start transition-all cursor-pointer ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/50 shadow-xs ring-2 ring-emerald-600/20'
                  : isFlagship && isLocked
                  ? 'border-amber-400 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white hover:border-amber-300 shadow-sm'
                  : isLocked
                  ? 'border-slate-200 bg-slate-50/60 hover:border-amber-400 hover:bg-amber-50/20'
                  : 'border-slate-200 bg-white hover:border-emerald-400 hover:bg-slate-50/70'
              }`}
            >
              <div className="flex w-full min-w-0 items-center justify-between gap-1.5 mb-2">
                <div
                  className={`flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isSelected
                      ? 'bg-emerald-600 text-white'
                      : isFlagship && isLocked
                      ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                      : isLocked
                      ? 'bg-slate-200/80 text-slate-500'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-700'
                  }`}
                >
                  {getSpeciesIcon(species.iconName, 'size-4.5 sm:size-5')}
                </div>

                {isLocked ? (
                  <div
                    title={servicePricing.badge}
                    className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-black shadow-2xs min-w-0 max-w-[calc(100%-2.5rem)] truncate ${
                      isFlagship
                        ? 'bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 text-slate-950 border border-amber-200'
                        : 'bg-amber-400 text-slate-950'
                    }`}
                  >
                    <Lock className="size-2.5 text-slate-950 shrink-0" />
                    <span className="truncate">{isFlagship ? `👑 ${servicePricing.badge}` : servicePricing.badge}</span>
                  </div>
                ) : !isActivated ? (
                  <span className="rounded-md bg-emerald-600 text-white px-1.5 py-0.5 text-[10px] font-black shadow-2xs shrink-0">
                    {lang === 'ar'
                      ? 'مجاني'
                      : lang === 'zh'
                      ? '免费'
                      : lang === 'fr'
                      ? 'GRATUIT'
                      : lang === 'es'
                      ? 'GRATIS'
                      : lang === 'de'
                      ? 'FREI'
                      : 'FREE'}
                  </span>
                ) : (
                  <span className="text-[11px] font-medium text-slate-400 min-w-0 truncate">
                    {getSpeciesUnit(species)}
                  </span>
                )}
              </div>

              <div className={`w-full min-w-0 font-bold text-xs sm:text-sm line-clamp-1 ${isFlagship && isLocked ? 'text-amber-300' : 'text-slate-900'}`}>
                {getSpeciesName(species)}
              </div>

              <div className={`w-full min-w-0 text-[11px] line-clamp-1 mt-0.5 ${isFlagship && isLocked ? 'text-slate-300' : 'text-slate-500'}`}>
                {getSpeciesDesc(species)}
              </div>

              <div className={`mt-2.5 flex w-full min-w-0 items-center justify-between gap-1.5 border-t pt-1.5 text-[10px] ${isFlagship && isLocked ? 'border-slate-700 text-amber-200/80' : 'border-slate-100/80 text-slate-400'}`}>
                {isFlagship && isLocked ? (
                  <>
                    <span className="truncate">{lang === 'ar' ? 'حصري سري' : 'EXCLUSIVE'}</span>
                    <span className="shrink-0">{servicePricing.priceText}</span>
                  </>
                ) : isFeedRationIcon(species) ? (
                  <>
                    <span className="truncate">FCR: {species.defaultFcr}</span>
                    <span className="shrink-0">{species.proteinRange[0]}-{species.proteinRange[1]}% P</span>
                  </>
                ) : getIconDomain(species) === 'offgrid' ? (
                  <>
                    <span className="truncate">{lang === 'ar' ? '0 كهرباء / هندسي' : '0-Power Engineering'}</span>
                    <span className="truncate">{getSpeciesUnit(species)}</span>
                  </>
                ) : species.id === 'beekeeper_calendar' ? (
                  <>
                    <span className="truncate">{lang === 'ar' ? 'روزنامة + تنبيهات' : lang === 'fr' ? 'Calendrier + Alertes' : lang === 'zh' ? '工作历 + 智能提醒' : 'Almanac & Alerts'}</span>
                    <span className="truncate">{getSpeciesUnit(species)}</span>
                  </>
                ) : species.id === 'circular_farm_hub' ? (
                  <>
                    <span className="truncate">{lang === 'ar' ? 'دائرة متكاملة + تقويم' : 'Circular Loop & Calendar'}</span>
                    <span className="truncate">{getSpeciesUnit(species)}</span>
                  </>
                ) : species.id === 'protected_vegetables' ? (
                  <>
                    <span className="truncate">{lang === 'ar' ? 'دفيئة وخضر ITCMI' : 'ITCMI Protected Veg'}</span>
                    <span className="truncate">{getSpeciesUnit(species)}</span>
                  </>
                ) : getIconDomain(species) === 'agro' ? (
                  <>
                    <span className="truncate">{lang === 'ar' ? 'تصنيع ومردود' : 'Agro-Processing'}</span>
                    <span className="truncate">{getSpeciesUnit(species)}</span>
                  </>
                ) : getIconDomain(species) === 'hatchery' ? (
                  <>
                    <span className="truncate">{lang === 'ar' ? 'تفقيس وحضانة' : 'Hatchery'}</span>
                    <span className="truncate">{getSpeciesUnit(species)}</span>
                  </>
                ) : (
                  <>
                    <span className="truncate">{lang === 'ar' ? 'زراعة وإنتاج حيوي' : 'Bio-Production'}</span>
                    <span className="truncate">{getSpeciesUnit(species)}</span>
                  </>
                )}
              </div>

              {course && (
                isLocked ? (
                  <div className={`mt-2 w-full min-w-0 inline-flex items-center justify-between gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold ${
                    isFlagship
                      ? 'border-amber-400/50 bg-slate-800 text-amber-200'
                      : 'border-amber-300/90 bg-amber-50/90 text-amber-950'
                  }`}>
                    <span className="inline-flex min-w-0 flex-1 items-center gap-1">
                      <GraduationCap className={`size-4 sm:size-5 shrink-0 ${isFlagship ? 'text-amber-300' : 'text-slate-950 fill-slate-900'}`} />
                      <span className="truncate">
                        {isFlagship
                          ? (lang === 'ar' ? 'المخطط السري الحصري' : lang === 'zh' ? '绝密旗舰工程方案' : 'Exclusive Secret Blueprint')
                          : (lang === 'ar' ? 'يشمل كورس تدريبي' : lang === 'zh' ? '含配套培训课程' : 'Includes Course')}
                      </span>
                    </span>
                    <Lock className={`size-3 shrink-0 ${isFlagship ? 'text-amber-300' : 'text-amber-700'}`} />
                  </div>
                ) : onOpenCourse ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenCourse(species.id);
                    }}
                    className={`mt-2 w-full min-w-0 inline-flex items-center justify-between gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                      coursePct === 100
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                        : 'border-violet-200 bg-violet-50/90 text-violet-900 hover:border-violet-400 hover:bg-violet-100'
                    }`}
                  >
                    <span className="inline-flex min-w-0 flex-1 items-center gap-1">
                      <GraduationCap className="size-4 sm:size-5 text-slate-950 fill-slate-900 shrink-0" />
                      <span className="truncate">
                        {lang === 'ar' ? 'الكورس المدمج' : lang === 'zh' ? '内置专业课程' : 'Icon Course'}
                      </span>
                    </span>
                    {coursePct === 100 ? (
                      <Check className="size-3.5 text-emerald-600 shrink-0" />
                    ) : coursePct > 0 ? (
                      <span className="text-violet-800 font-extrabold shrink-0">{coursePct}%</span>
                    ) : (
                      <span className="text-[10px] font-extrabold text-violet-700 shrink-0">
                        {lang === 'ar' ? 'افتح' : lang === 'zh' ? '打开' : 'Open'}
                      </span>
                    )}
                  </button>
                ) : null
              )}
            </div>
          );
        })}
      </div>
      )}
    </div>
  );
};
