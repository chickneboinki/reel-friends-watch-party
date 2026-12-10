export type AniDate = { year?: number | null; month?: number | null; day?: number | null };

export type AniRelationEdge = {
  relationType: string;
  node: AniEntry;
};

export type AniEntry = {
  id: number;
  idMal: number | null;
  format: string | null;
  episodes: number | null;
  status?: string | null;
  startDate?: AniDate | null;
  endDate?: AniDate | null;
  title?: { romaji?: string | null; english?: string | null; native?: string | null } | null;
  relations?: { edges?: AniRelationEdge[] | null } | null;
};

export type TmdbSeasonInput = {
  season_number: number;
  episode_count?: number | null;
  air_date?: string | null;
  name?: string | null;
};

export type TmdbEpisodeInput = {
  episode_number: number;
  air_date?: string | null;
};

export type ResolvedAnimeEpisode = {
  aniId: number;
  malId: number | null;
  episode: number;
  title: string;
};

export type ArmEntry = {
  anilist: number | null;
  myanimelist: number | null;
  media: string | null;
  "themoviedb-season"?: number | null;
  "thetvdb-season"?: number | null;
};

const TV_FORMATS = new Set(["TV", "TV_SHORT", "ONA"]);
const NORM = (s: string) => s.toLowerCase().replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9faf]+/g, "");

export function aniDateToMs(d?: AniDate | null): number | null {
  if (!d?.year) return null;
  return Date.UTC(d.year, (d.month ?? 1) - 1, d.day ?? 1);
}

export function isoDateToMs(s?: string | null): number | null {
  if (!s) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s.trim());
  if (!m) return null;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function entryTitle(e: AniEntry): string {
  return e.title?.english || e.title?.romaji || e.title?.native || "";
}

function allTitles(e: AniEntry): string[] {
  return [e.title?.english, e.title?.romaji, e.title?.native].filter((x): x is string => Boolean(x));
}

function formatPriority(format: string | null | undefined): number {
  if (format === "TV") return 0;
  if (format === "TV_SHORT") return 1;
  if (format === "ONA") return 2;
  if (format === "SPECIAL") return 3;
  return 4;
}

/** Pick the best Season 1 root entry from AniList search candidates, then walk SEQUEL edges chronologically. */
export function buildChronologicalChain(
  candidates: AniEntry[],
  showStartYear: number | null,
  searchTitles: string[],
): AniEntry[] {
  const byId = new Map<number, AniEntry>();
  const register = (e: AniEntry) => {
    const existing = byId.get(e.id);
    if (!existing || ((e.relations?.edges?.length ?? 0) > (existing.relations?.edges?.length ?? 0))) {
      byId.set(e.id, e);
    }
    for (const edge of e.relations?.edges ?? []) {
      if (edge.node?.id && !byId.has(edge.node.id)) byId.set(edge.node.id, edge.node);
    }
  };
  for (const c of candidates) register(c);

  const normQueries = searchTitles.map(NORM).filter(Boolean);
  const tvCandidates = Array.from(byId.values()).filter(c => TV_FORMATS.has(c.format ?? ""));
  if (tvCandidates.length === 0) return [];

  const scoreRoot = (c: AniEntry) => {
    let score = 0;
    if (c.format === "TV") score += 40;
    else if (c.format === "TV_SHORT") score += 20;
    else if (c.format === "ONA") score += 10;

    const year = c.startDate?.year ?? null;
    if (showStartYear && year) {
      const diff = Math.abs(year - showStartYear);
      if (diff === 0) score += 60;
      else if (diff === 1) score += 30;
      else score -= Math.min(40, diff * 5);
    }

    const cNorms = allTitles(c).map(NORM);
    if (normQueries.some(q => cNorms.includes(q))) score += 50;
    else if (normQueries.some(q => cNorms.some(t => t.includes(q) || q.includes(t)))) score += 25;

    const hasTvPrequel = (c.relations?.edges ?? []).some(
      e => e.relationType === "PREQUEL" && TV_FORMATS.has(e.node?.format ?? ""),
    );
    if (!hasTvPrequel) score += 35;
    if (c.idMal) score += 5;
    // Prefer earlier start dates on ties.
    const startMs = aniDateToMs(c.startDate) ?? Number.MAX_SAFE_INTEGER;
    return { score, startMs };
  };

  let root = [...tvCandidates].sort((a, b) => {
    const sa = scoreRoot(a);
    const sb = scoreRoot(b);
    return sb.score - sa.score || sa.startMs - sb.startMs;
  })[0]!;

  // Walk PREQUEL edges backwards to true Season 1 if we landed on a later season.
  const backVisited = new Set<number>([root.id]);
  for (let i = 0; i < 12; i++) {
    const cur = byId.get(root.id) ?? root;
    const curMs = aniDateToMs(cur.startDate);
    const prevEdge = (cur.relations?.edges ?? [])
      .filter(e => e.relationType === "PREQUEL" && TV_FORMATS.has(e.node?.format ?? "") && !backVisited.has(e.node.id))
      .sort((a, b) => formatPriority(a.node.format) - formatPriority(b.node.format))[0];
    if (!prevEdge) break;
    const prev = byId.get(prevEdge.node.id) ?? prevEdge.node;
    const prevMs = aniDateToMs(prev.startDate);
    // Never walk to a story prequel released after the current season (e.g. One Piece 1999 -> MONSTERS 2024 ONA).
    if (curMs != null && prevMs != null && prevMs > curMs) break;
    if (cur.format === "TV" && prev.format !== "TV" && showStartYear && cur.startDate?.year === showStartYear) break;
    // Don't jump backwards past showStartYear - 2 (avoids unrelated prequel spinoffs).
    if (showStartYear && prev.startDate?.year && prev.startDate.year < showStartYear - 2) break;
    backVisited.add(prev.id);
    root = prev;
  }

  // Walk SEQUEL edges forward chronologically.
  const chain: AniEntry[] = [root];
  const seen = new Set<number>([root.id]);
  let cursor = root;
  for (let i = 0; i < 20; i++) {
    const cur = byId.get(cursor.id) ?? cursor;
    const edges = (cur.relations?.edges ?? []).filter(e => e.relationType === "SEQUEL" && e.node?.id && !seen.has(e.node.id));
    const tvNext = edges
      .filter(e => TV_FORMATS.has(e.node.format ?? ""))
      .sort((a, b) => formatPriority(a.node.format) - formatPriority(b.node.format) || (aniDateToMs(a.node.startDate) ?? 0) - (aniDateToMs(b.node.startDate) ?? 0))[0];
    if (tvNext) {
      const next = byId.get(tvNext.node.id) ?? tvNext.node;
      seen.add(next.id);
      chain.push(next);
      cursor = next;
      continue;
    }
    // Check if a MOVIE sequel bridges directly to another TV season (e.g. Mugen Train movie).
    const bridgeMovie = edges.find(e => e.node.format === "MOVIE");
    if (bridgeMovie) {
      const mov = byId.get(bridgeMovie.node.id) ?? bridgeMovie.node;
      seen.add(mov.id);
      const afterMov = (mov.relations?.edges ?? [])
        .filter(e => e.relationType === "SEQUEL" && TV_FORMATS.has(e.node?.format ?? "") && !seen.has(e.node.id))
        .sort((a, b) => formatPriority(a.node.format) - formatPriority(b.node.format))[0];
      if (afterMov) {
        const next = byId.get(afterMov.node.id) ?? afterMov.node;
        seen.add(next.id);
        chain.push(next);
        cursor = next;
        continue;
      }
    }
    // Tail special (e.g. Attack on Titan Final Chapters Special 1/2).
    const specialNext = edges.find(e => e.node.format === "SPECIAL");
    if (specialNext) {
      const next = byId.get(specialNext.node.id) ?? specialNext.node;
      seen.add(next.id);
      chain.push(next);
      cursor = next;
      continue;
    }
    break;
  }

  return chain;
}

const DAY_MS = 86_400_000;

/**
 * TMDB numbers some long-running shows (One Piece, Naruto) with absolute episode numbers
 * inside each season (Season 13 holds episodes 422-522). Convert to the episode's
 * position within its season so offsets from earlier seasons are never added twice.
 */
export function toSeasonRelative<T extends { seasons: TmdbSeasonInput[]; seasonNumber: number; episodeNumber: number; seasonEpisodes?: TmdbEpisodeInput[] }>(input: T): T {
  const regular = input.seasons.filter(x => x.season_number > 0).sort((a, b) => a.season_number - b.season_number);
  const list = input.seasonEpisodes?.length ? [...input.seasonEpisodes].sort((a, b) => a.episode_number - b.episode_number) : null;
  const count = regular.find(x => x.season_number === input.seasonNumber)?.episode_count ?? list?.length ?? 0;
  // Already a position inside the season.
  if (count <= 0 || input.episodeNumber <= count) return input;
  const prior = regular.filter(x => x.season_number < input.seasonNumber).reduce((sum, x) => sum + (x.episode_count ?? 0), 0);
  const index = list && list.length >= count ? list.findIndex(x => x.episode_number === input.episodeNumber) : -1;
  if (list && index >= 0) {
    return { ...input, episodeNumber: index + 1, seasonEpisodes: list.map((x, i) => ({ ...x, episode_number: i + 1 })) };
  }
  if (prior > 0 && input.episodeNumber > prior && input.episodeNumber <= prior + count) {
    return {
      ...input,
      episodeNumber: input.episodeNumber - prior,
      ...(list ? { seasonEpisodes: list.map(x => ({ ...x, episode_number: x.episode_number - prior })) } : {}),
    };
  }
  return input;
}

/** Map a TMDB (seasonNumber, episodeNumber) to the exact AniList/MAL entry and local episode number. */
export function resolveEpisodeFromChain(
  chain: AniEntry[],
  input: {
    seasons: TmdbSeasonInput[];
    seasonNumber: number;
    episodeNumber: number;
    seasonEpisodes?: TmdbEpisodeInput[];
  },
): ResolvedAnimeEpisode | null {
  if (chain.length === 0) return null;
  input = toSeasonRelative(input);

  const regularSeasons = input.seasons
    .filter(x => x.season_number > 0)
    .sort((a, b) => a.season_number - b.season_number);

  const priorEpisodes = regularSeasons
    .filter(x => x.season_number < input.seasonNumber)
    .reduce((sum, x) => sum + (x.episode_count ?? 0), 0);
  const absEpisode = Math.max(1, priorEpisodes + input.episodeNumber);

  // Single continuous entry (e.g. One Piece, Naruto, Bleach).
  if (chain.length === 1) {
    const only = chain[0]!;
    return { aniId: only.id, malId: only.idMal, episode: absEpisode, title: entryTitle(only) };
  }

  // 1) Cumulative episode count match across the chronological sequel chain.
  let offset = 0;
  let countMatch: { entry: AniEntry; episode: number; index: number } | null = null;
  for (let i = 0; i < chain.length; i++) {
    const entry = chain[i]!;
    const eps = entry.episodes;
    if (eps == null || absEpisode <= offset + eps) {
      countMatch = { entry, episode: Math.max(1, absEpisode - offset), index: i };
      break;
    }
    offset += eps;
  }
  if (!countMatch) {
    const last = chain[chain.length - 1]!;
    countMatch = { entry: last, episode: Math.max(1, absEpisode - offset + (last.episodes ?? 0)), index: chain.length - 1 };
  }

  // 2) Cross-check with TMDB air date when available to catch TMDB/AniList split mismatches.
  const epAirMs = isoDateToMs(input.seasonEpisodes?.find(x => x.episode_number === input.episodeNumber)?.air_date);
  const seasonAirMs = isoDateToMs(regularSeasons.find(x => x.season_number === input.seasonNumber)?.air_date);

  if (epAirMs != null) {
    const dateMatchedIndex = chain.findIndex((entry, idx) => {
      const start = aniDateToMs(entry.startDate);
      if (start == null) return false;
      const end = aniDateToMs(entry.endDate);
      const nextStart = aniDateToMs(chain[idx + 1]?.startDate);
      if (end != null) return epAirMs >= start - 7 * DAY_MS && epAirMs <= end + 7 * DAY_MS;
      if (nextStart != null) return epAirMs >= start - 7 * DAY_MS && epAirMs < nextStart - 7 * DAY_MS;
      return epAirMs >= start - 7 * DAY_MS;
    });

    if (dateMatchedIndex >= 0 && dateMatchedIndex !== countMatch.index) {
      const matched = chain[dateMatchedIndex]!;
      const matchedStart = aniDateToMs(matched.startDate);
      let epNum = input.episodeNumber;
      if (seasonAirMs != null && matchedStart != null && Math.abs(seasonAirMs - matchedStart) <= 21 * DAY_MS) {
        epNum = input.episodeNumber;
      } else if (input.seasonEpisodes?.length && matchedStart != null) {
        const countSinceStart = input.seasonEpisodes.filter(ep => {
          if (ep.episode_number > input.episodeNumber) return false;
          const ms = isoDateToMs(ep.air_date);
          return ms != null && ms >= matchedStart - 5 * DAY_MS;
        }).length;
        if (countSinceStart > 0) epNum = countSinceStart;
      }
      if (matched.episodes != null && epNum > matched.episodes) epNum = matched.episodes;
      return { aniId: matched.id, malId: matched.idMal, episode: Math.max(1, epNum), title: entryTitle(matched) };
    }
  }

  return {
    aniId: countMatch.entry.id,
    malId: countMatch.entry.idMal,
    episode: countMatch.episode,
    title: entryTitle(countMatch.entry),
  };
}

/** Resolve an episode directly from ARM TMDB-to-MAL/AniList entries when unambiguous. */
export function resolveEpisodeFromArm(
  entries: ArmEntry[],
  input: {
    mediaType: "movie" | "tv";
    seasons: TmdbSeasonInput[];
    seasonNumber: number;
    episodeNumber: number;
    seasonEpisodes?: TmdbEpisodeInput[];
  },
): ResolvedAnimeEpisode | null {
  const valid = entries.filter(e => (e.myanimelist || e.anilist) && e["themoviedb-season"] !== 0);
  if (valid.length === 0) return null;

  if (input.mediaType === "movie") {
    const movie = valid.find(e => e.media === "MOVIE") ?? valid[0]!;
    return { aniId: movie.anilist ?? 0, malId: movie.myanimelist ?? null, episode: 1, title: "" };
  }

  input = toSeasonRelative(input);
  const tvRows = valid.filter(e => !e.media || TV_FORMATS.has(e.media));
  const pool = tvRows.length > 0 ? tvRows : valid;

  const regularSeasons = input.seasons
    .filter(x => x.season_number > 0)
    .sort((a, b) => a.season_number - b.season_number);
  const priorEpisodes = regularSeasons
    .filter(x => x.season_number < input.seasonNumber)
    .reduce((sum, x) => sum + (x.episode_count ?? 0), 0);
  const absEpisode = Math.max(1, priorEpisodes + input.episodeNumber);

  if (pool.length === 1) {
    const only = pool[0]!;
    return { aniId: only.anilist ?? 0, malId: only.myanimelist ?? null, episode: absEpisode, title: "" };
  }

  const seasonMatches = pool.filter(e => e["themoviedb-season"] === input.seasonNumber);
  if (seasonMatches.length === 1) {
    const m = seasonMatches[0]!;
    return { aniId: m.anilist ?? 0, malId: m.myanimelist ?? null, episode: Math.max(1, input.episodeNumber), title: "" };
  }
  if (seasonMatches.length > 1) {
    const first = [...seasonMatches].sort((a, b) => (a.myanimelist ?? a.anilist ?? 0) - (b.myanimelist ?? b.anilist ?? 0))[0]!;
    return { aniId: first.anilist ?? 0, malId: first.myanimelist ?? null, episode: Math.max(1, input.episodeNumber), title: "" };
  }

  const fallback = [...pool].sort((a, b) => (a.myanimelist ?? a.anilist ?? 0) - (b.myanimelist ?? b.anilist ?? 0))[0]!;
  return { aniId: fallback.anilist ?? 0, malId: fallback.myanimelist ?? null, episode: Math.max(1, input.episodeNumber), title: "" };
}

/** Build the MegaPlay DUB stream URL, preferring MyAnimeList ID (much more reliable than AniList ID on MegaPlay). */
export function megaPlayDubUrl(resolved: { aniId?: number | null; malId?: number | null; episode: number } | null | undefined): string | null {
  if (!resolved) return null;
  const ep = Math.max(1, Math.floor(resolved.episode || 1));
  if (resolved.malId) return `https://megaplay.buzz/stream/mal/${resolved.malId}/${ep}/dub`;
  if (resolved.aniId) return `https://megaplay.buzz/stream/ani/${resolved.aniId}/${ep}/dub`;
  return null;
}