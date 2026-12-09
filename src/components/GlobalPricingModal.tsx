import React from 'react';
import { X, Check, Star, ShieldCheck, Sparkles, Phone, Mail, Globe, ArrowRight, Building2 } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { getLocalizedPlanPricing } from '../data/currencies';
import { SPECIALTY_PAID_COUNT } from '../utils/license';

interface GlobalPricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currency?: string;
  onOpenCheckout?: (speciesId?: string) => void;
}

export const GlobalPricingModal: React.FC<GlobalPricingModalProps> = ({ 
  isOpen, 
  onClose, 
  lang,
  currency,
  onOpenCheckout 
}) => {
  const t = TRANSLATIONS[lang];
  const planPricing = getLocalizedPlanPricing(lang, undefined, currency);

  if (!isOpen) return null;

  const enterpriseInquiryHref = `https://wa.me/213655870392?text=${encodeURIComponent(
    'Hello ZAKARYA Bessioud (Freelance Software & App Developer), I am interested in Smart Feed Calculator Global Commercial License (Feed Mill Enterprise - $299). Please send details.'
  )}`;

  const isRtl = lang === 'ar';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-emerald-100 bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 px-5 sm:px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs text-white shadow-inner">
              <Globe className="size-5 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
                  {t.pricingModalTitle}
                </h2>
                <span className="rounded-full bg-amber-400/90 text-slate-950 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide">
                  Global
                </span>
              </div>
              <p className="text-xs text-emerald-100/90 line-clamp-1">
                {t.pricingModalSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/80 hover:bg-white/20 hover:text-white transition-colors cursor-pointer"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Subheading Intro */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-700">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="size-5 text-emerald-600 shrink-0" />
              <span>
                {lang === 'ar'
                  ? 'نموذج الترخيص التجاري المعتمد للاستخدام في المزارع الكبرى، مصانع الأعلاف، والمهندسين الاستشاريين عالمياً.'
                  : lang === 'zh'
                  ? '面向全球大型规模化养殖场、饲料加工工业企业及动物营养专家的商业授权体系。'
                  : lang === 'fr'
                  ? 'Modèle de licence commerciale pour élevages industriels, meuneries et consultants en nutrition.'
                  : lang === 'es'
                  ? 'Modelo de licencia comercial para granjas industriales, fábricas de pienso y nutricionistas.'
                  : 'Commercial licensing model for industrial livestock farms, feed mills, and nutritional consultants worldwide.'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
              <Star className="size-3.5 text-amber-500 fill-amber-500" />
              <span>Google Play Ready</span>
            </div>
          </div>

          {/* 3 Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Tier 1: Starter */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between space-y-4 hover:border-slate-300 transition shadow-2xs">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {lang === 'ar' ? 'النسخة الحرة' : lang === 'zh' ? '免费版' : 'Community'}
                </span>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-900">{planPricing.freePriceText}</span>
                  <span className="text-xs text-slate-500">
                    {lang === 'ar' ? 'مجاناً مدى الحياة' : lang === 'zh' ? '永久免费' : 'Free Forever'}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  {lang === 'ar'
                    ? 'دجاج اللحم، البياض، الأغنام والبلطي مجاناً مع حاسبة العمر والحرارة وكورسها + تجربة الخلطة والدفعة'
                    : lang === 'zh'
                    ? '肉鸡、蛋鸡、绵羊及罗非鱼永久免费使用，含智能日龄/温度曲线及内置课程'
                    : 'Broiler, Layer, Sheep & Tilapia free forever with smart curve, courses & demo ration/batch.'}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{lang === 'ar' ? 'تشغيل 100% بدون إنترنت' : lang === 'zh' ? '100% 离线运行' : '100% Offline operation'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{lang === 'ar' ? '4 حاسبات أساسية مجانية' : lang === 'zh' ? '4个核心品种免费计算' : '4 Core species calculators free'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{lang === 'ar' ? 'تصدير تقرير PDF علمي' : lang === 'zh' ? '标准 PDF 报告导出' : 'Standard PDF exports'}</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg bg-slate-100 py-2 text-center text-xs font-bold text-slate-700">
                {lang === 'ar' ? 'مفعّل حالياً' : lang === 'zh' ? '当前已启用' : 'Current Active Plan'}
              </div>
            </div>

            {/* Tier 2: Pro Single Species / VIP */}
            <div className="relative rounded-xl border-2 border-emerald-500 bg-gradient-to-b from-emerald-50/50 via-white to-white p-4 flex flex-col justify-between space-y-4 shadow-md">
              <div className="absolute -top-2.5 end-4">
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-black text-white uppercase tracking-wide shadow-xs">
                  {lang === 'ar' ? 'توليد الكود آلياً ⚡' : lang === 'zh' ? '自动发码激活 ⚡' : 'Auto Generated ⚡'}
                </span>
              </div>

              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="size-3 text-emerald-600" />
                  {lang === 'ar'
                    ? `النسخة الاحترافية (${planPricing.singlePriceText} أو ${planPricing.vipPriceText} VIP)`
                    : lang === 'zh'
                    ? `专业版 (${planPricing.singlePriceText} / ${planPricing.vipPriceText} VIP)`
                    : `Pro Species (${planPricing.singlePriceText} / ${planPricing.vipPriceText} VIP)`}
                </span>
                <div className="mt-1 flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-3xl font-black text-slate-900">{planPricing.singlePriceText}</span>
                  <span className="text-xs font-bold text-emerald-700">
                    {lang === 'ar'
                      ? `/ 3 أشهر (أو ${planPricing.vipPriceText} VIP لسنة كاملة)`
                      : lang === 'zh'
                      ? `/ 3个月（或 ${planPricing.vipPriceText} 全年VIP）`
                      : `/ ${planPricing.singlePeriodShort} (or ${planPricing.vipBadge} VIP)`}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  {lang === 'ar'
                    ? `يفتح أي أيقونة متخصصة لمدة 90 يوماً بـ ${planPricing.singlePriceText}، أو الباقة الشاملة VIP لسنة كاملة 365 يوماً بـ ${planPricing.vipPriceText} مع كل الميزات.`
                    : lang === 'zh'
                    ? `单品类授权90天仅需 ${planPricing.singlePriceText}，或 ${planPricing.vipPriceText} 开通365天全年VIP，解锁全部${SPECIALTY_PAID_COUNT}个项目、16种原料及无限批次记录。`
                    : `Unlocks specialty icons for 90 days (${planPricing.singlePriceText}), or All-Access VIP for 365 days (${planPricing.vipPriceText}) with all 16 ingredients & unlimited batches.`}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-slate-700 border-t border-emerald-100 pt-3">
                  <li className="flex items-center gap-2 font-medium">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{lang === 'ar' ? 'مكوّن خلطات 16 خامة بأرخص سعر' : lang === 'zh' ? '16种原料最低成本配方优化器' : 'Full 16-ingredient least-cost ration'}</span>
                  </li>
                  <li className="flex items-center gap-2 font-medium">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{lang === 'ar' ? 'دفعات أرباح ومعامل FCR بلا حدود' : lang === 'zh' ? '无限批次利润与料肉比 FCR 追踪' : 'Unlimited batch profit & FCR logs'}</span>
                  </li>
                  <li className="flex items-center gap-2 font-medium">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{lang === 'ar' ? `فتح ${SPECIALTY_PAID_COUNT} مشروعاً متخصصاً وكورساتها` : lang === 'zh' ? `解锁${SPECIALTY_PAID_COUNT}项专业养殖项目及配套课程` : `${SPECIALTY_PAID_COUNT} specialty projects + courses`}</span>
                  </li>
                  <li className="flex items-center gap-2 font-medium">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{planPricing.paymentMethodsLabel}</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onOpenCheckout) {
                    onOpenCheckout();
                  }
                }}
                className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white shadow-xs transition cursor-pointer"
              >
                <span>
                  {lang === 'ar'
                    ? `طلب كود التفعيل (${planPricing.singlePriceText}) 🔑`
                    : lang === 'zh'
                    ? `立即激活 (${planPricing.singlePriceText}) 🔑`
                    : `Activate (${planPricing.singlePriceText}) 🔑`}
                </span>
                <ArrowRight className={`size-3.5 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Tier 3: Enterprise & Feed Mills */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between space-y-4 hover:border-slate-300 transition shadow-2xs">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <Building2 className="size-3 text-slate-500" />
                  {lang === 'ar' ? 'المصانع والشركات' : lang === 'zh' ? '饲料厂企业版 (B2B)' : 'Feed Mills (B2B)'}
                </span>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-900">{planPricing.enterprisePriceText}</span>
                  <span className="text-xs text-slate-500">
                    {lang === 'ar' ? 'ترخيص كامل لمرة واحدة' : lang === 'zh' ? '一次性买断授权' : 'One-time fee'}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  {lang === 'ar'
                    ? 'نسخة خاصة باسم مصنعك وشعارك وعلامتك التجارية مع قاعدة بيانات أعلافك الخاصة.'
                    : lang === 'zh'
                    ? '为您的饲料品牌或养殖集团定制专属标志、名称与自有配方数据库。'
                    : 'White-label custom app branded for your feed brand or veterinary group.'}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{lang === 'ar' ? 'علامتك التجارية وشعارك الخاص' : 'Full White-labeling & Branding'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{lang === 'ar' ? 'إضافة تركيبات أعلاف مصنعك' : 'Pre-loaded company feed catalog'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{lang === 'ar' ? 'استشارة هندسية خاصة مباشرة' : 'Direct consultation with author'}</span>
                  </li>
                </ul>
              </div>

              <a
                href={enterpriseInquiryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
              >
                <span>{lang === 'ar' ? 'تواصل للاتفاق' : 'Contact for Enterprise'}</span>
                <Phone className="size-3 text-emerald-600" />
              </a>
            </div>
          </div>

          {/* Direct Developer Contact Box */}
          <div className="rounded-xl border border-emerald-900/15 bg-gradient-to-r from-emerald-50 via-teal-50/70 to-slate-50 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-start">
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'ar'
                  ? 'مطور ومالك حقوق التطبيق: مطور تطبيقات وبرامج حر زكريا بسيود'
                  : 'Sole Developer & Intellectual Property Owner: Freelance Software & App Developer ZAKARYA Bessioud'}
              </h4>
              <p className="text-xs text-slate-600">
                {lang === 'ar'
                  ? 'للاتفاق التجاري المباشر، عقود الرعاية الدولية، أو تفعيل رخص التوزيع.'
                  : 'For commercial licensing, international sponsorship, or distribution keys.'}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href="https://wa.me/213655870392?text=Hello%20ZAKARYA%20Bessioud,%20I%20am%20interested%20in%20Smart%20Feed%20Calculator%20License"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition"
              >
                <Phone className="size-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href="mailto:boussiouxzaki@gmail.com?subject=Smart%20Feed%20Calculator%20Commercial%20License"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <Mail className="size-3.5 text-slate-500" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-3 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">
            Smart Feed Calculator © 2026 — All international rights reserved
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-200/80 px-4 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-300 transition cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
