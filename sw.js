// сначала сеть, без интернета берём сохранённую копию
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('pixik').then(async cache => {
    try {
      const res = await fetch(e.request);
      cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(e.request)) || Response.error();
    }
  }));
});
