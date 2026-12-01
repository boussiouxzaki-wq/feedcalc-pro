import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'models/feed_models.dart';
import 'screens/home_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const FeedCalcProApp());
}

class FeedCalcProApp extends StatefulWidget {
  const FeedCalcProApp({super.key});

  @override
  State<FeedCalcProApp> createState() => _FeedCalcProAppState();
}

class _FeedCalcProAppState extends State<FeedCalcProApp> {
  static const String _langPrefKey = 'feedcalc_lang';
  AppLanguage _lang = AppLanguage.ar;

  @override
  void initState() {
    super.initState();
    _loadLanguage();
  }

  Future<void> _loadLanguage() async {
    final prefs = await SharedPreferences.getInstance();
    final saved = prefs.getString(_langPrefKey);
    if (saved == null || !mounted) return;
    final parsed = AppLanguage.values.firstWhere(
      (e) => e.name == saved,
      orElse: () => AppLanguage.ar,
    );
    setState(() => _lang = parsed);
  }

  Future<void> _changeLanguage(AppLanguage nextLang) async {
    setState(() => _lang = nextLang);
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_langPrefKey, nextLang.name);
  }

  Locale _localeForLang(AppLanguage lang) {
    switch (lang) {
      case AppLanguage.ar:
        return const Locale('ar');
      case AppLanguage.en:
        return const Locale('en');
      case AppLanguage.fr:
        return const Locale('fr');
      case AppLanguage.es:
        return const Locale('es');
      case AppLanguage.de:
        return const Locale('de');
      case AppLanguage.zh:
        return const Locale('zh');
    }
  }

  @override
  Widget build(BuildContext context) {
    final locale = _localeForLang(_lang);
    final direction = _lang == AppLanguage.ar ? TextDirection.rtl : TextDirection.ltr;

    return MaterialApp(
      title: 'FeedCalc Pro',
      debugShowCheckedModeBanner: false,
      locale: locale,
      supportedLocales: const [
        Locale('ar'),
        Locale('en'),
        Locale('fr'),
        Locale('es'),
        Locale('de'),
        Locale('zh'),
      ],
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF059669),
          brightness: Brightness.light,
        ),
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
      ),
      home: Directionality(
        textDirection: direction,
        child: HomeScreen(
          lang: _lang,
          onLanguageChanged: _changeLanguage,
        ),
      ),
    );
  }
}
