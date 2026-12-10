import { describe, expect, it } from "vitest";
import { megaPlayDubUrl, resolveEpisodeFromArm } from "@/lib/anime-resolver";

const seasons = [
  { season_number: 1, episode_count: 61 }, { season_number: 2, episode_count: 16 }, { season_number: 3, episode_count: 14 },
  { season_number: 4, episode_count: 39 }, { season_number: 5, episode_count: 13 }, { season_number: 6, episode_count: 52 },
  { season_number: 7, episode_count: 33 }, { season_number: 8, episode_count: 35 }, { season_number: 9, episode_count: 73 },
  { season_number: 10, episode_count: 45 }, { season_number: 11, episode_count: 26 }, { season_number: 12, episode_count: 14 },
  { season_number: 13, episode_count: 101 },
];
const arm = [{ anilist: 21, myanimelist: 21, media: "TV", "themoviedb-season": null }];
const s13 = Array.from({ length: 101 }, (_, i) => ({ episode_number: 422 + i }));

describe("absolutely numbered TMDB seasons (One Piece)", () => {
  it("plays episode 441 on DUB when the season list is known", () => {
    const r = resolveEpisodeFromArm(arm, { mediaType: "tv", seasons, seasonNumber: 13, episodeNumber: 441, seasonEpisodes: s13 });
    expect(megaPlayDubUrl(r)).toBe("https://megaplay.buzz/stream/mal/21/441/dub");
  });
  it("plays episode 441 on DUB before the season list loads", () => {
    const r = resolveEpisodeFromArm(arm, { mediaType: "tv", seasons, seasonNumber: 13, episodeNumber: 441 });
    expect(r?.episode).toBe(441);
  });
  it("keeps season-relative numbering working", () => {
    const r = resolveEpisodeFromArm(arm, { mediaType: "tv", seasons, seasonNumber: 2, episodeNumber: 3 });
    expect(r?.episode).toBe(64);
  });
});
