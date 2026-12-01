import 'package:flutter/material.dart';
import '../models/feed_models.dart';
import '../data/species_data.dart';
import '../data/currencies_data.dart';
import '../data/translations.dart';

class InputFormCard extends StatelessWidget {
  final Species species;
  final CalculationInput input;
  final AppLanguage lang;
  final ValueChanged<CalculationInput> onChanged;
  final VoidCallback onCalculate;

  const InputFormCard({
    super.key,
    required this.species,
    required this.input,
    required this.lang,
    required this.onChanged,
    required this.onCalculate,
  });

  void _calculate(BuildContext context) {
    final normalizedCount = normalizeDigits(input.count).trim();
    final count = int.tryParse(normalizedCount);
    if (count == null || count <= 0) {
      final message = lang == AppLanguage.ar
          ? 'أدخل عددًا صحيحًا أكبر من صفر.'
          : 'Enter a whole number greater than zero.';
      ScaffoldMessenger.of(context)
        ..hideCurrentSnackBar()
        ..showSnackBar(SnackBar(content: Text(message)));
      return;
    }

    if (input.useCustomFcr) {
      final fcr = double.tryParse(normalizeDigits(input.customFcr).trim());
      if (fcr == null || !fcr.isFinite || fcr <= 0) {
        final message = lang == AppLanguage.ar
            ? 'أدخل قيمة FCR صحيحة أكبر من صفر.'
            : 'Enter a valid FCR greater than zero.';
        ScaffoldMessenger.of(context)
          ..hideCurrentSnackBar()
          ..showSnackBar(SnackBar(content: Text(message)));
        return;
      }
    }

    onCalculate();
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings(lang);
    final feeds = kFeedsBySpecies[species.id] ?? [];
    final unitSym = input.weightUnit == WeightUnit.lb ? 'lb' : 'kg';

    return Card(
      elevation: 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(18),
        side: BorderSide(color: Colors.grey.shade200),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              strings.step2Title(species.localizedName(lang)),
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: SegmentedButton<WeightUnit>(
                    segments: const [
                      ButtonSegment(value: WeightUnit.kg, label: Text('kg')),
                      ButtonSegment(value: WeightUnit.lb, label: Text('lb')),
                    ],
                    selected: {input.weightUnit},
                    onSelectionChanged: (set) {
                      final nextUnit = set.first;
                      if (nextUnit == input.weightUnit) return;
                      final currentPrice = double.tryParse(
                        normalizeDigits(input.costPerKg).trim(),
                      );
                      final convertedPrice = currentPrice == null
                          ? input.costPerKg
                          : (nextUnit == WeightUnit.lb
                                  ? currentPrice * 0.45359237
                                  : currentPrice / 0.45359237)
                              .toString();
                      onChanged(input.copyWith(
                        weightUnit: nextUnit,
                        costPerKg: convertedPrice,
                      ));
                    },
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: DropdownButtonFormField<String>(
                    value: input.currency,
                    isExpanded: true,
                    decoration: const InputDecoration(
                      border: OutlineInputBorder(),
                      contentPadding: EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                      isDense: true,
                    ),
                    items: kCurrencies
                        .map((c) => DropdownMenuItem(
                              value: c.code,
                              child: Text('${c.code} (${c.symbol})', style: const TextStyle(fontSize: 12)),
                            ))
                        .toList(),
                    onChanged: (val) {
                      if (val != null) onChanged(input.copyWith(currency: val));
                    },
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    key: ValueKey('weight_${species.id}_${input.weight}'),
                    initialValue: input.weight,
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    decoration: InputDecoration(
                      labelText: '${strings.weightLabel} ($unitSym)',
                      border: const OutlineInputBorder(),
                      isDense: true,
                    ),
                    onChanged: (v) => onChanged(input.copyWith(weight: v)),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextFormField(
                    key: ValueKey('count_${species.id}_${input.count}'),
                    initialValue: input.count,
                    keyboardType: TextInputType.number,
                    decoration: InputDecoration(
                      labelText: strings.countLabel(species.localizedUnit(lang)),
                      border: const OutlineInputBorder(),
                      isDense: true,
                    ),
                    onChanged: (v) => onChanged(input.copyWith(count: v)),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    key: ValueKey('age_${species.id}_${input.age}'),
                    initialValue: input.age,
                    keyboardType: TextInputType.number,
                    decoration: InputDecoration(
                      labelText: '${strings.ageLabel} (${strings.optional})',
                      border: const OutlineInputBorder(),
                      isDense: true,
                    ),
                    onChanged: (v) => onChanged(input.copyWith(age: v)),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextFormField(
                    key: ValueKey('cost_${species.id}_${input.costPerKg}'),
                    initialValue: input.costPerKg,
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    decoration: InputDecoration(
                      labelText: '${strings.costLabel} (${getCurrencySymbol(input.currency)}/$unitSym)',
                      border: const OutlineInputBorder(),
                      isDense: true,
                    ),
                    onChanged: (v) => onChanged(input.copyWith(costPerKg: v)),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            if (feeds.isNotEmpty)
              DropdownButtonFormField<String>(
                value: feeds.any((f) => f.id == input.feedTypeId) ? input.feedTypeId : feeds.first.id,
                isExpanded: true,
                decoration: InputDecoration(
                  labelText: strings.feedTypeLabel,
                  border: const OutlineInputBorder(),
                  isDense: true,
                ),
                items: feeds
                    .map((f) => DropdownMenuItem(
                          value: f.id,
                          child: Text(
                            f.localizedName(lang),
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontSize: 13),
                          ),
                        ))
                    .toList(),
                onChanged: (id) {
                  if (id == null) return;
                  final f = feeds.firstWhere((item) => item.id == id, orElse: () => feeds.first);
                  onChanged(input.copyWith(
                    feedTypeId: id,
                    isCustomFeed: false,
                    customProtein: f.protein.toString(),
                    customEnergy: f.energy.toString(),
                    customFiber: f.fiber.toString(),
                    customFat: (f.fat ?? 4.5).toString(),
                    customMoisture: f.moisture.toString(),
                    customAsh: f.ash.toString(),
                  ));
                },
              ),
            const SizedBox(height: 10),
            SwitchListTile.adaptive(
              contentPadding: EdgeInsets.zero,
              dense: true,
              title: Text(strings.customFcrToggle, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
              value: input.useCustomFcr,
              onChanged: (v) => onChanged(input.copyWith(useCustomFcr: v)),
            ),
            if (input.useCustomFcr) ...[
              TextFormField(
                initialValue: input.customFcr.isEmpty ? species.defaultFcr.toString() : input.customFcr,
                keyboardType: const TextInputType.numberWithOptions(decimal: true),
                decoration: InputDecoration(
                  labelText: 'FCR (${species.defaultFcr})',
                  border: const OutlineInputBorder(),
                  isDense: true,
                ),
                onChanged: (v) => onChanged(input.copyWith(customFcr: v)),
              ),
              const SizedBox(height: 10),
            ],
            SwitchListTile.adaptive(
              contentPadding: EdgeInsets.zero,
              dense: true,
              title: Text(strings.customizeFeedNutrients, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
              value: input.isCustomFeed,
              onChanged: (v) => onChanged(input.copyWith(isCustomFeed: v)),
            ),
            if (input.isCustomFeed) ...[
              const SizedBox(height: 6),
              Row(
                children: [
                  Expanded(
                    child: TextFormField(
                      initialValue: input.customProtein,
                      keyboardType: const TextInputType.numberWithOptions(decimal: true),
                      decoration: InputDecoration(labelText: '${strings.crudeProtein} %', border: const OutlineInputBorder(), isDense: true),
                      onChanged: (v) => onChanged(input.copyWith(customProtein: v)),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: TextFormField(
                      initialValue: input.customEnergy,
                      keyboardType: TextInputType.number,
                      decoration: const InputDecoration(labelText: 'Energy kcal', border: OutlineInputBorder(), isDense: true),
                      onChanged: (v) => onChanged(input.copyWith(customEnergy: v)),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  Expanded(
                    child: TextFormField(
                      initialValue: input.customFiber,
                      keyboardType: const TextInputType.numberWithOptions(decimal: true),
                      decoration: InputDecoration(labelText: '${strings.crudeFiber} %', border: const OutlineInputBorder(), isDense: true),
                      onChanged: (v) => onChanged(input.copyWith(customFiber: v)),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: TextFormField(
                      initialValue: input.customFat,
                      keyboardType: const TextInputType.numberWithOptions(decimal: true),
                      decoration: InputDecoration(labelText: '${strings.crudeFat} %', border: const OutlineInputBorder(), isDense: true),
                      onChanged: (v) => onChanged(input.copyWith(customFat: v)),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
            ],
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
              child: FilledButton.icon(
                style: FilledButton.styleFrom(
                  backgroundColor: const Color(0xFF059669),
                  padding: const EdgeInsets.symmetric(vertical: 14),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                ),
                onPressed: () => _calculate(context),
                icon: const Icon(Icons.calculate_rounded),
                label: Text(
                  strings.calculateBtn,
                  style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
