function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _createForOfIteratorHelper(e, t) { var _n3 = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n3) { if (Array.isArray(e) || (_n3 = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n3 && (e = _n3); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n3 = _n3.call(e); }, n: function n() { u = !0; var r = _n3.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n3.return; if (null != r && (r = r.call(_n3), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var SITE = "https://samisaleh875-ai.github.io/",
  API = "https://api.alquran.cloud/v1/",
  HAD = "had/",
  $ = function $(a) {
    return document.getElementById(a);
  },
  tabs = [["home", "🏠", "الرئيسية"], ["prayer", "🕌", "مواقيت الصلاة والقبلة"], ["quran", "📖", "المصحف الشريف"], ["search", "🔎", "البحث"], ["fatwa", "⚖", "جهات الفتوى الرسمية"], ["htopic", "📜", "حديث حسب الموضوع"], ["quiz", "❓", "اختبارات ومعلومات"], ["qaall", "❓", "أسئلة وأجوبة"], ["ramadan", "🌙", "رمضان"], ["hijri", "📅", "التاريخ الهجري"], ["radio", "📻", "الإذاعة"], ["tafsir", "📚", "التفسير"], ["hadith", "📜", "الحديث"], ["adhkar", "📿", "الأذكار"], ["asma", "🌟", "أسماء الله الحسنى ومعانيها"], ["tasbeeh", "🔢", "السبحة"], ["ruqya", "🛡️", "الرقية"], ["kids", "👶", "ركن الأطفال"], ["lib", "📚", "المكتبات الكبرى"], ["heritage", "🏺", "متاحف وتراث"], ["zakat", "💰", "حاسبة الزكاة"], ["sites", "🌐", "مواقع مفيدة"], ["rights", "©", "المصادر والحقوق"]],
  SITES = [["الخطب والدروس", "خطب ودروس وسلاسل من القنوات الرسمية على يوتيوب", "https://shuyukh.pages.dev/"], ["القرآن الكريم (Quran.com)", "قراءة واستماع وتفسير بواجهة سهلة.", "https://quran.com/ar"], ["مجمع الملك فهد لطباعة المصحف", "المصحف الشريف وإصداراته من المصدر الرسمي.", "https://qurancomplex.gov.sa/"], ["موقع mp3quran", "تلاوات مئات القراء بروايات مختلفة.", "https://www.mp3quran.net/ar"], ["تفسير (tafsir.app)", "تفاسير كثيرة للقرآن في مكان واحد.", "https://tafsir.app/"], ["التفسير (altafsir.com)", "موسوعة تفاسير مع أسباب النزول.", "https://www.altafsir.com/"], ["تنزيل (Tanzil)", "نص القرآن وأدوات للبحث والتحميل.", "https://tanzil.net/"], ["إسلام ويب", "فتاوى ومقالات وقرآن ومحاضرات.", "https://www.islamweb.net/ar/"], ["الإسلام سؤال وجواب", "إجابات مفصلة على أسئلة المسلمين.", "https://islamqa.info/ar"], ["دار الإفتاء المصرية", "الفتاوى الرسمية في مصر.", "https://www.dar-alifta.org/ar"], ["الأزهر الشريف", "الموقع الرسمي للأزهر ومحتواه الديني.", "https://azhar.eg/"], ["الدرر السنية (الموسوعة الحديثية)", "البحث في الأحاديث مع بيان درجتها.", "https://dorar.net/"], ["Sunnah.com", "كتب الحديث الشريف مع الترجمة.", "https://sunnah.com/"], ["المكتبة الشاملة", "آلاف الكتب الإسلامية للقراءة والبحث.", "https://shamela.ws/"], ["دار الإسلام (IslamHouse)", "كتب ومواد بلغات كثيرة.", "https://islamhouse.com/ar"], ["طريق الإسلام", "محاضرات ودروس صوتية ومرئية لعلماء.", "https://ar.islamway.net/"], ["شبكة الألوكة", "مقالات وبحوث وأدب إسلامي.", "https://www.alukah.net/"], ["موقع الشيخ ابن باز", "فتاوى وكتب الشيخ عبد العزيز بن باز.", "https://binbaz.org.sa/"], ["مكتبة الإسكندرية", "مكتبة مصر الكبرى ومصادرها الرقمية.", "https://www.bibalex.org/"]],
  mk = function mk(a) {
    return a.map(function (t) {
      return "<div class=\"row\"><a class=\"site\" target=\"_blank\" href=\"".concat(t[2], "\"><b>").concat(t[0], "</b><span>").concat(t[1], "</span></a><button class=\"cp\" data-u=\"").concat(t[2], "\" aria-label=\"\u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637\">\u0646\u0633\u062E</button></div>");
    }).join("");
  };
$("ll").innerHTML = mk([["مؤسسة هنداوي", "آلاف الكتب العربية المجانية للقراءة والتحميل.", "https://www.safahat.org/books/"], ["المكتبة الشاملة", "تراث إسلامي: تفسير وحديث وفقه ولغة.", "https://shamela.ws/"], ["مكتبة الإسكندرية", "المكتبة الرقمية لمكتبة الإسكندرية.", "https://www.bibalex.org/"], ["موقع mp3quran", "المكتبة الصوتية: تلاوات مئات القراء.", "https://www.mp3quran.net/ar"], ["طريق الإسلام", "محاضرات ودروس العلماء.", "https://ar.islamway.net/scholars"], ["القرآن الكريم (Quran.com)", "قراءة القرآن واستماعه وتفسيره.", "https://quran.com/ar"], ["المكتبة الوقفية", "آلاف الكتب الموقوفة المصورة مجانًا بشكل قانوني.", "https://waqfeya.net/"], ["أرشيف الإنترنت", "ملايين الكتب والنصوص القديمة للقراءة والتحميل.", "https://archive.org/details/texts"], ["مكتبة أوبن ليبريري", "مكتبة مفتوحة وإعارة مجانية لكتب كثيرة.", "https://openlibrary.org/"], ["كتب جوجل", "البحث في ملايين الكتب وقراءة المتاح منها.", "https://books.google.com/"], ["ويكي مصدر العربي", "نصوص كاملة مجانية للكتب التراثية برخصة حرة.", "https://ar.wikisource.org/"], ["مكتبة التراث المفتوحة (OpenITI)", "نصوص عربية قديمة للبحث والدراسة.", "https://openiti.org/"], ["دار الإسلام (IslamHouse)", "كتب ومواد دعوية مجانية بلغات كثيرة.", "https://islamhouse.com/ar"]]), $("hl").innerHTML = mk([["المتحف المصري بالتحرير", "البوابة الرسمية للمتحف المصري.", "https://egymonuments.gov.eg/ar/museums/egyptian-museum"], ["تجربة مصر", "البوابة الرسمية للسياحة المصرية.", "https://www.experienceegypt.eg/ar"], ["مكتبة الإسكندرية", "مصادر وأرشيف مصر الرقمي.", "https://www.bibalex.org/"]]), $("kl").innerHTML = mk([["📺 المصحف المعلم مع ترديد الأطفال", "الشيخ الحصري مع ترديد الأطفال.", "https://www.youtube.com/results?search_query=المصحف+المعلم+للحصري+ترديد+أطفال"], ["🌟 قصص الأنبياء المصورة للصغار", "رسوم متحركة عن قصص الأنبياء.", "https://www.youtube.com/results?search_query=قصص+الأنبياء+للأطفال+رسوم+متحركة"]]);
var KS = [[1, "الفاتحة"], [112, "الإخلاص"], [113, "الفلق"], [114, "الناس"], [108, "الكوثر"], [103, "العصر"], [110, "النصر"], [109, "الكافرون"], [107, "الماعون"], [105, "الفيل"], [106, "قريش"], [111, "المسد"]];
$("kg").innerHTML = KS.map(function (a) {
  return "<button onclick=\"kid(".concat(a[0], ")\">").concat(a[1], "</button>");
}).join("");
function kid(_x) {
  return _kid.apply(this, arguments);
}
function _kid() {
  _kid = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(a) {
    var _t2, _t3;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          audioSolo("ka"), $("ka").src = "https://cdn.mp3quran.net/audio/muhammad-minshawi/r3/" + pad(a) + ".mp3", $("ka").play().catch(function () {}), $("kt").textContent = "...";
          _context2.p = 1;
          _t2 = $("kt");
          _context2.n = 2;
          return j(API + "surah/" + a + "/quran-uthmani");
        case 2:
          _t2.textContent = _context2.v.data.ayahs.map(function (t) {
            return clean(t.text);
          }).join(" ");
          _context2.n = 4;
          break;
        case 3:
          _context2.p = 3;
          _t3 = _context2.v;
          $("kt").textContent = "تعذر تحميل النص";
        case 4:
          return _context2.a(2);
      }
    }, _callee2, null, [[1, 3]]);
  }));
  return _kid.apply(this, arguments);
}
var I = {
    en: {
      nav_tafsir: "Tafsir",
      back: "Back",
      copied: "Link copied",
      copyB: "Copy link",
      openB: "Open",
      closeB: "Close",
      lkn: "If the link does not open, copy it and paste it in your browser.",
      nav_home: "Home",
      nav_quran: "Quran & Tafsir",
      nav_radio: "Radio",
      nav_hadith: "Hadith",
      nav_adhkar: "Adhkar",
      nav_tasbeeh: "Tasbeeh",
      nav_ruqya: "Ruqyah",
      nav_kids: "Kids",
      nav_lib: "Libraries",
      nav_heritage: "Egyptian heritage",
      nav_prayer: "Prayer times & Qibla",
      nav_sites: "Useful sites",
      imgB: "Save verse as image",
      copyB2: "Copy verse",
      ayahT: "A verse for your heart",
      another: "Another verse",
      start: "Start here",
      shareT: "Share the reward",
      shareB: "Share on WhatsApp",
      quranT: "The Holy Quran",
      searchS: "Search a surah...",
      trL: "Quran translation",
      listen: "▶ Listen",
      play: "▶ Play",
      radioT: "Live audio",
      hadithT: "Hadith",
      adhkarT: "Adhkar",
      tasT: "Tasbeeh counter",
      ruqT: "Ruqyah from the Quran and Sunnah",
      kidsT: "Kids corner",
      libT: "Great libraries",
      herT: "Egyptian heritage archive",
      sitesT: "Useful sites",
      prayT: "Prayer times & Qibla",
      pshow: "Show times",
      pgeo: "My location",
      qibla: "Qibla direction",
      pnote: "Times come from the free Aladhan API using the method you choose. Pick the method used in your country and check your local calendar.",
      city: "City",
      country: "Country",
      next: "Next",
      loading: "Loading...",
      errloc: "Location is blocked here. Type your city and country instead.",
      errcity: "City not found. Check the spelling (English works best).",
      deg: "° from North, clockwise",
      foot: "May Allah accept this as a righteous, beneficial deed 🤍",
      ar_note: "Quran, hadith and adhkar texts stay in Arabic. Quran meanings can be translated inside the reader.",
      Fajr: "Fajr",
      Sunrise: "Sunrise",
      Dhuhr: "Dhuhr",
      Asr: "Asr",
      Maghrib: "Maghrib",
      Isha: "Isha"
    },
    fr: {
      nav_tafsir: "Tafsir",
      back: "Retour",
      copied: "Lien copié",
      copyB: "Copier le lien",
      openB: "Ouvrir",
      closeB: "Fermer",
      lkn: "Si le lien ne s’ouvre pas, copiez-le dans votre navigateur.",
      nav_home: "Accueil",
      nav_quran: "Coran et tafsir",
      nav_radio: "Radio",
      nav_hadith: "Hadith",
      nav_adhkar: "Invocations",
      nav_tasbeeh: "Chapelet",
      nav_ruqya: "Roqya",
      nav_kids: "Enfants",
      nav_lib: "Bibliothèques",
      nav_heritage: "Patrimoine égyptien",
      nav_prayer: "Horaires et Qibla",
      nav_sites: "Sites utiles",
      ayahT: "Un verset pour votre cœur",
      another: "Autre verset",
      start: "Commencer ici",
      shareT: "Partagez la récompense",
      shareB: "Partager sur WhatsApp",
      quranT: "Le Saint Coran",
      searchS: "Chercher une sourate...",
      trL: "Traduction du Coran",
      listen: "▶ Écouter",
      play: "▶ Lire",
      radioT: "Audio en direct",
      hadithT: "Hadith",
      adhkarT: "Invocations",
      tasT: "Compteur de dhikr",
      ruqT: "Roqya du Coran et de la Sunna",
      kidsT: "Coin des enfants",
      libT: "Grandes bibliothèques",
      herT: "Archives du patrimoine égyptien",
      sitesT: "Sites utiles",
      prayT: "Horaires de prière et Qibla",
      pshow: "Afficher",
      pgeo: "Ma position",
      qibla: "Direction de la Qibla",
      pnote: "Horaires fournis par l'API gratuite Aladhan selon la méthode choisie. Choisissez celle de votre pays et vérifiez le calendrier local.",
      city: "Ville",
      country: "Pays",
      next: "Prochaine",
      loading: "Chargement...",
      errloc: "Localisation bloquée ici. Saisissez votre ville et votre pays.",
      errcity: "Ville introuvable. Vérifiez l’orthographe.",
      deg: "° depuis le nord, sens horaire",
      foot: "Qu’Allah l’accepte comme une œuvre utile 🤍",
      ar_note: "Les textes du Coran, des hadiths et des invocations restent en arabe. Le sens du Coran est traduit dans le lecteur.",
      Fajr: "Fajr",
      Sunrise: "Lever du soleil",
      Dhuhr: "Dhuhr",
      Asr: "Asr",
      Maghrib: "Maghrib",
      Isha: "Isha"
    },
    ur: {
      nav_tafsir: "تفسیر",
      back: "واپس",
      copied: "لنک کاپی ہو گیا",
      copyB: "لنک کاپی کریں",
      openB: "کھولیں",
      closeB: "بند کریں",
      lkn: "اگر لنک نہ کھلے تو کاپی کر کے براؤزر میں پیسٹ کریں۔",
      nav_home: "ہوم",
      nav_quran: "قرآن اور تفسیر",
      nav_radio: "ریڈیو",
      nav_hadith: "حدیث",
      nav_adhkar: "اذکار",
      nav_tasbeeh: "تسبیح",
      nav_ruqya: "رقیہ",
      nav_kids: "بچوں کا گوشہ",
      nav_lib: "بڑی لائبریریاں",
      nav_heritage: "مصری ورثہ",
      nav_prayer: "اوقاتِ نماز اور قبلہ",
      nav_sites: "مفید ویب سائٹس",
      ayahT: "دل کو چھو لینے والی آیت",
      another: "دوسری آیت",
      start: "یہاں سے شروع کریں",
      shareT: "ثواب میں شریک ہوں",
      shareB: "واٹس ایپ پر شیئر کریں",
      quranT: "قرآنِ کریم",
      searchS: "سورت تلاش کریں...",
      trL: "قرآن کا ترجمہ",
      listen: "▶ سنیں",
      play: "▶ چلائیں",
      radioT: "براہِ راست آڈیو",
      hadithT: "حدیث",
      adhkarT: "اذکار",
      tasT: "تسبیح",
      ruqT: "قرآن و سنت سے رقیہ",
      kidsT: "بچوں کا گوشہ",
      libT: "بڑی لائبریریاں",
      herT: "مصری ورثے کا ذخیرہ",
      sitesT: "مفید ویب سائٹس",
      prayT: "اوقاتِ نماز اور قبلہ",
      pshow: "اوقات دکھائیں",
      pgeo: "میرا مقام",
      qibla: "قبلے کی سمت",
      pnote: "اوقات مفت Aladhan API سے منتخب طریقے کے مطابق آتے ہیں۔ اپنے ملک کا طریقہ چنیں اور مقامی کیلنڈر دیکھ لیں۔",
      city: "شہر",
      country: "ملک",
      next: "اگلی",
      loading: "لوڈ ہو رہا ہے...",
      errloc: "یہاں مقام کی اجازت نہیں۔ شہر اور ملک لکھیں۔",
      errcity: "شہر نہیں ملا۔ ہجے دیکھیں (انگریزی بہتر ہے)۔",
      deg: "° شمال سے، گھڑی کی سمت",
      foot: "اللہ اسے مقبول اور نفع بخش بنائے 🤍",
      ar_note: "قرآن، حدیث اور اذکار کے متن عربی میں رہتے ہیں۔ قرآن کا ترجمہ ریڈر میں موجود ہے۔",
      Fajr: "فجر",
      Sunrise: "طلوعِ آفتاب",
      Dhuhr: "ظہر",
      Asr: "عصر",
      Maghrib: "مغرب",
      Isha: "عشاء"
    },
    id: {
      nav_tafsir: "Tafsir",
      back: "Kembali",
      copied: "Tautan disalin",
      copyB: "Salin tautan",
      openB: "Buka",
      closeB: "Tutup",
      lkn: "Jika tautan tidak terbuka, salin dan tempel di browser.",
      nav_home: "Beranda",
      nav_quran: "Al-Quran & Tafsir",
      nav_radio: "Radio",
      nav_hadith: "Hadis",
      nav_adhkar: "Zikir",
      nav_tasbeeh: "Tasbih",
      nav_ruqya: "Ruqyah",
      nav_kids: "Anak-anak",
      nav_lib: "Perpustakaan",
      nav_heritage: "Warisan Mesir",
      nav_prayer: "Waktu Shalat & Kiblat",
      nav_sites: "Situs bermanfaat",
      ayahT: "Ayat untuk hatimu",
      another: "Ayat lain",
      start: "Mulai dari sini",
      shareT: "Bagikan pahalanya",
      shareB: "Bagikan via WhatsApp",
      quranT: "Al-Quran Al-Karim",
      searchS: "Cari surah...",
      trL: "Terjemah Al-Quran",
      listen: "▶ Dengarkan",
      play: "▶ Putar",
      radioT: "Audio langsung",
      hadithT: "Hadis",
      adhkarT: "Zikir",
      tasT: "Penghitung tasbih",
      ruqT: "Ruqyah dari Al-Quran dan Sunnah",
      kidsT: "Pojok anak",
      libT: "Perpustakaan besar",
      herT: "Arsip warisan Mesir",
      sitesT: "Situs bermanfaat",
      prayT: "Waktu Shalat & Kiblat",
      pshow: "Tampilkan",
      pgeo: "Lokasiku",
      qibla: "Arah kiblat",
      pnote: "Waktu berasal dari API Aladhan gratis sesuai metode yang dipilih. Pilih metode di negaramu dan cocokkan dengan kalender setempat.",
      city: "Kota",
      country: "Negara",
      next: "Berikutnya",
      loading: "Memuat...",
      errloc: "Lokasi diblokir di sini. Ketik kota dan negara.",
      errcity: "Kota tidak ditemukan. Periksa ejaan.",
      deg: "° dari utara, searah jarum jam",
      foot: "Semoga Allah menerima ini sebagai amal yang bermanfaat 🤍",
      ar_note: "Teks Al-Quran, hadis, dan zikir tetap berbahasa Arab. Terjemah Al-Quran tersedia di pembaca.",
      Fajr: "Subuh",
      Sunrise: "Terbit",
      Dhuhr: "Zuhur",
      Asr: "Asar",
      Maghrib: "Magrib",
      Isha: "Isya"
    },
    tr: {
      nav_tafsir: "Tefsir",
      back: "Geri",
      copied: "Bağlantı kopyalandı",
      copyB: "Bağlantıyı kopyala",
      openB: "Aç",
      closeB: "Kapat",
      lkn: "Bağlantı açılmazsa kopyalayıp tarayıcıya yapıştırın.",
      nav_home: "Ana sayfa",
      nav_quran: "Kur’an ve tefsir",
      nav_radio: "Radyo",
      nav_hadith: "Hadis",
      nav_adhkar: "Zikirler",
      nav_tasbeeh: "Tesbih",
      nav_ruqya: "Rukye",
      nav_kids: "Çocuklar",
      nav_lib: "Kütüphaneler",
      nav_heritage: "Mısır mirası",
      nav_prayer: "Namaz vakitleri ve kıble",
      nav_sites: "Faydalı siteler",
      ayahT: "Kalbine bir ayet",
      another: "Başka ayet",
      start: "Buradan başla",
      shareT: "Sevabı paylaş",
      shareB: "WhatsApp’ta paylaş",
      quranT: "Kur’an-ı Kerim",
      searchS: "Sure ara...",
      trL: "Kur’an meali",
      listen: "▶ Dinle",
      play: "▶ Oynat",
      radioT: "Canlı ses",
      hadithT: "Hadis",
      adhkarT: "Zikirler",
      tasT: "Tesbih sayacı",
      ruqT: "Kur’an ve sünnetten rukye",
      kidsT: "Çocuk köşesi",
      libT: "Büyük kütüphaneler",
      herT: "Mısır mirası arşivi",
      sitesT: "Faydalı siteler",
      prayT: "Namaz vakitleri ve kıble",
      pshow: "Göster",
      pgeo: "Konumum",
      qibla: "Kıble yönü",
      pnote: "Vakitler ücretsiz Aladhan API’den seçtiğiniz yönteme göre gelir. Ülkenizin yöntemini seçin ve yerel takvime bakın.",
      city: "Şehir",
      country: "Ülke",
      next: "Sıradaki",
      loading: "Yükleniyor...",
      errloc: "Konum burada engelli. Şehir ve ülkeyi yazın.",
      errcity: "Şehir bulunamadı. Yazımı kontrol edin.",
      deg: "° kuzeyden, saat yönünde",
      foot: "Allah bunu hayırlı ve faydalı bir amel olarak kabul etsin 🤍",
      ar_note: "Kur’an, hadis ve zikir metinleri Arapça kalır. Kur’an meali okuyucuda mevcuttur.",
      Fajr: "İmsak",
      Sunrise: "Güneş",
      Dhuhr: "Öğle",
      Asr: "İkindi",
      Maghrib: "Akşam",
      Isha: "Yatsı"
    },
    es: {
      nav_tafsir: "Tafsir",
      back: "Atrás",
      copied: "Enlace copiado",
      copyB: "Copiar enlace",
      openB: "Abrir",
      closeB: "Cerrar",
      lkn: "Si el enlace no se abre, cópialo y pégalo en tu navegador.",
      nav_home: "Inicio",
      nav_quran: "Corán y Tafsir",
      nav_radio: "Radio",
      nav_hadith: "Hadiz",
      nav_adhkar: "Adhkar",
      nav_tasbeeh: "Tasbih",
      nav_ruqya: "Ruqyah",
      nav_kids: "Niños",
      nav_lib: "Bibliotecas",
      nav_heritage: "Patrimonio egipcio",
      nav_prayer: "Horarios de oración y Qibla",
      nav_sites: "Sitios útiles",
      ayahT: "Un versículo para tu corazón",
      another: "Otro versículo",
      start: "Empieza aquí",
      shareT: "Comparte la recompensa",
      shareB: "Compartir por WhatsApp",
      quranT: "El Sagrado Corán",
      searchS: "Buscar una sura...",
      trL: "Traducción del Corán",
      listen: "▶ Escuchar",
      play: "▶ Reproducir",
      radioT: "Audio en vivo",
      hadithT: "Hadiz",
      adhkarT: "Adhkar",
      tasT: "Contador de tasbih",
      ruqT: "Ruqyah del Corán y la Sunna",
      kidsT: "Rincón infantil",
      libT: "Grandes bibliotecas",
      herT: "Archivo del patrimonio egipcio",
      sitesT: "Sitios útiles",
      prayT: "Horarios de oración y Qibla",
      pshow: "Mostrar horarios",
      pgeo: "📍 Mi ubicación",
      qibla: "Dirección de la Qibla",
      pnote: "Los horarios provienen de la API gratuita Aladhan según el método que elijas. Elige el método usado en tu país y consulta tu calendario local.",
      city: "Ciudad",
      country: "País",
      next: "Siguiente",
      loading: "Cargando...",
      errloc: "La ubicación está bloqueada aquí. Escribe tu ciudad y tu país.",
      errcity: "Ciudad no encontrada. Revisa la ortografía (el inglés funciona mejor).",
      deg: "° desde el Norte, en sentido horario",
      foot: "Que Alá acepte esta obra buena y beneficiosa 🤍",
      ar_note: "Los textos del Corán, hadiz y adhkar permanecen en árabe. Los significados del Corán se pueden traducir dentro del lector.",
      Fajr: "Fajr",
      Sunrise: "Amanecer",
      Dhuhr: "Dhuhr",
      Asr: "Asr",
      Maghrib: "Maghrib",
      Isha: "Isha"
    },
    hi: {
      nav_tafsir: "तफ़सीर",
      back: "वापस",
      copied: "लिंक कॉपी हो गया",
      copyB: "लिंक कॉपी करें",
      openB: "खोलें",
      closeB: "बंद करें",
      lkn: "अगर लिंक न खुले तो उसे कॉपी करके अपने ब्राउज़र में पेस्ट करें।",
      nav_home: "होम",
      nav_quran: "क़ुरआन और तफ़सीर",
      nav_radio: "रेडियो",
      nav_hadith: "हदीस",
      nav_adhkar: "अज़कार",
      nav_tasbeeh: "तसबीह",
      nav_ruqya: "रुक़या",
      nav_kids: "बच्चे",
      nav_lib: "लाइब्रेरी",
      nav_heritage: "मिस्र की धरोहर",
      nav_prayer: "नमाज़ का समय और क़िबला",
      nav_sites: "उपयोगी साइटें",
      ayahT: "आपके दिल के लिए एक आयत",
      another: "दूसरी आयत",
      start: "यहाँ से शुरू करें",
      shareT: "सवाब में शामिल हों",
      shareB: "WhatsApp पर शेयर करें",
      quranT: "पवित्र क़ुरआन",
      searchS: "सूरत खोजें...",
      trL: "क़ुरआन अनुवाद",
      listen: "▶ सुनें",
      play: "▶ चलाएँ",
      radioT: "लाइव ऑडियो",
      hadithT: "हदीस",
      adhkarT: "अज़कार",
      tasT: "तसबीह काउंटर",
      ruqT: "क़ुरआन और सुन्नत से रुक़या",
      kidsT: "बच्चों का कोना",
      libT: "बड़ी लाइब्रेरियाँ",
      herT: "मिस्र की धरोहर का अभिलेखागार",
      sitesT: "उपयोगी साइटें",
      prayT: "नमाज़ का समय और क़िबला",
      pshow: "समय दिखाएँ",
      pgeo: "📍 मेरा स्थान",
      qibla: "क़िबले की दिशा",
      pnote: "समय मुफ़्त Aladhan API से आपके चुने तरीके के अनुसार आता है। अपने देश का तरीका चुनें और स्थानीय कैलेंडर देखें।",
      city: "शहर",
      country: "देश",
      next: "अगला",
      loading: "लोड हो रहा है...",
      errloc: "यहाँ लोकेशन ब्लॉक है। अपना शहर और देश लिखें।",
      errcity: "शहर नहीं मिला। वर्तनी जाँचें (अंग्रेज़ी बेहतर है)।",
      deg: "° उत्तर से, घड़ी की दिशा में",
      foot: "अल्लाह इसे नेक और लाभकारी काम के रूप में क़बूल फ़रमाए 🤍",
      ar_note: "क़ुरआन, हदीस और अज़कार के मूल अरबी ही रहते हैं। क़ुरआन के अर्थ का अनुवाद रीडर के अंदर किया जा सकता है।",
      Fajr: "फ़ज्र",
      Sunrise: "सूर्योदय",
      Dhuhr: "ज़ुहर",
      Asr: "अस्र",
      Maghrib: "मग़रिब",
      Isha: "इशा"
    },
    bn: {
      nav_tafsir: "তাফসির",
      back: "ফিরে যান",
      copied: "লিংক কপি হয়েছে",
      copyB: "লিংক কপি করুন",
      openB: "খুলুন",
      closeB: "বন্ধ করুন",
      lkn: "লিংক না খুললে তা কপি করে ব্রাউজারে পেস্ট করুন।",
      nav_home: "হোম",
      nav_quran: "কুরআন ও তাফসির",
      nav_radio: "রেডিও",
      nav_hadith: "হাদিস",
      nav_adhkar: "আযকার",
      nav_tasbeeh: "তাসবিহ",
      nav_ruqya: "রুকইয়াহ",
      nav_kids: "শিশু",
      nav_lib: "লাইব্রেরি",
      nav_heritage: "মিশরের ঐতিহ্য",
      nav_prayer: "নামাজের সময় ও কিবলা",
      nav_sites: "দরকারি সাইট",
      ayahT: "আপনার হৃদয়ের জন্য একটি আয়াত",
      another: "আরেকটি আয়াত",
      start: "এখান থেকে শুরু করুন",
      shareT: "সওয়াবে অংশ নিন",
      shareB: "WhatsApp-এ শেয়ার করুন",
      quranT: "পবিত্র কুরআন",
      searchS: "সূরা খুঁজুন...",
      trL: "কুরআনের অনুবাদ",
      listen: "▶ শুনুন",
      play: "▶ চালান",
      radioT: "সরাসরি অডিও",
      hadithT: "হাদিস",
      adhkarT: "আযকার",
      tasT: "তাসবিহ কাউন্টার",
      ruqT: "কুরআন ও সুন্নাহ থেকে রুকইয়াহ",
      kidsT: "শিশুদের কর্নার",
      libT: "বড় লাইব্রেরিসমূহ",
      herT: "মিশরের ঐতিহ্যের আর্কাইভ",
      sitesT: "দরকারি সাইট",
      prayT: "নামাজের সময় ও কিবলা",
      pshow: "সময় দেখুন",
      pgeo: "📍 আমার অবস্থান",
      qibla: "কিবলার দিক",
      pnote: "সময়সূচি বিনামূল্যের Aladhan API থেকে আপনার নির্বাচিত পদ্ধতি অনুযায়ী আসে। আপনার দেশের পদ্ধতি বেছে নিন এবং স্থানীয় ক্যালেন্ডার দেখুন।",
      city: "শহর",
      country: "দেশ",
      next: "পরবর্তী",
      loading: "লোড হচ্ছে...",
      errloc: "এখানে লোকেশন বন্ধ আছে। আপনার শহর ও দেশ লিখুন।",
      errcity: "শহর পাওয়া যায়নি। বানান ঠিক আছে কিনা দেখুন (ইংরেজি ভালো কাজ করে)।",
      deg: "° উত্তর থেকে, ঘড়ির কাঁটার দিকে",
      foot: "আল্লাহ এটিকে সৎ ও কল্যাণকর আমল হিসেবে কবুল করুন 🤍",
      ar_note: "কুরআন, হাদিস ও আযকারের মূল আরবিই থাকে। কুরআনের অর্থ পাঠকের ভেতরে অনুবাদ করা যায়।",
      Fajr: "ফজর",
      Sunrise: "সূর্যোদয়",
      Dhuhr: "যোহর",
      Asr: "আসর",
      Maghrib: "মাগরিব",
      Isha: "ইশা"
    },
    pt: {
      nav_tafsir: "Tafsir",
      back: "Voltar",
      copied: "Link copiado",
      copyB: "Copiar link",
      openB: "Abrir",
      closeB: "Fechar",
      lkn: "Se o link não abrir, copie e cole no seu navegador.",
      nav_home: "Início",
      nav_quran: "Alcorão e Tafsir",
      nav_radio: "Rádio",
      nav_hadith: "Hadith",
      nav_adhkar: "Adhkar",
      nav_tasbeeh: "Tasbih",
      nav_ruqya: "Ruqyah",
      nav_kids: "Crianças",
      nav_lib: "Bibliotecas",
      nav_heritage: "Patrimônio egípcio",
      nav_prayer: "Horários de oração e Qibla",
      nav_sites: "Sites úteis",
      ayahT: "Um versículo para o seu coração",
      another: "Outro versículo",
      start: "Comece aqui",
      shareT: "Compartilhe a recompensa",
      shareB: "Compartilhar no WhatsApp",
      quranT: "O Sagrado Alcorão",
      searchS: "Buscar uma sura...",
      trL: "Tradução do Alcorão",
      listen: "▶ Ouvir",
      play: "▶ Reproduzir",
      radioT: "Áudio ao vivo",
      hadithT: "Hadith",
      adhkarT: "Adhkar",
      tasT: "Contador de tasbih",
      ruqT: "Ruqyah do Alcorão e da Sunna",
      kidsT: "Canto das crianças",
      libT: "Grandes bibliotecas",
      herT: "Arquivo do patrimônio egípcio",
      sitesT: "Sites úteis",
      prayT: "Horários de oração e Qibla",
      pshow: "Mostrar horários",
      pgeo: "📍 Minha localização",
      qibla: "Direção da Qibla",
      pnote: "Os horários vêm da API gratuita Aladhan pelo método escolhido. Escolha o método usado no seu país e confira o calendário local.",
      city: "Cidade",
      country: "País",
      next: "Próximo",
      loading: "Carregando...",
      errloc: "A localização está bloqueada aqui. Digite sua cidade e país.",
      errcity: "Cidade não encontrada. Verifique a ortografia (inglês funciona melhor).",
      deg: "° a partir do Norte, no sentido horário",
      foot: "Que Allah aceite esta obra justa e benéfica 🤍",
      ar_note: "Os textos do Alcorão, hadith e adhkar permanecem em árabe. Os significados do Alcorão podem ser traduzidos dentro do leitor.",
      Fajr: "Fajr",
      Sunrise: "Nascer do sol",
      Dhuhr: "Dhuhr",
      Asr: "Asr",
      Maghrib: "Maghrib",
      Isha: "Isha"
    },
    ru: {
      nav_tafsir: "Тафсир",
      back: "Назад",
      copied: "Ссылка скопирована",
      copyB: "Копировать ссылку",
      openB: "Открыть",
      closeB: "Закрыть",
      lkn: "Если ссылка не открывается, скопируйте её и вставьте в браузер.",
      nav_home: "Главная",
      nav_quran: "Коран и тафсир",
      nav_radio: "Радио",
      nav_hadith: "Хадисы",
      nav_adhkar: "Азкары",
      nav_tasbeeh: "Тасбих",
      nav_ruqya: "Рукья",
      nav_kids: "Детям",
      nav_lib: "Библиотеки",
      nav_heritage: "Наследие Египта",
      nav_prayer: "Время намаза и кибла",
      nav_sites: "Полезные сайты",
      ayahT: "Аят для вашего сердца",
      another: "Другой аят",
      start: "Начните здесь",
      shareT: "Поделитесь наградой",
      shareB: "Поделиться в WhatsApp",
      quranT: "Священный Коран",
      searchS: "Найти суру...",
      trL: "Перевод Корана",
      listen: "▶ Слушать",
      play: "▶ Играть",
      radioT: "Прямой эфир",
      hadithT: "Хадисы",
      adhkarT: "Азкары",
      tasT: "Счётчик тасбиха",
      ruqT: "Рукья из Корана и Сунны",
      kidsT: "Детский уголок",
      libT: "Крупные библиотеки",
      herT: "Архив наследия Египта",
      sitesT: "Полезные сайты",
      prayT: "Время намаза и кибла",
      pshow: "Показать время",
      pgeo: "📍 Моё местоположение",
      qibla: "Направление киблы",
      pnote: "Время берётся из бесплатного API Aladhan по выбранному методу. Выберите метод вашей страны и сверяйтесь с местным календарём.",
      city: "Город",
      country: "Страна",
      next: "Далее",
      loading: "Загрузка...",
      errloc: "Геолокация здесь заблокирована. Введите город и страну.",
      errcity: "Город не найден. Проверьте написание (лучше на английском).",
      deg: "° от севера по часовой стрелке",
      foot: "Пусть Аллах примет это как благое и полезное деяние 🤍",
      ar_note: "Тексты Корана, хадисов и азкаров остаются на арабском. Смыслы Корана можно перевести внутри читалки.",
      Fajr: "Фаджр",
      Sunrise: "Восход",
      Dhuhr: "Зухр",
      Asr: "Аср",
      Maghrib: "Магриб",
      Isha: "Иша"
    },
    ja: {
      nav_tafsir: "タフスィール",
      back: "戻る",
      copied: "リンクをコピーしました",
      copyB: "リンクをコピー",
      openB: "開く",
      closeB: "閉じる",
      lkn: "リンクが開かない場合は、コピーしてブラウザに貼り付けてください。",
      nav_home: "ホーム",
      nav_quran: "クルアーンとタフスィール",
      nav_radio: "ラジオ",
      nav_hadith: "ハディース",
      nav_adhkar: "アズカール",
      nav_tasbeeh: "タスビーフ",
      nav_ruqya: "ルクヤ",
      nav_kids: "キッズ",
      nav_lib: "ライブラリ",
      nav_heritage: "エジプトの遺産",
      nav_prayer: "礼拝時間とキブラ",
      nav_sites: "便利なサイト",
      ayahT: "あなたの心への節",
      another: "別の節",
      start: "ここから始める",
      shareT: "報奨を分かち合う",
      shareB: "WhatsAppで共有",
      quranT: "聖クルアーン",
      searchS: "スーラを検索...",
      trL: "クルアーン翻訳",
      listen: "▶ 聴く",
      play: "▶ 再生",
      radioT: "ライブ音声",
      hadithT: "ハディース",
      adhkarT: "アズカール",
      tasT: "タスビーフカウンター",
      ruqT: "クルアーンとスンナによるルクヤ",
      kidsT: "キッズコーナー",
      libT: "大型ライブラリ",
      herT: "エジプト遺産アーカイブ",
      sitesT: "便利なサイト",
      prayT: "礼拝時間とキブラ",
      pshow: "時間を表示",
      pgeo: "📍 現在地",
      qibla: "キブラの方角",
      pnote: "時刻は無料のAladhan APIから、選択した計算方式で取得します。お住まいの国の方式を選び、現地の暦でもご確認ください。",
      city: "都市",
      country: "国",
      next: "次へ",
      loading: "読み込み中...",
      errloc: "ここでは位置情報がブロックされています。都市名と国名を入力してください。",
      errcity: "都市が見つかりません。綴りを確認してください(英語が確実です)。",
      deg: "° 北から時計回り",
      foot: "アッラーがこれを正しい有益な行いとして受け入れてくださいますように 🤍",
      ar_note: "クルアーン、ハディース、アズカールの本文はアラビア語のままです。クルアーンの意味はリーダー内で翻訳できます。",
      Fajr: "ファジュル",
      Sunrise: "日の出",
      Dhuhr: "ズフル",
      Asr: "アスル",
      Maghrib: "マグリブ",
      Isha: "イシャー"
    },
    zh: {
      nav_tafsir: "经注",
      back: "返回",
      copied: "链接已复制",
      copyB: "复制链接",
      openB: "打开",
      closeB: "关闭",
      lkn: "如果链接打不开,请复制后粘贴到浏览器中。",
      nav_home: "首页",
      nav_quran: "古兰经与经注",
      nav_radio: "广播",
      nav_hadith: "圣训",
      nav_adhkar: "记主词",
      nav_tasbeeh: "赞珠",
      nav_ruqya: "驱邪念词",
      nav_kids: "儿童",
      nav_lib: "图书馆",
      nav_heritage: "埃及遗产",
      nav_prayer: "礼拜时间与朝向",
      nav_sites: "实用网站",
      ayahT: "触动你心灵的一节经文",
      another: "另一节",
      start: "从这里开始",
      shareT: "分享回赐",
      shareB: "通过WhatsApp分享",
      quranT: "尊贵的古兰经",
      searchS: "搜索章节...",
      trL: "古兰经译文",
      listen: "▶ 收听",
      play: "▶ 播放",
      radioT: "直播音频",
      hadithT: "圣训",
      adhkarT: "记主词",
      tasT: "赞珠计数器",
      ruqT: "来自古兰经和圣行的驱邪念词",
      kidsT: "儿童角",
      libT: "大型图书馆",
      herT: "埃及遗产档案",
      sitesT: "实用网站",
      prayT: "礼拜时间与朝向",
      pshow: "显示时间",
      pgeo: "📍 我的位置",
      qibla: "朝向(克尔白)方向",
      pnote: "时间来自免费的Aladhan API,按您选择的方法计算。请选择您所在国家使用的方法,并核对当地日历。",
      city: "城市",
      country: "国家",
      next: "下一个",
      loading: "加载中...",
      errloc: "此处无法使用定位。请输入您的城市和国家。",
      errcity: "找不到该城市。请检查拼写(用英文效果最好)。",
      deg: "° 从正北顺时针",
      foot: "愿真主接受这项正义有益的工作 🤍",
      ar_note: "古兰经、圣训和记主词原文保持阿拉伯语。古兰经的含义可在阅读器内翻译。",
      Fajr: "晨礼",
      Sunrise: "日出",
      Dhuhr: "晌礼",
      Asr: "晡礼",
      Maghrib: "昏礼",
      Isha: "宵礼"
    },
    de: {
      nav_tafsir: "Tafsir",
      back: "Zurück",
      copied: "Link kopiert",
      copyB: "Link kopieren",
      openB: "Öffnen",
      closeB: "Schließen",
      lkn: "Wenn sich der Link nicht öffnet, kopiere ihn und füge ihn in deinen Browser ein.",
      nav_home: "Start",
      nav_quran: "Koran & Tafsir",
      nav_radio: "Radio",
      nav_hadith: "Hadith",
      nav_adhkar: "Adhkar",
      nav_tasbeeh: "Tasbih",
      nav_ruqya: "Ruqyah",
      nav_kids: "Kinder",
      nav_lib: "Bibliotheken",
      nav_heritage: "Ägyptisches Erbe",
      nav_prayer: "Gebetszeiten & Qibla",
      nav_sites: "Nützliche Seiten",
      ayahT: "Ein Vers für dein Herz",
      another: "Ein anderer Vers",
      start: "Hier beginnen",
      shareT: "Teile den Lohn",
      shareB: "Auf WhatsApp teilen",
      quranT: "Der Heilige Koran",
      searchS: "Sure suchen...",
      trL: "Koran-Übersetzung",
      listen: "▶ Anhören",
      play: "▶ Abspielen",
      radioT: "Live-Audio",
      hadithT: "Hadith",
      adhkarT: "Adhkar",
      tasT: "Tasbih-Zähler",
      ruqT: "Ruqyah aus Koran und Sunna",
      kidsT: "Kinderecke",
      libT: "Große Bibliotheken",
      herT: "Archiv des ägyptischen Erbes",
      sitesT: "Nützliche Seiten",
      prayT: "Gebetszeiten & Qibla",
      pshow: "Zeiten anzeigen",
      pgeo: "📍 Mein Standort",
      qibla: "Qibla-Richtung",
      pnote: "Die Zeiten stammen von der kostenlosen Aladhan-API nach der gewählten Methode. Wähle die in deinem Land übliche Methode und prüfe deinen lokalen Kalender.",
      city: "Stadt",
      country: "Land",
      next: "Weiter",
      loading: "Wird geladen...",
      errloc: "Der Standort ist hier blockiert. Gib stattdessen Stadt und Land ein.",
      errcity: "Stadt nicht gefunden. Prüfe die Schreibweise (Englisch klappt am besten).",
      deg: "° ab Nord, im Uhrzeigersinn",
      foot: "Möge Allah dies als gutes, nützliches Werk annehmen 🤍",
      ar_note: "Koran-, Hadith- und Adhkar-Texte bleiben auf Arabisch. Die Koranbedeutungen lassen sich im Leser übersetzen.",
      Fajr: "Fajr",
      Sunrise: "Sonnenaufgang",
      Dhuhr: "Dhuhr",
      Asr: "Asr",
      Maghrib: "Maghrib",
      Isha: "Isha"
    },
    sw: {
      nav_tafsir: "Tafsir",
      back: "Rudi",
      copied: "Kiungo kimenakiliwa",
      copyB: "Nakili kiungo",
      openB: "Fungua",
      closeB: "Funga",
      lkn: "Kiungo kisipofunguka, kinakili na ubandike kwenye kivinjari chako.",
      nav_home: "Nyumbani",
      nav_quran: "Quran na Tafsir",
      nav_radio: "Redio",
      nav_hadith: "Hadithi",
      nav_adhkar: "Adhkar",
      nav_tasbeeh: "Tasbih",
      nav_ruqya: "Ruqyah",
      nav_kids: "Watoto",
      nav_lib: "Maktaba",
      nav_heritage: "Urithi wa Misri",
      nav_prayer: "Nyakati za swala na Qibla",
      nav_sites: "Tovuti muhimu",
      ayahT: "Aya kwa moyo wako",
      another: "Aya nyingine",
      start: "Anza hapa",
      shareT: "Shiriki thawabu",
      shareB: "Shiriki kwa WhatsApp",
      quranT: "Quran Tukufu",
      searchS: "Tafuta sura...",
      trL: "Tafsiri ya Quran",
      listen: "▶ Sikiliza",
      play: "▶ Cheza",
      radioT: "Sauti ya moja kwa moja",
      hadithT: "Hadithi",
      adhkarT: "Adhkar",
      tasT: "Kipimo cha tasbih",
      ruqT: "Ruqyah kutoka Quran na Sunna",
      kidsT: "Kona ya watoto",
      libT: "Maktaba kubwa",
      herT: "Hifadhi ya urithi wa Misri",
      sitesT: "Tovuti muhimu",
      prayT: "Nyakati za swala na Qibla",
      pshow: "Onyesha nyakati",
      pgeo: "📍 Eneo langu",
      qibla: "Mwelekeo wa Qibla",
      pnote: "Nyakati zinatoka kwa API ya bure ya Aladhan kwa njia unayochagua. Chagua njia inayotumika nchini kwako na uangalie kalenda yako ya ndani.",
      city: "Jiji",
      country: "Nchi",
      next: "Ifuatayo",
      loading: "Inapakia...",
      errloc: "Eneo limezuiwa hapa. Andika jiji na nchi yako badala yake.",
      errcity: "Jiji halikupatikana. Angalia tahajia (Kiingereza hufanya kazi vizuri).",
      deg: "° kutoka Kaskazini, kwa mshale wa saa",
      foot: "Mwenyezi Mungu aikubali kazi hii njema na yenye manfa 🤍",
      ar_note: "Matini ya Quran, hadithi na adhkar hubaki kwa Kiarabu. Maana za Quran zinaweza kutafsiriwa ndani ya kisomaji.",
      Fajr: "Alfajiri",
      Sunrise: "Mawio",
      Dhuhr: "Dhuhuri",
      Asr: "Asri",
      Maghrib: "Magharibi",
      Isha: "Ishae"
    },
    fa: {
      nav_tafsir: "تفسیر",
      back: "بازگشت",
      copied: "پیوند کپی شد",
      copyB: "کپی پیوند",
      openB: "باز کردن",
      closeB: "بستن",
      lkn: "اگر پیوند باز نشد، آن را کپی و در مرورگر خود جای‌گذاری کنید.",
      nav_home: "خانه",
      nav_quran: "قرآن و تفسیر",
      nav_radio: "رادیو",
      nav_hadith: "حدیث",
      nav_adhkar: "اذکار",
      nav_tasbeeh: "تسبیح",
      nav_ruqya: "رقیه",
      nav_kids: "کودکان",
      nav_lib: "کتابخانه‌ها",
      nav_heritage: "میراث مصر",
      nav_prayer: "اوقات نماز و قبله",
      nav_sites: "سایت‌های مفید",
      ayahT: "آیه‌ای برای دل شما",
      another: "آیه‌ای دیگر",
      start: "از اینجا شروع کنید",
      shareT: "در ثواب شریک شوید",
      shareB: "اشتراک در واتس‌اپ",
      quranT: "قرآن کریم",
      searchS: "جستجوی سوره...",
      trL: "ترجمه قرآن",
      listen: "▶ گوش دادن",
      play: "▶ پخش",
      radioT: "صوت زنده",
      hadithT: "حدیث",
      adhkarT: "اذکار",
      tasT: "شمارنده تسبیح",
      ruqT: "رقیه از قرآن و سنت",
      kidsT: "گوشه کودکان",
      libT: "کتابخانه‌های بزرگ",
      herT: "آرشیو میراث مصر",
      sitesT: "سایت‌های مفید",
      prayT: "اوقات نماز و قبله",
      pshow: "نمایش اوقات",
      pgeo: "📍 مکان من",
      qibla: "جهت قبله",
      pnote: "اوقات از API رایگان Aladhan با روشی که انتخاب می‌کنید به دست می‌آید. روش رایج کشور خود را انتخاب کنید و تقویم محلی را بررسی کنید.",
      city: "شهر",
      country: "کشور",
      next: "بعدی",
      loading: "در حال بارگذاری...",
      errloc: "موقعیت مکانی در اینجا مسدود است. شهر و کشور خود را بنویسید.",
      errcity: "شهر پیدا نشد. املای آن را بررسی کنید (انگلیسی بهتر جواب می‌دهد).",
      deg: "° از شمال، در جهت عقربه‌های ساعت",
      foot: "خداوند این عمل شایسته و سودمند را بپذیرد 🤍",
      ar_note: "متون قرآن، حدیث و اذکار به همان عربی می‌مانند. معانی قرآن را می‌توان درون خواننده ترجمه کرد.",
      Fajr: "فجر",
      Sunrise: "طلوع آفتاب",
      Dhuhr: "ظهر",
      Asr: "عصر",
      Maghrib: "مغرب",
      Isha: "عشاء"
    }
  },
  PN = {
    ar: {
      Fajr: "الفجر",
      Sunrise: "الشروق",
      Dhuhr: "الظهر",
      Asr: "العصر",
      Maghrib: "المغرب",
      Isha: "العشاء"
    }
  },
  LOC = {
    ar: "ar-EG",
    en: "en",
    fr: "fr",
    ur: "ur",
    id: "id",
    tr: "tr",
    es: "es",
    hi: "hi-IN",
    bn: "bn",
    pt: "pt",
    ru: "ru",
    ja: "ja",
    zh: "zh-CN",
    de: "de",
    sw: "sw",
    fa: "fa"
  };
var LG = "ar";
var L = function L(a) {
  var t = (I[LG] || {})[a];
  return t || (LG == "ar" ? null : (I.en || {})[a]);
};
var ICM = {
  "🏠": '<path d="M12 3l9 8h-3v9h-4v-6h-4v6H6v-9H3z"/>',
  "🕌": '<path d="M12 2c3 2.5 5 5 5 8v9h-3v-4a2 2 0 1 0-4 0v4H7v-9c0-3 2-5.5 5-8zM3.5 6h2v14h-2zM18.5 6h2v14h-2zM2 20h20v2H2z"/>',
  "📖": '<path d="M2.5 5.5h5a3.5 3.5 0 0 1 3.5 3.5V20a3 3 0 0 0-3-3H2.5zM21.5 5.5h-5A3.5 3.5 0 0 0 13 9V20a3 3 0 0 1 3-3h5.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>',
  "📻": '<path d="M6.8 5.2l10 3-.3 1.3H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h9.7L6.2 6.6zM7.5 18.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm9.5-5h4v2h-4z"/>',
  "📚": '<path d="M2.5 5.5h5a3.5 3.5 0 0 1 3.5 3.5V20a3 3 0 0 0-3-3H2.5zM21.5 5.5h-5A3.5 3.5 0 0 0 13 9V20a3 3 0 0 1 3-3h5.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>',
  "📜": '<path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v4h4M9 11h6M9 15h6M9 19h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  "📿": '<path d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM5 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm14 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3.5 10.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm17 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM6 15.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm12 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM12 15a2.2 2.2 0 0 1 2.2 2.2V22h-4.4v-4.8A2.2 2.2 0 0 1 12 15z"/>',
  "🌟": '<path d="M12 2l2.6 6.6L21 9.2l-5 4.4 1.5 6.9L12 16.9l-5.5 3.6L8 13.6 3 9.2l6.4-.6z"/>',
  "🔢": '<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 3v4h10V6zm5 7.2a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2z"/>',
  "🛡️": '<path d="M12 2l8 3v6c0 5.5-3.4 9.4-8 11-4.6-1.6-8-5.5-8-11V5z"/>',
  "👶": '<path d="M12 2a5 5 0 0 1 5 5c0 3-2.2 5.5-5 5.5S7 10 7 7a5 5 0 0 1 5-5zM6 22c0-4 2.7-6.5 6-6.5s6 2.5 6 6.5z"/>',
  "🏺": '<path d="M9 2h6v3c2.8 1 4 3 4 5.5S17 16 15 17v3H9v-3c-2-1-4-3.5-4-6.5S6.2 6 9 5z"/>',
  "🌐": '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2c1.5 1.6 2.5 4.3 2.7 8H9.3c.2-3.7 1.2-6.4 2.7-8zM8 4.6C6.6 6 5.7 8.6 5.4 12H2.8A9.2 9.2 0 0 1 8 4.6zm8 0A9.2 9.2 0 0 1 21.2 12h-2.6c-.3-3.4-1.2-6-2.6-7.4zM2.8 14h2.6c.3 3.4 1.2 6 2.6 7.4A9.2 9.2 0 0 1 2.8 14zm6.5 0h5.4c-.2 3.7-1.2 6.4-2.7 8-1.5-1.6-2.5-4.3-2.7-8zm9.3 0h2.6a9.2 9.2 0 0 1-5.2 7.4c1.4-1.4 2.3-4 2.6-7.4z"/>',
  "☰": '<path d="M3.5 5.5h17v2.6h-17zM3.5 10.7h17v2.6h-17zM3.5 15.9h17v2.6h-17z"/>',
  "🌙": '<path d="M20.5 14.5A9 9 0 1 1 9.5 3.5a7.2 7.2 0 0 0 11 11z"/>',
  "☀️": '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M19.4 4.6l-1.8 1.8M6.4 17.6l-1.8 1.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" fill="none"/>',
  "⬇️": '<path d="M11 3h2v8.2l3-3 1.4 1.4-5.4 5.4-5.4-5.4L8 8.2l3 3zM4 17.5h16V21H4z"/>',
  "◐": '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.2v15.6a7.8 7.8 0 0 1 0-15.6z"/>',
  "🕯️": '<path d="M12 21C7 16.5 3 13 3 8.8 3 5.9 5.2 4 7.5 4c1.8 0 3.4 1 4.5 2.6C13.1 5 14.7 4 16.5 4 18.8 4 21 5.9 21 8.8c0 4.2-4 7.7-9 12.2z"/>',
  "🤍": '<path d="M12 21C7 16.5 3 13 3 8.8 3 5.9 5.2 4 7.5 4c1.8 0 3.4 1 4.5 2.6C13.1 5 14.7 4 16.5 4 18.8 4 21 5.9 21 8.8c0 4.2-4 7.7-9 12.2z"/>',
  "✨": '<path d="M11 4l1.7 4.8 4.8 1.7-4.8 1.7L11 17l-1.7-4.8-4.8-1.7 4.8-1.7zM18.5 14l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"/>',
  "📲": '<path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4 16.3a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/>',
  "🟢": '<circle cx="12" cy="12" r="9" fill="#25d366"/>',
  "🌿": '<path d="M20 4C10 4 4 10 4 18v2h2c8 0 14-6 14-16zM6.5 17.5c2-5 5.5-8.5 9.5-10.5-3.5 3-7 7-8 11z"/>',
  "💡": '<path d="M12 2a6 6 0 0 0-4 10.5c.8.8 1.3 1.7 1.5 2.5h5c.2-.8.7-1.7 1.5-2.5A6 6 0 0 0 12 2zM9.5 17h5v1a2.5 2.5 0 0 1-5 0z"/>',
  "📘": '<path d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 4h8v2H8z"/>',
  "✈️": '<path d="M2.5 10.5L21 3l-7.5 18.5-2.2-7.3z"/>',
  "🎵": '<path d="M10 3l10-1v13a3.5 3.5 0 1 1-2-3.2V6.5L12 7.2v10.3a3.5 3.5 0 1 1-2-3.2z"/>',
  "📸": '<path d="M9 4l1.5-2h3L15 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z"/>',
  "📍": '<path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5A2.5 2.5 0 1 0 12 11.5 2.5 2.5 0 0 0 12 6.5z"/>',
  "🔖": '<path d="M7 2h10a2 2 0 0 1 2 2v18l-7-4.5L5 22V4a2 2 0 0 1 2-2z"/>',
  "📄": '<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5zM8 12h8v1.6H8zM8 16h8v1.6H8z"/>',
  "✅": '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 13.5l-4-4 1.6-1.6 2.4 2.4 5.9-5.9 1.6 1.6z"/>',
  "🧭": '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.5 5.5l-2 5.5-5.5 2 2-5.5zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
  "📺": '<path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6v2h3v1.5H7V21h3v-2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
  "📥": '<path d="M4 4h16a1.5 1.5 0 0 1 1.5 1.5V15h-5a3.5 3.5 0 0 1-7 0H2.5V5.5A1.5 1.5 0 0 1 4 4zM11 7h2v5l2-2 1.4 1.4L12 15.8 7.6 11.4 9 10l2 2zM2.5 17h6.2a4.5 4.5 0 0 0 6.6 0h6.2V20H2.5z"/>',
  "📅": '<path d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2V2zm12 7H5v10h14V9zM6.6 11h3v3h-3z"/>',
  "⚖": '<path d="M12 3v18M8 21h8M3 7h18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6 7l-3 6a3 3 0 0 0 6 0z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 7l-3 6a3 3 0 0 0 6 0z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  "🔎": '<path d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.1 4.1-1.6 1.6-4.1-4.1A7.5 7.5 0 1 1 10.5 3zm0 2.2a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6z"/>'
};
function icE(a) {
  return ICM[a] ? '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + ICM[a] + "</svg>" : a;
}
var _SIC = {};
function secIcon(a) {
  if (_SIC[a] !== void 0) return _SIC[a];
  var t = document.getElementById(a),
    e = "";
  if (t) {
    var n = t.querySelector("h2 svg");
    n && (e = n.innerHTML || "");
  }
  return _SIC[a] = e, e;
}
function navIco(a, t) {
  var e = secIcon(a);
  return e ? '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + e + "</svg>" : icE(t);
}
function tl(a) {
  return navIco(a[0], a[1]) + " " + (L("nav_" + a[0]) || a[2]);
}
var GRP = [["القرآن والتفسير", ["quran", "search", "tafsir"]], ["الحديث والعلم", ["hadith", "htopic", "fatwa", "quiz"]], ["العبادة والذكر", ["prayer", "adhkar", "tasbeeh", "ruqya", "radio"]], ["المواسم والأدوات", ["ramadan", "hijri", "zakat"]], ["الأطفال والمكتبة", ["kids", "lib", "heritage", "sites"]], ["عن الموقع", ["rights"]]];
function buildNav() {
  var a = {};
  tabs.forEach(function (i) {
    a[i[0]] = i;
  });
  var t = "",
    e = {},
    n = {},
    r = a.home;
  r && (t += "<button data-id=\"home\" onclick=\"show('home')\">" + tl(r) + "</button>", e.home = 1, n[tl(r)] = 1), GRP.forEach(function (i) {
    var s = i[1].filter(function (c) {
      return a[c] && !e[c];
    });
    s.length && (t += '<div class="navg">' + i[0] + "</div>", s.forEach(function (c) {
      e[c] = 1;
      var u = tl(a[c]);
      n[u] || (n[u] = 1, t += '<button data-id="' + c + "\" onclick=\"show('" + c + "')\">" + u + "</button>");
    }));
  }), tabs.forEach(function (i) {
    if (!e[i[0]]) {
      var s = tl(i);
      n[s] || (n[s] = 1, t += '<button data-id="' + i[0] + "\" onclick=\"show('" + i[0] + "')\">" + s + "</button>");
    }
  }), $("dnav").innerHTML = t;
  var o = ["quran", "prayer", "search", "fahras", "adhkar", "hadith", "tafsir", "kids"];
  $("shortcuts").innerHTML = o.map(function (i) {
    var s = tabs.filter(function (c) {
      return c[0] === i;
    })[0];
    return s ? "<button onclick=\"show('".concat(i, "')\">").concat(tl(s), "</button>") : "";
  }).join("");
}
function hijriNow() {
  try {
    return new Intl.DateTimeFormat(LOC[LG] + "-u-ca-islamic-umalqura", {
      dateStyle: "full"
    }).format(new Date()).replace(/\s(\S+)\s(\S+)$/, " $1 $2");
  } catch (_unused) {
    return "";
  }
}
function setLang(a) {
  LG = a;
  try {
    localStorage.setItem("lg", a);
  } catch (_unused2) {}
  var t = a == "ar" || a == "ur" || a == "fa";
  document.documentElement.lang = a, document.documentElement.dir = t ? "rtl" : "ltr", $("lang").value = a, document.querySelectorAll("[data-i]").forEach(function (r) {
    r.dataset.ar || (r.dataset.ar = r.textContent), r.textContent = L(r.dataset.i) || r.dataset.ar;
  }), document.querySelectorAll("[data-ip]").forEach(function (r) {
    r.dataset.ar || (r.dataset.ar = r.placeholder);
    var o = r.dataset.ip;
    r.placeholder = L(o) || (o == "city" ? "المدينة (بالإنجليزية)" : o == "country" ? "الدولة (بالإنجليزية)" : r.dataset.ar);
  });
  var e = $("foot");
  e && !e.classList.contains("jfoot") && (e.innerHTML = (L("foot") || "جعله الله عملاً صالحاً متقبلاً يُنتفع به إلى يوم القيامة 🤍").replace(/🤍/g, icE("🤍"))), buildNav(), $("hjnow").textContent = hijriNow(), PD && renderP(PD);
  var n = $("arn");
  n.style.display = LG == "ar" ? "none" : "block", n.textContent = L("ar_note") || "";
}
function toggleTheme() {
  var a = document.body.classList.toggle("dark"),
    t = $("thm");
  t && (t.innerHTML = icE(a ? "☀️" : "🌙"));
  try {
    localStorage.setItem("th", a ? "d" : "l");
  } catch (_unused3) {}
}
var PD = null;
var dstr = function dstr() {
  var a = new Date();
  return String(a.getDate()).padStart(2, "0") + "-" + String(a.getMonth() + 1).padStart(2, "0") + "-" + a.getFullYear();
};
function _pv(i) {
  var x = document.getElementById(i);
  return x ? x.value : "";
}
function prayURL(a, t, e) {
  var q = "https://api.aladhan.com/v1/timings/" + dstr() + "?latitude=" + a + "&longitude=" + t,
    o = _pv("pm");
  e = e === undefined || e === null || e === "" ? o : e;
  if (e) q += "&method=" + e;
  var s = _pv("psch");
  if (s === "0" || s === "1") q += "&school=" + s;
  var l = _pv("plat");
  if (l) q += "&latitudeAdjustmentMethod=" + l;
  return q;
}
function praySafe(a, t, e) {
  return j(prayURL(a, t, e)).then(function (r) {
    var d = r && r.data;
    if (!d || !d.timings) throw new Error("bad");
    d._src = "aladhan";
    return d;
  }).catch(function () {
    try {
      var d = window.prayLocal(a, t).data;
      d._src = "local";
      return d;
    } catch (err) {
      throw err;
    }
  });
}
function getP() {
  return _getP.apply(this, arguments);
}
function _getP() {
  _getP = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var a, t, e, n, r, _r, o, i, s, _t4, _t5, _t6;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          a = $("pc").value.trim(), t = $("pk").value.trim();
          if (a) {
            _context3.n = 1;
            break;
          }
          $("pmsg").textContent = L("errcity") || "اكتب اسم المدينة والدولة بالإنجليزية";
          return _context3.a(2);
        case 1:
          $("pmsg").textContent = L("loading") || "جارٍ التحميل...";
          e = $("pm").value;
          n = null;
          try {
            n = window.cityFind ? window.cityFind(a) : null;
          } catch (_unused40) {}
          if (!n) {
            _context3.n = 5;
            break;
          }
          _context3.p = 2;
          _context3.n = 3;
          return praySafe(n.latitude, n.longitude, e);
        case 3:
          r = _context3.v;
          r.meta.latitude = n.latitude, r.meta.longitude = n.longitude, r.meta.city = n.name, r._city = n.name, window._prayLast = {
            lat: n.latitude,
            lng: n.longitude,
            city: n.name,
            c: a,
            k: t
          };
          try {
            localStorage.setItem("pl", JSON.stringify({
              c: a,
              k: t,
              m: e,
              s: _pv("psch"),
              l: _pv("plat"),
              lat: n.latitude,
              lng: n.longitude,
              city: n.name
            }));
          } catch (_unused41) {}
          renderP(r);
          return _context3.a(2);
        case 4:
          _context3.p = 4;
          _t4 = _context3.v;
        case 5:
          _context3.p = 5;
          _context3.n = 6;
          return j("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(a) + "&count=10&language=en&format=json");
        case 6:
          _t5 = _context3.v.results;
          if (_t5) {
            _context3.n = 7;
            break;
          }
          _t5 = [];
        case 7:
          _r = _t5;
          o = t.toLowerCase();
          i = _r.find(function (c) {
            return o && c.country && c.country.toLowerCase() == o;
          }) || _r.find(function (c) {
            return o && c.country && (c.country.toLowerCase().includes(o) || o.includes(c.country.toLowerCase()));
          }) || _r[0];
          if (i) {
            _context3.n = 8;
            break;
          }
          throw 0;
        case 8:
          _context3.n = 9;
          return praySafe(i.latitude, i.longitude, e);
        case 9:
          s = _context3.v;
          s.meta.latitude = i.latitude, s.meta.longitude = i.longitude, s._city = i.name, window._prayLast = {
            lat: i.latitude,
            lng: i.longitude,
            city: i.name,
            c: a,
            k: t
          };
          try {
            localStorage.setItem("pl", JSON.stringify({
              c: a,
              k: t,
              m: e,
              s: _pv("psch"),
              l: _pv("plat"),
              lat: i.latitude,
              lng: i.longitude,
              city: i.name
            }));
          } catch (_unused43) {}
          renderP(s);
          _context3.n = 11;
          break;
        case 10:
          _context3.p = 10;
          _t6 = _context3.v;
          $("pmsg").textContent = "مش لاقي المدينة في القائمة المحلية، ومحتاج نت للبحث عنها. اكتب الاسم بالإنجليزية أو استخدم «موقعي».";
        case 11:
          return _context3.a(2);
      }
    }, _callee3, null, [[5, 10], [2, 4]]);
  }));
  return _getP.apply(this, arguments);
}
function geoP() {
  if (!navigator.geolocation) {
    $("pmsg").textContent = L("errloc") || "تحديد الموقع غير متاح هنا. اكتب مدينتك ودولتك";
    return;
  }
  $("pmsg").textContent = L("loading") || "جارٍ التحميل...", navigator.geolocation.getCurrentPosition(/*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(a) {
      var t, la, lo, ci, e, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
            t = $("pm").value;
            la = a.coords.latitude;
            lo = a.coords.longitude;
            ci = (window.cityNear ? window.cityNear(la, lo) : null) || "";
            _context.n = 1;
            return praySafe(la, lo, t);
          case 1:
            e = _context.v;
            e.meta.latitude = la, e.meta.longitude = lo, e._city = ci, window._prayLast = {
              lat: la,
              lng: lo,
              city: ci,
              c: _pv("pc"),
              k: _pv("pk")
            };
            try {
              localStorage.setItem("pl", JSON.stringify({
                c: _pv("pc"),
                k: _pv("pk"),
                m: t,
                s: _pv("psch"),
                l: _pv("plat"),
                lat: la,
                lng: lo,
                city: ci
              }));
            } catch (_unused4) {}
            renderP(e);
            _context.n = 3;
            break;
          case 2:
            _context.p = 2;
            _t = _context.v;
            $("pmsg").textContent = "Error";
          case 3:
            return _context.a(2);
        }
      }, _callee, null, [[0, 2]]);
    }));
    return function (_x2) {
      return _ref.apply(this, arguments);
    };
  }(), function () {
    $("pmsg").textContent = L("errloc") || "تحديد الموقع محجوب هنا. اكتب مدينتك ودولتك";
  }, {
    timeout: 1e4
  });
}
var PR = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"],
  pname = function pname(a) {
    return LG == "ar" ? PN.ar[a] : I[LG][a];
  };
setInterval(function () {
  try {
    var d = new Date().toDateString();
    if (d !== _prayDay) {
      _prayDay = d;
      if (PD) getP();
    }
  } catch (e) {}
}, 60000);
document.addEventListener("visibilitychange", function () {
  try {
    if (!document.hidden && PD) {
      var d = new Date().toDateString();
      if (d !== _prayDay) {
        _prayDay = d;
        getP();
      }
    }
  } catch (e) {}
});
var _prayRetry = 0,
  _prayDay = new Date().toDateString();
function prayDayOK(a) {
  try {
    var g = a && a.date && a.date.gregorian && a.date.gregorian.date;
    if (!g) return true;
    var d = new Date(),
      ds = ("0" + d.getDate()).slice(-2) + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + d.getFullYear();
    return g === ds;
  } catch (e) {
    return true;
  }
}
function renderP(a) {
  if (!prayDayOK(a)) {
    $("ptimes").innerHTML = "";
    var _n = $("pnext");
    _n && (_n.textContent = "");
    if (_prayRetry++ < 1) {
      $("pmsg").textContent = "المواقيت اللي وصلت مش بتاعة النهاردة، بنحدّثها…";
      setTimeout(function () {
        try {
          getP();
        } catch (e) {}
      }, 700);
    } else $("pmsg").textContent = "تعذّر تحديث المواقيت دلوقتي. اضغط «مواقيت الصلاة» تاني، أو اقفل الصفحة وافتحها.";
    return;
  }
  PD = a, $("pmsg").textContent = "";
  var _ct = $("pcity");
  if (_ct) {
    var _cn = a._city || a.meta && a.meta.city || "";
    var _sr = a._src === "local" ? " • حساب محلي تقديري" : "";
    var _kc = $("pk") && $("pk").value || "";
    if (/^[A-Za-z]{2,3}$/.test(_kc)) _kc = "";
    _ct.textContent = (_cn ? _cn + (_kc ? " — " + _kc : "") : "موقعك الحالي") + _sr;
  }
  var t = a.timings;
  var e = document.getElementById("pnote");
  e && (e.style.display = "block"), $("ptimes").innerHTML = PR.map(function (p) {
    return "<div id=\"p_".concat(p, "\"><b>").concat(pname(p), "</b><span>").concat(t[p].slice(0, 5), "</span></div>");
  }).join("");
  var n = a.date.hijri;
  $("hj").textContent = (LG == "ar" ? n.weekday.ar + " " : "") + n.day + " " + (LG == "ar" ? n.month.ar : n.month.en) + " " + n.year + " هـ • " + a.meta.timezone;
  var r;
  try {
    var p = new Intl.DateTimeFormat("en-GB", {
      timeZone: a.meta.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: !1
    }).format(new Date()).split(":");
    r = +p[0] * 60 + +p[1];
  } catch (_unused6) {
    var v = new Date();
    r = v.getHours() * 60 + v.getMinutes();
  }
  var o = null,
    i = 0;
  var _iterator = _createForOfIteratorHelper(PR),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _p2 = _step.value;
      if (_p2 == "Sunrise") continue;
      var _t$_p2$split = t[_p2].split(":"),
        _t$_p2$split2 = _slicedToArray(_t$_p2$split, 2),
        _v2 = _t$_p2$split2[0],
        b = _t$_p2$split2[1],
        m = +_v2 * 60 + +b;
      if (m > r) {
        o = _p2, i = m - r;
        break;
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  if (!o) {
    o = "Fajr";
    var _t$Fajr$split = t.Fajr.split(":"),
      _t$Fajr$split2 = _slicedToArray(_t$Fajr$split, 2),
      _p = _t$Fajr$split2[0],
      _v = _t$Fajr$split2[1];
    i = 1440 - r + +_p * 60 + +_v;
  }
  var s = $("p_" + o);
  s && s.classList.add("nx"), $("pnext").textContent = (L("next") || "الصلاة القادمة") + ": " + pname(o) + " • " + Math.floor(i / 60) + ":" + String(i % 60).padStart(2, "0");
  var c = +a.meta.latitude,
    u = +a.meta.longitude,
    l = Math.PI / 180,
    h = 21.4225 * l,
    d = 39.8262 * l,
    f = d - u * l;
  var y = Math.atan2(Math.sin(f) * Math.cos(h), Math.cos(c * l) * Math.sin(h) - Math.sin(c * l) * Math.cos(h) * Math.cos(f)) / l;
  y = (y + 360) % 360, $("qarr").style.transform = "rotate(" + y + "deg)", $("qd").textContent = Math.round(y) + (L("deg") || "° من الشمال مع عقارب الساعة");
}
function initP() {
  var _n = 0;
  function _boot() {
    if (typeof window.prayFrom !== "function" && _n++ < 12) {
      setTimeout(_boot, 300);
      return;
    }
    try {
      var e = JSON.parse(localStorage.getItem("pl") || "null");
      if (e && !(e.lat == null && /^(disuq|دسوق)$/i.test((e.c || "").trim()))) {
        $("pc") && ($("pc").value = e.c || ""), $("pk") && ($("pk").value = e.k || ""), $("pm") && ($("pm").value = e.m || ""), $("psch") && ($("psch").value = e.s === "1" ? "1" : "0"), $("plat") && ($("plat").value = e.l || "");
        if (e.lat != null && e.lng != null) {
          window.prayFrom(+e.lat, +e.lng, e.city || "", e.m || undefined, {
            c: e.c || "",
            k: e.k || ""
          });
          return;
        }
        if (e.c) {
          getP();
          return;
        }
      }
    } catch (x) {}
    try {
      var tz = "";
      try {
        tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      } catch (x) {}
      var c = window.cityByTZ ? window.cityByTZ(tz) : null;
      if (c) {
        $("pc") && ($("pc").value = c.en || ""), $("pk") && ($("pk").value = c.cc || "");
        window.prayFrom(c.lat, c.lon, c.ar, "", {
          c: c.en || "",
          k: c.cc || ""
        });
        return;
      }
    } catch (x) {}
    var z = $("pcity");
    z && (z.textContent = "حدّد مدينتك أو اضغط «موقعي» لعرض مواقيت مكانك.");
  }
  setTimeout(_boot, 0);
}
buildNav(), $("sl").innerHTML = mk(SITES);
try {
  var HSITE = [[1, "📖"], [4, "📚"], [8, "💡"], [9, "🕌"], [11, "📜"], [13, "📚"], [3, "📻"], [18, "🏺"]];
  document.getElementById("hsl").innerHTML = HSITE.map(function (a) {
    var t = SITES[a[0]];
    return '<a class="scard" target="_blank" rel="noopener" href="' + t[2] + '"><span class="sic">' + icE(a[1]) + "</span><b>" + t[0] + '</b><span class="sd">' + t[1] + "</span></a>";
  }).join("");
} catch (_unused7) {}
$("share").href = "https://wa.me/?text=" + encodeURIComponent("موقع جنة القرءان: القرآن والتفسير والحديث والأذكار والإذاعة. انشر تؤجر 🤍 " + SITE);
function menu(a) {
  document.body.classList.toggle("open", !!a);
}
try {
  if (localStorage.getItem("th") == "d") {
    document.body.classList.add("dark");
    var tb = $("thm");
    tb && (tb.innerHTML = icE("☀️"));
  }
} catch (_unused8) {}
try {
  localStorage.getItem("hc") == "1" && document.body.classList.add("hc");
} catch (_unused9) {}
function hcT() {
  var a = document.body.classList.toggle("hc");
  try {
    localStorage.setItem("hc", a ? "1" : "0");
  } catch (_unused0) {}
  toast(a ? "تم تفعيل المظهر الواضح" : "تم التبديل للمظهر الفاتح");
}
setLang(function () {
  var a = "";
  try {
    a = localStorage.getItem("lg") || "";
  } catch (_unused1) {}
  return a || (a = "ar"), a;
}());
function hideSplash() {
  var sp = $("splash");
  if (sp && sp.classList) sp.classList.add("hide");
}
setTimeout(hideSplash, 3200);
var inited = {};
var NAV = ["home"];
function show(a, t) {
  if (a === "tajweed") {
    location.href = "/tajweed/";
    return;
  }
  if (a === "ramadanplan") {
    location.href = "/ramadan/";
    return;
  }
  if (a === "hadith") {
    setTimeout(function () {
      try {
        hFirst();
      } catch (e) {}
    }, 700);
  }
  if (a === "tadabbur" || a === "cards" || a === "problems" || a === "m3jam" || a === "alam" || a === "muraja3a" || a === "khatma" || a === "ayah") {
    location.href = "/" + a + "/";
    return;
  }
  if (!t && a != NAV[NAV.length - 1]) {
    NAV.push(a);
    try {
      history.pushState({
        s: a
      }, "");
    } catch (_unused10) {}
  }
  menu(0);
  try {
    window.speechSynthesis && speechSynthesis.speaking && speechSynthesis.cancel(), document.querySelectorAll(".ttsb").forEach(function (i) {
      i.style.background = "";
    });
  } catch (_unused11) {}
  if (document.querySelectorAll("section").forEach(function (i) {
    return i.classList.toggle("on", i.id == a);
  }), document.querySelectorAll("#dnav button").forEach(function (i) {
    return i.classList.toggle("on", i.dataset.id == a);
  }), scrollTo(0, 0), a === "quran") try {
    var _sp = (location.search.match(/[?&]s=(\d{1,3})/) || [])[1],
      e = _sp || localStorage.getItem("sami.lastSura");
    if (!e) {
      var n = JSON.parse(localStorage.getItem("jq_last") || "null");
      n && (e = n.s || n.surah);
    }
    e || (e = "1"), window.__jqIdxWanted || (window.__pendingSura = e, setTimeout(function () {
      openS(e);
    }, 800));
  } catch (_unused12) {}
  if (!inited[a]) {
    var r = {
        fahras: "fhInit",
        quran: "initQ",
        tafsir: "initT",
        radio: "initR",
        hadith: "initH",
        adhkar: "renderAK",
        prayer: "initP",
        ruqya: "loadRuqya",
        tasbeeh: "setT",
        zakat: "initZ",
        search: "initSrch",
        fatwa: "initFt",
        htopic: "initHT",
        ramadan: "initRM",
        hijri: "initHJ",
        kids: "kmInit",
        rijal: "renderRijal",
        cards: "cgInit",
        duaa: "duInit",
        wasaya: "wsInit",
        lugha: "ltInit",
        tadabbur: "tdInit",
        asmaa: "asInit",
        ad3iya: "adInit",
        seera: "srInit",
        wirdp: "wpInit",
        rattil: "rtInit",
        qradio: "qrInit"
      },
      o = r[a] ? window[r[a]] : null;
    if (typeof o == "function") {
      inited[a] = 1;
      try {
        o();
      } catch (i) {
        try {
          console.warn("init " + a, i);
        } catch (_unused13) {}
      }
    } else window.__irt = window.__irt || {}, __irt[a] = (__irt[a] || 0) + 1, __irt[a] <= 10 && setTimeout(function () {
      var i = document.getElementById(a);
      !inited[a] && i && i.classList.contains("on") && show(a, 1);
    }, 300);
  }
}
function goBack() {
  if (NAV.length > 1) try {
    history.back();
  } catch (_unused14) {
    NAV.pop(), show(NAV[NAV.length - 1], 1);
  } else show("home", 1);
}
function dlBlob(a, t) {
  try {
    var e = URL.createObjectURL(a),
      n = document.createElement("a");
    return n.href = e, n.download = t, n.rel = "noopener", document.body.appendChild(n), n.click(), setTimeout(function () {
      URL.revokeObjectURL(e), n.parentNode && n.parentNode.removeChild(n);
    }, 8e3), !0;
  } catch (_unused15) {
    return !1;
  }
}
function dlText(a, t) {
  try {
    return dlBlob(new Blob(["\uFEFF" + t], {
      type: "text/plain;charset=utf-8"
    }), a);
  } catch (_unused16) {
    return !1;
  }
}
function dlName(a) {
  var t = new Date();
  return "jannat-" + a + "-" + t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2) + ".txt";
}
function secDownload() {
  var a = document.querySelector("section.on");
  if (a) {
    var t = a.querySelector("h2"),
      e = (t ? t.textContent : "").replace(/\s+/g, " ").trim() || "جنة القرءان",
      n = [].slice.call(a.querySelectorAll(".bk")),
      r = [];
    n.forEach(function (l) {
      r.push(l.style.display), l.style.display = "none";
    });
    var o = "";
    try {
      o = a.innerText || a.textContent || "";
    } catch (_unused17) {
      o = "";
    }
    if (n.forEach(function (l, h) {
      l.style.display = r[h];
    }), o = o.replace(/\n{3,}/g, "\n\n").trim(), !o) {
      toast("لا يوجد نص لتنزيله");
      return;
    }
    var i = new Date(),
      s = i.getFullYear() + "-" + ("0" + (i.getMonth() + 1)).slice(-2) + "-" + ("0" + i.getDate()).slice(-2),
      c = "\u062C\u0646\u0629 \u0627\u0644\u0642\u0631\u0621\u0627\u0646\n" + e + "\n" + s + "\n\u0627\u0644\u0645\u0635\u062F\u0631: https://samisaleh875-ai.github.io/\n------------------------------\n\n",
      u = /\uFD3F/.test(o) || a.id == "quran" || a.id == "tafsir" ? "\n\n------------------------------\n\u0646\u0635 \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0643\u0631\u064A\u0645: \u0645\u0634\u0631\u0648\u0639 \u062A\u0646\u0632\u064A\u0644 (Tanzil) \u2014 https://tanzil.net \u2014 CC BY 3.0. \u064A\u064F\u0646\u0633\u062E \u0627\u0644\u0646\u0635 \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631 \u0645\u0639 \u0630\u0643\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u0648\u0627\u0644\u0631\u0627\u0628\u0637.\n" : "";
    toast(dlText(dlName(a.id), c + o + u) ? "تم تنزيل النص في مجلد التنزيلات" : "تعذر التنزيل");
  }
}
var OV = [],
  webDepth = 0,
  exitArmed = !1;
function hPush(a) {
  try {
    history.pushState(a, "");
  } catch (_unused18) {}
  webDepth++;
}
hPush({
  trap: 1
});
function ovPush(a) {
  OV.indexOf(a) > -1 || (OV.push(a), hPush({
    ov: a
  }));
}
function closeOvUI(a) {
  if (a == "ssheet") document.getElementById("ssheet").classList.remove("on");else if (a == "isheet") document.getElementById("isheet").classList.remove("on");else if (a == "lksheet") {
    var t = document.getElementById("lksheet");
    t && (t.style.display = "none");
  }
}
function ovBack(a) {
  if (OV[OV.length - 1] == a) try {
    history.back();
  } catch (_unused19) {
    OV.pop(), closeOvUI(a);
  } else {
    var t = OV.indexOf(a);
    t > -1 && OV.splice(t, 1), closeOvUI(a);
  }
}
addEventListener("popstate", function () {
  if (webDepth--, document.body.classList.contains("open")) {
    menu(0), hPush({
      s: NAV[NAV.length - 1]
    });
    return;
  }
  if (OV.length) {
    closeOvUI(OV.pop());
    return;
  }
  if (NAV.length > 1) {
    NAV.pop(), show(NAV[NAV.length - 1], 1);
    return;
  }
  exitArmed ? hPush({
    trap: 1
  }) : (exitArmed = !0, toast(typeof L == "function" && L("exitT") || "اضغط رجوع مرة أخرى للخروج"), setTimeout(function () {
    exitArmed = !1, hPush({
      trap: 1
    });
  }, 2500));
});
try {
  var _Cap = window.Capacitor;
  _Cap && _Cap.Plugins && _Cap.Plugins.App && _Cap.Plugins.App.addListener("backButton", function () {
    if (document.body.classList.contains("open")) {
      menu(0);
      return;
    }
    if (webDepth > 0) try {
      history.back();
    } catch (_unused20) {} else _Cap.Plugins.App.exitApp();
  });
} catch (_unused21) {}
function lkShow() {
  var a = $("lksheet");
  a.style.display != "block" && (a.style.display = "block", ovPush("lksheet"));
}
function lkHide() {
  OV.indexOf("lksheet") > -1 ? ovBack("lksheet") : $("lksheet").style.display = "none";
}
document.querySelectorAll("section").forEach(function (a) {
  a.id != "home" && a.insertAdjacentHTML("afterbegin", "<div class=\"bk\"><button onclick=\"goBack()\"><span data-i=\"back\">\u2190 \u0631\u062C\u0648\u0639</span></button><button onclick=\"history.forward()\" aria-label=\"\u062A\u0642\u062F\u0645\"><span>\u2192 \u062A\u0642\u062F\u0645</span></button><button data-i=\"nav_home\" onclick=\"show('home')\" aria-label=\"home\">\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629</button><button class=\"ttsb\" data-i=\"ttsBtn\" onclick=\"ttsT(this)\">\u0627\u0633\u062A\u0645\u0639 \u0644\u0644\u0635\u0641\u062D\u0629</button><button data-i=\"dlBtn\" onclick=\"secDownload()\" title=\"\u062A\u0646\u0632\u064A\u0644 \u0646\u0635 \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629\">\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629</button></div>");
}), setLang(LG);
function toast(a) {
  var t = $("toast");
  t.textContent = a, t.style.display = "block", clearTimeout(toast.t), toast.t = setTimeout(function () {
    return t.style.display = "none";
  }, 2600);
}
function copyU(a) {
  var t = function t() {
    return toast(L("copied") || "تم نسخ الرابط");
  };
  try {
    navigator.clipboard.writeText(a).then(t, function () {
      return e();
    });
  } catch (_unused22) {
    e();
  }
  function e() {
    var n = $("lk");
    lkShow(), n.value = a, n.focus(), n.select();
    try {
      document.execCommand("copy"), t();
    } catch (_unused23) {}
  }
}
function openExt(a) {
  try {
    var t = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser;
    if (t) {
      t.open({
        url: a
      });
      return;
    }
  } catch (_unused24) {}
  var e = null;
  try {
    e = window.open(a, "_blank", "noopener");
  } catch (_unused25) {}
  if (!e) try {
    e = window.top.open(a, "_blank");
  } catch (_unused26) {}
  e || (lkShow(), $("lk").value = a, $("lkgo").href = a);
}
document.addEventListener("click", function (a) {
  var t = a.target.closest(".cp");
  if (t) {
    a.preventDefault(), copyU(t.dataset.u);
    return;
  }
  var e = a.target.closest('a[href^="http"]');
  e && (a.preventDefault(), openExt(e.href));
});
function j(_x3) {
  return _j.apply(this, arguments);
}
function _j() {
  _j = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(a) {
    var t;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return fetch(a);
        case 1:
          t = _context4.v;
          if (t.ok) {
            _context4.n = 2;
            break;
          }
          throw 0;
        case 2:
          return _context4.a(2, t.json());
      }
    }, _callee4);
  }));
  return _j.apply(this, arguments);
}
var clean = function clean(a) {
  return a.replace(/^\uFEFF/, "");
};
function newVerse() {
  return _newVerse.apply(this, arguments);
}
function _newVerse() {
  _newVerse = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    var AD, dt, ix, v, t2, a, t, e, n, r, i, o, _t7, _t8;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          _context5.p = 0;
          AD = window.AYAH_DAY || [];
          if (!AD.length) {
            _context5.n = 1;
            break;
          }
          dt = new Date(), ix = (dt.getFullYear() * 372 + (dt.getMonth() + 1) * 31 + dt.getDate()) % AD.length, v = AD[ix], t2 = clean(v.t);
          v.sn == 1 && v.n == 1 || (t2 = stripBas(t2));
          $("vod").textContent = t2;
          $("vodsrc").textContent = "سورة " + v.s + " - آية " + v.n;
          return _context5.a(2);
        case 1:
          _context5.n = 3;
          break;
        case 2:
          _context5.p = 2;
          _t7 = _context5.v;
        case 3:
          _context5.p = 3;
          a = 1 + Math.floor(Math.random() * 6236);
          try {
            t = new Date(), e = t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate(), n = JSON.parse(localStorage.getItem("jq_hero_" + e) || "null");
            if (n && n.g) for (r = 0; r < 12 && a === n.g; r++) a = 1 + Math.floor(Math.random() * 6236);
          } catch (_unused45) {}
          _context5.n = 4;
          return j(API + "ayah/" + a + "/quran-uthmani");
        case 4:
          i = _context5.v.data;
          o = clean(i.text);
          i.surah.number == 1 && i.numberInSurah == 1 || (o = stripBas(o)), $("vod").textContent = o, $("vodsrc").textContent = "سورة " + i.surah.name.replace("سُورَةُ ", "") + " - آية " + i.numberInSurah;
          _context5.n = 6;
          break;
        case 5:
          _context5.p = 5;
          _t8 = _context5.v;
        case 6:
          return _context5.a(2);
      }
    }, _callee5, null, [[3, 5], [0, 2]]);
  }));
  return _newVerse.apply(this, arguments);
}
var S = [],
  cur = 1,
  sel = 0,
  RECS = [{
    n: "مشاري العفاسي",
    u: "https://cdn.mp3quran.net/audio/mishary-alafasy/r1/",
    p: 1
  }, {
    n: "محمود خليل الحصري",
    u: "https://cdn.mp3quran.net/audio/mahmoud-husary/r5/",
    p: 1
  }, {
    n: "محمد صديق المنشاوي",
    u: "https://cdn.mp3quran.net/audio/muhammad-minshawi/r4/",
    p: 1
  }, {
    n: "أبو بكر الشاطري",
    u: "https://cdn.mp3quran.net/audio/abubakr-shatri/r1/",
    p: 1
  }, {
    n: "عبد الرحمن السديس",
    u: "https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/",
    p: 1
  }];
function drawRecs() {
  $("rec").innerHTML = RECS.map(function (a, t) {
    return "<option value=\"".concat(t, "\">").concat(a.n, "</option>");
  }).join("");
}
function initQ() {
  return _initQ.apply(this, arguments);
}
function _initQ() {
  _initQ = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
    var a, t, _t9, _t0;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          drawRecs();
          _context6.p = 1;
          _context6.n = 2;
          return j(API + "surah");
        case 2:
          S = _context6.v.data;
          drawS();
          tafInit();
          _context6.n = 4;
          break;
        case 3:
          _context6.p = 3;
          _t9 = _context6.v;
          $("surahs").textContent = "تعذر تحميل القائمة. تأكد من الإنترنت.";
        case 4:
          _context6.p = 4;
          _context6.n = 5;
          return j("https://www.mp3quran.net/api/v3/reciters?language=ar");
        case 5:
          a = _context6.v.reciters;
          t = [];
          a.forEach(function (e) {
            return (e.moshaf || []).forEach(function (n) {
              /حفص/.test(n.name) && n.server && t.push({
                n: e.name + (/مرتل|مجود|معلم/.test(n.name) ? "" : " ") + " - " + n.name.replace("حفص عن عاصم", "").replace(/^ *- */, "") || e.name,
                u: n.server.endsWith("/") ? n.server : n.server + "/",
                p: 1,
                l: n.surah_list
              });
            });
          }), RECS = RECS.concat(t), drawRecs();
          _context6.n = 7;
          break;
        case 6:
          _context6.p = 6;
          _t0 = _context6.v;
        case 7:
          return _context6.a(2);
      }
    }, _callee6, null, [[4, 6], [1, 3]]);
  }));
  return _initQ.apply(this, arguments);
}
function drawS() {
  var a = $("q").value.trim();
  $("surahs").innerHTML = S.filter(function (t) {
    return !a || t.name.includes(a);
  }).map(function (t) {
    return "<button onclick=\"openS(".concat(t.number, ")\">").concat(t.number, ". ").concat(t.name.replace("سُورَةُ ", ""), "</button>");
  }).join("");
}
$("q").oninput = drawS;
var pad = function pad(a) {
  return String(a).padStart(3, "0");
};
function openS(_x4) {
  return _openS.apply(this, arguments);
}
function _openS() {
  _openS = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(a) {
    var t, e, n, _t1;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          window.__pendingSura && (String(a) !== String(window.__pendingSura) ? a = window.__pendingSura : window.__pendingSura = null), cur = a;
          try {
            localStorage.setItem("sami.lastSura", String(a));
          } catch (_unused49) {}
          $("reader").style.display = "block", $("text").textContent = "...", $("tf").style.display = "none";
          _context7.p = 1;
          _context7.n = 2;
          return j(API + "surah/" + a + "/quran-uthmani");
        case 2:
          t = _context7.v.data;
          $("sname").textContent = t.name;
          e = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", n = t.ayahs.map(function (r, o) {
            var i = clean(r.text);
            return o == 0 && a != 1 && a != 9 && (i = i.split(" ").slice(4).join(" ")), "<span class=\"v\" onclick=\"pick(".concat(r.numberInSurah, ",this)\">").concat(i, " <span class=\"num\">\uFD3F").concat(r.numberInSurah, "\uFD3E</span></span>");
          }).join(" ");
          a != 1 && a != 9 && (n = '<div style="text-align:center">' + e + "</div>" + n), $("text").innerHTML = n, trans();
          _context7.n = 4;
          break;
        case 3:
          _context7.p = 3;
          _t1 = _context7.v;
          JQFAIL($("text"), function () {
            openS(cur);
          });
        case 4:
          $("reader").scrollIntoView({
            behavior: "smooth"
          });
        case 5:
          return _context7.a(2);
      }
    }, _callee7, null, [[1, 3]]);
  }));
  return _openS.apply(this, arguments);
}
function trans() {
  return _trans.apply(this, arguments);
}
function _trans() {
  _trans = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
    var a, t, e, _t10, _t11;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.p = _context8.n) {
        case 0:
          a = $("trs").value, t = $("trb");
          if (a) {
            _context8.n = 1;
            break;
          }
          t.style.display = "none";
          return _context8.a(2);
        case 1:
          t.style.display = "block", t.dir = a == "ur.jalandhry" ? "rtl" : "ltr", t.textContent = "...";
          _context8.p = 2;
          if (!(a == "en.sahih")) {
            _context8.n = 4;
            break;
          }
          _context8.n = 3;
          return j("trans/en/s" + ("00" + cur).slice(-3) + ".json");
        case 3:
          _t10 = _context8.v;
          _context8.n = 6;
          break;
        case 4:
          _context8.n = 5;
          return j(API + "surah/" + cur + "/" + a);
        case 5:
          _t10 = _context8.v.data;
        case 6:
          e = _t10;
          t.innerHTML = e.ayahs.map(function (n) {
            return "<div><b>".concat(n.numberInSurah, ".</b> ").concat(n.text.replace(/</g, "&lt;"), "</div>");
          }).join("");
          _context8.n = 8;
          break;
        case 7:
          _context8.p = 7;
          _t11 = _context8.v;
          t.textContent = "Failed to load";
        case 8:
          return _context8.a(2);
      }
    }, _callee8, null, [[2, 7]]);
  }));
  return _trans.apply(this, arguments);
}
function pick(a, t) {
  document.querySelectorAll(".v.sel").forEach(function (e) {
    return e.classList.remove("sel");
  }), t.classList.add("sel"), sel = a, openTaf(cur, a);
}
function tafsir() {
  return _tafsir.apply(this, arguments);
}
function _tafsir() {
  _tafsir = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
    var a, _t12;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.p = _context9.n) {
        case 0:
          if (!sel) {
            _context9.n = 4;
            break;
          }
          $("tf").style.display = "block", $("tb").textContent = "...", $("tn").textContent = "آية " + sel;
          _context9.p = 1;
          _context9.n = 2;
          return j(API + "ayah/" + cur + ":" + sel + "/" + $("ted").value);
        case 2:
          a = _context9.v.data;
          $("tb").textContent = clean(a.text);
          _context9.n = 4;
          break;
        case 3:
          _context9.p = 3;
          _t12 = _context9.v;
          $("tb").textContent = "تعذر تحميل التفسير";
        case 4:
          return _context9.a(2);
      }
    }, _callee9, null, [[1, 3]]);
  }));
  return _tafsir.apply(this, arguments);
}
function playSurah() {
  var a = RECS[$("rec").value];
  if (a.l && !a.l.split(",").includes(String(cur))) {
    alert("هذا القارئ ليس عنده هذه السورة في الموقع، اختر قارئاً آخر");
    return;
  }
  audioSolo("qa"), $("qa").src = a.u + (a.p ? pad(cur) : cur) + ".mp3", $("qa").play().catch(function () {});
}
function go(a) {
  var t = cur + a;
  t >= 1 && t <= 114 && openS(t);
}
var TED = [["ar.muyassar", "الميسر", "m"], ["ar.saadi", "السعدي", "s"]],
  TG = "https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/";
var tEd = 0,
  tFull = "",
  tReq = 0;
function initT() {
  return _initT.apply(this, arguments);
}
function _initT() {
  _initT = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
    var _t13;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          if (S.length) {
            _context0.n = 4;
            break;
          }
          _context0.p = 1;
          _context0.n = 2;
          return j(API + "surah");
        case 2:
          S = _context0.v.data;
          _context0.n = 4;
          break;
        case 3:
          _context0.p = 3;
          _t13 = _context0.v;
          $("tbody").textContent = "تعذر تحميل القائمة. تأكد من الإنترنت.";
          return _context0.a(2);
        case 4:
          tafInit();
        case 5:
          return _context0.a(2);
      }
    }, _callee0, null, [[1, 3]]);
  }));
  return _initT.apply(this, arguments);
}
function tafInit() {
  $("tsur").innerHTML = S.map(function (a) {
    return "<option value=\"".concat(a.number, "\">").concat(a.number, ". ").concat(a.name.replace("سُورَةُ ", ""), "</option>");
  }).join(""), $("tchips").innerHTML = TED.map(function (a, t) {
    return "<button onclick=\"tafEd(".concat(t, ")\" id=\"te").concat(t, "\">").concat(a[1], "</button>");
  }).join(""), tafSur(1);
}
function tafSur(a) {
  var t = +$("tsur").value || 1,
    e = (S[t - 1] || {
      numberOfAyahs: 7
    }).numberOfAyahs;
  var n = "";
  for (var r = 1; r <= e; r++) n += "<option value=\"".concat(r, "\">\u0622\u064A\u0629 ").concat(r, "</option>");
  $("tay").innerHTML = n, a || ($("tay").value = 1), tafLoad();
}
function tafGo(a) {
  var t = +$("tsur").value,
    e = +$("tay").value + a,
    n = S[t - 1].numberOfAyahs;
  if (e > n) {
    if (t >= 114) return;
    $("tsur").value = t + 1, tafSur();
    return;
  }
  if (e < 1) {
    if (t <= 1) return;
    $("tsur").value = t - 1, tafSur(), $("tay").value = S[t - 2].numberOfAyahs, tafLoad();
    return;
  }
  $("tay").value = e, tafLoad();
}
function tafEd(a) {
  tEd = a, tafLoad();
}
function openTaf(_x5, _x6) {
  return _openTaf.apply(this, arguments);
}
function _openTaf() {
  _openTaf = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(a, t) {
    var _set, _t14, _t15;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          _set = function _set2() {
            try {
              $("tsur").value = a, tafSur(), $("tay").value = t, tafLoad();
            } catch (e) {}
          };
          show("tafsir");
          _context1.p = 1;
          _t14 = $("tsur").options.length;
          if (_t14) {
            _context1.n = 2;
            break;
          }
          _context1.n = 2;
          return initT();
        case 2:
          _context1.n = 4;
          break;
        case 3:
          _context1.p = 3;
          _t15 = _context1.v;
        case 4:
          _set();
          setTimeout(_set, 350);
          setTimeout(_set, 1100);
        case 5:
          return _context1.a(2);
      }
    }, _callee1, null, [[1, 3]]);
  }));
  return _openTaf.apply(this, arguments);
}
var QE = "https://quranenc.com/api/v1/translation/sura/arabic_moyassar/";
var QEC = {};
function qeAya(_x7, _x8) {
  return _qeAya.apply(this, arguments);
}
function _qeAya() {
  _qeAya = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(a, t) {
    var n, e, _t16;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.p = _context10.n) {
        case 0:
          if (QEC[a]) {
            _context10.n = 4;
            break;
          }
          _context10.p = 1;
          _context10.n = 2;
          return j(QE + a);
        case 2:
          n = _context10.v;
          QEC[a] = n && n.result || [];
          _context10.n = 4;
          break;
        case 3:
          _context10.p = 3;
          _t16 = _context10.v;
          QEC[a] = [];
        case 4:
          e = QEC[a].filter(function (n) {
            return +n.aya == +t;
          })[0];
          return _context10.a(2, e ? clean(e.translation || "") : "");
      }
    }, _callee10, null, [[1, 3]]);
  }));
  return _qeAya.apply(this, arguments);
}
function tafText(_x9, _x0, _x1) {
  return _tafText.apply(this, arguments);
}
function _tafText() {
  _tafText = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(a, t, e) {
    var n, _o, _o2, _t17, _t18;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.p = _context11.n) {
        case 0:
          n = TED[a];
          if (!(n[2] == "m" || n[2] == "s")) {
            _context11.n = 4;
            break;
          }
          _context11.p = 1;
          _context11.n = 2;
          return j("tafsir/" + n[2] + "/" + ("00" + t).slice(-3) + ".json");
        case 2:
          _o = _context11.v;
          return _context11.a(2, clean(_o[String(e)] || ""));
        case 3:
          _context11.p = 3;
          _t17 = _context11.v;
          return _context11.a(2, "");
        case 4:
          if (!(n[2] == "q")) {
            _context11.n = 6;
            break;
          }
          _context11.n = 5;
          return qeAya(t, e);
        case 5:
          return _context11.a(2, _context11.v);
        case 6:
          if (!(n[2] == "a")) {
            _context11.n = 8;
            break;
          }
          _context11.n = 7;
          return j(API + "ayah/" + t + ":" + e + "/" + n[0]);
        case 7:
          _o2 = _context11.v.data;
          return _context11.a(2, clean(_o2.text || ""));
        case 8:
          _context11.n = 9;
          return j(TG + n[0] + "/" + t + "/" + e + ".json");
        case 9:
          _t18 = _context11.v.text;
          if (_t18) {
            _context11.n = 10;
            break;
          }
          _t18 = "";
        case 10:
          return _context11.a(2, _t18.trim());
      }
    }, _callee11, null, [[1, 3]]);
  }));
  return _tafText.apply(this, arguments);
}
function tafLoad() {
  return _tafLoad.apply(this, arguments);
}
function _tafLoad() {
  _tafLoad = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
    var _ts, a, t, e, i, s, u, c, n, r, o, _t19;
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.p = _context12.n) {
        case 0:
          if (S.length) {
            _context12.n = 1;
            break;
          }
          return _context12.a(2);
        case 1:
          _ts = document.getElementById("tafsir");
          if (!(_ts && !_ts.classList.contains("on"))) {
            _context12.n = 2;
            break;
          }
          return _context12.a(2);
        case 2:
          a = ++tReq, t = +$("tsur").value, e = +$("tay").value;
          TED.forEach(function (i, s) {
            var c = $("te" + s);
            c && (c.className = s == tEd ? "on" : "");
          }), $("tmore").style.display = "none", $("tbody").textContent = "...", $("ttl").textContent = "";
          try {
            keTaf(t, e);
          } catch (_unused56) {}
          j(API + "ayah/" + t + ":" + e + "/quran-uthmani").then(function (i) {
            a == tReq && ($("tayt").textContent = clean(i.data.text), window.taytRef = t + ":" + e);
          }).catch(function () {});
          _context12.p = 3;
          _context12.n = 4;
          return tafText(tEd, t, e);
        case 4:
          i = _context12.v;
          s = e;
          if (i) {
            _context12.n = 8;
            break;
          }
          u = e - 1;
        case 5:
          if (!(u >= Math.max(1, e - 12) && !i)) {
            _context12.n = 8;
            break;
          }
          _context12.n = 6;
          return tafText(tEd, t, u);
        case 6:
          i = _context12.v;
          s = u;
        case 7:
          u--;
          _context12.n = 5;
          break;
        case 8:
          if (!(a != tReq)) {
            _context12.n = 9;
            break;
          }
          return _context12.a(2);
        case 9:
          if (i) {
            _context12.n = 10;
            break;
          }
          $("tbody").textContent = navigator.onLine ? "لا يوجد نص لهذه الآية في هذا التفسير." : "محتاج نت للجزء ده — افتح النت مرة واحدة عشان التفسير يتخزن على جهازك.";
          return _context12.a(2);
        case 10:
          $("ttl").textContent = "تفسير " + TED[tEd][1].replace("*", "") + (s != e ? " (التفسير مذكور مع الآية " + s + ")" : ""), tFull = i;
          try {
            if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({
              type: "precache-tafsir",
              surah: t
            });
          } catch (_e) {}
          c = 3500;
          i.length > c ? ($("tbody").textContent = i.slice(0, c) + "…", $("tmore").style.display = "inline-block") : $("tbody").textContent = i;
          n = TED[tEd][2] == "q" ? "المصدر: quranenc.com — التفسير الميسر. المشروع يذكر أن مخرجاته وقف مجاني وأن النسخ وإعادة النشر متاح للجميع، والنص كما ورد دون تعديل." : TED[tEd][2] == "a" ? "المصدر: api.alquran.cloud (نص التفسير كما ورد من المصدر دون تعديل)." : "المصدر: مشروع tafsir_api المفتوح (نص التفسير كما ورد دون تعديل).", r = !1, o = $("tlic");
          o && (o.style.display = "none", o.textContent = ""), $("tsrc").textContent = n + (TED[tEd][2] == "q" ? "" : " — ملك عام.");
          _context12.n = 12;
          break;
        case 11:
          _context12.p = 11;
          _t19 = _context12.v;
          a == tReq && ($("tbody").textContent = "تعذر تحميل التفسير. تأكد من الإنترنت وجرب تفسيراً آخر.");
        case 12:
          return _context12.a(2);
      }
    }, _callee12, null, [[3, 11]]);
  }));
  return _tafLoad.apply(this, arguments);
}
function tafMore() {
  $("tbody").textContent = tFull, $("tmore").style.display = "none";
} /* قائمة القرّاء — كل بث هنا مُختبَر فعليًا: استجابة 200 + audio/mpeg + فك ترميز الصوت.
  [الاسم، النوع (0 = بث مباشر، 1 = تلاوة متصلة)، الرابط، مدى السور] */
var R = [["إذاعة القرآن الكريم من القاهرة", 0, "https://stream.zeno.fm/tv0x28xvyc9uv", ""], ["أبو بكر الشاطري", 0, "https://backup.qurango.net/radio/shaik_abu_bakr_al_shatri", ""], ["أحمد الحواشي", 0, "https://backup.qurango.net/radio/ahmad_alhawashi", ""], ["أحمد خضر الطرابلسي", 0, "https://backup.qurango.net/radio/ahmad_khader_altarabulsi", ""], ["أحمد العجمي", 0, "https://backup.qurango.net/radio/ahmad_alajmy", ""], ["أحمد خليل شاهين", 0, "https://backup.qurango.net/radio/ahmad_shaheen", ""], ["أحمد ديبان", 0, "https://backup.qurango.net/radio/ahmad_deban", ""], ["أحمد صابر", 0, "https://backup.qurango.net/radio/ahmad_saber", ""], ["أحمد طالب بن حميد", 0, "https://backup.qurango.net/radio/a_binhameed", ""], ["أحمد عامر", 0, "https://backup.qurango.net/radio/ahmed_amer", ""], ["أحمد نعينع", 0, "https://backup.qurango.net/radio/ahmad_nauina", ""], ["أكرم العلاقمي", 0, "https://backup.qurango.net/radio/akram_alalaqmi", ""], ["إبراهيم الأخضر", 0, "https://backup.qurango.net/radio/ibrahim_alakdar", ""], ["إدريس أبكر", 0, "https://backup.qurango.net/radio/idrees_abkr", ""], ["إبراهيم الدوسري", 0, "https://backup.qurango.net/radio/ibrahim_aldosari", ""], ["الدوكالي محمد العالم", 0, "https://backup.qurango.net/radio/addokali_mohammad_alalim", ""], ["الزين محمد أحمد", 0, "https://backup.qurango.net/radio/alzain_mohammad_ahmad", ""], ["العيون الكوشي", 0, "https://backup.qurango.net/radio/aloyoon_alkoshi", ""], ["الفاتح محمد الزبير", 0, "https://backup.qurango.net/radio/alfateh_alzubair", ""], ["بدر التركي", 0, "https://backup.qurango.net/radio/bader", ""], ["بندر بليلة", 0, "https://backup.qurango.net/radio/bandar_balilah", ""], ["توفيق الصايغ", 0, "https://backup.qurango.net/radio/tawfeeq_assayegh", ""], ["جمال شاكر عبد الله", 0, "https://backup.qurango.net/radio/jamal_shaker_abdullah", ""], ["جمعان العصيمي", 0, "https://backup.qurango.net/radio/jamaan_alosaimi", ""], ["حاتم فريد الواعر", 0, "https://backup.qurango.net/radio/hatem_fareed_alwaer", ""], ["خالد الجليل", 0, "https://backup.qurango.net/radio/khalid_aljileel", ""], ["خالد القحطاني", 0, "https://backup.qurango.net/radio/khaled_alqahtani", ""], ["خالد المهنا", 0, "https://backup.qurango.net/radio/khalid_almohana", ""], ["خالد عبد الكافي", 0, "https://backup.qurango.net/radio/khalid_abdulkafi", ""], ["خليفة الطنيجي", 0, "https://backup.qurango.net/radio/khalifa_altunaiji", ""], ["زكي داغستاني", 0, "https://backup.qurango.net/radio/zaki_daghistani", ""], ["سعد الغامدي", 0, "https://backup.qurango.net/radio/saad_alghamdi", ""], ["سعود الشريم", 0, "https://backup.qurango.net/radio/saud_alshuraim", ""], ["سهل ياسين", 0, "https://backup.qurango.net/radio/sahl_yassin", ""], ["سيد رمضان", 0, "https://backup.qurango.net/radio/sayeed_ramadan", ""], ["شيرزاد عبد الرحمن طاهر", 0, "https://backup.qurango.net/radio/shirazad_taher", ""], ["صابر عبد الحكم", 0, "https://backup.qurango.net/radio/saber_abdulhakm", ""], ["صالح الهبدان", 0, "https://backup.qurango.net/radio/saleh_alhabdan", ""], ["صلاح البدير", 0, "https://backup.qurango.net/radio/salah_albudair", ""], ["صلاح الهاشم", 0, "https://backup.qurango.net/radio/salah_alhashim", ""], ["صلاح بو خاطر", 0, "https://backup.qurango.net/radio/slaah_bukhatir", ""], ["طارق عبد الغني دعوب", 0, "https://backup.qurango.net/radio/tareq_abdulgani_daawob", ""], ["عادل الكلباني", 0, "https://backup.qurango.net/radio/adel_alkhalbany", ""], ["عادل ريان", 0, "https://backup.qurango.net/radio/adel_ryyan", ""], ["عبد البارئ الثبيتي", 0, "https://backup.qurango.net/radio/abdelbari_altoubayti", ""], ["عبد البارئ محمد", 0, "https://backup.qurango.net/radio/abdulbari_mohammad", ""], ["عبد الباسط عبد الصمد", 0, "https://backup.qurango.net/radio/abdulbasit_abdulsamad", ""], ["عبد الرحمن السديس", 0, "https://backup.qurango.net/radio/abdulrahman_alsudaes", ""], ["عبد الرحمن الشحات", 0, "https://backup.qurango.net/radio/a_alshahhat", ""], ["عبد الرحمن الماجد", 0, "https://backup.qurango.net/radio/abdulrahman_almajed", ""], ["عبد الرشيد صوفي", 0, "https://backup.qurango.net/radio/abdulrasheed_soufi_khalaf", ""], ["عبد العزيز الأحمد", 0, "https://backup.qurango.net/radio/abdul_aziz_alahmad", ""], ["عبد العزيز سحيم", 0, "https://backup.qurango.net/radio/a_sheim", ""], ["عبد الله البعيجان", 0, "https://backup.qurango.net/radio/buajan", ""], ["عبد الله الخلف", 0, "https://backup.qurango.net/radio/abdullah_alkhalaf", ""], ["عبد الله الكندري", 0, "https://backup.qurango.net/radio/abdullah_alkandari", ""], ["عبد الله المطرود", 0, "https://backup.qurango.net/radio/abdullah_almattrod", ""], ["عبد الله الموسي", 0, "https://backup.qurango.net/radio/abdullah_almousa", ""], ["عبد الله بصفر", 0, "https://backup.qurango.net/radio/abdullah_basfer", ""], ["عبد الله خياط", 0, "https://backup.qurango.net/radio/abdullah_khayyat", ""], ["عبد الله عواد الجهني", 0, "https://backup.qurango.net/radio/abdullah_aljohany", ""], ["عبد المحسن الحارثي", 0, "https://backup.qurango.net/radio/abdulmohsin_alharthy", ""], ["عبد المحسن العبيكان", 0, "https://backup.qurango.net/radio/abdulmohsin_alobaikan", ""], ["عبد المحسن القاسم", 0, "https://backup.qurango.net/radio/abdulmohsen_alqasim", ""], ["عبد الهادي أحمد كناكري", 0, "https://backup.qurango.net/radio/abdulhadi_kanakeri", ""], ["عبد الودود حنيف", 0, "https://backup.qurango.net/radio/abdulwadood_haneef", ""], ["علي الحذيفي", 0, "https://backup.qurango.net/radio/ali_alhuthaifi", ""], ["علي جابر", 0, "https://backup.qurango.net/radio/ali_jaber", ""], ["علي حجاج السويسي", 0, "https://backup.qurango.net/radio/ali_hajjaj_alsouasi", ""], ["عماد زهير حافظ", 0, "https://backup.qurango.net/radio/emad_hafez", ""], ["عمر القزابري", 0, "https://backup.qurango.net/radio/omar_alqazabri", ""], ["فارس عباد", 0, "https://backup.qurango.net/radio/fares_abbad", ""], ["ماجد الزامل", 0, "https://backup.qurango.net/radio/majed_alzamel", ""], ["ماهر المعيقلي", 0, "https://backup.qurango.net/radio/maher", ""], ["ماهر شخاشيرو", 0, "https://backup.qurango.net/radio/maher_shakhashero", ""], ["محمد أبو سنينة", 0, "https://backup.qurango.net/radio/sneineh", ""], ["محمد أيوب", 0, "https://backup.qurango.net/radio/mohammed_ayyub", ""], ["محمد الأمين قنيوة", 0, "https://backup.qurango.net/radio/qeniwa", ""], ["محمد الطبلاوي", 0, "https://backup.qurango.net/radio/mohammad_altablaway", ""], ["محمد اللحيدان", 0, "https://backup.qurango.net/radio/mohammed_allohaidan", ""], ["محمد جبريل", 0, "https://backup.qurango.net/radio/mohammed_jibreel", ""], ["محمد رشاد الشريف", 0, "https://backup.qurango.net/radio/mohammad_rashad_alshareef", ""], ["محمد صالح عالم شاه", 0, "https://backup.qurango.net/radio/mohammad_saleh_alim_shah", ""], ["محمد صديق المنشاوي", 0, "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi", ""], ["محمد عبد الحكيم سعيد العبد الله", 0, "https://backup.qurango.net/radio/mohammad_alabdullah_albizi", ""], ["محمد عبد الكريم", 0, "https://backup.qurango.net/radio/mohammad_abdullkarem", ""], ["محمد عثمان خان", 0, "https://backup.qurango.net/radio/mohammed_osman_khan", ""], ["محمود الرفاعي", 0, "https://backup.qurango.net/radio/mahmood_al_rifai", ""], ["محمود الشيمي", 0, "https://backup.qurango.net/radio/mahmood_alsheimy", ""], ["محمود خليل الحصري", 0, "https://backup.qurango.net/radio/mahmoud_khalil_alhussary", ""], ["محمود علي البنا", 0, "https://backup.qurango.net/radio/mahmoud_ali__albanna", ""], ["مشاري العفاسي", 0, "https://backup.qurango.net/radio/mishary_alafasi", ""], ["مصطفي إسماعيل", 0, "https://backup.qurango.net/radio/mustafa_ismail", ""], ["مصطفي اللاهوني", 0, "https://backup.qurango.net/radio/mustafa_allahoni", ""], ["مصطفي رعد العزاوي", 0, "https://backup.qurango.net/radio/mustafa_raad_alazawy", ""], ["معيض الحارثي", 0, "https://backup.qurango.net/radio/moeedh_alharthi", ""], ["مفتاح السلطني", 0, "https://backup.qurango.net/radio/muftah_alsaltany_aldorai", ""], ["موسي بلال", 0, "https://backup.qurango.net/radio/mousa_bilal", ""], ["ناصر العصفور", 0, "https://backup.qurango.net/radio/nasser_alosfor", ""], ["ناصر القطامي", 0, "https://backup.qurango.net/radio/nasser_alqatami", ""], ["ناصر الماجد", 0, "https://backup.qurango.net/radio/nasser_almajed", ""], ["نبيل الرفاعي", 0, "https://backup.qurango.net/radio/nabil_al_rifay", ""], ["نعمة الحسان", 0, "https://backup.qurango.net/radio/neamah_alhassan", ""], ["هاني الرفاعي", 0, "https://backup.qurango.net/radio/hani_arrifai", ""], ["هزاع البلوشي", 0, "https://backup.qurango.net/radio/hazza", ""], ["هيثم الجدعاني", 0, "https://backup.qurango.net/radio/hitham_aljadani", ""], ["وليد النائحي", 0, "https://backup.qurango.net/radio/waleed_alnaehi", ""], ["ياسر الدوسري", 0, "https://backup.qurango.net/radio/yasser_aldosari", ""], ["ياسر القرشي", 0, "https://backup.qurango.net/radio/yasser_alqurashi", ""], ["ياسر المزروعي", 0, "https://backup.qurango.net/radio/yasser_almazroyee", ""], ["ياسين", 0, "https://backup.qurango.net/radio/alqaria_yassen", ""], ["يحيي حوا", 0, "https://backup.qurango.net/radio/yahya_hawwa", ""], ["يوسف الشويعي", 0, "https://backup.qurango.net/radio/yousef_alshoaey", ""], ["يوسف بن نوح أحمد", 0, "https://backup.qurango.net/radio/yousef_bin_noah_ahmad", ""], ["أحمد الحذيفي", 1, "https://cdn.mp3quran.net/audio/ahmad-hudhaifi/r1/", "1-32,34-36,38-39,41-45,47-114"], ["أحمد السويلم", 1, "https://cdn.mp3quran.net/audio/ahmad-suwailem/r1/", "1-114"], ["أحمد النفيس", 1, "https://cdn.mp3quran.net/audio/ahmad-nufais/r1/", "1-114"], ["أحمد سعود", 1, "https://cdn.mp3quran.net/audio/ahmad-saud/r1/", "85-114"], ["أحمد عيسي المعصراوي", 1, "https://cdn.mp3quran.net/audio/ahmad-masarawi/r1/", "1-114"], ["أخيل عبد الحي روا", 1, "https://cdn.mp3quran.net/audio/akhil-rawa/r1/", "50-52,56"], ["أستاذ زامري", 1, "https://cdn.mp3quran.net/audio/zamri-abdullah/r1/", "32,44,55-56,61,67,76"], ["أنس العمادي", 1, "https://cdn.mp3quran.net/audio/anas-emadi/r1/", "1-114"], ["أنس المالك", 1, "https://cdn.mp3quran.net/audio/anas-almalik/r1/", "2-19,22-114"], ["أيمن رشدي سويد", 1, "https://cdn.mp3quran.net/audio/ayman-rushdi-swaid/r1/", "1-114"], ["إبراهيم الجبرين", 1, "https://cdn.mp3quran.net/audio/ibrahim-jibreen/r1/", "1-4,6-8,10,12-27,30-41,44-114"], ["إبراهيم الجرمي", 1, "https://cdn.mp3quran.net/audio/ibrahim-jormy/r1/", "1-114"], ["إبراهيم السعدان", 1, "https://cdn.mp3quran.net/audio/ibrahim-saadan/r1/", "1,4-9,11-12,15-16,19-20,78-114"], ["إبراهيم الشهري", 1, "https://cdn.mp3quran.net/audio/ibrahim-shahri/r1/", "1-114"], ["إبراهيم العسيري", 1, "https://cdn.mp3quran.net/audio/ibrahim-asiri/r1/", "1-114"], ["إبراهيم كشيدان", 1, "https://cdn.mp3quran.net/audio/ibrahim-kshidan/r1/", "1-114"], ["إسلام صبحي", 1, "https://cdn.mp3quran.net/audio/islam-sobhi/r1/", "1-36,38,41-44,46-64,66-114"], ["الحسيني العزازي", 1, "https://cdn.mp3quran.net/audio/husayni-azazi/r1/", "58-114"], ["العشري عمران", 1, "https://cdn.mp3quran.net/audio/ashri-omran/r1/", "1-64,66-114"], ["الوليد الشمسان", 1, "https://cdn.mp3quran.net/audio/waleed-shamsan/r1/", "1,8,17,19-20,24-26,29-33,35-37,41-45,47-60,62-68,70,75-76,81-82,85-86,93-114"], ["بيشه وا قادر الكردي", 1, "https://cdn.mp3quran.net/audio/peshawa-kurdi/r1/", "1-114"], ["جمال الدين الزيلعي", 1, "https://cdn.mp3quran.net/audio/jamaluddin-zailai/r1/", "1,19,32,54,67,70,73,91"], ["جنيد آدم عبد الله", 1, "https://cdn.mp3quran.net/audio/junaid-abdullah/r1/", "1-114"], ["حسن الدغريري", 1, "https://cdn.mp3quran.net/audio/hassan-daghriri/r1/", "1-114"], ["حسن صالح", 1, "https://cdn.mp3quran.net/audio/hassan-saleh/r1/", "1-114"], ["حسين آل الشيخ", 1, "https://cdn.mp3quran.net/audio/hussain-sheikh/r1/", "1-17,19-26,29-32,34-83,85-114"], ["حمد الدغريري", 1, "https://cdn.mp3quran.net/audio/hamad-daghriri/r1/", "1-2,12-13,19,21,23,27,29,31,36,38-114"], ["خالد الزيادي", 1, "https://cdn.mp3quran.net/audio/khalid-ziyadi/r1/", "1-114"], ["خالد الشارخ", 1, "https://cdn.mp3quran.net/audio/khalid-sharekh/r1/", "2-19,68-98,100-114"], ["خالد الشريمي", 1, "https://cdn.mp3quran.net/audio/khalid-shuraimi/r1/", "1,43-114"], ["خالد الغامدي", 1, "https://cdn.mp3quran.net/audio/khalid-ghamdi/r1/", "1-37,39-43,45-47,49-55,57-71,73,75-77,80,82-83,85-95,97-99,101-114"], ["خالد الوهيبي", 1, "https://cdn.mp3quran.net/audio/khalid-wahaibi/r1/", "1,3-20,24-25,29-32"], ["خالد كريم محمدي", 1, "https://cdn.mp3quran.net/audio/khalid-mohammadi/r1/", "1-114"], ["داود حمزة", 1, "https://cdn.mp3quran.net/audio/dawood-hamza/r1/", "1-114"], ["رامي الدعيس", 1, "https://cdn.mp3quran.net/audio/rami-duais/r1/", "1-114"], ["رشيد إفراد", 1, "https://cdn.mp3quran.net/audio/rachid-ifrad/r1/", "1,12-14,18,20,22-23,25-31,33,35-43,46-49,67-71,74-75,79,82,86-89,93-94,104,109,112"], ["رشيد بلعالية", 1, "https://cdn.mp3quran.net/audio/rachid-belalia/r1/", "1-114"], ["رضية عبد الرحمن", 1, "https://cdn.mp3quran.net/audio/rodziah-abdulrahman/r1/", "3,8,33,35"], ["رعد محمد الكردي", 1, "https://cdn.mp3quran.net/audio/raad-kurdi/r1/", "1-114"], ["رقية سولونق", 1, "https://cdn.mp3quran.net/audio/rogayah-sulong/r1/", "36"], ["رمضان شكور", 1, "https://cdn.mp3quran.net/audio/ramadan-shakoor/r1/", "1-3,9-10,12-14,23-24,26,29,35-36,39-40,42-43,47-51,57-60,63,68-72,82-109,111-114"], ["زكريا حمامة", 1, "https://cdn.mp3quran.net/audio/zakaria-hamama/r1/", "32,36,44,56,67,76,85"], ["سابينة مامات", 1, "https://cdn.mp3quran.net/audio/sapinah-mamat/r1/", "3,14,21-22"], ["سامي الحسن", 1, "https://cdn.mp3quran.net/audio/sami-hassan/r1/", "1,19-20,24,26-27,32,34,50,55,81-82,86-88,91-95,97,102,104-105,109-112"], ["سامي الدوسري", 1, "https://cdn.mp3quran.net/audio/sami-dosari/r1/", "2,8-9,12-14,29-35,39-41,78-114"], ["سعد المقرن", 1, "https://cdn.mp3quran.net/audio/saad-muqrin/r1/", "1-114"], ["سلمان الصديق", 1, "https://cdn.mp3quran.net/audio/salman-siddiq/r1/", "1-41,43-114"], ["سلمان العتيبي", 1, "https://cdn.mp3quran.net/audio/salman-otaibi/r1/", "1-3,10-11,14,19,23,25,32,36,38-40,46,48,50,52,55-56,58-59,61-64,66-114"], ["سيد أحمد هاشمي", 1, "https://cdn.mp3quran.net/audio/sayed-hashemi/r1/", "1-114"], ["سيدين عبد الرحمن", 1, "https://cdn.mp3quran.net/audio/saidin-abdulrahman/r1/", "17,23,56,75"], ["شعبان الصياد", 1, "https://cdn.mp3quran.net/audio/shaban-sayyad/r1/", "2-7,9-13,16-17,19-22,24,26-29,32-33,35,38,40-43,45-47,52-54,59-60,67-69,77-82,87-92,94-105"], ["صالح آل طالب", 1, "https://cdn.mp3quran.net/audio/saleh-talib/r1/", "1,25,34,38-39,44-47,55-61,70,72-86"], ["صالح الشمراني", 1, "https://cdn.mp3quran.net/audio/saleh-shamrani/r1/", "1-78,80-114"], ["صالح الصاهود", 1, "https://cdn.mp3quran.net/audio/saleh-sahood/r1/", "1-114"], ["صالح القريشي", 1, "https://cdn.mp3quran.net/audio/saleh-quraishi/r1/", "1-114"], ["صلاح مصلي", 1, "https://cdn.mp3quran.net/audio/salah-musalli/r1/", "50,67-114"], ["عاصم اللحيدان", 1, "https://cdn.mp3quran.net/audio/asim-luhaidan/r1/", "1-114"], ["عبد الإله بن عون", 1, "https://cdn.mp3quran.net/audio/abdulelah-aoun/r1/", "1-114"], ["عبد البديع غيلان", 1, "https://cdn.mp3quran.net/audio/abdulbadi-ghailan/r1/", "1-114"], ["عبد الرحمن السويّد", 1, "https://cdn.mp3quran.net/audio/abdulrahman-suwayid/r1/", "1-9,11-114"], ["عبد الرحمن العوسي", 1, "https://cdn.mp3quran.net/audio/abdulrahman-oosi/r1/", "1-114"], ["عبد الرحمن بن عبد الرزاق البدر", 1, "https://cdn.mp3quran.net/audio/abdulrahman-badr/r1/", "1-114"], ["عبد العزيز التركي", 1, "https://cdn.mp3quran.net/audio/abdulaziz-turki/r1/", "1-114"], ["عبد العزيز الزهراني", 1, "https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/", "1-114"], ["عبد العزيز العسيري", 1, "https://cdn.mp3quran.net/audio/abdulaziz-asiri/r1/", "1-28,30-32,35-37,39-41,45,49-57,63,66-67,69-73,75-78,80-81,83,86-89,93,99,101,107,110,112"], ["عبد الغني عبد الله", 1, "https://cdn.mp3quran.net/audio/abdulghani-abdullah/r1/", "1-2,5-6,9,67,87,91-92,94-95,97,114"], ["عبد الكريم الحازمي", 1, "https://cdn.mp3quran.net/audio/abdulkareem-hazmi/r1/", "1-114"], ["عبد الله البريمي", 1, "https://cdn.mp3quran.net/audio/abdullah-buraimi/r1/", "1,19,23-25,31-32,36,49-50,55,57-114"], ["عبد الله القرافي", 1, "https://cdn.mp3quran.net/audio/abdullah-qarafi/r1/", "1-114"], ["عبد الله المشعل", 1, "https://cdn.mp3quran.net/audio/abdullah-mishal/r1/", "8,14,41,49-56"], ["عبد الله بخاري", 1, "https://cdn.mp3quran.net/audio/abdullah-bukhari/r1/", "1-2,36-40,42-57,59-114"], ["عبد الله عبدل", 1, "https://cdn.mp3quran.net/audio/abdullah-abdal/r1/", "1-114"], ["عبد الله غيلان", 1, "https://cdn.mp3quran.net/audio/abdullah-ghailan/r1/", "1-114"], ["عبد الله فهمي", 1, "https://cdn.mp3quran.net/audio/abdullah-fahmi/r1/", "1,36,53,75"], ["عبد الله كامل", 1, "https://cdn.mp3quran.net/audio/abdullah-kamel/r1/", "1-114"], ["عبد المجيب بنكيران", 1, "https://cdn.mp3quran.net/audio/abdelmoujib-benkirane/r1/", "1-114"], ["عبد المجيد الأركاني", 1, "https://cdn.mp3quran.net/audio/abdulmajeed-arkani/r1/", "1,12,14-15,18-19,21-22,40,50,56,76,78-114"], ["عبد المحسن العسكر", 1, "https://cdn.mp3quran.net/audio/abdulmohsen-askar/r1/", "1-2,7,55"], ["عبد الملك العسكر", 1, "https://cdn.mp3quran.net/audio/abdulmalik-askar/r1/", "30,36,40,69-71,75"], ["عبد الولي الأركاني", 1, "https://cdn.mp3quran.net/audio/abdulwali-arkani/r1/", "1-114"], ["عثمان الأنصاري", 1, "https://cdn.mp3quran.net/audio/othman-ansari/r1/", "1-7,40-44,46-56,58-69,74-114"], ["عكاشة كميني", 1, "https://cdn.mp3quran.net/audio/okasha-kameny/r2/", "1-114"], ["علي أبو هاشم", 1, "https://cdn.mp3quran.net/audio/ali-abuhashim/r1/", "11-12,18-19,21,25,50-57"], ["عليجان قوري حمدان", 1, "https://cdn.mp3quran.net/audio/alijon-hamdan/r1/", "1-114"], ["عمر الدريويز", 1, "https://cdn.mp3quran.net/audio/omar-duraiwiz/r1/", "1-114"], ["عيسي عمر سناكو", 1, "https://cdn.mp3quran.net/audio/issa-sanankoua/r1/", "1-114"], ["فؤاد الخامري", 1, "https://cdn.mp3quran.net/audio/fouad-khamiri/r1/", "1-114"], ["فهد العتيبي", 1, "https://cdn.mp3quran.net/audio/fahad-otaibi/r1/", "50,56,69,72-76"], ["فهد الكندري", 1, "https://cdn.mp3quran.net/audio/fahad-kandari/r1/", "1-2,6,12,14,17-19,22-23,30-31,36,42,51-64,66-114"], ["فواز الكعبي", 1, "https://cdn.mp3quran.net/audio/fawaz-kaabi/r1/", "1-18,21-23,25-30,33,35-36,39-41,49,54-59,62-63,66-67,73,78,87,109,112"], ["فيصل الهاجري", 1, "https://cdn.mp3quran.net/audio/faisal-hajri/r1/", "1-114"], ["لافي العوني", 1, "https://cdn.mp3quran.net/audio/lafi-oni/r1/", "3,8-24,27-33,35-45,67-114"], ["ماجد العنزي", 1, "https://cdn.mp3quran.net/audio/majed-anazi/r1/", "1,3-114"], ["مال الله عبد الرحمن الجابر", 1, "https://cdn.mp3quran.net/audio/malallah-jaber/r1/", "1-114"], ["محمد الأيراوي", 1, "https://cdn.mp3quran.net/audio/muhammad-iraoui/r1/", "1-4,7-40,42-114"], ["محمد البخيت", 1, "https://cdn.mp3quran.net/audio/muhammad-bukhait/r1/", "1-114"], ["محمد البراك", 1, "https://cdn.mp3quran.net/audio/muhammad-barrak/r1/", "1,12,14,36-37,44-45,50-57,67-114"], ["محمد الحافظ", 1, "https://cdn.mp3quran.net/audio/muhammad-hafiz/r1/", "1,19,31"], ["محمد الزبيدي", 1, "https://cdn.mp3quran.net/audio/muhammad-zubaidi/r1/", "1-114"], ["محمد الفقيه", 1, "https://cdn.mp3quran.net/audio/muhammad-faqih/r1/", "1-114"], ["محمد المحيسني", 1, "https://cdn.mp3quran.net/audio/muhammad-muhaisni/r1/", "1-114"], ["محمد المنشد", 1, "https://cdn.mp3quran.net/audio/muhammad-monshed/r1/", "1-77,80-88,90-99,101-114"], ["محمد برهجي", 1, "https://cdn.mp3quran.net/audio/muhammad-burhaji/r1/", "1-114"], ["محمد حفص علي", 1, "https://cdn.mp3quran.net/audio/muhammad-ali/r1/", "1,9,11,13,67"], ["محمد خليل القارئ", 1, "https://cdn.mp3quran.net/audio/muhammad-khalil/r1/", "1-114"], ["محمد خير النور", 1, "https://cdn.mp3quran.net/audio/muhammad-anuar/r1/", "1,12,19,31"], ["محمد ديبيروف", 1, "https://cdn.mp3quran.net/audio/muhammad-dibirov/r1/", "2,12-13,17-20,24,26-27,31-32,36-37,41,44,53,55-56,67,70,72,76,79"], ["محمد رفعت", 1, "https://cdn.mp3quran.net/audio/muhammad-refaat/r1/", "1,10-12,17-20,48,54-56,69,72-73,75-79,81-83,85-89,96,98,100"], ["محمد سايد", 1, "https://cdn.mp3quran.net/audio/muhammad-saayed/r1/", "1-114"], ["محمود حرفوش", 1, "https://cdn.mp3quran.net/audio/mahmoud-harfoush/r1/", "1-114"], ["محمود عبد الحكم", 1, "https://cdn.mp3quran.net/audio/mahmoud-abdulhakam/r1/", "1-114"], ["مختار الحاج", 1, "https://cdn.mp3quran.net/audio/mukhtar-haj/r1/", "1-114"], ["مروان العكري", 1, "https://cdn.mp3quran.net/audio/marwan-akri/r1/", "1-114"], ["مصطفي غربي", 1, "https://cdn.mp3quran.net/audio/mustapha-gharbi/r1/", "1-114"], ["معمر الأندونيسي", 1, "https://cdn.mp3quran.net/audio/muammar-za/r1/", "36,93-94,97,101,109-111"], ["منصور السالمي", 1, "https://cdn.mp3quran.net/audio/mansour-salimi/r1/", "1-114"], ["ناصر العبيد", 1, "https://cdn.mp3quran.net/audio/nasser-obaid/r1/", "3,7,10,13-15,19,21,25-27,32,35-41,67-114"], ["نذير المالكي", 1, "https://cdn.mp3quran.net/audio/nadhir-maliki/r1/", "1-114"], ["نور الدين المسلاتي", 1, "https://cdn.mp3quran.net/audio/nour-al-din-al-maslati/r1/", "1-114"], ["نورين محمد صديق", 1, "https://cdn.mp3quran.net/audio/noreen-siddiq/r1/", "1-114"], ["هارون بقائي", 1, "https://cdn.mp3quran.net/audio/haroon-baqai/r1/", "1,56,62,67-114"], ["هاشم أبو دلال", 1, "https://cdn.mp3quran.net/audio/hashim-abudalal/r1/", "1-114"], ["هشام الهراز", 1, "https://cdn.mp3quran.net/audio/hicham-lharraz/r1/", "1-32,34-114"], ["هيثم الدخين", 1, "https://cdn.mp3quran.net/audio/haitham-dukhain/r1/", "1-114"], ["واصل المذن", 1, "https://cdn.mp3quran.net/audio/wasel-methen/r1/", "8-9,36,38,42,45,50,59-60"], ["وديع اليمني", 1, "https://cdn.mp3quran.net/audio/wadee-yamani/r1/", "1-114"], ["وشيار حيدر اربيلي", 1, "https://cdn.mp3quran.net/audio/wishear-arbili/r1/", "55-56"], ["وليد الدليمي", 1, "https://cdn.mp3quran.net/audio/waleed-dulaimi/r1/", "1,8,11-12,17,19,31,37,39,41,45,48-54,63,70,75,78-114"], ["ياسر الفيلكاوي", 1, "https://cdn.mp3quran.net/audio/yasser-faylakawi/r1/", "1-12,14-37,39,41,44,56,67-111,113-114"], ["ياسر سلامة", 1, "https://cdn.mp3quran.net/audio/yasser-salama/r1/", "1-114"], ["يوسف الدغوش", 1, "https://cdn.mp3quran.net/audio/youssef-edghouch/r1/", "1,3,55,67,71,73,75,78,82,85,87-88,90-92,100,105-114"], ["يوسف العيدروس", 1, "https://cdn.mp3quran.net/audio/yousef-aidarous/r1/", "1-114"], ["يونس اسويلص", 1, "https://cdn.mp3quran.net/audio/younes-souilass/r1/", "1-2,10-43,45-48,50-54,56-57,67,71,73,76-82,86,89-91,93,95,97,112"]];
;
var RMAX = 24,
  RSEL = 0,
  RPX = 0,
  RTOK = 0;
function rAr(t) {
  return String(t).replace(/[0-9]/g, function (d) {
    return "٠١٢٣٤٥٦٧٨٩"[+d];
  });
}
function rKey(t) {
  return String(t).replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
}
function rEsc(t) {
  return String(t).replace(/[&<>"]/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    }[c];
  });
}
function rRange(t) {
  var o = [],
    p = String(t || "").split(","),
    i,
    j,
    s;
  for (i = 0; i < p.length; i++) {
    s = p[i].split("-");
    if (s.length == 2) {
      for (j = +s[0]; j <= +s[1]; j++) o.push(j);
    } else if (s[0]) o.push(+s[0]);
  }
  return o;
}
function rRows() {
  var q = $("rqf"),
    v = q ? rKey(q.value) : "",
    h = [],
    n = 0,
    i,
    x,
    b;
  for (i = 1; i < R.length; i++) {
    x = R[i];
    if (v && rKey(x[0]).indexOf(v) < 0) continue;
    n++;
    if (h.length < RMAX) h.push(i);
  }
  b = h.map(function (i) {
    var x = R[i],
      pl = i === RSEL && RPLAY,
      ac = i === RSEL;
    return '<button class="rr' + (ac ? " on" : "") + '" onclick="playRadio(' + i + ')" aria-label="' + (pl ? "إيقاف" : "تشغيل") + ' ' + rEsc(x[0]) + '"><span class="rn">' + rEsc(x[0]) + (pl ? '<span class="req"><i></i><i></i><i></i></span>' : '') + '</span><span class="rb">' + (x[1] ? "تلاوة متصلة" : "بث مباشر") + '</span><span class="ric">' + (pl ? "⏸" : "▶") + '</span></button>';
  }).join("");
  if ($("rlist")) $("rlist").innerHTML = b || '<p class="src" style="font-size:17px;text-align:right">مفيش قارئ بالاسم ده. اكتب حروفًا أقل.</p>';
  if ($("rmore")) $("rmore").textContent = n > h.length ? "ظهر " + rAr(h.length) + " من " + rAr(n) + " نتيجة — كمّل حروف الاسم لتصفية أسرع." : "";
}
function rFilter() {
  RSEL = -1;
  rRows();
}
function drawR() {
  var c = $("rpin");
  if (c) {
    if (!c.getAttribute("data-ok")) c.setAttribute("data-ok", "1");
    c.innerHTML = '<button class="rr pin' + (RSEL === 0 ? " on" : "") + '" onclick="playRadio(0)" aria-label="' + (RSEL === 0 && RPLAY ? "إيقاف" : "تشغيل") + ' ' + rEsc(R[0][0]) + '"><span class="rn">' + rEsc(R[0][0]) + (RSEL === 0 && RPLAY ? '<span class="req"><i></i><i></i><i></i></span>' : '') + '</span><span class="rb">بث مباشر</span><span class="ric">' + (RSEL === 0 && RPLAY ? "⏸" : "▶") + '</span></button>';
  }
  rRows();
}
function initR() {
  drawR();
}
var RDEAD = [],
  RTOK = 0,
  HABS = [["morning", "أذكار الصباح"], ["evening", "أذكار المساء"], ["wird", "وردك اليوم"], ["duha", "صلاة الضحى"], ["istighfar", "استغفار مئة مرة"]],
  HK = "jqc_hab";
function habAr(a) {
  return String(a).replace(/[0-9]/g, function (t) {
    return "٠١٢٣٤٥٦٧٨٩"[+t];
  });
}
function habToday() {
  var a = new Date();
  return a.getFullYear() + "-" + (a.getMonth() + 1) + "-" + a.getDate();
}
function habLoad() {
  try {
    var a = JSON.parse(localStorage.getItem(HK) || "{}");
    return a && _typeof(a) == "object" ? a : {};
  } catch (_unused27) {
    return {};
  }
}
function habSave(a) {
  try {
    localStorage.setItem(HK, JSON.stringify(a));
  } catch (_unused28) {}
}
function habState() {
  var a = habLoad(),
    t = habToday();
  if (a.date !== t) {
    var e = a.streak || 0;
    if (a.date) {
      var n = new Date();
      n.setDate(n.getDate() - 1);
      var r = n.getFullYear() + "-" + (n.getMonth() + 1) + "-" + n.getDate();
      a.date !== r && (e = 0);
    }
    a = {
      date: t,
      done: {},
      streak: e,
      counted: 0
    }, habSave(a);
  }
  return a.done || (a.done = {}), a;
}
function drawHabs() {
  var a = document.getElementById("habs");
  if (a) {
    var t = habState();
    a.innerHTML = HABS.map(function (r) {
      var o = t.done[r[0]];
      return '<button class="b" style="' + (o ? "background:#8a99a3" : "") + "\" onclick=\"habTog('" + r[0] + "')\">" + (o ? "✓ " : "") + r[1] + "</button>";
    }).join("");
    var e = HABS.filter(function (r) {
        return t.done[r[0]];
      }).length,
      n = document.getElementById("habp");
    n && (n.innerHTML = "أتممت اليوم: <b>" + habAr(e) + "</b> من <b>" + habAr(HABS.length) + "</b><br>سلسلة أيامك: <b>" + habAr(t.streak || 0) + "</b>");
  }
}
function habTog(a) {
  var t = habState();
  t.done[a] ? delete t.done[a] : t.done[a] = 1;
  var e = HABS.filter(function (n) {
    return t.done[n[0]];
  }).length;
  e === HABS.length && !t.counted ? (t.streak = (t.streak || 0) + 1, t.counted = 1) : e < HABS.length && t.counted && (t.streak = Math.max(0, (t.streak || 0) - 1), t.counted = 0), habSave(t), drawHabs();
}
drawHabs();
var MOODS = [["سكينة وطمأنينة", "https://backup.qurango.net/radio/sakeenah", "آيات السكينة"], ["قبل النوم", "https://backup.qurango.net/radio/Surah_Al-Mulk", "سورة الملك"], ["حزن أو ضيق", "https://backup.qurango.net/radio/salma", "تلاوات خاشعة"], ["صباحك", "https://backup.qurango.net/radio/athkar_sabah", "أذكار الصباح"], ["مساؤك", "https://backup.qurango.net/radio/athkar_masa", "أذكار المساء"], ["تريد فهم الآية", "https://backup.qurango.net/radio/mukhtasartafsir", "المختصر في التفسير"], ["مرض أو همّ", "https://backup.qurango.net/radio/roqiah", "الرقية الشرعية"]];
function drawMoods() {
  var a = document.getElementById("moods");
  a && (a.innerHTML = MOODS.map(function (t, e) {
    return '<button class="b" onclick="playMood(' + e + ')">' + t[0] + "</button>";
  }).join(""));
}
function playMood(a) {
  var t = MOODS[a],
    e = document.getElementById("ra"),
    tok = ++RTOK,
    n = document.getElementById("rmsg");
  if (!t || !e) return;
  audioSolo("ra");
  RPLAY = false;
  RSEL = -1;
  RMOOD = a;
  try {
    e.onended = null;
    e.onerror = null;
    e.onplaying = null;
    e.onwaiting = null;
    e.onstalled = null;
    e.pause();
  } catch (_) {}
  rBar();
  drawR();
  if (n) n.textContent = "جارٍ الاتصال بـ «" + t[0] + "»…";
  e.onplaying = function () {
    if (tok !== RTOK) return;
    RPLAY = true;
    rBar();
    drawR();
    if (n) n.textContent = "يعمل الآن: " + t[2];
  };
  e.onerror = function () {
    if (tok !== RTOK) return;
    RPLAY = false;
    rBar();
    drawR();
    if (n) n.textContent = "تعذّر تشغيل «" + t[0] + "» الآن. جرّب اختيارها مرة أخرى.";
  };
  e.onended = function () {
    if (tok !== RTOK) return;
    RPLAY = false;
    rBar();
    drawR();
    if (n) n.textContent = "انتهى بث «" + t[0] + "».";
  };
  e.src = t[1];
  var p = e.play();
  p && p.catch && p.catch(function (err) {
    if (tok !== RTOK) return;
    RPLAY = false;
    rBar();
    drawR();
    if (n) n.textContent = err && err.name === "NotAllowedError" ? "اضغط زر التشغيل في المشغّل لإكمال الاستماع." : "تعذّر بدء «" + t[0] + "». تحقّق من الاتصال ثم أعد المحاولة.";
  });
}
drawMoods();
function radioList() {
  return R;
}
var RPLAY = false,
  RMOOD = -1,
  RVOL = 1,
  RMUTE = false;
/* مصدر صوت واحد بس: قبل تشغيل أي مشغّل، نوقف الاتنين التانيين.
   غرفة التركيز (مطر/أمواج) مش عناصر <audio> وبتفضل زي ما هي. */
function audioSolo(keep) {
  var ids = ["ra", "qa", "ka"], i, el;
  for (i = 0; i < ids.length; i++) {
    if (ids[i] === keep) { continue; }
    el = document.getElementById(ids[i]);
    if (el && !el.paused) { try { el.pause(); } catch (e) {} }
  }
  if (keep !== "ra" && RPLAY) {
    RPLAY = false;
    try { rBar(); drawR(); } catch (e) {}
    var mm = document.getElementById("rmsg"),
      act = RSEL >= 0 && R[RSEL] ? R[RSEL][0] : (RMOOD >= 0 && MOODS[RMOOD] ? MOODS[RMOOD][0] : "");
    if (mm && act) { mm.textContent = "الراديو اتوقف مؤقتًا — «" + act + "»."; }
  }
}
try {
  var _jv = localStorage.getItem("jqc_vol");
  if (_jv != null) {
    RVOL = Math.max(0, Math.min(100, +_jv)) / 100;
    RMUTE = RVOL <= 0;
  }
} catch (e) {}
function rVolIcon() {
  var m = $("rbm");
  if (m) m.innerHTML = RMUTE || RVOL <= 0 ? '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.6 9.4l4.8 5.2M20.4 9.4l-4.8 5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' : RVOL < 0.5 ? '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.4 8.6a5 5 0 010 6.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>' : '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.4 8.6a5 5 0 010 6.8M18 6.2a8.6 8.6 0 010 11.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
}
function rBar() {
  var b = $("rbar"),
    n = $("rbn"),
    t = $("rbs"),
    p = $("rbp"),
    a = $("ra"),
    x = typeof RSEL == "number" && RSEL >= 0 ? R[RSEL] : null,
    mood = typeof RMOOD == "number" && RMOOD >= 0 ? MOODS[RMOOD] : null,
    active = x || mood;
  if (a) {
    a.volume = RVOL;
    a.muted = RMUTE;
  }
  if (!b) return;
  if (active) {
    b.classList.add("on");
    document.body.classList.add("rb-on");
  } else {
    b.classList.remove("on");
    document.body.classList.remove("rb-on");
  }
  if (p) p.innerHTML = RPLAY ? '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/></svg>' : '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.4v13.2L19 12z" fill="currentColor"/></svg>';
  if (n && active) n.textContent = x ? x[0] : mood[0];
  if (t && active) t.textContent = RPLAY ? "يُبثّ الآن" : "متوقف مؤقتًا";
  var v = $("rbv");
  if (v && Math.round(RVOL * 100) !== +v.value) v.value = String(Math.round(RVOL * 100));
  rVolIcon();
}
function setVol(v) {
  var a = $("ra"),
    s2 = $("rbv");
  RVOL = Math.max(0, Math.min(100, parseInt(v, 10) || 0)) / 100;
  if (a) {
    a.volume = RVOL;
    a.muted = RVOL <= 0;
  }
  RMUTE = RVOL <= 0;
  if (s2) s2.value = String(Math.round(RVOL * 100));
  try {
    localStorage.setItem("jqc_vol", String(Math.round(RVOL * 100)));
  } catch (e) {}
  rVolIcon();
}
function muteRadio() {
  var a = $("ra"),
    s2 = $("rbv");
  if (!a) return;
  if (RVOL <= 0) {
    RVOL = .8;
    if (s2) s2.value = "80";
    a.volume = RVOL;
    a.muted = false;
    RMUTE = false;
  } else {
    RMUTE = !a.muted;
    a.muted = RMUTE;
  }
  try {
    localStorage.setItem("jqc_vol", String(Math.round(RVOL * 100)));
  } catch (e) {}
  rVolIcon();
}
function toggleRadio() {
  var a = $("ra"),
    m = $("rmsg"),
    x = typeof RSEL == "number" && RSEL >= 0 ? R[RSEL] : null,
    mood = typeof RMOOD == "number" && RMOOD >= 0 ? MOODS[RMOOD] : null,
    active = x || mood;
  if (!a || !active) return;
  if (a.paused) {
    audioSolo("ra");
    if (x && x[1] !== 1 && a.currentSrc) {
      try { a.src = a.currentSrc; } catch (e) {}
    }
    var pr = a.play();
    pr && pr.catch && pr.catch(function () {});
    RPLAY = true;
    if (m) m.textContent = "يعمل الآن: " + (x ? x[0] : mood[2]);
  } else {
    a.pause();
    RPLAY = false;
    if (m) m.textContent = "متوقف مؤقتًا — «" + (x ? x[0] : mood[0]) + "».";
  }
  rBar();
  drawR();
}
function closeRadio() {
  var a = $("ra"),
    m = $("rmsg");
  RTOK++;
  RPLAY = false;
  RSEL = -1;
  RMOOD = -1;
  if (a) {
    try {
      a.onended = null;
      a.onerror = null;
      a.onplaying = null;
      a.onwaiting = null;
      a.onstalled = null;
      a.pause();
      a.removeAttribute("src");
      a.load();
    } catch (e) {}
  }
  if (m) m.textContent = "متوقف — اختر محطة أو قارئًا للتشغيل.";
  rBar();
  drawR();
}
function stopRadio() {
  closeRadio();
}
function playRadio(i) {
  var a = $("ra"),
    m = $("rmsg"),
    x = R[i || 0],
    p,
    tok;
  if (!a || !x) return;
  if ((i || 0) === RSEL && typeof RSEL == "number" && RSEL >= 0 && a.currentSrc) {
    toggleRadio();
    return;
  }
  RSEL = i || 0;
  RMOOD = -1;
  tok = ++RTOK;
  RPLAY = true;
  audioSolo("ra");
  rBar();
  a.onended = null;
  a.onerror = null;
  a.onplaying = null;
  function say(t) {
    if (m) m.textContent = t;
  }
  if (x[1] === 1) {
    var PL = rRange(x[3]);
    RPX = 0;
    (function nx() {
      if (tok !== RTOK) return;
      if (RPX >= PL.length) {
        say("انتهت التلاوات المتاحة لـ «" + x[0] + "».");
        return;
      }
      var n = PL[RPX++];
      a.onerror = function () {
        if (tok === RTOK) nx();
      };
      a.onended = function () {
        if (tok === RTOK) nx();
      };
      a.src = x[2] + ("00" + n).slice(-3) + ".mp3";
      say("يعمل الآن: " + x[0] + " — تلاوة متصلة");
      p = a.play();
      p && p.catch && p.catch(function (e) {
        if (e && e.name === "NotAllowedError") say("اضغط زر التشغيل في المشغل.");
      });
    })();
  } else {
    /* بث مباشر: مفيش «يُبثّ الآن» غير لما الصوت يشتغل فعلًا.
       المحاولات محدودة (عدد المصادر البديلة)، ومفيش حلقة إعادة محاولة لا نهائية. */
    RPLAY = false;
    rBar();
    drawR();
    var started = false,
      tries = 0,
      stalls = 0,
      busy = false,
      wd = null;
    var alts = [x[2]];
    if (x[2].indexOf("zeno.fm") >= 0) alts.push("https://stream.radiojar.com/8s5u5tpdtwzuv");else if (x[2].indexOf("backup.qurango.net") >= 0) alts.push(x[2].replace("backup.qurango.net", "qurango.net"));else if (x[2].indexOf("qurango.net") >= 0) alts.push(x[2].replace("qurango.net", "backup.qurango.net"));
    function clearWd() {
      if (wd) {
        clearTimeout(wd);
        wd = null;
      }
    }
    function fail(mid) {
      if (tok !== RTOK) return;
      if (mid !== 1 && started) return;
      clearWd();
      busy = false;
      RPLAY = false;
      rBar();
      drawR();
      if (m) m.innerHTML = 'تعذّر تشغيل بث «' + rEsc(x[0]) + '» الآن. <button type="button" class="rr-b" onclick="playRadio(' + (i || 0) + ')">إعادة المحاولة</button>';
    }
    function retryNext() {
      tries++;
      a.src = alts[tries % alts.length];
      var p4 = a.play();
      p4 && p4.catch && p4.catch(function () {});
    }
    function arm() {
      clearWd();
      wd = setTimeout(function () {
        if (tok !== RTOK || started || busy) return;
        tries++;
        if (tries >= alts.length) {
          fail();
          return;
        }
        say("الشبكة بطيئة على «" + x[0] + "» — بنجرّب مصدرًا بديلًا…");
        a.src = alts[tries];
        var p2 = a.play();
        p2 && p2.catch && p2.catch(function () {});
        arm();
      }, 8000);
    }
    /* البث وقف في نصّه (شبكة قطعت أو المصدر سكت): محاولتين إعادة اتصال بالكتير */
    function onStall() {
      if (tok !== RTOK || busy) return;
      stalls++;
      if (stalls > 2) {
        fail(1);
        return;
      }
      busy = true;
      say("الشبكة بطيئة على «" + x[0] + "» — بنحاول نعيد الاتصال…");
      clearWd();
      wd = setTimeout(function () {
        busy = false;
        if (tok !== RTOK || started === false) return;
        if (!a.paused) return;
        retryNext();
        arm();
      }, 5000);
    }
    a.onplaying = function () {
      started = true;
      busy = false;
      stalls = 0;
      clearWd();
      if (tok !== RTOK) return;
      RPLAY = true;
      rBar();
      drawR();
      say("يعمل الآن: " + x[0] + (tries > 0 ? " (مصدر بديل)" : ""));
    };
    a.onwaiting = function () {
      if (tok !== RTOK || !started || busy) return;
      say("الشبكة بطيئة — بنستنى الصوت يرجع…");
    };
    a.onstalled = function () {
      if (tok !== RTOK || !started) return;
      onStall();
    };
    a.onerror = function () {
      if (tok !== RTOK || busy) return;
      if (started) {
        onStall();
        return;
      }
      tries++;
      if (tries >= alts.length) {
        fail();
        return;
      }
      a.src = alts[tries];
      var p3 = a.play();
      p3 && p3.catch && p3.catch(function () {});
      arm();
    };
    a.src = alts[0];
    say("جارٍ الاتصال بـ «" + x[0] + "»…");
    var p = a.play();
    p && p.catch && p.catch(function (e) {
      if (e && e.name === "NotAllowedError") say("اضغط زر التشغيل في المشغل.");
    });
    arm();
  }
  drawR();
}
var HN = null;
function initH() {
  hsel().then(function () {
    try {
      showH(0);
    } catch (_unused30) {}
  });
}
function hFirst() {
  return _hFirst.apply(this, arguments);
}
function _hFirst() {
  _hFirst = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
    var sel0, sel, nm, box, _t20;
    return _regenerator().w(function (_context13) {
      while (1) switch (_context13.p = _context13.n) {
        case 0:
          sel0 = document.getElementById("hc");
          if (sel0) {
            _context13.n = 1;
            break;
          }
          return _context13.a(2);
        case 1:
          if (!document.getElementById("hlist")) {
            _context13.n = 2;
            break;
          }
          return _context13.a(2);
        case 2:
          sel = sel0.value || "nawawi";
          _context13.p = 3;
          _context13.n = 4;
          return hsel();
        case 4:
          _context13.n = 6;
          break;
        case 5:
          _context13.p = 5;
          _t20 = _context13.v;
        case 6:
          if (!(!HN || !HN.length)) {
            _context13.n = 7;
            break;
          }
          return _context13.a(2);
        case 7:
          nm = sel === "nawawi" ? "الأربعون النووية" : sel === "qudsi" ? "الأحاديث القدسية" : "";
          if (nm) {
            _context13.n = 8;
            break;
          }
          return _context13.a(2);
        case 8:
          box = document.createElement("div");
          box.id = "hlist";
          box.innerHTML = '<div class="hlist-h" style="font-size:15px;font-weight:800;margin:6px 0 8px;color:var(--t-h1,#6d4526)">أول خمسة أحاديث من ' + nm + '</div>' + HN.slice(0, 5).map(function (n, i) {
            return '<div class="hmatn" style="margin:8px 0 4px">' + n.text + '</div>' + '<div class="htakhrij" style="overflow-wrap:normal;word-break:normal;font-size:14px;opacity:.85">المصدر: ' + nm + (n.hadithnumber ? " — رقم " + habAr(n.hadithnumber) : "") + '</div>';
          }).join("");
          sel0.parentNode.insertBefore(box, sel0);
        case 9:
          return _context13.a(2);
      }
    }, _callee13, null, [[3, 5]]);
  }));
  return _hFirst.apply(this, arguments);
}
function hsel() {
  return _hsel.apply(this, arguments);
}
function _hsel() {
  _hsel = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
    var a, _t21;
    return _regenerator().w(function (_context14) {
      while (1) switch (_context14.p = _context14.n) {
        case 0:
          a = $("hc").value;
          if (!($("hb").style.display = "none", $("hnum").style.display = a == "bukhari" || a == "muslim" ? "inline-block" : "none", $("hnw").style.display = a == "bukhari" || a == "muslim" ? "none" : "inline", a != "bukhari" && a != "muslim")) {
            _context14.n = 4;
            break;
          }
          $("hn").innerHTML = "<option>...</option>";
          _context14.p = 1;
          _context14.n = 2;
          return j(HAD + a + ".json");
        case 2:
          HN = _context14.v.hadiths.filter(function (t) {
            return t.text;
          });
          $("hn").innerHTML = HN.map(function (t, e) {
            return "<option value=\"".concat(e, "\">\u062D\u062F\u064A\u062B ").concat(t.hadithnumber, "</option>");
          }).join("");
          _context14.n = 4;
          break;
        case 3:
          _context14.p = 3;
          _t21 = _context14.v;
          $("hn").innerHTML = "<option>تعذر التحميل</option>";
        case 4:
          return _context14.a(2);
      }
    }, _callee14, null, [[1, 3]]);
  }));
  return _hsel.apply(this, arguments);
}
var HG = {
  "nawawi40:1": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:2": ["صحيح", "رواه مسلم"],
  "nawawi40:3": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:4": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:5": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:6": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:7": ["صحيح", "رواه مسلم"],
  "nawawi40:8": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:9": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:10": ["صحيح", "رواه مسلم"],
  "nawawi40:11": ["حسن صحيح", "رواه الترمذي، النسائي"],
  "nawawi40:12": ["حسن", "رواه الترمذي، ابن ماجه"],
  "nawawi40:13": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:14": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:15": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:16": ["صحيح", "رواه البخاري"],
  "nawawi40:17": ["صحيح", "رواه مسلم"],
  "nawawi40:18": ["حسن صحيح", "رواه الترمذي"],
  "nawawi40:19": ["حسن صحيح", "رواه الترمذي"],
  "nawawi40:20": ["صحيح", "رواه البخاري"],
  "nawawi40:21": ["صحيح", "رواه مسلم"],
  "nawawi40:22": ["صحيح", "رواه مسلم"],
  "nawawi40:23": ["صحيح", "رواه مسلم"],
  "nawawi40:24": ["صحيح", "رواه مسلم"],
  "nawawi40:25": ["صحيح", "رواه مسلم"],
  "nawawi40:26": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:27": ["حسن", "رواه أحمد"],
  "nawawi40:28": ["حسن صحيح", "رواه أبو داود، الترمذي"],
  "nawawi40:29": ["حسن صحيح", "رواه الترمذي"],
  "nawawi40:30": ["حسن", "رواه الدارقطني"],
  "nawawi40:31": ["حسن", "رواه ابن ماجه"],
  "nawawi40:32": ["حسن", "رواه ابن ماجه، الدارقطني، مالك"],
  "nawawi40:33": ["حسن", "رواه البيهقي"],
  "nawawi40:34": ["صحيح", "رواه مسلم"],
  "nawawi40:35": ["صحيح", "رواه مسلم"],
  "nawawi40:36": ["صحيح", "رواه مسلم"],
  "nawawi40:37": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "nawawi40:38": ["صحيح", "رواه البخاري"],
  "nawawi40:39": ["حسن", "رواه ابن ماجه، البيهقي"],
  "nawawi40:40": ["صحيح", "رواه البخاري"],
  "nawawi40:41": ["حسن صحيح", ""],
  "nawawi40:42": ["حسن صحيح", "رواه الترمذي"],
  "qudsi40:1": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:2": ["صحيح", "رواه البخاري، النسائي"],
  "qudsi40:3": ["صحيح", "رواه البخاري، مالك، النسائي"],
  "qudsi40:4": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:5": ["صحيح", "رواه مسلم، ابن ماجه"],
  "qudsi40:6": ["صحيح", "رواه مسلم، الترمذي، النسائي"],
  "qudsi40:7": ["صحيح", "الألباني — صحيح النسائي ٦٦٥"],
  "qudsi40:8": ["صحيح", "رواه مسلم، مالك، الترمذي"],
  "qudsi40:9": ["صحيح لغيره", "الألباني — هداية الرواة ١٢٨٠"],
  "qudsi40:10": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:11": ["صحيح", "البخاري — صحيح البخاري ٥٣٥٢"],
  "qudsi40:12": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:13": ["صحيح", "رواه البخاري"],
  "qudsi40:14": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:15": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:16": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:17": ["صحيح", "رواه مسلم، الترمذي، ابن ماجه"],
  "qudsi40:18": ["صحيح", "رواه مسلم"],
  "qudsi40:19": ["صحيح", "شعيب الأرناؤوط — تخريج المسند لشعيب ٩٣٥٩"],
  "qudsi40:20": ["صحيح", "رواه مسلم، مالك، أبو داود"],
  "qudsi40:21": ["صحيح", "رواه البخاري، ابن ماجه، أحمد"],
  "qudsi40:22": ["اختُلف في ثبوته", "الألباني — ضعيف ابن ماجه ٨٠٠"],
  "qudsi40:23": ["صحيح", "رواه البخاري، مالك"],
  "qudsi40:24": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:25": ["صحيح", "رواه البخاري"],
  "qudsi40:26": ["حسن الإسناد", "رواه الترمذي، أحمد، ابن ماجه"],
  "qudsi40:27": ["صحيح", "رواه مسلم، الترمذي، النسائي"],
  "qudsi40:28": ["صحيح", "رواه البخاري"],
  "qudsi40:29": ["صحيح", "رواه البخاري"],
  "qudsi40:30": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:31": ["صحيح", "رواه مسلم"],
  "qudsi40:32": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:33": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:34": ["حسن الإسناد", "رواه الترمذي، أحمد"],
  "qudsi40:35": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:36": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:37": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:38": ["حسن صحيح", "رواه الترمذي، أبو داود، النسائي"],
  "qudsi40:39": ["صحيح — متفق عليه", "رواه البخاري ومسلم"],
  "qudsi40:40": ["صحيح — متفق عليه", "رواه البخاري ومسلم"]
};
function hgrade(c, n, fb) {
  var k = c + ":" + String(n),
    v = HG[k];
  if (v) return v[0] + (v[1] ? " · " + v[1] : "");
  if (String(fb || "").trim()) return String(fb).trim();
  if (c === "bukhari") return "صحيح — من صحيح البخاري";
  if (c === "muslim") return "صحيح — من صحيح مسلم";
  return "يُراجع";
}
function hbox(a, t, e, n, fb) {
  var r = $("hb");
  r.style.display = "block";
  var HL = {
      "صحيح البخاري": "bukhari",
      "صحيح مسلم": "muslim",
      "الأربعون النووية": "nawawi40",
      "الأحاديث القدسية": "qudsi40"
    },
    c = HL[e],
    HU = c && t ? c == "muslim" ? "https://sunnah.com/muslim" : "https://sunnah.com/" + c + ":" + t : "",
    o = '<div class="hmatn">' + a + "</div>";
  o += '<div class="htakhrij" style="overflow-wrap:normal;word-break:normal">المصدر: ' + e + (t ? " — رقم " + habAr(t) : "") + "</div>";
  if (!HU && a) {
    try {
      HU = "https://sunnah.com/search?q=" + encodeURIComponent(String(a).split(/\s+/).slice(0, 6).join(" "));
    } catch (e2) {}
  }
  if (HU) o += '<div class="htlink" style="margin-top:.25rem"><a dir="ltr" style="unicode-bidi:isolate;overflow-wrap:break-word;display:inline-block" href="' + HU + '" target="_blank" rel="noopener">sunnah.com ↗</a>' + (c == "muslim" ? ' <span style="unicode-bidi:isolate">— صفحة الكتاب</span>' : "") + "</div>";
  o += '<div class="hgrade"><b>درجة الحديث:</b> ' + hgrade(c, t, n) + "</div>";
  o += '<div class="hdisc" style="margin-top:10px;padding:10px 12px;border:1px solid #cfe3ea;border-radius:10px;background:#f4fafc;color:#123039;font-size:19px;line-height:1.9;font-weight:700">الموقع لا يُفتي، يُرجى الرجوع إلى أهل العلم.</div>';
  o += '<div class="hnote">نص الحديث منقول كما هو من المصدر، ودرجة الحديث مكتوبة في سطر «درجة الحديث» مع مصدرها.</div>';
  r.innerHTML = o;
}
var HSZ = 200,
  HSC = {};
function hGet(_x10, _x11) {
  return _hGet.apply(this, arguments);
}
function _hGet() {
  _hGet = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(a, t) {
    var e, n, r, o, i;
    return _regenerator().w(function (_context15) {
      while (1) switch (_context15.n) {
        case 0:
          if (!(!(t > 0) || t > 7600)) {
            _context15.n = 1;
            break;
          }
          return _context15.a(2, null);
        case 1:
          e = Math.floor(t / HSZ) * HSZ, n = a + "/" + e;
          if (HSC[n]) {
            _context15.n = 3;
            break;
          }
          _context15.n = 2;
          return j(HAD + a + "/s" + e + ".json");
        case 2:
          r = _context15.v;
          HSC[n] = r.hadiths || [];
        case 3:
          o = HSC[n], i = 0;
        case 4:
          if (!(i < o.length)) {
            _context15.n = 6;
            break;
          }
          if (!(String(o[i].hadithnumber) === String(t))) {
            _context15.n = 5;
            break;
          }
          return _context15.a(2, o[i]);
        case 5:
          i++;
          _context15.n = 4;
          break;
        case 6:
          return _context15.a(2, null);
      }
    }, _callee15);
  }));
  return _hGet.apply(this, arguments);
}
function showH(_x12) {
  return _showH.apply(this, arguments);
}
function _showH() {
  _showH = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(a) {
    var t, n, e, _n2, _t22;
    return _regenerator().w(function (_context16) {
      while (1) switch (_context16.p = _context16.n) {
        case 0:
          t = $("hc").value;
          if (!(t != "bukhari" && t != "muslim")) {
            _context16.n = 2;
            break;
          }
          if (HN) {
            _context16.n = 1;
            break;
          }
          return _context16.a(2);
        case 1:
          n = HN[a !== null && a !== void 0 ? a : $("hn").value];
          n && hbox(n.text, n.hadithnumber, t == "nawawi" ? "الأربعون النووية" : "الأحاديث القدسية", n.grades && n.grades[0] && n.grades[0].grade || "");
          return _context16.a(2);
        case 2:
          e = a || +$("hnum").value;
          if (!e) {
            _context16.n = 7;
            break;
          }
          _context16.p = 3;
          _context16.n = 4;
          return hGet(t, e);
        case 4:
          _n2 = _context16.v;
          if (!(!_n2 || !_n2.text)) {
            _context16.n = 5;
            break;
          }
          throw 0;
        case 5:
          hbox(_n2.text, _n2.hadithnumber, t == "muslim" ? "صحيح مسلم" : "صحيح البخاري", _n2.grades && _n2.grades[0] && _n2.grades[0].grade || "");
          _context16.n = 7;
          break;
        case 6:
          _context16.p = 6;
          _t22 = _context16.v;
          hbox("الرقم غير موجود في النسخة المحلية من الكتاب", "", "");
        case 7:
          return _context16.a(2);
      }
    }, _callee16, null, [[3, 6]]);
  }));
  return _showH.apply(this, arguments);
}
function randH() {
  return _randH.apply(this, arguments);
}
function _randH() {
  _randH = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
    var C, t, n, r, _t23, _t24;
    return _regenerator().w(function (_context17) {
      while (1) switch (_context17.p = _context17.n) {
        case 0:
          C = $("hc").value;
          if (!(C == "bukhari" || C == "muslim")) {
            _context17.n = 7;
            break;
          }
          _context17.p = 1;
          t = Math.floor(Math.random() * 38) * 200;
          _context17.n = 2;
          return j(HAD + C + "/s" + t + ".json");
        case 2:
          _t23 = _context17.v.hadiths;
          if (_t23) {
            _context17.n = 3;
            break;
          }
          _t23 = [];
        case 3:
          n = _t23.filter(function (o) {
            return o.text;
          });
          if (n.length) {
            _context17.n = 4;
            break;
          }
          return _context17.a(2);
        case 4:
          r = n[Math.floor(Math.random() * n.length)];
          hbox(r.text, r.hadithnumber, C == "muslim" ? "صحيح مسلم" : "صحيح البخاري", r.grades && r.grades[0] && r.grades[0].grade || "");
          _context17.n = 6;
          break;
        case 5:
          _context17.p = 5;
          _t24 = _context17.v;
        case 6:
          _context17.n = 8;
          break;
        case 7:
          HN && showH(Math.floor(Math.random() * HN.length));
        case 8:
          return _context17.a(2);
      }
    }, _callee17, null, [[1, 5]]);
  }));
  return _randH.apply(this, arguments);
}
function akEsc(a) {
  return String(a).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}
function akLoad(a, t) {
  try {
    var e = JSON.parse(localStorage.getItem("akp:" + a + ":" + t) || "[]");
    return Array.isArray(e) ? e : [];
  } catch (_unused31) {
    return [];
  }
}
function renderAK() {
  var a = $("ak");
  if (a) {
    if ((typeof ADK === "undefined" ? "undefined" : _typeof(ADK)) > "u") {
      if (!window._akL) {
        window._akL = 1, a.textContent = "جارٍ تحميل الأذكار...";
        if (window.__akScript) {
          return;
        }
        window.__akScript = 1;
        var t = document.createElement("script");
        t.src = "adhkar.js", t.onload = function () {
          renderAK();
        }, t.onerror = function () {
          window._akL = 0, a.textContent = "تعذر تحميل بيانات الأذكار";
        }, document.head.appendChild(t);
      }
      return;
    }
    a.innerHTML = '<div style="display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px;margin:8px 0;padding-bottom:4px;-webkit-overflow-scrolling:touch">' + ADK.map(function (e, n) {
      return '<button class="b" style="font-size:17px;white-space:nowrap;flex:none" onclick="akG(' + n + ')">' + akEsc(e[0]) + "</button>";
    }).join("") + '</div><div id="akb"></div>', akG(0);
  }
}
function akG(a) {
  var t = $("akb");
  if (!t) return;
  var e = '<h3 style="color:#0e7490;margin:12px 0 6px;font-size:21px">' + akEsc(ADK[a][0]) + '</h3><div class="grid">';
  ADK[a][1].forEach(function (n, r) {
    e += '<button class="b" style="font-size:17px" onclick="akC(' + a + "," + r + ')">' + akEsc(n[0]) + " (" + n[1].length + ")</button>";
  }), t.innerHTML = '<div id="akc"></div>' + e + "</div>", window.scrollTo(0, 0);
  try {
    akC(a, 0);
  } catch (_unused32) {}
}
function akC(a, t) {
  var e = $("akc") || $("akb");
  if (!e) return;
  var n = ADK[a][1][t],
    r = n[1];
  var o = akLoad(a, t);
  o.length !== r.length && (o = r.map(function (l) {
    return Math.max(1, l[1] || 1);
  }));
  function i() {
    try {
      localStorage.setItem("akp:" + a + ":" + t, JSON.stringify(o));
    } catch (_unused33) {}
  }
  var s = '<div style="margin:6px 0"><button class="b" onclick="akG(' + a + ')">كل الأبواب ←</button></div><h3 style="color:#0e7490;font-size:22px">' + akEsc(n[0]) + '</h3><div class="src" id="akpr"></div><div id="akl"></div><div style="margin-top:10px"><button class="b" onclick="akR(' + a + "," + t + ')">إعادة العدّ من الأول</button></div><p class="src">المصدر: حصن المسلم، الموقع الرسمي. التقدم يُحفظ على جهازك.</p>';
  e.innerHTML = s;
  var c = $("akl");
  r.forEach(function (l, h) {
    var d = document.createElement("div");
    d.className = "dhikr", d.id = "akd" + h, d.innerHTML = '<div style="font-size:23px;line-height:2">' + akEsc(l[0]) + "</div>" + (l[2] ? '<div class="src" style="margin-top:5px">التخريج: ' + akEsc(l[2]) + "</div>" : "") + '<div style="margin-top:6px"><button class="b" id="akn' + h + '"></button></div>', c.appendChild(d);
  });
  function u() {
    var l = 0;
    r.forEach(function (h, d) {
      var f = $("akn" + d);
      o[d] <= 0 ? (f.textContent = "تم ✓", f.disabled = !0, $("akd" + d).style.opacity = .5, l++) : (f.disabled = !1, $("akd" + d).style.opacity = 1, f.textContent = h[1] > 1 ? "الباقي " + o[d] + " من " + h[1] + " — اضغط للعدّ" : "اضغط بعد القراءة");
    }), $("akpr").textContent = "أتممت " + l + " من " + r.length + (l === r.length ? " — تقبل الله ✓" : ""), i();
  }
  r.forEach(function (l, h) {
    $("akn" + h).onclick = function () {
      if (o[h] > 0 && (o[h]--, u(), o[h] <= 0)) {
        var d = $("akd" + (h + 1));
        d && d.scrollIntoView({
          block: "center"
        });
      }
    };
  }), u(), window.scrollTo(0, 0);
}
function akR(a, t) {
  try {
    localStorage.removeItem("akp:" + a + ":" + t);
  } catch (_unused34) {}
  akC(a, t);
}
var RQG = [["سورة الفاتحة", 1, 1, 7], ["آية الكرسي", 2, 255, 255], ["خواتيم سورة البقرة", 2, 285, 286], ["من سورة الأعراف", 7, 117, 122], ["من سورة يونس", 10, 79, 82], ["من سورة طه", 20, 69, 69], ["من سورة المؤمنون", 23, 115, 118], ["من سورة الصافات", 37, 1, 10], ["من سورة الأحقاف", 46, 29, 32], ["من سورة الرحمن", 55, 33, 36], ["من سورة الحشر", 59, 21, 24], ["من سورة الجن", 72, 1, 9], ["سورة الكافرون", 109, 1, 6], ["سورة الإخلاص", 112, 1, 4], ["سورة الفلق", 113, 1, 5], ["سورة الناس", 114, 1, 6]],
  RQH = [["دعاء النبي صلى الله عليه وسلم للمريض", "أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي لاَ شِفَاءَ إِلاَّ شِفَاؤُكَ، شِفَاءً لاَ يُغَادِرُ سَقَمًا", "رواه البخاري (5675)", "صحيح، في صحيح البخاري", 'حَدَّثَنَا مُوسَى بْنُ إِسْمَاعِيلَ، حَدَّثَنَا أَبُو عَوَانَةَ، عَنْ مَنْصُورٍ، عَنْ إِبْرَاهِيمَ، عَنْ مَسْرُوقٍ، عَنْ عَائِشَةَ ـ رضى الله عنها أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم كَانَ إِذَا أَتَى مَرِيضًا ـ أَوْ أُتِيَ بِهِ ـ قَالَ  " أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي لاَ شِفَاءَ إِلاَّ شِفَاؤُكَ، شِفَاءً لاَ يُغَادِرُ سَقَمًا ". قَالَ عَمْرُو بْنُ أَبِي قَيْسٍ وَإِبْرَاهِيمُ بْنُ طَهْمَانَ عَنْ مَنْصُورٍ عَنْ إِبْرَاهِيمَ وَأَبِي الضُّحَى إِذَا أُتِيَ بِالْمَرِيضِ، وَقَالَ جَرِيرٌ عَنْ مَنْصُورٍ عَنْ أَبِي الضُّحَى وَحْدَهُ، وَقَالَ إِذَا أَتَى مَرِيضًا.'], ["وضع اليد على موضع الألم", "ضَعْ يَدَكَ عَلَى الَّذِي تَأَلَّمَ مِنْ جَسَدِكَ وَقُلْ بِاسْمِ اللَّهِ . ثَلاَثًا . وَقُلْ سَبْعَ مَرَّاتٍ أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ", "رواه مسلم (2202)", "صحيح، في صحيح مسلم", 'حَدَّثَنِي أَبُو الطَّاهِرِ، وَحَرْمَلَةُ بْنُ يَحْيَى، قَالاَ أَخْبَرَنَا ابْنُ وَهْبٍ، أَخْبَرَنِي يُونُسُ، عَنِ ابْنِ شِهَابٍ، أَخْبَرَنِي نَافِعُ بْنُ جُبَيْرِ بْنِ مُطْعِمٍ، عَنْ عُثْمَانَ بْنِ أَبِي الْعَاصِ الثَّقَفِيِّ، أَنَّهُ شَكَا إِلَى رَسُولِ اللَّهِ صلى الله عليه وسلم وَجَعًا يَجِدُهُ فِي جَسَدِهِ مُنْذُ أَسْلَمَ . فَقَالَ لَهُ رَسُولُ اللَّهِ صلى الله عليه وسلم  " ضَعْ يَدَكَ عَلَى الَّذِي تَأَلَّمَ مِنْ جَسَدِكَ وَقُلْ بِاسْمِ اللَّهِ . ثَلاَثًا . وَقُلْ سَبْعَ مَرَّاتٍ أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ " .'], ["رقية النبي صلى الله عليه وسلم", "بِاسْمِ اللَّهِ تُرْبَةُ أَرْضِنَا بِرِيقَةِ بَعْضِنَا لِيُشْفَى بِهِ سَقِيمُنَا بِإِذْنِ رَبِّنَا", "رواه مسلم (2194)", "صحيح، في صحيح مسلم", 'حَدَّثَنَا أَبُو بَكْرِ بْنُ أَبِي شَيْبَةَ، وَزُهَيْرُ بْنُ حَرْبٍ، وَابْنُ أَبِي عُمَرَ، - وَاللَّفْظُ لاِبْنِ أَبِي عُمَرَ - قَالُوا حَدَّثَنَا سُفْيَانُ، عَنْ عَبْدِ رَبِّهِ بْنِ سَعِيدٍ، عَنْ عَمْرَةَ، عَنْ عَائِشَةَ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم كَانَ إِذَا اشْتَكَى الإِنْسَانُ الشَّىْءَ مِنْهُ أَوْ كَانَتْ بِهِ قَرْحَةٌ أَوْ جَرْحٌ قَالَ النَّبِيُّ صلى الله عليه وسلم بِإِصْبَعِهِ هَكَذَا وَوَضَعَ سُفْيَانُ سَبَّابَتَهُ بِالأَرْضِ ثُمَّ رَفَعَهَا " بِاسْمِ اللَّهِ تُرْبَةُ أَرْضِنَا بِرِيقَةِ بَعْضِنَا لِيُشْفَى بِهِ سَقِيمُنَا بِإِذْنِ رَبِّنَا " . قَالَ ابْنُ أَبِي شَيْبَةَ " يُشْفَى " . وَقَالَ زُهَيْرٌ " لِيُشْفَى سَقِيمُنَا " .'], ["رقية جبريل عليه السلام للنبي صلى الله عليه وسلم", "بِاسْمِ اللَّهِ أَرْقِيكَ مِنْ كُلِّ شَىْءٍ يُؤْذِيكَ مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ اللَّهُ يَشْفِيكَ", "رواه مسلم (2186)", "صحيح، في صحيح مسلم", 'حَدَّثَنَا بِشْرُ بْنُ هِلاَلٍ الصَّوَّافُ، حَدَّثَنَا عَبْدُ الْوَارِثِ، حَدَّثَنَا عَبْدُ الْعَزِيزِ بْنُ صُهَيْبٍ، عَنْ أَبِي نَضْرَةَ، عَنْ أَبِي سَعِيدٍ، أَنَّ جِبْرِيلَ، أَتَى النَّبِيَّ صلى الله عليه وسلم فَقَالَ يَا مُحَمَّدُ اشْتَكَيْتَ فَقَالَ  " نَعَمْ " . قَالَ بِاسْمِ اللَّهِ أَرْقِيكَ مِنْ كُلِّ شَىْءٍ يُؤْذِيكَ مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ اللَّهُ يَشْفِيكَ بِاسْمِ اللَّهِ أَرْقِيكَ .'], ["تعويذ الحسن والحسين رضي الله عنهما", "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لاَمَّةٍ", "رواه البخاري (3371)", "صحيح، في صحيح البخاري", 'حَدَّثَنَا عُثْمَانُ بْنُ أَبِي شَيْبَةَ، حَدَّثَنَا جَرِيرٌ، عَنْ مَنْصُورٍ، عَنِ الْمِنْهَالِ، عَنْ سَعِيدِ بْنِ جُبَيْرٍ، عَنِ ابْنِ عَبَّاسٍ ـ رضى الله عنهما ـ قَالَ كَانَ النَّبِيُّ صلى الله عليه وسلم يُعَوِّذُ الْحَسَنَ وَالْحُسَيْنَ وَيَقُولُ  " إِنَّ أَبَاكُمَا كَانَ يُعَوِّذُ بِهَا إِسْمَاعِيلَ وَإِسْحَاقَ، أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لاَمَّةٍ ".'], ["عيادة المريض (سبع مرات)", "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ", "رواه أبو داود (3106) والترمذي (2083)", "صحيح عند الألباني", 'حَدَّثَنَا الرَّبِيعُ بْنُ يَحْيَى، حَدَّثَنَا شُعْبَةُ، حَدَّثَنَا يَزِيدُ أَبُو خَالِدٍ، عَنِ الْمِنْهَالِ بْنِ عَمْرٍو، عَنْ سَعِيدِ بْنِ جُبَيْرٍ، عَنِ ابْنِ عَبَّاسٍ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ  " مَنْ عَادَ مَرِيضًا لَمْ يَحْضُرْ أَجَلُهُ فَقَالَ عِنْدَهُ سَبْعَ مِرَارٍ أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ إِلاَّ عَافَاهُ اللَّهُ مِنْ ذَلِكَ الْمَرَضِ " .'], ["دعاء الفزع والوسوسة", "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ وَمِنْ هَمَزَاتِ الشَّيَاطِينِ", "رواه الترمذي (3528)", "حسن عند الألباني", 'حَدَّثَنَا عَلِيُّ بْنُ حُجْرٍ، حَدَّثَنَا إِسْمَاعِيلُ بْنُ عَيَّاشٍ، عَنْ مُحَمَّدِ بْنِ إِسْحَاقَ، عَنْ عَمْرِو بْنِ شُعَيْبٍ، عَنْ أَبِيهِ، عَنْ جَدِّهِ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ  " إِذَا فَزِعَ أَحَدُكُمْ فِي النَّوْمِ فَلْيَقُلْ أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ . فَإِنَّهَا لَنْ تَضُرَّهُ " . قَالَ وَكَانَ عَبْدُ اللَّهِ بْنُ عَمْرٍو يُلَقِّنُهَا مَنْ بَلَغَ مِنْ وَلَدِهِ وَمَنْ لَمْ يَبْلُغْ مِنْهُمْ كَتَبَهَا فِي صَكٍّ ثُمَّ عَلَّقَهَا فِي عُنُقِهِ . قَالَ أَبُو عِيسَى هَذَا حَدِيثٌ حَسَنٌ غَرِيبٌ .']];
var RQA = null,
  RQN = null,
  RQF = [],
  RQT = [],
  RQS = null,
  RQLOOP = !1;
function loadRuqya() {
  return _loadRuqya.apply(this, arguments);
}
function _loadRuqya() {
  _loadRuqya = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18() {
    var a, t, e, _iterator2, _step2, _loop, n, r, _o3, _t28, _t29;
    return _regenerator().w(function (_context19) {
      while (1) switch (_context19.p = _context19.n) {
        case 0:
          a = $("rq");
          a.innerHTML = "جارٍ التحميل...";
          _context19.p = 1;
          t = window.RQY || {}, e = _toConsumableArray(new Set(RQG.map(function (i) {
            return i[1];
          })));
          _iterator2 = _createForOfIteratorHelper(e);
          _context19.p = 2;
          _loop = /*#__PURE__*/_regenerator().m(function _loop() {
            var i, s, _t25, _t26, _t27;
            return _regenerator().w(function (_context18) {
              while (1) switch (_context18.p = _context18.n) {
                case 0:
                  i = _step2.value;
                  if (!(t[i] && t[i].length)) {
                    _context18.n = 1;
                    break;
                  }
                  return _context18.a(2, 1);
                case 1:
                  s = 0;
                case 2:
                  _context18.p = 2;
                  _t25 = t;
                  _t26 = i;
                  _context18.n = 3;
                  return j(API + "surah/" + i + "/quran-uthmani");
                case 3:
                  _t25[_t26] = _context18.v.data.ayahs;
                  return _context18.a(3, 7);
                case 4:
                  _context18.p = 4;
                  _t27 = _context18.v;
                  if (!(s++, s > 2)) {
                    _context18.n = 5;
                    break;
                  }
                  throw _t27;
                case 5:
                  _context18.n = 6;
                  return new Promise(function (u) {
                    setTimeout(u, 500 * s);
                  });
                case 6:
                  _context18.n = 2;
                  break;
                case 7:
                  return _context18.a(2);
              }
            }, _loop, null, [[2, 4]]);
          });
          _iterator2.s();
        case 3:
          if ((_step2 = _iterator2.n()).done) {
            _context19.n = 6;
            break;
          }
          return _context19.d(_regeneratorValues(_loop()), 4);
        case 4:
          if (!_context19.v) {
            _context19.n = 5;
            break;
          }
          return _context19.a(3, 5);
        case 5:
          _context19.n = 3;
          break;
        case 6:
          _context19.n = 8;
          break;
        case 7:
          _context19.p = 7;
          _t28 = _context19.v;
          _iterator2.e(_t28);
        case 8:
          _context19.p = 8;
          _iterator2.f();
          return _context19.f(8);
        case 9:
          n = clean(t[1][0].text);
          RQN = [];
          r = '<h3 style="margin:6px 0">📖 آيات الرقية من القرآن الكريم</h3>';
          RQG.forEach(function (i, s) {
            var c = i[0],
              u = i[1],
              l = i[2],
              h = i[3],
              d = t[u].slice(l - 1, h),
              f = d.map(function (y, p) {
                var v = clean(y.text);
                return u !== 1 && l === 1 && p === 0 && n && v.indexOf(n) === 0 && (v = v.slice(n.length).replace(/^\s+/, "")), v;
              }).join(" ❖ ");
            RQN.push(d.map(function (y) {
              return y.number;
            })), r += '<div class="dhikr"><b>' + c + ' <span class="cnt">(' + u + ":" + l + (h > l ? "-" + h : "") + ')</span></b> <button class="b" style="font-size:15px;padding:4px 12px" onclick="playRq(' + s + ',this)">▶ استماع</button><div class="ayah" style="font-size:24px;text-align:right">' + f + "</div></div>";
          }), a.innerHTML = r, RQF = [], RQN.forEach(function (i) {
            i.forEach(function (s) {
              return RQF.push(s);
            });
          }), RQT = [], RQG.forEach(function (i, s) {
            (i[1] === 2 && (i[2] === 255 || i[2] === 285) || [112, 113, 114].indexOf(i[1]) >= 0) && (RQN[s] || []).forEach(function (c) {
              RQT.push(c);
            });
          });
          _o3 = '<h3 style="margin:16px 0 4px">📜 أدعية الرقية الثابتة عن النبي صلى الله عليه وسلم</h3>';
          RQH.forEach(function (i) {
            _o3 += '<div class="dhikr"><b>' + i[0] + '</b><div class="ayah" style="font-size:23px;text-align:right">«' + i[1] + '»</div><div class="src">' + i[2] + " — " + i[3] + '</div><details style="margin-top:6px"><summary class="src" style="cursor:pointer">نص الحديث كاملاً</summary><div class="src" style="text-align:right;line-height:2;font-size:16px;color:#33505e">' + i[4] + "</div></details></div>";
          }), $("rqh").innerHTML = _o3;
          _context19.n = 11;
          break;
        case 10:
          _context19.p = 10;
          _t29 = _context19.v;
          JQFAIL(a, loadRuqya);
        case 11:
          return _context19.a(2);
      }
    }, _callee18, null, [[2, 7, 8, 9], [1, 10]]);
  }));
  return _loadRuqya.apply(this, arguments);
}
function rqStopSeq() {
  RQS && (mqStop(RQS), RQS.onended = null, RQS.onerror = null, RQS.pause(), RQS = null);
  var a = document.getElementById("rqallb");
  a && (a.textContent = "تشغيل الرقية كاملة");
  var t = document.getElementById("rqtahb");
  t && (t.textContent = "تشغيل التحصين متكرراً");
}
function rqPlaySeq(a, t) {
  if (RQS) {
    rqStopSeq();
    return;
  }
  if (!a || !a.length) return;
  var e = RQS = new Audio(),
    n = 0,
    r = 0,
    o = document.getElementById(t);
  RQA && (mqStop(RQA), RQA.pause(), RQA._btn && (RQA._btn.textContent = "▶ استماع"), RQA = null), o && (o.textContent = "إيقاف");
  function i() {
    if (RQS === e) {
      if (n >= a.length) if (RQLOOP) n = 0;else {
        rqStopSeq();
        return;
      }
      var s = a[n++];
      mqSeg(e, MQ["ar.alafasy"], s[0], s[1], s[2], function () {
        r = 0, i();
      }).catch(function () {
        if (RQS === e) {
          if (r++, r > 3) {
            rqStopSeq();
            return;
          }
          i();
        }
      });
    }
  }
  i();
}
function rqAll() {
  rqPlaySeq(RQG.map(function (a) {
    return [a[1], a[2], a[3]];
  }), "rqallb");
}
function rqTahsin() {
  rqPlaySeq(RQG.filter(function (a) {
    return a[1] === 2 && (a[2] === 255 || a[2] === 285) || [112, 113, 114].indexOf(a[1]) > -1;
  }).map(function (a) {
    return [a[1], a[2], a[3]];
  }), "rqtahb");
}
function rqLoop(a) {
  RQLOOP = !RQLOOP, a.textContent = RQLOOP ? "تكرار: مفعّل" : "تكرار: متوقف", a.style.background = RQLOOP ? "#0c7f8a" : "";
}
function playRq(a, t) {
  if (rqStopSeq(), RQA && !RQA.paused && (mqStop(RQA), RQA.pause(), RQA._btn && (RQA._btn.textContent = "▶ استماع"), RQA._btn === t)) {
    RQA = null;
    return;
  }
  var e = RQG[a];
  if (e) {
    RQA || (RQA = new Audio()), RQA._btn = t, t.textContent = "⏸ إيقاف";
    var n = RQA;
    mqSeg(n, MQ["ar.alafasy"], e[1], e[2], e[3], function () {
      t.textContent = "▶ استماع", RQA === n && (RQA = null);
    }).catch(function () {
      t.textContent = "▶ استماع", RQA === n && (RQA = null);
    });
  }
}
var MEM = {},
  st = {
    get: function get(a) {
      try {
        return localStorage.getItem(a);
      } catch (_unused35) {
        return MEM[a];
      }
    },
    set: function set(a, t) {
      try {
        localStorage.setItem(a, t);
      } catch (_unused36) {
        MEM[a] = t;
      }
    }
  };
function key() {
  return "tas_" + $("tw").value;
}
function setT() {
  var a = +st.get(key()) || 0;
  $("tas").textContent = a, $("tt").textContent = "الإجمالي المسجل: " + a;
}
function tvOn(a, t) {
  var e = st.get(a);
  return e == null ? t : e === "1";
}
function tvSet(a, t) {
  st.set(a, t ? "1" : "0");
}
var TVC = null;
function tvClick(a) {
  try {
    var t = window.AudioContext || window.webkitAudioContext;
    if (!t) return;
    TVC || (TVC = new t()), TVC.state === "suspended" && TVC.resume();
    var e = TVC.createOscillator(),
      n = TVC.createGain(),
      r = TVC.currentTime;
    e.type = "sine", e.frequency.value = a ? 520 : 760, n.gain.setValueAtTime(1e-4, r), n.gain.exponentialRampToValueAtTime(.18, r + .005), n.gain.exponentialRampToValueAtTime(1e-4, r + (a ? .16 : .05)), e.connect(n), n.connect(TVC.destination), e.start(r), e.stop(r + (a ? .18 : .07));
  } catch (_unused37) {}
}
function tvInit() {
  var a = $("tv_v"),
    t = $("tv_s"),
    e = $("tv_n");
  if (a) {
    var n = !!navigator.vibrate;
    a.checked = n && tvOn("jq_tv", !0), t.checked = tvOn("jq_ts", !1), n ? e.textContent = "يمكنك إيقاف الاهتزاز أو الصوت في أي وقت، والاختيار يُحفظ على جهازك." : (a.disabled = !0, e.textContent = "الاهتزاز غير مدعوم في هذا المتصفح أو الجهاز.");
  }
}
function tap() {
  var a = (+st.get(key()) || 0) + 1;
  st.set(key(), a), setT();
  var t = a % 33 == 0;
  if (navigator.vibrate && tvOn("jq_tv", !0)) try {
    navigator.vibrate(t ? [40, 40, 120] : 25);
  } catch (_unused38) {}
  tvOn("jq_ts", !1) && tvClick(t);
}
setTimeout(tvInit, 0);
function resetT() {
  st.set(key(), 0), setT();
}
(function () {
  function wantHash() {
    return (location.hash || "").slice(1);
  }
  function applyHash(attempt) {
    var a = wantHash();
    if (!a || a === "splash") return;
    if (a.charAt(0) === "s" && a.length > 1 && !isNaN(a.slice(1))) {
      try {
        show("quran");
        setTimeout(function () {
          openS(+a.slice(1));
          setTimeout(function () {
            pick(1, document.querySelector(".v"));
          }, 1500);
        }, 1500);
        hideSplash();
      } catch (e) {}
      return;
    }
    if (!document.getElementById(a) && attempt < 24) {
      setTimeout(function () {
        applyHash(attempt + 1);
      }, 100);
      return;
    }
    try {
      a === "menu" ? menu(1) : show(a);
      hideSplash();
    } catch (e) {}
    setTimeout(function () {
      if (wantHash() !== a) return;
      if (!document.querySelector("section.on")) {
        try {
          show(a);
        } catch (e) {}
      }
    }, 900);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      setTimeout(function () {
        applyHash(0);
      }, 0);
    });
  } else {
    applyHash(0);
  }
  addEventListener("hashchange", function () {
    applyHash(0);
  });
})();