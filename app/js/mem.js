/* خريطة المحفوظ + سجل الأخطاء: تقرأ مما سُجِّل في شاشة التحفيظ والاختبار،
   وكل شيء على الجهاز فقط. */
(function () {
  'use strict';
  var gridEl, statEl, rangesEl, errEl;
  var KEY_MEM = 'qapp2.mem', KEY_ERR = 'qapp2.err', WEEK = 7 * 86400000;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function SURAS() { return window.QSURAS || []; }
  function gidx(s, a) { return SURAS()[s - 1].start + (a - 1); }
  function mem() { try { return JSON.parse(localStorage.getItem(KEY_MEM) || '[]'); } catch (e) { return []; } }
  function errs() { try { return JSON.parse(localStorage.getItem(KEY_ERR) || '[]'); } catch (e) { return []; } }

  function pageStart(p) {
    var P = window.QPAGES || [];
    if (!P.length || !P[p - 1]) return null;
    return gidx(P[p - 1].s, P[p - 1].a);
  }
  function statusOf(g) {
    if (g == null) return 'new';
    var best = null;
    mem().forEach(function (r) {
      var a = gidx(r.s, r.f), b = gidx(r.s, r.t);
      if (g >= a && g <= b) { if (!best || (r.at || 0) > (best.at || 0)) best = r; }
    });
    if (!best) return 'new';
    return (Date.now() - (best.at || 0) > WEEK) ? 'due' : 'fresh';
  }

  function render() {
    if (!gridEl) return;
    var P = window.QPAGES || [];
    if (!P.length) { setTimeout(render, 500); return; }
    var counts = { new: 0, due: 0, fresh: 0 }, html = '';
    for (var p = 1; p <= 604; p++) {
      var st = statusOf(pageStart(p));
      counts[st]++;
      html += '<button class="mpg ' + st + '" data-p="' + p + '" title="' + L(L('صفحة ','Page ') + arn(p), 'Page ' + p) + '">' + arn(p) + '</button>';
    }
    gridEl.innerHTML = html;
    statEl.innerHTML = '<span class="lg fresh"></span> ' + L(L('محفوظ ','Memorised ') + arn(counts.fresh), 'Fresh ' + counts.fresh) +
      ' · <span class="lg due"></span> ' + L('بحاجة إلى مراجعة ' + arn(counts.due), 'Due ' + counts.due) +
      ' · <span class="lg new"></span> ' + L(L('جديد ','New ') + arn(counts.new), 'New ' + counts.new);
    gridEl.querySelectorAll('.mpg').forEach(function (b) {
      b.addEventListener('click', function () {
        var pg = +b.getAttribute('data-p');
        document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
        if (window.qGoPage) window.qGoPage(pg);
      });
    });

    var R = mem().slice().sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    rangesEl.innerHTML = R.length ? R.map(function (r, i) {
      var days = Math.floor((Date.now() - (r.at || 0)) / 86400000);
      var label = SURAS()[r.s - 1] ? SURAS()[r.s - 1].name : ('سورة ' + r.s);
      return '<button class="memrow" data-i="' + i + '"><b>' + label + ' · ' + L('من ' + arn(r.f) + L(' إلى ',' to ') + arn(r.t), r.f + '–' + r.t) + '</b>' +
        '<i>' + L(days === 0 ? L('اليوم','Today') : (L('قبل ','before ') + arn(days) + L(' يوم',' days')), days + 'd ago') + '</i></button>';
    }).join('') : '<p class="hznone">' + L('لم يُسجَّل أي مدى محفوظ بعد.', 'No memorized range saved yet.') + '</p>';
    rangesEl.querySelectorAll('.memrow').forEach(function (b) {
      b.addEventListener('click', function () {
        var r = R[+b.getAttribute('data-i')];
        document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
        if (window.qGoAyah) window.qGoAyah(r.s, r.f);
      });
    });

    var E = errs().slice().sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    errEl.innerHTML = E.length ? E.slice(0, 40).map(function (e, i) {
      var label = SURAS()[e.s - 1] ? SURAS()[e.s - 1].name : ('سورة ' + e.s);
      return '<button class="memrow err" data-i="' + i + '"><b>' + label + ' · ' + L(L('آية ','Verse ') + arn(e.a), 'Ayah ' + e.a) + '</b>' +
        '<i>' + L('أخطأت ' + arn(e.n || 1) + ' مرة', (e.n || 1) + '× wrong') + '</i></button>';
    }).join('') : '<p class="hznone">' + L('لا توجد أخطاء مسجَّلة — لم تختبر نفسك بعد.', 'No mistakes logged yet.') + '</p>';
    errEl.querySelectorAll('.memrow').forEach(function (b) {
      b.addEventListener('click', function () {
        var e = E[+b.getAttribute('data-i')];
        document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
        if (window.qGoAyah) window.qGoAyah(e.s, e.a);
      });
    });
  }

  function init() {
    gridEl = document.getElementById('memGrid');
    if (!gridEl) return;
    statEl = document.getElementById('memStat');
    rangesEl = document.getElementById('memRanges');
    errEl = document.getElementById('memErrs');
    render();
    document.addEventListener('qi18n', render);
  }
  window.QMEM = { refresh: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
