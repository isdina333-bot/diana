// Офлайн-режим для «Учёба» и «Жизнь». Версия 202612280047
const V='app-202612280047',DATA='data-1',PRE=["./", "learn/", "life/", "shim.js", "mic.js", "tipfix.js", "rulechat.js", "dragfix.js", "expr.js", "tabmenu.js", "asr/worker.js", "asr/transformers.min.js", "asr/ort-wasm-simd-threaded.jsep.mjs", "files.json", "index.html", "apps/book/index.html", "apps/care/index.html", "apps/clients/index.html", "apps/content/index.html", "apps/course/index.html", "apps/diary/index.html", "apps/en/index.html", "apps/exam/index.html", "apps/facts/index.html", "apps/finance/index.html", "apps/health/index.html", "apps/ko/index.html", "apps/legend/index.html", "apps/partners/index.html", "apps/plan/index.html", "apps/social/index.html", "apps/tr/index.html", "apps/turbo/index.html", "apps/zh/index.html", "learn/icon-180.png", "learn/icon-512.png", "learn/index.html", "learn/manifest.json", "life/icon-180.png", "life/icon-512.png", "life/index.html", "life/manifest.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(PRE.map(p=>c.add(p).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==DATA).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const isData=u=>(u.pathname.includes('/asr/')&&!u.pathname.endsWith('worker.js'))||/\.(json|jpg|jpeg|png|webp|mp3|wav)$/i.test(u.pathname)&&!/(manifest|files)\.json$/.test(u.pathname)&&!/icon-\d+\.png$/.test(u.pathname);
const cdn=u=>/^(www\.gstatic\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(u.hostname);
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin&&isData(u)||cdn(u)&&!u.pathname.includes('/google.firestore')){
    // данные и библиотеки: сначала из кеша
    e.respondWith(caches.open(DATA).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));
    return;
  }
  if(u.origin!==location.origin)return;
  // страницы и скрипты: сначала сеть, без сети — из кеша
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(hit=>hit||caches.match(r,{ignoreSearch:true}))));
});
