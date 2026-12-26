/* حساب مواقيت الصلاة والقبلة على الجهاز.
   الافتراضي طريقة الهيئة المصرية العامة للمساحة (الفجر 19.5°، العشاء 17.5°، العصر ظل 1)،
   ويمكنك اختيار طريقة حساب أخرى للمدن خارج مصر (أم القرى، رابطة العالم الإسلامي، ISNA، كراتشي). */
(function (global) {
  'use strict';
  var D2R = Math.PI / 180, R2D = 180 / Math.PI;
  function sin(d) { return Math.sin(d * D2R); }
  function cos(d) { return Math.cos(d * D2R); }
  function tan(d) { return Math.tan(d * D2R); }
  function asin(x) { return Math.asin(x) * R2D; }
  function acos(x) { return Math.acos(x) * R2D; }
  function atan2(y, x) { return Math.atan2(y, x) * R2D; }
  function fix(a, b) { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; }
  function fixAngle(a) { return fix(a, 360); }
  function fixHour(a) { return fix(a, 24); }

  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }
  function sunPos(jd) {
    var D = jd - 2451545.0;
    var g = fixAngle(357.529 + 0.98560028 * D);
    var q = fixAngle(280.459 + 0.98564736 * D);
    var L = fixAngle(q + 1.915 * sin(g) + 0.020 * sin(2 * g));
    var e = 23.439 - 0.00000036 * D;
    var RA = fixHour(atan2(cos(e) * sin(L), cos(L)) / 15);
    var decl = asin(sin(e) * sin(L));
    var eqt = q / 15 - RA;
    return { decl: decl, eqt: eqt };
  }
  function timeAtAngle(lat, decl, angle) {
    var c = (-sin(angle) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat));
    /* إذا لم تصل الشمس إلى هذه الزاوية (خطوط العرض العالية في الصيف) نعيد NaN ونعالجها أعلاه */
    if (c > 1 || c < -1) return NaN;
    return 1 / 15 * acos(c);
  }
  function asrAngle(lat, decl, factor) {
    return -atan2(1, factor + tan(Math.abs(lat - decl)));
  }

  /* opts: {lat, lon, tz, date:Date, fajr:19.5, isha:17.5, ishaMinutes, asrFactor:1} */
  function times(opts) {
    var d = opts.date || new Date();
    var tz = opts.tz, lat = opts.lat, lon = opts.lon;
    var jd = julian(d.getFullYear(), d.getMonth() + 1, d.getDate()) - lon / (15 * 24);
    var sp = sunPos(jd);
    var dhuhr = fixHour(12 - sp.eqt - lon / 15 + tz);
    var riseSpan = timeAtAngle(lat, sp.decl, 0.833);
    var sunrise = dhuhr - riseSpan;
    var sunset = dhuhr + riseSpan;
    /* طول الليل بالساعات — أساس القاعدة الاحتياطية لخطوط العرض العالية */
    var night = isFinite(riseSpan) ? 24 - 2 * riseSpan : NaN;
    var fajrSpan = timeAtAngle(lat, sp.decl, opts.fajr || 19.5);
    /* قاعدة سُبع الليل: تُستخدم فقط إذا لم تصل الشمس إلى زاوية الفجر */
    var highLat = false;
    if (!isFinite(fajrSpan) && isFinite(night)) { fajrSpan = riseSpan + night / 7; highLat = true; }
    var fajr = dhuhr - fajrSpan;
    var ishaSpan = opts.ishaMinutes ? NaN : timeAtAngle(lat, sp.decl, opts.isha || 17.5);
    if (!opts.ishaMinutes && !isFinite(ishaSpan) && isFinite(night)) { ishaSpan = riseSpan + night / 7; highLat = true; }
    var isha = opts.ishaMinutes ? (sunset + (opts.ishaMinutes / 60))
      : (dhuhr + ishaSpan);
    var asr = dhuhr + timeAtAngle(lat, sp.decl, asrAngle(lat, sp.decl, opts.asrFactor || 1));
    /* highLat: القاعدة الاحتياطية اشتغلت (لا يوجد ليل حقيقي) — والواجهة تنبّه الزائر */
    return { fajr: fixHour(fajr), sunrise: fixHour(sunrise), dhuhr: fixHour(dhuhr),
      asr: fixHour(asr), maghrib: fixHour(sunset), isha: fixHour(isha),
      highLat: highLat, night: night };
  }

  /* اتجاه القبلة بالدرجات من الشمال الحقيقي */
  function qibla(lat, lon) {
    var K_LAT = 21.4225, K_LON = 39.8262;
    var dLon = (K_LON - lon) * D2R;
    var y = Math.sin(dLon);
    var x = Math.cos(lat * D2R) * Math.tan(K_LAT * D2R) - Math.sin(lat * D2R) * Math.cos(dLon);
    return fixAngle(Math.atan2(y, x) * R2D);
  }

  global.QPRAY = { times: times, qibla: qibla };
})(typeof window !== 'undefined' ? window : globalThis);
