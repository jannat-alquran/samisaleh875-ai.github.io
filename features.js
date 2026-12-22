/* ===== معاينة اتجاه «أ» — ميزات جديدة: آية اليوم في الواجهة، ختمة ٣٠/٦٠، تذكير الأذكار ===== */
(function(){
  'use strict';
  var $=function(id){return document.getElementById(id)};
  var API='https://api.alquran.cloud/v1/';
  function say(m){try{if(typeof toast==='function')toast(m)}catch(e){}}

  /* ---------- ١) آية اليوم في واجهة بارزة ---------- */
  function dayKey(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
  function dayNum(){return Math.floor(Date.now()/86400000)}
  function heroHTML(){
    return '<div class="jqhero" id="jqHero">'+
      '<div class="k">آية اليوم</div>'+
      '<div class="t" id="jqHeroT">…</div>'+
      '<div class="s" id="jqHeroS"></div>'+
      '<div class="acts"><button class="b gold" type="button" id="jqHeroOpen">افتح في المصحف</button>'+
      '<button class="b" type="button" id="jqHeroTaf">التفسير</button></div></div>';
  }
  async function buildHero(){
    var home=$('home'); if(!home||$('jqHero'))return;
    home.insertAdjacentHTML('afterbegin',heroHTML());
    var cacheKey='jq_hero_'+dayKey(), cached=null;
    try{cached=JSON.parse(localStorage.getItem(cacheKey)||'null')}catch(e){}
    var data=cached;
    if(!data){
      try{
        var n=(dayNum()*7919)%6236+1;
        var r=await fetch(API+'ayah/'+n+'/quran-uthmani');
        if(!r.ok)throw 0;
        var d=(await r.json()).data;
        data={t:d.text,s:d.surah.name+' — آية '+d.numberInSurah,sn:d.surah.number,a:d.numberInSurah,g:n};
        try{localStorage.setItem(cacheKey,JSON.stringify(data))}catch(e){}
      }catch(e){ data=null }
    }
    if(!data){ try{$('jqHero').remove()}catch(e){} return }
    $('jqHeroT').textContent=data.t;
    $('jqHeroS').textContent=data.s;
    $('jqHeroOpen').onclick=function(){try{srOpen(data.sn,data.a)}catch(e){say('تعذر فتح المصحف')}};
    $('jqHeroTaf').onclick=function(){try{openTaf(data.sn,data.a)}catch(e){say('تعذر فتح التفسير')}};
  }

  /* ---------- ٢) الختمة التفاعلية ٣٠/٦٠ يوم ---------- */
  var PAGES=604, KEY='jq_khatma_v1';
  function today0(){var d=new Date();d.setHours(0,0,0,0);return d.getTime()}
  function loadK(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
  function saveK(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  function khatmaHTML(){
    return '<div class="card" id="jqKhatma" style="margin-top:12px">'+
      '<h3 style="margin:0 0 6px;font-size:20px">الختمة التفاعلية</h3>'+
      '<p class="src" style="font-size:16px;line-height:1.8;text-align:right;margin:0">اختر ختمة ٣٠ يوم أو ٦٠ يوم، والموقع يقسّم لك المصحف (٦٠٤ صفحات) ويحفظ تقدمك يوم بيوم على جهازك.</p>'+
      '<div class="jqk"><button class="b" type="button" data-k="30">ختمة ٣٠ يوم</button>'+
      '<button class="b" type="button" data-k="60">ختمة ٦٠ يوم</button>'+
      '<button class="b" type="button" id="jqKReset" style="background:#fbf6e9!important;color:#0b5a46!important">ابدأ من جديد</button></div>'+
      '<div id="jqKBody"></div></div>';
  }
  function renderK(){
    var box=$('jqKBody'); if(!box)return;
    var st=loadK();
    if(!st){
      box.innerHTML='<p class="src" style="text-align:right;font-size:16px;margin:6px 0 0">مفيش ختمة شغالة دلوقتي. اختار ٣٠ أو ٦٠ يوم ونبدأ.</p>';
      return;
    }
    var per=Math.ceil(PAGES/st.days);
    var dayIdx=Math.min(st.days,Math.floor((today0()-st.start)/86400000)+1);
    var done=Math.min(st.days,st.done||0);
    var pct=Math.round(done/st.days*100);
    var from=Math.min(PAGES,done*per+1), to=Math.min(PAGES,(done+1)*per);
    var left=st.days-done;
    var html='<div class="jqkrow"><span class="jqkbig">'+(done>=st.days?'خلصت الختمة 🤍':'اليوم '+dayIdx+' من '+st.days)+'</span>'+
      '<span class="src" style="font-size:15px">'+pct+'٪ خلص</span></div>'+
      '<div class="jqkbar"><i style="width:'+pct+'%"></i></div>';
    if(done<st.days){
      html+='<div class="jqkgrid">'+
        '<div><b>'+from+'–'+to+'</b><span>وردك النهارده</span></div>'+
        '<div><b>'+per+'</b><span>صفحة في اليوم</span></div>'+
        '<div><b>'+left+'</b><span>يوم فاضل</span></div></div>'+
        '<div style="text-align:center;margin-top:6px"><button class="b" type="button" id="jqKDone" style="font-size:19px;padding:10px 22px">خلصت ورد النهارده</button></div>';
    }else{
      html+='<div class="jqkgrid"><div><b>'+st.days+'</b><span>يوم</span></div><div><b>'+PAGES+'</b><span>صفحة</span></div><div><b>١٠٠٪</b><span>الختمة</span></div></div>'+
        '<p class="src" style="text-align:center;font-size:17px">جعله الله عملاً صالحاً متقبلاً. تقدر تبدأ ختمة جديدة من فوق.</p>';
    }
    box.innerHTML=html;
    var b=$('jqKDone');
    if(b)b.onclick=function(){
      var s=loadK()||st; s.done=Math.min(s.days,(s.done||0)+1); saveK(s); renderK();
      say(s.done>=s.days?'تمت الختمة، تقبل الله':'تم تسجيل ورد النهارده');
    };
  }
  function buildKhatma(){
    var q=$('quran'); if(!q||$('jqKhatma'))return;
    q.insertAdjacentHTML('afterbegin',khatmaHTML());
    $('jqKhatma').querySelectorAll('[data-k]').forEach(function(b){
      b.onclick=function(){
        saveK({days:parseInt(b.dataset.k,10),start:today0(),done:0});
        renderK(); say('بدأنا ختمة '+b.dataset.k+' يوم');
      };
    });
    $('jqKReset').onclick=function(){try{localStorage.removeItem(KEY)}catch(e){};renderK();say('اتلغت الختمة الحالية')};
    renderK();
  }

  /* ---------- ٣) تذكير أذكار الصباح والمساء ---------- */
  var AKEY='jq_adhkar_reminder_v1';
  function loadA(){try{return JSON.parse(localStorage.getItem(AKEY)||'null')}catch(e){return null}}
  function saveA(o){try{localStorage.setItem(AKEY,JSON.stringify(o))}catch(e){}}
  function adhHTML(){
    return '<div class="card" id="jqAdh" style="margin-top:12px">'+
      '<h3 style="margin:0 0 6px;font-size:20px">تذكير أذكار الصباح والمساء</h3>'+
      '<p class="src" style="font-size:16px;line-height:1.8;text-align:right;margin:0">تنبيه بسيط في وقته، من غير حساب ولا تسجيل. بيشتغل والتطبيق مفتوح أو في الخلفية على الشاشة، والوقت محفوظ على جهازك؛ ولو أقفلت المتصفح تمامًا مش هيظهر.</p>'+
      '<div class="jqad"><label>وقت الصباح<input type="time" id="jqAdhM" value="06:30"></label>'+
      '<label>وقت المساء<input type="time" id="jqAdhE" value="18:30"></label></div>'+
      '<div style="text-align:center;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">'+
      '<button class="b" type="button" id="jqAdhOn">تشغيل التذكير</button>'+
      '<button class="b" type="button" id="jqAdhOff" style="background:#fbf6e9!important;color:#0b5a46!important">إيقاف</button></div>'+
      '<div class="jqadst" id="jqAdhSt"></div></div>';
  }
  function adhStatus(){
    var s=loadA(), el=$('jqAdhSt'); if(!el)return;
    if(!s||!s.on){el.textContent='التذكير متوقف.';return}
    var perm=(typeof Notification!=='undefined')?Notification.permission:'unsupported';
    el.textContent='التذكير شغال: الصباح '+s.m+' والمساء '+s.e+' — '+(perm==='granted'?'هيوصلك تنبيه على الجهاز.':'سيظهر التنبيه داخل الصفحة عندما تكون مفتوحة (إذن التنبيهات غير متاح).');
  }
  function fire(kind){
    var s=loadA(); if(!s||!s.on)return;
    var today=new Date(); var dk=today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
    if(kind==='m'&&s.lastM===dk)return; if(kind==='e'&&s.lastE===dk)return;
    var title=kind==='m'?'أذكار الصباح':'أذكار المساء';
    var body=kind==='m'?'حان وقت أذكار الصباح — اضغط لتقرأها.':'حان وقت أذكار المساء — اضغط لتقرأها.';
    try{
      if(typeof Notification!=='undefined'&&Notification.permission==='granted'){
        var n=new Notification(title,{body:body,icon:'/brand/jannat-v1/icon-192.png?v=2',tag:'jq-adh-'+kind});
        n.onclick=function(){try{window.focus();show('adhkar')}catch(e){};n.close()};
      }else{ say(title+' — '+body) }
    }catch(e){ say(title) }
    if(kind==='m')s.lastM=dk; else s.lastE=dk; saveA(s);
  }
  function tick(){
    var s=loadA(); if(!s||!s.on)return;
    var d=new Date(), hm=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
    if(hm===s.m)fire('m'); else if(hm===s.e)fire('e');
  }
  function buildAdh(){
    var a=$('adhkar'); if(!a||$('jqAdh'))return;
    a.insertAdjacentHTML('afterbegin',adhHTML());
    var s=loadA()||{};
    if(s.m)$('jqAdhM').value=s.m; if(s.e)$('jqAdhE').value=s.e;
    $('jqAdhOn').onclick=async function(){
      var m=$('jqAdhM').value||'06:30', e=$('jqAdhE').value||'18:30';
      var st=loadA()||{}; st.on=true; st.m=m; st.e=e; saveA(st);
      try{ if(typeof Notification!=='undefined'&&Notification.permission==='default'){ await Notification.requestPermission() } }catch(err){}
      adhStatus(); say('التذكير اتفعّل');
    };
    $('jqAdhOff').onclick=function(){var st=loadA()||{};st.on=false;saveA(st);adhStatus();say('التذكير اتوقف')};
    adhStatus(); setInterval(tick,30000);
  }


  function boot(){
    try{if(typeof hideSplash==='function')hideSplash()}catch(e){}
    setTimeout(function(){try{buildHero()}catch(e){};try{buildKhatma()}catch(e){};try{buildAdh()}catch(e){}},400);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
