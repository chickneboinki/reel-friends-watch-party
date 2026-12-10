import { describe, expect, it, vi } from "vitest";
import { pickFullscreenTarget, togglePlayerFullscreen } from "@/lib/player-fullscreen";

function attachFrame(withVideo?: boolean) {
  const f = document.createElement("iframe");
  document.body.append(f);
  const doc = f.contentDocument;
  if (!doc) throw new Error("jsdom should expose a same-origin frame document");
  let video: HTMLVideoElement | null = null;
  if (withVideo !== undefined) {
    video = doc.createElement("video");
    Object.defineProperty(video, "paused", { value: !withVideo });
    Object.defineProperty(video, "readyState", { value: withVideo ? 2 : 0 });
    doc.body.append(video);
  }
  return { f, video };
}

describe("player fullscreen", () => {
  it("targets the playing video inside the relay frame", () => {
    const { f, video } = attachFrame(true);
    expect(pickFullscreenTarget(f)).toBe(video);
    f.remove();
  });

  it("falls back to the frame when there is no video", () => {
    const { f } = attachFrame();
    expect(pickFullscreenTarget(f)).toBe(f);
    expect(pickFullscreenTarget(null)).toBe(null);
    f.remove();
  });

  it("reports unsupported when the target cannot go fullscreen", async () => {
    const { f } = attachFrame(true);
    expect(await togglePlayerFullscreen(f)).toBe("unsupported");
    f.remove();
  });

  it("uses one stable episode host request even when clicked twice during entry", async () => {
    const host = document.createElement("div");
    host.setAttribute("data-episode-player", "");
    document.body.append(host);
    const { f } = attachFrame();
    host.append(f);
    let finish: (() => void) | undefined;
    const request = vi.fn(() => new Promise<void>(resolve => { finish = resolve; }));
    Object.defineProperty(host, "requestFullscreen", { value: request });
    const entering = togglePlayerFullscreen(f, true);
    await togglePlayerFullscreen(f, true);
    expect(request).toHaveBeenCalledTimes(1);
    finish?.();
    expect(await entering).toBe("entered");
    host.remove();
  });

  it("resets scroll, prefers webkitEnterFullscreen, and restores scroll on exit", async () => {
    const { f, video } = attachFrame(true);
    if (!video) throw new Error("expected video");
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    document.documentElement.scrollTop = 520;
    Object.defineProperty(window, "scrollY", { value: 520, configurable: true });

    const enter = vi.fn();
    const req = vi.fn();
    Object.defineProperty(video, "webkitEnterFullscreen", { value: enter, configurable: true });
    Object.defineProperty(video, "requestFullscreen", { value: req, configurable: true });

    expect(await togglePlayerFullscreen(f)).toBe("entered");
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
    expect(document.documentElement.scrollTop).toBe(0);
    expect(enter).toHaveBeenCalledTimes(1);
    expect(req).not.toHaveBeenCalled();
    expect(video.classList.contains("player-fs")).toBe(true);
    expect(document.documentElement.classList.contains("player-fs-active")).toBe(true);

    video.dispatchEvent(new Event("webkitendfullscreen"));
    expect(video.classList.contains("player-fs")).toBe(false);
    expect(document.documentElement.classList.contains("player-fs-active")).toBe(false);
    expect(scrollTo).toHaveBeenLastCalledWith(0, 520);
    expect(document.documentElement.scrollTop).toBe(520);

    scrollTo.mockRestore();
    f.remove();
  });
});
