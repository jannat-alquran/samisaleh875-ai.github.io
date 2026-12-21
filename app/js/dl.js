/* تنزيل الصوت: المستخدم يختار سورة، يشوف الحجم قبل التنزيل، ينزّل مرة واحدة،
   والتطبيق يشتغل بعدها أوفلاين. ويُحسب الحجم دون تنزيل (HEAD). */
(function () {
  'use strict';
  var DB = 'qapp2-audio', STORE = 'files', dbp = null;
  var AYAH_EDS = [
    { id: 'Alafasy_128kbps', ar: 'مشاري العفاسي' },
    { id: 'Minshawy_Teacher_128kbps', ar: 'المنشاوي المعلّم' },
    { id: 'Husary_128kbps', ar: 'محمود الحصري' },
    { id: 'Abdul_Basit_Murattal_192kbps', ar: 'عبدالباسط عبدالصمد' }
  ];
  var fulls = null, sura = 1, mode = 'surah', ed = AYAH_EDS[0].id, ri = 0;
  var busy = false, cancel = false, totals = {};
  var el = {};

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function digits() {
    try { var x = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return x.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var t = String(n);
    return digits() === 'ar' ? t.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : t;
  }
  function mb(b) { return (b / 1048576).toFixed(b > 10485760 ? 0 : 1).replace('.', isAr() ? '٫' : '.'); }
  function pad3(n) { var t = String(n); return t.length === 1 ? '00' + t : (t.length === 2 ? '0' + t : t); }
  function suras() { return window.QSURAS || []; }
  function info(n) { return suras()[n - 1] || null; }

  /* ---------- التخزين ---------- */
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      var r = indexedDB.open(DB, 1);
      r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function idbGet(k) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readonly').objectStore(STORE).get(k);
        t.onsuccess = function () { res(t.result || null); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function idbPut(k, v) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readwrite').objectStore(STORE).put(v, k);
        t.onsuccess = function () { res(true); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }

  /* ---------- الروابط ---------- */
  function fullReciter() { return fulls && fulls[ri] ? fulls[ri] : null; }
  function fullUrl(n) { var r = fullReciter(); return r ? r.s + pad3(n) + '.mp3' : ''; }
  function ayahUrl(n, a) { return 'https://everyayah.com/data/' + ed + '/' + pad3(n) + pad3(a) + '.mp3'; }
  function fullKey(n) { return fullUrl(n); }
  function ayahKey(n, a) { return 'ay:' + ed + ':' + pad3(n) + pad3(a); }

  function targets() {
    var inf = info(sura); if (!inf) return [];
    var out = [];
    if (mode === 'surah') { out.push({ key: fullKey(sura), url: fullUrl(sura) }); }
    else for (var a = 1; a <= inf.ayas; a++) out.push({ key: ayahKey(sura, a), url: ayahUrl(sura, a) });
    return out;
  }

  function headSize(url) {
    return fetch(url, { method: 'HEAD' }).then(function (r) {
      var n = +r.headers.get('content-length');
      return isFinite(n) ? n : 0;
    }).catch(function () { return 0; });
  }
  function pool(items, n, fn) {
    var i = 0, out = new Array(items.length);
    function worker() {
      if (cancel) return Promise.resolve();
      var k = i++;
      if (k >= items.length) return Promise.resolve();
      return fn(items[k], k).then(function (v) { out[k] = v; return worker(); });
    }
    var ps = [];
    for (var w = 0; w < Math.min(n, items.length); w++) ps.push(worker());
    return Promise.all(ps).then(function () { return out; });
  }

  function paintInfo(txt) { if (el.info) el.info.textContent = txt; }
  function paintProg(pct, txt) {
    if (!el.bar) return;
    if (pct == null) { el.bar.hidden = true; if (el.prog) el.prog.textContent = ''; return; }
    el.bar.hidden = false;
    if (el.fill) el.fill.style.width = Math.max(2, Math.min(100, pct)) + '%';
    if (el.prog) el.prog.textContent = txt || '';
  }

  function calcSize() {
    var list = targets();
    if (!list.length) return;
    cancel = false;
    paintProg(0, L('جارٍ حساب الحجم…', 'Checking size…'));
    var done = 0, sum = 0;
    return pool(list, 6, function (t) {
      return headSize(t.url).then(function (n) {
        sum += n; done++;
        paintProg((done / list.length) * 100, L('جارٍ حساب الحجم… ' + arn(done) + ' من ' + arn(list.length), 'Checking…'));
        return n;
      });
    }).then(function () {
      totals[key()] = sum;
      paintProg(null);
      paintInfo(L('الحجم: حوالي ' + mb(sum) + ' ميجا (بيانات تُنزَّل عندك). وبعد التنزيل يعمل دون اتصال.', 'About ' + mb(sum) + ' MB'));
    });
  }
  function key() { return mode + '|' + (mode === 'surah' ? (fullReciter() ? fullReciter().s : '') : ed) + '|' + sura; }

  function download() {
    if (busy) return;
    var list = targets();
    if (!list.length) return;
    busy = true; cancel = false;
    if (el.dl) el.dl.disabled = true;
    var done = 0, got = 0, failed = 0;
    paintProg(0, L('جارٍ التنزيل…', 'Downloading…'));
    pool(list, 3, function (t) {
      if (cancel) return Promise.resolve();
      return idbGet(t.key).then(function (rec) {
        if (rec && rec.blob && rec.blob.size) { got += rec.blob.size; done++; return; }
        return fetch(t.url).then(function (r) {
          if (!r.ok) throw new Error('http ' + r.status);
          return r.blob();
        }).then(function (b) {
          got += b.size; done++;
          return idbPut(t.key, { blob: b, size: b.size, ts: Date.now() });
        }).then(function () {
          paintProg((done / list.length) * 100, L('جارٍ التنزيل… ' + arn(done) + ' من ' + arn(list.length) + ' · ' + mb(got) + ' ميجا', 'Downloading…'));
        }).catch(function () { failed++; done++; });
      });
    }).then(function () {
      busy = false;
      if (el.dl) el.dl.disabled = false;
      paintProg(null);
      if (cancel) paintInfo(L('أُوقف التنزيل. وما نُزِّل بقي على الجهاز.', 'Stopped.'));
      else if (failed) paintInfo(L('انتهى التنزيل، لكن ' + arn(failed) + ' ملفًا لم تُنزَّل. أعد المحاولة.', 'Done with ' + failed + ' failed.'));
      else paintInfo(L('تم ✓ السورة محفوظة على الجهاز (' + mb(got) + ' ميجا) وتعمل دون اتصال.', 'Saved (' + mb(got) + ' MB)'));
      showCached();
    });
  }

  function showCached() {
    var list = targets();
    var hit = 0;
    return pool(list, 6, function (t) {
      return idbGet(t.key).then(function (r) { if (r && r.blob) hit++; });
    }).then(function () {
      if (!hit) return;
      paintInfo(L('محفوظ عندك بالفعل: ' + arn(hit) + ' من ' + arn(list.length) + ' ملف.', 'Already saved: ' + hit + '/' + list.length));
    });
  }

  function storageLine() {
    if (!navigator.storage || !navigator.storage.estimate) return;
    navigator.storage.estimate().then(function (e) {
      if (el.used) el.used.textContent = L('المساحة التي يستخدمها التطبيق: ' + mb(e.usage || 0) + ' ميجا', 'App storage: ' + mb(e.usage || 0) + ' MB');
    }).catch(function () {});
  }

  function paintSelectors() {
    if (el.sura && !el.sura.options.length) {
      el.sura.innerHTML = suras().map(function (s, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + s.name + '</option>'; }).join('');
      el.sura.value = String(sura);
    }
    if (el.rec && !el.rec.options.length && fulls) {
      el.rec.innerHTML = fulls.map(function (r, i) { return '<option value="' + i + '">' + r.n + '</option>'; }).join('');
      el.rec.value = String(ri);
    }
    if (el.ed && !el.ed.options.length) {
      el.ed.innerHTML = AYAH_EDS.map(function (x) { return '<option value="' + x.id + '">' + x.ar + '</option>'; }).join('');
      el.ed.value = ed;
    }
    if (el.recRow) el.recRow.hidden = mode !== 'surah';
    if (el.edRow) el.edRow.hidden = mode !== 'ayah';
  }

  function loadFulls() {
    if (fulls) return Promise.resolve(fulls);
    return fetch('data/reciters.json').then(function (r) { return r.json(); }).then(function (d) {
      fulls = d.reciters || []; return fulls;
    }).catch(function () { fulls = []; return fulls; });
  }

  function refresh() {
    paintSelectors();
    paintInfo(L('اختر السورة واضغط «احسب الحجم» لتعرف حجم التنزيل بالميجابايت.', 'Pick a surah then check the size.'));
    paintProg(null);
    storageLine();
  }

  function wire() {
    if (el.wired) return;
    el.wired = true;
    el.mode.addEventListener('change', function () { mode = el.mode.value; refresh(); });
    el.sura.addEventListener('change', function () { sura = +el.sura.value || 1; refresh(); });
    if (el.rec) el.rec.addEventListener('change', function () { ri = +el.rec.value || 0; refresh(); });
    if (el.ed) el.ed.addEventListener('change', function () { ed = el.ed.value; refresh(); });
    el.calc.addEventListener('click', function () { calcSize(); });
    el.dl.addEventListener('click', function () { download(); });
    el.stop.addEventListener('click', function () { cancel = true; paintInfo(L('جارٍ الإيقاف…', 'Stopping…')); });
  }

  window.QDL = {
    open: function (s) {
      el.mode = document.getElementById('dlMode');
      el.sura = document.getElementById('dlSura');
      el.rec = document.getElementById('dlRec');
      el.recRow = document.getElementById('dlRecRow');
      el.ed = document.getElementById('dlEd');
      el.edRow = document.getElementById('dlEdRow');
      el.calc = document.getElementById('dlCalc');
      el.dl = document.getElementById('dlGo');
      el.stop = document.getElementById('dlStop');
      el.info = document.getElementById('dlInfo');
      el.used = document.getElementById('dlUsed');
      el.bar = document.getElementById('dlBar');
      el.fill = document.getElementById('dlFill');
      el.prog = document.getElementById('dlProg');
      if (!el.mode) return;
      if (s) sura = s;
      else if (window.qSuraNow) sura = window.qSuraNow;
      loadFulls().then(function () { paintSelectors(); });
      wire();
      refresh();
    }
  };
})();
