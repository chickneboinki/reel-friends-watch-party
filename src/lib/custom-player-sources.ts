import { bingeApiUrl } from "@/lib/server-order";

export const CUSTOM_PLAYER_SOURCES = [
  { id: "autoembed", label: "AutoEmbed" },
  { id: "bingeapi", label: "BingeAPI" },
  { id: "vidlink", label: "VidLink Pro" },
  { id: "embed-api", label: "Embed-API" },
  { id: "vidsrc-su", label: "VidSrc SU" },
  { id: "videasy", label: "Videasy" },
  { id: "vidrock", label: "VidRock" },
] as const;
export type CustomPlayerSource = typeof CUSTOM_PLAYER_SOURCES[number]["id"];

export function customPlayerUrl(source: CustomPlayerSource, type: "movie" | "tv", id: string, season = 1, episode = 1): string {
  const suffix = type === "tv" ? `tv/${encodeURIComponent(id)}/${season}/${episode}` : `movie/${encodeURIComponent(id)}`;
  switch (source) {
    case "autoembed": return type === "tv"
      ? `https://autoembed.co/tv/tmdb/${encodeURIComponent(id)}-${season}-${episode}?autoplay=1&auto_play=1`
      : `https://autoembed.co/movie/tmdb/${encodeURIComponent(id)}?autoplay=1&auto_play=1`;
    case "bingeapi": return bingeApiUrl(type, id, season, episode);
    case "vidlink": return `https://vidlink.pro/${suffix}?autoplay=true&nextButton=false`;
    case "embed-api": return `https://embed-api.stream/embed/${suffix}?autoplay=1&auto_play=1`;
    case "vidsrc-su": return `https://vidsrc.su/embed/${suffix}?autoplay=true&autonextepisode=false`;
    case "videasy": return `https://player.videasy.to/${suffix}`;
    case "vidrock": return `https://vidrock.to/${suffix}`;
  }
}

/** Only inspect the current relay tree; never click a provider's play buttons. */
export function findPlayerVideo(win: Window | null, depth = 0): HTMLVideoElement | null {
  if (!win || depth > 4) return null;
  try {
    const videos = Array.from(win.document.querySelectorAll<HTMLVideoElement>("video"));
    const video = videos.find(v => !v.closest(".jw-flag-ads, [data-ad]") && Number.isFinite(v.duration) && v.duration > 0);
    if (video) return video;
    for (const frame of Array.from(win.document.querySelectorAll<HTMLIFrameElement>("iframe"))) {
      const nested = findPlayerVideo(frame.contentWindow, depth + 1);
      if (nested) return nested;
    }
  } catch { /* The provider's own controls remain available for inaccessible frames. */ }
  return null;
}