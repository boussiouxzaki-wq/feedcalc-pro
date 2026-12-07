export interface BatchLogEntry {
  id: string;
  date: string;
  dayNumber: number;
  feedUsedKg: number;
  mortalityCount: number;
  avgWeightKg: number;
  notes?: string;
}

export interface FarmBatch {
  id: string;
  speciesId: string;
  title: string;
  startDate: string;
  initialCount: number;
  stockPurchaseCost: number;
  otherCosts: number;
  feedCostPerKg: number;
  expectedSalePricePerKg: number;
  currency: string;
  targetFcr: number;
  logs: BatchLogEntry[];
}

export interface BatchMetrics {
  survivingCount: number;
  totalMortality: number;
  mortalityPct: number;
  totalFeedConsumedKg: number;
  latestAvgWeightKg: number;
  totalBiomassKg: number;
  actualFcr: number;
  fcrDriftPct: number;
  fcrStatus: 'optimal' | 'watch' | 'alert';
  totalFeedCost: number;
  totalInvestedCost: number;
  projectedRevenue: number;
  projectedNetProfit: number;
  roiPct: number;
  breakEvenPricePerKg: number;
}

const BATCHES_STORAGE_KEY = 'feedcalc_farm_batches_v1';

export function loadFarmBatches(): FarmBatch[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(BATCHES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFarmBatches(batches: FarmBatch[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BATCHES_STORAGE_KEY, JSON.stringify(batches));
  } catch {}
}

export function computeBatchMetrics(batch: FarmBatch): BatchMetrics {
  const totalMortality = batch.logs.reduce((s, l) => s + (l.mortalityCount || 0), 0);
  const survivingCount = Math.max(0, batch.initialCount - totalMortality);
  const mortalityPct = batch.initialCount > 0 ? (totalMortality / batch.initialCount) * 100 : 0;

  const totalFeedConsumedKg = batch.logs.reduce((s, l) => s + (l.feedUsedKg || 0), 0);

  // Latest logged non-zero average weight
  const sortedByDay = [...batch.logs].sort((a, b) => a.dayNumber - b.dayNumber || a.date.localeCompare(b.date));
  let latestAvgWeightKg = 0;
  for (let i = sortedByDay.length - 1; i >= 0; i--) {
    if (sortedByDay[i].avgWeightKg > 0) {
      latestAvgWeightKg = sortedByDay[i].avgWeightKg;
      break;
    }
  }

  const totalBiomassKg = survivingCount * latestAvgWeightKg;
  const actualFcr = totalBiomassKg > 0 && totalFeedConsumedKg > 0 ? totalFeedConsumedKg / totalBiomassKg : 0;
  const fcrDriftPct =
    actualFcr > 0 && batch.targetFcr > 0
      ? ((actualFcr - batch.targetFcr) / batch.targetFcr) * 100
      : 0;

  let fcrStatus: 'optimal' | 'watch' | 'alert' = 'optimal';
  if (fcrDriftPct > 15) fcrStatus = 'alert';
  else if (fcrDriftPct > 5) fcrStatus = 'watch';

  const totalFeedCost = totalFeedConsumedKg * batch.feedCostPerKg;
  const totalInvestedCost = batch.stockPurchaseCost + batch.otherCosts + totalFeedCost;
  const projectedRevenue = totalBiomassKg * batch.expectedSalePricePerKg;
  const projectedNetProfit = projectedRevenue - totalInvestedCost;
  const roiPct = totalInvestedCost > 0 ? (projectedNetProfit / totalInvestedCost) * 100 : 0;
  const breakEvenPricePerKg = totalBiomassKg > 0 ? totalInvestedCost / totalBiomassKg : 0;

  return {
    survivingCount,
    totalMortality,
    mortalityPct: Math.round(mortalityPct * 10) / 10,
    totalFeedConsumedKg: Math.round(totalFeedConsumedKg * 10) / 10,
    latestAvgWeightKg: Math.round(latestAvgWeightKg * 1000) / 1000,
    totalBiomassKg: Math.round(totalBiomassKg * 10) / 10,
    actualFcr: Math.round(actualFcr * 100) / 100,
    fcrDriftPct: Math.round(fcrDriftPct * 10) / 10,
    fcrStatus,
    totalFeedCost: Math.round(totalFeedCost * 100) / 100,
    totalInvestedCost: Math.round(totalInvestedCost * 100) / 100,
    projectedRevenue: Math.round(projectedRevenue * 100) / 100,
    projectedNetProfit: Math.round(projectedNetProfit * 100) / 100,
    roiPct: Math.round(roiPct * 10) / 10,
    breakEvenPricePerKg: Math.round(breakEvenPricePerKg * 100) / 100,
  };
}
