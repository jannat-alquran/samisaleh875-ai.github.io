/* تثبيت التطبيق + مشاركته (مثل النسخة الحالية) */
(function () {
  'use strict';
  var T = function (k) { return window.QI ? QI.t(k) : k; };
  var deferred = null;
  function toast(msg) {
    var d = document.createElement('div');
    d.className = 'toast'; d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(function () { d.classList.add('on'); }, 20);
    setTimeout(function () { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 300); }, 2200);
  }
  function init() {
    var ib = document.getElementById('installBtn'), sb = document.getElementById('shareBtn');
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
    if (ib) ib.addEventListener('click', function () {
      if (deferred) { deferred.prompt(); deferred = null; return; }
      toast(T('installHint'));
    });
    if (sb) sb.addEventListener('click', function () {
      var url = location.origin + location.pathname;
      var data = { title: document.title, url: url };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { toast(T('shareCopied')); }).catch(function () { toast(url); }); return; }
      toast(url);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
/* ===== كارت أول تشغيل: إذن الإشعارات + الموقع + استثناء البطارية ===== */
(function () {
  'use strict';
  var L = function (a, e) { return (window.QI && QI.lang && QI.lang !== 'ar') ? e : a; };
  var SVG = {
    bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.2L4.4 16h15.2L18 12.2V9a6 6 0 0 0-6-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.6 19a2.4 2.4 0 0 0 4.8 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    bat: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="15" height="10" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M20 10.5v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6.5 12h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };
  var inApp = /;\s*wv\)/i.test(navigator.userAgent);
  function ask() {
    try { if (typeof Notification !== 'undefined' && Notification.permission === 'default' && Notification.requestPermission) Notification.requestPermission().catch(function () {}); } catch (e) {}
    try { if (navigator.geolocation) navigator.geolocation.getCurrentPosition(function () {}, function () {}, { timeout: 8000 }); } catch (e) {}
  }
  function build() {
    if (localStorage.getItem('fr_v1')) return;
    var w = document.createElement('div');
    w.className = 'frwrap'; w.id = 'frCard';
    w.innerHTML =
      '<div class="frcard" role="dialog" aria-modal="true" aria-labelledby="frTitle">' +
        '<h2 class="frt" id="frTitle">' + L('قبل ما تبدأ', 'Before you start') + '</h2>' +
        '<div class="frrow"><span class="fric">' + SVG.bell + '</span><p>' +
          L('الإشعارات: اسمح بها حتى يصل إليك تنبيه الصلاة في وقته.', 'Notifications: allow them so prayer alerts reach you on time.') + '</p></div>' +
        '<div class="frrow"><span class="fric">' + SVG.pin + '</span><p>' +
          L('الموقع: اسمح به حتى تُحسب المواقيت والقبلة لمكانك.', 'Location: allow it so times and qibla are calculated for where you are.') + '</p></div>' +
        (inApp ? '<div class="frrow frbat"><span class="fric">' + SVG.bat + '</span><p>' +
          L('البطارية: من إعدادات أندرويد اعمل استثناء للتطبيق من تحسين البطارية، وإلا التنبيه بيتأخر.', 'Battery: in Android settings, exempt the app from battery optimisation, or alerts arrive late.') + '</p></div>' : '') +
        '<button class="frb" id="frOk" type="button">' + L('تمام', 'Got it') + '</button>' +
        '<button class="frmore" id="frMore" type="button">' + L('ما الغرض من هذا؟', 'What is this for?') + '</button>' +
      '</div>';
    document.body.appendChild(w);
    function close() {
      w.classList.remove('on');
      setTimeout(function () { w.remove(); }, 220);
      try { window.__frDone = true; } catch (e) {}
    }
    var ok = w.querySelector('#frOk');
    ok.addEventListener('click', function () {
      try { localStorage.setItem('fr_v1', '1'); localStorage.setItem('qapp2.guide.v1', '1'); } catch (e) {}
      close();
      ask();
    });
    var more = w.querySelector('#frMore');
    if (more) more.addEventListener('click', function () {
      try { localStorage.setItem('fr_v1', '1'); localStorage.setItem('qapp2.guide.v1', 'pending'); } catch (e) {}
      close();
      ask();
      setTimeout(function () { try { if (window.qGuideShow) window.qGuideShow(); } catch (e) {} }, 260);
    });
    setTimeout(function () { w.classList.add('on'); }, 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 900); });
  else setTimeout(build, 900);

  /* ===== التفسير: تنبيه واضح إن النص عربي في الوضع الإنجليزي ===== */
  function tafBanner() {
    var box = document.getElementById('tafSheet');
    if (!box) return;
    var ar = !(window.QI && QI.lang && QI.lang !== 'ar');
    var old = box.querySelector('.tafLang');
    if (ar) { if (old) old.remove(); return; }
    if (old) return;
    var d = document.createElement('p');
    d.className = 'tafLang';
    d.textContent = 'The commentary below is available in Arabic only.';
    var anchor = box.querySelector('#tafText');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(d, anchor);
  }
  document.addEventListener('qi18n', function () { setTimeout(tafBanner, 30); });
  document.addEventListener('qi18n-late', function () { setTimeout(tafBanner, 30); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tafBanner); else tafBanner();
})();
