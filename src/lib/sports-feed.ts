import { parseEmbedseFeed, parseSportsFeed, sportsFeedSchema, type SportsFeed } from "./sports";
import { readPreferences } from "./preferences";

const cacheKey = "birchos_sports_schedule_v1";
const cacheLifetime = 24 * 60 * 60 * 1000;

function cachedSchedule(): SportsFeed | undefined {
  try {
    const raw = window.localStorage.getItem(cacheKey);
    if (!raw) return;
    const parsed = sportsFeedSchema.safeParse(JSON.parse(raw));
    if (parsed.success && parsed.data.events.length && parsed.data.updatedAt <= Date.now()
      && Date.now() - parsed.data.updatedAt < cacheLifetime) return parsed.data;
  } catch { /* Storage can be disabled by the browser. */ }
  return undefined;
}

function rememberSchedule(feed: SportsFeed): SportsFeed {
  if (typeof window !== "undefined" && !feed.error && feed.events.length) {
    try { window.localStorage.setItem(cacheKey, JSON.stringify(feed)); } catch { /* Keep the query's in-memory data. */ }
  }
  return feed;
}

export async function requestSportsSchedule(): Promise<SportsFeed> {
  const response = await fetch("/api/public/sports-feed", {
    headers: { Accept: "application/json" }, signal: AbortSignal.timeout(12_000),
  });
  if (!response.ok) throw new Error(`Sports schedule returned ${response.status}`);
  return sportsFeedSchema.parse(await response.json());
}

// Public schedule only: never send account credentials to the provider.
export async function requestSportsFeed(): Promise<SportsFeed> {
  const response = await fetch("https://api.ppv.st/api/streams", {
    headers: { Accept: "application/json" },
    credentials: "omit",
    redirect: "follow",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Sports feed returned ${response.status}`);
  return { events: parseSportsFeed(await response.json()), updatedAt: Date.now(), error: null };
}

export async function recoverSportsFeed(result: SportsFeed | Promise<SportsFeed>): Promise<SportsFeed> {
  let feed: SportsFeed;
  try {
    feed = await result;
  } catch (error) {
    if (typeof window === "undefined") throw error;
    // Transport failures can reject before the server returns its error feed.
    // This fallback reads only the public schedule, never account data.
    feed = { events: [], updatedAt: Date.now(), error: "The sports provider is unavailable right now. Please try again shortly." };
  }
  if (typeof window === "undefined") return feed;
  if (!feed.error) return rememberSchedule(feed);
  try {
    // A relay viewer must not fall back to a school-blocked external browser request.
    if (readPreferences().sportsProxy === "birch") throw new Error("Sports proxy temporarily unavailable");
    const results = await Promise.allSettled([
      requestSportsFeed(),
      (async (): Promise<SportsFeed> => {
        const response = await fetch("https://api.embedse.com/v1/matches", {
          headers: { Accept: "application/json" }, credentials: "omit", redirect: "follow", signal: AbortSignal.timeout(10_000),
        });
        if (!response.ok) throw new Error(`EmbedSE feed returned ${response.status}`);
        return { events: parseEmbedseFeed(await response.json()), updatedAt: Date.now(), error: null };
      })(),
    ]);
    const events = results.flatMap(result => result.status === "fulfilled" ? result.value.events : []);
    if (!events.length) throw new Error("No sports sources available");
    return rememberSchedule({ events, updatedAt: Date.now(), error: null });
  } catch {
    // Never erase the last successful schedule or make its timestamp look fresh.
    const previous = cachedSchedule();
    if (feed.events.length) return feed;
    return previous ? { ...previous, error: "Showing the last saved schedule. Live updates are temporarily unavailable." } : feed;
  }
}