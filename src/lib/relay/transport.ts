import { supabase } from "@/integrations/supabase/client";
import { playerLog, shortUrl } from "@/lib/player-log";
import { FIRST_SERVER, orderServers } from "@/lib/server-order";
import { isSportsConfigurationRequest } from "./sports-request";
import { streamRequestHeaders } from "./headers";

type RawHeaders = [string, string][];
const NULL_BODY = new Set([101, 103, 204, 205, 304]);
// Transient upstream/edge failures worth a quick retry for video segments.
const RETRY_STATUS = new Set([408, 425, 429, 500, 502, 503, 504, 520, 521, 522, 523, 524]);
// Share concurrent session reads without retaining a previous account's token.
let tokenPending: Promise<string> | null = null;
async function relayAuthToken() {
  tokenPending ??= supabase.auth.getSession().then(({ data }) => data.session?.access_token ?? "").finally(() => { tokenPending = null; });
  return tokenPending;
}

const MAX_RETRIES = 5;
const backoff = (attempt: number) => [250, 600, 1200, 2500, 4000][attempt] ?? 4000;
const MEDIA_EXT = /\.(ts|m4s|m4a|m4v|aac|mp4|key|vtt|webm|jpg|png|html?|js|css|txt)(\?|$)/i;
const MEDIA_TYPE = /(video|audio|mp2t|octet-stream|mpegurl)/i;
/** Small, finite media responses (HLS/DASH segments, playlists) that are safe to buffer. */
function isMediaSegment(remote: URL, headers: RawHeaders): boolean {
  const h = (n: string) => headers.find(([k]) => k.toLowerCase() === n)?.[1] ?? "";
  const len = Number(h("content-length"));
  if (!len || len > 24 * 1024 * 1024) return false;
  return MEDIA_TYPE.test(h("content-type")) || /\.(ts|m4s|m4a|aac|key|m3u8)(\?|$)/i.test(remote.pathname) || (MEDIA_EXT.test(remote.pathname) && /mp2t|video|audio/i.test(h("content-type")));
}

class RelayHttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

function retryDelay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) { reject(signal.reason ?? new DOMException("Aborted", "AbortError")); return; }
    const abort = () => { clearTimeout(timer); reject(signal?.reason ?? new DOMException("Aborted", "AbortError")); };
    const timer = setTimeout(() => { signal?.removeEventListener("abort", abort); resolve(); }, ms);
    signal?.addEventListener("abort", abort, { once: true });
  });
}

/**
 * Proxy transport that sends every request to Astra's own server (/api/proxy),
 * so the browser never contacts the target site or a third-party Wisp server.
 */
/** Origin of the embed currently open in the relay; CDNs check it as the referrer. */
let embedOrigin = "";
export function setRelayEmbedOrigin(url: string) { try { embedOrigin = new URL(url).origin; } catch { embedOrigin = ""; } }

export class AstraRelayTransport {
  ready = false;
  async init() { this.ready = true; }

  async request(remote: URL, method: string, body: BodyInit | null, headers: RawHeaders, signal: AbortSignal | undefined) {
    // Start framextv streams on Super Barbarian when no server was explicitly chosen.
    if (method === "GET" && remote.pathname === "/api/stream" && remote.searchParams.get("sub_type") !== "dub" && !remote.searchParams.get("provider")) {
      remote = new URL(remote.href);
      remote.searchParams.set("provider", FIRST_SERVER);
    }
    // Video players fetch many small segments; one dropped relay request used to
    // stall playback. Retry idempotent reads (GET/HEAD) on transient failures.
    const sportsConfiguration = isSportsConfigurationRequest(remote, method);
    const retryable = method === "GET" || method === "HEAD" || sportsConfiguration;
    const retryLimit = sportsConfiguration ? 2 : MAX_RETRIES;
    // The provider sends binary protobuf, sometimes as a one-shot stream.
    // Buffer it once so every retry sends identical bytes, not an empty body.
    const replayBody = sportsConfiguration && body != null ? await new Response(body).arrayBuffer() : body;
    for (let attempt = 0; ; attempt++) {
      try {
        const res = await this.once(remote, method, replayBody, headers, signal);
        if (retryable && attempt < retryLimit && RETRY_STATUS.has(res.status)) {
          void res.body?.cancel().catch(() => {});
          await retryDelay(backoff(attempt), signal);
          continue;
        }
        // Media segments: read the whole body here so a connection dropped
        // mid-download is retried instead of surfacing as a player error
        // (e.g. JW Player 239000, stalls, or audio dropping out).
        if (method === "GET" && res.body && isMediaSegment(remote, res.headers)) {
          const buf = await new Response(res.body).arrayBuffer();
          return { ...res, body: new Blob([buf]).stream() as ReadableStream };
        }
        // Diagnostics: show what framextv's stream API actually returns to this device.
        if (method === "GET" && res.body && remote.pathname === "/api/providers" && res.status < 400) {
          const buf = await new Response(res.body).arrayBuffer();
          try {
            const data = JSON.parse(new TextDecoder().decode(buf)) as { providers?: unknown[] };
            if (Array.isArray(data.providers)) {
              const ordered = new TextEncoder().encode(JSON.stringify({ ...data, providers: orderServers(data.providers) }));
              const nextHeaders = res.headers.filter(([k]) => k.toLowerCase() !== "content-length");
              return { ...res, headers: nextHeaders, body: new Blob([ordered]).stream() as ReadableStream };
            }
          } catch { /* preserve original body */ }
          return { ...res, body: new Blob([buf]).stream() as ReadableStream };
        }
        if (method === "GET" && res.body && remote.pathname === "/api/stream") {
          const buf = await new Response(res.body).arrayBuffer();
          const text = new TextDecoder().decode(buf);
          if (res.status < 400) playerLog("info", `stream response ${shortUrl(remote)}: ${text.replace(/\s+/g, " ").slice(0, 260)}`);
          if (remote.searchParams.get("provider") === FIRST_SERVER && remote.searchParams.get("sub_type") !== "dub") {
            let ok = false;
            try {
              const data = JSON.parse(text) as { success?: boolean; sources?: unknown[] };
              ok = res.status < 400 && Boolean(data.success && data.sources?.length);
            } catch { /* try next server */ }
            if (!ok) {
              try {
                const listUrl = new URL("/api/providers", remote);
                listUrl.searchParams.set("type", remote.searchParams.get("type") ?? "movie");
                listUrl.searchParams.set("sub_type", "sub");
                const listRes = await this.once(listUrl, "GET", null, headers, signal);
                const listData = listRes.body ? JSON.parse(await new Response(listRes.body).text()) as { providers?: { id: string }[] } : {};
                for (const provider of orderServers(listData.providers ?? [])) {
                  if (!provider.id || provider.id === FIRST_SERVER || signal?.aborted) continue;
                  const nextUrl = new URL(remote.href);
                  nextUrl.searchParams.set("provider", provider.id);
                  const nextRes = await this.once(nextUrl, "GET", null, headers, signal);
                  if (!nextRes.body) continue;
                  const nextBuf = await new Response(nextRes.body).arrayBuffer();
                  const nextText = new TextDecoder().decode(nextBuf);
                  try {
                    const nextData = JSON.parse(nextText) as { success?: boolean; sources?: unknown[] };
                    if (nextRes.status < 400 && nextData.success && nextData.sources?.length) {
                      playerLog("info", `fallback stream ${provider.id}: ${nextText.replace(/\s+/g, " ").slice(0, 200)}`);
                      return { ...nextRes, body: new Blob([nextBuf]).stream() as ReadableStream };
                    }
                  } catch { /* try next server */ }
                }
              } catch { /* preserve original response */ }
            }
          }
          return { ...res, body: new Blob([buf]).stream() as ReadableStream };
        }
        if (res.status >= 400) playerLog(res.status >= 500 ? "error" : "warn", `${res.status} ${method} ${shortUrl(remote)}`);
        else if (!isMediaSegment(remote, res.headers)) playerLog("info", `${res.status} ${method} ${shortUrl(remote)}`);
        return res;
      } catch (err) {
        if (!signal?.aborted) playerLog("error", `${method} ${shortUrl(remote)} failed: ${err instanceof Error ? err.message : String(err)}`);
        if (!retryable || attempt >= retryLimit || signal?.aborted || (err instanceof RelayHttpError && !RETRY_STATUS.has(err.status))) {
          if (sportsConfiguration && !signal?.aborted && (!(err instanceof RelayHttpError) || RETRY_STATUS.has(err.status))) {
            // A framed failure reaches this stream's response hook instead of
            // leaving an unhandled provider promise and a permanently black frame.
            return { status: 502, statusText: "Bad Gateway", headers: [["content-type", "text/plain"]] as RawHeaders,
              body: new Blob(["Sports stream configuration unavailable."]).stream() as ReadableStream };
          }
          throw err;
        }
        await retryDelay(backoff(attempt), signal);
      }
    }
  }

  private async once(remote: URL, method: string, body: BodyInit | null, headers: RawHeaders, signal: AbortSignal | undefined) {
    const token = await relayAuthToken();
    if (!token) throw new RelayHttpError(401, "Sign in to use Birch Relay.");
    const payload = body == null || method === "GET" || method === "HEAD" ? new Uint8Array(0) : new Uint8Array(await new Response(body).arrayBuffer());
    let list: [string, string][] = Array.isArray(headers) ? headers as [string, string][] : Object.entries(headers ?? {}) as [string, string][];
    // Media CDNs (e.g. sports HLS hosts) return 403 unless the referrer is the embed page.
    list = streamRequestHeaders(list, remote, embedOrigin);
    // The relayed player always sits inside our iframe, but Scramjet labels the
    // top relayed page as a "document". Embeds such as EmbedSE refuse to play
    // unless the request says it is loading inside an iframe.
    list = list.map(([n, v]) => n.toLowerCase() === "sec-fetch-dest" && v === "document" ? [n, "iframe"] as [string, string] : [n, v]);
    const meta = new TextEncoder().encode(JSON.stringify({ url: remote.href, method, headers: list }));
    const framed = new Uint8Array(4 + meta.length + payload.length);
    new DataView(framed.buffer).setUint32(0, meta.length);
    framed.set(meta, 4);
    framed.set(payload, 4 + meta.length);
    const res = await fetch("/api/proxy", {
      method: "POST",
      signal: signal ?? null,
      headers: { authorization: `Bearer ${token}`, "x-astra-framed": "1", "content-type": "application/octet-stream" },
      body: framed,
    });
    if (res.headers.get("x-astra-status") !== "framed" || !res.body) {
      const text = await res.text().catch(() => "");
      throw new RelayHttpError(res.status, `Astra relay error ${res.status}: ${text.slice(0, 200)}`);
    }
    // Read the metadata prefix, then pass the rest through as the page body.
    const reader = res.body.getReader();
    let buf = new Uint8Array(0);
    const pull = async () => {
      const { done, value } = await reader.read();
      if (done) throw new Error("Astra relay closed early");
      const n = new Uint8Array(buf.length + value.length); n.set(buf); n.set(value, buf.length); buf = n;
    };
    while (buf.length < 4) await pull();
    const len = new DataView(buf.buffer).getUint32(0);
    if (len > 1_048_576) { await reader.cancel(); throw new RelayHttpError(502, "Invalid relay metadata"); }
    while (buf.length < 4 + len) await pull();
    const info = JSON.parse(new TextDecoder().decode(buf.subarray(4, 4 + len))) as { status: number; statusText: string; headers: RawHeaders };
    const rest = buf.subarray(4 + len);
    const stream = new ReadableStream<Uint8Array>({
      start(c) { if (rest.length) c.enqueue(rest); },
      async pull(c) { const { done, value } = await reader.read(); if (done) c.close(); else c.enqueue(value); },
      cancel() { void reader.cancel(); },
    });
    if (NULL_BODY.has(info.status)) await reader.cancel();
    return {
      body: (NULL_BODY.has(info.status) ? null : stream) as ReadableStream,
      headers: info.headers ?? [],
      status: info.status,
      statusText: info.statusText,
    };
  }

  connect(
    _url: URL, _protocols: string[], _headers: RawHeaders,
    _onopen: (protocol: string, extensions: string) => void,
    _onmessage: (data: unknown) => void,
    onclose: (code: number, reason: string) => void,
    onerror: (error: string) => void,
  ): [(data: unknown) => void, (code: number, reason: string) => void] {
    queueMicrotask(() => onerror("This relay supports HTTP video streams, not live sockets."));
    return [() => {}, (code, reason) => onclose(code, reason)];
  }
}
