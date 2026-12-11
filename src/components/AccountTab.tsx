import React from 'react';
import {
  KeyRound,
  Zap,
  Sparkles,
  ShieldCheck,
  Phone,
  MessageSquare,
  Mail,
  Wifi,
  WifiOff,
  CheckCircle2,
  Lock,
  Eye,
  Sun,
  Moon,
} from 'lucide-react';
import { EyeComfortMode, Language } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { getLocalizedPlanPricing } from '../data/currencies';

interface AccountTabProps {
  lang: Language;
  currency?: string;
  isActivated: boolean;
  isOnline: boolean;
  onOpenActivation: () => void;
  onOpenCheckout: () => void;
  onOpenPricing: () => void;
  onOpenIpModal: () => void;
  onOpenAdmin: () => void;
  eyeMode: EyeComfortMode;
  onChangeEyeMode: (mode: EyeComfortMode) => void;
}

export const AccountTab: React.FC<AccountTabProps> = ({
  lang,
  currency,
  isActivated,
  isOnline,
  onOpenActivation,
  onOpenCheckout,
  onOpenPricing,
  onOpenIpModal,
  onOpenAdmin,
  eyeMode,
  onChangeEyeMode,
}) => {
  const t = TRANSLATIONS[lang];
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';
  const planPricing = getLocalizedPlanPricing(lang, undefined, currency);

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* License Status Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`size-11 rounded-2xl flex items-center justify-center shrink-0 ${
                isActivated
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              {isActivated ? (
                <CheckCircle2 className="size-6" />
              ) : (
                <Lock className="size-6" />
              )}
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                {isActivated
                  ? isAr
                    ? 'الترخيص الاحترافي مفعّل'
                    : 'Pro License Active'
                  : isAr
                  ? 'النسخة المجانية الذكية (4 أنواع أساسية)'
                  : 'Smart Free Mode (4 Core Species)'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isActivated
                  ? isAr
                    ? 'جميع الأيقونات والخلطات العلفية الـ16 والدفعات غير المحدودة مفتوحة بالكامل.'
                    : isZh
                    ? '所有养殖品类、16种原料最低成本配方及无限批次记录均已全面解锁。'
                    : 'All specialty species, 16-ingredient ration formulation & unlimited batches unlocked.'
                  : isAr
                  ? `دجاج اللحم والبياض والأغنام والبلطي مجانية. فعّل التخصصات والخلطات المتقدمة بـ ${planPricing.singleBadge} أو ${planPricing.vipBadge} VIP.`
                  : isZh
                  ? `肉鸡、蛋鸡、绵羊与罗非鱼永久免费。开通46个专业项目及高级版仅需 ${planPricing.singleBadge} 或全年VIP ${planPricing.vipBadge}。`
                  : `Broiler, Layer, Sheep & Tilapia are free. Unlock 46 specialty projects & full Pro tools for ${planPricing.singleBadge} or ${planPricing.vipBadge} VIP.`}
              </p>
            </div>
          </div>

          <span
            className={`rounded-xl px-2.5 py-1 text-[11px] font-black shrink-0 ${
              isActivated
                ? 'bg-emerald-600 text-white'
                : 'bg-amber-400 text-slate-950'
            }`}
          >
            {isActivated ? 'PRO' : 'FREE'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {!isActivated && (
            <button
              type="button"
              onClick={onOpenCheckout}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-3 text-xs shadow-xs transition cursor-pointer"
            >
              <Zap className="size-4 text-amber-300 fill-amber-300" />
              <span>
                {isAr
                  ? `تفعيل فوري بـ ${planPricing.singlePriceText}`
                  : isZh
                  ? `立即开通 (${planPricing.singlePriceText})`
                  : `Instant Unlock (${planPricing.singlePriceText})`}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenActivation}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-4 py-3 text-xs shadow-xs transition cursor-pointer"
          >
            <KeyRound className="size-4" />
            <span>{isAr ? 'إدخال كود التفعيل' : 'Enter Activation Key'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPricing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold px-4 py-3 text-xs transition cursor-pointer sm:col-span-2"
          >
            <Sparkles className="size-4 text-emerald-600" />
            <span>{t.goProBtn}</span>
          </button>
        </div>
      </div>

      {/* Eye Protection & Comfortable Reading Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="size-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <Eye className="size-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              {isAr ? 'حماية العينين والقراءة المريحة' : 'Eye Protection & Reading Comfort'}
            </h3>
            <p className="text-[11px] text-slate-500">
              {isAr
                ? 'تقليل الضوء الأزرق وسطوع الشاشة لقراءة الكورسات والتقارير براحة'
                : 'Reduce blue light and screen glare for comfortable reading'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onChangeEyeMode('off')}
            className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3 text-xs font-bold transition cursor-pointer ${
              eyeMode === 'off'
                ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Sun className="size-4 text-emerald-600" />
            <span>{isAr ? 'قياسي' : 'Standard'}</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeEyeMode('warm')}
            className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3 text-xs font-bold transition cursor-pointer ${
              eyeMode === 'warm'
                ? 'border-amber-500 bg-amber-100 text-amber-950 ring-2 ring-amber-400/30'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Eye className="size-4 text-amber-700" />
            <span>{isAr ? 'دافئ (فلتر)' : 'Warm Filter'}</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeEyeMode('night')}
            className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3 text-xs font-bold transition cursor-pointer ${
              eyeMode === 'night'
                ? 'border-indigo-500 bg-indigo-900 text-white ring-2 ring-indigo-400/30'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Moon className="size-4 text-amber-400" />
            <span>{isAr ? 'ليلي مريح' : 'Night Mode'}</span>
          </button>
        </div>
      </div>

      {/* Offline & App Status Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`size-10 rounded-xl flex items-center justify-center ${
              isOnline ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
            }`}
          >
            {isOnline ? <Wifi className="size-5" /> : <WifiOff className="size-5" />}
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-900">
              {isOnline
                ? isAr
                  ? 'متصل بالإنترنت — جاهز للعمل بدون إنترنت أيضاً'
                  : 'Online — Offline Cache Ready'
                : isAr
                ? 'وضع عدم الاتصال — الحسابات تعمل محلياً بالكامل'
                : 'Offline Mode — All Calculators Work Locally'}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {t.scientificallyGrounded}
            </div>
          </div>
        </div>
      </div>

      {/* Developer & Intellectual Property Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-semibold text-slate-500">{t.devBy}</div>
            <div className="text-sm font-extrabold text-slate-900">{t.devName}</div>
          </div>
          <button
            type="button"
            onClick={onOpenIpModal}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition cursor-pointer"
          >
            <ShieldCheck className="size-4 text-emerald-600" />
            <span>{t.ipBtn}</span>
          </button>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">{t.footerDisclaimer}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <a
            href="tel:+213655870392"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
          >
            <Phone className="size-3.5" />
            <span className="dir-ltr tabular-nums">+213655870392</span>
          </a>

          <a
            href="https://wa.me/213655870392"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition"
          >
            <MessageSquare className="size-3.5 text-emerald-600" />
            <span>{t.whatsapp}</span>
          </a>

          <a
            href="mailto:boussiouxzaki@gmail.com"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
          >
            <Mail className="size-3.5 text-emerald-600" />
            <span>{isAr ? 'البريد' : 'Email'}</span>
          </a>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span>Smart Feed Calculator © 2026</span>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="min-h-[36px] px-2 text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
          >
            {isAr ? 'لوحة المطور 🔑' : 'Developer Admin 🔑'}
          </button>
        </div>
      </div>
    </div>
  );
};
