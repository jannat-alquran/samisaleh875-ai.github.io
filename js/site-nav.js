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
  ready(function () {
    var css = ''
      + '.jnav-bar{position:fixed;top:0;right:0;left:0;z-index:99990;display:flex;gap:8px;align-items:center;'
      + 'justify-content:center;padding:8px 12px;background:linear-gradient(180deg,#0C3A2E,#0A2C22);'
      + 'border-bottom:3px solid #C9A227;box-shadow:0 4px 14px rgba(0,0,0,.22);direction:rtl;'
      + "font-family:Amiri,'Noto Naskh Arabic',Tahoma,sans-serif}"
      + '.jnav-bar button,.jnav-bar a{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 18px;'
      + 'border-radius:12px;border:2px solid #C9A227;background:#FFFCF4;color:#0C3A2E;font:inherit;font-size:18px;'
      + 'font-weight:800;text-decoration:none;cursor:pointer;line-height:1}'
      + '.jnav-bar button:active,.jnav-bar a:active{transform:translateY(1px)}'
      + '.jnav-bar .jnav-home{background:#C9A227;color:#1B1408}'
      + '.jnav-bar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
      + '@media(max-width:420px){.jnav-bar button,.jnav-bar a{min-height:44px;padding:0 12px;font-size:16px;gap:6px}}'
      + 'body.jnav-on{padding-top:64px!important}';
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
    document.body.appendChild(bar);
    document.body.classList.add('jnav-on');
  });
})();
