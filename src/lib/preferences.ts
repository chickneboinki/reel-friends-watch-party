import { useEffect, useState } from "react";
import { getActiveProfile } from "./profiles";

export const ACCENTS = ["gold", "blue", "mint", "rose", "violet"] as const;
export type Preferences = { accent: typeof ACCENTS[number]; appearance: "midnight" | "charcoal"; motion: boolean; proxy: "none" | "birch"; sportsProxy: "none" | "birch"; sportsSource: string };
export const DEFAULT_PREFERENCES: Preferences = { accent: "gold", appearance: "midnight", motion: true, proxy: "none", sportsProxy: "birch", sportsSource: "" };
export function normalizePreferences(value: unknown): Preferences {
  const p = value && typeof value === "object" ? value as Record<string, unknown> : {};
  return {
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
    const load = () => setPrefs(readPreferences());
    load();
    for (const event of ["birchos-settings", "birchos-profile", "storage"]) window.addEventListener(event, load);
    return () => { for (const event of ["birchos-settings", "birchos-profile", "storage"]) window.removeEventListener(event, load); };
  }, []);
  return prefs;
}

// No popup or top-navigation permissions, even when a source requests them.
export const PLAYER_SANDBOX = "allow-scripts allow-same-origin allow-forms allow-presentation";