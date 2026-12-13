/* Грамматика: под каждым правилом — «Мои предложения». Диана пишет своё предложение (или вопрос),
   учитель проверяет по этому правилу и отвечает. Переписка по правилу сохраняется. */
(function(){
if(typeof openRule!=="function"||typeof RULES==="undefined")return;
const st=document.createElement("style");
st.textContent=`.rc{display:grid;gap:10px;margin:14px 0 4px;padding:14px;border:2px solid var(--line);border-radius:18px;background:var(--card)}
.rc h3{margin:0;font-size:17px}.rc p{margin:0;font-size:14px;color:var(--muted)}
.rcLog{display:grid;gap:8px}
.rcM{max-width:88%;padding:9px 13px;border-radius:16px;font-size:15.5px;line-height:1.4;white-space:pre-wrap;word-break:break-word}
.rcM.me{justify-self:end;background:var(--blue,#1e5bd8);color:#fff;border-bottom-right-radius:6px}
.rcM.t{justify-self:start;background:var(--bg,#f6f3ee);border:1px solid var(--line);border-bottom-left-radius:6px}
.rcM.t.ok{background:#e3f6e8;border-color:#9fd8ad;color:#1d5a2c}
.rcM.t.bad{background:#fff4d6;border-color:#e8c77a;color:#5a4410}
.rcM b.g{display:block;font-size:17px;margin:2px 0}
.rcM .say{margin-right:6px}
.rc textarea{width:100%;font:inherit;font-size:17px;padding:11px 12px;border-radius:14px;border:2px solid var(--line);background:var(--card);color:var(--ink);resize:vertical}
.rcRow{display:flex;gap:8px;flex-wrap:wrap}.rcRow .btn{flex:1}
.rcTip{font-size:13px;color:var(--muted)}`;
document.head.appendChild(st);
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const txt=h=>{const d=document.createElement("div");d.innerHTML=h;return (d.textContent||"").replace(/\s+/g," ").trim();};
function log(id){S.rchat=S.rchat||{};return S.rchat[id]=S.rchat[id]||[];}
function msgHTML(m){if(m.me)return `<div class="rcM me">${E(m.me)}</div>`;
  const fx=(m.fix||[]).filter(Boolean);
  return `<div class="rcM t ${m.ok===true?"ok":m.ok===false?"bad":""}">${m.ok===true?"✅ ":m.ok===false?"✏️ ":""}${m.good?`<b class="g"><button class="say sm" type="button" data-say="${E(m.good)}">🔊</button>${E(m.good)}</b>`:""}${m.ru?`<span style="opacity:.8">${E(m.ru)}</span><br>`:""}${fx.length?fx.map(x=>"• "+E(x)).join("<br>")+"<br>":""}${m.why?`<div style="margin:4px 0">${m.ok===true?"👍 Почему правильно: ":m.ok===false?"🔎 Почему так: ":""}${E(m.why)}</div>`:""}${m.reply?E(m.reply):""}${m.next?`<br>➕ ${E(m.next)}`:""}</div>`;}
function draw(box,id){const L=log(id);const lg=box.querySelector(".rcLog");
  lg.innerHTML=L.length?L.map(msgHTML).join(""):`<div class="rcTip">Пример задания: придумай 3 предложения о себе по этому правилу — про работу, город и утро.</div>`;
  if(typeof bindSay==="function")try{bindSay(lg);}catch(e){}}
const CTX={};
async function ask(box,id){const ta=box.querySelector("#rcIn"),bt=box.querySelector("#rcGo");const v=ta.value.trim();if(!v){ta.focus();return;}
  const L=log(id);L.push({me:v});ta.value="";draw(box,id);
  const ai=typeof sample!=="undefined"&&sample?sample:(window.__AI||null);
  if(!ai){L.push({reply:"Проверка ИИ пока не подключена на сайте — предложение сохранено. Как только подключим, я буду проверять сразу."});persist();draw(box,id);return;}
  bt.disabled=true;bt.textContent="⏳ проверяю…";
  const C=CTX[id]||{title:"грамматика",text:""};
  const hist=L.slice(-9,-1).map(m=>m.me?"Диана: "+m.me:"Учитель: "+[m.good,m.reply].filter(Boolean).join(" ")).join("\n");
  try{const r=await ai.json(`Ты добрый, точный учитель. Язык урока: ${GL_LANG}. Ученица Диана — 24 года, турагент из Бишкека, уровень A1–A2, родной язык русский.
Сейчас она тренирует: «${C.title}». Объяснение из урока: ${String(C.text).slice(0,1800)}
${hist?"Переписка до этого:\n"+hist+"\n":""}Новое сообщение Дианы: «${v}»
Если это слово, фраза или предложение на языке урока — проверь грамматику (особенно это правило: окончания, порядок слов), слова и смысл. Если правильно — объясни, ПОЧЕМУ правильно (какое правило сработало, разбери окончание/порядок). Если неправильно — покажи правильный вариант и объясни, почему так, очень просто. Пишет быстро — заглавные буквы и точки не считай ошибкой. Если слово написано русскими буквами или по-русски — пойми и покажи, как правильно.
Если это вопрос по-русски — ответь коротко и просто, с 1 примером на языке урока.
Ответ строго JSON: {"ok": true если ошибок нет / false если есть / null если это вопрос, "good":"правильный вариант её предложения на языке урока (пусто, если это вопрос)","ru":"перевод правильного варианта на русский","fix":["было → надо — почему, очень просто; до 5 пунктов; пусто если ошибок нет"],"why":"разбор по правилу по-русски, 1–3 предложения: почему правильно или почему именно так надо (например: корень + хвостик -ım = «я …»)","reply":"1–3 предложения по-русски: похвали, что получилось, или ответ на вопрос","next":"следующее маленькое задание по этому правилу (по-русски)"}`,{modelTier:"quick",cache:false});
    L.push({ok:r.ok===true?true:r.ok===false?false:null,good:r.good||"",ru:r.ru||"",fix:Array.isArray(r.fix)?r.fix:[],why:r.why||"",reply:r.reply||"",next:r.next||""});
    if(r.ok===true&&RULES[id]){S.gram[id]=(S.gram[id]||0)+1;if(typeof addXp==="function")addXp(3);}
  }catch(e){L.push({reply:e&&e.code==="nokey"?"ИИ-учитель ещё не подключён: Учёба → ⚙ Настройки → «ИИ-учитель». Предложение сохранено.":e&&e.code==="rate_limited"?"Слишком часто — подожди минутку и отправь ещё раз.":e&&e.code==="offline"?"Нет интернета — проверка работает онлайн. Предложение сохранено, отправь ещё раз, когда появится связь.":"Сейчас проверка недоступна. Предложение сохранено — отправь ещё раз позже."});}
  if(L.length>60)L.splice(0,L.length-60);
  persist();draw(box,id);bt.disabled=false;bt.textContent="Проверить ✓";const lg=box.querySelector(".rcLog");lg.lastElementChild&&lg.lastElementChild.scrollIntoView({block:"nearest",behavior:"smooth"});}
if(typeof MIC_F!=="undefined")MIC_F.rcIn={long:1,add:1};
function addBox(P,id,ctx,before,hint){CTX[id]=ctx;if(P.querySelector(".rc"))return;
  const box=document.createElement("div");box.className="rc";
  box.innerHTML=`<h3>✍️ Мои предложения</h3><p>${hint||"Напиши своё слово или предложение по этому правилу — учитель проверит: если правильно, объяснит почему; если нет — покажет, как правильно и почему так. Можно и спросить что-то по-русски."}</p><div class="rcLog"></div>
   <textarea id="rcIn" rows="2" placeholder="Напиши слово, предложение или вопрос…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
   <div class="rcRow"><button class="btn" type="button" id="rcGo">Проверить ✓</button>${log(id).length?`<button class="btn ghost" type="button" id="rcClr" style="flex:0 0 auto">Очистить</button>`:""}</div>`;
  if(before&&before.parentNode)before.parentNode.insertBefore(box,before);else P.appendChild(box);draw(box,id);
  box.querySelector("#rcGo").onclick=()=>ask(box,id);
  box.querySelector("#rcIn").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask(box,id);}});
  const c=box.querySelector("#rcClr");if(c)c.onclick=()=>{if(!c.dataset.s){c.dataset.s=1;c.textContent="Точно?";return;}S.rchat[id]=[];persist();draw(box,id);c.remove();};
  if(typeof micAttach==="function")setTimeout(micAttach,0);}
const MP=()=>document.getElementById("modalP");
/* 1) правило в «Грамматике-игре» */
const _open=openRule;
openRule=function(id){_open(id);const P=MP();if(!P)return;const R=RULES[id];
  addBox(P,id,{title:"правило «"+R[0]+"»",text:txt(ruleHTML(id))},P.querySelector("#mClose"));};
/* 2) грамматика темы (📘 в «Пути») */
if(typeof showGrammar==="function"){const _sg=showGrammar;
  showGrammar=function(ui){_sg(ui);const P=MP();if(!P)return;const u=UNITS[ui]||{};
    addBox(P,"u:"+(u.id||ui),{title:"грамматика темы «"+(u.ru||u.t||"")+"»",text:txt(P.innerHTML)},P.querySelector("#mClose"),"Напиши своё слово или предложение по грамматике этой темы — учитель проверит и объяснит, почему правильно или как надо.");};}
/* 3) список правил: свободная проверка любого предложения */
if(typeof openGrammar==="function"){const _og=openGrammar;
  openGrammar=function(){_og();const P=MP();if(!P)return;
    addBox(P,"free",{title:"любая грамматика (все правила: "+Object.values(RULES).map(r=>r[0]).join(", ")+")",text:Object.keys(RULES).map(k=>RULES[k][0]+": "+txt(String(RULES[k][1]||""))).join(" | ")},P.querySelector(".glist"),"Проверка любого предложения: напиши что угодно на языке урока — учитель найдёт ошибки и объяснит по правилам.");};}
})();
