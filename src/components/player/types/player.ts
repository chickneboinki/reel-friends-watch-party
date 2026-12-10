import type { RefObject } from "react";

export type StreamProvider = "hls" | "native" | "iframe";
export type StreamStatus = "idle" | "loading" | "ready" | "retrying" | "error";
export type ServerHealth = "unknown" | "checking" | "healthy" | "degraded" | "failed";
export type AudioMode = "original" | "dub";
export type SubtitleSize = "small" | "medium" | "large" | "xlarge";
export type SubtitleColor = "white" | "yellow" | "cyan" | "green";
export type SubtitlePosition = "bottom" | "middle" | "top";
export type ControlPanel =
  "server" | "quality" | "audio" | "subtitles" | "speed" | "stats" | "more" | null;

export interface StreamServer {
  id: string;
  name: string;
  shortName?: string;
  url: string;
  type: StreamProvider;
  priority: number;
  description?: string;
  headers?: Record<string, string>;
  audioTracks?: AudioTrack[];
}

export interface AudioTrack {
  id: string;
  label: string;
  language: string;
  mode: AudioMode;
  default?: boolean;
}

export interface SubtitleTrack {
  id: string;
  label: string;
  language: string;
  src: string;
  format: "vtt" | "srt";
}

export interface SubtitleCue {
  id: string;
  start: number;
  end: number;
  text: string;
}

export interface SubtitleSettings {
  size: SubtitleSize;
  color: SubtitleColor;
  background: boolean;
  backgroundOpacity: number;
  position: SubtitlePosition;
  offset: number;
}

export interface PlayerPreferences {
  volume: number;
  muted: boolean;
  playbackRate: number;
  audioMode: AudioMode;
  audioTrackId: string | null;
  subtitleTrackId: string | null;
  subtitlesEnabled: boolean;
  subtitleSettings: SubtitleSettings;
}

export interface SavedPlayback extends PlayerPreferences {
  timestamp: number;
  updatedAt: number;
}

export interface QualityLevel {
  id: number;
  height: number;
  bitrate: number;
  label: string;
}

export interface PlaybackStats {
  bufferSeconds: number;
  bitrateKbps: number;
  bandwidthKbps: number;
  droppedFrames: number;
  totalFrames: number;
  resolution: string;
  latency: number | null;
}

export interface HeaderHookContext {
  server: StreamServer;
  url: string;
  requestType: "manifest" | "segment" | "subtitle" | "native";
}

export type PlayerHeaderHook = (
  context: HeaderHookContext,
) => Record<string, string> | void | Promise<Record<string, string> | void>;

export interface CustomPlayerProps {
  title: string;
  servers: StreamServer[];
  subtitles?: SubtitleTrack[];
  poster?: string;
  storageKey?: string;
  autoPlay?: boolean;
  startAt?: number;
  maxRetries?: number;
  retryDelayMs?: number;
  stallTimeoutMs?: number;
  headerHook?: PlayerHeaderHook;
  theaterMode?: boolean;
  onTheaterModeChange?: (enabled: boolean) => void;
  onProgress?: (time: number, duration: number) => void;
  overlay?: import("react").ReactNode;
  settingsContent?: import("react").ReactNode;
  onPlaybackError?: (message: string) => void;
}

export interface StreamControllerOptions {
  videoRef: RefObject<HTMLVideoElement | null>;
  servers: StreamServer[];
  preferredAudioMode: AudioMode;
  preferredAudioTrackId: string | null;
  preferredAudioLanguage?: string;
  maxRetries?: number;
  retryDelayMs?: number;
  stallTimeoutMs?: number;
  headerHook?: PlayerHeaderHook;
  onFatalError?: (message: string) => void;
}

export interface StreamController {
  activeServer: StreamServer | undefined;
  activeServerIndex: number;
  status: StreamStatus;
  serverHealth: Record<string, ServerHealth>;
  recoveryOpen: boolean;
  errorMessage: string | null;
  qualityLevels: QualityLevel[];
  currentQuality: number;
  audioTracks: AudioTrack[];
  currentAudioTrack: string | null;
  stats: PlaybackStats;
  selectServer: (id: string) => void;
  retryActiveServer: () => void;
  openRecovery: () => void;
  closeRecovery: () => void;
  setQuality: (level: number) => void;
  setAudioTrack: (id: string) => void;
  markIframeLoaded: () => void;
}

export const PLAYBACK_RATES = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5] as const;

export const DEFAULT_SUBTITLE_SETTINGS: SubtitleSettings = {
  size: "medium",
  color: "white",
  background: true,
  backgroundOpacity: 0.65,
  position: "bottom",
  offset: 0,
};

export const DEFAULT_PREFERENCES: PlayerPreferences = {
  volume: 0.8,
  muted: false,
  playbackRate: 1,
  audioMode: "original",
  audioTrackId: null,
  subtitleTrackId: "en",
  subtitlesEnabled: false,
  subtitleSettings: DEFAULT_SUBTITLE_SETTINGS,
};
