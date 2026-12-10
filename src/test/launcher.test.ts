import { beforeEach, describe, expect, it, vi } from "vitest";
import { launcherRows, syncLauncherProgress } from "@/lib/launcher";
import type { Progress } from "@/lib/progress";

const movie: Progress = { id: "42009", type: "movie", title: "Black Mirror", poster: "/poster.jpg", time: 125, duration: 3600, updatedAt: 100 };
describe("launcher continue watching", () => {
  beforeEach(() => { delete window.BirchWatch; });
  it("carries the movie's resume position and artwork to the launcher", () => {
    expect(launcherRows([movie], "https://birchos-tv.lovable.app")[0]).toMatchObject({
      url: "https://birchos-tv.lovable.app/watch/42009", position: 125,
      img: "https://image.tmdb.org/t/p/w342/poster.jpg", meta: "2m 5s",
    });
  });
  it("opens the saved television season and episode", () => {
    expect(launcherRows([{ ...movie, type: "tv", s: 4, e: 1 }], "https://birchos-tv.lovable.app")[0]?.url).toBe("https://birchos-tv.lovable.app/watch/42009/4/1");
  });
  it("syncs removals as an empty snapshot on the updated launcher", () => {
    const sync = vi.fn();
    window.BirchWatch = { save: vi.fn(), sync };
    syncLauncherProgress([]);
    expect(sync).toHaveBeenCalledWith("[]");
  });
  it("supports the uploaded APK's existing save bridge", () => {
    const save = vi.fn(); window.BirchWatch = { save };
    syncLauncherProgress([movie]);
    expect(JSON.parse(String(save.mock.calls[0]?.[0]))).toMatchObject({ title: "Black Mirror", position: 125 });
  });
});