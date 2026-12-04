const V='ipro-6faf156f';
const CORE=['./','./index.html','./manifest.webmanifest'];
const CDN=['https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css','https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css','https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/fonts/bootstrap-icons.woff2?dd67030699838ea613ee6dbda90effa6','https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js','https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;800&display=swap'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);await Promise.all(CORE.map(u=>c.add(u).catch(()=>{})));await Promise.all(CDN.map(async u=>{try{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}catch(x){}}));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k.startsWith('ipro-')){/* keep fonts from old cache */const o=await caches.open(k),n=await caches.open(V);for(const r of await o.keys()){if(!(await n.match(r)))try{const x=await o.match(r);if(x)await n.put(r,x)}catch(e){}}await caches.delete(k)}await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(!/^https?:$/.test(u.protocol))return;
e.respondWith((async()=>{const c=await caches.open(V);const hit=await c.match(r,{ignoreSearch:false})||(r.mode==='navigate'?await c.match('./index.html'):null);
const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone()).catch(()=>{});return res}).catch(()=>null);
if(hit){e.waitUntil(net);return hit}
const res=await net;if(res)return res;if(r.mode==='navigate'){const i=await c.match('./index.html');if(i)return i}return new Response('',{status:504,statusText:'offline'})})())});
