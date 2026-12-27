/* Jannat Digital Experience — progressive, dependency-free hero mount. */
(function(){
  "use strict";
  if(window.__jnArenaMounted)return;
  window.__jnArenaMounted=true;
  function mount(){
    var tiles=document.querySelector(".tiles");
    if(!tiles||document.querySelector(".jn-arena"))return;
    var hero=document.createElement("section");
    hero.className="jn-arena";
    hero.setAttribute("aria-labelledby","jnArenaTitle");
    hero.innerHTML=
      '<div class="jn-arena-copy">'+
        '<p class="jn-arena-kicker">رحلة معرفة وطمأنينة</p>'+
        '<h2 class="jn-arena-title" id="jnArenaTitle">افتح أبواب <span>القرآن والعلم</span></h2>'+
        '<p class="jn-arena-lead">مساحة معرفية تجمع القرآن الكريم وتفسيره، والسنة النبوية، والأذكار، وعلوم الإسلام في تجربة رقمية هادئة وسهلة التصفّح.</p>'+
        '<div class="jn-arena-actions">'+
          '<a class="jn-arena-primary" href="quran/">ابدأ بالقرآن الكريم <span aria-hidden="true">←</span></a>'+
          '<a class="jn-arena-secondary" href="adhkar/">الأذكار اليومية</a>'+
        '</div>'+
      '</div>'+
      '<div class="jn-arena-art" aria-hidden="true">'+
        '<img src="brand/jannat-live/design.webp" width="1200" height="900" alt="" fetchpriority="high" decoding="async">'+
        '<span class="jn-arena-art-caption">جنة القرءان<small>معرفةٌ تُقرأ.. وأثرٌ يبقى</small></span>'+
      '</div>';
    var mosque=document.querySelector(".jn-mosque");
    if(mosque&&mosque.parentNode)mosque.parentNode.insertBefore(hero,mosque);
    else tiles.parentNode.insertBefore(hero,tiles);
    if("IntersectionObserver" in window && !(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)){
      hero.style.opacity="0";
      hero.style.transform="translateY(18px)";
      hero.style.transition="opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)";
      var observer=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(!entry.isIntersecting)return;
          hero.style.opacity="1";hero.style.transform="none";
          observer.disconnect();
        });
      },{threshold:.08});
      observer.observe(hero);
    }
    if(window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      hero.addEventListener("pointermove",function(e){
        var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        hero.style.setProperty("--jn-pointer-x",(x*12).toFixed(2)+"px");
        hero.style.setProperty("--jn-pointer-y",(y*8).toFixed(2)+"px");
      },{passive:true});
      hero.addEventListener("pointerleave",function(){
        hero.style.removeProperty("--jn-pointer-x");hero.style.removeProperty("--jn-pointer-y");
      },{passive:true});
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});
  else mount();
})();
