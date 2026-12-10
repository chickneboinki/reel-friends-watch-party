import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { TmdbItem } from "@/lib/tmdb.functions";
import { StreamPlayer } from "./StreamPlayer";
import { AccountAccess } from "./AccountAccess";

export const img = (p?: string | null, size = "w500") => (p ? `https://image.tmdb.org/t/p/${size}${p}` : "");

const nav = [
  ["/", "Home"], ["/movies", "Movies"], ["/tv", "TV"], ["/anime", "Anime"], ["/reels", "Reels"], ["/sports", "Sports"], ["/party", "Parties"],
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0">
      <span className="grid place-items-center w-8 h-8 rounded-[10px] bg-foreground text-background font-display font-extrabold text-sm tracking-[-0.06em]">OS</span>
      <span className="font-display font-extrabold tracking-tight text-lg">Birch<span className="text-accent">OS</span> TV</span>
    </Link>
  );
}

export function Shell({ children, bare }: { children: ReactNode; bare?: boolean | undefined }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); ref.current?.focus(); } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  return (
    <div className="fx-shell min-h-screen bg-background text-foreground font-sans">
      <header className="sticky top-0 z-50 px-3 sm:px-5 pt-2">
        <div className="flex items-center gap-3 rounded-full border border-border/60 bg-background/70 backdrop-blur-xl px-2 pl-3 h-12">
          <Logo />
          <nav className="hidden md:flex gap-0.5 ml-2">
            {nav.map(([to, label]) => (
              <Link key={to} to={to} className="px-3 h-8 inline-flex items-center rounded-full text-[13px] font-semibold text-muted-foreground hover:text-foreground" activeProps={{ className: "bg-secondary !text-foreground" }} activeOptions={{ exact: to === "/" }}>{label}</Link>
            ))}
          </nav>
          <form className="ml-auto min-w-0 flex-1 sm:flex-none sm:w-56" onSubmit={e => { e.preventDefault(); if (q.trim()) navigate({ to: "/search", search: { q: q.trim() } }); }}>
            <label className="flex items-center gap-2 h-9 rounded-full border border-border bg-secondary/60 px-3 text-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input ref={ref} value={q} onChange={e => setQ(e.target.value)} placeholder="Search titles" aria-label="Search" className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-muted-foreground" />
              <kbd className="hidden sm:inline text-[10px] font-mono border border-border rounded px-1.5 py-0.5 text-muted-foreground">Ctrl K</kbd>
            </label>
          </form>
          <ProfileButton />
        </div>
        <nav className="md:hidden flex gap-1 overflow-x-auto mt-2">
          {nav.map(([to, label]) => <Link key={to} to={to} className="px-3 h-8 shrink-0 inline-flex items-center rounded-full text-xs font-semibold bg-secondary/70" activeProps={{ className: "!bg-foreground text-background" }} activeOptions={{ exact: to === "/" }}>{label}</Link>)}
        </nav>
      </header>
      <main className={bare ? "" : "px-4 sm:px-6 lg:px-10 pb-16"}>{children}</main>
    </div>
  );
}

export function Card({ item, type }: { item: TmdbItem; type: "movie" | "tv" }) {
  const t = (item.media_type as "movie" | "tv") ?? type;
  const title = item.title ?? item.name;
  const year = (item.release_date ?? item.first_air_date ?? "").slice(0, 4);
  const inner = (
    <>
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-secondary ring-1 ring-border/50">
        {item.poster_path && <img src={img(item.poster_path, "w342")} alt={title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />}
        {!!item.vote_average && <span className="absolute top-2 left-2 rounded-md bg-background/75 backdrop-blur px-1.5 py-0.5 text-[10px] font-bold"><span className="text-primary">★</span> {item.vote_average.toFixed(1)}</span>}
      </div>
      <p className="mt-2 text-[13px] font-semibold truncate">{title}</p>
      <p className="text-[11px] text-muted-foreground">{year} · {t === "tv" ? "Series" : "Movie"}</p>
    </>
  );
  return t === "tv"
    ? <Link to="/tv/$id" params={{ id: String(item.id) }} className="group block">{inner}</Link>
    : <Link to="/movie/$id" params={{ id: String(item.id) }} className="group block">{inner}</Link>;
}

export function Rail({ title, subtitle, items, type }: { title: string; subtitle?: string | undefined; items: TmdbItem[]; type: "movie" | "tv" }) {
  const list = items.filter(i => i.media_type !== "person");
  return (
    <section className="mt-10">
      <h2 className="text-xl font-black">{title} <sup className="text-[10px] text-muted-foreground font-semibold">{list.length}</sup></h2>
      {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      <div className="flex gap-3 overflow-x-auto pb-2 mt-4 snap-x">
        {list.map(i => <div key={`${i.media_type}-${i.id}`} className="w-[130px] sm:w-[160px] shrink-0 snap-start"><Card item={i} type={type} /></div>)}
      </div>
    </section>
  );
}

export function Grid({ items, type }: { items: TmdbItem[]; type: "movie" | "tv" }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
      {items.filter(i => i.media_type !== "person").map(i => <Card key={`${i.media_type}-${i.id}`} item={i} type={type} />)}
    </div>
  );
}

export function Status({ error }: { error?: unknown }) {
  return <p className="py-20 text-center text-muted-foreground">{error ? "Couldn't load titles right now. Please try again." : "Loading…"}</p>;
}

export function Player({ src, title, frameRef, overlay, onUseSub }: { onUseSub?: () => void; src: string; title: string; frameRef?: { current: HTMLIFrameElement | null }; overlay?: ReactNode }) {
  return <StreamPlayer src={src} title={title} {...(frameRef ? { frameRef } : {})} {...(overlay ? { overlay } : {})} {...(onUseSub ? { onUseSub } : {})} />;
}

export function ProfileButton() {
  return <AccountAccess />;
}
