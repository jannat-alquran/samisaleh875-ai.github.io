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
      + 'html body{background:#F6EFDF!important;background-image:none!important;color:#1F2E27!important}'
      + 'html .card,html .site,html .box,html .panel{background:#FFFCF4!important;border-color:#E5D8BC!important;box-shadow:0 6px 18px rgba(12,58,46,.07)!important}'
      + 'html h1,html h2,html h3,html .card h2,html .card h3{color:#E8F0F8!important}'
      + 'html .card a,html .card a:visited{color:#8A6420!important}'
      + 'html .b,html button.b{background:#C9A24E!important;color:#0B1524!important;border-color:#E4C778!important}'
      + 'html .card{transition:transform .2s ease,box-shadow .2s ease}'
      + 'html .card:hover{box-shadow:0 12px 26px rgba(12,58,46,.13)!important}'
      + 'html a:focus-visible,html button:focus-visible{outline:3px solid #C9A227!important;outline-offset:2px}'
      + 'html .jnav-bar a,html .jnav-bar button{color:#E8F0F8!important}'
      + 'html header,html body>header{background:linear-gradient(180deg,#16202C,#111F33)!important;border-bottom:3px solid #C8A24A!important;color:#FFF8E7!important}'
      + 'html header h1,html header .brand,html header a{color:#FFF8E7!important}'
      + 'html header button{background:transparent!important;border-color:#C8A24A!important;color:#FFF8E7!important}';
    var st2 = document.createElement('style');
    st2.id = 'jnav-identity';
    st2.textContent = css2;
    document.head.appendChild(st2);
    var hd = document.querySelector("header");
    if (hd) {
      hd.style.setProperty("background","linear-gradient(180deg,#16202C,#111F33)","important");
      hd.style.setProperty("border-bottom","3px solid #C8A24A","important");
      var h1 = hd.querySelector("h1");
      if (h1) h1.style.setProperty("color","#FFF8E7","important");
    }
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
