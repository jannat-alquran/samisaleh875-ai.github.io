/* المكتبة الإسلامية — /maktaba/ — بحث وتصفية وترقيم فوق بيانات مِعراج */
(function () {
  "use strict";
  var V = "20261229m1";
  var DATA = "data/";

  var M = null, CH = [], START = [], all = [], sidx = [], loaded = {}, pend = {};
  var loadedCount = 0, loadingAll = false, searchReady = false;
  var facets = null, facetsReq = null;
  var state = { q: "", cat: "", sub: "", src: "", page: 1 };
  var renderToken = 0, debTimer = null;

  var qEl = document.getElementById("q");
  var listEl = document.getElementById("list");
  var cntEl = document.getElementById("cnt");
  var emptyEl = document.getElementById("empty");
  var pagerEl = document.getElementById("pager");
  var pinfoEl = document.getElementById("pinfo");
  var statusEl = document.getElementById("status");
  var catRow = document.getElementById("catRow");
  var subSel = document.getElementById("sub");
  var srcSel = document.getElementById("src");
  var resetBtn = document.getElementById("reset");

  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) {
    return String(n).replace(/\d/g, function (d) { return AR[+d]; });
  }
  function fmt(n) {
    return ar(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "٬"));
  }
  function books(n) {
    if (n === 1) return "كتاب واحد";
    if (n === 2) return "كتابان";
    if (n >= 3 && n <= 10) return fmt(n) + " كتب";
    return fmt(n) + " كتابًا";
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function safeUrl(u) {
    u = String(u == null ? "" : u).trim();
    return /^https?:\/\//i.test(u) ? u : "";
  }
  function norm(s) {
    return String(s == null ? "" : s)
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[\u200c-\u200f\u202a-\u202e]/g, "")
      .toLowerCase().replace(/\s+/g, " ").trim();
  }

  function getJSON(url) {
    return fetch(url, { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }

  function chunkOf(gi) {
    var lo = 0, hi = START.length - 1;
    while (lo < hi) {
      var mid = (lo + hi + 1) >> 1;
      if (START[mid] <= gi) lo = mid; else hi = mid - 1;
    }
    return lo;
  }

  function ensureChunk(i) {
    if (loaded[i]) return Promise.resolve();
    if (pend[i]) return pend[i];
    pend[i] = getJSON(DATA + CH[i].f + "?v=" + V).then(function (arr) {
      var base = START[i];
      for (var j = 0; j < arr.length; j++) {
        all[base + j] = arr[j];
        sidx[base + j] = norm(arr[j][1] + " " + arr[j][2] + " " + (arr[j][4] || ""));
      }
      loaded[i] = true;
      loadedCount++;
      if (loadedCount === CH.length) searchReady = true;
      return true;
    });
    return pend[i];
  }

  function ensureFacets() {
    if (facets) return Promise.resolve(facets);
    if (facetsReq) return facetsReq;
    facetsReq = getJSON(DATA + "facets.json?v=" + V).then(function (f) {
      facets = f;
      return f;
    });
    return facetsReq;
  }

  function decode(str) {
    var out = [], prev = 0, parts = String(str).split(",");
    for (var i = 0; i < parts.length; i++) {
      prev += parseInt(parts[i], 16);
      out.push(prev);
    }
    return out;
  }
  function facetList() {
    var lists = [];
    if (state.cat && facets.cats[state.cat]) lists.push(decode(facets.cats[state.cat]));
    if (state.sub && facets.subs[state.sub]) lists.push(decode(facets.subs[state.sub]));
    if (state.src && facets.srcs[state.src]) lists.push(decode(facets.srcs[state.src]));
    if (!lists.length) return null;
    lists.sort(function (a, b) { return a.length - b.length; });
    var base = lists[0];
    for (var k = 1; k < lists.length; k++) {
      var other = lists[k], out = [], i = 0, j = 0;
      while (i < base.length && j < other.length) {
        if (base[i] === other[j]) { out.push(base[i]); i++; j++; }
        else if (base[i] < other[j]) i++;
        else j++;
      }
      base = out;
    }
    return base;
  }

  function loadAll() {
    if (loadingAll || searchReady) return;
    loadingAll = true;
    var queue = [], i;
    for (i = 0; i < CH.length; i++) if (!loaded[i]) queue.push(i);
    var pos = 0, active = 0;
    function pump() {
      while (active < 4 && pos < queue.length) {
        (function (idx) {
          active++;
          ensureChunk(idx).then(function () { active--; tick(); pump(); },
            function () { active--; tick(); pump(); });
        })(queue[pos++]);
      }
      if (active === 0 && pos >= queue.length) { loadingAll = false; tick(); }
    }
    function tick() {
      if (!state.q) return;
      if (statusEl) statusEl.textContent = searchReady ? "" :
        ("جارٍ تحميل بقية المكتبة للبحث… " + ar(loadedCount) + " من " + ar(CH.length));
      if (searchReady || loadedCount % 3 === 0) render();
    }
    pump();
  }

  function matches(hay, tokens) {
    for (var i = 0; i < tokens.length; i++) if (hay.indexOf(tokens[i]) === -1) return false;
    return true;
  }

  function render() {
    var token = ++renderToken;
    var needFacets = !!(state.cat || state.sub || state.src);
    var q = norm(state.q);
    var tokens = q ? q.split(" ").filter(Boolean) : [];
    var prep = needFacets ? ensureFacets() : Promise.resolve();
    prep.then(function () {
      if (token !== renderToken) return;
      var list = needFacets ? facetList() : null;
      var partial = false;
      if (tokens.length) {
        if (!searchReady) { loadAll(); partial = true; }
        var out = [];
        var n = list ? list.length : M.total;
        var titleTok = tokens[0];
        var ranked = [];
        for (var i = 0; i < n; i++) {
          var gi = list ? list[i] : i;
          if (!loaded[chunkOf(gi)]) continue;
          var h = sidx[gi];
          if (!h || !matches(h, tokens)) continue;
          var r = all[gi];
          var rank = norm(r[1]).indexOf(titleTok) > -1 ? 0 : 1;
          if (rank === 0) out.push(gi); else ranked.push(gi);
        }
        list = out.concat(ranked);
      }
      paint(list, partial, token, tokens.length > 0);
    }, function () {
      if (token !== renderToken) return;
      if (cntEl) cntEl.textContent = "تعذّر تحميل بيانات المكتبة. حدّث الصفحة للمحاولة من جديد.";
    });
  }

  function paint(list, partial, token, isSearch) {
    var total = list ? list.length : M.total;
    lastTotal = total;
    var ps = M.pageSize;
    var pages = Math.max(1, Math.ceil(total / ps));
    if (!partial && state.page > pages) state.page = pages;
    if (state.page < 1) state.page = 1;
    var start = (state.page - 1) * ps;
    var end = Math.min(total, start + ps);
    var gis = [], i;
    if (list) { for (i = start; i < end; i++) gis.push(list[i]); }
    else { for (i = start; i < end; i++) gis.push(i); }

    if (cntEl) {
      if (isSearch || state.cat || state.sub || state.src) {
        cntEl.innerHTML = "النتائج: <b>" + books(total) + "</b>" + (partial ? " — جارٍ البحث في بقية المكتبة" : "");
      } else {
        cntEl.innerHTML = "المكتبة: <b>" + books(total) + "</b> — مرتّبة بالعنوان";
      }
    }
    if (statusEl) statusEl.textContent = partial ? ("جارٍ تحميل بقية المكتبة للبحث… " + ar(loadedCount) + " من " + ar(CH.length)) : "";

    renderPager(pages, total, start, end);

    if (!gis.length) {
      listEl.innerHTML = "";
      if (emptyEl) emptyEl.classList.add("on");
      if (pinfoEl) pinfoEl.textContent = "";
      return;
    }
    if (emptyEl) emptyEl.classList.remove("on");

    var byChunk = {}, order = [];
    for (i = 0; i < gis.length; i++) {
      var c = chunkOf(gis[i]);
      if (!byChunk[c]) { byChunk[c] = []; order.push(c); }
      byChunk[c].push(gis[i]);
    }
    Promise.all(order.map(ensureChunk)).then(function () {
      if (token !== renderToken) return;
      var html = [], k;
      for (k = 0; k < gis.length; k++) html.push(cardHTML(all[gis[k]]));
      listEl.innerHTML = html.join("");
      if (pinfoEl) {
        pinfoEl.textContent = "صفحة " + ar(state.page) + " من " + ar(pages) +
          " · من " + ar(start + 1) + " إلى " + ar(end) + " من " + fmt(total);
      }
    });
  }

  function cardHTML(r) {
    if (!r) return "";
    var url = safeUrl(r[6]);
    var tags = "";
    if (r[4]) tags += '<span class="tag">' + esc(r[4]) + "</span>";
    if (r[5]) tags += '<span class="tag r">' + esc(r[5]) + "</span>";
    if (r[8]) tags += '<span class="tag flag">قد يحتاج فتح من متصفح</span>';
    var btn = url
      ? '<a class="go btn" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">تحميل/قراءة على المصدر ←</a>'
      : '<span class="tag r">الرابط غير متاح</span>';
    return '<article class="bk">' +
      "<h3>" + esc(r[1]) + "</h3>" +
      '<p class="au"><span>المؤلف:</span> ' + esc(r[2]) + "</p>" +
      (tags ? '<div class="tags">' + tags + "</div>" : "") +
      '<div class="ft">' + btn +
      (r[7] ? '<span class="sn">المصدر: <b>' + esc(r[7]) + "</b></span>" : "") +
      "</div></article>";
  }

  function renderPager(pages, total, start, end) {
    if (!pagerEl) return;
    if (pages <= 1) { pagerEl.innerHTML = ""; return; }
    var p = state.page, out = [], w = [];
    var from = Math.max(1, p - 2), to = Math.min(pages, p + 2);
    out.push('<button type="button" data-p="' + (p - 1) + '"' + (p === 1 ? " disabled" : "") + '>السابق</button>');
    if (from > 1) { w.push(1); if (from > 2) w.push(0); }
    for (var i = from; i <= to; i++) w.push(i);
    if (to < pages) { if (to < pages - 1) w.push(0); w.push(pages); }
    for (var k = 0; k < w.length; k++) {
      if (w[k] === 0) out.push('<span class="dots">…</span>');
      else out.push('<button type="button" data-p="' + w[k] + '"' + (w[k] === p ? ' aria-current="page"' : "") + ">" + ar(w[k]) + "</button>");
    }
    out.push('<button type="button" data-p="' + (p + 1) + '"' + (p === pages ? " disabled" : "") + '>التالي</button>');
    pagerEl.innerHTML = out.join("");
  }

  function syncHash() {
    var h = [];
    if (state.q) h.push("q=" + encodeURIComponent(state.q));
    if (state.cat) h.push("c=" + encodeURIComponent(state.cat));
    if (state.sub) h.push("s=" + encodeURIComponent(state.sub));
    if (state.src) h.push("m=" + encodeURIComponent(state.src));
    if (state.page > 1) h.push("p=" + state.page);
    var url = location.pathname + location.search + (h.length ? "#" + h.join("&") : "");
    try { history.replaceState(null, "", url); } catch (e) {}
  }

  function readHash() {
    var h = location.hash.replace(/^#/, "");
    if (!h) return;
    h.split("&").forEach(function (kv) {
      var i = kv.indexOf("=");
      if (i < 0) return;
      var k = kv.slice(0, i), v = decodeURIComponent(kv.slice(i + 1));
      if (k === "q") state.q = v;
      else if (k === "c") state.cat = v;
      else if (k === "s") state.sub = v;
      else if (k === "m") state.src = v;
      else if (k === "p") state.page = Math.max(1, parseInt(v, 10) || 1);
    });
  }

  function go(p) {
    var pages = Math.max(1, Math.ceil((lastTotal || M.total) / M.pageSize));
    if (p < 1 || p > pages || p === state.page) return;
    state.page = p;
    syncHash();
    render();
    var anchor = document.getElementById("lib");
    if (anchor && anchor.scrollIntoView) anchor.scrollIntoView({ block: "start" });
  }
  var lastTotal = 0;

  function buildFacetsUI() {
    var html = ['<button type="button" class="chip" data-c="" aria-pressed="true">كل التصنيفات</button>'];
    for (var i = 0; i < M.cats.length; i++) {
      var c = M.cats[i];
      html.push('<button type="button" class="chip" data-c="' + esc(c.k) + '" aria-pressed="false">' +
        esc(c.l) + " (" + fmt(c.n) + ")</button>");
    }
    catRow.innerHTML = html.join("");
    var opts = ['<option value="">كل الموضوعات (' + fmt(M.total) + ")</option>"];
    opts.push('<option value="__none">غير مصنّف بموضوع (' + fmt(M.subless) + ")</option>");
    for (var j = 0; j < M.subs.length; j++) {
      opts.push('<option value="' + esc(M.subs[j].l) + '">' + esc(subjLabel(M.subs[j].l)) + " (" + fmt(M.subs[j].n) + ")</option>");
    }
    subSel.innerHTML = opts.join("");
    var sopts = ['<option value="">كل المصادر</option>'];
    for (var k = 0; k < M.srcs.length; k++) {
      sopts.push('<option value="' + esc(M.srcs[k].l) + '">' + esc(M.srcs[k].l) + " (" + fmt(M.srcs[k].n) + ")</option>");
    }
    srcSel.innerHTML = sopts.join("");
  }

  function subjLabel(s) {
    return String(s).replace(/القرآن/g, "القرءان");
  }

  function applyHashToUI() {
    qEl.value = state.q;
    var chips = catRow.querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute("aria-pressed", chips[i].getAttribute("data-c") === state.cat ? "true" : "false");
    }
    subSel.value = state.sub;
    srcSel.value = state.src;
  }

  function bind() {
    qEl.addEventListener("input", function () {
      clearTimeout(debTimer);
      var v = qEl.value;
      debTimer = setTimeout(function () {
        state.q = v; state.page = 1; syncHash(); render();
      }, 120);
    });
    catRow.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".chip") : null;
      if (!b) return;
      state.cat = b.getAttribute("data-c") || "";
      state.page = 1;
      applyHashToUI(); syncHash(); render();
    });
    subSel.addEventListener("change", function () {
      state.sub = subSel.value; state.page = 1; syncHash(); render();
    });
    srcSel.addEventListener("change", function () {
      state.src = srcSel.value; state.page = 1; syncHash(); render();
    });
    resetBtn.addEventListener("click", function () {
      state.q = ""; state.cat = ""; state.sub = ""; state.src = ""; state.page = 1;
      qEl.value = ""; applyHashToUI(); syncHash(); render();
    });
    window.addEventListener("hashchange", function () {
      var before = JSON.stringify(state);
      state = { q: "", cat: "", sub: "", src: "", page: 1 };
      readHash();
      if (JSON.stringify(state) === before) return;
      applyHashToUI();
      render();
    });
    pagerEl.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-p]") : null;
      if (!b) return;
      go(parseInt(b.getAttribute("data-p"), 10));
    });
  }

  function start() {
    getJSON(DATA + "manifest.json?v=" + V).then(function (m) {
      M = m;
      CH = m.chunks;
      var acc = 0;
      for (var i = 0; i < CH.length; i++) { START.push(acc); acc += CH[i].n; }
      readHash();
      buildFacetsUI();
      applyHashToUI();
      bind();
      render();
    }, function () {
      if (cntEl) cntEl.textContent = "تعذّر تحميل فهرس المكتبة. تأكّد من الاتصال ثم حدّث الصفحة.";
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
