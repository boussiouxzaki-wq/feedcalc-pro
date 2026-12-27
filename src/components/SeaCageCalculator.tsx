import React, { useMemo, useState } from 'react';
import { Anchor, AlertTriangle, CheckCircle2, Waves, ShieldAlert } from 'lucide-react';
import { Language } from '../types';

interface SeaCageCalculatorProps {
  lang: Language;
}

/**
 * Practical sizing & mooring-safety estimator for circular floating HDPE marine cages.
 */
export const SeaCageCalculator: React.FC<SeaCageCalculatorProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [diameter, setDiameter] = useState('16');
  const [netDepth, setNetDepth] = useState('8');
  const [density, setDensity] = useState('18');
  const [currentSpeed, setCurrentSpeed] = useState('0.35');

  const calc = useMemo(() => {
    const d = Math.max(4, Math.min(60, parseFloat(diameter) || 16));
    const h = Math.max(2, Math.min(30, parseFloat(netDepth) || 8));
    const dens = Math.max(5, Math.min(35, parseFloat(density) || 18));
    const cur = Math.max(0.05, Math.min(2.0, parseFloat(currentSpeed) || 0.35));

    const radius = d / 2;
    const circumference = Math.PI * d;
    const nominalVol = Math.PI * radius * radius * h;

    // Approximate current-induced net-bag volume retention factor
    const retention = cur <= 0.25 ? 0.96 : cur <= 0.5 ? 0.88 : cur <= 0.8 ? 0.76 : 0.62;
    const effectiveVol = nominalVol * retention;

    const capacityKg = effectiveVol * dens;
    const capacityTons = capacityKg / 1000;
    const fishCount400g = Math.round(capacityKg / 0.4);

    // Seabed clearance guidance: keep bottom of net well clear of sediments
    const minSiteDepth = Math.ceil(h + Math.max(6, h * 0.75));
    const anchorRadius = Math.round(minSiteDepth * 2.5 + d * 0.7);
    const foulingSwapDays = cur < 0.2 ? '12–18' : cur < 0.5 ? '18–25' : '25–35';
    const isHighCurrent = cur > 0.65;

    return {
      d,
      h,
      dens,
      cur,
      circumference,
      nominalVol,
      effectiveVol,
      retentionPct: Math.round(retention * 100),
      capacityTons,
      fishCount400g,
      minSiteDepth,
      anchorRadius,
      foulingSwapDays,
      isHighCurrent,
    };
  }, [diameter, netDepth, density, currentSpeed]);

  return (
    <div className="rounded-2xl border border-sky-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Anchor className="size-4 text-sky-700 shrink-0" />
            <span>
              {isAr
                ? 'حاسبة هندسة الأقفاص البحرية العائمة (HDPE) ونظام الإرساء'
                : 'Floating HDPE Sea-Cage & Grid Mooring Estimator'}
            </span>
          </h3>
          <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
            {isAr
              ? 'قدّر الحجم الفعّال للقفص بعد أثر التيار، والطاقة الاستيعابية (طن)، وأدنى عمق للموقع، ومسافة المراسي والشباك.'
              : 'Estimate effective net volume under current, biomass capacity, minimum seabed clearance, and anchor scope.'}
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-extrabold ${
            calc.isHighCurrent
              ? 'border-amber-300 bg-amber-50 text-amber-900'
              : 'border-emerald-300 bg-emerald-50 text-emerald-900'
          }`}
        >
          {calc.isHighCurrent ? (
            <AlertTriangle className="size-3.5 shrink-0" />
          ) : (
            <CheckCircle2 className="size-3.5 shrink-0" />
          )}
          <span>
            {calc.isHighCurrent
              ? isAr
                ? 'تيار قوي — يلزم أنبوب ثقل ومرساة مزدوجة'
                : 'Strong current — reinforced weights & moorings'
              : isAr
              ? 'موقع متوازن ومناسب للأقفاص العائمة'
              : 'Balanced floating-cage regime'}
          </span>
        </span>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <label className="block space-y-1">
          <span className="text-[11px] font-bold text-slate-700">
            {isAr ? 'قطر القفص HDPE (م)' : 'Cage Diameter (m)'}
          </span>
          <input
            type="number"
            min="4"
            max="60"
            step="1"
            value={diameter}
            onChange={(e) => setDiameter(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-600 focus:outline-none tabular-nums"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-bold text-slate-700">
            {isAr ? 'عمق الشبكة (م)' : 'Net Depth (m)'}
          </span>
          <input
            type="number"
            min="2"
            max="30"
            step="0.5"
            value={netDepth}
            onChange={(e) => setNetDepth(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-600 focus:outline-none tabular-nums"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-bold text-slate-700">
            {isAr ? 'كثافة الحصاد (كجم/م³)' : 'Target Density (kg/m³)'}
          </span>
          <input
            type="number"
            min="5"
            max="35"
            step="1"
            value={density}
            onChange={(e) => setDensity(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-600 focus:outline-none tabular-nums"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-bold text-slate-700">
            {isAr ? 'سرعة التيار القصوى (م/ث)' : 'Peak Current (m/s)'}
          </span>
          <input
            type="number"
            min="0.05"
            max="2.0"
            step="0.05"
            value={currentSpeed}
            onChange={(e) => setCurrentSpeed(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-600 focus:outline-none tabular-nums"
          />
        </label>
      </div>

      {/* Results Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3">
          <div className="text-[11px] font-bold text-sky-800">
            {isAr ? 'الحجم الفعّال (بعد التيار)' : 'Effective Volume'}
          </div>
          <div className="text-lg font-black text-sky-950 tabular-nums mt-0.5">
            {Math.round(calc.effectiveVol).toLocaleString()} <span className="text-xs font-bold">m³</span>
          </div>
          <div className="text-[10px] font-semibold text-sky-800/80 mt-0.5">
            {isAr
              ? `محيط ${calc.circumference.toFixed(0)} م • احتفاظ ${calc.retentionPct}%`
              : `${calc.circumference.toFixed(0)}m ring • ${calc.retentionPct}% kept`}
          </div>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
          <div className="text-[11px] font-bold text-emerald-800">
            {isAr ? 'السعة القصوى للتسمين' : 'Harvest Capacity'}
          </div>
          <div className="text-lg font-black text-emerald-950 tabular-nums mt-0.5">
            {calc.capacityTons.toFixed(1)} <span className="text-xs font-bold">{isAr ? 'طن' : 't'}</span>
          </div>
          <div className="text-[10px] font-semibold text-emerald-800/80 mt-0.5">
            {isAr
              ? `≈ ${calc.fishCount400g.toLocaleString()} سمكة (400 جم)`
              : `≈ ${calc.fishCount400g.toLocaleString()} fish @ 400g`}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
            <Waves className="size-3.5 shrink-0 text-sky-700" />
            <span>{isAr ? 'أدنى عمق للموقع' : 'Min Site Depth'}</span>
          </div>
          <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">
            ≥ {calc.minSiteDepth} <span className="text-xs font-bold">m</span>
          </div>
          <div className="text-[10px] font-semibold text-slate-500 mt-0.5">
            {isAr ? `نطاق المرساة ≈ ${calc.anchorRadius} م` : `Anchor scope ≈ ${calc.anchorRadius} m`}
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
          <div className="text-[11px] font-bold text-amber-800">
            {isAr ? 'تبديل/تنظيف الشباك' : 'Net Swap Interval'}
          </div>
          <div className="text-lg font-black text-amber-950 tabular-nums mt-0.5">
            {calc.foulingSwapDays} <span className="text-xs font-bold">{isAr ? 'يوم' : 'days'}</span>
          </div>
          <div className="text-[10px] font-semibold text-amber-800/80 mt-0.5">
            {isAr ? 'لتفادي انسداد التيار ونقص DO' : 'Prevents fouling DO drop'}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 flex items-start gap-2 leading-relaxed">
        <ShieldAlert className="size-4 text-sky-700 shrink-0 mt-0.5" />
        <span>
          {isAr
            ? 'نصيحة هندسية أولية: في الأقفاص البحرية العائمة (HDPE) استخدم حلقة أثقال سفلية (Sinker Tube) للحفاظ على شكل وحجم الشبكة أمام التيار، واربط المراسي بشبكة إرساء متكاملة (Grid Mooring) مع ألواح ربط مثلثية وأغلال وسلاسل فحص دورية بالغوص. يجب اعتماد التصميم النهائي للإرساء من مهندس بحري حسب ارتفاع الأمواج ونوع القاع (رملي/صخري/طيني).'
            : 'Field guidance: fit a bottom sinker tube to preserve rearing-net volume against current drag, tie collars into an engineered grid mooring (anchors, chains, shackles, triangular connection plates), and inspect chafing points via routine dives. Final mooring specs must be certified by a marine engineer for local wave heights and seabed type.'}
        </span>
      </div>
    </div>
  );
};
