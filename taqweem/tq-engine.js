/* ============================================================================
   محرك التقويم — جَنَّة القُرءان · قسم التقويم الإسلامي
   ----------------------------------------------------------------------------
   كل الحساب هنا محلي في المتصفح، بلا أي طلب شبكة: يعمل دون اتصال،
   ويعطي نفس النتيجة على كل الأجهزة.

   طريقتان:
   ١) أم القرى  — من جدول الأشهر المخزَّن في data/uq.js (١٤٢٠–١٤٦٠ هـ).
      داخل نطاق الجدول: التاريخ «محسوب على جدول أم القرى».
      خارجه: يرجع تلقائيًا إلى الحساب الجدولي ويُعلَم بذلك في الواجهة.
   ٢) جدولي (حسابي) — التقويم الإسلامي الحسابي المعروف بالخوارزمية الكويتية
      (التي تستخدمها كثير من المكتبات)، مبنية على دورة ٣٠ سنة.

   التنبيه الحاكم: كل ما يخرج من هنا حسابٌ وتقدير، لا إعلانًا رسميًا عن ثبوت
   الهلال. الإعلان الرسمي يُسجَّل في data/announcements.js ويُعرض بجانب
   المحسوب، ولا يُستبدل به بلا مصدر.
   ========================================================================== */
(function () {
  'use strict';

  var AR_D = '٠١٢٣٤٥٦٧٨٩';
  var H_MONTHS = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
    'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  var G_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var WDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var DAY_MS = 86400000;

  /* ---------- جدول أم القرى ---------- */
  var UQ = window.TQ_UQ || null;
  var cum = [], lens = [], N = 0, startDay = 0;
  if (UQ) {
    var i;
    cum.push(0);
    for (i = 0; i < UQ.bits.length; i++) {
      lens.push(UQ.bits.charAt(i) === '1' ? 30 : 29);
      cum.push(cum[i] + lens[i]);
    }
    N = lens.length;
    var sp = UQ.start.split('-');
    startDay = Math.floor(Date.UTC(+sp[0], +sp[1] - 1, +sp[2]) / DAY_MS);
  }

  /* ---------- أدوات اليوم المدني ---------- */
  function civilDay(y, m, d) { return Math.floor(Date.UTC(y, m - 1, d) / DAY_MS); }
  function fromCivilDay(n) {
    var t = new Date(n * DAY_MS);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }
  /* ١٩٧٠-٠١-٠١ كان يوم خميس (٤)، فنضيف ٤ ثم نقسم على ٧ */
  function weekdayOf(n) { return ((n % 7) + 4 + 7) % 7; }

  /* ---------- التقويم الجدولي (حسابي) ---------- */
  function islToJD(y, m, d) {
    return d + Math.ceil(29.5 * (m - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + 1948439.5 - 1;
  }
  function jdToIsl(jd) {
    jd = Math.floor(jd) + 0.5;
    var y = Math.floor((30 * (jd - 1948439.5) + 10646) / 10631);
    var m = Math.min(12, Math.ceil((jd - (29 + islToJD(y, 1, 1))) / 29.5) + 1);
    var d = jd - islToJD(y, m, 1) + 1;
    return { y: y, m: m, d: Math.round(d) };
  }
  function tabularFromDay(n) { return jdToIsl(n + 2440587.5); }
  function tabularToDay(y, m, d) { return Math.round(islToJD(y, m, d) - 2440587.5); }

  /* ---------- أم القرى: تحويل ---------- */
  function inRange(n) { return !!UQ && n >= startDay && n < startDay + cum[N]; }

  function uqFromDay(n) {
    if (!inRange(n)) return null;
    var diff = n - startDay, lo = 0, hi = N - 1, mid;
    while (lo < hi) {
      mid = (lo + hi + 1) >> 1;
      if (cum[mid] <= diff) lo = mid; else hi = mid - 1;
    }
    return { y: UQ.from + Math.floor(lo / 12), m: (lo % 12) + 1, d: diff - cum[lo] + 1 };
  }
  function uqToDay(y, m, d) {
    if (!UQ || y < UQ.from || y > UQ.to) return null;
    var k = (y - UQ.from) * 12 + (m - 1);
    if (k < 0 || k >= N) return null;
    if (d < 1 || d > lens[k]) return null;
    return startDay + cum[k] + (d - 1);
  }

  /* ---------- الواجهة العامة ---------- */
  function g2h(gy, gm, gd, method) {
    var n = civilDay(gy, gm, gd), h;
    if (method !== 'tabular') {
      h = uqFromDay(n);
      if (h) return { y: h.y, m: h.m, d: h.d, exact: true, method: 'umalqura', n: n };
    }
    h = tabularFromDay(n);
    return { y: h.y, m: h.m, d: h.d, exact: false, method: 'tabular', n: n };
  }
  function h2g(hy, hm, hd, method) {
    var n = (method === 'tabular') ? null : uqToDay(hy, hm, hd), g;
    if (n !== null) { g = fromCivilDay(n); return { y: g.y, m: g.m, d: g.d, exact: true, method: 'umalqura', n: n }; }
    n = tabularToDay(hy, hm, hd);
    g = fromCivilDay(n);
    return { y: g.y, m: g.m, d: g.d, exact: false, method: 'tabular', n: n };
  }
  function hMonthLen(hy, hm, method) {
    if (method !== 'tabular' && UQ && hy >= UQ.from && hy <= UQ.to) {
      return lens[(hy - UQ.from) * 12 + (hm - 1)];
    }
    var a = tabularToDay(hy, hm, 1), b = (hm === 12) ? tabularToDay(hy + 1, 1, 1) : tabularToDay(hy, hm + 1, 1);
    return b - a;
  }
  function hMonthFirstDay(hy, hm, method) {
    var n = (method === 'tabular') ? null : uqToDay(hy, hm, 1);
    if (n !== null) return n;
    return tabularToDay(hy, hm, 1);
  }
  function tableRange() { return UQ ? { from: UQ.from, to: UQ.to } : null; }

  /* ---------- التاريخ اليوم في منطقة زمنية محددة ---------- */
  function todayIn(tz) {
    var now = new Date();
    var fb = { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
    if (!tz) return { y: fb.y, m: fb.m, d: fb.d, wd: now.getDay(), n: civilDay(fb.y, fb.m, fb.d) };
    try {
      var f = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
      var p = {}, i;
      f.formatToParts(now).forEach(function (x) { p[x.type] = x.value; });
      var y = +p.year, m = +p.month, d = +p.day;
      if (!y || !m || !d) throw 0;
      var n = civilDay(y, m, d);
      return { y: y, m: m, d: d, wd: weekdayOf(n), n: n };
    } catch (e) {
      return { y: fb.y, m: fb.m, d: fb.d, wd: now.getDay(), n: civilDay(fb.y, fb.m, fb.d) };
    }
  }

  /* ---------- صياغة ---------- */
  function arNum(v) { return String(v).replace(/[0-9]/g, function (c) { return AR_D.charAt(+c); }); }
  var DIG = 'ar';
  function setDigits(d) { DIG = (d === 'latn') ? 'latn' : 'ar'; }
  function num(v, digits) { var d = (digits === undefined || digits === null) ? DIG : digits; return d === 'latn' ? String(v) : arNum(v); }
  function hName(m) { return H_MONTHS[m - 1] || ''; }
  function gName(m) { return G_MONTHS[m - 1] || ''; }
  function wName(wd) { return WDAYS[((wd % 7) + 7) % 7]; }
  function fmtH(h, digits) { return num(h.d, digits) + ' ' + hName(h.m) + ' ' + num(h.y, digits) + ' هـ'; }
  function fmtG(g, digits) { return num(g.d, digits) + ' ' + gName(g.m) + ' ' + num(g.y, digits) + ' م'; }
  function isoG(g) { return g.y + '-' + (g.m < 10 ? '0' : '') + g.m + '-' + (g.d < 10 ? '0' : '') + g.d; }

  /* ---------- المناسبات ---------- */
  var EV = window.TQ_EVENTS || [];
  function eventOnDay(ev, h, wd) {
    var r = ev.rule || {};
    if (r.t === 'h') return (h.m === r.m && h.d === r.d);
    if (r.t === 'hr') return (h.m === r.m && h.d >= r.from && h.d <= r.to);
    if (r.t === 'white') return (h.d === 13 || h.d === 14 || h.d === 15);
    if (r.t === 'wd') return r.days.indexOf(wd) !== -1;
    return false;
  }
  function eventsOn(h, wd) {
    var out = [], i;
    for (i = 0; i < EV.length; i++) if (eventOnDay(EV[i], h, wd)) out.push(EV[i]);
    return out;
  }
  function eventsForMonth(hy, hm, method) {
    var len = hMonthLen(hy, hm, method), out = [], d, g, wd;
    for (d = 1; d <= len; d++) {
      g = h2g(hy, hm, d, method);
      wd = weekdayOf(g.n);
      out.push({ d: d, g: g, wd: wd, events: eventsOn({ y: hy, m: hm, d: d }, wd) });
    }
    return out;
  }
  function seasonEvents(m) {
    var out = [], i;
    for (i = 0; i < EV.length; i++) if (EV[i].rule && EV[i].rule.t === 'season' && EV[i].rule.m === m) out.push(EV[i]);
    return out;
  }
  function upcoming(fromDayNum, days, method) {
    var out = [], k, h, wd, evs, g, i;
    for (k = 0; k < days; k++) {
      g = fromCivilDay(fromDayNum + k);
      h = g2h(g.y, g.m, g.d, method);
      wd = weekdayOf(fromDayNum + k);
      evs = eventsOn(h, wd);
      for (i = 0; i < evs.length; i++) out.push({ ev: evs[i], h: h, g: g, wd: wd, n: fromDayNum + k });
    }
    return out;
  }
  function eventById(id) {
    for (var i = 0; i < EV.length; i++) if (EV[i].id === id) return EV[i];
    return null;
  }
  function eventDateInYear(ev, hy, method) {
    var r = ev.rule || {};
    if (r.t === 'h' || r.t === 'hr') {
      var d = (r.t === 'h') ? r.d : r.from;
      if (d > hMonthLen(hy, r.m, method)) return null;
      return { h: { y: hy, m: r.m, d: d }, g: h2g(hy, r.m, d, method) };
    }
    return null;
  }

  var ANN = window.TQ_ANNOUNCEMENTS || [];
  function announcementFor(hy, hm, country) {
    for (var i = 0; i < ANN.length; i++) {
      var a = ANN[i];
      if (a && a.month && a.month.y === hy && a.month.m === hm && (!country || !a.country || a.country === country)) return a;
    }
    return null;
  }

  window.TQ = {
    g2h: g2h, h2g: h2g, hMonthLen: hMonthLen, hMonthFirstDay: hMonthFirstDay,
    civilDay: civilDay, fromCivilDay: fromCivilDay, weekdayOf: weekdayOf,
    todayIn: todayIn, tableRange: tableRange,
    arNum: arNum, num: num, setDigits: setDigits, hName: hName, gName: gName, wName: wName,
    fmtH: fmtH, fmtG: fmtG, isoG: isoG,
    eventsOn: eventsOn, eventsForMonth: eventsForMonth, seasonEvents: seasonEvents,
    upcoming: upcoming, eventById: eventById, eventDateInYear: eventDateInYear,
    announcementFor: announcementFor,
    allEvents: function () { return EV.slice(); },
    monthGuide: window.TQ_MONTH_GUIDE || {}
  };
})();
