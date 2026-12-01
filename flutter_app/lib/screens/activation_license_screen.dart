import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:share_plus/share_plus.dart';
import '../models/feed_models.dart';
import '../data/translations.dart';
import '../services/license_service.dart';

class ActivationLicenseScreen extends StatefulWidget {
  final AppLanguage lang;
  final LicenseStatus licenseStatus;
  final VoidCallback onLicenseChanged;
  final String? highlightedSpeciesId;

  const ActivationLicenseScreen({
    super.key,
    required this.lang,
    required this.licenseStatus,
    required this.onLicenseChanged,
    this.highlightedSpeciesId,
  });

  @override
  State<ActivationLicenseScreen> createState() => _ActivationLicenseScreenState();
}

class _ActivationLicenseScreenState extends State<ActivationLicenseScreen> {
  final TextEditingController _keyCtrl = TextEditingController();
  final TextEditingController _clientCtrl = TextEditingController();

  String _genServiceCode = 'ALL';
  int _genDays = 30;
  String? _generatedKey;
  String? _feedback;
  bool _feedbackSuccess = false;

  @override
  void initState() {
    super.initState();
    if (widget.highlightedSpeciesId != null) {
      final svc = LicenseService.getServiceById(widget.highlightedSpeciesId!);
      if (svc != null) _genServiceCode = svc.code;
    }
  }

  @override
  void dispose() {
    _keyCtrl.dispose();
    _clientCtrl.dispose();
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

  Future<void> _activate() async {
    final res = await LicenseService.activateKey(
      _keyCtrl.text,
      clientName: _clientCtrl.text,
    );
    if (!mounted) return;
    setState(() {
      _feedback = res.message;
      _feedbackSuccess = res.success;
    });
    if (res.success) {
      _keyCtrl.clear();
      widget.onLicenseChanged();
    }
  }

  Future<void> _resetVisitor() async {
    await LicenseService.resetToVisitorMode();
    if (!mounted) return;
    setState(() {
      _feedback = _pick('تم الرجوع إلى وضع الزائر التجريبي المجاني (البلطي مفتوح).', 'Reset to free visitor trial mode (Tilapia unlocked).');
      _feedbackSuccess = true;
      _generatedKey = null;
    });
    widget.onLicenseChanged();
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings(widget.lang);
    final status = widget.licenseStatus;

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        // Status Banner
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: status.hasMasterAccess
                  ? const [Color(0xFF065F46), Color(0xFF047857)]
                  : status.isActivated
                      ? const [Color(0xFF1D4ED8), Color(0xFF2563EB)]
                      : const [Color(0xFFB45309), Color(0xFFD97706)],
            ),
            borderRadius: BorderRadius.circular(18),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Icon(
                    status.hasMasterAccess ? Icons.verified_user_rounded : Icons.vpn_key_rounded,
                    color: Colors.white,
                    size: 28,
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      status.hasMasterAccess
                          ? _pick('حالة الترخيص: النسخة الشاملة VIP Master مفعّلة', 'License Status: VIP Master Unlocked')
                          : status.isActivated
                              ? _pick('حالة الترخيص: مفعّل (${status.unlockedServicesCount} خدمة)', 'License Status: Activated (${status.unlockedServicesCount} unlocked)')
                              : _pick('وضع الزائر التجريبي (سمك البلطي مجاني)', 'Visitor Trial Mode (Tilapia Free Demo)'),
                      style: const TextStyle(color: Colors.white, fontSize: 15.5, fontWeight: FontWeight.w800),
                    ),
                  ),
                ],
              ),
              if (status.clientName != null) ...[
                const SizedBox(height: 6),
                Text(
                  status.clientName!,
                  style: const TextStyle(color: Color(0xFFD1FAE5), fontSize: 12.5, fontWeight: FontWeight.w600),
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: 14),

        // Key Activation Card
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
                  strings.licenseTitle,
                  style: const TextStyle(fontSize: 15.5, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _clientCtrl,
                  decoration: InputDecoration(
                    labelText: _pick('اسم المزرعة أو المشترك (اختياري)', 'Farm / Client Name (Optional)'),
                    border: const OutlineInputBorder(),
                    isDense: true,
                  ),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _keyCtrl,
                  decoration: InputDecoration(
                    labelText: _pick('أدخل كود التفعيل (مثال: FC-ALL-30D-...-ZB)', 'Enter Activation Key (e.g. FC-ALL-30D-...-ZB)'),
                    border: const OutlineInputBorder(),
                    prefixIcon: const Icon(Icons.key_rounded),
                  ),
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: FilledButton.icon(
                        style: FilledButton.styleFrom(
                          backgroundColor: const Color(0xFF059669),
                          padding: const EdgeInsets.symmetric(vertical: 13),
                        ),
                        onPressed: _activate,
                        icon: const Icon(Icons.check_circle_outline),
                        label: Text(_pick('تفعيل الكود الآن', 'Activate Key Now')),
                      ),
                    ),
                    if (status.isActivated) ...[
                      const SizedBox(width: 8),
                      OutlinedButton(
                        onPressed: _resetVisitor,
                        child: Text(_pick('إعادة ضبط', 'Reset')),
                      ),
                    ],
                  ],
                ),
                if (_feedback != null) ...[
                  const SizedBox(height: 10),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: _feedbackSuccess ? const Color(0xFFECFDF5) : Colors.red.shade50,
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(
                        color: _feedbackSuccess ? const Color(0xFFA7F3D0) : Colors.red.shade200,
                      ),
                    ),
                    child: Text(
                      _feedback!,
                      style: TextStyle(
                        fontSize: 12.5,
                        fontWeight: FontWeight.w700,
                        color: _feedbackSuccess ? const Color(0xFF047857) : Colors.red.shade800,
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),

        // Pricing Overview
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
                  _pick('خطط الاشتراك والأسعار المعتمدة', 'Official Pricing Plans'),
                  style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 10),
                _PlanTile(
                  icon: Icons.verified_outlined,
                  color: const Color(0xFF059669),
                  title: _pick('أيقونة سمك البلطي (التجريبي المجاني)', 'Tilapia Aquaculture (Free Demo)'),
                  price: _pick('مجاني 100%', 'FREE'),
                ),
                const SizedBox(height: 8),
                _PlanTile(
                  icon: Icons.extension_outlined,
                  color: const Color(0xFF0284C7),
                  title: _pick('تفعيل أيقونة فردية لمدة شهر', 'Single Species Icon (30 Days)'),
                  price: r'$3  /  650 DZD',
                ),
                const SizedBox(height: 8),
                _PlanTile(
                  icon: Icons.workspace_premium_rounded,
                  color: const Color(0xFFD97706),
                  title: _pick('الباقة الشاملة VIP (23 أيقونة + الميزات)', 'VIP Full Bundle (All 23 Icons)'),
                  price: r'$15  /  3200 DZD',
                ),
              ],
            ),
          ),
        ),

        // Master Developer Key Generator (Visible when Master Admin is active)
        if (status.hasMasterAccess && status.tier == 'lifetime') ...[
          const SizedBox(height: 14),
          Card(
            elevation: 0,
            color: const Color(0xFFF0FDF4),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
              side: const BorderSide(color: Color(0xFF6EE7B7)),
            ),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      const Icon(Icons.admin_panel_settings_rounded, color: Color(0xFF047857)),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          _pick('مولد أكواد العملاء (خاص بالمطور VIP Master)', 'Client Key Generator (VIP Master Admin)'),
                          style: const TextStyle(fontSize: 14.5, fontWeight: FontWeight.w800, color: Color(0xFF065F46)),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  InputDecorator(
                    decoration: InputDecoration(
                      labelText: _pick('الخدمة / الأيقونة', 'Target Service'),
                      border: const OutlineInputBorder(),
                      filled: true,
                      fillColor: Colors.white,
                      contentPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      isDense: true,
                    ),
                    child: DropdownButtonHideUnderline(
                      child: DropdownButton<String>(
                        value: _genServiceCode,
                        isExpanded: true,
                        isDense: true,
                        items: LicenseService.lockableServices
                            .map((s) => DropdownMenuItem(
                                  value: s.code,
                                  child: Text('${s.emoji} [${s.code}] ${widget.lang == AppLanguage.ar ? s.nameAr : s.nameEn}'),
                                ))
                            .toList(),
                        onChanged: (v) {
                          if (v != null) setState(() => _genServiceCode = v);
                        },
                      ),
                    ),
                  ),
                  const SizedBox(height: 10),
                  InputDecorator(
                    decoration: InputDecoration(
                      labelText: _pick('مدة الصلاحية', 'Validity Duration'),
                      border: const OutlineInputBorder(),
                      filled: true,
                      fillColor: Colors.white,
                      contentPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      isDense: true,
                    ),
                    child: DropdownButtonHideUnderline(
                      child: DropdownButton<int>(
                        value: _genDays,
                        isExpanded: true,
                        isDense: true,
                        items: [
                          DropdownMenuItem(value: 30, child: Text(_pick('30 يوماً (اشتراك شهري)', '30 Days (Monthly)'))),
                          DropdownMenuItem(value: 90, child: Text(_pick('90 يوماً (اشتراك فصلي)', '90 Days (Quarterly)'))),
                          DropdownMenuItem(value: 365, child: Text(_pick('365 يوماً (اشتراك سنوي)', '365 Days (Annual)'))),
                        ],
                        onChanged: (v) {
                          if (v != null) setState(() => _genDays = v);
                        },
                      ),
                    ),
                  ),
                  const SizedBox(height: 10),
                  SizedBox(
                    width: double.infinity,
                    child: FilledButton.icon(
                      style: FilledButton.styleFrom(backgroundColor: const Color(0xFF047857)),
                      onPressed: () {
                        setState(() {
                          _generatedKey = LicenseService.generateClientKey(
                            serviceCode: _genServiceCode,
                            days: _genDays,
                          );
                        });
                      },
                      icon: const Icon(Icons.auto_fix_high_rounded),
                      label: Text(_pick('توليد مفتاح تفعيل جديد', 'Generate Client Key')),
                    ),
                  ),
                  if (_generatedKey != null) ...[
                    const SizedBox(height: 10),
                    Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(10),
                        border: Border.all(color: const Color(0xFF059669)),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          SelectableText(
                            _generatedKey!,
                            style: const TextStyle(fontFamily: 'monospace', fontWeight: FontWeight.w800, fontSize: 13),
                          ),
                          const SizedBox(height: 8),
                          Row(
                            children: [
                              OutlinedButton.icon(
                                onPressed: () {
                                  Clipboard.setData(ClipboardData(text: _generatedKey!));
                                  ScaffoldMessenger.of(context).showSnackBar(
                                    SnackBar(content: Text('${strings.copyReport} ✓')),
                                  );
                                },
                                icon: const Icon(Icons.copy_rounded, size: 16),
                                label: Text(_pick('نسخ الكود', 'Copy Key')),
                              ),
                              const SizedBox(width: 8),
                              OutlinedButton.icon(
                                onPressed: () => Share.share(_generatedKey!),
                                icon: const Icon(Icons.share_rounded, size: 16),
                                label: Text(strings.shareReport),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ],
        const SizedBox(height: 14),

        // Active Services List
        if (status.activeServices.isNotEmpty) ...[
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
                    _pick('التراخيص النشطة على الجهاز', 'Active Device Licenses'),
                    style: const TextStyle(fontSize: 14.5, fontWeight: FontWeight.w800),
                  ),
                  const SizedBox(height: 8),
                  ...status.activeServices.map(
                    (rec) => ListTile(
                      dense: true,
                      contentPadding: EdgeInsets.zero,
                      leading: const Icon(Icons.check_circle, color: Color(0xFF059669)),
                      title: Text(rec.serviceName, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13)),
                      subtitle: Text('${rec.clientName} • ${rec.daysRemaining} ${_pick("يوم متبقي", "days left")}'),
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 14),
        ],

        // Intellectual Property & Developer Contact Certificate
        Card(
          elevation: 0,
          color: const Color(0xFFF8FAFC),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: Colors.grey.shade300),
          ),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const Icon(Icons.copyright_rounded, color: Color(0xFF0F172A)),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(strings.ipTitle, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800)),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Text(
                  '${strings.devBy} ${strings.devName}',
                  style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w800, color: Color(0xFF047857)),
                ),
                const SizedBox(height: 6),
                Row(
                  children: [
                    const Icon(Icons.phone_outlined, size: 16, color: Colors.black54),
                    const SizedBox(width: 6),
                    SelectableText(strings.devPhone, style: const TextStyle(fontSize: 13)),
                  ],
                ),
                const SizedBox(height: 4),
                Row(
                  children: [
                    const Icon(Icons.email_outlined, size: 16, color: Colors.black54),
                    const SizedBox(width: 6),
                    SelectableText(strings.devEmail, style: const TextStyle(fontSize: 13)),
                  ],
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _PlanTile extends StatelessWidget {
  final IconData icon;
  final Color color;
  final String title;
  final String price;

  const _PlanTile({
    required this.icon,
    required this.color,
    required this.title,
    required this.price,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: color.withAlpha(20),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: color.withAlpha(64)),
      ),
      child: Row(
        children: [
          Icon(icon, color: color, size: 22),
          const SizedBox(width: 10),
          Expanded(
            child: Text(title, style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w700)),
          ),
          Text(price, style: TextStyle(fontSize: 13, fontWeight: FontWeight.w900, color: color)),
        ],
      ),
    );
  }
}
