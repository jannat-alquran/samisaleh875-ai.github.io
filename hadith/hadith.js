/* hadith.js — قسم الحديث الشريف · جَنَّة القُرءان
   بحث مطبّع + فلاتر + أدوات قراءة. كل التحسينات تدريجية: الصفحة تعمل بدونها. */
(function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var COLLS = ['bukhari', 'muslim', 'nawawi', 'qudsi', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah', 'malik'];
  var NAMES = { bukhari: 'صحيح البخاري', muslim: 'صحيح مسلم', nawawi: 'الأربعين النووية', qudsi: 'الأحاديث القدسية',
    abudawud: 'سنن أبي داود', tirmidhi: 'جامع الترمذي', nasai: 'سنن النسائي', ibnmajah: 'سنن ابن ماجه', malik: 'موطأ مالك' };
  var FILES = { bukhari: 46, muslim: 56 };
  var cache = {}, books = null, loading = {};

  /* ---------- تطبيع عربي مطابق لتطبيع بناء الفهرس ---------- */
  function norm(s) {
    s = String(s || '');
    s = s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u08F0-\u08FF]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه');
    for (var i = 0; i < 10; i++) s = s.split(AR.charAt(i)).join(String(i));
    s = s.replace(/[\u060C\u061B\u061F\u066A-\u066D\u06D4\uFD3E\uFD3F]/g, ' ');
    s = s.replace(/[^\w\u0600-\u06FF]+/g, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }
  function el(id) { return document.getElementById(id); }
  function txt(n) { return String(n).replace(/\d/g, function (d) { return AR.charAt(+d); }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- جلب ---------- */
  function get(url) {
    return fetch(url, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function loadColl(c) {
    if (cache[c]) return Promise.resolve(cache[c]);
    if (loading[c]) return loading[c];
    loading[c] = get('/hadith/search/' + c + '.json').then(function (d) { cache[c] = d; return d; })
      .catch(function (e) { delete loading[c]; throw e; });
    return loading[c];
  }

  /* ---------- البحث ---------- */
  var state = { q: '', coll: '', book: '', page: 1, rows: [], ms: 0, mode: '' };

  function runSearch() {
    var q = state.q, nq = norm(q), out = [];
    if (!nq) { state.rows = []; render(); return; }
    var tokens = nq.split(' ').filter(function (t) { return t.length >= 2 || /^[0-9]+$/.test(t); });
    if (!tokens.length) { state.rows = []; state.q = q; state.mode = 'قصيرة'; state.ms = 0; render(); return; }
    var isNum = /^[0-9]+$/.test(nq);
    var scope = state.coll ? [state.coll] : COLLS;
    var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    var exact = 0;
    scope.forEach(function (c) {
      var rows = cache[c] || [];
      for (var i = 0; i < rows.length; i++) {
        var n = rows[i][0], book = rows[i][1], snip = rows[i][2], t = rows[i][3];
        if (state.book && String(book) !== String(state.book)) continue;
        var hit = false, kind = 0;
        if (isNum) {
          if (String(n).indexOf(nq) === 0) { hit = true; kind = 2; }
        } else {
          if (t.indexOf(nq) >= 0) { hit = true; kind = 2; exact++; }
          else {
            var all = true;
            for (var k = 0; k < tokens.length; k++) { if (t.indexOf(tokens[k]) < 0) { all = false; break; } }
            if (all) { hit = true; kind = 1; }
          }
        }
        if (hit) out.push({ c: c, n: n, book: book, s: snip, kind: kind, ord: out.length });
      }
    });
    out.sort(function (a, b) {
      if (a.kind !== b.kind) return b.kind - a.kind;
      if (a.c !== b.c) return COLLS.indexOf(a.c) - COLLS.indexOf(b.c);
      if (a.book !== b.book) return a.book - b.book;
      return a.n - b.n;
    });
    state.rows = out;
    state.ms = Math.round(((window.performance && performance.now) ? performance.now() : Date.now()) - t0);
    state.mode = isNum ? 'رقم' : (exact ? 'تامة' : 'جزئية');
    state.page = 1;
    render();
  }

  function bookName(c, b) {
    if (!books || !books[c]) return '';
    var x = books[c][String(b)];
    return x ? x.name : '';
  }

  function render() {
    var res = el('res'), stat = el('qstat'), pager = el('pager');
    if (!res) return;
    var rows = state.rows;
    if (!state.q.trim()) { res.innerHTML = ''; if (stat) stat.textContent = ''; if (pager) pager.innerHTML = ''; return; }
    if (!rows.length) {
      var msg = state.mode === 'قصيرة' ? 'اكتب حرفين على الأقل، أو رقم الحديث.' : 'مفيش نتيجة مطابقة. جرّب كلمة واحدة، أو من غير تشكيل، أو غيّر المجموعة.';
      res.innerHTML = '<p class="hx-hint">' + msg + '</p>';
      if (stat) stat.textContent = state.mode === 'قصيرة' ? '' : ('صفر نتيجة · ' + state.ms + ' م.ث');
      if (pager) pager.innerHTML = '';
      return;
    }
    var per = 20, pages = Math.ceil(rows.length / per), p = Math.min(state.page, pages);
    var start = (p - 1) * per, html = '';
    for (var i = start; i < Math.min(start + per, rows.length); i++) {
      var r = rows[i];
      var bn = bookName(r.c, r.book);
      var url = FILES[r.c] ? '/hadith/' + r.c + '/' + r.book + '#h' + r.n : '/hadith/' + r.c + '#h' + r.n;
      html += '<article class="hx-res"><div class="hx-res-top">' +
        '<span class="hx-badge">' + esc(NAMES[r.c]) + '</span>' +
        '<span class="hx-res-num">' + txt(r.n) + '</span>' +
        (bn ? '<span>' + esc(bn) + '</span>' : '') +
        (r.kind === 1 ? '<span>· مطابقة جزئية</span>' : '') +
        '</div><a href="' + url + '">' + esc(r.s) + '…</a></article>';
    }
    res.innerHTML = html;
    if (stat) stat.textContent = txt(rows.length) + ' نتيجة · مطابقة ' + state.mode + ' · ' + state.ms + ' م.ث';
    if (pager) {
      pager.innerHTML = pages > 1 ?
        '<button class="hx-btn" id="pPrev" type="button"' + (p <= 1 ? ' disabled' : '') + '>السابق</button>' +
        '<span class="hx-page-info">صفحة ' + txt(p) + ' من ' + txt(pages) + '</span>' +
        '<button class="hx-btn" id="pNext" type="button"' + (p >= pages ? ' disabled' : '') + '>التالي</button>' : '';
      var pv = el('pPrev'), nx = el('pNext');
      if (pv) pv.onclick = function () { state.page = p - 1; render(); el('res').scrollIntoView({ block: 'start' }); };
      if (nx) nx.onclick = function () { state.page = p + 1; render(); el('res').scrollIntoView({ block: 'start' }); };
    }
  }

  function initSearch() {
    var q = el('q'), fcol = el('fcol'), fbook = el('fbook');
    if (!q || !fcol) return;
    get('/hadith/data/books.json').then(function (d) { books = d; }).catch(function () { books = {}; });
    var timer = null, pending = false;

    function need() { return state.coll ? [state.coll] : COLLS; }

    function go() {
      var want = need(), missing = want.filter(function (c) { return !cache[c]; });
      state.q = q.value;
      if (!state.q.trim()) { runSearch(); return; }
      if (!missing.length) { runSearch(); return; }
      if (el('qstat')) el('qstat').textContent = 'بنجهّز فهرس البحث (أول مرة بس)…';
      Promise.all(missing.map(loadColl)).then(runSearch).catch(function () {
        if (el('qstat')) el('qstat').textContent = 'تعذّر تحميل فهرس البحث. جرّب تحديث الصفحة.';
      });
    }

    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(go, 220);
    }

    q.addEventListener('input', schedule);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { clearTimeout(timer); go(); } });
    fcol.addEventListener('change', function () {
      state.coll = fcol.value; state.book = ''; state.page = 1;
      fbook.innerHTML = '<option value="">كل الكتب</option>';
      if (state.coll && books && books[state.coll]) {
        fbook.disabled = false;
        Object.keys(books[state.coll]).sort(function (a, b) { return a - b; }).forEach(function (k) {
          var o = document.createElement('option'); o.value = k; o.textContent = books[state.coll][k].name;
          fbook.appendChild(o);
        });
      } else { fbook.disabled = true; }
      if (state.q.trim()) go();
    });
    fbook.addEventListener('change', function () { state.book = fbook.value; state.page = 1; if (state.q.trim()) go(); });
    var btn = el('qbtn');
    if (btn) btn.addEventListener('click', function () { clearTimeout(timer); go(); });
  }

  /* ---------- أدوات البطاقة ---------- */
  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
    var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return Promise.resolve();
  }

  function favKey() { return 'hx-fav-v1'; }
  function favList() { try { return JSON.parse(localStorage.getItem(favKey()) || '[]'); } catch (e) { return []; } }
  function favSave(a) { try { localStorage.setItem(favKey(), JSON.stringify(a)); } catch (e) {} }

  function cardActions() {
    var cards = document.querySelectorAll('.hx-card');
    if (!cards.length) return;
    Array.prototype.forEach.call(cards, function (card) {
      var matn = card.querySelector('.hx-matn');
      if (!matn) return;
      var acts = card.querySelector('.hx-acts');
      if (!acts) { acts = document.createElement('div'); acts.className = 'hx-acts'; card.appendChild(acts); }
      var num = (card.querySelector('.hx-num') || {}).textContent || '';
      var coll = card.getAttribute('data-coll') || '';
      var book = card.getAttribute('data-book') || '';
      var url = location.origin + location.pathname + '#' + card.id;

      function mk(label, fn, pressed) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = label;
        if (pressed !== undefined) b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
        b.addEventListener('click', fn); acts.appendChild(b); return b;
      }
      mk('نسخ المتن', function () {
        copyText(matn.innerText.trim()).then(function () { flash('اتنسخ المتن'); });
      });
      mk('نسخ الإحالة', function () {
        var cite = (NAMES[coll] || coll) + (book ? ' — ' + book : '') + ' — حديث ' + num + ' — ' + url;
        copyText(cite).then(function () { flash('اتنسخت الإحالة'); });
      });
      mk('نسخ الرابط', function () {
        copyText(url).then(function () { flash('اتنسخ الرابط'); });
      });
      var fav = favList().indexOf(url) >= 0;
      var fb = mk(fav ? 'محفوظ ✓' : 'حفظ', function () {
        var a = favList(), i = a.indexOf(url);
        if (i >= 0) { a.splice(i, 1); fb.textContent = 'حفظ'; fb.setAttribute('aria-pressed', 'false'); }
        else { a.push(url); fb.textContent = 'محفوظ ✓'; fb.setAttribute('aria-pressed', 'true'); }
        favSave(a);
      }, fav);
    });
    renderFavs();
  }

  function flash(msg) {
    var d = document.createElement('div');
    d.textContent = msg;
    d.style.cssText = 'position:fixed;inset-inline:0;bottom:18px;margin:auto;width:max-content;max-width:90%;background:#0b1a2b;color:#f2d79a;padding:9px 16px;border-radius:10px;font-size:16px;z-index:9999';
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 1600);
  }

  function renderFavs() {
    var box = el('favs');
    if (!box) return;
    var a = favList();
    if (!a.length) { box.innerHTML = ''; return; }
    var html = '<h2 class="hx-h2">المحفوظات على هذا الجهاز</h2><div class="hx-links">';
    a.slice(-40).reverse().forEach(function (u) {
      var label = u.split('#h')[1] || '';
      html += '<a href="' + esc(u) + '">حديث ' + esc(txt(label)) + '</a>';
    });
    html += '</div><p class="hx-hint">المحفوظات بتتخزن في متصفحك بس، ومفيش أي حساب أو إرسال.</p>';
    box.innerHTML = html;
  }

  /* ---------- أدوات القراءة ---------- */
  function readingTools() {
    if (document.getElementById('q')) return;   /* الرئيسية فيها البحث، مش محتاجة شريط القراءة */
    var first = document.querySelector('.hx-card');
    if (!first) return;
    var wrap = document.querySelector('main');
    if (!wrap) return;
    var bar = document.createElement('div');
    bar.className = 'hx-links';
    bar.style.margin = '0 0 14px';
    var size = 0;
    try { size = parseInt(localStorage.getItem('hx-fs') || '0', 10) || 0; } catch (e) {}
    function apply() {
      Array.prototype.forEach.call(document.querySelectorAll('.hx-matn'), function (m) {
        m.style.fontSize = size ? (21 + size) + 'px' : '';
      });
      try { localStorage.setItem('hx-fs', String(size)); } catch (e) {}
    }
    var minus = document.createElement('button'); minus.className = 'hx-btn'; minus.type = 'button'; minus.textContent = 'تصغير الخط';
    var plus = document.createElement('button'); plus.className = 'hx-btn'; plus.type = 'button'; plus.textContent = 'تكبير الخط';
    minus.onclick = function () { size = Math.max(-3, size - 1); apply(); };
    plus.onclick = function () { size = Math.min(8, size + 1); apply(); };
    bar.appendChild(plus); bar.appendChild(minus);
    var key = 'hx-pos:' + location.pathname, saved = 0;
    try { saved = parseInt(localStorage.getItem(key) || '0', 10) || 0; } catch (e) {}
    if (saved > 600) {
      var back = document.createElement('button'); back.className = 'hx-btn'; back.type = 'button'; back.textContent = 'ارجع لموضع قراءتك';
      back.onclick = function () { window.scrollTo({ top: saved, behavior: 'smooth' }); };
      bar.appendChild(back);
    }
    wrap.insertBefore(bar, wrap.firstChild);
    apply();
    var t = null;
    window.addEventListener('scroll', function () {
      clearTimeout(t);
      t = setTimeout(function () { try { localStorage.setItem(key, String(Math.round(window.scrollY))); } catch (e) {} }, 400);
    }, { passive: true });
  }

  function hashHit() {
    var h = location.hash || '';
    if (!/^#h[0-9.-]+$/.test(h)) return;
    var target = document.getElementById(h.slice(1));
    if (!target) return;
    target.classList.add('hx-hit');
    setTimeout(function () { target.scrollIntoView({ block: 'center' }); }, 60);
  }

  function boot() {
    initSearch();
    cardActions();
    readingTools();
    hashHit();
    window.addEventListener('hashchange', hashHit);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
