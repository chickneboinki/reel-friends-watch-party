import { describe, expect, it } from "vitest";
import { PLAYER_PROVIDER_CATALOG, validateDirectMediaUrl } from "@/lib/player-provider-catalog";

describe("independent provider catalog", () => {
  it("contains every researched provider without relying on FrameXTV endpoints", () => {
    expect(PLAYER_PROVIDER_CATALOG).toHaveLength(35);
    expect(new Set(PLAYER_PROVIDER_CATALOG.map(item => item.id)).size).toBe(35);
    for (const item of PLAYER_PROVIDER_CATALOG) {
      if ("origin" in item) expect(new URL(item.origin).hostname).not.toContain("framextv");
    }
  });
  it("keeps unresolved names distinct from executable embed adapters", () => {
    const vidzee = PLAYER_PROVIDER_CATALOG.find(item => item.id === "vidzee");
    expect(vidzee).toEqual({ id: "vidzee", label: "VidZee", alias: "Root Rider I / Super Pekka" });
    expect(PLAYER_PROVIDER_CATALOG.find(item => item.id === "vidlink")).toMatchObject({ origin: "https://vidlink.pro", embed: true });
  });
});

describe("direct media URL validation", () => {
  it("preserves signed HLS query strings", () => {
    expect(validateDirectMediaUrl("https://video.example/master.m3u8?token=a%2Fb&expires=42")).toBe("https://video.example/master.m3u8?token=a%2Fb&expires=42");
  });
  it("accepts HTTPS MP4 and rejects executable URLs, credentials and embed pages", () => {
    expect(validateDirectMediaUrl("https://video.example/movie.mp4")).toBe("https://video.example/movie.mp4");
    for (const value of ["javascript:alert(1)", "http://video.example/movie.mp4", "https://user:password@video.example/movie.mp4", "https://video.example/embed/550"]) expect(validateDirectMediaUrl(value)).toBeNull();
  });
});