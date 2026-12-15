// 앱 화면 파일을 저장해 두고(오프라인용), 멀티스레드 계산을 위해 격리 헤더를 붙임.
const VERSION = 'hanla-v1';
const SHELL = [
  './', './index.html', './app.js', './worker.js', './manifest.webmanifest',
  './icon.svg', './icon-192.png', './icon-512.png',
  './lib/transformers.min.js',
  './lib/ort-wasm-simd-threaded.asyncify.mjs',
  './lib/ort-wasm-simd-threaded.asyncify.wasm',
  './fonts/noto-sans-lao-lao-400-normal.woff2',
  './fonts/noto-sans-lao-lao-700-normal.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (k.startsWith('hanla-') && k !== VERSION) await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

function isolate(res) {
  if (!res || res.status === 0 || res.type === 'opaque') return res;
  const h = new Headers(res.headers);
  h.set('Cross-Origin-Embedder-Policy', 'require-corp');
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Resource-Policy', 'same-origin');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 모델 파일은 번역 라이브러리가 따로 저장함
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const key = req.mode === 'navigate' ? './index.html' : req;
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) return isolate(hit); // 새 버전은 VERSION을 바꾸면 sw.js가 다시 설치되며 받아짐
    try {
      const res = await fetch(req);
      return isolate(res);
    } catch (err) {
      return new Response('offline', { status: 503 });
    }
  })());
});
