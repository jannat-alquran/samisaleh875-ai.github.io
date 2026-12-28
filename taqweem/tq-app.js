/* ============================================================================
   واجهة قسم التقويم الإسلامي — جَنَّة القُرءان
   لا تعتمد على أي مكتبة خارجية، ولا على أي طلب شبكة.
   كل التخزين في المتصفح: tq.settings.v1 و tq.mine.v1 و tq.plan.v1
   ========================================================================== */
(function () {
  'use strict';
  var TQ = window.TQ;
  if (!TQ) return;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function n(v) { return TQ.num(v, S.digits); }
  function timeText(v) {
    var p = String(v || '07:00').split(':'), h = +p[0], m = +p[1];
    if (isNaN(h) || isNaN(m)) return '٧:٠٠ ص';
    var ap = h < 12 ? 'ص' : 'م', hh = h % 12; if (hh === 0) hh = 12;
    return n(hh) + ':' + (m < 10 ? '٠' + n(m) : n(m)) + ' ' + ap;
  }
  function fmtISO(s) { var p = String(s || '').split('-'); if (p.length !== 3) return String(s || ''); return n(+p[2]) + ' ' + TQ.gName(+p[1]) + ' ' + n(+p[0]); }
  function store(k, v) {
    try {
      if (v === undefined) { var raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : null; }
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function del(k) { try { localStorage.removeItem(k); } catch (e) { } }

  var COUNTRIES = [
    ['EG', 'مصر', 'Africa/Cairo'], ['SA', 'السعودية', 'Asia/Riyadh'], ['AE', 'الإمارات', 'Asia/Dubai'],
    ['KW', 'الكويت', 'Asia/Kuwait'], ['QA', 'قطر', 'Asia/Qatar'], ['BH', 'البحرين', 'Asia/Bahrain'],
    ['OM', 'عُمان', 'Asia/Muscat'], ['JO', 'الأردن', 'Asia/Amman'], ['PS', 'فلسطين', 'Asia/Hebron'],
    ['LB', 'لبنان', 'Asia/Beirut'], ['SY', 'سوريا', 'Asia/Damascus'], ['IQ', 'العراق', 'Asia/Baghdad'],
    ['YE', 'اليمن', 'Asia/Aden'], ['SD', 'السودان', 'Africa/Khartoum'], ['LY', 'ليبيا', 'Africa/Tripoli'],
    ['TN', 'تونس', 'Africa/Tunis'], ['DZ', 'الجزائر', 'Africa/Algiers'], ['MA', 'المغرب', 'Africa/Casablanca'],
    ['MR', 'موريتانيا', 'Africa/Nouakchott'], ['SO', 'الصومال', 'Africa/Mogadishu'], ['DJ', 'جيبوتي', 'Africa/Djibouti'],
    ['TR', 'تركيا', 'Europe/Istanbul'], ['PK', 'باكستان', 'Asia/Karachi'], ['IN', 'الهند', 'Asia/Kolkata'],
    ['BD', 'بنغلاديش', 'Asia/Dhaka'], ['ID', 'إندونيسيا', 'Asia/Jakarta'], ['MY', 'ماليزيا', 'Asia/Kuala_Lumpur'],
    ['NG', 'نيجيريا', 'Africa/Lagos'], ['SN', 'السنغال', 'Africa/Dakar'], ['GB', 'بريطانيا', 'Europe/London'],
    ['FR', 'فرنسا', 'Europe/Paris'], ['DE', 'ألمانيا', 'Europe/Berlin'], ['US', 'أمريكا (نيويورك)', 'America/New_York'],
    ['CA', 'كندا (تورونتو)', 'America/Toronto'], ['AU', 'أستراليا (سيدني)', 'Australia/Sydney']
  ];
  var DEF = { country: 'EG', method: 'umalqura', weekStart: 6, digits: 'ar', view: 'both', remind: true, remindTime: '07:00', showFast: true };
  var S = (function () {
    var o = store('tq.settings.v1') || {}, out = {}, k;
    for (k in DEF) out[k] = (o[k] !== undefined) ? o[k] : DEF[k];
    return out;
  })();
  function saveS() { store('tq.settings.v1', S); }
  function tz() {
    for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i][0] === S.country) return COUNTRIES[i][2];
    return 'Africa/Cairo';
  }
  function countryName() {
    for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i][0] === S.country) return COUNTRIES[i][1];
    return 'مصر';
  }

  var TODAY = TQ.todayIn(tz());
  var TODAYH = TQ.g2h(TODAY.y, TODAY.m, TODAY.d, S.method);
  var state = { tab: 'today', hy: TODAYH.y, hm: TODAYH.m, gy: TODAY.y, gm: TODAY.m, sel: null, evMonth: 'all', cvDone: false };

  var STATUS = {
    calculated: ['محسوب', 'calc'], announced: ['معلن رسميًا', 'calc'],
    famous: ['تاريخ مشهور', 'famous'], disputed: ['مختلف فيه', 'disputed'], season: ['موسم', 'season']
  };
  function statusBadge(st) {
    var s = STATUS[st] || ['—', 'calc'];
    return '<span class="tq-badge ' + s[1] + '">' + s[0] + '</span>';
  }

  var TABS = ['today', 'month', 'year', 'convert', 'events', 'seasons', 'plan', 'mine', 'settings'];
  var DATA_UPDATED = '2026-12-28';   // تاريخ آخر تحديث لبيانات المناسبات والمصادر
  function showTab(t) {
    if (TABS.indexOf(t) === -1) t = 'today';
    state.tab = t;
    TABS.forEach(function (k) {
      var b = $('tab-' + k), p = $('p-' + k);
      if (b) b.setAttribute('aria-selected', k === t ? 'true' : 'false');
      if (p) p.hidden = (k !== t);
    });
    if (t === 'month') renderMonth();
    if (t === 'year') renderYear();
    if (t === 'convert' && !state.cvDone) { renderConvert(); state.cvDone = true; }
    if (t === 'events') renderEvents();
    if (t === 'seasons') renderSeasons();
    if (t === 'plan') renderPlan();
    if (t === 'mine') renderMine();
    if (t === 'settings') renderSettings();
    try { history.replaceState(null, '', '#' + t); } catch (e) { }
  }
  TABS.forEach(function (k) {
    var b = $('tab-' + k);
    if (!b) return;
    b.addEventListener('click', function () { showTab(k); });
    b.addEventListener('keydown', function (ev) {
      var i = TABS.indexOf(k), j = -1;
      if (ev.key === 'ArrowLeft') j = (i + 1) % TABS.length;
      if (ev.key === 'ArrowRight') j = (i - 1 + TABS.length) % TABS.length;
      if (ev.key === 'Home') j = 0;
      if (ev.key === 'End') j = TABS.length - 1;
      if (j >= 0) { ev.preventDefault(); $('tab-' + TABS[j]).focus(); showTab(TABS[j]); }
    });
  });

  function renderToday() {
    var t = TQ.todayIn(tz()), h = TQ.g2h(t.y, t.m, t.d, S.method);
    var evs = TQ.eventsOn(h, TQ.weekdayOf(t.n));
    var monthLen = TQ.hMonthLen(h.y, h.m, S.method);
    var left = monthLen - h.d;
    var html = '<div class="tq-big">' +
      '<div class="d1">' + esc(TQ.wName(t.wd)) + '</div>' +
      '<div class="d2">' + esc(TQ.fmtH(h)) + '</div>' +
      '<div class="d3">' + esc(TQ.fmtG(t)) + '</div>' +
      '<div class="d4">' + esc(countryName()) + ' · ' + esc(tz()) + '</div>' +
      '</div>' +
      '<div class="tq-facts">' +
      '<div class="tq-fact"><b>الشهر الهجري</b><span>' + esc(TQ.hName(h.m)) + ' ' + n(h.y) + '</span></div>' +
      '<div class="tq-fact"><b>الشهر الميلادي</b><span>' + esc(TQ.gName(t.m)) + ' ' + n(t.y) + '</span></div>' +
      '<div class="tq-fact"><b>عدد أيام الشهر الهجري</b><span>' + n(monthLen) + ' يومًا</span></div>' +
      '<div class="tq-fact"><b>الباقي من الشهر</b><span>' + (left === 0 ? 'آخر يوم' : n(left) + ' يومًا') + '</span></div>' +
      '</div>';
    if (evs.length && S.remind) {
      html += evs.map(function (e) {
        return '<div class="tq-event-line"><b>' + esc(e.ar) + '</b>' + statusBadge(e.status) + '<p>' + esc(e.desc) + '</p></div>';
      }).join('');
      html += '<p class="tq-small">التنبيه داخل الصفحة فقط، ويظهر من الساعة ' + esc(timeText(S.remindTime)) + ' في يوم المناسبة.</p>';
    } else if (evs.length) {
      html += '<p class="tq-small">في هذا اليوم ' + n(evs.length) + ' مناسبة؛ التنبيهات مخفية من الإعدادات.</p>';
    }
    var r = TQ.tableRange();
    if (!h.exact) {
      html += '<div class="tq-note">هذا التاريخ خارج نطاق جدول أم القرى المخزَّن (' + esc(r ? r.from + '–' + r.to : '') + ' هـ)، فالحساب جدولي تقديري.</div>';
    }
    var ann = TQ.announcementFor(h.y, h.m, S.country);
    if (ann) {
      html += '<div class="tq-note"><b>إعلان رسمي مسجل:</b> ' + esc(ann.authority || '') + ' — أول ' + esc(TQ.hName(h.m)) + ' ' + n(h.y) + ' يوم ' + esc(ann.start || '') + (ann.source ? ' · <a href="' + esc(ann.source) + '">مصدر الإعلان</a>' : '') + '</div>';
    }
    $('tqToday').innerHTML = html;

    var up = TQ.upcoming(t.n, 200, S.method), seen = {}, rows = [], i, key;
    for (i = 0; i < up.length; i++) {
      key = up[i].ev.id + '@' + up[i].h.y + '/' + up[i].h.m;
      if (seen[key]) continue;
      if (up[i].ev.rule.t === 'wd') continue;
      seen[key] = 1;
      rows.push(up[i]);
      if (rows.length >= 6) break;
    }
    $('tqSoon').innerHTML = rows.map(function (x) {
      return '<div class="tq-ev"><h3>' + esc(x.ev.ar) + statusBadge(x.ev.status) + '</h3>' +
        '<div class="when">' + esc(TQ.fmtH(x.h)) + ' — ' + esc(TQ.fmtG(x.g)) + ' · ' + esc(TQ.wName(x.wd)) + '</div>' +
        '<p>' + esc(x.ev.desc) + '</p></div>';
    }).join('') || '<div class="tq-empty">لا مناسبات في الفترة القادمة.</div>';
  }

  function monthFirstWeekday(hy, hm) { return TQ.weekdayOf(TQ.hMonthFirstDay(hy, hm, S.method)); }
  function shiftHMonth(delta) {
    var k = state.hy * 12 + (state.hm - 1) + delta;
    state.hy = Math.floor(k / 12); state.hm = (k % 12) + 1;
    state.sel = null; renderMonth();
  }
  function shiftGMonth(delta) {
    var k = state.gy * 12 + (state.gm - 1) + delta;
    state.gy = Math.floor(k / 12); state.gm = (k % 12) + 1;
    state.sel = null; renderMonth();
  }
  function weekOrder() { var out = [], i; for (i = 0; i < 7; i++) out.push((S.weekStart + i) % 7); return out; }

  function renderMonth() {
    var cal = (S.view === 'g') ? 'g' : 'h';
    var cells = [], i, d, wd, g, h, evs, todayN = TQ.todayIn(tz()).n, title, sub;
    if (cal === 'h') {
      var len = TQ.hMonthLen(state.hy, state.hm, S.method);
      var off = (monthFirstWeekday(state.hy, state.hm) - S.weekStart + 7) % 7;
      title = TQ.hName(state.hm) + ' ' + n(state.hy) + ' هـ';
      var f = TQ.h2g(state.hy, state.hm, 1, S.method), l = TQ.h2g(state.hy, state.hm, len, S.method);
      sub = 'من ' + TQ.fmtG(f) + ' إلى ' + TQ.fmtG(l) + ' · ' + n(len) + ' يومًا';
      for (i = 0; i < off; i++) cells.push(null);
      for (d = 1; d <= len; d++) {
        g = TQ.h2g(state.hy, state.hm, d, S.method);
        wd = TQ.weekdayOf(g.n);
        h = { y: state.hy, m: state.hm, d: d };
        evs = TQ.eventsOn(h, wd);
        cells.push({ h: h, g: g, wd: wd, evs: evs, n: g.n });
      }
    } else {
      var glen = new Date(Date.UTC(state.gy, state.gm, 0)).getUTCDate();
      var goff = (TQ.weekdayOf(TQ.civilDay(state.gy, state.gm, 1)) - S.weekStart + 7) % 7;
      title = TQ.gName(state.gm) + ' ' + n(state.gy) + ' م';
      sub = 'عرض ميلادي · التاريخ الهجري بجانب كل يوم';
      for (i = 0; i < goff; i++) cells.push(null);
      for (d = 1; d <= glen; d++) {
        g = { y: state.gy, m: state.gm, d: d };
        h = TQ.g2h(g.y, g.m, g.d, S.method);
        wd = TQ.weekdayOf(TQ.civilDay(g.y, g.m, g.d));
        evs = TQ.eventsOn(h, wd);
        cells.push({ h: h, g: g, wd: wd, evs: evs, n: TQ.civilDay(g.y, g.m, g.d) });
      }
    }
    $('mTitle').innerHTML = esc(title) + '<small>' + esc(sub) + '</small>';

    var order = weekOrder(), head = '', k;
    var narrow = (window.innerWidth || 400) <= 460;
    for (k = 0; k < 7; k++) head += '<div class="tq-wd" role="columnheader">' + esc(narrow ? wShort(order[k]) : TQ.wName(order[k])) + '</div>';
    var mine = mineForRange(cells), body = '', c, cls, label, ev;
    for (i = 0; i < cells.length; i++) {
      c = cells[i];
      if (!c) { body += '<div class="tq-cell off" aria-hidden="true"></div>'; continue; }
      cls = 'tq-cell';
      if (c.n === todayN) cls += ' today';
      if (c.evs.length || mine[c.n]) cls += ' has-ev';
      if (state.sel === c.n) cls += ' sel';
      var big = (cal === 'h') ? c.h.d : c.g.d;
      var small = (cal === 'h') ? c.g.d : c.h.d;
      label = TQ.fmtH(c.h) + ' — ' + TQ.fmtG(c.g);
      if (c.evs.length) label += ' — ' + c.evs.map(function (e) { return e.ar; }).join('، ');
      if (mine[c.n]) label += ' — مناسباتك: ' + mine[c.n].map(function (m) { return m.title; }).join('، ');
      var tdl = (c.n === todayN) ? '<span class="tdl">اليوم</span>' : '';
      ev = '';
      if (c.evs.length) ev = '<span class="ev">' + esc(shortEv(c.evs)) + '</span>';
      if (mine[c.n]) ev = '<span class="ev">' + esc('• ' + (c.evs.length ? shortEv(c.evs) : 'مناسبتك')) + '</span>';
      body += '<button type="button" class="' + cls + '" data-n="' + c.n + '" aria-label="' + esc(label) + '" aria-pressed="' + (state.sel === c.n ? 'true' : 'false') + '">' +
        '<span class="hn">' + n(big) + '</span><span class="gn">' + n(small) + '</span>' + tdl + ev + '</button>';
    }
    $('mGrid').innerHTML = head + body;

    var btns = $('mGrid').querySelectorAll('.tq-cell[data-n]');
    for (i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () { state.sel = +this.getAttribute('data-n'); renderMonth(); });
    }
    renderMonthDay(cells);
    renderMonthList(cells);
  }
  function wShort(wd) { return ['أحد','اثن','ثلا','أرب','خمي','جمع','سبت'][((wd % 7) + 7) % 7]; }
  function shortEv(evs) {
    if (evs.length === 1) return evs[0].ar;
    return evs[0].ar + ' +' + TQ.arNum(evs.length - 1);
  }
  function findCell(cells, nNum) {
    for (var i = 0; i < cells.length; i++) if (cells[i] && cells[i].n === nNum) return cells[i];
    return null;
  }
  function renderMonthDay(cells) {
    var box = $('mDay');
    if (!state.sel) {
      box.innerHTML = '<h3>اختر يومًا</h3><p class="tq-small">اضغط على أي يوم لعرض تاريخيه ومناسبته ومصدرها.</p>';
      return;
    }
    var c = findCell(cells, state.sel);
    if (!c) { box.innerHTML = '<p class="tq-small">—</p>'; return; }
    var html = '<h3>' + esc(TQ.wName(c.wd)) + '</h3><div class="dates"><b>' + esc(TQ.fmtH(c.h)) + '</b><br>' + esc(TQ.fmtG(c.g)) + '</div>';
    if (c.evs.length) {
      html += c.evs.map(function (e) {
        return '<div class="tq-event-line"><b>' + esc(e.ar) + '</b>' + statusBadge(e.status) +
          '<p>' + esc(e.desc) + '</p>' +
          (e.refs && e.refs.length ? '<p class="tq-small">المصدر: ' + e.refs.map(function (r) {
            return '<a href="' + esc(r.u) + '">' + esc(r.t) + '</a>';
          }).join(' · ') + '</p>' : '') +
          (e.fiqh ? '<p class="tq-small">' + esc(e.fiqh) + '</p>' : '') + '</div>';
      }).join('');
    } else {
      html += '<p class="tq-small">لا مناسبة شرعية ثابتة في هذا اليوم.</p>';
    }
    var pm = mineOnDay(state.sel);
    if (pm.length) html += '<p class="tq-small"><b>مناسباتك:</b> ' + pm.map(function (m) { return esc(m.title); }).join('، ') + '</p>';
    box.innerHTML = html;
  }
  function renderMonthList(cells) {
    var rows = [], seen = {}, i, j, e, key;
    for (i = 0; i < cells.length; i++) {
      if (!cells[i]) continue;
      for (j = 0; j < cells[i].evs.length; j++) {
        e = cells[i].evs[j];
        if (e.rule.t === 'wd') continue;
        key = e.id;
        if (!seen[key]) { seen[key] = { ev: e, days: [] }; rows.push(seen[key]); }
        seen[key].days.push({ h: cells[i].h, g: cells[i].g });
      }
    }
    $('mList').innerHTML = rows.map(function (r) {
      var first = r.days[0], last = r.days[r.days.length - 1], when;
      if (r.days.length > 1) {
        when = 'الأيام ' + TQ.num(first.h.d, S.digits) + '–' + TQ.num(last.h.d, S.digits) + ' من ' + TQ.hName(first.h.m) +
          ' — من ' + TQ.fmtG(first.g) + ' إلى ' + TQ.fmtG(last.g);
      } else {
        when = TQ.fmtH(first.h) + ' — ' + TQ.fmtG(first.g);
      }
      return '<div class="tq-ev"><h3>' + esc(r.ev.ar) + statusBadge(r.ev.status) + '</h3>' +
        '<div class="when">' + esc(when) + '</div>' +
        '<p>' + esc(r.ev.desc) + '</p></div>';
    }).join('') || '<div class="tq-empty">لا مناسبات مسجلة في هذا الشهر.</div>';
  }

  function renderYear() {
    var html = '', m, i, cells, evs, d, guide = TQ.monthGuide;
    for (m = 1; m <= 12; m++) {
      var len = TQ.hMonthLen(state.hy, m, S.method);
      var first = TQ.h2g(state.hy, m, 1, S.method);
      var off = (TQ.weekdayOf(TQ.hMonthFirstDay(state.hy, m, S.method)) - S.weekStart + 7) % 7;
      var order = weekOrder(), head = '', body = '';
      for (i = 0; i < 7; i++) head += '<span>' + esc(TQ.wName(order[i]).replace('ال', '').slice(0, 3)) + '</span>';
      for (i = 0; i < off; i++) body += '<i></i>';
      for (d = 1; d <= len; d++) {
        var g = TQ.h2g(state.hy, m, d, S.method);
        evs = TQ.eventsOn({ y: state.hy, m: m, d: d }, TQ.weekdayOf(g.n));
        var cls = (evs.length ? 'ev' : '') + (g.n === TODAY.n ? ' td' : '');
        body += '<i class="' + cls.trim() + '" title="' + esc(TQ.fmtH({ y: state.hy, m: m, d: d }) + ' — ' + TQ.fmtG(g)) + '">' + n(d) + '</i>';
      }
      html += '<div class="tq-mini"><h4><span>' + esc(TQ.hName(m)) + ' ' + n(state.hy) + '</span><small>' + esc(TQ.gName(first.m)) + '</small></h4>' +
        '<div class="tq-minigrid">' + head + body + '</div>' +
        '<p class="tq-small" style="margin:6px 0 0">' + esc(guide[m] || '') + '</p></div>';
    }
    $('yGrid').innerHTML = html;
    $('yTitle').innerHTML = 'سنة ' + n(state.hy) + ' هـ<small>تنقّل بالأسهم بين السنوات</small>';

    var rows = [];
    var all = TQ.allEvents().filter(function (e) { return e.rule.t === 'h' || e.rule.t === 'hr'; });
    all.sort(function (a, b) {
      var am = a.rule.m, ad = (a.rule.t === 'h' ? a.rule.d : a.rule.from);
      var bm = b.rule.m, bd = (b.rule.t === 'h' ? b.rule.d : b.rule.from);
      return (am * 40 + ad) - (bm * 40 + bd);
    });
    all.forEach(function (e) {
      var x = TQ.eventDateInYear(e, state.hy, S.method);
      if (!x) return;
      rows.push('<tr><td>' + esc(e.ar) + '</td><td>' + esc(TQ.fmtH(x.h)) + '</td><td>' + esc(TQ.fmtG(x.g)) + '</td><td>' +
        esc(TQ.wName(TQ.weekdayOf(x.g.n))) + '</td><td>' + statusBadge(e.status) + '</td></tr>');
    });
    $('yTable').innerHTML = '<thead><tr><th>المناسبة</th><th>الهجري</th><th>الميلادي (محسوب)</th><th>اليوم</th><th>حالة التاريخ</th></tr></thead><tbody>' + rows.join('') + '</tbody>';
  }

  function fillMonthSelect(sel, isH) {
    var i, h = '';
    for (i = 1; i <= 12; i++) h += '<option value="' + i + '">' + esc(isH ? TQ.hName(i) : TQ.gName(i)) + '</option>';
    sel.innerHTML = h;
  }
  function renderConvert() {
    fillMonthSelect($('cvM'), $('cvDir').value === 'h2g');
    $('cvOut').innerHTML = '';
  }
  function doConvert(ev) {
    if (ev) ev.preventDefault();
    var dir = $('cvDir').value;
    var d = parseInt($('cvD').value, 10), m = parseInt($('cvM').value, 10), y = parseInt($('cvY').value, 10);
    var out = $('cvOut');
    if (!d || !m || !y || d < 1) { out.innerHTML = '<div class="tq-err">أدخل يومًا وشهرًا وسنة صحيحة.</div>'; return; }
    if (dir === 'h2g') {
      if (y < 1300 || y > 1600) { out.innerHTML = '<div class="tq-err">السنة الهجرية خارج النطاق المدعوم (١٣٠٠–١٦٠٠ هـ).</div>'; return; }
      var maxD = TQ.hMonthLen(y, m, S.method);
      if (d > maxD) { out.innerHTML = '<div class="tq-err">شهر ' + esc(TQ.hName(m)) + ' ' + n(y) + ' له ' + n(maxD) + ' يومًا، فلا يوجد يوم ' + n(d) + '.</div>'; return; }
      var g = TQ.h2g(y, m, d, S.method), gt = TQ.h2g(y, m, d, 'tabular'), wd = TQ.weekdayOf(g.n);
      out.innerHTML = '<div class="tq-out"><div class="big">' + esc(TQ.fmtG(g)) + '</div>' +
        '<div class="sub">' + esc(TQ.wName(wd)) + ' · الموافق ' + esc(TQ.fmtH({ y: y, m: m, d: d })) + '</div>' +
        '<div class="sub">' + (g.exact ? 'بطريقة أم القرى (جدول مخزَّن)' : 'بطريقة الحساب الجدولي — خارج نطاق الجدول') + '</div>' +
        '<div class="tq-note">تحويل حسابي قد يختلف يومًا عن التاريخ المعتمد بالرؤية أو الإعلان الرسمي في بلدك.</div>' +
        '<div class="tq-btnrow"><button type="button" class="tq-btn" id="cvCopy">انسخ النتيجة</button>' +
        '<button type="button" class="tq-btn ghost" id="cvOpen">افتح الشهر في التقويم</button></div></div>';
      $('cvCopy').addEventListener('click', function () {
        copyText('من ' + TQ.fmtH({ y: y, m: m, d: d }) + ' إلى ' + TQ.fmtG(g) + ' (' + TQ.wName(wd) + ')');
      });
      $('cvOpen').addEventListener('click', function () {
        state.hy = y; state.hm = m; state.sel = g.n;
        if (S.view === 'g') { S.view = 'both'; saveS(); }
        showTab('month');
      });
      compareTable(null, g, gt);
    } else {
      if (y < 1900 || y > 2100) { out.innerHTML = '<div class="tq-err">السنة الميلادية خارج النطاق المدعوم (١٩٠٠–٢١٠٠ م).</div>'; return; }
      var gdays = new Date(Date.UTC(y, m, 0)).getUTCDate();
      if (d > gdays) { out.innerHTML = '<div class="tq-err">شهر ' + esc(TQ.gName(m)) + ' ' + n(y) + ' له ' + n(gdays) + ' يومًا.</div>'; return; }
      var h = TQ.g2h(y, m, d, S.method), ht = TQ.g2h(y, m, d, 'tabular');
      var wd2 = TQ.weekdayOf(TQ.civilDay(y, m, d));
      out.innerHTML = '<div class="tq-out"><div class="big">' + esc(TQ.fmtH(h)) + '</div>' +
        '<div class="sub">' + esc(TQ.wName(wd2)) + ' · الموافق ' + esc(TQ.fmtG({ y: y, m: m, d: d })) + '</div>' +
        '<div class="sub">' + (h.exact ? 'بطريقة أم القرى (جدول مخزَّن)' : 'بطريقة الحساب الجدولي — خارج نطاق الجدول') + '</div>' +
        '<div class="tq-note">تحويل حسابي قد يختلف يومًا عن التاريخ المعتمد بالرؤية أو الإعلان الرسمي في بلدك.</div>' +
        '<div class="tq-btnrow"><button type="button" class="tq-btn" id="cvCopy">انسخ النتيجة</button>' +
        '<button type="button" class="tq-btn ghost" id="cvOpen">افتح الشهر في التقويم</button></div></div>';
      $('cvCopy').addEventListener('click', function () {
        copyText('من ' + TQ.fmtG({ y: y, m: m, d: d }) + ' إلى ' + TQ.fmtH(h) + ' (' + TQ.wName(wd2) + ')');
      });
      $('cvOpen').addEventListener('click', function () {
        state.hy = h.y; state.hm = h.m; state.sel = TQ.civilDay(y, m, d);
        if (S.view === 'g') { S.view = 'both'; saveS(); }
        showTab('month');
      });
      compareTable({ y: y, m: m, d: d }, h, ht);
    }
  }
  function compareTable(gIn, a, b) {
    var t = $('cvCmp');
    if (gIn) {
      t.innerHTML = '<thead><tr><th>الطريقة</th><th>النتيجة الهجرية</th></tr></thead><tbody>' +
        '<tr><td>أم القرى (جدول)</td><td>' + esc(TQ.fmtH(a)) + (a.exact ? '' : ' <span class="tq-small">(جدولي — خارج النطاق)</span>') + '</td></tr>' +
        '<tr><td>حسابي جدولي</td><td>' + esc(TQ.fmtH(b)) + '</td></tr></tbody>';
    } else {
      t.innerHTML = '<thead><tr><th>الطريقة</th><th>النتيجة الميلادية</th></tr></thead><tbody>' +
        '<tr><td>أم القرى (جدول)</td><td>' + esc(TQ.fmtG(a)) + (a.exact ? '' : ' <span class="tq-small">(جدولي — خارج النطاق)</span>') + '</td></tr>' +
        '<tr><td>حسابي جدولي</td><td>' + esc(TQ.fmtG(b)) + '</td></tr></tbody>';
    }
  }
  function copyText(txt) {
    function done(ok) {
      var msg = document.createElement('div');
      msg.className = 'tq-ok';
      msg.textContent = ok ? 'تم النسخ.' : 'تعذر النسخ؛ انسخ النص يدويًا: ' + txt;
      $('cvOut').appendChild(msg);
      setTimeout(function () { if (msg.parentNode) msg.parentNode.removeChild(msg); }, 5000);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(false); });
      } else done(false);
    } catch (e) { done(false); }
  }

  function renderEvents() {
    var sel = $('evFilter');
    if (!sel.options.length) {
      var h = '<option value="all">كل الشهور</option>', i;
      for (i = 1; i <= 12; i++) h += '<option value="' + i + '">' + esc(TQ.hName(i)) + '</option>';
      sel.innerHTML = h;
      sel.value = state.evMonth;
      sel.addEventListener('change', function () { state.evMonth = this.value; renderEvents(); });
    }
    var next = {};
    TQ.upcoming(TODAY.n, 420, S.method).forEach(function (r) { if (!next[r.ev.id]) next[r.ev.id] = r; });
    var list = TQ.allEvents().filter(function (e) {
      return state.evMonth === 'all' ? true : String(e.rule.m) === String(state.evMonth);
    });
    $('evList').innerHTML = list.map(function (e) {
      var r = next[e.id], when = '';
      if (e.rule.t === 'white') when = 'الأيام ١٣ و١٤ و١٥ من كل شهر هجري';
      else if (e.rule.t === 'wd') when = e.rule.days.map(function (d) { return TQ.wName(d); }).join(' و') + ' من كل أسبوع';
      else if (e.rule.t === 'hr') when = 'من ' + n(e.rule.from) + ' إلى ' + n(e.rule.to) + ' من ' + TQ.hName(e.rule.m);
      else if (e.rule.t === 'h') when = n(e.rule.d) + ' ' + TQ.hName(e.rule.m);
      else if (e.rule.t === 'season') when = 'شهر ' + TQ.hName(e.rule.m);
      var nx = r ? '<div class="when">القادم: ' + esc(TQ.fmtH(r.h)) + ' — ' + esc(TQ.fmtG(r.g)) + '</div>'
        : '<div class="when">' + esc(when) + '</div>';
      return '<div class="tq-ev"><h3>' + esc(e.ar) + statusBadge(e.status) + '</h3>' + nx +
        '<p>' + esc(e.desc) + '</p>' +
        (e.refs && e.refs.length ? '<ul class="refs">' + e.refs.map(function (x) {
          return '<li><a href="' + esc(x.u) + '">' + esc(x.t) + '</a></li>';
        }).join('') + '</ul>' : '') +
        (e.fiqh ? '<div class="fiqh"><b>ملاحظة فقهية:</b> ' + esc(e.fiqh) + '</div>' : '') +
        '<p class="tq-small">آخر تحديث: ' + esc(fmtISO(e.updated)) + '</p></div>';
    }).join('') || '<div class="tq-empty">لا مناسبات في هذا الشهر.</div>';

    $('evReviewNote').innerHTML = '<b>حالة المحتوى:</b> لكل مناسبة هنا مصدرها المكتوب، ووسم نوع تاريخها: محسوب أو مشهور أو مختلف فيه. ' +
      'ومنهج الاختيار وحدود الدقة في صفحة <a href="/taqweem/sources.html">المصادر والمنهجية</a>.';
  }

  function renderSeasons() {
    var out = '', m, upAll = TQ.upcoming(TODAY.n, 420, S.method);
    for (m = 1; m <= 12; m++) {
      var inMonth = TQ.allEvents().filter(function (e) { return e.rule && e.rule.m === m && e.rule.t !== 'season'; });
      var items = inMonth.map(function (e) {
        var nx = null, i;
        for (i = 0; i < upAll.length; i++) if (upAll[i].ev.id === e.id) { nx = upAll[i]; break; }
        return '<li>' + esc(e.ar) + statusBadge(e.status) + (nx ? ' — ' + esc(TQ.fmtG(nx.g)) : '') + '</li>';
      }).join('');
      out += '<div class="tq-ev"><h3>شهر ' + esc(TQ.hName(m)) + '</h3><p>' + esc(TQ.monthGuide[m] || '') + '</p>' +
        (items ? '<ul class="refs">' + items + '</ul>' : '<p class="tq-small">لا مناسبة يومية ثابتة في هذا الشهر.</p>') + '</div>';
    }
    $('seasonList').innerHTML = out;
  }

  var PLAN_ITEMS = {
    ramadan: ['صيام رمضان', 'صلاة التراويح', 'ورد قرءاني يومي', 'صدقة يومية ولو قليلة', 'دعاء عند الفطر', 'اعتكاف إن أمكن'],
    ten: ['صيام ما تيسر من العشر (لغير الحاج)', 'تكبير وتهليل وذكر', 'صدقة', 'صلة رحم', 'الأضحية إن كانت', 'الإمساك عن الشعر والأظفار لمن أراد الأضحية'],
    last: ['قيام الليل', 'الدعاء: اللهم إنك عفو تحب العفو فاعف عني', 'اعتكاف', 'صدقة', 'تحرّي أوتار العشر']
  };
  function planState() { return store('tq.plan.v1') || {}; }
  function renderPlan() {
    var hide = $('planFasting');
    if (hide) hide.hidden = !S.showFast;

    var up = TQ.upcoming(TODAY.n, 60, S.method), groups = [], gmap = {}, i, r;
    for (i = 0; i < up.length; i++) {
      r = up[i];
      if (r.ev.kind !== 'صيام') continue;
      if (!gmap[r.ev.id]) { gmap[r.ev.id] = { ev: r.ev, items: [] }; groups.push(gmap[r.ev.id]); }
      gmap[r.ev.id].items.push(r);
    }
    $('fastList').innerHTML = groups.length ? groups.map(function (grp) {
      if (grp.ev.rule.t === 'wd' || grp.ev.rule.t === 'white') {
        var shown = grp.items.slice(0, 8).map(function (x) {
          return '<li>' + esc(TQ.wName(x.wd)) + ' ' + esc(TQ.fmtH(x.h)) + ' — ' + esc(TQ.fmtG(x.g)) + '</li>';
        }).join('');
        var more = grp.items.length > 8 ? '<li>و' + n(grp.items.length - 8) + ' يومًا أخرى في الفترة نفسها</li>' : '';
        return '<div class="tq-ev"><h3>' + esc(grp.ev.ar) + '</h3>' +
          '<div class="when">' + n(grp.items.length) + ' يومًا في الستين يومًا القادمة</div>' +
          '<ul class="refs">' + shown + more + '</ul>' +
          '<p class="tq-small">' + esc(grp.ev.fiqh || '') + '</p></div>';
      }
      return grp.items.map(function (x) {
        return '<div class="tq-ev"><h3>' + esc(grp.ev.ar) + '</h3>' +
          '<div class="when">' + esc(TQ.fmtH(x.h)) + ' — ' + esc(TQ.fmtG(x.g)) + ' · ' + esc(TQ.wName(x.wd)) + '</div>' +
          '<p class="tq-small">' + esc(grp.ev.fiqh || '') + '</p></div>';
      }).join('');
    }).join('') : '<div class="tq-empty">لا أيام صيام مستحبة في الستين يومًا القادمة.</div>';

    var ps = planState();
    function list(key) {
      return PLAN_ITEMS[key].map(function (t, i) {
        var id = key + i, on = !!ps[id];
        return '<div class="tq-check' + (on ? ' done' : '') + '"><input type="checkbox" id="pl_' + id + '" data-k="' + id + '"' + (on ? ' checked' : '') + '>' +
          '<label for="pl_' + id + '">' + esc(t) + '</label></div>';
      }).join('');
    }
    $('planRamadan').innerHTML = list('ramadan');
    $('planTen').innerHTML = list('ten');
    $('planLast').innerHTML = list('last');
    var boxes = document.querySelectorAll('.tq-check input[data-k]');
    for (var i = 0; i < boxes.length; i++) {
      boxes[i].addEventListener('change', function () {
        var s = planState();
        if (this.checked) s[this.getAttribute('data-k')] = 1; else delete s[this.getAttribute('data-k')];
        store('tq.plan.v1', s);
        this.parentNode.className = 'tq-check' + (this.checked ? ' done' : '');
      });
    }
  }

  function mineAll() { var a = store('tq.mine.v1'); return Array.isArray(a) ? a : []; }
  function mineSave(a) { store('tq.mine.v1', a); }
  function mineNext(m) {
    var today = TQ.todayIn(tz());
    if (m.cal === 'g') {
      var y = m.repeat === 'year' ? today.y : (m.y || today.y);
      var g = { y: y, m: m.m, d: m.d };
      if (m.repeat === 'year' && TQ.civilDay(g.y, g.m, g.d) < today.n) g.y += 1;
      if (m.repeat === 'none' && TQ.civilDay(g.y, g.m, g.d) < today.n) return null;
      return { g: g, h: TQ.g2h(g.y, g.m, g.d, S.method) };
    }
    var hy = m.repeat === 'year' ? TODAYH.y : (m.y || TODAYH.y);
    var hh = { y: hy, m: m.m, d: Math.min(m.d, TQ.hMonthLen(hy, m.m, S.method)) };
    var gg = TQ.h2g(hh.y, hh.m, hh.d, S.method);
    if (m.repeat === 'year' && gg.n < today.n) {
      hh.y += 1;
      hh.d = Math.min(m.d, TQ.hMonthLen(hh.y, hh.m, S.method));
      gg = TQ.h2g(hh.y, hh.m, hh.d, S.method);
    }
    if (m.repeat === 'none' && gg.n < today.n) return null;
    return { g: gg, h: hh };
  }
  function mineOnDay(nNum) {
    var out = [];
    mineAll().forEach(function (m) { var nx = mineNext(m); if (nx && nx.g.n === nNum) out.push(m); });
    return out;
  }
  function mineForRange(cells) {
    var map = {};
    cells.forEach(function (c) { if (c) { var x = mineOnDay(c.n); if (x.length) map[c.n] = x; } });
    return map;
  }
  function renderMine() {
    fillMonthSelect($('mnM'), $('mnCal').value === 'h');
    var arr = mineAll();
    $('mnList').innerHTML = arr.length ? arr.map(function (m, i) {
      var nx = mineNext(m);
      var calName = m.cal === 'h' ? TQ.hName(m.m) : TQ.gName(m.m);
      return '<div class="tq-item"><div><b>' + esc(m.title) + '</b>' +
        '<div class="meta">' + (m.cal === 'h' ? 'هجري: ' : 'ميلادي: ') + n(m.d) + ' ' + esc(calName) + (m.y ? ' ' + n(m.y) : '') +
        ' · ' + (m.repeat === 'year' ? 'كل سنة' : 'مرة واحدة') + '</div>' +
        (nx ? '<div class="meta">القادم: ' + esc(TQ.fmtH(nx.h)) + ' — ' + esc(TQ.fmtG(nx.g)) + '</div>' : '<div class="meta">انتهى موعده</div>') +
        '</div><div class="acts"><button type="button" class="tq-mini-btn" data-edit="' + i + '">تعديل</button>' +
        '<button type="button" class="tq-mini-btn del" data-del="' + i + '">حذف</button></div></div>';
    }).join('') : '<div class="tq-empty">لا مناسبات شخصية بعد. أضف أول مناسبة من النموذج أعلى.</div>';

    $('mnList').querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +this.getAttribute('data-del'), a = mineAll();
        a.splice(i, 1); mineSave(a);
        $('mnMsg').textContent = 'تم حذف المناسبة.';
        renderMine(); renderMonth();
      });
    });
    $('mnList').querySelectorAll('[data-edit]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +this.getAttribute('data-edit'), m = mineAll()[i];
        if (!m) return;
        $('mnTitle').value = m.title; $('mnCal').value = m.cal;
        fillMonthSelect($('mnM'), m.cal === 'h'); $('mnM').value = m.m;
        $('mnD').value = m.d; $('mnY').value = m.y || ''; $('mnRep').value = m.repeat;
        $('mnMsg').textContent = 'المناسبة في النموذج: عدّلها واضغط «أضف» لتحفظ نسخة جديدة، ثم احذف القديمة إن أردت.';
      });
    });
  }
  function addMine(ev) {
    if (ev) ev.preventDefault();
    var title = ($('mnTitle').value || '').trim();
    var cal = $('mnCal').value;
    var d = parseInt($('mnD').value, 10), m = parseInt($('mnM').value, 10), y = parseInt($('mnY').value, 10);
    var rep = $('mnRep').value, msg = $('mnOut');
    if (!title) { msg.innerHTML = '<div class="tq-err">اكتب عنوان المناسبة.</div>'; return; }
    if (!d || !m || d < 1) { msg.innerHTML = '<div class="tq-err">أدخل يومًا وشهرًا صحيحين.</div>'; return; }
    if (cal === 'h' && d > 30) { msg.innerHTML = '<div class="tq-err">الشهر الهجري ٢٩ أو ٣٠ يومًا.</div>'; return; }
    if (cal === 'g' && d > 31) { msg.innerHTML = '<div class="tq-err">الشهر الميلادي لا يزيد على ٣١ يومًا.</div>'; return; }
    if (y && ((cal === 'h' && (y < 1300 || y > 1600)) || (cal === 'g' && (y < 1900 || y > 2100)))) {
      msg.innerHTML = '<div class="tq-err">السنة خارج النطاق المدعوم.</div>'; return;
    }
    var a = mineAll();
    a.push({ title: title, cal: cal, d: d, m: m, y: y || null, repeat: rep, created: TQ.isoG(TQ.todayIn(tz())) });
    mineSave(a);
    msg.innerHTML = '<div class="tq-ok">تم حفظ المناسبة في جهازك.</div>';
    $('mnTitle').value = '';
    renderMine(); renderMonth();
  }
  function exportMine() {
    var data = { app: 'jannat-taqweem', v: 1, exported: TQ.isoG(TQ.todayIn(tz())), events: mineAll() };
    var blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'taqweem-backup-' + TQ.isoG(TQ.todayIn(tz())) + '.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    $('mnMsg').textContent = 'تم تنزيل نسخة احتياطية.';
  }
  function importMine(file) {
    if (!file) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var j = JSON.parse(String(r.result));
        var arr = Array.isArray(j) ? j : j.events;
        if (!Array.isArray(arr)) throw 0;
        var clean = arr.filter(function (m) {
          return m && typeof m.title === 'string' && (m.cal === 'h' || m.cal === 'g') && m.d >= 1 && m.m >= 1 && m.m <= 12;
        }).map(function (m) {
          return { title: String(m.title).slice(0, 80), cal: m.cal, d: +m.d, m: +m.m, y: m.y ? +m.y : null, repeat: m.repeat === 'none' ? 'none' : 'year', created: m.created || '' };
        });
        if (!clean.length) { $('mnMsg').textContent = 'الملف لا يحتوي مناسبات صالحة.'; return; }
        mineSave(mineAll().concat(clean));
        $('mnMsg').textContent = 'تم استيراد ' + TQ.arNum(clean.length) + ' مناسبة.';
        renderMine(); renderMonth();
      } catch (e) { $('mnMsg').textContent = 'تعذر قراءة الملف؛ تأكد أنه ملف النسخة الاحتياطية.'; }
    };
    r.readAsText(file);
  }

  function pad2(x) { return (x < 10 ? '0' : '') + x; }
  function foldLine(line) {
    var enc = new TextEncoder(), out = '', cur = '', bytes = 0, ch, b, i;
    for (i = 0; i < line.length; i++) {
      ch = line.charAt(i);
      b = enc.encode(ch).length;
      if (bytes + b > 72) { out += (out ? '\r\n ' : '') + cur; cur = ''; bytes = 0; }
      cur += ch; bytes += b;
    }
    return out + (out ? '\r\n ' : '') + cur;
  }
  function exportICS() {
    var hy = TODAYH.y;
    var now = new Date();
    var stamp = now.getUTCFullYear() + pad2(now.getUTCMonth() + 1) + pad2(now.getUTCDate()) + 'T' + pad2(now.getUTCHours()) + pad2(now.getUTCMinutes()) + pad2(now.getUTCSeconds()) + 'Z';
    var L = [];
    L.push('BEGIN:VCALENDAR');
    L.push('VERSION:2.0');
    L.push('PRODID:-//Jannat al-Quran//Taqweem AR//');
    L.push('CALSCALE:GREGORIAN');
    L.push('METHOD:PUBLISH');
    L.push(foldLine('X-WR-CALNAME:جنة القرءان — مناسبات ' + hy + ' هـ'));
    var evs = TQ.allEvents().filter(function (e) { return e.rule.t === 'h' || e.rule.t === 'hr'; });
    evs.forEach(function (e) {
      var x = TQ.eventDateInYear(e, hy, S.method);
      if (!x) return;
      var g = x.g, nd = TQ.fromCivilDay(TQ.civilDay(g.y, g.m, g.d) + 1);
      var ds = '' + g.y + pad2(g.m) + pad2(g.d);
      var de = '' + nd.y + pad2(nd.m) + pad2(nd.d);
      var desc = e.desc + (e.fiqh ? ' — ' + e.fiqh : '') +
        ' | التاريخ محسوب على جدول أم القرى وقد يختلف يومًا عن الإعلان الرسمي في بلدك. المصدر: ' +
        (e.refs && e.refs.length ? e.refs.map(function (r) { return r.t; }).join(' / ') : '—');
      L.push('BEGIN:VEVENT');
      L.push('UID:' + e.id + '-' + hy + '@jannat-taqweem');
      L.push('DTSTAMP:' + stamp);
      L.push('DTSTART;VALUE=DATE:' + ds);
      L.push('DTEND;VALUE=DATE:' + de);
      L.push(foldLine('SUMMARY:' + e.ar));
      L.push(foldLine('DESCRIPTION:' + desc));
      L.push('TRANSP:TRANSPARENT');
      L.push('END:VEVENT');
    });
    L.push('END:VCALENDAR');
    var blob = new Blob([L.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'jannat-taqweem-' + hy + '.ics';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  var PRAYER_ORDER = [['Fajr', 'الفجر'], ['Dhuhr', 'الظهر'], ['Asr', 'العصر'], ['Maghrib', 'المغرب'], ['Isha', 'العشاء']];
  function nextPrayer() {
    var box = $('tqPrayerNext');
    if (!box) return;
    if (!navigator.permissions || !navigator.permissions.query) return;
    navigator.permissions.query({ name: 'geolocation' }).then(function (st) {
      if (st.state !== 'granted') return;
      navigator.geolocation.getCurrentPosition(function (pos) {
        var lat = pos.coords.latitude, lng = pos.coords.longitude;
        var t = TQ.todayIn(tz());
        var url = 'https://api.aladhan.com/v1/timings/' + t.d + '-' + t.m + '-' + t.y +
          '?latitude=' + lat.toFixed(4) + '&longitude=' + lng.toFixed(4) + '&method=5';
        fetch(url, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
          var tm = j && j.data && j.data.timings;
          if (!tm) return;
          var now = new Date(), mins = now.getHours() * 60 + now.getMinutes(), best = null;
          PRAYER_ORDER.forEach(function (p) {
            var v = String(tm[p[0]] || '').slice(0, 5).split(':');
            var m = (+v[0]) * 60 + (+v[1]);
            if (isFinite(m) && m > mins && !best) best = { name: p[1], time: String(tm[p[0]]).slice(0, 5) };
          });
          if (!best) best = { name: 'الفجر', time: String(tm.Fajr).slice(0, 5) };
          box.innerHTML = '<p class="tq-small"><b>الصلاة القادمة عندك:</b> ' + esc(best.name) + ' — <bdi dir="ltr">' +
            esc(best.time) + '</bdi> <span class="tq-small">(محسوبة على موقعك من خدمة Aladhan؛ وتأكد منها على صفحة المواقيت)</span></p>';
        })['catch'](function () { });
      }, function () { }, { timeout: 8000, maximumAge: 600000 });
    })['catch'](function () { });
  }

  function renderSettings() {
    var c = $('stCountry');
    if (!c.options.length) c.innerHTML = COUNTRIES.map(function (x) { return '<option value="' + x[0] + '">' + esc(x[1]) + '</option>'; }).join('');
    c.value = S.country;
    $('stMethod').value = S.method;
    $('stWeek').value = String(S.weekStart);
    $('stDigits').value = S.digits;
    $('stView').value = S.view;
    $('stRemind').checked = !!S.remind;
    if ($('stRemindTime')) {
      var sel = $('stRemindTime');
      if (!sel.options.length) {
        var opts = '', hh, mm;
        for (hh = 0; hh < 24; hh++) for (mm = 0; mm < 60; mm += 30) {
          var v = (hh < 10 ? '0' : '') + hh + ':' + (mm === 0 ? '00' : '30');
          opts += '<option value="' + v + '">' + esc(timeText(v)) + '</option>';
        }
        sel.innerHTML = opts;
      }
      sel.value = S.remindTime || '07:00';
    }
    $('stFast').checked = !!S.showFast;
    var r = TQ.tableRange();
    $('stRange').textContent = r ? (TQ.arNum(r.from) + '–' + TQ.arNum(r.to)) : '—';
  }
  function bindSettings() {
    $('stCountry').addEventListener('change', function () {
      S.country = this.value; saveS();
      TODAY = TQ.todayIn(tz()); TODAYH = TQ.g2h(TODAY.y, TODAY.m, TODAY.d, S.method);
      renderToday(); renderMonth();
    });
    $('stMethod').addEventListener('change', function () {
      S.method = this.value; saveS();
      TODAYH = TQ.g2h(TODAY.y, TODAY.m, TODAY.d, S.method);
      renderToday(); renderMonth(); renderYear();
    });
    $('stWeek').addEventListener('change', function () { S.weekStart = +this.value; saveS(); renderMonth(); renderYear(); });
    $('stDigits').addEventListener('change', function () { S.digits = this.value; saveS(); TQ.setDigits(S.digits); var ts = $('stRemindTime'); if (ts) ts.innerHTML = ''; renderSettings(); renderToday(); renderMonth(); renderYear(); renderEvents(); renderSeasons(); renderPlan(); });
    $('stView').addEventListener('change', function () { S.view = this.value; saveS(); renderMonth(); });
    $('stRemind').addEventListener('change', function () { S.remind = this.checked; saveS(); renderToday(); });
    if ($('stRemindTime')) $('stRemindTime').addEventListener('change', function () {
      var v = String(this.value || '').match(/^\d{2}:\d{2}$/) ? this.value : '07:00';
      S.remindTime = v; saveS(); renderToday();
    });
    $('stFast').addEventListener('change', function () { S.showFast = this.checked; saveS(); renderPlan(); });
    $('stClearMine').addEventListener('click', function () {
      if (!confirm('حذف كل مناسباتك الشخصية من هذا الجهاز؟')) return;
      del('tq.mine.v1'); $('stMsg').textContent = 'تم حذف المناسبات الشخصية.'; renderMine(); renderMonth();
    });
    $('stClearAll').addEventListener('click', function () {
      if (!confirm('حذف كل بيانات التقويم (الإعدادات والمناسبات والقوائم) من هذا الجهاز؟')) return;
      del('tq.settings.v1'); del('tq.mine.v1'); del('tq.plan.v1');
      var o = store('tq.settings.v1') || {};
      for (var k in DEF) S[k] = DEF[k];
      saveS();
      $('stMsg').textContent = 'تم مسح البيانات؛ أُعيدت الإعدادات إلى الافتراضي.';
      renderSettings(); renderMine(); renderToday(); renderMonth();
    });
  }

  function boot() {
    $('goMonth').addEventListener('click', function () {
      state.hy = TODAYH.y; state.hm = TODAYH.m; state.sel = TODAY.n; showTab('month');
    });
    $('goConvert').addEventListener('click', function () { showTab('convert'); });
    $('mPrev').addEventListener('click', function () { (S.view === 'g' ? shiftGMonth(-1) : shiftHMonth(-1)); });
    $('mNext').addEventListener('click', function () { (S.view === 'g' ? shiftGMonth(1) : shiftHMonth(1)); });
    $('mToday').addEventListener('click', function () {
      state.hy = TODAYH.y; state.hm = TODAYH.m; state.gy = TODAY.y; state.gm = TODAY.m;
      state.sel = TODAY.n; renderMonth();
    });
    $('mPrint').addEventListener('click', function () { try { window.print(); } catch (e) { } });
    $('yPrev').addEventListener('click', function () { state.hy -= 1; renderYear(); });
    $('yNext').addEventListener('click', function () { state.hy += 1; renderYear(); });
    $('yToday').addEventListener('click', function () { state.hy = TODAYH.y; renderYear(); });
    $('cvDir').addEventListener('change', function () {
      renderConvert();
      $('cvY').value = this.value === 'h2g' ? TODAYH.y : TODAY.y;
      $('cvD').value = 1;
      $('cvM').value = this.value === 'h2g' ? TODAYH.m : TODAY.m;
    });
    $('cvForm').addEventListener('submit', doConvert);
    $('mnCal').addEventListener('change', function () { fillMonthSelect($('mnM'), this.value === 'h'); });
    $('mnForm').addEventListener('submit', addMine);
    $('mnExport').addEventListener('click', exportMine);
    $('mnClear').addEventListener('click', function () {
      if (!confirm('حذف كل مناسباتك الشخصية؟')) return;
      del('tq.mine.v1'); $('mnMsg').textContent = 'تم الحذف.'; renderMine(); renderMonth();
    });
    $('mnImport').addEventListener('change', function () { importMine(this.files && this.files[0]); this.value = ''; });
    $('hideFasting').addEventListener('click', function () { S.showFast = false; saveS(); renderPlan(); });
    var icsBtn = $('evIcs');
    if (icsBtn) icsBtn.addEventListener('click', exportICS);
    bindSettings();

    TQ.setDigits(S.digits);
    fillMonthSelect($('cvM'), true);
    $('cvY').value = TODAYH.y; $('cvM').value = TODAYH.m;
    fillMonthSelect($('mnM'), true);
    renderToday();
    var updEl = $('tqUpdated');
    if (updEl) updEl.textContent = fmtISO(DATA_UPDATED);
    try { nextPrayer(); } catch (e) { }
    var hash = (location.hash || '').replace('#', '');
    showTab(TABS.indexOf(hash) !== -1 ? hash : 'today');
  }
  function fail(msg) {
    var el = document.getElementById('tqFail');
    if (el) { el.hidden = false; if (msg) el.setAttribute('data-msg', msg); }
  }
  function start() {
    try { boot(); var el = document.getElementById('tqFail'); if (el) el.hidden = true; }
    catch (e) { fail(e && e.message ? e.message : ''); }
  }
  window.addEventListener('error', function () { fail(''); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
