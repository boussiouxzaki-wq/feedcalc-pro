import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Species, FeedType, CalculationInput, CalculationResult, Language } from '../types';
import { formatNum, normalizeDigits } from './translations';
import { universalSaveOrShare } from './universalDownloader';
import { getDomainUiCopy } from './iconDomain';

export interface PdfReportExportResult {
  success: boolean;
  method: 'direct_download' | 'opened_in_new_tab' | 'blob_ready' | 'shared' | 'downloaded' | 'blob_url_created' | 'cancelled';
  blobUrl: string;
  blob?: Blob;
  previewImageUrl?: string;
  fileName: string;
  actionMessage?: string;
  file?: File;
  dataUrl?: string;
}

interface ReportDictionary {
  dir: 'rtl' | 'ltr';
  fontFamily: string;
  brand: string;
  reportTitle: string;
  reportSubtitle: string;
  issuedAt: string;
  devLabel: string;
  devName: string;
  devPhone: string;
  devEmail: string;
  heroBadge: string;
  perDay: string;
  perUnitDaily: string;
  fcrLabel: string;
  efficiencyLabel: string;
  mealsLabel: string;
  mealsUnit: string;
  section1Title: string;
  section2Title: string;
  section3Title: string;
  colParameter: string;
  colValue: string;
  colDetails: string;
  speciesLabel: string;
  stockCountLabel: string;
  avgWeightLabel: string;
  biomassLabel: string;
  feedFormulaLabel: string;
  standardFormula: string;
  customFormula: string;
  fcrMetricLabel: string;
  fcrFormulaNote: string;
  totalDailyDemandLabel: string;
  singleUnitRationLabel: string;
  mealDistributionLabel: string;
  perMealAmountLabel: string;
  timingsLabel: string;
  nutritionalIntakeLabel: string;
  proteinUnit: string;
  energyUnit: string;
  estimatedCostLabel: string;
  dailyCostSuffix: string;
  monthlyCostSuffix: string;
  colNutrient: string;
  colNutrientVal: string;
  colBiologicalRole: string;
  crudeProtein: string;
  crudeProteinRole: string;
  metabolizableEnergy: string;
  metabolizableEnergyRole: string;
  crudeFat: string;
  crudeFatRole: string;
  crudeFiber: string;
  crudeFiberRole: string;
  moisture: string;
  moistureRole: string;
  mineralAsh: string;
  mineralAshRole: string;
  footerTagline: string;
  pageNumber: string;
}

const REPORT_I18N: Record<Language, ReportDictionary> = {
  ar: {
    dir: 'rtl',
    fontFamily: "'Cairo', 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Tahoma, Arial, sans-serif",
    brand: 'Smart Feed Calculator',
    reportTitle: 'تقرير الحسابات الغذائية ومقننات العلف اليومية',
    reportSubtitle: 'وثيقة فنية حسابية رسمية معتمدة على معادلات معدل التحويل الغذائي القياسية (FCR)',
    issuedAt: 'تاريخ وتوقيت الإصدار:',
    devLabel: 'مطور تطبيقات وبرامج حر:',
    devName: 'ZAKARYA Bessioud',
    devPhone: '+213655870392',
    devEmail: 'boussiouxzaki@gmail.com',
    heroBadge: 'إجمالي الحصة اليومية للقطيع بالكامل',
    perDay: 'يومياً',
    perUnitDaily: 'حصة الرأس اليومية:',
    fcrLabel: 'معامل التحويل (FCR):',
    efficiencyLabel: 'كفاءة التحويل الغذائي:',
    mealsLabel: 'عدد الوجبات:',
    mealsUnit: 'وجبات/يوم',
    section1Title: '1. بيانات ومعايير القطيع / الحوض المائي',
    section2Title: '2. جدول المقننات الغذائية وتوزيع الحصص اليومية',
    section3Title: '3. التحليل الغذائي المعتمد لتركيبة العلف',
    colParameter: 'المعيار / البند',
    colValue: 'القيمة المحسوبة',
    colDetails: 'البيان الفني / الملاحظات',
    speciesLabel: 'نوع وصنف الحيوان',
    stockCountLabel: 'العدد الإجمالي للقطيع',
    avgWeightLabel: 'متوسط وزن الرأس / الوحدة',
    biomassLabel: 'إجمالي الكتلة الحية (Biomass)',
    feedFormulaLabel: 'تركيبة العلف المعتمدة',
    standardFormula: 'تركيبة قياسية',
    customFormula: 'تركيبة مخصصة',
    fcrMetricLabel: 'معامل التحويل الغذائي (FCR)',
    fcrFormulaNote: 'كجم علف مطلوب لإنتاج 1 كجم كتلة حية',
    totalDailyDemandLabel: 'إجمالي استهلاك المزرعة اليومي',
    singleUnitRationLabel: 'الحصة اليومية لكل رأس / وحدة',
    mealDistributionLabel: 'توزيع الوجبات اليومية',
    perMealAmountLabel: 'حصة الوجبة الواحدة للقطيع',
    timingsLabel: 'مواعيد التغذية الموصى بها',
    nutritionalIntakeLabel: 'المدخول الغذائي اليومي للقطيع',
    proteinUnit: 'كجم بروتين خام',
    energyUnit: 'ميجا كالوري طاقة استقلابية',
    estimatedCostLabel: 'التكلفة المالية التقديرية',
    dailyCostSuffix: 'يومياً',
    monthlyCostSuffix: 'شهرياً (تقدير 30 يوماً)',
    colNutrient: 'العنصر الغذائي',
    colNutrientVal: 'النسبة / القيمة في العلف',
    colBiologicalRole: 'الوظيفة الحيوية والأهمية الإنتاجية',
    crudeProtein: 'البروتين الخام (Crude Protein)',
    crudeProteinRole: 'بناء الأنسجة والكتلة العضلية وتخليق الإنزيمات الحيوية',
    metabolizableEnergy: 'الطاقة الاستقلابية (ME)',
    metabolizableEnergyRole: 'تأمين طاقة الحركة والتمثيل الغذائي والتنظيم الحراري',
    crudeFat: 'الدهون والزيوت الخام (Fat / Lipids)',
    crudeFatRole: 'مصدر طاقة مركز وتوفير الأحماض الدهنية الأساسية والفيتامينات الذائبة',
    crudeFiber: 'الألياف الخام (Crude Fiber)',
    crudeFiberRole: 'تنشيط الحركة الدودية للأمعاء وتوازن بيئة الهضم والكرش',
    moisture: 'نسبة الرطوبة (Moisture)',
    moistureRole: 'حفظ واستقرار العلف وتحديد تركيز المادة الجافة الفعالة',
    mineralAsh: 'الرماد المعدني الكلي (Total Ash)',
    mineralAshRole: 'بناء الهيكل العظمي وضبط التوازن الشاردي والإلكتروليتي',
    footerTagline: 'Smart Feed Calculator  |  نظام الحسابات الغذائية الذكي  |  مطور تطبيقات وبرامج حر: ZAKARYA Bessioud (+213655870392)',
    pageNumber: 'صفحة 1 من 1',
  },
  en: {
    dir: 'ltr',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
    brand: 'Smart Feed Calculator',
    reportTitle: 'Daily Feeding Allocation & Nutritional Calculation Report',
    reportSubtitle: 'Official technical calculation document based on Feed Conversion Ratio (FCR) standards',
    issuedAt: 'Issued on:',
    devLabel: 'Freelance Software & App Developer:',
    devName: 'ZAKARYA Bessioud',
    devPhone: '+213655870392',
    devEmail: 'boussiouxzaki@gmail.com',
    heroBadge: 'TOTAL DAILY HERD FEED ALLOCATION',
    perDay: 'per day',
    perUnitDaily: 'Single Unit Daily Ration:',
    fcrLabel: 'Feed Conversion (FCR):',
    efficiencyLabel: 'Conversion Efficiency:',
    mealsLabel: 'Feeding Frequency:',
    mealsUnit: 'meals/day',
    section1Title: '1. Herd & Aquaculture Stock Parameters',
    section2Title: '2. Daily Feeding Allocation & Meal Schedule',
    section3Title: '3. Feed Nutritional Analysis (Guaranteed Profile)',
    colParameter: 'Parameter / Metric',
    colValue: 'Calculated Value',
    colDetails: 'Technical Description',
    speciesLabel: 'Species / Classification',
    stockCountLabel: 'Total Stock Population',
    avgWeightLabel: 'Average Unit Weight',
    biomassLabel: 'Total Live Biomass',
    feedFormulaLabel: 'Feed Formula & Profile',
    standardFormula: 'Standard Formula',
    customFormula: 'Custom Formula',
    fcrMetricLabel: 'Feed Conversion Ratio (FCR)',
    fcrFormulaNote: 'Feed mass needed per 1 kg live weight gain',
    totalDailyDemandLabel: 'Total Daily Herd Consumption',
    singleUnitRationLabel: 'Individual Unit Daily Ration',
    mealDistributionLabel: 'Daily Feeding Frequency',
    perMealAmountLabel: 'Herd Ration per Single Meal',
    timingsLabel: 'Recommended Feeding Times',
    nutritionalIntakeLabel: 'Daily Nutritional Ingestion',
    proteinUnit: 'kg crude protein',
    energyUnit: 'Mcal metabolizable energy',
    estimatedCostLabel: 'Estimated Feed Expense',
    dailyCostSuffix: 'daily',
    monthlyCostSuffix: 'monthly (30-day projection)',
    colNutrient: 'Nutrient / Component',
    colNutrientVal: 'Guaranteed Content',
    colBiologicalRole: 'Biological Function & Productivity Role',
    crudeProtein: 'Crude Protein (CP)',
    crudeProteinRole: 'Tissue accretion, muscle synthesis, and vital metabolic enzymes',
    metabolizableEnergy: 'Metabolizable Energy (ME)',
    metabolizableEnergyRole: 'Cellular metabolism, physical movement, and thermoregulation',
    crudeFat: 'Crude Fat / Lipids',
    crudeFatRole: 'Dense caloric source, essential fatty acids, and lipid-soluble vitamins',
    crudeFiber: 'Crude Fiber (CF)',
    crudeFiberRole: 'Gastrointestinal motility, rumen function, and digestive balance',
    moisture: 'Moisture Content',
    moistureRole: 'Storage shelf-stability and effective dry matter concentration',
    mineralAsh: 'Total Mineral Ash',
    mineralAshRole: 'Skeletal ossification and systemic electrolyte balance',
    footerTagline: 'Smart Feed Calculator  |  Smart Nutrition System  |  Developer: ZAKARYA Bessioud (+213655870392)',
    pageNumber: 'Page 1 of 1',
  },
  fr: {
    dir: 'ltr',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
    brand: 'Smart Feed Calculator',
    reportTitle: 'Rapport de Calcul Nutritionnel et Rations Quotidiennes',
    reportSubtitle: "Document officiel de calcul basé sur l'indice de consommation alimentaire (IC / FCR)",
    issuedAt: 'Date et heure :',
    devLabel: 'Développeur Indépendant d’Applications :',
    devName: 'ZAKARYA Bessioud',
    devPhone: '+213655870392',
    devEmail: 'boussiouxzaki@gmail.com',
    heroBadge: 'ALLOCATION ALIMENTAIRE QUOTIDIENNE TOTALE DU CHEPTEL',
    perDay: 'par jour',
    perUnitDaily: 'Ration quotidienne par unité :',
    fcrLabel: 'Indice de Consommation (IC) :',
    efficiencyLabel: 'Efficacité de Conversion :',
    mealsLabel: 'Fréquence des Repas :',
    mealsUnit: 'repas/jour',
    section1Title: '1. Paramètres du Cheptel / Bassin Aquacole',
    section2Title: '2. Rations Alimentaires et Calendrier des Repas',
    section3Title: "3. Analyse Nutritionnelle de l'Aliment (Garantie)",
    colParameter: 'Paramètre / Indicateur',
    colValue: 'Valeur Calculée',
    colDetails: 'Spécifications Techniques',
    speciesLabel: 'Espèce / Catégorie',
    stockCountLabel: 'Effectif Total du Cheptel',
    avgWeightLabel: 'Poids Moyen Unitaire',
    biomassLabel: 'Biomasse Totale en Vif',
    feedFormulaLabel: "Formule d'Aliment Utilisée",
    standardFormula: 'Formule Standard',
    customFormula: 'Formule Personnalisée',
    fcrMetricLabel: 'Indice de Consommation (IC / FCR)',
    fcrFormulaNote: 'Aliment nécessaire pour 1 kg de gain de poids',
    totalDailyDemandLabel: 'Consommation Quotidienne Totale',
    singleUnitRationLabel: 'Ration Quotidienne par Sujet',
    mealDistributionLabel: 'Répartition des Repas',
    perMealAmountLabel: 'Quantité par Repas pour le Cheptel',
    timingsLabel: 'Horaires Recommandés',
    nutritionalIntakeLabel: 'Apports Nutritionnels Quotidiens',
    proteinUnit: 'kg de protéine brute',
    energyUnit: 'Mcal énergie métabolisable',
    estimatedCostLabel: 'Coût Estimé de l’Alimentation',
    dailyCostSuffix: 'par jour',
    monthlyCostSuffix: 'par mois (projection 30 jours)',
    colNutrient: 'Composant Nutritionnel',
    colNutrientVal: 'Teneur Garantie',
    colBiologicalRole: 'Rôle Métabolique et Zootechnique',
    crudeProtein: 'Protéine Brute (PB)',
    crudeProteinRole: 'Croissance tissulaire, masse musculaire et synthèse enzymatique',
    metabolizableEnergy: 'Énergie Métabolisable (EM)',
    metabolizableEnergyRole: 'Métabolisme basal, locomotion et thermorégulation',
    crudeFat: 'Matières Grasses Brutes',
    crudeFatRole: 'Énergie concentrée, acides gras essentiels et vitamines liposolubles',
    crudeFiber: 'Cellulose Brute (CB)',
    crudeFiberRole: 'Motricité digestive, rumination et équilibre du microbiote',
    moisture: 'Teneur en Eau / Humidité',
    moistureRole: 'Conservation, stabilité du stockage et matière sèche',
    mineralAsh: 'Cendres Brutes Totales',
    mineralAshRole: 'Minéralisation squelettique et homéostasie électrolytique',
    footerTagline: 'Smart Feed Calculator  |  Calculateur Nutritionnel  |  Développeur : ZAKARYA Bessioud (+213655870392)',
    pageNumber: 'Page 1 sur 1',
  },
  es: {
    dir: 'ltr',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
    brand: 'Smart Feed Calculator',
    reportTitle: 'Informe de Asignación y Cálculo Nutricional Diario',
    reportSubtitle: 'Documento técnico oficial basado en el índice de conversión alimenticia (FCR)',
    issuedAt: 'Fecha y hora de emisión:',
    devLabel: 'Desarrollador de Software y Apps Autónomo:',
    devName: 'ZAKARYA Bessioud',
    devPhone: '+213655870392',
    devEmail: 'boussiouxzaki@gmail.com',
    heroBadge: 'ASIGNACIÓN DIARIA TOTAL DE PIENSO DEL LOTE',
    perDay: 'por día',
    perUnitDaily: 'Ración Diaria Individual:',
    fcrLabel: 'Conversión (FCR):',
    efficiencyLabel: 'Eficiencia de Conversión:',
    mealsLabel: 'Frecuencia de Tomas:',
    mealsUnit: 'tomas/día',
    section1Title: '1. Parámetros del Lote y Población Ganadera/Acuícola',
    section2Title: '2. Raciones Diarias y Plan de Distribución',
    section3Title: '3. Análisis Nutricional del Pienso Utilizado',
    colParameter: 'Parámetro / Métrica',
    colValue: 'Valor Calculado',
    colDetails: 'Detalle Técnico',
    speciesLabel: 'Especie / Clasificación',
    stockCountLabel: 'Censo / Población Total',
    avgWeightLabel: 'Peso Medio por Unidad',
    biomassLabel: 'Biomasa Viva Total',
    feedFormulaLabel: 'Fórmula de Pienso',
    standardFormula: 'Fórmula Estándar',
    customFormula: 'Fórmula Personalizada',
    fcrMetricLabel: 'Índice de Conversión (FCR)',
    fcrFormulaNote: 'Alimento consumido por cada 1 kg de ganancia',
    totalDailyDemandLabel: 'Consumo Diario Total del Lote',
    singleUnitRationLabel: 'Ración Diaria por Animal / Unidad',
    mealDistributionLabel: 'Distribución de Tomas Diarias',
    perMealAmountLabel: 'Cantidad por Toma para el Lote',
    timingsLabel: 'Horarios de Alimentación Sugeridos',
    nutritionalIntakeLabel: 'Aporte Nutricional Diario Total',
    proteinUnit: 'kg de proteína bruta',
    energyUnit: 'Mcal de energía metabolizable',
    estimatedCostLabel: 'Coste Financiero Estimado',
    dailyCostSuffix: 'al día',
    monthlyCostSuffix: 'al mes (proyección 30 días)',
    colNutrient: 'Nutriente / Componente',
    colNutrientVal: 'Contenido Garantizado',
    colBiologicalRole: 'Función Biológica y Productiva',
    crudeProtein: 'Proteína Bruta (PB)',
    crudeProteinRole: 'Crecimiento de tejido muscular y síntesis enzimática',
    metabolizableEnergy: 'Energía Metabolizable (EM)',
    metabolizableEnergyRole: 'Mantenimiento, actividad y termorregulación',
    crudeFat: 'Grasa Bruta / Lípidos',
    crudeFatRole: 'Fuente energética densa, ácidos grasos esenciales y vitaminas',
    crudeFiber: 'Fibra Bruta (FB)',
    crudeFiberRole: 'Motilidad gastrointestinal y salud del microbioma',
    moisture: 'Contenido de Humedad',
    moistureRole: 'Estabilidad de almacenamiento y materia seca disponible',
    mineralAsh: 'Cenizas Totales',
    mineralAshRole: 'Estructura ósea y equilibrio electrolítico orgánico',
    footerTagline: 'Smart Feed Calculator  |  Herramienta Nutricional  |  Desarrollador: ZAKARYA Bessioud (+213655870392)',
    pageNumber: 'Página 1 de 1',
  },
  de: {
    dir: 'ltr',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
    brand: 'Smart Feed Calculator',
    reportTitle: 'Tagesfutter- und Nährwertberechnungsbericht',
    reportSubtitle: 'Offizielles Berechnungsdokument basierend auf dem Futterverwertungsquotienten (FCR)',
    issuedAt: 'Erstellungsdatum:',
    devLabel: 'Freiberuflicher App- & Softwareentwickler:',
    devName: 'ZAKARYA Bessioud',
    devPhone: '+213655870392',
    devEmail: 'boussiouxzaki@gmail.com',
    heroBadge: 'TÄGLICHE GESAMTFUTTERRATION DES BESTANDS',
    perDay: 'pro Tag',
    perUnitDaily: 'Tagesration Einzeltier:',
    fcrLabel: 'Futterverwertung (FCR):',
    efficiencyLabel: 'Verwertungseffizienz:',
    mealsLabel: 'Mahlzeitenhäufigkeit:',
    mealsUnit: 'Mahlzeiten/Tag',
    section1Title: '1. Bestands- und Parzellenparameter',
    section2Title: '2. Tägliche Rationen und Fütterungszeiten',
    section3Title: '3. Nährwertanalyse des Futters',
    colParameter: 'Parameter / Kennzahl',
    colValue: 'Berechneter Wert',
    colDetails: 'Technische Beschreibung',
    speciesLabel: 'Tierart / Klassifizierung',
    stockCountLabel: 'Gesamtbestand',
    avgWeightLabel: 'Durchschnittsgewicht',
    biomassLabel: 'Gesamte Lebendbiomasse',
    feedFormulaLabel: 'Verwendete Futterformel',
    standardFormula: 'Standardmischung',
    customFormula: 'Individuelle Mischung',
    fcrMetricLabel: 'Futterverwertung (FCR)',
    fcrFormulaNote: 'Futtermenge für 1 kg Gewichtszunahme',
    totalDailyDemandLabel: 'Gesamter Tagesverbrauch des Bestands',
    singleUnitRationLabel: 'Tagesration pro Einzeltier',
    mealDistributionLabel: 'Aufteilung der Tagesmahlzeiten',
    perMealAmountLabel: 'Menge pro Einzelfütterung',
    timingsLabel: 'Empfohlene Fütterungszeiten',
    nutritionalIntakeLabel: 'Tägliche Nährstoffaufnahme',
    proteinUnit: 'kg Rohprotein',
    energyUnit: 'Mcal Umsetzbare Energie',
    estimatedCostLabel: 'Geschätzte Futterkosten',
    dailyCostSuffix: 'pro Tag',
    monthlyCostSuffix: 'pro Monat (30 Tage Prognose)',
    colNutrient: 'Nährstoff / Komponente',
    colNutrientVal: 'Garantierter Gehalt',
    colBiologicalRole: 'Biologische Funktion & Nutzwert',
    crudeProtein: 'Rohprotein (XP)',
    crudeProteinRole: 'Gewebeaufbau, Muskelmasse und Proteinsynthese',
    metabolizableEnergy: 'Umsetzbare Energie (ME)',
    metabolizableEnergyRole: 'Zellstoffwechsel, Vitalität und Thermoregulation',
    crudeFat: 'Rohfett / Lipide',
    crudeFatRole: 'Konzentrierte Energiequelle und fettlösliche Vitamine',
    crudeFiber: 'Rohfaser (XF)',
    crudeFiberRole: 'Pansenfunktion, Darmperistaltik und Verdauungsgesundheit',
    moisture: 'Feuchtigkeitsgehalt',
    moistureRole: 'Lagerfähigkeit und Trockensubstanzkonzentration',
    mineralAsh: 'Rohasche (XA)',
    mineralAshRole: 'Skelettmineralisierung und Elektrolythaushalt',
    footerTagline: 'Smart Feed Calculator  |  Präzisionsernährung  |  Entwickler: ZAKARYA Bessioud (+213655870392)',
    pageNumber: 'Seite 1 von 1',
  },
  zh: {
    dir: 'ltr',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
    brand: 'Smart Feed Calculator',
    reportTitle: '每日饲料投喂配给与营养计算报告',
    reportSubtitle: '基于料肉比 (FCR) 科学养殖标准的官方数据测算技术报告',
    issuedAt: '报告生成时间:',
    devLabel: '自由职业应用与软件开发者:',
    devName: 'ZAKARYA Bessioud',
    devPhone: '+213655870392',
    devEmail: 'boussiouxzaki@gmail.com',
    heroBadge: '全群每日投喂饲料总量',
    perDay: '每日',
    perUnitDaily: '单只/单尾日投喂量:',
    fcrLabel: '饲料转化比 (FCR):',
    efficiencyLabel: '转化效率:',
    mealsLabel: '每日投喂频次:',
    mealsUnit: '次/天',
    section1Title: '一、群体与养殖池塘基本参数',
    section2Title: '二、每日投喂定额与批次分配时间表',
    section3Title: '三、饲料营养成分分析保证值',
    colParameter: '指标参数',
    colValue: '测算数值',
    colDetails: '技术说明与备注',
    speciesLabel: '养殖品种 / 物种类别',
    stockCountLabel: '群体存栏总数量',
    avgWeightLabel: '单只 / 单尾平均体重',
    biomassLabel: '全群总生物量 (Biomass)',
    feedFormulaLabel: '选定投喂饲料配方',
    standardFormula: '标准生产配方',
    customFormula: '用户定制配方',
    fcrMetricLabel: '饲料转化率 (FCR)',
    fcrFormulaNote: '每增重1公斤所需消耗的饲料量',
    totalDailyDemandLabel: '全场全群日消耗总量',
    singleUnitRationLabel: '单只/单尾个体日配给量',
    mealDistributionLabel: '每日投喂批次分配',
    perMealAmountLabel: '全群单次投喂分配量',
    timingsLabel: '建议投喂定时安排',
    nutritionalIntakeLabel: '全群日摄入营养总额',
    proteinUnit: '公斤粗蛋白',
    energyUnit: '兆卡代谢能',
    estimatedCostLabel: '预估饲料成本支出',
    dailyCostSuffix: '每天',
    monthlyCostSuffix: '每月 (30天测算)',
    colNutrient: '营养组分',
    colNutrientVal: '保证含量分析值',
    colBiologicalRole: '生物学功能与生产学意义',
    crudeProtein: '粗蛋白质 (Crude Protein)',
    crudeProteinRole: '肌肉组织生长、体蛋白沉积与生化酶合成',
    metabolizableEnergy: '代谢能 (ME)',
    metabolizableEnergyRole: '维持基础代谢、游动运动与机体体温调节',
    crudeFat: '粗脂肪 (Crude Fat)',
    crudeFatRole: '高浓度能量贮备、必需脂肪酸与脂溶性维生素吸收',
    crudeFiber: '粗纤维 (Crude Fiber)',
    crudeFiberRole: '促进胃肠道蠕动、瘤胃发酵与消化道微生态平衡',
    moisture: '水分含量 (Moisture)',
    moistureRole: '饲料储存稳定性与有效干物质浓度保证',
    mineralAsh: '粗灰分 / 矿物质 (Ash)',
    mineralAshRole: '骨骼骨质矿化与体内渗透压电解质平衡',
    footerTagline: 'Smart Feed Calculator  |  智能饲料营养计算系统  |  开发者: ZAKARYA Bessioud (+213655870392)',
    pageNumber: '第 1 页，共 1 页',
  },
};

function getLocalizedSpeciesName(species: Species, lang: Language): string {
  if (lang === 'ar') return species.name;
  if (lang === 'fr') return species.nameFr || species.nameEn || species.name;
  if (lang === 'es') return species.nameEs || species.nameEn || species.name;
  if (lang === 'zh') return species.nameZh || species.nameEn || species.name;
  if (lang === 'de') return species.nameDe || species.nameEn || species.name;
  return species.nameEn || species.name;
}

function getLocalizedSpeciesUnit(species: Species, lang: Language): string {
  if (lang === 'ar') return species.unit;
  if (lang === 'fr') return species.unitFr || species.unitEn || species.unit;
  if (lang === 'es') return species.unitEs || species.unitEn || species.unit;
  if (lang === 'zh') return species.unitZh || species.unitEn || species.unit;
  if (lang === 'de') return species.unitDe || species.unitEn || species.unit;
  return species.unitEn || species.unit;
}

function getLocalizedFeedName(feedType: FeedType, lang: Language): string {
  if (lang === 'ar') return feedType.name;
  if (lang === 'fr') return feedType.nameFr || feedType.nameEn || feedType.name;
  if (lang === 'es') return feedType.nameEs || feedType.nameEn || feedType.name;
  if (lang === 'zh') return feedType.nameZh || feedType.nameEn || feedType.name;
  if (lang === 'de') return (feedType as any).nameDe || feedType.nameEn || feedType.name;
  return feedType.nameEn || feedType.name;
}

function getLocalizedFeedDesc(feedType: FeedType, lang: Language): string {
  if (lang === 'ar') return feedType.description || feedType.descriptionEn || '';
  if (lang === 'fr') return feedType.descriptionFr || feedType.descriptionEn || feedType.description || '';
  if (lang === 'es') return feedType.descriptionEs || feedType.descriptionEn || feedType.description || '';
  if (lang === 'zh') return feedType.descriptionZh || feedType.descriptionEn || feedType.description || '';
  if (lang === 'de') return feedType.descriptionDe || feedType.descriptionEn || feedType.description || '';
  return feedType.descriptionEn || feedType.description || '';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function generatePdfReport(params: {
  species: Species;
  feedType: FeedType;
  input: CalculationInput;
  result: CalculationResult;
  lang: Language;
}): Promise<PdfReportExportResult> {
  const { species, feedType, input, result, lang } = params;
  const baseDict = REPORT_I18N[lang] || REPORT_I18N.ar;
  const domainUi = getDomainUiCopy(species, lang);
  const isFeed = domainUi.isFeed;

  const speciesName = escapeHtml(getLocalizedSpeciesName(species, lang));
  const speciesUnit = escapeHtml(getLocalizedSpeciesUnit(species, lang));
  const feedName = escapeHtml(getLocalizedFeedName(feedType, lang));
  const feedDesc = escapeHtml(getLocalizedFeedDesc(feedType, lang));

  const dict: ReportDictionary = isFeed
    ? baseDict
    : {
        ...baseDict,
        reportTitle: `${domainUi.resultsCardTitle} — ${speciesName}`,
        reportSubtitle: domainUi.workspaceSubtitle,
        heroBadge: domainUi.resultsHeroTitle,
        perUnitDaily:
          lang === 'ar'
            ? 'المخرج لكل وحدة:'
            : lang === 'fr'
            ? 'Sortie par unité :'
            : lang === 'es'
            ? 'Rendimiento por unidad:'
            : lang === 'de'
            ? 'Leistung pro Einheit:'
            : lang === 'zh'
            ? '单台/单批产出:'
            : 'Output per unit:',
        fcrLabel: `${domainUi.factorLabel}:`,
        efficiencyLabel: `${domainUi.efficiencyLabel}:`,
        mealsLabel:
          lang === 'ar'
            ? 'وتيرة التشغيل:'
            : lang === 'fr'
            ? 'Fréquence :'
            : lang === 'es'
            ? 'Frecuencia:'
            : lang === 'de'
            ? 'Taktung:'
            : lang === 'zh'
            ? '每日阶段:'
            : 'Daily Stages:',
        mealsUnit: domainUi.scheduleStepsUnit,
        section1Title:
          lang === 'ar'
            ? '1. معطيات المشروع وطريقة التشغيل المعتمدة'
            : lang === 'fr'
            ? '1. Paramètres du Projet & Procédé Choisi'
            : lang === 'es'
            ? '1. Parámetros del Proyecto y Método'
            : lang === 'de'
            ? '1. Projektparameter & Betriebsverfahren'
            : lang === 'zh'
            ? '一、项目基本参数与所选工艺方案'
            : '1. Project Parameters & Selected Method',
        section2Title:
          lang === 'ar'
            ? '2. المخرجات المحسوبة وجدول التشغيل اليومي'
            : lang === 'fr'
            ? '2. Production Calculée & Planning Opérationnel'
            : lang === 'es'
            ? '2. Producción Calculada y Programa Diario'
            : lang === 'de'
            ? '2. Berechnete Leistung & Betriebsplan'
            : lang === 'zh'
            ? '二、日产出核算与运行阶段安排'
            : '2. Calculated Output & Daily Schedule',
        section3Title:
          lang === 'ar'
            ? `3. ${domainUi.methodCardTitle} والملاحظات الفنية`
            : lang === 'zh'
            ? `三、${domainUi.methodCardTitle}`
            : `3. ${domainUi.methodCardTitle}`,
        speciesLabel:
          lang === 'ar'
            ? 'المشروع / المنظومة'
            : lang === 'fr'
            ? 'Projet / Système'
            : lang === 'es'
            ? 'Proyecto / Sistema'
            : lang === 'de'
            ? 'Projekt / System'
            : lang === 'zh'
            ? '项目 / 系统类别'
            : 'Project / System',
        stockCountLabel:
          lang === 'ar'
            ? 'العدد / السعة'
            : lang === 'fr'
            ? 'Nombre / Capacité'
            : lang === 'es'
            ? 'Cantidad / Capacidad'
            : lang === 'de'
            ? 'Anzahl / Kapazität'
            : lang === 'zh'
            ? '数量 / 规模'
            : 'Units / Capacity',
        avgWeightLabel:
          lang === 'ar'
            ? 'القيمة / الوزن المرجعي للوحدة'
            : lang === 'fr'
            ? 'Valeur / Poids de référence'
            : lang === 'es'
            ? 'Valor / Peso de referencia'
            : lang === 'de'
            ? 'Referenzwert / Gewicht'
            : lang === 'zh'
            ? '单位参考值 / 重量'
            : 'Reference Value / Weight',
        biomassLabel:
          lang === 'ar'
            ? 'الحجم / الكتلة الكلية للمدخلات'
            : lang === 'fr'
            ? 'Volume / Masse totale entrée'
            : lang === 'es'
            ? 'Volumen / Masa total entrada'
            : lang === 'de'
            ? 'Gesamtvolumen / Einsatzmasse'
            : lang === 'zh'
            ? '总投入规模 / 物料量'
            : 'Total Input Volume / Mass',
        feedFormulaLabel: domainUi.methodCardTitle,
        fcrMetricLabel: domainUi.factorLabel,
        fcrFormulaNote: domainUi.efficiencyLabel,
        totalDailyDemandLabel: domainUi.resultsHeroTitle,
        singleUnitRationLabel:
          lang === 'ar'
            ? 'المخرج لكل وحدة'
            : lang === 'fr'
            ? 'Rendement par unité'
            : lang === 'es'
            ? 'Rendimiento por unidad'
            : lang === 'de'
            ? 'Ertrag pro Einheit'
            : lang === 'zh'
            ? '单台/单批产出'
            : 'Output per Unit',
        mealDistributionLabel: domainUi.scheduleTitle,
        perMealAmountLabel: domainUi.schedulePerStepLabel,
        timingsLabel:
          lang === 'ar'
            ? 'المراحل والأوقات المقترحة'
            : lang === 'fr'
            ? 'Étapes et horaires recommandés'
            : lang === 'es'
            ? 'Etapas y horarios sugeridos'
            : lang === 'de'
            ? 'Empfohlene Zeiten / Phasen'
            : lang === 'zh'
            ? '建议阶段与时间节点'
            : 'Recommended Stages & Times',
        estimatedCostLabel: domainUi.economicValuationTitle,
      };

  const isMetric = species.category === 'offgrid' || species.id === 'vinegar_probiotic_em' || species.id === 'protected_vegetables' || input.weightUnit !== 'lb';
  const weightUnitStr = isMetric 
    ? (lang === 'ar' ? 'كجم' : 'kg') 
    : (lang === 'ar' ? 'رطل' : 'lb');
  const inputUnitStr =
    species.id === 'hydraulic_ram_pump' || species.id === 'trompe_air_compressor'
      ? 'L/s'
      : species.id === 'vortex_cold_room' || species.id === 'vortex_hybrid_plant' || species.id === 'evaporative_cooler'
      ? 'm³'
      : species.id === 'fog_dew_harvester' || species.id === 'protected_vegetables'
      ? 'm²'
      : species.id === 'thermal_egg_incubator'
      ? (lang === 'ar' ? 'بيضة' : 'eggs')
      : species.id === 'vinegar_probiotic_em'
      ? 'L'
      : species.id === 'olla_coil_irrigation'
      ? (lang === 'ar' ? 'نقطة' : 'pts')
      : weightUnitStr;
  const smallWeightUnit = isMetric 
    ? (lang === 'ar' ? 'غرام' : 'g') 
    : (lang === 'ar' ? 'أونصة' : 'oz');
  const smallWeightVal = Math.round(result.dailyFeedPerUnit * (isMetric ? 1000 : 16));
  const currencyCode = escapeHtml(input.currency || 'USD');
  const safeCount = Math.max(1, parseInt(normalizeDigits(input.count), 10) || 1);
  const safeWeight = Math.max(0, parseFloat(normalizeDigits(input.weight)) || 0);
  const totalBiomass = (safeCount * safeWeight).toFixed(1);

  const now = new Date();
  // Strictly enforce 123 numerals using ar-u-nu-latn for Arabic
  const dateFormatted = now.toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const timeFormatted = now.toLocaleTimeString(lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const speciesCategoryNote = lang === 'ar'
    ? (species.id === 'aquaponics' ? 'الأكوابونيك (تربية المائيات المدمجة مع الزراعة المائية FAO 589)' : species.id === 'mullet' ? 'تربية سمك بوري المياه العذبة والاستزراع المختلط' : species.id === 'eel' ? 'صيد وتربية الأنقليس الأوروبي (بحيرات الجزائر وتونس وRAS)' : species.id === 'catfish_clarias' ? 'تربية السلور الأفريقي في المياه العذبة المكثفة' : species.id === 'pikeperch_trout' ? 'تربية التروتة القزحية والساندر في المياه الباردة' : species.id === 'spirulina' ? 'زراعة السبيرولينا والطحالب الدقيقة' : species.id === 'marine_fishing' ? 'الصيد البحري والمصايد الساحلية وسلسلة التبريد' : species.id === 'inland_fishing' ? 'الصيد القاري والسدود والبحيرات العذبة' : species.id === 'mariculture' ? 'الزراعة البحرية والاقتصاد الأزرق IMTA' : species.category === 'aquatic' ? 'استزراع مائي وأسماك' : species.id === 'snail' ? 'تربية الحلزون (الهليسيكولتور)' : species.id === 'bsf_insects' ? 'تربية ذبابة الجندي الأسود والبروتين الحشري' : species.id === 'vermicompost' ? 'تربية الديدان الحمراء والفيرمي كومبوست' : species.category === 'specialty' ? 'مناحل وإنتاج عسل' : species.id === 'hydroponics' ? 'الزراعة المائية والشعير المستنبت CEA' : species.id === 'fruit_trees' ? 'العناية بالأشجار المثمرة والبساتين' : species.id === 'protected_vegetables' ? 'الخضر المحمية والحقلية بمعايير ITCMI' : species.category === 'crops' ? 'زراعة فطر وأزولا وأعلاف' : species.id === 'cheese_making' ? 'صناعة الأجبان بأنواعها (طري، موتزاريلا، معتق)' : species.id === 'olive_oil' ? 'عصر زيت الزيتون البكر وتثمين الجفت' : species.id === 'dairy_butter_ghee' ? 'صناعة الزبدة الطبيعية والسمن البلدي واللبن' : species.id === 'essential_oils' ? 'تقطير الزيوت العطرية والهيدروسولات' : species.id === 'agro_preserves' ? 'التجفيف الشمسي والمربيات والمخللات الفلاحية' : species.id === 'feed_pelleting' ? 'كبس الأعلاف الحبيبية والسيلاج وقوالب المولاس' : species.id === 'bee_products' ? 'منتجات النحل العلاجية (العكبر، الملكات، اللقاح)' : species.id === 'date_palm_processing' ? 'تحويل التمور والنخيل (دبس، عجينة وخل التمر)' : species.id === 'botanical_perfumery' ? 'صناعة العطور النباتية والمستخلصات العطرية' : species.id === 'natural_soap_cosmetics' ? 'صناعة الصابون الطبيعي ومستحضرات التجميل الفلاحية' : species.id === 'cold_oil_seeds' ? 'عصر البذور على البارد وتثمين الكسبة البروتينية' : species.id === 'biogas_biofertilizer' ? 'إنتاج الغاز الحيوي (البيوغاز) والسماد السائل NPK' : species.id === 'circular_farm_hub' ? 'اقتصاديات المزرعة الدائرية والتقويم السنوي' : species.id === 'animal_manure_fertilizer' ? 'صناعة الأسمدة والكمبوست الحراري NPK من المخلفات الحيوانية' : species.id === 'charcoal_all_methods' ? 'صناعة الفحم بكل الطرق (العادي Retort، المضغوط، والحيوي TLUD)' : species.id === 'vinegar_probiotic_em' ? 'صناعة الخل الطبيعي وإكثار البروبيوتيك EM1 وLAB' : species.id === 'fish_amino_acid' ? 'استخلاص الأحماض الأمينية السمكية FAA وكالسيوم العظام WCA والجيلاتين' : species.id === 'wool_yarn_mill' ? 'تحويل الصوف والوبر لخيوط ولبّاد (ميني-ميل / 0 كهرباء) + اللانولين' : species.category === 'agro' ? 'صناعات غذائية وتحويلية فلاحية' : species.id === 'hydraulic_ram_pump' ? 'مضخة الكبس الهيدروليكية 0 كهرباء (ضغط الماء)' : species.id === 'trompe_air_compressor' ? 'كمبريسور شلال المياه Trompe (0 كهرباء)' : species.id === 'vortex_cold_room' ? 'ثلاجة وغرفة التبريد بأنابيب الفورتكس (بدون فريون)' : species.id === 'vortex_hybrid_plant' ? 'منظومة الفورتكس الهجينة المستقلة (حصري وسري 🔒)' : species.id === 'evaporative_cooler' ? 'البراد الصحراوي التبخيري بدون كهرباء (الفخار/الفحم)' : species.id === 'solar_chimney_dryer' ? 'المجفف الشمسي الطبيعي بتيار المدخنة 0 مراوح' : species.id === 'olla_coil_irrigation' ? 'الناعورة الحلزونية والري الفخاري تحت التربة Olla' : species.id === 'fog_dew_harvester' ? 'حاصدة الماء من الضباب والندى والبئر الهوائي (0 كهرباء)' : species.id === 'thermal_egg_incubator' ? 'مفرّخة البيض الحرارية الهجينة (صمود انقطاع الكهرباء)' : species.category === 'offgrid' ? 'هندسة فلاحية 0 كهرباء والفورتكس' : species.id === 'poultry_hatchery' ? 'معمل التفقيس والفقاسات الآلية للبيض المخصب' : 'دواجن وإنتاج حيواني')
    : lang === 'fr'
    ? (species.id === 'aquaponics' ? 'Aquaponie (Pisciculture & Hydroponie Intégrées)' : species.id === 'mullet' ? 'Élevage du Mulet en Eau Douce (Polyculture)' : species.id === 'eel' ? 'Pêche & Élevage de l\'Anguille (Algérie & Tunisie — CITES/RAS)' : species.id === 'catfish_clarias' ? 'Silure Africain en Eau Douce (Clarias gariepinus)' : species.id === 'pikeperch_trout' ? 'Sandre & Truite Arc-en-Ciel en Eaux Fraîches' : species.id === 'spirulina' ? 'Culture de Spiruline & Microalgues' : species.id === 'marine_fishing' ? 'Pêche Maritime & Côtière (Chaîne du Froid)' : species.id === 'inland_fishing' ? 'Pêche Continentale en Barrages & Lacs' : species.id === 'mariculture' ? 'Agriculture Marine & Économie Bleue' : species.category === 'aquatic' ? 'Pisciculture & Aquaculture' : species.id === 'snail' ? 'Héliciculture (Escargots)' : species.id === 'bsf_insects' ? 'Mouche Soldat Noire (BSF) & Insectes' : species.id === 'vermicompost' ? 'Lombricompostage (Eisenia fetida)' : species.category === 'specialty' ? 'Apiculture' : species.id === 'hydroponics' ? 'Hydroponie & Fourrage Vert CEA' : species.id === 'fruit_trees' ? 'Arboriculture Fruitière' : species.id === 'protected_vegetables' ? 'Cultures Maraîchères & Serres ITCMI' : species.category === 'crops' ? 'Myciculture & Fourrages' : species.id === 'cheese_making' ? 'Fromagerie Artisanale & Industrielle' : species.id === 'olive_oil' ? 'Huilerie d\'Olive Vierge & Grignons' : species.id === 'dairy_butter_ghee' ? 'Beurre Fermier, Smen & Lait Fermenté' : species.id === 'essential_oils' ? 'Distillation Huiles Essentielles & Hydrolats' : species.id === 'agro_preserves' ? 'Séchage Solaire, Confitures & Saumures' : species.id === 'feed_pelleting' ? 'Granulation Aliments, Ensilage & Blocs UMMB' : species.id === 'bee_products' ? 'Produits de la Ruche (Propolis, Gelée Royale)' : species.id === 'date_palm_processing' ? 'Transformation Dattes (Sirop, Pâte, Vinaigre)' : species.id === 'botanical_perfumery' ? 'Parfumerie Botanique & Macération Naturelle' : species.id === 'natural_soap_cosmetics' ? 'Savonnerie Naturelle (NaOH/KOH) & Baumes' : species.id === 'cold_oil_seeds' ? 'Huiles Pressées à Froid & Tourteaux Protéinés' : species.id === 'biogas_biofertilizer' ? 'Méthanisation Ferme (Biogaz) & Digestat NPK' : species.id === 'circular_farm_hub' ? 'Ferme Circulaire Intégrée & Calendrier 12 Mois' : species.id === 'animal_manure_fertilizer' ? 'Compostage Thermophile & Engrais NPK de Fumier' : species.id === 'charcoal_all_methods' ? 'Charbon de Bois, Briquettes Compressées & Biochar TLUD' : species.id === 'vinegar_probiotic_em' ? 'Vinaigre Naturel & Probiotiques EM1 / LAB' : species.id === 'fish_amino_acid' ? 'Acides Aminés Poisson FAA, Calcium WCA & Gélatine' : species.id === 'wool_yarn_mill' ? 'Filature Laine & Poils (Mini-Usine / Pédale) & Lanoline' : species.category === 'agro' ? 'Transformation Agroalimentaire' : species.id === 'hydraulic_ram_pump' ? 'Bélier Hydraulique 0 Électricité (Coup de Bélier)' : species.id === 'trompe_air_compressor' ? 'Compresseur Hydraulique Trompe (0 Électricité)' : species.id === 'vortex_cold_room' ? 'Chambre Froide à Tube Vortex Ranque-Hilsch' : species.id === 'vortex_hybrid_plant' ? 'Station Vortex Hybride Autonome (Exclusif 🔒)' : species.id === 'evaporative_cooler' ? 'Frigo Désert Évaporatif Sans Électricité (Zeer)' : species.id === 'solar_chimney_dryer' ? 'Séchoir Solaire à Tirage Thermique 0 Ventilateur' : species.id === 'olla_coil_irrigation' ? 'Pompe Spirale & Irrigation Enterrée Olla' : species.id === 'fog_dew_harvester' ? 'Collecteur Brouillard Raschel, Rosée & Puits Aérien' : species.id === 'thermal_egg_incubator' ? 'Couveuse Thermique Hybride (Zéro Coupure Électrique)' : species.category === 'offgrid' ? 'Ingénierie 0 Électricité & Vortex' : species.id === 'poultry_hatchery' ? 'Couvoir Automatique & Incubation Œufs Fécondés' : 'Élevage & Aviculture')
    : (species.id === 'aquaponics' ? 'Aquaponics (Integrated Aquaculture + Hydroponics FAO 589)' : species.id === 'mullet' ? 'Freshwater Mullet Farming & Polyculture' : species.id === 'eel' ? 'European Eel Fishery & RAS Farming (Algeria/Tunisia CITES)' : species.id === 'catfish_clarias' ? 'African Catfish Intensive Farming (Clarias)' : species.id === 'pikeperch_trout' ? 'Coldwater Rainbow Trout & Pikeperch Farming' : species.id === 'spirulina' ? 'Spirulina Microalgae Cultivation' : species.id === 'marine_fishing' ? 'Marine & Coastal Capture Fishery' : species.id === 'inland_fishing' ? 'Inland / Reservoir Capture Fishery' : species.id === 'mariculture' ? 'Blue Economy Marine Agriculture' : species.category === 'aquatic' ? 'Aquaculture' : species.id === 'snail' ? 'Heliciculture (Snail Farming)' : species.id === 'bsf_insects' ? 'Black Soldier Fly & Insect Protein' : species.id === 'vermicompost' ? 'Vermicomposting & Bio-Fertilizer' : species.category === 'specialty' ? 'Beekeeping' : species.id === 'hydroponics' ? 'Hydroponics & Sprouted Fodder (CEA)' : species.id === 'fruit_trees' ? 'Pomology & Fruit Orchards' : species.id === 'protected_vegetables' ? 'Greenhouse & Field Vegetables (ITCMI)' : species.category === 'crops' ? 'Mushrooms & Forage Crops' : species.id === 'cheese_making' ? 'Artisan & Industrial Cheese Making' : species.id === 'olive_oil' ? 'Cold-Pressed Olive Oil & Pomace' : species.id === 'dairy_butter_ghee' ? 'Natural Butter, Ghee & Cultured Dairy' : species.id === 'essential_oils' ? 'Essential Oils & Hydrosol Distillation' : species.id === 'agro_preserves' ? 'Solar Drying, Jams & Farm Pickling' : species.id === 'feed_pelleting' ? 'Feed Pelleting, Silage & UMMB Blocks' : species.id === 'bee_products' ? 'Value-Added Hive Products (Propolis & Royal Jelly)' : species.id === 'date_palm_processing' ? 'Date Palm Processing (Dibs Syrup, Paste, Vinegar)' : species.id === 'botanical_perfumery' ? 'Botanical Perfumery & Natural Fragrances' : species.id === 'natural_soap_cosmetics' ? 'Natural Soapmaking (NaOH/KOH) & Farm Balms' : species.id === 'cold_oil_seeds' ? 'Cold-Pressed Seed Oils & Protein Cake' : species.id === 'biogas_biofertilizer' ? 'Farm Biogas Digester & Liquid NPK Bio-Fertilizer' : species.id === 'circular_farm_hub' ? 'Circular Farm Loop Economics & 12-Month Calendar' : species.id === 'animal_manure_fertilizer' ? 'Thermophilic Animal Manure Compost & NPK Pellets' : species.id === 'charcoal_all_methods' ? 'Charcoal Retort Lump, Compressed Briquettes & TLUD Biochar' : species.id === 'vinegar_probiotic_em' ? 'Natural Vinegar & Farm EM1 / LAB Probiotics' : species.id === 'fish_amino_acid' ? 'Fish Amino Acid (FAA), Soluble Calcium WCA & Gelatin' : species.id === 'wool_yarn_mill' ? 'Wool & Fiber Spinning Mini-Mill (Yarn, Felt & Lanolin)' : species.category === 'agro' ? 'Agro-Processing & Dairy' : species.id === 'hydraulic_ram_pump' ? '0-Electricity Hydraulic Ram Pump (Water Hammer)' : species.id === 'trompe_air_compressor' ? 'Zero-Electricity Water Trompe Air Compressor' : species.id === 'vortex_cold_room' ? 'Vortex Tube Cold Room (Freon-Free Compressed Air)' : species.id === 'vortex_hybrid_plant' ? 'Hybrid Vortex Plant (Exclusive Flagship Blueprint 🔒)' : species.id === 'evaporative_cooler' ? 'Zero-Electricity Evaporative Desert Cooler' : species.id === 'solar_chimney_dryer' ? 'Natural-Draft Solar Chimney Crop Dryer' : species.id === 'olla_coil_irrigation' ? 'Spiral Coil Pump & Subsurface Clay Olla Irrigation' : species.id === 'fog_dew_harvester' ? 'Raschel Fog Mesh, Radiative Dew & Air-Well Harvester' : species.id === 'thermal_egg_incubator' ? 'Thermal Water-Jacket Hybrid Egg Incubator' : species.category === 'offgrid' ? 'Zero-Electricity Farm Engineering & Vortex' : species.id === 'poultry_hatchery' ? 'Poultry Hatchery & Egg Incubation' : 'Livestock / Poultry');

  const stockCountNote = isFeed
    ? (lang === 'ar'
        ? 'إجمالي تعداد القطيع / الحوض المائي'
        : lang === 'fr'
        ? 'Effectif total du cheptel / bassin'
        : 'Total Stock Population')
    : (lang === 'ar'
        ? 'عدد الوحدات / الدفعات التشغيلية'
        : lang === 'fr'
        ? 'Nombre total d\'unités / lots'
        : 'Total Units / Active Batches');

  const avgWeightNote = isFeed
    ? (lang === 'ar'
        ? 'متوسط الوزن الحي لكل رأس / وحدة'
        : lang === 'fr'
        ? 'Poids vif unitaire moyen'
        : 'Live Unit Weight')
    : (lang === 'ar'
        ? 'المعطى الأساسي المدخل للتشغيل'
        : lang === 'fr'
        ? 'Paramètre de référence saisi'
        : 'Primary Input Parameter');

  const biomassNote = isFeed
    ? (lang === 'ar'
        ? 'إجمالي وزن الكتلة الحية في المزرعة'
        : lang === 'fr'
        ? 'Biomasse vive totale du cheptel'
        : 'Total Herd / Pond Live Biomass')
    : (lang === 'ar'
        ? 'إجمالي السعة / الكمية الخام المعالجة'
        : lang === 'fr'
        ? 'Capacité / quantité brute totale'
        : 'Total Batch / System Capacity');

  const formulaProfileNote = isFeed
    ? (lang === 'ar'
        ? `${feedType.isCustom ? dict.customFormula : dict.standardFormula} (بروتين خام: ${formatNum(feedType.protein, 1)}% | طاقة: ${formatNum(feedType.energy, 0)} ك.كال/كجم)`
        : `${feedType.isCustom ? dict.customFormula : dict.standardFormula} (${feedType.protein}% CP / ${feedType.energy} kcal)`)
    : (feedDesc || speciesCategoryNote);

  const dailyDemandNote = isFeed
    ? (lang === 'ar'
        ? 'إجمالي استهلاك المزرعة اليومي من العلف'
        : lang === 'fr'
        ? 'Consommation journalière totale de l\'exploitation'
        : 'Full Farm Daily Consumption')
    : (lang === 'ar'
        ? 'الإجمالي المحسوب وفق ظروف التشغيل المدخلة'
        : lang === 'fr'
        ? 'Production totale calculée selon vos paramètres'
        : 'Total calculated output from operating specs');

  const singleUnitNote = isFeed
    ? (lang === 'ar'
        ? `~${formatNum(smallWeightVal, 0)} ${smallWeightUnit} / لكل رأس يومياً`
        : `~${formatNum(smallWeightVal, 0)} ${smallWeightUnit} / unit / day`)
    : `${formatNum(result.dailyFeedPerUnit, 3)} ${weightUnitStr} / ${speciesUnit}`;

  // Wait for fonts to be ready (with an 800ms race safety limit so it never blocks)
  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 800)),
      ]);
    } catch {}
  }

  // Host container positioned behind the main application UI at left: 0, top: 0 with exact dimensions
  const hostContainer = document.createElement('div');
  hostContainer.id = 'pdf-render-host-container';
  hostContainer.style.position = 'fixed';
  hostContainer.style.top = '0';
  hostContainer.style.left = '0';
  hostContainer.style.width = '794px';
  hostContainer.style.height = 'auto';
  hostContainer.style.zIndex = '-9999';
  hostContainer.style.pointerEvents = 'none';
  hostContainer.style.overflow = 'hidden';
  hostContainer.style.backgroundColor = '#ffffff';

  // Build the pure HTML element with strict inline CSS styles
  const reportEl = document.createElement('div');
  reportEl.id = 'print-rendered-pdf-container';
  reportEl.dir = dict.dir;
  reportEl.style.width = '794px'; // Standard A4 width at 96 DPI
  reportEl.style.backgroundColor = '#ffffff';
  reportEl.style.color = '#1f2937';
  reportEl.style.fontFamily = dict.fontFamily;
  reportEl.style.padding = '24px 28px';
  reportEl.style.boxSizing = 'border-box';
  reportEl.style.lineHeight = '1.45';

  reportEl.innerHTML = `
    <!-- Top Header Banner -->
    <div style="background: linear-gradient(135deg, #059669 0%, #047857 100%); border-radius: 10px; padding: 16px 20px; color: #ffffff; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 4px rgba(0,0,0,0.06);">
      <div>
        <div style="font-size: 24px; font-weight: 800; letter-spacing: -0.5px; line-height: 1.1;">
          ${dict.brand}
        </div>
        <div style="font-size: 14px; font-weight: 700; margin-top: 4px; color: #f0fdf4;">
          ${dict.reportTitle}
        </div>
        <div style="font-size: 10.5px; color: #d1fae5; margin-top: 2px;">
          ${dict.reportSubtitle}
        </div>
      </div>
      <div style="text-align: ${dict.dir === 'rtl' ? 'left' : 'right'}; font-size: 10px; color: #ecfdf5; border-left: ${dict.dir === 'rtl' ? 'none' : '1px solid rgba(255,255,255,0.2)'}; border-right: ${dict.dir === 'rtl' ? '1px solid rgba(255,255,255,0.2)' : 'none'}; padding-${dict.dir === 'rtl' ? 'right' : 'left'}: 14px;">
        <div style="font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; opacity: 0.85;">${dict.issuedAt}</div>
        <div style="font-weight: 700; font-size: 11px; margin-top: 2px;">${dateFormatted}</div>
        <div style="font-size: 10px; opacity: 0.9;">${timeFormatted}</div>
      </div>
    </div>

    <!-- Developer & Engineering Attribution Bar -->
    <div style="margin-top: 8px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 7px; padding: 7px 14px; display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: #475569;">
      <div>
        <span style="font-weight: 700; color: #1e293b;">${dict.devLabel}</span>
        <span style="font-weight: 600; color: #059669; margin: 0 4px;">${dict.devName}</span>
      </div>
      <div>
        <span style="margin: 0 6px;">📞 ${dict.devPhone}</span>
        <span style="margin: 0 6px;">✉️ ${dict.devEmail}</span>
      </div>
    </div>

    <!-- Hero Calculation Highlight Box -->
    <div style="margin-top: 12px; background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 10px; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <div style="font-size: 11px; font-weight: 800; color: #166534; letter-spacing: 0.5px;">
          ${dict.heroBadge}
        </div>
        <div style="font-size: 30px; font-weight: 900; color: #059669; line-height: 1.2; margin-top: 2px;">
          ${formatNum(result.dailyFeedTotal, 3)} <span style="font-size: 18px; font-weight: 700;">${weightUnitStr} / ${dict.perDay}</span>
        </div>
        <div style="font-size: 11px; color: #374151; margin-top: 3px; font-weight: 500;">
          ${dict.perUnitDaily} <strong style="color: #111827;">${formatNum(result.dailyFeedPerUnit, 3)} ${weightUnitStr}</strong> (~<strong>${formatNum(smallWeightVal, 0)} ${smallWeightUnit}</strong>)
        </div>
      </div>
      <div style="display: flex; gap: 12px; text-align: center;">
        <div style="background: #ffffff; border: 1px solid #bbf7d0; border-radius: 8px; padding: 8px 14px;">
          <div style="font-size: 9.5px; color: #64748b; font-weight: 600;">${dict.fcrLabel}</div>
          <div style="font-size: 16px; font-weight: 800; color: #047857; margin-top: 2px;">${formatNum(result.fcr, 2)}</div>
        </div>
        <div style="background: #ffffff; border: 1px solid #bbf7d0; border-radius: 8px; padding: 8px 14px;">
          <div style="font-size: 9.5px; color: #64748b; font-weight: 600;">${dict.efficiencyLabel}</div>
          <div style="font-size: 16px; font-weight: 800; color: #047857; margin-top: 2px;">${(species.id === 'dairy_cow' || species.id === 'dairy_goat') ? `${formatNum(1 / result.fcr, 2)} ${lang === 'ar' ? 'كجم/كجم' : 'kg/kg'}` : `${formatNum(result.feedConversionEfficiency, 1)}%`}</div>
        </div>
        <div style="background: #ffffff; border: 1px solid #bbf7d0; border-radius: 8px; padding: 8px 14px;">
          <div style="font-size: 9.5px; color: #64748b; font-weight: 600;">${dict.mealsLabel}</div>
          <div style="font-size: 16px; font-weight: 800; color: #047857; margin-top: 2px;">${result.feedingFrequency} ${dict.mealsUnit}</div>
        </div>
      </div>
    </div>

    <!-- Section 1: Lot & Stock Parameters Table -->
    <div style="margin-top: 14px;">
      <div style="font-size: 12px; font-weight: 800; color: #0f766e; margin-bottom: 6px;">
        ${dict.section1Title}
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 10.5px; text-align: ${dict.dir === 'rtl' ? 'right' : 'left'};">
        <thead>
          <tr style="background: #047857; color: #ffffff;">
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 30%; font-weight: 700;">${dict.colParameter}</th>
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 30%; font-weight: 700;">${dict.colValue}</th>
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 40%; font-weight: 700;">${dict.colDetails}</th>
          </tr>
        </thead>
        <tbody>
          <tr style="background: #ffffff;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.speciesLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700; color: #047857;">${speciesName}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${speciesCategoryNote}</td>
          </tr>
          <tr style="background: #f9fafb;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.stockCountLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700;">${formatNum(safeCount, 0)} ${speciesUnit}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${stockCountNote}</td>
          </tr>
          <tr style="background: #ffffff;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.avgWeightLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700;">${formatNum(safeWeight, 2)} ${inputUnitStr}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${avgWeightNote}</td>
          </tr>
          <tr style="background: #f9fafb;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.biomassLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700; color: #047857;">${formatNum(Number(totalBiomass), 1)} ${inputUnitStr}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${biomassNote}</td>
          </tr>
          <tr style="background: #ffffff;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.feedFormulaLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700;">${feedName}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${formulaProfileNote}</td>
          </tr>
          <tr style="background: #f9fafb;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.fcrMetricLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 800; color: #059669;">${formatNum(result.fcr, 2)}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${dict.fcrFormulaNote}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Section 2: Daily Allocation & Schedule Table -->
    <div style="margin-top: 14px;">
      <div style="font-size: 12px; font-weight: 800; color: #0f766e; margin-bottom: 6px;">
        ${dict.section2Title}
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 10.5px; text-align: ${dict.dir === 'rtl' ? 'right' : 'left'};">
        <thead>
          <tr style="background: #047857; color: #ffffff;">
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 30%; font-weight: 700;">${dict.colParameter}</th>
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 30%; font-weight: 700;">${dict.colValue}</th>
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 40%; font-weight: 700;">${dict.colDetails}</th>
          </tr>
        </thead>
        <tbody>
          <tr style="background: #ffffff;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.totalDailyDemandLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 800; color: #059669;">${formatNum(result.dailyFeedTotal, 3)} ${weightUnitStr}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${dailyDemandNote}</td>
          </tr>
          <tr style="background: #f9fafb;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.singleUnitRationLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700;">${formatNum(result.dailyFeedPerUnit, 3)} ${weightUnitStr}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${singleUnitNote}</td>
          </tr>
          <tr style="background: #ffffff;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.mealDistributionLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700;">${result.feedingFrequency} ${dict.mealsUnit}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${dict.perMealAmountLabel}: <strong>${formatNum(result.feedPerMealTotal, 3)} ${weightUnitStr}</strong></td>
          </tr>
          <tr style="background: #f9fafb;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.timingsLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700; color: #0f766e;" colspan="2">
              ${result.feedingTimes.join('   •   ')}
            </td>
          </tr>
          ${
            isFeed
              ? `<tr style="background: #ffffff;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.nutritionalIntakeLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700;" colspan="2">
              ${formatNum(result.dailyProtein, 2)} ${dict.proteinUnit}   |   ${formatNum(result.dailyEnergy, 2)} ${dict.energyUnit}
            </td>
          </tr>`
              : `<tr style="background: #ffffff;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${domainUi.efficiencyLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700;" colspan="2">
              ${formatNum(result.feedConversionEfficiency, 1)}%   |   ${domainUi.factorLabel}: ${formatNum(result.fcr, 2)}
            </td>
          </tr>`
          }
          ${
            result.dailyCost
              ? `
          <tr style="background: #ecfdf5;">
            <td style="padding: 6px 10px; border: 1px solid #bbf7d0; font-weight: 700; color: #166534;">${dict.estimatedCostLabel}</td>
            <td style="padding: 6px 10px; border: 1px solid #bbf7d0; font-weight: 800; color: #047857;">${currencyCode} ${formatNum(result.dailyCost, 2)} ${dict.dailyCostSuffix}</td>
            <td style="padding: 6px 10px; border: 1px solid #bbf7d0; color: #15803d; font-weight: 600;">
              ${result.monthlyCost ? `${currencyCode} ${formatNum(result.monthlyCost, 2)} ${dict.monthlyCostSuffix}` : ''}
            </td>
          </tr>`
              : ''
          }
        </tbody>
      </table>
    </div>

    <!-- Section 3: Feed Nutritional Analysis OR Domain Technical Specs -->
    ${
      isFeed
        ? `<div style="margin-top: 14px;">
      <div style="font-size: 12px; font-weight: 800; color: #0f766e; margin-bottom: 6px;">
        ${dict.section3Title}
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 10.5px; text-align: ${dict.dir === 'rtl' ? 'right' : 'left'};">
        <thead>
          <tr style="background: #047857; color: #ffffff;">
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 30%; font-weight: 700;">${dict.colNutrient}</th>
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 25%; font-weight: 700;">${dict.colNutrientVal}</th>
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 45%; font-weight: 700;">${dict.colBiologicalRole}</th>
          </tr>
        </thead>
        <tbody>
          <tr style="background: #ffffff;">
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.crudeProtein}</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 700; color: #047857;">${feedType.protein}%</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${dict.crudeProteinRole}</td>
          </tr>
          <tr style="background: #f9fafb;">
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.metabolizableEnergy}</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 700; color: #047857;">${feedType.energy} kcal/kg</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${dict.metabolizableEnergyRole}</td>
          </tr>
          ${
            feedType.fat !== undefined
              ? `
          <tr style="background: #ffffff;">
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.crudeFat}</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 700; color: #047857;">${feedType.fat}%</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${dict.crudeFatRole}</td>
          </tr>`
              : ''
          }
          <tr style="background: ${feedType.fat !== undefined ? '#f9fafb' : '#ffffff'};">
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.crudeFiber}</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 700;">${feedType.fiber}%</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${dict.crudeFiberRole}</td>
          </tr>
          <tr style="background: ${feedType.fat !== undefined ? '#ffffff' : '#f9fafb'};">
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.moisture}</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 700;">${feedType.moisture}%</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${dict.moistureRole}</td>
          </tr>
          <tr style="background: ${feedType.fat !== undefined ? '#f9fafb' : '#ffffff'};">
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 600;">${dict.mineralAsh}</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 700;">${feedType.ash}%</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; color: #4b5563;">${dict.mineralAshRole}</td>
          </tr>
        </tbody>
      </table>
    </div>`
        : `<div style="margin-top: 14px;">
      <div style="font-size: 12px; font-weight: 800; color: #0f766e; margin-bottom: 6px;">
        ${dict.section3Title}
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 10.5px; text-align: ${dict.dir === 'rtl' ? 'right' : 'left'};">
        <thead>
          <tr style="background: #047857; color: #ffffff;">
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 32%; font-weight: 700;">${dict.colParameter}</th>
            <th style="padding: 6px 10px; border: 1px solid #047857; width: 68%; font-weight: 700;">${dict.colDetails}</th>
          </tr>
        </thead>
        <tbody>
          <tr style="background: #ffffff;">
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; font-weight: 700; color: #047857;">${feedName}</td>
            <td style="padding: 6px 10px; border: 1px solid #e5e7eb; color: #374151;">${feedDesc || speciesCategoryNote}</td>
          </tr>
          ${(result.engineNotes || [])
            .map(
              (note, idx) => `<tr style="background: ${idx % 2 === 0 ? '#f9fafb' : '#ffffff'};">
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; font-weight: 600;">#${idx + 1}</td>
            <td style="padding: 5px 10px; border: 1px solid #e5e7eb; color: #374151;">${escapeHtml(note)}</td>
          </tr>`
            )
            .join('')}
          <tr style="background: #fffbeb;">
            <td style="padding: 6px 10px; border: 1px solid #fde68a; font-weight: 700; color: #92400e;">${escapeHtml(domainUi.safetyTitle)}</td>
            <td style="padding: 6px 10px; border: 1px solid #fde68a; color: #78350f;">${escapeHtml(domainUi.safetyText)}</td>
          </tr>
        </tbody>
      </table>
    </div>`
    }

    <!-- Bottom Footer Bar -->
    <div style="margin-top: 18px; padding-top: 10px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; font-size: 9.5px; color: #64748b;">
      <div>
        ${dict.footerTagline}
      </div>
      <div>
        ${dict.pageNumber}
      </div>
    </div>
  `;

  hostContainer.appendChild(reportEl);
  document.body.appendChild(hostContainer);

  const cleanSpecies = species.id.replace(/[^a-zA-Z0-9_-]/g, '_');
  const dateStr = now.toISOString().slice(0, 10);
  const fileName = `SmartFeedCalculator_Report_${cleanSpecies}_${lang}_${dateStr}.pdf`;

  try {
    // Timeout race: 3200ms for mobile devices
    const renderCanvas = html2canvas(reportEl, {
      scale: 1.8,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: 794,
      windowWidth: 794,
      x: 0,
      y: 0,
      scrollX: 0,
      scrollY: 0,
    });

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Canvas render timeout')), 3200)
    );

    const canvas = await Promise.race([renderCanvas, timeoutPromise]);

    // Clean up temporary DOM element safely
    try {
      if (document.body.contains(hostContainer)) {
        document.body.removeChild(hostContainer);
      }
    } catch {}

    if (!canvas || !canvas.width || !canvas.height) {
      throw new Error('Canvas render produced zero dimensions');
    }

    // Create jsPDF A4 document
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const imgHeight = (canvas.height * pageWidth) / canvas.width;

    // Draw the high-res crisp image fitting perfectly onto the A4 page
    doc.addImage(imgData, 'JPEG', 0, 0, pageWidth, Math.min(imgHeight, pageHeight));

    const blob = doc.output('blob');
    const blobUrl = URL.createObjectURL(blob);

    // Call universal cross-device downloader (Web Share API on mobile, direct download on PC)
    const exportRes = await universalSaveOrShare({
      blob,
      filename: fileName,
      title: dict.reportTitle,
      text: `${dict.reportTitle} - Smart Feed Calculator`,
      mimeType: 'application/pdf',
    });

    return {
      success: true,
      method: exportRes.actionTaken,
      blob,
      blobUrl,
      previewImageUrl: imgData,
      fileName,
      actionMessage: exportRes.message,
      file: exportRes.file,
      dataUrl: exportRes.dataUrl,
    };
  } catch (err) {
    console.warn('html2canvas rasterization failed, using native jsPDF fallback:', err);
    try {
      if (document.body.contains(hostContainer)) {
        document.body.removeChild(hostContainer);
      }
    } catch {}

    // Fallback: Generate a clean vector/text PDF directly using native jsPDF
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });
    const pageWidth = doc.internal.pageSize.getWidth();

    // Top Header Banner
    doc.setFillColor(5, 150, 105);
    doc.rect(10, 10, pageWidth - 20, 22, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(15);
    doc.text('Smart Feed Calculator', 15, 20);
    doc.setFontSize(9.5);
    doc.text(isFeed ? 'Smart Feeding & Nutrition Calculation Report' : `${species.nameEn || species.id} — Technical Calculation Report`, 15, 26);

    // Meta attribution
    doc.setTextColor(51, 65, 85);
    doc.setFontSize(8.5);
    doc.text(`Freelance Developer: ZAKARYA Bessioud (+213655870392) | ${dateFormatted} - ${timeFormatted}`, 15, 38);

    // Card highlight
    doc.setFillColor(240, 253, 244);
    doc.setDrawColor(134, 239, 172);
    doc.roundedRect(10, 44, pageWidth - 20, 26, 2, 2, 'FD');
    doc.setTextColor(5, 150, 105);
    doc.setFontSize(16);
    doc.text(`${formatNum(result.dailyFeedTotal, 3)} ${weightUnitStr} / day`, 15, 56);
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(
      isFeed
        ? `Per Unit: ${formatNum(result.dailyFeedPerUnit, 3)} ${weightUnitStr} | FCR: ${formatNum(result.fcr, 2)} | Frequency: ${result.feedingFrequency} meals/day`
        : `Per Unit: ${formatNum(result.dailyFeedPerUnit, 3)} ${weightUnitStr} | Factor: ${formatNum(result.fcr, 2)} | Stages: ${result.feedingFrequency}/day`,
      15,
      64
    );

    // Section 1: Parameters
    doc.setTextColor(15, 118, 110);
    doc.setFontSize(10.5);
    doc.text(isFeed ? '1. Herd & Aquaculture Parameters' : '1. Project & Process Parameters', 10, 78);
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(8.5);
    doc.text(`• System / Item: ${species.nameEn || speciesName}`, 12, 85);
    doc.text(`• Count / Capacity: ${formatNum(safeCount, 0)} ${species.unitEn || speciesUnit}`, 12, 91);
    doc.text(`• Reference Weight / Value: ${formatNum(safeWeight, 2)} ${inputUnitStr}`, 12, 97);
    doc.text(`• Total Volume / Mass: ${formatNum(Number(totalBiomass), 1)} ${inputUnitStr}`, 12, 103);
    doc.text(`• ${isFeed ? 'Feed Formula' : 'Selected Method'}: ${feedType.nameEn || feedName}`, 12, 109);

    // Section 2: Output & Schedule
    doc.setTextColor(15, 118, 110);
    doc.setFontSize(10.5);
    doc.text(isFeed ? '2. Feeding Distribution & Nutritional Intake' : '2. Production Output & Operational Schedule', 10, 122);
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(8.5);
    doc.text(`• ${isFeed ? 'Total Daily Demand' : 'Calculated Daily Output'}: ${formatNum(result.dailyFeedTotal, 3)} ${weightUnitStr}`, 12, 129);
    doc.text(`• ${isFeed ? 'Individual Ration' : 'Per Unit Output'}: ${formatNum(result.dailyFeedPerUnit, 3)} ${weightUnitStr}/day`, 12, 135);
    doc.text(`• ${isFeed ? 'Daily Feeding Schedule' : 'Daily Schedule'}: ${result.feedingFrequency} (${formatNum(result.feedPerMealTotal, 3)} ${weightUnitStr} per step)`, 12, 141);
    doc.text(`• Timings: ${result.feedingTimes.join('   •   ')}`, 12, 147);
    if (isFeed) {
      doc.text(`• Daily Intake: ${formatNum(result.dailyProtein, 2)} kg protein | ${formatNum(result.dailyEnergy, 2)} Mcal energy`, 12, 153);
    } else {
      doc.text(`• Efficiency: ${formatNum(result.feedConversionEfficiency, 1)}% | Factor: ${formatNum(result.fcr, 2)}`, 12, 153);
    }
    if (result.dailyCost) {
      doc.text(`• Estimated Cost: ${currencyCode} ${formatNum(result.dailyCost, 2)} daily | ${currencyCode} ${formatNum(result.monthlyCost, 2)} monthly`, 12, 159);
    }

    // Section 3: Nutritional Profile OR Technical Notes
    doc.setTextColor(15, 118, 110);
    doc.setFontSize(10.5);
    if (isFeed) {
      doc.text('3. Feed Nutritional Guaranteed Profile', 10, 172);
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(8.5);
      doc.text(`• Crude Protein: ${feedType.protein}%`, 12, 179);
      doc.text(`• Metabolizable Energy: ${feedType.energy} kcal/kg`, 12, 185);
      if (feedType.fat !== undefined) {
        doc.text(`• Crude Fat: ${feedType.fat}%`, 12, 191);
      }
      doc.text(`• Crude Fiber: ${feedType.fiber}% | Moisture: ${feedType.moisture}% | Ash: ${feedType.ash}%`, 12, 197);
    } else {
      doc.text('3. Technical Method Details & Engineering Notes', 10, 172);
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(8.5);
      const descLine = (feedType.descriptionEn || '').slice(0, 110);
      if (descLine) {
        doc.text(`• Method: ${descLine}`, 12, 179);
      }
      (result.engineNotes || []).slice(0, 5).forEach((note, idx) => {
        doc.text(`• ${note.slice(0, 110)}`, 12, 186 + idx * 6);
      });
    }

    // Footer note
    doc.setDrawColor(226, 232, 240);
    doc.line(10, 278, pageWidth - 10, 278);
    doc.setTextColor(148, 163, 184);
    doc.setFontSize(7.5);
    doc.text('Smart Feed Calculator | Smart Feed Calculation System | Developer: ZAKARYA Bessioud (+213655870392)', 10, 283);

    const fallbackBlob = doc.output('blob');
    const fallbackBlobUrl = URL.createObjectURL(fallbackBlob);

    const exportRes = await universalSaveOrShare({
      blob: fallbackBlob,
      filename: fileName,
      title: dict.reportTitle,
      mimeType: 'application/pdf',
    });

    return {
      success: true,
      method: exportRes.actionTaken,
      blob: fallbackBlob,
      blobUrl: fallbackBlobUrl,
      fileName,
      actionMessage: exportRes.message,
      file: exportRes.file,
      dataUrl: exportRes.dataUrl,
    };
  }
}
