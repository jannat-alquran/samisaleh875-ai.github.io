/* لو التحميل وقف، يظهر لينك «المحاولة تاني» مكان رسالة الانتظار */
(function(){
  var PAT=/جارٍ التحميل|جارٍ تحميل|جاري التحميل/;
  function scan(){
    var els=document.querySelectorAll("div,p,span,section");
    for(var i=0;i<els.length;i++){
      var e=els[i];
      if(e.dataset&&e.dataset.rh)continue;
      if(e.children.length>2)continue;
      var t=(e.textContent||"").trim();
      if(t.length>40)continue;
      if(PAT.test(t)&&!e.querySelector("a[data-rh]")){
        e.dataset.rh="1";
        var a=document.createElement("a");
        a.setAttribute("data-rh","1");
        a.href="#";
        a.textContent="لو متحمّلش، اضغط هنا للمحاولة تاني";
        a.style.cssText="display:inline-block;margin:6px 0;font-size:16px;font-weight:700;color:#0e7490;text-decoration:underline";
        a.onclick=function(ev){ev.preventDefault();location.reload()};
        e.appendChild(document.createElement("br"));
        e.appendChild(a);
      }
    }
  }
  setTimeout(scan,7000);
  setInterval(scan,5000);
})();
