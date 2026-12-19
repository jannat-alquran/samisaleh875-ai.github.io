/* الوضع الإنجليزي لصفحات السور: واجهة إنجليزية + ترجمة بيكثال (ملكية عامة) تحت كل آية */
(function () {
  var lang = 'ar';
  try { lang = (localStorage.getItem('lg') || localStorage.getItem('jq_lang') || document.documentElement.lang || 'ar').slice(0, 2); } catch (e) {}
  if (lang !== 'en') return;
  var m = location.pathname.match(/\/surah\/(\d+)\.html/);
  if (!m) return;
  var S = +m[1];

  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  document.title = document.title.replace(/^سورة\s+/, 'Surah ');

  var nav = document.querySelector('.wrap > nav');
  if (nav) nav.innerHTML = '<a href="https://samisaleh875-ai.github.io/">Jannat Al-Quran</a> › <a href="https://samisaleh875-ai.github.io/quran/">The Quran</a> › <span id="enSuraName">Surah</span>';
  var h1 = document.querySelector('.wrap > h1');
  if (h1) h1.textContent = 'Surah';
  var meta = document.querySelector('.wrap > p.meta');
  if (meta) meta.textContent = '';
  var foot = document.querySelector('footer');
  if (foot) foot.textContent = 'Uthmani script, as in the printed mushaf — Jannat Al-Quran';
  document.querySelectorAll('.nav2 a').forEach(function (a, i) {
    var t = a.textContent.trim();
    var num = (t.match(/(\d+)/) || [])[1];
    a.textContent = (i === 0 ? '← ' : '') + (i === 1 ? 'Surah ' + (num || '') + ' →' : 'Surah ' + (num || ''));
  });

  document.querySelectorAll('a,button,summary').forEach(function (el) {
    var t = (el.textContent || '').trim();
    var map = {'كل روابطي':'All my links','كل روابطى':'All my links','روابطي':'My links','شارك':'Share','استمع':'Listen','إغلاق':'Close','التالي':'Next','السابق':'Previous','نسخ':'Copy','المزيد':'More'};
    if (map[t]) el.textContent = map[t];
  });
  var jqr = document.getElementById('jqr');
  if (jqr) {
    var go = jqr.querySelector('#jqg'), cl = jqr.querySelector('#jqx');
    if (go) go.textContent = go.textContent.replace(/[٠-٩]+/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }).replace('كمّل من آية', 'Continue from ayah');
    if (cl) cl.setAttribute('aria-label', 'Hide the continue bar');
  }

  fetch('https://api.alquran.cloud/v1/surah/' + S + '/en.pickthall')
    .then(function (r) { return r.json(); })
    .then(function (j) {
      var d = j && j.data; if (!d || !d.ayahs) return;
      var en = d.englishName || '';
      var nm = document.getElementById('enSuraName'); if (nm) nm.textContent = en;
      if (h1) h1.textContent = en;
      if (meta) meta.textContent = d.ayahs.length + ' verses · ' + (d.revelationType === 'Meccan' ? 'Meccan' : 'Medinan') + ' · Uthmani script';
      document.title = en + ' — Jannat Al-Quran';
      var credit = document.createElement('p');
      credit.className = 'en-credit';
      credit.style.cssText = 'font-size:12px;opacity:.75;margin:6px 0 14px;text-align:left;direction:ltr';
      credit.textContent = 'English translation: Marmaduke Pickthall (1930), public domain.';
      var main = document.querySelector('main');
      if (main) main.insertBefore(credit, main.firstChild);
      d.ayahs.forEach(function (a) {
        var el = document.getElementById('a' + a.numberInSurah);
        if (!el || !a.text) return;
        var p = document.createElement('p');
        p.className = 'en-ayah';
        p.setAttribute('dir', 'ltr');
        p.style.cssText = 'font-size:16px;font-weight:400;line-height:1.65;color:#334;margin:0 0 14px;padding:0 4px;text-align:left;font-family:system-ui,"Segoe UI",Tahoma,sans-serif';
        p.textContent = a.text + ' (' + a.numberInSurah + ')';
        if (el.parentNode) el.parentNode.insertBefore(p, el.nextSibling);
      });
    })
    .catch(function () {});
})();
