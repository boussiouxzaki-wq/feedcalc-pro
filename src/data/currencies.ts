import { CurrencyConfig, Language } from '../types';

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'DZD', symbol: 'دج', name: 'Algerian Dinar (دج / DZD)' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan (¥ / 人民币 CNY)' },
  { code: 'USD', symbol: '$', name: 'US Dollar ($)' },
  { code: 'EUR', symbol: '€', name: 'Euro (€)' },
  { code: 'GBP', symbol: '£', name: 'British Pound (£)' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar (CA$)' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar (A$)' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real (R$)' },
  { code: 'MXN', symbol: 'Mex$', name: 'Mexican Peso (Mex$)' },
  { code: 'SAR', symbol: 'ر.س', name: 'Saudi Riyal (SAR)' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham (AED)' },
  { code: 'EGP', symbol: 'ج.م', name: 'Egyptian Pound (EGP)' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee (₹)' },
];

export function getCurrencySymbol(code?: string, lang?: Language): string {
  if (!code) {
    if (lang === 'ar') return 'دج';
    if (lang === 'zh') return '¥';
    return '$';
  }
  if (code === 'DZD') {
    return lang === 'ar' || !lang ? 'دج' : 'DA';
  }
  const found = CURRENCIES.find((c) => c.code === code);
  return found ? found.symbol : code;
}

export function getDefaultCurrencyForLang(lang: Language): string {
  switch (lang) {
    case 'ar':
      return 'DZD';
    case 'zh':
      return 'CNY';
    case 'fr':
    case 'de':
    case 'es':
      return 'EUR';
    case 'en':
    default:
      return 'USD';
  }
}

export function getDefaultFeedCostForCurrency(currency: string): string {
  switch (currency) {
    case 'DZD':
      return '95';
    case 'CNY':
      return '3.8';
    case 'EUR':
      return '0.78';
    case 'GBP':
      return '0.68';
    case 'SAR':
    case 'AED':
      return '3.20';
    case 'EGP':
      return '28';
    case 'INR':
      return '48';
    case 'MXN':
      return '14';
    case 'BRL':
      return '4.2';
    default:
      return '0.85';
  }
}

export function convertUsdToLocalApprox(usdAmount: number, currency: string): number {
  const rates: Record<string, number> = {
    USD: 1,
    DZD: 185,
    CNY: 7.2,
    EUR: 0.92,
    GBP: 0.79,
    CAD: 1.38,
    AUD: 1.52,
    BRL: 5.6,
    MXN: 19,
    SAR: 3.75,
    AED: 3.67,
    EGP: 49,
    INR: 84,
  };
  const rate = rates[currency] ?? 1;
  const val = usdAmount * rate;
  if (rate >= 50) return Math.round(val);
  if (rate >= 5) return Number(val.toFixed(1));
  return Number(val.toFixed(2));
}

export type BillingRegion = 'DZD' | 'CNY' | 'EUR' | 'USD';

export function getDefaultBillingRegion(lang: Language, activeCurrency?: string): BillingRegion {
  if (activeCurrency === 'DZD') return 'DZD';
  if (activeCurrency === 'CNY') return 'CNY';
  if (activeCurrency === 'EUR') return 'EUR';
  if (activeCurrency === 'USD') return 'USD';
  switch (lang) {
    case 'ar':
      return 'DZD';
    case 'zh':
      return 'CNY';
    case 'fr':
    case 'de':
    case 'es':
      return 'EUR';
    case 'en':
    default:
      return 'USD';
  }
}

export interface LocalizedPlanPricing {
  region: BillingRegion;
  currencyCode: BillingRegion;
  singleAmount: number;
  vipAmount: number;
  enterpriseAmount: number;
  freePriceText: string;
  singlePriceText: string;
  vipPriceText: string;
  enterprisePriceText: string;
  singlePeriodShort: string;
  vipPeriodShort: string;
  singleBadge: string;
  vipBadge: string;
  paymentMethodsLabel: string;
}

export function getLocalizedPlanPricing(
  lang: Language,
  regionOverride?: BillingRegion,
  activeCurrency?: string
): LocalizedPlanPricing {
  const region = regionOverride || getDefaultBillingRegion(lang, activeCurrency);

  const singlePeriodShort =
    lang === 'ar'
      ? '3 أشهر'
      : lang === 'zh'
      ? '3个月'
      : lang === 'fr'
      ? '3 mois'
      : lang === 'es'
      ? '3 meses'
      : lang === 'de'
      ? '3 Monate'
      : '3 mos';

  const vipPeriodShort =
    lang === 'ar'
      ? 'سنة'
      : lang === 'zh'
      ? '全年'
      : lang === 'fr'
      ? '1 an'
      : lang === 'es'
      ? '1 año'
      : lang === 'de'
      ? '1 Jahr'
      : '1 yr';

  if (region === 'DZD') {
    const unit = lang === 'ar' ? 'دج' : 'DA';
    const singlePriceText = `650 ${unit}`;
    const vipPriceText = `3,200 ${unit}`;
    return {
      region,
      currencyCode: 'DZD',
      singleAmount: 650,
      vipAmount: 3200,
      enterpriseAmount: 45000,
      freePriceText: `0 ${unit}`,
      singlePriceText,
      vipPriceText,
      enterprisePriceText: `45,000 ${unit}`,
      singlePeriodShort,
      vipPeriodShort,
      singleBadge: `${singlePriceText} / ${singlePeriodShort}`,
      vipBadge: `${vipPriceText} / ${vipPeriodShort}`,
      paymentMethodsLabel:
        lang === 'ar' ? 'بريدي موب (BaridiMob) / CCP' : 'BaridiMob / CCP (Algeria)',
    };
  }

  if (region === 'CNY') {
    return {
      region,
      currencyCode: 'CNY',
      singleAmount: 22,
      vipAmount: 108,
      enterpriseAmount: 2180,
      freePriceText: '¥0',
      singlePriceText: '¥22',
      vipPriceText: '¥108',
      enterprisePriceText: '¥2,180',
      singlePeriodShort,
      vipPeriodShort,
      singleBadge: `¥22 / ${singlePeriodShort}`,
      vipBadge: `¥108 / ${vipPeriodShort}`,
      paymentMethodsLabel:
        lang === 'zh'
          ? '微信支付 / 支付宝 / 银行转账 (RMB ¥)'
          : 'Alipay / WeChat Pay / RMB Transfer',
    };
  }

  if (region === 'EUR') {
    return {
      region,
      currencyCode: 'EUR',
      singleAmount: 3,
      vipAmount: 14,
      enterpriseAmount: 279,
      freePriceText: '€0',
      singlePriceText: '€3',
      vipPriceText: '€14',
      enterprisePriceText: '€279',
      singlePeriodShort,
      vipPeriodShort,
      singleBadge: `€3 / ${singlePeriodShort}`,
      vipBadge: `€14 / ${vipPeriodShort}`,
      paymentMethodsLabel: 'SEPA / Visa / Mastercard (EUR)',
    };
  }

  return {
    region: 'USD',
    currencyCode: 'USD',
    singleAmount: 3,
    vipAmount: 15,
    enterpriseAmount: 299,
    freePriceText: '$0',
    singlePriceText: '$3',
    vipPriceText: '$15',
    enterprisePriceText: '$299',
    singlePeriodShort,
    vipPeriodShort,
    singleBadge: `$3 / ${singlePeriodShort}`,
    vipBadge: `$15 / ${vipPeriodShort}`,
    paymentMethodsLabel: 'Visa / Mastercard / PayPal (USD)',
  };
}

export interface ServicePlanPricing {
  isExclusiveFlagship: boolean;
  amount: number;
  priceText: string;
  badge: string;
  currencyCode: BillingRegion;
  periodShort: string;
}

export function getServicePlanPricing(
  serviceId: string,
  lang: Language,
  regionOverride?: BillingRegion,
  activeCurrency?: string
): ServicePlanPricing {
  const base = getLocalizedPlanPricing(lang, regionOverride, activeCurrency);
  if (serviceId !== 'vortex_hybrid_plant') {
    return {
      isExclusiveFlagship: false,
      amount: base.singleAmount,
      priceText: base.singlePriceText,
      badge: base.singleBadge,
      currencyCode: base.currencyCode,
      periodShort: base.singlePeriodShort,
    };
  }

  const unitDzd = lang === 'ar' ? 'دج' : 'DA';
  if (base.region === 'DZD') {
    const priceText = `5,900 ${unitDzd}`;
    return {
      isExclusiveFlagship: true,
      amount: 5900,
      priceText,
      badge: `${priceText} / ${base.singlePeriodShort}`,
      currencyCode: 'DZD',
      periodShort: base.singlePeriodShort,
    };
  }
  if (base.region === 'CNY') {
    return {
      isExclusiveFlagship: true,
      amount: 208,
      priceText: '¥208',
      badge: `¥208 / ${base.singlePeriodShort}`,
      currencyCode: 'CNY',
      periodShort: base.singlePeriodShort,
    };
  }
  if (base.region === 'EUR') {
    return {
      isExclusiveFlagship: true,
      amount: 27,
      priceText: '€27',
      badge: `€27 / ${base.singlePeriodShort}`,
      currencyCode: 'EUR',
      periodShort: base.singlePeriodShort,
    };
  }
  return {
    isExclusiveFlagship: true,
    amount: 29,
    priceText: '$29',
    badge: `$29 / ${base.singlePeriodShort}`,
    currencyCode: 'USD',
    periodShort: base.singlePeriodShort,
  };
}

