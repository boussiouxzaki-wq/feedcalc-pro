import React, { useMemo, useState, useRef, useEffect } from 'react';
import { Bird, Egg, Wheat, Milestone, TrendingUp, Fish, PiggyBank, Hexagon, Sparkles, Sun, Milk, Lock, Sprout, Leaf, Flower2, Snail, Waves, Trees, Dna, Droplets, Bug, Worm, GraduationCap, Check, CookingPot, Citrus, GlassWater, FlaskConical, Apple, Factory, Gem, Palmtree, SprayCan, Bath, Nut, Flame, Thermometer, Gauge, Snowflake, Wind, SunMedium, Cog, Orbit, Recycle, CloudRain, ThermometerSun, Spool, Tent, RefreshCw, CalendarDays, Search, X, Ship, Compass, Calendar, Droplet, HeartPulse, Wrench, Trophy, Stethoscope, BookOpen } from 'lucide-react';
import { Species, Language } from '../types';
import { SPECIES_LIST } from '../data/speciesData';
import { TRANSLATIONS } from '../utils/translations';
import { isSpeciesUnlocked } from '../utils/license';
import { getIconDomain, isFeedRationIcon } from '../utils/iconDomain';
import { CourseProgressMap, getCourseByIconId, getCourseCompletionPercent } from '../data/coursesData';
import { getLocalizedPlanPricing, getServicePlanPricing } from '../data/currencies';

interface SpeciesSelectorProps {
  selectedSpeciesId: string;
  onSelectSpecies: (speciesId: string) => void;
  lang: Language;
  currency?: string;
  isActivated?: boolean;
  onRequireActivation?: (speciesId?: string) => void;
  onOpenCourse?: (iconId: string) => void;
  courseProgress?: CourseProgressMap;
  focusSearchToken?: number;
}

export const SpeciesSelector: React.FC<SpeciesSelectorProps> = ({
  selectedSpeciesId,
  onSelectSpecies,
  lang,
  currency,
  isActivated = false,
  onRequireActivation,
  onOpenCourse,
  courseProgress = {},
  focusSearchToken = 0,
}) => {
  const [filter, setFilter] = useState<'all' | 'land' | 'aquatic' | 'specialty' | 'crops' | 'agro' | 'offgrid' | 'knowledge'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const t = TRANSLATIONS[lang];
  const planPricing = getLocalizedPlanPricing(lang, undefined, currency);

  useEffect(() => {
    if (focusSearchToken > 0) {
      const timer = setTimeout(() => {
        const el = searchInputRef.current;
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.focus();
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [focusSearchToken]);

  const filteredSpecies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPECIES_LIST.filter((s) => {
      if (filter !== 'all' && s.category !== filter) return false;
      if (!q) return true;
      const haystack = [
        s.id,
        s.name,
        s.nameEn,
        s.nameFr,
        s.nameEs,
        s.nameDe || '',
        s.nameZh,
        s.description,
        s.descriptionEn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, searchQuery]);

  const getSpeciesName = (s: Species) => {
    switch (lang) {
      case 'de':
        return s.nameDe || s.nameEn;
      case 'zh':
        return s.nameZh || s.nameEn;
      case 'fr':
        return s.nameFr;
      case 'es':
        return s.nameEs;
      case 'en':
        return s.nameEn;
      case 'ar':
      default:
        return s.name;
    }
  };

  const getSpeciesDesc = (s: Species) => {
    switch (lang) {
      case 'de':
        return s.descriptionDe || s.descriptionEn;
      case 'zh':
        return s.descriptionZh || s.descriptionEn;
      case 'fr':
        return s.descriptionFr;
      case 'es':
        return s.descriptionEs;
      case 'en':
        return s.descriptionEn;
      case 'ar':
      default:
        return s.description;
    }
  };

  const getSpeciesUnit = (s: Species) => {
    switch (lang) {
      case 'de':
        return s.unitDe || s.unitEn;
      case 'zh':
        return s.unitZh || s.unitEn;
      case 'fr':
        return s.unitFr;
      case 'es':
        return s.unitEs;
      case 'en':
        return s.unitEn;
      case 'ar':
      default:
        return s.unit;
    }
  };

  const getSpeciesIcon = (iconName: Species['iconName'], className: string) => {
    switch (iconName) {
      case 'bird':
        return <Bird className={className} />;
      case 'egg':
        return <Egg className={className} />;
      case 'wheat':
        return <Wheat className={className} />;
      case 'cow':
        return <Milestone className={className} />;
      case 'trending-up':
        return <TrendingUp className={className} />;
      case 'fish':
        return <Fish className={className} />;
      case 'pig':
        return <PiggyBank className={className} />;
      case 'bee':
        return <Hexagon className={className} />;
      case 'rabbit':
        return <Sparkles className={className} />;
      case 'camel':
        return <Sun className={className} />;
      case 'goat':
        return <Milk className={className} />;
      case 'mushroom':
        return <Flower2 className={className} />;
      case 'azolla':
        return <Sprout className={className} />;
      case 'alfalfa':
        return <Leaf className={className} />;
      case 'snail':
        return <Snail className={className} />;
      case 'mariculture':
        return <Waves className={className} />;
      case 'fruit_trees':
        return <Trees className={className} />;
      case 'spirulina':
        return <Dna className={className} />;
      case 'hydroponics':
        return <Droplets className={className} />;
      case 'bsf_insects':
        return <Bug className={className} />;
      case 'vermicompost':
        return <Worm className={className} />;
      case 'cheese_making':
        return <CookingPot className={className} />;
      case 'olive_oil':
        return <Citrus className={className} />;
      case 'dairy_butter_ghee':
        return <GlassWater className={className} />;
      case 'essential_oils':
        return <FlaskConical className={className} />;
      case 'agro_preserves':
        return <Apple className={className} />;
      case 'feed_pelleting':
        return <Factory className={className} />;
      case 'bee_products':
        return <Gem className={className} />;
      case 'date_palm_processing':
        return <Palmtree className={className} />;
      case 'botanical_perfumery':
        return <SprayCan className={className} />;
      case 'natural_soap_cosmetics':
        return <Bath className={className} />;
      case 'cold_oil_seeds':
        return <Nut className={className} />;
      case 'biogas_biofertilizer':
        return <Flame className={className} />;
      case 'poultry_hatchery':
        return <Thermometer className={className} />;
      case 'hydraulic_ram_pump':
        return <Gauge className={className} />;
      case 'vortex_cold_room':
        return <Snowflake className={className} />;
      case 'evaporative_cooler':
        return <Wind className={className} />;
      case 'solar_chimney_dryer':
        return <SunMedium className={className} />;
      case 'olla_coil_irrigation':
        return <Cog className={className} />;
      case 'vortex_hybrid_plant':
        return <Orbit className={className} />;
      case 'animal_manure_fertilizer':
        return <Recycle className={className} />;
      case 'trompe_air_compressor':
        return <Waves className={className} />;
      case 'charcoal_all_methods':
        return <Flame className={className} />;
      case 'fog_dew_harvester':
        return <CloudRain className={className} />;
      case 'thermal_egg_incubator':
        return <ThermometerSun className={className} />;
      case 'vinegar_probiotic_em':
        return <FlaskConical className={className} />;
      case 'fish_amino_acid':
        return <Dna className={className} />;
      case 'wool_yarn_mill':
        return <Spool className={className} />;
      case 'protected_vegetables':
        return <Tent className={className} />;
      case 'circular_farm_hub':
        return <RefreshCw className={className} />;
      case 'beekeeper_calendar':
        return <CalendarDays className={className} />;
      case 'marine_fishing':
        return <Ship className={className} />;
      case 'inland_fishing':
        return <Compass className={className} />;
      case 'aquaponics':
        return (
          <span className="relative inline-flex items-center justify-center size-5">
            <Fish className="size-3.5 -translate-x-0.5 translate-y-0.5" />
            <Sprout className="size-3.5 translate-x-0.5 -translate-y-0.5" />
          </span>
        );
      case 'mullet':
        return (
          <span className="relative inline-flex items-center justify-center size-5">
            <Fish className="size-4" />
            <Droplet className="size-2.5 -translate-x-1 translate-y-1 opacity-80" />
          </span>
        );
      case 'eel':
        return (
          <span className="relative inline-flex items-center justify-center size-5">
            <Waves className="size-4" />
            <Compass className="size-2.5 translate-x-0.5 -translate-y-0.5 opacity-80" />
          </span>
        );
      case 'catfish_clarias':
        return <Fish className={className} />;
      case 'pikeperch_trout':
        return (
          <span className="relative inline-flex items-center justify-center size-5">
            <Fish className="size-3.5 -translate-x-0.5" />
            <Snowflake className="size-3 translate-x-0.5 -translate-y-0.5 opacity-80" />
          </span>
        );
      case 'planting_calendar':
        return <Calendar className={className} />;
      case 'modern_irrigation':
        return <Droplet className={className} />;
      case 'natural_fertilizers':
        return <FlaskConical className={className} />;
      case 'livestock_beekeeping_hub':
        return <HeartPulse className={className} />;
      case 'farm_equipment':
        return <Wrench className={className} />;
      case 'agri_news_quiz':
        return <Trophy className={className} />;
      case 'plant_pathology':
        return <Stethoscope className={className} />;
      case 'agri_extension':
        return <BookOpen className={className} />;
      case 'agri_nursery':
        return <Sprout className={className} />;
      default:
        return <Wheat className={className} />;
    }
  };

  const customerGroups = useMemo(() => {
    const pickLabel = (ar: string, en: string, fr: string, es: string, de: string, zh: string) =>
      lang === 'ar' ? ar : lang === 'fr' ? fr : lang === 'es' ? es : lang === 'de' ? de : lang === 'zh' ? zh : en;

    return [
      {
        id: 'poultry_hatchery',
        title: pickLabel('الدواجن والتفقيس', 'Poultry & Hatchery', 'Volailles & Couvoirs', 'Aves e Incubación', 'Geflügel & Brut', '家禽与孵化'),
        subtitle: pickLabel('اللحم، البياض، معامل التفقيس والفقاسات الحرارية', 'Broilers, layers, hatcheries & outage-proof incubators', 'Poulets, pondeuses et couvoirs', 'Engorde, ponedoras e incubadoras', 'Masthähnchen, Legehennen & Brut', '肉鸡、蛋鸡与孵化设备'),
        icon: <Bird className="size-4 text-emerald-700" />,
        ids: ['broiler', 'layer', 'poultry_hatchery', 'thermal_egg_incubator'],
      },
      {
        id: 'livestock_rabbits',
        title: pickLabel('المواشي والمجترات والأرانب', 'Livestock, Ruminants & Rabbits', 'Bovins, Ovins, Caprins & Lapins', 'Ganado, Rumiantes y Conejos', 'Rinder, Schafe, Ziegen & Kaninchen', '牛羊驼兔等畜牧养殖'),
        subtitle: pickLabel('أبقار الحليب والتسمين، الأغنام، الماعز، الإبل والأرانب', 'Dairy & beef cattle, sheep, goats, camels, rabbits & swine', 'Vaches laitières/viande, ovins, caprins, chameaux et lapins', 'Vacuno, ovino, caprino, camellos y cunicultura', 'Milch- & Mastrinder, Schafe, Ziegen, Kamele & Kaninchen', '奶牛、肉牛、绵羊、山羊、骆驼与肉兔'),
        icon: <Milestone className="size-4 text-emerald-700" />,
        ids: ['dairy_cow', 'beef_cow', 'sheep', 'dairy_goat', 'camel', 'rabbit', 'swine'],
      },
      {
        id: 'fisheries_aqua',
        title: pickLabel('الأكوابونيك وتربية المائيات والصيد البحري والقاري', 'Aquaponics, Aquaculture & Capture Fisheries', 'Aquaponie, Aquaculture & Pêche', 'Acuaponía, Acuicultura y Pesca', 'Aquaponik, Aquakultur & Fischerei', '鱼菜共生、水产养殖与捕捞'),
        subtitle: pickLabel('المائيات المدمجة، بوري المياه العذبة، صيد وتربية الأنقليس (الجزائر وتونس)، السلور، التروتة والساندر، البلطي، الكارب والمصايد', 'Aquaponics, Freshwater Mullet, Maghreb Eel, Catfish, Trout/Sandre, Tilapia, Carp, Seabass & Capture', 'Aquaponie, Mulet eau douce, Anguille (DZ/TN), Silure, Truite/Sandre, Tilapia, Carpe et Pêche', 'Acuaponía, Lisa agua dulce, Anguila (DZ/TN), Bagre, Trucha/Sandre, Tilapia, Carpa y Pesca', 'Aquaponik, Süßwasser-Meeräsche, Aal (DZ/TN), Wels, Forelle/Zander, Tilapia, Karpfen & Fischerei', '鱼菜共生、淡水鲻鱼、阿尔及利亚/突尼斯鳗鱼、鲶鱼、虹鳟梭鲈、罗非鱼、鲤鱼与捕捞'),
        icon: <Fish className="size-4 text-sky-700" />,
        ids: ['aquaponics', 'mullet', 'eel', 'catfish_clarias', 'pikeperch_trout', 'tilapia', 'carp', 'seabass', 'mariculture', 'spirulina', 'marine_fishing', 'inland_fishing'],
      },
      {
        id: 'bees_snails_bio',
        title: pickLabel('النحل والحلزون والحشرات النافعة', 'Bees, Snails & Bio-Cultures', 'Apiculture, Escargots & Bio-Cultures', 'Apicultura, Caracoles e Insectos', 'Imkerei, Schnecken & Bio-Kulturen', '蜜蜂、蜗牛与微生物/昆虫'),
        subtitle: pickLabel('المناحل، الرزنامة السنوية ومنتجات الخلية، الحلزون، BSF والفيرمي', 'Honeybees, 12-month almanac, hive products, snails, BSF & vermicompost', 'Ruches, calendrier apicole, escargots, BSF et lombricompost', 'Colmenas, almanaque apícola, caracoles, BSF y humus', 'Bienen, Imkerkalender, Schnecken, BSF & Wurmkompost', '养蜂历、蜂产品、蜗牛、黑水虻与蚯蚓'),
        icon: <Hexagon className="size-4 text-amber-700" />,
        ids: ['honeybee', 'beekeeper_calendar', 'bee_products', 'snail', 'bsf_insects', 'vermicompost'],
      },
      {
        id: 'crops_greenhouses',
        title: pickLabel('البيوت المحمية والبساتين والأعلاف الخضراء', 'Crops, Greenhouses & Orchards', 'Serres, Vergers & Fourrages Verts', 'Invernaderos, Frutales y Forrajes', 'Gewächshaus, Obst & Grünfutter', '设施蔬菜、果园与青绿饲料'),
        subtitle: pickLabel('الخضر المحمية ITCMI، الأشجار المثمرة، الفصة، الزراعة المائية والأزولا والفطر', 'Protected veg, fruit trees, alfalfa, hydroponics, azolla & mushrooms', 'Maraîchage ITCMI, arboriculture, luzerne, hydroponie et champignons', 'Hortalizas, frutales, alfalfa, hidroponía, azolla y hongos', 'Gemüsebau, Obstbau, Luzerne, Hydroponik, Azolla & Pilze', '温室蔬菜、果树林木、苜蓿、水培牧草与食用菌'),
        icon: <Sprout className="size-4 text-emerald-700" />,
        ids: ['protected_vegetables', 'fruit_trees', 'alfalfa', 'hydroponics', 'azolla', 'mushroom'],
      },
      {
        id: 'agro_circular',
        title: pickLabel('الصناعات التحويلية والأسمدة والمزرعة الدائرية', 'Agro-Processing, Compost & Circular Farm', 'Transformation Agroalimentaire & Ferme Circulaire', 'Agroindustria, Compost y Granja Circular', 'Verarbeitung, Dünger & Kreislaufhof', '农产品加工、有机肥与生态循环'),
        subtitle: pickLabel('الأجبان، الزيوت، التمور، العطور والصابون، الأعلاف، البيوغاز، الأسمدة، الفحم والصوف', 'Circular hub, dairy, olives, dates, oils, soap, feed mill, biogas, compost, charcoal & wool', 'Ferme circulaire, fromages, huile, dattes, savon, biogaz, compost et laine', 'Granja circular, quesos, aceite, dátiles, jabón, biogás y compost', 'Kreislaufhof, Käse, Olivenöl, Datteln, Seife, Biogas & Kompost', '生态闭环、乳品油料、椰枣护肤、沼气堆肥与木炭毛纺'),
        icon: <Factory className="size-4 text-amber-700" />,
        ids: ['circular_farm_hub', 'cheese_making', 'dairy_butter_ghee', 'olive_oil', 'date_palm_processing', 'agro_preserves', 'essential_oils', 'botanical_perfumery', 'natural_soap_cosmetics', 'cold_oil_seeds', 'feed_pelleting', 'biogas_biofertilizer', 'animal_manure_fertilizer', 'charcoal_all_methods', 'vinegar_probiotic_em', 'fish_amino_acid', 'wool_yarn_mill'],
      },
      {
        id: 'offgrid_engineering',
        title: pickLabel('الهندسة بدون كهرباء وأنظمة الفورتكس', 'Zero-Electricity & Vortex Engineering', 'Ingénierie 0 Électricité & Vortex', 'Ingeniería Sin Electricidad y Vórtice', 'Stromlose Technik & Vortex', '无电农业工程与涡流制冷'),
        subtitle: pickLabel('مضخة الكبس، ضاغط الترومب، تبريد الفورتكس، البراد التبخيري، التجفيف الشمسي وحصاد الضباب', 'Ram pump, water trompe, vortex cooling, desert cooler, solar dryer, olla & fog mesh', 'Bélier hydraulique, trompe, vortex, frigo désert, séchoir solaire et filet brouillard', 'Ariete hidráulico, trompa, vórtice, nevera desierto y secador solar', 'Widderpumpe, Wassertrompe, Vortex-Kühlung, Verdunstungskühler & Solartrockner', '水锤泵、水力空压、涡流冷库、蒸发冷箱与集雾系统'),
        icon: <Cog className="size-4 text-sky-700" />,
        ids: ['hydraulic_ram_pump', 'trompe_air_compressor', 'vortex_cold_room', 'vortex_hybrid_plant', 'evaporative_cooler', 'solar_chimney_dryer', 'olla_coil_irrigation', 'fog_dew_harvester'],
      },
      {
        id: 'knowledge_extension',
        title: pickLabel('الموسوعات الزراعية، تشخيص الأمراض، الإرشاد والمسابقات', 'Agri Encyclopedias, Plant Pathology, Extension & Quizzes', 'Encyclopédies, Maladies des Plantes, Conseil & Quiz', 'Enciclopedias, Sanidad Vegetal, Extensión y Concursos', 'Agrarlexika, Pflanzenschutz, Beratung & Quiz', '农技百科、病虫害诊断、农技推广与竞赛'),
        subtitle: pickLabel('مواعيد الزراعة، الري الحديث، الأسمدة الطبيعية، دليل الإنتاج الحيواني، المعدات، الأخبار والمسابقات، أمراض النباتات والإرشاد الفلاحي', 'Planting calendar, modern irrigation, natural fertilizers, livestock hub, equipment, news & quiz, plant pathology & rapid extension', 'Calendrier de semis, irrigation, engrais bio, guide élevage, matériel, actus & quiz, maladies des plantes et conseil rapide', 'Siembra, riego moderno, bioinsumos, guía animal, maquinaria, noticias/quiz, sanidad vegetal y extensión', 'Aussaatkalender, Bewässerung, Naturdünger, Vieh-Guide, Geräte, News/Quiz, Pflanzenschutz & Beratung', '种植历、现代灌溉、天然肥料、畜牧蜂业指南、农机具、资讯竞赛、病害诊断与推广指导'),
        icon: <BookOpen className="size-4 text-teal-700" />,
        ids: ['agri_nursery', 'planting_calendar', 'modern_irrigation', 'natural_fertilizers', 'livestock_beekeeping_hub', 'farm_equipment', 'agri_news_quiz', 'plant_pathology', 'agri_extension'],
      },
    ];
  }, [lang]);

  const groupedSections = useMemo(() => {
    const byId = new Map<string, Species>(filteredSpecies.map((s) => [s.id, s]));
    const assigned = new Set<string>();
    const sections = customerGroups
      .map((group) => {
        const items = group.ids
          .map((id) => {
            const item = byId.get(id);
            if (item) assigned.add(id);
            return item;
          })
          .filter((item): item is Species => Boolean(item));
        return { ...group, items };
      })
      .filter((section) => section.items.length > 0);

    const remaining = filteredSpecies.filter((s) => !assigned.has(s.id));
    if (remaining.length > 0) {
      sections.push({
        id: 'other',
        title: lang === 'ar' ? 'وحدات إضافية' : 'Additional Modules',
        subtitle: '',
        icon: <Wheat className="size-4 text-slate-600" />,
        ids: remaining.map((r) => r.id),
        items: remaining,
      });
    }
    return sections;
  }, [filteredSpecies, customerGroups, lang]);

  const renderSpeciesCard = (species: Species) => {
    const isSelected = species.id === selectedSpeciesId;
    const isUnlocked = isSpeciesUnlocked(species.id);
    const isLocked = !isUnlocked;

    const handleClick = () => {
      if (isLocked && onRequireActivation) {
        onRequireActivation(species.id);
        return;
      }
      onSelectSpecies(species.id);
    };

    const course = getCourseByIconId(species.id);
    const coursePct = course ? getCourseCompletionPercent(course, courseProgress) : 0;
    const servicePricing = getServicePlanPricing(species.id, lang, undefined, currency);
    const isFlagship = servicePricing.isExclusiveFlagship;

    return (
      <div
        key={species.id}
        id={`species-btn-${species.id}`}
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        className={`group relative flex flex-col items-start min-w-0 w-full overflow-hidden rounded-xl border p-2.5 sm:p-3 text-start transition-all cursor-pointer ${
          isSelected
            ? 'border-emerald-600 bg-emerald-50/50 shadow-xs ring-2 ring-emerald-600/20'
            : isFlagship && isLocked
            ? 'border-amber-400 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white hover:border-amber-300 shadow-sm'
            : isLocked
            ? 'border-slate-200 bg-slate-50/60 hover:border-amber-400 hover:bg-amber-50/20'
            : 'border-slate-200 bg-white hover:border-emerald-400 hover:bg-slate-50/70'
        }`}
      >
        <div className="flex w-full min-w-0 items-center justify-between gap-1.5 mb-2">
          <div
            className={`flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
              isSelected
                ? 'bg-emerald-600 text-white'
                : isFlagship && isLocked
                ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                : isLocked
                ? 'bg-slate-200/80 text-slate-500'
                : 'bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-700'
            }`}
          >
            {getSpeciesIcon(species.iconName, 'size-4.5 sm:size-5')}
          </div>

          {isLocked ? (
            <div
              title={servicePricing.badge}
              className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-black shadow-2xs min-w-0 max-w-[calc(100%-2.5rem)] truncate ${
                isFlagship
                  ? 'bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 text-slate-950 border border-amber-200'
                  : 'bg-amber-400 text-slate-950'
              }`}
            >
              <Lock className="size-2.5 text-slate-950 shrink-0" />
              <span className="truncate">{isFlagship ? `👑 ${servicePricing.badge}` : servicePricing.badge}</span>
            </div>
          ) : !isActivated ? (
            <span className="rounded-md bg-emerald-600 text-white px-1.5 py-0.5 text-[10px] font-black shadow-2xs shrink-0">
              {lang === 'ar'
                ? 'مجاني'
                : lang === 'zh'
                ? '免费'
                : lang === 'fr'
                ? 'GRATUIT'
                : lang === 'es'
                ? 'GRATIS'
                : lang === 'de'
                ? 'FREI'
                : 'FREE'}
            </span>
          ) : (
            <span className="text-[11px] font-medium text-slate-400 min-w-0 truncate">
              {getSpeciesUnit(species)}
            </span>
          )}
        </div>

        <div className={`w-full min-w-0 font-bold text-xs sm:text-sm line-clamp-1 ${isFlagship && isLocked ? 'text-amber-300' : 'text-slate-900'}`}>
          {getSpeciesName(species)}
        </div>

        <div className={`w-full min-w-0 text-[11px] line-clamp-1 mt-0.5 ${isFlagship && isLocked ? 'text-slate-300' : 'text-slate-500'}`}>
          {getSpeciesDesc(species)}
        </div>

        <div className={`mt-2.5 flex w-full min-w-0 items-center justify-between gap-1.5 border-t pt-1.5 text-[10px] ${isFlagship && isLocked ? 'border-slate-700 text-amber-200/90' : 'border-slate-200/80 text-slate-600'}`}>
          {isFlagship && isLocked ? (
            <>
              <span className="truncate">{lang === 'ar' ? 'حصري سري' : 'EXCLUSIVE'}</span>
              <span className="shrink-0">{servicePricing.priceText}</span>
            </>
          ) : isFeedRationIcon(species) ? (
            <>
              <span className="truncate">FCR: {species.defaultFcr}</span>
              <span className="shrink-0">{species.proteinRange[0]}-{species.proteinRange[1]}% P</span>
            </>
          ) : getIconDomain(species) === 'fisheries' ? (
            <>
              <span className="truncate">{lang === 'ar' ? 'صيد وإمداد بارد' : lang === 'fr' ? 'Pêche & Glace' : lang === 'zh' ? '捕捞与冷链' : 'Capture & Ice'}</span>
              <span className="truncate">{getSpeciesUnit(species)}</span>
            </>
          ) : getIconDomain(species) === 'offgrid' ? (
            <>
              <span className="truncate">{lang === 'ar' ? '0 كهرباء / هندسي' : '0-Power Engineering'}</span>
              <span className="truncate">{getSpeciesUnit(species)}</span>
            </>
          ) : species.id === 'beekeeper_calendar' ? (
            <>
              <span className="truncate">{lang === 'ar' ? 'روزنامة + تنبيهات' : lang === 'fr' ? 'Calendrier + Alertes' : lang === 'zh' ? '工作历 + 智能提醒' : 'Almanac & Alerts'}</span>
              <span className="truncate">{getSpeciesUnit(species)}</span>
            </>
          ) : species.id === 'circular_farm_hub' ? (
            <>
              <span className="truncate">{lang === 'ar' ? 'دائرة متكاملة + تقويم' : 'Circular Loop & Calendar'}</span>
              <span className="truncate">{getSpeciesUnit(species)}</span>
            </>
          ) : species.id === 'protected_vegetables' ? (
            <>
              <span className="truncate">{lang === 'ar' ? 'دفيئة وخضر ITCMI' : 'ITCMI Protected Veg'}</span>
              <span className="truncate">{getSpeciesUnit(species)}</span>
            </>
          ) : getIconDomain(species) === 'agro' ? (
            <>
              <span className="truncate">{lang === 'ar' ? 'تصنيع ومردود' : 'Agro-Processing'}</span>
              <span className="truncate">{getSpeciesUnit(species)}</span>
            </>
          ) : getIconDomain(species) === 'hatchery' ? (
            <>
              <span className="truncate">{lang === 'ar' ? 'تفقيس وحضانة' : 'Hatchery'}</span>
              <span className="truncate">{getSpeciesUnit(species)}</span>
            </>
          ) : species.category === 'knowledge' ? (
            <>
              <span className="truncate">
                {species.id === 'plant_pathology'
                  ? (lang === 'ar' ? 'تشخيص وعلاج' : lang === 'fr' ? 'Diagnostic & Soins' : 'Diagnostics & IPM')
                  : species.id === 'agri_news_quiz'
                  ? (lang === 'ar' ? 'أخبار ومسابقات' : lang === 'fr' ? 'Actus & Quiz' : 'News & Quiz')
                  : species.id === 'agri_extension'
                  ? (lang === 'ar' ? 'توجيه وإرشاد' : lang === 'fr' ? 'Conseil Rapide' : 'Extension Hub')
                  : species.id === 'agri_nursery'
                  ? (lang === 'ar' ? 'مشتلة وإكثار' : lang === 'fr' ? 'Pépinière' : 'Nursery Hub')
                  : (lang === 'ar' ? 'موسوعة تفاعلية' : lang === 'fr' ? 'Guide Interactif' : 'Interactive Hub')}
              </span>
              <span className="truncate">{getSpeciesUnit(species)}</span>
            </>
          ) : (
            <>
              <span className="truncate">{lang === 'ar' ? 'زراعة وإنتاج حيوي' : 'Bio-Production'}</span>
              <span className="truncate">{getSpeciesUnit(species)}</span>
            </>
          )}
        </div>

        {course && (
          isLocked ? (
            <div className={`mt-2 w-full min-w-0 inline-flex items-center justify-between gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold ${
              isFlagship
                ? 'border-amber-400/50 bg-slate-800 text-amber-200'
                : 'border-amber-300/90 bg-amber-50/90 text-amber-950'
            }`}>
              <span className="inline-flex min-w-0 flex-1 items-center gap-1">
                <GraduationCap className={`size-4 sm:size-5 shrink-0 ${isFlagship ? 'text-amber-300' : 'text-amber-950 fill-current'}`} />
                <span className="truncate">
                  {isFlagship
                    ? (lang === 'ar' ? 'المخطط السري الحصري' : lang === 'zh' ? '绝密旗舰工程方案' : 'Exclusive Secret Blueprint')
                    : (lang === 'ar' ? 'يشمل كورس تدريبي' : lang === 'zh' ? '含配套培训课程' : 'Includes Course')}
                </span>
              </span>
              <Lock className={`size-3 shrink-0 ${isFlagship ? 'text-amber-300' : 'text-amber-700'}`} />
            </div>
          ) : onOpenCourse ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenCourse(species.id);
              }}
              className={`mt-2 w-full min-w-0 inline-flex items-center justify-between gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                coursePct === 100
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                  : 'border-violet-200 bg-violet-50/90 text-violet-900 hover:border-violet-400 hover:bg-violet-100'
              }`}
            >
              <span className="inline-flex min-w-0 flex-1 items-center gap-1">
                <GraduationCap className="size-4 sm:size-5 text-current fill-current shrink-0" />
                <span className="truncate">
                  {lang === 'ar' ? 'الكورس المدمج' : lang === 'zh' ? '内置专业课程' : 'Icon Course'}
                </span>
              </span>
              {coursePct === 100 ? (
                <Check className="size-3.5 text-emerald-600 shrink-0" />
              ) : coursePct > 0 ? (
                <span className="text-violet-800 font-extrabold shrink-0">{coursePct}%</span>
              ) : (
                <span className="text-[10px] font-extrabold text-violet-700 shrink-0">
                  {lang === 'ar' ? 'افتح' : lang === 'zh' ? '打开' : 'Open'}
                </span>
              )}
            </button>
          ) : null
        )}
      </div>
    );
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-5 shadow-sm">
      <div className="flex flex-col gap-3 pb-4 border-b border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Wheat className="size-4 text-emerald-600 shrink-0" />
              <span>{t.step1Title}</span>
              <span className="text-xs font-mono font-semibold text-slate-600 tabular-nums">
                ({filteredSpecies.length})
              </span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {t.step1Desc}
            </p>
          </div>

          <div className="relative w-full md:w-80 shrink-0">
            <Search className="size-4 text-emerald-700 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              id="input-species-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'ابحث عن أي مشروع (شمسية، أكوابونيك، صيد، نحل، دجاج...)'
                  : lang === 'fr'
                  ? 'Rechercher un module (aquaponie, pêche, abeilles, poulet...)'
                  : 'Search any module (aquaponics, fishing, poultry, bees...)'
              }
              className="w-full min-h-[44px] rounded-xl border-2 border-slate-300 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:outline-none ps-9 pe-9 text-xs font-semibold text-slate-900 placeholder:text-slate-500 shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 -translate-y-1/2 end-2 p-1.5 rounded-md text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter categories — spacious touch targets */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 text-xs">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'all'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterAll}
          </button>
          <button
            type="button"
            onClick={() => setFilter('land')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'land'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterLand}
          </button>
          <button
            type="button"
            onClick={() => setFilter('aquatic')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'aquatic'
                ? 'bg-white text-sky-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterAquatic}
          </button>
          <button
            type="button"
            onClick={() => setFilter('specialty')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'specialty'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterSpecialty}
          </button>
          <button
            type="button"
            onClick={() => setFilter('crops')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'crops'
                ? 'bg-white text-emerald-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterCrops}
          </button>
          <button
            type="button"
            onClick={() => setFilter('agro')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'agro'
                ? 'bg-white text-amber-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterAgro}
          </button>
          <button
            type="button"
            onClick={() => setFilter('offgrid')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'offgrid'
                ? 'bg-white text-sky-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterOffgrid}
          </button>
          <button
            type="button"
            onClick={() => setFilter('knowledge')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'knowledge'
                ? 'bg-white text-teal-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterKnowledge}
          </button>
        </div>
      </div>

      {/* Grid of species options */}
      {filteredSpecies.length === 0 ? (
        <div className="py-10 text-center space-y-2">
          <p className="text-xs font-semibold text-slate-500">
            {lang === 'ar' ? 'لا توجد أيقونة مطابقة لبحثك.' : 'No icons match your search.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilter('all');
            }}
            className="min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {lang === 'ar' ? 'عرض جميع الأيقونات' : 'Show all icons'}
          </button>
        </div>
      ) : (
      <div className="space-y-6 pt-4 w-full">
        {groupedSections.map((section) => (
          <section key={section.id} className="space-y-2.5 w-full min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2 min-w-0">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 border border-slate-200">
                  {section.icon}
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                    {section.title}
                  </h3>
                  {section.subtitle && (
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {section.subtitle}
                    </p>
                  )}
                </div>
              </div>
              <span className="text-[11px] font-mono font-semibold text-slate-500 tabular-nums shrink-0">
                {section.items.length} {lang === 'ar' ? 'وحدات' : lang === 'fr' ? 'modules' : lang === 'zh' ? '项' : 'modules'}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 w-full">
              {section.items.map((species) => renderSpeciesCard(species))}
            </div>
          </section>
        ))}
      </div>
      )}
    </div>
  );
};
