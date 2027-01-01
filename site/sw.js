// Notification display only; no network interception or false background delivery.
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>{const existing=w.find(c=>c.url.startsWith(self.registration.scope));return existing?existing.focus():clients.openWindow(self.registration.scope)}))});
