export type PlayerLogEntry = { at: number; level: "info" | "warn" | "error"; message: string };
const MAX = 200;
let entries: PlayerLogEntry[] = [];
const listeners = new Set<() => void>();
export function playerLog(level: PlayerLogEntry["level"], message: string) {
  entries = [...entries.slice(-(MAX - 1)), { at: Date.now(), level, message }];
  for (const l of listeners) l();
}
export function clearPlayerLog() { entries = []; for (const l of listeners) l(); }
export function getPlayerLog() { return entries; }
export function subscribePlayerLog(l: () => void) { listeners.add(l); return () => { listeners.delete(l); }; }
/** Short, token-free label for a remote URL. */
export function shortUrl(u: URL | string) {
  try { const url = typeof u === "string" ? new URL(u) : u; const p = url.pathname.length > 60 ? `${url.pathname.slice(0, 57)}…` : url.pathname; return `${url.hostname}${p}`; } catch { return String(u).slice(0, 80); }
}
