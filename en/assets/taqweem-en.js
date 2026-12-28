/* English calendar page.
   The occasions, seasons and fasting datasets are still awaiting subject review
   for English publication, so their tabs are hidden here and one clear notice
   takes their place. Dates, month and year grids, the converter, the personal
   calendar and the settings all work in English. */
(function () {
  'use strict';
  if (document.documentElement.lang !== 'en') return;
  var HIDE = ['tab-events', 'tab-seasons', 'tab-plan', 'p-events', 'p-seasons', 'p-plan', 'mList', 'yTable'];
  var NOTE = '<p class="en-note" id="tqEnNote">The occasions, seasons and fasting plan are being reviewed for '
           + 'English publication. The dates, the month and year grids, the converter and the personal calendar '
           + 'all work here; the occasions list in Arabic is on <a href="https://samisaleh875-ai.github.io/taqweem/">'
           + 'the Arabic calendar page</a>.</p>';
  function hidePending() {
    var root = document.getElementById('tqToday');
    if (!root) return;
    var els = root.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length === 0 && /[\u0600-\u06FF]/.test(el.textContent || '')) el.style.display = 'none';
    }
  }
  function paint() {
    hidePending();
    HIDE.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    var soon = document.getElementById('tqSoon');
    if (soon) {
      var card = soon.closest ? soon.closest('.tq-card') : null;
      if (card) card.style.display = 'none';
    }
    var today = document.getElementById('p-today');
    if (today && !document.getElementById('tqEnNote')) {
      today.insertAdjacentHTML('afterbegin', NOTE);
    }
  }
  function start() {
    paint();
    try {
      var mo = new MutationObserver(paint);
      mo.observe(document.body, {childList: true, subtree: true});
      setTimeout(function () { mo.disconnect(); paint(); }, 8000);
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  setTimeout(paint, 1500); setTimeout(paint, 4000);
})();
