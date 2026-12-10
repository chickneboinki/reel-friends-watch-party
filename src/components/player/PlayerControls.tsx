import { Button } from "@/components/ui/button";
import {
  AudioLines,
  BarChart3,
  Captions,
  CaptionsOff,
  Check,
  ChevronUp,
  Expand,
  FastForward,
  Gauge,
  LoaderCircle,
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  RectangleHorizontal,
  Rewind,
  Server,
  Settings2,
  SkipForward,
  Sparkles,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";

import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { formatTime } from "./player-utils";
import {
  PLAYBACK_RATES,
  type AudioMode,
  type AudioTrack,
  type ControlPanel,
  type PlaybackStats,
  type QualityLevel,
  type ServerHealth,
  type StreamServer,
  type StreamStatus,
  type SubtitleColor,
  type SubtitlePosition,
  type SubtitleSettings,
  type SubtitleSize,
  type SubtitleTrack,
} from "./types/player";

interface PlayerControlsProps {
  settingsContent?: ReactNode;
  visible: boolean;
  playing: boolean;
  buffering: boolean;
  currentTime: number;
  duration: number;
  buffered: number;
  volume: number;
  muted: boolean;
  boostEnabled: boolean;
  playbackRate: number;
  fullscreen: boolean;
  theaterMode: boolean;
  pipAvailable: boolean;
  panel: ControlPanel;
  status: StreamStatus;
  activeServer?: StreamServer | undefined;
  servers: StreamServer[];
  serverHealth: Record<string, ServerHealth>;
  qualityLevels: QualityLevel[];
  currentQuality: number;
  audioTracks: AudioTrack[];
  currentAudioTrack: string | null;
  audioMode: AudioMode;
  subtitles: SubtitleTrack[];
  subtitlesEnabled: boolean;
  currentSubtitleId: string | null;
  subtitleSettings: SubtitleSettings;
  stats: PlaybackStats;
  previewTime: number | null;
  previewCanvasRef: RefObject<HTMLCanvasElement | null>;
  previewReady: boolean;
  onPanelChange: (panel: ControlPanel) => void;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onSkip: (seconds: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
  onBoostChange: (enabled: boolean) => void;
  onRateChange: (rate: number) => void;
  onFullscreen: () => void;
  onTheater: () => void;
  onPiP: () => void;
  onServerChange: (id: string) => void;
  onOpenRecovery: () => void;
  onQualityChange: (level: number) => void;
  onAudioChange: (id: string) => void;
  onSubtitleChange: (id: string | null) => void;
  onToggleSubtitles: () => void;
  onSubtitleSettings: (settings: SubtitleSettings) => void;
  onPreviewTime: (time: number | null) => void;
}

const iconButton =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-full text-foreground/85 transition duration-200 hover:bg-foreground/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 disabled:pointer-events-none disabled:opacity-35";

function ControlButton({
  label,
  children,
  onClick,
  active,
  disabled,
  className,
}: {
  label: string;
  children: ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <Button variant="ghost"
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        iconButton,
        active &&
          "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground",
        className,
      )}
    >
      {children}
    </Button>
  );
}

function MenuButton({
  label,
  panel,
  currentPanel,
  onPanelChange,
  children,
  className,
}: {
  label: string;
  panel: Exclude<ControlPanel, null>;
  currentPanel: ControlPanel;
  onPanelChange: (panel: ControlPanel) => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Button variant="ghost"
      type="button"
      aria-label={label}
      aria-expanded={currentPanel === panel}
      onClick={() => onPanelChange(currentPanel === panel ? null : panel)}
      className={cn(
        "flex h-9 shrink-0 items-center gap-1.5 rounded-full px-2.5 font-mono text-[10px] font-medium tracking-wide text-foreground/80 transition hover:bg-foreground/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        currentPanel === panel && "bg-foreground/10 text-primary",
        className,
      )}
    >
      {children}
      <ChevronUp
        className={cn("size-3 transition-transform", currentPanel !== panel && "rotate-180")}
      />
    </Button>
  );
}

function PanelShell({
  title,
  eyebrow,
  children,
  wide,
}: {
  title: string;
  eyebrow: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <section
      className={cn(
        "player-menu absolute bottom-[calc(100%+0.85rem)] right-0 z-40 max-h-[min(32rem,65vh)] w-72 overflow-y-auto rounded-lg border border-foreground/10 bg-player-background/95 p-3 text-player-foreground shadow-2xl backdrop-blur-2xl max-sm:right-0 max-sm:w-[min(21rem,calc(100vw-2rem))]",
        wide && "w-[21rem]",
      )}
      role="dialog"
      aria-label={title}
    >
      <div className="mb-3 flex items-end justify-between px-1">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          <h3 className="mt-1 text-sm font-semibold">{title}</h3>
        </div>
        <Settings2 className="size-4 text-muted-foreground" />
      </div>
      {children}
    </section>
  );
}

function SelectRow({
  selected,
  title,
  detail,
  onClick,
  disabled,
}: {
  selected?: boolean;
  title: string;
  detail?: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Button variant="ghost"
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition hover:bg-foreground/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40",
        selected && "bg-primary/10 text-primary",
      )}
    >
      <span>
        <span className="block text-xs font-medium">{title}</span>
        {detail && (
          <span className="mt-0.5 block font-mono text-[9px] text-muted-foreground">{detail}</span>
        )}
      </span>
      {selected && <Check className="size-4" />}
    </Button>
  );
}

export function PlayerControls({
  visible,
  playing,
  buffering,
  currentTime,
  duration,
  buffered,
  volume,
  muted,
  boostEnabled,
  playbackRate,
  fullscreen,
  theaterMode,
  pipAvailable,
  panel,
  status,
  activeServer,
  servers,
  serverHealth,
  qualityLevels,
  currentQuality,
  audioTracks,
  currentAudioTrack,
  audioMode,
  subtitles,
  subtitlesEnabled,
  currentSubtitleId,
  subtitleSettings,
  stats,
  previewTime,
  previewCanvasRef,
  previewReady,
  onPanelChange,
  onTogglePlay,
  onSeek,
  onSkip,
  onVolumeChange,
  onToggleMute,
  onBoostChange,
  onRateChange,
  onFullscreen,
  onTheater,
  onPiP,
  onServerChange,
  onOpenRecovery,
  onQualityChange,
  onAudioChange,
  onSubtitleChange,
  onToggleSubtitles,
  onSubtitleSettings,
  onPreviewTime,
  settingsContent,
}: PlayerControlsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const isEmbed = activeServer?.type === "iframe";
  const safeDuration = Number.isFinite(duration) ? duration : 0;
  const progress = safeDuration > 0 ? (currentTime / safeDuration) * 100 : 0;
  const bufferProgress = safeDuration > 0 ? Math.min(100, (buffered / safeDuration) * 100) : 0;
  const qualityLabel =
    currentQuality === -1
      ? `Auto${stats.resolution !== "—" ? ` · ${stats.resolution.split("×")[1]}p` : ""}`
      : (qualityLevels.find((level) => level.id === currentQuality)?.label ?? "Manual");

  useEffect(() => {
    if (!panel) return;
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) onPanelChange(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onPanelChange(null);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [onPanelChange, panel]);

  const previewLeft =
    previewTime !== null && safeDuration > 0 ? (previewTime / safeDuration) * 100 : 0;

  return (
    <div
      ref={rootRef}
      className={cn(
        "absolute inset-x-3 bottom-3 z-30 transition-all duration-300 sm:inset-x-5 sm:bottom-5",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <div className="player-glass rounded-lg border border-foreground/10 px-3 pb-2 pt-3 shadow-2xl sm:px-4">
        <div className="group/timeline relative mb-2 px-1">
          {previewTime !== null && !isEmbed && (
            <div
              className="pointer-events-none absolute bottom-7 z-20 w-40 -translate-x-1/2 overflow-hidden rounded-lg border border-foreground/15 bg-popover shadow-xl"
              style={{ left: `clamp(5rem, ${previewLeft}%, calc(100% - 5rem))` }}
            >
              <div className="relative aspect-video bg-secondary">
                <canvas
                  ref={previewCanvasRef}
                  width={320}
                  height={180}
                  className={cn(
                    "size-full object-cover transition-opacity",
                    previewReady ? "opacity-100" : "opacity-0",
                  )}
                />
                {!previewReady && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <LoaderCircle className="size-4 animate-spin text-muted-foreground" />
                  </div>
                )}
              </div>
              <p className="bg-popover/95 py-1 text-center font-mono text-[10px] text-foreground">
                {formatTime(previewTime)}
              </p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-1 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-foreground/20 transition-[height] group-hover/timeline:h-1.5">
            <div
              className="absolute inset-y-0 left-0 bg-foreground/25"
              style={{ width: `${bufferProgress}%` }}
            />
            <div
              className="absolute inset-y-0 left-0 bg-primary"
              style={{ width: `${progress}%` }}
            />
          </div>
          <input
            type="range"
            aria-label="Seek through video"
            min={0}
            max={safeDuration || 100}
            step={0.05}
            value={Math.min(currentTime, safeDuration || 100)}
            disabled={isEmbed || safeDuration === 0}
            onChange={(event) => onSeek(Number(event.target.value))}
            onPointerMove={(event) => {
              if (isEmbed || safeDuration === 0) return;
              const bounds = event.currentTarget.getBoundingClientRect();
              onPreviewTime(((event.clientX - bounds.left) / bounds.width) * safeDuration);
            }}
            onPointerLeave={() => onPreviewTime(null)}
            className="player-range relative z-10 h-5 w-full cursor-pointer appearance-none bg-transparent disabled:cursor-not-allowed"
          />
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1 max-sm:[&_button]:size-8 max-sm:[&_button]:p-0">
          <ControlButton
            label={playing ? "Pause video" : "Play video"}
            onClick={onTogglePlay}
            disabled={isEmbed}
          >
            {buffering ? (
              <LoaderCircle className="size-5 animate-spin" />
            ) : playing ? (
              <Pause className="size-5 fill-current" />
            ) : (
              <Play className="size-5 fill-current" />
            )}
          </ControlButton>
          <ControlButton
            label="Rewind 10 seconds"
            onClick={() => onSkip(-10)}
            disabled={isEmbed}
            className="max-sm:hidden"
          >
            <Rewind className="size-[18px]" />
          </ControlButton>
          <ControlButton label="Forward 10 seconds" onClick={() => onSkip(10)} disabled={isEmbed}>
            <FastForward className="size-[18px]" />
          </ControlButton>
          <ControlButton
            label="Forward 85 seconds"
            onClick={() => onSkip(85)}
            disabled={isEmbed}
            className="max-lg:hidden"
          >
            <SkipForward className="size-[18px]" />
          </ControlButton>

          <div className="group/volume ml-0.5 flex items-center max-sm:hidden">
            <ControlButton
              label={muted ? "Unmute (M)" : "Mute (M)"}
              onClick={onToggleMute}
              disabled={isEmbed}
            >
              {muted || volume === 0 ? (
                <VolumeX className="size-[18px]" />
              ) : volume < 0.55 ? (
                <Volume1 className="size-[18px]" />
              ) : (
                <Volume2 className="size-[18px]" />
              )}
            </ControlButton>
            <div className="w-0 overflow-hidden opacity-0 transition-all duration-300 group-hover/volume:w-20 group-hover/volume:opacity-100 group-focus-within/volume:w-20 group-focus-within/volume:opacity-100">
              <Slider
                aria-label="Volume"
                min={0}
                max={boostEnabled ? 2 : 1}
                step={0.01}
                value={[muted ? 0 : volume]}
                onValueChange={([next = 0]) => onVolumeChange(next)}
                className="mx-2 w-16"
              />
            </div>
          </div>

          <div className="ml-2 shrink-0 max-sm:hidden font-mono text-[10px] tabular-nums text-foreground/75 max-sm:ml-1 sm:text-[11px]">
            <span className="text-foreground">{formatTime(currentTime)}</span>
            <span className="mx-1 text-muted-foreground">/</span>
            <span>{formatTime(safeDuration)}</span>
          </div>
          <div className="min-w-2 flex-1" />

          <div className="relative">
            <MenuButton
              label="Streaming server"
              panel="server"
              currentPanel={panel}
              onPanelChange={onPanelChange}
            >
              <Server className="size-4" />
              <span className="max-w-20 truncate max-xl:hidden">
                {activeServer?.shortName ?? activeServer?.name ?? "Server"}
              </span>
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  status === "error"
                    ? "bg-destructive"
                    : status === "retrying" || status === "loading"
                      ? "bg-chart-4"
                      : "bg-primary",
                )}
              />
            </MenuButton>
            {panel === "server" && (
              <PanelShell title="Choose your route" eyebrow="Streaming network">
                <div className="space-y-1">
                  {servers.map((server) => (
                    <SelectRow
                      key={server.id}
                      title={server.name}
                      detail={`${server.type.toUpperCase()} · ${serverHealth[server.id] ?? "unknown"}`}
                      selected={server.id === activeServer?.id}
                      onClick={() => {
                        onServerChange(server.id);
                        onPanelChange(null);
                      }}
                    />
                  ))}
                </div>
                <p className="mt-3 border-t border-foreground/10 px-2 pt-3 text-[10px] leading-relaxed text-muted-foreground">
                  Source failures: choose another mirror or retry.
                </p>
                <Button variant="ghost"
                  type="button"
                  onClick={onOpenRecovery}
                  className="mt-2 w-full rounded-lg px-3 py-2 text-left text-[10px] font-medium text-primary transition hover:bg-primary/10"
                >
                  Open stream recovery
                </Button>
              </PanelShell>
            )}
          </div>

          <div className={cn("relative max-md:[&>button]:hidden", panel === "audio" ? "block" : "max-md:hidden")}>
            <MenuButton
              label="Audio language"
              panel="audio"
              currentPanel={panel}
              onPanelChange={onPanelChange}
            >
              <AudioLines className="size-4" />
              <span className="max-xl:hidden">{audioMode === "dub" ? "Dub" : "Language"}</span>
            </MenuButton>
            {panel === "audio" && (
              <PanelShell title="Audio language" eyebrow="Spoken audio">
                <p className="px-2 pb-2 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                  Language
                </p>
                {audioTracks.length > 0 ? (
                  audioTracks.map((track) => (
                    <SelectRow
                      key={track.id}
                      title={track.label}
                      detail={`${track.language.toUpperCase()} · ${track.mode === "dub" ? "Dubbed" : "Original"}`}
                      selected={track.id === currentAudioTrack}
                      onClick={() => onAudioChange(track.id)}
                    />
                  ))
                ) : (
                  <p className="rounded-lg bg-secondary/70 p-3 text-xs leading-relaxed text-muted-foreground">
                    No switchable audio tracks are reported by this source.
                  </p>
                )}
                <div className="mt-3 border-t border-foreground/10 px-2 pt-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-medium">
                        <Sparkles className="size-3.5 text-primary" /> Audio boost
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Amplify quiet sources up to 200%
                      </p>
                    </div>
                    <Switch
                      checked={boostEnabled}
                      onCheckedChange={onBoostChange}
                      aria-label="Enable 200 percent audio boost"
                    />
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <Volume1 className="size-4 text-muted-foreground" />
                    <Slider
                      aria-label="Boosted volume"
                      min={0}
                      max={boostEnabled ? 2 : 1}
                      step={0.01}
                      value={[volume]}
                      onValueChange={([next = 0]) => onVolumeChange(next)}
                    />
                    <span className="w-9 text-right font-mono text-[10px] text-primary">
                      {Math.round(volume * 100)}%
                    </span>
                  </div>
                </div>
              </PanelShell>
            )}
          </div>

          <ControlButton
            label={subtitlesEnabled ? "Disable captions (C)" : "Enable captions (C)"}
            onClick={onToggleSubtitles}
            active={subtitlesEnabled}
            disabled={isEmbed || subtitles.length === 0}
          >
            {subtitlesEnabled ? (
              <Captions className="size-[19px]" />
            ) : (
              <CaptionsOff className="size-[19px]" />
            )}
          </ControlButton>

          <div className="relative">
            <MenuButton
              label="Subtitle settings"
              panel="subtitles"
              currentPanel={panel}
              onPanelChange={onPanelChange}
              className="max-sm:px-2"
            >
              <Settings2 className="size-4" />
            </MenuButton>
            {panel === "subtitles" && (
              <PanelShell title="Captions & subtitles" eyebrow="Reading comfort" wide>
                <div className="flex gap-1 rounded-lg bg-secondary/70 p-1">
                  <Button variant="ghost"
                    type="button"
                    onClick={() => onSubtitleChange(null)}
                    className={cn(
                      "flex-1 rounded-lg px-3 py-2 text-xs",
                      !subtitlesEnabled && "bg-foreground/10 text-primary",
                    )}
                  >
                    Off
                  </Button>
                  {subtitles.map((track) => (
                    <Button variant="ghost"
                      type="button"
                      key={track.id}
                      onClick={() => onSubtitleChange(track.id)}
                      className={cn(
                        "flex-1 rounded-lg px-3 py-2 text-xs",
                        subtitlesEnabled &&
                          currentSubtitleId === track.id &&
                          "bg-foreground/10 text-primary",
                      )}
                    >
                      {track.label}
                    </Button>
                  ))}
                </div>
                <div className="mt-4 space-y-4 px-1">
                  <div>
                    <div className="mb-2 flex justify-between text-[11px]">
                      <span>Sync offset</span>
                      <span className="font-mono text-primary">
                        {subtitleSettings.offset >= 0 ? "+" : ""}
                        {subtitleSettings.offset.toFixed(1)}s
                      </span>
                    </div>
                    <Slider
                      aria-label="Subtitle synchronization offset"
                      min={-5}
                      max={5}
                      step={0.1}
                      value={[subtitleSettings.offset]}
                      onValueChange={([next = 0]) =>
                        onSubtitleSettings({
                          ...subtitleSettings,
                          offset: Math.round(next * 10) / 10,
                        })
                      }
                    />
                    <div className="mt-1 flex justify-between font-mono text-[8px] text-muted-foreground">
                      <span>ADVANCE</span>
                      <span>DELAY</span>
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-[11px]">Text size</p>
                    <div className="grid grid-cols-4 gap-1">
                      {(["small", "medium", "large", "xlarge"] as SubtitleSize[]).map((size) => (
                        <Button variant="ghost"
                          type="button"
                          key={size}
                          onClick={() => onSubtitleSettings({ ...subtitleSettings, size })}
                          className={cn(
                            "rounded-lg border border-foreground/10 py-2 font-mono text-[9px] uppercase",
                            subtitleSettings.size === size &&
                              "border-primary/50 bg-primary/10 text-primary",
                          )}
                        >
                          {size === "xlarge" ? "XL" : size[0]?.toUpperCase()}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px]">Text color</p>
                    <div className="flex gap-2">
                      {(["white", "yellow", "cyan", "green"] as SubtitleColor[]).map((color) => (
                        <Button variant="ghost"
                          type="button"
                          key={color}
                          aria-label={`${color} subtitles`}
                          onClick={() => onSubtitleSettings({ ...subtitleSettings, color })}
                          className={cn(
                            "size-5 rounded-full border-2 border-background ring-1 ring-foreground/20",
                            `subtitle-swatch-${color}`,
                            subtitleSettings.color === color && "ring-2 ring-primary",
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px]">Background box</p>
                    <Switch
                      checked={subtitleSettings.background}
                      onCheckedChange={(background) =>
                        onSubtitleSettings({ ...subtitleSettings, background })
                      }
                    />
                  </div>
                  {subtitleSettings.background && (
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-muted-foreground">Opacity</span>
                      <Slider
                        min={0}
                        max={1}
                        step={0.05}
                        value={[subtitleSettings.backgroundOpacity]}
                        onValueChange={([next = 0.65]) =>
                          onSubtitleSettings({ ...subtitleSettings, backgroundOpacity: next })
                        }
                      />
                    </div>
                  )}
                  <div>
                    <p className="mb-2 text-[11px]">Position</p>
                    <div className="grid grid-cols-3 gap-1">
                      {(["top", "middle", "bottom"] as SubtitlePosition[]).map((position) => (
                        <Button variant="ghost"
                          type="button"
                          key={position}
                          onClick={() => onSubtitleSettings({ ...subtitleSettings, position })}
                          className={cn(
                            "rounded-lg border border-foreground/10 py-2 text-[10px] capitalize",
                            subtitleSettings.position === position &&
                              "border-primary/50 bg-primary/10 text-primary",
                          )}
                        >
                          {position}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </PanelShell>
            )}
          </div>

          <div className={cn("relative max-sm:[&>button]:hidden", panel === "quality" ? "block" : "max-sm:hidden")}>
            <MenuButton
              label="Playback quality"
              panel="quality"
              currentPanel={panel}
              onPanelChange={onPanelChange}
            >
              <span>{qualityLabel}</span>
            </MenuButton>
            {panel === "quality" && (
              <PanelShell title="Picture quality" eyebrow="Resolution">
                <SelectRow
                  title="Auto"
                  detail="Adapts to your connection"
                  selected={currentQuality === -1}
                  onClick={() => onQualityChange(-1)}
                  disabled={isEmbed}
                />
                {qualityLevels.map((level) => (
                  <SelectRow
                    key={level.id}
                    title={level.height >= 2160 ? `4K · ${level.label}` : level.label}
                    detail={`${Math.round(level.bitrate / 1000).toLocaleString()} kbps`}
                    selected={currentQuality === level.id}
                    onClick={() => onQualityChange(level.id)}
                  />
                ))}
                {qualityLevels.length === 0 && (
                  <p className="p-3 text-xs leading-relaxed text-muted-foreground">
                    Quality levels appear when an adaptive HLS manifest is loaded.
                  </p>
                )}
              </PanelShell>
            )}
          </div>

          <div className={cn("relative max-lg:[&>button]:hidden", panel === "speed" ? "block" : "max-lg:hidden")}>
            <MenuButton
              label="Playback speed"
              panel="speed"
              currentPanel={panel}
              onPanelChange={onPanelChange}
            >
              <Gauge className="size-4" />
              <span>{playbackRate}×</span>
            </MenuButton>
            {panel === "speed" && (
              <PanelShell title="Playback speed" eyebrow="Tempo">
                <div className="grid grid-cols-3 gap-1">
                  {PLAYBACK_RATES.map((rate) => (
                    <Button variant="ghost"
                      type="button"
                      key={rate}
                      onClick={() => onRateChange(rate)}
                      className={cn(
                        "rounded-lg border border-transparent px-2 py-2.5 font-mono text-[11px] hover:bg-foreground/8",
                        playbackRate === rate && "border-primary/40 bg-primary/10 text-primary",
                      )}
                    >
                      {rate === 1 ? "Normal" : `${rate}×`}
                    </Button>
                  ))}
                </div>
                <p className="mt-2 px-2 text-[10px] text-muted-foreground">
                  Pitch preservation is enabled.
                </p>
              </PanelShell>
            )}
          </div>

          <div className={cn("relative max-xl:[&>button]:hidden", panel === "stats" ? "block" : "max-xl:hidden")}>
            <ControlButton
              label="Stats for nerds"
              onClick={() => onPanelChange(panel === "stats" ? null : "stats")}
              active={panel === "stats"}
            >
              <BarChart3 className="size-[18px]" />
            </ControlButton>
            {panel === "stats" && (
              <PanelShell title="Stats for nerds" eyebrow="Live telemetry">
                <dl className="space-y-2 rounded-lg bg-secondary/60 p-3 font-mono text-[10px]">
                  {[
                    ["Resolution", stats.resolution],
                    ["Stream bitrate", `${stats.bitrateKbps.toLocaleString()} kbps`],
                    ["Estimated bandwidth", `${stats.bandwidthKbps.toLocaleString()} kbps`],
                    ["Buffer health", `${stats.bufferSeconds.toFixed(1)} s`],
                    ["Dropped frames", `${stats.droppedFrames} / ${stats.totalFrames}`],
                    [
                      "Live latency",
                      stats.latency === null ? "VOD" : `${stats.latency.toFixed(2)} s`,
                    ],
                    ["Provider", activeServer?.type.toUpperCase() ?? "—"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="text-right text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              </PanelShell>
            )}
          </div>

          <div className="relative">
            <ControlButton
              label="More playback settings"
              onClick={() => onPanelChange(panel === "more" ? null : "more")}
              active={panel === "more"}
            >
              <Settings2 className="size-[18px]" />
            </ControlButton>
            {panel === "more" && (
              <PanelShell title="Playback settings" eyebrow="Preferences">
                {settingsContent && <div className="space-y-2 border-b border-border pb-3 mb-2">{settingsContent}</div>}
                <SelectRow
                  title="Audio language"
                  detail="Tracks and 200% amplification"
                  onClick={() => onPanelChange("audio")}
                />
                <SelectRow
                  title="Picture quality"
                  detail={qualityLabel}
                  onClick={() => onPanelChange("quality")}
                />
                <SelectRow
                  title="Playback speed"
                  detail={`${playbackRate}× · preserved pitch`}
                  onClick={() => onPanelChange("speed")}
                />
                <SelectRow
                  title="Stats for nerds"
                  detail="Buffer, bitrate and frame telemetry"
                  onClick={() => onPanelChange("stats")}
                />
                <SelectRow
                  title="Forward 85 seconds"
                  detail="Seek forward"
                  onClick={() => {
                    onSkip(85);
                    onPanelChange(null);
                  }}
                  disabled={isEmbed}
                />
                <SelectRow
                  title={theaterMode ? "Exit theater mode" : "Theater mode"}
                  onClick={onTheater}
                />
                <SelectRow
                  title="Picture in picture"
                  onClick={onPiP}
                  disabled={!pipAvailable || isEmbed}
                />
              </PanelShell>
            )}
          </div>

          <ControlButton
            label={theaterMode ? "Exit theater mode" : "Theater mode"}
            onClick={onTheater}
            active={theaterMode}
            className="max-lg:hidden"
          >
            {theaterMode ? (
              <Expand className="size-[18px]" />
            ) : (
              <RectangleHorizontal className="size-[18px]" />
            )}
          </ControlButton>
          <ControlButton
            label="Picture in picture"
            onClick={onPiP}
            disabled={!pipAvailable || isEmbed}
            className="max-md:hidden"
          >
            <PictureInPicture2 className="size-[18px]" />
          </ControlButton>
          <ControlButton
            label={fullscreen ? "Exit fullscreen (F)" : "Fullscreen (F)"}
            onClick={onFullscreen}
          >
            {fullscreen ? (
              <Minimize className="size-[18px]" />
            ) : (
              <Maximize className="size-[18px]" />
            )}
          </ControlButton>
        </div>
      </div>
    </div>
  );
}
