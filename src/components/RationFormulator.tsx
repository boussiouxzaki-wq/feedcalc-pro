import React, { useState, useMemo, useEffect } from 'react';
import {
  FlaskConical,
  Coins,
  Check,
  Copy,
  Sparkles,
  Lock,
  TrendingDown,
  RotateCcw,
  ArrowRight,
  Sliders,
} from 'lucide-react';
import { Species, FeedType, Language, CalculationInput } from '../types';
import { RAW_INGREDIENTS } from '../data/ingredientsData';
import { solveLeastCostRation, IngredientUserConfig } from '../utils/rationFormulator';
import { getCurrencySymbol, convertUsdToLocalApprox, getDefaultCurrencyForLang, getLocalizedPlanPricing } from '../data/currencies';
import { isProToolsUnlocked } from '../utils/license';
import { formatNum, normalizeDigits } from '../utils/translations';

interface RationFormulatorProps {
  species: Species;
  feedType: FeedType | null;
  input: CalculationInput;
  lang: Language;
  onApplyToCalculator: (params: {
    mixName: string;
    protein: string;
    energy: string;
    fiber: string;
    fat: string;
    costPerKg: string;
  }) => void;
  onRequirePro: (speciesId?: string) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

const PRICES_STORAGE_PREFIX = 'feedcalc_ingredient_prices_v2_';

function loadPricesForCurrency(currency: string): Record<string, string> {
  try {
    const saved = localStorage.getItem(`${PRICES_STORAGE_PREFIX}${currency}`);
    if (saved) return JSON.parse(saved);
  } catch {}
  const init: Record<string, string> = {};
  RAW_INGREDIENTS.forEach((ing) => {
    init[ing.id] = String(convertUsdToLocalApprox(ing.defaultPriceUsd, currency));
  });
  return init;
}

export const RationFormulator: React.FC<RationFormulatorProps> = ({
  species,
  feedType,
  input,
  lang,
  onApplyToCalculator,
  onRequirePro,
  onToast,
}) => {
  const isAr = lang === 'ar';
  const activeCurrency = input.currency || getDefaultCurrencyForLang(lang);
  const currencySymbol = getCurrencySymbol(activeCurrency, lang);
  const planPricing = getLocalizedPlanPricing(lang, undefined, activeCurrency);
  const proUnlocked = isProToolsUnlocked(species.id);

  const [batchSizeKg, setBatchSizeKg] = useState<number>(1000);
  const [targetProtein, setTargetProtein] = useState<string>(() =>
    String(feedType?.protein || species.proteinRange[0] || 18)
  );
  const [targetEnergy, setTargetEnergy] = useState<string>(() =>
    String(feedType?.energy || 2950)
  );

  // Sync targets when species or feedType changes
  useEffect(() => {
    if (feedType) {
      setTargetProtein(String(feedType.protein));
      setTargetEnergy(String(feedType.energy));
    } else {
      setTargetProtein(String(species.proteinRange[0]));
      setTargetEnergy('2900');
    }
  }, [species.id, feedType?.id]);

  // Saved local ingredient prices per currency + enabled states
  const [priceMap, setPriceMap] = useState<Record<string, string>>(() =>
    loadPricesForCurrency(activeCurrency)
  );

  useEffect(() => {
    setPriceMap(loadPricesForCurrency(activeCurrency));
  }, [activeCurrency]);

  const [enabledMap, setEnabledMap] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    RAW_INGREDIENTS.forEach((ing) => {
      if (ing.isCoreFree) {
        init[ing.id] = true;
      } else {
        // Auto-enable key protein/mineral helpers when Pro is active
        init[ing.id] = ['dicalcium_p', 'premix_vit', 'alfalfa_hay', 'azolla_dried', 'fish_meal_60'].includes(ing.id);
      }
    });
    return init;
  });

  const [copied, setCopied] = useState(false);

  const updatePrice = (id: string, val: string) => {
    const clean = normalizeDigits(val);
    setPriceMap((prev) => {
      const next = { ...prev, [id]: clean };
      try {
        localStorage.setItem(`${PRICES_STORAGE_PREFIX}${activeCurrency}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleIngredient = (id: string, isCoreFree?: boolean) => {
    if (!proUnlocked && !isCoreFree) {
      onRequirePro(species.id);
      return;
    }
    setEnabledMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetPricesToDefaults = () => {
    const init: Record<string, string> = {};
    RAW_INGREDIENTS.forEach((ing) => {
      init[ing.id] = String(convertUsdToLocalApprox(ing.defaultPriceUsd, activeCurrency));
    });
    setPriceMap(init);
    try {
      localStorage.setItem(`${PRICES_STORAGE_PREFIX}${activeCurrency}`, JSON.stringify(init));
    } catch {}
    onToast(isAr ? 'تمت استعادة الأسعار المرجعية الافتراضية' : 'Default prices restored', 'info');
  };

  const activeConfigs: IngredientUserConfig[] = useMemo(() => {
    return RAW_INGREDIENTS.map((ing) => {
      const allowed = proUnlocked || Boolean(ing.isCoreFree);
      const isEnabled = allowed && Boolean(enabledMap[ing.id]);
      const fallbackPrice = convertUsdToLocalApprox(ing.defaultPriceUsd, activeCurrency);
      const parsedPrice = parseFloat(priceMap[ing.id] ?? String(fallbackPrice));
      return {
        ingredient: ing,
        enabled: isEnabled,
        pricePerKg: !isNaN(parsedPrice) && parsedPrice >= 0 ? parsedPrice : fallbackPrice,
      };
    });
  }, [enabledMap, priceMap, proUnlocked, activeCurrency]);

  const solution = useMemo(() => {
    const tProt = Math.max(8, Math.min(55, parseFloat(targetProtein) || 18));
    const tEng = Math.max(1500, Math.min(4000, parseFloat(targetEnergy) || 2900));
    return solveLeastCostRation({
      configs: activeConfigs,
      targetProtein: tProt,
      targetEnergy: tEng,
      batchSizeKg,
      speciesCategory: species.category,
    });
  }, [activeConfigs, targetProtein, targetEnergy, batchSizeKg, species.category]);

  const rawCommercialCost = parseFloat(normalizeDigits(input.costPerKg || ''));
  const commercialCostKg =
    !isNaN(rawCommercialCost) && input.weightUnit === 'lb' && species.category !== 'offgrid'
      ? rawCommercialCost / 0.45359237
      : rawCommercialCost;
  const hasSavings =
    solution &&
    !isNaN(commercialCostKg) &&
    commercialCostKg > 0 &&
    commercialCostKg > solution.costPerKg;
  const savingsPerKg = hasSavings && solution ? commercialCostKg - solution.costPerKg : 0;
  const savingsPct = hasSavings && solution ? Math.round((savingsPerKg / commercialCostKg) * 100) : 0;

  const handleCopyMix = () => {
    if (!solution) return;
    const lines = solution.items.map(
      (item, idx) =>
        `${idx + 1}. ${item.ingredient.name[lang] || item.ingredient.name.en}: ${formatNum(item.kgForBatch, 1)} kg (${formatNum(item.percentage, 1)}%)`
    );
    const text = isAr
      ? `🧪 خلطة الأعلاف بأقل تكلفة — ${species.name}\nحجم الدفعة: ${batchSizeKg} كجم | البروتين المحقق: ${solution.achievedProtein}% | الطاقة: ${solution.achievedEnergy} kcal\nالتكلفة: ${currencySymbol}${formatNum(solution.costPerKg, 3)} / كجم (${currencySymbol}${formatNum(solution.costPer50KgBag, 2)} لكيس 50 كجم)\n------------------\n${lines.join('\n')}`
      : `🧪 Least-Cost Ration Mix — ${species.nameEn}\nBatch: ${batchSizeKg} kg | Protein: ${solution.achievedProtein}% | Energy: ${solution.achievedEnergy} kcal\nCost: ${currencySymbol}${formatNum(solution.costPerKg, 3)}/kg (${currencySymbol}${formatNum(solution.costPer50KgBag, 2)} per 50kg bag)\n------------------\n${lines.join('\n')}`;

    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    onToast(isAr ? 'تم نسخ جدول الخلطة العلفية' : 'Ration mix copied', 'success');
  };

  const handleApplyMix = () => {
    if (!solution) return;
    onApplyToCalculator({
      mixName: isAr ? `خلطة المزرعة (${solution.achievedProtein}% بروتين)` : `Farm Mix (${solution.achievedProtein}% CP)`,
      protein: String(solution.achievedProtein),
      energy: String(solution.achievedEnergy),
      fiber: String(solution.achievedFiber),
      fat: String(solution.achievedFat),
      costPerKg: String(solution.costPerKg),
    });
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <FlaskConical className="size-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                {isAr ? 'مكوّن خلطات الأعلاف بأقل تكلفة' : 'Least-Cost Ration Mix Formulator'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isAr
                  ? 'أدخل أسعار الخامات المتوفرة في سوقك المحلي ليحسب التطبيق أرخص خلطة تحقق البروتين والطاقة المطلوبين.'
                  : 'Enter your local raw ingredient prices to compute the lowest-cost balanced ration.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={resetPricesToDefaults}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 transition cursor-pointer"
          >
            <RotateCcw className="size-3.5" />
            <span>{isAr ? 'استعادة الأسعار' : 'Reset Prices'}</span>
          </button>
        </div>

        {/* Target Parameters & Batch Weight */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
            <label htmlFor="ration-target-protein" className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Sliders className="size-3.5 text-emerald-600" />
              <span>{isAr ? 'البروتين المطلوب (%)' : 'Target Protein (%)'}</span>
            </label>
            <input
              id="ration-target-protein"
              type="number"
              step="0.5"
              min="8"
              max="55"
              value={targetProtein}
              onChange={(e) => setTargetProtein(normalizeDigits(e.target.value))}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-extrabold text-slate-900 tabular-nums focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
            <label htmlFor="ration-target-energy" className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-amber-600" />
              <span>{isAr ? 'الطاقة المطلوبة (kcal/kg)' : 'Target Energy (kcal/kg)'}</span>
            </label>
            <input
              id="ration-target-energy"
              type="number"
              step="50"
              min="1500"
              max="4000"
              value={targetEnergy}
              onChange={(e) => setTargetEnergy(normalizeDigits(e.target.value))}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-extrabold text-slate-900 tabular-nums focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
            <span className="text-xs font-bold text-slate-700 block">
              {isAr ? 'وزن الخلطة الإجمالي' : 'Batch Weight'}
            </span>
            <div className="grid grid-cols-3 gap-1.5 pt-0.5">
              {[100, 500, 1000].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setBatchSizeKg(size)}
                  className={`rounded-lg py-2 text-xs font-extrabold tabular-nums transition cursor-pointer ${
                    batchSizeKg === size
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {size === 1000 ? (isAr ? '1 طن' : '1 Ton') : `${size} kg`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: Ingredients Selection + Optimized Recipe */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Raw Ingredients & Local Prices */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <Coins className="size-4 text-amber-600" />
              <span>{isAr ? 'الخامات المتوفرة وأسعارها المحلية' : 'Available Ingredients & Local Prices'}</span>
            </h3>
            {!proUnlocked && (
              <button
                type="button"
                onClick={() => onRequirePro(species.id)}
                className="inline-flex items-center gap-1 rounded-lg bg-amber-400 hover:bg-amber-500 px-2.5 py-1 text-[11px] font-black text-slate-950 transition cursor-pointer"
              >
                <Lock className="size-3" />
                <span>
                  {isAr
                    ? `فتح 16 خامة (${planPricing.singlePriceText})`
                    : lang === 'zh'
                    ? `解锁16种原料 (${planPricing.singlePriceText})`
                    : `Unlock All 16 (${planPricing.singlePriceText})`}
                </span>
              </button>
            )}
          </div>

          <div className="space-y-2 max-h-[460px] overflow-y-auto pe-1">
            {RAW_INGREDIENTS.map((ing) => {
              const isLocked = !proUnlocked && !ing.isCoreFree;
              const isEnabled = !isLocked && Boolean(enabledMap[ing.id]);

              return (
                <div
                  key={ing.id}
                  className={`flex items-center justify-between gap-2.5 rounded-xl border p-2.5 transition ${
                    isLocked
                      ? 'border-slate-200 bg-slate-50/70 opacity-85'
                      : isEnabled
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleIngredient(ing.id, ing.isCoreFree)}
                    className="flex items-center gap-2.5 text-start min-w-0 flex-1 cursor-pointer"
                  >
                    <div
                      className={`size-6 rounded-lg flex items-center justify-center shrink-0 transition ${
                        isLocked
                          ? 'bg-amber-100 text-amber-800'
                          : isEnabled
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-400 border border-slate-200'
                      }`}
                    >
                      {isLocked ? <Lock className="size-3.5" /> : isEnabled ? <Check className="size-3.5" /> : null}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {ing.name[lang] || ing.name.en}
                      </div>
                      <div className="text-[10px] text-slate-500 tabular-nums">
                        {ing.protein}% {isAr ? 'بروتين' : 'CP'} · {ing.energy} kcal · {ing.fiber}% {isAr ? 'ألياف' : 'CF'}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-[11px] font-bold text-slate-500">{currencySymbol}</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      disabled={isLocked}
                      value={priceMap[ing.id] ?? String(ing.defaultPriceUsd)}
                      onChange={(e) => updatePrice(ing.id, e.target.value)}
                      className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-extrabold text-slate-900 text-center tabular-nums focus:border-emerald-500 focus:outline-none disabled:bg-slate-100"
                    />
                    <span className="text-[10px] text-slate-400">/kg</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Optimized Recipe Output */}
        <div className="lg:col-span-6 rounded-2xl border border-emerald-500/30 bg-white p-4 sm:p-5 shadow-sm space-y-4">
          {solution ? (
            <>
              {/* Cost Headline Card */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold text-emerald-800 block">
                    {isAr ? 'تكلفة الكيلو الواحد بالخلطة المحسوبة' : 'Formulated Cost per kg'}
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-950 tabular-nums mt-0.5">
                    {currencySymbol}{formatNum(solution.costPerKg, 3)}{' '}
                    <span className="text-xs font-bold text-slate-500">/ kg</span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 mt-0.5 tabular-nums">
                    {isAr ? 'كيس 50 كجم:' : '50 kg bag:'} {currencySymbol}{formatNum(solution.costPer50KgBag, 2)} ·{' '}
                    {isAr ? `إجمالي (${batchSizeKg} كجم):` : `Batch (${batchSizeKg} kg):`} {currencySymbol}{formatNum(solution.batchTotalCost, 2)}
                  </div>
                </div>

                {hasSavings && (
                  <div className="rounded-xl border border-emerald-300 bg-white px-3 py-2 text-center shadow-2xs">
                    <div className="inline-flex items-center gap-1 text-xs font-black text-emerald-700">
                      <TrendingDown className="size-4" />
                      <span>{isAr ? `وفر ${savingsPct}%` : `Save ${savingsPct}%`}</span>
                    </div>
                    <div className="text-[10px] font-bold text-slate-500 tabular-nums">
                      -{currencySymbol}{formatNum(savingsPerKg * 1000, 1)} / {isAr ? 'طن' : 'Ton'}
                    </div>
                  </div>
                )}
              </div>

              {/* Nutrient Verification Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
                  <div className="text-[10px] text-slate-500">{isAr ? 'البروتين المحقق' : 'Protein'}</div>
                  <div className="text-sm font-black text-slate-900 tabular-nums">{solution.achievedProtein}%</div>
                  <div className="text-[10px] text-emerald-700 font-semibold tabular-nums">
                    {isAr ? `الهدف ${solution.targetProtein}%` : `Target ${solution.targetProtein}%`}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
                  <div className="text-[10px] text-slate-500">{isAr ? 'الطاقة المحققة' : 'Energy'}</div>
                  <div className="text-sm font-black text-slate-900 tabular-nums">{solution.achievedEnergy}</div>
                  <div className="text-[10px] text-slate-500 tabular-nums">kcal/kg</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
                  <div className="text-[10px] text-slate-500">{isAr ? 'الألياف' : 'Fiber'}</div>
                  <div className="text-sm font-black text-slate-900 tabular-nums">{solution.achievedFiber}%</div>
                  <div className="text-[10px] text-slate-500 tabular-nums">CF</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
                  <div className="text-[10px] text-slate-500">{isAr ? 'كالسيوم / فوسفور' : 'Ca / P'}</div>
                  <div className="text-sm font-black text-slate-900 tabular-nums">
                    {solution.achievedCalcium}% / {solution.achievedPhosphorus}%
                  </div>
                  <div className="text-[10px] text-slate-500">Minerals</div>
                </div>
              </div>

              {!solution.feasibleTargetMet && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-950">
                  {isAr
                    ? 'ملاحظة: الخامات المفعلة حالياً لا تكفي وحدها للوصول الكامل للهدف؛ فعّل مصدر بروتين أو طاقة إضافي (مثل جلوتين الذرة أو الزيت أو مسحوق السمك) لضبط النسبة 100%.'
                    : 'Note: Current active ingredients cannot fully hit target protein/energy. Enable an extra protein or energy source for exact balance.'}
                </div>
              )}

              {/* Exact Mixing Table */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold text-slate-800">
                  {isAr ? `جدول الوزن الدقيق لخلطة (${batchSizeKg} كجم):` : `Exact Batch Formula (${batchSizeKg} kg):`}
                </h4>

                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden">
                  {solution.items.map((item) => (
                    <div
                      key={item.ingredient.id}
                      className="flex items-center justify-between gap-3 bg-white px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 truncate">
                          {item.ingredient.name[lang] || item.ingredient.name.en}
                        </div>
                        <div className="text-[10px] text-slate-500 tabular-nums">
                          {formatNum(item.percentage, 1)}% · {currencySymbol}{formatNum(item.batchCostContribution, 2)}
                        </div>
                      </div>
                      <div className="text-sm font-black text-emerald-700 tabular-nums shrink-0">
                        {formatNum(item.kgForBatch, 1)} kg
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  id="btn-apply-ration-to-calc"
                  onClick={handleApplyMix}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition cursor-pointer"
                >
                  <span>{isAr ? 'تطبيق هذه الخلطة على الحاسبة' : 'Apply Mix to Calculator'}</span>
                  <ArrowRight className={`size-4 ${isAr ? 'rotate-180' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={handleCopyMix}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3.5 py-2.5 text-xs font-bold text-slate-800 transition cursor-pointer"
                >
                  {copied ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />}
                  <span>{isAr ? 'نسخ الخلطة' : 'Copy Mix'}</span>
                </button>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-xs text-slate-500">
              {isAr ? 'اختر خامة واحدة على الأقل لحساب الخلطة.' : 'Select at least one ingredient to formulate.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
