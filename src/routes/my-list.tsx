import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/fx/Shell";
import { ContinueRail } from "@/components/fx/ContinueRail";

export const Route = createFileRoute("/my-list")({
  head: () => ({ meta: [{ title: "My List — BirchOS TV" }, { name: "description", content: "Your saved titles on BirchOS TV." }, { property: "og:title", content: "My List — BirchOS TV" }, { property: "og:description", content: "Your saved titles on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <Shell><h1 className="text-3xl font-black mt-6">My List</h1><ContinueRail className="!px-0" /><p className="mt-6 text-sm text-muted-foreground">Titles you're watching appear here.</p></Shell>,
});
