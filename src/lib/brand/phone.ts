/**
 * Detects synthetic 555 / XXX / blank phone values so placeholder numbers never reach production headers, schemas, or tel: links.
 */
export function isPlaceholderPhone(phone: string | null | undefined): boolean {
  if (!phone) return true;
  const trimmed = phone.trim();
  if (!trimmed) return true;
  if (/connect|placeholder|xxx|vault/i.test(trimmed)) return true;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 10) return true;
  if (/(?:^|\D)555[\s\-.]*\d{4}/.test(trimmed)) return true;
  if (/^(?:1)?\d{3}555\d{4}$/.test(digits)) return true;
  if (/^0+$/.test(digits)) return true;
  return false;
}

export function formatSafeDispatchPhone(
  phone: string | null | undefined,
  fallback = '24/7 Local Dispatch (Connect in Vault)'
): string {
  if (isPlaceholderPhone(phone)) return fallback;
  return (phone ?? '').trim();
}
