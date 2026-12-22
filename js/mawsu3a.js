function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* ===== نص السورة الكامل fallback من quran-uthmani.txt ===== */
window.__jqT3P = null;
window.__jqT3Fallback = function (n) {
  if (!window.__jqT3P) window.__jqT3P = fetch('/quran-uthmani.txt', {
    cache: 'force-cache'
  }).then(function (r) {
    if (!r.ok) throw 0;
    return r.text();
  }).then(function (txt) {
    var map = {};
    var lines = txt.split('\n');
    for (var i = 0; i < lines.length; i++) {
      var p = lines[i].split('|');
      if (p.length < 3) continue;
      var s = parseInt(p[0], 10),
        a = parseInt(p[1], 10);
      if (!s || !a) continue;
      if (!map[s]) map[s] = [];
      map[s][a - 1] = p.slice(2).join('|');
    }
    return map;
  });
  return window.__jqT3P.then(function (map) {
    var v = (map[n] || []).filter(function (x) {
      return typeof x === 'string' && x.length;
    });
    if (!v.length) throw 0;
    return {
      n: n,
      name: '',
      v: v
    };
  });
};
var MKB = [],
  MKC = ["الكل", "تفسير", "حديث", "فقه", "سيرة", "أذكار"],
  mkQ = "",
  mkCat = "الكل";
function mkEsc(t) {
  return String(t !== null && t !== void 0 ? t : "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function mkChips() {
  var t = document.getElementById("mk_c");
  t && (t.innerHTML = MKC.map(function (c) {
    return '<button type="button" class="' + (c === mkCat ? "on" : "") + '" onclick="mkSetCat(&quot;' + c + '&quot;)">' + c + "</button>";
  }).join(""));
}
function mkSetCat(t) {
  mkCat = t, mkChips(), mkRender();
}
function mkSearch(t) {
  mkQ = (t || "").trim(), mkRender();
}
function mkMatch(t) {
  if (mkCat !== "الكل" && t.c !== mkCat) return !1;
  if (!mkQ) return !0;
  var c = mkQ.replace(/[أإآ]/g, "ا"),
    E = (t.t + " " + t.a + " " + t.c + " " + t.ed).replace(/[أإآ]/g, "ا");
  return E.indexOf(c) > -1;
}
function mkEnsure(cb) {
  if (window.MKB && window.MKB.length) {
    cb();
    return;
  }
  if (window.__mkbLoad) {
    document.addEventListener("mkbready", cb);
    return;
  }
  window.__mkbLoad = 1;
  var t = document.createElement("script");
  t.src = "/data/mkb.js";
  t.onload = function () {
    document.dispatchEvent(new Event("mkbready"));
  };
  t.onerror = function () {
    var b = document.getElementById("mk_l");
    if (b) b.textContent = "تحتاج اتصالًا بالإنترنت لفتح المكتبة.";
  };
  document.head.appendChild(t);
  document.addEventListener("mkbready", cb);
}
function mkRender() {
  mkEnsure(function () {
    mkRender2.apply(null, arguments);
  });
}
function mkRender2() {
  var t = document.getElementById("mk_l"),
    c = document.getElementById("mk_n");
  if (t) {
    var E = MKB.filter(mkMatch);
    if (c.textContent = E.length ? E.length + " كتاب" : "لا يوجد كتاب مطابق للبحث", !E.length) {
      t.innerHTML = '<p class="src">جرّب كلمة أخرى أو اختر «الكل».</p>';
      return;
    }
    t.innerHTML = E.map(function (f) {
      return '<div class="mkcard"><div class="mkt">' + mkEsc(f.t) + '<span class="mkbadge">' + mkEsc(f.c) + '</span></div><div class="mka">' + mkEsc(f.a) + '</div><div class="mkm">' + f.pg + " صفحة · " + f.sz + " ميجا · " + mkEsc(f.yr) + "</div>" + (f.showEd ? '<div class="mkm">' + mkEsc(f.ed) + "</div>" : "") + '<div class="mkrow"><a class="mkbtn" href="' + f.href + '" download onclick="event.stopPropagation()">تحميل PDF</a><button type="button" class="mkbtn2" onclick="mkOpen(&quot;' + f.id + '&quot;)">التعريف والبيانات</button></div></div>';
    }).join("");
  }
}
function mkOpen(t) {
  for (var c = null, E = 0; E < MKB.length; E++) MKB[E].id === t && (c = MKB[E]);
  if (c) {
    var f = document.getElementById("mk_l"),
      P = document.getElementById("mk_det"),
      R = '<button type="button" class="mkback" onclick="mkBack()">رجوع إلى القائمة</button><h3>' + mkEsc(c.t) + '</h3><div class="mka">' + mkEsc(c.a) + "</div><p>" + mkEsc(c.d) + '</p><table class="mktab"><tr><td>الطبعة</td><td>' + mkEsc(c.ed) + "</td></tr><tr><td>سنة النشر</td><td>" + mkEsc(c.yr) + "</td></tr><tr><td>عدد الصفحات</td><td>" + c.pg + " صفحة</td></tr><tr><td>حجم الملف</td><td>" + c.sz + ' ميجا</td></tr><tr><td>المصدر</td><td><a class="site" href="' + c.src + '" target="_blank" rel="noopener">صفحة النسخة الأصلية ↗</a></td></tr>' + (c.basis ? '<tr><td>حقوق النسخة</td><td><a class="site" href="' + c.basis + '" target="_blank" rel="noopener">بيان الملكية العامة ↗</a></td></tr>' : "") + '</table><p style="font-size:17px;color:#456;background:#f4fafd;border:1px solid #dbe9f1;border-radius:12px;padding:10px"><b>سبب الإتاحة:</b> ' + mkEsc(c.why) + "</p>";
    c.toc && c.toc.length && (R += '<div class="mka" style="margin-top:10px">فهرس الكتاب (أهم الأبواب)</div><ul class="mktoc">' + c.toc.map(function (D) {
      var K = Array.isArray(D) ? D[0] : D,
        Q = Array.isArray(D) ? D[1] : null;
      return "<li>" + mkEsc(K) + (Q != null ? ' <span class="mkbadge">ص ' + Q + "</span>" : "") + "</li>";
    }).join("") + "</ul>"), c.tpage && (R += '<p style="font-size:17px;color:#456">الفهرس المطبوع كاملًا في الملف، صفحة ' + c.tpage + ': <a class="site" href="' + c.href + "#page=" + String(c.tpage).split("–")[0] + '" target="_blank" rel="noopener">افتحه ↗</a></p>'), R += '<div class="mkrow" style="margin-top:14px"><a class="mkbtn" href="' + c.href + '" download>تحميل PDF (' + c.sz + " ميجا)</a></div>", P.innerHTML = R, P.style.display = "block", f.style.display = "none";
    var I = document.getElementById("mk_q"),
      S = document.getElementById("mk_c");
    I && (I.style.display = "none"), S && (S.style.display = "none"), document.getElementById("mk_n").style.display = "none", window.scrollTo(0, 0);
  }
}
function mkBack() {
  var t = document.getElementById("mk_l"),
    c = document.getElementById("mk_det");
  c.style.display = "none", t.style.display = "block";
  var E = document.getElementById("mk_q"),
    f = document.getElementById("mk_c");
  E && (E.style.display = "block"), f && (f.style.display = "flex"), document.getElementById("mk_n").style.display = "block";
}
(function () {
  try {
    mkChips(), mkRender();
    for (var t = -1, c = 0; c < tabs.length; c++) tabs[c][0] == "lib" && (t = c);
    t < 0 && (t = tabs.length - 1);
    for (var E = !1, f = 0; f < tabs.length; f++) tabs[f][0] == "maktaba" && (E = !0);
    if (!E) {
      tabs.splice(t, 0, ["maktaba", "📚", "المكتبة"]);
      for (var P = 0; P < GRP.length; P++) GRP[P][1].indexOf("lib") >= 0 && GRP[P][1].indexOf("maktaba") < 0 && GRP[P][1].splice(GRP[P][1].indexOf("lib"), 0, "maktaba");
      var R = tl;
      tl = function tl(I) {
        return I[0] == "maktaba" ? navIco("maktaba", "📚") + " المكتبة" : R(I);
      }, buildNav();
    }
    location.hash === "#maktaba" && setTimeout(function () {
      show("maktaba", 1);
    }, 400);
  } catch (I) {
    try {
      console.warn("maktaba", I);
    } catch (_unused) {}
  }
})(), function () {
  try {
    var x = function x(a) {
        return document.getElementById(a);
      },
      N = function N(a) {
        return String(a || "").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ء/g, "").replace(/[^\u0621-\u064A\s]/g, " ").replace(/\s+/g, " ").trim();
      },
      ct = function ct(a) {
        var n = N(a);
        return n ? n.split(" ") : [];
      },
      ut = function ut(a, n) {
        var i = a.length,
          o = n.length,
          e,
          r,
          s = [],
          d = [];
        for (r = 0; r <= o; r++) s[r] = r;
        for (e = 1; e <= i; e++) {
          for (d = [e], r = 1; r <= o; r++) {
            var u = s[r - 1] + (a.charAt(e - 1) === n.charAt(r - 1) ? 0 : 1),
              h = s[r] + 1,
              p = d[r - 1] + 1;
            d[r] = Math.min(u, h, p);
          }
          s = d.slice();
        }
        return s[o];
      },
      et = function et(a, n) {
        if (a === n) return !0;
        var i = Math.max(a.length, n.length);
        return i < 5 ? !1 : ut(a, n) <= 1;
      },
      dt = function dt(a, n) {
        var i = a.length,
          o = n.length,
          e,
          r,
          s = [];
        for (e = 0; e <= i; e++) for (s[e] = [], r = 0; r <= o; r++) s[e][r] = e === 0 ? r : r === 0 ? e : 0;
        for (e = 1; e <= i; e++) for (r = 1; r <= o; r++) {
          var d = et(a[e - 1], n[r - 1]);
          s[e][r] = Math.min(s[e - 1][r - 1] + (d ? 0 : 1), s[e - 1][r] + 1, s[e][r - 1] + 1);
        }
        var u = [];
        for (e = 0; e < i; e++) u.push("miss");
        var h = [];
        for (e = i, r = o; e > 0 || r > 0;) {
          if (e > 0 && r > 0) {
            var p = et(a[e - 1], n[r - 1]);
            if (s[e][r] === s[e - 1][r - 1] + (p ? 0 : 1)) {
              u[e - 1] = p ? "ok" : "bad", e--, r--;
              continue;
            }
          }
          if (e > 0 && s[e][r] === s[e - 1][r] + 1) {
            u[e - 1] = "miss", e--;
            continue;
          }
          if (r > 0) {
            h.push(n[r - 1]), r--;
            continue;
          }
          e--;
        }
        return {
          st: u,
          extra: h
        };
      },
      $ = function $() {
        return t.texts[t.cur] || null;
      },
      nt = function nt(a, n) {
        if (t.texts[a]) {
          n && n();
          return;
        }
        if (t.tload[a]) {
          n && t.tload[a].push(n);
          return;
        }
        t.tload[a] = n ? [n] : [], fetch("tasmi3/s" + a + ".json", {
          cache: "force-cache"
        }).then(function (i) {
          return i.json();
        }).then(function (i) {
          t.texts[a] = i;
          var o = t.tload[a] || [];
          delete t.tload[a];
          for (var e = 0; e < o.length; e++) o[e] && o[e]();
        }).catch(function () {
          window.__jqT3Fallback(a).then(function (o) {
            t.texts[a] = o;
            var q = t.tload[a] || [];
            delete t.tload[a];
            for (var e = 0; e < q.length; e++) q[e] && q[e]();
          }).catch(function () {
            delete t.tload[a], v("تعذّر تحميل نص السورة. اتأكد من الاتصال وجرّب تاني.");
          });
        });
      },
      ft = function ft() {
        var a = $(),
          n = [];
        return a && a.v.forEach(function (i) {
          i.split(/\s+/).forEach(function (o) {
            var e = N(o);
            e && n.push(e);
          });
        }), n;
      },
      J = function J(a) {
        return String(a).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      },
      W = function W(a) {
        var n = $(),
          i = x("t3v");
        if (!i) return;
        if (!n) {
          i.textContent = "جارٍ تحميل نص السورة…";
          return;
        }
        var o = "",
          e = 0,
          r = ["بِسْمِ", "ٱللَّهِ", "ٱلرَّحْمَٰنِ", "ٱلرَّحِيمِ"].map(N).join(" ");
        function s(d) {
          var u = N(d),
            h = "";
          a && u && (h = a[e] || "miss"), o += '<span class="w ' + h + '">' + J(d) + "</span> ", u && e++;
        }
        n.v.forEach(function (d, u) {
          var h = d.split(/\s+/).filter(Boolean);
          u === 0 && h.length > 4 && n.name.indexOf("الفاتحة") < 0 && h.slice(0, 4).map(N).join(" ") === r && (o += '<span class="vsep">البسملة</span>', h.slice(0, 4).forEach(s), h = h.slice(4)), o += '<span class="vsep">' + J(n.name) + " — آية " + (u + 1) + "</span>", h.forEach(s);
        }), i.innerHTML = o;
      },
      v = function v(a) {
        var n = x("t3msg");
        if (n) {
          if (!a) {
            n.className = "t3msg", n.textContent = "";
            return;
          }
          n.textContent = a, n.className = "t3msg on";
        }
      },
      q = function q(a) {
        var n = x("t3live"),
          i = x("t3stat");
        if (!n) {
          if (!i) return;
          n = document.createElement("div"), n.id = "t3live", n.className = "t3live", i.parentNode.insertBefore(n, i.nextSibling);
        }
        n.textContent = a || "";
      },
      L = function L() {
        var a = x("t3btn"),
          _mm = x("t3m");
        if (_mm) _mm.style.display = t.pick ? "none" : "block";
        if (a) {
          if (t.busy) {
            a.textContent = "جاري التحليل…", a.className = "t3big rec", a.disabled = !0;
            return;
          }
          if (a.disabled = !1, t.running) {
            a.textContent = "وقّف وصحّح", a.className = "t3big rec";
            return;
          }
          if (t.asr) {
            a.textContent = "ابدأ التسميع", a.className = "t3big";
            return;
          }
          if (!t.pick) {
            a.textContent = "اختار النموذج الأول", a.className = "t3big off", a.disabled = !0;
            return;
          }
          var n = f.MODELS[t.pick];
          a.textContent = "تشغيل التسميع — تحميل " + n.size + " ميجا مرة واحدة", a.className = "t3big";
        }
      },
      M = function M(a, n) {
        var i = x("t3prog");
        if (i) {
          if (a === null) {
            i.className = "t3prog", i.innerHTML = "";
            return;
          }
          i.className = "t3prog on", i.innerHTML = '<div class="t3bar"><i style="width:' + Math.max(2, Math.min(100, a)) + '%"></i></div><div class="t3plab">' + J(n || "") + "</div>";
        }
      },
      ht = function ht(a, n) {
        for (var i = n.slice(0, 6).join(" "), o = c.split(" "), e = E.split(" "), r = a.slice(), s = !0; s;) s = !1, r.length >= e.length && r.slice(0, e.length).join(" ") === E && i.indexOf(E) < 0 && (r = r.slice(e.length), s = !0), r.length >= o.length && r.slice(0, o.length).join(" ") === c && i.indexOf(c) < 0 && (r = r.slice(o.length), s = !0);
        return r;
      },
      T = function T(a) {
        var n = ft(),
          i = ct(a);
        if (!n.length) {
          v("لم يُحمَّل نص السورة بعد. انتظر لحظة وحاول مرة أخرى.");
          return;
        }
        if (!i.length) {
          v("ما وصلناش صوت. اتأكد إن المايك شغال ومسموح للموقع، واقرا بصوت أعلى.");
          return;
        }
        var o = n.slice(0, 4).join(" ") === c,
          e = n,
          r = ht(i, n),
          s = "";
        if (o) {
          e = n.slice(4);
          var d = c.split(" ");
          r.length >= d.length && r.slice(0, d.length).join(" ") === c ? (s = "البسملة: صح", r = r.slice(d.length)) : s = "البسملة: مش مقروءة (اختيارية)";
        }
        var u = dt(e, r),
          h = -1,
          p;
        for (p = 0; p < u.st.length; p++) u.st[p] !== "miss" && (h = p);
        var B = [],
          j = $(),
          l = 0;
        if (j && j.v) {
          var m = 0;
          j.v.forEach(function (F) {
            var V = F.split(/\s+/).filter(function (O) {
              return N(O);
            });
            if (o && m === 0) {
              l = V.length, m += V.length;
              return;
            }
            m += V.length, B.push(m - l);
          });
        }
        var g = e.length,
          b = 0;
        if (h < 0) g = 0;else if (B.length) {
          for (p = 0; p < B.length; p++) if (h < B[p]) {
            g = B[p], b = p + 1;
            break;
          }
          b || (b = B.length);
        }
        var k = g < e.length,
          w = 0,
          _ = 0,
          y = 0;
        for (p = 0; p < g; p++) {
          var A = u.st[p];
          A === "ok" ? w++ : A === "bad" ? _++ : y++;
        }
        var C = (o ? ["opt", "opt", "opt", "opt"] : []).concat(u.st);
        W(C);
        var H = x("t3stat"),
          U = g === 0 ? "لا يوجد كلام بعد" + (o ? " البسملة" : " البداية") : "<b>صح " + w + "</b> · غلط " + _ + " · ناقص " + y + " · من " + g + " كلمة",
          z = (s ? " · " + s : "") + (u.extra.length ? " · زايد " + u.extra.length : "") + (k && g > 0 ? " · وقفت عند الآية " + b + "، والباقي مش متحسب" : "");
        return H && (H.innerHTML = U + z), v(""), {
          ok: w,
          bad: _,
          miss: y,
          opt: 0,
          extra: u.extra.length,
          total: g,
          partial: k
        };
      },
      rt = function rt() {
        t.tick && (clearInterval(t.tick), t.tick = null);
        try {
          t.node && (t.node.disconnect(), t.node.onaudioprocess = null);
        } catch (_unused2) {}
        try {
          t.stream && t.stream.getTracks().forEach(function (a) {
            a.stop();
          });
        } catch (_unused3) {}
        try {
          t.ctx && t.ctx.state !== "closed" && t.ctx.close();
        } catch (_unused4) {}
        t.node = null, t.stream = null, t.ctx = null, t.running = !1, L();
      },
      pt = function pt(a, n, i) {
        if (n === i) return a;
        var o = i / n,
          e = Math.floor(a.length * o),
          r = new Float32Array(e),
          s;
        for (s = 0; s < e; s++) {
          var d = s / o,
            u = Math.floor(d),
            h = d - u;
          r[s] = (a[u] || 0) * (1 - h) + (a[u + 1] || 0) * h;
        }
        return r;
      },
      gt = function gt(a) {
        var n = 16e3,
          i = 320,
          o = a.length,
          e,
          r = -1,
          s = -1,
          d = 0;
        for (e = 0; e + i <= o; e += i) {
          var u = 0,
            h;
          for (h = 0; h < i; h++) u += a[e + h] * a[e + h];
          var p = Math.sqrt(u / i);
          p > d && (d = p), p > Math.max(.008, d * .06) && (r < 0 && (r = e), s = e + i);
        }
        return r < 0 ? a : (r = Math.max(0, r - n * .15), s = Math.min(o, s + n * .25), a.subarray(r, s));
      },
      vt = function vt(a, n) {
        var i = pt(a, n, 16e3);
        if (i = gt(i), i.length < 16e3 * .5) {
          t.busy = !1, L(), M(null), v("التسجيل قصير جدًا. دوس «ابدأ التسميع» واقرا الآية كاملة.");
          return;
        }
        t.busy = !0, L(), M(50, "بنسمع تلاوتك ونقارنها… استنى شوية"), setTimeout(function () {
          var o = i.length / 16e3 > 28 ? {
              chunk_length_s: 30,
              stride_length_s: 5
            } : {},
            e;
          try {
            e = t.asr(i, o);
          } catch (r) {
            e = Promise.reject(r);
          }
          Promise.resolve(e).then(function (r) {
            t.busy = !1, M(null), L();
            var s = r && r.text || "";
            if (q(s ? "سمعنا: " + s : ""), !s) {
              v("ما سمعناش كلام واضح. قرّب المايك واقرا بصوت أوضح وجرّب تاني.");
              return;
            }
            T(s);
          }).catch(function (r) {
            t.busy = !1, M(null), L();
            try {
              console.warn("tasmi3 run", r);
            } catch (_unused5) {}
            v("حصلت مشكلة وإحنا بنحلل التسجيل. جرّب تاني، ولو فضلت المشكلة استخدم «التسميع السريع».");
          });
        }, 60);
      },
      it = function it() {
        if (!(t.busy || t.running)) {
          if (!t.data) {
            v("لم يُحمَّل نص السورة بعد. انتظر لحظة وحاول مرة أخرى.");
            return;
          }
          var a = navigator.mediaDevices;
          if (!a || !a.getUserMedia) {
            v("هذا المتصفح غير مسموح له بالميكروفون. استخدم كروم أو إيدج.");
            return;
          }
          t.buf = [], t.spoke = !1, t.lastVoice = 0, t.errored = !1, v("");
          var n = x("t3stat");
          n && (n.textContent = ""), q("بنسجل… اقرا الآية بصوت واضح."), a.getUserMedia({
            audio: {
              channelCount: 1,
              echoCancellation: !0,
              noiseSuppression: !0,
              autoGainControl: !0
            }
          }).then(function (i) {
            var o = window.AudioContext || window.webkitAudioContext,
              e = new o();
            t.ctx = e, t.stream = i, t.rate = e.sampleRate;
            var r = e.createMediaStreamSource(i),
              s = e.createScriptProcessor(4096, 1, 1);
            t.node = s, s.onaudioprocess = function (d) {
              var u = d.inputBuffer.getChannelData(0),
                h = new Float32Array(u.length);
              h.set(u), t.buf.push(h);
              var p = 0,
                B;
              for (B = 0; B < u.length; B++) p += u[B] * u[B];
              var j = Math.sqrt(p / u.length);
              j > .02 && (t.spoke = !0, t.lastVoice = Date.now()), t.spoke && Date.now() - t.lastVoice > 2200 && X();
            }, r.connect(s), s.connect(e.destination), t.running = !0, t.t0 = Date.now(), L(), t.tick = setInterval(function () {
              var d = Math.floor((Date.now() - t.t0) / 1e3);
              q("بنسجل… " + d + " ثانية" + (t.spoke ? " · كمّل لآخر الآية" : " · ابدأ القراءة")), d > 45 && X();
            }, 400);
          }).catch(function (i) {
            rt();
            var o = i && i.name || "";
            v(o === "NotAllowedError" || o === "SecurityError" ? "المتصفح غير مسموح له بالميكروفون. اضغط علامة القفل بجوار عنوان الموقع واسمح بالميكروفون، ثم حاول مرة أخرى." : o === "NotFoundError" ? "لا يوجد ميكروفون متاح على الجهاز." : "لا أتمكن من تشغيل الميكروفون. أغلق الصفحة وافتحها مرة أخرى وحاول.");
          });
        }
      },
      X = function X() {
        if (t.running) {
          var a = t.rate || 16e3,
            n = t.buf || [];
          rt();
          var i = 0,
            o;
          for (o = 0; o < n.length; o++) i += n[o].length;
          if (!i) {
            q(""), v("ما سجلناش صوت. جرّب تاني.");
            return;
          }
          var e = new Float32Array(i),
            r = 0;
          for (o = 0; o < n.length; o++) e.set(n[o], r), r += n[o].length;
          t.buf = [], q(""), vt(e, a);
        }
      },
      ot = function ot() {
        var a = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!a) {
          v("هذا المتصفح لا يدعم التسميع السريع. استخدم التسميع على الجهاز.");
          return;
        }
        if (!t.running) {
          if (!t.data) {
            v("لم يُحمَّل نص السورة بعد. انتظر لحظة وحاول مرة أخرى.");
            return;
          }
          t.fin = "", t.itm = "", t.errored = !1, v("");
          var n = x("t3stat");
          n && (n.textContent = "");
          var i = new a();
          i.lang = "ar-SA", i.continuous = !0, i.interimResults = !0, i.maxAlternatives = 1, i.onresult = function (o) {
            var e = "",
              r = "",
              s;
            for (s = o.resultIndex; s < o.results.length; s++) {
              var d = o.results[s];
              d.isFinal ? e += d[0].transcript + " " : r += d[0].transcript + " ";
            }
            e && (t.fin += e), t.itm = r, q("سمعنا: " + (t.fin + r).replace(/\s+/g, " ").trim());
          }, i.onerror = function (o) {
            t.errored = !0, mt(o && o.error);
          }, i.onend = function () {
            t.running = !1, L();
            var o = (t.fin + " " + t.itm).replace(/\s+/g, " ").trim();
            o ? T(o) : t.errored || v("ما سمعناش حاجة. دوس «ابدأ التسميع» تاني واقرا بصوت أوضح.");
          }, t.rec = i, t.running = !0;
          try {
            i.start();
          } catch (_unused6) {
            t.running = !1, L(), v("لا أتمكن من تشغيل الميكروفون. أغلق الصفحة وافتحها مرة أخرى وحاول.");
            return;
          }
          L(), q("");
        }
      },
      mt = function mt(a) {
        var n = {
          "not-allowed": "المتصفح غير مسموح له بالميكروفون. اسمح للموقع باستخدام الميكروفون وحاول مرة أخرى.",
          "service-not-allowed": "المتصفح غير مسموح له بالميكروفون. اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح.",
          "audio-capture": "لا يوجد ميكروفون متاح على الجهاز.",
          "no-speech": "ما سمعناش صوت. قرّب المايك واقرا بصوت أوضح.",
          network: "التسميع السريع محتاج إنترنت. استخدم التسميع على الجهاز.",
          aborted: ""
        };
        a !== "aborted" && v(n[a] || "حصلت مشكلة في المايك. جرّب تاني.");
      },
      yt = function yt() {
        var a = x("t3pick");
        if (!(!a || !t.data)) {
          var n = "";
          t.data.surahs.forEach(function (e) {
            n += '<button type="button" data-n="' + e.n + '"' + (e.n === t.cur ? ' class="on"' : "") + ">" + J(e.name) + "</button>";
          }), a.innerHTML = n;
          for (var i = a.querySelectorAll("button"), o = 0; o < i.length; o++) (function (e) {
            e.addEventListener("click", function () {
              if (!(t.running || t.busy)) {
                t.cur = parseInt(e.getAttribute("data-n"), 10), t.fin = "", t.itm = "";
                var r = x("t3stat");
                r && (r.textContent = ""), v(""), q(""), W(null);
                for (var s = 0; s < i.length; s++) i[s].className = parseInt(i[s].getAttribute("data-n"), 10) === t.cur ? "on" : "";
                nt(t.cur, function () {
                  t.texts[t.cur] && W(null);
                });
              }
            });
          })(i[o]);
        }
      },
      bt = function bt() {
        var a = x("t3m");
        if (a) for (var n = a.querySelectorAll(".t3mb"), i = 0; i < n.length; i++) (function (o) {
          o.addEventListener("click", function () {
            if (!(t.loading || t.busy)) {
              t.pick = o.getAttribute("data-m");
              for (var e = 0; e < n.length; e++) n[e].className = "t3mb" + (n[e] === o ? " on" : "");
              var r = x("t3mh");
              r && (r.textContent = t.pick === "tiny" ? "النسخة الأصغر أسرع في التحميل وأخف على الجهاز، وأدق مع السور القصيرة. لو قرأت سورة طويلة اختار الدقيق." : "النسخة الدقيقة أدق مع السور الطويلة والتسجيلات الهادية، وتحميلها أكبر مرة واحدة بس."), L();
            }
          });
        })(n[i]);
      },
      wt = function wt() {
        if (!t.busy) {
          if (t.running) {
            X();
            return;
          }
          if (!t.asr) {
            if (!t.pick) {
              v("اختار حجم النموذج الأول من فوق.");
              return;
            }
            var a = t.pick;
            f.load(a, function (n) {
              if (n) {
                var i = f.MODELS && f.MODELS[a] || {
                    size: ""
                  },
                  o = t.loadPct || 0;
                n && n.stage === "lib" ? v("ملف مكتبة التشغيل مش اتحمّل من الموقع نفسه (m2/vendor/tf.min.js.gz). الملف ده من عندنا مش من سيرفر برّه، فالمشكلة في النشر أو في المتصفح مش في نتك. جرّب تحديث الصفحة مرة، ولو فضلت قولّي.") : o > 0 && o < 100 ? v("الموديل محتاج ينزل " + i.size + " ميجا، والنت قطع عند " + o + "%. جرّب تاني على واي فاي — التحميل بيبدأ من الأول. ولو مساحة الجهاز قليلة، اختار النسخة الأصغر أو استخدم «التسميع السريع».") : v("سيرفر الموديل مش متاح من الشبكة الحالية (" + i.size + " ميجا). جرّبنا موقعنا ثم السيرفر الأصلي ثم مرآة، والتلاتة فشلوا. دوس الزر تاني، ولو المشكلة فضلت جرّب شبكة تانية."), t.loadPct = 0;
                return;
              }
              it();
            });
            return;
          }
          it();
        }
      },
      kt = function kt() {
        if (!t.built) {
          t.built = !0;
          var a = x("t3btn"),
            n = x("t3clr"),
            i = x("t3fast");
          a && a.addEventListener("click", wt), i && i.addEventListener("click", function (e) {
            e.preventDefault(), ot();
          });
          var o = x("t3fast2");
          o && o.addEventListener("click", function (e) {
            e.preventDefault(), ot();
          }), n && n.addEventListener("click", function () {
            t.running && X(), t.fin = "", t.itm = "";
            var e = x("t3stat");
            e && (e.textContent = ""), v(""), q(""), M(null), W(null);
          }), bt(), fetch("tasmi3.json", {
            cache: "force-cache"
          }).then(function (e) {
            return e.json();
          }).then(function (e) {
            t.data = e, yt(), W(null), L(), nt(t.cur, function () {
              W(null);
            });
          }).catch(function () {
            var e = x("t3v");
            e && (e.textContent = ""), v("تعذّر تحميل قائمة السور. اتأكد من الاتصال وجرّب تاني.");
          });
        }
      };
    var At = x,
      zt = N,
      Lt = ct,
      Bt = ut,
      Ct = et,
      Pt = dt,
      Rt = $,
      Mt = nt,
      qt = ft,
      It = J,
      St = W,
      Dt = v,
      jt = q,
      Ot = L,
      Nt = M,
      Ht = ht,
      Ft = T,
      Gt = rt,
      Wt = pt,
      Ut = gt,
      Vt = vt,
      Kt = it,
      Qt = X,
      Jt = ot,
      Xt = mt,
      Yt = yt,
      Zt = bt,
      $t = wt,
      Tt = kt,
      t = {
        cur: 112,
        data: null,
        texts: {},
        tload: {},
        fin: "",
        itm: "",
        rec: null,
        running: !1,
        built: !1,
        errored: !1,
        asr: null,
        pick: null,
        model: null,
        loading: !1,
        loadPct: 0,
        ctx: null,
        stream: null,
        node: null,
        buf: [],
        rate: 0,
        t0: 0,
        tick: null,
        lastVoice: 0,
        spoke: !1,
        busy: !1
      },
      c = "بسم الله الرحمن الرحيم",
      E = "اعوذ بالله من الشيطان الرجيم",
      f = {
        LIB: "/m2/vendor/tf.min.js.gz",
        WMS: "/m2/vendor/ort-wasm-simd-threaded.asyncify.mjs?v=3",
        WMW: "/m2/vendor/ort-wasm-simd-threaded.asyncify.wasm?v=3",
        MIRROR: "https://hf-mirror.com/",
        MODELS: {
          base: {
            id: "Mustanad/whisper-base-ar-quran-onnx",
            dtype: "q8",
            size: "١٠٢"
          },
          tiny: {
            id: "emadjumaah/mishkat-whisper-tiny-ar-quran-onnx",
            dtype: "int8",
            size: "٤١"
          }
        },
        lib: null,
        load: function load(a, n) {
          if (t.asr && t.model === a) {
            n(null);
            return;
          }
          if (t.loading) return;
          var i = f.MODELS[a];
          if (!i) {
            n(new Error("no model"));
            return;
          }
          t.loading = !0, t.pick = a, M(1, "بنحمّل النموذج (" + i.size + " ميجا)… أول مرة بس، وبعدها بيفضل على جهازك");
          var o = function o(l) {
            l && l.status === "progress" && l.total && h(l.file, l.loaded, l.total);
          };
          function e() {
            return _e.apply(this, arguments);
          }
          function _e() {
            _e = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
              var l, m, g, b, k, w, _, y, _t15;
              return _regenerator().w(function (_context6) {
                while (1) switch (_context6.p = _context6.n) {
                  case 0:
                    _context6.p = 0;
                    _context6.n = 1;
                    return fetch(f.LIB);
                  case 1:
                    l = _context6.v;
                    if (l.ok) {
                      _context6.n = 2;
                      break;
                    }
                    m = new Error("HTTP " + l.status);
                    throw m.stage = "lib", m;
                  case 2:
                    _context6.n = 3;
                    return l.arrayBuffer();
                  case 3:
                    g = _context6.v;
                    if (!(typeof DecompressionStream == "function")) {
                      _context6.n = 5;
                      break;
                    }
                    _context6.n = 4;
                    return new Response(new Blob([g]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
                  case 4:
                    b = _context6.v;
                    _context6.n = 6;
                    break;
                  case 5:
                    k = new Error("DecompressionStream");
                    throw k.stage = "lib", k;
                  case 6:
                    w = URL.createObjectURL(new Blob([b], {
                      type: "text/javascript"
                    }));
                    _context6.n = 7;
                    try { return Promise.resolve(new Function("u", "return import(u)")(w)); } catch (e) { var _e = new Error("lib"); _e.stage = "lib"; throw _e; }
                  case 7:
                    _ = _context6.v;
                    return _context6.a(2, (URL.revokeObjectURL(w), _));
                  case 8:
                    _context6.p = 8;
                    _t15 = _context6.v;
                    try {
                      console.warn("tasmi3 lib fail", f.LIB, _t15);
                    } catch (_unused20) {}
                    y = new Error("lib");
                    throw y.stage = "lib", y;
                  case 9:
                    return _context6.a(2);
                }
              }, _callee6, null, [[0, 8]]);
            }));
            return _e.apply(this, arguments);
          }
          var r = window.__jqNativeFetch || window.fetch.bind(window),
            s = {
              CH: 2 * 1024 * 1024,
              cname: "t3dl2",
              open: function () {
                var _open = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
                  var _t2;
                  return _regenerator().w(function (_context) {
                    while (1) switch (_context.p = _context.n) {
                      case 0:
                        _context.p = 0;
                        _context.n = 1;
                        return caches.open(this.cname);
                      case 1:
                        return _context.a(2, _context.v);
                      case 2:
                        _context.p = 2;
                        _t2 = _context.v;
                        return _context.a(2, null);
                    }
                  }, _callee, this, [[0, 2]]);
                }));
                function open() {
                  return _open.apply(this, arguments);
                }
                return open;
              }(),
              size: function () {
                var _size = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(l, m) {
                  var g, b, k, w, _, y, _t3, _t4, _t5, _t6;
                  return _regenerator().w(function (_context2) {
                    while (1) switch (_context2.p = _context2.n) {
                      case 0:
                        g = new Request(m + "?sz=1");
                        if (!l) {
                          _context2.n = 6;
                          break;
                        }
                        _context2.p = 1;
                        _context2.n = 2;
                        return l.match(g);
                      case 2:
                        b = _context2.v;
                        if (!b) {
                          _context2.n = 4;
                          break;
                        }
                        _t3 = parseInt;
                        _context2.n = 3;
                        return b.text();
                      case 3:
                        k = _t3(_context2.v, 10);
                        if (!(k > 0)) {
                          _context2.n = 4;
                          break;
                        }
                        return _context2.a(2, k);
                      case 4:
                        _context2.n = 6;
                        break;
                      case 5:
                        _context2.p = 5;
                        _t4 = _context2.v;
                      case 6:
                        w = 0;
                      case 7:
                        if (!(w < 4)) {
                          _context2.n = 18;
                          break;
                        }
                        _context2.p = 8;
                        _context2.n = 9;
                        return r(m, {
                          method: "HEAD",
                          cache: "no-store"
                        });
                      case 9:
                        _ = _context2.v;
                        y = parseInt(_.headers.get("content-length") || "0", 10);
                        if (!(_.ok && y > 0)) {
                          _context2.n = 14;
                          break;
                        }
                        if (!l) {
                          _context2.n = 13;
                          break;
                        }
                        _context2.p = 10;
                        _context2.n = 11;
                        return l.put(g, new Response(String(y)));
                      case 11:
                        _context2.n = 13;
                        break;
                      case 12:
                        _context2.p = 12;
                        _t5 = _context2.v;
                      case 13:
                        return _context2.a(2, y);
                      case 14:
                        _context2.n = 16;
                        break;
                      case 15:
                        _context2.p = 15;
                        _t6 = _context2.v;
                      case 16:
                        _context2.n = 17;
                        return new Promise(function (A) {
                          setTimeout(A, 600 * (w + 1));
                        });
                      case 17:
                        w++;
                        _context2.n = 7;
                        break;
                      case 18:
                        return _context2.a(2, 0);
                    }
                  }, _callee2, null, [[10, 12], [8, 15], [1, 5]]);
                }));
                function size(_x, _x2) {
                  return _size.apply(this, arguments);
                }
                return size;
              }(),
              get: function get(l, m) {
                return d[l] || (d[l] = this._get(l, m).then(function (g) {
                  return delete d[l], g;
                }, function (g) {
                  throw delete d[l], g;
                })), d[l];
              },
              _get: function () {
                var _get2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(l, m) {
                  var g, b, k, w, _, y, A, C, H, U, z, F, V, O, G, Y, Z, xt, st, tt, lt, _t7, _t8, _t9, _t0, _t1;
                  return _regenerator().w(function (_context3) {
                    while (1) switch (_context3.p = _context3.n) {
                      case 0:
                        _context3.n = 1;
                        return this.open();
                      case 1:
                        g = _context3.v;
                        b = this.CH;
                        k = 0;
                        w = [];
                        _ = 0;
                        y = 0;
                        A = !1;
                        C = 0;
                      case 2:
                        if (A) {
                          _context3.n = 26;
                          break;
                        }
                        if (!(++C > 400)) {
                          _context3.n = 3;
                          break;
                        }
                        H = new Error("loop");
                        throw H.stage = "loop", H.url = l, H;
                      case 3:
                        U = new Request(l + "?c=" + k), z = null;
                        if (!g) {
                          _context3.n = 9;
                          break;
                        }
                        _context3.p = 4;
                        _context3.n = 5;
                        return g.match(U);
                      case 5:
                        F = _context3.v;
                        _t7 = F;
                        if (!_t7) {
                          _context3.n = 7;
                          break;
                        }
                        _context3.n = 6;
                        return F.arrayBuffer();
                      case 6:
                        z = _context3.v;
                        z.byteLength || (z = null);
                      case 7:
                        _context3.n = 9;
                        break;
                      case 8:
                        _context3.p = 8;
                        _t8 = _context3.v;
                      case 9:
                        if (z) {
                          _context3.n = 24;
                          break;
                        }
                        V = k + b - 1, O = 0;
                      case 10:
                        if (!(O < 6 && !z)) {
                          _context3.n = 23;
                          break;
                        }
                        _context3.p = 11;
                        _context3.n = 12;
                        return r(l, {
                          headers: {
                            Range: "bytes=" + k + "-" + V
                          },
                          cache: "no-store"
                        });
                      case 12:
                        G = _context3.v;
                        if (!(G.status === 200)) {
                          _context3.n = 14;
                          break;
                        }
                        _context3.n = 13;
                        return G.arrayBuffer();
                      case 13:
                        Y = _context3.v;
                        w = [Y], _ = Y.byteLength, y = _, A = !0, z = null;
                        return _context3.a(3, 23);
                      case 14:
                        if (!(G.status === 206)) {
                          _context3.n = 19;
                          break;
                        }
                        Z = G.headers.get("content-range") || "", xt = /bytes\s+(\d+)-(\d+)\/(\d+)/.exec(Z);
                        xt && (y = parseInt(xt[3], 10));
                        _context3.n = 15;
                        return G.arrayBuffer();
                      case 15:
                        st = _context3.v;
                        if (!(st.byteLength && (z = st, g))) {
                          _context3.n = 19;
                          break;
                        }
                        _context3.p = 16;
                        _context3.n = 17;
                        return g.put(U, new Response(st));
                      case 17:
                        _context3.n = 19;
                        break;
                      case 18:
                        _context3.p = 18;
                        _t9 = _context3.v;
                      case 19:
                        _context3.n = 21;
                        break;
                      case 20:
                        _context3.p = 20;
                        _t0 = _context3.v;
                      case 21:
                        _t1 = !z && !A;
                        if (!_t1) {
                          _context3.n = 22;
                          break;
                        }
                        _context3.n = 22;
                        return new Promise(function (at) {
                          setTimeout(at, 700 * (O + 1));
                        });
                      case 22:
                        O++;
                        _context3.n = 10;
                        break;
                      case 23:
                        if (!(!A && !z)) {
                          _context3.n = 24;
                          break;
                        }
                        tt = new Error("chunk");
                        throw tt.stage = "chunk", tt.url = l, tt.at = k, tt;
                      case 24:
                        z && (w.push(z), _ += z.byteLength, k += z.byteLength, m && m(_, y || _, l), y && _ >= y && (A = !0));
                      case 25:
                        _context3.n = 2;
                        break;
                      case 26:
                        if (!(y && _ !== y)) {
                          _context3.n = 27;
                          break;
                        }
                        lt = new Error("short");
                        throw lt.stage = "short", lt.url = l, lt;
                      case 27:
                        return _context3.a(2, new Blob(w));
                    }
                  }, _callee3, this, [[16, 18], [11, 20], [4, 8]]);
                }));
                function _get(_x3, _x4) {
                  return _get2.apply(this, arguments);
                }
                return _get;
              }()
            },
            d = {},
            u = {};
          function h(l, m, g) {
            u[l] = {
              loaded: m,
              total: g
            };
            var b = 0,
              k = 0,
              w;
            for (w in u) b += u[w].loaded, k += u[w].total;
            k > 0 && (t.loadPct = Math.round(100 * b / k), M(t.loadPct, "بنحمّل النموذج: " + t.loadPct + "%"));
          }
          var p = location.origin + "/m2/",
            B = f.lib ? Promise.resolve(f.lib) : e().then(/*#__PURE__*/function () {
              var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(l) {
                var m, g, _t14;
                return _regenerator().w(function (_context5) {
                  while (1) switch (_context5.p = _context5.n) {
                    case 0:
                      f.lib = l, l.env.allowLocalModels = !1, l.env.useBrowserCache = !1, l.env.fetch = /*#__PURE__*/function () {
                        var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(b, k) {
                          var w, _, y, A, C, H, U, z, F, V, O, G, Y, _t10, _t11, _t12, _t13;
                          return _regenerator().w(function (_context4) {
                            while (1) switch (_context4.p = _context4.n) {
                              case 0:
                                w = typeof b == "string" ? b : b && b.url || "", _ = k && k.method || b && b.method || "GET";
                                if (!(w.indexOf(p) === 0 && _ === "GET")) {
                                  _context4.n = 26;
                                  break;
                                }
                                y = null;
                                _context4.p = 1;
                                _context4.n = 2;
                                return caches.open("t3model1");
                              case 2:
                                y = _context4.v;
                                _context4.n = 4;
                                break;
                              case 3:
                                _context4.p = 3;
                                _t10 = _context4.v;
                                y = null;
                              case 4:
                                if (!y) {
                                  _context4.n = 9;
                                  break;
                                }
                                _context4.p = 5;
                                _context4.n = 6;
                                return y.match(w);
                              case 6:
                                A = _context4.v;
                                if (!A) {
                                  _context4.n = 7;
                                  break;
                                }
                                return _context4.a(2, A);
                              case 7:
                                _context4.n = 9;
                                break;
                              case 8:
                                _context4.p = 8;
                                _t11 = _context4.v;
                              case 9:
                                _context4.n = 10;
                                return r(w, {
                                  cache: "no-store"
                                });
                              case 10:
                                C = _context4.v;
                                if (C.ok) {
                                  _context4.n = 11;
                                  break;
                                }
                                return _context4.a(2, C);
                              case 11:
                                H = parseInt(C.headers.get("content-length") || "0", 10), U = C.body && C.body.getReader ? C.body.getReader() : null;
                                if (U) {
                                  _context4.n = 16;
                                  break;
                                }
                                if (!y) {
                                  _context4.n = 15;
                                  break;
                                }
                                _context4.p = 12;
                                _context4.n = 13;
                                return y.put(w, C.clone());
                              case 13:
                                _context4.n = 15;
                                break;
                              case 14:
                                _context4.p = 14;
                                _t12 = _context4.v;
                              case 15:
                                return _context4.a(2, C);
                              case 16:
                                z = [], F = 0, V = w.split("/").pop();
                              case 17:
                                _context4.n = 18;
                                return U.read();
                              case 18:
                                O = _context4.v;
                                if (!O.done) {
                                  _context4.n = 19;
                                  break;
                                }
                                return _context4.a(3, 21);
                              case 19:
                                z.push(O.value), F += O.value.byteLength, h(V, F, Math.max(H, F));
                              case 20:
                                _context4.n = 17;
                                break;
                              case 21:
                                G = new Blob(z, {
                                  type: C.headers.get("content-type") || "application/octet-stream"
                                }), Y = new Response(G, {
                                  status: 200,
                                  headers: {
                                    "content-type": G.type
                                  }
                                });
                                if (!y) {
                                  _context4.n = 25;
                                  break;
                                }
                                _context4.p = 22;
                                _context4.n = 23;
                                return y.put(w, Y.clone());
                              case 23:
                                _context4.n = 25;
                                break;
                              case 24:
                                _context4.p = 24;
                                _t13 = _context4.v;
                              case 25:
                                return _context4.a(2, Y);
                              case 26:
                                return _context4.a(2, fetch(b, k));
                            }
                          }, _callee4, null, [[22, 24], [12, 14], [5, 8], [1, 3]]);
                        }));
                        return function (_x6, _x7) {
                          return _ref2.apply(this, arguments);
                        };
                      }();
                      _context5.p = 1;
                      _context5.n = 2;
                      return r(f.WMW, {
                        cache: "no-store"
                      });
                    case 2:
                      m = _context5.v;
                      if (m.ok) {
                        _context5.n = 3;
                        break;
                      }
                      throw new Error("wasm HTTP " + m.status);
                    case 3:
                      _context5.n = 4;
                      return m.arrayBuffer();
                    case 4:
                      g = _context5.v;
                      l.env.backends.onnx.wasm.numThreads = 1, l.env.backends.onnx.wasm.proxy = !1, l.env.backends.onnx.wasm.wasmPaths = {
                        mjs: f.WMS,
                        wasm: URL.createObjectURL(new Blob([g], {
                          type: "application/wasm"
                        }))
                      };
                      _context5.n = 6;
                      break;
                    case 5:
                      _context5.p = 5;
                      _t14 = _context5.v;
                      try {
                        console.warn("tasmi3 wasm fetch fail", _t14);
                      } catch (_unused16) {}
                      l.env.backends.onnx.wasm.numThreads = 1, l.env.backends.onnx.wasm.proxy = !1, l.env.backends.onnx.wasm.wasmPaths = {
                        mjs: f.WMS,
                        wasm: f.WMW
                      };
                    case 6:
                      return _context5.a(2, l);
                  }
                }, _callee5, null, [[1, 5]]);
              }));
              return function (_x5) {
                return _ref.apply(this, arguments);
              };
            }());
          function j(l, m) {
            return m && (l.env.remoteHost = m), l.pipeline("automatic-speech-recognition", i.id, {
              dtype: i.dtype,
              progress_callback: o
            });
          }
          B.then(function (l) {
            return j(l, location.origin + "/m2/").catch(function (m) {
              try {
                console.warn("tasmi3 model own-host fail", m);
              } catch (_unused17) {}
              return t.loadPct = 0, M(1, "بنحمّل النموذج من السيرفر الأصلي…"), j(l, "https://huggingface.co/").catch(function (g) {
                try {
                  console.warn("tasmi3 model host2 fail", g);
                } catch (_unused18) {}
                return t.loadPct = 0, M(1, "بنحمّل النموذج من مرآة…"), j(l, f.MIRROR);
              });
            });
          }).then(function (l) {
            t.asr = l, t.model = a, t.loading = !1, t.loadPct = 0, M(null), L(), q("النموذج جاهز على جهازك. دوس «ابدأ التسميع» واقرا."), n(null);
          }).catch(function (l) {
            t.loading = !1, M(null), L();
            try {
              console.warn("tasmi3 model", l);
            } catch (_unused19) {}
            n(l || new Error("load failed"));
          });
        }
      };
    window.t3sim = function (a) {
      return T(a || "");
    };
    var P = -1,
      R;
    for (R = 0; R < tabs.length; R++) tabs[R][0] === "tasmi3" && (P = R);
    if (P < 0) {
      var I = -1,
        S;
      for (S = 0; S < tabs.length; S++) tabs[S][0] === "quran" && (I = S);
      tabs.splice(I + 1, 0, ["tasmi3", "🎙", "التسميع"]);
      for (var D = 0; D < GRP.length; D++) {
        var K = GRP[D][1],
          Q = K.indexOf("quran");
        if (Q >= 0 && K.indexOf("tasmi3") < 0) {
          K.splice(Q + 1, 0, "tasmi3");
          break;
        }
      }
      var Et = tl;
      tl = function tl(a) {
        return a && a[0] === "tasmi3" ? "🎙 التسميع" : Et(a);
      }, buildNav();
    }
    var _t = show;
    show = function show(a, n) {
      _t(a, n), a === "tasmi3" && kt();
    };
  } catch (x) {
    try {
      console.warn("tasmi3", x);
    } catch (_unused21) {}
  }
}();