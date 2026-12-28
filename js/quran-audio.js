/* جَنَّةُ القُرءَانِ — سماع السورة من صفحة المصحف (نسخة تجريبية)
   يقرأ بيانات /quran-stage/audio/index.json، ويحفظ اختيار القارئ في المتصفح. */
(function () {
  'use strict';

  var m = location.pathname.match(/\/(\d{1,3})\.html$/);
  var S = m ? +m[1] : 0;
  if (!S) return;
  if (!/\/quran-stage\//.test(location.pathname)) return;

  var KEY = 'jq_reciter', FAIL = 'jq_audio_fail';
  var $ = function (id) { return document.getElementById(id); };
  function ar(x) { return String(x).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function pad3(n) { return ('00' + n).slice(-3); }
  function hhmm(sec) {
    sec = Math.round(sec || 0);
    var h = Math.floor(sec / 3600), mi = Math.round((sec % 3600) / 60);
    if (h) return ar(h) + ' س ' + ar(mi) + ' د';
    return ar(mi) + ' د';
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  var DATA = null, cur = null, rows = [];
  var fails = {};
  try { fails = JSON.parse(localStorage.getItem(FAIL) || '{}') || {}; } catch (e) { fails = {}; }

  var bar = document.createElement('div');
  bar.className = 'qa-bar';
  bar.setAttribute('dir', 'rtl');
  bar.innerHTML =
    '<div class="qa-top"><span class="qa-lb">اسمع السورة</span>' +
    '<span class="qa-riw" id="qaRiw" hidden></span></div>' +
    '<div class="qa-row">' +
    '<select id="qaSel" aria-label="اختر القارئ"><option value="">جارٍ تحميل القرّاء…</option></select>' +
    '<button type="button" id="qaPlay">تشغيل</button>' +
    '<a class="qa-more" href="/quran-stage/audio/">كل التلاوات</a>' +
    '</div>' +
    '<div class="qa-meta" id="qaMeta"></div>' +
    '<audio id="qaAudio" preload="none"></audio>';

  var host = document.querySelector('.meta');
  if (host && host.parentNode) host.parentNode.insertBefore(bar, host.nextSibling);
  else document.body.insertBefore(bar, document.body.firstChild);

  function byKey(k) {
    for (var i = 0; i < rows.length; i++) if (rows[i].k === k) return rows[i];
    return null;
  }

  function fill() {
    var sel = $('qaSel');
    sel.innerHTML = '';
    var groups = {}, order = [];
    rows.forEach(function (r) {
      if (!groups[r.riw]) { groups[r.riw] = []; order.push(r.riw); }
      groups[r.riw].push(r);
    });
    order.forEach(function (g) {
      var og = document.createElement('optgroup');
      og.label = g;
      groups[g].forEach(function (r) {
        var o = document.createElement('option');
        o.value = r.k;
        o.textContent = r.rn + (r.st ? ' — ' + r.st : '');
        og.appendChild(o);
      });
      sel.appendChild(og);
    });
  }

  function setMeta() {
    if (!cur) return;
    var d = cur.d[S];
    var bad = fails[cur.k + ':' + S];
    $('qaRiw').hidden = false;
    $('qaRiw').textContent = 'الرواية: ' + cur.riw;
    if (!d) {
      $('qaMeta').textContent = 'هذه السورة غير متاحة لهذا القارئ.';
      $('qaPlay').disabled = true;
      return;
    }
    if (bad) {
      $('qaMeta').textContent = 'هذا الملف غير متاح عند التشغيل — مسجّل «غير متاح» ومش هيتحاول تاني.';
      $('qaPlay').disabled = true;
      return;
    }
    $('qaPlay').disabled = false;
    $('qaMeta').innerHTML = hhmm(d[0]) + ' · المصدر: mp3quran.net · تاريخ الفهرس عند المصدر: <span class="qa-date">' + esc(cur.vd || '—') + '</span>';
  }

  function load() {
    if (!cur) return;
    var a = $('qaAudio');
    var d = cur.d[S];
    if (!d || fails[cur.k + ':' + S]) { a.removeAttribute('src'); return; }
    a.src = cur.base + '/' + pad3(S) + '.mp3';
    a.load();
  }

  function pick(k, keepPlaying) {
    var r = byKey(k);
    if (!r) return;
    cur = r;
    try { localStorage.setItem(KEY, k); } catch (e) {}
    $('qaSel').value = k;
    setMeta();
    load();
    if (keepPlaying) $('qaAudio').play().catch(function () {});
  }

  function init() {
    var x = new XMLHttpRequest();
    x.open('GET', '/quran-stage/audio/index.json', true);
    x.timeout = 20000;
    x.onreadystatechange = function () {
      if (x.readyState !== 4) return;
      if (x.status < 200 || x.status >= 300) { $('qaSel').innerHTML = '<option value="">تعذّر تحميل القرّاء</option>'; return; }
      try { DATA = JSON.parse(x.responseText); } catch (e) { DATA = null; }
      if (!DATA || !DATA.entries) { $('qaSel').innerHTML = '<option value="">تعذّر تحميل القرّاء</option>'; return; }
      rows = DATA.entries.map(function (r) {
        return { k: r.rid + ':' + r.tid, rn: r.rn, riw: r.riw, st: r.st, base: r.base, vd: r.vd, d: r.d, c: r.c };
      }).sort(function (a, b) { return a.rn.localeCompare(b.rn, 'ar'); });
      fill();
      var saved = '';
      try { saved = localStorage.getItem(KEY) || ''; } catch (e) {}
      if (!saved || !byKey(saved)) {
        var def = null;
        for (var i = 0; i < rows.length; i++) {
          if (rows[i].riw === 'حفص عن عاصم' && rows[i].c === 114 && rows[i].d[S]) { def = rows[i]; break; }
        }
        saved = def ? def.k : (rows[0] ? rows[0].k : '');
      }
      if (saved) { pick(saved, false); resume(); }
    };
    x.onerror = x.ontimeout = function () { $('qaSel').innerHTML = '<option value="">تعذّر تحميل القرّاء</option>'; };
    x.send();

    $('qaSel').addEventListener('change', function () { if (this.value) pick(this.value, false); });
    $('qaPlay').addEventListener('click', function () {
      var a = $('qaAudio');
      if (!a.getAttribute('src')) { setMeta(); return; }
      if (a.paused) a.play().catch(function () { markFail(); }); else a.pause();
    });
    $('qaAudio').addEventListener('error', function () { markFail(); });
    $('qaAudio').addEventListener('play', function () { $('qaPlay').textContent = 'إيقاف مؤقت'; });
    $('qaAudio').addEventListener('pause', function () { $('qaPlay').textContent = 'تشغيل'; });
    $('qaAudio').addEventListener('ended', function () { $('qaPlay').textContent = 'تشغيل'; });
  }

  function markFail() {
    if (!cur) return;
    fails[cur.k + ':' + S] = 1;
    try { localStorage.setItem(FAIL, JSON.stringify(fails)); } catch (e) {}
    $('qaAudio').removeAttribute('src');
    $('qaPlay').textContent = 'تشغيل';
    setMeta();
  }


  /* ---------- الاستماع المتواصل بين السور ---------- */
  var STK = 'jq_audio_state', lastSave = -99;
  function readSt() { try { return JSON.parse(localStorage.getItem(STK) || 'null'); } catch (e) { return null; } }
  function writeSt(o) { try { localStorage.setItem(STK, JSON.stringify(o)); } catch (e) {} }

  var mini = document.createElement('div');
  mini.id = 'qaMini';
  mini.className = 'qa-mini';
  mini.setAttribute('dir', 'rtl');
  mini.hidden = true;
  mini.innerHTML = '<span id="qaMiniTxt"></span><button type="button" id="qaStop">إيقاف</button>';
  document.body.appendChild(mini);

  function sname() {
    var h = document.querySelector('h1');
    var t = h ? h.textContent.trim() : '';
    return t || ('سورة ' + ar(S));
  }

  function saveState(p) {
    if (!cur) return;
    var a = $('qaAudio');
    writeSt({ k: cur.k, s: S, t: Math.round(a.currentTime || 0), p: p ? 1 : 0 });
  }

  function resume() {
    var st = readSt();
    if (!st || !st.p) return;
    if (st.k && byKey(st.k) && (!cur || cur.k !== st.k)) pick(st.k, false);
    var a = $('qaAudio');
    if (!a.getAttribute('src')) return;
    var go = function () {
      if (st.s === S && st.t > 1) { try { a.currentTime = st.t; } catch (e) {} }
      a.play().catch(function () {});
    };
    if (a.readyState >= 1) go();
    else a.addEventListener('loadedmetadata', function h() { a.removeEventListener('loadedmetadata', h); go(); });
  }

  function bindContinuity() {
    var a = $('qaAudio');
    a.addEventListener('timeupdate', function () {
      if (Math.abs((a.currentTime || 0) - lastSave) > 2) { lastSave = a.currentTime || 0; saveState(true); }
    });
    a.addEventListener('play', function () {
      saveState(true);
      mini.hidden = false;
      $('qaMiniTxt').textContent = 'يُتلى الآن: ' + sname() + (cur ? ' — ' + cur.rn : '');
    });
    a.addEventListener('pause', function () {
      if (!a.ended) { saveState(false); mini.hidden = true; }
    });
    a.addEventListener('ended', function () {
      if (S < 114) { writeSt({ k: cur ? cur.k : '', s: S + 1, t: 0, p: 1 }); location.href = '/quran-stage/' + (S + 1) + '.html'; return; }
      /* آخر المصحف: يقف بهدوء ورسالة واضحة، ومفيش لفّ للفاتحة */
      saveState(false);
      mini.hidden = true;
      $('qaPlay').textContent = 'تشغيل';
      $('qaMeta').textContent = 'تمّت سورة الناس — آخر المصحف. مفيش سورة بعدها، والتشغيل وقف.';
    });
    window.addEventListener('pagehide', function () { saveState(!a.paused && !a.ended); });
    $('qaStop').addEventListener('click', function () {
      try { a.pause(); } catch (e) {}
      saveState(false);
      mini.hidden = true;
      $('qaPlay').textContent = 'تشغيل';
    });
  }

  bindContinuity();
  init();
})();
