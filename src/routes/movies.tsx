import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/components/fx/Listing";

export const Route = createFileRoute("/movies")({
  head: () => ({ meta: [{ title: "Movies — BirchOS TV" }, { name: "description", content: "Browse trending cinema, award-winning blockbusters, and curated genre collections on BirchOS TV." }, { property: "og:title", content: "Movies — BirchOS TV" }, { property: "og:description", content: "Browse trending cinema, award-winning blockbusters, and curated genre collections on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Listing title="Movies" subtitle="Trending cinema, award-winning blockbusters and curated collections." searchPlaceholder="Search movies" type="movie" sections={[{ label: "Trending Movies", subtitle: "What everyone is watching this week", path: "/trending/movie/week" }, { label: "Popular Movies", subtitle: "Crowd favorites right now", path: "/movie/popular" }, { label: "Top Rated", subtitle: "The highest rated films of all time", path: "/movie/top_rated" }, { label: "Now Playing", subtitle: "Fresh in theaters", path: "/movie/now_playing" }]} />,
});
