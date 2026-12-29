# /en/ — خريطة المسارات وحالة كل قسم

الحزمة دي **ملفات وبيانات ومسارات بس**. مفيش أي لمس للريبو ولا للايف.

## إجمالي
- **538 ملف** في `en/` (منهم **417 صفحة HTML**)، بإجمالي **38.2 ميجا** غير مضغوط.
- `MANIFEST.csv` فيه كل مسار وحجمه بالبايت.

## المسارات — الأقسام الكبيرة
- `en/tafsir/` — 116 ملف
- `en/surah/` — 115 ملف
- `en/i18n/` — 107 ملف
- `en/hadith/` — 100 ملف
- `en/adhkar/` — 10 ملف
- `en/*.html` (جذر /en) — 7 ملف
- `en/kids/` — 6 ملف
- `en/assets/` — 5 ملف
- `en/mawsu/` — 5 ملف
- `en/m3jam/` — 4 ملف
- `en/maktaba/` — 3 ملف
- `en/ayah-week/` — 2 ملف
- `en/about/` — 1 ملف
- `en/ad3iya/` — 1 ملف
- `en/adawat/` — 1 ملف
- `en/alam/` — 1 ملف
- `en/apps/` — 1 ملف
- `en/asma/` — 1 ملف
- `en/asmaa/` — 1 ملف
- `en/ayah/` — 1 ملف
- `en/balad/` — 1 ملف
- `en/books/` — 1 ملف
- `en/cards/` — 1 ملف
- `en/charity/` — 1 ملف
- `en/contact/` — 1 ملف
- `en/copyright/` — 1 ملف
- `en/duaa/` — 1 ملف
- `en/fatawa/` — 1 ملف
- `en/fatwa/` — 1 ملف
- `en/favorites/` — 1 ملف
## حالة النشر — إيه اللي لسه مش لايف

آخر فحص لايف: **٢٨ ديسمبر ٧:١٠م**. الصفحات دي **متحقَّقة عندي ولسه مش منشورة** (٣٣ صفحة):

- `en/ad3iya/index.html`
- `en/adhkar/hajj-umrah.html`
- `en/adhkar/hamm-karb.html`
- `en/adhkar/index.html`
- `en/adhkar/manzil-taam.html`
- `en/adhkar/marid-mayyit.html`
- `en/adhkar/masjid.html`
- `en/adhkar/mutanawwia.html`
- `en/adhkar/safar.html`
- `en/adhkar/salah.html`
- `en/adhkar/yawm-layla.html`
- `en/asma/index.html`
- `en/asmaa/index.html`
- `en/ayah-week/2026-12-18.html`
- `en/duaa/index.html`
- `en/fatawa/index.html`
- `en/irth/index.html`
- `en/lugha/index.html`
- `en/m3jam/index.html`
- `en/mawsu/alam.html`
- `en/mawsu/hadith.html`
- `en/mawsu/index.html`
- `en/mawsu/places.html`
- `en/mawsu/quran.html`
- `en/muhtadi/index.html`
- `en/qaall/index.html`
- `en/ruqya.html`
- `en/salahayat/index.html`
- `en/tadabbur/index.html`
- `en/tajweed/index.html`
- `en/ulum/index.html`
- `en/wasaya/index.html`
- `en/zakat/index.html`

> `/en/ruqya.html` و`/en/adhkar/index.html` هما أهم اتنين: الأولانية اتبنت من `ruqya-export.json` (١٢٢٩ آية + ٣ أدعية، بلا صوت)، والتانية من `adhkar-export.json` (٢٦٧ مدخل).

## اللي اتغيّر من آخر حزمة (١٩:١٠)

- `en/adhkar/index.html` — إعادة بناء كاملة من البيانات (٢٦٧ مدخل · ٩ أبواب · ١٣٢ فصل · فلاتر).
- `en/index.html` — خط ١٠px اتظبط لـ١٢px (قاعدة «مفيش خط أصغر من ١٢»).

## الأقسام وحالتها

| القسم | المسار | الحالة |
|---|---|---|
| الحديث | `en/hadith/` | ٩٧ كتاب بخاري (٧٢٧٤ حديثًا) + فهرس + **منهجية ومصادر وحقوق** + إفصاح في كل صفحة |
| التفسير | `en/tafsir/` | فهرس ١١٤ سورة + ١١٤ صفحة سورة + صفحة المصادر والحقوق |
| المصحف | `en/surah/` · `en/quran/` | ١١٤ سورة + الفهرس |
| الرقية | `en/ruqya.html` | ١٢٢٩ آية بمراجعها + ٣ أدعية، بلا صوت |
| الأذكار | `en/adhkar/` | ٢٦٧ ذكرًا في ٩ أبواب، بفلاتر |
| الموسوعة | `en/mawsu/` | فهرس + ٤ فصول، مع تنبيه أن التعريفات بالعربي |
| الأعلام والأماكن | `en/alam/` | ٦٤ مدخلًا (٣٩ اسمًا + ٢٥ موضعًا) |
| الأدوات | `en/adawat/` · `en/taqweem/` · `en/irth/` | شغالة، والتحويلات `/en/qibla/` و`/en/mawarith/` |
| الباقي | ٤٤ مجلدًا | مبني ومترجم، واللينكات الداخلية كلها `/en/` |

## قواعد مطبَّقة على كل الصفحات

- **صفر عربي في الواجهة** (استثناء واحد: اسم اللغة في مبدّل اللغة).
- كل لينك داخلي بيوصل لصفحة إنجليزية؛ واللي ملهوش مقابل إنجليزي مكتوب جنبه **(in Arabic)** في الصفحة نفسها.
- `lang="en" dir="ltr"` + `canonical` + `hreflang` (ar / en / x-default).
- المحتوى العربي (قرآن، حديث، أذكار، تفسير) **زي ما هو حرف بحرف**، ومعه سطر يقول إنه بالعربي بدون ترجمة.
- **مفيش ترجمة آلية منشورة**، ومفيش نص ديني مترجم من غير مصدر مرخّص مسمّى.
