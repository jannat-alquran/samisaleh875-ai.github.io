/* جهذه المراجعة والتقارير — يبني جهذه مراجعة متباعد من المديات التي سجّلتها في التحفيظ،
   ويعرض تقرير التقدم. كل ذلك على الجهاز. */
(function () {
  'use strict';
  var K_MEM = 'qapp2.mem', K_REV = 'qapp2.rev', K_LOG = 'qapp2.revlog';
  var IV = [1, 3, 7, 14, 30, 60, 120]; /* أيام بين المراجعات */
  var sheet, body;
  var DAY = 86400000;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function toast(m) { if (window.QAPP && QAPP.toast) QAPP.toast(m); }
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function today0() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function key(r) { return r.s + '-' + r.f + '-' + r.t; }
  function mem() { return read(K_MEM, []).filter(function (r) { return r && r.s && r.f && r.t; }); }
  function rev() { return read(K_REV, {}); }
  function log() { return read(K_LOG, []); }
  function suraName(s) { var S = window.QSURAS || []; return S[s - 1] ? S[s - 1].name : ('سورة ' + s); }

  function sync() {
    var m = mem(), r = rev(), ch = false;
    m.forEach(function (x) {
      var k = key(x);
      if (!r[k]) { r[k] = { st: 0, due: (x.at || Date.now()) + DAY, last: x.at || Date.now(), done: 0 }; ch = true; }
    });
    Object.keys(r).forEach(function (k) {
      if (!m.some(function (x) { return key(x) === k; })) { delete r[k]; ch = true; }
    });
    if (ch) write(K_REV, r);
    return r;
  }

  function markDone(k, good) {
    var r = sync(), e = r[k]; if (!e) return;
    if (good) { e.st = Math.min(IV.length - 1, (e.st || 0) + 1); e.done = (e.done || 0) + 1; }
    else { e.st = 0; }
    e.last = Date.now();
    e.due = today0() + IV[e.st] * DAY;
    write(K_REV, r);
    var lg = log(), t = new Date().toISOString().slice(0, 10);
    if (lg.indexOf(t) < 0) { lg.push(t); write(K_LOG, lg.slice(-400)); }
    render();
    toast(good ? L('سُجِّلت المراجعة', 'Review saved') : L('سنعيده من البداية غدًا', 'Back to the start tomorrow'));
  }

  function streak() {
    var lg = log().slice().sort(), s = 0, d = new Date();
    for (var i = 0; i < 400; i++) {
      var t = d.toISOString().slice(0, 10);
      if (lg.indexOf(t) >= 0) { s++; d = new Date(d.getTime() - DAY); }
      else if (i === 0) { d = new Date(d.getTime() - DAY); }
      else break;
    }
    return s;
  }

  function wireReport() {
    var b = document.getElementById('revImg');
    if (!b || b.__w) return;
    b.__w = 1;
    b.addEventListener('click', function () {
      if (!window.QIMG) { toast('غير جاهز'); return; }
      b.disabled = true;
      window.QIMG.report().then(function (out) {
        b.disabled = false;
        if (out) window.QIMG.deliver(out.blob, out.name);
      }).catch(function () { b.disabled = false; toast('تعذّر إنشاء التقرير'); });
    });
  }

  function render() {
    if (!body) return;
    wireReport();
    var r = sync(), m = mem(), t0 = today0();
    var due = [], soon = [];
    m.forEach(function (x) {
      var e = r[key(x)];
      if (!e) return;
      var item = { x: x, e: e };
      if (e.due <= t0 + DAY - 1) due.push(item);
      else if (e.due <= t0 + 7 * DAY) soon.push(item);
    });
    due.sort(function (a, b) { return a.e.due - b.e.due; });
    soon.sort(function (a, b) { return a.e.due - b.e.due; });

    var totalA = 0;
    function suraLen(s) {
      var S = window.QSURAS || [];
      if (!S.length || !S[s - 1]) return 9999;
      if (S[s]) return S[s].start - S[s - 1].start;
      return 6236 - S[s - 1].start;
    }
    m.forEach(function (x) {
      var f = Math.max(1, x.f || 1), t = Math.min(x.t || 0, suraLen(x.s));
      if (t >= f) totalA += (t - f + 1);
    });
    var pct = Math.round((totalA / 6236) * 1000) / 10;
    var lg = log(), bars = '';
    for (var i = 13; i >= 0; i--) {
      var d = new Date(Date.now() - i * DAY), t = d.toISOString().slice(0, 10);
      bars += '<i class="' + (lg.indexOf(t) >= 0 ? 'on' : '') + '" title="' + t + '"></i>';
    }
    /* تغطية السور */
    var per = {};
    m.forEach(function (x) {
      var f = Math.max(1, x.f || 1), t = Math.min(x.t || 0, suraLen(x.s));
      if (t >= f) per[x.s] = (per[x.s] || 0) + (t - f + 1);
    });
    var top = Object.keys(per).map(function (s) { return { s: +s, n: per[s] }; })
      .sort(function (a, b) { return b.n - a.n; }).slice(0, 12);
    var topMax = top.length ? top[0].n : 1;

    /* خانة إحصاء: «رقم + وحدة» في سطر واحد، ونص عربي واضح بدل صفر وحده (الصفر ٠ يُرسم نقطة صغيرة تُقرأ كرمز) */
    function rvStat(n, unit, zeroTxt) {
      return n > 0 ? '<b>' + ar(n) + '</b> ' + unit : zeroTxt;
    }

    body.innerHTML =
      (window.QBADGES ? QBADGES.html() : '') +
      '<div class="rvsum">' +
        '<div class="rvstat">' + rvStat(totalA, L('آية محفوظة', 'ayahs saved'), L('لا آيات محفوظة', 'no ayahs saved')) + '</div>' +
        '<div class="rvstat">' + rvStat(m.length, L('مدى مسجّل', 'ranges saved'), L('لا مدى مسجّل', 'no ranges saved')) + '</div>' +
        '<div class="rvstat">' + rvStat(due.length, L('مستحق اليوم', 'due today'), L('لا شيء مستحق اليوم', 'nothing due today')) + '</div>' +
        '<div class="rvstat">' + rvStat(streak(), L('يوم متتابع', 'day streak'), L('لا سلسلة أيام', 'no day streak')) + '</div>' +
      '</div>' +
      (totalA > 0 ? '<div class="rvbar"><i style="width:' + Math.max(1, Math.min(100, pct)) + '%"></i></div>' : '') +
      '<p class="rvpct">' + (totalA
        ? L('أي نحو ' + ar(pct) + '٪ من المصحف (' + ar(Math.round(totalA / 6236 * 604)) + ' صفحة تقريبًا).',
            pct + '% of the mushaf, about ' + Math.round(totalA / 6236 * 604) + ' pages.')
        : L('لم يبدأ الحفظ بعد؛ أول مدى تسجّله يظهر هنا.', 'No memorisation saved yet; your first range shows here.')) + '</p>' +
      '<div class="hcsec">' + L('مراجعة اليوم', "Today's review") + '</div>' +
      (due.length ? due.map(function (it, i) {
        return '<div class="rvrow"><b>' + suraName(it.x.s) + ' · ' + ar(it.x.f) + '–' + ar(it.x.t) + '</b>' +
          '<div class="rvbtns"><button type="button" class="qbtn sm" data-open="' + i + '">' + L('افتح', 'Open') + '</button>' +
          '<button type="button" class="qbtn sm primary" data-done="' + i + '">' + L('راجعتها ✓', 'Reviewed ✓') + '</button>' +
          '<button type="button" class="qbtn sm" data-forgot="' + i + '">' + L('نسيتها', 'Forgot') + '</button></div></div>';
      }).join('') : '<p class="hznone">' + L('لا يوجد مستحق اليوم — استرح أو أضف حفظًا جديدًا.', 'Nothing due today.') + '</p>') +
      '<div class="hcsec">' + L('الأيام السبعة القادمة', 'Next 7 days') + '</div>' +
      (soon.length ? soon.slice(0, 8).map(function (it) {
        var days = Math.round((it.e.due - t0) / DAY);
        return '<div class="rvrow small"><b>' + suraName(it.x.s) + ' · ' + ar(it.x.f) + '–' + ar(it.x.t) + '</b><i>' +
          L(days <= 1 ? 'غدًا' : ('بعد ' + ar(days) + ' يوم'), 'in ' + days + 'd') + '</i></div>';
      }).join('') : '<p class="hznone">' + L('لا توجد مراجعات قريبة.', 'Nothing soon.') + '</p>') +
      '<div class="hcsec">' + L('آخر أربعة عشر يومًا', 'Last 14 days') + '</div>' +
      '<div class="rv14">' + bars + '</div>' +
      '<div class="hcsec">' + L('أكثر السور حفظًا', 'Most memorised surahs') + '</div>' +
      (top.length ? top.map(function (o) {
        var p = Math.max(6, Math.min(100, Math.round(o.n / topMax * 100)));
        return '<div class="rvsura"><span>' + suraName(o.s) + '</span><i><b style="width:' + p + '%"></b></i><em>' + L('الآيات: ', 'Ayahs: ') + ar(o.n) + '</em></div>';
      }).join('') : '<p class="hznone">' + L('سجّل مقدارًا من شاشة التحفيظ أولًا.', 'Save a range in the memorisation screen first.') + '</p>') +
      '<p class="note">' + L('يوسّع الجدول الفترة بين المراجعات كل مرة تُنجزها: ١ ثم ٣ ثم ٧ ثم ١٤ ثم ٣٠ يوم. وإذا نسيتها يعود من البداية.',
        'Intervals grow each time you finish: 1, 3, 7, 14, 30 days. Forgetting resets it.') + '</p>';

    body.querySelectorAll('[data-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        var it = due[+b.getAttribute('data-open')];
        if (window.QAPP) { QAPP.closeAll(); QAPP.goAyah(it.x.s, it.x.f); }
      });
    });
    body.querySelectorAll('[data-done]').forEach(function (b) {
      b.addEventListener('click', function () { markDone(key(due[+b.getAttribute('data-done')].x), true); });
    });
    body.querySelectorAll('[data-forgot]').forEach(function (b) {
      b.addEventListener('click', function () { markDone(key(due[+b.getAttribute('data-forgot')].x), false); });
    });
  }

  function open() {
    document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
    sheet.hidden = false;
    render();
  }
  function init() {
    sheet = document.getElementById('reviewSheet');
    if (!sheet) return;
    body = document.getElementById('rvBody');
    var b = document.querySelector('[data-more="review"]');
    if (b) b.addEventListener('click', open);
    document.addEventListener('qi18n', render);
  }
  window.QREVIEW = { open: open, render: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
