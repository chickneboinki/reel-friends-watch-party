/** Point every URI in an HLS playlist (segments, variants, keys, maps) at `wrap`. */
export function rewritePlaylist(text: string, base: string, wrap: (absolute: string) => string): string {
  const abs = (u: string) => { try { return wrap(new URL(u, base).href); } catch { return u; } };
  return text.split(/\r?\n/).map(line => {
    const t = line.trim();
    if (!t) return line;
    if (t.startsWith("#")) return line.replace(/URI="([^"]+)"/g, (_m, u: string) => `URI="${abs(u)}"`);
    return abs(t);
  }).join("\n");
}
export function isPlaylist(url: URL, contentType: string, head: string): boolean {
  return /mpegurl/i.test(contentType) || /\.m3u8$/i.test(url.pathname) || head.trimStart().startsWith("#EXTM3U");
}
