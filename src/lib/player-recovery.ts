type PlayerError = { code?: unknown; message?: unknown };
type JWPlayer = {
  on: (event: string, listener: (error: PlayerError) => void) => void;
  off?: (event: string, listener: (error: PlayerError) => void) => void;
};

export function isRecoverablePlayerError(value: unknown): boolean {
  if (typeof value === "string" || typeof value === "number") return /\b(?:233404|233429|232429|232403)\b|^\s*404(?:\s|$)|\bpage not found\b/i.test(String(value));
  if (!value || typeof value !== "object") return false;
  const error = value as PlayerError;
  return isRecoverablePlayerError(error.code) || isRecoverablePlayerError(error.message);
}

// One budget per mounted stream: failures never create an endless reload loop.
export function createPlayerRecovery(options: {
  active: () => boolean;
  reload: () => void;
  exhausted: () => void;
  blocked?: () => void;
  log: (message: string) => void;
}) {
  const windows = new Map<Window, { doc: Document; cleanup: () => void }>();
  let attempts = 0;
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let position = 0;
  let paused = false;
  let restoring = false;
  let interval: ReturnType<typeof setInterval> | undefined;
  const live = () => !stopped && options.active();
  const forget = (win: Window) => {
    windows.get(win)?.cleanup();
    windows.delete(win);
    scans.delete(win);
  };
  const playing = () => [...windows.values()].some(({ doc }) => {
    try { return [...doc.querySelectorAll("video")].some(video => !video.paused && !video.ended && !video.error && video.readyState >= 2 && !video.closest('.jw-flag-ads, [data-ad]')); }
    catch { return false; }
  });
  const detach = () => {
    for (const entry of windows.values()) entry.cleanup();
    windows.clear();
    scans.clear();
    clearInterval(interval);
    interval = undefined;
  };
  const fail = () => {
    if (!live() || timer !== undefined || playing()) return;
    // Snapshot at failure too: some embedded players suppress time events.
    if (!restoring) for (const { doc } of windows.values()) {
      try {
        for (const video of doc.querySelectorAll("video")) {
          if (Number.isFinite(video.currentTime) && video.currentTime > 0) {
            position = video.currentTime;
            if (!video.error) paused = video.paused;
          }
        }
      } catch { /* Navigating frame. */ }
    }
    const delay = [2000, 5000, 10000][attempts];
    if (delay === undefined) {
      dispose();
      options.log("Player error persisted after 3 retries.");
      options.exhausted();
      return;
    }
    attempts += 1;
    options.log(`Player error: retry ${attempts}/3 in ${delay / 1000}s.`);
    timer = setTimeout(() => {
      timer = undefined;
      if (!live() || playing()) return;
      detach();
      restoring = position > 0;
      options.reload();
    }, delay);
  };
  const handleError = (error: unknown) => {
    if (!isRecoverablePlayerError(error)) return;
    const details = typeof error === "object" && error !== null ? error as PlayerError : { code: error };
    if (/\b(?:233429|232429|232403)\b/.test(`${String(details.code ?? "")} ${String(details.message ?? "")}`) && options.blocked) {
      if (!live() || playing()) return;
      dispose();
      options.log("Provider blocked or rate-limited playback; automatic retries stopped.");
      options.blocked();
      return;
    }
    fail();
  };

  const attach = (win: Window, depth = 0) => {
    if (!live() || depth > 4 || (!windows.has(win) && windows.size >= 16)) return;
    let doc: Document;
    try { doc = win.document; } catch { return; }
    const previous = windows.get(win);
    if (previous?.doc === doc) return;
    previous?.cleanup();
    let jw: JWPlayer | undefined;
    const onJWError = (error: PlayerError) => handleError(error);
    const updateMedia = (media: HTMLVideoElement | null, eventType: string) => {
      if (!live() || timer !== undefined || !media || media.tagName !== "VIDEO") return;
      if (restoring) {
        if (!["loadedmetadata", "canplay"].includes(eventType)) return;
        try {
          if (!Number.isFinite(media.duration) || media.duration <= 0) return;
          const target = Math.min(position, Math.max(0, media.duration - 0.5));
          if (!media.seekable.length) return;
          if (target < media.seekable.start(0) || target > media.seekable.end(media.seekable.length - 1)) return;
          media.currentTime = target;
          restoring = false;
          if (paused) media.pause();
          else void media.play().catch(() => options.log("Playback restored; press Play if autoplay is blocked."));
          options.log(`Playback position restored to ${Math.floor(target)}s.`);
        } catch { /* Wait for a seekable timeline. */ }
        return;
      }
      if (Number.isFinite(media.currentTime) && media.currentTime > 0) {
        position = media.currentTime;
        // An error can pause media internally; preserve the user's last state.
        if (eventType !== "pause" || !media.error) paused = media.paused;
      }
    };
    const onMedia = (event: Event) => updateMedia(event.target as HTMLVideoElement | null, event.type);
    const events = ["timeupdate", "pause", "playing", "seeked", "loadedmetadata", "canplay"];
    for (const event of events) doc.addEventListener(event, onMedia, true);
    const onUnload = () => forget(win);
    win.addEventListener("pagehide", onUnload);
    windows.set(win, { doc, cleanup: () => {
      for (const event of events) doc.removeEventListener(event, onMedia, true);
      win.removeEventListener("pagehide", onUnload);
      try { jw?.off?.("error", onJWError); } catch { /* Disposed player. */ }
    } });
    const scan = () => {
      if (!live()) return;
      try {
        if (win.document !== doc) { attach(win); return; }
        // A frame load may arrive after canplay; also restore already-ready video.
        if (restoring) for (const video of doc.querySelectorAll("video")) updateMedia(video, "canplay");
        // Only inspect visible player errors, not scripts or hidden templates.
        for (const el of doc.querySelectorAll<HTMLElement>('.jw-error-msg, .jw-error-text')) {
          if (el.closest('[data-ad], .jw-flag-ads')) continue;
          const style = win.getComputedStyle(el);
          if (el.getClientRects().length && style.visibility !== "hidden" && style.display !== "none") handleError(el.textContent);
        }
        if (!jw) {
          const factory = (win as Window & { jwplayer?: () => JWPlayer }).jwplayer;
          const player = factory?.();
          if (player && typeof player.on === "function") { jw = player; jw.on("error", onJWError); }
        }
        for (const frame of doc.querySelectorAll("iframe")) if (frame.contentWindow && !frame.closest('[data-ad]')) attach(frame.contentWindow, depth + 1);
      } catch { /* Cross-origin or navigating frame: do not bypass restrictions. */ }
    };
    scans.set(win, scan);
    if (interval === undefined) interval = setInterval(() => {
      if (!live()) { dispose(); return; }
      for (const win of windows.keys()) {
        try { if (win.closed || (win.frameElement && !win.frameElement.isConnected)) forget(win); }
        catch { forget(win); }
      }
      for (const scanWindow of [...scans.values()]) scanWindow();
    }, 1000);
  };
  const scans = new Map<Window, () => void>();
  const message = (event: MessageEvent) => {
    // A code from an unrelated tab, ad or parent must not reload this stream.
    if (![...windows.keys()].some(win => win === event.source)) return;
    handleError(event.data);
  };
  window.addEventListener("message", message);
  const dispose = () => {
    stopped = true;
    clearTimeout(timer);
    detach();
    scans.clear();
    window.removeEventListener("message", message);
  };
  return { attach, dispose, fail };
}