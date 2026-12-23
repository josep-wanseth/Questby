// Keeps a copy of the app so it opens without internet, shows the reminders that arrive by push,
// and opens the app when one is tapped.
const V='questby-1',APP=['./','index.html','style.css','i18n.js','share.js','merge.js','firebase-config.js','cloud.js','buildings.js','extras.js','boot.js','version.json','worlds.js','theme.js','pets.js','skins.js','people.js','avatar.js','bosses.js','weather.js','app.js','manifest.json','icons/icon.svg','icons/icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(APP)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!=V)await caches.delete(k);await self.clients.claim()})()));
// The app's own files come from the internet when there is a connection, so changes arrive at once, and from the copy when there is not.
// Fonts and the Firebase code never change at the same address, so their copy is used first.
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 if(u.origin==location.origin)e.respondWith(fresh(r));
 else if(u.hostname=='fonts.googleapis.com'||u.hostname=='fonts.gstatic.com'||u.hostname=='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'))e.respondWith(kept(r))});
async function fresh(r){const c=await caches.open(V);
 try{const n=await Promise.race([fetch(r),new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),6000))]);if(n.ok)c.put(r,n.clone());return n}
 catch{return await c.match(r,{ignoreSearch:true})||(r.mode=='navigate'&&await c.match('./'))||Response.error()}}
async function kept(r){const c=await caches.open(V),m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.ok||n.type=='opaque')c.put(r,n.clone());return n}
self.addEventListener('push',e=>{let d={};try{const j=e.data.json();d=j.data||j.notification||j}catch{}
 e.waitUntil(self.registration.showNotification(d.title||'Questby',{body:d.body||'',tag:d.tag||undefined,data:{go:d.go||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const go=e.notification.data?.go;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(!l.length)return clients.openWindow(go?'./?go='+go:'./');if(go)l[0].postMessage('go:'+go);return l[0].focus()}))});
