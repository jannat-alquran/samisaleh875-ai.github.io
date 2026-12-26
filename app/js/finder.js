/* فهرس الصفحات (٦٠٤) + بحث شامل في المكتبة — يُحمِّل البيانات عند أول فتح فقط */
(function () {
  'use strict';
  /* نص الواجهة بلغة المستخدم */
  function L(a, e) { return (window.QI && window.QI.lang !== 'ar' && e) ? e : a; }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function Q() { return window.QAPP || null; }
  function ad(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+d]; });
  }
  function ar(n) { var q = Q(); return q ? q.ar(n) : String(n); }
  function toast(m) { var q = Q(); if (q && q.toast) q.toast(m); }
  function closeAll() { try { Q().closeAll(); } catch (e) { $$('.sheet').forEach(function (s) { s.hidden = true; }); } }

  function nz(s) {
    return (s || '')
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/[\u0649\u0626\u06CC]/g, '\u064A')
      .replace(/\u0624/g, '\u0648').replace(/\u0629/g, '\u0647');
  }
  function esc(s) {
    return String(s).replace(/ﷺ/g, 'صلى الله عليه وسلم').replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  var FAILS = [];
  function getJSON(p) {
    return fetch(p, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(p + ' HTTP ' + r.status);
      return r.json();
    });
  }
  /* إعادة محاولة: ٣ محاولات بفاصل ٤٥٠ms — الشبكة في الموبايل بتقطع أكتر من مرة */
  function getJSONRetry(p, tries) {
    tries = tries || 3;
    return getJSON(p).catch(function (e) {
      if (tries <= 1) { if (FAILS.indexOf(p) < 0) FAILS.push(p); throw e; }
      return new Promise(function (res) { setTimeout(res, 450); }).then(function () { return getJSONRetry(p, tries - 1); });
    });
  }
  function failNote() {
    if (!FAILS.length) return '';
    var names = FAILS.map(function (p) { return p.replace('data/', '').replace('.json', ''); }).join(' · ');
    return '<p class="note lsFail" id="lsFailNote">تعذّر تحميل مصدر بعد ٣ محاولات: <b>' + names +
      '</b> — النتائج ناقصة. <button type="button" class="qbtn" id="lsRetry">إعادة المحاولة</button></p>';
  }
  function paintFails() {
    var box = document.getElementById('lsRes');
    if (!box) return;
    var old = document.getElementById('lsFailNote'); if (old) old.remove();
    if (!FAILS.length) return;
    var d = document.createElement('div'); d.innerHTML = failNote();
    box.insertBefore(d.firstChild, box.firstChild);
    var b = document.getElementById('lsRetry');
    if (b) b.addEventListener('click', function () { FAILS = []; IDX = null; loading = null; hadReady = false; ensureIdx().then(rerun); });
  }

  /* ==================== فهرس الصفحات ==================== */
  var TOTAL = 604, shown = 0, STEP = 96;
  function pagesEl() { return document.getElementById('pagesSheet'); }
  function paintPages(reset) {
    var g = document.getElementById('pgGrid'); if (!g) return;
    var cur = Q() && Q().page ? Q().page() : 1;
    if (reset) { g.innerHTML = ''; shown = 0; }
    var end = Math.min(TOTAL, shown + STEP), h = '';
    for (var p = shown + 1; p <= end; p++) {
      h += '<button class="pgbtn' + (p === cur ? ' on' : '') + '" type="button" data-p="' + p + '" aria-label="' + L('صفحة ', 'Page ') + ar(p) + '">' + ar(p) + '</button>';
    }
    g.insertAdjacentHTML('beforeend', h);
    shown = end;
    var m = document.getElementById('pgMore'); if (m) m.hidden = shown >= TOTAL;
  }
  function openPages() {
    closeAll();
    var sh = pagesEl(); if (!sh) return;
    sh.hidden = false;
    paintPages(true);
    var j = document.getElementById('pgJump');
    if (j) { var cp = (Q() && Q().page) ? Q().page() : ''; j.value = cp ? ad(cp) : ''; }
  }
  function jumpToPage() {
    var j = document.getElementById('pgJump');
    var raw = String(j && j.value || '').replace(/[\u0660-\u0669]/g, function (d) {
      return String(d.charCodeAt(0) - 0x0660);
    }).replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
    var n = parseInt(raw.replace(/[^\d]/g, ''), 10);
    if (!n || n < 1 || n > TOTAL) { toast(L('يُرجى إدخال رقم صفحة من ١ إلى ٦٠٤','Type a page number from 1 to 604')); return; }
    closeAll();
    if (Q() && Q().goPage) Q().goPage(n);
  }

  /* ==================== بحث شامل ==================== */
  var IDX = null, loading = null, hadReady = false;
  function buildSmall() {
    var q = Q();
    var ay = (q && q.ayahs) ? q.ayahs() : [];
    var idx = { quran: [], dua: [], pro: [], sir: [], maw: [], asma: [], azk: [], had: [] };
    for (var i = 0; i < ay.length; i++) idx.quran.push({ s: ay[i][0], a: ay[i][1], t: nz(ay[i][2]) });
    return Promise.all([
      getJSONRetry('data/duas.json').catch(function () { return []; }),
      getJSONRetry('data/prophets.json').catch(function () { return []; }),
      getJSONRetry('data/seerah.json').catch(function () { return {}; }),
      getJSONRetry('data/mawsu.json').catch(function () { return { sections: [] }; }),
      getJSONRetry('data/asma.json').catch(function () { return { lists: [] }; })
    ]).then(function (r) {
      (r[0] || []).forEach(function (d) { idx.dua.push({ s: d.s, a: d.a, t: nz(d.t) }); });
      (r[1] || []).forEach(function (p) { idx.pro.push({ name: p.name, t: nz(p.name) }); });
      var sir = r[2] || {}; (sir.events || []).forEach(function (e) {
        idx.sir.push({ title: e.t, d: e.d, t: nz(e.t + ' ' + e.d + ' ' + e.x), x: e.x });
      });
      var maw = r[3] || {}; (maw.sections || []).forEach(function (sec) {
        (sec.items || []).forEach(function (it) {
          idx.maw.push({ sec: sec.t, title: it.t, t: nz(it.t + ' ' + it.x), x: it.x });
        });
      });
      var asma = r[4] || {}; (asma.lists || []).forEach(function (l) {
        (l.names || []).forEach(function (nm) { idx.asma.push({ n: nm, ref: l.ref, g: l.grade }); });
      });
      (window.QAZKAR || []).forEach(function (z) { idx.azk.push({ id: z[0], t: nz(z[1]), title: z[1] }); });
      return idx;
    });
  }
  function loadHadith() {
    return getJSONRetry('data/hadith.json').catch(function () { return []; }).then(function (a) {
      return getJSONRetry('data/hadith-sunan.json').catch(function () { return []; }).then(function (b) {
        var out = [];
        (a || []).forEach(function (h) { out.push({ b: h.b, n: h.n, ch: h.ch, g: '', t: nz(h.t), raw: h.t }); });
        (b || []).forEach(function (h) { out.push({ b: h.b, n: h.n, ch: h.ch, g: h.g || '', t: nz(h.t), raw: h.t }); });
        return out;
      });
    });
  }
  function ensureIdx() {
    if (IDX) return Promise.resolve(IDX);
    if (loading) return loading;
    loading = buildSmall().then(function (idx) {
      IDX = idx;
      loadHadith().then(function (had) { idx.had = had; hadReady = true; rerun(); });
      return idx;
    });
    return loading;
  }

  var lastQ = '';
  function rerun() { var el = document.getElementById('lsQ'); if (el && el.value.trim().length >= 2) runSearch(); }

  function hit(kind, title, body, meta, action) {
    return { kind: kind, title: title, body: body, meta: meta || '', action: action || null };
  }
  function firstHits(arr, q, cap) {
    var out = [];
    for (var i = 0; i < arr.length && out.length < cap; i++) {
      if (arr[i].t && arr[i].t.indexOf(q) >= 0) out.push(arr[i]);
    }
    return out;
  }
  function runSearch() {
    var el = document.getElementById('lsQ'), box = document.getElementById('lsRes');
    if (!el || !box || !IDX) return;
    var q = nz(el.value.trim());
    if (q.length < 2) { box.innerHTML = '<p class="note">' + L('يُرجى إدخال حرفين على الأقل.','Type at least two letters.') + '</p>'; return; }
    var out = [], CAP = 6, q_ = Q();

    firstHits(IDX.quran, q, CAP).forEach(function (h) {
      out.push(hit('quran', L('سورة ','Surah ') + (q_.suraName(h.s) || h.s) + L(' · آية ',' · verse ') + ar(h.a),
        snippet(ayOf(h.s, h.a), q), L('القرآن الكريم','The Holy Qur’an'), { s: h.s, a: h.a }));
    });
    firstHits(IDX.had, q, CAP).forEach(function (h) {
      out.push(hit('had', h.b + (h.ch ? ' · ' + h.ch : '') + ' · ' + ar(h.n), snippet(h.raw, q),
        h.g ? (L('الدرجة: ','Score: ') + h.g) : 'من الصحيحين'));
    });
    firstHits(IDX.dua, q, CAP).forEach(function (d) {
      out.push(hit('dua', 'دعاء · سورة ' + (q_.suraName(d.s) || d.s) + L(' · آية ',' · verse ') + ar(d.a),
        snippet(ayOf(d.s, d.a), q), 'أدعية قرآنية', { s: d.s, a: d.a }));
    });
    firstHits(IDX.pro, q, CAP).forEach(function (p) {
      out.push(hit('pro', 'النبي ' + p.name, '', 'قصص الأنبياء'));
    });
    firstHits(IDX.sir, q, CAP).forEach(function (x) {
      out.push(hit('sir', x.title, snippet(x.x, q), 'السيرة · ' + x.d));
    });
    firstHits(IDX.maw, q, CAP).forEach(function (x) {
      out.push(hit('maw', x.title, snippet(x.x, q), 'الموسوعة · ' + x.sec));
    });
    firstHits(IDX.asma, q, CAP).forEach(function (a) {
      out.push(hit('asma', a.n, '', 'أسماء الله · ' + a.ref + (a.g ? ' · ' + a.g : '')));
    });
    firstHits(IDX.azk, q, CAP).forEach(function (z) {
      out.push(hit('azk', z.title, '', 'فهرس الأذكار'));
    });

    if (!out.length) {
      box.innerHTML = '<p class="note">' + (hadReady ? 'لا توجد نتائج.' : 'جارٍ البحث… (تُحمَّل الأحاديث)') + '</p>';
      return;
    }
    box.innerHTML = out.map(function (h, ix) {
      return '<div class="lsrow' + (h.action ? ' act' : '') + '" data-ix="' + ix + '">' +
        '<div class="lst">' + esc(h.title) + '</div>' +
        (h.body ? '<div class="lsb">' + esc(h.body) + '</div>' : '') +
        '<div class="lsm">' + esc(h.meta) + '</div></div>';
    }).join('');
    box.__hits = out;
    box.onclick = function (ev) {
      var row = ev.target.closest ? ev.target.closest('.lsrow') : null;
      if (!row) return;
      var h = (box.__hits || [])[+row.getAttribute('data-ix')];
      if (h && h.action && q_.goAyah) { closeAll(); q_.goAyah(h.action.s, h.action.a); }
    };
  }
  function ayOf(s, a) {
    var ay = Q().ayahs();
    for (var i = 0; i < ay.length; i++) if (ay[i][0] === s && ay[i][1] === a) return ay[i][2];
    return '';
  }
  function snippet(txt, q) {
    var orig = String(txt || '');
    if (!orig) return '';
    var n = '', map = [], i, c;
    for (i = 0; i < orig.length; i++) {
      c = nz(orig.charAt(i));
      if (c) { n += c; map.push(i); }
    }
    var j = n.indexOf(q);
    if (j < 0) return orig.slice(0, 150) + (orig.length > 150 ? '…' : '');
    var from = map[Math.max(0, j - 45)];
    var to = map[Math.min(n.length - 1, j + q.length + 95)] + 1;
    if (to - from < 60) { from = Math.max(0, from - 40); to = Math.min(orig.length, to + 40); }
    return (from > 0 ? '…' : '') + orig.slice(from, to) + (to < orig.length ? '…' : '');
  }
  function openFinder() {
    closeAll();
    var sh = document.getElementById('lsSheet'); if (!sh) return;
    sh.hidden = false;
    var box = document.getElementById('lsRes');
    if (box && !box.innerHTML.trim()) box.innerHTML = '<p class="note">أدخل كلمة للبحث، مثل: «الصبر» أو «المطر» أو «الكعبة» أو «البخاري».</p>';
    ensureIdx();
    var el = document.getElementById('lsQ'); if (el) setTimeout(function () { try { el.focus(); } catch (e) {} }, 150);
  }

  /* ==================== التهيئة ==================== */
  function wire() {
    $$('[data-more="pages"]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openPages(); });
    });
    $$('[data-more="libsearch"]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openFinder(); });
    });
    var sh = pagesEl();
    if (sh) {
      sh.addEventListener('click', function (e) {
        if (e.target === sh) { sh.hidden = true; return; }
        var b = e.target.closest('[data-p]');
        if (b) { var p = +b.getAttribute('data-p'); closeAll(); if (Q().goPage) Q().goPage(p); }
      });
      var go = document.getElementById('pgGo'); if (go) go.addEventListener('click', jumpToPage);
      var j = document.getElementById('pgJump');
      if (j) j.addEventListener('keydown', function (e) { if (e.key === 'Enter') jumpToPage(); });
      var more = document.getElementById('pgMore'); if (more) more.addEventListener('click', function () { paintPages(false); });
    }
    var ls = document.getElementById('lsSheet');
    if (ls) {
      ls.addEventListener('click', function (e) { if (e.target === ls) ls.hidden = true; });
      var q = document.getElementById('lsQ'), tm = 0;
      if (q) q.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(runSearch, 200); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
  /* بعد كل عملية بحث: إذا تعذّر تحميل أحد المصادر، تظهر رسالة توضيحية وزر لإعادة المحاولة. */
  var _rs = runSearch;
  runSearch = function () { _rs.apply(null, arguments); setTimeout(paintFails, 40); };

})();
