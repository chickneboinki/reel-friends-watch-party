import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle, RefreshCw, Maximize, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { usePreferences } from "@/lib/preferences";
import { CustomPlayer as UploadedPlayer } from "@/components/player";
import type { StreamServer, SubtitleTrack } from "@/components/player/types/player";
import { CUSTOM_PLAYER_SOURCES, customPlayerUrl, type CustomPlayerSource } from "@/lib/custom-player-sources";
import { FRAMEXTV_PROVIDERS, type FrameProvider } from "@/lib/framextv";
import { resolveFrameStreams, resolveNativeStreams } from "@/lib/player-streams.functions";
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
  const prefs = usePreferences();
  const [theater, setTheater] = useState(false);
  const [reload, setReload] = useState(0);
  const position = useRef(startAt);
  const sequence = useRef(0);
  const identity = mediaIdentity ? `${mediaIdentity.type}:${mediaIdentity.id}:${mediaIdentity.season}:${mediaIdentity.episode}` : title;
  const { type, id, season, episode } = mediaIdentity ?? { type: "movie" as const, id: "", season: 1, episode: 1 };

  const fallback = useCallback((reason: string) => {
    sequence.current++;
    setLoading(false);
    setFallbackSource("autoembed");
    setMode("embed");
    setMessage(reason);
  }, []);

  useEffect(() => {
    const request = ++sequence.current;
    if (!id) { setMessage("Select a title to play."); return; }
    setLoading(true);
    setServers([]);
    setSubtitles([]);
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


  const reportProgress = useCallback((time: number, duration: number) => {
    position.current = time;
    onProgress?.(time, duration);
  }, [onProgress]);

  const restoreAt = useMemo(() => position.current, [servers]);
  const playerProps = useMemo(() => ({ servers, subtitles }), [servers, subtitles]);
  return <div className={theater ? "fixed inset-0 z-50 flex flex-col justify-center overflow-y-auto bg-background p-2 sm:p-8" : "min-w-0"}>
    {mode === "embed" ? <StreamPlayer src={fallbackSource ? customPlayerUrl(fallbackSource, type, id, season, episode) : src} title={title} frameRef={frameRef} connectionMode="direct" directSandbox={false} overlay={<>{overlay}<Popover><PopoverTrigger asChild><Button variant="outline" size="icon" aria-label="Player settings" title="Player settings" className="absolute left-3 top-3 z-40"><Settings2 /></Button></PopoverTrigger><PopoverContent className="space-y-3"><label className="text-sm">Player source</label><Select value={fallbackSource ?? source} onValueChange={value => { const provider = CUSTOM_PLAYER_SOURCES.find(item => item.id === value); if (provider) { setFallbackSource(provider.id); onSourceChange(provider.id); } }}><SelectTrigger aria-label="Player source"><SelectValue /></SelectTrigger><SelectContent>{CUSTOM_PLAYER_SOURCES.map(item => <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>)}</SelectContent></Select><Button asChild variant="ghost" size="sm"><Link to="/settings"><Settings2 />Personalization</Link></Button><Button variant="ghost" size="sm" onClick={() => setReload(value => value + 1)}>Retry custom player</Button></PopoverContent></Popover><Button variant="outline" size="icon" aria-label="Fullscreen player" title="Fullscreen player" onClick={onFullscreen} className="absolute right-3 top-3 z-40"><Maximize /></Button></>} />
      : servers.length ? <UploadedPlayer key={identity} {...playerProps} title={title} storageKey={identity} startAt={restoreAt} autoPlay={prefs.autoStart} settingsContent={<>
        <label className="block text-xs text-muted-foreground">Stream source</label>
        <Select value={nativeSource} onValueChange={value => { const provider = FRAMEXTV_PROVIDERS.find(item => item.id === value); if (provider) setNativeSource(provider.id); else if (value === "vidrock") setNativeSource("vidrock"); }}><SelectTrigger aria-label="Stream source"><SelectValue /></SelectTrigger><SelectContent>{FRAMEXTV_PROVIDERS.map(item => <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>)}<SelectItem value="vidrock">VidRock</SelectItem></SelectContent></Select>
        <Button asChild variant="ghost" size="sm"><Link to="/settings"><Settings2 />Personalization</Link></Button>
      </>} maxRetries={0} onPlaybackError={reason => {
        if (reason.includes("selected Dub audio")) { setMessage(reason); return; }
        fallback("Direct playback failed. Opening embed fallback.");
      }} onProgress={reportProgress} theaterMode={theater} onTheaterModeChange={setTheater} overlay={overlay} />
      : <div className="relative flex aspect-video min-h-56 flex-col items-center justify-center gap-4 bg-background p-6 text-center ring-1 ring-border">
        {loading ? <><LoaderCircle className="size-8 animate-spin text-primary" /><p role="status" className="text-sm text-muted-foreground">Finding direct streams…</p></> : <><p role="alert" className="max-w-lg text-sm text-muted-foreground">{message || "No direct streams available."}</p><Button variant="outline" size="sm" onClick={() => setReload(value => value + 1)}><RefreshCw />Retry streams</Button></>}
      </div>}
    {message && (servers.length > 0 || mode === "embed") && <p role="status" className="mt-2 text-xs text-muted-foreground">{message}</p>}
  </div>;
}
