/* فحص نسخة الموقع عند التحميل — ٢٥ ديسمبر ٢٠٢٦
   GitHub Pages بيبعت cache-control: max-age=600 على HTML نفسه، فالمتصفح بيعرض نسخة قديمة ١٠ دقايق.
   السكربت بياخد مساره من مكانه هو (currentScript) فيشتغل في أي موقع من غير تعديل،
   ويقارن بصمة الصفحة بملف build.json المجاور (no-store) ويعمل reload مرة واحدة لو فيه أحدث. */
(function () {
  'use strict';
  var s = document.currentScript;
  var m = document.querySelector('meta[name="build"]');
  var cur = m && m.getAttribute('content');
  if (!cur || !s || !s.src) return;
  var url = s.src.replace(/fresh-check\.js(\?.*)?$/, 'build.json') + '?t=' + Date.now();
  fetch(url, { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !j.build || j.build === cur) return;
      var k = 'fresh.reloaded.' + j.build;
      try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
      location.reload();
    })
    .catch(function () {});
})();

/* تعطيل تسجيل service worker القديم — مرة واحدة في ملف واحد بدل حقن سكربت في كل صفحة.
   تطبيق القرآن (/app/) وحده له أوفلاين حقيقي (sw.js بيكاش فعلاً).
   /shuyukh/ مستثنى كمان، لكن مش لأنه أوفلاين: sw.js بتاعه بيلغي نفسه ومفيش عنده fetch handler.
   الاستثناء محفوظ للمرحلة الجاية، ومش دليل على أوفلاين شغال. */
(function () {
  try {
    var p = location.pathname;
    if (/^\/(app|shuyukh)(\/|$)/.test(p)) return;
    var d = Object.getOwnPropertyDescriptor(Navigator.prototype, 'serviceWorker');
    if (d && d.get) {
      /* بدل ما نرجّع undefined (اللي كان بيكسر أي صفحة بتعمل if(navigator.serviceWorker){...register...}),
         نرجّع ستَب آمن: register بيرجّع وعد ما بيخلصش، فمفيش تسجيل ومفيش خطأ في الكونسول. */
      var never = function () { return new Promise(function () {}); };
      var stub = {
        register: never,
        getRegistration: function () { return Promise.resolve(undefined); },
        getRegistrations: function () { return Promise.resolve([]); },
        addEventListener: function () {},
        removeEventListener: function () {},
        dispatchEvent: function () { return true; },
        controller: null,
        ready: new Promise(function () {})
      };
      Object.defineProperty(Navigator.prototype, 'serviceWorker', {
        configurable: true, enumerable: d.enumerable, get: function () { return stub; }
      });
    }
  } catch (e) {}
})();
/* مبدّل اللغة: تحميل سكربت واحد على كل صفحة (٢٨ ديسمبر ٢٠٢٦) */
(function () {
  try {
    var me = document.currentScript || document.querySelector('script[src*="fresh-check.js"]');
    if (!me || !me.src) return;
    if (window.__jnLangSwitch) return;
    var root = me.src.replace(/fresh-check\.js(\?.*)?$/, '');
    var el = document.createElement('script');
    el.src = root + 'js/lang-switch.js?v=20261229a';
    el.defer = true;
    (document.head || document.documentElement).appendChild(el);
  } catch (e) {}
})();
