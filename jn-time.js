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
  var DEFAULT = { label: 'مكانك', lat: 31.13259, lng: 30.64784, tz: 'Africa/Cairo', method: 5, fajr: 19.5, isha: 17.5 };
  var place = { label: DEFAULT.label, lat: DEFAULT.lat, lng: DEFAULT.lng, tz: DEFAULT.tz, method: 5, src: 'default' };
  var PLACE_KEY = 'jn_place_v1';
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
  function offTz(tz, ms) {
    try {
      var f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
      var p = f.formatToParts(new Date(ms)), o = {}, i;
      for (i = 0; i < p.length; i++) o[p[i].type] = p[i].value;
      var t = Date.UTC(+o.year, +o.month - 1, +o.day, (+o.hour) % 24, +o.minute, +o.second);
      var d = Math.round((t - ms) / 60000);
      if (d > -840 && d < 840) return d;
    } catch (e) { }
    return null;
  }
  function offset(ms) {
    var v = place.tz ? offTz(place.tz, ms) : null;
    if (v === null) v = -new Date(ms).getTimezoneOffset();
    if (v === null || !isFinite(v)) v = offIntl(ms);
    if (v === null) v = offArith(ms);
    return v;
  }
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
  function solarTimes(c, p) {
    p = p || place;
    var tz = offset(Date.UTC(c.y, c.m, c.d, 12)) / 60, jd = 2451545.0 + (Date.UTC(c.y, c.m, c.d, 12) - Date.UTC(2000, 0, 1, 12)) / 86400000;
    return {
      Fajr: hm(angleTime(-p.fajr, jd, p.lat, p.lng, tz, true)),
      Sunrise: hm(angleTime(-0.833, jd, p.lat, p.lng, tz, true)),
      Dhuhr: hm(midDay(jd, p.lng, tz) + 1 / 60),
      Asr: hm(asrTime(jd, p.lat, p.lng, tz)),
      Maghrib: hm(angleTime(-0.833, jd, p.lat, p.lng, tz, false)),
      Isha: hm(angleTime(-p.isha, jd, p.lat, p.lng, tz, false))
    };
  }

  /* ================= مصدر المواقيت ================= */
  var T = null, Tfrom = '', netTried = 0, netOk = false;
  function resetTimes() { T = null; Tfrom = ''; netTried = 0; netOk = false; }
  function baked(c) {
    try {
      var e = el('jnBake7'); if (!e) return null;
      var all = JSON.parse(e.textContent || 'null'), d = all && all[dayKey(c)];
      if (d && d.Fajr && d.Isha) { if (d.tz) window.__prayerTz = d.tz; return { Fajr: d.Fajr, Sunrise: d.Sunrise || null, Dhuhr: d.Dhuhr, Asr: d.Asr, Maghrib: d.Maghrib, Isha: d.Isha }; }
    } catch (e) { }
    return null;
  }
  function samePlace(o) { return o && Math.abs(+o.lat - place.lat) < 0.05 && Math.abs(+o.lng - place.lng) < 0.05; }
  function cached(c) {
    try { var o = JSON.parse(localStorage.getItem(CACHE) || 'null'); if (o && o.t && o.t.Fajr && o.t.Isha && o.d === dayKey(c) && samePlace(o)) return o.t; } catch (e) { }
    return null;
  }
  function saveCache(c, t) { try { localStorage.setItem(CACHE, JSON.stringify({ t: t, d: dayKey(c), tz: 'Africa/Cairo', lat: place.lat, lng: place.lng })); } catch (e) { } }
  function fetchNet() {
    if (netOk || Date.now() - netTried < 60000) return; netTried = Date.now();
    var url = 'https://api.aladhan.com/v1/timings/' + Math.floor(Date.now() / 1000) + '?latitude=' + place.lat + '&longitude=' + place.lng + '&method=' + (place.method || 5);
    try {
      fetch(url, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
        var tm = j && j.data && j.data.timings; if (!tm || !tm.Fajr || !tm.Isha) return;
        netOk = true;
        var t = {}; ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].forEach(function (k) { t[k] = String(tm[k] || '').slice(0, 5); });
        T = t; Tfrom = 'net'; saveCache(cairo(), t);
        if (j.data.meta && j.data.meta.timezone) {
          window.__prayerTz = j.data.meta.timezone;
          if (place.src !== 'pick' || !place.tz) { place.tz = j.data.meta.timezone; }
        }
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
  function hm2s(v) { var q = String(v || '00:00').replace(/[^0-9:]/g, '').split(':'); return (parseInt(q[0], 10) || 0) * 3600 + (parseInt(q[1], 10) || 0) * 60; }
  function hh12(v) { var p = String(v || '00:00').split(':'), h = parseInt(p[0], 10) || 0; return { h: ar(pad(h % 12 || 12)), m: ar(p[1] || '00'), p: h >= 12 ? 'م' : 'ص' }; }
  function next(c, t) {
    var s = c.h * 3600 + c.mi * 60 + c.s, i, k, v;
    for (i = 0; i < ORD.length; i++) { k = ORD[i]; v = hm2s(t[k]); if (v > s) return { k: k, s: v }; }
    return { k: 'Fajr', s: 86400 + hm2s(t.Fajr) };
  }
  function near(a, b) { var d = Math.abs(hm2s(a) - hm2s(b)); return d < 180 || d > 86220; }

  /* شريط المواقيت: الوحدة دي بتملكه (بعد ما نشيل data-k عشان بلوك المواقيت مايكتبش عليه) */
  var STRIPK = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  function ownStrip() {
    var nodes = document.querySelectorAll('.jnd-t'), i, k;
    for (i = 0; i < nodes.length; i++) {
      k = nodes[i].getAttribute('data-k');
      if (k) { nodes[i].removeAttribute('data-k'); nodes[i].setAttribute('data-jnk', k); }
    }
  }
  function rowUnit() {
    try {
      ownStrip();
      var c = cairo(), t = times(c), n = next(c, t), i, nodes = document.querySelectorAll('.jnd-t'), v, tv, hEl, pEl, kk;
      for (i = 0; i < nodes.length; i++) {
        kk = nodes[i].getAttribute('data-jnk') || STRIPK[i];
        if (!kk) continue;
        v = t[kk]; if (!v) continue;
        tv = hh12(v);
        hEl = nodes[i].querySelector('.h'); pEl = nodes[i].querySelector('.p');
        if (hEl) hEl.textContent = (tv.h + ':' + tv.m).replace(/^٠(?=[٠-٩])/, '');
        if (pEl) pEl.textContent = tv.p;
        nodes[i].className = (kk === n.k) ? 'jnd-t now' : 'jnd-t';
      }
      var cells = document.querySelectorAll('#pRow .pt-cell');
      for (i = 0; i < cells.length && i < ORD.length; i++) {
        v = t[ORD[i]]; if (!v) continue;
        tv = hh12(v);
        var te = cells[i].querySelector('.t');
        if (te) te.innerHTML = '<bdi dir="ltr">' + tv.h + ':' + tv.m + '</bdi> ' + tv.p;
      }
    } catch (e) { }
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
      txt('pName2', NM[n.k]);
      txt('pName', NM[n.k]);
      var tv = t[n.k] ? hh12(t[n.k]) : null;
      if (tv) txt('pTime', tv.h + ':' + tv.m + ' ' + tv.p);
      var chip = el('jndChipName');
      if (chip) txt('jndChipName', 'أذان ' + NM[n.k]);
      if (tv) html('jndChipTime', '<bdi dir="ltr">' + tv.h + ':' + tv.m + '</bdi> ' + tv.p);
      if (tv) html('jndEnd', '<bdi dir="ltr">' + tv.h + ':' + tv.m + '</bdi> ' + tv.p);
      txt('jndName', NM[n.k]);
      var jc = el('jndCount');
      if (jc) txt('jndCount', ar(pad(hh) + ':' + pad(mm)));
    } catch (e) { }
  }

  /* ================= مكان الزائر (٢٧ ديسمبر ٢٠٢٦) ================= */
  function nearestCityName(lat, lng) { var r = nearestCity(lat, lng); return r ? r.n : ''; }
  function nearestCity(lat, lng) {
    try {
      var L = window.CITIES || [], best = '', cc = '', bd = 1e9, i, d;
      for (i = 0; i < L.length; i++) {
        if (!isFinite(+L[i][2]) || !isFinite(+L[i][3])) continue;
        d = Math.abs(+L[i][2] - lat) + Math.abs(+L[i][3] - lng);
        if (d < bd) { bd = d; best = L[i][0]; cc = L[i][5] || ''; }
      }
      if (best && bd < 1.2) return { n: best, cc: cc };
    } catch (e) { }
    return '';
  }
  function readPick() {
    try { var a = JSON.parse(localStorage.getItem('jq_prayer_loc') || 'null'); if (a && isFinite(a.lat) && isFinite(a.lng) && (!a.src || a.src === 'pick') && a.label !== 'مكانك') return { label: a.label, lat: +a.lat, lng: +a.lng }; } catch (e) { }
    return null;
  }
  function readPlace() {
    try { var b = JSON.parse(localStorage.getItem(PLACE_KEY) || 'null'); if (b && isFinite(b.lat) && isFinite(b.lng)) return b; } catch (e) { }
    return null;
  }
  function setPlace(o, why) {
    if (!o || !isFinite(o.lat) || !isFinite(o.lng)) return;
    var near = nearestCity(o.lat, o.lng);
    var nm = (why !== 'pick' && near && near.n) ? near.n : (o.label || (near && near.n) || (why === 'default' ? 'مكانك' : 'مكانك'));
    var tz = o.tz || '';
    if (!tz && near && near.cc === 'EG') tz = 'Africa/Cairo';
    place = { label: nm, lat: +o.lat, lng: +o.lng, tz: tz, method: 5, fajr: 19.5, isha: 17.5, src: why };
    if (why !== 'pick') { try { localStorage.setItem(PLACE_KEY, JSON.stringify({ label: nm, lat: place.lat, lng: place.lng, tz: place.tz, t: Date.now() })); } catch (e) { } }
    try { localStorage.setItem('jq_prayer_loc', JSON.stringify({ label: place.label, lat: place.lat, lng: place.lng, method: 5, gps: why === 'geo', src: why })); } catch (e) { }
    try { if (window.__jnSetLoc) window.__jnSetLoc({ label: place.label, lat: place.lat, lng: place.lng }); } catch (e) { }
    try { localStorage.setItem('jq_prayer_loc', JSON.stringify({ label: place.label, lat: place.lat, lng: place.lng, method: 5, gps: why === 'geo', src: why })); } catch (e) { }
    resetTimes();
    txt('pCityLbl', place.label);
    txt('jndCity', place.label);
    try { arabicize(); } catch (e) { }
    try { countUnit(); rowUnit(); datesUnit(); } catch (e) { }
  }
  function geo(cb) {
    try {
      if (!navigator.geolocation) return cb(null);
      navigator.geolocation.getCurrentPosition(function (p) {
        cb({ lat: p.coords.latitude, lng: p.coords.longitude });
      }, function () { cb(null); }, { timeout: 7000, maximumAge: 600000 });
    } catch (e) { cb(null); }
  }
  function ipLookup(cb) {
    try {
      fetch('https://ipwho.is/', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j || j.success === false || !isFinite(j.latitude) || !isFinite(j.longitude)) return cb(null);
        cb({ lat: +j.latitude, lng: +j.longitude, label: j.city || '' });
      })['catch'](function () { cb(null); });
    } catch (e) { cb(null); }
  }
  function ensureCities(cb) {
    var fired = false;
    function go() { if (fired) return; fired = true; cb(); }
    if (window.CITIES && window.CITIES.length) return go();
    try {
      var sc = document.createElement('script');
      sc.src = '/cities.js?v=1'; sc.onload = go; sc.onerror = go;
      document.head.appendChild(sc);
      setTimeout(go, 3000);
    } catch (e) { go(); }
  }
  var AR_RE = /[\u0600-\u06FF]/;
  function arabicName(name, lat, lng, cb) {
    if (!name || AR_RE.test(name)) return cb(name);
    try {
      fetch('https://geocoding-api.open-meteo.com/v1/search?count=5&language=ar&name=' + encodeURIComponent(name), { cache: 'force-cache' })
        .then(function (r) { return r.json(); }).then(function (j) {
          var r = (j && j.results) || [], i, best = null, bd = 1e9, d;
          for (i = 0; i < r.length; i++) {
            d = Math.abs(r[i].latitude - lat) + Math.abs(r[i].longitude - lng);
            if (d < bd) { bd = d; best = r[i]; }
          }
          cb((best && bd < 0.8 && best.name && AR_RE.test(best.name)) ? best.name : name);
        })['catch'](function () { cb(name); });
    } catch (e) { cb(name); }
  }
  function arabicize() {
    if (!place.label || AR_RE.test(place.label)) return;
    var was = place.label;
    arabicName(place.label, place.lat, place.lng, function (nm) {
      if (!nm || nm === was || !AR_RE.test(nm)) return;
      place.label = nm;
      txt('pCityLbl', nm); txt('jndCity', nm);
      try { if (window.__jnSetLoc) window.__jnSetLoc({ label: nm, lat: place.lat, lng: place.lng }); } catch (e) { }
      try { localStorage.setItem(PLACE_KEY, JSON.stringify({ label: nm, lat: place.lat, lng: place.lng, tz: place.tz, t: Date.now() })); } catch (e) { }
      try { localStorage.setItem('jq_prayer_loc', JSON.stringify({ label: nm, lat: place.lat, lng: place.lng, method: 5, gps: false, src: place.src })); } catch (e) { }
    });
  }
  function locate() {
    var pick = readPick(); if (pick) { setPlace(pick, 'pick'); return; }
    var st = readPlace();
    if (st && st.t && Date.now() - st.t < 43200000) { setPlace(st, 'stored'); return; }
    try {
      txt('pCityLbl', place.label); txt('jndCity', place.label);
      if (window.__jnSetLoc) window.__jnSetLoc({ label: place.label, lat: place.lat, lng: place.lng });
    } catch (e) { }
    var done = false;
    function finish(o, w) { if (done) return; done = true; if (o) setPlace(o, w); }
    try {
      navigator.permissions.query({ name: 'geolocation' }).then(function (r) {
        if (r.state === 'granted') geo(function (o) { finish(o, 'geo'); });
        else ipLookup(function (o) { finish(o, 'ip'); });
      })['catch'](function () { ipLookup(function (o) { finish(o, 'ip'); }); });
    } catch (e) { ipLookup(function (o) { finish(o, 'ip'); }); }
    setTimeout(function () { if (!done) ipLookup(function (o) { finish(o, 'ip'); }); }, 9000);
  }

  function boot() {
    try { ownStrip(); } catch (e) { }
    clockUnit(); datesUnit(); countUnit(); rowUnit();
    try { ensureCities(function () { locate(); }); } catch (e) { }
    try {
      var sel = el('pCitySel');
      if (sel) sel.addEventListener('change', function () { setTimeout(function () { var p = readPick(); if (p) setPlace(p, 'pick'); }, 1400); });
      var gb = el('pGeo');
      if (gb) gb.addEventListener('click', function () { setTimeout(function () { var p = readPick(); if (p) setPlace(p, 'pick'); }, 4500); });
    } catch (e) { }
    setInterval(clockUnit, 1000);
    setInterval(countUnit, 1000);
    setInterval(datesUnit, 30000);
    setInterval(rowUnit, 1000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { clockUnit(); datesUnit(); countUnit(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.__jnTime = { place: function () { return place; }, arabicName: arabicName, setPlace: setPlace, locate: locate, cairo: cairo, hijriOf: hijriOf, solarTimes: solarTimes, times: times, next: next, offset: offset, ar: ar, source: function () { return Tfrom; } };
})();
