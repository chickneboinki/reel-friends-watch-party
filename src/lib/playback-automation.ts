import { useEffect, useState } from "react";
export type PlaybackAutoPrefs = {
  autoSkipIntro: boolean;
  autoSkipOutro: boolean;
  autoNextEpisode: boolean;
  autoReFullscreen?: boolean;
};

export type SkipInterval = { start: number; end: number };
export type SkipTimes = { intro: SkipInterval | null; outro: SkipInterval | null };

export function activeSkipSegment(time: number, skips: SkipTimes): { kind: "intro" | "outro"; start: number; end: number } | null {
  if (!Number.isFinite(time) || time < 0) return null;
  if (skips.intro && skips.intro.end > skips.intro.start && time >= skips.intro.start && time < skips.intro.end - 0.5) {
    return { kind: "intro", start: skips.intro.start, end: skips.intro.end };
  }
  if (skips.outro && skips.outro.end > skips.outro.start && time >= skips.outro.start && time < skips.outro.end - 0.5) {
    return { kind: "outro", start: skips.outro.start, end: skips.outro.end };
  }
  return null;
}

const STORAGE_KEY = "birchos_playback_auto";
const DEFAULT_PREFS: PlaybackAutoPrefs = {
  autoSkipIntro: false,
  autoSkipOutro: false,
  autoNextEpisode: false,
  autoReFullscreen: false,
};

export function getPlaybackAutoPrefs(): PlaybackAutoPrefs {
  if (typeof window === "undefined") return { ...DEFAULT_PREFS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw) as Partial<PlaybackAutoPrefs>;
    return {
      autoSkipIntro: Boolean(parsed.autoSkipIntro),
      autoSkipOutro: Boolean(parsed.autoSkipOutro),
      autoNextEpisode: Boolean(parsed.autoNextEpisode),
      autoReFullscreen: Boolean(parsed.autoReFullscreen),
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function setPlaybackAutoPrefs(patch: Partial<PlaybackAutoPrefs>): PlaybackAutoPrefs {
  const next = { ...getPlaybackAutoPrefs(), ...patch };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch { /* ignore */ }
  window.dispatchEvent(new Event("birchos-playback-settings"));
  return next;
}

const INTRO_RE = /\bskip\s*(intro|opening|op|recap)\b/i;
const OUTRO_RE = /\bskip\s*(outro|ending|ed|credits)\b/i;

export function matchSkipButton(label: string): "intro" | "outro" | null {
  const text = label.trim();
  if (!text || text.length > 48) return null;
  if (INTRO_RE.test(text)) return "intro";
  if (OUTRO_RE.test(text)) return "outro";
  return null;
}

const clickedAt = new WeakMap<Element, number>();

function isElementHidden(el: HTMLElement, win: Window | null): boolean {
  let cur: HTMLElement | null = el;
  for (let i = 0; i < 6 && cur; i++) {
    const inline = cur.style;
    if (inline.display === "none" || inline.visibility === "hidden" || inline.opacity === "0") return true;
    const style = win?.getComputedStyle?.(cur);
    if (style && (style.display === "none" || style.visibility === "hidden" || style.opacity === "0")) return true;
    cur = cur.parentElement;
  }
  return false;
}

function trySkipInRoot(root: Document | ShadowRoot, win: Window | null, prefs: PlaybackAutoPrefs, now: number): "intro" | "outro" | null {
  const candidates = root.querySelectorAll<HTMLElement>(
    '#skip-intro-megaplay, #skip-outro-megaplay, #skip-intro-handle, #skip-outro-handle, button, [role="button"], a, div[class*="skip" i], span[class*="skip" i]',
  );
  for (const el of candidates) {
    const last = clickedAt.get(el) ?? 0;
    if (now - last < 4000) continue;
    const id = el.id.toLowerCase();
    const label = el.textContent || el.getAttribute("aria-label") || el.getAttribute("title") || "";
    const kind = id.includes("skip-intro") ? "intro" : id.includes("skip-outro") ? "outro" : matchSkipButton(label);
    if (!kind) continue;
    if (kind === "intro" && !prefs.autoSkipIntro) continue;
    if (kind === "outro" && !prefs.autoSkipOutro) continue;
    if (isElementHidden(el, win)) continue;
    const raw = el.getAttribute("data-skip-to") ?? el.getAttribute("data-end") ??
      el.getAttribute("onclick")?.match(/(?:\.seek\(|currentTime\s*=\s*)(\d+(?:\.\d+)?)/)?.[1];
    const target = raw == null ? NaN : Number(raw);
    if (!Number.isFinite(target) || target < 0) continue;
    const jw = (win as MaybeJwWindow | null)?.jwplayer;
    const player = typeof jw === "function" ? (jw("megaplay-player") ?? jw()) : null;
    const video = root.querySelector<HTMLVideoElement>("video");
    if (player?.seek) player.seek(target);
    else if (video && Number.isFinite(video.duration) && target > video.currentTime && target <= video.duration) video.currentTime = target;
    else continue;
    clickedAt.set(el, now);
    return kind;
  }
  // Check open Shadow DOM roots too.
  for (const el of root.querySelectorAll<HTMLElement>('media-player, media-controller, [data-player], .jwplayer')) {
    if (el.shadowRoot) {
      const hit = trySkipInRoot(el.shadowRoot, win, prefs, now);
      if (hit) return hit;
    }
  }
  return null;
}

export function tryAutoSkipInDocument(doc: Document | null, prefs: PlaybackAutoPrefs, depth = 0): "intro" | "outro" | null {
  if (!doc || depth > 4 || (!prefs.autoSkipIntro && !prefs.autoSkipOutro)) return null;
  const now = Date.now();
  const direct = trySkipInRoot(doc, doc.defaultView, prefs, now);
  if (direct) return direct;
  // Walk nested same-origin iframes (e.g. players wrapped in inner frames).
  for (const frame of Array.from(doc.querySelectorAll("iframe"))) {
    try {
      const hit = tryAutoSkipInDocument(frame.contentDocument, prefs, depth + 1);
      if (hit) return hit;
    } catch { /* cross-origin iframe */ }
  }
  return null;
}

type JwInstance = { seek?: (t: number) => void; getPosition?: () => number };
type MaybeJwWindow = Window & { jwplayer?: (id?: string) => JwInstance | null };

/** Seek the active player iframe to targetSeconds (supports MegaPlay JW Player, same-origin <video>, and postMessage embeds). */
export function seekPlayerFrame(iframe: HTMLIFrameElement | null, targetSeconds: number): boolean {
  if (!iframe || !Number.isFinite(targetSeconds) || targetSeconds < 0) return false;
  const stream = iframe.dataset["stream"] || iframe.src;
  if (stream.startsWith("https://bingeapi.st/")) {
    const targetOrigin = iframe.src.includes("/scramjet/p/") ? location.origin : "https://bingeapi.st";
    iframe.contentWindow?.postMessage({ source: "bingeapi_player_command", command: "seek", value: targetSeconds }, targetOrigin);
    return Boolean(iframe.contentWindow);
  }
  const seekInWindow = (win: Window | null | undefined, depth: number): boolean => {
    if (!win || depth > 4) return false;
    try {
      const jwWin = win as MaybeJwWindow;
      if (typeof jwWin.jwplayer === "function") {
        const player = jwWin.jwplayer("megaplay-player") ?? jwWin.jwplayer();
        if (player && typeof player.seek === "function") {
          player.seek(targetSeconds);
          return true;
        }
      }
      const doc = win.document;
      const video = doc.querySelector("video");
      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = Math.min(targetSeconds, Math.max(0, video.duration - 0.5));
        return true;
      }
      for (const f of Array.from(doc.querySelectorAll("iframe"))) {
        if (seekInWindow(f.contentWindow, depth + 1)) return true;
      }
    } catch { /* cross-origin */ }
    return false;
  };
  if (seekInWindow(iframe.contentWindow, 0)) return true;
  try {
    iframe.contentWindow?.postMessage({ action: "seek", time: targetSeconds }, "*");
    iframe.contentWindow?.postMessage(JSON.stringify({ event: "seek", time: targetSeconds }), "*");
    return true;
  } catch {
    return false;
  }
}

export function computeNextEpisode(
  seasons: Array<{ season_number: number; episode_count?: number }>,
  currentSeason: number,
  currentEpisode: number,
  currentSeasonEpisodeCount?: number,
): { s: number; e: number } | null {
  const seasonInfo = seasons.find(x => x.season_number === currentSeason);
  const total = currentSeasonEpisodeCount && currentSeasonEpisodeCount > 0
    ? currentSeasonEpisodeCount : seasonInfo?.episode_count ?? 0;
  if (total <= 0 || currentEpisode > total) return null;
  if (currentEpisode < total) return { s: currentSeason, e: currentEpisode + 1 };
  const nextSeason = seasons
    .filter(x => x.season_number > currentSeason && (x.episode_count ?? 0) > 0)
    .sort((a, b) => a.season_number - b.season_number)[0];
  if (nextSeason) {
    return { s: nextSeason.season_number, e: 1 };
  }
  return null;
}
export function usePlaybackAutoPrefs() {
  const [prefs, setPrefs] = useState<PlaybackAutoPrefs>(DEFAULT_PREFS);
  useEffect(() => {
    const load = () => setPrefs(getPlaybackAutoPrefs());
    load();
    window.addEventListener("birchos-playback-settings", load);
    window.addEventListener("storage", load);
    return () => { window.removeEventListener("birchos-playback-settings", load); window.removeEventListener("storage", load); };
  }, []);
  return prefs;
}
