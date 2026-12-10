import { describe, expect, it } from "vitest";
import { upstreamHeaders, relayResponseHeaders, streamRequestHeaders } from "@/lib/relay/headers";

describe("Relay source compatibility", () => {
  it("preserves provider credentials for protected streams", () => {
    const headers = upstreamHeaders([["authorization", "Bearer provider-token"], ["cookie", "source_session=abc"], ["origin", "https://megaplay.buzz"], ["referer", "https://megaplay.buzz/stream/ani/1/1/dub"]], "app-token", "app-key");
    expect(headers.get("authorization")).toBe("Bearer provider-token");
    expect(headers.get("cookie")).toBe("source_session=abc");
    expect(headers.get("origin")).toBe("https://megaplay.buzz");
    expect(headers.get("referer")).toBe("https://megaplay.buzz/stream/ani/1/1/dub");
  });
  it("preserves browser metadata and byte-range requests", () => {
    const headers = upstreamHeaders([["sec-fetch-dest", "video"], ["sec-fetch-site", "same-site"], ["range", "bytes=1024-2047"]], "app-token", "app-key");
    expect(headers.get("sec-fetch-dest")).toBe("video");
    expect(headers.get("sec-fetch-site")).toBe("same-site");
    expect(headers.get("range")).toBe("bytes=1024-2047");
  });
  it("never forwards Birch account credentials or hop-by-hop headers", () => {
    const headers = upstreamHeaders([["authorization", "Bearer app-token"], ["apikey", "app-key"], ["x-custom", "secret=app-token"], ["host", "example.com"], ["connection", "keep-alive"], ["proxy-authorization", "Basic secret"]], "app-token", "app-key");
    for (const name of ["authorization", "apikey", "x-custom", "host", "connection", "proxy-authorization"]) expect(headers.has(name)).toBe(false);
  });
});
describe("Relay referrer fallback", () => {
  it("normalizes MegaPlay CDN referrers while preserving byte ranges", () => {
    const headers = new Headers(streamRequestHeaders([["referer", "https://megaplay.buzz"], ["range", "bytes=0-1023"]], new URL("https://fetch1.nexabloom.top/master.m3u8"), "https://megaplay.buzz"));
    expect(headers.get("referer")).toBe("https://megaplay.buzz/");
    expect(headers.get("origin")).toBe("https://megaplay.buzz");
    expect(headers.get("range")).toBe("bytes=0-1023");
  });
  it("does not replace another nested provider's referrer", () => {
    const headers = new Headers(streamRequestHeaders([["referer", "https://other.example/player"], ["origin", "https://other.example"]], new URL("https://cdn.example/master.m3u8"), "https://megaplay.buzz"));
    expect(headers.get("referer")).toBe("https://other.example/player");
    expect(headers.get("origin")).toBe("https://other.example");
  });
  it("adds the provider origin as referrer when the frame sent none", () => {
    expect(upstreamHeaders([], "app-token", "app-key", new URL("https://megaplay.buzz/stream/ani/21/1/dub")).get("referer")).toBe("https://megaplay.buzz/");
  });
  it("keeps the referrer the page already sent", () => {
    expect(upstreamHeaders([["referer", "https://framextv.cc/embed/550"]], "app-token", "app-key", new URL("https://megaplay.buzz/x")).get("referer")).toBe("https://framextv.cc/embed/550");
  });
});

describe("Safari media response compatibility", () => {
  it("supports response headers without getSetCookie", () => {
    const headers = new Headers({ "set-cookie": "source=abc; Path=/", "content-type": "text/html" });
    Object.defineProperty(headers, "getSetCookie", { value: undefined });
    expect(relayResponseHeaders(headers)).toContainEqual(["set-cookie", "source=abc; Path=/"]);
  });
  it("preserves exact partial-video sizes and byte ranges", () => {
    const headers = new Headers(relayResponseHeaders(new Headers({
      "content-type": "video/mp4", "content-length": "1024",
      "content-range": "bytes 1024-2047/8192", "accept-ranges": "bytes",
    })));
    expect(headers.get("content-length")).toBe("1024");
    expect(headers.get("content-range")).toBe("bytes 1024-2047/8192");
    expect(headers.get("accept-ranges")).toBe("bytes");
    expect(headers.get("content-type")).toBe("video/mp4");
  });
  it("does not forward a compressed size after fetch decodes the body", () => {
    const headers = new Headers(relayResponseHeaders(new Headers({
      "content-encoding": "gzip", "content-length": "300", "content-type": "text/html",
    })));
    expect(headers.has("content-length")).toBe(false);
    expect(headers.has("content-encoding")).toBe(false);
    expect(headers.get("content-type")).toBe("text/html");
  });
  it("retains identity-encoded sizes but removes hop-by-hop framing", () => {
    const headers = new Headers(relayResponseHeaders(new Headers({
      "content-encoding": "identity", "content-length": "2048", "transfer-encoding": "chunked",
    })));
    expect(headers.get("content-length")).toBe("2048");
    expect(headers.has("transfer-encoding")).toBe(false);
  });
});
