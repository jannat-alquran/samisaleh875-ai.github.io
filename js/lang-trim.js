/* يخلي قائمة اللغات المعلنة ar + en بس — قاعدة: اللغة الناقصة تتشال */
(function () {
  var KEEP = { ar: 1, en: 1 };
  function trim() {
    document.querySelectorAll('.sami-langmenu a, .sami-langmenu button, .sami-langmenu li').forEach(function (el) {
      var v = (el.getAttribute('data-lang') || el.getAttribute('hreflang') || el.getAttribute('lang') || '').slice(0, 2).toLowerCase();
      if (!v) { var h = el.getAttribute('href') || ''; var m = h.match(/[?&](?:lang|lg|hl)=([a-z]{2})/); if (m) v = m[1]; }
      if (!v) { var t = (el.textContent || '').trim(); if (/^(العربية|Arabic|عربي)$/.test(t)) v = 'ar'; else if (/^(English|الإنجليزية|إنجليزي)$/.test(t)) v = 'en'; }
      if (v && !KEEP[v]) el.remove();
    });
    var sel = document.getElementById('lang');
    if (sel) Array.prototype.slice.call(sel.options).forEach(function (o) { if (!KEEP[o.value]) o.remove(); });
  }
  trim();
  [400, 1200, 2500].forEach(function (t) { setTimeout(trim, t); });
  try {
    new MutationObserver(function () { trim(); }).observe(document.body, { childList: true, subtree: true });
  } catch (e) {}
})();
