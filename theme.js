/* ===== مبدّل اللون: أربع لوحات، الاختيار محفوظ على جهاز الزائر ===== */
(function(){
  'use strict';
  var KEY='jq_theme', DEF='bronze';
  var NAMES={gold:'ذهبي',emerald:'زمردي',bronze:'برونزي',sky:'سماوي',sand:'رملي',olive:'زيتوني',rose:'وردي',amber:'كهرماني',turquoise:'فيروزي',navy:'كحلي',violet:'بنفسجي',charcoal:'فحمي',night:'أسود'};
  var DOTS={gold:'linear-gradient(140deg,#b3893f,#7d5430)',emerald:'linear-gradient(140deg,#0d6b52,#073f32)',bronze:'linear-gradient(140deg,#a8763f,#8a5a30)',sky:'linear-gradient(140deg,#1b6d8c,#17607e)',sand:'linear-gradient(140deg,#a17c3f,#886933)',olive:'linear-gradient(140deg,#77853a,#5f6b2a)',rose:'linear-gradient(140deg,#b8576e,#9d3b52)',amber:'linear-gradient(140deg,#b8762a,#9b6018)',turquoise:'linear-gradient(140deg,#158781,#0f6f6a)',navy:'linear-gradient(140deg,#5b8fc4,#3a6ea5)',violet:'linear-gradient(140deg,#7355b8,#5b3f9e)',charcoal:'linear-gradient(140deg,#8a97a2,#62707b)',night:'linear-gradient(140deg,#c2a877,#7e735a)'};
  function param(){try{var m=location.search.match(/[?&]jqt=([a-z]+)/);return m&&NAMES[m[1]]?m[1]:null}catch(e){return null}}
  function get(){var p=param();if(p)return p;try{var v=localStorage.getItem(KEY);return NAMES[v]?v:DEF}catch(e){return DEF}}
  function set(k){
    if(!NAMES[k])k=DEF;
    var r=document.documentElement;
    r.setAttribute('data-jqt',k);
    /* كلاس متوافق مع jn-theme-* — نفس القيمة، عشان ما يبقاش فيه كتابين */
    var cls=(' '+r.className+' ').replace(/ jn-theme-[a-z]+ /g,' ').replace(/\s+/g,' ').replace(/^ | $/g,'');
    r.className=(cls?cls+' ':'')+'jn-theme-'+k;
    try{localStorage.setItem(KEY,k)}catch(e){}
    paint();
  }
  function paint(){
    var cur=get();
    document.querySelectorAll('.jqtOpt').forEach(function(b){
      var on=b.dataset.k===cur; b.setAttribute('aria-pressed',on?'true':'false');
      var ck=b.querySelector('.ck'); if(ck)ck.innerHTML=on?'<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>':'';
    });
  }
  function icon(){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a2 2 0 0 1 0-4h4a4 4 0 0 0 0-8h-5z"/><circle cx="7.5" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="10" cy="6.6" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>';
  }
  function sheetEl(){
    var s=document.getElementById('jqtSheet');
    if(s)return s;
    s=document.createElement('div');
    s.id='jqtSheet';
    var opts=Object.keys(NAMES).map(function(k){
      return '<button class="jqtOpt" type="button" data-k="'+k+'"><span class="dot" style="background:'+DOTS[k]+'"></span><span>'+NAMES[k]+'</span><span class="ck"></span></button>';
    }).join('');
    s.innerHTML='<div id="jqtBox" role="dialog" aria-modal="true" aria-label="لون الموقع"><button id="jqtX" type="button" aria-label="إغلاق">✕</button><h3>لون الموقع</h3>'+
      '<p>اختار اللي يريّح عينك. الاختيار بيتحفظ على جهازك.</p>'+opts+
      '<button id="jqtClose" type="button">إغلاق</button></div>';
    document.body.appendChild(s);
    s.addEventListener('click',function(e){if(e.target===s)s.classList.remove('on')});
    document.getElementById('jqtClose').onclick=function(){s.classList.remove('on')};
    var xb=document.getElementById('jqtX');
    if(xb) xb.onclick=function(){s.classList.remove('on')};
    /* قفل تمرير الصفحة اللي ورا اللوحة + إغلاق بزر Esc */
    try{
      var syncLock=function(){document.body.classList.toggle('jqt-lock',s.classList.contains('on'))};
      new MutationObserver(syncLock).observe(s,{attributes:true,attributeFilter:['class']});
      syncLock();
    }catch(e){}
    document.addEventListener('keydown',function(e){if((e.key==='Escape'||e.key==='Esc')&&s.classList.contains('on'))s.classList.remove('on')});
    s.querySelectorAll('.jqtOpt').forEach(function(b){
      b.onclick=function(){set(b.dataset.k);setTimeout(function(){s.classList.remove('on')},180)};
    });
    return s;
  }
  function wire(btn){
    if(!btn||btn.dataset.jqtWired==='1')return false;
    btn.dataset.jqtWired='1';
    var sheet=sheetEl();
    btn.onclick=function(){paint();sheet.classList.add('on')};
    var alt=document.getElementById('jqtBtn');
    if(alt&&alt!==btn){alt.style.display='none';alt.setAttribute('aria-hidden','true');}
    paint();
    return true;
  }
  function build(){
    /* اللوحة بتفتح من زرار «الألوان» اللي في الهيدر (#sami_colors). لو لسه ما اتعملش، بنعمل زرار مؤقت. */
    var btn=document.getElementById('sami_colors');
    if(!btn){
      btn=document.getElementById('jqtBtn');
      if(!btn){
        var hdr=document.querySelector('header'); if(!hdr)return;
        btn=document.createElement('button');
        btn.id='jqtBtn'; btn.type='button'; btn.title='لون الموقع'; btn.setAttribute('aria-label','تغيير لون الموقع');
        btn.innerHTML=icon();
        var share=document.getElementById('shbtn');
        if(share&&share.parentNode)share.parentNode.insertBefore(btn,share); else hdr.appendChild(btn);
      }
    }
    wire(btn);
  }
  /* إعادة محاولة: sami-header.js بيعمل #sami_colors بعد theme.js، فبنوصّله لما يظهر */
  function retry(){
    [300,900,1800,3000,5000].forEach(function(ms){
      setTimeout(function(){var b=document.getElementById('sami_colors');if(b&&b.dataset.jqtWired!=='1')wire(b);},ms);
    });
  }
  /* تطبيق فوري قبل الرسم لتفادي الوميض */
  function syncDark(){
    try{document.documentElement.setAttribute('data-jqdark',document.body&&document.body.classList.contains('dark')?'1':'0')}catch(e){}
  }
  document.documentElement.setAttribute('data-jqt',get());
  try{
    if(document.body)syncDark();
    new MutationObserver(syncDark).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class']});
  }catch(e){}
  function bootColors(){ build(); retry(); if(!document.getElementById('jqtSheet')) setTimeout(build,1200); }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootColors);else bootColors();
  window.jqSetTheme=set;
})();
