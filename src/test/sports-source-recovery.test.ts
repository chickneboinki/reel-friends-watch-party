import { afterEach, describe, expect, it, vi } from "vitest";
import { parseEmbedseFeed, sportsFeedSchema, SPORTS_PROVIDERS } from "@/lib/sports";
import { normalizePreferences } from "@/lib/preferences";

afterEach(() => vi.unstubAllGlobals());
const matches = { matches: [
  { id: "valid", embed_url: "https://embedse.com/m/valid", start: 100, end: 200 },
  { id: "missing", embed_url: null, start: 100, end: 200 },
  { id: "empty", embed_url: "", start: 100, end: 200 },
  { id: "bad", embed_url: "not a URL", start: 100, end: 200 },
] };

describe("sports source recovery", () => {
  it("keeps valid matches and supplies match URLs for absent URLs without throwing", () => {
    const events = parseEmbedseFeed(matches);
    expect(events.map(event => event.id)).toEqual(["es-valid", "es-missing", "es-empty"]);
    expect(events[1]?.sources[0]?.url).toBe("https://embedse.com/m/missing");
    expect(events[2]?.sources[0]?.url).toBe("https://embedse.com/m/empty");
  });
  it("rejects invalid feed URLs without an exception", () => {
    const event = parseEmbedseFeed(matches)[0];
    expect(sportsFeedSchema.safeParse({ events: [{ ...event, sources: [{ id: "bad", label: "bad", language: "en", url: "" }] }], updatedAt: 1, error: null }).success).toBe(false);
  });
  it("removes the unreachable source and resets a saved selection", () => {
    expect(SPORTS_PROVIDERS.map(provider => provider.id)).toEqual(["ppv", "embedse"]);
    expect(normalizePreferences({ sportsSource: "matchora" }).sportsSource).toBe("");
  });
  it("returns EmbedSE matches even when every PPV mirror fails", async () => {
    vi.resetModules();
    const fetch = vi.fn(async (url: string) => url.includes("api.embedse.com")
      ? { ok: true, json: async () => matches }
      : { ok: false, status: 403 });
    vi.stubGlobal("fetch", fetch);
    const { fetchSportsFeed } = await import("@/lib/sports.server");
    const feed = await fetchSportsFeed();
    expect(feed.error).toBeNull();
    expect(feed.events.map(event => event.id)).toEqual(["es-valid", "es-missing", "es-empty"]);
    expect(fetch.mock.calls.some(([url]) => url.includes("matchora"))).toBe(false);
  });
});