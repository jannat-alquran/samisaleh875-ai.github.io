/* v1 (20261219pray1): إعدادات المواقيت الدقيقة — تذكّر الموقع والمدينة، مذهب العصر، قاعدة خطوط العرض، واسم المدينة صريح فوق المواقيت */
(function(){
  function el(i){return document.getElementById(i)}
  function hav(lat,lng,c){
    var R=Math.PI/180,dLat=(c[2]-lat)*R,dLon=(c[3]-lng)*R;
    var a=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(lat*R)*Math.cos(c[2]*R)*Math.sin(dLon/2)*Math.sin(dLon/2);
    return 2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))*6371;
  }
  /* أقرب مدينة من قائمة المدن المحلية (cities.js) لموقع الزائر */
  window.cityNear=function(lat,lng){
    var L=window.CITIES||[],best=null,bd=1e9;
    for(var i=0;i<L.length;i++){var d=hav(lat,lng,L[i]);if(d<bd){bd=d;best=L[i]}}
    if(!best)return null;
    return bd<=70?best[0]:(best[0]+" (أقرب مدينة)");
  };
  /* تُستخرج المدينة من المنطقة الزمنية للجهاز عند عدم وجود موقع محفوظ أو إذن لتحديد الموقع */
  var TZ={
    'Africa/Cairo':['القاهرة','Cairo',30.0444,31.2357,'EG'],
    'Africa/Alexandria':['الإسكندرية','Alexandria',31.2001,29.9187,'EG'],
    'Asia/Riyadh':['الرياض','Riyadh',24.7136,46.6753,'SA'],
    'Asia/Mecca':['مكة','Makkah',21.4225,39.8262,'SA'],
    'Asia/Dubai':['دبي','Dubai',25.2048,55.2708,'AE'],
    'Asia/Kuwait':['الكويت','Kuwait City',29.3759,47.9774,'KW'],
    'Asia/Qatar':['الدوحة','Doha',25.2854,51.531,'QA'],
    'Asia/Amman':['عمّان','Amman',31.9454,35.9284,'JO'],
    'Asia/Jerusalem':['القدس','Jerusalem',31.7683,35.2137,'PS'],
    'Asia/Gaza':['غزة','Gaza',31.5017,34.4668,'PS'],
    'Asia/Baghdad':['بغداد','Baghdad',33.3152,44.3661,'IQ'],
    'Asia/Beirut':['بيروت','Beirut',33.8938,35.5018,'LB'],
    'Asia/Damascus':['دمشق','Damascus',33.5138,36.2765,'SY'],
    'Africa/Khartoum':['الخرطوم','Khartoum',15.5007,32.5599,'SD'],
    'Africa/Tunis':['تونس','Tunis',36.8065,10.1815,'TN'],
    'Africa/Algiers':['الجزائر','Algiers',36.7538,3.0588,'DZ'],
    'Africa/Casablanca':['الرباط','Rabat',34.0209,-6.8416,'MA'],
    'Africa/Tripoli':['طرابلس','Tripoli',32.8872,13.1913,'LY'],
    'Europe/Istanbul':['إسطنبول','Istanbul',41.0082,28.9784,'TR'],
    'Europe/London':['لندن','London',51.5074,-0.1278,'GB'],
    'Europe/Paris':['باريس','Paris',48.8566,2.3522,'FR'],
    'Europe/Berlin':['برلين','Berlin',52.52,13.405,'DE'],
    'America/New_York':['نيويورك','New York',40.7128,-74.006,'US'],
    'America/Chicago':['شيكاغو','Chicago',41.8781,-87.6298,'US'],
    'America/Los_Angeles':['لوس أنجلوس','Los Angeles',34.0522,-118.2437,'US']
  };
  window.cityByTZ=function(tz){
    var c=TZ[tz];if(!c)return null;
    return {ar:c[0],en:c[1],lat:c[2],lon:c[3],cc:c[4]};
  };
  /* جلب المواقيت وإظهارها وحفظ الاختيار (بما فيه الموقع نفسه) */
  window.prayFrom=function(lat,lng,city,method,store){
    var pm=el("pm"),ps=el("psch"),pl=el("plat");
    if(store){if(el("pc"))el("pc").value=store.c||"";if(el("pk"))el("pk").value=store.k||""}
    if(el("pmsg"))el("pmsg").textContent="جارٍ التحميل...";
    Promise.resolve(praySafe(lat,lng,method||undefined)).then(function(d){
      d.meta=d.meta||{};d.meta.latitude=lat;d.meta.longitude=lng;d._city=city||"";
      var c=(store?store.c:(el("pc")?el("pc").value:"")),k=(store?store.k:(el("pk")?el("pk").value:""));
      window._prayLast={lat:lat,lng:lng,city:city||"",c:c,k:k};
      try{localStorage.setItem("pl",JSON.stringify({c:c,k:k,m:(method===undefined||method===null)?(pm?pm.value:""):method,s:ps?ps.value:"0",l:pl?pl.value:"",lat:lat,lng:lng,city:city||""}))}catch(e){}
      renderP(d);
    }).catch(function(){
      if(el("pmsg"))el("pmsg").textContent="تعذّر تحميل مواقيت الصلاة حاليًا. يُرجى الضغط على «عرض المواقيت» مرة أخرى بعد قليل.";
    });
  };
  /* تغيير أي إعداد = إعادة الحساب على نفس المكان فورًا */
  function reRun(){
    var L=window._prayLast;if(!L||!window.prayFrom)return;
    var m=el("pm")?el("pm").value:"";
    window.prayFrom(L.lat,L.lng,L.city||"",m,{c:L.c||"",k:L.k||""});
  }
  ["pm","psch","plat"].forEach(function(id){var x=el(id);if(x)x.addEventListener("change",reRun)});

  /* اسم المدينة يفضل فوق المواقيت حتى لو الصفحة بتنقل شبكة المواقيت لأعلى الكارت */
  function pinCity(){var t=el("ptimes"),c=el("pcity");if(t&&c&&t.parentNode&&c.parentNode&&c.nextElementSibling!==t){t.parentNode.insertBefore(c,t)}}
  window._pinCity=pinCity;
  var _rp=window.renderP;
  if(typeof _rp==="function"){window.renderP=function(a){_rp(a);pinCity()}}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",pinCity);else pinCity();
  setTimeout(pinCity,600);setTimeout(pinCity,1800);
})();
