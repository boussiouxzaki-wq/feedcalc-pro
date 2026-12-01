import 'package:flutter/material.dart';
import '../models/feed_models.dart';
import '../data/species_data.dart';
import '../data/translations.dart';
import '../services/license_service.dart';

class SpeciesSelectorCard extends StatefulWidget {
  final String selectedSpeciesId;
  final AppLanguage lang;
  final LicenseStatus licenseStatus;
  final ValueChanged<String> onSelectSpecies;
  final ValueChanged<String> onRequireActivation;

  const SpeciesSelectorCard({
    super.key,
    required this.selectedSpeciesId,
    required this.lang,
    required this.licenseStatus,
    required this.onSelectSpecies,
    required this.onRequireActivation,
  });

  @override
  State<SpeciesSelectorCard> createState() => _SpeciesSelectorCardState();
}

class _SpeciesSelectorCardState extends State<SpeciesSelectorCard> {
  AnimalCategory? _filter; // null = All

  IconData _iconForKey(String key) {
    switch (key) {
      case 'bird':
        return Icons.flutter_dash;
      case 'egg':
        return Icons.egg_outlined;
      case 'pig':
        return Icons.savings_outlined;
      case 'bee':
        return Icons.hive_outlined;
      case 'wheat':
        return Icons.grass;
      case 'cow':
        return Icons.agriculture;
      case 'trending-up':
        return Icons.trending_up;
      case 'camel':
        return Icons.wb_sunny_outlined;
      case 'goat':
        return Icons.pets;
      case 'rabbit':
        return Icons.cruelty_free;
      case 'fish':
        return Icons.set_meal;
      case 'mushroom':
        return Icons.forest;
      case 'azolla':
        return Icons.spa;
      case 'alfalfa':
        return Icons.eco;
      case 'snail':
        return Icons.adjust;
      case 'mariculture':
        return Icons.waves;
      case 'fruit_trees':
        return Icons.park;
      case 'spirulina':
        return Icons.biotech;
      case 'hydroponics':
        return Icons.water_drop;
      case 'bsf_insects':
        return Icons.bug_report;
      case 'vermicompost':
        return Icons.compost;
      default:
        return Icons.eco;
    }
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings(widget.lang);
    final filtered = _filter == null
        ? kSpeciesList
        : kSpeciesList.where((s) => s.category == _filter).toList();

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
            Row(
              children: [
                const Icon(Icons.category_rounded, color: Color(0xFF059669), size: 22),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    strings.step1Title,
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              strings.step1Desc,
              style: TextStyle(fontSize: 12, color: Colors.grey.shade600),
            ),
            const SizedBox(height: 12),
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: [
                  _FilterTab(
                    label: strings.filterAll,
                    selected: _filter == null,
                    onTap: () => setState(() => _filter = null),
                  ),
                  const SizedBox(width: 8),
                  _FilterTab(
                    label: strings.filterLand,
                    selected: _filter == AnimalCategory.land,
                    onTap: () => setState(() => _filter = AnimalCategory.land),
                  ),
                  const SizedBox(width: 8),
                  _FilterTab(
                    label: strings.filterAquatic,
                    selected: _filter == AnimalCategory.aquatic,
                    onTap: () => setState(() => _filter = AnimalCategory.aquatic),
                  ),
                  const SizedBox(width: 8),
                  _FilterTab(
                    label: strings.filterSpecialty,
                    selected: _filter == AnimalCategory.specialty,
                    onTap: () => setState(() => _filter = AnimalCategory.specialty),
                  ),
                  const SizedBox(width: 8),
                  _FilterTab(
                    label: strings.filterCrops,
                    selected: _filter == AnimalCategory.crops,
                    onTap: () => setState(() => _filter = AnimalCategory.crops),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 14),
            GridView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: filtered.length,
              gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
                maxCrossAxisExtent: 260,
                mainAxisSpacing: 10,
                crossAxisSpacing: 10,
                childAspectRatio: 1.45,
              ),
              itemBuilder: (context, index) {
                final sp = filtered[index];
                final isSelected = sp.id == widget.selectedSpeciesId;
                final isUnlocked = LicenseService.isSpeciesUnlockedSync(sp.id, widget.licenseStatus);

                return InkWell(
                  borderRadius: BorderRadius.circular(14),
                  onTap: () {
                    if (isUnlocked) {
                      widget.onSelectSpecies(sp.id);
                    } else {
                      widget.onRequireActivation(sp.id);
                    }
                  },
                  child: Container(
                    padding: const EdgeInsets.all(11),
                    decoration: BoxDecoration(
                      color: isSelected
                          ? const Color(0xFFECFDF5)
                          : isUnlocked
                              ? Colors.grey.shade50
                              : Colors.amber.shade50.withOpacity(0.35),
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(
                        color: isSelected
                            ? const Color(0xFF059669)
                            : Colors.grey.shade200,
                        width: isSelected ? 1.8 : 1.0,
                      ),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Container(
                              padding: const EdgeInsets.all(6),
                              decoration: BoxDecoration(
                                color: isSelected
                                    ? const Color(0xFF059669)
                                    : const Color(0xFFD1FAE5),
                                borderRadius: BorderRadius.circular(10),
                              ),
                              child: Icon(
                                _iconForKey(sp.iconKey),
                                size: 18,
                                color: isSelected ? Colors.white : const Color(0xFF047857),
                              ),
                            ),
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
                              decoration: BoxDecoration(
                                color: sp.id == 'tilapia'
                                    ? const Color(0xFF059669)
                                    : isUnlocked
                                        ? const Color(0xFFD1FAE5)
                                        : Colors.amber.shade100,
                                borderRadius: BorderRadius.circular(20),
                              ),
                              child: Row(
                                mainAxisSize: MainAxisSize.min,
                                children: [
                                  Icon(
                                    sp.id == 'tilapia'
                                        ? Icons.verified
                                        : isUnlocked
                                            ? Icons.lock_open
                                            : Icons.lock,
                                    size: 11,
                                    color: sp.id == 'tilapia'
                                        ? Colors.white
                                        : isUnlocked
                                            ? const Color(0xFF047857)
                                            : Colors.amber.shade900,
                                  ),
                                  const SizedBox(width: 3),
                                  Text(
                                    sp.id == 'tilapia'
                                        ? 'FREE'
                                        : isUnlocked
                                            ? 'PRO'
                                            : r'$3',
                                    style: TextStyle(
                                      fontSize: 10,
                                      fontWeight: FontWeight.w800,
                                      color: sp.id == 'tilapia'
                                          ? Colors.white
                                          : isUnlocked
                                              ? const Color(0xFF047857)
                                              : Colors.amber.shade900,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              sp.localizedName(widget.lang),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(
                                fontSize: 13,
                                fontWeight: FontWeight.w800,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              'FCR ${sp.defaultFcr} • CP ${sp.proteinMin.round()}-${sp.proteinMax.round()}%',
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: TextStyle(
                                fontSize: 10.5,
                                color: Colors.grey.shade600,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}

class _FilterTab extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _FilterTab({
    required this.label,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return ChoiceChip(
      label: Text(
        label,
        style: TextStyle(
          fontSize: 12,
          fontWeight: selected ? FontWeight.w700 : FontWeight.w500,
          color: selected ? Colors.white : Colors.grey.shade800,
        ),
      ),
      selected: selected,
      selectedColor: const Color(0xFF059669),
      backgroundColor: Colors.grey.shade100,
      onSelected: (_) => onTap(),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      side: BorderSide.none,
    );
  }
}
