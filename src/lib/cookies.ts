export type CookieConsent = {
  essential: true;
  analytics: boolean;
  personalization: boolean;
  updatedAt: string;
};

const CONSENT_COOKIE = "sukhayu_consent";

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function setCookie(name: string, value: string, days = 180): void {
  if (typeof document === "undefined") return;
  const maxAge = days * 86400;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function getConsent(): CookieConsent | null {
  try {
    const raw = getCookie(CONSENT_COOKIE) ?? (typeof localStorage !== "undefined" ? localStorage.getItem(CONSENT_COOKIE) : null);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookieConsent;
    return typeof parsed.analytics === "boolean" ? { ...parsed, essential: true } : null;
  } catch {
    return null;
  }
}

export function saveConsent(consent: Omit<CookieConsent, "essential" | "updatedAt">): CookieConsent {
  const full: CookieConsent = {
    essential: true,
    analytics: consent.analytics,
    personalization: consent.personalization,
    updatedAt: new Date().toISOString(),
  };
  const json = JSON.stringify(full);
  setCookie(CONSENT_COOKIE, json, 180);
  try {
    localStorage.setItem(CONSENT_COOKIE, json);
  } catch {
    // Ignore storage quota / private mode errors
  }
  return full;
}

export function savePref(key: string, value: string): void {
  const consent = getConsent();
  if (!consent?.personalization) return;
  setCookie(`sukhayu_pref_${key}`, value, 90);
}

export function getPref(key: string): string | null {
  const consent = getConsent();
  if (!consent?.personalization) return null;
  return getCookie(`sukhayu_pref_${key}`);
}

