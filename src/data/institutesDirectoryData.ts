import { Language } from '../types';

export interface InstituteModuleLink {
  id: string;
  label: string;
  benchmark: string;
}

export interface InstituteDirectoryEntry {
  id: string;
  acronym: string;
  name: string;
  regionScope: string;
  domainGroup: 'forestry_energy' | 'agro_codex' | 'livestock_aqua' | 'crops_orchards';
  publications: string[];
  summary: string;
  officialNote: string;
  modules: InstituteModuleLink[];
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
    default:
      return en;
  }
}

export function getInstitutesDirectory(lang: Language): InstituteDirectoryEntry[] {
  return [
    {
      id: 'inrf_forestry',
      acronym: 'INRF / FAO',
      name: pick(
        lang,
        'المعهد الوطني للأبحاث الغابية (INRF) ودلائل الفاو للغابات والنباتات العطرية',
        'National Forest Research Institute (INRF) & FAO Forestry Carbonization Manuals',
        'Institut National de Recherche Forestière (INRF) & Guides FAO',
        'Instituto Nacional de Investigación Forestal (INRF) y FAO',
        'Forstforschungsinstitut INRF & FAO-Forsthandbücher',
        '国家林业研究院 (INRF) 与 FAO 林木炭化及芳香植物指南'
      ),
      regionScope: pick(lang, 'التفحيم، التقطير البخاري والعطارة النباتية', 'Pyrolysis, Steam Distillation & Botanicals'),
      domainGroup: 'forestry_energy',
      publications: [
        pick(lang, 'دليل الفاو للتفحيم الحديث (Retort & TLUD Biochar)', 'FAO Simple Technologies for Charcoal Making (Paper 41)'),
        pick(lang, 'أطلس النباتات الطبية والعطرية وطرق استخلاص الزيوت (INRF)', 'INRF Medicinal & Aromatic Plants Steam Distillation Guide'),
      ],
      summary: pick(
        lang,
        'يغطي المعايير الهندسية لأفران التفحيم النظيف (Retort)، إنتاج قوالب الفحم المضغوط (Briquettes)، والفحم الحيوي للتربة TLUD، بالإضافة لنسب التقطير البخاري والهيدروسولات والتعتيق العطري.',
        'Covers clean Retort pyrolysis ratios, compressed biomass briquetting binders, TLUD biochar, plus essential oil steam distillation and botanical maceration protocols.'
      ),
      officialNote: 'fao.org · inrf.dz',
      modules: [
        { id: 'charcoal_all_methods', label: pick(lang, 'الفحم (Retort / المضغوط / TLUD)', 'Charcoal & TLUD Biochar'), benchmark: '28–36% yield · 450–550°C' },
        { id: 'essential_oils', label: pick(lang, 'الزيوت العطرية والهيدروسول', 'Essential Oils & Hydrosol'), benchmark: '0.8–2.2% EO · Clevenger' },
        { id: 'botanical_perfumery', label: pick(lang, 'العطور النباتية والمستخلصات', 'Botanical Perfumery'), benchmark: '70–96% alc · 12–16°C cure' },
      ],
    },
    {
      id: 'cder_offgrid',
      acronym: 'CDER / IEA',
      name: pick(
        lang,
        'مركز تنمية الطاقات المتجددة (CDER) ومعايير الهندسة الريفية 0 كهرباء والفورتكس',
        'Renewable Energy Center (CDER) & Off-Grid Rural Engineering Benchmarks',
        'Centre de Développement des Énergies Renouvelables (CDER)',
        'Centro de Energías Renovables (CDER) e Ingeniería 0 Electricidad',
        'Zentrum für Erneuerbare Energien CDER & Netzunabhängige Technik',
        '可再生能源发展中心 (CDER) 与零电力农村工程规范'
      ),
      regionScope: pick(lang, 'الضخ الشمسي، البيوغاز، التبريد التبخيري، الفورتكس والحصاد المائي', 'Solar Pumping, Biogas, Evaporative Cooling & Hydro-Air Tech'),
      domainGroup: 'forestry_energy',
      publications: [
        pick(lang, 'الأطلس الشمسي وطاقة الضخ والبيوغاز المنزلي والمزرعي (CDER)', 'CDER Solar Radiation Atlas & Rural Anaerobic Digester Handbook'),
        pick(lang, 'مراجع منظمة الأغذية والزراعة للمجففات الشمسية، مضخة الكبس والتبريد الطيني', 'FAO/UNEP Solar Drying, Hydraulic Ram & Evaporative Zero-Energy Cooling'),
      ],
      summary: pick(
        lang,
        'يوفر جداول الإشعاع الشمسي ومقاسات مضخات الآبار، نسب الهضم اللاهوائي لإنتاج غاز الميثان والسماد السائل، وحسابات التهوية الحرارية للمجففات الشمسية ومكثفات الضباب ومضخة الكبس.',
        'Supplies solar irradiation & pump sizing tables, anaerobic biogas digestion ratios, natural-draft solar dryers, hydraulic ram lifts, fog mesh collectors & vortex cooling loops.'
      ),
      officialNote: 'cder.dz · iea.org · fao.org',
      modules: [
        { id: 'solar_pump', label: pick(lang, 'حاسبة الضخ الشمسي للآبار', 'Solar Well Pump Calc'), benchmark: 'TDH × Q · Mono/VFD' },
        { id: 'biogas_biofertilizer', label: pick(lang, 'الغاز الحيوي والسماد السائل', 'Farm Biogas Digester'), benchmark: '32–39°C · 0.04 m³/kg' },
        { id: 'solar_chimney_dryer', label: pick(lang, 'المجفف الشمسي بمدخنة 0 مراوح', 'Solar Chimney Dryer'), benchmark: '45–60°C · 10–12% moisture' },
        { id: 'evaporative_cooler', label: pick(lang, 'البراد التبخيري الصحراوي', 'Evaporative Cooler'), benchmark: 'ΔT -10 to -16°C · 85% RH' },
        { id: 'vortex_cold_room', label: pick(lang, 'غرفة تبريد أنابيب الفورتكس', 'Vortex Tube Cold Room'), benchmark: '6–7 Bar · Dry -20°C dew' },
        { id: 'vortex_hybrid_plant', label: pick(lang, 'منظومة الفورتكس الهجينة PCM', 'Hybrid Vortex + PCM'), benchmark: '24h hold · Dual dry/cool' },
        { id: 'hydraulic_ram_pump', label: pick(lang, 'مضخة الكبس المائي Ram', 'Hydraulic Ram Pump'), benchmark: 'Water hammer · 0 kW' },
        { id: 'trompe_air_compressor', label: pick(lang, 'كمبريسور شلال المياه Trompe', 'Water Trompe Compressor'), benchmark: '0.92× Head Bar · Oil-free' },
        { id: 'thermal_egg_incubator', label: pick(lang, 'المفرّخة الحرارية الهجينة', 'Thermal Egg Incubator'), benchmark: '37.7°C · 24–48h outage hold' },
        { id: 'fog_dew_harvester', label: pick(lang, 'حاصدة الضباب والندى', 'Fog & Dew Harvester'), benchmark: 'Raschel 5–20 L/m²/d' },
        { id: 'olla_coil_irrigation', label: pick(lang, 'الناعورة والري الفخاري Olla', 'Spiral Coil & Clay Olla'), benchmark: '-60% evaporation loss' },
      ],
    },
    {
      id: 'codex_iwto_knf',
      acronym: 'Codex / IWTO / KNF',
      name: pick(
        lang,
        'الدستور الغذائي العالمي (Codex Alimentarius)، منظمة الصوف (IWTO) والزراعة الكورية الطبيعية (KNF)',
        'Codex Alimentarius (FAO/WHO), International Wool (IWTO) & Korean Natural Farming',
        'Codex Alimentarius (FAO/OMS), IWTO Laine & Fermentations KNF',
        'Codex Alimentarius, IWTO Lana y Agricultura Natural KNF',
        'Codex Alimentarius, IWTO Wollstandard & KNF-Fermentation',
        '国际食品法典 (Codex)、国际毛纺 (IWTO) 及韩国自然农法 (KNF)'
      ),
      regionScope: pick(lang, 'الألبان والأجبان، التصبين البارد، غسل الصوف، الأسمدة المتخمرة وكبس الأعلاف', 'Dairy & Food Safety, Wool Scouring, Bio-Ferments & Feed Pelleting'),
      domainGroup: 'agro_codex',
      publications: [
        pick(lang, 'مواصفات الدستور الغذائي للأجبان، الزبدة، المربى، العسل والزيوت المعصورة على البارد (FAO/WHO)', 'Codex Standards for Milk Products, Jams, Honey & Cold-Pressed Oils'),
        pick(lang, 'مواصفة غسل الصوف الحراري واسترجاع اللانولين (IWTO) + دليل KNF للأحماض السمكية والكمبوست', 'IWTO Wool Scouring Guidelines & KNF FAA/WCA/EM1 Farm Handbook'),
      ],
      summary: pick(
        lang,
        'المرجعية القياسية لحرارة التجبن والمنفحة، نسب الصودا الكاوية في التصبين البارد، غسل الصوف في 3 أحواض عند 60°م دون تلبده، والتخمير البكتيري للأحماض الأمينية والسماد الحراري.',
        'Standardizes dairy renneting & butter churning, saponification NaOH/KOH balances, 3-tub 60°C wool scouring & lanolin skimming, thermophilic composting, EM1/LAB vinegar & fish amino bio-extracts.'
      ),
      officialNote: 'fao.org/fao-who-codexalimentarius · iwto.org',
      modules: [
        { id: 'cheese_making', label: pick(lang, 'صناعة الأجبان والمنفحة', 'Artisan & Hard Cheese'), benchmark: '32–36°C curd · pH 5.2–6.3' },
        { id: 'dairy_butter_ghee', label: pick(lang, 'الزبدة، السمن واللبن', 'Butter, Ghee & Cultured Milk'), benchmark: '10–13°C churn · 99.5% ghee' },
        { id: 'agro_preserves', label: pick(lang, 'المربى، التجفيف والمخللات', 'Jams, Drying & Brines'), benchmark: '65° Brix · 8–10% NaCl' },
        { id: 'bee_products', label: pick(lang, 'العكبر، الغذاء الملكي واللقاح', 'Propolis & Royal Jelly'), benchmark: '-18°C store · 70% ethanol' },
        { id: 'cold_oil_seeds', label: pick(lang, 'الزيوت المعصورة على البارد والكسبة', 'Cold-Pressed Seed Oils'), benchmark: '<42°C press · Protein cake' },
        { id: 'natural_soap_cosmetics', label: pick(lang, 'الصابون الطبيعي والبلسم', 'Natural Soap (NaOH/KOH)'), benchmark: 'SAP calc · 5–8% superfat' },
        { id: 'feed_pelleting', label: pick(lang, 'كبس الأعلاف والسيلاج وUMMB', 'Pelleting, Silage & UMMB'), benchmark: '78–82°C steam · PDI >90%' },
        { id: 'animal_manure_fertilizer', label: pick(lang, 'الكمبوست الحراري من الروث', 'Thermophilic Manure Compost'), benchmark: 'C:N 25–30 · 55–65°C kill' },
        { id: 'vinegar_probiotic_em', label: pick(lang, 'الخل الطبيعي وإكثار EM1/LAB', 'Vinegar & EM1/LAB Probiotics'), benchmark: 'pH <3.8 · Molasses 1:1' },
        { id: 'fish_amino_acid', label: pick(lang, 'الأحماض السمكية FAA وWCA', 'Fish Amino FAA & WCA'), benchmark: '1:1 fish+sugar · Ca bone' },
        { id: 'wool_yarn_mill', label: pick(lang, 'غزل الصوف واسترجاع اللانولين', 'Wool Mini-Mill & Lanolin'), benchmark: '58–62°C scour · 1–3 Ply' },
      ],
    },
    {
      id: 'itelv_isa',
      acronym: 'ITELV / ISA',
      name: pick(
        lang,
        'المعهد التقني للحيوانات الصغيرة وتربية المواشي (ITELV) وأدلة سلالات الدواجن العالمية (ISA / Cobb)',
        'Technical Institute for Small & Large Livestock (ITELV) & ISA / Cobb Genetics Guides',
        'Institut Technique des Élevages (ITELV) & Guides ISA / Cobb',
        'Instituto Técnico de Ganadería (ITELV) y Guías ISA / Cobb',
        'Tierhaltungsinstitut ITELV & ISA / Cobb Zuchthandbücher',
        '畜牧及小动物技术研究院 (ITELV) 与 ISA/Cobb 国际育种手册'
      ),
      regionScope: pick(lang, 'الدجاج البياض واللحم، التفقيس، المجترات، الأرانب، الحلزون والمناحل', 'Poultry, Hatchery, Ruminants, Rabbits, Snails & Apiculture'),
      domainGroup: 'livestock_aqua',
      publications: [
        pick(lang, 'دليل تربية الدجاج البياض في الأقفاص وحساب التهوية والكثافة (ITELV الجزائر)', 'ITELV Cage Management, Stocking Density & Barn Ventilation Manuals'),
        pick(lang, 'دليل ISA Brown Commercial Management Guide — جداول الأوزان، العلف والإضاءة الأسبوعية', 'ISA Brown Commercial Management Guide (Weight, Photoperiod & Feed Curves)'),
        pick(lang, 'مرجع أمراض الدواجن والأمن الحيوي والوقاية البيطرية', 'Poultry Biosecurity & Preventive Veterinary Diagnostics Compendium'),
      ],
      summary: pick(
        lang,
        'يوفر المعايير الميدانية لكثافة الأقفاص (سم²/طائر)، أطوال المعالف، سعات التهوية بالصيف والشتاء، برامج الإضاءة المتدرجة، احتياجات التسمين وإدرار الحليب، وضوابط التفقيس (37.7°م ← 37.2°م).',
        'Provides field standards for hen cage area (cm²/bird), feeder/drinker sizing, winter/summer ventilation m³/h, step-up lighting, dairy milk-yield rations, rabbit heat stress & incubator lockdown.'
      ),
      officialNote: 'itelv.dz · isa-poultry.com',
      modules: [
        { id: 'layer', label: pick(lang, 'الدجاج البياض (ISA + أقفاص)', 'Layer Hens (ISA + Cages)'), benchmark: '450–550 cm² · 16h light' },
        { id: 'broiler', label: pick(lang, 'دجاج التسمين', 'Broiler Chickens'), benchmark: 'FCR 1.55–1.7 · 10–14 birds/m²' },
        { id: 'poultry_hatchery', label: pick(lang, 'معمل التفقيس والفقاسات', 'Automated Egg Hatchery'), benchmark: '37.7°C set · 70–75% hatch RH' },
        { id: 'sheep', label: pick(lang, 'تربية الأغنام والتسمين', 'Sheep & Lambs'), benchmark: '1.5 m²/ewe · Enterotoxemia guard' },
        { id: 'dairy_cow', label: pick(lang, 'الأبقار الحلوب', 'Dairy Cattle'), benchmark: '0.42 kg DM/L extra milk' },
        { id: 'beef_cow', label: pick(lang, 'أبقار التسمين والعجول', 'Beef Cattle'), benchmark: '2.2–2.6% BW DM intake' },
        { id: 'dairy_goat', label: pick(lang, 'الماعز الحلوب', 'Dairy Goats'), benchmark: '3.2–4.0% BW · Trace blocks' },
        { id: 'camel', label: pick(lang, 'تربية الإبل الصحراوية', 'Camel Herd'), benchmark: 'High fiber · Salt water balance' },
        { id: 'rabbit', label: pick(lang, 'الأرانب والأمهات', 'Rabbits & Breeding Does'), benchmark: 'Vital >28°C heat alert' },
        { id: 'swine', label: pick(lang, 'تربية الخنازير', 'Swine Herd'), benchmark: 'FCR 2.6 · Phase protein' },
        { id: 'honeybee', label: pick(lang, 'المناحل وإنتاج العسل', 'Honeybee Colonies'), benchmark: 'Varroa check · 1:1 / 2:1 syrup' },
        { id: 'beekeeper_calendar', label: pick(lang, 'روزنامة النحال الـ 12 شهراً + التنبيهات', '12-Month Beekeeper Almanac & Alerts'), benchmark: 'Jan–Dec · Weekly / 15d Alerts' },
        { id: 'snail', label: pick(lang, 'تربية الحلزون (الهليسيكولتور)', 'Snail Farming (Heliciculture)'), benchmark: '75–85% RH · 25% CaCO₃ grit' },
      ],
    },
    {
      id: 'cnrdpa_aqua',
      acronym: 'CNRDPA / FAO',
      name: pick(
        lang,
        'المركز الوطني للبحث والتنمية في الصيد البحري وتربية المائيات (CNRDPA) ودلائل الفاو المائية',
        'National Center for Fisheries & Aquaculture (CNRDPA) & FAO Aquaculture Tech Guides',
        'Centre National de Recherche et Développement de la Pêche et Aquaculture (CNRDPA)',
        'Centro Nacional de Investigación Pesquera y Acuicultura (CNRDPA / FAO)',
        'Aquakultur-Forschungszentrum CNRDPA & FAO-Handbücher',
        '国家渔业与水产养殖研发中心 (CNRDPA) 与 FAO 水产规范'
      ),
      regionScope: pick(lang, 'الأكوابونيك، بوري المياه العذبة، صيد وتربية الأنقليس (الجزائر/تونس)، السلور، التروتة/الساندر والمصايد', 'Aquaponics, Freshwater Mullet, Maghreb Eel, African Catfish, Trout/Pikeperch & Capture Fisheries'),
      domainGroup: 'livestock_aqua',
      publications: [
        pick(lang, 'مدونة السلوك للصيد الرشيد FAO، دليل FAO 589 للأكوابونيك، ودلائل CNRDPA للمصايد والأنقليس بالبحيرات', 'FAO Code of Conduct, FAO Paper 589 Aquaponics & CNRDPA Lagoon/Eel/Reservoir Manuals'),
        pick(lang, 'الدليل التقني للبلطي وبوري المياه العذبة والسلور وسلسلة التبريد السمكية بالثلج المجروش (0–2°م)', 'CNRDPA Freshwater Mullet, Tilapia, Catfish & Cold-Chain Flake Ice Guides'),
      ],
      summary: pick(
        lang,
        'يغطي موازنة الأكوابونيك المغلق (45–70 جم علف/م²)، تأقلم بوري المياه العذبة، تسيير مصايد وتربية الأنقليس بالبحيرات (الأوبيرة، الملاح، إشكل، بنزرت) وفق CITES/GFCM، السلور المكثف، وأسماك المياه الباردة بالسدود.',
        'Covers closed-loop Aquaponics sizing (45–70 g/m²), freshwater Mullet polyculture, Maghreb European Eel lagoon fishery & RAS (Oubeira, Mellah, Ichkeul, Bizerte) under CITES/GFCM, Clarias catfish, and reservoir coldwater Trout/Pikeperch.'
      ),
      officialNote: 'cnrdpa.dz · fao.org/fishery',
      modules: [
        { id: 'aquaponics', label: pick(lang, 'الأكوابونيك (المائيات المدمجة بالفلاحة)', 'Aquaponics (Integrated Fish + Crops)'), benchmark: 'pH 6.8–7.0 · 45–70 g/m² · FAO 589' },
        { id: 'mullet', label: pick(lang, 'سمك بوري المياه العذبة', 'Freshwater Mullet Polyculture'), benchmark: '28–34% CP · 0–5 ppt acclimation' },
        { id: 'eel', label: pick(lang, 'صيد وتربية الأنقليس (الجزائر/تونس)', 'Eel Fishing & RAS (Algeria/Tunisia)'), benchmark: 'CITES >35cm · 6–10°C live · RAS 24°C' },
        { id: 'catfish_clarias', label: pick(lang, 'السلور الأفريقي المياه العذبة', 'African Catfish (Clarias)'), benchmark: '25–30°C · 80 kg/m³ · FCR 1.2' },
        { id: 'pikeperch_trout', label: pick(lang, 'التروتة القزحية والساندر', 'Rainbow Trout & Pikeperch'), benchmark: '10–17°C Trout · DO >7 mg/L' },
        { id: 'marine_fishing', label: pick(lang, 'الصيد البحري والمصايد الساحلية', 'Marine & Coastal Capture Fishery'), benchmark: 'Ice 1.2–1.6:1 · Mesh ≥40mm · <2°C' },
        { id: 'inland_fishing', label: pick(lang, 'الصيد القاري والسدود والبحيرات', 'Inland / Reservoir Capture Fishery'), benchmark: 'Mesh ≥60mm · Spawning rest' },
        { id: 'tilapia', label: pick(lang, 'البلطي النيلي (مندمج بالسقي)', 'Tilapia (Agri-Integrated)'), benchmark: '26–30°C · DO >4.5 mg/L' },
        { id: 'carp', label: pick(lang, 'سمك الكارب في البرك', 'Carp Pond Culture'), benchmark: '20–26°C · Semi-intensive' },
        { id: 'seabass', label: pick(lang, 'الدينيس / القاروص البحري', 'Marine Seabass & Bream'), benchmark: '45–48% protein · 32–38 ppt' },
        { id: 'mariculture', label: pick(lang, 'الزراعة البحرية IMTA', 'Marine IMTA & Algae'), benchmark: 'Nutrient bio-filtration' },
        { id: 'spirulina', label: pick(lang, 'طحالب السبيرولينا الدقيقة', 'Spirulina Microalgae'), benchmark: 'pH 9.5–10.5 · Zarrouk salts' },
      ],
    },
    {
      id: 'itgc_icarda',
      acronym: 'ITGC / ICARDA / INRAA',
      name: pick(
        lang,
        'المعهد التقني للمحاصيل الكبرى (ITGC)، المركز الدولي إيكاردا (ICARDA) والمعهد الوطني للبحث Agronomique (INRAA)',
        'Technical Institute of Field Crops (ITGC), ICARDA Dryland Research & INRAA',
        'Institut Technique des Grandes Cultures (ITGC), ICARDA & INRAA',
        'Instituto de Cultivos Extensivos (ITGC), ICARDA e INRAA',
        'Ackerbauinstitut ITGC, ICARDA & INRAA Trockenlandforschung',
        '大田作物研究所 (ITGC)、国际旱区农业中心 (ICARDA) 与 INRAA'
      ),
      regionScope: pick(lang, 'الأعلاف الخضراء، الشعير المستنبت، الأزولا، الفطر، الحشرات الدائرية والتكامل السنوي', 'Alfalfa, Hydroponic Fodder, Azolla, Mushrooms, Worms, BSF & Circular Loop'),
      domainGroup: 'crops_orchards',
      publications: [
        pick(lang, 'النشرة التقنية لزراعة الفصة المسقية والشعير العلفي (ITGC الجزائر)', 'ITGC Irrigated Alfalfa & Fodder Barley Crop Management Bulletins'),
        pick(lang, 'أبحاث إيكاردا للمراعي الجافة، الشعير المستنبت وتقليص استهلاك مياه السقي', 'ICARDA Water-Smart Hydroponic Sprouts & Arid Forage Integration Guides'),
      ],
      summary: pick(
        lang,
        'يحدد كثافات البذر (20–25 كجم/هـ فصة)، ارتفاع الحش (6–8 سم لحماية التاج)، دورات الشعير المستنبت بدون عفن لمدة 7 أيام، أحواض الأزولا المظللة، وإغلاق الدائرة بين السماد الحيوي وإنتاج البروتين البديل.',
        'Specifies alfalfa seeding (20–25 kg/ha), 6–8 cm crown-safe cutting height, mold-free 7-day hydroponic sprouts, shaded Azolla protein basins, and closed-loop bio-conversion economics.'
      ),
      officialNote: 'itgc.dz · icarda.org · inraa.dz',
      modules: [
        { id: 'alfalfa', label: pick(lang, 'الفصة / البرسيم الحجازي', 'Alfalfa & Legume Forage'), benchmark: '20–25 kg/ha · Cut at 10% bloom' },
        { id: 'hydroponics', label: pick(lang, 'الشعير المستنبت والزراعة المائية', 'Hydroponic Green Barley'), benchmark: '7-day cycle · 1:5–1:7 ratio' },
        { id: 'azolla', label: pick(lang, 'الأزولا الغنية بالبروتين', 'Azolla Protein Basins'), benchmark: 'Doubles 3–5d · 50% shade' },
        { id: 'mushroom', label: pick(lang, 'الفطر المحاري على التبن', 'Oyster Mushroom Substrates'), benchmark: '65–75°C past · 85–90% RH' },
        { id: 'vermicompost', label: pick(lang, 'الفيرمي كومبوست (الديدان)', 'Vermicompost Red Wigglers'), benchmark: '70–80% moist · 15–25°C' },
        { id: 'bsf_insects', label: pick(lang, 'يرقات ذبابة الجندي الأسود BSF', 'Black Soldier Fly (BSF)'), benchmark: '27–30°C · 42% protein meal' },
        { id: 'circular_farm_hub', label: pick(lang, 'المزرعة الدائرية والتقويم السنوي', 'Circular Farm & 12-Mo Calendar'), benchmark: '-26 to -34% concentrate save' },
      ],
    },
    {
      id: 'itcmi_itafv_itdas',
      acronym: 'ITCMI / ITAFV / ITDAS',
      name: pick(
        lang,
        'معاهد الخضر المحمية (ITCMI)، الأشجار المثمرة والزيتون (ITAFV / IOC)، وتنمية زراعة الصحراء والنخيل (ITDAS)',
        'Institutes for Protected Veg (ITCMI), Fruit/Olive Orchards (ITAFV/IOC) & Saharan Palm (ITDAS)',
        'Instituts Maraîchers (ITCMI), Arboriculture/Olivier (ITAFV/COI) & Agronomie Saharienne (ITDAS)',
        'Institutos de Horticultura (ITCMI), Frutales/Olivo (ITAFV/COI) y Palma (ITDAS)',
        'Gartenbauinstitut ITCMI, Obstbau ITAFV/IOC & Dattelpalmen-Institut ITDAS',
        '设施蔬菜 (ITCMI)、果树橄榄 (ITAFV/IOC) 及沙漠椰枣研究院 (ITDAS)'
      ),
      regionScope: pick(lang, 'البيوت المحمية، الطماطم والبطاطس، البساتين، الزيتون، والتمور', 'Greenhouse Tunnels, Orchards, Olive Oil & Date Palms'),
      domainGroup: 'crops_orchards',
      publications: [
        pick(lang, 'الدليل التطبيقي للطماطم والفلفل تحت البيوت البلاستيكية 50×8م والبطاطس (ITCMI)', 'ITCMI Plastic Tunnel Vegetable Cultivation & Integrated Pest Control Guides'),
        pick(lang, 'معايير المجلس الدولي للزيتون (IOC) وتقليم وتلقيح النخيل والواحات (ITAFV / ITDAS / UNECE)', 'IOC Cold-Press EVOO Quality Guide, ITAFV Orchard Pruning & ITDAS/UNECE Date Standards'),
      ],
      summary: pick(
        lang,
        'يشمل مسافات الشتل داخل الأنفاق البلاستيكية، التسميد بالتنقيط والملوحة EC، الوقاية من حافرة الطماطم Tuta والندوة المتأخرة، العصر البارد للزيتون <27°م، ومكافحة سوسة النخيل وتصنيع دبس التمر.',
        'Covers 50×8m tunnel tomato/pepper stand density, drip EC/pH control, Tuta absoluta & late blight warnings, <27°C EVOO malaxation, orchard ETc irrigation & date palm pollination/dibs processing.'
      ),
      officialNote: 'itcmi.dz · itafv.dz · itdas.dz · internationaloliveoil.org',
      modules: [
        { id: 'protected_vegetables', label: pick(lang, 'الخضر المحمية والحقلية ITCMI', 'Protected & Field Veg (ITCMI)'), benchmark: '400 m² tunnel · EC 1.8–2.4' },
        { id: 'fruit_trees', label: pick(lang, 'البساتين والأشجار المثمرة', 'Fruit Tree Orchards (ITAFV)'), benchmark: 'ETc = ETo × Kc · HFLC drip' },
        { id: 'olive_oil', label: pick(lang, 'عصر زيت الزيتون والجفت', 'Cold-Press Olive Oil (IOC)'), benchmark: '≤27°C malax · <24h harvest' },
        { id: 'date_palm_processing', label: pick(lang, 'التمور، الدبس والنخيل الصحراوي', 'Date Palms & Dibs (ITDAS)'), benchmark: '14–16% moisture · <4°C guard' },
      ],
    },
  ];
}
