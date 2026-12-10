/** This provider's POST only reads stream configuration; other POSTs must not be replayed. */
export function isSportsConfigurationRequest(url: URL, method: string): boolean {
  return method === "POST" && url.origin === "https://taifood-blog.asia" && url.pathname === "/fetch";
}