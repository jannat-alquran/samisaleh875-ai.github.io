# النسخة الاحتياطية وخطة الرجوع — قسم التقويم

## ١. ما تتضمنه الدفعة

**ملفات جديدة (لا تحذف أي ملف قائم):**
```
taqweem/index.html
taqweem/sources.html
taqweem/taqweem.css
taqweem/tq-engine.js
taqweem/tq-app.js
taqweem/data/uq.js
taqweem/data/events.js
taqweem/data/announcements.js
taqweem/docs/taqweem-inventory.md
taqweem/docs/taqweem-sources.md
taqweem/docs/taqweem-admin.md
taqweem/docs/taqweem-tests.md
taqweem/docs/taqweem-rollback.md
```

**ملفات معدَّلة (٣ تعديلات صغيرة):**
```
index.html            كارت «التقويم الإسلامي»: من «قريبًا» إلى رابط حي
sections/index.html   إضافة كارت التقويم في باب العبادة والمواقيت
sitemap.xml           إضافة رابطين
reports/allowlist.txt إضافة سطر taqweem/
```

## ٢. قبل النشر

1. أنشئ فرعًا باسم `taqweem-section-20261228` بدل الدفع على main مباشرة، حتى يكون الرجوع بضغطة.
2. خذ نسخة من الحالة الحالية: `git rev-parse main` واحفظ البصمة في تقرير الدفعة.
3. شغّل الفحوص محليًا: `gate_static.py` (لا مشاكل في taqweem)، `html-guard.py` (٠)، وافتح الصفحة على ٣٦٠ و١٤٤٠.
4. تأكد أن `reports/allowlist.txt` يحتوي `taqweem/`، وإلا رفضت بوابة التغيير المصرّح الدفعة.

## ٣. الرجوع (Rollback)

**رجوع كامل فوري:**
```
git revert --no-commit <commit>
git commit -m "rollback: taqweem section"
```
أو إعادة الملفات المعدَّلة الأربعة إلى نسختها السابقة:
```
git checkout <sha-before> -- index.html sections/index.html sitemap.xml reports/allowlist.txt
git rm -r taqweem
```
ملاحظة: حذف مجلد `taqweem/` مسموح فقط في حالة الرجوع الكامل، وقاعدة سامي «لا تحذف ملفًا» تنطبق على العمل الجاري لا على التراجع عن دفعة.

**رجوع جزئي (الأشيع):**
- لو ظهر خلل في التاريخ فقط: عدّل `taqweem/data/uq.js` أو أوقف القسم بإرجاع كارت الرئيسية إلى «قريبًا» وحده، وتبقى الصفحة موجودة لكن غير مربوطة.
- لو ظهر خلل بصري: الملف الوحيد المسؤول `taqweem/taqweem.css`؛ إرجاعه لا يمسّ البيانات.
- لو ظهرت مناسبة خاطئة: عدّل السجل في `taqweem/data/events.js` أو غيّر حالته، ثم ارفع رقم `?v=` في `taqweem/index.html`.

## ٤. التحقق بعد النشر

1. افتح https://samisaleh875-ai.github.io/taqweem/ على الهاتف والكمبيوتر.
2. تأكد أن التاريخ الظاهر يطابق اليوم، وأن شارة «محسوب» ظاهرة.
3. افتح تبويب الشهر وبدّل شهرًا للأمام والخلف، ثم ارجع لليوم.
4. جرّب التحويل في الاتجاهين.
5. افتح كارت التقويم من الرئيسية ومن صفحة الأقسام.
6. تأكد أن `sitemap.xml` يفتح وأن الرابطين الجديدين فيه.

## ٥. حالة معلومة يجب أن تصل لسامي

- المراجعة الشرعية للمناسبات **لم تُتم بعد** (لا يوجد مراجع)، والصفحة تقول ذلك صريحًا في شارة كل مناسبة وفي تبويب المناسبات.
- لا يوجد إعلان رسمي مسجَّل، فكل التواريخ المعروضة محسوبة.
