import { describe, expect, it } from "vitest";
import {
  buildChronologicalChain,
  megaPlayDubUrl,
  resolveEpisodeFromArm,
  resolveEpisodeFromChain,
  type AniEntry,
} from "@/lib/anime-resolver";

describe("anime-resolver", () => {
  it("resolves multi-season anime (Jujutsu Kaisen S2 E5) to Season 2 MAL ID and episode 5", () => {
    const s3: AniEntry = { id: 172463, idMal: 57658, format: "TV", episodes: 12, startDate: { year: 2026, month: 1, day: 9 }, title: { english: "JUJUTSU KAISEN Season 3" } };
    const s2: AniEntry = {
      id: 145064, idMal: 51009, format: "TV", episodes: 23,
      startDate: { year: 2023, month: 7, day: 6 }, endDate: { year: 2023, month: 12, day: 28 },
      title: { english: "JUJUTSU KAISEN Season 2" },
      relations: { edges: [{ relationType: "SEQUEL", node: s3 }] },
    };
    const s1: AniEntry = {
      id: 113415, idMal: 40748, format: "TV", episodes: 24,
      startDate: { year: 2020, month: 10, day: 3 }, endDate: { year: 2021, month: 3, day: 27 },
      title: { english: "JUJUTSU KAISEN", native: "呪術廻戦" },
      relations: { edges: [{ relationType: "SEQUEL", node: s2 }] },
    };
    const chain = buildChronologicalChain([s2, s1, s3], 2020, ["呪術廻戦", "JUJUTSU KAISEN"]);
    expect(chain.map(x => x.idMal)).toEqual([40748, 51009, 57658]);

    const resolved = resolveEpisodeFromChain(chain, {
      seasons: [
        { season_number: 1, episode_count: 24, air_date: "2020-10-03" },
        { season_number: 2, episode_count: 23, air_date: "2023-07-06" },
      ],
      seasonNumber: 2,
      episodeNumber: 5,
      seasonEpisodes: [{ episode_number: 5, air_date: "2023-08-03" }],
    });
    expect(resolved).toMatchObject({ aniId: 145064, malId: 51009, episode: 5 });
    expect(megaPlayDubUrl(resolved)).toBe("https://megaplay.buzz/stream/mal/51009/5/dub");
  });

  it("resolves split-cour seasons (SPY x FAMILY S1 E15 -> Cour 2 ep 3)", () => {
    const cour2: AniEntry = {
      id: 142838, idMal: 50602, format: "TV", episodes: 13,
      startDate: { year: 2022, month: 10, day: 1 }, endDate: { year: 2022, month: 12, day: 24 },
      title: { english: "SPY x FAMILY Cour 2" },
    };
    const cour1: AniEntry = {
      id: 140960, idMal: 50265, format: "TV", episodes: 12,
      startDate: { year: 2022, month: 4, day: 9 }, endDate: { year: 2022, month: 6, day: 25 },
      title: { english: "SPY x FAMILY" },
      relations: { edges: [{ relationType: "SEQUEL", node: cour2 }] },
    };
    const chain = buildChronologicalChain([cour1, cour2], 2022, ["SPY×FAMILY"]);
    const resolved = resolveEpisodeFromChain(chain, {
      seasons: [{ season_number: 1, episode_count: 25, air_date: "2022-04-09" }],
      seasonNumber: 1,
      episodeNumber: 15,
    });
    expect(resolved).toMatchObject({ aniId: 142838, malId: 50602, episode: 3 });
    expect(megaPlayDubUrl(resolved)).toBe("https://megaplay.buzz/stream/mal/50602/3/dub");
  });

  it("resolves Demon Slayer across Mugen Train TV vs Entertainment District arcs using air date + counts", () => {
    const ed: AniEntry = {
      id: 142329, idMal: 47778, format: "TV", episodes: 11,
      startDate: { year: 2021, month: 12, day: 5 }, endDate: { year: 2022, month: 2, day: 13 },
      title: { english: "Demon Slayer: Entertainment District Arc" },
    };
    const mt: AniEntry = {
      id: 129874, idMal: 49926, format: "TV", episodes: 7,
      startDate: { year: 2021, month: 10, day: 10 }, endDate: { year: 2021, month: 11, day: 28 },
      title: { english: "Demon Slayer: Mugen Train Arc" },
      relations: { edges: [{ relationType: "SEQUEL", node: ed }] },
    };
    const movie: AniEntry = { id: 112151, idMal: 40456, format: "MOVIE", episodes: 1, title: { english: "Mugen Train Movie" } };
    const s1: AniEntry = {
      id: 101922, idMal: 38000, format: "TV", episodes: 26,
      startDate: { year: 2019, month: 4, day: 6 }, endDate: { year: 2019, month: 9, day: 28 },
      title: { english: "Demon Slayer: Kimetsu no Yaiba", native: "鬼滅の刃" },
      relations: { edges: [{ relationType: "SEQUEL", node: movie }, { relationType: "SEQUEL", node: mt }] },
    };
    const chain = buildChronologicalChain([s1, mt, ed], 2019, ["鬼滅の刃"]);
    expect(chain.map(x => x.idMal)).toEqual([38000, 49926, 47778]);

    // TMDB puts Entertainment District as Season 1 ep 36 (26 + 7 + 3).
    const resolved = resolveEpisodeFromChain(chain, {
      seasons: [{ season_number: 1, episode_count: 63, air_date: "2019-04-06" }],
      seasonNumber: 1,
      episodeNumber: 36,
      seasonEpisodes: [{ episode_number: 36, air_date: "2021-12-19" }],
    });
    expect(resolved).toMatchObject({ aniId: 142329, malId: 47778, episode: 3 });
  });

  it("resolves long-running single-entry anime (One Piece S2 E1 -> absolute episode 62)", () => {
    const op: AniEntry = {
      id: 21, idMal: 21, format: "TV", episodes: null,
      startDate: { year: 1999, month: 10, day: 20 },
      title: { english: "ONE PIECE", native: "ONE PIECE" },
    };
    const chain = buildChronologicalChain([op], 1999, ["ONE PIECE"]);
    const resolved = resolveEpisodeFromChain(chain, {
      seasons: [
        { season_number: 1, episode_count: 61, air_date: "1999-10-20" },
        { season_number: 2, episode_count: 16, air_date: "2001-03-21" },
      ],
      seasonNumber: 2,
      episodeNumber: 1,
    });
    expect(resolved).toMatchObject({ aniId: 21, malId: 21, episode: 62 });
    expect(megaPlayDubUrl(resolved)).toBe("https://megaplay.buzz/stream/mal/21/62/dub");
  });

  it("does not jump backwards to a story prequel released after Season 1 (One Piece 1999 vs MONSTERS 2024 ONA)", () => {
    const monsters: AniEntry = {
      id: 167404, idMal: 56055, format: "ONA", episodes: 1,
      startDate: { year: 2024, month: 1, day: 21 },
      title: { english: "MONSTERS: 103 Mercies Dragon Damnation" },
    };
    const op: AniEntry = {
      id: 21, idMal: 21, format: "TV", episodes: null,
      startDate: { year: 1999, month: 10, day: 20 },
      title: { english: "ONE PIECE", native: "ONE PIECE" },
      relations: { edges: [{ relationType: "PREQUEL", node: monsters }] },
    };
    const chain = buildChronologicalChain([op], 1999, ["ワンピース", "One Piece"]);
    expect(chain.map(x => x.idMal)).toEqual([21]);
    const resolved = resolveEpisodeFromChain(chain, {
      seasons: [{ season_number: 1, episode_count: 61, air_date: "1999-10-20" }],
      seasonNumber: 1,
      episodeNumber: 3,
    });
    expect(resolved).toMatchObject({ aniId: 21, malId: 21, episode: 3 });
    expect(megaPlayDubUrl(resolved)).toBe("https://megaplay.buzz/stream/mal/21/3/dub");
  });

  it("resolves One Piece and multi-season shows directly from ARM entries", () => {
    const op = resolveEpisodeFromArm(
      [{ anilist: 21, myanimelist: 21, media: "TV", "themoviedb-season": null }],
      { mediaType: "tv", seasons: [{ season_number: 1, episode_count: 61 }, { season_number: 2, episode_count: 16 }], seasonNumber: 2, episodeNumber: 1 },
    );
    expect(megaPlayDubUrl(op)).toBe("https://megaplay.buzz/stream/mal/21/62/dub");

    const aotS2 = resolveEpisodeFromArm(
      [
        { anilist: 16498, myanimelist: 16498, media: "TV", "themoviedb-season": 1 },
        { anilist: 18397, myanimelist: 18397, media: "OVA", "themoviedb-season": 0 },
        { anilist: 20958, myanimelist: 25777, media: "TV", "themoviedb-season": 2 },
      ],
      { mediaType: "tv", seasons: [{ season_number: 1, episode_count: 25 }, { season_number: 2, episode_count: 12 }], seasonNumber: 2, episodeNumber: 3 },
    );
    expect(megaPlayDubUrl(aotS2)).toBe("https://megaplay.buzz/stream/mal/25777/3/dub");
  });
});