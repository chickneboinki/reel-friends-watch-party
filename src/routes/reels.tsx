import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { tmdb, type TmdbItem } from "@/lib/tmdb.functions";
import { img, Status } from "@/components/fx/Shell";

export const Route = createFileRoute("/reels")({
  head: () => ({ meta: [{ title: "Reels — BirchOS TV" }, { name: "description", content: "Swipe through trailers of trending movies and series on BirchOS TV." }, { property: "og:title", content: "Reels — BirchOS TV" }, { property: "og:description", content: "Swipe through trailers of trending movies and series on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Reels,
});

const side = "flex flex-col items-center gap-1 text-[11px] font-bold";
const circle = "w-12 h-12 rounded-full border border-border bg-background/50 backdrop-blur grid place-items-center text-lg";

function Reels() {
  const router = useRouter();
  const q = useQuery({ queryKey: ["reels"], queryFn: () => tmdb({ data: { path: "/trending/all/day" } }) });
  const items = ((q.data?.results ?? []) as TmdbItem[]).filter(i => i.media_type !== "person" && i.backdrop_path).slice(0, 15);
  const [i, setI] = useState(0);
  const [muted, setMuted] = useState(true);
  const go = (d: number) => setI(x => Math.max(0, Math.min(items.length - 1, x + d)));
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowDown") go(1); if (e.key === "ArrowUp") go(-1); };
    let lock = 0;
    const w = (e: WheelEvent) => { const n = Date.now(); if (n - lock < 700 || Math.abs(e.deltaY) < 20) return; lock = n; go(e.deltaY > 0 ? 1 : -1); };
    window.addEventListener("keydown", k); window.addEventListener("wheel", w);
    return () => { window.removeEventListener("keydown", k); window.removeEventListener("wheel", w); };
  });
  const item = items[i];
  const type = item?.media_type === "tv" ? "tv" : "movie";
  const v = useQuery({ queryKey: ["videos", type, item?.id], enabled: !!item, queryFn: () => tmdb({ data: { path: `/${type}/${item!.id}/videos` } }) });
  const yt = v.data?.results?.find((x: any) => x.site === "YouTube" && x.type === "Trailer") ?? v.data?.results?.find((x: any) => x.site === "YouTube");
  if (!item) return <div className="min-h-screen bg-background text-foreground"><Status error={q.error} /></div>;
  const detail = type === "tv" ? { to: "/tv/$id" as const } : { to: "/movie/$id" as const };
  return (
    <div className="relative h-screen overflow-hidden bg-background text-foreground">
      <img src={img(item.backdrop_path, "w1280")} alt="" className="absolute inset-0 w-full h-full object-cover opacity-25 blur-2xl scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      <header className="relative z-10 flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <button aria-label="Back" onClick={() => router.history.back()} className="w-11 h-11 rounded-full border border-border grid place-items-center">‹</button>
          <span className="text-2xl font-black">🎬 Reels</span><span className="text-xs font-bold text-muted-foreground">{i + 1} / {items.length}</span>
        </div>
        <button aria-label={muted ? "Unmute" : "Mute"} onClick={() => setMuted(m => !m)} className="w-11 h-11 rounded-full border border-border grid place-items-center">{muted ? "🔇" : "🔊"}</button>
      </header>
      <div className="relative z-10 mx-auto w-[min(540px,90vw)] aspect-video rounded-3xl overflow-hidden ring-1 ring-border bg-black">
        {yt ? <iframe key={yt.key + muted} title="Trailer" src={`https://www.youtube-nocookie.com/embed/${yt.key}?autoplay=1&mute=${muted ? 1 : 0}&controls=0&loop=1&playlist=${yt.key}`} allow="autoplay" className="absolute inset-0 w-full h-full border-0" />
          : <img src={img(item.backdrop_path, "w780")} alt="" className="w-full h-full object-cover" />}
      </div>
      <div className="absolute z-10 left-6 sm:left-10 bottom-10 max-w-xl">
        <p className="text-xs font-bold flex items-center gap-2"><span className="rounded-full border border-border px-2 py-0.5 uppercase">{type === "tv" ? "Series" : "Movie"}</span>{(item.release_date ?? item.first_air_date ?? "").slice(0, 4)} <span className="text-primary">★ {item.vote_average?.toFixed(1)}</span></p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight leading-none">{item.title ?? item.name}</h1>
        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{item.overview}</p>
        <div className="flex gap-3 mt-5">
          {type === "tv"
            ? <Link to="/watch/tv/$id" params={{ id: String(item.id) }} search={{ s: 1, e: 1 }} className="h-12 px-7 rounded-full bg-foreground text-background font-bold inline-flex items-center">▶ Watch now</Link>
            : <Link to="/watch/$id" params={{ id: String(item.id) }} className="h-12 px-7 rounded-full bg-foreground text-background font-bold inline-flex items-center">▶ Watch now</Link>}
          <Link {...detail} params={{ id: String(item.id) }} className="h-12 px-6 rounded-full border border-border bg-background/40 font-bold inline-flex items-center">ⓘ Details</Link>
        </div>
      </div>
      <div className="absolute z-10 right-6 top-1/2 -translate-y-1/2 flex items-center gap-6">
        <div className="flex flex-col gap-5">
          <button className={side}><span className={circle}>🔖</span>My List</button>
          <Link {...detail} params={{ id: String(item.id) }} className={side}><span className={circle}>ⓘ</span>Details</Link>
          <button className={side} onClick={() => navigator.clipboard?.writeText(location.origin + (type === "tv" ? "/tv/" : "/movie/") + item.id)}><span className={circle}>⤴</span>Share</button>
        </div>
        <div className="hidden sm:flex flex-col rounded-full border border-border bg-background/40">
          <button aria-label="Previous" onClick={() => go(-1)} className="w-14 h-14 disabled:opacity-30" disabled={i === 0}>⌃</button>
          <button aria-label="Next" onClick={() => go(1)} className="w-14 h-14 disabled:opacity-30" disabled={i === items.length - 1}>⌄</button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-1 bg-primary transition-all" style={{ width: `${((i + 1) / items.length) * 100}%` }} />
    </div>
  );
}
