// Service worker – offline cache for the app shell (same origin only).
// Bump VERSION whenever any precached file changes; old caches of THIS app are removed on activate.
const VERSION = '2026-12-12-p0';
const PREFIX = 'cabro-static-';
const CACHE = PREFIX + VERSION;
const LEGACY = ['taxi-v1']; // cache name used before Phase 0
const PRECACHE = [
  './', 'index.html', 'data.json', 'manifest.json', 'icon.svg',
  'fonts/fonts.css',
  'fonts/archivo-latin-500-normal.woff2', 'fonts/archivo-latin-ext-500-normal.woff2',
  'fonts/archivo-latin-700-normal.woff2', 'fonts/archivo-latin-ext-700-normal.woff2',
  'fonts/archivo-latin-800-normal.woff2', 'fonts/archivo-latin-ext-800-normal.woff2',
  'fonts/inter-latin-400-normal.woff2', 'fonts/inter-latin-ext-400-normal.woff2',
  'fonts/inter-latin-600-normal.woff2', 'fonts/inter-latin-ext-600-normal.woff2',
  'fonts/noto-kufi-arabic-arabic-400-normal.woff2', 'fonts/noto-kufi-arabic-latin-400-normal.woff2',
  'fonts/noto-kufi-arabic-latin-ext-400-normal.woff2',
  'fonts/noto-kufi-arabic-arabic-600-normal.woff2', 'fonts/noto-kufi-arabic-latin-600-normal.woff2',
  'fonts/noto-kufi-arabic-latin-ext-600-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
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

  // Network first, cache as fallback (offline).
  e.respondWith(
    fetch(req)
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
