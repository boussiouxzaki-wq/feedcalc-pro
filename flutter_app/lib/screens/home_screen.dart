import 'package:flutter/material.dart';
import '../models/feed_models.dart';
import '../data/species_data.dart';
import '../data/translations.dart';
import '../services/calculator_service.dart';
import '../services/license_service.dart';
import '../widgets/species_selector_card.dart';
import '../widgets/input_form_card.dart';
import '../widgets/results_view_card.dart';
import 'solar_pump_screen.dart';
import 'activation_license_screen.dart';

class HomeScreen extends StatefulWidget {
  final AppLanguage lang;
  final ValueChanged<AppLanguage> onLanguageChanged;

  const HomeScreen({
    super.key,
    required this.lang,
    required this.onLanguageChanged,
  });

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _tabIndex = 0;
  String? _highlightedSpeciesId;

  LicenseStatus _licenseStatus = const LicenseStatus(
    isActivated: false,
    hasMasterAccess: false,
    unlockedServicesCount: 0,
    activeServices: [],
    clientName: null,
    tier: 'free',
  );

  late CalculationInput _input;
  CalculationResult? _result;

  @override
  void initState() {
    super.initState();
    final tilapiaFeeds = kFeedsBySpecies['tilapia']!;
    final firstFeed = tilapiaFeeds.first;
    _input = CalculationInput(
      speciesId: 'tilapia',
      age: '60',
      weight: '0.25',
      count: '1000',
      feedTypeId: firstFeed.id,
      customFcr: '',
      useCustomFcr: false,
      costPerKg: '120',
      currency: 'DZD',
      weightUnit: WeightUnit.kg,
      isCustomFeed: false,
      customFeedName: '',
      customProtein: firstFeed.protein.toString(),
      customEnergy: firstFeed.energy.toString(),
      customFiber: firstFeed.fiber.toString(),
      customFat: (firstFeed.fat ?? 4.5).toString(),
      customMoisture: firstFeed.moisture.toString(),
      customAsh: firstFeed.ash.toString(),
    );
    _recalculate();
    _refreshLicense();
  }

  Future<void> _refreshLicense() async {
    final status = await LicenseService.getLicenseStatus();
    if (!mounted) return;
    setState(() => _licenseStatus = status);
  }

  Species get _selectedSpecies => kSpeciesList.firstWhere(
        (s) => s.id == _input.speciesId,
        orElse: () => kSpeciesList.first,
      );

  FeedType get _effectiveFeedType {
    final feeds = kFeedsBySpecies[_input.speciesId] ?? [];
    final baseFeed = feeds.firstWhere(
      (f) => f.id == _input.feedTypeId,
      orElse: () => feeds.first,
    );
    if (!_input.isCustomFeed) return baseFeed;

    return baseFeed.copyWith(
      nameAr: _input.customFeedName.isNotEmpty ? _input.customFeedName : null,
      nameEn: _input.customFeedName.isNotEmpty ? _input.customFeedName : null,
      protein: double.tryParse(normalizeDigits(_input.customProtein)) ?? baseFeed.protein,
      energy: double.tryParse(normalizeDigits(_input.customEnergy)) ?? baseFeed.energy,
      fiber: double.tryParse(normalizeDigits(_input.customFiber)) ?? baseFeed.fiber,
      fat: double.tryParse(normalizeDigits(_input.customFat)) ?? baseFeed.fat,
      moisture: double.tryParse(normalizeDigits(_input.customMoisture)) ?? baseFeed.moisture,
      ash: double.tryParse(normalizeDigits(_input.customAsh)) ?? baseFeed.ash,
      isCustom: true,
    );
  }

  void _recalculate() {
    _result = calculateFeed(
      species: _selectedSpecies,
      feedType: _effectiveFeedType,
      input: _input,
      lang: widget.lang,
    );
  }

  void _selectSpecies(String speciesId) {
    final feeds = kFeedsBySpecies[speciesId] ?? [];
    final firstFeed = feeds.first;
    final sp = kSpeciesList.firstWhere((s) => s.id == speciesId, orElse: () => kSpeciesList.first);
    final defaultWeight = sp.category == AnimalCategory.aquatic
        ? '0.35'
        : sp.id == 'beef_cow' || sp.id == 'dairy_cow' || sp.id == 'camel'
            ? '450'
            : '1.5';

    setState(() {
      _input = _input.copyWith(
        speciesId: speciesId,
        weight: defaultWeight,
        count: sp.category == AnimalCategory.land ? '50' : '100',
        feedTypeId: firstFeed.id,
        useCustomFcr: false,
        customFcr: '',
        isCustomFeed: false,
        customProtein: firstFeed.protein.toString(),
        customEnergy: firstFeed.energy.toString(),
        customFiber: firstFeed.fiber.toString(),
        customFat: (firstFeed.fat ?? 4.5).toString(),
        customMoisture: firstFeed.moisture.toString(),
        customAsh: firstFeed.ash.toString(),
      );
      _recalculate();
    });
  }

  void _applyPreset(QuickPreset preset) {
    if (!LicenseService.isSpeciesUnlockedSync(preset.speciesId, _licenseStatus)) {
      _promptActivation(preset.speciesId);
      return;
    }
    final feeds = kFeedsBySpecies[preset.speciesId] ?? [];
    final feed = feeds.firstWhere((f) => f.id == preset.feedTypeId, orElse: () => feeds.first);
    setState(() {
      _input = _input.copyWith(
        speciesId: preset.speciesId,
        age: preset.age,
        weight: preset.weight,
        count: preset.count,
        feedTypeId: feed.id,
        useCustomFcr: false,
        customFcr: '',
        isCustomFeed: false,
        customProtein: feed.protein.toString(),
        customEnergy: feed.energy.toString(),
        customFiber: feed.fiber.toString(),
        customFat: (feed.fat ?? 4.5).toString(),
        customMoisture: feed.moisture.toString(),
        customAsh: feed.ash.toString(),
      );
      _tabIndex = 0;
      _recalculate();
    });
  }

  void _promptActivation(String speciesId) {
    final sp = kSpeciesList.firstWhere((s) => s.id == speciesId, orElse: () => kSpeciesList.first);
    final isAr = widget.lang == AppLanguage.ar;

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Row(
          children: [
            const Icon(Icons.lock_outline_rounded, color: Color(0xFFD97706)),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                isAr ? 'مطلوب تفعيل ${sp.localizedName(widget.lang)}' : 'Activate ${sp.localizedName(widget.lang)}',
                style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
              ),
            ),
          ],
        ),
        content: Text(
          isAr
              ? 'أيقونة سمك البلطي مفتوحة مجاناً للتجربة. لتفعيل [${sp.localizedName(widget.lang)}] (3 دولار / 650 دج) أو الباقة الشاملة VIP (15 دولار / 3200 دج)، انتقل إلى شاشة التراخيص والتفعيل.'
              : 'Tilapia is unlocked as a free demo. Activate [${sp.localizedName(widget.lang)}] (Single Icon \$3) or the VIP Bundle (\$15) in the License & Activation tab.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: Text(isAr ? 'إلغاء' : 'Cancel'),
          ),
          FilledButton(
            style: FilledButton.styleFrom(backgroundColor: const Color(0xFF059669)),
            onPressed: () {
              Navigator.pop(ctx);
              setState(() {
                _highlightedSpeciesId = speciesId;
                _tabIndex = 2;
              });
            },
            child: Text(isAr ? 'الانتقال للتفعيل' : 'Go to Activation'),
          ),
        ],
      ),
    );
  }

  void _showPresetsSheet() {
    final strings = AppStrings(widget.lang);
    showModalBottomSheet(
      context: context,
      showDragHandle: true,
      isScrollControlled: true,
      builder: (ctx) => DraggableScrollableSheet(
        expand: false,
        initialChildSize: 0.65,
        maxChildSize: 0.9,
        builder: (_, controller) => ListView.separated(
          controller: controller,
          padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
          itemCount: kQuickPresets.length + 1,
          separatorBuilder: (context, index) => const SizedBox(height: 8),
          itemBuilder: (context, idx) {
            if (idx == 0) {
              return Padding(
                padding: const EdgeInsets.only(bottom: 6),
                child: Text(
                  strings.quickPresets,
                  style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w900),
                ),
              );
            }
            final preset = kQuickPresets[idx - 1];
            final unlocked = LicenseService.isSpeciesUnlockedSync(preset.speciesId, _licenseStatus);
            return ListTile(
              tileColor: unlocked ? const Color(0xFFF0FDF4) : Colors.grey.shade100,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              leading: Icon(
                unlocked ? Icons.flash_on_rounded : Icons.lock_outline,
                color: unlocked ? const Color(0xFF059669) : Colors.amber.shade800,
              ),
              title: Text(
                preset.localizedName(widget.lang),
                style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700),
              ),
              trailing: Text(
                unlocked ? 'USE' : r'$3',
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w800,
                  color: unlocked ? const Color(0xFF059669) : Colors.amber.shade900,
                ),
              ),
              onTap: () {
                Navigator.pop(ctx);
                _applyPreset(preset);
              },
            );
          },
        ),
      ),
    );
  }

  String _langLabel(AppLanguage l) {
    switch (l) {
      case AppLanguage.ar:
        return 'العربية';
      case AppLanguage.en:
        return 'English';
      case AppLanguage.fr:
        return 'Français';
      case AppLanguage.es:
        return 'Español';
      case AppLanguage.de:
        return 'Deutsch';
      case AppLanguage.zh:
        return '中文';
    }
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings(widget.lang);

    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      appBar: AppBar(
        backgroundColor: Colors.white,
        surfaceTintColor: Colors.white,
        elevation: 0,
        titleSpacing: 14,
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(7),
              decoration: BoxDecoration(
                color: const Color(0xFF059669),
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Icon(Icons.eco_rounded, color: Colors.white, size: 20),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    strings.appName,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 15.5, fontWeight: FontWeight.w900),
                  ),
                  Text(
                    'FeedCalc Pro Native',
                    style: TextStyle(fontSize: 10.5, color: Colors.grey.shade600, fontWeight: FontWeight.w600),
                  ),
                ],
              ),
            ),
          ],
        ),
        actions: [
          if (_tabIndex == 0)
            IconButton(
              onPressed: _showPresetsSheet,
              tooltip: strings.quickPresets,
              icon: const Icon(Icons.bolt_rounded, color: Color(0xFF059669)),
            ),
          PopupMenuButton<AppLanguage>(
            tooltip: 'Language',
            icon: const Icon(Icons.translate_rounded),
            initialValue: widget.lang,
            onSelected: (newLang) {
              widget.onLanguageChanged(newLang);
              setState(() => _recalculate());
            },
            itemBuilder: (ctx) => AppLanguage.values
                .map((l) => PopupMenuItem(
                      value: l,
                      child: Row(
                        children: [
                          if (l == widget.lang)
                            const Icon(Icons.check, size: 16, color: Color(0xFF059669))
                          else
                            const SizedBox(width: 16),
                          const SizedBox(width: 8),
                          Text(_langLabel(l)),
                        ],
                      ),
                    ))
                .toList(),
          ),
          Padding(
            padding: const EdgeInsetsDirectional.only(end: 10),
            child: InkWell(
              borderRadius: BorderRadius.circular(20),
              onTap: () => setState(() => _tabIndex = 2),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
                decoration: BoxDecoration(
                  color: _licenseStatus.hasMasterAccess
                      ? const Color(0xFFD1FAE5)
                      : _licenseStatus.isActivated
                          ? Colors.blue.shade50
                          : Colors.amber.shade100,
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  _licenseStatus.hasMasterAccess
                      ? 'VIP'
                      : _licenseStatus.isActivated
                          ? 'PRO'
                          : 'DEMO',
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w900,
                    color: _licenseStatus.hasMasterAccess
                        ? const Color(0xFF047857)
                        : _licenseStatus.isActivated
                            ? Colors.blue.shade800
                            : Colors.amber.shade900,
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
      body: IndexedStack(
        index: _tabIndex,
        children: [
          // Tab 0: Feed & Production Calculator
          ListView(
            padding: const EdgeInsets.all(14),
            children: [
              // Trial / Solar Quick Banner
              if (!_licenseStatus.hasMasterAccess)
                InkWell(
                  onTap: () => setState(() => _tabIndex = 2),
                  borderRadius: BorderRadius.circular(14),
                  child: Container(
                    margin: const EdgeInsets.only(bottom: 12),
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFFBEB),
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: Colors.amber.shade300),
                    ),
                    child: Row(
                      children: [
                        Icon(Icons.workspace_premium_rounded, color: Colors.amber.shade800),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(
                            widget.lang == AppLanguage.ar
                                ? 'الوضع التجريبي: البلطي مجاني. اضغط هنا لتفعيل أي أيقونة (3\$) أو الباقة الشاملة VIP.'
                                : 'Trial Mode: Tilapia is free. Tap here to unlock single icons (\$3) or VIP Full Bundle.',
                            style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Colors.amber.shade900),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),

              // Solar Pump quick shortcut card
              InkWell(
                onTap: () => setState(() => _tabIndex = 1),
                borderRadius: BorderRadius.circular(14),
                child: Container(
                  margin: const EdgeInsets.only(bottom: 12),
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFEF3C7).withAlpha(140),
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: Colors.amber.shade200),
                  ),
                  child: Row(
                    children: [
                      const Icon(Icons.solar_power_rounded, color: Color(0xFFD97706)),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Text(
                          strings.solarCalcTitle,
                          style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: Color(0xFF92400E)),
                        ),
                      ),
                      const Icon(Icons.arrow_forward_ios_rounded, size: 15, color: Color(0xFF92400E)),
                    ],
                  ),
                ),
              ),

              SpeciesSelectorCard(
                selectedSpeciesId: _input.speciesId,
                lang: widget.lang,
                licenseStatus: _licenseStatus,
                onSelectSpecies: _selectSpecies,
                onRequireActivation: _promptActivation,
              ),
              const SizedBox(height: 14),
              InputFormCard(
                species: _selectedSpecies,
                input: _input,
                lang: widget.lang,
                onChanged: (updated) {
                  setState(() {
                    _input = updated;
                    _recalculate();
                  });
                },
                onCalculate: () => setState(_recalculate),
              ),
              const SizedBox(height: 14),
              ResultsViewCard(
                species: _selectedSpecies,
                feedType: _effectiveFeedType,
                input: _input,
                result: _result,
                lang: widget.lang,
                onReset: () => _selectSpecies(_input.speciesId),
              ),
              const SizedBox(height: 16),

              // Veterinary Disclaimer & Developer Credit Footer
              Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: Colors.grey.shade200),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      strings.veterinaryDisclaimerTitle,
                      style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w800),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      strings.veterinaryDisclaimerText,
                      style: TextStyle(fontSize: 11.5, color: Colors.grey.shade700, height: 1.4),
                    ),
                    const Divider(height: 18),
                    Text(
                      '${strings.devBy} ${strings.devName} • ${strings.devPhone}',
                      style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w800, color: Color(0xFF047857)),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),
            ],
          ),

          // Tab 1: Solar Pump Calculator
          SolarPumpScreen(lang: widget.lang),

          // Tab 2: Activation, License & IP
          ActivationLicenseScreen(
            lang: widget.lang,
            licenseStatus: _licenseStatus,
            onLicenseChanged: _refreshLicense,
            highlightedSpeciesId: _highlightedSpeciesId,
          ),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _tabIndex,
        onDestinationSelected: (idx) => setState(() => _tabIndex = idx),
        indicatorColor: const Color(0xFFD1FAE5),
        destinations: [
          NavigationDestination(
            icon: const Icon(Icons.calculate_outlined),
            selectedIcon: const Icon(Icons.calculate_rounded, color: Color(0xFF047857)),
            label: widget.lang == AppLanguage.ar ? 'الحاسبة' : 'Calculator',
          ),
          NavigationDestination(
            icon: const Icon(Icons.solar_power_outlined),
            selectedIcon: const Icon(Icons.solar_power_rounded, color: Color(0xFFD97706)),
            label: widget.lang == AppLanguage.ar ? 'الطاقة الشمسية' : 'Solar Pump',
          ),
          NavigationDestination(
            icon: const Icon(Icons.verified_user_outlined),
            selectedIcon: const Icon(Icons.verified_user_rounded, color: Color(0xFF047857)),
            label: widget.lang == AppLanguage.ar ? 'التفعيل' : 'License',
          ),
        ],
      ),
    );
  }
}
