import 'package:flutter/material.dart';
import '../models/feed_models.dart';
import '../data/species_data.dart';
import '../data/currencies_data.dart';
import '../data/translations.dart';

class InputFormCard extends StatefulWidget {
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

  @override
  State<InputFormCard> createState() => _InputFormCardState();
}

class _InputFormCardState extends State<InputFormCard> {
  late final TextEditingController _weightCtrl;
  late final TextEditingController _countCtrl;
  late final TextEditingController _ageCtrl;
  late final TextEditingController _costCtrl;
  late final TextEditingController _customFcrCtrl;
  late final TextEditingController _proteinCtrl;
  late final TextEditingController _energyCtrl;
  late final TextEditingController _fiberCtrl;
  late final TextEditingController _fatCtrl;

  @override
  void initState() {
    super.initState();
    _weightCtrl = TextEditingController(text: widget.input.weight);
    _countCtrl = TextEditingController(text: widget.input.count);
    _ageCtrl = TextEditingController(text: widget.input.age);
    _costCtrl = TextEditingController(text: widget.input.costPerKg);
    _customFcrCtrl = TextEditingController(
      text: widget.input.customFcr.isEmpty
          ? widget.species.defaultFcr.toString()
          : widget.input.customFcr,
    );
    _proteinCtrl = TextEditingController(text: widget.input.customProtein);
    _energyCtrl = TextEditingController(text: widget.input.customEnergy);
    _fiberCtrl = TextEditingController(text: widget.input.customFiber);
    _fatCtrl = TextEditingController(text: widget.input.customFat);
  }

  void _syncController(TextEditingController ctrl, String nextText) {
    if (ctrl.text != nextText) {
      ctrl.value = TextEditingValue(
        text: nextText,
        selection: TextSelection.collapsed(offset: nextText.length),
      );
    }
  }

  @override
  void didUpdateWidget(covariant InputFormCard oldWidget) {
    super.didUpdateWidget(oldWidget);
    _syncController(_weightCtrl, widget.input.weight);
    _syncController(_countCtrl, widget.input.count);
    _syncController(_ageCtrl, widget.input.age);
    _syncController(_costCtrl, widget.input.costPerKg);
    final nextFcr = widget.input.customFcr.isEmpty
        ? widget.species.defaultFcr.toString()
        : widget.input.customFcr;
    if (oldWidget.species.id != widget.species.id ||
        oldWidget.input.customFcr != widget.input.customFcr) {
      _syncController(_customFcrCtrl, nextFcr);
    }
    _syncController(_proteinCtrl, widget.input.customProtein);
    _syncController(_energyCtrl, widget.input.customEnergy);
    _syncController(_fiberCtrl, widget.input.customFiber);
    _syncController(_fatCtrl, widget.input.customFat);
  }

  @override
  void dispose() {
    _weightCtrl.dispose();
    _countCtrl.dispose();
    _ageCtrl.dispose();
    _costCtrl.dispose();
    _customFcrCtrl.dispose();
    _proteinCtrl.dispose();
    _energyCtrl.dispose();
    _fiberCtrl.dispose();
    _fatCtrl.dispose();
    super.dispose();
  }

  void _calculate(BuildContext context) {
    final normalizedWeight = normalizeDigits(widget.input.weight).trim();
    final weight = double.tryParse(normalizedWeight);
    if (weight == null || !weight.isFinite || weight <= 0 || weight > 1000000) {
      final message = widget.lang == AppLanguage.ar
          ? 'أدخل وزناً صحيحاً أكبر من صفر.'
          : 'Enter a valid positive weight.';
      ScaffoldMessenger.of(context)
        ..hideCurrentSnackBar()
        ..showSnackBar(SnackBar(content: Text(message)));
      return;
    }

    final normalizedCount = normalizeDigits(widget.input.count).trim();
    final count = int.tryParse(normalizedCount);
    if (count == null || count <= 0 || count > 10000000) {
      final message = widget.lang == AppLanguage.ar
          ? 'أدخل عددًا صحيحًا أكبر من صفر.'
          : 'Enter a whole number greater than zero.';
      ScaffoldMessenger.of(context)
        ..hideCurrentSnackBar()
        ..showSnackBar(SnackBar(content: Text(message)));
      return;
    }

    if (widget.input.useCustomFcr) {
      final fcr = double.tryParse(normalizeDigits(widget.input.customFcr).trim());
      if (fcr == null || !fcr.isFinite || fcr <= 0) {
        final message = widget.lang == AppLanguage.ar
            ? 'أدخل قيمة FCR صحيحة أكبر من صفر.'
            : 'Enter a valid FCR greater than zero.';
        ScaffoldMessenger.of(context)
          ..hideCurrentSnackBar()
          ..showSnackBar(SnackBar(content: Text(message)));
        return;
      }
    }

    widget.onCalculate();
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings(widget.lang);
    final feeds = kFeedsBySpecies[widget.species.id] ?? [];
    final unitSym = widget.input.weightUnit == WeightUnit.lb ? 'lb' : 'kg';
    final selectedFeedId = feeds.any((f) => f.id == widget.input.feedTypeId)
        ? widget.input.feedTypeId
        : (feeds.isNotEmpty ? feeds.first.id : null);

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
              strings.step2Title(widget.species.localizedName(widget.lang)),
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
                    selected: {widget.input.weightUnit},
                    onSelectionChanged: (set) {
                      final nextUnit = set.first;
                      if (nextUnit == widget.input.weightUnit) return;
                      final currentPrice = double.tryParse(
                        normalizeDigits(widget.input.costPerKg).trim(),
                      );
                      final convertedPrice = currentPrice == null
                          ? widget.input.costPerKg
                          : (nextUnit == WeightUnit.lb
                                  ? currentPrice * 0.45359237
                                  : currentPrice / 0.45359237)
                              .toStringAsFixed(2);
                      widget.onChanged(widget.input.copyWith(
                        weightUnit: nextUnit,
                        costPerKg: convertedPrice,
                      ));
                    },
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: InputDecorator(
                    decoration: const InputDecoration(
                      border: OutlineInputBorder(),
                      contentPadding: EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      isDense: true,
                    ),
                    child: DropdownButtonHideUnderline(
                      child: DropdownButton<String>(
                        value: widget.input.currency,
                        isExpanded: true,
                        isDense: true,
                        items: kCurrencies
                            .map((c) => DropdownMenuItem(
                                  value: c.code,
                                  child: Text('${c.code} (${c.symbol})', style: const TextStyle(fontSize: 12)),
                                ))
                            .toList(),
                        onChanged: (val) {
                          if (val != null) {
                            widget.onChanged(widget.input.copyWith(currency: val));
                          }
                        },
                      ),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    controller: _weightCtrl,
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    decoration: InputDecoration(
                      labelText: '${strings.weightLabel} ($unitSym)',
                      border: const OutlineInputBorder(),
                      isDense: true,
                    ),
                    onChanged: (v) => widget.onChanged(widget.input.copyWith(weight: v)),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextFormField(
                    controller: _countCtrl,
                    keyboardType: TextInputType.number,
                    decoration: InputDecoration(
                      labelText: strings.countLabel(widget.species.localizedUnit(widget.lang)),
                      border: const OutlineInputBorder(),
                      isDense: true,
                    ),
                    onChanged: (v) => widget.onChanged(widget.input.copyWith(count: v)),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    controller: _ageCtrl,
                    keyboardType: TextInputType.number,
                    decoration: InputDecoration(
                      labelText: '${strings.ageLabel} (${strings.optional})',
                      border: const OutlineInputBorder(),
                      isDense: true,
                    ),
                    onChanged: (v) => widget.onChanged(widget.input.copyWith(age: v)),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextFormField(
                    controller: _costCtrl,
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    decoration: InputDecoration(
                      labelText: '${strings.costLabel} (${getCurrencySymbol(widget.input.currency)}/$unitSym)',
                      border: const OutlineInputBorder(),
                      isDense: true,
                    ),
                    onChanged: (v) => widget.onChanged(widget.input.copyWith(costPerKg: v)),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            if (feeds.isNotEmpty && selectedFeedId != null)
              InputDecorator(
                decoration: InputDecoration(
                  labelText: strings.feedTypeLabel,
                  border: const OutlineInputBorder(),
                  contentPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  isDense: true,
                ),
                child: DropdownButtonHideUnderline(
                  child: DropdownButton<String>(
                    value: selectedFeedId,
                    isExpanded: true,
                    isDense: true,
                    items: feeds
                        .map((f) => DropdownMenuItem(
                              value: f.id,
                              child: Text(
                                f.localizedName(widget.lang),
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(fontSize: 13),
                              ),
                            ))
                        .toList(),
                    onChanged: (id) {
                      if (id == null) return;
                      final f = feeds.firstWhere((item) => item.id == id, orElse: () => feeds.first);
                      widget.onChanged(widget.input.copyWith(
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
                ),
              ),
            const SizedBox(height: 10),
            SwitchListTile.adaptive(
              contentPadding: EdgeInsets.zero,
              dense: true,
              title: Text(strings.customFcrToggle, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
              value: widget.input.useCustomFcr,
              onChanged: (v) {
                final nextFcr = v && widget.input.customFcr.isEmpty
                    ? widget.species.defaultFcr.toString()
                    : widget.input.customFcr;
                widget.onChanged(widget.input.copyWith(
                  useCustomFcr: v,
                  customFcr: nextFcr,
                ));
              },
            ),
            if (widget.input.useCustomFcr) ...[
              TextFormField(
                controller: _customFcrCtrl,
                keyboardType: const TextInputType.numberWithOptions(decimal: true),
                decoration: InputDecoration(
                  labelText: 'FCR (${widget.species.defaultFcr})',
                  border: const OutlineInputBorder(),
                  isDense: true,
                ),
                onChanged: (v) => widget.onChanged(widget.input.copyWith(customFcr: v)),
              ),
              const SizedBox(height: 10),
            ],
            SwitchListTile.adaptive(
              contentPadding: EdgeInsets.zero,
              dense: true,
              title: Text(strings.customizeFeedNutrients, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
              value: widget.input.isCustomFeed,
              onChanged: (v) => widget.onChanged(widget.input.copyWith(isCustomFeed: v)),
            ),
            if (widget.input.isCustomFeed) ...[
              const SizedBox(height: 6),
              Row(
                children: [
                  Expanded(
                    child: TextFormField(
                      controller: _proteinCtrl,
                      keyboardType: const TextInputType.numberWithOptions(decimal: true),
                      decoration: InputDecoration(
                        labelText: '${strings.crudeProtein} %',
                        border: const OutlineInputBorder(),
                        isDense: true,
                      ),
                      onChanged: (v) => widget.onChanged(widget.input.copyWith(customProtein: v)),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: TextFormField(
                      controller: _energyCtrl,
                      keyboardType: TextInputType.number,
                      decoration: const InputDecoration(
                        labelText: 'Energy kcal',
                        border: OutlineInputBorder(),
                        isDense: true,
                      ),
                      onChanged: (v) => widget.onChanged(widget.input.copyWith(customEnergy: v)),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  Expanded(
                    child: TextFormField(
                      controller: _fiberCtrl,
                      keyboardType: const TextInputType.numberWithOptions(decimal: true),
                      decoration: InputDecoration(
                        labelText: '${strings.crudeFiber} %',
                        border: const OutlineInputBorder(),
                        isDense: true,
                      ),
                      onChanged: (v) => widget.onChanged(widget.input.copyWith(customFiber: v)),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: TextFormField(
                      controller: _fatCtrl,
                      keyboardType: const TextInputType.numberWithOptions(decimal: true),
                      decoration: InputDecoration(
                        labelText: '${strings.crudeFat} %',
                        border: const OutlineInputBorder(),
                        isDense: true,
                      ),
                      onChanged: (v) => widget.onChanged(widget.input.copyWith(customFat: v)),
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
