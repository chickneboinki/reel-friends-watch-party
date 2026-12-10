import { createFileRoute, redirect } from "@tanstack/react-router";

// Old-style episode links (/watch/<show>/<season>/<episode>) open the series player.
export const Route = createFileRoute("/watch_/$id/$s/$e")({
  head: () => ({ meta: [{ title: "Episode Link — BirchOS TV" }, { name: "description", content: "Open the selected BirchOS TV season and episode." }, { property: "og:title", content: "Episode Link — BirchOS TV" }, { property: "og:description", content: "Open the selected BirchOS TV season and episode." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/watch/tv/$id", params: { id: params.id }, search: { s: Number(params.s) || 1, e: Number(params.e) || 1 } });
  },
});
