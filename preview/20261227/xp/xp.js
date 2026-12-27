/* ============================================================
   experience-kit · xp.js  v1.0
   ظهور مع التمرير + عدّادات + ضوء ماوس + إمالة + خلفية كانفس
   بدون أي مكتبة خارجية · Chrome 109 آمن · بيقف لوحده لو المتصفح قديم
   ============================================================ */
(function (w, d) {
  'use strict';
  var root = d.documentElement;
  if (!root || !d.body) return;

  var reduce = false, coarse = false;
  try { reduce = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e1) {}
  try { coarse = !!(w.matchMedia && w.matchMedia('(pointer: coarse)').matches); } catch (e2) {}

  function all(sel, ctx) {
    var out = [], list = (ctx || d).querySelectorAll(sel), i;
    for (i = 0; i < list.length; i++) out.push(list[i]);
    return out;
  }
  function setNoMotion() {
    root.className += (root.className ? ' ' : '') + 'xp-no-motion';
    revealAll();
  }

  /* ---------- 1) ترتيب الظهور (stagger) جوه أي [data-xp-group] ---------- */
  all('[data-xp-group]').forEach(function (g) {
    var kids = all('.xp-reveal', g), i;
    for (i = 0; i < kids.length; i++) {
      if (!kids[i].style.getPropertyValue('--xp-i')) {
        kids[i].style.setProperty('--xp-i', String(Math.min(i, 8)));
      }
    }
  });

  /* ---------- 2) الظهور ---------- */
  var revealed = 0;
  function reveal(el) {
    if (!el || el.classList.contains('is-in')) return;
    el.classList.add('is-in');
    revealed++;
    if (el.getAttribute('data-xp-count') !== null) countUp(el);
    /* عدّادات جوه عنصر ظهر دلوقتي */
    all('[data-xp-count]', el).forEach(function (c) { countUp(c); });
  }
  function revealAll() { all('.xp-reveal').forEach(reveal); }

  var io = null;
  if ('IntersectionObserver' in w && !reduce) {
    io = new w.IntersectionObserver(function (entries) {
      var i, e;
      for (i = 0; i < entries.length; i++) {
        e = entries[i];
        if (e.isIntersecting) {
          reveal(e.target);
          io.unobserve(e.target);
        }
      }
    }, { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    all('.xp-reveal').forEach(function (el) { io.observe(el); });
  } else {
    setNoMotion();
  }

  /* فوق الطية يظهر فورًا — من غير انتظار ولا كلاس إخفاء */
  (function aboveFold() {
    var H = w.innerHeight || 800;
    all('.xp-reveal').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < H && r.bottom > 0) { reveal(el); if (io) { try { io.unobserve(el); } catch (e) {} } }
    });
  })();

  /* شبكة أمان: لو الـIO ما اشتغلش لأي سبب، أي عنصر داخل الشاشة يظهر بعد 2.5 ثانية */
  setTimeout(function () {
    if (reduce || !('IntersectionObserver' in w)) return;
    var H = w.innerHeight || 800;
    all('.xp-reveal:not(.is-in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < H && r.bottom > 0) reveal(el);
    });
  }, 2500);

  /* شبكة أمان نهائية: أي حاجة لسه مخفية بعد 4 ثواني تظهر غصب عن أي نظام */
  setTimeout(function () {
    if (reduce) return;
    all('.xp-reveal:not(.is-in)').forEach(reveal);
  }, 4000);

  /* ---------- 3) عدّاد الأرقام ---------- */
  function fmt(v, dec, locale) {
    var n = Number(v);
    if (!isFinite(n)) n = 0;
    try {
      return n.toLocaleString(locale || undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec });
    } catch (e) {
      return n.toFixed(dec);
    }
  }
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-xp-count'));
    if (!isFinite(target)) return;
    var dec = parseInt(el.getAttribute('data-xp-dec') || '0', 10) || 0;
    var locale = el.getAttribute('data-xp-locale') || undefined;
    var dur = parseInt(el.getAttribute('data-xp-count-dur') || '0', 10) ||
              parseInt((getComputedStyle(root).getPropertyValue('--xp-count-dur') || '1200'), 10) || 1200;
    if (reduce || !w.requestAnimationFrame) { el.textContent = fmt(target, dec, locale); return; }
    var t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);           /* easeOutCubic */
      el.textContent = fmt(target * e, dec, locale);
      if (p < 1) w.requestAnimationFrame(step);
      else el.textContent = fmt(target, dec, locale);
    }
    el.textContent = fmt(0, dec, locale);
    w.requestAnimationFrame(step);
  }

  /* عدّادات بره عناصر الظهور: ليها مراقب لوحدها */
  function observeCounters() {
    var list = all('[data-xp-count]').filter(function (el) { return !el.closest || !el.closest('.xp-reveal'); });
    if (!list.length) return;
    if ('IntersectionObserver' in w && !reduce) {
      var cio = new w.IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) { countUp(entries[i].target); cio.unobserve(entries[i].target); }
        }
      }, { threshold: 0.4 });
      list.forEach(function (el) { cio.observe(el); });
    } else {
      list.forEach(countUp);
    }
  }
  observeCounters();

  /* ---------- 4) ضوء الماوس على الكروت (delegated + rAF) ---------- */
  if (!coarse) {
    var spotEl = null, spotX = 0, spotY = 0, spotTick = false;
    function applySpot() {
      spotTick = false;
      if (!spotEl) return;
      var r = spotEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      spotEl.style.setProperty('--mx', (((spotX - r.left) / r.width) * 100).toFixed(2) + '%');
      spotEl.style.setProperty('--my', (((spotY - r.top) / r.height) * 100).toFixed(2) + '%');
    }
    d.addEventListener('mousemove', function (ev) {
      var t = ev.target;
      var card = null;
      while (t && t !== d.body) {
        if ((t.className && typeof t.className === 'string' && t.className.indexOf('xp-card') > -1) ||
            (t.hasAttribute && t.hasAttribute('data-xp-spotlight'))) { card = t; break; }
        t = t.parentNode;
      }
      if (!card) return;
      spotEl = card; spotX = ev.clientX; spotY = ev.clientY;
      if (!spotTick) { spotTick = true; (w.requestAnimationFrame || function (f) { setTimeout(f, 16); })(applySpot); }
    }, { passive: true });
  }

  /* ---------- 5) إمالة الإطار (هولو) ---------- */
  if (!reduce && !coarse) {
    all('[data-xp-tilt]').forEach(function (stage) {
      stage.addEventListener('mousemove', function (ev) {
        var r = stage.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = (ev.clientX - r.left) / r.width - 0.5;
        var py = (ev.clientY - r.top) / r.height - 0.5;
        stage.style.transform = 'perspective(1000px) rotateX(' + (-py * 7).toFixed(2) + 'deg) rotateY(' + (px * 9).toFixed(2) + 'deg)';
      });
      stage.addEventListener('mouseleave', function () {
        stage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      });
    });
  }

  /* ---------- 6) الخلفية الحيّة (اختيارية: <div class="xp-bg" data-xp-bg="aurora">) ---------- */
  function hexToRgb(h) {
    h = (h || '').trim();
    if (h.charAt(0) === '#') h = h.slice(1);
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    var m = /^([0-9a-f]{6})$/i.exec(h);
    if (!m) return null;
    var n = parseInt(m[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function rgba(c, a) {
    if (!c) return 'rgba(255,255,255,' + a + ')';
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')';
  }
  function initBackdrop(host) {
    if (!host) return;
    var old = host.getElementsByTagName('canvas')[0];
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var canvas = d.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;

    var cs = getComputedStyle(root);
    var cA = hexToRgb(cs.getPropertyValue('--xp-accent-2')) || { r: 50, g: 224, b: 255 };
    var cB = hexToRgb(cs.getPropertyValue('--xp-accent')) || { r: 245, g: 196, b: 81 };
    var bg = hexToRgb(cs.getPropertyValue('--xp-bg')) || { r: 4, g: 7, b: 17 };
    var mode = host.getAttribute('data-xp-bg') || 'aurora';

    var ww = 0, hh = 0, dpr = 1, particles = [], raf = 0, running = false, t0 = Date.now();
    var mx = 0.5, my = 0.35, tx = 0.5, ty = 0.35;
    var mobile = false, minGap = 16, lastFrame = 0;

    function rand(a, b) { return a + Math.random() * (b - a); }
    function resize() {
      ww = w.innerWidth || root.clientWidth || 360;
      hh = w.innerHeight || root.clientHeight || 640;
      dpr = Math.min(w.devicePixelRatio || 1, 1.35);      /* مش أكتر من 1.35: موبايل أسرع */
      canvas.width = Math.max(1, Math.floor(ww * dpr));
      canvas.height = Math.max(1, Math.floor(hh * dpr));
      canvas.style.width = ww + 'px';
      canvas.style.height = hh + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mobile = ww < 768;
      minGap = mobile ? 34 : 16;                          /* 30 إطار/ث على الموبايل */
    }
    function spawn() {
      var n = mobile ? 18 : 40;
      particles = [];
      for (var i = 0; i < n; i++) {
        particles.push({
          x: rand(0, ww), y: rand(0, hh),
          vx: rand(-0.16, 0.16), vy: rand(-0.12, 0.12),
          r: rand(0.7, 2),
          gold: i % 3 === 0,
          p: rand(0, Math.PI * 2)
        });
      }
    }
    function drawAurora(time) {
      var g1 = ctx.createRadialGradient(ww * 0.18, hh * 0.08, 20, ww * 0.18, hh * 0.08, Math.max(ww, hh) * 0.55);
      g1.addColorStop(0, rgba(cA, 0.16)); g1.addColorStop(0.45, rgba(cA, 0.05)); g1.addColorStop(1, rgba(bg, 0));
      ctx.fillStyle = g1; ctx.fillRect(0, 0, ww, hh);
      var g2 = ctx.createRadialGradient(ww * 0.86, hh * 0.04, 10, ww * 0.86, hh * 0.04, Math.max(ww, hh) * 0.48);
      g2.addColorStop(0, rgba(cB, 0.13)); g2.addColorStop(0.5, rgba(cB, 0.04)); g2.addColorStop(1, rgba(bg, 0));
      ctx.fillStyle = g2; ctx.fillRect(0, 0, ww, hh);
      var beamX = ww * (0.42 + Math.sin(time * 0.00018) * 0.08);
      var beam = ctx.createLinearGradient(beamX - 90, 0, beamX + 140, hh);
      beam.addColorStop(0, rgba(cA, 0)); beam.addColorStop(0.35, rgba(cA, 0.05));
      beam.addColorStop(0.7, rgba(cB, 0.03)); beam.addColorStop(1, rgba(bg, 0));
      ctx.fillStyle = beam; ctx.fillRect(0, 0, ww, hh);
    }
    function project(x, z, horizon, vanishX) {
      var depth = 1 / (z + 0.18);
      return {
        x: vanishX + (x - vanishX) * depth * 1.55,
        y: horizon + (hh - horizon) * Math.min(1, depth * 0.92),
        a: Math.max(0.04, Math.min(0.5, depth * 0.4))
      };
    }
    function drawGrid(time) {
      var horizon = hh * 0.46;
      var vanishX = ww * (0.5 + (mx - 0.5) * 0.06);
      var drift = reduce ? 0 : (time * 0.00022) % 1;
      var rows = 14, cols = 16, i, z, p1, p2;
      ctx.save();
      ctx.beginPath(); ctx.rect(0, horizon - 2, ww, hh - horizon + 2); ctx.clip();
      for (i = 0; i <= rows; i++) {
        z = ((i + drift) / rows); z = z * z * 2.4 + 0.08;
        p1 = project(-ww * 0.35, z, horizon, vanishX);
        p2 = project(ww * 1.35, z, horizon, vanishX);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = i % 2 === 0 ? rgba(cA, p1.a * 0.8) : rgba(cB, p1.a * 0.5);
        ctx.lineWidth = i < 3 ? 1.3 : 1;
        ctx.stroke();
      }
      for (i = 0; i <= cols; i++) {
        var x = (i / cols) * ww;
        p2 = project(x, 2.5, horizon, vanishX);
        ctx.beginPath();
        ctx.moveTo(vanishX + (x - vanishX) * 0.08, horizon);
        ctx.lineTo(p2.x, Math.max(p2.y, hh + 8));
        ctx.strokeStyle = rgba(cA, 0.10 + (i % 4 === 0 ? 0.1 : 0));
        ctx.lineWidth = i % 4 === 0 ? 1.2 : 0.8;
        ctx.stroke();
      }
      var glow = ctx.createLinearGradient(0, horizon, 0, horizon + 90);
      glow.addColorStop(0, rgba(cA, 0.16)); glow.addColorStop(1, rgba(bg, 0));
      ctx.fillStyle = glow; ctx.fillRect(0, horizon, ww, 90);
      ctx.restore();
    }
    function drawParticles(time, animate) {
      var i, j, p, q, dx, dy, dist, link = 118;
      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        if (animate) {
          p.x += p.vx + Math.sin(time * 0.0007 + p.p) * 0.07;
          p.y += p.vy + Math.cos(time * 0.0006 + p.p) * 0.05;
          p.x += (mx * ww - p.x) * 0.0008;
          p.y += (my * hh - p.y) * 0.0006;
          if (p.x < -12) p.x = ww + 12; if (p.x > ww + 12) p.x = -12;
          if (p.y < -12) p.y = hh + 12; if (p.y > hh + 12) p.y = -12;
        }
      }
      if (particles.length <= 28) {
        ctx.lineWidth = 1;
        for (i = 0; i < particles.length; i++) {
          p = particles[i];
          for (j = i + 1; j < particles.length; j++) {
            q = particles[j];
            dx = p.x - q.x; dy = p.y - q.y;
            dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < link) {
              ctx.strokeStyle = rgba(cA, (1 - dist / link) * 0.16);
              ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            }
          }
        }
      }
      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        ctx.beginPath();
        ctx.fillStyle = p.gold ? rgba(cB, 0.9) : rgba(cA, 0.9);
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    function frame() {
      if (!running) return;
      var now = Date.now();
      if (now - lastFrame < minGap) { raf = w.requestAnimationFrame(frame); return; }
      lastFrame = now;
      var time = now - t0;
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
      ctx.clearRect(0, 0, ww, hh);
      ctx.fillStyle = 'rgb(' + bg.r + ',' + bg.g + ',' + bg.b + ')';
      ctx.fillRect(0, 0, ww, hh);
      drawAurora(time);
      if (mode !== 'aurora') drawGrid(time);
      drawParticles(time, !reduce);
      raf = w.requestAnimationFrame(frame);
    }
    function start() {
      if (running || reduce) return;
      if (d.hidden) return;
      /* لو الزائر نزل تحت الهيرو، الخلفية بتقف: مش معقول كانفس شغال طول الصفحة */
      if ((w.pageYOffset || root.scrollTop || 0) > (w.innerHeight || 800) * 1.5) return;
      running = true; lastFrame = 0;
      raf = w.requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) w.cancelAnimationFrame(raf);
      raf = 0;
    }
    function staticFrame() {
      ctx.clearRect(0, 0, ww, hh);
      ctx.fillStyle = 'rgb(' + bg.r + ',' + bg.g + ',' + bg.b + ')';
      ctx.fillRect(0, 0, ww, hh);
      drawAurora(0);
      if (mode !== 'aurora') drawGrid(0);
      drawParticles(0, false);
    }

    resize(); spawn();
    if (reduce) staticFrame(); else start();

    var rT = null;
    w.addEventListener('resize', function () {
      if (rT) clearTimeout(rT);
      rT = setTimeout(function () { resize(); spawn(); if (reduce) staticFrame(); }, 180);
    });
    w.addEventListener('scroll', function () {
      var y = w.pageYOffset || root.scrollTop || 0;
      if (y > (w.innerHeight || 800) * 1.5) stop(); else start();
    }, { passive: true });
    w.addEventListener('mousemove', function (ev) {
      if (typeof ev.clientX !== 'number') return;
      tx = Math.max(0, Math.min(1, ev.clientX / Math.max(1, ww)));
      ty = Math.max(0, Math.min(1, ev.clientY / Math.max(1, hh)));
    }, { passive: true });
    d.addEventListener('visibilitychange', function () { if (d.hidden) stop(); else start(); });
  }
  all('[data-xp-bg]').forEach(initBackdrop);

  /* ---------- 7) متابعة تغيّر تفضيل تقليل الحركة ---------- */
  try {
    if (w.matchMedia) {
      var mq = w.matchMedia('(prefers-reduced-motion: reduce)');
      var onMq = function () {
        reduce = !!mq.matches;
        if (reduce) setNoMotion();
      };
      if (mq.addEventListener) mq.addEventListener('change', onMq);
      else if (mq.addListener) mq.addListener(onMq);
    }
  } catch (e3) {}

  /* ---------- 8) واجهة للاستخدام من بره (محتوى جديد بعد التحميل) ---------- */
  w.XP = {
    reveal: reveal,
    revealAll: revealAll,
    countUp: countUp,
    backdrop: function () { all('[data-xp-bg]').forEach(initBackdrop); },
    refresh: function () {
      all('.xp-reveal:not(.is-in)').forEach(function (el) {
        if (io) io.observe(el); else reveal(el);
      });
    }
  };
  try { if (w.__xpFailSafe) clearTimeout(w.__xpFailSafe); } catch (e4) {}
})(window, document);
