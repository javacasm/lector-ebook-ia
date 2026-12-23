// Service worker del lector: sin conexión tras la primera visita.
// HTML: red primero (las versiones nuevas llegan al momento), caché de reserva.
// Datos de los libros e iconos: caché primero, refresco en segundo plano.
const CACHE = 'lector-v0.4.1';
const PRECACHE = [
  './lector.html',
  './manifest.webmanifest',
  './Icono%20192.png',
  './Icono%20512.png',
  './datos/catalogo.json',
  './datos/sherlock-holmes.json',
  './datos/jekyll-hyde.json',
  './datos/orgullo-y-prejuicio.json',
  './datos/isla-del-tesoro.json',
  './datos/vuelta-al-mundo.json',
  './datos/cuento-de-navidad.json',
  './datos/dorian-gray.json',
  './datos/bodas-de-sangre.json',
  './datos/metamorfosis.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(PRECACHE.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Solo GET del propio origen: Ollama (localhost/LAN) y enlaces externos, intactos.
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (e.request.mode === 'navigate' || url.pathname.includes('/datos/')) {
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          const copia = r.clone();
          caches.open(CACHE).then((c) => c.put(e.request.mode === 'navigate' ? './lector.html' : e.request, copia));
          return r;
        })
        .catch(() => caches.match(e.request.mode === 'navigate' ? './lector.html' : e.request))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((enCache) => {
      const red = fetch(e.request)
        .then((r) => {
          if (r.ok) {
            const copia = r.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copia));
          }
          return r;
        })
        .catch(() => enCache);
      return enCache || red;
    })
  );
});
