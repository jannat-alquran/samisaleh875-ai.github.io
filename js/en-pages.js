/* الوضع الإنجليزي للصفحات الفرعية (/apps/ و /about/) + إخراج زرار «وضع كبير» من الوضع العائم */
(function () {
  var p = location.pathname.replace(/index\.html$/, '');
  var PAGE = null;
  if (p === '/apps/' || p === '/apps') PAGE = 'apps';
  else if (p === '/about/' || p === '/about') PAGE = 'about';
  if (!PAGE) return;
  function parkA11y() {
    try {
      var bm = document.getElementById('bm-bar');
      if (bm) {
        bm.style.setProperty('position', 'static', 'important');
        bm.style.setProperty('inset', 'auto', 'important');
        bm.style.setProperty('margin', '10px auto', 'important');
        bm.style.setProperty('transform', 'none', 'important');
        bm.style.setProperty('z-index', 'auto', 'important');
        var hd0 = document.querySelector('header');
        if (hd0 && hd0.parentNode) hd0.parentNode.insertBefore(bm, hd0.nextSibling);
      }
      var a = document.querySelector('sami-a11y');
      if (!a) return !!bm;
      a.style.cssText = 'position:static!important;inset:auto!important;display:inline-flex!important;margin:10px auto!important;transform:scale(.95)!important;opacity:.95!important;z-index:auto!important';
      var hd = document.querySelector('header');
      if (hd && hd.parentNode) { hd.parentNode.insertBefore(a, hd.nextSibling); }
      else if (document.body) { document.body.insertBefore(a, document.body.firstChild); }
      return true;
    } catch (e) { return false; }
  }
  if (!parkA11y()) { [300, 900, 1800, 3200, 5000].forEach(function (t) { setTimeout(parkA11y, t); }); }
  var lang = 'ar';
  try { lang = (localStorage.getItem('lg') || localStorage.getItem('jq_lang') || document.documentElement.lang || 'ar').slice(0, 2); } catch (e) {}
  if (lang !== 'en') return;
  var D = (PAGE === 'apps') ? {"مركز التطبيقات": "App centre", "حمّل التطبيقات مباشرة على هاتفك": "Download the apps straight to your phone", "القرآن والقبلة": "The Quran & Qibla", "جديد": "New", "تحميل القرآن والقبلة": "Download The Quran & Qibla", "طريقة التثبيت": "How to install", "اضغط على زر": "Tap the", "تحميل": "Download", "الخاص بالتطبيق، وانتظر حتى ينتهي التنزيل.": " button of the app and wait for the download to finish.", "افتح الملف من": "Open the file from", "الإشعارات": "Notifications", "أو من مجلد": "or from the", "التنزيلات": "Downloads", "في هاتفك.": "folder on your phone.", "إذا ظهرت رسالة تمنع التثبيت، اضغط": "If a message blocks the install, tap", "الإعدادات": "Settings", "ثم فعّل": "then turn on", "السماح بالتثبيت من هذا المصدر": "Allow installing from this source", "(تثبيت تطبيقات غير معروفة).": "(install unknown apps).", "ارجع للشاشة السابقة واضغط": "Go back to the previous screen and tap", "تثبيت": "Install", "، ثم": " , then", "فتح": "Open", "© سامي صالح — جميع الحقوق محفوظة": "© Sami Saleh — All rights reserved", "المصحف العثماني كامل بالقراءة والتلاوة والتفسير، ومواقيت الصلاة واتجاه القبلة والأذكار — يشتغل بدون إنترنت بعد أول فتح.": "The complete Uthmani mushaf with reading, recitation and tafsir, prayer times, qibla direction and adhkar — works offline after the first open.", "لو ظهرت رسالة «التطبيق غير مثبّت» وأنت عندك نسخة قديمة، احذف النسخة القديمة أولاً ثم ثبّت النسخة الجديدة.": "If you see 'App not installed' while you have an older version, uninstall the old version first, then install the new one.", "وضع كبير ومريح": "Large, comfortable mode", "مركز التطبيقات | جنة القرءان": "App centre | Jannat Al-Quran"} : {"حول المشروع | جنة القرءان": "About the project | Jannat Al-Quran", "› حول المشروع": "› About the project", "حول المشروع": "About the project", "جنة القرءان — موسوعة إسلامية متكاملة تخدم المسلمين في كل أنحاء العالم.": "Jannat Al-Quran — a complete Islamic encyclopaedia serving Muslims everywhere.", "روابط تخص المشروع": "Project links", "الرئيسية": "Home", "المصحف": "The mushaf", "التفسير": "Tafsir", "اتصل بنا": "Contact us", "حقوق الملكية": "Copyright", "صدقة جارية عن سامي صالح ووالديه وإخوته، تقبل الله منهم": "An ongoing charity on behalf of Sami Saleh, his parents and his siblings — may Allah accept it from them.", "© ٢٠٢٦ سامي صالح — جميع الحقوق محفوظة": "© 2026 Sami Saleh — All rights reserved", "⬇ تحميل تطبيق جنة القرءان (APK)": "⬇ Download the Jannat Al-Quran app (APK)", "تطبيق جنة القرءان هو نفس الموسوعة في جيبك، على أندرويد.": "The Jannat Al-Quran app is the same encyclopaedia in your pocket, on Android.", "بخط كبير يناسب العين، ويفتح دائمًا على أحدث نسخة من الموقع.": "In large, comfortable type, always opening on the newest version of the site.", "حمّله مرة واحدة، واقرأ واستمع في أي وقت.": "Download it once, then read and listen any time.", "مجانًا، بلا إعلانات، ومن دون الحاجة إلى إنشاء حساب.": "Free, with no ads and no account to sign up for.", "روابط الموقع": "Site links", "روابطي": "All my links", "كل روابطي": "All my links", "جنة القرءان موسوعة إسلامية متكاملة، بُنيت لتخدم المسلم في أي مكان في العالم، في مكان واحد وبلغة يفهمها.": "Jannat Al-Quran is a complete Islamic encyclopaedia, built to serve Muslims anywhere in the world, in one place and in a language they understand.", "المصحف الشريف كاملًا بالرسم العثماني، ومعه التفاسير والتلاوات والبحث في القرآن والتسميع.": "The complete mushaf in the Uthmani script, with tafsir, recitations, Quran search and recitation practice.", "والأذكار كاملة، والرقية الشرعية، وأسماء الله الحسنى، ومواقيت الصلاة والقبلة.": "Complete adhkar, ruqya, the beautiful names of Allah, prayer times and the qibla.", "ومعها موسوعة للعلماء والأئمة، وقسم للبرامج الدينية، ومكتبة حرة للقراءة والتحميل، ومخطط لمتابعة الختمة.": "Alongside them: an encyclopaedia of scholars and imams, a religious-programs section, a free library to read and download, and a khatma tracker.", "التطبيق بخط كبير يناسب العين، ويفتح دائمًا على أحدث نسخة من الموقع، ويمكنك تحميله مرة واحدة والقراءة فيه في أي وقت.": "The app is in large, comfortable type, always opens on the newest version of the site, and you download it once then read any time.", "جنة القرءان": "Jannat Al-Quran", "وضع كبير ومريح": "Large, comfortable mode", "وكل ذلك موجود على الموقع، وعلى تطبيق أندرويد بنفس المحتوى.": "All of this is on the site, and in the Android app with the same content."};
  var DK = {};
  Object.keys(D).forEach(function (k) { DK[k.replace(/[\u200B-\u200F\uFEFF]/g, '').replace(/\s+/g, ' ').trim()] = D[k]; });
  function norm(s) { return s.replace(/[\u200B-\u200F\uFEFF]/g, '').replace(/\s+/g, ' ').trim(); }
  function latin(s) { return s.replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); }).replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); }); }
  function setDir() { document.documentElement.lang = 'en'; document.documentElement.dir = 'ltr'; }
  function apply() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (n) {
      if (!n.nodeValue || !n.nodeValue.trim()) return;
      var t = norm(n.nodeValue), v = D[t] || DK[t];
      if (v) {
        var lead = /^\s/.test(n.nodeValue) ? ' ' : '', tail = /\s$/.test(n.nodeValue) ? ' ' : '';
        n.nodeValue = lead + v + tail;
      }
      if (n.nodeValue && /[\u0660-\u0669\u06F0-\u06F9]/.test(n.nodeValue)) n.nodeValue = latin(n.nodeValue);
    });
    document.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach(function (el) {
      ['title', 'aria-label', 'placeholder', 'alt'].forEach(function (a) {
        var v = el.getAttribute(a); if (!v) return;
        var k = norm(v);
        if (D[k] || DK[k]) el.setAttribute(a, D[k] || DK[k]);
        else if (/[\u0660-\u0669]/.test(k)) el.setAttribute(a, latin(v));
      });
    });
  }
  function title() {
    var t = norm(document.title);
    if (D[t] || DK[t]) document.title = D[t] || DK[t];
  }
  setDir(); apply(); title();
  [500, 1200, 2500].forEach(function (t) { setTimeout(function () { apply(); setDir(); title(); }, t); });
})();
