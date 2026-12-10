import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PLAYER_SANDBOX, usePreferences, withPlaybackPreferences } from "@/lib/preferences";
import { withPreferredServer } from "@/lib/server-order";
import { clearPlayerLog, getPlayerLog, playerLog, shortUrl, subscribePlayerLog } from "@/lib/player-log";

// MegaPlay refuses sandboxed iframes, so it always plays through Birch Relay,
// which applies the same restrictions via response CSP instead of the attribute.
const needsRelay = (src: string) => src.includes("megaplay.buzz") || src.startsWith("https://framextv.cc/embed/");
// With the proxy on, every stream source (frameXTV movies, SUB, DUB) goes
// through Birch Relay. Only YouTube trailers stay direct; they break when rewritten.
const directOnly = (src: string) => /^https:\/\/([a-z0-9-]+\.)*(youtube-nocookie\.com)\//.test(src);

export function StreamPlayer({ src: rawSrc, title, frameRef, overlay, forceRelay = false, relaySandbox = true, directSandbox = true, connectionMode, onUseSub }: { onUseSub?: () => void; directSandbox?: boolean; connectionMode?: "direct" | "relay"; relaySandbox?: boolean; src: string; title: string; frameRef?: { current: HTMLIFrameElement | null }; forceRelay?: boolean; overlay?: import("react").ReactNode }) {
  const prefs = usePreferences();
  const src = withPlaybackPreferences(withPreferredServer(rawSrc), prefs);
  const isBinge = src.startsWith("https://bingeapi.st/");
  const skipRelay = directOnly(src);
  const mode = connectionMode === "direct" ? "none" : connectionMode === "relay" || forceRelay || needsRelay(src) || (prefs.proxy === "birch" && !skipRelay) ? "birch" : "none";
  const ref = useRef<HTMLIFrameElement>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  // Wait for this profile's saved connection choice so a relay viewer never
  // briefly loads the source directly first.
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    const iframe = ref.current;
    if (!iframe || !ready) return;
    let active = true; setError("");
    clearPlayerLog();
    playerLog("info", `Loading ${shortUrl(src)} (${mode === "birch" ? "Birch Relay" : "direct, pop-ups and redirects blocked"})`);
    if (prefs.proxy === "birch" && mode === "none") playerLog("info", "This source plays directly because it does not work through Birch Relay.");
    const onLoad = () => {
      if (!active || iframe.src === "about:blank") return;
      playerLog("info", "Player frame loaded");
      try {
        if (iframe.contentDocument?.body?.textContent?.startsWith("Internal Service Worker Error:")) {
          setError("The stream connection failed. Retry the stream or choose another source.");
        }
      } catch { /* Direct cross-origin players expose errors through their own controls. */ }
    };
    iframe.addEventListener("load", onLoad);
    if (mode === "none") { iframe.src = src; return () => { active = false; iframe.removeEventListener("load", onLoad); iframe.src = "about:blank"; }; }
    let stopRecovery: (() => void) | undefined;
    // Coalesce rapid source switches and never start an obsolete async import.
    const start = setTimeout(() => {
    void import("@/lib/relay/controller").then(m => active ? m.openProxied(iframe, src, () => active, () => {
      if (active) setError("The stream is still unavailable after 3 automatic retries. Try another server in connection settings.");
    }, message => { if (active) setError(message); }, relaySandbox && !isBinge) : undefined).then(cleanup => { if (active) { stopRecovery = cleanup; playerLog("info", "Birch Relay started"); } else cleanup?.(); }).catch(e => {
      const msg = e instanceof Error ? e.message : "Birch Relay could not start.";
      if (active) { setError(msg); playerLog("error", msg); }
    });
    }, 200);
    const ping = setInterval(() => { void navigator.serviceWorker?.getRegistration("/scramjet/p/").then(reg => reg?.active?.postMessage({ type: "birchos-keepalive" })).catch(() => {}); }, 15000);
    return () => { active = false; clearTimeout(start); stopRecovery?.(); clearInterval(ping); iframe.removeEventListener("load", onLoad); iframe.src = "about:blank"; };
  }, [src, mode, ready, prefs.proxy, relaySandbox, retry]);
  return <div>
    <div data-player-wrapper className="relative w-full aspect-video rounded-lg overflow-hidden bg-background ring-1 ring-border">
      <iframe key={`${mode}:${src}`} data-stream={src} ref={el => { ref.current = el; if (frameRef) frameRef.current = el; }} title={title} sandbox={mode === "none" && directSandbox && !isBinge ? PLAYER_SANDBOX : undefined} className="absolute inset-0 size-full border-0" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="origin" />
      {overlay}
      {error && <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background p-5 text-center"><p>{error}</p><div className="flex flex-wrap justify-center gap-2"><Button variant="outline" onClick={() => { setError(""); setRetry(value => value + 1); }}>Retry stream</Button>{onUseSub && <Button variant="outline" onClick={onUseSub}>Use Sub instead</Button>}<Button asChild variant="outline"><Link to="/settings">Connection settings</Link></Button></div></div>}
    </div>
    <PlayerLogs />
  </div>;
}

const EMPTY: ReturnType<typeof getPlayerLog> = [];
const getServerLog = () => EMPTY;
function PlayerLogs() {
  const entries = useSyncExternalStore(subscribePlayerLog, getPlayerLog, getServerLog);
  const problems = entries.filter(e => e.level !== "info").length;
  const copy = () => navigator.clipboard?.writeText(entries.map(e => `${new Date(e.at).toLocaleTimeString()} ${e.level.toUpperCase()} ${e.message}`).join("\n"));
  return <details className="mt-3 rounded-lg border border-border bg-secondary/30 text-xs">
    <summary className="cursor-pointer select-none px-3 py-2 font-bold text-muted-foreground">Player logs {problems > 0 && <span className="ml-1 rounded-full bg-destructive px-2 py-0.5 text-destructive-foreground">{problems} issue{problems > 1 ? "s" : ""}</span>}</summary>
    <div className="flex justify-end gap-2 px-3"><button className="underline" onClick={copy}>Copy</button></div>
    <ol className="max-h-56 overflow-auto px-3 pb-3 font-mono leading-relaxed">
      {entries.length === 0 ? <li className="text-muted-foreground">No activity yet.</li> : entries.map((e, i) => <li key={i} className={e.level === "error" ? "text-destructive" : e.level === "warn" ? "text-primary" : "text-muted-foreground"}>{new Date(e.at).toLocaleTimeString()} · {e.message}</li>)}
    </ol>
  </details>;
}
