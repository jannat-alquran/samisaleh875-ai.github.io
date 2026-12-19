/* الوضع الإنجليزي لصفحة فهرس القرآن — قاموس النصوص + أسماء السور + أرقام لاتينية */
(function () {
  var lang = 'ar';
  try { lang = (localStorage.getItem('lg') || localStorage.getItem('jq_lang') || document.documentElement.lang || 'ar').slice(0, 2); } catch (e) {}
  if (lang !== 'en') return;
  var p = location.pathname.replace(/index\.html$/, '');
  if (p !== '/quran/' && p !== '/quran') return;
  var D = {"جنة القرءان": "Jannat Al-Quran", "القرآن الكريم كامل بالرسم العثماني": "The Holy Quran (Uthmani Script)", "تفسير القرآن الكريم": "Quran Tafsir", "أذكار الصباح والمساء": "Morning & Evening Adhkar", "الحديث الشريف": "Hadith", "إذاعة القرآن الكريم مباشر": "Live Quran Radio", "مواقيت الصلاة واتجاه القبلة": "Prayer Times & Qibla", "قسم القرآن في «جنة القرءان» يعرض المصحف الشريف كاملًا بالرسم العثماني، ١١٤ سورة، مع بحث في نص القرآن والانتقال لأي سورة. وفي هذه الصفحة فهرس السور كلها بأعداد آياتها.": "The Quran section of Jannat Al-Quran presents the complete Mushaf in the Uthmani script, all 114 surahs, with search across the Quran text and a jump to any surah. This page is the full index of the surahs, with the number of verses in each.", "فهرس السور": "Surah Index", "آيات · مكية · رقم": "verses · Meccan · No.", "آية · مدنية · رقم": "verse · Medinan · No.", "آية · مكية · رقم": "verse · Meccan · No.", "آيات · مدنية · رقم": "verses · Medinan · No.", "افتح المصحف ←": "Open the Mushaf →", "عدد السور ١١٤ سورة، والمصحف بالرسم العثماني كاملًا.": "All 114 surahs, with the complete Mushaf in the Uthmani script.", "⬇ تحميل تطبيق جنة القرءان (APK)": "⬇ Download the Jannat Al-Quran app (APK)", "تطبيق جنة القرءان هو نفس الموسوعة في جيبك، على أندرويد.": "The Jannat Al-Quran app is the whole site in your pocket, on Android.", "بخط كبير يناسب العين، ويفتح دائمًا على أحدث نسخة من الموقع.": "In large, easy-on-the-eye type, and it always opens the newest version of the site.", "حمّله مرة واحدة، واقرأ واستمع في أي وقت.": "Install it once, then read and listen any time.", "الرئيسية": "Home", "حول المشروع": "About the project", "سياسة الخصوصية": "Privacy Policy", "الشروط والأحكام": "Terms & Conditions", "اتصل بنا": "Contact us", "روابطي": "My links", "صدقة جارية عن سامي صالح ووالديه وإخوته، تقبل الله منهم": "An ongoing charity (sadaqah jariyah) on behalf of Sami Saleh, his parents and his siblings. May Allah accept it from them.", "© ٢٠٢٦ سامي صالح — جميع الحقوق محفوظة": "© 2026 Sami Saleh — All rights reserved.", "روابط الموقع": "Site links", "القرآن الكريم كامل بالرسم العثماني — فهرس ١١٤ سورة | جنة القرءان": "The Holy Quran (Uthmani Script) | All 114 Surahs | Jannat Al-Quran", "القرآن الكريم كامل بالرسم العثماني — فهرس ١١٤ سورة — قسم القرآن في «جنة القرءان» يعرض المصحف الشريف كاملًا بالرسم العثماني، ١١٤ سورة، مع بحث في نص…": "The complete Quran in the Uthmani script, all 114 surahs, with search across the Quran text. The Quran section of Jannat Al-Quran, free and with no ads.", "حجم الخط والتباين والألوان": "Text size, contrast and colours", "الألوان وحجم الخط والتباين": "Colours, text size and contrast", "الألوان": "Colours", "تصغير الخط": "Smaller text", "تكبير الخط": "Larger text", "تباين عالي": "High contrast", "رجوع للوضع الأصلي": "Back to the original look", "إغلاق": "Close", "لون الموقع": "Site colour", "الوضع الليلي": "Night mode", "الوضع الفاتح": "Light mode", "برونزي": "Bronze", "سماوي": "Sky blue", "ذهبي": "Gold", "زمردي": "Emerald", "وضع كبير ومريح": "Large, comfortable mode", "تشغيل وضع كبير ومريح للقراءة": "Turn on large, comfortable reading mode", "رجوع للوضع العادي": "Back to normal mode", "إرجاع الخط والألوان لحجمها الطبيعي": "Return text and colours to their normal size", "تكبير الخط وتقوية التباين وتكبير الأزرار": "Bigger text, stronger contrast and larger buttons"};
  var SU = document.querySelector('ul.surahs');
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function latin(s) { return s.replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); }).replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); }); }
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  function applyDict() {
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(function (n) {
    if (!n.nodeValue || !n.nodeValue.trim()) return;
    if (SU && SU.contains(n.parentNode)) return;
    var t = norm(n.nodeValue), v = D[t];
    if (v) {
      var lead = /^\s/.test(n.nodeValue) ? ' ' : '', tail = /\s$/.test(n.nodeValue) ? ' ' : '';
      n.nodeValue = lead + v + tail;
    } else if (/[\u0600-\u06FF]/.test(t)) {
      var m = t.match(/^(.*?)\s*—\s*([\u0660-\u0669\u06F0-\u06F9]+)\s+(آية|آيات)\s*·\s*(مكية|مدنية)\s*·\s*رقم\s+([\u0660-\u0669\u06F0-\u06F9]+)$/);
      if (m) {
        var n1 = +latin(m[2]);
        n.nodeValue = m[1] + ' — ' + n1 + (n1 === 1 ? ' verse' : ' verses') + ' · ' + (m[4] === 'مكية' ? 'Meccan' : 'Medinan') + ' · No. ' + latin(m[5]);
      }
    }
    if (n.nodeValue && /[\u0660-\u0669\u06F0-\u06F9]/.test(n.nodeValue)) n.nodeValue = latin(n.nodeValue);
  });
  }
  applyDict(); setTimeout(applyDict, 1200); setTimeout(applyDict, 3000);
  document.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach(function (el) {
    ['title', 'aria-label', 'placeholder', 'alt'].forEach(function (a) {
      var v = el.getAttribute(a); if (!v) return;
      var k = norm(v); if (D[k]) el.setAttribute(a, D[k]); else if (/[\u0600-\u06FF]/.test(k) && /[\u0660-\u0669]/.test(k)) el.setAttribute(a, latin(v));
    });
  });
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', 'The Holy Quran, complete in the Uthmani script — index of 114 surahs in Jannat Al-Quran.');
  document.title = 'The Holy Quran (Uthmani Script) — index of 114 surahs | Jannat Al-Quran';
  fetch('https://api.alquran.cloud/v1/surah')
    .then(function (r) { return r.json(); })
    .then(function (j) {
      var by = {}; ((j && j.data) || []).forEach(function (s) { by[s.number] = s; });
      document.querySelectorAll('ul.surahs li').forEach(function (li) {
        var a = li.querySelector('a'); if (!a) return;
        var mm = (a.getAttribute('href') || '').match(/[?&]s=(\d+)/);
        var s = mm ? by[+mm[1]] : null; if (!s) return;
        var v = s.numberOfAyahs, k = s.revelationType === 'Meccan' ? 'Meccan' : 'Medinan';
        a.textContent = s.englishName;
        li.innerHTML = ''; li.appendChild(a);
        li.appendChild(document.createTextNode(' — ' + v + (v === 1 ? ' verse' : ' verses') + ' · ' + k + ' · No. ' + s.number));
      });
    })
    .catch(function () {});
})();
