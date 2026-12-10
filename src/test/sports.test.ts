import { describe, expect, it, vi, afterEach } from "vitest";
import { filterSports, parseSportsFeed, sportsStatus, type SportsEvent } from "@/lib/sports";

const event: SportsEvent = { id: "32691", provider: "ppv", title: "New Orleans Saints at Cincinnati Bengals", category: "American Football", league: "NFL", startsAt: 1795975200000, endsAt: 1795989600000, channel: false, sources: [{ id: "32691", label: "HD | CBS", language: "en", url: "https://taifood-blog.asia/embed/nfl/2026-11-29/no-cin" }] };
const rawEvent = { id: 32691, name: event.title, tag: "NFL", starts_at: 1795975200, ends_at: 1795989600, always_live: 0, iframe: event.sources[0]?.url, source_tag: "HD | CBS", substreams: [{ id: 1032691, iframe: "https://taifood-blog.asia/embed/nfl/2026-11-29/no-cin_540p", source_tag: "SD | CBS" }] };
describe("sports schedule", () => {
  it("converts provider seconds to milliseconds and retains stream alternatives", () => {
    const parsed = parseSportsFeed({ success: true, streams: [{ category: "American Football", streams: [rawEvent] }] });
    expect(parsed[0]).toMatchObject({ id: "32691", startsAt: 1795975200000, endsAt: 1795989600000 });
    expect(parsed[0]?.sources.map(source => source.label)).toEqual(["HD | CBS", "SD | CBS"]);
  });
  it("rejects untrusted embed URLs without dropping valid sibling events", () => {
    const parsed = parseSportsFeed({ success: true, streams: [{ category: "American Football", streams: [{ ...rawEvent, iframe: "https://evil.example/embed/test" }, rawEvent] }] });
    expect(parsed).toHaveLength(1);
    expect(parsed[0]?.sources[0]?.url).toBe("https://taifood-blog.asia/embed/nfl/2026-11-29/no-cin");
  });
  it("excludes the mixed cartoons and news category", () => {
    expect(parseSportsFeed({ success: true, streams: [{ category: "24/7 Streams", streams: [rawEvent] }] })).toEqual([]);
  });
  it("changes from upcoming to live at kickoff and ends at the scheduled end", () => {
    expect(sportsStatus(event, 1795975199999)).toBe("upcoming");
    expect(sportsStatus(event, 1795975200000)).toBe("live");
    expect(sportsStatus(event, 1795989600000)).toBe("ended");
  });
  it("keeps continuous channels separate from live matches", () => {
    const channel = { ...event, id: "18172", channel: true, startsAt: 0, endsAt: 0 };
    expect(filterSports([event, channel], "live", "", "", 1795980000000).map(item => item.id)).toEqual(["32691"]);
    expect(filterSports([event, channel], "channels", "", "", 1795980000000).map(item => item.id)).toEqual(["18172"]);
  });
  it("combines sport and case-insensitive team filters", () => {
    expect(filterSports([event], "live", "American Football", "bEnGaLs", 1795980000000)).toEqual([event]);
    expect(filterSports([event], "live", "Basketball", "bengals", 1795980000000)).toEqual([]);
  });
});

describe("sports provider requests", () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); vi.resetModules(); });
  it("caches the feed for a minute and coalesces concurrent requests", async () => {
    vi.useFakeTimers(); vi.setSystemTime(1795980000000);
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true, streams: [{ category: "American Football", streams: [rawEvent] }] }) });
    vi.stubGlobal("fetch", fetch);
    const { fetchSportsFeed } = await import("@/lib/sports.server");
    const [first, second] = await Promise.all([fetchSportsFeed(), fetchSportsFeed()]);
    expect(first.events[0]?.id).toBe("32691"); expect(second).toEqual(first);
    await fetchSportsFeed(); expect(fetch).toHaveBeenCalledTimes(2);
    vi.setSystemTime(1795980060001); await fetchSportsFeed(); expect(fetch).toHaveBeenCalledTimes(4);
  });
  it("returns a recoverable error rather than fabricated matches on provider failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const { fetchSportsFeed } = await import("@/lib/sports.server");
    const result = await fetchSportsFeed();
    expect(result.events).toEqual([]); expect(result.error).toBeTruthy();
  });
});