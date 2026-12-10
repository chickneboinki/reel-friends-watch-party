import { expect, it } from "vitest";
import { decodePublicStreamUrl } from "@/lib/player-stream-decoder";

async function envelope(url: string) {
  const bytes = new Uint8Array(16).fill(7);
  const iv = new Uint8Array(12).fill(3);
  const key = await crypto.subtle.importKey("raw", bytes, "AES-GCM", false, ["encrypt"]);
  const encrypted = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(url)));
  const combined = new Uint8Array(iv.length + encrypted.length);
  combined.set(iv); combined.set(encrypted, iv.length);
  return { cipher: btoa(String.fromCharCode(...combined)), hex: "07".repeat(16) };
}

it("decodes public URL envelopes without altering signed media queries", async () => {
  const url = "https://video.example/master.m3u8?token=a%2Fb&expires=42";
  const { cipher, hex } = await envelope(url);
  expect(await decodePublicStreamUrl(cipher, hex)).toBe(url);
});

it("rejects invalid envelopes and executable destinations", async () => {
  await expect(decodePublicStreamUrl("bad", "07".repeat(16))).rejects.toThrow();
  const { cipher, hex } = await envelope("javascript:alert(1)");
  await expect(decodePublicStreamUrl(cipher, hex)).rejects.toThrow("Unsupported stream URL");
});