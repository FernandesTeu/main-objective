// A página busca a versão nova quando há internet e usa a guardada quando não há.
// Ao trocar ícones ou fonte, mude VERSAO.
const VERSAO='minha-casa-2027-v1';
const ARQ=['./','manifest.webmanifest','outfit.woff2','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('minha-casa-2027-')&&n!==VERSAO).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const rede=async r=>{const p=await fetch(r,{cache:'no-cache'});if(!p.ok)throw 0;const c=await caches.open(VERSAO);await c.put('./',p.clone());return p};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const g=await caches.match('./',{cacheName:VERSAO}),n=rede(r);n.catch(()=>{});
  if(!g)return n;return Promise.race([n,new Promise((_,f)=>setTimeout(f,2500))]).catch(()=>g)})());return}
 e.respondWith(caches.match(r,{cacheName:VERSAO}).then(g=>g||fetch(r)))});
