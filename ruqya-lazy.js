/* بيانات الرقية (js/ruqya-data.js ≈ ٣٠٠ ك.ب) ما بتتحمّلش مع الصفحة الرئيسية.
   بتتحمّل أول ما قسم الرقية يتفتح، ومعاها بديل آمن: لو التحميل فشل
   القسم بيفتح عادي وبيقدر الزائر يعيد المحاولة. */
(function () {
  'use strict';
  var SRC = '/js/ruqya-data.js?v=1';
  var state = 0; /* 0 = لسه، 1 = بيتحمّل، 2 = جاهز، 3 = فشل */
  var waiting = [];

  function flush(ok) {
    var list = waiting;
    waiting = [];
    for (var i = 0; i < list.length; i++) {
      try { list[i](ok); } catch (e) {}
    }
  }

  function rerender() {
    try {
      if (typeof window.loadRuqya === 'function') { window.loadRuqya(); return; }
      if (typeof window.show === 'function') { window.show('ruqya'); }
    } catch (e) {}
  }

  function ensure(cb) {
    if (window.RQY) { if (cb) { cb(true); } return; }
    if (cb) { waiting.push(cb); }
    if (state === 1) { return; }
    if (state === 2) { flush(true); return; }
    state = 1;
    var s = document.createElement('script');
    s.src = SRC;
    s.async = true;
    var settled = 0;
    function finish(ok) {
      if (settled) { return; }
      settled = 1;
      state = ok ? 2 : 3;
      if (!ok) { state = 0; }
      flush(ok);
    }
    s.onload = function () { finish(!!window.RQY); };
    s.onerror = function () { finish(false); };
    (document.head || document.documentElement).appendChild(s);
    setTimeout(function () { if (!settled) { finish(!!window.RQY); } }, 25000);
  }

  /* أي فتح لقسم الرقية بيمشي زي ما هو، وبعدين نحمّل البيانات ونعيد الرسم */
  var orig = window.show;
  if (typeof orig === 'function' && !window.__ruqyaLazy) {
    window.__ruqyaLazy = 1;
    window.show = function (id) {
      if (id === 'ruqya' && !window.RQY) {
        var out = orig.apply(this, arguments);
        ensure(function (ok) { if (ok) { rerender(); } });
        return out;
      }
      return orig.apply(this, arguments);
    };
  }

  function initial() {
    if ((location.hash || '').indexOf('ruqya') >= 0) {
      ensure(function (ok) { if (ok) { rerender(); } });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initial);
  } else {
    initial();
  }
})();
