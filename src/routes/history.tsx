import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/fx/Shell";
import { ContinueRail } from "@/components/fx/ContinueRail";

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "Watch History — BirchOS TV" }, { name: "description", content: "Pick up where you left off on BirchOS TV." }, { property: "og:title", content: "Watch History — BirchOS TV" }, { property: "og:description", content: "Pick up where you left off on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <Shell><h1 className="text-3xl font-black mt-6">History</h1><ContinueRail className="!px-0" /><p className="mt-6 text-sm text-muted-foreground">Titles you start watching show up here.</p></Shell>,
});
