import { createFileRoute } from "@tanstack/react-router";
import { cnoRelay, isCnoHost } from "@/lib/cno";

const PLAYLIST_LIMIT = 2_000_000;

function rewritePlaylist(text: string, base: string) {
  const abs = (u: string) => { try { return new URL(u, base).toString(); } catch { return u; } };
  return text.split(/\r?\n/).map((line) => {
    const t = line.trim();
    if (!t) return line;
    if (t.startsWith("#")) return line.replace(/URI="([^"]+)"/g, (_m, u: string) => `URI="${cnoRelay(abs(u))}"`);
    return cnoRelay(abs(t));
  }).join("\n");
}

// Fixed-host relay: only CNO and its segment CDNs, never arbitrary URLs.
export const Route = createFileRoute("/api/cno")({ server: { handlers: { GET: async ({ request }) => {
  const target = new URL(request.url).searchParams.get("u") ?? "";
  if (target.length > 4096 || !isCnoHost(target)) return new Response("Blocked destination", { status: 403 });
  const upstream = await fetch(target, { redirect: "follow", headers: { Referer: "https://beta.cno.to/", Origin: "https://beta.cno.to", "User-Agent": request.headers.get("user-agent") ?? "Mozilla/5.0", ...(request.headers.get("range") ? { Range: request.headers.get("range") as string } : {}) } }).catch(() => null);
  if (!upstream) return new Response("CNO unreachable", { status: 502 });
  if (!isCnoHost(upstream.url || target)) return new Response("Blocked redirect", { status: 403 });
  const type = upstream.headers.get("content-type") ?? "";
  const isPlaylist = /mpegurl/i.test(type) || /\.m3u8(\?|$)/i.test(new URL(target).pathname);
  if (isPlaylist && upstream.ok) {
    const text = await upstream.text();
    if (text.length > PLAYLIST_LIMIT) return new Response("Playlist too large", { status: 413 });
    const body = text.trimStart().startsWith("#EXTM3U") ? rewritePlaylist(text, upstream.url || target) : text;
    return new Response(body, { status: upstream.status, headers: { "content-type": body.startsWith("#EXTM3U") ? "application/vnd.apple.mpegurl" : type, "cache-control": "no-store" } });
  }
  // Master URLs have no .m3u8 suffix; sniff small text bodies.
  if (upstream.ok && /text|json|mpegurl/i.test(type) && !/vtt/i.test(type)) {
    const text = await upstream.text();
    if (text.length > PLAYLIST_LIMIT) return new Response("Response too large", { status: 413 });
    const body = text.trimStart().startsWith("#EXTM3U") ? rewritePlaylist(text, upstream.url || target) : text;
    return new Response(body, { status: upstream.status, headers: { "content-type": body.startsWith("#EXTM3U") ? "application/vnd.apple.mpegurl" : type, "cache-control": "no-store" } });
  }
  const headers = new Headers();
  for (const h of ["content-type", "content-length", "content-range", "accept-ranges"]) { const v = upstream.headers.get(h); if (v) headers.set(h, v); }
  headers.set("cache-control", "no-store");
  return new Response(upstream.body, { status: upstream.status, headers });
} } } });
