import { createServerFn } from "@tanstack/react-start";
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

const ARM_URL = "https://arm.haglund.dev/api/v2/themoviedb";
const ANILIST_URL = "https://graphql.anilist.co";
const BY_IDS_QUERY = `
query($ids: [Int]) {
  Page(perPage: 25) {
    media(id_in: $ids, type: ANIME) {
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
    }
  }
}`;

const SEARCH_QUERY = `
query($search: String, $formats: [MediaFormat]) {
  Page(perPage: 15) {
    media(search: $search, type: ANIME, format_in: $formats) {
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
    }
  }
}`;

const BY_ID_QUERY = `
query($id: Int) {
  Media(id: $id, type: ANIME) {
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
  }
}`;

const chainCache = new Map<string, { chain: AniEntry[]; expiresAt: number }>();

async function anilist<T>(query: string, variables: Record<string, unknown>): Promise<T | null> {
  try {
    const res = await fetch(ANILIST_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", "User-Agent": "BirchOS-TV/1.0" },
      body: JSON.stringify({ query, variables }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T };
    return json.data ?? null;
  } catch {
    return null;
  }
}

async function fetchServerArm(tmdbId?: string): Promise<ArmEntry[]> {
  if (!tmdbId) return [];
  try {
    const res = await fetch(`${ARM_URL}?id=${encodeURIComponent(tmdbId)}`, {
      headers: { Accept: "application/json", "User-Agent": "BirchOS-TV/1.0" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json) ? (json as ArmEntry[]) : [];
  } catch {
    return [];
  }
}

async function fetchShowChain(titles: string[], showStartYear: number | null, isMovie: boolean): Promise<AniEntry[]> {
  const cleanTitles = Array.from(new Set(titles.map(t => t.trim()).filter(Boolean)));
  if (cleanTitles.length === 0) return [];
  const cacheKey = `${isMovie ? "m" : "tv"}:${showStartYear ?? ""}:${cleanTitles[0]!.toLowerCase()}`;
  const cached = chainCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.chain;

  const formats = isMovie ? ["MOVIE", "OVA", "SPECIAL"] : ["TV", "TV_SHORT", "ONA"];
  const collected = new Map<number, AniEntry>();

  for (const q of cleanTitles.slice(0, 2)) {
    const data = await anilist<{ Page?: { media?: AniEntry[] } }>(SEARCH_QUERY, { search: q, formats });
    for (const m of data?.Page?.media ?? []) {
      collected.set(m.id, m);
    }
    if (collected.size > 0 && isMovie) break;
  }

  if (collected.size === 0) return [];
  if (isMovie) {
    const list = Array.from(collected.values()).sort((a, b) => {
      const da = showStartYear && a.startDate?.year ? Math.abs(a.startDate.year - showStartYear) : 99;
      const db = showStartYear && b.startDate?.year ? Math.abs(b.startDate.year - showStartYear) : 99;
      return da - db;
    });
    chainCache.set(cacheKey, { chain: list.slice(0, 1), expiresAt: Date.now() + 30 * 60_000 });
    return list.slice(0, 1);
  }

  // Follow any SEQUEL / PREQUEL nodes that were not fully expanded in the initial search page.
  let chain = buildChronologicalChain(Array.from(collected.values()), showStartYear, cleanTitles);
  for (let hop = 0; hop < 8 && chain.length > 0; hop++) {
    const tail = chain[chain.length - 1]!;
    if (tail.relations?.edges != null) break;
    const expanded = await anilist<{ Media?: AniEntry }>(BY_ID_QUERY, { id: tail.id });
    if (!expanded?.Media) break;
    collected.set(expanded.Media.id, expanded.Media);
    const nextChain = buildChronologicalChain(Array.from(collected.values()), showStartYear, cleanTitles);
    if (nextChain.length <= chain.length) break;
    chain = nextChain;
  }

  chainCache.set(cacheKey, { chain, expiresAt: Date.now() + 30 * 60_000 });
  return chain;
}

export const resolveAnimeDub = createServerFn({ method: "POST" })
  .inputValidator((d: {
    tmdbId?: string;
    mediaType: "movie" | "tv";
    titles: string[];
    firstAirDate?: string | null;
    seasons?: TmdbSeasonInput[];
    seasonNumber?: number;
    episodeNumber?: number;
    seasonEpisodes?: TmdbEpisodeInput[];
  }) => d)
  .handler(async ({ data }): Promise<ResolvedAnimeEpisode | null> => {
    const showStartYear = data.firstAirDate ? Number(data.firstAirDate.slice(0, 4)) || null : null;
    const armEntries = await fetchServerArm(data.tmdbId);
    const validArm = armEntries.filter(e => (e.myanimelist || e.anilist) && e["themoviedb-season"] !== 0);
    if (validArm.length > 0) {
      const aniIds = Array.from(new Set(validArm.map(r => r.anilist).filter((id): id is number => Boolean(id))));
      if (data.mediaType === "tv" && validArm.length > 1 && aniIds.length > 0) {
        const batch = await anilist<{ Page?: { media?: AniEntry[] } }>(BY_IDS_QUERY, { ids: aniIds });
        const media = batch?.Page?.media ?? [];
        if (media.length > 0) {
          const chain = buildChronologicalChain(media, showStartYear, data.titles);
          if (chain.length > 0) {
            return resolveEpisodeFromChain(chain, {
              seasons: data.seasons ?? [],
              seasonNumber: data.seasonNumber ?? 1,
              episodeNumber: data.episodeNumber ?? 1,
              ...(data.seasonEpisodes ? { seasonEpisodes: data.seasonEpisodes } : {}),
            });
          }
        }
      }
      const direct = resolveEpisodeFromArm(validArm, {
        mediaType: data.mediaType,
        seasons: data.seasons ?? [],
        seasonNumber: data.seasonNumber ?? 1,
        episodeNumber: data.episodeNumber ?? 1,
      });
      if (direct) return direct;
    }
    const chain = await fetchShowChain(data.titles, showStartYear, data.mediaType === "movie");
    if (chain.length === 0) return null;

    if (data.mediaType === "movie") {
      const m = chain[0]!;
      return {
        aniId: m.id,
        malId: m.idMal,
        episode: 1,
        title: m.title?.english || m.title?.romaji || m.title?.native || "",
      };
    }

    return resolveEpisodeFromChain(chain, {
      seasons: data.seasons ?? [],
      seasonNumber: data.seasonNumber ?? 1,
      episodeNumber: data.episodeNumber ?? 1,
      ...(data.seasonEpisodes ? { seasonEpisodes: data.seasonEpisodes } : {}),
    });
  });

export type SkipInterval = { start: number; end: number };
export type SkipTimesResult = { intro: SkipInterval | null; outro: SkipInterval | null };

export const fetchSkipTimes = createServerFn({ method: "GET" })
  .inputValidator((d: {
    tmdbId: string;
    mediaType: "movie" | "tv";
    season?: number;
    episode?: number;
    malId?: number | null;
    aniEpisode?: number | null;
  }) => d)
  .handler(async ({ data }): Promise<SkipTimesResult> => {
    let intro: SkipInterval | null = null;
    let outro: SkipInterval | null = null;

    // 1) AniSkip for anime (very accurate OP / ED timestamps by MAL ID + episode).
    if (data.malId && data.aniEpisode && data.aniEpisode > 0) {
      try {
        const res = await fetch(
          `https://api.aniskip.com/v2/skip-times/${data.malId}/${data.aniEpisode}?types[]=op&types[]=ed&episodeLength=0`,
          { signal: AbortSignal.timeout(6000) },
        );
        if (res.ok) {
          const json = (await res.json()) as {
            found?: boolean;
            results?: Array<{ skipType?: string; interval?: { startTime?: number; endTime?: number } }>;
          };
          if (json.found && Array.isArray(json.results)) {
            for (const item of json.results) {
              const s = Number(item.interval?.startTime);
              const e = Number(item.interval?.endTime);
              if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) continue;
              if (item.skipType === "op" && !intro) intro = { start: s, end: e };
              if (item.skipType === "ed" && !outro) outro = { start: s, end: e };
            }
          }
        }
      } catch { /* fall through to TheIntroDB */ }
    }

    // 2) TheIntroDB for TV shows (and fallback for anime when AniSkip has no entry).
    if ((!intro || !outro) && data.mediaType === "tv" && data.season && data.episode) {
      try {
        const res = await fetch(
          `https://api.theintrodb.org/v2/media?tmdb_id=${encodeURIComponent(data.tmdbId)}&season=${data.season}&episode=${data.episode}`,
          { signal: AbortSignal.timeout(6000) },
        );
        if (res.ok) {
          const json = (await res.json()) as {
            intro?: Array<{ start_ms?: number | null; end_ms?: number | null }>;
            credits?: Array<{ start_ms?: number | null; end_ms?: number | null }>;
          };
          const firstIntro = json.intro?.[0];
          if (!intro && firstIntro?.start_ms != null && firstIntro?.end_ms != null && firstIntro.end_ms > firstIntro.start_ms) {
            intro = { start: firstIntro.start_ms / 1000, end: firstIntro.end_ms / 1000 };
          }
          const firstCredits = json.credits?.[0];
          if (!outro && firstCredits?.start_ms != null && firstCredits?.end_ms != null && firstCredits.end_ms > firstCredits.start_ms) {
            outro = { start: firstCredits.start_ms / 1000, end: firstCredits.end_ms / 1000 };
          }
        }
      } catch { /* ignore */ }
    }

    return { intro, outro };
  });