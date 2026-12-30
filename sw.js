/* İnternet yokken de ada açılsın: önce ağdan yeni sürüm, olmazsa telefondaki kopya */
const K='ada-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;/* yalnız bu sayfa; problem/ gibi alt adresler kendi yolundan gider */const kok=new URL('./',self.location).pathname,yol=new URL(e.request.url).pathname;if(yol!==kok&&yol!==kok+'index.html')return;e.respondWith((async()=>{const c=await caches.open(K),y=await c.match('./');const ag=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});if(!y)return ag;ag.catch(()=>{});return Promise.race([ag.catch(()=>y),new Promise(r=>setTimeout(()=>r(y),4000))])})())});
