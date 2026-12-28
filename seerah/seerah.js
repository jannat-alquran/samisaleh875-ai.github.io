/* قسم السيرة النبوية — بحث وتصفية، بلا مكتبات خارجية */
(function () {
  'use strict';
  var DIAC = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
  function norm(s) {
    s = (s || '').replace(DIAC, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
    return s.replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function init() {
    var q = document.getElementById('q');
    var items = [].slice.call(document.querySelectorAll('#list > *, .se-tl'));
    if (!items.length) return;
    var empty = document.getElementById('empty');
    var cnt = document.getElementById('cnt');
    var filters = [].slice.call(document.querySelectorAll('[data-filter]'));
    var state = {};
    filters.forEach(function (box) {
      var key = box.getAttribute('data-filter');
      state[key] = '';
      [].slice.call(box.querySelectorAll('.se-chip')).forEach(function (chip) {
        chip.addEventListener('click', function () {
          state[key] = chip.getAttribute('data-val') || '';
          [].slice.call(box.querySelectorAll('.se-chip')).forEach(function (c) {
            c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
          });
          apply();
        });
      });
    });
    function apply() {
      var term = norm(q ? q.value : '');
      var shown = 0;
      items.forEach(function (it) {
        var ok = true;
        Object.keys(state).forEach(function (k) {
          if (!state[k]) return;
          var v = it.getAttribute('data-' + k) || '';
          if (v !== state[k]) ok = false;
        });
        if (ok && term) {
          var hay = norm(it.getAttribute('data-text') || it.textContent);
          if (hay.indexOf(term) === -1) ok = false;
        }
        it.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
      if (cnt) cnt.textContent = 'المعروض: ' + arNum(shown) + ' من ' + arNum(items.length);
    }
    [].slice.call(document.querySelectorAll('.se-fbox')).forEach(function (box) {
      if (window.innerWidth < 620) box.removeAttribute('open');
    });
    if (q) q.addEventListener('input', apply);
    apply();
  }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
