self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data?.json() || {};
  } catch {}
  event.waitUntil(
    self.registration.showNotification(data.title || "Time for RecallCode", {
      body: data.body || "Practice a few interview ideas today.",
      icon: "./icon-192.png",
      tag: data.tag || "recallcode-daily",
      data: { url: self.registration.scope },
      renotify: false,
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const url = new URL("#/review", self.registration.scope).href;
    const tabs = await self.clients.matchAll({type: "window", includeUncontrolled: true});
    // Preserve unsaved editor work in other tabs.
    const review = tabs.find(tab => tab.url === url);
    return review ? review.focus() : self.clients.openWindow(url);
  })());
});

// The production build injects a versioned list of public assets only.
const shell = self.RECALL_SHELL;
if (shell) {
  const paths = new Set(shell.paths);
  self.addEventListener("install", event => {
    event.waitUntil(caches.open(shell.name).then(cache => cache.addAll(shell.paths)));
  });
  self.addEventListener("activate", event => {
    event.waitUntil((async () => {
      for (const key of await caches.keys())
        if (key.startsWith("recall-shell-") && key !== shell.name) await caches.delete(key);
      await self.clients.claim();
    })());
  });
  self.addEventListener("fetch", event => {
    const req = event.request;
    const url = new URL(req.url);
    if (req.method !== "GET" || url.origin !== self.location.origin ||
        url.search || !paths.has(url.pathname) || req.headers.has("authorization")) return;
    event.respondWith(fetch(req).catch(async () => {
      const cache = await caches.open(shell.name);
      return (await cache.match(url.pathname)) || Response.error();
    }));
  });
}
