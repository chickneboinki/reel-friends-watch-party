import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Listing } from "@/components/fx/Listing";

export const Route = createFileRoute("/tv")({
  head: () => ({ meta: [{ title: "TV Series — BirchOS TV" }, { name: "description", content: "Prestige drama, binge-worthy sci-fi and acclaimed TV series on BirchOS TV." }, { property: "og:title", content: "TV Series — BirchOS TV" }, { property: "og:description", content: "Prestige drama, binge-worthy sci-fi and acclaimed TV series on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: TvPage,
});

function TvPage() {
  useEffect(() => {
    document.documentElement.classList.add("no-scrollbar");
    return () => document.documentElement.classList.remove("no-scrollbar");
  }, []);
  return <Listing title="TV Series" subtitle="Prestige drama, binge-worthy sci-fi, and critically acclaimed episodic television." searchPlaceholder="Search TV series" type="tv" sections={[{ label: "Trending TV", subtitle: "Most watched series across the network today", path: "/trending/tv/week" }, { label: "Popular TV", subtitle: "Binge-worthy crowd favorites and cultural phenomena", path: "/tv/popular" }, { label: "Top Rated TV", subtitle: "The highest rated series of all time", path: "/tv/top_rated" }, { label: "On The Air", subtitle: "New episodes airing this week", path: "/tv/on_the_air" }]} />;
}
