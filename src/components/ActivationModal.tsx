import React, { useState, useEffect } from 'react';
import { 
  KeyRound, 
  ShieldCheck, 
  CheckCircle2, 
  Phone, 
  MessageSquare, 
  Sparkles, 
  Lock, 
  AlertCircle,
  X,
  Copy,
  Check,
  Award,
  Calendar,
  Clock,
  RefreshCw,
  Zap
} from 'lucide-react';
import { Language } from '../types';
import { getLicenseStatus, activateApp, activateMasterAdmin, resetToVisitorMode, generateClientKey, LOCKABLE_SERVICES, SPECIALTY_PAID_COUNT } from '../utils/license';
import { isMasterAdminPassword } from '../utils/adminSecret';
import { getLocalizedPlanPricing } from '../data/currencies';

interface ActivationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currency?: string;
  onActivationSuccess?: () => void;
  onDeactivate?: () => void;
  initialAdminMode?: boolean;
  onOpenAutoCheckout?: (speciesId?: string) => void;
}

export const ActivationModal: React.FC<ActivationModalProps> = ({
  isOpen,
  onClose,
  lang,
  currency,
  onActivationSuccess,
  onDeactivate,
  initialAdminMode = false,
  onOpenAutoCheckout
}) => {
  const planPricing = getLocalizedPlanPricing(lang, undefined, currency);
  const [licenseStatus, setLicenseStatus] = useState(getLicenseStatus());
  const [inputKey, setInputKey] = useState('');
  const [clientName, setClientName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  // Admin generator mode (for Freelance Developer Zakarya)
  const [showAdminGenerator, setShowAdminGenerator] = useState(initialAdminMode);
  const [newClientName, setNewClientName] = useState('');
  const [selectedDurationDays, setSelectedDurationDays] = useState<number>(90); // Default: 90 days (3 months)
  const [selectedServiceCode, setSelectedServiceCode] = useState<string>('ALL');
  const [confirmDeactivate, setConfirmDeactivate] = useState(false);
  const [generatedInfo, setGeneratedInfo] = useState<{
    key: string;
    expiryDate: Date;
    days: number;
    formattedExpiry: string;
    serviceNameAr: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmDeactivate(false);
    setErrorMsg('');
    if (initialAdminMode) {
      activateMasterAdmin();
      setLicenseStatus(getLicenseStatus());
      if (onActivationSuccess) onActivationSuccess();
      setShowAdminGenerator(true);
      setSuccessMsg('مرحباً بك يا زكريا! تم تفعيل نسختك بالكامل كـ VIP Master وفتح لوحة توليد الاشتراكات لزبائنك.');
    } else {
      setLicenseStatus(getLicenseStatus());
    }
  }, [isOpen, initialAdminMode]);

  if (!isOpen) return null;

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!inputKey.trim()) {
      setErrorMsg(lang === 'ar' ? 'يرجى إدخال مفتاح التفعيل' : 'Please enter an activation key');
      return;
    }

    // Special secret code to unlock developer key generator for Zakarya
    if (isMasterAdminPassword(inputKey)) {
      activateMasterAdmin();
      setLicenseStatus(getLicenseStatus());
      if (onActivationSuccess) onActivationSuccess();

      setShowAdminGenerator(true);
      setInputKey('');
      setSuccessMsg('مرحباً بك يا زكريا! تم تفعيل نسختك بالكامل كـ VIP Master وفتح لوحة توليد الاشتراكات لزبائنك.');
      return;
    }

    const result = activateApp(inputKey, clientName);
    if (result.success) {
      setLicenseStatus(getLicenseStatus());
      setSuccessMsg(result.message);
      if (onActivationSuccess) onActivationSuccess();
      setTimeout(() => {
        onClose();
      }, 2000);
    } else {
      setErrorMsg(result.message);
    }
  };

  const handleDeactivate = () => {
    if (!confirmDeactivate) {
      setConfirmDeactivate(true);
      setTimeout(() => setConfirmDeactivate(false), 4000);
      return;
    }
    resetToVisitorMode();
    const updated = getLicenseStatus();
    setLicenseStatus(updated);
    setConfirmDeactivate(false);
    setSuccessMsg(lang === 'ar' ? 'تم إلغاء التفعيل وقفل التطبيق بنجاح' : 'Deactivated successfully');
    if (onDeactivate) onDeactivate();
    setTimeout(() => {
      onClose();
    }, 400);
  };

  const handleGenerateKey = () => {
    const targetCode = selectedDurationDays === 365 ? 'ALL' : selectedServiceCode;
    const info = generateClientKey(newClientName, selectedDurationDays, targetCode);
    setGeneratedInfo(info);
    setCopiedKey(false);
    setCopiedMessage(false);
  };

  const copyToClipboard = (text: string, type: 'key' | 'msg') => {
    navigator.clipboard.writeText(text);
    if (type === 'key') {
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    } else {
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    }
  };

  const getWhatsAppClientTemplate = () => {
    if (!generatedInfo) return '';
    const name = newClientName ? `السيد/مزرعة: ${newClientName}` : 'عزيزي المربي';
    return `السلام عليكم ورحمة الله وبركاته،
${name}،
شكراً لاشتراكك في تطبيق حاسبة الأعلاف الذكية Smart Feed Calculator 🌾

🔑 كود التفعيل الخاص بك:
${generatedInfo.key}

⏳ مدة الاشتراك: ${generatedInfo.days} يوماً
📅 تاريخ انتهاء الصلاحية: ${generatedInfo.formattedExpiry}

طريقة التفعيل:
1. افتح التطبيق، واضغط على زر "تفعيل الترخيص 🔑" في الأعلى.
2. الصق الكود أعلاه واضغط "تفعيل النسخة الآن".

لأي استفسار أو تجديد الاشتراك القادم، يسعدنا تواصلكم:
مطور تطبيقات وبرامج حر: زكريا بسيود | هاتف: +213 655 870 392`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        dir={lang === 'ar' ? 'rtl' : 'ltr'} 
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200 text-slate-800"
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-900 px-6 py-5 text-white">
          <button
            onClick={onClose}
            className="absolute top-4 end-4 rounded-lg bg-white/10 p-1.5 text-white hover:bg-white/20 transition cursor-pointer"
            title="إغلاق"
          >
            <X className="size-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-black shadow-inner">
              <KeyRound className="size-6" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                {lang === 'ar' ? 'نظام التفعيل والاشتراكات' : 'Smart Feed Calculator Subscription & License'}
                {licenseStatus.isActivated && (
                  <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    PRO المفعل
                  </span>
                )}
              </h3>
              <p className="text-xs text-emerald-100/90 mt-0.5">
                {lang === 'ar'
                  ? `3 أشهر للأيقونة (${planPricing.singlePriceText}) أو سنة كاملة VIP (${planPricing.vipPriceText})`
                  : lang === 'zh'
                  ? `单项3个月 (${planPricing.singlePriceText}) 或全年VIP (${planPricing.vipPriceText})`
                  : `3-Month Single Icon (${planPricing.singlePriceText}) or Full-Year VIP (${planPricing.vipPriceText})`}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Current Status Card */}
          <div className={`p-4 rounded-xl border flex items-start gap-3 ${
            licenseStatus.isActivated 
              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950' 
              : licenseStatus.isExpired
              ? 'bg-red-50/80 border-red-300 text-red-950'
              : 'bg-amber-50/80 border-amber-200 text-amber-950'
          }`}>
            {licenseStatus.isActivated ? (
              <ShieldCheck className="size-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : licenseStatus.isExpired ? (
              <AlertCircle className="size-6 text-red-600 shrink-0 mt-0.5" />
            ) : (
              <Lock className="size-6 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm">
                  {licenseStatus.isActivated 
                    ? (lang === 'ar' ? 'الاشتراك سارٍ ونشط ✅' : 'Active Subscription ✅')
                    : licenseStatus.isExpired
                    ? (lang === 'ar' ? '⚠️ انتهت صلاحية اشتراكك!' : '⚠️ Subscription Expired!')
                    : (lang === 'ar' ? 'النسخة الحرة الذكية (4 أنواع أساسية)' : 'Smart Free Mode (4 Core Species)')}
                </span>
                {licenseStatus.isActivated && (
                  <button 
                    type="button"
                    onClick={handleDeactivate} 
                    className={`inline-flex items-center gap-1 text-xs font-bold border px-2.5 py-1 rounded-lg transition cursor-pointer shadow-2xs ${
                      confirmDeactivate
                        ? 'text-white bg-red-600 border-red-700 hover:bg-red-700'
                        : 'text-red-700 bg-red-100 hover:bg-red-200 border-red-300'
                    }`}
                    title="إلغاء التفعيل للرجوع إلى وضع القفل والتجربة كزائر"
                  >
                    <span>🔒</span>
                    <span>
                      {confirmDeactivate
                        ? (lang === 'ar' ? 'تأكيد القفل؟' : 'Confirm Lock?')
                        : (lang === 'ar' ? 'إلغاء التفعيل وقفل التطبيق' : 'Deactivate & Lock')}
                    </span>
                  </button>
                )}
              </div>

              {/* Remaining Days Counter */}
              {licenseStatus.isActivated && licenseStatus.daysRemaining !== null && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-100/80 px-2.5 py-1 text-xs font-bold text-emerald-900">
                  <Clock className="size-3.5 text-emerald-700" />
                  <span>
                    {licenseStatus.daysRemaining > 365 
                      ? 'ترخيص دائم مفتوح' 
                      : `متبقي في اشتراكك: ${licenseStatus.daysRemaining} يوماً`}
                  </span>
                </div>
              )}

              <p className="text-xs opacity-85 mt-1.5 leading-relaxed">
                {licenseStatus.isActivated
                  ? (lang === 'ar' 
                      ? `الكود: ${licenseStatus.licenseKey || 'PRO'} ${licenseStatus.clientName ? `| العميل: ${licenseStatus.clientName}` : ''}`
                      : `Key: ${licenseStatus.licenseKey || 'PRO'}`)
                  : licenseStatus.isExpired
                  ? (lang === 'ar' 
                      ? `انتهت صلاحية اشتراكك السابق. لتجديد الاشتراك (${planPricing.singleBadge} للأيقونة أو ${planPricing.vipBadge} VIP)، تواصل مع مطور التطبيقات زكريا بسيود أو فعّل فوراً بالأسفل.`
                      : lang === 'zh'
                      ? `您的订阅已到期。续费方案：单项 ${planPricing.singleBadge} 或全年VIP ${planPricing.vipBadge}。`
                      : `Your subscription has ended. Renew (${planPricing.singleBadge} per icon or ${planPricing.vipBadge} VIP) below.`)
                  : (lang === 'ar' 
                      ? `استمتع بـ 4 أنواع أساسية مجانية للأبد. لفتح الأيقونات المتخصصة الـ ${SPECIALTY_PAID_COUNT} (+16 مادة أولية وسجلات غير محدودة)، اختر تفعيل أيقونة بـ ${planPricing.singleBadge} أو باقة VIP بـ ${planPricing.vipBadge}.`
                      : lang === 'zh'
                      ? `4个核心品种永久免费。开通${SPECIALTY_PAID_COUNT}个专业项目及全部高级工具：单项 ${planPricing.singleBadge} 或全年VIP ${planPricing.vipBadge}。`
                      : `4 core species are free forever. Unlock ${SPECIALTY_PAID_COUNT} specialty icons (${planPricing.singleBadge}) or full VIP access (${planPricing.vipBadge}).`)}
              </p>
            </div>
          </div>

          {/* Fast Automated Purchase & Key Generation Callout */}
          {onOpenAutoCheckout && (
            <div className="rounded-xl border-2 border-emerald-500 bg-gradient-to-r from-emerald-50 via-teal-50 to-white p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="space-y-0.5 text-center sm:text-start">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 font-extrabold text-xs text-emerald-950">
                  <Sparkles className="size-4 text-emerald-600" />
                  <span>
                    {lang === 'ar'
                      ? `تفعيل فوري: ${planPricing.singleBadge} أو VIP ${planPricing.vipBadge}`
                      : lang === 'zh'
                      ? `极速激活：${planPricing.singleBadge} 或 VIP ${planPricing.vipBadge}`
                      : `Instant Unlock: ${planPricing.singleBadge} or VIP ${planPricing.vipBadge}`}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {lang === 'ar' 
                    ? 'يتم توليد الكود آلياً وتنشيط الخدمة فوراً بمجرد الدفع دون انتظار أو تواصل يدوي.' 
                    : 'Key is generated automatically and applied to your device instantly upon payment.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAutoCheckout();
                }}
                className="shrink-0 flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-black px-3.5 py-2 text-xs shadow-xs transition cursor-pointer"
              >
                <Zap className="size-3.5 text-amber-300 fill-amber-300" />
                <span>{lang === 'ar' ? 'شراء وتفعيل فوري ⚡' : 'Buy & Activate ⚡'}</span>
              </button>
            </div>
          )}

          {/* Activation Form */}
          {(!licenseStatus.isActivated || showAdminGenerator) && (
            <form onSubmit={handleActivate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {showAdminGenerator 
                    ? 'إدخال كود ترخيص آخر أو كلمة السر:'
                    : (lang === 'ar' ? 'كود التفعيل (Activation Key):' : 'Activation / License Key:')
                  }
                </label>
                <input
                  type="text"
                  value={inputKey}
                  onChange={(e) => setInputKey(e.target.value)}
                  placeholder="مثال: FCM30-XXXXXX-XXXX-ZB"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tracking-wider font-bold text-slate-900 uppercase focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {lang === 'ar' ? 'اسم صاحب المزرعة أو العميل (اختياري):' : 'Farm / Owner Name (Optional):'}
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={lang === 'ar' ? 'مثال: مزرعة البركة للدواجن' : 'e.g. Green Valley Farm'}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-emerald-500"
                />
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 text-xs font-bold text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                  <AlertCircle className="size-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                  <CheckCircle2 className="size-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="size-4" />
                <span>{lang === 'ar' ? 'تفعيل الاشتراك الآن' : 'Activate Subscription Now'}</span>
              </button>
            </form>
          )}

          {/* Contact Developer for Monthly Renewal / Purchase */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Award className="size-4 text-emerald-700" />
                {lang === 'ar' ? 'طلب كود التفعيل / تجديد الاشتراك:' : 'Request Activation Key / Renewal:'}
              </span>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                مطور تطبيقات وبرامج حر: زكريا بسيود
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'ar' 
                ? `للحصول على كود التفعيل (${planPricing.singleBadge} للأيقونة أو ${planPricing.vipBadge} VIP) أو تجديد باقتك، تواصل مباشرة مع مطور التطبيق زكريا عبر الهاتف أو واتساب:`
                : lang === 'zh'
                ? `如需获取激活码（${planPricing.singleBadge} 或 ${planPricing.vipBadge} VIP）或续费，请直接联系开发者：`
                : `To get your activation key (${planPricing.singleBadge} per icon or ${planPricing.vipBadge} VIP) or renew, contact the developer directly:`}
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href="https://wa.me/213655870392?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%20%D8%B2%D9%83%D8%B1%D9%8A%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%AA%D9%81%D8%B9%D9%8A%D9%84%20%D8%A7%D8%B4%D8%AA%D8%B1%D8%A7%D9%83%20%D9%81%D9%8A%20%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%20Smart%20Feed%20Calculator"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 text-xs font-bold transition shadow-xs cursor-pointer"
              >
                <MessageSquare className="size-4" />
                <span>واتساب فوري</span>
              </a>

              <a
                href="tel:+213655870392"
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white p-2.5 text-xs font-bold transition shadow-xs cursor-pointer"
              >
                <Phone className="size-4" />
                <span>اتصال: 0655870392</span>
              </a>
            </div>
          </div>

          {/* Admin Generator Section (Special Access for Zakarya) */}
          {showAdminGenerator && (
            <div className="rounded-xl border-2 border-emerald-600 bg-emerald-50/60 p-4 space-y-3.5 animate-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
                <h4 className="text-xs font-black text-emerald-950 flex items-center gap-1.5">
                  <span>🛠️</span> لوحة مطور التطبيقات زكريا لتوليد اشتراكات الزبائن
                </h4>
                <span className="text-[10px] bg-emerald-200 text-emerald-900 font-bold px-2 py-0.5 rounded-full">
                  Admin Master
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  الأيقونة / الخدمة المستهدفة:
                </label>
                <select
                  value={selectedServiceCode}
                  onChange={(e) => setSelectedServiceCode(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white font-bold text-emerald-900 focus:border-emerald-600"
                >
                  {LOCKABLE_SERVICES.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.emoji} {s.nameAr}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    اسم الزبون أو المزرعة:
                  </label>
                  <input
                    type="text"
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    placeholder="مثال: مزرعة أحمد - سطيف"
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    مدة الاشتراك المطلوب:
                  </label>
                  <select
                    value={selectedDurationDays}
                    onChange={(e) => setSelectedDurationDays(parseInt(e.target.value, 10))}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white font-bold text-emerald-900 focus:border-emerald-600"
                  >
                    <option value={90}>⭐ اشتراك فصلي - دورة كاملة (3 أشهر / 90 يوماً - 650 دج / 3$)</option>
                    <option value={365}>👑 اشتراك VIP سنوي شامل (365 يوماً - 3,200 دج / 15$)</option>
                    <option value={180}>اشتراك نصف سنوي (6 أشهر / 180 يوماً)</option>
                    <option value={30}>اشتراك شهري قصير (30 يوماً)</option>
                    <option value={60}>اشتراك شهرين (60 يوماً)</option>
                    <option value={7}>تجربة مجانية للزبون (7 أيام فقط)</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGenerateKey}
                className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-lg transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
              >
                <RefreshCw className="size-3.5" />
                <span>توليد كود الاشتراك المحدد</span>
              </button>

              {/* Generated Result Box */}
              {generatedInfo && (
                <div className="p-3.5 bg-white rounded-xl border border-emerald-300 space-y-2.5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block">كود التفعيل:</span>
                      <span className="font-mono font-black text-sm text-emerald-800 tracking-wider">
                        {generatedInfo.key}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(generatedInfo.key, 'key')}
                      className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-2.5 py-1.5 rounded-lg transition cursor-pointer"
                    >
                      {copiedKey ? <Check className="size-3.5 text-emerald-700" /> : <Copy className="size-3.5" />}
                      <span>{copiedKey ? 'تم نسخ الكود' : 'نسخ الكود'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 border-t border-slate-100 pt-2">
                    <Calendar className="size-3.5 text-emerald-600" />
                    <span>صالح لمدة <strong>{generatedInfo.days} يوماً</strong> حتى: <strong>{generatedInfo.formattedExpiry}</strong></span>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyToClipboard(getWhatsAppClientTemplate(), 'msg')}
                    className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <MessageSquare className="size-3.5 text-emerald-400" />
                    <span>{copiedMessage ? '✅ تم نسخ رسالة الواتساب الجاهزة!' : '📋 نسخ رسالة الواتساب الجاهزة لإرسالها للزبون'}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
