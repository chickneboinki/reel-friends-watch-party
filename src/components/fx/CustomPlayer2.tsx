import { useEffect, useRef, useState, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePreferences } from "@/lib/preferences";
import { CustomPlayer as UploadedPlayer } from "@/components/player";
import type { StreamServer, SubtitleTrack } from "@/components/player/types/player";
import { readStoredGate, resolveCnoStreams, writeStoredGate } from "@/lib/cno";

type Props = {
  title: string; startAt?: number; overlay?: ReactNode;
  onProgress?: (time: number, duration: number) => void;
  mediaIdentity: { type: "movie" | "tv"; id: string; season: number; episode: number };
};

/** Custom Player 2: CNO HLS streams in the uploaded native player. */
export function CustomPlayer2({ title, startAt = 0, overlay, onProgress, mediaIdentity }: Props) {
  const prefs = usePreferences();
  const { type, id, season, episode } = mediaIdentity;
  const [gate, setGate] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [servers, setServers] = useState<StreamServer[]>([]);
  const [subtitles, setSubtitles] = useState<SubtitleTrack[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(false);
  const seq = useRef(0);

  useEffect(() => { const g = readStoredGate(); setGate(g); setDraft(g); }, []);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const run = ++seq.current;
    setServers([]); setMessage("");
    if (gate === null) return;
    setLoading(true);
    resolveCnoStreams(type, id, season, episode, gate)
      .then((r) => { if (run === seq.current) { setServers(r.servers); setSubtitles(r.subtitles); setDraft(r.gate); } })
      .catch((e: unknown) => { if (run === seq.current) setMessage(e instanceof Error ? e.message : "CNO failed to load."); })
      .finally(() => { if (run === seq.current) setLoading(false); });
  }, [gate, attempt, type, id, season, episode]);

  const save = () => { writeStoredGate(draft.trim()); setGate(draft.trim()); setEditing(false); setAttempt((a) => a + 1); };
  const retry = () => { setEditing(false); setGate(""); setAttempt((a) => a + 1); };
  const form = (
    <form className="flex w-full max-w-md flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); save(); }}>
      <Input aria-label="CNO access code" placeholder="Paste CNO g= access code" value={draft} onChange={(e) => setDraft(e.target.value)} />
      <Button type="submit" disabled={!draft.trim()}>Load stream</Button>
    </form>
  );

  if (gate === null || editing || message || loading || !servers.length) {
    return (
      <div className="w-full aspect-video rounded-lg bg-secondary/40 ring-1 ring-border flex flex-col items-center justify-center gap-3 p-4 text-center text-sm text-muted-foreground">
        {loading ? <span className="inline-flex items-center gap-2"><LoaderCircle className="size-4 animate-spin" />Loading CNO stream…</span> : (
          <>
            <span>{message || "Paste a CNO access code, or let the app fetch one automatically."}</span>
            {form}
            <Button type="button" variant="outline" size="sm" onClick={retry}>Get code automatically</Button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <UploadedPlayer key={`${type}:${id}:${season}:${episode}`} title={title} servers={servers} subtitles={subtitles} storageKey={`cno-${type}-${id}-${season}-${episode}`} autoPlay={prefs.autoStart} startAt={startAt} maxRetries={0} {...(onProgress ? { onProgress } : {})} overlay={overlay} onPlaybackError={(m) => setMessage(m)} />
      <button type="button" className="text-xs text-muted-foreground underline" onClick={() => setEditing(true)}>Change CNO access code</button>
    </div>
  );
}
