import { expect, it, vi } from "vitest";
import { clampSeek, mediaAdapter, parseSubtitleFile, subtitleAt, PLAYBACK_SPEEDS } from "@/lib/custom-player-media";

it("offers the requested playback speeds from 0.25x through 2.5x", () => {
  expect(PLAYBACK_SPEEDS).toEqual([0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5]);
});
it("clamps seeking to the actual video duration", () => {
  expect(clampSeek(-10, 120)).toBe(0);
  expect(clampSeek(130, 120)).toBe(120);
});
it("parses SRT and applies positive and negative subtitle synchronization", () => {
  const cues = parseSubtitleFile("1\n00:00:01,000 --> 00:00:03,000\n<b>Hello</b>\n\n2\n00:00:04,000 --> 00:00:05,000\nWorld");
  expect(cues).toEqual([{ start: 1, end: 3, text: "Hello" }, { start: 4, end: 5, text: "World" }]);
  expect(subtitleAt(cues, 3.5, 1)).toBe("Hello");
  expect(subtitleAt(cues, 0.5, -1)).toBe("Hello");
  expect(subtitleAt(cues, 3.5, 0)).toBe("");
});
it("parses WebVTT without rendering subtitle HTML", () => {
  expect(parseSubtitleFile("WEBVTT\n\n00:01.000 --> 00:03.000 align:center\n<script>text</script>")).toEqual([{ start: 1, end: 3, text: "text" }]);
});
it("does not invent qualities or languages for a plain video", () => {
  const adapter = mediaAdapter(document.createElement("video"));
  expect(adapter.qualities()).toEqual([]);
  expect(adapter.audio()).toEqual([]);
});
it("switches only reported HLS qualities and audio without replacing the source", () => {
  const video = document.createElement("video");
  const hls = { media: video, levels: [{ height: 720 }, { height: 1080 }], currentLevel: -1, loadLevel: -1, audioTracks: [{ name: "English Dub" }, { name: "Original Japanese" }], audioTrack: 0 };
  Object.assign(video, { hls });
  const adapter = mediaAdapter(video);
  expect(adapter.qualities().map(item => item.label)).toEqual(["Auto", "720p", "1080p"]);
  adapter.setQuality(1);
  expect(hls.currentLevel).toBe(1);
  expect(hls.audioTrack).toBe(0);
  adapter.setAudio(1);
  expect(hls.audioTrack).toBe(1);
});
it("uses JW Player quality and audio only when its container owns the video", () => {
  const video = document.createElement("video"); const container = document.createElement("div"); container.appendChild(video);
  const setCurrentQuality = vi.fn(); const setCurrentAudioTrack = vi.fn();
  Object.assign(window, { jwplayer: () => ({ getContainer: () => container, getQualityLevels: () => [{ label: "1080p" }], setCurrentQuality, getAudioTracks: () => [{ name: "English" }], setCurrentAudioTrack }) });
  const adapter = mediaAdapter(video); adapter.setQuality(0); adapter.setAudio(0);
  expect(setCurrentQuality).toHaveBeenCalledWith(0); expect(setCurrentAudioTrack).toHaveBeenCalledWith(0);
  expect(mediaAdapter(document.createElement("video")).qualities()).toEqual([]);
  Reflect.deleteProperty(window, "jwplayer");
});