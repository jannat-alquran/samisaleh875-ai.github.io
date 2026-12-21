/* أزرار تنقل ثابتة: رجوع، تقدم، أعلى، أسفل — تعمل في كل صفحات جنة القرءان */
(function(){
 if(window.__nav4)return; window.__nav4=1;
 var css='.nav4{position:fixed;left:12px;bottom:12px;z-index:45;display:flex;flex-direction:column;gap:8px;direction:ltr}'
 +'.nav4 button{width:46px;height:46px;min-width:44px;min-height:44px;border-radius:14px;border:2px solid #0e7490;background:#fff;color:#0e7490;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 2px 8px #0002;touch-action:manipulation}'
 +'.nav4 button svg{width:24px;height:24px;display:block;fill:currentColor}'
 +'.nav4 button:active{transform:scale(.96)}'
 +'.nav4 button[disabled]{opacity:.38;cursor:default;box-shadow:none}'
 +'body.dark .nav4 button{background:#12303f;color:#8fe3c9;border-color:#2f7d68;box-shadow:0 2px 8px #0006}'
 +'body.hc .nav4 button{background:#000;color:#fff;border-color:#fff}'
 +'@media(max-width:400px){.nav4{left:8px;bottom:8px;gap:6px}.nav4 button{width:44px;height:44px;border-radius:12px}.nav4 button svg{width:22px;height:22px}}'
 +'@media print{.nav4{display:none}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var SVG={
  back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 16 12l-7.5 7.5-1.7-1.7L12.6 12 6.8 6.2z"/></svg>',
  fwd:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 8 12l7.5 7.5 1.7-1.7L11.4 12l5.8-5.8z"/></svg>',
  up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5 4.5 13l1.7 1.7L11 9.9V19h2V9.9l4.8 4.8L19.5 13z"/></svg>',
  down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 18.5 19.5 11l-1.7-1.7L13 14.1V5h-2v9.1L6.2 9.3 4.5 11z"/></svg>'
 };
 var w=document.createElement('div');w.className='nav4';w.setAttribute('role','group');w.setAttribute('aria-label','أزرار التنقل');
 w.innerHTML='<button type="button" data-k="up" aria-label="أعلى الصفحة" title="أعلى الصفحة">'+SVG.up+'</button>'
  +'<button type="button" data-k="back" aria-label="رجوع" title="رجوع">'+SVG.back+'</button>'
  +'<button type="button" data-k="fwd" aria-label="تقدم" title="تقدم">'+SVG.fwd+'</button>'
  +'<button type="button" data-k="down" aria-label="أسفل الصفحة" title="أسفل الصفحة">'+SVG.down+'</button>';
 document.body.appendChild(w);
 var b=w.querySelector('[data-k=back]'),f=w.querySelector('[data-k=fwd]'),u=w.querySelector('[data-k=up]'),d=w.querySelector('[data-k=down]');
 var canFwd=false;
 function sync(){b.disabled=!(history.length>1);f.disabled=!canFwd}
 b.addEventListener('click',function(){canFwd=true;history.back();setTimeout(sync,400)});
 f.addEventListener('click',function(){history.forward();setTimeout(sync,400)});
 u.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
 d.addEventListener('click',function(){window.scrollTo({top:document.documentElement.scrollHeight,behavior:'smooth'})});
 window.addEventListener('popstate',sync);
 sync();
})();

/* إخفاء اللغات التي ليس لها نصوص فعلية في الموقع */
(function(){function ready(){var g=document.getElementById('jqlangG'),out=[];if(g){for(var i=0;i<g.children.length;i++){var d=g.children[i].getAttribute('data-l');if(d)out.push(d)}}return out}function run(){var s=document.getElementById('lang');if(!s)return;var KEEP=ready();if(KEEP.length<2)return;[].slice.call(s.options).forEach(function(o){if(KEEP.indexOf(o.value)===-1)o.remove()});try{var l=localStorage.getItem('lg');if(l&&KEEP.indexOf(l)!==-1){s.value=l}else if(l&&KEEP.indexOf(l)===-1){localStorage.setItem('lg','en');s.value='en'}}catch(e){}}if(!ready().length){document.addEventListener('DOMContentLoaded',run);setTimeout(run,900)}run();try{var st=document.createElement('style');st.id='jqlgW';st.textContent='#lang{width:auto!important;min-width:96px!important;max-width:none!important;padding:4px 10px!important}';document.head.appendChild(st)}catch(e){}})();

/* ===== التفسير: الميسر والسعدي — بيانات مركز تفسير للدراسات القرآنية (CC BY 4.0) ===== */
(function(){
 if(window.__jqTafMod)return; window.__jqTafMod=1;
 function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
function en(){try{var g=(typeof LG!=='undefined'&&LG)?LG:(window.jqLang||document.documentElement.lang||'');return /^en/i.test(String(g))}catch(e){return false}}
 var L={ar:{t:'التفسير',m:'الميسر',s:'السعدي',more:'اقرأ المزيد',less:'اقصر',close:'إغلاق',
   att:'المصدر: مركز تفسير للدراسات القرآنية (<a href="https://tafsir.net" target="_blank" rel="noopener">tafsir.net</a>) — النص منقول كما هو دون تعديل. الرخصة: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>',
   hint:'اضغط على أي آية لتقرأ تفسيرها',ay:'الآية'},
  en:{t:'Tafsir',m:'Al-Muyassar',s:'As-Saadi',more:'Read more',less:'Show less',close:'Close',
   att:'Source: Tafsir Center for Quranic Studies (<a href="https://tafsir.net" target="_blank" rel="noopener">tafsir.net</a>) — reproduced verbatim, without modification. Licence: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>',
   hint:'Tap any verse to read its tafsir',ay:'Verse'}};
 var LIM=600, ed='m', curS=0, curA=0, cache={}, expanded=false, shown=false;
 function t(){return en()?L.en:L.ar}
 function pad3(n){n=String(n);while(n.length<3)n='0'+n;return n}
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
 var card,hd,sub,tb,tx,more,att,close,hint;
 function build(){
  var reader=document.getElementById('reader'), text=document.getElementById('text');
  if(!reader||!text||document.getElementById('jqtaf'))return false;
  var st=document.createElement('style');
  st.textContent='#jqtaf{display:none}#jqtaf.on{display:block!important;background:#fff;border-radius:16px;padding:16px 14px;box-shadow:0 2px 10px #0002;margin:10px 0 4px}#jqtaf h2{font-size:20px;margin:0 0 2px;color:#0e7490}'
   +'#jqtaf .jqsub{font-size:16px;color:#31555f;margin:0 0 10px}'
   +'#jqtaf .jqtb{display:flex;gap:8px;flex-wrap:nowrap;overflow-x:auto;margin:0 0 10px;padding-bottom:2px}'
   +'#jqtaf .jqtb button{flex:0 0 auto;min-height:44px;padding:8px 14px;border:2px solid #0e7490;border-radius:12px;background:#fff;color:#0e7490;font:inherit;font-size:17px;font-weight:800;cursor:pointer}'
   +'#jqtaf .jqtb button[aria-pressed="true"]{background:#0e7490;color:#fff}'
   +'#jqtaf .jqtx{font-size:19px;line-height:2;color:#12303a;white-space:pre-wrap}'
   +'#jqtaf .jqmore,#jqtaf .jqclose{min-height:44px;padding:8px 16px;border:2px solid #0e7490;border-radius:12px;background:#fff;color:#0e7490;font:inherit;font-size:17px;font-weight:800;cursor:pointer;margin-top:10px}'
   +'#jqtaf .jqclose{border-color:#7a8f96;color:#31555f;margin-inline-start:8px}'
   +'#jqtaf .jqatt{margin-top:12px;padding-top:10px;border-top:1px solid #cfe3ea;font-size:16px;line-height:1.9;color:#1d3f47}'
   +'#jqtaf .jqatt a{color:#0b6b86}'
   +'#jqhint{font-size:16px;color:#31555f;margin:6px 0 0;text-align:center}'
   +'body.dark #jqtaf .jqtx{color:#e6f1f5}body.dark #jqtaf .jqatt{color:#b9d6de}body.dark #jqtaf h2{color:#8fe3c9}';
  document.head.appendChild(st);
  card=el('div','jqcard'); card.id='jqtaf';
  hd=el('h2'); sub=el('p','jqsub'); tb=el('div','jqtb'); tx=el('div','jqtx'); more=el('button','jqmore'); close=el('button','jqclose'); att=el('p','jqatt');
  tb.setAttribute('role','group');
  ['m','s'].forEach(function(k){var b=el('button');b.type='button';b.setAttribute('data-e',k);b.addEventListener('click',function(){ed=k;expanded=false;paint();load()});tb.appendChild(b)});
  more.type='button'; close.type='button';
  more.addEventListener('click',function(){expanded=!expanded;paint()});
  close.addEventListener('click',function(){card.classList.remove('on');shown=false;var s=document.querySelectorAll('#text .v.sel');[].forEach.call(s,function(x){x.classList.remove('sel')})});
  card.appendChild(hd);card.appendChild(sub);card.appendChild(tb);card.appendChild(tx);card.appendChild(more);card.appendChild(close);card.appendChild(att);
  reader.appendChild(card);
  hint=el('p','jqhint'); hint.id='jqhint'; text.parentNode.insertBefore(hint,text);
  text.addEventListener('click',function(ev){var v=ev.target;while(v&&v!==text&&!(v.classList&&v.classList.contains('v')))v=v.parentNode;if(!v||v===text)return;
    var n=null,m=/pick\((\d+)/.exec(v.getAttribute('onclick')||'');if(m)n=+m[1];
    setTimeout(function(){open(n)},30)},true);
  return true;
 }
 function sname(){try{var e=document.getElementById('sname');return (e&&e.textContent||'').trim()}catch(e){return ''}}
 function label(){
  var x=t();var sn=sname();hd.textContent=(sn?sn+' — ':'')+x.ay+' '+num(curA);sub.textContent=x[ed];more.textContent=expanded?x.less:x.more;close.textContent=x.close;att.innerHTML=x.att;hint.textContent=x.hint;
  [].forEach.call(tb.querySelectorAll('button'),function(b){var k=b.getAttribute('data-e');b.textContent=x[k];b.setAttribute('aria-pressed',k===ed?'true':'false')});
 }
 function num(n){try{return String(n)}catch(e){return String(n)}}
 function paint(){
  label();
  var d=cache[curS];var s=d?(d[String(curA)]||''):null;
  if(s===null){tx.textContent='…';return}
  if(!s){tx.textContent=en()?'(no tafsir for this verse)':'(لا يوجد تفسير لهذه الآية)';more.style.display='none';return}
  if(expanded||s.length<=LIM){tx.textContent=s;more.style.display=s.length>LIM?'inline-block':'none'}
  else{tx.textContent=s.slice(0,LIM).replace(/\s+\S*$/,'')+'…';more.style.display='inline-block'}
 }
 function surahNo(){
  try{if(typeof window.cur==='number'&&window.cur)return window.cur}catch(e){}
  var p=null;try{p=JSON.parse(localStorage.getItem('jq_pos')||'null')}catch(e){}
  if(p&&p.s)return p.s;
  try{var l=JSON.parse(localStorage.getItem('jq_last')||'null');if(l&&l.s)return l.s}catch(e){}
  return 1;
 }
 function load(){
  var s=curS||surahNo();
  if(cache[s]){paint();return}
  tx.textContent='…';
  fetch('/tafsir/'+(ed==='s'?'s':'m')+'/'+pad3(s)+'.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(d){cache[s]=d;paint()}).catch(function(){tx.textContent=en()?'Could not load the tafsir':'تعذر تحميل التفسير';more.style.display='none'})
 }
 function open(a){
  var s=surahNo();
  if(!a){var m=/pick\((\d+)/;a=curA}
  curS=s;curA=a;shown=true;try{var _rd=document.getElementById('reader');if(_rd&&card.parentNode!==_rd)_rd.appendChild(card)}catch(e){}card.classList.add('on');paint();load();
  try{card.scrollIntoView({block:'nearest'})}catch(e){}
 }
 ready(function(){
  if(!build())return;
  var _o=window.openS;if(typeof _o==='function'){window.openS=function(n){var r=_o.apply(this,arguments);curS=n;cache[n]=cache[n]||null;if(shown){curA=1;paint();load()}return r}}
  var _p=window.pick;if(typeof _p==='function'){window.pick=function(a,e){var r=_p.apply(this,arguments);try{show('quran')}catch(x){}try{open(a)}catch(x){}return r}}
  label();
 });
})();

/* إخفاء أسهم التنقل العائمة على الشاشات الصغيرة (الموبايل) */
(function(){var st=document.createElement('style');st.textContent='.nav4,.nav4h{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}';document.head.appendChild(st)})();

/* استكمال إزالة الصوت: إخفاء أسطر الإسناد الصوتية فقط (أعمق عنصر يحتوي النص) */
(function(){
 if(window.__jqNoAudio2)return; window.__jqNoAudio2=1;
 function leaf(txt){
  var d=document.querySelectorAll('div, p'), hit=[];
  for(var i=0;i<d.length;i++){
   var t=d[i].textContent||'';
   if(t.indexOf(txt)===-1)continue;
   var sub=d[i].querySelectorAll('div, p'), deeper=false;
   for(var j=0;j<sub.length;j++){if((sub[j].textContent||'').indexOf(txt)!==-1){deeper=true;break}}
   if(!deeper)hit.push(d[i]);
  }
  return hit;
 }
 function hide(){
  try{
   ['api.quran.com','verses.quran.com'].forEach(function(k){
    leaf(k).forEach(function(e){e.style.display='none'});
   });
  }catch(e){}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hide);else hide();
 setTimeout(hide,1500);setTimeout(hide,4000);
})();

/* ===== v262: مسافة أسفل كارت التفسير + إيقاف صوت quran.com نهائيًا =====
   سبب إيقاف الصوت: شروط موقع quran.com تمنع الاستخدام غير الشخصي/غير التجاري ونشر المحتوى
   https://quran.com/terms-and-conditions  §1.4 «...FOR YOUR PERSONAL, NON-COMMERCIAL USE ONLY...»
   §2.3 «...you will not copy, reproduce, alter, modify, create derivative works from, rent, lease,
   loan, sell, distribute or publicly display any of the Content (except for your own personal,
   non commercial use) accessed by the Service without the prior written consent of Quran.com.»
   ثم في v384: اتشال الاعتماد على quran.com بالكامل، والاستماع آية بآية بقى من everyayah.com
   (أرشيف مفتوح بلا مفاتيح ولا حساب) بنفس القارئ محمد صديق المنشاوي مرتّل. لذلك رجع زر «آية بآية» شغّال. */
(function(){
 function addCss(){try{var st=document.createElement('style');
  st.textContent='#jqtaf.on{margin-bottom:96px!important}#reader{padding-bottom:6px}';
  document.head.appendChild(st);}catch(e){}}
 function hideListen(){try{[].forEach.call(document.querySelectorAll('button'),function(b){
  var t=(b.textContent||'').trim();if(false&&/استمع للآية|Listen to the verse|Listen to verse/.test(t))b.style.display='none';});}catch(e){}}
 function init(){addCss();hideListen();setTimeout(hideListen,1500);setTimeout(hideListen,4000);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 setTimeout(init,2000);
 /* v384: مفيش تعطيل لـ jqAyahs — الصوت بقى من everyayah.com */
})();

/* ===== v264: إرجاع مشغّل تلاوة السورة (mp3quran.net) بعد التحقق من ترخيصه =====
   المصدر: https://www.mp3quran.net/ar/privacy — «الحقوق: جميع الحقوق متاحة للجميع و يحق لأي زائر أو مطور استخدام اي مادة أو رابط من الموقع»
   النسخة الإنجليزية: https://www.mp3quran.net/privacy-en.html — «Copyrights: All rights are available to everyone, and we allow any visitor or developer to copy any material or use any link on the website.»
   بناءً على ذلك: يُعرض مشغّل التلاوة وسطر المصدر mp3quran.net كما في باقي الأقسام.
   ملاحظة: صوت quran.com (api.quran.com / verses.quran.com) يظل ملغيًا لعدم السماح به في شروطه. */
(function(){
 if(window.__jqAudioBack)return; window.__jqAudioBack=1;
 function show(el){try{if(el&&el.style.display==='none'){el.style.display='';}}catch(e){}}
 function targets(){
  var out=[],rd=document.getElementById('reader');if(!rd)return out;
  [].forEach.call(rd.children,function(c){
   if(c.children&&c.children.length&&c.querySelector&&c.querySelector('div,section,audio'))return;
   var x=c.textContent||'';
   if(c.id==='qa'||/mp3quran/i.test(x)||/القارئ|Reciter/.test(x))out.push(c);
  });
  return out;
 }
 function boot(){
  var rd=document.getElementById('reader');if(!rd)return;
  var run=function(){targets().forEach(show)};
  try{var mo=new MutationObserver(run);mo.observe(rd,{attributes:true,subtree:true,attributeFilter:['style'],childList:true});}catch(e){}
  run();setInterval(run,500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
 setTimeout(boot,2500);
})();

/* ===== v265: نص إسناد تلاوة السورة بنص ترخيص mp3quran الحرفي ===== */
(function(){
 if(window.__jqAudioTxt)return; window.__jqAudioTxt=1;
 var AR='المصدر: mp3quran.net — الموقع يذكر: «جميع الحقوق متاحة للجميع ويحق لأي زائر أو مطور استخدام أي مادة أو رابط من الموقع». روابط استماع فقط ولا نستضيف أي ملف.';
 var EN='Source: mp3quran.net — the site states: "All rights are available to everyone, and we allow any visitor or developer to copy any material or use any link on the website." Streaming links only; we host no files.';
 function fix(){try{
  var rd=document.getElementById('reader');if(!rd)return;
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  [].forEach.call(rd.children,function(c){
   if(c.children&&c.children.length)return;
   var x=(c.textContent||'').trim();
   if(/^المصدر: mp3quran/.test(x)||/^Source: mp3quran/.test(x)){
    var want=en?EN:AR; if(x!==want)c.textContent=want;
   }
  });
 }catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
 setTimeout(fix,1500);setInterval(fix,900);
})();

/* ===== v266: عنوان كارت التفسير بالإنجليزية في وضع EN (اسم السورة كما في الفهرس) ===== */
(function(){
 if(window.__jqTafEnTitle)return; window.__jqTafEnTitle=1;
function en(){try{var g=(typeof LG!=='undefined'&&LG)?LG:(window.jqLang||document.documentElement.lang||'');return /^en/i.test(String(g))}catch(e){return false}}
 function idxName(n){
  try{
   var b=document.querySelector('#surahs button[onclick="openS('+n+')"]');
   if(b){var t=(b.childNodes[0]&&b.childNodes[0].nodeValue||'').trim();var m=/^\s*\d+\s*[.\u0660-\u0669]*\s*(.+)$/.exec(t);if(m&&m[1])return m[1].trim()}
  }catch(e){}
  try{if(typeof S!=='undefined'&&S[n-1]&&S[n-1].englishName)return S[n-1].englishName}catch(e){}
  return '';
 }
 function ayah(){
  try{var all=document.querySelectorAll('#text .v');for(var i=0;i<all.length;i++)if(all[i].classList.contains('sel'))return i+1}catch(e){}
  return null;
 }
 function fix(){
  try{
   if(!en())return;
   var c=document.getElementById('jqtaf');if(!c||c.className.indexOf('on')===-1)return;
   var h=c.querySelector('h2');if(!h)return;
   var n=(typeof cur!=='undefined'&&cur)?cur:null;if(!n)return;
   var a=ayah();if(!a)return;
   var nm=idxName(n);if(!nm)return;
   var want=nm+' \u2014 Verse '+a;
   if((h.textContent||'').trim()!==want)h.textContent=want;
  }catch(e){}
 }
 setTimeout(fix,1200);setInterval(fix,800);
})();

/* ===== v267: إزالة تكرار اسم الطبعة (كان يظهر مرة كسطر تحت العنوان ومرة كتبويب) ===== */
(function(){
 if(window.__jqTafSub)return; window.__jqTafSub=1;
 function add(){try{var st=document.createElement('style');
  st.textContent='#jqtaf .jqsub{display:none!important}';
  document.head.appendChild(st);}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
 setTimeout(add,1500);
})();

/* ===== v268: ترجمة ملاحظة المصحف إلى الإنجليزية في وضع EN =====
   النص الأصلي في index.html: <div class="note">النص برواية حفص (alquran.cloud) والتفاسير منها أيضاً. راجع المصحف وكتب التفسير عند الحاجة.</div> */
(function(){
 if(window.__jqNoteEn)return; window.__jqNoteEn=1;
 var AR='النص برواية حفص (alquran.cloud) والتفاسير منها أيضاً. راجع المصحف وكتب التفسير عند الحاجة.';
 var EN='Quran text in the Hafs narration (alquran.cloud); the tafsirs come from the same source. Check the mushaf and printed tafsirs when needed.';
function en(){try{var g=(typeof LG!=='undefined'&&LG)?LG:(window.jqLang||document.documentElement.lang||'');return /^en/i.test(String(g))}catch(e){return false}}
 function fix(){
  try{
   var want=en()?EN:AR;
   [].forEach.call(document.querySelectorAll('div.note'),function(n){
    var t=(n.textContent||'').trim();
    if(t===AR||t===EN){if(t!==want)n.textContent=want;}
   });
  }catch(e){}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
 setTimeout(fix,1200);setInterval(fix,900);
})();

/* ===== v269: اسم السورة في عنوان المصحف بالإنجليزية في وضع EN ===== */
(function(){
 if(window.__jqSnameEn)return; window.__jqSnameEn=1;
function en(){try{var g=(typeof LG!=='undefined'&&LG)?LG:(window.jqLang||document.documentElement.lang||'');return /^en/i.test(String(g))}catch(e){return false}}
 function idxName(n){
  try{
   var b=document.querySelector('#surahs button[onclick="openS('+n+')"]');
   if(b){var t=(b.childNodes[0]&&b.childNodes[0].nodeValue||'').trim();var m=/^\s*\d+\s*[.\u0660-\u0669]*\s*(.+)$/.exec(t);if(m&&m[1])return m[1].trim()}
  }catch(e){}
  try{if(typeof S!=='undefined'&&S[n-1]&&S[n-1].englishName)return S[n-1].englishName}catch(e){}
  return '';
 }
 function fix(){
  try{
   var n=(typeof cur!=='undefined'&&cur)?cur:null;if(!n)return;
   var el=document.getElementById('sname');if(!el)return;
   var want='';
   if(en()){var nm=idxName(n);want=nm?('Surah '+nm):''}
   else{try{if(typeof S!=='undefined'&&S[n-1]&&S[n-1].name)want=S[n-1].name}catch(e){}}
   if(want&&(el.textContent||'').trim()!==want)el.textContent=want;
  }catch(e){}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
 setTimeout(fix,1500);setInterval(fix,900);
})();

/* ===== v277: قسم «أسئلة وأجوبة» — بنك أسئلة موثّق، يتوسّع على دفعات =====
   البيانات في qa.json بجوار الصفحة. كل عنصر: {t: الموضوع, q/a: السؤال والجواب بالعربية,
   qe/ae: بالإنجليزية, s/se: سطر المصدر, u: رابط المصدر الذي يُفتح}.
   قواعد الإدخال: لا سؤال بلا مصدر (آية بسورتها ورقمها، أو حديث بكتابه ورقمه ودرجته،
   أو فتوى معتمدة). ما لا يُوثَّق يُحذف ولا يُلطَّف.
   المصادر: https://quran.com — https://sunnah.com — https://dorar.net — https://islamqa.info */
(function(){
 if(window.__jqMsq2)return; window.__jqMsq2=1;
 var NAME_AR='أسئلة وأجوبة', NAME_EN='Questions & Answers';
 var SRC='/qa.json?v=20261208a', PAGE=20, TESTN=10;
 var DATA=[], state={cat:'all', q:'', shown:PAGE, mode:'bank'}, loadState='loading';
 var CAT_ORDER=['العقيدة','الطهارة','الصلاة','الزكاة','الصوم','الحج','الأيمان والنذور','الأسرة','المعاملات','الأخلاق','القرآن والتفسير','الحديث','السيرة','الدعاء والذكر','الأنبياء','الصحابة','الملائكة','يوم القيامة','العبادات','الكعبة والحرم'];
 var CAT_EN={'العقيدة':'Creed','الطهارة':'Purification','الصلاة':'Prayer','الزكاة':'Zakat','الصوم':'Fasting','الحج':'Hajj','الأيمان والنذور':'Oaths and vows','الأسرة':'Family','المعاملات':'Dealings','الأخلاق':'Manners','القرآن والتفسير':'Quran and tafsir','الحديث':'Hadith','السيرة':'Seerah','الدعاء والذكر':'Supplication and dhikr','الأنبياء':'Prophets','الصحابة':'The Companions','الملائكة':'The Angels','يوم القيامة':'The Day of Resurrection','العبادات':'Worship','الكعبة والحرم':'The Kaaba and the Sanctuary'};
 var ICON='<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.3 14.3-4-4 1.4-1.4 2.6 2.6 5.4-5.4 1.4 1.4z"/></svg>';

function en(){try{var g=(typeof LG!=='undefined'&&LG)?LG:(window.jqLang||document.documentElement.lang||'');return /^en/i.test(String(g))}catch(e){return false}}
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null){var s=String(txt);e.textContent=(/^(button|b|a|h3)$/i.test(tag)&&s.length<=42)?s+'\u200B':s}
  return e}
 function T(ar,enTxt){return en()?enTxt:ar}
 function num(n){try{return String(n)}catch(e){return String(n)}}

 function css(){
  if(document.getElementById('msq_css'))return;
  var st2=document.createElement('style');st2.id='msq_css';
  st2.textContent=[
   '#msq{text-align:right;direction:rtl}',
   '#msq .msq_top{background:linear-gradient(135deg,#0e7490,#12a3b8);color:#fff;border-radius:22px;padding:18px 20px;margin:0 0 16px}',
   '#msq .msq_top h3{margin:0 0 8px !important;font-size:25px !important;line-height:1.5 !important;color:#fff !important}',
   '#msq .msq_top p{margin:0 !important;font-size:16.5px !important;line-height:1.85 !important;color:#eafcff !important}',
   '#msq .msq_mode{display:flex;gap:10px;margin:0 0 12px;flex-wrap:wrap}',
   '#msq .msq_mode button{font:inherit;font-size:19px;font-weight:800;padding:12px 20px;border-radius:16px;border:2px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer}',
   '#msq .msq_mode button.on{background:#0e7490;color:#fff}',
   '#msq .msq_search{display:flex;gap:8px;align-items:center;margin:0 0 12px;min-width:0}',
   '#msq .msq_search input{flex:1;min-width:0;font:inherit;font-size:18px;padding:12px 16px;border-radius:14px;border:1.5px solid #bfe6ef;background:#fff;color:#0b3f4a}',
   '#msq .msq_count{font-size:16px;font-weight:700;color:#0d4f5c;background:#e7f7fb;border:1.5px solid #bfe6ef;border-radius:14px;padding:8px 12px;display:inline-block;margin:0 0 12px}',
   '#msq .msq_f{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin:0 0 14px}',
   '#msq .msq_f button{font:inherit;font-size:17px;padding:9px 14px;border-radius:14px;border:1.5px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer}',
   '#msq .msq_f button.on{background:#0e7490;color:#fff;font-weight:700}',
   '#msq .msq_i{background:#fff;border:1px solid #d6ecf3;border-radius:18px;padding:16px 18px;margin:0 0 14px;box-shadow:0 3px 10px rgba(13,79,92,.06)}',
   '#msq .msq_q{font-size:21px;line-height:1.9;color:#0b3f4a;font-weight:700;text-align:right}',
   '#msq .msq_b{font:inherit;font-size:19px;margin-top:12px;padding:12px 22px;border-radius:14px;border:0;background:#0e7490;color:#fff;font-weight:700;cursor:pointer}',
   '#msq .msq_a{display:none;margin-top:12px;font-size:21px;line-height:1.95;color:#0b3f4a;text-align:right}',
   '#msq .msq_a.on{display:block}',
   '#msq .msq_a b{color:#0e7490 !important}',
   '#msq .msq_s{font-size:16px;line-height:1.85;color:#4a6b74;margin-top:10px;padding-top:8px;border-top:1px dashed #d6ecf3}',
   '#msq .msq_s a{color:#0e7490;font-weight:700}',
   '#msq .msq_more{display:block;width:100%;font:inherit;font-size:19px;font-weight:800;padding:14px;border-radius:16px;border:2px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer;margin:6px 0 4px}',
   '#msq .msq_mk{display:none;gap:8px;margin-top:10px}',
   '#msq .msq_mk.on{display:flex}',
   '#msq .msq_mk button{font:inherit;font-size:17px;padding:10px 16px;border-radius:12px;border:1.5px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer}',
   '#msq .msq_mk button.yes{background:#0e7490;color:#fff}',
   '#msq .msq_g{font-size:21px;font-weight:800;color:#0e7490;margin:20px 0 10px;padding-bottom:6px;border-bottom:2px solid #cfe9f0}',
   'html[lang="en"] #msq{direction:ltr;text-align:left}',
   'html[lang="en"] #msq .msq_q,html[lang="en"] #msq .msq_a{text-align:left !important}',
   'html[lang="en"] #msq .msq_f{justify-content:flex-start}',
   '@media(max-width:600px){#msq .msq_q,#msq .msq_a{font-size:20px}#msq .msq_b{width:100%}#msq .msq_top h3{font-size:23px}}'
  ].join('');
  document.head.appendChild(st2);
 }

 function cats(){
  var seen={},out=[];
  DATA.forEach(function(d){if(!seen[d.t]){seen[d.t]=1;out.push(d.t)}});
  out.sort(function(a,b){var ia=CAT_ORDER.indexOf(a),ib=CAT_ORDER.indexOf(b);if(ia<0)ia=99;if(ib<0)ib=99;return ia-ib});
  return out;
 }
 function catName(c){return en()?(CAT_EN[c]||c):c}
 function filtered(){
  var q=state.q.trim().toLowerCase();
  return DATA.filter(function(d){
   if(state.cat!=='all'&&d.t!==state.cat)return false;
   if(!q)return true;
   return (d.q+' '+d.a+' '+(d.qe||'')+' '+(d.ae||'')).toLowerCase().indexOf(q)>-1;
  });
 }

 function load(){
  if(loadState!=='loading')return;
  loadState='loading';
  var _P=window.__qaP||(window.__qaP=fetch(SRC).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(e){window.__qaP=null;throw e}));
  _P.then(function(j){
   DATA=Array.isArray(j)?j:(j.items||[]);
   loadState='ready'; render();
  }).catch(function(){loadState='error';render()});
 }

 function render(){
  var box=document.getElementById('msq_in'); if(!box)return;
  var E=en();
  var keepFocus=false;try{keepFocus=!!(document.activeElement&&document.activeElement.tagName==='INPUT'&&document.activeElement.closest&&document.activeElement.closest('#msq_in'))}catch(e){}
  var sec=document.getElementById('msq'); if(sec)sec.classList.toggle('en',E);
  box.innerHTML=''; box.setAttribute('data-l',E?'en':'ar'); box.className=E?'en':'';
  var top=el('div','msq_top');
  top.appendChild(el('h3',null,T(NAME_AR+': سؤال وجواب موثّق',NAME_EN+': questions with sources')));
  top.appendChild(el('p',null,T('كل سؤال هنا متحقَّق من القرآن أو من حديث ثابت، ومصدره مكتوب تحت كل إجابة.',
   'Every question is checked against the Quran or an authentic hadith, and the source is written under each answer.')));
  box.appendChild(top);
  if(loadState==='loading'){box.appendChild(el('p','msq_count',T('جارٍ التحميل…','Loading…')));return}
  if(loadState==='error'){box.appendChild(el('p','msq_count',T('تعذّر تحميل الأسئلة. حدّث الصفحة.','Could not load the questions. Please reload.')));return}

  var modebar=el('div','msq_mode');
  var bBank=el('button',null,T('بنك الأسئلة','Question bank')), bTest=el('button',null,T('اختبر نفسك','Test yourself'));
  bBank.type='button';bTest.type='button';
  bBank.classList.toggle('on',state.mode==='bank'); bTest.classList.toggle('on',state.mode==='test');
  modebar.appendChild(bBank);modebar.appendChild(bTest);box.appendChild(modebar);
  bBank.addEventListener('click',function(){if(state.mode!=='bank'){state.mode='bank';render()}});
  bTest.addEventListener('click',function(){if(state.mode!=='test'){state.mode='test';render()}});

  if(state.mode==='test'){renderTest(box);return}

  var srch=el('div','msq_search');
  var inp=document.createElement('input'); inp.type='search'; inp.value=state.q;
  inp.placeholder=T('ابحث في الأسئلة والأجوبة…','Search the questions…');
  inp.setAttribute('aria-label',T('بحث في الأسئلة','Search the questions'));
  var tmo=null;
  inp.addEventListener('input',function(){clearTimeout(tmo);tmo=setTimeout(function(){state.q=inp.value;state.shown=PAGE;render()},220)});
  srch.appendChild(inp);box.appendChild(srch);
  if(keepFocus){try{inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length)}catch(e){}}

  var f=el('div','msq_f');
  var allBtn=el('button',state.cat==='all'?'on':null,T('كل الموضوعات','All topics'));
  allBtn.type='button';
  allBtn.addEventListener('click',function(){state.cat='all';state.shown=PAGE;render()});
  f.appendChild(allBtn);
  cats().forEach(function(c){
   var b=el('button',state.cat===c?'on':null,catName(c)); b.type='button';
   b.addEventListener('click',function(){state.cat=c;state.shown=PAGE;render()});
   f.appendChild(b);
  });
  box.appendChild(f);

  var list=filtered();
  box.appendChild(el('div','msq_count',T('عرض '+num(Math.min(state.shown,list.length))+' من '+num(list.length)+' سؤالاً','Showing '+Math.min(state.shown,list.length)+' of '+list.length)));
  list.slice(0,state.shown).forEach(function(d){box.appendChild(item(d))});
  if(list.length>state.shown){
   var more=el('button','msq_more',T('المزيد ('+num(list.length-state.shown)+')','Show more ('+(list.length-state.shown)+')'));
   more.type='button';
   more.addEventListener('click',function(){state.shown+=PAGE;render()});
   box.appendChild(more);
  }
  if(!list.length)box.appendChild(el('p','msq_count',T('لا يوجد سؤال مطابق.','No matching question.')));
 }

 function item(d){
  var E=en();
  var it=el('div','msq_i');
  it.appendChild(el('div','msq_q',(E?(d.qe||d.q):d.q)));
  var b=el('button','msq_b',T('اعرف الإجابة','Show the answer')); b.type='button';
  var a=el('div','msq_a');
  a.appendChild(el('b',null,T('الإجابة: ','Answer: '))); a.appendChild(document.createTextNode(E?(d.ae||d.a):d.a));
  var s2=el('div','msq_s');
  s2.appendChild(document.createTextNode(T('المصدر: ','Source: ')+(E?(d.se||d.s):d.s)+' — '));
  var lk=el('a',null,T('افتح','Open')); lk.href=d.u; lk.target='_blank'; lk.rel='noopener';
  s2.appendChild(lk); a.appendChild(s2);
  b.addEventListener('click',function(){a.classList.add('on');b.style.display='none'});
  it.appendChild(b); it.appendChild(a);
  return it;
 }

 function renderTest(box){
  var pool=filtered().slice();
  for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=pool[i];pool[i]=pool[j];pool[j]=t}
  var qs=pool.slice(0,TESTN);
  var idx=0,right=0;
  var wrap=el('div','msq_test');
  box.appendChild(el('div','msq_count',T('اختبار من '+num(qs.length)+' أسئلة عشوائية','A quiz of '+qs.length+' random questions')));
  box.appendChild(wrap);
  function step(){
   wrap.innerHTML='';
   if(idx>=qs.length){
    wrap.appendChild(el('div','msq_g',T('نتيجتك: '+num(right)+' من '+num(qs.length),'Your score: '+right+' of '+qs.length)));
    var ag=el('button','msq_b',T('أعد المحاولة','Try again')); ag.type='button';
    ag.addEventListener('click',function(){render()});
    wrap.appendChild(ag); return;
   }
   var d=qs[idx];
   wrap.appendChild(el('div','msq_g',T('السؤال '+num(idx+1)+' من '+num(qs.length),'Question '+(idx+1)+' of '+qs.length)));
   var it=el('div','msq_i');
   it.appendChild(el('div','msq_q',(en()?(d.qe||d.q):d.q)));
   var b=el('button','msq_b',T('اعرف الإجابة','Show the answer')); b.type='button';
   var a=el('div','msq_a');
   a.appendChild(el('b',null,T('الإجابة: ','Answer: '))); a.appendChild(document.createTextNode(en()?(d.ae||d.a):d.a));
   var s2=el('div','msq_s');
   s2.appendChild(document.createTextNode(T('المصدر: ','Source: ')+(en()?(d.se||d.s):d.s)+' — '));
   var lk=el('a',null,T('افتح','Open')); lk.href=d.u; lk.target='_blank'; lk.rel='noopener';
   s2.appendChild(lk); a.appendChild(s2);
   var mk=el('div','msq_mk');
   var y=el('button','yes',T('أجبت صح','I got it right')), nn=el('button',null,T('أجبت خطأ','I missed it'));
   y.type='button';nn.type='button';
   y.addEventListener('click',function(){right++;idx++;step()});
   nn.addEventListener('click',function(){idx++;step()});
   mk.appendChild(y);mk.appendChild(nn);a.appendChild(mk);
   b.addEventListener('click',function(){a.classList.add('on');b.style.display='none';mk.classList.add('on')});
   it.appendChild(b);it.appendChild(a);wrap.appendChild(it);
  }
  step();
 }

 function mount(){
  try{
   if(document.getElementById('msq_in'))return;
   var sec=document.getElementById('msq');
   if(!sec){
    var anchor=document.querySelector('section#quiz')||document.querySelector('section');
    if(!anchor||!anchor.parentNode)return;
    sec=document.createElement('section'); sec.id='msq';
    var card=document.createElement('div'); card.className='card';
    var inn=document.createElement('div'); inn.id='msq_in';
    card.appendChild(inn); sec.appendChild(card);
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
   }
   css(); load();
  }catch(e){}
 }
 function navAdd(){
  try{
   var d=document.getElementById('dnav'); if(!d)return;
   var b=d.querySelector('button[data-id="msq"]');
   if(!b){
    b=document.createElement('button'); b.setAttribute('data-id','msq'); b.setAttribute('onclick',"show('msq')");
    var q=d.querySelector('button[data-id="quiz"]');
    if(q&&q.parentNode)q.parentNode.insertBefore(b,q.nextSibling); else d.appendChild(b);
   }
   b.innerHTML=ICON+' '+T(NAME_AR,NAME_EN)+'\u200B';
  }catch(e){}
 }
 function homeAdd(){
  try{
   var chips=document.getElementById('mxchips');
   if(chips){
    var c=chips.querySelector('[data-sec="msq"]');
    if(!c){c=document.createElement('button');c.type='button';c.setAttribute('data-sec','msq');chips.appendChild(c)}
    c.textContent=T(NAME_AR,NAME_EN)+'\u200B';
   }
   var row=document.querySelector('.shelf-row');
   if(row){
    var card=document.getElementById('msq_home');
    if(!card){card=document.createElement('div');card.className='card';card.id='msq_home';row.appendChild(card)}
    card.innerHTML='<h2>'+ICON+' '+T(NAME_AR,NAME_EN)+'\u200B</h2><p class="src" style="text-align:right;font-size:16px;line-height:1.7">'+
     T('أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.','Questions checked against the Quran and authentic hadith, with the source under every answer.')+
     '</p><button class="b bprimary" onclick="show(\'msq\')">'+T('افتح الأسئلة','Open the questions')+'\u200B</button>';
   }
  }catch(e){}
 }
 function openIfAsked(){
  try{
   if(location.hash!=='#msq')return;
   [250,700,1400,2400,3600].forEach(function(t){setTimeout(function(){
    try{var sec=document.getElementById('msq');if(sec&&!sec.classList.contains('on'))show('msq')}catch(e){}
   },t)});
  }catch(e){}
 }
 function boot(){
  mount(); navAdd(); homeAdd(); openIfAsked();
  setTimeout(function(){mount();navAdd();homeAdd()},1200);
  setTimeout(function(){mount();navAdd();homeAdd()},3000);
 }
 var _lang=null;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
 try{window.addEventListener('hashchange',function(){if(location.hash==='#msq'){try{show('msq')}catch(e){}}})}catch(e){}
 setInterval(function(){try{
  if(!document.getElementById('msq_in')){mount()}
  if(!document.querySelector('#dnav button[data-id="msq"]')){navAdd();homeAdd()}
  var want=en()?'en':'ar', inn=document.getElementById('msq_in');
  if(inn&&inn.getAttribute('data-l')!==want){_lang=en();navAdd();homeAdd();render()}
 }catch(e){}},1500);
})();

/* ===== v279: بحث سريع في أقسام الموقع + سطر «إعداد: سامي صالح» ===== */
(function () {
  var Q = '';
  function isEN(){try{var g=(typeof LG!=='undefined'&&LG)?LG:null;if(g)return /^en/i.test(String(g));}catch(e){}try{var l=(document.documentElement.lang||'').toLowerCase();if(l)return l.indexOf('en')===0;return window.jqLang==='en'}catch(e){return false}}
  function T(ar, en) { return isEN() ? en : ar; }

  /* every section is searchable by its Arabic AND English name, whatever
     language the menu itself happens to be drawn in */
  var NAMES = {};
  function indexNames() {
    try {
      var tabs = window.tabs || [];
      for (var i = 0; i < tabs.length; i++) {
        var t = tabs[i];
        if (!t || !t[0]) continue;
        var s = [t[0], t[1], t[2], t[3]].filter(function (x) { return typeof x === 'string'; }).join(' ');
        NAMES[t[0]] = s;
      }
    } catch (e) {}
  }

  function css() {
    if (document.getElementById('snf_css')) return;
    var s = document.createElement('style');
    s.id = 'snf_css';
    s.textContent = [
      '#dnav .snf_wrap{padding:8px 6px 6px;margin:0 0 8px;border-bottom:1px solid rgba(14,116,144,.25)}',
      '#dnav .snf_in{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:19px !important;font-weight:700;padding:12px 14px;border-radius:14px;border:2px solid #0e7490 !important;background:#fff !important;color:#0b3f4a !important;min-height:52px}',
      '#dnav .snf_in::placeholder{color:#5b7d86;font-weight:600}',
      '#dnav .snf_n{display:block;font-size:15px;font-weight:700;color:#0d4f5c;margin:6px 2px 0;min-height:18px}',
      '#dnav .snf_none{font-size:17px;font-weight:700;color:#8a2b2b;background:#fff3f3;border:1.5px solid #f0c9c9;border-radius:12px;padding:10px 12px;margin:8px 2px}',
      '#snf_credit{text-align:center;font-size:16px;font-weight:700;color:#0d4f5c;padding:10px 12px 16px;direction:rtl}',
      '#snf_credit span{opacity:.85;font-weight:600}'
    ].join('');
    document.head.appendChild(s);
  }

  function apply() {
    var d = document.getElementById('dnav');
    if (!d) return;
    var q = Q.trim();
    var btns = [].slice.call(d.querySelectorAll('button[data-id]'));
    var shown = 0;
    btns.forEach(function (b) {
      var id = b.getAttribute('data-id') || '';
      var hay = ((b.textContent || '') + ' ' + (NAMES[id] || '')).replace(/\u200B/g, '');
      var ok = !q || hay.indexOf(q) !== -1;
      b.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    [].slice.call(d.querySelectorAll('.navg')).forEach(function (g) {
      var any = false, n = g.nextElementSibling;
      while (n && !n.classList.contains('navg')) {
        if (n.tagName === 'BUTTON' && n.style.display !== 'none') { any = true; break; }
        n = n.nextElementSibling;
      }
      g.style.display = any ? '' : 'none';
    });
    var cnt = document.getElementById('snf_n');
    if (cnt) cnt.textContent = q ? T(shown + ' قسم مطابق', shown + ' matching sections') : '';
    var none = document.getElementById('snf_none');
    if (none) none.style.display = (q && !shown) ? 'block' : 'none';
  }

  function inject() {
    var d = document.getElementById('dnav');
    if (!d) return;
    if (!d.querySelector('.snf_wrap')) {
      var w = document.createElement('div');
      w.className = 'snf_wrap';
      var inp = document.createElement('input');
      inp.className = 'snf_in';
      inp.type = 'search';
      inp.id = 'snf_in';
      inp.value = Q;
      inp.setAttribute('placeholder', T('ابحث عن قسم في الموقع…', 'Find a section…'));
      inp.setAttribute('aria-label', T('بحث في أقسام الموقع', 'Search the site sections'));
      inp.addEventListener('input', function () { Q = inp.value; apply(); });
      var n = document.createElement('span');
      n.className = 'snf_n';
      n.id = 'snf_n';
      var none = document.createElement('div');
      none.className = 'snf_none';
      none.id = 'snf_none';
      none.style.display = 'none';
      none.textContent = T('لا يوجد قسم بهذا الاسم. جرّب كلمة أقصر.', 'No section by that name. Try a shorter word.');
      w.appendChild(inp); w.appendChild(n); w.appendChild(none);
      d.insertBefore(w, d.firstChild);
    }
    apply();
  }

  function credit() {
    var f = document.getElementById('foot');
    if (!f) return;
    var d = document.getElementById('snf_credit');
    if (!d) {
      d = document.createElement('div');
      d.id = 'snf_credit';
      f.appendChild(d);
    }
    /* سطر الحقوق يظهر مرة واحدة بس: نشيل نسخته اللي جوّه فوتر الموقع نفسه قبل ما نحقن */
    try {
      var fcopy = f.querySelector('.fcopy');
      if (fcopy) {
        for (var ci = fcopy.childNodes.length - 1; ci >= 0; ci--) {
          var cnd = fcopy.childNodes[ci];
          if (cnd.nodeType === 3 && cnd.nodeValue.indexOf('\u00a9') !== -1) fcopy.removeChild(cnd);
        }
      }
    } catch (e) {}
    d.innerHTML = T('<span style="white-space:nowrap">© ٢٠٢٦ سامي صالح — جميع الحقوق محفوظة</span>',
      '<span style="white-space:nowrap">© 2026 Sami Saleh</span> — All rights reserved');
    d.setAttribute('style', 'text-align:center;font-size:16px;font-weight:700;color:#0d4f5c;line-height:1.8;padding:10px 12px 16px;direction:rtl');
    /* سطر الحقوق آخر الفوتر، والصدقة قبله، وزرار «روابطي» من غير خلفية بيضا */
    function fixFoot(){
      try {
        var fc = f.querySelector('.fcopy'), lk = f.querySelector('.flinks');
        if (fc && lk && fc.nextElementSibling !== lk) { f.insertBefore(fc, lk); }
        var dd = document.getElementById('snf_credit');
        if (dd) { f.appendChild(dd); dd.style.setProperty('order','9','important'); }
        var si = document.getElementById('si_links');
        if (si) {
          si.style.setProperty('background','transparent','important');
          si.style.setProperty('border','0','important');
          si.style.setProperty('box-shadow','none','important');
          si.style.setProperty('border-radius','0','important');
          si.style.setProperty('padding','0 4px','important');
        }
      } catch (e) {}
    }
    fixFoot(); setTimeout(fixFoot, 600); setTimeout(fixFoot, 1800); setTimeout(fixFoot, 3500);
    /* no personal credit line anywhere else on the site */
    var vs = document.getElementById('vstamp');
    if (vs && vs.parentNode) vs.parentNode.removeChild(vs);
    var old = document.getElementById('snf_about');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    try {
      var ps = document.querySelectorAll('p,div,span');
      for (var i = 0; i < ps.length; i++) {
        var el = ps[i];
        if (el.children.length) continue;
        var t = el.textContent || '';
        if (t.indexOf('\u0635\u0646\u0639\u0647\u0627 \u0633\u0627\u0645\u064a \u0635\u0627\u0644\u062d') !== -1) {
          el.textContent = t.replace('\u0635\u0646\u0639\u0647\u0627 \u0633\u0627\u0645\u064a \u0635\u0627\u0644\u062d', '\u0645\u0641\u064a\u062f\u0629');
        } else if (/made by sami saleh/i.test(t)) {
          el.textContent = t.replace(/made by sami saleh/i, 'useful');
        }
      }
    } catch (e) {}
  }

  function tick() { try { css(); indexNames(); inject(); credit(); } catch (e) {} }
  if (document.body) tick(); else document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1200);
})();
/* ===== v280: حاسبة العمر + متابعة ختمة القرآن (تعمل بالكامل في الجهاز، بلا شبكة) ===== */
(function () {
  function isEN() {
    try {
      var l = (document.documentElement.lang || '').toLowerCase();
      if (l) return l.indexOf('en') === 0;
      return window.jqLang === 'en';
    } catch (e) { return false; }
  }
  function T(ar, en) { return isEN() ? en : ar; }
  function num(v) { return String(v); }
  /* counting: Arabic 1 / 2 / 3-10 / 11+ , English singular / plural */
  function U(n, a1, a2, afew, amany, e1, emany) {
    if (isEN()) return num(n) + ' ' + (n === 1 ? e1 : emany);
    if (n === 1) return a1;
    if (n === 2) return a2;
    if (n >= 3 && n <= 10) return num(n) + ' ' + afew;
    return num(n) + ' ' + amany;
  }
  function sep() { return isEN() ? ', ' : ' و'; }
  function and() { return isEN() ? ' and ' : ' و'; }
  function years(n) { return U(n, 'سنة واحدة', 'سنتان', 'سنوات', 'سنة', 'year', 'years'); }
  function months(n) { return U(n, 'شهر واحد', 'شهران', 'أشهر', 'شهراً', 'month', 'months'); }
  function days(n) { return U(n, 'يوم واحد', 'يومان', 'أيام', 'يوماً', 'day', 'days'); }
  function juzCount(n) { return U(n, 'جزء واحد', 'جزءان', 'أجزاء', 'جزءاً', 'part', 'parts'); }

  function loc() { return isEN() ? 'en-GB' : 'ar-EG'; }
  function mid(d) { var x = new Date(d.getTime()); x.setHours(12, 0, 0, 0); return x; }
  function today() { return mid(new Date()); }
  function fmtG(d) {
    try { return new Intl.DateTimeFormat(loc(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d); }
    catch (e) { return d.toLocaleDateString(); }
  }
  function fmtGshort(d) {
    try { return new Intl.DateTimeFormat(loc(), { day: 'numeric', month: 'long', year: 'numeric' }).format(d); }
    catch (e) { return d.toLocaleDateString(); }
  }
  function fmtH(d) {
    var s = '';
    try {
      s = new Intl.DateTimeFormat(isEN() ? 'en-GB-u-ca-islamic-umalqura' : 'ar-EG-u-ca-islamic-umalqura',
        { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) { s = ''; }
    if (!s) {
      try {
        var h = window.hjParts && window.hjParts(d);
        if (h) s = num(h.day) + ' ' + (window.hjMonthName ? window.hjMonthName(h.month) : '') + ' ' + num(h.year);
      } catch (e) { s = ''; }
    }
    if (!s) return '';
    s = s.replace(/\s*(هـ|AH|AH\.)\s*$/i, '').replace(/\s+/g, ' ').trim();
    return s + (isEN() ? ' AH' : 'هـ');
  }
  function hijriParts(d) {
    try { var h = window.hjParts && window.hjParts(d); if (h && h.year) return h; } catch (e) {}
    try {
      var f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(d);
      var o = {};
      f.forEach(function (p) { if (p.type === 'day' || p.type === 'month' || p.type === 'year') o[p.type] = +p.value; });
      if (o.year) return { year: o.year, month: o.month, day: o.day };
    } catch (e) {}
    return null;
  }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return mid(x); }

  var CSS_ID = 'tv280_css';
  function css() {
    if (document.getElementById(CSS_ID)) return;
    var s = document.createElement('style');
    s.id = CSS_ID;
    s.textContent = [
      '#age_in,#khatma_in{font-size:18px;line-height:1.9;color:#0b3f4a}',
      '.tv_lbl{display:block;font-size:18px;font-weight:800;margin:14px 0 8px;color:#0b3f4a}',
      '.tv_in{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:19px !important;font-weight:700;padding:12px 14px;border-radius:14px;border:2px solid #0e7490 !important;background:#fff !important;color:#0b3f4a !important;min-height:54px}',
      '.tv_btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;width:100%;box-sizing:border-box;margin-top:14px;font:inherit;font-size:20px;font-weight:800;padding:14px 18px;min-height:58px;border:0;border-radius:14px;background:#0d9488;color:#fff;box-shadow:0 3px 0 #0a5c47;cursor:pointer}',
      '.tv_btn:active{transform:translateY(2px);box-shadow:0 1px 0 #0a5c47}',
      '.tv_btn2{background:#fff;color:#0d4f5c;border:2px solid #0e7490;box-shadow:0 3px 0 #cfe3e8}',
      '.tv_res{margin-top:16px;background:#f2fbfd;border:2px solid #bfe6ee;border-radius:16px;padding:14px 16px}',
      '.tv_big{font-size:24px;font-weight:800;color:#0d4f5c;line-height:1.6}',
      '.tv_row{font-size:18px;line-height:1.9;margin-top:10px;color:#0b3f4a}',
      '.tv_row b{color:#0d4f5c}',
      '.tv_note{font-size:16px;line-height:1.8;color:#456;margin-top:12px}',
      '.tv_bar{height:20px;border-radius:12px;background:#dceef3;overflow:hidden;margin-top:12px;border:1px solid #bfe6ee}',
      '.tv_bar i{display:block;height:100%;background:linear-gradient(90deg,#C9A24E,#E4C778);width:0}',
      '.tv_err{font-size:18px;font-weight:700;color:#8a2b2b;background:#fff3f3;border:1.5px solid #f0c9c9;border-radius:12px;padding:12px 14px;margin-top:14px}'
    ].join('');
    document.head.appendChild(s);
  }

  function mkSection(id, afterId) {
    if (document.getElementById(id)) return document.getElementById(id);
    var anchor = document.getElementById(afterId) || document.querySelector('section');
    if (!anchor || !anchor.parentNode) return null;
    var sec = document.createElement('section'); sec.id = id;
    var card = document.createElement('div'); card.className = 'card';
    var inn = document.createElement('div'); inn.id = id + '_in';
    card.appendChild(inn); sec.appendChild(card);
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    return sec;
  }
  function navBtn(id, after, label) {
    var d = document.getElementById('dnav'); if (!d) return;
    var b = d.querySelector('button[data-id="' + id + '"]');
    if (!b) {
      b = document.createElement('button');
      b.setAttribute('data-id', id);
      b.setAttribute('onclick', "show('" + id + "')");
      var q = d.querySelector('button[data-id="' + after + '"]');
      if (q && q.parentNode) q.parentNode.insertBefore(b, q.nextSibling); else d.appendChild(b);
    }
    b.innerHTML = label + '\u200B';
  }
  function chip(id, label) {
    var chips = document.getElementById('mxchips'); if (!chips) return;
    var c = chips.querySelector('[data-sec="' + id + '"]');
    if (!c) { c = document.createElement('button'); c.type = 'button'; c.setAttribute('data-sec', id); chips.appendChild(c); }
    c.textContent = label + '\u200B';
  }

  var I_AGE = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.4a7.6 7.6 0 1 1 0 15.2 7.6 7.6 0 0 1 0-15.2zM11 6.5h2v5.3l3.9 2.3-1 1.7-4.9-2.9z"/></svg>';
  var I_KH = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h13a3 3 0 0 1 3 3v15H6a2 2 0 0 1-2-2zm2 2v11h12V6a1 1 0 0 0-1-1zm2 2h8v1.6H8zm0 3.4h8V12H8zm0 3.4h5v1.6H8z"/></svg>';
  var NAME_AGE_AR = 'حاسبة العمر', NAME_AGE_EN = 'Age calculator';
  var NAME_KH_AR = 'ختمة القرآن', NAME_KH_EN = 'Quran khatma';

  /* ---------- age ---------- */
  var A_DONE = false;
  function renderAge() {
    var inn = document.getElementById('age_in'); if (!inn) return;
    inn.setAttribute('data-l', isEN() ? 'en' : 'ar');
    inn.innerHTML =
      '<h2>' + I_AGE + ' ' + T(NAME_AGE_AR, NAME_AGE_EN) + '\u200B</h2>' +
      '<div class="tv_note" style="margin-top:0">' + T('اكتب تاريخ ميلادك، وتعرف عمرك بالسنين والأشهر والأيام، وبالهجري أيضاً.', 'Enter your date of birth to see your age in years, months and days, and in Hijri too.') + '\u200B</div>' +
      '<label class="tv_lbl" for="age_d">' + T('تاريخ الميلاد (ميلادي)', 'Date of birth (Gregorian)') + '\u200B</label>' +
      '<input class="tv_in" type="date" id="age_d" inputmode="numeric" max="' + iso(today()) + '" min="1900-01-01">' +
      '<button class="tv_btn" id="age_go" type="button">' + T('احسب العمر', 'Calculate my age') + '\u200B</button>' +
      '<div id="age_out"></div>' +
      '<div class="tv_note">' + T('الحساب يتم في جهازك فقط، ولا يُرسل تاريخ ميلادك إلى أي مكان.', 'The calculation runs on your device only; your date of birth is never sent anywhere.') + '\u200B</div>';
    var d = document.getElementById('age_d');
    var go = document.getElementById('age_go');
    if (go) go.onclick = function () { calcAge(); };
    if (d) d.onchange = function () { calcAge(); };
    A_DONE = true;
  }
  function calcAge() {
    var d = document.getElementById('age_d'), out = document.getElementById('age_out');
    if (!d || !out) return;
    var v = d.value;
    if (!v) { out.innerHTML = '<div class="tv_err">' + T('اختر تاريخ الميلاد أولاً.', 'Choose your date of birth first.') + '\u200B</div>'; return; }
    var p = v.split('-');
    var b = new Date(+p[0], +p[1] - 1, +p[2]); b = mid(b);
    var t = today();
    if (isNaN(b.getTime()) || b > t) { out.innerHTML = '<div class="tv_err">' + T('التاريخ غير صحيح، اختر تاريخاً في الماضي.', 'That date is not valid. Pick a date in the past.') + '\u200B</div>'; return; }
    var y = t.getFullYear() - b.getFullYear();
    var m = t.getMonth() - b.getMonth();
    var dd = t.getDate() - b.getDate();
    if (dd < 0) { m--; dd += new Date(t.getFullYear(), t.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    var total = Math.round((t - b) / 86400000);
    var nb = mid(new Date(t.getFullYear(), b.getMonth(), b.getDate()));
    if (nb <= t) nb = mid(new Date(t.getFullYear() + 1, b.getMonth(), b.getDate()));
    var left = Math.round((nb - t) / 86400000);

    var hb = hijriParts(b), ht = hijriParts(t), hAge = '';
    if (hb && ht) {
      var hy = ht.year - hb.year, hm = ht.month - hb.month, hd = ht.day - hb.day;
      if (hd < 0) { hm--; hd += 30; }
      if (hm < 0) { hy--; hm += 12; }
      hAge = years(hy) + sep() + months(hm) + and() + days(hd);
    }
    var html = '<div class="tv_res">' +
      '<div class="tv_big">' + T('عمرك: ', 'Your age: ') + '<bdi>' + years(y) + sep() + months(m) + and() + days(dd) + '</bdi></div>' +
      (hAge ? '<div class="tv_row">' + T('بالهجري: ', 'In Hijri: ') + '<bdi>' + hAge + '</bdi></div>' : '') +
      '<div class="tv_row">' + T('إجمالي الأيام: ', 'Total days: ') + '<bdi><b>' + num(total) + '</b></bdi></div>' +
      '<div class="tv_row">' + T('وُلدت يوم ', 'You were born on ') + '<bdi><b>' + fmtG(b) + '</bdi></b></div>' +
      (fmtH(b) ? '<div class="tv_row">' + T('ميلادك بالهجري: ', 'Your birth date in Hijri: ') + '<bdi>' + fmtH(b) + '</bdi></div>' : '') +
      '<div class="tv_row">' + (left === 0 ? T('عيد ميلادك اليوم، كل سنة وأنت بخير.', 'Your birthday is today.') : T('عيد ميلادك القادم بعد ', 'Your next birthday is in ') + '<bdi><b>' + days(left) + '</b></bdi> ' + T('يوافق ' + fmtGshort(nb), 'on ' + fmtGshort(nb))) + '</div>' +
      '</div>';
    out.innerHTML = html;
  }

  /* ---------- khatma ---------- */
  var KH_KEY = 'jq_khatma';
  function khLoad() {
    try {
      var s = JSON.parse(localStorage.getItem(KH_KEY) || '{}');
      if (!s || typeof s !== 'object') s = {};
      s.juz = Math.max(0, Math.min(30, parseInt(s.juz, 10) || 0));
      return s;
    } catch (e) { return { juz: 0 }; }
  }
  function khSave(s) { try { localStorage.setItem(KH_KEY, JSON.stringify(s)); } catch (e) {} }
  function renderKhatma() {
    var inn = document.getElementById('khatma_in'); if (!inn) return;
    inn.setAttribute('data-l', isEN() ? 'en' : 'ar');
    var s = khLoad();
    var pct = Math.round(s.juz / 30 * 100);
    var rest = 30 - s.juz;
    var fin = rest > 0 ? addDays(today(), rest) : today();
    var t = today();
    inn.innerHTML =
      '<h2>' + I_KH + ' ' + T(NAME_KH_AR, NAME_KH_EN) + '\u200B</h2>' +
      '<div class="tv_note" style="margin-top:0">' + T('سجّل كل جزء تختمه، والموقع يحسب لك الباقي وموعد الختمة المتوقع. المحفوظ في جهازك فقط.', 'Record each part you finish; the site counts what is left and your expected finish date. Saved on your device only.') + '\u200B</div>' +
      '<div class="tv_res">' +
      '<div class="tv_big"><bdi>' + T('أتممت ' + num(s.juz) + ' من ' + num(30) + ' جزءاً', 'Finished ' + num(s.juz) + ' of ' + num(30) + ' parts') + '</bdi></div>' +
      '<div class="tv_bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="tv_row">' + (s.juz >= 30
        ? T('تمت الختمة، تقبل الله منك.', 'You have completed the whole Quran. May Allah accept it.')
        : T('الباقي ', 'Left: ') + '<bdi><b>' + juzCount(rest) + '</bdi></b> ' + T('— نسبة الإنجاز ', '— ') + '<bdi><b>' + num(pct) + T('%', '%') + '</bdi></b>' + T('', '')) + '</div>' +
      (s.juz < 30 ? '<div class="tv_row">' + T('لو قرأت جزءاً كل يوم، تختم في <bdi><b>' + fmtGshort(fin) + '</b></bdi>', 'At one part a day you would finish on <bdi><b>' + fmtGshort(fin) + '</b></bdi>') + '</div>' : '') +
      '<div class="tv_row">' + T('تاريخ اليوم: ', 'Today: ') + '<bdi>' + fmtGshort(t) + '</bdi>' + (fmtH(t) ? T(' — ', ' — ') + '<bdi>' + fmtH(t) + '</bdi>' : '') + '</div>' +
      '</div>' +
      '<button class="tv_btn" id="kh_add" type="button">' + T('أتممت جزءاً اليوم', 'I finished a part today') + '\u200B</button>' +
      '<button class="tv_btn tv_btn2" id="kh_sub" type="button">' + T('تراجع عن جزء', 'Undo one part') + '\u200B</button>' +
      (s.juz > 0 ? '<button class="tv_btn tv_btn2" id="kh_rst" type="button">' + T('ابدأ ختمة جديدة', 'Start a new khatma') + '\u200B</button>' : '');
    var add = document.getElementById('kh_add'), sub = document.getElementById('kh_sub'), rst = document.getElementById('kh_rst');
    if (add) add.onclick = function () { var x = khLoad(); if (x.juz < 30) { x.juz++; x.last = iso(today()); khSave(x); } renderKhatma(); };
    if (sub) sub.onclick = function () { var x = khLoad(); if (x.juz > 0) { x.juz--; khSave(x); } renderKhatma(); };
    if (rst) rst.onclick = function () {
      var q = T('تبدأ ختمة جديدة من الصفر؟', 'Start a new khatma from zero?');
      if (window.confirm && !confirm(q)) return;
      khSave({ juz: 0 }); renderKhatma();
    };
  }

  function boot() {
    css();
    mkSection('age', 'hijri');
    mkSection('khatma', 'quran');
    navBtn('age', 'hijri', I_AGE + ' ' + T(NAME_AGE_AR, NAME_AGE_EN));
    navBtn('khatma', 'quran', I_KH + ' ' + T(NAME_KH_AR, NAME_KH_EN));
    chip('age', T(NAME_AGE_AR, NAME_AGE_EN));
    chip('khatma', T(NAME_KH_AR, NAME_KH_EN));
    renderAge(); renderKhatma(); openIfAsked();
  }
  function openIfAsked() {
    try {
      var h = location.hash;
      if (h !== '#age' && h !== '#khatma') return;
      var id = h.slice(1);
      [250, 700, 1400, 2400, 3600].forEach(function (t) {
        setTimeout(function () {
          try { var sec = document.getElementById(id); if (sec && !sec.classList.contains('on')) show(id); } catch (e) {}
        }, t);
      });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  try { window.addEventListener('hashchange', openIfAsked); } catch (e) {}
  setInterval(function () {
    try {
      if (!document.getElementById('age_in') || !document.getElementById('khatma_in')) boot();
      else if (!document.querySelector('#dnav button[data-id="age"]') || !document.querySelector('#dnav button[data-id="khatma"]')) boot();
      var want = isEN() ? 'en' : 'ar';
      var a = document.getElementById('age_in'), k = document.getElementById('khatma_in');
      if ((a && a.getAttribute('data-l') !== want) || (k && k.getAttribute('data-l') !== want)) {
        navBtn('age', 'hijri', I_AGE + ' ' + T(NAME_AGE_AR, NAME_AGE_EN));
        navBtn('khatma', 'quran', I_KH + ' ' + T(NAME_KH_AR, NAME_KH_EN));
        chip('age', T(NAME_AGE_AR, NAME_AGE_EN));
        chip('khatma', T(NAME_KH_AR, NAME_KH_EN));
        renderAge(); renderKhatma();
      }
    } catch (e) {}
  }, 1500);
})();

/* ===== v282: compact header on small phones (one row instead of four) ===== */
(function(){
 var CSS="@media (max-width:480px){header{flex-wrap:nowrap !important;gap:4px !important;padding:4px 6px !important;align-items:center !important;height:auto !important}header h1{flex:0 0 auto !important;font-size:19px !important;line-height:1.3 !important;white-space:nowrap !important;margin:0 !important}#thm,#phd,#hcb,#lang,.jq-lang{display:none !important}#shbtn{display:inline-flex !important}#hdr{flex:1 1 auto !important;min-width:0 !important;display:flex !important;flex-wrap:nowrap !important;gap:4px !important;overflow:hidden !important;justify-content:flex-end !important;align-items:center !important;padding:0 !important}header button{min-width:40px !important;width:40px !important;height:40px !important;min-height:40px !important;padding:0 !important;font-size:0 !important}header button svg{width:22px !important;height:22px !important}}";
 function css(){try{if(document.getElementById('hdrfix_css'))return;var s=document.createElement('style');s.id='hdrfix_css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}catch(e){}}
 if(document.body)css();else document.addEventListener('DOMContentLoaded',css);
 setInterval(function(){try{if(!document.getElementById('hdrfix_css'))css();}catch(e){}},2000);
})();
/* ===== v287: «شاركنا رأيك» — نموذج اقتراحات وآراء (FormSubmit, بلا حساب ولا سيرفر) ===== */
(function () {
  var TO = 'samisaleh875@gmail.com';
  var ENDPOINT = 'https://formsubmit.co/ajax/' + TO;
  function isEN() {
    try {
      var g = (typeof LG !== 'undefined' && LG) ? LG : null;
      if (g) return /^en/i.test(String(g));
    } catch (e) {}
    try {
      var l = (document.documentElement.lang || '').toLowerCase();
      if (l) return l.indexOf('en') === 0;
      return window.jqLang === 'en';
    } catch (e) { return false; }
  }
  function T(ar, en) { return isEN() ? en : ar; }

  var CSS_ID = 'rayk_css';
  function css() {
    if (document.getElementById(CSS_ID)) return;
    var s = document.createElement('style');
    s.id = CSS_ID;
    s.textContent = [
      '#rayk_in{font-size:18px;line-height:1.9;color:#0b3f4a}',
      '#rayk_in h2{display:flex;align-items:center;gap:10px;justify-content:flex-start}',
      '.rayk_lbl{display:block;font-size:18px;font-weight:800;margin:16px 0 8px;color:#0b3f4a}',
      '.rayk_opt{font-size:15px;font-weight:600;color:#4a6b74}',
      '.rayk_in,.rayk_ta{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:19px !important;font-weight:600;padding:12px 14px;border-radius:14px;border:2px solid #0e7490 !important;background:#fff !important;color:#0b3f4a !important;min-height:54px}',
      '.rayk_ta{min-height:150px;line-height:1.8;resize:vertical}',
      '.rayk_btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;width:100%;box-sizing:border-box;margin-top:18px;font:inherit;font-size:20px;font-weight:800;padding:14px 18px;min-height:58px;border:0;border-radius:14px;background:#0d9488;color:#fff;box-shadow:0 3px 0 #0a5c47;cursor:pointer}',
      '.rayk_btn:active{transform:translateY(2px);box-shadow:0 1px 0 #0a5c47}',
      '.rayk_btn[disabled]{opacity:.6;box-shadow:none}',
      '.rayk_btn2{background:#fff;color:#0d4f5c;border:2px solid #0e7490;box-shadow:0 3px 0 #cfe3e8}',
      '.rayk_ok{margin-top:16px;background:#eefaf3;border:2px solid #b7e4c9;border-radius:16px;padding:14px 16px;font-size:19px;font-weight:800;color:#0f5132}',
      '.rayk_err{margin-top:16px;background:#fff3f3;border:2px solid #f0c9c9;border-radius:16px;padding:14px 16px;font-size:18px;font-weight:700;color:#8a2b2b}',
      '.rayk_note{font-size:16px;line-height:1.8;color:#456;margin-top:12px}',
      '.rayk_mail{display:inline-block;margin-top:10px;font-size:17px;font-weight:800;color:#0d5c66}',
      '.rayk_hp{position:fixed !important;left:-9999px !important;top:0 !important;width:1px;height:1px;overflow:hidden}',
      '@media (min-width:700px){#rayk_in .rayk_lbl,#rayk_in input,#rayk_in select,#rayk_in textarea{max-width:760px;margin-left:auto !important;margin-right:auto !important;display:block}',
      '@media (min-width:700px){#rayk_in .rayk_btn{max-width:760px;margin-left:auto !important;margin-right:auto !important}',
      'body.dark #rayk_in{color:#e6f4f7}',
      'body.dark .rayk_lbl{color:#e6f4f7}',
      'body.dark .rayk_in,body.dark .rayk_ta{background:#12303f !important;color:#e6f4f7 !important;border-color:#2f7d68 !important}',
      'body.dark .rayk_ok{background:#123a2b;border-color:#2f7d68;color:#c8f0da}',
      'body.dark .rayk_note{color:#b9d3da}',
      'body.dark .rayk_btn2{background:#12303f;color:#8fe3c9;border-color:#2f7d68}'
    ].join('');
    document.head.appendChild(s);
  }

  var I_ICON = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2zm2 4v2h12V7zm0 4v2h8v-2z"/></svg>';
  var NAME_AR = 'شاركنا رأيك', NAME_EN = 'Your feedback';

  function types() {
    return [
      ['اقتراح', 'Suggestion'],
      ['شكوى', 'Complaint'],
      ['إشعار بخطأ', 'Report a mistake'],
      ['كلمة شكر', 'Thank you']
    ];
  }

  function mount() {
    if (document.getElementById('rayk')) return;
    var anchor = document.getElementById('msq') || document.querySelector('section');
    if (!anchor || !anchor.parentNode) return;
    var sec = document.createElement('section'); sec.id = 'rayk';
    var card = document.createElement('div'); card.className = 'card';
    var inn = document.createElement('div'); inn.id = 'rayk_in';
    card.appendChild(inn); sec.appendChild(card);
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  }
  function navAdd() {
    var d = document.getElementById('dnav'); if (!d) return;
    var b = d.querySelector('button[data-id="rayk"]');
    if (!b) {
      b = document.createElement('button');
      b.setAttribute('data-id', 'rayk');
      b.setAttribute('onclick', "show('rayk')");
      var q = d.querySelector('button[data-id="msq"]');
      if (q && q.parentNode) q.parentNode.insertBefore(b, q.nextSibling); else d.appendChild(b);
    }
    b.innerHTML = I_ICON + ' ' + T(NAME_AR, NAME_EN) + '\u200B';
  }
  function chip() {
    var chips = document.getElementById('mxchips'); if (!chips) return;
    var c = chips.querySelector('[data-sec="rayk"]');
    if (!c) { c = document.createElement('button'); c.type = 'button'; c.setAttribute('data-sec', 'rayk'); chips.appendChild(c); }
    c.textContent = T(NAME_AR, NAME_EN) + '\u200B';
  }

  function rate() {
    try {
      var o = JSON.parse(localStorage.getItem('jq_rayk') || '{}') || {};
      var now = Date.now();
      var day = new Date().toDateString();
      if (o.day !== day) { o = { day: day, n: 0, last: 0 }; }
      return o;
    } catch (e) { return { day: new Date().toDateString(), n: 0, last: 0 }; }
  }
  function rateSave(o) { try { localStorage.setItem('jq_rayk', JSON.stringify(o)); } catch (e) {} }

  function mailtoHref(name, type, msg, contact) {
    var body = T('النوع: ', 'Type: ') + type + '\n' +
      T('الاسم: ', 'Name: ') + (name || T('بدون اسم', 'Anonymous')) + '\n' +
      T('وسيلة التواصل: ', 'Contact: ') + (contact || T('غير مذكورة', 'not given')) + '\n\n' + msg;
    return 'mailto:' + TO + '?subject=' + encodeURIComponent(T('رأي من موقع جنة القرءان', 'Feedback from Jannat Al-Quran')) + '&body=' + encodeURIComponent(body);
  }

  function render() {
    var inn = document.getElementById('rayk_in'); if (!inn) return;
    inn.setAttribute('data-l', isEN() ? 'en' : 'ar');
    var opts = types().map(function (p) { return '<option value="' + T(p[0], p[1]) + '">' + T(p[0], p[1]) + '</option>'; }).join('');
    inn.innerHTML =
      '<h2>' + I_ICON + ' ' + T(NAME_AR, NAME_EN) + '\u200B</h2>' +
      '<div class="rayk_note" style="margin-top:0">' +
      T('عندك اقتراح أو لقيت خطأ أو كلمة تشجّع؟ اكتبها هنا، وبتوصل لإدارة الموقع على طول.',
        'Have a suggestion, found a mistake, or want to say a kind word? Write it here and it reaches the site team directly.') + '\u200B</div>' +
      '<label class="rayk_lbl" for="rayk_n">' + T('الاسم', 'Name') + ' <span class="rayk_opt">' + T('(اختياري)', '(optional)') + '</span></label>' +
      '<input class="rayk_in" id="rayk_n" type="text" maxlength="60" autocomplete="off">' +
      '<label class="rayk_lbl" for="rayk_t">' + T('نوع المداخلة', 'Type') + '</label>' +
      '<select class="rayk_in" id="rayk_t">' + opts + '</select>' +
      '<label class="rayk_lbl" for="rayk_m">' + T('اكتب مداخلتك', 'Your message') + '</label>' +
      '<textarea class="rayk_ta" id="rayk_m" maxlength="2000" placeholder="' + T('اكتب هنا…', 'Write here…') + '"></textarea>' +
      '<label class="rayk_lbl" for="rayk_c">' + T('وسيلة تواصل', 'Contact') + ' <span class="rayk_opt">' + T('(اختياري — بريد أو واتساب)', '(optional — email or WhatsApp)') + '</span></label>' +
      '<input class="rayk_in" id="rayk_c" type="text" maxlength="80" autocomplete="off">' +
      '<div class="rayk_hp"><label for="rayk_hp">Website</label><input id="rayk_hp" type="text" tabindex="-1" autocomplete="off"></div>' +
      '<button class="rayk_btn" id="rayk_send" type="button">' + T('أرسل المداخلة', 'Send') + '\u200B</button>' +
      '<div id="rayk_out"></div>' +
      '<div class="rayk_note">' + T('لو الإرسال فشل لأي سبب، اضغط هنا وابعت المداخلة على بريد الموقع مباشرة: ',
        'If sending fails for any reason, tap here to send it straight to the site email: ') +
      '<a class="rayk_mail" id="rayk_mail" href="mailto:' + TO + '">' + TO + '</a></div>';
    var send = document.getElementById('rayk_send');
    if (send) send.onclick = submit;
  }

  function out(html) { var o = document.getElementById('rayk_out'); if (o) o.innerHTML = html; }

  function submit() {
    var n = (document.getElementById('rayk_n') || {}).value || '';
    var t = (document.getElementById('rayk_t') || {}).value || '';
    var m = (document.getElementById('rayk_m') || {}).value || '';
    var c = (document.getElementById('rayk_c') || {}).value || '';
    var hp = (document.getElementById('rayk_hp') || {}).value || '';
    m = m.trim(); n = n.trim(); c = c.trim();
    if (hp) return; /* bot */
    if (m.length < 5) {
      out('<div class="rayk_err">' + T('اكتب مداخلتك الأول (٥ حروف على الأقل).', 'Write your message first (at least 5 characters).') + '\u200B</div>');
      return;
    }
    var r = rate();
    var now = Date.now();
    if (r.last && now - r.last < 60000) {
      out('<div class="rayk_err">' + T('استنى شوية قبل ما تبعت مداخلة تانية.', 'Please wait a moment before sending again.') + '\u200B</div>');
      return;
    }
    if (r.n >= 3) {
      out('<div class="rayk_err">' + T('وصلت الحد اليومي. جرّب تاني بكرة أو ابعت على البريد اللي تحت.', 'Daily limit reached. Try again tomorrow or use the email below.') + '\u200B</div>');
      return;
    }
    var ml = document.getElementById('rayk_mail');
    if (ml) ml.setAttribute('href', mailtoHref(n, t, m, c));

    var btn = document.getElementById('rayk_send');
    if (btn) { btn.disabled = true; btn.textContent = T('جارٍ الإرسال…', 'Sending…'); }
    out('');

    var payload = {
      _subject: T('رأي من موقع جنة القرءان', 'Feedback from Jannat Al-Quran') + ' — ' + t,
      _template: 'table',
      _captcha: 'false',
      'النوع': t,
      'الاسم': n || T('بدون اسم', 'Anonymous'),
      'المداخلة': m,
      'وسيلة التواصل': c || T('غير مذكورة', 'not given')
    };
    var done = function (ok) {
      if (btn) { btn.disabled = false; btn.textContent = T('أرسل المداخلة', 'Send') + '\u200B'; }
      if (ok) {
        var rr = rate(); rr.n = (rr.n || 0) + 1; rr.last = Date.now(); rateSave(rr);
        out('<div class="rayk_ok">' + T('وصلتنا مداخلتك، جزاك الله خيراً. هنقراها بعناية.', 'We got your message, thank you. We will read it carefully.') + '\u200B</div>');
        var mEl = document.getElementById('rayk_m'); if (mEl) mEl.value = '';
        var nEl = document.getElementById('rayk_n'); if (nEl) nEl.value = '';
        var cEl = document.getElementById('rayk_c'); if (cEl) cEl.value = '';
      } else {
        out('<div class="rayk_err">' + T('الإرسال ما تمّش. استخدم بريد الموقع اللي تحت وابعت المداخلة زي ما هي.', 'Sending did not go through. Use the site email below and send it as is.') + '\u200B</div>');
      }
    };
    try {
      if (!window.fetch) { done(false); return; }
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) { done(!!res && res.ok); }).catch(function () { done(false); });
    } catch (e) { done(false); }
  }

  function boot() {
    css(); mount(); navAdd(); chip(); render();
    try {
      if (location.hash === '#rayk') {
        [250, 700, 1400, 2400, 3600].forEach(function (t) {
          setTimeout(function () { try { var s = document.getElementById('rayk'); if (s && !s.classList.contains('on')) show('rayk'); } catch (e) {} }, t);
        });
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  try { window.addEventListener('hashchange', function () { try { if (location.hash === '#rayk') show('rayk'); } catch (e) {} }); } catch (e) {}
  setInterval(function () {
    try {
      if (!document.getElementById('rayk_in')) boot();
      else if (!document.querySelector('#dnav button[data-id="rayk"]')) { navAdd(); chip(); }
      var inn = document.getElementById('rayk_in');
      var want = isEN() ? 'en' : 'ar';
      if (inn && inn.getAttribute('data-l') !== want) { navAdd(); chip(); render(); }
    } catch (e) {}
  }, 1500);
})();

/* ===== v288: كل روابطي — كبسولة بيضاء دائرية بأيقونة سلسلة رمادية (شكل موحّد لكل المواقع) ===== */
(function () {
  var ID = 'jq_linkcap_css';
  var CSS = [
    '#si_links{width:56px !important;height:56px !important;background:#fff !important;border:1px solid #e2e9ec !important;',
    'box-shadow:0 2px 10px rgba(13,79,92,.14) !important;color:#98a3a9 !important;opacity:1 !important;transition:transform .12s ease}',
    '#si_links svg{width:26px !important;height:26px !important;stroke:#98a3a9 !important}',
    '#si_links:active{transform:scale(.95)}',
    '@media (max-width:480px){#si_links{width:52px !important;height:52px !important}#si_links svg{width:24px !important;height:24px !important}}',
    'body.dark #si_links{background:#f2f6f8 !important;border-color:#d7e3e7 !important}'
  ].join('');
  function run() {
    try {
      if (document.getElementById(ID)) return;
      var s = document.createElement('style');
      s.id = ID; s.textContent = CSS;
      (document.head || document.documentElement).appendChild(s);
    } catch (e) {}
  }
  if (document.body) run(); else document.addEventListener('DOMContentLoaded', run);
  setInterval(run, 2500);
})();
/* ===== v289: ترتيب الفوتر — الكبسولة، ثم سطر الحقوق، ثم عدّادات الزوار/التحميلات + أرقام لاتينية ===== */
(function () {
  if (window.__footOrder) return; window.__footOrder = 1;
  var ARD = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  function lat(s) {
    return String(s).replace(/[\u0660-\u0669]/g, function (c) { return String(ARD.indexOf(c)); });
  }
  function norm(el) {
    if (!el) return;
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (/[\u0660-\u0669]/.test(n.nodeValue)) n.nodeValue = lat(n.nodeValue);
    }
  }
  function order() {
    var f = document.getElementById('foot');
    var bar = document.getElementById('si_fbar');
    var cap = document.getElementById('si_links');
    var credit = document.getElementById('snf_credit');
    if (cap && f) {
      var wrap = cap.parentElement;
      if (wrap && wrap.parentElement === f && f.children[1] !== wrap) f.insertBefore(wrap, bar || null);
    }
    if (bar && credit && credit.parentElement && bar.parentElement === f) {
      credit.parentElement.insertBefore(bar, credit.nextSibling);
    }
    norm(bar); norm(document.getElementById('vc'));
  }
  function boot() {
    order();
    if (!window.MutationObserver) return;
    var mo = new MutationObserver(function () { order(); });
    ['si_fbar', 'vc'].forEach(function (id) {
      var e = document.getElementById(id);
      if (e) mo.observe(e, { childList: true, subtree: true, characterData: true });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setInterval(order, 2500);
})();
/* ===== v290: كبسولة عريضة «كل روابطي» — أيقونة سلسلة رمادية + الكلمة، خلفية بيضا وحواف دائرية كاملة ===== */
(function () {
  if (window.__linkCap2) return; window.__linkCap2 = 1;
  var CSS_ID = 'jq_linkcap_css2';
  var L = { ar: '\u0631\u0648\u0627\u0628\u0637\u064a', en: 'My links' };
  function isEN() {
    try { var g = (typeof LG !== 'undefined' && LG) ? LG : null; if (g) return /^en/i.test(String(g)); } catch (e) {}
    try {
      var l = (document.documentElement.lang || '').toLowerCase();
      if (l) return l.indexOf('en') === 0;
      return window.jqLang === 'en';
    } catch (e) { return false; }
  }
  function css() {
    if (document.getElementById(CSS_ID)) return;
    var s = document.createElement('style');
    s.id = CSS_ID;
    s.textContent = [
      '#si_links{display:inline-flex !important;align-items:center !important;justify-content:center !important;gap:9px !important;',
      'width:auto !important;height:38px !important;min-height:38px !important;padding:0 16px !important;border-radius:999px !important;',
      'background:#fff !important;border:1px solid #e2e9ec !important;box-shadow:0 1px 3px #00000014 !important;',
      'color:#12303a !important;font-size:16px !important;font-weight:800 !important;line-height:1 !important;',
      'text-decoration:none !important;white-space:nowrap !important;opacity:1 !important;margin:8px auto 6px !important;vertical-align:middle !important}',
      '#si_links svg{width:20px !important;height:20px !important;stroke:#98a3a9 !important;flex:0 0 auto !important}',
      '#si_links .si_cap_lbl{display:inline-block !important;font-size:16px !important;font-weight:800 !important;color:#12303a !important;white-space:nowrap !important}',
      '#si_links:active{transform:scale(.97)}',
      'body.dark #si_links{background:#f2f6f8 !important;border-color:#d7e3e7 !important}',
      'body.dark #si_links .si_cap_lbl{color:#12303a !important}',
      '@media(max-width:480px){#si_links{width:auto !important;height:38px !important;min-height:38px !important;padding:0 14px !important;font-size:16px !important}',
      '#si_links svg{width:19px !important;height:19px !important}#si_links .si_cap_lbl{font-size:16px !important}}'
    ].join('');
    document.head.appendChild(s);
  }
  function build() {
    var a = document.getElementById('si_links');
    if (!a) return;
    css();
    var label = isEN() ? L.en : L.ar;
    try {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
      a.setAttribute('title', label);
      a.setAttribute('aria-label', label);
    } catch (e) {}
    var sp = a.querySelector('.si_cap_lbl');
    if (!sp) { sp = document.createElement('span'); sp.className = 'si_cap_lbl'; a.appendChild(sp); }
    if (sp.textContent !== label) sp.textContent = label;
  }
  function boot() { build(); setInterval(build, 1500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
/* ===== v291: توازن شرائح الرئيسية على الشاشات الكبيرة — سطرين مرتبين بدل سطر فيه شريحة لوحدها ===== */
(function () {
  if (window.__chipsBal) return; window.__chipsBal = 1;
  var ID = 'jq_chips_bal_css';
  function css() {
    if (document.getElementById(ID)) return;
    var s = document.createElement('style');
    s.id = ID;
    s.textContent = '@media(min-width:1000px){#mxchips{max-width:820px !important;margin-left:auto !important;margin-right:auto !important;justify-content:center !important}}';
    document.head.appendChild(s);
  }
  function boot() { css(); setInterval(css, 2500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
/* ===== v292: الأقسام تفتح على محتواها — المصحف يفتح على آخر موضع، ومواقيت الصلاة تظهر فورًا ===== */
(function () {
  if (window.__secDef) return; window.__secDef = 1;
  var done = {};
  function once(k, f) { if (done[k]) return; done[k] = 1; try { f(); } catch (e) {} }
  function after(id) {
    if (id === 'prayer') once('prayer', function () {
      var p = document.getElementById('prayer'); if (!p) return;
      var pt = p.querySelector('#ptimes'), h2 = p.querySelector('h2');
      if (pt && h2 && pt.previousElementSibling !== h2) h2.insertAdjacentElement('afterend', pt);
      var c = p.querySelector('#pc'), k = p.querySelector('#pk');
      if (c && !c.value) { c.value = 'Cairo'; c.dispatchEvent(new Event('input', { bubbles: true })); }
      if (k && !k.value) { k.value = 'Egypt'; k.dispatchEvent(new Event('input', { bubbles: true })); }
      var btn = [].slice.call(p.querySelectorAll('button')).filter(function (b) { return /عرض المواقيت/.test(b.textContent || ''); })[0];
      if (btn) btn.click();
    });
    if (id === 'quran') once('quran', function () {
      try {
        var o = document.getElementById('openc');
        var m = o ? /\u0633\u0648\u0631\u0629\s*(\d+)/.exec(o.innerText || '') : null;
        var n = m ? parseInt(m[1], 10) : 1;
        if (typeof openS === 'function') openS(n || 1);
        setTimeout(function () {
          var t = document.getElementById('text');
          if (t) { try { t.scrollIntoView({block:'start'}); } catch (e) {} }
        }, 1100);
      } catch (e) {}
    });
  }
  function wrap() {
    var orig = window.show;
    if (typeof orig !== 'function' || orig.__secDefWrap) return false;
    var w = function (id) {
      var r = orig.apply(this, arguments);
      setTimeout(function () { after(id); }, 700);
      return r;
    };
    w.__secDefWrap = 1;
    window.show = w;
    return true;
  }
  function boot() { if (!wrap()) setTimeout(wrap, 800); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
/* ===== v293: شريط الأزرار العلوي ينزل سطر تاني على الموبايل بدل ما يتقص + الأذكار تفتح على أول باب ===== */
(function () {
  if (window.__secDef2) return; window.__secDef2 = 1; window.__secDef3 = 1; window.__secDef5 = 1; window.__secDef6 = 1; window.__secDef7 = 1; window.__secDef8 = 1; window.__secDef9 = 1; window.__secDef10 = 1; window.__secDef11 = 1; window.__secDef12 = 1; window.__secDef13 = 1; window.__secDef14 = 1; window.__secDef15 = 1; window.__secDef16 = 1; window.__secDef17 = 1; window.__secDef18 = 1; window.__secDef19 = 1; window.__secDef20 = 1; window.__secDef21 = 1; window.__secDef22 = 1; window.__secDef32 = 1;
  var CSS_ID = 'jq_bk_wrap_css';
  function css() {
    if (document.getElementById(CSS_ID)) return;
    var s = document.createElement('style');
    s.id = CSS_ID;
    s.textContent = '#tafsir.on{display:block !important}' + '@media(max-width:480px){.bk{flex-wrap:wrap !important;justify-content:center !important;overflow-x:visible !important;gap:4px !important;row-gap:4px !important;margin-left:-8px !important;margin-right:-8px !important;padding:4px 0 !important}.bk>button,.bk>a{font-size:15px !important;padding:3px 6px !important;min-height:44px !important;min-width:44px !important;height:44px !important;gap:4px !important;line-height:1.1 !important}.bk>button svg,.bk>a svg{width:15px !important;height:15px !important}#ak{overflow-x:auto !important;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;-webkit-mask-image:linear-gradient(to left,#000 70%,rgba(0,0,0,0));mask-image:linear-gradient(to left,#000 70%,rgba(0,0,0,0))}#ak>*{scroll-snap-align:start}#hadith .card,#tafsir .card{margin-left:-14px !important;margin-right:-14px !important;padding:10px !important}#hadith .dhikr{font-size:19px !important;line-height:1.95 !important;padding:6px 6px !important;border-right-width:3px !important}#hadith select,#tafsir select{max-width:44% !important;height:34px !important;font-size:13px !important;padding:2px 5px !important}#hadith .b,#tafsir .b{height:34px !important;min-height:0 !important;padding:5px 10px !important;font-size:13.5px !important;line-height:1 !important}#hadith #hnw,#tafsir #tnw{font-size:12px !important}#tchips{display:flex !important;flex-wrap:wrap !important;gap:5px !important}#tchips>*{font-size:11.5px !important;padding:3px 7px !important}#hb{scroll-margin-top:120px}#akb,#tayt,#openc{scroll-margin-top:12px}.msq_i{scroll-margin-top:10px}#jq_msqf{display:none}.msq_top h3{font-size:19px !important;line-height:1.45 !important;margin:0 !important}.msq_top p{display:none !important}.msq_top{padding:6px 0 !important;margin:0 0 6px !important}.msq_mode{display:flex !important;gap:6px !important}.msq_mode>button{flex:1 1 0 !important;min-height:44px !important;height:44px !important;font-size:15px !important;padding:4px 6px !important;margin:0 !important}.msq_search input{min-height:44px !important;height:44px !important;font-size:15px !important}.msq_f{display:none !important}.msq_f.jq_open{display:flex !important;flex-wrap:wrap !important;gap:5px !important}.msq_f>button{min-height:44px !important;height:44px !important;font-size:13px !important;padding:2px 9px !important}#jq_msqf{display:block !important;width:100% !important;min-height:44px !important;height:44px !important;margin:6px 0 !important;font-size:15px !important}}';
    document.head.appendChild(s);
  }
  var done = {};
  function once(k, f) { if (done[k]) return; done[k] = 1; try { f(); } catch (e) {} }
  function after(id) {
    if (id === 'msq') once('msq', function () {
      setTimeout(function () {
        try {
          var f = document.querySelector('#msq .msq_f');
          if (f && !document.getElementById('jq_msqf')) {
            var b = document.createElement('button');
            b.id = 'jq_msqf'; b.type = 'button'; b.setAttribute('aria-expanded','false');
            var L0 = String(window.LG || document.documentElement.lang || 'ar').toLowerCase();
            b.textContent = L0.indexOf('en') === 0 ? 'Topics' : 'الموضوعات';
            b.onclick = function () { var on = f.classList.toggle('jq_open'); b.setAttribute('aria-expanded', on ? 'true' : 'false'); };
            f.parentNode.insertBefore(b, f);
          }
          var q = document.querySelector('#msq .msq_i');
          if (q) {
            var bq = q.querySelector('.msq_b'), aq = q.querySelector('.msq_a');
            if (bq && (!aq || aq.getBoundingClientRect().height < 5)) { try { bq.click(); } catch (e) {} }
            var jump = function () { try { q.scrollIntoView({block:'start'}); } catch (e) {} };
            jump(); setTimeout(jump, 450);
          }
        } catch (e) {}
      }, 0);
    });
    if (id === 'rayk') once('rayk', function () { try { window.__jqRaykNote && window.__jqRaykNote(); } catch (e) {} });
    if (id === 'tafsir') once('tafsir', function () {
      window.__jqTafOpened = 1;
      try {
      } catch (e) {}
      var tsc = function () { var t = document.getElementById('tayt'); if (!t) return; var r = t.getBoundingClientRect(); if (Math.abs(r.top - 12) > 4) { var y = Math.round(window.scrollY + r.top - 12); if (y < 0) y = 0; try { window.scrollTo({ top: y, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); } } };var tstable = 0, tticks = 0, ttimer = null;var tstop = function () { if (ttimer) { clearInterval(ttimer); ttimer = null; } };var ttick = function () { tticks++; var t = document.getElementById('tayt');if (t) { var rr = t.getBoundingClientRect(); if (Math.abs(rr.top - 12) > 4) { tstable = 0; tsc(); } else { tstable++; } }if (tstable >= 2 || tticks > 40) tstop(); };setTimeout(tsc, 0); ttimer = setInterval(ttick, 50);window.addEventListener('wheel', tstop, {passive:true, once:true});window.addEventListener('touchmove', tstop, {passive:true, once:true});window.addEventListener('keydown', tstop, {once:true});
      tsc();
      setTimeout(function () {
        try {
          var su = document.getElementById('tsur'), ay = document.getElementById('tay');
          if (!su || !ay) return;
          var fill = function () { try { su.value = 2; if (typeof tafSur === 'function') tafSur(); ay.value = 153; if (typeof tafLoad === 'function') tafLoad(); } catch (e) {} };
          if (window.__jqTafWarm && +su.value === 2 && +ay.value === 153) { /* already built in the background */ } else if (!su.options.length && typeof initT === 'function') { var p = initT(); if (p && p.then) p.then(function () { setTimeout(fill, 250); }); else setTimeout(fill, 900); }
          else fill();

        } catch (e) {}
      }, 600);
    });
    if (id === 'hadith') once('hadith', function () {
      setTimeout(function () {
        try {
          var c = document.getElementById('hc'); if (!c) return;
          var go = function () { try { if (typeof showH === 'function') showH(0); } catch (e) {} };
          if (!window.HN && typeof hsel === 'function') { var p = hsel(); if (p && p.then) p.then(function () { setTimeout(go, 400); }); else setTimeout(go, 1400); }
          else go();
          setTimeout(function () { var b = document.getElementById('hb'); if (b) { try { b.scrollIntoView({block:'start'}); } catch (e) {} } }, 300);
        } catch (e) {}
      }, 0);
    });
    if (id === 'adhkar') once('adhkar', function () {
      try {
        if (typeof akG === 'function') akG(0);
        setTimeout(function () {
          var b = document.getElementById('akb');
          if (b) { try { b.scrollIntoView({block:'start'}); } catch (e) {} }
        }, 0);
      } catch (e) {}
    });
  }
  function wrap() {
    var orig = window.show;
    if (typeof orig !== 'function' || orig.__secDef2Wrap) return false;
    var w = function (id) {
      if (id === 'tafsir') { try { var dh = document.documentElement; dh.style.scrollBehavior = 'auto'; setTimeout(function () { dh.style.scrollBehavior = ''; }, 1200); } catch (e) {} }
      var r = orig.apply(this, arguments); setTimeout(function () { after(id); }, id === 'tafsir' ? 0 : 700); return r; };
    w.__secDef2Wrap = 1; window.show = w; return true;
  }
  function boot() { css(); if (!wrap()) setTimeout(wrap, 800); setInterval(css, 3000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* ===== v308: سطر توضيحي جنب زر إرسال «شاركنا رأيك» ===== */
(function () {
  if (window.__raykSvc) return; window.__raykSvc = 1;
  function go() {
    try {
      var b = document.getElementById('rayk_send');
      if (!b || document.getElementById('jq_rayk_svc')) return;
      var st = document.getElementById('jq_rayk_svc_css');
      if (!st) {
        st = document.createElement('style'); st.id = 'jq_rayk_svc_css';
        st.textContent = '#jq_rayk_svc{font-size:15px !important;line-height:1.75 !important;color:#4a6b74 !important;margin:12px auto 0 !important;padding:0 2px !important;max-width:920px !important}';
        document.head.appendChild(st);
      }
      var d = document.createElement('div');
      d.id = 'jq_rayk_svc'; d.className = 'rayk_note';
      d.textContent = 'الاسم ووسيلة التواصل اختياريان، والمداخلة بتوصل لصاحب الموقع عن طريق خدمة نموذج خارجية.';
      b.parentNode.insertBefore(d, b);
    } catch (e) {}
  }
  window.__jqRaykNote = go;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  setTimeout(go, 1500);
})();

/* ===== v316: بناء قسم التفسير في الخلفية بعد فتح الموقع ===== */
(function () {
  if (window.__jqTafWarmInit) return; window.__jqTafWarmInit = 1;
  var started = false;
  function warm() {
    if (started || window.__jqTafOpened) return; started = true;
    try {
      var su = document.getElementById('tsur'), ay = document.getElementById('tay');
      if (!su || !ay) return;
      var run = function () {
        try {
          su.value = 2;
          if (typeof tafSur === 'function') tafSur();
          ay.value = 153;
          if (typeof tafLoad === 'function') tafLoad();
          window.__jqTafWarm = 1;
        } catch (e) {}
      };
      if (!su.options.length && typeof initT === 'function') {
        var p = initT();
        if (p && p.then) p.then(function () { setTimeout(run, 120); }); else setTimeout(run, 600);
      } else run();
    } catch (e) {}
  }
  function schedule() { setTimeout(warm, 1200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule); else schedule();
})();

/* ===== v319: أرقام لاتينية في كل عدادات الموقع (قرار سامي) ===== */
(function () {
  function kill() { try { window.mbAr = function (n) { return String(n); }; } catch (e) {} }
  kill(); setTimeout(kill, 0); setTimeout(kill, 600); setTimeout(kill, 2000); setInterval(kill, 3000);
})();


/* ===== v321: «ماذا أقول في صلاتي» — أذكار الصلاة بترتيبها داخل قسم الصلاة ===== */
(function () {
  if (window.__jqSalat) return; window.__jqSalat = 1;
  var ORDER = [
    ['دعاء الاستفتاح', 'Opening supplication'],
    ['دعاء الركوع', 'Bowing'],
    ['دعاء الرفع من الركوع', 'Rising from bowing'],
    ['دعاء السجود', 'Prostration'],
    ['دعاء الجلسة بين السجدتين', 'Sitting between prostrations'],
    ['التشهد', 'The tashahhud'],
    ['الصلاة على النبي بعد التشهد', 'Blessing on the Prophet after the tashahhud'],
    ['الدعاء بعد التشهد الأخير قبل السلام', 'Supplication before the closing salam'],
    ['الأذكار بعد السلام من الصلاة', 'Remembrance after the prayer']
  ];
  function isEN() { try { return typeof LG !== 'undefined' && LG !== 'ar'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }
  function adkReady() { try { return (typeof ADK !== 'undefined' && !!ADK); } catch (e) { return false; } }
  function style() {
    if (document.getElementById('jq_salat_css')) return;
    var st = document.createElement('style'); st.id = 'jq_salat_css';
    st.textContent = '#jq_salat .jq_sb{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:50px;margin:8px 0 0;padding:10px 14px;border-radius:14px;border:1.5px solid #bfe6ef;background:#f2fbfd;color:#0b3f4a;font:inherit;font-size:19px;font-weight:800;cursor:pointer;text-align:right}'
      + '#jq_salat .jq_sb[aria-expanded="true"]{background:#e0f5fa;border-color:#0e7490}'
      + '#jq_salat .jq_sb svg{width:22px;height:22px;flex:0 0 auto;transition:transform .18s}'
      + '#jq_salat .jq_sb[aria-expanded="true"] svg{transform:rotate(180deg)}'
      + '#jq_salat .jq_sbx{display:none;padding:2px 2px 8px}'
      + '#jq_salat .jq_sbx.on{display:block}'
      + '#jq_salat .jq_st{font-size:20px;line-height:2.05;color:#0b3f4a;margin:10px 0 0;padding:10px 12px;background:#fff;border-right:4px solid #0e7490;border-radius:10px}'
      + '#jq_salat .jq_sr{font-size:15px;line-height:1.85;color:#4a6b74;margin:6px 2px 0}'
      + '#jq_salat .jq_sn{font-size:16px;color:#0e7490;font-weight:800}'
      + '@media(max-width:480px){#jq_salat .jq_sb{font-size:17px;min-height:52px;padding:8px 10px}#jq_salat .jq_st{font-size:19px;line-height:2}}';
    document.head.appendChild(st);
  }
  function loadAdk(cb) {
    if (adkReady()) { cb(); return; }
    if (window._akL || window.__jqAdkInj) { setTimeout(function () { loadAdk(cb); }, 400); return; }
    window.__jqAdkInj = 1; window._akL = 1;
    var s = document.createElement('script');
    s.src = '/adhkar.js';
    s.onload = function () { window._akL = 0; cb(); };
    s.onerror = function () { window._akL = 0; window.__jqAdkInj = 0; };
    document.head.appendChild(s);
  }
  function build() {
    var sec = document.getElementById('prayer');
    if (!sec || document.getElementById('jq_salat')) return;
    var grp = null;
    try {
      for (var i = 0; i < ADK.length; i++) { if (ADK[i][0] === 'أذكار الصلاة') grp = ADK[i]; }
    } catch (e) { return; }
    if (!grp) return;
    style();
    var card = document.createElement('div'); card.className = 'card'; card.id = 'jq_salat';
    var h = document.createElement('h2');
    h.innerHTML = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c3 2.5 5 5 5 8v9h-3v-4a2 2 0 1 0-4 0v4H7v-9c0-3 2-5.5 5-8zM3.5 6h2v14h-2zM18.5 6h2v14h-2zM2 20h20v2H2z"/></svg> <span>' + T('ماذا أقول في صلاتي', 'What to say in my prayer') + '</span>';
    card.appendChild(h);
    var note = document.createElement('div'); note.className = 'note';
    note.textContent = T('الأذكار بترتيب الصلاة، ولا يظهر هنا إلا ما ورد بسنده.', 'In prayer order; only supplications with a cited source are shown.');
    card.appendChild(note);
    var made = 0;
    ORDER.forEach(function (pair) {
      var sub = null;
      for (var i = 0; i < grp[1].length; i++) { if (grp[1][i][0] === pair[0]) sub = grp[1][i]; }
      if (!sub) return;
      var items = (sub[1] || []).filter(function (it) { return it && it[0] && it[2]; });
      if (!items.length) return;
      made++;
      var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'jq_sb';
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span>' + T(pair[0], pair[1]) + ' <span class="jq_sn">(' + String(items.length) + ')</span></span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 16l-6-6h12z"/></svg>';
      var box = document.createElement('div'); box.className = 'jq_sbx';
      items.forEach(function (it) {
        var t = document.createElement('div'); t.className = 'jq_st'; t.textContent = it[0];
        box.appendChild(t);
        var r = document.createElement('div'); r.className = 'jq_sr';
        var rep = (it[1] > 1) ? T('يُقال ' + String(it[1]) + ' مرات', 'Repeat ' + String(it[1]) + ' times') + ' — ' : '';
        r.textContent = rep + T('المصدر: ', 'Source: ') + it[2];
        box.appendChild(r);
      });
      btn.addEventListener('click', function () {
        var on = box.classList.toggle('on');
        btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
      card.appendChild(btn); card.appendChild(box);
    });
    if (!made) return;
    var foot = document.createElement('div'); foot.className = 'jq_sr'; foot.style.marginTop = '14px';
    foot.textContent = T('الأرقام على ترقيم sunnah.com', 'Numbers follow sunnah.com numbering.');
    card.appendChild(foot);
    var fast = document.getElementById('fastc');
    if (fast && fast.parentNode) fast.parentNode.insertBefore(card, fast); else sec.appendChild(card);
  }
  function tick() {
    if (document.getElementById('jq_salat')) { return true; }
    var sec = document.getElementById('prayer');
    if (!sec) return false;
    var visible = (sec.offsetParent !== null) || (window.getComputedStyle(sec).display !== 'none');
    if (!visible) return false;
    if (adkReady()) { build(); return true; }
    loadAdk(build);
    return false;
  }
  var tries = 0;
  function loop() {
    if (tick()) return;
    tries++;
    if (tries < 400) setTimeout(loop, 1000);
  }
  function boot() { tick(); loop(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* ===== v323: كارت «تطبيق القرآن الكريم» في قسم تطبيقات سامي ===== */
(function () {
  if (window.__jqQApp) return; window.__jqQApp = 1;
  var URL_APP = 'https://raspy-flower-e4bf.samisaleh875.workers.dev/';
  function isEN() { try { return typeof LG !== 'undefined' && LG !== 'ar'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }
  function build() {
    if (document.getElementById('jq_qapp')) return true;
    var sec = document.getElementById('apps');
    if (!sec) return false;
    var card = sec.querySelector('.card') || sec;
    var first = card.querySelector('.ap-card');
    var box = document.createElement('div');
    box.id = 'jq_qapp'; box.className = 'ap-card';
    box.innerHTML = '<div class="ap-h"><span class="ap-ic"><svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor" aria-hidden="true"><path d="M3 4.5c2.9 0 5.4.6 7.5 2v13c-2.1-1.4-4.6-2-7.5-2V4.5zm18 0c-2.9 0-5.4.6-7.5 2v13c2.1-1.4 4.6-2 7.5-2V4.5z"/></svg></span><span class="ap-n"></span></div><p class="ap-d"></p><a class="b ap-b" target="_blank" rel="noopener"></a>';
    var a = box.querySelector('a');
    a.href = URL_APP;
    box.querySelector('.ap-n').textContent = T('تطبيق القرآن الكريم', 'The Quran App');
    var d = box.querySelector('.ap-d');
    d.textContent = T('تطبيق واحد يجمع المصحف مع التفسير والأذكار ومواقيت الصلاة واتجاه القبلة. يفتح مباشرة من المتصفح على الموبايل والكمبيوتر بدون تثبيت.',
      'One app that brings together the mushaf with tafsir, adhkar, prayer times and qibla. It opens straight in the browser on phone and computer, with nothing to install.');
    d.style.fontSize = '18px'; d.style.lineHeight = '1.9';
    a.textContent = T('افتح تطبيق القرآن الكريم', 'Open the Quran app');
    if (first && first.parentNode) first.parentNode.insertBefore(box, first);
    else { var note = card.querySelector('.ap-n2'); if (note) card.insertBefore(box, note); else card.appendChild(box); }
    return true;
  }
  var tries = 0;
  function loop() { if (build()) return; if (++tries < 60) setTimeout(loop, 500); }
  function boot() { build(); loop(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* ===== v325: عدّاد التسبيح بعد الصلاة — 33/33/33 ثم تمام المائة (مسلم 597) ===== */
(function () {
  if (window.__jqTsb) return; window.__jqTsb = 1;
  var KEY = 'jq_tsb', SRC = 'https://sunnah.com/muslim:597';
  var STEPS = [
    { ar: 'سُبْحَانَ اللَّهِ', en: 'Subhan Allah (Glory be to Allah)', n: 33 },
    { ar: 'الْحَمْدُ لِلَّهِ', en: 'Alhamdulillah (All praise is for Allah)', n: 33 },
    { ar: 'اللَّهُ أَكْبَرُ', en: 'Allahu Akbar (Allah is the Greatest)', n: 33 },
    { ar: 'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَىْءٍ قَدِيرٌ', en: 'La ilaha illa Allah, alone, with no partner; His is the dominion and His is the praise, and He is able to do all things', n: 1 }
  ];
  function isEN() { try { return typeof LG !== 'undefined' && LG !== 'ar'; } catch (e) { return false; } }
  function T(a, e) { return isEN() ? e : a; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || '{}');
      var i = Math.max(0, Math.min(STEPS.length - 1, parseInt(s.i, 10) || 0));
      var n = Math.max(0, parseInt(s.n, 10) || 0);
      if (n > STEPS[i].n) n = STEPS[i].n;
      return { i: i, n: n };
    } catch (e) { return { i: 0, n: 0 }; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function style() {
    if (document.getElementById('jq_tsb_css')) return;
    var st = document.createElement('style'); st.id = 'jq_tsb_css';
    st.textContent =
      '#jq_tsb .tsb_h{font-size:22px;font-weight:800;color:#0b3f4a;margin:0 0 4px}'
      + '#jq_tsb .tsb_sub{font-size:16px;color:#0e5b6b;margin:0 0 12px}'
      + '#jq_tsb .tsb_d{font-size:26px;line-height:1.95;color:#0b3f4a;font-weight:700;text-align:center;margin:14px 0 6px;padding:14px 10px;background:#f2fbfd;border:1.5px solid #bfe6ef;border-radius:16px}'
      + '#jq_tsb .tsb_n{font-size:46px;font-weight:800;color:#0e7490;text-align:center;line-height:1.2;margin:6px 0 2px}'
      + '#jq_tsb .tsb_n small{font-size:22px;color:#0e5b6b;font-weight:700}'
      + '#jq_tsb .tsb_bar{height:14px;border-radius:8px;background:#dff2f7;overflow:hidden;margin:10px 0 14px}'
      + '#jq_tsb .tsb_bar>i{display:block;height:100%;background:linear-gradient(90deg,#0e7490,#22b8cf);width:0;transition:width .18s}'
      + '#jq_tsb .tsb_b{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:84px;border:0;border-radius:20px;background:linear-gradient(180deg,#0e7490,#0b5f75);color:#fff;font:inherit;font-size:28px;font-weight:800;cursor:pointer;box-shadow:0 6px 16px rgba(11,63,74,.18)}'
      + '#jq_tsb .tsb_b:active{transform:translateY(1px)}'
      + '#jq_tsb .tsb_b svg{width:34px;height:34px;flex:0 0 auto}'
      + '#jq_tsb .tsb_b.ok{background:linear-gradient(180deg,#15803d,#166534)}'
      + '#jq_tsb .tsb_row{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}'
      + '#jq_tsb .tsb_s2{flex:1 1 auto;min-height:48px;padding:10px 14px;border-radius:14px;border:1.5px solid #bfe6ef;background:#fff;color:#0b3f4a;font:inherit;font-size:17px;font-weight:700;cursor:pointer}'
      + '#jq_tsb .tsb_src{font-size:15px;color:#0e5b6b;margin:14px 0 0}'
      + '#jq_tsb .tsb_src a{color:#0e7490;font-weight:800;text-decoration:none;border-bottom:1px solid #9adbe8}'
      + '#jq_tsb .tsb_done{font-size:20px;font-weight:800;color:#15803d;text-align:center;margin:8px 0 0}'
      + '@media(max-width:480px){#jq_tsb .tsb_d{font-size:22px;line-height:1.9}#jq_tsb .tsb_n{font-size:40px}#jq_tsb .tsb_b{min-height:80px;font-size:26px}}';
    document.head.appendChild(st);
  }
  var io = null;
  function watchStack() {
    var card = document.getElementById('jq_tsb');
    var stack = document.querySelector('.nav4') || document.querySelector('.nav4h');
    if (!card || !stack || io) return;
    try {
      io = new IntersectionObserver(function () {
        if (typeof window.__nav4hGuard === 'function') window.__nav4hGuard();
      }, { threshold: [0, 0.12, 0.5] });
      io.observe(card);
    } catch (e) { io = null; }
  }
  function mount() {
    var sec = document.getElementById('adhkar');
    if (!sec || document.getElementById('jq_tsb')) return;
    try {
      if (getComputedStyle(sec).display === 'none') return;
    } catch (e) {}
    style();
    var card = document.createElement('div');
    card.className = 'card'; card.id = 'jq_tsb'; card.setAttribute('data-l', '');
    var first = sec.querySelector('.card');
    if (first && first.parentNode === sec) sec.insertBefore(card, first);
    else sec.appendChild(card);
    card.innerHTML = '<div class="tsb_h"></div><div class="tsb_sub"></div>'
      + '<div class="tsb_d"></div>'
      + '<div class="tsb_n"></div>'
      + '<div class="tsb_bar"><i></i></div>'
      + '<button class="tsb_b" type="button" aria-label="+"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span></span></button>'
      + '<div class="tsb_row"><button class="tsb_s2 tsb_reset" type="button"></button></div>'
      + '<p class="tsb_src"></p>';
    card.querySelector('.tsb_b').addEventListener('click', function () {
      var s = load();
      var st = STEPS[s.i];
      if (s.n < st.n) s.n++;
      save(s); render();
      if (s.n >= st.n && s.i < STEPS.length - 1) {
        setTimeout(function () { var q = load(); if (q.n >= STEPS[q.i].n && q.i < STEPS.length - 1) { q.i++; q.n = 0; save(q); render(); } }, 700);
      }
    });
    card.querySelector('.tsb_reset').addEventListener('click', function () { save({ i: 0, n: 0 }); render(); });
    render();
    watchStack();
  }
  function render() {
    var card = document.getElementById('jq_tsb');
    if (!card) return;
    var s = load(), st = STEPS[s.i], en = isEN();
    card.setAttribute('data-l', en ? 'en' : 'ar');
    card.querySelector('.tsb_h').textContent = T('عدّاد التسبيح', 'Tasbih counter');
    card.querySelector('.tsb_sub').textContent = T('بعد كل صلاة: 33 و33 و33 ثم تمام المائة', 'After each prayer: 33, 33, 33, then the hundredth');
    card.querySelector('.tsb_d').textContent = en ? st.en : st.ar;
    card.querySelector('.tsb_n').innerHTML = s.n + ' <small>' + (en ? '/ ' : 'من ') + st.n + '</small>';
    card.querySelector('.tsb_bar>i').style.width = Math.round(100 * s.n / st.n) + '%';
    var b = card.querySelector('.tsb_b');
    var done = (s.i === STEPS.length - 1 && s.n >= st.n);
    b.classList.toggle('ok', s.n >= st.n);
    b.querySelector('span').textContent = done ? T('أتممت المائة', 'Completed') : (s.n >= st.n ? T('التالي', 'Next') : T('سبّح', 'Count'));
    var extra = card.querySelector('.tsb_done');
    if (done && !extra) {
      extra = document.createElement('div'); extra.className = 'tsb_done';
      extra.textContent = T('أتممت المائة، تقبل الله منك.', 'You completed the hundred. May Allah accept it.');
      card.querySelector('.tsb_src').insertAdjacentElement('beforebegin', extra);
    } else if (!done && extra) { extra.remove(); }
    card.querySelector('.tsb_reset').textContent = T('ابدأ من جديد', 'Start over');
    var src = card.querySelector('.tsb_src');
    src.innerHTML = T('المصدر: صحيح مسلم 597', 'Source: Sahih Muslim 597') + ' — <a href="' + SRC + '" target="_blank" rel="noopener">' + T('افتح', 'Open') + '</a>';
  }
  function boot() { setInterval(function () { mount(); watchStack(); var c = document.getElementById('jq_tsb'); if (c) { var want = isEN() ? 'en' : 'ar'; if (c.getAttribute('data-l') !== want) render(); } }, 1200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

window.__secDefV328 = 1;

/* ===== v329: شريط التنقل الدائري يختفي كل ما يغطي أي زر أو محتوى، ويختفي كله داخل «أسئلة وأجوبة» ===== */
(function () {
  if (window.__nav4hGuardOn) return; window.__nav4hGuardOn = 1;
  var stack = null, tsbOn = false, qaOn = false, last = null, tm = null;
  function getStack() {
    if (!stack || !document.body.contains(stack)) stack = document.querySelector('.nav4') || document.querySelector('.nav4h');
    return stack;
  }
  function shown(el) {
    try {
      if (!el) return false;
      var cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      return el.getBoundingClientRect().width > 0;
    } catch (e) { return false; }
  }
  function fixedish(el) {
    var p = el, i = 0;
    while (p && i++ < 10) {
      try { if (getComputedStyle(p).position === 'fixed') return true; } catch (e) {}
      p = p.parentElement;
    }
    return false;
  }
  function overlaps() {
    var st = getStack(); if (!st) return false;
    var r = st.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false;
    var nodes = document.querySelectorAll('button,input,select,textarea');
    for (var i = 0; i < nodes.length; i++) {
      var e = nodes[i];
      if (st.contains(e)) continue;
      var b = e.getBoundingClientRect();
      if (b.width < 6 || b.height < 6) continue;
      var ow = Math.min(b.right, r.right) - Math.max(b.left, r.left);
      var oh = Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top);
      if (ow < 14 || oh < 14) continue;
      if (!shown(e)) continue;
      if (fixedish(e)) continue;
      return true;
    }
    return false;
  }
  function apply() {
    var st = getStack(); if (!st) return;
    var hide = tsbOn || qaOn || overlaps();
    if (hide === last) return;
    last = hide;
    st.style.transition = 'opacity .18s ease';
    st.style.opacity = hide ? '0' : '';
    st.style.pointerEvents = hide ? 'none' : '';
  }
  var ioAttached = false;
  function ensureIO() {
    if (ioAttached || !('IntersectionObserver' in window)) return;
    var card = document.getElementById('jq_tsb');
    if (!card) return;
    ioAttached = true;
    try {
      new IntersectionObserver(function (es) {
        for (var k = 0; k < es.length; k++) tsbOn = es[k].isIntersecting && es[k].intersectionRatio > 0.12;
        kick();
      }, { threshold: [0, 0.12, 0.5] }).observe(card);
    } catch (e) { ioAttached = false; }
  }
  function tick() {
    tm = null;
    try { qaOn = shown(document.getElementById('msq')); } catch (e) {}
    ensureIO();
    apply();
  }
  function kick() { if (tm) return; tm = setTimeout(tick, 140); }
  window.__nav4hGuard = kick;
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
  document.addEventListener('click', kick, true);
  document.addEventListener('input', kick, true);
  setInterval(kick, 1200);
  setTimeout(kick, 600);
})();
window.__secDefV331 = 1;

/* kids learning module v2 - 38 surahs, repeat, two reciters */
(function () {
  if (window.__jqKids2) return; window.__jqKids2 = 1;
  var D = {"112":{"name":"سُورَةُ الإِخۡلَاصِ","ayahs":[{"n":6222,"i":1,"t":"قُلْ هُوَ ٱللَّهُ أَحَدٌ"},{"n":6223,"i":2,"t":"ٱللَّهُ ٱلصَّمَدُ"},{"n":6224,"i":3,"t":"لَمْ يَلِدْ وَلَمْ يُولَدْ"},{"n":6225,"i":4,"t":"وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ"}],"b":1},"113":{"name":"سُورَةُ الفَلَقِ","ayahs":[{"n":6226,"i":1,"t":"قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ"},{"n":6227,"i":2,"t":"مِن شَرِّ مَا خَلَقَ"},{"n":6228,"i":3,"t":"وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ"},{"n":6229,"i":4,"t":"وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ"},{"n":6230,"i":5,"t":"وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"}],"b":1},"114":{"name":"سُورَةُ النَّاسِ","ayahs":[{"n":6231,"i":1,"t":"قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ"},{"n":6232,"i":2,"t":"مَلِكِ ٱلنَّاسِ"},{"n":6233,"i":3,"t":"إِلَٰهِ ٱلنَّاسِ"},{"n":6234,"i":4,"t":"مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ"},{"n":6235,"i":5,"t":"ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ"},{"n":6236,"i":6,"t":"مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ"}],"b":1},"108":{"name":"سُورَةُ الكَوۡثَرِ","ayahs":[{"n":6205,"i":1,"t":"إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ"},{"n":6206,"i":2,"t":"فَصَلِّ لِرَبِّكَ وَٱنْحَرْ"},{"n":6207,"i":3,"t":"إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ"}],"b":1},"110":{"name":"سُورَةُ النَّصۡرِ","ayahs":[{"n":6214,"i":1,"t":"إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ"},{"n":6215,"i":2,"t":"وَرَأَيْتَ ٱلنَّاسَ يَدْخُلُونَ فِى دِينِ ٱللَّهِ أَفْوَاجًۭا"},{"n":6216,"i":3,"t":"فَسَبِّحْ بِحَمْدِ رَبِّكَ وَٱسْتَغْفِرْهُ ۚ إِنَّهُۥ كَانَ تَوَّابًۢا"}],"b":1},"109":{"name":"سُورَةُ الكَافِرُونَ","ayahs":[{"n":6208,"i":1,"t":"قُلْ يَٰٓأَيُّهَا ٱلْكَٰفِرُونَ"},{"n":6209,"i":2,"t":"لَآ أَعْبُدُ مَا تَعْبُدُونَ"},{"n":6210,"i":3,"t":"وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ"},{"n":6211,"i":4,"t":"وَلَآ أَنَا۠ عَابِدٌۭ مَّا عَبَدتُّمْ"},{"n":6212,"i":5,"t":"وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ"},{"n":6213,"i":6,"t":"لَكُمْ دِينُكُمْ وَلِىَ دِينِ"}],"b":1},"103":{"name":"سُورَةُ العَصۡرِ","ayahs":[{"n":6177,"i":1,"t":"وَٱلْعَصْرِ"},{"n":6178,"i":2,"t":"إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ"},{"n":6179,"i":3,"t":"إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ"}],"b":1},"105":{"name":"سُورَةُ الفِيلِ","ayahs":[{"n":6189,"i":1,"t":"أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَٰبِ ٱلْفِيلِ"},{"n":6190,"i":2,"t":"أَلَمْ يَجْعَلْ كَيْدَهُمْ فِى تَضْلِيلٍۢ"},{"n":6191,"i":3,"t":"وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ"},{"n":6192,"i":4,"t":"تَرْمِيهِم بِحِجَارَةٍۢ مِّن سِجِّيلٍۢ"},{"n":6193,"i":5,"t":"فَجَعَلَهُمْ كَعَصْفٍۢ مَّأْكُولٍۭ"}],"b":1},"106":{"name":"سُورَةُ قُرَيۡشٍ","ayahs":[{"n":6194,"i":1,"t":"لِإِيلَٰفِ قُرَيْشٍ"},{"n":6195,"i":2,"t":"إِۦلَٰفِهِمْ رِحْلَةَ ٱلشِّتَآءِ وَٱلصَّيْفِ"},{"n":6196,"i":3,"t":"فَلْيَعْبُدُوا۟ رَبَّ هَٰذَا ٱلْبَيْتِ"},{"n":6197,"i":4,"t":"ٱلَّذِىٓ أَطْعَمَهُم مِّن جُوعٍۢ وَءَامَنَهُم مِّنْ خَوْفٍۭ"}],"b":1},"102":{"name":"سُورَةُ التَّكَاثُرِ","ayahs":[{"n":6169,"i":1,"t":"أَلْهَىٰكُمُ ٱلتَّكَاثُرُ"},{"n":6170,"i":2,"t":"حَتَّىٰ زُرْتُمُ ٱلْمَقَابِرَ"},{"n":6171,"i":3,"t":"كَلَّا سَوْفَ تَعْلَمُونَ"},{"n":6172,"i":4,"t":"ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ"},{"n":6173,"i":5,"t":"كَلَّا لَوْ تَعْلَمُونَ عِلْمَ ٱلْيَقِينِ"},{"n":6174,"i":6,"t":"لَتَرَوُنَّ ٱلْجَحِيمَ"},{"n":6175,"i":7,"t":"ثُمَّ لَتَرَوُنَّهَا عَيْنَ ٱلْيَقِينِ"},{"n":6176,"i":8,"t":"ثُمَّ لَتُسْـَٔلُنَّ يَوْمَئِذٍ عَنِ ٱلنَّعِيمِ"}],"b":1},"111":{"name":"سُورَةُ المَسَدِ","ayahs":[{"n":6217,"i":1,"t":"تَبَّتْ يَدَآ أَبِى لَهَبٍۢ وَتَبَّ"},{"n":6218,"i":2,"t":"مَآ أَغْنَىٰ عَنْهُ مَالُهُۥ وَمَا كَسَبَ"},{"n":6219,"i":3,"t":"سَيَصْلَىٰ نَارًۭا ذَاتَ لَهَبٍۢ"},{"n":6220,"i":4,"t":"وَٱمْرَأَتُهُۥ حَمَّالَةَ ٱلْحَطَبِ"},{"n":6221,"i":5,"t":"فِى جِيدِهَا حَبْلٌۭ مِّن مَّسَدٍۭ"}],"b":1},"101":{"name":"سُورَةُ القَارِعَةِ","ayahs":[{"n":6158,"i":1,"t":"ٱلْقَارِعَةُ"},{"n":6159,"i":2,"t":"مَا ٱلْقَارِعَةُ"},{"n":6160,"i":3,"t":"وَمَآ أَدْرَىٰكَ مَا ٱلْقَارِعَةُ"},{"n":6161,"i":4,"t":"يَوْمَ يَكُونُ ٱلنَّاسُ كَٱلْفَرَاشِ ٱلْمَبْثُوثِ"},{"n":6162,"i":5,"t":"وَتَكُونُ ٱلْجِبَالُ كَٱلْعِهْنِ ٱلْمَنفُوشِ"},{"n":6163,"i":6,"t":"فَأَمَّا مَن ثَقُلَتْ مَوَٰزِينُهُۥ"},{"n":6164,"i":7,"t":"فَهُوَ فِى عِيشَةٍۢ رَّاضِيَةٍۢ"},{"n":6165,"i":8,"t":"وَأَمَّا مَنْ خَفَّتْ مَوَٰزِينُهُۥ"},{"n":6166,"i":9,"t":"فَأُمُّهُۥ هَاوِيَةٌۭ"},{"n":6167,"i":10,"t":"وَمَآ أَدْرَىٰكَ مَا هِيَهْ"},{"n":6168,"i":11,"t":"نَارٌ حَامِيَةٌۢ"}],"b":1}};
  var ORDER = [1, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78];
  var NAMES = {"1": ["الفاتحة", "Al-Fatihah"], "114": ["الناس", "An-Nas"], "113": ["الفلق", "Al-Falaq"], "112": ["الإخلاص", "Al-Ikhlas"], "111": ["المسد", "Al-Masad"], "110": ["النصر", "An-Nasr"], "109": ["الكافرون", "Al-Kafirun"], "108": ["الكوثر", "Al-Kawthar"], "107": ["الماعون", "Al-Ma'un"], "106": ["قريش", "Quraysh"], "105": ["الفيل", "Al-Fil"], "104": ["الهمزة", "Al-Humazah"], "103": ["العصر", "Al-Asr"], "102": ["التكاثر", "At-Takathur"], "101": ["القارعة", "Al-Qari'ah"], "100": ["العاديات", "Al-'Adiyat"], "99": ["الزلزلة", "Az-Zalzalah"], "98": ["البينة", "Al-Bayyinah"], "97": ["القدر", "Al-Qadr"], "96": ["العلق", "Al-'Alaq"], "95": ["التين", "At-Tin"], "94": ["الشرح", "Ash-Sharh"], "93": ["الضحى", "Ad-Duha"], "92": ["الليل", "Al-Layl"], "91": ["الشمس", "Ash-Shams"], "90": ["البلد", "Al-Balad"], "89": ["الفجر", "Al-Fajr"], "88": ["الغاشية", "Al-Ghashiyah"], "87": ["الأعلى", "Al-A'la"], "86": ["الطارق", "At-Tariq"], "85": ["البروج", "Al-Buruj"], "84": ["الانشقاق", "Al-Inshiqaq"], "83": ["المطففين", "Al-Mutaffifin"], "82": ["الانفطار", "Al-Infitar"], "81": ["التكوير", "At-Takwir"], "80": ["عبس", "'Abasa"], "79": ["النازعات", "An-Nazi'at"], "78": ["النبأ", "An-Naba"]};
  var CNT = {"1": 7, "114": 6, "113": 5, "112": 4, "111": 5, "110": 3, "109": 6, "108": 3, "107": 7, "106": 4, "105": 5, "104": 9, "103": 3, "102": 8, "101": 11, "100": 11, "99": 8, "98": 8, "97": 5, "96": 19, "95": 8, "94": 8, "93": 11, "92": 21, "91": 15, "90": 20, "89": 30, "88": 26, "87": 19, "86": 17, "85": 22, "84": 25, "83": 36, "82": 19, "81": 29, "80": 42, "79": 46, "78": 40};
  function en() { try { var g = (typeof LG !== 'undefined' && LG) ? LG : (window.jqLang || document.documentElement.lang || ''); return /^en/i.test(String(g)); } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  /* صوت الآيات بقى من API مؤسسة القرآن (Quran Foundation) — ترخيص مكتوب بيسمح بعرض المحتوى جوه التطبيق.
     مفيش تحميل ولا إعادة توزيع للملفات: بنجيب روابط الـAPI ونشغّلها زي ما هي. */
  var QREC = { min: 8, alafasy: 7 };
  var KURL = {};
  function kidUrls(sura, cb) {
    var key = rec + ':' + sura;
    if (KURL[key]) { cb(KURL[key]); return; }
    var lk = 'jq_ku_' + key;
    try { var c = localStorage.getItem(lk); if (c) { KURL[key] = JSON.parse(c); cb(KURL[key]); return; } } catch (e) {}
    fetch('https://api.quran.com/api/v4/recitations/' + (QREC[rec] || 8) + '/by_chapter/' + sura + '?per_page=300')
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var u = (j.audio_files || []).map(function (f) { return 'https://verses.quran.com/' + f.url; });
        KURL[key] = u;
        try { localStorage.setItem(lk, JSON.stringify(u)); } catch (e) {}
        cb(u);
      })
      .catch(function () { cb(null); });
  }
  var rec = 'min', rep = 1, left = 0;
  var KEY = 'jq_kids2';
  var st = { s: 114, i: 0, done: {} };
  try {
    var raw = localStorage.getItem(KEY) || localStorage.getItem('jq_kids1');
    if (raw) {
      var o = JSON.parse(raw);
      if (o && ORDER.indexOf(parseInt(o.s, 10)) >= 0) {
        st.s = parseInt(o.s, 10);
        st.i = Math.max(0, parseInt(o.i, 10) || 0);
        st.done = (o.done && typeof o.done === 'object') ? o.done : {};
      }
    }
  } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg>';
  var PAL = ['#e8f7fb', '#fdf1e3', '#eaf7ee', '#f3ecfb', '#fdeef2', '#eef4fb'];

  var css = [
    '#jq_kids{background:#fffef7;border:1px solid #bfe6ef;border-radius:18px;padding:16px 14px;margin:0 0 16px;box-shadow:0 2px 10px rgba(0,60,80,.06)}',
    '#jq_kids h3{margin:0 0 6px;font-size:22px;color:#0b5563;display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '#jq_kids .jqk_sub{margin:0 0 12px;font-size:16px;color:#28535e;line-height:1.7}',
    '#jq_kids .jqk_badge{margin-inline-start:auto;display:inline-flex;align-items:center;gap:6px;background:#0b8fa3;color:#fff;border-radius:999px;padding:4px 12px;font-size:16px;font-weight:700}',
    '#jq_kids .jqk_badge svg{width:18px;height:18px;fill:#ffd257}',
    '#jq_kids .jqk_chips{display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}',
    '#jq_kids .jqk_chips::-webkit-scrollbar{display:none;height:0}',
    '#jq_kids .jqk_chip{flex:0 0 auto;min-height:52px;padding:6px 14px;border-radius:14px;border:2px solid #9fd6e2;background:#f2fbfd;color:#0b5563;font:inherit;font-size:17px;font-weight:700;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;line-height:1.3}',
    '#jq_kids .jqk_chip small{font-size:13px;font-weight:600;color:#4a7681}',
    '#jq_kids .jqk_chip.on{background:#0b8fa3;border-color:#0b8fa3;color:#fff}',
    '#jq_kids .jqk_chip.on small{color:#d9f2f7}',
    '#jq_kids .jqk_chip .jqk_dn{color:#ffd257}',
    '#jq_kids .jqk_box{background:#fff;border:1px solid #d7ecef;border-radius:16px;padding:14px 12px;margin:6px 0 10px}',
    '#jq_kids .jqk_meta{margin:0 0 8px;font-size:16px;color:#4a7681;text-align:center}',
    '#jq_kids .jqk_bas{font-family:Amiri,"Times New Roman",serif;font-size:23px;line-height:1.9;color:#2f6a76;text-align:center;direction:rtl;margin:0 0 6px}',
    '#jq_kids .jqk_ayah{font-family:Amiri,"Times New Roman",serif;font-size:27px;line-height:2.1;color:#0d2b33;text-align:center;direction:rtl;margin:0;min-height:2.1em}',
    '#jq_kids .jqk_ctrl{display:flex;gap:8px;flex-wrap:wrap}',
    '#jq_kids .jqk_b{flex:1 1 120px;min-height:52px;border-radius:14px;border:2px solid #0b8fa3;background:#0b8fa3;color:#fff;font:inherit;font-size:18px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px}',
    '#jq_kids .jqk_b.ghost{background:#fff;color:#0b5563}',
    '#jq_kids .jqk_b[disabled]{opacity:.45}',
    '#jq_kids .jqk_row{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:10px 0 0}',
    '#jq_kids .jqk_row span{font-size:16px;color:#28535e;font-weight:700}',
    '#jq_kids .jqk_p{min-height:42px;min-width:44px;padding:6px 12px;border-radius:12px;border:2px solid #9fd6e2;background:#f2fbfd;color:#0b5563;font:inherit;font-size:16px;font-weight:700;cursor:pointer}',
    '#jq_kids .jqk_p.on{background:#0b8fa3;border-color:#0b8fa3;color:#fff}',
    '#jq_kids .jqk_msg{margin:10px 0 0;font-size:17px;font-weight:700;color:#0a6b4f;background:#e8f8ef;border:1px solid #b7e6cc;border-radius:12px;padding:8px 12px;display:none}',
    '#jq_kids .jqk_msg.on{display:block}',
    '#jq_kids .jqk_stars{display:flex;gap:3px;flex-wrap:wrap;margin:10px 0 0}',
    '#jq_kids .jqk_stars svg{width:17px;height:17px;fill:#dbe7ea}',
    '#jq_kids .jqk_stars svg.on{fill:#ffc93c}',
    '#jq_kids .jqk_src{margin:8px 0 0;font-size:15px;color:#4a7681}',
    'html[lang="en"] #jq_kids .jqk_ayah{text-align:right;font-size:25px}'
  ].join('\n');
  var sty = document.createElement('style'); sty.textContent = css; document.head.appendChild(sty);

  var host = document.getElementById('kids');
  if (!host) return;
  var old = document.getElementById('jq_kids');
  if (old) old.remove();
  var card = el('div'); card.id = 'jq_kids';
  var h = el('h3');
  h.appendChild(el('span', null, T('تعلّم بالتقطيع', 'Learn ayah by ayah')));
  var badge = el('span', 'jqk_badge'); badge.innerHTML = STAR + '<span class="jqk_bn">0</span>';
  h.appendChild(badge);
  card.appendChild(h);
  card.appendChild(el('p', 'jqk_sub', T('38 سورة قصيرة من الفاتحة والناس إلى النبأ. اختر سورة، واستمع الآية بصوت الشيخ المنشاوي، وكرّرها زي ما تحب، واجمع النجوم.', '38 short surahs, from Al-Fatihah and An-Nas up to An-Naba. Pick a surah, listen ayah by ayah in Al-Minshawi\u2019s voice, repeat as you like, and collect stars.')));

  var chips = el('div', 'jqk_chips');
  var box = el('div', 'jqk_box');
  var meta = el('p', 'jqk_meta');
  var bas = el('p', 'jqk_bas');
  var ayah = el('p', 'jqk_ayah');
  box.appendChild(meta); box.appendChild(bas); box.appendChild(ayah);
  var ctrl = el('div', 'jqk_ctrl');
  var bPlay = el('button', 'jqk_b', T('استمع', 'Listen')); bPlay.type = 'button';
  var bNext = el('button', 'jqk_b ghost', T('الآية التالية', 'Next ayah')); bNext.type = 'button';
  var bDone = el('button', 'jqk_b ghost', T('أتممت السورة', 'I finished it')); bDone.type = 'button';
  ctrl.appendChild(bPlay); ctrl.appendChild(bNext); ctrl.appendChild(bDone);

  var rowRep = el('div', 'jqk_row');
  rowRep.appendChild(el('span', null, T('تكرار الآية:', 'Repeat:')));
  var repBtns = [];
  [1, 3, 5, 10].forEach(function (n) {
    var b = el('button', 'jqk_p' + (n === 1 ? ' on' : ''), String(n)); b.type = 'button';
    b.addEventListener('click', function () { rep = n; repBtns.forEach(function (x) { x.classList.toggle('on', x === b); }); });
    repBtns.push(b); rowRep.appendChild(b);
  });
  var rowRec = el('div', 'jqk_row');
  rowRec.appendChild(el('span', null, T('القارئ:', 'Reciter:')));
  var recBtns = [];
  [['min', T('المنشاوي', 'Al-Minshawi')], ['alafasy', T('العفاسي', 'Al-Afasy')]].forEach(function (p) {
    var b = el('button', 'jqk_p' + (p[0] === 'min' ? ' on' : ''), p[1]); b.type = 'button';
    b.addEventListener('click', function () { rec = p[0]; recBtns.forEach(function (x) { x.classList.toggle('on', x === b); }); stopAudio(); });
    recBtns.push(b); rowRec.appendChild(b);
  });

  var msg = el('p', 'jqk_msg');
  var stars = el('div', 'jqk_stars');
  var src = el('p', 'jqk_src', T('التلاوة: الشيخ محمد صديق المنشاوي أو مشاري العفاسي — نصوص الآيات من مصحف المدينة عبر api.alquran.cloud.', 'Recitation: Al-Minshawi or Al-Afasy \u2014 ayah text from api.alquran.cloud.'));
  card.appendChild(chips); card.appendChild(box); card.appendChild(ctrl);
  card.appendChild(rowRep); card.appendChild(rowRec);
  card.appendChild(msg); card.appendChild(stars); card.appendChild(src);
  host.insertBefore(card, host.firstChild);

  var au = null, playing = false, loading = false;
  function paintBtn() { bPlay.textContent = playing ? T('إيقاف', 'Stop') : T('استمع', 'Listen'); }
  function stopAudio() { if (au) { try { au.pause(); au.currentTime = 0; } catch (e) {} } playing = false; left = 0; paintBtn(); }
  function ensureAu() { if (!au) { au = new Audio(); au.preload = 'none'; au.addEventListener('ended', onEnded); window.__jqKidsAu = au; } return au; }
  function showMsg(t) { msg.textContent = t; msg.classList.add('on'); }
  function clearMsg() { msg.classList.remove('on'); }
  function setDisabled(d) { bPlay.disabled = d; bNext.disabled = d; bDone.disabled = d; }
  function ensureData(s) {
    if (D[s] && D[s].ayahs) return;
    if (loading) return;
    loading = true;
    showMsg(T('جارٍ تحميل السورة…', 'Loading the surah\u2026'));
    fetch('/kids.json?v=1', { cache: 'force-cache' }).then(function (r) { return r.json(); }).then(function (j) {
      for (var k in j) { if (j.hasOwnProperty(k) && (!D[k] || !D[k].ayahs)) D[k] = j[k]; }
      loading = false; clearMsg(); paint();
      try { kidUrls(st.s, function () {}); } catch (e) {}
    }).catch(function () {
      loading = false;
      showMsg(T('تعذّر تحميل السورة. تأكد من الاتصال وحاول تاني.', 'Could not load the surah. Check your connection and try again.'));
      paint();
    });
  }
  function onEnded() {
    if (!playing) return;
    var list = D[st.s] && D[st.s].ayahs;
    if (!list) return;
    if (left > 0) { left--; playAyah(st.i, true); return; }
    if (st.i + 1 < list.length) { playAyah(st.i + 1); return; }
    playing = false; paintBtn(); finish();
  }
  function playAyah(i, keepLeft) {
    var list = D[st.s] && D[st.s].ayahs;
    if (!list) { ensureData(st.s); return; }
    st.i = i; save(); paint();
    if (!keepLeft) left = rep - 1;
    kidUrls(st.s, function (urls) {
      if (!urls || !urls[i]) { playing = false; paintBtn(); showMsg(T('تعذّر تحميل صوت السورة. اتأكد من الاتصال وجرّب تاني.', 'Could not load the surah audio. Check your connection and try again.')); return; }
      var a = ensureAu();
      try {
        a.src = urls[i];
        var p = a.play();
        playing = true; paintBtn();
        if (p && p.catch) p.catch(function () { playing = false; paintBtn(); showMsg(T('تعذّر تشغيل الصوت. اضغط «استمع» مرة أخرى.', 'Could not play the audio. Tap Listen again.')); });
      } catch (e) { playing = false; paintBtn(); }
    });
  }
  function doneCount() { var n = 0; ORDER.forEach(function (k) { if (st.done[k]) n++; }); return n; }
  function finish() {
    st.done[st.s] = 1; save(); paint();
    var nm = NAMES[st.s] ? NAMES[st.s][en() ? 1 : 0] : '';
    showMsg(T('ما شاء الله! أتممت سورة ' + nm + ' ونلت 3 نجوم.', 'Well done! You finished Surah ' + nm + ' and earned 3 stars.'));
    if (doneCount() === ORDER.length) showMsg(T('ما شاء الله! أكملت السور الـ38 كلها.', 'MashaAllah! You finished all 38 surahs.'));
  }
  function paint() {
    var s = D[st.s];
    [].slice.call(chips.children).forEach(function (c) { c.classList.toggle('on', parseInt(c.getAttribute('data-s'), 10) === st.s); });
    var n = doneCount();
    badge.querySelector('.jqk_bn').textContent = en() ? (n * 3 + ' stars') : ((n * 3) + ' نجمة');
    [].slice.call(stars.children).forEach(function (sv, k) { sv.classList.toggle('on', !!st.done[ORDER[k]]); });
    var nmAr = NAMES[st.s][0], nmEn = NAMES[st.s][1];
    if (!s || !s.ayahs) {
      meta.textContent = T('سورة ' + nmAr, 'Surah ' + nmEn);
      bas.style.display = 'none';
      ayah.textContent = T('جارٍ التحميل…', 'Loading\u2026');
      setDisabled(true);
      return;
    }
    setDisabled(false);
    var list = s.ayahs;
    if (st.i >= list.length) st.i = list.length - 1;
    if (st.i < 0) st.i = 0;
    meta.textContent = T('سورة ' + nmAr + ' — الآية ' + (st.i + 1) + ' من ' + list.length, 'Surah ' + nmEn + ' \u2014 ayah ' + (st.i + 1) + ' of ' + list.length);
    ayah.textContent = list[st.i].t;
    bas.style.display = (st.i === 0 && s.b) ? '' : 'none';
  }
  ORDER.forEach(function (s, idx) {
    var b = el('button', 'jqk_chip'); b.type = 'button'; b.setAttribute('data-s', String(s));
    b.style.background = PAL[idx % PAL.length];
    b.appendChild(document.createTextNode(NAMES[s][en() ? 1 : 0]));
    var sm = el('small', null, String(CNT[s]) + ' ' + T('آية', 'ayahs'));
    b.appendChild(sm);
    if (st.done[s]) { var d = el('span', 'jqk_dn', '\u2605'); b.appendChild(d); }
    b.addEventListener('click', function () { stopAudio(); st.s = s; st.i = 0; save(); clearMsg(); paint(); ensureData(s); });
    chips.appendChild(b);
  });
  ORDER.forEach(function () { var w = document.createElement('span'); w.innerHTML = STAR; stars.appendChild(w.firstChild); });
  bPlay.addEventListener('click', function () { clearMsg(); if (playing) { stopAudio(); } else { playAyah(st.i); } });
  bNext.addEventListener('click', function () {
    stopAudio(); clearMsg();
    var list = D[st.s] && D[st.s].ayahs;
    if (!list) { ensureData(st.s); return; }
    if (st.i + 1 < list.length) { st.i++; save(); paint(); } else { finish(); }
  });
  bDone.addEventListener('click', function () { stopAudio(); finish(); });
  paint();
  ensureData(st.s);
})();

window.__secDefV335 = 1;
