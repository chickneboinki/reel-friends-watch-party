import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createPlayerRecovery, isRecoverablePlayerError } from "@/lib/player-recovery";

describe("Error 233404 recovery", () => {
  let recovery: ReturnType<typeof createPlayerRecovery>;
  let reload: ReturnType<typeof vi.fn<() => void>>;
  let exhausted: ReturnType<typeof vi.fn<() => void>>;
  let active = true;
  beforeEach(() => {
    vi.useFakeTimers();
    active = true;
    reload = vi.fn();
    exhausted = vi.fn();
    recovery = createPlayerRecovery({ active: () => active, reload, exhausted, log: vi.fn() });
    recovery.attach(window);
  });
  afterEach(() => {
    recovery.dispose();
    document.body.innerHTML = "";
    delete (window as Window & { jwplayer?: unknown }).jwplayer;
    vi.restoreAllMocks();
    vi.useRealTimers();
  });
  const signal = (source: Window = window) => window.dispatchEvent(new MessageEvent("message", { source, data: { code: 233404 } }));

  it("matches supported playback errors without substring false positives", () => {
    expect(isRecoverablePlayerError({ code: 233404 })).toBe(true);
    expect(isRecoverablePlayerError("Error Code: 233404")).toBe(true);
    expect(isRecoverablePlayerError({ code: 232011 })).toBe(false);
    expect(isRecoverablePlayerError("12334049")).toBe(false);
  });
  it.each([233429, 232429, 232403])("stops automatic reloads for blocked or rate-limited error %s", code => {
    recovery.dispose();
    const blocked = vi.fn();
    recovery = createPlayerRecovery({ active: () => active, reload, exhausted, blocked, log: vi.fn() });
    recovery.attach(window);
    window.dispatchEvent(new MessageEvent("message", { source: window, data: { code } }));
    vi.advanceTimersByTime(60000);
    expect(blocked).toHaveBeenCalledTimes(1);
    expect(reload).not.toHaveBeenCalled();
  });
  it("coalesces signals and stops after three delayed retries", () => {
    for (const [index, delay] of [2000, 5000, 10000].entries()) {
      signal(); signal();
      vi.advanceTimersByTime(delay - 1);
      expect(reload).toHaveBeenCalledTimes(index);
      vi.advanceTimersByTime(1);
      expect(reload).toHaveBeenCalledTimes(index + 1);
      recovery.attach(window);
    }
    signal(); signal();
    vi.advanceTimersByTime(60000);
    expect(exhausted).toHaveBeenCalledTimes(1);
    expect(reload).toHaveBeenCalledTimes(3);
  });
  it("ignores unrelated message sources", () => {
    const frame = document.createElement("iframe");
    document.body.appendChild(frame);
    if (!frame.contentWindow) throw new Error("Missing test frame");
    signal(frame.contentWindow);
    vi.advanceTimersByTime(500);
    expect(reload).not.toHaveBeenCalled();
  });
  it("does not cut off healthy playback for an error from a nested provider", () => {
    const video = document.createElement("video");
    Object.defineProperties(video, { paused: { value: false }, readyState: { value: 3 } });
    document.body.appendChild(video);
    signal();
    vi.advanceTimersByTime(10000);
    expect(reload).not.toHaveBeenCalled();
  });
  it("releases a removed frame so its old error cannot reload the current video", () => {
    const frame = document.createElement("iframe");
    document.body.appendChild(frame);
    const win = frame.contentWindow;
    if (!win) throw new Error("Missing test frame");
    recovery.attach(win);
    frame.remove();
    vi.advanceTimersByTime(1000);
    signal(win);
    vi.advanceTimersByTime(10000);
    expect(reload).not.toHaveBeenCalled();
  });
  it("detects visible DOM errors but not hidden templates", () => {
    const alert = document.createElement("div");
    alert.className = "jw-error-msg";
    alert.textContent = "Error Code: 233404";
    document.body.appendChild(alert);
    vi.advanceTimersByTime(3000);
    expect(reload).not.toHaveBeenCalled();
    vi.spyOn(alert, "getClientRects").mockReturnValue({ length: 1 } as DOMRectList);
    vi.advanceTimersByTime(3000);
    expect(reload).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(30000);
    expect(reload).toHaveBeenCalledTimes(1); // Old documents are not scanned after reload.
  });
  it("listens to JW Player errors and removes the listener on cleanup", () => {
    const on = vi.fn();
    const off = vi.fn();
    Object.assign(window, { jwplayer: () => ({ on, off }) });
    vi.advanceTimersByTime(1000);
    const callback = on.mock.calls[0]?.[1] as ((error: { code: number }) => void) | undefined;
    if (!callback) throw new Error("Missing JW error listener");
    callback({ code: 233404 });
    vi.advanceTimersByTime(2000);
    expect(reload).toHaveBeenCalledTimes(1);
    expect(off).toHaveBeenCalledWith("error", callback);
  });
  it("restores playback position and resumes after a seekable reload", () => {
    const video = document.createElement("video");
    document.body.appendChild(video);
    Object.defineProperty(video, "paused", { configurable: true, value: false });
    video.currentTime = 124;
    video.dispatchEvent(new Event("timeupdate"));
    signal();
    vi.advanceTimersByTime(2000);
    video.currentTime = 0;
    Object.defineProperty(video, "duration", { configurable: true, value: 1200 });
    Object.defineProperty(video, "seekable", { configurable: true, value: { length: 1, start: () => 0, end: () => 1200 } });
    const play = vi.spyOn(video, "play").mockResolvedValue();
    recovery.attach(window);
    vi.advanceTimersByTime(1000); // canplay may precede the iframe load hook.
    expect(video.currentTime).toBe(124);
    expect(play).toHaveBeenCalledTimes(1);
  });
  it("preserves a user-paused stream instead of autoplaying it", () => {
    const video = document.createElement("video");
    document.body.appendChild(video);
    video.currentTime = 42;
    video.dispatchEvent(new Event("pause"));
    signal();
    vi.advanceTimersByTime(2000);
    Object.defineProperty(video, "duration", { value: 600 });
    Object.defineProperty(video, "seekable", { value: { length: 1, start: () => 0, end: () => 600 } });
    const pause = vi.spyOn(video, "pause").mockImplementation(() => {});
    const play = vi.spyOn(video, "play").mockResolvedValue();
    recovery.attach(window);
    video.dispatchEvent(new Event("canplay"));
    expect(video.currentTime).toBe(42);
    expect(pause).toHaveBeenCalledTimes(1);
    expect(play).not.toHaveBeenCalled();
  });
  it("cancels pending retries when unmounted or inactive", () => {
    signal();
    recovery.dispose();
    vi.advanceTimersByTime(10000);
    expect(reload).not.toHaveBeenCalled();
    recovery = createPlayerRecovery({ active: () => active, reload, exhausted, log: vi.fn() });
    recovery.attach(window);
    signal();
    active = false;
    vi.advanceTimersByTime(10000);
    expect(reload).not.toHaveBeenCalled();
  });
});