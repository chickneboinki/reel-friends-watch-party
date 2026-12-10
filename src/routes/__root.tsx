import { useNavigate } from "@tanstack/react-router";
import { useMatches as useImportedMatches } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Personalization } from "@/components/fx/Personalization";
import { Toaster } from "@/components/ui/sonner";
import { isBirchLauncher } from "@/lib/launcher";
import { supabase } from "@/integrations/supabase/client";
import { setActiveProfile } from "@/lib/profiles";
import { AccountContext } from "@/components/fx/AccountAccess";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "BirchOS TV" },
      { name: "description", content: "Discover movies, TV series, and anime on BirchOS TV." },
      { name: "author", content: "BirchOS TV" },
      { property: "og:title", content: "BirchOS TV" },
      { property: "og:description", content: "Discover movies, TV series, and anime on BirchOS TV." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@BirchOS TV" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,600..800&family=Manrope:wght@400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    importedDocument?: {
      html?: import("react").HTMLAttributes<HTMLHtmlElement> & Record<`data-${string}`, string>;
      body?: import("react").HTMLAttributes<HTMLBodyElement> & Record<`data-${string}`, string>;
    };
  }
}

function RootShell({ children }: { children: ReactNode }) {
  const importedDocument = useImportedMatches({ select: matches => matches.at(-1)?.staticData.importedDocument });
  return (
    <html lang="en" {...importedDocument?.html}>
      <head>
        <style href="site-import-inline" precedence="imported-inline">{"@layer imported-inline;"}</style>
        <HeadContent />
      </head>
      <body {...importedDocument?.body}>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const navigate = useNavigate();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setSignedIn(Boolean(session?.user));
      if (!["SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(event)) return;
      if (event === "SIGNED_OUT") {
        void queryClient.cancelQueries();
        queryClient.clear();
        setActiveProfile(null);
      }
      // Keep async auth work outside the auth callback lock.
      setTimeout(() => {
        void router.invalidate();
        if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
        if (event === "SIGNED_IN" && location.pathname === "/auth") void navigate({ to: "/", replace: true });
      }, 0);
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, router, navigate]);
  useEffect(() => {
    if (isBirchLauncher()) document.documentElement.dataset["device"] = "fire-tv";
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AccountContext.Provider value={signedIn}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <ImportedPageBridge />
      <ProfileGate />
      <FullscreenButton />
      <Personalization />
      <Toaster position="top-center" />
      </AccountContext.Provider>
    </QueryClientProvider>
  );
}

// Makes the imported pages' search box and Reels buttons work with the live app.
function ImportedPageBridge() {
  const navigate = useNavigate();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLInputElement | null;
      if (e.key !== "Enter" || t?.tagName !== "INPUT" || t.closest("[data-no-live-search]") || !/search/i.test(t.getAttribute("aria-label") ?? t.placeholder ?? "")) return;
      if (!t.value.trim()) return;
      e.preventDefault();
      navigate({ to: "/search", search: { q: t.value.trim() } });
    };
    // Live search: typing in a copied page's search box opens real results.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onInput = (e: Event) => {
      const t = e.target as HTMLInputElement | null;
      if (t?.tagName !== "INPUT" || location.pathname === "/search" || t.closest("[data-no-live-search]") || !/search/i.test(t.getAttribute("aria-label") ?? t.placeholder ?? "")) return;
      clearTimeout(timer);
      const v = t.value.trim();
      if (v.length >= 2) timer = setTimeout(() => navigate({ to: "/search", search: { q: v } }), 600);
    };
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement | null)?.closest("button");
      const label = b?.textContent?.trim();
      const routes: Record<string, "/" | "/movies" | "/tv" | "/anime" | "/reels" | "/party"> = { Home: "/", Movies: "/movies", TV: "/tv", Anime: "/anime", Reels: "/reels", Parties: "/party" };
      if (b && label && routes[label] && b.closest("nav")) { e.preventDefault(); navigate({ to: routes[label] }); }
      else if (b && label === "Reels") { e.preventDefault(); navigate({ to: "/reels" }); }
      else if (b && label === "Parties") { e.preventDefault(); navigate({ to: "/party" }); }
    };
    // Remove install prompt, support banner and token pill from imported pages.
    const clean = () => {
      document.querySelectorAll('[aria-label$="Token Contract Address"], a[href*="pump.fun"]').forEach((el) => el.remove());
      document.querySelectorAll("p, span").forEach((el) => {
        const t = el.textContent ?? "";
        if (el.tagName === "P" && t.includes("Support the project")) {
          let box = el as HTMLElement;
          for (let i = 0; i < 6 && box.parentElement && !(box.textContent ?? "").includes("CA 6MBf"); i++) box = box.parentElement as HTMLElement;
          if ((box.textContent ?? "").length < 400) box.remove();
        } else if (t.trim() === "Install BirchOS TV" && el.children.length === 0) {
          let box = el as HTMLElement;
          for (let i = 0; i < 6 && box.parentElement && !box.querySelector("button"); i++) box = box.parentElement as HTMLElement;
          if ((box.textContent ?? "").length < 200) box.remove();
        }
      });
    };
    let cleanTimer: ReturnType<typeof setTimeout> | undefined;
    const scheduleClean = () => {
      if (cleanTimer) return;
      cleanTimer = setTimeout(() => { cleanTimer = undefined; clean(); }, 250);
    };
    const first = setTimeout(clean, 300);
    const mo = new MutationObserver(records => {
      if (records.some(record => record.addedNodes.length > 0)) scheduleClean();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("input", onInput, true);
    return () => { clearTimeout(first); clearTimeout(timer); clearTimeout(cleanTimer); document.removeEventListener("input", onInput, true); document.removeEventListener("keydown", onKey, true); document.removeEventListener("click", onClick, true); mo.disconnect(); };
  }, [navigate]);
  return null;
}

// Hydrate the anonymous playback record, without requiring personal profile data.
function ProfileGate() {
  const router = useRouter();
  const path = router.state.location.pathname;
  useEffect(() => {
    let active = true;
    void (async () => {
      const { data } = await supabase.auth.getUser();
      if (!active || !data.user) return;
      setActiveProfile({ id: data.user.id, name: "", avatar_url: "", is_kids: false });
      const { pullProgress } = await import("@/lib/progress");
      if (active) await pullProgress();
    })();
    return () => { active = false; };
  }, [path]);
  return null;
}

// Bottom-right button to toggle full screen for the whole site.
function FullscreenButton() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", f);
    return () => document.removeEventListener("fullscreenchange", f);
  }, []);
  const toggle = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.(); };
  return (
    <button onClick={toggle} aria-label={on ? "Exit full screen" : "Full screen"} title={on ? "Exit full screen" : "Full screen"} className="fixed bottom-4 right-4 z-[100] h-11 w-11 rounded-full border border-border bg-background/80 text-foreground backdrop-blur shadow-lg grid place-items-center hover:bg-secondary">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{on ? <path d="M8 3v5H3M16 3v5h5M8 21v-5H3M16 21v-5h5" /> : <path d="M3 8V3h5M21 8V3h-5M3 16v5h5M21 16v5h-5" />}</svg>
    </button>
  );
}
