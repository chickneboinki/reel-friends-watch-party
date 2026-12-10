import { describe, expect, it } from "vitest";
import { rewritePlaylist } from "@/lib/relay/hls";
import { signGrant, verifyGrant } from "@/lib/relay/media-grant";

describe("native Safari relay", () => {
  it("routes every playlist entry, key and map through the relay", () => {
    const out = rewritePlaylist('#EXTM3U\n#EXT-X-KEY:METHOD=AES-128,URI="k.key"\n#EXT-X-MAP:URI="/init.mp4"\nseg1.ts\nhttps://cdn.example.com/s2.ts', "https://a.example.com/v/index.m3u8", u => `R(${u})`);
    expect(out.split("\n")).toEqual(['#EXTM3U', '#EXT-X-KEY:METHOD=AES-128,URI="R(https://a.example.com/v/k.key)"', '#EXT-X-MAP:URI="R(https://a.example.com/init.mp4)"', "R(https://a.example.com/v/seg1.ts)", "R(https://cdn.example.com/s2.ts)"]);
  });
  it("accepts a fresh grant and rejects tampered or expired ones", async () => {
    const g = await signGrant("s", "user-1", 0);
    expect(await verifyGrant("s", g, 1000)).toBe(true);
    expect(await verifyGrant("s", g.replace("user-1", "user-2"), 1000)).toBe(false);
    expect(await verifyGrant("s", g, 7 * 3600 * 1000)).toBe(false);
  });
});
