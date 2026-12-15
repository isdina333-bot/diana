/* ⭐ Мои выражения: сохраняй слово, фразу, предложение или кусок текста, который понравился, и учи потом.
   Как сохранить: 1) выдели текст пальцем — внизу появится «⭐ Сохранить»; 2) нажми на слово — в подсказке «⭐ Всё предложение»;
   3) во вкладке «Выражения» — впиши сама. */
(function(){
const R=document.getElementById("exRoot");if(!R)return;
const LG=(typeof DLANG!=="undefined"?DLANG:"en"),BCP={en:"en-US",tr:"tr-TR",zh:"zh-CN",ko:"ko-KR"}[LG]||"en-US";
const LN={en:"английском",tr:"турецком",zh:"китайском",ko:"корейском"}[LG]||"языке урока";
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const st=document.createElement("style");
st.textContent=`#exRoot{display:grid;gap:12px}
.exh{display:grid;gap:8px}.exh h2{margin:0}
.exAdd{display:grid;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px}
.exAdd textarea,.exAdd input,.exS{width:100%;font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink)}
.exList{display:grid;gap:8px}
.exI{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px;display:grid;grid-template-columns:40px 1fr auto;gap:10px;align-items:start}
.exI.kn{opacity:.6}
.exI .sy{width:38px;height:38px;border-radius:50%;border:0;background:var(--blue,#1e5bd8);color:#fff;font-size:16px;padding:0}
.exI b{font-size:18px;display:block;line-height:1.3;word-break:break-word}
.exI .py{color:#11979a;font-size:13.5px}.exI .ru{font-size:14.5px;color:var(--muted)}.exI .src{font-size:12px;color:var(--muted);margin-top:3px}
.exI .ac{display:grid;gap:6px}.exI .ac button{border:1px solid var(--line);background:var(--card);border-radius:10px;padding:4px 8px;font-size:13px;color:var(--ink)}
.exTop{display:flex;gap:8px;flex-wrap:wrap}.exTop .btn{flex:1}
.exCard{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:22px 16px;text-align:center;display:grid;gap:12px}
.exCard .q{font-size:24px;font-weight:800;line-height:1.3}.exCard .a{font-size:17px;color:var(--muted)}
#exPill{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));z-index:99990;border:0;border-radius:999px;background:#d6a028;color:#fff;font:800 15px system-ui,-apple-system,sans-serif;padding:11px 16px;box-shadow:0 8px 22px rgba(0,0,0,.25);max-width:90vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:none}
#tip .exTip{margin-left:6px;border:0;border-radius:8px;background:#d6a028;color:#fff;font-weight:800;font-size:12.5px;padding:3px 8px;pointer-events:auto}`;
document.head.appendChild(st);
function L(){S.expr=S.expr||[];return S.expr;}
function say(t){try{if(typeof AUD!=="undefined"&&typeof norm==="function"&&AUD[norm(t)])return play(t);}catch(e){}if(window.__sayTTS)return __sayTTS(t,BCP);}
function toast2(t){if(typeof toast==="function")toast(t);}
function gloss(t){try{if(typeof glFind==="function"&&!/\s/.test(t.trim())){const g=glFind(t.trim());if(g&&g.g)return {ru:g.g,py:g.n&&g.n!=="основа + окончание"?g.n:""};}}catch(e){}return null;}
async function translate(x){const g=gloss(x.t);if(g){x.ru=x.ru||g.ru;x.py=x.py||g.py;return;}
  const ai=(typeof sample!=="undefined"&&sample)||window.__AI;if(!ai||!navigator.onLine)return;
  try{const r=await ai.json(`Переведи на русский выражение на ${LN} языке и коротко объясни его. Выражение: «${x.t}»${x.ctx&&x.ctx!==x.t?` (из предложения: «${x.ctx}»)`:""}.
Ответ JSON: {"ru":"перевод, естественный русский","py":"${LG==="zh"?"пиньинь с тонами":LG==="ko"?"чтение русскими буквами":"транскрипция русскими буквами"}","note":"1 короткое пояснение: когда так говорят (или пусто)"}`,{modelTier:"quick",cache:false});
    x.ru=x.ru||r.ru||"";x.py=x.py||r.py||"";x.note=x.note||r.note||"";}catch(e){}}
function srcName(){const t=typeof TAB!=="undefined"?TAB:"";return {read:"Чтение",book:"Книга",path:"Урок",today:"Сегодня",talk:"Разговор",dict:"Словарь",cards:"Карты",review:"Повтор",abc:"Азбука",keys:"Ключи",my:"Мои слова",cal:"Дневник"}[t]||"";}
async function save(t,ctx){t=String(t||"").replace(/\s+/g," ").trim();if(!t)return;if(t.length>400)t=t.slice(0,400);
  const A=L();if(A.some(x=>x.t.toLowerCase()===t.toLowerCase())){toast2("Уже есть в «Выражениях» ⭐");return;}
  const x={id:Date.now().toString(36),t,ctx:ctx&&String(ctx).replace(/\s/g,"").length>t.replace(/\s/g,"").length+3?String(ctx).slice(0,400):"",ru:"",py:"",note:"",src:srcName(),d:(typeof today==="function"?today():new Date().toISOString().slice(0,10)),kn:0,ok:0};
  A.unshift(x);persist();toast2("⭐ Сохранено в «Выражения»");draw();
  await translate(x);persist();draw();}
/* ---------- 1) выделение текста ---------- */
const pill=document.createElement("button");pill.id="exPill";pill.type="button";document.body.appendChild(pill);let selT="",selCtx="";
pill.addEventListener("pointerdown",e=>e.preventDefault());
pill.onclick=e=>{e.preventDefault();e.stopPropagation();const t=selT,c=selCtx;pill.style.display="none";try{getSelection().removeAllRanges();}catch(x){}save(t,c);};
function blockText(n){let el=n&&n.nodeType===3?n.parentElement:n;while(el&&el!==document.body&&(el.textContent||"").trim().length<20&&el.parentElement)el=el.parentElement;return el?(el.textContent||"").replace(/\s+/g," ").trim():"";}
function sentenceOf(text,w){if(!text)return w;const parts=text.match(/[^.!?。！？]+[.!?。！？]*/g)||[text];const lw=w.toLowerCase();return (parts.find(p=>p.toLowerCase().includes(lw))||text).trim().slice(0,400);}
document.addEventListener("selectionchange",()=>{const s=getSelection();const t=s&&s.toString().replace(/\s+/g," ").trim();
  const a=document.activeElement;if(!t||t.length<1||(a&&(a.tagName==="TEXTAREA"||a.tagName==="INPUT"))){pill.style.display="none";return;}
  selT=t;selCtx=sentenceOf(blockText(s.anchorNode),t);pill.textContent="⭐ Сохранить: «"+(t.length>28?t.slice(0,28)+"…":t)+"»";pill.style.display="block";});
/* ---------- 2) кнопка в подсказке слова ---------- */
let lastEl=null;addEventListener("pointerdown",e=>{if(!e.target.closest("#tip"))lastEl=e.target;},true);
const tip=document.getElementById("tip");
if(tip)new MutationObserver(()=>{if(tip.hidden||tip.querySelector(".exTip"))return;const b=tip.querySelector("b");if(!b||!lastEl)return;
  const w=b.textContent.trim();const ctx=sentenceOf(blockText(lastEl),w);const bt=document.createElement("button");bt.type="button";bt.className="exTip";
  bt.textContent=ctx&&ctx.length>w.length+2?"⭐ Всё предложение":"⭐ В выражения";bt.onclick=e=>{e.stopPropagation();tip.hidden=true;save(ctx&&ctx.length>w.length+2?ctx:w,ctx);};
  tip.appendChild(bt);}).observe(tip,{childList:true,attributes:true,attributeFilter:["hidden"]});
/* ---------- 3) вкладка ---------- */
let mode="list",q="",cardI=0,shown=false,deck=[];
function draw(){if(mode==="cards")return drawCards();const A=L(),f=q.toLowerCase();const arr=A.filter(x=>!f||(x.t+" "+x.ru).toLowerCase().includes(f));const kn=A.filter(x=>x.kn).length;
  R.innerHTML=`<div class="exh"><h2>⭐ Мои выражения</h2><p class="muted" style="margin:0;font-size:14px">Сохраняй всё, что понравилось: слово, фразу, предложение, кусок текста. <b>Выдели текст пальцем</b> — внизу появится «⭐ Сохранить». Или нажми на слово → «⭐ Всё предложение». Сохранено: ${A.length}${kn?`, выучено: ${kn}`:""}.</p></div>
   <div class="exAdd"><b>➕ Добавить своё</b><textarea id="exT" rows="2" placeholder="Выражение на ${LN} — можно голосом 🎤" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><input id="exR" placeholder="Перевод (можно пусто — переведу сама, если подключён ИИ)" autocomplete="off"><button class="btn" type="button" id="exA">Сохранить ⭐</button></div>
   ${A.length?`<div class="exTop"><button class="btn coral" type="button" id="exC">🃏 Учить карточками</button></div><input class="exS" id="exQ" placeholder="🔍 Поиск" value="${E(q)}">`:""}
   <div class="exList">${arr.map(x=>`<div class="exI ${x.kn?"kn":""}"><button class="sy" type="button" data-s="${x.id}" aria-label="Послушать">🔊</button><div><b>${E(x.t)}</b>${x.py?`<div class="py">${E(x.py)}</div>`:""}<div class="ru">${x.ru?E(x.ru):`<i>перевода нет — нажми ✏️</i>`}</div>${x.note?`<div class="src">💡 ${E(x.note)}</div>`:""}${x.ctx?`<div class="src">из: «${E(x.ctx)}»</div>`:""}<div class="src">${E(x.src||"")}${x.src?" · ":""}${E(x.d||"")}</div></div>
     <div class="ac"><button type="button" data-k="${x.id}">${x.kn?"↺":"✓"}</button><button type="button" data-e="${x.id}">✏️</button><button type="button" data-x="${x.id}">🗑</button></div></div>`).join("")||(A.length?`<p class="muted">Ничего не найдено.</p>`:"")}</div>`;
  const by=id=>L().find(x=>x.id===id);
  R.querySelector("#exA").onclick=()=>{const t=R.querySelector("#exT").value.trim(),ru=R.querySelector("#exR").value.trim();if(!t){R.querySelector("#exT").focus();return;}
    save(t,"").then(()=>{});const x=L().find(y=>y.t===t.replace(/\s+/g," "));if(x&&ru){x.ru=ru;persist();draw();}};
  const qq=R.querySelector("#exQ");if(qq)qq.oninput=()=>{q=qq.value;const p=qq.selectionStart;draw();const n=R.querySelector("#exQ");n.focus();try{n.setSelectionRange(p,p);}catch(e){}};
  const c=R.querySelector("#exC");if(c)c.onclick=()=>{deck=L().filter(x=>!x.kn);if(!deck.length)deck=L().slice();deck=deck.sort(()=>Math.random()-.5);cardI=0;shown=false;mode="cards";draw();scrollTo(0,0);};
  R.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const x=by(b.dataset.s);if(x)say(x.t);});
  R.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const x=by(b.dataset.k);if(!x)return;x.kn=x.kn?0:1;persist();draw();});
  R.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Точно?";return;}S.expr=L().filter(x=>x.id!==b.dataset.x);persist();draw();});
  R.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>{const x=by(b.dataset.e);if(!x)return;const card=b.closest(".exI");
    card.innerHTML=`<div style="grid-column:1/-1;display:grid;gap:8px"><textarea class="exS" rows="2" id="eT">${E(x.t)}</textarea><input class="exS" id="eR" placeholder="Перевод" value="${E(x.ru)}"><input class="exS" id="eP" placeholder="Транскрипция / пиньинь" value="${E(x.py)}"><div class="exTop"><button class="btn" type="button" id="eS">Сохранить</button><button class="btn ghost" type="button" id="eC">Отмена</button></div></div>`;
    card.querySelector("#eS").onclick=()=>{x.t=card.querySelector("#eT").value.trim()||x.t;x.ru=card.querySelector("#eR").value.trim();x.py=card.querySelector("#eP").value.trim();persist();draw();};
    card.querySelector("#eC").onclick=draw;});}
function drawCards(){if(cardI>=deck.length){R.innerHTML=`<div class="exCard"><div style="font-size:46px">🎉</div><b style="font-size:20px">Карточки пройдены: ${deck.length}</b><p class="muted">Что запомнила — отмечено ✓ и уходит из повторения.</p><button class="btn" type="button" id="cB">К списку</button></div>`;R.querySelector("#cB").onclick=()=>{mode="list";draw();};return;}
  const x=deck[cardI];
  R.innerHTML=`<div class="row between"><button class="btn ghost sm" type="button" id="cB">← Список</button><span class="pill">${cardI+1} из ${deck.length}</span></div>
   <div class="exCard"><div class="q">${E(x.t)}</div>${x.py?`<div style="color:#11979a">${E(x.py)}</div>`:""}<button class="say" type="button" id="cS" style="justify-self:center">🔊</button>
   ${shown?`<div class="a">${E(x.ru||"— перевода нет —")}</div>${x.note?`<div class="a" style="font-size:14px">💡 ${E(x.note)}</div>`:""}<div class="exTop"><button class="btn" type="button" id="cY">✓ Знаю</button><button class="btn ghost" type="button" id="cN">Ещё повторю</button></div>`
   :`<p class="muted" style="margin:0">Вспомни перевод и скажи вслух, потом открой</p><button class="btn" type="button" id="cO">Показать перевод</button>`}</div>`;
  R.querySelector("#cB").onclick=()=>{mode="list";draw();};R.querySelector("#cS").onclick=()=>say(x.t);
  const o=R.querySelector("#cO");if(o)o.onclick=()=>{shown=true;drawCards();};
  const y=R.querySelector("#cY");if(y)y.onclick=()=>{x.ok=(x.ok||0)+1;if(x.ok>=3)x.kn=1;persist();cardI++;shown=false;drawCards();};
  const n=R.querySelector("#cN");if(n)n.onclick=()=>{x.ok=0;persist();cardI++;shown=false;drawCards();};
  if(!shown)say(x.t);}
if(typeof MIC_F!=="undefined")MIC_F.exT={long:1,add:1};
if(typeof showTab==="function"){const _sh=showTab;showTab=function(t){_sh(t);if(t==="expr"){mode="list";draw();}else pill.style.display="none";};}
if(typeof TAB!=="undefined"&&TAB==="expr")draw();
})();
