/* تحسينات عربية: إخراج زرار «وضع كبير» من الفلوت + تاريخ هجري صحيح. ممنوع لمس أي section */
(function () {
  function unfloat() {
    ['#bm-bar', 'sami-a11y'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      if (getComputedStyle(el).position !== 'fixed') return;
      el.style.setProperty('position', 'static', 'important');
      el.style.setProperty('inset', 'auto', 'important');
      el.style.setProperty('margin', '10px auto', 'important');
      el.style.setProperty('z-index', 'auto', 'important');
      var dr = document.getElementById('drawer');
      if (dr) dr.insertBefore(el, dr.firstChild);
      else { var hd = document.querySelector('header'); if (hd && hd.parentNode) hd.parentNode.insertBefore(el, hd.nextSibling); }
    });
  }
  function hijri() {
    var out = null;
    try {
      out = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
    } catch (e) { return; }
    document.querySelectorAll('div,span,small,p').forEach(function (el) {
      if (el.children.length) return;
      var t = (el.textContent || '').trim();
      if (!t) return;
      if (/BC/.test(t) || (/[٠-٩]{2,}/.test(t) && /(January|February|March|April|May|June|July|August|September|October|November|December)/.test(t))) {
        el.textContent = out; el.setAttribute('dir', 'rtl');
      }
    });
  }
  function run() { unfloat(); hijri(); }
  run();
  [400, 1200, 2500, 4000].forEach(function (t) { setTimeout(run, t); });
  try { new MutationObserver(function () { unfloat(); hijri(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
