const TAG_RE = /<[^>]*>/g;
const CTRL_RE = /[\u0000-\u001F\u007F]/g;
const PROTO_RE = /(javascript|data|vbscript):/gi;

export function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value
    .replace(TAG_RE, "")
    .replace(PROTO_RE, "")
    .replace(CTRL_RE, " ")
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

export function isValidPhone(phone: string): boolean {
  if (!phone) return false;
  return /^[+\d\s()-]{7,20}$/.test(phone);
}

