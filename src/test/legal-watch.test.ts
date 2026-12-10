import { describe, expect, it } from "vitest";
import { neZhaProviders, neZhaWatchUrl } from "@/lib/legal-watch";

describe("Ne Zha official availability", () => {
  it("only accepts availability for the requested TMDB identity 615453", () => {
    const results = { US: { ads: [{ provider_id: 73, provider_name: "Tubi TV" }] } };
    expect(neZhaProviders({ id: 615453, results }, "US")).toHaveLength(1);
    expect(neZhaProviders({ id: 663558, results }, "US")).toEqual([]);
  });
  it("does not offer US providers when the selected country has no availability", () => {
    expect(neZhaProviders({ id: 615453, results: { US: { ads: [{ provider_id: 73, provider_name: "Tubi TV" }] } } }, "GB")).toEqual([]);
    expect(neZhaProviders(undefined, "US")).toEqual([]);
  });
  it("links to the verified 2019 Tubi and Plex title pages, never an embed", () => {
    expect(neZhaWatchUrl("US", 73)).toBe("https://tubitv.com/movies/703989/ne-zha");
    expect(neZhaWatchUrl("US", 538)).toBe("https://watch.plex.tv/movie/ne-zha-2019");
    expect(neZhaWatchUrl("CA", 9)).toBe("https://www.themoviedb.org/movie/615453/watch?locale=CA");
  });
});