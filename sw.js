// Qatra service worker: shows notifications about blood requests
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title || 'قطرة', {
    body: d.body || '', icon: '/apple-touch-icon.png', badge: '/favicon.png',
    dir: 'auto', tag: 'qatra-request', renotify: true, data: { url: d.url || '/' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/';
  // a link outside Qatra (admin alert to Supabase) opens in a new tab
  if (new URL(url, self.location.origin).origin !== self.location.origin) { e.waitUntil(clients.openWindow(url)); return; }
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) { c.navigate(url); return c.focus(); }
    return clients.openWindow(url);
  }));
});
