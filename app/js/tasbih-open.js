/* v1: توصيل أزرار «المسبحة» بشيت المسبحة — الأزرار كانت موجودة والشيت مش موصول بأي حاجة */
(function(){
  function open(){
    var m=document.getElementById('moreSheet');if(m)m.hidden=true;
    var s=document.getElementById('tasbihSheet');if(s){s.hidden=false}
  }
  function go(){
    var bs=document.querySelectorAll('[data-more="tasbih"]');
    for(var i=0;i<bs.length;i++){(function(b){if(b.__tw)return;b.__tw=1;b.addEventListener('click',open)})(bs[i])}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  setTimeout(go,1200);
})();
