/* Голос и звук во всех приложениях.
   1) Звук: озвучка слов надёжно играет на iPhone (разблокированный плеер, режим playback — слышно и в беззвучном режиме).
   2) Голосовой ввод: кнопка 🎤 у любого поля. В языковых приложениях слушает язык урока (переключатель EN ⇄ RU и т. д.).
      С интернетом — живой текст (распознавание браузера); без интернета или если браузер не умеет — распознавание на самом телефоне (Whisper). */
/* приложения открываются только внутри «Учёбы»/«Жизни» — там вход по коду и Face ID */
(function(){try{if(window.top!==window)return;var m=location.pathname.match(/^(.*\/)apps\/([^\/]+)\//);if(!m)return;
  var life={legend:1,finance:1,health:1,content:1,diary:1,plan:1,book:1,facts:1,course:1,partners:1,clients:1,care:1};location.replace(m[1]+(life[m[2]]?"life":"learn")+"/#"+m[2]);}catch(e){}})();
(function(){
if(window.__mic)return;window.__mic=1;
var ME=(document.currentScript&&document.currentScript.src)||"";
var BASE=ME?ME.replace(/mic\.js(\?.*)?$/,""):new URL("../../",location.href).href;
var SIL="data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/83DAAAAAAAAAAAAASW5mbwAAAA8AAAAIAAAD+gBHR0dHR0dHR0dHR0diYmJiYmJiYmJiYmJ8fHx8fHx8fHx8fHx8lpaWlpaWlpaWlpaWsbGxsbGxsbGxsbGxscvLy8vLy8vLy8vLy+Xl5eXl5eXl5eXl5eX///////////////8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJALUAAAAAAAAA/rLK3e9AAAAAAAAAAAAAAAAAP/zQMQAAAADSAAAAABMQU1FMy4xMDBVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxFsAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
var T=window;try{if(window.top!==window&&window.top.document)T=window.top;}catch(e){}

/* ================= ЗВУК ================= */
function playback(){try{if(navigator.audioSession&&navigator.audioSession.type!=="playback")navigator.audioSession.type="playback";}catch(e){}}
playback();
var RA=window.Audio,ALL=[],WA=null;
function mkA(){var a=new RA();a.preload="auto";a.setAttribute("playsinline","");a.setAttribute("webkit-playsinline","");ALL.push(a);return a;}
try{
  WA=mkA();
  var NA=function(u){if(u===undefined)return mkA();/* одноразовые new Audio(url) — через один разблокированный плеер */
    try{WA.pause();}catch(e){}WA.onended=null;WA.onerror=null;WA.onplay=null;WA.ontimeupdate=null;WA.src=u;try{WA.defaultPlaybackRate=1;WA.playbackRate=1;}catch(e){}return WA;};
  NA.prototype=RA.prototype;window.Audio=NA;
}catch(e){}
function bless(){playback();ALL.forEach(function(a){if(a.__ok||a.getAttribute("src"))return;a.__ok=1;
  try{a.src=SIL;var p=a.play();var done=function(){try{if(a.getAttribute("src")===SIL){a.pause();a.removeAttribute("src");try{a.load();}catch(x){}}}catch(x){}};
    if(p&&p.then)p.then(done,function(){a.__ok=0;done();});else done();}catch(x){a.__ok=0;}});
  try{var C=window.AudioContext||window.webkitAudioContext;if(C&&!window.__acOk){window.__acOk=1;var c=new C();var b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0);setTimeout(function(){try{c.close();}catch(x){}},300);}}catch(x){}}
["touchend","click","keydown"].forEach(function(ev){addEventListener(ev,bless,{capture:true,passive:true});});
/* запасной голос системы, если файла озвучки нет */
window.__sayTTS=function(text,lang,slow){return new Promise(function(res){try{var s=window.speechSynthesis;if(!s||!text){res();return;}s.cancel();
  var u=new SpeechSynthesisUtterance(text);u.lang=lang||"ru-RU";u.rate=slow?.7:.95;var vs=s.getVoices()||[];var v=vs.find(function(x){return x.lang&&x.lang.replace("_","-").toLowerCase().indexOf(u.lang.slice(0,2).toLowerCase())===0;});if(v)u.voice=v;
  u.onend=u.onerror=function(){res();};s.speak(u);setTimeout(res,9000);}catch(e){res();}});};

/* ================= ЯЗЫК ================= */
var APPK=(function(){var s=document.querySelector("script[data-app]");return s?s.getAttribute("data-app"):"";})();
var STUDY={en:1,tr:1,zh:1,ko:1};
var BCP={ru:"ru-RU",en:"en-US",tr:"tr-TR",zh:"zh-CN",ko:"ko-KR"};
var WNAME={ru:"russian",en:"english",tr:"turkish",zh:"chinese",ko:"korean"};
var LBL={ru:"RU",en:"EN",tr:"TR",zh:"中文",ko:"한국어"};
function code(l){l=String(l||"ru").toLowerCase();if(l.indexOf("zh")===0||l==="cmn")return "zh";return l.slice(0,2);}
function getLang(){if(!STUDY[APPK])return "ru";try{var v=localStorage.getItem("mic-lang-"+APPK);if(v==="ru"||v===APPK)return v;}catch(e){}return APPK;}
function setLang(v){try{localStorage.setItem("mic-lang-"+APPK,v);}catch(e){}}

/* ================= РАСПОЗНАВАНИЕ ================= */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function srBad(){try{return Date.now()-(+localStorage.getItem("voice-sr-bad")||0)<3*864e5;}catch(e){return false;}}
function markSrBad(){try{localStorage.setItem("voice-sr-bad",String(Date.now()));}catch(e){}}
function asrReady(){try{return localStorage.getItem("asr-ready")==="1";}catch(e){return false;}}
/* одна модель на всё приложение (живёт в главном окне) */
function W(){if(T.__asrW)return T.__asrW;var w=new T.Worker(BASE+"asr/worker.js",{type:"module"});T.__asrW=w;T.__asrN=0;
  w.addEventListener("message",function(e){if(e.data&&e.data.t==="ready"){try{localStorage.setItem("asr-ready","1");}catch(x){}}});
  w.addEventListener("error",function(){T.__asrW=null;});return w;}
function asrCall(msg,onprog){return new Promise(function(res,rej){var w;try{w=W();}catch(e){rej(e);return;}var id="r"+(++T.__asrN)+"_"+Math.random();msg.id=id;
  var h=function(e){var d=e.data||{};if(d.t==="prog"){if(onprog)onprog(d);return;}if(d.id!==id)return;w.removeEventListener("message",h);if(d.t==="err")rej(new Error(d.msg));else res(d);};
  w.addEventListener("message",h);w.postMessage(msg);});}
function asrLoad(onprog){var files={};if(T.__asrDl&&!onprog)return T.__asrDl;
  var p=asrCall({t:"load"},function(d){files[d.file]=[d.loaded||0,d.total||0];var a=0,b=0;for(var k in files){a+=files[k][0];b+=files[k][1];}if(onprog)onprog(a,b);})
   .then(function(){try{localStorage.setItem("asr-ready","1");}catch(e){}return true;},function(e){T.__asrDl=null;throw e;});
  T.__asrDl=p;return p;}
T.__voiceLoad=window.__voiceLoad=asrLoad;T.__voiceReady=window.__voiceReady=asrReady;

/* запись с микрофона → 16 кГц для модели; сама останавливается после паузы (vad, мс) */
function recorder(o){var ctx,stream,proc,src,chunks=[],sr=48000,stopped=false,t0=Date.now(),spoke=false,lastV=0,noise=0,nN=0,maxT=o.maxMs||120000;
  function fin(){if(stopped)return;stopped=true;try{proc&&proc.disconnect();src&&src.disconnect();}catch(e){}try{stream&&stream.getTracks().forEach(function(t){t.stop();});}catch(e){}
    var len=0;chunks.forEach(function(c){len+=c.length;});var all=new Float32Array(len),off=0;chunks.forEach(function(c){all.set(c,off);off+=c.length;});
    try{ctx&&ctx.close();}catch(e){}playback();o.onStop(all,sr,spoke);}
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}}).then(function(s){
    stream=s;if(stopped){s.getTracks().forEach(function(t){t.stop();});return;}
    var C=window.AudioContext||window.webkitAudioContext;ctx=new C();sr=ctx.sampleRate;src=ctx.createMediaStreamSource(s);
    proc=ctx.createScriptProcessor(4096,1,1);var g=ctx.createGain();g.gain.value=0;src.connect(proc);proc.connect(g);g.connect(ctx.destination);
    proc.onaudioprocess=function(e){if(stopped)return;var d=e.inputBuffer.getChannelData(0);chunks.push(new Float32Array(d));
      var q=0;for(var i=0;i<d.length;i+=4)q+=d[i]*d[i];q=Math.sqrt(q/(d.length/4));var now=Date.now();
      if(now-t0<400){noise+=q;nN++;return;}var fl=Math.max(.006,(nN?noise/nN:0)*2.2);
      if(q>fl*1.5){spoke=true;lastV=now;}if(o.onLevel)o.onLevel(Math.min(1,q*12));
      if(o.vad&&spoke&&now-lastV>o.vad)fin();else if(!spoke&&now-t0>(o.waitMs||9000))fin();else if(now-t0>maxT)fin();};
    if(ctx.state==="suspended")ctx.resume();if(o.onStart)o.onStart();
  }).catch(function(e){stopped=true;o.onErr(e&&e.name==="NotAllowedError"?"not_granted":"unavailable");});
  return {stop:fin};}
function to16k(all,sr){if(!all.length)return Promise.resolve(all);
  var pk=0,i;for(i=0;i<all.length;i++){var a=Math.abs(all[i]);if(a>pk)pk=a;}if(pk>0&&pk<.7){var k=Math.min(8,.9/pk);for(i=0;i<all.length;i++)all[i]*=k;}
  if(sr===16000)return Promise.resolve(all);
  try{var O=window.OfflineAudioContext||window.webkitOfflineAudioContext;var n=Math.ceil(all.length*16000/sr);var oc=new O(1,n,16000);var b=oc.createBuffer(1,all.length,sr);b.getChannelData(0).set(all);
    var s=oc.createBufferSource();s.buffer=b;s.connect(oc.destination);s.start(0);var r=oc.startRendering();
    return (r&&r.then?r:new Promise(function(res){oc.oncomplete=function(e){res(e.renderedBuffer);};})).then(function(buf){return buf.getChannelData(0);});}
  catch(e){var ratio=sr/16000,m=Math.floor(all.length/ratio),out=new Float32Array(m);for(var j=0;j<m;j++)out[j]=all[Math.floor(j*ratio)];return Promise.resolve(out);}}
/* фразы, которые модель иногда «слышит» в тишине — убираем */
var HALL=/(продолжение следует|субтитр|редактор субтитров|корректор|спасибо за просмотр|подписывайтесь|dimatorzok|thank(s| you) for watching|subtitles by|amara\.org|please subscribe|altyazı|izlediğiniz için|abone ol|字幕|请不吝|請不吝|点赞|點贊|订阅|訂閱|시청해\s*주셔서|구독|mbc\s*뉴스)/i;
function clean(t){t=String(t||"").replace(/\[[^\]]*\]/g,"").replace(/\((?:музыка|music|аплодисменты|applause|смех|laughs?)[^)]*\)/gi,"").replace(/[♪♫]+/g,"");
  var parts=(t.match(/[^.!?。！？]+[.!?。！？]*/g)||[]).filter(function(x){return /[a-zа-яёğüşöçıİ\u3400-\u9fff\uac00-\ud7af0-9]/i.test(x)&&!HALL.test(x);});
  var out=[];parts.forEach(function(x){x=x.trim();if(out.length&&out[out.length-1].toLowerCase()===x.toLowerCase())return;out.push(x);});/* без повторов одной фразы */
  return out.join(" ").replace(/([。！？])\s+/g,"$1").replace(/\s{2,}/g," ").trim();}

/* ---- одна сессия на окно ----
   o: {lang:"en", vad: мс тишины до авто-стопа (0 — до кнопки Стоп), onState(state,reason), onPartial(text), onFinal(text)} */
var cur=null;
function start(o){if(cur)return null;var lang=code(o.lang),S={o:o,stop:null,busy:false};cur=S;
  S.end=function(r){if(cur!==S)return;cur=null;ui.hide();o.onState&&o.onState("idle",r||"stopped");};
  if(SR&&navigator.onLine&&!srBad())srStart(S,lang);else whStart(S,lang);
  return S;}
/* текст на нужном языке? (iPhone иногда в конце «переделывает» английскую фразу в русскую — такую замену не принимаем) */
function scriptOK(t,lang){t=String(t||"");var cy=(t.match(/[а-яё]/gi)||[]).length,la=(t.match(/[a-zğüşöçıİ]/gi)||[]).length,han=(t.match(/[\u3400-\u9fff]/g)||[]).length,ko=(t.match(/[\uac00-\ud7af\u1100-\u11ff]/g)||[]).length,n=cy+la+han+ko;
  if(!n)return true;if(lang==="ru")return cy>=n*.5;if(lang==="zh")return han>=n*.5;if(lang==="ko")return ko>=n*.5;return la>=n*.4;}
function pickAlt(r,lang){for(var a=0;a<r.length;a++)if(scriptOK(r[a].transcript,lang))return r[a].transcript;return null;}
function srStart(S,lang){var o=S.o,got=false,user=false,rec,end=S.end;
  try{rec=new SR();}catch(e){whStart(S,lang);return;}
  rec.lang=BCP[lang]||lang;rec.continuous=!o.vad;rec.interimResults=true;rec.maxAlternatives=3;
  var sent=0,t0=Date.now(),started=false,pend="",good="";
  rec.onstart=function(){if(!started){started=true;o.onState&&o.onState("listening");}ui.show(lang,"Говори…",false);};
  rec.onresult=function(e){got=true;var tmp="";for(var i=sent;i<e.results.length;i++){var r=e.results[i];
      if(r.isFinal&&i===sent){var f=pickAlt(r,lang);if(f==null)f=good||r[0].transcript;/* итог не на том языке — оставляем то, что уже было написано */
        o.onFinal&&o.onFinal(f);sent++;pend="";good="";}else tmp+=(pickAlt(r,lang)||r[0].transcript);}
    if(tmp&&scriptOK(tmp,lang))good=tmp;else if(tmp&&good)tmp=good;/* не даём тексту «перескочить» на другой язык */
    pend=tmp;o.onPartial&&o.onPartial(tmp);if(tmp)ui.text(tmp);};
  rec.onerror=function(e){var er=e.error;
    if(er==="not-allowed"){msg("Разреши доступ к микрофону: Настройки iPhone → Safari → Микрофон.");user=true;end("not_granted");return;}
    if(!got&&(er==="service-not-allowed"||er==="language-not-supported"||(er==="network"&&navigator.onLine)||er==="audio-capture")){markSrBad();user=true;S.sw=1;try{rec.abort();}catch(x){}whStart(S,lang);return;}
    if(er==="no-speech"&&o.vad){user=true;}};
  rec.onend=function(){if(S.sw)return;if(pend){var p=pend;pend="";o.onPartial&&o.onPartial("");o.onFinal&&o.onFinal(p);}if(!user&&!o.vad&&cur===S&&Date.now()-t0<600000){sent=0;try{rec.start();return;}catch(x){}}end(got?"stopped":"nospeech");};
  S.stop=function(){user=true;try{rec.stop();}catch(x){end();}};
  try{rec.start();}catch(e){S.sw=1;whStart(S,lang);}}
function whStart(S,lang){var o=S.o,end=S.end;
  if(!asrReady()){
    if(!navigator.onLine){ui.hide();msg("Чтобы голос работал без интернета, один раз скачай распознавание по Wi‑Fi: ⚙ Настройки → «Голос без интернета». Сейчас можно нажать 🎤 на клавиатуре iPhone.");end("stop");return;}
    ui.hide();askDownload(function(ok){end("stop");if(ok)msg("Готово ✓ Нажми 🎤 ещё раз и говори.");});return;}
  asrLoad();/* модель прогревается, пока говоришь */
  var r=recorder({vad:o.vad||0,waitMs:o.vad?9000:60000,maxMs:o.vad?45000:180000,
    onStart:function(){o.onState&&o.onState("listening");ui.show(lang,o.vad?"Говори…":"Говори… потом нажми ⏹",true);},
    onLevel:function(v){ui.level(v);},
    onErr:function(r){if(r==="not_granted")msg("Разреши доступ к микрофону: Настройки iPhone → Safari → Микрофон.");end(r);},
    onStop:function(all,sr,spoke){if(!spoke||all.length<sr*.3){end("nospeech");return;}ui.show(lang,"Распознаю…",false,true);S.busy=true;
      to16k(all,sr).then(function(a16){return asrCall({t:"run",audio:a16,lang:WNAME[lang]||lang});}).then(function(d){var t=clean(d.text);S.busy=false;
        if(t){o.onPartial&&o.onPartial("");o.onFinal&&o.onFinal(t);}end(t?"stopped":"nospeech");},function(){S.busy=false;msg("Не получилось распознать. Попробуй ещё раз.");end("err");});}});
  S.stop=function(){r.stop();};}
function stop(){if(cur&&cur.stop&&!cur.busy)cur.stop();}

/* ---- окошко записи ---- */
var ui=(function(){var box=null,tx=null,lv=null,ln=null,sb=null;
  function mk(){box=document.createElement("div");box.setAttribute("data-nomic","");
    box.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:100000;background:#1c2433;color:#fff;border-radius:18px;padding:10px 12px;display:none;align-items:center;gap:10px;box-shadow:0 8px 24px rgba(0,0,0,.3);font:15px system-ui,-apple-system,sans-serif;width:max-content;max-width:92vw";
    box.innerHTML='<span class="vl" style="width:12px;height:12px;border-radius:50%;background:#e4573d;flex:none;transition:transform .08s"></span><b class="vn" style="font-size:12px;background:#fff;color:#1c2433;border-radius:6px;padding:1px 6px;flex:none"></b><span class="vt" style="flex:1;min-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></span><button type="button" class="vs" style="border:0;background:#e4573d;color:#fff;border-radius:12px;padding:8px 12px;font-weight:800;flex:none;font-size:15px">⏹ Стоп</button>';
    document.body.appendChild(box);tx=box.querySelector(".vt");lv=box.querySelector(".vl");ln=box.querySelector(".vn");sb=box.querySelector(".vs");
    sb.addEventListener("pointerdown",function(e){e.preventDefault();});
    sb.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();stop();});}
  return {show:function(l,t,lev,busy){if(!box)mk();ln.textContent=LBL[l]||l;tx.textContent=t;box.style.display="flex";sb.style.display=busy?"none":"";lv.style.background=busy?"#d6a028":"#e4573d";lv.style.transform="";},
    text:function(t){if(tx&&t)tx.textContent=t;},level:function(v){if(lv)lv.style.transform="scale("+(1+v*1.6)+")";},
    hide:function(){if(box)box.style.display="none";}};})();
function msg(t){var d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;left:12px;right:12px;bottom:calc(140px + env(safe-area-inset-bottom));z-index:100001;background:#1c2433;color:#fff;padding:12px 14px;border-radius:14px;font:15px/1.35 system-ui,-apple-system,sans-serif;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.3)";document.body.appendChild(d);setTimeout(function(){d.remove();},6000);}
function askDownload(cb){var d=document.createElement("div");d.setAttribute("data-nomic","");
  d.style.cssText="position:fixed;inset:0;z-index:100002;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;font:16px/1.4 system-ui,-apple-system,sans-serif";
  d.innerHTML='<div style="background:#fff;color:#1c2433;width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:18px 16px calc(20px + env(safe-area-inset-bottom));display:grid;gap:10px"><b style="font-size:19px">Голосовой ввод на телефоне</b><div class="q" style="color:#4a5366">Здесь браузер не распознаёт речь сам. Скачаю распознавание прямо в телефон — один раз, около 140 МБ, лучше по Wi‑Fi. Потом голос работает и без интернета: русский, английский, турецкий, китайский, корейский.</div><div class="pb" style="height:10px;border-radius:99px;background:#e6e0d4;overflow:hidden;display:none"><i style="display:block;height:100%;width:0;background:#11979a"></i></div><button class="y" style="border:0;border-radius:14px;padding:13px;font-weight:800;background:#11979a;color:#fff;font-size:16px">Скачать</button><button class="n" style="border:2px solid #e6e0d4;border-radius:14px;padding:11px;font-weight:700;background:#fff;color:#1c2433;font-size:16px">Позже</button></div>';
  document.body.appendChild(d);var q=d.querySelector(".q"),pb=d.querySelector(".pb"),pi=pb.querySelector("i"),y=d.querySelector(".y"),n=d.querySelector(".n");
  n.onclick=function(){d.remove();cb(false);};
  y.onclick=function(){y.disabled=true;y.textContent="Скачиваю…";pb.style.display="block";
    asrLoad(function(a,b){if(b){pi.style.width=Math.round(a/b*100)+"%";y.textContent="Скачиваю… "+Math.round(a/1048576)+" из "+Math.round(b/1048576)+" МБ";}})
    .then(function(){d.remove();cb(true);},function(){q.textContent="Не получилось скачать. Проверь интернет и попробуй ещё раз.";y.disabled=false;y.textContent="Попробовать ещё раз";});};}

window.VOICE={start:start,stop:stop,active:function(){return !!cur;}};

/* ---- для уроков: замена диктовки claude.ai (DICT.start/stop/onFinal/onPartial/onState) ---- */
window.__dictation=(function(){var F=[],P=[],St=[],stopRes=[];function on(a,cb){a.push(cb);return function(){var i=a.indexOf(cb);if(i>=0)a.splice(i,1);};}
  return {active:function(){return !!cur;},
    start:function(opt){return new Promise(function(res,rej){if(cur){rej({code:"rate_limited"});return;}
      var lang=code((opt&&opt.language)||APPK||"ru");if(STUDY[APPK]&&getLang()==="ru")lang="ru";
      var ae=document.activeElement,long=!!(ae&&ae.tagName==="TEXTAREA");
      var s=start({lang:lang,vad:long?0:1800,
        onState:function(st,reason){if(st==="listening")res();St.slice().forEach(function(cb){cb({state:st,reason:reason});});
          if(st==="idle"){var a=stopRes;stopRes=[];a.forEach(function(f){f();});if(reason==="stop"||reason==="err")rej({code:"stop"});}},
        onPartial:function(t){P.slice().forEach(function(cb){cb({text:t});});},
        onFinal:function(t){F.slice().forEach(function(cb){cb({text:t});});}});
      if(!s)rej({code:"rate_limited"});});},
    stop:function(){return new Promise(function(res){if(!cur){res();return;}stopRes.push(res);stop();setTimeout(res,30000);});},
    onFinal:function(cb){return on(F,cb);},onPartial:function(cb){return on(P,cb);},onState:function(cb){return on(St,cb);}};})();

/* ================= КНОПКА 🎤 У ПОЛЕЙ ================= */
var btn=null,chip=null,field=null,base="",live="";
function ok(el){if(!el||el.disabled||el.readOnly)return false;if(el.closest&&el.closest("[data-nomic]"))return false;if(el.getAttribute&&el.getAttribute("data-nomic")!=null)return false;
  if(el.dataset&&el.dataset.mic)return false;/* у поля уже есть своя кнопка 🎙 (в уроках) */
  if(el.tagName==="TEXTAREA")return true;if(el.isContentEditable)return true;
  if(el.tagName!=="INPUT")return false;var t=(el.type||"text").toLowerCase();return t==="text"||t==="search"||t==="";}
function fLang(){var l=field&&field.getAttribute("data-lang");return l?code(l):getLang();}
function mk(){btn=document.createElement("button");btn.type="button";btn.textContent="🎤";btn.setAttribute("aria-label","Сказать голосом");btn.setAttribute("data-nomic","");
  btn.style.cssText="position:fixed;z-index:99999;width:44px;height:44px;border-radius:50%;border:0;font-size:22px;background:#e4573d;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);display:none;padding:0;touch-action:manipulation";
  btn.addEventListener("pointerdown",function(e){e.preventDefault();});
  btn.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();toggle();});
  document.body.appendChild(btn);
  if(STUDY[APPK]){chip=document.createElement("button");chip.type="button";chip.setAttribute("data-nomic","");chip.setAttribute("aria-label","Язык голосового ввода");
    chip.style.cssText="position:fixed;z-index:99999;height:26px;border-radius:13px;border:2px solid #e4573d;background:#fff;color:#1c2433;font:800 12px system-ui,-apple-system,sans-serif;padding:0 8px;display:none;touch-action:manipulation;box-shadow:0 2px 8px rgba(0,0,0,.15)";
    chip.addEventListener("pointerdown",function(e){e.preventDefault();});
    chip.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();setLang(getLang()==="ru"?APPK:"ru");paint();place();});
    document.body.appendChild(chip);}
  paint();}
function paint(){if(chip)chip.textContent=(LBL[getLang()]||"")+" ⇄";}
function place(){if(!btn||!field)return;var r=field.getBoundingClientRect();var vv=window.visualViewport;var vh=vv?vv.height+vv.offsetTop:innerHeight;
  /* кнопка никогда не закрывает поле: справа от него, а если места нет — над правым краем */
  var top,left;if(r.right+52<=innerWidth){left=r.right+6;top=r.top+Math.min(r.height,52)/2-22;}else{left=Math.max(4,Math.min(innerWidth-48,r.right-44));top=r.top-50;if(top<34)top=Math.min(r.bottom+6,vh-52);}
  top=Math.max(34,Math.min(top,vh-52));
  btn.style.top=top+"px";btn.style.left=left+"px";if(chip){var cw=chip.offsetWidth||50;chip.style.top=(top-30)+"px";chip.style.left=Math.max(4,Math.min(innerWidth-cw-4,left+22-cw/2))+"px";}}
function setVal(v){if(!field)return;if(field.isContentEditable)field.textContent=v;else field.value=v;field.dispatchEvent(new Event("input",{bubbles:true}));}
function getVal(){return field?(field.isContentEditable?field.textContent:field.value):"";}
function join(a,b){if(!a)return b||"";if(!b)return a;return a+(/\s$/.test(a)||/^[\s,.!?]/.test(b)||(/[㐀-鿿]$/.test(a)&&/^[㐀-鿿]/.test(b))?"":" ")+b;}
function toggle(){if(cur){stop();return;}var f=field;if(!f)return;base=getVal().replace(/\s+$/,"");live="";
  var s=start({lang:fLang(),vad:0,
    onState:function(st){if(st==="listening"){btn.style.background="#11979a";btn.textContent="⏹";}if(st==="idle"){btn.style.background="#e4573d";btn.textContent="🎤";field=f;setVal(join(base,live));f.dispatchEvent(new Event("change",{bubbles:true}));}},
    onPartial:function(t){field=f;setVal(join(join(base,live),t));},
    onFinal:function(t){live=join(live,String(t).trim());field=f;setVal(join(base,live));}});
  if(!s)msg("Микрофон уже слушает.");}
document.addEventListener("focusin",function(e){var el=e.target;if(!ok(el))return;if(!btn)mk();if(!cur)field=el;btn.style.display="block";if(chip)chip.style.display="block";paint();place();},true);
document.addEventListener("focusout",function(){setTimeout(function(){if(cur)return;var a=document.activeElement;if(!ok(a)&&btn){btn.style.display="none";if(chip)chip.style.display="none";}},150);},true);
addEventListener("scroll",place,true);addEventListener("resize",place);if(window.visualViewport)visualViewport.addEventListener("resize",place);
})();
