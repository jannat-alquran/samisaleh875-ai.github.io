/* شاشة التحفيظ: تحدد المدى (من آية / إلى آية) وتسمع كل آية بالتكرار الذي تختاره،
   مع خيار إخفاء النص للحفظ من غير نظر.
   الصوت: تلاوة آية بآية من cdn.islamic.network (مشروع Al Quran Cloud المفتوح)،
   وتُنزَّل مرة واحدة وتُخزَّن على الجهاز فتعمل بعد ذلك دون اتصال. */
(function () {
  'use strict';
  var DB = 'qapp2-audio', STORE = 'files', dbp = null;
  var audio = null, curBlob = null;
  var suraSel, fromIn, toIn, repBox, hideBtn, txtEl, playBtn, stopBtn, progEl, doneBtn, edSel;
  var rep = 3, round = 1, pos = 0, seq = [], playing = false, hide = false;
  var EDITIONS = [
    { id: 'Alafasy_128kbps', ar: 'مشاري العفاسي', en: 'Alafasy' },
    { id: 'Husary_128kbps', ar: 'محمود الحصري', en: 'Husary' },
    { id: 'Abdul_Basit_Murattal_192kbps', ar: 'عبدالباسط عبدالصمد', en: 'Abdul Basit' },
    { id: 'Hudhaify_128kbps', ar: 'علي الحذيفي', en: 'Hudhaify' },
    { id: 'Minshawy_Murattal_128kbps', ar: 'محمد صديق المنشاوي', en: 'Minshawy' }
  ];
  var KEY_MEM = 'qapp2.mem';

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function gidx(s, a) { return window.qSuraStart ? 0 : 0; }
  function suras() { return (window.QSURAS || []); }

  /* ---------- كاش الصوت ---------- */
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
  function idbPut(key, val) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readwrite').objectStore(STORE).put(val, key);
        t.onsuccess = function () { res(true); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function edition() { return (edSel && edSel.value) || EDITIONS[0].id; }
  function pad3(n) { var s = String(n); return s.length === 1 ? '00' + s : (s.length === 2 ? '0' + s : s); }
  function ayahUrl(sura, aya) { return 'https://everyayah.com/data/' + edition() + '/' + pad3(sura) + pad3(aya) + '.mp3'; }

  /* ---------- المدى ---------- */
  function suraInfo(n) { return suras()[n - 1] || { ayas: 7, start: 0 }; }
  function clampRange() {
    var s = +suraSel.value || 1;
    var max = suraInfo(s).ayas;
    var f = Math.min(max, Math.max(1, +fromIn.value || 1));
    var t = Math.min(max, Math.max(f, +toIn.value || f));
    fromIn.max = max; toIn.max = max;
    if (+fromIn.value !== f) fromIn.value = f;
    if (+toIn.value !== t) toIn.value = t;
    return { s: s, f: f, t: t, start: suraInfo(s).start };
  }
  function buildSeq() {
    var r = clampRange();
    seq = [];
    for (var i = r.f; i <= r.t; i++) seq.push({ s: r.s, a: i, g: r.start + i - 1 });
    return r;
  }

  /* ---------- رسم النص ---------- */
  function renderText() {
    var r = buildSeq();
    var html = '';
    for (var i = 0; i < seq.length; i++) {
      var it = seq[i];
      var txt = (window.AYTEXT && window.AYTEXT[it.g]) || '';
      html += '<p class="hzay' + (hide ? ' hid' : '') + '" data-g="' + it.g + '">' + txt +
        ' <span class="num">' + L('الآية ', 'Ayah ') + arn(it.a) + '</span></p>';
    }
    txtEl.innerHTML = html;
    if (!seq.length) txtEl.innerHTML = '<p class="hznone">' + L('اختر مدى صحيحًا', 'Pick a valid range') + '</p>';
    paintProg();
  }
  function paintProg() {
    if (!progEl) return;
    if (!seq.length) { progEl.textContent = ''; return; }
    progEl.textContent = L('الدورة ' + arn(Math.min(round, rep)) + ' من ' + arn(rep) + ' · الآية ' + arn(Math.min(pos + 1, seq.length)) + ' من ' + arn(seq.length),
      'Round ' + Math.min(round, rep) + ' of ' + rep + ' · ayah ' + Math.min(pos + 1, seq.length) + ' of ' + seq.length);
  }
  function markCur(g) {
    if (!txtEl) return;
    var prev = txtEl.querySelector('.hzay.cur');
    if (prev) prev.classList.remove('cur');
    var el = txtEl.querySelector('.hzay[data-g="' + g + '"]');
    if (el) { el.classList.add('cur'); if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }
  }

  /* ---------- التشغيل ----------
     الآيات مقاطع منفصلة، فلو حمّلنا كل آية في لحظة انتهاء الآية السابقة يحدث فاصل مسموع.
     الحل: عنصران صوتيان بالتبادل — أحدهما يعمل والآخر يُحمَّل عليه الآية التالية قبل الشيء إليها،
     فلحظة ما الأولى تخلص بنشغّل المرة أخرىة فورًا من غير ما نستنى تحميل. */
  var elA = null, elB = null, curEl = null, preMap = {}, objUrls = [];
  function keyOf(it) { return 'ay:' + edition() + ':' + pad3(it.s) + pad3(it.a); }
  function otherEl(el) { return el === elA ? elB : elA; }
  function mkEl() { var a = document.createElement('audio'); a.preload = 'auto'; a.setAttribute('playsinline', ''); return a; }
  function srcFor(it) {
    var k = keyOf(it);
    if (preMap[k]) return preMap[k];
    var net = ayahUrl(it.s, it.a);
    preMap[k] = new Promise(function (res) {
      idbGet(k).then(function (rec) {
        if (rec && rec.blob) { var u = URL.createObjectURL(rec.blob); objUrls.push(u); res(u); return; }
        return fetch(net).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.blob(); })
          .then(function (b) {
            if (!b || !b.size) { res(net); return; }
            try { idbPut(k, { blob: b, size: b.size, ts: Date.now() }); } catch (e) {}
            var u2 = URL.createObjectURL(b); objUrls.push(u2); res(u2);
          });
      }).catch(function () { res(net); });
    });
    return preMap[k];
  }
  function loadInto(el, it) {
    var k = keyOf(it);
    return srcFor(it).then(function (u) {
      if (el.getAttribute('data-k') === k) return el;
      el.setAttribute('data-k', k);
      el.src = u;
      try { el.load(); } catch (e) {}
      return el;
    });
  }
  function peekNext() {
    var k = pos + 1;
    if (k >= seq.length) { if (round < rep) k = 0; else return null; }
    return seq[k] || null;
  }
  function wire(el) {
    el.addEventListener('ended', function () {
      if (!playing || el !== curEl) return;
      trace('ended');
      pos++;
      step();
    });
    el.addEventListener('playing', function () {
      if (el === curEl) trace('playing');
    });
    el.addEventListener('error', function () {
      if (!playing || el !== curEl) return;
      progEl.textContent = L('لا يوجد اتصال وهذا المقطع غير محمَّل — اتصل بالإنترنت مرة واحدة ليُحمَّل', 'No connection and this clip is not downloaded yet');
      playing = false; paintBtns();
    });
  }
  /* قياس الفاصل بين الآيات (للفحص فقط) */
  var gaps = [];
  function trace(ev) {
    if (ev === 'ended') gaps.push({ t: (window.performance || Date).now(), ev: 'ended' });
    else if (ev === 'playing' && gaps.length && gaps[gaps.length - 1].ev === 'ended') {
      gaps[gaps.length - 1].gap = Math.round((window.performance || Date).now() - gaps[gaps.length - 1].t);
    }
    window.__hzGaps = gaps;
  }
  function step() {
    if (!playing) return;
    if (round > rep) { finish(); return; }
    if (pos >= seq.length) { pos = 0; round++; if (round > rep) { finish(); return; } }
    var it = seq[pos];
    paintProg(); markCur(it.g);
    var el = curEl ? otherEl(curEl) : elA;
    curEl = el;
    loadInto(el, it).then(function () {
      if (!playing) return;
      var p = el.play();
      if (p && p.catch) p.catch(function () { playing = false; paintBtns(); });
      /* يُحمَّل المقطع التالي في العنصر الفارغ أثناء التشغيل */
      var nx = peekNext();
      if (nx) loadInto(otherEl(curEl), nx).catch(function () {});
    });
  }
  function start() {
    if (!window.AYTEXT) { txtEl.innerHTML = '<p class="hznone">' + L('بيانات الآيات قيد التحميل…', 'Ayah data is still loading…') + '</p>'; return; }
    buildSeq();
    if (!seq.length) return;
    round = 1; pos = 0; playing = true; paintBtns(); step();
  }
  function stop() {
    playing = false; paintBtns();
    [elA, elB].forEach(function (el) { if (el) { try { el.pause(); } catch (e) {} } });
  }
  function finish() { playing = false; paintBtns(); progEl.textContent = L('أتممت ' + arn(rep) + ' دورات على هذا المدى', 'Done: ' + rep + ' rounds'); }
  function paintBtns() {
    if (playBtn) playBtn.textContent = playing ? L('⏸ وقف مؤقت', '⏸ Pause') : L('▶ اسمع وكرّر', '▶ Listen & repeat');
    if (stopBtn) stopBtn.disabled = !playing;
  }

  /* ---------- سجل المحفوظ ---------- */
  function loadMem() { try { return JSON.parse(localStorage.getItem(KEY_MEM) || '[]'); } catch (e) { return []; } }
  function saveMem(r) {
    var all = loadMem();
    all = all.filter(function (x) { return !(x.s === r.s && x.f === r.f && x.t === r.t); });
    all.push({ s: r.s, f: r.f, t: r.t, at: Date.now(), rounds: rep });
    try { localStorage.setItem(KEY_MEM, JSON.stringify(all.slice(-300))); } catch (e) {}
  }

  /* ---------- التهيئة ---------- */
  function fillSuras() {
    var list = suras();
    if (!list.length) { setTimeout(fillSuras, 400); return; }
    suraSel.innerHTML = list.map(function (s, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + s.name + '</option>'; }).join('');
    var cur = window.qSuraNow || 1;
    suraSel.value = String(cur);
    fromIn.value = 1;
    toIn.value = Math.min(5, suraInfo(cur).ayas);
    renderText();
  }
  function init() {
    suraSel = document.getElementById('hzSura');
    if (!suraSel) return;
    fromIn = document.getElementById('hzFrom');
    toIn = document.getElementById('hzTo');
    repBox = document.getElementById('hzRep');
    hideBtn = document.getElementById('hzHide');
    txtEl = document.getElementById('hzText');
    playBtn = document.getElementById('hzPlay');
    stopBtn = document.getElementById('hzStop');
    progEl = document.getElementById('hzProg');
    doneBtn = document.getElementById('hzDone');
    edSel = document.getElementById('hzEd');
    elA = mkEl(); elB = mkEl(); wire(elA); wire(elB); curEl = null;

    if (edSel) {
      edSel.innerHTML = EDITIONS.map(function (e) { return '<option value="' + e.id + '">' + (isAr() ? e.ar : e.en) + '</option>'; }).join('');
    }
    fillSuras();
    suraSel.addEventListener('change', function () {
      var max = suraInfo(+suraSel.value).ayas;
      fromIn.value = 1; toIn.value = Math.min(5, max);
      stop(); renderText();
    });
    fromIn.addEventListener('change', function () { stop(); renderText(); });
    toIn.addEventListener('change', function () { stop(); renderText(); });
    repBox.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      rep = +b.getAttribute('data-rep') || 3;
      Array.prototype.forEach.call(repBox.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); });
      paintProg();
    });
    hideBtn.addEventListener('click', function () {
      hide = !hide;
      hideBtn.setAttribute('aria-pressed', hide ? 'true' : 'false');
      hideBtn.classList.toggle('on', hide);
      hideBtn.textContent = hide ? L('مخفية — اضغط على الآية لإظهارها', 'Hidden — tap an ayah to peek') : L('مقفول', 'Off');
      Array.prototype.forEach.call(txtEl.querySelectorAll('.hzay'), function (p) { p.classList.toggle('hid', hide); p.classList.remove('peek'); });
    });
    txtEl.addEventListener('click', function (e) {
      var p = e.target.closest('.hzay'); if (!p || !hide) return;
      p.classList.add('peek');
    });
    playBtn.addEventListener('click', function () { if (playing) stop(); else start(); });
    stopBtn.addEventListener('click', stop);
    doneBtn.addEventListener('click', function () {
      var r = clampRange();
      saveMem(r);
      doneBtn.textContent = L('تم الحفظ ✓', 'Saved ✓');
      setTimeout(function () { doneBtn.textContent = L('حفظت المدى', 'Mark as memorized'); }, 1800);
    });
    document.addEventListener('qi18n', function () { if (txtEl) renderText(); });
    paintBtns();
  }
  window.QH = { stop: stop, isPlaying: function () { return playing; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
