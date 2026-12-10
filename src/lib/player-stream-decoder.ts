export type NativeStream = { name: string; url: string; language: string; kind: "hls" | "mp4" };

/** Decode the URL envelope documented by VidRock's public browser player, not media DRM. */
export async function decodePublicStreamUrl(envelope: string, publicHex: string): Promise<string> {
  if (!/^(?:[a-f0-9]{32}|[a-f0-9]{48}|[a-f0-9]{64})$/i.test(publicHex)) throw new Error("Unsupported public URL format");
  const keyBytes = new Uint8Array(publicHex.match(/.{2}/g)?.map(value => parseInt(value, 16)) ?? []);
  const normalized = envelope.replace(/-/g, "+").replace(/_/g, "/");
  const bytes = Uint8Array.from(atob(normalized), character => character.charCodeAt(0));
  if (bytes.length < 28) throw new Error("Invalid URL envelope");
  const key = await crypto.subtle.importKey("raw", keyBytes.buffer, "AES-GCM", false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, key, bytes.slice(12));
  const url = new URL(new TextDecoder().decode(plain));
  if (url.protocol !== "https:" || url.username || url.password) throw new Error("Unsupported stream URL");
  return url.href;
}