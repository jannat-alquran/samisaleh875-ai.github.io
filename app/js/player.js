/* مشغّل التلاوة الثابت: شريط صغير تحت الشاشة بيكمّل مع التنقل بين الصفحات،
   ويقرأ من نفس التلاوات المحمّلة على الجهاز (mp3quran.net) لو موجودة. */
(function () {
  'use strict';
  /* نص الواجهة بلغة المستخدم */
  function L(a, e) { return (window.QI && window.QI.lang !== 'ar' && e) ? e : a; }
  var KEY_REC = 'qapp2.recSel', KEY_SURA = 'qapp2.plSura';
  var DB = 'qapp2-audio', STORE = 'files', dbp = null;
  var audio = null, bar = null, tEl, sEl, pBtn, fill, nextBtn, closeBtn, curBlob = null;
  var reciters = null, ri = 0, sura = 1, ready = false;

  function T(k, v) { return window.QI ? QI.t(k, v) : k; }
  function pad3(n) { var s = String(n); return s.length === 1 ? '00' + s : (s.length === 2 ? '0' + s : s); }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function suraName(n) {
    var a = window.QSURAS || [];
    if (a.length && a[n - 1] && a[n - 1].name) return L('سورة ','Surah ') + a[n - 1].name;
    var b = window.qSuras || [];
    if (b.length && b[n - 1]) return L('سورة ','Surah ') + b[n - 1];
    return L('سورة ','Surah ') + arn(n);
  }
  function reciter() { return reciters ? reciters[ri] : null; }
  function url() { var r = reciter(); return r ? r.s + pad3(sura) + '.mp3' : ''; }

  /* ---------- كاش التلاوات (نفس مخزن شاشة التلاوة) ---------- */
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
  function idbGet(key) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readonly').objectStore(STORE).get(key);
        t.onsuccess = function () { res(t.result || null); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function revoke() { if (curBlob) { try { URL.revokeObjectURL(curBlob); } catch (e) {} curBlob = null; } }

  /* ---------- الواجهة ---------- */
  function paint() {
    if (!bar) return;
    var r = reciter();
    if (tEl) tEl.textContent = suraName(sura);
    if (sEl) sEl.textContent = r ? r.n : '';
    if (pBtn) pBtn.textContent = (audio && !audio.paused) ? '❚❚' : '▶';
    if (pBtn) pBtn.setAttribute('aria-label', (audio && !audio.paused) ? T('pause', L('إيقاف مؤقت','Pause')) : T('play', L('تشغيل','Play')));
    if (nextBtn) nextBtn.disabled = sura >= 114;
  }
  function progress() {
    if (!fill || !audio || !audio.duration) return;
    fill.style.width = Math.min(100, (audio.currentTime / audio.duration) * 100) + '%';
  }
  function show() { if (bar) { bar.hidden = false; document.documentElement.classList.add('mpOn'); } }
  function hide() { if (bar) { bar.hidden = true; document.documentElement.classList.remove('mpOn'); } }

  function setSrc(autoplay) {
    var u = url();
    if (!u) return;
    revoke();
    idbGet(u).then(function (rec) {
      if (rec && rec.blob) { curBlob = URL.createObjectURL(rec.blob); audio.src = curBlob; }
      else audio.src = u;
      if (autoplay) play();
      else paint();
    }).catch(function () { audio.src = u; if (autoplay) play(); else paint(); });
  }
  function play() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () { paint(); });
    /* إيقاف أي صوت مرة أخرى شغال (شاشة التلاوة أو التحفيظ) */
    var ra = document.getElementById('recAudio');
    if (ra && !ra.paused) { try { ra.pause(); } catch (e) {} }
    if (window.QH && QH.stop) { try { QH.stop(); } catch (e) {} }
  }

  function open(n, autoplay) {
    if (n) sura = Math.min(114, Math.max(1, +n || 1));
    try { localStorage.setItem(KEY_SURA, String(sura)); } catch (e) {}
    show();
    if (!ready) { load(); return; }
    setSrc(autoplay !== false);
  }
  function toggle() {
    if (!audio) return;
    if (audio.paused) play(); else audio.pause();
  }
  function next() { if (sura < 114) open(sura + 1, true); }
  function prev() { if (sura > 1) open(sura - 1, true); }
  function stop() { if (audio) { try { audio.pause(); } catch (e) {} } hide(); }

  function load() {
    fetch('data/reciters.json').then(function (r) { return r.json(); }).then(function (d) {
      reciters = d.reciters || [];
      try { ri = Math.min(reciters.length - 1, Math.max(0, +localStorage.getItem(KEY_REC) || 0)); } catch (e) { ri = 0; }
      try { sura = Math.min(114, Math.max(1, +localStorage.getItem(KEY_SURA) || (window.qSuraNow || 1))); } catch (e) {}
      ready = true;
      setSrc(true);
    }).catch(function () {});
  }

  function init() {
    bar = document.getElementById('miniPl');
    if (!bar) return;
    tEl = document.getElementById('mpTitle');
    sEl = document.getElementById('mpSub');
    pBtn = document.getElementById('mpToggle');
    fill = document.getElementById('mpFill');
    nextBtn = document.getElementById('mpNext');
    closeBtn = document.getElementById('mpClose');
    audio = document.getElementById('mpAudio') || new Audio();
    audio.preload = 'none';
    audio.addEventListener('play', function () { show(); paint(); });
    audio.addEventListener('pause', paint);
    audio.addEventListener('ended', function () { if (sura < 114) open(sura + 1, true); else { paint(); hide(); } });
    audio.addEventListener('timeupdate', progress);
    pBtn.addEventListener('click', toggle);
    if (nextBtn) nextBtn.addEventListener('click', next);
    if (closeBtn) closeBtn.addEventListener('click', function () { audio.pause(); hide(); });
    var listen = document.getElementById('btnListen');
    if (listen) listen.addEventListener('click', function () { open(window.qSuraNow || sura, true); });
    var rs = document.getElementById('recSel');
    if (rs) rs.addEventListener('change', function () {
      ri = +rs.value || 0;
      try { localStorage.setItem(KEY_REC, String(ri)); } catch (e) {}
      if (bar && !bar.hidden) setSrc(false);
    });
    var ra = document.getElementById('recAudio');
    if (ra) ra.addEventListener('play', function () { if (audio && !audio.paused) audio.pause(); });
    document.addEventListener('qi18n', paint);
    paint();
  }
  window.QP = { open: open, toggle: toggle, next: next, prev: prev, stop: stop, sura: function () { return sura; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
