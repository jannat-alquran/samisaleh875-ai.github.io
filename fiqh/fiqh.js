/* fiqh.js — بحث موسوعة الفقه الإسلامي · جَنَّةُ القُرءَانِ
   بحث موحّد في عناوين المسائل، مع تطبيع الهمزات والألف والتشكيل، وفلترة بالباب.
   لا يجمع أي بيانات، كله محلي في الصفحة. */
(function () {
  "use strict";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function an(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function norm(s) {
    s = (s || "").toString();
    s = s.replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, "");
    s = s.replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي");
    s = s.replace(/[^\u0621-\u064Aa-zA-Z0-9 ]/g, " ");
    return s.replace(/\s+/g, " ").trim();
  }
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  ready(function () {
    var dataEl = document.getElementById("fiqh-index");
    var input = document.getElementById("fiqh-q");
    var list = document.getElementById("tlist");
    var count = document.getElementById("fiqh-count");
    var empty = document.getElementById("fiqh-empty");
    var chips = document.querySelectorAll("#fiqh-filters [data-cat]");
    var xchips = document.querySelectorAll("#fiqh-extra [data-x]");
    var sel = document.getElementById("fiqh-src");
    if (!dataEl || !list) return;
    var items;
    try { items = JSON.parse(dataEl.textContent); } catch (e) { return; }
    var cat = "", onlyKh = false, src = "";
    var idx = items.map(function (it) {
      return { it: it, s: norm(it.t + " " + it.c + " " + (it.k || "")) };
    });
    function bookName(r) {
      var b = String(r || "").split("—")[0].split("\u2014")[0];
      return b.replace(/\s+/g, " ").trim();
    }
    if (sel) {
      var seen = {}, books = [];
      for (var i0 = 0; i0 < items.length; i0++) {
        var rs = items[i0].r || [];
        for (var j0 = 0; j0 < rs.length; j0++) {
          var b0 = bookName(rs[j0]);
          if (b0 && !seen[b0]) { seen[b0] = 1; books.push(b0); }
        }
      }
      books.sort();
      var opts = '<option value="">كل المراجع</option>';
      for (var b1 = 0; b1 < books.length; b1++) {
        opts += '<option value="' + books[b1] + '">' + books[b1] + '</option>';
      }
      sel.innerHTML = opts;
      sel.addEventListener("change", function () { src = this.value || ""; render(); });
    }
    function render() {
      var q = norm(input ? input.value : "");
      var shown = 0, html = "";
      for (var i = 0; i < idx.length; i++) {
        var r = idx[i];
        if (cat && r.it.cat !== cat) continue;
        if (onlyKh && !r.it.x) continue;
        if (src) {
          var ok = false, rr = r.it.r || [];
          for (var m0 = 0; m0 < rr.length; m0++) { if (bookName(rr[m0]) === src) { ok = true; break; } }
          if (!ok) continue;
        }
        if (q && r.s.indexOf(q) === -1) continue;
        html += '<li><a href="' + r.it.u + '">' + r.it.t + '</a><small>' + r.it.c + '</small></li>';
        shown++;
      }
      list.innerHTML = html;
      if (count) count.textContent = "المسائل الظاهرة: " + an(shown) + " من " + an(items.length);
      if (empty) empty.classList.toggle("on", shown === 0);
    }
    if (input) {
      input.addEventListener("input", render);
      input.addEventListener("search", render);
    }
    for (var c = 0; c < chips.length; c++) {
      chips[c].addEventListener("click", function (e) {
        e.preventDefault();
        var v = this.getAttribute("data-cat") || "";
        cat = (cat === v) ? "" : v;
        for (var k = 0; k < chips.length; k++) {
          chips[k].classList.toggle("on", chips[k].getAttribute("data-cat") === cat);
          chips[k].setAttribute("aria-pressed", chips[k].getAttribute("data-cat") === cat ? "true" : "false");
        }
        render();
      });
    }
    for (var x = 0; x < xchips.length; x++) {
      xchips[x].addEventListener("click", function (e) {
        e.preventDefault();
        onlyKh = !onlyKh;
        this.classList.toggle("on", onlyKh);
        this.setAttribute("aria-pressed", onlyKh ? "true" : "false");
        render();
      });
    }
    render();
  });
})();
