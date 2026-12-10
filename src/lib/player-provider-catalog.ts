/** Historical aliases are research leads, not proof of an available stream. */
export const PLAYER_PROVIDER_CATALOG = [
  { id: "cinejoy", label: "CineJoy", alias: "Super Barbarian XVI", origin: "https://cinejoy.pk" },
  { id: "flixer", label: "Flixer / FlixHQ", alias: "Royal Champion I", origin: "https://flixer.gd" },
  { id: "vidlink", label: "VidLink Pro", alias: "Headhunter / Electro Wizard", origin: "https://vidlink.pro", embed: true },
  { id: "videasy", label: "Videasy", alias: "Valkyrie", origin: "https://player.videasy.to", embed: true },
  { id: "vidzee", label: "VidZee", alias: "Root Rider I / Super Pekka" },
  { id: "meowtv", label: "MeowTV", alias: "Giant XI", origin: "https://meowtv.xyz" },
  { id: "flicx", label: "Fli.cx / MovieBox", alias: "Balloon I", origin: "https://fli.cx" },
  { id: "rivestream", label: "Rivestream", alias: "Bowler XVIII", origin: "https://rivestream.live" },
  { id: "vidrock", label: "VidRock", alias: "Executioner I", origin: "https://vidrock.to", embed: true },
  { id: "thugtv", label: "ThugTV", alias: "Musketeer I", origin: "https://thugtv.online" },
  { id: "bingr", label: "Bingr", alias: "Archer Queen I", origin: "https://bingr.st" },
  { id: "vidly", label: "Vidly Pro", alias: "Baby Dragon I", origin: "https://vidly.pro" },
  { id: "themoviebox", label: "TheMovieBox", alias: "Barbarian King I", origin: "https://themoviebox.uk" },
  { id: "movy", label: "Movy", alias: "Miner XIX", origin: "https://www.movy.sx" },
  { id: "vidnest", label: "VidNest / VixSrc", alias: "Goblin" },
  { id: "filmboom", label: "CNO / FilmBoom", alias: "Dragon Rider I", origin: "https://filmboom.top" },
  { id: "cinebros", label: "Limelight / CineBros", alias: "Sparky", origin: "https://cinebros.to" },
  { id: "vidora", label: "Vidora", alias: "Bandit", origin: "https://vidora.org" },
  { id: "cinecat", label: "CineCat", alias: "Minion Prince", origin: "https://cinecat.tv" },
  { id: "3eyedraven", label: "3EyedRaven", alias: "Druid", origin: "https://3eyedraven.com" },
  { id: "vidapi", label: "VidAPI", alias: "Battle Copter" },
  { id: "vidstuck", label: "VidStuck / ThugTV", alias: "Skeleton King" },
  { id: "cinevu", label: "CineVu", alias: "Electro Dragon" },
  { id: "velarium", label: "Velarium / Lightflix", alias: "Ice Wizard" },
  { id: "bingebang", label: "BingeBang", alias: "Inferno Dragon" },
  { id: "fprime", label: "FPrime", alias: "Grand Warden" },
  { id: "vidspark", label: "VidSpark", alias: "Little Prince" },
  { id: "videm", label: "VidEm", alias: "Monk" },
  { id: "vidup", label: "VidUp", alias: "Hog Rider" },
  { id: "vidfast", label: "VidFast", alias: "Lava Hound" },
  { id: "films365", label: "Films365", alias: "Titan" },
  { id: "fshare", label: "FShare", alias: "Archer" },
  { id: "delta", label: "Delta", alias: "Super Dragon" },
  { id: "nflx", label: "NFLX", alias: "Pekka X" },
  { id: "vidbolt", label: "VidBolt", alias: "Backup" },
] as const;

/** Reject active content; direct streams keep their signed query string intact. */
export function validateDirectMediaUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password) return null;
    if (!/\.(m3u8|mp4|webm|m4v)$/i.test(url.pathname)) return null;
    return url.href;
  } catch { return null; }
}