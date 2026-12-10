import { Blob } from "node:buffer";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AstraRelayTransport } from "@/lib/relay/transport";
import { isSportsConfigurationRequest } from "@/lib/relay/sports-request";
import { publicDns } from "@/lib/relay-security";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { getSession: async () => ({ data: { session: { access_token: "test-token" } } }) } } }));
vi.mock("@/lib/player-log", () => ({ playerLog: vi.fn(), shortUrl: (url: URL) => url.hostname }));
beforeEach(() => { vi.stubGlobal("Blob", Blob); });
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

const url = new URL("https://taifood-blog.asia/fetch");
const bytes = new Uint8Array([10, 3, 110, 102, 108]);
function framed(status: number) {
  const metadata = new TextEncoder().encode(JSON.stringify({ status, statusText: "", headers: [] }));
  const body = new Uint8Array(4 + metadata.length + 2);
  new DataView(body.buffer).setUint32(0, metadata.length);
  body.set(metadata, 4); body.set([10, 0], 4 + metadata.length);
  return new Response(body, { headers: { "x-astra-status": "framed" } });
}

describe("sports configuration recovery", () => {
  it("replays identical binary bytes after a relay 502, then returns the successful configuration", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValueOnce(new Response("Unavailable", { status: 502 })).mockResolvedValueOnce(framed(200));
    vi.stubGlobal("fetch", fetchMock);
    const body = new ReadableStream<Uint8Array>({ start(controller) { controller.enqueue(bytes); controller.close(); } });
    const request = new AstraRelayTransport().request(url, "POST", body, [], undefined);
    await vi.runAllTimersAsync();
    const result = await request;
    expect(result.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    for (const call of fetchMock.mock.calls) {
      const sent = call[1]?.body as Uint8Array;
      const len = new DataView(sent.buffer, sent.byteOffset, sent.byteLength).getUint32(0);
      expect([...sent.subarray(4 + len)]).toEqual([10, 3, 110, 102, 108]);
    }
  });
  it("stops after two retries and returns an observable failure instead of an unhandled promise", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockImplementation(async () => new Response("Unavailable", { status: 502 }));
    vi.stubGlobal("fetch", fetchMock);
    const request = new AstraRelayTransport().request(url, "POST", bytes, [], undefined);
    await vi.runAllTimersAsync();
    expect((await request).status).toBe(502);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
  it("does not replay an unrelated POST", async () => {
    const fetchMock = vi.fn().mockResolvedValue(framed(502));
    vi.stubGlobal("fetch", fetchMock);
    expect((await new AstraRelayTransport().request(new URL("https://taifood-blog.asia/submit"), "POST", bytes, [], undefined)).status).toBe(502);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(isSportsConfigurationRequest(new URL("https://other.example/fetch"), "POST")).toBe(false);
  });
  it("does not retry or mask a signed-out relay response", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("Sign in", { status: 401 }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(new AstraRelayTransport().request(url, "POST", bytes, [], undefined)).rejects.toThrow("401");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

describe("relay DNS recovery", () => {
  it("uses a second resolver on service failure", async () => {
    const fetchMock = vi.fn().mockImplementation(async (input: string) => {
      if (input.startsWith("https://cloudflare-dns.com/")) throw new Error("DNS unavailable");
      return Response.json({ Status: 0, Answer: input.includes("type=AAAA") ? [] : [{ type: 1, data: "81.17.16.196" }] });
    });
    vi.stubGlobal("fetch", fetchMock);
    expect(await publicDns("taifood-blog.asia")).toBe(true);
    expect(fetchMock.mock.calls.some(call => String(call[0]).startsWith("https://dns.google/"))).toBe(true);
  });
  it("rejects private answers without trying to find a more permissive resolver", async () => {
    const fetchMock = vi.fn().mockImplementation(async () => Response.json({ Status: 0, Answer: [{ type: 1, data: "127.0.0.1" }] }));
    vi.stubGlobal("fetch", fetchMock);
    expect(await publicDns("taifood-blog.asia")).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});