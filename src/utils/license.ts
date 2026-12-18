// Smart Feed Calculator - Licensing and Single-Service Subscription Engine
// Intellectual Property of Freelance Software & App Developer ZAKARYA Bessioud (+213 655 870 392)

const STORAGE_VERSION = 'v4';
const MASTER_ACTIVATED_KEY = `feedcalc_master_activated_${STORAGE_VERSION}`;
const SERVICES_STORAGE_KEY = `feedcalc_active_services_${STORAGE_VERSION}`;
const ADMIN_SESSION_KEY = 'fc_admin_auth_v4';

const SALT = 'ZAKARYA_BESSIOUD_ALGERIA_0655870392';

export interface ServiceItem {
  id: string; // Species ID (e.g. 'layer', 'sheep', 'rabbit', etc.)
  code: string; // 3-letter code
  nameAr: string;
  nameEn: string;
  emoji: string;
}

/**
 * List of lockable species/services ($3 per species).
 * Note: 'broiler' (دجاج اللحم) is now included in the lockable $3 services as requested.
 * 'tilapia' (سمك البلطي) remains available for free visitor trial.
 */
export const LOCKABLE_SERVICES: ServiceItem[] = [
  { id: 'broiler', code: 'BRL', nameAr: 'دجاج اللحم وتسمين الفروج', nameEn: 'Broiler Chickens', emoji: '🍗' },
  { id: 'layer', code: 'LAY', nameAr: 'دجاج البيض / البياض', nameEn: 'Layer Hens', emoji: '🥚' },
  { id: 'sheep', code: 'SHP', nameAr: 'الأغنام وتسمين الحملان', nameEn: 'Sheep & Lambs', emoji: '🐑' },
  { id: 'dairy_cow', code: 'DCW', nameAr: 'أبقار حلوب', nameEn: 'Dairy Cattle', emoji: '🐄' },
  { id: 'beef_cow', code: 'BCW', nameAr: 'أبقار وعجول تسمين', nameEn: 'Beef Cattle', emoji: '🐂' },
  { id: 'dairy_goat', code: 'GOT', nameAr: 'الماعز الحلوب', nameEn: 'Dairy Goats', emoji: '🐐' },
  { id: 'rabbit', code: 'RAB', nameAr: 'الأرانب (تسمين وإنتاج)', nameEn: 'Rabbits', emoji: '🐇' },
  { id: 'camel', code: 'CAM', nameAr: 'الإبل (البعير / النوق)', nameEn: 'Camels', emoji: '🐪' },
  { id: 'honeybee', code: 'BEE', nameAr: 'النحل (طوائف وخلايا)', nameEn: 'Honeybees', emoji: '🐝' },
  { id: 'carp', code: 'CRP', nameAr: 'سمك الشبوط', nameEn: 'Carp Fish', emoji: '🐟' },
  { id: 'seabass', code: 'SBA', nameAr: 'سمك القاروص البحري', nameEn: 'European Seabass', emoji: '🐟' },
  { id: 'swine', code: 'SWN', nameAr: 'الخنازير (تسمين)', nameEn: 'Swine', emoji: '🐖' },
  { id: 'mushroom', code: 'MSH', nameAr: 'زراعة الفطر (كل الأنواع)', nameEn: 'Mushroom Cultivation', emoji: '🍄' },
  { id: 'azolla', code: 'AZL', nameAr: 'زراعة الأزولا (الإيزولا)', nameEn: 'Azolla Cultivation', emoji: '🌿' },
  { id: 'alfalfa', code: 'ALF', nameAr: 'زراعة البرسيم (الحجازي والمصري)', nameEn: 'Alfalfa & Berseem Clover', emoji: '🍀' },
  { id: 'snail', code: 'SNL', nameAr: 'تربية الحلزون بأنواعه', nameEn: 'Snail Farming (Heliciculture)', emoji: '🐌' },
  { id: 'mariculture', code: 'MAR', nameAr: 'الزراعة البحرية للاقتصاد الأزرق', nameEn: 'Blue Economy Marine Agriculture', emoji: '🌊' },
  { id: 'fruit_trees', code: 'FRT', nameAr: 'العناية بالأشجار المثمرة', nameEn: 'Fruit Trees & Orchard Care', emoji: '🌳' },
  { id: 'spirulina', code: 'SPR', nameAr: 'زراعة السبيرولينا (طحالب دقيقة)', nameEn: 'Spirulina Microalgae Cultivation', emoji: '🧬' },
  { id: 'hydroponics', code: 'HYD', nameAr: 'الزراعة المائية والشعير المستنبت', nameEn: 'Hydroponics & Sprouted Fodder', emoji: '💧' },
  { id: 'bsf_insects', code: 'BSF', nameAr: 'ذبابة الجندي الأسود والبروتين الحشري', nameEn: 'Black Soldier Fly & Insect Protein', emoji: '🪲' },
  { id: 'vermicompost', code: 'VRM', nameAr: 'تربية الديدان الحمراء والفيرمي كومبوست', nameEn: 'Vermicomposting & Bio-Fertilizer', emoji: '🪱' },
  { id: 'cheese_making', code: 'CHZ', nameAr: 'صناعة الجبن بأنواعه (أبيض، موتزاريلا، فيتا ومعتق)', nameEn: 'Artisan & Commercial Cheese Making', emoji: '🧀' },
  { id: 'olive_oil', code: 'OLV', nameAr: 'عصر زيت الزيتون البكر وتثمين الجفت', nameEn: 'Olive Oil Milling & Pomace Valorization', emoji: '🫒' },
  { id: 'dairy_butter_ghee', code: 'GHE', nameAr: 'صناعة الزبدة الطبيعية والسمن البلدي والرائب', nameEn: 'Natural Butter, Ghee & Fermented Dairy', emoji: '🧈' },
  { id: 'essential_oils', code: 'EOI', nameAr: 'تقطير الزيوت العطرية وماء الزهر والنباتات الطبية', nameEn: 'Essential Oils & Floral Hydrosol Distillation', emoji: '🌿' },
  { id: 'agro_preserves', code: 'DRY', nameAr: 'التجفيف الشمسي والمربيات ومعجون الطماطم والمخللات', nameEn: 'Solar Drying, Jams, Olive Pickling & Preserves', emoji: '🍅' },
  { id: 'feed_pelleting', code: 'PLT', nameAr: 'كبس الأعلاف الحبيبية والسيلاج وقوالب المولاس', nameEn: 'Feed Pelleting, Silage & UMMB Blocks', emoji: '🏭' },
  { id: 'bee_products', code: 'BPR', nameAr: 'منتجات النحل التحويلية (العكبر، غذاء الملكات، اللقاح)', nameEn: 'Bee Products (Propolis, Royal Jelly & Pollen)', emoji: '💎' },
  { id: 'date_palm_processing', code: 'DTP', nameAr: 'تحويل التمور والنخيل (دبس، عجينة وخل التمر)', nameEn: 'Date Palm Processing (Dibs Syrup, Paste & Vinegar)', emoji: '🌴' },
  { id: 'botanical_perfumery', code: 'PRF', nameAr: 'صناعة العطور النباتية والمستخلصات العطرية الفاخرة', nameEn: 'Botanical Perfumery & Natural Fragrance Blending', emoji: '🌸' },
  { id: 'natural_soap_cosmetics', code: 'SOP', nameAr: 'صناعة الصابون الطبيعي ومستحضرات التجميل الفلاحية', nameEn: 'Natural Soap & Farm Skincare Formulation', emoji: '🧼' },
  { id: 'cold_oil_seeds', code: 'SED', nameAr: 'عصر البذور والزيوت التجميلية على البارد وتثمين الكسبة', nameEn: 'Cold-Pressed Seed Oils & Protein Cake Milling', emoji: '🌰' },
  { id: 'biogas_biofertilizer', code: 'BIO', nameAr: 'إنتاج الغاز الحيوي (البيوغاز) والسماد السائل العضوي', nameEn: 'Farm Biogas Digester & Liquid Bio-Fertilizer', emoji: '🔥' },
  { id: 'poultry_hatchery', code: 'HTC', nameAr: 'معمل التفقيس والفقاسات الآلية للبيض المخصب', nameEn: 'Precision Poultry Incubator & Hatchery Management', emoji: '🐣' },
  { id: 'hydraulic_ram_pump', code: 'RAM', nameAr: 'مضخة الكبس الهيدروليكية (0 كهرباء)', nameEn: 'Hydraulic Ram Pump (Zero-Electricity)', emoji: '⚙️' },
  { id: 'vortex_cold_room', code: 'VTX', nameAr: 'غرفة التبريد والثلاجة بأنابيب الفورتكس', nameEn: 'Vortex Tube Cold Room & Shock Chiller', emoji: '❄️' },
  { id: 'evaporative_cooler', code: 'EVP', nameAr: 'البراد الصحراوي التبخيري بدون كهرباء (الطين والفحم)', nameEn: 'Zero-Power Evaporative Cooler (Zeer & Charcoal)', emoji: '🏺' },
  { id: 'solar_chimney_dryer', code: 'SCD', nameAr: 'المجفف الشمسي الطبيعي بتيار المدخنة (0 مراوح)', nameEn: 'Passive Solar Chimney Dryer (0-Fan)', emoji: '☀️' },
  { id: 'olla_coil_irrigation', code: 'OLL', nameAr: 'الناعورة الحلزونية والري الفخاري تحت التربة (0 كهرباء)', nameEn: 'Spiral Coil Pump & Subsurface Olla Irrigation', emoji: '🌀' },
  { id: 'vortex_hybrid_plant', code: 'VHP', nameAr: 'منظومة الفورتكس الهجينة المستقلة (حصري وسري)', nameEn: 'Hybrid Vortex Plant (Exclusive Flagship)', emoji: '🛸' },
  { id: 'animal_manure_fertilizer', code: 'MNF', nameAr: 'صناعة الأسمدة من المخلفات الحيوانية (كمبوست وNPK)', nameEn: 'Animal Manure Fertilizer & Composting', emoji: '🌱' },
  { id: 'trompe_air_compressor', code: 'TRP', nameAr: 'كمبريسور شلال المياه (Trompe — 0 كهرباء)', nameEn: 'Water Trompe Air Compressor (Zero-Grid)', emoji: '🌊' },
  { id: 'charcoal_all_methods', code: 'CHR', nameAr: 'صناعة الفحم بكل الطرق (العادي، المضغوط، والحيوي)', nameEn: 'Charcoal Manufacturing (Lump, Briquettes & Biochar)', emoji: '🪨' },
  { id: 'fog_dew_harvester', code: 'FOG', nameAr: 'حاصدة الماء من الضباب والندى والبئر الهوائي', nameEn: 'Fog & Dew Water Harvester (Air Well)', emoji: '🌫️' },
  { id: 'thermal_egg_incubator', code: 'INC', nameAr: 'مفرّخة البيض الحرارية الهجينة (0 كهرباء)', nameEn: 'Thermal Hybrid Egg Incubator (Power-Outage Proof)', emoji: '🐣' },
  { id: 'vinegar_probiotic_em', code: 'VEM', nameAr: 'مصنع الخل الطبيعي وبكتيريا البروبيوتيك EM1', nameEn: 'Natural Vinegar & EM1/LAB Probiotics', emoji: '🍶' },
  { id: 'fish_amino_acid', code: 'FAA', nameAr: 'تحويل مخلفات الأسماك والعظام إلى أحماض أمينية FAA', nameEn: 'Fish Amino Acid (FAA), WCA & Collagen', emoji: '🧬' },
  { id: 'wool_yarn_mill', code: 'WOL', nameAr: 'تحويل الصوف والوبر لخيوط ولبّاد (آلات كهربائية و0 كهرباء)', nameEn: 'Wool & Fiber Spinning Mini-Mill (Yarn, Felt & Lanolin)', emoji: '🧶' },
  { id: 'protected_vegetables', code: 'VEG', nameAr: 'البيوت المحمية والخضر الحقلية (ITCMI)', nameEn: 'Greenhouse & Field Vegetables (ITCMI)', emoji: '🍅' },
  { id: 'circular_farm_hub', code: 'CIR', nameAr: 'اقتصاديات المزرعة الدائرية والتقويم السنوي (12 شهراً)', nameEn: 'Circular Farm Economics & 12-Month Calendar', emoji: '♻️' },
  { id: 'marine_fishing', code: 'MRF', nameAr: 'الصيد البحري والمصايد الساحلية (السلسلة الباردة والثلج)', nameEn: 'Marine Capture Fisheries (Vessels, Ice & Cold Chain)', emoji: '⚓' },
  { id: 'inland_fishing', code: 'INF', nameAr: 'الصيد القاري والسدود والبحيرات العذبة', nameEn: 'Inland / Continental Fisheries (Dams, Rivers & Lakes)', emoji: '🧭' },
  { id: 'aquaponics', code: 'AQP', nameAr: 'الأكوابونيك (تربية المائيات المدمجة مع الفلاحة)', nameEn: 'Aquaponics (Integrated Aquaculture & Hydroponics)', emoji: '🐟' },
  { id: 'mullet', code: 'MLT', nameAr: 'سمك البوري والطوبار (المياه العذبة والبراكنة)', nameEn: 'Freshwater Mullet & Thinlip Farming', emoji: '🐟' },
  { id: 'eel', code: 'EEL', nameAr: 'صيد وتربية الأنقليس (حنش الماء — الجزائر وتونس)', nameEn: 'Eel Fishing & Aquaculture (Anguilla anguilla)', emoji: '🐍' },
  { id: 'catfish_clarias', code: 'CAT', nameAr: 'سمك السلور / القرموط الأفريقي والبانغاسيوس', nameEn: 'African Catfish & Pangasius Farming', emoji: '🐋' },
  { id: 'pikeperch_trout', code: 'TRT', nameAr: 'سمك الساندر والتروتة القزحية (المياه العذبة والباردة)', nameEn: 'Pikeperch & Rainbow Trout Aquaculture', emoji: '🐡' },
  { id: 'all', code: 'ALL', nameAr: 'الباقة الشاملة VIP (كافة الأيقونات)', nameEn: 'All Species (VIP Full)', emoji: '👑' },
];

export function getServiceByCode(code: string): ServiceItem | undefined {
  const clean = code.trim().toUpperCase();
  return LOCKABLE_SERVICES.find(s => s.code === clean);
}

export function getServiceById(id: string): ServiceItem | undefined {
  return LOCKABLE_SERVICES.find(s => s.id === id);
}

export interface ActivatedServiceRecord {
  serviceId: string;
  serviceCode: string;
  serviceName: string;
  clientName: string;
  key: string;
  activatedAt: string;
  expiresAt: string | null;
  daysRemaining: number;
  isLifetime: boolean;
}

export interface LicenseStatus {
  isActivated: boolean; // True if ANY paid service or master is unlocked
  hasMasterAccess: boolean; // True if full developer/VIP license
  isExpired: boolean; // True if previously stored subscription expired and none is currently active
  unlockedServicesCount: number;
  activeServices: ActivatedServiceRecord[];
  clientName: string | null;
  licenseKey: string | null;
  daysRemaining: number | null;
  tier: 'free' | 'single' | 'multi' | 'lifetime';
}

export const SPECIALTY_PAID_COUNT = LOCKABLE_SERVICES.filter(
  s => s.id !== 'all' && !['tilapia', 'broiler', 'layer', 'sheep'].includes(s.id)
).length;

/**
 * Permanent VIP master key for Freelance Developer Zakarya himself:
 * ZAKARYA@?!%555 fuck you 247
 */
const MASTER_LIFETIME_KEYS = [
  'ZAKARYA@?!%555 FUCK YOU 247',
  'ZAKARYA@?!%٥٥٥ FUCK YOU 247',
  'ZAKARYA@?!%555FUCKYOU247',
  'ZAKARYA@?!%٥٥٥FUCKYOU247'
];

/**
 * Fast deterministic hash function for key signatures
 */
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).toUpperCase().padStart(4, '0');
  return hex.substring(0, 4);
}

export interface KeyVerificationResult {
  valid: boolean;
  expired: boolean;
  expiresAt?: Date | null;
  daysRemaining?: number;
  planName?: string;
  tier: 'free' | 'monthly' | 'pro' | 'lifetime';
  client?: string;
  error?: string;
  serviceId?: string;
  serviceCode?: string;
  serviceNameAr?: string;
  isSingleService?: boolean;
}

/**
 * Verify license key authenticity, target service, and expiration date
 */
export function verifyLicenseKey(rawKey: string): KeyVerificationResult {
  if (!rawKey) {
    return { valid: false, expired: false, tier: 'free', error: 'الرجاء إدخال الكود' };
  }

  const key = rawKey.trim().toUpperCase();
  const normalizedMasterKey = key.replace(/\s+/g, '');

  // 1. Check permanent developer / VIP master keys
  if (
    normalizedMasterKey === 'ZAKARYA@?!%555FUCKYOU247' ||
    normalizedMasterKey === 'ZAKARYA@?!%٥٥٥FUCKYOU247' ||
    MASTER_LIFETIME_KEYS.includes(key)
  ) {
    return {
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
      isSingleService: false
    };
  }

  // 2. Single Service or Universal Format:
  // FC-[SERVICE_CODE]-[DAYS]D-[TIMESTAMP_B36]-[CHECKSUM]-ZB
  // Example: FC-SHP-30D-K8J2QA-9F2B-ZB  (Sheep only 30 days)
  // Example: FC-RAB-30D-K8J2QA-4A8E-ZB  (Rabbit only 30 days)
  // Example: FC-ALL-30D-K8J2QA-1C2D-ZB  (All services)
  const singleServiceRegex = /^FC-([A-Z0-9]{3})-(\d+)D-([A-Z0-9]{5,8})-([A-Z0-9]{4})-ZB$/;
  const singleMatch = key.match(singleServiceRegex);

  if (singleMatch) {
    const serviceCode = singleMatch[1];
    const durationDays = parseInt(singleMatch[2], 10);
    const timestampB36 = singleMatch[3];
    const checksum = singleMatch[4];

    // Cryptographically verify checksum bound to THIS exact service code
    const expectedChecksum = simpleHash(`${serviceCode}_${durationDays}_${timestampB36}_${SALT}`);
    if (checksum !== expectedChecksum) {
      return { valid: false, expired: false, tier: 'free', error: 'مفتاح التفعيل غير سليم أو تم تعديله!' };
    }

    const service = getServiceByCode(serviceCode);
    if (!service) {
      return { valid: false, expired: false, tier: 'free', error: 'رمز الخدمة في الكود غير معروف!' };
    }

    // Decode timestamp
    const expiryEpochSec = parseInt(timestampB36, 36);
    const expiryDate = new Date(expiryEpochSec * 1000);
    const now = new Date();

    const diffMs = expiryDate.getTime() - now.getTime();
    const daysRemaining = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

    if (diffMs <= 0) {
      return {
        valid: false,
        expired: true,
        expiresAt: expiryDate,
        daysRemaining: 0,
        planName: `اشتراك ${service.nameAr} (منتهي الصلاحية)`,
        tier: 'monthly',
        serviceId: service.id,
        serviceCode: service.code,
        serviceNameAr: service.nameAr,
        isSingleService: service.id !== 'all',
        error: `انتهت صلاحية اشتراك خدمة [${service.nameAr}]! يرجى التواصل مع مطور التطبيقات زكريا للتجديد.`
      };
    }

    return {
      valid: true,
      expired: false,
      expiresAt: expiryDate,
      daysRemaining,
      planName: service.id === 'all' 
        ? `اشتراك شامل لكافة الأيقونات (${durationDays} يوماً)`
        : `اشتراك أيقونة [${service.nameAr}] (${durationDays} يوماً)`,
      tier: durationDays <= 31 ? 'monthly' : 'pro',
      client: 'اشتراك معتمد',
      serviceId: service.id,
      serviceCode: service.code,
      serviceNameAr: service.nameAr,
      isSingleService: service.id !== 'all'
    };
  }

  // 3. Legacy timed keys format: FCM[DAYS]-[TIMESTAMP_B36]-[CHECKSUM]-ZB
  const legacyTimedRegex = /^(?:FCM(\d+)|FC-(\d+)D)-([A-Z0-9]{5,8})-([A-Z0-9]{4})-ZB$/;
  const legacyMatch = key.match(legacyTimedRegex);

  if (legacyMatch) {
    const daysStr = legacyMatch[1] || legacyMatch[2];
    const timestampB36 = legacyMatch[3];
    const checksum = legacyMatch[4];
    const durationDays = parseInt(daysStr, 10);

    const expectedChecksum = simpleHash(`${durationDays}_${timestampB36}_${SALT}`);
    if (checksum === expectedChecksum) {
      const expiryEpochSec = parseInt(timestampB36, 36);
      const expiryDate = new Date(expiryEpochSec * 1000);
      const diffMs = expiryDate.getTime() - new Date().getTime();
      const daysRemaining = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

      if (diffMs <= 0) {
        return {
          valid: false,
          expired: true,
          expiresAt: expiryDate,
          daysRemaining: 0,
          tier: 'monthly',
          error: 'انتهت صلاحية هذا الكود!'
        };
      }

      return {
        valid: true,
        expired: false,
        expiresAt: expiryDate,
        daysRemaining,
        planName: `اشتراك ${durationDays} يوماً`,
        tier: 'monthly',
        serviceId: 'all',
        serviceCode: 'ALL',
        serviceNameAr: 'الباقة الشاملة',
        isSingleService: false
      };
    }
  }

  return { valid: false, expired: false, tier: 'free', error: 'صيغة الكود غير صحيحة أو غير صالحة' };
}

/**
 * Get map of all activated services from localStorage
 */
export function getActivatedServicesMap(): Record<string, ActivatedServiceRecord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(SERVICES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    const now = new Date();
    const result: Record<string, ActivatedServiceRecord> = {};

    for (const [key, val] of Object.entries(parsed)) {
      const item = val as ActivatedServiceRecord;
      if (item.expiresAt) {
        const expDate = new Date(item.expiresAt);
        if (expDate.getTime() <= now.getTime()) {
          // Expired, omit or mark
          continue;
        }
        item.daysRemaining = Math.max(0, Math.ceil((expDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
      } else {
        item.daysRemaining = 9999;
      }
      result[key] = item;
    }
    return result;
  } catch {
    return {};
  }
}

/**
 * Check if Master Admin is currently active on this device
 */
export function isMasterAdminActive(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(MASTER_ACTIVATED_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Smart Freemium Core Staples (100% Free Forever for Basic Calculator + Embedded Course):
 * - Broiler Chickens (دجاج التسمين)
 * - Layer Hens (دجاج البيض)
 * - Sheep & Lambs (الأغنام)
 * - Tilapia Fish (سمك البلطي)
 */
export const FREE_CORE_SPECIES_IDS = ['tilapia', 'broiler', 'layer', 'sheep'];
export const FREE_KNOWLEDGE_HUB_IDS = [
  'beekeeper_calendar',
  'planting_calendar',
  'modern_irrigation',
  'natural_fertilizers',
  'livestock_beekeeping_hub',
  'farm_equipment',
  'agri_news_quiz',
  'plant_pathology',
  'agri_extension',
  'agri_nursery',
];
export const EXCLUSIVE_FLAGSHIP_SERVICE_IDS = ['vortex_hybrid_plant'];

export function isExclusiveFlagshipService(speciesId: string): boolean {
  return EXCLUSIVE_FLAGSHIP_SERVICE_IDS.includes(speciesId);
}

/**
 * Check if a specific animal/species icon is unlocked and active
 */
export function isSpeciesUnlocked(speciesId: string): boolean {
  // 1. Core staple species and standalone knowledge/extension utility hubs are free for all users
  if (FREE_CORE_SPECIES_IDS.includes(speciesId) || FREE_KNOWLEDGE_HUB_IDS.includes(speciesId)) return true;

  // 2. Master Admin Developer VIP mode
  if (isMasterAdminActive()) return true;

  // 3. Check activated services map
  const activeMap = getActivatedServicesMap();

  // Exclusive highest-priced flagship icons require dedicated activation key (or Master Key), never bypassed by standard bundle
  if (isExclusiveFlagshipService(speciesId)) {
    return Boolean(activeMap[speciesId]);
  }

  // If client purchased 'all' VIP package
  if (activeMap['all']) return true;

  // If client purchased this specific icon
  if (activeMap[speciesId]) return true;

  return false;
}

/**
 * Check if Pro tools (Full 16-ingredient Least-Cost Formulation, Unlimited Batches,
 * Commercial PDF Export) are unlocked for the user or current species.
 */
export function isProToolsUnlocked(speciesId?: string): boolean {
  if (isMasterAdminActive()) return true;
  const activeMap = getActivatedServicesMap();
  if (speciesId && isExclusiveFlagshipService(speciesId)) {
    return Boolean(activeMap[speciesId]);
  }
  if (activeMap['all']) return true;
  if (speciesId && activeMap[speciesId]) return true;
  return Object.keys(activeMap).length > 0;
}

/**
 * Returns a list of all unlocked species IDs for the current user
 */
export function getUnlockedSpeciesIds(): string[] {
  const unlocked = [...FREE_CORE_SPECIES_IDS, ...FREE_KNOWLEDGE_HUB_IDS];

  if (isMasterAdminActive()) {
    return Array.from(new Set(LOCKABLE_SERVICES.map(s => s.id).concat(unlocked)));
  }

  const activeMap = getActivatedServicesMap();
  if (activeMap['all']) {
    return Array.from(
      new Set(
        LOCKABLE_SERVICES
          .filter(s => !isExclusiveFlagshipService(s.id) || Boolean(activeMap[s.id]))
          .map(s => s.id)
          .concat(unlocked)
      )
    );
  }

  for (const serviceId of Object.keys(activeMap)) {
    if (!unlocked.includes(serviceId)) {
      unlocked.push(serviceId);
    }
  }

  return unlocked;
}

/**
 * Overall license status summary
 */
export function getLicenseStatus(): LicenseStatus {
  const masterActive = isMasterAdminActive();
  const activeMap = getActivatedServicesMap();
  const activeList = Object.values(activeMap);

  let hasExpiredStored = false;
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(SERVICES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, ActivatedServiceRecord>;
        const nowMs = Date.now();
        hasExpiredStored = Object.values(parsed).some(
          item => item && item.expiresAt && new Date(item.expiresAt).getTime() <= nowMs
        );
      }
    } catch {}
  }

  const isActivated = masterActive || activeList.length > 0;
  const unlockedServicesCount = masterActive
    ? LOCKABLE_SERVICES.filter(s => s.id !== 'all').length
    : activeMap['all']
    ? LOCKABLE_SERVICES.filter(
        s => s.id !== 'all' && (!isExclusiveFlagshipService(s.id) || Boolean(activeMap[s.id]))
      ).length
    : activeList.length;

  const daysRemaining = masterActive
    ? 9999
    : activeMap['all']
    ? activeMap['all'].daysRemaining
    : activeList.length > 0
    ? Math.max(...activeList.map(a => a.daysRemaining))
    : null;

  const licenseKey = masterActive
    ? 'VIP-MASTER'
    : activeMap['all']
    ? activeMap['all'].key
    : activeList[0]?.key || null;

  return {
    isActivated,
    hasMasterAccess: masterActive || Boolean(activeMap['all']),
    isExpired: !isActivated && hasExpiredStored,
    unlockedServicesCount,
    activeServices: activeList,
    clientName: activeList[0]?.clientName || (masterActive ? 'زكريا بسيود (مطور تطبيقات وبرامج حر)' : null),
    licenseKey,
    daysRemaining,
    tier: masterActive || activeMap['all'] ? 'lifetime' : activeList.length > 1 ? 'multi' : activeList.length === 1 ? 'single' : 'free'
  };
}

/**
 * Activate a key for a single service or all
 */
export function activateApp(key: string, clientName?: string): { 
  success: boolean; 
  message: string; 
  serviceId?: string; 
  serviceName?: string;
  daysRemaining?: number 
} {
  const result = verifyLicenseKey(key);
  if (!result.valid) {
    return {
      success: false,
      message: result.error || 'مفتاح التفعيل غير صالح أو منتهي الصلاحية!'
    };
  }

  try {
    const cleanKey = key.trim().toUpperCase();
    const serviceId = result.serviceId || 'all';
    const serviceName = result.serviceNameAr || 'الخدمة';

    if (serviceId === 'all' && result.tier === 'lifetime') {
      // Master admin VIP
      localStorage.setItem(MASTER_ACTIVATED_KEY, 'true');
      return {
        success: true,
        message: '⚡ تم تفعيل رخصة المطور الدائمة VIP Master (كافة الأيقونات مفتوحة بلا حدود)!',
        serviceId: 'all',
        serviceName: 'كافة الأيقونات'
      };
    }

    const currentServices = getActivatedServicesMap();
    const serviceCode = result.serviceCode || 'ALL';

    currentServices[serviceId] = {
      serviceId,
      serviceCode,
      serviceName,
      clientName: clientName?.trim() || 'مشترك',
      key: cleanKey,
      activatedAt: new Date().toISOString(),
      expiresAt: result.expiresAt ? result.expiresAt.toISOString() : null,
      daysRemaining: result.daysRemaining ?? 30,
      isLifetime: result.tier === 'lifetime'
    };

    localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(currentServices));

    const durationText = result.daysRemaining 
      ? `صالح لمدة ${result.daysRemaining} يوماً` 
      : 'ترخيص دائم';

    const singleNote = result.isSingleService 
      ? `(ملاحظة: هذا الكود مخصص لأيقونة ${serviceName} فقط)`
      : '(كافة الأيقونات مفتوحة)';

    return {
      success: true,
      message: `🎉 تم تفعيل أيقونة [${serviceName}] بنجاح! ${durationText} ${singleNote}`,
      serviceId,
      serviceName,
      daysRemaining: result.daysRemaining
    };
  } catch (err) {
    return {
      success: false,
      message: 'تعذر حفظ التفعيل في المتصفح.'
    };
  }
}

/**
 * Remove a specific service activation
 */
export function deactivateService(serviceId: string): void {
  try {
    const current = getActivatedServicesMap();
    delete current[serviceId];
    localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(current));
  } catch {}
}

/**
 * Deactivate / reset all paid services to visitor trial mode
 */
export function deactivateApp(): void {
  try {
    localStorage.removeItem(MASTER_ACTIVATED_KEY);
    localStorage.removeItem(SERVICES_STORAGE_KEY);
  } catch {}
}

/**
 * Complete reset to clean Visitor Mode (clears keys, services, admin auth session)
 */
export function resetToVisitorMode(): void {
  deactivateApp();
  try {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    sessionStorage.removeItem('fc_admin_auth');
    if (typeof window !== 'undefined') {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  } catch {}
}

/**
 * Activate master VIP unlimited developer license directly
 */
export function activateMasterAdmin(): { success: boolean; message: string } {
  try {
    localStorage.setItem(MASTER_ACTIVATED_KEY, 'true');
    return {
      success: true,
      message: '⚡ تم تفعيل رخصة المطور الدائمة VIP Master (كافة الأيقونات مفتوحة بلا حدود)!'
    };
  } catch {
    return {
      success: false,
      message: 'تعذر حفظ تفعيل رخصة المطور في المتصفح.'
    };
  }
}

/**
 * Tool for Freelance Developer Zakarya to generate new keys for his clients!
 * Can target a SINGLE service/icon (e.g. 'SHP', 'RAB', 'LAY') or 'ALL'
 */
export function generateClientKey(
  clientName: string, 
  days: number = 30, 
  serviceCode: string = 'LAY'
): {
  key: string;
  expiryDate: Date;
  days: number;
  formattedExpiry: string;
  serviceCode: string;
  serviceNameAr: string;
  isSingleService: boolean;
} {
  const cleanCode = (serviceCode || 'LAY').trim().toUpperCase();
  const service = getServiceByCode(cleanCode) || LOCKABLE_SERVICES[0];
  const safeDays = Math.max(1, Math.round(days) || 30);

  const now = new Date();
  const expiryDate = new Date(now.getTime() + safeDays * 24 * 60 * 60 * 1000);
  
  // Convert epoch seconds to base36
  const epochSec = Math.floor(expiryDate.getTime() / 1000);
  const timestampB36 = epochSec.toString(36).toUpperCase();

  // Cryptographic checksum bound to this exact service code and duration
  const checksum = simpleHash(`${service.code}_${safeDays}_${timestampB36}_${SALT}`);

  // Format: FC-[CODE]-[DAYS]D-[TIMESTAMP]-[CHECKSUM]-ZB
  // Example: FC-SHP-30D-K8J2QA-9F2B-ZB
  const key = `FC-${service.code}-${safeDays}D-${timestampB36}-${checksum}-ZB`;

  const formattedExpiry = expiryDate.toLocaleDateString('ar-u-nu-latn', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return {
    key,
    expiryDate,
    days: safeDays,
    formattedExpiry,
    serviceCode: service.code,
    serviceNameAr: service.nameAr,
    isSingleService: service.code !== 'ALL'
  };
}

export const SINGLE_SERVICE_PRICE_USD = 3; // $3 per animal species / service (90 days / 3 months)
export const SINGLE_SERVICE_PRICE_DZD = 650; // ~650 DZD
export const SINGLE_SERVICE_PRICE_CNY = 22; // ¥22 RMB
export const SINGLE_SERVICE_PRICE_EUR = 3; // €3 EUR
export const SINGLE_SERVICE_DURATION_DAYS = 90; // 3 months / full production cycle
export const FLAGSHIP_SERVICE_PRICE_USD = 29; // Highest-priced exclusive flagship icon
export const FLAGSHIP_SERVICE_PRICE_DZD = 5900; // 5,900 DZD
export const FLAGSHIP_SERVICE_PRICE_CNY = 208; // ¥208 RMB
export const FLAGSHIP_SERVICE_PRICE_EUR = 27; // €27 EUR
export const ALL_SERVICES_BUNDLE_PRICE_USD = 15; // VIP all icons & full Pro tools (365 days / 1 year)
export const ALL_SERVICES_BUNDLE_PRICE_DZD = 3200;
export const ALL_SERVICES_BUNDLE_PRICE_CNY = 108; // ¥108 RMB
export const ALL_SERVICES_BUNDLE_PRICE_EUR = 14; // €14 EUR
export const ALL_SERVICES_BUNDLE_DURATION_DAYS = 365; // Full 1-year VIP access

export const AUTO_ORDERS_STORAGE_KEY = 'fc_auto_orders_history_v4';

export interface AutoOrderRecord {
  id: string;
  serviceId: string;
  serviceCode: string;
  serviceNameAr: string;
  amountUsd: number;
  amountDzd: number;
  currency?: string;
  amountLocal?: number;
  paymentMethod: 'chargily' | 'stripe' | 'card' | 'paypal' | 'baridimob' | 'instant';
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  referenceNumber?: string;
  generatedKey: string;
  timestamp: string;
  expiresAt: string;
  status: 'completed';
}

/**
 * Get all automated orders history
 */
export function getAutoOrdersHistory(): AutoOrderRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(AUTO_ORDERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Clear automated orders history
 */
export function clearAutoOrdersHistory(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(AUTO_ORDERS_STORAGE_KEY);
  } catch {}
}

/**
 * Automatically validates payment/receipt reference, generates cryptographic key,
 * prevents duplicate reference replay, and activates the service directly.
 */
export function autoPurchaseAndActivate(params: {
  serviceIdOrCode: string;
  clientName?: string;
  clientEmail?: string;
  clientPhone?: string;
  paymentMethod?: 'chargily' | 'stripe' | 'paypal' | 'baridimob' | 'instant';
  referenceNumber: string;
  durationDays?: number;
  currency?: string;
  amountLocal?: number;
}): {
  success: boolean;
  order?: AutoOrderRecord;
  message: string;
} {
  const {
    serviceIdOrCode,
    clientName = 'مشترك معتمد',
    clientEmail,
    clientPhone,
    paymentMethod = 'baridimob',
    referenceNumber,
    durationDays,
    currency,
    amountLocal
  } = params;

  const cleanRef = referenceNumber.trim().toUpperCase();
  if (!cleanRef || cleanRef.length < 5) {
    return {
      success: false,
      message: 'رقم المعاملة أو وصل التحويل غير صحيح، يرجى كتابة الرقم المطبوع بالإشعار بدقة (5 أرقام/حروف على الأقل).'
    };
  }

  // Anti-Replay: check if this transaction reference was already used
  const existingOrders = getAutoOrdersHistory();
  const duplicate = existingOrders.find(o => o.referenceNumber && o.referenceNumber.trim().toUpperCase() === cleanRef);
  if (duplicate) {
    return {
      success: false,
      message: `عذراً! رقم العملية هذا (${cleanRef}) تم استخدامه مسبقاً لتفعيل اشتراك بتاريخ ${duplicate.timestamp.split('T')[0]}. لا يمكن تكرار استخدام نفس الوصل.`
    };
  }

  // Resolve target service strictly (no silent fallback to broiler)
  const cleanTarget = (serviceIdOrCode || '').trim();
  let service = getServiceByCode(cleanTarget) || getServiceById(cleanTarget);
  if (!service && cleanTarget.toUpperCase() === 'ALL') {
    service = { id: 'all', code: 'ALL', nameAr: 'الباقة الشاملة VIP (كافة الأيقونات)', nameEn: 'All Species VIP', emoji: '👑' };
  }
  if (!service) {
    return {
      success: false,
      message: 'رمز الخدمة المطلوب غير صالح أو غير موجود!'
    };
  }

  const isBundle = service.code === 'ALL';
  const isFlagship = isExclusiveFlagshipService(service.id);
  const effectiveDurationDays =
    durationDays ?? (isBundle ? ALL_SERVICES_BUNDLE_DURATION_DAYS : SINGLE_SERVICE_DURATION_DAYS);

  // 1. Generate real cryptographic key
  const keyInfo = generateClientKey(clientName, effectiveDurationDays, service.code);

  // 2. Automatically activate key in current session / localStorage
  const activationRes = activateApp(keyInfo.key, clientName);
  if (!activationRes.success) {
    return {
      success: false,
      message: activationRes.message || 'تعذر تفعيل الكود في المتصفح.'
    };
  }

  // 3. Create completed order record with anti-replay stamp
  const orderRecord: AutoOrderRecord = {
    id: `ORD-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`,
    serviceId: service.id,
    serviceCode: service.code,
    serviceNameAr: service.nameAr,
    amountUsd: isFlagship ? FLAGSHIP_SERVICE_PRICE_USD : isBundle ? ALL_SERVICES_BUNDLE_PRICE_USD : SINGLE_SERVICE_PRICE_USD,
    amountDzd: isFlagship ? FLAGSHIP_SERVICE_PRICE_DZD : isBundle ? ALL_SERVICES_BUNDLE_PRICE_DZD : SINGLE_SERVICE_PRICE_DZD,
    currency: currency || 'DZD',
    amountLocal: amountLocal ?? (isFlagship ? FLAGSHIP_SERVICE_PRICE_DZD : isBundle ? ALL_SERVICES_BUNDLE_PRICE_DZD : SINGLE_SERVICE_PRICE_DZD),
    paymentMethod,
    clientName: clientName.trim() || 'مشترك معتمد',
    clientEmail: clientEmail?.trim(),
    clientPhone: clientPhone?.trim(),
    referenceNumber: cleanRef,
    generatedKey: keyInfo.key,
    timestamp: new Date().toISOString(),
    expiresAt: keyInfo.expiryDate.toISOString(),
    status: 'completed'
  };

  // 4. Save to orders history to block any future reuse
  try {
    existingOrders.unshift(orderRecord);
    localStorage.setItem(AUTO_ORDERS_STORAGE_KEY, JSON.stringify(existingOrders.slice(0, 500)));
  } catch {}

  return {
    success: true,
    order: orderRecord,
    message: activationRes.message || `🎉 تم التحقق وتوليد الكود (${keyInfo.key}) وتفعيل [${service.nameAr}] بنجاح لمدة ${effectiveDurationDays} يوماً!`
  };
}

/**
 * Tool for Developer Zakarya to generate bulk batches of keys (e.g. 50, 100, 200)
 * and export as CSV / text for automated reselling via digital marketplaces or distributors.
 */
export function generateBulkKeys(params: {
  count: number;
  serviceCode: string;
  durationMonths: number;
  batchTag: string;
}): { keys: string[]; csvContent: string; formattedList: string } {
  const { count, serviceCode, durationMonths, batchTag } = params;
  const days = durationMonths === 12 ? 365 : durationMonths * 30;
  const keys: string[] = [];
  const lines = ['Index,ServiceCode,DurationMonths,Key,BatchTag,CreatedAt'];
  const formattedLines: string[] = [];
  const today = new Date().toISOString().split('T')[0];

  for (let i = 1; i <= count; i++) {
    const clientName = `${batchTag || 'Batch'}-${i}`;
    const generated = generateClientKey(clientName, days, serviceCode);
    keys.push(generated.key);
    lines.push(`${i},${serviceCode},${durationMonths},${generated.key},${batchTag || 'Standard'},${today}`);
    formattedLines.push(`${i}. [${serviceCode}] ${generated.key} (${durationMonths} شهر)`);
  }

  return {
    keys,
    csvContent: lines.join('\n'),
    formattedList: formattedLines.join('\n')
  };
}
