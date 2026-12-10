export function isPublicTarget(value: string): boolean {
  try {
    const u = new URL(value);
    const h = u.hostname.toLowerCase().replace(/\.$/, "");
    if (!/^https?:$/.test(u.protocol) || u.username || u.password || (u.port && !["80", "443"].includes(u.port))) return false;
    // Reject every IP literal, including URL-normalized numeric and IPv6 addresses.
    if (h.includes(":") || /^\d+(\.\d+){0,3}$/.test(h)) return false;
    if (!h.includes(".") || /(^|\.)(localhost|local|internal|test|invalid)$/.test(h)) return false;
    return !/(^|\.)(supabase\.co|lovable\.app)$/.test(h);
  } catch { return false; }
}
export function isPublicAddress(address: string): boolean {
  if (address.includes(":")) {
    // Public global unicast only; exclude all mapped/private/link-local IPv6.
    return /^[23][0-9a-f]{3}:/i.test(address);
  }
  const parts = address.split(".").map(Number);
  if (parts.length !== 4 || parts.some(n => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [a, b] = parts;
  return a !== undefined && b !== undefined && a > 0 && a < 224 && a !== 10 && a !== 127 &&
    !(a === 169 && b === 254) && !(a === 172 && b >= 16 && b <= 31) && !(a === 192 && b === 168) &&
    !(a === 100 && b >= 64 && b <= 127) && !(a === 198 && (b === 18 || b === 19));
}
/** Resolve a hostname over DNS-over-HTTPS and require every address to be public. */
export async function publicDns(hostname: string) {
  let lookupError: unknown;
  for (const endpoint of ["https://cloudflare-dns.com/dns-query", "https://dns.google/resolve"]) {
    try {
  const results = await Promise.all(["A", "AAAA"].map(async type => {
    const response = await fetch(`${endpoint}?name=${encodeURIComponent(hostname)}&type=${type}`, { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(6000) });
    if (!response.ok) throw new Error("DNS failed");
    const result = await response.json() as { Status?: number; Answer?: { type: number; data: string }[] };
    if (result.Status !== undefined && result.Status !== 0) throw new Error("DNS lookup failed");
    return (result.Answer ?? []).filter(answer => answer.type === 1 || answer.type === 28).map(answer => answer.data);
  }));
  const addresses = results.flat();
  return addresses.length > 0 && addresses.every(isPublicAddress);
    } catch (error) { lookupError = error; }
  }
  throw lookupError ?? new Error("DNS lookup unavailable");
}
