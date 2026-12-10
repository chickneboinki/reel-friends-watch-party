import { describe, it, expect } from "vitest";
import { normalizePreferences, PLAYER_SANDBOX } from "@/lib/preferences";
import { isPublicTarget, isPublicAddress } from "@/lib/relay-security";

describe("Player settings", () => {
  it("uses no proxy unless Birch Relay is selected", () => {
    expect(normalizePreferences(null).proxy).toBe("none");
    expect(normalizePreferences({ proxy: "birch" }).proxy).toBe("birch");
    expect(normalizePreferences({ proxy: "unknown" }).proxy).toBe("none");
  });
  it("preserves selected accent and appearance", () => {
    expect(normalizePreferences({ accent: "mint", appearance: "charcoal", motion: false })).toMatchObject({ accent: "mint", appearance: "charcoal", motion: false, proxy: "none" });
  });
  it("keeps existing proxy selections enabled for sports", () => {
    expect(normalizePreferences({ proxy: "birch" }).sportsProxy).toBe("birch");
  });
  it("allows sports-only proxy without changing movies and TV", () => {
    const prefs = normalizePreferences({ proxy: "none", sportsProxy: "birch" });
    expect(prefs.proxy).toBe("none");
    expect(prefs.sportsProxy).toBe("birch");
  });
  it("allows movie proxy without sports proxy", () => {
    const prefs = normalizePreferences({ proxy: "birch", sportsProxy: "none" });
    expect(prefs.proxy).toBe("birch");
    expect(prefs.sportsProxy).toBe("none");
  });
  it("never grants players popup or top-navigation permissions", () => {
    const permissions = PLAYER_SANDBOX.split(" ");
    expect(permissions).not.toContain("allow-popups");
    expect(permissions).not.toContain("allow-top-navigation");
    expect(permissions).not.toContain("allow-top-navigation-by-user-activation");
  });
});
describe("Relay access boundary", () => {
  it("rejects private, credential-bearing, and non-web destinations", () => {
    for (const url of ["http://127.0.0.1", "http://2130706433", "http://10.0.0.1", "http://[::1]", "http://localhost", "http://service.internal", "https://user:pass@example.com", "file:///etc/passwd", "https://birchos-tv.lovable.app"]) expect(isPublicTarget(url)).toBe(false);
    expect(isPublicTarget("https://megaplay.buzz/stream/ani/1/1/dub")).toBe(true);
    expect(isPublicTarget("https://framextv.cc/embed/1")).toBe(true);
  });
  it("rejects private DNS answers", () => {
    for (const ip of ["127.0.0.1", "192.168.1.1", "172.31.2.3", "169.254.169.254", "100.64.0.1", "::ffff:127.0.0.1", "fd00::1"]) expect(isPublicAddress(ip)).toBe(false);
    expect(isPublicAddress("8.8.8.8")).toBe(true);
    expect(isPublicAddress("2606:4700::1111")).toBe(true);
  });
});