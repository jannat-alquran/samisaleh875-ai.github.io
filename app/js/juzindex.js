/* فهرس الأجزاء والأحزاب والأرباع — تنقّل سريع بالمصحف */
(function () {
  'use strict';
  var sheet, body, mode = 'juz';
  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function SUR() { return window.QSURAS || []; }
  function PAGES() { return window.QPAGES || []; }
  function gidx(s, a) { return SUR()[s - 1].start + (a - 1); }
  function pageOfG(g) {
    var P = PAGES(), out = 1;
    for (var i = 0; i < P.length; i++) { if (gidx(P[i].s, P[i].a) <= g) out = i + 1; else break; }
    return out;
  }
  function items() {
    var J = window.QJZ || {}; if (!J.juz) return [];
    if (mode === 'juz') return J.juz.map(function (p, i) { return { n: i + 1, s: p[0], a: p[1], label: L('الجزء ','Juz ') + (i + 1) }; });
    if (mode === 'hizb') {
      var out = [];
      for (var h = 0; h < 60; h++) { var p = J.quarter[h * 4]; if (!p) break; out.push({ n: h + 1, s: p[0], a: p[1], label: L('الحزب ','Hizb ') + (h + 1) }); }
      return out;
    }
    return J.quarter.map(function (p, i) { return { n: i + 1, s: p[0], a: p[1], label: L('الربع ','Quarter ') + (i + 1) }; });
  }
  function render() {
    if (!body) return;
    var list = items();
    body.innerHTML =
      '<div class="seg jzseg">' +
        '<button data-m="juz" class="' + (mode === 'juz' ? 'on' : '') + '">' + L('أجزاء', 'Juz') + '</button>' +
        '<button data-m="hizb" class="' + (mode === 'hizb' ? 'on' : '') + '">' + L('أحزاب', 'Hizb') + '</button>' +
        '<button data-m="quarter" class="' + (mode === 'quarter' ? 'on' : '') + '">' + L('أرباع', 'Quarters') + '</button>' +
      '</div>' +
      '<div class="jzgrid">' + list.map(function (it, i) {
        return '<button type="button" class="jzcell" data-i="' + i + '"><b>' + ar(it.n) + '</b><i>' +
          (SUR()[it.s - 1] ? SUR()[it.s - 1].name : '') + ' · ' + L('الآية ', 'Ayah ') + ar(it.a) + '</i></button>';
      }).join('') + '</div>' +
      '<p class="note">' + L('اضغط على الجزء أو الحزب للانتقال إلى أوله في المصحف. الحدود من بيانات تنزيل (CC-BY).',
        'Tap a section to jump to its first page. Boundaries from Tanzil data (CC-BY).') + '</p>';
    body.querySelectorAll('.jzseg button').forEach(function (b) {
      b.addEventListener('click', function () { mode = b.getAttribute('data-m'); render(); });
    });
    body.querySelectorAll('.jzcell').forEach(function (b) {
      b.addEventListener('click', function () {
        var it = list[+b.getAttribute('data-i')];
        var p = pageOfG(gidx(it.s, it.a));
        if (window.QAPP) { QAPP.closeAll(); QAPP.goPage(p); }
      });
    });
  }
  function open() {
    document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
    sheet.hidden = false;
    render();
  }
  function init() {
    sheet = document.getElementById('juzSheet');
    if (!sheet) return;
    body = document.getElementById('jzBody');
    var b = document.querySelector('[data-more="juz"]');
    if (b) b.addEventListener('click', open);
    document.addEventListener('qi18n', render);
  }
  window.QJUZ = { open: open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
