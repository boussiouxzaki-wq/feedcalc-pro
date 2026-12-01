import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:share_plus/share_plus.dart';
import '../models/feed_models.dart';
import '../data/translations.dart';
import '../services/calculator_service.dart';

class SolarPumpScreen extends StatefulWidget {
  final AppLanguage lang;

  const SolarPumpScreen({super.key, required this.lang});

  @override
  State<SolarPumpScreen> createState() => _SolarPumpScreenState();
}

class _SolarPumpScreenState extends State<SolarPumpScreen> {
  final TextEditingController _waterQCtrl = TextEditingController(text: '120');
  final TextEditingController _headCtrl = TextEditingController(text: '65');
  final TextEditingController _panelWattCtrl = TextEditingController(text: '550');
  final TextEditingController _sunHoursCtrl = TextEditingController(text: '5.5');

  GridStatus _gridStatus = GridStatus.no;
  QualityTier _qualityTier = QualityTier.premium;
  PumpMotorType _pumpType = PumpMotorType.ac3Phase;
  SolarPanelType _panelType = SolarPanelType.monoBlack;
  InverterType _inverterType = InverterType.solarVfd;

  @override
  void dispose() {
    _waterQCtrl.dispose();
    _headCtrl.dispose();
    _panelWattCtrl.dispose();
    _sunHoursCtrl.dispose();
    super.dispose();
  }

  String _pick(String ar, String en, [String? fr, String? es, String? de, String? zh]) {
    switch (widget.lang) {
      case AppLanguage.ar:
        return ar;
      case AppLanguage.en:
        return en;
      case AppLanguage.fr:
        return fr ?? en;
      case AppLanguage.es:
        return es ?? en;
      case AppLanguage.de:
        return de ?? en;
      case AppLanguage.zh:
        return zh ?? en;
    }
  }

  SolarPumpCalculationResult? _compute() {
    final waterQ = double.tryParse(normalizeDigits(_waterQCtrl.text)) ?? 0;
    final head = double.tryParse(normalizeDigits(_headCtrl.text)) ?? 0;
    final panelWatt = double.tryParse(normalizeDigits(_panelWattCtrl.text)) ?? 550;
    final sunHours = double.tryParse(normalizeDigits(_sunHoursCtrl.text)) ?? 5.5;

    return calculateSolarPump(
      waterQ: waterQ,
      totalHead: head,
      panelWatt: panelWatt,
      peakSunHours: sunHours,
      pumpType: _pumpType,
      panelType: _panelType,
      inverterType: _inverterType,
      gridStatus: _gridStatus,
      qualityTier: _qualityTier,
      lang: widget.lang,
    );
  }

  String _buildReportText(SolarPumpCalculationResult res) {
    final buf = StringBuffer();
    buf.writeln('FeedCalc Pro — ${_pick("تقرير الطاقة الشمسية للآبار الفلاحية", "Solar Pump Sizing Report", "Rapport Pompage Solaire", "Informe Bombeo Solar", "Solarpumpen-Bericht", "农业光伏水泵配置报告")}');
    buf.writeln('----------------------------------------');
    buf.writeln('${_pick("الاحتياج اليومي من المياه", "Daily Water Demand")}: ${formatNum(res.waterQ, 0)} m³/day');
    buf.writeln('${_pick("العمق الكلي (TDH)", "Total Dynamic Head")}: ${formatNum(res.totalHead, 1)} m');
    buf.writeln('${_pick("قدرة المضخة المطلوبة", "Pump Power")}: ${formatNum(res.pumpPowerKw, 2)} kW (${formatNum(res.pumpPowerHp, 1)} HP)');
    buf.writeln('${_pick("إجمالي قدرة الألواح", "Total PV Array")}: ${formatNum(res.totalPvKw, 2)} kWp (${res.panelCount} × ${formatNum(res.panelWatt, 0)}W)');
    buf.writeln('${_pick("توصيل المصفوفة", "String Config")}: ${res.stringConfig}');
    buf.writeln('${_pick("الإنفرتر / المتحكم الموصى به", "Recommended Inverter")}: ${formatNum(res.inverterKw, 1)} kW (${formatNum(res.recommendedInverterHp, 1)} HP)');
    buf.writeln('${_pick("التدفق الساعي المتوقع", "Peak Hourly Flow")}: ${formatNum(res.hourlyFlow, 1)} m³/h');
    buf.writeln('${_pick("معامل الفقد الحراري", "Thermal Derating")}: -${formatNum(res.tempDeratingPercent, 1)}%');
    if (res.backupGeneratorKva != null) {
      buf.writeln('${_pick("مولد احتياطي مقترح", "Backup Generator")}: ${res.backupGeneratorKva} kVA');
    }
    buf.writeln('\n© ZAKARYA Bessioud (+213655870392)');
    return buf.toString();
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings(widget.lang);
    final res = _compute();

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        // Hero Header Card
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [Color(0xFFB45309), Color(0xFFD97706)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(18),
          ),
          child: Row(
            children: [
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: Colors.white.withAlpha(46),
                  borderRadius: BorderRadius.circular(14),
                ),
                child: const Icon(Icons.solar_power_rounded, color: Colors.white, size: 30),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      strings.solarCalcTitle,
                      style: const TextStyle(color: Colors.white, fontSize: 16.5, fontWeight: FontWeight.w800),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      strings.solarBadge,
                      style: const TextStyle(color: Color(0xFFFEF3C7), fontSize: 12, fontWeight: FontWeight.w600),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),

        // Guided Configuration Questions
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
                  _pick('1. الإعداد السريع للنظام', '1. Guided System Setup', '1. Configuration guidée'),
                  style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 12),

                // Grid connectivity
                Text(
                  _pick('هل يتوفر كهرباء شبكة أو مولد في المزرعة؟', 'Is grid electricity or diesel generator available?'),
                  style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 6),
                SegmentedButton<GridStatus>(
                  segments: [
                    ButtonSegment(
                      value: GridStatus.no,
                      label: Text(_pick('أرض معزولة (شمس فقط)', 'Off-Grid (Solar Only)')),
                    ),
                    ButtonSegment(
                      value: GridStatus.yes,
                      label: Text(_pick('هجين (شمس + شبكة/مولد)', 'Hybrid (Grid/Gen)')),
                    ),
                  ],
                  selected: {_gridStatus},
                  onSelectionChanged: (sel) {
                    setState(() {
                      _gridStatus = sel.first;
                      if (_gridStatus == GridStatus.yes) {
                        _inverterType = InverterType.hybrid;
                        if (_pumpType == PumpMotorType.dcBldc) {
                          _pumpType = PumpMotorType.ac3Phase;
                        }
                      } else {
                        _inverterType = _pumpType == PumpMotorType.dcBldc
                            ? InverterType.dcMppt
                            : InverterType.solarVfd;
                      }
                    });
                  },
                ),
                const SizedBox(height: 12),

                // Quality tier
                Text(
                  _pick('فئة الألواح الشمسية المطلوبة:', 'Solar Panel Tier Preference:'),
                  style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 6),
                SegmentedButton<QualityTier>(
                  segments: [
                    ButtonSegment(
                      value: QualityTier.economic,
                      label: Text(_pick('اقتصادي (Poly)', 'Economic (Poly)')),
                    ),
                    ButtonSegment(
                      value: QualityTier.premium,
                      label: Text(_pick('عالي الكفاءة (Mono/TOPCon)', 'Premium (Mono)')),
                    ),
                  ],
                  selected: {_qualityTier},
                  onSelectionChanged: (sel) {
                    setState(() {
                      _qualityTier = sel.first;
                      _panelType = _qualityTier == QualityTier.economic
                          ? SolarPanelType.polyBlue
                          : SolarPanelType.monoBlack;
                    });
                  },
                ),
                const SizedBox(height: 14),

                // Water Q and Total Head
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _waterQCtrl,
                        keyboardType: const TextInputType.numberWithOptions(decimal: true),
                        decoration: InputDecoration(
                          labelText: _pick('الماء اليومي (م³/يوم)', 'Daily Water (m³/day)'),
                          border: const OutlineInputBorder(),
                          isDense: true,
                        ),
                        onChanged: (_) => setState(() {}),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: _headCtrl,
                        keyboardType: const TextInputType.numberWithOptions(decimal: true),
                        decoration: InputDecoration(
                          labelText: _pick('العمق الكلي TDH (متر)', 'Total Head TDH (m)'),
                          border: const OutlineInputBorder(),
                          isDense: true,
                        ),
                        onChanged: (_) => setState(() {}),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),

                // Panel Wattage and Peak Sun Hours
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _panelWattCtrl,
                        keyboardType: TextInputType.number,
                        decoration: InputDecoration(
                          labelText: _pick('قدرة اللوح (واط Wp)', 'Panel Wattage (Wp)'),
                          border: const OutlineInputBorder(),
                          isDense: true,
                        ),
                        onChanged: (_) => setState(() {}),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: _sunHoursCtrl,
                        keyboardType: const TextInputType.numberWithOptions(decimal: true),
                        decoration: InputDecoration(
                          labelText: _pick('ساعات الذروة الشمسية (PSH)', 'Peak Sun Hours (h)'),
                          border: const OutlineInputBorder(),
                          isDense: true,
                        ),
                        onChanged: (_) => setState(() {}),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),

                // Technical dropdowns
                InputDecorator(
                  decoration: InputDecoration(
                    labelText: _pick('نوع محرك المضخة', 'Pump Motor Type'),
                    border: const OutlineInputBorder(),
                    contentPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                    isDense: true,
                  ),
                  child: DropdownButtonHideUnderline(
                    child: DropdownButton<PumpMotorType>(
                      value: _pumpType,
                      isExpanded: true,
                      isDense: true,
                      items: [
                        DropdownMenuItem(
                          value: PumpMotorType.ac3Phase,
                          child: Text(_pick('مضخة غاطسة AC 3 فاز (380V - كفاءة 52%)', '3-Phase AC Submersible (52% Eff.)')),
                        ),
                        DropdownMenuItem(
                          value: PumpMotorType.dcBldc,
                          child: Text(_pick('مضخة DC BLDC مغناطيس دائم (كفاءة 78%)', 'DC BLDC Brushless Pump (78% Eff.)')),
                        ),
                        DropdownMenuItem(
                          value: PumpMotorType.ac1Phase,
                          child: Text(_pick('مضخة 1 فاز 220V (كفاءة 46%)', '1-Phase 220V AC Pump (46% Eff.)')),
                        ),
                      ],
                      onChanged: (v) {
                        if (v != null) {
                          setState(() {
                            _pumpType = v;
                            if (v == PumpMotorType.dcBldc) {
                              _inverterType = InverterType.dcMppt;
                            } else if (_gridStatus == GridStatus.yes) {
                              _inverterType = InverterType.hybrid;
                            } else {
                              _inverterType = InverterType.solarVfd;
                            }
                          });
                        }
                      },
                    ),
                  ),
                ),
                const SizedBox(height: 10),
                InputDecorator(
                  decoration: InputDecoration(
                    labelText: _pick('تقنية الألواح الشمسية', 'PV Panel Technology'),
                    border: const OutlineInputBorder(),
                    contentPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                    isDense: true,
                  ),
                  child: DropdownButtonHideUnderline(
                    child: DropdownButton<SolarPanelType>(
                      value: _panelType,
                      isExpanded: true,
                      isDense: true,
                      items: [
                        DropdownMenuItem(
                          value: SolarPanelType.monoBlack,
                          child: Text(_pick('أحادي البلورة PERC (كفاءة قياسية 21%)', 'Monocrystalline PERC (~21%)')),
                        ),
                        DropdownMenuItem(
                          value: SolarPanelType.topconN,
                          child: Text(_pick('N-Type TOPCon ثنائي الوجه (فقد حراري منخفض)', 'N-Type TOPCon Bifacial (Low loss)')),
                        ),
                        DropdownMenuItem(
                          value: SolarPanelType.polyBlue,
                          child: Text(_pick('متعدد البلورة الأزرق (اقتصادي)', 'Polycrystalline Blue (Economic)')),
                        ),
                      ],
                      onChanged: (v) {
                        if (v != null) setState(() => _panelType = v);
                      },
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),

        // Computed Solar Results
        if (res != null) ...[
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: const Color(0xFF064E3B),
              borderRadius: BorderRadius.circular(18),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  _pick('النتائج الهندسية للمحطة الشمسية', 'Solar Pumping Engineering Results'),
                  style: const TextStyle(color: Color(0xFFA7F3D0), fontSize: 13, fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: _SolarKpiBox(
                        title: _pick('عدد الألواح المطلوب', 'PV Panels Needed'),
                        value: '${res.panelCount} × ${formatNum(res.panelWatt, 0)}W',
                        subtitle: '${formatNum(res.totalPvKw, 2)} kWp',
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: _SolarKpiBox(
                        title: _pick('قدرة المضخة', 'Pump Rating'),
                        value: '${formatNum(res.pumpPowerHp, 1)} HP',
                        subtitle: '${formatNum(res.pumpPowerKw, 2)} kW',
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: _SolarKpiBox(
                        title: _pick('حجم الإنفرتر VFD', 'Inverter / VFD'),
                        value: '${formatNum(res.inverterKw, 1)} kW',
                        subtitle: '${formatNum(res.recommendedInverterHp, 1)} HP',
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: _SolarKpiBox(
                        title: _pick('التدفق الساعي', 'Hourly Flow'),
                        value: '${formatNum(res.hourlyFlow, 1)} m³/h',
                        subtitle: '${_pick("هيدروليكي", "Hydraulic")}: ${formatNum(res.dailyHydraulicEnergy, 1)} kWh',
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: Colors.white.withAlpha(31),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        _pick('هندسة ربط المصفوفة (Strings):', 'Array String Configuration:'),
                        style: const TextStyle(color: Color(0xFFFDE68A), fontSize: 12, fontWeight: FontWeight.w700),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        res.stringConfig,
                        style: const TextStyle(color: Colors.white, fontSize: 12.5),
                      ),
                      const SizedBox(height: 6),
                      Text(
                        '${_pick("تعويض الحرارة والغبار المدمج:", "Thermal & Dust Derating Margin:")} -${formatNum(res.tempDeratingPercent, 1)}%',
                        style: const TextStyle(color: Color(0xFFD1FAE5), fontSize: 11.5),
                      ),
                      if (res.backupGeneratorKva != null) ...[
                        const SizedBox(height: 4),
                        Text(
                          '${_pick("قدرة المولد الاحتياطي الموصى بها:", "Recommended Backup Generator:")} ${res.backupGeneratorKva} kVA',
                          style: const TextStyle(color: Color(0xFFFDE68A), fontSize: 12, fontWeight: FontWeight.w700),
                        ),
                      ],
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton.icon(
                        style: OutlinedButton.styleFrom(
                          foregroundColor: Colors.white,
                          side: const BorderSide(color: Color(0xFF6EE7B7)),
                        ),
                        onPressed: () {
                          Clipboard.setData(ClipboardData(text: _buildReportText(res)));
                          ScaffoldMessenger.of(context).showSnackBar(
                            SnackBar(content: Text('${strings.copyReport} ✓')),
                          );
                        },
                        icon: const Icon(Icons.copy_rounded, size: 17),
                        label: Text(strings.copyReport),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: FilledButton.icon(
                        style: FilledButton.styleFrom(
                          backgroundColor: const Color(0xFFD97706),
                        ),
                        onPressed: () {
                          Share.share(_buildReportText(res), subject: strings.solarCalcTitle);
                        },
                        icon: const Icon(Icons.share_rounded, size: 17),
                        label: Text(strings.shareReport),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ],
    );
  }
}

class _SolarKpiBox extends StatelessWidget {
  final String title;
  final String value;
  final String subtitle;

  const _SolarKpiBox({
    required this.title,
    required this.value,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white.withAlpha(31),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(color: Color(0xFFD1FAE5), fontSize: 11)),
          const SizedBox(height: 4),
          Text(value, style: const TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.w900)),
          Text(subtitle, style: const TextStyle(color: Color(0xFFFDE68A), fontSize: 11.5, fontWeight: FontWeight.w600)),
        ],
      ),
    );
  }
}
