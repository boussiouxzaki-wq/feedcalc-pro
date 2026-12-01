import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/feed_models.dart';

class LicenseService {
  static const String _storageVersion = 'v4';
  static const String _masterActivatedKey = 'feedcalc_master_activated_$_storageVersion';
  static const String _servicesStorageKey = 'feedcalc_active_services_$_storageVersion';
  static const String _salt = 'ZAKARYA_BESSIOUD_ALGERIA_0655870392';
  static const String masterDeveloperKey = r'ZAKARYA@?!%555 fuck you 247';

  static const int singleServicePriceUsd = 3;
  static const int singleServicePriceDzd = 650;
  static const int allServicesBundlePriceUsd = 15;
  static const int allServicesBundlePriceDzd = 3200;

  static const List<ServiceItem> lockableServices = [
    ServiceItem(id: 'broiler', code: 'BRL', nameAr: 'دجاج اللحم وتسمين الفروج', nameEn: 'Broiler Chickens', emoji: '🍗'),
    ServiceItem(id: 'layer', code: 'LAY', nameAr: 'دجاج البيض / البياض', nameEn: 'Layer Hens', emoji: '🥚'),
    ServiceItem(id: 'sheep', code: 'SHP', nameAr: 'الأغنام وتسمين الحملان', nameEn: 'Sheep & Lambs', emoji: '🐑'),
    ServiceItem(id: 'dairy_cow', code: 'DCW', nameAr: 'أبقار حلوب', nameEn: 'Dairy Cattle', emoji: '🐄'),
    ServiceItem(id: 'beef_cow', code: 'BCW', nameAr: 'أبقار وعجول تسمين', nameEn: 'Beef Cattle', emoji: '🐂'),
    ServiceItem(id: 'dairy_goat', code: 'GOT', nameAr: 'الماعز الحلوب', nameEn: 'Dairy Goats', emoji: '🐐'),
    ServiceItem(id: 'rabbit', code: 'RAB', nameAr: 'الأرانب (تسمين وإنتاج)', nameEn: 'Rabbits', emoji: '🐇'),
    ServiceItem(id: 'camel', code: 'CAM', nameAr: 'الإبل (البعير / النوق)', nameEn: 'Camels', emoji: '🐪'),
    ServiceItem(id: 'honeybee', code: 'BEE', nameAr: 'النحل (طوائف وخلايا)', nameEn: 'Honeybees', emoji: '🐝'),
    ServiceItem(id: 'carp', code: 'CRP', nameAr: 'سمك الشبوط', nameEn: 'Carp Fish', emoji: '🐟'),
    ServiceItem(id: 'seabass', code: 'SBA', nameAr: 'سمك القاروص البحري', nameEn: 'European Seabass', emoji: '🐟'),
    ServiceItem(id: 'swine', code: 'SWN', nameAr: 'الخنازير (تسمين)', nameEn: 'Swine', emoji: '🐖'),
    ServiceItem(id: 'mushroom', code: 'MSH', nameAr: 'زراعة الفطر (كل الأنواع)', nameEn: 'Mushroom Cultivation', emoji: '🍄'),
    ServiceItem(id: 'azolla', code: 'AZL', nameAr: 'زراعة الأزولا (الإيزولا)', nameEn: 'Azolla Cultivation', emoji: '🌿'),
    ServiceItem(id: 'alfalfa', code: 'ALF', nameAr: 'زراعة البرسيم (الحجازي والمصري)', nameEn: 'Alfalfa & Berseem Clover', emoji: '🍀'),
    ServiceItem(id: 'snail', code: 'SNL', nameAr: 'تربية الحلزون بأنواعه', nameEn: 'Snail Farming (Heliciculture)', emoji: '🐌'),
    ServiceItem(id: 'mariculture', code: 'MAR', nameAr: 'الزراعة البحرية للاقتصاد الأزرق', nameEn: 'Blue Economy Marine Agriculture', emoji: '🌊'),
    ServiceItem(id: 'fruit_trees', code: 'FRT', nameAr: 'العناية بالأشجار المثمرة', nameEn: 'Fruit Trees & Orchard Care', emoji: '🌳'),
    ServiceItem(id: 'spirulina', code: 'SPR', nameAr: 'زراعة السبيرولينا (طحالب دقيقة)', nameEn: 'Spirulina Microalgae Cultivation', emoji: '🧬'),
    ServiceItem(id: 'hydroponics', code: 'HYD', nameAr: 'الزراعة المائية والشعير المستنبت', nameEn: 'Hydroponics & Sprouted Fodder', emoji: '💧'),
    ServiceItem(id: 'bsf_insects', code: 'BSF', nameAr: 'ذبابة الجندي الأسود والبروتين الحشري', nameEn: 'Black Soldier Fly & Insect Protein', emoji: '🪲'),
    ServiceItem(id: 'vermicompost', code: 'VRM', nameAr: 'تربية الديدان الحمراء والفيرمي كومبوست', nameEn: 'Vermicomposting & Bio-Fertilizer', emoji: '🪱'),
    ServiceItem(id: 'all', code: 'ALL', nameAr: 'الباقة الشاملة VIP (كافة الأيقونات)', nameEn: 'All Species (VIP Full)', emoji: '👑'),
  ];

  static ServiceItem? getServiceByCode(String code) {
    final clean = code.trim().toUpperCase();
    for (final s in lockableServices) {
      if (s.code == clean) return s;
    }
    return null;
  }

  static ServiceItem? getServiceById(String id) {
    for (final s in lockableServices) {
      if (s.id == id) return s;
    }
    return null;
  }

  static String _simpleHash(String str) {
    var hash = 0;
    for (var i = 0; i < str.length; i++) {
      final code = str.codeUnitAt(i);
      hash = ((hash << 5) - hash + code).toSigned(32);
    }
    final hex = hash.abs().toRadixString(16).toUpperCase().padLeft(4, '0');
    return hex.substring(0, 4);
  }

  static KeyVerificationResult verifyLicenseKey(String rawKey) {
    if (rawKey.trim().isEmpty) {
      return const KeyVerificationResult(
        valid: false,
        expired: false,
        tier: 'free',
        error: 'الرجاء إدخال الكود',
      );
    }

    final key = rawKey.trim().toUpperCase();
    final normalized = key.replaceAll(RegExp(r'\s+'), '');

    if (normalized == r'ZAKARYA@?!%555FUCKYOU247' ||
        normalized == r'ZAKARYA@?!%٥٥٥FUCKYOU247') {
      return const KeyVerificationResult(
        valid: true,
        expired: false,
        expiresAt: null,
        daysRemaining: 9999,
        planName: 'ترخيص المطور الشامل الدائم (VIP Master)',
        tier: 'lifetime',
        client: 'زكريا بسيود (مطور تطبيقات وبرامج حر) / ترخيص دائم',
        serviceId: 'all',
        serviceCode: 'ALL',
        serviceNameAr: 'الباقة الشاملة VIP (كافة الأيقونات)',
        isSingleService: false,
      );
    }

    final singleRegex = RegExp(r'^FC-([A-Z0-9]{3})-(\d+)D-([A-Z0-9]{5,8})-([A-Z0-9]{4})-ZB$');
    final match = singleRegex.firstMatch(key);
    if (match != null) {
      final serviceCode = match.group(1)!;
      final durationDays = int.parse(match.group(2)!);
      final timestampB36 = match.group(3)!;
      final checksum = match.group(4)!;

      final expected = _simpleHash('${serviceCode}_${durationDays}_${timestampB36}_$_salt');
      if (checksum != expected) {
        return const KeyVerificationResult(
          valid: false,
          expired: false,
          tier: 'free',
          error: 'مفتاح التفعيل غير سليم أو تم تعديله!',
        );
      }

      final service = getServiceByCode(serviceCode);
      if (service == null) {
        return const KeyVerificationResult(
          valid: false,
          expired: false,
          tier: 'free',
          error: 'رمز الخدمة في الكود غير معروف!',
        );
      }

      final expiryEpochSec = int.parse(timestampB36, radix: 36);
      final expiryDate = DateTime.fromMillisecondsSinceEpoch(expiryEpochSec * 1000);
      final now = DateTime.now();
      final diffMs = expiryDate.difference(now).inMilliseconds;
      final daysRemaining = diffMs > 0 ? (diffMs / (1000 * 60 * 60 * 24)).ceil() : 0;

      if (diffMs <= 0) {
        return KeyVerificationResult(
          valid: false,
          expired: true,
          expiresAt: expiryDate,
          daysRemaining: 0,
          planName: 'اشتراك ${service.nameAr} (منتهي الصلاحية)',
          tier: 'monthly',
          serviceId: service.id,
          serviceCode: service.code,
          serviceNameAr: service.nameAr,
          isSingleService: service.id != 'all',
          error: 'انتهت صلاحية اشتراك خدمة [${service.nameAr}]!',
        );
      }

      return KeyVerificationResult(
        valid: true,
        expired: false,
        expiresAt: expiryDate,
        daysRemaining: daysRemaining,
        planName: service.id == 'all'
            ? 'اشتراك شامل لكافة الأيقونات ($durationDays يوماً)'
            : 'اشتراك أيقونة [${service.nameAr}] ($durationDays يوماً)',
        tier: durationDays <= 31 ? 'monthly' : 'pro',
        client: 'اشتراك معتمد',
        serviceId: service.id,
        serviceCode: service.code,
        serviceNameAr: service.nameAr,
        isSingleService: service.id != 'all',
      );
    }

    return const KeyVerificationResult(
      valid: false,
      expired: false,
      tier: 'free',
      error: 'صيغة الكود غير صحيحة أو غير صالحة',
    );
  }

  static String generateClientKey({
    required String serviceCode,
    int days = 30,
  }) {
    final cleanCode = serviceCode.trim().toUpperCase();
    final service = getServiceByCode(cleanCode) ?? lockableServices.first;
    final expiryDate = DateTime.now().add(Duration(days: days));
    final epochSec = (expiryDate.millisecondsSinceEpoch / 1000).floor();
    final timestampB36 = epochSec.toRadixString(36).toUpperCase();
    final checksum = _simpleHash('${service.code}_${days}_${timestampB36}_$_salt');
    return 'FC-${service.code}-${days}D-$timestampB36-$checksum-ZB';
  }

  static Future<bool> isMasterAdminActive() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_masterActivatedKey) ?? false;
  }

  static Future<Map<String, ActivatedServiceRecord>> getActivatedServicesMap() async {
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(_servicesStorageKey);
    if (raw == null || raw.isEmpty) return {};

    try {
      final decoded = jsonDecode(raw) as Map<String, dynamic>;
      final now = DateTime.now();
      final result = <String, ActivatedServiceRecord>{};

      for (final entry in decoded.entries) {
        final item = ActivatedServiceRecord.fromJson(entry.value as Map<String, dynamic>);
        if (item.expiresAt != null) {
          final exp = DateTime.tryParse(item.expiresAt!);
          if (exp == null || !exp.isAfter(now)) continue;
          final rem = (exp.difference(now).inMilliseconds / (1000 * 60 * 60 * 24)).ceil();
          result[entry.key] = ActivatedServiceRecord(
            serviceId: item.serviceId,
            serviceCode: item.serviceCode,
            serviceName: item.serviceName,
            clientName: item.clientName,
            key: item.key,
            activatedAt: item.activatedAt,
            expiresAt: item.expiresAt,
            daysRemaining: rem > 0 ? rem : 0,
            isLifetime: item.isLifetime,
          );
        } else {
          result[entry.key] = item;
        }
      }
      return result;
    } catch (_) {
      return {};
    }
  }

  static Future<LicenseStatus> getLicenseStatus() async {
    final masterActive = await isMasterAdminActive();
    final activeMap = await getActivatedServicesMap();
    final activeList = activeMap.values.toList();
    final hasAll = masterActive || activeMap.containsKey('all');

    return LicenseStatus(
      isActivated: masterActive || activeList.isNotEmpty,
      hasMasterAccess: hasAll,
      unlockedServicesCount: hasAll ? lockableServices.length : activeList.length,
      activeServices: activeList,
      clientName: activeList.isNotEmpty
          ? activeList.first.clientName
          : (masterActive ? 'زكريا بسيود (مطور تطبيقات وبرامج حر)' : null),
      tier: masterActive
          ? 'lifetime'
          : activeList.length > 1
              ? 'multi'
              : activeList.length == 1
                  ? 'single'
                  : 'free',
    );
  }

  static Future<({bool success, String message})> activateKey(String rawKey, {String clientName = 'مشترك'}) async {
    final result = verifyLicenseKey(rawKey);
    if (!result.valid) {
      return (success: false, message: result.error ?? 'مفتاح غير صالح');
    }

    final prefs = await SharedPreferences.getInstance();
    final serviceId = result.serviceId ?? 'all';
    final serviceName = result.serviceNameAr ?? 'الخدمة';

    if (serviceId == 'all' && result.tier == 'lifetime') {
      await prefs.setBool(_masterActivatedKey, true);
      return (
        success: true,
        message: 'تم تفعيل رخصة المطور الدائمة VIP Master (كافة الأيقونات مفتوحة بلا حدود)!',
      );
    }

    final current = await getActivatedServicesMap();
    current[serviceId] = ActivatedServiceRecord(
      serviceId: serviceId,
      serviceCode: result.serviceCode ?? 'ALL',
      serviceName: serviceName,
      clientName: clientName.trim().isEmpty ? 'مشترك' : clientName.trim(),
      key: rawKey.trim().toUpperCase(),
      activatedAt: DateTime.now().toIso8601String(),
      expiresAt: result.expiresAt?.toIso8601String(),
      daysRemaining: result.daysRemaining ?? 30,
      isLifetime: result.tier == 'lifetime',
    );

    final serialized = jsonEncode(current.map((k, v) => MapEntry(k, v.toJson())));
    await prefs.setString(_servicesStorageKey, serialized);

    return (
      success: true,
      message: 'تم تفعيل [$serviceName] بنجاح لمدة ${result.daysRemaining ?? 30} يوماً!',
    );
  }

  static Future<void> resetToVisitorMode() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_masterActivatedKey);
    await prefs.remove(_servicesStorageKey);
  }

  static bool isSpeciesUnlockedSync(String speciesId, LicenseStatus status) {
    if (speciesId == 'tilapia') return true;
    if (status.hasMasterAccess) return true;
    return status.activeServices.any((s) => s.serviceId == speciesId);
  }
}
