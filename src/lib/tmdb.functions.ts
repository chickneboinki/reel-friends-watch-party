import { createServerFn } from "@tanstack/react-start";
import { isNeZhaQuery, NE_ZHA_MOVIE_IDS } from "./movie-identity";

export type TmdbItem = {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  overview?: string;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: string;
};

export const tmdb = createServerFn({ method: "GET" })
  .inputValidator((d: { path: string; params?: Record<string, string> }) => {
    if (!/^\/[a-z0-9/_]+$/i.test(d.path)) throw new Error("Bad path");
    return d;
  })
  .handler(async ({ data }) => {
    const key = process.env["TMDB_API_KEY"];
    if (!key) throw new Error("TMDB_API_KEY missing");
    if (data.path === "/search/multi" && isNeZhaQuery(data.params?.["query"] ?? "")) {
      const films = await Promise.all(NE_ZHA_MOVIE_IDS.map(async id => {
        const filmUrl = new URL(`https://api.themoviedb.org/3/movie/${id}`);
        if (key.length <= 40) filmUrl.searchParams.set("api_key", key);
        const result = await fetch(filmUrl, { headers: key.length > 40 ? { Authorization: `Bearer ${key}` } : {} });
        if (!result.ok) throw new Error(`TMDB ${result.status}: ${await result.text()}`);
        const film = await result.json() as Record<string, unknown>;
        if (film["id"] !== id) throw new Error("Movie identity mismatch");
        return { ...film, media_type: "movie" };
      }));
      return { page: 1, results: films, total_pages: 1, total_results: films.length };
    }
    const url = new URL(`https://api.themoviedb.org/3${data.path}`);
    const bearer = key.length > 40;
    if (!bearer) url.searchParams.set("api_key", key);
    for (const [k, v] of Object.entries(data.params ?? {})) url.searchParams.set(k, v);
    const res = await fetch(url, { headers: bearer ? { Authorization: `Bearer ${key}` } : {} });
    if (!res.ok) { const detail = await res.text(); console.error(`TMDB request failed [${res.status}]: ${detail}`); throw new Error(`TMDB ${res.status}: ${detail}`); }
    return (await res.json()) as any;
  });
