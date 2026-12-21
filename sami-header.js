/* سامي — أيقونات الهيدر الموحّدة: تحميل التطبيق + اللغات (كرة أرضية) + قايمة لغات منبثقة. */
(function () {
  if (window.__samiHead) return;
  window.__samiHead = 1;
  var me = document.currentScript || document.querySelector('script[src*="sami-header.js"]');
  var APK = (me && me.getAttribute('data-apk')) || '';
  var SITE = (me && me.getAttribute('data-site')) || 'site';
  var HIDE = (me && me.getAttribute('data-hide')) || '';
  var lang = (document.documentElement.lang || 'ar').slice(0, 2);
  var T = {
    ar: ['تحميل التطبيق', 'اللغة', 'اختر اللغة'], en: ['Download app', 'Language', 'Choose language'],
    fr: ["Télécharger l'app", 'Langue', 'Choisir la langue'], es: ['Descargar app', 'Idioma', 'Elegir idioma'],
    de: ['App laden', 'Sprache', 'Sprache wählen'], tr: ['Uygulamayı indir', 'Dil', 'Dil seç'],
    ur: ['ایپ ڈاؤن لوڈ', 'زبان', 'زبان منتخب کریں'], id: ['Unduh app', 'Bahasa', 'Pilih bahasa'],
    ru: ['Скачать', 'Язык', 'Выбрать язык']
  }[lang] || ['تحميل التطبيق', 'اللغة', 'اختر اللغة'];

  function samiReserveTop(){
    return; /* الشريط بقى جوه صف الهيدر — مفيش حاجة نحجز لها مساحة فوق */
    try{
      var need = 8 + 46 + 12;
      var b = document.body; if(!b) return;
      var pt = parseFloat(getComputedStyle(b).paddingTop) || 0;
      if(pt < need) b.style.paddingTop = need + 'px';
    }catch(e){}
  }
  var CSS = ''
     + 'html{scroll-padding-top:70px}'
     + ''
     + '[id^="a"]{scroll-margin-top:74px}:target{scroll-margin-top:74px}'
     + 'body>.sami-headbar+*{scroll-margin-top:70px}'
     
    + '.sami-headbar{position:static;top:auto;left:auto;z-index:auto;'
    + 'display:inline-flex;flex-direction:row;gap:6px;align-items:center;direction:ltr;margin:0;padding:0}'
    + '.sami-headbar a,.sami-headbar button{width:38px;height:38px;min-width:38px;border-radius:12px}'
    + '.sami-headbar svg{width:21px;height:21px}'
    + '.sami-headbar button,.sami-headbar a{background:rgba(12,20,30,.82)!important;color:#fff!important;border:1px solid rgba(255,255,255,.35)!important;box-shadow:0 3px 12px rgba(0,0,0,.22)!important}'
    + '.sami-headbar .sami-headbar-apk{background:#0e7490!important}'
    + '.sami-headbar svg,.sami-headbar svg *{fill:none!important;stroke:currentColor!important;stroke-width:1.8}'
    + 'header h1{flex:0 0 auto!important;white-space:nowrap!important;overflow:visible!important;text-overflow:clip!important}'
    + 'header{display:flex!important;align-items:center!important;gap:8px!important;width:100%!important;justify-content:flex-start!important;flex-wrap:nowrap!important}'
    + 'header .sami-headbar{margin-right:auto!important;margin-left:0!important;flex:0 0 auto!important}'
    + 'header>*:not(.sami-headbar){flex:0 0 auto!important}'
    + 'header .brand-logo,header h1{flex:0 0 auto!important}'
    + '.jq-radio-moved{display:none!important}'
    + '#bm-bar .bm-btn{box-shadow:0 4px 14px rgba(0,0,0,.18)!important;border-radius:999px!important}'
    + 'header h1{min-width:0!important;flex:0 1 auto!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}'
    + '.sami-headbar a,.sami-headbar button{width:46px;height:46px;min-width:46px;display:flex;align-items:center;'
    + 'justify-content:center;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:rgba(12,20,30,.82);'
    + 'color:#fff;cursor:pointer;padding:0;box-shadow:0 3px 12px rgba(0,0,0,.28);backdrop-filter:blur(6px);'
    + '-webkit-backdrop-filter:blur(6px);text-decoration:none;line-height:0}'
    + '.sami-headbar a:active,.sami-headbar button:active{transform:scale(.96)}'
    + '.sami-headbar svg{width:26px;height:26px;display:block}'
    + '.sami-headbar .sami-headbar-apk{background:#16a34a;border-color:rgba(255,255,255,.4)}'
    + '.sami-langmenu{position:fixed;top:calc(env(safe-area-inset-top,0px) + 62px);left:8px;z-index:2147482600;'
    + 'min-width:168px;max-width:200px;max-height:300px;overflow-y:auto;background:#0f1622;color:#fff;border:1px solid rgba(255,255,255,.18);font-size:15px;'
    + 'border-radius:16px;padding:8px;box-shadow:0 10px 30px rgba(0,0,0,.4);display:none}'
    + '.sami-langmenu.on{display:block}'
    + '.sami-langmenu .t{font-size:13px;opacity:.7;padding:4px 10px 8px}'
     + '@media(max-width:600px){header{gap:6px!important}.sami-headbar{gap:5px!important}.sami-headbar a,.sami-headbar button{width:38px!important;height:38px!important;min-width:38px!important;border-radius:11px!important}.sami-headbar svg{width:21px!important;height:21px!important}}'
    + '.sami-langmenu a{display:block;padding:7px 10px;border-radius:9px;color:#fff;text-decoration:none;'
    + 'font-size:15px;line-height:1.3}'
    + '.sami-langmenu a:hover,.sami-langmenu a.cur{background:rgba(255,255,255,.12)}'
    + '.sami-langmenu a.cur{font-weight:700}'
    + '@media print{.sami-headbar,.sami-langmenu{display:none}}';

  var APK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6.5" y="2.2" width="11" height="19.6" rx="2.6"/><path d="M12 7.5v6.2"/><path d="M9.4 11.2 12 13.8l2.6-2.6"/><path d="M10 19.2h4"/></svg>';
  var GLOBE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:26px;height:26px;display:block;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><circle cx="12" cy="12" r="8.9" style="fill:none;stroke:currentColor"/><path d="M3.1 12h17.8" style="fill:none;stroke:currentColor"/><ellipse cx="12" cy="12" rx="4" ry="8.9" style="fill:none;stroke:currentColor"/><path d="M5.3 7.3c1.85 1 4.15 1.5 6.7 1.5s4.85-.5 6.7-1.5" style="fill:none;stroke:currentColor"/><path d="M5.3 16.7c1.85-1 4.15-1.5 6.7-1.5s4.85.5 6.7 1.5" style="fill:none;stroke:currentColor"/></svg>';

  var FALLBACK = (me && me.getAttribute('data-langs')) || '';

  function collect() {
    var seen = {}, out = [];
    var as = document.querySelectorAll('a[hreflang]');
    for (var i = 0; i < as.length; i++) {
      var a = as[i];
      var code = (a.getAttribute('hreflang') || '').toLowerCase();
      if (!code || seen[code]) continue;
      var txt = (a.textContent || '').replace(/\s+/g, ' ').trim() || code.toUpperCase();
      if (txt.length > 24) txt = code.toUpperCase();
      seen[code] = 1;
      out.push({ code: code, label: txt, href: a.getAttribute('href'), cur: a.getAttribute('aria-current') === 'true' || /(^|\s)cur(\s|$)/.test(a.className || '') });
    }
    if (!out.length && FALLBACK) {
      FALLBACK.split(',').forEach(function (row) {
        var p = row.split(':');
        if (p.length < 3) return;
        out.push({ code: p[0], label: p[1], href: p[2], cur: p[0] === lang });
      });
    }
    return out;
  }

  function toggle(menu) {
    menu.classList.toggle('on');
  }

  function build() {
    if (document.querySelector('.sami-headbar')) return;
    /* شريط واحد بس: لو الصفحة عندها شريط جَنَّة الأصلي (ستيج) أو jn-bar متبنيش تاني */
    if (document.querySelector('.stage .nav') || document.getElementById('jnBar') || document.querySelector('.jnav-bar')) return;
    var st = document.createElement('style');
    st.id = 'sami-head-css';
    st.textContent = CSS + ((me && me.getAttribute('data-css')) || '');
    (document.head || document.documentElement).appendChild(st);

    if (HIDE) {
      var hs = HIDE.split(',');
      hs.forEach(function (sel) {
        sel = sel.trim();
        if (!sel) return;
        try {
          document.querySelectorAll(sel).forEach(function (el) {
            if (el.closest && el.closest('.sami-headbar')) return;
            el.style.setProperty('display', 'none', 'important');
          });
        } catch (e) {}
      });
    }

    var a11y = null;
    try {
      var cand = document.querySelectorAll('sami-a11y,[id*="a11y"],[class*="a11y"]');
      for (var ai = 0; ai < cand.length; ai++) {
        var ar = cand[ai].getBoundingClientRect();
        if (ar.width > 20 && ar.height > 20 && ar.top < 80) { a11y = cand[ai]; break; }
      }
    } catch (e) {}
    var bar = document.createElement('div');
    bar.className = 'sami-headbar';
    var BARPOS = (me && me.getAttribute('data-bar')) || '';
    if (BARPOS) {
      var pp = BARPOS.split(',');
      if (pp[0]) bar.style.left = pp[0].trim() + 'px';
      if (pp[1]) bar.style.top = 'calc(env(safe-area-inset-top,0px) + ' + pp[1].trim() + 'px)';
    }
    bar.setAttribute('role', 'group');
    var apkHtml = APK
      ? '<a class="sami-headbar-apk" href="' + APK + '" download rel="noopener" aria-label="' + T[0] + '" title="' + T[0] + '">' + APK_ICON + '</a>'
      : '';
    var GLOBE = !(me && me.getAttribute('data-globe') === '0');
    bar.innerHTML = apkHtml +
      (GLOBE ? '<button type="button" class="sami-headbar-lang" aria-label="' + T[1] + '" title="' + T[1] + '">' + GLOBE_ICON + '</button>' : '');
    (document.body || document.documentElement).appendChild(bar);


    var ICON_SVG = {
      themeBtn: '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:22px;height:22px;display:block;fill:currentColor"><path d="M20.5 15.2A9 9 0 1 1 8.8 3.5a7.2 7.2 0 0 0 11.7 11.7z"></path></svg>',
      favBtn: '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:22px;height:22px;display:block;fill:currentColor"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z"></path></svg>'
    };
    function ensureIcons() {
      Object.keys(ICON_SVG).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && !el.querySelector('svg')) el.innerHTML = ICON_SVG[id];
      });
    }
    [200, 800, 2000, 4000].forEach(function (t) { setTimeout(ensureIcons, t); });
    function a11yTopPx() {
      var t = 12;
      try {
        var bar0 = document.querySelector('.jn-topbar') || document.querySelector('.sami-headbar') || document.querySelector('header');
        if (!bar0) return t;
        var r0 = bar0.getBoundingClientRect();
        if (r0.height < 20) return t;
        var hit = false, bs = bar0.querySelectorAll('button,a,[role=button]');
        for (var i = 0; i < bs.length; i++) {
          var q = bs[i].getBoundingClientRect();
          if (q.width < 8 || q.height < 8) continue;
          var ox = Math.min(68, q.right) - Math.max(10, q.left);
          var oy = Math.min(60, q.bottom) - Math.max(10, q.top);
          if (ox > 4 && oy > 4) { hit = true; break; }
        }
        if (hit) t = Math.round(r0.bottom + 8);
      } catch (e) {}
      return t;
    }
    function placeA11y() {
      try {
        var host = a11y || document.querySelector('sami-a11y');
        if (!host) return false;
        if (host.parentNode !== document.body) document.body.appendChild(host);
        host.style.setProperty('position', 'fixed', 'important');
        host.style.setProperty('inset', 'auto', 'important');
        host.style.setProperty('inset-block-start', a11yTopPx() + 'px', 'important');
        host.style.setProperty('inset-inline-end', '12px', 'important');
        host.style.setProperty('display', 'block', 'important');
        host.style.setProperty('z-index', '2147483000', 'important');
        return true;
      } catch (e) { return false; }
    }

    var menu = document.createElement('div');
    menu.className = 'sami-langmenu';
    if (BARPOS) {
      var q = BARPOS.split(',');
      if (q[0]) menu.style.left = q[0].trim() + 'px';
      if (q[1]) menu.style.top = 'calc(env(safe-area-inset-top,0px) + ' + (Number(q[1].trim()) + 54) + 'px)';
    }
    menu.setAttribute('role', 'menu');
    (document.body || document.documentElement).appendChild(menu);

    try {
      var hd = document.querySelector('header');
      if (hd) {
        var cs = getComputedStyle(hd);
        if (cs.display === 'block' || cs.display === 'inline') {
          hd.style.setProperty('display', 'flex', 'important');
          hd.style.setProperty('align-items', 'center', 'important');
          hd.style.setProperty('gap', '6px', 'important');
          hd.style.setProperty('flex-wrap', 'nowrap', 'important');
        }
        function mkBtn(id, label, glyph, target) {
          var b = document.createElement('button');
          b.type = 'button'; b.id = id; b.setAttribute('aria-label', label); b.title = label;
          b.textContent = glyph;
          b.addEventListener('click', function () {
            var t = document.getElementById(target);
            if (t) t.click();
          });
          return b;
        }
        /* زر الألوان الأصلي يحمل شعار الموقع الصحيح من ملف Sami A11y؛ ننقله للشريط بدل إنشاء زر مكرر غير موصول. */
        placeA11y();
        var bg = document.getElementById('burger');
        if (bg) bar.appendChild(bg);
        var sh = document.getElementById('shbtn');
        var gl = bar.querySelector('.sami-headbar-lang');
        if (sh) { if (gl) bar.insertBefore(sh, gl); else bar.appendChild(sh); }
        var radio = null;
        [].slice.call(hd.querySelectorAll('a,button')).forEach(function (el) {
          var t = (el.textContent || '').trim();
          if (!radio && /الإذاعة|Radio/i.test(t) && el !== sh) radio = el;
        });
        if (radio) {
          radio.classList.add('jq-radio-moved');
          var dr = document.getElementById('drawer');
          if (dr) {
            var link = document.createElement('a');
            link.href = radio.getAttribute('href') || radio.getAttribute('onclick') || '#';
            if (radio.getAttribute('href')) { link.href = radio.getAttribute('href'); }
            else { link.setAttribute('onclick', radio.getAttribute('onclick') || ''); link.href = 'javascript:void(0)'; }
            link.textContent = radio.textContent.trim() || 'الإذاعة';
            link.style.cssText = 'display:block;padding:14px 18px;font-size:17px;font-weight:700;color:inherit;text-decoration:none;border-bottom:1px solid rgba(0,0,0,.08)';
            dr.insertBefore(link, dr.firstChild);
          }
        }
        hd.insertBefore(bar, hd.querySelector('nav') || null);
        (function parkA11y(){
          try {
            var hr = hd.getBoundingClientRect();
            document.documentElement.style.setProperty('--sami-a11y-top', Math.round(hr.bottom + 12) + 'px');
          } catch (e) {}
        })();
        function park2(){
          try {
            /* ٢١ ديسمبر: زر الألوان/الوصول ثابت تحت الشمال، بعيد عن أزرار الهيدر */
            document.documentElement.style.setProperty('--sami-a11y-top', 'auto');
            var a = document.querySelector('sami-a11y');
            if (a) {
              a.style.setProperty('--sami-a11y-top', 'auto', 'important');
              a.style.setProperty('inset-block-start', 'auto', 'important');
              a.style.setProperty('top', 'auto', 'important');
              a.style.setProperty('bottom', '12px', 'important');
              a.style.setProperty('inset-block-end', '12px', 'important');
              a.style.setProperty('left', '12px', 'important');
              a.style.setProperty('inset-inline-start', '12px', 'important');
              a.style.setProperty('right', 'auto', 'important');
              a.style.setProperty('inset-inline-end', 'auto', 'important');
            }
          } catch (e) {}
        }
        [300, 900, 1800, 3000].forEach(function (t) { setTimeout(park2, t); });
        window.addEventListener('resize', park2);

        function alignCol(){
          try{
            var left=null,right=null;
            var m=document.querySelector('main');
            if(m){
              var mr=m.getBoundingClientRect(), cs=getComputedStyle(m);
              if(mr.width>120){
                var pl=parseFloat(cs.paddingLeft)||0, pr=parseFloat(cs.paddingRight)||0;
                left=mr.left+pl; right=mr.right-pr;
              }
            }
            if(left===null){
              var col=document.querySelector('section#home .shelf')||document.querySelector('main .card');
              if(col){var cr=col.getBoundingClientRect(); if(cr.width>120){left=cr.left;right=cr.right;}}
            }
            if(left===null) return;
            hd.style.setProperty('box-sizing','border-box','important');
            hd.style.setProperty('max-width','100%','important');
            hd.style.setProperty('padding-left',Math.round(left)+'px','important');
            hd.style.setProperty('padding-right',Math.round(window.innerWidth-right)+'px','important');
          }catch(e){}
        }
        alignCol();
        [250,800,1600,3000,5000].forEach(function(t){setTimeout(alignCol,t);});
        window.addEventListener('resize',alignCol);
      }
    } catch (e) {}
    var lb = bar.querySelector('.sami-headbar-lang');
    if (!lb) {
      var apk0 = bar.querySelector('.sami-headbar-apk');
      if (apk0) apk0.addEventListener('click', function () {
        try { fetch('https://sami-stats.samisaleh875.workers.dev/dl?site=' + SITE + '&f=' + encodeURIComponent(APK.split('/').pop()), { method: 'POST', keepalive: true }); } catch (e) {}
      });
      return;
    }
    var LCLICK = (me && me.getAttribute('data-langclick')) || '';
    lb.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (LCLICK) {
        var t = null;
        try { t = document.querySelector(LCLICK); } catch (e) {}
        if (t && t.tagName === 'SELECT') {
          var h2 = '<div class="t">' + T[2] + '</div>';
          for (var oi = 0; oi < t.options.length; oi++) {
            var o = t.options[oi];
            h2 += '<a role="menuitem" href="#" data-ix="' + oi + '"' + (o.value === t.value ? ' class="cur"' : '') + '>' + ((o.textContent || o.value).trim()) + '</a>';
          }
          menu.innerHTML = h2;
          menu.querySelectorAll('a[data-ix]').forEach(function (a) {
            a.addEventListener('click', function (ev2) {
              ev2.preventDefault();
              var o2 = t.options[Number(a.getAttribute('data-ix'))];
              if (!o2) return;
              t.value = o2.value;
              t.dispatchEvent(new Event('change', { bubbles: true }));
              menu.classList.remove('on');
            });
          });
          toggle(menu);
          return;
        }
        if (t) { t.click(); return; }
      }
      var items = collect();
      if (!items.length) { location.href = '/'; return; }
      var html = '<div class="t">' + T[2] + '</div>';
      items.forEach(function (it) {
        html += '<a role="menuitem" href="' + it.href + '"' + (it.cur ? ' class="cur" aria-current="true"' : '') + '>' + it.label + '</a>';
      });
      menu.innerHTML = html;
      toggle(menu);
    });
    document.addEventListener('click', function (ev) {
      if (!menu.contains(ev.target) && !bar.contains(ev.target)) menu.classList.remove('on');
    });

    try {
      var inp = document.querySelector('input[type="search"],input[placeholder]');
      if (inp) {
        var holder = inp.closest('form') || inp.parentElement;
        for (var hi = 0; holder && hi < 3; hi++) {
          var hr = holder.getBoundingClientRect();
          if (hr.top < 90 && hr.width > 60) {
            var curM = parseFloat(getComputedStyle(holder).marginLeft) || 0;
            if (curM < 100 && window.innerWidth >= 720) holder.style.marginLeft = '120px';
            break;
          }
          holder = holder.parentElement;
        }
      }
    } catch (e) {}
    try {
      var hdr = document.querySelector('header');
      if (hdr) {
        var inner = (hdr.firstElementChild && hdr.firstElementChild.children.length > 1) ? hdr.firstElementChild : hdr;
        var cur = parseFloat(getComputedStyle(inner).paddingLeft) || 0;
        var need = a11y ? 168 : 112;
        if (cur < need - 4 && window.innerWidth >= 720) inner.style.paddingLeft = need + 'px';
      }
    } catch (e) {}

    var apk = bar.querySelector('.sami-headbar-apk');
    if (apk) apk.addEventListener('click', function () {
      try { fetch('https://sami-stats.samisaleh875.workers.dev/dl?site=' + SITE + '&f=' + encodeURIComponent(APK.split('/').pop()), { method: 'POST', keepalive: true }); } catch (e) {}
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
  function rehide() {
    if (!HIDE) return;
    HIDE.split(',').forEach(function (sel) {
      sel = sel.trim(); if (!sel) return;
      try { document.querySelectorAll(sel).forEach(function (el) { el.style.setProperty('display', 'none', 'important'); }); } catch (e) {}
    });
  }
  [600, 1500, 3000, 6000, 10000].forEach(function (t) { setTimeout(rehide, t); });
  try {
    new MutationObserver(function () { rehide(); }).observe(document.body, { childList: true, subtree: true });
  } catch (e) {}

  function killFloatingArrows(){
    try {
      var glyphs = { '↑':1, '↓':1, '›':1, '‹':1, '→':1, '←':1, '«':1, '»':1 };
      document.querySelectorAll('body *').forEach(function (e) {
        var cs = getComputedStyle(e);
        if (cs.position !== 'fixed') return;
        var t = (e.textContent || '').trim();
        if (glyphs[t] && t.length <= 2) e.style.setProperty('display', 'none', 'important');
      });
    } catch (e) {}
  }
  killFloatingArrows();
  setInterval(killFloatingArrows, 2500);
  function samiFadeOnScroll(){
    return; /* الشريط مش عايم — مفيش داعي يختفي مع السكرول */
    try{
      var bar=document.querySelector('.sami-headbar'); if(!bar) return;
      bar.style.transition='opacity .18s ease, transform .2s ease';
      var last=window.pageYOffset||0;
      window.addEventListener('scroll', function(){
        var y=window.pageYOffset||0;
        if(y>150 && y>last){ bar.style.opacity='0'; bar.style.transform='translateY(-140%)'; bar.style.pointerEvents='none'; }
        else { bar.style.opacity='1'; bar.style.transform='translateY(0)'; bar.style.pointerEvents='auto'; }
        last=y;
      }, {passive:true});
    }catch(e){}
  }
  function samiBootReserve(){
    samiReserveTop();
    samiFadeOnScroll();
    setTimeout(samiReserveTop, 400);
    setTimeout(samiReserveTop, 1500);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', samiBootReserve);
  else samiBootReserve();
  window.addEventListener('load', samiReserveTop);
})();
