import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:share_plus/share_plus.dart';
import '../models/feed_models.dart';
import '../data/breeding_data.dart';
import '../data/currencies_data.dart';
import '../data/translations.dart';
import '../services/pdf_report_service.dart';

class ResultsViewCard extends StatelessWidget {
  final Species? species;
  final FeedType? feedType;
  final CalculationInput input;
  final CalculationResult? result;
  final AppLanguage lang;
  final VoidCallback onReset;

  const ResultsViewCard({
    super.key,
    required this.species,
    required this.feedType,
    required this.input,
    required this.result,
    required this.lang,
    required this.onReset,
  });

  String _advisoryForCategory(AnimalCategory cat, AppStrings s) {
    switch (cat) {
      case AnimalCategory.aquatic:
        return s.advisoryAquatic;
      case AnimalCategory.land:
        return s.advisoryLand;
      case AnimalCategory.specialty:
        return s.advisorySpecialty;
      case AnimalCategory.crops:
        return s.advisoryCrops;
    }
  }

  String _buildPlainTextReport(AppStrings strings, String unitSym, String currencySym) {
    final sp = species!;
    final ft = feedType!;
    final res = result!;
    final breeding = kBreedingSchedules[sp.id];

    final buf = StringBuffer();
    buf.writeln('FeedCalc Pro — ${sp.localizedName(lang)}');
    buf.writeln('${strings.feedTypeLabel}: ${ft.localizedName(lang)}');
    buf.writeln('----------------------------------------');
    buf.writeln('${strings.totalDailyFeed}: ${formatNum(res.dailyFeedTotal, 2)} $unitSym/day');
    buf.writeln('${strings.dailyProtein}: ${formatNum(res.dailyProtein, 2)} $unitSym');
    buf.writeln('${strings.dailyEnergy}: ${formatNum(res.dailyEnergy, 2)} Mcal');
    buf.writeln('${strings.fcr}: ${formatNum(res.fcr, 2)} (${formatNum(res.feedConversionEfficiency, 1)}%)');
    if (res.dailyCost != null) {
      buf.writeln('${strings.dailyCost} ${formatNum(res.dailyCost!, 2)} $currencySym | ${strings.monthlyCost} ${formatNum(res.monthlyCost ?? 0, 2)} $currencySym');
    }
    buf.writeln('\n${strings.scheduleTitle}:');
    for (final t in res.feedingTimes) {
      buf.writeln('• $t — ${formatNum(res.feedPerMealTotal, 2)} $unitSym');
    }
    if (breeding != null) {
      buf.writeln('\n${strings.breedingAlertTitle}:');
      buf.writeln('${strings.breedingCycleLabel} ${breeding.cycle(lang)}');
      buf.writeln('${strings.breedingOptimalTimeLabel} ${breeding.optimalTime(lang)}');
      buf.writeln('${strings.breedingAdviceLabel} ${breeding.advice(lang)}');
    }
    buf.writeln('\n© ZAKARYA Bessioud (+213655870392)');
    return buf.toString();
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings(lang);

    if (species == null || feedType == null || result == null) {
      return Card(
        elevation: 0,
        color: Colors.white,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(18),
          side: BorderSide(color: Colors.grey.shade200),
        ),
        child: Padding(
          padding: const EdgeInsets.all(28),
          child: Column(
            children: [
              const Icon(Icons.analytics_outlined, size: 48, color: Color(0xFF6EE7B7)),
              const SizedBox(height: 12),
              Text(strings.resultsEmptyTitle, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
              const SizedBox(height: 6),
              Text(
                strings.resultsEmptyDesc,
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 13, color: Colors.grey.shade600),
              ),
            ],
          ),
        ),
      );
    }

    final sp = species!;
    final ft = feedType!;
    final res = result!;
    final unitSym = input.weightUnit == WeightUnit.lb ? 'lb' : 'kg';
    final currencySym = getCurrencySymbol(input.currency);
    final breeding = kBreedingSchedules[sp.id];

    // Dynamic max bar ceilings (supports 68% spirulina CP, 34% BSF fat, 80% moisture fodder)
    final double maxProteinCap = ft.protein > 50 ? 75 : 50;
    final double maxFatCap = (ft.fat ?? 0) > 30 ? 40 : 30;
    final double maxMoistureCap = ft.moisture > 70 ? 90 : 70;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Primary KPI Hero Card
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [Color(0xFF065F46), Color(0xFF059669)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(18),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          strings.resultsCardTitle,
                          style: const TextStyle(color: Color(0xFFD1FAE5), fontSize: 12, fontWeight: FontWeight.w600),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          sp.localizedName(lang),
                          style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w800),
                        ),
                      ],
                    ),
                  ),
                  IconButton.filledTonal(
                    onPressed: onReset,
                    icon: const Icon(Icons.refresh_rounded, size: 20),
                    tooltip: strings.newCalculation,
                  ),
                ],
              ),
              const SizedBox(height: 14),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: Colors.white.withOpacity(0.14),
                  borderRadius: BorderRadius.circular(14),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      strings.totalDailyFeed,
                      style: const TextStyle(color: Color(0xFFA7F3D0), fontSize: 12),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      '${formatNum(res.dailyFeedTotal, 2)} $unitSym / ${lang == AppLanguage.ar ? 'يوم' : 'day'}',
                      style: const TextStyle(color: Colors.white, fontSize: 26, fontWeight: FontWeight.w900),
                    ),
                    Text(
                      '~${formatNum(res.dailyFeedPerUnit * 1000, 0)} g / ${sp.localizedUnit(lang)}',
                      style: const TextStyle(color: Color(0xFFD1FAE5), fontSize: 12),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: _MiniKpi(
                      label: strings.dailyProtein,
                      value: '${formatNum(res.dailyProtein, 2)} $unitSym',
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: _MiniKpi(
                      label: strings.dailyEnergy,
                      value: '${formatNum(res.dailyEnergy, 1)} ${strings.energyUnit}',
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: _MiniKpi(
                      label: strings.fcr,
                      value: '${formatNum(res.fcr, 2)} (${formatNum(res.feedConversionEfficiency, 0)}%)',
                    ),
                  ),
                ],
              ),
              if (res.dailyCost != null) ...[
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                  decoration: BoxDecoration(
                    color: Colors.black.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        '${strings.dailyCost} ${formatNum(res.dailyCost!, 2)} $currencySym',
                        style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 12.5),
                      ),
                      Text(
                        '${strings.monthlyCost} ${formatNum(res.monthlyCost ?? 0, 2)} $currencySym',
                        style: const TextStyle(color: Color(0xFFFDE68A), fontWeight: FontWeight.w700, fontSize: 12.5),
                      ),
                    ],
                  ),
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: 14),

        // Action Bar: Copy / Share / PDF
        Row(
          children: [
            Expanded(
              child: OutlinedButton.icon(
                onPressed: () {
                  final text = _buildPlainTextReport(strings, unitSym, currencySym);
                  Clipboard.setData(ClipboardData(text: text));
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(content: Text('${strings.copyReport} ✓')),
                  );
                },
                icon: const Icon(Icons.copy_rounded, size: 17),
                label: Text(strings.copyReport, style: const TextStyle(fontSize: 12)),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: OutlinedButton.icon(
                onPressed: () {
                  final text = _buildPlainTextReport(strings, unitSym, currencySym);
                  Share.share(text, subject: 'FeedCalc Pro — ${sp.localizedName(lang)}');
                },
                icon: const Icon(Icons.share_rounded, size: 17),
                label: Text(strings.shareReport, style: const TextStyle(fontSize: 12)),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: FilledButton.icon(
                style: FilledButton.styleFrom(backgroundColor: const Color(0xFF047857)),
                onPressed: () => PdfReportService.exportFeedPdfReport(
                  species: sp,
                  feedType: ft,
                  input: input,
                  result: res,
                  lang: lang,
                ),
                icon: const Icon(Icons.picture_as_pdf_rounded, size: 17),
                label: Text(strings.pdfReport, style: const TextStyle(fontSize: 12)),
              ),
            ),
          ],
        ),
        const SizedBox(height: 14),

        // Nutritional Composition Card
        Card(
          elevation: 0,
          color: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: Colors.grey.shade200),
          ),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${strings.nutritionalTitle} — ${ft.localizedName(lang)}',
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 4),
                Text(
                  ft.localizedDescription(lang),
                  style: TextStyle(fontSize: 12, color: Colors.grey.shade600),
                ),
                const SizedBox(height: 12),
                _NutrientBar(label: strings.crudeProtein, value: ft.protein, max: maxProteinCap, unit: '%', color: const Color(0xFF059669)),
                _NutrientBar(label: strings.metabolizableEnergy, value: ft.energy, max: 4000, unit: ' kcal/kg', color: Colors.amber.shade700),
                _NutrientBar(label: strings.crudeFiber, value: ft.fiber, max: 45, unit: '%', color: Colors.teal),
                if (ft.fat != null)
                  _NutrientBar(label: strings.crudeFat, value: ft.fat!, max: maxFatCap, unit: '%', color: Colors.orange),
                _NutrientBar(label: strings.moisture, value: ft.moisture, max: maxMoistureCap, unit: '%', color: Colors.blue),
                _NutrientBar(label: strings.totalAsh, value: ft.ash, max: 35, unit: '%', color: Colors.blueGrey),
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),

        // Feeding Schedule & Scientific Advisory
        Card(
          elevation: 0,
          color: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: Colors.grey.shade200),
          ),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const Icon(Icons.schedule_rounded, color: Color(0xFF059669), size: 20),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(strings.scheduleTitle, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w800)),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                ...res.feedingTimes.map(
                  (time) => Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: Container(
                      padding: const EdgeInsets.all(10),
                      decoration: BoxDecoration(
                        color: const Color(0xFFF0FDF4),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Row(
                        children: [
                          const Icon(Icons.check_circle, size: 16, color: Color(0xFF059669)),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Text(time, style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w600)),
                          ),
                          Text(
                            '${formatNum(res.feedPerMealTotal, 2)} $unitSym',
                            style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w800, color: Color(0xFF047857)),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
                const Divider(height: 20),
                Text(strings.advisoryTitle, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800)),
                const SizedBox(height: 4),
                Text(
                  _advisoryForCategory(sp.category, strings),
                  style: TextStyle(fontSize: 12, color: Colors.grey.shade700, height: 1.45),
                ),
              ],
            ),
          ),
        ),

        if (breeding != null) ...[
          const SizedBox(height: 14),
          Card(
            elevation: 0,
            color: const Color(0xFFFFFBEB),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
              side: BorderSide(color: Colors.amber.shade200),
            ),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(Icons.biotech_rounded, color: Colors.amber.shade800, size: 20),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          strings.breedingAlertTitle,
                          style: TextStyle(fontSize: 14, fontWeight: FontWeight.w800, color: Colors.amber.shade900),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  _BreedingLine(title: strings.breedingCycleLabel, value: breeding.cycle(lang)),
                  _BreedingLine(title: strings.breedingOptimalTimeLabel, value: breeding.optimalTime(lang)),
                  _BreedingLine(title: strings.breedingGestationLabel, value: breeding.gestation(lang)),
                  _BreedingLine(title: strings.breedingSignsLabel, value: breeding.signs(lang)),
                  _BreedingLine(title: strings.breedingAdviceLabel, value: breeding.advice(lang)),
                ],
              ),
            ),
          ),
        ],
      ],
    );
  }
}

class _MiniKpi extends StatelessWidget {
  final String label;
  final String value;
  const _MiniKpi({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.12),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(color: Color(0xFFD1FAE5), fontSize: 10.5)),
          const SizedBox(height: 3),
          Text(value, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(color: Colors.white, fontSize: 12.5, fontWeight: FontWeight.w800)),
        ],
      ),
    );
  }
}

class _NutrientBar extends StatelessWidget {
  final String label;
  final double value;
  final double max;
  final String unit;
  final Color color;

  const _NutrientBar({
    required this.label,
    required this.value,
    required this.max,
    required this.unit,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    final pct = (value / max).clamp(0.0, 1.0);
    return Padding(
      padding: const EdgeInsets.only(bottom: 9),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(label, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
              Text('${formatNum(value, value >= 100 ? 0 : 1)}$unit', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w800, color: color)),
            ],
          ),
          const SizedBox(height: 4),
          ClipRRect(
            borderRadius: BorderRadius.circular(6),
            child: LinearProgressIndicator(
              value: pct,
              minHeight: 7,
              backgroundColor: Colors.grey.shade200,
              valueColor: AlwaysStoppedAnimation(color),
            ),
          ),
        ],
      ),
    );
  }
}

class _BreedingLine extends StatelessWidget {
  final String title;
  final String value;
  const _BreedingLine({required this.title, required this.value});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 7),
      child: RichText(
        text: TextSpan(
          style: TextStyle(fontSize: 12.5, color: Colors.grey.shade900, height: 1.4),
          children: [
            TextSpan(text: '$title ', style: TextStyle(fontWeight: FontWeight.w800, color: Colors.amber.shade900)),
            TextSpan(text: value),
          ],
        ),
      ),
    );
  }
}
