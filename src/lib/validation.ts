// Practical email pattern — good enough to catch typos without being
// pedantically RFC-5322 strict (which rejects a lot of real addresses).
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Accepts digits, spaces, dashes, parentheses, and an optional leading "+".
export const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed === "") return false;
  return EMAIL_RE.test(trimmed);
}

/** Phone is optional site-wide — empty counts as valid. */
export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed === "") return true;
  const digitCount = trimmed.replace(/\D/g, "").length;
  return PHONE_RE.test(trimmed) && digitCount >= 7 && digitCount <= 15;
}
