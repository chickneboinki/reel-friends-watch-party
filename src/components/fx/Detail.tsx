import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { tmdb } from "@/lib/tmdb.functions";
import { Grid, img, Player, Shell, Status } from "./Shell";

const pill = "h-12 px-5 rounded-full border border-border bg-background/40 backdrop-blur font-bold text-sm inline-flex items-center gap-2";

export function Detail({ id, type }: { id: string; type: "movie" | "tv" }) {
  const [tab, setTab] = useState<"more" | "cast" | "details">("more");
  const [trailer, setTrailer] = useState(false);
  const q = useQuery({ queryKey: ["detail", type, id], queryFn: () => tmdb({ data: { path: `/${type}/${id}`, params: { append_to_response: "credits,videos,recommendations" } } }) });
  if (!q.data) return <Shell><Status error={q.error} /></Shell>;
  const d = q.data;
  const title = d.title ?? d.name;
  const yt = d.videos?.results?.find((v: any) => v.site === "YouTube" && v.type === "Trailer") ?? d.videos?.results?.find((v: any) => v.site === "YouTube");
  const rt = d.runtime ? `${Math.floor(d.runtime / 60)}h ${d.runtime % 60}m` : d.number_of_seasons ? `${d.number_of_seasons} Season${d.number_of_seasons > 1 ? "s" : ""}` : "";
  return (
    <Shell bare>
      <section className="relative -mt-14 min-h-[640px] flex items-center">
        {d.backdrop_path && <img src={img(d.backdrop_path, "original")} alt="" className="absolute inset-0 w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="relative w-full px-4 sm:px-10 pt-24 pb-10 flex items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="rounded-full border border-border bg-background/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">{type === "tv" ? "Series" : "Film"}</span>
            <h1 className="mt-5 font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-[0.2em] leading-[1.05]">{title}</h1>
            {d.tagline && <p className="mt-2 text-lg italic text-muted-foreground">{d.tagline}</p>}
            <p className="mt-5 text-sm font-semibold flex flex-wrap gap-2 items-center"><span className="text-primary">★ {d.vote_average?.toFixed(1)}</span>•<span>{(d.release_date ?? d.first_air_date ?? "").slice(0, 4)}</span>•<span>{type === "tv" ? "Series" : "Movie"}</span>{rt && <>•<span>{rt}</span></>}</p>
            <div className="flex flex-wrap gap-2 mt-4">{d.genres?.map((g: any) => <span key={g.id} className="rounded-full border border-border bg-background/40 px-3 py-1 text-xs font-semibold">{g.name}</span>)}</div>
            <p className="mt-5 text-base opacity-90 leading-relaxed">{d.overview}</p>
            <div className="flex flex-wrap gap-3 mt-7">
              {type === "tv"
                ? <Link to="/watch/tv/$id" params={{ id }} search={{ s: 1, e: 1 }} className="h-12 px-7 rounded-full bg-foreground text-background font-bold inline-flex items-center gap-2">▶ Watch Now</Link>
                : <Link to="/watch/$id" params={{ id }} className="h-12 px-7 rounded-full bg-foreground text-background font-bold inline-flex items-center gap-2">▶ Watch Now</Link>}
              <button className={pill}>＋ My List</button>
              {yt && <button onClick={() => setTrailer(true)} className={pill}>▷ Trailer</button>}
              <button aria-label="Share" onClick={() => navigator.clipboard?.writeText(location.href)} className="h-12 w-12 rounded-full border border-border bg-background/40 grid place-items-center">⤴</button>
            </div>
          </div>
          {d.poster_path && <img src={img(d.poster_path, "w500")} alt={title} className="hidden lg:block w-60 rounded-2xl ring-1 ring-border shadow-2xl rotate-2" />}
        </div>
      </section>
      {trailer && yt && (
        <div role="dialog" aria-label="Trailer" className="fixed inset-0 z-[100] bg-background/90 flex items-center justify-center p-4" onClick={() => setTrailer(false)}>
          <div className="w-full max-w-4xl"><Player src={`https://www.youtube-nocookie.com/embed/${yt.key}?autoplay=1`} title="Trailer" /></div>
        </div>
      )}
      <div className="px-4 sm:px-10 pb-16">
        <div role="tablist" className="flex gap-8 mb-6 border-b border-border">
          {(["more", "cast", "details"] as const).map(t => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`pb-3 text-sm font-bold border-b-2 -mb-px ${tab === t ? "border-foreground text-foreground" : "border-transparent text-muted-foreground"}`}>{t === "more" ? "More like this" : t === "cast" ? "Cast" : "Details"}</button>
          ))}
        </div>
        {tab === "more" && <Grid items={d.recommendations?.results ?? []} type={type} />}
        {tab === "cast" && (
          <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 gap-4">
            {(d.credits?.cast ?? []).slice(0, 24).map((c: any) => (
              <div key={c.credit_id} className="text-center">
                <div className="aspect-square rounded-full overflow-hidden bg-secondary">{c.profile_path && <img src={img(c.profile_path, "w185")} alt={c.name} className="w-full h-full object-cover" loading="lazy" />}</div>
                <p className="mt-2 text-xs font-semibold">{c.name}</p><p className="text-xs text-muted-foreground">{c.character}</p>
              </div>
            ))}
          </div>
        )}
        {tab === "details" && (
          <dl className="grid sm:grid-cols-2 gap-4 max-w-3xl text-sm">
            {[["Status", d.status], ["Runtime", rt], ["Language", d.original_language?.toUpperCase()], ["Studios", d.production_companies?.map((c: any) => c.name).join(", ")], ["Tagline", d.tagline]].filter(x => x[1]).map(([k, v]) => <div key={k}><dt className="text-muted-foreground">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
          </dl>
        )}
      </div>
    </Shell>
  );
}
