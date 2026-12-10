import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { tmdb } from "@/lib/tmdb.functions";
import { Shell, Status } from "@/components/fx/Shell";

export const Route = createFileRoute("/anime_/$id")({
  head: () => ({ meta: [{ title: "Anime — BirchOS TV" }, { name: "description", content: "Watch this anime on BirchOS TV." }, { property: "og:title", content: "Anime — BirchOS TV" }, { property: "og:description", content: "Watch this anime on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: AnimeLookup,
});

// Anime cards on the copied pages use AniList IDs; look up the matching series and open it.
function AnimeLookup() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let off = false;
    (async () => {
      try {
        const r = await fetch("https://graphql.anilist.co", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query: "query($id:Int){Media(id:$id){format title{english romaji}}}", variables: { id: Number(id) } }) });
        const m = (await r.json())?.data?.Media;
        const names = [m?.title?.english, m?.title?.romaji].filter(Boolean) as string[];
        const movie = m?.format === "MOVIE";
        for (const q of names) {
          const res = await tmdb({ data: { path: movie ? "/search/movie" : "/search/tv", params: { query: q } } });
          const hit = res.results?.[0];
          if (hit && !off) { navigate(movie ? { to: "/movie/$id", params: { id: String(hit.id) }, replace: true } : { to: "/tv/$id", params: { id: String(hit.id) }, replace: true }); return; }
        }
        if (!off) setFailed(true);
      } catch { if (!off) setFailed(true); }
    })();
    return () => { off = true; };
  }, [id, navigate]);
  return <Shell>{failed ? <p className="py-20 text-center text-muted-foreground">We couldn't find this anime. <Link to="/anime" className="underline">Browse anime</Link></p> : <Status />}</Shell>;
}
