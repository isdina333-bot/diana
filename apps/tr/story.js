/* Все языки (EN/TR/ZH/KO): вкладка «Моя история» v3. Язык берётся из GL_LANG приложения.
   Можно писать смесью: что знаешь — на языке, что не знаешь — по-русски или латиницей/пиньинем; учитель поймёт и соберёт правильно.
   Диалоги с ИИ-учителем сохраняются (история, продолжить / новый диалог).
   Каждое слово — и у учителя, и в ответах Дианы — нажимается: перевод, пиньинь, иероглифы и ключи.
   Учитель всегда объясняет, ПОЧЕМУ правильно или неправильно. «💡 Как ответить?» — 3 варианта ответа. */
(function(){
if(typeof S==="undefined"||typeof ITEMS==="undefined")return;
const root=()=>document.getElementById("stRoot");if(!root())return;
const LG=typeof GL_LANG!=="undefined"?GL_LANG:"китайский";
const L=({"китайский":{c:"zh",in:"по-китайски",na:"китайском",tl:"пиньинь",tlj:"пиньинь с тонами",spk:"zh-CN",script:"упрощённые иероглифы, слова через пробел",gram:"порядок слов (кто → когда/где → действие → что), служебные слова (是, 很, 吗, 不/没, 的, 在), выбор слов, тоны если писала пиньинем",ex:"我 是 迪安娜 。",mix:"我 喜欢 пить 茶",lat:"пиньинем"},
 "английский":{c:"en",in:"по-английски",na:"английском",tl:"транскрипция",tlj:"произношение русскими буквами",spk:"en-US",script:"обычное английское письмо",gram:"порядок слов (подлежащее → глагол → дополнение → где/когда), am/is/are, артикли a/an/the, время глагола, -s в 3-м лице, предлоги",ex:"I am Diana.",mix:"I work в турагентстве",lat:"латиницей"},
 "турецкий":{c:"tr",in:"по-турецки",na:"турецком",tl:"произношение",tlj:"произношение русскими буквами",spk:"tr-TR",script:"турецкая латиница с ç ş ğ ı ö ü",gram:"порядок слов (глагол в конце), окончания и аффиксы (падежи, -ım/-sın/-dır, мн.ч. -lar/-ler), гармония гласных, время глагола",ex:"Ben Diana.",mix:"Ben turizm в агентстве çalışıyorum",lat:"латиницей без турецких букв"},
 "корейский":{c:"ko",in:"по-корейски",na:"корейском",tl:"чтение",tlj:"чтение русскими буквами",spk:"ko-KR",script:"хангыль, слова через пробел",gram:"порядок слов (глагол в конце), частицы (은/는, 이/가, 을/를, 에, 에서), окончания вежливости (-요, -ㅂ니다), время глагола",ex:"저는 디아나예요.",mix:"저는 работаю 여행사에서",lat:"латиницей (романизацией)"}})[LG]||{c:"zh",in:"по-китайски",na:"китайском",tl:"пиньинь",tlj:"пиньинь",spk:"zh-CN",script:"",gram:"",ex:"",mix:"",lat:"латиницей"};
const ZH=L.c==="zh";
const TD=ZH?"ИЕРОГЛИФАМИ (не пиньинем!), слова через пробел":L.in+" ("+L.script+")";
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
.st-m.me{justify-self:end;background:var(--blue,#1e5bd8);color:#fff;border-bottom-right-radius:6px;font-size:20px}
.st-m.me .wd{border-bottom-color:rgba(255,255,255,.55)}
.st-m.t{justify-self:start;background:var(--card);border:1.5px solid var(--line);border-bottom-left-radius:6px;display:grid;gap:4px}
.st-m.t .py{color:var(--turq);font-size:14px}.st-m.t .hz{font-size:23px;font-weight:600}
.st-m.t .ru{color:var(--muted);font-size:14px}.st-m.t .ru.hid{filter:blur(5px);cursor:pointer}
.st-m.t.blind .hz,.st-m.t.blind .py{filter:blur(7px);cursor:pointer}
.st-m.ck{justify-self:stretch;max-width:100%;border:2px solid;display:grid;gap:6px}
.st-m.ck.ok{background:#e9f8ee;border-color:#9fd8ad;color:#1d4a2a}.st-m.ck.bad{background:#fff6dc;border-color:#e8c77a;color:#4f3c0c}.st-m.ck.q{background:#eef2fb;border-color:#b9c7ea;color:#1f2d55}
.st-m.ck .gd{font-size:22px;font-weight:700;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.st-m.ck ul{margin:0;padding-left:18px;display:grid;gap:3px}
.st-m.ck .lb{font-weight:800}
.st-m.hn{justify-self:stretch;max-width:100%;background:#fff8e6;border:2px dashed #e8c77a;color:#4f3c0c;display:grid;gap:8px}
.st-v{background:#fff;border:1.5px solid #f0dca8;border-radius:14px;padding:9px 11px;display:grid;gap:3px}
.st-v .hz{font-size:21px;font-weight:600;color:#1b1f2a}.st-v .py{color:#0f8c8c;font-size:14px}.st-v .ru{font-size:14px;color:#5a5f6c}
.st-v .act{display:flex;gap:6px;margin-top:4px;flex-wrap:wrap}.st-v .act button{border:0;border-radius:10px;padding:6px 10px;font:inherit;font-size:13.5px;font-weight:700;background:#1239d8;color:#fff}
.st-v .act button.g{background:#eef2fb;color:#1239d8}
.st-m .say{flex:none}
.wd{cursor:pointer;border-bottom:2px dotted rgba(15,140,140,.55);padding:0 1px;border-radius:4px}
.wd:active,.wd.on{background:rgba(255,214,90,.55)}
.st-wait{justify-self:start;background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:10px 14px;font-size:15px;color:var(--muted)}
.st-wait i{display:inline-block;animation:stb 1s infinite;font-style:normal}.st-wait i:nth-child(2){animation-delay:.15s}.st-wait i:nth-child(3){animation-delay:.3s}
@keyframes stb{0%,60%,100%{opacity:.25}30%{opacity:1}}
.st-in{display:grid;gap:8px;position:sticky;bottom:0;background:var(--bg);padding:8px 0 74px}
.st-in textarea{width:100%;font:inherit;font-size:19px;padding:11px 12px;border-radius:14px;border:2px solid var(--line);background:var(--card);color:var(--ink);resize:vertical;min-height:64px}
.st-row{display:flex;gap:8px;flex-wrap:wrap}.st-row .btn{flex:1}
.st-sw{display:flex;gap:6px;flex-wrap:wrap}.st-sw button{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:6px 10px;font:inherit;font-size:13.5px;font-weight:700}
.st-sw button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.st-sw button.new{background:#1239d8;color:#fff;border-color:#1239d8}
.st-list{display:grid;gap:8px}
.st-it{background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:11px 13px;display:grid;gap:4px}
.st-it.cur{border-color:var(--turq)}
.st-it .h{display:flex;justify-content:space-between;gap:8px;font-weight:800}.st-it .h span{font-weight:600;color:var(--muted);font-size:13px}
.st-it .p{font-size:16px}.st-it .act{display:flex;gap:6px;margin-top:4px}
.st-it .act button{border:0;border-radius:10px;padding:7px 12px;font:inherit;font-size:14px;font-weight:700;background:#1239d8;color:#fff}
.st-it .act button.d{background:#f3e3e3;color:#a33}
#stPop{position:fixed;left:0;right:0;bottom:0;z-index:70;background:#fff;color:#0b0f1a;border-radius:22px 22px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.25);padding:16px 18px calc(18px + env(safe-area-inset-bottom,0px));max-height:70vh;overflow:auto;display:grid;gap:10px;max-width:680px;margin:0 auto}
#stPopBg{position:fixed;inset:0;z-index:69;background:rgba(10,14,26,.35)}
#stPop .w{display:flex;align-items:center;gap:12px}#stPop .w b{font-size:40px;font-weight:600;line-height:1.1}
#stPop .py{color:#0f8c8c;font-size:17px;font-weight:700}#stPop .ru{font-size:17px}
#stPop .chs{display:grid;gap:6px}#stPop .ch{display:flex;gap:10px;align-items:center;background:#f4f6fb;border-radius:12px;padding:7px 10px;font-size:14.5px}
#stPop .ch b{font-size:28px;font-weight:600;min-width:34px;text-align:center}
#stPop .k{font-size:13px;color:#6a4b00;background:#fff3cf;border-radius:8px;padding:2px 7px;margin-top:2px;display:inline-block}
#stPop button.x{border:0;border-radius:12px;padding:10px;font:inherit;font-weight:800;background:#eef2fb;color:#1239d8}
#stPop button.ask{border:0;border-radius:12px;padding:10px;font:inherit;font-weight:800;background:#1239d8;color:#fff}
#stPop .say{border:0;background:#eef2fb;border-radius:12px;font-size:20px;padding:6px 10px}
`;document.head.appendChild(css);

const TOPICS=[["me","🙋 О себе"],["work","✈️ Моя работа"],["day","☀️ Мой день"],["friends","👭 Подруги"],["food","🍜 Еда и кафе"],["free","💬 Свободно"]];
const TOPN=Object.fromEntries(TOPICS);
const TN0={me:"о себе: имя, откуда, кто по профессии",work:"работа Дианы: турагент, круизы, туры, клиенты, отели",day:"обычный день: утро, работа, вечер, что ест и пьёт",friends:"подруги: встречи, кафе, разговоры",food:"еда, кафе, чай, заказ в ресторане",free:"любая тема или ситуация, которую выберет Диана"};

/* ---------- хранилище диалогов: localStorage + облако (отдельный документ app/story) ---------- */
const TN=TN0;
function prefs(){S.story=S.story||{topic:"me",py:1,blind:0};return S.story;}
const LS=L.c+"-story";
let D=(()=>{try{return JSON.parse(localStorage.getItem(LS)||"null")}catch(e){return null}})()||{chats:[],cur:null,gl:{}};
D.chats=D.chats||[];D.gl=D.gl||{};
(function migrate(){const p=prefs();if(Array.isArray(p.log)&&p.log.length){D.chats.unshift({id:"c"+Date.now(),topic:p.topic||"me",ts:Date.now(),log:p.log});D.cur=D.chats[0].id;}if(p.log){delete p.log;try{persist()}catch(e){}}})();
let dbRef=null,saveT=0;
function trim(){D.chats.sort((a,b)=>b.ts-a.ts);if(D.chats.length>40)D.chats.length=40;
  D.chats.forEach(c=>{if(c.log.length>160)c.log.splice(0,c.log.length-160);});
  let n=JSON.stringify(D).length;if(n>850000){for(let i=D.chats.length-1;i>=0&&n>850000;i--){D.chats[i].log.forEach(m=>{if(m.ck)delete m.ck.parts;delete m.hint;});n=JSON.stringify(D).length;}}
  const g=Object.keys(D.gl);if(g.length>1500)g.slice(0,g.length-1500).forEach(k=>delete D.gl[k]);}
function save(){trim();try{localStorage.setItem(LS,JSON.stringify(D))}catch(e){}
  if(dbRef){clearTimeout(saveT);saveT=setTimeout(()=>{try{dbRef.doc("app/story").set(JSON.parse(JSON.stringify(D))).catch(()=>{})}catch(e){}},1200);}}
function mergeCloud(v){if(!v||!Array.isArray(v.chats))return false;let ch=false;const m=new Map(D.chats.map(c=>[c.id,c]));
  v.chats.forEach(c=>{const h=m.get(c.id);if(!h||(c.ts||0)>(h.ts||0)){m.set(c.id,c);ch=true;}});
  D.chats=[...m.values()];Object.assign(D.gl,v.gl||{});if(!D.cur&&v.cur)D.cur=v.cur;return ch;}
try{if(window.claude&&claude.use)claude.use("db").then(db=>{if(!db)return;dbRef=db;return db.doc("app/story").get().then(s=>{if(s.exists&&mergeCloud(s.data())){save();if(!busy)draw();}else save();});}).catch(()=>{});}catch(e){}

function chat(){let c=D.chats.find(x=>x.id===D.cur);if(!c){c={id:"c"+Date.now(),topic:prefs().topic||"me",ts:Date.now(),log:[]};D.chats.unshift(c);D.cur=c.id;}return c;}
function newChat(topic){const c={id:"c"+Date.now(),topic:topic||prefs().topic||"me",ts:Date.now(),log:[]};D.chats.unshift(c);D.cur=c.id;prefs().topic=c.topic;save();try{persist()}catch(e){}return c;}
function push(m,c){c=c||chat();c.log.push(m);c.ts=Date.now();save();}

/* ---------- словарь: слово → [пиньинь, перевод] ---------- */
const clean=t=>String(t||"").replace(/[\s　]+/g,"");
const isHan=c=>ZH&&/[㐀-鿿]/.test(c);
const ITW=new Map();ITEMS.forEach(it=>{const w=ZH?clean(it.tr):String(it.tr||"").trim().toLowerCase().replace(/[.!?,]+$/,"");if(w&&!ITW.has(w))ITW.set(w,[it.pr||"",it.ru||""]);});
const KM=new Map();try{(ZH&&window.KEYS214||[]).forEach(k=>{KM.set(k[1],k);String(k[2]||"").split(/[,\s]+/).filter(Boolean).forEach(v=>{if(!KM.has(v))KM.set(v,k);});});}catch(e){}
function addGloss(arr){(Array.isArray(arr)?arr:[]).forEach(g=>{if(Array.isArray(g)&&g[0]&&g[2]){const w=String(g[0]).trim();D.gl[w]=[String(g[1]||""),String(g[2]||"")];const cw=clean(w);if(cw!==w)D.gl[cw]=D.gl[w];const lw=w.toLowerCase();if(lw!==w)D.gl[lw]=D.gl[w];}});}
function charInfo(c){const ch=ZH&&typeof CHARS!=="undefined"&&CHARS[c];if(ch)return Array.isArray(ch)?[ch[0],ch[1]]:["",String(ch)];
  if(D.gl[c])return D.gl[c];if(ITW.has(c))return ITW.get(c);const k=KM.get(c);if(k)return [k[3],k[4]];return null;}
function look(w){w=String(w||"").trim();const cw=clean(w),lw=cw.toLowerCase();return D.gl[w]||D.gl[cw]||D.gl[lw]||ITW.get(cw)||ITW.get(lw)||(ZH&&cw.length===1&&charInfo(cw))||null;}
function knownWord(w){return !!(D.gl[w]||ITW.has(w)||(w.length===1&&charInfo(w)));}
/* делим текст на слова: по пробелам, а слитный текст — по словарю (самое длинное совпадение) */
function seg(s){const out=[];let i=0;while(i<s.length){let L=Math.min(4,s.length-i),hit=1;for(;L>1;L--){if(knownWord(s.substr(i,L))){hit=L;break;}}out.push(s.substr(i,hit));i+=hit;}return out;}
function wdHTML(text){const t=String(text||"");
  return t.split(/(\s+)/).map(tok=>{if(!tok)return "";if(/^\s+$/.test(tok))return " ";
    const parts=[];let buf="",han=null;
    for(const ch of tok){const h=isHan(ch);if(han===null||h===han)buf+=ch;else{parts.push([buf,han]);buf=ch;}han=h;}if(buf)parts.push([buf,han]);
    return parts.map(([p,h])=>{if(h)return seg(p).map(w=>`<span class="wd" data-w="${E(w)}">${E(w)}</span>`).join("");
      const core=p.replace(/^[^\p{L}]+|[^\p{L}'’-]+$/gu,"").replace(/^['’-]+|['’-]+$/g,"");if(core&&/\p{L}/u.test(core)){const k=p.indexOf(core);return E(p.slice(0,k))+`<span class="wd" data-w="${E(core)}">${E(core)}</span>`+E(p.slice(k+core.length));}
      return E(p);}).join("");}).join("");}

/* ---------- всплывающая карточка слова ---------- */
function closePop(){const a=document.getElementById("stPop"),b=document.getElementById("stPopBg");if(a)a.remove();if(b)b.remove();document.querySelectorAll(".wd.on").forEach(x=>x.classList.remove("on"));}
function pop(w,el){closePop();if(el)el.classList.add("on");const info=look(w),chars=[...clean(w)].filter(isHan);
  const bg=document.createElement("div");bg.id="stPopBg";bg.onclick=closePop;document.body.appendChild(bg);
  const p=document.createElement("div");p.id="stPop";
  const chHTML=chars.length>1||(chars.length===1&&KM.get(chars[0]))?`<div class="chs">${chars.map(c=>{const ci=charInfo(c),k=KM.get(c);
      return `<div class="ch"><b>${E(c)}</b><div>${ci?`<span style="color:#0f8c8c;font-weight:700">${E(ci[0])}</span> — ${E(ci[1])}`:`<span style="color:#888">значение спросим у учителя</span>`}${k?`<br><span class="k">ключ №${k[0]} ${E(k[1])} — ${E(k[4])} ${E(k[5]||"")}</span>`:""}</div></div>`;}).join("")}</div>`:"";
  p.innerHTML=`<div class="w"><b>${E(w)}</b>${canSay(w)?`<button class="say" type="button" data-sy="${E(ZH?clean(w):w)}">🔊</button>`:""}</div>
    ${info?`${info[0]&&info[0]!==w?`<div class="py">${E(info[0])}</div>`:""}<div class="ru">${E(info[1])}</div>`:`<div class="ru" style="color:#888">Этого слова пока нет в словаре.</div>`}
    ${chHTML}
    ${info&&!chars.some(c=>!charInfo(c))?"":`<button class="ask" type="button" id="stAsk">🤖 Спросить учителя, что это значит</button>`}
    <button class="x" type="button" id="stPx">Закрыть</button>`;
  document.body.appendChild(p);
  p.querySelector("#stPx").onclick=closePop;const sb=p.querySelector("[data-sy]");if(sb)sb.onclick=()=>say(sb.dataset.sy);
  const ab=p.querySelector("#stAsk");if(ab)ab.onclick=async()=>{const ai=AI();if(!ai){ab.textContent="ИИ-учитель не подключён (⚙ Настройки)";return;}
    ab.disabled=true;ab.textContent="⏳ спрашиваю…";
    try{const r=await ai.json(`Язык: ${LG}, ученица — начинающая. Объясни слово «${w}» (может быть на ${L.na}, ${L.lat}, по-русски или с ошибкой). Если оно русское — скажи, как это будет на ${L.na}. Ответ строго JSON: {"hz":"как пишется на ${L.na}","py":"${L.tlj}","ru":"перевод на русский, коротко"${ZH?`,"chars":[["иероглиф","пиньинь","значение"]]`:""}}`);
      addGloss([[w,(r.hz&&r.hz!==w?r.hz+" · ":"")+(r.py||""),r.ru]]);if(r.hz&&r.hz!==w)addGloss([[r.hz,r.py,r.ru]]);addGloss(r.chars||[]);save();pop(w);}
    catch(e){ab.disabled=false;ab.textContent="Не получилось — нажми ещё раз";}};
  if(canSay(w))say(ZH?clean(w):w);}
function canSay(w){return ZH?[...w].some(isHan):!/[а-яё]/i.test(w);}

/* ---------- звук ---------- */
function say(t){t=String(t||"");if(!t)return;const n=typeof norm==="function"?norm(t):t;if(!/\p{L}/u.test(t))return;
  if(typeof AUD!=="undefined"&&(AUD[n]||AUD["m|"+n])&&typeof play==="function"){play(t);return;}
  try{const u=new SpeechSynthesisUtterance(ZH?clean(t):t);u.lang=L.spk;u.rate=.85;const v=speechSynthesis.getVoices().filter(x=>x.lang.replace("_","-").toLowerCase().startsWith(L.spk.toLowerCase().slice(0,2)));if(v.length)u.voice=v.find(x=>x.lang.replace("_","-")===L.spk&&/google|natural|online|xiaoxiao|samantha|yelda|yuna/i.test(x.name))||v.find(x=>x.lang.replace("_","-")===L.spk)||v[0];speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
const sayBtn=t=>`<button class="say sm" type="button" data-sy="${E(t)}" aria-label="Слушать">🔊</button>`;
function train(parts){if(!Array.isArray(parts)||!parts.length||typeof chunksHTML!=="function"||typeof ROLES==="undefined")return "";
  const ok=parts.filter(p=>Array.isArray(p)&&p.length>=3).map(p=>[String(p[0]),String(p[1]),ROLES[p[2]]?p[2]:"X"]);return ok.length?chunksHTML(ok):"";}
function known(){const ks=Object.keys(S.srs||{}).filter(k=>byKey[k]);
  const done=(typeof LESSONS!=="undefined"?LESSONS.filter(l=>S.done&&S.done[l.id]).flatMap(l=>l.keys||[]):[]).filter(k=>byKey[k]);
  return [...new Set(ks.concat(done))].map(k=>byKey[k]);}

/* ---------- отрисовка ---------- */
let view="chat",busy=false,busyT0=0,busyTxt="",tick=0,draft="";
function msgHTML(m,i){const p=prefs();
  if(m.me)return `<div class="st-m me">${wdHTML(m.me)}</div>`;
  if(m.ck){const c=m.ck,cls=c.ok===true?"ok":c.ok===false?"bad":"q";
    return `<div class="st-m ck ${cls}"><div class="lb">${c.ok===true?"✅ Правильно!":c.ok===false?"✏️ Есть ошибка — смотри, как надо":"💡 Ответ учителя"}</div>
      ${c.mean?`<div><span class="lb">Ты написала: </span>${E(c.mean)}</div>`:""}
      ${c.good?`<div class="gd">${sayBtn(c.good)}<span>${wdHTML(c.good)}</span></div>${c.py?`<div style="color:var(--turq)">${E(c.py)}</div>`:""}${c.ru?`<div>${E(c.ru)}</div>`:""}`:""}
      ${train(c.parts)}
      ${(c.say||[]).length?`<div><div class="lb">🧩 Как сказать то, что ты написала по-русски / не так:</div><ul>${c.say.map(a=>`<li><b>${E(a[0])}</b> → <span style="font-size:18px">${wdHTML(a[1]||"")}</span>${a[2]?` — ${E(a[2])}`:""}</li>`).join("")}</ul></div>`:""}
      ${(c.fix||[]).filter(Boolean).length?`<div><div class="lb">Ошибки и как правильно:</div><ul>${c.fix.filter(Boolean).map(x=>`<li>${E(x)}</li>`).join("")}</ul></div>`:""}
      ${c.why?`<div><span class="lb">${c.ok===true?"👍 Почему правильно: ":c.ok===false?"🔎 Почему так: ":"📘 "}</span>${E(c.why)}</div>`:""}
      ${(c.unknown||[]).filter(Boolean).length?`<div style="font-size:14px">🆕 Слова не из выученных: ${c.unknown.map(x=>wdHTML(x)).join(", ")}</div>`:""}
      ${c.praise?`<div>${E(c.praise)}</div>`:""}</div>`;}
  if(m.t){const bl=p.blind?" blind":"";
    return `<div class="st-m t${bl}"><div style="display:flex;gap:8px;align-items:flex-start">${sayBtn(m.t)}<div style="display:grid;gap:2px">${p.py&&m.py?`<span class="py">${E(m.py)}</span>`:""}<span class="hz">${wdHTML(m.t)}</span></div></div>${m.ru?`<span class="ru hid" title="Нажми — перевод">${E(m.ru)}</span>`:""}</div>`;}
  if(m.hint)return `<div class="st-m hn"><div class="lb" style="font-weight:800">💡 Как можно ответить</div>${m.hint.map((v,j)=>`<div class="st-v"><div style="display:flex;gap:8px;align-items:center">${sayBtn(v.t)}<span class="hz">${wdHTML(v.t)}</span></div>${p.py&&v.py?`<span class="py">${E(v.py)}</span>`:""}<span class="ru">${E(v.ru||"")}</span>${v.why?`<span class="ru" style="font-size:13px">📘 ${E(v.why)}</span>`:""}<div class="act"><button type="button" data-take="${i}:${j}">✍️ Взять в ответ</button><button type="button" class="g" data-send="${i}:${j}">Отправить так</button></div></div>`).join("")}<div style="font-size:13.5px">Можно взять вариант и поменять слова под себя — или написать свой ответ.</div></div>`;
  if(m.sys)return `<div class="st-m ck q">${E(m.sys)}</div>`;return "";}
function listHTML(){const cs=[...D.chats].filter(c=>c.log.some(m=>m.me||m.t)).sort((a,b)=>b.ts-a.ts);
  const dt=ts=>{const d=new Date(ts);return d.toLocaleDateString("ru-RU",{day:"numeric",month:"short"})+" "+d.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});};
  return `<div class="card st-h"><h2>🗂 Мои диалоги</h2><p>Все переписки с учителем сохраняются. Нажми «Продолжить», чтобы вернуться в разговор, или начни новый.</p>
    <div class="st-sw"><button type="button" class="new" id="stNew2">＋ Новый диалог</button><button type="button" id="stBack">← Назад к разговору</button></div></div>
    <div class="st-list">${cs.length?cs.map(c=>{const me=c.log.filter(m=>m.me).length,last=[...c.log].reverse().find(m=>m.me||m.t);
      return `<div class="st-it${c.id===D.cur?" cur":""}"><div class="h">${E(TOPN[c.topic]||"💬 Диалог")}<span>${dt(c.ts)}</span></div>
        <div class="p">${last?E(last.me||last.t):""}</div><div style="font-size:13px;color:var(--muted)">твоих фраз: ${me}</div>
        <div class="act"><button type="button" data-open="${c.id}">Продолжить →</button><button type="button" class="d" data-del="${c.id}">Удалить</button></div></div>`;}).join(""):`<div class="st-m ck q">Пока нет сохранённых диалогов.</div>`}</div>`;}
function draw(scroll){const r=root();if(!r)return;closePop();
  if(view==="list"){r.innerHTML=listHTML();
    r.querySelector("#stNew2").onclick=()=>{if(busy)return;newChat();view="chat";draw();open();};
    r.querySelector("#stBack").onclick=()=>{view="chat";draw(true);};
    r.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>{if(busy)return;D.cur=b.dataset.open;const c=chat();prefs().topic=c.topic;save();view="chat";draw(true);});
    r.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{if(!b.dataset.s){b.dataset.s=1;b.textContent="Точно удалить?";return;}D.chats=D.chats.filter(c=>c.id!==b.dataset.del);if(D.cur===b.dataset.del)D.cur=null;save();draw();});
    return;}
  const p=prefs(),c=chat(),K=known(),nSaved=D.chats.filter(x=>x.log.some(m=>m.me||m.t)).length;
  r.innerHTML=`<div class="card st-h"><h2>📝 Моя история</h2><p>Пиши или говори 🎤 ${L.in}. <b>Не знаешь слово — пиши его по-русски или ${L.lat}</b>, прямо внутри фразы (например: ${E(L.mix)}) — учитель поймёт, соберёт правильный вариант и объяснит. Учитель проверит и объяснит, <b>почему правильно</b> или где ошибка, и продолжит разговор. <b>Нажми на любое слово</b> — своё или учителя — увидишь перевод, иероглифы и ключи. Не знаешь, что ответить, — жми «💡 Как ответить?». Можно написать мысль целиком по-русски — учитель покажет, как это сказать ${L.in} и почему так. Или опиши ситуацию («я в кафе, заказываю чай») — учитель начнёт такой диалог.</p>
    <details><summary style="font-weight:700;cursor:pointer">📌 Мои слова: ${K.length}</summary><div class="st-w" style="margin-top:8px">${K.length?K.map(it=>`<button type="button" data-sy="${E(it.tr)}"><b>${E(ZH?clean(it.tr):it.tr)}</b>${E(it.ru)}</button>`).join(""):`<span class="muted" style="font-size:14px">Пока пусто — пройди первый урок в «Пути».</span>`}</div></details>
    <div class="st-top">${TOPICS.map(([k,n])=>`<button type="button" data-tp="${k}" class="${c.topic===k?"on":""}">${n}</button>`).join("")}</div>
    <div class="st-sw"><button type="button" class="new" id="stNew">＋ Новый диалог</button><button type="button" id="stHist">🗂 Мои диалоги (${nSaved})</button><button type="button" id="stPy" class="${p.py?"on":""}">${L.tl}</button><button type="button" id="stBl" class="${p.blind?"on":""}">🙈 только на слух</button></div></div>
    <div class="st-log" id="stLog">${c.log.length?c.log.map(msgHTML).join(""):`<div class="st-m ck q">Выбери тему сверху — учитель начнёт разговор. Или сразу напиши первую фразу, например: ${E(L.ex)}</div>`}${busy?`<div class="st-wait" id="stWait">✍️ ${E(busyTxt)} <i>●</i><i>●</i><i>●</i> <span id="stSec"></span></div>`:""}</div>
    <div class="st-in"><textarea id="stIn" rows="2" placeholder="Пиши ${L.in}, можно вперемешку с русским, или нажми 🎤…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
    <div class="st-row"><button class="btn" type="button" id="stGo" ${busy?"disabled":""}>${busy?"⏳ учитель отвечает…":"Отправить и проверить ✓"}</button><button class="btn ghost" type="button" id="stHint" ${busy?"disabled":""} style="flex:0 0 auto">💡 Как ответить?</button></div></div>`;
  r.querySelectorAll("[data-sy]").forEach(b=>b.onclick=e=>{e.stopPropagation();say(b.dataset.sy);});
  r.querySelectorAll(".wd").forEach(w=>w.onclick=e=>{e.stopPropagation();const m=w.closest(".st-m.t.blind");if(m){m.classList.remove("blind");return;}pop(w.dataset.w,w);});
  r.querySelectorAll(".ru.hid").forEach(x=>x.onclick=()=>x.classList.remove("hid"));
  r.querySelectorAll(".st-m.t.blind").forEach(x=>x.onclick=()=>x.classList.remove("blind"));
  r.querySelectorAll("[data-tp]").forEach(b=>b.onclick=()=>{if(busy)return;const k=b.dataset.tp,cc=chat();if(cc.log.some(m=>m.me)){newChat(k);}else{cc.topic=k;cc.log=[];p.topic=k;save();}draw();open();});
  r.querySelector("#stNew").onclick=()=>{if(busy)return;newChat(chat().topic);draw();open();};
  r.querySelector("#stHist").onclick=()=>{view="list";draw();};
  r.querySelector("#stPy").onclick=()=>{p.py=p.py?0:1;persist();draw();};
  r.querySelector("#stBl").onclick=()=>{p.blind=p.blind?0:1;persist();draw();};
  r.querySelector("#stGo").onclick=()=>send();
  r.querySelector("#stHint").onclick=hint;
  const ta=r.querySelector("#stIn");ta.value=draft;ta.oninput=()=>{draft=ta.value;};
  ta.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();send();}});
  r.querySelectorAll("[data-take]").forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.take.split(":").map(Number),v=c.log[i].hint[j];draft=v.t;ta.value=v.t;ta.focus();ta.scrollIntoView({block:"center",behavior:"smooth"});});
  r.querySelectorAll("[data-send]").forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.send.split(":").map(Number);send(c.log[i].hint[j].t);});
  if(typeof micAttach==="function")setTimeout(micAttach,0);
  if(scroll){const l=r.querySelector("#stLog").lastElementChild;if(l)l.scrollIntoView({block:"end",behavior:"smooth"});}}
if(typeof MIC_F!=="undefined")MIC_F.stIn={long:1,add:1};
const AI=()=>typeof sample!=="undefined"&&sample?sample:(window.__AI||null);
const errText=e=>e&&e.code==="nokey"?"ИИ-учитель ещё не подключён: Учёба → ⚙ Настройки → «ИИ-учитель» (вставь ключ). Твоя фраза сохранена.":e&&e.code==="rate_limited"?"Google просит подождать минутку (лимит бесплатного ключа). Фраза сохранена — нажми «💡» или отправь ещё раз через минуту.":e&&e.code==="offline"?"Нет интернета. Фраза сохранена.":"Google сейчас не ответил. Фраза сохранена — отправь ещё раз.";
const wordsList=()=>known().map(it=>clean(it.tr)+" — "+it.ru).join("; ").slice(0,3000);
const rolesTxt=()=>typeof ROLES!=="undefined"?Object.entries(ROLES).map(([k,v])=>k+" = "+v[0]).join(", "):"S = кто, V = действие, O = что, X = другое";
const ABOUT=`Диана — 24 года, турагент из Бишкека (Кыргызстан): продаёт круизы, туры, авиабилеты, строит команду; учит ${LG} с нуля (A1), родной язык русский.`;
function hist(c,skipLast){const L=(c||chat()).log.slice(-15);if(skipLast)L.pop();return L.slice(-14).map(m=>m.me?"Диана: "+m.me:m.t?"Учитель: "+m.t+(m.ru?" ("+m.ru+")":""):"").filter(Boolean).join("\n");}
function startBusy(t){busy=true;busyT0=Date.now();busyTxt=t;draw(true);clearInterval(tick);tick=setInterval(()=>{const s=document.getElementById("stSec");if(s)s.textContent=Math.round((Date.now()-busyT0)/1000)+" с";},1000);}
function stopBusy(){busy=false;clearInterval(tick);}
const GLOSS=`[["слово ровно как в тексте","${L.tlj}","перевод на русский"]]`;
async function open(){const c=chat(),ai=AI();
  if(!ai){push({sys:errText({code:"nokey"})},c);draw(true);return;}
  if(busy)return;startBusy("учитель начинает разговор");
  try{const r=await ai.json(`Ты добрый учитель. Язык: ${LG}. ${ABOUT}
Слова, которые Диана УЖЕ знает: ${wordsList()||"(почти ничего)"}
Начни короткий разговор на тему: ${TN[c.topic]||TN.free}. Одна фраза-вопрос ${L.in} (${L.script}), 3–8 слов, по возможности из её слов, уровень A1.
Ответ строго JSON: {"t":"фраза ${TD}","py":"${L.tlj}","ru":"перевод","tw":${GLOSS}}
В tw — каждое слово из t.`);
    stopBusy();addGloss(r.tw);if(r&&r.t){push({t:r.t,py:r.py||"",ru:r.ru||""},c);draw(true);say(r.t);}else draw(true);}
  catch(e){stopBusy();push({sys:errText(e)},c);draw(true);}}
async function send(text){if(busy)return;const r=root(),ta=r.querySelector("#stIn"),v=String(text||(ta&&ta.value)||"").trim();if(!v){if(ta)ta.focus();return;}
  const c=chat();draft="";push({me:v},c);
  const ai=AI();if(!ai){push({sys:errText({code:"nokey"})},c);draw(true);return;}
  startBusy("учитель проверяет");
  try{const x=await ai.json(`Ты точный и добрый учитель. Язык урока: ${LG} (уровень A1). ${ABOUT}
Слова, которые Диана УЖЕ знает: ${wordsList()||"(мало слов)"}
Тема разговора: ${TN[c.topic]||TN.free}.
Переписка до этого:
${hist(c,true)||"(начало)"}
Новое сообщение Дианы: «${v}».
ВАЖНО: она часто пишет СМЕСЬЮ — то, что знает, на ${L.na}${ZH?" (иероглифами или пиньинем без тонов)":""}, а то, что не знает, — по-русски, ${L.lat} или русскими буквами по звучанию. Пойми, что она ИМЕЛА В ВИДУ, и собери из этого полный правильный вариант на ${L.na} в "good" — ОБЯЗАТЕЛЬНО переведи и вставь туда ВСЕ русские куски, ничего не выбрасывай и не меняй смысл (например «我 喜欢 продавать 旅游» → «我 喜欢 卖 旅游 产品»). Для каждого русского/непонятного куска добавь в "say": ["что она написала","как это сказать на ${L.na}","почему так / какое правило, очень просто"].
Если всё сообщение по-русски — это её мысль: переведи её на простой правильный ${LG} в "good", ok=null, в "why" объясни, почему так строится фраза, и в "say" разбери ключевые слова.
1) Если это ответ на ${L.na} (целиком или частично) — проверь внимательно: подходит ли ответ к последней реплике учителя по смыслу, ${L.gram}.
   ВСЕГДА заполни "why" — даже если ответ из одного слова (например 对 «да, верно»): объясни, ПОЧЕМУ это правильно (что значит слово, почему подходит к вопросу, какое правило) или почему неправильно. 1–3 простых предложения по-русски.
   Если есть ошибки — "fix": для каждой «было → надо — почему» очень просто.
   "mean": что по-русски значит то, что она написала (как есть, даже с ошибкой).
   Разбери правильный вариант на части-вагоны с ролями: ${rolesTxt()}.
2) Если это вопрос по-русски (как сказать…, что значит…, почему…) — ответь коротко (ok=null) в "why", с примером в "good".
3) Если она по-русски описала ситуацию или диалог («я в кафе», «клиент спрашивает про тур») — ok=null, в "why" коротко скажи, что начинаем такой диалог, и в "t" дай первую реплику собеседника в этой ситуации.
   Частично русское сообщение — ok=false не ставь только из-за русских слов: оцени то, что написано на ${L.na}; если там ошибок нет, ok=true, а русские куски объясни в "say".
4) Продолжи разговор: следующая короткая реплика учителя ${L.in} (${L.script}, 3–8 слов), по возможности из её слов, лучше вопрос.
Ответ строго JSON: {"ok":true|false|null,"mean":"что значит её фраза по-русски","good":"правильный полный вариант её фразы ${TD}","py":"${L.tlj} правильного варианта","ru":"перевод правильного варианта","parts":[["слово","перевод","S|P|V|O|Q|N|X"]],"fix":["было → надо — почему"],"why":"обязательно: почему правильно / почему так надо","unknown":["слова не из выученных"],"praise":"1 короткая фраза поддержки","say":[["её слово/кусок","как на ${L.na}${ZH?" иероглифами":""}","почему"]],"t":"следующая реплика учителя ${TD}","tpy":"${L.tlj}","tru":"перевод","mw":${GLOSS},"tw":${GLOSS}}
В "mw" — каждое слово из её сообщения ровно как она написала (и русские тоже — с переводом на ${L.na} в поле перевода) + каждое слово из good. В "tw" — каждое слово из t. Перевод в mw/tw — на русский${ZH?"":", пиньинь-поле = "+L.tlj}.`);
    stopBusy();addGloss(x.mw);addGloss(x.tw);
    push({ck:{ok:x.ok===true?true:x.ok===false?false:null,mean:x.mean||"",good:x.good||"",py:x.py||"",ru:x.ru||"",parts:x.parts||[],fix:Array.isArray(x.fix)?x.fix:[],why:x.why||"",unknown:Array.isArray(x.unknown)?x.unknown:[],praise:x.praise||"",say:Array.isArray(x.say)?x.say.filter(a=>Array.isArray(a)&&a[1]):[]}},c);
    if(x.ok===true&&typeof addXp==="function")try{addXp(3)}catch(e){}
    if(typeof chime==="function"&&x.ok!==null)try{chime(x.ok===true)}catch(e){}
    if(x.t)push({t:x.t,py:x.tpy||"",ru:x.tru||""},c);
    draw(true);if(x.t)setTimeout(()=>say(x.t),700);}
  catch(e){stopBusy();push({sys:errText(e)},c);draw(true);}}
async function hint(){if(busy)return;const ai=AI(),c=chat();if(!ai){push({sys:errText({code:"nokey"})},c);draw(true);return;}
  if(!c.log.some(m=>m.t)){open();return;}
  startBusy("учитель подбирает варианты ответа");
  try{const x=await ai.json(`Ты учитель. Язык: ${LG} (A1). ${ABOUT}
Слова, которые Диана УЖЕ знает: ${wordsList()||"(мало слов)"}
Переписка:
${hist(c)}
Предложи Диане 3 варианта, как ответить на ПОСЛЕДНЮЮ реплику учителя: 1) очень короткий (1–3 слова), 2) простое предложение, 3) чуть длиннее. По возможности из её слов, ${L.script}, про её жизнь (турагент из Бишкека).
Ответ строго JSON: {"v":[{"t":"ответ ${TD}","py":"${L.tlj}","ru":"перевод","why":"почему так можно ответить, 1 предложение"}],"w":${GLOSS}}
В "w" — каждое слово из всех вариантов.`);
    stopBusy();addGloss(x.w);const v=(Array.isArray(x.v)?x.v:[]).filter(a=>a&&a.t).slice(0,3);
    if(v.length)push({hint:v},c);else push({sys:"Учитель не придумал варианты — нажми ещё раз."},c);draw(true);}
  catch(e){stopBusy();push({sys:errText(e)},c);draw(true);}}
function onShow(){view="chat";draw(true);}
document.querySelectorAll('#tabbar button[data-t="story"]').forEach(b=>b.addEventListener("click",()=>setTimeout(onShow,0)));
draw();
})();
