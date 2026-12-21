# قايمة الانحدار — جَنَّة (تشغيل بعد كل نزلة)

الملف ده مرجع البنود اللي لازم تفضل خضرا. السكربتات في نفس المجلد بتستخدم Chrome headless + CDP.

## البنود
1. محاذاة كارت المواقيت مع شبكة الأقسام: `cardLeft - gridLeft = 0` و`cardRight - column2Right ≈ 0` على 1280/1366/1440/1920.
2. شريط الأدوات: `toolsRight - cardRight = 0`، والفراغ `cardTop - toolsBottom > 8px`.
3. الكارت مش راكب على الشبكة: `tilesTop - cardBottom > 8px`.
4. قايمة المدينة: ٥٤ خيار، البحث بدون همزات يوصّل، تغيير المدينة يغيّر المواقيت.
5. الوضع الليلي: صفر عنصر بخلفية `#fff` بمساحة > 6000px² في أي صفحة.
6. صفر سكرول أفقي على 390/768/1366/1920.
7. صفر عنصر `position:fixed` في الزاوية السفلية اليسرى (زرار عايم).
8. كل لينكات الصفحة ترجع 200.
9. `.toc a` و`.links a` تباين ≥ 7 في الوضع الليلي.
10. `js/jn-bar.js` بيحط `data-jn-theme` و`data-jn-dark` مع بعض.

## تشغيل
- `python3 tools/sweep.py d` (١٣٦٦) و`python3 tools/sweep.py m` (٣٩٠) — يطبع OK أو العيب لكل صفحة.
- `python3 tools/overlap.py` — تراكب عناصر أعلى الصفحة على ١٠٢٤/١٢٨٠/١٣٦٦/١٤٤٠/١٩٢٠.

## رجوع
- تاج `jannat-pre-sweep-e80db54` = حالة ما قبل مسحة ٢١ ديسمبر.

## فحص الوضع الغامق على كل الصفحات (فايرفوكس حقيقي)
```
curl -sS https://samisaleh875-ai.github.io/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//' > /tmp/all_urls.txt
python3 tools/dark-audit.py /tmp/all_urls.txt /tmp/audit.json 1366
```
لكل صفحة: عناصر خلفيتها luminance > 0.6 ومساحتها > 2500px² (عيب «قالب فاتح جوه غامق»)،
ونصوص تباينها < 4.5:1. الناتج JSON فيه selector + الألوان + النسبة.
تنبيه: عناصر الخلفية المتدرّجة أو `background-clip:text` تطلع إيجابيات كاذبة في فحص التباين.
