import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, RefreshCw, Radio } from "lucide-react";
import { Shell } from "@/components/fx/Shell";
import { LiveSportsPlayer } from "@/components/fx/LiveSportsPlayer";
import { Button } from "@/components/ui/button";
import { sportsQueryOptions } from "@/lib/sports.queries";
import { sportsStatus } from "@/lib/sports";

export const Route = createFileRoute("/_authenticated/watch_/sports/$id")({
  head: () => ({ meta: [{ title: "Watch Live Sports — BirchOS TV" }, { name: "description", content: "Watch live matches and select available sports streams on BirchOS TV." }, { property: "og:title", content: "Watch Live Sports — BirchOS TV" }, { property: "og:description", content: "Watch live matches and select available sports streams on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(sportsQueryOptions()),
  pendingComponent: () => <Shell><p role="status" className="py-16 text-muted-foreground">Loading match…</p></Shell>,
  errorComponent: ({ reset }) => <Shell><div className="py-16 space-y-4"><p role="alert">The match couldn’t load.</p><Button onClick={reset}><RefreshCw />Try again</Button></div></Shell>,
  component: SportsWatchPage,
});

function SportsWatchPage() {
  const { id } = Route.useParams();
  const { data, refetch, isFetching } = useSuspenseQuery(sportsQueryOptions());
  const [selected, setSelected] = useState("");
  const [attempt, setAttempt] = useState(0);
  const event = data.events.find(item => item.id === id);
  const source = event?.sources.find(item => item.id === selected) ?? event?.sources[0];
  const status = event ? sportsStatus(event, Date.now()) : "ended";
  return <Shell><div className="mx-auto mt-7 max-w-6xl">
    <Button asChild variant="ghost" className="mb-5"><Link to="/sports"><ArrowLeft />Sports</Link></Button>
    {!event ? <div className="py-12"><h1 className="text-2xl font-bold">Match unavailable</h1><p className="mt-2 text-muted-foreground">This event is no longer listed.</p>{data.error && <p role="alert" className="mt-3 text-destructive">{data.error}</p>}<Button className="mt-5" variant="outline" disabled={isFetching} onClick={() => void refetch()}><RefreshCw />Try again</Button></div> : <>
      <div className="mb-5"><p className="mb-2 flex items-center gap-2 text-xs font-bold text-primary"><Radio className="size-4" />{status === "live" ? "LIVE" : status === "channel" ? "24/7 CHANNEL" : status.toUpperCase()} · {event.category}</p><h1 className="font-display text-2xl sm:text-3xl font-bold break-words">{event.title}</h1><p className="mt-2 text-sm text-muted-foreground">{event.league}</p></div>
      {data.error && <p role="alert" className="mb-4 text-destructive">{data.error}</p>}
      {(status === "live" || status === "channel") && source ? <>
        <LiveSportsPlayer key={`${id}:${source.id}:${attempt}`} src={source.url} title={event.title} />
        <div className="mt-5 flex flex-wrap items-center gap-3"><label className="flex max-w-full flex-wrap items-center gap-3 text-sm font-semibold">Stream<select aria-label="Sports stream" value={source.id} onChange={e => setSelected(e.target.value)} className="h-10 max-w-full rounded-md border border-border bg-background px-3">{event.sources.map(item => <option key={item.id} value={item.id}>{item.label} · {item.language.toUpperCase()}</option>)}</select></label><Button variant="outline" onClick={() => { setAttempt(value => value + 1); void refetch(); }}><RefreshCw />Reload stream</Button></div>
      </> : <p role="status" className="py-12 text-muted-foreground">{status === "upcoming" ? `Starts ${new Date(event.startsAt).toLocaleString()}.` : "This match has ended."}</p>}
    </>}
  </div></Shell>;
}