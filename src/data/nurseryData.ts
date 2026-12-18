import { Language } from '../types';

export type NurseryTabId =
  | 'setup'
  | 'propagation'
  | 'substrates'
  | 'fertigation'
  | 'protection'
  | 'economics';

export type PropagationMethodId = 'cuttings' | 'grafting' | 'seeds' | 'layering';

export interface NurseryText {
  ar: string;
  en: string;
  fr: string;
}

export function nt(text: NurseryText, lang: Language): string {
  if (lang === 'ar') return text.ar;
  if (lang === 'fr') return text.fr;
  return text.en;
}

export function nPick(lang: Language, ar: string, en: string, fr?: string): string {
  if (lang === 'ar') return ar;
  if (lang === 'fr') return fr || en;
  return en;
}

// =========================================================================
// 1. NURSERY SETUP & BIOSECURITY ZONES
// =========================================================================
export interface BiosecurityZone {
  id: string;
  order: number;
  riskLevel: 'low' | 'medium' | 'high' | 'transition';
  title: NurseryText;
  purpose: NurseryText;
  specs: NurseryText[];
}

export const NURSERY_ZONES: BiosecurityZone[] = [
  {
    id: 'zone_admin',
    order: 1,
    riskLevel: 'low',
    title: {
      ar: 'المنطقة 1: الاستقبال والإدارة والمنطقة العازلة',
      en: 'Zone 1: Reception, Office & Buffer Area',
      fr: 'Zone 1 : Accueil, Bureau & Zone Tampon',
    },
    purpose: {
      ar: 'فصل الزوار والمركبات الخارجية عن النباتات ومنع دخول التربة والآفات عبر الإطارات والأحذية.',
      en: 'Separate external visitors and trucks from clean plant bays to stop soil-borne pests.',
      fr: 'Séparer les visiteurs et véhicules externes des plants pour bloquer les pathogènes du sol.',
    },
    specs: [
      {
        ar: 'موقف سيارات ومنصة تحميل خارجية مع رصيف خرساني يسهل غسله وتعقيمه.',
        en: 'External parking and concrete loading dock designed for easy washing.',
        fr: 'Parking externe et quai bétonné facile à nettoyer et désinfecter.',
      },
      {
        ar: 'حوض تطهير للأحذية (Footbath) ومغسلة يدين قبل بوابة الدخول إلى المشتلة.',
        en: 'Footbath disinfection tray and hand-washing station at the entry gate.',
        fr: 'Pédiluve désinfectant et point de lavage des mains avant l’entrée.',
      },
      {
        ar: 'منطقة حجر صحي منفصلة (Quarantine) لعزل أي أصول أو أمهات مستوردة مدة 14–21 يوماً.',
        en: 'Isolated quarantine bay holding newly brought stock/mother plants for 14–21 days.',
        fr: 'Zone de quarantaine isolée (14–21 jours) pour tout nouveau lot introduit.',
      },
    ],
  },
  {
    id: 'zone_propagation',
    order: 2,
    riskLevel: 'medium',
    title: {
      ar: 'المنطقة 2: تحضير الوسائط والإكثار والإنبات',
      en: 'Zone 2: Media Prep, Propagation & Germination',
      fr: 'Zone 2 : Préparation des Substrats & Multiplication',
    },
    purpose: {
      ar: 'أعلى منطقة حساسية للنظافة: خلط الوسائط المعقمة، البذر، تجهيز العقل، والتطعيم.',
      en: 'Strictest sanitation area: sterile substrate mixing, sowing, cutting prep, and grafting.',
      fr: 'Zone la plus sensible : mélange stérile, semis, bouturage et greffage.',
    },
    specs: [
      {
        ar: 'أرضية إسمنتية أو حصوية مغطاة بغطاء أرضي مانع للأعشاب (Ground Cover) بميل صرف 1%–2%.',
        en: 'Concrete or weed-mat gravel floor graded at 1–2% slope for rapid drainage.',
        fr: 'Sol bétonné ou bâche hors-sol sur gravier avec pente de drainage 1 à 2 %.',
      },
      {
        ar: 'غرفة إنبات أو أنفاق دافئة (22–26°م) مع رذاذ ضبابي (Mist) لرطوبة 80%–90% للعقل.',
        en: 'Germination bay or warm mist tunnels (22–26°C, 80–90% RH for cuttings).',
        fr: 'Chambre de germination ou tunnel brumisé (22–26 °C, 80–90 % HR).',
      },
      {
        ar: 'مخزن مظلل جاف للبيتموس والبيرليت والأسمدة والبذور بعيداً عن الرطوبة والشمس.',
        en: 'Dry shaded store for peat, perlite, seeds, and water-soluble fertilizers.',
        fr: 'Local sec et ombragé pour tourbe, perlite, semences et engrais solubles.',
      },
    ],
  },
  {
    id: 'zone_growing',
    order: 3,
    riskLevel: 'high',
    title: {
      ar: 'المنطقة 3: بيوت التربية المحمية والشبك الحشري',
      en: 'Zone 3: Protected Growing & Insect-Proof Houses',
      fr: 'Zone 3 : Serres d’Élevage & Filets Anti-Insectes',
    },
    purpose: {
      ar: 'تربية الشتلات المطعمة والمبذورة فوق طاولات مرتفعة محمية من الفيروسات والآفات الناقلة.',
      en: 'Raise seedlings and grafted saplings on raised benches protected from virus vectors.',
      fr: 'Élever les plants sur tables surélevées à l’abri des insectes vecteurs.',
    },
    specs: [
      {
        ar: 'شبك حشري كثافة 40–50 Mesh على جميع الفتحات مع باب مزدوج (Airlock) لمنع الذبابة البيضاء والمن والتربس.',
        en: '40–50 mesh insect-proof netting on vents plus double-door airlock entry.',
        fr: 'Filet anti-insectes 40–50 mesh sur les ouvertures et sas à double porte.',
      },
      {
        ar: 'طاولات تربية شبكية مرتفعة (75–85 سم) لمنع ملامسة الجذور للأرض وحدوث التقليم الهوائي للجذور.',
        en: 'Raised mesh benches (75–85 cm high) preventing soil contact and enabling air-pruning.',
        fr: 'Tables grillagées surélevées (75–85 cm) pour l’auto-cernage racinaire à l’air.',
      },
      {
        ar: 'نسبة تظليل صيفية 30%–50% للخضر و50%–70% لشتلات الظل والزيتون الحديثة في المناطق الحارة.',
        en: '30–50% shade screen for vegetables; 50–70% for young cuttings in hot regions.',
        fr: 'Ombrage 30–50 % pour légumes ; 50–70 % pour jeunes boutures en climat chaud.',
      },
    ],
  },
  {
    id: 'zone_hardening',
    order: 4,
    riskLevel: 'transition',
    title: {
      ar: 'المنطقة 4: التقسية والتأقلم قبل التسليم (Hardening-Off)',
      en: 'Zone 4: Hardening-Off & Dispatch Zone',
      fr: 'Zone 4 : Endurcissement & Expédition',
    },
    purpose: {
      ar: 'تعويد الشتلات تدريجياً على الشمس والرياح ونقص الرطوبة لمدة 7–10 أيام قبل الزراعة الحقلية.',
      en: 'Acclimate tender seedlings to sun, wind, and mild water stress 7–10 days before planting.',
      fr: 'Habituer progressivement les plants au soleil et au vent 7–10 jours avant la vente.',
    },
    specs: [
      {
        ar: 'مظلات شبكية خفيفة مفتوحة الجوانب (20%–30% تظليل أو شمس كاملة تدريجياً).',
        en: 'Open-sided light shade bay (20–30% stepping down to full ambient sun).',
        fr: 'Ombrière ouverte sur les côtés (20–30 % puis plein soleil progressif).',
      },
      {
        ar: 'مصفوفة فرز وتدريج لإبعاد الشتلات الضعيفة أو المصابة قبل التعبئة والتسليم.',
        en: 'Grading bench to cull weak or off-type plants prior to customer dispatch.',
        fr: 'Table de tri pour écarter les plants faibles ou non conformes avant départ.',
      },
      {
        ar: 'مصدات رياح خارجية طبيعية أو صناعية بارتفاع 2–3 م تحمي المشتلة من الرياح الساخنة والغبار.',
        en: 'Windbreaks (2–3 m tall permeable screen/trees) shielding from hot dusty winds.',
        fr: 'Brise-vent perméable (2–3 m) protégeant contre les vents chauds et la poussière.',
      },
    ],
  },
];

// =========================================================================
// 2. PLANT PROPAGATION GUIDE (CUTTINGS - GRAFTING - SEEDS - LAYERING)
// =========================================================================
export interface PropagationSpeciesGuide {
  id: string;
  name: NurseryText;
  methods: PropagationMethodId[];
  bestSeason: NurseryText;
  rootstockOrMedia: NurseryText;
  hormonePpm: string;
  tempAndRh: string;
  daysToSuccess: string;
  tip: NurseryText;
}

export const PROPAGATION_METHODS: {
  id: PropagationMethodId;
  label: NurseryText;
  summary: NurseryText;
  criticalSteps: NurseryText[];
}[] = [
  {
    id: 'cuttings',
    label: { ar: 'العقل (Cuttings)', en: 'Cuttings', fr: 'Bouturage' },
    summary: {
      ar: 'إكثار خضري يطابق الأم تماماً: عقل غضة، نصف متخشبة، أو متخشبة مع هرمون IBA ورذاذ ضبابي.',
      en: 'True-to-type clonal propagation: softwood, semi-hardwood, or hardwood with IBA rooting hormone.',
      fr: 'Multiplication conforme à la plante mère : boutures herbacées, semi-aoûtées ou aoûtées avec IBA.',
    },
    criticalSteps: [
      {
        ar: 'اختر أفرعاً من أمهات سليمة خالية من الفيروسات (طول 10–20 سم مع 2–4 عقد).',
        en: 'Harvest 10–20 cm disease-free shoots with 2–4 nodes from certified mother blocks.',
        fr: 'Prélever des rameaux sains de 10–20 cm (2–4 nœuds) sur pieds mères certifiés.',
      },
      {
        ar: 'قص مائل أسفل العقدة مباشرة بأداة معقمة وأزل الأوراق السفلية مع إبقاء ورقتين مقصوصتين نصفياً لتقليل النتح.',
        en: 'Make a clean angled cut below a node; strip lower leaves and halve top leaves to cut transpiration.',
        fr: 'Coupe nette sous un nœud, suppression des feuilles basses et demi-limbe en haut.',
      },
      {
        ar: 'اغمس القاعدة في هرمون IBA (غضة 500–1500، نصف متخشبة 3000–5000، متخشبة 8000–10000 ppm) لمدة 3–5 ثوانٍ.',
        en: 'Quick-dip base in IBA (softwood 500–1,500; semi-hardwood 3,000–5,000; hardwood 8,000–10,000 ppm) for 3–5 s.',
        fr: 'Trempage rapide dans IBA (500–1 500 / 3 000–5 000 / 8 000–10 000 ppm selon le bois).',
      },
      {
        ar: 'اغرس في وسط جيد التهوية (50% بيتموس أو كوكوبيت + 40% بيرليت خشن + 10% فيرميكوليت) بدرجة 22–26°م ورطوبة 85%.',
        en: 'Stick in airy media (50% peat/coir + 40% coarse perlite + 10% vermiculite) at 22–26°C, 85% RH.',
        fr: 'Piquer en substrat aéré (50 % tourbe/coco + 40 % perlite + 10 % vermiculite) à 22–26 °C, 85 % HR.',
      },
    ],
  },
  {
    id: 'grafting',
    label: { ar: 'التطعيم (Grafting)', en: 'Grafting & Budding', fr: 'Greffage & Écussonnage' },
    summary: {
      ar: 'دمج طُعم من صنف ممتاز على أصل مقاوم للجفاف والملوحة والأمراض مع تطابق طبقة الكامبيوم.',
      en: 'Unite a high-yielding scion onto a resilient rootstock by aligning both cambium layers tightly.',
      fr: 'Associer un greffon performant sur un porte-greffe résistant par contact précis du cambium.',
    },
    criticalSteps: [
      {
        ar: 'تأكد من التوافق النباتي بين الأصل والطُعم ومن تقارب السُّمك (خاصة التطعيم اللساني والقلمي).',
        en: 'Confirm botanical compatibility and matched stem diameter between rootstock and scion.',
        fr: 'Vérifier la compatibilité botanique et la concordance des diamètres.',
      },
      {
        ar: 'طابقة الكامبيوم (الطبقة الخضراء أسفل اللحاء) على جانب واحد على الأقل، أو على الجانبين معاً لتسريع الالتحام.',
        en: 'Align green cambium rings firmly on at least one side (both sides ideally for fast callus).',
        fr: 'Aligner fermement les couches de cambium pour accélérer la soudure (cal).',
      },
      {
        ar: 'الربط المحكم بشريط التطعيم (Parafilm/PVC) وتغطية الجرح المكشوف بشمع تطعيم لمنع الجفاف ودخول الفطريات.',
        en: 'Wrap tightly with budding/grafting tape and seal cut tips with wax to prevent drying.',
        fr: 'Ligaturer au ruban spécial et mastiquer la plaie pour éviter le dessèchement.',
      },
      {
        ar: 'أزل السرطانات (الأفرع الخارجة من الأصل أسفل منطقة التطعيم) فور ظهورها، وفك الرباط بعد الالتحام لمنع الخنق.',
        en: 'Rub off rootstock suckers promptly and loosen/remove tape once union heals to avoid girdling.',
        fr: 'Supprimer les rejets du porte-greffe et desserrer la ligature après reprise.',
      },
    ],
  },
  {
    id: 'seeds',
    label: { ar: 'البذور (Seeds)', en: 'Seed Sowing', fr: 'Semis en Plaques' },
    summary: {
      ar: 'إكثار اقتصادي واسع للخضروات والأصول المثمرة يعتمد على التعقيم والعمق الدقيق والحرارة الثابتة.',
      en: 'High-volume propagation for vegetables and rootstocks requiring sterile media, depth control, and warmth.',
      fr: 'Production massive de plants maraîchers et porte-greffes en substrat sain et chaud.',
    },
    criticalSteps: [
      {
        ar: 'استعمل بذوراً معتمدة وموثوقة نسبة إنباتها ≥ 85%؛ لبعض بذور الأشجار (لوز، زيتون، خوخ) طبّق التنضيد البارد (Stratification) عند 4°م.',
        en: 'Use certified seed (≥85% germ); cold-stratify dormant stone-fruit/almond pits at 4°C.',
        fr: 'Utiliser des semences certifiées (≥85 %) ; stratifier au froid (4 °C) les noyaux dormants.',
      },
      {
        ar: 'قاعدة العمق: يُزرع البذر على عمق يساوي 2–3 أضعاف سُّمك البذرة (البذور الدقيقة جداً تبقى شبه سطحية).',
        en: 'Depth rule: sow at 2–3× seed thickness; tiny seeds require very light vermiculite dusting.',
        fr: 'Règle de profondeur : 2 à 3 fois l’épaisseur de la graine.',
      },
      {
        ar: 'املأ الصواني برفق دون ضغط شديد يحبس الأكسجين؛ رطّب قبل البذر ثم غطِّ بطبقة رقيقة من الفيرميكوليت.',
        en: 'Fill trays gently without compaction; pre-moisten and cap with a thin vermiculite layer.',
        fr: 'Remplir les plaques sans tasser ; pré-humidifier puis couvrir finement de vermiculite.',
      },
      {
        ar: 'احمِ مرحلة البادرات من ذبول البادرات بتجنب الري المسائي وضبط EC تحت 1.0 mS/cm.',
        en: 'Prevent damping-off by avoiding late-day irrigation and keeping media EC below 1.0 mS/cm.',
        fr: 'Éviter la fonte des semis : pas d’arrosage tardif le soir et EC < 1,0 mS/cm.',
      },
    ],
  },
  {
    id: 'layering',
    label: { ar: 'الترقيد الهوائي والأرضي', en: 'Layering & Air-Layering', fr: 'Marcottage Aérien & Simple' },
    summary: {
      ar: 'مناسب للأشجار صعبة التجذير بالعقل مثل التين والرمان والليتشي والليمون حيث يبقى الفرع متصلاً بالأم حتى يجذّر.',
      en: 'Ideal for hard-to-root woody species (fig, pomegranate, citrus) while still nourished by the mother tree.',
      fr: 'Idéal pour espèces difficiles à bouturer (figuier, grenadier, agrumes) restant reliées à la mère.',
    },
    criticalSteps: [
      {
        ar: 'اختر فرعاً عمره سنة بقطر 1–2 سم وأجرِ تحليقاً لحائياً بعرض 1.5–2 سم دون جرح الخشب الداخلي.',
        en: 'Select a 1-year shoot (1–2 cm thick) and remove a 1.5–2 cm bark ring down to clean wood.',
        fr: 'Choisir un rameau d’un an (1–2 cm) et enlever un anneau d’écorce de 1,5–2 cm.',
      },
      {
        ar: 'امسح الحلقة العلوية بمسحة خفيفة من هرمون التجذير IBA (1000–3000 ppm) لتسريع خروج الجذور.',
        en: 'Dust upper cut edge lightly with IBA (1,000–3,000 ppm) to accelerate adventitious roots.',
        fr: 'Poudrer légèrement le bord supérieur avec IBA (1 000–3 000 ppm).',
      },
      {
        ar: 'لفَّها ببيتموس أو سفاجنوم رطب معصور جيداً ثم غلفها ببلاستيك شفاف محكم وغطاء خارجي داكن ضد الشمس.',
        en: 'Pack moist (wrung-out) peat/sphagnum, wrap in plastic, then shade with foil/dark film.',
        fr: 'Entourer de tourbe humide essorée sous film plastique puis protection opaque au soleil.',
      },
      {
        ar: 'لا تفصل الفرع عن الأم إلا بعد امتلاء الكيس بجذور بيضاء كثيفة ثم اعتنِ به في الظل 3 أسابيع.',
        en: 'Sever below the rootball only once dense white roots fill the wrap; shade for 3 weeks.',
        fr: 'Sevrer uniquement après apparition de racines blanches denses, puis ombrer 3 semaines.',
      },
    ],
  },
];

export const PROPAGATION_SPECIES_TABLE: PropagationSpeciesGuide[] = [
  {
    id: 'olive',
    name: { ar: 'الزيتون (Olive)', en: 'Olive', fr: 'Olivier' },
    methods: ['cuttings', 'grafting'],
    bestSeason: { ar: 'سبتمبر–نوفمبر أو مارس–أبريل', en: 'Sep–Nov or Mar–Apr', fr: 'Sep–Nov ou Mar–Avr' },
    rootstockOrMedia: { ar: 'عقل نصف متخشبة (بيرليت + بيتموس 2:1) أو تطعيم على زيتون بري (الزبوج)', en: 'Semi-hardwood mist or graft on wild oleaster', fr: 'Bouture semi-aoûtée ou greffe sur oléastre' },
    hormonePpm: '3000–4000 ppm IBA',
    tempAndRh: '22–25°C | 85–90% RH',
    daysToSuccess: '45–75 d',
    tip: { ar: 'الرذاذ المتقطع نهاراً مع تدفئة القاع يرفع نجاح تجذير الشملالي والسيغواز فوق 80%.', en: 'Bottom heat + intermittent mist pushes olive rooting above 80%.', fr: 'Chauffage de fond + brumisation intermittente = >80 % de reprise.' },
  },
  {
    id: 'citrus',
    name: { ar: 'الحمضيات (برتقال/ليمون)', en: 'Citrus', fr: 'Agrumes' },
    methods: ['grafting', 'seeds'],
    bestSeason: { ar: 'تطعيم بالعين: أبريل–مايو أو سبتمبر', en: 'T-budding: Apr–May or Sep', fr: 'Écussonnage : Avr–Mai ou Sep' },
    rootstockOrMedia: { ar: 'أصول بذرية: نارنج (Bitter Orange) أو سيترانج مقاوم للترستيزا', en: 'Rootstocks: Sour orange or Citrange/C-35', fr: 'Porte-greffes : Bigaradier ou Citrange' },
    hormonePpm: '— (T-budding)',
    tempAndRh: '24–28°C | 65–75% RH',
    daysToSuccess: '21–30 d (union)',
    tip: { ar: 'لا تستعمل أخشاب تطعيم إلا من أمهات معتمدة خالية من مرض الترستيزا (CTV).', en: 'Source budwood strictly from CTV-certified virus-free mother trees.', fr: 'Prélever les greffons uniquement sur pieds mères certifiés indemnes de CTV.' },
  },
  {
    id: 'grape',
    name: { ar: 'العنب (الكروم)', en: 'Grapevine', fr: 'Vigne' },
    methods: ['cuttings', 'grafting'],
    bestSeason: { ar: 'ديسمبر–فبراير (عقل متخشبة)', en: 'Dec–Feb (hardwood)', fr: 'Déc–Fév (aoûté)' },
    rootstockOrMedia: { ar: 'أصول مقاومة للفيلوكسيرا (110R، 140Ru، SO4) مع تطعيم منضدي (Omega)', en: 'Phylloxera-resistant rootstocks (110R, 140Ru, SO4)', fr: 'Porte-greffes 110R, 140Ru, SO4' },
    hormonePpm: '2000–4000 ppm IBA',
    tempAndRh: '25–28°C (callus) | 85% RH',
    daysToSuccess: '21–28 d (callus)',
    tip: { ar: 'احتفظ بطول عقلة 25–30 سم مع تدرج حراري لتحفيز الكالس قبل تفتح البراعم.', en: 'Callus grafts at 25–28°C for 3 weeks to weld union before budbreak.', fr: 'Stratification/callage 3 semaines à 25–28 °C avant débourrement.' },
  },
  {
    id: 'fig_pomegranate',
    name: { ar: 'التين والرمان', en: 'Fig & Pomegranate', fr: 'Figuier & Grenadier' },
    methods: ['cuttings', 'layering'],
    bestSeason: { ar: 'يناير–مارس (متخشبة)', en: 'Jan–Mar (hardwood)', fr: 'Jan–Mar (bois sec)' },
    rootstockOrMedia: { ar: 'بيتموس 50% + رمل نهري مغسول وبيرليت 50%', en: '50% peat + 50% washed river sand/perlite', fr: '50 % tourbe + 50 % sable lavé/perlite' },
    hormonePpm: '1500–3000 ppm IBA',
    tempAndRh: '20–24°C | 70–80% RH',
    daysToSuccess: '30–50 d',
    tip: { ar: 'أزل الثمار المبكرة في السنة الأولى لتقوية الهيكل الجذري والخشبي للشتلة.', en: 'Strip early flowers in year 1 so energy builds roots and scaffold.', fr: 'Éliminer les premiers fruits en année 1 pour fortifier les racines.' },
  },
  {
    id: 'almond_stone',
    name: { ar: 'اللوزيات والتفاحيات', en: 'Almond, Peach & Apple', fr: 'Amandier, Pêcher & Pommier' },
    methods: ['grafting', 'seeds'],
    bestSeason: { ar: 'عين نائمة: أغسطس–سبتمبر / قلمي: فبراير–مارس', en: 'Chip/T-bud: Aug–Sep | Whip: Feb–Mar', fr: 'Écusson : Août–Sep | Fente/Anglaise : Fév–Mar' },
    rootstockOrMedia: { ar: 'لوز مر أو GF-677 للوز/الخوخ؛ M9 أو MM106 للتفاح', en: 'GF-677/bitter almond; M9/MM106 for apple', fr: 'GF-677 / amandier amer ; M9 / MM106 pommier' },
    hormonePpm: '— (Stratify seeds 4°C)',
    tempAndRh: '18–24°C | 65% RH',
    daysToSuccess: '60–90 d (stratify) / 21 d (graft)',
    tip: { ar: 'تحتاج بذور اللوز والخوخ لتنضيد بارد رطب (4°م لمدة 6–10 أسابيع) لكسر سكون البذرة.', en: 'Cold-moist stratify stone-fruit seeds at 4°C for 6–10 weeks to break dormancy.', fr: 'Stratification froide humide à 4 °C (6–10 semaines) indispensable.' },
  },
  {
    id: 'vegetables',
    name: { ar: 'شتلات الخضروات (طماطم/فلفل/باذنجان)', en: 'Fruiting Vegetables (Tomato/Pepper)', fr: 'Plants Maraîchers (Tomate/Poivron)' },
    methods: ['seeds', 'grafting'],
    bestSeason: { ar: 'حسب الدورة الحقلية والمحمية (تقويم الزراعة)', en: 'Year-round in greenhouses / seasonal outdoors', fr: 'Selon cycle sous serre ou plein champ' },
    rootstockOrMedia: { ar: 'صواني 104–128 خلية، بيتموس ناعم 70% + بيرليت 20% + فيرميكوليت 10%', en: '104–128 cell trays; 70% fine peat + 20% perlite + 10% vermiculite', fr: 'Plaques 104–128 alvéoles ; 70 % tourbe + 20 % perlite + 10 % vermiculite' },
    hormonePpm: '—',
    tempAndRh: '24–28°C (germ) → 18–22°C',
    daysToSuccess: '28–45 d to transplant',
    tip: { ar: 'تطعيم الطماطم والبطيخ على أصول مقاومة للنيماتودا والفيوزاريوم يرفع الإنتاجية 25%–40%.', en: 'Grafting tomato/melon onto Fusarium & nematode-resistant stock boosts yield 25–40%.', fr: 'Le greffage maraîcher augmente le rendement de 25 à 40 % en sol fatigué.' },
  },
  {
    id: 'herbs_lavender',
    name: { ar: 'النباتات العطرية (إكليل/خزامى/ورد)', en: 'Aromatics & Roses (Rosemary/Lavender)', fr: 'Aromatiques & Rosiers' },
    methods: ['cuttings', 'seeds'],
    bestSeason: { ar: 'الربيع والخريف (عقل نصف متخشبة)', en: 'Spring & Autumn', fr: 'Printemps & Automne' },
    rootstockOrMedia: { ar: 'خليط عالي الصرف: 45% كوكوبيت + 45% بيرليت + 10% فيرميكوليت', en: 'Fast-drain: 45% coir + 45% perlite + 10% vermiculite', fr: 'Très drainant : 45 % coco + 45 % perlite + 10 % vermiculite' },
    hormonePpm: '1000–2500 ppm IBA',
    tempAndRh: '20–24°C | 75–80% RH',
    daysToSuccess: '21–35 d',
    tip: { ar: 'الإفراط في الري هو السبب الأول لتعفن عقل الإكليل والخزامى؛ احرص على مسامية هوائية ≥25%.', en: 'Overwatering kills rosemary/lavender cuttings fast; keep air porosity ≥25%.', fr: 'L’excès d’eau tue vite romarin/lavande ; viser ≥25 % de porosité d’air.' },
  },
];

// =========================================================================
// 3. SOILS & GROWING MEDIA (SUBSTRATES)
// =========================================================================
export interface SubstrateRecipe {
  id: string;
  label: NurseryText;
  useCase: NurseryText;
  peatPct: number;
  cocoPct: number;
  perlitePct: number;
  vermiculitePct: number;
  sandPct: number;
  compostPct: number;
  targetPh: string;
  targetEc: string;
  airPorosityPct: string;
  waterRetentionPct: string;
  limeGramsPer100L: number;
  starterNpkGramsPer100L: number;
}

export const SUBSTRATE_RECIPES: SubstrateRecipe[] = [
  {
    id: 'seedling_plug',
    label: { ar: 'خلطة البذور والصواني القياسية (بيتموس)', en: 'Standard Peat Plug Mix', fr: 'Terreau Semis Standard (Tourbe)' },
    useCase: { ar: 'صواني شتلات الخضروات والزهور (104–200 خلية)', en: 'Vegetable & flower plug trays (104–200 cells)', fr: 'Plaques alvéolées maraîchage (104–200)' },
    peatPct: 70, cocoPct: 0, perlitePct: 20, vermiculitePct: 10, sandPct: 0, compostPct: 0,
    targetPh: '5.5 – 5.8', targetEc: '0.6 – 0.9 mS/cm', airPorosityPct: '18% – 22%', waterRetentionPct: '60% – 68%',
    limeGramsPer100L: 250, starterNpkGramsPer100L: 65,
  },
  {
    id: 'eco_coco_plug',
    label: { ar: 'خلطة الكوكوبيت الصديقة للبيئة', en: 'Eco Coco Coir Propagation Mix', fr: 'Mélange Éco Fibre de Coco' },
    useCase: { ar: 'بديل مستدام للبيتموس للبذور والعقل الخفيفة', en: 'Sustainable peat alternative for seeds & plugs', fr: 'Alternative durable à la tourbe' },
    peatPct: 0, cocoPct: 60, perlitePct: 25, vermiculitePct: 15, sandPct: 0, compostPct: 0,
    targetPh: '5.8 – 6.2', targetEc: '0.5 – 0.8 mS/cm', airPorosityPct: '22% – 26%', waterRetentionPct: '58% – 65%',
    limeGramsPer100L: 0, starterNpkGramsPer100L: 60,
  },
  {
    id: 'cuttings_airy',
    label: { ar: 'خلطة العقل عالية التهوية (مضادة للتعفن)', en: 'High-Aeration Cuttings Mix', fr: 'Substrat Bouturage Haute Aération' },
    useCase: { ar: 'تجذير عقل الزيتون والعنب والأعشاب العطرية', en: 'Olive, grapevine & aromatic cuttings under mist', fr: 'Boutures d’olivier, vigne et aromatiques' },
    peatPct: 50, cocoPct: 0, perlitePct: 40, vermiculitePct: 10, sandPct: 0, compostPct: 0,
    targetPh: '5.5 – 6.0', targetEc: '< 0.5 mS/cm', airPorosityPct: '28% – 35%', waterRetentionPct: '45% – 55%',
    limeGramsPer100L: 180, starterNpkGramsPer100L: 0,
  },
  {
    id: 'sapling_bags',
    label: { ar: 'خلطة أكياس شتلات الأشجار المثمرة', en: 'Potted Fruit Sapling Bag Mix', fr: 'Substrat Sacs Arbres Fruitiers' },
    useCase: { ar: 'أكياس 2–5 لتر للزيتون والحمضيات واللوزيات والتين', en: '2–5 L bags for olive, citrus, almond & fig', fr: 'Sacs 2–5 L pour oliviers, agrumes et fruitiers' },
    peatPct: 35, cocoPct: 0, perlitePct: 15, vermiculitePct: 0, sandPct: 30, compostPct: 20,
    targetPh: '6.0 – 6.6', targetEc: '0.9 – 1.3 mS/cm', airPorosityPct: '20% – 25%', waterRetentionPct: '50% – 58%',
    limeGramsPer100L: 100, starterNpkGramsPer100L: 85,
  },
];

export const SUBSTRATE_CONTAINERS: { id: string; label: NurseryText; litersPerUnit: number; defaultCount: number }[] = [
  { id: 'tray_200', label: { ar: 'صينية 200 خلية (صغيرة)', en: '200-Cell Plug Tray', fr: 'Plaque 200 alvéoles' }, litersPerUnit: 2.8, defaultCount: 50 },
  { id: 'tray_128', label: { ar: 'صينية 128 خلية (قياسية)', en: '128-Cell Plug Tray', fr: 'Plaque 128 alvéoles' }, litersPerUnit: 3.8, defaultCount: 50 },
  { id: 'tray_104', label: { ar: 'صينية 104 خلية (عميقة)', en: '104-Cell Plug Tray', fr: 'Plaque 104 alvéoles' }, litersPerUnit: 4.5, defaultCount: 50 },
  { id: 'bag_1l', label: { ar: 'كيس تشتيل 1 لتر', en: '1 L Nursery Bag', fr: 'Sac pépinière 1 L' }, litersPerUnit: 1.0, defaultCount: 200 },
  { id: 'bag_3l', label: { ar: 'كيس أشجار مثمرة 3 لتر', en: '3 L Fruit Tree Bag', fr: 'Sac fruitier 3 L' }, litersPerUnit: 3.0, defaultCount: 200 },
  { id: 'bag_5l', label: { ar: 'كيس شتلة كبيرة 5 لتر', en: '5 L Large Sapling Bag', fr: 'Grand sac 5 L' }, litersPerUnit: 5.0, defaultCount: 100 },
];

export const SUBSTRATE_COMPONENTS_GUIDE: {
  material: NurseryText;
  role: NurseryText;
  ph: string;
  keyCaution: NurseryText;
}[] = [
  {
    material: { ar: 'بيتموس (Sphagnum Peat Moss)', en: 'Sphagnum Peat Moss', fr: 'Tourbe blonde' },
    role: { ar: 'حفظ الماء وتكوين بنية إسفنجية ناعمة مثالية للجذور الدقيقة.', en: 'High water retention & fine spongy structure for plug roots.', fr: 'Forte rétention d’eau et structure fine idéale.' },
    ph: '3.5 – 4.2',
    keyCaution: { ar: 'شديد الحموضة طبيعياً: يُعدل بالجير الدولوميتي (2–3 كجم/م³) ويُرطّب قبل الخلط.', en: 'Naturally acidic; buffer with dolomitic lime (2–3 kg/m³) & pre-wet.', fr: 'Très acide ; corriger avec dolomie (2–3 kg/m³) et pré-mouiller.' },
  },
  {
    material: { ar: 'كوكوبيت (Coco Coir)', en: 'Buffered Coco Coir', fr: 'Fibre de coco tamponnée' },
    role: { ar: 'بديل بيئي متجدد للبيتموس سريع إعادة التشرب بالماء.', en: 'Sustainable peat alternative that re-wets effortlessly.', fr: 'Alternative renouvelable qui se réhydrate facilement.' },
    ph: '5.8 – 6.5',
    keyCaution: { ar: 'اختر كوكوبيت مغسولاً ومنخفض الأملاح (EC < 0.5) لتفادي سمية الصوديوم.', en: 'Use buffered low-EC (<0.5) coir washed free of excess Na/K.', fr: 'Utiliser du coco rincé et tamponné (EC < 0,5 mS/cm).' },
  },
  {
    material: { ar: 'بيرليت بستاني (Perlite)', en: 'Horticultural Perlite', fr: 'Perlite horticole' },
    role: { ar: 'زيادة المسامية الهوائية وتصريف المياه الزائدة لمنع اختناق وتعفن الجذور.', en: 'Boosts air-filled porosity and drainage preventing root hypoxia.', fr: 'Augmente la porosité d’air et évite l’asphyxie racinaire.' },
    ph: '6.5 – 7.5',
    keyCaution: { ar: 'خامل كيميائياً؛ ارتدِ كمامة عند الخلط لتفادي استنشاق الغبار الناعم.', en: 'Inert; dampen or wear a dust mask during dry blending.', fr: 'Inerte ; porter un masque ou humidifier contre la poussière.' },
  },
  {
    material: { ar: 'فيرميكوليت (Vermiculite)', en: 'Vermiculite', fr: 'Vermiculite' },
    role: { ar: 'تثبيت الرطوبة والعناصر الغذائية (CEC مرتفع) وتغطية البذور عند البذر.', en: 'Retains moisture + nutrients (high CEC); ideal seed-cap mulch.', fr: 'Retient eau et nutriments ; parfait en couverture de semis.' },
    ph: '6.5 – 7.2',
    keyCaution: { ar: 'قد ينضغط مع الزمن لذا يُفضل دمجه مع البيرليت ولا يتجاوز 15% بالخلطة.', en: 'Compacts over long cycles; cap at ≤15% paired with perlite.', fr: 'Se tasse à la longue ; limiter à ≤15 % avec de la perlite.' },
  },
  {
    material: { ar: 'رمل نهري مغسول', en: 'Washed River Sand', fr: 'Sable de rivière lavé' },
    role: { ar: 'إضافة وزن وثبات لأكياس الأشجار المثمرة وتحسين الصرف القاعي.', en: 'Adds ballast/stability and drainage to fruit sapling bags.', fr: 'Apporte stabilité et drainage aux sacs de plants fruitiers.' },
    ph: '6.8 – 7.5',
    keyCaution: { ar: 'لا تستعمل رمل البحر المالح أبداً؛ يجب غسل الرمل وخلوه من الجير النشط والطمي.', en: 'Never use salty coastal sand; wash free of silt and carbonates.', fr: 'Ne jamais utiliser de sable marin salé ; bien laver le sable.' },
  },
  {
    material: { ar: 'كمبوست / دبال متحلل ومعقم', en: 'Mature Screened Compost', fr: 'Compost mûr tamisé' },
    role: { ar: 'تغذية عضوية مستدامة وميكروبات نافعة لشتلات الأكياس الدائمة.', en: 'Slow-release organic nutrients & beneficial flora for bag stock.', fr: 'Nutriments lents et vie microbienne pour plants en sacs.' },
    ph: '6.5 – 7.5',
    keyCaution: { ar: 'غير مناسب لصواني البذور الحساسة إن لم يكن معقماً 100% ومكتمل التحلل.', en: 'Avoid in sensitive plug trays unless fully mature & pathogen-tested.', fr: 'À éviter en plaques de semis fines s’il n’est pas parfaitement mûr.' },
  },
];

// =========================================================================
// 4. FERTIGATION & IRRIGATION STAGES
// =========================================================================
export interface FertigationStage {
  id: string;
  label: NurseryText;
  duration: NurseryText;
  ecTarget: string;
  phTarget: string;
  npkRatio: string;
  doseGramsPer100L: number;
  calciumNitrateGramsPer100L: number;
  waterLitersPerM2Day: string;
  notes: NurseryText;
}

export const FERTIGATION_STAGES: FertigationStage[] = [
  {
    id: 'germination',
    label: { ar: 'الإنبات وبزوغ الفلقات', en: 'Germination & Cotyledon', fr: 'Germination & Cotylédons' },
    duration: { ar: 'اليوم 1 – 10', en: 'Day 1 – 10', fr: 'Jour 1 – 10' },
    ecTarget: '0.5 – 0.9 mS/cm',
    phTarget: '5.5 – 5.8',
    npkRatio: 'ماء صافي أو 13-40-13 مخفف جداً',
    doseGramsPer100L: 25,
    calciumNitrateGramsPer100L: 0,
    waterLitersPerM2Day: '2 – 3 L/m²',
    notes: {
      ar: 'البذرة تعتمد على مخزونها الغذائي؛ الملوحة العالية تحرق الجذير الأولي فوراً.',
      en: 'Seeds rely on internal reserves; high EC immediately burns emerging radicles.',
      fr: 'La graine vit sur ses réserves ; un excès d’EC brûle la jeune radicule.',
    },
  },
  {
    id: 'root_establishment',
    label: { ar: 'ظهور الأوراق الحقيقية الأولى وتجذير العقل', en: 'First True Leaves / Initial Rooting', fr: 'Premières vraies feuilles / Enracinement' },
    duration: { ar: 'اليوم 10 – 22', en: 'Day 10 – 22', fr: 'Jour 10 – 22' },
    ecTarget: '1.0 – 1.2 mS/cm',
    phTarget: '5.6 – 6.0',
    npkRatio: '12-48-8 (عالي الفوسفور للجذور)',
    doseGramsPer100L: 55,
    calciumNitrateGramsPer100L: 20,
    waterLitersPerM2Day: '3 – 4.5 L/m²',
    notes: {
      ar: 'الفوسفور يبني شبكة جذرية بيضاء كثيفة؛ يُعطى صباحاً وتُغسل الأوراق بعدها برذاذ خفيف.',
      en: 'High P drives dense white root plugs; apply early morning avoiding foliage burn.',
      fr: 'Le phosphore stimule le système racinaire ; appliquer le matin.',
    },
  },
  {
    id: 'vegetative_growth',
    label: { ar: 'النمو الخضري النشط للشتلات', en: 'Active Vegetative Growth', fr: 'Croissance végétative active' },
    duration: { ar: 'اليوم 22 – 40', en: 'Day 22 – 40', fr: 'Jour 22 – 40' },
    ecTarget: '1.3 – 1.7 mS/cm',
    phTarget: '5.6 – 6.2',
    npkRatio: '19-19-19 أو 20-20-20 + عناصر صغرى',
    doseGramsPer100L: 90,
    calciumNitrateGramsPer100L: 45,
    waterLitersPerM2Day: '4 – 6 L/m²',
    notes: {
      ar: 'لا تخلط نترات الكالسيوم أبداً مع الأسمدة المحتوية على فوسفور أو كبريتات في خزان واحد (يتراسب).',
      en: 'Never tank-mix Calcium Nitrate with phosphates or sulfates in concentrated stock.',
      fr: 'Ne jamais mélanger nitrate de calcium avec phosphates ou sulfates en cuve mère.',
    },
  },
  {
    id: 'hardening',
    label: { ar: 'التقسية وتخشّب الساق قبل البيع', en: 'Hardening-Off & Stem Lignification', fr: 'Endurcissement avant vente' },
    duration: { ar: 'آخر 7 – 10 أيام', en: 'Final 7 – 10 days', fr: '7 – 10 derniers jours' },
    ecTarget: '1.1 – 1.4 mS/cm',
    phTarget: '5.8 – 6.2',
    npkRatio: '12-12-36 أو كبريتات البوتاسيوم',
    doseGramsPer100L: 70,
    calciumNitrateGramsPer100L: 25,
    waterLitersPerM2Day: '2 – 3.5 L/m² (بفترات متباعدة)',
    notes: {
      ar: 'خفّض النيتروجين وارفع البوتاسيوم لتقوية الجدار الخلوي ومقاومة الصدمة عند النقل للحقل.',
      en: 'Cut N and raise K to thicken cuticles and stiffen stems for transplant shock survival.',
      fr: 'Réduire l’azote et monter la potasse pour solidifier les tiges avant plantation.',
    },
  },
];

// =========================================================================
// 5. PLANT PROTECTION & IPM CLINIC
// =========================================================================
export interface NurseryPestIssue {
  id: string;
  category: 'disease' | 'pest';
  name: NurseryText;
  symptoms: NurseryText;
  trigger: NurseryText;
  preventionIpm: NurseryText;
  bioOrSafeControl: NurseryText;
}

export const NURSERY_PROTECTION_ISSUES: NurseryPestIssue[] = [
  {
    id: 'damping_off',
    category: 'disease',
    name: { ar: 'ذبول وسقوط البادرات (Pythium / Rhizoctonia)', en: 'Damping-Off (Pythium / Rhizoctonia)', fr: 'Fonte des semis (Pythium / Rhizoctonia)' },
    symptoms: { ar: 'انخناق وتعفن عنق الساق عند سطح التربة وسقوط البادرة وهي لا تزال خضراء.', en: 'Pinched water-soaked stem collar at media line; seedlings collapse while green.', fr: 'Étranglement et pourriture du collet au niveau du substrat ; chute brutale.' },
    trigger: { ar: 'إفراط الري، ري مسائي، رطوبة عالية، وتلوث الصواني أو الوسائط.', en: 'Overwatering, late-day irrigation, poor airflow, reused unsterilized trays.', fr: 'Excès d’eau, arrosage tardif, manque d’aération ou plaques contaminées.' },
    preventionIpm: { ar: 'تعقيم الصواني + وسائط خالية من الممرضات + منع بقاء الأوراق مبللة ليلاً.', en: 'Sanitize trays + pathogen-free media + dry foliage before sunset.', fr: 'Désinfecter les plaques + substrat sain + feuillage sec avant la nuit.' },
    bioOrSafeControl: { ar: 'سقي وقائي بفطر التريكوديرما (Trichoderma harzianum) أو Bacillus subtilis عند البذر.', en: 'Preventive drench with Trichoderma harzianum or Bacillus subtilis.', fr: 'Arrosage préventif au Trichoderma harzianum ou Bacillus subtilis.' },
  },
  {
    id: 'botrytis',
    category: 'disease',
    name: { ar: 'العفن الرمادي (Botrytis cinerea)', en: 'Gray Mold (Botrytis)', fr: 'Pourriture grise (Botrytis)' },
    symptoms: { ar: 'زغب رمادي كثيف على الأوراق السفلى وعند جروح التطعيم أو قص العقل.', en: 'Fuzzy gray sporulation on crowded leaves, graft wounds, and cut tips.', fr: 'Duvet grisâtre sur feuillage dense, plaies de greffe et boutures.' },
    trigger: { ar: 'رطوبة >85% مع حرارة معتدلة (15–22°م) وتكدس الشتلات دون تهوية.', en: 'RH >85%, cool 15–22°C, and dense stagnant canopies.', fr: 'HR >85 %, température 15–22 °C et air stagnant.' },
    preventionIpm: { ar: 'تشغيل مراوح تدوير الهواء الأفقية، إزالة الأجزاء الميتة فوراً، وتوسيع المسافة بين الصواني.', en: 'Run horizontal airflow fans, clear dead tissue, and widen tray spacing.', fr: 'Ventilation horizontale, nettoyage des débris et espacement des plaques.' },
    bioOrSafeControl: { ar: 'تطبيق بيولوجي بـ Bacillus amyloliquefaciens وتهوية مبكرة كل صباح.', en: 'Apply Bacillus amyloliquefaciens + dawn purge venting.', fr: 'Application préventive biologique + aération matinale.' },
  },
  {
    id: 'mildew',
    category: 'disease',
    name: { ar: 'البياض الدقيقي والزغبي', en: 'Powdery & Downy Mildew', fr: 'Oïdium & Mildiou' },
    symptoms: { ar: 'بقع بيضاء دقيقية على الوجه العلوي (دقيقي) أو بقع صفراء مع زغب أسفل الورقة (زغبي).', en: 'White talcum spots above leaf (powdery) or pale yellow blotches with underside fuzz (downy).', fr: 'Feutrage blanc dessus (oïdium) ou taches jaunâtres/duvet dessous (mildiou).' },
    trigger: { ar: 'تباين حرارة الليل والنهار وندى الصباح مع ازدحام الأوراق.', en: 'Wide day/night temp swings and persistent morning condensation.', fr: 'Écarts thermiques jour/nuit et condensation matinale.' },
    preventionIpm: { ar: 'تهوية جيدة، تقليل النيتروجين الزائد، ورش وقائي متوازن بالسيليكون أو البوتاسيوم.', en: 'Good venting, avoid excess N, and strengthen leaf cuticles with K/Si.', fr: 'Aération, limiter l’excès d’azote et renforcer les tissus.' },
    bioOrSafeControl: { ar: 'كبريت ميكروني (تحت 28°م للدقيقي) أو بيكربونات البوتاسيوم / مستخلص نحاس معتمد للزغبي.', en: 'Wettable sulfur (<28°C) or potassium bicarbonate; bio-copper for downy.', fr: 'Soufre mouillable (<28 °C) ou bicarbonate de potassium.' },
  },
  {
    id: 'whitefly_aphid',
    category: 'pest',
    name: { ar: 'الذبابة البيضاء والمن (ناقلات الفيروسات)', en: 'Whiteflies & Aphids (Virus Vectors)', fr: 'Aleurodes & Pucerons (Vecteurs viraux)' },
    symptoms: { ar: 'تجمع الحشرات أسفل الأوراق، ندوة عسلية، تجعد القمم النامية وخطر فيروس تجعد الطماطم.', en: 'Clustered under leaves, sticky honeydew, distorted tips & TYLCV risk.', fr: 'Amas sous feuilles, miellat collant, déformation et risque viral (TYLCV).' },
    trigger: { ar: 'ثقوب في الشبك الحشري أو دخول شتلات ملوثة أو وجود أعشاب حول المشتلة.', en: 'Torn screening, open doors, or weeds growing along greenhouse perimeter.', fr: 'Filets déchirés, porte ouverte ou mauvaises herbes en bordure.' },
    preventionIpm: { ar: 'شبك 40–50 Mesh سليم + باب مزدوج + مصائد لاصقة صفراء (1–2 لكل 100 م²) + إزالة الأعشاب.', en: 'Intact 40–50 mesh + double doors + yellow sticky cards (1–2/100 m²) + weed-free buffer.', fr: 'Filet 40–50 mesh + sas + pièges jaunes (1–2/100 m²) + désherbage externe.' },
    bioOrSafeControl: { ar: 'المفترس Encarsia formosa أو صابون بوتاسي/زيت النيم صباحاً عند بداية الرصد.', en: 'Encarsia formosa biocontrol or gentle insecticidal soap/neem spray.', fr: 'Auxiliaires Encarsia formosa, savon noir ou huile de neem.' },
  },
  {
    id: 'thrips_mites',
    category: 'pest',
    name: { ar: 'التربس والعنكبوت الأحمر', en: 'Thrips & Spider Mites', fr: 'Thrips & Acariens rouges' },
    symptoms: { ar: 'تفضض أو تجعد أوراق مع نقاط سوداء (تربس)، أو خيوط عنكبوتية ناعمة واصفرار نقطي (عنكبوت).', en: 'Silvery scarring & black specks (thrips); fine webbing & stippling (mites).', fr: 'Plages argentées et points noirs (thrips) ; fines toiles et jaunissement (acariens).' },
    trigger: { ar: 'طقس حار وجاف وتدني الرطوبة داخل البيت المحمي.', en: 'Hot, dry, dusty conditions inside poorly misted bays.', fr: 'Atmosphère chaude, sèche et poussiéreuse sous abri.' },
    preventionIpm: { ar: 'مصائد لاصقة زرقاء للتربس (1–2/100 م²)، رفع الرطوبة النسبية قليلاً، ومنع الغبار.', en: 'Blue sticky cards for thrips (1–2/100 m²), dust control, balanced humidity.', fr: 'Pièges collants bleus (1–2/100 m²) et contrôle de la poussière.' },
    bioOrSafeControl: { ar: 'إطلاق Amblyseius swirskii أو Neoseiulus californicus مبكراً قبل تفشي الإصابة.', en: 'Preventive release of Amblyseius swirskii / Neoseiulus californicus.', fr: 'Lâchers préventifs d’Amblyseius swirskii / Neoseiulus californicus.' },
  },
  {
    id: 'fungus_gnats',
    category: 'pest',
    name: { ar: 'ذباب التربة الفطري (Fungus Gnats)', en: 'Fungus Gnats', fr: 'Moucherons du terreau' },
    symptoms: { ar: 'ذباب أسود دقيق يحوم فوق الصواني؛ يرقاته الشفافة تأكل الشعيرات الجذرية وتنقل الفطريات.', en: 'Tiny black flies over trays; clear larvae chew fine root hairs & spread Pythium.', fr: 'Petits moucherons noirs ; larves rongeant les radicelles.' },
    trigger: { ar: 'بقاء سطح البيتموس رطباً ومشبعاً بالطحالب الخضراء لفترات طويلة.', en: 'Chronically soggy media surfaces with green algae buildup.', fr: 'Surface du substrat constamment gorgée d’eau avec algues vertes.' },
    preventionIpm: { ar: 'اترك السطح العلوي يجف نسبياً بين الريات + مصائد صفراء منخفضة قرب الصواني.', en: 'Allow top crust to dry slightly between cycles + low yellow sticky cards.', fr: 'Laisser sécher légèrement la surface entre deux arrosages + pièges jaunes.' },
    bioOrSafeControl: { ar: 'نيماتودا نافعة (Steinernema feltiae) أو Bacillus thuringiensis israelensis في ماء الري.', en: 'Beneficial nematodes (Steinernema feltiae) or Bti drench.', fr: 'Nématodes utiles (Steinernema feltiae) ou Bti en arrosage.' },
  },
];

// =========================================================================
// 6. SANITATION & ECONOMICS BENCHMARKS
// =========================================================================
export const NURSERY_SANITATION_CHECKLIST: NurseryText[] = [
  {
    ar: 'تعقيم مقصات التطعيم والتقليم بين كل صنف وآخر بمحلول كلور مخفف (10%) أو كحول 70%.',
    en: 'Disinfect grafting/pruning blades between batches using 10% bleach or 70% alcohol.',
    fr: 'Désinfecter sécateurs et greffoirs entre chaque lot (javel 10 % ou alcool 70 %).',
  },
  {
    ar: 'غسل وتعقيم الصواني والأصص المعاد استخدامها بالماء الساخن ومطهر قبل ملئها بوسط جديد.',
    en: 'Wash and sanitize reused plug trays/pots before refilling with clean substrate.',
    fr: 'Laver et désinfecter les plaques et pots réutilisés avant remplissage.',
  },
  {
    ar: 'منع وضع الصواني أو الأكياس مباشرة على التراب لتفادي النيماتودا والفيوزاريوم.',
    en: 'Never set trays/bags directly on bare soil (blocks nematodes & Fusarium).',
    fr: 'Ne jamais poser plaques ou sacs directement sur la terre nue.',
  },
  {
    ar: 'تسجيل بطاقة تتبع لكل دفعة: الصنف، الأصل، تاريخ البذر/التطعيم، مصدر البذرة، وبرنامج الري.',
    en: 'Tag every batch: cultivar, rootstock, sow/graft date, seed lot & spray log.',
    fr: 'Étiqueter chaque lot : variété, porte-greffe, date semis/greffe, numéro de lot.',
  },
  {
    ar: 'عزل وإتلاف الشتلات المشتبه بإصابتها فيروسياً خارج المشتلة فوراً دون تجميعها قرب البيوت.',
    en: 'Immediately bag and remove virus-suspect plants far away from growing bays.',
    fr: 'Évacuer et détruire immédiatement tout plant suspect viral loin des serres.',
  },
  {
    ar: 'معايرة جهازي pH وEC أسبوعياً وأخذ عينة من ماء الري ومستخلص الوسيط (SME).',
    en: 'Calibrate pH/EC meters weekly and check irrigation water + media extract.',
    fr: 'Étalonner les sondes pH/EC chaque semaine et contrôler eau/substrat.',
  },
];
