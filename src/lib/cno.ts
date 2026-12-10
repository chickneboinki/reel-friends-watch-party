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

const GATE_KEY = "sky:gate";
const GATE_RE = /^[0-9a-z]{6,8}\.[\w-]{12}\.[\w-]{16}$/;
const gateLeft = (t: string) => (parseInt(t.split(".")[0] ?? "", 36) || 0) - Date.now() / 1000;
export const isValidGate = (t: unknown): t is string => typeof t === "string" && GATE_RE.test(t.trim());

export function readStoredGate(): string {
  try {
    for (const k of [GATE_KEY, "cno:gate"]) {
      const v = localStorage.getItem(k) ?? "";
      if (isValidGate(v) && gateLeft(v) > 60) return v.trim();
    }
  } catch { /* storage unavailable */ }
  return "";
}
export function writeStoredGate(gate: string) {
  try { if (isValidGate(gate)) localStorage.setItem(GATE_KEY, gate.trim()); } catch { /* storage unavailable */ }
}
export function clearStoredGate() {
  try { localStorage.removeItem(GATE_KEY); localStorage.removeItem("cno:gate"); } catch { /* storage unavailable */ }
}

/** Mints a time-limited gate the way beta.cno.to does (pass.js calls window[callback](token)). */
export function mintGate(): Promise<string> {
  return new Promise((resolve, reject) => {
    let attempts = 0;
    const run = () => {
      const cb = `__p${Math.random().toString(36).slice(2, 12)}`;
      const w = window as unknown as Record<string, unknown>;
      const script = document.createElement("script");
      let done = false;
      const finish = (token: string) => {
        if (done) return; done = true;
        window.clearTimeout(timer); delete w[cb]; script.remove();
        if (isValidGate(token)) { writeStoredGate(token); resolve(token.trim()); return; }
        if (++attempts < 3) { window.setTimeout(run, 400 * attempts); return; }
        reject(new Error("Couldn't get a CNO access code automatically. Paste one below."));
      };
      w[cb] = (token: unknown) => finish(typeof token === "string" ? token : "");
      const timer = window.setTimeout(() => finish(""), 8000);
      script.async = true;
      script.onerror = () => finish("");
      const qs = `c=${cb}&_=${Date.now().toString(36)}`;
      if (attempts === 1) {
        // Fallback used by CNO's own client: fetch pass.txt and run it in the page.
        fetch(cnoRelay(`${CNO_ORIGIN}/screen-api/pass.txt?${qs}`), { cache: "no-store" })
          .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
          .then((code) => { Function(code)(); })
          .catch(() => finish(""));
      } else {
        script.src = attempts === 2 ? cnoRelay(`${CNO_ORIGIN}/screen-api/pass.js?${qs}`) : `${CNO_ORIGIN}/screen-api/pass.js?${qs}`;
        document.head.appendChild(script);
      }
    };
    run();
  });
}

/** Provided code → cached code → auto-mint; refreshes quietly when close to expiry. */
export async function ensureGate(preferred?: string): Promise<string> {
  if (isValidGate(preferred) && gateLeft(preferred) > 60) { writeStoredGate(preferred); return preferred.trim(); }
  const cached = readStoredGate();
  if (cached && gateLeft(cached) > 3600) return cached;
  if (cached) { void mintGate().catch(() => {}); return cached; }
  return mintGate();
}

async function cnoSubtitles(path: string, g: string): Promise<SubtitleTrack[]> {
  let langs = ["en"];
  try {
    const r = await fetch(cnoRelay(`${CNO_ORIGIN}/screen-api/subs/list/${path}`));
    if (r.ok) {
      const d: unknown = await r.json();
      const list = Array.isArray(d) ? d.map((x: { lang?: string; code?: string }) => x?.lang || x?.code) : (d as { langs?: unknown })?.langs;
      const clean = Array.isArray(list) ? list.filter((x): x is string => typeof x === "string" && /^[a-z-]{2,8}$/i.test(x)).slice(0, 30) : [];
      if (clean.length) langs = clean;
    }
  } catch { /* keep English */ }
  return langs.map((lang) => ({ id: lang, label: lang.toUpperCase(), language: lang, src: cnoRelay(`${CNO_ORIGIN}/screen/subs/${path}/${lang}.vtt?hi=0&g=${encodeURIComponent(g)}`), format: "vtt" as const }));
}

/** Resolves the CNO master (through the app relay) into quality servers and subtitles. */
export async function resolveCnoStreams(type: "movie" | "tv", id: string, season: number, episode: number, gate: string) {
  const g = await ensureGate(gate);
  const path = cnoMediaPath(type, id, season, episode);
  const masterUrl = `${CNO_ORIGIN}/screen/master/${path}?g=${encodeURIComponent(g)}`;
  const res = await fetch(cnoRelay(masterUrl));
  const text = await res.text();
  if (res.status === 401 || res.status === 403 || res.status === 429) { clearStoredGate(); throw new Error("CNO rejected the access code. Try again or paste a fresh one."); }
  if (!res.ok || text.trim().startsWith("{")) throw new Error("CNO has no stream for this title right now.");
  const variants = parseMasterPlaylist(text).sort((a, b) => (b.bandwidth ?? 0) - (a.bandwidth ?? 0));
  const servers: StreamServer[] = variants.length
    ? variants.map((v, i) => {
        const height = v.resolution?.split("x")[1];
        return { id: `cno-${i}`, name: height ? `CNO ${height}p` : `CNO #${i + 1}`, shortName: height ? `${height}p` : `Q${i + 1}`, url: `${location.origin}${v.uri}`, type: "hls", priority: i + 1 };
      })
    : [{ id: "cno-master", name: "CNO", url: `${location.origin}${cnoRelay(masterUrl)}`, type: "hls", priority: 1 }];
  const subtitles = await cnoSubtitles(path, g);
  return { servers, subtitles, gate: g };
}
