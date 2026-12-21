/* اختبار الحفظ — أسئلة من النص نفسه، أوفلاين بالكامل وبلا أي خدمة خارجية.
   الأنواع: أكمل الآية · الآية التالية · في أي سورة · الكلمة الناقصة · رتّب الآيات */
(function () {
  'use strict';
  var srcSel, startBtn, body, progEl;
  var pool = [], qs = [], qi = 0, score = 0, wrongs = [];
  var KEY_MEM = 'qapp2.mem', KEY_ERR = 'qapp2.err';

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
  function gidx(s, a) { return SURAS()[s - 1].start + (a - 1); }
  function suraOf(g) { var S = SURAS(), i = 0; for (i = S.length - 1; i >= 0; i--) if (S[i].start <= g) return i + 1; return 1; }
  function ayaOf(g) { return g - SURAS()[suraOf(g) - 1].start + 1; }
  function norm(s) {
    return String(s).replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u06DF-\u06E8]/g, '')
      .replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064A0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  }
  function words(s) { return String(s).split(/\s+/).filter(Boolean); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rnd(n) { return Math.floor(Math.random() * n); }

  /* ---------- المصادر ---------- */
  function memRanges() { try { return JSON.parse(localStorage.getItem(KEY_MEM) || '[]'); } catch (e) { return []; } }
  function buildPool(kind) {
    var out = [], i;
    if (kind === 'mem') {
      memRanges().forEach(function (r) {
        for (i = r.f; i <= r.t; i++) out.push(gidx(r.s, i));
      });
      if (!out.length) return [];
      if (out.length > 400) out = shuffle(out).slice(0, 400);
      return out;
    }
    if (kind === 'sura') {
      var s = window.qSuraNow || 1, su = SURAS()[s - 1];
      for (i = 0; i < su.ayas; i++) out.push(su.start + i);
      return out;
    }
    for (i = 0; i < AY().length; i++) out.push(i);
    return out;
  }

  /* ---------- بناء الأسئلة ---------- */
  function opts(correct, others, key) {
    var set = [correct], seen = {}; seen[key(correct)] = 1;
    shuffle(others).forEach(function (o) {
      if (set.length >= 4) return;
      var k = key(o);
      if (seen[k]) return;
      seen[k] = 1; set.push(o);
    });
    return shuffle(set);
  }
  function qComplete(g) {
    var w = words(AY()[g]);
    if (w.length < 4) return null;
    var cut = Math.max(2, Math.floor(w.length / 2));
    var head = w.slice(0, cut).join(' '), tail = w.slice(cut).join(' ');
    var others = [];
    for (var i = 0; i < 24; i++) {
      var g2 = rnd(AY().length), w2 = words(AY()[g2]);
      if (g2 === g || w2.length < 4) continue;
      var c2 = Math.max(2, Math.floor(w2.length / 2));
      others.push(w2.slice(c2).join(' '));
    }
    return { type: 'complete', g: g, prompt: L('كمّل الآية', 'Complete the ayah'), text: head + ' …', correct: tail,
      options: opts(tail, others, function (x) { return norm(x).slice(0, 40); }) };
  }
  function qNext(g) {
    if (g + 1 >= AY().length) return null;
    var nxt = words(AY()[g + 1]).slice(0, 5).join(' ');
    var others = [];
    for (var i = 0; i < 24; i++) { var g2 = rnd(AY().length - 1); others.push(words(AY()[g2]).slice(0, 5).join(' ')); }
    var head = words(AY()[g]).slice(0, 8).join(' ');
    return { type: 'next', g: g, prompt: L('ما الآية التي تليها؟', 'What comes next?'), text: head + ' …', correct: nxt,
      options: opts(nxt, others, function (x) { return norm(x).slice(0, 30); }) };
  }
  function qSura(g) {
    var s = suraOf(g);
    var others = [];
    for (var i = 0; i < 24; i++) others.push(SURAS()[rnd(SURAS().length)].name);
    var head = words(AY()[g]).slice(0, 7).join(' ');
    return { type: 'sura', g: g, prompt: L('هذه الآية في أي سورة؟', 'Which surah?'), text: head + ' …',
      correct: SURAS()[s - 1].name, options: opts(SURAS()[s - 1].name, others, function (x) { return x; }) };
  }
  function qMissing(g) {
    var w = words(AY()[g]);
    if (w.length < 5) return null;
    var at = 1 + rnd(w.length - 2);
    var correct = w[at], masked = w.slice(); masked[at] = '…';
    var others = [];
    for (var i = 0; i < 30; i++) {
      var w2 = words(AY()[rnd(AY().length)]);
      if (w2.length > 3) others.push(w2[rnd(w2.length)]);
    }
    return { type: 'missing', g: g, prompt: L('الكلمة الناقصة', 'Missing word'), text: masked.join(' '),
      correct: correct, options: opts(correct, others, function (x) { return norm(x); }) };
  }
  function qOrder(poolArr) {
    var g = pick(poolArr), s = suraOf(g), a = ayaOf(g);
    var su = SURAS()[s - 1], items = [];
    for (var i = 0; i < 4; i++) {
      var gi = su.start + a - 1 + i;
      if (gi >= su.start + su.ayas) break;
      items.push({ g: gi, t: words(AY()[gi]).slice(0, 6).join(' ') });
    }
    if (items.length < 3) return null;
    var shuffled = shuffle(items.slice());
    return { type: 'order', g: g, prompt: L('رتّب الآيات', 'Put the ayahs in order'), text: L('اضغط الآيات بالترتيب', 'Tap the ayahs in order'),
      items: shuffled, answer: items.map(function (x) { return x.g; }), picked: [] };
  }
  function makeQ(poolArr) {
    var makers = [qComplete, qNext, qSura, qMissing];
    for (var t = 0; t < 12; t++) {
      var g = pick(poolArr), q = null;
      var kind = rnd(5);
      if (kind === 4) q = qOrder(poolArr);
      else q = makers[kind](g);
      if (q) return q;
    }
    return null;
  }

  /* ---------- سجل الأخطاء ---------- */
  function logErr(g) {
    var all = [];
    try { all = JSON.parse(localStorage.getItem(KEY_ERR) || '[]'); } catch (e) { all = []; }
    var key = suraOf(g) + ':' + ayaOf(g), found = null;
    for (var i = 0; i < all.length; i++) if (all[i].k === key) { found = all[i]; break; }
    if (found) { found.n = (found.n || 1) + 1; found.at = Date.now(); }
    else all.push({ k: key, s: suraOf(g), a: ayaOf(g), n: 1, at: Date.now() });
    try { localStorage.setItem(KEY_ERR, JSON.stringify(all.slice(-200))); } catch (e) {}
  }

  /* ---------- العرض ---------- */
  function paint() {
    if (qi >= qs.length) { finish(); return; }
    var q = qs[qi];
    var html = '<div class="qzq"><span class="qzk">' + q.prompt + '</span>';
    html += '<p class="qzt">' + q.text + '</p></div>';
    if (q.type === 'order') {
      html += '<div class="qzopts qzorder">' + q.items.map(function (it, i) {
        return '<button data-i="' + i + '" data-g="' + it.g + '">' + it.t + '</button>';
      }).join('') + '</div>';
    } else {
      html += '<div class="qzopts">' + q.options.map(function (o, i) {
        return '<button data-i="' + i + '">' + o + '</button>';
      }).join('') + '</div>';
    }
    body.innerHTML = html;
    progEl.textContent = L('سؤال ' + arn(qi + 1) + ' من ' + arn(qs.length) + ' · صح ' + arn(score), 'Q ' + (qi + 1) + '/' + qs.length + ' · score ' + score);
    body.querySelectorAll('.qzopts button').forEach(function (b) { b.addEventListener('click', onClick); });
  }
  function onClick(e) {
    var q = qs[qi], btn = e.currentTarget, ok = false;
    if (q.type === 'order') {
      var g = +btn.getAttribute('data-g');
      var want = q.answer[q.picked.length];
      if (g === want) { btn.classList.add('ok'); btn.disabled = true; q.picked.push(g); }
      else { btn.classList.add('bad'); logErr(g); }
      if (q.picked.length === q.answer.length) {
        ok = true; score++;
        body.querySelectorAll('.qzopts button').forEach(function (x) { x.disabled = true; });
      } else return;
    } else {
      var val = btn.textContent;
      ok = norm(val) === norm(q.correct);
      body.querySelectorAll('.qzopts button').forEach(function (x) {
        x.disabled = true;
        if (norm(x.textContent) === norm(q.correct)) x.classList.add('ok');
      });
      if (!ok) { btn.classList.add('bad'); logErr(q.g); }
      else score++;
    }
    progEl.textContent = L('سؤال ' + arn(qi + 1) + ' من ' + arn(qs.length) + ' · صح ' + arn(score), 'Q ' + (qi + 1) + '/' + qs.length + ' · score ' + score);
    setTimeout(function () { qi++; paint(); }, ok ? 550 : 1100);
  }
  function finish() {
    var pct = Math.round(score / qs.length * 100);
    body.innerHTML = '<div class="qzend"><b>' + L('نتيجتك: ' + arn(score) + ' من ' + arn(qs.length) + ' (' + arn(pct) + '%)', 'Score ' + score + '/' + qs.length) + '</b>' +
      '<p>' + (pct >= 80 ? L('ما شاء الله، ثابت. كرّر غدًا على المدى نفسه.', 'Solid. Repeat tomorrow.') : L('راجع هذا المدى في شاشة التحفيظ ثم اختبر نفسك مرة أخرى.', 'Review this range in the memorization screen, then retest.')) + '</p>' +
      '<button id="qzAgain" class="primary">' + L('اختبار جديد', 'New test') + '</button></div>';
    progEl.textContent = '';
    var ag = document.getElementById('qzAgain');
    if (ag) ag.addEventListener('click', start);
  }
  function start() {
    var kind = srcSel.value;
    pool = buildPool(kind);
    if (pool.length < 3) {
      body.innerHTML = '<p class="hznone">' + L('لا يوجد مدى محفوظ بعد — سجّل مدى من شاشة التحفيظ، أو اختر «السورة الحالية».', 'No memorized range yet — save one from the memorization screen, or pick the current surah.') + '</p>';
      return;
    }
    qs = []; qi = 0; score = 0; wrongs = [];
    for (var i = 0; i < 6; i++) { var q = makeQ(pool); if (q) qs.push(q); }
    if (!qs.length) { body.innerHTML = '<p class="hznone">' + L('تعذّر بناء أسئلة من هذا المدى.', 'Cannot build questions from this range.') + '</p>'; return; }
    paint();
  }

  function init() {
    srcSel = document.getElementById('qzSrc');
    if (!srcSel) return;
    startBtn = document.getElementById('qzStart');
    body = document.getElementById('qzBody');
    progEl = document.getElementById('qzProg');
    startBtn.addEventListener('click', start);
    document.addEventListener('qi18n', function () { if (progEl) progEl.textContent = ''; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
