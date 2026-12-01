import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:feedcalc_pro/main.dart';
import 'package:feedcalc_pro/models/feed_models.dart';
import 'package:feedcalc_pro/data/species_data.dart';
import 'package:feedcalc_pro/data/breeding_data.dart';
import 'package:feedcalc_pro/data/translations.dart';
import 'package:feedcalc_pro/services/calculator_service.dart';
import 'package:feedcalc_pro/services/license_service.dart';

void main() {
  test('All 23 species have feeds and breeding schedules and valid quick presets', () {
    expect(kSpeciesList.length, 23);

    for (final sp in kSpeciesList) {
      expect(kFeedsBySpecies[sp.id], isNotEmpty, reason: 'Missing feeds for ${sp.id}');
      expect(kBreedingSchedules.containsKey(sp.id), isTrue, reason: 'Missing breeding schedule for ${sp.id}');
    }

    for (final preset in kQuickPresets) {
      final feeds = kFeedsBySpecies[preset.speciesId];
      expect(feeds, isNotNull);
      expect(feeds!.any((f) => f.id == preset.feedTypeId), isTrue);
    }
  });

  test('normalizeDigits and AppStrings handle Arabic localization', () {
    expect(normalizeDigits('٠١٢٣٤٥٦٧٨٩٫٥'), '0123456789.5');
    const strings = AppStrings(AppLanguage.ar);
    expect(strings.isRtl, isTrue);
    expect(strings.appName, isNotEmpty);
  });

  test('calculateFeed computes accurate daily rations with Arabic digit normalization', () {
    final tilapia = kSpeciesList.firstWhere((s) => s.id == 'tilapia');
    final feed = kFeedsBySpecies['tilapia']!.first;

    final input = CalculationInput(
      speciesId: 'tilapia',
      age: '60',
      weight: '٠.٢٥',
      count: '١٠٠٠',
      feedTypeId: feed.id,
      customFcr: '',
      useCustomFcr: false,
      costPerKg: '120',
      currency: 'DZD',
      weightUnit: WeightUnit.kg,
      isCustomFeed: false,
      customFeedName: '',
      customProtein: feed.protein.toString(),
      customEnergy: feed.energy.toString(),
      customFiber: feed.fiber.toString(),
      customFat: (feed.fat ?? 6.0).toString(),
      customMoisture: feed.moisture.toString(),
      customAsh: feed.ash.toString(),
    );

    final result = calculateFeed(
      species: tilapia,
      feedType: feed,
      input: input,
      lang: AppLanguage.ar,
    );

    expect(result, isNotNull);
    expect(result!.dailyFeedTotal, greaterThan(0));
    expect(result.dailyProtein, greaterThan(0));
    expect(result.dailyCost, greaterThan(0));
    expect(result.feedingTimes, isNotEmpty);
  });

  test('calculateSolarPump computes PV panels and inverter capacity', () {
    final res = calculateSolarPump(
      waterQ: 120,
      totalHead: 65,
      panelWatt: 550,
      peakSunHours: 5.5,
      pumpType: PumpMotorType.ac3Phase,
      panelType: SolarPanelType.monoBlack,
      inverterType: InverterType.hybrid,
      gridStatus: GridStatus.yes,
      qualityTier: QualityTier.premium,
      lang: AppLanguage.en,
    );

    expect(res, isNotNull);
    expect(res!.panelCount, greaterThan(0));
    expect(res.inverterKw, greaterThan(0));
    expect(res.backupGeneratorKva, isNotNull);
  });

  test('LicenseService validates generated keys and master developer key', () {
    final masterResult = LicenseService.verifyLicenseKey(LicenseService.masterDeveloperKey);
    expect(masterResult.valid, isTrue);
    expect(masterResult.tier, 'lifetime');

    final generated = LicenseService.generateClientKey(serviceCode: 'SPR', days: 30);
    final clientResult = LicenseService.verifyLicenseKey(generated);
    expect(clientResult.valid, isTrue);
    expect(clientResult.serviceId, 'spirulina');
  });

  testWidgets('FeedCalcProApp builds cleanly in Arabic RTL mode', (tester) async {
    SharedPreferences.setMockInitialValues(const <String, Object>{});
    await tester.pumpWidget(const FeedCalcProApp());
    await tester.pumpAndSettle();

    expect(find.byType(FeedCalcProApp), findsOneWidget);
  });
}
