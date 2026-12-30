// stránka i knihovna zůstanou v zařízení; stránka se bere nejdřív ze sítě, aby se dostaly opravy
const C='ctecka-1', F=['./','zxing.js','zxing_reader.wasm','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ctecka-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return; const ze=()=>caches.open(C).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true}));
  e.respondWith(r.mode==='navigate'?fetch(r).catch(()=>ze().then(x=>x||Response.error())):ze().then(x=>x||fetch(r))); });
