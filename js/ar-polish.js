/* تحسينات عربية: إخراج زرار «وضع كبير» من الفلوت + تاريخ هجري صحيح. ممنوع لمس أي section */
(function () {
  function unfloat() {
    ['#bm-bar'].forEach(function (sel) { /* sami-a11y مش هنا: زرار الوصولية لازم يفضل ثابت في الشاشة */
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

  function pins() {
    var shelf = document.getElementById('pinshelf');
    if (!shelf) return;
    var n;
    if (typeof window.pinGet === 'function') { n = window.pinGet().length; }
    else {
      var row = document.getElementById('pinsrow');
      n = row ? [].slice.call(row.children).filter(function (c) { var b = c.getBoundingClientRect(); return b.width > 4 && b.height > 4; }).length : 0;
    }
    if (n === 0) { if (shelf.style.display !== 'none') shelf.style.display = 'none'; }
    else if (shelf.style.display === 'none') { shelf.style.display = ''; }
  }
  function run() { unfloat(); hijri(); pins(); }
  run();
  [400, 1200, 2500, 4000].forEach(function (t) { setTimeout(run, t); });
  try { new MutationObserver(function () { unfloat(); hijri(); pins(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setInterval(pins, 1500);
})();
