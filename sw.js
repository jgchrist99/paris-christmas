const CACHE='paris-4b0151e577';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "img/angelina-2.jpg", "img/angelina.jpg", "img/arc.jpg", "img/atelier.jpg", "img/bouquinistes.jpg", "img/carette-2.jpg", "img/carette.jpg", "img/champdemars.jpg", "img/champs-2.jpg", "img/champs.jpg", "img/chapon-2.jpg", "img/chapon.jpg", "img/eiffelmkt.jpg", "img/flore.jpg", "img/fourseasons.jpg", "img/garnier-2.jpg", "img/garnier.jpg", "img/grandcerf.jpg", "img/grenier-2.jpg", "img/grenier.jpg", "img/guerlain.jpg", "img/hdv-2.jpg", "img/hdv.jpg", "img/junot.jpg", "img/lafayette-2.jpg", "img/lafayette.jpg", "img/longchamp.jpg", "img/louvre-2.jpg", "img/louvre.jpg", "img/luxembourg.jpg", "img/madeleine.jpg", "img/montagut.jpg", "img/montecristo.jpg", "img/montmartre.jpg", "img/moulin.jpg", "img/notredame.jpg", "img/orangerie.jpg", "img/paix-2.jpg", "img/paix.jpg", "img/pandora-2.jpg", "img/pandora.jpg", "img/pantheon.jpg", "img/passages-2.jpg", "img/passages.jpg", "img/pigalle-2.jpg", "img/pigalle.jpg", "img/procope.jpg", "img/rapp.jpg", "img/rosiers.jpg", "img/sacrecoeur.jpg", "img/shakespeare-2.jpg", "img/shakespeare.jpg", "img/stgermain.jpg", "img/stlouis-2.jpg", "img/stlouis.jpg", "img/tertre-2.jpg", "img/tertre.jpg", "img/trocadero.jpg", "img/tuileries.jpg", "img/vedettes.jpg", "img/vendome-2.jpg", "img/vendome.jpg", "img/vivienne-2.jpg", "img/vivienne.jpg", "img/vosges-2.jpg", "img/vosges.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('paris-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return res;}).catch(()=>caches.match('index.html')));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return;}
 if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
  e.respondWith(caches.open('paris-fonts').then(c=>c.match(r).then(m=>{const n=fetch(r).then(res=>{c.put(r,res.clone());return res;}).catch(()=>m);return m||n;})));}
});
