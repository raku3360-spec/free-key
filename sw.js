const CACHE='freekeys-v40';
const ASSETS=['./','index.html','manifest.json','icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(ASSETS.map(a=>c.add(a)))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('freekeys-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||u.pathname.includes('/samples/'))return;   // 音源サンプルはページ側のCache Storageで管理
  const net=()=>fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res});
  const html=e.request.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/');
  const fallback=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'));
  // HTMLはネットワーク優先(最大4秒)→失敗時キャッシュ: 更新が確実に反映される。その他はキャッシュ優先
  e.respondWith(html
    ?Promise.race([net(),new Promise((_,rj)=>setTimeout(rj,4000))]).catch(fallback)
    :caches.match(e.request).then(r=>r||net().catch(()=>caches.match('index.html'))));
});
