/* Jannat unified theme and palette control. */
(function () {
  "use strict";
  var KEY = "jn_ds_theme";
  var OK = { royal: 1, emerald: 1, sand: 1, midnight: 1 };
  var root = document.documentElement;
  var wrap, toggle, menu, choices;
  function apply(name) {
    if (!OK[name]) name = "royal";
    root.setAttribute("data-theme", name);
    try { localStorage.setItem(KEY, name); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var bg = getComputedStyle(root).getPropertyValue("--navy").trim();
      if (bg) meta.setAttribute("content", bg);
    }
    if (choices) Array.prototype.forEach.call(choices, function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-theme-choice") === name ? "true" : "false");
    });
  }
  function placeMenu() {
    if (!toggle || !menu || menu.hidden) return;
    var r = toggle.getBoundingClientRect(), width = Math.min(276, window.innerWidth - 24);
    menu.style.width = width + "px";
    menu.style.left = Math.max(12, Math.min(window.innerWidth - width - 12, r.right - width)) + "px";
    menu.style.top = Math.max(12, Math.min(window.innerHeight - 230, r.bottom + 10)) + "px";
  }
  function close() {
    if (!toggle || !menu) return;
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }
  function open() {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    placeMenu();
  }
  function bind() {
    wrap = document.getElementById("jnPaletteWrap");
    toggle = document.getElementById("jnPaletteToggle");
    menu = document.getElementById("jnPaletteMenu");
    if (!wrap || !toggle || !menu) return;
    choices = menu.querySelectorAll("[data-theme-choice]");
    var saved = "royal";
    try { saved = localStorage.getItem(KEY) || "royal"; } catch (e) {}
    apply(saved);
    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      if (menu.hidden) open(); else close();
    });
    Array.prototype.forEach.call(choices, function (button) {
      button.addEventListener("click", function () {
        apply(button.getAttribute("data-theme-choice"));
        close();
        toggle.focus();
      });
    });
    document.addEventListener("click", function (event) {
      if (!menu.hidden && !wrap.contains(event.target) && !menu.contains(event.target)) close();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !menu.hidden) { close(); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (!menu.hidden) placeMenu(); }, { passive: true });
    window.addEventListener("scroll", function () { if (!menu.hidden) placeMenu(); }, { passive: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind, { once: true });
  else bind();
})();

/* المشهد الحي للصفحة الرئيسية — نفس المحرك المستخدم في بقية الأقسام */
/* Jannat live atmosphere — restrained navy/gold motion layer.
   Canvas only: no external libraries, no content/data changes. */
(function () {
  "use strict";
  if (window.__jnAtmosphere) return;
  window.__jnAtmosphere = true;

  function start() {
    if (!document.body || document.getElementById("jn-live-atmosphere")) return;
    var canvas = document.createElement("canvas");
    canvas.id = "jn-live-atmosphere";
    canvas.setAttribute("aria-hidden", "true");
    canvas.setAttribute("role", "presentation");
    canvas.style.cssText = "position:absolute;top:0;left:0;display:block;width:100%;height:100vh;margin:0;z-index:0;pointer-events:none;opacity:.19;mix-blend-mode:screen;";
    document.body.insertBefore(canvas, document.body.firstChild);

    var css = document.createElement("style");
    css.id = "jn-live-atmosphere-css";
    css.textContent =
      "#jn-live-atmosphere{display:block!important;contain:strict!important}" +
      "html[data-jn-theme='light'] #jn-live-atmosphere,html:not([data-jn-theme='dark']):not([data-jn-dark='1']) #jn-live-atmosphere{opacity:.075!important;mix-blend-mode:multiply!important}" +
      "@media(max-width:700px){#jn-live-atmosphere{opacity:.11!important}}" +
      "@media(prefers-reduced-motion:reduce){#jn-live-atmosphere{opacity:.045!important}}";
    document.head.appendChild(css);

    /* User-controlled scene switch; placed in the existing control rail. */
    var rail = document.querySelector(".tools") || document.querySelector(".jn-bar");
    var sceneButton = document.createElement("button");
    sceneButton.type = "button";
    sceneButton.className = "jn-scene-toggle";
    sceneButton.id = "jnSceneToggle";
    sceneButton.setAttribute("aria-pressed", "true");
    sceneButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17.5 8.5 12l3.5 3.5L20.5 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18.5" cy="7" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>المشهد الحي</span>';
    if (rail) {
      if (rail.classList.contains("tools")) {
        var themeSelect = rail.querySelector(".theme-select");
        if (themeSelect && themeSelect.nextSibling) rail.insertBefore(sceneButton, themeSelect.nextSibling);
        else rail.appendChild(sceneButton);
      } else rail.appendChild(sceneButton);
    }
    var paused = false;
    try { paused = localStorage.getItem("jn_scene_motion") === "off"; } catch (e) {}
    function paintToggle() {
      sceneButton.setAttribute("aria-pressed", paused ? "false" : "true");
      sceneButton.setAttribute("aria-label", paused ? "تشغيل المشهد الحي" : "إيقاف المشهد الحي");
      sceneButton.title = paused ? "تشغيل المشهد الحي" : "إيقاف المشهد الحي";
      canvas.style.visibility = paused ? "hidden" : "visible";
      if (paused) sleep(); else if (!reduced) wake();
    }
    sceneButton.addEventListener("click", function () {
      paused = !paused;
      try { localStorage.setItem("jn_scene_motion", paused ? "off" : "on"); } catch (e) {}
      paintToggle();
    });


    var controlStyle = document.createElement("style");
    controlStyle.id = "jn-scene-controls-css";
    controlStyle.textContent =
      ".jn-scene-toggle{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:38px;padding:0 11px;border:1px solid rgba(226,193,118,.5);border-radius:11px;background:rgba(7,24,43,.86);color:#f1d69b;font:inherit;font-size:14px;font-weight:800;cursor:pointer;touch-action:manipulation;transition:background .2s,border-color .2s,transform .2s}" +
      ".jn-scene-toggle svg{width:18px;height:18px;flex:0 0 auto}" +
      ".jn-scene-toggle[aria-pressed='false']{background:rgba(7,24,43,.5);color:#b8c5d2;border-style:dashed}" +
      ".jn-scene-toggle:focus-visible{outline:3px solid #e2c176;outline-offset:3px}" +
      ".jn-scene-toggle:active{transform:translateY(1px)}" +
      "@media(max-width:620px){.jn-scene-toggle{width:38px;min-width:38px;padding:0}.jn-scene-toggle span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}}" +
      "html[data-jn-theme='light'] .jn-scene-toggle{background:#fffaf0;color:#80601e;border-color:#c9a24e}" +
      ".jn-reveal{opacity:0;transform:translateY(16px);transition:opacity .65s ease,transform .65s cubic-bezier(.2,.7,.2,1)}" +
      ".jn-reveal.jn-visible{opacity:1;transform:none}" +
      ".jn-reveal:focus-within{opacity:1;transform:none}" +
      ".jn-reveal.jn-visible.card,.jn-reveal.jn-visible.panel,.jn-reveal.jn-visible.zk{transition:opacity .65s ease,transform .65s cubic-bezier(.2,.7,.2,1),box-shadow .25s ease,border-color .25s ease}" +
      ".card.jn-visible:hover,.panel.jn-visible:hover{box-shadow:0 18px 42px rgba(2,10,24,.2)!important;border-color:rgba(201,162,78,.62)!important}" +
      "@media(prefers-reduced-motion:reduce){.jn-reveal{opacity:1;transform:none;transition:none}.jn-scene-toggle{transition:none}}";
    document.head.appendChild(controlStyle);

    /* Progressive reveal: content remains visible if the observer is unavailable. */
    if ("IntersectionObserver" in window && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      var revealTargets = document.querySelectorAll(".jn-card,.jnd-hero,.jnd-card,.jn-clock,.stats .it,.panel,.zk,.card:not(.tile),.sgrid > a,.grid > a,.links > a,.toc > a,.qib,.u");
      /* شبكة أمان: المحتوى مايفضلش مخفي لو الأنيميشن أو الـobserver وقع أو اتأخر. */
      var jnShowAll = function () {
        var hidden = document.querySelectorAll(".jn-reveal:not(.jn-visible)");
        Array.prototype.forEach.call(hidden, function (node) {
          node.classList.add("jn-visible");
        });
      };
      var observer = null;
      try {
        observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("jn-visible");
            observer.unobserve(entry.target);
          });
        }, { threshold: .08, rootMargin: "0px 0px -28px 0px" });
      } catch (e) {
        observer = null;
      }
      if (observer) {
        Array.prototype.forEach.call(revealTargets, function (node, index) {
          node.classList.add("jn-reveal");
          node.style.transitionDelay = (Math.min(index % 6, 5) * 45) + "ms";
          observer.observe(node);
        });
        window.setTimeout(jnShowAll, 1500);
        window.addEventListener("load", function () { window.setTimeout(jnShowAll, 700); });
        window.addEventListener("pageshow", function () { window.setTimeout(jnShowAll, 300); });
        document.addEventListener("visibilitychange", function () {
          if (!document.hidden) window.setTimeout(jnShowAll, 1200);
        });
      }
    }

    var ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx) { canvas.remove(); return; }
    var w = 0, h = 0, dpr = 1, raf = 0, last = 0, tick = 0;
    var pointer = { x: -1000, y: -1000, active: false };
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var small = window.matchMedia && window.matchMedia("(max-width: 700px)").matches;
    var count = small ? 24 : 52, particles = [];

    function resize() {
      w = Math.max(1, window.innerWidth);
      h = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.15 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          z: .25 + Math.random() * .75,
          r: .45 + Math.random() * 1.15,
          phase: Math.random() * Math.PI * 2,
          speed: .08 + Math.random() * .22
        });
      }
    }

    function line(x1, y1, x2, y2, alpha, width) {
      ctx.strokeStyle = "rgba(218,183,111," + alpha + ")";
      ctx.lineWidth = width || .7;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }

    function draw(now) {
      if (document.hidden) { raf = 0; return; }
      if (now - last < (reduced ? 1000 : 32)) { raf = requestAnimationFrame(draw); return; }
      var dt = Math.min(40, now - (last || now)); last = now; tick += dt * .00022;
      ctx.clearRect(0, 0, w, h);

      /* Architectural perspective grid, kept deliberately faint. */
      var horizon = h * .53, vanX = w * .5 + (pointer.active ? (pointer.x - w * .5) * .025 : 0);
      var bottom = h * 1.16;
      for (var i = -9; i <= 9; i++) {
        var bx = vanX + i * w * .105;
        line(vanX, horizon, bx, bottom, .12, .65);
      }
      for (var j = 1; j <= 9; j++) {
        var t = j / 9, yy = horizon + (bottom - horizon) * t * t;
        line(0, yy, w, yy, .08 + t * .035, .55);
      }

      /* Soft orbital arcs framing the page, with no rainbow hues. */
      ctx.save();
      ctx.translate(w * .5, h * .32);
      ctx.strokeStyle = "rgba(218,183,111,.13)";
      ctx.lineWidth = .8;
      for (var a = 0; a < 3; a++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, w * (.24 + a * .075), h * (.12 + a * .035), 0, Math.PI * 1.04, Math.PI * 1.96);
        ctx.stroke();
      }
      ctx.restore();

      for (var p = 0; p < particles.length; p++) {
        var q = particles[p];
        if (!reduced) {
          q.y -= q.speed * dt * .018 * q.z;
          q.x += Math.sin(tick * 2 + q.phase) * .12 * q.z;
          if (q.y < -8) { q.y = h + 8; q.x = Math.random() * w; }
        }
        var dx = pointer.x - q.x, dy = pointer.y - q.y, dist = Math.sqrt(dx * dx + dy * dy);
        var near = pointer.active && dist < 145;
        var alpha = .18 + (Math.sin(tick * 4 + q.phase) + 1) * .13;
        ctx.fillStyle = "rgba(239,211,151," + (near ? alpha + .22 : alpha) + ")";
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (near ? 1.35 : 1), 0, Math.PI * 2); ctx.fill();
        if (near) line(q.x, q.y, pointer.x, pointer.y, .11 * (1 - dist / 145), .55);
      }
      raf = requestAnimationFrame(draw);
    }

    function wake() { if (!raf && !document.hidden) { last = 0; raf = requestAnimationFrame(draw); } }
    function sleep() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
    }, { passive: true });
    window.addEventListener("pointerleave", function () { pointer.active = false; }, { passive: true });
    document.addEventListener("visibilitychange", function () { if (document.hidden) sleep(); else wake(); });
    resize();
    if (!reduced) wake();
    else { draw(window.performance && performance.now ? performance.now() : 0); if (raf) cancelAnimationFrame(raf); raf = 0; }
    paintToggle();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
