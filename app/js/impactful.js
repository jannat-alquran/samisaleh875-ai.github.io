/* ================= آيات مؤثرة =================
   باب منفصل عن «القرآن كامل»: مقاطع قصيرة (آية أو آيتين) بتتكرر في الريلز،
   بصوت الشيخ أحمد بن علي العجمي، آية بآية من everyayah.
   المقطع بيتنزّل مرة واحدة ويتحفظ على الجهاز (IndexedDB) وبعدها يعمل دون اتصال. */
(function () {
  'use strict';
  var ED = 'ahmed_ibn_ali_al_ajamy_128kbps';
  var BASE = 'https://everyayah.com/data/' + ED + '/';
  var DB = 'qapp2-audio', STORE = 'files';
  var data = null, dbp = null, loaded = false;
  var pl = { on: false, i: -1, el: null, q: [], qi: 0, url: null, busy: false };
  var filt = '';

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function toast(m) { try { if (window.QAPP && QAPP.toast) QAPP.toast(m); } catch (e) {} }
  function digitsAr() { try { var x = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); return x.digits !== 'lat'; } catch (e) { return true; } }
  function arn(n) { var t = String(n); return digitsAr() ? t.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : t; }
  function pad3(n) { var s = String(n); return s.length === 1 ? '00' + s : (s.length === 2 ? '0' + s : s); }
  function surName(n) { var S = window.QSURAS || []; return (S[n - 1] && S[n - 1].name) || ('سورة ' + n); }
  function refOf(it) { return it.a1 === it.a2 ? surName(it.s) + ' · ' + arn(it.a1) : surName(it.s) + ' · ' + arn(it.a1) + '–' + arn(it.a2); }
  function zero() { return digitsAr() ? '٠' : '0'; }
  function durOf(s) { var m = Math.floor(s / 60), r = Math.round(s % 60); return m ? arn(m) + ':' + (r < 10 ? zero() : '') + arn(r) : arn(r) + ' ' + L('ث', 's'); }
  function mb(b) { return (b / 1048576).toFixed(b > 10485760 ? 0 : 1).replace('.', isAr() ? '٫' : '.'); }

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
      return new Promise(function (res) {
        var t = d.transaction(STORE, 'readonly').objectStore(STORE).get(k);
        t.onsuccess = function () { res(t.result || null); };
        t.onerror = function () { res(null); };
      });
    }).catch(function () { return null; });
  }
  function idbPut(k, v) {
    return db().then(function (d) {
      return new Promise(function (res) {
        var t = d.transaction(STORE, 'readwrite');
        t.objectStore(STORE).put(v, k);
        t.oncomplete = function () { res(v); };
        t.onerror = function () { res(null); };
      });
    }).catch(function () { return null; });
  }
  function keyOf(s, a) { return 'imp|ajmi|' + pad3(s) + '|' + pad3(a); }

  /* ---------- الصوت ---------- */
  function clip(s, a) {
    var k = keyOf(s, a);
    return idbGet(k).then(function (rec) {
      if (rec && rec.blob && rec.blob.size) return rec.blob;
      return fetch(BASE + pad3(s) + pad3(a) + '.mp3').then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.blob();
      }).then(function (b) {
        return idbPut(k, { blob: b, size: b.size, ts: Date.now() }).then(function () { return b; });
      });
    });
  }
  function stop() {
    pl.on = false; pl.q = []; pl.qi = 0;
    if (pl.el) { try { pl.el.pause(); } catch (e) {} }
    if (pl.url) { try { URL.revokeObjectURL(pl.url); } catch (e) {} pl.url = null; }
    paintRows();
  }
  function step() {
    if (!pl.on) return;
    if (pl.qi >= pl.q.length) { stop(); return; }
    var s = pl.q[pl.qi][0], a = pl.q[pl.qi][1];
    clip(s, a).then(function (b) {
      if (!pl.on) return;
      if (pl.url) { try { URL.revokeObjectURL(pl.url); } catch (e) {} }
      pl.url = URL.createObjectURL(b);
      pl.el.src = pl.url;
      var p = pl.el.play();
      if (p && p.catch) p.catch(function () {});
    }).catch(function () {
      if (!pl.on) return;
      stop();
      toast(L('يحتاج اتصالًا بالإنترنت أول مرة لتنزيل المقطع.', 'A connection is needed the first time.'));
    });
  }
  function playItem(i) {
    if (!data || !data.items[i]) return;
    var it = data.items[i];
    var same = pl.on && pl.i === i;
    stop();
    if (same) return;
    if (!pl.el) {
      pl.el = new Audio();
      pl.el.preload = 'none';
      pl.el.addEventListener('ended', function () { if (!pl.on) return; pl.qi++; step(); });
      pl.el.addEventListener('error', function () {
        if (!pl.on) return;
        stop();
        toast(L('تعذّر تشغيل المقطع.', 'Could not play.'));
      });
    }
    pl.on = true; pl.i = i; pl.q = []; pl.qi = 0;
    for (var a = it.a1; a <= it.a2; a++) pl.q.push([it.s, a]);
    step(); paintRows();
  }

  /* ---------- الواجهة ---------- */
  function paintRows() {
    var host = document.getElementById('impList');
    if (!host || !data) return;
    var items = data.items;
    var rows = host.querySelectorAll('.impRow');
    rows.forEach(function (r) {
      var i = +r.getAttribute('data-i');
      var on = pl.on && pl.i === i;
      r.classList.toggle('on', on);
      var b = r.querySelector('.impPl');
      if (b) b.textContent = on ? '⏸' : '▶';
    });
  }
  function paintCached() {
    if (!data) return;
    var seen = 0;
    data.items.forEach(function (it, i) {
      idbGet(keyOf(it.s, it.a1)).then(function (rec) {
        if (!rec || !rec.blob) return;
        var r = document.querySelector('.impRow[data-i="' + i + '"]');
        if (r) { var c = r.querySelector('.impCk'); if (c) c.textContent = '✓ ' + L('محفوظ', 'saved'); }
      });
    });
  }
  function themes() {
    var out = [], seen = {};
    (data ? data.items : []).forEach(function (it) { if (!seen[it.theme]) { seen[it.theme] = 1; out.push(it.theme); } });
    return out;
  }
  function render() {
    var host = document.getElementById('impList');
    if (!host) return;
    if (!data) { host.innerHTML = '<p class="note">' + L('جارٍ التحميل…', 'Loading…') + '</p>'; return; }
    var items = data.items.filter(function (it) { return !filt || it.theme === filt; });
    host.innerHTML = items.map(function (it) {
      var i = data.items.indexOf(it);
      return '<button type="button" class="impRow" data-i="' + i + '">' +
        '<i class="impPl">▶</i>' +
        '<span class="impT"><b>' + it.name + '</b><span>' + refOf(it) + ' · ' + it.theme + '</span></span>' +
        '<span class="impD">' + durOf(it.dur) + '</span>' +
        '<span class="impCk"></span></button>';
    }).join('') || '<p class="empty">' + L('لا يوجد مقطع في هذا الباب.', 'Nothing here.') + '</p>';
    paintRows();
    paintCached();
  }
  function renderChips() {
    var host = document.getElementById('impChips');
    if (!host || !data) return;
    var all = ['', ].concat(themes());
    host.innerHTML = all.map(function (t) {
      return '<button type="button" data-t="' + t + '"' + (filt === t ? ' class="on"' : '') + '>' + (t || L('الكل', 'All')) + '</button>';
    }).join('');
    host.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        filt = b.getAttribute('data-t') || '';
        renderChips(); render();
      });
    });
  }
  function paintProg(p, txt) {
    var bar = document.getElementById('impBar'), fill = document.getElementById('impFill'), pr = document.getElementById('impProg');
    if (bar) bar.hidden = !(p >= 0);
    if (fill && p >= 0) fill.style.width = Math.max(2, Math.min(100, p)) + '%';
    if (pr && txt !== undefined) pr.textContent = txt;
  }
  function dlAll() {
    if (pl.busy || !data) return;
    pl.busy = true;
    var codes = [];
    data.items.forEach(function (it) { for (var a = it.a1; a <= it.a2; a++) codes.push([it.s, a]); });
    var i = 0, got = 0, fail = 0, done = 0;
    paintProg(0, L('جارٍ التنزيل…', 'Downloading…'));
    (function next() {
      if (i >= codes.length) {
        pl.busy = false; paintProg(null);
        paintProg(-1, fail ? L('انتهى، و' + arn(fail) + ' مقطعًا لم يُنزَّل.', 'Done, ' + fail + ' failed.')
          : L('تم ✓ المجموعة محفوظة على الجهاز (' + mb(got) + ' ميجا) وتعمل دون اتصال.', 'Saved (' + mb(got) + ' MB)'));
        render(); return;
      }
      var c = codes[i++];
      clip(c[0], c[1]).then(function (b) { got += b.size; done++; }).catch(function () { fail++; }).then(function () {
        paintProg((done + fail) / codes.length * 100,
          L('تنزيل ' + arn(done + fail) + ' من ' + arn(codes.length) + ' · ' + mb(got) + ' ميجا',
            'Downloading ' + (done + fail) + '/' + codes.length));
        setTimeout(next, 0);
      });
    })();
  }

  function load() {
    if (loaded) return Promise.resolve(data);
    loaded = true;
    return fetch('data/impactful.json').then(function (r) { return r.json(); }).then(function (d) {
      data = d; return data;
    }).catch(function () { data = { items: [] }; return data; });
  }
  function openSheet() {
    var sh = document.getElementById('impSheet');
    if (!sh) return;
    try { if (window.QAPP && QAPP.closeAll) QAPP.closeAll(); else document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; }); } catch (e) {}
    sh.hidden = false;
    load().then(function () { renderChips(); render(); });
  }
  function wire() {
    var b = document.querySelector('[data-more="imp"]');
    if (b && !b.__imp) { b.__imp = 1; b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); openSheet(); }); }
    var list = document.getElementById('impList');
    if (list && !list.__imp) {
      list.__imp = 1;
      list.addEventListener('click', function (e) {
        var r = e.target.closest ? e.target.closest('.impRow') : null;
        if (!r) return;
        playItem(+r.getAttribute('data-i'));
      });
    }
    var d = document.getElementById('impDlAll');
    if (d && !d.__imp) { d.__imp = 1; d.addEventListener('click', dlAll); }
    // إغلاق الشيت يوقف الصوت
    var sh = document.getElementById('impSheet');
    if (sh && !sh.__imp) {
      sh.__imp = 1;
      sh.addEventListener('click', function (e) {
        if (e.target.closest && (e.target.closest('[data-close]') || e.target === sh)) { try { stop(); } catch (err) {} }
      }, true);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
  window.QIMPACT = { open: openSheet, stop: stop, state: function () { return { on: pl.on, i: pl.i, t: pl.el ? +pl.el.currentTime.toFixed(2) : 0, blob: !!(pl.el && pl.el.src && pl.el.src.indexOf('blob:') === 0), paused: pl.el ? pl.el.paused : null }; } };
})();
