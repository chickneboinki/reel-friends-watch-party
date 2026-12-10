import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { LiveSportsPlayer } from "@/components/fx/LiveSportsPlayer";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it("fullscreens the sports iframe rather than the whole site", async () => {
  const view = render(<LiveSportsPlayer src="https://taifood-blog.asia/embed/nfl-network" title="NFL Network" />);
  const frame = view.getByTitle("NFL Network");
  Object.defineProperty(frame, "contentDocument", { configurable: true, get: () => null });
  let fullscreenElement: Element | null = null;
  Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => fullscreenElement });
  const request = vi.fn(async () => {
    fullscreenElement = frame;
    document.dispatchEvent(new Event("fullscreenchange"));
  });
  Object.defineProperty(frame, "requestFullscreen", { configurable: true, value: request });
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const siteRequest = vi.fn();
  Object.defineProperty(document.documentElement, "requestFullscreen", { configurable: true, value: siteRequest });
  await act(async () => { fireEvent.click(view.getByRole("button", { name: "Fullscreen" })); });
  expect(request).toHaveBeenCalledTimes(1);
  expect(siteRequest).not.toHaveBeenCalled();
  expect(document.fullscreenElement).toBe(frame);
  const exit = vi.fn(async () => {
    fullscreenElement = null;
    document.dispatchEvent(new Event("fullscreenchange"));
  });
  Object.defineProperty(document, "exitFullscreen", { configurable: true, value: exit });
  await act(async () => { fireEvent.click(view.getByRole("button", { name: "Exit Fullscreen" })); });
  expect(exit).toHaveBeenCalledTimes(1);
  expect(document.fullscreenElement).toBeNull();
});