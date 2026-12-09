import { FeedIngredient } from '../data/ingredientsData';

export interface IngredientUserConfig {
  ingredient: FeedIngredient;
  enabled: boolean;
  pricePerKg: number;
  maxPctOverride?: number;
}

export interface RationMixItem {
  ingredient: FeedIngredient;
  percentage: number; // e.g. 54.5
  kgForBatch: number; // e.g. 545.0 for 1000 kg batch
  costContributionPerKg: number;
  batchCostContribution: number;
}

export interface RationSolution {
  items: RationMixItem[];
  batchSizeKg: number;
  achievedProtein: number;
  achievedEnergy: number;
  achievedFiber: number;
  achievedFat: number;
  achievedCalcium: number;
  achievedPhosphorus: number;
  targetProtein: number;
  targetEnergy: number;
  costPerKg: number;
  batchTotalCost: number;
  costPer50KgBag: number;
  feasibleTargetMet: boolean;
}

/**
 * Constrained Least-Cost Ration Formulator
 * Finds a 100% ingredient blend respecting min/max inclusion bounds
 * while minimizing total cost per kg and meeting target protein & energy.
 */
export function solveLeastCostRation(params: {
  configs: IngredientUserConfig[];
  targetProtein: number;
  targetEnergy: number;
  batchSizeKg: number;
  speciesCategory: 'land' | 'aquatic' | 'specialty' | 'crops' | 'agro' | 'offgrid';
}): RationSolution | null {
  const { configs, targetProtein, targetEnergy, batchSizeKg, speciesCategory } = params;

  const active = configs
    .filter((c) => c.enabled)
    .map((c) => {
      let maxPct = c.maxPctOverride ?? c.ingredient.maxPct;
      let minPct = c.ingredient.minPct;

      // Category-safe nutritional constraints
      if (speciesCategory === 'aquatic') {
        // Fish rations cannot handle excessive crude fiber
        if (c.ingredient.id === 'alfalfa_hay') maxPct = Math.min(maxPct, 10);
        if (c.ingredient.id === 'wheat_bran') maxPct = Math.min(maxPct, 18);
        if (c.ingredient.id === 'limestone') {
          minPct = 0;
          maxPct = Math.min(maxPct, 2);
        }
      } else if (speciesCategory === 'land') {
        if (c.ingredient.id === 'fish_meal_60') maxPct = Math.min(maxPct, 8);
      }

      return {
        ingredient: c.ingredient,
        price: Math.max(0, c.pricePerKg),
        minPct,
        maxPct: Math.max(minPct, maxPct),
      };
    });

  if (active.length === 0) return null;

  // Ensure sum of minimums <= 100 and sum of maximums >= 100
  const n = active.length;
  const mins = active.map((a) => a.minPct);
  const maxs = active.map((a) => a.maxPct);

  const sumMin = mins.reduce((s, v) => s + v, 0);
  if (sumMin > 100) {
    const scale = 100 / sumMin;
    for (let i = 0; i < n; i++) mins[i] *= scale;
  }

  const sumMax = maxs.reduce((s, v) => s + v, 0);
  if (sumMax < 100) {
    // Relax max constraints proportionally so a 100% blend exists
    const scale = 100 / Math.max(1, sumMax);
    for (let i = 0; i < n; i++) maxs[i] = Math.min(100, maxs[i] * scale + 0.5);
  }

  // Initialize weights at minimums and distribute remaining proportionally toward cheapest balanced core
  const weights = [...mins];
  let rem = 100 - weights.reduce((s, v) => s + v, 0);

  // Fill remaining evenly within max bounds
  let safety = 0;
  while (rem > 0.001 && safety < 200) {
    safety++;
    let distributed = 0;
    const eligible = [];
    for (let i = 0; i < n; i++) {
      if (weights[i] < maxs[i] - 0.001) eligible.push(i);
    }
    if (eligible.length === 0) break;
    const share = rem / eligible.length;
    for (const idx of eligible) {
      const add = Math.min(share, maxs[idx] - weights[idx]);
      weights[idx] += add;
      distributed += add;
    }
    rem -= distributed;
  }

  const evaluate = (w: number[]) => {
    let protein = 0;
    let energy = 0;
    let fiber = 0;
    let fat = 0;
    let calcium = 0;
    let phosphorus = 0;
    let cost = 0;

    for (let i = 0; i < n; i++) {
      const frac = w[i] / 100;
      const ing = active[i].ingredient;
      protein += frac * ing.protein;
      energy += frac * ing.energy;
      fiber += frac * ing.fiber;
      fat += frac * ing.fat;
      calcium += frac * ing.calcium;
      phosphorus += frac * ing.phosphorus;
      cost += frac * active[i].price;
    }

    // Penalty for falling short on protein, energy, or excessive fiber (for poultry/fish)
    const proteinDeficit = Math.max(0, targetProtein - protein);
    const proteinExcess = Math.max(0, protein - (targetProtein + 3.0));
    const energyDeficit = Math.max(0, targetEnergy - energy) / 100;
    const fiberLimit = speciesCategory === 'aquatic' ? 8 : 14;
    const fiberExcess = Math.max(0, fiber - fiberLimit);

    // Objective: strictly minimize cost while enforcing nutritional targets via steep smooth penalty
    const penalty =
      proteinDeficit * proteinDeficit * 8.0 +
      proteinDeficit * 2.5 +
      proteinExcess * 0.12 +
      energyDeficit * energyDeficit * 1.4 +
      energyDeficit * 0.4 +
      fiberExcess * 0.35;

    return {
      objective: cost + penalty,
      cost,
      protein,
      energy,
      fiber,
      fat,
      calcium,
      phosphorus,
    };
  };

  // Multi-step coordinate swap optimization (guarantees sum(weights) === 100 and min <= w <= max)
  const steps = [5.0, 2.0, 0.5, 0.1];
  let bestEval = evaluate(weights);

  for (const step of steps) {
    let improved = true;
    let iter = 0;
    while (improved && iter < 150) {
      improved = false;
      iter++;
      for (let i = 0; i < n; i++) {
        if (weights[i] + 0.001 >= maxs[i]) continue;
        for (let j = 0; j < n; j++) {
          if (i === j || weights[j] - 0.001 <= mins[j]) continue;

          const delta = Math.min(step, maxs[i] - weights[i], weights[j] - mins[j]);
          if (delta <= 0.001) continue;

          weights[i] += delta;
          weights[j] -= delta;
          const nextEval = evaluate(weights);

          if (nextEval.objective < bestEval.objective - 1e-6) {
            bestEval = nextEval;
            improved = true;
          } else {
            weights[i] -= delta;
            weights[j] += delta;
          }
        }
      }
    }
  }

  // Round cleanly to 0.1% while keeping sum = 100.0
  const rounded = weights.map((w) => Math.round(w * 10) / 10);
  const diff = Math.round((100 - rounded.reduce((s, v) => s + v, 0)) * 10) / 10;
  if (Math.abs(diff) > 0) {
    let maxIdx = 0;
    for (let i = 1; i < n; i++) {
      if (rounded[i] > rounded[maxIdx]) maxIdx = i;
    }
    rounded[maxIdx] = Math.max(0, Math.round((rounded[maxIdx] + diff) * 10) / 10);
  }

  const finalEval = evaluate(rounded);

  const items: RationMixItem[] = active
    .map((a, idx) => {
      const pct = rounded[idx];
      const kgForBatch = Math.round(((pct / 100) * batchSizeKg) * 10) / 10;
      const costPerKgContrib = (pct / 100) * a.price;
      return {
        ingredient: a.ingredient,
        percentage: pct,
        kgForBatch,
        costContributionPerKg: Math.round(costPerKgContrib * 1000) / 1000,
        batchCostContribution: Math.round(kgForBatch * a.price * 100) / 100,
      };
    })
    .filter((item) => item.percentage > 0)
    .sort((a, b) => b.percentage - a.percentage);

  const feasibleTargetMet =
    finalEval.protein >= targetProtein - 1.2 &&
    finalEval.energy >= targetEnergy - 180;

  return {
    items,
    batchSizeKg,
    achievedProtein: Math.round(finalEval.protein * 10) / 10,
    achievedEnergy: Math.round(finalEval.energy),
    achievedFiber: Math.round(finalEval.fiber * 10) / 10,
    achievedFat: Math.round(finalEval.fat * 10) / 10,
    achievedCalcium: Math.round(finalEval.calcium * 100) / 100,
    achievedPhosphorus: Math.round(finalEval.phosphorus * 100) / 100,
    targetProtein,
    targetEnergy,
    costPerKg: Math.round(finalEval.cost * 1000) / 1000,
    batchTotalCost: Math.round(finalEval.cost * batchSizeKg * 100) / 100,
    costPer50KgBag: Math.round(finalEval.cost * 50 * 100) / 100,
    feasibleTargetMet,
  };
}
