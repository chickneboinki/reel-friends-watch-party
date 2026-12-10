import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/watch.1280115.css?raw";
import { StreamPlayer } from "@/components/fx/StreamPlayer";

export const Route = createFileRoute("/watch_/1280115")({
  head: () => ({
    meta: [
      { title: "Watch Way of the Warrior Kid — BirchOS TV" },
      { name: "description", content: "Watch Way of the Warrior Kid on BirchOS TV and explore related films." },
      { property: "og:title", content: "Watch Way of the Warrior Kid — BirchOS TV" },
      { property: "og:description", content: "Watch Way of the Warrior Kid on BirchOS TV and explore related films." },
      { property: "og:type", content: "video.movie" },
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
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}\n@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"1\"]{transform:none!important;}}}"}</style>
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
                <div className="relative shrink-0">
                  <button className={"relative w-10 h-10 rounded-full p-[1.5px] cursor-pointer transition-transform \x61ctive:\x73cale-95 \x62g-gradient-to-br \x66rom-white/\x355 \x74o-white/[\x30.\x308] \x68over:\x66rom-white/\x380"} aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} type="button" aria-haspopup="menu" aria-label="Account menu" title="My List, History, wallet" aria-controls="site-import-popup-1">
                    <span className={"w-full h-full rounded-full \x62g-[#\x316161c] text-fg flex items-center justify-center"}>
                      <svg className="w-[18px] h-[18px]" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="8" r="5" />
                        <path d="M20 21a8 8 0 0 0-16 0" />
                      </svg>
                    </span>
                  </button>
                  <div className={"glass-strong absolute right-0 top-full mt-3 w-[19rem] rounded-2xl p-2 z-50 \x6frigin-top-right \x61nimate-[\x66x-pop_.\x322s_var(\x2d-ease-glass)\x5fboth]"} data-import-mobile-style={"0"} hidden={openMenu0 === "observed-1" ? undefined : (true)} ref={node => { menuRoot2.current = node; }} style={openMenu0 === "observed-1" ? { transform: "translateY(0px) scale(1)", opacity: "1" } : ({ transform: "translateY(0px) scale(1)", opacity: "1", display: "none" })} role="menu" data-site-import-observed-popup="" id="site-import-popup-1" data-site-import-responsive="395">
                    <button className={"w-full flex items-center gap-3 p-3 rounded-xl text-left cursor-pointer \x68over:\x62g-white/[\x30.\x307] transition-colors"} type="button" role="menuitem">
                      <span className={"relative w-10 h-10 rounded-full p-[1.5px] \x62g-gradient-to-br \x66rom-white/\x360 \x74o-white/\x310 shrink-0"}>
                        <span className={"w-full h-full rounded-full \x62g-[#\x316161c] flex items-center justify-center"}>
                          <svg className="w-[18px] h-[18px] text-fg" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="8" r="5" />
                            <path d="M20 21a8 8 0 0 0-16 0" />
                          </svg>
                        </span>
                      </span>
                      <span className="flex flex-col min-w-0 flex-1">
                        <span className="text-sm font-bold text-fg">Login with Phantom</span>
                        <span className="text-xs text-muted">Unlock $XTV holder perks</span>
                      </span>
                      <svg className="w-4 h-4 text-faint shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                    <div className={"my-1.5 mx-2 h-px \x62g-white/[\x30.\x307]"} />
                    <button className={"w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer text-left text-zinc-200 hover:text-fg \x68over:\x62g-white/[\x30.\x307]"} type="button" role="menuitem">
                      <svg className="w-4 h-4 text-muted shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                      </svg>
                      <span>My List</span>
                    </button>
                    <button className={"w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer text-left text-zinc-200 hover:text-fg \x68over:\x62g-white/[\x30.\x307]"} type="button" role="menuitem">
                      <svg className="w-4 h-4 text-muted shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                      <span>History</span>
                    </button>
                    <button className={"w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer text-left text-zinc-200 hover:text-fg \x68over:\x62g-white/[\x30.\x307]"} type="button" role="menuitem">
                      <svg className="w-4 h-4 text-muted shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 19h8" />
                        <path d="m4 17 6-6-6-6" />
                      </svg>
                      <span>API &amp; embeds</span>
                    </button>
                    <button className={"w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer text-left text-zinc-200 hover:text-fg \x68over:\x62g-white/[\x30.\x307]"} type="button" role="menuitem">
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 397 311" fill="currentColor" role="img" aria-hidden="true">
                        <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7zM64.6 3.8C67 1.4 70.3 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8zm267.8 115.3c-2.4-2.4-5.7-3.8-9.2-3.8H5.8c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z" />
                      </svg>
                      <span>Support with crypto</span>
                    </button>
                    <div className={"my-1.5 mx-2 h-px \x62g-white/[\x30.\x307]"} />
                    <a className={"w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer text-left text-zinc-200 hover:text-fg \x68over:\x62g-white/[\x30.\x307]"} href="https://discord.gg/vPCHZ6PgRX" rel="noopener noreferrer" role="menuitem" target="_blank" title="Join Discord community">
                      <svg className={"\x66ill-current w-4 h-4 text-muted shrink-0"} viewBox="0 0 127.14 96.36">
                        <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a74.77,74.77,0,0,0,64.3,0c.87.69,1.76,1.37,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1,105.25,105.25,0,0,0,32.19-16.14c2.64-27.38-4.51-51.11-18.88-72.15ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,45.89,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,45.89,96.12,53,91.08,65.69,84.69,65.69Z" />
                      </svg>
                      <span>Discord</span>
                    </a>
                    <a className={"w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer text-left text-zinc-200 hover:text-fg \x68over:\x62g-white/[\x30.\x307]"} href="https://x.com/BirchOS TV" rel="noopener noreferrer" role="menuitem" target="_blank" title="Follow on X (@BirchOS TV)">
                      <svg className="w-4 h-4 text-muted shrink-0" viewBox="0 0 24 24" fill="currentColor" role="img" aria-hidden="true">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                      <span>Follow on X</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <ImportedNavMobileNavigation />
          <main className="flex-1 w-full">
            <div className={"\x61nimate-[\x66x-page_.\x34s_var(\x2d-ease-glass)\x5fboth]"} style={{ transform: "translateY(0px)", opacity: "1" }}>
              <div className="relative isolate w-full min-h-screen flex flex-col pb-16 overflow-x-clip">
                <div className={"pointer-events-none absolute \x69nset-x-0 -top-[var(--nav-h)] h-[115vh] -z-10 overflow-hidden"} aria-hidden="true">
                  <div className={"absolute inset-[-15%] bg-cover \x62g-center \x62lur-[\x3100px] \x73aturate-[\x31.\x36] \x62rightness-[\x30.\x345] opacity-60"} style={{ backgroundImage: "url(\"/site-assets/b2e2344670861725.webp\")" }} />
                  <div className={"absolute inset-0 \x62g-[\x72adial-gradient(\x3120%\x5f70%\x5fat_50%\x5f10%,\x74ransparent_0%,\x72gba(\x38,\x38,\x311,\x30.\x36)\x5f60%,\x76ar(\x2d-color-canvas)\x5f100%)]"} />
                </div>
                <ImportedHeaderWayOfTheWarrior />
                <main className={"w-full pt-1 pb-6 sm:pt-3 sm:pb-8 \x73pace-y-5 \x73m:\x73pace-y-6 flex-1 flex flex-col items-center"}>
                  <div className="w-full transition-all duration-300 max-w-[1320px] px-0 sm:px-4 lg:px-6">
                    <div className={"w-full mx-auto \x73pace-y-2 \x73m:\x73pace-y-2.\x35"}>
                      <ImportedAsideSupportBirchOSTVWithXTV />
                      <div className={"relative w-full aspect-video bg-black sm:rounded-[22px] overflow-hidden \x73m:\x62order \x62order-white/[\x30.\x308] \x73hadow-[\x30_40px_120px_-40px_rgba(\x30,\x30,\x30,\x30.\x395)]"}>
                        <StreamPlayer src="https://framextv.cc/embed/1280115?autoplay=1&origin=internal" title="Way of the Warrior Kid" />
                      </div>
                    </div>
                  </div>
                  <div className={"w-full max-w-[1320px] px-4 lg:px-6 \x73pace-y-8 \x73m:\x73pace-y-10"}>
                    <div className={"\x73pace-y-4"}>
                      <div className={"flex flex-col \x73m:\x66lex-row \x73m:\x69tems-start justify-between gap-4 pb-2"}>
                        <div className={"\x73pace-y-2 max-w-3xl"}>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h1 className="font-display font-extrabold text-[clamp(28px,3.6vw,48px)] leading-[0.95] tracking-[-0.025em] [font-stretch:88%] text-fg">Way of the Warrior Kid</h1>
                            <span className="inline-flex items-center gap-1 text-sm font-bold text-star">
                              <svg className={"w-3.5 h-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                              </svg>
                              <span>8.0</span>
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-muted">
                            <span>2026</span>
                            <span>•</span>
                            <span>1h 47m</span>
                            <span>•</span>
                            <span className="capitalize">Feature Film</span>
                            <span>•</span>
                            <span className={"\x74ext-white/\x390"}>Drama · Family</span>
                          </div>
                          <p className={"text-[15px] \x74ext-zinc-200/\x385 leading-relaxed pt-1 max-w-[72ch]"}>Jake is an injured Navy SEAL who becomes a mentor for his shy, struggling nephew Marc. Using the principles of his military training, Jake teaches Marc how to be a Warrior Kid as he enters high school.</p>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0 self-start">
                          <button className={"btn-glass inline-flex items-center gap-2 h-10 px-4 rounded-full text-sm font-bold transition-colors cursor-pointer \x61ctive:\x73cale-95 [&>\x73vg]:\x74ext-fg!"} type="button" title="Share Way of the Warrior Kid" aria-label="Share Way of the Warrior Kid">
                            <svg className={"w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 \x67roup-hover:\x74ext-white shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="18" cy="5" r="3" />
                              <circle cx="6" cy="12" r="3" />
                              <circle cx="18" cy="19" r="3" />
                              <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                              <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                            </svg>
                            <span className="">Share</span>
                          </button>
                          <button className={"btn-glass inline-flex items-center gap-2 h-10 px-4 rounded-full text-sm font-bold transition-colors cursor-pointer \x61ctive:\x73cale-95"} type="button" title="Restart from Beginning">
                            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                              <path d="M3 3v5h5" />
                            </svg>
                            <span>Restart</span>
                          </button>
                          <a className={"btn-glass inline-flex items-center gap-2 h-10 px-4 rounded-full text-sm font-bold transition-colors \x61ctive:\x73cale-95"} href="/movie/1280115" title={"View Full Details, Cast & Trailers"}>
                            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="12" cy="12" r="10" />
                              <path d="M12 16v-4" />
                              <path d="M12 8h.01" />
                            </svg>
                            <span className={"hidden \x73m:\x69nline"}>Details</span>
                          </a>
                        </div>
                      </div>
                    </div>
                    <ImportedSectionMoreLikeThis11 />
                  </div>
                </main>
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
      <div className={"glass-strong relative w-full sm:max-w-[680px] h-full sm:h-auto sm:max-h-[min(640px,76vh)] flex flex-col sm:rounded-[28px] overflow-hidden pt-[env(safe-area-inset-top,0px)] sm:pt-0 \x61nimate-[\x66x-pop_.\x322s_var(\x2d-ease-glass)\x5fboth]"} data-import-mobile-style={"1"} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "translateY(0px) scale(1)", opacity: "1" } : ({ transform: "translateY(0px) scale(1)", opacity: "1", display: "none" })} role="dialog" aria-modal="true" aria-label="Search" data-site-import-observed-popup="" id="site-import-popup-0" data-site-import-responsive="565">
        <div className={"flex items-center gap-3 h-16 px-4 sm:px-5 \x62order-b \x62order-white/[\x30.\x308] shrink-0"}>
          <svg className="w-5 h-5 text-muted shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m21 21-4.34-4.34" />
            <circle cx="11" cy="11" r="8" />
          </svg>
          <input className={"flex-1 min-w-0 bg-transparent text-[17px] font-semibold text-fg \x70laceholder:\x74ext-faint \x6futline-none \x66ocus-visible:\x73hadow-none"} placeholder="Search movies, series, anime…" aria-label="Search movies, TV series, anime" role="combobox" aria-expanded="true" aria-controls="_r_0_" aria-autocomplete="list" autoComplete="off" spellCheck="false" defaultValue="" aria-activedescendant="_r_0_-row-0" />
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
      <button className={"relative flex items-center gap-1.5 h-10 px-3.5 lg:px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-muted hover:text-fg \x68over:\x62g-white/[\x30.\x306]"} title="Home">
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
      <button className={"relative flex-1 min-w-0 flex flex-col items-center justify-center gap-[3px] h-[52px] rounded-full text-[10.5px] font-bold leading-none transition-colors \x61ctive:\x73cale-95 cursor-pointer text-muted hover:text-fg"}>
        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

function ImportedHeaderWayOfTheWarrior() {
  return (
    <header className="w-full relative z-20">
      <div className="w-full max-w-[1320px] mx-auto px-3 sm:px-4 lg:px-6 py-2 sm:py-3 flex items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          <a className={"group flex-shrink-0 btn-glass inline-flex items-center gap-1.5 h-10 pl-3 pr-4 rounded-full text-sm font-bold transition-colors \x61ctive:\x73cale-95"} href="/movie/1280115" title="Back to Details">
            <svg className={"w-4 h-4 transition-transform \x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            <span className={"hidden \x73m:\x69nline"}>Back to Details</span>
            <span className={"\x73m:\x68idden"}>Back</span>
          </a>
          <div className={"min-w-0 flex-1 \x73pace-y-0.\x35"}>
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <h1 className={"font-display text-base sm:text-lg font-bold tracking-[-0.01em] text-fg truncate max-w-[140px] \x78s:\x6dax-w-[\x3200px] sm:max-w-md md:max-w-xl"}>Way of the Warrior Kid</h1>
              <span className={"hidden \x78s:\x69nline-flex glass-chip items-center h-6 px-2.5 rounded-full text-[10.5px] font-extrabold uppercase tracking-[0.12em] \x74ext-white/\x390"}>Film</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted truncate">
              <span>2026</span>
              <span className={"\x74ext-white/\x330"}>•</span>
              <span className="truncate">Drama / Family</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 text-right flex-shrink-0">
          <button className={"btn-glass inline-flex items-center justify-center gap-2 h-10 min-w-10 px-3 sm:px-4 rounded-full text-sm font-bold transition-colors \x61ctive:\x73cale-95 cursor-pointer"} type="button" title="Add to My List" aria-label="Add to My List">
            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
            </svg>
            <span className={"hidden \x6dd:\x69nline"}>Add to List</span>
          </button>
          <button className={"btn-glass inline-flex items-center justify-center gap-2 h-10 min-w-10 px-3 sm:px-4 rounded-full text-sm font-bold transition-colors \x61ctive:\x73cale-95 cursor-pointer [&>\x73vg]:\x74ext-fg!"} type="button" title="Share Way of the Warrior Kid (2026)" aria-label="Share Way of the Warrior Kid (2026)">
            <svg className={"w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 \x67roup-hover:\x74ext-white shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
              <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
            </svg>
            <span className={"hidden \x6dd:\x69nline"}>Share</span>
          </button>
          <button className={"btn-glass inline-flex items-center justify-center gap-2 h-10 min-w-10 px-3 sm:px-4 rounded-full text-sm font-bold transition-colors \x61ctive:\x73cale-95 cursor-pointer"} type="button" title="Theater Mode" aria-label="Theater Mode">
            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m17 2-5 5-5-5" />
              <rect width="20" height="15" x="2" y="7" rx="2" />
            </svg>
            <span className={"hidden \x73m:\x69nline"}>Theater</span>
          </button>
          <button className={"hidden \x73m:\x69nline-flex btn-glass items-center justify-center w-10 h-10 rounded-full transition-colors \x61ctive:\x73cale-95 cursor-pointer"} type="button" title="Keyboard Shortcuts (?)" aria-label="Keyboard Shortcuts">
            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 8h.01" />
              <path d="M12 12h.01" />
              <path d="M14 8h.01" />
              <path d="M16 12h.01" />
              <path d="M18 8h.01" />
              <path d="M6 8h.01" />
              <path d="M7 16h10" />
              <path d="M8 12h.01" />
              <rect width="20" height="16" x="2" y="4" rx="2" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

function ImportedAsideSupportBirchOSTVWithXTV() {
  return (
    <aside className={"glass-chip mx-3 sm:mx-0 pl-3 pr-2 sm:pl-4 py-2 rounded-[22px] sm:rounded-full flex flex-wrap \x73m:\x66lex-nowrap items-center justify-between gap-2.5 text-sm \x74ext-white/\x380 \x61nimate-[\x66x-fade_.\x33s_ease-out_both]"} style={{ opacity: "1" }} role="note" aria-label="Support BirchOS TV with $XTV">
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
        <div className={"w-7 h-7 rounded-full \x62g-white/[\x30.\x308] \x62order \x62order-white/\x310 flex items-center justify-center shrink-0 text-fg"}>
          <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
            <path d="M20 2v4" />
            <path d="M22 4h-4" />
            <circle cx="4" cy="20" r="2" />
          </svg>
        </div>
        <p className={"leading-snug sm:leading-normal \x74ext-white/\x380"}><span className="font-bold text-fg">Like BirchOS TV?</span> <span className="text-muted">Support the project &amp; unlock perks like downloads &amp; audio boost with <button className={"font-bold text-fg underline \x75nderline-offset-4 \x64ecoration-white/\x330 \x68over:\x64ecoration-white cursor-pointer inline"} type="button">$XTV</button>.</span></p>
      </div>
      <div className="flex items-center gap-1.5 shrink-0 ml-auto sm:ml-0">
        <button className={"h-8 px-3 rounded-full \x62g-white/[\x30.\x306] \x68over:\x62g-white/[\x30.\x312] \x62order \x62order-white/\x310 text-xs font-semibold \x74ext-white/\x390 flex items-center gap-1.5 transition-colors cursor-pointer"} type="button" title="Copy $XTV Contract Address">
          <svg className="w-3.5 h-3.5 text-muted" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
          <span className="tabular-nums">CA 6MBf…pump</span>
        </button>
        <a className="btn-primary h-8 px-3.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer" href="https://pump.fun/coin/6MBf1XdZNSAaDKcxxbnCAngRUxBmwbHS5Ybe2rLRpump" rel="noopener noreferrer" target="_blank">
          <svg className="w-3 h-3" viewBox="0 0 397 311" fill="currentColor" role="img" aria-hidden="true">
            <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7zM64.6 3.8C67 1.4 70.3 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8zm267.8 115.3c-2.4-2.4-5.7-3.8-9.2-3.8H5.8c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z" />
          </svg>
          <span>Buy $XTV</span>
          <svg className="w-3 h-3 opacity-60" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 3h6v6" />
            <path d="M10 14 21 3" />
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          </svg>
        </a>
        <button className={"w-8 h-8 flex items-center justify-center text-muted hover:text-fg \x68over:\x62g-white/\x310 rounded-full transition-colors cursor-pointer"} type="button" title="Dismiss tip" aria-label="Dismiss banner">
          <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </aside>
  );
}

function ImportedSectionMoreLikeThis11() {
  return (
    <section className="relative w-full flex flex-col gap-4 group/rail">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className={"flex items-center gap-2.5 font-display font-bold text-[22px] \x73m:\x74ext-[\x326px] leading-tight tracking-[-0.02em] [font-stretch:92%] text-fg"}>
            <span className="truncate">More Like This</span>
            <span className="font-sans text-xs font-bold text-faint tabular-nums tracking-normal">11</span>
          </h2>
        </div>
      </div>
      <div className="relative">
        <div className={"-mx-4 px-4 lg:-mx-6 lg:px-6 flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pt-1 pb-3 \x73croll-touch"}>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/537681" title="View Giant Little Ones Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Giant Little Ones" loading="lazy" decoding="async" src="/site-assets/a7c779038e57abbc.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.1</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Giant Little Ones to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Giant Little Ones</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2019</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/21887" title="View The Great Santini Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Great Santini" loading="lazy" decoding="async" src="/site-assets/a183ed0aeffd16d3.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Great Santini to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Great Santini</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>1979</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/765897" title="View The Unbreakable Boy Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Unbreakable Boy" loading="lazy" decoding="async" src="/site-assets/636573eb73b7f21f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.9</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Unbreakable Boy to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Unbreakable Boy</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2025</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/971606" title="View Out of My Mind Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Out of My Mind" loading="lazy" decoding="async" src="/site-assets/247de1938ede7410.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Out of My Mind to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Out of My Mind</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2024</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/68430" title="View Paradise Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Paradise" loading="lazy" decoding="async" src="/site-assets/306f8c24854f4dd5.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.2</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Paradise to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Paradise</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>1991</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/804095" title="View The Fabelmans Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="The Fabelmans" loading="lazy" decoding="async" src="/site-assets/5ebb8003e1c254bc.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.6</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add The Fabelmans to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>The Fabelmans</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2022</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/21291" title="View Dad Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Dad" loading="lazy" decoding="async" src="/site-assets/f9de1eeb6f15504c.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.4</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Dad to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Dad</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>1989</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/85350" title="View Boyhood Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Boyhood" loading="lazy" decoding="async" src="/site-assets/825b14dd5c51ab53.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>7.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Boyhood to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Boyhood</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2014</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/92283" title="View I Never Sang for My Father Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="I Never Sang for My Father" loading="lazy" decoding="async" src="/site-assets/9eecf515fb4a7780.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.7</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add I Never Sang for My Father to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>I Never Sang for My Father</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>1970</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/305747" title="View Hoovey Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="Hoovey" loading="lazy" decoding="async" src="/site-assets/ab3ca763f08c2660.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.5</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add Hoovey to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>Hoovey</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2015</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
          <a className={"group/card relative flex flex-col w-[136px] sm:w-[160px] md:w-[178px] lg:w-[192px] \x6din-[\x31600px]:\x77-[\x3210px] flex-shrink-0 text-left cursor-pointer select-none rounded-[14px] \x66ocus-visible:\x6futline-none"} href="/movie/15397" title="View I Am David Details">
            <div className={"relative aspect-[2/3] w-full rounded-[14px] overflow-hidden bg-surface \x62order \x62order-white/[\x30.\x307] \x73hadow-[\x30_10px_30px_-18px_rgba(\x30,\x30,\x30,\x30.\x38)] transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-glass)] [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x2dtranslate-y-1 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x62order-white/\x325 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73hadow-[\x30_22px_44px_-20px_rgba(\x30,\x30,\x30,\x30.\x39)] \x67roup-active/\x63ard:\x73cale-[\x30.\x398] \x67roup-focus-visible/\x63ard:\x72ing-2 \x67roup-focus-visible/\x63ard:\x72ing-accent \x67roup-focus-visible/\x63ard:\x72ing-offset-2 \x67roup-focus-visible/\x63ard:\x72ing-offset-canvas"}>
              <img className={"w-full h-full object-cover transition-[opacity,transform] duration-500 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-[\x31.\x304] opacity-100"} alt="I Am David" loading="lazy" decoding="async" src="/site-assets/77213db2eada672f.webp" />
              <span className={"absolute top-2 left-2 z-10 inline-flex items-center gap-1 h-6 px-2 rounded-full \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x310 text-[11px] font-bold text-fg tabular-nums"}><span className="text-star">★</span>6.8</span>
              <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-black/\x370 \x76ia-black/\x310 \x74o-transparent opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"} />
              <div className={"absolute inset-0 flex items-center justify-center opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 \x67roup-focus-visible/\x63ard:\x6fpacity-100 transition-opacity duration-300 pointer-events-none"}>
                <span className={"w-12 h-12 rounded-full bg-white \x74ext-[#\x30a0a0c] flex items-center justify-center \x73hadow-[\x30_10px_30px_-8px_rgba(\x30,\x30,\x30,\x30.\x37)] \x73cale-90 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x73cale-100 transition-transform duration-300 ease-[var(--ease-glass)]"}>
                  <svg className={"w-5 h-5 \x66ill-current ml-0.5"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                </span>
              </div>
              <button className={"absolute bottom-2 right-2 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-[opacity,transform,background-color] duration-200 cursor-pointer \x61ctive:\x73cale-90 \x62g-black/\x345 \x62ackdrop-blur-md \x62order \x62order-white/\x315 text-fg \x68over:\x62g-black/\x365 opacity-0 [@\x6dedia(\x68over:\x68over)]:\x67roup-hover/\x63ard:\x6fpacity-100 focus-visible:opacity-100 [@\x6dedia(\x68over:\x6eone)]:\x68idden"} type="button" aria-label="Add I Am David to My List" title="Add to My List">
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                </svg>
              </button>
            </div>
            <div className="pt-2.5 px-0.5 min-w-0">
              <h4 className={"text-[13px] sm:text-sm font-bold leading-snug text-zinc-100 truncate \x67roup-hover/\x63ard:\x74ext-fg transition-colors"}>I Am David</h4>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted truncate">
                <span>2003</span>
                <span className="text-faint">·</span>
                <span>Film</span>
              </div>
            </div>
          </a>
        </div>
        <button className={"glass absolute top-[38%] \x2dtranslate-y-1/\x32 z-20 w-11 h-11 rounded-full hidden \x6dd:\x66lex items-center justify-center text-fg opacity-0 \x67roup-hover/\x72ail:\x6fpacity-100 focus-visible:opacity-100 \x68over:\x62g-white/\x315 \x68over:\x73cale-105 transition-[opacity,transform,background-color] duration-200 cursor-pointer [@\x6dedia(\x68over:\x6eone)]:\x68idden right-0 md:-right-2"} type="button" aria-label="Scroll recommendations right">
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
