/* علامات التجويد — نقاط تحت الحروف، بلا أي تغيير في نص القرآن.
   المصدر: اتفاق مرجعين (quran.com × cpfair/quran-tajweed). التفاصيل في /rights/. */
(function () {
  'use strict';
  var me = document.currentScript;
  var surah = (me && me.getAttribute('data-surah')) || window.__TJ_SURAH;
  if (!surah) return;
  surah = String(surah);

  var RULES = {
    ghunna: { n: 'غُنَّة', d: 'صوت يخرج من الخيشوم، في النون والميم المشددتين وفي إدغام النون والتنوين في حروف «ينمو» مقدار حركتين.' },
    ikhfa: { n: 'إخفاء', d: 'نون ساكنة أو تنوين بعدها حرف من بقية الحروف الخمسة عشر، فتُخفى النون بغنة مقدار حركتين.' },
    qalqala: { n: 'قلقلة', d: 'اضطراب الصوت في الحرف الساكن، وحروفها «قطب جد».' },
    idgham_no_ghunna: { n: 'إدغام بغير غنة', d: 'نون ساكنة أو تنوين بعدها لام أو راء، فتُدغم النون فيهما إدغامًا كاملًا بغير غنة.' },
    idgham_shafawi: { n: 'إدغام شفوي', d: 'ميم ساكنة بعدها ميم، فتُدغم الميم الأولى في الثانية وتصيران ميمًا مشددة بغنة.' },
    iqlab: { n: 'إقلاب', d: 'نون ساكنة أو تنوين بعدها باء، فتُقلب النون ميمًا مخفاة بغنة.' },
    ikhfa_shafawi: { n: 'إخفاء شفوي', d: 'ميم ساكنة بعدها باء، فتُخفى الميم بغنة من غير إدغام كامل.' }
  };

  var COMB = /[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7-\u06E8\u06EA-\u06ED]/;
  function isSkip(c) { return /\s/.test(c) || c === '\u0640' || c === '\u06DE'; }
  function isMark(c) { return COMB.test(c) || c === '\u0640' || c === '\u06DE'; }

  function lettersOf(p) {
    var out = [], w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null, false), node;
    while ((node = w.nextNode())) {
      if (node.parentNode && node.parentNode.closest && node.parentNode.closest('b')) continue;
      var s = node.nodeValue, i = 0;
      while (i < s.length) {
        if (isSkip(s[i])) { i++; continue; }
        var j = i + 1;
        while (j < s.length && isMark(s[j])) j++;
        out.push({ node: node, start: i, end: j });
        i = j;
      }
    }
    return out;
  }

  var panel = null, panelTitle = null, panelBody = null, panelRule = null;
  function ensurePanel() {
    if (panel) return;
    panel = document.createElement('div');
    panel.className = 'tj-panel';
    panel.setAttribute('role', 'status');
    panel.setAttribute('aria-live', 'polite');
    panelTitle = document.createElement('b');
    panelBody = document.createElement('span');
    panel.appendChild(panelTitle);
    panel.appendChild(panelBody);
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'tj-close';
    close.setAttribute('aria-label', 'إغلاق');
    close.textContent = '×';
    close.addEventListener('click', hide);
    panel.appendChild(close);
    document.body.appendChild(panel);
    document.addEventListener('click', function (e) {
      if (panel && !panel.contains(e.target) && !(e.target.closest && e.target.closest('.tj-d'))) hide();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  }
  function hide() { if (panel) panel.classList.remove('on'); }
  function show(key) {
    ensurePanel();
    var r = RULES[key];
    if (!r) return;
    panelTitle.textContent = r.n;
    panelBody.textContent = r.d;
    panel.classList.add('on');
  }

  function layout() {
    var ps = document.querySelectorAll('p.a');
    for (var k = 0; k < ps.length; k++) {
      var p = ps[k], n = p.id ? parseInt(p.id.replace('a', ''), 10) : 0;
      var marks = n && DATA[n];
      var old = p.querySelector('.tj-layer');
      if (old) old.parentNode.removeChild(old);
      if (!marks || !marks.length) continue;
      var L = lettersOf(p);
      if (!L.length) continue;
      if (p.style.position !== 'relative') p.style.position = 'relative';
      var layer = document.createElement('div');
      layer.className = 'tj-layer';
      for (var m = 0; m < marks.length; m++) {
        var idx = marks[m][0], key = marks[m][1], ref = L[idx];
        if (!ref) continue;
        var rng = document.createRange();
        try { rng.setStart(ref.node, ref.start); rng.setEnd(ref.node, ref.end); } catch (e) { continue; }
        var rects = rng.getClientRects();
        if (!rects.length) continue;
        var rect = rects[rects.length - 1], pr = p.getBoundingClientRect();
        var d = document.createElement('span');
        d.className = 'tj-d';
        d.setAttribute('data-r', key);
        d.setAttribute('title', RULES[key] ? RULES[key].n : '');
        d.style.left = (rect.left - pr.left + rect.width / 2) + 'px';
        d.style.top = (rect.bottom - pr.top - 1) + 'px';
        d.addEventListener('click', function (ev) { ev.stopPropagation(); show(this.getAttribute('data-r')); });
        layer.appendChild(d);
      }
      p.appendChild(layer);
    }
  }

  var DATA = {};
  fetch('/data/tajweed/' + surah + '.json', { credentials: 'omit' })
    .then(function (r) { return r.ok ? r.json() : {}; })
    .then(function (j) { DATA = j || {}; layout(); })
    .catch(function () { });
  window.addEventListener('resize', function () { clearTimeout(window.__tjT); window.__tjT = setTimeout(layout, 180); });
  window.addEventListener('orientationchange', function () { setTimeout(layout, 300); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(layout, 60); });
})();
