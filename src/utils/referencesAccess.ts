// References List Permission & Access Control Gate
// Ensures bibliography/reference lists remain hidden until the owner grants permission.

import { Language } from '../types';
import { isMasterAdminPassword } from './adminSecret';
import { getLicenseStatus } from './license';

const STORAGE_KEY = 'feedcalc_references_access_v1';
const SIGN_SALT = 'ZAKARYA_REFS_PERM_2026_0655870392';

export const REFERENCES_ACCESS_EVENT = 'feedcalc:refs-access-changed';
export const OWNER_WHATSAPP_DIGITS = '213655870392';
export const OWNER_EMAIL = 'boussiouxzaki@gmail.com';

interface StoredReferencesGrant {
  code: string;
  expiresAt: string | null; // ISO string or null for permanent
  grantedAt: string;
  isPermanent: boolean;
}

export interface ReferencesAccessInfo {
  unlocked: boolean;
  viaMaster: boolean;
  isPermanent: boolean;
  expiresAt: string | null;
  daysRemaining: number | null;
}

function simpleHash4(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    hash = (hash << 5) - hash + ch;
    hash |= 0;
  }
  return Math.abs(hash).toString(16).toUpperCase().padStart(4, '0').substring(0, 4);
}

function signCodeBody(body: string): string {
  return simpleHash4(`${body}|${SIGN_SALT}`);
}

export function dispatchReferencesAccessChanged(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(REFERENCES_ACCESS_EVENT));
}

function readStoredGrant(): StoredReferencesGrant | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredReferencesGrant;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.code !== 'string') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function verifyReferencesAccessCode(input: string): {
  valid: boolean;
  expired: boolean;
  isPermanent: boolean;
  expiresAt: Date | null;
  daysRemaining: number | null;
} {
  const trimmed = (input || '').trim();
  if (!trimmed) {
    return { valid: false, expired: false, isPermanent: false, expiresAt: null, daysRemaining: null };
  }

  // Allow owner's master admin password directly
  if (isMasterAdminPassword(trimmed)) {
    return { valid: true, expired: false, isPermanent: true, expiresAt: null, daysRemaining: null };
  }

  const normalized = trimmed.toUpperCase().replace(/\s+/g, '');
  const parts = normalized.split('-');
  // Expected: REF-[PERM|7D|30D]-[FOREVER|EXPIRY_B36]-[SIG4]-ZB
  if (parts.length !== 5 || parts[0] !== 'REF' || parts[4] !== 'ZB') {
    return { valid: false, expired: false, isPermanent: false, expiresAt: null, daysRemaining: null };
  }

  const [, durationToken, expiryToken, providedSig] = parts;
  const body = `REF-${durationToken}-${expiryToken}`;
  const expectedSig = signCodeBody(body);

  if (providedSig !== expectedSig) {
    return { valid: false, expired: false, isPermanent: false, expiresAt: null, daysRemaining: null };
  }

  if (durationToken === 'PERM' && expiryToken === 'FOREVER') {
    return { valid: true, expired: false, isPermanent: true, expiresAt: null, daysRemaining: null };
  }

  const expiryMs = parseInt(expiryToken, 36);
  if (!Number.isFinite(expiryMs) || expiryMs <= 0) {
    return { valid: false, expired: false, isPermanent: false, expiresAt: null, daysRemaining: null };
  }

  const expiryDate = new Date(expiryMs);
  const diffMs = expiryMs - Date.now();
  if (diffMs <= 0) {
    return { valid: false, expired: true, isPermanent: false, expiresAt: expiryDate, daysRemaining: 0 };
  }

  const daysRemaining = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  return { valid: true, expired: false, isPermanent: false, expiresAt: expiryDate, daysRemaining };
}

export function getReferencesAccessInfo(): ReferencesAccessInfo {
  // Only developer's own VIP-MASTER device gets automatic unlock (not paid customer bundles)
  try {
    const status = getLicenseStatus();
    if (status.licenseKey === 'VIP-MASTER') {
      return {
        unlocked: true,
        viaMaster: true,
        isPermanent: true,
        expiresAt: null,
        daysRemaining: null,
      };
    }
  } catch {
    // Ignore storage read errors safely
  }

  const grant = readStoredGrant();
  if (!grant) {
    return { unlocked: false, viaMaster: false, isPermanent: false, expiresAt: null, daysRemaining: null };
  }

  if (grant.code === 'MASTER-REF-AUTH') {
    return { unlocked: true, viaMaster: false, isPermanent: true, expiresAt: null, daysRemaining: null };
  }

  if (grant.isPermanent) {
    const check = verifyReferencesAccessCode(grant.code);
    if (check.valid) {
      return { unlocked: true, viaMaster: false, isPermanent: true, expiresAt: null, daysRemaining: null };
    }
  } else if (grant.expiresAt) {
    const expiryMs = Date.parse(grant.expiresAt);
    if (Number.isFinite(expiryMs) && expiryMs > Date.now()) {
      const check = verifyReferencesAccessCode(grant.code);
      if (check.valid) {
        const daysRemaining = Math.max(1, Math.ceil((expiryMs - Date.now()) / (1000 * 60 * 60 * 24)));
        return {
          unlocked: true,
          viaMaster: false,
          isPermanent: false,
          expiresAt: grant.expiresAt,
          daysRemaining,
        };
      }
    }
  }

  // Expired or tampered record -> clean it up
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return { unlocked: false, viaMaster: false, isPermanent: false, expiresAt: null, daysRemaining: null };
}

export function isReferencesUnlocked(): boolean {
  return getReferencesAccessInfo().unlocked;
}

export function unlockReferencesWithCode(input: string): {
  success: boolean;
  messageAr: string;
  messageEn: string;
} {
  const trimmed = (input || '').trim();
  if (!trimmed) {
    return {
      success: false,
      messageAr: 'يُرجى إدخال كود الإذن أولاً.',
      messageEn: 'Please enter a permission code first.',
    };
  }

  const isMaster = isMasterAdminPassword(trimmed);
  const result = verifyReferencesAccessCode(trimmed);

  if (result.expired) {
    return {
      success: false,
      messageAr: 'انتهت صلاحية كود الإذن. يُرجى طلب إذن جديد من صاحب التطبيق.',
      messageEn: 'This permission code has expired. Please request a new one from the owner.',
    };
  }

  if (!result.valid) {
    return {
      success: false,
      messageAr: 'كود الإذن غير صحيح. يُرجى الاستئذان من صاحب التطبيق للحصول على كود معتمد.',
      messageEn: 'Invalid permission code. Please request an approved code from the owner.',
    };
  }

  const record: StoredReferencesGrant = {
    code: isMaster ? 'MASTER-REF-AUTH' : trimmed.toUpperCase().replace(/\s+/g, ''),
    expiresAt: result.expiresAt ? result.expiresAt.toISOString() : null,
    grantedAt: new Date().toISOString(),
    isPermanent: result.isPermanent,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    return {
      success: false,
      messageAr: 'تعذر حفظ الإذن في المتصفح.',
      messageEn: 'Could not save permission in browser storage.',
    };
  }

  dispatchReferencesAccessChanged();

  if (result.isPermanent) {
    return {
      success: true,
      messageAr: 'تم منحك صلاحية الإطلاع على قائمة المراجع بنجاح.',
      messageEn: 'References access unlocked successfully.',
    };
  }

  return {
    success: true,
    messageAr: `تم فتح قائمة المراجع بنجاح (صالح لمدة ${result.daysRemaining} يوم).`,
    messageEn: `References access unlocked (valid for ${result.daysRemaining} days).`,
  };
}

export function lockReferences(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  dispatchReferencesAccessChanged();
}

export function generateReferencesAccessCode(durationDays: number | null): {
  code: string;
  expiryLabelAr: string;
  whatsappMessageAr: string;
} {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  if (durationDays === null || durationDays <= 0) {
    const body = 'REF-PERM-FOREVER';
    const sig = signCodeBody(body);
    const code = `${body}-${sig}-ZB`;
    const expiryLabelAr = 'صلاحية دائمة';
    const whatsappMessageAr = `مرحباً،\n\nتمت الموافقة على طلبك للإطلاع على قائمة المراجع والمصادر العلمية في التطبيق.\n\nكود الإذن الخاص بك:\n${code}\n\nالمدة: ${expiryLabelAr}\nملاحظة: هذا الكود مخصص لفتح قائمة المراجع فقط.\n${origin ? `\nرابط التطبيق: ${origin}` : ''}\n\nبالتوفيق!`;
    return { code, expiryLabelAr, whatsappMessageAr };
  }

  const safeDays = Math.max(1, Math.min(3650, Math.round(durationDays)));
  const expiryDate = new Date(Date.now() + safeDays * 24 * 60 * 60 * 1000);
  const expiryToken = expiryDate.getTime().toString(36).toUpperCase();
  const body = `REF-${safeDays}D-${expiryToken}`;
  const sig = signCodeBody(body);
  const code = `${body}-${sig}-ZB`;
  const formattedDate = expiryDate.toLocaleDateString('ar-DZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const expiryLabelAr = `${safeDays} يوم (حتى ${formattedDate})`;
  const whatsappMessageAr = `مرحباً،\n\nتمت الموافقة على طلبك للإطلاع على قائمة المراجع والمصادر العلمية في التطبيق.\n\nكود الإذن الخاص بك:\n${code}\n\nالمدة: ${expiryLabelAr}\nملاحظة: هذا الكود مخصص لفتح قائمة المراجع فقط.\n${origin ? `\nرابط التطبيق: ${origin}` : ''}\n\nبالتوفيق!`;
  return { code, expiryLabelAr, whatsappMessageAr };
}

export function getReferencesPermissionLinks(
  lang: Language,
  contextTitle?: string
): { whatsappUrl: string; mailtoUrl: string } {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const contextSuffix = contextTitle
    ? isAr
      ? ` (ضمن مسار: ${contextTitle})`
      : isFr
      ? ` (module : ${contextTitle})`
      : ` (module: ${contextTitle})`
    : '';

  const message = isAr
    ? `السلام عليكم، أستأذن منك للإطلاع على قائمة المراجع والمصادر العلمية في التطبيق${contextSuffix}. يُرجى تزويدي بكود الإذن إن أمكن، وشكراً.`
    : isFr
    ? `Bonjour, je vous demande l'autorisation de consulter la liste des références scientifiques de l'application${contextSuffix}. Merci de bien vouloir m'envoyer un code d'accès si possible.`
    : `Hello, I am requesting your permission to view the scientific references list in the app${contextSuffix}. Could you please share an access code? Thank you.`;

  const subject = isAr
    ? 'طلب إذن للإطلاع على قائمة المراجع'
    : isFr
    ? "Demande d'autorisation - Liste des références"
    : 'Permission Request - Scientific References List';

  return {
    whatsappUrl: `https://wa.me/${OWNER_WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`,
    mailtoUrl: `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
  };
}
