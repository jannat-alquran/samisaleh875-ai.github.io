/* مبدّل اللغة الموحّد — ٢٨ ديسمبر ٢٠٢٦
   المشكلة: صفحات /en/ مفيش فيها أي زر يرجّع للعربية، وبعض الصفحات العربية (زي /adawat/)
   مفيش فيها زر يودّي للإنجليزي.
   الحل: لو الصفحة فيها مبدّل أصلًا (.jn-lang-sw) بنسيبه وبنظبط رابطه على المقابل الصح،
   ولو مفيش، بنبني شريط صغير فوق الصفحة فيه زر واحد بلغة الطرف التاني.
   الهدف: link[rel=alternate][hreflang] لو موجود، وإلا مسار مقابل (/x/ ↔ /en/x/)،
   ولو المقابل مش موجود بيرجع للرئيسية بلغته. */
(function () {
  'use strict';
  if (window.__jnLangSwitch) return;
  window.__jnLangSwitch = 1;

  var path = location.pathname;
  var htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
  var isEn = htmlLang.indexOf('en') === 0 || /^\/en(\/|$)/.test(path);
  var want = isEn ? 'ar' : 'en';

  function altHref(code) {
    var l = document.querySelector('link[rel="alternate"][hreflang="' + code + '"]');
    return l && l.href ? l.href : null;
  }
  function mapped() {
    if (isEn) {
      var p = path.replace(/^\/en(\/|$)/, '/');
      return p || '/';
    }
    return '/en' + path;
  }
  var target = altHref(want) || mapped();
  var label = isEn ? 'العربية' : 'English';
  var home = isEn ? '/' : '/en/';

  function checkTarget(a) {
    try {
      fetch(target, { method: 'HEAD', cache: 'no-store' })
        .then(function (r) { if (!r.ok) a.href = home; })
        .catch(function () {});
    } catch (e) {}
  }

  function existing() {
    var sw = document.querySelector('.jn-lang-sw');
    if (sw) {
      var link = sw.querySelector('a[href]');
      if (link) { link.href = target; checkTarget(link); }
      return true;
    }
    /* مبدّل ظاهر فوق الصفحة (مش جوّه لوحة مقفولة) */
    var anchors = document.querySelectorAll('a[href]');
    for (var i = 0; i < anchors.length; i++) {
      var t = (anchors[i].textContent || '').trim();
      if (t !== 'English' && t !== 'العربية') continue;
      var r = anchors[i].getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.top < 220) { anchors[i].href = target; checkTarget(anchors[i]); return true; }
    }
    return false;
  }

  function mount() {
    if (document.getElementById('jnLangBar') || existing()) return;

    var bar = document.createElement('div');
    bar.id = 'jnLangBar';
    bar.style.cssText = 'display:flex;align-items:center;justify-content:flex-start;gap:10px;' +
      'padding:9px 14px;background:#0b1c2c;border-bottom:1px solid rgba(201,162,78,.4);' +
      'position:relative;z-index:50';

    var a = document.createElement('a');
    a.id = 'jnLangSwitch';
    a.href = target;
    a.textContent = label;
    a.setAttribute('hreflang', want);
    a.setAttribute('lang', want);
    a.setAttribute('aria-label', isEn ? 'التبديل إلى العربية' : 'Switch to English');
    a.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;' +
      'min-height:36px;padding:0 16px;border-radius:999px;' +
      'border:1.5px solid rgba(201,162,78,.6);background:rgba(201,162,78,.14);' +
      'color:#e9c46f;text-decoration:none;font:700 15px/1 Tahoma,Arial,sans-serif;' +
      'white-space:nowrap';
    a.addEventListener('mouseenter', function () { a.style.background = 'rgba(201,162,78,.26)'; });
    a.addEventListener('mouseleave', function () { a.style.background = 'rgba(201,162,78,.14)'; });

    bar.appendChild(a);
    var body = document.body;
    if (body) body.insertBefore(bar, body.firstChild);
    else document.documentElement.insertBefore(bar, document.documentElement.firstChild);
    checkTarget(a);
  }

  function tick() { try { mount(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
  else tick();
  [400, 1200, 2600].forEach(function (ms) { setTimeout(tick, ms); });
})();
