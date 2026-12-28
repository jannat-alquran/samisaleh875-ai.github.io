/* تحديث تلقائي: أي نسخة جديدة من sw.js تاخد المكان → الصفحة المفتوحة تعيد تحميل نفسها مرة واحدة.
   إعادة تحميل واحدة لكل تحميل صفحة، ومفيش إعادة تحميل عند أول زيارة (أول claim). */
(function () {
  if (!("serviceWorker" in navigator)) return;
  var sawController = !!navigator.serviceWorker.controller;
  var done = false;
  function reloadOnce() {
    if (done || window.__swReloaded) return;
    if (!sawController) { sawController = true; return; }
    done = true; window.__swReloaded = true;
    try { location.reload(); } catch (e) {}
  }
  try {
    navigator.serviceWorker.addEventListener("controllerchange", reloadOnce);
    navigator.serviceWorker.addEventListener("message", function (e) {
      if (e && e.data && (e.data.type === "sw-activated" || e.data.type === "sw-updated")) reloadOnce();
    });
    navigator.serviceWorker.ready.then(function (reg) {
      function watch(sw) {
        if (!sw) return;
        sw.addEventListener("statechange", function () {
          if (sw.state === "installed" && navigator.serviceWorker.controller) {
            try { sw.postMessage({ type: "skip-waiting" }); } catch (e) {}
          }
        });
      }
      if (reg.waiting && navigator.serviceWorker.controller) {
        try { reg.waiting.postMessage({ type: "skip-waiting" }); } catch (e) {}
      }
      watch(reg.installing);
      reg.addEventListener("updatefound", function () { watch(reg.installing); });
      /* ٢٨ ديسمبر: reg.update() ترجّع Promise، ولما تُنادى والتسجيل لسه بيتثبّت بترفض
         بـInvalidStateError — والرفض ده كان بيطلع خطأ غير معالج في الكونسول على كل صفحة.
         الحل: مانطلبش تحديث غير لما يكون فيه worker نشط، ونمسك الرفض صريح، ونعيد محاولة
         واحدة بعد ما التثبيت يستقر، ولو فشل تاني نسجّل تحذير بدل ما نبلعه. */
      var updating = false;
      function check() {
        if (updating || !reg.active) return;
        updating = true;
        var pr = null;
        try { pr = reg.update(); } catch (e) { updating = false; return; }
        if (!pr || typeof pr.then !== 'function') { updating = false; return; }
        pr.then(function () { updating = false; }, function (err) {
          updating = false;
          if (err && err.name === 'InvalidStateError') {
            setTimeout(function () {
              try { var p2 = reg.update(); if (p2 && p2.catch) p2.catch(function () {}); } catch (x) {}
            }, 5000);
            return;
          }
          try { console.warn('sw update failed: ' + (err && err.name ? err.name : err)); } catch (x) {}
        });
      }
      setTimeout(check, 1500);
      try { setInterval(check, 60000); } catch (e) {}
      document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
    }).catch(function () {});
  } catch (e) {}
})();
