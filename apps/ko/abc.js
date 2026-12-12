/* Вкладка «Азбука»: курс с нуля — буквы и звуки по урокам: объяснение → каждая буква (звук, картинка, как писать) → слова → упражнения → повторение. Данные: window.ABC */
(function(){
const A=window.ABC;if(!A)return;
const KEY="abc-"+A.lang;
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $a=s=>document.querySelector(s);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
A.lessons.forEach((L,li)=>{L.items.forEach((it,i)=>{it.k=L.id+"."+i;it.L=li;});L.words=(L.words||[]).map((w,i)=>({k:L.id+".w"+i,g:w[0],s:w[1],ru:w[2],em:w[3]||"",say:w[0],L:li,word:1}));});
const ALL=[].concat(...A.lessons.map(L=>L.items)),WALL=[].concat(...A.lessons.map(L=>L.words));
let S={done:{},err:{},seen:0};
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s)S=Object.assign(S,s);}catch(e){}
const first=!localStorage.getItem(KEY);
let DB=null;
function save(){S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}if(DB)try{DB.doc("abc/state").set(S);}catch(e){}}
(async()=>{try{if(!window.claude||!claude.use)return;DB=await claude.use("db");if(!DB)return;const s=await DB.doc("abc/state").get();const d=s&&s.exists?s.data():null;
  if(d&&(d.t||0)>(S.t||0)){S=Object.assign({done:{},err:{}},d);try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}if(V.st==="home")home();}else if(S.t)save();}catch(e){}})();
function say(t,slow){return new Promise(res=>{try{const u=new SpeechSynthesisUtterance(t);u.lang=A.voice;u.rate=slow?.55:.85;
  const p=A.voice.slice(0,2);const v=speechSynthesis.getVoices().filter(x=>x.lang&&x.lang.replace("_","-").toLowerCase().startsWith(p));
  if(v.length)u.voice=v.find(x=>x.lang.replace("_","-")===A.voice&&/google|natural|online|enhanced|premium/i.test(x.name))||v.find(x=>x.lang.replace("_","-")===A.voice)||v[0];
  u.onend=res;u.onerror=res;speechSynthesis.cancel();speechSynthesis.speak(u);setTimeout(res,6000);}catch(e){res();}});}
const css=document.createElement("style");css.textContent=`
.ab-path{display:grid;gap:8px}
.ab-l{display:grid;grid-template-columns:48px 1fr auto;gap:10px;align-items:center;text-align:left;border:2px solid var(--line);background:var(--card);border-radius:16px;padding:10px 12px;color:var(--ink)}
.ab-l .n{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:22px;background:var(--bg)}
.ab-l.done{border-color:var(--turq)}.ab-l.done .n{background:var(--turq-s)}
.ab-l.next{border-color:var(--blue);box-shadow:0 4px 0 var(--blue-s)}.ab-l.next .n{background:var(--blue-s)}
.ab-l small{display:block;color:var(--muted);font-size:13px}.ab-l .st{font-size:13px;font-weight:800;color:var(--turq)}
.ab-big{font-size:96px;font-weight:700;line-height:1.05;letter-spacing:2px}
.ab-snd{font-size:22px;font-weight:800;color:var(--turq)}
.ab-name{font-size:15px;color:var(--muted)}
.ab-th{white-space:pre-line;font-size:16.5px;line-height:1.5}
.ab-pad{position:relative;width:220px;height:220px;margin:0 auto;border:2px dashed var(--line);border-radius:18px;background:var(--card);touch-action:none}
.ab-pad canvas{position:absolute;inset:0;width:100%;height:100%}
.ab-w{display:grid;gap:8px}.ab-wr{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px}
.ab-wr b{font-size:22px}.ab-wr .rd{color:var(--turq);font-weight:700}
.ab-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:6px}
.ab-c{border:2px solid var(--line);background:var(--card);border-radius:12px;padding:8px 2px;display:grid;justify-items:center;color:var(--ink)}
.ab-c b{font-size:26px}.ab-c small{font-size:11.5px;color:var(--muted);text-align:center;line-height:1.15}
.ab-c.ok{border-color:var(--turq)}.ab-c.bad{border-color:var(--coral)}
.ab-q{font-size:56px;font-weight:700;text-align:center}
.ab-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}
.ab-opts .opt{font-size:20px;min-height:58px}
.ab-opts .opt.gl2{font-size:34px}
.ab-step{font-size:13px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:var(--turq)}
`;document.head.appendChild(css);
const R=()=>$a("#abRoot");
const V={st:"home"};
const nextL=()=>{const i=A.lessons.findIndex(L=>!S.done[L.id]);return i<0?A.lessons.length-1:i;};
function home(){const r=R();if(!r)return;V.st="home";const nl=nextL(),dn=A.lessons.filter(L=>S.done[L.id]).length;
  const learned=ALL.filter(it=>S.done[A.lessons[it.L].id]);
  r.innerHTML=`<div class="card"><h2 style="margin:0 0 6px">🔤 ${E(A.title)}</h2><p class="muted" style="margin:0 0 10px;font-size:14.5px;line-height:1.45">${E(A.intro)}</p>
    <div class="ky-bar" style="height:10px;border-radius:99px;background:var(--line);overflow:hidden"><i style="display:block;height:100%;background:var(--turq);width:${dn/A.lessons.length*100}%"></i></div>
    <div class="muted" style="font-size:13px;margin-top:4px">Пройдено уроков: <b>${dn}</b> из ${A.lessons.length}</div></div>
   <button class="btn wide" type="button" id="abGo">${dn?"Продолжить":"Начать с нуля"}: урок ${nl+1} ▸</button>
   <div class="fc-two"><button class="btn ghost" type="button" id="abRev" ${learned.length?"":"disabled"}>🔁 Повторить</button><button class="btn ghost" type="button" id="abAll">📋 Шпаргалка</button></div>
   <div class="fc-sec">Уроки по порядку</div>
   <div class="ab-path">${A.lessons.map((L,i)=>`<button type="button" class="ab-l ${S.done[L.id]?"done":i===nl?"next":""}" data-l="${i}"><span class="n">${L.em}</span><span><b>${i+1}. ${E(L.t)}</b><small>${L.items.length} ${A.lang==="ko"||A.lang==="zh"?"знаков":"карточек"} · ${L.words.length} слов</small></span><span class="st">${S.done[L.id]?"✓ "+(S.done[L.id].p||"")+"%":i===nl?"сейчас":""}</span></button>`).join("")}</div>`;
  $a("#abGo").onclick=()=>lesson(nl);$a("#abAll").onclick=cheat;$a("#abRev").onclick=review;
  r.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>lesson(+b.dataset.l));}
/* урок: шаги */
function lesson(li){const L=A.lessons[li];V.st="lesson";V.li=li;
  V.steps=[{t:"th"}].concat(L.items.map(it=>({t:"it",it})),L.words.length?[{t:"wd"}]:[],[{t:"qz"}]);V.si=0;step();}
function top(n,tot){return `<div class="fc-top"><button class="x" type="button" id="abX" aria-label="Закрыть">✕</button><div class="prog"><i style="width:${n/tot*100}%"></i></div><span class="muted">${n+1}/${tot}</span></div>`;}
function step(){const r=R(),L=A.lessons[V.li],x=V.steps[V.si];if(!x)return;
  if(x.t==="qz"){quiz(qset(V.li),"lesson");return;}
  let body="";
  if(x.t==="th")body=`<div class="ab-step">Урок ${V.li+1} · объяснение</div><h2 style="margin:4px 0 8px">${L.em} ${E(L.t)}</h2><div class="ab-th">${E(L.theory)}</div>
    <p class="muted" style="font-size:14px">Сейчас по очереди: ${L.items.map(i=>`<b>${E(i.g)}</b>`).join(" · ")}</p>`;
  if(x.t==="it"){const it=x.it;body=`<div class="ab-step">Новый знак</div><div class="fc-face">
     <div class="ab-big">${E(it.g)}</div>${it.n?`<div class="ab-name">название: ${E(it.n)}</div>`:""}
     <div class="ab-snd">${it.ru?E(it.ru)+" · ":""}звучит: ${E(it.s)}</div>
     <div class="row" style="justify-content:center;gap:10px"><button class="say" type="button" id="abP">🔊</button><button class="say slow" type="button" id="abS">🐢</button></div>
     <div class="fc-hint" style="font-size:16px">${it.em} ${E(it.h)}</div>
     ${it.syl&&it.syl!==it.g?`<div class="muted">в слоге: <b style="font-size:26px;color:var(--ink)">${E(it.syl)}</b></div>`:""}
     ${it.w?`<div class="fc-ex" style="text-align:left">✍️ <b>Как писать:</b> ${E(it.w)}</div>
     <div class="ab-pad" id="abPad"><canvas id="abBg" width="440" height="440"></canvas><canvas id="abCv" width="440" height="440"></canvas></div>
     <div class="row" style="justify-content:center"><button class="btn ghost sm" type="button" id="abClr">↺ Стереть</button><span class="muted" style="font-size:13px">обведи пальцем 3 раза</span></div>`:""}
     <div class="muted" style="font-size:14px">Нажми 🔊 и повтори вслух 3 раза — так звук запоминается в 2 раза быстрее.</div></div>`;}
  if(x.t==="wd")body=`<div class="ab-step">Читаем первые слова</div><p class="muted" style="margin:4px 0 8px">Сначала попробуй прочитать сама, потом нажми на слово — увидишь чтение и услышишь.</p>
    <div class="ab-w">${L.words.map((w,i)=>`<button type="button" class="ab-wr" data-w="${i}"><span style="font-size:26px">${w.em}</span><span style="text-align:left"><b>${E(w.g)}</b><div class="rd" hidden>${E(w.s)} — ${E(w.ru)}</div></span><span>🔊</span></button>`).join("")}</div>`;
  r.innerHTML=top(V.si,V.steps.length)+`<div class="card" style="display:grid;gap:12px">${body}</div><button class="btn wide" type="button" id="abNext">${V.si===V.steps.length-2?"К упражнениям ▸":"Дальше ▸"}</button>`;
  $a("#abX").onclick=home;$a("#abNext").onclick=()=>{V.si++;step();scrollTo(0,0);};
  if(x.t==="it"){const it=x.it;$a("#abP").onclick=()=>say(it.say||it.g);$a("#abS").onclick=()=>say(it.say||it.g,1);say(it.say||it.g);if(it.w)pad(it.g);}
  if(x.t==="wd")r.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{b.querySelector(".rd").hidden=false;say(L.words[+b.dataset.w].say);});}
function pad(g){const bg=$a("#abBg"),cv=$a("#abCv");if(!bg)return;const c=bg.getContext("2d");const fs=g.length>2?120:g.length>1?220:330;
  c.font=`700 ${fs}px system-ui,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","PingFang SC",sans-serif`;c.fillStyle="rgba(140,140,140,.22)";c.textAlign="center";c.textBaseline="middle";c.fillText(g.split(" ")[0],220,236);
  const x=cv.getContext("2d");x.lineWidth=22;x.lineCap="round";x.lineJoin="round";x.strokeStyle="#e4573d";let on=false;
  const p=e=>{const b=cv.getBoundingClientRect();return [(e.clientX-b.left)*440/b.width,(e.clientY-b.top)*440/b.height];};
  cv.onpointerdown=e=>{on=true;cv.setPointerCapture(e.pointerId);const [a,b]=p(e);x.beginPath();x.moveTo(a,b);};
  cv.onpointermove=e=>{if(!on)return;const [a,b]=p(e);x.lineTo(a,b);x.stroke();};
  cv.onpointerup=cv.onpointercancel=()=>on=false;
  $a("#abClr").onclick=()=>x.clearRect(0,0,440,440);}
/* упражнения */
function qset(li){const L=A.lessons[li];const pool=ALL.filter(it=>it.L<=li);const q=[];
  L.items.forEach(it=>{q.push({t:"hear",it,pool});q.push({t:"see",it,pool});});
  shuf(L.words).slice(0,4).forEach(w=>q.push({t:Math.random()<.5?"wr":"wh",it:w,pool:WALL.filter(x=>x.L<=li)}));
  return shuf(q).slice(0,Math.max(8,Math.min(14,q.length)));}
const lab=it=>it.word?it.ru:it.ru?it.ru+" · "+it.s:it.s;
function opts(x){const same=x.pool.filter(o=>o.k!==x.it.k&&(x.t==="see"||x.t==="wr"?lab(o)!==lab(x.it):o.g!==x.it.g));
  const near=shuf(same.filter(o=>o.L===x.it.L)),far=shuf(same.filter(o=>o.L!==x.it.L));return shuf([x.it].concat(near.concat(far).slice(0,3)));}
function quiz(Q,mode){V.st="quiz";V.Q=Q;V.qi=0;V.ok=0;V.mode=mode;V.miss=[];qshow();}
function qshow(){const r=R(),x=V.Q[V.qi];if(!x){qend();return;}const it=x.it,os=opts(x);
  const glyphOpts=x.t==="hear"||x.t==="wh";
  const head={hear:"Послушай и найди знак",see:"Как это звучит?",wr:"Прочитай слово. Что оно значит?",wh:"Послушай. Какое это слово?"}[x.t];
  r.innerHTML=top(V.qi,V.Q.length)+`<div class="card" style="display:grid;gap:12px;justify-items:center"><div class="ab-step">${head}</div>
    ${glyphOpts?`<button class="fc-listen" type="button" id="abL">🔊</button><button class="linkb" type="button" id="abLs">🐢 медленно</button>`:`<div class="ab-q">${E(it.g)}</div>`}
    <div class="ab-opts">${os.map((o,i)=>`<button type="button" class="opt ${glyphOpts?"gl2":""}" data-i="${i}">${E(glyphOpts?o.g:lab(o))}</button>`).join("")}</div>
    <div id="abFb" class="fc-res" style="min-height:1.2em;text-align:center"></div></div><button class="btn wide" type="button" id="abNx" hidden>Дальше ▸</button>`;
  $a("#abX").onclick=home;
  if(glyphOpts){$a("#abL").onclick=()=>say(it.say||it.g);$a("#abLs").onclick=()=>say(it.say||it.g,1);say(it.say||it.g);}
  let done=false;r.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{if(done)return;done=true;const o=os[+b.dataset.i],ok=o===it;
    r.querySelectorAll("[data-i]").forEach((z,i)=>{if(os[i]===it)z.classList.add("ok");else if(z===b)z.classList.add("bad");});
    if(typeof chime==="function")try{chime(ok)}catch(e){}
    if(ok)V.ok++;else{V.miss.push(it);S.err[it.k]=(S.err[it.k]||0)+1;}
    if(ok&&S.err[it.k])S.err[it.k]=Math.max(0,S.err[it.k]-1);
    $a("#abFb").innerHTML=ok?`<span style="color:var(--turq)">Верно! ${E(it.g)} — ${E(lab(it))}</span>`:`<span style="color:var(--coral)">Правильно: ${E(it.g)} — ${E(lab(it))}</span>`;
    if(!glyphOpts||!ok)say(it.say||it.g);
    const n=$a("#abNx");n.hidden=false;n.onclick=()=>{V.qi++;qshow();};});}
function qend(){const r=R(),p=Math.round(V.ok/V.Q.length*100),L=A.lessons[V.li];V.st="end";
  if(V.mode==="lesson"&&p>=70){const was=S.done[L.id];S.done[L.id]={p:Math.max(p,was?was.p:0),d:new Date().toISOString().slice(0,10)};}
  save();
  const pass=V.mode!=="lesson"||p>=70;
  r.innerHTML=`<div class="card" style="text-align:center;display:grid;gap:10px"><div style="font-size:64px">${pass?"🎉":"💪"}</div>
   <h2 style="margin:0">${pass?(V.mode==="lesson"?"Урок пройден!":"Повторение готово!"):"Почти!"}</h2>
   <p class="muted" style="margin:0">Правильно: ${V.ok} из ${V.Q.length} (${p}%). ${pass?"":"Для зачёта нужно 70%. Пройди упражнения ещё раз — ошибки запомнятся."}</p>
   ${V.miss.length?`<div class="fc-ex" style="text-align:left"><b>Повтори эти:</b> ${[...new Set(V.miss)].map(m=>`<b style="font-size:22px">${E(m.g)}</b> ${E(lab(m))}`).join(" · ")}</div>`:""}
   ${V.mode==="lesson"&&!pass?`<button class="btn wide" type="button" id="abAgain">Ещё раз упражнения</button>`:""}
   ${V.mode==="lesson"&&pass&&V.li<A.lessons.length-1?`<button class="btn wide" type="button" id="abNextL">Следующий урок ▸</button>`:""}
   <button class="btn ghost wide" type="button" id="abHome">К урокам</button></div>`;
  $a("#abHome").onclick=home;const a=$a("#abAgain");if(a)a.onclick=()=>quiz(qset(V.li),"lesson");const n=$a("#abNextL");if(n)n.onclick=()=>lesson(V.li+1);
  if(pass&&typeof confetti==="function")try{confetti()}catch(e){}}
function review(){const doneL=A.lessons.map((L,i)=>S.done[L.id]?i:-1).filter(i=>i>=0);if(!doneL.length)return;const mx=Math.max(...doneL);
  const its=ALL.filter(it=>doneL.includes(it.L)).sort((a,b)=>(S.err[b.k]||0)-(S.err[a.k]||0)||Math.random()-.5).slice(0,8);
  const pool=ALL.filter(it=>it.L<=mx),wp=WALL.filter(w=>doneL.includes(w.L));
  const Q=[];its.forEach(it=>Q.push({t:Math.random()<.5?"hear":"see",it,pool}));shuf(wp).slice(0,4).forEach(w=>Q.push({t:Math.random()<.5?"wr":"wh",it:w,pool:wp}));
  V.li=mx;quiz(shuf(Q),"review");}
function cheat(){const r=R();V.st="cheat";
  r.innerHTML=`<div class="fc-top"><button class="x" type="button" id="abX" aria-label="Назад">←</button><b>Шпаргалка: нажми — услышишь</b><span></span></div>
   ${A.lessons.map(L=>`<div class="fc-sec">${L.em} ${E(L.t)}</div><div class="ab-grid">${L.items.map(it=>`<button type="button" class="ab-c ${S.err[it.k]>1?"bad":S.done[L.id]?"ok":""}" data-k="${it.k}"><b>${E(it.g)}</b><small>${E(it.ru?it.ru:it.s)}</small></button>`).join("")}</div>`).join("")}`;
  $a("#abX").onclick=home;r.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const it=ALL.find(x=>x.k===b.dataset.k);say(it.say||it.g);});scrollTo(0,0);}
document.querySelectorAll('#tabbar button[data-t="abc"]').forEach(b=>b.addEventListener("click",()=>setTimeout(()=>{if(V.st==="home"||!R().innerHTML)home();},0)));
home();
if(first&&A.lang==="ko"&&typeof showTab==="function")setTimeout(()=>{try{showTab("abc")}catch(e){}},50);
})();
