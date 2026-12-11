import { useEffect, useState } from "react";
import { getActiveProfile } from "./profiles";
import { DEFAULT_SUBTITLE_SETTINGS, type SubtitleSettings } from "@/components/player/types/player";

export const LANGUAGES = [
  { code: "original", label: "Original audio" }, { code: "en", label: "English" },
  { code: "es", label: "Spanish" }, { code: "fr", label: "French" }, { code: "de", label: "German" },
  { code: "it", label: "Italian" }, { code: "pt", label: "Portuguese" }, { code: "ja", label: "Japanese" },
  { code: "ko", label: "Korean" }, { code: "zh", label: "Chinese" }, { code: "ar", label: "Arabic" },
  { code: "hi", label: "Hindi" }, { code: "ru", label: "Russian" },
] as const;
export function languageMatches(actual: string, preferred: string): boolean {
  const aliases: Record<string, string> = { eng: "en", spa: "es", fra: "fr", fre: "fr", deu: "de", ger: "de", ita: "it", por: "pt", jpn: "ja", kor: "ko", zho: "zh", chi: "zh", ara: "ar", hin: "hi", rus: "ru" };
  const base = actual.toLowerCase().split(/[-_]/)[0] ?? "";
  return (aliases[base] ?? base) === preferred;
}
/** Providers may ignore unsupported preferences; do not pretend to control inaccessible frames. */
export function withPlaybackPreferences(src: string, prefs: Pick<Preferences, "autoStart" | "subtitlesEnabled" | "subtitleLanguage">): string {
  try {
    const url = new URL(src);
    if (/youtube/.test(url.hostname)) return src;
    url.searchParams.set("autoplay", prefs.autoStart ? "1" : "0");
    if (url.searchParams.has("auto_play")) url.searchParams.set("auto_play", prefs.autoStart ? "1" : "0");
    if (url.hostname === "vidlink.pro") url.searchParams.set("primarylang", prefs.subtitlesEnabled ? prefs.subtitleLanguage : "off");
    return url.toString();
  } catch { return src; }
}
export type Picture = { brightness: number; contrast: number; saturation: number };
export const DEFAULT_PICTURE: Picture = { brightness: 100, contrast: 100, saturation: 100 };
const pct = (v: unknown) => typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(200, Math.round(v))) : 100;
export function pictureFilter(p: Picture): string {
  return p.brightness === 100 && p.contrast === 100 && p.saturation === 100 ? "none" : `brightness(${p.brightness}%) contrast(${p.contrast}%) saturate(${p.saturation}%)`;
}
export const ACCENTS = ["gold", "blue", "mint", "rose", "violet"] as const;
export type Preferences = { accent: typeof ACCENTS[number]; appearance: "midnight" | "charcoal"; motion: boolean; proxy: "none" | "birch"; sportsProxy: "none" | "birch"; sportsSource: string; autoStart: boolean; audioLanguage: string; subtitleLanguage: string; subtitlesEnabled: boolean; subtitleSettings: SubtitleSettings; picture: Picture };
export const DEFAULT_PREFERENCES: Preferences = { accent: "gold", appearance: "midnight", motion: true, proxy: "none", sportsProxy: "birch", sportsSource: "", autoStart: false, audioLanguage: "original", subtitleLanguage: "en", subtitlesEnabled: false, subtitleSettings: DEFAULT_SUBTITLE_SETTINGS, picture: DEFAULT_PICTURE };
export function normalizePreferences(value: unknown): Preferences {
  const p = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const raw = p["subtitleSettings"];
  const settings = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
  return {
    autoStart: p["autoStart"] === true,
    audioLanguage: LANGUAGES.some(x => x.code === p["audioLanguage"]) ? String(p["audioLanguage"]) : "original",
    subtitleLanguage: LANGUAGES.some(x => x.code === p["subtitleLanguage"] && x.code !== "original") ? String(p["subtitleLanguage"]) : "en",
    subtitlesEnabled: p["subtitlesEnabled"] === true,
    subtitleSettings: {
      size: (["small", "medium", "large", "xlarge"] as const).find(x => x === settings["size"]) ?? "medium",
      color: (["white", "yellow", "cyan", "green"] as const).find(x => x === settings["color"]) ?? "white",
      position: (["bottom", "middle", "top"] as const).find(x => x === settings["position"]) ?? "bottom",
      background: settings["background"] !== false,
      backgroundOpacity: typeof settings["backgroundOpacity"] === "number" ? Math.max(0, Math.min(1, settings["backgroundOpacity"])) : 0.65,
      offset: typeof settings["offset"] === "number" && Number.isFinite(settings["offset"]) ? Math.max(-30, Math.min(30, settings["offset"])) : 0,
    },
    picture: (() => { const raw = p["picture"]; const x = raw && typeof raw === "object" ? raw as Record<string, unknown> : {}; return { brightness: pct(x["brightness"]), contrast: pct(x["contrast"]), saturation: pct(x["saturation"]) }; })(),
    accent: ACCENTS.find(a => a === p["accent"]) ?? "gold",
    appearance: p["appearance"] === "charcoal" ? "charcoal" : "midnight",
    motion: p["motion"] !== false,
    proxy: p["proxy"] === "birch" ? "birch" : "none",
    sportsProxy: p["sportsProxy"] === "none" ? "none" : "birch",
    sportsSource: ["ppv", "embedse"].includes(String(p["sportsSource"])) ? String(p["sportsSource"]) : "",
  };
}
function key() { return `birchos.settings.${getActiveProfile()?.id ?? "default"}`; }
export function readPreferences(): Preferences {
  try { return normalizePreferences(JSON.parse(localStorage.getItem(key()) ?? "null")); } catch { return { ...DEFAULT_PREFERENCES }; }
}
export function savePreferences(p: Preferences) {
  localStorage.setItem(key(), JSON.stringify(normalizePreferences(p)));
  window.dispatchEvent(new Event("birchos-settings"));
}
export function usePreferences() {
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFERENCES);
  useEffect(() => {
    const load = () => { const next = readPreferences(); document.documentElement.style.setProperty("--video-picture", pictureFilter(next.picture)); document.documentElement.style.setProperty("--video-picture-chain", pictureFilter(next.picture) === "none" ? "" : pictureFilter(next.picture)); setPrefs(next); };
    load();
    for (const event of ["birchos-settings", "birchos-profile", "storage"]) window.addEventListener(event, load);
    return () => { for (const event of ["birchos-settings", "birchos-profile", "storage"]) window.removeEventListener(event, load); };
  }, []);
  return prefs;
}

// No popup or top-navigation permissions, even when a source requests them.
export const PLAYER_SANDBOX = "allow-scripts allow-same-origin allow-forms allow-presentation";