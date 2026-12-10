import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useStreamController } from "@/components/player/useStreamController";
import { nextServerIndex, stopsAutomaticRecovery } from "@/components/player/player-utils";
import type { StreamServer } from "@/components/player/types/player";

const servers: StreamServer[] = [
  { id: "first", name: "First", url: "https://media.example/one.mp4", type: "native", priority: 0 },
  { id: "second", name: "Second", url: "https://media.example/two.mp4", type: "native", priority: 1 },
];
describe("uploaded player integration", () => {
  it.each([401, 403, 429])("stops automatic recovery for HTTP %s", status => {
    expect(stopsAutomaticRecovery(status)).toBe(true);
  });
  it("allows recovery from HTTP 404", () => {
    expect(stopsAutomaticRecovery(404)).toBe(false);
  });
  it("selects only unattempted mirrors", () => {
    expect(nextServerIndex(servers, 0, new Set(["first"]))).toBe(1);
    expect(nextServerIndex(servers, 0, new Set(["first", "second"]))).toBe(-1);
  });
  it("preserves playback time within one second when switching sources", async () => {
    const video = document.createElement("video");
    Object.defineProperty(video, "duration", { configurable: true, value: 300 });
    video.load = vi.fn();
    const videoRef = { current: video };
    const { result, unmount } = renderHook(() => useStreamController({
      videoRef, servers, preferredAudioMode: "original", preferredAudioTrackId: null,
    }));
    act(() => video.dispatchEvent(new Event("loadedmetadata")));
    video.currentTime = 73.25;
    act(() => result.current.selectServer("second"));
    await waitFor(() => expect(result.current.activeServer?.id).toBe("second"));
    video.currentTime = 0;
    act(() => video.dispatchEvent(new Event("loadedmetadata")));
    expect(Math.abs(video.currentTime - 73.25)).toBeLessThanOrEqual(1);
    expect(video.currentTime).toBe(73.25);
    unmount();
  });
});
