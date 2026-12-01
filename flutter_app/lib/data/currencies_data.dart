import '../models/feed_models.dart';

const List<CurrencyConfig> kCurrencies = [
  CurrencyConfig(code: 'USD', symbol: r'$', name: r'US Dollar ($)'),
  CurrencyConfig(code: 'EUR', symbol: '€', name: 'Euro (€)'),
  CurrencyConfig(code: 'GBP', symbol: '£', name: 'British Pound (£)'),
  CurrencyConfig(code: 'CAD', symbol: r'CA$', name: r'Canadian Dollar (CA$)'),
  CurrencyConfig(code: 'AUD', symbol: r'A$', name: r'Australian Dollar (A$)'),
  CurrencyConfig(code: 'BRL', symbol: r'R$', name: r'Brazilian Real (R$)'),
  CurrencyConfig(code: 'MXN', symbol: r'Mex$', name: r'Mexican Peso (Mex$)'),
  CurrencyConfig(code: 'SAR', symbol: 'ر.س', name: 'Saudi Riyal (SAR)'),
  CurrencyConfig(code: 'AED', symbol: 'د.إ', name: 'UAE Dirham (AED)'),
  CurrencyConfig(code: 'EGP', symbol: 'ج.م', name: 'Egyptian Pound (EGP)'),
  CurrencyConfig(code: 'DZD', symbol: 'DA', name: 'Algerian Dinar (DZD)'),
  CurrencyConfig(code: 'INR', symbol: '₹', name: 'Indian Rupee (₹)'),
];

String getCurrencySymbol(String? code) {
  if (code == null || code.isEmpty) return r'$';
  for (final c in kCurrencies) {
    if (c.code == code) return c.symbol;
  }
  return code;
}
