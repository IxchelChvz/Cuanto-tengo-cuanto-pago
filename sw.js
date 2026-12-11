const C = 'cdcp-v1';
const ARCHIVOS = ['./', 'index.html', 'estilos.css', 'app.js', 'manifest.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(ARCHIVOS))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n))))
));
self.addEventListener('fetch', e => e.respondWith(
  caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (e.request.url.startsWith(self.location.origin)) {
      const copia = res.clone(); caches.open(C).then(c => c.put(e.request, copia));
    }
    return res;
  }))
));