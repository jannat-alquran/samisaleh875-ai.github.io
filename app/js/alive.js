/* =====================================================================
   طبقة «الحياة» — البطاقات الحيّة: عدّاد الصلاة، متابعة القراءة، رفيق اليوم،
   أقسام، أجراس التنبيه لكل صلاة، والمسبحة بتصميمها وصوتها.
   كل الحالة على الجهاز (localStorage). لا تلمس نص المصحف ولا التفسير.
   ===================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : (e === undefined || e === null ? a : e); }
  function ar(n) {
    var s = String(n);
    if (window.QI && QI.lang !== 'ar') return s;
    return s.replace(/[0-9]/g, function (d) { return ARD[+d]; });
  }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function read(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function toast(m) { if (window.QAPP && QAPP.toast) QAPP.toast(m); }
  function txt(id, s) { var el = document.getElementById(id); if (el && el.textContent !== s) el.textContent = s; }
  function fill(id, pct) { var el = document.getElementById(id); if (el) el.style.width = Math.max(0, Math.min(100, pct)) + '%'; }
  /* نصوص ثابتة بلغتين: data-a="عربي|English" */
  function applyA(root) {
    var list = (root || document).querySelectorAll('[data-a]');
    for (var i = 0; i < list.length; i++) {
      var parts = String(list[i].getAttribute('data-a')).split('|');
      var want = isAr() ? parts[0] : (parts[1] || parts[0]);
      if (list[i].textContent !== want) list[i].textContent = want;
    }
  }

  function daySeed() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }

  /* ------------------------------------------------------------------
     ١ · بطاقة الصلاة القادمة (الرئيسية + صفحة المواقيت)
     ------------------------------------------------------------------ */
  var ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];

  function prayCalc() {
    if (!window.QAPP || !QAPP.prayInfo) return null;
    var info;
    try { info = QAPP.prayInfo(); } catch (e) { return null; }
    if (!info || !info.chosen) return { chosen: false };
    var t = info.times, cur = info.cur;
    var next = null, prevH = null, prevKey = null;
    for (var i = 0; i < ORDER.length; i++) {
      if (t[ORDER[i]] > cur) { next = ORDER[i]; break; }
    }
    for (var j = ORDER.length - 1; j >= 0; j--) {
      if (t[ORDER[j]] <= cur) { prevH = t[ORDER[j]]; prevKey = ORDER[j]; break; }
    }
    var nextH = next ? t[next] : t.fajr + 24;
    if (!next) next = 'fajr';
    if (prevH == null) { prevH = t.isha - 24; prevKey = 'isha'; }
    var secs = Math.max(0, Math.round((nextH - cur) * 3600));
    var span = Math.max(1, (nextH - prevH) * 3600);
    var pct = Math.max(0, Math.min(100, ((cur - prevH) * 3600 / span) * 100));
    return { chosen: true, info: info, next: next, prev: prevKey, secs: secs, pct: pct,
      night: (cur >= t.maghrib || cur < t.sunrise) };
  }

  function clock(secs) {
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
    return ar(h > 0 ? h + ':' + p2(m) + ':' + p2(s) : p2(m) + ':' + p2(s));
  }

  function prayPaint() {
    var c = prayCalc();
    var hero = document.getElementById('aHero');
    var pName2 = document.getElementById('pName2'), pCount = document.getElementById('pCount');
    if (!c) return;
    if (!c.chosen) {
      txt('aNextName', L('اختر مدينتك أولًا', 'Choose your city first'));
      txt('aNextTime', '');
      txt('hCount', '--:--');
      fill('aHeroFill', 0);
      if (pName2) txt('pName2', L('اختر مدينتك أولًا', 'Choose your city first'));
      if (pCount) txt('pCount', '--:--');
      return;
    }
    var nm = c.info.pname(c.next);
    var tm = c.info.fmt(c.info.times[c.next], c.next !== 'sunrise');
    txt('aNextName', L('صلاة ', '') + nm);
    var nt = document.getElementById('aNextTime');
    if (nt && nt.innerHTML !== tm) nt.innerHTML = tm;
    txt('hCount', clock(c.secs));
    /* الشريط بيعدّ تنازلي مع العدّاد: يبدأ ممتلئ ويفضى، وبيسيب حد أدنى باين */
    fill('aHeroFill', Math.max(3, 100 - c.pct));
    if (hero) { hero.classList.toggle('aNight', !!c.night); hero.classList.toggle('aDay', !c.night); }
    if (pName2) txt('pName2', L('صلاة ', '') + nm);
    if (pCount) txt('pCount', clock(c.secs));
    var pt = document.getElementById('pTime2');
    if (pt && pt.innerHTML !== tm) pt.innerHTML = tm;
    fill('pFill', Math.max(3, 100 - c.pct));
    var ph = document.getElementById('aPrayHero');
    if (ph) { ph.classList.toggle('aNight', !!c.night); ph.classList.toggle('aDay', !c.night); }
  }

  var tickTimer = null;
  function startTick() {
    if (tickTimer) return;
    tickTimer = setInterval(function () {
      if (document.hidden) return;
      var home = document.getElementById('home');
      var ps = document.getElementById('praySheet');
      if ((home && !home.hidden) || (ps && !ps.hidden)) prayPaint();
    }, 1000);
  }

  /* ------------------------------------------------------------------
     ٢ · متابعة القراءة: آخر موضع + حفظ موضع
     ------------------------------------------------------------------ */
  /* مفتاح خاص بطبقة الحياة — التطبيق الأصلي بيكتب {page} على qapp2.pos فبنتعارض لو كتبنا عليه */
  var POS = 'qapp2.alive.pos';
  var APP_POS = 'qapp2.pos';

  function posGet() {
    var p = read(POS, null);
    if (p && p.s) return p;
    /* موضع التطبيق الأصلي محفوظ كرقم صفحة — نحوّله لأول آية في الصفحة */
    var a = read(APP_POS, null);
    if (a && a.page) {
      var f = pageFirstAyah(a.page);
      if (f) return { s: f.s, a: f.a, ts: a.ts || Date.now(), pin: null, page: a.page };
    }
    return null;
  }
  function posSave(o) { store(POS, o); renderResume(); }

  function pageFirstAyah(pg) {
    var P = window.QPAGES || [];
    var p = P[Math.min(P.length, Math.max(1, pg)) - 1];
    return p ? { s: p.s, a: p.a } : null;
  }

  function noteAyah(s, a) {
    if (!(s >= 1 && s <= 114) || !(a >= 1)) return;
    var cur = posGet() || {};
    posSave({ s: s, a: a, ts: Date.now(), pin: cur.pin || null });
  }
  function notePage(pg) {
    var f = pageFirstAyah(pg);
    if (f) noteAyah(f.s, f.a);
  }

  function suraName(s) {
    var S = window.QSURAS || [];
    var o = S[s - 1];
    if (!o) return L('سورة ', 'Surah ') + ar(s);
    return L('سورة ', 'Surah ') + (isAr() ? o.name : (o.en || o.name));
  }

  function renderResume() {
    var p = posGet();
    var posEl = document.getElementById('aResumePos'), subEl = document.getElementById('aResumeSub');
    if (!posEl || !subEl) return;
    var show = (p && p.pin) ? p.pin : p;
    if (!show) {
      posEl.textContent = L('لم تبدأ القراءة بعد', 'You have not started reading yet');
      subEl.textContent = L('افتح المصحف وسيتذكّر التطبيق موضعك', 'Open the mushaf and the app will remember where you stopped');
      return;
    }
    posEl.textContent = suraName(show.s) + ' · ' + L('الآية ', 'Ayah ') + ar(show.a);
    var g = window.QAPP && QAPP.gidx ? QAPP.gidx(show.s, show.a) : null;
    var bits = [];
    if (g != null && QAPP.jz) {
      var j = QAPP.jz(g);
      bits.push(L('الجزء ', 'Juz ') + ar(j.juz));
      bits.push(L('الحزب ', 'Hizb ') + ar(j.hizb));
    }
    if (g != null && QAPP.pageOf) bits.push(L('صفحة ', 'Page ') + ar(QAPP.pageOf(g)));
    if (p && p.pin) bits.push(L('محفوظ ✓', 'Saved ✓'));
    subEl.textContent = bits.join(' · ');
    var btn = document.getElementById('aSavePos');
    if (btn) {
      var pinned = !!(p && p.pin && show && p.pin.s === show.s && p.pin.a === show.a);
      btn.classList.toggle('on', pinned);
      btn.textContent = pinned ? L('محفوظ ✓', 'Saved ✓') : L('حفظ موضع القراءة', 'Save position');
    }
  }

  function wireResume() {
    var open = document.getElementById('aResumeOpen');
    if (open) open.addEventListener('click', function () {
      var p = posGet();
      var show = (p && p.pin) ? p.pin : p;
      if (show && window.QAPP && QAPP.goAyah) { QAPP.goAyah(show.s, show.a); return; }
      if (window.QAPP) QAPP.goPage(window.QAPP.page());
    });
    var save = document.getElementById('aSavePos');
    if (save) save.addEventListener('click', function () {
      var p = posGet() || pageFirstAyah(window.QAPP ? QAPP.page() : 1);
      if (!p) { toast(L('افتح المصحف أولًا', 'Open the mushaf first')); return; }
      var o = { s: p.s, a: p.a, ts: Date.now(), pin: { s: p.s, a: p.a, ts: Date.now() } };
      store(POS, o); renderResume();
      toast(L('حُفظ موضع القراءة ✓', 'Reading position saved ✓'));
    });
    /* التقاط الانتقال بين الصفحات */
    if (window.QAPP && QAPP.goPage) {
      var orig = window.QAPP.goPage;
      window.QAPP.goPage = function (pg) { var r = orig.apply(null, arguments); try { notePage(pg); } catch (e) {} return r; };
    }
    if (window.qGoPage && !window.qGoPage.__alive) {
      var o2 = window.qGoPage;
      window.qGoPage = function (pg) { var r = o2.apply(null, arguments); try { notePage(pg); } catch (e) {} return r; };
      window.qGoPage.__alive = true;
    }
    if (window.qGoAyah && !window.qGoAyah.__alive) {
      var o3 = window.qGoAyah;
      window.qGoAyah = function (s, a) { var r = o3.apply(null, arguments); try { noteAyah(s, a); } catch (e) {} return r; };
      window.qGoAyah.__alive = true;
    }
  }

  /* ------------------------------------------------------------------
     ٣ · رفيق اليوم: آية + حديث + دعاء
     ------------------------------------------------------------------ */
  var comp = { tab: 'ayah', hadith: null, hadithP: null, idx: null };

  function hadithLoad() {
    if (comp.hadith) return Promise.resolve(comp.hadith);
    if (comp.hadithP) return comp.hadithP;
    comp.hadithP = fetch('data/hadith.json').then(function (r) { return r.json(); }).then(function (d) {
      comp.hadith = d || []; return comp.hadith;
    }).catch(function () { comp.hadithP = null; return []; });
    return comp.hadithP;
  }

  function compRender() {
    var body = document.getElementById('aCompBody');
    if (!body) return;
    var seed = daySeed();
    if (comp.tab === 'ayah') {
      var AY = (window.QAPP && QAPP.ayahs) ? QAPP.ayahs() : [];
      if (!AY.length) {
        body.textContent = L('جارٍ التحميل…', 'Loading…');
        clearTimeout(comp.retry);
        comp.retry = setTimeout(function () { if (comp.tab === 'ayah') compRender(); }, 700);
        return;
      }
      var gi = (seed * 37) % AY.length;
      var it = AY[gi];
      body.innerHTML = '<p class="aAyahTxt">' + it[2] + '</p><span class="aSrc">' + suraName(it[0]) + ' · ' + L('الآية ', 'Ayah ') + ar(it[1]) + '</span>';
      comp.idx = { s: it[0], a: it[1] };
    } else if (comp.tab === 'hadith') {
      if (!comp.hadith) {
        body.innerHTML = '<p class="aHad">' + L('جارٍ تحميل الحديث…', 'Loading the hadith…') + '</p>';
        hadithLoad().then(function (d) {
          if (comp.tab === 'hadith') compRender();
        });
        return;
      }
      if (!comp.hadith.length) { body.innerHTML = '<p class="aHad">' + L('تعذّر تحميل الأحاديث.', 'Could not load the hadiths.') + '</p>'; return; }
      var h = comp.hadith[(seed * 53) % comp.hadith.length];
      body.innerHTML = '<p class="aHad">' + h.t + '</p><span class="aSrc">' + h.b + ' · ' + L('حديث رقم ', 'Hadith no. ') + ar(h.n) + (h.ch ? ' · ' + h.ch : '') + '</span>';
      comp.idx = { hadith: h };
    } else {
      var DU = comp.duas || null;
      if (!DU) {
        body.innerHTML = '<p class="aHad">' + L('جارٍ التحميل…', 'Loading…') + '</p>';
        fetch('data/duas.json').then(function (r) { return r.json(); }).then(function (d) { comp.duas = d || []; compRender(); }).catch(function () {
          body.innerHTML = '<p class="aHad">' + L('تعذّر التحميل.', 'Could not load.') + '</p>';
        });
        return;
      }
      if (!DU.length) { body.textContent = '—'; return; }
      var du = DU[(seed * 17) % DU.length];
      body.innerHTML = '<p class="aAyahTxt">' + du.t + '</p><span class="aSrc">' + suraName(du.s) + ' · ' + L('الآية ', 'Ayah ') + ar(du.a) + '</span>';
      comp.idx = { s: du.s, a: du.a };
    }
    var open = document.getElementById('aCompOpen');
    if (open) open.textContent = comp.tab === 'hadith' ? L('المزيد في المكتبة', 'More in the library') : L('افتح الآية', 'Open the verse');
  }

  function wireComp() {
    var seg = document.getElementById('aCompSeg');
    if (seg) seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      comp.tab = b.getAttribute('data-c') || 'ayah';
      $$('button', seg).forEach(function (x) { x.classList.toggle('on', x === b); });
      compRender();
    });
    var open = document.getElementById('aCompOpen');
    if (open) open.addEventListener('click', function () {
      if (comp.tab === 'hadith') {
        var lib = document.querySelector('[data-more="lib"]');
        if (lib) lib.click();
        return;
      }
      if (comp.idx && comp.idx.s && window.QAPP) QAPP.goAyah(comp.idx.s, comp.idx.a);
    });
  }

  /* ------------------------------------------------------------------
     ٤ · أجراس التنبيه لكل صلاة
     ------------------------------------------------------------------ */
  function psGet() {
    var st = (window.QAPP && QAPP.alertState) ? QAPP.alertState() : null;
    return (st && st.ps) || {};
  }
  function wireBells() {
    var list = document.getElementById('prayList');
    if (!list) return;
    list.addEventListener('click', function (e) {
      var b = e.target.closest('.pbell'); if (!b) return;
      var k = b.getAttribute('data-p');
      var st = (window.QAPP && QAPP.alertState) ? QAPP.alertState() : null;
      if (!st) return;
      st.ps = st.ps || {};
      var wasOn = !!st.on && st.ps[k] !== 0;
      if (!st.on) {
        /* أول ضغطة تُشغّل التنبيهات لهذه الصلاة */
        st.on = true;
        st.ps[k] = 1;
        if (typeof Notification !== 'undefined' && Notification.permission === 'default' && Notification.requestPermission) {
          Notification.requestPermission().catch(function () {});
        }
      } else {
        st.ps[k] = wasOn ? 0 : 1;
      }
      if (window.QAPP && QAPP.saveAlert) QAPP.saveAlert();
      var nowOn = !!st.on && st.ps[k] !== 0;
      b.classList.toggle('on', nowOn);
      b.setAttribute('aria-pressed', nowOn ? 'true' : 'false');
      var nm = b.getAttribute('aria-label');
      toast(nowOn ? L('تنبيه ' + nm + ' مفعّل ✓', 'Alert for ' + nm + ' is on ✓') : L('تنبيه ' + nm + ' مغلق', 'Alert for ' + nm + ' is off'));
    });
  }

  /* ------------------------------------------------------------------
     ٥ · المسبحة: وضعان، تصميمان، صوت، اهتزاز
     ------------------------------------------------------------------ */
  var TAS = 'qapp2.tas';
  var tas = { mode: 'sunna', design: 'circle', sound: 1, vib: 1, free: { text: 'سبحان الله وبحمده', count: 0, total: 0 } };
  var actx = null;

  function tasLoad() {
    var s = read(TAS, null);
    if (s) {
      if (s.mode === 'free' || s.mode === 'sunna') tas.mode = s.mode;
      if (s.design === 'beads' || s.design === 'circle') tas.design = s.design;
      tas.sound = s.sound === 0 ? 0 : 1;
      tas.vib = s.vib === 0 ? 0 : 1;
      if (s.free) tas.free = { text: s.free.text || tas.free.text, count: s.free.count || 0, total: s.free.total || 0 };
    }
  }
  function tasSave() { store(TAS, tas); }
  function vibOn() { return tas.vib === 1; }
  window.QALIVE = { vibOn: vibOn, noteAyah: noteAyah, notePage: notePage, renderResume: renderResume };

  function blip(up) {
    if (!tas.sound) return;
    try {
      if (!actx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        actx = new AC();
      }
      if (actx.state === 'suspended' && actx.resume) actx.resume();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = 'triangle';
      o.frequency.value = up ? 880 : 620;
      g.gain.value = 0.0001;
      o.connect(g); g.connect(actx.destination);
      var t0 = actx.currentTime;
      g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
      o.start(t0); o.stop(t0 + 0.14);
    } catch (e) {}
  }

  function beadsRender() {
    var host = document.getElementById('aBeads');
    if (!host) return;
    var N = 33, R = tas.design === 'beads' ? 132 : 122;
    var a0 = tas.design === 'beads' ? -200 : -90;
    var spanDeg = tas.design === 'beads' ? 220 : 360;
    var w = 270, cx = 135, cy = 135;
    var html = '<svg viewBox="0 0 270 270" aria-hidden="true">';
    if (tas.design === 'beads') {
      html += '<path d="M' + (cx + R * Math.cos(a0 * Math.PI / 180)) + ' ' + (cy + R * Math.sin(a0 * Math.PI / 180)) +
        ' A' + R + ' ' + R + ' 0 0 1 ' + (cx + R * Math.cos((a0 + spanDeg) * Math.PI / 180)) + ' ' + (cy + R * Math.sin((a0 + spanDeg) * Math.PI / 180)) +
        '" fill="none" stroke="currentColor" stroke-opacity=".28" stroke-width="2"/>';
    }
    for (var i = 0; i < N; i++) {
      var ang = (a0 + (spanDeg * i) / N) * Math.PI / 180;
      var x = cx + R * Math.cos(ang), y = cy + R * Math.sin(ang);
      var r = tas.design === 'beads' ? (i === 0 ? 7 : 5.4) : 4.2;
      html += '<circle class="bd" data-i="' + i + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '"/>';
    }
    html += '</svg>';
    host.innerHTML = html;
    beadsUpdate();
  }

  function beadsUpdate() {
    var host = document.getElementById('aBeads');
    if (!host) return;
    var st = (window.QAPP && QAPP.state) ? QAPP.state : null;
    var n = tas.mode === 'free' ? tas.free.count % 33 : (st ? (st.tasbih.count % 33) : 0);
    var total = tas.mode === 'free' ? (tas.free.count % 33 === 0 && tas.free.count > 0 ? 33 : tas.free.count % 33) : (st ? st.tasbih.count : 0);
    $$('.bd', host).forEach(function (c) {
      var i = +c.getAttribute('data-i');
      c.setAttribute('class', 'bd' + (i < total ? ' on' : '') + (i === total && total < 33 ? ' now' : ''));
    });
  }

  /* الصفر وحده يظهر نقطة/معيّنًا في الخطوط العربية، فنكتب كلمة بدلًا منه */
  function numGuard() {
    var num = document.getElementById('tasbihNum');
    if (!num) return;
    var st = (window.QAPP && QAPP.state) ? QAPP.state : null;
    var n = tas.mode === 'free' ? tas.free.count : (st ? st.tasbih.count : 0);
    if (n === 0) {
      var word = L('ابدأ', 'Start');
      if (num.textContent !== word) num.textContent = word;
      num.classList.add('word');
    } else {
      num.classList.remove('word');
    }
    var r = document.getElementById('tasbihRound');
    if (r && st && tas.mode === 'sunna' && (st.tasbih.round || 0) === 0) {
      r.textContent = L('الدورات: لم تبدأ', 'Rounds: none yet');
    }
  }

  function tasRender() {
    var dhikr = document.getElementById('aTasDhikr');
    var st = (window.QAPP && QAPP.state) ? QAPP.state : null;
    var sunna = tas.mode === 'sunna';
    var seg = document.getElementById('tasbihSeg');
    if (seg) seg.hidden = !sunna;
    var freeTxt = document.getElementById('aFreeTxt');
    if (freeTxt) freeTxt.hidden = sunna;
    var of = document.getElementById('aTasOf');
    if (dhikr) {
      if (sunna && st) {
        dhikr.textContent = ['سُبْحَانَ اللهِ', 'الْحَمْدُ لِلَّهِ', 'اللهُ أَكْبَرُ'][st.tasbih.dk] || 'سُبْحَانَ اللهِ';
      } else {
        dhikr.textContent = tas.free.text || 'سبحان الله وبحمده';
      }
    }
    if (of) of.textContent = sunna ? L('من ٣٣', 'of 33') : L('حر', 'free');
    var num = document.getElementById('tasbihNum');
    if (num && !sunna) num.textContent = ar(tas.free.count);
    if (num && sunna && st) num.textContent = ar(st.tasbih.count);
    beadsUpdate();
    var ds = document.getElementById('aDesigns');
    if (ds) $$('button', ds).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-design') === tas.design); });
    var sw = document.getElementById('aTasSound');
    if (sw) { sw.classList.toggle('on', tas.sound === 1); sw.setAttribute('aria-pressed', tas.sound ? 'true' : 'false'); }
    var sv = document.getElementById('aTasVib');
    if (sv) { sv.classList.toggle('on', tas.vib === 1); sv.setAttribute('aria-pressed', tas.vib ? 'true' : 'false'); }
    var mo = document.getElementById('aTasMode');
    if (mo) $$('button', mo).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mode') === tas.mode); });
    numGuard();
  }

  function wireTasbih() {
    var sheet = document.getElementById('tasbihSheet');
    if (!sheet) return;
    /* في الوضع الحر: نمنع عدّاد التطبيق الأساسي من العمل، ونعدّ نحن */
    sheet.addEventListener('click', function (e) {
      if (tas.mode !== 'free') return;
      var pad = e.target.closest('#tasbihPad');
      if (!pad) return;
      e.stopPropagation();
      tas.free.count++; tas.free.total = (tas.free.total || 0) + 1;
      if (tas.free.count > 33) tas.free.count = 1;
      tasSave();
      var num = document.getElementById('tasbihNum');
      if (num) num.textContent = ar(tas.free.count);
      if (vibOn() && navigator.vibrate) { try { navigator.vibrate(tas.free.count === 33 ? 140 : 12); } catch (er) {} }
      blip(tas.free.count === 33);
      beadsUpdate();
      numGuard();
    }, true);
    /* صوت في الوضع المسنون (عدّاد التطبيق يعمل كما هو) */
    var pad = document.getElementById('tasbihPad');
    if (pad) pad.addEventListener('click', function () {
      if (tas.mode !== 'sunna') return;
      var st = (window.QAPP && QAPP.state) ? QAPP.state : null;
      blip(st && st.tasbih.count === 33);
      /* بعد عدّاد التطبيق (يُسجَّل بعده) */
      setTimeout(function () { beadsUpdate(); numGuard(); }, 0);
    });
    var mo = document.getElementById('aTasMode');
    if (mo) mo.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      tas.mode = b.getAttribute('data-mode') || 'sunna';
      tasSave(); tasRender();
    });
    var ds = document.getElementById('aDesigns');
    if (ds) ds.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      tas.design = b.getAttribute('data-design') || 'circle';
      tasSave(); beadsRender(); tasRender();
    });
    var s1 = document.getElementById('aTasSound');
    if (s1) s1.addEventListener('click', function () { tas.sound = tas.sound ? 0 : 1; tasSave(); tasRender(); if (tas.sound) blip(false); });
    var s2 = document.getElementById('aTasVib');
    if (s2) s2.addEventListener('click', function () { tas.vib = tas.vib ? 0 : 1; tasSave(); tasRender(); if (tas.vib && navigator.vibrate) { try { navigator.vibrate(20); } catch (e) {} } });
    var ft = document.getElementById('aFreeTxt');
    if (ft) {
      ft.value = tas.free.text || '';
      ft.addEventListener('input', function () {
        tas.free.text = ft.value.trim() || 'سبحان الله';
        tasSave();
        var d = document.getElementById('aTasDhikr');
        if (d) d.textContent = tas.free.text;
      });
    }
    /* أي إعادة رسم من التطبيق (فتح الورقة/تصفير) بتمرّ على numGuard */
    var numEl = document.getElementById('tasbihNum');
    if (numEl && window.MutationObserver) {
      new MutationObserver(function () { numGuard(); }).observe(numEl, { childList: true, characterData: true, subtree: true });
    }
    var rs = document.getElementById('tasbihReset');
    if (rs) rs.addEventListener('click', function () { tas.free.count = 0; tasSave(); tasRender(); });
    document.addEventListener('qi18n', function () { try { tasRender(); renderResume(); compRender(); } catch (e) {} });
  }

  /* ------------------------------------------------------------------
     ٦ · الأقسام
     ------------------------------------------------------------------ */
  function wireTiles() {
    $$('[data-tile]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-tile');
        if (k === 'reader' && typeof window.showView !== 'function') return;
        if (k === 'reader') {
          try { window.showView('reader'); } catch (e) {}
          if (window.QAPP) QAPP.goPage(QAPP.page());
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     تشغيل
     ------------------------------------------------------------------ */
  function init() {
    applyA();
    tasLoad();
    beadsRender();
    tasRender();
    wireResume();
    wireComp();
    wireBells();
    wireTasbih();
    wireTiles();
    compRender();
    renderResume();
    prayPaint();
    startTick();
    /* بعد أي إعادة رسم من التطبيق */
    document.addEventListener('qi18n', function () { try { applyA(); prayPaint(); renderResume(); compRender(); tasRender(); } catch (e) {} });
    var home = document.getElementById('home');
    if (home && window.MutationObserver) {
      new MutationObserver(function () { if (!home.hidden) { prayPaint(); renderResume(); } }).observe(home, { attributes: true, attributeFilter: ['hidden'] });
    }
    var ps = document.getElementById('praySheet');
    if (ps && window.MutationObserver) {
      new MutationObserver(function () {
        if (ps.hidden) return;
        try { if (window.QAPP && QAPP.rerenderPray) QAPP.rerenderPray(); } catch (e) {}
        prayPaint();
      }).observe(ps, { attributes: true, attributeFilter: ['hidden'] });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
