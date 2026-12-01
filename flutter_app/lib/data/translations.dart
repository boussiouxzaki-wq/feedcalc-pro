import '../models/feed_models.dart';

String normalizeDigits(String input) {
  const arabicIndic = '٠١٢٣٤٥٦٧٨٩';
  const extArabicIndic = '۰۱۲۳۴۵۶۷۸۹';
  var out = input.replaceAll('٫', '.').replaceAll('،', ',');
  for (var i = 0; i < 10; i++) {
    out = out.replaceAll(arabicIndic[i], '$i');
    out = out.replaceAll(extArabicIndic[i], '$i');
  }
  return out;
}

String formatNum(num value, [int decimals = 2]) {
  return value.toStringAsFixed(decimals);
}

class AppStrings {
  final AppLanguage lang;
  const AppStrings(this.lang);

  bool get isRtl => lang == AppLanguage.ar;

  String _pick(String ar, String en, [String? fr, String? es, String? de, String? zh]) {
    switch (lang) {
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

  String get appName => _pick(
        'حاسبة الأعلاف الذكية',
        'FeedCalc Pro',
        'FeedCalc Pro',
        'FeedCalc Pro',
        'FeedCalc Pro',
        'FeedCalc Pro 智能饲料计算器',
      );

  String get appSubtitle => _pick(
        'أداة علمية متخصصة للمزارعين ومربي الدواجن والمواشي والأسماك',
        'Scientific livestock, aquaculture & crop ration calculator',
        'Calculateur scientifique de rations agricoles et aquacoles',
        'Calculadora científica de raciones ganaderas y acuícolas',
        'Wissenschaftlicher Rationsrechner für Landwirtschaft & Aquakultur',
        '专业级农牧水产与精准农业日粮配方计算器',
      );

  String get devBy => _pick(
        'مطور تطبيقات وبرامج حر:',
        'Freelance Software & App Developer:',
        'Développeur Indépendant :',
        'Desarrollador Independiente:',
        'Freiberuflicher App-Entwickler:',
        '独立软件与应用开发者:',
      );

  String get devName => 'ZAKARYA Bessioud';
  String get devPhone => '+213655870392';
  String get devEmail => 'boussiouxzaki@gmail.com';

  String get quickPresets => _pick('نماذج سريعة', 'Quick Presets', 'Modèles rapides', 'Plantillas rápidas', 'Schnellvorlagen', '快速预设模板');
  String get step1Title => _pick('1. حدد نوع الكائن والنظام', '1. Select Species / System', '1. Choisir l\'espèce', '1. Seleccionar especie', '1. Art / System wählen', '1. 选择养殖/种植品类');
  String get step1Desc => _pick(
        'اختر نوع الحيوان أو السمك أو الزراعة لتطبيق المعايير العلمية المعتمدة',
        'Select livestock, fish, insect or crop system for accredited standards',
        'Sélectionnez l\'espèce pour appliquer les normes scientifiques',
        'Seleccione la especie para aplicar normas científicas acreditadas',
        'Wählen Sie Tierart oder Kultursystem für wissenschaftliche Normen',
        '选择动物、水产或农业栽培品类以匹配权威营养与灌溉标准',
      );

  String get filterAll => _pick('الكل (23)', 'All (23)', 'Tout (23)', 'Todos (23)', 'Alle (23)', '全部 (23)');
  String get filterLand => _pick('دواجن ومواشي', 'Poultry & Livestock', 'Volaille & Bétail', 'Aves y Ganado', 'Geflügel & Vieh', '畜禽养殖');
  String get filterAquatic => _pick('مائي وأزرق وسبيرولينا', 'Aquatic & Spirulina', 'Aquatique & Spiruline', 'Acuícola y Espirulina', 'Aquakultur & Spirulina', '水产与螺旋藻');
  String get filterSpecialty => _pick('نحل وحلزون وحشرات وفيرمي', 'Bees, Snail, BSF & Worms', 'Abeilles, Escargot, BSF', 'Abejas, Caracol, BSF', 'Bienen, Schnecken, BSF', '蜂类/蜗牛/黑水虻/蚯蚓');
  String get filterCrops => _pick('فطر وأزولا وأعلاف وأشجار ومائية', 'Mushrooms, Azolla, Crops & Hydro', 'Champignons, Azolla & Hydro', 'Hongos, Azolla e Hidro', 'Pilze, Azolla & Hydro', '食用菌/牧草/果树/水培');

  String get fcrRatio => _pick('معامل التحويل (FCR)', 'FCR Ratio', 'Indice IC', 'Índice FCR', 'FCR-Rate', '料肉比 FCR');
  String get proteinRange => _pick('البروتين', 'Protein', 'Protéines', 'Proteína', 'Protein', '粗蛋白');

  String step2Title(String speciesName) => _pick('2. بيانات $speciesName', '2. $speciesName Parameters', '2. Paramètres : $speciesName', '2. Datos: $speciesName', '2. Daten: $speciesName', '2. $speciesName 参数设置');
  String get weightLabel => _pick('متوسط الوزن / الكثافة', 'Average Unit Weight / Biomass', 'Poids moyen / Densité', 'Peso medio / Densidad', 'Durchschnittsgewicht / Dichte', '单只体重 / 单位生物量');
  String countLabel(String unit) => _pick('العدد الإجمالي ($unit)', 'Total Count ($unit)', 'Effectif total ($unit)', 'Cantidad total ($unit)', 'Gesamtanzahl ($unit)', '总数量 ($unit)');
  String get ageLabel => _pick('العمر / اليوم من الدورة', 'Age / Cycle Day', 'Âge / Jour du cycle', 'Edad / Día del ciclo', 'Alter / Zyklustag', '日龄 / 周期天数');
  String get optional => _pick('اختياري', 'Optional', 'Optionnel', 'Opcional', 'Optional', '可选');
  String get feedTypeLabel => _pick('نوع العلف أو الوسط الزراعي المعتمد', 'Accredited Feed / Medium Formula', 'Aliment / Milieu accrédité', 'Dieta / Medio acreditado', 'Futter- / Nährlösungstyp', '权威配方与培养基选择');
  String get advancedOptions => _pick('خيارات متقدمة (FCR المخصص وسعر الكجم)', 'Advanced Options (Custom FCR & Cost)', 'Options avancées (IC & Coût)', 'Opciones avanzadas (FCR y Costo)', 'Erweiterte Optionen (FCR & Preis)', '高级设置 (自定义FCR与单价)');
  String get customFcrToggle => _pick('تخصيص معامل التحويل (FCR) يدوياً', 'Custom FCR Override', 'IC personnalisé', 'FCR personalizado', 'FCR manuell anpassen', '手动覆盖 FCR');
  String get costLabel => _pick('سعر الكجم لحساب التكلفة', 'Price per kg', 'Prix par kg', 'Precio por kg', 'Preis pro kg', '每公斤饲料价格');
  String get calculateBtn => _pick('احسب الحصة والجدول الغذائي', 'Calculate Ration & Schedule', 'Calculer la ration', 'Calcular ración y horario', 'Ration & Zeitplan berechnen', '立即计算日粮与计划');

  String get resultsEmptyTitle => _pick('النتائج ستظهر هنا', 'Results Will Appear Here', 'Les résultats s\'afficheront ici', 'Los resultados aparecerán aquí', 'Ergebnisse erscheinen hier', '计算结果将显示于此');
  String get resultsEmptyDesc => _pick('اختر نوع الكائن وأدخل الوزن والعدد لعرض الحصة الغذائية الكاملة.', 'Select a species and enter weight & count to view daily rations.', 'Sélectionnez une espèce et saisissez poids et nombre.', 'Seleccione una especie e ingrese peso y cantidad.', 'Wählen Sie eine Art und geben Sie Gewicht und Anzahl ein.', '请选择品类并输入体重与数量以查看精准日粮结果。');
  String get resultsCardTitle => _pick('كمية العلف والمغذيات المحسوبة', 'Calculated Daily Ration', 'Ration Quotidienne Calculée', 'Ración Diaria Calculada', 'Berechnete Tagesration', '每日所需投喂与营养总量');
  String get totalDailyFeed => _pick('الكمية اليومية الإجمالية', 'Total Daily Feed / Input', 'Apport Journalier Total', 'Total Diario', 'Tagesgesamtmenge', '每日总投喂量');
  String get dailyProtein => _pick('البروتين اليومي', 'Daily Protein', 'Protéines / jour', 'Proteína diaria', 'Tagesprotein', '每日粗蛋白');
  String get dailyEnergy => _pick('الطاقة المستهلكة', 'Daily Energy', 'Énergie / jour', 'Energía diaria', 'Tagesenergie', '每日代谢能');
  String get energyUnit => _pick('ميجا كال', 'Mcal', 'Mcal', 'Mcal', 'Mcal', '兆卡 Mcal');
  String get fcr => _pick('معامل FCR', 'FCR', 'Indice IC', 'FCR', 'FCR', '转化率 FCR');
  String get conversionEff => _pick('كفاءة التحويل', 'Conversion Eff.', 'Efficacité', 'Eficiencia', 'Effizienz', '转化效率');
  String get economicValuation => _pick('التقدير المالي للأعلاف:', 'Economic Cost Estimate:', 'Estimation Financière :', 'Estimación Económica:', 'Kostenabschätzung:', '经济成本估算:');
  String get dailyCost => _pick('يومياً:', 'Daily:', 'Par jour :', 'Diario:', 'Täglich:', '每日成本:');
  String get monthlyCost => _pick('شهرياً (30 يوماً):', 'Monthly (30d):', 'Mensuel (30 j) :', 'Mensual (30 d):', 'Monatlich (30 T):', '每月成本 (30天):');

  String get nutritionalTitle => _pick('التحليل الغذائي ومكونات التركيبة', 'Nutritional Composition', 'Analyse Nutritionnelle', 'Composición Nutricional', 'Nährstoffanalyse', '营养成分明细');
  String get crudeProtein => _pick('البروتين الخام', 'Crude Protein', 'Protéines brutes', 'Proteína bruta', 'Rohprotein', '粗蛋白');
  String get metabolizableEnergy => _pick('الطاقة الاستقلابية (kcal/kg)', 'Metabolizable Energy (kcal/kg)', 'Énergie métabolisable', 'Energía metabolizable', 'Umsetzbare Energie', '代谢能 (kcal/kg)');
  String get crudeFiber => _pick('الألياف الخام', 'Crude Fiber', 'Fibres brutes', 'Fibra bruta', 'Rohfaser', '粗纤维');
  String get crudeFat => _pick('الدهون والزيوت', 'Crude Fat / Lipid', 'Matières grasses', 'Grasa bruta', 'Rohfett', '粗脂肪');
  String get moisture => _pick('الرطوبة', 'Moisture', 'Humidité', 'Humedad', 'Feuchtigkeit', '水分含量');
  String get totalAsh => _pick('الرماد والمعادن الكلية', 'Total Ash / Minerals', 'Cendres / Minéraux', 'Cenizas / Minerales', 'Rohasche / Mineralien', '粗灰分/矿物质');

  String get customizeFeedNutrients => _pick('تعديل نسب مكونات التركيبة', 'Customize Feed Nutrients', 'Personnaliser la formule', 'Personalizar nutrientes', 'Nährwerte anpassen', '自定义配方营养占比');
  String get resetToDefault => _pick('استعادة القيم القياسية', 'Reset to Default', 'Réinitialiser', 'Restablecer', 'Zurücksetzen', '恢复标准值');

  String get scheduleTitle => _pick('جدول ومواعيد التشغيل والتغذية اليومية', 'Daily Feeding & Operation Schedule', 'Planning Journalier', 'Horario Diario', 'Tagesplan', '每日投喂与巡检时刻表');
  String get advisoryTitle => _pick('التوصيات العلمية المعتمدة:', 'Accredited Scientific Advisory:', 'Recommandations Scientifiques :', 'Recomendaciones Científicas:', 'Wissenschaftliche Hinweise:', '权威科研管理建议:');

  String get advisoryAquatic => _pick(
        'للأسماك (NRC/IFREMER): اضبط العلف حسب الحرارة وO₂ (>5 ملغ/ل). وللزراعة البحرية IMTA (WUR/ICBA): ملوحة 20–40 ppt (ساليكورنيا 10–45 ppt). وللسبيرولينا (FAO 534): وسط زاروك pH 9.5–10.5 وحرارة 30–35°م وحصاد صباحي على شاش 35µm.',
        'Fish (NRC/IFREMER): tune feed to temperature & DO >5 mg/L. IMTA Mariculture (WUR/ICBA): 20–40 ppt salinity. Spirulina (FAO 534): Zarrouk pH 9.5–10.5, 30–35°C, 35 µm morning harvest.',
        'Poissons (NRC/IFREMER) : ajuster selon T° et O₂ >5 mg/L. IMTA (WUR) : 20–40 ppt. Spiruline (FAO 534) : pH 9,5–10,5, 30–35°C, tamis 35 µm.',
        'Peces (NRC): ajustar a T° y O₂ >5 mg/L. IMTA (WUR): 20–40 ppt. Espirulina (FAO 534): pH 9.5–10.5, 30–35°C, malla 35 µm.',
        'Fische (NRC): an T° & O₂ (>5 mg/L) anpassen. IMTA (WUR): 20–40 ppt. Spirulina (FAO 534): pH 9,5–10,5, 30–35 °C.',
        '水产按水温与溶氧(>5 mg/L)调料；海洋IMTA维持20-40 ppt盐度；螺旋藻(FAO 534)控制pH 9.5-10.5、30-35°C并清晨35µm过滤采收。',
      );
  String get advisoryLand => _pick(
        'الحصص محسوبة على أساس المادة الجافة (DM) وفق جداول NASEM/NRC وINRAE-CIRAD. وفّر مياه شرب عذبة (2.5–4 أضعاف المادة الجافة)، وقم بالتحول التدريجي للعلائق خلال 10–14 يوماً.',
        'Rations calculated on Dry Matter (DM) basis per NASEM/NRC & INRAE-CIRAD. Provide clean water (2.5–4× DM intake) and transition rations over 10–14 days.',
        'Rations calculées en Matière Sèche (NASEM/INRAE). Eau propre à volonté (2,5–4× MS) et transition sur 10–14 jours.',
        'Raciones sobre Materia Seca (NASEM/INRAE). Agua limpia (2.5–4× MS) y transición gradual en 10–14 días.',
        'Rationen auf Trockenmasse-Basis (NASEM/INRAE). Sauberes Wasser (2,5–4× TM) und 10–14 Tage Futterumstellung.',
        '日粮基于NASEM/NRC及INRAE干物质标准核算；保证2.5–4倍清洁饮水并执行10–14天渐进换料过渡。',
      );
  String get advisorySpecialty => _pick(
        'للحلزون (INRAE): 10–13% Ca وتغذية غروب ورطوبة 75–85%. وللنحل: تغذية مسائية. ولذبابة الجندي الأسود BSF (WUR): رطوبة ركيزة 65% وحرارة 28°م وحصاد باليوم 14. وللديدان الحمراء (Cornell/OSU): C:N 25–30:1 ورطوبة 75%.',
        'Snails (INRAE): 10–13% Ca, sunset feeding & 75–85% RH. Bees: dusk syrup. BSF (WUR): 65% moisture, 28°C, Day-14 harvest. Vermicompost (Cornell/OSU): C:N 25–30:1, 75% moisture.',
        'Escargots (INRAE) : 10–13% Ca, 75–85% HR. Abeilles : soir. BSF (WUR) : 65% humidité, récolte J14. Lombricompost (Cornell) : C/N 25–30:1, 75% hum.',
        'Caracoles (INRAE): 10–13% Ca, 75–85% HR. Abejas: atardecer. BSF (WUR): 65% hum., Día 14. Lombricultura: C/N 25–30:1, 75% hum.',
        'Schnecken (INRAE): 10–13% Ca, 75–85% LF. Bienen: abends. BSF (WUR): 65% Feuchte, Tag 14. Wurmkompost (Cornell): C/N 25–30:1.',
        '蜗牛(INRAE)保10-13%钙及日落投喂；蜜蜂傍晚补饲；黑水虻(WUR)控65%湿第14天采收；蚯蚓(Cornell)维持C:N 25-30:1与75%湿度。',
      );
  String get advisoryCrops => _pick(
        'للفطر (Penn State) والأزولا والبرسيم والأشجار المثمرة (UC Davis/Cornell): HFLC وETc وCa-B. وللزراعة المائية والشعير المستنبت (Cornell CEA): pH 5.5–6.2 وEC 1.5–2.5 mS/cm، وأكسجين ذائب >6.5 ملغ/ل، وحصاد الشعير يوم 7.',
        'Mushrooms (Penn State), Azolla, Alfalfa & Fruit Trees (UC Davis/Cornell): HFLC, ETc & Ca-B. Hydroponics & Barley Fodder (Cornell CEA): pH 5.5–6.2, EC 1.5–2.5 mS/cm, DO >6.5 mg/L, harvest fodder Day 7.',
        'Champignons (Penn State), Azolla, Luzerne & Fruitiers (UC Davis) : HFLC, ETc, Ca-B. Hydroponie (Cornell CEA) : pH 5,5–6,2, EC 1,5–2,5, récolte J7.',
        'Hongos (Penn State), Azolla, Alfalfa y Frutales: HFLC, ETc y Ca-B. Hidroponía (Cornell): pH 5.5–6.2, CE 1.5–2.5, cosecha Día 7.',
        'Pilze (Penn State), Azolla, Luzerne & Obst: HFLC, ETc & Ca-B. Hydroponik (Cornell CEA): pH 5,5–6,2, EC 1,5–2,5, Ernte Tag 7.',
        '食用菌/牧草/果树遵循Penn State及UC Davis HFLC/ETc规程；水培与大麦青草(Cornell CEA)严控pH 5.5-6.2、EC 1.5-2.5并于第7天准时收割。',
      );

  String get breedingAlertTitle => _pick('مواعيد التلقيح والتناسل / دورة الإنتاج والحصاد', 'Breeding & Production Cycle Guide', 'Cycle de Reproduction & Production', 'Ciclo Reproductivo y Productivo', 'Zucht- & Produktionszyklus', '繁育与生产周期指导');
  String get breedingCycleLabel => _pick('دورة الشبق / التكرار:', 'Cycle / Frequency:', 'Cycle / Fréquence :', 'Ciclo / Frecuencia:', 'Zyklus / Frequenz:', '周期与频率:');
  String get breedingOptimalTimeLabel => _pick('الموعد الأمثل:', 'Optimal Timing:', 'Moment Optimal :', 'Momento Óptimo:', 'Optimaler Zeitpunkt:', '最佳时机:');
  String get breedingGestationLabel => _pick('مدة الحمل / الحضانة / الدورة:', 'Gestation / Incubation / Duration:', 'Gestation / Durée :', 'Gestación / Duración:', 'Tragzeit / Dauer:', '妊娠/孵化/周期:');
  String get breedingSignsLabel => _pick('علامات الجاهزية والجودة:', 'Readiness & Quality Signs:', 'Signes de Maturité :', 'Signos de Madurez:', 'Reifezeichen:', '发情/成熟标志:');
  String get breedingAdviceLabel => _pick('توصية علمية متخصصة:', 'Expert Technical Advice:', 'Conseil Technique :', 'Consejo Técnico:', 'Fachempfehlung:', '专家技术建议:');

  String get copyReport => _pick('نسخ التقرير', 'Copy Report', 'Copier', 'Copiar', 'Kopieren', '复制报告');
  String get shareReport => _pick('مشاركة', 'Share', 'Partager', 'Compartir', 'Teilen', '分享');
  String get pdfReport => _pick('تقرير PDF', 'PDF Report', 'Rapport PDF', 'Informe PDF', 'PDF-Bericht', '生成 PDF');
  String get newCalculation => _pick('حساب جديد', 'New Calculation', 'Nouveau calcul', 'Nuevo cálculo', 'Neue Berechnung', '重置计算');

  String get solarCalcTitle => _pick('حاسبة الطاقة الشمسية للآبار الفلاحية', 'Solar Pump Calculator (Wells)', 'Pompage Solaire Agricole', 'Bombeo Solar Agrícola', 'Solarpumpen-Rechner', '农业光伏水泵计算器');
  String get solarBadge => _pick('معايير كامبردج و FAO 56', 'Cambridge & FAO 56 Standards', 'Normes Cambridge & FAO 56', 'Normas Cambridge y FAO 56', 'Cambridge & FAO 56', '剑桥与FAO 56标准');
  String get licenseTitle => _pick('التراخيص وتفعيل الأيقونات', 'License & Activation', 'Licence & Activation', 'Licencia y Activación', 'Lizenz & Aktivierung', '许可与激活');
  String get ipTitle => _pick('الملكية الفكرية والمطور', 'Intellectual Property', 'Propriété Intellectuelle', 'Propiedad Intelectual', 'Urheberrecht', '知识产权证书');
  String get veterinaryDisclaimerTitle => _pick('تنبيه علمي وبيطري:', 'Scientific & Veterinary Disclaimer:', 'Avis Vétérinaire :', 'Aviso Veterinario :', 'Rechtlicher Hinweis:', '专业免责声明:');
  String get veterinaryDisclaimerText => _pick(
        'كافة الحسابات والجداول استرشادية مبنية على المراجع العلمية المعتمدة. يُنصح بمراجعة الطبيب البيطري أو المهندس الزراعي عند الحالات المرضية الخاصة.',
        'All calculations follow accredited research averages. Always consult a licensed veterinarian or agronomist for clinical diagnostics.',
        'Calculs basés sur les standards scientifiques. Consultez un vétérinaire ou agronome agréé pour tout diagnostic.',
        'Cálculos basados en estándares científicos. Consulte a un veterinario o agrónomo ante casos clínicos.',
        'Alle Werte sind wissenschaftliche Richtwerte. Bei klinischen Fällen bitte Tierarzt oder Agraringenieur hinzuziehen.',
        '所有测算均基于权威科研平均标准，涉及疾病诊疗请务必咨询执业兽医或农艺师。',
      );
}
