/* Перевод слова (#tip): быстро показался — быстро ушёл и не мешает нажимать другие слова.
   Зажала слово — перевод висит, пока держишь палец (и ещё 1,5 с после). */
(function(){
function init(){var t=document.getElementById("tip");if(!t||t.__fix)return;t.__fix=1;
  var st=document.createElement("style");
  st.textContent="#tip{pointer-events:none}#tip button,#tip a,#tip .my-add{pointer-events:auto}button{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}";
  document.head.appendChild(st);
  var down=false,hold=false,tm=0,ht=0,px=0,py=0,eatClick=false;
  function hide(){clearTimeout(tm);t.hidden=true;}
  function arm(ms){clearTimeout(tm);tm=setTimeout(function(){if(down&&hold)return;t.hidden=true;},ms);}
  addEventListener("pointerdown",function(e){
    if(!t.hidden&&!t.contains(e.target))hide();
    down=true;hold=false;px=e.clientX;py=e.clientY;clearTimeout(ht);
    ht=setTimeout(function(){if(!down)return;hold=true;
      try{var hit=window.glWordAt&&glWordAt(px,py);if(hit&&window.glTipAt){glTipAt(hit);eatClick=true;}}catch(x){}
      if(!t.hidden)clearTimeout(tm);},380);},true);
  addEventListener("pointermove",function(e){if(down&&!hold&&(Math.abs(e.clientX-px)>12||Math.abs(e.clientY-py)>12)){clearTimeout(ht);}},true);
  addEventListener("pointerup",function(){clearTimeout(ht);down=false;if(hold&&!t.hidden)arm(1500);hold=false;},true);
  addEventListener("pointercancel",function(){clearTimeout(ht);down=false;if(hold&&!t.hidden)arm(1500);hold=false;},true);
  /* после долгого нажатия слово не выбирается как ответ */
  addEventListener("click",function(e){if(window.__dgSynth)return;if(eatClick){eatClick=false;if(!t.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();}}},true);
  addEventListener("contextmenu",function(e){if(e.target.closest&&e.target.closest("button"))e.preventDefault();},true);
  new MutationObserver(function(){if(!t.hidden)arm(down&&hold?600000:1600);}).observe(t,{attributes:true,attributeFilter:["hidden"],childList:true,subtree:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
setTimeout(init,1500);
})();
