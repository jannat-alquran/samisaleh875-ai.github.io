function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
(function (_en, _id, _ur, _tr, _fr, _es, _de) {
  if (window.__jq191) return;
  window.__jq191 = 1;
  var d = {
      ttsBtn: {
        ar: "استمع للصفحة",
        en: "Listen to this page",
        fr: "Écouter la page",
        ur: "صفحہ سنیں",
        id: "Dengarkan halaman",
        tr: "Sayfayı dinle",
        es: "Escuchar la página",
        de: "Seite anhören"
      },
      dlBtn: {
        ar: "تنزيل الصفحة",
        en: "Download page",
        fr: "Télécharger la page",
        ur: "صفحہ ڈاؤن لوڈ کریں",
        id: "Unduh halaman",
        tr: "Sayfayı indir",
        es: "Descargar página",
        de: "Seite herunterladen"
      },
      catQuran: {
        ar: "القرآن الكريم",
        en: "The Holy Quran",
        fr: "Le Saint Coran",
        ur: "قرآن کریم",
        id: "Al-Quran",
        tr: "Kur'an-ı Kerim",
        es: "El Sagrado Corán",
        de: "Der Heilige Koran"
      },
      catTafsir: {
        ar: "التفسير وعلومه",
        en: "Tafsir & its sciences",
        fr: "Exégèse et ses sciences",
        ur: "تفسیر و علوم",
        id: "Tafsir & ilmunya",
        tr: "Tefsir ve ilimleri",
        es: "Tafsir y sus ciencias",
        de: "Tafsir & seine Wissenschaften"
      },
      catHadith: {
        ar: "الحديث الشريف",
        en: "Hadith",
        fr: "Hadith",
        ur: "حدیث شریف",
        id: "Hadis",
        tr: "Hadis",
        es: "Hadiz",
        de: "Hadith"
      },
      catFiqh: {
        ar: "الفقه وأحكامه",
        en: "Fiqh & rulings",
        fr: "Fiqh et règles",
        ur: "فقہ و احکام",
        id: "Fikih & hukum",
        tr: "Fıkıh ve hükümler",
        es: "Fiqh y normas",
        de: "Fiqh & Regeln"
      },
      catSeera: {
        ar: "السيرة النبوية",
        en: "Prophet's biography",
        fr: "Biographie du Prophète",
        ur: "سیرت النبی",
        id: "Sirah Nabi",
        tr: "Peygamber'in hayatı",
        es: "Biografía del Profeta",
        de: "Lebensgeschichte des Propheten"
      },
      catMore: {
        ar: "المزيد",
        en: "More",
        fr: "Plus",
        ur: "مزید",
        id: "Lainnya",
        tr: "Daha fazla",
        es: "Más",
        de: "Mehr"
      },
      tileWorld: {
        ar: "محتوى عالمي",
        en: "Global content",
        fr: "Contenu mondial",
        ur: "عالمی مواد",
        id: "Konten global",
        tr: "Küresel içerik",
        es: "Contenido global",
        de: "Globale Inhalte"
      },
      tileWorldS: {
        ar: "بجميع اللغات",
        en: "In all languages",
        fr: "En toutes langues",
        ur: "تمام زبانوں میں",
        id: "Dalam semua bahasa",
        tr: "Tüm dillerde",
        es: "En todos los idiomas",
        de: "In allen Sprachen"
      },
      tileLib: {
        ar: "مكتبة مرئية",
        en: "Video library",
        fr: "Vidéothèque",
        ur: "ویڈیو لائبریری",
        id: "Perpustakaan video",
        tr: "Video kütüphanesi",
        es: "Biblioteca de vídeo",
        de: "Videobibliothek"
      },
      tileLibS: {
        ar: "محاضرات ودروس",
        en: "Lectures & lessons",
        fr: "Conférences et leçons",
        ur: "لیکچرز اور اسباق",
        id: "Ceramah & pelajaran",
        tr: "Dersler ve sohbetler",
        es: "Conferencias y lecciones",
        de: "Vorträge & Lektionen"
      },
      tileRadio: {
        ar: "إذاعة القرآن",
        en: "Quran radio",
        fr: "Radio du Coran",
        ur: "قرآن ریڈیو",
        id: "Radio Al-Quran",
        tr: "Kur'an radyosu",
        es: "Radio del Corán",
        de: "Koran-Radio"
      },
      tileRadioS: {
        ar: "تلاوات مميزة",
        en: "Selected recitations",
        fr: "Récitations choisies",
        ur: "منتخب تلاوتیں",
        id: "Tilawah pilihan",
        tr: "Seçkin tilavetler",
        es: "Recitaciones selectas",
        de: "Ausgewählte Rezitationen"
      },
      tileManasik: {
        ar: "مناسك الحج والعمرة",
        en: "Hajj & Umrah rites",
        fr: "Rites du Hajj et de la Omra",
        ur: "حج و عمرہ کے مناسک",
        id: "Manasik Haji & Umrah",
        tr: "Hac ve Umre menasiki",
        es: "Ritos de Hach y Umrah",
        de: "Hadsch- & Umra-Riten"
      },
      tileManasikS: {
        ar: "خطوة بخطوة",
        en: "Step by step",
        fr: "Étape par étape",
        ur: "قدم بہ قدم",
        id: "Langkah demi langkah",
        tr: "Adım adım",
        es: "Paso a paso",
        de: "Schritt für Schritt"
      },
      tilePrayer: {
        ar: "أوقات الصلاة والقبلة",
        en: "Prayer times & Qibla",
        fr: "Horaires de prière et Qibla",
        ur: "اوقات نماز و قبلہ",
        id: "Waktu salat & kiblat",
        tr: "Namaz vakitleri ve kıble",
        es: "Horarios de oración y alquibla",
        de: "Gebetszeiten & Qibla"
      },
      tilePrayerS: {
        ar: "تحديد القبلة",
        en: "Qibla direction",
        fr: "Direction de la Qibla",
        ur: "قبلہ کی سمت",
        id: "Arah kiblat",
        tr: "Kıble yönü",
        es: "Dirección de la alquibla",
        de: "Qibla-Richtung"
      },
      tileCalc: {
        ar: "حسابات إسلامية",
        en: "Islamic calculators",
        fr: "Calculateurs islamiques",
        ur: "اسلامی حسابات",
        id: "Kalkulator Islami",
        tr: "İslami hesaplar",
        es: "Calculadoras islámicas",
        de: "Islamische Rechner"
      },
      tileCalcS: {
        ar: "الزكاة والمواريث",
        en: "Zakat & inheritance",
        fr: "Zakat et héritage",
        ur: "زکوٰۃ و وراثت",
        id: "Zakat & waris",
        tr: "Zekât ve miras",
        es: "Zakat y herencia",
        de: "Zakat & Erbe"
      },
      searchBtn: {
        ar: "بحث",
        en: "Search",
        fr: "Rechercher",
        ur: "تلاش",
        id: "Cari",
        tr: "Ara",
        es: "Buscar",
        de: "Suchen"
      },
      brandName: {
        ar: "جَنَّة القرآن",
        en: "Jannat Al-Quran",
        fr: "Jannat Al-Quran",
        ur: "جنة القرآن",
        id: "Jannat Al-Quran",
        tr: "Jannat Al-Kuran",
        es: "Jannat Al-Quran",
        de: "Jannat Al-Quran"
      },
      heroName: {
        ar: "جَنَّة القرءان",
        en: "Jannat Al-Quran",
        fr: "Jannat Al-Quran",
        ur: "جنة القرآن",
        id: "Jannat Al-Quran",
        tr: "Jannat Al-Kuran",
        es: "Jannat Al-Quran",
        de: "Jannat Al-Quran"
      },
      brandTag: {
        ar: "موسوعة إسلامية عالمية",
        en: "A global Islamic encyclopedia",
        fr: "Une encyclopédie islamique mondiale",
        ur: "عالمی اسلامی انسائیکلوپیڈیا",
        id: "Ensiklopedia Islam global",
        tr: "Küresel İslam ansiklopedisi",
        es: "Una enciclopedia islámica global",
        de: "Eine globale islamische Enzyklopädie"
      },
      heroLine: {
        ar: "كل ما يخص المسلمين في كل مكان بالعالم",
        en: "Everything Muslims need, anywhere in the world",
        fr: "Tout ce dont les musulmans ont besoin, partout dans le monde",
        ur: "دنیا میں ہر جگہ مسلمانوں کی ہر ضرورت",
        id: "Semua kebutuhan Muslim di seluruh dunia",
        tr: "Dünyanın her yerindeki Müslümanlar için her şey",
        es: "Todo lo que necesitan los musulmanes en todo el mundo",
        de: "Alles, was Muslimen überall auf der Welt brauchen"
      },
      heroSearch: {
        ar: "ابحث في موسوعة جَنَّة القرءان ...",
        en: "Search the Jannat Al-Quran encyclopedia…",
        fr: "Rechercher dans l'encyclopédie Jannat Al-Quran…",
        ur: "جنة القرآن انسائیکلوپیڈیا میں تلاش کریں…",
        id: "Cari di ensiklopedia Jannat Al-Quran…",
        tr: "Jannat Al-Kuran ansiklopedisinde ara…",
        es: "Buscar en la enciclopedia Jannat Al-Quran…",
        de: "In der Jannat Al-Quran-Enzyklopädie suchen…"
      },
      navContact: {
        ar: "اتصل بنا",
        en: "Contact us",
        fr: "Contactez-nous",
        ur: "ہم سے رابطہ",
        id: "Hubungi kami",
        tr: "Bize ulaşın",
        es: "Contáctanos",
        de: "Kontakt"
      },
      navHelp: {
        ar: "المساعدة",
        en: "Help",
        fr: "Aide",
        ur: "مدد",
        id: "Bantuan",
        tr: "Yardım",
        es: "Ayuda",
        de: "Hilfe"
      },
      navFav: {
        ar: "المفضلة",
        en: "Favorites",
        fr: "Favoris",
        ur: "پسندیدہ",
        id: "Favorit",
        tr: "Favoriler",
        es: "Favoritos",
        de: "Favoriten"
      },
      nav_home: {
        ar: "الرئيسية",
        en: "Home",
        fr: "Accueil",
        ur: "ہوم",
        id: "Beranda",
        tr: "Ana Sayfa",
        es: "Inicio",
        hi: "होम",
        bn: "হোম",
        pt: "Início",
        ru: "Главная",
        ja: "ホーム",
        zh: "首页",
        de: "Start",
        sw: "Mwanzo",
        fa: "خانه"
      },
      nav_quran: {
        ar: "القرآن",
        en: "Quran",
        fr: "Coran",
        ur: "قرآن",
        id: "Al-Quran",
        tr: "Kur'an",
        es: "Corán",
        hi: "क़ुरआन",
        bn: "কুরআন",
        pt: "Corão",
        ru: "Коран",
        ja: "クルアーン",
        zh: "古兰经",
        de: "Koran",
        sw: "Qur'an",
        fa: "قرآن"
      },
      nav_tafsir: {
        ar: "التفسير",
        en: "Tafsir",
        fr: "Tafsir",
        ur: "تفسیر",
        id: "Tafsir",
        tr: "Tefsir",
        es: "Tafsir",
        hi: "तफ़सीर",
        bn: "তাফসীর",
        pt: "Tafsir",
        ru: "Тафсир",
        ja: "タフスィール",
        zh: "经注",
        de: "Tafsir",
        sw: "Tafsir",
        fa: "تفسیر"
      },
      nav_adhkar: {
        ar: "الأذكار",
        en: "Adhkar",
        fr: "Adhkar",
        ur: "اذکار",
        id: "Zikir",
        tr: "Zikirler",
        es: "Adhkar",
        hi: "अज़कार",
        bn: "যিকর",
        pt: "Adhkar",
        ru: "Азкар",
        ja: "ズィクル",
        zh: "赞念",
        de: "Adhkar",
        sw: "Dhikri",
        fa: "اذکار"
      },
      nav_prayer: {
        ar: "الصلاة",
        en: "Prayer",
        fr: "Prière",
        ur: "نماز",
        id: "Salat",
        tr: "Namaz",
        es: "Oración",
        hi: "नमाज़",
        bn: "নামাজ",
        pt: "Oração",
        ru: "Намаз",
        ja: "礼拝",
        zh: "礼拜",
        de: "Gebet",
        sw: "Swala",
        fa: "نماز"
      },
      nav_hadith: {
        ar: "الحديث",
        en: "Hadith",
        fr: "Hadith",
        ur: "حدیث",
        id: "Hadis",
        tr: "Hadis",
        es: "Hadiz",
        hi: "हदीस",
        bn: "হাদীস",
        pt: "Hadith",
        ru: "Хадис",
        ja: "ハディース",
        zh: "圣训",
        de: "Hadith",
        sw: "Hadithi",
        fa: "حدیث"
      },
      nav_radio: {
        ar: "الراديو",
        en: "Radio",
        fr: "Radio",
        ur: "ریڈیو",
        id: "Radio",
        tr: "Radyo",
        es: "Radio",
        hi: "रेडियो",
        bn: "রেডিও",
        pt: "Rádio",
        ru: "Радио",
        ja: "ラジオ",
        zh: "广播",
        de: "Radio",
        sw: "Redio",
        fa: "رادیو"
      },
      nav_kids: {
        ar: "الأطفال",
        en: "Kids",
        fr: "Enfants",
        ur: "بچے",
        id: "Anak",
        tr: "Çocuklar",
        es: "Niños",
        hi: "बच्चे",
        bn: "শিশু",
        pt: "Crianças",
        ru: "Дети",
        ja: "キッズ",
        zh: "儿童",
        de: "Kinder",
        sw: "Watoto",
        fa: "کودکان"
      },
      nav_asma: {
        ar: "الأسماء",
        en: "Names",
        fr: "Noms d'Allah",
        ur: "اللہ کے نام",
        id: "Nama Allah",
        tr: "Allah'ın İsimleri",
        es: "Nombres de Allah",
        hi: "अल्लाह के नाम",
        bn: "আল্লাহর নাম",
        pt: "Nomes de Allah",
        ru: "Имена Аллаха",
        ja: "御名",
        zh: "尊名",
        de: "Namen Allahs",
        sw: "Majina ya Allah",
        fa: "نامهای خدا"
      },
      nav_duaa: {
        ar: "الأدعية",
        en: "Duas",
        fr: "Invocations",
        ur: "دعائیں",
        id: "Doa",
        tr: "Dualar",
        es: "Súplicas",
        hi: "दुआएँ",
        bn: "দুআ",
        pt: "Súplicas",
        ru: "Дуа",
        ja: "ドゥアー",
        zh: "祈祷",
        de: "Bittgebete",
        sw: "Dua",
        fa: "دعاها"
      },
      nav_qna: {
        ar: "أسئلة وأجوبة",
        en: "Questions & Answers",
        fr: "Questions et réponses",
        ur: "سوالات و جوابات",
        id: "Tanya & Jawab",
        tr: "Sorular ve Cevaplar",
        es: "Preguntas y respuestas",
        hi: "प्रश्न और उत्तर",
        bn: "প্রশ্ন ও উত্তর",
        pt: "Perguntas e respostas",
        ru: "Вопросы и ответы",
        ja: "質問と回答",
        zh: "问答",
        de: "Fragen und Antworten",
        sw: "Maswali na Majibu",
        fa: "پرسش و پاسخ"
      },
      nav_age: {
        ar: "حاسبة العمر",
        en: "Age calculator",
        fr: "Calcul de l'âge",
        ur: "عمر کیلکولیٹر",
        id: "Kalkulator usia",
        tr: "Yaş hesaplama",
        es: "Calculadora de edad",
        hi: "आयु कैलकुलेटर",
        bn: "বয়স ক্যালকুলেটর",
        pt: "Calculadora de idade",
        ru: "Калькулятор возраста",
        ja: "年齢計算",
        zh: "年龄计算器",
        de: "Altersrechner",
        sw: "Kikokotoo cha umri",
        fa: "محاسبه سن"
      },
      nav_khatma: {
        ar: "الختمة",
        en: "Quran khatma",
        fr: "Khatma du Coran",
        ur: "قرآن ختمہ",
        id: "Khatam Quran",
        tr: "Kur'an hatmi",
        es: "Jatma del Corán",
        hi: "क़ुरआन ख़त्मा",
        bn: "কুরআন খতম",
        pt: "Khatma do Corão",
        ru: "Хатм Корана",
        ja: "クルアーン通読",
        zh: "古兰经通读",
        de: "Koran-Khatma",
        sw: "Khatma ya Qur'an",
        fa: "ختم قرآن"
      },
      nav_feedback: {
        ar: "شاركنا رأيك",
        en: "Your feedback",
        fr: "Votre avis",
        ur: "اپنی رائے دیں",
        id: "Masukan Anda",
        tr: "Görüşünüz",
        es: "Tu opinión",
        hi: "अपनी राय दें",
        bn: "আপনার মতামত",
        pt: "Sua opinião",
        ru: "Ваш отзыв",
        ja: "ご意見",
        zh: "您的反馈",
        de: "Ihr Feedback",
        sw: "Maoni yako",
        fa: "نظر شما"
      },
      siteName: {
        ar: "جنة القرءان",
        en: "Jannat Al-Quran",
        fr: "Jannat Al-Quran",
        ur: "جنة القرءان",
        id: "Jannat Al-Quran",
        tr: "Jannat Al-Quran",
        es: "Jannat Al-Quran",
        hi: "जन्नत अल-क़ुरआन",
        bn: "জান্নাত আল-কুরআন",
        pt: "Jannat Al-Quran",
        ru: "Джаннат аль-Куран",
        ja: "ジャンナト・アル＝クルアーン",
        zh: "詹纳特古兰",
        de: "Jannat Al-Quran",
        sw: "Jannat Al-Quran",
        fa: "جنة القرءان"
      },
      searchSite: {
        ar: "ابحث في هذه الصفحة…",
        en: "Search this page…",
        fr: "Rechercher sur cette page…",
        ur: "اس صفحے میں تلاش کریں…",
        id: "Cari di halaman ini…",
        tr: "Bu sayfada ara…",
        es: "Buscar en esta página…",
        hi: "इस पेज में खोजें…",
        bn: "এই পেজে খুঁজুন…",
        pt: "Pesquisar nesta página…",
        ru: "Поиск на этой странице…",
        ja: "サイト内検索…",
        zh: "搜索本站…",
        de: "Website durchsuchen…",
        sw: "Tafuta kwenye tovuti…",
        fa: "جستجو در سایت…"
      },
      langT: {
        ar: "اختر اللغة",
        en: "Choose language",
        fr: "Choisir la langue",
        ur: "زبان منتخب کریں",
        id: "Pilih bahasa",
        tr: "Dil seçin",
        es: "Elegir idioma",
        hi: "भाषा चुनें",
        bn: "ভাষা নির্বাচন করুন",
        pt: "Escolher idioma",
        ru: "Выберите язык",
        ja: "言語を選択",
        zh: "选择语言",
        de: "Sprache wählen",
        sw: "Chagua lugha",
        fa: "انتخاب زبان"
      },
      langBtn: {
        ar: "اللغة",
        en: "Language",
        fr: "Langue",
        ur: "زبان",
        id: "Bahasa",
        tr: "Dil",
        es: "Idioma",
        hi: "भाषा",
        bn: "ভাষা",
        pt: "Idioma",
        ru: "Язык",
        ja: "言語",
        zh: "语言",
        de: "Sprache",
        sw: "Lugha",
        fa: "زبان"
      },
      imgB: {
        ar: "حفظ الآية كصورة",
        en: "Save verse as image",
        ur: "آیت کو تصویر کے طور پر محفوظ کریں",
        id: "Simpan ayat sebagai gambar",
        tr: "Ayeti görsel olarak kaydet",
        fr: "Enregistrer le verset en image",
        es: "Guardar el versículo como imagen",
        de: "Vers als Bild speichern"
      },
      copyB2: {
        ar: "نسخ الآية",
        en: "Copy verse",
        ur: "آیت کاپی کریں",
        id: "Salin ayat",
        tr: "Ayeti kopyala",
        fr: "Copier le verset",
        es: "Copiar el versículo",
        de: "Vers kopieren"
      },
      langClose: {
        ar: "إغلاق",
        en: "Close",
        fr: "Fermer",
        ur: "بند کریں",
        id: "Tutup",
        tr: "Kapat",
        es: "Cerrar",
        hi: "बंद करें",
        bn: "বন্ধ করুন",
        pt: "Fechar",
        ru: "Закрыть",
        ja: "閉じる",
        zh: "关闭",
        de: "Schließen",
        sw: "Funga",
        fa: "بستن"
      }
    },
    j = {
      home: "nav_home",
      quran: "nav_quran",
      tafsir: "nav_tafsir",
      adhkar: "nav_adhkar",
      prayer: "nav_prayer",
      hadith: "nav_hadith",
      radio: "nav_radio",
      kids: "nav_kids",
      asma: "nav_asma",
      duaa: "nav_duaa",
      msq: "nav_qna",
      age: "nav_age",
      khatma: "nav_khatma",
      rayk: "nav_feedback"
    },
    E = {
      en: (_en = {
        "آية تستوقف قلبك": "A verse for your heart",
        "آية أخرى": "Another verse",
        "حفظ الآية كصورة": "Save verse as image",
        "نسخ الآية": "Copy verse",
        "ابدأ القراءة": "Start reading",
        "يومك مع القرآن": "Your day with the Quran",
        "عرض الكل": "See all",
        "وردك اليوم": "Today's wird",
        "آيات اليوم:": "Today's verses:",
        سلسلة: "Series"
      }, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_en, "\u0648\u0631\u062F\u0643 \u0627\u0644\u064A\u0648\u0645", "Continue your wird"), "ابدأ من هنا", "Start here"), "المصحف الشريف", "The Holy Quran"), "مواقيت الصلاة والقبلة", "Prayer times & Qibla"), "\u0627\u0644\u0628\u062D\u062B", "Search the Quran"), "فهرس السور", "Surah index"), "ركن الأطفال", "Kids corner"), "كل الأقسام", "All sections"), "أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.", "Questions checked against the Quran and authentic hadith, with the source under every answer."), "افتح الأسئلة", "Open the questions"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_en, "جرعة اليوم", "Today's dose"), "رسالة اليوم", "Today's message"), "\u062D\u062F\u064A\u062B", "Hadith"), "أسئلة وأجوبة", "Questions & Answers"), "اقرأ الحديث كاملًا", "Read the full hadith"), "الفائدة:", "The lesson:"), "فضل الذكر بعد الصلاة.", "The virtue of remembering Allah after prayer."), "سنة اليوم", "Today's Sunnah"), "ركعتا الفجر", "The two rak'ahs of Fajr"), "طبّقتُ سنة اليوم", "I did today's Sunnah"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_en, "سنة أخرى", "Another Sunnah"), "لم تسجّل تطبيقًا بعد", "You have not marked one yet"), "العدّاد محفوظ على جهازك فقط.", "The counter is saved on your device only."), "مواقع موثوقة", "Trusted sites"), "مواقع مفيدة", "Useful sites"), "مواقع إسلامية موثوقة تم التأكد منها، تفتح في صفحة جديدة بأمان.", "Checked Islamic sites that open safely in a new tab."), "القرآن الكريم (Quran.com)", "The Holy Quran (Quran.com)"), "قراءة واستماع وتفسير بواجهة سهلة.", "Read, listen and tafsir in a simple interface."), "تفسير (tafsir.app)", "Tafsir (tafsir.app)"), "تفاسير كثيرة للقرآن في مكان واحد.", "Many Quran commentaries in one place."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_en, "الإسلام سؤال وجواب", "Islam Q&A"), "إجابات مفصلة على أسئلة المسلمين.", "Detailed answers to Muslims' questions."), "دار الإفتاء المصرية", "Egyptian Dar al-Ifta"), "الفتاوى الرسمية في مصر.", "The official fatwas in Egypt."), "الدرر السنية (الموسوعة الحديثية)", "Al-Durar al-Saniyyah (hadith encyclopedia)"), "البحث في الأحاديث مع بيان درجتها.", "Search hadith with their grading."), "المكتبة الشاملة", "Al-Maktaba al-Shamela"), "آلاف الكتب الإسلامية للقراءة والبحث.", "Thousands of Islamic books to read and search."), "موقع mp3quran", "mp3quran"), "تلاوات مئات القراء بروايات مختلفة.", "Recitations by hundreds of reciters in different narrations."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_en, "مكتبة الإسكندرية", "Bibliotheca Alexandrina"), "مكتبة مصر الكبرى ومصادرها الرقمية.", "Egypt's great library and its digital sources."), "كل المواقع", "All sites"), "تعلّم وتعرّف", "Learn and discover"), "موسوعة العلماء", "Scholars encyclopedia"), "الخطب والدروس", "Sermons and lessons"), "تراجم العلماء والدعاة وأعمالهم ومؤلفاتهم في مكان واحد، مع بحث سريع وتصنيف واضح.", "Biographies of scholars and preachers, their work and their books in one place, with fast search and clear categories."), "افتح موسوعة العلماء", "Open the scholars encyclopedia"), "انشر تؤجر", "Share and be rewarded"), "شارك عبر واتساب", "Share on WhatsApp"), _defineProperty(_defineProperty(_defineProperty(_en, "«الدال على الخير كفاعله»", '"Whoever guides to good has the reward of the doer"'), "يوم  •  ختمتك", "Day  •  your khatma"), "days  •  ختمتك", "days  •  your khatma")),
      id: (_id = {
        "آية تستوقف قلبك": "Ayat untuk hatimu",
        "آية أخرى": "Ayat lain",
        "حفظ الآية كصورة": "Simpan ayat sebagai gambar",
        "نسخ الآية": "Salin ayat",
        "ابدأ القراءة": "Mulai membaca",
        "يومك مع القرآن": "Hari Anda bersama Al-Qur'an",
        "عرض الكل": "Lihat semua",
        "وردك اليوم": "Wird hari ini",
        "آيات اليوم:": "Ayat hari ini:",
        سلسلة: "Seri"
      }, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_id, "\u0648\u0631\u062F\u0643 \u0627\u0644\u064A\u0648\u0645", "Lanjutkan wird Anda"), "ابدأ من هنا", "Mulai dari sini"), "المصحف الشريف", "Mushaf Al-Qur'an"), "مواقيت الصلاة والقبلة", "Waktu salat & kiblat"), "\u0627\u0644\u0628\u062D\u062B", "Cari di Al-Qur'an"), "فهرس السور", "Indeks surah"), "ركن الأطفال", "Pojok anak"), "كل الأقسام", "Semua bagian"), "أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.", "Pertanyaan yang diperiksa dengan Al-Qur'an dan hadis sahih, dengan sumber di bawah setiap jawaban."), "افتح الأسئلة", "Buka pertanyaan"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_id, "جرعة اليوم", "Dosis hari ini"), "رسالة اليوم", "Pesan hari ini"), "\u062D\u062F\u064A\u062B", "Hadis"), "اقرأ الحديث كاملًا", "Baca hadis lengkap"), "الفائدة:", "Faidah:"), "فضل الذكر بعد الصلاة.", "Keutamaan zikir setelah salat."), "سنة اليوم", "Sunnah hari ini"), "ركعتا الفجر", "Dua rakaat Fajar"), "طبّقتُ سنة اليوم", "Saya sudah mengamalkan sunnah hari ini"), "سنة أخرى", "Sunnah lain"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_id, "لم تسجّل تطبيقًا بعد", "Belum ada catatan"), "العدّاد محفوظ على جهازك فقط.", "Penghitung disimpan di perangkat Anda saja."), "مواقع موثوقة", "Situs terpercaya"), "مواقع مفيدة", "Situs bermanfaat"), "مواقع إسلامية موثوقة تم التأكد منها، تفتح في صفحة جديدة بأمان.", "Situs Islam terpercaya yang sudah diperiksa, terbuka aman di tab baru."), "القرآن الكريم (Quran.com)", "Al-Qur'an (Quran.com)"), "قراءة واستماع وتفسير بواجهة سهلة.", "Baca, dengar, dan tafsir dengan antarmuka mudah."), "تفسير (tafsir.app)", "Tafsir (tafsir.app)"), "تفاسير كثيرة للقرآن في مكان واحد.", "Banyak tafsir Al-Qur'an di satu tempat."), "الإسلام سؤال وجواب", "Islam Q&A"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_id, "إجابات مفصلة على أسئلة المسلمين.", "Jawaban rinci atas pertanyaan umat Islam."), "دار الإفتاء المصرية", "Dar al-Ifta Mesir"), "الفتاوى الرسمية في مصر.", "Fatwa resmi di Mesir."), "الدرر السنية (الموسوعة الحديثية)", "Al-Durar al-Saniyyah (Ensiklopedia Hadis)"), "البحث في الأحاديث مع بيان درجتها.", "Cari hadis beserta derajatnya."), "المكتبة الشاملة", "Al-Maktaba al-Shamela"), "آلاف الكتب الإسلامية للقراءة والبحث.", "Ribuan buku Islam untuk dibaca dan dicari."), "موقع mp3quran", "mp3quran"), "تلاوات مئات القراء بروايات مختلفة.", "Tilawah ratusan qari dalam berbagai riwayat."), "مكتبة الإسكندرية", "Bibliotheca Alexandrina"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_id, "مكتبة مصر الكبرى ومصادرها الرقمية.", "Perpustakaan besar Mesir dan sumber digitalnya."), "كل المواقع", "Semua situs"), "تعلّم وتعرّف", "Belajar dan kenali"), "موسوعة العلماء", "Ensiklopedia ulama"), "تراجم العلماء والدعاة وأعمالهم ومؤلفاتهم في مكان واحد، مع بحث سريع وتصنيف واضح.", "Biografi ulama dan dai, karya dan buku mereka di satu tempat, dengan pencarian cepat dan kategori jelas."), "افتح موسوعة العلماء", "Buka ensiklopedia ulama"), "انشر تؤجر", "Sebarkan, Anda diberi pahala"), "شارك عبر واتساب", "Bagikan lewat WhatsApp"), "«الدال على الخير كفاعله»", "«Yang menunjukkan kebaikan seperti orang yang mengerjakannya»"), "يوم  •  ختمتك", "Hari  •  khatma Anda"), _defineProperty(_id, "أسئلة وأجوبة", "Tanya & Jawab")),
      ur: (_ur = {
        "آية تستوقف قلبك": "دل کو چھو لینے والی آیت",
        "آية أخرى": "دوسری آیت",
        "حفظ الآية كصورة": "آیت کو تصویر کے طور پر محفوظ کریں",
        "نسخ الآية": "آیت کاپی کریں",
        "ابدأ القراءة": "پڑھنا شروع کریں",
        "يومك مع القرآن": "آپ کا دن قرآن کے ساتھ",
        "عرض الكل": "سب دیکھیں",
        "وردك اليوم": "آج کا ورد",
        "آيات اليوم:": "آج کی آیات:",
        سلسلة: "سلسلہ"
      }, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_ur, "\u0648\u0631\u062F\u0643 \u0627\u0644\u064A\u0648\u0645", "ابھی اپنا ورد مکمل کریں"), "ابدأ من هنا", "یہاں سے شروع کریں"), "المصحف الشريف", "مصحف شریف"), "مواقيت الصلاة والقبلة", "نماز کے اوقات اور قبلہ"), "\u0627\u0644\u0628\u062D\u062B", "قرآن میں تلاش"), "فهرس السور", "سورتوں کی فہرست"), "ركن الأطفال", "بچوں کا گوشہ"), "كل الأقسام", "تمام حصے"), "أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.", "قرآن اور صحیح حدیث سے جانچے گئے سوالات، ہر جواب کے نیچے ماخذ لکھا ہے۔"), "افتح الأسئلة", "سوالات کھولیں"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_ur, "جرعة اليوم", "Today's dose"), "رسالة اليوم", "آج کا پیغام"), "\u062D\u062F\u064A\u062B", "حدیث"), "اقرأ الحديث كاملًا", "مکمل حدیث پڑھیں"), "الفائدة:", "فائدہ:"), "فضل الذكر بعد الصلاة.", "نماز کے بعد ذکر کی فضیلت۔"), "سنة اليوم", "آج کی سنت"), "ركعتا الفجر", "فجر کی دو رکعتیں"), "طبّقتُ سنة اليوم", "میں نے آج کی سنت پر عمل کیا"), "سنة أخرى", "دوسری سنت"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_ur, "لم تسجّل تطبيقًا بعد", "ابھی کوئی اندراج نہیں"), "العدّاد محفوظ على جهازك فقط.", "گنتی صرف آپ کے آلے میں محفوظ ہے۔"), "مواقع موثوقة", "قابل اعتماد سائٹس"), "مواقع مفيدة", "مفید سائٹس"), "مواقع إسلامية موثوقة تم التأكد منها، تفتح في صفحة جديدة بأمان.", "تصدیق شدہ قابل اعتماد اسلامی سائٹس، نئے ٹیب میں محفوظ طریقے سے کھلتی ہیں۔"), "القرآن الكريم (Quran.com)", "قرآن کریم (Quran.com)"), "قراءة واستماع وتفسير بواجهة سهلة.", "آسان انٹرفیس میں تلاوت، سماعت اور تفسیر۔"), "تفسير (tafsir.app)", "تفسیر (tafsir.app)"), "تفاسير كثيرة للقرآن في مكان واحد.", "قرآن کی بہت سی تفاسیر ایک جگہ۔"), "الإسلام سؤال وجواب", "اسلام سوال و جواب"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_ur, "إجابات مفصلة على أسئلة المسلمين.", "مسلمانوں کے سوالات کے تفصیلی جوابات۔"), "دار الإفتاء المصرية", "دار الافتاء مصر"), "الفتاوى الرسمية في مصر.", "مصر کی سرکاری فتوائیں۔"), "الدرر السنية (الموسوعة الحديثية)", "الدرر السنیہ (حدیث انسائیکلوپیڈیا)"), "البحث في الأحاديث مع بيان درجتها.", "احادیث کی تلاش، درجے کے ساتھ۔"), "المكتبة الشاملة", "المکتبۃ الشاملہ"), "آلاف الكتب الإسلامية للقراءة والبحث.", "ہزاروں اسلامی کتابیں پڑھنے اور تلاش کرنے کے لیے۔"), "موقع mp3quran", "mp3quran"), "تلاوات مئات القراء بروايات مختلفة.", "سینکڑوں قاریوں کی تلاوتیں مختلف روایات میں۔"), "مكتبة الإسكندرية", "مکتبہ اسکندریہ"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_ur, "مكتبة مصر الكبرى ومصادرها الرقمية.", "مصر کی عظیم لائبریری اور اس کے ڈیجیٹل ذرائع۔"), "كل المواقع", "تمام سائٹس"), "تعلّم وتعرّف", "سیکھیں اور جانیں"), "موسوعة العلماء", "علماء کی انسائیکلوپیڈیا"), "تراجم العلماء والدعاة وأعمالهم ومؤلفاتهم في مكان واحد، مع بحث سريع وتصنيف واضح.", "علماء اور داعیوں کے حالات، ان کے کام اور کتابیں ایک جگہ، تیز تلاش اور واضح تقسیم کے ساتھ۔"), "افتح موسوعة العلماء", "علماء کی انسائیکلوپیڈیا کھولیں"), "انشر تؤجر", "شیئر کریں، اجر پائیں"), "شارك عبر واتساب", "واٹس ایپ پر شیئر کریں"), "«الدال على الخير كفاعله»", "«خیر کی راہ دکھانے والے کو کرنے والے جیسا اجر ہے»"), "يوم  •  ختمتك", "دن  •  آپ کی ختم"), _defineProperty(_ur, "أسئلة وأجوبة", "سوالات و جوابات")),
      tr: (_tr = {
        "آية تستوقف قلبك": "Kalbe dokunan bir ayet",
        "آية أخرى": "Başka bir ayet",
        "حفظ الآية كصورة": "Ayeti görsel olarak kaydet",
        "نسخ الآية": "Ayeti kopyala",
        "ابدأ القراءة": "Okumaya başla",
        "يومك مع القرآن": "Kur'an ile günün",
        "عرض الكل": "Tümünü gör",
        "وردك اليوم": "Bugünün virdi",
        "آيات اليوم:": "Bugünün ayetleri:",
        سلسلة: "Seri"
      }, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_tr, "\u0648\u0631\u062F\u0643 \u0627\u0644\u064A\u0648\u0645", "Virdine devam et"), "ابدأ من هنا", "Buradan başla"), "المصحف الشريف", "Kur'an-ı Kerim"), "مواقيت الصلاة والقبلة", "Namaz vakitleri ve kıble"), "\u0627\u0644\u0628\u062D\u062B", "Kur'an'da ara"), "فهرس السور", "Sure dizini"), "ركن الأطفال", "Çocuk köşesi"), "كل الأقسام", "Tüm bölümler"), "أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.", "Kur'an ve sahih hadisle doğrulanmış sorular; her cevabın altında kaynağı yazılıdır."), "افتح الأسئلة", "Soruları aç"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_tr, "جرعة اليوم", "Günün dozu"), "رسالة اليوم", "Bugünün mesajı"), "\u062D\u062F\u064A\u062B", "Hadis"), "أسئلة وأجوبة", "Soru ve cevaplar"), "اقرأ الحديث كاملًا", "Hadisin tamamını oku"), "الفائدة:", "Ders:"), "فضل الذكر بعد الصلاة.", "Namazdan sonra zikrin fazileti."), "سنة اليوم", "Bugünün sünneti"), "ركعتا الفجر", "Fecrin iki rekâtı"), "طبّقتُ سنة اليوم", "Bugünün sünnetini yaptım"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_tr, "سنة أخرى", "Başka bir sünnet"), "لم تسجّل تطبيقًا بعد", "Henüz işaretlemediniz"), "العدّاد محفوظ على جهازك فقط.", "Sayaç yalnızca cihazınızda saklanır."), "مواقع موثوقة", "Güvenilir siteler"), "مواقع مفيدة", "Faydalı siteler"), "مواقع إسلامية موثوقة تم التأكد منها، تفتح في صفحة جديدة بأمان.", "Kontrol edilmiş, yeni sekmede güvenle açılan güvenilir İslami siteler."), "القرآن الكريم (Quran.com)", "Kur'an-ı Kerim (Quran.com)"), "قراءة واستماع وتفسير بواجهة سهلة.", "Kolay bir arayüzde okuma, dinleme ve tefsir."), "تفسير (tafsir.app)", "Tefsir (tafsir.app)"), "تفاسير كثيرة للقرآن في مكان واحد.", "Birçok Kur'an tefsiri tek yerde."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_tr, "الإسلام سؤال وجواب", "Islam Q&A"), "إجابات مفصلة على أسئلة المسلمين.", "Müslümanların sorularına ayrıntılı cevaplar."), "دار الإفتاء المصرية", "Mısır Darü'l-İftası"), "الفتاوى الرسمية في مصر.", "Mısır'daki resmî fetvalar."), "الدرر السنية (الموسوعة الحديثية)", "Ed-Dürerü's-Seniyye (hadis ansiklopedisi)"), "البحث في الأحاديث مع بيان درجتها.", "Hadisleri dereceleriyle birlikte arayın."), "المكتبة الشاملة", "El-Mektebetü'ş-Şamile"), "آلاف الكتب الإسلامية للقراءة والبحث.", "Okumak ve aramak için binlerce İslami kitap."), "موقع mp3quran", "mp3quran"), "تلاوات مئات القراء بروايات مختلفة.", "Yüzlerce kârinin farklı rivayetlerdeki tilavetleri."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_tr, "مكتبة الإسكندرية", "İskenderiye Kütüphanesi"), "مكتبة مصر الكبرى ومصادرها الرقمية.", "Mısır'ın büyük kütüphanesi ve dijital kaynakları."), "كل المواقع", "Tüm siteler"), "تعلّم وتعرّف", "Öğren ve keşfet"), "موسوعة العلماء", "Âlimler ansiklopedisi"), "تراجم العلماء والدعاة وأعمالهم ومؤلفاتهم في مكان واحد، مع بحث سريع وتصنيف واضح.", "Âlimlerin ve davetçilerin hayatları, eserleri ve kitapları tek yerde; hızlı arama ve net sınıflandırma ile."), "افتح موسوعة العلماء", "Âlimler ansiklopedisini aç"), "انشر تؤجر", "Paylaş, sevap kazan"), "شارك عبر واتساب", "WhatsApp'ta paylaş"), "«الدال على الخير كفاعله»", "«Hayra yönlendiren, yapan gibi sevap kazanır»"), _defineProperty(_defineProperty(_tr, "يوم  •  ختمتك", "Gün  •  hatminiz"), "days  •  ختمتك", "gün  •  hatminiz")),
      fr: (_fr = {
        "آية تستوقف قلبك": "Un verset pour votre cœur",
        "آية أخرى": "Un autre verset",
        "حفظ الآية كصورة": "Enregistrer le verset en image",
        "نسخ الآية": "Copier le verset",
        "ابدأ القراءة": "Commencer la lecture",
        "يومك مع القرآن": "Votre journée avec le Coran",
        "عرض الكل": "Tout voir",
        "وردك اليوم": "Le wird du jour",
        "آيات اليوم:": "Les versets du jour :",
        سلسلة: "Série"
      }, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_fr, "\u0648\u0631\u062F\u0643 \u0627\u0644\u064A\u0648\u0645", "Continuer votre wird"), "ابدأ من هنا", "Commencer ici"), "المصحف الشريف", "Le Saint Coran"), "مواقيت الصلاة والقبلة", "Horaires de prière et Qibla"), "\u0627\u0644\u0628\u062D\u062B", "Rechercher dans le Coran"), "فهرس السور", "Index des sourates"), "ركن الأطفال", "Espace enfants"), "كل الأقسام", "Toutes les sections"), "أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.", "Des questions vérifiées à partir du Coran et des hadiths authentiques, avec la source sous chaque réponse."), "افتح الأسئلة", "Ouvrir les questions"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_fr, "جرعة اليوم", "La dose du jour"), "رسالة اليوم", "Le message du jour"), "\u062D\u062F\u064A\u062B", "Hadith"), "أسئلة وأجوبة", "Questions et réponses"), "اقرأ الحديث كاملًا", "Lire le hadith en entier"), "الفائدة:", "À retenir :"), "فضل الذكر بعد الصلاة.", "Le mérite du dhikr après la prière."), "سنة اليوم", "La sunna du jour"), "ركعتا الفجر", "Les deux rak'as du Fajr"), "طبّقتُ سنة اليوم", "J'ai accompli la sunna du jour"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_fr, "سنة أخرى", "Une autre sunna"), "لم تسجّل تطبيقًا بعد", "Vous n'avez encore rien enregistré"), "العدّاد محفوظ على جهازك فقط.", "Le compteur est enregistré uniquement sur votre appareil."), "مواقع موثوقة", "Sites de confiance"), "مواقع مفيدة", "Sites utiles"), "مواقع إسلامية موثوقة تم التأكد منها، تفتح في صفحة جديدة بأمان.", "Des sites islamiques vérifiés, qui s'ouvrent en toute sécurité dans un nouvel onglet."), "القرآن الكريم (Quran.com)", "Le Saint Coran (Quran.com)"), "قراءة واستماع وتفسير بواجهة سهلة.", "Lecture, écoute et tafsir dans une interface simple."), "تفسير (tafsir.app)", "Tafsir (tafsir.app)"), "تفاسير كثيرة للقرآن في مكان واحد.", "De nombreux commentaires du Coran au même endroit."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_fr, "الإسلام سؤال وجواب", "Islam Q&A"), "إجابات مفصلة على أسئلة المسلمين.", "Des réponses détaillées aux questions des musulmans."), "دار الإفتاء المصرية", "Dar al-Ifta égyptienne"), "الفتاوى الرسمية في مصر.", "Les fatwas officielles en Égypte."), "الدرر السنية (الموسوعة الحديثية)", "Al-Durar al-Saniyya (encyclopédie du hadith)"), "البحث في الأحاديث مع بيان درجتها.", "Rechercher les hadiths avec leur degré d'authenticité."), "المكتبة الشاملة", "Al-Maktaba al-Shamila"), "آلاف الكتب الإسلامية للقراءة والبحث.", "Des milliers de livres islamiques à lire et à rechercher."), "موقع mp3quran", "mp3quran"), "تلاوات مئات القراء بروايات مختلفة.", "Récitations de centaines de récitateurs, dans différentes transmissions."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_fr, "مكتبة الإسكندرية", "Bibliotheca Alexandrina"), "مكتبة مصر الكبرى ومصادرها الرقمية.", "La grande bibliothèque d'Égypte et ses sources numériques."), "كل المواقع", "Tous les sites"), "تعلّم وتعرّف", "Apprendre et découvrir"), "موسوعة العلماء", "Encyclopédie des savants"), "تراجم العلماء والدعاة وأعمالهم ومؤلفاتهم في مكان واحد، مع بحث سريع وتصنيف واضح.", "Les biographies des savants et des prêcheurs, leurs œuvres et leurs livres au même endroit, avec une recherche rapide et des catégories claires."), "افتح موسوعة العلماء", "Ouvrir l'encyclopédie des savants"), "انشر تؤجر", "Partagez, vous serez récompensé"), "شارك عبر واتساب", "Partager sur WhatsApp"), "«الدال على الخير كفاعله»", "« Celui qui indique le bien a la récompense de celui qui le fait »"), _defineProperty(_defineProperty(_fr, "يوم  •  ختمتك", "Jour  •  votre khatma"), "days  •  ختمتك", "jours  •  votre khatma")),
      es: (_es = {
        "آية تستوقف قلبك": "Un versículo para tu corazón",
        "آية أخرى": "Otro versículo",
        "حفظ الآية كصورة": "Guardar el versículo como imagen",
        "نسخ الآية": "Copiar el versículo",
        "ابدأ القراءة": "Empezar a leer",
        "يومك مع القرآن": "Tu día con el Corán",
        "عرض الكل": "Ver todo",
        "وردك اليوم": "El wird de hoy",
        "آيات اليوم:": "Los versículos de hoy:",
        سلسلة: "Serie"
      }, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_es, "\u0648\u0631\u062F\u0643 \u0627\u0644\u064A\u0648\u0645", "Continuar tu wird"), "ابدأ من هنا", "Empezar aquí"), "المصحف الشريف", "El Sagrado Corán"), "مواقيت الصلاة والقبلة", "Horarios de oración y alquibla"), "\u0627\u0644\u0628\u062D\u062B", "Buscar en el Corán"), "فهرس السور", "Índice de suras"), "ركن الأطفال", "Rincón infantil"), "كل الأقسام", "Todas las secciones"), "أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.", "Preguntas verificadas con el Corán y hadices auténticos, con la fuente bajo cada respuesta."), "افتح الأسئلة", "Abrir las preguntas"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_es, "جرعة اليوم", "La dosis del día"), "رسالة اليوم", "El mensaje del día"), "\u062D\u062F\u064A\u062B", "Hadiz"), "أسئلة وأجوبة", "Preguntas y respuestas"), "اقرأ الحديث كاملًا", "Leer el hadiz completo"), "الفائدة:", "Para recordar:"), "فضل الذكر بعد الصلاة.", "El mérito del dhikr después de la oración."), "سنة اليوم", "La sunna de hoy"), "ركعتا الفجر", "Las dos rakas del Fayr"), "طبّقتُ سنة اليوم", "He cumplido la sunna de hoy"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_es, "سنة أخرى", "Otra sunna"), "لم تسجّل تطبيقًا بعد", "Aún no has marcado nada"), "العدّاد محفوظ على جهازك فقط.", "El contador se guarda solo en tu dispositivo."), "مواقع موثوقة", "Sitios de confianza"), "مواقع مفيدة", "Sitios útiles"), "مواقع إسلامية موثوقة تم التأكد منها، تفتح في صفحة جديدة بأمان.", "Sitios islámicos verificados que se abren con seguridad en una pestaña nueva."), "القرآن الكريم (Quran.com)", "El Sagrado Corán (Quran.com)"), "قراءة واستماع وتفسير بواجهة سهلة.", "Lectura, escucha y tafsir en una interfaz sencilla."), "تفسير (tafsir.app)", "Tafsir (tafsir.app)"), "تفاسير كثيرة للقرآن في مكان واحد.", "Muchos comentarios del Corán en un solo lugar."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_es, "الإسلام سؤال وجواب", "Islam Q&A"), "إجابات مفصلة على أسئلة المسلمين.", "Respuestas detalladas a las preguntas de los musulmanes."), "دار الإفتاء المصرية", "Dar al-Ifta de Egipto"), "الفتاوى الرسمية في مصر.", "Las fatwas oficiales en Egipto."), "الدرر السنية (الموسوعة الحديثية)", "Al-Durar al-Saniyya (enciclopedia del hadiz)"), "البحث في الأحاديث مع بيان درجتها.", "Buscar hadices con su grado de autenticidad."), "المكتبة الشاملة", "Al-Maktaba al-Shamila"), "آلاف الكتب الإسلامية للقراءة والبحث.", "Miles de libros islámicos para leer y buscar."), "موقع mp3quran", "mp3quran"), "تلاوات مئات القراء بروايات مختلفة.", "Recitaciones de cientos de recitadores en distintas transmisiones."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_es, "مكتبة الإسكندرية", "Bibliotheca Alexandrina"), "مكتبة مصر الكبرى ومصادرها الرقمية.", "La gran biblioteca de Egipto y sus fuentes digitales."), "كل المواقع", "Todos los sitios"), "تعلّم وتعرّف", "Aprender y descubrir"), "موسوعة العلماء", "Enciclopedia de los sabios"), "تراجم العلماء والدعاة وأعمالهم ومؤلفاتهم في مكان واحد، مع بحث سريع وتصنيف واضح.", "Biografías de sabios y predicadores, sus obras y sus libros en un solo lugar, con búsqueda rápida y categorías claras."), "افتح موسوعة العلماء", "Abrir la enciclopedia de los sabios"), "انشر تؤجر", "Comparte y serás recompensado"), "شارك عبر واتساب", "Compartir en WhatsApp"), "«الدال على الخير كفاعله»", "«Quien guía al bien tiene la recompensa de quien lo hace»"), _defineProperty(_defineProperty(_es, "يوم  •  ختمتك", "Día  •  tu jatma"), "days  •  ختمتك", "días  •  tu jatma")),
      de: (_de = {
        "آية تستوقف قلبك": "Ein Vers für dein Herz",
        "آية أخرى": "Ein weiterer Vers",
        "حفظ الآية كصورة": "Vers als Bild speichern",
        "نسخ الآية": "Vers kopieren",
        "ابدأ القراءة": "Lesen beginnen",
        "يومك مع القرآن": "Dein Tag mit dem Koran",
        "عرض الكل": "Alle anzeigen",
        "وردك اليوم": "Das heutige Wird",
        "آيات اليوم:": "Die heutigen Verse:",
        سلسلة: "Reihe"
      }, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_de, "\u0648\u0631\u062F\u0643 \u0627\u0644\u064A\u0648\u0645", "Dein Wird fortsetzen"), "ابدأ من هنا", "Hier beginnen"), "المصحف الشريف", "Der Heilige Koran"), "مواقيت الصلاة والقبلة", "Gebetszeiten und Qibla"), "\u0627\u0644\u0628\u062D\u062B", "Im Koran suchen"), "فهرس السور", "Surenverzeichnis"), "ركن الأطفال", "Kinderecke"), "كل الأقسام", "Alle Bereiche"), "أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.", "Geprüfte Fragen aus Koran und authentischen Hadithen, mit der Quelle unter jeder Antwort."), "افتح الأسئلة", "Die Fragen öffnen"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_de, "جرعة اليوم", "Die heutige Dosis"), "رسالة اليوم", "Die heutige Botschaft"), "\u062D\u062F\u064A\u062B", "Hadith"), "أسئلة وأجوبة", "Fragen und Antworten"), "اقرأ الحديث كاملًا", "Den vollständigen Hadith lesen"), "الفائدة:", "Zum Merken:"), "فضل الذكر بعد الصلاة.", "Der Vorzug des Dhikr nach dem Gebet."), "سنة اليوم", "Die heutige Sunna"), "ركعتا الفجر", "Die zwei Rakʿa des Fadschr"), "طبّقتُ سنة اليوم", "Ich habe die heutige Sunna befolgt"), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_de, "سنة أخرى", "Eine weitere Sunna"), "لم تسجّل تطبيقًا بعد", "Noch nichts markiert"), "العدّاد محفوظ على جهازك فقط.", "Der Zähler wird nur auf deinem Gerät gespeichert."), "مواقع موثوقة", "Vertrauenswürdige Seiten"), "مواقع مفيدة", "Nützliche Seiten"), "مواقع إسلامية موثوقة تم التأكد منها، تفتح في صفحة جديدة بأمان.", "Geprüfte islamische Seiten, die sich sicher in einem neuen Tab öffnen."), "القرآن الكريم (Quran.com)", "Der Heilige Koran (Quran.com)"), "قراءة واستماع وتفسير بواجهة سهلة.", "Lesen, Hören und Tafsir in einer einfachen Oberfläche."), "تفسير (tafsir.app)", "Tafsir (tafsir.app)"), "تفاسير كثيرة للقرآن في مكان واحد.", "Viele Korankommentare an einem Ort."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_de, "الإسلام سؤال وجواب", "Islam Q&A"), "إجابات مفصلة على أسئلة المسلمين.", "Ausführliche Antworten auf die Fragen der Muslime."), "دار الإفتاء المصرية", "Dar al-Ifta Ägypten"), "الفتاوى الرسمية في مصر.", "Die offiziellen Fatwas in Ägypten."), "الدرر السنية (الموسوعة الحديثية)", "Al-Durar al-Saniyya (Hadith-Enzyklopädie)"), "البحث في الأحاديث مع بيان درجتها.", "Hadithe mit ihrer Einstufung suchen."), "المكتبة الشاملة", "Al-Maktaba al-Schamila"), "آلاف الكتب الإسلامية للقراءة والبحث.", "Tausende islamische Bücher zum Lesen und Suchen."), "موقع mp3quran", "mp3quran"), "تلاوات مئات القراء بروايات مختلفة.", "Rezitationen von Hunderten Rezitatoren in verschiedenen Überlieferungen."), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_de, "مكتبة الإسكندرية", "Bibliotheca Alexandrina"), "مكتبة مصر الكبرى ومصادرها الرقمية.", "Ägyptens große Bibliothek und ihre digitalen Quellen."), "كل المواقع", "Alle Seiten"), "تعلّم وتعرّف", "Lernen und entdecken"), "موسوعة العلماء", "Gelehrten-Enzyklopädie"), "تراجم العلماء والدعاة وأعمالهم ومؤلفاتهم في مكان واحد، مع بحث سريع وتصنيف واضح.", "Biografien von Gelehrten und Predigern, ihre Werke und Bücher an einem Ort, mit schneller Suche und klaren Kategorien."), "افتح موسوعة العلماء", "Die Gelehrten-Enzyklopädie öffnen"), "انشر تؤجر", "Teilen und belohnt werden"), "شارك عبر واتساب", "Auf WhatsApp teilen"), "«الدال على الخير كفاعله»", "«Wer zum Guten führt, hat den Lohn dessen, der es tut»"), _defineProperty(_defineProperty(_de, "يوم  •  ختمتك", "Tag  •  deine Chatma"), "days  •  ختمتك", "Tage  •  deine Chatma"))
    },
    q = {
      en: [["^باقي (\\d+) آية على وردك اليوم$", "$1 verses left in today's wird"], ["^(\\d+) من (\\d+)$", "$1 of $2"], ["^(\\d+) آية$", "$1 verses"], ["^(?:days|يوم)\\s*•\\s*ختمتك$", "days  •  your khatma"], ["^(\\d+) verses left in your portion اليوم$", "$1 verses left in today's portion"]],
      id: [["^باقي (\\d+) آية على وردك اليوم$", "$1 ayat lagi di wird hari ini"], ["^(\\d+) من (\\d+)$", "$1 dari $2"], ["^(\\d+) آية$", "$1 ayat"], ["^يوم\\s*•\\s*ختمتك$", "Hari  •  khatma Anda"]],
      ur: [["^باقي (\\d+) آية على وردك اليوم$", "آج کے ورد میں $1 آیات باقی"], ["^(\\d+) من (\\d+)$", "$2 میں سے $1"], ["^(\\d+) آية$", "$1 آیات"], ["^يوم\\s*•\\s*ختمتك$", "دن  •  آپ کی ختم"]],
      tr: [["^باقي (\\d+) آية على وردك اليوم$", "Bugünkü virdinizde $1 ayet kaldı"], ["^(\\d+) من (\\d+)$", "$1 / $2"], ["^(\\d+) آية$", "$1 ayet"], ["^يوم\\s*•\\s*ختمتك$", "Gün  •  hatminiz"]],
      fr: [["^باقي (\\d+) آية على وردك اليوم$", "Il reste $1 versets dans votre wird du jour"], ["^(\\d+) من (\\d+)$", "$1 sur $2"], ["^(\\d+) آية$", "$1 versets"], ["^يوم\\s*•\\s*ختمتك$", "Jour  •  votre khatma"]],
      es: [["^باقي (\\d+) آية على وردك اليوم$", "Quedan $1 versículos en tu wird de hoy"], ["^(\\d+) من (\\d+)$", "$1 de $2"], ["^(\\d+) آية$", "$1 versículos"], ["^يوم\\s*•\\s*ختمتك$", "Día  •  tu jatma"]],
      de: [["^باقي (\\d+) آية على وردك اليوم$", "Heute bleiben $1 Verse in deinem Wird"], ["^(\\d+) من (\\d+)$", "$1 von $2"], ["^(\\d+) آية$", "$1 Verse"], ["^يوم\\s*•\\s*ختمتك$", "Tag  •  deine Chatma"]]
    },
    C = {
      ar: 1,
      en: 1,
      id: 1,
      ur: 1,
      tr: 1,
      fr: 1,
      es: 1,
      de: 1
    },
    u = [["ar", "العربية"], ["en", "English"], ["fr", "Français"], ["ur", "اردو"], ["id", "Indonesia"], ["tr", "Türkçe"], ["es", "Español"], ["hi", "हिन्दी"], ["bn", "বাংলা"], ["pt", "Português"], ["ru", "Русский"], ["ja", "日本語"], ["zh", "中文"], ["de", "Deutsch"], ["sw", "Kiswahili"], ["fa", "فارسی"]];
  function o() {
    try {
      var a = localStorage.getItem("lg");
      if (a && _typeof(u) < "u" && u.some(function (e) {
        return e[0] === a;
      })) return a;
    } catch (_unused) {}
    return "ar";
  }
  function f(a) {
    var e = o();
    if (e === "ar") return d[a] && d[a].ar || "";
    try {
      var r = L(a);
      if (r) return r;
    } catch (_unused2) {}
    return d[a] && (d[a][e] || d[a].en) || "";
  }
  function T() {
    try {
      if ((typeof I === "undefined" ? "undefined" : _typeof(I)) > "u") return;
      for (var a in d) for (var e in d[a]) e !== "ar" && I[e] && !I[e][a] && (I[e][a] = d[a][e]);
    } catch (_unused3) {}
  }
  function _(a) {
    return a === "ar" || a === "ur" || a === "fa";
  }
  function y() {
    var a = document.getElementById("mxchips");
    if (a) for (var e = a.querySelectorAll("button"), r = 0; r < e.length; r++) {
      var n = e[r],
        t = j[n.getAttribute("data-sec")];
      if (t) {
        var s = f(t);
        if (s) {
          var i = (n.textContent || "").replace(/[\u200b-\u200f]/g, "").trim();
          i !== s && (n.textContent = s + "​");
        }
      }
    }
  }
  function v() {
    var a = o();
    try {
      document.documentElement.lang !== a && (document.documentElement.lang = a);
      var e = _(a) ? "rtl" : "ltr";
      document.documentElement.dir !== e && (document.documentElement.dir = e);
    } catch (_unused4) {}
    window.jqLang = a;
  }
  function k() {
    var a = document.getElementById("jqlangT");
    a && (a.textContent = f("langT"));
    var e = document.getElementById("jqlangX");
    e && (e.textContent = f("langClose"));
    var r = f("langBtn"),
      n = document.getElementById("si_lg");
    if (n && r) {
      if (n.textContent = "", window.__jqSiSvg) try {
        n.appendChild(window.__jqSiSvg);
      } catch (_unused5) {}
      n.appendChild(document.createTextNode(" " + r)), n.setAttribute("aria-label", r), n.title = r;
    }
    var t = document.getElementById("jqlangG");
    if (t) for (var s = o(), i = 0; i < t.children.length; i++) {
      var l = t.children[i];
      l.className = l.getAttribute("data-l") === s ? "on" : "";
    }
  }
  function b() {
    var a = o(),
      e = E[a];
    if (e) {
      var r = document.getElementById("home");
      if (r) for (var n = {
          vod: 1,
          vodsrc: 1,
          dm_t: 1
        }, t = q[a] || [], s = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), i; i = s.nextNode();) {
        var l = i.parentElement;
        if (l) {
          var S = l.id || (l.parentElement ? l.parentElement.id : "");
          if (!n[S]) {
            var Q = i.nodeValue;
            i.__ar === void 0 && (i.__ar = Q);
            var p = (i.__ar || "").replace(/[​-‏﻿]/g, "").trim();
            if (p) {
              if (a === "ar") {
                i.nodeValue !== i.__ar && (i.nodeValue = i.__ar);
                continue;
              }
              var m = e[p];
              if (m === void 0) for (var g = 0; g < t.length; g++) {
                var z = new RegExp(t[g][0]);
                if (z.test(p)) {
                  m = p.replace(z, t[g][1]);
                  break;
                }
              }
              m !== void 0 && i.nodeValue !== m && (i.nodeValue = m);
            }
          }
        }
      }
    }
  }
  function c() {
    v();
    try {
      if ((typeof LG === "undefined" ? "undefined" : _typeof(LG)) > "u" || LG !== o() || !window.__jqSL && o() !== "ar") {
        var a = document.getElementById("foot"),
          e = [];
        if (a) for (var r = a.children, n = 1; n < r.length; n++) e.push(r[n].cloneNode(!0));
        if (setLang(o()), window.__jqSL = 1, e.length && a) for (var t = 0; t < e.length; t++) a.appendChild(e[t]);
      }
    } catch (_unused6) {}
    y(), k();
  }
  function B(a) {
    a || (a = "ar");
    try {
      localStorage.setItem("lg", a);
    } catch (_unused7) {}
    try {
      window.jqLang = a;
    } catch (_unused8) {}
    c(), setTimeout(c, 120), setTimeout(c, 600);
  }
  function A() {
    var a = document.getElementById("jqlangG");
    if (a && !a.children.length) {
      for (var e = 0; e < u.length; e++) if (C[u[e][0]]) {
        var r = document.createElement("button");
        r.type = "button", r.setAttribute("data-l", u[e][0]), r.setAttribute("lang", u[e][0]), r.textContent = u[e][1], r.onclick = function () {
          B(this.getAttribute("data-l")), h(0);
        }, a.appendChild(r);
      }
    }
    var n = document.getElementById("si_lg");
    if (n) {
      n.__jq191 || (n.__jq191 = 1, n.onclick = function (s) {
        return s && s.preventDefault(), h(1), !1;
      });
      var t = n.querySelector("svg");
      t && !window.__jqSiSvg && (window.__jqSiSvg = t);
    }
  }
  function h(a) {
    var e = document.getElementById("jqlang");
    if (e) {
      A(), k(), e.className = a ? "on" : "", document.documentElement.style.overflow = a ? "hidden" : "";
      try {
        if (a) e.querySelector("button").focus();else {
          var r = document.getElementById("si_lg");
          r && r.focus();
        }
      } catch (_unused9) {}
    }
  }
  window.jqLangOpen = h, document.addEventListener("click", function (a) {
    var e = document.getElementById("jqlang");
    e && e.className === "on" && a.target === e && h(0);
  }), document.addEventListener("keydown", function (a) {
    a.key === "Escape" && h(0);
  });
  function w() {
    T(), A(), c();
    try {
      b();
      var a = document.getElementById("jqpreC");
      a && a.parentNode && a.parentNode.removeChild(a), document.documentElement.className = document.documentElement.className.replace(/\s*jqp/g, "");
    } catch (_unused0) {}
    [150, 500, 1200, 2500, 4500].forEach(function (n) {
      setTimeout(function () {
        A(), c();
      }, n);
    });
    try {
      var e = new MutationObserver(function () {
          y(), v(), b(), k();
        }),
        r = document.getElementById("mxchips");
      r && e.observe(r, {
        childList: !0,
        subtree: !0,
        characterData: !0
      });
    } catch (_unused1) {}
    setInterval(function () {
      v(), y(), b();
    }, 1200);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", w) : w();
})();