import type { StreamServer, SubtitleTrack } from "@/components/player/types/player";

export const CNO_ORIGIN = "https://beta.cno.to";
const ALLOWED = [/^beta\.cno\.to$/, /(^|\.)lumenbox\.top$/, /(^|\.)prismdesk\.top$/];

/** Only CNO and its segment CDNs may pass through the relay. */
export function isCnoHost(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && !u.username && !u.password && ALLOWED.some((r) => r.test(u.hostname));
  } catch { return false; }
}

export const cnoRelay = (url: string) => `/api/cno?u=${encodeURIComponent(url)}`;

export function cnoMediaPath(type: "movie" | "tv", id: string, season = 1, episode = 1) {
  return type === "movie" ? `movie/${id}` : `tv/${id}/${season}/${episode}`;
}

export function parseMasterPlaylist(text: string) {
  const lines = text.split(/\r?\n/);
  const out: { bandwidth?: number | undefined; resolution?: string | undefined; uri: string }[] = [];
  lines.forEach((raw, i) => {
    const line = raw.trim();
    if (!line.startsWith("#EXT-X-STREAM-INF:")) return;
    const next = lines[i + 1]?.trim();
    if (!next || next.startsWith("#")) return;
    out.push({ bandwidth: Number(/BANDWIDTH=(\d+)/i.exec(line)?.[1]) || undefined, resolution: /RESOLUTION=([\dx]+)/i.exec(line)?.[1], uri: next });
  });
  return out;
}

export function readStoredGate(): string {
  try { return localStorage.getItem("cno:gate") ?? ""; } catch { return ""; }
}
export function writeStoredGate(gate: string) {
  try { localStorage.setItem("cno:gate", gate); } catch { /* storage unavailable */ }
}

/** Resolves the CNO master (through the app relay) into quality servers and subtitles. */
export async function resolveCnoStreams(type: "movie" | "tv", id: string, season: number, episode: number, gate: string) {
  const g = gate.trim();
  if (!g) throw new Error("Add a CNO access code to use Custom Player 2.");
  const path = cnoMediaPath(type, id, season, episode);
  const masterUrl = `${CNO_ORIGIN}/screen/master/${path}?g=${encodeURIComponent(g)}`;
  const res = await fetch(cnoRelay(masterUrl));
  const text = await res.text();
  if (res.status === 401 || res.status === 403 || res.status === 429) throw new Error("CNO rejected the access code. Grab a fresh one and try again.");
  if (!res.ok || text.trim().startsWith("{")) throw new Error("CNO has no stream for this title right now.");
  const variants = parseMasterPlaylist(text).sort((a, b) => (b.bandwidth ?? 0) - (a.bandwidth ?? 0));
  const servers: StreamServer[] = variants.length
    ? variants.map((v, i) => {
        const height = v.resolution?.split("x")[1];
        return { id: `cno-${i}`, name: height ? `CNO ${height}p` : `CNO #${i + 1}`, shortName: height ? `${height}p` : `Q${i + 1}`, url: `${location.origin}${v.uri}`, type: "hls", priority: i + 1 };
      })
    : [{ id: "cno-master", name: "CNO", url: `${location.origin}${cnoRelay(masterUrl)}`, type: "hls", priority: 1 }];
  const subtitles: SubtitleTrack[] = [{ id: "en", label: "English", language: "en", src: cnoRelay(`${CNO_ORIGIN}/screen/subs/${path}/en.vtt?hi=0&g=${encodeURIComponent(g)}`), format: "vtt" }];
  return { servers, subtitles };
}
