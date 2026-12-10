import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { NativePlayerVideo } from "@/components/fx/NativePlayerVideo";

const engine = vi.hoisted(() => ({ listeners: new Map<string, (...args: unknown[]) => void>(), stop: vi.fn(), destroy: vi.fn(), attached: null as HTMLVideoElement | null, config: {} as Record<string, unknown> }));
vi.mock("hls.js", () => ({ default: class {
  static Events = { ERROR: "error", MANIFEST_PARSED: "manifest", AUDIO_TRACKS_UPDATED: "audio", LEVEL_SWITCHED: "level" };
  static isSupported() { return true; }
  constructor(config: Record<string, unknown>) { engine.config = config; }
  attachMedia(video: HTMLVideoElement) { engine.attached = video; }
  loadSource() {}
  on(event: string, callback: (...args: unknown[]) => void) { engine.listeners.set(event, callback); }
  stopLoad = engine.stop;
  destroy = engine.destroy;
} }));
beforeEach(() => {
  engine.listeners.clear(); engine.stop.mockClear(); engine.destroy.mockClear(); engine.attached = null;
  vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => undefined);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
  vi.spyOn(HTMLMediaElement.prototype, "canPlayType").mockReturnValue("maybe");
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

for (const status of [403, 429]) {
  it(`stops a ${status} response without automatic retries or source substitution`, async () => {
    const videoRef = { current: null as HTMLVideoElement | null };
    const onError = vi.fn();
    const view = render(<NativePlayerVideo src="https://video.example/master.m3u8" videoRef={videoRef} onError={onError} startAt={0} />);
    await waitFor(() => expect(engine.attached).toBe(videoRef.current));
    expect(engine.attached).not.toBeNull();
    expect(engine.config).toMatchObject({ manifestLoadingMaxRetry: 0, levelLoadingMaxRetry: 0, fragLoadingMaxRetry: 0 });
    const error = engine.listeners.get("error");
    if (!error) throw new Error("Missing HLS error listener");
    error("error", { fatal: false, response: { code: status } });
    error("error", { fatal: true, response: { code: status } });
    expect(engine.stop).toHaveBeenCalledTimes(1);
    expect(onError).toHaveBeenCalledTimes(1);
    view.unmount();
    expect(engine.destroy).toHaveBeenCalledTimes(1);
  });
}