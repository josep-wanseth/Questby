// Shows the reminders that arrive by push while the app is closed, and opens the app when one is tapped.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{const j=e.data.json();d=j.data||j.notification||j}catch{}
 e.waitUntil(self.registration.showNotification(d.title||'SideQuest',{body:d.body||'',tag:d.tag||undefined}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
