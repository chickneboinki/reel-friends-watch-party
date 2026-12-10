import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { frameEndpoint, parseFrameStreams, type FrameStreams } from "@/lib/framextv";
import { decodePublicStreamUrl, type NativeStream } from "@/lib/player-stream-decoder";

const input = z.object({ provider: z.literal("vidrock"), type: z.enum(["movie", "tv"]), id: z.string().regex(/^\d{1,10}$/), season: z.number().int().min(1).max(999), episode: z.number().int().min(1).max(9999) });

export const resolveNativeStreams = createServerFn({ method: "GET" })
  .inputValidator((value: unknown) => input.parse(value))
  .handler(async ({ data }): Promise<{ streams: NativeStream[]; error: string | null }> => {
    const fail = (error: string) => ({ streams: [], error });
    const suffix = data.type === "tv" ? `tv/${data.id}/${data.season}/${data.episode}` : `movie/${data.id}`;
    // All destinations are fixed provider origins; the viewer cannot turn this into a URL proxy.
    async function read(url: string, limit: number) {
      const response = await fetch(url, { signal: AbortSignal.timeout(12000), redirect: "manual" });
      if (!response.ok) throw new Error(response.status === 429 ? "VidRock is rate-limited. Retry later." : response.status === 401 || response.status === 403 ? "VidRock denied this request. Choose another source." : "VidRock is unavailable right now.");
      const reader = response.body?.getReader();
      if (!reader) return "";
      let length = 0;
      let text = "";
      const decoder = new TextDecoder();
      try {
        for (;;) {
          const chunk = await reader.read();
          if (chunk.done) break;
          length += chunk.value.byteLength;
          if (length > limit) throw new Error("VidRock returned an unsupported response.");
          text += decoder.decode(chunk.value, { stream: true });
        }
        return text + decoder.decode();
      } finally { await reader.cancel().catch(() => undefined); }
    }
    try {
      const payloadText = await read(`https://vidrock.to/api/${suffix}`, 128000);
      const payload: unknown = JSON.parse(payloadText);
      if (!payload || typeof payload !== "object" || Array.isArray(payload)) return fail("VidRock returned no stream list.");
      const html = await read("https://vidrock.to/", 2000000);
      const asset = html.match(/src=["'](\/assets\/index-[\w-]+\.js)["']/)?.[1];
      if (!asset) return fail("VidRock changed its public player format.");
      const script = await read(`https://vidrock.to${asset}`, 4000000);
      const publicHex = script.match(/bZ=["']([a-f0-9]{32,64})["']/i)?.[1];
      if (!publicHex) return fail("VidRock changed its public URL decoder. Its embed remains available.");
      const streams: NativeStream[] = [];
      for (const [name, row] of Object.entries(payload).slice(0, 30)) {
        if (!row || typeof row !== "object" || !("url" in row) || typeof row.url !== "string" || row.url.length > 16000) continue;
        try {
          const url = await decodePublicStreamUrl(row.url, publicHex);
          const kind = "type" in row && row.type === "mp4" ? "mp4" : "hls";
          streams.push({ name: `VidRock · ${name.slice(0, 80)}`, url, kind, language: "language" in row && typeof row.language === "string" ? row.language.slice(0, 80) : "Original audio" });
        } catch { /* An invalid individual mirror is not a reason to invent a replacement. */ }
      }
      return streams.length ? { streams, error: null } : fail("VidRock has no independently resolvable streams for this title.");
    } catch (error) {
      return fail(error instanceof Error && error.message.startsWith("VidRock") ? error.message : "VidRock could not resolve streams. Try its embed or another source.");
    }
  });
const frameInput = z.object({
  provider: z.enum(["cinejoy", "flixer", "vidzee", "meowtv", "rivestream", "thugtv", "movy", "vidnest"]),
  type: z.enum(["movie", "tv"]), id: z.string().regex(/^\d{1,10}$/),
  season: z.number().int().min(1).max(999), episode: z.number().int().min(1).max(9999),
});

export const resolveFrameStreams = createServerFn({ method: "GET" })
  .inputValidator((value: unknown) => frameInput.parse(value))
  .handler(async ({ data }): Promise<FrameStreams> => {
    const fail = (error: string): FrameStreams => ({ streams: [], subtitles: [], error });
    try {
      const response = await fetch(frameEndpoint(data.provider, data.type, data.id, data.season, data.episode), {
        signal: AbortSignal.timeout(15000), redirect: "manual", headers: { accept: "application/json" },
      });
      if (!response.ok) {
        await response.body?.cancel();
        return fail(response.status === 429 ? "Source is rate-limited. Opening embed fallback without retrying." : "Source is unavailable. Opening embed fallback.");
      }
      const reader = response.body?.getReader();
      if (!reader) return fail("Source returned no streams. Opening embed fallback.");
      const decoder = new TextDecoder();
      let text = "";
      let size = 0;
      try {
        for (;;) {
          const chunk = await reader.read();
          if (chunk.done) break;
          size += chunk.value.byteLength;
          if (size > 512000) return fail("Source response is unsupported. Opening embed fallback.");
          text += decoder.decode(chunk.value, { stream: true });
        }
        text += decoder.decode();
      } finally { await reader.cancel().catch(() => undefined); }
      return parseFrameStreams(JSON.parse(text) as unknown, data.provider);
    } catch {
      return fail("Source could not connect. Opening embed fallback.");
    }
  });
