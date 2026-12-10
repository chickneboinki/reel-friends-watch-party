import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { tmdb } from "@/lib/tmdb.functions";
import { Grid, Shell, Status } from "@/components/fx/Shell";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : "" }),
  head: () => ({ meta: [{ title: "Search — BirchOS TV" }, { name: "description", content: "Search movies, TV series and anime on BirchOS TV." }, { property: "og:title", content: "Search — BirchOS TV" }, { property: "og:description", content: "Search movies, TV series and anime on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const r = useQuery({ queryKey: ["search", q], enabled: !!q, queryFn: () => tmdb({ data: { path: "/search/multi", params: { query: q, include_adult: "false" } } }) });
  return (
    <Shell>
      <h1 className="text-3xl font-black mt-6 mb-6">{q ? `Results for “${q}”` : "Search"}</h1>
      {!q ? <p className="text-muted-foreground">Type a title in the search box above.</p> : r.data ? (r.data.results?.length ? <Grid items={r.data.results} type="movie" /> : <p className="text-muted-foreground">No titles found.</p>) : <Status error={r.error} />}
    </Shell>
  );
}
