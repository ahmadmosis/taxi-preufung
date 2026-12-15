// Service worker – offline cache for the app shell (same origin only).
// Bump VERSION whenever any precached file changes; old caches of THIS app are removed on activate.
const VERSION = '2026-12-15-premium1';
const PREFIX = 'cabro-static-';
const CACHE = PREFIX + VERSION;
const LEGACY = ['taxi-v1']; // cache name used before Phase 0
const PRECACHE = [
  './', 'index.html', 'cases.js', 'data.json', 'videos.json', 'manifest.json', 'icon.svg', 'img/founder.jpg',
  'fonts/fonts.css',
  'fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2',
  'fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2',
  'fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2',
  'fonts/plus-jakarta-sans-latin-500-normal.woff2',
  'fonts/plus-jakarta-sans-latin-600-normal.woff2',
  'fonts/plus-jakarta-sans-latin-700-normal.woff2',
  'fonts/plus-jakarta-sans-latin-800-normal.woff2',
  'fonts/plus-jakarta-sans-latin-ext-500-normal.woff2',
  'fonts/plus-jakarta-sans-latin-ext-600-normal.woff2',
  'fonts/plus-jakarta-sans-latin-ext-700-normal.woff2',
  'fonts/plus-jakarta-sans-latin-ext-800-normal.woff2'
];

self.addEventListener('install', e => {
  // cache:'reload' = always fetch fresh files from the server, never from the browser's HTTP cache
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Only delete caches that belong to this app. Other apps on the same
  // origin (e.g. other GitHub Pages sites) keep their caches.
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(k => k !== CACHE && (k.startsWith(PREFIX) || LEGACY.includes(k)))
        .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Never touch other domains (APIs, auth, Supabase, CDNs): the browser handles them directly.
  if (url.origin !== self.location.origin) return;
  // Videos are large and streamed in parts (range requests): never cache them here.
  if (url.pathname.includes('/videos/') || req.headers.has('range')) return;

  // Network first, cache as fallback (offline).
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined))
        .then(hit => hit || Response.error()))
  );
});
