import { describe, expect, it } from "vitest";
import { frameEndpoint, parseFrameStreams, type FrameProvider } from "@/lib/framextv";
import { customPlayerUrl } from "@/lib/custom-player-sources";

describe("requested FrameXTV provider mappings", () => {
  it.each<[FrameProvider, string]>([
    ["cinejoy", "Super Barbarian XVI"], ["flixer", "Royal Champion I"],
    ["vidzee", "Root Rider I"], ["meowtv", "Giant XI"],
    ["rivestream", "Bowler XVIII"], ["thugtv", "Musketeer I"],
    ["movy", "Miner XIX"], ["vidnest", "Goblin"],
  ])("resolves %s with alias %s", (provider, alias) => {
    const url = new URL(frameEndpoint(provider, "movie", "550"));
    expect(url.origin + url.pathname).toBe("https://api.framextv.tech/api/stream");
    expect(url.searchParams.get("id")).toBe("550");
    expect(url.searchParams.get("type")).toBe("movie");
    expect(url.searchParams.get("provider")).toBe(alias);
  });
  it("preserves TV episode identity", () => {
    const url = new URL(frameEndpoint("flixer", "tv", "1399", 2, 3));
    expect(url.searchParams.get("type")).toBe("tv");
    expect(url.searchParams.get("season")).toBe("2");
    expect(url.searchParams.get("episode")).toBe("3");
  });
  it("accepts reported HLS URLs even when the provider uses a signed proxy path", () => {
    const result = parseFrameStreams({ success: true, sources: [{ url: "https://media.example/proxy?token=signed", type: "hls" }] }, "flixer");
    expect(result.streams[0]?.url).toBe("https://media.example/proxy?token=signed");
    expect(result.streams[0]?.kind).toBe("hls");
  });
  it("returns no native sources on provider errors", () => {
    const result = parseFrameStreams({ success: false, code: "rate_limit", sources: [{ url: "https://media.example/movie.m3u8", type: "hls" }] }, "flixer");
    expect(result.streams).toEqual([]);
    expect(result.error).not.toBeNull();
  });
  it("rejects unsafe direct destinations", () => {
    const result = parseFrameStreams({ sources: [
      { url: "https://127.0.0.1/video.m3u8", type: "hls" },
      { url: "http://media.example/video.m3u8", type: "hls" },
      { url: "https://localhost/video.m3u8", type: "hls" },
    ] }, "flixer");
    expect(result.streams).toEqual([]);
  });
});
describe("requested direct embeds", () => {
  it("uses AutoEmbed's requested origin", () => expect(customPlayerUrl("autoembed", "movie", "550")).toBe("https://player.autoembed.cc/embed/movie/550"));
  it("uses VidLink Pro directly", () => expect(customPlayerUrl("vidlink", "movie", "550")).toBe("https://vidlink.pro/movie/550"));
  it("uses Videasy directly", () => expect(customPlayerUrl("videasy", "movie", "550")).toBe("https://player.videasy.to/movie/550"));
  it("uses BingeAPI directly", () => expect(customPlayerUrl("bingeapi", "movie", "550")).toBe("https://bingeapi.com/embed/movie/550"));
});
