import { Language } from '../types';

export type AlmanacSeasonId =
  | 'winter_prep'
  | 'spring_swarm'
  | 'summer_harvest'
  | 'late_summer_extract'
  | 'wintering_training';

export type TaskCadence = 'once' | 'weekly' | 'biweekly' | 'critical' | 'seasonal';

export interface AlmanacTask {
  id: string;
  title: string;
  cadence: TaskCadence;
  cadenceLabel: string;
  alertMessage: string;
}

export interface AlmanacMonthEntry {
  monthIndex: number; // 1..12
  monthName: string;
  seasonId: AlmanacSeasonId;
  seasonTitle: string;
  summary: string;
  tasks: AlmanacTask[];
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

export function getBeekeeperAlmanacCredit(lang: Language): {
  title: string;
  author: string;
} {
  return {
    title: pick(
      lang,
      'برنامج العمل السنوي في تربية النحل (روزنامة النحال الـ 12 شهراً)',
      'Annual Beekeeper Work Program (12-Month Apiary Almanac)',
      'Programme de Travail Annuel de l\'Apiculteur (12 Mois)',
      'Programa Anual del Apicultor (Calendario 12 Meses)',
      'Jährlicher Imker-Arbeitskalender (12 Monate)',
      '养蜂人全年12个月作业日历与提醒'
    ),
    author: pick(
      lang,
      'إعداد الأستاذ المتخصص خضراوي السعيد / الخزارة، قالمة – دروس قناة المعرفة (سبتمبر 2020)',
      'Prepared by Specialist Prof. Khedraoui El Said / El Khazara, Guelma – Knowledge Channel Lessons (Sep 2020)',
      'Préparé par Prof. Khedraoui El Said / El Khazara, Guelma – Cours Chaîne Al-Maarifah (Sept 2020)'
    ),
  };
}

export function getAlmanacSeasons(lang: Language): { id: 'all' | AlmanacSeasonId; label: string; monthsRange: string }[] {
  return [
    { id: 'all', label: pick(lang, 'كل السنة (12 شهراً)', 'Full Year (12 Mo)'), monthsRange: '1–12' },
    { id: 'winter_prep', label: pick(lang, '1. الشتاء البارد والتهيئة', '1. Cold Winter & Prep'), monthsRange: '1–2' },
    { id: 'spring_swarm', label: pick(lang, '2. الربيع والتطريد والنشاط', '2. Spring & Swarming'), monthsRange: '3–4' },
    { id: 'summer_harvest', label: pick(lang, '3. ذروة الصيف وجني المنتجات', '3. Peak Summer & Harvest'), monthsRange: '5–7' },
    { id: 'late_summer_extract', label: pick(lang, '4. أواخر الصيف والفرز', '4. Late Summer & Extraction'), monthsRange: '8–9' },
    { id: 'wintering_training', label: pick(lang, '5. التشتية والصيانة والتكوين', '5. Wintering & Training'), monthsRange: '10–12' },
  ];
}

export function getBeekeeperAlmanac(lang: Language): AlmanacMonthEntry[] {
  const seasons: Record<AlmanacSeasonId, string> = {
    winter_prep: pick(lang, 'الشتاء البارد والتهيئة (جانفي – فيفري)', 'Cold Winter & Prep (Jan–Feb)', 'Hiver Froid & Préparation (Jan–Fév)'),
    spring_swarm: pick(lang, 'موسم الربيع والتطريد والنشاط (مارس – أفريل)', 'Spring Swarming & Activity (Mar–Apr)', 'Printemps, Essaimage & Activité (Mar–Avr)'),
    summer_harvest: pick(lang, 'ذروة النشاط الصيفي وجني المنتجات (ماي – جويلية)', 'Peak Summer & Harvest (May–Jul)', 'Pic Estival & Récoltes (Mai–Juil)'),
    late_summer_extract: pick(lang, 'أواخر الصيف والفرز والاستعداد للخريف (أوت – سبتمبر)', 'Late Summer, Extraction & Autumn Prep (Aug–Sep)', 'Fin d\'Été, Extraction & Automne (Août–Sept)'),
    wintering_training: pick(lang, 'التشتية والصيانة والتكوين (أكتوبر – ديسمبر)', 'Wintering, Maintenance & Training (Oct–Dec)', 'Hivernage, Maintenance & Formation (Oct–Déc)'),
  };

  const cLabel = {
    critical: pick(lang, 'تنبيه حرج', 'Critical Alert', 'Alerte Critique'),
    weekly: pick(lang, 'فحص أسبوعي', 'Weekly (7d)', 'Hebdomadaire'),
    biweekly: pick(lang, 'كل 15 يوماً', 'Every 15 Days', 'Tous les 15 j'),
    seasonal: pick(lang, 'عمل موسمي', 'Seasonal Task', 'Action Saisonnière'),
    once: pick(lang, 'تجهيز مسبق', 'Prep & Setup', 'Préparation'),
  };

  return [
    {
      monthIndex: 1,
      monthName: pick(lang, 'جانفي (يناير)', 'January', 'Janvier', 'Enero', 'Januar', '一月'),
      seasonId: 'winter_prep',
      seasonTitle: seasons.winter_prep,
      summary: pick(
        lang,
        'حماية الطوائف من البرد والأمطار، توفير التغذية الشتوية، وشراء/تجهيز الصناديق والأساسات الشمعية قبل ارتفاع أسعار الربيع.',
        'Keep hives shut in cold weather, check rain leaks, supply winter feed/pollen patties, and buy boxes & wax foundation before spring price hikes.'
      ),
      tasks: [
        {
          id: 'm1-t1',
          title: pick(lang, 'تجنب فتح الخلايا أثناء البرد الشديد (تُفتح مؤقتاً في الأيام المشمسة الدافئة فقط)', 'Avoid opening hives during cold spells (open briefly only on sunny warm days)', 'Éviter d\'ouvrir les ruches par grand froid (uniquement par beau soleil)'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'تنبيه جانفي: لا تفتح الخلايا في البرد إلا في يوم مشمس دافئ لكي لا تبرد الحضنة!', 'January Alert: Keep hives closed in cold weather; open only briefly on sunny days.'),
        },
        {
          id: 'm1-t2',
          title: pick(lang, 'تفقد تسربات مياه الأمطار فوق الغطاء الداخلي والخارجي وتجديد الأغطية التالفة فوراً', 'Inspect roofs for rainwater leaks and replace damaged hive covers immediately', 'Vérifier l\'étanchéité à la pluie et remplacer les toits abîmés'),
          cadence: 'seasonal',
          cadenceLabel: cLabel.seasonal,
          alertMessage: pick(lang, 'تفقد أغطية الخلايا بعد كل مطر لتجنب رطوبة العفن وتلف الأقراص.', 'Check hive lids after rain to stop dampness inside the brood box.'),
        },
        {
          id: 'm1-t3',
          title: pick(lang, 'توفير التغذية الشتوية (عسل مخزن أو بدائله، حبوب اللقاح أو العجينة البروتينية)', 'Supply winter nutrition (stored honey or substitutes, pollen or protein patty)', 'Fournir nourriture hivernale (miel/substituts, pollen ou pâte protéinée)'),
          cadence: 'biweekly',
          cadenceLabel: cLabel.biweekly,
          alertMessage: pick(lang, 'راجع مخزون العسل وقدم العجينة البروتينية عند نقص الغذاء.', 'Verify honey reserves and top up protein patty / winter candy.'),
        },
        {
          id: 'm1-t4',
          title: pick(lang, 'شراء وتجهيز الصناديق والعاسلات والأساسات الشمعية ومعدات النحالة قبل ارتفاع أسعارها في الربيع', 'Prepare & buy boxes, supers, wax foundations, and hive tools ahead of spring price rises', 'Préparer ruches, hausses et cires gaufrées avant la hausse des prix au printemps'),
          cadence: 'once',
          cadenceLabel: cLabel.once,
          alertMessage: pick(lang, 'فرصة التجهيز: اشترِ الصناديق والأساسات الشمعية في جانفي قبل غلاء الربيع.', 'Winter Prep: Assemble boxes and wire frames before spring swarm season.'),
        },
      ],
    },
    {
      monthIndex: 2,
      monthName: pick(lang, 'فيفري (فبراير)', 'February', 'Février', 'Febrero', 'Februar', '二月'),
      seasonId: 'winter_prep',
      seasonTitle: seasons.winter_prep,
      summary: pick(
        lang,
        'أول زيارة ربيعية، علاج الحضنة والفاروا الجماعي، تحفيز الملكات والعاملات الفتية بالعجينة البروتينية، وتهيئة أرضية المنحل والسياج ومصدات الرياح.',
        'First spring visit, clean dead bees, preventive foulbrood/Varroa cycle, stimulate queen & young nurse bees (6–12d) with protein patty, and prepare apiary fence & windbreaks.'
      ),
      tasks: [
        {
          id: 'm2-t1',
          title: pick(lang, 'إجراء أول زيارة ربيعية وتنظيف الخلايا من النحل الميت والبروبوليس المتراكم شتاءً', 'Conduct first spring inspection and clean dead bees and excess winter propolis', 'Effectuer la 1ère visite de printemps et nettoyer abeilles mortes et propolis'),
          cadence: 'seasonal',
          cadenceLabel: cLabel.seasonal,
          alertMessage: pick(lang, 'وقت أول زيارة ربيعية في فيفري: نظّف أرضية الخلية من النحل الميت والشوائب.', 'February First Visit: Clean bottom boards of dead winter bees and debris.'),
        },
        {
          id: 'm2-t2',
          title: pick(lang, 'المعالجة الوقائية المحتملة لأمراض الحضنة (العفن الأمريكي والأوروبي) + دورة أولى جماعية ضد الفاروا', 'Preventive brood disease check (AFB/EFB) + synchronized collective first Varroa treatment', 'Contrôle préventif du couvain (loque) + 1er traitement collectif contre le Varroa'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'تنبيه فيفري الحرج: طبّق الدورة الأولى الجماعية ضد الفاروا وافحص الحضنة ضد التعفن!', 'Critical February Task: Run collective early-spring Varroa treatment & inspect brood health.'),
        },
        {
          id: 'm2-t3',
          title: pick(lang, 'تقديم العجينة البروتينية لتحفيز الملكات على وضع البيض، وتنشيط العاملات الفتية (6–12 يوماً) لإنتاج الغذاء الملكي وحث الذكور على التلقيح السليم', 'Feed protein patty to stimulate queen laying, activate young nurse bees (6–12d) for royal jelly, and nurture drones', 'Donner pâte protéinée pour stimuler ponte, jeunes ouvrières (6–12j) et faux-bourdons'),
          cadence: 'biweekly',
          cadenceLabel: cLabel.biweekly,
          alertMessage: pick(lang, 'قدّم العجينة البروتينية لتحفيز الملكة ونضج النحل الحاضن والذكور.', 'Feed protein patty to boost queen brood laying and drone vigor.'),
        },
        {
          id: 'm2-t4',
          title: pick(lang, 'تهيئة المنحل: تنظيف الأرضية من الأشواك والأحجار، التسييج ضد الحيوانات، تركيب مصدات الرياح، تجهيز السجلات وتنسيق مواعيد الطرود', 'Clear apiary ground of thorns/stones, build animal fence, mount windbreaks, prep logbooks & book swarm dates', 'Nettoyer le rucher, clôturer, poser brise-vent, préparer registres et planifier essaims'),
          cadence: 'once',
          cadenceLabel: cLabel.once,
          alertMessage: pick(lang, 'هيّئ أرضية المنحل والسياج ومصدات الرياح وجهّز سجل المتابعة.', 'Prepare apiary windbreaks, fencing, and colony inspection records.'),
        },
      ],
    },
    {
      monthIndex: 3,
      monthName: pick(lang, 'مارس', 'March', 'Mars', 'Marzo', 'März', '三月'),
      seasonId: 'spring_swarm',
      seasonTitle: seasons.spring_swarm,
      summary: pick(
        lang,
        'مواصلة التغذية البروتينية المدعمة، ترحيل الخلايا نحو المراعي والحمضيات، وضع حاجزات الملكات والعاسلات، وتوسيع المداخل ومراقبة التطريد.',
        'Continue fortified protein feeding, migrate hives to pastures & citrus groves, add queen excluders/supers on crowded colonies, widen entrances, and split for artificial swarming.'
      ),
      tasks: [
        {
          id: 'm3-t1',
          title: pick(lang, 'مواصلة التغذية البروتينية المدعمة بالأملاح المعدنية والفيتامينات والأحماض الأمينية', 'Continue protein feeding enriched with minerals, vitamins, and amino acids', 'Poursuivre l\'alimentation protéinée enrichie en minéraux, vitamines et acides aminés'),
          cadence: 'weekly',
          cadenceLabel: cLabel.weekly,
          alertMessage: pick(lang, 'واصل دعم الخلايا بالبروتين والفيتامينات والأحماض الأمينية في مارس.', 'Keep supporting brood expansion with fortified protein & vitamins.'),
        },
        {
          id: 'm3-t2',
          title: pick(lang, 'ترحيل (تعزاب) الخلايا نحو المراعي الغنية وحقول الحمضيات وتوسيع المداخل للتهوية', 'Migrate hives to rich spring pastures and citrus orchards + widen hive entrances for airflow', 'Transhumer vers les pâturages et vergers d\'agrumes + élargir les entrées'),
          cadence: 'seasonal',
          cadenceLabel: cLabel.seasonal,
          alertMessage: pick(lang, 'موسم الترحيل: انقل الخلايا لحقول الحمضيات والمراعي ووسّع المداخل للتهوية.', 'Migration Window: Move colonies toward citrus/spring bloom & open entrances.'),
        },
        {
          id: 'm3-t3',
          title: pick(lang, 'وضع حاجزات الملكات والعاسلات للخلايا القوية المكتظة وفحص علامات التطريد لإجراء التطريد الاصطناعي عند الحاجة', 'Mount queen excluders and supers on strong hives + inspect swarm cells for timely artificial splits', 'Poser grilles à reine et hausses sur ruches fortes + surveiller l\'essaimage'),
          cadence: 'weekly',
          cadenceLabel: cLabel.weekly,
          alertMessage: pick(lang, 'افحص الخلايا المكتظة أسبوعياً وضع العاسلات أو نفّذ التطريد الاصطناعي قبل فرار الطرود!', 'Inspect strong hives weekly: add supers or perform artificial splits at first queen cup signs.'),
        },
      ],
    },
    {
      monthIndex: 4,
      monthName: pick(lang, 'أفريل (أبريل)', 'April', 'Avril', 'Abril', 'April', '四月'),
      seasonId: 'spring_swarm',
      seasonTitle: seasons.spring_swarm,
      summary: pick(
        lang,
        'فحص أسبوعي مكثف، ذروة التطريد وتربية وانتخاب الملكات، تركيب مصائد اللقاح وجمع خبز النحل والشمع الأبيض، مكافحة الدبابير والأعداء، والتنسيق ضد رش المبيدات.',
        'Weekly checks, peak swarming & queen rearing/marking, deep supers & pollen traps, wasp/burrow control, and pesticide coordination with farmers.'
      ),
      tasks: [
        {
          id: 'm4-t1',
          title: pick(lang, 'فحص الخلايا أسبوعياً + تقديم محلول سكري مخفف/متوسط عند قلة المرعى أو برودة الجو دون تشجيع التخزين في النخاريب', 'Inspect colonies weekly + give light/medium sugar syrup only if forage stalls or cold snaps without causing nectar storage', 'Visite hebdomadaire + sirop léger uniquement en cas de disette ou froid'),
          cadence: 'weekly',
          cadenceLabel: cLabel.weekly,
          alertMessage: pick(lang, 'الفحص الأسبوعي في أفريل: تأكد من الحضنة والمرعى ولا تسقِ محاليل مركزة أثناء الفيض.', 'April Weekly Check: Inspect brood weekly; feed light syrup only during forage gaps.'),
        },
        {
          id: 'm4-t2',
          title: pick(lang, 'تطريد طبيعي/اصطناعي، الإمساك بالطرود الفارة، تربية وانتخاب الملكات وترقيمها وتدوين البطاقات الفنية + إزالة البيوت الملكية الزائدة (أو قص أجنحة الملكة)', 'Manage swarming, catch stray swarms, rear/select/number queens in hive cards, verify queenright status & remove excess swarm cells', 'Gérer l\'essaimage, élever/marquer les reines, tenir les fiches et supprimer cellules en excès'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'ذروة التطريد وتربية الملكات: تأكد من وجود الملكة، أزل البيوت الزائدة ودوّن البطاقات!', 'Swarm & Queen Peak: Verify queenright hives, remove surplus queen cells & log records.'),
        },
        {
          id: 'm4-t3',
          title: pick(lang, 'إضافة العاسلات العميقة مع حاجز الملكات، سد الفجوات لمنع الطفيليات، تركيب مصائد حبوب اللقاح وجمع خبز النحل والشمع الأبيض الطبيعي', 'Add deep supers + queen excluders, seal hive cracks, mount pollen traps & collect bee bread and white comb wax', 'Ajouter hausses profondes + grille, colmater fissures, poser trappes à pollen et récolter pain d\'abeille'),
          cadence: 'seasonal',
          cadenceLabel: cLabel.seasonal,
          alertMessage: pick(lang, 'ركّب مصائد حبوب اللقاح وأضف العاسلات العميقة وسد أي شقوق في الصناديق.', 'Install pollen traps on strong hives, seal cracks & add deep supers.'),
        },
        {
          id: 'm4-t4',
          title: pick(lang, 'مكافحة الدبابير وردم جحور الفئران والخنافس والوزغ + التنسيق مع الفلاحين والجهات المعنية لتفادي أخطار رش المبيدات الحشرية', 'Eliminate wasps & seal mouse/beetle/gecko burrows + coordinate with nearby farmers to prevent insecticide poisoning', 'Lutter contre guêpes/rongeurs et coordonner avec les agriculteurs contre les pesticides'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'تحذير أفريل: نسّق مع الفلاحين حول مواعيد رش المبيدات وكافح الدبابير وجحور الأعداء!', 'Pesticide & Predator Guard: Coordinate spraying alerts with local farmers & clear burrows.'),
        },
      ],
    },
    {
      monthIndex: 5,
      monthName: pick(lang, 'ماي (مايو)', 'May', 'Mai', 'Mayo', 'Mai', '五月'),
      seasonId: 'summer_harvest',
      seasonTitle: seasons.summer_harvest,
      summary: pick(
        lang,
        'مكافحة دودة الشمع طبيعياً (ثوم، زيوت الخردل والزعتر والنعناع والكافور)، توفير الماء وتجديده كل 15 يوماً بالعوامات، دهن أرجل الحوامل بالشحم، وجني الغذاء الملكي واللقاح والسم.',
        'Weekly comb cleaning, natural wax-moth protection (garlic, mustard/thyme/mint/camphor oils), 15-day float water stations, grease stand legs vs reptiles, and harvest royal jelly, bee bread, pollen & venom.'
      ),
      tasks: [
        {
          id: 'm5-t1',
          title: pick(lang, 'فحص أسبوعي وتنظيف الإطارات من الشمع الزائد والبروبوليس + متابعة مواعيد رش المبيدات لتفادي التسمم', 'Weekly inspection, scrape burr comb/propolis & continue monitoring local pesticide spray alerts', 'Visite hebdomadaire, grattage cire/propolis en excès et suivi des alertes pesticides'),
          cadence: 'weekly',
          cadenceLabel: cLabel.weekly,
          alertMessage: pick(lang, 'الفحص الأسبوعي لماي: نظّف الإطارات من الزوائد الشمعية وتابع جداول المبيدات.', 'May Weekly Check: Clean excess burr wax/propolis & watch spray notices.'),
        },
        {
          id: 'm5-t2',
          title: pick(lang, 'مراقبة دودة الشمع ومكافحتها ميكانيكياً أو بمواد طبيعية (ثوم، زيوت الخردل والزعتر والنعناع والكافور) دون أي كيماويات', 'Control wax moth mechanically or with natural repellents (garlic, mustard/thyme/mint/camphor oils) — zero chemicals', 'Lutter contre la fausse teigne naturellement (ail, huiles de moutarde, thym, menthe, camphre)'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'ممنوع الكيماويات في ماي! راقب دودة الشمع وكافحها بالثوم والزيوت الطبيعية فقط.', 'Wax Moth Guard (Chemical-Free): Use mechanical removal + garlic/thyme/camphor oils only!'),
        },
        {
          id: 'm5-t3',
          title: pick(lang, 'تجهيز أواني شرب بعوامات لمنع الغرق وتجديد الماء كل 15 يوماً على الأقل + غمر ودهن أرجل الحوامل بالشحم أو الزيت المستعمل لمنع الزواحف والحشرات', 'Provide water troughs with floats & refresh water at least every 15 days + grease stand legs with heavy oil against crawling pests', 'Abreuvoirs avec flotteurs renouvelés tous les 15 jours + graisser pieds des supports'),
          cadence: 'biweekly',
          cadenceLabel: cLabel.biweekly,
          alertMessage: pick(lang, 'تذكير كل 15 يوماً: جدّد ماء المشربيات بالعوامات وتفقد دهان أرجل الحوامل ضد النمل والزواحف!', '15-Day Water & Stand Alert: Refresh clean float waterers and re-grease hive stand legs.'),
        },
        {
          id: 'm5-t4',
          title: pick(lang, 'جني الغذاء الملكي وخبز النحل والشمع الأبيض + تركيب مصائد حبوب اللقاح ومصائد سم النحل للخلايا القوية', 'Harvest royal jelly, bee bread & white wax + mount pollen traps and bee-venom collectors on strong hives', 'Récolter gelée royale, pain d\'abeille, cire blanche + trappes à pollen et venin'),
          cadence: 'seasonal',
          cadenceLabel: cLabel.seasonal,
          alertMessage: pick(lang, 'موسم الحصاد الإضافي: اجنِ الغذاء الملكي وخبز النحل وركّب مصائد اللقاح والسم للخلايا القوية.', 'High-Value Harvest: Collect royal jelly, bee bread & set pollen/venom traps.'),
        },
      ],
    },
    {
      monthIndex: 6,
      monthName: pick(lang, 'جوان (يونيو)', 'June', 'Juin', 'Junio', 'Juni', '六月'),
      seasonId: 'summer_harvest',
      seasonTitle: seasons.summer_harvest,
      summary: pick(
        lang,
        'توفير الماء كل 15 يوماً، مكافحة الدبابير وفئران الحقول، وضع مظلات واقية من الشمس، إضافة عاسلات فارغة للتهوية، وإمكانية الفرز المبكر في المواسم الجيدة.',
        'Maintain 15-day fresh water, fight wasps & field mice, install solar shade canopies, add empty supers for ventilation, and do an early honey harvest if season permits.'
      ),
      tasks: [
        {
          id: 'm6-t1',
          title: pick(lang, 'تركيب مظلات واقية من الشمس للمناحل غير المظللة بالأشجار + إضافة عاسلات فارغة فوق الخلايا لزيادة الحجم وتحسين التهوية', 'Install sunshade canopies over unshaded apiaries + place empty supers on top to expand air space & ventilation', 'Poser ombrières solaires + ajouter des hausses vides pour le volume et la ventilation'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'تنبيه حر جوان: ظلل المنحل فوراً وأضف عاسلات فارغة للتهوية ومنع ذوبان الشمع!', 'June Heat Alert: Shade exposed hives & add empty supers for cooling airflow.'),
        },
        {
          id: 'm6-t2',
          title: pick(lang, 'الاستمرار في توفير الماء وتجديده كل 15 يوماً + مواصلة مكافحة الدبابير وفئران الحقول', 'Keep water refreshed every 15 days + continue controlling wasps and field rodents', 'Renouveler l\'eau tous les 15 jours + combattre guêpes et mulots'),
          cadence: 'biweekly',
          cadenceLabel: cLabel.biweekly,
          alertMessage: pick(lang, 'تذكير كل 15 يوماً: جدّد ماء النحل ونظّف مصائد الدبابير حول المنحل.', '15-Day Reminder: Refresh clean drinking water and empty wasp traps.'),
        },
        {
          id: 'm6-t3',
          title: pick(lang, 'مواصلة الفحص المعتاد + إمكانية فرز كمية من العسل إذا كان الموسم جيداً', 'Maintain regular colony inspections + perform early honey extraction if the nectar season is strong', 'Poursuivre les visites + récolte partielle de miel si la saison est bonne'),
          cadence: 'weekly',
          cadenceLabel: cLabel.weekly,
          alertMessage: pick(lang, 'فحص جوان الدوري: قيّم الإطارات العسلية لفرز العسل الناضج في المواسم الجيدة.', 'June Check: Inspect capped honey frames for early partial harvest if season is strong.'),
        },
      ],
    },
    {
      monthIndex: 7,
      monthName: pick(lang, 'جويلية (يوليو)', 'July', 'Juillet', 'Julio', 'Juli', '七月'),
      seasonId: 'summer_harvest',
      seasonTitle: seasons.summer_harvest,
      summary: pick(
        lang,
        'صيانة المظلات الشمسية، تجديد الماء كل 15 يوماً، مكافحة الدبابير والفئران، زيادة المساحة والتهوية بالعاسلات الفارغة، وفرز العسل عند خَتْم أكثر من 80% من الإطارات.',
        'Maintain sunshades, 15-day water refresh, wasp/mouse control, add ventilation supers, and harvest honey only from frames >80% capped.'
      ),
      tasks: [
        {
          id: 'm7-t1',
          title: pick(lang, 'توفير الماء وتجديده كل 15 يوماً + صيانة المظلات الشمسية ومكافحة الدبابير وفئران الحقول', 'Refresh water every 15 days + inspect/repair solar shade canopies and fight wasps & field mice', 'Renouveler l\'eau tous les 15j + entretenir ombrières + lutter contre guêpes et rongeurs'),
          cadence: 'biweekly',
          cadenceLabel: cLabel.biweekly,
          alertMessage: pick(lang, 'تنبيه ذروة الصيف (كل 15 يوماً): الماء الدائم وصيانة المظلات يحفظان الطائفة من الانهيار الحراري!', 'Peak July Alert (Every 15d): Keep water fresh and shade canopies intact.'),
        },
        {
          id: 'm7-t2',
          title: pick(lang, 'فرز العسل إذا كان الموسم جيداً مع توفر إطارات عسلية مختومة بنسبة عالية (>80%) + إضافة عاسلات فارغة للتهوية', 'Extract honey if season is strong with frames >80% capped + keep empty supers for airflow', 'Récolter les cadres operculés à plus de 80% + maintenir hausses vides pour aération'),
          cadence: 'weekly',
          cadenceLabel: cLabel.weekly,
          alertMessage: pick(lang, 'قاعدة الفرز في جويلية: لا تفرز إلا الإطارات المختومة بأكثر من 80% لضمان نضج العسل وعدم تخمره!', 'July Harvest Rule: Extract only frames >80% sealed with beeswax to avoid watery fermentation!'),
        },
      ],
    },
    {
      monthIndex: 8,
      monthName: pick(lang, 'أوت (أغسطس)', 'August', 'Août', 'Agosto', 'August', '八月'),
      seasonId: 'late_summer_extract',
      seasonTitle: seasons.late_summer_extract,
      summary: pick(
        lang,
        'مقاومة شرسة للدبابير وطيور الوروار الآكلة للنحل، مع مواصلة الفحص الأسبوعي وتجديد الماء كل 15 يوماً على الأقل.',
        'Aggressive defense against surging wasps and bee-eater birds (Merops/Warwar), alongside weekly hive checks and 15-day fresh water.'
      ),
      tasks: [
        {
          id: 'm8-t1',
          title: pick(lang, 'مكافحة ومقاومة الدبابير وطيور الوروار (آكلة النحل) بجدية لحماية السروح', 'Fight surging wasps and bee-eater birds seriously to protect foraging colonies', 'Lutter fermement contre guêpes et guêpiers d\'Europe (Merops) protégeant le rucher'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'إنذار أوت الحرج: تكثر الدبابير وطيور الوروار هذا الشهر — نصّب المصائد وراقب مداخل الخلايا!', 'August Predator Alert: Wasps and bee-eater birds peak now — deploy traps and narrow weak entrances!'),
        },
        {
          id: 'm8-t2',
          title: pick(lang, 'استمرار الفحص الأسبوعي للخلايا + توفير الماء وتجديده كل 15 يوماً على الأقل', 'Maintain weekly inspections + guarantee drinking water refreshed at least every 15 days', 'Poursuivre visite hebdomadaire + eau fraîche renouvelée tous les 15 jours'),
          cadence: 'weekly',
          cadenceLabel: cLabel.weekly,
          alertMessage: pick(lang, 'تذكير أوت: لا تغفل الفحص الأسبوعي وتجديد الماء كل 15 يوماً رغم حرارة أواخر الصيف.', 'August Routine: Keep weekly checks & 15-day water station schedule active.'),
        },
      ],
    },
    {
      monthIndex: 9,
      monthName: pick(lang, 'سبتمبر', 'September', 'Septembre', 'Septiembre', 'September', '九月'),
      seasonId: 'late_summer_extract',
      seasonTitle: seasons.late_summer_extract,
      summary: pick(
        lang,
        'تجهيز غرفة الفرز ووضع مصارف النحل قبل الجني بـ 24 ساعة، فرز العسل مع ترك مخزون الشتاء، جني البروبوليس وسم النحل، مكافحة دبابير العنب والتين والوروار، والتغذية بعد الجني.',
        'Prep extraction room, insert bee escapes ≥24h pre-harvest, extract capped honey while leaving winter reserves, harvest propolis/venom, control fruit-season wasps & bee-eaters, and feed after harvest if needed.'
      ),
      tasks: [
        {
          id: 'm9-t1',
          title: pick(lang, 'تهيئة غرفة الفرز والأدوات النظيفة + وضع مصارف النحل (Chasse-abeilles) قبل الجني بـ 24 ساعة على الأقل', 'Prepare hygienic extraction room & tools + install bee escapes at least 24h before honey harvesting', 'Préparer la miellerie + poser chasse-abeilles au moins 24h avant la récolte'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'تذكير 24 ساعة قبل الفرز: ضع مصارف النحل (Chasse-abeilles) قبل يوم كامل من نزع العاسلات!', '24h Harvest Alert: Fit bee escapes at least 24 hours before pulling honey supers!'),
        },
        {
          id: 'm9-t2',
          title: pick(lang, 'جني العسل ونقله بوسيلة مخصصة، نزع الختم والفرز ثم إعادة الإطارات، مع ترك مخزون كافٍ من العسل للشتاء وإبقاء عاسلات للكثافات الكبيرة + تعبئة وتسويق', 'Uncap, spin/extract & return spun frames; always leave ample honey reserves for winter & pack/market honey cleanly', 'Désoperculer, extraire et rendre cadres ; laisser assez de réserves hivernales'),
          cadence: 'seasonal',
          cadenceLabel: cLabel.seasonal,
          alertMessage: pick(lang, 'تنبيه أخلاقي وفني في الفرز: اترك دائماً مخزوناً كافياً من العسل للنحل قبل الشتاء!', 'Harvest Reserve Rule: Never strip the brood nest—leave ample winter honey reserves.'),
        },
        {
          id: 'm9-t3',
          title: pick(lang, 'جني البروبوليس ووضع مصيدة سم النحل لمن يرغب + تقديم تغذية سكرية عند الحاجة وبعد الجني', 'Harvest propolis & optional venom traps + apply post-harvest sugar feeding only where stores are low', 'Récolter propolis/venin + nourrissement sucré post-récolte si besoin'),
          cadence: 'seasonal',
          cadenceLabel: cLabel.seasonal,
          alertMessage: pick(lang, 'بعد الفرز: اجنِ البروبوليس وتفقد حاجة الطوائف الضعيفة للتغذية الداعمة.', 'Post-Harvest: Collect propolis traps and check weak hives for fall feeding.'),
        },
        {
          id: 'm9-t4',
          title: pick(lang, 'مواصلة الفحص الأسبوعي وتجديد الماء كل 15 يوماً + مكافحة الدبابير (موسم العنب والتين) وطيور الوروار', 'Continue weekly checks, 15-day water refresh & fight grape/fig-season wasps and bee-eaters', 'Visite hebdomadaire, eau 15j & lutte contre guêpes (raisins/figues) et guêpiers'),
          cadence: 'weekly',
          cadenceLabel: cLabel.weekly,
          alertMessage: pick(lang, 'تنبيه سبتمبر للدبابير: مع نضج التين والعنب تشتد هجمات الدبابير والوروار على المناحل!', 'September Wasp Peak: Fig & grape ripening draws heavy wasps/bee-eaters—defend hives!'),
        },
      ],
    },
    {
      monthIndex: 10,
      monthName: pick(lang, 'أكتوبر', 'October', 'Octobre', 'Octubre', 'Oktober', '十月'),
      seasonId: 'wintering_training',
      seasonTitle: seasons.wintering_training,
      summary: pick(
        lang,
        'إعادة المناحل لمواقع دافئة محمية من السيول والرياح، شراء مستلزمات الشتاء مسبقاً، الفحص كل 15 يوماً، تبخير الأقراص الزائدة (بارادكس أو B401)، وصهر الشمع التالف.',
        'Move apiaries back to warm flood/wind-sheltered winter sites, buy winter feed supplies in advance, inspect every 15 days, fumigate stored combs (Paradichlorobenzene or B401), and melt old damaged wax.'
      ),
      tasks: [
        {
          id: 'm10-t1',
          title: pick(lang, 'إعادة المناحل من المراعي إلى أماكن دافئة محمية من السيول والرياح + تضييق الخلايا وتشتيتها + الفحص كل 15 يوماً', 'Return hives from pasture to warm sites sheltered from flash floods & wind + inspect every 15 days', 'Ramener les ruches vers des sites chauds abrités des crues/vents + visite tous les 15j'),
          cadence: 'biweekly',
          cadenceLabel: cLabel.biweekly,
          alertMessage: pick(lang, 'تأمين الموقع قبل الأمطار: انقل المنحل لمكان مرتفع دافئ محمي من السيول وافحص كل 15 يوماً.', 'Autumn Site Alert: Move hives above flood lines before autumn storms & check every 15d.'),
        },
        {
          id: 'm10-t2',
          title: pick(lang, 'شراء مستلزمات التغذية الشتوية مسبقاً (فول الصويا، الذرة، خميرة النحل، السكر، الفيتامينات والأملاح) + التغذية السكرية حسب الحاجة', 'Stock winter feed ingredients early (soy flour, corn, brewer\'s yeast, sugar, vitamins & minerals) + feed syrup if needed', 'Acheter d\'avance intrants hivernaux (soja, maïs, levure, sucre, vitamines) + sirop si besoin'),
          cadence: 'once',
          cadenceLabel: cLabel.once,
          alertMessage: pick(lang, 'جهّز مخزون الصويا والخميرة والسكر والفيتامينات مسبقاً قبل دخول البرد.', 'Winter Stock Alert: Secure soy flour, bee yeast, sugar & vitamins now.'),
        },
        {
          id: 'm10-t3',
          title: pick(lang, 'تبخير الأقراص الشمعية الزائدة (بالبارادكس أو البكتيريا الحيوية B401) وحفظها باردة ومغلقة ضد دودة الشمع والفئران + صهر الشمع التالف لإعادة طبعه', 'Protect spare combs (Paradex or bio-safe B401) sealed cold vs wax moth & mice + render damaged old comb for re-embossing', 'Traiter rayons en réserve (B401/Paradex) au frais fermé + fondre les vieux rayons abîmés'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'تنبيه حفظ الإطارات: بخّر الأقراص الزائدة بـ B401 أو البارادكس وأغلقها محكماً عن دودة الشمع والفئران!', 'Comb Storage Alert: Treat spare frames with B401/Paradex and seal tight from wax moth & mice.'),
        },
      ],
    },
    {
      monthIndex: 11,
      monthName: pick(lang, 'نوفمبر', 'November', 'Novembre', 'Noviembre', 'November', '十一月'),
      seasonId: 'wintering_training',
      seasonTitle: seasons.wintering_training,
      summary: pick(
        lang,
        'تضييق الإطارات بالحواجز (<10 إطارات)، رفع الأرضية للوضع الشتوي، تضييق المدخل، العزل بالخيش والبوليستيران وغطاء bâche مع ثقل، وبدء التغذية المركزة والكاندي ومنع الفتح تحت 10°م.',
        'Equalize & partition <10-frame hives with wooden/polystyrene dividers, switch bottom boards to winter height, narrow entrances, insulate with burlap + 4-wall polystyrene & heavy tarp weighted vs wind, switch to candy/protein patties, and DO NOT open <10°C.'
      ),
      tasks: [
        {
          id: 'm11-t1',
          title: pick(lang, 'ضبط عدد الإطارات واستخدام الحواجز الخشبية أو البوليستيران لتضييق الحيز إذا قل عن 10 إطارات + رفع أرضية الخلية للوضع الشتوي وتضييق المدخل', 'Keep only covered frames, insert wood/polystyrene follower boards if <10 frames, raise floorboard to winter mode & narrow entrances', 'Adapter cadres avec partitions si <10 cadres + mode hiver plancher & réduire l\'entrée'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'تشتية نوفمبر: ضيّق حيز الخلية بالحواجز إن قلّ النحل عن 10 إطارات وضيّق المدخل!', 'November Wintering: Partition hives <10 frames and reduce entrances cleanly.'),
        },
        {
          id: 'm11-t2',
          title: pick(lang, 'عزل القماش/الخيش ضد الرطوبة، تغليف الجدران الأربعة بالبوليستيران وغطاء بلاستيكي خشن (bâche)، ووضع ثقل فوق الغطاء ضد الرياح والحيوانات', 'Add breathable burlap/cloth vs condensation, wrap 4 walls in polystyrene + heavy waterproof tarp (bâche) & weight lids vs gales', 'Isoler avec toile de jute anti-humidité, polystyrène 4 faces, bâche lourde et lest contre le vent'),
          cadence: 'once',
          cadenceLabel: cLabel.once,
          alertMessage: pick(lang, 'عزل وتثقيل الخلايا: ضع الخيش + البوليستيران + الباش (bâche) وحجر ثقل فوق كل غطاء!', 'Insulation Alert: Install moisture cloth, 4-side polystyrene, heavy bâche & lid weights.'),
        },
        {
          id: 'm11-t3',
          title: pick(lang, 'البدء بالتغذية البروتينية والمحاليل المركزة والكاندي + تجنب فتح الخلايا إلا للضرورة وفي البرد الشديد (<10°م)', 'Start winter protein paste, concentrated syrup/candy + strictly avoid opening hives below 10°C unless emergency', 'Démarrer pâte protéinée, sirop concentré et candi + ne pas ouvrir sous 10°C'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'تحذير حراري (<10°م): تجنب فتح الخلايا في البرد واعتمد على التغذية المركزة والكاندي!', 'Cold Alert (<10°C): Do NOT open brood nests; feed dry candy & winter paste cleanly.'),
        },
      ],
    },
    {
      monthIndex: 12,
      monthName: pick(lang, 'ديسمبر', 'December', 'Décembre', 'Diciembre', 'Dezember', '十二月'),
      seasonId: 'wintering_training',
      seasonTitle: seasons.wintering_training,
      summary: pick(
        lang,
        'مواصلة التغذية الكاملة (عسل/لقاح أو كاندي/عجينة بروتينية)، تقليل فتح الخلايا، إصلاح الصناديق والإطارات التالفة وطبع الأساسات الشمعية، والاستثمار في التكوين والمطالعة.',
        'Maintain full carbohydrate + protein feeding (stored honey/pollen or candy/patties), minimize openings, repair damaged hives & press wax foundations, and invest winter downtime in beekeeping training & reading.'
      ),
      tasks: [
        {
          id: 'm12-t1',
          title: pick(lang, 'مواصلة التغذية الكاملة (كربوهيدراتية وبروتينية: عسل وحبوب لقاح مخزنة أو كاندي وعجينة بروتينية وسكر مسحوق) وتقليل فتح الخلايا لأقصى حد', 'Continue balanced carb + protein winter feed (honey/pollen or candy, protein patty, powdered sugar) & minimize hive opening', 'Maintenir alimentation complète (miel/pollen ou candi/pâte protéinée) et limiter les ouvertures'),
          cadence: 'critical',
          cadenceLabel: cLabel.critical,
          alertMessage: pick(lang, 'تنبيه ديسمبر (الشهر الحالي): راقب خفة الصندوق من الخارج وقدّم الكاندي والعجينة البروتينية دون فتح الخلية في البرد!', 'December Guard: Heft hives quietly for weight and supply candy/protein paste without chilling the cluster!'),
        },
        {
          id: 'm12-t2',
          title: pick(lang, 'استغلال الركود في إصلاح الخلايا والإطارات التالفة وطبع الأساسات الشمعية أو شراء الشمع الخام وطبعه للموسم القادم', 'Use winter slowdown to repair broken hive bodies/frames and press or buy new beeswax foundation sheets', 'Réparer ruches et cadres abîmés pendant l\'arrêt hivernal et gaufrer la cire brute'),
          cadence: 'seasonal',
          cadenceLabel: cLabel.seasonal,
          alertMessage: pick(lang, 'ورشة ديسمبر: أصلح الإطارات والصناديق التالفة واطبع الأساسات الشمعية قبل موسم الربيع.', 'December Workshop: Repair woodwork & emboss wax foundation sheets for spring.'),
        },
        {
          id: 'm12-t3',
          title: pick(lang, 'الاستثمار في التكوين: حضور الأيام الإرشادية والمطالعة والاطلاع عبر الكتب والمجلات والمنصات الرقمية لتطوير المهارات', 'Invest in apiculture education: attend extension days, read technical books/journals & digital training courses', 'Investir en formation apicole : journées techniques, lectures et cours spécialisés'),
          cadence: 'seasonal',
          cadenceLabel: cLabel.seasonal,
          alertMessage: pick(lang, 'تطوير المهارات: خصّص وقتاً في ديسمبر للمطالعة والتكوين الإرشادي قبل انطلاق الموسم.', 'Beekeeper Mastery: Use quiet winter days for apiculture training & technical study.'),
        },
      ],
    },
  ];
}
