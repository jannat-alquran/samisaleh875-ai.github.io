#!/bin/sh
# =====================================================================
# بناء APK «القرآن والقبلة» من مصدر الواجهة app/ + مشروع أندرويد (apktool)
#
# الإصدار: مصدره الوحيد ملف tools/VERSION (سطر ١ = versionName، سطر ٢ = versionCode).
#          أي إصدار جديد = تعديل VERSION فقط. مفيش رقم مكتوب بالإيد في السكربت.
#
# الاستخدام:
#   sh tools/build-app.sh                      # يبني على العنوان الافتراضي
#   sh tools/build-app.sh https://example/app/  # يبني على عنوان تاني
#   sh tools/build-app.sh --print-version       # يطبع الإصدار ويخرج بدون بناء
#
# متغيّرات اختيارية (لو المسارات عندك مختلفة):
#   QSRC   مصدر الواجهة        (افتراضي /tmp/qapp/public)
#   QAPKT  مشروع apktool       (افتراضي /tmp/and/apkt)
#   QJDK   مجلد bin للـJDK     (افتراضي /tmp/and/jdk-17.0.21.1+2/bin)
#   QBT    أدوات أندرويد       (افتراضي /tmp/and/sdk/android-14)
#   QOUT   مجلد الخروج         (افتراضي /downloads)
#   QWORK  مجلد العمل          (افتراضي /tmp/and)
#   QAPKTOOL ملف apktool.jar   (افتراضي $QWORK/apktool.jar)
#   QKS    مسار مفتاح التوقيع .jks (إلزامي للتوقيع — المفتاح مش في المستودع)
#   QKSPASS ملف كلمة السر        (إلزامي للتوقيع، لا يُطبع)
#
# يحتاج: apktool، aapt2، apksigner، zipalign، unzip، JDK 17.
# =====================================================================
set -e

BASE="${1:-https://samisaleh875-ai.github.io/app/}"
case "$BASE" in
  */) ;;
  *) BASE="$BASE/" ;;
esac

# مصدر الإصدار الوحيد: ملف VERSION (سطر ١ = الاسم، سطر ٢ = كود البناء)
VER_FILE="$(cd "$(dirname "$0")" && pwd)/VERSION"
VER_NAME="$(sed -n '1p' "$VER_FILE" 2>/dev/null | tr -d ' \r\n')"
VER_CODE="$(sed -n '2p' "$VER_FILE" 2>/dev/null | tr -d ' \r\n')"
case "$VER_NAME" in ''|*[!0-9.]*) echo "خطأ: VERSION سطر ١ لازم يكون رقم إصدار مثل 1.3.16"; exit 1;; esac
case "$VER_CODE" in ''|*[!0-9]*) echo "خطأ: VERSION سطر ٢ لازم يكون رقم صحيح مثل 65"; exit 1;; esac
NAME="quran-qibla-${VER_NAME}-vc${VER_CODE}.apk"

if [ "$1" = "--print-version" ]; then
  echo "versionName=$VER_NAME"
  echo "versionCode=$VER_CODE"
  echo "apkFileName=$NAME"
  exit 0
fi

SRC="${QSRC:-/tmp/qapp/public}"
APKT="${QAPKT:-/tmp/and/apkt}"
JDK="${QJDK:-/tmp/and/jdk-17.0.21.1+2/bin}"
BT="${QBT:-/tmp/and/sdk/android-14}"
OUT="${QOUT:-/downloads}"
WORK="${QWORK:-/tmp/and}"
APKTOOL="${QAPKTOOL:-$WORK/apktool.jar}"

echo "== 1) نسخ الواجهة الحالية (بدون data/taf) =="
rm -rf "$APKT/assets/www"
mkdir -p "$APKT/assets/www"
# كل شيء عدا حزم التفسير الثقيلة
(cd "$SRC" && find . -path ./data/taf -prune -o -type f -print) | while read -r f; do
  mkdir -p "$APKT/assets/www/$(dirname "$f")"
  cp "$SRC/$f" "$APKT/assets/www/$f"
done
echo "assets/www: $(du -sh "$APKT/assets/www" | cut -f1) · ملفات: $(find "$APKT/assets/www" -type f | wc -l)"
test ! -d "$APKT/assets/www/data/taf" || { echo "خطأ: data/taf اتنسخت"; exit 1; }

echo "== 2) تغيير الدومين في QStart.smali =="
Q="$APKT/smali_classes3/com/samisaleh/quranqibla/QStart.smali"
sed -i "s|https://raspy-flower-e4bf\.samisaleh875\.workers\.dev/|$BASE|g" "$Q"
grep -n "$BASE" "$Q" | head -3
if grep -q "workers.dev" "$Q"; then echo "خطأ: لسه فيه workers.dev"; exit 1; fi

echo "== 3) ترقية رقم النسخة =="
MAN="$APKT/apktool.yml"
sed -i "s/versionCode: .*/versionCode: '${VER_CODE}'/" "$MAN" 2>/dev/null || true
sed -i "s/versionName: .*/versionName: ${VER_NAME}/" "$MAN" 2>/dev/null || true
sed -i "s/^apkFileName: .*/apkFileName: ${NAME}/" "$MAN" 2>/dev/null || true
grep -nE "versionCode|versionName" "$MAN" | head -4

echo "== 4) بناء APK =="
cd "$WORK"
rm -f out-unsigned.apk out-aligned.apk "$OUT/$NAME"
"$JDK/java" -jar "$APKTOOL" b -o out-unsigned.apk apkt >/tmp/and/build.log 2>&1 || { tail -20 /tmp/and/build.log; exit 1; }
ls -la out-unsigned.apk

echo "== 5) zipalign =="
"$BT/zipalign" -p -f 4 out-unsigned.apk out-aligned.apk
ls -la out-aligned.apk

echo "== 6) التوقيع (كلمة السر من الخزنة، لا تُطبع) =="
KS="${QKS:?عيّن QKS بمسار مفتاح التوقيع .jks بتاعك — المفتاح مش في المستودع}"
KSPASS="${QKSPASS:?عيّن QKSPASS بملف فيه كلمة سر المفتاح}"
ALIAS="${QALIAS:-jannat}"
"$BT/apksigner" sign --ks "$KS" --ks-key-alias "$ALIAS" \
  --ks-pass "file:$KSPASS" --key-pass "file:$KSPASS" \
  --out "$OUT/$NAME" out-aligned.apk
"$BT/apksigner" verify --print-certs "$OUT/$NAME" | head -4

echo "== 7) فحوص نهائية =="
"$BT/aapt2" dump badging "$OUT/$NAME" | head -3
sha256sum "$OUT/$NAME"
stat -c "%s bytes" "$OUT/$NAME"
unzip -p "$OUT/$NAME" assets/www/index.html | grep -c 'shnote' || true
unzip -l "$OUT/$NAME" | grep -c "assets/www/data/taf" || echo "data/taf غير موجود ✓"
echo "== تم =="
