import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, LoaderCircle, RefreshCw, Server, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CustomPlayer as UploadedPlayer } from "@/components/player";
import type { StreamServer, SubtitleTrack } from "@/components/player/types/player";
import { CUSTOM_PLAYER_SOURCES, customPlayerUrl, type CustomPlayerSource } from "@/lib/custom-player-sources";
import { FRAMEXTV_PROVIDERS, type FrameProvider } from "@/lib/framextv";
import { resolveFrameStreams, resolveNativeStreams } from "@/lib/player-streams.functions";
import { validateDirectMediaUrl } from "@/lib/player-provider-catalog";
import { supabase } from "@/integrations/supabase/client";
import { StreamPlayer } from "./StreamPlayer";

type Props = {
  src: string; title: string; source: CustomPlayerSource;
  onSourceChange: (source: CustomPlayerSource) => void;
  frameRef: { current: HTMLIFrameElement | null }; onFullscreen: () => void;
  overlay?: ReactNode; onProgress?: (time: number, duration: number) => void;
  startAt?: number;
  mediaIdentity?: { type: "movie" | "tv"; id: string; season: number; episode: number };
};

/** Bridges the supplied player to existing identity, progress and secured media transport. */
export function CustomPlayer({ src, title, source, onSourceChange, frameRef, onFullscreen, overlay, onProgress, startAt = 0, mediaIdentity }: Props) {
  const resolve = useServerFn(resolveNativeStreams);
  const resolveFrame = useServerFn(resolveFrameStreams);
  const [nativeSource, setNativeSource] = useState<FrameProvider | "vidrock">("flixer");
  const [fallbackSource, setFallbackSource] = useState<CustomPlayerSource | null>(null);
  const [servers, setServers] = useState<StreamServer[]>([]);
  const [subtitles, setSubtitles] = useState<SubtitleTrack[]>([]);
  const [mode, setMode] = useState<"native" | "embed">("native");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [relay, setRelay] = useState(false);
  const [relayBusy, setRelayBusy] = useState(false);
  const [theater, setTheater] = useState(false);
  const [reload, setReload] = useState(0);
  const position = useRef(startAt);
  const sequence = useRef(0);
  const objects = useRef<string[]>([]);
  const videoFile = useRef<HTMLInputElement>(null);
  const subtitleFile = useRef<HTMLInputElement>(null);
  const identity = mediaIdentity ? `${mediaIdentity.type}:${mediaIdentity.id}:${mediaIdentity.season}:${mediaIdentity.episode}` : title;
  const { type, id, season, episode } = mediaIdentity ?? { type: "movie" as const, id: "", season: 1, episode: 1 };

  const fallback = useCallback((reason: string) => {
    sequence.current++;
    setLoading(false);
    setRelay(false);
    setFallbackSource("autoembed");
    setMode("embed");
    setMessage(reason);
  }, []);

  useEffect(() => {
    const request = ++sequence.current;
    if (!id) { setMessage("Choose a video file or direct stream."); return; }
    setLoading(true);
    setServers([]);
    setSubtitles([]);
    setRelay(false);
    setFallbackSource(null);
    setMode("native");
    setMessage("");
    const pending = nativeSource === "vidrock"
      ? resolve({ data: { provider: "vidrock", type, id, season, episode } }).then(result => ({ ...result, subtitles: [] as SubtitleTrack[] }))
      : resolveFrame({ data: { provider: nativeSource, type, id, season, episode } });
    void pending.then(result => {
      if (sequence.current !== request) return;
      setServers(result.streams.map((stream, index) => ({
        id: `${nativeSource}-${index}`, name: stream.name, url: stream.url,
        type: stream.kind === "hls" ? "hls" : "native", priority: index,
        description: stream.language,
      })));
      setSubtitles(result.subtitles);
      if (!result.streams.length) { fallback(result.error ?? "Direct streams unavailable. Opening embed fallback."); return; }
      setMessage(result.error ?? "");
    }).catch(() => {
      if (sequence.current === request) fallback("Direct streams are unavailable. Opening embed fallback.");
    }).finally(() => { if (sequence.current === request) setLoading(false); });
    return () => { sequence.current++; };
  }, [resolve, resolveFrame, fallback, nativeSource, type, id, season, episode, reload]);

  useEffect(() => () => { objects.current.forEach(object => URL.revokeObjectURL(object)); }, []);

  const reportProgress = useCallback((time: number, duration: number) => {
    position.current = time;
    onProgress?.(time, duration);
  }, [onProgress]);

  const openVideo = (target: string, name: string) => {
    sequence.current++;
    setLoading(false); setRelay(false); setFallbackSource(null); setMode("native"); setMessage("");
    setServers([{ id: "direct", name, url: target, type: /\.m3u8(?:\?|$)/i.test(target) ? "hls" : "native", priority: 0 }]);
  };

  const enableRelay = async () => {
    if (relay || !servers.length) return;
    setRelayBusy(true);
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) { setMessage("Sign in to use Birch Relay."); return; }
      const response = await fetch("/api/media", { method: "POST", headers: { authorization: `Bearer ${data.session.access_token}` } });
      if (!response.ok) { setMessage("Birch Relay is unavailable. Try direct playback or another source."); return; }
      const result = await response.json() as { grant?: string };
      if (!result.grant) return;
      const grant = result.grant;
      setServers(current => current.map(server => server.url.startsWith("https:") ? {
        ...server, url: `/api/media?u=${encodeURIComponent(server.url)}&r=${encodeURIComponent("https://vidrock.to/")}&g=${encodeURIComponent(grant)}`,
      } : server));
      setRelay(true); setMessage("");
    } catch { setMessage("Birch Relay could not connect. Try another source."); }
    finally { setRelayBusy(false); }
  };

  const restoreAt = useMemo(() => position.current, [servers]);
  const playerProps = useMemo(() => ({ servers, subtitles }), [servers, subtitles]);
  return <div className={theater ? "fixed inset-0 z-50 flex flex-col justify-center overflow-y-auto bg-background p-2 sm:p-8" : "min-w-0"}>
    <div className="mb-2 flex flex-wrap items-center gap-2">
      <Button variant="ghost" size="icon" aria-label="Back" title="Back" onClick={() => window.history.back()}><ArrowLeft /></Button>
      <Button variant={mode === "native" ? "secondary" : "ghost"} size="sm" onClick={() => { setFallbackSource(null); setMode("native"); if (!servers.length) setReload(value => value + 1); }}>Native player</Button>
      <label className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground"><Server className="size-4" />
        <select aria-label="Native source" value={nativeSource} className="max-w-40 rounded border border-border bg-background p-2 text-foreground" onChange={event => {
          const selected = event.target.value;
          const provider = FRAMEXTV_PROVIDERS.find(item => item.id === selected);
          if (provider) setNativeSource(provider.id);
          else if (selected === "vidrock") setNativeSource("vidrock");
        }}>{FRAMEXTV_PROVIDERS.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}<option value="vidrock">VidRock</option></select>
      </label>
      <label className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground"><Server className="size-4" />
        <select aria-label="Fallback provider" value={mode === "embed" ? fallbackSource ?? source : ""} className="max-w-40 rounded border border-border bg-background p-2 text-foreground" onChange={event => {
          const provider = CUSTOM_PLAYER_SOURCES.find(item => item.id === event.target.value);
          if (provider) { sequence.current++; setLoading(false); setFallbackSource(null); setMessage(""); setMode("embed"); onSourceChange(provider.id); }
        }}><option value="" disabled>Provider fallback</option>{CUSTOM_PLAYER_SOURCES.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select>
      </label>
      <Button variant="ghost" size="icon" aria-label="Open video file" title="Open video file" onClick={() => videoFile.current?.click()}><Upload /></Button>
      <Button variant="ghost" size="sm" onClick={() => subtitleFile.current?.click()}><Upload />Subtitles</Button>
      {mode === "native" && <Button variant={relay ? "secondary" : "outline"} size="sm" disabled={nativeSource !== "vidrock" || relayBusy || relay || !servers.some(server => server.url.startsWith("https:"))} onClick={() => void enableRelay()}>{relayBusy && <LoaderCircle className="animate-spin" />}Birch Relay</Button>}
      {theater && <Button variant="outline" size="sm" onClick={() => setTheater(false)}>Exit theater</Button>}
    </div>
    <input ref={videoFile} type="file" accept="video/mp4,video/webm,video/x-m4v" aria-label="Video file" className="hidden" onChange={event => {
      const file = event.target.files?.[0]; if (!file) return;
      if (!/\.(mp4|webm|m4v)$/i.test(file.name)) { setMessage("Choose an MP4, WebM or M4V video."); return; }
      const object = URL.createObjectURL(file); objects.current.push(object); position.current = 0;
      openVideo(object, file.name); event.target.value = "";
    }} />
    <input ref={subtitleFile} type="file" accept=".srt,.vtt" aria-label="Subtitle file" className="hidden" onChange={event => {
      const file = event.target.files?.[0]; if (!file) return;
      if (file.size > 2 * 1024 * 1024 || !/\.(srt|vtt)$/i.test(file.name)) { setMessage("Choose an SRT or VTT file smaller than 2 MB."); return; }
      const object = URL.createObjectURL(file); objects.current.push(object);
      setSubtitles(current => [...current, { id: `local-${current.length}`, label: file.name, language: "und", src: object, format: /\.srt$/i.test(file.name) ? "srt" : "vtt" }]); event.target.value = "";
    }} />
    {mode === "embed" ? <StreamPlayer src={fallbackSource ? customPlayerUrl(fallbackSource, type, id, season, episode) : src} title={title} frameRef={frameRef} connectionMode="direct" directSandbox={false} overlay={<>{overlay}<Button variant="outline" size="icon" aria-label="Fullscreen player" title="Fullscreen player" onClick={onFullscreen} className="absolute right-3 top-3 z-40"><Server /></Button></>} />
      : servers.length ? <UploadedPlayer key={identity} {...playerProps} title={title} storageKey={identity} startAt={restoreAt} maxRetries={0} onPlaybackError={reason => {
        if (reason.includes("selected Dub audio")) { setMessage(reason); return; }
        fallback("Direct playback failed. Opening embed fallback.");
      }} onProgress={reportProgress} theaterMode={theater} onTheaterModeChange={setTheater} overlay={overlay} />
      : <div className="relative flex aspect-video min-h-56 flex-col items-center justify-center gap-4 bg-background p-6 text-center ring-1 ring-border">
        {loading ? <><LoaderCircle className="size-8 animate-spin text-primary" /><p role="status" className="text-sm text-muted-foreground">Finding direct streams…</p></> : <><p role="alert" className="max-w-lg text-sm text-muted-foreground">{message || "No direct streams available."}</p><Button variant="outline" size="sm" onClick={() => setReload(value => value + 1)}><RefreshCw />Retry streams</Button></>}
      </div>}
    {message && (servers.length > 0 || mode === "embed") && <p role="status" className="mt-2 text-xs text-muted-foreground">{message}</p>}
    <form className="mt-3 flex gap-2" onSubmit={event => {
      event.preventDefault(); const target = validateDirectMediaUrl(url);
      if (!target) { setMessage("Enter an HTTPS HLS, MP4, WebM or M4V URL."); return; }
      openVideo(target, "Direct video");
    }}><Input aria-label="Direct video URL" type="url" placeholder="https://…/video.m3u8" value={url} onChange={event => setUrl(event.target.value)} className="min-w-0" /><Button type="submit" variant="secondary">Open video</Button></form>
  </div>;
}
