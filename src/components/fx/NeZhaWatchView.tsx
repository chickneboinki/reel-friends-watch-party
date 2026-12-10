import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ExternalLink, Film, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { neZhaProviders, neZhaWatchUrl, type WatchAvailability } from "@/lib/legal-watch";
import { tmdb } from "@/lib/tmdb.functions";
import { Shell } from "./Shell";

export function NeZhaWatchView() {
  // Explicit default, not a claim about the viewer's location; never persisted.
  const [region, setRegion] = useState("US");
  const availability = useQuery({
    queryKey: ["legal-watch", 615453],
    queryFn: async () => await tmdb({ data: { path: "/movie/615453/watch/providers" } }) as WatchAvailability,
    staleTime: 5 * 60_000,
    retry: 1,
  });
  const countries = useQuery({
    queryKey: ["watch-countries"],
    queryFn: async () => await tmdb({ data: { path: "/configuration/countries" } }) as Array<{ iso_3166_1: string; english_name: string }>,
    staleTime: 24 * 60 * 60_000,
  });
  const groups = neZhaProviders(availability.data, region);
  const regions = countries.data ?? [
    { iso_3166_1: "US", english_name: "United States" },
    { iso_3166_1: "CA", english_name: "Canada" },
    { iso_3166_1: "GB", english_name: "United Kingdom" },
  ];

  return <Shell>
    <main className="mx-auto max-w-5xl py-6 sm:py-10">
      <Button asChild variant="outline" size="sm"><Link to="/movie/$id" params={{ id: "615453" }}>← Back to Details</Link></Button>
      <h1 className="mt-6 font-display text-3xl font-extrabold sm:text-5xl">Ne Zha <span className="text-lg font-sans text-muted-foreground">(2019)</span></h1>
      <p className="mt-2 text-sm text-muted-foreground">Animation · 1h 50m</p>
      <section aria-label="Playback availability" className="mt-6 border-y border-border bg-secondary/30 px-4 py-8 sm:px-6">
        <Film className="size-8 text-primary" aria-hidden="true" />
        <h2 className="mt-3 text-xl font-bold">No verified licensed stream inside BirchOS TV</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">Watch the 2019 film on an official service below. Playback opens on that service; availability, ads, payment and sign-in depend on your country and provider.</p>
      </section>
      <section aria-label="Official viewing options" className="py-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-bold">Where to watch</h2>
          <div className="flex items-center gap-2">
            <label htmlFor="watch-country" className="text-sm text-muted-foreground">Country</label>
            <select id="watch-country" value={region} onChange={event => setRegion(event.target.value)} className="h-10 max-w-48 rounded-md border border-border bg-background px-2 text-sm text-foreground">
              {[...regions].sort((a, b) => a.english_name.localeCompare(b.english_name)).map(country => <option key={country.iso_3166_1} value={country.iso_3166_1}>{country.english_name}</option>)}
            </select>
            <Button variant="outline" size="icon" aria-label="Refresh availability" title="Refresh availability" disabled={availability.isFetching} onClick={() => void availability.refetch()}><RefreshCw className={availability.isFetching ? "animate-spin motion-reduce:animate-none" : ""} /></Button>
          </div>
        </div>
        <div aria-live="polite">
          {availability.isPending ? <p className="py-6 text-muted-foreground">Checking official availability…</p>
            : availability.isError ? <p role="alert" className="py-6 text-muted-foreground">Couldn’t check availability right now. Refresh or check the official listings below.</p>
            : !groups.length ? <p className="py-6 text-muted-foreground">No official provider is currently listed for this country. Check the listings again later or select another country.</p>
            : groups.map(group => <div key={group.kind} className="border-b border-border py-5">
              <h3 className="mb-3 text-sm font-bold">{group.label}</h3>
              <div className="flex flex-wrap gap-2">{group.providers.map(provider => <Button asChild variant={group.kind === "ads" || group.kind === "free" ? "default" : "outline"} key={provider.provider_id} className="max-w-full h-auto min-h-10 whitespace-normal text-left">
                <a href={neZhaWatchUrl(region, provider.provider_id)} target="_blank" rel="noopener noreferrer">{provider.provider_name}<ExternalLink className="size-4 shrink-0" /><span className="sr-only"> (opens official viewing options in a new tab)</span></a>
              </Button>)}</div>
            </div>)}
        </div>
        <Button asChild variant="outline" className="mt-5"><a href={neZhaWatchUrl(region)} target="_blank" rel="noopener noreferrer">Check all official listings<ExternalLink className="size-4" /></a></Button>
        <p className="mt-3 text-xs text-muted-foreground">Availability data: TMDB / JustWatch. Listings are not a guarantee of playback in your location.</p>
      </section>
    </main>
  </Shell>;
}