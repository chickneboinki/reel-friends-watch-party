importScripts("/scramjet/controller.sw.js");
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  if (!$scramjetController.shouldRoute(event)) return;
  event.respondWith(Promise.resolve($scramjetController.route(event)).then(response => {
    if (response.status === 0 || event.request.mode !== "navigate") return response;
    const headers = new Headers(response.headers);
    // Browser-enforced restrictions cannot be removed by the embedded page.
    headers.set("Content-Security-Policy", "sandbox allow-scripts allow-same-origin allow-forms allow-presentation");
    headers.set("Cache-Control", "no-store");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }));
});
