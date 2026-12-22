/* شريط جَنَّة الموحّد: شعار + رجوع + وضع ليلي — نفس المفتاح (jq_portal_theme) في كل الصفحات */
(function () {
  "use strict";
  if (window.__jnBar) return; window.__jnBar = 1;
  var KEY = "jq_portal_theme";
  function getTheme() { try { return localStorage.getItem(KEY) === "light" ? "light" : "dark"; } catch (e) { return "dark"; } }
  function setTheme(t) { try { localStorage.setItem(KEY, t); } catch (e) {} apply(t); }
  function apply(t) {
    var h = document.documentElement;
    if (h.hasAttribute("data-jn-warm")) {   /* الرئيسية: بالِتة دافية متعمدة — الثيم ميتفعّلش */
      h.removeAttribute("data-jn-dark"); h.removeAttribute("data-jn-theme"); return;
    }
    h.setAttribute("data-jn-theme", t);
    if (t === "dark") h.setAttribute("data-jn-dark", "1"); else h.removeAttribute("data-jn-dark");
    if (t === "light") h.classList.add("light"); else h.classList.remove("light");
    var b = document.getElementById("jnThemeBtn");
    if (b) { b.setAttribute("aria-label", t === "light" ? "الوضع الليلي" : "الوضع النهاري"); b.innerHTML = t === "light" ? moon : sun; }
  }
  var moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M19.1 4.9l-1.9 1.9M6.8 17.2l-1.9 1.9"/></svg>';
  var css = ''
    + '.jn-bar{position:fixed;top:0;right:0;left:0;z-index:2147483001;height:56px;display:flex;align-items:center;gap:10px;'
    + 'padding:0 12px;box-sizing:border-box;background:linear-gradient(180deg,#061225,#0a1c33);'
    + 'border-bottom:1.5px solid rgba(226,193,118,.55);box-shadow:0 6px 18px rgba(0,0,0,.45);'
    + "font-family:'CairoJQ','Cairo',system-ui,'Segoe UI',Tahoma,sans-serif;direction:rtl}"
    + '.jn-bar a,.jn-bar button{flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:0 12px;border-radius:12px;'
    + 'border:1.5px solid rgba(226,193,118,.45);background:rgba(255,255,255,.06);color:#f7e3b0;text-decoration:none;'
    + 'font:inherit;font-size:16px;font-weight:800;cursor:pointer;line-height:1;touch-action:manipulation}'
    + '.jn-bar a:active,.jn-bar button:active{transform:translateY(1px)}'
    + '.jn-bar .jn-brand{flex:1 1 auto;min-width:0;overflow:hidden;justify-content:flex-start;border:0;background:none;color:#fff;font-size:19px;padding:0 4px;white-space:nowrap}'
    + '.jn-bar .jn-brand span{overflow:hidden;text-overflow:ellipsis}'
    + '.jn-bar .jn-brand svg{width:26px;height:26px;color:#e2c176}'
    + '.jn-bar .jn-ico{width:19px;height:19px;display:block}'
    + '.jn-bar #jnThemeBtn{padding:0;width:44px;justify-content:center}'
    + '@media(max-width:420px){.jn-bar #jnThemeBtn{width:40px}}'
    + '.jn-bar .jn-back span{font-size:15px}'
    + 'body{padding-top:56px!important}'
    + 'body>header,body>div>header,header.sticky{top:56px!important}'
    + 'body>header[data-jn-off],body>div>header[data-jn-off]{display:none!important}'
    + '@media(max-width:520px){.jn-bar .jn-brand span{display:none}.jn-bar{padding:0 8px;gap:7px}.jn-bar .jn-home,.jn-bar .jn-back{padding:0 9px;font-size:15px}}'
    + '.jn-drawer{position:fixed;top:0;right:0;left:0;bottom:0;z-index:10000;display:none;background:#0a1626!important;direction:rtl}'
    + '.jn-drawer.on{display:block}'
    + '.jn-drawer .jn-dr-head{display:flex;align-items:center;justify-content:space-between;padding:9px 12px;background:linear-gradient(180deg,#061225,#0a1c33)!important;border-bottom:1.5px solid rgba(226,193,118,.55)}'
    + '.jn-drawer .jn-dr-t{color:#f7e3b0!important;font-weight:800;font-size:19px}'
    + '.jn-drawer .jn-dr-x{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;border:1.5px solid rgba(226,193,118,.45);background:rgba(255,255,255,.06)!important;color:#f7e3b0!important;cursor:pointer}'
    + '.jn-drawer .jn-dr-body{box-sizing:border-box;max-height:calc(100vh - 64px);max-height:calc(100dvh - 64px);overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 34px}'
    + 'html.jn-dr-open sami-a11y{display:none!important}'
    + '.jn-drawer .jn-dr-home,.jn-drawer .jn-dr-fwd{display:flex;align-items:center;gap:9px;width:100%;box-sizing:border-box;min-height:48px;padding:0 13px;margin:0 0 10px;border-radius:12px;border:1.5px solid rgba(226,193,118,.5);background:rgba(255,255,255,.07)!important;color:#f7e3b0!important;font:inherit;font-size:18px;font-weight:800;text-decoration:none;cursor:pointer}'
    + '.jn-drawer .jn-dr-g{margin:15px 0 0}'
    + '.jn-drawer .jn-dr-gt{color:#c9a24e!important;font-size:15px;font-weight:800;margin:0 2px 7px}'
    + '.jn-drawer .jn-dr-g a{display:block;padding:11px 12px;margin:6px 0;border-radius:10px;background:rgba(255,255,255,.05)!important;border:1px solid rgba(226,193,118,.22);color:#e8f0f8!important;text-decoration:none;font-size:17px;font-weight:600}'
    + '.jn-drawer .jn-dr-lang{margin:18px 0 0;display:flex;justify-content:center}'
    + '.jn-drawer svg{width:20px;height:20px;flex:0 0 auto;display:block}'
    + '.jn-drawer .jn-dr-x svg{width:22px;height:22px}'
    + '.jn-drawer .jn-dr-home svg,.jn-drawer .jn-dr-fwd svg{width:22px;height:22px}'
    + '@media(max-width:420px){body>header,body>div>header,header.sticky{top:52px!important}}'
    + '@media(max-width:420px){.jn-bar{height:52px;padding:0 8px}body{padding-top:52px!important}.jn-bar .jn-brand{font-size:17px}.jn-bar a,.jn-bar button{min-height:38px;padding:0 9px;font-size:15px}}'
    + 'html[data-jn-theme="light"] .jn-bar{background:linear-gradient(180deg,#fffdf7,#f7edd6);border-bottom-color:#c9a24e}'
    + 'html[data-jn-theme="light"] .jn-bar .jn-brand{color:#12241f}'
    + 'html[data-jn-theme="light"] .jn-bar a,html[data-jn-theme="light"] .jn-bar button{background:#fffdf7;color:#8a6420;border-color:#c9a24e}'
    + 'html[data-jn-theme="light"] .jn-bar a,html[data-jn-theme="light"] .jn-bar a span,html[data-jn-theme="light"] .jn-bar a b,html[data-jn-theme="light"] .jn-bar button,html[data-jn-theme="light"] .jn-bar button span{color:#7a5a1c!important}'
    + 'html[data-jn-theme="light"] .jn-bar a:hover,html[data-jn-theme="light"] .jn-bar a:hover span{color:#5f4514!important}';
var darkCss=''
 + 'html[data-jn-theme="dark"]{--bg:#0b1524;--card:#111f33;--ink:#e8f0f8;--muted:#9fb3c8;--line:#22344a;--chip:#16263c;--brand:#7fd3e3;--sky:#0b1524;--sky2:#0e1c30;--gold:#ffd777}'
 + 'html[data-jn-theme="dark"] body{background:#0b1524!important;color:#e8f0f8!important}'
 + 'html[data-jn-theme="dark"] .card,html[data-jn-theme="dark"] section.card,html[data-jn-theme="dark"] main .card,html[data-jn-theme="dark"] .t,html[data-jn-theme="dark"] details,html[data-jn-theme="dark"] .zk,html[data-jn-theme="dark"] .box,html[data-jn-theme="dark"] .panel{background:#111f33!important;border-color:#22344a!important;color:#e8f0f8!important}'
 + 'html[data-jn-theme="dark"] h1,html[data-jn-theme="dark"] h2,html[data-jn-theme="dark"] h3,html[data-jn-theme="dark"] .a,html[data-jn-theme="dark"] .ay,html[data-jn-theme="dark"] p,html[data-jn-theme="dark"] li,html[data-jn-theme="dark"] summary{color:#e8f0f8!important}'
 + 'html[data-jn-theme="dark"] a{color:#8fd0e8!important}'
 + 'html[data-jn-theme="dark"] .meta,html[data-jn-theme="dark"] .src,html[data-jn-theme="dark"] small{color:#9fb3c8!important}'
 + 'html[data-jn-theme="dark"] input,html[data-jn-theme="dark"] select,html[data-jn-theme="dark"] textarea{background:#16263c!important;color:#e8f0f8!important;border-color:#2a4058!important}'
 + 'html[data-jn-theme="dark"] nav a{color:#8fd0e8!important}'
 + 'html[data-jn-theme="dark"] .toc a,html[data-jn-theme="dark"] .links a{background:#16202C!important;border-color:#26333F!important;color:#E4C778!important}'
 + 'html[data-jn-theme="dark"] .toc a small{color:#9FB0C0!important}'
 + 'html[data-jn-theme="dark"] .drawer,html[data-jn-theme="dark"] .tabs,html[data-jn-theme="dark"] .navband,html[data-jn-theme="dark"] .cats,html[data-jn-theme="dark"] .logo-panel,html[data-jn-theme="dark"] .search,html[data-jn-theme="dark"] .sheet{background:#111f33!important;border-color:#22344a!important;color:#e8f0f8!important}'
 + 'html[data-jn-theme="dark"] .tabs a{color:#9fb3c8!important}'
 + 'html[data-jn-theme="dark"] .tabs a.on{color:#ffd777!important}'
 + 'html[data-jn-theme="dark"] .ft,html[data-jn-theme="dark"] #drawer,html[data-jn-theme="dark"] .snf_in,html[data-jn-theme="dark"] .lib a,html[data-jn-theme="dark"] .kids a,html[data-jn-theme="dark"] q{background:#111f33!important;color:#e8f0f8!important;border-color:#22344a!important}'
 + 'html[data-jn-theme="dark"] .ft p,html[data-jn-theme="dark"] .ft .q,html[data-jn-theme="dark"] .ft .a,html[data-jn-theme="dark"] #drawer a{color:#e8f0f8!important}'
 + 'html[data-jn-theme="dark"] .nav a.on,html[data-jn-theme="dark"] nav a.on,html[data-jn-theme="dark"] .on{color:#ffd777!important;background:#1b2c46!important}'
 + 'html[data-jn-theme="dark"] .jnav-home{color:#1B1408!important;background:#C9A227!important;border-color:#C9A227!important}'
 + 'html[data-jn-theme="dark"] button,html[data-jn-theme="dark"] .b{background:#16263c!important;color:#e8f0f8!important;border-color:#2a4058!important}'
 + 'html[data-jn-theme="dark"] nav a{background:#16263c!important;border-color:#2a4058!important}'
 + 'html[data-jn-theme="dark"] a, html[data-jn-theme="dark"] a.a, html[data-jn-theme="dark"] a.back, html[data-jn-theme="dark"] a.golink, html[data-jn-theme="dark"] a.jn-brand, html[data-jn-theme="dark"] a.nm, html[data-jn-theme="dark"] a.s, html[data-jn-theme="dark"] a.site, html[data-jn-theme="dark"] a.tl, html[data-jn-theme="dark"] b, html[data-jn-theme="dark"] button, html[data-jn-theme="dark"] button.chip, html[data-jn-theme="dark"] button.ghost, html[data-jn-theme="dark"] button.on, html[data-jn-theme="dark"] button.rb, html[data-jn-theme="dark"] div, html[data-jn-theme="dark"] div.aya, html[data-jn-theme="dark"] div.ayah, html[data-jn-theme="dark"] div.bar, html[data-jn-theme="dark"] div.bk, html[data-jn-theme="dark"] div.day, html[data-jn-theme="dark"] div.disc, html[data-jn-theme="dark"] div.empty, html[data-jn-theme="dark"] div.ex, html[data-jn-theme="dark"] div.lang, html[data-jn-theme="dark"] div.lhead, html[data-jn-theme="dark"] div.li, html[data-jn-theme="dark"] div.logo-panel, html[data-jn-theme="dark"] div.navband, html[data-jn-theme="dark"] div.note, html[data-jn-theme="dark"] div.opts, html[data-jn-theme="dark"] div.pick, html[data-jn-theme="dark"] div.q, html[data-jn-theme="dark"] div.qhead, html[data-jn-theme="dark"] div.ref, html[data-jn-theme="dark"] div.sc, html[data-jn-theme="dark"] div.src, html[data-jn-theme="dark"] div.tad, html[data-jn-theme="dark"] div.taf, html[data-jn-theme="dark"] div.tj-ayah, html[data-jn-theme="dark"] div.tj-note, html[data-jn-theme="dark"] div.toc, html[data-jn-theme="dark"] footer, html[data-jn-theme="dark"] label, html[data-jn-theme="dark"] label.o, html[data-jn-theme="dark"] li.du, html[data-jn-theme="dark"] li.nm, html[data-jn-theme="dark"] main.kw, html[data-jn-theme="dark"] p, html[data-jn-theme="dark"] p.ex, html[data-jn-theme="dark"] p.meta, html[data-jn-theme="dark"] small, html[data-jn-theme="dark"] span, html[data-jn-theme="dark"] span.m, html[data-jn-theme="dark"] span.mt, html[data-jn-theme="dark"] span.names, html[data-jn-theme="dark"] span.tr, html[data-jn-theme="dark"] table, html[data-jn-theme="dark"] tbody {background:#16202C!important;border-color:#22344A!important;color:#E8F0F8!important}';
  var st2 = document.createElement("style"); st2.id="jn-theme-css"; st2.textContent=darkCss; document.head.appendChild(st2);
  var st = document.createElement("style"); st.id = "jn-bar-css"; st.textContent = css; document.head.appendChild(st);
  var book = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10.5 5 8.4 4.4 5.5 4.5v13c2.9-.1 5 .5 6.5 2 1.5-1.5 3.6-2.1 6.5-2v-13c-2.9-.1-5 .5-6.5 2z"/><path d="M12 6.5v13"/></svg>';
  var home = '<svg class="jn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/></svg>';
  var arrowL = '<svg class="jn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
  var arrow = '<svg class="jn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  var menu = '<svg class="jn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var close = '<svg class="jn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  /* مجموعات الدرج: الرئيسية فوق، وبعدها ٣ مجموعات، وزرار اللغة في الآخر */
  var GROUPS = [
    { t: "القرآن والذكر", items: [["quran.html", "القرآن الكريم"], ["tafsir.html", "التفسير"], ["adhkar.html", "الأذكار"], ["hadith.html", "الحديث"]] },
    { t: "المواقيت والعبادة", items: [["prayer.html", "مواقيت الصلاة"], ["tasbeeh.html", "السبحة"], ["ruqya.html", "الرقية"], ["radio.html", "الإذاعة"]] },
    { t: "المكتبة والتطبيقات", items: [["lib.html", "المكتبة"], ["kids.html", "الأطفال"], ["apps.html", "التطبيقات"]] }
  ];
  function drawerHTML() {
    var h = '<div class="jn-dr-head"><span class="jn-dr-t">جنة القرءان</span>'
      + '<button class="jn-dr-x" id="jnDrawerClose" type="button" aria-label="قفل القائمة">' + close + '</button></div>'
      + '<div class="jn-dr-body">'
      + '<a class="jn-dr-home" href="/">' + home + '<span>الرئيسية</span></a>'
      + '<button class="jn-dr-fwd" id="jnDrawerFwd" type="button">' + arrowL + '<span>تقدم</span></button>';
    for (var gi = 0; gi < GROUPS.length; gi++) {
      h += '<div class="jn-dr-g"><div class="jn-dr-gt">' + GROUPS[gi].t + '</div>';
      for (var ii = 0; ii < GROUPS[gi].items.length; ii++) {
        h += '<a href="/' + GROUPS[gi].items[ii][0] + '">' + GROUPS[gi].items[ii][1] + '</a>';
      }
      h += '</div>';
    }
    h += '<div class="jn-dr-lang" id="jnDrawerLang"></div></div>';
    return h;
  }
  function build() {
    if (document.getElementById("jnBar")) return;
    var bar = document.createElement("div");
    bar.className = "jn-bar"; bar.id = "jnBar"; bar.setAttribute("role", "navigation"); bar.setAttribute("aria-label", "شريط جنة القرءان");
    /* اللوجو تعريف مش لينك — الرئيسية ليها زرارها */
    bar.innerHTML = '<span class="jn-brand" aria-hidden="true">' + book + '<span>جنة القرءان</span></span>'
      + '<a class="jn-home" id="jnHomeBtn" href="/">' + home + '<span>الرئيسية</span></a>'
      + '<button class="jn-back" id="jnBackBtn" type="button">' + arrow + '<span>رجوع</span></button>'
      + '<button id="jnThemeBtn" type="button"></button>'
      + '<button class="jn-menu" id="jnMenuBtn" type="button" aria-label="القائمة" aria-expanded="false" aria-controls="jnDrawer">' + menu + '</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    var dr = document.createElement("div");
    dr.className = "jn-drawer"; dr.id = "jnDrawer"; dr.setAttribute("role", "dialog"); dr.setAttribute("aria-modal", "true");
    dr.setAttribute("aria-label", "قائمة جنة القرءان"); dr.setAttribute("aria-hidden", "true");
    dr.innerHTML = drawerHTML();
    document.body.appendChild(dr);
    function openDr() {
      dr.classList.add("on"); dr.setAttribute("aria-hidden", "false");
      document.documentElement.classList.add("jn-dr-open");
      var fabs = document.querySelectorAll("sami-a11y");
      for (var fi = 0; fi < fabs.length; fi++) { fabs[fi].setAttribute("data-jn-fab", fabs[fi].style.display || ""); fabs[fi].style.setProperty("display", "none", "important"); }
      document.getElementById("jnMenuBtn").setAttribute("aria-expanded", "true");
    }
    function closeDr() {
      dr.classList.remove("on"); dr.setAttribute("aria-hidden", "true");
      document.documentElement.classList.remove("jn-dr-open");
      var fabs2 = document.querySelectorAll("sami-a11y[data-jn-fab]");
      for (var fj = 0; fj < fabs2.length; fj++) { fabs2[fj].style.removeProperty("display"); fabs2[fj].removeAttribute("data-jn-fab"); }
      document.getElementById("jnMenuBtn").setAttribute("aria-expanded", "false");
    }
    /* شريط واحد: الهيدر القديم بيتشال — بس لو مبقى فيه روابط تنقّل (التنقّل بقى في الدرج) */
    try {
      var oldHd = document.querySelectorAll("body>header, body>div>header");
      for (var oi = 0; oi < oldHd.length; oi++) {
        var hd = oldHd[oi];
        if (!hd) continue;
        /* زرار اللغة بينتقل للدرج (مش للشريط) */
        var langs = hd.querySelectorAll("#lb, .sami-headbar-lang");
        var slot = document.getElementById("jnDrawerLang");
        for (var li = 0; li < langs.length; li++) {
          if (slot.querySelector("#lb, .sami-headbar-lang")) break;
          try { slot.appendChild(langs[li]); } catch (e) {}
        }
        hd.setAttribute("data-jn-off", "1");
        hd.style.setProperty("display", "none", "important");
      }
      var jnav = document.querySelector(".jnav-bar");
      if (jnav) jnav.style.display = "none";
    } catch (e) {}
    document.getElementById("jnMenuBtn").addEventListener("click", function () { if (dr.classList.contains("on")) closeDr(); else openDr(); });
    document.getElementById("jnDrawerClose").addEventListener("click", closeDr);
    document.getElementById("jnDrawerFwd").addEventListener("click", function () { if (window.history && window.history.length > 1) window.history.forward(); else location.href = "/"; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDr(); });
    document.getElementById("jnBackBtn").addEventListener("click", function () {
      if (window.history && window.history.length > 1) window.history.back(); else location.href = "/";
    });
    document.getElementById("jnThemeBtn").addEventListener("click", function () {
      setTheme(getTheme() === "light" ? "dark" : "light");
    });
    apply(getTheme());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
  apply(getTheme());
})();

/* توحيد بالِت جَنَّة: إعادة تعريف متغيّرات الصفحات القديمة (كحلي/أزرق/أخضر) على الكحلي/الذهبي/الفاتح */
(function () {
  function put() {
    if (document.getElementById("jn-pal-vars")) return;
    var s = document.createElement("style");
    s.id = "jn-pal-vars";
    s.textContent = 'html[data-jn-theme="dark"],html[data-jn-dark="1"]{'
      + '--navy:#16202C!important;--navy-d:#111F33!important;--blue:#C9A24E!important;'
      + '--t-accent:#C9A24E!important;--t-accent2:#E4C778!important;--t-h1:#E8F0F8!important;--t-h2:#E8F0F8!important;'
      + '--brand:#C9A24E!important;--jq-green:#C9A24E!important;--jq-green-d:#8A6A2A!important;'
      + '--t-ink:#E8F0F8!important;--t-bg1:#0B1524!important;--t-bg2:#111F33!important;--t-card:#16202C!important;'
      + '--t-line:#26333F!important;--t-muted:#9FB0C4!important}'
      + 'html[data-jn-theme="dark"] .bar,html[data-jn-dark="1"] .bar,html[data-jn-theme="dark"] .phead,html[data-jn-dark="1"] .phead,html[data-jn-theme="dark"] .drawer-h,html[data-jn-dark="1"] .drawer-h{background:#16202C!important;color:#E8F0F8!important}';
    (document.head || document.documentElement).appendChild(s);
  }
  put();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", put); else put();
})();
