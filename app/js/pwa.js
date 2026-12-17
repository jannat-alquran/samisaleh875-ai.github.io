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
