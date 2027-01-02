// Ciné à deux : reçoit les notifications, appli fermée comprise. Ne met rien en cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json(); } catch {}
  const o = { body: d.texte || 'Un film a été ajouté à votre liste.', icon: 'app-192.png', badge: 'badge.png', tag: d.tag, lang: 'fr' };
  if (/^\/[\w-]+\.(jpg|png)$/.test(d.image || '')) o.image = 'https://image.tmdb.org/t/p/w780' + d.image;
  e.waitUntil(self.registration.showNotification(d.titre || 'Ciné à deux', o));
});
// Toucher la notification ouvre la liste « À voir ».
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const l = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const c = l.find((x) => x.url.startsWith(self.registration.scope));
    if (!c) return self.clients.openWindow('./#voir');
    c.postMessage('voir');
    return c.focus();
  })());
});
