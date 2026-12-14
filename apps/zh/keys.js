/* Вкладка «Ключи»: 214 ключей Канси карточками. Лицо — картинка, оборот — ключ, пиньинь, смысл, черты. */
(function(){
const K=window.KEYS214||[];if(!K.length)return;
const SIMP="见车门长贝页风飞马鱼鸟麦黄齐齿龙龟韦卤黾";
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $k=s=>document.querySelector(s);
const byN={};K.forEach(k=>byN[k[0]]=k);
const main=k=>{const v=k[2].split(" ").filter(Boolean);const s=v.find(c=>SIMP.includes(c));return s||k[1];};
const others=k=>[k[1]].concat(k[2].split(" ").filter(Boolean)).filter(c=>c!==main(k));
const GROUPS=[["all","Все 214",()=>true],["1-2","1–2 черты",k=>k[6]<=2],["3","3 черты",k=>k[6]===3],["4","4 черты",k=>k[6]===4],["5","5 черт",k=>k[6]===5],["6","6 черт",k=>k[6]===6],["7-8","7–8 черт",k=>k[6]===7||k[6]===8],["9+","9–17 черт",k=>k[6]>=9]];
const MODES={pic:["🖼","Картинка → ключ","видишь рисунок — вспомни иероглиф"],test:["✅","Тест","выбери ключ из четырёх"],back:["字","Ключ → смысл","видишь иероглиф — вспомни значение"]};
const IV=[0,1,3,7,14,30];
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
let ST={c:{},g:"1-2",m:"pic"};
try{const s=JSON.parse(localStorage.getItem("zh-keys")||"null");if(s&&s.c)ST=Object.assign(ST,s);}catch(e){}
let DB=null;
function save(){try{localStorage.setItem("zh-keys",JSON.stringify(ST));}catch(e){}if(DB)try{DB.doc("keys/state").set({c:ST.c,g:ST.g,m:ST.m,ts:Date.now()});}catch(e){}}
(async()=>{try{if(!window.claude||!claude.use)return;DB=await claude.use("db");if(!DB)return;
  const s=await DB.doc("keys/state").get();const d=s&&s.exists?s.data():null;
  if(d&&d.c){let ch=0;for(const n in d.c){const a=ST.c[n],b=d.c[n];if(!a||(b.t||0)>(a.t||0)){ST.c[n]=b;ch=1;}}if(ch){try{localStorage.setItem("zh-keys",JSON.stringify(ST));}catch(e){}if(V.st==="home")home();}}
  save();}catch(e){}})();
const st=n=>ST.c[n];
const COLS=["#e4473b","#1f9d55","#ee8a12","#2f6fd6","#8a4fd1","#d63384"];const col=k=>COLS[k[0]%COLS.length];
const isNew=n=>!st(n);
const isDue=n=>{const c=st(n);return c&&c.d<=today();};
const known=n=>{const c=st(n);return c&&c.b>=3;};
function grade(n,ok){const c=st(n)||{b:0,d:0};c.b=ok?Math.min(5,c.b+1):0;c.d=today()+(ok?IV[c.b]:0);c.t=Date.now();ST.c[n]=c;save();}
let HZD=null,hzP=null;
function hz(){if(HZD)return Promise.resolve(HZD);if(!hzP)hzP=fetch("keys-hz.json").then(r=>r.json()).then(j=>HZD=j).catch(()=>{hzP=null;return null;});return hzP;}
function say(t){try{const u=new SpeechSynthesisUtterance(t);u.lang="zh-CN";u.rate=.8;const v=speechSynthesis.getVoices().filter(x=>/^zh[-_]CN/i.test(x.lang));if(v.length)u.voice=v.find(x=>/google|natural|online/i.test(x.name))||v[0];speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const V={st:"home",q:[],i:0,ok:0};
const css=document.createElement("style");css.textContent=`
.ky-hz{font-size:84px;font-weight:600;line-height:1.05;font-family:"Noto Serif SC","Songti SC","STSong",serif}
.ky-var{font-size:15px;color:var(--muted)}.ky-var b{font-size:22px;color:var(--ink);font-weight:600;margin:0 3px}
.ky-py{font-size:22px;color:var(--turq);font-weight:800}
.ky-pad{width:170px;height:170px;margin:0 auto;border:1px dashed var(--line);border-radius:16px;background:var(--card)}
.ky-ex{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.ky-ex span{background:var(--bg);border-radius:10px;padding:6px 10px;font-size:15px}.ky-ex b{font-size:22px;font-weight:600;margin-right:4px}
.ky-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}
.ky-t{border:2px solid var(--line);background:var(--card);border-radius:12px;padding:6px 2px;display:grid;justify-items:center;gap:0;color:var(--ink)}
.ky-t b{font-size:26px;font-weight:600;line-height:1.2}.ky-t small{font-size:11px;color:var(--muted)}.ky-t.ok{border-color:var(--turq);background:var(--turq-s)}.ky-t.lr{border-color:var(--gold)}
.ky-chips{display:flex;flex-wrap:wrap;gap:6px}.ky-chips button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 12px;font-weight:700;font-size:14px}.ky-chips button.on{border-color:var(--blue);background:var(--blue-s);color:var(--blue)}
.ky-bar{height:10px;border-radius:99px;background:var(--line);overflow:hidden}.ky-bar i{display:block;height:100%;background:var(--turq)}
.ky-hint{font-size:15px;color:var(--muted)}
.ky-opt{font-size:40px!important;font-weight:600;padding:12px!important}
#kyC.fc-card{background:transparent;border:0;box-shadow:none;padding:4px 0;min-height:0}
.kc{position:relative;width:100%;max-width:420px;background:#fff;color:#1c2433;border-radius:24px;padding:22px 16px 26px;display:grid;gap:12px;justify-items:center;text-align:center;box-shadow:0 12px 30px rgba(30,30,60,.16),0 3px 0 #e7e1d3}
.kc::before{content:"";position:absolute;top:13px;right:15px;width:15px;height:15px;border-radius:50%;background:var(--bg,#fbf7ef);box-shadow:inset 0 1px 3px rgba(0,0,0,.3)}
.kc .no{position:absolute;bottom:9px;right:16px;font-size:11px;color:#9aa0ad;font-family:ui-monospace,monospace}
.kc-scene{width:100%;aspect-ratio:5/4;max-height:290px;border-radius:18px;display:grid;place-items:center;background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--kc) 20%,#fff),color-mix(in srgb,var(--kc) 7%,#fff) 70%);border:2px solid color-mix(in srgb,var(--kc) 22%,#fff)}
.kc-scene span{font-size:clamp(110px,36vw,165px);line-height:1;filter:drop-shadow(0 8px 10px rgba(0,0,0,.16))}
.kc-q{font-size:16px;font-weight:700;color:#3a4256}
.kc-top{display:flex;gap:14px;align-items:center;justify-content:center}
.kc-top .pic{font-size:56px;line-height:1;padding:8px;border-radius:16px;background:color-mix(in srgb,var(--kc) 12%,#fff)}
.kc-big{font-size:clamp(120px,40vw,180px);color:var(--kc);font-weight:700;line-height:1;font-family:"Noto Sans SC","PingFang SC","Microsoft YaHei","Hiragino Sans GB",sans-serif;text-shadow:0 4px 0 color-mix(in srgb,var(--kc) 25%,#fff)}
.kc .ky-py{color:var(--kc);font-size:28px}
.kc .fc-ru{font-size:22px;font-weight:800;color:#1c2433}
.kc .fc-hint{color:#4a5163}
.kc .ky-ex button{border:1.5px solid color-mix(in srgb,var(--kc) 35%,#fff);background:color-mix(in srgb,var(--kc) 8%,#fff);border-radius:12px;padding:6px 10px;font-size:15px;color:#1c2433;font-family:inherit}
.kc .ky-ex b{font-size:24px;font-weight:600;margin-right:5px}
.kc-flip{animation:kcf .45s ease}@keyframes kcf{0%{transform:perspective(900px) rotateY(85deg);opacity:.3}100%{transform:perspective(900px) rotateY(0);opacity:1}}
@media (prefers-reduced-motion:reduce){.kc-flip{animation:none}}
`;document.head.appendChild(css);
function R(){return $k("#kyRoot");}
function counts(f){const ks=K.filter(f);return {all:ks.length,nw:ks.filter(k=>isNew(k[0])).length,due:ks.filter(k=>isDue(k[0])).length,kn:ks.filter(k=>known(k[0])).length};}
function home(){const r=R();if(!r)return;V.st="home";const g=GROUPS.find(x=>x[0]===ST.g)||GROUPS[1];const c=counts(g[2]),tot=counts(()=>true);
  const n=Math.min(10,c.due+c.nw)||10;
  r.innerHTML=`<div class="card"><h2 style="margin:0 0 4px">🔑 214 ключей</h2><p class="muted" style="margin:0 0 10px;font-size:14px">Ключ — это картинка, из которой собраны иероглифы: 氵 вода, 木 дерево, 口 рот. Знаешь ключи — понимаешь смысл нового иероглифа ещё до словаря. Каждый день 10 карточек: сначала те, что пора повторить, потом новые.</p>
   <div class="ky-bar"><i style="width:${tot.kn/2.14}%"></i></div><div class="muted" style="font-size:13px;margin-top:4px">Знаю хорошо: <b>${tot.kn}</b> из 214 · начато: ${214-tot.nw}${tot.due?` · пора повторить: ${tot.due}`:""}</div></div>
   <div class="fc-sec">1. Какие ключи</div><div class="ky-chips">${GROUPS.map(x=>{const q=counts(x[2]);return `<button type="button" data-g="${x[0]}" class="${x[0]===g[0]?"on":""}">${x[1]} <small style="opacity:.7">${q.kn}/${q.all}</small></button>`;}).join("")}</div>
   <div class="fc-sec">2. Как учим</div><div class="fc-modes" style="grid-template-columns:repeat(3,1fr)">${Object.entries(MODES).map(([m,[e,t,s]])=>`<button type="button" class="fc-md ${m===ST.m?"on":""}" data-m="${m}"><span>${e}</span><b>${t}</b><small>${s}</small></button>`).join("")}</div>
   <button class="btn wide" type="button" id="kyGo">Начать: ${n} карточек ▸</button>
   <button class="btn blue wide" type="button" id="kyTab">📋 Таблица: все 214 на одном экране</button>
   <div class="muted" style="text-align:center;font-size:13px">в этой группе: к повтору ${c.due} · новых ${c.nw} · знаю ${c.kn}</div>
   <div class="fc-sec">Все ключи · нажми, чтобы открыть</div>
   <div class="ky-grid">${K.filter(g[2]).map(k=>`<button type="button" class="ky-t ${known(k[0])?"ok":st(k[0])?"lr":""}" data-n="${k[0]}"><b>${E(main(k))}</b><small>${k[5]} ${E(k[4].split(",")[0])}</small></button>`).join("")}</div>`;
  r.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{ST.g=b.dataset.g;save();home();});
  r.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{ST.m=b.dataset.m;save();home();});
  r.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>detail(+b.dataset.n,false));
  $k("#kyGo").onclick=()=>begin(g[2]);$k("#kyTab").onclick=table;}
function begin(f){const ks=K.filter(f);let q=ks.filter(k=>isDue(k[0])).concat(ks.filter(k=>isNew(k[0])));q=q.slice(0,10);if(!q.length)q=shuf(ks).slice(0,10);
  V.q=q;V.i=0;V.ok=0;card();}
function backHTML(k){const o=others(k);return `<div class="kc kc-flip" style="--kc:${col(k)}"><div class="kc-top"><div class="kc-big nogl">${E(main(k))}</div><div class="pic">${k[5]}</div></div>
  ${o.length?`<div class="ky-var">${main(k)===k[1]?"другие формы":"полная форма и варианты"}: ${o.map(c=>`<b>${E(c)}</b>`).join("")}</div>`:""}
  <div class="row" style="justify-content:center;gap:10px"><span class="ky-py">${E(k[3])}</span><button class="say sm" type="button" data-say="${E(main(k))}">🔊</button></div>
  <div class="fc-ru">${k[5]} ${E(k[4])}</div>
  <div class="fc-hint">🔑 ${E(k[7])}</div>
  <div class="muted" style="font-size:13px">Иероглифы с этим ключом · нажми — услышишь:</div><div class="ky-ex">${k[8].split("|").map(s=>{const i=s.indexOf(" ");return `<button type="button" data-say="${E(s.slice(0,i))}"><b>${E(s.slice(0,i))}</b>${E(s.slice(i+1))}</button>`;}).join("")}</div>
  <div class="muted" style="font-size:13px">ключ № ${k[0]} · черт: ${k[6]}</div>
  <div class="ky-pad" id="kyPad"></div>
  <div class="row" style="justify-content:center;gap:8px"><button class="btn ghost sm" type="button" id="kyAnim">👀 Порядок черт</button><button class="btn ghost sm" type="button" id="kyQuiz">✍️ Напиши сам</button></div>
  <div class="muted" id="kyMsg" style="font-size:13px;min-height:1em"></div><span class="no">№ ${k[0]}</span></div>`;}
function bindBack(k){const r=R();r.querySelectorAll("[data-say]").forEach(b=>b.onclick=e=>{e.stopPropagation();say(b.dataset.say);});
  const c=main(k);let W=null;
  const mk=(o)=>hz().then(d=>{const pad=$k("#kyPad");if(!pad)return null;if(!d||!d[c]||typeof HanziWriter==="undefined"){pad.innerHTML=`<div class="ky-hz" style="display:grid;place-items:center;height:100%">${E(c)}</div>`;return null;}
    pad.innerHTML="";return HanziWriter.create(pad,c,Object.assign({width:170,height:170,padding:12,strokeColor:"#1e4fa3",outlineColor:"rgba(150,150,150,.28)",drawingColor:"#e4573d",drawingWidth:16,charDataLoader:(ch,done)=>done(d[ch])},o));});
  const anim=()=>mk({showCharacter:false,strokeAnimationSpeed:1.2,delayBetweenStrokes:200,strokeColor:"#e4573d"}).then(w=>{W=w;if(w)w.animateCharacter();});
  const quiz=()=>mk({showCharacter:false,showOutline:true,showHintAfterMisses:2,highlightOnComplete:true}).then(w=>{W=w;if(w){$k("#kyMsg").textContent="Пиши пальцем по контуру, черта за чертой";w.quiz({onComplete:r=>{$k("#kyMsg").textContent=r.totalMistakes?"Готово! Ошибок: "+r.totalMistakes:"Без ошибок!";}});}});
  const a=$k("#kyAnim"),q=$k("#kyQuiz");if(a)a.onclick=e=>{e.stopPropagation();anim();};if(q)q.onclick=e=>{e.stopPropagation();quiz();};
  const pad=$k("#kyPad");if(pad)pad.onclick=e=>e.stopPropagation();
  anim();}
function frontHTML(k){const m=ST.m;
  if(m==="back")return `<div class="ky-hz">${E(main(k))}</div><div class="muted">Что значит этот ключ и как читается?</div>`;
  const pic=`<div class="kc kc-flip" style="--kc:${col(k)}"><div class="kc-scene"><span>${k[5]}</span></div><div class="kc-q">${m==="test"?"Что на картинке? Выбери иероглиф-ключ ниже":"Что на картинке? Какой иероглиф из неё вырос?"}</div><button type="button" class="linkb ky-hint" id="kyH">подсказка</button><div class="ky-hint" id="kyHt" hidden>${E(k[4])} · ${E(k[7])}</div><span class="no">№ ${k[0]}</span></div>`;
  if(m==="test"){const pool=shuf(K.filter(x=>x[0]!==k[0])).slice(0,3);const opts=shuf([k].concat(pool));
    return pic+`<div class="muted">Какой это ключ?</div><div class="fc-opts">${opts.map(o=>`<button type="button" class="opt ky-opt" data-o="${o[0]}">${E(main(o))}</button>`).join("")}</div>`;}
  return pic+`<div class="muted" style="font-size:14px">Вспомни иероглиф, нарисуй его пальцем в воздухе — и переверни карточку.</div>`;}
function card(){const r=R(),k=V.q[V.i];if(!k){end();return;}V.st="front";
  r.innerHTML=`<div class="fc-top"><button class="x" type="button" id="kyX" aria-label="Закрыть">✕</button><div class="prog"><i style="width:${V.i/V.q.length*100}%"></i></div><span class="muted">${V.i+1}/${V.q.length}</span></div>
   <div class="fc-card" id="kyC"><div class="fc-face">${frontHTML(k)}</div></div><div class="fc-foot" id="kyF">${ST.m==="test"?"":`<button class="btn wide" type="button" id="kyFlip">Перевернуть ↻</button>`}</div>`;
  $k("#kyX").onclick=home;
  const h=$k("#kyH");if(h)h.onclick=e=>{e.stopPropagation();$k("#kyHt").hidden=false;h.hidden=true;};
  if(ST.m==="test"){r.querySelectorAll("[data-o]").forEach(b=>b.onclick=e=>{e.stopPropagation();const ok=+b.dataset.o===k[0];
      r.querySelectorAll("[data-o]").forEach(z=>{if(+z.dataset.o===k[0])z.classList.add("ok");else if(z===b)z.classList.add("bad");});
      if(typeof chime==="function")try{chime(ok)}catch(_){}
      setTimeout(()=>flip(ok),650);});}
  else{$k("#kyFlip").onclick=()=>flip(null);$k("#kyC").onclick=()=>flip(null);}
  if(ST.m==="back")say(main(k));}
function flip(res){const k=V.q[V.i];V.st="back";
  $k("#kyC").onclick=null;$k("#kyC").querySelector(".fc-face").innerHTML=backHTML(k);bindBack(k);say(main(k));
  const F=$k("#kyF");
  if(res===null){F.innerHTML=`<div class="fc-two"><button class="btn coral" type="button" id="kyNo">Не вспомнила</button><button class="btn" type="button" id="kyYes">Вспомнила ✓</button></div>`;
    $k("#kyNo").onclick=()=>next(k,false);$k("#kyYes").onclick=()=>next(k,true);}
  else{F.innerHTML=`<div class="fc-res" style="text-align:center;color:var(${res?"--turq":"--coral"})">${res?"Верно!":"Запомни этот ключ — он вернётся сегодня ещё раз"}</div><button class="btn wide" type="button" id="kyNext">Дальше ▸</button>`;
    $k("#kyNext").onclick=()=>next(k,res);}}
function next(k,ok){grade(k[0],ok);if(ok)V.ok++;else if(V.q.filter(x=>x===k).length<2)V.q.push(k);V.i++;card();}
function end(){const r=R();V.st="end";r.innerHTML=`<div class="card" style="text-align:center;display:grid;gap:10px"><div style="font-size:64px">🎉</div><h2 style="margin:0">Готово!</h2><p class="muted" style="margin:0">Вспомнила с первого раза: ${V.ok} из ${V.q.length}. Ключи, которые не вспомнились, вернутся завтра.</p><button class="btn wide" type="button" id="kyHome">К ключам</button></div>`;
  $k("#kyHome").onclick=home;if(typeof confetti==="function")try{confetti()}catch(e){}}
function detail(n,fromT){const k=byN[n],r=R();V.st="detail";if(fromT!==undefined)V.fromT=fromT;
  r.innerHTML=`<div class="fc-top"><button class="x" type="button" id="kyX" aria-label="Назад">←</button><b>Ключ № ${n}</b><span></span></div>
   <div class="fc-card" id="kyC" style="cursor:default"><div class="fc-face">${backHTML(k)}</div></div>
   <div class="fc-two"><button class="btn ghost" type="button" id="kyP">‹ Предыдущий</button><button class="btn ghost" type="button" id="kyN">Следующий ›</button></div>`;
  $k("#kyX").onclick=()=>{if(V.fromT){home();table();}else home();};$k("#kyP").onclick=()=>detail(n>1?n-1:214);$k("#kyN").onclick=()=>detail(n<214?n+1:1);bindBack(k);scrollTo(0,0);}
/* Таблица: все 214 ключей на одном экране, как лист А4 */
const tcss=document.createElement("style");tcss.textContent=`
.kkt{position:fixed;inset:0;z-index:60;background:var(--bg,#faf6ee);display:flex;flex-direction:column;padding:max(6px,env(safe-area-inset-top,0px)) 6px max(6px,env(safe-area-inset-bottom,0px))}
.kt-h{display:flex;align-items:center;gap:6px;padding:2px 2px 6px}.kt-h b{flex:1;font-size:15px}
.kt-h button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:5px 9px;font-weight:700;font-size:13px}
.kt-h button.on{border-color:var(--blue);background:var(--blue-s);color:var(--blue)}
.kt-g{flex:1;display:grid;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:8px;overflow:hidden;align-content:stretch}
.kt-c{background:var(--card);border:0;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;color:var(--ink);min-width:0;min-height:0;overflow:hidden}
.kt-c i{position:absolute;top:1px;left:2px;font-style:normal;color:var(--muted);line-height:1}
.kt-c b{font-weight:600;line-height:1;font-family:"Noto Serif SC","Songti SC","STSong",serif}
.kt-c small{color:var(--muted);line-height:1.05;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;padding:0 1px}
.kt-c.s1{background:var(--card)}.kt-c.s2{background:var(--blue-s)}
.kt-c.ok b{color:var(--turq)}
.kt-leg{font-size:11px;color:var(--muted);padding-top:4px;text-align:center}
@media print{@page{size:A4;margin:8mm}body>*:not(.kkt){display:none!important}.kkt{position:static;padding:0;background:#fff}.kt-h button{display:none}.kt-g{height:270mm;flex:none}.kt-c{background:#fff!important}.kt-c.s2{background:#eef2fa!important}.kt-c b,.kt-c small,.kt-c i{color:#000!important}}
`;document.head.appendChild(tcss);
let TM=(()=>{try{return localStorage.getItem("zh-keys-tm")||"char"}catch(e){return "char"}})();
function table(){let el=$k("#kyT");if(!el){el=document.createElement("div");el.id="kyT";el.className="kkt nogl";document.body.appendChild(el);}
  document.body.style.overflow="hidden";
  el.innerHTML=`<div class="kt-h"><button type="button" id="ktX">✕</button><b>214 ключей</b><button type="button" data-tm="char" class="${TM==="char"?"on":""}">字</button><button type="button" data-tm="py" class="${TM==="py"?"on":""}">+ пиньинь</button><button type="button" data-tm="ru" class="${TM==="ru"?"on":""}">+ смысл</button><button type="button" id="ktP">🖨</button></div>
   <div class="kt-g" id="ktG"></div><div class="kt-leg">Цвет полосы — число черт (1, 2, 3 … 17). Зелёные — уже знаешь. Нажми на ключ, чтобы открыть карточку.</div>`;
  const g=$k("#ktG");let band=0,prev=0;
  g.innerHTML=K.map(k=>{if(k[6]!==prev){prev=k[6];band^=1;}const ru=k[4].split(",")[0];
    return `<button type="button" class="kt-c s${band+1} ${known(k[0])?"ok":""}" data-n="${k[0]}" title="${E(k[3]+" — "+k[4])}"><i>${k[0]}</i><b>${E(main(k))}</b>${TM==="py"?`<small>${E(k[3])}</small>`:TM==="ru"?`<small>${E(ru)}</small>`:""}</button>`;}).join("");
  const fit=()=>{const W=g.clientWidth,H=g.clientHeight;if(!W||!H)return;const extra=TM==="char"?0:1;let best=null;
    for(let c=6;c<=40;c++){const r=Math.ceil(214/c),cw=W/c,ch=H/r;const fs=Math.min(cw*.72,ch*(extra?.5:.72));if(!best||fs>best.fs)best={c,r,fs,cw,ch};}
    g.style.gridTemplateColumns=`repeat(${best.c},1fr)`;g.style.gridTemplateRows=`repeat(${best.r},1fr)`;
    const sm=Math.max(7,Math.min(best.cw/ (TM==="ru"?6.2:5),best.ch*.22));
    g.querySelectorAll(".kt-c").forEach(b=>{b.querySelector("b").style.fontSize=best.fs+"px";const s=b.querySelector("small");if(s)s.style.fontSize=sm+"px";b.querySelector("i").style.fontSize=Math.max(6,Math.min(10,best.ch*.16))+"px";});};
  fit();requestAnimationFrame(fit);
  const close=()=>{el.remove();document.body.style.overflow="";removeEventListener("resize",fit);};
  addEventListener("resize",fit);
  $k("#ktX").onclick=close;
  el.querySelectorAll("[data-tm]").forEach(b=>b.onclick=()=>{TM=b.dataset.tm;try{localStorage.setItem("zh-keys-tm",TM)}catch(e){}removeEventListener("resize",fit);table();});
  $k("#ktP").onclick=()=>{const m=TM;if(m==="char"){TM="ru";table();}setTimeout(()=>{window.print();if(m==="char"){TM=m;table();}},300);};
  g.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{close();detail(+b.dataset.n,true);});}

function onShow(){if(V.st==="home"||!R().innerHTML)home();}
document.querySelectorAll('#tabbar button[data-t="keys"]').forEach(b=>b.addEventListener("click",()=>setTimeout(onShow,0)));
home();
})();
/* подсказки-переводы не показывать внутри «Ключей», чтобы не подсказывали ответ */
(function(){const o=window.glTipAt;if(typeof o!=="function")return;window.glTipAt=function(h){if(h&&h.el&&h.el.closest&&h.el.closest("#kyRoot"))return;return o.apply(this,arguments);};})();
