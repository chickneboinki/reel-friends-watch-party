import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Shell, img } from "@/components/fx/Shell";
import { StreamPlayer } from "@/components/fx/StreamPlayer";
import { supabase } from "@/integrations/supabase/client";
import { tmdb } from "@/lib/tmdb.functions";
import { fmt, parsePlayerMessage } from "@/lib/progress";
import { getActiveProfile } from "@/lib/profiles";
import { joinByCode, saveParty, partySrc, partyTime, type Party, type PartyMessage } from "@/lib/party";
import { megaPlayDubUrl } from "@/lib/anime-resolver";
import { fetchAnimeShowLookup, resolveShowEpisode } from "@/lib/anime-lookup";
import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";
import { playPartyVideo } from "@/lib/party-audio";

export const Route = createFileRoute("/party_/$id")({
  head: () => ({ meta: [{ title: "Watch Party — BirchOS TV" }, { name: "description", content: "Watch together in sync with live chat on BirchOS TV." }, { property: "og:title", content: "Join my Watch Party — BirchOS TV" }, { property: "og:description", content: "Watch together in sync with live chat on BirchOS TV." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Room,
});

const btn = "h-9 px-3.5 rounded-full border border-border bg-secondary/60 text-[13px] font-bold inline-flex items-center gap-1.5 hover:bg-secondary transition-colors disabled:opacity-40";
const REACTIONS = ["😂", "🔥", "😱", "❤️", "👏", "💀"];
type Viewer = { uid: string; name: string; avatar: string; host: boolean };

function Room() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const [party, setParty] = useState<Party | null>(null);
  const [localAudio, setLocalAudio] = useState<"sub" | "dub" | null>(null);
  const audio = localAudio ?? party?.audio ?? "sub";
  useEffect(() => { setLocalAudio(null); }, [id, party?.audio]);
  const [missing, setMissing] = useState(false);
  const [uid, setUid] = useState("");
  const [msgs, setMsgs] = useState<PartyMessage[]>([]);
  const [viewers, setViewers] = useState<Viewer[]>([]);
  const [chatOpen, setChatOpen] = useState(true);
  const [floaters, setFloaters] = useState<{ k: number; e: string; x: number }[]>([]);
  const [, tick] = useState(0);
  const roomRef = useRef<HTMLDivElement>(null);
  const refresh = async () => { const { data } = await supabase.from("watch_parties").select("*").eq("id", id).maybeSingle(); if (data) setParty(p => (p && p.state_at === data.state_at && p.playing === data.playing ? p : data)); };
  const chanRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const me = getActiveProfile();

  useEffect(() => {
    let alive = true;
    void (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!alive) return; setUid(u.user?.id ?? "");
      const { data } = await supabase.from("watch_parties").select("*").eq("id", id).maybeSingle();
      if (!alive) return; if (!data) return setMissing(true);
      setParty(data);
      if (u.user && data.host_id !== u.user.id) window.__lovableEvents?.track?.("project.party_joined", { visibility: data.is_private ? "private" : "public" });
      if (u.user && data.host_id !== u.user.id) await supabase.from("party_members").upsert({ party_id: id, user_id: u.user.id }).then(() => {});
      const { data: m } = await supabase.from("party_messages").select("*").eq("party_id", id).order("created_at", { ascending: true }).limit(200);
      if (alive) setMsgs(m ?? []);
    })();
    return () => { alive = false; };
  }, [id]);

  // Live party state, chat, presence and reactions.
  useEffect(() => {
    if (!uid) return;
    const ch = supabase.channel(`party:${id}`, { config: { presence: { key: uid } } });
    ch.on("postgres_changes", { event: "UPDATE", schema: "public", table: "watch_parties", filter: `id=eq.${id}` }, p => setParty(p.new as Party))
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "watch_parties", filter: `id=eq.${id}` }, () => setMissing(true))
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "party_messages", filter: `party_id=eq.${id}` }, p => setMsgs(m => m.some(x => x.id === (p.new as PartyMessage).id) ? m : [...m, p.new as PartyMessage]))
      .on("broadcast", { event: "react" }, ({ payload }) => float(String(payload.e)))
      .on("presence", { event: "sync" }, () => setViewers(Object.values(ch.presenceState<Viewer>()).flatMap(v => v[0] ? [v[0]] : [])))
      .subscribe(st => { if (st === "SUBSCRIBED") void refresh(); if (st === "SUBSCRIBED") void ch.track({ uid, name: me?.name ?? "Guest", avatar: me?.avatar_url ?? "", host: false }); });
    chanRef.current = ch;
    return () => { chanRef.current = null; void supabase.removeChannel(ch); };
  }, [id, uid]);
  useEffect(() => { const t = setInterval(() => tick(n => n + 1), 1000); return () => clearInterval(t); }, []);
  // Coming back to the tab or the network: pull the host's latest state.
  useEffect(() => {
    const on = () => { if (document.visibilityState === "visible") void refresh(); };
    document.addEventListener("visibilitychange", on); window.addEventListener("online", on);
    return () => { document.removeEventListener("visibilitychange", on); window.removeEventListener("online", on); };
  }, [id]);
  // The player loads once at the live moment; after that it is steered by remote commands
  // (frameXTV accepts {action: play|pause|seek}) so nobody reloads when the host acts.
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const [needsSound, setNeedsSound] = useState(false);
  const audioBlocked = useRef(false);
  const partyRef = useRef<Party | null>(null); partyRef.current = party;
  const [mountKey, setMountKey] = useState(0);
  useEffect(() => { audioBlocked.current = false; setNeedsSound(false); }, [id, mountKey, audio, party?.playing]);
  const [drag, setDrag] = useState<number | null>(null);
  const startAt = useMemo(() => (party ? partyTime(party) : 0), [mountKey, !!party, party?.playing]);
  const mountedAt = useRef(0); const readyRef = useRef(false);
  useEffect(() => { mountedAt.current = Date.now(); readyRef.current = false; }, [mountKey, party?.playing]);
  const lastSeen = useRef({ time: -1, at: 0 });
  const lastSeek = useRef(0);
  // Through Birch Relay the player lives in a same-origin frame, so its <video> can be driven
  // directly; direct (cross-origin) frames are driven with frameXTV's postMessage commands.
  const findVideo = (): HTMLVideoElement | null => {
    const walk = (w: Window | null | undefined, depth: number): HTMLVideoElement | null => {
      if (!w || depth > 4) return null;
      try {
        const doc = w.document; const v = doc.querySelector("video"); if (v) return v;
        for (const f of Array.from(doc.querySelectorAll("iframe"))) { const r = walk(f.contentWindow, depth + 1); if (r) return r; }
      } catch { /* cross-origin */ }
      return null;
    };
    return walk(frameRef.current?.contentWindow, 0);
  };
  const playLocal = (video: HTMLVideoElement, enableSound = false) => {
    if (audioBlocked.current && !enableSound) return;
    void playPartyVideo(video, enableSound).then(played => {
      if (findVideo() !== video) return;
      audioBlocked.current = !played;
      setNeedsSound(!played || video.muted || video.volume === 0);
    });
  };
  const enableSound = () => {
    const video = findVideo();
    if (!video) { toast.info("Player is still loading. Try again in a moment."); return; }
    if (partyRef.current?.playing) playLocal(video, true);
    else { video.defaultMuted = false; video.muted = false; if (video.volume === 0) video.volume = 1; setNeedsSound(false); }
  };
  const cmd = (m: { action: string; time?: number }) => {
    const v = findVideo();
    if (v) {
      if (m.action === "seek" && typeof m.time === "number") v.currentTime = m.time;
      if (m.action === "play") playLocal(v);
      if (m.action === "pause") v.pause();
      return;
    }
    try { frameRef.current?.contentWindow?.postMessage(m, "*"); } catch { /* frame gone */ }
  };
  const applyState = (force = false) => { const p = partyRef.current; if (!p) return; const L = lastSeen.current; const est = L.time >= 0 ? L.time + (Date.now() - L.at) / 1000 : -99; const target = partyTime(p); if (force || Math.abs(est - target) > 2) cmd({ action: "seek", time: target }); cmd({ action: p.playing ? "play" : "pause" }); };
  useEffect(() => { applyState(true); }, [party?.state_at, party?.playing]);
  const onTime = (time: number) => {
    const p = partyRef.current; if (!p || !(time > 0)) return;
    readyRef.current = true;
    const expected = partyTime(p), prev = lastSeen.current;
    lastSeen.current = { time, at: Date.now() };
    const canSeek = Date.now() - lastSeek.current > 4000;
    // First seconds after loading the player may jump to its own saved spot: pull everyone (host too) to the party time.
    if (Date.now() - mountedAt.current < 15000 || uidRef.current !== p.host_id) {
      if (Math.abs(time - expected) > 4 && canSeek) { lastSeek.current = Date.now(); cmd({ action: "seek", time: expected }); }
      return;
    }
    // Host skipped inside the player itself: share the new spot with everyone.
    const drift = prev.time >= 0 ? Math.abs(time - (prev.time + (Date.now() - prev.at) / 1000)) : 0;
    if (p.playing && drift > 5 && canSeek) void hostSync(time);
  };
  useEffect(() => {
    const onMsg = (ev: MessageEvent) => {
      const f = frameRef.current?.contentWindow; if (!f || ev.source !== f) return;
      if (ev.data && typeof ev.data === "object" && (ev.data as any).event === "frameXTV:ready") { if (!readyRef.current) { readyRef.current = true; applyState(); } return; }
      const m = parsePlayerMessage(ev.data); if (m) onTime(m.time);
    };
    window.addEventListener("message", onMsg);
    // Read the relay player's clock directly, and keep its play/pause matched to the party.
    const poll = setInterval(() => {
      const v = findVideo(), p = partyRef.current; if (!v || !p) return;
      setNeedsSound(audioBlocked.current || v.muted || v.volume === 0);
      if (!v.paused) onTime(v.currentTime);
      if (p.playing && v.paused && v.readyState > 2) playLocal(v);
    }, 1000);
    // Guests re-check every few seconds even if the player is quiet.
    const t = setInterval(() => { const p = partyRef.current; if (p && uidRef.current !== p.host_id) { const L = lastSeen.current; const est = L.time >= 0 ? L.time + (p.playing ? (Date.now() - L.at) / 1000 : 0) : -99; if (Math.abs(est - partyTime(p)) > 4) applyState(); } }, 8000);
    return () => { window.removeEventListener("message", onMsg); clearInterval(t); clearInterval(poll); };
  }, []);
  const uidRef = useRef(""); uidRef.current = uid;
  const hostSync = async (position: number) => {
    const p = partyRef.current; if (!p) return;
    const next = { position, state_at: new Date().toISOString() };
    setParty({ ...p, ...next });
    await supabase.from("watch_parties").update(next).eq("id", p.id);
  };

  const d = useQuery({ enabled: !!party, queryKey: ["detail", party?.media_type, party?.media_id], queryFn: () => { if (!party) throw new Error("Party not loaded"); return tmdb({ data: { path: `/${party.media_type}/${party.media_id}` } }); } }).data;
  const anime = d?.original_language === "ja" && (d?.genres ?? []).some((g: any) => g.id === 16);
  const partySeason = useQuery({
    enabled: Boolean(party && party.media_type === "tv" && (anime || audio === "dub")),
    queryKey: ["season", party?.media_id, party?.season ?? 1],
    queryFn: () => { if (!party) throw new Error("Party not loaded"); return tmdb({ data: { path: `/tv/${party.media_id}/season/${party.season ?? 1}` } }); },
  }).data;
  const partyDub = useQuery({
    enabled: Boolean(party && d && (anime || audio === "dub") && (party.media_type !== "tv" || partySeason)),
    staleTime: 30 * 60_000,
    queryKey: ["anime-show", party?.media_type, party?.media_id],
    queryFn: () => { if (!party) throw new Error("Party not loaded"); return fetchAnimeShowLookup({
      tmdbId: party.media_id,
      mediaType: party.media_type as "movie" | "tv",
      titles: [d?.original_name, d?.name, d?.original_title, d?.title].filter((x): x is string => Boolean(x)),
      firstAirDate: d?.first_air_date ?? d?.release_date ?? null,
      seasons: (d?.seasons ?? []).map((x: any) => ({ season_number: Number(x.season_number), episode_count: x.episode_count ?? null, air_date: x.air_date ?? null, name: x.name ?? null })),
      seasonNumber: party.season ?? 1,
      episodeNumber: party.episode ?? 1,
      ...(partySeason?.episodes ? { seasonEpisodes: partySeason.episodes.map((ep: any) => ({ episode_number: Number(ep.episode_number), air_date: ep.air_date ?? null })) } : {}),
    }); },
  });
  const partySeasons = (d?.seasons ?? []).map((x: any) => ({ season_number: Number(x.season_number), episode_count: x.episode_count ?? null, air_date: x.air_date ?? null, name: x.name ?? null }));
  const partySeasonEpisodes = partySeason?.episodes?.map((ep: any) => ({ episode_number: Number(ep.episode_number), air_date: ep.air_date ?? null }));
  const resolvedPartyDubUrl = megaPlayDubUrl(
    party ? resolveShowEpisode(partyDub.data, {
      mediaType: party.media_type as "movie" | "tv",
      seasons: partySeasons,
      seasonNumber: party.season ?? 1,
      episodeNumber: party.episode ?? 1,
      ...(partySeasonEpisodes ? { seasonEpisodes: partySeasonEpisodes } : {}),
    }) : null,
  );
  const float = (e: string) => { const k = Math.random(); setFloaters(f => [...f, { k, e, x: 10 + Math.random() * 80 }]); setTimeout(() => setFloaters(f => f.filter(x => x.k !== k)), 2600); };
  const react = (e: string) => { float(e); void chanRef.current?.send({ type: "broadcast", event: "react", payload: { e } }); };

  if (missing) return <Shell><div className="max-w-md mx-auto mt-24 text-center space-y-4"><h1 className="font-display text-3xl font-extrabold">Party not found</h1><p className="text-muted-foreground">It ended, or it's private and needs a code.</p><JoinCode /><Link to="/party" className={btn}>← All parties</Link></div></Shell>;
  if (!party) return <Shell><p className="mt-24 text-center text-muted-foreground">Joining party…</p></Shell>;

  const isHost = uid === party.host_id;
  const playerSrc = audio === "dub" && party.media_type === "tv" && !partySeason ? null : partySrc({ ...party, audio }, startAt, resolvedPartyDubUrl);
  const selectAudio = async (nextAudio: "sub" | "dub") => {
    setLocalAudio(nextAudio);
    if (!isHost) return;
    const next = { audio: nextAudio, position: partyTime(party), state_at: new Date().toISOString() };
    const { error } = await supabase.from("watch_parties").update(next).eq("id", id);
    if (error) { toast.error("Could not change audio for everyone"); return; }
    setParty(p => p ? { ...p, ...next } : p);
  };
  const now = partyTime(party);
  const duration = d?.runtime ? d.runtime * 60 : (d?.episode_run_time?.[0] ?? 45) * 60;
  const set = async (patch: { playing?: boolean; position?: number }) => {
    const position = Math.max(0, Math.min(duration, patch.position ?? partyTime(party)));
    const next = { playing: patch.playing ?? party.playing, position, state_at: new Date().toISOString() };
    setParty({ ...party, ...next });
    const { error } = await supabase.from("watch_parties").update(next).eq("id", id);
    if (error) toast.error("Could not sync the party");
  };
  const end = async () => { await supabase.from("watch_parties").delete().eq("id", id); navigate({ to: "/party" }); };
  const invite = () => { void navigator.clipboard?.writeText(party.is_private ? `Join my BirchOS TV party with code ${party.code} — ${location.href}` : location.href); toast.success("Invite copied"); };
  const fullscreen = () => document.fullscreenElement ? void document.exitFullscreen() : void roomRef.current?.requestFullscreen();

  return <Shell>
    <div ref={roomRef} className="max-w-[1500px] mx-auto mt-4 bg-background fullscreen:p-4 fullscreen:h-screen fullscreen:max-w-none fullscreen:overflow-auto">
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <Link to="/party" className={btn}>← Parties</Link>
        <div className="min-w-0 flex-1"><p className="font-display font-extrabold text-lg truncate">{party.name}</p><p className="text-xs text-muted-foreground truncate">{party.title}{party.media_type === "tv" ? ` · S${party.season} · E${party.episode}` : ""} · hosted by {party.host_name}</p></div>
        {party.is_private && <button onClick={invite} className="h-9 rounded-full bg-primary/15 border border-primary/40 px-4 font-mono font-bold tracking-[0.25em] text-primary">{party.code}</button>}
        <button onClick={invite} className={btn}>⤴ Invite</button>
        <button onClick={() => setChatOpen(o => !o)} className={btn}>{chatOpen ? "Hide chat" : "💬 Show chat"}</button>
        <button onClick={fullscreen} className={btn}>⛶ Fullscreen</button>
        {<button onClick={() => saveParty(party).then(() => toast.success(`Saved at ${fmt(partyTime(party))}`), () => toast.error("Could not save"))} className={btn}>💾 Save party</button>}
        {isHost && <button onClick={end} className={`${btn} text-destructive`}>End party</button>}
      </div>
      <div className={`grid gap-4 ${chatOpen ? "lg:grid-cols-[1fr_340px]" : ""}`}>
        <div className="min-w-0">
          <div className="relative">
            {party.playing ? (playerSrc ? <StreamPlayer key={`${party.id}:${mountKey}:${audio}`} frameRef={frameRef} src={playerSrc} title={`${party.title} watch party`} />
              : <div role="status" className="aspect-video grid place-content-center gap-3 text-center bg-muted rounded-lg"><p>{partyDub.isFetching ? "Loading dubbed episode…" : "Dub stream did not load"}</p><Button variant="outline" onClick={() => { void partyDub.refetch(); }}>Retry Dub</Button></div>)
            : <div className="relative w-full aspect-video rounded-lg overflow-hidden ring-1 ring-border bg-muted">
              {d?.backdrop_path && <img src={img(d.backdrop_path, "w1280")} alt="" className="absolute inset-0 size-full object-cover opacity-30" />}
              <div className="absolute inset-0 grid place-items-center text-center p-4"><div>
                <p className="font-display text-2xl font-extrabold">{now < 1 ? "Waiting to start" : "Paused"} · {fmt(now)}</p>
                <p className="text-sm text-muted-foreground mt-1">{isHost ? "Press Play to start it for everyone." : `${party.host_name} controls playback.`}</p>
                {isHost && <button onClick={() => set({ playing: true })} className="mt-4 h-12 px-8 rounded-full bg-primary text-primary-foreground font-bold">▶ Play for everyone</button>}
              </div></div>
            </div>}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">{floaters.map(f => <span key={f.k} className="absolute bottom-6 text-4xl animate-[party-float_2.6s_ease-out_forwards]" style={{ left: `${f.x}%` }}>{f.e}</span>)}</div>
          </div>
          <div className="mt-3 rounded-2xl border border-border bg-secondary/30 p-3 flex flex-wrap items-center gap-2">
            {(anime || party.audio === "dub" || party.anilist_id) && <div role="group" aria-label="Anime audio" className="flex gap-1">{(["sub", "dub"] as const).map(a => <Button key={a} variant={audio === a ? "secondary" : "ghost"} size="sm" aria-pressed={audio === a} onClick={() => { void selectAudio(a); }}>{a === "sub" ? "Sub" : "Dub"}</Button>)}</div>}
            <Button variant="outline" size="sm" onClick={() => { void refresh(); setMountKey(k => k + 1); }}>Reload player</Button>
            {party.playing && <Button variant={needsSound ? "default" : "outline"} size="sm" onClick={enableSound}><Volume2 />{needsSound ? "Tap to enable sound" : "Enable sound"}</Button>}
            {isHost ? <>
              <button onClick={() => set({ playing: !party.playing })} className="h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold">{party.playing ? "❚❚" : "▶"}</button>
              <button onClick={() => set({ position: now - 10 })} className={btn}>↺ 10</button>
              <button onClick={() => set({ position: now + 10 })} className={btn}>10 ↻</button>
              <span className="text-xs font-mono tabular-nums w-12 text-right">{fmt(now)}</span>
              <input type="range" min={0} max={duration} step={1} value={drag ?? Math.min(now, duration)} onChange={e => setDrag(+e.currentTarget.value)} onPointerUp={e => { const v = +e.currentTarget.value; setDrag(null); void set({ position: v }); }} onKeyUp={e => { const v = +e.currentTarget.value; setDrag(null); void set({ position: v }); }} className="flex-1 min-w-32 accent-[var(--primary)]" aria-label="Seek for everyone" />
              <span className="text-xs font-mono tabular-nums text-muted-foreground">{fmt(duration)}</span>
            </> : <>
              <span className="text-sm">{party.playing ? "● Live" : "Paused"} at <b className="font-mono">{fmt(now)}</b></span>
              <button onClick={() => { void refresh(); setMountKey(k => k + 1); }} className={btn}>⟳ Re-sync</button>
            </>}
            <div className="ml-auto flex gap-1">{REACTIONS.map(r => <button key={r} onClick={() => react(r)} className="h-9 w-9 rounded-full hover:bg-secondary text-lg">{r}</button>)}</div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground"><span className="font-bold text-foreground">{viewers.length} watching</span>{viewers.slice(0, 12).map(v => <span key={v.uid} title={v.name} className="inline-flex items-center gap-1 rounded-full bg-secondary/60 pl-0.5 pr-2 py-0.5">{v.avatar && <img src={v.avatar} alt="" className="size-5 rounded-full object-cover" />}{v.name}{v.uid === party.host_id && " 👑"}</span>)}</div>
        </div>
        {chatOpen && <Chat partyId={id} uid={uid} hostId={party.host_id} msgs={msgs} onSent={m => setMsgs(x => [...x, m])} />}
      </div>
    </div>
  </Shell>;
}

function Chat({ partyId, uid, hostId, msgs, onSent }: { partyId: string; uid: string; hostId: string; msgs: PartyMessage[]; onSent: (m: PartyMessage) => void }) {
  const [text, setText] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [msgs.length]);
  const send = async () => {
    const body = text.trim().slice(0, 500); if (!body) return; setText("");
    const me = getActiveProfile();
    const { data, error } = await supabase.from("party_messages").insert({ party_id: partyId, user_id: uid, name: me?.name ?? "Guest", avatar: me?.avatar_url ?? null, body }).select().single();
    if (error) toast.error("Message not sent"); else onSent(data);
  };
  return <aside className="rounded-2xl border border-border bg-secondary/30 flex flex-col h-[min(70vh,640px)] lg:h-auto lg:max-h-[calc(100vh-140px)]">
    <p className="px-4 py-3 border-b border-border font-bold text-sm">Party chat</p>
    <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2.5 no-scrollbar">
      {msgs.length === 0 && <p className="text-center text-xs text-muted-foreground mt-6">Say hi 👋</p>}
      {msgs.map(m => <div key={m.id} className="flex gap-2">
        {m.avatar ? <img src={m.avatar} alt="" className="size-7 rounded-full object-cover shrink-0" /> : <span className="size-7 rounded-full bg-muted shrink-0" />}
        <div className="min-w-0"><p className="text-[11px] font-bold">{m.name}{m.user_id === hostId && <span className="ml-1 text-primary">HOST</span>} <span className="font-normal text-muted-foreground">{new Date(m.created_at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</span></p><p className="text-sm break-words">{m.body}</p></div>
      </div>)}
      <div ref={end} />
    </div>
    <form className="p-2 border-t border-border flex gap-2" onSubmit={e => { e.preventDefault(); void send(); }}>
      <input value={text} onChange={e => setText(e.target.value)} maxLength={500} placeholder="Message the party…" className="flex-1 min-w-0 h-10 rounded-xl border border-border bg-background/60 px-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
      <button className="h-10 px-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm">Send</button>
    </form>
  </aside>;
}

function JoinCode() {
  const navigate = useNavigate(); const [c, setC] = useState("");
  return <form className="flex gap-2" onSubmit={async e => { e.preventDefault(); const id = await joinByCode(c).catch(() => null); if (id) navigate({ to: "/party/$id", params: { id } }); else toast.error("No party with that code"); }}>
    <input value={c} onChange={e => setC(e.target.value)} maxLength={6} placeholder="CODE" className="flex-1 h-11 rounded-xl border border-border bg-background/60 px-4 font-mono tracking-[0.3em] uppercase" />
    <button className="h-11 px-5 rounded-xl bg-primary text-primary-foreground font-bold">Join</button>
  </form>;
}
