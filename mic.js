/* Голосовой ввод в любом поле: при фокусе на поле появляется кнопка 🎤 — говоришь, текст пишется сам. */
/* приложения открываются только внутри «Учёбы»/«Жизни» — там вход по коду и Face ID */
(function(){try{if(window.top!==window)return;var m=location.pathname.match(/^(.*\/)apps\/([^\/]+)\//);if(!m)return;
  var life={legend:1,finance:1,health:1,content:1,diary:1,plan:1};location.replace(m[1]+(life[m[2]]?"life":"learn")+"/#"+m[2]);}catch(e){}})();
(function(){
if(window.__mic)return;window.__mic=1;
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
var btn=null,field=null,rec=null,on=false,base="";
function ok(el){if(!el||el.disabled||el.readOnly)return false;if(el.tagName==="TEXTAREA")return true;if(el.isContentEditable)return true;
  if(el.tagName!=="INPUT")return false;var t=(el.type||"text").toLowerCase();return t==="text"||t==="search"||t==="";}
function mk(){btn=document.createElement("button");btn.type="button";btn.textContent="🎤";btn.setAttribute("aria-label","Сказать голосом");
  btn.style.cssText="position:fixed;z-index:99999;width:44px;height:44px;border-radius:50%;border:0;font-size:22px;background:#e4573d;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);display:none;padding:0;touch-action:manipulation";
  btn.addEventListener("pointerdown",function(e){e.preventDefault();});
  btn.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();toggle();});
  document.body.appendChild(btn);}
function place(){if(!btn||!field)return;var r=field.getBoundingClientRect();var vv=window.visualViewport;var vh=vv?vv.height+vv.offsetTop:innerHeight;
  var top=Math.min(r.bottom-44,vh-52);if(top<r.top)top=r.top;btn.style.top=Math.max(4,top)+"px";btn.style.left=Math.max(4,Math.min(innerWidth-48,r.right-48))+"px";}
function msg(t){var d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;left:12px;right:12px;bottom:90px;z-index:99999;background:#1c2433;color:#fff;padding:12px 14px;border-radius:14px;font:15px system-ui;text-align:center";document.body.appendChild(d);setTimeout(function(){d.remove()},4500);}
function setVal(v){if(field.isContentEditable)field.textContent=v;else field.value=v;field.dispatchEvent(new Event("input",{bubbles:true}));}
function getVal(){return field.isContentEditable?field.textContent:field.value;}
function toggle(){if(on){stop();return;}
  if(!SR){msg("Здесь браузер не умеет слушать. Нажми 🎤 на клавиатуре iPhone — он работает и без интернета.");return;}
  if(!navigator.onLine){msg("Без интернета эта кнопка не слышит. Нажми 🎤 на клавиатуре iPhone — он работает офлайн.");return;}
  try{rec=new SR();}catch(e){msg("Микрофон недоступен");return;}
  rec.lang=(field&&field.getAttribute("data-lang"))||"ru-RU";rec.continuous=true;rec.interimResults=true;
  base=getVal();if(base&&!/\s$/.test(base))base+=" ";
  rec.onresult=function(e){var fin="",tmp="";for(var i=0;i<e.results.length;i++){var t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else tmp+=t;}setVal(base+fin+tmp);};
  rec.onerror=function(e){if(e.error==="not-allowed")msg("Разреши доступ к микрофону в настройках браузера.");stop();};
  rec.onend=function(){if(on)stop();};
  try{rec.start();on=true;btn.style.background="#11979a";btn.textContent="⏹";}catch(e){stop();}}
function stop(){on=false;try{rec&&rec.stop();}catch(e){}rec=null;if(btn){btn.style.background="#e4573d";btn.textContent="🎤";}
  if(field)field.dispatchEvent(new Event("change",{bubbles:true}));}
document.addEventListener("focusin",function(e){var el=e.target;if(!ok(el)||el.getAttribute("data-nomic")!=null)return;if(!btn)mk();field=el;btn.style.display="block";place();},true);
document.addEventListener("focusout",function(e){setTimeout(function(){if(on)return;var a=document.activeElement;if(!ok(a)&&btn)btn.style.display="none";},150);},true);
addEventListener("scroll",place,true);addEventListener("resize",place);if(window.visualViewport)visualViewport.addEventListener("resize",place);
})();
