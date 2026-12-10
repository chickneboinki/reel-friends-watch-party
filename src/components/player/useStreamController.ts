import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type Hls from "hls.js";

import { languageMatches } from "@/lib/preferences";
import { nextServerIndex, stopsAutomaticRecovery } from "./player-utils";
import type {
  AudioTrack,
  PlaybackStats,
  QualityLevel,
  ServerHealth,
  StreamController,
  StreamControllerOptions,
  StreamStatus,
} from "./types/player";

type NativeAudioTrack = { id: string; label: string; language: string; enabled: boolean };
type NativeAudioTracks = EventTarget & { length: number; [index: number]: NativeAudioTrack | undefined };
const nativeAudioTracks = (video: HTMLVideoElement | null) => (video as (HTMLVideoElement & { audioTracks?: NativeAudioTracks }) | null)?.audioTracks;

const EMPTY_STATS: PlaybackStats = {
  bufferSeconds: 0,
  bitrateKbps: 0,
  bandwidthKbps: 0,
  droppedFrames: 0,
  totalFrames: 0,
  resolution: "—",
  latency: null,
};

export function useStreamController({
  videoRef,
  servers,
  preferredAudioMode,
  preferredAudioTrackId,
  preferredAudioLanguage = "original",
  maxRetries = 1,
  retryDelayMs = 900,
  stallTimeoutMs = 12000,
  headerHook,
  onFatalError,
}: StreamControllerOptions): StreamController {
  const orderedServers = useMemo(
    () => [...servers].sort((a, b) => a.priority - b.priority),
    [servers],
  );
  const [activeServerIndex, setActiveServerIndex] = useState(0);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [serverHealth, setServerHealth] = useState<Record<string, ServerHealth>>({});
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [qualityLevels, setQualityLevels] = useState<QualityLevel[]>([]);
  const [currentQuality, setCurrentQuality] = useState(-1);
  const [audioTracks, setAudioTracks] = useState<AudioTrack[]>([]);
  const [currentAudioTrack, setCurrentAudioTrack] = useState<string | null>(null);
  const [stats, setStats] = useState<PlaybackStats>(EMPTY_STATS);
  const hlsRef = useRef<Hls | null>(null);
  const attemptedServers = useRef(new Set<string>());
  const retryCount = useRef(0);
  const resumePosition = useRef(0);
  const resumePlaying = useRef(false);
  const selectedAudioTrack = useRef<string | null>(preferredAudioTrackId);
  const preferredAudioLanguageRef = useRef(preferredAudioLanguage);
  preferredAudioLanguageRef.current = preferredAudioLanguage;
  const preferredAudioModeRef = useRef(preferredAudioMode);
  const iframeLoadedRef = useRef(false);
  const onFatalErrorRef = useRef(onFatalError);
  const activeServer = orderedServers[activeServerIndex];

  useEffect(() => {
    onFatalErrorRef.current = onFatalError;
  }, [onFatalError]);

  useEffect(() => {
    selectedAudioTrack.current = preferredAudioTrackId;
  }, [preferredAudioTrackId]);

  useEffect(() => {
    preferredAudioModeRef.current = preferredAudioMode;
  }, [preferredAudioMode]);

  const updateHealth = useCallback((id: string, health: ServerHealth) => {
    setServerHealth((current) => ({ ...current, [id]: health }));
  }, []);

  const selectServer = useCallback(
    (id: string) => {
      const index = orderedServers.findIndex((server) => server.id === id);
      const video = videoRef.current;
      if (video) {
        resumePosition.current = video.currentTime;
        resumePlaying.current = !video.paused;
      }
      if (index < 0) return;
      attemptedServers.current.delete(id);
      retryCount.current = 0;
      setRecoveryOpen(false);
      setErrorMessage(null);
      setStatus("loading");
      if (index === activeServerIndex) setReloadNonce((nonce) => nonce + 1);
      else setActiveServerIndex(index);
    },
    [activeServerIndex, orderedServers, videoRef],
  );

  const retryActiveServer = useCallback(() => {
    if (!activeServer) return;
    attemptedServers.current.delete(activeServer.id);
    retryCount.current = 0;
    setRecoveryOpen(false);
    setErrorMessage(null);
    setStatus("retrying");
    setReloadNonce((nonce) => nonce + 1);
  }, [activeServer]);

  useEffect(() => {
    if (!activeServer) return;
    const video = videoRef.current;
    let disposed = false;
    let failurePending = false;
    let mediaRecoveryAttempted = false;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let stallTimer: ReturnType<typeof setTimeout> | undefined;
    let iframeTimer: ReturnType<typeof setTimeout> | undefined;

    setAudioTracks([]);
    setCurrentAudioTrack(null);
    setQualityLevels([]);
    setCurrentQuality(-1);
    setStats(EMPTY_STATS);
    setStatus("loading");
    updateHealth(activeServer.id, "checking");

    const clearStall = () => {
      if (stallTimer) clearTimeout(stallTimer);
      stallTimer = undefined;
    };

    const fail = (reason: string, blocked = false) => {
      if (disposed || failurePending) return;
      failurePending = true;
      clearStall();
      setErrorMessage(reason);
      updateHealth(activeServer.id, "degraded");
      if (video) {
        resumePosition.current = Number.isFinite(video.currentTime) ? video.currentTime : 0;
        resumePlaying.current = !video.paused;
      }

      if (blocked) {
        hlsRef.current?.stopLoad();
        updateHealth(activeServer.id, "failed");
        setStatus("error");
        setRecoveryOpen(true);
        onFatalErrorRef.current?.(reason);
        return;
      }

      if (retryCount.current < maxRetries) {
        retryCount.current += 1;
        setStatus("retrying");
        retryTimer = setTimeout(() => setReloadNonce((nonce) => nonce + 1), retryDelayMs);
        return;
      }

      attemptedServers.current.add(activeServer.id);
      const nextIndex = nextServerIndex(
        orderedServers,
        activeServerIndex,
        new Set([...attemptedServers.current, ...orderedServers.filter(server => server.type === "iframe").map(server => server.id)]),
      );
      if (nextIndex >= 0) {
        setStatus("retrying");
        retryTimer = setTimeout(() => {
          retryCount.current = 0;
          setActiveServerIndex(nextIndex);
        }, retryDelayMs);
      } else {
        updateHealth(activeServer.id, "failed");
        setStatus("error");
        setRecoveryOpen(true);
        onFatalErrorRef.current?.(reason);
      }
    };

    if (activeServer.type === "iframe") {
      iframeLoadedRef.current = false;
      setAudioTracks([]);
      setCurrentAudioTrack(null);
      iframeTimer = setTimeout(() => {
        if (!iframeLoadedRef.current) {
          fail("The embedded provider did not respond. Try another server.");
        }
      }, stallTimeoutMs);
      return () => {
        disposed = true;
        if (iframeTimer) clearTimeout(iframeTimer);
        if (retryTimer) clearTimeout(retryTimer);
      };
    }

    if (!video) return;

    const nativeTracks = nativeAudioTracks(video);
    const readNativeAudio = () => {
      if (disposed || hlsRef.current || !nativeTracks) return;
      const reported = Array.from({ length: nativeTracks.length }, (_, index) => {
        const track = nativeTracks[index];
        return track ? { id: String(index), label: track.label || track.language || `Audio ${index + 1}`, language: track.language || "unknown", mode: "original" as const, default: track.enabled } : null;
      }).filter((track): track is NonNullable<typeof track> => track !== null);
      setAudioTracks(reported);
      const preferred = reported.find(track => languageMatches(track.language, preferredAudioLanguageRef.current)) ?? reported.find(track => track.default);
      if (preferred) {
        for (let i = 0; i < nativeTracks.length; i++) { const track = nativeTracks[i]; if (track) track.enabled = String(i) === preferred.id; }
        setCurrentAudioTrack(preferred.id);
      }
    };
    nativeTracks?.addEventListener?.("addtrack", readNativeAudio);
    const onLoadedMetadata = () => {
      readNativeAudio();
      if (disposed) return;
      updateHealth(activeServer.id, "healthy");
      retryCount.current = 0;
      setStatus("ready");
      setErrorMessage(null);
      attemptedServers.current.delete(activeServer.id);
      const restoreAt = Math.min(resumePosition.current, Math.max(0, video.duration - 0.25));
      if (restoreAt > 0 && Number.isFinite(restoreAt)) video.currentTime = restoreAt;
      if (resumePlaying.current) void video.play().catch(() => undefined);
      resumePosition.current = 0;
    };
    const onVideoError = () => {
      const code = video.error?.code;
      fail(
        code === 2
          ? "The network interrupted this stream."
          : code === 3
            ? "The video data could not be decoded."
            : code === 4
              ? "This source is unavailable or blocked by the provider."
              : "The video stream could not be loaded.",
      );
    };
    const onWaiting = () => {
      clearStall();
      stallTimer = setTimeout(
        () => fail("The stream stopped responding and was automatically recovered."),
        stallTimeoutMs,
      );
    };

    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("error", onVideoError);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("playing", clearStall);
    video.addEventListener("canplay", clearStall);

    const attachNative = () => {
      if (headerHook) {
        void Promise.resolve(
          headerHook({ server: activeServer, url: activeServer.url, requestType: "native" }),
        ).catch(() => undefined);
      }
      video.src = activeServer.url;
      video.load();
    };

    const attachHls = async () => {
      const { default: HlsConstructor } = await import("hls.js");
      if (disposed) return;
      if (HlsConstructor.isSupported()) {
        const hls = new HlsConstructor({
          enableWorker: true,
          manifestLoadingMaxRetry: 0,
          levelLoadingMaxRetry: 0,
          fragLoadingMaxRetry: 0,
          backBufferLength: 90,
          maxBufferLength: 30,
          xhrSetup: async (xhr, url) => {
            const applyHeaders = (headers?: Record<string, string> | void) => {
              const merged = { ...activeServer.headers, ...(headers ?? {}) };
              Object.entries(merged).forEach(([key, value]) => {
                try {
                  xhr.setRequestHeader(key, value);
                } catch {
                  // Browsers restrict some headers; use a relay for Referer/Origin enforcement.
                }
              });
            };
            try {
              const result = await headerHook?.({
                server: activeServer,
                url,
                requestType: url.includes(".m3u8") ? "manifest" : "segment",
              });
              applyHeaders(result);
            } catch {
              applyHeaders();
            }
          },
        });
        hlsRef.current = hls;
        hls.on(HlsConstructor.Events.MANIFEST_PARSED, () => {
          if (disposed) return;
          const levels = hls.levels
            .map((level, id) => ({
              id,
              height: level.height,
              bitrate: level.bitrate,
              label: level.height ? `${level.height}p` : `${Math.round(level.bitrate / 1000)} kbps`,
            }))
            .sort((a, b) => b.height - a.height);
          setQualityLevels(levels);
          const tracks: AudioTrack[] = hls.audioTracks.map((track, index) => ({
            id: String(index),
            label: track.name || track.lang || `Audio ${index + 1}`,
            language: track.lang || "unknown",
            mode: /dub/i.test(`${track.name} ${track.lang}`) ? "dub" : "original",
            default: Boolean(track.default),
          }));
          const fallbackTracks = tracks;
          setAudioTracks(fallbackTracks);
          const preferred =
            fallbackTracks.find(track => languageMatches(track.language, preferredAudioLanguageRef.current) && (preferredAudioModeRef.current !== "dub" || track.mode === "dub")) ??
            fallbackTracks.find((track) => track.id === selectedAudioTrack.current && track.mode === preferredAudioModeRef.current) ??
            fallbackTracks.find((track) => track.mode === preferredAudioModeRef.current) ??
            (preferredAudioModeRef.current === "dub" ? undefined : fallbackTracks.find((track) => track.default) ?? fallbackTracks[0]);
          if (preferredAudioModeRef.current === "dub" && !preferred) {
            fail("This mirror does not report your selected Dub audio. Choose another mirror or change audio yourself.", true);
            return;
          }
          if (preferred) {
            selectedAudioTrack.current = preferred.id;
            setCurrentAudioTrack(preferred.id);
            if (tracks.length > 0) hls.audioTrack = Number(preferred.id);
          }
        });
        hls.on(HlsConstructor.Events.LEVEL_SWITCHED, (_event, data) => {
          if (hls.autoLevelEnabled) setCurrentQuality(-1);
          else setCurrentQuality(data.level);
        });
        hls.on(HlsConstructor.Events.AUDIO_TRACK_SWITCHED, (_event, data) => {
          const id = String(data.id);
          selectedAudioTrack.current = id;
          setCurrentAudioTrack(id);
        });
        hls.on(HlsConstructor.Events.ERROR, (_event, data) => {
          if (disposed) return;
          if (stopsAutomaticRecovery(data.response?.code)) {
            fail("This source denied playback or is rate-limited. Retry manually or choose another source; your audio choice is unchanged.", true);
            return;
          }
          if (!data.fatal) return;
          if (data.type === HlsConstructor.ErrorTypes.MEDIA_ERROR && !mediaRecoveryAttempted) {
            mediaRecoveryAttempted = true;
            hls.recoverMediaError();
            return;
          }
          fail(`Stream error: ${data.details}. Trying the next available route.`);
        });
        hls.loadSource(activeServer.url);
        hls.attachMedia(video);
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        attachNative();
      } else {
        fail("HLS is not supported by this browser. Switching to a compatible source.");
      }
    };

    if (activeServer.type === "hls")
      void attachHls().catch(() => fail("The streaming engine could not start."));
    else attachNative();

    return () => {
      disposed = true;
      clearStall();
      if (retryTimer) clearTimeout(retryTimer);
      nativeTracks?.removeEventListener?.("addtrack", readNativeAudio);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("error", onVideoError);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("playing", clearStall);
      video.removeEventListener("canplay", clearStall);
      hlsRef.current?.destroy();
      hlsRef.current = null;
      video.removeAttribute("src");
      video.load();
    };
  }, [
    activeServer,
    activeServerIndex,
    headerHook,
    maxRetries,
    orderedServers,
    reloadNonce,
    retryDelayMs,
    stallTimeoutMs,
    updateHealth,
    videoRef,
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const video = videoRef.current;
      if (!video || activeServer?.type === "iframe") return;
      const hls = hlsRef.current;
      const quality =
        "getVideoPlaybackQuality" in video
          ? video.getVideoPlaybackQuality()
          : { droppedVideoFrames: 0, totalVideoFrames: 0 };
      const buffered =
        video.buffered.length > 0
          ? Math.max(0, video.buffered.end(video.buffered.length - 1) - video.currentTime)
          : 0;
      const actualLevel = hls?.levels[hls.currentLevel];
      setStats({
        bufferSeconds: Math.round(buffered * 10) / 10,
        bitrateKbps: Math.round((actualLevel?.bitrate ?? 0) / 1000),
        bandwidthKbps: Math.round((hls?.bandwidthEstimate ?? 0) / 1000),
        droppedFrames: quality.droppedVideoFrames,
        totalFrames: quality.totalVideoFrames,
        resolution: video.videoWidth ? `${video.videoWidth}×${video.videoHeight}` : "—",
        latency: actualLevel?.details?.live ? (hls?.latency ?? null) : null,
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activeServer?.type, reloadNonce, videoRef]);

  const setQuality = useCallback((level: number) => {
    const hls = hlsRef.current;
    if (!hls) return;
    hls.currentLevel = level;
    setCurrentQuality(level);
  }, []);

  const setAudioTrack = useCallback((id: string) => {
    selectedAudioTrack.current = id;
    setCurrentAudioTrack(id);
    if (hlsRef.current) hlsRef.current.audioTrack = Number(id);
    else {
      const tracks = nativeAudioTracks(videoRef.current);
      if (tracks) for (let i = 0; i < tracks.length; i++) { const track = tracks[i]; if (track) track.enabled = String(i) === id; }
    }
  }, [videoRef]);

  const markIframeLoaded = useCallback(() => {
    if (!activeServer) return;
    iframeLoadedRef.current = true;
    retryCount.current = 0;
    setStatus("ready");
    setErrorMessage(null);
    updateHealth(activeServer.id, "unknown");
  }, [activeServer, updateHealth]);

  return {
    activeServer,
    activeServerIndex,
    status,
    serverHealth,
    recoveryOpen,
    errorMessage,
    qualityLevels,
    currentQuality,
    audioTracks,
    currentAudioTrack,
    stats,
    selectServer,
    retryActiveServer,
    openRecovery: () => setRecoveryOpen(true),
    closeRecovery: () => setRecoveryOpen(false),
    setQuality,
    setAudioTrack,
    markIframeLoaded,
  };
}
