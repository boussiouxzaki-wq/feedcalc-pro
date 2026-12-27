import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Droplets, FlaskConical, Info } from 'lucide-react';
import { Language } from '../types';

interface AmmoniaRiskCalculatorProps {
  lang: Language;
}

/**
 * Computes un-ionized toxic ammonia (NH3) fraction using the standard
 * Emerson et al. (1975) freshwater thermodynamic equilibrium equation.
 */
function computeAmmoniaSplit(tanMgL: number, pH: number, tempC: number) {
  const tempK = tempC + 273.15;
  const pKa = 0.09018 + 2729.92 / tempK;
  const fractionNh3 = 1 / (1 + Math.pow(10, pKa - pH));
  const nh3MgL = tanMgL * fractionNh3;
  const nh4MgL = Math.max(0, tanMgL - nh3MgL);
  return {
    pKa,
    fractionPct: fractionNh3 * 100,
    nh3MgL,
    nh4MgL,
  };
}

export const AmmoniaRiskCalculator: React.FC<AmmoniaRiskCalculatorProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [tan, setTan] = useState('1.5');
  const [pH, setPH] = useState('8.2');
  const [temp, setTemp] = useState('28');

  const result = useMemo(() => {
    const tanVal = Math.max(0, Math.min(30, parseFloat(tan) || 0));
    const phVal = Math.max(5.5, Math.min(10.5, parseFloat(pH) || 7.5));
    const tempVal = Math.max(5, Math.min(42, parseFloat(temp) || 26));
    const split = computeAmmoniaSplit(tanVal, phVal, tempVal);

    let level: 'safe' | 'watch' | 'danger' | 'critical' = 'safe';
    if (split.nh3MgL >= 0.15) level = 'critical';
    else if (split.nh3MgL >= 0.05) level = 'danger';
    else if (split.nh3MgL >= 0.02) level = 'watch';

    return { tanVal, phVal, tempVal, ...split, level };
  }, [tan, pH, temp]);

  const badgeStyles = {
    safe: 'border-emerald-300 bg-emerald-50 text-emerald-900',
    watch: 'border-amber-300 bg-amber-50 text-amber-900',
    danger: 'border-rose-300 bg-rose-50 text-rose-900',
    critical: 'border-rose-400 bg-rose-100 text-rose-950',
  }[result.level];

  const levelLabel = isAr
    ? {
        safe: 'آمن للأسماك',
        watch: 'منطقة حذر ومراقبة',
        danger: 'خطر سمي على الخياشيم',
        critical: 'طوارئ — خطر نفوق حاد',
      }[result.level]
    : {
        safe: 'Safe range',
        watch: 'Watch closely',
        danger: 'Toxic gill stress',
        critical: 'Emergency mortality risk',
      }[result.level];

  const adviceText = isAr
    ? result.level === 'safe'
      ? 'الوضع آمن حالياً. واصل القياس مرتين أسبوعياً (بعد العصر وعند ذروة الحرارة) مع تجنب الإفراط في التسميد العضوي أو العلف غير المأكول.'
      : result.level === 'watch'
      ? 'ابدأ بمراقبة الـ pH عصراً (يرتفع مع التمثيل الضوئي للطحالب). خفّض كمية العلف مؤقتاً ولا تُضف الجير الحي/الزراعي عشوائياً لأنه يرفع الـ pH ويفاقم السمية.'
      : result.level === 'danger'
      ? 'نفّذ تبديلاً جزئياً مدروساً للماء بماء عذب متوازن، وخفّض التغذية مؤقتاً. انتبه: التهوية العنيفة وحدها قد تقلّب رواسب القاع وتزيد المشكلة، وتجنب إضافة الجير فوراً!'
      : 'أوقف التغذية والتسميد فوراً وابدأ بتجديد جزء من الماء تدريجياً لتخفيف التركيز السام، مع تشغيل تهوية سطحية لطيفة لا تقلّب طين القاع، واستشر طبيباً بيطرياً مائياً فوراً.'
    : result.level === 'safe'
    ? 'Currently within safe bounds. Keep checking afternoon pH (when photosynthesis peaks) and avoid excess uneaten pellets or raw manure.'
    : result.level === 'watch'
    ? 'Watch late-afternoon pH closely. Ease feeding slightly and avoid adding lime blindly—higher pH converts harmless NH₄⁺ into toxic NH₃.'
    : result.level === 'danger'
    ? 'Run a controlled partial water exchange and cut feed temporarily. Caution: vigorous bottom aeration alone can resuspend toxic sludge, and lime raises toxicity.'
    : 'Stop feeding and fertilization immediately, start controlled water exchange to dilute toxic NH₃, use gentle surface aeration (do not stir bottom mud), and call an aquatic vet.';

  return (
    <div className="rounded-2xl border border-sky-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <FlaskConical className="size-4 text-sky-700 shrink-0" />
            <span>
              {isAr
                ? 'حاسبة سمية الأمونيا السامة (NH₃ مقابل NH₄⁺)'
                : 'Toxic Ammonia (NH₃ vs NH₄⁺) Risk Calculator'}
            </span>
          </h3>
          <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
            {isAr
              ? 'احسب نسبة الأمونيا الغازية السامة فعلياً في الحوض حسب قراءة الكاشف (TAN)، والأس الهيدروجيني (pH)، ودرجة حرارة الماء.'
              : 'Convert field Total Ammonia Nitrogen (TAN) into actual toxic unionized NH₃ using pH and water temperature.'}
          </p>
        </div>
        <span className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-extrabold ${badgeStyles}`}>
          {result.level === 'safe' ? (
            <CheckCircle2 className="size-3.5 shrink-0" />
          ) : (
            <AlertTriangle className="size-3.5 shrink-0" />
          )}
          <span>{levelLabel}</span>
        </span>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="block space-y-1">
          <span className="text-[11px] font-bold text-slate-700">
            {isAr ? 'الأمونيا الكلية TAN (ملغ/لتر)' : 'Total Ammonia TAN (mg/L)'}
          </span>
          <input
            type="number"
            min="0"
            max="30"
            step="0.1"
            value={tan}
            onChange={(e) => setTan(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-600 focus:outline-none tabular-nums"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-bold text-slate-700">
            {isAr ? 'الأس الهيدروجيني pH (العصر)' : 'Water pH (Afternoon peak)'}
          </span>
          <input
            type="number"
            min="5.5"
            max="10.5"
            step="0.1"
            value={pH}
            onChange={(e) => setPH(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-600 focus:outline-none tabular-nums"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-bold text-slate-700">
            {isAr ? 'حرارة الماء (°م)' : 'Water Temperature (°C)'}
          </span>
          <input
            type="number"
            min="5"
            max="42"
            step="0.5"
            value={temp}
            onChange={(e) => setTemp(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-600 focus:outline-none tabular-nums"
          />
        </label>
      </div>

      {/* Results Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className={`rounded-xl border p-3 ${badgeStyles}`}>
          <div className="text-[11px] font-bold opacity-85">
            {isAr ? 'الأمونيا السامة (NH₃)' : 'Toxic NH₃'}
          </div>
          <div className="text-lg font-black tabular-nums mt-0.5">
            {result.nh3MgL.toFixed(3)} <span className="text-xs font-bold">mg/L</span>
          </div>
          <div className="text-[10px] font-bold opacity-80 mt-0.5">
            {isAr ? 'الحد الآمن: أقل من 0.05 mg/L' : 'Safe limit: < 0.05 mg/L'}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="text-[11px] font-bold text-slate-600">
            {isAr ? 'نسبة التحوّل للطور السام' : 'Toxic Fraction'}
          </div>
          <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">
            {result.fractionPct.toFixed(1)}%
          </div>
          <div className="text-[10px] font-semibold text-slate-500 mt-0.5">
            {isAr ? 'تتضاعف مع ارتفاع pH والحرارة' : 'Spikes sharply with pH & temp'}
          </div>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
          <div className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
            <Droplets className="size-3.5 shrink-0" />
            <span>{isAr ? 'الأمونيوم غير السام (NH₄⁺)' : 'Safer NH₄⁺'}</span>
          </div>
          <div className="text-lg font-black text-emerald-900 tabular-nums mt-0.5">
            {result.nh4MgL.toFixed(3)} <span className="text-xs font-bold">mg/L</span>
          </div>
          <div className="text-[10px] font-semibold text-emerald-800/80 mt-0.5">
            {isAr ? 'يبقى أقل خطورة ما دام pH < 8' : 'Predominates below pH 8.0'}
          </div>
        </div>
      </div>

      {/* Afternoon pH Warning & Action Advice */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5 text-xs text-slate-700 leading-relaxed">
        <div className="flex items-start gap-2 font-bold text-slate-900">
          <Info className="size-4 text-sky-700 shrink-0 mt-0.5" />
          <span>{adviceText}</span>
        </div>
        {result.phVal >= 8.0 && (
          <p className="text-[11px] font-bold text-amber-800 ps-6">
            {isAr
              ? '⚠️ تنبيه مهم: ارتفاع pH فوق 8.0 عصراً (بسبب نشاط التمثيل الضوئي للطحالب) يرفع سمية الأمونيا بحدة — لا تُضف الجير في هذه اللحظة لأن الجير يرفع pH أكثر!'
              : '⚠️ Afternoon pH ≥ 8.0 note: photosynthesis drives pH up in late afternoon, sharply amplifying toxic NH₃—do NOT apply lime during a high-pH spike.'}
          </p>
        )}
      </div>
    </div>
  );
};
