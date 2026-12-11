// Fullscreen for the stream player, tuned for Amazon Fire Stick / WebView.
// Resets scroll to (0, 0) before entering native fullscreen on the <video> so
// the hardware SurfaceView anchors at the top of the screen without transforms.

type Host = HTMLElement | HTMLIFrameElement;
type WebKitVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
};
type WebKitElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};
type WebKitDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

const FS_CLASS = "player-fs";
const FS_ACTIVE_CLASS = "player-fs-active";
const FS_STYLE_ID = "birchos-player-fs-style";
const FS_EVENT = "birchos-fullscreen-change";

const IFRAME_FS_CSS = `
video:fullscreen, video:-webkit-full-screen, video.${FS_CLASS}, .${FS_CLASS} {
  position: fixed !important; top: 0 !important; left: 0 !important;
  width: 100vw !important; height: 100vh !important;
  max-width: none !important; max-height: none !important; margin: 0 !important;
  object-fit: contain !important; object-position: center center !important;
  background: #000 !important; z-index: 2147483647 !important;
  transform: none !important; filter: none !important;
}
video:fullscreen, video.${FS_CLASS}, iframe.${FS_CLASS}, .${FS_CLASS} video, .${FS_CLASS} iframe { filter: var(--video-picture, none) !important; }
html.${FS_ACTIVE_CLASS}, html.${FS_ACTIVE_CLASS} body {
  overflow: visible !important; transform: none !important; filter: none !important;
}
`;

let savedScroll: { x: number; y: number } | null = null;
let activeTarget: Host | null = null;
let fullscreenPending = false;

function sameOriginDoc(iframe: HTMLIFrameElement): Document | null {
  try { return iframe.contentDocument; } catch { return null; }
}

function ensureFrameStyles(doc: Document) {
  if (doc.getElementById(FS_STYLE_ID)) return;
  const style = doc.createElement("style");
  style.id = FS_STYLE_ID;
  style.textContent = IFRAME_FS_CSS;
  (doc.head ?? doc.documentElement).appendChild(style);
}

function scrollToTop(win: Window | null, doc: Document | null) {
  try { win?.scrollTo(0, 0); } catch { /* ignore */ }
  if (doc?.documentElement) doc.documentElement.scrollTop = 0;
  if (doc?.body) doc.body.scrollTop = 0;
}

function cleanupFullscreen() {
  if (activeTarget) {
    activeTarget.classList.remove(FS_CLASS);
    const ownerDoc = activeTarget.ownerDocument;
    if (ownerDoc && ownerDoc !== document) ownerDoc.documentElement.classList.remove(FS_ACTIVE_CLASS);
    activeTarget = null;
  }
  document.documentElement.classList.remove(FS_ACTIVE_CLASS);
  if (savedScroll) {
    const { x, y } = savedScroll;
    savedScroll = null;
    try { window.scrollTo(x, y); } catch { /* ignore */ }
    document.documentElement.scrollTop = y;
  }
  window.dispatchEvent(new Event(FS_EVENT));
}

export function isPlayerFullscreen(iframe?: HTMLIFrameElement | null): boolean {
  const wdoc = document as WebKitDocument;
  if (wdoc.fullscreenElement || wdoc.webkitFullscreenElement) return true;
  if (activeTarget && activeTarget.tagName === "VIDEO" && (activeTarget as WebKitVideo).webkitDisplayingFullscreen) return true;
  if (iframe) {
    const doc = sameOriginDoc(iframe) as WebKitDocument | null;
    if (doc?.fullscreenElement || doc?.webkitFullscreenElement) return true;
  }
  return false;
}

export function pickFullscreenTarget(iframe: HTMLIFrameElement | null): Host | null {
  if (!iframe) return null;
  const doc = sameOriginDoc(iframe);
  if (!doc) return iframe;
  const videos = Array.from(doc.querySelectorAll("video"));
  const playing = videos.find(v => !v.paused && v.readyState > 0);
  const loaded = videos.find(v => !!v.currentSrc || !!v.src || !!v.querySelector("source"));
  return playing ?? loaded ?? iframe;
}

export type FullscreenResult = "entered" | "exited" | "unsupported";

export async function togglePlayerFullscreen(iframe: HTMLIFrameElement | null, keepAcrossEpisodes = false): Promise<FullscreenResult> {
  if (fullscreenPending) return "unsupported";
  fullscreenPending = true;
  try {
    return await performFullscreenToggle(iframe, keepAcrossEpisodes);
  } finally {
    fullscreenPending = false;
  }
}

async function performFullscreenToggle(iframe: HTMLIFrameElement | null, keepAcrossEpisodes: boolean): Promise<FullscreenResult> {
  if (isPlayerFullscreen(iframe)) {
    const wdoc = document as WebKitDocument;
    try {
      if (wdoc.fullscreenElement) await wdoc.exitFullscreen();
      else if (wdoc.webkitFullscreenElement) await wdoc.webkitExitFullscreen?.();
      else if (activeTarget && activeTarget.tagName === "VIDEO" && (activeTarget as WebKitVideo).webkitExitFullscreen) {
        (activeTarget as WebKitVideo).webkitExitFullscreen?.();
      } else if (iframe) {
        const idoc = sameOriginDoc(iframe) as WebKitDocument | null;
        if (idoc?.fullscreenElement) await idoc.exitFullscreen();
        else if (idoc?.webkitFullscreenElement) await idoc.webkitExitFullscreen?.();
      }
    } catch { /* already closed */ }
    cleanupFullscreen();
    return "exited";
  }
  // A stable outer host survives frame/video replacement when the next episode loads.
  const host = keepAcrossEpisodes ? iframe?.closest<HTMLElement>("[data-episode-player]") : null;
  const hostWithWebKit = host as WebKitElement | null;
  const target = host && (typeof host.requestFullscreen === "function" || typeof hostWithWebKit?.webkitRequestFullscreen === "function")
    ? host : pickFullscreenTarget(iframe);
  if (!target) return "unsupported";

  // 1. Save scroll position, then reset outer & iframe scroll to (0, 0).
  savedScroll = {
    x: window.scrollX || document.documentElement.scrollLeft || 0,
    y: window.scrollY || document.documentElement.scrollTop || 0,
  };
  scrollToTop(window, document);
  const iframeDoc = iframe ? sameOriginDoc(iframe) : null;
  if (iframe && iframeDoc) {
    ensureFrameStyles(iframeDoc);
    scrollToTop(iframe.contentWindow, iframeDoc);
  }

  // 2. Apply fullscreen classes (no transforms/filters).
  target.classList.add(FS_CLASS);
  document.documentElement.classList.add(FS_ACTIVE_CLASS);
  if (iframeDoc) iframeDoc.documentElement.classList.add(FS_ACTIVE_CLASS);
  activeTarget = target;

  // 3. Call native fullscreen on the <video> (WebKit first for Fire Stick).
  const isVideo = target.tagName === "VIDEO";
  const video = target as WebKitVideo;
  const el = target as WebKitElement;
  try {
    if (isVideo && typeof video.webkitEnterFullscreen === "function") {
      const onEnd = () => {
        video.removeEventListener("webkitendfullscreen", onEnd);
        cleanupFullscreen();
      };
      video.addEventListener("webkitendfullscreen", onEnd);
      video.webkitEnterFullscreen();
      window.dispatchEvent(new Event(FS_EVENT));
      return "entered";
    }
    if (typeof target.requestFullscreen === "function") {
      await target.requestFullscreen();
      window.dispatchEvent(new Event(FS_EVENT));
      return "entered";
    }
    if (typeof el.webkitRequestFullscreen === "function") {
      await el.webkitRequestFullscreen();
      window.dispatchEvent(new Event(FS_EVENT));
      return "entered";
    }
  } catch { /* fall through to cleanup */ }

  cleanupFullscreen();
  return "unsupported";
}

export function onFullscreenChange(handler: () => void): () => void {
  const onNative = () => {
    if (!isPlayerFullscreen()) cleanupFullscreen();
    handler();
  };
  document.addEventListener("fullscreenchange", onNative);
  document.addEventListener("webkitfullscreenchange", onNative);
  window.addEventListener(FS_EVENT, handler);
  return () => {
    document.removeEventListener("fullscreenchange", onNative);
    document.removeEventListener("webkitfullscreenchange", onNative);
    window.removeEventListener(FS_EVENT, handler);
  };
}
