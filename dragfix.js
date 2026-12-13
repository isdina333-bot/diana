/* «Собери фразу»: слово в собранной строке можно зажать и перетащить на другое место (влево, вправо, на другую строку).
   Слово снизу тоже можно сразу перетащить в нужное место строки. Работает во всех играх-сборках:
   урок (#la/#tl), чтение и разбор (.rd-line/.rd-tiles), грамматика-поезд (.gtrack/.gpick). */
(function(){
var GAMES=[{line:"#la",bank:"#tl",item:".tile"},{line:".rd-line",bank:".rd-tiles",item:".rd-tile"},{line:".gtrack",bank:".gpick",item:"[data-back]",bitem:"[data-i]"}];
var st=document.createElement("style");
st.textContent="#la .tile,.rd-line .rd-tile,.gtrack [data-back],#tl .tile,.rd-tiles .rd-tile,.gpick [data-i]{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}"+
 ".dg-ghost{position:fixed;z-index:100003;pointer-events:none;transform:translate(-50%,-60%) scale(1.08);box-shadow:0 10px 24px rgba(0,0,0,.25);opacity:.95;margin:0!important}"+
 ".dg-src{opacity:.25!important}.dg-bar{position:fixed;z-index:100002;width:4px;border-radius:2px;background:#e4573d;pointer-events:none;box-shadow:0 0 0 2px rgba(228,87,61,.25)}";
document.head.appendChild(st);
function gameOf(el){for(var i=0;i<GAMES.length;i++){var g=GAMES[i];var L=el.closest(g.line);if(L&&el.closest(g.item)&&L.contains(el))return {g:g,line:L,inLine:true};
  var B=el.closest(g.bank);if(B&&el.closest(g.bitem||g.item))return {g:g,bank:B,inLine:false};}return null;}
function rootOf(g,el){var r=el;while(r&&!(r.querySelector&&r.querySelector(g.bank)&&r.querySelector(g.line)))r=r.parentElement;return r&&r.parentElement||r||document;}
function items(root,g){var L=root.querySelector(g.line);return L?[].slice.call(L.querySelectorAll(g.item)).filter(function(x){return x.parentElement===L||x.closest(g.line)===L;}):[];}
function bankKeys(root,g){var B=root.querySelector(g.bank);if(!B)return [];return [].slice.call(B.querySelectorAll(g.bitem||g.item)).filter(function(b){return !b.classList.contains("used")&&!b.disabled;}).map(function(b){return b.getAttribute("data-i")!=null?"i"+b.getAttribute("data-i"):"k"+b.getAttribute("data-k");});}
function bankBtn(root,g,key){var B=root.querySelector(g.bank);if(!B)return null;var a=key[0]==="i"?"data-i":"data-k",v=key.slice(1);
  return [].slice.call(B.querySelectorAll("["+a+'="'+v+'"]')).find(function(b){return !b.classList.contains("used");})||null;}
function quiet(fn){var p=window.play,c=window.chime;window.__dgSynth=true;try{if(typeof p==="function")window.play=function(){return Promise.resolve();};if(typeof c==="function")window.chime=function(){};fn();}finally{window.__dgSynth=false;if(p)window.play=p;if(c)window.chime=c;}}
/* перестановка через «клики»: снимаем слова с конца до нужного места и ставим обратно в новом порядке — игра сама всё пересчитывает */
function reorder(root,g,from,to,addKey){quiet(function(){
  var its=items(root,g),n=its.length;if(addKey){var bb=bankBtn(root,g,addKey);if(!bb)return;bb.click();its=items(root,g);n=its.length;from=n-1;}
  if(from===to||from<0||to<0)return;var cut=Math.min(from,to),keys=[];
  for(var j=n-1;j>=cut;j--){var cur=items(root,g);var last=cur[cur.length-1];if(!last)break;var before=bankKeys(root,g);last.click();var after=bankKeys(root,g);
    var k=after.find(function(x){return before.indexOf(x)<0;})||after.find(function(x){return before.filter(function(y){return y===x;}).length<after.filter(function(y){return y===x;}).length;});keys.unshift(k);}
  var seq=keys.slice();var mv=seq.splice(from-cut,1)[0];seq.splice(Math.min(to-cut,seq.length),0,mv);
  seq.forEach(function(k){if(!k)return;var b=bankBtn(root,g,k);if(b)b.click();});});}
var D=null,eat=false;
function targetIndex(root,g,x,y,skipEl){var its=items(root,g).filter(function(e){return e!==skipEl;});var L=root.querySelector(g.line);if(!L)return null;
  var lr=L.getBoundingClientRect();if(y<lr.top-40||y>lr.bottom+40||x<lr.left-30||x>lr.right+30)return null;
  if(!its.length)return {i:0,x:lr.left+8,top:lr.top+4,h:Math.max(30,lr.height-8)};
  var best=null;its.forEach(function(e,i){var r=e.getBoundingClientRect();var cy=r.top+r.height/2;var dy=Math.abs(y-cy);
    var before=x<r.left+r.width/2;var cand={i:before?i:i+1,x:before?r.left-3:r.right+3,top:r.top,h:r.height,d:dy*3+Math.min(Math.abs(x-r.left),Math.abs(x-r.right))};
    if(!best||cand.d<best.d)best=cand;});return best;}
addEventListener("pointerdown",function(e){if(e.button>0)return;var t=e.target.closest&&e.target.closest("button,span");if(!t)return;var G=gameOf(t);if(!G)return;
  var el=t.closest(G.inLine?G.g.item:(G.g.bitem||G.g.item));if(!el||el.classList.contains("used"))return;
  D={g:G.g,el:el,inLine:G.inLine,x0:e.clientX,y0:e.clientY,on:false,root:rootOf(G.g,el),id:e.pointerId};},true);
addEventListener("pointermove",function(e){if(!D||e.pointerId!==D.id)return;
  if(!D.on){if(Math.abs(e.clientX-D.x0)+Math.abs(e.clientY-D.y0)<10)return;D.on=true;
    var tip=document.getElementById("tip");if(tip)tip.hidden=true;
    var r=D.el.getBoundingClientRect();D.gh=D.el.cloneNode(true);D.gh.classList.add("dg-ghost");D.gh.style.width=r.width+"px";D.gh.style.height=r.height+"px";document.body.appendChild(D.gh);
    D.el.classList.add("dg-src");D.bar=document.createElement("div");D.bar.className="dg-bar";document.body.appendChild(D.bar);
    if(navigator.vibrate)try{navigator.vibrate(10);}catch(x){}}
  e.preventDefault();D.gh.style.left=e.clientX+"px";D.gh.style.top=e.clientY+"px";
  var ti=targetIndex(D.root,D.g,e.clientX,e.clientY,D.inLine?D.el:null);D.ti=ti;
  if(ti){D.bar.style.display="block";D.bar.style.left=(ti.x-2)+"px";D.bar.style.top=ti.top+"px";D.bar.style.height=ti.h+"px";}else D.bar.style.display="none";},{capture:true,passive:false});
function endDrag(e,cancel){if(!D)return;var d=D;D=null;if(!d.on)return;setTimeout(function(){eat=true;setTimeout(function(){eat=false;},350);},0);eat=false;window.__dgEat=Date.now();
  try{d.gh.remove();d.bar.remove();d.el.classList.remove("dg-src");}catch(x){}
  if(cancel||!d.ti)return;
  if(d.inLine){var its=items(d.root,d.g),from=its.indexOf(d.el);if(from<0)return;var to=d.ti.i;/* индекс среди остальных слов → итоговая позиция */
    if(to!==from)reorder(d.root,d.g,from,to);}
  else{var key=d.el.getAttribute("data-i")!=null?"i"+d.el.getAttribute("data-i"):"k"+d.el.getAttribute("data-k");reorder(d.root,d.g,-1,d.ti.i,key);}}
addEventListener("pointerup",function(e){endDrag(e,false);},true);
addEventListener("pointercancel",function(e){endDrag(e,true);},true);
addEventListener("click",function(e){if(window.__dgSynth)return;if(eat||(window.__dgEat&&Date.now()-window.__dgEat<350&&e.isTrusted)){eat=false;window.__dgEat=0;e.preventDefault();e.stopImmediatePropagation();}},true);
})();
