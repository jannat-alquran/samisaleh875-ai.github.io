/* جنة القرءان — راديو حسب المزاج
   تلاوات من mp3quran.net بروابط استماع فقط، ولا نستضيف أي ملف على الموقع. */
(function () {
  'use strict';

  var BASE = 'https://cdn.mp3quran.net/audio/';
  var ADD = {
    'ar.basit':    { id: 53, u: BASE + 'abdulbasit-abdulsamad/r3/' },
    'ar.basit_mj': { id: 51, u: BASE + 'abdulbasit-abdulsamad/r1/' },
    'ar.banna_mj': { id: 122, u: BASE + 'mahmoud-banna/r2/' }
  };
  var ADDNAME = {
    'ar.basit': 'عبدالباسط عبدالصمد (مرتل)',
    'ar.basit_mj': 'عبدالباسط عبدالصمد (مجود)',
    'ar.banna_mj': 'محمود علي البنا (مجود)'
  };
  var RNAME = {
    'ar.alafasy': 'مشاري العفاسي',
    'ar.husary': 'محمود خليل الحصري',
    'ar.minshawi': 'محمد صديق المنشاوي',
    'ar.shaatree': 'أبو بكر الشاطري',
    'ar.hudhaify': 'علي الحذيفي',
    'ar.basit': 'عبدالباسط عبدالصمد (مرتل)',
    'ar.basit_mj': 'عبدالباسط عبدالصمد (مجود)',
    'ar.banna_mj': 'محمود علي البنا (مجود)'
  };

  /* كل مزاج: قارئ + ترتيب سور. الوصف عن طابع التلاوة فقط. */
  var MOODS = [
    { k: 'tumanina', t: 'طمأنينة',    r: 'ar.basit_mj', s: [13, 55, 12],  d: 'تلاوة مجودة بتأنٍّ' },
    { k: 'focus',    t: 'تركيز',      r: 'ar.husary',   s: [18, 20, 36],  d: 'ترتيل واضح مبيّن الحروف' },
    { k: 'sleep',    t: 'نوم هادئ',   r: 'ar.minshawi', s: [67, 32, 76],  d: 'تلاوة هادئة بسور قصيرة' },
    { k: 'morning',  t: 'بداية يوم',  r: 'ar.alafasy',  s: [1, 36, 55],   d: 'تلاوة مرتلة بصوت متوسط' },
    { k: 'hifz',     t: 'مراجعة',     r: 'ar.hudhaify', s: [78, 67, 1],   d: 'ترتيل بطيء يصلح للترديد' }
  ];

  function el(id) { return document.getElementById(id); }
  function pad(n) { return ('00' + n).slice(-3); }
  function nameOf(n) {
    try {
      var L = (typeof S !== 'undefined' && S && S.length) ? S : (window.S && window.S.length ? window.S : null);
      if (L && L[n - 1] && L[n - 1].name) return L[n - 1].name;
    } catch (e) {}
    return 'سورة ' + n;
  }

  var au = null, curMood = null, idx = 0, playing = false;

  function status(t) { var s = el('mood_st'); if (s) s.textContent = t; }

  function mark(k) {
    var bs = document.querySelectorAll('#mood_card [data-mood]');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], on = b.getAttribute('data-mood') === k;
      if (on) b.classList.add('on'); else b.classList.remove('on');
      try {
        b.style.setProperty('background', on ? '#065f46' : '', 'important');
        b.style.setProperty('color', on ? '#fff' : '', 'important');
        b.style.setProperty('border-color', on ? '#03291f' : '', 'important');
        b.style.setProperty('box-shadow', on ? 'inset 0 0 0 3px #fff' : '', 'important');
      } catch (e) {}
    }
  }

  function stop() {
    playing = false;
    if (au) { try { au.pause(); au.removeAttribute('src'); au.load(); } catch (e) {} }
    mark('');
    status('متوقف.');
  }

  function showPlayer() {
    var w = el('mood_player');
    if (w && w.style.display === 'none') w.style.display = 'block';
  }

  function playIdx() {
    if (!curMood) return;
    showPlayer();
    var sur = curMood.s[idx];
    var m = window.MQ && window.MQ[curMood.r];
    if (!m) { status('القارئ غير متاح الآن.'); return; }
    var src = m.u + pad(sur) + '.mp3';
    playing = true;
    au.src = src;
    status('يُتلى الآن: ' + nameOf(sur) + ' — ' + (RNAME[curMood.r] || '') + ' (' + (idx + 1) + ' من ' + curMood.s.length + ')');
    var p = au.play();
    if (p && p.then) p.then(function () {}, function () {
      playing = false;
      status('تعذر تشغيل الصوت، تأكد من الإنترنت.');
    });
  }

  function next() {
    if (!playing || !curMood) return;
    idx++;
    if (idx >= curMood.s.length) {
      idx = 0;
      status('خلصت قائمة «' + curMood.t + '». اختار مزاج تاني أو اضغط تشغيل من جديد.');
      playing = false;
      mark('');
      return;
    }
    playIdx();
  }

  function pick(k, btn) {
    var m = null;
    for (var i = 0; i < MOODS.length; i++) if (MOODS[i].k === k) m = MOODS[i];
    if (!m) return;
    curMood = m; idx = 0;
    mark(k);
    playIdx();
  }

  function card() {
    var sec = document.getElementById('radio');
    if (!sec || document.getElementById('mood_card')) return;
    var wrap = document.createElement('div');
    wrap.className = 'card';
    wrap.id = 'mood_card';
    var btns = '';
    for (var i = 0; i < MOODS.length; i++) {
      btns += '<button type="button" class="b" data-mood="' + MOODS[i].k + '">' + MOODS[i].t + '</button>';
    }
    wrap.innerHTML =
      '<style>' +
      '#mood_card .b.on{background:#065f46;color:#fff;border-color:#03291f;box-shadow:inset 0 0 0 2px #fff}' +
      '#mood_btns{display:grid!important;grid-template-columns:repeat(6,1fr)!important;gap:10px!important;margin:10px 0!important;width:100%!important}' +
      '#mood_btns .b{grid-column:span 2!important;width:100%!important;font-size:18px!important;padding:8px 2px!important;min-height:60px!important;min-width:0!important;line-height:1.2!important;white-space:nowrap!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important}' +
      '#mood_btns .b:nth-child(4),#mood_btns .b:nth-child(5){grid-column:span 3!important}' +
      '</style>' +
      '<h2><svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7zm0 4v5l3.5 2 .9-1.6-2.6-1.5V7z"/></svg> راديو حسب المزاج</h2>' +
      '<p class="src" style="text-align:right;font-size:16px;line-height:1.7">اختار مزاجك، ويشتغل لك ترتيب تلاوة مناسب: قارئ وسور بالترتيب. كل مزاج بيقول لك طابع التلاوة (مجود، ترتيل واضح، بطيء للترديد…).</p>' +
      '<div id="mood_btns">' + btns + '</div>' +
      '<p class="src" id="mood_desc" style="text-align:right;font-size:15px;min-height:22px"></p>' +
      '<div id="mood_player" style="display:none">' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin:6px 0">' +
      '<button type="button" class="b" id="mood_stop">إيقاف</button>' +
      '<button type="button" class="b" id="mood_next">السورة اللي بعدها</button></div>' +
      '<audio id="mra" controls preload="none" style="width:100%"></audio>' +
      '<p class="src" id="mood_st" style="text-align:right;font-size:15px;line-height:1.7"></p>' +
      '</div>' +
      '<div class="src" style="font-size:15px;line-height:1.8">المصدر: mp3quran.net. روابط استماع فقط ولا نستضيف أي ملف على الموقع.</div>';
    var first = sec.querySelector('.card');
    if (first && first.nextSibling) sec.insertBefore(wrap, first.nextSibling);
    else sec.appendChild(wrap);
    au = el('mra');
    au.addEventListener('ended', next);
    au.addEventListener('error', function () {
      if (!playing) return;
      status('تعذر تشغيل الصوت، تأكد من الإنترنت.');
      playing = false;
    });
    var bs = wrap.querySelectorAll('[data-mood]');
    for (var j = 0; j < bs.length; j++) {
      bs[j].addEventListener('click', function () {
        var k = this.getAttribute('data-mood');
        for (var q = 0; q < MOODS.length; q++) if (MOODS[q].k === k) el('mood_desc').textContent = MOODS[q].d;
        pick(k, this);
      });
    }
    el('mood_stop').addEventListener('click', stop);
    el('mood_next').addEventListener('click', function () { if (curMood) { idx++; if (idx >= curMood.s.length) idx = 0; playIdx(); } });
  }

  function reciters() {
    var ok = false;
    try {
      if (window.MQ) {
        for (var k in ADD) if (!window.MQ[k]) window.MQ[k] = ADD[k];
        ok = true;
      }
      var sel = document.getElementById('arec');
      if (sel && !sel.querySelector('option[value="ar.basit"]')) {
        var keys = ['ar.basit', 'ar.basit_mj', 'ar.banna_mj'];
        for (var z = 0; z < keys.length; z++) {
          var o = document.createElement('option'); o.value = keys[z]; o.textContent = ADDNAME[keys[z]];
          sel.appendChild(o);
        }
      }
    } catch (e) {}
    return ok;
  }

  var tries = 0;
  function boot() {
    card();
    var ok = reciters();
    if ((!ok || !document.getElementById('mood_card')) && tries++ < 30) setTimeout(boot, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 1200);
})();
