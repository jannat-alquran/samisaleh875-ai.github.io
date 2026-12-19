/* v1: توصيل أزرار «المسبحة» بشيت المسبحة.
   الأزرار كانت موجودة والشيت مش موصول بأي حاجة، وفيه معالج تاني بيلتقط الضغط قبلهم،
   فبنسمع في مرحلة الالتقاط (capture) عشان الزرار يفتح الشيت مهما كان اللي بعده. */
(function(){
  function open(){
    var m=document.getElementById('moreSheet');if(m)m.hidden=true;
    var s=document.getElementById('tasbihSheet');if(s)s.hidden=false;
  }
  document.addEventListener('click',function(e){
    var t=e.target;
    if(!t||!t.closest)return;
    var b=t.closest('[data-more="tasbih"]');
    if(!b)return;
    e.preventDefault();
    e.stopPropagation();
    open();
  },true);
})();
