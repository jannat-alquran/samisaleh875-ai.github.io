/* كبسولة «إذاعة القرآن الكريم» + كبسولة «كل روابطي»
   قائمة إذاعات وقرّاء — كل بث هنا فُحص وشُغِّل فعليًا قبل إدراجه:
   200 · audio/mpeg · frame sync FF FB · https · شغّال في المتصفح.
   إذاعة القرآن الكريم من القاهرة أول واحدة دايمًا، فوق البحث. */
(function () {
  'use strict';
  /* أسماء المحطات والقرّاء بالحروف اللاتينية — تظهر في وضع الإنجليزي فقط */
  var EN = {"إذاعة القرآن الكريم من القاهرة": "Quran Radio from Cairo","تفسير القرآن الكريم": "Quran Tafsir Radio","المختصر في تفسير القرآن الكريم": "Al-Mukhtasar Tafsir Radio","أذكار الصباح": "Morning Adhkar","أذكار المساء": "Evening Adhkar","الرقية الشرعية": "Ruqyah","آيات السكينة": "Verses of Tranquility","إبراهيم الأخضر": "Ibrahim Al-Akhdar","ابراهيم الدوسري": "Ibrahim Al-Dosari","أبو بكر الشاطري": "Abu Bakr Al-Shatri","أحمد الحواشي": "Ahmad Al-Hawashi","أحمد العجمي": "Ahmad Al-Ajmi","أحمد خضر الطرابلسي": "Ahmad Khader Al-Tarabulsi","أحمد خليل شاهين": "Ahmad Khalil Shaheen","أحمد ديبان": "Ahmad Deban","أحمد صابر": "Ahmad Saber","أحمد طالب بن حميد": "Ahmad Talib bin Hameed","أحمد عامر": "Ahmad Amer","أحمد نعينع": "Ahmad Nuaina","إدريس أبكر": "Idrees Abkar","أكرم العلاقمي": "Akram Al-Alaqmi","الدوكالي محمد العالم": "Al-Dokali Muhammad Al-Alim","الزين محمد أحمد": "Al-Zain Muhammad Ahmad","العيون الكوشي": "Al-Ayoun Al-Koshi","الفاتح محمد الزبير": "Al-Fateh Muhammad Al-Zubair","القارئ ياسين": "Al-Qari Yassin","بدر التركي": "Bader Al-Turki","بندر بليلة": "Bandar Balilah","توفيق الصايغ": "Tawfiq Al-Sayegh","جمال شاكر عبد الله": "Jamal Shaker Abdullah","جمعان العصيمي": "Jumaan Al-Osaimi","حاتم فريد الواعر": "Hatem Fareed Al-Waer","خالد الجليل": "Khalid Al-Jaleel","خالد القحطاني": "Khalid Al-Qahtani","خالد المهنا": "Khalid Al-Muhanna","خالد عبدالكافي": "Khalid Abdul-Kafi","خليفة الطنيجي": "Khalifa Al-Tunaiji","زكي داغستاني": "Zaki Daghistani","سعد الغامدي": "Saad Al-Ghamdi","سعود الشريم": "Saud Al-Shuraim","سهل ياسين": "Sahl Yassin","سيد رمضان": "Sayed Ramadan","شيرزاد عبد الرحمن طاهر": "Sherzad Abdulrahman Taher","صابر عبدالحكم": "Saber Abdulhakam","صالح الهبدان": "Saleh Al-Habdan","صلاح البدير": "Salah Al-Budair","صلاح الهاشم": "Salah Al-Hashim","صلاح بو خاطر": "Salah Bu Khatir","طارق عبد الغني دعوب": "Tareq Abdulghani Daawoub","عادل الكلباني": "Adel Al-Khalbany","عادل ريان": "Adel Rayyan","عبد البارئ الثبيتي": "Abdulbari Al-Thubaiti","عبد البارئ محمد": "Abdulbari Muhammad","عبد الباسط عبدالصمد": "Abdulbasit Abdulsamad","عبد الرحمن السديس": "Abdulrahman Al-Sudais","عبد الرحمن الشحات": "Abdulrahman Al-Shahhat","عبد الرحمن الماجد": "Abdulrahman Al-Majed","عبد الرشيد صوفي": "Abdulrashid Sufi","عبد العزيز الأحمد": "Abdulaziz Al-Ahmad","عبد العزيز سحيم": "Abdulaziz Suhaim","عبد الله البعيجان": "Abdullah Al-Buijan","عبد الله الخلف": "Abdullah Al-Khalaf","عبد الله الكندري": "Abdullah Al-Kandari","عبد الله المطرود": "Abdullah Al-Matroud","عبد الله الموسى": "Abdullah Al-Mousa","عبد الله بصفر": "Abdullah Basfar","عبد الله خياط": "Abdullah Khayyat","عبد الله عواد الجهني": "Abdullah Awad Al-Juhani","عبد المحسن الحارثي": "Abdulmohsin Al-Harthi","عبد المحسن العبيكان": "Abdulmohsin Al-Obaikan","عبد المحسن القاسم": "Abdulmohsin Al-Qasim","عبد الهادي أحمد كناكري": "Abdulhadi Ahmad Kanakri","عبد الودود حنيف": "Abdulwadood Haneef","علي بن عبد الرحمن الحذيفي": "Ali bin Abdulrahman Al-Huthaifi","علي جابر": "Ali Jaber","علي حجاج السويسي": "Ali Hajjaj Al-Suwaisi","عماد زهير حافظ": "Emad Zuhair Hafez","عمر القزابري": "Omar Al-Qazabri","فارس عباد": "Fares Abbad","ماجد الزامل": "Majed Al-Zamil","ماهر المعيقلي": "Maher Al-Muaiqly","ماهر شخاشيرو": "Maher Shakhashiro","محمد الأمين قنيوة": "Muhammad Al-Amin Qaniwa","محمد الطبلاوي": "Muhammad Al-Tablawi","محمد اللحيدان": "Muhammad Al-Luhaidan","محمد أيوب": "Muhammad Ayyub","محمد جبريل": "Muhammad Jibreel","محمد رشاد الشريف": "Muhammad Rashad Al-Sharif","محمد صالح عالم شاه": "Muhammad Saleh Alam Shah","محمد صديق المنشاوي": "Muhammad Siddiq Al-Minshawi","محمد عبدالحكيم سعيد العبد الله": "Muhammad Abdulhakim Saeed Al-Abdullah","محمد عبدالكريم": "Muhammad Abdulkarim","محمد عثمان خان": "Muhammad Uthman Khan","محمود الرفاعي": "Mahmoud Al-Rifai","محمود الشيمي": "Mahmoud Al-Shaimy","محمود خليل الحصري": "Mahmoud Khalil Al-Husary","محمود علي البنا": "Mahmoud Ali Al-Banna","مشاري العفاسي": "Mishary Al-Afasy","مصطفى إسماعيل": "Mustafa Ismail","مصطفى اللاهوني": "Mustafa Al-Lahoni","مصطفى رعد العزاوي": "Mustafa Raad Al-Azzawi","معيض الحارثي": "Moeedh Al-Harthi","موسى بلال": "Musa Bilal","ناصر العصفور": "Nasser Al-Asfour","ناصر القطامي": "Nasser Al-Qatami","ناصر الماجد": "Nasser Al-Majed","نبيل الرفاعي": "Nabil Al-Rifai","نعمة الحسان": "Nimah Al-Hassan","هاني الرفاعي": "Hani Al-Rifai","هزاع البلوشي": "Hazza Al-Balushi","هيثم الجدعاني": "Haitham Al-Jadani","وليد النائحي": "Waleed Al-Naehi","ياسر الدوسري": "Yasser Al-Dosari","ياسر القرشي": "Yasser Al-Qurashi","ياسر المزروعي": "Yasser Al-Mazrouei","يحيى حوا": "Yahya Hawwa","يوسف الشويعي": "Yousef Al-Shuwaie","يوسف بن نوح أحمد": "Yousef bin Noah Ahmad"};
  var enName = function (n) { return EN[n] || n; };
  var CAIRO = { n: 'إذاعة القرآن الكريم من القاهرة', u: 'https://stream.zeno.fm/tv0x28xvyc9uv' };
  var RADIOS = [
    {
        "n": "تفسير القرآن الكريم",
        "u": "https://backup.qurango.net/radio/tafseer"
    },
    {
        "n": "المختصر في تفسير القرآن الكريم",
        "u": "https://backup.qurango.net/radio/mukhtasartafsir"
    },
    {
        "n": "أذكار الصباح",
        "u": "https://backup.qurango.net/radio/athkar_sabah"
    },
    {
        "n": "أذكار المساء",
        "u": "https://backup.qurango.net/radio/athkar_masa"
    },
    {
        "n": "الرقية الشرعية",
        "u": "https://backup.qurango.net/radio/roqiah"
    },
    {
        "n": "آيات السكينة",
        "u": "https://backup.qurango.net/radio/sakeenah"
    }
];
  var QURRA = [
    {
        "n": "إبراهيم الأخضر",
        "u": "https://backup.qurango.net/radio/ibrahim_alakdar"
    },
    {
        "n": "ابراهيم الدوسري",
        "u": "https://backup.qurango.net/radio/ibrahim_aldosari"
    },
    {
        "n": "أبو بكر الشاطري",
        "u": "https://backup.qurango.net/radio/shaik_abu_bakr_al_shatri"
    },
    {
        "n": "أحمد الحواشي",
        "u": "https://backup.qurango.net/radio/ahmad_alhawashi"
    },
    {
        "n": "أحمد العجمي",
        "u": "https://backup.qurango.net/radio/ahmad_alajmy"
    },
    {
        "n": "أحمد خضر الطرابلسي",
        "u": "https://backup.qurango.net/radio/ahmad_khader_altarabulsi"
    },
    {
        "n": "أحمد خليل شاهين",
        "u": "https://backup.qurango.net/radio/ahmad_shaheen"
    },
    {
        "n": "أحمد ديبان",
        "u": "https://backup.qurango.net/radio/ahmad_deban"
    },
    {
        "n": "أحمد صابر",
        "u": "https://backup.qurango.net/radio/ahmad_saber"
    },
    {
        "n": "أحمد طالب بن حميد",
        "u": "https://backup.qurango.net/radio/a_binhameed"
    },
    {
        "n": "أحمد عامر",
        "u": "https://backup.qurango.net/radio/ahmed_amer"
    },
    {
        "n": "أحمد نعينع",
        "u": "https://backup.qurango.net/radio/ahmad_nauina"
    },
    {
        "n": "إدريس أبكر",
        "u": "https://backup.qurango.net/radio/idrees_abkr"
    },
    {
        "n": "أكرم العلاقمي",
        "u": "https://backup.qurango.net/radio/akram_alalaqmi"
    },
    {
        "n": "الدوكالي محمد العالم",
        "u": "https://backup.qurango.net/radio/addokali_mohammad_alalim"
    },
    {
        "n": "الزين محمد أحمد",
        "u": "https://backup.qurango.net/radio/alzain_mohammad_ahmad"
    },
    {
        "n": "العيون الكوشي",
        "u": "https://backup.qurango.net/radio/aloyoon_alkoshi"
    },
    {
        "n": "الفاتح محمد الزبير",
        "u": "https://backup.qurango.net/radio/alfateh_alzubair"
    },
    {
        "n": "القارئ ياسين",
        "u": "https://backup.qurango.net/radio/alqaria_yassen"
    },
    {
        "n": "بدر التركي",
        "u": "https://backup.qurango.net/radio/bader"
    },
    {
        "n": "بندر بليلة",
        "u": "https://backup.qurango.net/radio/bandar_balilah"
    },
    {
        "n": "توفيق الصايغ",
        "u": "https://backup.qurango.net/radio/tawfeeq_assayegh"
    },
    {
        "n": "جمال شاكر عبد الله",
        "u": "https://backup.qurango.net/radio/jamal_shaker_abdullah"
    },
    {
        "n": "جمعان العصيمي",
        "u": "https://backup.qurango.net/radio/jamaan_alosaimi"
    },
    {
        "n": "حاتم فريد الواعر",
        "u": "https://backup.qurango.net/radio/hatem_fareed_alwaer"
    },
    {
        "n": "خالد الجليل",
        "u": "https://backup.qurango.net/radio/khalid_aljileel"
    },
    {
        "n": "خالد القحطاني",
        "u": "https://backup.qurango.net/radio/khaled_alqahtani"
    },
    {
        "n": "خالد المهنا",
        "u": "https://backup.qurango.net/radio/khalid_almohana"
    },
    {
        "n": "خالد عبدالكافي",
        "u": "https://backup.qurango.net/radio/khalid_abdulkafi"
    },
    {
        "n": "خليفة الطنيجي",
        "u": "https://backup.qurango.net/radio/khalifa_altunaiji"
    },
    {
        "n": "زكي داغستاني",
        "u": "https://backup.qurango.net/radio/zaki_daghistani"
    },
    {
        "n": "سعد الغامدي",
        "u": "https://backup.qurango.net/radio/saad_alghamdi"
    },
    {
        "n": "سعود الشريم",
        "u": "https://backup.qurango.net/radio/saud_alshuraim"
    },
    {
        "n": "سهل ياسين",
        "u": "https://backup.qurango.net/radio/sahl_yassin"
    },
    {
        "n": "سيد رمضان",
        "u": "https://backup.qurango.net/radio/sayeed_ramadan"
    },
    {
        "n": "شيرزاد عبد الرحمن طاهر",
        "u": "https://backup.qurango.net/radio/shirazad_taher"
    },
    {
        "n": "صابر عبدالحكم",
        "u": "https://backup.qurango.net/radio/saber_abdulhakm"
    },
    {
        "n": "صالح الهبدان",
        "u": "https://backup.qurango.net/radio/saleh_alhabdan"
    },
    {
        "n": "صلاح البدير",
        "u": "https://backup.qurango.net/radio/salah_albudair"
    },
    {
        "n": "صلاح الهاشم",
        "u": "https://backup.qurango.net/radio/salah_alhashim"
    },
    {
        "n": "صلاح بو خاطر",
        "u": "https://backup.qurango.net/radio/slaah_bukhatir"
    },
    {
        "n": "طارق عبد الغني دعوب",
        "u": "https://backup.qurango.net/radio/tareq_abdulgani_daawob"
    },
    {
        "n": "عادل الكلباني",
        "u": "https://backup.qurango.net/radio/adel_alkhalbany"
    },
    {
        "n": "عادل ريان",
        "u": "https://backup.qurango.net/radio/adel_ryyan"
    },
    {
        "n": "عبد البارئ الثبيتي",
        "u": "https://backup.qurango.net/radio/abdelbari_altoubayti"
    },
    {
        "n": "عبد البارئ محمد",
        "u": "https://backup.qurango.net/radio/abdulbari_mohammad"
    },
    {
        "n": "عبد الباسط عبدالصمد",
        "u": "https://backup.qurango.net/radio/abdulbasit_abdulsamad"
    },
    {
        "n": "عبد الرحمن السديس",
        "u": "https://backup.qurango.net/radio/abdulrahman_alsudaes"
    },
    {
        "n": "عبد الرحمن الشحات",
        "u": "https://backup.qurango.net/radio/a_alshahhat"
    },
    {
        "n": "عبد الرحمن الماجد",
        "u": "https://backup.qurango.net/radio/abdulrahman_almajed"
    },
    {
        "n": "عبد الرشيد صوفي",
        "u": "https://backup.qurango.net/radio/abdulrasheed_soufi_khalaf"
    },
    {
        "n": "عبد العزيز الأحمد",
        "u": "https://backup.qurango.net/radio/abdul_aziz_alahmad"
    },
    {
        "n": "عبد العزيز سحيم",
        "u": "https://backup.qurango.net/radio/a_sheim"
    },
    {
        "n": "عبد الله البعيجان",
        "u": "https://backup.qurango.net/radio/buajan"
    },
    {
        "n": "عبد الله الخلف",
        "u": "https://backup.qurango.net/radio/abdullah_alkhalaf"
    },
    {
        "n": "عبد الله الكندري",
        "u": "https://backup.qurango.net/radio/abdullah_alkandari"
    },
    {
        "n": "عبد الله المطرود",
        "u": "https://backup.qurango.net/radio/abdullah_almattrod"
    },
    {
        "n": "عبد الله الموسى",
        "u": "https://backup.qurango.net/radio/abdullah_almousa"
    },
    {
        "n": "عبد الله بصفر",
        "u": "https://backup.qurango.net/radio/abdullah_basfer"
    },
    {
        "n": "عبد الله خياط",
        "u": "https://backup.qurango.net/radio/abdullah_khayyat"
    },
    {
        "n": "عبد الله عواد الجهني",
        "u": "https://backup.qurango.net/radio/abdullah_aljohany"
    },
    {
        "n": "عبد المحسن الحارثي",
        "u": "https://backup.qurango.net/radio/abdulmohsin_alharthy"
    },
    {
        "n": "عبد المحسن العبيكان",
        "u": "https://backup.qurango.net/radio/abdulmohsin_alobaikan"
    },
    {
        "n": "عبد المحسن القاسم",
        "u": "https://backup.qurango.net/radio/abdulmohsen_alqasim"
    },
    {
        "n": "عبد الهادي أحمد كناكري",
        "u": "https://backup.qurango.net/radio/abdulhadi_kanakeri"
    },
    {
        "n": "عبد الودود حنيف",
        "u": "https://backup.qurango.net/radio/abdulwadood_haneef"
    },
    {
        "n": "علي بن عبد الرحمن الحذيفي",
        "u": "https://backup.qurango.net/radio/ali_alhuthaifi"
    },
    {
        "n": "علي جابر",
        "u": "https://backup.qurango.net/radio/ali_jaber"
    },
    {
        "n": "علي حجاج السويسي",
        "u": "https://backup.qurango.net/radio/ali_hajjaj_alsouasi"
    },
    {
        "n": "عماد زهير حافظ",
        "u": "https://backup.qurango.net/radio/emad_hafez"
    },
    {
        "n": "عمر القزابري",
        "u": "https://backup.qurango.net/radio/omar_alqazabri"
    },
    {
        "n": "فارس عباد",
        "u": "https://backup.qurango.net/radio/fares_abbad"
    },
    {
        "n": "ماجد الزامل",
        "u": "https://backup.qurango.net/radio/majed_alzamel"
    },
    {
        "n": "ماهر المعيقلي",
        "u": "https://backup.qurango.net/radio/maher"
    },
    {
        "n": "ماهر شخاشيرو",
        "u": "https://backup.qurango.net/radio/maher_shakhashero"
    },
    {
        "n": "محمد الأمين قنيوة",
        "u": "https://backup.qurango.net/radio/qeniwa"
    },
    {
        "n": "محمد الطبلاوي",
        "u": "https://backup.qurango.net/radio/mohammad_altablaway"
    },
    {
        "n": "محمد اللحيدان",
        "u": "https://backup.qurango.net/radio/mohammed_allohaidan"
    },
    {
        "n": "محمد أيوب",
        "u": "https://backup.qurango.net/radio/mohammed_ayyub"
    },
    {
        "n": "محمد جبريل",
        "u": "https://backup.qurango.net/radio/mohammed_jibreel"
    },
    {
        "n": "محمد رشاد الشريف",
        "u": "https://backup.qurango.net/radio/mohammad_rashad_alshareef"
    },
    {
        "n": "محمد صالح عالم شاه",
        "u": "https://backup.qurango.net/radio/mohammad_saleh_alim_shah"
    },
    {
        "n": "محمد صديق المنشاوي",
        "u": "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi"
    },
    {
        "n": "محمد عبدالحكيم سعيد العبد الله",
        "u": "https://backup.qurango.net/radio/mohammad_alabdullah_albizi"
    },
    {
        "n": "محمد عبدالكريم",
        "u": "https://backup.qurango.net/radio/mohammad_abdullkarem"
    },
    {
        "n": "محمد عثمان خان",
        "u": "https://backup.qurango.net/radio/mohammed_osman_khan"
    },
    {
        "n": "محمود الرفاعي",
        "u": "https://backup.qurango.net/radio/mahmood_al_rifai"
    },
    {
        "n": "محمود الشيمي",
        "u": "https://backup.qurango.net/radio/mahmood_alsheimy"
    },
    {
        "n": "محمود خليل الحصري",
        "u": "https://backup.qurango.net/radio/mahmoud_khalil_alhussary"
    },
    {
        "n": "محمود علي البنا",
        "u": "https://backup.qurango.net/radio/mahmoud_ali__albanna"
    },
    {
        "n": "مشاري العفاسي",
        "u": "https://backup.qurango.net/radio/mishary_alafasi"
    },
    {
        "n": "مصطفى إسماعيل",
        "u": "https://backup.qurango.net/radio/mustafa_ismail"
    },
    {
        "n": "مصطفى اللاهوني",
        "u": "https://backup.qurango.net/radio/mustafa_allahoni"
    },
    {
        "n": "مصطفى رعد العزاوي",
        "u": "https://backup.qurango.net/radio/mustafa_raad_alazawy"
    },
    {
        "n": "معيض الحارثي",
        "u": "https://backup.qurango.net/radio/moeedh_alharthi"
    },
    {
        "n": "موسى بلال",
        "u": "https://backup.qurango.net/radio/mousa_bilal"
    },
    {
        "n": "ناصر العصفور",
        "u": "https://backup.qurango.net/radio/nasser_alosfor"
    },
    {
        "n": "ناصر القطامي",
        "u": "https://backup.qurango.net/radio/nasser_alqatami"
    },
    {
        "n": "ناصر الماجد",
        "u": "https://backup.qurango.net/radio/nasser_almajed"
    },
    {
        "n": "نبيل الرفاعي",
        "u": "https://backup.qurango.net/radio/nabil_al_rifay"
    },
    {
        "n": "نعمة الحسان",
        "u": "https://backup.qurango.net/radio/neamah_alhassan"
    },
    {
        "n": "هاني الرفاعي",
        "u": "https://backup.qurango.net/radio/hani_arrifai"
    },
    {
        "n": "هزاع البلوشي",
        "u": "https://backup.qurango.net/radio/hazza"
    },
    {
        "n": "هيثم الجدعاني",
        "u": "https://backup.qurango.net/radio/hitham_aljadani"
    },
    {
        "n": "وليد النائحي",
        "u": "https://backup.qurango.net/radio/waleed_alnaehi"
    },
    {
        "n": "ياسر الدوسري",
        "u": "https://backup.qurango.net/radio/yasser_aldosari"
    },
    {
        "n": "ياسر القرشي",
        "u": "https://backup.qurango.net/radio/yasser_alqurashi"
    },
    {
        "n": "ياسر المزروعي",
        "u": "https://backup.qurango.net/radio/yasser_almazroyee"
    },
    {
        "n": "يحيى حوا",
        "u": "https://backup.qurango.net/radio/yahya_hawwa"
    },
    {
        "n": "يوسف الشويعي",
        "u": "https://backup.qurango.net/radio/yousef_alshoaey"
    },
    {
        "n": "يوسف بن نوح أحمد",
        "u": "https://backup.qurango.net/radio/yousef_bin_noah_ahmad"
    }
];
  var SRC = 'https://mp3quran.net/api/v3/radios';
  var T = function (k, v) { return window.QI ? QI.t(k, v) : k; };
  var L = function (a, e) { return (window.QI && QI.lang && QI.lang !== 'ar') ? e : a; };
  var CHUNK = 24;
  var box = document.createElement('div');
  /* ===== أيقونات SVG مضمّنة — صفر إيموجي وصفر خط أيقونات ===== */
  var IC = {
    play: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.4v13.2L19 12z" fill="currentColor"/></svg>',
    pause: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/></svg>',
    close: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
    minus: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 12h11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    plus: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5v11M6.5 12h11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    arrow: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16L16 8M9.4 8H16v6.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    radio: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5a10 10 0 010 5M7.2 7a14 14 0 010 10M20 9.5a10 10 0 000 5M16.8 7a14 14 0 000 10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/></svg>',
    vol: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.4 8.6a5 5 0 010 6.8M18 6.2a8.6 8.6 0 010 11.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    volLow: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.4 8.6a5 5 0 010 6.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    volMute: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.6 9.4l4.8 5.2M20.4 9.4l-4.8 5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  box.className = 'pills';
  box.innerHTML =
    '<button class="radio-pill" type="button" id="radioBtn"><span class="play" aria-hidden="true">' + IC.play + '</span><span>' + T('radio') + '</span></button>' +
    '<div class="rsheet" id="rSheet" hidden><div class="rpanel">' +
      '<div class="rhead">' +
        '<span class="rTitles"><b>' + L('الإذاعة', 'Radio') + '</b></span>' +
        '<span class="rIcon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9.5a10 10 0 010 5"/><path d="M7.2 7a14 14 0 010 10"/><circle cx="13.5" cy="12" r="2.6"/><path d="M16.8 7a14 14 0 010 10"/><path d="M20 9.5a10 10 0 010 5"/></svg></span>' +
        '<button class="rx" id="rClose" aria-label="إغلاق">' + IC.close + '</button>' +
      '</div>' +
      '<div class="rbody" id="rBody">' +
      '<audio id="rAudio" preload="none"></audio>' +
      '<h2 class="rh2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.6" y="8.2" width="18.8" height="12.2" rx="2.2"/><circle cx="8.2" cy="14.3" r="2.9"/><path d="M14.4 12.4h4.2M14.4 16.2h4.2"/><path d="M15.9 8.2 19.4 3.6"/></svg><span>' + L('البث الصوتي المباشر', 'Live audio') + '</span></h2>' +
      '<p class="rstat" id="rStat"></p>' +
      '<div class="rpin" id="rPin"></div>' +
      '<input class="rsearch" id="rSearch" type="search" inputmode="search" autocomplete="off" placeholder="' + L('اكتب أول حروف اسم الشيخ…', 'Type the first letters of the name…') + '">' +
      '<div class="rlist" id="rList"></div>' +
      '<button class="rmore" type="button" id="rMore" hidden>' + L('عرض المزيد', 'Show more') + '</button>' +
      '<p class="rnote">' + L('بث مباشر من mp3quran.net — جميع الإذاعات والقرّاء هنا متحقَّقون ويعملون.', 'Live streams from mp3quran.net, every one checked and working.') +
        ' <a href="' + SRC + '" target="_blank" rel="noopener">mp3quran.net</a></p>' +
      '</div>' +
      '<div class="rbar" id="rBar">' +
        '<input class="rbVol" id="rbVol" type="range" min="0" max="100" step="5" value="100" aria-label="' + L('مستوى الصوت', 'Volume') + '">' +
        '<div class="rbMeta"><b id="rbName">' + L('اختر محطة', 'Pick a station') + '</b><span id="rbStat">' + L('متوقف', 'Stopped') + '</span></div>' +
        '<button class="rbMute" id="rbMute" type="button" aria-label="' + L('كتم الصوت', 'Mute') + '">' + IC.vol + '</button>' +
        '<button class="rbPlay" id="rbPlay" type="button" aria-label="' + L('تشغيل/إيقاف', 'Play/Stop') + '"><span id="rbI">' + IC.play + '</span></button>' +
        '<button class="rbClose" id="rbClose" type="button" aria-label="' + L('إغلاق', 'Close') + '">' + IC.close + '</button>' +
      '</div>' +
    '</div></div>';
  var RIGHTS = { ar: '\u00A9 \u0662\u0660\u0662\u0666 \u0633\u0627\u0645\u064A \u0635\u0627\u0644\u062D \u2014 \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629',
    en: '\u00A9 2026 Sami Saleh \u2014 All rights reserved.' };
  var lg = (window.QI && QI.lang) || 'ar';
  var own = document.getElementById('ownerLine');
  if (own) { own.textContent = RIGHTS[lg] || RIGHTS.en; own.setAttribute('dir', lg === 'ar' || lg === 'ur' ? 'rtl' : 'ltr'); }
  var anchor = document.getElementById('installSec') || document.querySelector('footer.foot');
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
  else document.body.appendChild(box);

  function norm(s) {
    return (s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647').replace(/\s+/g, ' ').trim();
  }
  var ITEMS = [{ n: CAIRO.n, u: CAIRO.u, k: 1 }]
    .concat(RADIOS.map(function (r) { return { n: r.n, u: r.u, k: 1 }; }))
    .concat(QURRA.map(function (r) { return { n: r.n, u: r.u, k: 0 }; }));
  ITEMS.forEach(function (it) { it.s = norm(it.n); it.e = enName(it.n); it.se = norm(it.e).toLowerCase(); });

  var sh = box.querySelector('#rSheet');
  var au = box.querySelector('#rAudio');
  var stat = box.querySelector('#rStat');
  var pin = box.querySelector('#rPin');
  var list = box.querySelector('#rList');
  var more = box.querySelector('#rMore');
  var search = box.querySelector('#rSearch');
  var cur = -1, view = [], shown = 0, timer = 0;
  var rbPlay = box.querySelector('#rbPlay'), rbI = box.querySelector('#rbI');
  var rbName = box.querySelector('#rbName'), rbStat = box.querySelector('#rbStat');
  var rbMute = box.querySelector('#rbMute'), rbVol = box.querySelector('#rbVol'), rbClose = box.querySelector('#rbClose');
  function paintMute() {
    if (!rbMute) return;
    var lvl = au.muted ? 0 : au.volume;
    rbMute.innerHTML = lvl <= 0 ? IC.volMute : (lvl < 0.5 ? IC.volLow : IC.vol);
  }
  function setPlay(playing) {
    if (rbI) rbI.innerHTML = playing ? IC.pause : IC.play;
    if (rbPlay) rbPlay.classList.toggle('on', !!playing);
    if (rbStat) rbStat.textContent = playing ? L('يُبثّ الآن', 'Playing') : L('متوقف', 'Stopped');
    var hb2 = document.getElementById('btnRadio');
    if (hb2) hb2.classList.toggle('on', !!playing);
    /* علامة المحطة الشغالة في الصفوف: ▶ تصبح ⏸ */
    [].forEach.call(box.querySelectorAll('.rrow'), function (r) {
      var on = cur >= 0 && r.getAttribute('data-u') === ITEMS[cur].u;
      r.classList.toggle('on', on);
      var g = r.querySelector('.rgo');
      if (g) g.innerHTML = (on && playing) ? IC.pause : IC.play;
    });
  }

  function say(msg) { stat.textContent = msg; }
  function rowHTML(it, isPin) {
    var on = (cur >= 0 && ITEMS[cur].u === it.u) ? ' on' : '';
    return '<button class="rrow' + (isPin ? ' pin' : '') + on + '" type="button" data-u="' + it.u + '">' +
      '<span class="rnm">' + L(it.n, it.e) + '</span><span class="rb">' + L('بث مباشر', 'Live') + '</span><span class="rgo">' + (on ? IC.pause : IC.play) + '</span></button>';
  }
  var paintedLang = (window.QI && QI.lang) || 'ar';
  function paint() {
    paintedLang = (window.QI && QI.lang) || 'ar';
    shown = Math.min(CHUNK, view.length);
    list.innerHTML = view.slice(0, shown).map(function (it) { return rowHTML(it, 0); }).join('');
    more.hidden = shown >= view.length;
  }
  var REST = ITEMS.slice(1);
  function filter() {
    var q = norm(search.value);
    var ql = (search.value || '').toLowerCase().trim();
    view = q ? REST.filter(function (it) { return it.s.indexOf(q) >= 0 || (ql && it.se.indexOf(ql) >= 0); })
             : REST.filter(function (it) { return it.k === 1; }).concat(REST.filter(function (it) { return it.k === 0; }));
    paint();
    if (!q) list.scrollTop = 0;
  }
  function pick(u) {
    var i = -1;
    for (var k = 0; k < ITEMS.length; k++) { if (ITEMS[k].u === u) { i = k; break; } }
    if (i < 0) return;
    /* الضغط على نفس المحطة الشغّالة = إيقاف */
    if (i === cur && !au.paused) { try { au.pause(); } catch (e) {} say(L('تم الإيقاف.', 'Stopped.')); return; }
    cur = i;
    [].forEach.call(list.querySelectorAll('.rrow'), function (r) {
      r.classList.toggle('on', r.getAttribute('data-u') === u);
    });
    [].forEach.call(pin.querySelectorAll('.rrow'), function (r) {
      r.classList.toggle('on', r.getAttribute('data-u') === u);
    });
    if (rbName) rbName.textContent = L(ITEMS[i].n, ITEMS[i].e);
    say(L('جارٍ التحميل: ', 'Loading: ') + L(ITEMS[i].n, ITEMS[i].e));
    au.src = u; au.load();
    var pr = au.play();
    if (pr && pr.catch) pr.catch(function () { say(L('اضغط زر التشغيل في المشغّل.', 'Press play in the player.')); });
  }

  pin.innerHTML = rowHTML(ITEMS[0], 1);
  view = REST.filter(function (it) { return it.k === 1; }).concat(REST.filter(function (it) { return it.k === 0; }));
  paint();

  pin.addEventListener('click', function (e) {
    var b = e.target.closest('.rrow'); if (b) pick(b.getAttribute('data-u'));
  });
  list.addEventListener('click', function (e) {
    var b = e.target.closest('.rrow'); if (b) pick(b.getAttribute('data-u'));
  });
  more.addEventListener('click', function () {
    var prev = shown;
    shown = Math.min(shown + CHUNK, view.length);
    list.insertAdjacentHTML('beforeend', view.slice(prev, shown).map(function (it) { return rowHTML(it, 0); }).join(''));
    more.hidden = shown >= view.length;
  });
  search.addEventListener('input', function () {
    clearTimeout(timer); timer = setTimeout(filter, 120);
  });

  if (rbPlay) rbPlay.addEventListener('click', function () {
    if (au.paused) {
      if (cur < 0) { pick(ITEMS[0].u); return; }
      var pr = au.play();
      if (pr && pr.catch) pr.catch(function () { say(L('تعذّر التشغيل — جرّب محطة تانية.', 'Could not play — try another station.')); });
    } else {
      try { au.pause(); } catch (e) {}
      say(L('تم الإيقاف.', 'Stopped.'));
    }
  });
  if (rbVol) rbVol.addEventListener('input', function () {
    var v = Math.max(0, Math.min(100, +rbVol.value)) / 100;
    try { au.volume = v; au.muted = v === 0; } catch (e) {}
    paintMute();
  });
  if (rbMute) rbMute.addEventListener('click', function () {
    try { au.muted = !au.muted; } catch (e) {}
    if (!au.muted && au.volume === 0) { try { au.volume = 0.6; } catch (e) {} if (rbVol) rbVol.value = 60; }
    paintMute();
  });
  if (rbClose) rbClose.addEventListener('click', function () { closeRadio(); });
  au.addEventListener('pause', function () { setPlay(false); });
  au.addEventListener('ended', function () { setPlay(false); });
  au.addEventListener('playing', function () { setPlay(true); if (cur >= 0) say(L('يُبثّ الآن: ', 'Playing: ') + ITEMS[cur].n); });
  au.addEventListener('waiting', function () { say(L('جارٍ التحميل…', 'Buffering…')); });
  au.addEventListener('error', function () {
    if (cur >= 0) say(L('تعذّر تشغيل هذا البث الآن — جرّب غيره.', 'This stream is not responding — try another.'));
  });

  /* صف الإذاعة في أول الرئيسية — الإذاعة أهم قسم بعد المصحف، مكانها مش آخر الصفحة */
  function buildQuick() {
    var home = document.getElementById('home');
    if (!home || document.getElementById('rQuick')) return;
    var q = document.createElement('button');
    q.type = 'button'; q.className = 'rquick'; q.id = 'rQuick';
    q.innerHTML = '<span class="rqI" aria-hidden="true">' + IC.radio + '</span>' +
      '<span class="rqT"><b>' + L('الإذاعة', 'Radio') + '</b><i>' + L('بث مباشر للقرآن الكريم', 'Live Quran radio') + '</i></span>' +
      '<span class="rqP" aria-hidden="true">' + IC.play + '</span>';
    q.addEventListener('click', openRadio);
    var hero = document.getElementById('aHero');
    if (hero && hero.parentNode === home) home.insertBefore(q, hero.nextSibling);
    else home.insertBefore(q, home.firstChild);
  }

  function closeRadio() {
    sh.hidden = true;
    document.body.classList.remove('rsheetOpen');
    document.documentElement.classList.remove('rsheetOpen');
    try { au.pause(); } catch (e) {}
  }
  function openRadio() {
    sh.hidden = false;
    document.body.classList.add('rsheetOpen');
    document.documentElement.classList.add('rsheetOpen');
    /* اللغة اتغيّرت بعد الرسم؟ أعِد رسم الأسماء قبل الفتح */
    var nowLang = (window.QI && QI.lang) || 'ar';
    if (nowLang !== paintedLang) { pin.innerHTML = rowHTML(ITEMS[0], 1); paint(); }
    var rb = document.getElementById('rBody');
    var bar = document.getElementById('rBar');
    if (rb) { rb.scrollTop = 0; if (bar) rb.style.paddingBottom = (bar.offsetHeight + 16) + 'px'; }
    if (cur < 0) pick(ITEMS[0].u);
    else if (au.paused) { var pr = au.play(); if (pr && pr.catch) pr.catch(function () {}); }
    setPlay(!au.paused);
  }
  document.addEventListener('qi18n', function () {
    var nowLang = (window.QI && QI.lang) || 'ar';
    if (nowLang !== paintedLang) { pin.innerHTML = rowHTML(ITEMS[0], 1); paint(); }
  });
  window.addEventListener('resize', function () {
    if (sh.hidden) return;
    var rb = document.getElementById('rBody'), bar = document.getElementById('rBar');
    if (rb && bar) rb.style.paddingBottom = (bar.offsetHeight + 16) + 'px';
  });
  box.querySelector('#radioBtn').addEventListener('click', openRadio);
  /* زرار «الإذاعة» في الشريط العلوي */
  var hbtn = document.getElementById('btnRadio');
  if (hbtn) hbtn.addEventListener('click', openRadio);
  try { buildQuick(); } catch (e) {}
  box.querySelector('#rClose').addEventListener('click', function () { closeRadio(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh.hidden) closeRadio(); });
})();
