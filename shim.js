/* Облако для приложений Дианы: Firebase + офлайн. Подменяет claude.use(), чтобы старые приложения работали без переделки. */
(function(){
var CFG={apiKey:"AIzaSyCx6WfAOnPuskrUJaZlAxVLuGRj6HeCOoU",authDomain:"finansy-fd9f3.firebaseapp.com",projectId:"finansy-fd9f3",storageBucket:"finansy-fd9f3.firebasestorage.app",messagingSenderId:"1040569130830",appId:"1:1040569130830:web:dec48403e06acec62ec81f"};
var BASE="https://www.gstatic.com/firebasejs/11.0.2/";
var me=document.currentScript,APP=(me&&me.dataset.app)||"misc";

function boot(){
  var st={user:undefined,subs:[]};
  var ready=Promise.all([import(BASE+"firebase-app.js"),import(BASE+"firebase-auth.js"),import(BASE+"firebase-firestore.js")]).then(function(m){
    var app=m[0].initializeApp(CFG),A=m[1],F=m[2],auth=A.getAuth(app);
    var db=F.initializeFirestore(app,{ignoreUndefinedProperties:true,localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})});
    return new Promise(function(res){
      var first=true;
      A.onAuthStateChanged(auth,function(u){
        st.user=u||null;
        st.subs.forEach(function(f){try{f(st.user)}catch(e){}});
        if(first){first=false;res({A:A,F:F,auth:auth,db:db,P:function(o){return JSON.parse(JSON.stringify(o))}})}
      });
    });
  }).catch(function(e){console.warn("firebase offline",e);return null});
  return {ready:ready,st:st,
    user:function(){return ready.then(function(x){return x?st.user:null})},
    onUser:function(f){st.subs.push(f)}};
}

var FBX=null;
try{if(window.parent!==window&&window.parent.FBX)FBX=window.parent.FBX}catch(e){}
if(!FBX&&window.FBX)FBX=window.FBX;
if(!FBX)FBX=boot();
window.FBX=FBX;

function mkdb(x,uid,app){
  var F=x.F,db=x.db,root=["users",uid,"apps",app];
  /* объекты создаём в окне, где живёт Firebase (вкладки-iframe иначе отклоняются) */
  var P=x.P||function(o){return o};
  var seg=function(p){return String(p).split("/").filter(Boolean)};
  var enc=function(o){var r={_j:JSON.stringify(o===undefined?null:o)};if(o&&typeof o==="object")for(var k in o){var v=o[k];if(k!=="_j"&&(v===null||(typeof v==="string"&&v.length<1500)||typeof v==="boolean"||(typeof v==="number"&&isFinite(v))))r[k]=v}return r};
  var dec=function(s){var d=s.data();if(!d)return undefined;if(typeof d._j==="string"){try{return JSON.parse(d._j)}catch(e){}}var r={};for(var k in d)if(k!=="_j")r[k]=d[k];return r};
  var dsnap=function(s){var ex=s.exists();return{id:s.id,exists:ex,metadata:s.metadata,data:function(){return ex?dec(s):undefined},ref:{id:s.id}}};
  var qsnap=function(s){var docs=s.docs.map(dsnap);return{docs:docs,size:docs.length,empty:!docs.length,metadata:s.metadata,forEach:function(f){docs.forEach(f)}}};
  var dref=function(p){return F.doc.apply(null,[db].concat(root,seg(p)))};
  var cref=function(p){return F.collection.apply(null,[db].concat(root,seg(p)))};
  var fire=function(pr){pr.catch(function(e){console.warn("save",e)});return Promise.resolve()};
  function getDoc(r){return F.getDoc(r).catch(function(){return F.getDocFromCache(r)})}
  function snapPrev(r,nx,p0){if(NOUNDO[app])return;var path=seg(r.path).slice(4).join("/");try{nx=nx===undefined?undefined:JSON.parse(JSON.stringify(nx))}catch(e){}
    F.getDocFromCache(r).then(function(s){var ex=s.exists();urec(app,path,ex?dec(s):null,ex,nx)},function(){if(nx!==undefined)urec(app,path,null,false,nx)})}
  function D(p){
    return{id:seg(p).pop(),path:p,
      get:function(){return getDoc(dref(p)).then(dsnap)},
      set:function(o,opt){if(opt&&opt.merge)return this.update(o);var r=dref(p);snapPrev(r,o);return fire(F.setDoc(r,P(enc(o))))},
      update:function(o){var r=dref(p);return getDoc(r).then(function(s){var ex=s.exists(),cur=ex?dec(s)||{}:{};var nx=Object.assign({},cur,o);urec(app,p,ex?cur:null,ex,nx);return fire(F.setDoc(r,P(enc(nx))))})},
      delete:function(){var r=dref(p);snapPrev(r,undefined);return fire(F.deleteDoc(r))},
      onSnapshot:function(cb,err){return F.onSnapshot(dref(p),function(s){cb(dsnap(s))},err||function(){})},
      collection:function(c){return Q(p+"/"+c,[])}};
  }
  function Q(p,cons){
    var mk=function(){return cons.length?F.query.apply(null,[cref(p)].concat(cons)):cref(p)};
    return{id:seg(p).pop(),path:p,
      doc:function(id){return D(p+"/"+(id||F.doc(cref(p)).id))},
      add:function(o){var r=F.doc(cref(p));if(!NOUNDO[app])urec(app,seg(r.path).slice(4).join("/"),null,false,o);fire(F.setDoc(r,P(enc(o))));return Promise.resolve({id:r.id})},
      where:function(f,op,v){return Q(p,cons.concat(F.where(f,op,v)))},
      orderBy:function(f,dir){return Q(p,cons.concat(F.orderBy(f,dir||"asc")))},
      limit:function(n){return Q(p,cons.concat(F.limit(n)))},
      get:function(){var q=mk();return F.getDocs(q).catch(function(){return F.getDocsFromCache(q)}).then(qsnap)},
      onSnapshot:function(cb,err){return F.onSnapshot(mk(),function(s){cb(qsnap(s))},err||function(){})}};
  }
  return{doc:D,collection:function(p){return Q(p,[])}};
}


/* ---------- Отмена и история изменений (для всех приложений, кроме учёбы) ---------- */
var NOUNDO={hub:1,en:1,tr:1,zh:1,ko:1,exam:1,turbo:1,book:1,course:1,facts:1,_cfg:1,misc:1};
var lastUser=0;["pointerdown","keydown","input","change"].forEach(function(t){document.addEventListener(t,function(e){if(e.isTrusted!==false)lastUser=Date.now()},true)});
function UH(){try{return JSON.parse(localStorage.getItem("undo-hist")||"[]")}catch(e){return[]}}
function UHset(a){a=a.slice(-80);try{localStorage.setItem("undo-hist",JSON.stringify(a))}catch(e){try{localStorage.setItem("undo-hist",JSON.stringify(a.slice(-15)))}catch(e2){}}}
function ulab(o){if(!o||typeof o!=="object")return o==null?"":String(o).slice(0,70);var k=["name","title","t","text","q","goal","note","txt","body","d","date"];for(var i=0;i<k.length;i++){var v=o[k[i]];if(typeof v==="string"&&v.trim())return v.trim().slice(0,70)}return ""}
var burst={t:0,ids:[]};
function urec(app,path,prev,ex,next){
  if(NOUNDO[app])return;
  try{if(ex&&JSON.stringify(prev)===JSON.stringify(next))return}catch(e){}
  var a=UH(),now=Date.now(),L=a[a.length-1],id;
  if(L&&L.app===app&&L.path===path&&now-L.t<8000){L.t=now;L.del=next===undefined;L.lab=ulab(next)||L.lab;id=L.id}
  else{id=now.toString(36)+Math.random().toString(36).slice(2,6);a.push({id:id,app:app,path:path,prev:ex?prev:null,ex:!!ex,del:next===undefined,lab:ulab(next)||ulab(prev),t:now})}
  UHset(a);
  if(now-lastUser<5000){if(now-burst.t>8000)burst.ids=[];burst.t=now;if(burst.ids.indexOf(id)<0)burst.ids.push(id);utoast()}
}
function urestore(e){return FBX.ready.then(function(x){if(!x)throw 0;return FBX.user().then(function(u){if(!u)throw 0;var d=mkdb(x,u.uid,e.app).doc(e.path);return e.ex?d.set(e.prev):d.delete()})})}
function utoast(){var t=document.getElementById("undoT");
  if(!t){t=document.createElement("div");t.id="undoT";t.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:2147483000;background:#14213d;color:#fff;border-radius:14px;padding:8px 8px 8px 14px;font:600 14px/1.3 -apple-system,system-ui,sans-serif;display:flex;align-items:center;gap:10px;box-shadow:0 8px 24px rgba(0,0,0,.3);max-width:92vw";
    t.innerHTML='<span>Сохранено</span><button type="button" style="border:0;border-radius:10px;background:#ffd36a;color:#14213d;font:700 14px system-ui,sans-serif;padding:7px 12px">↶ Отменить</button>';
    t.querySelector("button").onclick=function(){var ids=burst.ids.slice();burst.ids=[];var a=UH(),es=a.filter(function(e){return ids.indexOf(e.id)>=0}).reverse();t.remove();
      Promise.all(es.map(urestore)).then(function(){var a2=UH().filter(function(e){return ids.indexOf(e.id)<0});UHset(a2);setTimeout(function(){location.reload()},350)}).catch(function(){alert("Не получилось отменить — открой ⚙ Настройки → История изменений")})};
    document.body.appendChild(t)}
  clearTimeout(t._h);t._h=setTimeout(function(){t.remove()},7000)}
window.__undo={list:UH,save:UHset,restore:urestore};

var dbP=null;
/* ИИ-учитель: ключ хранится в облаке аккаунта (users/<uid>/apps/_cfg/ai/key), виден только владельцу.
   Ключ Google AI Studio (AIza…) → Gemini, ключ Anthropic (sk-ant-…) → Claude. */
var aiKeyP=null;
function aiKey(){if(aiKeyP)return aiKeyP;
  var loc="";try{loc=localStorage.getItem("ai-k")||""}catch(e){}
  aiKeyP=FBX.ready.then(function(x){if(!x)return "";return FBX.user().then(function(u){if(!u)return "";return mkdb(x,u.uid,"_cfg").doc("ai/key").get().then(function(s){var d=s.data();return (d&&d.k)||""})})}).catch(function(){return ""})
    .then(function(k){try{if(k)localStorage.setItem("ai-k",k)}catch(e){}return k||loc});
  aiKeyP.then(function(k){if(!k)aiKeyP=null});return aiKeyP}
function parseJ(t){t=String(t||"").replace(/```(?:json)?/gi,"").trim();var a=t.search(/[\[{]/),b=Math.max(t.lastIndexOf("}"),t.lastIndexOf("]"));if(a<0||b<a)throw{code:"err"};return JSON.parse(t.slice(a,b+1))}
/* память ответов: одинаковый вопрос — мгновенный ответ, даже без интернета */
function aiHash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return "h"+(h>>>0).toString(36)+s.length}
function aiCache(k,v){try{var m=JSON.parse(localStorage.getItem("ai-cache")||"{}");if(v===undefined)return m[k]&&m[k].v;m[k]={v:v,t:Date.now()};var ks=Object.keys(m);if(ks.length>300){ks.sort(function(a,b){return m[a].t-m[b].t});ks.slice(0,ks.length-300).forEach(function(x){delete m[x]})}localStorage.setItem("ai-cache",JSON.stringify(m))}catch(e){}}
/* плашка состояния: «нет интернета», «Google занят — пробую ещё» */
function aiNote(t){var d=document.getElementById("aiNote");if(!t){if(d)d.remove();return}
  if(!d){d=document.createElement("div");d.id="aiNote";d.style.cssText="position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:99;background:#1239d8;color:#fff;font:600 13.5px/1.35 system-ui,-apple-system,sans-serif;padding:9px 14px;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.2);max-width:92vw;text-align:center";(document.body||document.documentElement).appendChild(d)}d.textContent=t}
function aiSleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function aiOnline(){if(navigator.onLine)return Promise.resolve();aiNote("Нет интернета. Ответ сохранён — проверю сам, как только интернет появится");
  return new Promise(function(r){function f(){if(navigator.onLine){window.removeEventListener("online",f);clearInterval(iv);r()}}window.addEventListener("online",f);var iv=setInterval(f,4000)})}
function aiJSON(prompt,opts){var p=prompt+"\n\nОтвет — только JSON, без пояснений и без ```.";var ck=aiHash(p),hit=aiCache(ck);
  if(hit!==undefined)return Promise.resolve(hit);
  return aiKey().then(function(k){if(!k)throw{code:"nokey"};
  var ant=/^sk-ant-/.test(k),models=ant?["claude-haiku-5-5"]:(opts&&opts.smart?["gemini-flash-latest","gemini-flash-lite-latest"]:["gemini-flash-lite-latest","gemini-flash-latest"]),noThink={},t0=Date.now(),round=0,last=0;
  function call(m){
    if(ant)return fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":k,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
      body:JSON.stringify({model:m,max_tokens:1500,temperature:.3,messages:[{role:"user",content:p}]})}).then(function(r){last=r.status;if(!r.ok)throw{st:r.status};return r.json()})
      .then(function(j){return parseJ((j.content||[]).map(function(c){return c.text||""}).join(""))});
    var gc={responseMimeType:"application/json",temperature:.3};if(!noThink[m])gc.thinkingConfig={thinkingLevel:"low"};
    var ac=typeof AbortController!=="undefined"?new AbortController():null,tm=ac&&setTimeout(function(){ac.abort()},/lite/.test(m)?25000:(opts&&opts.smart?90000:35000));
    return fetch("https://generativelanguage.googleapis.com/v1beta/models/"+m+":generateContent?key="+encodeURIComponent(k),{method:"POST",headers:{"content-type":"application/json"},signal:ac?ac.signal:undefined,
      body:JSON.stringify({contents:[{role:"user",parts:[{text:p}]}],generationConfig:gc})})
      .then(function(r){clearTimeout(tm);last=r.status;if(r.status===400&&!noThink[m])return r.text().then(function(t){if(/api.?key/i.test(t))throw{st:400,key:1};noThink[m]=1;return call(m).then(function(v){return {__done:v}})});if(!r.ok)throw{st:r.status};return r.json()},function(e){clearTimeout(tm);last=last||408;throw{st:408}})
      .then(function(j){if(j&&j.__done)return j.__done;return parseJ(((j.candidates&&j.candidates[0]||{}).content||{parts:[]}).parts.map(function(x){return x.text||""}).join(""))});}
  function tryModels(i){if(i>=models.length)return Promise.reject({st:last});
    return call(models[i]).catch(function(e){if(e&&(e.key||e.st===401||e.st===403))throw{code:"badkey",st:e.st};if(e&&e.st===404&&models.length>1){models.splice(i,1);return tryModels(i)}return aiSleep(400).then(function(){return tryModels(i+1)})})}
  function attempt(){return aiOnline().then(function(){return tryModels(0)}).then(function(r){aiNote("");aiCache(ck,r);return r},function(e){
      if(e&&e.code==="badkey"){aiNote("");throw{code:"err",status:e.st}}
      round++;var off=!navigator.onLine;
      if(!off&&Date.now()-t0>180000){aiNote("");throw last===429?{code:"rate_limited"}:{code:"err",status:last}}
      var w=Math.min(2000*round,15000);
      aiNote(off?"Нет интернета. Проверю сам, как только он появится":(last===429?"Лимит Google на минуту — жду и пробую снова…":"Google сейчас перегружен — пробую ещё раз ("+(round+1)+")…"));
      return aiSleep(w).then(attempt)})}
  return attempt()})}
window.__AI={json:aiJSON,key:aiKey,reset:function(){aiKeyP=null}};
window.claude={use:function(name){
  if(name==="dictation")return Promise.resolve(window.__dictation||null);
  if(name==="sample")return aiKey().then(function(k){return k?{json:aiJSON}:null});
  if(name!=="db")return Promise.resolve(null);
  if(!dbP)dbP=FBX.ready.then(function(x){if(!x)return null;return FBX.user().then(function(u){return u?mkdb(x,u.uid,APP):null})});
  return dbP;
},
/* данные другого приложения (только чтение/запись своего аккаунта) */
dbFor:function(app){return FBX.ready.then(function(x){if(!x)return null;return FBX.user().then(function(u){return u?mkdb(x,u.uid,app):null})})},
/* «Мои финансы»: users/{uid}/ops и plans — живое чтение и запись операций */
fin:(function(){var ctx=function(){return FBX.ready.then(function(x){if(!x)return null;return FBX.user().then(function(u){return u?{x:x,u:u}:null})})};
 var col=function(c,x,u){return x.F.collection(x.db,"users",u.uid,c)};
 return{watch:function(cb){return ctx().then(function(c){if(!c)return false;["ops","plans"].forEach(function(n){c.x.F.onSnapshot(col(n,c.x,c.u),function(sn){var m={};sn.docs.forEach(function(d){var o=JSON.parse(JSON.stringify(d.data()));o.id=d.id;m[d.id]=o});cb(n,m)},function(){})});return true})},
  put:function(o){return ctx().then(function(c){if(!c)throw new Error("нет входа");var P=c.x.P||function(v){return v};return c.x.F.setDoc(c.x.F.doc(col("ops",c.x,c.u),o.id),P(o))})},
  del:function(id){return ctx().then(function(c){if(!c)throw new Error("нет входа");return c.x.F.deleteDoc(c.x.F.doc(col("ops",c.x,c.u),id))})}}})()};
})();
