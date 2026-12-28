/* شريط جَنَّة الموحّد: شعار + رجوع + وضع ليلي — نفس المفتاح (jq_portal_theme) في كل الصفحات */
(function () {
  "use strict";
  if (window.__jnBar) return; window.__jnBar = 1;
  /* مفتاح جديد: أي إعداد قديم محفوظ على "ليلي" ما يغلبش الفاتح. الفاتح افتراضي. */
  var KEY = "jn_appearance";
  function getTheme() { try { return localStorage.getItem(KEY) === "dark" ? "dark" : "light"; } catch (e) { return "light"; } }
  /* الوضع الليلي الحقيقي في الموقع = بالِتة theme.js: كلاس jn-theme-night + data-jqt="night".
     الزرار القديم كان بيحطّ data-jn-theme وخلاص، ومكانش بيعمل حاجة على أي صفحة دافية (data-jn-warm). */
  var LIGHTKEY = "jn_last_light";
  function jnCurPalette() {
    try { return document.documentElement.getAttribute("data-jqt") || ""; } catch (e) { return ""; }
  }
  function jnIsNight() {
    var h = document.documentElement;
    return jnCurPalette() === "night" || h.classList.contains("jn-theme-night");
  }
  function paintThemeBtn() {
    var b = document.getElementById("jnThemeBtn");
    if (!b) return;
    var night = jnIsNight();
    b.setAttribute("aria-label", night ? "الوضع النهاري" : "الوضع الليلي");
    b.setAttribute("title", night ? "الوضع النهاري" : "الوضع الليلي");
    b.innerHTML = night ? sun : moon;
  }
  /* ٢٨ ديسمبر ٢٠٢٦: الرجوع للفاتح كان مستحيل. السبب: عند الدخول لليلي بنحفظ «آخر بالِتة فاتحة»
     من jnCurPalette()، واللي بترجّع "" على أي صفحة مفيهاش data-jqt، فبتتحوّل لـ"bronze" —
     والبرونزي غامقة. فالمستخدم كان بيدخل ليلي وبعدين يروح لبرونزي ويفضل غامق.
     الحل: "light" بقت حالة معروفة بنرجّعها بإزالة كل آثار البالِتة الغامقة. */
  function jnToLight() {
    var h = document.documentElement;
    try { localStorage.removeItem("jq_theme"); } catch (e) {}
    h.removeAttribute("data-jqt");
    h.removeAttribute("data-jn-dark");
    h.setAttribute("data-jn-theme", "light");
    var cls = (" " + h.className + " ").replace(/ jn-theme-[a-z]+ /g, " ").replace(/\s+/g, " ").replace(/^ | $/g, "");
    h.className = (cls ? cls + " " : "") + "light";
    var st = h.style, i, prop;
    for (i = st.length - 1; i >= 0; i--) { prop = st[i]; if (prop.indexOf("--jn-") === 0) st.removeProperty(prop); }
    try {
      if (document.body) {
        document.body.style.removeProperty("background-color");
        document.body.style.removeProperty("color");
        document.body.classList.remove("dark");
      }
    } catch (e) {}
    try { localStorage.setItem(KEY, "light"); } catch (e) {}
  }
  function jnToNight() {
    var cur = jnCurPalette();
    try { localStorage.setItem(LIGHTKEY, cur || "light"); } catch (e) {}
    if (typeof window.jqSetTheme === "function") { window.jqSetTheme("night"); }
    else { setTheme("dark"); }
    try { localStorage.setItem(KEY, "dark"); } catch (e) {}
  }
  function toggleNight() {
    if (jnIsNight()) { jnToLight(); } else { jnToNight(); }
    paintThemeBtn();
  }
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
    + '.jn-bar #jnFontBtn{padding:0;width:44px;justify-content:center;font-family:\'Cairo\',system-ui,Tahoma,sans-serif;font-size:20px;font-weight:700;line-height:1}'
    + '@media(max-width:420px){.jn-bar #jnFontBtn{width:40px}}'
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
    + '.jn-drawer .jn-dr-search{position:sticky;top:0;z-index:2;display:block;width:100%;min-height:48px;margin:0 0 12px;padding:10px 14px;border:1px solid rgba(226,193,118,.48);border-radius:12px;background:#101f32!important;color:#f7e3b0!important;font:inherit;font-size:16px;outline-offset:3px}'
    + '.jn-drawer .jn-dr-search::placeholder{color:#b9c6d5}'
    + '.jn-drawer .jn-dr-g a[hidden],.jn-drawer .jn-dr-g[hidden]{display:none!important}'
    + '.jn-drawer .jn-dr-empty{display:none;padding:14px;text-align:center;color:#c8d6e4;border:1px dashed rgba(226,193,118,.35);border-radius:12px}'
    + '.jn-drawer .jn-dr-empty.on{display:block}'
    + 'html.jn-dr-open,html.jn-dr-open body{overflow:hidden!important;overscroll-behavior:contain}'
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
    + 'html[data-jn-theme="light"] .jn-bar .jn-brand{color:#102744}'
    + 'html[data-jn-theme="light"] .jn-bar .jn-brand svg{color:#8a6a2a}'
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
  css += '@media(max-width:520px){.jn-bar{gap:5px!important;padding:0 8px!important}.jn-bar .jn-brand{display:none!important}.jn-bar .jn-back span{display:none!important}}@media(max-width:400px){.jn-bar{gap:3px!important;padding:0 5px!important}.jn-bar .jn-home span{display:none!important}.jn-lang-sw .jn-la{padding:4px 6px!important;font-size:11px!important}}';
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
    { t: "القرآن وعلومه", items: [["/quran/", "القرآن الكريم"], ["/tafsir/", "التفسير"], ["/ulum/", "علوم القرآن"], ["/search/", "البحث الشامل"]] },
    { t: "الحديث والسيرة والعلماء", items: [["/hadith/", "الحديث النبوي"], ["/seera/", "السيرة النبوية"], ["/ulama/", "موسوعة العلماء"], ["/shuyukh/", "موسوعة الشيوخ"], ["/fatawa/", "الفتاوى والإرشادات"], ["/tadabbur/", "مقالات وخواطر"]] },
    { t: "العبادة والذكر", items: [["/prayer-times/", "مواقيت الصلاة والقبلة"], ["/adhkar/", "الأذكار"], ["/ruqya/", "الرقية الشرعية"], ["/tasbeeh/", "السبحة الإلكترونية"], ["/hifz/", "الحفظ والمراجعة"], ["/muraja3a/", "التسميع الصوتي"]] },
    { t: "المكتبة والوسائط", items: [["/maktaba/", "المكتبة الإسلامية"], ["/radio/", "إذاعة القرآن"], ["/kids/", "ركن الأطفال"], ["/sections/", "كل أقسام الموسوعة"], ["/app/", "تطبيق جنة القرآن"]] }
  ];
  function drawerHTML() {
    var h = '<div class="jn-dr-head"><span class="jn-dr-t">جنة القرءان</span>'
      + '<button class="jn-dr-x" id="jnDrawerClose" type="button" aria-label="قفل القائمة">' + close + '</button></div>'
      + '<div class="jn-dr-body">'
      + '<a class="jn-dr-home" href="/" aria-label="الرئيسية">' + home + '<span>الرئيسية</span></a>'
      + '<input class="jn-dr-search" id="jnDrawerSearch" type="search" aria-label="ابحث في أقسام جنة القرآن" placeholder="ابحث عن قسم أو خدمة…" autocomplete="off" enterkeyhint="search" />'
      + '<button class="jn-dr-fwd" id="jnDrawerFwd" type="button" aria-label="تقدم">' + arrowL + '<span>تقدم</span></button>';
    for (var gi = 0; gi < GROUPS.length; gi++) {
      h += '<div class="jn-dr-g"><div class="jn-dr-gt">' + GROUPS[gi].t + '</div>';
      for (var ii = 0; ii < GROUPS[gi].items.length; ii++) {
        h += '<a href="' + GROUPS[gi].items[ii][0] + '">' + GROUPS[gi].items[ii][1] + '</a>';
      }
      h += '</div>';
    }
    h += '<div class="jn-dr-empty" id="jnDrawerEmpty" role="status">لا توجد أقسام مطابقة لبحثك.</div>'
      + '<div class="jn-dr-lang" id="jnDrawerLang"></div></div>';
    return h;
  }
  function build() {
    if (document.getElementById("jnBar")) return;
    var bar = document.createElement("div");
    bar.className = "jn-bar"; bar.id = "jnBar"; bar.setAttribute("role", "navigation"); bar.setAttribute("aria-label", "شريط جنة القرءان");
    /* اللوجو تعريف مش لينك — الرئيسية ليها زرارها */
    bar.innerHTML = '<span class="jn-brand" aria-hidden="true">' + book + '<span>جنة القرءان</span></span>'
      + '<a class="jn-home" id="jnHomeBtn" href="/" aria-label="الرئيسية" title="الرئيسية">' + home + '<span>الرئيسية</span></a>'
      + '<button class="jn-back" id="jnBackBtn" type="button" aria-label="رجوع" title="رجوع">' + arrow + '<span>رجوع</span></button>'
      + '<button id="jnThemeBtn" type="button"></button>'
      + '<button id="jnFontBtn" type="button" aria-label="الخطوط" title="الخطوط" aria-haspopup="dialog"><span aria-hidden="true">أ</span></button>'
      + '<button class="jn-menu" id="jnMenuBtn" type="button" aria-label="القائمة" aria-expanded="false" aria-controls="jnDrawer">' + menu + '</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    var dr = document.createElement("div");
    dr.className = "jn-drawer"; dr.id = "jnDrawer"; dr.setAttribute("role", "dialog"); dr.setAttribute("aria-modal", "true");
    dr.setAttribute("aria-label", "قائمة جنة القرءان"); dr.setAttribute("aria-hidden", "true"); dr.setAttribute("inert", "");
    dr.innerHTML = drawerHTML();
    document.body.appendChild(dr);
    var searchBox = document.getElementById("jnDrawerSearch");
    var emptyBox = document.getElementById("jnDrawerEmpty");
    function filterDrawer() {
      var q = (searchBox.value || "").trim().toLocaleLowerCase("ar");
      var visible = 0;
      var groups = dr.querySelectorAll(".jn-dr-g");
      for (var gi = 0; gi < groups.length; gi++) {
        var links = groups[gi].querySelectorAll("a");
        var groupVisible = 0;
        for (var li = 0; li < links.length; li++) {
          var match = !q || links[li].textContent.toLocaleLowerCase("ar").indexOf(q) !== -1;
          links[li].hidden = !match;
          if (match) groupVisible++;
        }
        groups[gi].hidden = groupVisible === 0;
        visible += groupVisible;
      }
      emptyBox.classList.toggle("on", !!q && visible === 0);
    }
    function openDr() {
      dr.classList.add("on"); dr.setAttribute("aria-hidden", "false"); try { dr.removeAttribute("inert"); } catch (e) {}
      document.documentElement.classList.add("jn-dr-open");
      searchBox.value = ""; filterDrawer();
      var fabs = document.querySelectorAll("sami-a11y");
      for (var fi = 0; fi < fabs.length; fi++) { fabs[fi].setAttribute("data-jn-fab", fabs[fi].style.display || ""); fabs[fi].style.setProperty("display", "none", "important"); }
      document.getElementById("jnMenuBtn").setAttribute("aria-expanded", "true");
      window.requestAnimationFrame(function () { try { searchBox.focus({ preventScroll: true }); } catch (e) {} });
    }
    function closeDr() {
      dr.classList.remove("on"); dr.setAttribute("aria-hidden", "true"); try { dr.setAttribute("inert", ""); } catch (e) {}
      document.documentElement.classList.remove("jn-dr-open");
      var fabs2 = document.querySelectorAll("sami-a11y[data-jn-fab]");
      for (var fj = 0; fj < fabs2.length; fj++) { fabs2[fj].style.removeProperty("display"); fabs2[fj].removeAttribute("data-jn-fab"); }
      document.getElementById("jnMenuBtn").setAttribute("aria-expanded", "false");
      try { document.getElementById("jnMenuBtn").focus({ preventScroll: true }); } catch (e) {}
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
    searchBox.addEventListener("input", filterDrawer);
    dr.addEventListener("click", function (e) { if (e.target === dr) closeDr(); });
    dr.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var focusable = dr.querySelectorAll('a[href]:not([hidden]),button:not([disabled]),input:not([disabled])');
      if (!focusable.length) return;
      var first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dr.classList.contains("on")) closeDr(); });
    document.getElementById("jnBackBtn").addEventListener("click", function () {
      if (window.history && window.history.length > 1) window.history.back(); else location.href = "/";
    });
    document.getElementById("jnThemeBtn").addEventListener("click", toggleNight);
    /* الاختيار المحفوظ بيتقرأ أول تحميل: "dark" بس هي اللي بتتطبّق، والفاتح هو الافتراضي */
    if (getTheme() === "dark") { jnToNight(); } else { apply("light"); }
    paintThemeBtn();
    [300, 1200].forEach(function (ms) { setTimeout(paintThemeBtn, ms); });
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

/* ===== تحديث تلقائي =====
   أي نسخة جديدة من sw.js تاخد مكان القديمة → الصفحة المفتوحة تعيد تحميل نفسها مرة واحدة،
   فالزائر يستلم التحديث من غير ما يعمل حاجة. الحماية: إعادة تحميل واحدة لكل تحميل صفحة،
   ومفيش إعادة تحميل عند أول زيارة (لما ما كانش فيه controller أصلاً). */
(function () {
  if (!navigator.serviceWorker) return; /* الستَب في النشر بيخلي القيمة undefined و'in' تفضل true */
  /* تسجيل موحّد: أي صفحة بتحمّل jn-bar.js بتسجّل العامل بنفسها،
     فمش لازم الزائر يبدأ من الرئيسية عشان يشتغل عنده أوفلاين. */
  try {
    /* ٢٨ ديسمبر: register() بيعمل فحص تحديث بنفسه، ونداء r.update() بعده فورًا
       كان بيرفض بـInvalidStateError (التسجيل لسه بيتثبّت) وبيطلع خطأ غير معالج
       في الكونسول على كل صفحة داخلية. اتشال النداء الزيادة. */
    navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" })
      .catch(function () {});
  } catch (e) {}
  var sawController = !!navigator.serviceWorker.controller;
  var done = false;
  function reloadOnce() {
    if (done || window.__swReloaded) return;
    if (!sawController) { sawController = true; return; } /* أول claim بعد أول زيارة: مفيش إعادة تحميل */
    done = true; window.__swReloaded = true;
    try { location.reload(); } catch (e) {}
  }
  try {
    navigator.serviceWorker.addEventListener("controllerchange", reloadOnce);
    navigator.serviceWorker.addEventListener("message", function (e) {
      if (e && e.data && (e.data.type === "sw-activated" || e.data.type === "sw-updated")) reloadOnce();
    });
    navigator.serviceWorker.ready.then(function (reg) {
      function watch(sw) {
        if (!sw) return;
        sw.addEventListener("statechange", function () {
          if (sw.state === "installed" && navigator.serviceWorker.controller) {
            try { sw.postMessage({ type: "skip-waiting" }); } catch (e) {}
          }
        });
      }
      if (reg.waiting && navigator.serviceWorker.controller) {
        try { reg.waiting.postMessage({ type: "skip-waiting" }); } catch (e) {}
      }
      watch(reg.installing);
      reg.addEventListener("updatefound", function () { watch(reg.installing); });
      /* نفس السبب: update() ترجّع Promise، لازم نمسك رفضه ونطلبش تحديث
         غير لما يكون فيه عامل نشط. لو فشل غير كده بنسجّل تحذير بدل ما نبلعه. */
      var updating = false;
      function check() {
        if (updating || !reg.active) return;
        updating = true;
        var pr = null;
        try { pr = reg.update(); } catch (e) { updating = false; return; }
        if (!pr || typeof pr.then !== 'function') { updating = false; return; }
        pr.then(function () { updating = false; }, function (err) {
          updating = false;
          try { console.warn('sw update failed: ' + (err && err.name ? err.name : err)); } catch (x) {}
        });
      }
      setTimeout(check, 1500);
      /* الصفحة المفتوحة تسأل عن نسخة جديدة كل دقيقة، وبعد ما ترجع من الخلفية */
      try { setInterval(check, 60000); } catch (e) {}
      document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
    }).catch(function () {});
  } catch (e) {}
})();

/* المشهد الحي الموحد — مدمج داخل ملف الشريط المسموح */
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

/* ===== جَنَّة — مبدّل اللغة في الشريط الموحّد =====
   يضيف مبدّلًا واحدًا (العربية | English) بجانب زر القائمة: اللغة الحالية معلَّمة،
   والأخرى لينك يفتح مقابل الصفحة نفسها في اللغة الأخرى، وإلا الصفحة الرئيسية لتلك اللغة.
   لا يغيّر أي عنصر موجود في الشريط. */
(function () {
  'use strict';
  if (window.__jnLangBtn) return; window.__jnLangBtn = 1;

  var AR2EN = {
    '/': '/en/', '/about/': '/en/about/', '/contact/': '/en/contact/',
    '/privacy/': '/en/privacy/', '/terms/': '/en/terms/', '/copyright/': '/en/copyright/',
    '/apps/': '/en/apps/', '/charity/': '/en/charity/', '/heritage/': '/en/heritage/',
    '/kids/': '/en/kids/', '/prayer-times/': '/en/prayer-times/', '/quran/': '/en/quran/',
    '/tools/': '/en/tools/'
  };
  var EN2AR = {};
  for (var k in AR2EN) { if (AR2EN.hasOwnProperty(k)) { EN2AR[AR2EN[k]] = k; } }
  var RE_SURAH = /^\/surah\/(\d+)\.html$/;

  function here() {
    var p = location.pathname.replace(/index\.html$/, '');
    if (p.charAt(p.length - 1) !== '/') p += '/';
    return p;
  }
  function isEnPath(p) { return p === '/en/' || p.indexOf('/en/') === 0; }
  function arFor(p) {
    var m = p.match(/^\/en\/surah\/(\d+)\.html\/?$/);
    if (m) return '/surah/' + m[1] + '.html';
    if (EN2AR[p]) return EN2AR[p];
    var bare = p.replace(/^\/en/, '') || '/';
    if (EN2AR[bare]) return EN2AR[bare];
    return '/';
  }
  function enFor(p) {
    var m = p.replace(/\/$/, '').match(RE_SURAH);
    if (m) return '/en/surah/' + m[1] + '.html';
    return AR2EN[p] || '/en/';
  }

  var CSS = '.jn-lang-sw{display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:999px;'
          + 'background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.28);direction:ltr;'
          + 'font:700 13px/1 "Segoe UI",Tahoma,Arial,sans-serif;vertical-align:middle;white-space:nowrap}'
          + '.jn-lang-sw .jn-la{display:inline-block;padding:7px 12px;border-radius:999px;text-decoration:none;'
          + 'color:#FFF8E7;opacity:.78;cursor:pointer}'
          + '.jn-lang-sw .jn-la:hover{opacity:1}'
          + '.jn-lang-sw .jn-la.on{background:#E9C46F;color:#0b2035;opacity:1;cursor:default}'
          + '@media(max-width:520px){.jn-lang-sw .jn-la{padding:6px 9px;font-size:12px}}';

  function mount() {
    var bar = document.getElementById('jnBar');
    if (!bar || bar.querySelector('.jn-lang-sw')) return;
    if (!document.getElementById('jn-lang-css')) {
      var st = document.createElement('style'); st.id = 'jn-lang-css'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var p = here(), onEn = isEnPath(p);
    var wrap = document.createElement('span');
    wrap.className = 'jn-lang-sw';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language / اللغة');

    var ar = document.createElement(onEn ? 'a' : 'span');
    ar.className = 'jn-la' + (onEn ? '' : ' on');
    ar.textContent = 'العربية';
    if (onEn) { ar.href = arFor(p); } else { ar.setAttribute('aria-current', 'true'); }

    var en = document.createElement(onEn ? 'span' : 'a');
    en.className = 'jn-la' + (onEn ? ' on' : '');
    en.textContent = 'English';
    if (onEn) { en.setAttribute('aria-current', 'true'); } else { en.href = enFor(p); }

    wrap.appendChild(ar);
    wrap.appendChild(en);
    wrap.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.tagName === 'A') {
        try { localStorage.setItem('jq_lang', onEn ? 'ar' : 'en'); } catch (err) {}
      }
    });
    var menu = document.getElementById('jnMenuBtn');
    if (menu && menu.parentNode === bar) bar.insertBefore(wrap, menu); else bar.appendChild(wrap);
  }

  /* ===== نظام الخطوط: اختيار خط عربي للموقع كله (اختياري، محفوظ للزائر) ===== */
  (function () {
    var FONTS = [
      { id: '', name: 'خط الموقع الأصلي', note: '' },
      { id: 'amiri', name: 'أميري', note: 'نسخي كلاسيكي' },
      { id: 'scheherazade', name: 'شهارزاد', note: 'نسخي للمتون' },
      { id: 'lateef', name: 'لطيف', note: 'نسخي خفيف' },
      { id: 'cairo', name: 'القاهرة', note: 'حديث واضح' },
      { id: 'tajawal', name: 'تجوال', note: 'حديث رشيق' },
      { id: 'almarai', name: 'المراعي', note: 'حديث مريح' },
      { id: 'noto-kufi', name: 'نوتو كوفي', note: 'كوفي هندسي' },
      { id: 'reem-kufi', name: 'ريم كوفي', note: 'كوفي أنيق' },
      { id: 'aref-ruqaa', name: 'عارف رقعة', note: 'رقعة تحريرية' }
    ];
    var KEY = 'jn-font';
    var STYLE_ID = 'jnFontsCss';

    function loadCss() {
      if (document.getElementById(STYLE_ID)) return;
      var l = document.createElement('link');
      l.id = STYLE_ID; l.rel = 'stylesheet'; l.href = '/assets/css/fonts.css?v=20261228a';
      document.head.appendChild(l);
    }
    function saved() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
    function applyFont(id) {
      var h = document.documentElement;
      if (id) h.setAttribute('data-site-font', id); else h.removeAttribute('data-site-font');
      try { if (id) localStorage.setItem(KEY, id); else localStorage.removeItem(KEY); } catch (e) {}
      var rows = document.querySelectorAll('.jn-fontrow');
      for (var i = 0; i < rows.length; i++) {
        rows[i].setAttribute('aria-pressed', rows[i].getAttribute('data-font') === (id || '') ? 'true' : 'false');
      }
    }
    function sheet() {
      var el = document.getElementById('jnFontSheet');
      if (el) return el;
      el = document.createElement('div');
      el.className = 'jn-fontsheet'; el.id = 'jnFontSheet';
      el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', 'اختيار الخط');
      var box = document.createElement('div');
      box.className = 'jn-fontbox';
      var h3 = document.createElement('h3');
      h3.textContent = 'خط الموقع';
      box.appendChild(h3);
      for (var i = 0; i < FONTS.length; i++) {
        (function (f) {
          var row = document.createElement('button');
          row.type = 'button'; row.className = 'jn-fontrow';
          row.setAttribute('data-font', f.id);
          row.setAttribute('aria-pressed', 'false');
          var nm = document.createElement('span');
          nm.className = 'jn-fname';
          nm.textContent = 'جنة القرءان';
          if (f.id) nm.style.fontFamily = "'" + ({ amiri: 'Amiri', scheherazade: 'Scheherazade New', lateef: 'Lateef', cairo: 'Cairo', tajawal: 'Tajawal', almarai: 'Almarai', 'noto-kufi': 'Noto Kufi Arabic', 'reem-kufi': 'Reem Kufi', 'aref-ruqaa': 'Aref Ruqaa' }[f.id] || '') + "'";
          var lb = document.createElement('span');
          lb.className = 'jn-flabel';
          lb.textContent = f.name + (f.note ? ' · ' + f.note : '');
          row.appendChild(nm); row.appendChild(lb);
          row.addEventListener('click', function () {
            applyFont(f.id);
            var box2 = row.parentNode;
            box2.setAttribute('data-picked', f.id);
          });
          box.appendChild(row);
        })(FONTS[i]);
      }
      var x = document.createElement('button');
      x.type = 'button'; x.className = 'jn-fontx'; x.textContent = 'إغلاق';
      x.addEventListener('click', function () { el.classList.remove('on'); });
      box.appendChild(x);
      el.appendChild(box);
      el.addEventListener('click', function (e) { if (e.target === el) el.classList.remove('on'); });
      document.body.appendChild(el);
      return el;
    }
    function ensure() {
      loadCss();
      var btn = document.getElementById('jnFontBtn');
      if (btn && !btn.getAttribute('data-wired')) {
        btn.setAttribute('data-wired', '1');
        btn.addEventListener('click', function () {
          var el = sheet();
          var cur = document.documentElement.getAttribute('data-site-font') || '';
          var rows = el.querySelectorAll('.jn-fontrow');
          for (var i = 0; i < rows.length; i++) rows[i].setAttribute('aria-pressed', rows[i].getAttribute('data-font') === cur ? 'true' : 'false');
          el.classList.add('on');
        });
      }
    }
    var s = saved();
    if (s) { loadCss(); document.documentElement.setAttribute('data-site-font', s); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensure);
    else ensure();
    setTimeout(ensure, 700);
    setTimeout(ensure, 1800);
  })();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setTimeout(mount, 700);
  setTimeout(mount, 1800);
})();
