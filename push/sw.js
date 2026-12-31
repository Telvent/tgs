/* 收通知：手機把訊息交給這個檔案，由它跳出來 */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var m = { t: '體管賽通知', b: '這則沒有帶內容' }; try { if (e.data) m = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(m.t, { body: m.b, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'tgs-test', renotify: true }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) { for (var i = 0; i < l.length; i++) if (l[i].url.indexOf(self.registration.scope) === 0) { l[i].postMessage('open'); return l[i].focus(); } return self.clients.openWindow(self.registration.scope + '#open'); }));
});
