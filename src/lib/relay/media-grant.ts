// Short-lived, signed media grants let the browser's built-in video player
// (which cannot send the app's sign-in token) load video through Birch Relay.
const enc = new TextEncoder();
const b64 = (buf: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function hmac(secret: string, data: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}
export const GRANT_TTL_S = 6 * 3600;
export async function signGrant(secret: string, userId: string, now = Date.now()): Promise<string> {
  const payload = `${userId}.${Math.floor(now / 1000) + GRANT_TTL_S}`;
  return `${payload}.${await hmac(secret, payload)}`;
}
export async function verifyGrant(secret: string, grant: string, now = Date.now()): Promise<boolean> {
  const parts = grant.split(".");
  if (parts.length !== 3) return false;
  const [uid, exp, sig] = parts as [string, string, string];
  if (!uid || !/^\d+$/.test(exp) || Number(exp) * 1000 < now) return false;
  const expected = await hmac(secret, `${uid}.${exp}`);
  if (expected.length !== sig.length) return false;
  let diff = 0; for (let i = 0; i < sig.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0;
}
