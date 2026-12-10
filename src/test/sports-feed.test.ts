import { afterEach, describe, expect, it, vi } from "vitest";
import { recoverSportsFeed, requestSportsFeed, requestSportsSchedule } from "@/lib/sports-feed";
import { type SportsFeed } from "@/lib/sports";

vi.mock("@/lib/preferences", () => ({ readPreferences: vi.fn(() => ({ sportsProxy: "none" })) }));

const failed: SportsFeed = { events: [], updatedAt: 1, error: "unavailable" };
const raw = { success: true, streams: [{ category: "Football", streams: [{ id: 42, name: "Match", starts_at: 100, ends_at: 200, always_live: 0, iframe: "https://taifood-blog.asia/embed/match" }] }] };

afterEach(() => vi.unstubAllGlobals());
describe("sports connection recovery", () => {
  it("loads the public schedule when the server call rejects before returning a feed", async () => {
    vi.stubGlobal("window", {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => raw }));
    const result = await recoverSportsFeed(Promise.reject(new Error("Failed to fetch")));
    expect(result.events[0]?.id).toBe("42");
    expect(result.error).toBeNull();
  });
  it("propagates a rejected server call during SSR without making a public request", async () => {
    vi.stubGlobal("window", undefined);
    const fetch = vi.fn(); vi.stubGlobal("fetch", fetch);
    await expect(recoverSportsFeed(Promise.reject(new Error("offline")))).rejects.toThrow("offline");
    expect(fetch).not.toHaveBeenCalled();
  });
  it("loads validated matches directly when the server feed fails", async () => {
    vi.stubGlobal("window", {});
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => raw });
    vi.stubGlobal("fetch", fetch);
    const result = await recoverSportsFeed(failed);
    expect(result.error).toBeNull();
    expect(result.events[0]?.id).toBe("42");
    expect(fetch).toHaveBeenCalledWith("https://api.ppv.st/api/streams", expect.objectContaining({ credentials: "omit", redirect: "follow" }));
  });
  it("does not request another feed after successful server loading", async () => {
    const fetch = vi.fn(); vi.stubGlobal("fetch", fetch);
    const success = { ...failed, error: null };
    expect(await recoverSportsFeed(success)).toBe(success);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("does not perform browser fallback during server rendering", async () => {
    vi.stubGlobal("window", undefined);
    const fetch = vi.fn(); vi.stubGlobal("fetch", fetch);
    expect(await recoverSportsFeed(failed)).toBe(failed);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("preserves the previous feed if the browser receives a challenge instead of JSON", async () => {
    vi.stubGlobal("window", {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => { throw new SyntaxError("HTML challenge"); } }));
    expect(await recoverSportsFeed(failed)).toBe(failed);
  });
  it("rejects unsuccessful provider responses", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    await expect(requestSportsFeed()).rejects.toThrow("Sports feed returned 403");
  });
  it("loads the shared public endpoint instead of the missing server function", async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => failed });
    vi.stubGlobal("fetch", fetch);
    expect(await requestSportsSchedule()).toEqual(failed);
    expect(fetch).toHaveBeenCalledWith("/api/public/sports-feed", expect.objectContaining({ headers: { Accept: "application/json" } }));
  });
  it("keeps a validated saved schedule across outages without changing its timestamp", async () => {
    const saved = new Map<string, string>();
    vi.stubGlobal("window", { localStorage: {
      getItem: (key: string) => saved.get(key) ?? null,
      setItem: (key: string, value: string) => saved.set(key, value),
    } });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => raw }));
    const success = await recoverSportsFeed(failed);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const recovered = await recoverSportsFeed(Promise.reject(new Error("endpoint offline")));
    expect(recovered.events[0]?.id).toBe("42");
    expect(recovered.updatedAt).toBe(success.updatedAt);
    expect(recovered.error).not.toBeNull();
  });
});