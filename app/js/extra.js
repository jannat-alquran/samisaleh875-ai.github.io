// إضافات: محفوظاتي (حفظ/ملاحظة/نسخ/مشاركة/صورة آية/تفسير) + ختمة القرآن + فهرس الأذكار
// كل البيانات على الجهاز فقط (localStorage) — لا رفع لأي سيرفر.
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var K_MARKS = 'qapp2.marks', K_KH = 'qapp2.khatma';
  var AY = [], SURAS = [];

  function Q() { return window.QAPP || null; }
  function api() { var q = Q(); if (!q) throw new Error('app not ready'); return q; }
  function ar(n) { var q = Q(); return q ? q.ar(n) : String(n); }
  /* نص الواجهة بلغة المستخدم: العربية أولًا والإنجليزية عند اختيارها */
  function L(a, e) { return (window.QI && window.QI.lang !== 'ar' && e) ? e : a; }
  function suraName(s) { var q = Q(); return q ? q.suraName(s) : ('سورة ' + s); }
  function ayahs() { var q = Q(); if (!AY.length && q) AY = q.ayahs(); return AY; }
  function toast(m) { var q = Q(); if (q && q.toast) q.toast(m); }

  /* ================= التخزين ================= */
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function marks() { return read(K_MARKS, []); }
  function saveMarks(a) { write(K_MARKS, a); try { window.dispatchEvent(new CustomEvent('qapp-marks')); } catch (e) {} }
  function findMark(g) { var m = marks(); for (var i = 0; i < m.length; i++) if (m[i].g === g) return i; return -1; }

  /* ================= الختمة ================= */
  function khatma() {
    var k = read(K_KH, null);
    if (!k) k = { days: 30, startPage: 1, cursor: 1, lastDone: '', streak: 0, best: 0, log: {}, done: 0 };
    if (!k.log) k.log = {};
    return k;
  }
  function saveKh(k) { write(K_KH, k); }
  function pagesPerDay(k) { return Math.max(1, Math.ceil(604 / (k.days || 30))); }
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function khRange(k) {
    var p = Math.min(604, Math.max(1, k.cursor || k.startPage || 1));
    var b = Math.min(604, p + pagesPerDay(k) - 1);
    return { a: p, b: b };
  }
  function khPercent(k) { return Math.min(100, Math.round(((k.cursor - 1) / 604) * 100)); }

  function renderKhatma() {
    var k = khatma(), r = khRange(k), done = k.lastDone === todayKey();
    var pct = khPercent(k);
    var box = $('#khBody');
    if (!box) return;
    var plan = k.days;
    var days14 = [];
    for (var i = 13; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var key = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      days14.push(k.log[key] ? 1 : 0);
    }
    box.innerHTML =
      '<div class="khrow khplans">' +
        [30, 60, 90].map(function (n) { return '<button type="button" class="khplan' + (plan === n ? ' on' : '') + '" data-days="' + n + '">' + ar(n) + L(' يوم', ' days') + '</button>'; }).join('') +
        '<button type="button" class="khplan' + ([30, 60, 90].indexOf(plan) < 0 ? ' on' : '') + '" data-days="0">' + L('مخصص', 'Custom') + '</button>' +
      '</div>' +
      '<div class="khrow khcustom"' + ([30, 60, 90].indexOf(plan) < 0 ? '' : ' hidden') + '>' +
        '<label class="khf"><span>' + L('عدد الأيام', 'Number of days') + '</span><input id="khDays" type="number" inputmode="numeric" min="1" max="604" value="' + (plan || 45) + '"></label>' +
      '</div>' +
      '<div class="khrow">' +
        '<label class="khf"><span>' + L('ابدأ من صفحة', 'Start at page') + '</span><input id="khStart" type="number" inputmode="numeric" min="1" max="604" value="' + (k.startPage || 1) + '"></label>' +
        '<button type="button" id="khApply" class="khapply">' + L('اضبط الخطة', 'Set the plan') + '</button>' +
      '</div>' +
      '<div class="khbar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="khpct"><b>' + ar(pct) + L('٪','%') + '</b> · ' + ar(Math.min(604, k.done)) + L(' من ',' of ') + ar(604) + L(' صفحة · ',' pages · ') + ar(pagesPerDay(k)) + L(' صفحات في اليوم',' pages a day') + '</div>' +
      '<div class="khward">' + (done ? L('ورد اليوم أُنجز ✓','Today’s portion is done ✓') : L('ورد اليوم من صفحة ','Today’s portion: page ') + ar(r.a) + L(' لصفحة ',' to page ') + ar(r.b)) + '</div>' +
      '<div class="khbtns"><button type="button" id="khOpen">' + L('افتح وردي', 'Open my portion') + '</button><button type="button" id="khDone" class="primary"' + (done ? ' disabled' : '') + '>' + L('أنجزت ورد اليوم', 'I finished today’s portion') + '</button></div>' +
      '<div class="khstats"><span>' + L('سلسلة: ','Streak: ') + '<b>' + ar(k.streak || 0) + '</b>' + L(' يوم',' days') + '</span><span>' + L('أفضل سلسلة: ','Best streak: ') + '<b>' + ar(k.best || 0) + '</b>' + L(' يوم',' days') + '</span></div>' +
      '<div class="kh14">' + days14.map(function (v) { return '<i class="' + (v ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="kh14lbl">' + L('آخر ١٤ يوم','Last 14 days') + '</div>';
    wireKhatma(box);
    renderKhHome();
  }

  function wireKhatma(box) {
    box.querySelectorAll('.khplan').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = khatma(), n = Number(b.getAttribute('data-days'));
        if (n) { k.days = n; saveKh(k); renderKhatma(); }
        else { var c = box.querySelector('.khcustom'); if (c) c.hidden = false; }
      });
    });
    var ap = box.querySelector('#khApply');
    if (ap) ap.addEventListener('click', function () {
      var k = khatma();
      var dEl = box.querySelector('#khDays'), sEl = box.querySelector('#khStart');
      var d = dEl ? Number(dEl.value) : k.days;
      if (!(d >= 1 && d <= 604)) d = k.days || 30;
      var sp = sEl ? Number(sEl.value) : k.startPage;
      if (!(sp >= 1 && sp <= 604)) sp = 1;
      k.days = d; k.startPage = sp; k.cursor = sp; k.done = sp - 1;
      saveKh(k); renderKhatma(); toast(L('ضُبطت الخطة: ','Plan set: ') + ar(d) + L(' يوم من صفحة ',' days from page ') + ar(sp));
    });
    var op = box.querySelector('#khOpen');
    if (op) op.addEventListener('click', function () {
      var k = khatma(), r = khRange(k);
      try { api().closeAll(); api().goPage(r.a); } catch (e) {}
    });
    var dn = box.querySelector('#khDone');
    if (dn) dn.addEventListener('click', function () {
      var k = khatma(), t = todayKey();
      if (k.lastDone === t) return;
      var r = khRange(k);
      k.log[t] = 1;
      k.cursor = Math.min(605, r.b + 1);
      k.done = Math.min(604, r.b);
      k.lastDone = t;
      // السلسلة: إذا كان آخر يوم مسجَّل هو أمس أو اليوم
      var y = new Date(); y.setDate(y.getDate() - 1);
      var yk = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
      var prev = null;
      Object.keys(k.log).forEach(function (kk) { if (kk !== t && (!prev || kk > prev)) prev = kk; });
      k.streak = (prev === yk || prev === t) ? (k.streak || 0) + 1 : 1;
      k.best = Math.max(k.best || 0, k.streak);
      saveKh(k); renderKhatma(); toast(L('تم ورد اليوم ✓','Today’s portion done ✓'));
    });
  }

  function rerenderAll() {
    try { renderKhatma(); } catch (e) {}
    try { renderKhHome(); } catch (e) {}
    try { renderMarks(); } catch (e) {}
  }
  document.addEventListener('qi18n', rerenderAll);
  document.addEventListener('qi18n-late', rerenderAll);

  function renderKhHome() {
    var k = khatma(), r = khRange(k), done = k.lastDone === todayKey();
    var el = $('#hKhTxt'), bar = $('#hKhBar'), b = $('#hKhDone');
    if (el) el.innerHTML = '<span class="wl">' + (done ? L('ورد اليوم أُنجز ✓','Today’s portion is done ✓') : L('ورد اليوم من صفحة ','Today’s portion: page ') + ar(r.a) + L(' لصفحة ',' to page ') + ar(r.b)) + '</span><span class="wl">' + ar(khPercent(k)) + L('٪ من المصحف · سلسلة ','% of the mushaf · streak ') + ar(k.streak || 0) + L(' يوم',' days') + '</span>';
    if (bar) bar.style.width = khPercent(k) + '%';
    var pc = document.getElementById('hKhPct');
    if (pc) {
      var pct = khPercent(k);
      pc.textContent = pct > 0 ? (ar(pct) + L('٪','%')) : L('لم تبدأ بعد', 'Not started yet');
    }
    if (b) { b.disabled = done; b.textContent = done ? L('تم ✓','Done ✓') : L('تم','Done'); }
  }

  /* ================= محفوظاتي ================= */
  /* ---------- التلاوة آية بآية (everyayah) ---------- */
  var AYAH_REC = [
    { id: 'Alafasy_64kbps', n: 'مشاري العفاسي', e: 'Mishary al-Afasy' },
    { id: 'Husary_64kbps', n: 'محمود خليل الحصري', e: 'Mahmoud al-Husary' },
    { id: 'Abdul_Basit_Murattal_64kbps', n: 'عبدالباسط عبدالصمد', e: 'Abdul Basit' },
    { id: 'ahmed_ibn_ali_al_ajamy_128kbps', n: 'أحمد بن علي العجمي', e: 'Ahmad al-Ajmi' }
  ];
  var AYPL_KEY = 'qapp2.ayrec';
  var ayPl = { s: 0, a: 0, on: false, el: null, rec: 0, want: null };

  function ayRecLoad() {
    try { var v = parseInt(localStorage.getItem(AYPL_KEY), 10); if (v >= 0 && v < AYAH_REC.length) ayPl.rec = v; } catch (e) {}
  }
  function ayAyahUrl(rec, s, a) {
    var pad = function (n) { var x = '00' + n; return x.slice(-3); };
    return 'https://everyayah.com/data/' + AYAH_REC[rec].id + '/' + pad(s) + pad(a) + '.mp3';
  }
  function ayRecName() { return L(AYAH_REC[ayPl.rec].n, AYAH_REC[ayPl.rec].e); }

  function ayPlayerHtml() {
    return '<div class="aMiniPl" id="ayPlBar"><button type="button" id="ayPlBtn" aria-label="' + L('تشغيل', 'Play') + '">▶</button>' +
      '<b id="ayPlTxt">' + ayRecName() + '</b>' +
      '<button type="button" id="ayPlRec" aria-label="' + L('تغيير القارئ', 'Change reciter') + '"><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
  }

  function ayStop() {
    ayPl.on = false;
    if (ayPl.el) { try { ayPl.el.pause(); } catch (e) {} }
    var b = document.getElementById('ayPlBtn');
    if (b) b.textContent = '▶';
  }

  function ayPlay(s, a) {
    if (!ayPl.el) {
      ayPl.el = new Audio();
      ayPl.el.preload = 'none';
      ayPl.el.addEventListener('ended', function () {
        if (!ayPl.on) return;
        var S = (window.QSURAS || [])[s - 1];
        if (S && ayPl.a < S.ayas) { ayPl.a++; ayPlay(ayPl.s, ayPl.a); }
        else ayStop();
      });
      ayPl.el.addEventListener('error', function () {
        if (!ayPl.on) return;
        ayStop();
        toast(L('تعذّر تشغيل التلاوة — تحتاج اتصالًا بالإنترنت.', 'Could not play — an internet connection is needed.'));
      });
    }
    ayPl.s = s; ayPl.a = a; ayPl.on = true;
    ayPl.el.src = ayAyahUrl(ayPl.rec, s, a);
    var b = document.getElementById('ayPlBtn');
    if (b) b.textContent = '❚❚';
    try { var p = ayPl.el.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }

  /* ---------- التفسير: خمسة مصادر ---------- */
  var TAF_EDS = [
    { id: 'muyassar', n: 'الميسر', e: 'Al-Muyassar', remote: true },
    { id: 'saadi', n: 'السعدي', e: 'As-Saadi', remote: true },
    { id: 'ibnkathir', n: 'ابن كثير', e: 'Ibn Kathir', remote: true },
    { id: 'jalalayn', n: 'الجلالين', e: 'Al-Jalalayn', local: 'tafsir' },
    { id: 'asbab', n: 'أسباب النزول', e: 'Asbab al-Nuzul', local: 'asbab' }
  ];
  var tafIdx = {}, tafChunk = {}, tafLocal = {}, tafLocalP = {};

  function tafLocalLoad(kind) {
    if (tafLocal[kind]) return Promise.resolve(tafLocal[kind]);
    if (tafLocalP[kind]) return tafLocalP[kind];
    var url = kind === 'asbab' ? 'data/asbab.json' : 'data/tafsir.json';
    tafLocalP[kind] = fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      tafLocal[kind] = d || []; return tafLocal[kind];
    }).catch(function () { tafLocalP[kind] = null; return []; });
    return tafLocalP[kind];
  }

  function tafGet(ed, s, a) {
    if (ed.local) {
      return tafLocalLoad(ed.local).then(function (d) {
        for (var i = 0; i < d.length; i++) if (d[i][0] === s && d[i][1] === a) return d[i][2];
        return '';
      });
    }
    var getIdx = tafIdx[ed.id] ? Promise.resolve(tafIdx[ed.id]) :
      fetch('data/taf/' + ed.id + '/index.json').then(function (r) { return r.json(); }).then(function (d) { tafIdx[ed.id] = d; return d; });
    return getIdx.then(function (idx) {
      var arr = idx[String(s)] || [], pick = null;
      for (var i = 0; i < arr.length; i++) if (arr[i][0] <= a) pick = arr[i];
      if (!pick) return '';
      var file = pick[1];
      var key = ed.id + '/' + file;
      var got = tafChunk[key] ? Promise.resolve(tafChunk[key]) :
        fetch('data/taf/' + ed.id + '/' + file + '.json').then(function (r) { return r.json(); }).then(function (d) { tafChunk[key] = d; return d; });
      return got.then(function (d) {
        var list = d.a || [];
        for (var j = 0; j < list.length; j++) if (list[j][0] === a) return list[j][1];
        return '';
      });
    });
  }

  function tafTabsHtml(active) {
    return TAF_EDS.map(function (ed, i) {
      return '<button type="button" data-ed="' + ed.id + '" class="' + (i === active ? 'on' : '') + '">' + L(ed.n, ed.e) + '</button>';
    }).join('');
  }

  function tafShow(s, a, edId) {
    var out = document.getElementById('ayTafOut');
    var tabs = document.getElementById('ayTafTabs');
    if (!out || !tabs) return;
    var ix = 0;
    for (var i = 0; i < TAF_EDS.length; i++) if (TAF_EDS[i].id === edId) ix = i;
    var ed = TAF_EDS[ix];
    tabs.innerHTML = tafTabsHtml(ix);
    out.className = 'aTafBody hint';
    out.textContent = L('جارٍ تحميل التفسير…', 'Loading tafsir…');
    tafGet(ed, s, a).then(function (body) {
      out.className = 'aTafBody';
      if (!body) {
        out.className = 'aTafBody hint';
        out.textContent = L('لا يوجد نص لهذه الآية في هذا المصدر.', 'This source has no text for this verse.');
        return;
      }
      out.textContent = body;
    }).catch(function () {
      out.className = 'aTafBody hint';
      out.textContent = L('تعذّر تحميل هذا التفسير — يحتاج اتصالًا في أول مرة ثم يُحفظ على الجهاز.', 'Could not load this tafsir. It needs a connection the first time, then it is saved on the device.');
    });
    tabs.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      tafShow(s, a, b.getAttribute('data-ed'));
    };
  }

  function markSheet(g) {
    var a = ayahs()[g]; if (!a) return;
    var i = findMark(g), has = i >= 0;
    var s = a[0], n = a[1];
    var note = has ? (marks()[i].note || '') : '';
    var host = $('#ayahBody');
    $('#ayahTitle').textContent = suraName(s) + ' · ' + L('الآية ', 'Ayah ') + ar(n);
    var jz = null;
    try { jz = (window.QAPP && QAPP.jz) ? QAPP.jz(g) : null; } catch (e) {}
    var chips = '<div class="aAyahChips">';
    if (jz) chips += '<span>' + L('الجزء ', 'Juz ') + ar(jz.juz) + '</span><span>' + L('الحزب ', 'Hizb ') + ar(jz.hizb) + '</span><span>' + L('الربع ', 'Rub‘ ') + ar(jz.rub) + '</span>';
    try { if (window.QAPP && QAPP.pageOf) chips += '<span>' + L('صفحة ', 'Page ') + ar(QAPP.pageOf(g)) + '</span>'; } catch (e) {}
    chips += '</div>';
    host.innerHTML = chips +
      '<div class="aysnip">' + a[2] + ' <span class="num">' + L('الآية ', 'Ayah ') + ar(n) + '</span></div>' +
      '<div class="aAyahActs">' +
        '<button type="button" id="ayCopy" class="aBtn">' + L('نسخ الآية', 'Copy verse') + '</button>' +
        '<button type="button" id="ayListen" class="aBtn">' + L('استمع من هنا', 'Listen from here') + '</button>' +
        '<button type="button" id="ayPos" class="aBtn">' + L('حفظ موضع القراءة', 'Save position') + '</button>' +
        '<button type="button" id="ayMark" class="aBtn' + (has ? ' on' : '') + '">' + (has ? L('★ محفوظة', '★ Saved') : L('☆ حفظ', '☆ Save')) + '</button>' +
        '<button type="button" id="ayShare" class="aBtn">' + L('مشاركة', 'Share') + '</button>' +
        '<button type="button" id="ayImg" class="aBtn">' + L('صورة الآية', 'Verse image') + '</button>' +
      '</div>' +
      ayPlayerHtml() +
      '<div class="aTafTabs" id="ayTafTabs"></div>' +
      '<div class="aTafBody hint" id="ayTafOut"></div>' +
      '<label class="aynote"><span>' + L('ملاحظة (تُحفظ على الجهاز)', 'Note (saved on the device)') + '</span><textarea id="ayNote" rows="3" placeholder="' + L('اكتب ملاحظتك…', 'Write your note…') + '">' + (note || '').replace(/</g, '&lt;') + '</textarea></label>' +
      '<div class="aybtns2"><button type="button" id="ayNoteSave">' + L('حفظ الملاحظة', 'Save note') + '</button><button type="button" id="ayGo">' + L('اذهب للآية', 'Go to verse') + '</button></div>';
    wireAyahSheet(g, s, n, a[2]);
    var sh = $('#ayahSheet'); if (sh) sh.hidden = false;
    tafShow(s, n, TAF_EDS[0].id);
  }

  function wireAyahSheet(g, s, n, text) {
    var host = $('#ayahBody');
    host.querySelector('#ayMark').addEventListener('click', function () {
      var i = findMark(g), m = marks();
      if (i >= 0) { m.splice(i, 1); saveMarks(m); toast(L('أُزيلت من المحفوظات', 'Removed from saved')); }
      else {
        var noteEl = host.querySelector('#ayNote');
        m.push({ g: g, s: s, a: n, note: (noteEl && noteEl.value || '').trim(), ts: Date.now() });
        saveMarks(m); toast(L('حُفظت في محفوظاتي ★', 'Saved to my bookmarks ★'));
      }
      markSheet(g);
    });
    host.querySelector('#ayCopy').addEventListener('click', function () {
      var txt = text + '\n' + suraName(s) + L('، الآية ', ', ayah ') + ar(n);
      copy(txt);
    });
    host.querySelector('#ayListen').addEventListener('click', function () {
      if (ayPl.on && ayPl.s === s && ayPl.a === n) { ayStop(); return; }
      ayPlay(s, n);
    });
    var plBtn = host.querySelector('#ayPlBtn');
    if (plBtn) plBtn.addEventListener('click', function () {
      if (ayPl.on) ayStop(); else ayPlay(s, n);
    });
    var plRec = host.querySelector('#ayPlRec');
    if (plRec) plRec.addEventListener('click', function () {
      ayPl.rec = (ayPl.rec + 1) % AYAH_REC.length;
      try { localStorage.setItem(AYPL_KEY, String(ayPl.rec)); } catch (e) {}
      var t = document.getElementById('ayPlTxt');
      if (t) t.textContent = ayRecName();
      var wasOn = ayPl.on;
      ayStop();
      if (wasOn) ayPlay(s, n);
    });
    host.querySelector('#ayPos').addEventListener('click', function () {
      if (window.QALIVE && QALIVE.noteAyah) QALIVE.noteAyah(s, n);
      var pin = { s: s, a: n, ts: Date.now() };
      try { localStorage.setItem('qapp2.pos', JSON.stringify({ s: s, a: n, ts: Date.now(), pin: pin })); } catch (e) {}
      if (window.QALIVE && QALIVE.renderResume) QALIVE.renderResume();
      toast(L('حُفظ موضع القراءة ✓', 'Reading position saved ✓'));
    });
    host.querySelector('#ayShare').addEventListener('click', function () {
      var txt = text + '\n' + suraName(s) + L('، الآية ', ', ayah ') + ar(n);
      if (navigator.share) { navigator.share({ text: txt }).catch(function () {}); }
      else copy(txt);
    });
    host.querySelector('#ayImg').addEventListener('click', function () { ayahImage(s, n, text); });
    host.querySelector('#ayNoteSave').addEventListener('click', function () {
      var v = host.querySelector('#ayNote').value.trim(), i = findMark(g), m = marks();
      if (i >= 0) { m[i].note = v; }
      else { m.push({ g: g, s: s, a: n, note: v, ts: Date.now() }); }
      saveMarks(m); toast(L('حُفظت الملاحظة', 'Note saved'));
    });
    host.querySelector('#ayGo').addEventListener('click', function () {
      try { api().closeAll(); api().goAyah(s, n); } catch (e) {}
    });
  }

  function copy(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast(L('نُسخت ✓','Copied ✓')); }, function () { fallbackCopy(txt); });
    } else fallbackCopy(txt);
  }
  function fallbackCopy(txt) {
    var t = document.createElement('textarea');
    t.value = txt; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); toast(L('نُسخت ✓','Copied ✓')); } catch (e) { toast(L('تعذّر النسخ','Copy failed')); }
    document.body.removeChild(t);
  }

  function renderMarks() {
    var m = marks().slice().sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    var host = $('#marksBody');
    if (!host) return;
    if (!m.length) { host.innerHTML = '<p class="empty">' + L('لا توجد محفوظات بعد. اضغط مطوّلًا على أي آية في المصحف واختر «حفظ».','No saved items yet. Long-press any verse in the mushaf and choose Save.') + '</p>'; return; }
    host.innerHTML = m.map(function (x, i) {
      var a = ayahs()[x.g];
      var txt = a ? a[2] : '';
      return '<div class="mkitem">' +
        '<div class="mkhead"><b>' + suraName(x.s) + ' — آية ' + ar(x.a) + '</b><button type="button" class="mkdel" data-i="' + i + '">✕</button></div>' +
        '<div class="mktxt">' + txt.slice(0, 140) + (txt.length > 140 ? '…' : '') + '</div>' +
        (x.note ? '<div class="mknote">📝 ' + x.note.replace(/</g, '&lt;') + '</div>' : '') +
        '<button type="button" class="mkgo" data-g="' + x.g + '" data-s="' + x.s + '" data-a="' + x.a + '">' + L('اذهب للآية','Go to verse') + '</button>' +
      '</div>';
    }).join('');
    host.querySelectorAll('.mkgo').forEach(function (b) {
      b.addEventListener('click', function () {
        try { api().closeAll(); api().goAyah(Number(b.getAttribute('data-s')), Number(b.getAttribute('data-a'))); } catch (e) {}
      });
    });
    host.querySelectorAll('.mkdel').forEach(function (b) {
      b.addEventListener('click', function () {
        var m2 = marks(), idx = Number(b.getAttribute('data-i'));
        var sorted = m2.slice().sort(function (a, c) { return (c.ts || 0) - (a.ts || 0); });
        var target = sorted[idx];
        var real = m2.indexOf(target);
        if (real >= 0) m2.splice(real, 1);
        saveMarks(m2); renderMarks(); toast(L('أُزيلت','Removed'));
      });
    });
  }

  /* ================= صورة الآية ١٠٨٠ ================= */
  function ayahImage(s, n, text) {
    var W = 1080, pad = 76;
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = 1350;
    var c = cv.getContext('2d');
    var font = '"Amiri Quran", "Scheherazade New", serif';
    function draw() {
      // حساب الارتفاع
      var size = 58, lh = size * 1.85, maxW = W - pad * 2;
      c.font = size + 'px ' + font;
      var words = text.split(/\s+/).filter(Boolean), lines = [], cur = '';
      for (var i = 0; i < words.length; i++) {
        var t = cur ? cur + ' ' + words[i] : words[i];
        if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; }
        else cur = t;
      }
      if (cur) lines.push(cur);
      var H = Math.max(1080, pad * 2 + 150 + lines.length * lh + 190);
      cv.height = H;
      var g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0b2b26'); g.addColorStop(1, '#061815');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(217,180,90,.55)'; c.lineWidth = 4;
      c.strokeRect(28, 28, W - 56, H - 56);
      c.strokeStyle = 'rgba(217,180,90,.28)'; c.lineWidth = 2;
      c.strokeRect(46, 46, W - 92, H - 92);
      // اسم السورة
      c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#f0dda6'; c.font = '700 42px system-ui, "Noto Naskh Arabic", sans-serif';
      c.fillText(suraName(s), W / 2, 150);
      // النص
      c.fillStyle = '#ffffff'; c.font = size + 'px ' + font;
      c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 12;
      var y = 150 + 130;
      for (var k = 0; k < lines.length; k++) { c.fillText(lines[k], W / 2, y + k * lh); }
      c.shadowBlur = 0;
      // رقم الآية
      c.fillStyle = '#f0dda6'; c.font = '700 40px system-ui, sans-serif';
      c.fillText(L('الآية ', 'Ayah ') + ar(n), W / 2, y + lines.length * lh + 40);
      // التوقيع
      c.fillStyle = 'rgba(240,221,166,.75)'; c.font = '400 30px system-ui, sans-serif';
      c.fillText('© سامي صالح', W / 2, H - 70);
    }
    // انتظر تحميل الخط لو متاح
    var ready = (document.fonts && document.fonts.load) ? document.fonts.load('58px ' + font).catch(function () {}) : Promise.resolve();
    ready.then(function () {
      draw();
      cv.toBlob(function (blob) {
        if (!blob) { toast(L('تعذّر إنشاء الصورة','Could not create the image')); return; }
        var url = URL.createObjectURL(blob);
        var name = 'ayah-' + s + '-' + n + '-1080.png';
        var file = null;
        try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
        if (window.QIMG && window.QIMG.deliver) { window.QIMG.deliver(blob, name); return; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], text: suraName(s) + ' — آية ' + ar(n) }).catch(function () { dl(url, name); });
        } else dl(url, name);
      }, 'image/png');
    });
  }
  function dl(url, name) {
    var a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
    toast(L('حُفظت صورة الآية','Verse image saved'));
  }

  /* ================= فهرس الأذكار ================= */
  function renderAzkar(q) {
    var host = $('#azkList'); if (!host) return;
    var list = window.QAZKAR || [];
    var s = (q || '').trim();
    var out = s ? list.filter(function (x) { return x[1].indexOf(s) >= 0; }) : list;
    host.innerHTML = out.length ? out.map(function (x) {
      return '<button type="button" class="azk" data-id="' + (x[0] - 1) + '"><b>' + ar(x[0]) + '</b><span>' + x[1] + '</span><i><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16L16 8M9.4 8H16v6.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i></button>';
    }).join('') : '<p class="empty">' + L('لا يوجد باب بهذا الاسم.','No chapter with that name.') + '</p>';
    host.querySelectorAll('.azk').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-id');
        var url = 'https://www.hisnmuslim.com/i/ar/' + id;
        window.open(url, '_blank', 'noopener');
      });
    });
  }

  /* ================= الضغط المطوّل ================= */
  /* ------------------------------------------------------------------
     زرار «استمع للآية» ظاهر في شاشة التفسير — الضغط العادي مش ضغطة طويلة
     ------------------------------------------------------------------ */
  var tafG = null;
  function tafListenInit() {
    var reader = document.getElementById('reader');
    if (!reader || reader.__tl) return;
    reader.__tl = 1;
    reader.addEventListener('click', function (e) {
      var p = e.target.closest ? e.target.closest('.ayah') : null;
      if (!p) return;
      tafG = +p.getAttribute('data-i');
      var box = document.getElementById('tafAyah');
      if (!box || document.getElementById('tafListen')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'tafListen'; b.className = 'aBtn tafListen';
      b.textContent = L('استمع للآية', 'Listen to the verse');
      b.addEventListener('click', function () {
        var a = ayahs()[tafG];
        if (!a) return;
        if (ayPl.on && ayPl.s === a[0] && ayPl.a === a[1]) {
          ayStop(); b.textContent = L('استمع للآية', 'Listen to the verse'); return;
        }
        ayPlay(a[0], a[1]);
        b.textContent = L('إيقاف', 'Stop');
      });
      box.parentNode.insertBefore(b, box.nextSibling);
    }, true);
  }

  function bindLongPress() {
    var reader = document.getElementById('reader');
    if (!reader || reader.__lp) return;
    reader.__lp = 1;
    var timer = null, moved = false, startEl = null;
    var start = function (e) {
      var p = e.target.closest ? e.target.closest('.ayah') : null;
      if (!p) return;
      moved = false; startEl = p;
      var x0 = e.touches ? e.touches[0].clientX : e.clientX;
      var y0 = e.touches ? e.touches[0].clientY : e.clientY;
      var mv = function (ev) {
        var x = ev.touches ? ev.touches[0].clientX : ev.clientX;
        var y = ev.touches ? ev.touches[0].clientY : ev.clientY;
        if (Math.abs(x - x0) > 12 || Math.abs(y - y0) > 12) { moved = true; clearTimeout(timer); }
      };
      /* لمسة واحدة تفتح الآية وحدها، والضغط المطول يعمل كذلك */
      var opened = false;
      var fire = function () {
        if (moved || opened) return;
        opened = true;
        var g = Number(p.getAttribute('data-i'));
        if (!isNaN(g)) { try { api().closeAll(); } catch (e) {} markSheet(g); }
      };
      var up = function () {
        clearTimeout(timer);
        document.removeEventListener('touchmove', mv);
        document.removeEventListener('mousemove', mv);
        fire();
      };
      document.addEventListener('touchmove', mv, { passive: true });
      document.addEventListener('mousemove', mv);
      document.addEventListener('touchend', up, { once: true });
      document.addEventListener('mouseup', up, { once: true });
      timer = setTimeout(fire, 480);
    };
    reader.addEventListener('touchstart', start, { passive: true });
    reader.addEventListener('mousedown', start);
  }

  /* ================= التهيئة ================= */
  function wire() {
    var pairs = [['marks', '#marksSheet'], ['khatma', '#khatmaSheet'], ['azidx', '#azidxSheet']];
    pairs.forEach(function (p) {
      document.querySelectorAll('[data-more="' + p[0] + '"]').forEach(function (b) {
        b.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          try { api().closeAll(); } catch (e) { document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; }); }
          var sh = document.querySelector(p[1]); if (sh) sh.hidden = false;
          if (p[0] === 'marks') renderMarks();
          if (p[0] === 'khatma') renderKhatma();
          if (p[0] === 'azidx') { renderAzkar(''); var si = document.getElementById('azkSearch'); if (si) { si.value = ''; setTimeout(function () { try { si.focus(); } catch (e) {} }, 120); } }
        });
      });
    });
    var si = document.getElementById('azkSearch');
    if (si) si.addEventListener('input', function () { renderAzkar(si.value); });
    var hb = document.getElementById('hKhDone');
    if (hb) hb.addEventListener('click', function () {
      var k = khatma(), t = todayKey();
      if (k.lastDone === t) return;
      var r = khRange(k);
      k.log[t] = 1; k.cursor = Math.min(605, r.b + 1); k.done = Math.min(604, r.b); k.lastDone = t;
      var y = new Date(); y.setDate(y.getDate() - 1);
      var yk = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
      var prev = null; Object.keys(k.log).forEach(function (kk) { if (kk !== t && (!prev || kk > prev)) prev = kk; });
      k.streak = (prev === yk || prev === t) ? (k.streak || 0) + 1 : 1;
      k.best = Math.max(k.best || 0, k.streak);
      saveKh(k); renderKhHome(); renderKhatma(); toast(L('تم ورد اليوم ✓','Today’s portion done ✓'));
    });
    var ho = document.getElementById('hKhOpen');
    if (ho) ho.addEventListener('click', function () {
      var k = khatma(), r = khRange(k);
      try { api().goPage(r.a); } catch (e) {}
    });
    renderKhHome();
  }

  function boot() {
    try { ayRecLoad(); } catch (e) {}
    try { ayahs(); } catch (e) {}
    try { bindLongPress(); } catch (e) {}
    try { tafListenInit(); } catch (e) {}
    try { wire(); } catch (e) { if (window.console) console.warn('extra wire', e); }
    document.addEventListener('click', function () { setTimeout(function () { try { bindLongPress(); } catch (e) {} }, 400); }, true);
    window.QEXTRA = { markSheet: markSheet, renderMarks: renderMarks, renderKhatma: renderKhatma, renderAzkar: renderAzkar, ayahImage: ayahImage };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 300); });
  else setTimeout(boot, 300);
})();
