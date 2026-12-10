export function accountLogin(identifier: string, allowEmail = true): string {
  const normalized = identifier.trim().toLowerCase();
  if (allowEmail && normalized.includes('@')) return normalized;
  if (!/^[a-z0-9_.-]{3,24}$/.test(normalized)) {
    throw new Error('Username must be 3–24 letters, numbers, dots, dashes or underscores.');
  }
  return `${normalized}@users.birchos.app`;
}