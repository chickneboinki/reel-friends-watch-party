import { createFileRoute } from "@tanstack/react-router";
import { Detail } from "@/components/fx/Detail";

export const Route = createFileRoute("/movie_/$id")({
  head: () => ({ meta: [{ title: "Movie — BirchOS TV" }, { name: "description", content: "Movie details, cast, trailer and streaming on BirchOS TV." }, { property: "og:title", content: "Movie — BirchOS TV" }, { property: "og:description", content: "Movie details, cast, trailer and streaming on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Detail id={Route.useParams().id} type="movie" />,
});
