// fetch(event.request) → forwards the intercepted request to the network and obtains a response.
// It does not intercept the request.

// event.respondWith() → tells the browser which response to return.

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("shopease-products").then((cache) => {
      console.log("Cache opened:", cache);
    }),
  );
});
self.addEventListener("activate", (event) => {
  console.log("Service worker activated");
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  console.log("intercepted request", event.request.url);

  const url = new URL(event.request.url);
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
