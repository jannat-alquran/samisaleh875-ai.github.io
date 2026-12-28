/* متشابهات الآيات — تتولّد من نص المصحف نفسه على الجهاز، بلا أي خدمة خارجية.
   الفكرة: تُقسَّم كل آية مقاطع من ٣ كلمات، والآيات التي تشترك في مقاطع تظهر كمتشابهات. */
(function () {
  'use strict';
  var suraSel, ayaSel, listEl, noteEl;
  var index = null, building = false;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function AY() { return window.AYTEXT || []; }
  function SURAS() { return window.QSURAS || []; }
  function suraOf(g) { var S = SURAS(), i = 0; for (i = S.length - 1; i >= 0; i--) if (S[i].start <= g) return i + 1; return 1; }
  function ayaOf(g) { return g - SURAS()[suraOf(g) - 1].start + 1; }
  function norm(s) {
    return String(s).replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u06DF-\u06E8]/g, '')
      .replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064A0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  }

  function build() {
    if (index || building) return index;
    building = true;
    index = {};
    var t = AY();
    for (var g = 0; g < t.length; g++) {
      var w = norm(t[g]).split(' ').filter(Boolean);
      if (w.length < 3) continue;
      var seen = {};
      for (var i = 0; i + 2 < w.length; i++) {
        var k = w[i] + ' ' + w[i + 1] + ' ' + w[i + 2];
        if (seen[k]) continue;
        seen[k] = 1;
        (index[k] || (index[k] = [])).push(g);
      }
    }
    building = false;
    return index;
  }
  function similar(g, limit) {
    var idx = build(); if (!idx) return [];
    var w = norm(AY()[g]).split(' ').filter(Boolean);
    var score = {}, seen = {};
    for (var i = 0; i + 2 < w.length; i++) {
      var k = w[i] + ' ' + w[i + 1] + ' ' + w[i + 2];
      if (seen[k]) continue;
      seen[k] = 1;
      var arr = idx[k] || [];
      if (arr.length > 40) continue;
      for (var j = 0; j < arr.length; j++) {
        var g2 = arr[j];
        if (g2 === g) continue;
        score[g2] = (score[g2] || 0) + 1;
      }
    }
    var out = Object.keys(score).map(function (k2) { return { g: +k2, n: score[k2] }; });
    out.sort(function (a, b) { return b.n - a.n; });
    out = out.filter(function (x) { return x.n >= 2; });
    return out.slice(0, limit || 10);
  }

  /* الفرق الآلي: الكلمات اللي في الآية المتشابهة ومش في الآية المختارة */
  function diffHTML(txt, baseWords) {
    var w = String(txt).split(/\s+/);
    var set = {};
    for (var i = 0; i < baseWords.length; i++) set[baseWords[i]] = 1;
    return w.map(function (x) {
      var n = norm(x);
      return (n && !set[n]) ? '<mark class="mtdiff">' + x + '</mark>' : x;
    }).join(' ');
  }
  var backG = null, cameFrom = false;

  function render() {
    if (!SURAS().length || !suraSel || !suraSel.value) return;
    var s = +suraSel.value || 1, a = +ayaSel.value || 1;
    var su = SURAS()[s - 1];
    var g = su.start + a - 1;
    listEl.innerHTML = '<p class="hznone">' + L('جارٍ البحث عن المتشابهات…', 'Looking for similar ayahs…') + '</p>';
    setTimeout(function () {
      if (!AY().length) {
        var w0 = window.__mtWait || (window.__mtWait = Date.now());
        if (Date.now() - w0 < 12000) { setTimeout(render, 350); return; }
        window.__mtWait = 0;
        listEl.innerHTML = '<p class="hznone">' + L('بيانات الآيات قيد التحميل…', 'Ayah data is still loading…') + '</p>';
        return;
      }
      window.__mtWait = 0;
      var res = similar(g, 12);
      var baseW = norm(AY()[g]).split(' ').filter(Boolean);
      var html = (cameFrom && backG !== null ? '<button class="mtback" id="mtBack">↩ ' + L('ارجع لمكاني', 'Back to my place') + '</button>' : '');
      html += '<div class="mtq"><b>' + L('الآية المختارة', 'Selected ayah') + '</b><p>' + (AY()[g] || '') + ' <span class="num">' + L('الآية ', 'Ayah ') + arn(a) + '</span></p></div>';
      if (!res.length) {
        html += '<p class="hznone">' + L('لا توجد آيات متشابهة معها في اللفظ.', 'No similar ayahs found.') + '</p>';
      } else {
        html += '<p class="mtnote">' + L('آيات يُشتبه في تشابهها أثناء الحفظ:', 'Ayahs easily confused with it:') + '</p>';
        html += res.map(function (x) {
          var s2 = suraOf(x.g), a2 = ayaOf(x.g);
          return '<button class="mtitem" data-g="' + x.g + '"><span class="mts">' + SURAS()[s2 - 1].name + ' · ' + arn(a2) + '</span><span class="mtt">' + diffHTML(AY()[x.g], baseW) + '</span></button>';
        }).join('');
      }
      listEl.innerHTML = html;
      var bk = document.getElementById('mtBack');
      if (bk) bk.addEventListener('click', function () {
        var gg = backG; backG = null; cameFrom = false;
        document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
        if (window.qGoAyah) window.qGoAyah(suraOf(gg), ayaOf(gg));
      });
      listEl.querySelectorAll('.mtitem').forEach(function (b) {
        b.addEventListener('click', function () {
          var gg = +b.getAttribute('data-g');
          document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
          if (window.qGoAyah) window.qGoAyah(suraOf(gg), ayaOf(gg));
        });
      });
    }, 30);
  }

  function fillSuras() {
    var S = SURAS();
    if (!S.length) { setTimeout(fillSuras, 400); return; }
    suraSel.innerHTML = S.map(function (s, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + s.name + '</option>'; }).join('');
    var cur = window.qSuraNow || 1;
    suraSel.value = String(cur);
    fillAyas();
  }
  function fillAyas() {
    var s = +suraSel.value || 1, n = SURAS()[s - 1].ayas;
    ayaSel.innerHTML = '';
    for (var i = 1; i <= n; i++) ayaSel.innerHTML += '<option value="' + i + '">' + arn(i) + '</option>';
    render();
  }
  function init() {
    suraSel = document.getElementById('mutSura');
    if (!suraSel) return;
    ayaSel = document.getElementById('mutAya');
    listEl = document.getElementById('mutList');
    noteEl = document.getElementById('mutNote');
    fillSuras();
    suraSel.addEventListener('change', fillAyas);
    ayaSel.addEventListener('change', render);
    document.addEventListener('qi18n', render);
  }
  window.QMUT = {
    open: function () { fillSuras(); },
    openAt: function (g, fromG) {
      if (!SURAS().length) { setTimeout(function () { window.QMUT.openAt(g, fromG); }, 400); return; }
      cameFrom = (fromG !== undefined);
      backG = cameFrom ? fromG : g;
      var s2 = suraOf(g), a2 = ayaOf(g);
      fillSuras();
      suraSel.value = String(s2);
      fillAyas();
      ayaSel.value = String(a2);
      render();
      if (window.openOnly) openOnly('#mutSheet'); else { var m = document.getElementById('mutSheet'); if (m) { m.hidden = false; m.classList.add('open'); } }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
