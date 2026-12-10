import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Trophy } from "lucide-react";
import { ContinueRail } from "@/components/fx/ContinueRail";
import { AccountAccess } from "@/components/fx/AccountAccess";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BirchOS TV — Movies, TV Series & Anime" },
      { name: "description", content: "Browse trending movies, popular TV series, and anime on BirchOS TV." },
      { property: "og:title", content: "BirchOS TV — Movies, TV Series & Anime" },
      { property: "og:description", content: "Browse trending movies, popular TV series, and anime on BirchOS TV." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "style": { overflow: "hidden" } } } },
  component: Index,
});

function Index() {
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  const menuRoot2 = useRef<Element | null>(null);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current, menuRoot1.current, menuRoot2.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenMenu0(null); };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="root">
        <div className={"min-h-screen bg-canvas text-fg flex flex-col font-sans \x73election:\x62g-white \x73election:\x74ext-black w-full overflow-x-clip"}>
          <header className="sticky top-0 z-50 w-full pt-[calc(env(safe-area-inset-top,0px)+0.5rem)] pb-2 px-3 sm:px-6 lg:px-10 pointer-events-none" ref={node => { menuRoot0.current = node; }}>
            <div className="pointer-events-auto relative isolate max-w-[1640px] mx-auto h-14 flex items-center gap-1.5 sm:gap-2 pl-3 sm:pl-4 pr-2">
              <div className={"absolute inset-0 -z-10 rounded-full transition-[background-color,box-shadow,border-color] duration-300 \x62g-[\x72gba(\x314,\x314,\x320,\x30.\x355)] \x62order \x62order-white/[\x30.\x306] \x62ackdrop-blur-md"} aria-hidden="true" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"glass\"],\"removed\":[\"bg-[rgba(14,14,20,0.55)]\",\"border\",\"border-white/[0.06]\",\"backdrop-blur-md\"],\"threshold\":648},\"mobile\":{\"added\":[\"glass\"],\"removed\":[\"bg-[rgba(14,14,20,0.55)]\",\"border\",\"border-white/[0.06]\",\"backdrop-blur-md\"],\"threshold\":633}}"} />
              <button className="flex items-center gap-2.5 text-left rounded-full cursor-pointer group shrink-0" aria-label="BirchOS TV home">
                <span className={"w-8 h-8 rounded-[10px] bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center font-display font-extrabold text-sm tracking-[-0.06em] \x73hadow-[\x30_6px_18px_-8px_rgba(\x30,\x30,\x30,\x30.\x36)] transition-transform \x67roup-hover:\x73cale-105 shrink-0"}>OS</span>
                <span className={"font-display font-extrabold text-[19px] sm:text-xl tracking-[-0.03em] [font-stretch:90%] text-fg whitespace-nowrap \x73m:\x6dax-md:\x68idden"}>Birch<span className="text-accent">OS</span> TV</span>
              </button>
              <ImportedNavMain />
              <div className="flex-1" />
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button className={"glass-chip flex items-center gap-2.5 h-10 rounded-full cursor-pointer shrink-0 transition-colors w-10 justify-center lg:w-auto \x6cg:\x6austify-start lg:min-w-[13rem] lg:pl-3.5 lg:pr-2 text-sm font-semibold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x312]"} aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" title="Search movies, TV series, anime (Ctrl K)" aria-label="Search" aria-haspopup="dialog" aria-controls="site-import-popup-0">
                  <svg className="w-[18px] h-[18px] lg:w-4 lg:h-4 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m21 21-4.34-4.34" />
                    <circle cx="11" cy="11" r="8" />
                  </svg>
                  <span className={"hidden \x6cg:\x69nline"}>Search titles</span>
                  <kbd className={"hidden \x6cg:\x69nline ml-auto px-1.5 py-1 rounded-md \x62order \x62order-white/\x310 \x62g-white/[\x30.\x308] text-[11px] leading-none font-bold text-muted"}>Ctrl K</kbd>
                </button>
                <div className={"hidden \x73m:\x66lex items-center h-10 shrink-0 rounded-full glass-chip overflow-hidden text-xs font-bold select-none"} role="group" aria-label="BirchOS TV Token Contract Address">
                  <a className={"flex items-center gap-1.5 h-full pl-3 pr-2.5 text-fg \x68over:\x62g-white/\x310 transition-colors cursor-pointer tracking-tight"} href="https://pump.fun/coin/6MBf1XdZNSAaDKcxxbnCAngRUxBmwbHS5Ybe2rLRpump" rel="noopener noreferrer" target="_blank" title="View $XTV on pump.fun">
                    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 397 311" fill="currentColor" role="img" aria-hidden="true">
                      <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7zM64.6 3.8C67 1.4 70.3 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8zm267.8 115.3c-2.4-2.4-5.7-3.8-9.2-3.8H5.8c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z" />
                    </svg>
                    <span>$XTV</span>
                  </a>
                  <button className={"hidden \x78l:\x66lex items-center h-full px-2.5 \x62order-l \x62order-white/\x310 font-mono font-semibold tracking-wide text-muted hover:text-fg \x68over:\x62g-white/\x310 transition-colors cursor-pointer"} type="button" title="Support BirchOS TV with Crypto (Click to open donation modal)" aria-label="Support BirchOS TV with Crypto">
                    <span>6MBf...pump</span>
                  </button>
                  <button className={"flex items-center gap-1 h-full pl-2.5 pr-3 \x62order-l \x62order-white/\x310 transition-colors cursor-pointer text-muted hover:text-fg \x68over:\x62g-white/\x310"} type="button" title="Copy Token CA" aria-label="Copy Token Contract Address">
                    <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                    </svg>
                    <span className={"\x6dax-lg:\x73r-only"}>Copy</span>
                  </button>
                </div>
                <AccountAccess />
              </div>
            </div>
          </header>
          <ImportedNavMobileNavigation />
          <main className="flex-1 w-full">
            <div className={"\x61nimate-[\x66x-page_.\x34s_var(\x2d-ease-glass)\x5fboth]"} style={{ transform: "translateY(0px)", opacity: "1" }}>
              <div className="relative isolate min-h-full flex flex-col font-sans w-full">
                <div className="relative w-full">
                  <div className={"pointer-events-none absolute \x69nset-x-0 top-0 h-[170%] -z-10 overflow-hidden"} aria-hidden="true">
                    <div className={"absolute inset-[-15%] bg-cover \x62g-center \x62lur-[\x390px] \x73aturate-[\x31.\x38] \x62rightness-50 \x73cale-110 transition-opacity duration-[1400ms] opacity-0"} style={{ backgroundImage: "url(\"/site-assets/b832909a6dca79d5.webp\")" }} />
                    <div className={"absolute inset-[-15%] bg-cover \x62g-center \x62lur-[\x390px] \x73aturate-[\x31.\x38] \x62rightness-50 \x73cale-110 transition-opacity duration-[1400ms] opacity-0"} style={{ backgroundImage: "url(\"/site-assets/ba6c51817e8dc8ab.webp\")" }} />
                    <div className={"absolute inset-[-15%] bg-cover \x62g-center \x62lur-[\x390px] \x73aturate-[\x31.\x38] \x62rightness-50 \x73cale-110 transition-opacity duration-[1400ms] opacity-50"} style={{ backgroundImage: "url(\"/site-assets/05a203efcc80e8cd.jpg\")" }} />
                    <div className={"absolute inset-[-15%] bg-cover \x62g-center \x62lur-[\x390px] \x73aturate-[\x31.\x38] \x62rightness-50 \x73cale-110 transition-opacity duration-[1400ms] opacity-0"} style={{ backgroundImage: "url(\"/site-assets/7109254248d866f9.webp\")" }} />
                    <div className={"absolute inset-[-15%] bg-cover \x62g-center \x62lur-[\x390px] \x73aturate-[\x31.\x38] \x62rightness-50 \x73cale-110 transition-opacity duration-[1400ms] opacity-0"} style={{ backgroundImage: "url(\"/site-assets/f1aa82f6fc99b105.webp\")" }} />
                    <div className={"absolute inset-0 \x62g-[\x72adial-gradient(\x3120%\x5f80%\x5fat_50%\x5f0%,\x74ransparent_0%,\x72gba(\x38,\x38,\x311,\x30.\x355)\x5f60%,\x76ar(\x2d-color-canvas)\x5f100%)]"} />
                  </div>
                  <ImportedSectionFeaturedTitles />
                </div>
                <div className="fx-wrap relative flex flex-col gap-10 sm:gap-14 pt-2 sm:pt-4 pb-16">
                  <ContinueRail className="!px-0 !mt-0" />
                  <ImportedSectionTrendingNow18 />
                  <ImportedSectionPopularMovies19 />
                  <ImportedSectionPopularTVSeries20 />
                  <ImportedSectionPopularAnime20 />
                  <ImportedSectionNewReleases20 />
                  <ImportedSectionAction19 />
                  <ImportedSectionSciFi19 />
                  <ImportedSectionThrillers20 />
                  <ImportedSectionComedy19 />
                  <ImportedSectionCurrentlyAiringAnime20 />
                  <div className="grid md:grid-cols-2 gap-3 sm:gap-4 pt-2">
                    <div className={"glass rounded-3xl p-5 sm:p-6 flex flex-col \x73m:\x66lex-row \x73m:\x69tems-center gap-4 sm:gap-5"}>
                      <div className={"w-11 h-11 rounded-2xl \x62g-white/[\x30.\x308] \x62order \x62order-white/\x310 flex items-center justify-center shrink-0"}>
                        <svg className="w-5 h-5 text-fg" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="18" cy="5" r="3" />
                          <circle cx="6" cy="12" r="3" />
                          <circle cx="18" cy="19" r="3" />
                          <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                          <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                        </svg>
                      </div>
                      <div className={"flex-1 min-w-0 \x73pace-y-1"}>
                        <p className="font-display text-lg font-bold tracking-[-0.01em] text-fg">Share BirchOS TV with Friends</p>
                        <p className="text-sm text-muted leading-relaxed">Enjoying free HD streaming? Share BirchOS TV with your friends and community.</p>
                      </div>
                      <button className={"btn-glass inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full text-sm font-bold transition-colors cursor-pointer \x61ctive:\x73cale-[\x30.\x397] [&>\x73vg]:\x74ext-fg! shrink-0 self-start sm:self-auto"} type="button" title={"Share Platform BirchOS TV — Free HD Movies, TV Shows & Anime Streaming"} aria-label={"Share Platform BirchOS TV — Free HD Movies, TV Shows & Anime Streaming"}>
                        <svg className={"w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 \x67roup-hover:\x74ext-white shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="18" cy="5" r="3" />
                          <circle cx="6" cy="12" r="3" />
                          <circle cx="18" cy="19" r="3" />
                          <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                          <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                        </svg>
                        <span className="">Share Platform</span>
                      </button>
                    </div>
                    <div className={"glass rounded-3xl p-5 sm:p-6 flex flex-col \x73m:\x66lex-row \x73m:\x69tems-center gap-4 sm:gap-5"}>
                      <div className={"w-11 h-11 rounded-2xl \x62g-white/[\x30.\x308] \x62order \x62order-white/\x310 flex items-center justify-center shrink-0"}>
                        <svg className="w-5 h-5 text-fg" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m18 16 4-4-4-4" />
                          <path d="m6 8-4 4 4 4" />
                          <path d="m14.5 4-5 16" />
                        </svg>
                      </div>
                      <div className={"flex-1 min-w-0 \x73pace-y-1"}>
                        <p className="font-display text-lg font-bold tracking-[-0.01em] text-fg">Developer &amp; Stream Embed Engine</p>
                        <p className="text-sm text-muted leading-relaxed">Integrate BirchOS TV clean iframe players with multi-tier failover and Chromecast directly into your platform.</p>
                      </div>
                      <a className="btn-glass inline-flex items-center gap-1.5 h-11 px-5 rounded-full text-sm font-bold shrink-0 self-start sm:self-auto transition-colors" href="/">
                        <span>API docs</span>
                        <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
          <ImportedFooter />
          <div className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] left-4 right-4 sm:bottom-4 sm:left-auto sm:right-4 z-40 max-w-sm mx-auto sm:mx-0 glass-strong rounded-[22px] p-3 flex items-center gap-3 transition-all">
            <div className={"w-8 h-8 rounded-2xl \x62g-accent/\x315 \x62order \x62order-accent/\x330 flex items-center justify-center text-accent shrink-0"}>
              <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 15V3" />
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
              </svg>
            </div>
            <div className={"\x73pace-y-0.\x35 flex-1 min-w-0"}>
              <p className="text-xs font-bold text-white truncate">Install BirchOS TV</p>
              <p className={"text-[10px] \x74ext-white/\x360 truncate"}>Add to Home screen for quick cinematic access</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button className="px-2.5 py-1 rounded-xl bg-white text-black hover:bg-zinc-200 text-xs font-bold transition-colors cursor-pointer" type="button">Install</button>
              <button className={"p-1 \x74ext-white/\x345 \x68over:\x74ext-white/\x380 transition-colors cursor-pointer"} type="button" aria-label="Dismiss install prompt">
                <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className={"glass-strong relative w-full sm:max-w-[680px] h-full sm:h-auto sm:max-h-[min(640px,76vh)] flex flex-col sm:rounded-[28px] overflow-hidden pt-[env(safe-area-inset-top,0px)] sm:pt-0 \x61nimate-[\x66x-pop_.\x322s_var(\x2d-ease-glass)\x5fboth]"} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "translateY(0px) scale(1)", opacity: "1" } : ({ transform: "translateY(0px) scale(1)", opacity: "1", display: "none" })} role="dialog" aria-modal="true" aria-label="Search" data-site-import-observed-popup="" id="site-import-popup-0">
        <div className={"flex items-center gap-3 h-16 px-4 sm:px-5 \x62order-b \x62order-white/[\x30.\x308] shrink-0"}>
          <svg className="w-5 h-5 text-muted shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m21 21-4.34-4.34" />
            <circle cx="11" cy="11" r="8" />
          </svg>
          <input className={"flex-1 min-w-0 bg-transparent text-[17px] font-semibold text-fg \x70laceholder:\x74ext-faint \x6futline-none \x66ocus-visible:\x73hadow-none"} placeholder="Search movies, series, anime…" aria-label="Search movies, TV series, anime" role="combobox" aria-expanded="true" aria-controls="_r_0_" aria-activedescendant="_r_0_-row-0" aria-autocomplete="list" autoComplete="off" spellCheck="false" defaultValue="" />
          <button className={"h-8 px-3 rounded-full text-sm font-bold text-muted hover:text-fg \x68over:\x62g-white/\x310 cursor-pointer \x73m:\x68idden"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button">Cancel</button>
          <kbd className={"hidden \x73m:\x69nline px-1.5 py-1 rounded-md \x62order \x62order-white/\x310 \x62g-white/[\x30.\x308] text-[11px] leading-none font-bold text-muted"}>esc</kbd>
        </div>
        <div className={"flex-1 overflow-y-auto \x6fverscroll-contain p-2"}>
          <p className="px-3 pt-2 pb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-faint"><svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 7h6v6" /><path d="m22 7-8.5 8.5-5-5L2 17" /></svg> Trending</p>
          <ul className="flex flex-col" id="_r_0_" role="listbox" aria-label="Trending">
            <li className={"flex items-center gap-3.5 p-2 rounded-2xl cursor-pointer transition-colors \x62g-white/[\x30.\x309]"} id="_r_0_-row-0" role="option" aria-selected="true">
              <span className={"relative w-11 aspect-[2/3] rounded-lg overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] shrink-0"}>
                <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/b832909a6dca79d5.webp" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-bold text-fg truncate">The Mosquito Bowl</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <span>2026</span>
                  <span className="text-faint">·</span>
                  <span>Film</span>
                  <span className="text-faint">·</span>
                  <span className="text-star">★ 6.8</span>
                </span>
              </span>
              <svg className="w-4 h-4 shrink-0 transition-opacity text-muted opacity-100" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                <path d="m9 10-5 5 5 5" />
              </svg>
            </li>
            <li className="flex items-center gap-3.5 p-2 rounded-2xl cursor-pointer transition-colors" id="_r_0_-row-1" role="option" aria-selected="false">
              <span className={"relative w-11 aspect-[2/3] rounded-lg overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] shrink-0"}>
                <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/05a203efcc80e8cd.jpg" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-bold text-fg truncate">Black Mirror</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <span>2011</span>
                  <span className="text-faint">·</span>
                  <span>Series</span>
                  <span className="text-faint">·</span>
                  <span className="text-star">★ 8.3</span>
                </span>
              </span>
              <svg className="w-4 h-4 shrink-0 transition-opacity opacity-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                <path d="m9 10-5 5 5 5" />
              </svg>
            </li>
            <li className="flex items-center gap-3.5 p-2 rounded-2xl cursor-pointer transition-colors" id="_r_0_-row-2" role="option" aria-selected="false">
              <span className={"relative w-11 aspect-[2/3] rounded-lg overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] shrink-0"}>
                <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/ba6c51817e8dc8ab.webp" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-bold text-fg truncate">Way of the Warrior Kid</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <span>2026</span>
                  <span className="text-faint">·</span>
                  <span>Film</span>
                  <span className="text-faint">·</span>
                  <span className="text-star">★ 7.9</span>
                </span>
              </span>
              <svg className="w-4 h-4 shrink-0 transition-opacity opacity-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                <path d="m9 10-5 5 5 5" />
              </svg>
            </li>
            <li className="flex items-center gap-3.5 p-2 rounded-2xl cursor-pointer transition-colors" id="_r_0_-row-3" role="option" aria-selected="false">
              <span className={"relative w-11 aspect-[2/3] rounded-lg overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] shrink-0"}>
                <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/55840513c229bacc.webp" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-bold text-fg truncate">Shetland</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <span>2013</span>
                  <span className="text-faint">·</span>
                  <span>Series</span>
                  <span className="text-faint">·</span>
                  <span className="text-star">★ 7.5</span>
                </span>
              </span>
              <svg className="w-4 h-4 shrink-0 transition-opacity opacity-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                <path d="m9 10-5 5 5 5" />
              </svg>
            </li>
            <li className="flex items-center gap-3.5 p-2 rounded-2xl cursor-pointer transition-colors" id="_r_0_-row-4" role="option" aria-selected="false">
              <span className={"relative w-11 aspect-[2/3] rounded-lg overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] shrink-0"}>
                <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/7109254248d866f9.webp" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-bold text-fg truncate">You Can See Everything</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <span>2026</span>
                  <span className="text-faint">·</span>
                  <span>Film</span>
                  <span className="text-faint">·</span>
                  <span className="text-star">★ 8.7</span>
                </span>
              </span>
              <svg className="w-4 h-4 shrink-0 transition-opacity opacity-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                <path d="m9 10-5 5 5 5" />
              </svg>
            </li>
          </ul>
        </div>
        <div className={"hidden \x73m:\x66lex items-center gap-4 h-11 px-5 \x62order-t \x62order-white/[\x30.\x308] text-xs font-semibold text-faint shrink-0"}>
          <span className="inline-flex items-center gap-1.5"><kbd className={"px-1.5 py-0.5 \x72ounded \x62order \x62order-white/\x310 \x62g-white/[\x30.\x306]"}>↑</kbd><kbd className={"px-1.5 py-0.5 \x72ounded \x62order \x62order-white/\x310 \x62g-white/[\x30.\x306]"}>↓</kbd> move</span>
          <span className="inline-flex items-center gap-1.5"><kbd className={"px-1.5 py-0.5 \x72ounded \x62order \x62order-white/\x310 \x62g-white/[\x30.\x306]"}>↵</kbd> open</span>
          <span className="ml-auto inline-flex items-center gap-1.5"><kbd className={"px-1.5 py-0.5 \x72ounded \x62order \x62order-white/\x310 \x62g-white/[\x30.\x306]"}>Ctrl K</kbd> anywhere</span>
        </div>
      </div>
    </>
  );
}

function ImportedNavMain() {
  return (
    <nav className={"hidden \x73m:\x66lex items-center gap-0.5 ml-1 md:ml-3"} aria-label="Main">
      <Button asChild variant="ghost" className="shrink-0" title="Sports"><Link to="/sports"><Trophy /><span className="max-lg:sr-only">Sports</span></Link></Button>
      <button className={"relative flex items-center gap-1.5 h-10 px-3.5 lg:px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-fg \x62g-white/[\x30.\x311] \x73hadow-[\x69nset_0_1px_0_rgba(\x3255,\x3255,\x3255,\x30.\x312)]"} title="Home" aria-current="page">
        <svg className={"w-4 h-4 \x6dd:\x68idden"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
        <span className={"\x6dax-md:\x73r-only"}>Home</span>
      </button>
      <span className="contents">
        <div className={"relative \x78l:\x68idden"}>
          <button className={"relative flex items-center gap-1.5 h-10 px-3.5 lg:px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x306]"} type="button" aria-haspopup="menu" aria-expanded="false" title="Browse">
            <svg className={"w-4 h-4 \x6dd:\x68idden"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
            </svg>
            <span className={"\x6dax-md:\x73r-only"}>Browse</span>
            <svg className="w-3.5 h-3.5 transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
        <button className={"relative flex items-center gap-1.5 h-10 px-3.5 lg:px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x306] hidden \x78l:\x66lex"} title="Movies">
          <svg className={"w-4 h-4 \x6dd:\x68idden"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M7 3v18" />
            <path d="M3 7.5h4" />
            <path d="M3 12h18" />
            <path d="M3 16.5h4" />
            <path d="M17 3v18" />
            <path d="M17 7.5h4" />
            <path d="M17 16.5h4" />
          </svg>
          <span className={"\x6dax-md:\x73r-only"}>Movies</span>
        </button>
        <button className={"relative flex items-center gap-1.5 h-10 px-3.5 lg:px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x306] hidden \x78l:\x66lex"} title="TV">
          <svg className={"w-4 h-4 \x6dd:\x68idden"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m17 2-5 5-5-5" />
            <rect width="20" height="15" x="2" y="7" rx="2" />
          </svg>
          <span className={"\x6dax-md:\x73r-only"}>TV</span>
        </button>
        <button className={"relative flex items-center gap-1.5 h-10 px-3.5 lg:px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x306] hidden \x78l:\x66lex"} title="Anime">
          <svg className={"w-4 h-4 \x6dd:\x68idden"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
            <path d="M20 2v4" />
            <path d="M22 4h-4" />
            <circle cx="4" cy="20" r="2" />
          </svg>
          <span className={"\x6dax-md:\x73r-only"}>Anime</span>
        </button>
      </span>
      <button className={"relative flex items-center gap-1.5 h-10 px-3.5 lg:px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x306]"} title="Reels">
        <svg className={"w-4 h-4 \x6dd:\x68idden"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12.296 3.464 3.02 3.956" />
          <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
          <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <path d="m6.18 5.276 3.1 3.899" />
        </svg>
        <span className={"\x6dax-md:\x73r-only"}>Reels</span>
      </button>
      <button className={"relative flex items-center gap-1.5 h-10 px-3.5 lg:px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x306]"} title="Parties">
        <svg className={"w-4 h-4 \x6dd:\x68idden"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
        <span className={"\x6dax-md:\x73r-only"}>Parties</span>
      </button>
      <button className={"relative flex items-center gap-1.5 h-10 px-3.5 lg:px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x306]"} title="API">
        <svg className={"w-4 h-4 \x6dd:\x68idden"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19h8" />
          <path d="m4 17 6-6-6-6" />
        </svg>
        <span className={"\x6dax-md:\x73r-only"}>API</span>
      </button>
    </nav>
  );
}

function ImportedNavMobileNavigation() {
  return (
    <nav className={"\x73m:\x68idden glass fixed z-50 left-1/2 \x2dtranslate-x-1/\x32 bottom-[calc(env(safe-area-inset-bottom,0px)+0.5rem)] w-[min(calc(100%-1.5rem),26rem)] rounded-full p-1.5 flex items-center justify-between gap-0.5"} aria-label="Mobile navigation">
      <Button asChild variant="ghost" className="h-[52px] min-w-0 flex-1 flex-col gap-1 text-[10.5px]"><Link to="/sports"><Trophy /><span>Sports</span></Link></Button>
      <button className={"relative flex-1 min-w-0 flex flex-col items-center justify-center gap-[3px] h-[52px] rounded-full text-[10.5px] font-bold leading-none transition-colors \x61ctive:\x73cale-95 cursor-pointer text-fg \x62g-white/[\x30.\x312] \x73hadow-[\x69nset_0_1px_0_rgba(\x3255,\x3255,\x3255,\x30.\x314)]"} aria-current="page">
        <svg className="w-5 h-5 text-accent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
        <span className="tracking-tight">Home</span>
      </button>
      <button className={"relative flex-1 min-w-0 flex flex-col items-center justify-center gap-[3px] h-[52px] rounded-full text-[10.5px] font-bold leading-none transition-colors \x61ctive:\x73cale-95 cursor-pointer text-muted hover:text-fg"}>
        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M7 3v18" />
          <path d="M3 7.5h4" />
          <path d="M3 12h18" />
          <path d="M3 16.5h4" />
          <path d="M17 3v18" />
          <path d="M17 7.5h4" />
          <path d="M17 16.5h4" />
        </svg>
        <span className="tracking-tight">Movies</span>
      </button>
      <button className={"relative flex-1 min-w-0 flex flex-col items-center justify-center gap-[3px] h-[52px] rounded-full text-[10.5px] font-bold leading-none transition-colors \x61ctive:\x73cale-95 cursor-pointer text-muted hover:text-fg"}>
        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m17 2-5 5-5-5" />
          <rect width="20" height="15" x="2" y="7" rx="2" />
        </svg>
        <span className="tracking-tight">TV</span>
      </button>
      <button className={"relative flex-1 min-w-0 flex flex-col items-center justify-center gap-[3px] h-[52px] rounded-full text-[10.5px] font-bold leading-none transition-colors \x61ctive:\x73cale-95 cursor-pointer text-muted hover:text-fg"}>
        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
          <path d="M20 2v4" />
          <path d="M22 4h-4" />
          <circle cx="4" cy="20" r="2" />
        </svg>
        <span className="tracking-tight">Anime</span>
      </button>
      <button className={"relative flex-1 min-w-0 flex flex-col items-center justify-center gap-[3px] h-[52px] rounded-full text-[10.5px] font-bold leading-none transition-colors \x61ctive:\x73cale-95 cursor-pointer text-muted hover:text-fg"}>
        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12.296 3.464 3.02 3.956" />
          <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
          <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <path d="m6.18 5.276 3.1 3.899" />
        </svg>
        <span className="tracking-tight">Reels</span>
      </button>
    </nav>
  );
}

function ImportedSectionFeaturedTitles() {
  return (
    <section className={"relative isolate w-full overflow-hidden select-none -mt-[var(--nav-h)] h-[clamp(540px,86svh,880px)] [@\x6dedia(\x6frientation:\x6candscape)\x5fand_(\x6dax-height:\x3520px)]:\x68-auto [@\x6dedia(\x6frientation:\x6candscape)\x5fand_(\x6dax-height:\x3520px)]:\x6din-h-svh"} aria-roledescription="carousel" aria-label="Featured titles">
      <div className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_62%,transparent_100%)]">
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-1000 opacity-0" aria-hidden="true">
          <img className={"w-full h-full object-cover \x6fbject-[\x63enter_22%]"} alt="" loading="eager" fetchPriority="high" decoding="async" src="/site-assets/9f46ccee09ac8853.webp" />
        </div>
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-1000 opacity-0" aria-hidden="true">
          <img className={"w-full h-full object-cover \x6fbject-[\x63enter_22%]"} style={{ transform: "scale(1.09)" }} alt="" loading="lazy" fetchPriority="auto" decoding="async" src="/site-assets/b2e2344670861725.webp" />
        </div>
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-1000 opacity-100" aria-hidden="false">
          <img className={"w-full h-full object-cover \x6fbject-[\x63enter_22%] \x61nimate-[\x66x-kenburns_10s_ease-out_both]"} alt="Black Mirror" loading="lazy" fetchPriority="auto" decoding="async" src="/site-assets/e40e22385cd25c9d.webp" />
        </div>
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-1000 opacity-0" aria-hidden="true">
          <img className={"w-full h-full object-cover \x6fbject-[\x63enter_22%]"} alt="" loading="lazy" fetchPriority="auto" decoding="async" src="/site-assets/50936b3a69a5cdf8.webp" />
        </div>
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-1000 opacity-0" aria-hidden="true">
          <img className={"w-full h-full object-cover \x6fbject-[\x63enter_22%]"} alt="" loading="lazy" fetchPriority="auto" decoding="async" src="/site-assets/4501b9760b5af40b.webp" />
        </div>
        <div className={"absolute inset-0 \x62g-[\x6cinear-gradient(\x74o_bottom,\x72gba(\x38,\x38,\x311,\x30.\x36)\x5f0%,\x74ransparent_24%),\x6cinear-gradient(\x74o_top,\x72gba(\x38,\x38,\x311,\x30.\x375)\x5f0%,\x72gba(\x38,\x38,\x311,\x30.\x345)\x5f30%,\x74ransparent_62%),\x6cinear-gradient(\x74o_right,\x72gba(\x38,\x38,\x311,\x30.\x388)\x5f0%,\x72gba(\x38,\x38,\x311,\x30.\x345)\x5f40%,\x74ransparent_70%)]"} />
      </div>
      <div className="fx-wrap relative h-full flex flex-col justify-end pb-10 sm:pb-[clamp(64px,11vh,120px)] pt-[calc(var(--nav-h)+2rem)]">
        <div className={"max-w-[min(620px,100%)] flex flex-col gap-3.5 sm:gap-5 \x61nimate-[\x66x-rise_.\x37s_var(\x2d-ease-glass)\x5fboth]"}>
          <div className="flex items-center gap-2.5">
            <span className="glass-chip px-3 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-[0.14em] text-fg">Featured Series</span>
            <span className="text-sm font-bold text-star">★ 8.3</span>
          </div>
          <h1 className="relative">
            <img className={"block w-auto h-auto max-h-[clamp(72px,13vw,168px)] max-w-[min(520px,88%)] object-contain \x6fbject-left \x64rop-shadow-[\x30_4px_30px_rgba(\x30,\x30,\x30,\x30.\x355)] \x61nimate-[\x66x-fade_.\x35s_ease-out_both]"} alt="" aria-hidden="true" decoding="async" src="/site-assets/eb8c944366c47626.webp" />
            <span className={"\x73r-only"}>Black Mirror</span>
          </h1>
          <div className={"flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold \x74ext-zinc-200/\x390"}>
            <span>2011</span>
            <span className={"w-1 h-1 rounded-full \x62g-white/\x340"} />
            <span>TV Series</span>
          </div>
          <p className={"text-[15px] sm:text-base leading-relaxed \x74ext-zinc-200/\x385 \x6cine-clamp-2 \x73m:\x6cine-clamp-3 max-w-[56ch]"}>Twisted tales run wild in this mind-bending anthology series that reveals humanity's worst traits, greatest innovations and more.</p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
            <a className={"btn-primary inline-flex items-center gap-2 sm:gap-2.5 h-12 sm:h-[52px] px-5 sm:px-7 rounded-full text-[15px] font-bold \x73hadow-[\x30_10px_30px_-12px_rgba(\x30,\x30,\x30,\x30.\x36)] transition-[transform,background-color] duration-200 \x68over:\x2dtranslate-y-px \x61ctive:\x73cale-[\x30.\x397]"} href="/watch/42009/1/1">
              <svg className={"w-5 h-5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
              </svg>
              <span>Watch Now</span>
            </a>
            <a className={"btn-glass inline-flex items-center gap-2 h-12 sm:h-[52px] px-4 sm:px-6 rounded-full text-[15px] font-bold transition-[transform,background-color] duration-200 \x68over:\x2dtranslate-y-px \x61ctive:\x73cale-[\x30.\x397]"} href="/tv/42009">
              <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <span>Details</span>
            </a>
            <button className={"btn-glass inline-flex items-center justify-center gap-2 h-12 sm:h-[52px] rounded-full text-[15px] font-bold transition-[transform,background-color] duration-200 \x68over:\x2dtranslate-y-px \x61ctive:\x73cale-[\x30.\x397] cursor-pointer [&>\x73vg]:\x77-5! [&>\x73vg]:\x68-5! [&>\x73vg]:\x74ext-fg! w-12 sm:w-[52px]"} type="button" title="Share Black Mirror" aria-label="Share Black Mirror">
              <svg className={"w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 \x67roup-hover:\x74ext-white shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
              </svg>
            </button>
          </div>
        </div>
        <div className={"\x6din-[\x31440px]:\x68idden flex items-center gap-1.5 mt-5 sm:mt-8"} role="tablist" aria-label="Choose featured title">
          <button className="py-2 cursor-pointer" type="button" role="tab" aria-selected="false" aria-label="Show The Mosquito Bowl">
            <span className={"relative block h-1 rounded-full overflow-hidden \x62g-white/\x325 transition-[width] duration-500 w-6 \x68over:\x62g-white/\x345"} />
          </button>
          <button className="py-2 cursor-pointer" type="button" role="tab" aria-selected="false" aria-label="Show Way of the Warrior Kid">
            <span className={"relative block h-1 rounded-full overflow-hidden \x62g-white/\x325 transition-[width] duration-500 w-6 \x68over:\x62g-white/\x345"} />
          </button>
          <button className="py-2 cursor-pointer" type="button" role="tab" aria-selected="true" aria-label="Show Black Mirror">
            <span className={"relative block h-1 rounded-full overflow-hidden \x62g-white/\x325 transition-[width] duration-500 w-12"}>
              <span className={"absolute inset-0 \x6frigin-left bg-white rounded-full \x61nimate-[\x66x-fill_8s_linear_both]"} style={{ animationPlayState: "running" } as CSSProperties} aria-hidden="true" />
            </span>
          </button>
          <button className="py-2 cursor-pointer" type="button" role="tab" aria-selected="false" aria-label="Show You Can See Everything">
            <span className={"relative block h-1 rounded-full overflow-hidden \x62g-white/\x325 transition-[width] duration-500 w-6 \x68over:\x62g-white/\x345"} />
          </button>
          <button className="py-2 cursor-pointer" type="button" role="tab" aria-selected="false" aria-label="Show Hexed">
            <span className={"relative block h-1 rounded-full overflow-hidden \x62g-white/\x325 transition-[width] duration-500 w-6 \x68over:\x62g-white/\x345"} />
          </button>
        </div>
      </div>
      <div className={"hidden \x6din-[\x31440px]:\x62lock absolute \x69nset-x-0 bottom-[clamp(64px,11vh,120px)] pointer-events-none"}>
        <div className="fx-wrap flex justify-end">
          <div className="pointer-events-auto flex items-end gap-2.5" role="tablist" aria-label="Choose featured title">
            <button className={"relative aspect-video rounded-xl overflow-hidden cursor-pointer \x62order transition-[width,border-color,opacity] duration-500 ease-[var(--ease-glass)] w-[116px] \x62order-white/\x310 opacity-60 hover:opacity-100"} type="button" role="tab" aria-selected="false" aria-label="Show The Mosquito Bowl">
              <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/9f46ccee09ac8853.webp" />
              <span className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x74o-transparent"} />
              <span className="absolute left-2 right-2 bottom-1.5 text-[11px] font-bold text-left text-fg truncate">The Mosquito Bowl</span>
            </button>
            <button className={"relative aspect-video rounded-xl overflow-hidden cursor-pointer \x62order transition-[width,border-color,opacity] duration-500 ease-[var(--ease-glass)] w-[116px] \x62order-white/\x310 opacity-60 hover:opacity-100"} type="button" role="tab" aria-selected="false" aria-label="Show Way of the Warrior Kid">
              <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/b2e2344670861725.webp" />
              <span className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x74o-transparent"} />
              <span className="absolute left-2 right-2 bottom-1.5 text-[11px] font-bold text-left text-fg truncate">Way of the Warrior Kid</span>
            </button>
            <button className={"relative aspect-video rounded-xl overflow-hidden cursor-pointer \x62order transition-[width,border-color,opacity] duration-500 ease-[var(--ease-glass)] w-40 \x62order-white/\x360 opacity-100"} type="button" role="tab" aria-selected="true" aria-label="Show Black Mirror">
              <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/e40e22385cd25c9d.webp" />
              <span className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x74o-transparent"} />
              <span className="absolute left-2 right-2 bottom-1.5 text-[11px] font-bold text-left text-fg truncate">Black Mirror</span>
              <span className={"absolute left-0 right-0 bottom-0 h-[3px] \x62g-white/\x320 overflow-hidden"}>
                <span className={"absolute inset-0 \x6frigin-left bg-white rounded-full \x61nimate-[\x66x-fill_8s_linear_both]"} style={{ animationPlayState: "running" } as CSSProperties} aria-hidden="true" />
              </span>
            </button>
            <button className={"relative aspect-video rounded-xl overflow-hidden cursor-pointer \x62order transition-[width,border-color,opacity] duration-500 ease-[var(--ease-glass)] w-[116px] \x62order-white/\x310 opacity-60 hover:opacity-100"} type="button" role="tab" aria-selected="false" aria-label="Show You Can See Everything">
              <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/50936b3a69a5cdf8.webp" />
              <span className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x74o-transparent"} />
              <span className="absolute left-2 right-2 bottom-1.5 text-[11px] font-bold text-left text-fg truncate">You Can See Everything</span>
            </button>
            <button className={"relative aspect-video rounded-xl overflow-hidden cursor-pointer \x62order transition-[width,border-color,opacity] duration-500 ease-[var(--ease-glass)] w-[116px] \x62order-white/\x310 opacity-60 hover:opacity-100"} type="button" role="tab" aria-selected="false" aria-label="Show Hexed">
              <img className="w-full h-full object-cover" alt="" loading="lazy" decoding="async" src="/site-assets/4501b9760b5af40b.webp" />
              <span className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x74o-transparent"} />
              <span className="absolute left-2 right-2 bottom-1.5 text-[11px] font-bold text-left text-fg truncate">Hexed</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionTrendingNow18() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">Trending Now</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">18</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>Top cinema and television streams today</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/movies">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1458300" title="View The Mosquito Bowl Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Mosquito Bowl" loading="lazy" decoding="async" src="/site-assets/b832909a6dca79d5.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Mosquito Bowl to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Mosquito Bowl</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1280115" title="View Way of the Warrior Kid Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Way of the Warrior Kid" loading="lazy" decoding="async" src="/site-assets/ba6c51817e8dc8ab.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Way of the Warrior Kid to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Way of the Warrior Kid</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1765072" title="View You Can See Everything Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="You Can See Everything" loading="lazy" decoding="async" src="/site-assets/7109254248d866f9.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add You Can See Everything to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>You Can See Everything</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1538497" title="View Hexed Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Hexed" loading="lazy" decoding="async" src="/site-assets/f1aa82f6fc99b105.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Hexed to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Hexed</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1195803" title="View Wicker Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Wicker" loading="lazy" decoding="async" src="/site-assets/09af47ce62ac1380.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Wicker to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Wicker</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1281331" title="View The Social Reckoning Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Social Reckoning" loading="lazy" decoding="async" src="/site-assets/97833b8cd0239025.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Social Reckoning to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Social Reckoning</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1300968" title="View The Hunger Games: Sunrise on the Reaping Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games: Sunrise on the Reaping" loading="lazy" decoding="async" src="/site-assets/5df76f92be83d8c1.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games: Sunrise on the Reaping to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: Sunrise on the Reaping</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1368337" title="View The Odyssey Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Odyssey" loading="lazy" decoding="async" src="/site-assets/c7f17aa2351f883a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Odyssey to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Odyssey</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/969681" title="View Spider-Man: Brand New Day Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Spider-Man: Brand New Day" loading="lazy" decoding="async" src="/site-assets/3e0410fcef55e771.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Spider-Man: Brand New Day to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Spider-Man: Brand New Day</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1496696" title="View Breeder Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Breeder" loading="lazy" decoding="async" src="/site-assets/1dfc73830bfbd32f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Breeder to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Breeder</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1400336" title="View Focker In-Law Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Focker In-Law" loading="lazy" decoding="async" src="/site-assets/caeb401a69d5c80f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Focker In-Law to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Focker In-Law</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1611767" title="View Clashing Through the Snow Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Clashing Through the Snow" loading="lazy" decoding="async" src="/site-assets/79ec1e147f445fb5.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Clashing Through the Snow to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Clashing Through the Snow</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1595124" title="View Steps Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Steps" loading="lazy" decoding="async" src="/site-assets/0167694372025baf.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Steps to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Steps</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1401459" title="View Fjord Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Fjord" loading="lazy" decoding="async" src="/site-assets/b4cca394acc40d7a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Fjord to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Fjord</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1381071" title="View Godzilla Minus Zero Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Godzilla Minus Zero" loading="lazy" decoding="async" src="/site-assets/6b841b1eaac2aab7.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Godzilla Minus Zero to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Godzilla Minus Zero</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1423191" title="View Resident Evil Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Resident Evil" loading="lazy" decoding="async" src="/site-assets/79b44c6c5e0bf78b.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Resident Evil to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Resident Evil</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1551025" title="View Guarding Stars Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Guarding Stars" loading="lazy" decoding="async" src="/site-assets/4c80a9a2f1021be7.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Guarding Stars to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Guarding Stars</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1286656" title="View I Play Rocky Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="I Play Rocky" loading="lazy" decoding="async" src="/site-assets/c8b88cbc6b6811d0.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add I Play Rocky to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>I Play Rocky</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll Trending Now right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedSectionPopularMovies19() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">Popular Movies</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">19</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>Global crowd favorites and blockbuster cinema</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/movies">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1726" title="View Iron Man Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Iron Man" loading="lazy" decoding="async" src="/site-assets/2073bbc843b97301.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Iron Man to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Iron Man</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2008</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/801688" title="View Kalki 2898-AD Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Kalki 2898-AD" loading="lazy" decoding="async" src="/site-assets/e834559c9b7d4f6b.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Kalki 2898-AD to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Kalki 2898-AD</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2024</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1368337" title="View The Odyssey Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Odyssey" loading="lazy" decoding="async" src="/site-assets/c7f17aa2351f883a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Odyssey to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Odyssey</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1300968" title="View The Hunger Games: Sunrise on the Reaping Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games: Sunrise on the Reaping" loading="lazy" decoding="async" src="/site-assets/5df76f92be83d8c1.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games: Sunrise on the Reaping to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: Sunrise on the Reaping</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1263337" title="View Heart of the Beast Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Heart of the Beast" loading="lazy" decoding="async" src="/site-assets/a6255a10243b23c0.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Heart of the Beast to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Heart of the Beast</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/969681" title="View Spider-Man: Brand New Day Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Spider-Man: Brand New Day" loading="lazy" decoding="async" src="/site-assets/3e0410fcef55e771.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Spider-Man: Brand New Day to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Spider-Man: Brand New Day</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1400837" title="View Other Mommy Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Other Mommy" loading="lazy" decoding="async" src="/site-assets/29f0c1c229f7b220.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Other Mommy to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Other Mommy</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1423191" title="View Resident Evil Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Resident Evil" loading="lazy" decoding="async" src="/site-assets/79b44c6c5e0bf78b.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Resident Evil to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Resident Evil</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1058424" title="View Hope Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Hope" loading="lazy" decoding="async" src="/site-assets/d0b19d46a841f265.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Hope to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Hope</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1551025" title="View Guarding Stars Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Guarding Stars" loading="lazy" decoding="async" src="/site-assets/4c80a9a2f1021be7.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Guarding Stars to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Guarding Stars</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1507696" title="View Apocalypse Z: New World Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Apocalypse Z: New World" loading="lazy" decoding="async" src="/site-assets/0d97f3553a766173.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Apocalypse Z: New World to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Apocalypse Z: New World</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1616687" title="View Never Surrender Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Never Surrender" loading="lazy" decoding="async" src="/site-assets/aa2331d3dfac6631.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Never Surrender to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Never Surrender</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1244523" title="View Beware Boiúna Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Beware Boiúna" loading="lazy" decoding="async" src="/site-assets/9a259eea7a279bf9.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Beware Boiúna to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Beware Boiúna</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1741617" title={"View Hansel & Gretel's Halloween Details"}>
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt={"Hansel & Gretel's Halloween"} loading="lazy" decoding="async" src="/site-assets/8f911c5dc7d37ccb.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label={"Add Hansel & Gretel's Halloween to My List"} title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Hansel &amp; Gretel's Halloween</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1813355" title="View A Story of Derry Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="A Story of Derry" loading="lazy" decoding="async" src="/site-assets/60c560d4caf0d433.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add A Story of Derry to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>A Story of Derry</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1595124" title="View Steps Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Steps" loading="lazy" decoding="async" src="/site-assets/0167694372025baf.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Steps to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Steps</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1562642" title="View Ghost Soldier Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Ghost Soldier" loading="lazy" decoding="async" src="/site-assets/e9eeac4fa23e006a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>9.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Ghost Soldier to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Ghost Soldier</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1496696" title="View Breeder Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Breeder" loading="lazy" decoding="async" src="/site-assets/1dfc73830bfbd32f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Breeder to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Breeder</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/656908" title="View Ramayana: Rise of a Legend Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Ramayana: Rise of a Legend" loading="lazy" decoding="async" src="/site-assets/e8545ff735154dea.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Ramayana: Rise of a Legend to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Ramayana: Rise of a Legend</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll Popular Movies right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedSectionPopularTVSeries20() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">Popular TV Series</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">20</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>Binge-worthy drama, mysteries, and episodic television</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/tv">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/42009" title="View Black Mirror Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Black Mirror" loading="lazy" decoding="async" src="/site-assets/05a203efcc80e8cd.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Black Mirror to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Black Mirror</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2011</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/46923" title="View Shetland Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Shetland" loading="lazy" decoding="async" src="/site-assets/55840513c229bacc.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Shetland to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Shetland</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2013</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/95480" title="View Slow Horses Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Slow Horses" loading="lazy" decoding="async" src="/site-assets/33b19cb8ae80a2cf.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.1</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Slow Horses to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Slow Horses</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2022</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/1420" title="View New Girl Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="New Girl" loading="lazy" decoding="async" src="/site-assets/c24ee627359dead8.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add New Girl to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>New Girl</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2011</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/1438" title="View The Wire Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Wire" loading="lazy" decoding="async" src="/site-assets/8a858ab5e58c044f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Wire to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Wire</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2002</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/32573" title="View Strike Back Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Strike Back" loading="lazy" decoding="async" src="/site-assets/7addf999489f0168.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Strike Back to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Strike Back</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2010</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/4620" title="View Eureka Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Eureka" loading="lazy" decoding="async" src="/site-assets/96837dd3773a4191.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Eureka to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Eureka</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2006</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/1622" title="View Supernatural Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Supernatural" loading="lazy" decoding="async" src="/site-assets/8fb3621c104df469.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Supernatural to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Supernatural</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2005</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/1434" title="View Family Guy Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Family Guy" loading="lazy" decoding="async" src="/site-assets/b2ffbe4514077510.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Family Guy to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Family Guy</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>1999</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/76331" title="View Succession Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Succession" loading="lazy" decoding="async" src="/site-assets/1de3044a155d0d17.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Succession to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Succession</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2018</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/41727" title="View Banshee Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Banshee" loading="lazy" decoding="async" src="/site-assets/d943e00e87c87e09.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Banshee to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Banshee</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2013</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/5920" title="View The Mentalist Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Mentalist" loading="lazy" decoding="async" src="/site-assets/c5d51d722f512197.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Mentalist to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Mentalist</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2008</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/1413" title="View American Horror Story Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="American Horror Story" loading="lazy" decoding="async" src="/site-assets/b490d4ff8b5df8c7.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.1</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add American Horror Story to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>American Horror Story</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2011</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/18347" title="View Community Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Community" loading="lazy" decoding="async" src="/site-assets/03743b0ebb6da398.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Community to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Community</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2009</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/2691" title="View Two and a Half Men Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Two and a Half Men" loading="lazy" decoding="async" src="/site-assets/11c30c33c8048d10.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Two and a Half Men to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Two and a Half Men</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2003</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/84773" title="View The Lord of the Rings: The Rings of Power Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Lord of the Rings: The Rings of Power" loading="lazy" decoding="async" src="/site-assets/472302afaab69acf.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Lord of the Rings: The Rings of Power to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Lord of the Rings: The Rings of Power</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2022</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/1877" title="View Phineas and Ferb Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Phineas and Ferb" loading="lazy" decoding="async" src="/site-assets/209a0766bf419fe2.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Phineas and Ferb to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Phineas and Ferb</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2007</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/60735" title="View The Flash Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Flash" loading="lazy" decoding="async" src="/site-assets/d096515f32521e5b.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Flash to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Flash</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2014</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/247718" title="View MobLand Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="MobLand" loading="lazy" decoding="async" src="/site-assets/7877f6fcc79f8821.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add MobLand to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>MobLand</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2025</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/tv/83631" title="View What We Do in the Shadows Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="What We Do in the Shadows" loading="lazy" decoding="async" src="/site-assets/70182603393f5138.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add What We Do in the Shadows to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>What We Do in the Shadows</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2019</span>
                <span className="text-faint">·</span>
                <span>Series</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll Popular TV Series right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedSectionPopularAnime20() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">Popular Anime</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">20</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>Acclaimed Japanese animation series and seasonal hits</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/anime">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/16498" title="View Attack on Titan Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Attack on Titan" loading="lazy" decoding="async" src="/site-assets/e913e2953c554278.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Attack on Titan to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Attack on Titan</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2013</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/101922" title="View Demon Slayer: Kimetsu no Yaiba Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Demon Slayer: Kimetsu no Yaiba" loading="lazy" decoding="async" src="/site-assets/e03d01accbe90c77.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Demon Slayer: Kimetsu no Yaiba to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Demon Slayer: Kimetsu no Yaiba</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2019</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/113415" title="View JUJUTSU KAISEN Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="JUJUTSU KAISEN" loading="lazy" decoding="async" src="/site-assets/4b555667454c27cc.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add JUJUTSU KAISEN to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>JUJUTSU KAISEN</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2020</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/1535" title="View Death Note Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Death Note" loading="lazy" decoding="async" src="/site-assets/466be6fe2b701802.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Death Note to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Death Note</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2006</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/21459" title="View My Hero Academia Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="My Hero Academia" loading="lazy" decoding="async" src="/site-assets/af7705f5bd46ea8d.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add My Hero Academia to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>My Hero Academia</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2016</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/11061" title="View Hunter x Hunter (2011) Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Hunter x Hunter (2011)" loading="lazy" decoding="async" src="/site-assets/da9c0060409e787b.png" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Hunter x Hunter (2011) to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Hunter x Hunter (2011)</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2011</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/21087" title="View One-Punch Man Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="One-Punch Man" loading="lazy" decoding="async" src="/site-assets/bf051ab9a16a01c2.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add One-Punch Man to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>One-Punch Man</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2015</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/21" title="View ONE PIECE Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="ONE PIECE" loading="lazy" decoding="async" src="/site-assets/f382e8b3b01044cf.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add ONE PIECE to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>ONE PIECE</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>1999</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/20605" title="View Tokyo Ghoul Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Tokyo Ghoul" loading="lazy" decoding="async" src="/site-assets/496e047f394590c4.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Tokyo Ghoul to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Tokyo Ghoul</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2014</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/20958" title="View Attack on Titan Season 2 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Attack on Titan Season 2" loading="lazy" decoding="async" src="/site-assets/6d499928f55a60b4.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Attack on Titan Season 2 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Attack on Titan Season 2</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2017</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/5114" title="View Fullmetal Alchemist: Brotherhood Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Fullmetal Alchemist: Brotherhood" loading="lazy" decoding="async" src="/site-assets/1cb4b6ec2bebd222.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>9.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Fullmetal Alchemist: Brotherhood to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Fullmetal Alchemist: Brotherhood</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2009</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/20" title="View Naruto Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Naruto" loading="lazy" decoding="async" src="/site-assets/d2e8b346b6644b93.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Naruto to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Naruto</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2002</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/20954" title="View A Silent Voice Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="A Silent Voice" loading="lazy" decoding="async" src="/site-assets/c5aa39d00447f9a8.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add A Silent Voice to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>A Silent Voice</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2016</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/11757" title="View Sword Art Online Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Sword Art Online" loading="lazy" decoding="async" src="/site-assets/39e4ecb7e203b022.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Sword Art Online to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Sword Art Online</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2012</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/21519" title="View Your Name. Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Your Name." loading="lazy" decoding="async" src="/site-assets/a6e99303354bc5fd.png" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Your Name. to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Your Name.</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2016</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/99147" title="View Attack on Titan Season 3 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Attack on Titan Season 3" loading="lazy" decoding="async" src="/site-assets/dd4645d498971c3e.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Attack on Titan Season 3 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Attack on Titan Season 3</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2018</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/21856" title="View My Hero Academia Season 2 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="My Hero Academia Season 2" loading="lazy" decoding="async" src="/site-assets/f656f48a0ac531d7.png" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add My Hero Academia Season 2 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>My Hero Academia Season 2</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2017</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/110277" title="View Attack on Titan Final Season Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Attack on Titan Final Season" loading="lazy" decoding="async" src="/site-assets/1751a10f2c3df4ea.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Attack on Titan Final Season to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Attack on Titan Final Season</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2021</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/127230" title="View Chainsaw Man Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Chainsaw Man" loading="lazy" decoding="async" src="/site-assets/3fdcb208e358be12.png" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Chainsaw Man to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Chainsaw Man</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2022</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/101759" title="View The Promised Neverland Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Promised Neverland" loading="lazy" decoding="async" src="/site-assets/0b39c70198ab7c6f.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Promised Neverland to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Promised Neverland</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2019</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll Popular Anime right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedSectionNewReleases20() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">New Releases</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">20</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>Recently released cinema and fresh digital arrivals</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/movies">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1300968" title="View The Hunger Games: Sunrise on the Reaping Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games: Sunrise on the Reaping" loading="lazy" decoding="async" src="/site-assets/5df76f92be83d8c1.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games: Sunrise on the Reaping to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: Sunrise on the Reaping</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1263337" title="View Heart of the Beast Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Heart of the Beast" loading="lazy" decoding="async" src="/site-assets/a6255a10243b23c0.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Heart of the Beast to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Heart of the Beast</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1400837" title="View Other Mommy Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Other Mommy" loading="lazy" decoding="async" src="/site-assets/29f0c1c229f7b220.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Other Mommy to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Other Mommy</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1058424" title="View Hope Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Hope" loading="lazy" decoding="async" src="/site-assets/d0b19d46a841f265.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Hope to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Hope</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1551025" title="View Guarding Stars Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Guarding Stars" loading="lazy" decoding="async" src="/site-assets/4c80a9a2f1021be7.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Guarding Stars to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Guarding Stars</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1616687" title="View Never Surrender Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Never Surrender" loading="lazy" decoding="async" src="/site-assets/aa2331d3dfac6631.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Never Surrender to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Never Surrender</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1244523" title="View Beware Boiúna Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Beware Boiúna" loading="lazy" decoding="async" src="/site-assets/9a259eea7a279bf9.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Beware Boiúna to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Beware Boiúna</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1813355" title="View A Story of Derry Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="A Story of Derry" loading="lazy" decoding="async" src="/site-assets/60c560d4caf0d433.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add A Story of Derry to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>A Story of Derry</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1595124" title="View Steps Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Steps" loading="lazy" decoding="async" src="/site-assets/0167694372025baf.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Steps to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Steps</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1562642" title="View Ghost Soldier Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Ghost Soldier" loading="lazy" decoding="async" src="/site-assets/e9eeac4fa23e006a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>9.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Ghost Soldier to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Ghost Soldier</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1496696" title="View Breeder Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Breeder" loading="lazy" decoding="async" src="/site-assets/1dfc73830bfbd32f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Breeder to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Breeder</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/656908" title="View Ramayana: Rise of a Legend Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Ramayana: Rise of a Legend" loading="lazy" decoding="async" src="/site-assets/e8545ff735154dea.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Ramayana: Rise of a Legend to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Ramayana: Rise of a Legend</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1294189" title="View The Mongoose Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Mongoose" loading="lazy" decoding="async" src="/site-assets/c3586691537a8ca0.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Mongoose to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Mongoose</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1765072" title="View You Can See Everything Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="You Can See Everything" loading="lazy" decoding="async" src="/site-assets/7109254248d866f9.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add You Can See Everything to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>You Can See Everything</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1101412" title="View Fall 2: Deadpoint Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Fall 2: Deadpoint" loading="lazy" decoding="async" src="/site-assets/e7080d576994e8e4.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Fall 2: Deadpoint to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Fall 2: Deadpoint</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1568060" title="View Perfect Liars Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Perfect Liars" loading="lazy" decoding="async" src="/site-assets/43ea8c3808fad851.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Perfect Liars to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Perfect Liars</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1228834" title="View The Fix Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Fix" loading="lazy" decoding="async" src="/site-assets/ee9fc5142f833f35.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>5.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Fix to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Fix</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1381071" title="View Godzilla Minus Zero Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Godzilla Minus Zero" loading="lazy" decoding="async" src="/site-assets/6b841b1eaac2aab7.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Godzilla Minus Zero to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Godzilla Minus Zero</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1288445" title="View Mutiny Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Mutiny" loading="lazy" decoding="async" src="/site-assets/a0c9270aad630903.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Mutiny to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Mutiny</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1422041" title="View LA BOLA NEGRA Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="LA BOLA NEGRA" loading="lazy" decoding="async" src="/site-assets/6f846ed94349e711.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add LA BOLA NEGRA to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>LA BOLA NEGRA</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll New Releases right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedSectionAction19() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">Action</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">19</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>High-octane blockbusters, combat, and warfare</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/movies?genre=28">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1726" title="View Iron Man Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Iron Man" loading="lazy" decoding="async" src="/site-assets/2073bbc843b97301.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Iron Man to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Iron Man</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2008</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/801688" title="View Kalki 2898-AD Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Kalki 2898-AD" loading="lazy" decoding="async" src="/site-assets/e834559c9b7d4f6b.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Kalki 2898-AD to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Kalki 2898-AD</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2024</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1368337" title="View The Odyssey Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Odyssey" loading="lazy" decoding="async" src="/site-assets/c7f17aa2351f883a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Odyssey to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Odyssey</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1300968" title="View The Hunger Games: Sunrise on the Reaping Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games: Sunrise on the Reaping" loading="lazy" decoding="async" src="/site-assets/5df76f92be83d8c1.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games: Sunrise on the Reaping to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: Sunrise on the Reaping</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/969681" title="View Spider-Man: Brand New Day Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Spider-Man: Brand New Day" loading="lazy" decoding="async" src="/site-assets/3e0410fcef55e771.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Spider-Man: Brand New Day to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Spider-Man: Brand New Day</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1058424" title="View Hope Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Hope" loading="lazy" decoding="async" src="/site-assets/d0b19d46a841f265.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Hope to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Hope</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1507696" title="View Apocalypse Z: New World Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Apocalypse Z: New World" loading="lazy" decoding="async" src="/site-assets/0d97f3553a766173.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Apocalypse Z: New World to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Apocalypse Z: New World</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1616687" title="View Never Surrender Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Never Surrender" loading="lazy" decoding="async" src="/site-assets/aa2331d3dfac6631.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Never Surrender to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Never Surrender</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1562642" title="View Ghost Soldier Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Ghost Soldier" loading="lazy" decoding="async" src="/site-assets/e9eeac4fa23e006a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>9.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Ghost Soldier to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Ghost Soldier</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/656908" title="View Ramayana: Rise of a Legend Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Ramayana: Rise of a Legend" loading="lazy" decoding="async" src="/site-assets/e8545ff735154dea.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Ramayana: Rise of a Legend to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Ramayana: Rise of a Legend</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1294189" title="View The Mongoose Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Mongoose" loading="lazy" decoding="async" src="/site-assets/c3586691537a8ca0.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Mongoose to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Mongoose</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/101299" title="View The Hunger Games: Catching Fire Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games: Catching Fire" loading="lazy" decoding="async" src="/site-assets/cde45bf735977b75.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games: Catching Fire to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: Catching Fire</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2013</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1228834" title="View The Fix Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Fix" loading="lazy" decoding="async" src="/site-assets/ee9fc5142f833f35.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>5.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Fix to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Fix</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1381071" title="View Godzilla Minus Zero Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Godzilla Minus Zero" loading="lazy" decoding="async" src="/site-assets/6b841b1eaac2aab7.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Godzilla Minus Zero to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Godzilla Minus Zero</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1288445" title="View Mutiny Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Mutiny" loading="lazy" decoding="async" src="/site-assets/a0c9270aad630903.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Mutiny to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Mutiny</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/70160" title="View The Hunger Games Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games" loading="lazy" decoding="async" src="/site-assets/e975ee9d66ee2002.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2012</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1185344" title="View The Beast Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Beast" loading="lazy" decoding="async" src="/site-assets/cd4ebc9ae60adaa8.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>5.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Beast to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Beast</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/695721" title={"View The Hunger Games: The Ballad of Songbirds & Snakes Details"}>
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt={"The Hunger Games: The Ballad of Songbirds & Snakes"} loading="lazy" decoding="async" src="/site-assets/7bd8f62fa85230bf.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label={"Add The Hunger Games: The Ballad of Songbirds & Snakes to My List"} title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: The Ballad of Songbirds &amp; Snakes</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2023</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1504635" title="View Great White Waters Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Great White Waters" loading="lazy" decoding="async" src="/site-assets/5da876b0f4503d4a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>3.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Great White Waters to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Great White Waters</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2025</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll Action right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedSectionSciFi19() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">Sci-Fi</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">19</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>Interstellar journeys, cybernetic futures, and quantum paradoxes</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/movies?genre=878">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1726" title="View Iron Man Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Iron Man" loading="lazy" decoding="async" src="/site-assets/2073bbc843b97301.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Iron Man to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Iron Man</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2008</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/801688" title="View Kalki 2898-AD Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Kalki 2898-AD" loading="lazy" decoding="async" src="/site-assets/e834559c9b7d4f6b.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Kalki 2898-AD to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Kalki 2898-AD</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2024</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1300968" title="View The Hunger Games: Sunrise on the Reaping Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games: Sunrise on the Reaping" loading="lazy" decoding="async" src="/site-assets/5df76f92be83d8c1.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games: Sunrise on the Reaping to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: Sunrise on the Reaping</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/969681" title="View Spider-Man: Brand New Day Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Spider-Man: Brand New Day" loading="lazy" decoding="async" src="/site-assets/3e0410fcef55e771.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Spider-Man: Brand New Day to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Spider-Man: Brand New Day</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1423191" title="View Resident Evil Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Resident Evil" loading="lazy" decoding="async" src="/site-assets/79b44c6c5e0bf78b.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Resident Evil to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Resident Evil</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1058424" title="View Hope Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Hope" loading="lazy" decoding="async" src="/site-assets/d0b19d46a841f265.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Hope to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Hope</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/101299" title="View The Hunger Games: Catching Fire Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games: Catching Fire" loading="lazy" decoding="async" src="/site-assets/cde45bf735977b75.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games: Catching Fire to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: Catching Fire</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2013</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1381071" title="View Godzilla Minus Zero Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Godzilla Minus Zero" loading="lazy" decoding="async" src="/site-assets/6b841b1eaac2aab7.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Godzilla Minus Zero to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Godzilla Minus Zero</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/131631" title="View The Hunger Games: Mockingjay - Part 1 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games: Mockingjay - Part 1" loading="lazy" decoding="async" src="/site-assets/e86dbc1acda3e4cc.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games: Mockingjay - Part 1 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: Mockingjay - Part 1</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2014</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/70160" title="View The Hunger Games Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games" loading="lazy" decoding="async" src="/site-assets/e975ee9d66ee2002.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2012</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/695721" title={"View The Hunger Games: The Ballad of Songbirds & Snakes Details"}>
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt={"The Hunger Games: The Ballad of Songbirds & Snakes"} loading="lazy" decoding="async" src="/site-assets/7bd8f62fa85230bf.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label={"Add The Hunger Games: The Ballad of Songbirds & Snakes to My List"} title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: The Ballad of Songbirds &amp; Snakes</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2023</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/755898" title="View War of the Worlds Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="War of the Worlds" loading="lazy" decoding="async" src="/site-assets/9a3719378713e01c.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>4.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add War of the Worlds to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>War of the Worlds</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2025</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1101383" title="View The End of Oak Street Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The End of Oak Street" loading="lazy" decoding="async" src="/site-assets/fe2d78cdcdcf7edb.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The End of Oak Street to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The End of Oak Street</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1375646" title="View Colony Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Colony" loading="lazy" decoding="async" src="/site-assets/7a6a2f8b3b3bd8e8.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Colony to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Colony</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1384216" title="View The Dog Stars Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Dog Stars" loading="lazy" decoding="async" src="/site-assets/fe84658fcd78300a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Dog Stars to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Dog Stars</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/299534" title="View Avengers: Endgame Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Avengers: Endgame" loading="lazy" decoding="async" src="/site-assets/7242df9442a74e41.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Avengers: Endgame to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Avengers: Endgame</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2019</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/687163" title="View Project Hail Mary Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Project Hail Mary" loading="lazy" decoding="async" src="/site-assets/b954a0cbe2dc2c39.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Project Hail Mary to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Project Hail Mary</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/157336" title="View Interstellar Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Interstellar" loading="lazy" decoding="async" src="/site-assets/ce8752dc51425b93.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Interstellar to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Interstellar</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2014</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/940721" title="View Godzilla Minus One Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Godzilla Minus One" loading="lazy" decoding="async" src="/site-assets/7ea865c834fbe765.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Godzilla Minus One to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Godzilla Minus One</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2023</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll Sci-Fi right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedSectionThrillers20() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">Thrillers</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">20</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>High-stakes suspense, conspiracies, and cat-and-mouse games</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/movies?genre=53">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1263337" title="View Heart of the Beast Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Heart of the Beast" loading="lazy" decoding="async" src="/site-assets/a6255a10243b23c0.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Heart of the Beast to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Heart of the Beast</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1616687" title="View Never Surrender Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Never Surrender" loading="lazy" decoding="async" src="/site-assets/aa2331d3dfac6631.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Never Surrender to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Never Surrender</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1507696" title="View Apocalypse Z: New World Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Apocalypse Z: New World" loading="lazy" decoding="async" src="/site-assets/0d97f3553a766173.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Apocalypse Z: New World to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Apocalypse Z: New World</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1244523" title="View Beware Boiúna Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Beware Boiúna" loading="lazy" decoding="async" src="/site-assets/9a259eea7a279bf9.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Beware Boiúna to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Beware Boiúna</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1562642" title="View Ghost Soldier Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Ghost Soldier" loading="lazy" decoding="async" src="/site-assets/e9eeac4fa23e006a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>9.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Ghost Soldier to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Ghost Soldier</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1496696" title="View Breeder Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Breeder" loading="lazy" decoding="async" src="/site-assets/1dfc73830bfbd32f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Breeder to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Breeder</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1294189" title="View The Mongoose Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Mongoose" loading="lazy" decoding="async" src="/site-assets/c3586691537a8ca0.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Mongoose to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Mongoose</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1101412" title="View Fall 2: Deadpoint Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Fall 2: Deadpoint" loading="lazy" decoding="async" src="/site-assets/e7080d576994e8e4.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Fall 2: Deadpoint to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Fall 2: Deadpoint</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1228834" title="View The Fix Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Fix" loading="lazy" decoding="async" src="/site-assets/ee9fc5142f833f35.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>5.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Fix to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Fix</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1568060" title="View Perfect Liars Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Perfect Liars" loading="lazy" decoding="async" src="/site-assets/43ea8c3808fad851.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Perfect Liars to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Perfect Liars</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/509467" title="View The Vanished Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Vanished" loading="lazy" decoding="async" src="/site-assets/cf58d64a5ba9b04a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Vanished to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Vanished</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2018</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1288445" title="View Mutiny Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Mutiny" loading="lazy" decoding="async" src="/site-assets/a0c9270aad630903.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Mutiny to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Mutiny</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1185344" title="View The Beast Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Beast" loading="lazy" decoding="async" src="/site-assets/cd4ebc9ae60adaa8.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>5.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Beast to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Beast</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/131631" title="View The Hunger Games: Mockingjay - Part 1 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games: Mockingjay - Part 1" loading="lazy" decoding="async" src="/site-assets/e86dbc1acda3e4cc.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games: Mockingjay - Part 1 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games: Mockingjay - Part 1</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2014</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/70160" title="View The Hunger Games Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Hunger Games" loading="lazy" decoding="async" src="/site-assets/e975ee9d66ee2002.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Hunger Games to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Hunger Games</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2012</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1281331" title="View The Social Reckoning Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Social Reckoning" loading="lazy" decoding="async" src="/site-assets/97833b8cd0239025.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.1</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Social Reckoning to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Social Reckoning</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1504635" title="View Great White Waters Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Great White Waters" loading="lazy" decoding="async" src="/site-assets/5da876b0f4503d4a.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>3.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Great White Waters to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Great White Waters</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2025</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1339713" title="View Obsession Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Obsession" loading="lazy" decoding="async" src="/site-assets/57d9dd2e51e3e186.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Obsession to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Obsession</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/755898" title="View War of the Worlds Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="War of the Worlds" loading="lazy" decoding="async" src="/site-assets/9a3719378713e01c.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>4.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add War of the Worlds to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>War of the Worlds</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2025</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1283515" title="View Verity Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Verity" loading="lazy" decoding="async" src="/site-assets/dec01df6adb8fb88.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Verity to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Verity</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll Thrillers right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedSectionComedy19() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">Comedy</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">19</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>Witty banter, satiric laughs, and feel-good stories</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/movies?genre=35">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1551025" title="View Guarding Stars Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Guarding Stars" loading="lazy" decoding="async" src="/site-assets/4c80a9a2f1021be7.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Guarding Stars to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Guarding Stars</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1595124" title="View Steps Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Steps" loading="lazy" decoding="async" src="/site-assets/0167694372025baf.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Steps to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Steps</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1567605" title="View Ebenezer Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Ebenezer" loading="lazy" decoding="async" src="/site-assets/d50738c77a974ad3.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Ebenezer to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Ebenezer</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1514026" title="View Buddy Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Buddy" loading="lazy" decoding="async" src="/site-assets/720f2ee9fb5a8ae8.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Buddy to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Buddy</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1131943" title="View Madden Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Madden" loading="lazy" decoding="async" src="/site-assets/72500326fb9d7694.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Madden to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Madden</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1611767" title="View Clashing Through the Snow Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Clashing Through the Snow" loading="lazy" decoding="async" src="/site-assets/79ec1e147f445fb5.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Clashing Through the Snow to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Clashing Through the Snow</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1084244" title="View Toy Story 5 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Toy Story 5" loading="lazy" decoding="async" src="/site-assets/93cce962babf8d14.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Toy Story 5 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Toy Story 5</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1195803" title="View Wicker Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Wicker" loading="lazy" decoding="async" src="/site-assets/09af47ce62ac1380.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Wicker to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Wicker</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/771" title="View Home Alone Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Home Alone" loading="lazy" decoding="async" src="/site-assets/313ae5ef65fb15f4.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Home Alone to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Home Alone</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>1990</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1465063" title="View Forgotten Island Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Forgotten Island" loading="lazy" decoding="async" src="/site-assets/f7b60848a3519c68.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Forgotten Island to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Forgotten Island</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1153576" title="View Street Fighter Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Street Fighter" loading="lazy" decoding="async" src="/site-assets/222b2bb84292b603.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Street Fighter to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Street Fighter</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1204680" title="View Coyote vs. Acme Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Coyote vs. Acme" loading="lazy" decoding="async" src="/site-assets/10e4102dcea564a5.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Coyote vs. Acme to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Coyote vs. Acme</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1315772" title={"View Minions & Monsters Details"}>
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt={"Minions & Monsters"} loading="lazy" decoding="async" src="/site-assets/a7f46187a9d7fcf4.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label={"Add Minions & Monsters to My List"} title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Minions &amp; Monsters</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1108427" title="View Moana Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Moana" loading="lazy" decoding="async" src="/site-assets/c76a0cf356259089.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Moana to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Moana</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1148365" title="View Matchbox the Movie Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Matchbox the Movie" loading="lazy" decoding="async" src="/site-assets/6150cd5bcf6b6929.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Matchbox the Movie to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Matchbox the Movie</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1400336" title="View Focker In-Law Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Focker In-Law" loading="lazy" decoding="async" src="/site-assets/caeb401a69d5c80f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Focker In-Law to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Focker In-Law</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1117898" title="View The Cat in the Hat Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Cat in the Hat" loading="lazy" decoding="async" src="/site-assets/d7b17c2a13bf106f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.3</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Cat in the Hat to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Cat in the Hat</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/891621" title="View Wild Horse Nine Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Wild Horse Nine" loading="lazy" decoding="async" src="/site-assets/71a7b7b72376170f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Wild Horse Nine to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Wild Horse Nine</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/1377237" title="View Runner Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Runner" loading="lazy" decoding="async" src="/site-assets/d6f665b1681f5ccf.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.1</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Runner to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Runner</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll Comedy right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedSectionCurrentlyAiringAnime20() {
  return (
    <section className="relative flex flex-col gap-4 group/rail fx-bleed [contain-intrinsic-size:0px_320px] [content-visibility:auto] [scroll-padding-inline:var(--g)]">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">Currently Airing Anime</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">20</span>
          </h2>
          <p className={"hidden \x73m:\x62lock mt-1 text-sm text-muted truncate"}>Ongoing anime broadcasts with new weekly episodes</p>
        </div>
        <a className={"group/see shrink-0 inline-flex items-center gap-0.5 h-9 pl-3.5 pr-2.5 rounded-full text-[13px] font-bold text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x307] transition-colors"} href="/anime">
          <span>See all</span>
          <svg className={"w-4 h-4 transition-transform \x67roup-hover/\x73ee:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
      <div className="relative">
        <div className={"fx-bleed flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch [scroll-padding-inline:var(--g)]"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/21" title="View ONE PIECE Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="ONE PIECE" loading="lazy" decoding="async" src="/site-assets/f382e8b3b01044cf.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add ONE PIECE to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>ONE PIECE</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>1999</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/195516" title="View The Apothecary Diaries Season 3 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Apothecary Diaries Season 3" loading="lazy" decoding="async" src="/site-assets/829959c6337fde53.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Apothecary Diaries Season 3 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Apothecary Diaries Season 3</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/195604" title="View Black Clover Season 2 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Black Clover Season 2" loading="lazy" decoding="async" src="/site-assets/b6dd3f61af51710c.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Black Clover Season 2 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Black Clover Season 2</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/235" title="View Detective Conan Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Detective Conan" loading="lazy" decoding="async" src="/site-assets/eb24b6cf7bccc29f.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Detective Conan to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Detective Conan</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>1996</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/180136" title="View The Exiled Heavy Knight Knows How to Game the System Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Exiled Heavy Knight Knows How to Game the System" loading="lazy" decoding="async" src="/site-assets/3b216f5526c6bf6b.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Exiled Heavy Knight Knows How to Game the System to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Exiled Heavy Knight Knows How to Game the System</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/212888" title="View Overgeared Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Overgeared" loading="lazy" decoding="async" src="/site-assets/8a2156ce742691fe.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Overgeared to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Overgeared</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/205909" title="View Firefly Wedding Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Firefly Wedding" loading="lazy" decoding="async" src="/site-assets/898aa04582b03c2e.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Firefly Wedding to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Firefly Wedding</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/159042" title="View Reincarnated as a Sword Season 2 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Reincarnated as a Sword Season 2" loading="lazy" decoding="async" src="/site-assets/5b9e69ec97845cb7.png" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Reincarnated as a Sword Season 2 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Reincarnated as a Sword Season 2</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/191656" title="View Even the Student Council Has Its Holes! Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Even the Student Council Has Its Holes!" loading="lazy" decoding="async" src="/site-assets/0fbacaa6e63beb84.png" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Even the Student Council Has Its Holes! to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Even the Student Council Has Its Holes!</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/207329" title="View The Laid-Off Cheat-Granting Mage Enjoys a Second Lease on Life Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Laid-Off Cheat-Granting Mage Enjoys a Second Lease on Life" loading="lazy" decoding="async" src="/site-assets/498d92be6487919e.png" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Laid-Off Cheat-Granting Mage Enjoys a Second Lease on Life to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Laid-Off Cheat-Granting Mage Enjoys a Second Lease on Life</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/189123" title="View Blue Box Season 2 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Blue Box Season 2" loading="lazy" decoding="async" src="/site-assets/747b8948ba658302.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.1</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Blue Box Season 2 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Blue Box Season 2</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/210482" title="View STEEL BALL RUN JoJo's Bizarre Adventure 2nd - 3rd STAGE Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="STEEL BALL RUN JoJo's Bizarre Adventure 2nd - 3rd STAGE" loading="lazy" decoding="async" src="/site-assets/071e109541b4a26b.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add STEEL BALL RUN JoJo's Bizarre Adventure 2nd - 3rd STAGE to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>STEEL BALL RUN JoJo's Bizarre Adventure 2nd - 3rd STAGE</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/213805" title="View The Ramparts of Ice Season 2 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Ramparts of Ice Season 2" loading="lazy" decoding="async" src="/site-assets/d6f1e01bf3829728.png" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Ramparts of Ice Season 2 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Ramparts of Ice Season 2</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/178083" title="View Tokyo Revengers: War of the Three Titans Arc Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Tokyo Revengers: War of the Three Titans Arc" loading="lazy" decoding="async" src="/site-assets/0bfe21541bc10eb8.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Tokyo Revengers: War of the Three Titans Arc to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Tokyo Revengers: War of the Three Titans Arc</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/172192" title="View A Returner's Magic Should be Special Season 2 Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="A Returner's Magic Should be Special Season 2" loading="lazy" decoding="async" src="/site-assets/aec4e4def4981c48.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add A Returner's Magic Should be Special Season 2 to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>A Returner's Magic Should be Special Season 2</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/207191" title="View Hello, I am a Witch and my Crush Wants me to Make a Love Potion! Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Hello, I am a Witch and my Crush Wants me to Make a Love Potion!" loading="lazy" decoding="async" src="/site-assets/8c43b5a7327b06fb.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Hello, I am a Witch and my Crush Wants me to Make a Love Potion! to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Hello, I am a Witch and my Crush Wants me to Make a Love Potion!</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/206949" title="View Nia Liston: The Merciless Maiden Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Nia Liston: The Merciless Maiden" loading="lazy" decoding="async" src="/site-assets/36c8334d26d2b8c2.png" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Nia Liston: The Merciless Maiden to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Nia Liston: The Merciless Maiden</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/206814" title="View Dragon Ball Super: Beerus Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Dragon Ball Super: Beerus" loading="lazy" decoding="async" src="/site-assets/e59eb7d13b743001.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>8.0</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Dragon Ball Super: Beerus to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Dragon Ball Super: Beerus</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/186541" title="View Reborn as a Space Mercenary: I Woke Up Piloting the Strongest Starship! Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Reborn as a Space Mercenary: I Woke Up Piloting the Strongest Starship!" loading="lazy" decoding="async" src="/site-assets/3183017b9ef4c71b.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Reborn as a Space Mercenary: I Woke Up Piloting the Strongest Starship! to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Reborn as a Space Mercenary: I Woke Up Piloting the Strongest Starship!</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/anime/208025" title="View I'm Dating a Dark Summoner Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="I'm Dating a Dark Summoner" loading="lazy" decoding="async" src="/site-assets/030bab1c879467b3.jpg" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add I'm Dating a Dark Summoner to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>I'm Dating a Dark Summoner</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2026</span>
                <span className="text-faint">·</span>
                <span>Anime</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll Currently Airing Anime right">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="w-full mt-auto pt-10 pb-[calc(var(--dock-h)+1.5rem+env(safe-area-inset-bottom,0px))] sm:pb-10">
      <div className="fx-wrap">
        <div className="glass rounded-[28px] p-6 sm:p-8 flex flex-col gap-8">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(0,1fr))]">
            <div className={"\x73pace-y-3 max-w-xs"}>
              <a className="inline-flex items-center gap-2.5" aria-label="BirchOS TV home" href="/">
                <span className={"w-8 h-8 rounded-[10px] bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center font-display font-extrabold text-sm tracking-[-0.06em]"}>OS</span>
                <span className="font-display font-extrabold text-xl tracking-[-0.03em] [font-stretch:90%] text-fg">Birch<span className="text-accent">OS</span> TV</span>
              </a>
              <p className="text-sm text-muted leading-relaxed">Decrypted Stream Discovery Platform</p>
            </div>
            <nav className="flex flex-col gap-1" aria-label="Browse">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-faint mb-1">Browse</p>
              <a className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1" href="/">Home</a>
              <a className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1" href="/movies">Movies</a>
              <a className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1" href="/tv">TV</a>
              <a className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1" href="/anime">Anime</a>
            </nav>
            <nav className="flex flex-col gap-1" aria-label="You">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-faint mb-1">You</p>
              <a className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1" href="/my-list">My List</a>
              <a className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1" href="/history">History</a>
            </nav>
            <nav className="flex flex-col gap-1" aria-label="Developers">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-faint mb-1">Developers</p>
              <a className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1" href="/">API &amp; Embeds</a>
            </nav>
            <nav className="flex flex-col gap-1" aria-label="Community">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-faint mb-1">Community</p>
              <a className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1 inline-flex items-center gap-2" href="https://x.com/BirchOS TV" rel="noopener noreferrer" target="_blank" title="Follow BirchOS TV on X (@BirchOS TV)">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" role="img" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>X (Twitter)</span>
              </a>
              <a className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1 inline-flex items-center gap-2" href="https://discord.gg/vPCHZ6PgRX" rel="noopener noreferrer" target="_blank">
                <svg className={"\x66ill-current w-3.5 h-3.5"} viewBox="0 0 127.14 96.36">
                  <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a74.77,74.77,0,0,0,64.3,0c.87.69,1.76,1.37,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1,105.25,105.25,0,0,0,32.19-16.14c2.64-27.38-4.51-51.11-18.88-72.15ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,45.89,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,45.89,96.12,53,91.08,65.69,84.69,65.69Z" />
                </svg>
                <span>Discord</span>
              </a>
              <button className="text-sm font-semibold text-muted hover:text-fg transition-colors py-1 inline-flex items-center gap-2 cursor-pointer text-left" type="button" title="Support BirchOS TV with Crypto">
                <svg className="w-3.5 h-3.5" viewBox="0 0 397 311" fill="currentColor" role="img" aria-hidden="true">
                  <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7zM64.6 3.8C67 1.4 70.3 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8zm267.8 115.3c-2.4-2.4-5.7-3.8-9.2-3.8H5.8c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z" />
                </svg>
                <span>Support</span>
              </button>
            </nav>
          </div>
          <div className={"pt-5 \x62order-t \x62order-white/[\x30.\x308] flex flex-col \x73m:\x66lex-row items-start \x73m:\x69tems-center justify-between gap-2 text-xs font-semibold text-faint"}>
            <span>© 2026 BirchOS TV</span>
          </div>
        </div>
      </div>
    </footer>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
