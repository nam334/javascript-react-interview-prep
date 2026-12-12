// fetch(event.request) → forwards the intercepted request to the network and obtains a response.
// It does not intercept the request.

// event.respondWith() → tells the browser which response to return.

const APP_CACHE = "shopease-app-v2";

self.addEventListener("install", (event) => {
  event.waitUntil(
    Promise.all([
      caches.open("shopease-products"),
      caches.open(APP_CACHE),
    ]).then(async () => {
      const response = await fetch("./manifest.json");
      const manifest = await response.json();
      const appFiles = [
        "/",
        `/${manifest["index.html"].file}`,
        ...manifest["index.html"].css.map((file) => `/${file}`),
        "/favicon.svg",
        "/icon.svg",
      ];

      console.log("Files to precache:", appFiles);
      console.log("Vite manifest:", manifest);
      const cache = await caches.open(APP_CACHE);
      await cache.addAll(appFiles);

      console.log("App Shell cached successfully");
    }),
  );
});
self.addEventListener("activate", (event) => {
  const CURRENT_CACHES = [APP_CACHE, "shopease-products"];

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter(
            (cacheName) =>
              cacheName.startsWith("shopease-") &&
              !CURRENT_CACHES.includes(cacheName),
          )
          .map((cacheName) => caches.delete(cacheName)),
      );
    }),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  // if (event.request.mode === "navigate") {
  //   event.respondWith(
  //     caches.open(APP_CACHE).then(async (cache) => {
  //       return (await cache.match("/")) || fetch(event.request);
  //     }),
  //   );
  //   return;
  // }
  if (event.request.mode === "navigate") {
    event.respondWith(caches.open(APP_CACHE).then((cache) => cache.match("/")));
    return;
  }
  const url = new URL(event.request.url);

  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(
      caches.open(APP_CACHE).then(async (cache) => {
        const cachedResponse = await cache.match(url.pathname);

        if (cachedResponse) return cachedResponse;

        return fetch(event.request);
      }),
    );
    return;
  }
  console.log("intercepted request", event.request.url);

  // const url = new URL(event.request.url);
  if (url.pathname !== "/products") return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const responseToCache = response.clone();
          return caches.open("shopease-products").then((cache) => {
            return cache.put(event.request, responseToCache).then(() => {
              return response;
            });
          });
        }

        return response;
      })
      .catch(async () => {
        //offline support
        const cache = await caches.open("shopease-products");
        const cachedResponse = await cache.match(event.request);

        if (cachedResponse) return cachedResponse;

        return new Response("Products unavailable offline", {
          status: 503,
        });
        //  Network request fails.
        // .catch() executes.
        // cache.match() looks for the previously saved products response.
        // If found, it returns that response to React.
      }),
  );
});

// caches.open() opens our existing cache.
// cache.put() stores the request and its response together.
// event.request is the key used to identify the cached response.
// responseToCache is the response we want to save.
