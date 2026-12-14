/* Китайский: вкладка «Моя история». Диана пишет или говорит (🎤) по-китайски ТОЛЬКО словами, которые уже знает.
   ИИ-учитель проверяет каждую фразу: ✅ почему правильно (разбор «поездом» по ролям), ✏️ где ошибка, почему и как надо,
   и продолжает диалог теми же словами. Ответ учителя: 🔊 слушать, пиньинь вкл/выкл, перевод по нажатию, режим «только на слух». */
(function(){
if(typeof S==="undefined"||typeof ITEMS==="undefined")return;
const root=()=>document.getElementById("stRoot");if(!root())return;
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const css=document.createElement("style");css.textContent=`
.st-h{display:grid;gap:8px}.st-h h2{margin:0}.st-h p{margin:0;font-size:14.5px;color:var(--muted)}
.st-w{display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow:auto;padding:2px}
.st-w button{border:1.5px solid var(--line);background:var(--card);border-radius:12px;padding:4px 9px;font:inherit;font-size:13px;color:var(--ink)}
.st-w button b{font-size:18px;font-weight:600;margin-right:4px}
.st-top{display:flex;flex-wrap:wrap;gap:6px}
.st-top button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:7px 12px;font:inherit;font-weight:700;font-size:14px}
.st-top button.on{border-color:var(--turq);background:var(--turq-s);color:var(--turq)}
.st-log{display:grid;gap:10px}
.st-m{max-width:92%;padding:11px 13px;border-radius:18px;font-size:15.5px;line-height:1.45;word-break:break-word}
.st-m.me{justify-self:end;background:var(--blue,#1e5bd8);color:#fff;border-bottom-right-radius:6px;font-size:19px}
.st-m.t{justify-self:start;background:var(--card);border:1.5px solid var(--line);border-bottom-left-radius:6px;display:grid;gap:4px}
.st-m.t .py{color:var(--turq);font-size:14px}.st-m.t .hz{font-size:22px;font-weight:600}
.st-m.t .ru{color:var(--muted);font-size:14px}.st-m.t .ru.hid{filter:blur(5px);cursor:pointer}
.st-m.t.blind .hz,.st-m.t.blind .py{filter:blur(7px);cursor:pointer}
.st-m.ck{justify-self:stretch;max-width:100%;border:2px solid;display:grid;gap:6px}
.st-m.ck.ok{background:#e9f8ee;border-color:#9fd8ad;color:#1d4a2a}.st-m.ck.bad{background:#fff6dc;border-color:#e8c77a;color:#4f3c0c}.st-m.ck.q{background:#eef2fb;border-color:#b9c7ea;color:#1f2d55}
.st-m.ck .gd{font-size:21px;font-weight:700;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.st-m.ck ul{margin:0;padding-left:18px;display:grid;gap:3px}
.st-m.ck .lb{font-weight:800}
.st-m .say{flex:none}
.st-in{display:grid;gap:8px;position:sticky;bottom:0;background:var(--bg);padding:8px 0 4px}
.st-in textarea{width:100%;font:inherit;font-size:19px;padding:11px 12px;border-radius:14px;border:2px solid var(--line);background:var(--card);color:var(--ink);resize:vertical;min-height:64px}
.st-row{display:flex;gap:8px;flex-wrap:wrap}.st-row .btn{flex:1}
.st-sw{display:flex;gap:6px;flex-wrap:wrap}.st-sw button{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:5px 10px;font:inherit;font-size:13px;font-weight:700}
.st-sw button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
`;document.head.appendChild(css);

const TOPICS=[["me","🙋 О себе"],["work","✈️ Моя работа"],["day","☀️ Мой день"],["friends","👭 Подруги"],["food","🍜 Еда и кафе"],["free","💬 Свободно"]];
const TN={me:"о себе: имя, откуда, кто по профессии",work:"работа Дианы: турагент, круизы, туры, клиенты, отели",day:"обычный день: утро, работа, вечер, что ест и пьёт",friends:"подруги: встречи, кафе, разговоры",food:"еда, кафе, чай, заказ в ресторане",free:"любая тема, которую выберет Диана"};
function st(){S.story=S.story||{log:[],topic:"me",py:1,blind:0};return S.story;}
function known(){const ks=Object.keys(S.srs||{}).filter(k=>byKey[k]);
  const done=(typeof LESSONS!=="undefined"?LESSONS.filter(l=>S.done&&S.done[l.id]).flatMap(l=>l.keys||[]):[]).filter(k=>byKey[k]);
  return [...new Set(ks.concat(done))].map(k=>byKey[k]);}
const clean=t=>String(t||"").replace(/\s+/g,"");
function say(t){t=String(t||"");if(!t)return;const n=typeof norm==="function"?norm(t):t;
  if(typeof AUD!=="undefined"&&(AUD[n]||AUD["m|"+n])&&typeof play==="function"){play(t);return;}
  try{const u=new SpeechSynthesisUtterance(clean(t));u.lang="zh-CN";u.rate=.85;const v=speechSynthesis.getVoices().filter(x=>/^zh[-_]CN/i.test(x.lang));if(v.length)u.voice=v.find(x=>/google|natural|online|xiaoxiao/i.test(x.name))||v[0];speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
const sayBtn=t=>`<button class="say sm" type="button" data-sy="${E(t)}" aria-label="Слушать">🔊</button>`;
function train(parts){if(!Array.isArray(parts)||!parts.length||typeof chunksHTML!=="function")return "";
  const ok=parts.filter(p=>Array.isArray(p)&&p.length>=3).map(p=>[String(p[0]),String(p[1]),ROLES[p[2]]?p[2]:"X"]);return ok.length?chunksHTML(ok):"";}
function msgHTML(m,i){const s=st();
  if(m.me)return `<div class="st-m me">${E(m.me)}</div>`;
  if(m.ck){const c=m.ck,cls=c.ok===true?"ok":c.ok===false?"bad":"q";
    return `<div class="st-m ck ${cls}"><div class="lb">${c.ok===true?"✅ Правильно!":c.ok===false?"✏️ Есть ошибка — смотри, как надо":"💡 Ответ"}</div>
      ${c.good?`<div class="gd">${sayBtn(c.good)}<span>${E(c.good)}</span></div>${c.py?`<div style="color:var(--turq)">${E(c.py)}</div>`:""}${c.ru?`<div>${E(c.ru)}</div>`:""}`:""}
      ${train(c.parts)}
      ${(c.fix||[]).filter(Boolean).length?`<div><div class="lb">Ошибки и как правильно:</div><ul>${c.fix.filter(Boolean).map(x=>`<li>${E(x)}</li>`).join("")}</ul></div>`:""}
      ${c.why?`<div><span class="lb">${c.ok===true?"👍 Почему правильно: ":"🔎 Почему так: "}</span>${E(c.why)}</div>`:""}
      ${(c.unknown||[]).filter(Boolean).length?`<div style="font-size:14px">🆕 Слова не из выученных: ${c.unknown.map(E).join(", ")}</div>`:""}
      ${c.praise?`<div>${E(c.praise)}</div>`:""}</div>`;}
  if(m.t){const bl=s.blind?" blind":"";
    return `<div class="st-m t${bl}" data-i="${i}"><div style="display:flex;gap:8px;align-items:flex-start">${sayBtn(m.t)}<div style="display:grid;gap:2px">${s.py&&m.py?`<span class="py">${E(m.py)}</span>`:""}<span class="hz">${E(m.t)}</span></div></div>${m.ru?`<span class="ru hid" title="Нажми — перевод">${E(m.ru)}</span>`:""}</div>`;}
  if(m.sys)return `<div class="st-m ck q">${E(m.sys)}</div>`;return "";}
function draw(scroll){const r=root(),s=st(),K=known();
  r.innerHTML=`<div class="card st-h"><h2>📝 Моя история</h2><p>Пиши или говори 🎤 по-китайски <b>только словами, которые уже знаешь</b>. Учитель проверит каждую фразу: если правильно — объяснит почему (разбор «поездом»: кто → когда/где → действие → что); если ошибка — покажет где, почему и как надо. Потом продолжит разговор теми же словами: слушай 🔊, читай, отвечай.</p>
    <details><summary style="font-weight:700;cursor:pointer">📌 Мои слова: ${K.length}</summary><div class="st-w" style="margin-top:8px">${K.length?K.map(it=>`<button type="button" data-sy="${E(it.tr)}"><b>${E(clean(it.tr))}</b>${E(it.ru)}</button>`).join(""):`<span class="muted" style="font-size:14px">Пока пусто — пройди первый урок в «Пути», и слова появятся здесь.</span>`}</div></details>
    <div class="st-top">${TOPICS.map(([k,n])=>`<button type="button" data-tp="${k}" class="${s.topic===k?"on":""}">${n}</button>`).join("")}</div>
    <div class="st-sw"><button type="button" id="stPy" class="${s.py?"on":""}">пиньинь</button><button type="button" id="stBl" class="${s.blind?"on":""}">🙈 только на слух</button>${s.log.length?`<button type="button" id="stNew">↺ начать заново</button>`:""}</div></div>
    <div class="st-log" id="stLog">${s.log.length?s.log.map(msgHTML).join(""):`<div class="st-m ck q">Выбери тему сверху — учитель начнёт разговор. Или сразу напиши первую фразу о себе, например: 我 是 迪安娜 。</div>`}</div>
    <div class="st-in"><textarea id="stIn" rows="2" placeholder="Пиши по-китайски (иероглифы или пиньинь) или нажми 🎤…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
    <div class="st-row"><button class="btn" type="button" id="stGo">Отправить и проверить ✓</button></div></div>`;
  r.querySelectorAll("[data-sy]").forEach(b=>b.onclick=e=>{e.stopPropagation();say(b.dataset.sy);});
  r.querySelectorAll(".ru.hid").forEach(x=>x.onclick=()=>x.classList.remove("hid"));
  r.querySelectorAll(".st-m.t.blind").forEach(x=>x.onclick=()=>x.classList.remove("blind"));
  r.querySelectorAll("[data-tp]").forEach(b=>b.onclick=()=>{s.topic=b.dataset.tp;persist();open();});
  r.querySelector("#stPy").onclick=()=>{s.py=s.py?0:1;persist();draw();};
  r.querySelector("#stBl").onclick=()=>{s.blind=s.blind?0:1;persist();draw();};
  const nw=r.querySelector("#stNew");if(nw)nw.onclick=()=>{if(!nw.dataset.s){nw.dataset.s=1;nw.textContent="Точно стереть?";return;}s.log=[];persist();draw();};
  r.querySelector("#stGo").onclick=send;
  r.querySelector("#stIn").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();send();}});
  if(typeof micAttach==="function")setTimeout(micAttach,0);
  if(scroll){const l=r.querySelector("#stLog").lastElementChild;if(l)l.scrollIntoView({block:"end",behavior:"smooth"});}}
if(typeof MIC_F!=="undefined")MIC_F.stIn={long:1,add:1};
const AI=()=>typeof sample!=="undefined"&&sample?sample:(window.__AI||null);
const errText=e=>e&&e.code==="nokey"?"ИИ-учитель ещё не подключён: Учёба → ⚙ Настройки → «ИИ-учитель» (вставь ключ). Твоя фраза сохранена.":e&&e.code==="rate_limited"?"Слишком часто — подожди минутку и отправь ещё раз.":e&&e.code==="offline"?"Нет интернета — проверка работает онлайн. Фраза сохранена.":"Сейчас проверка недоступна, попробуй ещё раз чуть позже.";
const wordsList=()=>known().map(it=>clean(it.tr)+" — "+it.ru).join("; ").slice(0,3500);
const rolesTxt=()=>Object.entries(ROLES).map(([k,v])=>k+" = "+v[0]).join(", ");
const ABOUT="Диана — 24 года, турагент из Бишкека (Кыргызстан): продаёт круизы, туры, авиабилеты, строит команду; любит путешествия, учит китайский с нуля (A1), родной язык русский.";
function hist(){return st().log.slice(-12).map(m=>m.me?"Диана: "+m.me:m.t?"Учитель: "+m.t:"").filter(Boolean).join("\n");}
async function open(){const s=st(),ai=AI();
  if(!ai){s.log.push({sys:errText({code:"nokey"})});persist();draw(true);return;}
  s.log.push({sys:"Тема: "+TN[s.topic]});draw(true);
  try{const r=await ai.json(`Ты добрый учитель китайского. ${ABOUT}
Слова, которые Диана УЖЕ знает: ${wordsList()||"(почти ничего: 你好, 我, 是, 迪安娜)"}
Начни короткий разговор на тему: ${TN[s.topic]}. Одна фраза-вопрос по-китайски (упрощённые иероглифы, слова через пробел), 3–8 слов, ТОЛЬКО из её слов (плюс 吗/呢/你/我/是/很/的/不 при необходимости).
Ответ строго JSON: {"t":"фраза по-китайски, слова через пробел","py":"пиньинь с тонами","ru":"перевод"}`,{modelTier:"quick",cache:false});
    if(r&&r.t){s.log.push({t:r.t,py:r.py||"",ru:r.ru||""});persist();draw(true);if(!s.blind||1)say(r.t);}}
  catch(e){s.log.push({sys:errText(e)});persist();draw(true);}}
let busy=false;
async function send(){if(busy)return;const r=root(),ta=r.querySelector("#stIn"),v=ta.value.trim();if(!v){ta.focus();return;}
  const s=st();s.log.push({me:v});ta.value="";persist();draw(true);
  const ai=AI();if(!ai){s.log.push({sys:errText({code:"nokey"})});persist();draw(true);return;}
  busy=true;const bt=r.querySelector("#stGo");bt.disabled=true;bt.textContent="⏳ учитель проверяет…";
  try{const x=await ai.json(`Ты точный и добрый учитель китайского (A1). ${ABOUT}
Слова, которые Диана УЖЕ знает: ${wordsList()||"(мало слов)"}
Тема разговора: ${TN[s.topic]}.
Переписка до этого:
${hist()}
Новое сообщение Дианы: «${v}» (может быть иероглифами, пиньинем, с ошибками, или вопрос по-русски).
1) Если это фраза на китайском или пиньинь — проверь МАКСИМАЛЬНО внимательно: порядок слов (кто → когда/где → действие → что), служебные слова (是, 很, 吗, 不/没, 的, 在), выбор слов, тоны в пиньине если она писала пиньинем, смысл.
   Если правильно — объясни ПОЧЕМУ правильно: какое правило сработало и почему каждое слово стоит на своём месте.
   Если есть ошибки — для каждой: «было → надо — почему» очень просто по-русски.
   Разбери правильный вариант на части-вагоны с ролями: ${rolesTxt()}.
   Отметь слова, которых нет в её выученных.
2) Если это вопрос по-русски — ответь коротко (ok=null), с примером из её слов.
3) Продолжи разговор: следующая короткая реплика учителя по-китайски ТОЛЬКО из её слов (3–8 слов), лучше вопрос, чтобы она ответила.
Ответ строго JSON: {"ok":true|false|null,"good":"правильный вариант её фразы иероглифами, слова через пробел (пусто если вопрос)","py":"пиньинь правильного варианта","ru":"перевод правильного варианта","parts":[["слово","перевод","S|P|V|O|Q|N|X"]],"fix":["было → надо — почему"],"why":"1–3 предложения по-русски: почему правильно / почему так надо, по правилу","unknown":["слова не из выученных"],"praise":"1 короткая фраза похвалы или поддержки","t":"следующая реплика учителя по-китайски, слова через пробел","tpy":"её пиньинь","tru":"перевод"}`,{cache:false});
    s.log.push({ck:{ok:x.ok===true?true:x.ok===false?false:null,good:x.good||"",py:x.py||"",ru:x.ru||"",parts:x.parts||[],fix:Array.isArray(x.fix)?x.fix:[],why:x.why||"",unknown:Array.isArray(x.unknown)?x.unknown:[],praise:x.praise||""}});
    if(x.ok===true&&typeof addXp==="function")try{addXp(3)}catch(e){}
    if(typeof chime==="function"&&x.ok!==null)try{chime(x.ok===true)}catch(e){}
    if(x.t)s.log.push({t:x.t,py:x.tpy||"",ru:x.tru||""});
    if(s.log.length>120)s.log.splice(0,s.log.length-120);
    persist();draw(true);if(x.t)setTimeout(()=>say(x.t),700);}
  catch(e){s.log.push({sys:errText(e)});persist();draw(true);}
  busy=false;}
function onShow(){draw(true);}
document.querySelectorAll('#tabbar button[data-t="story"]').forEach(b=>b.addEventListener("click",()=>setTimeout(onShow,0)));
draw();
})();
