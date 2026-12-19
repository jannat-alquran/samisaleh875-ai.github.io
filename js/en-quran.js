/* الوضع الإنجليزي لصفحة فهرس القرآن: واجهة إنجليزية وأسماء السور بالإنجليزية */
(function () {
  var lang = 'ar';
  try { lang = (localStorage.getItem('lg') || localStorage.getItem('jq_lang') || document.documentElement.lang || 'ar').slice(0, 2); } catch (e) {}
  if (lang !== 'en') return;
  var p = location.pathname.replace(/index\.html$/, '');
  if (p !== '/quran/' && p !== '/quran') return;

  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  document.title = 'The Holy Quran — complete Uthmani text, index of 114 surahs | Jannat Al-Quran';

  var NAV = {
    '/': 'Home', '/quran/': 'The Quran', '/tafsir/': 'Tafsir', '/adhkar/': 'Adhkar',
    '/hadith.html': 'Hadith', '/radio.html': 'Quran Radio — live', '/prayer.html': 'Prayer times & Qibla'
  };
  document.querySelectorAll('header .nav a, header nav a').forEach(function (a) {
    var u = a.getAttribute('href') || '';
    try { u = new URL(u, location.origin).pathname; } catch (e) {}
    if (NAV[u]) a.textContent = NAV[u];
  });
  var brand = document.querySelector('a.brand, .brand');
  if (brand) brand.textContent = 'Jannat Al-Quran';

  var h1 = document.querySelector('h1');
  if (h1) h1.textContent = 'The Holy Quran — complete Uthmani text';
  var lead = document.querySelector('p.lead');
  if (lead) lead.textContent = 'The Quran section of Jannat Al-Quran carries the complete mushaf in the Uthmani script: 114 surahs, with full-text search and a jump to any surah. This page lists every surah with its number of verses.';
  var h2 = document.querySelector('h2');
  if (h2 && /سور/.test(h2.textContent)) h2.textContent = 'Surah index';
  document.querySelectorAll('p.note').forEach(function (n) { n.textContent = '114 surahs, complete Uthmani script.'; });
  document.querySelectorAll('.fapp, .ded, .fcopy').forEach(function (b) {
    b.querySelectorAll('a').forEach(function (a) {
      var t = (a.textContent || '').trim();
      if (/تحميل|تطبيق/.test(t)) a.textContent = 'Get the Quran & Qibla app';
    });
  });
  document.querySelectorAll('a').forEach(function (a) {
    var t = (a.textContent || '').trim();
    if (t === 'كل روابطي') a.textContent = 'All my links';
  });

  fetch('https://api.alquran.cloud/v1/surah')
    .then(function (r) { return r.json(); })
    .then(function (j) {
      var list = (j && j.data) || [];
      var by = {};
      list.forEach(function (s) { by[s.number] = s; });
      document.querySelectorAll('ul.surahs li').forEach(function (li) {
        var a = li.querySelector('a');
        if (!a) return;
        var m = (a.getAttribute('href') || '').match(/[?&]s=(\d+)/);
        var n = m ? +m[1] : 0;
        var s = by[n];
        if (!s) return;
        var verses = s.numberOfAyahs;
        var kind = s.revelationType === 'Meccan' ? 'Meccan' : 'Medinan';
        a.textContent = s.englishName;
        li.innerHTML = '';
        li.appendChild(a);
        li.appendChild(document.createTextNode(' — ' + verses + (verses === 1 ? ' verse' : ' verses') + ' · ' + kind + ' · No. ' + n));
      });
    })
    .catch(function () {});
})();
