import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/components/fx/Listing";

export const Route = createFileRoute("/anime")({
  head: () => ({ meta: [{ title: "Anime — BirchOS TV" }, { name: "description", content: "Seasonal hits, all-time classics and every episode of popular anime on BirchOS TV." }, { property: "og:title", content: "Anime — BirchOS TV" }, { property: "og:description", content: "Seasonal hits, all-time classics and every episode of popular anime on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Listing hero title="Anime" subtitle="Seasonal hits, all-time classics, and every episode from the anime catalog." searchPlaceholder="Search anime" type="tv" params={{ with_genres: "16", with_original_language: "ja" }} sections={[{ label: "Trending Anime", subtitle: "Most watched Japanese animations and seasonal episodes", path: "/discover/tv", params: { sort_by: "popularity.desc" } }, { label: "Top Rated Anime", subtitle: "All-time classics loved by fans", path: "/discover/tv", params: { sort_by: "vote_average.desc", "vote_count.gte": "300" } }, { label: "New Episodes", subtitle: "Recently aired anime", path: "/discover/tv", params: { sort_by: "first_air_date.desc", "vote_count.gte": "20" } }]} />,
});
