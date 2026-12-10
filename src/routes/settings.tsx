import { PlaybackPersonalization } from "@/components/fx/PlaybackPersonalization";
import { setPlaybackAutoPrefs } from "@/lib/playback-automation";
import { AdminAccess } from "@/components/fx/AdminAccess";
import { createFileRoute } from "@tanstack/react-router";
import { Palette, Network, RotateCcw, Check, Play } from "lucide-react";
import { Shell } from "@/components/fx/Shell";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { ACCENTS, DEFAULT_PREFERENCES, savePreferences, usePreferences } from "@/lib/preferences";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [
    { title: "Settings — BirchOS TV" }, { name: "description", content: "Your saved BirchOS TV playback, language, subtitle, appearance and connection preferences." },
    { property: "og:title", content: "Settings — BirchOS TV" }, { property: "og:description", content: "Your saved BirchOS TV playback, language, subtitle, appearance and connection preferences." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }), component: Settings,
});

function Settings() {
  const prefs = usePreferences();
  return <Shell><div className="max-w-3xl mx-auto py-10">
    <div className="flex items-center justify-between gap-4 mb-8"><h1 className="text-3xl font-display font-bold">Settings</h1>
      <Button variant="ghost" size="icon" title="Reset settings" aria-label="Reset settings" onClick={() => { savePreferences(DEFAULT_PREFERENCES); setPlaybackAutoPrefs({ autoSkipIntro: false, autoSkipOutro: false, autoNextEpisode: false, autoReFullscreen: false }); }}><RotateCcw /></Button>
    </div>
    <Tabs defaultValue="playback">
      <TabsList className="mb-6 bg-secondary"><TabsTrigger value="playback"><Play className="size-4 mr-2" />Playback</TabsTrigger><TabsTrigger value="personalization"><Palette className="size-4 mr-2" />Personalization</TabsTrigger><TabsTrigger value="proxy"><Network className="size-4 mr-2" />Proxy</TabsTrigger></TabsList>
      <TabsContent value="playback"><PlaybackPersonalization /></TabsContent>
      <TabsContent value="personalization" className="space-y-8">
        <section><h2 className="text-lg font-semibold mb-4">Accent color</h2><div className="flex flex-wrap gap-4">
          {ACCENTS.map(accent => <div key={accent} className="text-center"><Button variant="outline" size="icon" className={`accent-swatch swatch-${accent} size-11 rounded-full ${prefs.accent === accent ? "ring-2 ring-ring ring-offset-2 ring-offset-background" : ""}`} aria-label={`${accent} accent`} aria-pressed={prefs.accent === accent} title={accent} onClick={() => savePreferences({ ...prefs, accent })}>{prefs.accent === accent && <Check />}</Button><p className="mt-2 text-xs capitalize text-muted-foreground">{accent}</p></div>)}
        </div></section>
        <section className="border-t border-border pt-6"><h2 className="text-lg font-semibold mb-4">Appearance</h2><div className="flex gap-3">{(["midnight", "charcoal"] as const).map(appearance => <Button key={appearance} variant={prefs.appearance === appearance ? "default" : "outline"} aria-pressed={prefs.appearance === appearance} className="capitalize" onClick={() => savePreferences({ ...prefs, appearance })}>{appearance}</Button>)}</div></section>
        <section className="flex items-center justify-between border-t border-border pt-6"><label htmlFor="motion" className="font-semibold">Animations</label><Switch id="motion" checked={prefs.motion} onCheckedChange={motion => savePreferences({ ...prefs, motion })} /></section>
      </TabsContent>
      <TabsContent value="proxy"><h2 className="text-lg font-semibold mb-4">Player connection</h2>
        <div className="space-y-3">{([{ key: "proxy", label: "Movies, TV & Anime proxy" }, { key: "sportsProxy", label: "Sports proxy" }] as const).map(({ key, label }) => <div key={key} className="flex items-center justify-between gap-3 border-b border-border py-4"><label htmlFor={key} className="font-semibold">{label}</label><Switch id={key} checked={prefs[key] === "birch"} onCheckedChange={enabled => savePreferences({ ...prefs, [key]: enabled ? "birch" : "none" })} /></div>)}</div>
        <p className="text-sm text-muted-foreground mt-5">Some sources may refuse protected playback or proxy connections. Proxy playback may increase loading time.</p>
      </TabsContent>
    </Tabs>
    <AdminAccess />
  </div></Shell>;
}