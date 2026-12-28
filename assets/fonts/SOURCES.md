# توثيق أصول الخطوط — Noto Sans Arabic

## الملف المستخدم

| البند | القيمة |
|---|---|
| العائلة | Noto Sans Arabic (Variable) |
| الملف | `noto-sans-arabic-variable.woff2` |
| الحجم | 361,528 بايت (353 KB) |
| SHA-256 | `d405c8cfc06ddcb3b4a729580d8016b1293256da1d3bd51c972b3de094aa17a0` |
| الإصدار | 2.012 (من جدول `name` داخل الملف: `Version 2.012`) |
| المحاور | `wght` 100–900 · `wdth` 62.5–100 |
| عدد الحروف | 1,711 |
| التغطية | عربي كامل (همزات، تشكيل، علامات وقف) + لاتيني أساسي + أرقام عربية-هندية وغربية |

## المصدر الرسمي

- الملف الأصلي: `NotoSansArabic[wdth,wght].ttf` من مستودع Google Fonts الرسمي
  `https://github.com/google/fonts/tree/main/ofl/notosansarabic`
  (raw: `https://raw.githubusercontent.com/google/fonts/main/ofl/notosansarabic/NotoSansArabic%5Bwdth,wght%5D.ttf`)
- الترخيص: `https://raw.githubusercontent.com/google/fonts/main/ofl/notosansarabic/OFL.txt`
- بيانات العائلة: `METADATA.pb` في نفس المجلد (designer: Google، license: OFL، category: SANS_SERIF).

## الترخيص

SIL Open Font License 1.1 — النسخة الكاملة في `OFL.txt` بجانب الملف.

> Copyright 2022 The Noto Project Authors (https://github.com/notofonts/arabic)

الاستضافة الذاتية والاستخدام على الموقع مسموحان صراحةً بموجب الرخصة. لم يُحذف أي إشعار حقوق
ولم يُعدّل أي شيء في بيانات الملف.

## طريقة التحويل (موثّقة كما تشترط المواصفات)

1. تنزيل ملف TTF المتغيّر الرسمي كما هو (844,676 بايت).
2. تحويل إلى WOFF2 بدون أي قص (subsetting) وبدون أي تغيير في المحاور أو الجداول:

```python
from fontTools.ttLib import TTFont
f = TTFont("NotoSansArabic[wdth,wght].ttf")
f.flavor = "woff2"
f.save("noto-sans-arabic-variable.woff2")
```

الأدوات: fontTools 4.65.0 + brotli، على بايثون 3.10.
النتيجة نسخة كاملة من الخط الرسمي (نفس الحروف والجداول)، مضغوطة فقط — وليست نسخة معدّلة.

## الاستخدام في الموقع

- `assets/css/jn-typography.css` هو الملف المركزي: تعريف `@font-face` + الرموز (tokens) + القواعد.
- التحميل محلي 100% — مفيش `fonts.googleapis.com` ولا `fonts.gstatic.com` لنظام الخط الجديد.
- `font-display: swap` لمنع اختفاء النص أثناء التحميل.
- `preload` لملف الخط في الصفحة الرئيسية فقط.

## ما لم يُلمس

- خط المصحف `fonts/KFGQPC-Hafs-V30.woff2` و`fonts/KFGQPC Hafs V30.ttf` — كما هما، بدون أي تغيير.
- خطوط المصاحف البديلة في `fonts/qiraat/` (حفص، ورش، قالون، الدوري، السوسي، شعبة، البزي) — كما هي.
