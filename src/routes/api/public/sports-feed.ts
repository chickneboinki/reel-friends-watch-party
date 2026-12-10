import { createFileRoute } from "@tanstack/react-router";

// Public read-only schedule: no account data, credentials, or caller-controlled URLs.
export const Route = createFileRoute("/api/public/sports-feed")({
  server: {
    handlers: {
      GET: async () => {
        const { fetchSportsFeed } = await import("@/lib/sports.server");
        const feed = await fetchSportsFeed();
        return Response.json(feed, {
          headers: { "Cache-Control": feed.error ? "no-store" : "public, max-age=30, s-maxage=60" },
        });
      },
    },
  },
});