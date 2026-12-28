/* ==========================================================================
   quran-nav.js — التنقل بالجزء والحزب والصفحة في صفحات السور
   --------------------------------------------------------------------------
   يضيف شريطًا تحت عنوان السورة:
     · الموضع الحالي: الجزء · الحزب · الصفحة، ويتحدّث مع التمرير.
     · الانتقال: اختيار جزء أو حزب أو صفحة يفتح أول آية فيها.
   البيانات من data/quran-positions.json المبني من quran-data.xml (تنزيل، CC-BY).
   لا يلمس نص القرآن: كل الإضافات عناصر جديدة حول الآيات.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__jqNav) return;
  window.__jqNav = 1;

  var MAIN = document.querySelector('main');
  if (!MAIN) return;
  var m = location.pathname.match(/\/quran\/(\d{1,3})(?:\.html)?\/?$/) ||
          location.pathname.match(/\/quran-stage\/(\d{1,3})\.html$/);
  var S = m ? parseInt(m[1], 10) : 0;
  if (!(S >= 1 && S <= 114)) return;

  var AY = [].slice.call(MAIN.querySelectorAll('p.a[id^="a"]'));
  if (!AY.length) return;

  var D = '٠١٢٣٤٥٦٧٨٩';
  function ar(x) { return String(x).replace(/[0-9]/g, function (c) { return D[+c]; }); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }

  var DATA = null;

  /* آخر نقطة بداية ≤ الموضع */
  function pick(list, g) {
    var lo = 0, hi = list.length - 1, ans = list[0];
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (list[mid][3] <= g) { ans = list[mid]; lo = mid + 1; } else { hi = mid - 1; }
    }
    return ans;
  }

  function gIndex(aya) { return DATA.suras[S - 1][2] + (aya - 1); }

  var MQ = window.matchMedia ? window.matchMedia('(max-width:700px)') : null;
  function compact() { return !!(MQ && MQ.matches); }
  function fmtPos(p, aya) {
    if (compact()) {
      return 'ج ' + ar(p.juz) + ' · ح ' + ar(p.hizb) + ' · ص ' + ar(p.page) + ' · آ ' + ar(aya);
    }
    return 'الجزء ' + ar(p.juz) + ' · الحزب ' + ar(p.hizb) + ' · الصفحة ' + ar(p.page) + ' · الآية ' + ar(aya);
  }

  function positionOf(aya) {
    var g = gIndex(aya);
    var j = pick(DATA.juz, g);
    var q = pick(DATA.quarter, g);
    var p = pick(DATA.page, g);
    return { juz: j[0], hizb: Math.ceil(q[0] / 4), page: p[0] };
  }

  /* ---------- بناء الشريط ---------- */
  var bar = el('div', 'qnav');
  bar.setAttribute('dir', 'rtl');

  var now = el('div', 'qnav-now');
  var nowTxt = el('span', 'qnav-txt', '');
  now.appendChild(nowTxt);

  var jump = el('div', 'qnav-jump');
  function makeSel(label, count, id) {
    var wrap = el('label', 'qnav-f');
    wrap.appendChild(el('span', 'qnav-lb', label));
    var s = el('select', 'qnav-sel');
    s.id = id;
    var o0 = el('option', null, '—'); o0.value = ''; s.appendChild(o0);
    for (var i = 1; i <= count; i++) {
      var o = el('option', null, ar(i)); o.value = i; s.appendChild(o);
    }
    wrap.appendChild(s);
    return wrap;
  }
  jump.appendChild(makeSel('جزء', 30, 'qnav-juz'));
  jump.appendChild(makeSel('حزب', 60, 'qnav-hizb'));
  jump.appendChild(makeSel('صفحة', 604, 'qnav-page'));

  var toggle = el('button', 'qnav-toggle', 'الانتقال إلى…');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', function () {
    var open = bar.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var f = document.getElementById('qnav-juz'); if (f) f.focus(); }
  });

  bar.appendChild(now);
  bar.appendChild(toggle);
  bar.appendChild(jump);

  var meta = document.querySelector('.meta');
  if (meta && meta.parentNode) meta.parentNode.insertBefore(bar, meta.nextSibling);
  else MAIN.parentNode.insertBefore(bar, MAIN);

  /* ---------- التنقل ---------- */
  function goTo(sura, aya) {
    if (sura === S) {
      var t = document.getElementById('a' + aya);
      if (t) { t.scrollIntoView({ block: 'center' }); flash(t); }
      return;
    }
    var base = /\/quran-stage\//.test(location.pathname) ? '/quran-stage/' : '/quran/';
    location.href = base + sura + (base === '/quran/' ? '.html' : '.html') + '#a' + aya;
  }

  function flash(node) {
    node.style.transition = 'background-color .35s';
    var old = node.style.backgroundColor;
    node.style.backgroundColor = 'rgba(201,162,39,.28)';
    setTimeout(function () { node.style.backgroundColor = old; }, 900);
  }

  function onPick(kind, value) {
    if (!value || !DATA) return;
    var row = (kind === 'juz' ? DATA.juz : kind === 'hizb' ? DATA.quarter : DATA.page)
      .filter(function (r) {
        if (kind === 'juz') return r[0] === +value;
        if (kind === 'hizb') return r[0] === (+value - 1) * 4 + 1;
        return r[0] === +value;
      })[0];
    if (!row) return;
    goTo(row[1], row[2]);
  }

  ['juz', 'hizb', 'page'].forEach(function (k) {
    var s = document.getElementById('qnav-' + k);
    if (s) s.addEventListener('change', function () { onPick(k, s.value); });
  });

  /* ---------- الموضع الحالي مع التمرير ---------- */
  var cur = 0;
  function syncSels(p) {
    if (!p) return;
    var sj = document.getElementById('qnav-juz'), sh = document.getElementById('qnav-hizb'), sp = document.getElementById('qnav-page');
    if (sj && sj.value !== String(p.juz)) sj.value = p.juz;
    if (sh && sh.value !== String(p.hizb)) sh.value = p.hizb;
    if (sp && sp.value !== String(p.page)) sp.value = p.page;
  }

  function updateNow() {
    if (!DATA) return;
    var mid = window.innerHeight * 0.35, best = AY[0], i;
    for (i = 0; i < AY.length; i++) {
      var r = AY[i].getBoundingClientRect();
      if (r.top <= mid) best = AY[i]; else break;
    }
    if (window.scrollY < 40) best = AY[0];
    var aya = parseInt(best.id.slice(1), 10);
    if (aya === cur) return;
    cur = aya;
    var p = positionOf(aya);
    nowTxt.textContent = fmtPos(p, aya);
    syncSels(p);
  }

  if (MQ && MQ.addEventListener) MQ.addEventListener('change', function () { cur = 0; updateNow(); });

  var raf = 0;
  window.addEventListener('scroll', function () {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; updateNow(); });
  }, { passive: true });

  /* ---------- تحميل البيانات ---------- */
  var x = new XMLHttpRequest();
  x.open('GET', '/data/quran-positions.json', true);
  x.timeout = 20000;
  x.onreadystatechange = function () {
    if (x.readyState !== 4) return;
    if (x.status >= 200 && x.status < 300) {
      try { DATA = JSON.parse(x.responseText); } catch (e) { DATA = null; }
    }
    if (DATA) {
      bar.classList.add('on');
      updateNow();
      /* فتح مباشر على آية من الرابط */
      var hm = (location.hash || '').match(/^#a(\d+)$/);
      if (hm) {
        cur = parseInt(hm[1], 10);
        var pp = positionOf(cur);
        nowTxt.textContent = fmtPos(pp, cur);
        setTimeout(function () {
          var t = document.getElementById('a' + cur);
          if (t) t.scrollIntoView({ block: 'start' });
          setTimeout(function () { updateNow(); }, 120);
        }, 400);
      }
    } else {
      nowTxt.textContent = 'تعذّر تحميل بيانات الأجزاء والصفحات.';
    }
  };
  x.onerror = x.ontimeout = function () { nowTxt.textContent = 'تعذّر تحميل بيانات الأجزاء والصفحات.'; };
  x.send();
})();
