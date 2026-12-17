/* شارات الحفظ — كلها من بيانات الجهاز فقط: لا سيرفر، ولا مقارنة مع أحد، ولا لوحة صدارة.
   - الخاتمة الأولى: إتمام ختمة كاملة في «ختمة القرآن».
   - ٧ أيام متتالية: أفضل سلسلة أيام عمل (ختمة أو مراجعة).
   - حافظ ٥ أجزاء: خمسة أجزاء كاملة محفوظة (كل آية في الجزء داخل مدى محفوظ). */
(function () {
  'use strict';
  var K_MEM = 'qapp2.mem', K_KH = 'qapp2.khatma', K_LOG = 'qapp2.revlog';
  var DAY = 86400000;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function suras() { return window.QSURAS || []; }

  /* فهرس الآية الأول في المصحف */
  function gstart(s) { var S = suras(); return S[s - 1] ? S[s - 1].start : 0; }
  function suraLen(s) {
    var S = suras();
    if (!S.length || !S[s - 1]) return 0;
    if (S[s]) return S[s].start - S[s - 1].start;
    return 6236 - S[s - 1].start;
  }

  /* مدى الآيات المحفوظة كأرقام عامة [من، إلى] */
  function memRanges() {
    var out = [];
    (read(K_MEM, []) || []).forEach(function (r) {
      if (!r || !r.s || !r.f || !r.t) return;
      var f = Math.max(1, r.f), t = Math.min(suraLen(r.s), r.t);
      if (!t || t < f) return;
      out.push([gstart(r.s) + f - 1, gstart(r.s) + t - 1]);
    });
    return out;
  }
  function memAyahs() {
    var seen = {}, n = 0;
    memRanges().forEach(function (p) { for (var i = p[0]; i <= p[1]; i++) if (!seen[i]) { seen[i] = 1; n++; } });
    return n;
  }
  /* عدد الأجزاء الكاملة المحفوظة */
  function completeJuz() {
    var J = (window.QJZ || {}).juz || [];
    if (!J.length) return 0;
    var rs = memRanges(), done = 0;
    for (var j = 0; j < J.length; j++) {
      var from = gstart(J[j][0]) + J[j][1] - 1;
      var to = (j + 1 < J.length) ? (gstart(J[j + 1][0]) + J[j + 1][1] - 2) : 6235;
      var full = true;
      for (var g = from; g <= to && full; g++) {
        var inside = false;
        for (var k = 0; k < rs.length; k++) { if (g >= rs[k][0] && g <= rs[k][1]) { inside = true; break; } }
        if (!inside) full = false;
      }
      if (full) done++;
      if (done >= 5) return done;
    }
    return done;
  }

  function khatma() { return read(K_KH, null) || {}; }
  function khatmaDone() { var k = khatma(); return (k.done || 0) >= 604 || (k.cursor || 1) >= 605; }

  function revStreak() {
    var lg = (read(K_LOG, []) || []).slice().sort(), s = 0, d = new Date();
    for (var i = 0; i < 400; i++) {
      var t = d.toISOString().slice(0, 10);
      if (lg.indexOf(t) >= 0) { s++; d = new Date(d.getTime() - DAY); }
      else if (i === 0) { d = new Date(d.getTime() - DAY); }
      else break;
    }
    return s;
  }
  function bestStreak() { return Math.max(khatma().best || 0, khatma().streak || 0, revStreak()); }

  function state() {
    return {
      khatma: { on: khatmaDone(), p: khatmaDone() ? 1 : 0, need: 1 },
      streak: { on: bestStreak() >= 7, p: Math.min(7, bestStreak()), need: 7 },
      juz: { on: completeJuz() >= 5, p: Math.min(5, completeJuz()), need: 5 }
    };
  }

  /* أيقونات SVG داخل الصفحة — لا رموز خطوط ولا إيموجي (الرمز البديل يظهر مربعًا/معينًا على بعض الأجهزة) */
  function starSVG(on) {
    return '<svg viewBox="0 0 24 24" width="30" height="30" focusable="false" aria-hidden="true">' +
      '<path d="M12 2.8l2.85 5.9 6.45.9-4.7 4.55 1.15 6.45L12 17.5l-5.75 3.1 1.15-6.45L2.7 9.6l6.45-.9z" ' +
      (on ? 'fill="#e6a91f" stroke="#a9824c" stroke-width="1.1" stroke-linejoin="round"'
          : 'fill="none" stroke="#8b9a93" stroke-width="1.7" stroke-linejoin="round"') + '/></svg>';
  }
  function checkSVG() {
    return '<svg viewBox="0 0 24 24" width="17" height="17" focusable="false" aria-hidden="true" style="vertical-align:-3px">' +
      '<path d="M4.5 12.5l4.6 4.6L19.5 6.7" fill="none" stroke="currentColor" stroke-width="2.6" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function chip(key, title, sub, on, p, need, lockedMsg) {
    var prog = on
      ? '<span class="ok">' + checkSVG() + ' ' + L('مفتوحة', 'Earned') + '</span>'
      : L('مقفولة · ', 'Locked · ') + lockedMsg;
    return '<div class="bdg' + (on ? ' on' : ' lock') + '" data-badge="' + key + '">' +
      '<span class="bdgico">' + starSVG(on) + '</span>' +
      '<span class="bdgtxt"><b>' + title + '</b><i>' + sub + '</i><em>' + prog + '</em></span></div>';
  }

  function html() {
    var s = state();
    return '<div class="hcsec">' + L('شاراتي', 'My badges') + '</div>' +
      '<div class="bdgs">' +
      chip('khatma', L('الخاتمة الأولى', 'First completion'), L('ختمة كاملة من الغلاف إلى الغلاف', 'A full read cover to cover'),
        s.khatma.on, s.khatma.p, s.khatma.need,
        L('الختمة لم تكتمل بعد', 'the full read is not finished yet')) +
      chip('streak', L('٧ أيام متتالية', '7 days in a row'), L('سبعة أيام عمل متتابعة', 'Seven days of work in a row'),
        s.streak.on, s.streak.p, s.streak.need,
        L('الأيام المتبقية: ' + ar(7 - s.streak.p), (7 - s.streak.p) + ' days to go')) +
      chip('juz', L('حافظ ٥ أجزاء', 'Five juz memorised'), L('خمسة أجزاء كاملة محفوظة', 'Five complete juz memorised'),
        s.juz.on, s.juz.p, s.juz.need,
        L('الأجزاء المتبقية: ' + ar(5 - s.juz.p), (5 - s.juz.p) + ' juz to go')) +
      '</div>' +
      '<p class="bdgnote">' + L('الشارات تُحسب على جهازك وحده، ولا تُرسل ولا تُقارن بأحد.', 'Badges are computed on your device only. Nothing is sent or compared with anyone.') + '</p>';
  }

  window.QBADGES = { html: html, state: state, memAyahs: memAyahs, completeJuz: completeJuz, bestStreak: bestStreak, khatmaDone: khatmaDone };
})();
