/** Inspect only APIs belonging to the currently attached video. */
export type MediaChoice = { index: number; label: string; selected: boolean };
type Quality = { label?: string; height?: number; bitrate?: number };
type Audio = { name?: string; label?: string; lang?: string; language?: string; enabled?: boolean };
type HlsHandle = {
  media: HTMLMediaElement | null;
  levels: Quality[];
  currentLevel: number;
  loadLevel: number;
  audioTracks: Audio[];
  audioTrack: number;
};
type JwHandle = {
  getContainer?: () => HTMLElement;
  getQualityLevels?: () => Quality[];
  getCurrentQuality?: () => number;
  setCurrentQuality?: (index: number) => void;
  getAudioTracks?: () => Audio[];
  getCurrentAudioTrack?: () => number;
  setCurrentAudioTrack?: (index: number) => void;
};
type ExtendedVideo = HTMLVideoElement & { hls?: HlsHandle; audioTracks?: ArrayLike<Audio> };
type PlayerWindow = Window & { hls?: HlsHandle; jwplayer?: () => JwHandle };

export function mediaAdapter(video: HTMLVideoElement) {
  const win = video.ownerDocument.defaultView as PlayerWindow | null;
  const candidate = (video as ExtendedVideo).hls ?? win?.hls;
  const hls = candidate?.media === video ? candidate : null;
  let jw: JwHandle | null = null;
  try {
    const player = win?.jwplayer?.();
    if (player?.getContainer?.().contains(video)) jw = player;
  } catch { /* An uninitialized provider API is not a playback capability. */ }
  const nativeAudio = (video as ExtendedVideo).audioTracks;
  return {
    qualities(): MediaChoice[] {
      if (hls) return [{ index: -1, label: "Auto", selected: hls.loadLevel === -1 }, ...hls.levels.map((level, index) => ({ index, label: level.height ? `${level.height}p` : level.label || `Quality ${index + 1}`, selected: hls.loadLevel !== -1 && hls.currentLevel === index }))];
      if (jw?.setCurrentQuality) return (jw.getQualityLevels?.() ?? []).map((level, index) => ({ index, label: level.label || (level.height ? `${level.height}p` : `Quality ${index + 1}`), selected: jw?.getCurrentQuality?.() === index }));
      return [];
    },
    setQuality(index: number) { if (hls) hls.currentLevel = index; else jw?.setCurrentQuality?.(index); },
    audio(): MediaChoice[] {
      const tracks = hls?.audioTracks ?? (jw?.setCurrentAudioTrack ? jw.getAudioTracks?.() : undefined) ?? (nativeAudio ? Array.from(nativeAudio) : []);
      return tracks.map((track, index) => ({ index, label: track.name || track.label || track.lang || track.language || `Audio ${index + 1}`, selected: hls ? hls.audioTrack === index : jw ? jw.getCurrentAudioTrack?.() === index : Boolean(track.enabled) }));
    },
    setAudio(index: number) {
      if (hls) hls.audioTrack = index;
      else if (jw?.setCurrentAudioTrack) jw.setCurrentAudioTrack(index);
      else if (nativeAudio) Array.from(nativeAudio).forEach((track, i) => { track.enabled = i === index; });
    },
  };
}

export const PLAYBACK_SPEEDS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5] as const;

export function clampSeek(time: number, duration: number): number {
  return Math.max(0, Math.min(time, Number.isFinite(duration) ? duration : time));
}

export type SubtitleCue = { start: number; end: number; text: string };
export function parseSubtitleFile(text: string): SubtitleCue[] {
  const timestamp = (value: string) => {
    const parts = value.replace(",", ".").split(":").map(Number);
    return parts.reduce((total, part) => total * 60 + part, 0);
  };
  return text.replace(/\r/g, "").split(/\n\s*\n/).flatMap(block => {
    const lines = block.split("\n");
    const index = lines.findIndex(line => line.includes("-->"));
    const timing = lines[index]?.match(/([\d:.,]+)\s*-->\s*([\d:.,]+)/);
    if (!timing?.[1] || !timing[2]) return [];
    const start = timestamp(timing[1]); const end = timestamp(timing[2]);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return [];
    return [{ start, end, text: lines.slice(index + 1).join("\n").replace(/<[^>]*>/g, "") }];
  });
}

export function subtitleAt(cues: SubtitleCue[], time: number, delay: number) {
  return cues.filter(cue => cue.start <= time - delay && cue.end > time - delay).map(cue => cue.text).join("\n");
}