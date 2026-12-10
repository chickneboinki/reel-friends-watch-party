/** BingeAPI's documented, split time/duration events share one active-stream clock. */
export function readBingePlayback(raw: unknown, previous: { time: number; duration: number }) {
  if (!raw || typeof raw !== "object") return null;
  const message = raw as { source?: unknown; event?: unknown; info?: unknown };
  if (message.source !== "bingeapi_player") return null;
  if (message.event === "ended") return { ...previous, ended: true, flush: true };
  if (!["time", "seek", "duration"].includes(String(message.event))) return null;
  const value = Number(message.info);
  if (!Number.isFinite(value) || value < 0) return null;
  return {
    time: message.event === "duration" ? previous.time : value,
    duration: message.event === "duration" ? value : previous.duration,
    ended: false,
    flush: message.event === "seek",
  };
}