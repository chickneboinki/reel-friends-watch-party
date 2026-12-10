import { useEffect, useRef, useState } from "react";
import { findPlayerVideo } from "@/lib/custom-player-sources";
import { clampSeek, mediaAdapter, type MediaChoice } from "@/lib/custom-player-media";

const EMPTY = { time: 0, duration: 0, paused: true, volume: 1, muted: false, rate: 1, buffered: 0, width: 0, height: 0, dropped: 0, waiting: false };
export function useCustomPlayerMedia(src: string, frameRef: { current: HTMLIFrameElement | null }, mode: string, directRef?: { current: HTMLVideoElement | null }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const releaseRef = useRef<(() => void) | undefined>(undefined);
  const [media, setMedia] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  const [native, setNative] = useState(false);
  const [qualities, setQualities] = useState<MediaChoice[]>([]);
  const [audio, setAudio] = useState<MediaChoice[]>([]);
  const [captions, setCaptions] = useState<MediaChoice[]>([]);
  const preferences = useRef({ volume: 1, rate: 1 });
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("birch-player-device") || "null");
      if (saved && typeof saved === "object" && "volume" in saved && "rate" in saved && typeof saved.volume === "number" && typeof saved.rate === "number") preferences.current = { volume: Math.max(0, Math.min(1, saved.volume)), rate: Math.max(0.25, Math.min(2.5, saved.rate)) };
    } catch { /* Storage can be unavailable in private browsing. */ }
  }, []);
  const save = () => { try { localStorage.setItem("birch-player-device", JSON.stringify(preferences.current)); } catch { /* Playback still works without storage. */ } };

  useEffect(() => {
    setReady(false); setNative(false); setMedia(EMPTY); setQualities([]); setAudio([]); setCaptions([]);
    let release: (() => void) | undefined;
    const scan = () => {
      const video = directRef?.current ?? findPlayerVideo(frameRef.current?.contentWindow ?? null);
      if (video === videoRef.current) return;
      release?.(); release = undefined; videoRef.current = video; setReady(false);
      if (!video) return;
      const adapter = mediaAdapter(video);
      const update = () => {
        let buffered = 0;
        for (let i = 0; i < video.buffered.length; i++) if (video.buffered.start(i) <= video.currentTime && video.buffered.end(i) >= video.currentTime) buffered = video.buffered.end(i) - video.currentTime;
        setMedia({ time: video.currentTime, duration: Number.isFinite(video.duration) ? video.duration : 0, paused: video.paused, volume: video.volume, muted: video.muted, rate: video.playbackRate, buffered, width: video.videoWidth, height: video.videoHeight, dropped: video.getVideoPlaybackQuality?.().droppedVideoFrames ?? 0, waiting: !video.paused && video.readyState < 3 });
        setQualities(adapter.qualities()); setAudio(adapter.audio());
        setCaptions(Array.from(video.textTracks).filter(track => track.kind === "subtitles" || track.kind === "captions").map(track => ({ index: Array.from(video.textTracks).indexOf(track), label: track.label || track.language || "Captions", selected: track.mode !== "disabled" })));
      };
      const events = ["timeupdate", "play", "pause", "volumechange", "ratechange", "loadedmetadata", "ended", "progress", "waiting", "playing", "resize"];
      events.forEach(event => video.addEventListener(event, update));
      ["change", "addtrack", "removetrack"].forEach(event => video.textTracks.addEventListener(event, update));
      const previousControls = video.controls;
      const previousModes = Array.from(video.textTracks).map(track => track.mode);
      const style = video.ownerDocument.createElement("style");
      style.textContent = ".jw-controlbar,.jw-display,.vjs-control-bar,.vjs-big-play-button,.plyr__controls,.plyr__control--overlaid{display:none!important}";
      let replaced = false;
      const takeControl = () => {
        if (replaced || (!directRef && (video.paused || video.currentTime <= 0)) || videoRef.current !== video) return;
        replaced = true; video.controls = false; video.ownerDocument.head.appendChild(style);
        video.volume = preferences.current.volume; video.playbackRate = preferences.current.rate; video.preservesPitch = true;
        Array.from(video.textTracks).forEach(track => { if ((track.kind === "subtitles" || track.kind === "captions") && track.mode === "showing") track.mode = "hidden"; });
        setReady(true); update();
      };
      video.addEventListener("playing", takeControl); video.addEventListener("timeupdate", takeControl);
      takeControl(); update();
      release = () => {
        events.forEach(event => video.removeEventListener(event, update));
        ["change", "addtrack", "removetrack"].forEach(event => video.textTracks.removeEventListener(event, update));
        video.removeEventListener("playing", takeControl); video.removeEventListener("timeupdate", takeControl);
        video.controls = previousControls; style.remove();
        Array.from(video.textTracks).forEach((track, index) => { const previous = previousModes[index]; if (previous) track.mode = previous; });
      };
      releaseRef.current = release;
    };
    const timer = setInterval(scan, directRef ? 100 : 750); scan();
    return () => { clearInterval(timer); release?.(); releaseRef.current = undefined; videoRef.current = null; };
  }, [src, frameRef, mode, directRef]);

  const refresh = () => videoRef.current?.dispatchEvent(new Event("timeupdate"));
  return {
    videoRef, media, ready, native, qualities, audio, captions,
    nativeControls: () => { releaseRef.current?.(); setNative(true); },
    seek: (time: number) => { const video = videoRef.current; if (video) { video.currentTime = clampSeek(time, video.duration); refresh(); } },
    volume: (volume: number) => { const video = videoRef.current; if (video) { video.volume = Math.max(0, Math.min(1, volume)); video.muted = false; preferences.current.volume = video.volume; save(); refresh(); } },
    speed: (rate: number) => { const video = videoRef.current; if (video) { video.playbackRate = rate; video.preservesPitch = true; preferences.current.rate = rate; save(); refresh(); } },
    quality: (index: number) => { const video = videoRef.current; if (video) { mediaAdapter(video).setQuality(index); refresh(); } },
    language: (index: number) => { const video = videoRef.current; if (video) { mediaAdapter(video).setAudio(index); refresh(); } },
    caption: (index: number | null) => { const video = videoRef.current; if (video) { Array.from(video.textTracks).forEach((track, position) => { if (track.kind === "subtitles" || track.kind === "captions") track.mode = position === index ? "hidden" : "disabled"; }); refresh(); } },
  };
}