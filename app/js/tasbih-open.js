/* v1: فتح شيت المسبحة من «المزيد» — كان الشيت موجود ومش موصول بأي زر */
(function(){
  function go(){
    var b=document.querySelector('[data-more="tasbih"]');
    if(!b||b.__w)return;
    b.__w=1;
    b.addEventListener('click',function(){
      var m=document.getElementById('moreSheet');if(m)m.hidden=true;
      var s=document.getElementById('tasbihSheet');if(s)s.hidden=false;
      try{var n=document.getElementById('tasbihNum');if(n)n.focus()}catch(e){}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
