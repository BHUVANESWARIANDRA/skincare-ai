export const MOBILE_RE = /^[6-9]\d{9}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeMobile(value: string) {
  return value.replace(/\D/g, "").replace(/^(0|91)(?=\d{10}$)/, "");
}

export function isMobile(value: string) {
  return MOBILE_RE.test(normalizeMobile(value));
}

export function isEmail(value: string) {
  return EMAIL_RE.test(value.trim());
}

/** Synthetic address used when someone registers with a mobile number only. */
export function mobileToEmail(mobile: string) {
  return `m${normalizeMobile(mobile)}@skincare-ai.app`;
}

export function isStrongEnough(password: string) {
  return password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);
}

export function passwordScore(password: string): 0 | 1 | 2 | 3 {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Za-z]/.test(password) && /\d/.test(password)) score += 1;
  if (password.length >= 12 || /[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.min(score, 3) as 0 | 1 | 2 | 3;
}