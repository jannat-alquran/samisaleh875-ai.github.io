/* التسميع: نموذج اختياري يُنزَّل عند الطلب لتحليل التلاوة على الجهاز. */
(function () {
  'use strict';
  var LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2';
  var MODELS = {
    light: { id: 'Sharjeelbaig/whisper-tiny-ar-quran-onnx', revision: 'cd93bdec117adc2f84d6c4ab91c10164a2e9bee9', bytes: 63059777 },
    full: { id: 'nael239/tasme3-whisper-base-ar-quran-web', revision: 'de82316c38fe2a9f03217aad7eb5865877cc0899', bytes: 103452849 }
  };
  var libP = null, pipeP = null, asr = null, activeModel = null, analysing = false;

  function lib() {
    if (libP) return libP;
    libP = import(LIB).then(function (m) {
      var env = m.env;
      env.allowLocalModels = false;
      env.useBrowserCache = true;
      try { env.backends.onnx.wasm.numThreads = 1; } catch (e) {}
      try { env.backends.onnx.wasm.proxy = false; } catch (e) {}
      return m;
    }).catch(function (err) { libP = null; throw err; });
    return libP;
  }
  function model(kind, onProgress) {
    if (!Object.prototype.hasOwnProperty.call(MODELS, kind)) return Promise.reject(new Error('Unknown model'));
    if (asr && activeModel === kind) return Promise.resolve(asr);
    if (pipeP || analysing) return Promise.reject(new Error('Model in use'));
    var asset = MODELS[kind], old = asr;
    asr = null; activeModel = null;
    pipeP = Promise.resolve().then(function () { if (old) return old.dispose(); }).then(lib).then(function (m) {
      return m.pipeline('automatic-speech-recognition', asset.id, {
        revision: asset.revision,
        dtype: { encoder_model: kind === 'light' ? 'fp32' : 'q8', decoder_model_merged: 'q8' },
        device: 'wasm',
        progress_callback: function (p) { if (onProgress) onProgress(p); }
      });
    }).then(function (p) { asr = p; activeModel = kind; return p; })
      .finally(function () { pipeP = null; });
    return pipeP;
  }

  /* ---------- تحويل الصوت ---------- */
  function resample(buf, from, to) {
    if (from === to) return buf;
    var ratio = to / from, n = Math.round(buf.length * ratio), out = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var x = i / ratio, i0 = Math.floor(x), i1 = Math.min(buf.length - 1, i0 + 1), f = x - i0;
      out[i] = buf[i0] * (1 - f) + buf[i1] * f;
    }
    return out;
  }
  function decodeTo16k(arrayBuffer) {
    var AC = window.AudioContext || window.webkitAudioContext;
    var ctx = new AC();
    return ctx.decodeAudioData(arrayBuffer.slice(0)).then(function (audio) {
      var ch = audio.numberOfChannels > 1 ? 2 : 1;
      var data;
      if (ch === 1) data = audio.getChannelData(0).slice(0);
      else {
        var a = audio.getChannelData(0), b = audio.getChannelData(1);
        data = new Float32Array(a.length);
        for (var i = 0; i < a.length; i++) data[i] = (a[i] + b[i]) / 2;
      }
      var out = resample(data, audio.sampleRate, 16000);
      try { ctx.close(); } catch (e) {}
      return out;
    });
  }

  /* ---------- المقارنة ---------- */
  function normWords(t) {
    return String(t || '')
      .replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u06DF-\u06E8\u0653-\u0655]/g, '')
      .replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^\u0621-\u064A\s]/g, ' ')
      .replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  }
  function align(exp, got) {
    var n = exp.length, m = got.length;
    var d = [], i, j;
    for (i = 0; i <= n; i++) { d[i] = []; for (j = 0; j <= m; j++) d[i][j] = i === 0 ? j : (j === 0 ? i : 0); }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
      var cost = exp[i - 1] === got[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    }
    var ops = [];
    i = n; j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (exp[i - 1] === got[j - 1] ? 0 : 1)) {
        ops.push({ t: exp[i - 1] === got[j - 1] ? 'ok' : 'sub', e: exp[i - 1], g: got[j - 1], i: i - 1 });
        i--; j--;
      } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) { ops.push({ t: 'miss', e: exp[i - 1], i: i - 1 }); i--; }
      else { ops.push({ t: 'extra', g: got[j - 1] }); j--; }
    }
    return ops.reverse();
  }

  function compare(expectedText, heardText) {
    var exp = normWords(expectedText), got = normWords(heardText);
    var ops = align(exp, got);
    var ok = 0, sub = 0, miss = 0, extra = 0;
    ops.forEach(function (o) { if (o.t === 'ok') ok++; else if (o.t === 'sub') sub++; else if (o.t === 'miss') miss++; else extra++; });
    var pct = exp.length ? Math.round(ok / exp.length * 100) : 0;
    return { ops: ops, ok: ok, sub: sub, miss: miss, extra: extra, pct: pct, words: exp.length };
  }

  function transcribe(f32) {
    if (!asr || analysing) return Promise.reject(new Error('Model not ready'));
    analysing = true;
    return Promise.resolve().then(function () {
      return asr(f32, { language: 'ar', task: 'transcribe', chunk_length_s: 30, stride_length_s: 4, return_timestamps: false });
    }).then(function (out) { return (out && out.text) || ''; }).finally(function () { analysing = false; });
  }

  window.QTS = {
    ready: function () { return activeModel; },
    bytes: function (kind) { return MODELS[kind].bytes; },
    transcribe: transcribe,
    decode: decodeTo16k,
    compare: compare,
    load: model,
    norm: normWords
  };
})();
