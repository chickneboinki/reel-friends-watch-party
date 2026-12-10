import { describe, expect, it, vi } from "vitest";
import { getPlaybackAutoPrefs, setPlaybackAutoPrefs, activeSkipSegment, computeNextEpisode, matchSkipButton, tryAutoSkipInDocument } from "@/lib/playback-automation";

describe("playback-automation", () => {
  it("matches skip intro and skip outro labels", () => {
    expect(matchSkipButton("Skip Intro")).toBe("intro");
    expect(matchSkipButton("Skip OP")).toBe("intro");
    expect(matchSkipButton("Skip Outro")).toBe("outro");
    expect(matchSkipButton("Skip Ending")).toBe("outro");
    expect(matchSkipButton("Play")).toBeNull();
  });

  it("seeks to an intro timestamp without activating the provider's ad click handler", () => {
    const btn = document.createElement("button");
    btn.textContent = "Skip Intro";
    btn.setAttribute("data-skip-to", "90");
    const video = document.createElement("video");
    Object.defineProperty(video, "duration", { value: 1200 });
    document.body.appendChild(video);
    const onClick = vi.fn();
    btn.addEventListener("click", onClick);
    document.body.appendChild(btn);

    expect(tryAutoSkipInDocument(document, { autoSkipIntro: false, autoSkipOutro: true, autoNextEpisode: false })).toBeNull();
    expect(onClick).not.toHaveBeenCalled();

    expect(tryAutoSkipInDocument(document, { autoSkipIntro: true, autoSkipOutro: false, autoNextEpisode: false })).toBe("intro");
    expect(onClick).not.toHaveBeenCalled();
    expect(video.currentTime).toBe(90);

    btn.remove();
    video.remove();
  });
  it("does not jump seasons while episode metadata is unavailable", () => {
    expect(computeNextEpisode([{ season_number: 2, episode_count: 12 }], 1, 5)).toBeNull();
    expect(computeNextEpisode([{ season_number: 1, episode_count: 12 }, { season_number: 2, episode_count: 12 }], 1, 5, 0)).toEqual({ s: 1, e: 6 });
  });

  it("computes next episode within season and across seasons", () => {
    const seasons = [
      { season_number: 1, episode_count: 10 },
      { season_number: 2, episode_count: 8 },
    ];
    expect(computeNextEpisode(seasons, 1, 3, 10)).toEqual({ s: 1, e: 4 });
    expect(computeNextEpisode(seasons, 1, 10, 10)).toEqual({ s: 2, e: 1 });
    expect(computeNextEpisode(seasons, 2, 8, 8)).toBeNull();
  });
});
it("uses the selected episode's intro and outro windows", () => {
  const skips = { intro: { start: 10, end: 95 }, outro: { start: 1320, end: 1410 } };
  expect(activeSkipSegment(25, skips)).toEqual({ kind: "intro", start: 10, end: 95 });
  expect(activeSkipSegment(95, skips)).toBeNull();
  expect(activeSkipSegment(1350, skips)).toEqual({ kind: "outro", start: 1320, end: 1410 });
});
it("seeks an outro without a provider click", () => {
  const video = document.createElement("video");
  Object.defineProperty(video, "duration", { value: 1500 });
  video.currentTime = 1325;
  const button = document.createElement("button");
  button.textContent = "Skip Outro"; button.setAttribute("data-end", "1410");
  const click = vi.fn(); button.addEventListener("click", click);
  document.body.append(video, button);
  expect(tryAutoSkipInDocument(document, { autoSkipIntro: false, autoSkipOutro: true, autoNextEpisode: false })).toBe("outro");
  expect(video.currentTime).toBe(1410); expect(click).not.toHaveBeenCalled();
  video.remove(); button.remove();
});

it.each(["autoSkipIntro", "autoSkipOutro", "autoNextEpisode"] as const)("remembers %s between episodes", key => {
  setPlaybackAutoPrefs({ [key]: true });
  expect(getPlaybackAutoPrefs()[key]).toBe(true);
  setPlaybackAutoPrefs({ [key]: false });
  expect(getPlaybackAutoPrefs()[key]).toBe(false);
});
