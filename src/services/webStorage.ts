export interface StoredLocalePreference {
  countryCode: string;
  languageCode: string;
}

export interface StoredVoicePreference {
  presetId: string;
  voiceIdentifier: string;
  rate: number;
  pitch: number;
  autoSpeakReplies: boolean;
}

const TOKEN_KEY = 'aisa_web_auth_token';
const USER_KEY = 'aisa_web_auth_user';
const THEME_KEY = 'aisa_web_theme_v3';
const LOCALE_KEY = 'aisa_web_locale';
const VOICE_KEY = 'aisa_web_voice_pref';
const FINGERPRINT_KEY = 'aisa_web_device_fingerprint';
const PENDING_SHARE_KEY = 'aisa_web_pending_share_id';
const COOKIE_CONSENT_KEY = 'aisa_web_cookie_consent';

export type CookieConsentChoice = 'all' | 'essential';

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function getStoredAuthToken(): string | null {
  if (!isBrowser()) return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredAuthToken(token: string | null): void {
  if (!isBrowser()) return;
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function clearStoredAuthToken(): void {
  setStoredAuthToken(null);
}

export function getStoredUser<T = unknown>(): T | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user: unknown | null): void {
  if (!isBrowser()) return;
  try {
    if (user) {
      window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(USER_KEY);
    }
  } catch {
    // Ignore
  }
}

export function getStoredTheme(): string | null {
  if (!isBrowser()) return null;
  try {
    return window.localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export function setStoredTheme(theme: string): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function getStoredLocalePreference(): StoredLocalePreference | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(LOCALE_KEY);
    return raw ? (JSON.parse(raw) as StoredLocalePreference) : null;
  } catch {
    return null;
  }
}

export function setStoredLocalePreference(pref: StoredLocalePreference): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(LOCALE_KEY, JSON.stringify(pref));
  } catch {
    // Ignore
  }
}

export function getStoredVoicePreference(): StoredVoicePreference | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(VOICE_KEY);
    return raw ? (JSON.parse(raw) as StoredVoicePreference) : null;
  } catch {
    return null;
  }
}

export function setStoredVoicePreference(pref: StoredVoicePreference): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(VOICE_KEY, JSON.stringify(pref));
  } catch {
    // Ignore
  }
}

export function getOrCreateDeviceFingerprint(): string {
  if (!isBrowser()) return 'web_ssr';
  try {
    const existing = window.localStorage.getItem(FINGERPRINT_KEY);
    if (existing) return existing;
    const generated = `web_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(FINGERPRINT_KEY, generated);
    return generated;
  } catch {
    return `web_${Date.now().toString(36)}`;
  }
}

export function getCurrentDeviceLabel(): string {
  if (typeof navigator === 'undefined') return 'AISA Web Browser';
  const ua = navigator.userAgent || '';
  const browser = ua.includes('Edg')
    ? 'Edge'
    : ua.includes('Chrome')
      ? 'Chrome'
      : ua.includes('Firefox')
        ? 'Firefox'
        : ua.includes('Safari')
          ? 'Safari'
          : 'Web Browser';
  const os = ua.includes('Mac')
    ? 'macOS'
    : ua.includes('Windows')
      ? 'Windows'
      : ua.includes('Android')
        ? 'Android Web'
        : ua.includes('iPhone') || ua.includes('iPad')
          ? 'iOS Web'
          : 'Linux';
  return `${browser} (${os})`;
}

export function getStoredPendingShareId(): string | null {
  if (!isBrowser()) return null;
  try {
    return window.localStorage.getItem(PENDING_SHARE_KEY);
  } catch {
    return null;
  }
}

export function setStoredPendingShareId(shareId: string | null): void {
  if (!isBrowser()) return;
  try {
    if (shareId) {
      window.localStorage.setItem(PENDING_SHARE_KEY, shareId);
    } else {
      window.localStorage.removeItem(PENDING_SHARE_KEY);
    }
  } catch {
    // Ignore
  }
}

export function getStoredCookieConsent(): CookieConsentChoice | null {
  if (!isBrowser()) return null;
  try {
    const val = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    return val === 'all' || val === 'essential' ? val : null;
  } catch {
    return null;
  }
}

export function setStoredCookieConsent(choice: CookieConsentChoice): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, choice);
  } catch {
    // Ignore
  }
}

