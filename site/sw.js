// Praca bez zasięgu: najpierw sieć (dane zawsze świeże), a gdy jej nie ma – ostatnia zapisana kopia.
const C="cmentarz-v1";
const START=["./","groby.json","rodzaje.json","poprawki_kierunku.json","cechy.json","cechy3.json","poprawki_danych.json","orto.jpg","okolica.json","okolica.jpg","manifest.webmanifest",
"https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js","https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(START.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
  // serwer zamówień i wpisów zawsze na żywo
  if(r.method!=="GET"||!(u.origin===location.origin||/(cdnjs\.cloudflare|fonts\.(googleapis|gstatic))\.com$/.test(u.hostname)))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const kopia=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,kopia)))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:r.mode==="navigate"}).then(m=>m||Response.error())))});
