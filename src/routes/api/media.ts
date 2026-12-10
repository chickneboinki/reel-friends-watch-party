import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { isPublicTarget, publicDns } from "@/lib/relay-security";
import { relayResponseHeaders } from "@/lib/relay/headers";
import { isPlaylist, rewritePlaylist } from "@/lib/relay/hls";
import { signGrant, verifyGrant } from "@/lib/relay/media-grant";

// MEDIA_GRANT_SECRET is optional: without it, fall back to another server-only
// secret so iPad/Safari native playback works with no extra configuration.
const grantSecret = () => process.env["MEDIA_GRANT_SECRET"] || process.env["SUPABASE_SERVICE_ROLE_KEY"] || "";

// Safari's built-in HLS player ignores the relay service worker, so relayed
// players hand it this URL instead: playlists are rewritten so every variant,
// segment and key also flows through here.
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36";
const MAX_PLAYLIST = 4 * 1024 * 1024;

async function media(request: Request, method: "GET" | "HEAD") {
  const secret = grantSecret();
  if (!secret) return new Response("Relay unavailable", { status: 503 });
  const self = new URL(request.url);
  const grant = self.searchParams.get("g") ?? "";
  const target = self.searchParams.get("u") ?? "";
  const ref = self.searchParams.get("r") ?? "";
  if (!(await verifyGrant(secret, grant))) return new Response("Expired", { status: 403 });
  if (target.length > 8192 || !isPublicTarget(target)) return new Response("Blocked destination", { status: 403 });
  const url = new URL(target);
  const referer = isPublicTarget(ref) ? ref : `${url.origin}/`;
  const headers = new Headers({ "user-agent": UA, referer, origin: new URL(referer).origin, accept: "*/*" });
  const range = request.headers.get("range"); if (range) headers.set("range", range);
  try {
    if (url.origin === self.origin || !(await publicDns(url.hostname))) return new Response("Blocked destination", { status: 403 });
    let upstream = await fetch(url.href, { method, headers, redirect: "manual", signal: AbortSignal.timeout(60000) });
    for (let hops = 0; upstream.status >= 300 && upstream.status < 400 && hops < 5; hops++) {
      const loc = upstream.headers.get("location"); if (!loc) break;
      const next = new URL(loc, url);
      if (!isPublicTarget(next.href) || !(await publicDns(next.hostname))) return new Response("Blocked redirect", { status: 403 });
      url.href = next.href;
      upstream = await fetch(url.href, { method, headers, redirect: "manual", signal: AbortSignal.timeout(60000) });
    }
    const wrap = (abs: string) => `${self.origin}/api/media?u=${encodeURIComponent(abs)}&r=${encodeURIComponent(referer)}&g=${encodeURIComponent(grant)}`;
    const type = upstream.headers.get("content-type") ?? "";
    const out = new Headers(relayResponseHeaders(upstream.headers).filter(([n]) => n !== "set-cookie" && !n.startsWith("access-control-")));
    out.set("cache-control", "no-store");
    if (method === "GET" && upstream.ok && upstream.body && !range && (isPlaylist(url, type, "") || /^(text\/plain|application\/octet-stream|)$/i.test(type.split(";")[0] ?? ""))) {
      const len = Number(upstream.headers.get("content-length") ?? 0);
      if (!len || len <= MAX_PLAYLIST) {
        const bytes = new Uint8Array(await upstream.arrayBuffer());
        const head = new TextDecoder().decode(bytes.subarray(0, 64));
        if (isPlaylist(url, type, head)) {
          const body = rewritePlaylist(new TextDecoder().decode(bytes), url.href, wrap);
          out.set("content-type", "application/vnd.apple.mpegurl"); out.delete("content-length");
          return new Response(body, { status: 200, headers: out });
        }
        out.set("content-length", String(bytes.length));
        return new Response(bytes, { status: upstream.status, headers: out });
      }
    }
    return new Response(method === "HEAD" ? null : upstream.body, { status: upstream.status, headers: out });
  } catch { return new Response("Birch Relay could not load this video.", { status: 502 }); }
}

export const Route = createFileRoute("/api/media")({ server: { handlers: {
  GET: ({ request }) => media(request, "GET"),
  HEAD: ({ request }) => media(request, "HEAD"),
  // Issue a grant to a signed-in viewer.
  POST: async ({ request }) => {
    if (request.headers.get("origin") && request.headers.get("origin") !== new URL(request.url).origin) return new Response("Forbidden", { status: 403 });
    const token = request.headers.get("authorization")?.replace(/^Bearer /, "");
    const endpoint = process.env["SUPABASE_URL"]; const key = process.env["SUPABASE_PUBLISHABLE_KEY"]; const secret = grantSecret();
    if (!endpoint || !key || !secret) return new Response("Relay unavailable", { status: 503 });
    if (!token || token.split(".").length !== 3) return new Response("Sign in to use Birch Relay.", { status: 401 });
    const client = createClient(endpoint, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => {
      const h = new Headers(init?.headers);
      if (key.startsWith("sb_") && h.get("authorization") === `Bearer ${key}`) h.delete("authorization");
      h.set("apikey", key); return fetch(input, { ...init, headers: h });
    } } });
    const { data, error } = await client.auth.getClaims(token);
    if (error || !data?.claims?.sub) return new Response("Sign in to use Birch Relay.", { status: 401 });
    return Response.json({ grant: await signGrant(secret, data.claims.sub) }, { headers: { "cache-control": "no-store" } });
  },
} } });
