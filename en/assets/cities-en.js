/* English pages: /cities.js holds both the Arabic and the English name of every city.
   Rewrite any text that still shows the Arabic name, whole or as a prefix. */
(function () {
  'use strict';
  if (document.documentElement.lang !== 'en') return;
  var EXTRA = {
    'الحالي': 'Current', 'الوقت الحالي': 'Current time', 'الهيئة المصرية العامة للمساحة': 'Egyptian Survey Authority',
    'خط العرض': 'Latitude', 'خط الطول': 'Longitude', 'المنطقة الزمنية': 'Time zone', 'المدينة': 'City'
  };
  function run() {
    var M = {}, C = window.CITIES || [];
    for (var i = 0; i < C.length; i++) if (C[i] && C[i][0] && C[i][1]) M[C[i][0]] = C[i][1];
    var names = Object.keys(M).sort(function (a, b) { return b.length - a.length; });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n, batch = [];
    while ((n = w.nextNode())) if (/[\u0600-\u06FF]/.test(n.nodeValue)) batch.push(n);
    for (var b = 0; b < batch.length; b++) {
      var node = batch[b], t = node.nodeValue, tt = t.trim(), done = false;
      if (node.parentNode && node.parentNode.closest && node.parentNode.closest('.ar,[data-keep-ar],[dir="rtl"]')) continue;
      if (EXTRA[tt]) { node.nodeValue = t.replace(tt, EXTRA[tt]); continue; }
      if (M[tt]) { node.nodeValue = t.replace(tt, M[tt]); continue; }
      for (var k = 0; k < names.length && !done; k++) {
        var ar = names[k];
        if (tt.indexOf(ar) === 0) { node.nodeValue = t.replace(ar, M[ar]); done = true; }
      }
    }
  }
  function go() { run(); setTimeout(run, 600); setTimeout(run, 1800); setTimeout(run, 3500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
