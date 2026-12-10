import {
  DEFAULT_PREFERENCES,
  PLAYBACK_RATES,
  type PlayerPreferences,
  type SavedPlayback,
  type StreamServer,
  type SubtitleCue,
} from "./types/player";

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const whole = Math.floor(seconds);
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const secs = whole % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(secs).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function parseTimestamp(value: string) {
  const normalized = value.trim().replace(",", ".");
  const parts = normalized.split(":").map(Number);
  if (parts.some((part) => !Number.isFinite(part))) return Number.NaN;
  if (parts.length === 3) {
    const [hours = 0, minutes = 0, seconds = 0] = parts;
    return hours * 3600 + minutes * 60 + seconds;
  }
  if (parts.length === 2) {
    const [minutes = 0, seconds = 0] = parts;
    return minutes * 60 + seconds;
  }
  return Number.NaN;
}

function normalizeSubtitleText(input: string) {
  return input
    .replace(/\r/g, "")
    .replace(/<v\s+[^>]+>/gi, "")
    .replace(/<\/v>/gi, "")
    .replace(/<[^>]+>/g, "")
    .trim();
}

export function parseSubtitles(input: string): SubtitleCue[] {
  const normalized = input
    .replace(/\r/g, "")
    .replace(/^WEBVTT.*$/m, "")
    .trim();
  if (!normalized) return [];
  const blocks = normalized.split(/\n{2,}/);
  const cues: SubtitleCue[] = [];

  for (const block of blocks) {
    const lines = block.split("\n").filter((line) => line.trim().length > 0);
    const timingIndex = lines.findIndex((line) => line.includes("-->"));
    if (timingIndex < 0) continue;
    const timing = lines[timingIndex];
    if (!timing) continue;
    const [rawStart, rawEnd] = timing.split("-->");
    if (!rawStart || !rawEnd) continue;
    const start = parseTimestamp(rawStart);
    const end = parseTimestamp(rawEnd.trim().split(/\s+/)[0] ?? "");
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) continue;
    const text = normalizeSubtitleText(lines.slice(timingIndex + 1).join("\n"));
    if (!text) continue;
    cues.push({
      id:
        lines[timingIndex - 1] && timingIndex > 0
          ? `cue-${cues.length}-${lines[timingIndex - 1]}`
          : `cue-${cues.length}`,
      start,
      end,
      text,
    });
  }

  return cues.sort((a, b) => a.start - b.start);
}

export function activeSubtitleCue(cues: SubtitleCue[], time: number, offset: number) {
  const adjustedTime = time - clamp(offset, -5, 5);
  return cues.find((cue) => adjustedTime >= cue.start && adjustedTime <= cue.end) ?? null;
}

export function nextPlaybackRate(current: number, direction: 1 | -1) {
  const currentIndex = PLAYBACK_RATES.reduce(
    (nearest, rate, index) =>
      Math.abs(rate - current) < Math.abs((PLAYBACK_RATES[nearest] ?? 1) - current) ? index : nearest,
    0,
  );
  return PLAYBACK_RATES[clamp(currentIndex + direction, 0, PLAYBACK_RATES.length - 1)] ?? 1;
}

export function nextServerIndex(
  servers: StreamServer[],
  currentIndex: number,
  attempted: ReadonlySet<string>,
) {
  const ordered = servers
    .map((server, index) => ({ server, index }))
    .sort((a, b) => a.server.priority - b.server.priority);
  return (
    ordered.find(({ server, index }) => index !== currentIndex && !attempted.has(server.id))
      ?.index ?? -1
  );
}

export function defaultSavedPlayback(): SavedPlayback {
  return { ...DEFAULT_PREFERENCES, timestamp: 0, updatedAt: 0 };
}

export function sanitizeSavedPlayback(value: unknown): SavedPlayback {
  if (!value || typeof value !== "object") return defaultSavedPlayback();
  const candidate = value as Partial<SavedPlayback>;
  const subtitleSettings = candidate.subtitleSettings;
  return {
    ...DEFAULT_PREFERENCES,
    volume: clamp(typeof candidate.volume === "number" ? candidate.volume : 0.8, 0, 2),
    muted: Boolean(candidate.muted),
    playbackRate: PLAYBACK_RATES.includes(candidate.playbackRate as (typeof PLAYBACK_RATES)[number])
      ? (candidate.playbackRate as number)
      : 1,
    audioMode: candidate.audioMode === "dub" ? "dub" : "original",
    audioTrackId: typeof candidate.audioTrackId === "string" ? candidate.audioTrackId : null,
    subtitleTrackId:
      typeof candidate.subtitleTrackId === "string" ? candidate.subtitleTrackId : null,
    subtitlesEnabled: Boolean(candidate.subtitlesEnabled),
    subtitleSettings: {
      ...DEFAULT_PREFERENCES.subtitleSettings,
      ...(subtitleSettings ?? {}),
      offset: clamp(subtitleSettings?.offset ?? 0, -5, 5),
      backgroundOpacity: clamp(subtitleSettings?.backgroundOpacity ?? 0.65, 0, 1),
    },
    timestamp: Math.max(0, typeof candidate.timestamp === "number" ? candidate.timestamp : 0),
    updatedAt: typeof candidate.updatedAt === "number" ? candidate.updatedAt : 0,
  };
}

export function readSavedPlayback(storageKey: string): SavedPlayback {
  try {
    const saved = window.localStorage.getItem(`birchos-player:${storageKey}`);
    return saved ? sanitizeSavedPlayback(JSON.parse(saved)) : defaultSavedPlayback();
  } catch {
    return defaultSavedPlayback();
  }
}

export function writeSavedPlayback(
  storageKey: string,
  preferences: PlayerPreferences,
  timestamp: number,
) {
  try {
    const payload: SavedPlayback = { ...preferences, timestamp, updatedAt: Date.now() };
    window.localStorage.setItem(`birchos-player:${storageKey}`, JSON.stringify(payload));
  } catch {
    // Storage may be unavailable in private browsing; playback still works.
  }
}

export function stopsAutomaticRecovery(status: number | undefined) {
  return status === 401 || status === 403 || status === 429;
}
