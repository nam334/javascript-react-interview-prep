// fetch(event.request) → forwards the intercepted request to the network and obtains a response.
// It does not intercept the request.

// event.respondWith() → tells the browser which response to return.

const APP_CACHE = "shopease-app-v2";

self.addEventListener("install", (event) => {
  event.waitUntil(
    //  shopease-products – stores product API responses.
    //  APP_CACHE – stores App Shell files.
    // Promise.all() waits until both cache-opening operations finish.
    Promise.all([
      caches.open("shopease-products"),
      caches.open(APP_CACHE),
    ]).then(async () => {
      // We use this manifest because Vite generates filenames during the production build.
      // These filenames may change between builds.
      // We use this manifest because Vite generates filenames during the production build. These filenames may change between builds.
      const response = await fetch("./manifest.json");
      const manifest = await response.json();
      const appFiles = [
        "/",
        `/${manifest["index.html"].file}`,
        ...manifest["index.html"].css.map((file) => `/${file}`),
        "/favicon.svg",
        "/icons.svg",
      ];

      console.log("Files to precache:", appFiles);
      console.log("Vite manifest:", manifest);
      const cache = await caches.open(APP_CACHE);
      await cache.addAll(appFiles);
      // - caches.open() opens our App Shell cache.
      // - cache.addAll() fetches all listed files and stores their responses in Cache Storage.
      // Important: If even one file fails to load, addAll() rejects and the precaching operation fails.
      console.log("App Shell cached successfully");
    }),
  );
});
self.addEventListener("activate", (event) => {
  //   The activate event runs after a new Service Worker has installed and is ready to take control.
  // We use it to delete old caches that are no longer required.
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

// 1. caches.keys() returns the names of all existing caches.
// 2. .filter() selects old caches that are not in our current cache list.
// 3. .map() runs the deletion operation for each selected cache.
// 4. caches.delete() deletes the old cache.
// 5. Promise.all() waits for all deletion operations to finish.

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  //Cache First Strategy
  //Meaning: First check Cache Storage. If the requested file is available, return it.
  // Otherwise, fetch it from the network.
  //   1. The browser makes a navigation request.
  // 2. The Service Worker checks whether the HTML page (/) exists in the App Shell cache.
  // 3. If found, it returns the cached HTML page.
  // 4. The browser uses that HTML to load the application.
  if (event.request.mode === "navigate") {
    event.respondWith(caches.open(APP_CACHE).then((cache) => cache.match("/")));
    return;
  }
  // - new URL() converts the request URL into a URL object.
  // - url.pathname gives us only the path portion of the URL.
  // - startsWith("/assets/") checks whether the requested file is inside the assets folder.
  // - cache.match() searches for the requested file in Cache Storage.
  // - If found, it returns the cached file.
  // - If not found, fetch() requests it from the network.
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
  //Network First strategy
  //Meaning: First try to get the response from the network. If the network request fails,
  //return the previously cached response.
  //We use this strategy for our Products API.
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const responseToCache = response.clone();
          return caches.open("shopease-products").then((cache) => {
            // event.request – the request URL (/products).
            // responseToCache – the API response containing products.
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

        // 1. The user opens ShopEase while online.
        // 2. The Products API returns 20 products.
        // 3. The Service Worker stores the response in Cache Storage.
        // 4. Later, the user loses internet connectivity.
        // 5. React requests /products again.
        // 6. The network request fails.
        // 7. The .catch() block executes.
        // 8. The Service Worker searches for the previously cached products.
        // 9. If found, it returns those products to React.
        // If no cached products are available, it returns a custom response with status 503.

        // This allows ShopEase to display previously loaded products even when the user is offline.
      }),
  );
});

// caches.open() opens our existing cache.
// cache.put() stores the request and its response together.
// event.request is the key used to identify the cached response.
// responseToCache is the response we want to save.
