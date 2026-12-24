import { AnimalCategory, Language, Species } from '../types';

export type IconDomain = 'feed' | 'agro' | 'offgrid' | 'crops' | 'hatchery' | 'fisheries';

const FEED_RATION_IDS = new Set([
  'broiler',
  'layer',
  'swine',
  'sheep',
  'dairy_cow',
  'beef_cow',
  'camel',
  'dairy_goat',
  'rabbit',
  'tilapia',
  'carp',
  'seabass',
  'aquaponics',
  'mullet',
  'eel',
  'catfish_clarias',
  'pikeperch_trout',
  'snail',
  'bsf_insects',
  'feed_pelleting',
]);

const HATCHERY_IDS = new Set(['poultry_hatchery', 'thermal_egg_incubator']);

const FISHERIES_IDS = new Set(['marine_fishing', 'inland_fishing']);

const BIOLOGICAL_ANIMAL_IDS = new Set([
  'broiler',
  'layer',
  'swine',
  'sheep',
  'dairy_cow',
  'beef_cow',
  'camel',
  'dairy_goat',
  'rabbit',
  'tilapia',
  'carp',
  'seabass',
  'aquaponics',
  'mullet',
  'eel',
  'catfish_clarias',
  'pikeperch_trout',
  'honeybee',
  'snail',
  'bsf_insects',
  'vermicompost',
  'poultry_hatchery',
  'thermal_egg_incubator',
]);

/**
 * True only for livestock, poultry, aquaculture fish, insects/snails, and feed-pelleting mill
 * where animal feed rations & least-cost corn/soy formulations apply.
 */
export function isFeedRationIcon(species?: Pick<Species, 'id' | 'category'> | null): boolean {
  if (!species) return false;
  return FEED_RATION_IDS.has(species.id);
}

/**
 * True only for biological animals, fish, bees, worms, and egg hatcheries
 * where veterinary/biological health advisories apply.
 */
export function isBiologicalAnimalIcon(species?: Pick<Species, 'id' | 'category'> | null): boolean {
  if (!species) return false;
  return BIOLOGICAL_ANIMAL_IDS.has(species.id);
}

export function getIconDomain(species?: Pick<Species, 'id' | 'category'> | null): IconDomain {
  if (!species) return 'feed';
  if (FISHERIES_IDS.has(species.id)) return 'fisheries';
  if (HATCHERY_IDS.has(species.id)) return 'hatchery';
  if (species.category === 'offgrid') return 'offgrid';
  if (isFeedRationIcon(species)) return 'feed';
  if (species.category === 'agro') return 'agro';
  return 'crops';
}

export function getIconDomainFromCategory(speciesId: string, category: AnimalCategory): IconDomain {
  return getIconDomain({ id: speciesId, category });
}

function pick(
  lang: Language,
  ar: string,
  en: string,
  fr?: string,
  es?: string,
  de?: string,
  zh?: string
): string {
  switch (lang) {
    case 'ar':
      return ar;
    case 'fr':
      return fr || en;
    case 'es':
      return es || en;
    case 'de':
      return de || en;
    case 'zh':
      return zh || en;
    case 'en':
    default:
      return en;
  }
}

export interface DomainUiCopy {
  domain: IconDomain;
  isFeed: boolean;
  isAnimal: boolean;
  workspaceSubtitle: string;
  step2Desc: string;
  methodSelectorLabel: string;
  methodCountSuffix: string;
  advancedOptionsLabel: string;
  customFactorToggle: string;
  costLabel: string;
  calculateBtn: string;
  resultsCardTitle: string;
  resultsHeroTitle: string;
  economicValuationTitle: string;
  scheduleTitle: string;
  scheduleStepsUnit: string;
  schedulePerStepLabel: string;
  methodCardTitle: string;
  factorLabel: string;
  efficiencyLabel: string;
  batchInputMetricLabel: string;
  thermalEnergyMetricLabel: string;
  fieldGuideTitle: string;
  fieldGuideCycleLabel: string;
  fieldGuideOptimalTimeLabel: string;
  fieldGuideYieldLabel: string;
  fieldGuideSignsLabel: string;
  fieldGuideAdviceLabel: string;
  safetyTitle: string;
  safetyText: string;
  batchTabDesktop: string;
  batchTabMobile: string;
  batchPageTitle: string;
  batchPageDesc: string;
  batchDailyMaterialLabel: string;
  batchLossLabel: string;
  batchUnitCostLabel: string;
  batchCreateTitle: string;
  batchNamePlaceholder: string;
}

export function getDomainUiCopy(
  species: Pick<Species, 'id' | 'category'> | null | undefined,
  lang: Language
): DomainUiCopy {
  const domain = getIconDomain(species);
  const isFeed = isFeedRationIcon(species);
  const isAnimal = isBiologicalAnimalIcon(species);

  if (domain === 'fisheries') {
    return {
      domain,
      isFeed,
      isAnimal,
      workspaceSubtitle: pick(
        lang,
        'حاسبة الصيد البحري والقاري (كمية الثلج، الصناديق المعزولة والاستدامة) والكورس المدمج',
        'Capture fisheries calculator (cold-chain flake ice, insulated boxes & sustainability) + course',
        'Calculateur pêche (glace écaille, caisses isothermes, chaîne du froid) & cours intégré',
        'Calculadora pesquera (hielo en escamas, cajas isotérmicas y cadena fría) + curso',
        'Fischerei-Rechner (Eisbedarf, Kühlkette, Fangplanung) & Fachkurs',
        '海洋与内陆捕捞计算器（碎冰冷链、保温箱与可持续捕捞）及课程'
      ),
      step2Desc: pick(
        lang,
        'أدخل الصيد المستهدف للرحلة، عدد القوارب، مدة الإبحار وحرارة السطح لحساب الثلج والحفظ بدقة',
        'Enter target catch per trip, vessel/crew count, trip days & ambient temp for cold-chain ice sizing',
        'Saisissez la capture cible, le nombre d\'unités, les jours en mer et la température pour calculer la glace',
        'Ingrese captura objetivo, embarcaciones, días de faena y temperatura ambiente para calcular el hielo',
        'Zielfang, Bootsanzahl, Reisetage und Temperatur für exakten Eisbedarf eingeben',
        '输入单船目标渔获量、船只数量、航次天数与环境温度以核算碎冰与冷藏量'
      ),
      methodSelectorLabel: pick(
        lang,
        'اختر نوع الصيد ومعدات الإبحار / السد',
        'Select Fishing Gear & Fishery Segment',
        'Choisir l\'engin de pêche et la pêcherie',
        'Seleccione arte de pesca y segmento',
        'Fanggerät & Fischereisektor wählen',
        '选择捕捞渔具与作业类型'
      ),
      methodCountSuffix: pick(lang, 'حِرف ومصايد', 'gears', 'métiers', 'artes', 'Fangarten', '种作业'),
      advancedOptionsLabel: pick(
        lang,
        'خيارات متقدمة (تخصيص نسبة الثلج للصيد وتكلفة الكيلوجرام/التشغيل)',
        'Advanced Options (Custom Ice/Catch Ratio & Trip Operating Cost)',
        'Options avancées (Ratio glace personnalisé & coût d\'exploitation)',
        'Opciones avanzadas (Ratio de hielo y costo operativo por kg)',
        'Erweiterte Optionen (Eis-Fisch-Verhältnis & Betriebskosten)',
        '高级选项（自定义冰渔比与单位作业成本）'
      ),
      customFactorToggle: pick(
        lang,
        'تخصيص معامل الحفظ بالثلج يدوياً (Ice-to-Fish)',
        'Manually override Ice-to-Fish cold-chain factor',
        'Ajuster manuellement le ratio glace/poisson',
        'Ajustar manualmente el factor hielo/captura',
        'Eis-zu-Fisch-Faktor manuell anpassen',
        '手动自定义冰渔比系数'
      ),
      costLabel: pick(
        lang,
        'متوسط التكلفة التشغيلية/التبريدية لكل كجم صيد لحساب الميزانية',
        'Estimated ice, fuel & gear cost per kg catch for trip budget projection',
        'Coût estimé (glace, carburant, logistique) par kg capturé',
        'Costo estimado de hielo y operación por kg capturado',
        'Geschätzte Eis- & Betriebskosten pro kg Fang',
        '每公斤渔获物的制冰及运营成本估算'
      ),
      calculateBtn: pick(
        lang,
        'احسب احتياج الثلج وخطة الحفظ والإنزال',
        'Calculate Flake Ice Load, Boxes & Cold-Chain Plan',
        'Calculer la glace, caisses isothermes et plan de marée',
        'Calcular carga de hielo, cajas y plan de captura',
        'Eisbedarf, Kühlboxen & Fangplan berechnen',
        '计算碎冰需求量、保温箱数与保鲜作业方案'
      ),
      resultsCardTitle: pick(
        lang,
        'احتياج السلسلة الباردة والإنزال المحسوب',
        'Calculated Cold-Chain Ice & Landing Plan',
        'Besoins Glace & Chaîne du Froid Calculés',
        'Plan de Hielo y Cadena de Frío Calculado',
        'Berechneter Eisbedarf & Kühlkette',
        '冷链碎冰与渔获保鲜核算结果'
      ),
      resultsHeroTitle: pick(
        lang,
        'كمية الثلج المجروش المطلوبة للحفظ (0–2°م)',
        'Required Flake Ice for 0–2°C Preservation',
        'Glace Écaille Requise (Conservation 0–2°C)',
        'Hielo en Escamas Requerido (0–2°C)',
        'Benötigtes Scherbeneis (Lagerung 0–2°C)',
        '0–2°C 保鲜所需片冰/碎冰总量'
      ),
      economicValuationTitle: pick(
        lang,
        'التقدير الاقتصادي لتكلفة التبريد والرحلة:',
        'Estimated Cold-Chain & Trip Cost:',
        'Estimation du coût froid et marée :',
        'Estimación de costo operativo de captura:',
        'Geschätzte Reise- & Kühlkosten:',
        '捕捞及冷链作业成本估算：'
      ),
      scheduleTitle: pick(
        lang,
        'مراحل رحلة الصيد والسلسلة الباردة (0–2°م)',
        'Trip Execution & 0–2°C Cold-Chain Workflow',
        'Étapes de Marée & Chaîne du Froid (0–2°C)',
        'Fases de Faena y Cadena de Frío (0–2°C)',
        'Fangreise & Kühlketten-Ablauf (0–2°C)',
        '捕捞航次与 0–2°C 冷链操作流程'
      ),
      scheduleStepsUnit: pick(lang, 'مراحل تشغيلية', 'trip stages', 'étapes/marée', 'etapas/faena', 'Reise-Phasen', '个作业阶段'),
      schedulePerStepLabel: pick(lang, 'معدل التبريد/المرحلة:', 'Ice allocation:', 'Glace/étape :', 'Hielo por fase:', 'Eisanteil:', '单阶段配冰:'),
      methodCardTitle: pick(
        lang,
        'مواصفات الحرفة البحرية / القارية المحددة',
        'Selected Capture Fishery Gear Specs',
        'Spécifications du Métier de Pêche',
        'Detalles del Arte de Pesca',
        'Gewählte Fangmethode',
        '所选捕捞方式与渔具参数'
      ),
      factorLabel: pick(lang, 'نسبة الثلج للصيد', 'Ice Ratio', 'Ratio glace', 'Factor hielo', 'Eisfaktor', '冰渔比系数'),
      efficiencyLabel: pick(lang, 'نسبة الصافي القابل للأكل', 'Fillet / Yield %', 'Rendement filet', 'Rendimiento neto', 'Filetausbeute', '净肉率参考'),
      batchInputMetricLabel: pick(lang, 'كمية الصيد المستهدفة', 'Target Gross Catch', 'Capture brute cible', 'Captura bruta meta', 'Ziel-Fangmenge', '目标总渔获量'),
      thermalEnergyMetricLabel: pick(lang, 'المرجع الحراري / البروتيني', 'Nutritive / Thermal Ref.', 'Réf. calorique', 'Ref. nutricional', 'Nährwert-Ref.', '营养/热能参考'),
      fieldGuideTitle: pick(
        lang,
        'دليل الصيد المستدام، الراحة البيولوجية وحفظ الجودة:',
        'Sustainable Fishery, Biological Rest & Cold-Chain Guide:',
        'Guide de Pêche Durable, Repos Biologique & Chaîne du Froid :',
        'Guía de Pesca Sostenible, Veda Biológica y Cadena Fría:',
        'Leitfaden für nachhaltige Fischerei & Kühlkette:',
        '可持续捕捞、休渔期与冷链保鲜指南：'
      ),
      fieldGuideCycleLabel: pick(lang, 'فترة الراحة البيولوجية / الموسم:', 'Biological Rest & Season:', 'Repos biologique & saison :', 'Veda biológica y ciclo:', 'Schonzeit & Saison:', '休渔期与作业周期:'),
      fieldGuideOptimalTimeLabel: pick(lang, 'أفضل توقيت للإبحار أو السد:', 'Optimal Fishing Window:', 'Fenêtre de pêche optimale :', 'Ventana óptima de captura:', 'Optimales Fangfenster:', '最佳作业时段:'),
      fieldGuideYieldLabel: pick(lang, 'مقاس العيون والشباك القانونية:', 'Legal Mesh & Gear Spec:', 'Maillage réglementaire :', 'Luz de malla legal:', 'Gesetzl. Maschenweite:', '合规网目与渔具规范:'),
      fieldGuideSignsLabel: pick(lang, 'مؤشرات الطزاجة الفائقة والاستدامة:', 'Prime Freshness & Stock Signs:', 'Signes de fraîcheur & durabilité :', 'Indicadores de frescura y stock:', 'Frische- & Bestandszeichen:', '高鲜度与资源健康特征:'),
      fieldGuideAdviceLabel: pick(lang, 'إرشادات المضاعفة الربحية وجودة الإنزال:', 'Quality & Revenue Tips:', 'Conseils qualité et valeur :', 'Consejos de calidad y valor:', 'Qualitäts- & Ertragstipps:', '提质增效与冷链建议:'),
      safetyTitle: pick(
        lang,
        'تنبيه السلامة البحرية والقانونية واستدامة المصايد:',
        'Maritime Safety, Cold-Chain & Fishery Regulation Notice:',
        'Avis de Sécurité Maritime, Chaîne du Froid & Réglementation :',
        'Aviso de Seguridad Marítima, Frío y Normativa Pesquera:',
        'Hinweis zu Seesicherheit, Kühlkette & Fischereirecht:',
        '水上航行安全、冷链卫生与渔业法规提示：'
      ),
      safetyText: pick(
        lang,
        'الحسابات التبريدية استرشادية لحفظ الأسماك عند 0–2°م ومنع الهستامين والفساد. يُرجى متابعة نشرات الأحوال الجوية والرياح قبل الإبحار، والالتزام الصارم بمواسم الراحة البيولوجية والأحجام الدنيا القانونية للأسماك وفتحات الشباك لحماية المخزون السمكي.',
        'Cold-chain ice estimates target 0–2°C fish core temperatures to prevent histamine and spoilage. Always verify marine/lake wind warnings before departure, equip life-saving gear, and strictly respect official biological rest closures and minimum catch sizes.',
        'Ces estimations visent 0–2°C au cœur du poisson contre l\'altération et l\'histamine. Vérifiez la météo marine avant toute sortie et respectez strictement les fermetures biologiques et tailles minimales légales.',
        'Estos cálculos buscan mantener 0–2°C en la captura contra histamina y deterioro. Verifique el clima antes de zarpar y respete vedas biológicas y tallas mínimas.',
        'Die Eisberechnung zielt auf 0–2°C Kerntemperatur gegen Verderb. Vor Ausfahrt stets Wetter-/Windwarnungen prüfen und gesetzliche Schonzeiten sowie Mindestmaße einhalten.',
        '碎冰测算旨在维持鱼体中心0–2°C以防组胺与腐败。出海或下湖前请务必核查大风预警、配备救生设备，并严格遵守休渔期及最小网目、最小可捕规格法规。'
      ),
      batchTabDesktop: pick(lang, 'سجل المصيد والرحلات', 'Catch & Trip Log', 'Journal Marées & Captures', 'Registro Capturas', 'Fang- & Reiselog', '渔获与航次账本'),
      batchTabMobile: pick(lang, 'المصيد', 'Catch', 'Marées', 'Capturas', 'Fang', '渔获账'),
      batchPageTitle: pick(lang, 'سجل رحلات الصيد والإنزال والأرباح', 'Fishing Trips, Catch & Profit Logbook', 'Journal des Marées, Captures & Revenus', 'Libro de Capturas, Hielo y Rentabilidad', 'Fangreisen-, Eis- & Ertragslogbuch', '捕捞航次、冰耗与收益账本'),
      batchPageDesc: pick(
        lang,
        'سجّل كمية الإنزال اليومية، استهلاك الثلج والوقود، ونقطة التعادل وصافي الربح بدون إنترنت.',
        'Track daily landed catch, ice & fuel costs, spoilage loss, break-even & net profit offline.',
        'Suivez vos débarquements, coûts glace/carburant, pertes et bénéfice net hors ligne.',
        'Controle capturas diarias, costos de hielo/combustible, mermas y ganancia sin conexión.',
        'Tägliche Anlandungen, Eis-/Treibstoffkosten, Verluste & Gewinn offline verfolgen.',
        '离线记录每日上岸渔获、用冰用油成本、损耗与航次净利润。'
      ),
      batchDailyMaterialLabel: pick(lang, 'استهلاك الثلج والوقود (كجم/لتر)', 'Daily Ice & Fuel Used', 'Glace & Carburant/jour', 'Hielo y combustible', 'Eis & Treibstoff', '每日冰与油消耗'),
      batchLossLabel: pick(lang, 'الفاقد / التالف (كجم)', 'Spoiled / Rejected Catch', 'Pertes / Rebuts', 'Descarte / Merma', 'Verderb / Rückwurf', '腐败/弃获损耗'),
      batchUnitCostLabel: pick(lang, 'تكلفة الثلج والوقود/كجم صيد', 'Trip Cost per kg Catch', 'Coût / kg pêché', 'Costo / kg captura', 'Kosten / kg Fang', '每公斤渔获成本'),
      batchCreateTitle: pick(lang, 'تسجيل رحلة صيد / موسم جديد', 'Start New Fishing Trip Log', 'Nouvelle marée / campagne', 'Nuevo registro de faena', 'Neue Fangreise anlegen', '新建捕捞航次记录'),
      batchNamePlaceholder: pick(lang, 'اسم القارب أو السد أو الرحلة', 'Vessel, Dam or Trip Name', 'Nom du navire ou barrage', 'Nombre de barco o embalse', 'Schiffs- oder Gewässername', '渔船、水库或航次名称'),
    };
  }

  if (domain === 'offgrid') {
    return {
      domain,
      isFeed,
      isAnimal,
      workspaceSubtitle: pick(
        lang,
        'الحاسبة الهندسية (المنظومة 0 كهرباء والمنظومة Z) والنتائج والكورس التدريبي',
        'Zero-electricity engineering calculator, outputs & training course',
        'Calculateur ingénierie 0 électricité, résultats & cours',
        'Calculadora de ingeniería 0 electricidad, resultados y curso',
        '0-Strom-Technik-Rechner, Ergebnisse & Fachkurs',
        '零电力工程计算器、参数结果与内置课程'
      ),
      step2Desc: pick(
        lang,
        'أدخل المعطيات التشغيلية والأبعاد لحساب القدرة والأداء بدقة',
        'Enter system flow, volume or dimensions to compute engineering output',
        'Saisissez les paramètres techniques pour dimensionner le système',
        'Ingrese los parámetros operativos para calcular el rendimiento',
        'Betriebsdaten und Abmessungen für präzise Systemauslegung eingeben',
        '输入设备运行参数与尺寸以精确核算工程产能'
      ),
      methodSelectorLabel: pick(
        lang,
        'اختر منظومة التشغيل والتصميم الهندسي',
        'Select Engineering System & Operating Method',
        'Choisir le système et le mode opératoire',
        'Seleccione el sistema y método operativo',
        'Technisches System & Betriebsart wählen',
        '选择工程运行方案与技术配置'
      ),
      methodCountSuffix: pick(lang, 'خيارات هندسية', 'systems', 'systèmes', 'sistemas', 'Systeme', '个方案'),
      advancedOptionsLabel: pick(
        lang,
        'خيارات هندسية متقدمة (معامل الأداء وتكلفة التشغيل/الخامة)',
        'Advanced Engineering Options (Efficiency Factor & Unit Cost)',
        'Options avancées (Facteur de rendement & coût unitaire)',
        'Opciones avanzadas (Factor de rendimiento y costo unitario)',
        'Erweiterte Optionen (Wirkungsfaktor & Betriebskosten)',
        '高级工程选项（性能系数与单位成本）'
      ),
      customFactorToggle: pick(
        lang,
        'تخصيص معامل المردود / التحويل يدوياً',
        'Manually override system factor',
        'Ajuster le facteur de conversion manuellement',
        'Ajustar manualmente el factor del sistema',
        'Systemfaktor manuell anpassen',
        '手动自定义系统转换系数'
      ),
      costLabel: pick(
        lang,
        'تكلفة الوحدة أو المادة الخام لحساب الكلفة التقديرية',
        'Operating / material cost per unit for budget projection',
        'Coût unitaire d\'exploitation ou matière première',
        'Costo operativo o de materia prima por unidad',
        'Betriebs- oder Rohstoffkosten pro Einheit',
        '单位运行或原料成本估算'
      ),
      calculateBtn: pick(
        lang,
        'احسب القدرة الهندسية وخطة التشغيل',
        'Calculate Engineering Output & Operation Plan',
        'Calculer le rendement et le plan d\'opération',
        'Calcular rendimiento y plan operativo',
        'Systemleistung & Betriebsplan berechnen',
        '计算工程产能与运行方案'
      ),
      resultsCardTitle: pick(
        lang,
        'النتائج والمخرجات الهندسية المحسوبة',
        'Calculated Engineering Performance',
        'Performance Technique Calculée',
        'Rendimiento Técnico Calculado',
        'Berechnete Systemleistung',
        '工程运行参数与产能计算结果'
      ),
      resultsHeroTitle: pick(
        lang,
        'الإنتاج / المخرج الهندسي المحسوب',
        'Calculated Daily Output / Capacity',
        'Production / Capacité Calculée',
        'Capacidad / Producción Calculada',
        'Berechnete Tagesleistung',
        '核算工程日输出/处理量'
      ),
      economicValuationTitle: pick(
        lang,
        'التقدير الاقتصادي للتشغيل / المواد:',
        'Estimated Operating / Material Budget:',
        'Estimation économique d\'exploitation :',
        'Estimación económica operativa:',
        'Geschätzte Betriebskosten:',
        '运行及物料成本估算：'
      ),
      scheduleTitle: pick(
        lang,
        'برنامج التشغيل والمراحل اليومية',
        'Daily Operation & Monitoring Schedule',
        'Programme d\'exploitation et de contrôle',
        'Programa diario de operación y control',
        'Täglicher Betriebs- & Kontrollplan',
        '每日运行与巡检时间表'
      ),
      scheduleStepsUnit: pick(lang, 'مراحل تشغيل يومية', 'daily steps', 'étapes/jour', 'etapas/día', 'Schritte/Tag', '每日阶段'),
      schedulePerStepLabel: pick(lang, 'معدل كل مرحلة:', 'Per phase:', 'Par étape :', 'Por etapa:', 'Pro Phase:', '单阶段输出:'),
      methodCardTitle: pick(
        lang,
        'مواصفات النظام الهندسي المعتمد',
        'Selected Engineering Method Specs',
        'Spécifications du Système Choisi',
        'Especificaciones del Sistema',
        'Gewählte Systemkonfiguration',
        '所选工程技术方案说明'
      ),
      factorLabel: pick(lang, 'معامل الأداء', 'System Factor', 'Indice syst.', 'Factor sist.', 'Systemfaktor', '系统系数'),
      efficiencyLabel: pick(lang, 'كفاءة المنظومة', 'System Efficiency', 'Rendement syst.', 'Eficiencia', 'Wirkungsgrad', '系统效率'),
      batchInputMetricLabel: pick(lang, 'سعة / مدخلات التشغيل', 'Input Capacity', 'Capacité entrée', 'Capacidad entrada', 'Eingangskapazität', '系统输入参数'),
      thermalEnergyMetricLabel: pick(lang, 'الطاقة الحرارية / المرجعية', 'Thermal / Energy Rating', 'Énergie thermique', 'Energía térmica', 'Thermische Leistung', '热量/能量指标'),
      fieldGuideTitle: pick(
        lang,
        'دليل التشغيل والتركيب الميداني:',
        'Field Installation & Operating Guide:',
        'Guide de montage et d\'exploitation :',
        'Guía de montaje y operación:',
        'Installations- & Betriebsleitfaden:',
        '现场安装与运行指南：'
      ),
      fieldGuideCycleLabel: pick(lang, 'مبدأ ودورة التشغيل:', 'Operating Cycle:', 'Cycle de fonctionnement :', 'Ciclo operativo:', 'Betriebszyklus:', '运行循环:'),
      fieldGuideOptimalTimeLabel: pick(lang, 'الشرط والتوقيت الهندسي الأمثل:', 'Optimal Operating Condition:', 'Condition optimale :', 'Condición óptima:', 'Optimale Bedingung:', '最佳运行条件:'),
      fieldGuideYieldLabel: pick(lang, 'متطلبات التركيب والعزل:', 'Setup & Build Rules:', 'Règles de montage :', 'Reglas de montaje:', 'Aufbauhinweise:', '安装与构造要点:'),
      fieldGuideSignsLabel: pick(lang, 'علامات الأداء السليم:', 'Healthy Operation Signs:', 'Signes de bon fonctionnement :', 'Indicadores óptimos:', 'Betriebskennzeichen:', '正常运行指标:'),
      fieldGuideAdviceLabel: pick(lang, 'إرشادات الضبط والصيانة:', 'Maintenance & Tuning Tips:', 'Conseils techniques :', 'Consejos técnicos:', 'Wartungstipps:', '调试与维护建议:'),
      safetyTitle: pick(
        lang,
        'تنبيه السلامة الهندسية ومعايرة التشغيل:',
        'Engineering Safety & Calibration Notice:',
        'Avis de sécurité technique et calibrage :',
        'Aviso de seguridad técnica y calibración:',
        'Technischer Sicherheits- & Kalibrierhinweis:',
        '工程安全与参数校准提示：'
      ),
      safetyText: pick(
        lang,
        'الحسابات المعروضة استرشادية للتصميم الأولي للمنظومة 0 كهرباء والمنظومة Z. احرص دائماً على التحقق الميداني من ضغط الهواء وتجفيف الرطوبة وصمامات الأمان وتثبيت الأنابيب والمحابس وفق معايير السلامة المهنية.',
        'All calculated values serve as technical sizing guidance for off-grid and System Z equipment. Always verify field water flow, pipe pressure ratings, compressed-air moisture traps, and safety relief valves during installation.',
        'Ces calculs servent de base technique. Vérifiez toujours sur site le débit d\'eau, la tenue en pression des conduites, le séchage de l\'air comprimé et les soupapes de sécurité.',
        'Estos cálculos son una guía técnica de dimensionamiento. Verifique siempre en campo el caudal, la presión de tuberías, el secado de aire y las válvulas de seguridad.',
        'Alle Werte dienen als technische Auslegungsrichtlinie. Prüfen Sie vor Ort stets Wasserdurchfluss, Rohrdrücke, Drucklufttrocknung und Sicherheitsventile.',
        '以上数值仅供零电力与Z 系统设备设计参考。现场安装请务必核实水流、管道耐压等级、压缩空气干燥过滤及安全泄压阀配置。'
      ),
      batchTabDesktop: pick(lang, 'دفتر التشغيل والأرباح', 'Operations Log', 'Suivi & Profits', 'Registro Técnico', 'Betriebslogbuch', '运行与收益账本'),
      batchTabMobile: pick(lang, 'التشغيل', 'Ops Log', 'Suivi', 'Registro', 'Log', '运行账'),
      batchPageTitle: pick(lang, 'دفتر التشغيل والإنتاج والأرباح', 'Operations, Output & Profit Logbook', 'Journal d\'exploitation et rentabilité', 'Libro de operación y ganancias', 'Betriebs- & Ertragslogbuch', '生产运行与盈亏账本'),
      batchPageDesc: pick(
        lang,
        'سجّل الكميات المعالجة أو المنتجة يومياً وتكاليف المواد والأرباح الصافية بدون إنترنت.',
        'Track daily processed volume, operating costs, break-even & net profit offline.',
        'Suivez votre production réelle, coûts matières et bénéfice net hors ligne.',
        'Registre su producción diaria, costos operativos y ganancia neta sin conexión.',
        'Tägliche Produktionsmengen, Betriebskosten & Nettogewinn offline verfolgen.',
        '离线记录每日运行产出、物料成本、盈亏平衡点与净利润。'
      ),
      batchDailyMaterialLabel: pick(lang, 'المدخلات اليومية (كجم/وحدة)', 'Daily Input Processed', 'Entrée traitée/jour', 'Entrada procesada/día', 'Tageseinsatz', '日处理投入量'),
      batchLossLabel: pick(lang, 'الفاقد / التوقف', 'Reject / Downtime', 'Pertes / Rebuts', 'Mermas / Paro', 'Verlust / Ausfall', '损耗/停机'),
      batchUnitCostLabel: pick(lang, 'تكلفة التشغيل/الوحدة', 'Cost per Unit', 'Coût / unité', 'Costo / unidad', 'Kosten / Einheit', '单位成本'),
      batchCreateTitle: pick(lang, 'تسجيل مشروع / دفعة تشغيل جديدة', 'Start New Operating Log', 'Nouveau cycle d\'exploitation', 'Nuevo ciclo operativo', 'Neuen Betriebszyklus starten', '新建运行记录批次'),
      batchNamePlaceholder: pick(lang, 'اسم المنظومة أو الوحدة', 'System / Unit Name', 'Nom du système', 'Nombre del sistema', 'Anlagenname', '设备或项目名称'),
    };
  }

  if (domain === 'agro') {
    return {
      domain,
      isFeed,
      isAnimal,
      workspaceSubtitle: pick(
        lang,
        'حاسبة الإنتاج والتحويل والمردود والكورس التدريبي داخل نفس الأيقونة',
        'Production yield calculator, process steps & training course',
        'Calculateur de transformation, étapes & cours intégré',
        'Calculadora de producción, proceso y curso integrado',
        'Produktions- & Ausbeute-Rechner mit integriertem Fachkurs',
        '农副产品加工计算器、工艺流程与配套课程'
      ),
      step2Desc: pick(
        lang,
        'أدخل كمية المادة الخام وظروف التصنيع لحساب المردود الصافي بدقة',
        'Enter raw batch quantity and process conditions to calculate net output',
        'Saisissez la quantité de matière première et les conditions de procédé',
        'Ingrese la cantidad de materia prima y las condiciones del proceso',
        'Rohstoffmenge und Prozessbedingungen für genaue Ausbeute eingeben',
        '输入原料批次重量与加工参数以精确计算净产量'
      ),
      methodSelectorLabel: pick(
        lang,
        'اختر طريقة الإنتاج والتركيبة الفنية',
        'Select Production Method & Formula',
        'Choisir le procédé et la formule technique',
        'Seleccione el método y fórmula de producción',
        'Produktionsmethode & Verfahren wählen',
        '选择生产工艺与加工配方'
      ),
      methodCountSuffix: pick(lang, 'طرق متوفرة', 'methods', 'procédés', 'métodos', 'Verfahren', '种工艺'),
      advancedOptionsLabel: pick(
        lang,
        'خيارات متقدمة (تخصيص معامل المردود وسعر المادة الخام)',
        'Advanced Options (Custom Yield Ratio & Raw Material Cost)',
        'Options avancées (Rendement personnalisé & prix matière)',
        'Opciones avanzadas (Rendimiento manual y precio materia)',
        'Erweiterte Optionen (Ausbeute-Faktor & Rohstoffpreis)',
        '高级选项（自定义产出率与原料单价）'
      ),
      customFactorToggle: pick(
        lang,
        'تخصيص معامل الاستخلاص / المردود يدوياً',
        'Manually specify extraction / yield factor',
        'Spécifier manuellement le facteur de rendement',
        'Especificar manualmente el factor de rendimiento',
        'Ausbeute-/Extraktionsfaktor manuell vorgeben',
        '手动自定义提取率/产出系数'
      ),
      costLabel: pick(
        lang,
        'سعر كجم المادة الخام الأولية لحساب الكلفة',
        'Raw material cost per kg for batch budgeting',
        'Prix du kg de matière première brute',
        'Precio por kg de materia prima',
        'Rohstoffpreis pro kg für Kostenberechnung',
        '原料采购单价（每公斤）用于成本核算'
      ),
      calculateBtn: pick(
        lang,
        'احسب صافي الإنتاج وخطة العمل',
        'Calculate Net Production & Process Plan',
        'Calculer la production nette et le planning',
        'Calcular producción neta y plan de trabajo',
        'Netto-Produktion & Arbeitsplan berechnen',
        '计算净产量与加工工序方案'
      ),
      resultsCardTitle: pick(
        lang,
        'المخرجات والإنتاج المحسوب',
        'Calculated Production Output',
        'Production Calculée',
        'Producción Calculada',
        'Berechnete Produktionsmenge',
        '成品产量与加工核算结果'
      ),
      resultsHeroTitle: pick(
        lang,
        'صافي الإنتاج / المخرج المحسوب',
        'Calculated Net Production Yield',
        'Rendement Net Calculé',
        'Producción Neta Calculada',
        'Berechneter Netto-Ertrag',
        '核算成品净产出量'
      ),
      economicValuationTitle: pick(
        lang,
        'التقدير المالي للمواد الخام:',
        'Estimated Raw Material Cost:',
        'Coût estimé des matières premières :',
        'Costo estimado de materias primas:',
        'Geschätzte Rohstoffkosten:',
        '原料成本预算估算：'
      ),
      scheduleTitle: pick(
        lang,
        'جدول ومراحل التحضير والتشغيل',
        'Daily Processing & Production Stages',
        'Étapes et planning de fabrication',
        'Etapas y horario de producción',
        'Tägliche Produktions- & Prozessphasen',
        '每日加工与工艺阶段安排'
      ),
      scheduleStepsUnit: pick(lang, 'مراحل إنتاجية', 'process stages', 'étapes/cycle', 'etapas/ciclo', 'Prozessschritte', '个工艺阶段'),
      schedulePerStepLabel: pick(lang, 'حصة المرحلة:', 'Per stage:', 'Par étape :', 'Por etapa:', 'Pro Phase:', '单阶段处理量:'),
      methodCardTitle: pick(
        lang,
        'تفاصيل طريقة التصنيع المختارة',
        'Selected Production Method Details',
        'Détails du Procédé Sélectionné',
        'Detalles del Método Seleccionado',
        'Details des gewählten Verfahrens',
        '所选加工工艺详情'
      ),
      factorLabel: pick(lang, 'معامل التحويل', 'Process Ratio', 'Ratio procédé', 'Factor proceso', 'Prozessfaktor', '加工比/系数'),
      efficiencyLabel: pick(lang, 'معدل الاستخلاص', 'Yield Rate', 'Taux de rendement', 'Rendimiento', 'Ausbeuterate', '成品得率'),
      batchInputMetricLabel: pick(lang, 'وزن الدفعة الأولية', 'Raw Batch Input', 'Matière brute', 'Lote inicial', 'Rohstoffmenge', '原料投入量'),
      thermalEnergyMetricLabel: pick(lang, 'الطاقة الحرارية / التقديرية', 'Thermal / Calorific Value', 'Valeur énergétique', 'Valor energético', 'Brennwert / Energie', '热值/能量'),
      fieldGuideTitle: pick(
        lang,
        'دليل التصنيع وضبط الجودة الميداني:',
        'Field Processing & Quality Control Guide:',
        'Guide pratique de fabrication et qualité :',
        'Guía práctica de proceso y calidad:',
        'Praxis-Leitfaden für Produktion & Qualität:',
        '现场生产与品控指南：'
      ),
      fieldGuideCycleLabel: pick(lang, 'دورة ومدة التحضير:', 'Process Cycle:', 'Cycle de fabrication :', 'Ciclo de proceso:', 'Prozesszyklus:', '工艺周期:'),
      fieldGuideOptimalTimeLabel: pick(lang, 'التوقيت والشروط المثالية:', 'Optimal Timing & Conditions:', 'Conditions optimales :', 'Condiciones óptimas:', 'Optimale Bedingungen:', '最佳工艺条件:'),
      fieldGuideYieldLabel: pick(lang, 'المردود والنضج المطلوب:', 'Target Cure & Yield:', 'Maturation & rendement :', 'Curado y rendimiento:', 'Reifung & Ausbeute:', '成品成熟与收益要点:'),
      fieldGuideSignsLabel: pick(lang, 'علامات نجاح الإنتاج والجودة:', 'Quality & Readiness Signs:', 'Signes de réussite :', 'Indicadores de calidad:', 'Qualitätsmerkmale:', '成熟与良品特征:'),
      fieldGuideAdviceLabel: pick(lang, 'نصائح تقنية لتعظيم الربح:', 'Technical Optimization Tips:', 'Conseils d\'optimisation :', 'Consejos técnicos:', 'Optimierungstipps:', '提质增效建议:'),
      safetyTitle: pick(
        lang,
        'تنبيه السلامة المهنية ومعايير الجودة:',
        'Industrial Hygiene & Safety Notice:',
        'Avis d\'hygiène et de sécurité technique :',
        'Aviso de higiene y seguridad técnica:',
        'Hinweis zu Betriebssicherheit & Hygiene:',
        '安全生产与品质控制提示：'
      ),
      safetyText: pick(
        lang,
        'الحسابات ومعدلات الاستخلاص المعروضة مبنية على المتوسطات المخبرية والصناعية. يُرجى الالتزام بشروط التهوية (خاصة أفران الفحم والخميرة والغاز الحيوي)، والنظافة الغذائية، واستخدام معدات الوقاية الحرارية والكيميائية المناسبة.',
        'Production yields and formulas follow standard laboratory & industrial benchmarks. Always enforce proper kiln/digester ventilation (carbon monoxide & gas safety), food-grade sanitation, and protective equipment for heat, lye, or dust.',
        'Ces rendements reposent sur des références industrielles. Respectez strictement la ventilation des fours/digesteurs, l\'hygiène alimentaire et les équipements de protection.',
        'Los rendimientos mostrados siguen estándares industriales. Respete siempre la ventilación en hornos/biodigestores, higiene alimentaria y equipo de protección.',
        'Alle Ausbeutewerte basieren auf Labor- und Praxisrichtwerten. Beachten Sie stets ausreichende Belüftung (Öfen/Biogas), Lebensmittelhygiene und persönliche Schutzausrüstung.',
        '以上产出与配方均基于行业标准核算。生产过程中请务必确保窑炉/发酵罐良好通风、严格执行食品与卫生规范，并佩戴必要的防护装备。'
      ),
      batchTabDesktop: pick(lang, 'دفتر الإنتاج والأرباح', 'Production Log', 'Suivi Production', 'Registro Lotes', 'Produktionslog', '生产与收益账本'),
      batchTabMobile: pick(lang, 'الإنتاج', 'Batch', 'Suivi', 'Lote', 'Produktion', '生产账'),
      batchPageTitle: pick(lang, 'دفتر الإنتاج والتكاليف والأرباح', 'Production Batch & Profit Logbook', 'Journal de Production & Bénéfices', 'Libro de Producción y Rentabilidad', 'Produktions- & Ertragslogbuch', '生产批次成本与利润账本'),
      batchPageDesc: pick(
        lang,
        'تابع الكميات المصنّعة يومياً، تكلفة المواد الخام، نقطة التعادل، والربح الصافي بدون إنترنت.',
        'Track daily processed output, raw material costs, break-even & net profit offline.',
        'Suivez la quantité transformée, les coûts matières, le seuil et le bénéfice net hors ligne.',
        'Controle el volumen procesado, costos de materia prima y ganancia neta sin conexión.',
        'Verarbeitete Mengen, Rohstoffkosten, Break-Even & Nettogewinn offline verfolgen.',
        '离线追踪每日成品产出、原料消耗、保本点与净利润。'
      ),
      batchDailyMaterialLabel: pick(lang, 'كمية الخامة المستهلكة (كجم)', 'Raw Material Used (kg)', 'Matière utilisée (kg)', 'Materia prima usada (kg)', 'Rohstoffeinsatz (kg)', '消耗原料量 (kg)'),
      batchLossLabel: pick(lang, 'الفاقد / التالف', 'Waste / Spoilage', 'Pertes / Rebut', 'Merma / Descarte', 'Ausschuss / Verlust', '损耗/废品'),
      batchUnitCostLabel: pick(lang, 'تكلفة الخامات/كجم', 'Material Cost/kg', 'Coût matière/kg', 'Costo materia/kg', 'Rohstoffpreis/kg', '原料单价/kg'),
      batchCreateTitle: pick(lang, 'بيانات بدء دفعة الإنتاج الجديدة', 'Start New Production Batch', 'Nouveau lot de fabrication', 'Nuevo lote de producción', 'Neue Produktionscharge starten', '新建生产批次'),
      batchNamePlaceholder: pick(lang, 'اسم الدفعة / الورشة / المنتج', 'Batch / Workshop Name', 'Nom du lot / atelier', 'Nombre del lote / taller', 'Chargen-/Werkstattname', '生产批次/车间名称'),
    };
  }

  if (domain === 'hatchery') {
    return {
      domain,
      isFeed,
      isAnimal,
      workspaceSubtitle: pick(
        lang,
        'حاسبة التفقيس والحضانة والكورس التدريبي داخل نفس الأيقونة',
        'Hatchery incubation calculator, turnings & training course',
        'Calculateur d\'écloserie, suivi & cours intégré',
        'Calculadora de incubación, resultados y curso integrado',
        'Brüterei-Rechner, Schlupfplan & Fachkurs',
        '孵化场计算器、翻蛋温控与配套课程'
      ),
      step2Desc: pick(
        lang,
        'أدخل عدد البيض ويوم التحضين لحساب حرارة التفقيس والمخرجات',
        'Enter egg count, day of incubation and temperature for hatchery metrics',
        'Saisissez le nombre d\'œufs, le jour et la température d\'incubation',
        'Ingrese cantidad de huevos, día y temperatura de incubación',
        'Eieranzahl, Bruttag und Temperatur eingeben',
        '输入入孵蛋数、孵化天数与温度参数'
      ),
      methodSelectorLabel: pick(
        lang,
        'اختر نوع البيض / برنامج التفقيس',
        'Select Egg Species & Incubation Program',
        'Choisir le programme d\'incubation',
        'Seleccione el programa de incubación',
        'Brutprogramm & Geflügelart wählen',
        '选择种蛋品种与孵化程序'
      ),
      methodCountSuffix: pick(lang, 'برامج تفقيس', 'programs', 'programmes', 'programas', 'Programme', '个程序'),
      advancedOptionsLabel: pick(
        lang,
        'خيارات متقدمة (نسبة الفقس المتوقعة وسعر البيضة)',
        'Advanced Options (Expected Hatchability & Egg Cost)',
        'Options avancées (Taux d\'éclosion & coût de l\'œuf)',
        'Opciones avanzadas (Tasa de eclosión y costo por huevo)',
        'Erweiterte Optionen (Schlupfrate & Eierkosten)',
        '高级选项（孵化率系数与单枚种蛋成本）'
      ),
      customFactorToggle: pick(
        lang,
        'تخصيص معامل المردود / الفقس يدوياً',
        'Manually override hatch ratio',
        'Ajuster le ratio d\'éclosion manuellement',
        'Ajustar manualmente el factor de eclosión',
        'Schlupffaktor manuell anpassen',
        '手动自定义孵化系数'
      ),
      costLabel: pick(
        lang,
        'تكلفة البيضة المخصبة لحساب كلفة الدفعة',
        'Fertile egg cost per unit for budget projection',
        'Coût par œuf fécondé',
        'Costo por huevo fértil',
        'Kosten pro Brutei',
        '单枚受精蛋成本估算'
      ),
      calculateBtn: pick(
        lang,
        'احسب الكتاكيت الناتجة وجدول التقليب',
        'Calculate Expected Hatch & Turning Schedule',
        'Calculer l\'éclosion et le retournement',
        'Calcular nacimientos y programa de volteo',
        'Schlupf & Wendeplan berechnen',
        '计算预期出雏数与翻蛋温控方案'
      ),
      resultsCardTitle: pick(
        lang,
        'مخرجات التفقيس والحضانة المحسوبة',
        'Calculated Hatchery Output',
        'Résultats d\'Écloserie Calculés',
        'Resultados de Incubación Calculados',
        'Berechnete Schlupfleistung',
        '孵化场产出与温湿控制结果'
      ),
      resultsHeroTitle: pick(
        lang,
        'الإنتاج / المخرج المحسوب للدفعة',
        'Expected Hatch / Daily Batch Output',
        'Éclosion / Sortie Calculée',
        'Producción / Eclosión Calculada',
        'Erwarteter Schlupf / Leistung',
        '核算批次预期出雏/产出'
      ),
      economicValuationTitle: pick(
        lang,
        'التقدير الاقتصادي لتكلفة البيض والتشغيل:',
        'Estimated Hatchery & Egg Cost:',
        'Coût estimé de l\'écloserie :',
        'Costo estimado de incubación:',
        'Geschätzte Brutkosten:',
        '种蛋与孵化运行成本估算：'
      ),
      scheduleTitle: pick(
        lang,
        'جدول التقليب والفحص الضوئي والرطوبة',
        'Daily Turning, Candling & Humidity Schedule',
        'Calendrier de retournement, mirage et humidité',
        'Horario diario de volteo, ovoscopia y humedad',
        'Täglicher Wende-, Schier- & Feuchteplan',
        '每日翻蛋、照蛋与温湿度控制表'
      ),
      scheduleStepsUnit: pick(lang, 'دورات مراقبة يومية', 'daily checks', 'contrôles/jour', 'controles/día', 'Checks/Tag', '每日检查'),
      schedulePerStepLabel: pick(lang, 'وزن الكتلة:', 'Batch mass:', 'Masse lot :', 'Masa lote:', 'Chargenmasse:', '批次参考值:'),
      methodCardTitle: pick(
        lang,
        'مواصفات برنامج التفقيس المعتمد',
        'Selected Incubation Program Details',
        'Programme d\'Incubation Choisi',
        'Programa de Incubación Seleccionado',
        'Gewähltes Brutprogramm',
        '所选孵化方案参数'
      ),
      factorLabel: pick(lang, 'معامل الحساب', 'Hatch Factor', 'Facteur', 'Factor', 'Brutfaktor', '孵化系数'),
      efficiencyLabel: pick(lang, 'نسبة الكفاءة/الفقس', 'Hatch Efficiency', 'Efficacité', 'Eficiencia', 'Effizienz', '孵化效率'),
      batchInputMetricLabel: pick(lang, 'البيض الموضوع', 'Eggs Set', 'Œufs incubés', 'Huevos cargados', 'Eingelegte Eier', '入孵蛋数'),
      thermalEnergyMetricLabel: pick(lang, 'الحمل الحراري / الطاقة', 'Thermal Load', 'Charge thermique', 'Carga térmica', 'Wärmelast', '热负荷'),
      fieldGuideTitle: pick(
        lang,
        'دليل التفقيس وضبط الرطوبة:',
        'Incubation & Hatcher Guide:',
        'Guide d\'incubation et d\'éclosion :',
        'Guía de incubación y nacimiento:',
        'Brut- & Schlupfleitfaden:',
        '孵化与出雏管理指南：'
      ),
      fieldGuideCycleLabel: pick(lang, 'مدة الدورة:', 'Incubation Span:', 'Durée du cycle :', 'Duración ciclo:', 'Brutdauer:', '孵化周期:'),
      fieldGuideOptimalTimeLabel: pick(lang, 'فحص الخصوبة والتوقيت:', 'Candling & Transfer Time:', 'Mirage et transfert :', 'Ovoscopia y transferencia:', 'Schieren & Umlegen:', '照蛋与落盘时机:'),
      fieldGuideYieldLabel: pick(lang, 'الحرارة والرطوبة القياسية:', 'Temp & Humidity Spec:', 'Température & humidité :', 'Temperatura y humedad:', 'Temp. & Luftfeuchte:', '温湿度标准:'),
      fieldGuideSignsLabel: pick(lang, 'علامات الجنين السليم والنقر:', 'Healthy Embryo & Pipping Signs:', 'Signes embryon sain :', 'Signos de embrión sano:', 'Embryo- & Schlupfzeichen:', '胚胎发育与啄壳征兆:'),
      fieldGuideAdviceLabel: pick(lang, 'نصائح رفع نسبة الفقس:', 'Hatchability Optimization:', 'Conseils d\'éclosion :', 'Consejos de eclosión:', 'Schlupf-Tipps:', '提高出雏率建议:'),
      safetyTitle: pick(
        lang,
        'تنبيه التطهير والأمن الحيوي للمفقس:',
        'Hatchery Biosecurity & Sanitation Notice:',
        'Avis de biosécurité du couvoir :',
        'Aviso de bioseguridad en incubadora:',
        'Hygiene- & Biosicherheitshinweis:',
        '孵化场生物安全与消毒提示：'
      ),
      safetyText: pick(
        lang,
        'يُرجى تطهير الفقاسات والبيض المخصب ومعايرة الحساسات بميزان حرارة طبي/رقمي دقيق قبل كل دورة، ومراجعة الطبيب البيطري لبرامج تحصين الكتاكيت فور الفقس.',
        'Sanitize setters and hatchers thoroughly between batches, verify temperature/humidity sensors against calibrated thermometers, and follow veterinary vaccination schedules for day-old chicks.',
        'Désinfectez soigneusement les incubateurs, vérifiez les capteurs avec un thermomètre étalonné et suivez les protocoles vétérinaires dès l\'éclosion.',
        'Desinfecte las incubadoras entre lotes, calibre los sensores y consulte al veterinario para la vacunación de pollitos recién nacidos.',
        'Brüter gründlich desinfizieren, Sensoren kalibrieren und Impfpläne für Eintagsküken tierärztlich abstimmen.',
        '每批入孵前请彻底消毒孵化器并校准温湿度探头，出雏后请遵照兽医免疫程序及时接种。'
      ),
      batchTabDesktop: pick(lang, 'دفتر التفقيس والأرباح', 'Hatchery Log', 'Journal Écloserie', 'Registro Incubación', 'Brutlogbuch', '孵化与收益账本'),
      batchTabMobile: pick(lang, 'التفقيس', 'Hatch', 'Écloserie', 'Lote', 'Brut', '孵化账'),
      batchPageTitle: pick(lang, 'دفتر دفعات التفقيس والأرباح', 'Hatchery Batch & Profit Logbook', 'Journal des Lots d\'Écloserie', 'Registro de Lotes de Incubación', 'Brut- & Ertragslogbuch', '孵化批次成本与利润账本'),
      batchPageDesc: pick(
        lang,
        'تابع دفعات البيض المخصب، نسبة الفقس، الفاقد، ونقطة التعادل بدون إنترنت.',
        'Track fertile egg batches, hatchability losses, break-even & net profit offline.',
        'Suivez vos lots d\'œufs, pertes, seuil de rentabilité et bénéfice net hors ligne.',
        'Controle lotes de huevos, pérdidas, punto de equilibrio y ganancia sin conexión.',
        'Brutei-Chargen, Schlupfverluste, Break-Even & Gewinn offline verfolgen.',
        '离线记录入孵蛋数、死胚淘汰、保本点与净利润。'
      ),
      batchDailyMaterialLabel: pick(lang, 'تكاليف الطاقة/الدفعة اليومية', 'Daily Batch Inputs', 'Intrants journaliers', 'Insumos diarios', 'Täglicher Einsatz', '每日投入成本'),
      batchLossLabel: pick(lang, 'بيض فاسد / غير مخصب', 'Clear / Dead Eggs', 'Œufs clairs / perdus', 'Huevos infértiles', 'Unbefruchtete Eier', '无精/死胚蛋'),
      batchUnitCostLabel: pick(lang, 'تكلفة البيضة/الوحدة', 'Cost per Egg/Unit', 'Coût / œuf', 'Costo / huevo', 'Kosten / Ei', '单枚成本'),
      batchCreateTitle: pick(lang, 'بيانات بدء دفعة التفقيس الجديدة', 'Start New Hatchery Batch', 'Nouveau lot d\'incubation', 'Nuevo lote de incubación', 'Neue Brutcharge starten', '新建孵化批次'),
      batchNamePlaceholder: pick(lang, 'اسم الدفعة أو الفقاسة', 'Batch / Incubator Name', 'Nom du lot / couveuse', 'Nombre del lote / incubadora', 'Brüter-/Chargenname', '孵化器或批次名称'),
    };
  }

  if (domain === 'crops') {
    return {
      domain,
      isFeed,
      isAnimal,
      workspaceSubtitle: pick(
        lang,
        'حاسبة الزراعة والتغذية البيولوجية والكورس التدريبي داخل نفس الأيقونة',
        'Crop nutrition, substrate & bio-system calculator and course',
        'Calculateur agricole, substrats, résultats et cours intégré',
        'Calculadora agrícola, sustratos y curso integrado',
        'Anbau-, Substrat- & Ertragsrechner mit Fachkurs',
        '种植栽培、基质营养计算与配套课程'
      ),
      step2Desc: pick(
        lang,
        'أدخل المساحة أو الكتلة والعدد لاحتساب الاحتياج والمردود بدقة',
        'Enter biomass, area or hive/bed count to calculate exact daily inputs & yield',
        'Saisissez la biomasse, surface ou effectif pour le calcul précis',
        'Ingrese biomasa, área o cantidad para calcular necesidades exactas',
        'Biomasse, Fläche oder Anzahl für präzise Berechnung eingeben',
        '输入种植面积/基质重量与数量以精准核算投入与产出'
      ),
      methodSelectorLabel: pick(
        lang,
        'اختر البرنامج والتركيبة المعتمدة',
        'Select Cultivation / Nutrition Program',
        'Choisir le programme de culture / substrat',
        'Seleccione el programa de cultivo o nutrición',
        'Anbau- oder Nährstoffprogramm wählen',
        '选择栽培配方与营养方案'
      ),
      methodCountSuffix: pick(lang, 'برامج متوفرة', 'programs', 'programmes', 'programas', 'Programme', '个方案'),
      advancedOptionsLabel: pick(
        lang,
        'خيارات متقدمة (معامل المردود المخصص وسعر الركيزة/التسميد)',
        'Advanced Options (Custom Ratio & Substrate/Nutrient Cost)',
        'Options avancées (Facteur & prix du substrat/engrais)',
        'Opciones avanzadas (Factor y precio de sustrato)',
        'Erweiterte Optionen (Faktor & Substratkosten)',
        '高级选项（自定义产出系数与基质成本）'
      ),
      customFactorToggle: pick(
        lang,
        'تخصيص معامل التحويل / المردود يدوياً',
        'Manually specify conversion / yield ratio',
        'Spécifier manuellement le ratio de rendement',
        'Especificar manualmente el factor de rendimiento',
        'Umsetzungsfaktor manuell vorgeben',
        '手动自定义转化率/产出系数'
      ),
      costLabel: pick(
        lang,
        'سعر كجم الركيزة أو التسميد لحساب التكلفة',
        'Substrate / nutrient cost per kg for budget estimation',
        'Prix par kg de substrat ou fertilisant',
        'Costo por kg de sustrato o nutriente',
        'Substrat- oder Nährstoffpreis pro kg',
        '基质或营养液单价（每公斤）'
      ),
      calculateBtn: pick(
        lang,
        'احسب الاحتياج وخطة التشغيل',
        'Calculate Requirement & Schedule',
        'Calculer les besoins et le planning',
        'Calcular requerimientos y horario',
        'Bedarf & Pflegeplan berechnen',
        '计算投入需求与管理日程'
      ),
      resultsCardTitle: pick(
        lang,
        'الكمية والمردود المحسوب',
        'Calculated Program Requirement',
        'Besoins & Rendement Calculés',
        'Requerimiento Calculado',
        'Berechneter Bedarf & Ertrag',
        '计算结果与管理指标'
      ),
      resultsHeroTitle: pick(
        lang,
        'الكمية / الاحتياج اليومي المحسوب',
        'Calculated Daily Input / Yield',
        'Quantité / Besoin Journalier Calculé',
        'Cantidad / Requerimiento Diario',
        'Berechneter Tagesbedarf',
        '核算每日投入/产出量'
      ),
      economicValuationTitle: pick(
        lang,
        'التقدير المالي للمدخلات والركيزة:',
        'Estimated Input & Substrate Cost:',
        'Estimation financière des intrants :',
        'Estimación financiera de insumos:',
        'Geschätzte Substrat-/Inputkosten:',
        '投入物与基质成本估算：'
      ),
      scheduleTitle: pick(
        lang,
        'جدول الرعاية والمواعيد اليومية',
        'Daily Care & Operations Schedule',
        'Planning quotidien de soins et opérations',
        'Horario diario de manejo y cuidados',
        'Täglicher Pflege- & Betriebsplan',
        '每日管理与作业时间表'
      ),
      scheduleStepsUnit: pick(lang, 'فترات عمل يومياً', 'daily tasks', 'interventions/jour', 'tareas/día', 'Aufgaben/Tag', '每日作业次数'),
      schedulePerStepLabel: pick(lang, 'حصة الفترة:', 'Per session:', 'Par intervention :', 'Por turno:', 'Pro Durchgang:', '单次用量:'),
      methodCardTitle: pick(
        lang,
        'تفاصيل البرنامج / الخلطة المختارة',
        'Selected Program Composition',
        'Détails du Programme Sélectionné',
        'Detalles del Programa Seleccionado',
        'Details des gewählten Programms',
        '所选配方与方案详情'
      ),
      factorLabel: pick(lang, 'معامل التحويل', 'Conversion Factor', 'Facteur', 'Factor', 'Faktor', '转化系数'),
      efficiencyLabel: pick(lang, 'كفاءة المردود', 'System Efficiency', 'Efficacité', 'Eficiencia', 'Effizienz', '转化效率'),
      batchInputMetricLabel: pick(lang, 'حجم / عدد المشروع', 'Active Unit Volume', 'Volume / Effectif', 'Volumen / Cantidad', 'Projektumfang', '投入规模'),
      thermalEnergyMetricLabel: pick(lang, 'الطاقة / القيمة التقديرية', 'Energy Equivalent', 'Énergie équiv.', 'Energía equiv.', 'Energieäquivalent', '能量指标'),
      fieldGuideTitle: pick(
        lang,
        'دليل الدورة الزراعية والخصوبة / الحصاد:',
        'Growth Cycle, Management & Harvest Guide:',
        'Guide du cycle de culture et récolte :',
        'Guía del ciclo de cultivo y cosecha:',
        'Anbauzyklus- & Ernteleitfaden:',
        '栽培周期与采收管理指南：'
      ),
      fieldGuideCycleLabel: pick(lang, 'دورة النمو / الحصاد:', 'Growth / Harvest Cycle:', 'Cycle de récolte :', 'Ciclo de cosecha:', 'Wachstumszyklus:', '生长/采收周期:'),
      fieldGuideOptimalTimeLabel: pick(lang, 'الموعد والتوقيت الأمثل:', 'Optimal Timing:', 'Moment optimal :', 'Momento óptimo:', 'Optimaler Zeitpunkt:', '最佳作业时机:'),
      fieldGuideYieldLabel: pick(lang, 'مدة الدورة والنضج:', 'Cycle Duration:', 'Durée du cycle :', 'Duración del ciclo:', 'Zyklusdauer:', '成熟周期:'),
      fieldGuideSignsLabel: pick(lang, 'علامات الجاهزية والحصاد:', 'Readiness Signs:', 'Signes de maturité :', 'Signos de madurez:', 'Reifezeichen:', '成熟与采收征兆:'),
      fieldGuideAdviceLabel: pick(lang, 'إرشادات التسميد والوقاية:', 'Agronomy & Care Tips:', 'Conseils agronomiques :', 'Consejos agronómicos:', 'Anbautipps:', '农艺管护建议:'),
      safetyTitle: pick(
        lang,
        'تنبيه الوقاية الزراعية والمعايرة الحقلية:',
        'Agronomic & Field Calibration Notice:',
        'Avis de calibrage agronomique :',
        'Aviso de calibración agronómica :',
        'Hinweis zur agronomischen Kalibrierung:',
        '农艺参数与田间校准提示：'
      ),
      safetyText: pick(
        lang,
        'الأرقام المعروضة استرشادية مبنية على جداول البحوث الزراعية. يُرجى فحص ملوحة المياه (EC) والحموضة (pH) والتهوية وتجنب استخدام المبيدات قرب المناحل أو أحواض التربة الحية.',
        'These figures are scientific agronomic baselines. Always test water EC/pH and moisture in the field, maintain proper aeration, and prevent pesticide drift near beehives or beneficial cultures.',
        'Ces chiffres sont des repères agronomiques. Testez toujours la conductivité EC, le pH de l\'eau et évitez les pesticides près des ruches ou cultures biologiques.',
        'Estos datos son referencias agronómicas. Verifique en campo el pH/CE del agua y evite pesticidas cerca de colmenas o cultivos vivos.',
        'Alle Angaben sind agronomische Richtwerte. Prüfen Sie Wasser-pH/EC vor Ort und vermeiden Sie Pflanzenschutzmittel nahe Bienen oder Kulturen.',
        '以上数据为农业科学基准参考。田间作业请定期检测水质EC/pH与湿度，并避免在蜂场或活性菌群附近喷洒农药。'
      ),
      batchTabDesktop: pick(lang, 'دفتر المشروع والأرباح', 'Project Logbook', 'Journal Projet', 'Registro Proyecto', 'Projektlogbuch', '项目与收益账本'),
      batchTabMobile: pick(lang, 'الأرباح', 'Log', 'Suivi', 'Lote', 'Logbuch', '项目账'),
      batchPageTitle: pick(lang, 'دفتر المشروع والتكاليف والأرباح', 'Project Batch & Profit Logbook', 'Journal du Projet & Rentabilité', 'Registro de Proyecto y Ganancias', 'Projekt- & Ertragslogbuch', '项目成本与利润账本'),
      batchPageDesc: pick(
        lang,
        'تابع المدخلات اليومية، الخسائر، نقطة التعادل والربح الصافي بدون إنترنت.',
        'Track daily inputs, losses, break-even & net profit offline.',
        'Suivez vos intrants quotidiens, pertes, seuil et bénéfice net hors ligne.',
        'Controle insumos diarios, pérdidas, punto de equilibrio y ganancia neta.',
        'Tägliche Einsätze, Verluste, Break-Even & Gewinn offline verfolgen.',
        '离线记录每日投入量、损耗、保本点与净利润。'
      ),
      batchDailyMaterialLabel: pick(lang, 'المدخلات اليومية (كجم)', 'Daily Inputs Used (kg)', 'Intrants utilisés (kg)', 'Insumos usados (kg)', 'Täglicher Einsatz (kg)', '每日投入量 (kg)'),
      batchLossLabel: pick(lang, 'الفاقد / التالف', 'Losses / Spoilage', 'Pertes / Rebuts', 'Pérdidas / Merma', 'Verluste / Ausfall', '损耗'),
      batchUnitCostLabel: pick(lang, 'تكلفة المدخلات/كجم', 'Input Cost/kg', 'Coût intrant/kg', 'Costo insumo/kg', 'Einsatzkosten/kg', '投入单价/kg'),
      batchCreateTitle: pick(lang, 'بيانات بدء الدفعة / الدورة الجديدة', 'Start New Project Cycle', 'Nouveau cycle de culture', 'Nuevo ciclo de proyecto', 'Neuen Projektzyklus starten', '新建项目周期'),
      batchNamePlaceholder: pick(lang, 'اسم المشروع أو القطعة', 'Project / Plot Name', 'Nom du projet / parcelle', 'Nombre del proyecto', 'Projekt- / Flächenname', '项目或区块名称'),
    };
  }

  // Default: 'feed' domain (livestock, poultry, aquaculture fish, snail, BSF, feed_pelleting)
  return {
    domain: 'feed',
    isFeed: true,
    isAnimal,
    workspaceSubtitle: pick(
      lang,
      'الحاسبة والنتائج وخلطة الأعلاف والكورس التدريبي داخل نفس الأيقونة',
      'Calculator, results, ration mix & training course inside this icon',
      'Calculateur, résultats, formule & cours intégré dans cette icône',
      'Calculadora, resultados, ración y curso dentro de este icono',
      'Rechner, Ergebnisse, Futterrezept & Fachkurs in diesem Modul',
      '日粮计算、营养结果、最低成本配方与专业课程一体化工作区'
    ),
    step2Desc: pick(
      lang,
      'أدخل الوزن والعدد لاحتساب الحصة اليومية الدقيقة',
      'Enter weights, numbers, and feed type for exact ration output',
      'Indiquez le poids, le nombre et l\'aliment pour calculer la ration',
      'Ingrese peso, cantidad y alimento para calcular la ración exacta',
      'Gewicht, Anzahl und Futtertyp für genaue Rationsberechnung eingeben',
      '输入体均重、数量及饲料型号以精准核算每日投喂量'
    ),
    methodSelectorLabel: pick(
      lang,
      'نوع العلف والتركيبة المعتمدة',
      'Feed Type & Nutritional Formulation',
      'Type d\'aliment et formulation nutritionnelle',
      'Tipo de alimento y formulación nutricional',
      'Futtertyp & Nährstoffzusammensetzung',
      '饲料型号与营养配方规格'
    ),
    methodCountSuffix: pick(lang, 'أنواع متوفرة', 'types', 'types', 'tipos', 'Typen', '种规格'),
    advancedOptionsLabel: pick(
      lang,
      'خيارات متقدمة (معامل التحويل FCR المخصص وسعر العلف)',
      'Advanced Options (Custom FCR & Feed Price)',
      'Options avancées (IC personnalisé & prix aliment)',
      'Opciones avanzadas (FCR manual y precio pienso)',
      'Erweiterte Optionen (Eigener FCR & Futterpreis)',
      '高级选项（自定义料肉比 FCR 与饲料单价）'
    ),
    customFactorToggle: pick(
      lang,
      'تخصيص معامل التحويل الغذائي (FCR) يدوياً',
      'Manually specify custom FCR',
      'Spécifier manuellement l\'indice de conversion (IC)',
      'Especificar manualmente el FCR',
      'Futterverwertung (FCR) manuell festlegen',
      '手动自定义料肉比 (FCR)'
    ),
    costLabel: pick(
      lang,
      'سعر كجم العلف (عملة محلية) لحساب التكلفة',
      'Feed price per kg (currency) for economic estimation',
      'Prix du kg d\'aliment (devise) pour estimation économique',
      'Precio del kg de pienso (moneda) para cálculo económico',
      'Futterpreis pro kg für Wirtschaftlichkeitsberechnung',
      '每公斤饲料单价（本地货币）用于核算成本'
    ),
    calculateBtn: pick(
      lang,
      'احسب كمية العلف والجدول الغذائي',
      'Calculate Feed Ration & Schedule',
      'Calculer la ration et les horaires',
      'Calcular ración y horario de alimentación',
      'Futterration & Fütterungsplan berechnen',
      '计算每日饲料总量与投喂时间表'
    ),
    resultsCardTitle: pick(
      lang,
      'كمية العلف المحسوبة',
      'Calculated Feed Requirement',
      'Ration Alimentaire Calculée',
      'Ración Calculada',
      'Berechneter Futterbedarf',
      '每日精准投喂量核算结果'
    ),
    resultsHeroTitle: pick(
      lang,
      'كمية العلف اليومية الإجمالية',
      'Total Daily Feed Required',
      'Quantité d\'aliment journalière totale',
      'Cantidad diaria total de pienso',
      'Täglicher Gesamtfutterbedarf',
      '全群每日推荐投喂总量'
    ),
    economicValuationTitle: pick(
      lang,
      'التقدير المالي للأعلاف:',
      'Estimated Feed Economics:',
      'Estimation économique de l\'alimentation :',
      'Estimación económica del alimento:',
      'Geschätzte Futterkosten:',
      '每日及每月饲料成本估算：'
    ),
    scheduleTitle: pick(
      lang,
      'جدول ومواعيد التغذية اليومية',
      'Daily Feeding Schedule',
      'Calendrier et horaires d\'alimentation',
      'Horario diario de alimentación',
      'Täglicher Fütterungsplan',
      '每日科学分餐投喂时间表'
    ),
    scheduleStepsUnit: pick(lang, 'وجبات يومياً', 'meals/day', 'repas/jour', 'tomas/día', 'Mahlzeiten/Tag', '餐/天'),
    schedulePerStepLabel: pick(lang, 'حصة الوجبة الواحدة:', 'Per meal:', 'Par repas :', 'Por toma:', 'Pro Fütterung:', '单餐分量:'),
    methodCardTitle: pick(
      lang,
      'التركيبة والتحليل الغذائي',
      'Nutritional Composition Breakdown',
      'Analyse Nutritionnelle',
      'Análisis Nutricional',
      'Nährstoffanalyse',
      '饲料营养成分剖析'
    ),
    factorLabel: pick(lang, 'معامل FCR', 'FCR', 'IC (FCR)', 'FCR', 'FCR', '料肉比 FCR'),
    efficiencyLabel: pick(lang, 'كفاءة التحويل', 'Conversion Eff.', 'Efficacité conv.', 'Eficiencia', 'Futtereffizienz', '转化效率'),
    batchInputMetricLabel: pick(lang, 'إجمالي الكتلة الحية', 'Total Biomass', 'Biomasse totale', 'Biomasa total', 'Gesamtbiomasse', '总生物量'),
    thermalEnergyMetricLabel: pick(lang, 'الطاقة المستهلكة', 'Energy Intake', 'Énergie consommée', 'Energía consumida', 'Energieaufnahme', '代谢能消耗'),
    fieldGuideTitle: pick(
      lang,
      'تنبيه مواعيد التلقيح والتناسل:',
      'Breeding & Insemination Alert:',
      'Alerte reproduction et insémination :',
      'Alerta de reproducción e inseminación:',
      'Zucht- & Besamungshinweis:',
      '繁育与配种提醒：'
    ),
    fieldGuideCycleLabel: pick(lang, 'دورة الشبق / التكرار:', 'Cycle Interval:', 'Intervalle de cycle :', 'Ciclo estral:', 'Zyklusintervall:', '发情/周期:'),
    fieldGuideOptimalTimeLabel: pick(lang, 'الموعد والتوقيت الأمثل للتلقيح:', 'Optimal Insemination Time:', 'Moment optimal :', 'Momento óptimo:', 'Optimaler Zeitpunkt:', '最佳配种时机:'),
    fieldGuideYieldLabel: pick(lang, 'مدة الحمل / الحضانة:', 'Gestation / Span:', 'Gestation / Durée :', 'Gestación / Duración:', 'Trächtigkeit / Dauer:', '妊娠/周期:'),
    fieldGuideSignsLabel: pick(lang, 'علامات ومؤشرات الجاهزية والشبق:', 'Readiness & Heat Signs:', 'Signes de chaleurs :', 'Signos de celo:', 'Brunstsymptome:', '发情表现:'),
    fieldGuideAdviceLabel: pick(lang, 'إرشادات الخصوبة ونسب الإخصاب:', 'Fertility & Success Tips:', 'Conseils fertilité :', 'Consejos de fertilidad:', 'Fruchtbarkeitstipps:', '受胎率建议:'),
    safetyTitle: pick(
      lang,
      'تنبيه بيطري وإخلاء مسؤولية قانونية:',
      'Veterinary Advisory & Disclaimer:',
      'Avis vétérinaire et clause de non-responsabilité :',
      'Aviso veterinario y exención legal:',
      'Tierärztlicher Hinweis & Haftungsausschluss:',
      '兽医技术建议与法律免责声明：'
    ),
    safetyText: pick(
      lang,
      'كافة الحسابات الغذائية وجداول التلقيح والتناسل المعروضة هي إرشادات فنية ونماذج استرشادية مبنية على المتوسطات العلمية. يجب حتماً استشارة الطبيب البيطري المعتمد أو خبير تغذية الحيوان لتشخيص الحالة الصحية الفعلية لقطيعك وتحديد برامج اللقاحات.',
      'All nutritional calculations and breeding schedules are technical estimates based on scientific standards. Always consult a licensed veterinarian or animal nutritionist to evaluate actual herd health and prescribe vaccines.',
      'Les rations et plannings affichés sont des guides techniques. Consultez impérativement un vétérinaire agréé pour évaluer la santé réelle du cheptel et établir les programmes de vaccination.',
      'Todos los cálculos nutricionales son guías técnicas. Consulte siempre a un médico veterinario certificado para diagnosticar su lote y definir vacunas.',
      'Alle Rationswerte sind wissenschaftliche Richtwerte. Konsultieren Sie stets einen zugelassenen Tierarzt für Gesundheitsdiagnosen und Impfpläne.',
      '所有营养配比与繁育数据均基于科研模型估算，仅作技术参考。请务必咨询执业兽医或动物营养专家以制定实际免疫与治疗方案。'
    ),
    batchTabDesktop: pick(lang, 'دفتر الدفعة', 'Batch Profit', 'Journal du Lot', 'Control Lote', 'Chargenbuch', '养殖收益账本'),
    batchTabMobile: pick(lang, 'الأرباح', 'Batch', 'Lot', 'Lote', 'Charge', '收益账'),
    batchPageTitle: pick(lang, 'دفتر الدفعة والأرباح ومعامل التحويل', 'Batch Profit & FCR Logbook', 'Journal des Lots, IC et Bénéfices', 'Registro de Lotes, FCR y Ganancias', 'Chargen-, FCR- & Gewinnlogbuch', '养殖批次收益与料肉比账本'),
    batchPageDesc: pick(
      lang,
      'تابع الاستهلاك الفعلي للأعلاف والنافق ونقطة التعادل والربح الصافي بدون إنترنت.',
      'Track real feed consumption, mortality, break-even cost & net profit offline.',
      'Suivez la consommation d\'aliment, la mortalité, le seuil et le bénéfice net hors ligne.',
      'Controle consumo real de alimento, mortalidad, punto de equilibrio y ganancia sin conexión.',
      'Tatsächlichen Futterverbrauch, Verluste, Break-Even & Gewinn offline verfolgen.',
      '离线跟踪实际耗料量、死淘率、保本成本与养殖净利润。'
    ),
    batchDailyMaterialLabel: pick(lang, 'العلف المستهلك اليوم (كجم)', 'Feed Used Today (kg)', 'Aliment utilisé (kg)', 'Alimento usado (kg)', 'Futterverbrauch (kg)', '今日耗料 (kg)'),
    batchLossLabel: pick(lang, 'النافق (الوفيات)', 'Mortality', 'Mortalité', 'Mortalidad', 'Verluste', '死淘数'),
    batchUnitCostLabel: pick(lang, 'تكلفة كجم العلف', 'Feed Cost/kg', 'Coût aliment/kg', 'Costo alimento/kg', 'Futterpreis/kg', '饲料单价/kg'),
    batchCreateTitle: pick(lang, 'بيانات بدء الدفعة الجديدة', 'Start New Batch', 'Nouveau lot', 'Nuevo lote', 'Neue Charge starten', '新建养殖批次'),
    batchNamePlaceholder: pick(lang, 'اسم الدفعة / الحظيرة / الحوض', 'Batch / Barn / Pond Name', 'Nom du lot / bâtiment / bassin', 'Nombre del lote / galpón', 'Chargen-/Stallname', '批次/圈舍/鱼塘名称'),
  };
}
