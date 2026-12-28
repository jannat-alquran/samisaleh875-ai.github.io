/* Jannat Al-Qur'an — English layer for /en/ pages.
   - remembers the language choice
   - renders dynamic widgets (clock, dates, prayer names, city list, notices) in English
   - never touches the Arabic text of the Qur'an (elements marked dir="rtl"/class="ar") */
(function () {
  'use strict';
  if (document.documentElement.lang !== 'en') return;
  try { localStorage.setItem('jq_lang', 'en'); localStorage.setItem('lg', 'en'); } catch (e) {}

  var D = {
    'تم نسخ رابط الصفحة': 'Page link copied',
    'المتصفح مش بيسمح بتحديد الموقع': 'Your browser does not allow location access',
    'بنجيب موقعك…': 'Getting your location…',
    'بنجيب موقعك...': 'Getting your location…',
    'مقدرناش نحدد موقعك، اختار المدينة من القايمة': 'We could not detect your location. Please choose your city from the list.',
    'الشهر الهجري': 'Hijri month', 'الشهر الميلادي': 'Gregorian month',
    'عدد أيام الشهر الهجري': 'Days in the Hijri month', 'الباقي من الشهر': 'Days left in the month',
    'يومًا': 'days', 'محسوب': 'Calculated', 'مشهور': 'Well known', 'مختلف فيه': 'Disputed',
    'مصر': 'Egypt', 'السعودية': 'Saudi Arabia', 'التاريخ الهجري': 'Hijri date',
    'الاثنين': 'Monday', 'الثلاثاء': 'Tuesday', 'الأربعاء': 'Wednesday', 'الخميس': 'Thursday',
    'الجمعة': 'Friday', 'السبت': 'Saturday',
    'الرئيسية': 'Home', 'رجوع': 'Back', 'المشهد الحي': 'Live view', 'جنة القرءان': "Jannat Al-Qur'an",
    'شبكة المعرفة': 'Knowledge Network', 'مِعراج': "Mi'raj", 'موسوعة الشيوخ': 'Preachers Encyclopedia',
    'موسوعة الشطرنج': 'Chess Encyclopedia', 'تطبيقاتي': 'My apps', 'موسوعة': 'Encyclopedia',
    'المصحف': 'Mushaf', 'الأذكار': 'Adhkar', 'المكتبة': 'Library', 'المواقيت': 'Prayer times',
    'الأقسام': 'Sections', 'المصادر': 'Sources', 'عن الموقع': 'About the site', 'الخصوصية': 'Privacy',
    'الشروط': 'Terms', 'اتصل بنا': 'Contact us', 'الراديو': 'Radio', 'الأطفال': 'Kids',
    'التفسير': 'Tafsir', 'الحديث': 'Hadith', 'القرءان': 'Qur\'an', 'القرآن': 'Qur\'an',
    'القائمة': 'Menu', 'بحث في الموقع': 'Search the site',
    'موقعي': 'My location', 'مكانك': 'your location',
    'صباحًا': 'AM', 'مساءً': 'PM', 'ص': 'AM', 'م': '',
    'الفجر': 'Fajr', 'الشروق': 'Sunrise', 'الظهر': 'Dhuhr', 'العصر': 'Asr', 'المغرب': 'Maghrib', 'العشاء': 'Isha',
    'محرم': 'Muharram', 'صفر': 'Safar', 'ربيع الأول': 'Rabi al-Awwal', 'ربيع الآخر': 'Rabi al-Thani',
    'جمادى الأولى': 'Jumada al-Ula', 'جمادى الآخرة': 'Jumada al-Akhira', 'رجب': 'Rajab', "شعبان": "Sha'ban",
    'رمضان': 'Ramadan', 'شوال': 'Shawwal', 'ذو القعدة': "Dhu al-Qa'da", 'ذو الحجة': "Dhu al-Hijja",
    'يناير': 'January', 'فبراير': 'February', 'مارس': 'March', 'أبريل': 'April', 'مايو': 'May', 'يونيو': 'June',
    'يوليو': 'July', 'أغسطس': 'August', 'سبتمبر': 'September', 'أكتوبر': 'October', 'نوفمبر': 'November', 'ديسمبر': 'December',
    'الأحد': 'Sunday', 'الاحد': 'Sunday', 'الاثنين': 'Monday', 'الثلاثاء': 'Tuesday', 'الأربعاء': 'Wednesday',
    'الخميس': 'Thursday', 'الجمعة': 'Friday', 'السبت': 'Saturday',
    'القاهرة': 'Cairo', 'دسوق': 'Desouk', 'الإسكندرية': 'Alexandria', 'الجيزة': 'Giza',
    'العاشر من رمضان': '10th of Ramadan City', 'الزقازيق': 'Zagazig', 'المنصورة': 'Mansoura', 'طنطا': 'Tanta',
    'بنها': 'Banha', 'شبرا الخيمة': 'Shubra El Kheima', 'دمياط': 'Damietta', 'بورسعيد': 'Port Said',
    'الإسماعيلية': 'Ismailia', 'السويس': 'Suez', 'كفر الشيخ': 'Kafr El Sheikh', 'دمنهور': 'Damanhur',
    'مرسى مطروح': 'Marsa Matruh', 'الفيوم': 'Fayoum', 'بني سويف': 'Beni Suef', 'المنيا': 'Minya',
    'أسيوط': 'Asyut', 'سوهاج': 'Sohag', 'قنا': 'Qena', 'الأقصر': 'Luxor', 'أسوان': 'Aswan',
    'الغردقة': 'Hurghada', 'شرم الشيخ': 'Sharm El Sheikh', 'مكة المكرمة': 'Makkah',
    'المدينة المنورة': 'Madinah', 'الرياض': 'Riyadh', 'جدة': 'Jeddah', 'الدمام': 'Dammam',
    'دبي': 'Dubai', 'أبوظبي': 'Abu Dhabi', 'الدوحة': 'Doha', 'الكويت': 'Kuwait City', 'المنامة': 'Manama',
    'مسقط': 'Muscat', 'عمّان': 'Amman', 'القدس': 'Jerusalem', 'غزة': 'Gaza', 'بيروت': 'Beirut',
    'دمشق': 'Damascus', 'بغداد': 'Baghdad', 'الخرطوم': 'Khartoum', 'طرابلس': 'Tripoli', 'تونس': 'Tunis',
    'الجزائر': 'Algiers', 'الرباط': 'Rabat', 'نواكشوط': 'Nouakchott', 'إستانبول': 'Istanbul',
    'لندن': 'London', 'باريس': 'Paris', 'برلين': 'Berlin', 'نيويورك': 'New York'
  };
  function latin(s) {
    return s.replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 1632); })
            .replace(/\u066B/g, '.').replace(/\u066C/g, ',');
  }
  function lookup(w) {
    var m = w.replace(/\u0640/g, '').match(/^([\u0621-\u064A\u064B-\u0652\u0670]+)([^\u0621-\u064A\u064B-\u0652\u0670]*)$/);
    if (m) {
      var bare = m[1].replace(/[\u064B-\u0652\u0670]/g, '');
      if (D[bare]) return D[bare] + m[2];
      if (D[m[1]]) return D[m[1]] + m[2];
    }
    return w;
  }
  function tr(s) {
    var t = s.trim().replace(/\u0647\u0640/g, ' AH ');
    if (!t) return null;
    if (D[t]) return D[t];
    var toks = latin(t).split(/\s+/), out = [], i = 0;
    while (i < toks.length) {
      var done = false;
      for (var n = Math.min(4, toks.length - i); n >= 2; n--) {
        var key = toks.slice(i, i + n).join(' ');
        if (D[key]) { out.push(D[key]); i += n; done = true; break; }
      }
      if (done) continue;
      out.push(/[\u0600-\u06FF]/.test(toks[i]) ? lookup(toks[i]) : toks[i]);
      i++;
    }
    var res = out.join(' ').replace(/\s*\u060C\s*/g, ', ').replace(/\u061B/g, ';').replace(/\s+/g, ' ').trim();
    return res === t ? null : res;
  }
  function inArabicChunk(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentNode) {
      if (n.getAttribute && (n.getAttribute('dir') === 'rtl' || /(^|\s)ar(\s|$)/.test(n.className || ''))) return true;
    }
    return false;
  }
  function fix(root) {
    if (!root || root.nodeType !== 1 || inArabicChunk(root)) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) {
      var v = n.nodeValue;
      if (!v || !/[\u0600-\u06FF\u0660-\u0669]/.test(v)) continue;
      if (n.parentNode && n.parentNode.closest && n.parentNode.closest('.ar,[data-keep-ar],[dir="rtl"]')) continue;
      var hasArabicLetters = /[\u0621-\u064A]/.test(v);
      var rtl = inArabicChunk(n.parentNode);
      if (hasArabicLetters && rtl) {
        /* page content deliberately kept in Arabic: never touch it */
        if (n.parentNode && n.parentNode.closest && n.parentNode.closest('.ar,[data-keep-ar],[dir="rtl"]')) continue;
        /* inside an RTL block: only swap words that are known interface labels */
        var parts = v.split(/(\s+)/).map(function (w) {
          if (!/[\u0621-\u064A]/.test(w)) return latin(w);
          var k = w.replace(/[\u064B-\u0652\u0670]/g, '');
          return D[w] || D[k] || w;
        });
        var swapped = parts.join('');
        if (swapped !== v) n.nodeValue = swapped;
        continue;
      }
      var t = tr(v);
      if (t) n.nodeValue = v.replace(v.trim(), t);
    }
  }
  function wireBack() {
    var ar = document.querySelector('link[rel="alternate"][hreflang="ar"]');
    var lb = document.getElementById('lb'), lbt = document.getElementById('lbt');
    if (!ar || !lb) return;
    if (lbt) lbt.textContent = '\u0639\u0631\u0628\u064a';
    lb.setAttribute('aria-label', '\u0627\u0644\u0639\u0631\u0628\u064a\u0629');
    lb.title = '\u0627\u0644\u0639\u0631\u0628\u064a\u0629';
    lb.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      try { localStorage.setItem('jq_lang', 'ar'); } catch (err) {}
      location.href = ar.href;
    }, true);
  }
  function start() {
    wireBack();
    fix(document.body);
    try {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === 'characterData') fix(m.target.parentNode || document.body);
          else for (var j = 0; j < m.addedNodes.length; j++) {
            var a = m.addedNodes[j];
            if (a.nodeType === 1) fix(a); else if (a.nodeType === 3 && a.parentNode) fix(a.parentNode);
          }
        }
      }).observe(document.body, {childList: true, subtree: true, characterData: true});
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  /* a light sweep for anything a widget injects later (counters, live times) */
  try { setInterval(function () { fix(document.body); }, 2500); } catch (e) {}

  window.__jnTr = tr; window.__jnFix = fix;
  window.jqSetLang = function (l) { try { localStorage.setItem('jq_lang', l); } catch (e) {} };

  /* shared site chrome: search overlay and the encyclopedia menu */
  var UI = {"البحث الشامل": "Search everything", "الحديث والسيرة والعلماء": "Hadith, the Prophet's life and scholars", "الحديث النبوي": "The Prophet's Hadith", "السيرة النبوية": "The Prophet's life", "موسوعة العلماء": "Scholars encyclopedia", "الفتاوى والإرشادات": "Fatwas and guidance", "مقالات وخواطر": "Articles and reflections", "العبادة والذكر": "Worship and remembrance", "مواقيت الصلاة والقبلة": "Prayer times and Qibla", "الرقية الشرعية": "Ruqyah", "السبحة الإلكترونية": "Electronic tasbih", "الحفظ والمراجعة": "Memorisation and revision", "التسميع الصوتي": "Recitation practice", "المكتبة والوسائط": "Library and media", "المكتبة الإسلامية": "Islamic library", "إذاعة القرءان": "Qur'an radio", "ركن الأطفال": "Kids corner", "كل أقسام الموسوعة": "All encyclopedia sections", "تطبيق جنة القرءان": "Jannat Al-Qur'an app", "لا توجد أقسام مطابقة لبحثك.": "No sections match your search.", "وضع كبير ومريح": "Large comfortable text", "تقدم": "Forward", "لا توجد عناصر في المفضلة بعد. اضغط النجمة ☆ بجانب أي محطة أو قارئ لإضافته.": "Nothing in your favourites yet. Tap the star next to any station or reciter to add it.", "الرئيسية": "Home", "رجوع": "Back", "القرآن وعلومه": "Qur'an and its sciences", "القرآن الكريم": "The Holy Qur'an", "التفسير": "Tafsir", "علوم القرآن": "Qur'anic sciences", "موسوعة الشيوخ": "Preachers encyclopedia", "إذاعة القرآن": "Qur'an radio", "تطبيق جنة القرآن": "Jannat Al-Qur'an app", "ابحث في أقسام جنة القرآن": "Search Jannat Al-Qur'an sections", "ابحث عن قسم أو خدمة…": "Search for a section or service…", "قائمة جنة القرءان": "Jannat Al-Qur'an menu", "قفل القائمة": "Close the menu", "القائمة": "Menu", "الوضع النهاري": "Light mode", "الوضع الليلي": "Night mode", "تشغيل المشهد الحي": "Start the live scene", "إيقاف المشهد الحي": "Stop the live scene", "المشهد الحي": "Live scene", "شريط جنة القرءان": "Jannat Al-Qur'an bar", "جنة القرءان": "Jannat Al-Qur'an", "الأذكار": "Adhkar", "Qur'an وعلومه": "Qur'an and its sciences", "Qur'an الكريم": "The Holy Qur'an", "Qur'an علوم": "Qur'anic sciences", "Hadith والسيرة والعلماء": "Hadith, the Prophet's life and scholars", "Hadith النبوي": "The Prophet's Hadith", "Encyclopedia العلماء": "Scholars encyclopedia", "Library والوسائط": "Library and media", "Library الإسلامية": "Islamic library", "إذاعة Qur'an": "Qur'an radio", "ركن Kids": "Kids corner", "تطبيق جنة Qur'an": "Jannat Al-Qur'an app", "علوم Qur'an": "Qur'anic sciences"};
  (function applyUI() {
    var keys = Object.keys(UI).sort(function (a, b) { return b.length - a.length; });
    function fixNode(n) {
      var t = n.nodeValue;
      if (!t || !/[\u0600-\u06FF]/.test(t)) return;
      if (n.parentNode && n.parentNode.closest && n.parentNode.closest('.ar,[data-keep-ar],[dir="rtl"]')) return;
      var out = t;
      for (var i = 0; i < keys.length; i++) if (out.indexOf(keys[i]) !== -1) out = out.split(keys[i]).join(UI[keys[i]]);
      if (out !== t) n.nodeValue = out;
    }
    var ATTR = { 'placeholder': UI, 'aria-label': UI, 'title': UI };
    function sweepAttrs() {
      var els = document.querySelectorAll('[placeholder],[aria-label],[title]'), i;
      for (i = 0; i < els.length; i++) {
        ['placeholder', 'aria-label', 'title'].forEach(function (a) {
          var v = els[i].getAttribute(a);
          if (v && /[\u0600-\u06FF]/.test(v)) {
            var out = v, ks = Object.keys(UI).sort(function (x, y) { return y.length - x.length; });
            for (var k = 0; k < ks.length; k++) if (out.indexOf(ks[k]) !== -1) out = out.split(ks[k]).join(UI[ks[k]]);
            if (out !== v) els[i].setAttribute(a, out);
          }
        });
      }
    }
    function sweepUI() {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n;
      while ((n = w.nextNode())) fixNode(n);
    }
    function start() {
      sweepUI(); sweepAttrs();
      [400, 1200, 2500, 4500].forEach(function (ms) { setTimeout(function(){sweepUI();sweepAttrs();}, ms); });
      try { new MutationObserver(function () { setTimeout(function(){sweepUI();sweepAttrs();}, 60); })
        .observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  })();

})();