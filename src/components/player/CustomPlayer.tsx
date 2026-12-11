import { NativePlayerVideo } from "@/components/fx/NativePlayerVideo";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  Clock3,
  LoaderCircle,
  Play,
  RotateCcw,
  Sun,
  Volume2,
  WifiOff,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type Hls from "hls.js";

import { PictureControls } from "@/components/fx/PictureControls";
import { LANGUAGES, languageMatches, readPreferences, savePreferences, usePreferences } from "@/lib/preferences";
import { cn } from "@/lib/utils";
import { PlayerControls } from "./PlayerControls";
import { StreamRecoveryDialog } from "./StreamRecoveryDialog";
import { SubtitleRenderer } from "./SubtitleRenderer";
import {
  clamp,
  nextPlaybackRate,
  parseSubtitles,
  readSavedPlayback,
  writeSavedPlayback,
} from "./player-utils";
import { useStreamController } from "./useStreamController";
import {
  DEFAULT_PREFERENCES,
  type ControlPanel,
  type CustomPlayerProps,
  type PlayerPreferences,
  type SubtitleCue,
  type SubtitleSettings,
} from "./types/player";

type GestureFeedback = {
  type: "volume" | "brightness" | "seek";
  value: string;
  side: "left" | "right";
} | null;

export function CustomPlayer({
  title,
  servers,
  subtitles = [],
  poster,
  storageKey = "default",
  autoPlay = false,
  startAt = 0,
  maxRetries = 1,
  retryDelayMs = 900,
  stallTimeoutMs = 12000,
  headerHook,
  theaterMode: controlledTheaterMode,
  onTheaterModeChange,
  onPlaybackError,
  onProgress,
  overlay,
  settingsContent,
}: CustomPlayerProps) {
  const appPrefs = usePreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const previewHlsRef = useRef<Hls | null>(null);
  const previewPendingRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const timestampRef = useRef(0);
  const initialResumeApplied = useRef(false);
  const lastSavedSecondRef = useRef(0);
  const lastActivityRef = useRef(0);
  const gestureRef = useRef<{
    pointerId: number;
    x: number;
    y: number;
    startedAt: number;
    mode: "volume" | "brightness" | null;
    initialValue: number;
  } | null>(null);
  const lastTapRef = useRef<{ at: number; side: "left" | "right" }>({ at: 0, side: "left" });
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [preferences, setPreferences] = useState<PlayerPreferences>(DEFAULT_PREFERENCES);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [resumeTimestamp, setResumeTimestamp] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [boostEnabled, setBoostEnabled] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [internalTheater, setInternalTheater] = useState(false);
  const [pipAvailable, setPipAvailable] = useState(false);
  const [brightness, setBrightness] = useState(1);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [activityNonce, setActivityNonce] = useState(0);
  const [panel, setPanel] = useState<ControlPanel>(null);
  const [previewTime, setPreviewTime] = useState<number | null>(null);
  const [previewReady, setPreviewReady] = useState(false);
  const [subtitleCues, setSubtitleCues] = useState<Record<string, SubtitleCue[]>>({});
  const [subtitleError, setSubtitleError] = useState<string | null>(null);
  const [gestureFeedback, setGestureFeedback] = useState<GestureFeedback>(null);
  const theaterMode = controlledTheaterMode ?? internalTheater;

  const stream = useStreamController({
    videoRef,
    servers,
    preferredAudioMode: preferences.audioMode,
    preferredAudioTrackId: preferences.audioTrackId,
    preferredAudioLanguage: appPrefs.audioLanguage,
    maxRetries,
    retryDelayMs,
    stallTimeoutMs,
    ...(headerHook ? { headerHook } : {}),
    ...(onPlaybackError ? { onFatalError: onPlaybackError } : {}),
  });

  const isEmbed = stream.activeServer?.type === "iframe";

  useEffect(() => {
    const saved = readSavedPlayback(storageKey);
    setPreferences({
      volume: saved.volume,
      muted: saved.muted,
      playbackRate: saved.playbackRate,
      audioMode: saved.audioMode,
      audioTrackId: saved.audioTrackId,
      subtitleTrackId: saved.subtitleTrackId,
      subtitlesEnabled: saved.subtitlesEnabled,
      subtitleSettings: saved.subtitleSettings,
    });
    setBoostEnabled(saved.volume > 1);
    setResumeTimestamp(startAt > 0 ? 0 : saved.timestamp > 10 ? saved.timestamp : 0);
    setPreferencesLoaded(true);
  }, [startAt, storageKey]);

  useEffect(() => {
    if (!preferencesLoaded) return;
    const track = subtitles.find(item => languageMatches(item.language, appPrefs.subtitleLanguage));
    setPreferences(current => ({ ...current, subtitlesEnabled: appPrefs.subtitlesEnabled && Boolean(track), subtitleTrackId: track?.id ?? null, subtitleSettings: appPrefs.subtitleSettings }));
  }, [preferencesLoaded, subtitles, appPrefs.subtitlesEnabled, appPrefs.subtitleLanguage, appPrefs.subtitleSettings]);

  useEffect(() => {
    if (!preferencesLoaded || appPrefs.audioLanguage === "original") return;
    const track = stream.audioTracks.find(item => item.id === stream.currentAudioTrack && languageMatches(item.language, appPrefs.audioLanguage)) ?? stream.audioTracks.find(item => languageMatches(item.language, appPrefs.audioLanguage));
    if (track && track.id !== stream.currentAudioTrack) {
      stream.setAudioTrack(track.id);
      setPreferences(current => ({ ...current, audioTrackId: track.id, audioMode: track.mode }));
    }
  }, [preferencesLoaded, appPrefs.audioLanguage, stream.audioTracks, stream.currentAudioTrack, stream.setAudioTrack]);

  useEffect(() => {
    if (!preferencesLoaded) return;
    writeSavedPlayback(storageKey, preferences, timestampRef.current);
  }, [preferences, preferencesLoaded, storageKey]);

  useEffect(() => {
    if (!preferencesLoaded) return;
    const interval = setInterval(() => {
      if (Math.abs(timestampRef.current - lastSavedSecondRef.current) >= 4) {
        writeSavedPlayback(storageKey, preferences, timestampRef.current);
        lastSavedSecondRef.current = timestampRef.current;
      }
    }, 4000);
    return () => {
      clearInterval(interval);
      writeSavedPlayback(storageKey, preferences, timestampRef.current);
    };
  }, [preferences, preferencesLoaded, storageKey]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = clamp(preferences.volume, 0, 1);
    video.muted = preferences.muted;
    video.playbackRate = preferences.playbackRate;
    video.preservesPitch = true;
    if (gainNodeRef.current && audioContextRef.current) {
      const target = preferences.volume > 1 ? preferences.volume : 1;
      gainNodeRef.current.gain.setTargetAtTime(target, audioContextRef.current.currentTime, 0.025);
    }
  }, [preferences, stream.activeServerIndex]);

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreenChange);
    setPipAvailable("pictureInPictureEnabled" in document && document.pictureInPictureEnabled);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!controlsVisible || !playing || panel || stream.recoveryOpen || resumeTimestamp > 0) return;
    const timeout = setTimeout(() => setControlsVisible(false), 3000);
    return () => clearTimeout(timeout);
  }, [activityNonce, controlsVisible, panel, playing, resumeTimestamp, stream.recoveryOpen]);

  useEffect(() => {
    const video = previewVideoRef.current;
    const server = stream.activeServer;
    if (!video || !server || server.type === "iframe") return;
    let disposed = false;
    setPreviewReady(false);
    previewHlsRef.current?.destroy();
    previewHlsRef.current = null;

    const drawPreview = () => {
      const canvas = previewCanvasRef.current;
      if (!canvas || video.readyState < 2 || disposed) return;
      try {
        const context = canvas.getContext("2d");
        context?.drawImage(video, 0, 0, canvas.width, canvas.height);
        setPreviewReady(true);
      } catch {
        setPreviewReady(false);
      }
    };
    const onLoaded = () => {
      if (previewPendingRef.current !== null) {
        video.currentTime = previewPendingRef.current;
        previewPendingRef.current = null;
      }
    };
    video.addEventListener("seeked", drawPreview);
    video.addEventListener("loadedmetadata", onLoaded);

    if (server.type === "hls") {
      void import("hls.js").then(({ default: HlsConstructor }) => {
        if (disposed) return;
        if (HlsConstructor.isSupported()) {
          const hls = new HlsConstructor({ autoStartLoad: false, maxBufferLength: 8, manifestLoadingMaxRetry: 0, levelLoadingMaxRetry: 0, fragLoadingMaxRetry: 0 });
          hls.on(HlsConstructor.Events.ERROR, (_event, data) => { if (data.fatal || [401, 403, 429].includes(data.response?.code ?? 0)) hls.stopLoad(); });
          previewHlsRef.current = hls;
          hls.loadSource(server.url);
          hls.attachMedia(video);
        } else {
          video.src = server.url;
        }
      });
    } else {
      video.src = server.url;
    }

    return () => {
      disposed = true;
      video.removeEventListener("seeked", drawPreview);
      video.removeEventListener("loadedmetadata", onLoaded);
      previewHlsRef.current?.destroy();
      previewHlsRef.current = null;
      video.removeAttribute("src");
      video.load();
    };
  }, [stream.activeServer]);

  useEffect(() => {
    const track = subtitles.find((item) => item.id === preferences.subtitleTrackId);
    const subtitleServer = stream.activeServer ?? servers[0];
    if (!track || !subtitleServer || !preferences.subtitlesEnabled || subtitleCues[track.id]) return;
    let cancelled = false;
    setSubtitleError(null);
    void Promise.resolve(
      headerHook?.({
        server: subtitleServer,
        url: track.src,
        requestType: "subtitle",
      }),
    )
      .then((customHeaders) => fetch(track.src, { headers: { ...customHeaders } }))
      .then((response) => {
        if (!response.ok) throw new Error("Subtitle request failed");
        return response.text();
      })
      .then((text) => {
        if (!cancelled)
          setSubtitleCues((current) => ({ ...current, [track.id]: parseSubtitles(text) }));
      })
      .catch(() => {
        if (!cancelled)
          setSubtitleError("Captions could not be loaded. Try another server or caption track.");
      });
    return () => {
      cancelled = true;
    };
  }, [
    headerHook,
    preferences.subtitleTrackId,
    preferences.subtitlesEnabled,
    servers,
    stream.activeServer,
    subtitleCues,
    subtitles,
  ]);

  const ensureAudioGraph = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !boostEnabled) return;
    try {
      if (!audioContextRef.current) {
        const context = new AudioContext();
        const source = context.createMediaElementSource(video);
        const gain = context.createGain();
        source.connect(gain);
        gain.connect(context.destination);
        audioContextRef.current = context;
        gainNodeRef.current = gain;
      }
      if (audioContextRef.current.state === "suspended") await audioContextRef.current.resume();
    } catch {
      setBoostEnabled(false);
      setPreferences((current) => ({ ...current, volume: Math.min(1, current.volume) }));
    }
  }, [boostEnabled]);

  useEffect(() => {
    if (boostEnabled && playing) void ensureAudioGraph();
  }, [boostEnabled, ensureAudioGraph, playing]);

  useEffect(
    () => () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      void audioContextRef.current?.close();
    },
    [],
  );

  const registerActivity = useCallback(() => {
    setControlsVisible(true);
    setActivityNonce((nonce) => nonce + 1);
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || isEmbed) return;
    setResumeTimestamp(0);
    if (video.paused) {
      void ensureAudioGraph();
      void video.play().catch(() => setBuffering(false));
    } else video.pause();
  }, [ensureAudioGraph, isEmbed]);

  const seek = useCallback((time: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    const next = clamp(time, 0, video.duration);
    video.currentTime = next;
    timestampRef.current = next;
    setCurrentTime(next);
    setResumeTimestamp(0);
  }, []);

  const skip = useCallback(
    (seconds: number) => {
      seek((videoRef.current?.currentTime ?? 0) + seconds);
      setGestureFeedback({
        type: "seek",
        value: `${seconds > 0 ? "+" : ""}${seconds}s`,
        side: seconds >= 0 ? "right" : "left",
      });
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = setTimeout(() => setGestureFeedback(null), 650);
    },
    [seek],
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await containerRef.current?.requestFullscreen();
    } catch {
      // Fullscreen can be denied by an embedding browser.
    }
  }, []);

  const togglePiP = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await video.requestPictureInPicture();
    } catch {
      setPipAvailable(false);
    }
  }, []);

  const toggleTheater = useCallback(() => {
    const next = !theaterMode;
    setInternalTheater(next);
    onTheaterModeChange?.(next);
  }, [onTheaterModeChange, theaterMode]);

  const setVolume = useCallback(
    (volume: number) => {
      const max = boostEnabled ? 2 : 1;
      setPreferences((current) => ({
        ...current,
        volume: clamp(volume, 0, max),
        muted: volume === 0,
      }));
    },
    [boostEnabled],
  );

  const changeRate = useCallback((rate: number) => {
    setPreferences((current) => ({ ...current, playbackRate: rate }));
  }, []);

  const selectAudio = useCallback(
    (id: string) => {
      const track = stream.audioTracks.find((item) => item.id === id);
      if (!track) return;
      stream.setAudioTrack(id);
      savePreferences({ ...readPreferences(), audioLanguage: LANGUAGES.find(item => languageMatches(track.language, item.code))?.code ?? "original" });
      setPreferences((current) => ({ ...current, audioTrackId: id, audioMode: track.mode }));
    },
    [stream],
  );

  const selectSubtitle = useCallback(
    (id: string | null) => {
      const track = subtitles.find(item => item.id === id);
      savePreferences({ ...readPreferences(), subtitlesEnabled: id !== null, ...(track ? { subtitleLanguage: LANGUAGES.find(item => languageMatches(track.language, item.code))?.code ?? "en" } : {}) });
      setPreferences((current) => ({
        ...current,
        subtitleTrackId: id ?? current.subtitleTrackId ?? subtitles[0]?.id ?? null,
        subtitlesEnabled: id !== null,
      }));
      setSubtitleError(null);
    },
    [subtitles],
  );

  const updateSubtitleSettings = useCallback((subtitleSettings: SubtitleSettings) => {
    savePreferences({ ...readPreferences(), subtitleSettings });
    setPreferences((current) => ({ ...current, subtitleSettings }));
  }, []);

  const handlePreviewTime = useCallback(
    (time: number | null) => {
      setPreviewTime(time);
      if (time === null) return;
      const preview = previewVideoRef.current;
      if (!preview || isEmbed) return;
      setPreviewReady(false);
      if (preview.readyState >= 1) {
        try {
          preview.currentTime = clamp(time, 0, preview.duration || time);
          previewHlsRef.current?.startLoad(time);
        } catch {
          previewPendingRef.current = time;
        }
      } else {
        previewPendingRef.current = time;
        previewHlsRef.current?.startLoad(time);
      }
    },
    [isEmbed],
  );

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement;
      if (
        ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName) ||
        target.isContentEditable
      )
        return;
      let handled = true;
      switch (event.key.toLowerCase()) {
        case " ":
        case "k":
          togglePlay();
          break;
        case "f":
          void toggleFullscreen();
          break;
        case "m":
          setPreferences((current) => ({ ...current, muted: !current.muted }));
          break;
        case "arrowleft":
          skip(-5);
          break;
        case "arrowright":
          skip(5);
          break;
        case "j":
          skip(-10);
          break;
        case "l":
          skip(10);
          break;
        case "arrowup":
          setVolume(preferences.volume + 0.05);
          break;
        case "arrowdown":
          setVolume(preferences.volume - 0.05);
          break;
        case "c":
          savePreferences({ ...readPreferences(), subtitlesEnabled: !preferences.subtitlesEnabled });
          break;
        case ">":
          changeRate(nextPlaybackRate(preferences.playbackRate, 1));
          break;
        case "<":
          changeRate(nextPlaybackRate(preferences.playbackRate, -1));
          break;
        default:
          handled = false;
      }
      if (handled) {
        event.preventDefault();
        registerActivity();
      }
    },
    [
      changeRate,
      preferences.playbackRate,
      preferences.volume,
      registerActivity,
      setVolume,
      skip,
      toggleFullscreen,
      togglePlay,
    ],
  );

  const showFeedback = (feedback: NonNullable<GestureFeedback>) => {
    setGestureFeedback(feedback);
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => setGestureFeedback(null), 650);
  };

  const onTouchStart = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch" || isEmbed) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const side = event.clientX - bounds.left < bounds.width / 2 ? "left" : "right";
    gestureRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      startedAt: Date.now(),
      mode: null,
      initialValue: side === "left" ? brightness : preferences.volume,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onTouchMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || event.pointerId !== gesture.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.mode && Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) {
      const bounds = event.currentTarget.getBoundingClientRect();
      gesture.mode = gesture.x - bounds.left < bounds.width / 2 ? "brightness" : "volume";
    }
    if (!gesture.mode) return;
    const change = -dy / 220;
    if (gesture.mode === "brightness") {
      const next = clamp(gesture.initialValue + change, 0.35, 1.5);
      setBrightness(next);
      showFeedback({ type: "brightness", value: `${Math.round(next * 100)}%`, side: "left" });
    } else {
      const next = clamp(gesture.initialValue + change, 0, boostEnabled ? 2 : 1);
      setVolume(next);
      showFeedback({ type: "volume", value: `${Math.round(next * 100)}%`, side: "right" });
    }
  };

  const onTouchEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || event.pointerId !== gesture.pointerId) return;
    if (!gesture.mode && Date.now() - gesture.startedAt < 350) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const side = event.clientX - bounds.left < bounds.width / 2 ? "left" : "right";
      const now = Date.now();
      if (now - lastTapRef.current.at < 320 && lastTapRef.current.side === side) {
        skip(side === "left" ? -10 : 10);
        lastTapRef.current.at = 0;
      } else {
        lastTapRef.current = { at: now, side };
        registerActivity();
      }
    }
    gestureRef.current = null;
  };

  const videoStyle: CSSProperties = { filter: `var(--video-picture-chain,) brightness(${brightness})` };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse" && Date.now() - lastActivityRef.current > 250) {
          lastActivityRef.current = Date.now();
          registerActivity();
        }
        onTouchMove(event);
      }}
      onPointerDown={onTouchStart}
      onPointerUp={onTouchEnd}
      className={cn(
        "group/player relative isolate aspect-video w-full touch-none bg-player-background text-player-foreground shadow-player outline-none ring-1 ring-foreground/10 max-sm:overflow-visible sm:rounded-lg",
        controlsVisible ? "cursor-default" : "cursor-none",
        fullscreen && "rounded-none",
        panel && "z-30",
      )}
      aria-label={`${title} video player`}
      data-server-id={stream.activeServer?.id}
      data-stream-status={stream.status}
    >
      {isEmbed ? (
        <iframe
          key={stream.activeServer?.id}
          src={stream.activeServer?.url}
          title={`${title} embedded player`}
          className="absolute inset-0 size-full border-0"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          onLoad={stream.markIframeLoaded}
        />
      ) : (
        <NativePlayerVideo
          managedExternally
          videoRef={videoRef}
          className="absolute inset-0 size-full object-contain"
          style={videoStyle}
          poster={poster}
          crossOrigin="anonymous"
          playsInline
          preload="auto"
          autoPlay={autoPlay}
          onClick={togglePlay}
          onPlay={() => {
            setPlaying(true);
            setBuffering(false);
          }}
          onPause={() => setPlaying(false)}
          onWaiting={() => setBuffering(true)}
          onPlaying={() => setBuffering(false)}
          onCanPlay={() => setBuffering(false)}
          onLoadedMetadata={(event) => {
            const video = event.currentTarget;
            setDuration(video.duration);
            video.playbackRate = preferences.playbackRate;
            video.preservesPitch = true;
            if (!initialResumeApplied.current && startAt > 0) {
              video.currentTime = Math.min(startAt, Math.max(0, video.duration - 0.25));
              initialResumeApplied.current = true;
            }
            if (autoPlay) void video.play().catch(() => undefined);
          }}
          onDurationChange={(event) => setDuration(event.currentTarget.duration)}
          onTimeUpdate={(event) => {
            const video = event.currentTarget;
            setCurrentTime(video.currentTime);
            timestampRef.current = video.currentTime;
            if (Number.isFinite(video.duration)) onProgress?.(video.currentTime, video.duration);
            if (video.buffered.length > 0)
              setBuffered(video.buffered.end(video.buffered.length - 1));
          }}
          onProgress={(event) => {
            const video = event.currentTarget;
            if (video.buffered.length > 0)
              setBuffered(video.buffered.end(video.buffered.length - 1));
          }}
          onEnded={() => {
            setPlaying(false);
            setControlsVisible(true);
          }}
        />
      )}
      <video
        ref={previewVideoRef}
        muted
        playsInline
        crossOrigin="anonymous"
        className="pointer-events-none absolute size-px opacity-0"
        aria-hidden="true"
      />

      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-player-background/85 to-transparent transition-opacity",
          controlsVisible ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        className={cn(
          "absolute inset-x-0 top-0 z-20 flex items-start justify-between p-4 transition-all duration-300 sm:p-6",
          controlsVisible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
        )}
      >
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-primary">
            Now screening
          </p>
          <h2 className="mt-1 max-w-64 truncate text-sm font-semibold sm:max-w-md sm:text-base">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-foreground/10 bg-player-background/40 px-3 py-1.5 backdrop-blur-xl">
          <span
            className={cn(
              "size-1.5 rounded-full",
              stream.status === "error"
                ? "bg-destructive"
                : stream.status === "loading" || stream.status === "retrying"
                  ? "animate-pulse bg-chart-4"
                  : "bg-primary",
            )}
          />
          <span className="font-mono text-[9px] uppercase tracking-wider text-foreground/75">
            {stream.status === "retrying"
              ? "Recovering"
              : stream.status === "loading"
                ? "Connecting"
                : (stream.activeServer?.shortName ?? stream.activeServer?.name)}
          </span>
        </div>
      </div>

      {!playing && !buffering && !isEmbed && stream.status !== "error" && resumeTimestamp === 0 && (
        <Button variant="ghost"
          type="button"
          onClick={togglePlay}
          className="absolute left-1/2 top-1/2 z-20 hidden size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/20 bg-player-background/35 text-foreground shadow-2xl backdrop-blur-xl transition hover:scale-105 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:flex sm:size-20"
          aria-label="Play video"
        >
          <Play className="ml-1 size-7 fill-current sm:size-8" />
        </Button>
      )}

      {(buffering || stream.status === "loading" || stream.status === "retrying") && !isEmbed && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3">
          <LoaderCircle className="size-8 animate-spin text-primary" />
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-foreground/70">
            {stream.status === "retrying" ? "Finding a healthier route" : "Buffering your stream"}
          </span>
        </div>
      )}

      {resumeTimestamp > 0 && !isEmbed && (
        <div className="absolute left-1/2 top-1/2 z-30 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border border-foreground/10 bg-popover/90 p-5 text-popover-foreground shadow-2xl backdrop-blur-2xl">
          <Button variant="ghost"
            type="button"
            onClick={() => setResumeTimestamp(0)}
            className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
            aria-label="Dismiss resume prompt"
          >
            <X className="size-4" />
          </Button>
          <Clock3 className="size-5 text-primary" />
          <h3 className="mt-3 text-lg font-semibold">Pick up where you left off</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Your place in this film is saved on this device.
          </p>
          <div className="mt-5 flex gap-2">
            <Button variant="ghost"
              type="button"
              onClick={() => {
                seek(resumeTimestamp);
                setResumeTimestamp(0);
                void videoRef.current?.play();
              }}
              className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary text-xs font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Resume from {formatTimeForResume(resumeTimestamp)}{" "}
              <ChevronRight className="size-3.5" />
            </Button>
            <Button variant="ghost"
              type="button"
              onClick={() => {
                seek(0);
                setResumeTimestamp(0);
              }}
              className="flex size-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/70"
              aria-label="Start from beginning"
            >
              <RotateCcw className="size-4" />
            </Button>
          </div>
        </div>
      )}

      {subtitleError && preferences.subtitlesEnabled && (
        <div className="absolute left-1/2 top-20 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-destructive/90 px-4 py-2 text-[10px] text-destructive-foreground">
          <WifiOff className="size-3.5" />
          {subtitleError}
        </div>
      )}

      <SubtitleRenderer
        cues={subtitleCues[preferences.subtitleTrackId ?? ""] ?? []}
        currentTime={currentTime}
        settings={preferences.subtitleSettings}
        enabled={preferences.subtitlesEnabled}
        controlsVisible={controlsVisible}
      />

      {gestureFeedback && (
        <div
          className={cn(
            "pointer-events-none absolute top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2 rounded-lg border border-foreground/10 bg-player-background/55 px-5 py-4 backdrop-blur-xl",
            gestureFeedback.side === "left" ? "left-[12%]" : "right-[12%]",
          )}
        >
          {gestureFeedback.type === "brightness" ? (
            <Sun className="size-5 text-primary" />
          ) : gestureFeedback.type === "volume" ? (
            <Volume2 className="size-5 text-primary" />
          ) : (
            <RotateCcw className="size-5 text-primary" />
          )}
          <span className="font-mono text-xs">{gestureFeedback.value}</span>
        </div>
      )}

      <PlayerControls
        visible={controlsVisible}
        playing={playing}
        buffering={buffering}
        currentTime={currentTime}
        duration={duration}
        buffered={buffered}
        volume={preferences.volume}
        muted={preferences.muted}
        boostEnabled={boostEnabled}
        playbackRate={preferences.playbackRate}
        fullscreen={fullscreen}
        theaterMode={theaterMode}
        pipAvailable={pipAvailable}
        panel={panel}
        status={stream.status}
        activeServer={stream.activeServer}
        servers={servers}
        serverHealth={stream.serverHealth}
        qualityLevels={stream.qualityLevels}
        currentQuality={stream.currentQuality}
        audioTracks={stream.audioTracks}
        currentAudioTrack={stream.currentAudioTrack}
        audioMode={preferences.audioMode}
        subtitles={subtitles}
        subtitlesEnabled={preferences.subtitlesEnabled}
        currentSubtitleId={preferences.subtitleTrackId}
        subtitleSettings={preferences.subtitleSettings}
        stats={stream.stats}
        previewTime={previewTime}
        previewCanvasRef={previewCanvasRef}
        previewReady={previewReady}
        onPanelChange={setPanel}
        onTogglePlay={togglePlay}
        onSeek={seek}
        onSkip={skip}
        onVolumeChange={setVolume}
        onToggleMute={() => setPreferences((current) => ({ ...current, muted: !current.muted }))}
        onBoostChange={(enabled) => {
          setBoostEnabled(enabled);
          if (!enabled)
            setPreferences((current) => ({ ...current, volume: Math.min(1, current.volume) }));
        }}
        onRateChange={changeRate}
        onFullscreen={() => void toggleFullscreen()}
        onTheater={toggleTheater}
        onPiP={() => void togglePiP()}
        onServerChange={stream.selectServer}
        onOpenRecovery={stream.openRecovery}
        onQualityChange={stream.setQuality}
        onAudioChange={selectAudio}
        onSubtitleChange={selectSubtitle}
        onToggleSubtitles={() => savePreferences({ ...readPreferences(), subtitlesEnabled: !preferences.subtitlesEnabled })}
        onSubtitleSettings={updateSubtitleSettings}
        settingsContent={<>{settingsContent}<div className="mt-3 border-t border-border pt-3"><p className="mb-2 text-sm font-medium">Picture</p><PictureControls /></div></>}
        onPreviewTime={handlePreviewTime}
      />

      {overlay}
      <StreamRecoveryDialog
        open={stream.recoveryOpen}
        servers={servers}
        activeServer={stream.activeServer}
        serverHealth={stream.serverHealth}
        errorMessage={stream.errorMessage}
        onOpenChange={(open) => (open ? stream.openRecovery() : stream.closeRecovery())}
        onRetry={stream.retryActiveServer}
        onSelect={stream.selectServer}
      />
    </div>
  );
}

function formatTimeForResume(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}
