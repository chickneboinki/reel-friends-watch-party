import { afterEach, describe, expect, it, vi } from "vitest";
import { openProxied } from "@/lib/relay/controller";

vi.mock("@/lib/relay/transport", () => ({ setRelayEmbedOrigin: vi.fn(), AstraRelayTransport: class { async init() {} } }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { getSession: async () => ({ data: { session: null } }) } } }));
afterEach(() => { document.head.querySelectorAll('script[data-relay]').forEach(el => el.remove()); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("relay frame lifecycle", () => {
  it("isolates final document responses, preserves provider history and removes old frames", async () => {
    const responseHook = {};
    const initHook = {};
    const callbacks = new Map<unknown, (event: any, state: any) => void>();
    const go = vi.fn();
    const frame = { go, hooks: { init: { post: initHook }, fetch: { response: responseHook } } };
    const frames = [frame];
    vi.stubGlobal("$scramjet", { Tap: { tap: (hook: unknown, callback: (event: any, state: any) => void) => callbacks.set(hook, callback) } });
    vi.stubGlobal("$scramjetController", { Controller: class {
      frames = frames;
      async wait() {}
      createFrame() { return frame; }
    } });
    Object.defineProperty(navigator, "serviceWorker", { configurable: true, value: { register: async () => ({ active: { state: "activated" } }) } });
    for (const src of ["/scramjet/scramjet.js", "/scramjet/controller.api.js"]) {
      const tag = document.createElement("script");
      tag.dataset["relay"] = src;
      tag.dataset["loaded"] = "true";
      document.head.appendChild(tag);
    }
    const iframe = document.createElement("iframe");
    document.body.appendChild(iframe);
    const provider = "https://megaplay.buzz/stream/ani/1/1/dub";
    const failed = vi.fn();
    const dispose = await openProxied(iframe, provider, () => true, vi.fn(), failed);
    vi.useFakeTimers();
    callbacks.get(responseHook)?.({ parsed: { destination: "iframe", url: new URL("https://advert.example/error") } }, { response: { status: 404, headers: { set: vi.fn() } } });
    await vi.advanceTimersByTimeAsync(2000);
    expect(go).toHaveBeenCalledTimes(1);
    callbacks.get(responseHook)?.({ parsed: { destination: "iframe", url: new URL(provider) } }, { response: { status: 404, headers: { set: vi.fn() } } });
    await vi.advanceTimersByTimeAsync(2000);
    expect(go).toHaveBeenCalledTimes(2);
    expect(go).toHaveBeenLastCalledWith(provider);
    vi.useRealTimers();
    const set = vi.fn();
    callbacks.get(responseHook)?.({ parsed: { destination: "iframe" } }, { response: { headers: { set } } });
    expect(set).toHaveBeenCalledWith("Content-Security-Policy", "sandbox allow-scripts allow-same-origin allow-forms allow-presentation");
    set.mockClear();
    callbacks.get(responseHook)?.({ parsed: { destination: "video" } }, { response: { headers: { set } } });
    expect(set).not.toHaveBeenCalled();
    callbacks.get(responseHook)?.({ request: { method: "POST" }, parsed: { destination: "", url: new URL("https://taifood-blog.asia/fetch") } }, { response: { status: 502, headers: { set } } });
    expect(failed).toHaveBeenCalledTimes(1);
    const win = iframe.contentWindow;
    if (!win || !dispose) throw new Error("Missing player frame");
    const replace = vi.spyOn(win.history, "replaceState").mockImplementation(() => {});
    callbacks.get(initHook)?.({ window: win, client: { url: new URL(provider) } }, {});
    win.history.replaceState({}, "");
    expect(replace).toHaveBeenCalledWith({}, "", provider);
    const oldHistory = win.history;
    const oldReplace = oldHistory.replaceState;
    dispose();
    callbacks.get(responseHook)?.({ request: { method: "POST" }, parsed: { destination: "", url: new URL("https://taifood-blog.asia/fetch") } }, { response: { status: 502, headers: { set } } });
    expect(failed).toHaveBeenCalledTimes(1);
    expect(frames).toHaveLength(0);
    expect(iframe.src).toBe("about:blank");
    replace.mockClear();
    oldReplace.call(oldHistory, {}, "");
    expect(replace).not.toHaveBeenCalled();
    iframe.remove();
  });
});