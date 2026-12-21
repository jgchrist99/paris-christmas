const CACHE='paris-460ff2a653';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "badge.png", "img/angelina-2.jpg", "img/angelina.jpg", "img/arc.jpg", "img/atelier.jpg", "img/bouquinistes.jpg", "img/carette-2.jpg", "img/carette.jpg", "img/champdemars.jpg", "img/champs-2.jpg", "img/champs.jpg", "img/chapon-2.jpg", "img/chapon.jpg", "img/eiffelmkt.jpg", "img/flore.jpg", "img/fourseasons.jpg", "img/garnier-2.jpg", "img/garnier.jpg", "img/grandcerf.jpg", "img/grenier-2.jpg", "img/grenier.jpg", "img/guerlain.jpg", "img/hdv-2.jpg", "img/hdv.jpg", "img/junot.jpg", "img/lafayette-2.jpg", "img/lafayette.jpg", "img/longchamp.jpg", "img/louvre-2.jpg", "img/louvre.jpg", "img/luxembourg.jpg", "img/lv-apollo-t.jpg", "img/lv-apollo.jpg", "img/lv-cana-t.jpg", "img/lv-cana.jpg", "img/lv-coronation.jpg", "img/lv-darius-t.jpg", "img/lv-darius.jpg", "img/lv-entry-t.jpg", "img/lv-exit-t.jpg", "img/lv-liberty-t.jpg", "img/lv-liberty.jpg", "img/lv-moat-t.jpg", "img/lv-moat.jpg", "img/lv-mona-t.jpg", "img/lv-mona.jpg", "img/lv-poussin-t.jpg", "img/lv-poussin.jpg", "img/lv-raft.jpg", "img/lv-venus-t.jpg", "img/lv-venus.jpg", "img/lv-victory-2.jpg", "img/lv-victory-t.jpg", "img/lv-victory.jpg", "img/madeleine.jpg", "img/montagut.jpg", "img/montecristo.jpg", "img/montmartre.jpg", "img/moulin.jpg", "img/notredame.jpg", "img/orangerie.jpg", "img/paix-2.jpg", "img/paix.jpg", "img/pandora-2.jpg", "img/pandora.jpg", "img/pantheon.jpg", "img/passages-2.jpg", "img/passages.jpg", "img/pigalle-2.jpg", "img/pigalle.jpg", "img/procope.jpg", "img/rapp.jpg", "img/rosiers.jpg", "img/sacrecoeur.jpg", "img/shakespeare-2.jpg", "img/shakespeare.jpg", "img/stgermain.jpg", "img/stlouis-2.jpg", "img/stlouis.jpg", "img/tertre-2.jpg", "img/tertre.jpg", "img/trocadero.jpg", "img/tuileries.jpg", "img/vedettes.jpg", "img/vendome-2.jpg", "img/vendome.jpg", "img/vivienne-2.jpg", "img/vivienne.jpg", "img/vosges-2.jpg", "img/vosges.jpg"];
// photos shown straight from the places' own websites: saved on the phone (not in this site) so they work offline too
const EXT=["https://bouillonlesite.com/wp-content/uploads/bouillon-site/img/pigalle-salle.webp", "https://cafedeflore.fr/wp-content/uploads/2022/07/cdf_hero1.jpeg", "https://cdn.paris.fr/qfapv4/2025/12/12/huge-c38986d4a6606cb51069df6b3decc0e6.jpg", "https://chapon.com/cdn/shop/files/coffret-sur-mesure-bonbons-chapon.jpg?v=1794240916&width=1200", "https://paris-carette.fr/wp-content/uploads/2019/01/x190XX1280_DEV_TROCA.jpg", "https://res.cloudinary.com/opera-national-de-paris/image/upload/w_1400,q_auto/v1796654081/user_photos/tgh3n21x4pwtbp69pafa.jpg", "https://www.cafedelapaix.fr/assets/uploads/2021/06/cafe-de-la-paix-jerome-galland-2-960x640.jpg", "https://www.marinmontagut.com/cdn/shop/files/Boutique_Marin_Montagut_RomainRicard-106_compressed.jpg?v=1760086643&width=1160", "https://www.marinmontagut.com/cdn/shop/files/Boutique_Marin_Montagut_RomainRicard-3_compressed.jpg?v=1760086702&width=1160", "https://www.pariszigzag.fr/wp-content/uploads/2025/03/atelier-entrecote-volaille.webp", "https://www.pariszigzag.fr/wp-content/uploads/2025/03/latelier-entrecote-et-volaille.webp", "https://www.procope.com/i/le-procope/2/5/0/6/8/2/1/5/1/3/7/1/9/1708530594_167/15c0315c9b8ec0f39676a0670cee6a61.small_original.jpg", "https://www.vedettesdupontneuf.com/images/bandeaux/2100w/fond_privatisation_bateaux.jpg", "https://www.vedettesdupontneuf.com/images/vedettes-du-pont-neuf.webp"].map(u=>new URL(u).href),EXS=new Set(EXT),XC='paris-ext',KEEP=[CACHE,XC,'paris-fonts'];
const saveExt=()=>caches.open(XC).then(c=>Promise.all(EXT.map(u=>c.match(u,{ignoreVary:true}).then(m=>m||fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r))).catch(()=>{}))));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(saveExt).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('paris-')&&!KEEP.includes(k)).map(k=>caches.delete(k)))).then(()=>caches.open(XC)).then(c=>c.keys().then(rs=>Promise.all(rs.filter(r=>!EXS.has(r.url)).map(r=>c.delete(r))))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return res;}).catch(()=>caches.match('index.html')));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return;}
 if(EXS.has(r.url)){e.respondWith(caches.open(XC).then(c=>c.match(r.url,{ignoreVary:true}).then(m=>m||fetch(r).then(res=>{c.put(r.url,res.clone());return res;}))));return;}
 if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
  e.respondWith(caches.open('paris-fonts').then(c=>c.match(r).then(m=>{const n=fetch(r).then(res=>{c.put(r,res.clone());return res;}).catch(()=>m);return m||n;})));}
});
// ---- the 21:00 notification: pushes carry no data, so the text comes from the date (and a 'welcome' flag right after signing up)
const REV=[['23','2026-12-22T20:00:00Z','🎄 Paris at Christmas: ξεκινάμε','Άνοιξαν το cheat sheet και η Τετάρτη 23/12: Προσγείωση στην Πόλη του Φωτός','./#wed'],
['24','2026-12-23T20:00:00Z','🎄 Άνοιξε η αυριανή μέρα','Πέμπτη 24/12 · Παραμονή Χριστουγέννων: η ευθεία των βασιλιάδων','./#thu'],
['lv','2026-12-24T07:00:00Z','🏛️ Καλημέρα από τον Λούβρο','Οι ιστορίες για κάθε έργο άνοιξαν, στην καρτέλα «Λούβρος».','./#louvre'],
['25','2026-12-24T20:00:00Z','🎄 Άνοιξε η αυριανή μέρα','Παρασκευή 25/12 · Joyeux Noël!','./#fri'],
['26','2026-12-25T20:00:00Z','🎄 Άνοιξε η αυριανή μέρα','Σάββατο 26/12 · Ζωγράφοι, σοκολάτα, βιβλία και Σηκουάνας','./#sat'],
['27','2026-12-26T20:00:00Z','✈️ Άνοιξε η τελευταία μέρα','Κυριακή 27/12 · Au revoir, Παρίσι. Μαζί και το τελευταίο δώρο.','./#sun']];
self.addEventListener('push',e=>{e.waitUntil((async()=>{
 let t='Paris at Christmas 🔔',b='Οι ειδοποιήσεις λειτουργούν. Κάθε βράδυ στις 21:00 ώρα Παρισιού (22:00 Ελλάδας) θα ανοίγει εδώ η επόμενη μέρα.',u='./',tag='paris-info',welcome=false;
 try{const c=await caches.open('noel-flags'),m=await c.match('welcome');if(m){const ts=+(await m.text());await c.delete('welcome');welcome=Date.now()-ts<15*60e3;}}catch(_){}
 if(!welcome){const now=Date.now();let hit=null;for(const r of REV){const s=Date.parse(r[1]);if(now>=s&&now-s<20*3600e3)hit=r;}
  if(hit){t=hit[2];b=hit[3];u=hit[4];tag='paris-'+hit[0];}}
 await self.registration.showNotification(t,{body:b,icon:'icon-192.png',badge:'badge.png',tag,lang:'el',data:{u}});
})());});
self.addEventListener('notificationclick',e=>{e.notification.close();
 const u=new URL((e.notification.data&&e.notification.data.u)||'./',self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  const c=cs.find(c=>c.url.startsWith(self.registration.scope));
  if(c)return c.focus().then(w=>(w||c).navigate?(w||c).navigate(u):null).catch(()=>{});
  return self.clients.openWindow(u);}));});
