/* مبدّل اللغة — ٢٨ ديسمبر ٢٠٢٦ (نسخة ٣)
   - زر واحد ثابت في نفس المكان على كل الصفحات (أعلى الصفحة، متحاذي مع صف الأيقونات).
   - التبديل بالمسار: /en/X → /X و /X → /en/X بنفس المسار بالظبط، مش للرئيسية.
   - لو المسار المقابل مش موجود (٤٠٤) بنطلع درجة درجة للأب لحد ما نلاقي صفحة موجودة،
     والرئيسية آخر حل. hreflang بيتستخدم كتأكيد فقط لو المسار فشل كله. */
(function () {
  'use strict';
  if (window.__jnLangSwitch) return;
  window.__jnLangSwitch = 1;

  var path = location.pathname;
  var isEn = /^\/en(\/|$)/.test(path) || (document.documentElement.getAttribute('lang') || '').toLowerCase().indexOf('en') === 0;
  var label = isEn ? 'العربية' : 'English';
  var want = isEn ? 'ar' : 'en';

  function flip(p) {
    if (isEn) { var q = p.replace(/^\/en(\/|$)/, '/'); return q || '/'; }
    return '/en' + (p.charAt(0) === '/' ? p : '/' + p);
  }

  /* الأب: قص آخر قطعة من المسار */
  function parentOf(p) {
    var q = p.replace(/\/[^\/]*$/, '/');
    if (q === p) return null;
    return q || '/';
  }

  function candidates() {
    var out = [], cur = flip(path);
    out.push(cur);
    var p = cur;
    for (var i = 0; i < 6; i++) {
      p = parentOf(p);
      if (!p || out.indexOf(p) !== -1) break;
      out.push(p);
    }
    var root = isEn ? '/' : '/en/';
    if (out.indexOf(root) === -1) out.push(root);
    return out;
  }

  function ok(u) {
    return fetch(u, { method: 'HEAD', cache: 'no-store' })
      .then(function (r) { return r.ok; })
      .catch(function () { return false; });
  }

  function resolve(cb) {
    var list = candidates(), i = 0;
    (function next() {
      if (i >= list.length) { cb(null); return; }
      var u = list[i++];
      ok(u).then(function (good) { if (good) cb(u); else next(); });
    })();
  }

  function hideNative() {
    var sw = document.querySelector('.jn-lang-sw');
    if (sw) sw.style.display = 'none';
  }

  function mount() {
    hideNative();
    if (document.getElementById('jnLangSwitch')) return;
    var a = document.createElement('a');
    a.id = 'jnLangSwitch';
    a.href = flip(path);
    a.textContent = label;
    a.setAttribute('hreflang', want);
    a.setAttribute('lang', want);
    a.setAttribute('aria-label', isEn ? 'التبديل إلى العربية' : 'Switch to English');
    a.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;' +
      'height:34px;padding:0 12px;border-radius:999px;' +
      'border:1.5px solid rgba(201,162,78,.6);background:#0b1c2c;' +
      'color:#e9c46f;text-decoration:none;font:700 14px/1 Tahoma,Arial,sans-serif;' +
      'white-space:nowrap;flex:0 0 auto';

    /* المكان: جوّه شريط الأيقونات لو موجود، وإلا جوّه الهيدر، وإلا ثابت فوق.
       الهدف إنه يبقى مع الأيقونات ومش فوق أي نص أو زر. */
    var bar = document.getElementById('jnBar');
    var head = document.querySelector('header');
    if (bar) {
      a.style.marginInline = '4px';
      bar.insertBefore(a, bar.firstChild);
    } else if (head) {
      a.style.marginInline = '8px';
      head.insertBefore(a, head.firstChild);
    } else {
      a.style.position = 'fixed';
      a.style.top = '7px';
      a.style.insetInlineStart = '10px';
      a.style.zIndex = '2147483000';
      (document.body || document.documentElement).appendChild(a);
    }
    resolve(function (u) { if (u) a.href = u; });
  }

  /* أيقونة الكرة الأرضية في صف أيقونات الهيدر (#langbtn أو أي زر اسمه «اللغة»)
     كانت ميتة — بنخليها تبدّل اللغة بنفس منطق المسار. */
  function wireGlobe() {
    var g = document.getElementById('langbtn');
    if (!g) {
      var cands = document.querySelectorAll('[aria-label]');
      for (var i = 0; i < cands.length; i++) {
        if ((cands[i].getAttribute('aria-label') || '').trim() === 'اللغة') { g = cands[i]; break; }
      }
    }
    if (!g || g.getAttribute('data-jnLangWired') === '1') return;
    g.setAttribute('data-jnLangWired', '1');
    g.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var a = document.getElementById('jnLangSwitch');
      location.href = a ? a.href : flip(path);
    }, true);
  }

  function tick() { try { mount(); wireGlobe(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
  else tick();
  [500, 1500, 3000].forEach(function (ms) { setTimeout(tick, ms); });
})();
