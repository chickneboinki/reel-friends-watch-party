const DROP_REQUEST = new Set([
  "host", "connection", "content-length", "accept-encoding", "transfer-encoding",
  "upgrade", "keep-alive", "proxy-connection", "te", "trailer", "proxy-authorization",
]);

const DROP_RESPONSE = new Set([
  "content-encoding", "transfer-encoding", "connection", "keep-alive",
  "content-security-policy", "content-security-policy-report-only", "x-frame-options",
  "cross-origin-opener-policy", "cross-origin-embedder-policy", "cross-origin-resource-policy",
]);

/** Native Safari media loading needs the size and range of unchanged bytes. */
export function relayResponseHeaders(headers: Headers): [string, string][] {
  const encoding = headers.get("content-encoding")?.toLowerCase();
  const decoded = !!encoding && encoding !== "identity";
  const out: [string, string][] = [];
  headers.forEach((value, name) => {
    if (DROP_RESPONSE.has(name) || name === "set-cookie") return;
    // fetch decodes compressed bodies: their original length is no longer valid.
    if (name === "content-length" && decoded) return;
    out.push([name, value]);
  });
  const cookies = typeof headers.getSetCookie === "function" ? headers.getSetCookie() : headers.get("set-cookie") ? [headers.get("set-cookie") ?? ""] : [];
  for (const cookie of cookies) out.push(["set-cookie", cookie]);
  return out;
}

/** Preserve provider credentials and browser metadata, never the app's credentials. */
export function upstreamHeaders(entries: [string, string][], appToken: string, appKey: string, target?: URL): Headers {
  const headers = new Headers({ "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36" });
  for (const [name, value] of entries) {
    if (DROP_REQUEST.has(name.toLowerCase())) continue;
    if ([appToken, appKey].some(secret => secret && value.includes(secret))) continue;
    try { headers.set(name, value); } catch { /* Invalid upstream header. */ }
  }
  // We always present a Chrome user-agent. Safari sends no client hints, and a
  // Chrome identity without them looks like a bot to some providers (desktop
  // Chrome sends them), so add the matching set when the browser sent none.
  if (!headers.has("sec-ch-ua")) {
    headers.set("sec-ch-ua", '"Chromium";v="131", "Not_A Brand";v="24", "Google Chrome";v="131"');
    headers.set("sec-ch-ua-mobile", "?0");
    headers.set("sec-ch-ua-platform", '"Windows"');
  }
  // Embeds such as MegaPlay reject requests without a referrer (error 404/410).
  // A relayed top-level frame has none, so present the provider's own origin.
  if (target && !headers.has("referer")) headers.set("referer", `${target.origin}/`);
  // Relayed pages always render inside our iframe, but Scramjet may omit
  // Sec-Fetch-Dest or label it "document". Embeds such as EmbedSE then serve an
  // "plays inside an embed" notice instead of the player.
  const dest = headers.get("sec-fetch-dest");
  const wantsHtml = (headers.get("accept") ?? "").includes("text/html");
  if (dest === "document" || (!dest && wantsHtml)) {
    headers.set("sec-fetch-dest", "iframe");
    headers.set("sec-fetch-mode", "navigate");
    if (!headers.has("sec-fetch-site")) headers.set("sec-fetch-site", "cross-site");
  }
  return headers;
}

/** Keep the selected MegaPlay page's origin consistent for its cross-origin CDN requests. */
export function streamRequestHeaders(entries: [string, string][], target: URL, embedOrigin: string): [string, string][] {
  const headers = new Headers(entries);
  const referrer = headers.get("referer");
  if (embedOrigin === "https://megaplay.buzz" && target.origin !== embedOrigin) {
    let providerReferrer = !referrer;
    try { if (referrer) providerReferrer = new URL(referrer).origin === embedOrigin; } catch { /* Preserve other referrers. */ }
    if (providerReferrer) {
      headers.set("referer", `${embedOrigin}/`);
      headers.set("origin", embedOrigin);
    }
  } else if (embedOrigin && target.origin !== embedOrigin && !referrer) {
    headers.set("referer", `${embedOrigin}/`);
    headers.set("origin", embedOrigin);
  }
  return Array.from(headers.entries());
}
