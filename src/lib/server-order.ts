export const FIRST_SERVER = "super_barbarian";
export const LAST_SERVER = "royal_champion";

/** Start framextv embeds on Super Barbarian. */
export function withPreferredServer(src: string): string {
  if (!src.startsWith("https://framextv.cc/embed/")) return src;
  const url = new URL(src);
  if (!url.searchParams.has("provider") && !url.searchParams.has("server")) url.searchParams.set("provider", FIRST_SERVER);
  return url.toString();
}

/** Super Barbarian first, Royal Champion last, everything else keeps its order. */
export function orderServers<T>(items: T[]): T[] {
  const id = (item: T) => String(typeof item === "string" ? item : (item as { id?: unknown })?.id ?? "").toLowerCase();
  const rank = (item: T) => id(item).includes(FIRST_SERVER) ? 0 : id(item).includes(LAST_SERVER) ? 2 : 1;
  return items.map((item, index) => ({ item, index })).sort((a, b) => rank(a.item) - rank(b.item) || a.index - b.index).map(x => x.item);
}

/** Build the BingeAPI embed URL for a movie or TV episode. */
export function bingeApiUrl(type: "movie" | "tv", id: string, s?: number, e?: number): string {
  const base = type === "tv" ? `https://bingeapi.st/embed/tv/${id}/${s ?? 1}/${e ?? 1}` : `https://bingeapi.st/embed/movie/${id}`;
  // Birch owns episode navigation and skip preferences; provider countdowns must not race it.
  return `${base}?autoplay=1&autonext=0&episodes=0&next=0&skip=1`;
}
