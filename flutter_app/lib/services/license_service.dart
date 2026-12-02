import 'dart:convert';
import 'dart:typed_data';
import 'package:flutter/foundation.dart' show visibleForTesting;
import 'package:shared_preferences/shared_preferences.dart';
import '../models/feed_models.dart';

class LicenseService {
  static const String _storageVersion = 'v4';
  static const String _masterActivatedKey = 'feedcalc_master_activated_$_storageVersion';
  static const String _servicesStorageKey = 'feedcalc_active_services_$_storageVersion';
  static const String _integrityTagKey = 'feedcalc_integrity_hmac_$_storageVersion';

  // Salted SHA-256 digests of the developer master key (plaintext secret is never stored).
  static const List<String> _masterSha256Digests = [
    '832b9d39f4f6afb2e92ef9f33c47c82c2ccdebdb044ad7ed4f16e51e31451956',
    '86e43febeff77307120325eb0f8cab536bc88033535484ccf85e521efb4c303c',
  ];

  static const List<int> _maskedSalt = [
    0, 27, 17, 27, 8, 3, 27, 5, 24, 31, 9, 9, 19, 21, 15, 30, 5, 27,
    22, 29, 31, 8, 19, 27, 5, 106, 108, 111, 111, 98, 109, 106, 105, 99, 104,
  ];

  static const List<int> _maskedHmacKey = [
    122, 127, 99, 108, 110, 115, 99, 117, 114, 104, 121, 123, 110, 117,
    104, 101, 99, 116, 113, 125, 127, 99, 119, 121, 101, 99, 102, 126,
    99, 14, 12, 14, 10,
  ];

  static const int singleServicePriceUsd = 3;
  static const int singleServicePriceDzd = 650;
  static const int allServicesBundlePriceUsd = 15;
  static const int allServicesBundlePriceDzd = 3200;

  static int _failedAttempts = 0;
  static DateTime? _lockoutUntil;

  @visibleForTesting
  static void resetRateLimiterForTest() {
    _failedAttempts = 0;
    _lockoutUntil = null;
  }

  static String _unmaskBytes(List<int> data, int mask) {
    final out = Uint8List(data.length);
    for (var i = 0; i < data.length; i++) {
      out[i] = data[i] ^ mask;
    }
    return utf8.decode(out);
  }

  static String get _salt => _unmaskBytes(_maskedSalt, 0x5A);
  static List<int> get _hmacKeyBytes => utf8.encode(_unmaskBytes(_maskedHmacKey, 0x3C));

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

  static const List<int> _sha256K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];

  static int _rotr(int x, int n) => ((x & 0xffffffff) >>> n) | ((x << (32 - n)) & 0xffffffff);

  static Uint8List _sha256Bytes(List<int> input) {
    final msgLen = input.length;
    final bitLen = msgLen * 8;
    final padLen = ((msgLen + 9 + 63) ~/ 64) * 64;
    final padded = Uint8List(padLen);
    padded.setRange(0, msgLen, input);
    padded[msgLen] = 0x80;
    final bd = ByteData.view(padded.buffer);
    bd.setUint32(padLen - 8, (bitLen ~/ 0x100000000) & 0xffffffff);
    bd.setUint32(padLen - 4, bitLen & 0xffffffff);

    var h0 = 0x6a09e667;
    var h1 = 0xbb67ae85;
    var h2 = 0x3c6ef372;
    var h3 = 0xa54ff53a;
    var h4 = 0x510e527f;
    var h5 = 0x9b05688c;
    var h6 = 0x1f83d9ab;
    var h7 = 0x5be0cd19;

    final w = List<int>.filled(64, 0);
    for (var offset = 0; offset < padLen; offset += 64) {
      for (var i = 0; i < 16; i++) {
        w[i] = bd.getUint32(offset + i * 4);
      }
      for (var i = 16; i < 64; i++) {
        final s0 = _rotr(w[i - 15], 7) ^ _rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        final s1 = _rotr(w[i - 2], 17) ^ _rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) & 0xffffffff;
      }

      var a = h0;
      var b = h1;
      var c = h2;
      var d = h3;
      var e = h4;
      var f = h5;
      var g = h6;
      var h = h7;

      for (var i = 0; i < 64; i++) {
        final s1 = _rotr(e, 6) ^ _rotr(e, 11) ^ _rotr(e, 25);
        final ch = (e & f) ^ ((~e & 0xffffffff) & g);
        final temp1 = (h + s1 + ch + _sha256K[i] + w[i]) & 0xffffffff;
        final s0 = _rotr(a, 2) ^ _rotr(a, 13) ^ _rotr(a, 22);
        final maj = (a & b) ^ (a & c) ^ (b & c);
        final temp2 = (s0 + maj) & 0xffffffff;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) & 0xffffffff;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) & 0xffffffff;
      }

      h0 = (h0 + a) & 0xffffffff;
      h1 = (h1 + b) & 0xffffffff;
      h2 = (h2 + c) & 0xffffffff;
      h3 = (h3 + d) & 0xffffffff;
      h4 = (h4 + e) & 0xffffffff;
      h5 = (h5 + f) & 0xffffffff;
      h6 = (h6 + g) & 0xffffffff;
      h7 = (h7 + h) & 0xffffffff;
    }

    final out = Uint8List(32);
    final outBd = ByteData.view(out.buffer);
    outBd.setUint32(0, h0);
    outBd.setUint32(4, h1);
    outBd.setUint32(8, h2);
    outBd.setUint32(12, h3);
    outBd.setUint32(16, h4);
    outBd.setUint32(20, h5);
    outBd.setUint32(24, h6);
    outBd.setUint32(28, h7);
    return out;
  }

  static String sha256Hex(String input) {
    final digest = _sha256Bytes(utf8.encode(input));
    final buf = StringBuffer();
    for (final b in digest) {
      buf.write(b.toRadixString(16).padLeft(2, '0'));
    }
    return buf.toString();
  }

  static String _hmacSha256Hex(List<int> keyBytes, String message) {
    final key = Uint8List(64);
    final resolvedKey = keyBytes.length > 64 ? _sha256Bytes(keyBytes) : keyBytes;
    key.setRange(0, resolvedKey.length, resolvedKey);

    final oKeyPad = Uint8List(64);
    final iKeyPad = Uint8List(64);
    for (var i = 0; i < 64; i++) {
      oKeyPad[i] = key[i] ^ 0x5c;
      iKeyPad[i] = key[i] ^ 0x36;
    }

    final msgBytes = utf8.encode(message);
    final inner = Uint8List(64 + msgBytes.length)
      ..setRange(0, 64, iKeyPad)
      ..setRange(64, 64 + msgBytes.length, msgBytes);
    final innerHash = _sha256Bytes(inner);

    final outer = Uint8List(64 + innerHash.length)
      ..setRange(0, 64, oKeyPad)
      ..setRange(64, 64 + innerHash.length, innerHash);
    final finalHash = _sha256Bytes(outer);

    final buf = StringBuffer();
    for (final b in finalHash) {
      buf.write(b.toRadixString(16).padLeft(2, '0'));
    }
    return buf.toString();
  }

  static bool _constantTimeEquals(String a, String b) {
    if (a.length != b.length) return false;
    var diff = 0;
    for (var i = 0; i < a.length; i++) {
      diff |= a.codeUnitAt(i) ^ b.codeUnitAt(i);
    }
    return diff == 0;
  }

  static String _computeStorageSeal(bool masterActive, String servicesRaw) {
    return _hmacSha256Hex(_hmacKeyBytes, '${masterActive ? '1' : '0'}|$servicesRaw');
  }

  static Future<void> _persistSealedState(
    SharedPreferences prefs,
    bool masterActive,
    String servicesRaw,
  ) async {
    final seal = _computeStorageSeal(masterActive, servicesRaw);
    await prefs.setBool(_masterActivatedKey, masterActive);
    await prefs.setString(_servicesStorageKey, servicesRaw);
    await prefs.setString(_integrityTagKey, seal);
  }

  static Future<({bool masterActive, String servicesRaw})> _readVerifiedState(
    SharedPreferences prefs,
  ) async {
    final masterActive = prefs.getBool(_masterActivatedKey) ?? false;
    final servicesRaw = prefs.getString(_servicesStorageKey) ?? '';
    final storedSeal = prefs.getString(_integrityTagKey);

    if (!masterActive && servicesRaw.isEmpty) {
      return (masterActive: false, servicesRaw: '');
    }

    final expectedSeal = _computeStorageSeal(masterActive, servicesRaw);
    if (storedSeal == null || !_constantTimeEquals(storedSeal, expectedSeal)) {
      // Clear tampered storage immediately and return to visitor trial mode.
      await prefs.remove(_masterActivatedKey);
      await prefs.remove(_servicesStorageKey);
      await prefs.remove(_integrityTagKey);
      return (masterActive: false, servicesRaw: '');
    }

    return (masterActive: masterActive, servicesRaw: servicesRaw);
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
    final candidateDigest = sha256Hex('FC_MASTER_V4:$normalized');

    for (final expectedDigest in _masterSha256Digests) {
      if (_constantTimeEquals(candidateDigest, expectedDigest)) {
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
    }

    final singleRegex = RegExp(r'^FC-([A-Z0-9]{3})-(\d{1,4})D-([A-Z0-9]{5,8})-([A-Z0-9]{4})-ZB$');
    final match = singleRegex.firstMatch(key);
    if (match != null) {
      final serviceCode = match.group(1)!;
      final durationDays = int.tryParse(match.group(2)!);
      final timestampB36 = match.group(3)!;
      final checksum = match.group(4)!;

      if (durationDays == null || durationDays < 1 || durationDays > 3650) {
        return const KeyVerificationResult(
          valid: false,
          expired: false,
          tier: 'free',
          error: 'مدة الاشتراك في الكود غير صالحة!',
        );
      }

      final expected = _simpleHash('${serviceCode}_${durationDays}_${timestampB36}_$_salt');
      if (!_constantTimeEquals(checksum, expected)) {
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

      final expiryEpochSec = int.tryParse(timestampB36, radix: 36);
      if (expiryEpochSec == null || expiryEpochSec < 1700000000 || expiryEpochSec > 4102444800) {
        return const KeyVerificationResult(
          valid: false,
          expired: false,
          tier: 'free',
          error: 'تاريخ صلاحية الكود غير صالح!',
        );
      }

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
    final safeDays = days.clamp(1, 3650);
    final cleanCode = serviceCode.trim().toUpperCase();
    final service = getServiceByCode(cleanCode) ?? lockableServices.first;
    final expiryDate = DateTime.now().add(Duration(days: safeDays));
    final epochSec = (expiryDate.millisecondsSinceEpoch / 1000).floor();
    final timestampB36 = epochSec.toRadixString(36).toUpperCase();
    final checksum = _simpleHash('${service.code}_${safeDays}_${timestampB36}_$_salt');
    return 'FC-${service.code}-${safeDays}D-$timestampB36-$checksum-ZB';
  }

  static Future<bool> isMasterAdminActive() async {
    final prefs = await SharedPreferences.getInstance();
    final verified = await _readVerifiedState(prefs);
    return verified.masterActive;
  }

  static Future<Map<String, ActivatedServiceRecord>> getActivatedServicesMap() async {
    final prefs = await SharedPreferences.getInstance();
    final verified = await _readVerifiedState(prefs);
    final raw = verified.servicesRaw;
    if (raw.isEmpty) return {};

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
    final prefs = await SharedPreferences.getInstance();
    final verified = await _readVerifiedState(prefs);
    final masterActive = verified.masterActive;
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

  static String _sanitizeClientName(String rawName) {
    final cleaned = rawName.replaceAll(RegExp(r'[\x00-\x1F\x7F]'), '').trim();
    if (cleaned.isEmpty) return 'مشترك';
    return cleaned.length > 64 ? cleaned.substring(0, 64) : cleaned;
  }

  static Future<({bool success, String message})> activateKey(
    String rawKey, {
    String clientName = 'مشترك',
  }) async {
    final now = DateTime.now();
    if (_lockoutUntil != null && now.isBefore(_lockoutUntil!)) {
      final secs = _lockoutUntil!.difference(now).inSeconds + 1;
      return (
        success: false,
        message: 'تم إيقاف التحقق مؤقتاً بعد عدة محاولات خاطئة. انتظر $secs ثانية.',
      );
    }

    final result = verifyLicenseKey(rawKey);
    if (!result.valid) {
      _failedAttempts++;
      if (_failedAttempts >= 5) {
        _lockoutUntil = now.add(const Duration(seconds: 30));
        _failedAttempts = 0;
      }
      return (success: false, message: result.error ?? 'مفتاح غير صالح');
    }

    _failedAttempts = 0;
    _lockoutUntil = null;

    final prefs = await SharedPreferences.getInstance();
    final currentVerified = await _readVerifiedState(prefs);
    final serviceId = result.serviceId ?? 'all';
    final serviceName = result.serviceNameAr ?? 'الخدمة';

    if (serviceId == 'all' && result.tier == 'lifetime') {
      await _persistSealedState(prefs, true, currentVerified.servicesRaw);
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
      clientName: _sanitizeClientName(clientName),
      key: rawKey.trim().toUpperCase(),
      activatedAt: DateTime.now().toIso8601String(),
      expiresAt: result.expiresAt?.toIso8601String(),
      daysRemaining: result.daysRemaining ?? 30,
      isLifetime: result.tier == 'lifetime',
    );

    final serialized = jsonEncode(current.map((k, v) => MapEntry(k, v.toJson())));
    await _persistSealedState(prefs, currentVerified.masterActive, serialized);

    return (
      success: true,
      message: 'تم تفعيل [$serviceName] بنجاح لمدة ${result.daysRemaining ?? 30} يوماً!',
    );
  }

  static Future<void> resetToVisitorMode() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_masterActivatedKey);
    await prefs.remove(_servicesStorageKey);
    await prefs.remove(_integrityTagKey);
  }

  static bool isSpeciesUnlockedSync(String speciesId, LicenseStatus status) {
    if (speciesId == 'tilapia') return true;
    if (status.hasMasterAccess) return true;
    return status.activeServices.any((s) => s.serviceId == speciesId);
  }
}
