import {
  buildChronologicalChain,
  resolveEpisodeFromArm,
  resolveEpisodeFromChain,
  type AniEntry,
  type ArmEntry,
  type ResolvedAnimeEpisode,
  type TmdbEpisodeInput,
  type TmdbSeasonInput,
} from "./anime-resolver";
import { resolveAnimeDub } from "./anime-resolver.functions";

const ARM_URL = "https://arm.haglund.dev/api/v2/themoviedb";
const ANILIST_URL = "https://graphql.anilist.co";

const MEDIA_FIELDS = `
  id idMal format episodes status
  startDate { year month day }
  endDate { year month day }
  title { romaji english native }
  relations {
    edges {
      relationType
      node {
        id idMal type format episodes status
        startDate { year month day }
        endDate { year month day }
        title { romaji english native }
      }
    }
  }
`;

const BY_IDS_QUERY = `query($ids: [Int]) { Page(perPage: 25) { media(id_in: $ids, type: ANIME) { ${MEDIA_FIELDS} } } }`;
const SEARCH_QUERY = `query($search: String, $formats: [MediaFormat]) { Page(perPage: 15) { media(search: $search, type: ANIME, format_in: $formats) { ${MEDIA_FIELDS} } } }`;

export type AnimeShowLookup = {
  chain: AniEntry[];
  armEntries: ArmEntry[];
};

const showCache = new Map<string, { data: AnimeShowLookup; expiresAt: number }>();

async function fetchArm(tmdbId: string): Promise<ArmEntry[]> {
  try {
    const res = await fetch(`${ARM_URL}?id=${encodeURIComponent(tmdbId)}`, {
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json) ? (json as ArmEntry[]) : [];
  } catch {
    return [];
  }
}

async function fetchAniList<T>(query: string, variables: Record<string, unknown>): Promise<T | null> {
  try {
    const res = await fetch(ANILIST_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ query, variables }),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T };
    return json.data ?? null;
  } catch {
    return null;
  }
}

/**
 * Resolve an anime's MAL/AniList season chain once per show directly in the browser:
 * 1) ARM maps TMDB ID -> exact MAL/AniList IDs in ~50ms (instant for single-entry shows like One Piece).
 * 2) Multi-season shows batch-fetch all AniList entries in ONE request for exact cour/episode counts.
 * 3) Falls back to direct browser AniList search, then the server resolver.
 */
export async function fetchAnimeShowLookup(input: {
  tmdbId: string;
  mediaType: "movie" | "tv";
  titles: string[];
  firstAirDate?: string | null;
  seasons?: TmdbSeasonInput[];
  seasonNumber?: number;
  episodeNumber?: number;
  seasonEpisodes?: TmdbEpisodeInput[];
}): Promise<AnimeShowLookup | null> {
  const cacheKey = `${input.mediaType}:${input.tmdbId}`;
  const cached = showCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.data;

  const showStartYear = input.firstAirDate ? Number(input.firstAirDate.slice(0, 4)) || null : null;
  const cleanTitles = Array.from(new Set(input.titles.map(t => t.trim()).filter(Boolean)));
  const armEntries = await fetchArm(input.tmdbId);
  const validArm = armEntries.filter(e => (e.myanimelist || e.anilist) && e["themoviedb-season"] !== 0);

  if (validArm.length > 0) {
    const relevant = input.mediaType === "movie"
      ? validArm.filter(e => !e.media || e.media === "MOVIE")
      : validArm.filter(e => !e.media || ["TV", "TV_SHORT", "ONA", "SPECIAL"].includes(e.media));
    const rows = relevant.length > 0 ? relevant : validArm;

    // Single-entry shows (One Piece, Naruto, movies) need zero extra requests!
    if (input.mediaType === "movie" || rows.length === 1) {
      const result: AnimeShowLookup = { chain: [], armEntries: rows };
      showCache.set(cacheKey, { data: result, expiresAt: Date.now() + 30 * 60_000 });
      return result;
    }

    // Multi-season shows: fetch all AniList entries in ONE batched query for exact episode counts & dates.
    const aniIds = Array.from(new Set(rows.map(r => r.anilist).filter((id): id is number => Boolean(id))));
    if (aniIds.length > 0) {
      const data = await fetchAniList<{ Page?: { media?: AniEntry[] } }>(BY_IDS_QUERY, { ids: aniIds });
      const media = data?.Page?.media ?? [];
      if (media.length > 0) {
        const chain = buildChronologicalChain(media, showStartYear, cleanTitles);
        if (chain.length > 0) {
          const result: AnimeShowLookup = { chain, armEntries: rows };
          showCache.set(cacheKey, { data: result, expiresAt: Date.now() + 30 * 60_000 });
          return result;
        }
      }
    }

    // Even if AniList batch fails, ARM rows still resolve seasons cleanly.
    const result: AnimeShowLookup = { chain: [], armEntries: rows };
    showCache.set(cacheKey, { data: result, expiresAt: Date.now() + 30 * 60_000 });
    return result;
  }

  // Fallback 1: Direct browser AniList search (user's own IP, no shared Worker rate limits).
  const formats = input.mediaType === "movie" ? ["MOVIE", "OVA", "SPECIAL"] : ["TV", "TV_SHORT", "ONA"];
  const collected = new Map<number, AniEntry>();
  for (const q of cleanTitles.slice(0, 2)) {
    const data = await fetchAniList<{ Page?: { media?: AniEntry[] } }>(SEARCH_QUERY, { search: q, formats });
    for (const m of data?.Page?.media ?? []) collected.set(m.id, m);
    if (collected.size > 0) break;
  }
  if (collected.size > 0) {
    const chain = input.mediaType === "movie"
      ? Array.from(collected.values()).slice(0, 1)
      : buildChronologicalChain(Array.from(collected.values()), showStartYear, cleanTitles);
    if (chain.length > 0) {
      const result: AnimeShowLookup = { chain, armEntries: [] };
      showCache.set(cacheKey, { data: result, expiresAt: Date.now() + 30 * 60_000 });
      return result;
    }
  }

  // Fallback 2: Server-side resolver.
  try {
    const serverResolved = await resolveAnimeDub({
      data: {
        tmdbId: input.tmdbId,
        mediaType: input.mediaType,
        titles: cleanTitles,
        firstAirDate: input.firstAirDate ?? null,
        ...(input.seasons ? { seasons: input.seasons } : {}),
        seasonNumber: input.seasonNumber ?? 1,
        episodeNumber: input.episodeNumber ?? 1,
        ...(input.seasonEpisodes ? { seasonEpisodes: input.seasonEpisodes } : {}),
      },
    });
    if (serverResolved) {
      return {
        chain: [],
        armEntries: [{
          anilist: serverResolved.aniId || null,
          myanimelist: serverResolved.malId,
          media: input.mediaType === "movie" ? "MOVIE" : "TV",
          "themoviedb-season": input.seasonNumber ?? 1,
        }],
      };
    }
  } catch { /* ignore */ }

  return null;
}

/** Synchronously resolve a specific episode from cached show lookup data (0ms on episode/audio changes). */
export function resolveShowEpisode(
  lookup: AnimeShowLookup | null | undefined,
  input: {
    mediaType: "movie" | "tv";
    seasons: TmdbSeasonInput[];
    seasonNumber: number;
    episodeNumber: number;
    seasonEpisodes?: TmdbEpisodeInput[];
  },
): ResolvedAnimeEpisode | null {
  if (!lookup) return null;
  if (lookup.chain.length > 0) {
    if (input.mediaType === "movie") {
      const m = lookup.chain[0]!;
      return { aniId: m.id, malId: m.idMal, episode: 1, title: m.title?.english || m.title?.romaji || m.title?.native || "" };
    }
    return resolveEpisodeFromChain(lookup.chain, {
      seasons: input.seasons,
      seasonNumber: input.seasonNumber,
      episodeNumber: input.episodeNumber,
      ...(input.seasonEpisodes ? { seasonEpisodes: input.seasonEpisodes } : {}),
    });
  }
  if (lookup.armEntries.length > 0) {
    return resolveEpisodeFromArm(lookup.armEntries, {
      mediaType: input.mediaType,
      seasons: input.seasons,
      seasonNumber: input.seasonNumber,
      episodeNumber: input.episodeNumber,
      ...(input.seasonEpisodes ? { seasonEpisodes: input.seasonEpisodes } : {}),
    });
  }
  return null;
}