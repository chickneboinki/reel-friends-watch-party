import { cn } from "@/lib/utils";
import { activeSubtitleCue } from "./player-utils";
import type { SubtitleCue, SubtitleSettings } from "./types/player";

const sizeClasses = {
  small: "text-xs sm:text-sm",
  medium: "text-sm sm:text-lg",
  large: "text-base sm:text-2xl",
  xlarge: "text-lg sm:text-3xl",
};

export function SubtitleRenderer({
  cues,
  currentTime,
  settings,
  enabled,
  controlsVisible,
}: {
  cues: SubtitleCue[];
  currentTime: number;
  settings: SubtitleSettings;
  enabled: boolean;
  controlsVisible: boolean;
}) {
  const cue = enabled ? activeSubtitleCue(cues, currentTime, settings.offset) : null;
  if (!cue) return null;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-4 z-20 flex justify-center px-2 text-center transition-all duration-300 sm:inset-x-10",
        settings.position === "top" && "top-16 sm:top-20",
        settings.position === "middle" && "top-1/2 -translate-y-1/2",
        settings.position === "bottom" &&
          (controlsVisible ? "bottom-28 sm:bottom-32" : "bottom-10"),
      )}
      aria-live="off"
      data-testid="subtitle-renderer"
    >
      <p
        className={cn(
          "inline max-w-[90%] whitespace-pre-line rounded px-2 py-1 font-medium leading-snug tracking-normal",
          sizeClasses[settings.size],
          `subtitle-text-${settings.color}`,
        )}
        style={{
          backgroundColor: settings.background
            ? `color-mix(in oklab, var(--subtitle-backdrop) ${Math.round(settings.backgroundOpacity * 100)}%, transparent)`
            : "transparent",
        }}
      >
        {cue.text}
      </p>
    </div>
  );
}
