function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* بيانات مؤجلة: تُحمَّل بعد أول رسم لتخفيف HTML الرئيسية */
var FL = [["The Koran (Al-Qur'an) – Rodwell translation", "J. M. Rodwell", "quran", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/3434", "EN"], ["The Koran (Al-Qur'an) – Sale translation", "George Sale", "quran", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/7440", "EN"], ["الصديق أبو بكر", "محمد حسين هيكل", "seerah", "مؤسسة هنداوي", "تحميل مجاني قانوني من مؤسسة هنداوي حسب سياستها المنشورة", "https://downloads.hindawi.org/books/42908302.pdf", "AR"], ["عبقرية محمد صلى الله عليه وسلم", "عباس محمود العقاد", "seerah", "مؤسسة هنداوي", "تحميل مجاني قانوني من مؤسسة هنداوي حسب سياستها المنشورة", "https://downloads.hindawi.org/books/15814636.pdf", "AR"], ["عبقرية الإمام علي", "عباس محمود العقاد", "seerah", "مؤسسة هنداوي", "تحميل مجاني قانوني من مؤسسة هنداوي حسب سياستها المنشورة", "https://downloads.hindawi.org/books/53075185.pdf", "AR"], ["The Life of Mohammad", "Étienne Dinet & Sliman Ben Ibrahim", "seerah", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/39523", "EN"], ["The Speeches and Table-talk of the Prophet Mohammad", "Stanley Lane-Poole", "seerah", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/58426", "EN"], ["Islâm", "Syed Ameer Ali", "thought", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/70136", "EN"], ["Notes on Islam", "Sir Ahmed Hussain", "thought", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/25254", "EN"], ["A Literary History of the Arabs", "Reynold A. Nicholson", "heritage", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/37985", "EN"], ["The Literature of Arabia", "Epiphanius Wilson", "heritage", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/10121", "EN"], ["Arabic Authors: A Manual of Arabian History and Literature", "F. F. Arbuthnot", "heritage", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/19914", "EN"], ["The Arabian Nights Entertainments", "Andrew Lang (ed.)", "heritage", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/5668", "EN"], ["The Rubaiyat of Omar Khayyam", "Omar Khayyam", "heritage", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/ebooks/246", "EN"], ["الكامل في التاريخ (طبعة تورنبرغ 1876)", "ابن الأثير", "heritage", "Internet Archive", "طبعة عام 1876 مرفوعة بعلامة الملكية العامة (Public Domain Mark) على Internet Archive", "https://archive.org/details/kamil-Tornberg", "AR"], ["IslamHouse.com – مكتبة إسلامية بلغات كثيرة", "مركز المحتوى الإسلامي", "portal", "IslamHouse.com", "ينص ناشرها على ترخيص مفتوح لإعادة النشر والترجمة في بعض مطبوعاته، راجع شروط كل كتاب في صفحته", "https://islamhouse.com/", "AR/EN/+"], ["مؤسسة هنداوي – آلاف الكتب العربية المجانية", "مؤسسة هنداوي", "portal", "مؤسسة هنداوي", "تحميل مجاني قانوني من مؤسسة هنداوي حسب سياستها المنشورة", "https://www.safahat.org/books/", "AR"], ["Project Gutenberg – أكثر من 70 ألف كتاب إلكتروني", "Project Gutenberg", "portal", "Project Gutenberg", "ملكية عامة (Public domain in the USA) حسب Project Gutenberg", "https://www.gutenberg.org/", "EN/+"], ["ويكي مصدر (العربية) – نصوص حرة", "ويكيميديا", "portal", "Wikisource", "نصوص بترخيص حر أو ملكية عامة حسب صفحة كل نص", "https://ar.wikisource.org/", "AR"], ["المكتبة الوقفية – كتب موقوفة مصورة", "المكتبة الوقفية", "portal", "المكتبة الوقفية", "كتب أوقفها أصحابها للجميع وتنشرها المكتبة مجانًا بشكل قانوني", "https://waqfeya.net/", "AR"], ["Internet Archive – نصوص وكتب مفتوحة", "Internet Archive", "portal", "Internet Archive", "كتب قديمة وملكية عامة وإعارة مفتوحة حسب صفحة كل كتاب", "https://archive.org/details/texts", "AR/EN/+"], ["Open Library – المكتبة المفتوحة", "Open Library", "portal", "Open Library", "إعارة كتب مجانية من مكتبة الإنترنت المفتوحة", "https://openlibrary.org/", "EN/+"], ["Sunnah.com – دواوين السنة بالعربية والإنجليزية", "Sunnah.com", "portal", "Sunnah.com", "مرجع حديثي مجاني مفتوح التصفح، راجع صفحة الموقع عن شروط الاستخدام", "https://sunnah.com/", "AR/EN"], ["Quran.com – القرآن الكريم بالترجمات والتلاوات", "Quran Foundation", "portal", "Quran.com", "مشروع مجاني تابع لمؤسسة Quran Foundation، مفتوح المصدر", "https://quran.com/", "AR/EN/+"], ["Google Books – بحث الكتب العالمية", "Google", "portal", "Google Books", "معاينة وقراءة الكتب المتاحة قانونيًا حسب صفحة كل كتاب", "https://books.google.com/", "AR/EN/+"]];
FL.push(["صحيح البخاري", "الإمام البخاري", "hadith", "ويكي مصدر", "نص كامل مجاني بموجب رخصة المشاع الإبداعي (CC BY-SA)", "https://ar.wikisource.org/wiki/%D8%B5%D8%AD%D9%8A%D8%AD_%D8%A7%D9%84%D8%A8%D8%AE%D8%A7%D8%B1%D9%8A", "AR"], ["صحيح مسلم", "الإمام مسلم", "hadith", "ويكي مصدر", "نص كامل مجاني بموجب رخصة المشاع الإبداعي (CC BY-SA)", "https://ar.wikisource.org/wiki/%D8%B5%D8%AD%D9%8A%D8%AD_%D9%85%D8%B3%D9%84%D9%85", "AR"], ["الموطأ", "الإمام مالك", "hadith", "ويكي مصدر", "نص كامل مجاني بموجب رخصة المشاع الإبداعي (CC BY-SA)", "https://ar.wikisource.org/wiki/%D8%A7%D9%84%D9%85%D9%88%D8%B7%D8%A3", "AR"], ["رياض الصالحين", "الإمام النووي", "hadith", "ويكي مصدر", "نص كامل مجاني بموجب رخصة المشاع الإبداعي (CC BY-SA)", "https://ar.wikisource.org/wiki/%D8%B1%D9%8A%D8%A7%D8%B6_%D8%A7%D9%84%D8%B5%D8%A7%D9%84%D8%AD%D9%8A%D9%86", "AR"], ["الأربعون النووية", "الإمام النووي", "hadith", "ويكي مصدر", "نص كامل مجاني بموجب رخصة المشاع الإبداعي (CC BY-SA)", "https://ar.wikisource.org/wiki/%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D9%88%D9%86_%D8%A7%D9%84%D9%86%D9%88%D9%88%D9%8A%D8%A9", "AR"], ["تفسير ابن كثير", "الحافظ ابن كثير", "quran", "ويكي مصدر", "نص كامل مجاني بموجب رخصة المشاع الإبداعي (CC BY-SA)", "https://ar.wikisource.org/wiki/%D8%AA%D9%81%D8%B3%D9%8A%D8%B1_%D8%A7%D8%A8%D9%86_%D9%83%D8%AB%D9%8A%D8%B1", "AR"], ["السيرة النبوية (سيرة ابن هشام)", "عبد الملك بن هشام", "seerah", "ويكي مصدر", "نص كامل مجاني بموجب رخصة المشاع الإبداعي (CC BY-SA)", "https://ar.wikisource.org/wiki/%D8%B3%D9%8A%D8%B1%D8%A9_%D8%A7%D8%A8%D9%86_%D9%87%D8%B4%D8%A7%D9%85", "AR"], ["البداية والنهاية", "الحافظ ابن كثير", "heritage", "ويكي مصدر", "نص كامل مجاني بموجب رخصة المشاع الإبداعي (CC BY-SA)", "https://ar.wikisource.org/wiki/%D8%A7%D9%84%D8%A8%D8%AF%D8%A7%D9%8A%D8%A9_%D9%88%D8%A7%D9%84%D9%86%D9%87%D8%A7%D9%8A%D8%A9", "AR"]);
var FLC = {
    all: ["الكل", "All", "Tous", "سب", "Semua", "Hepsi"],
    quran: ["القرآن وعلومه", "The Quran", "Le Coran", "قرآن", "Al-Quran", "Kur'an"],
    seerah: ["السيرة والتراجم", "Seerah & Biographies", "Sîra et biographies", "سیرت", "Sirah", "Siyer"],
    thought: ["الفكر الإسلامي", "Islamic thought", "Pensée islamique", "اسلامی فکر", "Pemikiran Islam", "İslam düşüncesi"],
    heritage: ["التراث والأدب والتاريخ", "Heritage, literature, history", "Patrimoine et histoire", "ورثہ، ادب، تاریخ", "Warisan, sastra, sejarah", "Miras, edebiyat, tarih"],
    hadith: ["كتب الحديث المسندة", "Hadith collections", "Recueils de hadith", "حدیث کی کتابیں", "Koleksi hadis", "Hadis kitapları"],
    portal: ["مكتبات مجانية كاملة", "Free libraries", "Bibliothèques libres", "مفت لائبریریاں", "Perpustakaan gratis", "Ücretsiz kütüphaneler"]
  },
  FLT = {
    ar: ["📥 المكتبة المجانية للتحميل", "كتب مجانية بشكل قانوني فقط، والروابط من مصادرها الرسمية. المصدر والترخيص ظاهران تحت كل كتاب.", "ابحث باسم الكتاب أو المؤلف...", "تحميل / فتح", "المصدر", "الترخيص", "لا نعيد استضافة أي كتاب. التحميل من موقع المصدر."],
    en: ["📥 Free downloadable library", "Legally free books only, linked from their official sources. Source and license shown under each book.", "Search by title or author...", "Download / Open", "Source", "License", "We do not rehost any book. Downloads come from the source site."],
    fr: ["📥 Bibliothèque gratuite", "Livres légalement gratuits, liés à leurs sources officielles. Source et licence indiquées.", "Rechercher titre ou auteur...", "Télécharger / Ouvrir", "Source", "Licence", "Aucun livre n'est hébergé ici : le téléchargement se fait sur le site source."],
    ur: ["📥 مفت ڈاؤن لوڈ لائبریری", "صرف قانونی طور پر مفت کتب، سرکاری ذرائع کے لنکس کے ساتھ۔ ہر کتاب کے نیچے ماخذ اور لائسنس درج ہے۔", "کتاب یا مصنف سے تلاش کریں...", "ڈاؤن لوڈ / کھولیں", "ماخذ", "لائسنس", "ہم کوئی کتاب خود ہوسٹ نہیں کرتے، ڈاؤن لوڈ ماخذ سائٹ سے ہوتا ہے۔"],
    id: ["📥 Perpustakaan gratis unduh", "Hanya buku yang legal gratis, ditautkan dari sumber resmi. Sumber dan lisensi tertera di tiap buku.", "Cari judul atau penulis...", "Unduh / Buka", "Sumber", "Lisensi", "Kami tidak menyimpan buku apa pun; unduhan dari situs sumber."],
    tr: ["📥 Ücretsiz indirilebilir kütüphane", "Yalnızca yasal olarak ücretsiz kitaplar, resmî kaynaklarına bağlantılı. Kaynak ve lisans her kitabın altında.", "Kitap veya yazar ara...", "İndir / Aç", "Kaynak", "Lisans", "Hiçbir kitap burada barındırılmıyor; indirme kaynak siteden yapılır."]
  },
  flc = "all";
function setFC(t) {
  flc = t, renderFL();
}
function renderFL() {
  var t = FLT[LG] || FLT.en,
    r = ["ar", "en", "fr", "ur", "id", "tr"].indexOf(LG);
  r < 0 && (r = 1), document.getElementById("fl_t").innerHTML = t[0].replace(/^📥 /, icE("📥") + " "), document.getElementById("fl_d").textContent = t[1], document.getElementById("fl_q").placeholder = t[2], document.getElementById("fl_n").textContent = t[6], document.getElementById("fl_c").innerHTML = Object.keys(FLC).map(function (e) {
    return '<button class="fc' + (e == flc ? " on" : "") + "\" onclick=\"setFC('" + e + "')\">" + FLC[e][r] + "</button>";
  }).join("");
  var a = (document.getElementById("fl_q").value || "").toLowerCase();
  document.getElementById("fl_l").innerHTML = FL.filter(function (e) {
    return (flc == "all" || e[2] == flc) && (!a || (e[0] + " " + e[1]).toLowerCase().indexOf(a) > -1);
  }).map(function (e) {
    return '<div class="fb"><b>' + e[0] + '</b><div class="m">' + e[1] + " · " + e[6] + '</div><div class="m">' + t[4] + ": " + e[3] + '</div><div class="m">' + t[5] + ": " + e[4] + '</div><a class="dl" target="_blank" rel="noopener" href="' + e[5] + '">' + t[3] + "</a></div>";
  }).join("");
}
setLang = function (t) {
  return function (r) {
    t(r), renderFL();
  };
}(setLang), renderFL();
var ZKF = [["cash", "نقد ومدخرات: حساب جارٍ، ودائع، كاش"], ["gold", "قيمة الذهب الذي تملكه"], ["silver", "قيمة الفضة التي تملكها"], ["inv", "أسهم وصناديق واستثمارات"], ["recv", "أموال لك عند الناس"], ["debt", "ديون عليك مستحقة الآن (تُخصم)"]];
function zkN(e) {
  return e = parseFloat(String(e).replace(/[^0-9.]/g, "")), isFinite(e) && e > 0 ? e : 0;
}
function zkGet() {
  try {
    return JSON.parse(localStorage.getItem("jq_zk") || "{}");
  } catch (_unused) {
    return {};
  }
}
function zkPut(e) {
  try {
    localStorage.setItem("jq_zk", JSON.stringify(e));
  } catch (_unused2) {}
}
function zkFmt(e) {
  try {
    return new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 2
    }).format(e);
  } catch (_unused3) {
    return String(Math.round(e * 100) / 100);
  }
}
function initZ() {
  var e = document.getElementById("zkf");
  if (e && !e.dataset.built) {
    e.dataset.built = "1";
    for (var t = zkGet(), i = "", n = 0; n < ZKF.length; n++) i += '<label style="display:block;margin:8px 0"><span style="display:block;font-size:16px;margin-bottom:4px">' + ZKF[n][1] + '</span><input id="zk_' + ZKF[n][0] + '" type="number" min="0" step="any" inputmode="decimal" value="' + (t[ZKF[n][0]] || "") + '" style="width:100%;font-size:19px;padding:10px 12px" placeholder="0"></label>';
    i += '<label style="display:block;margin:8px 0"><span style="display:block;font-size:16px;margin-bottom:4px">سعر جرام الذهب اليوم (بعملتك)</span><input id="zk_pg" type="number" min="0" step="any" inputmode="decimal" value="' + (t.pg || "") + '" style="width:100%;font-size:19px;padding:10px 12px" placeholder="مثال: 3000"></label>', i += '<label style="display:block;margin:8px 0"><span style="display:block;font-size:16px;margin-bottom:4px">سعر جرام الفضة اليوم (اختياري، لنصاب الفضة)</span><input id="zk_ps" type="number" min="0" step="any" inputmode="decimal" value="' + (t.ps || "") + '" style="width:100%;font-size:19px;padding:10px 12px" placeholder="مثال: 40"></label>', i += '<div style="margin:10px 0"><span style="display:block;font-size:16px;margin-bottom:6px">النصاب المعتمد</span><select id="zk_metal" style="font-size:18px;padding:8px 12px"><option value="gold">الذهب (85 جراماً)</option><option value="silver">الفضة (595 جراماً)</option></select></div><div class="src" style="font-size:15px;line-height:1.8;margin-top:6px">النصاب بيتحسب بسعر الجرام يوم ما يحول الحول. ونصاب الفضة (٥٩٥ جرام) أقل من نصاب الذهب (٨٥ جرام)، فلو مالك نقدي، الأحوط للفقراء إنك تحسب على أساس الفضة، لأنها بتدخّل فلوس أكتر في الزكاة.</div>', i += '<div style="margin-top:12px"><button class="b" onclick="zkCalc()">احسب الزكاة</button> <button class="b" style="background:#8a99a3" onclick="zkClear()">مسح</button></div>', i += '<div style="margin:14px 0;padding:10px 12px;border:1px solid #bcd7e6;border-radius:12px;background:#fbfeff"><span style="display:block;font-size:16px;font-weight:700;margin-bottom:6px">بداية الحول (هجري) — اختياري</span><div style="display:flex;gap:8px;align-items:center"><input id="zk_hd" type="number" min="1" max="30" inputmode="numeric" placeholder="يوم" value="' + (t.hawl && t.hawl.d || "") + '" style="width:28%;font-size:18px;padding:8px"><input id="zk_hm" type="number" min="1" max="12" inputmode="numeric" placeholder="شهر" value="' + (t.hawl && t.hawl.m || "") + '" style="width:28%;font-size:18px;padding:8px"><input id="zk_hy" type="number" min="1300" max="1600" inputmode="numeric" placeholder="سنة هجرية" value="' + (t.hawl && t.hawl.y || "") + '" style="width:40%;font-size:18px;padding:8px"></div><div class="src" style="font-size:14px;line-height:1.75;margin-top:6px">إذا حدّدت أول يوم ملكت فيه النصاب، تخبرك الحاسبة متى يتم الحول (سنة هجرية كاملة) وكم بقي من أيام. يُحفظ ذلك على جهازك فقط، دون أي إرسال.</div></div>', e.innerHTML = i, t.metal && (document.getElementById("zk_metal").value = t.metal), ["cash", "gold", "silver", "inv", "recv", "debt", "pg", "ps"].forEach(function (a) {
      var l = document.getElementById("zk_" + a);
      l && l.addEventListener("input", zkCalc);
    }), ["zk_hd", "zk_hm", "zk_hy"].forEach(function (a) {
      var l = document.getElementById(a);
      l && l.addEventListener("input", zkCalc);
    }), document.getElementById("zk_metal").addEventListener("change", zkCalc), zkCalc();
  }
}
function zkClear() {
  try {
    localStorage.removeItem("jq_zk");
  } catch (_unused4) {}
  var e = document.getElementById("zkf");
  e && (e.dataset.built = "", e.innerHTML = ""), initZ(), document.getElementById("zkr").innerHTML = "";
} /* ===== الحول (سنة هجرية) — حساب محلي بحت، مفيش أي إرسال ===== */
var ZKHM = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
function zkHijri(date) {
  try {
    var f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
        day: "numeric",
        month: "numeric",
        year: "numeric",
        timeZone: "UTC"
      }),
      o = {};
    f.formatToParts(date).forEach(function (p) {
      o[p.type] = parseInt(p.value, 10);
    });
    return o.day ? o : null;
  } catch (e) {
    return null;
  }
}
function zkGreg(date) {
  try {
    var f = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC"
    });
    return f.format(date);
  } catch (e) {
    return "";
  }
}
function zkHijriToGreg(d, m, y) {
  try {
    var est = new Date(Date.UTC(622, 6, 16) + Math.round(((y - 1) * 354.367 + (m - 1) * 29.5306 + (d - 1)) * 86400000));
    for (var k = -45; k <= 45; k++) {
      var t = new Date(est.getTime() + k * 86400000),
        p = zkHijri(t);
      if (p && p.day === d && p.month === m && p.year === y) return t;
    }
  } catch (e) {}
  return null;
}
function zkHawlState(start, today) {
  if (!start || !start.d || !start.m || !start.y) return {
    set: false
  };
  var sg = zkHijriToGreg(+start.d, +start.m, +start.y),
    eg = zkHijriToGreg(+start.d, +start.m, +start.y + 1);
  if (!sg || !eg) return {
    set: true,
    valid: false
  };
  var t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate()),
    days = Math.round((eg - t0) / 86400000),
    hp = zkHijri(eg) || {};
  return {
    set: true,
    valid: true,
    done: days <= 0,
    days: days,
    endHijri: {
      d: hp.day,
      m: hp.month,
      y: hp.year
    },
    endGregText: zkGreg(eg),
    startGregText: zkGreg(sg)
  };
}
function zkHawlTxt(st) {
  if (!st || !st.set) return "";
  if (!st.valid) return '<div style="font-size:16px;line-height:1.9;color:#b00020">تاريخ بداية الحول غير صحيح — راجع اليوم والشهر والسنة الهجرية.</div>';
  var hn = ZKHM[(st.endHijri.m || 1) - 1] || "",
    hd = (st.endHijri.d || "") + " " + hn + " " + (st.endHijri.y || "") + "هـ";
  return st.done ? '<div style="font-size:17px;line-height:1.9;color:#0e7490;font-weight:700">تم الحول — الزكاة واجبة الآن.</div><div style="font-size:15px;line-height:1.8">أول يوم وجبت فيه: <bdi>' + hd + '</bdi> — <bdi>' + st.endGregText + '</bdi></div>' : '<div style="font-size:17px;line-height:1.9;font-weight:700">الحول لم يتم بعد — باقي <bdi>' + st.days + '</bdi> يوم.</div><div style="font-size:15px;line-height:1.8">يتم الحول في: <bdi>' + hd + '</bdi> — <bdi>' + st.endGregText + '</bdi></div>';
}
function zkCalc() {
  var e = document.getElementById("zkr");
  if (e) {
    for (var t = {}, i = 0, n = 0; n < ZKF.length; n++) {
      var a = document.getElementById("zk_" + ZKF[n][0]),
        l = zkN(a ? a.value : 0);
      t[ZKF[n][0]] = l, ZKF[n][0] != "debt" ? i += l : i -= l;
    }
    var c = zkN((document.getElementById("zk_pg") || {}).value),
      m = zkN((document.getElementById("zk_ps") || {}).value),
      d = (document.getElementById("zk_metal") || {}).value || "gold";
    var hd = zkN((document.getElementById("zk_hd") || {}).value),
      hm = zkN((document.getElementById("zk_hm") || {}).value),
      hy = zkN((document.getElementById("zk_hy") || {}).value);
    t.hawl = hd && hm && hy ? {
      d: hd,
      m: hm,
      y: hy
    } : null, t.pg = c, t.ps = m, t.metal = d, zkPut(t);
    var hst = zkHawlState(t.hawl, new Date()),
      hnote = zkHawlTxt(hst),
      hawlBlocked = !!(hst.set && hst.valid && !hst.done);
    var o = d == "silver" ? m : c,
      u = d == "silver" ? 595 : 85,
      p = o * u,
      r = Math.max(0, i),
      g = 0,
      s = "";
    o > 0 ? r >= p ? (g = Math.round(r * .025 * 100) / 100, s = '<div style="font-size:16px;line-height:1.8;color:#0e7490;font-weight:700">بلغ مالك النصاب، والزكاة الواجبة ربع العشر.</div>') : s = '<div style="font-size:16px;line-height:1.8">لم يبلغ مالك النصاب، ولا زكاة فيه حتى يبلغه ويحول عليه الحول. ينقصك ' + zkFmt(Math.round((p - r) * 100) / 100) + ".</div>" : s = '<div style="font-size:16px;line-height:1.8">أدخل سعر جرام ' + (d == "silver" ? "الفضة" : "الذهب") + " اليوم لمعرفة النصاب.</div>", e.innerHTML = '<div style="background:#f3faf6;border:1px solid #bcd7e6;border-radius:14px;padding:12px;text-align:right"><div style="font-size:17px;line-height:1.9">مجموع المال الزكوي: <bdi><b>' + zkFmt(r) + '</b></bdi></div><div style="font-size:17px;line-height:1.9">النصاب على أساس ' + (d == "silver" ? "الفضة" : "الذهب") + ': <bdi><b>' + (o > 0 ? zkFmt(Math.round(p * 100) / 100) : "—") + "</b></bdi> (" + u + " جراماً × <bdi>" + zkFmt(o) + '</bdi>)</div><div style="font-size:20px;line-height:2;color:#0e7490">الزكاة الواجبة: <bdi><b>' + (o > 0 && !hawlBlocked ? zkFmt(g) : "—") + "</b></bdi></div>" + (hawlBlocked ? '<div style="font-size:15px;line-height:1.8;color:#7a5a00">المبلغ أعلاه محسوب، لكن الزكاة لا تجب إلا بعد تمام الحول.</div>' : "") + hnote + s + "</div>";
  }
}
try {
  initZ();
} catch (_unused5) {}
var DUD = [["الهم والحزن والكرب", [{
    t: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    ch: "دعاء الهم والحزن",
    s: "البخاري 7/158"
  }, {
    t: "لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ السَّمَوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ",
    ch: "دعاء الكرب",
    s: "البخاري 7/154ومسلم 4/ 2092"
  }, {
    t: "لاَ إِلَهَ إِلاَّ أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظّالِمِينَ",
    ch: "دعاء الكرب",
    s: "الترمذي 5/529 والحاكم"
  }, {
    t: "اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لاَ إِلَهَ إِلاَّ أَنْتَ",
    ch: "دعاء الكرب",
    s: ""
  }, {
    t: "اللَّهُ اللَّهُ رَبِّي لاَ أُشْرِكُ بِهِ شَيْئاً",
    ch: "دعاء الكرب",
    s: "أخرجه أبو داود 2/87"
  }, {
    t: "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَداً مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ القُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلاَءَ حُزْنِي، وَذَهَابَ هَمِّي",
    ch: "دعاء الهم والحزن",
    s: ""
  }, {
    t: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرَاً مِنْهَا",
    ch: "دعاء من أصيب بمصيبة",
    s: "مسلم 2/632"
  }]], ["الرزق وقضاء الدين", [{
    t: "اللَّهُمَّ اكْفِنِي بِحَلاَلِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكِ عَمَّنْ سِوَاكَ",
    ch: "دعاء قضاء الدين",
    s: ""
  }]], ["السفر", [{
    t: "بِسْمِ اللَّهِ، وَالْحَمْدُ للَّهِ ﴿سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ﴾، ((الْحَمْدُ لِلَّهِ، الْحَمْدُ لِلَّهِ، الْحَمْدُ لِلَّهِ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَكَ اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي؛ فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",
    ch: "دعاء الركوب",
    s: ""
  }, {
    t: "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، ﴿سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ * وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ﴾ ((اللَّهُمَّ إِنّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا البِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَليفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ))، وإذا رَجَعَ قَالَهُنَّ وَزَادَ فِيهِنَّ: ((آيِبُونَ، تائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ",
    ch: "دعاء السفر",
    s: "رواه مسلم2/ 978"
  }, {
    t: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    ch: "الدعاء إذا نزل مترلا في سفر أو غيره",
    s: ""
  }, {
    t: "اللَّهُمَّ رَبَّ السَّمَوَاتِ السَّبْعِ وَمَا أَظْلَلْنَ، وَرَبَّ الأَرَضِينَ السَّبْعِ وَمَا أَقْلَلْنَ، وَرَبَّ الشَّياطِينِ وَمَا أَضْلَلْنَ، وَرَبَّ الرِّيَاحِ وَمَا ذَرَيْنَ، أَسْأَلُكَ خَيْرَ هَذِهِ الْقَرْيَةِ، وَخَيْرَ أَهْلِهَا، وَخَيْرَ مَا فِيهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا، وَشَرِّ أَهْلِهَا، وَشَرِّ مَا فِيهَا",
    ch: "دعاء دخول القرية أو البلدة",
    s: "الحاكم"
  }, {
    t: "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لاِ يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    ch: "دعاء دخول السوق",
    s: "الترمذي 5/491 والحاكم 1/538"
  }, {
    t: "يُكَبِّرُ عَلَى كُلِّ شَرَفٍ ثَلاَثَ تَكْبِيرَاتٍ ثُمَّ يَقُولُ: لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنا حَامِدُونَ، صَدَقَ اللَّهُ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزابَ وَحْدَهُ",
    ch: "ذكر الرجوع من السفر",
    s: "البخاري 7/163 ومسلم 2/ 980"
  }]], ["الامتحانات والمذاكرة والأمر الصعب", [{
    t: "اللَّهُمَّ لاَ سَهْلَ إِلاَّ مَا جَعَلْتَهُ سَهْلاً، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلاً",
    ch: "دعاء من استصعب عليه أمر",
    s: "رواه ابن حبان في صحيحه برقم 2427 (موارد) وابن السني برقم 351"
  }]]],
  DUX = {};
function duEsc(t) {
  return String(t).replace(/[&<>"]/g, function (n) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    }[n];
  });
}
function duSrc(t) {
  return mbAr("حصن المسلم، باب «" + t.ch + "»" + (t.s ? " - " + t.s : ""));
}
function duCopy(t) {
  var n = DUX[t],
    e = n.t + "\n\n" + duSrc(n) + "\n\u062C\u064E\u0646\u064E\u0651\u0629\u064F \u0627\u0644\u0642\u064F\u0631\u0621\u064E\u0627\u0646\u0650",
    i = function i() {
      var a = document.getElementById("du_m_" + t);
      a && (a.textContent = "تم النسخ", setTimeout(function () {
        a.textContent = "";
      }, 2e3));
    };
  navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(e).then(i, function () {
    duCopy2(e, i);
  }) : duCopy2(e, i);
}
function duCopy2(t, n) {
  try {
    var e = document.createElement("textarea");
    e.value = t, e.style.position = "fixed", e.style.opacity = "0", document.body.appendChild(e), e.select(), document.execCommand("copy"), document.body.removeChild(e), n();
  } catch (_unused6) {}
}
function duImg(t) {
  var n = DUX[t];
  n.t.length > 420 || cgCustom(n.t, duSrc(n).length > 90 ? "حصن المسلم - " + n.ch : duSrc(n));
}
function duInit() {
  var t = document.getElementById("du_b");
  if (!(!t || t.getAttribute("data-ok"))) {
    t.setAttribute("data-ok", "1");
    var n = "",
      e = 0;
    DUD.forEach(function (i, a) {
      n += '<h3 style="font-size:23px;margin:18px 0 8px">' + duEsc(i[0]) + "</h3>", i[1].forEach(function (o) {
        DUX[e] = o;
        var c = o.t.length <= 420;
        n += '<div class="du_i" style="border:1px solid #9cc7dc;border-radius:12px;padding:12px;margin:10px 0"><div style="font-size:23px;line-height:2.1">' + duEsc(o.t) + '</div><div class="src" style="font-size:16px;line-height:1.8;margin-top:6px">' + duEsc(duSrc(o)) + '</div><div class="bk" style="margin-top:8px"><button type="button" onclick="duCopy(' + e + ')">نسخ</button>' + (c ? '<button type="button" onclick="duImg(' + e + ')">حفظ كصورة</button>' : "") + '</div><div id="du_m_' + e + '" class="src" style="font-size:16px;color:#0e7490;min-height:1.4em"></div></div>', e++;
      }), a == 3 && (n += '<div class="du_i" style="border:1px solid #9cc7dc;border-radius:12px;padding:12px;margin:10px 0"><div id="du_q" style="font-size:23px;line-height:2.1">جارٍ تحميل الآية…</div><div id="du_qs" class="src" style="font-size:16px;line-height:1.8;margin-top:6px"></div><div class="bk" style="margin-top:8px"><button type="button" onclick="duQC()">نسخ</button><button type="button" onclick="duQI()">حفظ كصورة</button></div></div>');
    }), n += '<p class="src" style="font-size:16px;line-height:1.9">ملاحظة: «حصن المسلم» لا يفرد بابًا للرزق ولا للامتحانات، فاخترنا منه أقرب الأبواب (قضاء الدين، ومن استصعب عليه أمر)، وأضفنا آية «وقل رب زدني علمًا» من القرآن بنصها كما في المصحف.</p>', t.innerHTML = n, duQ();
  }
}
var DQ = null;
function duQ() {
  fetch("https://api.alquran.cloud/v1/ayah/20:114/quran-uthmani").then(function (t) {
    if (!t.ok) throw 0;
    return t.json();
  }).then(function (t) {
    var n = String(t.data.text).trim();
    DQ = {
      t: n,
      ch: "",
      s: ""
    }, document.getElementById("du_q").textContent = "﴿ " + n + " ﴾", document.getElementById("du_qs").textContent = "سورة طه - آية ١١٤ (للمذاكرة وطلب العلم)";
  }).catch(function () {
    var t = document.getElementById("du_q");
    t && (t.textContent = "تعذّر تحميل الآية الآن. تأكد من الاتصال.");
  });
}
function duQC() {
  if (DQ) {
    var t = DQ.t + "\n\n\u0633\u0648\u0631\u0629 \u0637\u0647 - \u0622\u064A\u0629 \u0661\u0661\u0664\n\u062C\u064E\u0646\u064E\u0651\u0629\u064F \u0627\u0644\u0642\u064F\u0631\u0621\u064E\u0627\u0646\u0650";
    navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : duCopy2(t, function () {});
  }
}
function duQI() {
  DQ && cgCustom("﴿ " + DQ.t + " ﴾", "سورة طه - آية ١١٤");
}
(function () {
  try {
    var t = {
      ar: "أدعية مبوّبة",
      en: "Duas by Situation",
      fr: "Invocations par situation",
      ur: "حالات کے مطابق دعائیں",
      id: "Doa per Situasi",
      tr: "Duruma Göre Dualar",
      es: "Súplicas por situación",
      hi: "हालात के दुआएँ",
      bn: "পরিস্থিতি অনুযায়ী দোয়া",
      pt: "Súplicas por situação",
      ru: "Мольбы по ситуации",
      ja: "状況別ドゥア",
      zh: "分类祈祷词",
      de: "Bittgebete nach Anlass",
      sw: "Dua kwa Hali",
      fa: "دعاها بر اساس حال"
    };
    if (Object.keys(t).forEach(function (a) {
      I[a] || (I[a] = {}), I[a].nav_duaa = t[a];
    }), !tabs.some(function (a) {
      return a[0] === "duaa";
    })) {
      for (var n = -1, e = 0; e < tabs.length; e++) tabs[e][0] === "adhkar" && (n = e);
      n < 0 && (n = tabs.length - 1), tabs.splice(n + 1, 0, ["duaa", "♥", "أدعية مبوّبة"]);
    }
    for (var i = 0; i < GRP.length; i++) if (GRP[i][1].indexOf("adhkar") >= 0) {
      GRP[i][1].indexOf("duaa") < 0 && GRP[i][1].splice(GRP[i][1].indexOf("adhkar") + 1, 0, "duaa");
      break;
    }
    buildNav();
  } catch (_unused7) {}
})();
var QZ = {
    seerah: {
      t: "السيرة النبوية",
      q: [["في أي غار نزل الوحي على النبي صلى الله عليه وسلم؟", ["غار حراء", "غار ثور", "غار الكهف"], 0], ["كم كان عمر النبي صلى الله عليه وسلم عند نزول الوحي؟", ["ثلاثون سنة", "أربعون سنة", "خمسون سنة"], 1], ["من أول من أسلم من الرجال؟", ["أبو بكر الصديق", "عمر بن الخطاب", "علي بن أبي طالب"], 0], ["إلى أي بلد كانت الهجرة الأولى للمسلمين؟", ["الحبشة", "الشام", "اليمن"], 0], ["في أي سنة هجرية وقعت غزوة بدر؟", ["السنة الأولى", "السنة الثانية", "السنة الثالثة"], 1], ["من أول من رفع الأذان في الإسلام؟", ["بلال بن رباح", "زيد بن ثابت", "عبد الله بن مسعود"], 0]]
    },
    prophets: {
      t: "قصص الأنبياء",
      q: [["من أبو الأنبياء؟", ["إبراهيم عليه السلام", "نوح عليه السلام", "آدم عليه السلام"], 0], ["من النبي الذي ابتُلي بالمرض وصبر؟", ["أيوب عليه السلام", "يونس عليه السلام", "زكريا عليه السلام"], 0], ["من النبي الذي كلّمه الله؟", ["موسى عليه السلام", "عيسى عليه السلام", "هارون عليه السلام"], 0], ["من النبي الذي أُوتي الزبور؟", ["داود عليه السلام", "سليمان عليه السلام", "يوسف عليه السلام"], 0], ["من النبي الذي بنى السفينة؟", ["نوح عليه السلام", "هود عليه السلام", "صالح عليه السلام"], 0], ["من خاتم الأنبياء والمرسلين؟", ["محمد صلى الله عليه وسلم", "عيسى عليه السلام", "موسى عليه السلام"], 0]]
    },
    tajweed: {
      t: "أحكام التلاوة",
      q: [["كم عدد حروف الإظهار الحلقي؟", ["ستة", "أربعة", "خمسة"], 0], ["ما حكم النون الساكنة إذا جاء بعدها حرف الباء؟", ["الإقلاب", "الإدغام", "الإظهار"], 0], ["المد الطبيعي مقداره:", ["حركتان", "أربع حركات", "ست حركات"], 0], ["كم عدد مخارج الحروف العامة؟", ["خمسة", "ستة", "سبعة"], 0], ["ما حكم الميم الساكنة إذا جاء بعدها باء؟", ["الإخفاء الشفوي", "الإدغام الشفوي", "الإظهار الشفوي"], 0], ["كم عدد حروف القلقلة؟", ["خمسة", "ثلاثة", "سبعة"], 0]]
    }
  },
  QS = {
    k: "",
    i: 0,
    ok: 0,
    done: !1
  };
function qzAr(n) {
  return String(n).replace(/[0-9]/g, function (e) {
    return "٠١٢٣٤٥٦٧٨٩"[+e];
  });
}
function qzTop() {
  var n = document.getElementById("qz_top");
  n && (n.innerHTML = Object.keys(QZ).map(function (e) {
    return "<button class=\"b\" onclick=\"qzStart('" + e + "')\" style=\"" + (QS.k === e ? "background:#0c7f8a" : "") + '">' + QZ[e].t + "</button>";
  }).join(""));
}
function qzStart(n) {
  QS = {
    k: n,
    i: 0,
    ok: 0,
    done: !1
  }, qzTop(), qzRender();
}
function qzRender() {
  var n = document.getElementById("qz_body");
  if (n) {
    if (!QS.k) {
      n.innerHTML = '<div class="src" style="text-align:right">اختر موضوعاً من الأعلى للبدء.</div>';
      return;
    }
    var e = QZ[QS.k];
    if (QS.done) {
      var a = e.q.length,
        l = Math.round(QS.ok / a * 100);
      n.innerHTML = '<div class="src" style="text-align:center;font-size:16px;margin-top:10px">نتيجتك</div><div class="ayah" style="font-size:30px;text-align:center;margin:4px 0">' + qzAr(QS.ok + " من " + a) + '</div><div class="ayah" style="font-size:30px;text-align:center;margin:0 0 10px">' + qzAr(l) + "\u066A</div><div style=\"text-align:center\"><button class=\"b\" onclick=\"qzSave()\">\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0628\u0637\u0627\u0642\u0629</button><button class=\"b\" onclick=\"qzShare()\">\u0634\u0627\u0631\u0643 \u0646\u062A\u064A\u062C\u062A\u0643</button><button class=\"b\" onclick=\"qzStart('" + QS.k + "')\">\u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629</button><button class=\"b\" onclick=\"qzStart('')\">\u0645\u0648\u0636\u0648\u0639 \u0622\u062E\u0631</button></div><div id=\"qzc_wrap\" style=\"text-align:center\"><canvas id=\"qzc\" style=\"width:100%;max-width:360px;border-radius:12px;margin-top:10px\"></canvas></div><div id=\"qzmsg\" class=\"src\" style=\"text-align:center;font-size:14px\"></div>", qzDraw(e.t, QS.ok, a, l);
      return;
    }
    var r = e.q[QS.i];
    n.innerHTML = '<div class="src" style="text-align:right;font-size:15px">سؤال ' + (QS.i + 1) + " من " + e.q.length + '</div><div class="ayah" style="font-size:24px;text-align:right;margin:8px 0">' + r[0] + '</div><div id="qz_opts" style="display:flex;flex-direction:column;gap:8px">' + r[1].map(function (o, i) {
      return '<button class="b" data-oi="' + i + '" onclick="qzAns(' + i + ')" style="text-align:right">' + o + "</button>";
    }).join("") + '</div><div id="qz_fb" class="src" style="font-size:16px;text-align:right;margin-top:8px"></div>';
  }
}
function qzAns(n) {
  var e = QZ[QS.k],
    a = e.q[QS.i],
    l = a[2];
  if (!document.getElementById("qz_fb").dataset.ans) {
    document.getElementById("qz_fb").dataset.ans = "1";
    var r = document.querySelectorAll("#qz_opts .b");
    r.forEach(function (t, d) {
      t.disabled = !0, d === l ? t.style.background = "#0c7f8a" : d === n && (t.style.background = "#b3261e");
    });
    var o = n === l;
    o && QS.ok++, document.getElementById("qz_fb").textContent = o ? "إجابة صحيحة." : "الإجابة الصحيحة: " + a[1][l];
    var i = document.createElement("button");
    i.className = "b", i.textContent = QS.i + 1 < e.q.length ? "السؤال التالي" : "اعرض نتيجتي", i.onclick = function () {
      QS.i++, QS.i >= e.q.length && (QS.done = !0), qzRender();
    }, document.getElementById("qz_fb").appendChild(document.createElement("br")), document.getElementById("qz_fb").appendChild(i);
  }
}
function qzDraw(n, e, a, l) {
  var r = document.getElementById("qzc");
  if (r) {
    var o = 1080,
      i = 1080;
    r.width = o, r.height = i;
    var t = r.getContext("2d"),
      d = t.createLinearGradient(0, 0, o, i);
    d.addColorStop(0, "#0f4c46"), d.addColorStop(.55, "#116b5d"), d.addColorStop(1, "#0d3550"), t.fillStyle = d, t.fillRect(0, 0, o, i), t.strokeStyle = "#d9c07a", t.lineWidth = 6, t.strokeRect(40, 40, o - 80, i - 80), t.direction = "rtl", t.textAlign = "center", t.textBaseline = "middle", t.fillStyle = "#f0d98a", t.font = "700 46px " + vimgFonts(), t.fillText("نتيجتي في اختبار", o / 2, 300), t.fillStyle = "#ffffff", t.font = "700 66px " + vimgFonts(), t.fillText(n, o / 2, 410), t.fillStyle = "#ffffff", t.font = "700 150px " + vimgFonts(), t.fillText(qzAr(l) + "٪", o / 2, 620), t.fillStyle = "#eaf6f3", t.font = "700 44px " + vimgFonts(), t.fillText(qzAr(e + " من " + a) + " إجابة صحيحة", o / 2, 740), t.font = "700 34px " + vimgFonts(), t.fillStyle = "#f0d98a", t.fillText("جَنَّةُ القُرءَانِ", o / 2, i - 120), t.font = "26px " + vimgFonts(), t.fillStyle = "#cfe7e1", t.fillText("samisaleh875-ai.github.io", o / 2, i - 66);
  }
}
function sBox() {
  var n = document.getElementById("sboxc");
  if (n) {
    var e = [];
    for (var a in KE) (KE[a] || []).forEach(function (p) {
      e.push([p, a]);
    });
    var l = Object.keys(HTI),
      r = Math.floor(Date.now() / 864e5),
      o = e.length + l.length,
      i = r % o;
    if (i < e.length) {
      var t = e[i][0],
        d = e[i][1],
        f = t.split(":"),
        c = +f[0],
        s = +f[1],
        g = KEN[c] || "سورة " + c;
      n.innerHTML = '<div style="border:1px solid #cfe3ec;border-radius:12px;padding:10px;background:#fff"><div style="font-size:17px;line-height:1.9">آية اليوم: <b>' + g + " " + keAr(s) + "</b> — موضوعها «" + d + '».</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"><button class="b" onclick="openTaf(' + c + "," + s + ')">اقرأ الآية وتفسيرها</button><button class="b" onclick="shareAyahOfDay(' + c + "," + s + ")\">\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0622\u064A\u0629 \u0643\u0635\u0648\u0631\u0629</button><button class=\"b\" onclick=\"keGoHt('" + d + "')\">\u0623\u062D\u0627\u062F\u064A\u062B \u0627\u0644\u0645\u0648\u0636\u0648\u0639</button></div></div>";
    } else {
      var u = l[i - e.length];
      n.innerHTML = '<div style="border:1px solid #cfe3ec;border-radius:12px;padding:10px;background:#fff"><div style="font-size:17px;line-height:1.9">حديث اليوم في موضوع: <b>' + u + "</b>.</div><div style=\"display:flex;flex-wrap:wrap;gap:6px;margin-top:6px\"><button class=\"b\" onclick=\"keGoHt('" + u + "')\">\u0627\u0642\u0631\u0623 \u0627\u0644\u062D\u062F\u064A\u062B</button></div></div>";
    }
  }
}
function qzSave() {
  var n = document.getElementById("qzc");
  if (!n) return;
  var e = document.getElementById("qzmsg");
  function a(l) {
    if (!l) {
      e.textContent = "تعذر إنشاء الصورة";
      return;
    }
    e.textContent = dlBlob(l, "jannat-quiz-" + Date.now() + ".png") ? "تم تنزيل البطاقة في مجلد التنزيلات." : "تعذر التنزيل";
  }
  n.toBlob ? n.toBlob(a, "image/png") : a(null);
}
function qzShare() {
  var n = document.getElementById("qzc");
  if (!n) return;
  var e = document.getElementById("qzmsg");
  function a(l) {
    if (!l) {
      e.textContent = "تعذر إنشاء الصورة";
      return;
    }
    var r = new File([l], "quiz.png", {
      type: "image/png"
    });
    if (navigator.canShare && navigator.canShare({
      files: [r]
    })) navigator.share({
      files: [r],
      text: "نتيجتي في اختبار جَنَّةُ القُرءَانِ"
    }).catch(function () {});else {
      var o = URL.createObjectURL(l),
        i = document.createElement("a");
      i.href = o, i.download = "quiz-result.png", document.body.appendChild(i), i.click(), i.remove(), setTimeout(function () {
        URL.revokeObjectURL(o);
      }, 4e3), e.textContent = "تم تحميل الصورة في التنزيلات.";
    }
  }
  n.toBlob ? n.toBlob(a, "image/jpeg", .92) : a(null);
}
(typeof inited === "undefined" ? "undefined" : _typeof(inited)) < "u" && document.getElementById("qz_top") && qzTop();
var INS = {
    ar: {
      t: "ثبّت التطبيق",
      m: "📲 ثبّت التطبيق",
      d: "ثبّته على شاشة هاتفك ليفتح مثل أي تطبيق، سريعاً وحتى بدون إنترنت.",
      b: "ثبّت الآن",
      a: "أندرويد (كروم): اضغط ⋮ ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».",
      i: "آيفون (سفاري): اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية»."
    },
    en: {
      t: "Install the app",
      m: "📲 Install the app",
      d: "Add it to your phone screen so it opens like an app, fast and even offline.",
      b: "Install now",
      a: 'Android (Chrome): tap ⋮ then "Install app" or "Add to Home screen".',
      i: 'iPhone (Safari): tap the Share button ⬆️ then "Add to Home Screen".'
    },
    fr: {
      t: "Installer l'application",
      m: "📲 Installer l'application",
      d: "Ajoutez-la à l'écran d'accueil pour l'ouvrir comme une application, rapide et même hors ligne.",
      b: "Installer",
      a: "Android (Chrome) : touchez ⋮ puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».",
      i: "iPhone (Safari) : touchez Partager ⬆️ puis « Sur l'écran d'accueil »."
    },
    ur: {
      t: "ایپ انسٹال کریں",
      m: "📲 ایپ انسٹال کریں",
      d: "اسے اپنے فون کی اسکرین پر شامل کریں تاکہ یہ ایپ کی طرح کھلے، تیز اور آف لائن بھی۔",
      b: "ابھی انسٹال کریں",
      a: "اینڈرائیڈ (کروم): ⋮ دبائیں پھر «ایپ انسٹال کریں» یا «ہوم اسکرین پر شامل کریں»۔",
      i: "آئی فون (سفاری): شیئر بٹن ⬆️ دبائیں پھر «ہوم اسکرین میں شامل کریں»۔"
    },
    id: {
      t: "Pasang aplikasi",
      m: "📲 Pasang aplikasi",
      d: "Tambahkan ke layar ponsel agar terbuka seperti aplikasi, cepat dan bisa offline.",
      b: "Pasang sekarang",
      a: 'Android (Chrome): ketuk ⋮ lalu "Instal aplikasi" atau "Tambahkan ke layar utama".',
      i: 'iPhone (Safari): ketuk tombol Bagikan ⬆️ lalu "Tambah ke Layar Utama".'
    },
    tr: {
      t: "Uygulamayı yükle",
      m: "📲 Uygulamayı yükle",
      d: "Telefon ekranına ekleyin; uygulama gibi açılır, hızlıdır ve çevrimdışı da çalışır.",
      b: "Şimdi yükle",
      a: 'Android (Chrome): ⋮ simgesine dokunun, ardından "Uygulamayı yükle" veya "Ana ekrana ekle".',
      i: 'iPhone (Safari): Paylaş ⬆️ düğmesine dokunun, ardından "Ana Ekrana Ekle".'
    }
  },
  DIP = null,
  BK = {
    ar: {
      m: "أضف للمفضلة",
      t: "أضف الموقع إلى المفضلة",
      d: "اضغط Ctrl+D (أو ⌘+D على ماك) لإضافة الصفحة إلى مفضلة المتصفح، ويمكنك العودة إليها في أي وقت."
    },
    en: {
      m: "Add to bookmarks",
      t: "Add this site to your bookmarks",
      d: "Press Ctrl+D (⌘+D on Mac) to save this page in your browser bookmarks and come back to it any time."
    },
    fr: {
      m: "Ajouter aux favoris",
      t: "Ajouter ce site à vos favoris",
      d: "Appuyez sur Ctrl+D (⌘+D sur Mac) pour enregistrer cette page dans les favoris de votre navigateur."
    },
    ur: {
      m: "بُک مارک میں شامل کریں",
      t: "سائٹ کو بُک مارک میں شامل کریں",
      d: "صفحہ بُک مارک کرنے کے لیے Ctrl+D دبائیں (میک پر ⌘+D)۔"
    },
    id: {
      m: "Tambah ke markah",
      t: "Tambahkan situs ini ke markah",
      d: "Tekan Ctrl+D (⌘+D di Mac) untuk menyimpan halaman ini di markah peramban."
    },
    tr: {
      m: "Yer imlerine ekle",
      t: "Bu siteyi yer imlerine ekleyin",
      d: "Sayfayı tarayıcı yer imlerine eklemek için Ctrl+D (Mac’te ⌘+D) tuşlarına basın."
    },
    es: {
      m: "Añadir a marcadores",
      t: "Añade este sitio a tus marcadores",
      d: "Pulsa Ctrl+D (⌘+D en Mac) para guardar esta página en los marcadores del navegador."
    },
    hi: {
      m: "बुकमार्क में जोड़ें",
      t: "इस साइट को बुकमार्क में जोड़ें",
      d: "पेज को ब्राउज़र बुकमार्क में सहेजने के लिए Ctrl+D (मैक पर ⌘+D) दबाएँ।"
    },
    bn: {
      m: "বুকমার্কে যোগ করুন",
      t: "এই সাইটটি বুকমার্কে যোগ করুন",
      d: "পেজটি ব্রাউজারের বুকমার্কে রাখতে Ctrl+D চাপুন (ম্যাকে ⌘+D)।"
    },
    pt: {
      m: "Adicionar aos favoritos",
      t: "Adicione este site aos favoritos",
      d: "Pressione Ctrl+D (⌘+D no Mac) para salvar esta página nos favoritos do navegador."
    },
    ru: {
      m: "Добавить в закладки",
      t: "Добавьте сайт в закладки",
      d: "Нажмите Ctrl+D (⌘+D на Mac), чтобы сохранить страницу в закладках браузера."
    },
    ja: {
      m: "ブックマークに追加",
      t: "このサイトをブックマークに追加",
      d: "Ctrl+D（Mac は ⌘+D）でこのページをブラウザのブックマークに保存できます。"
    },
    zh: {
      m: "添加到书签",
      t: "将此网站添加到书签",
      d: "按 Ctrl+D（Mac 为 ⌘+D）即可把本页保存到浏览器书签。"
    },
    de: {
      m: "Zu Lesezeichen",
      t: "Diese Seite zu den Lesezeichen hinzufügen",
      d: "Mit Ctrl+D (auf dem Mac ⌘+D) speichern Sie diese Seite in den Lesezeichen des Browsers."
    },
    sw: {
      m: "Ongeza kwenye vialamisho",
      t: "Ongeza tovuti hii kwenye vialamisho",
      d: "Bonyeza Ctrl+D (⌘+D kwenye Mac) ili kuhifadhi ukurasa huu kwenye vialamisho."
    },
    fa: {
      m: "افزودن به نشانک‌ها",
      t: "این سایت را به نشانک‌ها اضافه کنید",
      d: "برای ذخیره این صفحه در نشانک‌های مرورگر Ctrl+D (در مک ⌘+D) را بزنید."
    }
  },
  ISDESK = !/Android|iPhone|iPad|iPod|Mobile|Silk/i.test(navigator.userAgent),
  BKI = '<svg class="ic" style="width:26px;height:26px" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2h12a2 2 0 0 1 2 2v18l-8-5-8 5V4a2 2 0 0 1 2-2z"/></svg>';
function openBk(e) {
  var t = document.getElementById("bksheet"),
    a = t.classList.contains("on");
  if (e) {
    try {
      typeof hideSplash == "function" && hideSplash();
    } catch (_unused8) {}
    a || (t.classList.add("on"), ovPush("bksheet"));
  } else a && ovBack("bksheet");
}
function renderInst() {
  try {
    if (ISDESK) {
      var n = BK[LG] || BK.en,
        e = document.getElementById("phd");
      e && (e.title = n.m, e.setAttribute("aria-label", n.m), e.innerHTML = BKI + "<span>" + n.m + "</span>", e.onclick = function () {
        openBk(1);
      });
      var t = document.getElementById("i_m");
      t && (t.textContent = n.m, t.onclick = function () {
        menu(0), openBk(1);
      });
      var a = document.getElementById("bk_t");
      a && (a.textContent = n.t);
      var o = document.getElementById("bk_d");
      o && (o.textContent = n.d);
      return;
    }
    var i = INS[LG] || INS.en;
    document.getElementById("i_t").innerHTML = icE("📲") + " " + i.t, document.getElementById("i_d").textContent = i.d, document.getElementById("i_a").textContent = i.a, document.getElementById("i_i").textContent = i.i, document.getElementById("i_m").innerHTML = icE("📲") + " " + i.m.replace(/^📲 /, "");
    var n = document.getElementById("i_btn");
    n.textContent = i.b, n.style.display = DIP ? "" : "none";
  } catch (_unused9) {}
}
function openInst(e) {
  var t = document.getElementById("isheet"),
    a = t.classList.contains("on");
  if (e) {
    try {
      typeof hideSplash == "function" && hideSplash();
    } catch (_unused0) {}
    a || (t.classList.add("on"), ovPush("isheet"));
  } else a && ovBack("isheet");
}
function goInst() {
  menu(0), openInst(1);
}
function goInstOld() {
  show("home"), menu(0), setTimeout(function () {
    var e = document.getElementById("instc");
    e && e.scrollIntoView({
      behavior: "smooth"
    });
  }, 120);
}
addEventListener("beforeinstallprompt", function (e) {
  e.preventDefault(), DIP = e, renderInst();
}), addEventListener("appinstalled", function () {
  DIP = null, renderInst();
}), document.getElementById("i_btn").onclick = function () {
  DIP && (DIP.prompt(), DIP = null, renderInst());
}, setLang = function (e) {
  return function (t) {
    e(t), renderInst(), window.checkUpd && checkUpd();
  };
}(setLang), renderInst();
var SLN = {
    ar: {
      t: "🌐 صفحاتنا وقنواتنا",
      d: "تابع صاحب الموقع على منصاته:"
    },
    en: {
      t: "🌐 Our pages and channels",
      d: "Follow the site's owner on his platforms:"
    },
    fr: {
      t: "🌐 Nos pages et chaînes",
      d: "Suivez le propriétaire du site sur ses plateformes :"
    },
    ur: {
      t: "🌐 ہمارے صفحات اور چینلز",
      d: "سائٹ کے مالک کو اس کے پلیٹ فارمز پر فالو کریں:"
    },
    id: {
      t: "🌐 Halaman dan kanal kami",
      d: "Ikuti pemilik situs di platformnya:"
    },
    tr: {
      t: "🌐 Sayfalarımız ve kanallarımız",
      d: "Site sahibini platformlarında takip edin:"
    }
  },
  SLK = [["🌿", "قناة «جَنَّةُ القُرءَانِ»", "YouTube", "https://www.youtube.com/@samisaleh26780"], ["💡", "قناة «اعرف أكتر»", "YouTube", "https://www.youtube.com/@%D8%A7%D8%B9%D8%B1%D9%81_%D8%A3%D9%83%D8%AA%D8%B1_%D9%82%D9%86%D8%A7%D8%A9"], ["📘", "صفحة الفيسبوك", "Facebook", "https://www.facebook.com/share/18rUyPqYJm/"], ["✈️", "تليجرام", "Telegram", "https://t.me/samisaleh875"], ["🎵", "تيك توك", "TikTok", "https://www.tiktok.com/@samisaleh26780"], ["📸", "إنستجرام", "Instagram", "https://www.instagram.com/sami.saleh8217"]];
function renderSLN() {
  try {
    var e = SLN[LG] || SLN.en;
    document.getElementById("s_d").textContent = e.d, document.getElementById("s_t").innerHTML = e.t.replace(/^🌐 /, icE("🌐") + " "), document.getElementById("s_l").innerHTML = SLK.map(function (t) {
      return '<a class="slk" target="_blank" rel="noopener" href="' + t[3] + '"><span class="slkic">' + icE(t[0]) + "</span><span>" + t[1] + "<br><small>" + t[2] + "</small></span></a>";
    }).join("");
  } catch (_unused1) {}
}
function slinks(e) {
  var t = document.getElementById("ssheet"),
    a = t.classList.contains("on");
  e ? a || (t.classList.add("on"), ovPush("ssheet")) : a && ovBack("ssheet");
}
setLang = function (e) {
  return function (t) {
    e(t), renderSLN();
  };
}(setLang), renderSLN();
var APKD = null,
  APKCount = 0,
  ApkL = {
    ar: ["⬇️ تحميل التطبيق (APK)", "عدد تحميلات التطبيق: ", "طريقة التثبيت: بعد التحميل افتح الملف واضغط «تثبيت». إذا ظهرت رسالة الحماية اضغط «الإعدادات» وفعّل «السماح من هذا المصدر» مرة واحدة ثم أكمل التثبيت."],
    en: ["⬇️ Download app (APK)", "App downloads: ", "How to install: after the download, open the file and tap Install. If a protection prompt appears, tap Settings and allow «Install from this source» once, then finish."]
  };
function renderApk() {
  try {
    var e = LG == "ar" || LG == "ur" || LG == "fa",
      t = e ? ApkL.ar : ApkL.en,
      a = document.getElementById("i_apk"),
      o = document.getElementById("i_apkc");
    if (!a) return;
    if (a.textContent = t[0], APKD) {
      a.href = APKD[0], a.style.display = "";
      var i = APKCount > 0 ? e ? "⬇️ حُمّل التطبيق " + APKCount.toLocaleString("en-US") + " مرة" : "⬇️ App downloaded " + APKCount.toLocaleString("en-US") + " times" : e ? "حمّل التطبيق" : "Download the app";
      o.textContent = i, o.style.display = "";
      var n = document.getElementById("i_apkh");
      n && (n.textContent = t[2], n.style.display = "");
      var r = document.getElementById("i_mc");
      r && (r.textContent = i, r.style.display = "");
    }
  } catch (_unused10) {}
}
var APKV = null;
function checkUpd() {
  try {
    var e = navigator.userAgent.match(/JannatQuranApp\/(\d+)\.(\d+)/);
    if (!e || !APKV) return;
    var t = APKV.replace(/^v/, "").split("."),
      a = +e[1] * 100 + +e[2],
      o = (+t[0] || 0) * 100 + (+t[1] || 0);
    if (o > a) {
      var i = document.getElementById("updb"),
        n = document.getElementById("updt");
      if (!i) return;
      n.textContent = a < 105 ? LG == "ar" ? "⬆️ في نسخة جديدة من التطبيق — امسح النسخة القديمة الأول، وبعدين ثبّت الجديدة" : "⬆️ New app version — uninstall the old copy first, then install this one" : LG == "ar" ? "⬆️ إصدار جديد من التطبيق متاح، اضغط للتحديث" : "⬆️ New app version available, tap to update", i.href = APKD ? APKD[0] : "https://samisaleh875-ai.github.io/app/quran-qibla-1.3.33-notif.apk?v=1.3.33", i.style.display = "flex", document.documentElement.style.setProperty("--upd-h", i.offsetHeight + "px"), document.body.classList.add("upd-on");
    }
  } catch (_unused11) {}
}
try {
  APKD = ["https://samisaleh875-ai.github.io/app/quran-qibla-1.3.33-notif.apk?v=1.3.33"], renderApk(), APKV = "v1.3.31";
} catch (_unused12) {}
setLang = function (e) {
  return function (t) {
    e(t), renderApk();
  };
}(setLang), renderApk();
try {
  fetch("https://sami-stats.samisaleh875.workers.dev/n?site=jannat", {
    cache: "no-store",
    mode: "cors"
  }).then(function (e) {
    return e.ok ? e.json() : null;
  }).then(function (e) {
    var t = e && e.ok ? Number(e.dl) : 0;
    APKCount = isFinite(t) && t > 0 && Math.floor(t) === t ? t : 0, renderApk();
  }).catch(function () {});
} catch (_unused13) {}
var HF = null,
  HFC = {};
function hfGet() {
  try {
    var t = JSON.parse(localStorage.getItem("jq_hf") || "null");
    if (t && _typeof(t) == "object") return t;
  } catch (_unused14) {}
  return {
    m: "d",
    s: 78,
    done: {},
    bad: [],
    wq: [],
    w: null,
    days: {},
    last: ""
  };
}
function hfSet() {
  try {
    localStorage.setItem("jq_hf", JSON.stringify(HF));
  } catch (_unused15) {
    toast("تعذّر الحفظ: مساحة المتصفح ممتلئة");
  }
}
function hfStreak() {
  var t = 0,
    e = new Date();
  e.setHours(12, 0, 0, 0);
  var a = function a(n) {
    return n.getFullYear() + "-" + ("0" + (n.getMonth() + 1)).slice(-2) + "-" + ("0" + n.getDate()).slice(-2);
  };
  for (HF.days[a(e)] || e.setDate(e.getDate() - 1); HF.days[a(e)];) t++, e.setDate(e.getDate() - 1);
  return t;
}
function hfMsg(t) {
  var e = document.getElementById("hf_msg");
  e && (e.textContent = t || "");
}
function hfInit() {
  document.getElementById("hf_box") && (HF = hfGet(), hfMode(HF.m || "d", 1));
}
window.hfMode = function (t, e) {
  HF.m = t, hfSet(), [["d", "hf_md"], ["w", "hf_mw"]].forEach(function (a) {
    var n = document.getElementById(a[1]);
    n && (n.style.cssText = t == a[0] ? "background:#0e7490;color:#fff" : "");
  }), hfMsg(""), t == "d" ? hfDaily() : hfWeekly(), hfBadges();
};
function hfBadges() {
  var t = "",
    e = document.getElementById("hf_bd");
  if (e) {
    var a = '<svg viewBox="0 0 24 24" width="30" height="30" fill="#c8961a" stroke="#7a5a08" stroke-width="1" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.1 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>';
    HF.bad.forEach(function (i) {
      var o = ((typeof KMS === "undefined" ? "undefined" : _typeof(KMS)) < "u" && KMS.filter(function (d) {
        return d.number == i;
      })[0] || {}).name || "سورة " + mbAr(i);
      t += '<span style="display:inline-flex;align-items:center;gap:6px;border:1px solid #c8961a;border-radius:999px;padding:4px 12px 4px 8px;margin:4px;font-size:18px;background:#fff8e1;color:#4a3600">' + a + "<span>" + o + "</span></span>";
    }), HF.wq.forEach(function (i) {
      t += '<span style="display:inline-flex;align-items:center;gap:6px;border:1px solid #0e7490;border-radius:999px;padding:4px 12px 4px 8px;margin:4px;font-size:18px;background:#e6f4ee;color:#0b3d2f">' + a + "<span>ربع الحزب " + mbAr(i) + "</span></span>";
    });
    var n = hfStreak();
    t = (n ? '<div style="font-size:19px;margin-bottom:6px">أيام متتالية: <b>' + mbAr(n) + "</b></div>" : "") + (t || '<div class="src" style="font-size:17px">لم تحصل على شارة بعد. أتمم سورة أو ربع حزب لتحصل على أول شارة.</div>'), e.innerHTML = t;
  }
}
function hfSur(_x) {
  return _hfSur.apply(this, arguments);
}
function _hfSur() {
  _hfSur = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(t) {
    var e, a;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          if (!HFC["s" + t]) {
            _context2.n = 1;
            break;
          }
          return _context2.a(2, HFC["s" + t]);
        case 1:
          _context2.n = 2;
          return j(API + "surah/" + t + "/quran-uthmani");
        case 2:
          e = _context2.v.data;
          a = e.ayahs.map(function (n) {
            var i = clean(n.text);
            return n.numberInSurah == 1 && t != 1 && t != 9 && (i = stripBas(i)), {
              n: n.numberInSurah,
              t: i
            };
          });
          return _context2.a(2, (HFC["s" + t] = {
            name: e.name,
            ay: a
          }, HFC["s" + t]));
      }
    }, _callee2);
  }));
  return _hfSur.apply(this, arguments);
}
function hfDaily() {
  return _hfDaily.apply(this, arguments);
}
function _hfDaily() {
  _hfDaily = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var t, e, a, n, i, o, d, c, r, l, _t2, _t3, _t4, _t5;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          t = document.getElementById("hf_p");
          _context3.p = 1;
          _t2 = (typeof KMS === "undefined" ? "undefined" : _typeof(KMS)) > "u" || !KMS.length;
          if (!_t2) {
            _context3.n = 4;
            break;
          }
          _t3 = S.length;
          if (_t3) {
            _context3.n = 3;
            break;
          }
          _context3.n = 2;
          return j(API + "surah");
        case 2:
          S = _context3.v.data;
        case 3:
          KMS = S.filter(function (s) {
            return s.number >= 78;
          });
        case 4:
          _context3.n = 6;
          break;
        case 5:
          _context3.p = 5;
          _t4 = _context3.v;
        case 6:
          e = ((typeof KMS === "undefined" ? "undefined" : _typeof(KMS)) < "u" ? KMS : []).map(function (s) {
            return '<option value="' + s.number + '"' + (s.number == HF.s ? " selected" : "") + ">" + s.name + "</option>";
          }).join("");
          t.innerHTML = '<label style="font-size:19px">السورة <select id="hf_s" style="font-size:19px;max-width:100%" onchange="hfPick(+this.value)">' + e + '</select></label><div id="hf_d" style="margin-top:10px">جارٍ التحميل…</div>';
          _context3.p = 7;
          _context3.n = 8;
          return hfSur(HF.s);
        case 8:
          a = _context3.v;
          n = HF.done[HF.s] || [];
          i = null;
          o = 0;
        case 9:
          if (!(o < a.ay.length)) {
            _context3.n = 11;
            break;
          }
          if (!(n.indexOf(a.ay[o].n) < 0)) {
            _context3.n = 10;
            break;
          }
          i = a.ay[o];
          return _context3.a(3, 11);
        case 10:
          o++;
          _context3.n = 9;
          break;
        case 11:
          d = Math.round(n.length * 100 / a.ay.length), c = '<div style="height:16px;background:#dbe7ec;border-radius:8px;overflow:hidden;margin:8px 0"><div style="height:100%;width:' + d + '%;background:#0e7490"></div></div><div style="font-size:19px">' + (n.length ? "حفظت <bdi><b>" + mbAr(n.length) + "</b></bdi> من <bdi>" + mbAr(a.ay.length) + "</bdi> آية" : "لم تبدأ بعد، السورة <bdi>" + mbAr(a.ay.length) + "</bdi> آية") + "</div>", r = c;
          if (!i) r += '<div style="font-size:21px;margin:10px 0;color:#0e7490;font-weight:700">أتممت سورة ' + a.name + ". هنيئًا لك. اختر سورة أخرى.</div>";else {
            l = HF.last == mbToday();
            r += '<div style="font-size:19px;margin-top:8px;font-weight:700">آية اليوم (' + mbAr(i.n) + ')</div><div style="font-size:26px;line-height:2.2;margin:6px 0;padding:10px;border-radius:12px;background:#f4fafc;color:#17303a">' + i.t + ' <span class="num">﴿' + mbAr(i.n) + "﴾</span></div>", r += '<div class="bk"><button type="button" onclick="hfPlay()">استمع للسورة</button>' + (l ? "" : '<button type="button" onclick="hfDone()">حفظتها</button>') + "</div>", l && (r += '<div style="font-size:19px;margin-top:8px;color:#0e7490">أحسنت، أتممت آية اليوم. ارجع غدًا لآية جديدة.</div><div class="bk"><button type="button" onclick="hfDone()">آية إضافية: حفظتها</button></div>');
          }
          document.getElementById("hf_d").innerHTML = r;
          _context3.n = 13;
          break;
        case 12:
          _context3.p = 12;
          _t5 = _context3.v;
          document.getElementById("hf_d").textContent = "تعذّر التحميل، تحقق من الإنترنت";
        case 13:
          return _context3.a(2);
      }
    }, _callee3, null, [[7, 12], [1, 5]]);
  }));
  return _hfDaily.apply(this, arguments);
}
window.hfPick = function (t) {
  HF.s = t, hfSet(), hfDaily();
}, window.hfPlay = function () {
  try {
    KMN = HF.s, kmPlay();
  } catch (_unused16) {}
}, window.hfDone = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
  var t, e, a, n, _t;
  return _regenerator().w(function (_context) {
    while (1) switch (_context.p = _context.n) {
      case 0:
        _context.p = 0;
        _context.n = 1;
        return hfSur(HF.s);
      case 1:
        t = _context.v;
        e = HF.done[HF.s] || [];
        a = null;
        n = 0;
      case 2:
        if (!(n < t.ay.length)) {
          _context.n = 4;
          break;
        }
        if (!(e.indexOf(t.ay[n].n) < 0)) {
          _context.n = 3;
          break;
        }
        a = t.ay[n];
        return _context.a(3, 4);
      case 3:
        n++;
        _context.n = 2;
        break;
      case 4:
        if (a) {
          _context.n = 5;
          break;
        }
        return _context.a(2);
      case 5:
        e.push(a.n), HF.done[HF.s] = e, HF.days[mbToday()] = 1, HF.last = mbToday(), e.length >= t.ay.length && HF.bad.indexOf(HF.s) < 0 ? (HF.bad.push(HF.s), hfMsg("مبارك! حصلت على شارة سورة " + t.name)) : hfMsg("أحسنت، تم تسجيل الآية."), hfSet(), hfDaily(), hfBadges();
        _context.n = 7;
        break;
      case 6:
        _context.p = 6;
        _t = _context.v;
      case 7:
        return _context.a(2);
    }
  }, _callee, null, [[0, 6]]);
}));
function hfRub(_x2) {
  return _hfRub.apply(this, arguments);
}
function _hfRub() {
  _hfRub = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(t) {
    var e, a;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          if (!HFC["q" + t]) {
            _context4.n = 1;
            break;
          }
          return _context4.a(2, HFC["q" + t]);
        case 1:
          _context4.n = 2;
          return j(API + "hizbQuarter/" + t + "/quran-uthmani");
        case 2:
          e = _context4.v.data;
          a = e.ayahs.map(function (n) {
            var i = clean(n.text);
            return n.numberInSurah == 1 && n.surah.number != 1 && n.surah.number != 9 && (i = stripBas(i)), {
              n: n.numberInSurah,
              t: i,
              sn: n.surah.name.replace("سُورَةُ ", "")
            };
          });
          return _context4.a(2, (HFC["q" + t] = a, a));
      }
    }, _callee4);
  }));
  return _hfRub.apply(this, arguments);
}
function hfDayIdx() {
  var t = HF.w.start.split("-"),
    e = mbToday().split("-"),
    a = new Date(+t[0], +t[1] - 1, +t[2], 12),
    n = new Date(+e[0], +e[1] - 1, +e[2], 12);
  return Math.max(0, Math.round((n - a) / 864e5));
}
function hfWeekly() {
  return _hfWeekly.apply(this, arguments);
}
function _hfWeekly() {
  _hfWeekly = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    var t, e, a, n, i, o, d, c, r, l, s, p, h, f, _t6;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          t = document.getElementById("hf_p");
          if (HF.w) {
            _context5.n = 1;
            break;
          }
          for (e = 1; HF.wq.indexOf(e) >= 0 && e < 240;) e++;
          for (a = "", n = 1; n <= 240; n++) a += '<option value="' + n + '"' + (n == e ? " selected" : "") + ">" + mbAr(n) + "</option>";
          t.innerHTML = '<label style="font-size:19px">رقم ربع الحزب (١ إلى ٢٤٠) <select id="hf_q" style="font-size:19px">' + a + '</select></label><div class="bk" style="margin-top:10px"><button type="button" onclick="hfStartW()">ابدأ أسبوع الحفظ</button></div><div class="src" style="font-size:16px;line-height:1.8">يُقسَّم الربع على سبعة أيام بالتساوي تقريبًا، وتسجّل كل يوم ورد يومك.</div>';
          return _context5.a(2);
        case 1:
          t.innerHTML = "جارٍ التحميل…";
          _context5.p = 2;
          _context5.n = 3;
          return hfRub(HF.w.q);
        case 3:
          i = _context5.v;
          o = Math.ceil(i.length / 7);
          d = Math.min(6, hfDayIdx());
          c = hfDayIdx() > 6;
          r = '<div style="font-size:19px;font-weight:700">ربع الحزب ' + mbAr(HF.w.q) + " - " + mbAr(i.length) + " آية، نحو " + mbAr(o) + ' آية كل يوم</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">';
          l = 0;
        case 4:
          if (!(l < 7)) {
            _context5.n = 6;
            break;
          }
          s = HF.w.days[l];
          r += '<span style="width:38px;height:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:18px;border:2px solid ' + (s ? "#0e7490" : l == d ? "#c8961a" : "#9cc7dc") + ";background:" + (s ? "#0e7490" : "#fff") + ";color:" + (s ? "#fff" : "#17303a") + '">' + mbAr(l + 1) + "</span>";
        case 5:
          l++;
          _context5.n = 4;
          break;
        case 6:
          r += "</div>";
          p = d * o, h = Math.min(i.length, p + o), f = i.slice(p, h);
          c && (r += '<div style="font-size:18px;color:#8a5a00;margin:6px 0">مرّ أسبوعك. أكمل الأيام الناقصة أو ابدأ ربعًا جديدًا.</div>'), r += ('<div style="font-size:19px;font-weight:700">ورد اليوم ' + mbAr(d + 1) + '</div><div style="font-size:25px;line-height:2.2;margin:6px 0;padding:10px;border-radius:12px;background:#f4fafc;color:#17303a">' + f.map(function (u) {
            return u.t + ' <span class="num">﴿' + mbAr(u.n) + "﴾</span>";
          }).join(" ") + '</div><div class="src" style="font-size:16px">' + f.length, ""), r += '<div class="src" style="font-size:16px;line-height:1.8">من سورة ' + (f.length ? f[0].sn : "") + '</div><div class="bk">' + (HF.w.days[d] ? '<span style="font-size:19px;color:#0e7490;padding:8px">أتممت ورد اليوم</span>' : '<button type="button" onclick="hfWDone(' + d + ')">أتممت ورد اليوم</button>') + '<button type="button" onclick="hfWReset()">ربع جديد</button></div>', t.innerHTML = r;
          _context5.n = 8;
          break;
        case 7:
          _context5.p = 7;
          _t6 = _context5.v;
          t.textContent = "تعذّر التحميل، تحقق من الإنترنت";
        case 8:
          return _context5.a(2);
      }
    }, _callee5, null, [[2, 7]]);
  }));
  return _hfWeekly.apply(this, arguments);
}
window.hfStartW = function () {
  var t = +document.getElementById("hf_q").value || 1;
  HF.w = {
    q: t,
    start: mbToday(),
    days: {}
  }, hfSet(), hfWeekly();
}, window.hfWDone = function (t) {
  HF.w.days[t] = 1, HF.days[mbToday()] = 1;
  var e = Object.keys(HF.w.days).length;
  e >= 7 ? (HF.wq.indexOf(HF.w.q) < 0 && HF.wq.push(HF.w.q), hfMsg("مبارك! أتممت ربع الحزب " + mbAr(HF.w.q) + " وحصلت على شارة."), HF.w = null) : hfMsg("أحسنت، تم تسجيل ورد اليوم."), hfSet(), hfWeekly(), hfBadges();
}, window.hfWReset = function () {
  HF.w && Object.keys(HF.w.days).length && !confirm("سيُلغى تقدمك في هذا الربع. متابعة؟") || (HF.w = null, hfSet(), hfWeekly());
}, function () {
  var t = kmInit;
  kmInit = function kmInit() {
    var e = t.apply(this, arguments);
    try {
      hfInit();
    } catch (_unused18) {}
    return e;
  };
}();