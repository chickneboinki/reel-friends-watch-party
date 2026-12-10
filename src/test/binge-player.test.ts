import { describe, expect, it, vi } from "vitest";
import { readBingePlayback } from "@/lib/binge-player";
import { seekPlayerFrame } from "@/lib/playback-automation";

describe("BingeAPI playback protocol", () => {
  it("combines split duration and time events before ended", () => {
    const duration = readBingePlayback({ source: "bingeapi_player", event: "duration", info: 1200 }, { time: 0, duration: 0 });
    expect(duration).toMatchObject({ time: 0, duration: 1200 });
    if (!duration) throw new Error("Missing duration");
    const time = readBingePlayback({ source: "bingeapi_player", event: "time", info: 1199 }, duration);
    expect(time).toMatchObject({ time: 1199, duration: 1200 });
    if (!time) throw new Error("Missing time");
    expect(readBingePlayback({ source: "bingeapi_player", event: "ended", info: null }, time)).toMatchObject({ time: 1199, duration: 1200, ended: true });
    expect(readBingePlayback({ source: "advert", event: "ended" }, time)).toBeNull();
  });
  it("sends a timestamp seek without clicking the provider", () => {
    const frame = document.createElement("iframe");
    frame.dataset["stream"] = "https://bingeapi.st/embed/tv/1399/1/1";
    document.body.appendChild(frame);
    if (!frame.contentWindow) throw new Error("Missing frame");
    const send = vi.spyOn(frame.contentWindow, "postMessage");
    expect(seekPlayerFrame(frame, 95)).toBe(true);
    expect(send).toHaveBeenCalledExactlyOnceWith({ source: "bingeapi_player_command", command: "seek", value: 95 }, "https://bingeapi.st");
    frame.remove();
  });
});