/* تلاوات: بث مباشر من mp3quran.net + تحميل السورة على الجهاز للسماع بدون نت */
(function () {
  'use strict';
  var box, sel, sura, audio, data = null;
  var dlBtn, dlBar, dlFill, stat, clearBtn;
  var DB = 'qapp2-audio', STORE = 'files', dbp = null;
  var curBlobUrl = null;

  function pad3(n) { var s = String(n); return s.length === 1 ? '00' + s : (s.length === 2 ? '0' + s : s); }
  function T(k, v) { return window.QI ? QI.t(k, v) : k; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function mb(bytes) { return arn((bytes / 1048576).toFixed(1)); }
  function reciter() { return data ? data.reciters[+sel.value || 0] : null; }
  function url() { var r = reciter(); return r ? r.s + pad3(+sura.value || 1) + '.mp3' : ''; }

  /* ---------- IndexedDB ---------- */
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      var r = indexedDB.open(DB, 1);
      r.onupgradeneeded = function () { r.result.createObjectStore(STORE); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function idbGet(key) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readonly').objectStore(STORE).get(key);
        t.onsuccess = function () { res(t.result || null); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function idbPut(key, val) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readwrite').objectStore(STORE).put(val, key);
        t.onsuccess = function () { res(true); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function idbAll() {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var out = [], t = d.transaction(STORE, 'readonly').objectStore(STORE).openCursor();
        t.onsuccess = function (e) {
          var c = e.target.result;
          if (c) { out.push({ key: c.key, size: (c.value && c.value.size) || 0 }); c.continue(); } else res(out);
        };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function idbClear() {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readwrite').objectStore(STORE).clear();
        t.onsuccess = function () { res(true); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }

  /* ---------- التشغيل ---------- */
  function revoke() { if (curBlobUrl) { try { URL.revokeObjectURL(curBlobUrl); } catch (e) {} curBlobUrl = null; } }
  function load() {
    var u = url();
    if (!u) return;
    revoke();
    idbGet(u).then(function (rec) {
      if (rec && rec.blob) {
        curBlobUrl = URL.createObjectURL(rec.blob);
        audio.src = curBlobUrl;
      } else {
        audio.src = u;
      }
      audio.load();
      paint();
    }).catch(function () { audio.src = u; audio.load(); paint(); });
  }

  /* ---------- الحالة والواجهة ---------- */
  function paint() {
    var u = url();
    if (!u) return;
    idbGet(u).then(function (rec) {
      var saved = !!(rec && rec.blob);
      if (dlBtn) {
        dlBtn.textContent = saved ? T('recDlDone') : T('recDlBtn');
        dlBtn.disabled = saved;
        dlBtn.classList.toggle('saved', saved);
      }
      idbAll().then(function (all) {
        var total = all.reduce(function (a, x) { return a + (x.size || 0); }, 0);
        if (stat) {
          stat.textContent = all.length
            ? T('recDlStat', { n: arn(all.length), s: mb(total) })
            : T('recDlNone');
        }
        if (clearBtn) clearBtn.hidden = !all.length;
      }).catch(function () {});
    }).catch(function () {});
  }
  function progress(p) {
    if (!dlBar) return;
    if (p == null) { dlBar.hidden = true; return; }
    dlBar.hidden = false;
    dlFill.style.width = Math.max(2, Math.min(100, p)) + '%';
  }
  function download() {
    var r0 = reciter(); if (!r0) return;
    var u = url(), rec = r0.n, sn = +sura.value || 1;
    if (dlBtn) { dlBtn.disabled = true; dlBtn.textContent = T('recDlWait'); }
    progress(0);
    if (navigator.storage && navigator.storage.persist) { try { navigator.storage.persist(); } catch (e) {} }
    fetch(u).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      var total = +r.headers.get('Content-Length') || 0;
      if (!r.body || !r.body.getReader) return r.blob();
      var reader = r.body.getReader(), chunks = [], got = 0;
      return (function pump() {
        return reader.read().then(function (res) {
          if (res.done) return new Blob(chunks, { type: 'audio/mpeg' });
          chunks.push(res.value); got += res.value.length;
          progress(total ? Math.round(got / total * 100) : null);
          return pump();
        });
      })();
    }).then(function (blob) {
      if (!blob || !blob.size) throw new Error('empty');
      return idbPut(u, { blob: blob, size: blob.size, ts: Date.now(), reciter: rec, sura: sn });
    }).then(function () {
      progress(100);
      setTimeout(function () { progress(null); }, 900);
      if (dlBtn) { dlBtn.disabled = false; dlBtn.classList.add('saved'); }
      if (audio && !audio.src) load();
      else if (audio) { var wasPlaying = !audio.paused; load(); if (wasPlaying) audio.play().catch(function () {}); }
      paint();
    }).catch(function (e) {
      progress(null);
      if (dlBtn) { dlBtn.disabled = false; dlBtn.textContent = T('recDlBtn'); }
      if (stat) stat.textContent = T('recDlFail');
    });
  }

  /* ---------- التهيئة ---------- */
  function renderSuras(names) {
    sura.innerHTML = names.map(function (n, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + n + '</option>'; }).join('');
    var cur = window.qSuraNow || 1;
    sura.selectedIndex = Math.max(0, Math.min(names.length - 1, cur - 1));
    load();
  }
  function fillSuras() {
    var names = window.qSuras || [];
    if (names.length) { renderSuras(names); return; }
    fetch('data/meta.json').then(function (r) { return r.json(); }).then(function (m) {
      renderSuras(m.suras.map(function (x) { return x.name; }));
    }).catch(function () {});
  }
  function open() {
    document.querySelectorAll('.sheet').forEach(function (s) { s.hidden = true; });
    box.hidden = false;
    if (!data) {
      fetch('data/reciters.json').then(function (r) { return r.json(); }).then(function (d) {
        data = d;
        sel.innerHTML = d.reciters.map(function (r, i) { return '<option value="' + i + '">' + r.n + '</option>'; }).join('');
        fillSuras();
      }).catch(function () {});
    } else { fillSuras(); }
  }
  function init() {
    box = document.getElementById('recSheet'); sel = document.getElementById('recSel');
    sura = document.getElementById('recSura'); audio = document.getElementById('recAudio');
    dlBtn = document.getElementById('recDl'); dlBar = document.getElementById('recDlBar');
    dlFill = document.getElementById('recDlFill'); stat = document.getElementById('recStat');
    clearBtn = document.getElementById('recClear');
    var btn = document.getElementById('btnRecite');
    if (!box || !btn) return;
    btn.addEventListener('click', open);
    sel.addEventListener('change', load);
    sura.addEventListener('change', load);
    if (dlBtn) dlBtn.addEventListener('click', download);
    if (clearBtn) clearBtn.addEventListener('click', function () {
      idbClear().then(function () { revoke(); load(); paint(); });
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || (e.target.hasAttribute && e.target.hasAttribute('data-close'))) {
        box.hidden = true; try { audio.pause(); } catch (x) {}
      }
    });
    document.addEventListener('qi18n', function () { paint(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
