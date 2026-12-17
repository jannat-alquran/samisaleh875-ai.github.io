/* التقويم الهجري + المناسبات — حساب أم القرى على الجهاز.
   التواريخ حسابية، وقد تفرق يوم عن رؤية الهلال في بلدك.
   المناسبات هنا تواريخ في التقويم، لا فتاوى ولا أحكام. */
(function () {
  'use strict';
  var MONTHS = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
    'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  var WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var WDS = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  var OCC = [
    { m: 1, d: 1, t: 'رأس السنة الهجرية' },
    { m: 1, d: 9, t: 'يوم تاسوعاء' },
    { m: 1, d: 10, t: 'يوم عاشوراء' },
    { m: 3, d: 12, t: 'المولد النبوي' },
    { m: 7, d: 27, t: 'الإسراء والمعراج' },
    { m: 8, d: 15, t: 'ليلة النصف من شعبان' },
    { m: 9, d: 1, t: 'أول رمضان' },
    { m: 9, d: 27, t: 'ليلة القدر (يُرجّى)' },
    { m: 10, d: 1, t: 'عيد الفطر' },
    { m: 12, d: 8, t: 'يوم التروية' },
    { m: 12, d: 9, t: 'يوم عرفة' },
    { m: 12, d: 10, t: 'عيد الأضحى' },
    { m: 12, d: 11, t: 'أيام التشريق' },
    { m: 12, d: 12, t: 'أيام التشريق' },
    { m: 12, d: 13, t: 'أيام التشريق' }
  ];
  var sheet, body, anchor, todayH;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function D(y, m, d) { var x = new Date(y, m, d, 12, 0, 0, 0); return x; }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12, 0, 0, 0); }
  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }

  function hpart(d) {
    try {
      var f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric' });
      var p = {}; f.formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      var y = parseInt(p.year, 10), m = parseInt(p.month, 10), dd = parseInt(p.day, 10);
      if (!y || !m || !dd) return null;
      return { y: y, m: m, d: dd };
    } catch (e) { return null; }
  }
  function monthFirst(h) {
    var t = new Date();
    var guess = addDays(D(t.getFullYear(), t.getMonth(), t.getDate()), -(h.d - 1));
    /* تصحيح لو الحدس طلع في شهر مرة أخرى (فروق الحساب) */
    for (var i = 0; i < 4; i++) {
      var g = hpart(guess);
      if (!g) return guess;
      if (g.m === h.m && g.y === h.y) return guess;
      guess = addDays(guess, (g.m === h.m ? (g.d > h.d ? -1 : 1) : (g.m > h.m ? -1 : 1)));
    }
    return guess;
  }
  function occOf(m, d) {
    for (var i = 0; i < OCC.length; i++) if (OCC[i].m === m && OCC[i].d === d) return OCC[i].t;
    if (d === 13 || d === 14 || d === 15) return 'الأيام البيض';
    return '';
  }
  function gregStr(d) {
    try {
      return new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) { return d.toDateString(); }
  }

  function render() {
    if (!body) return;
    if (!anchor) { todayH = hpart(new Date()) || { y: 1448, m: 7, d: 1 }; anchor = monthFirst(todayH); }
    var hy = hpart(anchor) || { y: 1448, m: 1, d: 1 };
    var today = new Date();
    var startWd = anchor.getDay();
    var cells = [];
    for (var i = 0; i < startWd; i++) cells.push(null);
    var d = anchor, guard = 0;
    while (guard++ < 40) {
      var h = hpart(d);
      if (!h || h.m !== hy.m || h.y !== hy.y) break;
      cells.push({ g: d, h: h });
      d = addDays(d, 1);
    }
    var dayCount = cells.filter(Boolean).length;
    var rows = '';
    for (var r = 0; r < cells.length; r += 7) {
      var week = cells.slice(r, r + 7);
      while (week.length < 7) week.push(null);
      rows += '<div class="hcw">' + week.map(function (c) {
        if (!c) return '<span class="hcd off"></span>';
        var isT = todayH && c.h.y === todayH.y && c.h.m === todayH.m && c.h.d === todayH.d && sameDay(c.g, today);
        var oc = occOf(c.h.m, c.h.d);
        return '<button type="button" class="hcd' + (isT ? ' today' : '') + (oc ? ' occ' : '') + '" data-g="' + c.g.toISOString() + '" aria-label="' + L('اليوم ', 'Day ') + ar(c.h.d) + '">' +
          '<b>' + ar(c.h.d) + '</b>' + (oc ? '<i></i>' : '') + '</button>';
      }).join('') + '</div>';
    }
    /* المناسبات القادمة */
    var up = [], dd = D(today.getFullYear(), today.getMonth(), today.getDate());
    for (var k = 0; k < 400 && up.length < 5; k++) {
      var hh = hpart(dd);
      if (hh) {
        var t = occOf(hh.m, hh.d);
        if (t && OCC.some(function (o) { return o.m === hh.m && o.d === hh.d; })) {
          up.push({ t: t, h: hh, g: dd });
        }
      }
      dd = addDays(dd, 1);
    }
    body.innerHTML =
      '<div class="hchead">' +
        '<button type="button" class="hcnav" id="hcPrev">›</button>' +
        '<div class="hctitle"><b>' + MONTHS[hy.m - 1] + ' ' + ar(hy.y) + ' هـ</b><i id="hcGreg">' +
          L('يبدأ ' + gregStr(anchor), 'Starts ' + gregStr(anchor)) + ' · ' + L(ar(dayCount) + ' يوم', dayCount + ' days') + '</i></div>' +
        '<button type="button" class="hcnav" id="hcNext">‹</button>' +
      '</div>' +
      '<div class="hcw hcwd">' + WD.map(function (w) { return '<span class="hcd hcwdn">' + WDS[WD.indexOf(w)] + '</span>'; }).join('') + '</div>' +
      rows +
      '<div class="hcday" id="hcDay">' +
        (todayH ? '<b>' + L('اليوم', 'Today') + ': ' + ar(todayH.d) + ' ' + MONTHS[todayH.m - 1] + ' ' + ar(todayH.y) + ' هـ</b>' +
          '<i>' + gregStr(today) + '</i>' : '') +
      '</div>' +
      '<button type="button" class="qbtn" id="hcToday">' + L('العودة إلى اليوم', 'Back to today') + '</button>' +
      '<div class="hcsec">' + L('المناسبات القادمة', 'Coming up') + '</div>' +
      '<div class="hcuplist">' + up.map(function (u) {
        return '<div class="hcup"><b>' + u.t + '</b><i>' + ar(u.h.d) + ' ' + MONTHS[u.h.m - 1] + ' ' + ar(u.h.y) + ' هـ · ' + gregStr(u.g) + '</i></div>';
      }).join('') + '</div>' +
      '<p class="note">' + L('التواريخ بحساب أم القرى وقد تفرق يوم عن رؤية الهلال عندك. والمناسبات هذه تواريخ في التقويم — أي عبادة أو حكم ترجع فيه لأهل العلم.',
        'Dates use the Umm al-Qura calendar and may differ by a day from local sighting. Occasions are calendar dates, not rulings.') + '</p>';

    body.querySelector('#hcPrev').addEventListener('click', function () { anchor = addDays(anchor, -1); anchor = monthFirst(hpart(anchor)); render(); });
    body.querySelector('#hcNext').addEventListener('click', function () {
      var d2 = anchor, g = 0;
      var mm = hpart(anchor);
      while (g++ < 40) { d2 = addDays(d2, 1); var h2 = hpart(d2); if (h2 && (h2.m !== mm.m || h2.y !== mm.y)) break; }
      anchor = monthFirst(hpart(d2)); render();
    });
    body.querySelector('#hcToday').addEventListener('click', function () { anchor = null; render(); });
    body.querySelectorAll('.hcd[data-g]').forEach(function (b) {
      b.addEventListener('click', function () {
        var gd = new Date(b.getAttribute('data-g'));
        var h = hpart(gd), oc = h ? occOf(h.m, h.d) : '';
        body.querySelectorAll('.hcd.sel').forEach(function (x) { x.classList.remove('sel'); });
        b.classList.add('sel');
        var out = body.querySelector('#hcDay');
        out.innerHTML = '<b>' + (h ? ar(h.d) + ' ' + MONTHS[h.m - 1] + ' ' + ar(h.y) + ' هـ' : '') + '</b>' +
          '<i>' + gregStr(gd) + '</i>' + (oc ? '<span class="hctag">' + oc + '</span>' : '');
      });
    });
  }

  function open() {
    document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
    sheet.hidden = false;
    render();
  }
  function init() {
    sheet = document.getElementById('hcalSheet');
    if (!sheet) return;
    body = document.getElementById('hcBody');
    var btn = document.querySelector('[data-more="hcal"]');
    if (btn) btn.addEventListener('click', open);
    var hh = document.getElementById('hHijri');
    if (hh) { hh.style.cursor = 'pointer'; hh.title = 'التقويم الهجري'; hh.addEventListener('click', open); }
    document.addEventListener('qi18n', render);
  }
  window.QHCAL = { open: open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
