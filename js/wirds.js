/* v1 (20261219wirds): الأوراد الخمسة — ورد يومي بعدّاد وسلسلة ومنبه (منبه بيشتغل والموقع مفتوح) */
(function(){
  var KEY="jq.wirds.v1";
  var DEF=[
    {id:"quran", name:"ورد القرآن",        target:4,   unit:"صفحات", go:"quran",  hint:"٤ صفحات في المصحف"},
    {id:"adhkar",name:"ورد الأذكار",        target:1,   unit:"مرة",    go:"adhkar", hint:"أذكار الصباح والمساء"},
    {id:"istigh",name:"ورد الاستغفار",      target:100, unit:"مرة",    go:"tasbeeh",hint:"١٠٠ استغفار"},
    {id:"salah", name:"ورد الصلاة على النبي",target:100, unit:"مرة",   go:"tasbeeh",hint:"١٠٠ مرة"},
    {id:"tadab", name:"ورد التدبر",         target:1,   unit:"آية",    go:"tafsir", hint:"آية مع تفسيرها"}
  ];
  var ICON='<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.4l4 2.4-.9 1.5-5.1-3V7z"/></svg>';
  function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
  function load(){var s=null;try{s=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
    if(!s||typeof s!=="object")s={};if(!s.items)s.items={};
    DEF.forEach(function(w){var it=s.items[w.id]||{};s.items[w.id]={n:+(it.n||0),target:+(it.target||w.target),done:!!it.done,day:it.day||"",streak:+(it.streak||0),last:it.last||"",time:it.time||"",on:!!it.on,fired:it.fired||""}});
    s.day=s.day||today();return s}
  function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
  function ar(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
  var S=load();
  function rollDay(){var t=today();if(S.day!==t){S.day=t;DEF.forEach(function(w){var it=S.items[w.id];if(it.day!==t){it.done=false;it.n=0;it.day=t;it.fired=""}});save(S)}}

  function html(){
    return '<div class="card"><h2>'+ICON+'<span>الأوراد الخمسة</span></h2>'
    +'<div class="src" id="wSum" style="font-size:15px;margin-bottom:8px"></div>'
    +'<div class="src" style="font-size:14px;line-height:1.8;margin-bottom:10px">كل ورد بعدّاده وسلسلته. المنبه بيشتغل والموقع مفتوح (تبويب أو تطبيق) — لو قفلت الصفحة خالص مش هيوصلك إشعار، ده محتاج إشعارات من سيرفر.</div>'
    +DEF.map(function(w){return '<div class="wcard" data-w="'+w.id+'" style="border:1px solid #e2dccb;border-radius:16px;padding:12px;margin-bottom:12px;background:#fffdf8">'
      +'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><b style="font-size:18px;color:#1d2a24">'+w.name+'</b><span class="wn" style="font-size:15px;color:#5f6f67"></span></div>'
      +'<div class="src" style="font-size:14px;margin:2px 0 8px">'+w.hint+' · الهدف <span class="wt">'+ar(w.target)+'</span> '+w.unit+'</div>'
      +'<div style="display:grid;grid-template-columns:58px 1fr 58px;gap:8px;align-items:center;direction:rtl">'
        +'<button class="b wminus" type="button" style="min-width:56px;min-height:48px;font-size:22px;background:#fff!important;color:#0e7490!important;border:1.5px solid #cfd9d2!important;box-shadow:none!important" aria-label="أنقص">−</button>'
        +'<div class="wprog" style="flex:1;min-width:110px;text-align:center;font-size:17px;font-weight:800;color:#0e7490"></div>'
        +'<button class="b wplus" type="button" style="min-width:56px;min-height:48px;font-size:22px" aria-label="زود">+</button>'
        +'</div><button class="b wdone" type="button" style="width:100%;min-height:48px;margin-top:8px;padding:10px 14px;font-size:17px">تم</button><div>'
      +'</div>'
      +'<div style="display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap">'
        +'<label class="src" style="font-size:14px">منبه <input class="wtime" type="time" style="font-size:16px;padding:6px 8px;border:1px solid #e2dccb;border-radius:10px"></label>'
        +'<button class="b won" type="button" style="min-height:44px;padding:8px 14px;font-size:15px">تشغيل المنبه</button>'
        +'<button class="b wgo" type="button" style="min-height:44px;padding:8px 14px;font-size:15px;background:#fff!important;color:#0e7490!important;border:1.5px solid #cfd9d2!important;box-shadow:none!important">افتح الورد</button>'
      +'</div>'
      +'</div><div class="wst src" style="font-size:14px;margin-top:6px"></div>'
    +'</div>'}).join("")
    +'<div id="wBanner" class="src" style="display:none;font-size:15px;font-weight:700;color:#7a5a0c;background:#fdf5dc;border:1px solid #ddc27a;border-radius:12px;padding:10px;margin-top:6px"></div>'
    +'</div>'
  }
  function setT(el,v){if(el)el.textContent=v}
  function render(){
    rollDay();
    var doneN=0;
    DEF.forEach(function(w){
      try{
        var it=S.items[w.id],card=document.querySelector('.wcard[data-w="'+w.id+'"]');
        if(!it||!card)return;
        if(it.done)doneN++;
        setT(card.querySelector(".wn"),it.streak?"سلسلة "+ar(it.streak)+" يوم":"");
        setT(card.querySelector(".wprog"),ar(it.n)+" من "+ar(it.target));
        var d=card.querySelector(".wdone");
        if(d){setT(d,it.done?"خلص ✓":"تم");d.style.background=it.done?"#0e7490":"#8a99a3"}
        var tm=card.querySelector(".wtime");if(tm)tm.value=it.time||"";
        var on=card.querySelector(".won");
        if(on){setT(on,it.on?"المنبه شغال":"تشغيل المنبه");on.style.background=it.on?"#0e7490":"#8a99a3"}
        setT(card.querySelector(".wst"),(it.done?"خلصت ورد النهاردة · ":"")+(it.streak?"سلسلة "+ar(it.streak)+" يوم":"لسه ما بدأتش السلسلة"));
      }catch(e){}
    });
    setT(document.getElementById("wSum"),"النهاردة: "+ar(doneN)+" من "+ar(DEF.length)+" أوراد خلصت");
  }
  function bind(){
    DEF.forEach(function(w){
      var card=document.querySelector('.wcard[data-w="'+w.id+'"]');if(!card)return;
      var it=S.items[w.id];
      card.querySelector(".wplus").onclick=function(){it.n=Math.min(it.target,it.n+1);if(it.n>=it.target&&!it.done)markDone(w.id);save(S);render()};
      card.querySelector(".wminus").onclick=function(){it.n=Math.max(0,it.n-1);if(it.n<it.target){it.done=false}save(S);render()};
      card.querySelector(".wdone").onclick=function(){if(it.done){it.done=false;it.n=0}else{markDone(w.id)}save(S);render()};
      card.querySelector(".wtime").onchange=function(){it.time=this.value;save(S);render()};
      card.querySelector(".won").onclick=function(){
        if(it.on){it.on=false;save(S);render();return}
        if(!it.time){alert("حدّد وقت المنبه الأول");return}
        it.on=true;
        try{if(window.Notification&&Notification.permission==="default")Notification.requestPermission()}catch(e){}
        save(S);render();
      };
      card.querySelector(".wgo").onclick=function(){try{show(w.go)}catch(e){location.href="/"+w.go+"/"}return false};
    });
  }
  function markDone(id){
    var it=S.items[id],t=today();
    it.done=true;it.n=it.target;
    if(it.last!==t){var y=new Date(Date.now()-864e5),ys=y.getFullYear()+"-"+("0"+(y.getMonth()+1)).slice(-2)+"-"+("0"+y.getDate()).slice(-2);
      it.streak=(it.last===ys?it.streak+1:1);it.last=t;it.day=t}
  }
  function notify(w){
    var txt=w.name+" · "+w.hint;
    try{if(window.Notification&&Notification.permission==="granted")new Notification("وقت "+w.name,txt)}catch(e){}
    var b=document.getElementById("wBanner");
    if(b){b.style.display="block";b.textContent="⏰ وقت "+w.name+" — "+w.hint}
  }
  function tick(){
    rollDay();
    var now=new Date(),t=today(),hm=("0"+now.getHours()).slice(-2)+":"+("0"+now.getMinutes()).slice(-2);
    DEF.forEach(function(w){var it=S.items[w.id];
      if(!it.on||!it.time||it.done||it.fired===t)return;
      if(hm>=it.time){it.fired=t;save(S);notify(w);render()}});
  }
  function mount(){
    if(document.getElementById("wirdsBox"))return;
    var host=document.getElementById("wirdp");
    var box=document.createElement("div");box.id="wirdsBox";box.innerHTML=html();
    if(host){host.appendChild(box)}
    else{var main=document.querySelector("main");if(!main)return;var sec=document.createElement("section");sec.id="wirds";sec.appendChild(box);main.appendChild(sec)}
    bind();render();tick();
    setInterval(tick,20000);
    document.addEventListener("visibilitychange",function(){if(!document.hidden){rollDay();render();tick()}});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
