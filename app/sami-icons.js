/* © سامي صالح — طقم الأيقونات الموحّد (نسخة ملف واحد: CSS + JS). سطر تركيب واحد:
   <script src="/sami-icons.js" defer></script>
*/
(function(){var c="/* \u00a9 \u0633\u0627\u0645\u064a \u0635\u0627\u0644\u062d \u2014 \u0637\u0642\u0645 \u0623\u064a\u0642\u0648\u0646\u0627\u062a \u0645\u0648\u062d\u0651\u062f v1. \u0644\u0627 \u0637\u0644\u0628\u0627\u062a \u0634\u0628\u0643\u0629. */\n.si{width:24px;height:24px;flex:none;display:inline-block;vertical-align:middle;\n    stroke:currentColor;fill:none;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;\n    transition:transform .16s ease,color .16s ease,filter .16s ease}\nhtml[dir=\"rtl\"] .si-dir{transform:scaleX(-1)}\n.si-btn{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;\n    min-width:44px;min-height:44px;padding:.35rem;border:0;background:transparent;\n    color:inherit;border-radius:14px;cursor:pointer;text-decoration:none;\n    -webkit-tap-highlight-color:transparent;\n    transition:background-color .16s ease,box-shadow .16s ease,transform .16s ease}\n.si-btn:hover,.si-btn:focus-visible{background:color-mix(in srgb,currentColor 10%,transparent);box-shadow:0 2px 10px rgba(0,0,0,.10)}\n.si-btn:hover .si,.si-btn:focus-visible .si{transform:scale(1.04);filter:drop-shadow(0 1px 2px rgba(0,0,0,.18))}\nhtml[dir=\"rtl\"] .si-btn:hover .si-dir,html[dir=\"rtl\"] .si-btn:focus-visible .si-dir{transform:scaleX(-1) scale(1.04)}\n.si-btn:active{transform:scale(.97)}\n.si-btn:focus-visible{outline:2px solid currentColor;outline-offset:2px}\n.si-btn[disabled]{opacity:.4;pointer-events:none}\n/* \u0634\u0631\u064a\u0637 \u0627\u0644\u062a\u0646\u0642\u0644 \u0627\u0644\u062b\u0627\u0628\u062a \u2014 \u0646\u0641\u0633 \u0645\u0643\u0627\u0646 sami-nav */\n.si-bar{position:fixed;inset-inline-end:14px;bottom:14px;z-index:2147483000;display:flex;flex-direction:column;gap:6px;\n    padding:6px;border-radius:18px;background:color-mix(in srgb,currentColor 12%,transparent);\n    border:1px solid color-mix(in srgb,currentColor 22%,transparent);\n    box-shadow:0 8px 26px rgba(0,0,0,.16);backdrop-filter:blur(6px)}\n@media (max-width:700px){\n  .si-bar{flex-direction:row;inset-inline:12px;left:12px;right:12px;bottom:12px;justify-content:space-between;gap:2px;padding:5px}\n  body{padding-bottom:78px}\n}\n/* \u0623\u064a\u0642\u0648\u0646\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0623\u0631\u0628\u0639\u0629 */\n.si-theme .sw-gold{fill:#b3893f}.si-theme .sw-emerald{fill:#0d6b52}\n.si-theme .sw-bronze{fill:#8a5a30}.si-theme .sw-sky{fill:#1b6d8c}\n.si-theme-pop{position:fixed;z-index:2147483001;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px;\n    border-radius:16px;background:canvas;color:CanvasText;\n    border:1px solid color-mix(in srgb,CanvasText 20%,transparent);\n    box-shadow:0 12px 34px rgba(0,0,0,.2)}\n.si-theme-pop button{display:flex;align-items:center;gap:8px;min-height:44px;padding:.4rem .6rem;border-radius:12px;\n    border:1px solid color-mix(in srgb,CanvasText 16%,transparent);background:transparent;color:inherit;\n    font:inherit;font-size:15px;cursor:pointer}\n.si-theme-pop button[aria-pressed=\"true\"]{outline:2px solid currentColor;outline-offset:1px}\n.si-theme-pop i{width:18px;height:18px;border-radius:50%;display:block}\n@media (prefers-reduced-motion:reduce){\n  .si,.si-btn{transition:none!important}\n  .si-btn:hover .si,.si-btn:focus-visible .si,html[dir=\"rtl\"] .si-btn:hover .si-dir,html[dir=\"rtl\"] .si-btn:focus-visible .si-dir{transform:none}\n  html[dir=\"rtl\"] .si-dir{transform:scaleX(-1)}\n  .si-btn:active{transform:none}\n}\n@media (forced-colors:active){.si{stroke:CanvasText}.si-btn:focus-visible{outline-color:Highlight}}\n/* \u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0644\u064a \u0627\u062a\u062d\u062f\u0651\u062b\u062a \u0641\u064a \u0645\u0643\u0627\u0646\u0647\u0627 */\n.si-host{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;\n  background:transparent!important;border-color:transparent!important;box-shadow:none!important;\n  color:inherit!important;border-radius:12px}\n.si-host:hover,.si-host:focus-visible{background:color-mix(in srgb,currentColor 12%,transparent)!important}\n.si-host .si{width:22px;height:22px}\n";var s=document.getElementById('sami-icons-css');if(!s){s=document.createElement('style');s.id='sami-icons-css';s.textContent=c;(document.head||document.documentElement).appendChild(s);}})();
/* © سامي صالح — طقم الأيقونات الموحّد v1. ملف واحد لكل المواقع. لا طلبات شبكة. */
(function () {
  'use strict';
  if (window.__samiIcons) return; window.__samiIcons = 1;

  var ROOT = document.documentElement;
  var CSS = 'si', CLS = 'si-btn';
  var P = {
    back:     'M15 5l-7 7 7 7',
    forward:  'M9 5l7 7-7 7',
    up:       'M12 19.5V5.5M6 11.5l6-6 6 6',
    down:     'M12 4.5v14M6 12.5l6 6 6-6',
    share:    'M12 15.5V4M8 8l4-4 4 4M5 13.5v5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-5',
    install:  'M12 4v9.5M8 10l4 4 4-4M4.5 19.5h15',
    lang:     'M12 3.6a8.4 8.4 0 1 0 0 16.8 8.4 8.4 0 0 0 0-16.8ZM3.6 12h16.8M12 3.6c2.9 3.4 2.9 13.4 0 16.8M12 3.6c-2.9 3.4-2.9 13.4 0 16.8',
    stats:    'M2.6 12S6.2 5.8 12 5.8 21.4 12 21.4 12 17.8 18.2 12 18.2 2.6 12 2.6 12Z',
    menu:     'M4 7h16M4 12h16M4 17h16',
    search:   'M10.6 4.2a6.4 6.4 0 1 0 0 12.8 6.4 6.4 0 0 0 0-12.8ZM15.4 15.4 20.6 20.6',
    settings: 'M4 7h6M14 7h6M4 12h11M19 12h1M4 17h3M11 17h9',
    dots:     'M7.2 12h.01M12 12h.01M16.8 12h.01'
  };
  var KNOBS = { settings: [[13,7],[17,12],[8,17]] };

  function svg(name, extra) {
    if (name === 'a11y') return '<svg class="' + CSS + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="5.9" r="2.2" fill="currentColor" stroke="none"/>' +
      '<path d="M12 9.2v5.4"/><path d="M7.4 11c3 1.2 6.2 1.2 9.2 0"/>' +
      '<path d="M12 14.6 9.4 20.4"/><path d="M12 14.6 14.6 20.4"/></svg>';
    var d = P[name] || '';
    var body = '<path d="' + d + '"/>';
    if (KNOBS[name]) body += KNOBS[name].map(function (c) {
      return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="1.7" fill="currentColor" stroke="none"/>';
    }).join('');
    if (name === 'stats') body += '<circle cx="12" cy="12" r="2.9"/>';
    return '<svg class="' + CSS + (name === 'back' || name === 'forward' ? ' si-dir' : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + (extra || '') + '>' + body + '</svg>';
  }

  /* الأربع ألوان: بتتقري من theme.css نفسها (CSSOM)، وأي رقم مكتوب هنا احتياطي بس */
  var FALLBACK = { gold: ['#7d5430', '#b3893f'], emerald: ['#0b5a46', '#0d6b52'], bronze: ['#8a5a30', '#a8763f'], sky: ['#17607e', '#1b6d8c'] };
  var NAMES = { gold: 'ذهبي', emerald: 'زمردي', bronze: 'برونزي', sky: 'سماوي' };
  var ORDER = ['bronze', 'gold', 'emerald', 'sky'];
  function palettes() {
    var out = {}, k;
    try {
      for (var i = 0; i < document.styleSheets.length; i++) {
        var rules; try { rules = document.styleSheets[i].cssRules; } catch (e) { continue; }
        if (!rules) continue;
        for (var j = 0; j < rules.length; j++) {
          var r = rules[j], sel = r.selectorText || '';
          var m = sel.match(/data-jqt\s*=\s*["']?([a-z]+)/i);
          if (m && r.style && r.style.getPropertyValue('--t-accent2')) {
            out[m[1].toLowerCase()] = [r.style.getPropertyValue('--t-accent').trim(), r.style.getPropertyValue('--t-accent2').trim()];
          }
        }
      }
    } catch (e) {}
    for (k in FALLBACK) if (!out[k] || !out[k][1]) out[k] = FALLBACK[k];
    return out;
  }
  function themeIcon() {
    var pal = palettes(), seq = ORDER.filter(function (k) { return pal[k]; }).slice(0, 4);
    /* أربع شرائح داخل المربع: كل شريحة بلون ثيم حقيقي، وبتتقري من theme.css */
    var paths = [
      'M12 3h4.6A4.4 4.4 0 0 1 21 7.4V12h-9z',
      'M21 12v4.6A4.4 4.4 0 0 1 16.6 21H12v-9z',
      'M12 21H7.4A4.4 4.4 0 0 1 3 16.6V12h9z',
      'M3 12V7.4A4.4 4.4 0 0 1 7.4 3H12v9z'
    ];
    var shapes = seq.map(function (k, i) {
      return '<path d="' + paths[i] + '" fill="' + pal[k][1] + '" stroke="none"/>';
    }).join('');
    return '<svg class="' + CSS + ' si-theme" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<rect x="3" y="3" width="18" height="18" rx="5.2"/>' + shapes + '</svg>';
  }

  function store() {
    try { return JSON.parse(localStorage.getItem('sami.a11y.v2')) || {}; } catch (e) { return {}; }
  }
  function setPalette(key) {
    var s = store(); s.palette = key;
    try { localStorage.setItem('sami.a11y.v2', JSON.stringify(s)); } catch (e) {}
    ROOT.setAttribute('data-jqt', key);
  }
  function curPalette() {
    return ROOT.getAttribute('data-jqt') || store().palette || 'bronze';
  }

  function btn(name, label, cls, tag) {
    var el = document.createElement(tag || 'button');
    if (!tag) el.type = 'button';
    el.className = CLS + (cls ? ' ' + cls : '');
    el.setAttribute('aria-label', label);
    el.setAttribute('title', label);
    el.innerHTML = svg(name);
    return el;
  }
  function pop(anchor) {
    closePop();
    var el = document.createElement('div');
    el.className = 'si-theme-pop'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'ألوان الموقع');
    var pal = palettes(), cur = curPalette();
    ORDER.forEach(function (k) {
      if (!pal[k]) return;
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-pressed', String(k === cur));
      b.innerHTML = '<i style="background:' + pal[k][1] + '"></i><span>' + (NAMES[k] || k) + '</span>';
      b.addEventListener('click', function () { setPalette(k); closePop(); });
      el.appendChild(b);
    });
    document.body.appendChild(el);
    var r = anchor.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    var left = Math.min(Math.max(8, r.left - w / 2 + r.width / 2), innerWidth - w - 8);
    var top = r.top - h - 10; if (top < 8) top = Math.min(r.bottom + 10, innerHeight - h - 8);
    el.style.left = left + 'px'; el.style.top = top + 'px';
    document.addEventListener('keydown', esc, true);
    setTimeout(function () { document.addEventListener('click', closePop, true); }, 0);
    el._anchor = anchor;
  }
  function esc(e) { if (e.key === 'Escape') closePop(); }
  function closePop() {
    var p = document.querySelector('.si-theme-pop');
    if (p) p.remove();
    document.removeEventListener('click', closePop, true);
    document.removeEventListener('keydown', esc, true);
  }

  function bar() {
    var vis = function (el) { return !!el && el.getClientRects().length > 0 && getComputedStyle(el).display !== 'none'; };
    var pill = document.querySelector('.kitpill'), nav = document.querySelector('.saminav, .sami-nav, #samiNav, [data-sami-nav]');
    var host = vis(nav) ? nav : (vis(pill) ? pill : null);
    var th = btn('theme', 'ألوان الموقع', 'si-theme-btn nb-extra'); th.innerHTML = themeIcon();
    th.addEventListener('click', function (e) { e.stopPropagation(); pop(th); });
    var st = btn('settings', 'الإعدادات', 'nb-extra si-settings-btn');
    st.addEventListener('click', function (e) { e.stopPropagation(); settings(st); });
    if (host) { /* الشريط موجود: نضيف عليه الألوان والإعدادات بس */
      if (!host.querySelector('.si-theme-btn')) host.appendChild(th);
      if (!host.querySelector('.si-settings-btn')) host.appendChild(st);
      return host;
    }
    if (document.querySelector('.si-bar')) return null;
    var b = document.createElement('div');
    b.className = 'si-bar'; b.setAttribute('role', 'toolbar'); b.setAttribute('aria-label', 'أدوات الصفحة');
    var back = btn('back', 'رجوع'), fwd = btn('forward', 'تقدم'), up = btn('up', 'لأعلى'), dn = btn('down', 'لأسفل');
    back.addEventListener('click', function () { history.back(); });
    fwd.addEventListener('click', function () { history.forward(); });
    up.addEventListener('click', function () { scrollTo({ top: 0, behavior: motion() }); });
    dn.addEventListener('click', function () { scrollTo({ top: document.body.scrollHeight, behavior: motion() }); });
    [back, fwd, up, dn, th, st].forEach(function (x) { b.appendChild(x); });
    document.body.appendChild(b);
    return b;
  }
  function motion() { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }

  function settings(anchor) {
    closePop();
    var el = document.createElement('div');
    el.className = 'si-theme-pop'; el.style.gridTemplateColumns = '1fr'; el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'الإعدادات');
    var pal = palettes(), cur = curPalette();
    var row1 = document.createElement('div');
    row1.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px';
    ORDER.forEach(function (k) {
      if (!pal[k]) return;
      var b = document.createElement('button'); b.type = 'button';
      b.setAttribute('aria-pressed', String(k === cur));
      b.innerHTML = '<i style="background:' + pal[k][1] + '"></i><span>' + (NAMES[k] || k) + '</span>';
      b.addEventListener('click', function () { setPalette(k); });
      row1.appendChild(b);
    });
    el.appendChild(row1);
    var fs = document.createElement('div');
    fs.style.cssText = 'display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:15px';
    fs.innerHTML = '<span>حجم الخط</span>';
    var minus = document.createElement('button'), plus = document.createElement('button'), mid = document.createElement('button');
    minus.type = plus.type = mid.type = 'button';
    minus.textContent = 'أ−'; mid.textContent = 'عادي'; plus.textContent = 'أ+';
    [minus, mid, plus].forEach(function (b) { b.style.cssText = 'min-height:44px;min-width:52px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;cursor:pointer'; });
    var a11y = document.querySelector('sami-a11y, [data-existing-a11y]');
    function clickText(t) {
      if (!a11y) return false;
      var bs = a11y.querySelectorAll('button');
      for (var i = 0; i < bs.length; i++) if ((bs[i].textContent || '').trim() === t) { bs[i].click(); return true; }
      return false;
    }
    minus.addEventListener('click', function () { if (!clickText('−')) clickText('－'); });
    plus.addEventListener('click', function () { if (!clickText('+')) clickText('＋'); });
    mid.addEventListener('click', function () { try { localStorage.removeItem('sami.a11y.v2'); } catch (e) {} location.reload(); });
    fs.appendChild(minus); fs.appendChild(mid); fs.appendChild(plus);
    if (a11y) el.appendChild(fs);

    var langs = document.querySelectorAll('link[rel="alternate"][hreflang]');
    if (langs.length) {
      var sel = document.createElement('select');
      sel.style.cssText = 'min-height:44px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;padding:0 .5rem';
      var o0 = document.createElement('option'); o0.textContent = 'اللغة'; o0.value = ''; sel.appendChild(o0);
      for (var i = 0; i < langs.length; i++) {
        var o = document.createElement('option'); o.value = langs[i].href; o.textContent = langs[i].getAttribute('hreflang'); sel.appendChild(o);
      }
      sel.addEventListener('change', function () { if (sel.value) location.href = sel.value; });
      el.appendChild(sel);
    }
    var clr = document.createElement('button'); clr.type = 'button';
    clr.textContent = 'مسح البيانات وإعادة الضبط';
    clr.style.cssText = 'min-height:44px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;cursor:pointer';
    clr.addEventListener('click', function () {
      try { Object.keys(localStorage).filter(function (k) { return /^sami\./i.test(k); }).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
      location.reload();
    });
    el.appendChild(clr);
    document.body.appendChild(el);
    var r = anchor.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    el.style.left = Math.min(Math.max(8, r.left - w + r.width), innerWidth - w - 8) + 'px';
    var top = r.top - h - 10; if (top < 8) top = Math.max(8, innerHeight - h - 8);
    el.style.top = top + 'px';
    document.addEventListener('keydown', esc, true);
    setTimeout(function () { document.addEventListener('click', closePop, true); }, 0);
  }

  /* ترقية الأزرار الموجودة في مكانها — بالمطابقة على aria-label/title بس، مش على نص الصفحة */
  var UP = [
    [/^رجوع|^back$/i, 'back'], [/^تقدم|^forward$/i, 'forward'],
    [/لأعلى|^أعلى|صعود|^فوق|to ?top/i, 'up'], [/لأسفل|^أسفل|نزول|^تحت|to ?bottom/i, 'down'],
    [/مشاركة|شارك|share/i, 'share'], [/ثبّت|تثبيت|تحميل التطبيق|install/i, 'install'],
    [/اللغات|اللغة|language|lang/i, 'lang'], [/القائمة|فتح القائمة|^menu$/i, 'menu'],
    [/بحث|search/i, 'search'], [/الإعدادات|^settings$/i, 'settings'], [/العدادات|زوار|stats|visitors/i, 'stats'],
    [/حجم الخط والتباين|Text, contrast|accessibility|إتاحة/i, 'a11y']
  ];
  function upgrade() {
    var els = document.querySelectorAll('[aria-label],[title]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('.si-theme-pop') || el.closest('.si-bar')) continue;
      if (el.tagName !== 'BUTTON' && el.tagName !== 'A') continue;
      if (el.querySelector('svg.' + CSS)) continue;
      var lab = (el.getAttribute('aria-label') || el.getAttribute('title') || '').trim();
      if (!lab || lab.length > 40) continue;
      for (var j = 0; j < UP.length; j++) {
        if (UP[j][0].test(lab)) {
          var name = UP[j][1], iconOnly = (el.textContent || '').trim().length <= 2;
          el.classList.add('si-host');
          if (iconOnly) el.innerHTML = svg(name);
          else el.insertAdjacentHTML('afterbegin', svg(name) + ' ');
          break;
        }
      }
    }
  }

  /* زر أداة الإتاحة (أ) جوه عنصر مخصّص: بنحاول نوحّد شكله من غير ما نلمس وظيفته */
  function a11yTrigger() {
    var host = document.querySelector('sami-a11y, [data-existing-a11y]');
    if (!host) return;
    var root = host.shadowRoot || host;
    var b = root.querySelector('button[aria-controls], button[aria-expanded]');
    if (!b || b.querySelector('svg.' + CSS)) return;
    var lab = b.getAttribute('aria-label') || '';
    b.innerHTML = svg('a11y');
    var g = b.querySelector('svg');
    if (g) { /* جوه shadow DOM مفيش CSS بتاعنا — كل حاجة inline */
      g.setAttribute('width', '22'); g.setAttribute('height', '22');
      g.style.cssText = 'width:22px;height:22px;display:block;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round';
      var head = g.querySelector('circle'); if (head) head.style.fill = 'currentColor';
    }
    b.classList.add('si-host');
    b.style.background = 'transparent';
    b.style.borderColor = 'transparent';
    b.style.color = 'inherit';
    if (!b.getAttribute('title')) b.setAttribute('title', lab);
  }

  function run() {
    if (!document.body) return;
    try { upgrade(); } catch (e) {}
    try { a11yTrigger(); } catch (e) {}
    try { bar(); } catch (e) {}
    if (!ROOT.getAttribute('data-jqt') && store().palette) ROOT.setAttribute('data-jqt', store().palette);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  /* بعض المواقع بتبني شريط أدواتها بالجافاسكربت بعدنا — بنعيد المحاولة ونشيل شريطنا لو ظهر شريط الموقع */
  [300, 900, 1800, 3000].forEach(function (t) {
    setTimeout(function () {
      try { upgrade(); } catch (e) {}
      try { a11yTrigger(); } catch (e) {}
      try {
        var nav = document.querySelector('.saminav'), pill = document.querySelector('.kitpill');
        var target = nav || (vis(pill) ? pill : null);
        if (!target) return;
        var th = document.querySelector('.si-theme-btn'), st = document.querySelector('.si-settings-btn');
        if (th && !target.contains(th)) target.appendChild(th);
        if (st && !target.contains(st)) target.appendChild(st);
        var own = document.querySelector('.si-bar');
        if (own) own.remove();
      } catch (e) {}
    }, t);
  });
  window.SamiIcons = { svg: svg, themeIcon: themeIcon, palettes: palettes, mount: run, setPalette: setPalette };
})();
