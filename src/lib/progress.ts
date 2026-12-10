import { supabase } from "@/integrations/supabase/client";
import { getActiveProfile } from "@/lib/profiles";
import { syncLauncherProgress } from "@/lib/launcher";

export type Progress = { id: string; type: "movie" | "tv"; title: string; poster?: string | undefined; backdrop?: string | undefined; s?: number | undefined; e?: number | undefined; time: number; duration: number; updatedAt: number };
const key = () => `birchos.progress.${getActiveProfile()?.id ?? "guest"}`;

export function readAll(): Progress[] {
  if (typeof localStorage === "undefined") return [];
  try { return (JSON.parse(localStorage.getItem(key()) ?? "[]") as Progress[]).sort((a, b) => b.updatedAt - a.updatedAt); } catch { return []; }
}
export function getProgress(type: string, id: string): Progress | undefined {
  return readAll().find(p => p.type === type && p.id === id);
}
const notify = () => {
  syncLauncherProgress(readAll());
  window.dispatchEvent(new Event("birchos-progress"));
};

export function saveProgress(p: Omit<Progress, "updatedAt">, flush = false) {
  const list = readAll().filter(x => !(x.type === p.type && x.id === p.id));
  const done = p.duration > 0 && p.time / p.duration > 0.95;
  if (!done) list.unshift({ ...p, updatedAt: Date.now() });
  localStorage.setItem(key(), JSON.stringify(list.slice(0, 30)));
  notify();
  void pushProgress(p, done, flush);
}
export function removeProgress(type: string, id: string) {
  localStorage.setItem(key(), JSON.stringify(readAll().filter(x => !(x.type === type && x.id === id))));
  notify();
  const prof = getActiveProfile();
  if (prof) void supabase.from("watch_progress").delete().match({ profile_id: prof.id, media_type: type, media_id: id });
}

let lastPush = 0;
async function pushProgress(p: Omit<Progress, "updatedAt">, done: boolean, flush: boolean) {
  const prof = getActiveProfile();
  if (!prof) return;
  if (done) { await supabase.from("watch_progress").delete().match({ profile_id: prof.id, media_type: p.type, media_id: p.id }); return; }
  if (!flush && Date.now() - lastPush < 10000) return; // throttle cloud writes
  lastPush = Date.now();
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return;
  await supabase.from("watch_progress").upsert({
    profile_id: prof.id, user_id: u.user.id, media_type: p.type, media_id: p.id, title: p.title,
    poster: p.poster ?? null, backdrop: p.backdrop ?? null, season: p.s ?? null, episode: p.e ?? null,
    position: p.time, duration: p.duration, updated_at: new Date().toISOString(),
  });
}

/** Load the active profile's saved progress from the cloud into this device. */
export async function pullProgress() {
  const prof = getActiveProfile();
  if (!prof) return;
  const { data } = await supabase.from("watch_progress").select("*").eq("profile_id", prof.id).order("updated_at", { ascending: false }).limit(30);
  if (getActiveProfile()?.id !== prof.id) return;
  if (!data) return;
  const list: Progress[] = data.map(r => ({ id: r.media_id, type: r.media_type as "movie" | "tv", title: r.title, poster: r.poster ?? undefined, backdrop: r.backdrop ?? undefined, s: r.season ?? undefined, e: r.episode ?? undefined, time: r.position, duration: r.duration, updatedAt: new Date(r.updated_at).getTime() }));
  localStorage.setItem(key(), JSON.stringify(list));
  notify();
}

/** Pull a playback time/duration out of whatever message shape the embedded player posts. */
export function parsePlayerMessage(raw: unknown): { time: number; duration: number } | null {
  let d: any = raw;
  if (typeof d === "string") { try { d = JSON.parse(d); } catch { return null; } }
  if (!d || typeof d !== "object") return null;
  const src = d.data && typeof d.data === "object" ? d.data : d;
  const time = Number(src.currentTime ?? src.time ?? src.position ?? src.progress_seconds);
  const duration = Number(src.duration ?? src.total ?? 0);
  return Number.isFinite(time) && time > 0 ? { time, duration: Number.isFinite(duration) ? duration : 0 } : null;
}
export const fmt = (s: number) => { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`; };
