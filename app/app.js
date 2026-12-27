(function () {
  'use strict';
  var T = function (k, v) { return window.QI ? QI.t(k, v) : k; };
  var PKEY = { 'الفجر': 'fajr', 'الشروق': 'sunrise', 'الظهر': 'dhuhr', 'العصر': 'asr', 'المغرب': 'maghrib', 'العشاء': 'isha' };
  var pn = function (n) { return T(PKEY[n] || n); };
  var numUnit = function (n, one, few, many) {
    var en = window.QI && QI.lang !== 'ar';
    var w = en ? (n === 1 ? one : few) : (n === 1 ? one : (n <= 10 ? few : many));
    return '<span class="nm" dir="ltr">' + ar(n) + '</span> ' + w;
  };
  var KEY_POS = 'qapp2.pos', KEY_SET = 'qapp2.set', GUIDE_KEY = 'qapp2.guide.v1';
  var offerGuide = false;
  try {
    var guideState = localStorage.getItem(GUIDE_KEY);
    offerGuide = guideState === 'pending' || (!guideState && !localStorage.getItem(KEY_POS) && !localStorage.getItem(KEY_SET) && !localStorage.getItem('qapp2.city'));
    if (offerGuide) localStorage.setItem(GUIDE_KEY, 'pending');
  } catch (e) {}
  var SIZES = [34, 40, 46, 54, 64];
  var st = { page: 1, size: 34, font: 'Scheherazade New', uiFont: 'tajawal', night: true, nightSet: false, hl: null, digits: 'ar', clock: '24', hifz: { per: 5, pos: null }, alert: { on: false, adv: 0, adhan: false, adhanId: 4 }, tasbih: { dk: 0, count: 0, round: 0, total: 0 },
    ward: { start: 0, size: 5, last: '', streak: 0, started: false } };
  var AY = [], SURAS = [], PAGES = [], PSTART = [];

  function ar(n) {
    var s = String(n);
    if (st.digits === 'lat') return s;
    /* لغة الواجهة مش عربي = أرقام لاتينية دايمًا، مهما كان الإعداد المحفوظ */
    if (window.QI && QI.lang && QI.lang !== 'ar') return s;
    return s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }
  function $(s) { return document.querySelector(s); }

  function save() {
    try {
      localStorage.setItem(KEY_POS, JSON.stringify({ page: st.page }));
      localStorage.setItem(KEY_SET, JSON.stringify({ size: st.size, font: st.font, uiFont: st.uiFont, night: st.night, nightSet: st.nightSet, digits: st.digits, clock: st.clock }));
      localStorage.setItem('qapp2.ward', JSON.stringify(st.ward));
    } catch (e) {}
  }
  function load() {
    try {
      var p = JSON.parse(localStorage.getItem(KEY_POS) || '{}');
      if (p.page >= 1 && p.page <= 604) st.page = p.page;
      var s = JSON.parse(localStorage.getItem(KEY_SET) || '{}');
      if (SIZES.indexOf(s.size) >= 0) st.size = s.size;
      if (s.font === 'Amiri Quran' || s.font === 'Scheherazade New') st.font = s.font;
      if (['system', 'tajawal', 'naskh'].indexOf(s.uiFont) >= 0) st.uiFont = s.uiFont;
      /* الافتراضي غامق (قرار سامي ٢٥ ديسمبر) — بنحترم اختيار المستخدم بس لو بدّل بنفسه */
      if (s.nightSet) st.night = !!s.night; else st.night = true;
      if (s.digits === 'lat' || s.digits === 'ar') st.digits = s.digits;
      else st.digits = null;
      if (s.clock === '12' || s.clock === '24') st.clock = s.clock;
      var w = JSON.parse(localStorage.getItem('qapp2.ward') || '{}');
      if (typeof w.start === 'number') st.ward.start = w.start;
      if (w.size) st.ward.size = w.size;
      if (w.last) st.ward.last = w.last;
      if (w.streak) st.ward.streak = w.streak;
      if (w.started) st.ward.started = true;
    } catch (e) {}
  }

  /* اللغة الإنجليزية تعني أرقامًا لاتينية من أول تحميل، لا بعد تبديل اللغة فقط */
  function digitsFollowLang() {
    if (!window.QI) return;
    var want = (QI.lang !== 'ar') ? 'lat' : 'ar';
    if (st.digits !== want) { st.digits = want; save(); }
  }

  function applyLook() {
    document.documentElement.style.setProperty('--mushaf-size', st.size + 'px');
    document.documentElement.style.setProperty('--mushaf-font', "'" + st.font + "',serif");
    document.documentElement.setAttribute('data-night', st.night ? '1' : '0');
    document.documentElement.setAttribute('data-uifont', st.uiFont === 'system' ? 'system' : (st.uiFont === 'naskh' ? 'naskh' : 'tajawal'));
    var t = $('#nightToggle');
    if (t) { t.setAttribute('aria-pressed', st.night ? 'true' : 'false');
      t.textContent = st.night ? T('on') : T('off'); }
    var nb = $('#nightBtn');
    if (nb) nb.setAttribute('aria-pressed', st.night ? 'true' : 'false');
  }

  function gidx(s, a) { return SURAS[s - 1].start + (a - 1); }
  var JZG = [], QG = [];
  function buildJuz() {
    var src = window.QJZ; if (!src || !SURAS.length) return;
    JZG = src.juz.map(function (p) { return gidx(p[0], p[1]); });
    QG = src.quarter.map(function (p) { return gidx(p[0], p[1]); });
  }
  function jzOf(g) {
    if (!JZG.length) return null;
    var j = 0, q = 0, i;
    for (i = 0; i < JZG.length; i++) if (JZG[i] <= g) j = i;
    for (i = 0; i < QG.length; i++) if (QG[i] <= g) q = i;
    return { juz: j + 1, hizb: Math.floor(q / 4) + 1, rub: (q % 4) + 1 };
  }
  function jzLabel(o) {
    if (!o) return '';
    var isAr = !window.QI || QI.lang === 'ar';
    /* مسافات غير فاصلة: الفاصلة «·» ما تبقاش لوحدها جنب رقم في آخر السطر */
    var N = '\u00A0';
    return isAr ? ('الجزء' + N + ar(o.juz) + N + '·' + N + 'الحزب' + N + ar(o.hizb))
                : ('Juz' + N + o.juz + N + '·' + N + 'Hizb' + N + o.hizb);
  }
  function pageOf(g) {
    for (var i = PAGES.length - 1; i >= 0; i--) if (PSTART[i] <= g) return i + 1;
    return 1;
  }

  function suraLabel(n, withWord) {
    var s = SURAS[n - 1], isAr = !window.QI || QI.lang === 'ar';
    var arPart = (withWord === false ? '' : 'سورة ') + s.name;
    if (isAr) return arPart;
    /* في الإنجليزية: الاسم اللاتيني وحده، بدون كلمة عربية */
    return (s.en || s.name) + (withWord === false ? '' : '');
  }
  /* نص الآية للعرض: البسملة مخزّنة داخل أول آية من كل سورة، ونعرضها في رأس السورة،
     فنحذف النسخة المكرّرة من العرض فقط — النص المخزّن لا يتغيّر. */
  function basmalaText() {
    var g = gidx(1, 1);
    return (AY[g] && AY[g][2]) || '';
  }
  function ayahDisplay(i) {
    var t = AY[i][2];
    var s = AY[i][0], a = AY[i][1], B = basmalaText();
    if (a === 1 && s !== 1 && B && t.indexOf(B) === 0) t = t.slice(B.length).replace(/^\s+/, '');
    return t;
  }

  /* ---------- الترجمة الإنجليزية (بيكثال — ملكية عامة) ---------- */
  var ENTR = null, entBusy = false;
  function isEn() { return !!(window.QI && QI.lang && QI.lang !== 'ar'); }
  function loadEn(cb) {
    if (ENTR) { cb(); return; }
    if (entBusy) return;
    entBusy = true;
    fetch('data/pickthall.json').then(function (r) { return r.json(); }).then(function (d) {
      ENTR = d; entBusy = false; cb();
    }).catch(function () { entBusy = false; });
  }

  function renderPage() {
    if (!AY.length) {
      if (curView !== 'reader') return;
      var readerEl = $('#reader');
      if (readerEl) readerEl.innerHTML = '<p class="note" role="status">جارٍ تحميل نص المصحف عند فتح القارئ…</p>';
      ensureQuran().then(function () { renderPage(); }).catch(function () {
        if (readerEl) readerEl.innerHTML = '<p class="note" role="alert">تعذّر تحميل نص المصحف. تحقّق من الاتصال ثم أعد المحاولة.</p>';
      });
      return;
    }
    var start = PSTART[st.page - 1];
    window.qSuraNow = AY[start][0];
    var end = st.page < 604 ? PSTART[st.page] - 1 : AY.length - 1;
    if (isEn() && !ENTR) loadEn(function () { renderPage(); });
    var html = '', lastSura = 0, open = false;
    for (var i = start; i <= end; i++) {
      var s = AY[i][0], a = AY[i][1], t = ayahDisplay(i);
      if (s !== lastSura) {
        if (open) { html += '</p>'; open = false; }
        lastSura = s;
        html += '<div class="suraHead"><span class="nm">' + suraLabel(s) + '</span>';
        if (s !== 1 && s !== 9) html += '<span class="bsm">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span>';
        if (isEn()) html += '<span class="enSrc">English translation: Marmaduke Pickthall (1930) — public domain.</span>';
        html += '</div>';
        html += '<p class="mushaf">';
        open = true;
      }
      if (isEn() && ENTR) {
        if (open) { html += '</p>'; open = false; }
        html += '<div class="enAyah' + (st.hl === i ? ' hl' : '') + '" data-i="' + i + '">' +
          '<p class="enAr">' + t + ' <span class="num">' + ar(a) + '</span></p>' +
          '<p class="enTr">' + (ENTR[i] || '') + '</p></div>';
      } else {
        html += '<span class="ayah' + (st.hl === i ? ' hl' : '') + '" data-i="' + i + '">' + t +
          '\u00A0<span class="num">' + ar(a) + '</span></span> ';
      }
    }
    if (open) html += '</p>';
    $('#reader').innerHTML = html;
    var jz = jzOf(start);
    $('#pinfo').innerHTML = '<span class="pno">' + T('pageOf', { p: '<b>' + ar(st.page) + '</b>', t: ar(604) }) + '</span>' + (jz ? ' <span class="pjz">\u00A0·\u00A0' + jzLabel(jz) + '</span>' : '') + '<br>' + suraLabel(AY[start][0], false);
    $('#prevPage').disabled = st.page <= 1;
    $('#nextPage').disabled = st.page >= 604;
    st.hl = null;
    save();
  }

  function goPage(p) {
    st.page = Math.min(604, Math.max(1, p));
    if (typeof showView === 'function') showView('reader'); else renderPage();
    window.scrollTo(0, 0);
  }
  function goAyah(s, a) {
    if (!(s >= 1 && s <= 114)) return false;
    if (!AY.length) { ensureQuran().then(function () { goAyah(s, a); }); return true; }
    var su = SURAS[s - 1];
    if (!(a >= 1 && a <= su.ayas)) return false;
    var g = gidx(s, a);
    if (typeof showView === 'function') showView('reader');
    st.page = pageOf(g); st.hl = g;
    renderPage();
    var el = document.querySelector('.ayah[data-i="' + g + '"]');
    if (el) el.scrollIntoView({ block: 'center' });
    closeAll();
    return true;
  }

  function buildIndex() {
    var ul = $('#suraList'), html = '';
    var isAr = !window.QI || QI.lang === 'ar';
    var curS = 1;
    try { curS = SURAS[PAGES[Math.min(604, Math.max(1, st.page)) - 1].s - 1].i; } catch (e) {}
    for (var i = 0; i < SURAS.length; i++) {
      var s = SURAS[i];
      var nm = isAr ? ('سورة ' + s.name) : (s.en ? (s.en + ' <span class="sa">' + s.name + '</span>') : ('سورة ' + s.name));
      var typ = s.type === 'Meccan' ? T('meccan') : T('medinan');
      html += '<li data-s="' + s.i + '"' + (s.i === curS ? ' class="on"' : '') + '>' +
        '<span class="snum">' + T('suraNumber', {n: ar(s.i)}) + '</span>' +
        '<span class="smeta"><b>' + nm + '</b><i>' + typ + ' · ' + (isAr ? ('آياتها ' + ar(s.ayas)) : ('Ayahs: ' + ar(s.ayas))) + '</i></span></li>';
    }
    ul.innerHTML = html;
    if (!ul.dataset.bound) {
      ul.dataset.bound = '1';
      ul.addEventListener('click', function (e) {
        var li = e.target.closest('li'); if (!li) return;
        goAyah(+li.getAttribute('data-s'), 1);
      });
    }
  }

  function buildSettings() {
    var seg = $('#sizeSeg'), html = '';
    SIZES.forEach(function (v) { html += '<button data-size="' + v + '" class="' + (v === st.size ? 'on' : '') + '">' + ar(v) + ' ' + T('pixelUnit') + '</button>'; });
    seg.innerHTML = html;
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.size = +b.getAttribute('data-size');
      [].forEach.call(seg.children, function (c) { c.classList.toggle('on', c === b); });
      applyLook(); save();
    });
    var uf = $('#uiFontSeg');
    if (uf) {
      [].forEach.call(uf.children, function (b) { b.classList.toggle('on', b.getAttribute('data-uifont') === (st.uiFont || 'tajawal')); });
      uf.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var v = b.getAttribute('data-uifont');
        st.uiFont = ['system', 'tajawal', 'naskh'].indexOf(v) >= 0 ? v : 'tajawal';
        [].forEach.call(uf.children, function (c) { c.classList.toggle('on', c === b); });
        applyLook(); save();
      });
    }
    var fs = $('#fontSeg');
    [].forEach.call(fs.children, function (b) { b.classList.toggle('on', b.getAttribute('data-font') === st.font); });
    fs.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.font = b.getAttribute('data-font');
      [].forEach.call(fs.children, function (c) { c.classList.toggle('on', c === b); });
      applyLook(); save();
    });
    var ds = $('#digitSeg');
    if (!st.digits) st.digits = (window.QI && QI.lang !== 'ar') ? 'lat' : 'ar';
    [].forEach.call(ds.children, function (b) { b.classList.toggle('on', b.getAttribute('data-digits') === st.digits); });
    ds.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.digits = b.getAttribute('data-digits');
      [].forEach.call(ds.children, function (c) { c.classList.toggle('on', c === b); });
      save(); renderPage(); renderWard(); renderPray(); renderQibla(); alertApply(); renderTasbih();
    });
    var cs = $('#clockSeg');
    if (cs) {
      [].forEach.call(cs.children, function (b) { b.classList.toggle('on', b.getAttribute('data-clock') === st.clock); });
      cs.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        st.clock = b.getAttribute('data-clock');
        [].forEach.call(cs.children, function (c) { c.classList.toggle('on', c === b); });
        save(); renderPray(); if ($('#home') && !$('#home').hidden) renderHome();
      });
    }
    $('#nightToggle').addEventListener('click', function () { st.night = !st.night; st.nightSet = true; applyLook(); save(); });
    var nb = $('#nightBtn');
    if (nb) nb.addEventListener('click', function () { st.night = !st.night; st.nightSet = true; applyLook(); save(); });
  }




  /* ---------- مواقيت الصلاة والقبلة ---------- */
  var CLAT = ['Desouk', '10th of Ramadan', 'Cairo', 'Giza', 'Alexandria', 'Mansoura', 'Tanta', 'Zagazig', 'Banha', 'Fayoum', 'Beni Suef', 'Minya', 'Asyut', 'Sohag', 'Qena', 'Luxor', 'Aswan', 'Ismailia', 'Port Said', 'Suez', 'Damietta', 'Kafr El-Sheikh', 'Damanhur', 'Shibin El-Kom', 'Marsa Matruh', 'Hurghada', 'Sharm El-Sheikh', 'Arish', 'Kharga', 'Makkah', 'Madinah', 'Riyadh', 'Dubai', 'Kuwait', 'Doha', 'Amman', 'Jerusalem', 'Baghdad', 'Beirut', 'Istanbul', 'Khartoum', 'Tunis', 'Algiers', 'Rabat', 'Tripoli', 'Lagos', 'Nairobi', 'London', 'Paris', 'Berlin', 'New York', 'Chicago', 'Los Angeles', 'Toronto', 'Sydney', 'Kuala Lumpur', 'Jakarta', 'Karachi', 'Dhaka'];
  var clabel = function (i) { return (!window.QI || QI.lang === 'ar') ? CITIES[i][0] : (CLAT[i] || CITIES[i][0]); };
  /* كل مدينة ومعاها توقيتها (IANA) — تُحسب المواقيت بتوقيت المدينة نفسها، لا توقيت الهاتف */
  var CITIES = [
    ['دسوق', 31.1342, 30.6478, 'Africa/Cairo', 'egp'],
    ['العاشر من رمضان', 30.2966, 31.7446, 'Africa/Cairo', 'egp'],
    ['القاهرة', 30.0444, 31.2357, 'Africa/Cairo', 'egp'], ['الجيزة', 30.0131, 31.2089, 'Africa/Cairo', 'egp'], ['الإسكندرية', 31.2001, 29.9187, 'Africa/Cairo', 'egp'],
    ['المنصورة', 31.0409, 31.3785, 'Africa/Cairo', 'egp'], ['طنطا', 30.7865, 31.0004, 'Africa/Cairo', 'egp'], ['الزقازيق', 30.5877, 31.5020, 'Africa/Cairo', 'egp'],
    ['بنها', 30.4667, 31.1833, 'Africa/Cairo', 'egp'], ['الفيوم', 29.3084, 30.8428, 'Africa/Cairo', 'egp'], ['بني سويف', 29.0661, 31.0994, 'Africa/Cairo', 'egp'],
    ['المنيا', 28.1099, 30.7503, 'Africa/Cairo', 'egp'], ['أسيوط', 27.1809, 31.1837, 'Africa/Cairo', 'egp'], ['سوهاج', 26.5591, 31.6957, 'Africa/Cairo', 'egp'],
    ['قنا', 26.1551, 32.7160, 'Africa/Cairo', 'egp'], ['الأقصر', 25.6872, 32.6396, 'Africa/Cairo', 'egp'], ['أسوان', 24.0889, 32.8998, 'Africa/Cairo', 'egp'],
    ['الإسماعيلية', 30.6043, 32.2715, 'Africa/Cairo', 'egp'], ['بورسعيد', 31.2653, 32.3019, 'Africa/Cairo', 'egp'], ['السويس', 29.9668, 32.5498, 'Africa/Cairo', 'egp'],
    ['دمياط', 31.4165, 31.8133, 'Africa/Cairo', 'egp'], ['كفر الشيخ', 31.1107, 30.9388, 'Africa/Cairo', 'egp'], ['دمنهور', 31.0341, 30.4682, 'Africa/Cairo', 'egp'],
    ['شبين الكوم', 30.5540, 31.0090, 'Africa/Cairo', 'egp'], ['مرسى مطروح', 31.3543, 27.2373, 'Africa/Cairo', 'egp'], ['الغردقة', 27.2579, 33.8116, 'Africa/Cairo', 'egp'],
    ['شرم الشيخ', 27.9158, 34.3300, 'Africa/Cairo', 'egp'],
    ['العريش', 31.1316, 33.7984, 'Africa/Cairo', 'egp'], ['الخارجة', 25.4514, 30.5464, 'Africa/Cairo', 'egp'],
    ['مكة المكرمة', 21.4225, 39.8262, 'Asia/Riyadh', 'umm'], ['المدينة المنورة', 24.5247, 39.5692, 'Asia/Riyadh', 'umm'], ['الرياض', 24.7136, 46.6753, 'Asia/Riyadh', 'umm'],
    ['دبي', 25.2048, 55.2708, 'Asia/Dubai', 'umm'], ['الكويت', 29.3759, 47.9774, 'Asia/Kuwait', 'umm'], ['الدوحة', 25.2854, 51.5310, 'Asia/Qatar', 'umm'],
    ['عمّان', 31.9539, 35.9106, 'Asia/Amman', 'mwl'], ['القدس', 31.7683, 35.2137, 'Asia/Jerusalem', 'mwl'], ['بغداد', 33.3152, 44.3661, 'Asia/Baghdad', 'mwl'],
    ['بيروت', 33.8938, 35.5018, 'Asia/Beirut', 'mwl'], ['إستانبول', 41.0082, 28.9784, 'Europe/Istanbul', 'mwl'],
    ['الخرطوم', 15.5007, 32.5599, 'Africa/Khartoum', 'mwl'], ['تونس', 36.8065, 10.1815, 'Africa/Tunis', 'mwl'], ['الجزائر', 36.7538, 3.0588, 'Africa/Algiers', 'mwl'],
    ['الرباط', 34.0209, -6.8416, 'Africa/Casablanca', 'mwl'], ['طرابلس', 32.8872, 13.1913, 'Africa/Tripoli', 'mwl'],
    ['لاغوس', 6.5244, 3.3792, 'Africa/Lagos', 'mwl'], ['نيروبي', -1.2921, 36.8219, 'Africa/Nairobi', 'mwl'],
    ['لندن', 51.5074, -0.1278, 'Europe/London', 'mwl'], ['باريس', 48.8566, 2.3522, 'Europe/Paris', 'mwl'], ['برلين', 52.5200, 13.4050, 'Europe/Berlin', 'mwl'],
    ['نيويورك', 40.7128, -74.0060, 'America/New_York', 'isna'], ['شيكاغو', 41.8781, -87.6298, 'America/Chicago', 'isna'],
    ['لوس أنجلوس', 34.0522, -118.2437, 'America/Los_Angeles', 'isna'], ['تورونتو', 43.6532, -79.3832, 'America/Toronto', 'isna'],
    ['سيدني', -33.8688, 151.2093, 'Australia/Sydney', 'mwl'], ['كوالالمبور', 3.1390, 101.6869, 'Asia/Kuala_Lumpur', 'mwl'],
    ['جاكرتا', -6.2088, 106.8456, 'Asia/Jakarta', 'mwl'], ['كراتشي', 24.8607, 67.0011, 'Asia/Karachi', 'karachi'],
    ['دكا', 23.8103, 90.4125, 'Asia/Dhaka', 'karachi']
  ];
  /* توقيت المدينة بالساعات بالنسبة لـ UTC في هذه اللحظة (مع مراعاة التوقيت الصيفي) */
  function tzOff(tz, d) {
    if (!tz) return -d.getTimezoneOffset() / 60;
    try {
      var p = {};
      new Intl.DateTimeFormat('en-US', { timeZone: tz, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
        .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, p.hour === '24' ? 0 : +p.hour, +p.minute, +p.second);
      return Math.round((asUTC - d.getTime()) / 60000) / 60;
    } catch (e) { return -d.getTimezoneOffset() / 60; }
  }
  /* طرق حساب المواقيت: الزوايا بالدرجات، و«ishaMinutes» للعشاء بعد المغرب بالدقائق */
  var METHODS = {
    egp: { name: 'الهيئة المصرية العامة للمساحة', en: 'Egyptian General Authority of Survey', fajr: 19.5, isha: 17.5 },
    umm: { name: 'أم القرى (مكة المكرمة)', en: 'Umm al-Qura (Makkah)', fajr: 18.5, ishaMinutes: 90 },
    mwl: { name: 'رابطة العالم الإسلامي', en: 'Muslim World League', fajr: 18, isha: 17 },
    isna: { name: 'الجمعية الإسلامية لأمريكا الشمالية (ISNA)', en: 'Islamic Society of North America (ISNA)', fajr: 15, isha: 15 },
    karachi: { name: 'جامعة العلوم الإسلامية بكراتشي', en: 'University of Islamic Sciences, Karachi', fajr: 18, isha: 18 }
  };
  var METHOD_ORDER = ['egp', 'umm', 'mwl', 'isna', 'karachi'];
  /* طريقة المدينة: التي اختارها الزائر لهذه المدينة، وإلا عُرف طريقة المدينة نفسها */
  function cityMethod(i) {
    try { var v = localStorage.getItem('qapp2.method.' + i); if (v && METHODS[v]) return v; } catch (e) {}
    return (CITIES[i] && CITIES[i][4]) || 'egp';
  }
  function methodOpts(i) {
    var m = METHODS[cityMethod(i)];
    return { fajr: m.fajr, isha: m.isha, ishaMinutes: m.ishaMinutes, asrFactor: 1 };
  }

  /* الساعة الآن في المدينة (بالكسور) */
  function cityHour(c, d) {
    var t = new Date(d.getTime() + tzOff(c[3], d) * 3600000);
    return t.getUTCHours() + t.getUTCMinutes() / 60 + t.getUTCSeconds() / 3600;
  }
  var NAMES = [['fajr', 'الفجر'], ['sunrise', 'الشروق'], ['dhuhr', 'الظهر'], ['asr', 'العصر'], ['maghrib', 'المغرب'], ['isha', 'العشاء']];
  /* اسم الصلاة بالعربية افتراضيًا، وبترجمة الواجهة لو اللغة ليست عربية */
  function pName(key) { var l = (window.QI ? QI.lang : 'ar'); return l === 'ar' ? pn(ALERT_AR[key] || key) : T(key); }
  /* مدينة افتراضية معروفة تُعرض باسمها صراحةً (لا تخمين مخفي)، لحد ما نعرف مكان الزائر */
  var DEFAULT_CITY = 'دسوق';
  function defaultCityIx() {
    for (var di = 0; di < CITIES.length; di++) if (CITIES[di][0] === DEFAULT_CITY) return di;
    return 0;
  }
  var cityIx = 0;
  var cityChosen = false;
  var cityAuto = false;   /* true = المدينة جاية من تحديد الموقع أو من الافتراضي، مش اختيار يدوي */

  function cityLoad() {
    /* البداية: المدينة الافتراضية (دسوق) بالاسم الظاهر — العدّاد بيشتغل من أول ثانية بدل ما يفضل فاضي */
    cityIx = defaultCityIx(); cityChosen = true; cityAuto = true;
    try {
      var raw = localStorage.getItem('qapp2.city');
      if (raw !== null) {
        var v = parseInt(raw, 10);
        if (v >= 0 && v < CITIES.length) {
          cityIx = v; cityChosen = true;
          cityAuto = (localStorage.getItem('qapp2.cityauto') === '1');
        }
      }
    } catch (e) {}
  }

  /* مدينة من المنطقة الزمنية للجهاز — تستخدم لما الموقع مرفوض أو مش متاح */
  function tzCityIx() {
    var tz = '';
    try { tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) {}
    var MAP = {
      'Africa/Cairo': DEFAULT_CITY, 'Africa/Alexandria': 'الإسكندرية',
      'Asia/Riyadh': 'الرياض', 'Asia/Dubai': 'دبي', 'Asia/Kuwait': 'الكويت', 'Asia/Qatar': 'الدوحة',
      'Asia/Amman': 'عمّان', 'Asia/Jerusalem': 'القدس', 'Asia/Gaza': 'القدس', 'Asia/Hebron': 'القدس',
      'Asia/Baghdad': 'بغداد', 'Asia/Beirut': 'بيروت', 'Europe/Istanbul': 'إسطنبول',
      'Africa/Khartoum': 'الخرطوم', 'Africa/Tunis': 'تونس', 'Africa/Algiers': 'الجزائر',
      'Africa/Casablanca': 'الرباط', 'Africa/Tripoli': 'طرابلس', 'Africa/Lagos': 'لاغوس',
      'Africa/Nairobi': 'نيروبي', 'Europe/London': 'لندن', 'Europe/Paris': 'باريس',
      'Europe/Berlin': 'برلين', 'America/New_York': 'نيويورك', 'America/Chicago': 'شيكاغو',
      'America/Los_Angeles': 'لوس أنجلوس', 'America/Toronto': 'تورونتو', 'Australia/Sydney': 'سيدني',
      'Asia/Kuala_Lumpur': 'كوالالمبور', 'Asia/Jakarta': 'جاكرتا', 'Asia/Karachi': 'كراتشي',
      'Asia/Dhaka': 'دكا'
    };
    var want = MAP[tz];
    if (want) {
      for (var i = 0; i < CITIES.length; i++) if (CITIES[i][0] === want) return i;
    }
    /* منطقة مش معروفة: أقرب دولة عربية معروفة، وإلا القاهرة */
    if (tz && tz.indexOf('Africa/') === 0) { for (var j = 0; j < CITIES.length; j++) if (CITIES[j][0] === 'القاهرة') return j; }
    return defaultCityIx();
  }
  /* المسافة بالكيلومتر — لاختيار أقرب مدينة لما ييجي تحديد الموقع */
  function havKm(la1, lo1, la2, lo2) {
    var R = 6371, dLa = (la2 - la1) * Math.PI / 180, dLo = (lo2 - lo1) * Math.PI / 180;
    var a = Math.sin(dLa / 2) * Math.sin(dLa / 2) +
      Math.cos(la1 * Math.PI / 180) * Math.cos(la2 * Math.PI / 180) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  /* تحديد الموقع التلقائي: بيشتغل بس لو مفيش اختيار يدوي، وبيغيّر المدينة فورًا من غير سؤال */
  function autoLocate() {
    if (!navigator.geolocation) return;
    var saved = null, auto = null;
    try { saved = localStorage.getItem('qapp2.city'); auto = localStorage.getItem('qapp2.cityauto'); } catch (e) {}
    if (saved !== null && auto !== '1') return;
    function failNoCity() {
      /* مفيش إذن أو فشل التحديد: نختار مدينة من المنطقة الزمنية، والمواقيت تفضل ظاهرة دايمًا */
      try {
        if (cityAuto) {
          cityIx = tzCityIx(); cityChosen = true; cityAuto = true;
          if (typeof renderPray === 'function') renderPray();
          if (typeof renderQibla === 'function') renderQibla();
          if (typeof renderHome === 'function') renderHome();
          if (typeof refreshCityLabels === 'function') refreshCityLabels();
        }
      } catch (e) {}
    }
    function go() {
      try {
        navigator.geolocation.getCurrentPosition(function (pos) {
          try { localStorage.setItem('qapp2.cityauto', '1'); } catch (e) {}
          if (window.QAPP && QAPP.setCityByCoord) QAPP.setCityByCoord(pos.coords.latitude, pos.coords.longitude);
        }, function () { failNoCity(); }, { enableHighAccuracy: false, timeout: 9000, maximumAge: 900000 });
      } catch (e) { failNoCity(); }
    }
    if (navigator.permissions && navigator.permissions.query) {
      try {
        navigator.permissions.query({ name: 'geolocation' }).then(function (p) {
          if (p.state === 'granted' || p.state === 'prompt') go();
          else failNoCity();
        }).catch(function () { go(); });
      } catch (e) { go(); }
    } else {
      /* المتصفح مالوش navigator.permissions: نجرب التحديد على طول بدل ما نسكت */
      go();
    }
  }
  /* الاسم المعروض: لا «دسوق» افتراضية حتى يختار الزائر بنفسه */
  function cityName() { return cityChosen ? clabel(cityIx) : T('pickCity'); }
  function fmt(h, up) {
    /* تقريب لأعلى دقيقة لبدايات الصلوات (حتى لا نصلّي قبل الوقت)، ولأسفل للشروق (نهاية الفجر) */
    var m = (up === false ? Math.floor(h * 60) : Math.ceil(h * 60)) % 1440; if (m < 0) m += 1440;
    var hh = Math.floor(m / 60), mm = m % 60, out;
    if (st.clock === '24') {
      out = '<span class="tm" dir="ltr">' + ar(String(hh)) + ':' + ar((mm < 10 ? '0' : '') + mm) + '</span>';
    } else {
      var h12 = hh % 12; if (h12 === 0) h12 = 12;
      out = '<span class="tm" dir="ltr">' + ar(String(h12)) + ':' + ar((mm < 10 ? '0' : '') + mm) + '</span>' +
        ' <span class="mk">' + (hh < 12 ? T('am') : T('pm')) + '</span>';
    }
    return out;
  }
  /* ---------- التاريخ الهجري (تقويم أم القرى) ---------- */
  function hijriStr(tz) {
    var lang = (window.QI ? QI.lang : 'ar');
    var loc = lang === 'ar' ? 'ar-EG-u-ca-islamic-umalqura-nu-latn' : (lang + '-u-ca-islamic-umalqura');
    try {
      var p = {};
      new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: tz || undefined })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      var y = parseInt(p.year, 10);
      if (!(y > 1400 && y < 1500)) return '';
      var d = parseInt(p.day, 10);
      var s2 = (d || p.day) + ' ' + p.month + ' ' + y;
      if (lang === 'ar') {
        var useAr = !(JSON.parse(localStorage.getItem('qapp2.set') || '{}').digits === 'lat')
          && !(window.QI && QI.lang && QI.lang !== 'ar');
        var dd = useAr ? ar(d || p.day) : String(d || p.day);
        var yy = useAr ? ar(y) : String(y);
        return dd + ' ' + p.month + ' ' + yy + ' هـ';
      }
      return s2 + ' AH';
    } catch (e) { return ''; }
  }

  function clockText(h, up) {
    var m = (up === false ? Math.floor(h * 60) : Math.ceil(h * 60)) % 1440; if (m < 0) m += 1440;
    var hh = Math.floor(m / 60), mm = m % 60;
    if (st.clock === '24') return ar((hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm);
    var h12 = hh % 12; if (h12 === 0) h12 = 12;
    return ar(h12 + ':' + (mm < 10 ? '0' : '') + mm) + ' ' + T(hh < 12 ? 'am' : 'pm');
  }
  function dateLine(tz) {
    var loc = { ar: (st.digits === 'ar' ? 'ar-EG' : 'ar-EG-u-nu-latn'), en: 'en-GB', ur: 'ur-PK', id: 'id-ID', fr: 'fr-FR', tr: 'tr-TR', es: 'es-ES' }[(window.QI ? QI.lang : 'ar')] || 'ar-EG';
    try { return new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: tz || undefined }).format(new Date()).replace(/،/g, ' ').replace(/\s+/g, ' ').trim(); }
    catch (e) { return ''; }
  }
  function renderPray() {
    var c = CITIES[cityIx];
    var now = new Date();
    var mo = methodOpts(cityIx);
    var t = window.QPRAY.times({ lat: c[1], lon: c[2], tz: tzOff(c[3], now), date: now, fajr: mo.fajr, isha: mo.isha, ishaMinutes: mo.ishaMinutes, asrFactor: mo.asrFactor });
    var cur = cityHour(c, now);
    /* تنبيه خطوط العرض العالية: القاعدة الاحتياطية اشتغلت، أو الحساب غير ممكن */
    var hlNote = $('#highLatNote');
    if (hlNote) hlNote.hidden = !(t.highLat || !isFinite(t.fajr) || !isFinite(t.isha));
    if (!cityChosen) {
      var pl0 = $('#prayList'); if (pl0) pl0.innerHTML = '';
      var np0 = $('#nextPray'); if (np0) np0.textContent = T('pickCityHint');
      var dl0 = $('#dateLine'); if (dl0) dl0.textContent = '';
      var ml0 = $('#methLine'); if (ml0) ml0.textContent = '';
      if (hlNote) hlNote.hidden = true;
      return;
    }
    var next = null, i;
    for (i = 0; i < NAMES.length; i++) { if (t[NAMES[i][0]] > cur) { next = { k: NAMES[i][1], key: NAMES[i][0], h: t[NAMES[i][0]] }; break; } }
    var ps = (st.alert && st.alert.ps) || {};
    var BELL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V10a6 6 0 1112 0v6l1.5 2.5H4.5z"/><path d="M10 20.5a2 2 0 004 0"/></svg>';
    var html = '';
    NAMES.forEach(function (p) {
      var h = t[p[0]];
      var cl = next && next.k === p[1] ? 'prow nextrow' : (h <= cur ? 'prow past' : 'prow');
      var bOn = !!st.alert.on && ps[p[0]] !== 0;
      var bell = p[0] === 'sunrise' ? '' : '<button type="button" class="pbell' + (bOn ? ' on' : '') + '" data-p="' + p[0] + '" aria-pressed="' + (bOn ? 'true' : 'false') + '" aria-label="' + pName(p[0]) + '">' + BELL + '</button>';
      html += '<li class="' + cl + '" data-k="' + p[0] + '"><span class="pn">' + pName(p[0]) + '</span><b class="pt">' + fmt(h, p[0] !== 'sunrise') + '</b>' + bell + '</li>';
    });
    var dl = $('#dateLine'); if (dl) { var hj = hijriStr(c[3]); dl.textContent = dateLine(c[3]) + (hj ? ' · ' + hj : ''); }
    var ml = $('#methLine');
    if (ml) {
      var _mk = cityMethod(cityIx), _en = (window.QI && QI.lang !== 'ar');
      ml.textContent = (window.QI ? T('calcMethod') : 'طريقة الحساب:') + ' ' + (_en && METHODS[_mk].en ? METHODS[_mk].en : METHODS[_mk].name) + ' — ' + (window.QI ? T('calcMethodTail') : 'وإن اختلف مسجدك أكثر من دقيقتين فاتبع مسجدك.');
    }
    $('#prayList').innerHTML = html;
    var pm = $('#prayMid');
    if (pm) {
      var nightLen = (24 - t.maghrib) + t.fajr;
      pm.innerHTML = '<div><b>' + T('midNight') + '</b><span>' + fmt((t.maghrib + nightLen / 2) % 24, true) + '</span></div>' +
                     '<div><b>' + T('lastThird') + '</b><span>' + fmt((t.maghrib + nightLen * 2 / 3) % 24, true) + '</span></div>';
      pm.hidden = false;
    }
    var np = $('#nextPray');
    if (next) {
      var mins = Math.max(1, Math.round((next.h - cur) * 60));
      var when;
      var mTxt = numUnit(mins % 60, T('min'), T('mins'), T('min'));
      var hTxt = numUnit(Math.floor(mins / 60), T('hour'), T('hours'), T('hour'));
      if (mins < 60) when = T('remain', { x: numUnit(mins, T('min'), T('mins'), T('min')) });
      else if (mins % 60 === 0) when = T('remain', { x: hTxt });
      else when = T('remain', { x: hTxt + T('and') + mTxt });
      np.innerHTML = '<span class="np1">' + T('nextPray', { n: pName(next.key), t: fmt(next.h, next.key !== 'sunrise') }) + '</span><span class="np2">' + when + '</span>';
    } else np.innerHTML = T('dayOver', { t: fmt(t.fajr) });
  }
  function refreshCityLabels() {
    var sel = $('#citySel'); if (!sel) return;
    [].forEach.call(sel.options, function (o) { o.textContent = clabel(+o.value); });
    var s2 = $('#recSura');
  }
  function buildPray() {
    var sel = $('#citySel');
    sel.innerHTML = (cityChosen ? '' : '<option value="-1" selected>' + T('pickCity') + '</option>') +
      CITIES.map(function (c, i) { return '<option value="' + i + '"' + (cityChosen && i === cityIx ? ' selected' : '') + '>' + clabel(i) + '</option>'; }).join('');
    sel.addEventListener('change', function () {
      if (+sel.value < 0) return;
      cityIx = +sel.value; cityChosen = true; cityAuto = false;
      try { localStorage.setItem('qapp2.city', String(cityIx)); localStorage.removeItem('qapp2.cityauto'); } catch (e) {}
      var ms = $('#methSel'); if (ms) ms.value = cityMethod(cityIx);
      renderPray(); renderQibla();
      if ($('#home') && !$('#home').hidden) renderHome();
    });
    var ms2 = $('#methSel');
    if (ms2) {
      var _en2 = (window.QI && QI.lang !== 'ar');
      ms2.innerHTML = METHOD_ORDER.map(function (k) { return '<option value="' + k + '">' + (_en2 && METHODS[k].en ? METHODS[k].en : METHODS[k].name) + '</option>'; }).join('');
      ms2.value = cityMethod(cityIx);
      ms2.addEventListener('change', function () {
        try { localStorage.setItem('qapp2.method.' + cityIx, ms2.value); } catch (e) {}
        renderPray();
        if ($('#home') && !$('#home').hidden) renderHome();
      });
    }
    cityLoad();
    sel.value = cityChosen ? String(cityIx) : '-1';
    renderPray();
  }
  /* ---------- تنبيه الصلاة ---------- */
  var ALERT_KEY = 'qapp2.alert', ALERTED_KEY = 'qapp2.alerted';
  var ALERT_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var ALERT_AR = { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };

  function alertLoad() {
    try {
      var a = JSON.parse(localStorage.getItem(ALERT_KEY) || '{}');
      st.alert.on = !!a.on;
      st.alert.adv = (a.adv === 5 || a.adv === 10 || a.adv === 15) ? a.adv : 0;
      st.alert.adhan = !!a.adhan;
      st.alert.adhanId = (a.adhanId >= 1 && a.adhanId <= 4) ? +a.adhanId : 4;
      var ps = (a.ps && typeof a.ps === 'object') ? a.ps : {};
      st.alert.ps = {};
      ALERT_KEYS.forEach(function (k) { st.alert.ps[k] = (ps[k] === 0) ? 0 : 1; });
    } catch (e) {}
  }
  function alertSave() { try { localStorage.setItem(ALERT_KEY, JSON.stringify(st.alert)); } catch (e) {} }
  function notifyState() { return (typeof Notification === 'undefined') ? 'none' : Notification.permission; }
  function notifyOk() { return notifyState() === 'granted'; }

  function alertApply() {
    var t = $('#alertToggle');
    if (t) { t.setAttribute('aria-pressed', st.alert.on ? 'true' : 'false'); t.textContent = st.alert.on ? T('on') : T('off'); }
    var seg = $('#alertSeg');
    if (seg) [].forEach.call(seg.querySelectorAll('button'), function (b) {
      var adv = +b.getAttribute('data-adv');
      b.classList.toggle('on', adv === st.alert.adv);
      if (adv > 0) b.textContent = ar(adv) + ' ' + T('dShort');
    });
    var at = $('#adhanToggle');
    if (at) { at.setAttribute('aria-pressed', st.alert.adhan ? 'true' : 'false'); at.textContent = st.alert.adhan ? T('on') : T('off'); }
    var ab = $('#adhanTestBtn');
    if (ab) ab.textContent = adhanPlaying() ? T('adhanStop') : T('adhanPlay');
    var segA = $('#adhanSeg');
    if (segA) [].forEach.call(segA.querySelectorAll('button'), function (b) {
      b.classList.toggle('on', (+b.getAttribute('data-adhan')) === (+st.alert.adhanId || 4));
    });
    adhanSetLic();
    var n = $('#alertNote');
    if (n) n.textContent = notifyState() === 'denied' ? T('alertNoteDenied') : T('alertNote');
  }

  /* ---------- صوت الأذان ---------- */
  var ADHAN_REMOTE = new URL('./', document.baseURI).href;  /* نفس الأصل: ملفات الأذان من الموقع مباشرة، مش من Worker ممكن يرجع 1027 */
  var ADHAN_CACHE = 'qapp2-adhan-v1';
  var ADHAN_BUNDLED = 4;
  var ADHAN_LIST = [
    { id: 1, file: 'audio/adhan-1.mp3', lic: 'adhanLic1' },
    { id: 2, file: 'audio/adhan-2.mp3', lic: 'adhanLic2' },
    { id: 3, file: 'audio/adhan-3.mp3', lic: 'adhanLic3' },
    { id: 4, file: 'audio/adhan-4.mp3', lic: 'adhanLic4' }
  ];
  var adhanEl = null, adhanUrls = {}, adhanDl = {};

  function adhanById(id) {
    for (var i = 0; i < ADHAN_LIST.length; i++) if (ADHAN_LIST[i].id === id) return ADHAN_LIST[i];
    return ADHAN_LIST[ADHAN_BUNDLED - 1];
  }
  function adhanCur() { return adhanById(+st.alert.adhanId || ADHAN_BUNDLED); }
  function adhanObj() {
    if (!adhanEl) {
      adhanEl = new Audio();
      adhanEl.preload = 'auto';
      adhanEl.addEventListener('ended', function () { adhanApplyBtns(); });
      adhanEl.addEventListener('pause', function () { adhanApplyBtns(); });
    }
    return adhanEl;
  }
  function adhanPlaying() { return !!(adhanEl && !adhanEl.paused && !adhanEl.ended); }
  function adhanApplyBtns() {
    var ab = $('#adhanTestBtn');
    if (ab) ab.textContent = adhanPlaying() ? T('adhanStop') : T('adhanPlay');
  }
  function adhanStatus(msg) {
    var el = $('#adhanStatus');
    if (!el) return;
    if (msg) { el.textContent = msg; el.hidden = false; } else { el.hidden = true; }
  }
  function adhanSetLic() {
    var el = $('#adhanLic');
    if (el) el.textContent = T(adhanCur().lic);
  }
  /* الملفات ١–٣ ليست داخل التطبيق: تُنزَّل أول مرة ثم تبقى في الكاش */
  function adhanPrepare(id, cb) {
    var it = adhanById(id);
    if (id === ADHAN_BUNDLED) { cb(it.file); return; }
    if (adhanUrls[id]) { cb(adhanUrls[id]); return; }
    if (!window.fetch || !window.caches || !window.URL || !URL.createObjectURL) { cb(null); return; }
    var url = ADHAN_REMOTE + it.file;
    var ok = function (b) { var u = URL.createObjectURL(b); adhanUrls[id] = u; adhanStatus(T('adhanDlOk')); cb(u); };
    var fromCache = function () {
      return caches.open(ADHAN_CACHE)
        .then(function (c) { return c.match(url); })
        .then(function (r) { if (!r) throw new Error('miss'); return r.blob(); });
    };
    var fromNet = function () {
      adhanDl[id] = true;
      adhanStatus(T('adhanDl'));
      fetch(url).then(function (r) {
        if (!r || !r.ok) throw new Error('http');
        var cp = r.clone();
        return caches.open(ADHAN_CACHE).then(function (c) { return c.put(url, cp); }).then(function () { return r.blob(); });
      }).then(function (b) { adhanDl[id] = false; ok(b); })
        .catch(function () { adhanDl[id] = false; adhanStatus(T('adhanDlFail')); cb(null); });
    };
    fromCache().then(ok).catch(fromNet);
  }
  function adhanPlay() {
    var it = adhanCur();
    adhanPrepare(it.id, function (u) {
      var a = adhanObj();
      if (!u) { a.src = adhanById(ADHAN_BUNDLED).file; adhanStatus(T('adhanFallback')); }
      else { a.src = u; }
      try {
        a.currentTime = 0;
        var p = a.play();
        if (p && p.catch) p.catch(function () {});
      } catch (e) {}
      adhanApplyBtns();
    });
    adhanApplyBtns();
  }
  function adhanStop() {
    try { if (adhanEl) { adhanEl.pause(); adhanEl.currentTime = 0; } } catch (e) {}
    adhanApplyBtns();
  }
  function adhanPick(id) {
    st.alert.adhanId = id;
    alertSave();
    alertApply();
    adhanStop();
    adhanStatus('');
    if (id !== ADHAN_BUNDLED) adhanPrepare(id, function () {});
  }

  function pushNotify(title, body) {
    if (!notifyOk()) return false;
    var opt = { body: body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'qapp2-prayer', dir: 'rtl', lang: 'ar' };
    var plain = function () { try { new Notification(title, opt); } catch (e) {} };
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration().then(function (reg) {
          if (reg && reg.showNotification) { try { reg.showNotification(title, opt); return; } catch (e) {} }
          plain();
        }).catch(plain);
        return true;
      }
    } catch (e) {}
    try { new Notification(title, opt); return true; } catch (e) { return false; }
  }

  function showAlertBar(txt) {
    var b = $('#alertBar'), t = $('#alertText');
    if (!b || !t) return;
    t.textContent = txt;
    b.hidden = false;
    try { if (navigator.vibrate) navigator.vibrate([180, 90, 180]); } catch (e) {}
  }

  function alertTick() {
    if (!cityChosen) return;
    if (!st.alert.on && !st.alert.adhan) return;
    var c = CITIES[cityIx], now = new Date(), mo = methodOpts(cityIx);
    var t = window.QPRAY.times({ lat: c[1], lon: c[2], tz: tzOff(c[3], now), date: now,
      fajr: mo.fajr, isha: mo.isha, ishaMinutes: mo.ishaMinutes, asrFactor: mo.asrFactor });
    var cur = cityHour(c, now), today = todayStr(), fired, dirty = false;
    try { fired = JSON.parse(localStorage.getItem(ALERTED_KEY) || '{}'); } catch (e) { fired = {}; }
    if (!fired || fired.d !== today) { fired = { d: today, k: [], a: [] }; dirty = true; }
    if (!fired.k) fired.k = [];
    if (!fired.a) fired.a = [];
    /* الأذان: يُشغَّل مع دخول الوقت نفسه، لا قبله */
    var psOn = function (k) { return !(st.alert && st.alert.ps && st.alert.ps[k] === 0); };
    if (st.alert.adhan) {
      for (var j = 0; j < ALERT_KEYS.length; j++) {
        var kk = ALERT_KEYS[j];
        if (fired.a.indexOf(kk) >= 0 || !psOn(kk)) continue;
        var s0 = (cur - t[kk]) * 60;
        if (s0 < 0 || s0 > 6) continue;
        fired.a.push(kk); dirty = true;
        adhanPlay();
        showAlertBar(T('adhanBar', { n: pn(ALERT_AR[kk]) }));
        break;
      }
    }
    /* التنبيه: قبل الوقت بمقدار الإعداد أو معه */
    if (st.alert.on) {
      for (var i = 0; i < ALERT_KEYS.length; i++) {
        var k = ALERT_KEYS[i];
        if (fired.k.indexOf(k) >= 0 || !psOn(k)) continue;
        var target = t[k] - st.alert.adv / 60;
        var since = (cur - target) * 60;
        if (since < 0 || since > 6) continue;
        fired.k.push(k); dirty = true;
        var nm = pn(ALERT_AR[k]);
        var body = T('alertBody', { n: nm, t: clockText(t[k]), c: clabel(cityIx) });
        if (st.alert.adv > 0) body += ' · ' + T('alertBeforeMin', { x: ar(st.alert.adv) });
        pushNotify(T('alertTitle', { n: nm }), body);
        showAlertBar(body);
        break;
      }
    }
    if (dirty) { try { localStorage.setItem(ALERTED_KEY, JSON.stringify(fired)); } catch (e) {} }
  }
  function alertStart() {
    alertTick();
    setInterval(alertTick, 20000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) alertTick(); });
  }

  function renderQibla() {
    var c = CITIES[cityIx];
    /* لا مدينة مختارة: لا زاوية ولا سهم */
    if (!cityChosen) {
      var d0 = $('#qdial'); if (d0) d0.style.visibility = 'hidden';
      $('#qdeg').textContent = T('pickCityHint');
      return;
    }
    var d1 = $('#qdial'); if (d1) d1.style.visibility = '';
    var deg = window.QPRAY.qibla(c[1], c[2]);
    $('#qdeg').textContent = T('qiblaDeg', { d: ar(Math.round(deg)), c: cityName() });
    var a = $('#qdial').querySelector('.qarrow');
    if (a) a.style.transform = 'rotate(' + deg + 'deg)';
  }

  /* ---------- ورد اليوم ---------- */
  function todayStr() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function wardRange() {
    var a = st.ward.start, b = Math.min(AY.length - 1, a + st.ward.size - 1);
    return { a: a, b: b };
  }
  function renderWard() {
    if (!AY.length) {
      var waiting = 'يظهر نطاق الورد بعد تحميل نص المصحف عند فتحه.';
      var we = $('#wardText'); if (we) we.textContent = waiting;
      var wh = $('#hWard'); if (wh) wh.textContent = waiting;
      var wb = $('#wardOpen'); if (wb) wb.disabled = false;
      return;
    }
    var r = wardRange(), done = st.ward.last === todayStr();
    var wAr = !window.QI || QI.lang === 'ar';
    var sN = function (n) { return wAr ? SURAS[n - 1].name : (SURAS[n - 1].en || SURAS[n - 1].name); };
    var from = sN(AY[r.a][0]) + ' ' + ar(AY[r.a][1]);
    var to = sN(AY[r.b][0]) + ' ' + ar(AY[r.b][1]);
    var hasWard = Boolean(st.ward.started) && st.ward.size > 0 && r.b >= r.a;
    var l1, l2 = '';
    if (hasWard) {
      l1 = T('wardToday', { n: '<b class="wnum">' + ar(st.ward.size) + '</b>' });
      l2 = T('wardRange', { f: from, t: to });
      if (done) l2 += T('wardDoneToday');
      if (st.ward.streak) l2 += T('streak', { n: ar(st.ward.streak) });
    } else {
      l1 = T('wardEmpty');
    }
    var el = $('#wardText');
    if (el) el.innerHTML = '<span class="wl">' + l1 + '</span><span class="wl">' + l2 + '</span>';
    var b = $('#wardDone'); if (b) { b.disabled = done; b.hidden = !hasWard; b.textContent = done ? T('wardDoneOk') : T('wardDone'); }
    var hw = $('#hWard');
    if (hw) hw.innerHTML = '<span class="wl">' + l1 + '</span><span class="wl">' + l2 + '</span>';
    var hb = $('#hWardDone'); if (hb) { hb.disabled = done; hb.hidden = !hasWard; hb.textContent = done ? T('wardDoneOk') : T('wardDone'); }
  }

  /* ---------- التفسير ---------- */
  var TAF = null, tafP = null;
  var ASB = null, asbP = null;
  function loadTaf() {
    if (!tafP) tafP = loadJSON('data/tafsir.json').then(function (d) {
      TAF = {}; (d || []).forEach(function (x) { TAF[x[0] + ':' + x[1]] = x[2]; }); return TAF;
    });
    return tafP;
  }
  function loadAsb() {
    if (!asbP) asbP = loadJSON('data/asbab.json').then(function (d) {
      ASB = {}; (d || []).forEach(function (x) { ASB[x[0] + ':' + x[1]] = x[2]; }); return ASB;
    });
    return asbP;
  }
  function openTafsir(g) {
    if (!AY.length) { ensureQuran().then(function () { openTafsir(g); }); return; }
    var s = AY[g][0], a = AY[g][1];
    var mb = document.getElementById('tafMutBtn');
    if (mb) mb.setAttribute('data-g', String(g));
    $('#tafTitle').textContent = T('tafTitle') + ' — ' + SURAS[s - 1].name + ' ' + ar(a);
    $('#tafAyah').textContent = ayahDisplay(g);
    $('#tafText').textContent = '…';
    openOnly('#tafSheet');
    var aw = $('#asbabWrap'), at = $('#asbabText');
    if (aw) { aw.hidden = true; if (at) at.textContent = ''; }
    loadTaf().then(function (t) {
      $('#tafText').textContent = t[s + ':' + a] || T('tafMissing');
    }).catch(function () { $('#tafText').textContent = T('tafFail'); });
    var moreBtn = $('#asbabMore');
    if (moreBtn) { moreBtn.hidden = true; moreBtn.textContent = T('asbabMore'); }
    loadAsb().then(function (m) {
      var v = m[s + ':' + a];
      if (!v || !aw || !at) return;
      at.textContent = v.replace(/﴿/g, '(').replace(/﴾/g, ')');
      aw.hidden = false;
      if (moreBtn) {
        if (v.length > 700) { at.classList.add('clamped'); moreBtn.hidden = false; }
        else { at.classList.remove('clamped'); moreBtn.hidden = true; }
      }
    }).catch(function () {});
    if (moreBtn && !moreBtn._bound) {
      moreBtn._bound = true;
      moreBtn.addEventListener('click', function () {
        var on = at.classList.toggle('clamped');
        moreBtn.textContent = T(on ? 'asbabMore' : 'asbabLess');
      });
    }
  }

  /* ---------- البحث ---------- */
  var NORM = null;
  function norm(s) {
    return s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/ا/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function buildNorm() { if (!NORM) NORM = AY.map(function (x) { return norm(x[2]); }); }
  function runSearch(q) {
    if (!AY.length) {
      $('#qInfo').textContent = 'جارٍ تحميل نص المصحف لبدء البحث…';
      ensureQuran().then(function () { runSearch(q); }).catch(function () {
        $('#qInfo').textContent = 'تعذّر تحميل نص المصحف. أعد المحاولة بعد التحقق من الاتصال.';
      });
      return;
    }
    var nq = norm(q);
    if (nq.length < 2) { $('#qInfo').textContent = T('searchMin'); $('#qList').innerHTML = ''; return; }
    buildNorm();
    var out = [], i;
    for (i = 0; i < NORM.length && out.length < 60; i++) if (NORM[i].indexOf(nq) >= 0) out.push(i);
    $('#qInfo').textContent = out.length ? T('searchRes', { n: ar(out.length), more: out.length >= 60 ? T('searchMore') : '' }) : T('searchNone');
    var html = '';
    out.forEach(function (g) {
      var s = AY[g][0], a = AY[g][1], t = AY[g][2];
      var cut = t.length > 130 ? t.slice(0, 130) + '…' : t;
      html += '<li class="qhit" data-i="' + g + '"><span class="sn">' + SURAS[s - 1].name + ' — آية ' + ar(a) +
        '</span><span class="qt">' + cut + '</span></li>';
    });
    $('#qList').innerHTML = html;
  }

  /* ٢٦ ديسمبر ٢٠٢٦: تاب «المزيد» و«القبلة» بيفتحوا شيت من غير ما ياخدوا حالة التفعيل —
     الشيت بيفضل مضوّي على التاب الغلط. بنسجّل الشاشة الحقيقية ونرجّع التفعيل عليها. */
  var curView = 'home';
  function markTabs(v) {
    document.querySelectorAll('#tabs .tab').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-view') === v);
    });
  }
  function closeAll() {
    var kids = $('#kidsSheet');
    if (kids && !kids.hidden && window.QKIDS) QKIDS.close();
    var tsm = $('#tsmSheet');
    if (tsm && !tsm.hidden && window.QTSIM) QTSIM.close();
    document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
    markTabs(curView);
  }
  function openOnly(q) { closeAll(); $(q).hidden = false; }

  function wire() {
    $('#btnIndex').addEventListener('click', function () { buildIndex(); openOnly('#indexSheet'); });
    $('#btnSet').addEventListener('click', function () { openOnly('#setSheet'); });
    document.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeAll); });
    document.querySelectorAll('.sheet').forEach(function (s) {
      s.addEventListener('click', function (e) { if (e.target === s) closeAll(); });
    });
    $('#reader').addEventListener('click', function (e) {
      var p = e.target.closest('.ayah'); if (!p) return;
      openTafsir(+p.getAttribute('data-i'));
    });
    /* من التفسير إلى المتشابهات لنفس الآية */
    var tafB = document.getElementById('tafMutBtn');
    if (tafB) tafB.addEventListener('click', function () {
      var g = +tafB.getAttribute('data-g');
      if (window.QMUT && window.QMUT.openAt) { closeAll(); window.QMUT.openAt(g, g); }
    });
    $('#btnPray').addEventListener('click', function () { renderPray(); openOnly('#praySheet'); });
    $('#btnQibla').addEventListener('click', function () { renderQibla(); openOnly('#qiblaSheet'); });
    $('#wardOpen').addEventListener('click', function () {
      ensureQuran().then(function () {
        if (!st.ward.started) { st.ward.started = true; save(); renderWard(); }
        var r = wardRange();
        goAyah(AY[r.a][0], AY[r.a][1]);
      });
    });
    $('#wardDone').addEventListener('click', function () {
      if (!AY.length) { ensureQuran().then(function () { $('#wardDone').click(); }); return; }
      var t = todayStr();
      if (st.ward.last === t) return;
      var y = new Date(); y.setDate(y.getDate() - 1);
      var ys = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
      st.ward.streak = (st.ward.last === ys ? st.ward.streak : 0) + 1;
      st.ward.last = t;
      st.ward.start = Math.min(AY.length - 1, st.ward.start + st.ward.size);
      save(); renderWard();
    });
    $('#btnSearch').addEventListener('click', function () { openOnly('#searchSheet'); $('#q').focus(); });
    $('#qGo').addEventListener('click', function () { runSearch($('#q').value || ''); });
    $('#q').addEventListener('keydown', function (e) { if (e.key === 'Enter') runSearch($('#q').value || ''); });
    $('#qList').addEventListener('click', function (e) {
      var li = e.target.closest('.qhit'); if (!li) return;
      var g = +li.getAttribute('data-i');
      goAyah(AY[g][0], AY[g][1]);
    });
    $('#prevPage').addEventListener('click', function () { goPage(st.page - 1); });
    $('#nextPage').addEventListener('click', function () { goPage(st.page + 1); });
    $('#jumpGo').addEventListener('click', function () {
      var v = ($('#jumpInput').value || '').trim().replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); }).replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
      var m = v.match(/^(\d{1,3})\s*[:،\/]\s*(\d{1,3})$/);
      var ok = false;
      if (m) ok = goAyah(+m[1], +m[2]);
      else if (/^\d{1,3}$/.test(v)) { var n = +v; if (n <= 114) ok = goAyah(n, 1); else if (n <= 604) { goPage(n); ok = true; } }
      if (!ok) { $('#jumpInput').value = ''; $('#jumpInput').placeholder = T('jumpBad'); }
      else $('#jumpInput').value = '';
    });
  }

  function wireGuide() {
    var modal = $('#guideDialog');
    if (!modal || typeof modal.showModal !== 'function') return false;
    var step = 1;
    var next = $('#guideNext'), back = $('#guideBack'), title = $('#guideTitle');
    function paint() {
      $('#guideStep').textContent = T('guideStep', { n: (!window.QI || QI.lang === 'ar') ? ['', 'الأولى', 'الثانية', 'الثالثة'][step] : step });
      title.textContent = T('guideTitle' + step);
      $('#guideBody').textContent = T('guideBody' + step);
      next.textContent = T(step === 3 ? 'guideOpen' : 'guideNext');
      back.hidden = step === 1;
      title.focus();
    }
    function show() { if (!modal.open) { step = 1; modal.show(); paint(); } }
    function finish(read) {
      try { localStorage.setItem(GUIDE_KEY, '1'); } catch (e) {}
      modal.close();
      if (read) { $('#hResumeBtn').click(); $('#reader').focus(); }
    }
    next.addEventListener('click', function () { if (step === 3) finish(true); else { step++; paint(); } });
    back.addEventListener('click', function () { if (step > 1) { step--; paint(); } });
    $('#guideSkip').addEventListener('click', function () { finish(false); });
    $('#guideReplay').addEventListener('click', show);
    modal.addEventListener('cancel', function (e) { e.preventDefault(); finish(false); });
    document.addEventListener('qi18n', function () { if (modal.open) paint(); });
    window.qGuideShow = function () { if (offerGuide) show(); };
    var frDone = false;
    try { frDone = localStorage.getItem('fr_v1') === '1'; } catch (e) {}
    if (offerGuide && (frDone || window.__frDone)) show();
    return offerGuide;
  }

  function boot(meta) {
    SURAS = meta.suras; PAGES = meta.pages;
    PSTART = PAGES.map(function (p) { return gidx(p.s, p.a); });
    buildJuz();
    window.QSURAS = SURAS; window.AYTEXT = []; window.QPAGES = PAGES;
    window.qGoAyah = goAyah; window.qGoPage = goPage; window.showView = showView;
    load(); cityLoad(); buildIndex(); buildSettings(); buildPray(); wire(); applyLook(); renderWard(); wireHome(); showView('home'); autoLocate();
    var guided = wireGuide();
    if (!guided && !cityChosen) {
      try { if (localStorage.getItem(GUIDE_KEY) !== '1') openOnly('#praySheet'); } catch (e) {}
    }
    digitsFollowLang(); alertLoad(); tasbihLoad(); qadaLoad(); alertApply(); renderTasbih(); wireExtras(); wireQada(); wireFasting(); wireAsma(); wireBackup(); layoutTabs(); alertStart();
    document.body.setAttribute('data-ready', '1');
  }

  /* اقرا من الجهاز الأول (لو المستخدم نزّل النصوص)، وإلا من الشبكة */
  function loadJSON(u) {
    var p = (window.QSTORE && window.QSTORE.json) ? window.QSTORE.json(u) : Promise.resolve(null);
    return p.then(function (v) {
      if (v) return v;
      return fetch(u).then(function (r) { return r.json(); });
    });
  }

  /* نص المصحف لا يُحمّل عند فتح التطبيق؛ يُجلب مرة واحدة عند أول فتح للقارئ/ميزة تعتمد على الآيات. */
  var quranP = null;
  function ensureQuran() {
    if (AY.length) return Promise.resolve(AY);
    if (!quranP) {
      quranP = loadJSON('data/quran.json').then(function (data) {
        if (!data || !Array.isArray(data) || !data.length) throw new Error('Quran payload is invalid');
        AY = (Array.isArray(data[0]) && Array.isArray(data[0][0])) ? data[0] : data;
        if (!Array.isArray(AY[0]) || AY[0].length < 3) throw new Error('Quran payload is invalid');
        window.AYTEXT = AY.map(function (x) { return x[2]; });
        buildJuz();
        renderWard();
        renderHome();
        if (navigator.storage && navigator.storage.persist) {
          setTimeout(function () { try { navigator.storage.persist(); } catch (e) {} }, 1200);
        }
        return AY;
      }).catch(function (err) {
        quranP = null;
        throw err;
      });
    }
    return quranP;
  }

  /* بيانات الفهرس الخفيفة تكفي لعرض الصفحة الرئيسية؛ لا تحتوي نص المصحف. */
  var metaP = new Promise(function (resolve) {
    function go() {
      loadJSON('data/meta.json')
        .then(resolve).catch(function () { resolve(null); });
    }
    if (document.readyState === 'complete') setTimeout(go, 80);
    else window.addEventListener('load', function () { setTimeout(go, 80); });
  });
  metaP.then(function (meta) {
    if (!meta || !Array.isArray(meta.suras) || !Array.isArray(meta.pages)) {
      $('#reader').innerHTML = '<p class="note">' + T('failLoad') + '</p>';
      return;
    }
    boot(meta);
  }).catch(function () {
    $('#reader').innerHTML = '<p class="note">' + T('failLoad') + '</p>';
  });

  /* ---------- الشاشة الرئيسية ---------- */
  var homeTimer = null;
  function homeTimes() {
    var c = CITIES[cityIx];
    var now = new Date(), mo = methodOpts(cityIx);
    return window.QPRAY.times({ lat: c[1], lon: c[2], tz: tzOff(c[3], now), date: now, fajr: mo.fajr, isha: mo.isha, ishaMinutes: mo.ishaMinutes, asrFactor: mo.asrFactor });
  }
  function homeNext(t) {
    var cur = cityHour(CITIES[cityIx], new Date());
    for (var i = 0; i < NAMES.length; i++) if (t[NAMES[i][0]] > cur) return { k: NAMES[i][1], key: NAMES[i][0], h: t[NAMES[i][0]], cur: cur };
    return { k: null, h: null, cur: cur };
  }
  function homeCurPrayer(t) {
    var cur = cityHour(CITIES[cityIx], new Date()), last = null;
    /* الفترة الحالية: من شروق الشمس إلى الظهر هي فترة الضحى، لا الفجر */
    if (cur >= t.sunrise && cur < t.dhuhr) {
      return { key: 'afterSunrise' };
    }
    for (var i = 0; i < NAMES.length; i++) {
      if (NAMES[i][0] === 'sunrise') continue;
      if (t[NAMES[i][0]] <= cur) last = { k: NAMES[i][1], key: NAMES[i][0], h: t[NAMES[i][0]] };
    }
    return last;
  }
  function paintCurPrayer() {
    var el = $('#hCur'); if (!el) return;
    if (!cityChosen) { el.hidden = true; el.textContent = ''; return; }
    var cp = homeCurPrayer(homeTimes());
    if (cp) {
      if (cp.key === 'afterSunrise') el.textContent = T('afterSunrise');
      else el.innerHTML = T('curPray', { n: pName(cp.key), t: fmt(cp.h, true) });
      el.hidden = false;
    }
    else { el.hidden = true; el.textContent = ''; }
  }
  function tickHome() {
    var el = $('#hCount'); if (!el) return;
    if (!cityChosen) {
      /* لا مدينة مختارة: لا عدّاد ولا صلاة حالية على مدينة افتراضية */
      el.textContent = '--:--:--';
      var c0 = $('#hCur'); if (c0) { c0.hidden = true; c0.textContent = ''; }
      return;
    }
    paintCurPrayer();
    var ht = homeTimes(), nx = homeNext(ht);
    var secs;
    if (!nx.k) secs = Math.max(0, Math.round(((24 - nx.cur) + ht.fajr) * 3600));
    else secs = Math.max(0, Math.round((nx.h - nx.cur) * 3600));
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var hh = Math.floor(secs / 3600);
    var mm = Math.floor((secs % 3600) / 60), ss = p2(secs % 60);
    el.textContent = ar(hh > 0 ? hh + ':' + p2(mm) + ':' + ss : mm + ':' + ss);
  }
  function renderHome() {
    if (!$('#home')) return;
    var t = homeTimes(), nx = homeNext(t);
    var hcn = $('#hCityName'); if (hcn) hcn.textContent = cityName(); else $('#hCity').textContent = cityName();
    $('#hDate').textContent = dateLine(CITIES[cityIx][3]);
    var hjS = hijriStr(CITIES[cityIx][3]), hEl = $('#hHijri');
    if (hEl) { hEl.textContent = hjS; hEl.hidden = !hjS; }
    if (!cityChosen) {
      $('#hNext').textContent = T('pickCityHint');
      $('#hTimes').innerHTML = '';
    } else {
    $('#hNext').innerHTML = nx.k ? T('nextPray', { n: pName(nx.key), t: fmt(nx.h, nx.key !== 'sunrise') }) : T('dayOver', { t: fmt(t.fajr) });
    $('#hTimes').innerHTML = NAMES.map(function (p) {
      var on = nx.k === p[1] ? ' on' : '';
      return '<span class="ht' + on + '"><i>' + pName(p[0]) + '</i><b>' + fmt(t[p[0]], p[0] !== 'sunrise') + '</b></span>';
    }).join('');
    }
    var pg = Math.min(604, Math.max(1, st.page));
    var su = SURAS[PAGES[pg - 1].s - 1];
    var sname = (!window.QI || QI.lang === 'ar' || !su.en) ? su.name : su.en;
    var jzH = jzOf(gidx(PAGES[pg - 1].s, PAGES[pg - 1].a));
    $('#hResume').textContent = T('sura') + ' ' + sname + ' — ' + T('pageOf', { p: ar(pg), t: ar(604) }) + (jzH ? '\u00A0·\u00A0' + jzLabel(jzH) : '');
    var aotd = $('#hAyah');
    if (aotd && AY.length) {
      var day = Math.floor(Date.now() / 86400000);
      var gi = (day * 37) % AY.length;
      aotd.innerHTML = '<p class="hayahline">' + AY[gi][2] + ' <span class="num">' + T('ayahNumber', {n:ar(AY[gi][1])}) + '</span></p><i>' + T('sura') + ' ' + ((window.QI && QI.lang && QI.lang !== 'ar' && SURAS[AY[gi][0] - 1].en) ? SURAS[AY[gi][0] - 1].en : SURAS[AY[gi][0] - 1].name) + '</i>';
      var ab = $('#hAyahBtn');
      if (ab) { ab.onclick = function () { goAyah(AY[gi][0], AY[gi][1]); }; }
    }
    var ks = $('#hKidsStars');
    if (ks) {
      var ktot = 0;
      try { var kd = JSON.parse(localStorage.getItem('qapp2.kids') || '{}'); var kk; for (kk in (kd.s || {})) ktot += (kd.s[kk].stars || 0); } catch (e) {}
      ks.textContent = ktot ? T('starsCount', {n: ar(ktot)}) : '★';
      if (ktot) { ks.removeAttribute('aria-hidden'); ks.setAttribute('aria-label', ar(ktot) + ((!window.QI || QI.lang === 'ar') ? ' من النجوم' : ' stars')); }
      else { ks.setAttribute('aria-hidden', 'true'); ks.removeAttribute('aria-label'); }
    }
    tickHome();
  }
  function showView(v) {
    if (v === 'qibla') { renderQibla(); openOnly('#qiblaSheet'); markTabs('qibla'); return; }
    if (v === 'more') { openOnly('#moreSheet'); markTabs('more'); return; }
    var home = $('#home'), reader = $('#reader'), bar = $('.bar'), foot = $('.foot');
    closeAll();
    var isHome = v === 'home';
    if (home) home.hidden = !isHome;
    if (reader) reader.hidden = isHome;
    if (bar) bar.hidden = isHome;
    if (foot) foot.hidden = false;
    document.querySelectorAll('.links').forEach(function (x) { x.hidden = isHome; });
    curView = v;
    markTabs(v);
    if (isHome) {
      renderHome();
      if (!homeTimer) homeTimer = setInterval(tickHome, 1000);
    } else {
      if (homeTimer) { clearInterval(homeTimer); homeTimer = null; }
      window.scrollTo(0, 0);
      if (v === 'reader') renderPage();
    }
  }
  var tabsAnchor = null;
  function layoutTabs() {
    var tabs = document.getElementById('tabs'), hdr = document.querySelector('.hdr');
    if (!tabs || !hdr) return;
    if (!tabsAnchor) {
      tabsAnchor = document.createElement('div');
      tabsAnchor.id = 'tabsAnchor';
      tabs.parentNode.insertBefore(tabsAnchor, tabs);
    }
    if (tabs.previousElementSibling !== hdr) hdr.parentNode.insertBefore(tabs, hdr.nextSibling);
    document.documentElement.style.setProperty('--hdrH', hdr.offsetHeight + 'px');
  }
  window.addEventListener('resize', layoutTabs);
  window.addEventListener('orientationchange', layoutTabs);
  function wireHome() {
    if (!$('#home')) return;
    var map = { index: '#btnIndex', search: '#btnSearch', qibla: '#btnQibla', adhkar: '#btnAdhkar',
      hifz: '#btnHifz', recite: '#btnRecite', pray: '#btnPray', set: '#btnSet' };
    document.querySelectorAll('[data-go]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-go');
        if (k === 'tasbih') { openTasbih(); return; }
        if (k === 'asma') { openAsma(); return; }
        if (k === 'qada') { openQada(); return; }
        if (k === 'fasting') { openFasting(); return; }
        var x = map[k]; if (x) $(x).click();
      });
    });

    document.querySelectorAll('[data-more]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-more');
        if (k === 'tasbih') { openTasbih(); return; }
        if (k === 'asma') { openAsma(); return; }
        if (k === 'qada') { openQada(); return; }
        if (k === 'fasting') { openFasting(); return; }
        if (k === 'src') { openOnly('#srcSheet'); return; }
        if (k === 'quiz') { openOnly('#quizSheet'); return; }
        if (k === 'tsm') { openOnly('#tsmSheet'); if (window.QTSIM) QTSIM.open(); return; }
        if (k === 'kids') { openOnly('#kidsSheet'); if (window.QKIDS) QKIDS.open(); return; }
        if (k === 'dl') { openOnly('#dlSheet'); if (window.QDL) QDL.open(); return; }
        if (k === 'mut') { openOnly('#mutSheet'); if (window.QMUT) QMUT.open(); return; }
        if (k === 'mem') { openOnly('#memSheet'); if (window.QMEM) QMEM.refresh(); return; }
        var x = map[k]; if (x) $(x).click();
      });
    });
    document.querySelectorAll('#tabs .tab').forEach(function (b) {
      b.addEventListener('click', function () { showView(b.getAttribute('data-view')); });
    });
    var rb = $('#hResumeBtn'); if (rb) rb.addEventListener('click', function () { showView('reader'); goPage(st.page); });
    var kb = $('#hKidsBtn'); if (kb) kb.addEventListener('click', function () { openOnly('#kidsSheet'); if (window.QKIDS) QKIDS.open(); });
    var ig = $('#installGo'); if (ig) ig.addEventListener('click', function () { closeAll(); var t = $('#installSec'); if (t && t.scrollIntoView) t.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    var pb = $('#hPrayBtn'); if (pb) pb.addEventListener('click', function () { renderPray(); openOnly('#praySheet'); });
    var wo = $('#hWardOpen'); if (wo) wo.addEventListener('click', function () { $('#wardOpen').click(); });
    var wd = $('#hWardDone'); if (wd) wd.addEventListener('click', function () { $('#wardDone').click(); });
    var g = $('#hGuide');
    try { if (g && localStorage.getItem('qapp2.guide') === 'off') g.hidden = true; } catch (e) {}
    var gx = $('#hGuideX');
    if (gx) gx.addEventListener('click', function () {
      if (g) g.hidden = true;
      try { localStorage.setItem('qapp2.guide', 'off'); } catch (e) {}
    });
  }

  /* ---------- المسبحة ---------- */
  var TASBIH_KEY = 'qapp2.tasbih', TASBIH_TARGET = 33;
  /* علامات العزل Bidi كانت تظهر مربعًا في بعض الخطوط العربية؛ الأرقام هنا
     عربية-هندية داخل نص عربي، فلا حاجة للعزل */
  function iso(s) { return s; }
  function tasbihLoad() {
    try {
      var t = JSON.parse(localStorage.getItem(TASBIH_KEY) || '{}');
      if (t.dk >= 0 && t.dk <= 2) st.tasbih.dk = +t.dk;
      if (t.count >= 0 && t.count <= TASBIH_TARGET) st.tasbih.count = +t.count;
      if (t.round > 0) st.tasbih.round = +t.round;
      if (t.total > 0) st.tasbih.total = +t.total;
    } catch (e) {}
  }
  function tasbihSave() { try { localStorage.setItem(TASBIH_KEY, JSON.stringify(st.tasbih)); } catch (e) {} }
  function renderTasbih() {
    var n = $('#tasbihNum');
    if (n) n.textContent = ar(st.tasbih.count);
    var label = $('#tasbihCountLabel'); if (label) label.textContent = T('countInRound');
    var pad = $('#tasbihPad'); if (pad) pad.setAttribute('aria-label', T('tasbihHint') + '. ' + T('countInRound') + ': ' + ar(st.tasbih.count));
    var r = $('#tasbihRound');
    if (r) r.textContent = T('tasbihRound', { a: iso(ar(st.tasbih.round)), b: iso(ar(TASBIH_TARGET)) });
    var tt = $('#tasbihTotal');
    if (tt) tt.textContent = T('tasbihTotal', { n: iso(ar(st.tasbih.total)) });
    var seg = $('#tasbihSeg');
    if (seg) [].forEach.call(seg.querySelectorAll('button'), function (b) { b.classList.toggle('on', +b.getAttribute('data-dk') === st.tasbih.dk); });
  }
  function tasbihTap() {
    if (st.tasbih.count >= TASBIH_TARGET) { st.tasbih.count = 1; st.tasbih.round++; }
    else st.tasbih.count++;
    st.tasbih.total++;
    try { if (navigator.vibrate && !(window.QALIVE && QALIVE.vibOn && !QALIVE.vibOn())) navigator.vibrate(st.tasbih.count === TASBIH_TARGET ? 140 : 12); } catch (e) {}
    tasbihSave(); renderTasbih();
  }
  function openTasbih() { renderTasbih(); openOnly('#tasbihSheet'); }

  function wireExtras() {
    var tg = $('#alertToggle');
    if (tg) tg.addEventListener('click', function () {
      if (st.alert.on) { st.alert.on = false; alertSave(); alertApply(); return; }
      if (notifyState() === 'default' && Notification.requestPermission) {
        Notification.requestPermission().then(function () { st.alert.on = true; alertSave(); alertApply(); }).catch(function () { st.alert.on = true; alertSave(); alertApply(); });
      } else { st.alert.on = true; alertSave(); alertApply(); }
    });
    var seg = $('#alertSeg');
    if (seg) seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.alert.adv = +b.getAttribute('data-adv') || 0;
      alertSave(); alertApply();
    });
    var tb = $('#alertTestBtn');
    if (tb) tb.addEventListener('click', function () {
      var body = T('alertTestBody');
      pushNotify(T('alertTitle', { n: pn(ALERT_AR.fajr) }), body);
      showAlertBar(body);
    });
    var ac = $('#alertClose');
    if (ac) ac.addEventListener('click', function () { var b = $('#alertBar'); if (b) b.hidden = true; adhanStop(); });
    var atg = $('#adhanToggle');
    if (atg) atg.addEventListener('click', function () {
      st.alert.adhan = !st.alert.adhan;
      alertSave(); alertApply();
      if (st.alert.adhan) adhanPlay(); else adhanStop();
    });
    var atb = $('#adhanTestBtn');
    if (atb) atb.addEventListener('click', function () { if (adhanPlaying()) adhanStop(); else adhanPlay(); });
    var aseg = $('#adhanSeg');
    if (aseg) aseg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var id = +b.getAttribute('data-adhan'); if (!id || id === st.alert.adhanId) return;
      adhanPick(id);
    });
    var pad = $('#tasbihPad');
    if (pad) pad.addEventListener('click', tasbihTap);
    var tseg = $('#tasbihSeg');
    if (tseg) tseg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.tasbih.dk = +b.getAttribute('data-dk') || 0;
      tasbihSave(); renderTasbih();
    });
    var rs = $('#tasbihReset');
    if (rs) rs.addEventListener('click', function () { st.tasbih.count = 0; st.tasbih.round = 0; tasbihSave(); renderTasbih(); });
    document.addEventListener('qi18n', function () {
      var want = (window.QI && QI.lang !== 'ar') ? 'lat' : 'ar';
      if (st.digits !== want) {
        st.digits = want; save(); applyLook(); renderPage(); renderPray(); renderQibla(); renderHome();
        var dseg = $('#digitSeg');
        if (dseg) [].forEach.call(dseg.children, function (b) { b.classList.toggle('on', b.getAttribute('data-digits') === st.digits); });
      }
      alertApply(); renderTasbih();
    });
  }

  /* ---------- صيام التطوع ---------- */
  var FD_DAYS = 8, FD_SPAN = 60;
  function hijriParts(d) {
    var o = {};
    try {
      new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' })
        .formatToParts(d).forEach(function (x) { o[x.type] = x.value; });
    } catch (e) { return { d: 0, m: 0, y: 0 }; }
    return { d: +o.day, m: +o.month, y: +o.year };
  }
  function fdFmt(d, cal, opts) {
    try { return new Intl.DateTimeFormat('ar-EG' + (cal ? '-u-ca-islamic-umalqura' : ''), opts).format(d); }
    catch (e) { return ''; }
  }
  function fdList() {
    var out = [], now = new Date();
    for (var i = 0; i < FD_SPAN && out.length < FD_DAYS; i++) {
      var d = new Date(now.getTime() + i * 86400000);
      var wd = d.getDay(), h = hijriParts(d), tags = [];
      if (wd === 1) tags.push(T('fastMon'));
      if (wd === 4) tags.push(T('fastThu'));
      if (h.d === 13 || h.d === 14 || h.d === 15) tags.push(T('fastWhite'));
      if (tags.length) out.push({ d: d, h: h, tags: tags });
    }
    return out;
  }
  function renderFasting() {
    var ul = $('#fdList'); if (!ul) return;
    var rows = fdList();
    ul.innerHTML = rows.map(function (r) {
      var g = fdFmt(r.d, false, { weekday: 'long' }) + '، ' + ar(r.d.getDate()) + ' ' + fdFmt(r.d, false, { month: 'long' });
      var hh = ar(r.h.d) + ' ' + fdFmt(r.d, true, { month: 'long' });
      return '<li><div class="fdt"><b>' + g + '</b><span>' + iso(hh) + ' هـ</span></div>' +
        '<div class="ftags">' + r.tags.map(function (t) { return '<span class="ftag">' + t + '</span>'; }).join('') + '</div></li>';
    }).join('');
  }
  function openFasting() { renderFasting(); openOnly('#fastingSheet'); }
  function wireFasting() {
    document.addEventListener('qi18n', function () {
      var sh = $('#fastingSheet'); if (sh && !sh.hidden) renderFasting();
    });
  }

  /* ---------- قضاء الصلوات ---------- */
  var QADA_KEY = 'qapp2.qada', QADA_P = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var qada = { y: 0, m: 0, d: 0, done: {} };
  function qadaLoad() {
    try {
      var q = JSON.parse(localStorage.getItem(QADA_KEY) || '{}');
      if (q.y >= 0) qada.y = +q.y;
      if (q.m >= 0) qada.m = +q.m;
      if (q.d >= 0) qada.d = +q.d;
      if (q.done) QADA_P.forEach(function (k) { if (q.done[k] >= 0) qada.done[k] = +q.done[k]; });
    } catch (e) {}
  }
  function qadaSave() { try { localStorage.setItem(QADA_KEY, JSON.stringify(qada)); } catch (e) {} }
  function qadaDays() { return qada.y * 354 + qada.m * 30 + qada.d; }
  function renderQada() {
    var y = $('#qdY'); if (!y) return;
    y.value = qada.y; $('#qdM').value = qada.m; $('#qdD').value = qada.d;
    var days = qadaDays();
    var tot = $('#qdTot');
    if (tot) tot.textContent = T('qadaTotal', { n: iso(ar(days)) });
    var ul = $('#qdList');
    if (ul) ul.innerHTML = QADA_P.map(function (k) {
      var rem = Math.max(0, days - (qada.done[k] || 0));
      return '<li><span class="qnm">' + T(k) + '</span><span class="qrem">' + iso(ar(rem)) + '</span>' +
        '<button type="button" data-q="' + k + '">' + T('qadaOne') + '</button></li>';
    }).join('');
  }
  function openQada() { renderQada(); openOnly('#qadaSheet'); }
  function wireQada() {
    var box = $('#qadaSheet'); if (!box) return;
    [['#qdY', 'y', 80], ['#qdM', 'm', 11], ['#qdD', 'd', 29]].forEach(function (f) {
      var el = $(f[0]); if (!el) return;
      el.addEventListener('input', function () {
        var v = parseInt(el.value, 10); if (isNaN(v) || v < 0) v = 0; if (v > f[2]) v = f[2];
        qada[f[1]] = v; qadaSave(); renderQada();
      });
      el.addEventListener('blur', function () { renderQada(); });
    });
    var ul = $('#qdList');
    if (ul) ul.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-q]'); if (!b) return;
      var k = b.getAttribute('data-q');
      qada.done[k] = (qada.done[k] || 0) + 1; qadaSave(); renderQada();
    });
    var rs = $('#qdReset');
    if (rs) rs.addEventListener('click', function () { qada = { y: 0, m: 0, d: 0, done: {} }; qadaSave(); renderQada(); });
    document.addEventListener('qi18n', function () { if (!box.hidden) renderQada(); });
  }

  /* ---------- أسماء الله الحسنى ---------- */
  var ASMA = null, asmaP = null;
  function loadAsma() {
    if (!asmaP) asmaP = fetch('data/asma.json?v=3').then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      ASMA = (d.lists || []).find(function (row) { return row.key === 'tirmidhi'; });
      if (!ASMA || !Array.isArray(ASMA.names) || !ASMA.names.length) throw new Error('Missing names');
      return ASMA.names;
    }).catch(function (err) { asmaP = null; throw err; });
    return asmaP;
  }
  function renderAsma() {
    var ul = $('#asmaList'); if (!ul) return;
    loadAsma().then(function (names) {
      ul.textContent = '';
      names.forEach(function (name, i) {
        var li = document.createElement('li'), button = document.createElement('button');
        if (name.indexOf(' ') >= 0) li.className = 'wide';
        button.type = 'button'; button.className = 'asnm'; button.dataset.i = i;
        button.textContent = name;
        li.appendChild(button); ul.appendChild(li);
      });
    }).catch(function () { ul.innerHTML = '<li class="aserr">' + T('asmaFail') + '</li>'; });
  }
  function openAsma() { renderAsma(); openOnly('#asmaSheet'); }
  function wireAsma() {
    var ul = $('#asmaList');
    if (!ul) return;
    ul.addEventListener('click', function (e) {
      var button = e.target.closest('button[data-i]'); if (!button || !ASMA) return;
      var nm = ASMA.names[+button.dataset.i]; if (!nm) return;
      openOnly('#searchSheet');
      var q = $('#q'); if (q) q.value = nm;
      runSearch(nm);
    });
    document.addEventListener('qi18n', function () { if (ASMA && !$('#asmaSheet').hidden) renderAsma(); });
  }

  /* ---------- نسخة احتياطية ---------- */
  function bkExport() {
    var out = { app: 'qapp2', at: new Date().toISOString(), data: {} };
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('qapp2.') === 0) out.data[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    var blob = new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a2 = document.createElement('a');
    a2.href = url;
    a2.download = 'qapp2-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a2);
    a2.click();
    setTimeout(function () { try { a2.remove(); URL.revokeObjectURL(url); } catch (e) {} }, 4000);
  }
  function bkImport(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var o = JSON.parse(String(fr.result));
        if (!o || !o.data || typeof o.data !== 'object') throw new Error('bad');
        var keys = Object.keys(o.data).filter(function (k) { return k.indexOf('qapp2.') === 0; });
        if (!keys.length) throw new Error('empty');
        if (!window.confirm(T('bkConfirm', { n: ar(keys.length) }))) return;
        keys.forEach(function (k) { localStorage.setItem(k, o.data[k]); });
        location.reload();
      } catch (e) {
        var n = $('#bkStat'); if (n) { n.textContent = T('bkFail'); n.hidden = false; }
      }
    };
    fr.readAsText(file);
  }
  function wireBackup() {
    var ex = $('#bkExport'), im = $('#bkImport'), fi = $('#bkFile');
    if (ex) ex.addEventListener('click', bkExport);
    if (im && fi) {
      im.addEventListener('click', function () { fi.click(); });
      fi.addEventListener('change', function () { if (fi.files && fi.files[0]) { bkImport(fi.files[0]); fi.value = ''; } });
    }
  }

  window.QAPP = {
    prayInfo: function () {
      if (!cityChosen) return { chosen: false };
      var c = CITIES[cityIx], now = new Date(), mo = methodOpts(cityIx);
      var t = window.QPRAY.times({ lat: c[1], lon: c[2], tz: tzOff(c[3], now), date: now, fajr: mo.fajr, isha: mo.isha, ishaMinutes: mo.ishaMinutes, asrFactor: mo.asrFactor });
      return { chosen: true, city: cityName(), tz: c[3], times: t, cur: cityHour(c, now), names: NAMES.slice(),
        fmt: function (h, up) { return fmt(h, up); }, pname: function (k) { return pName(k); }, clabel: clabel(cityIx) };
    },
    jz: function (g) { return jzOf(g); },
    gidx: function (s, a) { return gidx(s, a); },
    pageOf: function (g) { return pageOf(g); },
    lang: function () { return (window.QI ? QI.lang : 'ar'); },
    alertState: function () { return st.alert; },
    saveAlert: function () { alertSave(); },
    rerenderPray: function () { renderPray(); },
    goAyah: function (s, a) { return goAyah(s, a); },
    goPage: function (p) { goPage(p); },
    openOnly: openOnly,
    closeAll: closeAll,
    page: function () { return st.page; },
    ayahs: function () { return AY; },
    suraName: function (s) { return SURAS[s - 1] ? SURAS[s - 1].name : ''; },
    ar: ar,
    qibla: function () {
      if (!cityChosen) return null;
      var c = CITIES[cityIx];
      return { deg: window.QPRAY.qibla(c[1], c[2]), lat: c[1], lon: c[2], name: cityName() };
    },
    cityName: function () { return cityName(); },
    /* يُنادى بعد تحديد الموقع: أقرب مدينة + تحديث فوري للعدّاد والقبلة */
    setCityByCoord: function (lat, lon) {
      var best = cityIx, bd = Infinity;
      for (var i = 0; i < CITIES.length; i++) {
        var d = havKm(lat, lon, CITIES[i][1], CITIES[i][2]);
        if (d < bd) { bd = d; best = i; }
      }
      cityIx = best; cityChosen = true; cityAuto = true;
      try { localStorage.setItem('qapp2.city', String(cityIx)); localStorage.setItem('qapp2.cityauto', '1'); } catch (e) {}
      var sel = $('#citySel'); if (sel) sel.value = String(cityIx);
      var ms = $('#methSel'); if (ms) ms.value = cityMethod(cityIx);
      try { renderPray(); renderQibla(); } catch (e) {}
      if ($('#home') && !$('#home').hidden) { try { renderHome(); } catch (e) {} }
      return cityName();
    },
    state: st,
    toast: function (m) {
      var t = document.getElementById('qtoast'); if (!t) return;
      t.textContent = m;
      /* لو فيه ورقة مفتوحة: التلميح فوق الشاشة، مش فوق صفوف الورقة */
      var sheetOpen = false;
      try { sheetOpen = !!document.querySelector('.sheet:not([hidden])'); } catch (e) {}
      t.classList.toggle('top', sheetOpen);
      t.classList.add('on');
      clearTimeout(window.__qt);
      window.__qt = setTimeout(function () { t.classList.remove('on'); }, 2400);
    }
  };


  /* ---------- خطة الحفظ + الأذكار ---------- */
  function hifzInit() { return SURAS.length ? SURAS[SURAS.length - 1].start : 0; }
  function hifzNext(i) {
    if (i + 1 < AY.length && AY[i + 1][0] === AY[i][0]) return i + 1;
    var sura = AY[i][0];
    if (sura > 1) return SURAS[sura - 2].start;
    return null;
  }
  function hifzNorm() {
    if (!st.hifz) st.hifz = { per: 5, pos: null, done: 0 };
    if (typeof st.hifz.done !== 'number') st.hifz.done = 0;
    if (st.hifz.pos == null) st.hifz.pos = hifzInit();
    if (!st.hifz.per) st.hifz.per = 5;
  }
  function hifzWardIdx(pos, per) {
    var out = [], i = pos;
    while (i != null && out.length < per) { out.push(i); i = hifzNext(i); }
    return out;
  }
  function renderHifz() {
    if (!AY.length) {
      $('#hifzWard').textContent = 'جارٍ تحميل بيانات الحفظ…';
      ensureQuran().then(function () { renderHifz(); }).catch(function () {
        $('#hifzWard').textContent = 'تعذّر تحميل بيانات الحفظ. أعد المحاولة.';
      });
      return;
    }
    hifzNorm();
    var perEl = $('#hifzPer'); if (!perEl) return;
    var pos = st.hifz.pos, ini = hifzInit();
    perEl.innerHTML = [3, 5, 10].map(function (n) {
      return '<button data-per="' + n + '"' + (n === st.hifz.per ? ' class="on"' : '') + '>' + ar(n) + ((!window.QI || QI.lang === 'ar') ? ' آيات' : ' ayahs') + '</button>';
    }).join('');
    $('#hifzDone').textContent = T('ayahCountLabel', {n:ar(st.hifz.done || 0)});
    var cur = AY[Math.min(pos, AY.length - 1)];
    $('#hifzLast').textContent = SURAS[cur[0] - 1].name + ((!window.QI || QI.lang === 'ar') ? '، الآية ' : ', ayah ') + ar(cur[1]);
    var w = $('#hifzWard');
    if (pos == null || pos > AY.length - 1) { w.textContent = T('hifzFinished'); }
    else {
      var list = hifzWardIdx(pos, st.hifz.per);
      var f = AY[list[0]], l = AY[list[list.length - 1]];
      w.textContent = (f[0] === l[0])
        ? T('hifzWard', { f: SURAS[f[0] - 1].name, a: ar(f[1]), b: ar(l[1]) })
        : T('hifzWard2', { f: SURAS[f[0] - 1].name, a: ar(f[1]), g: SURAS[l[0] - 1].name, b: ar(l[1]) });
    }
    var tips = $('#hifzTips'); if (tips) tips.textContent = T('hifzTips');
    var note = $('#adhNote'); if (note) note.textContent = T('adhkarNote');
  }
  function bindHifz() {
    var per = $('#hifzPer');
    if (per) per.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.hifz.per = +b.getAttribute('data-per'); save(); renderHifz();
    });
    var op = $('#hifzOpen');
    if (op) op.addEventListener('click', function () {
      hifzNorm();
      var i = Math.min(st.hifz.pos, AY.length - 1), a = AY[i];
      closeAll(); goAyah(a[0], a[1]);
    });
    var mk = $('#hifzMark');
    if (mk) mk.addEventListener('click', function () {
      hifzNorm();
      var list = hifzWardIdx(st.hifz.pos, st.hifz.per);
      var i = list.length ? hifzNext(list[list.length - 1]) : null;
      st.hifz.done = (st.hifz.done || 0) + list.length;
      st.hifz.pos = (i == null) ? AY.length : i;
      save(); renderHifz();
    });
    var rs = $('#hifzReset');
    if (rs) rs.addEventListener('click', function () { st.hifz.pos = hifzInit(); st.hifz.done = 0; save(); renderHifz(); });
    var bh = $('#btnHifz'), ba = $('#btnAdhkar');
    if (bh) bh.addEventListener('click', function () { closeAll(); renderHifz(); var x = $('#hifzSheet'); if (x) x.hidden = false; });
    if (ba) ba.addEventListener('click', function () { closeAll(); renderHifz(); var x = $('#adhSheet'); if (x) x.hidden = false; });
  }
  /* اللغة: اختيار + إعادة رسم بعد التغيير */
  (function () {
    var sel = document.getElementById('langSel');
    if (sel && window.QI) {
      sel.innerHTML = QI.langs.map(function (l) {
        return '<option value="' + l[0] + '"' + (l[0] === QI.lang ? ' selected' : '') + '>' + l[1] + '</option>';
      }).join('');
      sel.addEventListener('change', function () {
        QI.setLang(sel.value);
        try { renderPage(); } catch (e) {}
        try { renderWard(); } catch (e) {}
        try { buildIndex(); } catch (e) {}
        try { renderPray(); } catch (e) {}
      });
    }
    document.addEventListener('qi18n', function () {
      try { renderPage(); } catch (e) {}
      try { renderWard(); } catch (e) {}
      try { refreshCityLabels(); } catch (e) {}
      try { buildIndex(); } catch (e) {}
      try { renderPray(); } catch (e) {}
      try { renderQibla(); } catch (e) {}
      try { renderHome(); } catch (e) {}
      try { tickHome(); } catch (e) {}
    });
    document.addEventListener('qi18n-late', function () {
      try { buildIndex(); } catch (e) {}
      try { renderPage(); } catch (e) {}
      try { renderWard(); } catch (e) {}
      try { renderPray(); } catch (e) {}
      try { renderQibla(); } catch (e) {}
      try { renderHome(); } catch (e) {}
      try { tickHome(); } catch (e) {}
      try { refreshCityLabels(); } catch (e) {}
    });
  })();
  window.qSuras = SURAS.map(function (x) { return x.name; });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindHifz); else bindHifz();

  /* ===== ٢٤ ديسمبر ٢٠٢٦: ساعة رقمية حيّة في كارت الصلاة =====
     وقت الجهاز نفسه، بتتحدّث كل ثانية، من غير أي اتصال بالإنترنت.
     العدّاد التنازلي للمواقيت زي ما هو — الساعة مش بديل عنه. */
  (function clockTick() {
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    function tick() {
      var el = document.getElementById('hClock');
      if (!el) return;
      var d = new Date();
      el.textContent = ar(p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()));
    }
    tick();
    setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
  })();

})();
