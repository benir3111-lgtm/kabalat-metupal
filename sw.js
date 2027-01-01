const CACHE='kabalat-metupal-v35';
const SHELL=['./','index.html','nihul.html','nihul.json','nihul-180.png','nihul-192.png','nihul.svg','protocols.js','mda.js','app.js','drugs.js','metro.js','bayit.js','petza.js','scan-head.js','scan.js','lang.js','siha.js','i18n.js','lang-en.js','lang-ar.js','lang-ru.js','lang-fr.js','lang-am.js','lang-es.js','lang-uk.js','lang-ro.js','lang-yi.js','lang-tl.js','lang-th.js','lang-hi.js','voice.js','cloud.js','manifest.json','icon4.svg','icon4-180.png','icon4-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kabalat-metupal-')&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
    if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}
    return r;
  }).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
/* התראה למנהל כשכונן נכנס */
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
  e.waitUntil(self.registration.showNotification(d.title||'ניהול חובשים',{body:d.body||'',tag:d.tag||undefined,renotify:!!d.tag,icon:'nihul-192.png',lang:'he',dir:'rtl'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>{const c=w.find(x=>x.url.includes('/nihul.html'));return c?c.focus():self.clients.openWindow('nihul.html')}))});
