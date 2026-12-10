import { expect, it, vi } from "vitest";
import { containPlayerNavigation, isSamePlayerDocument } from "@/lib/player-navigation";

it("blocks search-ad redirects inside the player and allows same-episode reloads", () => {
  const current = new URL("https://megaplay.buzz/stream/ani/21/5/dub");
  expect(isSamePlayerDocument("https://uk.srchpositive.com/?q=mortgage", current)).toBe(false);
  expect(isSamePlayerDocument("/stream/ani/21/1/dub", current)).toBe(false);
  const assign = vi.fn();
  const replace = vi.fn();
  const set = vi.fn();
  const client = { url: current, locationProxy: { assign, replace } };
  Object.defineProperty(client, "url", { configurable: true, get: () => current, set });
  const dispose = containPlayerNavigation(client);
  client.locationProxy.assign("https://uk.srchpositive.com/");
  client.locationProxy.replace("/stream/ani/21/1/dub");
  client.url = new URL("https://uk.srchpositive.com/");
  expect(assign).not.toHaveBeenCalled();
  expect(replace).not.toHaveBeenCalled();
  expect(set).not.toHaveBeenCalled();
  client.locationProxy.assign(current.href);
  expect(assign).toHaveBeenCalledWith(current.href);
  dispose();
  expect(client.locationProxy.assign).toBe(assign);
});