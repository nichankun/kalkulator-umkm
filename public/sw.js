const CACHE_NAME = "kalkulator-umkm";
const CORE_ASSETS = [
  "/",
  "/manifest.webmanifest",
  "/favicon.ico",
  "/apple-touch-icon.png",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "/icons/icon-maskable.png",
];

// 🧠 Utility: fetch dengan timeout (buat koneksi lambat)
async function fetchWithTimeout(request, timeout = 8000) {
  return Promise.race([
    fetch(request),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), timeout)
    ),
  ]);
}

// ⚙️ Install
self.addEventListener("install", (event) => {
  console.log("📥 Service Worker installing…");
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      for (const asset of CORE_ASSETS) {
        try {
          const response = await fetch(asset);
          if (response.ok) {
            await cache.put(asset, response);
            console.log(`✅ Cached: ${asset}`);
          } else {
            console.warn(`⚠️ Skip ${asset}: ${response.status}`);
          }
        } catch (err) {
          console.warn(`⚠️ Gagal cache ${asset}:`, err);
        }
      }
    })().then(() => self.skipWaiting())
  );
});


// ⚙️ Activate – hapus cache lama
self.addEventListener("activate", (event) => {
  console.log("♻️ Activating new SW version…");
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

// ⚙️ Fetch – Stale-While-Revalidate + Fallback Offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const requestURL = new URL(event.request.url);

  // Lewatkan request eksternal (font, analytics, dsb.)
  if (requestURL.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);

      const networkFetch = fetchWithTimeout(event.request).then((res) => {
        // Hanya cache response OK dari origin sendiri
        if (res && res.status === 200 && res.type === "basic") {
          cache.put(event.request, res.clone());
        }
        return res;
      });

      // Gunakan cache dulu, update di background
      return cached || networkFetch.catch(() => cached || caches.match("/"));
    })
  );
});

// 🧹 Optional: clear old clients saat update
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
