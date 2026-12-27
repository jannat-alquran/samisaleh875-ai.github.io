/* وحدة الوقت والتاريخ والعدّاد — جَنَّة — ٢٧ ديسمبر ٢٠٢٦
   ثلاث وحدات منفصلة تمامًا: الساعة، التاريخين، عدّاد الصلاة.
   كل واحدة في try/catch وحارس خاص بها، ومفيش اعتماد على Intl للحساب
   (Intl بيستخدم بس لمعرفة فرق توقيت القاهرة، ولو فشل فيه حساب بديل بالقاعدة).
   ولا اعتماد على بلوك المواقيت: المصادر بالترتيب: #jnBake7 ← كاش ← الـAPI ← حساب شمسي محلي. */
(function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(x) { return String(x).replace(/[0-9]/g, function (d) { return AR.charAt(+d); }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  var H = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  var G = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var NM = { Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
  var ORD = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  var CITY = { ar: 'دسوق', lat: 31.13259, lng: 30.64784, method: 5, fajr: 19.5, isha: 17.5 };
  var CACHE = 'jn_prayer_cache_v1';

  function el(id) { return document.getElementById(id); }
  function txt(id, v) { var e = el(id); if (e && e.textContent !== v) e.textContent = v; }
  function html(id, v) { var e = el(id); if (e && e.innerHTML !== v) e.innerHTML = v; }
  function empty(id) { var e = el(id); return !e || !String(e.textContent || '').replace(/[\s—–-]/g, ''); }

  /* ================= توقيت القاهرة ================= */
  function lastWd(y, m, wd) { var d = new Date(Date.UTC(y, m + 1, 0)); return d.getUTCDate() - ((d.getUTCDay() - wd + 7) % 7); }
  function offArith(ms) { /* مصر: +٢، والتوقيت الصيفي من آخر جمعة في أبريل حتى آخر خميس في أكتوبر ٢٤:٠٠ */
    var y = new Date(ms).getUTCFullYear();
    var a = Date.UTC(y, 3, lastWd(y, 3, 5)) - 2 * 3600000;
    var b = Date.UTC(y, 9, lastWd(y, 9, 4) + 1) - 3 * 3600000;
    return (ms >= a && ms < b) ? 180 : 120;
  }
  function offIntl(ms) {
    try {
      var f = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
      var p = f.formatToParts(new Date(ms)), o = {}, i;
      for (i = 0; i < p.length; i++) o[p[i].type] = p[i].value;
      var t = Date.UTC(+o.year, +o.month - 1, +o.day, (+o.hour) % 24, +o.minute, +o.second);
      var d = Math.round((t - ms) / 60000);
      if (d > -840 && d < 840) return d;
    } catch (e) { }
    return null;
  }
  function offset(ms) { var v = offIntl(ms); return v === null ? offArith(ms) : v; }
  function cairo(ms) {
    var t = new Date((ms === undefined ? Date.now() : ms) + offset(ms === undefined ? Date.now() : ms) * 60000);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate(), h: t.getUTCHours(), mi: t.getUTCMinutes(), s: t.getUTCSeconds(), wd: t.getUTCDay(), day: Math.floor(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()) / 86400000) };
  }
  function dayKey(c) { return c.y + '-' + (c.m + 1) + '-' + c.d; }

  /* ================= الهجري ================= */
  function hijriTable(c) {
    var raw = window.HIJRI_TABLE || ''; if (!raw) return null;
    var rows = raw.split(';'), i, p, s, best = -1, list = [];
    for (i = 0; i < rows.length; i++) {
      p = rows[i].split(','); if (p.length < 3) continue;
      s = Date.parse(p[2] + 'T00:00:00Z'); if (isNaN(s)) continue;
      list.push({ y: +p[0], m: +p[1], t: Math.floor(s / 86400000) });
      if (Math.floor(s / 86400000) <= c.day) best = list.length - 1;
    }
    if (best < 0) return null;
    var cur = list[best], nx = list[best + 1];
    var len = nx ? nx.t - cur.t : 30;
    var day = c.day - cur.t + 1;
    if (day < 1 || day > len) return null;
    return { y: cur.y, m: cur.m, d: day };
  }
  function hijriArith(c) { /* تقويم جدولي احتياطي (كويتي) */
    var jd = Math.floor((Date.UTC(c.y, c.m, c.d) - Date.UTC(2000, 0, 1)) / 86400000) + 2451545;
    var l = jd - 1948440 + 10632, n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    var j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    var m = Math.floor((24 * l) / 709), d = l - Math.floor((709 * m) / 24), y = 30 * n + j - 30;
    return { y: y, m: m, d: d };
  }
  function hijriOf(c) {
    var h = hijriTable(c);
    if (!h) { try { var f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { timeZone: 'UTC', day: 'numeric', month: 'numeric', year: 'numeric' }), p = f.formatToParts(new Date(Date.UTC(c.y, c.m, c.d))), o = {}, i; for (i = 0; i < p.length; i++) o[p[i].type] = p[i].value; h = { y: +o.year, m: +o.month, d: +o.day }; } catch (e) { } }
    if (!h || !h.y || !h.m || !h.d || h.m < 1 || h.m > 12) h = hijriArith(c);
    return h;
  }

  /* ================= حساب شمسي محلي للمواقيت (احتياطي أخير) ================= */
  function rad(x) { return x * Math.PI / 180; }
  function deg(x) { return x * 180 / Math.PI; }
  function sunPos(jd) {
    var D = jd - 2451545.0, g = (357.529 + 0.98560028 * D) % 360, q = (280.459 + 0.98564736 * D) % 360;
    var L = (q + 1.915 * Math.sin(rad(g)) + 0.020 * Math.sin(rad(2 * g))) % 360;
    var e = 23.439 - 0.00000036 * D;
    var dec = deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L))));
    var ra = deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15;
    ra = (ra + 24) % 24;
    return { dec: dec, eqt: q / 15 - ra };
  }
  function midDay(jd, lng, tz) { var s = sunPos(jd); return 12 + tz - lng / 15 - s.eqt; }
  function hourAngle(alt, s, lat) {
    var x = (Math.sin(rad(alt)) - Math.sin(rad(s.dec)) * Math.sin(rad(lat))) / (Math.cos(rad(s.dec)) * Math.cos(rad(lat)));
    if (x > 1 || x < -1) return NaN;
    return deg(Math.acos(x)) / 15;
  }
  function angleTime(alt, jd, lat, lng, tz, ccw) {
    var s = sunPos(jd), t = hourAngle(alt, s, lat);
    return midDay(jd, lng, tz) + (ccw ? -t : t);
  }
  function asrTime(jd, lat, lng, tz) {
    var s = sunPos(jd), alt = deg(Math.atan(1 / (1 + Math.tan(rad(Math.abs(lat - s.dec))))));
    return midDay(jd, lng, tz) + hourAngle(alt, s, lat);
  }
  function hm(x) { if (!isFinite(x)) return null; var h = Math.floor(x), m = Math.round((x - h) * 60); if (m === 60) { m = 0; h++; } return pad((h + 24) % 24) + ':' + pad(m); }
  function solarTimes(c) {
    var tz = offset(Date.UTC(c.y, c.m, c.d, 12)) / 60, jd = 2451545.0 + (Date.UTC(c.y, c.m, c.d, 12) - Date.UTC(2000, 0, 1, 12)) / 86400000;
    return {
      Fajr: hm(angleTime(-CITY.fajr, jd, CITY.lat, CITY.lng, tz, true)),
      Sunrise: hm(angleTime(-0.833, jd, CITY.lat, CITY.lng, tz, true)),
      Dhuhr: hm(midDay(jd, CITY.lng, tz) + 1 / 60),
      Asr: hm(asrTime(jd, CITY.lat, CITY.lng, tz)),
      Maghrib: hm(angleTime(-0.833, jd, CITY.lat, CITY.lng, tz, false)),
      Isha: hm(angleTime(-CITY.isha, jd, CITY.lat, CITY.lng, tz, false))
    };
  }

  /* ================= مصدر المواقيت ================= */
  var T = null, Tfrom = '', netTried = 0, netOk = false;
  function baked(c) {
    try {
      var e = el('jnBake7'); if (!e) return null;
      var all = JSON.parse(e.textContent || 'null'), d = all && all[dayKey(c)];
      if (d && d.Fajr && d.Isha) { if (d.tz) window.__prayerTz = d.tz; return { Fajr: d.Fajr, Sunrise: d.Sunrise || null, Dhuhr: d.Dhuhr, Asr: d.Asr, Maghrib: d.Maghrib, Isha: d.Isha }; }
    } catch (e) { }
    return null;
  }
  function cached(c) {
    try { var o = JSON.parse(localStorage.getItem(CACHE) || 'null'); if (o && o.t && o.t.Fajr && o.t.Isha && o.d === dayKey(c)) return o.t; } catch (e) { }
    return null;
  }
  function saveCache(c, t) { try { localStorage.setItem(CACHE, JSON.stringify({ t: t, d: dayKey(c), tz: 'Africa/Cairo' })); } catch (e) { } }
  function fetchNet() {
    if (netOk || Date.now() - netTried < 60000) return; netTried = Date.now();
    var url = 'https://api.aladhan.com/v1/timings/' + Math.floor(Date.now() / 1000) + '?latitude=' + CITY.lat + '&longitude=' + CITY.lng + '&method=' + CITY.method;
    try {
      fetch(url, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
        var tm = j && j.data && j.data.timings; if (!tm || !tm.Fajr || !tm.Isha) return;
        netOk = true;
        var t = {}; ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].forEach(function (k) { t[k] = String(tm[k] || '').slice(0, 5); });
        T = t; Tfrom = 'net'; saveCache(cairo(), t);
        if (j.data.meta && j.data.meta.timezone) window.__prayerTz = j.data.meta.timezone;
      })['catch'](function () { });
    } catch (e) { }
  }
  function near(a, b) { var d = Math.abs(hm2s(a) - hm2s(b)); return d < 180 || d > 86220; }
  function times(c) {
    if (T) return T;
    var sol = solarTimes(c), cand = [baked(c), cached(c)], i, t;
    for (i = 0; i < cand.length; i++) {
      t = cand[i];
      if (t && t.Fajr && t.Maghrib && near(t.Fajr, sol.Fajr) && near(t.Maghrib, sol.Maghrib)) { T = t; Tfrom = i ? 'cache' : 'bake'; fetchNet(); return T; }
    }
    T = sol; Tfrom = 'solar';
    fetchNet();
    return T;
  }
  /* تصحيح أرقام الشريط لو المواقيت المخبوزة لمدينة تانية (٢٧ ديسمبر ٢٠٢٦) */
  function rowUnit() {
    try {
      var c = cairo(), t = times(c), i, k, v, tv, cells, strip, hEl, pEl;
      cells = document.querySelectorAll('#pRow .pt-cell');
      for (i = 0; i < cells.length && i < ORD.length; i++) {
        v = t[ORD[i]]; if (!v) continue;
        tv = hh12(v);
        var te = cells[i].querySelector('.t');
        if (te) te.innerHTML = '<bdi dir="ltr">' + tv.h + ':' + tv.m + '</bdi> ' + tv.p;
      }
      strip = document.querySelectorAll('.jnd-t[data-k]');
      for (i = 0; i < strip.length; i++) {
        k = strip[i].getAttribute('data-k'); if (!t[k]) continue;
        tv = hh12(t[k]);
        hEl = strip[i].querySelector('.h'); pEl = strip[i].querySelector('.p');
        if (hEl) hEl.textContent = tv.h + ':' + tv.m;
        if (pEl) pEl.textContent = tv.p;
      }
    } catch (e) { }
  }
  function hm2s(v) { var q = String(v || '00:00').replace(/[^0-9:]/g, '').split(':'); return (parseInt(q[0], 10) || 0) * 3600 + (parseInt(q[1], 10) || 0) * 60; }
  function hh12(v) { var p = String(v || '00:00').split(':'), h = parseInt(p[0], 10) || 0; return { h: ar(h % 12 || 12), m: ar(p[1] || '00'), p: h >= 12 ? 'م' : 'ص' }; }
  function next(c, t) {
    var s = c.h * 3600 + c.mi * 60 + c.s, i, k, v;
    for (i = 0; i < ORD.length; i++) { k = ORD[i]; v = hm2s(t[k]); if (v > s) return { k: k, s: v }; }
    return { k: 'Fajr', s: 86400 + hm2s(t.Fajr) };
  }

  /* ================= ١) الساعة ================= */
  function clockUnit() {
    try {
      var c = cairo(), h12 = c.h % 12 || 12;
      txt('pClock', ar(h12) + ':' + ar(pad(c.mi)) + ':' + ar(pad(c.s)) + ' ' + (c.h >= 12 ? 'م' : 'ص'));
    } catch (e) { }
  }

  /* ================= ٢) التاريخان ================= */
  function datesUnit() {
    try {
      var c = cairo(), hj = hijriOf(c);
      txt('jnHij', ar(hj.d) + ' ' + H[hj.m - 1] + ' ' + ar(hj.y) + ' هـ');
      txt('jnGreg', ar(c.d) + ' ' + G[c.m] + ' ' + ar(c.y));
      if (empty('jndHijri')) html('jndHijri', ar(hj.d) + ' ' + H[hj.m - 1] + ' <small>' + ar(hj.y) + ' هـ</small>');
      if (empty('jndHday')) txt('jndHday', DAYS[c.wd]);
      if (empty('jndGreg')) txt('jndGreg', ar(c.d) + ' ' + G[c.m] + ' ' + ar(c.y));
    } catch (e) { }
  }

  /* ================= ٣) عدّاد الصلاة ================= */
  function countUnit() {
    try {
      var c = cairo(), t = times(c), n = next(c, t), d = Math.max(0, n.s - (c.h * 3600 + c.mi * 60 + c.s));
      var hh = Math.floor(d / 3600), mm = Math.floor((d % 3600) / 60), ss = d % 60;
      var shown = ar(hh + ':' + pad(mm) + ':' + pad(ss));
      txt('pCount', shown);
      if (empty('pName2')) txt('pName2', NM[n.k]);
      if (empty('pName')) txt('pName', NM[n.k]);
      var tv = t[n.k] ? hh12(t[n.k]) : null;
      if (tv && empty('pTime')) txt('pTime', tv.h + ':' + tv.m + ' ' + tv.p);
      var chip = el('jndChipName');
      if (chip && /—|-/.test(chip.textContent)) txt('jndChipName', 'أذان ' + NM[n.k]);
      if (tv && empty('jndChipTime')) html('jndChipTime', '<bdi dir="ltr">' + tv.h + ':' + tv.m + '</bdi> ' + tv.p);
      if (tv && empty('jndEnd')) html('jndEnd', '<bdi dir="ltr">' + tv.h + ':' + tv.m + '</bdi> ' + tv.p);
      if (empty('jndName')) txt('jndName', NM[n.k]);
      var jc = el('jndCount');
      if (jc && !/[٠-٩0-9]/.test(jc.textContent || '')) txt('jndCount', ar(pad(hh) + ':' + pad(mm)));
    } catch (e) { }
  }

  function boot() {
    clockUnit(); datesUnit(); countUnit(); rowUnit();
    setInterval(clockUnit, 1000);
    setInterval(countUnit, 1000);
    setInterval(datesUnit, 30000);
    setInterval(rowUnit, 20000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { clockUnit(); datesUnit(); countUnit(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.__jnTime = { cairo: cairo, hijriOf: hijriOf, solarTimes: solarTimes, times: times, next: next, offset: offset, ar: ar, source: function () { return Tfrom; } };
})();
