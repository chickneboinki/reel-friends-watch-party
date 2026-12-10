import { AstraRelayTransport, setRelayEmbedOrigin } from "./transport";
import { playerLog, shortUrl } from "@/lib/player-log";
import { activeSkipSegment, getPlaybackAutoPrefs, tryAutoSkipInDocument, type SkipInterval } from "@/lib/playback-automation";
import { createPlayerRecovery } from "@/lib/player-recovery";
import { isSportsConfigurationRequest } from "./sports-request";
import { containPlayerNavigation, isSamePlayerDocument, type NavigationClient } from "@/lib/player-navigation";

type Frame = { go: (url: string) => void; hooks: { init: { post: unknown }; fetch: { response: unknown } } };
type Controller = { wait: () => Promise<void>; createFrame: (iframe: HTMLIFrameElement) => Frame; frames: Frame[]; guardServiceWorkerRevive: boolean };
type Runtime = { Controller: new (options: unknown) => Controller };
let pending: Promise<Controller> | null = null;
function script(src: string) {
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[data-relay="${src}"]`);
    if (existing?.dataset["loaded"] === "true") { resolve(); return; }
    const tag = existing ?? document.createElement("script");
    tag.dataset["relay"] = src; tag.src = src;
    tag.onload = () => { tag.dataset["loaded"] = "true"; resolve(); };
    tag.onerror = () => { tag.remove(); reject(new Error("Unable to load Birch Relay.")); };
    if (!existing) document.head.appendChild(tag);
  });
}
async function controller(): Promise<Controller> {
  if (!pending) pending = (async () => {
    if (!navigator.serviceWorker) throw new Error("This browser does not support Birch Relay.");
    const reg = await navigator.serviceWorker.register("/scramjet/sw.js?v=birchos1", { scope: "/scramjet/p/", updateViaCache: "none" });
    const worker = reg.active ?? reg.installing ?? reg.waiting;
    if (!worker) throw new Error("Birch Relay could not start.");
    if (worker.state !== "activated") await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("Birch Relay took too long to start.")), 30000);
      worker.addEventListener("statechange", () => {
        if (worker.state === "activated") { clearTimeout(timer); resolve(); }
        if (worker.state === "redundant") { clearTimeout(timer); reject(new Error("Birch Relay worker was rejected.")); }
      });
    });
    await script("/scramjet/scramjet.js"); await script("/scramjet/controller.api.js");
    const runtime = (globalThis as unknown as Record<string, Runtime>)["$scramjetController"];
    if (!runtime) throw new Error("Birch Relay controller is unavailable.");
    const transport = new AstraRelayTransport(); await transport.init();
    const c = new runtime.Controller({ serviceworker: worker, transport, config: { prefix: "/scramjet/p/", scramjetPath: "/scramjet/scramjet.js", injectPath: "/scramjet/controller.inject.js", wasmPath: "/scramjet/scramjet.wasm" } });
    await c.wait(); return c;
  })().catch(error => { pending = null; throw error; });
  return pending;
}
let grantCache: { value: string; until: number } | null = null;
async function mediaGrant(): Promise<string> {
  if (grantCache && grantCache.until > Date.now()) return grantCache.value;
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    const token = (await supabase.auth.getSession()).data.session?.access_token;
    if (!token) return "";
    const res = await fetch("/api/media", { method: "POST", headers: { authorization: `Bearer ${token}` } });
    if (!res.ok) { playerLog("error", `Safari video grant failed (${res.status}); iPad playback will not load.`); return ""; }
    const { grant } = await res.json() as { grant: string };
    grantCache = { value: grant, until: Date.now() + 5 * 3600 * 1000 };
    return grant;
  } catch { return ""; }
}
export async function openProxied(iframe: HTMLIFrameElement, url: string, active: () => boolean, exhausted: () => void, failed?: (message: string) => void, sandbox = true): Promise<(() => void) | undefined> {
  const [c, grant] = await Promise.all([controller(), mediaGrant()]);
  const referer = `${new URL(url).origin}/`;
  setRelayEmbedOrigin(url);
  if (!active()) return;
  c.guardServiceWorkerRevive = false;
  const frame = c.createFrame(iframe);
  let disposed = false;
  const live = () => !disposed && active();
  const cleanups = new Set<() => void>();
  const clearFrames = () => { for (const cleanup of cleanups) cleanup(); cleanups.clear(); };
  const recovery = createPlayerRecovery({ active: live, reload: () => { clearFrames(); if (live()) frame.go(url); }, exhausted, blocked: () => failed?.("This provider blocked or rate-limited the stream. Retry later or choose another source; Dub has not been changed to Sub."), log: message => playerLog("warn", message) });
  type InitEvent = { window: Window; client: NavigationClient; isTopLevel?: boolean };
  type ResponseState = { response: { status?: number; headers: { set: (name: string, value: string) => void } } };
  const runtime = (globalThis as unknown as Record<string, { Tap: { tap: <E, S>(hook: unknown, callback: (event: E, state: S) => void) => void } }>)["$scramjet"];
  playerLog("info", grant ? "Safari media grant ready" : "No Safari media grant (native video will bypass the relay)");
  // Scramjet strips upstream CSP: apply isolation to the final rewritten response.
  // window.top is non-configurable; navigation protection must be browser-enforced.
  runtime?.Tap.tap<{ request: { method: string }; parsed: { destination: string; url?: URL } }, ResponseState>(frame.hooks.fetch.response, ({ request, parsed }, state) => {
    if (!live()) return;
    if (parsed.url && isSportsConfigurationRequest(parsed.url, request?.method ?? "") && (state.response.status ?? 0) >= 400) {
      failed?.("The sports provider couldn’t start this stream. Try another stream or reload.");
    }
    if (["document", "iframe"].includes(parsed.destination)) {
      // A provider's 404 page is still a successful iframe load; recover it
      // explicitly instead of leaving viewers on its "Go home" screen.
      if (parsed.url && isSamePlayerDocument(parsed.url.href, new URL(url)) && [404, 502, 503, 504].includes(state.response.status ?? 0)) recovery.fail();
      // Sports providers detect sandboxing and refuse to play; popups stay stubbed by the relay.
      if (sandbox) state.response.headers.set("Content-Security-Policy", "sandbox allow-scripts allow-same-origin allow-forms allow-presentation");
    }
  });
  runtime?.Tap.tap<InitEvent, unknown>(frame.hooks.init.post, ({ window: win, client }) => {
    if (!live()) return;
    const localCleanups = new Set<() => void>();
    const release = () => {
      for (const cleanup of localCleanups) cleanup();
      localCleanups.clear();
      cleanups.delete(release);
    };
    cleanups.add(release);
    win.addEventListener("pagehide", release, { once: true });
    localCleanups.add(() => win.removeEventListener("pagehide", release));
    const listen = (type: string, listener: EventListener, capture = false) => {
      const guarded: EventListener = event => { if (live()) listener(event); };
      win.addEventListener(type, guarded, capture);
      localCleanups.add(() => win.removeEventListener(type, guarded, capture));
    };
    recovery.attach(win);
    const playerDocument = new URL(client.url);
    localCleanups.add(containPlayerNavigation(client));
    // Read real playback time from the relay's video, including paused/seeked playback.
    let reportedAt = 0;
    for (const event of ["timeupdate", "pause", "seeked", "ended"]) {
      listen(event, e => {
        const media = e.target as HTMLMediaElement | null;
        if (!live() || !media || media.tagName !== "VIDEO" || media.closest?.(".jw-flag-ads, [data-ad]") || !Number.isFinite(media.currentTime) || media.currentTime <= 0) return;
        if (event === "timeupdate" && Date.now() - reportedAt < 1000) return;
        reportedAt = Date.now();
        window.dispatchEvent(new CustomEvent("birchos-playback", { detail: {
          time: media.currentTime, duration: Number.isFinite(media.duration) ? media.duration : 0,
          flush: event !== "timeupdate",
          ended: event === "ended",
          stream: url,
        } }));
      }, true);
    }
    let lastSkipEmitted = "";
    let lastAutoSeekAt = 0;
    const readSkipInterval = (raw: unknown): SkipInterval | null => {
      if (!raw) return null;
      const start = Array.isArray(raw) ? Number(raw[0]) : typeof raw === "object" ? Number((raw as { start?: unknown }).start) : NaN;
      const end = Array.isArray(raw) ? Number(raw[1]) : typeof raw === "object" ? Number((raw as { end?: unknown }).end) : NaN;
      return Number.isFinite(start) && Number.isFinite(end) && end > start ? { start, end } : null;
    };
    const skipTimer = window.setInterval(() => {
      if (!live() || win.closed) { window.clearInterval(skipTimer); return; }
      const prefs = getPlaybackAutoPrefs();
      try {
        const bridgeWin = win as Window & {
          __handleBridgeState?: { intro?: unknown; outro?: unknown; localIntro?: unknown; localOutro?: unknown };
          intro?: unknown;
          outro?: unknown;
          jwplayer?: (id?: string) => { getPosition?: () => number; seek?: (t: number) => void } | null;
        };
        const bridge = bridgeWin.__handleBridgeState;
        const intro = readSkipInterval(bridge?.intro ?? bridge?.localIntro ?? bridgeWin.intro);
        const outro = readSkipInterval(bridge?.outro ?? bridge?.localOutro ?? bridgeWin.outro);
        if (intro || outro) {
          const sig = `${intro?.start ?? ""}:${intro?.end ?? ""}|${outro?.start ?? ""}:${outro?.end ?? ""}`;
          if (sig !== lastSkipEmitted) {
            lastSkipEmitted = sig;
            window.dispatchEvent(new CustomEvent("birchos-skip-intervals", { detail: { intro, outro, stream: url } }));
          }
          const jw = typeof bridgeWin.jwplayer === "function" ? (bridgeWin.jwplayer("megaplay-player") ?? bridgeWin.jwplayer()) : null;
          const video = win.document.querySelector("video");
          const pos = typeof jw?.getPosition === "function" ? Number(jw.getPosition()) : (video ? video.currentTime : NaN);
          const seg = activeSkipSegment(pos, { intro, outro });
          if (seg && Date.now() - lastAutoSeekAt > 4000) {
            if ((seg.kind === "intro" && prefs.autoSkipIntro) || (seg.kind === "outro" && prefs.autoSkipOutro)) {
              lastAutoSeekAt = Date.now();
              window.dispatchEvent(new CustomEvent("birchos-skipped", { detail: { kind: seg.kind, stream: url } }));
              if (!live()) return;
              if (jw && typeof jw.seek === "function") jw.seek(seg.end);
              else if (video) video.currentTime = seg.end;
              return;
            }
          }
        }
        const skipped = tryAutoSkipInDocument(win.document, prefs);
        if (skipped) window.dispatchEvent(new CustomEvent("birchos-skipped", { detail: { kind: skipped, stream: url } }));
      } catch { /* ignore */ }
    }, 1000);
    localCleanups.add(() => window.clearInterval(skipTimer));
    // The framextv player asks its stream API for HEVC streams whenever the
    // browser claims HEVC support (iPad Safari does, desktop Chrome usually
    // does not). Those requests come back empty, so the player gave up and
    // fell back to a backup embed that blocks the relay. Report no HEVC so it
    // asks for the H.264 streams that play.
    try {
      const hevc = /hev1|hvc1|hevc|h\.?265/i;
      const W = win as unknown as Record<string, { isTypeSupported?: (t: string) => boolean; prototype?: { canPlayType?: (t: string) => string } } | undefined>;
      for (const name of ["MediaSource", "ManagedMediaSource"]) {
        const ms = W[name]; const orig = ms?.isTypeSupported;
        if (ms && orig) Object.defineProperty(ms, "isTypeSupported", { configurable: true, writable: true, value: function (this: unknown, type: string) { return hevc.test(String(type)) ? false : orig.call(this, type); } });
      }
      const proto = (win as Window & { HTMLMediaElement: typeof HTMLMediaElement }).HTMLMediaElement.prototype; const can = proto.canPlayType;
      Object.defineProperty(proto, "canPlayType", { configurable: true, writable: true, value: function (this: HTMLMediaElement, type: string) { return hevc.test(String(type)) ? "" : can.call(this, type); } });
    } catch { /* ignore */ }
    // Diagnostics: what this browser can do, and any script errors inside the player.
    try {
      const w = win as Window & { MediaSource?: { isTypeSupported(t: string): boolean }; ManagedMediaSource?: unknown };
      const ok = (t: string) => { try { return !!w.MediaSource?.isTypeSupported(t); } catch { return false; } };
      playerLog("info", `Browser: MediaSource=${!!w.MediaSource} ManagedMediaSource=${!!w.ManagedMediaSource} h264=${ok('video/mp4; codecs="avc1.42E01E,mp4a.40.2"')} hevc=${ok('video/mp4; codecs="hvc1.1.6.L93.B0"')} | ${win.navigator.userAgent.slice(0, 90)}`);
    } catch { /* ignore */ }
    listen("error", e => { const ev = e as ErrorEvent; if (ev.message) playerLog("warn", `Player script error: ${ev.message.slice(0, 160)}`); });
    listen("unhandledrejection", e => playerLog("warn", `Player promise rejected: ${String((e as PromiseRejectionEvent).reason).slice(0, 160)}`));
    // Diagnostics: media events do not bubble, so listen in the capture phase.
    for (const ev of ["loadstart", "loadedmetadata", "error", "stalled", "waiting", "playing"]) {
      listen(ev, e => {
        const m = e.target as HTMLMediaElement | null;
        if (!m || !("currentSrc" in m)) return;
        const src = m.currentSrc || m.getAttribute?.("src") || "";
        const kind = src.startsWith("blob:") ? "blob/MSE" : src.includes("/api/media") ? "relay media URL" : src.includes("/scramjet/p/") ? "scramjet URL (bypasses relay on Safari)" : src ? shortUrl(src) : "no src";
        playerLog(ev === "error" ? "error" : "info", `video ${ev}: ${kind}${ev === "error" ? ` code ${m.error?.code ?? "?"} ${m.error?.message ?? ""}` : ""}`);
      }, true);
    }
    // Suppress popup attempts before the source can cache window.open.
    // Return an inert stand-in, not null: providers treat a null popup as a
    // sandboxed frame and block playback with a "remove Sandbox" overlay.
    win.open = () => ({ closed: true, close() {}, focus() {}, blur() {}, postMessage() {}, location: { href: "" }, document: null } as unknown as Window);
    // Anti-devtools scripts (e.g. disable-devtool) time console.table/log and
    // treat the relay's slower proxied console as "devtools open", then blank
    // the player. Silent console methods give them nothing to measure.
    // Scramjet turns history.replaceState(state, "") (no URL) into a
    // navigation to "./undefined", which wipes the title ID from player URLs.
    // Keep the current address whenever the page omits the URL.
    for (const name of ["pushState", "replaceState"] as const) {
      const original = win.history[name];
      try {
        Object.defineProperty(win.history, name, { configurable: true, writable: true, value: function (this: History, state: unknown, unused: string, url?: string | URL | null) {
          if (!live()) return;
          // Keep the provider address, not an already-encoded relay address.
          return original.call(this, state, unused, url ?? client.url.href);
        } });
      } catch { /* ignore */ }
    }
    // Safari's built-in video player ignores the relay worker. Hand it a
    // signed same-origin media URL instead, served (and playlist-rewritten)
    // by the server so every segment still goes through Birch Relay.
    if (grant) {
      const nativeSrc = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "src");
      const nativeSet = Element.prototype.setAttribute;
      const toMedia = (value: string) => {
        let real = String(value);
        const at = real.indexOf("/scramjet/p/");
        if (at >= 0) { try { real = decodeURIComponent(real.slice(at + 12)); } catch { return null; } }
        if (!/^https?:\/\//i.test(real) || real.startsWith(location.origin)) return null;
        return `${location.origin}/api/media?u=${encodeURIComponent(real)}&r=${encodeURIComponent(referer)}&g=${encodeURIComponent(grant)}`;
      };
      try {
        const W = win as Window & { HTMLMediaElement: typeof HTMLMediaElement; HTMLSourceElement: typeof HTMLSourceElement };
        const framed = Object.getOwnPropertyDescriptor(W.HTMLMediaElement.prototype, "src");
        Object.defineProperty(W.HTMLMediaElement.prototype, "src", { configurable: true, enumerable: true,
          get(this: HTMLMediaElement) { return framed?.get?.call(this) ?? ""; },
          set(this: HTMLMediaElement, v: string) { const m = toMedia(v); if (m && nativeSrc?.set) nativeSrc.set.call(this, m); else framed?.set?.call(this, v); } });
        const framedAttr = W.HTMLMediaElement.prototype.setAttribute;
        for (const proto of [W.HTMLMediaElement.prototype, W.HTMLSourceElement.prototype]) {
          Object.defineProperty(proto, "setAttribute", { configurable: true, writable: true, value: function (this: Element, name: string, v: string) {
            const m = name.toLowerCase() === "src" ? toMedia(v) : null;
            return m ? nativeSet.call(this, name, m) : framedAttr.call(this, name, v);
          } });
        }
        const framedSource = Object.getOwnPropertyDescriptor(W.HTMLSourceElement.prototype, "src");
        Object.defineProperty(W.HTMLSourceElement.prototype, "src", { configurable: true, enumerable: true,
          get(this: HTMLSourceElement) { return framedSource?.get?.call(this) ?? ""; },
          set(this: HTMLSourceElement, v: string) { const m = toMedia(v); if (m) nativeSet.call(this, "src", m); else framedSource?.set?.call(this, v); } });
      } catch { /* ignore */ }
    }
    const quiet = () => {};
    for (const name of ["log", "table", "clear", "dir", "dirxml", "debug", "info", "warn", "error", "trace"] as const) {
      try { Object.defineProperty((win as Window & { console: Console }).console, name, { value: quiet, writable: false, configurable: false }); } catch { /* ignore */ }
    }
    listen("click", event => {
      const element = event.target;
      const link = element && typeof element === "object" && "closest" in element ? (element as Element).closest("a") : null;
      if (link && (["_blank", "_top", "_parent"].includes(link.target.toLowerCase()) || !isSamePlayerDocument(link.href, playerDocument))) { event.preventDefault(); event.stopImmediatePropagation(); }
    }, true);
    listen("submit", event => {
      const form = event.target as HTMLFormElement | null;
      // BingeAPI's legitimate welcome form completes its playback check.
      if (form && playerDocument.hostname === "bingeapi.st" && !["_top", "_parent", "_blank"].includes(form.target.toLowerCase()) && isSamePlayerDocument(form.action || client.url.href, playerDocument)) return;
      if (form) { event.preventDefault(); event.stopImmediatePropagation(); }
    }, true);
  });
  frame.go(url);
  return () => {
    disposed = true;
    recovery.dispose();
    clearFrames();
    const index = c.frames.indexOf(frame);
    if (index >= 0) c.frames.splice(index, 1);
    iframe.src = "about:blank";
  };
}
