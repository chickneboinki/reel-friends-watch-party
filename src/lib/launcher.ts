import type { Progress } from "@/lib/progress";

type WatchBridge = { save(json: string): void; sync?: (json: string) => void };
declare global {
  interface Window { BirchWatch?: WatchBridge }
}

export function isBirchLauncher() {
  return typeof window !== "undefined" && (!!window.BirchWatch || /BirchOSLauncher/.test(navigator.userAgent));
}

/** No account credentials cross the native bridge, only the active profile's media rows. */
export function launcherRows(rows: Progress[], origin: string) {
  return rows.filter(p => p.time > 0 && (p.duration <= 0 || p.time / p.duration <= 0.95)).slice(0, 20).map(p => ({
    title: p.title,
    url: `${origin}/watch/${encodeURIComponent(p.id)}${p.type === "tv" ? `/${p.s ?? 1}/${p.e ?? 1}` : ""}`,
    img: p.poster ? `https://image.tmdb.org/t/p/w342${p.poster}` : "",
    meta: `${p.type === "tv" ? `S${p.s ?? 1} E${p.e ?? 1} · ` : ""}${Math.floor(p.time / 60)}m ${Math.floor(p.time % 60)}s`,
    position: p.time, duration: p.duration, season: p.s ?? null, episode: p.e ?? null,
    source: "birchos-tv", t: p.updatedAt,
  }));
}

export function syncLauncherProgress(rows: Progress[]) {
  if (typeof window === "undefined" || !window.BirchWatch) return;
  try {
    const list = launcherRows(rows, window.location.origin);
    if (window.BirchWatch.sync) window.BirchWatch.sync(JSON.stringify(list));
    // Older APKs accept individual records; send oldest first to preserve recency.
    else for (const row of [...list].reverse()) window.BirchWatch.save(JSON.stringify(row));
  } catch { /* Native storage failures must not interrupt video playback. */ }
}