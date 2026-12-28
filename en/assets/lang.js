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
    'موقعي': 'My location', 'مكانك': 'your location',
    'صباحًا': 'AM', 'مساءً': 'PM', 'ص': 'AM', 'م': 'PM',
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
    var out = latin(t).split(/(\s+)/).map(function (w) { return /[\u0600-\u06FF]/.test(w) ? lookup(w) : w; }).join('');
    out = out.replace(/\s*\u060C\s*/g, ', ').replace(/\u061B/g, ';').replace(/\s+/g, ' ').trim();
    return out === t ? null : out;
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
      var hasArabicLetters = /[\u0621-\u064A]/.test(v);
      if (hasArabicLetters && inArabicChunk(n.parentNode)) continue;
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

  window.jqSetLang = function (l) { try { localStorage.setItem('jq_lang', l); } catch (e) {} };
})();
