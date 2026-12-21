/* عدّاد ثابت: بيقرا /counters.json من نفس الموقع — مفيش Workers ولا Functions.
   لو الملف مش موجود أو مفيهوش أرقام، بيسيب الرقم اللي في الصفحة زي ما هو (مفيش تصفير). */
(function () {
  var V = null, T = null, D = null, UPD = null, EL = null;
  function A(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function find() { return document.getElementById('sami-counter') || document.querySelector('.sami-counts'); }
  function stamp(iso) {
    try {
      var d = iso ? new Date(iso) : new Date();
      return A(('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2));
    } catch (e) { return null; }
  }
  function apply() {
    var el = find(); if (!el) return;
    if (el !== EL) { EL = el; }
    var bs = el.querySelectorAll('b');
    if (bs[0] && V !== null) bs[0].textContent = A(V);
    if (bs[1] && T !== null) bs[1].textContent = A(T);
    if (bs[2] && D !== null) bs[2].textContent = A(D);
    if (UPD) {
      var s = el.querySelector('.sami-upd');
      var tx = '· آخر تحديث ' + UPD;
      if (!s) { s = document.createElement('span'); s.className = 'sep sami-upd'; s.setAttribute('dir', 'rtl'); el.appendChild(s); }
      if (s.textContent !== tx) s.textContent = tx;
    }
  }
  function wait(n) { if (find()) { apply(); return; } if (n > 0) setTimeout(function () { wait(n - 1); }, 300); }
  try {
    fetch('/counters.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      if (typeof d.total === 'number' && d.total > 0) V = d.total;
      if (typeof d.today === 'number' && d.today > 0) T = d.today;
      if (typeof d.dl === 'number' && d.dl > 0) D = d.dl;
      UPD = stamp(d.updated);
      apply();
    }).catch(function () {});
  } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { wait(120); }); else wait(120);
  window.addEventListener('load', function () { setTimeout(apply, 1500); setTimeout(apply, 5000); });
})();
