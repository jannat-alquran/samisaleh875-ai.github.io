/* بوصلة القبلة الحية — بتقرأ مستشعر الجهاز، بتلف القرص مع حركتك،
   وفيها معايرة يدوية وتحذير عند عدم استقرار المستشعر.
   كل الحساب على الجهاز، دون أي إرسال إلى أي جهة. */
(function () {
  'use strict';
  var K_CAL = 'qapp2.qcal';
  var sheet = null, live = null, ring = null, arrow = null;
  var heading = null, cal = 0, abs = false, samples = [], listening = false;
  var denied = false, supported = null, stalled = false, stallT = null;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function toast(m) { if (window.QAPP && QAPP.toast) QAPP.toast(m); }
  function loadCal() { try { cal = +JSON.parse(localStorage.getItem(K_CAL) || '0') || 0; } catch (e) { cal = 0; } }
  function saveCal() { try { localStorage.setItem(K_CAL, JSON.stringify(cal)); } catch (e) {} }
  function qdeg() {
    try { var q = window.QAPP && QAPP.qibla ? QAPP.qibla() : null; return q ? q.deg : null; }
    catch (e) { return null; }
  }
  function norm(a) { a = a % 360; return a < 0 ? a + 360 : a; }

  /* ---------- قراءة المستشعر ---------- */
  function onOrient(e) {
    var h = null;
    if (typeof e.webkitCompassHeading === 'number' && !isNaN(e.webkitCompassHeading)) h = e.webkitCompassHeading;
    else if (e.absolute === true && typeof e.alpha === 'number') h = norm(360 - e.alpha);
    else if (typeof e.alpha === 'number' && abs !== true && h === null) h = norm(360 - e.alpha);
    if (h === null || isNaN(h)) return;
    abs = (e.absolute === true) || (typeof e.webkitCompassHeading === 'number');
    /* قفزة كبيرة في القراءة (الموبايل اتلف) = نبدأ عيّنات جديدة بدل ما نحسبها اضطراب */
    if (heading != null) { var jump = Math.abs(norm(h - heading)); if (jump > 60 && jump < 300) samples = []; }
    heading = h; stalled = false; if (stallT) { clearTimeout(stallT); stallT = null; }
    samples.push(h);
    if (samples.length > 14) samples.shift();
    paint();
  }

  function spread() {
    if (samples.length < 4) return 0;
    /* فرق الزوايا مع مراعاة الالتفاف حوالين ٠/٣٦٠ */
    var ref = samples[0], out = [];
    samples.forEach(function (s) { var d = norm(s - ref); if (d > 180) d -= 360; out.push(d); });
    var mn = Math.min.apply(null, out), mx = Math.max.apply(null, out);
    return mx - mn;
  }

  function start() {
    if (listening) return;
    if (!('DeviceOrientationEvent' in window)) { supported = false; paint(); return; }
    supported = true;
    window.addEventListener('deviceorientationabsolute', onOrient, true);
    window.addEventListener('deviceorientation', onOrient, true);
    listening = true;
    paint();
    /* لو الجهاز مش بيبعت أي قراءة خلال ٤ ثوانٍ، نقول للمستخدم بصراحة بدل زرار ميعلّمش */
    if (stallT) clearTimeout(stallT);
    stallT = setTimeout(function () {
      if (listening && heading == null) { stalled = true; paint(); }
    }, 4000);
  }
  function stop() {
    if (!listening) return;
    window.removeEventListener('deviceorientationabsolute', onOrient, true);
    window.removeEventListener('deviceorientation', onOrient, true);
    listening = false; samples = []; heading = null; stalled = false;
    if (stallT) { clearTimeout(stallT); stallT = null; }
  }

  function askIos() {
    var D = window.DeviceOrientationEvent;
    if (!D || typeof D.requestPermission !== 'function') { start(); return; }
    D.requestPermission().then(function (r) {
      if (r === 'granted') { denied = false; start(); }
      else { denied = true; paint(); }
    }).catch(function () { denied = true; paint(); });
  }

  /* ---------- الرسم ---------- */
  function paint() {
    if (!live) return;
    var q = qdeg();
    if (q == null) {
      live.innerHTML = '<p class="qmsg">' + L('اختر مدينتك أولًا من «مواقيت الصلاة» لنحسب اتجاه القبلة.',
        'Pick your city first so we can work out the qibla.') + '</p>';
      return;
    }
    var needPerm = (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function' && !listening && !denied);
    var body = '';

    if (heading == null) {
      if (denied) body = '<p class="qwarn">' + L('الجهاز رفض إذن المستشعر. من إعدادات المتصفح اسمح بالحركة والاتجاه، وبعدها اضغط «تشغيل البوصلة».',
        'Motion access was refused. Allow motion & orientation in browser settings, then tap start.') + '</p>';
      else if (stalled) body = '<p class="qwarn">' + L('لم يرسل الجهاز قراءة من المستشعر. إذا كانت البوصلة لا تعمل لديك، فاستخدم الزاوية المكتوبة أعلاه مع أي بوصلة، أو حاول مرة أخرى.',
        'The device sent no sensor reading. Use the angle above with any compass, or try again.') + '</p>' +
        '<button type="button" class="qbtn primary" id="qStart">' + L('إعادة المحاولة', 'Try again') + '</button>';
      else if (supported === false) body = '<p class="qwarn">' + L('لا يوجد في هذا الجهاز مستشعر اتجاه، فلن تعمل البوصلة الحية. والزاوية أعلاه كافية: خذ الشمال من بوصلة أخرى وأدر الهاتف بالزاوية نفسها.',
        'No orientation sensor on this device. Use the angle above with any compass.') + '</p>';
      else if (needPerm) body = '<button type="button" class="qbtn primary" id="qStart">' + L('تشغيل البوصلة', 'Start compass') + '</button>';
      else body = '<button type="button" class="qbtn primary" id="qStart">' + L('تشغيل البوصلة', 'Start compass') + '</button>' +
        '<p class="qmsg">' + L('افتح البوصلة وأدر الهاتف، ويلتف السهم معك حتى يواجه القبلة.',
          'Start the compass and turn the phone; the arrow follows you to the qibla.') + '</p>';
    } else {
      var h = norm(heading - cal);
      var diff = norm(q - h);
      var side = diff <= 180 ? L('يمين', 'right') : L('شمال', 'left');
      var dshow = diff <= 180 ? diff : 360 - diff;
      var sp = spread();
      var shaky = sp > 22;
      body = '<div class="qrow"><span>' + L('اتجاه الجهاز', 'Heading') + '</span><b dir="ltr">' + ar(Math.round(h)) + '°</b></div>' +
        '<div class="qrow"><span>' + L('القبلة', 'Qibla') + '</span><b dir="ltr">' + ar(Math.round(q)) + '°</b></div>' +
        '<div class="qrow"><span>' + L('فرق عن القبلة', 'Off by') + '</span><b>' +
          (dshow < 2 ? L('على القبلة ✓', 'On target ✓') : (ar(Math.round(dshow)) + '° ' + side)) + '</b></div>' +
        (shaky ? '<p class="qwarn">' + L('المستشعر غير مستقر — حرّك الهاتف على شكل رقم ٨ عدة مرات، وابعد عن المعادن والآلات، ثم أعد المعايرة.',
          'Sensor is jumpy — wave the phone in a figure 8, away from metal, then calibrate.') + '</p>'
          : (abs ? '' : '<p class="qwarn">' + L('البوصلة نسبية لا مطلقة — اعتمد على المعايرة أدناه.',
            'Relative compass only — use the calibration below.') + '</p>')) +
        '<div class="qbtns">' +
          '<button type="button" class="qbtn" id="qCal">' + L('معايرة: الهاتف على الشمال', 'Calibrate: phone facing north') + '</button>' +
          '<button type="button" class="qbtn sm" id="qMinus">−٥°</button>' +
          '<button type="button" class="qbtn sm" id="qPlus">+٥°</button>' +
          '<button type="button" class="qbtn sm" id="qReset">' + L('تصفير', 'Reset') + '</button>' +
        '</div>' +
        '<p class="qmsg">' + L('إذا لم يكن السهم مضبوطًا: وجّه الهاتف نحو الشمال الحقيقي (بوصلة أخرى أو الشمس) واضغط «معايرة».',
          'If it reads wrong: point the phone at true north, then tap calibrate.') + '</p>';
    }
    live.innerHTML = body;

    if (ring) ring.style.transform = 'rotate(' + (-(heading == null ? 0 : norm(heading - cal))) + 'deg)';
    if (arrow) arrow.style.transform = 'rotate(' + (q - (heading == null ? 0 : norm(heading - cal))) + 'deg)';
    var dg = document.getElementById('qdeg'); if (dg) dg.hidden = (heading != null);
    var nt = sheet ? sheet.querySelector('.note') : null; if (nt) nt.hidden = (heading != null);

    var b;
    if ((b = live.querySelector('#qStart'))) b.addEventListener('click', function () { if (needPerm) askIos(); else start(); });
    if ((b = live.querySelector('#qCal'))) b.addEventListener('click', function () {
      if (heading == null) { toast(L('شغّل البوصلة أولًا', 'Start the compass first')); return; }
      cal = heading; saveCal(); paint(); toast(L('تمت المعايرة', 'Calibrated'));
    });
    if ((b = live.querySelector('#qMinus'))) b.addEventListener('click', function () { cal = norm(cal + 5); saveCal(); paint(); });
    if ((b = live.querySelector('#qPlus'))) b.addEventListener('click', function () { cal = norm(cal - 5); saveCal(); paint(); });
    if ((b = live.querySelector('#qReset'))) b.addEventListener('click', function () { cal = 0; saveCal(); paint(); toast(L('تم التصفير', 'Reset')); });
  }

  function init() {
    sheet = document.getElementById('qiblaSheet');
    if (!sheet) return;
    live = document.getElementById('qlive');
    ring = document.getElementById('qring');
    arrow = sheet.querySelector('.qarrow');
    loadCal();
    /* يُشغَّل المستشعر فقط والبوصلة مفتوحة، ويُوقَف عند إغلاقها (توفيرًا للبطارية) */
    new MutationObserver(function () {
      if (!sheet.hidden) { if (!listening && !denied) start(); paint(); }
      else stop();
    }).observe(sheet, { attributes: true, attributeFilter: ['hidden'] });
    document.addEventListener('qi18n', paint);
  }
  window.QQIBLA = { paint: paint };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
