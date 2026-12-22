/* جنة القرءان — اسأل واتعلم: كل إجابة بمصدرها (تفسير السعدي / التفسير الميسر / حديث بدرجته ورقمه) */
(function(){
'use strict';
var SURAHS=[[1, "الفاتحة", 7], [2, "البقرة", 286], [3, "آل عمران", 200], [4, "النساء", 176], [5, "المائدة", 120], [6, "الأنعام", 165], [7, "الأعراف", 206], [8, "الأنفال", 75], [9, "التوبة", 129], [10, "يونس", 109], [11, "هود", 123], [12, "يوسف", 111], [13, "الرعد", 43], [14, "ابراهيم", 52], [15, "الحجر", 99], [16, "النحل", 128], [17, "الإسراء", 111], [18, "الكهف", 110], [19, "مريم", 98], [20, "طه", 135], [21, "الأنبياء", 112], [22, "الحج", 78], [23, "المؤمنون", 118], [24, "النور", 64], [25, "الفرقان", 77], [26, "الشعراء", 227], [27, "النمل", 93], [28, "القصص", 88], [29, "العنكبوت", 69], [30, "الروم", 60], [31, "لقمان", 34], [32, "السجدة", 30], [33, "الأحزاب", 73], [34, "سبإ", 54], [35, "فاطر", 45], [36, "يس", 83], [37, "الصافات", 182], [38, "ص", 88], [39, "الزمر", 75], [40, "غافر", 85], [41, "فصلت", 54], [42, "الشورى", 53], [43, "الزخرف", 89], [44, "الدخان", 59], [45, "الجاثية", 37], [46, "الأحقاف", 35], [47, "محمد", 38], [48, "الفتح", 29], [49, "الحجرات", 18], [50, "ق", 45], [51, "الذاريات", 60], [52, "الطور", 49], [53, "النجم", 62], [54, "القمر", 55], [55, "الرحمن", 78], [56, "الواقعة", 96], [57, "الحديد", 29], [58, "المجادلة", 22], [59, "الحشر", 24], [60, "الممتحنة", 13], [61, "الصف", 14], [62, "الجمعة", 11], [63, "المنافقون", 11], [64, "التغابن", 18], [65, "الطلاق", 12], [66, "التحريم", 12], [67, "الملك", 30], [68, "القلم", 52], [69, "الحاقة", 52], [70, "المعارج", 44], [71, "نوح", 28], [72, "الجن", 28], [73, "المزمل", 20], [74, "المدثر", 56], [75, "القيامة", 40], [76, "الانسان", 31], [77, "المرسلات", 50], [78, "النبإ", 40], [79, "النازعات", 46], [80, "عبس", 42], [81, "التكوير", 29], [82, "الإنفطار", 19], [83, "المطففين", 36], [84, "الإنشقاق", 25], [85, "البروج", 22], [86, "الطارق", 17], [87, "الأعلى", 19], [88, "الغاشية", 26], [89, "الفجر", 30], [90, "البلد", 20], [91, "الشمس", 15], [92, "الليل", 21], [93, "الضحى", 11], [94, "الشرح", 8], [95, "التين", 8], [96, "العلق", 19], [97, "القدر", 5], [98, "البينة", 8], [99, "الزلزلة", 8], [100, "العاديات", 11], [101, "القارعة", 11], [102, "التكاثر", 8], [103, "العصر", 3], [104, "الهمزة", 9], [105, "الفيل", 5], [106, "قريش", 4], [107, "الماعون", 7], [108, "الكوثر", 3], [109, "الكافرون", 6], [110, "النصر", 3], [111, "المسد", 5], [112, "الإخلاص", 4], [113, "الفلق", 5], [114, "الناس", 6]];
var IDX='idx/';
var NA=6236;
var P={};           /* url -> promise */
var QAC=null;       /* qa.json rows */
var IDXC={};        /* shard char -> object */

function get(u){
 if(!P[u])P[u]=fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()});
 return P[u];
}
function pad3(n){var s=String(n);while(s.length<3)s='0'+s;return s}
function suraName(n){for(var i=0;i<SURAHS.length;i++){if(SURAHS[i][0]===n)return SURAHS[i][1]}return 'سورة '+n}

var DIA=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
var STOP=('من في علي الي عن ان كان كانت هذا هذه ذلك تلك التي الذي الذين ما لا لم لن قد كل بعض غير بين مع او ثم حتي اذا كما كذلك هو هي هم هن انا نحن انت لكن بل ولا وما ومن وفي وعلي والي وعن وان فهو فهي قال قالت يقول تعالي الله سبحانه اي اما اذ اذن هناك هنا كيف متي اين لماذا هل نعم جدا ايضا فيه فيها منه منها عليه عليها اليه اليها به بها له لها مثل نحو عند لدي بعد قبل فوق تحت حول دون سوي خلا عدا خلال ضمن حسب وفق ايها ياها وقد وكان وكذلك فان ولم فلا بها وهذا وهذه وهم شيئا شيء').split(' ');
var STOPSET={};STOP.forEach(function(w){STOPSET[w]=1});
var SUF=['ها','هم','هن','كم','نا','ات','ون','ين','يه','ية','ه','ي'];
var PRE=['وال','بال','كال','فال','ال','و','ف','ب','ك','ل'];

function norm(s){
 s=String(s||'').replace(DIA,'');
 s=s.replace(/أ/g,'ا').replace(/إ/g,'ا').replace(/آ/g,'ا').replace(/ٱ/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ء/g,'');
 s=s.replace(/[^\u0621-\u064A0-9 ]/g,' ');
 return s;
}
function stem(w){
 var i;
 for(i=0;i<SUF.length;i++){if(w.length-SUF[i].length>=3&&w.slice(-SUF[i].length)===SUF[i]){w=w.slice(0,-SUF[i].length);break}}
 for(i=0;i<PRE.length;i++){if(w.length-PRE[i].length>=3&&w.slice(0,PRE[i].length)===PRE[i]){w=w.slice(PRE[i].length);break}}
 return w;
}
function toks(s){
 var out=[],ws=norm(s).split(' ');
 for(var i=0;i<ws.length;i++){
  var w=ws[i];
  if(w.length<3||STOPSET[w]||/^[0-9]+$/.test(w))continue;
  var st=stem(w);
  if(st.length<3||STOPSET[st])continue;
  out.push(st);
 }
 return out;
}
function hex4(ch){var c=ch.charCodeAt(0).toString(16);while(c.length<4)c='0'+c;return c}

function shard(hx){
 if(IDXC[hx])return Promise.resolve(IDXC[hx]);
 return get(IDX+'i_'+hx+'.json').then(function(o){IDXC[hx]=o;return o}).catch(function(){return {}});
}
function search(q){
 var ts=[];
 toks(q).forEach(function(t){if(ts.indexOf(t)<0)ts.push(t)});
 if(!ts.length)return Promise.resolve(null);
 var chars=[];
 ts.forEach(function(t){var c=hex4(t.charAt(0));if(chars.indexOf(c)<0)chars.push(c)});
 return Promise.all(chars.map(shard)).then(function(parts){
  var idx={};
  parts.forEach(function(p){for(var k in p)idx[k]=p[k]});
  var sc={},hit={},used=0;
  ts.forEach(function(t){
   var v=idx[t];
   if(!v||!v.length)return;
   used++;
   var idf=Math.log(NA/v.length);
   for(var j=0;j<v.length;j++){
    var x=v[j],ref=Math.floor(x/100),c=x%100;
    sc[ref]=(sc[ref]||0)+idf*(1+Math.log(c));
    hit[ref]=(hit[ref]||0)+1;
   }
  });
  var need=Math.max(1,Math.round(ts.length*0.5)),out=[];
  for(var r in sc){if(hit[r]>=need)out.push({s:Math.floor(r/1000),a:r%1000,score:sc[r],hit:hit[r]})}
  out.sort(function(x,y){return (y.hit-x.hit)||(y.score-x.score)||(x.s-y.s)||(x.a-y.a)});
  return {stems:ts,used:used,ayahs:out.slice(0,4)};
 });
}
function qaLoad(){
 if(QAC)return Promise.resolve(QAC);
 return get('qa.json').then(function(rows){
  QAC=rows.map(function(r){
   var bag={};toks((r.q||'')+' '+(r.a||'')+' '+(r.t||'')).forEach(function(t){bag[t]=1});
   return {r:r,bag:bag};
  });
  return QAC;
 }).catch(function(){return []});
}
function qaSearch(ts){
 if(!QAC||!ts||!ts.length)return [];
 var out=[];
 QAC.forEach(function(e){
  var n=0;
  ts.forEach(function(t){if(e.bag[t])n++});
  if(n>0)out.push({e:e.r,n:n});
 });
 out.sort(function(x,y){return y.n-x.n});
 return out.slice(0,3);
}

function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function clip(s,n){s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n)+'…':s}

function ayahCard(h){
 var s=h.s,a=h.a;
 return Promise.all([
  get('tafsir/s/'+pad3(s)+'.json').catch(function(){return null}),
  get('tafsir/m/'+pad3(s)+'.json').catch(function(){return null})
 ]).then(function(res){
  var big=res[0]&&res[0][String(a)]?res[0][String(a)]:'';
  var sml=res[1]&&res[1][String(a)]?res[1][String(a)]:'';
  var body=big?esc(clip(big,900)):'';
  var h2='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'+
   '<div style="font-size:19px;font-weight:800;color:#0d4f5c">سورة '+esc(suraName(s))+' — الآية '+a+'</div>'+
   '<span style="font-size:14px;background:#e8f6fb;color:#0d4f5c;border-radius:8px;padding:3px 8px">تفسير السعدي</span></div>'+
   '<div style="font-size:18px;line-height:1.9;margin-top:8px;text-align:right">'+(body||'مفيش نص تفسير متاح للآية دي.')+'</div>'+
   (sml?'<div class="src" style="font-size:16px;line-height:1.8;margin-top:8px;text-align:right"><b>التفسير الميسر:</b> '+esc(clip(sml,320))+'</div>':'')+
   '<div style="margin-top:10px;font-size:16px"><a href="https://quran.com/'+s+'/'+a+'" target="_blank" rel="noopener" style="color:#0e7490;font-weight:700">اقرأ الآية في المصحف</a></div>';
  return '<div class="card" style="margin:10px 0;border:1px solid #cfe3ec;border-radius:14px;padding:12px;background:#fff">'+h2+'</div>';
 });
}
function qaCard(r){
 return '<div class="card" style="margin:10px 0;border:1px solid #cfe3ec;border-radius:14px;padding:12px;background:#fff">'+
  '<div style="font-size:19px;font-weight:800;color:#0d4f5c;text-align:right">'+esc(r.q)+'</div>'+
  '<div style="font-size:18px;line-height:1.9;margin-top:8px;text-align:right">'+esc(r.a)+'</div>'+
  '<div class="src" style="font-size:16px;margin-top:10px;text-align:right">المصدر: <b>'+esc(r.s)+'</b>'+
  (r.u?' — <a href="'+esc(r.u)+'" target="_blank" rel="noopener" style="color:#0e7490;font-weight:700">افتح المصدر</a>':'')+'</div>'+
  '</div>';
}

function ask(){
 var q=document.getElementById('ak_q'), out=document.getElementById('ak_out'), msg=document.getElementById('ak_msg');
 var text=q?q.value:'';
 if(!text||!text.trim()){if(msg)msg.textContent='اكتب سؤالك الأول.';return}
 if(msg)msg.textContent='بيدور في التفسير والأحاديث…';
 if(out)out.innerHTML='';
 search(text).then(function(res){
  return qaLoad().then(function(){
   var qa=res?qaSearch(res.stems):[];
   var jobs=(res&&res.ayahs?res.ayahs:[]).map(ayahCard);
   return Promise.all(jobs).then(function(cards){
    var html='';
    if(qa.length){
     html+='<div style="font-size:17px;font-weight:800;color:#0d4f5c;text-align:right;margin:12px 0 4px">من الأحاديث والآثار بمصادرها</div>';
     qa.forEach(function(x){html+=qaCard(x.e)});
    }
    if(cards.length){
     html+='<div style="font-size:17px;font-weight:800;color:#0d4f5c;text-align:right;margin:12px 0 4px">من التفسير</div>';
     html+=cards.join('');
    }
    if(!html){
     html='<div class="src" style="font-size:17px;line-height:1.9;text-align:right">مفيش عندي إجابة موثقة للسؤال ده. جرّب كلمة أقصر أو أوضح — زي: الصبر، الربا، بر الوالدين، الخشوع، دعاء يونس.</div>';
    }
    if(msg)msg.textContent='';
    if(out)out.innerHTML=html;
   });
  });
 }).catch(function(e){
  if(msg)msg.textContent='لا أتمكن من جلب المصادر الآن. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.';
 });
}

var CHIPS=['آية الكرسي','بر الوالدين','الربا','الصبر على البلاء','الخشوع في الصلاة','دعاء يونس'];
function chips(){
 var box=document.getElementById('ak_chips');
 if(!box||box.getAttribute('data-done'))return;
 box.setAttribute('data-done','1');
 CHIPS.forEach(function(c){
  var b=document.createElement('button');b.type='button';b.textContent=c;
  b.style.cssText='font-size:16px;padding:8px 12px;border:1px solid #cfe3ec;background:#fff;color:#0d4f5c;border-radius:20px;font-weight:700';
  b.onclick=function(){var q=document.getElementById('ak_q');if(q)q.value=c;ask()};
  box.appendChild(b);
 });
}
function bind(){
 chips();
 var go=document.getElementById('ak_go');if(go)go.onclick=ask;
 var q=document.getElementById('ak_q');
 if(q)q.onkeydown=function(e){if(e&&e.key==='Enter'){e.preventDefault();ask()}};
}
function addEntry(){
 try{
  var sc=document.getElementById('shortcuts');
  if(sc&&!document.getElementById('sc_ak')){
   var b=document.createElement('button');b.id='sc_ak';b.type='button';b.textContent='💡 اسأل واتعلم';
   b.onclick=function(){show('asklearn')};
   sc.appendChild(b);
  }
  var nav=document.getElementById('dnav');
  if(nav&&!document.getElementById('nav_ak')){
   var g=document.createElement('div');g.className='navg';g.textContent='اسأل واتعلم';
   var bb=document.createElement('button');bb.id='nav_ak';bb.type='button';bb.setAttribute('data-id','asklearn');
   bb.textContent='💡 اسأل واتعلم';bb.onclick=function(){show('asklearn')};
   nav.appendChild(g);nav.appendChild(bb);
  }
 }catch(e){}
}
if(typeof window.show==='function'){
 var _s=window.show;
 window.show=function(id,pop){var r=_s(id,pop);if(id==='asklearn'){try{bind()}catch(e){}}try{addEntry()}catch(e){}return r};
}
if(typeof window.buildNav==='function'){
 var _b=window.buildNav;
 window.buildNav=function(){var r=_b.apply(null,arguments);try{addEntry()}catch(e){}return r};
}
function boot(){addEntry();try{bind()}catch(e){}try{if(String(location.hash||'').replace('#','')==='asklearn'){window.show('asklearn')}}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
setTimeout(boot,700);
})();
