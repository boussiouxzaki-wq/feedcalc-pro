import React, { useState } from 'react';
import { Bird, Egg, Wheat, Milestone, TrendingUp, Fish, PiggyBank, Hexagon, Sparkles, Sun, Milk, Lock, Sprout, Leaf, Flower2, Snail, Waves, Trees, Dna, Droplets, Bug, Worm, GraduationCap, Check } from 'lucide-react';
import { Species, Language } from '../types';
import { SPECIES_LIST } from '../data/speciesData';
import { TRANSLATIONS } from '../utils/translations';
import { isSpeciesUnlocked } from '../utils/license';
import { CourseProgressMap, getCourseByIconId, getCourseCompletionPercent } from '../data/coursesData';
import { getLocalizedPlanPricing } from '../data/currencies';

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
  const [filter, setFilter] = useState<'all' | 'land' | 'aquatic' | 'specialty' | 'crops'>('all');
  const t = TRANSLATIONS[lang];
  const planPricing = getLocalizedPlanPricing(lang, undefined, currency);

  const filteredSpecies = SPECIES_LIST.filter((s) => {
    if (filter === 'all') return true;
    return s.category === filter;
  });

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
      default:
        return <Wheat className={className} />;
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Wheat className="size-4 text-emerald-600" />
            <span>{t.step1Title}</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.step1Desc}
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap items-center rounded-lg bg-slate-100 p-1 text-xs">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-md px-2.5 py-1 font-semibold transition-all cursor-pointer ${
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
            className={`rounded-md px-2.5 py-1 font-semibold transition-all cursor-pointer ${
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
            className={`rounded-md px-2.5 py-1 font-semibold transition-all cursor-pointer ${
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
            className={`rounded-md px-2.5 py-1 font-semibold transition-all cursor-pointer ${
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
            className={`rounded-md px-2.5 py-1 font-semibold transition-all cursor-pointer ${
              filter === 'crops'
                ? 'bg-white text-emerald-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterCrops}
          </button>
        </div>
      </div>

      {/* Grid of species options */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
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
              className={`group relative flex flex-col items-start rounded-xl border p-3 text-start transition-all cursor-pointer ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/50 shadow-xs ring-2 ring-emerald-600/20'
                  : isLocked
                  ? 'border-slate-200 bg-slate-50/60 hover:border-amber-400 hover:bg-amber-50/20'
                  : 'border-slate-200 bg-white hover:border-emerald-400 hover:bg-slate-50/70'
              }`}
            >
              {isLocked ? (
                <div
                  title={planPricing.singleBadge}
                  className="absolute top-2.5 end-2.5 flex items-center gap-1 rounded-md bg-amber-400 text-slate-950 px-1.5 py-0.5 text-[10px] font-black shadow-2xs"
                >
                  <Lock className="size-2.5 text-slate-950" />
                  <span>{planPricing.singleBadge}</span>
                </div>
              ) : !isActivated ? (
                <div className="absolute top-2.5 end-2.5 rounded-md bg-emerald-600 text-white px-1.5 py-0.5 text-[10px] font-black shadow-2xs">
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
                </div>
              ) : null}

              <div className="flex w-full items-center justify-between mb-2">
                <div
                  className={`flex size-9 items-center justify-center rounded-lg transition-colors ${
                    isSelected
                      ? 'bg-emerald-600 text-white'
                      : isLocked
                      ? 'bg-slate-200/80 text-slate-500'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-700'
                  }`}
                >
                  {getSpeciesIcon(species.iconName, 'size-5')}
                </div>
                {!isLocked && (
                  <span className="text-[11px] font-medium text-slate-400">
                    {getSpeciesUnit(species)}
                  </span>
                )}
              </div>

              <div className="font-bold text-sm text-slate-900 line-clamp-1">
                {getSpeciesName(species)}
              </div>

              <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                {getSpeciesDesc(species)}
              </div>

              <div className="mt-2.5 flex w-full items-center justify-between border-t border-slate-100/80 pt-1.5 text-[10px] text-slate-400">
                <span>FCR: {species.defaultFcr}</span>
                <span>{species.proteinRange[0]}-{species.proteinRange[1]}% P</span>
              </div>

              {course && (
                isLocked ? (
                  <div className="mt-2 w-full inline-flex items-center justify-between gap-1.5 rounded-lg border border-amber-300/90 bg-amber-50/90 px-2 py-1.5 text-[11px] font-bold text-amber-950">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <GraduationCap className="size-5 text-slate-950 fill-slate-900 shrink-0" />
                      <span className="truncate">
                        {lang === 'ar' ? 'يشمل كورس تدريبي' : lang === 'zh' ? '含配套培训课程' : 'Includes Course'}
                      </span>
                    </span>
                    <Lock className="size-3 text-amber-700 shrink-0" />
                  </div>
                ) : onOpenCourse ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenCourse(species.id);
                    }}
                    className={`mt-2 w-full inline-flex items-center justify-between gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                      coursePct === 100
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                        : 'border-violet-200 bg-violet-50/90 text-violet-900 hover:border-violet-400 hover:bg-violet-100'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <GraduationCap className="size-5 text-slate-950 fill-slate-900 shrink-0" />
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
    </div>
  );
};
