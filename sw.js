self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
// Private account data, books and audio are never cached by this service worker.
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sesli Kütüphanem</title><body style="font:18px system-ui;color:#3d254d;background:#f5f1f9;padding:32px"><h1>İnternet bağlantısı gerekli</h1><p>Bağlantını kontrol ettikten sonra sayfayı yenile.</p></body></html>',
    {status:503, headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
