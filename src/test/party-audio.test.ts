import { expect, it, vi } from "vitest";
import { playPartyVideo } from "@/lib/party-audio";

it("does not mute or retry silently when audible autoplay is blocked", async () => {
  const video = document.createElement("video");
  const play = vi.spyOn(video, "play").mockRejectedValue(new DOMException("Tap required", "NotAllowedError"));
  expect(await playPartyVideo(video)).toBe(false);
  expect(video.muted).toBe(false);
  expect(play).toHaveBeenCalledTimes(1);
});

it("enables sound and restores zero volume when the viewer taps", async () => {
  const video = document.createElement("video");
  video.muted = true;
  video.defaultMuted = true;
  video.volume = 0;
  vi.spyOn(video, "play").mockResolvedValue();
  expect(await playPartyVideo(video, true)).toBe(true);
  expect(video.muted).toBe(false);
  expect(video.defaultMuted).toBe(false);
  expect(video.volume).toBe(1);
});

it("preserves the viewer's volume on normal party synchronization", async () => {
  const video = document.createElement("video");
  video.volume = 0.4;
  vi.spyOn(video, "play").mockResolvedValue();
  expect(await playPartyVideo(video)).toBe(true);
  expect(video.volume).toBe(0.4);
});