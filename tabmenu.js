/* Нижние вкладки прячутся в меню: открываются кнопкой в левом нижнем углу */
(function(){
  function init(){
    var bar=document.querySelector('nav.tabbar');if(!bar||document.getElementById('tmBtn'))return;
    var st=document.createElement('style');
    st.textContent=
      'nav.tabbar{transform:translateY(110%);transition:transform .22s ease;z-index:41!important;border-radius:20px 20px 0 0;box-shadow:0 -8px 30px rgba(0,0,0,.18);padding-top:12px!important;padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))!important}'+
      'nav.tabbar .in{grid-template-columns:repeat(4,1fr)!important;row-gap:8px!important}'+
      'nav.tabbar button{padding:8px 0!important;font-size:11.5px!important}'+
      'nav.tabbar button span{font-size:24px!important}'+
      'html.tm-open nav.tabbar{transform:none}'+
      '#tmBg{position:fixed;inset:0;background:rgba(10,14,26,.35);z-index:40;opacity:0;pointer-events:none;transition:opacity .2s}'+
      'html.tm-open #tmBg{opacity:1;pointer-events:auto}'+
      '#tmBtn{position:fixed;left:max(14px,env(safe-area-inset-left,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:42;height:54px;min-width:54px;padding:0 16px 0 12px;border:0;border-radius:27px;background:#1239d8;color:#fff;font:700 14px/1 system-ui,-apple-system,sans-serif;display:flex;align-items:center;gap:8px;box-shadow:0 6px 18px rgba(18,57,216,.4);cursor:pointer}'+
      '#tmBtn .ic{font-size:22px;line-height:1}'+
      '#tmBtn .bur{display:grid;gap:3px}#tmBtn .bur i{display:block;width:16px;height:2px;border-radius:2px;background:#fff;transition:transform .2s,opacity .2s}'+
      'html.tm-open #tmBtn .bur i:nth-child(1){transform:translateY(5px) rotate(45deg)}html.tm-open #tmBtn .bur i:nth-child(2){opacity:0}html.tm-open #tmBtn .bur i:nth-child(3){transform:translateY(-5px) rotate(-45deg)}'+
      '#tmBtn .dt{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:#ff5a4e;border:2px solid #fff}';
    document.head.appendChild(st);
    var bg=document.createElement('div');bg.id='tmBg';document.body.appendChild(bg);
    var b=document.createElement('button');b.id='tmBtn';b.type='button';b.setAttribute('aria-label','Меню вкладок');
    document.body.appendChild(b);
    function cur(){return bar.querySelector('button[aria-selected="true"]')}
    function paint(){
      var c=cur(),ic=c&&c.querySelector('span'),nm=c?[].filter.call(c.childNodes,function(n){return n.nodeType===3}).map(function(n){return n.textContent}).join('').trim():'Меню';
      var dot=[].some.call(bar.querySelectorAll('.dot'),function(d){return !d.hidden&&getComputedStyle(d).display!=='none'});
      b.innerHTML='<span class="bur"><i></i><i></i><i></i></span><span class="ic">'+(ic?ic.textContent:'')+'</span><span>'+nm+'</span>'+(dot?'<span class="dt"></span>':'');
    }
    function set(o){document.documentElement.classList.toggle('tm-open',o)}
    b.onclick=function(){set(!document.documentElement.classList.contains('tm-open'))};
    bg.onclick=function(){set(false)};
    bar.addEventListener('click',function(e){if(e.target.closest('button'))setTimeout(function(){set(false);paint()},60)});
    new MutationObserver(paint).observe(bar,{subtree:true,attributes:true,attributeFilter:['aria-selected','hidden']});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
    paint();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
