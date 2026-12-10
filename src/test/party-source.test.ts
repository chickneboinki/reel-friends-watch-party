import { expect, it, vi } from "vitest";
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
vi.mock("@/lib/profiles", () => ({ getActiveProfile: () => null }));
import { partySrc } from "@/lib/party";
import { isRecoverablePlayerError } from "@/lib/player-recovery";

const party = { media_type: "tv", media_id: "37854", season: 13, episode: 441, audio: "dub", anilist_id: 21 };

it.each(["663558", "615453"])("preserves explicit TMDB movie %s in watch parties", id => {
  expect(partySrc({ ...party, media_type: "movie", media_id: id, audio: "sub" }, 42.9)).toBe(`https://vidlink.pro/movie/${id}?autoplay=true&nextButton=false&t=42`);
});

it("recognizes provider 404 home screens without treating episode 404 as an error", () => {
  expect(isRecoverablePlayerError("404 — Go to home page")).toBe(true);
  expect(isRecoverablePlayerError("Page not found")).toBe(true);
  expect(isRecoverablePlayerError("Episode 404")).toBe(false);
});

it("never guesses a Watch Party Dub episode from a stored AniList ID or falls back to Sub", () => {
  expect(partySrc(party, 0)).toBeNull();
  expect(partySrc(party, 0, "https://megaplay.buzz/stream/mal/21/441/dub")).toBe("https://megaplay.buzz/stream/mal/21/441/dub");
});

it("preserves the movie ID and shared playback time in party sources", () => {
  expect(partySrc({ ...party, media_type: "movie", media_id: "550", audio: "sub" }, 42.9)).toBe("https://framextv.cc/embed/550?autoplay=1&t=42");
});