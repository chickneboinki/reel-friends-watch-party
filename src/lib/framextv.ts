import type { NativeStream } from "@/lib/player-stream-decoder";

export const FRAMEXTV_PROVIDERS = [
  { id: "cinejoy", label: "CineJoy", alias: "Super Barbarian XVI" },
  { id: "flixer", label: "Flixer / FlixHQ", alias: "Royal Champion I" },
  { id: "vidzee", label: "VidZee", alias: "Root Rider I" },
  { id: "meowtv", label: "MeowTV", alias: "Giant XI" },
  { id: "rivestream", label: "Rivestream", alias: "Bowler XVIII" },
  { id: "thugtv", label: "ThugTV", alias: "Musketeer I" },
  { id: "movy", label: "Movy", alias: "Miner XIX" },
  { id: "vidnest", label: "VidNest", alias: "Goblin" },
] as const;
export type FrameProvider = typeof FRAMEXTV_PROVIDERS[number]["id"];
export type ResolvedSubtitle = { id: string; label: string; language: string; src: string; format: "vtt" | "srt" };
export type FrameStreams = { streams: NativeStream[]; subtitles: ResolvedSubtitle[]; error: string | null };

export function frameEndpoint(provider: FrameProvider, type: "movie" | "tv", id: string, season = 1, episode = 1) {
  const entry = FRAMEXTV_PROVIDERS.find(item => item.id === provider);
  if (!entry || !/^\d{1,10}$/.test(id)) throw new Error("Invalid source identity");
  const url = new URL("https://api.framextv.tech/api/stream");
  url.searchParams.set("id", id);
  url.searchParams.set("type", type);
  url.searchParams.set("provider", entry.alias);
  if (type === "tv") {
    url.searchParams.set("season", String(season));
    url.searchParams.set("episode", String(episode));
  }
  return url.href;
}

function record(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function publicUrl(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 16000) return null;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || url.username || url.password || !host.includes(".") || host.endsWith(".localhost") || host.endsWith(".local") || /^[\d.]+$/.test(host) || host.includes(":")) return null;
    return url.href;
  } catch { return null; }
}

export function parseFrameStreams(payload: unknown, provider: FrameProvider): FrameStreams {
  const streams: NativeStream[] = [];
  const subtitles: ResolvedSubtitle[] = [];
  const label = FRAMEXTV_PROVIDERS.find(item => item.id === provider)?.label ?? "Source";
  if (!record(payload) || payload['success'] === false) return { streams, subtitles, error: `${label} has no available direct streams. Opening embed fallback.` };
  const rows = Array.isArray(payload['sources']) ? payload['sources'] : [];
  for (const row of rows.slice(0, 30)) {
    if (!record(row)) continue;
    const url = publicUrl(row['url']);
    if (!url || !(row['type'] === 'hls' || row['type'] === 'mp4' || /\.(m3u8|mp4)(?:\?|$)/i.test(url))) continue;
    streams.push({ name: typeof row['server'] === 'string' ? row['server'].slice(0, 100) : label, url, kind: row['type'] === 'mp4' ? 'mp4' : 'hls', language: typeof row['language'] === 'string' ? row['language'].slice(0, 80) : 'Original audio' });
  }
  const captions = Array.isArray(payload['subtitles']) ? payload['subtitles'] : [];
  for (const row of captions.slice(0, 60)) {
    if (!record(row)) continue;
    const src = publicUrl(row['url']);
    if (!src || (row['format'] !== 'vtt' && row['format'] !== 'srt')) continue;
    subtitles.push({ id: `${provider}-sub-${subtitles.length}`, src, format: row['format'], label: typeof row['label'] === 'string' ? row['label'].slice(0, 100) : 'Subtitles', language: typeof row['lang'] === 'string' ? row['lang'].slice(0, 20) : 'und' });
  }
  return { streams, subtitles, error: streams.length ? null : `${label} has no available direct streams. Opening embed fallback.` };
}
