/* SITE-WIDE DISABLE: remove the floating widget; keep legacy hooks hidden for page scripts. */
(function(){
  var style=document.createElement('style');
  style.textContent='sami-a11y,#sami-a11y,[data-sami-a11y],#btnFont,.aa{display:none!important;visibility:hidden!important}';
  (document.head||document.documentElement).appendChild(style);
  function removeWidget(){var nodes=document.querySelectorAll('sami-a11y,#sami-a11y,[data-sami-a11y]');for(var i=0;i<nodes.length;i++){var n=nodes[i];if(n&&n.parentNode)n.parentNode.removeChild(n);}}
  removeWidget();
  if(window.MutationObserver&&document.documentElement){var o=new MutationObserver(removeWidget);o.observe(document.documentElement,{childList:true,subtree:true});}
})();
/* حارس: وقّف أي عمل دوري لما التاب يبقى مخفي — ٢٢ ديسمبر */
(function(){try{document.addEventListener('visibilitychange',function(){document.documentElement.setAttribute('data-sami-hidden',document.hidden?'1':'0');});}catch(e){}})();
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* © سامي صالح. Shared accessibility control, v2.2. No network requests. */
(function () {
  'use strict';
  /* The homepage uses its own compact header controls; do not mount the legacy floating widget there. */
  if (location.pathname === '/' || location.pathname === '/index.html') return;

  var script = document.currentScript;
  var boot = function boot() {
    if (document.querySelector('sami-a11y') || document.querySelector('[data-existing-a11y]')) return;
    var key = 'sami.a11y.v2';
    var legacyKey = 'sami.a11y.v1';
    var sizes = [0.9, 1, 1.15, 1.3, 1.5, 1.75, 2];
    var english = !/^ar(?:-|$)/i.test(document.documentElement.lang || 'ar');
    var msg = english ? ['Text, contrast and colours', 'Smaller text', 'Larger text', 'High contrast', 'Reset', 'Close', 'Site colour', 'Dark mode', 'Light mode'] : ['حجم الخط والتباين والألوان', 'تصغير الخط', 'تكبير الخط', 'تباين عالٍ', 'استعادة الإعدادات الأصلية', 'إغلاق', 'لون الموقع', 'الوضع الليلي', 'الوضع النهاري'];
    var PALETTES = [['bronze','برونزي'],['gold','ذهبي'],['emerald','زمردي'],['sky','سماوي'],['sand','رملي'],['olive','زيتوني'],['rose','وردي'],['amber','كهرماني'],['turquoise','فيروزي'],['navy','كحلي'],['violet','بنفسجي'],['charcoal','فحمي'],['night','أسود']];
    var SWATCH = {bronze:['#f6f0e4','#8a5a30'],gold:['#f7f2e6','#7d5430'],emerald:['#f2f6f2','#0b5a46'],sky:['#e9f4fb','#17607e'],sand:['#f7f0e2','#8b6b34'],olive:['#f5f6ec','#5f6b2a'],rose:['#fdf1f3','#9d3b52'],amber:['#fdf6e8','#a8681a'],turquoise:['#eefaf8','#0f6f6a'],navy:['#101a2b','#3a6ea5'],violet:['#f4f1fb','#5b3f9e'],charcoal:['#1b1d20','#6b7a86'],night:['#0f1620','#2f6f8f']};
    var PDEF = 'bronze';
    var root = document.documentElement;
    var index = 1,
      contrast = false,
      palette = null,
      appearance = null;
    var get = function get(k) {
      try {
        return localStorage.getItem(k);
      } catch (_) {
        return null;
      }
    };
    var store = function store(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (_) {}
    };
    var unpack = function unpack(v) {
      try {
        return JSON.parse(v);
      } catch (_) {
        return v;
      }
    };
    var obj = function obj(v) {
      return v && _typeof(v) === 'object' && !Array.isArray(v) ? v : {};
    };
    var cleanPalette = function cleanPalette(v) {
      return PALETTES.some(function (_ref) {
        var _ref2 = _slicedToArray(_ref, 1),
          k = _ref2[0];
        return k === v;
      }) ? v : null;
    };
    var mode = function mode(v) {
      if (v === 'dark' || v === 'd') return 'dark';
      if (v === 'light' || v === 'l') return 'light';
      return null;
    };
    function capabilities() {
      var attr = root.hasAttribute('data-theme'),
        body = document.body.classList.contains('dark');
      function visit(rules) {
        var _iterator = _createForOfIteratorHelper(rules),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var rule = _step.value;
            var sel = rule.selectorText || '';
            if (/\[data-theme\s*=\s*["']?dark\b/i.test(sel)) attr = true;
            if (/\bbody\.dark\b/i.test(sel)) body = true;
            if (rule.cssRules && !(attr && body)) visit(rule.cssRules);
            if (attr && body) return;
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      }
      var _iterator2 = _createForOfIteratorHelper(document.styleSheets),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var sheet = _step2.value;
          if (attr && body) break;
          try {
            visit(sheet.cssRules || []);
          } catch (_) {}
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      var palettes = root.hasAttribute('data-jqt') || getComputedStyle(root).getPropertyValue('--t-bg1').trim() !== '' || !!document.querySelector('link[href*="sami-themes"], link[href*="themes"]');
      return {
        attr: attr,
        body: body,
        palettes: palettes
      };
    }
    var caps = capabilities();
    var isDark = function isDark() {
      return caps.attr ? root.getAttribute('data-theme') === 'dark' : document.body.classList.contains('dark');
    };
    function appearanceApply() {
      /* ٢٠ ديسمبر: لو الموقع عنده مبدّل ألوان خاص (theme.js في جَنَّة) ننادي دالته
         عشان الاختيار يتحفظ ويتزامن مع لوحة الموقع — وإلا نحطّ السمة مباشرة. */
      if (palette) {
        var domPal = root.getAttribute('data-jqt');
        if (domPal && domPal !== palette && domPal !== window.__jqaLast) { palette = domPal; persist(); }
        window.__jqaLast = palette;
        if (typeof window.jqSetTheme === 'function') { try { window.jqSetTheme(palette); } catch (e) {} }
        else if (root.getAttribute('data-jqt') !== palette) root.setAttribute('data-jqt', palette);
      }
      if (appearance === null) return;
      if (caps.attr && root.getAttribute('data-theme') !== appearance) root.setAttribute('data-theme', appearance);
      if (caps.body && document.body.classList.contains('dark') !== (appearance === 'dark')) document.body.classList.toggle('dark', appearance === 'dark');
      if (caps.palettes && root.getAttribute('data-jqdark') !== (appearance === 'dark' ? '1' : '0')) root.setAttribute('data-jqdark', appearance === 'dark' ? '1' : '0');
    }
    function persist() {
      store(key, {
        index: index,
        contrast: contrast,
        palette: palette,
        appearance: appearance
      });
    }
    function read(migrate) {
      var fresh = obj(unpack(get(key))),
        old = obj(unpack(get(legacyKey)));
      var validIndex = function validIndex(n) {
        return Number.isInteger(n) && n >= 0 && n < sizes.length;
      };
      index = validIndex(fresh.index) ? fresh.index : validIndex(old.index) ? old.index : 1;
      contrast = typeof fresh.contrast === 'boolean' ? fresh.contrast : old.contrast === true;
      var primary = caps.attr ? 'sh_theme' : 'th';
      var secondary = primary === 'th' ? 'sh_theme' : 'th';
      palette = cleanPalette(fresh.palette) || (migrate ? cleanPalette(unpack(get('jq_theme'))) : null);
      appearance = mode(fresh.appearance) || (migrate ? mode(unpack(get(primary))) || mode(unpack(get(secondary))) : null);
      if (migrate && (validIndex(old.index) || typeof old.contrast === 'boolean' || palette !== null || appearance !== null)) persist();
    }
    read(true);
    appearanceApply();
    var host = document.createElement('sami-a11y');
    host.dir = english ? 'ltr' : 'rtl';
    if (script && script.dataset.side === 'start') host.setAttribute('data-side', 'start');
    var shadow = host.attachShadow({
      mode: 'open'
    });
    shadow.innerHTML = "<style>\n      :host{all:initial;display:none;position:fixed;bottom:var(--sami-a11y-bottom,max(12px,env(safe-area-inset-bottom)));top:auto;right:var(--sami-a11y-edge,12px);left:auto;inset:auto;inset-block:auto;inset-inline:auto;z-index:2147483000;color:var(--si-ink,#121212);color-scheme:light;font:16px/1.4 system-ui,sans-serif;direction:".concat(english ? 'ltr' : 'rtl', "}\n      :host([data-side=\"start\"]){inset-inline-start:var(--sami-a11y-edge,12px);inset-inline-end:auto}:host([data-side=\"start\"]) section{inset-inline-start:0;inset-inline-end:auto}:host([data-mounted]) section{inset-block-start:calc(100% + 6px)!important;inset-block-end:auto!important}\n      button{font:inherit;box-sizing:border-box;min-inline-size:44px;min-block-size:44px;padding:7px 11px;color:var(--si-card,#fff);background:var(--si-hd1,#123a34);border:2px solid var(--si-line,#fff);border-radius:9px;cursor:pointer}#toggle{font:900 17px/1 system-ui,Tahoma,sans-serif!important;color:var(--si-ink,#123a34)!important;background:var(--si-card,#fff)!important;border:2px solid var(--si-hd1,#123a34)!important;min-inline-size:44px;min-block-size:44px;border-radius:12px}button:focus-visible{outline:3px solid #0759c4;outline-offset:2px}button:disabled{opacity:.65;cursor:default}\n      #toggle{font-weight:800;font-size:23px;box-shadow:0 1px 5px #0005;padding:3px!important;background:#0a0714!important;border-color:#0a0714!important;overflow:hidden}section{box-sizing:border-box;position:absolute;right:0;left:auto;bottom:calc(100% + 6px);top:auto;inset-inline-end:0;inset-block-end:calc(100% + 6px);inset-block-start:auto;inline-size:min(280px,calc(100vw - 28px));max-block-size:calc(100dvh - 82px);overflow:auto;padding:12px;background:var(--si-card,#fff);color:var(--si-ink,#121212);border:2px solid var(--si-hd1,#123a34);border-radius:10px;box-shadow:0 3px 14px #0005}section[hidden]{display:none}section button{margin-block:3px}output{display:inline-block;min-inline-size:64px;text-align:center;font-weight:bold}\n      #high,#reset,#close,#dark{display:block;inline-size:100%}#high[aria-pressed=\"true\"]{background:#000;color:#ffed59;border-color:#ffed59}\n      .grp{margin-block-start:10px;padding-block-start:8px;border-block-start:1px solid var(--si-line,#d7d7d7)}.grp[hidden]{display:none}.grp>strong{display:block;margin-block-end:6px}\n      #pals{display:grid;grid-template-columns:1fr 1fr;gap:6px}#pals button{display:flex!important;align-items:center;justify-content:center;gap:7px}#pals .sw{inline-size:18px;block-size:18px;border-radius:50%;flex:0 0 auto;border:1px solid rgba(255,255,255,.6);box-shadow:0 0 0 1px rgba(0,0,0,.25)}#pals button{margin:0;min-block-size:42px;font-size:14px}\n      #pals button[aria-pressed=\"true\"]{background:#000;color:#ffed59;border-color:#000}\n      #dark[aria-pressed=\"true\"]{background:#000;color:#ffed59;border-color:#000}\n    </style><button type=\"button\" id=\"toggle\" aria-label=\"").concat(msg[0], "\" aria-expanded=\"false\" aria-controls=\"tools\"><span class=\"jqi\" aria-hidden=\"true\" style=\"font:900 17px/1 system-ui,Tahoma,sans-serif;letter-spacing:.2px\">Aa</span></button><section id=\"tools\" hidden aria-label=\"").concat(msg[0], "\"><strong>").concat(msg[0], "</strong><div><button type=\"button\" id=\"plus\" aria-label=\"").concat(msg[2], "\">+</button><output aria-live=\"polite\"></output><button type=\"button\" id=\"minus\" aria-label=\"").concat(msg[1], "\">\u2212</button></div><button type=\"button\" id=\"high\" aria-pressed=\"false\">").concat(msg[3], "</button><div class=\"grp\" id=\"palwrap\" hidden><strong>").concat(msg[6], "</strong><div id=\"pals\"></div></div><div class=\"grp\" id=\"darkwrap\" hidden><button type=\"button\" id=\"dark\" aria-pressed=\"false\">").concat(msg[7], "</button></div><button type=\"button\" id=\"reset\">").concat(msg[4], "</button><button type=\"button\" id=\"close\">").concat(msg[5], "</button></section>");
    var panelHost = null, panelShadow = null;
    var q = function q(s) {
      return (panelShadow && panelShadow.querySelector(s)) || shadow.querySelector(s);
    };
    var qa = function qa(s) {
      var inPanel = panelShadow && panelShadow.querySelectorAll(s).length;
      return (inPanel ? panelShadow : shadow).querySelectorAll(s);
    };
    /* 20 Dec (v2.7): اللوحة تتنقل لـdocument.body قبل الفتح — أي أب عليه backdrop-filter/transform
       بيبقى هو المرجع لـposition:fixed، فاللوحة كانت بتتحسب بالنسبة للهيدر وتطلع بره الشاشة. */
    function ensurePanel() {
      try {
        var sec = shadow.querySelector('section');
        if (!sec) return;
        if (!panelHost || !panelHost.isConnected) {
          panelHost = document.createElement('sami-a11y-panel');
          panelHost.setAttribute('data-sami-a11y-panel', '');
          panelHost.dir = host.dir || 'rtl';
          panelShadow = panelHost.attachShadow({ mode: 'open' });
          var st = shadow.querySelector('style');
          if (st) panelShadow.appendChild(st.cloneNode(true));
          var extra = document.createElement('style');
          extra.textContent = ':host{all:initial;display:block;position:fixed;inset:0;width:0;height:0;z-index:2147483001;pointer-events:none;direction:' + (english ? 'ltr' : 'rtl') + '}section{pointer-events:auto}';
          /* ٢٠ ديسمبر: عنوان الپانل كان مقصوص من فوق، وصف التكبير كان متداخل (الرقم فوق الزرارين). */
          extra.textContent += '\n#tools>strong{display:block;padding-block:6px 8px;line-height:1.7;overflow:visible;white-space:normal}' +
            '\n#tools>div:not(.grp){display:flex;align-items:center;gap:8px;flex-wrap:nowrap}' +
            '\n#tools>div:not(.grp)>button{flex:0 0 44px;min-inline-size:44px;min-block-size:44px;padding:0;font-size:20px;line-height:1}' +
            '\n#tools>div:not(.grp)>output{flex:1 1 auto;min-inline-size:0;text-align:center;white-space:nowrap;letter-spacing:0;unicode-bidi:isolate}' +
            '\n#tools{padding-block-start:14px}' +
            '\n#pals button{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
          panelShadow.appendChild(extra);
          panelShadow.addEventListener('keydown', onKeydown);
          document.body.appendChild(panelHost);
        }
        if (sec.parentNode !== panelShadow) panelShadow.appendChild(sec);
        /* ٢٠ ديسمبر: الهوست كان بيفضل display:none على بعض المواقع (جَنَّة) فالپانل بيفتح جواه ومش بيبان.
           بنفرض الظهور inline — الـinline بيكسب أي قاعدة في صفحة الموقع. */
        panelHost.style.setProperty('display', 'block', 'important');
        panelHost.style.setProperty('position', 'fixed', 'important');
        panelHost.style.setProperty('width', '0', 'important');
        panelHost.style.setProperty('height', '0', 'important');
        panelHost.style.setProperty('z-index', '2147483001', 'important');
        panelHost.style.setProperty('pointer-events', 'none', 'important');
        if (panelHost.style.inset === '') panelHost.style.setProperty('inset', '0', 'important');
      } catch (e) {}
    }
    var theme = document.createElement('style');
    theme.textContent = "html[data-sami-contrast],html[data-sami-contrast] body{background:#000!important;color:#fff!important}\n    html[data-sami-contrast] body :where(:not(sami-a11y,svg,svg *,img,picture,video,canvas,iframe)){color:#fff!important;background-image:none!important;border-color:#fff!important;text-shadow:none!important;box-shadow:none!important}\n    html[data-sami-contrast] body :where(div,section,article,aside,main,header,footer,nav,figure,figcaption,fieldset,form,dialog,details,summary,blockquote,pre,p,h1,h2,h3,h4,h5,h6,ul,ol,li,dl,dt,dd,table,thead,tbody,tfoot,caption,tr,th,td,button,input,select,textarea,[role=\"button\"]:not(a,span,strong,em,b,i,small,mark,code)){background-color:#000!important}\n    html[data-sami-contrast] body :where(span,a,strong,em,b,i,small,mark,code,abbr,cite,del,dfn,kbd,label,q,s,samp,sub,sup,time,u,var){background-color:transparent!important}\n    html[data-sami-contrast] body :is(a,a *){color:#ffed59!important;text-decoration:underline!important}\n    html[data-sami-contrast] body :where(button,input,select,textarea,[role=\"button\"]){outline:1px solid #fff;outline-offset:-1px}\n    html[data-sami-contrast] body :focus-visible{outline:3px solid #ffed59!important;outline-offset:2px!important}\n    html[data-sami-contrast] body :where([aria-pressed=\"true\"],[aria-current=\"page\"],:checked){outline:2px solid #ffed59!important}";
    document.head.append(theme);
    /* ٢٠ ديسمبر: حقن الپاليتات (١٣ لون × ٥ متغيّرات) — كل پاليت متحقَّقة التباين.
       نسخة محسوبة: تلوين الحدود والأزرار واللينكات فقط. التلوين الكامل للخلفيات
       اتجرّب وطلع بيكسر قراية النص فوق كروت الموقع الغامقة (شوف VERIFY.md). */
    var palStyle = document.createElement('style');
    palStyle.id = 'sami-palette';
    var PAL_CSS = 'html[data-jqt="bronze"]{--t-bg1:#f7f1e6;--t-bg2:#fffdf8;--t-accent:#8a5a30;--t-accent2:#6b4423;--t-ink:#2a1f16;--sami-bg1:#f7f1e6;--sami-bg2:#fffdf8;--sami-accent:#8a5a30;--sami-accent2:#6b4423;--sami-ink:#2a1f16}html[data-jqt="gold"]{--t-bg1:#faf6e8;--t-bg2:#fffdf5;--t-accent:#917124;--t-accent2:#8a6d12;--t-ink:#2b2408;--sami-bg1:#faf6e8;--sami-bg2:#fffdf5;--sami-accent:#917124;--sami-accent2:#8a6d12;--sami-ink:#2b2408}html[data-jqt="emerald"]{--t-bg1:#eef5f0;--t-bg2:#ffffff;--t-accent:#0b5a46;--t-accent2:#08422f;--t-ink:#10221c;--sami-bg1:#eef5f0;--sami-bg2:#ffffff;--sami-accent:#0b5a46;--sami-accent2:#08422f;--sami-ink:#10221c}html[data-jqt="sky"]{--t-bg1:#eaf3fa;--t-bg2:#ffffff;--t-accent:#17607e;--t-accent2:#124a61;--t-ink:#0d2530;--sami-bg1:#eaf3fa;--sami-bg2:#ffffff;--sami-accent:#17607e;--sami-accent2:#124a61;--sami-ink:#0d2530}html[data-jqt="sand"]{--t-bg1:#f7f0e2;--t-bg2:#fffdf8;--t-accent:#886933;--t-accent2:#6b5226;--t-ink:#2a2118;--sami-bg1:#f7f0e2;--sami-bg2:#fffdf8;--sami-accent:#886933;--sami-accent2:#6b5226;--sami-ink:#2a2118}html[data-jqt="olive"]{--t-bg1:#f3f5e9;--t-bg2:#ffffff;--t-accent:#5f6b2a;--t-accent2:#4a541f;--t-ink:#22250f;--sami-bg1:#f3f5e9;--sami-bg2:#ffffff;--sami-accent:#5f6b2a;--sami-accent2:#4a541f;--sami-ink:#22250f}html[data-jqt="rose"]{--t-bg1:#fdf0f2;--t-bg2:#ffffff;--t-accent:#9d3b52;--t-accent2:#7d2c3f;--t-ink:#2e1218;--sami-bg1:#fdf0f2;--sami-bg2:#ffffff;--sami-accent:#9d3b52;--sami-accent2:#7d2c3f;--sami-ink:#2e1218}html[data-jqt="amber"]{--t-bg1:#fdf4e6;--t-bg2:#ffffff;--t-accent:#9b6018;--t-accent2:#7a4a10;--t-ink:#2b1c07;--sami-bg1:#fdf4e6;--sami-bg2:#ffffff;--sami-accent:#9b6018;--sami-accent2:#7a4a10;--sami-ink:#2b1c07}html[data-jqt="turquoise"]{--t-bg1:#e9f7f4;--t-bg2:#ffffff;--t-accent:#0f6f6a;--t-accent2:#0a544f;--t-ink:#082625;--sami-bg1:#e9f7f4;--sami-bg2:#ffffff;--sami-accent:#0f6f6a;--sami-accent2:#0a544f;--sami-ink:#082625}html[data-jqt="navy"]{--t-bg1:#101a2b;--t-bg2:#16233a;--t-accent:#3a6ea5;--t-accent2:#5b8fc4;--t-ink:#eaf1fa;--sami-bg1:#101a2b;--sami-bg2:#16233a;--sami-accent:#3a6ea5;--sami-accent2:#5b8fc4;--sami-ink:#eaf1fa}html[data-jqt="violet"]{--t-bg1:#f3f0fb;--t-bg2:#ffffff;--t-accent:#5b3f9e;--t-accent2:#472f7d;--t-ink:#1e1430;--sami-bg1:#f3f0fb;--sami-bg2:#ffffff;--sami-accent:#5b3f9e;--sami-accent2:#472f7d;--sami-ink:#1e1430}html[data-jqt="charcoal"]{--t-bg1:#17191c;--t-bg2:#1f2226;--t-accent:#62707b;--t-accent2:#8a97a2;--t-ink:#e9edf1;--sami-bg1:#17191c;--sami-bg2:#1f2226;--sami-accent:#62707b;--sami-accent2:#8a97a2;--sami-ink:#e9edf1}html[data-jqt="night"]{--t-bg1:#0d1014;--t-bg2:#14181e;--t-accent:#7e735a;--t-accent2:#c2a877;--t-ink:#f2ede3;--sami-bg1:#0d1014;--sami-bg2:#14181e;--sami-accent:#7e735a;--sami-accent2:#c2a877;--sami-ink:#f2ede3}';
    PAL_CSS += 'html[data-jqt] :is(.btn,.button,button[type="submit"],.jv-cta):not(sami-a11y *):not(sami-a11y-panel *){background-color:var(--sami-accent)!important;color:#fff!important;border-color:var(--sami-accent)!important}';
    PAL_CSS += 'html[data-jqt] :is(.card,.jv-world-card,.jv-widget,article,section)[class]:not(sami-a11y *):not(sami-a11y-panel *){border-color:var(--sami-accent)!important}';
    palStyle.textContent = PAL_CSS;
    document.head.append(palStyle);

    var mount = script && script.dataset.mount && document.getElementById(script.dataset.mount);
    if (mount) {
      host.style.position = 'relative';
      host.style.inset = 'auto';
      host.style.setProperty('display', 'inline-block', 'important');
      host.setAttribute('data-mounted', '');
      mount.append(host);
    } else {
      document.body.append(host);
      /* الزر العائم: لازم display صريح، :host في الظل بيبدأ display:none */
      host.style.setProperty('display', 'block', 'important');
    }
    // v2.4: keep the floating button clear of any other fixed/sticky UI (site header, install button…)
    // by pushing it down in 12px steps until nothing overlaps it.
    function avoidOverlap() {
      if (mount) return;
      try {
        for (var pass = 0; pass < 3; pass++) {
          var r = host.getBoundingClientRect();
          if (!r.width) return;
          var lift = 0;
          var _iterator3 = _createForOfIteratorHelper(document.body.querySelectorAll('*')),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var el = _step3.value;
              if (el === host || host.contains(el)) continue;
              var cs = getComputedStyle(el);
              if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
              if (cs.display === 'none' || cs.visibility === 'hidden' || cs.pointerEvents === 'none') continue;
              var b = el.getBoundingClientRect();
              if (b.width < 8 || b.height < 8 || b.height > 260) continue;
              /* الشريط العلوي مش عائق: أي عنصر فوق ٩٠px من أعلى الشاشة يتجاهل */
              if (b.top < 120) continue;
              if (el.closest && el.closest('.jn-bar, .jn-drawer')) continue;
              var hOverlap = b.right > r.left - 6 && b.left < r.right + 6;
              var vOverlap = b.bottom > r.top - 6 && b.top < r.bottom + 6;
              /* سقف للرفع: الزرار يفضل في النص التاني من الشاشة، مش فوق خالص */
              if (hOverlap && vOverlap && b.bottom >= r.bottom - 4) lift = Math.max(lift, Math.max(0, Math.min(innerHeight - b.top + 12, innerHeight / 2)));
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          if (!lift) return;
          host.style.setProperty('--sami-a11y-bottom', Math.round(lift) + 'px');
        }
      } catch (_) {}
    }
    avoidOverlap();
    addEventListener('resize', function () {
      avoidOverlap();
    }, {
      passive: true
    });
    addEventListener('orientationchange', function () {
      setTimeout(avoidOverlap, 300);
    }, {
      passive: true
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () {
      setTimeout(avoidOverlap, 60);
    });
    var previous = new Map();
    var excludes = 'sami-a11y,[data-sami-a11y-ignore],svg,math,script,style,template,noscript,iframe';
    var selector = 'body *';
    var pending = 0,
      lastSignature = '';
    var signature = function signature() {
      try {
        return document.body.scrollHeight + ':' + document.getElementsByTagName('*').length;
      } catch (_) {
        return '';
      }
    };
    function restore() {
      var _iterator4 = _createForOfIteratorHelper(previous),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var _step4$value = _slicedToArray(_step4.value, 2),
            el = _step4$value[0],
            old = _step4$value[1];
          if (!el.isConnected) continue;
          if (old.value) el.style.setProperty('font-size', old.value, old.priority);else el.style.removeProperty('font-size');
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      previous.clear();
    }
    // full=true only when the chosen size changes; mutations only measure elements not yet scaled.
    function applyScale(full) {
      if (full) restore();
      if (sizes[index] === 1) {
        if (full) restore();
        return;
      }
      var edits = [];
      var _iterator5 = _createForOfIteratorHelper(document.querySelectorAll(selector)),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var _el = _step5.value;
          if (previous.has(_el)) continue;
          if (!(_el instanceof HTMLElement) || _el.closest(excludes)) continue;
          if (!_el.matches('input,textarea,select,button') && !Array.from(_el.childNodes).some(function (n) {
            return n.nodeType === 3 && n.textContent.trim();
          })) continue;
          var _px = parseFloat(getComputedStyle(_el).fontSize);
          if (_px > 0) edits.push([_el, _px]);
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
      for (var _i = 0, _edits = edits; _i < _edits.length; _i++) {
        var _edits$_i = _slicedToArray(_edits[_i], 2),
          el = _edits$_i[0],
          px = _edits$_i[1];
        previous.set(el, {
          value: el.style.getPropertyValue('font-size'),
          priority: el.style.getPropertyPriority('font-size')
        });
        el.style.setProperty('font-size', "".concat(Math.round(px * sizes[index] * 100) / 100, "px"), 'important');
      }
      lastSignature = signature();
    }
    function queue(full) {
      if (full) {
        pending = 0;
        applyScale(true);
        return;
      }
      if (pending) clearTimeout(pending);
      pending = setTimeout(function () {
        pending = 0;
        if (sizes[index] === 1) return;
        var s = signature();
        if (s === lastSignature) return;
        applyScale(false);
      }, 250);
    }
    function render() {
      document.documentElement.toggleAttribute('data-sami-contrast', contrast);
      q('output').textContent = new Intl.NumberFormat(english ? 'en' : 'ar-EG', {
        style: 'percent'
      }).format(sizes[index]);
      q('#minus').disabled = index === 0;
      q('#plus').disabled = index === sizes.length - 1;
      q('#high').setAttribute('aria-pressed', String(contrast));
      appearanceApply();
      var dark = isDark();
      var dbtn = q('#dark');
      if (dbtn) {
        dbtn.setAttribute('aria-pressed', String(dark));
        dbtn.textContent = dark ? msg[8] : msg[7];
      }
      var _iterator6 = _createForOfIteratorHelper(qa('#pals button')),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var b = _step6.value;
          b.setAttribute('aria-pressed', String(b.dataset.k === (document.documentElement.getAttribute('data-jqt') || PDEF)));
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      queue(true);
    }
    function save() {
      persist();
      render();
    }
    function show(open) {
      var focus = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
      if (open) ensurePanel();
      /* 20 Dec: panel must stay on screen - if the toggle sits in the top half, open downward */
      try {
        var hostEl = shadow.host;
        var sec = q('section');
        var tr = q('#toggle').getBoundingClientRect();
        var vh = window.innerHeight || 800;
        var below = vh - (tr.top + tr.height) - 12;
        var above = tr.top - 12;
        var useDown = below >= 260 || below >= above;
        if (useDown) hostEl.setAttribute('data-mounted', '');
        else if (hostEl.hasAttribute('data-mounted')) hostEl.removeAttribute('data-mounted');
        /* anchor the panel to the viewport so it is never clipped */
        sec.style.setProperty('position', 'fixed', 'important');
        sec.style.setProperty('inset-inline-end', '12px', 'important');
        sec.style.setProperty('inset-inline-start', 'auto', 'important');
        if (useDown) {
          sec.style.setProperty('inset-block-start', Math.round(tr.bottom + 8) + 'px', 'important');
          sec.style.setProperty('inset-block-end', 'auto', 'important');
          sec.style.setProperty('max-block-size', Math.max(200, below - 8) + 'px', 'important');
          sec.style.setProperty('max-height', Math.max(200, below - 8) + 'px', 'important');
        } else {
          sec.style.setProperty('inset-block-start', 'auto', 'important');
          sec.style.setProperty('inset-block-end', '12px', 'important');
          sec.style.setProperty('max-block-size', Math.max(200, above - 8) + 'px', 'important');
          sec.style.setProperty('max-height', Math.max(200, above - 8) + 'px', 'important');
        }
        sec.style.setProperty('overflow', 'auto', 'important');
        sec.style.setProperty('z-index', '2147483001', 'important');
        /* v2.8: لو فيه هيدر ثابت/لاصق فوق، اللوحة تبدأ تحته — عشان متغطيش أي زرار شغّال */
        var lim = 0, p = host.parentElement;
        while (p && p !== document.body) {
          var pcs = getComputedStyle(p);
          if (p.tagName === 'HEADER' || pcs.position === 'sticky' || pcs.position === 'fixed') {
            var pr = p.getBoundingClientRect();
            if (pr.top < vh * 0.6 && pr.bottom > 0) lim = Math.max(lim, pr.bottom);
          }
          p = p.parentElement;
        }
        if (lim > 0) {
          var avail = vh - lim - 20;
          if (avail > 220) {
            sec.style.setProperty('max-block-size', avail + 'px', 'important');
            sec.style.setProperty('max-height', avail + 'px', 'important');
          }
        }
      } catch (e) {}
      q('section').hidden = !open;
      q('#toggle').setAttribute('aria-expanded', String(open));
      if (focus) (open ? q('#minus').disabled ? q('#plus') : q('#minus') : q('#toggle')).focus();
    }
    q('#toggle').onclick = function () {
      return show(q('section').hidden);
    };
    q('#close').onclick = function () {
      return show(false);
    };
    q('#plus').onclick = function () {
      index = Math.min(index + 1, sizes.length - 1);
      save();
      if (q('#plus').disabled) q('#minus').focus();
    };
    q('#minus').onclick = function () {
      index = Math.max(index - 1, 0);
      save();
      if (q('#minus').disabled) q('#plus').focus();
    };
    q('#high').onclick = function () {
      contrast = !contrast;
      save();
    };
    q('#reset').onclick = function () {
      index = 1;
      contrast = false;
      if (caps.palettes) palette = PDEF;
      if (caps.attr || caps.body) appearance = 'light';
      save();
    };
    function setupAppearance() {
      if (caps.palettes && !q('#pals').children.length) {
        var wrap = q('#palwrap');
        wrap.hidden = false;
        var box = q('#pals');
        var _iterator7 = _createForOfIteratorHelper(PALETTES),
          _step7;
        try {
          var _loop = function _loop() {
            var _step7$value = _slicedToArray(_step7.value, 2),
              k = _step7$value[0],
              label = _step7$value[1];
            var b = document.createElement('button');
            b.type = 'button';
            b.dataset.k = k;
            var dot = document.createElement('span');
            dot.className = 'sw';
            dot.setAttribute('aria-hidden', 'true');
            var sw = SWATCH[k] || ['#888888', '#444444'];
            dot.style.setProperty('background', sw[1], 'important');
            dot.style.setProperty('box-shadow', 'inset 0 0 0 3px ' + sw[0], 'important');
            var lbl = document.createElement('span');
            lbl.textContent = label;
            b.appendChild(dot);
            b.appendChild(lbl);
            b.onclick = function () {
              palette = k;
              save();
            };
            box.append(b);
          };
          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
            _loop();
          }
        } catch (err) {
          _iterator7.e(err);
        } finally {
          _iterator7.f();
        }
      }
      if (caps.attr || caps.body) q('#darkwrap').hidden = false;
    }
    q('#dark').onclick = function () {
      appearance = isDark() ? 'light' : 'dark';
      save();
    };
    setupAppearance();
    function refreshAppearance() {
      var next = capabilities();
      caps = {
        attr: caps.attr || next.attr,
        body: caps.body || next.body,
        palettes: caps.palettes || next.palettes
      };
      setupAppearance();
      appearanceApply();
      render();
    }
    // Re-check after late styles and any later page initializer. Idempotent writes avoid loops.
    if (document.readyState !== 'complete') window.addEventListener('load', refreshAppearance, {
      once: true
    });
    window.addEventListener('pageshow', function () {
      read(false);
      refreshAppearance();
    });
    var __appQueued = false; function __scheduleAppearance() { if (__appQueued) return; __appQueued = true; (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(function () { __appQueued = false; appearanceApply(); }); } var watchAppearance = new MutationObserver(__scheduleAppearance);
    watchAppearance.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-jqt', 'data-jqdark']
    });
    watchAppearance.observe(document.body, {
      attributes: true,
      attributeFilter: ['class']
    });
    function onKeydown(e) {
      if (e.key === 'Escape' && !q('section').hidden) {
        e.stopPropagation();
        show(false);
      }
    }
    shadow.addEventListener('keydown', onKeydown);
    document.addEventListener('pointerdown', function (e) {
      var path = e.composedPath ? e.composedPath() : [];
      var inHost = path.indexOf(host) > -1 || (panelHost && path.indexOf(panelHost) > -1);
      if (!q('section').hidden && !inHost) show(false, false);
    });
    window.addEventListener('storage', function (e) {
      if (e.key === key || e.key === null) {
        read(false);
        render();
      }
    });
    window.addEventListener('resize', function () {
      if (index !== 1) queue(false);
    }, {
      passive: true
    });
    new MutationObserver(function () {
      if (index !== 1) queue(false);
    }).observe(document.body, {
      subtree: true,
      childList: true
    });
    render();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {
    once: true
  });else boot();
})();