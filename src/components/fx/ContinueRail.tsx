import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { readAll, removeProgress, fmt, type Progress } from "@/lib/progress";

export function ContinueRail({ className = "" }: { className?: string }) {
  const [list, setList] = useState<Progress[]>([]);
  useEffect(() => {
    const load = () => setList(readAll());
    load();
    window.addEventListener("birchos-progress", load);
    window.addEventListener("storage", load);
    return () => { window.removeEventListener("birchos-progress", load); window.removeEventListener("storage", load); };
  }, []);
  if (!list.length) return null;
  return (
    <section className={`relative z-10 px-4 sm:px-8 mt-8 ${className}`} aria-label="Continue watching">
      <h2 className="text-xl font-black text-foreground">Continue Watching <sup className="text-[10px] text-muted-foreground font-semibold">{list.length}</sup></h2>
      <div className="flex gap-3 overflow-x-auto pb-2 mt-4 snap-x">
        {list.map(p => {
          const pct = p.duration ? Math.min(100, (p.time / p.duration) * 100) : 0;
          const inner = (
            <>
              <div className="relative aspect-video rounded-xl overflow-hidden bg-secondary ring-1 ring-border/50">
                {(p.backdrop || p.poster) && <img src={`https://image.tmdb.org/t/p/w500${p.backdrop ?? p.poster}`} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />}
                <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/40 text-3xl">▶</span>
                <div className="absolute bottom-0 inset-x-0 h-1 bg-muted/60"><div className="h-full bg-primary" style={{ width: `${pct}%` }} /></div>
              </div>
              <p className="mt-2 text-[13px] font-semibold truncate text-foreground">{p.title}</p>
              <p className="text-[11px] text-muted-foreground">{p.type === "tv" ? `S${p.s ?? 1} · E${p.e ?? 1} · ` : ""}{p.time > 0 ? `Resume at ${fmt(p.time)}` : "Started"}</p>
            </>
          );
          return (
            <div key={`${p.type}-${p.id}`} className="relative w-[220px] sm:w-[260px] shrink-0 snap-start group">
              {p.type === "tv"
                ? <Link to="/watch/tv/$id" params={{ id: p.id }} search={{ s: p.s ?? 1, e: p.e ?? 1 }} className="block">{inner}</Link>
                : <Link to="/watch/$id" params={{ id: p.id }} className="block">{inner}</Link>}
              <button type="button" aria-label={`Remove ${p.title}`} onClick={() => removeProgress(p.type, p.id)} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-background/70 text-foreground text-xs opacity-0 group-hover:opacity-100">✕</button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
