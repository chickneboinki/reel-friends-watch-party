import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LANGUAGES, savePreferences, usePreferences } from "@/lib/preferences";
import { setPlaybackAutoPrefs, usePlaybackAutoPrefs } from "@/lib/playback-automation";
import { PictureControls } from "./PictureControls";
import type { SubtitleSettings } from "@/components/player/types/player";

function Choice({ label, value, options, onChange }: { label: string; value: string; options: readonly { code: string; label: string }[]; onChange: (value: string) => void }) {
  return <div className="grid gap-2"><label className="text-sm font-medium">{label}</label><Select value={value} onValueChange={onChange}><SelectTrigger aria-label={label}><SelectValue /></SelectTrigger><SelectContent>{options.map(x => <SelectItem key={x.code} value={x.code}>{x.label}</SelectItem>)}</SelectContent></Select></div>;
}
export function PlaybackPersonalization() {
  const prefs = usePreferences();
  const auto = usePlaybackAutoPrefs();
  const subtitle = (patch: Partial<SubtitleSettings>) => savePreferences({ ...prefs, subtitleSettings: { ...prefs.subtitleSettings, ...patch } });
  return <div className="space-y-6">
    <section><h2 className="text-lg font-semibold mb-3">Playback</h2>
      <div className="flex items-center justify-between gap-4 border-b border-border py-3"><label htmlFor="auto-start">Auto-start player</label><Switch id="auto-start" checked={prefs.autoStart} onCheckedChange={autoStart => savePreferences({ ...prefs, autoStart })} /></div>
      {([{ key: "autoSkipIntro", label: "Auto-skip intro" }, { key: "autoSkipOutro", label: "Auto-skip outro" }, { key: "autoNextEpisode", label: "Auto-play next episode" }, { key: "autoReFullscreen", label: "Keep fullscreen between episodes" }] as const).map(({ key, label }) => <div key={key} className="flex items-center justify-between gap-4 border-b border-border py-3"><label htmlFor={key}>{label}</label><Switch id={key} checked={Boolean(auto[key])} onCheckedChange={enabled => setPlaybackAutoPrefs({ [key]: enabled })} /></div>)}
      <p className="mt-3 text-xs text-muted-foreground">Auto-start depends on browser permissions. Skipping requires available intro/outro times or supported provider controls.</p>
    </section>
    <section className="space-y-4"><h2 className="text-lg font-semibold">Picture</h2><p className="text-xs text-muted-foreground">Saved for the current profile and applied to every movie, show, dub and sub.</p><PictureControls /></section>
    <section className="space-y-4"><h2 className="text-lg font-semibold">Language & subtitles</h2>
      <Choice label="Preferred spoken language" value={prefs.audioLanguage} options={LANGUAGES} onChange={audioLanguage => savePreferences({ ...prefs, audioLanguage })} />
      <p className="text-xs text-muted-foreground">Available audio languages vary by source. These settings do not translate or create dubbed audio.</p>
      <div className="flex items-center justify-between gap-4"><label htmlFor="preferred-captions">Subtitles on by default</label><Switch id="preferred-captions" checked={prefs.subtitlesEnabled} onCheckedChange={subtitlesEnabled => savePreferences({ ...prefs, subtitlesEnabled })} /></div>
      <Choice label="Preferred subtitle language" value={prefs.subtitleLanguage} options={LANGUAGES.filter(x => x.code !== "original")} onChange={subtitleLanguage => savePreferences({ ...prefs, subtitleLanguage })} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Choice label="Subtitle size" value={prefs.subtitleSettings.size} options={[{ code: "small", label: "Small" }, { code: "medium", label: "Medium" }, { code: "large", label: "Large" }, { code: "xlarge", label: "Extra large" }]} onChange={value => { if (value === "small" || value === "medium" || value === "large" || value === "xlarge") subtitle({ size: value }); }} />
        <Choice label="Subtitle color" value={prefs.subtitleSettings.color} options={[{ code: "white", label: "White" }, { code: "yellow", label: "Yellow" }, { code: "cyan", label: "Cyan" }, { code: "green", label: "Green" }]} onChange={value => { if (value === "white" || value === "yellow" || value === "cyan" || value === "green") subtitle({ color: value }); }} />
        <Choice label="Subtitle position" value={prefs.subtitleSettings.position} options={[{ code: "bottom", label: "Bottom" }, { code: "middle", label: "Middle" }, { code: "top", label: "Top" }]} onChange={value => { if (value === "bottom" || value === "middle" || value === "top") subtitle({ position: value }); }} />
        <div className="flex items-center justify-between gap-4"><label htmlFor="caption-background">Subtitle background</label><Switch id="caption-background" checked={prefs.subtitleSettings.background} onCheckedChange={background => subtitle({ background })} /></div>
      </div>
      <div className="space-y-3"><label className="text-sm" htmlFor="caption-opacity">Background opacity · {Math.round(prefs.subtitleSettings.backgroundOpacity * 100)}%</label><Slider id="caption-opacity" aria-label="Subtitle background opacity" min={0} max={100} step={5} value={[prefs.subtitleSettings.backgroundOpacity * 100]} onValueChange={values => { const value = values[0]; if (value !== undefined) subtitle({ backgroundOpacity: value / 100 }); }} /></div>
      <div className="space-y-3"><label className="text-sm" htmlFor="caption-delay">Subtitle delay · {prefs.subtitleSettings.offset}s</label><Slider id="caption-delay" aria-label="Subtitle delay" min={-10} max={10} step={0.5} value={[prefs.subtitleSettings.offset]} onValueChange={values => { const value = values[0]; if (value !== undefined) subtitle({ offset: value }); }} /></div>
    </section>
  </div>;
}
