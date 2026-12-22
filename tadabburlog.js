/* جنة القرءان — يوميات تدبر: خواطر سامي محفوظة في المتصفح */
(function(){
'use strict';
var KEY='jq_tadabbur_log_v1';
function read(){try{var a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function write(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dt(ts){try{return new Date(ts).toLocaleString('ar-EG-u-nu-latn',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}

function render(){
 var box=document.getElementById('tdl_list');if(!box)return;
 var a=read();
 if(!a.length){box.innerHTML='<div class="src" style="font-size:17px;text-align:right">لسه مفيش خواطر محفوظة. اكتب أول واحدة فوق واضغط «احفظ الخاطرة».</div>';return}
 var h='';
 a.slice().reverse().forEach(function(e){
  h+='<div style="border:1px solid #cfe3ec;border-radius:14px;padding:12px;margin:10px 0;background:#fff;text-align:right">'+
     (e.ref?('<div style="font-size:18px;font-weight:800;color:#0d4f5c;margin-bottom:6px">'+esc(e.ref)+'</div>'):'')+
     '<div style="font-size:18px;line-height:1.9;white-space:pre-wrap">'+esc(e.txt)+'</div>'+
     '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px">'+
     '<div class="src" style="font-size:15px">'+dt(e.ts)+'</div>'+
     '<button class="b" type="button" data-del="'+e.id+'">امسح</button></div></div>';
 });
 box.innerHTML=h;
 [].forEach.call(box.querySelectorAll('[data-del]'),function(b){
  b.onclick=function(){
   if(!confirm('تمسح الخاطرة دي؟'))return;
   var id=b.getAttribute('data-del');
   write(read().filter(function(x){return String(x.id)!==id}));
   render();
  };
 });
}

function save(){
 var t=document.getElementById('tdl_txt'),r=document.getElementById('tdl_ref'),msg=document.getElementById('tdl_msg');
 var txt=t?t.value.trim():'';
 if(!txt){if(msg)msg.textContent='اكتب الخاطرة الأول.';return}
 var a=read();
 a.push({id:String(Date.now()),ts:Date.now(),ref:r?r.value.trim():'',txt:txt});
 write(a);
 if(t)t.value='';if(r)r.value='';
 if(msg)msg.textContent='اتحفظت.';
 render();
}

function exportAll(){
 var a=read();
 if(!a.length){var m=document.getElementById('tdl_msg');if(m)m.textContent='لا يوجد ما يمكن تنزيله.';return}
 var out='يوميات تدبر — جنة القرءان\n\n';
 a.forEach(function(e){out+=(e.ref?('['+e.ref+']\n'):'')+e.txt+'\n('+dt(e.ts)+')\n\n---\n\n'});
 var b=new Blob([out],{type:'text/plain;charset=utf-8'});
 var u=URL.createObjectURL(b);
 var link=document.createElement('a');link.href=u;link.download='يوميات-تدبر.txt';
 document.body.appendChild(link);link.click();link.remove();
 setTimeout(function(){URL.revokeObjectURL(u)},4000);
}

function addEntry(){
 try{
  var sc=document.getElementById('shortcuts');
  if(sc&&!document.getElementById('sc_tdl')){
   var b=document.createElement('button');b.id='sc_tdl';b.type='button';
   b.textContent='📝 يوميات تدبر';
   b.onclick=function(){show('tadabburlog')};
   sc.appendChild(b);
  }
  var nav=document.getElementById('dnav');
  if(nav&&!document.getElementById('nav_tdl')){
   var g=document.createElement('div');g.className='navg';g.textContent='يوميات تدبر';
   var bb=document.createElement('button');bb.id='nav_tdl';bb.type='button';bb.setAttribute('data-id','tadabburlog');
   bb.textContent='📝 يوميات تدبر';bb.onclick=function(){show('tadabburlog')};
   nav.appendChild(g);nav.appendChild(bb);
  }
 }catch(e){}
}

function bind(){
 var s=document.getElementById('tdl_save'),x=document.getElementById('tdl_exp');
 if(s)s.onclick=save;
 if(x)x.onclick=exportAll;
 render();
}

if(typeof window.show==='function'){
 var _s=window.show;
 window.show=function(id,pop){var r=_s(id,pop);if(id==='tadabburlog'){try{bind()}catch(e){}}try{addEntry()}catch(e){}return r};
}
if(typeof window.buildNav==='function'){
 var _b=window.buildNav;
 window.buildNav=function(){var r=_b.apply(null,arguments);try{addEntry()}catch(e){}return r};
}
function boot(){addEntry();try{bind()}catch(e){}try{if(String(location.hash||'').replace('#','')==='tadabburlog'){window.show('tadabburlog')}}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
setTimeout(boot,700);
})();
