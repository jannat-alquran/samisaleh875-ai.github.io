/* Extra English layer for the tool and calendar pages: dynamic labels the shared
   dictionary does not cover, Arabic-Indic digits in live counters, and Arabic
   devotional texts and long Arabic notes, which stay on the Arabic page until the
   English edition has been reviewed. */
(function () {
  'use strict';
  document.documentElement.setAttribute('data-extra', '1');
  if (document.documentElement.lang !== 'en') return;

  var D = {
    '\u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629': 'Next prayer',
    '\u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u0642\u0627\u062f\u0645\u0629': 'Next prayer',
    '\u0627\u0644\u062c\u0645\u0647\u0648\u0631': 'Majority', '\u0631\u0648\u0627\u064a\u0629': 'narration',
    '\u0627\u0644\u0645\u062f\u064a\u0646\u0629': 'City', '\u0627\u0644\u0637\u0631\u064a\u0642\u0629': 'Method',
    '\u0627\u0644\u062d\u0627\u0644\u064a': 'Current', '\u0627\u0644\u0648\u0642\u062a \u0627\u0644\u062d\u0627\u0644\u064a': 'Current time',
    '\u0627\u0644\u0645\u062a\u0628\u0642\u064a': 'Remaining', '\u0639\u062f\u0651': 'Count',
    '\u0645\u0631\u0629': 'time', '\u0645\u0631\u0627\u062a': 'times', '\u0648\u0627\u062d\u062f\u0629': 'once',
    '\u062f\u0631\u062c\u0629': 'degrees', '\u062f\u0631\u062c\u0627\u062a': 'degrees',
    '\u0627\u0644\u0634\u0631\u0648\u0642': 'Sunrise', '\u0627\u0644\u0638\u0647\u0631': 'Dhuhr',
    '\u0627\u0644\u0639\u0635\u0631': 'Asr', '\u0627\u0644\u0645\u063a\u0631\u0628': 'Maghrib', '\u0627\u0644\u0639\u0634\u0627\u0621': 'Isha',
    '\u0627\u0644\u0641\u062c\u0631': 'Fajr',
    '\u0627\u0644\u064a\u0648\u0645': 'Today', '\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0622\u0646 \u0641\u064a': 'Time now in',
    '\u0634\u0645\u0627\u0644\u064b\u0627': 'north', '\u0634\u0631\u0642\u064b\u0627': 'east',
    '\u0632\u0627\u0648\u064a\u0629': 'angle', '\u0648\u0632\u0627\u0648\u064a\u0629': 'and angle',
    '\u0639\u0644\u0649 \u0645\u0630\u0647\u0628': 'by the', '\u0627\u0644\u0638\u0644 \u0645\u062b\u0644\u0647': 'shadow equal to its length',
    '\u0628\u0632\u0627\u0648\u064a\u0629': 'at an angle of', '\u062a\u062d\u062a \u0627\u0644\u0623\u0641\u0642': 'below the horizon',
    '\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0643\u0639\u0628\u0629 \u0646\u062d\u0648': 'Distance to the Kaaba about',
    '\u0648\u0627\u0644\u0627\u062a\u062c\u0627\u0647': 'and the bearing',
    '\u0643\u0645': 'km', '\u0646\u062d\u0648': 'about',
    '\u0623\u0645 \u0627\u0644\u0642\u0631\u0649': 'Umm al-Qura',
    '\u062f\u0627\u0626\u0631\u0629 \u0627\u0644\u0634\u0624\u0648\u0646 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a\u0629 \u0628\u062f\u0628\u064a': 'Dubai Islamic Affairs Department',
    '\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0634\u0624\u0648\u0646 \u0627\u0644\u062f\u064a\u0646\u064a\u0629 \u0627\u0644\u062a\u0631\u0643\u064a\u0629': 'Turkish Presidency of Religious Affairs',
    '\u0631\u0627\u0628\u0637\u0629 \u0627\u0644\u0639\u0627\u0644\u0645 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a': 'Muslim World League',
    '\u0627\u0644\u062c\u0645\u0639\u064a\u0629 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a\u0629 \u0644\u0623\u0645\u0631\u064a\u0643\u0627 \u0627\u0644\u0634\u0645\u0627\u0644\u064a\u0629': 'Islamic Society of North America',
    '\u0627\u0644\u0647\u064a\u0626\u0629 \u0627\u0644\u0645\u0635\u0631\u064a\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \u0644\u0644\u0645\u0633\u0627\u062d\u0629': 'Egyptian Survey Authority',
    '\u062c\u0627\u0645\u0639\u0629 \u0627\u0644\u0639\u0644\u0648\u0645 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a\u0629 \u0628\u0643\u0631\u0627\u062a\u0634\u064a': 'University of Islamic Sciences, Karachi',
    '\u0645\u0642\u062f\u064a\u0634\u0648': 'Mogadishu', '\u062c\u0627\u0643\u0631\u062a\u0627': 'Jakarta',
    '\u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629': 'Makkah', '\u0627\u0644\u0628\u0627\u0642\u064a': 'remaining', '\u0627\u0644\u0645\u062a\u0628\u0642\u064a \u0645\u0646': 'time left in', '\u064a\u0648\u0645': 'day', '\u0648\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0632\u0645\u0646\u064a\u0629': 'and the time zone', '\u064a\u064f\u0642\u0627\u0644': 'It is said'
  };
  var UNITS = { '\u0633': 'h', '\u062f': 'm', '\u062b': 's' };
  var DIG = { '\u0660': '0', '\u0661': '1', '\u0662': '2', '\u0663': '3', '\u0664': '4',
              '\u0665': '5', '\u0666': '6', '\u0667': '7', '\u0668': '8', '\u0669': '9' };
  var AR = /[\u0600-\u06FF]/;
  var KEYS = Object.keys(D).sort(function (a, b) { return b.length - a.length; });

  function digits(t) { return t.replace(/[\u0660-\u0669]/g, function (c) { return DIG[c] || c; }); }

  function fixText(t) {
    var out = digits(t);
    for (var i = 0; i < KEYS.length; i++) if (out.indexOf(KEYS[i]) !== -1) out = out.split(KEYS[i]).join(D[KEYS[i]]);
    out = out.replace(/(\d)\s*([\u0633\u062f\u062b])(?=\s|$)/g, function (m, d, u) { return d + ' ' + (UNITS[u] || u); });
    out = out.replace(/(\d{1,2}:\d{2})\s*\u0645(?=\s|$)/g, '$1 PM');   /* time marker */
    out = out.replace(/(\d{4})\s*\u0645(?=\s|$)/g, '$1');
    out = out.replace(/^\u0648(?=[A-Za-z])/, '').replace(/\s\u0648(?=[A-Za-z])/g, ' and ');              /* Gregorian year marker */
    return out;
  }

  /* Devotional Arabic and long Arabic notes stay on the Arabic page for now. */
  function devotional(t) {
    if (/[\u064B-\u0652]/.test(t) && t.length > 18) return true;
    if (/\u0631\u0648\u0627\u0647|\u0627\u0644\u0628\u062e\u0627\u0631\u064a|\u0645\u0633\u0644\u0645|\u0627\u0644\u0623\u0644\u0628\u0627\u0646\u064a/.test(t)) return true;
    var words = t.trim().split(/\s+/);
    var arabic = words.filter(function (w) { return AR.test(w); }).length;
    return words.length >= 6 && arabic >= words.length - 1;
  }
  function hideDevotional() {
    var secs = ['adhkar', 'sibha'], i, j;
    for (i = 0; i < secs.length; i++) {
      var sec = document.getElementById(secs[i]);
      if (!sec) continue;
      var els = sec.querySelectorAll('*');
      for (j = 0; j < els.length; j++) {
        var el = els[j];
        if (el.children.length === 0 && devotional(el.textContent || '')) el.style.display = 'none';
      }
    }
    var sec2 = document.getElementById('adhkar');
    if (sec2 && !document.getElementById('adEnNote')) {
      var note = document.createElement('p');
      note.className = 'en-note'; note.id = 'adEnNote';
      note.innerHTML = 'The Arabic adhkar are kept on <a href="https://samisaleh875-ai.github.io/adawat/#adhkar">the Arabic tools page</a> '
        + 'until the English edition has been reviewed. The prayer times, the qibla and the counter all work here.';
      var h2 = sec2.querySelector('h2');
      if (h2 && h2.parentNode) h2.parentNode.insertBefore(note, h2.nextSibling);
    }
    var chips = document.getElementById('sibDhikr');
    if (chips && AR.test(chips.textContent || '')) chips.style.display = 'none';
  }

  function heavy(el) {
    var t = el.textContent || '', words = t.trim().split(/\s+/);
    var arabic = words.filter(function (w) { return AR.test(w); }).length;
    return words.length >= 8 && arabic >= words.length * 0.6;
  }
  function hideNotes() {
    var main = document.querySelector('main') || document.body, els = main.querySelectorAll('li, p, div, td, dd, blockquote, article');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (devotional(el.textContent || '')) el.style.display = 'none';
      else if (heavy(el)) {
        var kids = el.querySelectorAll('*'), deeper = false;
        for (var j = 0; j < kids.length; j++) if (heavy(kids[j])) { deeper = true; break; }
        if (!deeper) el.style.display = 'none';
      }
    }
  }

  function fixTail(t) {
    return t.replace(/(\d)\s*\u0645(\s*)$/, '$1 PM$2')
            .replace(/(^|\s)\u0645(\s*)$/, '$1PM$2');
  }
  function sweep() {
    hideDevotional(); hideNotes();
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n, batch = [];
    while ((n = w.nextNode())) { if (n.nodeValue && AR.test(n.nodeValue)) batch.push(n); }
    /* a bare unit letter next to a number ("5 س") becomes 5 h */
    var units = document.querySelectorAll('body *');
    for (var u = 0; u < units.length; u++) {
      var el = units[u];
      if (el.children.length) continue;
      var tx = (el.textContent || '').trim();
      if (tx === '\u0633' || tx === '\u062f' || tx === '\u062b') {
        var par = el.parentNode, pt = (par && par.textContent) || '';
        if (/\d/.test(pt)) { el.textContent = (tx === '\u0633' ? 'h' : tx === '\u062f' ? 'm' : 's'); }
      }
    }
    for (var i = 0; i < batch.length; i++) {
      var node = batch[i], t = node.nodeValue, out = fixText(t);
      if (out !== t) node.nodeValue = out;
    }
  }

  var timer = null;
  function go() {
    sweep();
    [400, 1200, 2500, 4000].forEach(function (ms) { setTimeout(sweep, ms); });
    try {
      new MutationObserver(function () {
        if (timer) return;
        timer = setTimeout(function () { timer = null; sweep(); }, 200);
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  }

  /* The countdown and the highlighted row build new nodes on every tick, so keep
     fixing them on a short interval as well. */
  var S = String.fromCharCode(0x0633), Dd = String.fromCharCode(0x062F), Th = String.fromCharCode(0x062B);
  var BQ = String.fromCharCode(0x0627, 0x0644, 0x0628, 0x0627, 0x0642, 0x064A);
  function tick() {
    var els = document.querySelectorAll('body *'), i;
    for (i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length) continue;
      var t = (el.textContent || '').trim();
      if (!t) continue;
      if (t === S) el.textContent = 'h';
      else if (t === Dd) el.textContent = 'm';
      else if (t === Th) el.textContent = 's';
      else if (t === BQ) el.textContent = 'remaining';
      else if (t.indexOf(BQ) !== -1) el.textContent = t.split(BQ).join('remaining');
      else {
        var norm = t.replace(/[\u064B-\u0652\u0670]/g, '');
        if (norm === BQ || norm === '\u00b7 ' + BQ || norm === BQ + ' \u00b7') el.textContent = 'remaining';
      }
    }
  }
  setInterval(tick, 400);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
