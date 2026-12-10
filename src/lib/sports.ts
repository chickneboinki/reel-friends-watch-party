import { z } from "zod";

const embed = z.string().url().refine(value => {
  let url: URL;
  try { url = new URL(value); } catch { return false; }
  if (url.protocol !== "https:" || url.username || url.password) return false;
  return (url.hostname === "taifood-blog.asia" && url.pathname.startsWith("/embed/"))
    || (url.hostname === "embedse.com" && url.pathname.startsWith("/m/"))
    || (url.hostname === "matchora.to" && url.pathname.startsWith("/embed/"));
});
export const SPORTS_PROVIDERS = [{ id: "ppv", label: "PPV" }, { id: "embedse", label: "EmbedSE" }] as const;
export type SportsProvider = typeof SPORTS_PROVIDERS[number]["id"] | "matchora";
const sourceSchema = z.object({ id: z.number(), source_tag: z.string().optional(), locale: z.string().optional(), iframe: embed });
const eventSchema = sourceSchema.extend({
  name: z.string(), tag: z.string().default(""), starts_at: z.number(), ends_at: z.number(),
  always_live: z.union([z.number(), z.boolean()]), substreams: z.array(sourceSchema).default([]),
});
const feedSchema = z.object({ success: z.literal(true), streams: z.array(z.object({ category: z.string(), streams: z.array(z.unknown()) })) });
export type SportsSource = { id: string; label: string; language: string; url: string };
export type SportsEvent = { id: string; provider: SportsProvider; title: string; category: string; league: string; startsAt: number; endsAt: number; channel: boolean; sources: SportsSource[] };
export type SportsFeed = { events: SportsEvent[]; updatedAt: number; error: string | null };
export const sportsFeedSchema = z.object({
  events: z.array(z.object({
    id: z.string(), provider: z.enum(["ppv", "embedse", "matchora"]).default("ppv"), title: z.string(), category: z.string(), league: z.string(),
    startsAt: z.number().finite(), endsAt: z.number().finite(), channel: z.boolean(),
    sources: z.array(z.object({ id: z.string(), label: z.string(), language: z.string(), url: embed })),
  })),
  updatedAt: z.number().finite(), error: z.string().nullable(),
});
export type SportsView = "live" | "upcoming" | "channels";

export function parseSportsFeed(raw: unknown): SportsEvent[] {
  const feed = feedSchema.parse(raw);
  return feed.streams.flatMap(group => {
    // This category also includes cartoons and news, not just sport.
    if (group.category === "24/7 Streams") return [];
    return group.streams.flatMap(rawEvent => {
      const parsed = eventSchema.safeParse(rawEvent);
      if (!parsed.success) return [];
      const event = parsed.data;
      return [{ id: String(event.id), provider: "ppv" as const, title: event.name, category: group.category, league: event.tag,
        startsAt: event.starts_at * 1000, endsAt: event.ends_at * 1000, channel: Boolean(event.always_live),
        sources: [event, ...event.substreams].map(source => ({ id: String(source.id), label: source.source_tag ?? "Alternative stream", language: source.locale ?? "en", url: source.iframe })),
      }];
    });
  });
}

const str = (v: unknown) => typeof v === "string" ? v : typeof v === "number" ? String(v) : "";
const num = (v: unknown) => typeof v === "number" && Number.isFinite(v) ? v : 0;
const list = (raw: unknown, key: string): Record<string, unknown>[] => {
  const r = raw as Record<string, unknown> | null;
  const items = Array.isArray(raw) ? raw : Array.isArray(r?.[key]) ? r[key] : Array.isArray(r?.["data"]) ? r["data"] : [];
  return (items as unknown[]).filter((i): i is Record<string, unknown> => !!i && typeof i === "object");
};
const validEmbed = (url: string) => embed.safeParse(url).success;

export function parseEmbedseFeed(raw: unknown): SportsEvent[] {
  return list(raw, "matches").flatMap(m => {
    const id = str(m["id"]);
    const url = str(m["embed_url"]) || (id ? `https://embedse.com/m/${encodeURIComponent(id)}` : "");
    if (!id || !validEmbed(url)) return [];
    const start = num(m["start"]) * 1000;
    return [{ id: `es-${id}`, provider: "embedse" as const, title: str(m["title"]) || `${str(m["home"])} - ${str(m["away"])}`,
      category: str(m["category"]) || "Sports", league: str(m["league"]), startsAt: start,
      endsAt: num(m["end"]) * 1000 || start + 3 * 3600_000, channel: false,
      sources: [{ id, label: "EmbedSE", language: "en", url }] }];
  });
}

export function parseMatchoraFeed(raw: unknown): SportsEvent[] {
  return list(raw, "events").flatMap(m => {
    const url = str(m["embed_url"]); const id = str(m["id"]);
    if (!id || !validEmbed(url) || m["finished"] === true) return [];
    const start = num(m["kickoff"]) * 1000;
    return [{ id: `mo-${id}`, provider: "matchora" as const, title: `${str(m["home"])} vs ${str(m["away"])}`,
      category: str(m["sport"]) || "Sports", league: str(m["league"]), startsAt: start,
      endsAt: m["live"] === true ? Date.now() + 3600_000 : start + 3 * 3600_000, channel: false,
      sources: [{ id, label: "Matchora", language: "en", url }] }];
  });
}

export function sportsStatus(event: SportsEvent, now: number): "live" | "upcoming" | "ended" | "channel" {
  if (event.channel) return "channel";
  if (event.startsAt > now) return "upcoming";
  if (event.endsAt <= now) return "ended";
  return "live";
}

export function filterSports(events: SportsEvent[], view: SportsView, category: string, search: string, now: number, provider = "") {
  return events.filter(event => (!provider || event.provider === provider) && sportsStatus(event, now) === (view === "channels" ? "channel" : view)
    && (!category || event.category === category)
    && `${event.title} ${event.league}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => a.startsAt - b.startsAt || a.title.localeCompare(b.title));
}