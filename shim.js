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
  function D(p){
    return{id:seg(p).pop(),path:p,
      get:function(){return getDoc(dref(p)).then(dsnap)},
      set:function(o,opt){if(opt&&opt.merge)return this.update(o);return fire(F.setDoc(dref(p),P(enc(o))))},
      update:function(o){var r=dref(p);return getDoc(r).then(function(s){var cur=s.exists()?dec(s)||{}:{};return fire(F.setDoc(r,P(enc(Object.assign({},cur,o)))))})},
      delete:function(){return fire(F.deleteDoc(dref(p)))},
      onSnapshot:function(cb,err){return F.onSnapshot(dref(p),function(s){cb(dsnap(s))},err||function(){})},
      collection:function(c){return Q(p+"/"+c,[])}};
  }
  function Q(p,cons){
    var mk=function(){return cons.length?F.query.apply(null,[cref(p)].concat(cons)):cref(p)};
    return{id:seg(p).pop(),path:p,
      doc:function(id){return D(p+"/"+(id||F.doc(cref(p)).id))},
      add:function(o){var r=F.doc(cref(p));fire(F.setDoc(r,P(enc(o))));return Promise.resolve({id:r.id})},
      where:function(f,op,v){return Q(p,cons.concat(F.where(f,op,v)))},
      orderBy:function(f,dir){return Q(p,cons.concat(F.orderBy(f,dir||"asc")))},
      limit:function(n){return Q(p,cons.concat(F.limit(n)))},
      get:function(){var q=mk();return F.getDocs(q).catch(function(){return F.getDocsFromCache(q)}).then(qsnap)},
      onSnapshot:function(cb,err){return F.onSnapshot(mk(),function(s){cb(qsnap(s))},err||function(){})}};
  }
  return{doc:D,collection:function(p){return Q(p,[])}};
}

var dbP=null;
window.claude={use:function(name){
  if(name!=="db")return Promise.resolve(null);
  if(!dbP)dbP=FBX.ready.then(function(x){if(!x)return null;return FBX.user().then(function(u){return u?mkdb(x,u.uid,APP):null})});
  return dbP;
},
/* данные другого приложения (только чтение/запись своего аккаунта) */
dbFor:function(app){return FBX.ready.then(function(x){if(!x)return null;return FBX.user().then(function(u){return u?mkdb(x,u.uid,app):null})})}};
})();
