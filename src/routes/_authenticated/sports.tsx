import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Radio, RefreshCw, Search, Trophy, Play, Calendar, Tv } from "lucide-react";
import { Shell } from "@/components/fx/Shell";
import { Button } from "@/components/ui/button";
import { filterSports, SPORTS_PROVIDERS, type SportsView } from "@/lib/sports";
import { readPreferences, savePreferences, usePreferences } from "@/lib/preferences";
import { sportsQueryOptions } from "@/lib/sports.queries";

export const Route = createFileRoute("/_authenticated/sports")({
  head: () => ({ meta: [{ title: "Live Sports — BirchOS TV" }, { name: "description", content: "Live sports, upcoming matches and sports channels on BirchOS TV." }, { property: "og:title", content: "Live Sports — BirchOS TV" }, { property: "og:description", content: "Live sports, upcoming matches and sports channels on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(sportsQueryOptions()),
  pendingComponent: () => <Shell><p role="status" className="py-16 text-muted-foreground">Loading sports…</p></Shell>,
  errorComponent: ({ reset }) => <Shell><div className="py-16 space-y-4"><p role="alert">Sports couldn’t load right now.</p><Button onClick={reset}><RefreshCw />Try again</Button></div></Shell>,
  component: SportsPage,
});

function SportsPage() {
  const { data, refetch, isFetching } = useSuspenseQuery(sportsQueryOptions());
  const [selectedView, setView] = useState<SportsView | null>(null);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const prefs = usePreferences();
  const source = prefs.sportsSource;
  const all = data.events.filter(e => !source || e.provider === source);
  const now = Date.now();
  const view = selectedView ?? (filterSports(all, "live", "", "", now).length ? "live"
    : filterSports(all, "upcoming", "", "", now).length ? "upcoming" : "channels");
  const events = filterSports(all, view, category, search, now);
  const categories = [...new Set(all.map(event => event.category))].sort();
  return <Shell>
    <div className="mx-auto max-w-7xl">
      <header className="mt-9 mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><div className="mb-2 flex items-center gap-2 text-primary"><Radio className="size-4" /><span className="text-xs font-bold uppercase">Match centre</span></div><h1 className="font-display text-4xl sm:text-5xl font-extrabold">Live Sports</h1></div>
        <Button variant="outline" size="icon" title="Refresh sports" aria-label="Refresh sports" disabled={isFetching} onClick={() => void refetch()}><RefreshCw className={isFetching ? "motion-safe:animate-spin" : ""} /></Button>
      </header>
      <div className="flex flex-wrap items-center gap-3 border-y border-border py-4">
        <div className="flex gap-1" role="group" aria-label="Sports schedule">
          {([{ id: "live", label: "Live now", icon: Radio }, { id: "upcoming", label: "Upcoming", icon: Calendar }, { id: "channels", label: "Channels", icon: Tv }] as const).map(tab => <Button key={tab.id} variant={view === tab.id ? "default" : "ghost"} aria-pressed={view === tab.id} onClick={() => setView(tab.id)}><tab.icon /><span>{tab.label}</span></Button>)}
        </div>
        <select aria-label="Source" value={source} onChange={e => savePreferences({ ...readPreferences(), sportsSource: e.target.value })} className="h-9 max-w-full rounded-md border border-border bg-background px-3 text-sm"><option value="">All sources</option>{SPORTS_PROVIDERS.map(p => <option key={p.id} value={p.id}>{p.label} ({data.events.filter(e => e.provider === p.id).length})</option>)}</select>
        <select aria-label="Sport" value={category} onChange={e => setCategory(e.target.value)} className="h-9 max-w-full rounded-md border border-border bg-background px-3 text-sm"><option value="">All sports</option>{categories.map(name => <option key={name}>{name}</option>)}</select>
        <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-md border border-border px-3 sm:max-w-72 sm:ml-auto"><Search className="size-4 shrink-0 text-muted-foreground" /><input data-no-live-search value={search} onChange={e => setSearch(e.target.value)} aria-label="Search sports" placeholder="Team or competition" className="w-full min-w-0 bg-transparent text-sm outline-none" /></label>
      </div>
      {data.error && <p role="alert" className="mt-5 text-destructive">{data.error}</p>}
      <div className="my-6 flex items-center justify-between gap-4"><h2 className="text-xl font-bold">{view === "live" ? "On now" : view === "upcoming" ? "Coming up" : "Sports channels"} <span className="text-sm font-normal text-muted-foreground">{events.length}</span></h2><span className="text-xs text-muted-foreground">{SPORTS_PROVIDERS.find(p => p.id === source)?.label ?? "All sources"} · {new Date(data.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span></div>
      {events.length === 0 ? <p role="status" className="py-12 text-center text-muted-foreground">{search || category ? "No matches for these filters." : view === "live" ? "No live matches right now." : view === "upcoming" ? "No upcoming matches listed yet." : "No sports channels available right now."}</p> : <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map(event => <article key={event.id} className="flex min-h-52 flex-col rounded-lg border border-border bg-secondary/20 p-5">
          <div className="mb-5 flex items-center justify-between gap-3"><span className="flex items-center gap-2 text-xs font-bold text-muted-foreground"><Trophy className="size-4 text-accent" />{event.category}</span><span className="text-xs font-bold text-primary">{view === "live" ? "LIVE" : view === "channels" ? "24/7" : new Date(event.startsAt).toLocaleDateString([], { month: "short", day: "numeric" })}</span></div>
          <h3 className="break-words font-display text-xl font-bold leading-snug">{event.title}</h3>
          <p className="mt-2 mb-5 text-xs text-muted-foreground">{event.league}{view === "upcoming" ? ` · ${new Date(event.startsAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : ` · ${event.sources.length} stream${event.sources.length === 1 ? "" : "s"}`}</p>
          <div className="mt-auto">{view === "upcoming" ? <Button variant="outline" disabled><Calendar />Scheduled</Button> : <Button asChild><Link to="/watch/sports/$id" params={{ id: event.id }}><Play />Watch live</Link></Button>}</div>
        </article>)}
      </div>}
    </div>
  </Shell>;
}