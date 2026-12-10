export const NE_ZHA_TMDB_ID = 615453;

export type WatchProvider = { provider_id: number; provider_name: string };
export type RegionAvailability = Partial<Record<"free" | "ads" | "flatrate" | "rent" | "buy", WatchProvider[]>>;
export type WatchAvailability = { id: number; results: Record<string, RegionAvailability> };

// Title-specific official pages, verified against the 2019 film, not guessed search URLs.
const officialPages: Record<number, string> = {
  73: "https://tubitv.com/movies/703989/ne-zha",
  538: "https://watch.plex.tv/movie/ne-zha-2019",
  344: "https://www.viki.com/movies/40550c-ne-zha",
};

export const watchGroups = [
  ["free", "Free"], ["ads", "Free with ads"], ["flatrate", "Subscription"],
  ["rent", "Rent"], ["buy", "Buy"],
] as const;

export function neZhaProviders(data: WatchAvailability | undefined, region: string) {
  if (data?.id !== NE_ZHA_TMDB_ID) return [];
  const available = data.results[region];
  return watchGroups.flatMap(([kind, label]) => {
    const providers = available?.[kind] ?? [];
    return providers.length ? [{ kind, label, providers }] : [];
  });
}

export function neZhaWatchUrl(region: string, providerId?: number): string {
  return (providerId === undefined ? undefined : officialPages[providerId])
    ?? `https://www.themoviedb.org/movie/${NE_ZHA_TMDB_ID}/watch?locale=${encodeURIComponent(region)}`;
}