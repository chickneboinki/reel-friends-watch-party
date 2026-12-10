import { Button } from "@/components/ui/button";
import { AlertTriangle, Check, LoaderCircle, RefreshCw, Server, ShieldCheck } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ServerHealth, StreamServer } from "./types/player";

export function StreamRecoveryDialog({
  open,
  servers,
  activeServer,
  serverHealth,
  errorMessage,
  onOpenChange,
  onRetry,
  onSelect,
}: {
  open: boolean;
  servers: StreamServer[];
  activeServer?: StreamServer | undefined;
  serverHealth: Record<string, ServerHealth>;
  errorMessage: string | null;
  onOpenChange: (open: boolean) => void;
  onRetry: () => void;
  onSelect: (id: string) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden rounded-lg border-foreground/10 bg-player-background/95 p-0 text-player-foreground backdrop-blur-2xl sm:max-w-lg">
        <div className="border-b border-foreground/10 bg-secondary/50 p-6 sm:p-7">
          <div className="mb-5 flex size-11 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
            <AlertTriangle className="size-5" />
          </div>
          <DialogHeader>
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              Stream recovery
            </p>
            <DialogTitle className="text-2xl tracking-normal">
              Let’s get you back to the film.
            </DialogTitle>
            <DialogDescription className="pt-2 leading-relaxed">
              {errorMessage ??
                "The available routes stopped responding. Reload this route or choose another server."}
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="p-5 sm:p-6">
          <div className="space-y-2">
            {servers.map((server) => {
              const active = activeServer?.id === server.id;
              return (
                <Button variant="ghost"
                  type="button"
                  key={server.id}
                  onClick={() => onSelect(server.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border border-foreground/10 p-3 text-left transition hover:border-primary/40 hover:bg-primary/5",
                    active && "border-primary/30 bg-primary/5",
                  )}
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-secondary">
                    <Server className="size-4 text-muted-foreground" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{server.name}</span>
                    <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                      {server.type} · {serverHealth[server.id] ?? "ready to try"}
                    </span>
                  </span>
                  {active && <Check className="size-4 text-primary" />}
                </Button>
              );
            })}
          </div>
          <Button variant="ghost"
            type="button"
            onClick={onRetry}
            className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RefreshCw className="size-4" /> Reload current server
          </Button>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[10px] text-muted-foreground">
            <ShieldCheck className="size-3.5" /> Your position, audio and subtitle choices are
            preserved.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
