import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Shell, img } from "@/components/fx/Shell";
import { supabase } from "@/integrations/supabase/client";
import { tmdb } from "@/lib/tmdb.functions";
import { createParty, joinByCode, partyTime, type SavedParty } from "@/lib/party";
import { resolveAnimeDub } from "@/lib/anime-resolver.functions";
import { fmt } from "@/lib/progress";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/party")({
  head: () => ({ meta: [{ title: "Watch Parties — BirchOS TV" }, { name: "description", content: "Join public watch parties or start a private one and watch movies, shows and anime in sync with friends." }, { property: "og:title", content: "Watch Parties — BirchOS TV" }, { property: "og:description", content: "Watch movies, shows and anime together in perfect sync." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Parties,
});

const field = "h-11 w-full rounded-xl border border-border bg-background/60 px-4 text-sm outline-none focus:border-primary transition-colors";
const chip = (on: boolean) => `h-10 flex-1 rounded-lg text-sm font-bold transition-colors ${on ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`;
const isAnime = (r: any) => r?.original_language === "ja" && (r.genre_ids ?? r.genres?.map((g: any) => g.id) ?? []).includes(16);

function Parties() {
  const [creating, setCreating] = useState(false);
  const trending = useQuery({ queryKey: ["list", "/trending/all/week"], queryFn: () => tmdb({ data: { path: "/trending/all/week" } }) });
  const bg = trending.data?.results?.find((r: any) => r.backdrop_path);
  const list = useQuery({ queryKey: ["parties"], refetchInterval: 15000, queryFn: async () => {
    const since = new Date(Date.now() - 12 * 3600e3).toISOString();
    const { data } = await supabase.from("watch_parties").select("*").eq("is_private", false).gte("created_at", since).order("created_at", { ascending: false }).limit(30);
    return data ?? [];
  } });
  return <Shell bare>
    <section className="relative overflow-hidden">
      {bg && <img src={img(bg.backdrop_path, "w1280")} alt="" className="absolute inset-0 size-full object-cover opacity-40" />}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
      <div className="relative px-4 sm:px-6 lg:px-10 pt-20 pb-12 max-w-7xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 backdrop-blur px-3 py-1 text-[11px] font-bold uppercase tracking-widest"><span className="size-2 rounded-full bg-primary animate-pulse" /> {list.data?.length ?? 0} live now</span>
        <h1 className="mt-4 text-5xl sm:text-6xl font-black tracking-tight leading-[0.95]">Watch together.<br /><span className="text-primary">In perfect sync.</span></h1>
        <p className="mt-4 max-w-xl text-muted-foreground">Start a party for any movie, show or anime. The host plays, pauses and skips for everyone, late arrivals jump straight to the live moment, and the chat runs alongside.</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button onClick={() => setCreating(true)} className="h-12 px-7 rounded-full bg-primary text-primary-foreground font-bold shadow-lg hover:scale-[1.02] transition-transform">＋ Create a party</button>
          <JoinCode />
        </div>
      </div>
    </section>
    <div className="px-4 sm:px-6 lg:px-10 pb-16">
      <SavedParties />
      <div className="flex items-end justify-between mt-6 mb-4"><div><h2 className="text-2xl font-black tracking-tight">Live public parties</h2><p className="text-sm text-muted-foreground">Jump in — you'll land at the exact moment everyone's watching.</p></div></div>
      {list.data?.length ? <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.data.map(p => (
        <Link key={p.id} to="/party/$id" params={{ id: p.id }} className="group rounded-2xl overflow-hidden border border-border bg-secondary/30 hover:border-primary/60 transition-colors">
          <div className="relative aspect-video bg-muted">
            {p.poster && <img src={img(p.poster, "w500")} alt="" className="size-full object-cover object-top group-hover:scale-105 transition-transform duration-500" loading="lazy" />}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent" />
            <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${p.playing ? "bg-primary text-primary-foreground" : "bg-background/80 backdrop-blur"}`}>{p.playing ? "● Live" : "❚❚ Paused"}</span>
            {p.media_type === "tv" && <span className="absolute top-3 right-3 rounded-full bg-background/80 backdrop-blur px-2.5 py-1 text-[10px] font-bold">S{p.season} · E{p.episode}{p.anilist_id ? ` · ${p.audio.toUpperCase()}` : ""}</span>}
            <span className="absolute bottom-3 right-3 font-mono text-xs">{fmt(partyTime(p))}</span>
          </div>
          <div className="p-4"><p className="font-bold truncate">{p.title}</p><p className="text-xs text-muted-foreground truncate mt-0.5">{p.name} · hosted by {p.host_name}</p></div>
        </Link>))}</div>
        : <div className="rounded-2xl border border-dashed border-border p-12 text-center"><p className="text-lg font-bold">{list.isLoading ? "Finding parties…" : "No public parties right now"}</p><p className="text-sm text-muted-foreground mt-1">Be the first — start one and invite your friends.</p>{!list.isLoading && <button onClick={() => setCreating(true)} className="mt-5 h-10 px-6 rounded-full bg-primary text-primary-foreground font-bold">Create a party</button>}</div>}
    </div>
    {creating && <CreateParty onClose={() => setCreating(false)} />}
  </Shell>;
}

function JoinCode() {
  const navigate = useNavigate(); const [code, setCode] = useState("");
  const join = async () => {
    try { const id = await joinByCode(code); if (!id) { toast.error("No party with that code"); return; } navigate({ to: "/party/$id", params: { id } }); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Could not join"); }
  };
  return <form onSubmit={e => { e.preventDefault(); void join(); }} className="flex h-12 items-center rounded-full border border-border bg-background/60 backdrop-blur pl-5 pr-1.5">
    <input value={code} onChange={e => setCode(e.target.value.toUpperCase())} maxLength={6} placeholder="PARTY CODE" aria-label="Party code" className="w-32 bg-transparent font-mono font-bold tracking-[0.25em] text-sm outline-none placeholder:text-muted-foreground" />
    <button disabled={code.trim().length < 4} className="h-9 px-5 rounded-full bg-foreground text-background text-sm font-bold disabled:opacity-40">Join</button>
  </form>;
}

function CreateParty({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState(""); const [dq, setDq] = useState(""); const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<any>(null);
  const [s, setS] = useState(1); const [e, setE] = useState(1);
  const [audio, setAudio] = useState<"sub" | "dub">("sub");
  const [priv, setPriv] = useState(false); const [busy, setBusy] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { const t = setTimeout(() => setDq(q.trim()), 250); return () => clearTimeout(t); }, [q]);
  useEffect(() => { const k = (ev: KeyboardEvent) => ev.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  const res = useQuery({ enabled: dq.length > 0, queryKey: ["party-search", dq], queryFn: () => tmdb({ data: { path: "/search/multi", params: { query: dq } } }) });
  const results = (res.data?.results ?? []).filter((r: any) => r.media_type === "movie" || r.media_type === "tv").slice(0, 8);
  const tv = pick?.media_type === "tv";
  const anime = isAnime(pick);
  const show = useQuery({ enabled: tv, queryKey: ["detail", "tv", String(pick?.id)], queryFn: () => tmdb({ data: { path: `/tv/${pick.id}` } }) });
  const seasons = (show.data?.seasons ?? []).filter((x: any) => x.season_number > 0);
  const eps = useQuery({ enabled: tv, queryKey: ["season", pick?.id, s], queryFn: () => tmdb({ data: { path: `/tv/${pick.id}/season/${s}` } }) });
  // Seasons numbered like One Piece (Season 13 = 422-522) have no "E1": pick the season's first episode.
  const epNums: number[] = (eps.data?.episodes ?? []).map((x: any) => Number(x.episode_number));
  useEffect(() => { const first = epNums[0]; if (first !== undefined && !epNums.includes(e)) setE(first); }, [epNums.join(","), e]);
  const ani = useQuery({
    enabled: anime && (!tv || Boolean(show.data)),
    staleTime: 30 * 60_000,
    queryKey: ["anime-dub", pick?.media_type, pick?.id, s, e, eps.data?.episodes?.length ?? 0],
    queryFn: () => resolveAnimeDub({
      data: {
        tmdbId: String(pick.id),
        mediaType: tv ? "tv" : "movie",
        titles: [pick?.original_name, pick?.name, pick?.original_title, pick?.title].filter((x): x is string => Boolean(x)),
        firstAirDate: show.data?.first_air_date ?? pick?.first_air_date ?? pick?.release_date ?? null,
        seasons: seasons.map((x: any) => ({ season_number: Number(x.season_number), episode_count: x.episode_count ?? null, air_date: x.air_date ?? null, name: x.name ?? null })),
        seasonNumber: s,
        episodeNumber: e,
        ...(eps.data?.episodes ? { seasonEpisodes: eps.data.episodes.map((ep: any) => ({ episode_number: Number(ep.episode_number), air_date: ep.air_date ?? null })) } : {}),
      },
    }),
  });
  const choose = (r: any) => { setPick(r); setOpen(false); setQ(r.title ?? r.name); setS(1); setE(1); setAudio("sub"); };
  const go = async () => {
    setBusy(true);
    try {
      const p = await createParty({ media_type: pick.media_type, media_id: String(pick.id), title: pick.title ?? pick.name, poster: pick.backdrop_path ?? pick.poster_path, is_private: priv, ...(tv ? { season: s, episode: e } : {}), ...(anime ? { audio, anilist_id: ani.data?.aniId ?? null } : {}) });
      navigate({ to: "/party/$id", params: { id: p.id } });
    } catch (err) { toast.error(err instanceof Error ? err.message : "Could not create party"); setBusy(false); }
  };
  const step = (n: number, label: string) => <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground mb-2"><span className="text-primary">{n}</span> · {label}</p>;
  return <div className="fixed inset-0 z-[60] grid place-items-center bg-background/80 backdrop-blur-sm p-4" onMouseDown={ev => ev.target === ev.currentTarget && onClose()}>
    <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto no-scrollbar rounded-3xl border border-border bg-background shadow-2xl">
      <div className="relative h-28 overflow-hidden rounded-t-3xl bg-secondary">
        {pick?.backdrop_path && <img src={img(pick.backdrop_path, "w780")} alt="" className="size-full object-cover opacity-60" />}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <p className="absolute bottom-3 left-6 text-2xl font-black tracking-tight">Create a party</p>
        <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 size-9 rounded-full bg-background/70 backdrop-blur font-bold">✕</button>
      </div>
      <div className="p-6 space-y-6">
        <div ref={box} data-no-live-search className="relative">
          {step(1, "What are you watching?")}
          <input autoFocus className={field} placeholder="Search movies, shows or anime…" value={q} onFocus={() => setOpen(true)} onChange={ev => { setQ(ev.target.value); setOpen(true); setPick(null); }} />
          {open && dq && <div className="absolute z-10 mt-2 w-full rounded-xl border border-border bg-background shadow-2xl overflow-hidden">
            {res.isLoading ? <p className="p-4 text-sm text-muted-foreground">Searching…</p> : results.length === 0 ? <p className="p-4 text-sm text-muted-foreground">No titles found</p> : results.map((r: any) => (
              <button key={`${r.media_type}${r.id}`} onClick={() => choose(r)} className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-secondary transition-colors">
                <div className="w-9 aspect-[2/3] rounded-md bg-muted overflow-hidden shrink-0">{r.poster_path && <img src={img(r.poster_path, "w92")} alt="" className="size-full object-cover" />}</div>
                <div className="min-w-0 flex-1"><p className="text-sm font-bold truncate">{r.title ?? r.name}</p><p className="text-xs text-muted-foreground">{isAnime(r) ? "Anime" : r.media_type === "tv" ? "Series" : "Movie"} · {(r.release_date ?? r.first_air_date ?? "").slice(0, 4) || "—"}{r.vote_average ? ` · ★ ${r.vote_average.toFixed(1)}` : ""}</p></div>
              </button>))}
          </div>}
        </div>
        {tv && <div>
          {step(2, "Which episode?")}
          <div className="grid grid-cols-2 gap-3">
            <select value={s} onChange={ev => { setS(+ev.target.value); setE(1); }} className={field}>{(seasons.length ? seasons : [{ season_number: 1, name: "Season 1" }]).map((x: any) => <option key={x.season_number} value={x.season_number}>{x.name}</option>)}</select>
            <select value={e} onChange={ev => setE(+ev.target.value)} className={field}>{(eps.data?.episodes ?? [{ episode_number: 1, name: "" }]).map((x: any) => <option key={x.episode_number} value={x.episode_number}>E{x.episode_number}{x.name ? ` · ${x.name}` : ""}</option>)}</select>
          </div>
        </div>}
        {anime && <div>
          {step(3, "Sub or dub?")}
          <div role="group" aria-label="Anime audio" className="flex gap-1 rounded-xl border border-border p-1">{(["sub", "dub"] as const).map(a => <Button variant="ghost" key={a} onClick={() => setAudio(a)} aria-pressed={audio === a} className={`${chip(audio === a)} uppercase`}>{a === "sub" ? "Sub · Japanese" : "Dub · English"}</Button>)}</div>
        </div>}
        {pick && <div>
          {step(tv ? (anime ? 4 : 3) : 2, "Who can join?")}
          <div className="flex gap-1 rounded-xl border border-border p-1"><button onClick={() => setPriv(false)} className={chip(!priv)}>🌐 Public</button><button onClick={() => setPriv(true)} className={chip(priv)}>🔒 Private · code</button></div>
          <p className="text-xs text-muted-foreground mt-2">{priv ? "Only people with your 6-letter code can join." : "Anyone can find and join it from the Parties page."}</p>
        </div>}
        <button onClick={go} disabled={!pick || busy} className="h-12 w-full rounded-full bg-primary text-primary-foreground font-bold disabled:opacity-40">{busy ? "Starting…" : "Create party"}</button>
      </div>
    </div>
  </div>;
}

function SavedParties() {
  const navigate = useNavigate();
  const saved = useQuery({ queryKey: ["saved-parties"], queryFn: async () => (await supabase.from("saved_parties").select("*").order("created_at", { ascending: false })).data ?? [] });
  if (!saved.data?.length) return null;
  const resume = async (p: SavedParty) => {
    try {
      const n = await createParty({ media_type: p.media_type as "movie" | "tv", media_id: p.media_id, title: p.title, poster: p.poster, is_private: p.is_private, position: p.position, audio: p.audio as "sub" | "dub", anilist_id: p.anilist_id, name: p.name, ...(p.season ? { season: p.season, episode: p.episode ?? 1 } : {}) });
      navigate({ to: "/party/$id", params: { id: n.id } });
    } catch { toast.error("Could not restart the party"); }
  };
  const remove = async (id: string) => { await supabase.from("saved_parties").delete().eq("id", id); void saved.refetch(); };
  return <section className="mt-8">
    <h2 className="text-2xl font-black tracking-tight">Saved parties</h2>
    <p className="text-sm text-muted-foreground mb-4">Pick up exactly where your party left off.</p>
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{saved.data.map(p => (
      <div key={p.id} className="rounded-2xl overflow-hidden border border-border bg-secondary/30">
        <div className="relative aspect-video bg-muted">{p.poster && <img src={img(p.poster, "w500")} alt="" className="size-full object-cover object-top" loading="lazy" />}<div className="absolute inset-0 bg-gradient-to-t from-background via-transparent" /><span className="absolute bottom-3 right-3 rounded-full bg-background/80 backdrop-blur px-2.5 py-1 font-mono text-xs">⏸ {fmt(p.position)}</span>{p.media_type === "tv" && <span className="absolute top-3 right-3 rounded-full bg-background/80 backdrop-blur px-2.5 py-1 text-[10px] font-bold">S{p.season} · E{p.episode}{p.anilist_id ? ` · ${p.audio.toUpperCase()}` : ""}</span>}</div>
        <div className="p-4 flex items-center gap-2"><div className="min-w-0 flex-1"><p className="font-bold truncate">{p.title}</p><p className="text-xs text-muted-foreground truncate">{p.is_private ? "🔒 Private" : "🌐 Public"} · saved {new Date(p.created_at).toLocaleDateString()}</p></div>
          <button onClick={() => resume(p)} className="h-9 px-4 rounded-full bg-primary text-primary-foreground text-sm font-bold">▶ Restart</button>
          <button onClick={() => remove(p.id)} aria-label="Delete saved party" className="h-9 w-9 rounded-full border border-border text-sm">✕</button></div>
      </div>))}</div>
  </section>;
}
