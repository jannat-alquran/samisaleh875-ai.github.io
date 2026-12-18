/*! Sami install-as-app — v1
 * Adds "install on Android / install on computer" to any of Sami's sites.
 * Usage:
 *   <link rel="stylesheet" href="/install-app.css">
 *   <script>window.SAMI_INSTALL={name:'ندى',apk:'/download/latest.apk',manifest:'/web/manifest.webmanifest',sw:'/web/sw.js'}</script>
 *   <script src="/install-app.js"></script>
 *   <div id="install"></div><script>SamiInstall.mount('#install')</script>
 *   or SamiInstall.auto()  /  SamiInstall.open()
 */
(function (w, d) {
  'use strict';
  var cfg = w.SAMI_INSTALL || {};
  var NAME = cfg.name || 'التطبيق';
  var APK = cfg.apk || '';
  var MANIFEST = cfg.manifest || '';
  var SW = cfg.sw || '';
  var IOS = cfg.ios !== false;
  var WEB = cfg.web || '';

  var ua = navigator.userAgent || '';
  var isAndroid = /Android/i.test(ua);
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1);
  var installed = (w.matchMedia && w.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var deferred = null;
  var mounts = [];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function k(s) { return '<span class="si-k">' + esc(s) + '</span>'; }

  /* ---------- markup ---------- */
  function chromeSteps() {
    return '<details class="si-br" open><summary>التثبيت على الكمبيوتر (كروم)</summary>' +
      '<ol class="si-steps">' +
      '<li>افتح الموقع في كروم.</li>' +
      '<li>دوس على النقط التلاتة <span class="si-k">\u22ee</span> اللي فوق على اليمين.</li>' +
      '<li>اختار <span class="si-k">\u0623\u062f\u0648\u0627\u062a \u0623\u062e\u0631\u0649</span> \u2190 <span class="si-k">\u0625\u0646\u0634\u0627\u0621 \u0627\u062e\u062a\u0635\u0627\u0631</span>.</li>' +
      '<li>\u0639\u0644\u0651\u0645 \u0639\u0644\u0649 <span class="si-k">\u0641\u062a\u062d \u0643\u0646\u0627\u0641\u0630\u0629</span> \u0648\u0627\u0636\u063a\u0637 <span class="si-k">\u0625\u0646\u0634\u0627\u0621</span>.</li>' +
      '</ol>' +
      '<p class="si-foot">\u0627\u0644\u0646\u062a\u064a\u062c\u0629: \u0623\u064a\u0642\u0648\u0646\u0629 \u0639\u0644\u0649 \u0633\u0637\u062d \u0627\u0644\u0645\u0643\u062a\u0628 \u062a\u0641\u062a\u062d \u0641\u064a \u0646\u0627\u0641\u0630\u0629 \u0644\u0648\u062d\u062f\u0647\u0627\u060c \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u0645\u0644\u0641 \u062a\u0646\u0632\u064a\u0644.</p></details>';
  }
  function newChromeSteps() {
    return '<details class="si-br"><summary>\u0643\u0631\u0648\u0645 \u062c\u062f\u064a\u062f</summary>' +
      '<ol class="si-steps">' +
      '<li>\u062f\u0648\u0633 \u0639\u0644\u0649 <span class="si-k">\u22ee</span> \u2190 <span class="si-k">\u0628\u062b \u0648\u062d\u0641\u0638 \u0648\u0645\u0634\u0627\u0631\u0643\u0629</span>.</li>' +
      '<li>\u0627\u062e\u062a\u0627\u0631 <span class="si-k">\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u0635\u0641\u062d\u0629 \u0643\u062a\u0637\u0628\u064a\u0642</span> \u2190 <span class="si-k">\u062a\u062b\u0628\u064a\u062a</span>.</li>' +
      '</ol></details>';
  }
  function edgeSteps() {
    return '<details class="si-br"><summary>\u0639\u0646\u062f\u0643 \u0625\u064a\u062f\u062c\u061f</summary>' +
      '<ol class="si-steps">' +
      '<li>\u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0648\u0642\u0639 \u0641\u064a \u0625\u064a\u062f\u062c.</li>' +
      '<li>\u062f\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0646\u0642\u0637 \u0627\u0644\u062a\u0644\u0627\u062a\u0629 <span class="si-k">\u22ef</span> \u0641\u0648\u0642 \u0639\u0644\u0649 \u0627\u0644\u064a\u0645\u064a\u0646.</li>' +
      '<li>\u0627\u062e\u062a\u0627\u0631 <span class="si-k">\u0627\u0644\u062a\u0637\u0628\u064a\u0642\u0627\u062a</span> \u2190 <span class="si-k">\u062a\u062b\u0628\u064a\u062a \u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639 \u0643\u062a\u0637\u0628\u064a\u0642</span>.</li>' +
      '<li>\u0627\u0636\u063a\u0637 <span class="si-k">\u062a\u062b\u0628\u064a\u062a</span>.</li>' +
      '</ol></details>';
  }
  function androidBody() {
    var h = '';
    if (APK) {
      h += '<a class="si-btn" href="' + esc(APK) + '" download>حمّل تطبيق أندرويد</a>';
      h += '<p class="si-hint">لما تفتح الملف، لو ظهر تحذير اختار «السماح من هذا المصدر» وبعدين «تثبيت». التطبيق بعد كده بيفتح من أيقونته على طول.</p>';
    }
    h += '<p class="si-hint">على أندرويد تقدر كمان تثبّت الموقع نفسه من كروم: ' + k('⋮') + ' ← ' + k('تثبيت التطبيق') + ' أو ' + k('إضافة إلى الشاشة الرئيسية') + '.</p>';
    return h;
  }
  function desktopBody() {
    var h = '';
    if (installed) {
      h += '<p class="si-ok"><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg> ' + esc(NAME) + ' متثبّت عندك على الجهاز — افتحه من أيقونته على سطح المكتب.</p>';
    } else if (deferred) {
      h += '<button class="si-btn" type="button" data-si-prompt>ثبّت ' + esc(NAME) + ' على ' + (isAndroid || isIOS ? 'جهازك' : 'الكمبيوتر') + '</button>';
      h += '<p class="si-hint">هيتعمل أيقونة على سطح المكتب وفي قائمة ابدأ، وتفتح في نافذة لوحدها زي أي برنامج.</p>';
    }
    if (WEB) h += '<a class="si-btn ghost" href="' + esc(WEB) + '">افتح ' + esc(NAME) + ' في المتصفح الأول</a>';
    h += '<p class="si-hint warn">الكمبيوتر مفيش ليه ملف تنزيل خالص — مش أبك ومش أي حاجة تتحمّل. بتثبّت الموقع نفسه كتطبيق من المتصفح، مرة واحدة بس: أيقونة على سطح المكتب وتفتح في نافذة لوحدها. بيشتغل على ويندوز ٧ و١٠ و١١ وماك.</p>';
    h += chromeSteps() + newChromeSteps() + edgeSteps();
    h += '<p class="si-foot">بعد التثبيت: الأيقونة على سطح المكتب، والنافذة من غير شريط عنوان، والتحديثات بتيجي لوحدها أول ما تفتح — مفيش تحديث تنزّله بإيدك.</p>';
    return h;
  }
  function iosBody() {
    return '<ol class="si-steps">' +
      '<li>افتح الموقع في ' + k('سفاري') + '.</li>' +
      '<li>دوس على زر المشاركة (المربع اللي فيه سهم طالع).</li>' +
      '<li>اختار ' + k('إضافة إلى الشاشة الرئيسية') + ' ← ' + k('إضافة') + '.</li>' +
      '</ol><p class="si-foot">الأيقونة هتظهر على الشاشة الرئيسية وتفتح بشكل تطبيق.</p>';
  }

  function cardHTML() {
    var tabs = [['android', 'أندرويد'], ['desktop', 'كمبيوتر']];
    if (IOS) tabs.push(['ios', 'آيفون']);
    var t = tabs.map(function (x) { return '<button class="si-tab" type="button" role="tab" data-si-tab="' + x[0] + '" aria-selected="false">' + x[1] + '</button>'; }).join('');
    return '<div class="si-h"><span class="si-ic">⤓</span><div><b>ثبّت ' + esc(NAME) + ' على جهازك</b>' +
      '<small>نسخة للموبايل ونسخة للكمبيوتر</small></div></div>' +
      '<div class="si-tabs" role="tablist">' + t + '</div><div class="si-body" role="tabpanel"></div>';
  }

  function defaultTab() {
    if (installed) return 'desktop';
    if (isAndroid) return 'android';
    if (isIOS) return 'ios';
    return 'desktop';
  }

  function paint(card) {
    var tab = card.__siTab || defaultTab();
    var body = card.querySelector('.si-body');
    card.querySelectorAll('[data-si-tab]').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-si-tab') === tab ? 'true' : 'false');
    });
    body.innerHTML = tab === 'android' ? androidBody() : tab === 'ios' ? iosBody() : desktopBody();
    var p = body.querySelector('[data-si-prompt]');
    if (p) p.addEventListener('click', promptInstall);
  }

  function wire(card) {
    card.querySelectorAll('[data-si-tab]').forEach(function (b) {
      b.addEventListener('click', function () { card.__siTab = b.getAttribute('data-si-tab'); paint(card); });
    });
    paint(card);
  }

  function promptInstall() {
    if (!deferred) return;
    var e = deferred;
    deferred = null;
    e.prompt();
    var done = function () { paintAll(); };
    if (e.userChoice && e.userChoice.then) e.userChoice.then(done, done); else done();
  }
  function paintAll() { mounts.forEach(function (c) { if (c.isConnected) paint(c); }); }

  /* ---------- public ---------- */
  function mount(target) {
    var host = typeof target === 'string' ? d.querySelector(target) : target;
    if (!host) return null;
    var card = d.createElement('div');
    card.className = 'si-card';
    card.innerHTML = cardHTML();
    host.appendChild(card);
    mounts.push(card);
    wire(card);
    return card;
  }

  function open() {
    if (d.querySelector('.si-sheet')) return;
    var sheet = d.createElement('div');
    sheet.className = 'si-sheet';
    sheet.innerHTML = '<div class="si-in"><button class="si-x" type="button" aria-label="إغلاق"><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg></button><div class="si-card"></div></div>';
    d.body.appendChild(sheet);
    var card = sheet.querySelector('.si-card');
    card.innerHTML = cardHTML();
    mounts.push(card);
    wire(card);
    function close() { sheet.remove(); mounts = mounts.filter(function (c) { return c !== card; }); d.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    sheet.addEventListener('click', function (e) { if (e.target === sheet || e.target.closest('.si-x')) close(); });
    d.addEventListener('keydown', onKey);
  }

  function auto() {
    if (d.querySelector('.si-fab')) return;
    var b = d.createElement('button');
    b.className = 'si-fab';
    b.type = 'button';
    b.innerHTML = '⤓ تثبيت التطبيق';
    b.style.cssText = 'position:fixed;inset-inline-start:14px;bottom:14px;z-index:9998;border:0;border-radius:999px;padding:12px 18px;font:inherit;font-size:16px;font-weight:700;color:#fff;background:linear-gradient(135deg,#4c2c92,#7a55d6);box-shadow:0 6px 18px rgba(58,38,110,.35);cursor:pointer';
    b.addEventListener('click', open);
    d.body.appendChild(b);
  }

  /* ---------- manifest + service worker ---------- */
  function ensureManifest() {
    if (!MANIFEST) return;
    var l = d.querySelector('link[rel="manifest"]');
    if (l) return;
    l = d.createElement('link'); l.rel = 'manifest'; l.href = MANIFEST; d.head.appendChild(l);
  }
  function ensureSW() {
    if (!SW || !('serviceWorker' in navigator)) return;
    w.addEventListener('load', function () {
      navigator.serviceWorker.register(SW).catch(function () {});
    });
  }

  w.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; paintAll(); });
  w.addEventListener('appinstalled', function () { deferred = null; installed = true; paintAll(); });

  ensureManifest(); ensureSW();
  function bindOpeners() {
    d.querySelectorAll('[data-si-open]').forEach(function (b) {
      if (b.__siBound) return;
      b.__siBound = true;
      b.addEventListener('click', function (e) { e.preventDefault(); open(); });
    });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', bindOpeners); else bindOpeners();

  w.SamiInstall = { version: '2', mount: mount, open: open, auto: auto, isInstalled: function () { return installed; }, canPrompt: function () { return !!deferred; } };
})(window, document);

/* عدّاد الزيارات والتحميلات — من sami-stats */
(function () {
  if (document.getElementById('sami-counter') || window.__samiCounterLoader) return;
  window.__samiCounterLoader = 1;
  var d = document.createElement('script');
  d.src = 'https://sami-stats.samisaleh875.workers.dev/c.js?site=jannat';
  d.async = true;
  (document.head || document.documentElement).appendChild(d);
})();
