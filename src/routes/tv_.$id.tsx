import { createFileRoute } from "@tanstack/react-router";
import { Detail } from "@/components/fx/Detail";

export const Route = createFileRoute("/tv_/$id")({
  head: () => ({ meta: [{ title: "TV Series — BirchOS TV" }, { name: "description", content: "Series details, cast, trailer and episodes on BirchOS TV." }, { property: "og:title", content: "TV Series — BirchOS TV" }, { property: "og:description", content: "Series details, cast, trailer and episodes on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Detail id={Route.useParams().id} type="tv" />,
});
