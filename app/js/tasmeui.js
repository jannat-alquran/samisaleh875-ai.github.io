/* واجهة التسميع: تسجيل صوتك، تفريغ على الجهاز، ومقارنة بنص الآية. */
(function () {
  'use strict';
  var intro, rec, bar, fill, prog, suraSel, fromIn, toIn, txtEl, recBtn, stateEl, resEl, choices, skip, useLabel, switchBtn;
  var mediaRec = null, recording = false, pendingMic = false, analysing = false, loading = false, t0 = 0, timer = null, runId = 0, discard = false;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); return isAr() && s.digits !== 'lat' ? 'ar' : 'lat'; } catch (e) { return isAr() ? 'ar' : 'lat'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function SURAS() { return window.QSURAS || []; }
  function AY() { return window.AYTEXT || []; }
  function gidx(s, a) { return SURAS()[s - 1].start + (a - 1); }
  function range() {
    var s = +suraSel.value || 1, su = SURAS()[s - 1];
    if (!su) return null;
    var f = Math.max(1, Math.min(su.ayas, Math.floor(+fromIn.value || 1)));
    var t = Math.max(f, Math.min(su.ayas, Math.floor(+toIn.value || f)));
    return {s:s, f:f, t:t, su:su};
  }
  function expectedText() {
    var r = range(); if (!r) return '';
    var out = [];
    for (var a = r.f; a <= r.t; a++) out.push(AY()[gidx(r.s, a)]);
    return out.join(' ');
  }
  function paintText() {
    var r = range(); if (!r) return;
    fromIn.max = r.su.ayas; toIn.max = r.su.ayas;
    fromIn.value = r.f; toIn.value = r.t;
    var html = '';
    for (var a = r.f; a <= r.t; a++) {
      html += '<p class="hzay">' + AY()[gidx(r.s, a)] + ' <span class="num">' + L('الآية ', 'Ayah ') + arn(a) + '</span></p>';
    }
    txtEl.innerHTML = html;
  }

  function showProgress(p) {
    if (!bar) return;
    if (p == null) { bar.hidden = true; return; }
    bar.hidden = false; fill.style.width = Math.max(2, Math.min(100, p)) + '%';
  }
  function choice() {
    intro.hidden = false;
    rec.hidden = true;
  }
  function open() { if (window.QTS.ready()) enter(); else choice(); }
  function download(kind) {
    if (loading || analysing) return;
    loading = true;
    choices.forEach(function (b) { b.disabled = true; });
    var files = {}, prev = -1;
    prog.textContent = L('جارٍ تجهيز ملفات التشغيل…', 'Preparing the runtime…');
    window.QTS.load(kind, function (p) {
      if (!p || !/\.onnx$/.test(p.file || '')) return;
      if (p.status === 'progress' && p.loaded >= 0) files[p.file] = p.loaded;
      var loaded = Object.keys(files).reduce(function (sum, name) { return sum + files[name]; }, 0);
      var pct = Math.max(0, Math.min(99, Math.round(loaded / window.QTS.bytes(kind) * 100)));
      if (pct <= prev || !pct) return;
      prev = pct;
      showProgress(pct);
      prog.textContent = L('تنزيل النموذج: ' + arn(pct) + '٪', 'Model download: ' + pct + '%');
    }).then(function () {
      prog.textContent = '';
      if (!document.getElementById('tsmSheet').hidden) enter();
    }).catch(function (e) {
      console.warn('Recitation model unavailable', e);
      prog.textContent = L('تعذّر تجهيز النموذج. تحقّق من الاتصال والمساحة المتاحة، أو تابع دون تنزيل.', 'Could not prepare the model. Check your connection and available storage, or continue without downloading.');
    }).finally(function () {
      showProgress(null);
      choices.forEach(function (b) { b.disabled = false; });
      loading = false;
    });
  }

  function enter() {
    if (!SURAS().length) return;
    intro.hidden = true;
    rec.hidden = false;
    var kind = window.QTS.ready();
    useLabel.textContent = kind === 'light' ? L('النموذج المستخدم: الخفيف', 'Current model: light') : L('النموذج المستخدم: الأكبر', 'Current model: larger');
    if (!suraSel.options.length) {
      suraSel.innerHTML = SURAS().map(function (s, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + s.name + '</option>'; }).join('');
      suraSel.value = String(window.qSuraNow || 1);
      fromIn.value = 1; toIn.value = 1;
      paintText();
    }
  }

  function startRec() {
    if (recording || pendingMic || analysing || !window.QTS.ready()) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      stateEl.textContent = L('هذا المتصفح لا يدعم الميكروفون.', 'Microphone not supported here.');
      return;
    }
    var id = ++runId, exp = expectedText(), chunks = [];
    var stream;
    pendingMic = true; discard = false;
    switchBtn.disabled = true;
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (st) {
      stream = st;
      if (id !== runId || document.getElementById('tsmSheet').hidden) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        return;
      }
      try { mediaRec = new MediaRecorder(stream, { mimeType: 'audio/webm' }); } catch (e) { mediaRec = new MediaRecorder(stream); }
      mediaRec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      mediaRec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        if (id === runId && !discard && chunks.length) run(new Blob(chunks, { type: mediaRec.mimeType }), exp, id);
        else if (!analysing && !recording && !pendingMic) { switchBtn.disabled = false; recBtn.disabled = false; }
      };
      mediaRec.start();
      recording = true; t0 = Date.now();
      recBtn.textContent = L('أوقف التسجيل وحلّل التلاوة', 'Stop and check');
      recBtn.classList.add('rec');
      timer = setInterval(function () {
        var s = Math.floor((Date.now() - t0) / 1000);
        stateEl.textContent = L('مدة التسجيل: ' + arn(s) + ' ثانية', 'Recording time: ' + s + 's');
        if (s >= 120) stopRec();
      }, 300);
    }).catch(function () {
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      if (id === runId) stateEl.textContent = L('يلزم إذن الميكروفون لتسجيل التلاوة.', 'Microphone permission is needed to record.');
    }).finally(function () {
      pendingMic = false;
      if (!recording && !analysing) switchBtn.disabled = false;
    });
  }
  function stopRec() {
    if (!recording) return;
    recording = false;
    clearInterval(timer);
    recBtn.textContent = L('ابدأ التسميع', 'Start reciting');
    recBtn.classList.remove('rec');
    recBtn.disabled = true;
    try { mediaRec.stop(); } catch (e) { recBtn.disabled = false; switchBtn.disabled = false; }
  }
  function close() {
    runId++; discard = true;
    stopRec();
    stateEl.textContent = '';
  }
  function run(blob, exp, id) {
    if (analysing || !window.QTS.ready()) return;
    analysing = true; recBtn.disabled = true; switchBtn.disabled = true;
    stateEl.textContent = L('جارٍ تحليل التلاوة على جهازك…', 'Checking the recitation on your device…');
    resEl.innerHTML = '';
    blob.arrayBuffer().then(window.QTS.decode).then(window.QTS.transcribe).then(function (text) {
      if (id !== runId) return;
      render(window.QTS.compare(exp, text), text);
      stateEl.textContent = '';
    }).catch(function (e) {
      console.warn('Could not analyse recording', e);
      if (id === runId) stateEl.textContent = L('تعذّر تحليل التسجيل. حاول مرة أخرى.', 'Could not check the recording. Try again.');
    }).finally(function () { analysing = false; recBtn.disabled = false; switchBtn.disabled = false; });
  }
  function escapeText(text) {
    return String(text).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; });
  }
  function render(cmp, heard) {
    var html = '<div class="tsmscore"><b>' + arn(cmp.pct) + '%</b><span>' + L('مطابقة الكلمات آليًا', 'Automated word match') + '</span></div>';
    html += '<p class="tsmwords">' + cmp.ops.map(function (o) {
      if (o.t === 'ok') return '<span class="w ok">' + o.e + '</span>';
      if (o.t === 'sub') return '<span class="w sub" title="' + L('سمعت: ', 'heard: ') + o.g + '">' + o.e + '</span>';
      if (o.t === 'miss') return '<span class="w miss">' + o.e + '</span>';
      return '';
    }).join(' ') + '</p>';
    html += '<p class="tsmlegend">' + L('الأحمر: كلمة اختلفت عما تعرّف عليه التطبيق. البرتقالي: كلمة لم يتعرّف عليها. الكلمات التي التقطها: «', 'Red: a word differs from what the app recognized. Orange: a word was not recognized. The app heard: «') + escapeText(heard || '…') + '»</p>';
    resEl.innerHTML = html;
  }

  function init() {
    intro = document.getElementById('tsmIntro');
    if (!intro) return;
    rec = document.getElementById('tsmRec');
    bar = document.getElementById('tsmBar'); fill = document.getElementById('tsmFill');
    prog = document.getElementById('tsmProg');
    choices = Array.from(intro.querySelectorAll('[data-tsm-model]')); skip = document.getElementById('tsmSkip');
    switchBtn = document.getElementById('tsmSwitch'); useLabel = document.getElementById('tsmUsing');
    suraSel = document.getElementById('tsmSura'); fromIn = document.getElementById('tsmFrom'); toIn = document.getElementById('tsmTo');
    txtEl = document.getElementById('tsmText'); recBtn = document.getElementById('tsmRecBtn');
    stateEl = document.getElementById('tsmState'); resEl = document.getElementById('tsmResult');
    choices.forEach(function (b) { b.addEventListener('click', function () { download(b.dataset.tsmModel); }); });
    skip.addEventListener('click', function () { if (window.QAPP) QAPP.closeAll(); });
    switchBtn.addEventListener('click', choice);
    recBtn.addEventListener('click', function () { if (recording) stopRec(); else startRec(); });
    suraSel.addEventListener('change', function () { fromIn.value = 1; toIn.value = 1; paintText(); });
    fromIn.addEventListener('change', paintText);
    toIn.addEventListener('change', paintText);
  }
  window.QTSIM = {
    open: open, close: close,
    runWithAudio: function (blob) { enter(); run(blob, expectedText(), ++runId); },
    runWithText: function (heard) { enter(); render(window.QTS.compare(expectedText(), heard), heard); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
