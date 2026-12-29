/* شريط تنقّل ثابت: رجوع · تقدم · الرئيسية — يُحمّل في كل صفحة داخلية */
(function () {
  if (window.__jnavLoaded) return;
  window.__jnavLoaded = true;
  var path = location.pathname.replace(/index\.html$/, '');
  if (path === '/' || path === '') return; /* الرئيسية عندها تنقّلها */
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  /* هوية موحّدة + إخفاء «وضع كبير ومريح» على كل الصفحات الداخلية */
  ready(function () {
    var css2 = ''
      + '#bm-btn,.bm-bar,#bm-bar{display:none!important}'
      + 'html .b,html button.b{background:#C9A24E!important;color:#0B1524!important;border-color:#E4C778!important}'
      + 'html .card{transition:transform .2s ease,box-shadow .2s ease}'
      + 'html .card:hover{box-shadow:0 12px 26px rgba(12,58,46,.13)!important}'
      + 'html a:focus-visible,html button:focus-visible{outline:3px solid #C9A227!important;outline-offset:2px}'
      + 'html .jnav-bar a,html .jnav-bar button{color:#E8F0F8!important}'
    var st2 = document.createElement('style');
    st2.id = 'jnav-identity';
    st2.textContent = css2;
    document.head.appendChild(st2);
      });

  ready(function () {
    /* الرئيسية عندها شريط تحكّمها الخاص تحت الهيرو — لا نكرّره فوق */
    if (document.getElementById('jnHero') || document.getElementById('home')) return;
    var css = ''
      + '.jnav-bar{position:fixed;top:0;right:0;left:0;z-index:99990;display:flex;gap:8px;align-items:center;'
      + 'justify-content:center;padding:8px 12px;background:linear-gradient(180deg,#16202C,#111F33);'
      + 'border-bottom:3px solid #C9A227;box-shadow:0 4px 14px rgba(0,0,0,.22);direction:rtl;'
      + "font-family:Amiri,'Noto Naskh Arabic',Tahoma,sans-serif}"
      + '.jnav-bar button,.jnav-bar a{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 18px;'
      + 'border-radius:12px;border:2px solid #C9A227;background:#C9A24E;color:#0B1524;font:inherit;font-size:18px;'
      + 'font-weight:800;text-decoration:none;cursor:pointer;line-height:1}'
      + '.jnav-bar button:active,.jnav-bar a:active{transform:translateY(1px)}'
      + '.jnav-bar .jnav-home{background:#C9A227;color:#1B1408}'
      + '.jnav-bar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
      + '@media(max-width:420px){.jnav-bar button,.jnav-bar a{min-height:44px;padding:0 12px;font-size:16px;gap:6px}}'
      + 'body{padding-top:66px!important}';
    var st = document.createElement('style');
    st.id = 'jnav-css';
    st.textContent = css;
    document.head.appendChild(st);

    var bar = document.createElement('div');
    bar.className = 'jnav-bar';
    bar.setAttribute('role', 'navigation');
    bar.setAttribute('aria-label', 'تنقّل الصفحة');

    var back = document.createElement('button');
    back.type = 'button';
    back.setAttribute('aria-label', 'رجوع');
    back.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg><span>رجوع</span>';
    back.onclick = function () { history.back(); };

    var fwd = document.createElement('button');
    fwd.type = 'button';
    fwd.setAttribute('aria-label', 'تقدم');
    fwd.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><span>تقدم</span>';
    fwd.onclick = function () { history.forward(); };

    var home = document.createElement('a');
    home.className = 'jnav-home';
    home.href = '/';
    home.setAttribute('aria-label', 'الرئيسية');
    home.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7"/><path d="M6.5 10v9h11v-9"/></svg><span>الرئيسية</span>';

    bar.appendChild(back);
    bar.appendChild(fwd);
    bar.appendChild(home);
    document.documentElement.appendChild(bar);
    document.body.classList.add('jnav-on');
  });
})();

/* فوتر موحّد للصفحات الداخلية: روابط شغّالة + شريط «شبكة المعرفة».
   الرئيسية مستثناة: ليها فوترها اللي فيه الصدقة الجارية وسطر الحقوق. */
(function () {
  if (window.__jnFooter) return;
  window.__jnFooter = true;
  var path = location.pathname.replace(/index\.html$/, '');
  if (path === '/' || path === '') return;

  var LINKS = [
    ['/', 'الرئيسية'],
    ['/quran/', 'المصحف'],
    ['/adhkar/', 'الأذكار'],
    ['/maktaba/', 'المكتبة'],
    ['/prayer-times/', 'المواقيت'],
    ['/sections/', 'الأقسام'],
    ['/masader/', 'المصادر'],
    ['/about/', 'عن الموقع'],
    ['/privacy/', 'الخصوصية'],
    ['/terms/', 'الشروط'],
    ['/contact/', 'اتصل بنا']
  ];
  var NET = [
    ['https://miraj-7ng.pages.dev/', 'مِعراج'],
    ['https://samisaleh875-ai.github.io/shuyukh/', 'موسوعة الشيوخ'],
    ['https://mawso3at-alshatranj.pages.dev/', 'موسوعة الشطرنج'],
    ['https://samisaleh875-ai.github.io/apps.html', 'تطبيقاتي']
  ];

  var CSS =
    'footer:not(.jnf),.jfoot{display:none!important}' +
    '.jnf{margin:26px 0 0;padding:18px 12px 26px;border-top:1px solid rgba(138,100,32,.28);' +
    'font-family:"Noto Naskh Arabic","Amiri","Traditional Arabic",Tahoma,sans-serif;text-align:center}' +
    '.jnf *{box-sizing:border-box}' +
    '.jnf-links{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 6px;margin:0 0 14px;padding:0;list-style:none}' +
    '.jnf-links a{display:inline-flex;align-items:center;min-height:44px;padding:6px 12px;border-radius:12px;' +
    'font-size:17px;font-weight:700;line-height:1.6;text-decoration:none;color:#0b2035;background:rgba(255,252,244,.9);' +
    'border:1px solid rgba(138,100,32,.3)}' +
    '.jnf-links a:hover,.jnf-links a:focus-visible{background:#fdf3e2;border-color:#8A6420}' +
    '.jnf-net{border-top:1px dashed rgba(138,100,32,.3);padding-top:12px}' +
    '.jnf-net-t{display:block;font-size:15px;font-weight:800;color:#6E6152;margin:0 0 8px}' +
    '.jnf-net ul{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 6px;margin:0;padding:0;list-style:none}' +
    '.jnf-net a{display:inline-flex;align-items:center;min-height:44px;padding:6px 12px;border-radius:12px;' +
    'font-size:16px;font-weight:700;text-decoration:none;color:#8A6420;border:1px solid transparent}' +
    '.jnf-net a:hover,.jnf-net a:focus-visible{border-color:rgba(138,100,32,.45);background:#fdf6e6}' +
    'html[data-jn-theme="dark"] .jnf-links a,html.dark .jnf-links a{color:#f1e7cf;background:rgba(255,255,255,.06);' +
    'border-color:rgba(226,193,118,.35)}' +
    'html[data-jn-theme="dark"] .jnf-net-t,html.dark .jnf-net-t{color:#c9bda6}' +
    'html[data-jn-theme="dark"] .jnf-net a,html.dark .jnf-net a{color:#e2c176}';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    if (document.querySelector('.jnf')) return;
    var st = document.createElement('style');
    st.id = 'jnf-css';
    st.textContent = CSS;
    document.head.appendChild(st);

    /* الفوتر الموحّد بيحل محل أي فوتر قديم على الصفحات الداخلية
       (ومنها جملة الصدقة الجارية وسطر الحقوق: دول للرئيسية بس) */
    var olds = document.querySelectorAll('footer, .jfoot');
    Array.prototype.forEach.call(olds, function (el) {
      if (!el || el.classList.contains('jnf')) return;
      el.style.display = 'none';
      el.setAttribute('aria-hidden', 'true');
    });

    var f = document.createElement('footer');
    f.className = 'jnf';
    f.setAttribute('role', 'contentinfo');

    var ul = document.createElement('ul');
    ul.className = 'jnf-links';
    LINKS.forEach(function (pair) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = pair[0];
      a.textContent = pair[1];
      li.appendChild(a);
      ul.appendChild(li);
    });

    var net = document.createElement('div');
    net.className = 'jnf-net';
    var t = document.createElement('span');
    t.className = 'jnf-net-t';
    t.textContent = 'شبكة المعرفة';
    var nul = document.createElement('ul');
    NET.forEach(function (pair) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = pair[0];
      a.textContent = pair[1];
      a.rel = 'noopener';
      li.appendChild(a);
      nul.appendChild(li);
    });
    net.appendChild(t);
    net.appendChild(nul);

    f.appendChild(ul);
    f.appendChild(net);
    document.body.appendChild(f);
  });
})();

/* ==========================================================================
   علامات التجويد — تُحمّل على صفحات السور فقط (/quran/N)
   إن غاب أي شيء (ملف ناقص، تحميل فاشل، متصفح قديم) تبقى الصفحة تُقرأ عادي بلا نقاط.
   ========================================================================== */
(function () {
  try {
    var m = location.pathname.match(/^\/quran\/(\d{1,3})(?:\.html)?\/?$/);
    if (!m) return;
    var n = parseInt(m[1], 10);
    if (!(n >= 1 && n <= 114)) return;
    function boot() {
      try {
        if (!document.querySelector('p.a')) return;
        if (document.querySelector('script[data-tj-boot]')) return;
        var css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = '/assets/css/tajweed-marks.css?v=20261228a';
        document.head.appendChild(css);
        window.__TJ_SURAH = n;
        var sc = document.createElement('script');
        sc.src = '/assets/js/tajweed-marks.js?v=20261228a';
        sc.defer = true;
        sc.setAttribute('data-tj-boot', '1');
        sc.onerror = function () { };
        document.head.appendChild(sc);
      } catch (e) { }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  } catch (e) { }
})();

/* ==========================================================================
   رابط الآية: كل آية ليها رابط دائم يُنسخ بالضغط على علامة الرابط جنب رقمها.
   لو النسخ مش متاح، الرابط نفسه بيفتح الآية عادي.
   ========================================================================== */
(function () {
  try {
    var m = location.pathname.match(/^\/quran\/(\d{1,3})(?:\.html)?\/?$/);
    if (!m) return;
    var surah = parseInt(m[1], 10);
    if (!(surah >= 1 && surah <= 114)) return;
    function toast(txt) {
      var t = document.createElement('div');
      t.textContent = txt;
      t.style.cssText = 'position:fixed;inset-inline:0;bottom:18px;margin:auto;width:max-content;max-width:90%;' +
        'background:#0b1524;color:#f3e3b6;padding:10px 18px;border-radius:12px;font-size:15px;z-index:2147483000;' +
        'box-shadow:0 8px 24px rgba(0,0,0,.25)';
      document.body.appendChild(t);
      setTimeout(function () { t.remove(); }, 2200);
    }
    function add() {
      var ps = document.querySelectorAll('p.a[id^="a"]');
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        if (p.querySelector('.jn-ayah-link')) continue;
        var n = p.id.slice(1);
        var a = document.createElement('a');
        a.className = 'jn-ayah-link';
        a.href = '/quran/' + surah + '.html#a' + n;
        a.setAttribute('aria-label', 'رابط الآية ' + n);
        a.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></svg>';
        a.style.cssText = 'color:#8a6a2a;text-decoration:none;margin-inline-start:6px;opacity:.6;vertical-align:middle;display:inline-block;line-height:0';
        a.addEventListener('click', function (ev) {
          var url = location.origin + this.getAttribute('href');
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url);
              ev.preventDefault();
              toast('تم نسخ رابط الآية');
            }
          } catch (e) { }
        });
        p.appendChild(a);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
    else add();
  } catch (e) { }
})();
