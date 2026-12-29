/* زر «رجوع» لموقع جنة: يرجع لكارت القسم في الرئيسية */
(function(){
  'use strict';
  try{
    if(location.hostname!=='samisaleh875-ai.github.io') return;
    var seg=location.pathname.split('/').filter(Boolean);
    if(!seg.length) return;
    var id=seg[0].replace(/\.html$/,'');
    if(!id) return;
    var st=document.createElement('style');
    st.textContent='.sh-back{display:inline-flex!important;align-items:center!important;gap:6px!important;height:44px!important;padding:0 14px!important;margin:0 8px 0 0!important;border-radius:12px!important;border:1px solid rgba(255,255,255,.55)!important;background:rgba(255,255,255,.2)!important;color:#fff!important;font:700 17px/1 "Noto Naskh Arabic",Tahoma,sans-serif!important;text-decoration:none!important;white-space:nowrap!important}.sh-back-top{height:auto!important;margin:12px 14px 0!important;border:1.5px solid #0e7490!important;background:#fff!important;color:#0a5b73!important;padding:9px 16px!important;font:700 16px/1 "Noto Naskh Arabic",Tahoma,sans-serif!important}';
    (document.head||document.documentElement).appendChild(st);
    function put(){
      if(document.querySelector('.sh-back')) return;
      var a=document.createElement('a');
      a.className='sh-back';
      a.href='https://samisaleh875-ai.github.io/#'+id;
      a.textContent='→ رجوع';
      a.setAttribute('aria-label','رجوع إلى الرئيسية');
      var host=document.querySelector('.sh-tools')||document.querySelector('header .wrap')||document.querySelector('header');
      if(host){
        if(host.className.indexOf('sh-tools')>-1) host.appendChild(a); else host.insertBefore(a,host.firstChild);
      } else if(document.body){
        a.className='sh-back sh-back-top';
        document.body.insertBefore(a,document.body.firstChild);
      }
    }
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',put); else put();
    setTimeout(put,800);
  }catch(e){}
})();

/* © سامي صالح — هيدر موحّد v1
   مكوّن واحد لكل المواقع: يمين = أيقونة الموقع ٤٠×٤٠ + اسمه · شمال = ٣ أزرار أيقونات (الألوان، اللغات، تثبيت التطبيق).
   مفيش أي عنصر عائم. زرار الألوان بيفتح لوحة sami-colors.js.
   سمات: data-site · data-name · data-icon · data-lang (رابط صفحة اللغات) · data-install (رابط/ملف التطبيق) */
(function () {
  'use strict';
  if (window.__samiHeader) return;
  window.__samiHeader = 1;
  var me = document.currentScript || document.querySelector('script[src*="sami-header.js"]');
  function at(k) { return (me && me.getAttribute(k)) || ''; }
  var SITE = at('data-site') || (location.hostname.split('.')[0] || 'site');
  var ICON = at('data-icon') || ('/brand/' + SITE + '-v1/icon-192.png');
  var NAME = at('data-name') || '';
  var LANG = at('data-lang');
  var INSTALL = at('data-install');
  var HIDE = at('data-hide');
  var MOUNT = at('data-mount');
  var INFO = { install: '', lang: '', colors: '', header: '' };

  var CSS = ''
    + '.sh-tools{display:inline-flex;flex-direction:row;align-items:center;gap:8px;direction:rtl;flex:0 0 auto;margin:0 0 0 6px;padding:0;list-style:none}'
    + '.sh-tools>*{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;'
    + 'border-radius:12px!important;border:1px solid rgba(255,255,255,.42)!important;background:rgba(255,255,255,.16)!important;color:#fff!important;padding:0!important;margin:0!important;cursor:pointer!important;'
    + 'box-shadow:none!important;text-decoration:none!important;line-height:1!important}'
    + '.sh-tools>*:hover,.sh-tools>*:focus-visible{background:rgba(255,255,255,.3)!important}'
    + '.sh-tools svg{width:22px!important;height:22px!important;fill:none!important;stroke:currentColor!important;stroke-width:1.9!important;stroke-linecap:round!important;stroke-linejoin:round!important}'
    + '.sh-tools svg *{fill:none!important;stroke:currentColor!important}'
    + '.sh-brand{display:inline-flex!important;align-items:center!important;gap:10px!important;min-width:0!important;flex:0 0 auto!important}'
    + '.sh-brand img{width:40px!important;height:40px!important;min-width:40px!important;border-radius:10px!important;object-fit:cover!important;display:block!important;border:1px solid rgba(255,255,255,.5)!important;background:#fff!important}'
    + '.sh-brand b{font-size:21px!important;font-weight:800!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'
    + '@media(max-width:600px){.sh-brand b{font-size:17px!important}.sh-tools>*{width:44px!important;height:44px!important}}'
    + '.sh-toast{position:fixed;z-index:2147483602;inset-inline-start:50%;transform:translateX(-50%);bottom:24px;background:#14202b;color:#fff;padding:12px 18px;border-radius:12px;font-size:15px;line-height:1.6;max-width:calc(100vw - 32px);box-shadow:0 8px 26px rgba(0,0,0,.35);direction:rtl;text-align:right}'
    + '.sh-toast[hidden]{display:none}'
    + 'header.sh-sticky,header.site,header.topbar,.site-header{position:sticky!important;top:0!important;z-index:900!important}';
  var st = document.createElement('style'); st.id = 'sami-header-css'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  var IC = {
    colors: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="9.6" r="1.25"/><circle cx="15" cy="9.6" r="1.25"/><circle cx="9.6" cy="15" r="1.25"/><circle cx="14.6" cy="15" r="1.25"/></svg>',
    lang: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/></svg>',
    install: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v11"/><path d="M8 11l4 4 4-4"/><path d="M4.5 18.5h15"/></svg>'
  };

  function pickHeader() {
    var sels = ['header .wrap', 'header.site > .wrap', '.site-header .wrap', 'header.topbar .wrap', 'header .bar', 'header.site', '.site-header', 'header'];
    for (var i = 0; i < sels.length; i++) {
      var el = document.querySelector(sels[i]);
      if (el) return el;
    }
    return null;
  }

  function ensureBrand(host) {
    var b = host.querySelector('.sh-brand');
    if (b) return b;
    var old = host.querySelector('.brand') || host.querySelector('h1');
    b = document.createElement('div'); b.className = 'sh-brand';
    var img = document.createElement('img'); img.src = ICON; img.alt = ''; img.width = 40; img.height = 40;
    img.onerror = function () { this.style.visibility = 'hidden'; };
    var nm = NAME;
    if (!nm) {
      var h = host.querySelector('h1, .brand h1, .brand h2');
      nm = (h && h.textContent.trim()) || document.title || SITE;
    }
    var t = document.createElement('b'); t.textContent = nm;
    b.appendChild(img); b.appendChild(t);
    if (old && old !== host) {
      if (old.classList && old.classList.contains('brand')) {
        old.insertBefore(b, old.firstChild);
        var inner = old.querySelector('img');
        if (inner) inner.style.display = 'none';
        return b;
      }
      old.parentNode.insertBefore(b, old);
      old.style.display = 'none';
      INFO.header = 'replaced';
      return b;
    }
    host.insertBefore(b, host.firstChild);
    return b;
  }

  function toast(msg) {
    var t = document.querySelector('.sh-toast');
    if (!t) { t = document.createElement('div'); t.className = 'sh-toast'; t.hidden = true; document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false;
    clearTimeout(t.__tm); t.__tm = setTimeout(function () { t.hidden = true; }, 6000);
  }

  function hasManifest() { return !!document.querySelector('link[rel="manifest"]'); }

  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; });

  function build() {
    var host = pickHeader();
    if (!host) { INFO.header = 'none'; return; }
    host.classList.add('sh-sticky');
    ensureBrand(host);

    var tools = document.createElement('div');
    tools.className = 'sh-tools';

    // ١) الألوان
    var existing = null;
    try { if (MOUNT) existing = document.querySelector(MOUNT); } catch (e) { existing = null; }
    if (!existing) {
    var cbtn = document.createElement('button');
    cbtn.type = 'button'; cbtn.setAttribute('data-sami-colors', '1');
    cbtn.setAttribute('aria-label', 'لون الموقع والوضع الليلي'); cbtn.title = 'الألوان';
    cbtn.innerHTML = IC.colors;
    cbtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (window.SamiColors) window.SamiColors.toggle();
    });
    INFO.colors = window.SamiColors ? 'ok' : 'no-colors-js';
    tools.appendChild(cbtn);
    } else {
      existing.setAttribute('aria-label', 'لون الموقع والوضع الليلي');
      existing.title = 'الألوان';
      tools.appendChild(existing);
      INFO.colors = 'mounted';
    }

    // ٢) اللغات
    if (LANG) {
      var l = document.createElement('a');
      l.href = LANG; l.setAttribute('aria-label', 'اللغات'); l.title = 'اللغات'; l.innerHTML = IC.lang;
      tools.appendChild(l); INFO.lang = LANG;
    } else { INFO.lang = 'none'; }

    // ٣) تثبيت التطبيق
    var canInstall = hasManifest() || !!INSTALL;
    if (canInstall) {
      var ib = document.createElement('button');
      ib.type = 'button'; ib.setAttribute('aria-label', 'تثبيت التطبيق'); ib.title = 'تثبيت التطبيق'; ib.innerHTML = IC.install;
      ib.addEventListener('click', function (e) {
        e.stopPropagation();
        if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; return; }
        if (INSTALL) { location.href = INSTALL; return; }
        toast('لتثبيت التطبيق: من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».');
      });
      tools.appendChild(ib);
      INFO.install = deferredPrompt ? 'prompt-ready' : (INSTALL ? 'link' : 'manifest');
    } else { INFO.install = 'no-manifest'; }

    host.appendChild(tools);
    if (HIDE) {
      HIDE.split(',').forEach(function (id) {
        var el = document.getElementById(id.trim());
        if (el) el.style.display = 'none';
      });
    }
    document.documentElement.setAttribute('data-sami-header', '1');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
  window.__samiHeaderInfo = INFO;
})();
