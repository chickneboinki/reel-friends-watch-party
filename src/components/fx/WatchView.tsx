import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { createParty } from "@/lib/party";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { getProgress, parsePlayerMessage, saveProgress, fmt } from "@/lib/progress";
import { bingeApiUrl } from "@/lib/server-order";
import { readBingePlayback } from "@/lib/binge-player";
import { isPlayerFullscreen, onFullscreenChange, togglePlayerFullscreen } from "@/lib/player-fullscreen";
import {
  activeSkipSegment,
  usePlaybackAutoPrefs,
  seekPlayerFrame,
  setPlaybackAutoPrefs,
  type PlaybackAutoPrefs,
  type SkipTimes,
} from "@/lib/playback-automation";
import { megaPlayDubUrl, toSeasonRelative, type TmdbEpisodeInput } from "@/lib/anime-resolver";
import { fetchAnimeShowLookup, resolveShowEpisode } from "@/lib/anime-lookup";
import { fetchSkipTimes } from "@/lib/anime-resolver.functions";
import { tmdb } from "@/lib/tmdb.functions";
import { img, Player, Rail, Shell } from "./Shell";
import { CustomPlayer } from "./CustomPlayer";
import { CustomPlayer2 } from "./CustomPlayer2";
import { customPlayerUrl, type CustomPlayerSource } from "@/lib/custom-player-sources";

import { needsExplicitTmdbMovie } from "@/lib/movie-identity";

const pill = "h-9 px-3.5 rounded-full border border-border bg-secondary/50 backdrop-blur text-[13px] font-bold inline-flex items-center gap-1.5 hover:bg-secondary transition-colors";

export function WatchView({ id, type, src, sub, s, e, nextEpisode, seasonEpisodes, children }: { id: string; type: "movie" | "tv"; src: string; sub?: string; s?: number; e?: number; nextEpisode?: { s: number; e: number } | null; seasonEpisodes?: TmdbEpisodeInput[]; children?: ReactNode }) {
  const navigate = useNavigate();
  const [key, setKey] = useState(0);
  const [resume, setResume] = useState(0);
  const [fresh, setFresh] = useState(false);
  const last = useRef({ time: 0, duration: 0 });
  const [playTime, setPlayTime] = useState(0);
  const [playerSkips, setPlayerSkips] = useState<SkipTimes>({ intro: null, outro: null });
  const lastAutoSkippedRef = useRef<{ key: string; at: number }>({ key: "", at: 0 });
  const autoPrefs = usePlaybackAutoPrefs();
  const autoPrefsRef = useRef(autoPrefs);
  autoPrefsRef.current = autoPrefs;
  const keepFullscreenRef = useRef<string | null>(null);
  const [fullscreenBlocked, setFullscreenBlocked] = useState(false);
  const advancedRef = useRef(false);
  const advanceEpisode = useCallback(() => {
    if (type !== "tv" || !nextEpisode || advancedRef.current) return false;
    advancedRef.current = true;
    keepFullscreenRef.current = autoPrefsRef.current.autoReFullscreen ? `${id}:${nextEpisode.s}:${nextEpisode.e}` : null;
    setFullscreenBlocked(false);
    void navigate({ to: "/watch/tv/$id", params: { id }, search: { s: nextEpisode.s, e: nextEpisode.e } });
    return true;
  }, [type, nextEpisode, id, navigate]);
  useEffect(() => {
    advancedRef.current = false;
    setPlayTime(0);
    setPlayerSkips({ intro: null, outro: null });
    lastAutoSkippedRef.current = { key: "", at: 0 };
  }, [id, s, e]);
  const updateAutoPref = (patch: Partial<PlaybackAutoPrefs>) => setPlaybackAutoPrefs(patch);
  const q = useQuery({ queryKey: ["detail", type, id], queryFn: () => tmdb({ data: { path: `/${type}/${id}`, params: { append_to_response: "credits,videos,recommendations" } } }) });
  const d = q.data;
  const title = d?.title ?? d?.name ?? "…";
  const year = (d?.release_date ?? d?.first_air_date ?? "").slice(0, 4);
  const rt = d?.runtime ? `${Math.floor(d.runtime / 60)}h ${d.runtime % 60}m` : d?.number_of_seasons ? `${d.number_of_seasons} Season${d.number_of_seasons > 1 ? "s" : ""}` : "";
  // Resume point: only reuse it when it belongs to this same episode.
  useEffect(() => {
    const p = getProgress(type, id);
    const same = p && (type === "movie" || (p.s === s && p.e === e));
    setResume(same ? p.time : 0); setFresh(false);
    last.current = { time: same ? p.time : 0, duration: same ? p.duration : 0 };
  }, [type, id, s, e]);
  useEffect(() => {
    if (!d) return;
    const save = (flush = false) => {
      if (last.current.time <= 0) return;
      saveProgress({ id, type, title: d.title ?? d.name ?? "", poster: d.poster_path ?? undefined, backdrop: d.backdrop_path ?? undefined, s, e, time: last.current.time, duration: last.current.duration || (d.runtime ? d.runtime * 60 : 0) }, flush);
    };
    const onMsg = (ev: MessageEvent) => {
      const frame = frameRef.current;
      const activeStream = frame?.dataset["stream"];
      if (!activeStream || ev.source !== frame?.contentWindow) return;
      const relayed = frame.src.startsWith(`${location.origin}/scramjet/p/`);
      if (ev.origin !== (relayed ? location.origin : new URL(activeStream).origin)) return;
      if (new URL(activeStream).hostname === "bingeapi.st") {
        const binge = readBingePlayback(ev.data, last.current);
        if (binge) {
          last.current = { time: binge.time, duration: binge.duration };
          onPlayback(new CustomEvent("birchos-playback", { detail: { ...binge, stream: activeStream } }));
          return;
        }
      }
      const m = parsePlayerMessage(ev.data);
      if (m) {
        const raw = ev.data && typeof ev.data === "object" ? ev.data : {};
        const ended = raw.ended === true || raw.event === "ended";
        onPlayback(new CustomEvent("birchos-playback", { detail: { ...m, ended, flush: ended, stream: activeStream } }));
      }
    };
    const onPlayback = (event: Event) => {
      const data = (event as CustomEvent<{ time: number; duration: number; flush: boolean; ended?: boolean; stream?: string }>).detail;
      if (!data || data.stream !== frameRef.current?.dataset["stream"]) return;
      const m = parsePlayerMessage(data);
      if (!m) return;
      last.current = { time: m.time, duration: m.duration || last.current.duration };
      setPlayTime(m.time);
      if (data.flush) save(true);
      if (keepFullscreenRef.current === `${id}:${s}:${e}` && m.time > 0 && frameRef.current) {
        keepFullscreenRef.current = null;
        if (autoPrefsRef.current.autoReFullscreen && !isPlayerFullscreen(frameRef.current)) {
          void togglePlayerFullscreen(frameRef.current, true).then(result => setFullscreenBlocked(result === "unsupported"));
        }
      }
      const atEnd = Boolean(data.ended) && m.duration > 60;
      if (type === "tv" && atEnd && autoPrefsRef.current.autoNextEpisode && nextEpisode && !advancedRef.current) {
        advanceEpisode();
      }
    };
    const onHide = () => { if (document.visibilityState === "hidden") save(true); };
    const onSkipIntervals = (event: Event) => {
      const detail = (event as CustomEvent<SkipTimes & { stream?: string }>).detail;
      if (detail && detail.stream === frameRef.current?.dataset["stream"] && (detail.intro || detail.outro)) setPlayerSkips(detail);
    };
    const tick = setInterval(() => save(), 10000);
    const onSkipped = (event: Event) => {
      const detail = (event as CustomEvent<{ kind: string; stream: string }>).detail;
      if (detail?.stream === frameRef.current?.dataset["stream"] && detail.kind === "outro") {
        save(true);
        advanceEpisode();
      }
    };
    window.addEventListener("message", onMsg);
    window.addEventListener("birchos-playback", onPlayback);
    window.addEventListener("birchos-skip-intervals", onSkipIntervals);
    window.addEventListener("birchos-skipped", onSkipped);
    document.addEventListener("visibilitychange", onHide);
    return () => { clearInterval(tick); window.removeEventListener("message", onMsg); window.removeEventListener("birchos-playback", onPlayback); window.removeEventListener("birchos-skip-intervals", onSkipIntervals); window.removeEventListener("birchos-skipped", onSkipped); document.removeEventListener("visibilitychange", onHide); save(true); };
  }, [d, id, type, s, e, src, nextEpisode, navigate, advanceEpisode]);
  const isAnime = !!d && d.original_language === "ja" && (d.genres ?? []).some((g: any) => g.id === 16);
  const aniTitles = [d?.original_name, d?.name, d?.original_title, d?.title].filter((x): x is string => Boolean(x));
  const tmdbSeasons = (d?.seasons ?? []).map((x: any) => ({
    season_number: Number(x.season_number),
    episode_count: x.episode_count ?? null,
    air_date: x.air_date ?? null,
    name: x.name ?? null,
  }));
  const ani = useQuery({
    enabled: isAnime && Boolean(id),
    staleTime: 30 * 60_000,
    queryKey: ["anime-show", type, id],
    queryFn: () => fetchAnimeShowLookup({
      tmdbId: id,
      mediaType: type,
      titles: aniTitles,
      firstAirDate: d?.first_air_date ?? d?.release_date ?? null,
      seasons: tmdbSeasons,
      seasonNumber: s ?? 1,
      episodeNumber: e ?? 1,
      ...(seasonEpisodes ? { seasonEpisodes } : {}),
    }),
  });
  // Every title/episode starts on SUB; DUB only plays after the viewer picks it.
  const [audio, setAudio] = useState<"sub" | "dub">("sub");
  const [source, setSource] = useState<"framextv" | "bingeapi" | "custom" | "custom2">(type === "movie" && needsExplicitTmdbMovie(id) ? "custom" : "framextv");
  const [customSource, setCustomSource] = useState<CustomPlayerSource>(type === "movie" && needsExplicitTmdbMovie(id) ? "vidlink" : "autoembed");
  useEffect(() => {
    last.current = { time: 0, duration: 0 };
    setPlayTime(0);
    setPlayerSkips({ intro: null, outro: null });
    lastAutoSkippedRef.current = { key: "", at: 0 };
  }, [source, customSource, audio]);
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const playerRoot = useRef<HTMLDivElement>(null);
  const seekActivePlayer = useCallback((time: number) => {
    const video = playerRoot.current?.querySelector<HTMLVideoElement>("video");
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = Math.min(time, video.duration - 0.5);
      return true;
    }
    return seekPlayerFrame(frameRef.current, time);
  }, []);
  const [isFull, setIsFull] = useState(false);
  useEffect(() => {
    const sync = () => setIsFull(isPlayerFullscreen(frameRef.current));
    sync();
    return onFullscreenChange(sync);
  }, []);
  const fullscreen = async () => {
    const result = await togglePlayerFullscreen(frameRef.current, Boolean(autoPrefsRef.current.autoReFullscreen));
    setFullscreenBlocked(result === "unsupported");
    if (result === "unsupported") setIsFull(false);
  };
  useEffect(() => { setAudio("sub"); setSource(type === "movie" && needsExplicitTmdbMovie(id) ? "custom" : "framextv"); setCustomSource(type === "movie" && needsExplicitTmdbMovie(id) ? "vidlink" : "autoembed"); }, [id, type]);
  const resolvedDub = resolveShowEpisode(ani.data, {
    mediaType: type,
    seasons: tmdbSeasons,
    seasonNumber: s ?? 1,
    episodeNumber: e ?? 1,
    ...(seasonEpisodes ? { seasonEpisodes } : {}),
  });
  const dubUrl = megaPlayDubUrl(resolvedDub);
  const skipQuery = useQuery({
    enabled: type === "tv" && Boolean(id) && (!isAnime || !ani.isPending),
    staleTime: 30 * 60_000,
    queryKey: ["skip-times", type, id, s ?? 1, e ?? 1, resolvedDub?.malId ?? null, resolvedDub?.episode ?? null],
    queryFn: () => fetchSkipTimes({
      data: {
        tmdbId: id,
        mediaType: type,
        season: s ?? 1,
        episode: e ?? 1,
        malId: resolvedDub?.malId ?? null,
        aniEpisode: resolvedDub?.episode ?? null,
      },
    }),
  });
  const mergedSkips: SkipTimes = {
    intro: (audio === "dub" ? playerSkips.intro : null) ?? skipQuery.data?.intro ?? playerSkips.intro,
    outro: (audio === "dub" ? playerSkips.outro : null) ?? skipQuery.data?.outro ?? playerSkips.outro,
  };
  const activeSkip = activeSkipSegment(playTime, mergedSkips);
  useEffect(() => {
    if (!activeSkip) return;
    const shouldAuto = (activeSkip.kind === "intro" && autoPrefs.autoSkipIntro) || (activeSkip.kind === "outro" && autoPrefs.autoSkipOutro);
    if (!shouldAuto) return;
    const segKey = `${id}:${s ?? 1}:${e ?? 1}:${activeSkip.kind}:${Math.round(activeSkip.end)}`;
    if (lastAutoSkippedRef.current.key === segKey && Date.now() - lastAutoSkippedRef.current.at < 4000) return;
    lastAutoSkippedRef.current = { key: segKey, at: Date.now() };
    if (activeSkip.kind === "outro" && advanceEpisode()) return;
    seekActivePlayer(activeSkip.end);
  }, [activeSkip, autoPrefs.autoSkipIntro, autoPrefs.autoSkipOutro, id, s, e, advanceEpisode, seekActivePlayer]);
  const waitingForDub = source === "framextv" && isAnime && audio === "dub" && !dubUrl;
  const providerEpisode = toSeasonRelative({
    seasons: tmdbSeasons,
    seasonNumber: s ?? 1,
    episodeNumber: e ?? 1,
    ...(seasonEpisodes ? { seasonEpisodes } : {}),
  }).episodeNumber;
  if (source === "bingeapi") src = bingeApiUrl(type, id, s, providerEpisode);
  else if (source === "custom") src = customPlayerUrl(customSource, type, id, s, providerEpisode);
  else if (type === "tv" && src.startsWith("https://framextv.cc/embed/tv/")) src = `https://framextv.cc/embed/tv/${encodeURIComponent(id)}/${s ?? 1}/${providerEpisode}?season=${s ?? 1}&episode=${providerEpisode}&autoplay=1`;
  if (source === "framextv" && isAnime && dubUrl && audio === "dub") src = dubUrl;
  const startAt = fresh ? 0 : Math.floor(resume);
  const playSrc = startAt > 5 ? `${src}${src.includes("?") ? "&" : "?"}progress=${startAt}&t=${startAt}` : src;
  const skipOverlay = activeSkip ? <Button onClick={() => { if (activeSkip.kind === "outro" && advanceEpisode()) return; seekActivePlayer(activeSkip.end); }} className="absolute bottom-20 right-4 z-20 h-10 rounded-full font-bold text-sm">{activeSkip.kind === "intro" ? "Skip Intro ⏭" : "Skip Outro ⏭"}</Button> : null;
  const party = async () => { if (!d) return; try { const p = await createParty({ media_type: type, media_id: id, title, poster: d.poster_path, is_private: false, ...(type === "tv" ? { season: s ?? 1, episode: e ?? 1 } : {}), ...(isAnime && audio === "dub" ? { audio: "dub", anilist_id: resolvedDub?.aniId ?? null } : {}) }); navigate({ to: "/party/$id", params: { id: p.id } }); } catch { /* signed out */ } };
  const share = () => navigator.clipboard?.writeText(location.href);
  const toDetails = (cls: string, label: ReactNode) => type === "tv"
    ? <Link to="/tv/$id" params={{ id }} className={cls}>{label}</Link>
    : <Link to="/movie/$id" params={{ id }} className={cls}>{label}</Link>;
  return (
    <Shell>
      {d?.backdrop_path && (
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 opacity-30">
          <img src={img(d.backdrop_path, "w780")} alt="" className="w-full h-full object-cover blur-3xl scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/70 to-background" />
        </div>
      )}
      <div className="relative max-w-6xl mx-auto mt-5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3 min-w-0">
            {toDetails(pill, "← Back to Details")}
            <div className="min-w-0">
              <p className="font-display font-extrabold text-[17px] truncate">{title} <span className="ml-1 align-middle rounded-full border border-border bg-secondary/60 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">{type === "tv" ? "Series" : "Film"}</span></p>
              <p className="text-xs text-muted-foreground">{year}{d?.genres?.length ? ` · ${d.genres.slice(0, 2).map((g: any) => g.name).join(" / ")}` : ""}{sub ? ` · ${sub}` : ""}</p>
            </div>
          </div>
          <div className="flex gap-2"><button className={pill} onClick={party}>🎉 Watch Party</button><button className={pill}>＋ Add to List</button><button className={pill} onClick={share}>⤴ Share</button></div>
        </div>
        {startAt > 5 && <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground"><span>Resumed at <b className="text-foreground">{fmt(startAt)}</b></span><button className="underline font-semibold text-foreground" onClick={() => { setFresh(true); last.current.time = 0; setKey(k => k + 1); }}>Start from beginning</button></div>}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-border bg-secondary/50 p-1">
            {([["framextv", "FrameXTV"], ["bingeapi", "BingeAPI"], ["custom", "Custom Player 1"], ["custom2", "Custom Player 2"]] as const).map(([key, label]) => (
              <Button variant="ghost" size="sm" key={key} aria-pressed={source === key} onClick={() => setSource(key)} className={`h-8 px-3 sm:px-4 rounded-full text-[13px] font-bold ${source === key ? "bg-foreground text-background hover:bg-foreground/90 hover:text-background" : "text-muted-foreground"}`}>{label}</Button>
            ))}
          </div>
          {isAnime && (
            <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Anime audio" className="inline-flex shrink-0 rounded-full border border-border bg-secondary/50 p-1">
              {(["sub", "dub"] as const).map(a => (
                <Button key={a} variant="ghost" size="sm" aria-pressed={source === "framextv" && audio === a} onClick={() => { setAudio(a); setSource("framextv"); }} className={`h-8 px-4 rounded-full text-[13px] font-bold uppercase ${source === "framextv" && audio === a ? "bg-foreground text-background" : "text-muted-foreground"}`}>{a}</Button>
              ))}
            </div>
            </div>
          )}
        </div>
        <div ref={playerRoot} data-episode-player className="mt-4 [&:fullscreen]:mt-0 [&:fullscreen]:bg-background [&:fullscreen]:h-screen [&:fullscreen]:w-screen [&:fullscreen>div]:w-full [&:fullscreen>div]:h-full [&:fullscreen_[data-player-wrapper]]:h-full [&:fullscreen_[data-player-wrapper]]:aspect-auto [&:fullscreen_[data-player-wrapper]]:rounded-none [&:fullscreen_details]:hidden">
          {waitingForDub ? (
            <div className="w-full aspect-video rounded-lg bg-secondary/40 ring-1 ring-border flex flex-col items-center justify-center gap-3 text-sm text-muted-foreground">
              {ani.isPending || ani.isFetching ? (
                <span>Loading dubbed episode…</span>
              ) : (
                <>
                  <span>Couldn’t load dubbed stream right now.</span>
                  <Button size="sm" variant="outline" onClick={() => void ani.refetch()}>Retry Dub</Button>
                </>
              )}
            </div>
          ) : source === "custom2" ? (
            <CustomPlayer2 key={key} startAt={startAt} title={`${title}${year ? ` (${year})` : ""}${type === "tv" ? ` — S${s ?? 1}E${e ?? 1}` : ""}`} overlay={skipOverlay} mediaIdentity={{ type, id, season: s ?? 1, episode: providerEpisode }} onProgress={(time, duration) => { last.current = { time, duration }; setPlayTime(time); if (duration > 60 && time >= duration - 0.5 && autoPrefsRef.current.autoNextEpisode) advanceEpisode(); }} />
          ) : source === "custom" ? (
            <CustomPlayer key={key} startAt={startAt} src={playSrc} title={`${title}${year ? ` (${year})` : ""}${type === "tv" ? ` — S${s ?? 1}E${e ?? 1}` : ""}`} source={customSource} onSourceChange={setCustomSource} frameRef={frameRef} onFullscreen={() => void fullscreen()} overlay={skipOverlay} mediaIdentity={{ type, id, season: s ?? 1, episode: providerEpisode }} onProgress={(time, duration) => { last.current = { time, duration }; setPlayTime(time); if (duration > 60 && time >= duration - 0.5 && autoPrefsRef.current.autoNextEpisode) advanceEpisode(); }} />
          ) : (
            <Player
              key={key}
              src={playSrc}
              title="BirchOS TV Stream Player"
              frameRef={frameRef}
              overlay={skipOverlay}
              {...(audio === "dub" ? { onUseSub: () => setAudio("sub") } : {})}
            />
          )}
        </div>
        <div className="mt-3 flex items-center gap-3 flex-wrap">
          <Button variant="outline" className={pill} onClick={fullscreen} aria-pressed={isFull}>{isFull ? "⤡ Exit Fullscreen" : fullscreenBlocked ? "⛶ Return to Fullscreen" : "⛶ Fullscreen"}</Button>
          <label className={`${pill} cursor-pointer select-none`}>
            <input type="checkbox" checked={autoPrefs.autoSkipIntro} onChange={ev => updateAutoPref({ autoSkipIntro: ev.target.checked })} className="accent-primary size-3.5 rounded" />
            Auto Skip Intro
          </label>
          <label className={`${pill} cursor-pointer select-none`}>
            <input type="checkbox" checked={autoPrefs.autoSkipOutro} onChange={ev => updateAutoPref({ autoSkipOutro: ev.target.checked })} className="accent-primary size-3.5 rounded" />
            Auto Skip Outro
          </label>
          {type === "tv" && (
            <>
            <label className={`${pill} cursor-pointer select-none`}>
              <input type="checkbox" checked={autoPrefs.autoNextEpisode} onChange={ev => updateAutoPref({ autoNextEpisode: ev.target.checked })} className="accent-primary size-3.5 rounded" />
              Auto Next Episode
            </label>
            <label className={`${pill} cursor-pointer select-none`}>
              <input type="checkbox" checked={Boolean(autoPrefs.autoReFullscreen)} onChange={ev => { updateAutoPref({ autoReFullscreen: ev.target.checked }); if (!ev.target.checked) { keepFullscreenRef.current = null; setFullscreenBlocked(false); } }} className="accent-primary size-3.5 rounded" />
              Auto Re-Fullscreen
            </label>
            </>
          )}
        </div>
        <div className="mt-7 flex items-start justify-between gap-6 flex-wrap">
          <div className="max-w-2xl">
            <h1 className="font-display font-extrabold text-[clamp(28px,3.6vw,48px)] leading-[0.95] tracking-[-0.025em] [font-stretch:88%]">{title} <span className="text-base font-sans text-primary align-middle">★ {d?.vote_average?.toFixed(1)}</span></h1>
            <p className="text-[13px] text-muted-foreground mt-2">{[year, rt, type === "tv" ? "Series" : "Feature Film"].filter(Boolean).join(" · ")} {d?.genres?.length ? <> · <span className="font-bold text-foreground">{d.genres.map((g: any) => g.name).join(" · ")}</span></> : null}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">{d?.overview}</p>
          </div>
          <div className="flex gap-2">
            <button className={pill} onClick={share}>⤴ Share</button>
            <button className={pill} onClick={() => setKey(k => k + 1)}>↻ Restart</button>
            {toDetails(pill, "ⓘ Details")}
          </div>
        </div>
        {children}
        <div><Rail title="More Like This" items={d?.recommendations?.results ?? []} type={type} /></div>
      </div>
    </Shell>
  );
}
