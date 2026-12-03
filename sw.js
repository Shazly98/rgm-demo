/* Service worker v3: الصفحة الرئيسية دايمًا من الشبكة أول (آخر نسخة)، وإذا ما فيه نت يفتح آخر نسخة محفوظة */
const C='rg-app-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/manifest.webmanifest','/icon-192.png','/icon-512.png']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const same=u.origin===self.location.origin;const cdn=/(gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname);
  if(!same&&!cdn)return;
  if(same&&(r.mode==='navigate'||u.pathname==='/'||u.pathname.endsWith('.html'))){
    e.respondWith((async()=>{const c=await caches.open(C);
      try{const res=await fetch(r,{cache:'no-store'});if(res&&res.ok)c.put('/',res.clone());return res}
      catch(_){const hit=await c.match('/');return hit||Response.error()}})());return}
  if(same&&u.pathname==='/sw.js')return;
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&res.status===200){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}))});
