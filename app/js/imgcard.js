/* صور جاهزة للمشاركة: تقرير الحفظ + صورة الآية — كل الرسم على الجهاز (canvas) */
(function () {
  'use strict';
  /* نص الواجهة بلغة المستخدم */
  function L(a, e) { return (window.QI && window.QI.lang !== 'ar' && e) ? e : a; }
  var F_QURAN = '"Amiri Quran", "Scheherazade New", serif';
  var F_UI = '"Segoe UI", "Noto Kufi Arabic", system-ui, sans-serif';
  var F_AR = '"Scheherazade New", "Amiri Quran", serif';
  var W = 1080;

  function ad(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+d]; })
      .replace(/\./g, '\u066B');
  }
  function ar(n) { return ad(n); }
  function toast(m) { if (window.QAPP && QAPP.toast) QAPP.toast(m); }

  function fontsReady(specs) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all(specs.map(function (s) {
      return document.fonts.load(s).catch(function () {});
    })).then(function () { return document.fonts.ready.catch(function () {}); });
  }

  function base(cv, c, H) {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0b2b26'); g.addColorStop(1, '#061815');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(217,180,90,.55)'; c.lineWidth = 4;
    c.strokeRect(28, 28, W - 56, H - 56);
    c.strokeStyle = 'rgba(217,180,90,.25)'; c.lineWidth = 2;
    c.strokeRect(46, 46, W - 92, H - 92);
    c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  }

  function wrap(c, text, maxW) {
    var words = String(text).split(/\s+/).filter(Boolean), lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var t = cur ? cur + ' ' + words[i] : words[i];
      if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; }
      else cur = t;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function toBlob(cv) {
    return new Promise(function (res) { cv.toBlob(function (b) { res(b); }, 'image/png'); });
  }

  /* ---------- صورة الآية ---------- */
  function ayahImage(s, n, text) {
    var pad = 76, size = 58, lh = size * 1.85, maxW = W - pad * 2;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = 1350;
    var c = cv.getContext('2d');
    return fontsReady(['58px ' + F_QURAN, '700 42px ' + F_UI]).then(function () {
      c.font = size + 'px ' + F_QURAN;
      var lines = wrap(c, text, maxW);
      var H = Math.max(1080, pad * 2 + 150 + lines.length * lh + 190);
      cv.height = H;
      base(cv, c, H);
      c.fillStyle = '#f0dda6'; c.font = '700 42px ' + F_UI;
      var nm = (window.QAPP && QAPP.suraName) ? QAPP.suraName(s) : ('سورة ' + s);
      c.fillText(nm, W / 2, 150);
      c.fillStyle = '#ffffff'; c.font = size + 'px ' + F_QURAN;
      c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 12;
      var y = 150 + 130;
      for (var k = 0; k < lines.length; k++) c.fillText(lines[k], W / 2, y + k * lh);
      c.shadowBlur = 0;
      c.fillStyle = '#f0dda6'; c.font = '700 40px ' + F_UI;
      c.fillText(L('الآية ', 'Ayah ') + ar(n), W / 2, y + lines.length * lh + 40);
      c.fillStyle = 'rgba(240,221,166,.75)'; c.font = '400 30px ' + F_UI;
      c.fillText('تطبيق جَنَّةُ القُرءَانِ', W / 2, H - 70);
      return toBlob(cv);
    }).then(function (b) {
      if (!b) { toast('تعذّر إنشاء الصورة'); return null; }
      return { blob: b, name: 'ayah-' + s + '-' + n + '-1080.png' };
    });
  }

  /* ---------- تقرير الحفظ ---------- */
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function reportData() {
    var mem = read('qapp2.mem', []).filter(function (r) { return r && r.s && r.f && r.t; });
    var rev = read('qapp2.rev', {}) || {};
    var log = read('qapp2.revlog', []) || [];
    var ward = read('qapp2.ward', {}) || {};
    var t0 = new Date(); t0.setHours(0, 0, 0, 0); t0 = t0.getTime();
    var DAY = 86400000;
    var totalA = 0, per = {}, due = 0;
    function suraLen(s) {
      var S = window.QSURAS || [];
      if (!S.length || !S[s - 1]) return 9999;
      if (S[s]) return S[s].start - S[s - 1].start;
      return 6236 - S[s - 1].start;
    }
    mem.forEach(function (x) {
      var f = Math.max(1, x.f || 1), t = Math.min(x.t || 0, suraLen(x.s));
      var n = t - f + 1;
      if (!(n > 0)) return;
      totalA += n;
      per[x.s] = (per[x.s] || 0) + n;
      var e = rev[x.s + '-' + x.f + '-' + x.t];
      if (e && e.due <= t0 + DAY - 1) due++;
    });
    var top = Object.keys(per).map(function (s) { return { s: +s, n: per[s] }; })
      .sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
    var days = 0;
    for (var i = 0; i < 14; i++) {
      var d = new Date(Date.now() - i * DAY).toISOString().slice(0, 10);
      if (log.indexOf(d) >= 0) days++;
    }
    return { totalA: totalA, ranges: mem.length, due: due, top: top, days14: days,
      wardStreak: ward.streak || 0, pct: Math.round(totalA / 6236 * 1000) / 10 };
  }
  function reportImage() {
    var d = reportData();
    var H = 1400;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    return fontsReady(['700 52px ' + F_UI, '400 34px ' + F_AR, '700 44px ' + F_AR]).then(function () {
      base(cv, c, H);
      c.fillStyle = '#f0dda6'; c.font = '700 52px ' + F_UI;
      c.fillText('تقرير الحفظ', W / 2, 120);
      var now = new Date();
      var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
        'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
      c.fillStyle = 'rgba(240,221,166,.8)'; c.font = '400 30px ' + F_UI;
      c.fillText(ad(now.getDate()) + ' ' + MONTHS[now.getMonth()] + ' ' + ad(now.getFullYear()), W / 2, 178);

      var stats = [
        { v: d.totalA, k: 'آية محفوظة' },
        { v: d.ranges, k: 'مدى مسجّل' },
        { v: d.due, k: 'مستحق اليوم' },
        { v: d.wardStreak, k: 'يوم متتابع' }
      ];
      var bx = 90, by = 235, bw = (W - 180 - 3 * 18) / 4, bh = 150;
      stats.forEach(function (st, i) {
        var x = bx + i * (bw + 18);
        c.fillStyle = 'rgba(255,255,255,.06)';
        c.strokeStyle = 'rgba(217,180,90,.35)'; c.lineWidth = 2;
        c.beginPath();
        if (c.roundRect) c.roundRect(x, by, bw, bh, 18); else c.rect(x, by, bw, bh);
        c.fill(); c.stroke();
        c.fillStyle = '#ffffff'; c.font = '700 46px ' + F_AR;
        c.fillText(ad(st.v), x + bw / 2, by + 58);
        c.fillStyle = 'rgba(240,221,166,.85)'; c.font = '400 23px ' + F_UI;
        c.fillText(st.k, x + bw / 2, by + 114);
      });

      var py = 445, pw = W - 180;
      c.fillStyle = 'rgba(0,0,0,.55)';
      c.strokeStyle = 'rgba(217,180,90,.55)'; c.lineWidth = 2;
      c.beginPath();
      if (c.roundRect) c.roundRect(90, py, pw, 24, 12); else c.rect(90, py, pw, 24);
      c.fill(); c.stroke();
      var fill = Math.max(14, Math.min(pw, pw * Math.min(100, d.pct) / 100));
      c.fillStyle = '#d9b45a';
      c.beginPath();
      var rr = Math.min(6, fill / 2);
      if (c.roundRect) c.roundRect(90 + pw - fill, py, fill, 24, rr); else c.rect(90 + pw - fill, py, fill, 24);
      c.fill();
      c.fillStyle = 'rgba(240,221,166,.9)'; c.font = '400 30px ' + F_UI;
      c.fillText('نسبة المحفوظ من المصحف', W / 2, py + 66);
      c.fillStyle = '#ffffff'; c.font = '700 42px ' + F_AR;
      var pctTxt = d.pct < 1 ? 'أقل من واحد بالمئة' : (ad(Math.round(d.pct)) + '٪');
      c.fillText(pctTxt, W / 2, py + 120);

      c.fillStyle = '#f0dda6'; c.font = '700 34px ' + F_UI;
      c.fillText('أيام المراجعة في آخر أسبوعين', W / 2, 690);
      c.fillStyle = '#ffffff'; c.font = '700 42px ' + F_AR;
      c.fillText(ad(d.days14), W / 2, 742);

      var log = read('qapp2.revlog', []) || [];
      var dw = 46, gap = 18, total = 14 * dw + 13 * gap, sx = (W - total) / 2;
      for (var i = 0; i < 14; i++) {
        var dt = new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10);
        var on = log.indexOf(dt) >= 0;
        c.fillStyle = on ? '#d9b45a' : 'rgba(255,255,255,.14)';
        c.beginPath();
        var cx = sx + i * (dw + gap);
        if (c.roundRect) c.roundRect(cx, 782, dw, dw, 12); else c.rect(cx, 782, dw, dw);
        c.fill();
      }

      c.fillStyle = '#f0dda6'; c.font = '700 34px ' + F_UI;
      c.fillText('أكثر السور حفظًا (بعدد الآيات)', W / 2, 900);

      if (d.top.length) {
        var maxN = d.top[0].n || 1;
        d.top.forEach(function (o, i) {
          var y = 975 + i * 100;
          var nm = (window.QAPP && QAPP.suraName) ? QAPP.suraName(o.s) : ('سورة ' + o.s);
          c.textAlign = 'right'; c.fillStyle = '#ffffff'; c.font = '400 38px ' + F_AR;
          c.fillText(nm, W - 90, y);
          c.textAlign = 'left'; c.fillStyle = 'rgba(240,221,166,.95)'; c.font = '700 34px ' + F_AR;
          c.fillText(ad(o.n), 90, y);
          var bwid = W - 180;
          c.fillStyle = 'rgba(255,255,255,.10)';
          c.fillRect(90, y + 28, bwid, 12);
          c.fillStyle = '#1595a8';
          var fw = Math.max(10, bwid * o.n / maxN);
          c.fillRect(90 + bwid - fw, y + 28, fw, 12);
          c.textAlign = 'center';
        });
      } else {
        c.fillStyle = 'rgba(255,255,255,.6)'; c.font = '400 32px ' + F_AR;
        c.fillText('سجّل مقدارًا من شاشة التحفيظ أولًا.', W / 2, 990);
      }

      c.fillStyle = 'rgba(240,221,166,.75)'; c.font = '400 30px ' + F_UI;
      c.fillText('تطبيق جَنَّةُ القُرءَانِ', W / 2, H - 60);
      return toBlob(cv);
    }).then(function (b) {
      if (!b) { toast('تعذّر إنشاء التقرير'); return null; }
      return { blob: b, name: 'hifz-report.png' };
    });
  }

  /* ---------- تسليم الصورة ---------- */
  function deliver(blob, name) {
    var file = null;
    try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
    if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
      navigator.share({ files: [file] }).catch(function () { showSheet(blob, name); });
      return;
    }
    showSheet(blob, name);
  }
  function showSheet(blob, name) {
    var url = URL.createObjectURL(blob);
    var old = document.getElementById('imgSheet');
    if (old) old.parentNode.removeChild(old);
    var d = document.createElement('div');
    d.className = 'sheet'; d.id = 'imgSheet';
    d.innerHTML = '<div class="panel">' +
      '<div class="phead"><h2>الصورة جاهزة</h2><button class="x" type="button">✕</button></div>' +
      '<img class="imgout" alt="صورة جاهزة للمشاركة" src="' + url + '">' +
      '<p class="note">اضغط مطوّلاً على الصورة لحفظها أو إرسالها، أو استخدم الزر أدناه.</p>' +
      '<a class="rmore" id="imgDl" href="' + url + '" download="' + name + '">حفظ الصورة</a>' +
      '</div>';
    document.body.appendChild(d);
    d.querySelector('.x').addEventListener('click', function () { d.hidden = true; });
    d.addEventListener('click', function (e) { if (e.target === d) d.hidden = true; });
  }

  window.QIMG = { ayah: ayahImage, report: reportImage, deliver: deliver, data: reportData };
})();
