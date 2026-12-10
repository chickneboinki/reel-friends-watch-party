export type NavigationClient = {
  url: URL;
  locationProxy?: { assign: (url: string) => void; replace: (url: string) => void };
};

export function isSamePlayerDocument(target: string, current: URL): boolean {
  try {
    const next = new URL(target, current);
    return next.origin === current.origin && next.pathname === current.pathname && next.search === current.search;
  } catch { return false; }
}

// CSP prevents top-window escapes, but not ad redirects inside the iframe.
export function containPlayerNavigation(client: NavigationClient): () => void {
  const current = new URL(client.url);
  const own = Object.getOwnPropertyDescriptor(client, "url");
  const descriptor = own ?? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(client), "url");
  if (descriptor?.get && descriptor.set) {
    Object.defineProperty(client, "url", {
      configurable: true,
      get: () => descriptor.get?.call(client),
      set: (value: string | URL) => { if (isSamePlayerDocument(String(value), current)) descriptor.set?.call(client, value); },
    });
  }
  const proxy = client.locationProxy;
  const originals = proxy ? { assign: proxy.assign, replace: proxy.replace } : null;
  if (proxy && originals) {
    for (const method of ["assign", "replace"] as const) {
      proxy[method] = value => { if (isSamePlayerDocument(String(value), current)) originals[method].call(proxy, value); };
    }
  }
  return () => {
    if (descriptor?.get && descriptor.set) {
      if (own) Object.defineProperty(client, "url", own);
      else Reflect.deleteProperty(client, "url");
    }
    if (proxy && originals) { proxy.assign = originals.assign; proxy.replace = originals.replace; }
  };
}