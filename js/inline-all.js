function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* ===== طلب آية اليوم يبدأ بدري (قبل DOMContentLoaded) ===== */
(function () {
  try {
    var L = ["2:152", "2:153", "2:155", "2:186", "2:286", "3:139", "3:159", "3:173", "3:185", "4:28", "5:2", "6:162", "7:56", "8:46", "9:51", "9:129", "10:62", "11:88", "12:87", "13:11", "13:28", "14:7", "15:99", "16:90", "16:97", "17:9", "17:23", "17:80", "18:10", "18:46", "20:14", "20:25", "21:87", "23:118", "25:63", "28:77", "29:69", "31:17", "33:56", "39:10", "39:53", "40:60", "41:34", "42:19", "47:7", "49:10", "49:13", "55:60", "57:4", "59:18", "64:16", "65:2", "65:3", "67:2", "73:8", "93:3", "94:5", "94:6"];
    var d = new Date();
    var e = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    if (e % 2 !== 0) return;
    var a = Math.floor(e / 2),
      ref = L[a % L.length];
    window.__jqAyahP = fetch("https://api.alquran.cloud/v1/ayah/" + ref + "/editions/quran-uthmani,ar.muyassar").then(function (r) {
      if (!r.ok) throw 0;
      return r.json();
    });
    window.__jqAyahP.catch(function () {});
  } catch (err) {}
})();
/* سكربتات الصفحة الرئيسية — كانت inline جوه HTML، اتنقلت هنا لتسريع أول رسم */
(function () {
  try {
    localStorage.removeItem("vc_owner");
  } catch (_unused) {}
  try {
    var a = new URLSearchParams(location.search);
    if (a.has("owner")) {
      a.delete("owner");
      var e = a.toString();
      history.replaceState(null, "", location.pathname + (e ? "?" + e : "") + location.hash);
    }
  } catch (_unused2) {}
})();
;
try {
  if (localStorage.getItem("th") == "d") {
    var s = document.createElement("style");
    s.textContent = "html{background:#0b1d27}", document.head.appendChild(s);
  }
} catch (_unused3) {}
;
(function () {
  var u = "jqc:",
    f = "jqc_ix",
    v = 25e5,
    h = window.fetch;
  if (!h) return;
  window.__jqNativeFetch = h;
  var w = /^https:\/\/(api\.alquran\.cloud|cdn\.jsdelivr\.net|api\.aladhan\.com|geocoding-api\.open-meteo\.com|www\.mp3quran\.net|quranenc\.com)\//;
  function s() {
    try {
      return JSON.parse(localStorage.getItem(f) || "{}");
    } catch (_unused4) {
      return {};
    }
  }
  function d(t) {
    var n = 0;
    for (var e in t) n += t[e].n;
    return n;
  }
  function S(t, n) {
    try {
      if (n.length > 3e5) return;
      var e = s();
      e[t] = {
        t: Date.now(),
        n: n.length
      };
      for (var i = Object.keys(e).sort(function (g, l) {
        return e[g].t - e[l].t;
      }); d(e) > v && i.length;) {
        var c = i.shift();
        c != t && (delete e[c], localStorage.removeItem(u + c));
      }
      localStorage.setItem(u + t, n), localStorage.setItem(f, JSON.stringify(e));
    } catch (_unused5) {
      try {
        for (var o = s(), r = Object.keys(o).sort(function (l, p) {
            return o[l].t - o[p].t;
          }), a = 0; a < 20 && a < r.length; a++) localStorage.removeItem(u + r[a]), delete o[r[a]];
        localStorage.setItem(f, JSON.stringify(o));
      } catch (_unused6) {}
    }
  }
  function y(t) {
    try {
      return localStorage.getItem(u + t);
    } catch (_unused7) {
      return null;
    }
  }
  window.fetch = function (t, n) {
    var e = typeof t == "string" ? t : t && t.url || "";
    if (window.__jqLocalServe) try {
      var i = window.__jqLocalServe(e);
      if (i) return i;
    } catch (_unused8) {}
    var c = h.apply(window, arguments),
      o = !n || !n.method || /get/i.test(n.method);
    return o && w.test(e) ? c.then(function (r) {
      return r && r.ok && r.clone().text().then(function (a) {
        S(e, a);
      }).catch(function () {}), r;
    }).catch(function (r) {
      var a = y(e);
      if (a != null) return new Response(a, {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "X-From-Cache": "1"
        }
      });
      throw r;
    }) : c;
  };
})();
;
try {
  localStorage.getItem("sami.bigmode") === "1" && document.documentElement.classList.add("bm");
} catch (_unused9) {}
;
try {
  localStorage.getItem("th") == "d" && document.body.classList.add("dark");
} catch (_unused0) {}
;
try {
  localStorage.getItem("jq_senior") === "1" && document.documentElement.classList.add("senior");
} catch (_unused1) {}
;
(function () {
  var u = document.getElementById("shykh_box");
  if (!u) return;
  var a = document.getElementById("shq"),
    c = document.getElementById("shcat"),
    o = document.getElementById("shnone"),
    s = [].slice.call(document.querySelectorAll("#shlist .shx")),
    l = "all";
  function r() {
    var n = (a.value || "").trim(),
      t = 0;
    s.forEach(function (e) {
      var d = l === "all" || e.getAttribute("data-c") === l,
        f = !n || e.getAttribute("data-n").indexOf(n) > -1,
        i = d && f;
      e.style.display = i ? "" : "none", i && t++;
    }), o && (o.style.display = t ? "none" : "block");
  }
  a && a.addEventListener("input", r), c && c.addEventListener("click", function (n) {
    var t = n.target.closest("button");
    t && ([].slice.call(c.querySelectorAll("button")).forEach(function (e) {
      e.className = e === t ? "on" : "";
    }), l = t.getAttribute("data-c"), r());
  });
})();
;
(function () {
  var t = parseFloat(localStorage.getItem("jq_z") || "1");
  window.fz = function (a) {
    a && (t = Math.min(1.8, Math.max(.9, Math.round((t + a * .1) * 10) / 10))), document.body.style.zoom = t;
    try {
      localStorage.setItem("jq_z", t);
    } catch (_unused10) {}
  }, window.fzSet = function (a) {
    t = Math.min(1.8, Math.max(.9, a)), fz(0);
  }, fz(0);
})();
;
(function () {
  var o = "jq_bm",
    u = "jq_last";
  function c() {
    try {
      return JSON.parse(localStorage.getItem(o) || "[]");
    } catch (_unused11) {
      return [];
    }
  }
  function i(e, t) {
    try {
      localStorage.setItem(e, JSON.stringify(t));
    } catch (_unused12) {}
  }
  function s(e) {
    var t = S.find(function (n) {
      return n.number == e;
    });
    return t ? t.name.replace("سُورَةُ ", "") : "سورة " + e;
  }
  window.drawMine = function () {
    var e = null;
    try {
      e = JSON.parse(localStorage.getItem(u) || "null");
    } catch (_unused13) {}
    document.getElementById("lastb").innerHTML = e ? '<button class="b" onclick="openTaf(' + e.s + "," + e.a + ')"><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.4v13.2L19 12z" fill="currentColor"/></svg> أكمل من حيث توقفت: ' + s(e.s) + " آية " + e.a + "</button>" : '<div class="src">ستظهر هنا آخر آية قرأتها.</div>';
    var t = c();
    document.getElementById("bms").innerHTML = t.map(function (n, a) {
      return '<span class="bmi"><button class="b" onclick="openTaf(' + n.s + "," + n.a + ')">' + s(n.s) + " : " + n.a + '</button><button onclick="delBm(' + a + ')" aria-label="حذف" style="border:0;background:none;font-size:18px;cursor:pointer"><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg></button></span>';
    }).join("");
  }, window.addBm = function () {
    var e = +document.getElementById("tsur").value,
      t = +document.getElementById("tay").value,
      n = c();
    n.some(function (a) {
      return a.s == e && a.a == t;
    }) || (n.unshift({
      s: e,
      a: t
    }), n = n.slice(0, 20), i(o, n)), toast("تم حفظ العلامة"), drawMine();
  }, window.delBm = function (e) {
    var t = c();
    t.splice(e, 1), i(o, t), drawMine();
  };
  var l = window.tafLoad;
  window.tafLoad = function () {
    var e = l.apply(this, arguments);
    try {
      window.__jqTafUser && i(u, {
        s: +document.getElementById("tsur").value,
        a: +document.getElementById("tay").value
      }), drawMine();
    } catch (_unused14) {}
    return e;
  }, window.vsearch = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var e, t, n, a, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          e = document.getElementById("vq").value.trim(), t = document.getElementById("vres");
          if (!e) {
            _context.n = 4;
            break;
          }
          t.textContent = "...";
          _context.p = 1;
          _context.n = 2;
          return j(API + "search/" + encodeURIComponent(e) + "/all/quran-simple");
        case 2:
          n = _context.v.data;
          a = n.matches.slice(0, 30);
          t.innerHTML = '<div class="src">' + n.count + " نتيجة" + (n.count > 30 ? " (أول 30)" : "") + "</div>" + a.map(function (r) {
            return '<div class="dhikr" style="cursor:pointer" onclick="openTaf(' + r.surah.number + "," + r.numberInSurah + ')"><b>' + r.surah.name.replace("سُورَةُ ", "") + " : " + r.numberInSurah + '</b><div class="ayah" style="font-size:22px;line-height:2">' + r.text.replace(/</g, "&lt;") + "</div></div>";
          }).join("");
          _context.n = 4;
          break;
        case 3:
          _context.p = 3;
          _t = _context.v;
          t.textContent = "لا توجد نتائج";
        case 4:
          return _context.a(2);
      }
    }, _callee, null, [[1, 3]]);
  })), document.addEventListener("DOMContentLoaded", drawMine), drawMine();
})();
;
function mbAr(n) {
  return String(n).replace(/[0-9]/g, function (r) {
    return "٠١٢٣٤٥٦٧٨٩"[r];
  });
}
;
(function () {
  var u = "jq_read",
    v = "jq_goal",
    g = "jq_days",
    l = 6236;
  function b(t, r) {
    try {
      var n = localStorage.getItem(t);
      return n !== null && n !== void 0 ? n : r;
    } catch (_unused16) {
      return r;
    }
  }
  function c(t, r) {
    try {
      localStorage.setItem(t, r);
    } catch (_unused17) {}
  }
  function s(t) {
    var r = new Date();
    return r.setDate(r.getDate() + (t || 0)), r.getFullYear() + "-" + ("0" + (r.getMonth() + 1)).slice(-2) + "-" + ("0" + r.getDate()).slice(-2);
  }
  function m() {
    var t = b(u, "");
    return t.length != l && (t = new Array(l + 1).join("0")), t;
  }
  function f() {
    try {
      return JSON.parse(b(g, "{}"));
    } catch (_unused18) {
      return {};
    }
  }
  function y(t, r) {
    for (var n = 0, i = 0; i < t - 1; i++) n += S[i].numberOfAyahs;
    return n + r - 1;
  }
  function p(t, r, n) {
    if (!(!S || !S.length)) {
      var i = y(t, r);
      if (!(i < 0 || i >= l)) {
        var a = m();
        if (a.charAt(i) == "0") {
          a = a.slice(0, i) + "1" + a.slice(i + 1), c(u, a);
          var d = f(),
            e = s();
          d[e] = (d[e] || 0) + 1, c(g, JSON.stringify(d));
        }
      }
    }
  }
  function w() {
    var t = f(),
      r = +b(v, 10),
      n = 0,
      i = 0;
    for ((t[s(0)] || 0) < r && (i = -1); (t[s(i)] || 0) >= r;) n++, i--;
    return n;
  }
  window.drawWird = function () {
    var t = document.getElementById("wird");
    if (t) {
      var r = m(),
        n = (r.match(/1/g) || []).length,
        i = +b(v, 10),
        a = f()[s()] || 0,
        d = Math.min(100, Math.round(a * 100 / i)),
        e = (n * 100 / l).toFixed(1);
      t.innerHTML = '<div style="margin-bottom:8px"><b>' + icE("🎯") + " وردك اليوم:</b> <bdi>" + mbAr(a) + "</bdi> من <bdi>" + mbAr(i) + '</bdi> آية <select id="goalsel" onchange="setGoal(this.value)" style="font-size:15px;padding:2px 8px">' + [5, 10, 20, 50, 100, 200].map(function (o) {
        return '<option value="' + o + '"' + (o == i ? " selected" : "") + ">" + mbAr(o) + "</option>";
      }).join("") + '</select></div><div class="bar"><i style="width:' + d + '%"></i></div><div class="src" style="text-align:right">' + (a >= i ? "ما شاء الله، أتممت وردك اليوم" : i - a == 1 ? "باقي آية واحدة على وردك" : "باقي <bdi>" + mbAr(i - a) + "</bdi> آية على وردك") + " &nbsp;|&nbsp; " + icE("🔥") + (w() ? " سلسلة <bdi>" + mbAr(w()) + "</bdi> " + (w() == 1 ? "يوم" : "يومًا") : " سلسلة: لم تبدأ بعد") + '</div><div style="margin-top:8px"><b>' + icE("📗") + " ختمتك:</b> <bdi>" + mbAr(n) + "</bdi> من <bdi>" + mbAr(l) + "</bdi> آية " + (n ? "(<bdi>" + mbAr(String(e).replace(".", "٫")) + "</bdi>٪)" : "— لم تبدأ بعد") + '</div><div class="bar"><i style="width:' + e + '%;background:var(--gold)"></i></div>' + (n ? '<button class="b" style="font-size:14px;padding:4px 12px;background:#8a99a3" onclick="resetKh()">بدء ختمة جديدة</button>' : "");
    }
  }, window.setGoal = function (t) {
    c(v, t), drawWird();
  }, window.resetKh = function () {
    confirm("تبدأ ختمة جديدة؟ سيُصفَّر شريط الختمة (وردك اليومي يبقى).") && (c(u, ""), drawWird());
  }, window.markSur = function () {
    var t = cur;
    if (!(!S || !S[t - 1])) {
      for (var r = m(), n = 0, i = 0, a = 0; a < t - 1; a++) i += S[a].numberOfAyahs;
      for (var d = S[t - 1].numberOfAyahs, e = 0; e < d; e++) r.charAt(i + e) == "0" && (r = r.slice(0, i + e) + "1" + r.slice(i + e + 1), n++);
      c(u, r);
      var o = f(),
        h = s();
      o[h] = (o[h] || 0) + n, c(g, JSON.stringify(o)), toast("تم تسجيل السورة" + (n ? " (+" + n + " آية)" : "")), drawWird();
    }
  };
  var A = window.tafLoad;
  window.tafLoad = function () {
    var t = A.apply(this, arguments);
    try {
      window.__jqTafUser && p(+document.getElementById("tsur").value, +document.getElementById("tay").value), drawWird();
    } catch (_unused19) {}
    return t;
  };
  var k = window.tafInit;
  window.tafInit = function () {
    var t = k.apply(this, arguments);
    try {
      drawMine(), drawWird();
    } catch (_unused20) {}
    return t;
  }, drawWird();
})();
;
(function () {
  var o = new Audio();
  o.preload = "none";
  var t = 0;
  var EAF = {
    "ar.alafasy": "Alafasy_128kbps",
    "ar.husary": "Husary_128kbps",
    "ar.minshawi": "Minshawy_Murattal_128kbps",
    "ar.shaatree": "Abu_Bakr_Ash-Shaatree_128kbps",
    "ar.hudhaify": "Hudhaify_128kbps"
  };
  function pad(x) {
    return ("00" + x).slice(-3);
  }
  function n(e) {
    var x = document.getElementById("astat");
    if (x) x.textContent = e || "";
  }
  function seg() {
    var sur = +document.getElementById("tsur").value,
      ay = +document.getElementById("tay").value,
      rec = document.getElementById("arec").value;
    return "https://everyayah.com/data/" + (EAF[rec] || "Alafasy_128kbps") + "/" + pad(sur) + pad(ay) + ".mp3";
  }
  function lbl() {
    var sur = +document.getElementById("tsur").value,
      ay = +document.getElementById("tay").value;
    var nm = "";
    try {
      nm = document.getElementById("tsur").options[document.getElementById("tsur").selectedIndex].text;
    } catch (e) {}
    return "يُتلى الآن: " + nm + " · الآية " + (window.arNum ? window.arNum(ay) : ay);
  }
  window.audPlay = function () {
    t = 0;
    c();
  };
  function c() {
    try {
      var u = seg();
      n("جارٍ التحميل…");
      o.src = u;
      var p = o.play();
      if (p && p.then) {
        p.then(function () {
          var r = +document.getElementById("arep").value;
          n(lbl() + (r > 1 ? " (المرة " + (t + 1) + " من " + r + ")" : ""));
        }).catch(function () {
          n("تعذر تشغيل الآية، تأكد من الإنترنت");
        });
      } else n(lbl());
    } catch (e) {
      n("تعذر التشغيل");
    }
  }
  window.audStop = function () {
    try {
      o.pause();
    } catch (e) {}
    t = 0;
    n("");
  };
  o.onended = function () {
    t++;
    var e = +document.getElementById("arep").value;
    if (!e || t < e) {
      c();
      return;
    }
    t = 0;
    if (document.getElementById("aauto").checked) {
      var u = +document.getElementById("tsur").value,
        r = +document.getElementById("tay").value;
      if (u == 114 && r == S[113].numberOfAyahs) {
        n("انتهت السورة الأخيرة");
        return;
      }
      tafGo(1);
      setTimeout(function () {
        c();
        try {
          var a = document.getElementById("tayt");
          a && a.scrollIntoView({
            block: "center",
            behavior: "smooth"
          });
        } catch (e) {}
      }, 600);
    } else n("انتهى التكرار");
  };
  o.onerror = function () {
    n("تعذر تحميل صوت الآية");
  };
})();
;
window.arNum = window.arNum || function (n) {
  return String(n).replace(/[0-9]/g, function (d) {
    return "٠١٢٣٤٥٦٧٨٩"[+d];
  });
};
;
(function () {
  var SEL = '#quran button,#quran .src,#quran bdi,#quran select option,#hadith option,#kids small,#kids .jqk_bn,#kids .jqk_sub,#kids button.jqk_p,#kids b#jls,#akpr,#akn1,.tsb_n,#adhkar small,#mk_n';
  function loc() {
    try {
      document.querySelectorAll(SEL).forEach(function (el) {
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
          ns = [];
        while (w.nextNode()) {
          var t = w.currentNode.nodeValue;
          if (/[0-9]/.test(t)) ns.push(w.currentNode);
        }
        ns.forEach(function (n) {
          n.nodeValue = window.arNum(n.nodeValue).replace(/([٠-٩])\s+(آية)/g, "$1\xA0$2");
        });
      });
    } catch (e) {}
  }
  function run() {
    loc();
    setTimeout(loc, 600);
    setTimeout(loc, 1800);
  }
  window.addEventListener('load', function () {
    try {
      if (window.show && !window.show.__loc) {
        var s0 = window.show;
        window.show = function (a, b) {
          s0(a, b);
          run();
        };
        window.show.__loc = 1;
      }
    } catch (e) {}
    run();
  });
  document.addEventListener('DOMContentLoaded', run);
  run();
})();
;
(function () {
  var m = [1, 22, 42, 62, 82, 102, 121, 142, 162, 182, 201, 222, 242, 262, 282, 302, 322, 342, 362, 382, 402, 422, 442, 462, 482, 502, 522, 542, 562, 582],
    s = {},
    o = 1,
    g = "jq_page",
    p = [];
  function a(n) {
    return document.getElementById(n);
  }
  for (var v = "", f = "", r = 1; r <= 604; r++) v += '<option value="' + r + '">صفحة ' + window.arNum(r) + "</option>";
  for (r = 0; r < 30; r++) f += '<option value="' + m[r] + '">الجزء ' + window.arNum(r + 1) + "</option>";
  a("pgn").innerHTML = v, a("pgj").innerHTML = '<option value="">انتقل إلى جزء...</option>' + f;
  try {
    o = Math.min(604, Math.max(1, +localStorage.getItem(g) || 1));
  } catch (_unused21) {}
  a("pgn").value = o, window.pgLoad = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var n, t, u, c, _t2, _t3, _t4, _t5;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          o = +a("pgn").value;
          try {
            localStorage.setItem(g, o);
          } catch (_unused22) {}
          n = a("pgt");
          n.textContent = "...";
          _context2.p = 1;
          _t2 = s[o];
          if (_t2) {
            _context2.n = 3;
            break;
          }
          _t3 = s;
          _t4 = o;
          _context2.n = 2;
          return w(API + "page/" + o + "/quran-uthmani");
        case 2:
          _t2 = _t3[_t4] = _context2.v.data;
        case 3:
          t = _t2;
          p = t.ayahs;
          u = "", c = 0;
          t.ayahs.forEach(function (e) {
            e.numberInSurah == 1 && (u += '<div style="text-align:center;color:var(--g);font-weight:bold;margin:6px 0">' + e.surah.name + "</div>", e.surah.number != 1 && e.surah.number != 9 && (u += '<div style="text-align:center">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>'));
            var i = clean(e.text);
            e.numberInSurah == 1 && e.surah.number != 1 && e.surah.number != 9 && (i = i.split(" ").slice(4).join(" ")), u += '<span class="v" onclick="openTaf(' + e.surah.number + "," + e.numberInSurah + ')">' + i + ' <span class="num">﴿' + e.numberInSurah + "﴾</span></span> ";
          }), n.innerHTML = u, a("pgs").textContent = "الجزء " + window.arNum(t.ayahs[0].juz) + " • اضغط على أي آية لتفسيرها";
          _context2.n = 5;
          break;
        case 4:
          _context2.p = 4;
          _t5 = _context2.v;
          n.textContent = "تعذر تحميل الصفحة، تأكد من الإنترنت";
        case 5:
          return _context2.a(2);
      }
    }, _callee2, null, [[1, 4]]);
  }));
  function w(n) {
    return fetch(n).then(function (t) {
      if (!t.ok) throw 0;
      return t.json();
    });
  }
  window.pgGo = function (n) {
    var t = o + n;
    t < 1 || t > 604 || (a("pgn").value = t, pgLoad(), a("pgc").scrollIntoView());
  }, window.pgJuz = function () {
    var n = a("pgj").value;
    n && (a("pgn").value = n, a("pgj").value = "", pgLoad());
  }, window.pgSuraNames = "الفاتحة,البقرة,آل عمران,النساء,المائدة,الأنعام,الأعراف,الأنفال,التوبة,يونس,هود,يوسف,الرعد,إبراهيم,الحجر,النحل,الإسراء,الكهف,مريم,طه,الأنبياء,الحج,المؤمنون,النور,الفرقان,الشعراء,النمل,القصص,العنكبوت,الروم,لقمان,السجدة,الأحزاب,سبأ,فاطر,يس,الصافات,ص,الزمر,غافر,فصلت,الشورى,الزخرف,الدخان,الجاثية,الأحقاف,محمد,الفتح,الحجرات,ق,الذاريات,الطور,النجم,القمر,الرحمن,الواقعة,الحديد,المجادلة,الحشر,الممتحنة,الصف,الجمعة,المنافقون,التغابن,الطلاق,التحريم,الملك,القلم,الحاقة,المعارج,نوح,الجن,المزمل,المدثر,القيامة,الإنسان,المرسلات,النبأ,النازعات,عبس,التكوير,الانفطار,المطففين,الانشقاق,البروج,الطارق,الأعلى,الغاشية,الفجر,البلد,الشمس,الليل,الضحى,الشرح,التين,العلق,القدر,البينة,الزلزلة,العاديات,القارعة,التكاثر,العصر,الهمزة,الفيل,قريش,الماعون,الكوثر,الكافرون,النصر,المسد,الإخلاص,الفلق,الناس".split(",");
  window.pgArNum = function (n) {
    return String(n).replace(/[0-9]/g, function (d) {
      return "٠١٢٣٤٥٦٧٨٩"[+d];
    });
  };
  window.pgPrintHTML = function () {
    var t = document.getElementById("pgt"),
      sel = document.getElementById("pgn");
    if (!t) return "";
    var pg = window.pgArNum(sel ? sel.value : "");
    var nums = [];
    [].slice.call(t.querySelectorAll("span.qf")).forEach(function (sp) {
      var m = (sp.getAttribute("onclick") || "").match(/openTaf\((\d+),/);
      if (m && nums.indexOf(+m[1]) < 0) nums.push(+m[1]);
    });
    var sura = nums.map(function (n) {
      return "سورة " + (window.pgSuraNames[n - 1] || "");
    }).join(" · ");
    var body = t.innerHTML;
    return "<!doctype html><html lang='ar' dir='rtl'><head><meta charset='utf-8'><title>" + (sura ? sura + " — " : "") + "صفحة " + pg + "</title>" + "<style>@page{size:A4;margin:13mm 11mm}" + "body{font-family:Amiri,'Noto Naskh Arabic','Traditional Arabic','Segoe UI',Tahoma,sans-serif;font-size:28px;line-height:2.3;color:#000;text-align:justify;text-align-last:center;direction:rtl;margin:0}" + ".pgp-head{font-family:system-ui,'Segoe UI',Tahoma,sans-serif;font-size:15px;color:#222;border-bottom:1.5px solid #444;padding-bottom:6px;margin-bottom:14px;text-align:center}" + ".pgp-foot{font-family:system-ui,'Segoe UI',Tahoma,sans-serif;font-size:12px;color:#444;border-top:1px solid #999;padding-top:5px;margin-top:14px;text-align:center}" + ".mus span.num{font-size:.72em;color:#333}" + "</style></head><body>" + "<div class='pgp-head'>" + (sura ? sura + " · " : "") + "صفحة " + pg + " من ٦٠٤</div>" + "<div class='mus'>" + body + "</div>" + "<div class='pgp-foot'>جَنَّةُ القُرءَانِ — samisaleh875-ai.github.io — صفحة " + pg + "</div>" + "</body></html>";
  };
  window.pgPrint = function () {
    var html = window.pgPrintHTML();
    if (!html) return;
    var f = document.createElement("iframe");
    f.setAttribute("aria-hidden", "true");
    f.style.cssText = "position:fixed;left:-9999px;top:0;width:820px;height:1160px;border:0";
    document.body.appendChild(f);
    var d = f.contentDocument || f.contentWindow.document;
    d.open();
    d.write(html);
    d.close();
    setTimeout(function () {
      try {
        f.contentWindow.focus();
        f.contentWindow.print();
      } catch (e) {}
      setTimeout(function () {
        if (f.parentNode) f.parentNode.removeChild(f);
      }, 4000);
    }, 800);
  };
  window.pgDone = function () {
    try {
      var n = localStorage.getItem("jq_read") || "";
      n.length != 6236 && (n = new Array(6237).join("0"));
      var t = 0;
      p.forEach(function (i) {
        var l = i.number - 1;
        n.charAt(l) == "0" && (n = n.slice(0, l) + "1" + n.slice(l + 1), t++);
      }), localStorage.setItem("jq_read", n);
      var u = JSON.parse(localStorage.getItem("jq_days") || "{}"),
        c = new Date(),
        e = c.getFullYear() + "-" + ("0" + (c.getMonth() + 1)).slice(-2) + "-" + ("0" + c.getDate()).slice(-2);
      u[e] = (u[e] || 0) + t, localStorage.setItem("jq_days", JSON.stringify(u)), toast("تم تسجيل الصفحة" + (t ? " (+" + t + " آية)" : "")), window.drawWird && drawWird();
    } catch (_unused24) {}
    pgGo(1);
  };
  var h = !0,
    d = window.show;
  window.show = function (n) {
    var t = d.apply(this, arguments);
    return n == "quran" && h && (h = !1, pgLoad()), t;
  };
})();
;
function _rl() {
  var e = !1;
  try {
    document.querySelectorAll("audio").forEach(function (t) {
      !t.paused && !t.ended && (e = !0);
    });
  } catch (_unused25) {}
  e ? setTimeout(_rl, 6e4) : location.reload();
}
"serviceWorker" in navigator && window.addEventListener("load", function () {
  try {
    navigator.serviceWorker.register("sw.js").then(function (e) {
      e.update(), setInterval(function () {
        try {
          e.update();
        } catch (_unused26) {}
      }, 3e5), document.addEventListener("visibilitychange", function () {
        if (!document.hidden) try {
          e.update();
        } catch (_unused27) {}
      });
    }).catch(function () {});
  } catch (_unused28) {}
});
;
(function () {
  var t = document.getElementById("updb");
  if (!t) return;
  function e() {
    var n = t.offsetHeight || 0;
    n > 0 && t.style.display !== "none" && document.documentElement.style.setProperty("--upd-h", n + "px");
  }
  if (window.ResizeObserver) try {
    new ResizeObserver(e).observe(t);
  } catch (_unused29) {}
  window.addEventListener("resize", e), window.addEventListener("load", e), setTimeout(e, 600), setTimeout(e, 1800), document.addEventListener("visibilitychange", e);
})();
;
var ASD = {
    ar: ["أسماء الله الحسنى", "اضغط على أي اسم لترى معناه.", "المعاني العربية بكلمات الموقع، والمعنى الإنجليزي من AlAdhan API."],
    en: ["Names of Allah", "Tap any name to see its meaning.", "Source: AlAdhan API."],
    fr: ["Les noms d'Allah", "Touchez un nom pour voir sa signification.", "Source : AlAdhan API (sens en anglais)."],
    ur: ["اللہ کے اسمائے حسنیٰ", "کسی نام پر دبائیں تاکہ معنی دیکھیں۔", "ماخذ: AlAdhan API (معنی انگریزی میں)۔"],
    id: ["Asmaul Husna", "Ketuk nama untuk melihat artinya.", "Sumber: AlAdhan API (arti dalam bahasa Inggris)."],
    tr: ["Esmaü'l-Hüsna", "Anlamını görmek için bir isme dokunun.", "Kaynak: AlAdhan API (anlam İngilizce)."]
  },
  ASN = null,
  _tl = tl;
tl = function tl(n) {
  if (n[0] == "asma") {
    var t = ASD[LG] || ASD.ar;
    return navIco(n[0], n[1]) + " " + t[0];
  }
  return _tl(n);
};
function renderAsmaT() {
  var n = ASD[LG] || ASD.ar;
  document.getElementById("as_t").textContent = n[0], document.getElementById("as_d").textContent = n[1], document.getElementById("as_s").textContent = n[2];
}
function asShow(n) {
  var t = ASN[n];
  document.getElementById("as_big").style.display = "block", document.getElementById("as_n").textContent = t.name, document.getElementById("as_tr").textContent = t.number + " · " + t.transliteration, document.getElementById("as_meaning").textContent = t.en.meaning, scrollTo(0, 0);
}
function loadAsma() {
  return _loadAsma.apply(this, arguments);
}
function _loadAsma() {
  _loadAsma = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var _t6;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          if (ASN) {
            _context3.n = 5;
            break;
          }
          try {
            ASN = JSON.parse(localStorage.getItem("asma9") || "null");
          } catch (_unused219) {}
          if (!(!ASN || ASN.length != 99)) {
            _context3.n = 4;
            break;
          }
          _context3.p = 1;
          _context3.n = 2;
          return j("https://api.aladhan.com/v1/asmaAlHusna");
        case 2:
          ASN = _context3.v.data;
          try {
            localStorage.setItem("asma9", JSON.stringify(ASN));
          } catch (_unused220) {}
          _context3.n = 4;
          break;
        case 3:
          _context3.p = 3;
          _t6 = _context3.v;
          document.getElementById("as_g").textContent = "…";
          return _context3.a(2);
        case 4:
          document.getElementById("as_g").innerHTML = ASN.map(function (n, t) {
            return '<button class="b" style="font-size:20px;background:#fff;color:#0e7490;border:1px solid #bfe0f3" onclick="asShow(' + t + ')">' + n.name + "</button>";
          }).join("");
        case 5:
          return _context3.a(2);
      }
    }, _callee3, null, [[1, 3]]);
  }));
  return _loadAsma.apply(this, arguments);
}
var _sh = show;
show = function show(n, t) {
  _sh(n, t), n == "asma" && (renderAsmaT(), loadAsma());
}, setLang = function (n) {
  return function (t) {
    n(t), renderAsmaT();
  };
}(setLang), renderAsmaT(), buildNav();
;
var BUILD = "v203";
try {
  document.getElementById("vstamp").textContent = BUILD;
} catch (_unused30) {}
try {
  /JannatQuranApp/i.test(navigator.userAgent) && (document.documentElement.className += " apk");
} catch (_unused31) {}
(function () {
  function t() {
    fetch("version.json?_=" + Date.now(), {
      cache: "no-store"
    }).then(function (e) {
      return e.ok ? e.json() : null;
    }).then(function (e) {
      var r = e && (e.build || e.version);
      if (!(!r || r === BUILD)) {
        var c = "rl" + r;
        try {
          if (sessionStorage.getItem(c)) return;
          sessionStorage.setItem(c, 1);
        } catch (_unused32) {}
        (window.caches ? caches.keys().then(function (n) {
          return Promise.all(n.map(function (o) {
            return caches.delete(o);
          }));
        }) : Promise.resolve()).then(function () {
          return navigator.serviceWorker ? navigator.serviceWorker.getRegistrations().then(function (n) {
            return Promise.all(n.map(function (o) {
              return o.update();
            }));
          }) : 0;
        }).catch(function () {}).then(function () {});
      }
    }).catch(function () {});
  }
  setTimeout(t, 8e3), document.addEventListener("visibilitychange", function () {
    document.hidden || t();
  });
})();
;
function fitDed() {
  var n = document.querySelectorAll(".ded");
  n.forEach(function (e) {
    e.style.fontSize = "15px";
    for (var t = 15; t > 13 && e.scrollWidth > e.clientWidth;) t -= .5, e.style.fontSize = t + "px";
  });
}
window.addEventListener("load", fitDed), window.addEventListener("resize", fitDed), window.addEventListener("orientationchange", function () {
  setTimeout(fitDed, 300);
}), document.fonts && document.fonts.ready && document.fonts.ready.then(fitDed);
;
(function () {
  if (window.__noemo) return;
  window.__noemo = 1;
  var e = /(?:[\u200D\u23E9-\u23FA\u2600-\u27BF\u2B00-\u2BFF\uFE0F]|[\uD83C\uD83D][\uDC00-\uDFFF]|\uD83E[\uDC00-\uDEFF])/g,
    a = {
      "🏠": "M12 3l9 8h-2.6v9H14v-5.4h-4V20H5.6v-9H3z",
      "🕌": "M12 2c3 2.5 5 5 5 8v9h-3v-4a2 2 0 1 0-4 0v4H7v-9c0-3 2-5.5 5-8zM3.5 6h2v14h-2zM18.5 6h2v14h-2zM2 20h20v2H2z",
      "🕋": "M12 2l9 5v12l-9 3-9-3V7zM12 4.4L6.5 7.5v4h11v-4zM6.5 13.6v3.6l4 1.3v-4.9zM13.5 18.5l4-1.3v-3.6h-4z",
      "📖": '<path d="M2.5 5.5h5a3.5 3.5 0 0 1 3.5 3.5V20a3 3 0 0 0-3-3H2.5zM21.5 5.5h-5A3.5 3.5 0 0 0 13 9V20a3 3 0 0 1 3-3h5.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>',
      "📚": '<path d="M2.5 5.5h5a3.5 3.5 0 0 1 3.5 3.5V20a3 3 0 0 0-3-3H2.5zM21.5 5.5h-5A3.5 3.5 0 0 0 13 9V20a3 3 0 0 1 3-3h5.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>',
      "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 9.5a10 10 0 010 5M7.2 7a14 14 0 010 10M20 9.5a10 10 0 000 5M16.8 7a14 14 0 000 10' fill='none' stroke='currentColor' stroke-width='1.9' stroke-linecap='round'/><circle cx='12' cy='12' r='2.4' fill='currentColor'/></svg>": "M6.8 5.2l10 3-.3 1.3H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h9.7L6.2 6.6zM7.5 18.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm9.5-5h4v2h-4z",
      "📜": '<path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v4h4M9 11h6M9 15h6M9 19h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
      "📿": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.2a7.8 7.8 0 1 1 0 15.6 7.8 7.8 0 0 1 0-15.6zm0 3.3a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z",
      "🌟": "M12 2l2.6 6.4 6.4.6-4.8 4.3 1.4 6.7L12 16.7 6.4 20l1.4-6.7L3 9l6.4-.6z",
      "🔢": "M5 4h4l-1 5h3l1-5h4l-1 5h3v2h-3.4l-.8 4H18v2h-4l-1 5h-4l1-5H7l-1 5H2l1-5H1v-2h3.4l.8-4H3V9h3zm3.2 7l-.8 4h3l.8-4z",
      "🛡": "M12 2l8 3v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z",
      "👶": "M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm-6.5 9.5c1.8 1.2 2.7 2.8 2.7 4.8 0 2.4-1.3 4-2.4 5.2H3.4c1.2-1.5 2.1-3.3 2.1-5.4zM18.5 11.5c-1.8 1.2-2.7 2.8-2.7 4.8 0 2.4 1.3 4 2.4 5.2h2.4c-1.2-1.5-2.1-3.3-2.1-5.4z",
      "🏺": "M9 2h6v3c2.8 1 4 3 4 5.5S17 16 15 17v3H9v-3c-2-1-4-3.5-4-6.5S6.2 6 9 5z",
      "🌐": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2c1.5 1.6 2.5 4.3 2.7 8H9.3c.2-3.7 1.2-6.4 2.7-8zM8 4.6C6.6 6 5.7 8.6 5.4 12H2.8A9.2 9.2 0 0 1 8 4.6zm8 0A9.2 9.2 0 0 1 21.2 12h-2.6c-.3-3.4-1.2-6-2.6-7.4zM2.8 14h2.6c.3 3.4 1.2 6 2.6 7.4A9.2 9.2 0 0 1 2.8 14zm6.5 0h5.4c-.2 3.7-1.2 6.4-2.7 8-1.5-1.6-2.5-4.3-2.7-8zm9.3 0h2.6a9.2 9.2 0 0 1-5.2 7.4c1.4-1.4 2.3-4 2.6-7.4z",
      "🔍": "M10 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm6.3 12.3l1.4-1.4 4.3 4.3-1.4 1.4z",
      "✅": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 13.5l-4-4 1.6-1.6 2.4 2.4 5.9-5.9 1.6 1.6z",
      "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 12.5l4.6 4.6L19 7.4' fill='none' stroke='currentColor' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'/></svg>": "M9.5 17.5l-5-5 1.8-1.8 3.2 3.2 8-8L19.3 8z",
      "🔖": "M7 2h10a2 2 0 0 1 2 2v18l-7-4.5L5 22V4a2 2 0 0 1 2-2z",
      "📋": "M9 2h6a1 1 0 0 1 1 1v1h2a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h2V3a1 1 0 0 1 1-1zm1 2v1h4V4z",
      "📍": "M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
      "📲": "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4 16.3a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z",
      "⬇": "M11 3h2v8.2l3-3 1.4 1.4-5.4 5.4-5.4-5.4L8 8.2l3 3zM4 17.5h16V21H4z",
      "⬆": "M11 21h2v-8.2l3 3 1.4-1.4-5.4-5.4-5.4 5.4L8 15.8l3-3zM4 3h16v3.5H4z",
      "📺": "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6v2h3v1.5H7V21h3v-2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
      "📥": "M4 4h16a1.5 1.5 0 0 1 1.5 1.5V15h-5a3.5 3.5 0 0 1-7 0H2.5V5.5A1.5 1.5 0 0 1 4 4zM11 7h2v5l2-2 1.4 1.4L12 15.8 7.6 11.4 9 10l2 2zM2.5 17h6.2a4.5 4.5 0 0 0 6.6 0h6.2V20H2.5z",
      "🎯": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zm0 3.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
      "📗": "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 4h8v2H8z",
      "💰": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.4a7.6 7.6 0 1 1 0 15.2 7.6 7.6 0 0 1 0-15.2zm0 2.6a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm-1 2h2v1.1h1.4v1.5H13v.8h1.4v1.5H13V15h-2v-1.1H9.6v-1.5H11v-.8H9.6v-1.5H11z",
      "🌿": "M20 4C10 4 4 10 4 18v2h2c8 0 14-6 14-16zM6.5 17.5c2-5 5.5-8.5 9.5-10.5-3.5 3-7 7-8 11z",
      "🤍": "M12 21C7 16.5 3 13 3 8.8 3 5.9 5.2 4 7.5 4c1.8 0 3.4 1 4.5 2.6C13.1 5 14.7 4 16.5 4 18.8 4 21 5.9 21 8.8c0 4.2-4 7.7-9 12.2z",
      "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='4.2' fill='currentColor'/><path d='M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6' fill='none' stroke='currentColor' stroke-width='1.9' stroke-linecap='round'/></svg>": "M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM11 1.5h2V5h-2zM11 19h2v3.5h-2zM1.5 11h3.5v2H1.5zM19 11h3.5v2H19zM4.2 5.6l2.5 2.5-1.4 1.4-2.5-2.5zM18.7 20.1l-2.5-2.5 1.4-1.4 2.5 2.5zM4.2 18.4l1.4-1.4 2.5 2.5-1.4 1.4zM18.7 3.9l1.4 1.4-2.5 2.5-1.4-1.4z",
      "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3.2a8.8 8.8 0 108.8 8.8A6.9 6.9 0 0112 3.2z' fill='currentColor'/></svg>": "M20.5 14.5A9 9 0 1 1 9.5 3.5a7.2 7.2 0 0 0 11 11z",
      "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><path d='M6.5 6.5l11 11M17.5 6.5l-11 11' fill='none' stroke='currentColor' stroke-width='2.1' stroke-linecap='round'/></svg>": "M6.4 4.9L12 10.5l5.6-5.6 1.5 1.5L13.5 12l5.6 5.6-1.5 1.5L12 13.5l-5.6 5.6-1.5-1.5L10.5 12 4.9 6.4z",
      "❖": "M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z",
      "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><path d='M8 5.4v13.2L19 12z' fill='currentColor'/></svg>": "M7 4l13 8-13 8z",
      "◀": "M17 4L4 12l13 8z",
      "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><rect x='6.5' y='6.5' width='11' height='11' rx='1.6' fill='currentColor'/></svg>": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.6 6.4h7.2v7.2H8.4z",
      "🦂": "M12 8l3 2 4-2-1 4-3 2v4l2 3h-2l-2-3-2 3H9l2-3v-4l-3-2-1-4 4 2z",
      "✨": "M11 4l1.7 4.8 4.8 1.7-4.8 1.7L11 17l-1.7-4.8-4.8-1.7 4.8-1.7zM18.5 14l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z",
      "💡": "M12 2a6 6 0 0 0-4 10.5c.8.8 1.3 1.7 1.5 2.5h5c.2-.8.7-1.7 1.5-2.5A6 6 0 0 0 12 2zM9.5 17h5v1a2.5 2.5 0 0 1-5 0z",
      "📸": "M9 4l1.5-2h3L15 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z",
      "📄": "M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5zM8 12h8v1.6H8zM8 16h8v1.6H8z",
      "🧭": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.5 5.5l-2 5.5-5.5 2 2-5.5zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
      "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 7h16M4 12h16M4 17h16' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round'/></svg>": "M3.5 5.5h17v2.6h-17zM3.5 10.7h17v2.6h-17zM3.5 15.9h17v2.6h-17z",
      "🔥": "M12 2c4 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-2 1-3.5 2-5 .5 2 1.5 3 3 3.5C10.5 8 11 5 12 2z",
      "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><rect x='7' y='5' width='3.6' height='14' rx='1.2' fill='currentColor'/><rect x='13.4' y='5' width='3.6' height='14' rx='1.2' fill='currentColor'/></svg>": "M7 4h4v16H7zM13 4h4v16h-4z",
      "📘": "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 4h8v2H8z",
      "✈": "M2.5 10.5L21 3l-7.5 18.5-2.2-7.3z",
      "🎵": "M10 3l10-1v13a3.5 3.5 0 1 1-2-3.2V6.5L12 7.2v10.3a3.5 3.5 0 1 1-2-3.2z",
      "🧊": "M12 2l8 4.5v11L12 22l-8-4.5v-11z"
    };
  function n(i) {
    return '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="display:inline-block;vertical-align:-.2em">' + (String(i).charAt(0) === "<" ? i : '<path d="' + i + '"/>') + "</svg>";
  }
  function r(i) {
    return i.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  var o = {
    SCRIPT: 1,
    STYLE: 1,
    OPTION: 1,
    TEXTAREA: 1,
    TITLE: 1,
    NOSCRIPT: 1
  };
  function t(i) {
    var c = i.nodeValue;
    if (c && (e.lastIndex = 0, !!e.test(c))) {
      e.lastIndex = 0;
      for (var d = "", f = 0, h, z = !1; (h = e.exec(c)) !== null;) {
        var m = h[0],
          w = m.replace(/\uFE0F/g, ""),
          b = a[w] || a[m];
        b && (d += r(c.slice(f, h.index)) + n(b), f = h.index + m.length, z = !0);
      }
      if (z) {
        d += r(c.slice(f));
        var M = document.createElement("span");
        M.className = "emw", M.innerHTML = d, i.parentNode && i.parentNode.replaceChild(M, i);
      }
    }
  }
  function l(i) {
    if (!(!i || i.nodeType !== 1 && i.nodeType !== 9 && i.nodeType !== 11)) {
      for (var c = document.createTreeWalker(i, NodeFilter.SHOW_TEXT, {
          acceptNode: function acceptNode(z) {
            var m = z.parentNode;
            return !m || m.namespaceURI !== "http://www.w3.org/1999/xhtml" || o[m.nodeName] ? 2 : (e.lastIndex = 0, e.test(z.nodeValue) ? 1 : 2);
          }
        }, !1), d = [], f; f = c.nextNode();) d.push(f);
      for (var h = 0; h < d.length; h++) t(d[h]);
    }
  }
  var s = [],
    u = 0;
  function g() {
    u = 0;
    var i = s;
    s = [];
    for (var c = 0; c < i.length; c++) try {
      l(i[c]);
    } catch (_unused33) {}
  }
  function y(i) {
    i && (s.push(i), u || (u = setTimeout(g, 50)));
  }
  var p = new MutationObserver(function (i) {
    for (var c = 0; c < i.length; c++) {
      var d = i[c];
      if (d.type === "childList") for (var f = 0; f < d.addedNodes.length; f++) {
        var h = d.addedNodes[f];
        h.nodeType === 1 ? y(h) : h.nodeType === 3 && h.parentNode && y(h.parentNode);
      } else d.type === "characterData" && d.target.parentNode && y(d.target.parentNode);
    }
  });
  function v() {
    try {
      l(document.body), p.observe(document.body, {
        childList: !0,
        subtree: !0,
        characterData: !0
      });
    } catch (_unused34) {}
  }
  document.body ? v() : document.addEventListener("DOMContentLoaded", v);
})();
function _rr(e, a, n, r, o, t) {
  e.beginPath(), e.moveTo(a + t, n), e.arcTo(a + r, n, a + r, n + o, t), e.arcTo(a + r, n + o, a, n + o, t), e.arcTo(a, n + o, a, n, t), e.arcTo(a, n, a + r, n, t), e.closePath();
}
function _wrap(e, a, n) {
  for (var r = String(a).split(/\s+/), o = [], t = "", l = 0; l < r.length; l++) {
    var s = t ? t + " " + r[l] : r[l];
    e.measureText(s).width > n && t ? (o.push(t), t = r[l]) : t = s;
  }
  return t && o.push(t), o;
}
function _AF(e, a) {
  return (a || 600) + " " + e + 'px "Amiri","Scheherazade New","Noto Naskh Arabic","Traditional Arabic","Segoe UI",serif';
}
function ayahCanvas(e, a) {
  var n = 1080,
    r = 1350,
    o = document.createElement("canvas");
  o.width = n, o.height = r;
  var t = o.getContext("2d"),
    l = t.createLinearGradient(0, 0, n, r);
  l.addColorStop(0, "#0d4f5c"), l.addColorStop(.6, "#2e86ab"), l.addColorStop(1, "#8fd0ee"), t.fillStyle = l, t.fillRect(0, 0, n, r);
  var s = 90,
    u = r - 160;
  t.fillStyle = "#fffdf7", _rr(t, 60, s, n - 120, u - s, 54), t.fill(), t.strokeStyle = "#0e7490", t.lineWidth = 7, t.stroke(), t.textAlign = "center", t.textBaseline = "middle", t.direction = "rtl";
  for (var g = String(e || "").replace(/\s+/g, " ").trim(), y = n - 260, p = 84, v = [], i = 0, c = u - s - 360; p >= 26 && (t.font = _AF(p, 600), v = _wrap(t, g, y), i = Math.round(p * 1.72), !(v.length * i <= c)); p -= 2);
  if (v.length * i > c) {
    for (var d = [], f = 0, h = 0; h < v.length && !(f + i > c); h++) d.push(v[h]), f += i;
    v = d, v.length && (v[v.length - 1] = v[v.length - 1].replace(/\s+\S*$/, "") + "…");
  }
  var z = v.length * i,
    m = 110,
    w = 70,
    b = z + w + m,
    M = s + Math.max(70, (u - s - b) / 2);
  t.fillStyle = "#0f2b36";
  for (var H = 0; H < v.length; H++) t.fillText(v[H], n / 2, M + H * i + i / 2);
  t.fillStyle = "#0e7490", t.font = _AF(46, 600);
  var x = M + z + w + 40;
  return x > u - 230 && (x = u - 230), t.fillText("﴿ " + a + " ﴾", n / 2, x), t.fillStyle = "#0d4f5c", t.font = _AF(52, 700), t.fillText("جَنَّةُ القُرءَانِ", n / 2, u - 124), t.fillStyle = "#2c4a58", t.font = '500 32px "Segoe UI",Tahoma,sans-serif', t.fillText("samisaleh875-ai.github.io", n / 2, u - 76), t.fillStyle = "#4a6b78", t.font = '500 26px "Segoe UI",Tahoma,sans-serif', t.fillText("نص القرآن: مشروع تنزيل tanzil.net — CC BY 3.0", n / 2, u - 34), o;
}
function stripBas(e) {
  try {
    var a = String(e).trim().split(/\s+/);
    if (a.length > 4 && /^ب[ِْ]?سْم/.test(a[0])) return a.slice(4).join(" ");
  } catch (_unused35) {}
  return e;
}
function ayahSave(e, a) {
  if (e = String(e || "").trim(), !e) {
    toast("لا يوجد نص آية");
    return;
  }
  try {
    var n = ayahCanvas(e, a || "");
    n.toBlob(function (r) {
      if (!r) {
        toast("تعذر إنشاء الصورة");
        return;
      }
      if (dlBlob(r, "jannat-ayah-" + Date.now() + ".png")) toast("تم حفظ الصورة في التنزيلات");else {
        var o = URL.createObjectURL(r),
          t = document.createElement("a");
        t.href = o, t.download = "jannat-ayah-" + Date.now() + ".png", document.body.appendChild(t), t.click(), setTimeout(function () {
          URL.revokeObjectURL(o), t.parentNode && t.parentNode.removeChild(t);
        }, 6e3), toast("تم حفظ الصورة في التنزيلات");
      }
    }, "image/png");
  } catch (_unused36) {
    toast("تعذر إنشاء الصورة");
  }
}
function shareVod() {
  var e = document.getElementById("vod"),
    a = document.getElementById("vodsrc");
  ayahSave(e ? stripBas(e.textContent) : "", a ? a.textContent : "");
}
function ayahShare(e, a) {
  if (e = String(e || "").trim(), !e) {
    toast("لا يوجد نص آية");
    return;
  }
  try {
    var n = ayahCanvas(e, a || "");
    n.toBlob(function (r) {
      if (!r) {
        toast("تعذر إنشاء الصورة");
        return;
      }
      var o = null;
      try {
        o = new File([r], "jannat-ayah.png", {
          type: "image/png"
        });
      } catch (_unused37) {}
      o && navigator.canShare && navigator.canShare({
        files: [o]
      }) ? navigator.share({
        files: [o],
        text: "آية من جَنَّةُ القُرءَانِ"
      }).then(function () {
        toast("تمت المشاركة");
      }, function () {
        dlBlob(r, "jannat-ayah-" + Date.now() + ".png") || toast("تعذر إنشاء الصورة");
      }) : dlBlob(r, "jannat-ayah-" + Date.now() + ".png") ? toast("تم حفظ الصورة في التنزيلات — تقدر تبعتها واتساب") : toast("تعذر إنشاء الصورة");
    }, "image/png");
  } catch (_unused38) {
    toast("تعذر إنشاء الصورة");
  }
}
function shareVodImg() {
  var e = document.getElementById("vod"),
    a = document.getElementById("vodsrc");
  ayahShare(e ? stripBas(e.textContent) : "", a ? a.textContent : "");
}
function shareAyahOfDay(_x, _x2) {
  return _shareAyahOfDay.apply(this, arguments);
}
function _shareAyahOfDay() {
  _shareAyahOfDay = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(e, a) {
    var n, r, o, _t7;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          _context4.p = 0;
          _context4.n = 1;
          return j(API + "ayah/" + e + ":" + a + "/quran-uthmani");
        case 1:
          n = _context4.v.data;
          r = clean(n.text);
          a === 1 && e !== 1 && e !== 9 && typeof stripBas == "function" && (r = stripBas(r));
          o = n.surah && n.surah.name ? n.surah.name.replace("سُورَةُ ", "") : _typeof(KEN) < "u" && KEN[e] || "سورة " + e;
          ayahShare(r, o + " - آية " + keAr(a));
          _context4.n = 3;
          break;
        case 2:
          _context4.p = 2;
          _t7 = _context4.v;
          toast("تعذر تحميل الآية، تحقق من الاتصال");
        case 3:
          return _context4.a(2);
      }
    }, _callee4, null, [[0, 2]]);
  }));
  return _shareAyahOfDay.apply(this, arguments);
}
function shareTaf() {
  var e = document.getElementById("tayt"),
    a = document.getElementById("tay"),
    n = document.getElementById("tsur");
  if (!e || !e.textContent || !a) {
    toast("اختر آية أولاً");
    return;
  }
  if (window.taytRef !== n.value + ":" + a.value) {
    toast("انتظر تحميل الآية كاملة");
    return;
  }
  var r = document.getElementById("tsur"),
    o = a ? a.value : "",
    t = e.textContent;
  r && r.value == "1" && o == "1" || (t = stripBas(t)), ayahSave(t, (typeof nm == "function" ? nm(cur) : "") + ": " + o);
}
function copyAyah(e, a) {
  var n = String(e || "").trim() + " ﴿" + a + "\uFD3E\n" + SITE,
    r = function r() {
      toast("تم نسخ الآية");
    };
  try {
    navigator.clipboard.writeText(n).then(r, function () {
      fbCopy(n, r);
    });
  } catch (_unused39) {
    fbCopy(n, r);
  }
}
function fbCopy(e, a) {
  try {
    var n = document.createElement("textarea");
    n.value = e, n.style.position = "fixed", n.style.opacity = "0", document.body.appendChild(n), n.focus(), n.select(), document.execCommand("copy"), document.body.removeChild(n), a();
  } catch (_unused40) {
    toast("تعذر النسخ");
  }
}
function copyVod() {
  var e = document.getElementById("vod"),
    a = document.getElementById("vodsrc");
  copyAyah(e ? stripBas(e.textContent) : "", a ? a.textContent : "");
}
function _lday(e) {
  var a = new Date();
  return a.setDate(a.getDate() + (e || 0)), a.getFullYear() + "-" + ("0" + (a.getMonth() + 1)).slice(-2) + "-" + ("0" + a.getDate()).slice(-2);
}
function _lget(e, a) {
  try {
    var n = localStorage.getItem(e);
    return n !== null && n !== void 0 ? n : a;
  } catch (_unused41) {
    return a;
  }
}
function renderDay() {
  var e = document.getElementById("daybox");
  if (e) {
    var a = 6236,
      n = _lget("jq_read", ""),
      r = (n.match(/1/g) || []).length;
    r > a && (r = a);
    var o = +_lget("jq_goal", 10) || 10,
      t = {};
    try {
      t = JSON.parse(_lget("jq_days", "{}"));
    } catch (_unused42) {}
    var l = t[_lday(0)] || 0,
      s = Math.min(100, Math.round(l * 100 / o)),
      u = 0,
      g = 0;
    for ((t[_lday(0)] || 0) < o && (g = -1); (t[_lday(g)] || 0) >= o;) u++, g--;
    var y = (r * 100 / a).toFixed(1);
    e.innerHTML = '<div class="src" style="text-align:right;font-size:17px;font-weight:600">' + (l >= o ? "ما شاء الله، أتممت وردك اليوم" : "باقي " + (o - l) + " آية على وردك اليوم") + '</div><div class="bar"><i style="width:' + s + '%"></i></div><div class="src" dir="rtl" style="text-align:right;font-size:15px;line-height:1.8"><div>آيات اليوم: <bdi>' + (l >= o ? l : l + " من " + o) + "</bdi></div><div>سلسلة <bdi>" + u + "</bdi> يوم &nbsp;•&nbsp; ختمتك <bdi>" + y + '%</bdi></div></div><button class="b" onclick="openDay()">وردك اليوم</button>';
  }
}
function wirdToday() {
  var e = {};
  try {
    e = JSON.parse(_lget("jq_days", "{}"));
  } catch (_unused43) {}
  return e[_lday(0)] || 0;
}
function wirdGoal() {
  return +_lget("jq_goal", 10) || 10;
}
function wirdOff() {
  try {
    return localStorage.getItem("jq_wird_off") === _lday(0);
  } catch (_unused44) {
    return !1;
  }
}
function wirdHide() {
  var e = document.getElementById("wirdbar");
  e && e.parentNode && e.parentNode.removeChild(e);
}
function wirdSnooze() {
  try {
    localStorage.setItem("jq_wird_off", _lday(0));
  } catch (_unused45) {}
  wirdHide();
  try {
    toast("حسنًا، لن نذكّرك به مرة أخرى اليوم");
  } catch (_unused46) {}
}
function wirdCheck() {
  var e = wirdToday(),
    a = wirdGoal();
  if (e >= a || wirdOff()) {
    wirdHide();
    return;
  }
  var n = document.getElementById("wirdbar");
  if (n) {
    var r = document.getElementById("wirdn");
    r && (r.textContent = "لم يتبقَّ " + window.arNum(a - e) + " آية على ورد اليوم");
    return;
  }
  var o = document.getElementById("home");
  if (o) {
    var t = document.createElement("div");
    t.id = "wirdbar", t.className = "card", t.style.cssText = "margin:12px 0;border:2px solid #cfe3cf;background:#f6fbf4;text-align:right", t.innerHTML = '<div id="wirdn" style="font-size:19px;font-weight:800;color:#14532d;line-height:1.9">لم يتبقَّ ' + window.arNum(a - e) + ' آية على ورد اليوم</div><div class="src" style="font-size:16px;line-height:1.8;margin-top:4px">وقت قصير يكفي. وإن لم تكن متفرغًا الآن، فأجّله ولن نذكّرك به مرة أخرى اليوم.</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"><button class="b" type="button" onclick="openDay()">وردك اليوم</button><button class="b" type="button" onclick="wirdSnooze()">أجّله لبكرة</button></div>', o.insertBefore(t, o.firstChild);
  }
}
function openDay() {
  show("quran"), setTimeout(function () {
    var e = document.getElementById("mine");
    e && e.scrollIntoView({
      behavior: "smooth"
    });
  }, 180);
}
try {
  if (window.drawWird) {
    var _dw = window.drawWird;
    window.drawWird = function () {
      var e = _dw.apply(this, arguments);
      try {
        renderDay();
      } catch (_unused47) {}
      return e;
    };
  }
} catch (_unused48) {}
try {
  renderDay();
} catch (_unused49) {}
try {
  var _rdOld = renderDay;
  renderDay = function renderDay() {
    var e = _rdOld.apply(this, arguments);
    try {
      wirdCheck();
    } catch (_unused50) {}
    return e;
  };
} catch (_unused51) {}
function copyTaf() {
  var e = document.getElementById("tayt"),
    a = document.getElementById("tay"),
    n = document.getElementById("tsur");
  if (!e || !e.textContent || !a) {
    toast("اختر آية أولاً");
    return;
  }
  if (window.taytRef !== n.value + ":" + a.value) {
    toast("انتظر تحميل الآية كاملة");
    return;
  }
  var r = document.getElementById("tsur"),
    o = a ? a.value : "",
    t = e.textContent;
  r && r.value == "1" && o == "1" || (t = stripBas(t)), copyAyah(t, (typeof nm == "function" ? nm(cur) : "") + ": " + o);
}
;
function hjParts(i) {
  try {
    var a = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
        day: "numeric",
        month: "numeric",
        year: "numeric"
      }).formatToParts(i || new Date()),
      e = {};
    if (a.forEach(function (n) {
      e[n.type] = parseInt(n.value, 10);
    }), e.day && e.month && e.year) return e;
  } catch (_unused52) {}
  return null;
}
function fsDays(i) {
  for (var a = [], e = new Date(), n = i; n <= i + 400; n++) {
    var s = new Date(e.getFullYear(), e.getMonth(), e.getDate() + n),
      t = hjParts(s);
    if (t) {
      var o = s.getDay(),
        r = [];
      if (o == 1 && r.push("صيام الاثنين"), o == 4 && r.push("صيام الخميس"), (t.day == 13 || t.day == 14 || t.day == 15) && r.push("الأيام البيض (" + t.day + ")"), t.month == 1 && t.day == 10 && r.push("عاشوراء"), t.month == 1 && t.day == 9 && r.push("تاسوعاء"), t.month == 12 && t.day == 9 && r.push("يوم عرفة"), r.length && a.push({
        d: n,
        why: r.join(" + "),
        h: t
      }), a.length >= 3) break;
    }
  }
  return a;
}
function renderFast() {
  var i = document.getElementById("fsb");
  if (i) {
    for (var a = new Date(), e = hjParts(a), n = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"], s = e ? "اليوم: " + e.day + " " + n[e.month - 1] + " " + e.year + "هـ" : "", t = fsDays(1), o = "", r = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], f = 0; f < t.length; f++) {
      var u = t[f],
        v = new Date(a.getFullYear(), a.getMonth(), a.getDate() + u.d),
        l = (u.d == 1 ? "غداً" : u.d == 2 ? "بعد غد" : "بعد " + u.d + " أيام") + " — " + v.getDate() + "/" + (v.getMonth() + 1);
      o += '<div style="font-size:16px;line-height:1.9">' + l + ' — <b style="color:#0e7490">' + u.why + "</b></div>";
    }
    i.innerHTML = '<div style="font-size:16px;line-height:1.9;margin-bottom:6px">' + s + "</div>" + o + '<div style="font-size:14px;line-height:1.8;margin-top:8px">التقويم الهجري تقديري، وقد يختلف يوم الصيام أو العيد بحسب رؤية الهلال في بلدك.</div>';
  }
}
try {
  renderFast();
} catch (_unused53) {}
;
var SRQ = ["الصبر", "الرحمة", "الصلاة", "الوالدين", "الجنة", "الشكر", "التوبة", "الرزق"];
var SR = [],
  SRT = 0;
function initSrch() {
  $("srquick").innerHTML || ($("srquick").innerHTML = SRQ.map(function (e) {
    return "<button class=\"b\" style=\"margin:3px;font-size:15px\" onclick=\"srPick('" + e + "')\">" + e + "</button>";
  }).join(""));
}
function srPick(e) {
  $("sqi").value = e, srGo();
}
function srSearch(_x3) {
  return _srSearch.apply(this, arguments);
}
function _srSearch() {
  _srSearch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(e) {
    var t, n, a, _t8, _t9;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          _context5.n = 1;
          return fetch(API + "search/" + encodeURIComponent(e) + "/all/quran-simple");
        case 1:
          t = _context5.v;
          if (!(t.status === 404)) {
            _context5.n = 8;
            break;
          }
          n = null;
          _context5.p = 2;
          _t8 = String(t.headers.get("content-type") || "").indexOf("json") > -1;
          if (!_t8) {
            _context5.n = 4;
            break;
          }
          _context5.n = 3;
          return t.json();
        case 3:
          n = _context5.v;
        case 4:
          _context5.n = 6;
          break;
        case 5:
          _context5.p = 5;
          _t9 = _context5.v;
        case 6:
          if (!(n && n.code === 404 && /not\s*found/i.test(String(n.status || "")) && typeof n.data == "string")) {
            _context5.n = 7;
            break;
          }
          return _context5.a(2, []);
        case 7:
          throw 0;
        case 8:
          if (t.ok) {
            _context5.n = 9;
            break;
          }
          throw 0;
        case 9:
          _context5.n = 10;
          return t.json();
        case 10:
          a = _context5.v.data;
          return _context5.a(2, a && a.matches ? a.matches : []);
      }
    }, _callee5, null, [[2, 5]]);
  }));
  return _srSearch.apply(this, arguments);
}
function srGo() {
  return _srGo.apply(this, arguments);
}
function _srGo() {
  _srGo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
    var e, _t0;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          e = $("sqi").value.trim().replace(/\s+/g, " ");
          if (!(e.length < 2)) {
            _context6.n = 1;
            break;
          }
          $("srmsg").textContent = "اكتب حرفين على الأقل";
          return _context6.a(2);
        case 1:
          $("srmsg").textContent = "جارٍ البحث...", $("srres").innerHTML = "";
          try {
            uniScan(e);
          } catch (_unused224) {}
          _context6.p = 2;
          _context6.n = 3;
          return srSearch(e);
        case 3:
          SR = _context6.v;
          SRT = SR.length;
          srShow(0);
          _context6.n = 5;
          break;
        case 4:
          _context6.p = 4;
          _t0 = _context6.v;
          $("srmsg").textContent = "تعذر البحث الآن. تحقق من الإنترنت وحاول مرة أخرى.", SR = [], SRT = 0;
        case 5:
          return _context6.a(2);
      }
    }, _callee6, null, [[2, 4]]);
  }));
  return _srGo.apply(this, arguments);
}
function srShow(e) {
  e === 0 && ($("srres").innerHTML = "");
  var t = SR.slice(e, e + 30);
  $("srmsg").textContent = SRT ? "عدد النتائج: " + SRT + " — تُعرض " + Math.min(e + 30, SRT) + " الآن" : "لا توجد نتائج لهذه الكلمة", $("srres").insertAdjacentHTML("beforeend", t.map(function (a) {
    var n = a.surah.number,
      i = a.numberInSurah;
    return '<div style="border:1px solid #cfe3ec;border-radius:12px;padding:10px;margin:8px 0;background:#fff"><div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;color:#0d4f5c;font-size:17px"><span>' + a.surah.name + '</span><bdi style="color:#2e86ab">' + i + '</bdi></div><div class="mus" style="font-size:22px;line-height:2;margin:8px 0;text-align:right">' + clean(a.text) + '</div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="b" onclick="srOpen(' + n + "," + i + ')">افتح في المصحف</button><button class="b" onclick="openTaf(' + n + "," + i + ')">التفسير</button></div></div>';
  }).join("")), e + 30 < SRT && $("srres").insertAdjacentHTML("beforeend", '<div style="text-align:center;margin:10px 0"><button class="b" onclick="srShow(' + (e + 30) + ')">عرض المزيد</button></div>');
}
function srOpen(_x4, _x5) {
  return _srOpen.apply(this, arguments);
}
function _srOpen() {
  _srOpen = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(e, t) {
    var n;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          show("quran");
          _context7.n = 1;
          return openS(e);
        case 1:
          n = document.querySelectorAll("#text .v")[t - 1];
          n && (n.scrollIntoView({
            block: "center"
          }), n.style.outline = "3px solid #2e86ab", setTimeout(function () {
            n.style.outline = "";
          }, 2500));
        case 2:
          return _context7.a(2);
      }
    }, _callee7);
  }));
  return _srOpen.apply(this, arguments);
}
var UNI = [],
  UNIKW = "";
function uniEsc(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function uniScan(e) {
  UNIKW = e, UNI = [];
  var t = document.getElementById("unires");
  t && (t.innerHTML = '<div class="src" style="font-size:16px">جارٍ البحث في أقسام الموقع...</div>');
  var a = e.toLowerCase();
  try {
    var n = {};
    if (_typeof(KE) < "u") {
      for (var i in KE) if (i.indexOf(e) > -1 && !n["a" + i]) {
        n["a" + i] = 1;
        var r = (KE[i] || [])[0] || "",
          o = r.split(":");
        UNI.push({
          lab: "آيات في الموضوع",
          snip: "موضوع «" + i + "» — " + (KE[i] || []).length + " آية، أولها " + (_typeof(KEN) < "u" && KEN[o[0]] || "سورة " + o[0]) + " " + o[1],
          act: "openTaf(" + o[0] + "," + o[1] + ")",
          key: "a" + i,
          ref: r,
          need: "ayah"
        });
      }
    }
    if (_typeof(HTI) < "u") {
      for (var c in HTI) if (c.indexOf(e) > -1 && !n["h" + c]) {
        n["h" + c] = 1;
        var h = (HTI[c] || [])[0] || [];
        UNI.push({
          lab: "أحاديث في الموضوع",
          snip: "موضوع «" + c + "» — " + (HTI[c] || []).length + " حديث",
          act: "keGoHt('" + c.replace(/'/g, "") + "')",
          key: "h" + c,
          book: h[0],
          num: h[1],
          need: "hadith"
        });
      }
    }
  } catch (_unused54) {}
  var f = [["hadith", "الحديث"], ["adhkar", "الأذكار"], ["lib", "المكتبة"], ["tafsir", "التفسير"], ["duaa", "الأدعية"], ["asma", "أسماء الله الحسنى"], ["ad3iya", "الأدعية المأثورة"], ["wasaya", "الوصايا"], ["rijal", "رجال الحديث"], ["seera", "السيرة"], ["tadabbur", "التدبر"], ["fatwa", "جهات الفتوى الرسمية"]],
    l = 0;
  function m() {
    for (var x = Math.min(l + 2, f.length); l < x; l++) {
      var b = document.getElementById(f[l][0]);
      if (b) for (var y = b.querySelectorAll(".card"), u = 0; u < y.length && UNI.length < 80; u++) {
        var S = y[u].innerText || y[u].textContent || "",
          s = S.replace(/[\u200f\u200e]/g, "").replace(/\s+/g, " ").trim();
        if (s && s.toLowerCase().indexOf(a) > -1) {
          var g = s.toLowerCase().indexOf(a),
            d = Math.max(0, g - 55),
            p = Math.min(s.length, g + 95);
          if (d > 0) {
            var v = s.indexOf(" ", d);
            v > -1 && v < g && (d = v + 1);
          }
          if (p < s.length) {
            var k = s.lastIndexOf(" ", p);
            k > g && (p = k);
          }
          var w = (d > 0 ? "…" : "") + s.slice(d, p).trim() + (p < s.length ? "…" : "");
          UNI.push({
            sec: f[l][0],
            lab: f[l][1],
            snip: w,
            ci: u
          });
        }
      }
    }
    if (l < f.length) setTimeout(m, 0);else {
      uniRender();
      try {
        uniEnrich(UNIKW);
      } catch (_unused55) {}
      try {
        adkLoad(function () {
          adkSearch(UNIKW) > 0 && uniRender();
        });
      } catch (_unused56) {}
    }
  }
  m();
}
var ADKC = null,
  ADKLOADING = !1;
function adkGo() {
  try {
    location.href = "adhkar.html";
  } catch (_unused57) {}
}
function adkFlat(e, t) {
  if (!e) return t;
  for (var a = 0; a < e.length; a++) {
    var n = e[a];
    Object.prototype.toString.call(n) === "[object Array]" ? adkFlat(n, t) : typeof n == "string" && n.length > 25 && t.push(n);
  }
  return t;
}
function adkLoad(e) {
  if (ADKC) {
    e();
    return;
  }
  ADKLOADING || (ADKLOADING = !0, fetch("adhkar.js").then(function (t) {
    return t.text();
  }).then(function (t) {
    try {
      var a = t.indexOf("["),
        n = t.lastIndexOf("]");
      ADKC = adkFlat(JSON.parse(t.slice(a, n + 1)), []);
    } catch (_unused58) {
      ADKC = [];
    }
    ADKLOADING = !1, e();
  }).catch(function () {
    ADKC = [], ADKLOADING = !1, e();
  }));
}
function adkSearch(e) {
  if (!ADKC) return 0;
  for (var t = e.toLowerCase(), a = 0, n = 0; n < ADKC.length && a < 6; n++) {
    var i = ADKC[n],
      r = i.toLowerCase().indexOf(t);
    if (r > -1) {
      var o = (r > 60 ? "…" + i.slice(r - 60, r + 220) : i.slice(0, 280)).replace(/\s+/g, " ").trim();
      UNI.push({
        lab: "الأذكار",
        snip: o,
        act: "adkGo()",
        key: "adk" + n
      }), a++;
    }
  }
  return a;
}
var PINSRC = {};
function pinKey(e) {
  var t = e.querySelector("h2");
  return t ? t.textContent.replace(/\s+/g, " ").trim() : "";
}
function pinAll() {
  return [].slice.call(document.querySelectorAll("#home .card")).filter(function (e) {
    return pinKey(e) !== "";
  });
}
function pinGet() {
  try {
    var e = JSON.parse(localStorage.getItem("jq_pins") || "[]");
    return e instanceof Array ? e : [];
  } catch (_unused59) {
    return [];
  }
}
function pinSave(e) {
  try {
    localStorage.setItem("jq_pins", JSON.stringify(e));
  } catch (_unused60) {}
}
function pinApply() {
  var e = pinGet(),
    t = document.getElementById("pinsrow"),
    a = document.getElementById("pinshelf"),
    n = document.getElementById("pinst");
  !t || !a || ([].slice.call(t.children).forEach(function (i) {
    var r = pinKey(i),
      o = PINSRC[r];
    o && o.appendChild && i.appendChild;
  }), t.innerHTML = "", e.forEach(function (i) {
    var r = pinAll().filter(function (h) {
      return pinKey(h) === i;
    })[0];
    if (r) {
      PINSRC[i] || (PINSRC[i] = r.parentNode);
      var o = document.createElement("button");
      o.className = "b", o.type = "button", o.textContent = "إلغاء التثبيت", o.style.marginTop = "10px", o.onclick = function () {
        pinToggle(i);
      };
      var c = r.querySelector(".unpinbtn");
      c && c.remove(), o.className = "b unpinbtn", o.style.marginTop = "10px", r.appendChild(o), t.appendChild(r);
    }
  }), n && (n.textContent = "الأقسام المثبتة (" + window.arNum(e.length) + ")"), e.length ? t.style.display = "" : t.style.display = "none");
}
function pinToggle(e) {
  var t = pinGet(),
    a = t.indexOf(e);
  a > -1 ? t.splice(a, 1) : t.push(e), pinSave(t), pinApply(), pinPanel(1);
  try {
    toast(a > -1 ? "اتشال من المثبتة" : "اتثبّت فوق");
  } catch (_unused61) {}
}
function pinPanel(e) {
  var t = document.getElementById("pinpanel");
  if (t) {
    if (!e && t.style.display === "block") {
      t.style.display = "none", pinApply();
      return;
    }
    var a = pinGet(),
      n = '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">';
    pinAll().forEach(function (i) {
      var r = pinKey(i);
      if (r) {
        var o = a.indexOf(r) > -1;
        n += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid #cfe3ec;border-radius:12px;padding:10px;background:#fff"><span style="font-size:18px;font-weight:800;color:#17303a;line-height:1.6">' + r + "</span><button class=\"b\" type=\"button\" onclick=\"pinToggle(this.getAttribute('data-k'))\" data-k=\"" + r.replace(/"/g, "") + '" style="min-height:48px;white-space:nowrap">' + (o ? "مثبّت ✓" : "ثبّت") + "</button></div>";
      }
    }), n += '</div><div style="text-align:center;margin-top:10px"><button class="b" type="button" onclick="pinPanel()">تم</button></div>', t.innerHTML = n, t.style.display = "block";
  }
}
function uniSnipOf(e, t) {
  var a = t.toLowerCase(),
    n = e.toLowerCase().indexOf(a);
  if (n < 0) return e.slice(0, 150) + (e.length > 150 ? "…" : "");
  var i = Math.max(0, n - 55),
    r = Math.min(e.length, n + 95);
  if (i > 0) {
    var o = e.indexOf(" ", i);
    o > -1 && o < n && (i = o + 1);
  }
  if (r < e.length) {
    var c = e.lastIndexOf(" ", r);
    c > n && (r = c);
  }
  return (i > 0 ? "…" : "") + e.slice(i, r).trim() + (r < e.length ? "…" : "");
}
function uniEnrich(e) {
  UNI.forEach(function (t) {
    if (!(t.txt || !t.need)) if (t.need === "ayah" && t.ref) {
      var a = String(t.ref).split(":");
      j(API + "ayah/" + a[0] + ":" + a[1] + "/quran-uthmani").then(function (n) {
        t.txt = clean(n.data.text), t.snip = uniSnipOf(t.txt, e), uniRender();
      }).catch(function () {});
    } else t.need === "hadith" && t.book && htOne(t.book, t.num).then(function (n) {
      n && (t.txt = String(n), t.snip = uniSnipOf(t.txt, e), uniRender());
    }).catch(function () {});
  });
}
function uniRender() {
  var e = document.getElementById("unires");
  if (e) {
    if (!UNI.length) {
      e.innerHTML = '<div class="src" style="font-size:16px;text-align:right">لا توجد نتائج في أقسام الموقع لهذه الكلمة.</div>';
      return;
    }
    var t = {},
      a = [];
    UNI.forEach(function (i) {
      t[i.lab] || (t[i.lab] = [], a.push(i.lab)), t[i.lab].push(i);
    });
    var n = '<div style="font-weight:800;color:#0d4f5c;font-size:19px;margin:14px 0 8px;text-align:right">في أقسام الموقع: ' + UNI.length + " نتيجة</div>";
    a.forEach(function (i) {
      n += '<div style="font-weight:800;color:#2e86ab;font-size:17px;margin:10px 0 4px;text-align:right">' + uniEsc(i) + " (" + t[i].length + ")</div>", t[i].slice(0, 4).forEach(function (r) {
        n += '<div style="border:1px solid #cfe3ec;border-radius:12px;padding:10px;margin:6px 0;background:#fff;text-align:right"><div style="font-size:17px;line-height:1.9;color:#17303a">' + uniEsc(r.snip) + '</div><div style="margin-top:8px"><button class="b" onclick="' + (r.act ? r.act : "uniGo('" + r.sec + "'," + r.ci + ")") + '">' + (r.act ? "افتح" : "افتح هنا") + "</button></div></div>";
      });
    }), e.innerHTML = n;
  }
}
setTimeout(function () {
  try {
    senLabel();
  } catch (_unused62) {}
}, 600), setTimeout(function () {
  try {
    pinApply();
  } catch (_unused63) {}
}, 700), setTimeout(function () {
  try {
    wirdCheck();
  } catch (_unused64) {}
}, 900);
function uniGo(e, t) {
  try {
    show(e), hideSplash();
  } catch (_unused65) {}
  setTimeout(function () {
    var a = document.getElementById(e);
    if (a) {
      var n = a.querySelectorAll(".card"),
        i = n[t];
      i && (i.scrollIntoView({
        block: "center"
      }), i.style.outline = "3px solid #2e86ab", setTimeout(function () {
        i.style.outline = "";
      }, 2500));
    }
  }, 250);
}
function senOn() {
  return document.documentElement.classList.contains("senior");
}
function senLabel() {
  var e = document.getElementById("senb");
  e && (e.textContent = (senOn() ? "إيقاف" : "تشغيل") + " وضع كبار السن", e.className = senOn() ? "on" : "", e.setAttribute("aria-pressed", senOn() ? "true" : "false"));
}
function senSet(e) {
  document.documentElement.classList.toggle("senior", !!e);
  try {
    localStorage.setItem("jq_senior", e ? "1" : "0");
  } catch (_unused66) {}
  senLabel();
}
function senToggle() {
  senSet(!senOn());
  try {
    toast(senOn() ? "وضع كبار السن مفعّل" : "وضع كبار السن متوقف");
  } catch (_unused67) {}
}
;
var FT = [["دار الإفتاء المصرية", "جهة الفتوى الرسمية في مصر، ولها بحث في الفتاوى المنشورة.", "https://www.dar-alifta.org/ar/fatawa"], ["الرئاسة العامة للبحوث العلمية والإفتاء (السعودية)", "الجهة الرسمية للفتوى في السعودية، وفيها فتاوى اللجنة الدائمة.", "https://alifta.gov.sa/ar/home"], ["الأزهر الشريف", "البوابة الرسمية للأزهر، وفيها الفتاوى والبيانات.", "https://azhar.eg/"], ["إسلام ويب — مركز الفتوى", "أرشيف فتاوى كبير مرتَّب بالموضوعات، تابع لموقع إسلام ويب.", "https://www.islamweb.net/ar/fatwa/"]],
  FTW = ["الصلاة", "الزكاة", "الصيام", "الحج", "الطلاق", "الميراث", "البيع", "الربا", "النية", "الدعاء", "بر الوالدين", "صلة الرحم"];
function initFt() {
  $("fbody").innerHTML || ($("fbody").innerHTML = FT.map(function (t) {
    return '<div style="border:1px solid #cfe3ec;border-radius:12px;padding:12px;margin:8px 0;background:#fff"><div style="font-weight:800;color:#0d4f5c;font-size:18px">' + t[0] + '</div><div class="src" style="font-size:15px;line-height:1.7;text-align:right;margin:4px 0 8px">' + t[1] + "</div><button class=\"b\" onclick=\"openExt('" + t[2] + "')\">\u0627\u0641\u062A\u062D \u0645\u0648\u0642\u0639 \u0627\u0644\u062C\u0647\u0629</button></div>";
  }).join("")), $("ftopic").innerHTML || ($("ftopic").innerHTML = '<div class="src" style="font-size:15px;line-height:1.7;margin-bottom:6px">كلمات جاهزة للنسخ: اضغط الكلمة لتنسخها ثم الصقها في بحث الجهة.</div>' + FTW.map(function (t) {
    return "<button class=\"b\" style=\"margin:3px;font-size:15px\" onclick=\"ftCopy(this,'" + t + "')\">" + t + "</button>";
  }).join(""));
}
function ftCopy(t, e) {
  var o = function o() {
    var n = t.textContent;
    t.textContent = "تم النسخ", setTimeout(function () {
      t.textContent = n;
    }, 1400);
  };
  try {
    navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(e).then(o).catch(function () {
      i();
    }) : i();
  } catch (_unused68) {
    i();
  }
  function i() {
    try {
      var n = document.createElement("textarea");
      n.value = e, document.body.appendChild(n), n.select(), document.execCommand("copy"), document.body.removeChild(n), o();
    } catch (_unused69) {
      alert("انسخ الكلمة يدوياً: " + e);
    }
  }
}
;
var HTI = {
    الزكاة: [["bukhari", 1396], ["muslim", 2278]],
    الصيام: [["bukhari", 1891], ["muslim", 2528]],
    الحج: [["bukhari", 1513], ["muslim", 2803]],
    الصلاة: [["bukhari", 361], ["muslim", 837]],
    الوضوء: [["bukhari", 136], ["muslim", 537]],
    "الذكر والدعاء": [["bukhari", 6311]],
    "حسن الخلق وصلة الرحم": [["bukhari", 5970], ["muslim", 6516]],
    "البيع والتجارة": [["bukhari", 2079], ["muslim", 3806]],
    الميراث: [["bukhari", 6743], ["muslim", 4143]],
    العلم: [["bukhari", 79]],
    الإيمان: [["bukhari", 16], ["muslim", 97]],
    التوبة: [["muslim", 6966], ["bukhari", 6414]],
    النكاح: [["bukhari", 5063], ["muslim", 3398]],
    "الزهد والرقائق": [["bukhari", 6416], ["muslim", 7425]]
  },
  HTB = {
    bukhari: "صحيح البخاري",
    muslim: "صحيح مسلم"
  },
  HTC = {};
function initHT() {
  $("htq").innerHTML || ($("htq").innerHTML = Object.keys(HTI).map(function (i) {
    return "<button class=\"b\" style=\"margin:3px;font-size:15px\" onclick=\"htShow('" + i + "')\">" + i + "</button>";
  }).join(""));
}
function htOne(_x6, _x7) {
  return _htOne.apply(this, arguments);
}
function _htOne() {
  _htOne = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(i, e) {
    var r, t;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          r = i + e;
          if (!HTC[r]) {
            _context8.n = 1;
            break;
          }
          return _context8.a(2, HTC[r]);
        case 1:
          _context8.n = 2;
          return hGet(i, e);
        case 2:
          t = _context8.v;
          if (!(!t || !t.text)) {
            _context8.n = 3;
            break;
          }
          throw 0;
        case 3:
          return _context8.a(2, (HTC[r] = t.text, t.text));
      }
    }, _callee8);
  }));
  return _htOne.apply(this, arguments);
}
function htShow(_x8) {
  return _htShow.apply(this, arguments);
}
function _htShow() {
  _htShow = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(i) {
    var e, r, _t1;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.p = _context9.n) {
        case 0:
          e = HTI[i] || [];
          $("htm").textContent = "جارٍ التحميل...", $("htr").innerHTML = "";
          try {
            keHt(i);
          } catch (_unused226) {}
          _context9.p = 1;
          _context9.n = 2;
          return Promise.all(e.map(function (t) {
            return htOne(t[0], t[1]).catch(function () {
              return null;
            });
          }));
        case 2:
          r = _context9.v;
          $("htr").innerHTML = e.map(function (t, n) {
            var o = r[n];
            return o ? '<div style="border:1px solid #cfe3ec;border-radius:12px;padding:12px;margin:8px 0;background:#fff"><div class="dhikr" style="font-size:20px;line-height:2;text-align:right">' + akEsc(o) + '</div><div class="cnt" style="margin-top:6px">' + HTB[t[0]] + " — حديث <bdi>" + t[1] + '</bdi></div><div style="margin-top:8px"><button class="b">نسخ</button></div></div>' : "";
          }).join(""), $("htm").textContent = e.length ? e.length + " حديث في «" + i + "»" : "لا توجد أحاديث لهذا الموضوع", Array.prototype.forEach.call(document.querySelectorAll("#htr .b"), function (t, n) {
            t.setAttribute("data-t", i), t.setAttribute("data-i", n);
          }), Array.prototype.forEach.call(document.querySelectorAll("#htr .b"), function (t) {
            t.onclick = function () {
              htCopyBtn(t);
            };
          });
          _context9.n = 4;
          break;
        case 3:
          _context9.p = 3;
          _t1 = _context9.v;
          JQFAIL($("htm"), function () {
            htShow(i);
          });
        case 4:
          return _context9.a(2);
      }
    }, _callee9, null, [[1, 3]]);
  }));
  return _htShow.apply(this, arguments);
}
function htCopyBtn(i) {
  var e = i.getAttribute("data-t"),
    r = +i.getAttribute("data-i"),
    t = HTI[e] || [],
    n = t[r];
  n && htOne(n[0], n[1]).then(function (o) {
    htDo(i, o + " — " + HTB[n[0]] + "، حديث " + n[1]);
  }).catch(function () {});
}
function htDo(i, e) {
  var r = function r() {
    var n = i.textContent;
    i.textContent = "تم النسخ", setTimeout(function () {
      i.textContent = n;
    }, 1400);
  };
  try {
    navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(e).then(r).catch(t) : t();
  } catch (_unused70) {
    t();
  }
  function t() {
    try {
      var n = document.createElement("textarea");
      n.value = e, document.body.appendChild(n), n.select(), document.execCommand("copy"), document.body.removeChild(n), r();
    } catch (_unused71) {}
  }
}
;
function rmDate(e, i, r) {
  var t = new Date();
  t.setHours(12, 0, 0, 0);
  for (var n = -40; n <= 400; n++) {
    var o = new Date(t.getFullYear(), t.getMonth(), t.getDate() + n),
      a = hjParts(o);
    if (a && a.year === e && a.month === i && a.day === r) return o;
  }
  return null;
}
function rmFmt(e) {
  return e ? e.toLocaleDateString("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }) : "";
}
function rmDiffDays(e, i) {
  return Math.round((new Date(i.getFullYear(), i.getMonth(), i.getDate()) - new Date(e.getFullYear(), e.getMonth(), e.getDate())) / 864e5);
}
function initRM() {
  rmRender(), rmPlan();
}
function rmRender() {
  var e = $("rmc");
  if (e) {
    var i = new Date();
    i.setHours(12, 0, 0, 0);
    var r = hjParts(i);
    if (!r) {
      e.innerHTML = '<div class="src" style="font-size:16px">تعذر حساب التقويم الهجري على هذا الجهاز.</div>';
      return;
    }
    var t = r.year;
    r.month > 9 && (t = r.year + 1);
    var n = rmDate(t, 9, 1),
      o = rmDate(t, 10, 1),
      a = "";
    if (r.month === 9) {
      var h = o ? rmDiffDays(i, o) : 30 - r.day + 1;
      a += '<div style="font-size:22px;font-weight:800;color:#0d4f5c;line-height:1.8">نحن في رمضان — اليوم <bdi>' + r.day + "</bdi></div>", a += '<div style="font-size:18px;line-height:1.9">باقي <bdi><b>' + Math.max(0, h) + "</bdi></b> يوماً على العيد (تقديرياً).</div>";
    } else if (n) {
      var d = rmDiffDays(i, n);
      a += '<div style="font-size:22px;font-weight:800;color:#0d4f5c;line-height:1.8">باقي <bdi><b>' + d + "</bdi></b> يوماً على رمضان</div>", a += '<div style="font-size:17px;line-height:1.9">أول يوم متوقع: <bdi>' + rmFmt(n) + "</bdi></div>", a += '<div style="font-size:17px;line-height:1.9">سنة <bdi>' + t + "</bdi>هـ</div>", d <= 30 && (a += '<div style="margin-top:6px;font-size:17px;line-height:1.9;color:#7a5a0c">قرّب رمضان، جهّز نيتك ووردك من الآن.</div>');
    } else a += '<div class="src" style="font-size:16px">تعذر حساب تاريخ رمضان على هذا الجهاز.</div>';
    e.innerHTML = a;
    var l = $("rml");
    if (l && n) {
      var v = [];
      [21, 23, 25, 27, 29].forEach(function (c) {
        var s = rmDate(t, 9, c);
        s && v.push('<div style="font-size:17px;line-height:2">ليلة <bdi>' + c + "</bdi> — <bdi>" + rmFmt(s) + "</bdi></div>");
      }), l.innerHTML = v.join("") || '<div class="src">تعذر الحساب.</div>';
    }
  }
}
function rmPlan() {
  var e = parseInt($("rmd").value, 10) || 30;
  e < 1 && (e = 1), e > 400 && (e = 400);
  var i = Math.ceil(604 / e),
    r = 604 / e / 20.13,
    t = '<div style="font-size:20px;line-height:1.9">عليك <bdi><b>' + i + "</bdi></b> صفحة كل يوم.</div>";
  t += '<div style="font-size:17px;line-height:1.9;margin-top:4px">أي نحو <bdi>' + Math.round(r * 10) / 10 + "</bdi> جزء يومياً، أو <bdi>" + Math.ceil(i / 4) + "</bdi> صفحات بعد كل صلاة.</div>", t += '<div style="font-size:17px;line-height:1.9;margin-top:4px;color:#7a5a0c">لو أردت نصف ختمة: <bdi>' + Math.ceil(i / 2) + "</bdi> صفحة يومياً.</div>", t += '<div style="margin-top:8px"><button class="b" onclick="rmCopy(this)">انسخ الخطة</button></div>', $("rmp").innerHTML = t;
}
function rmCopy(e) {
  var i = $("rmp").innerText.replace("انسخ الخطة", "").trim(),
    r = function r() {
      var n = e.textContent;
      e.textContent = "تم النسخ", setTimeout(function () {
        e.textContent = n;
      }, 1400);
    };
  try {
    navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(i).then(r).catch(t) : t();
  } catch (_unused72) {
    t();
  }
  function t() {
    try {
      var n = document.createElement("textarea");
      n.value = i, document.body.appendChild(n), n.select(), document.execCommand("copy"), document.body.removeChild(n), r();
    } catch (_unused73) {}
  }
}
;
var HJM = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
function hjMonthName(e) {
  return HJM[e - 1] || "";
}
function hjFindDate(e, n, r) {
  var t = new Date();
  t.setHours(12, 0, 0, 0);
  for (var a = -420; a <= 420; a++) {
    var h = new Date(t.getFullYear(), t.getMonth(), t.getDate() + a),
      i = hjParts(h);
    if (i && i.year === e && i.month === n && i.day === r) return h;
  }
  return null;
}
function hjGregFmt(e) {
  return e.toLocaleDateString("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function hjSeason() {
  var e = document.getElementById("hjseason");
  if (e) {
    var n = hjParts(new Date());
    if (!n || !n.month) {
      e.innerHTML = "";
      return;
    }
    var r = ["محرّم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوّال", "ذو القعدة", "ذو الحجة"],
      t = n.month,
      a = [];
    t == 9 ? a = [["خطة الختمة في رمضان", "show('ramadan')"], ["أحاديث الصيام", "keGoHt('الصيام')"], ["مواقيت الصلاة والقبلة", "show('prayer')"]] : t == 12 ? a = [["أحاديث الحج", "keGoHt('الحج')"], ["آية الحج في التفسير", "openTaf(3,97)"], ["الأذكار", "show('adhkar')"]] : t == 10 ? a = [["أحاديث الصيام", "keGoHt('الصيام')"], ["التوبة والاستغفار", "keGoHt('التوبة')"]] : t == 7 || t == 8 ? a = [["الاستعداد لرمضان: خطة الختمة", "show('ramadan')"], ["أحاديث الصيام", "keGoHt('الصيام')"]] : t == 1 ? a = [["أحاديث الصيام", "keGoHt('الصيام')"], ["الزهد والرقائق", "keGoHt('الزهد والرقائق')"]] : a = [["أذكار الصباح والمساء", "show('adhkar')"], ["أحاديث الذكر والدعاء", "keGoHt('الذكر والدعاء')"]];
    try {
      new Date().getDay() == 5 && a.unshift(["تفسير سورة الكهف", "openTaf(18,1)"]);
    } catch (_unused74) {}
    var h = function h(o) {
        return typeof keAr == "function" ? keAr(o) : o;
      },
      i = (r[t - 1] || "") + " " + h(n.year) + "هـ";
    e.innerHTML = '<div class="src" style="text-align:right;font-size:16px;margin:12px 0 6px">موسمك الآن — ' + i + '</div><div style="display:flex;flex-wrap:wrap;gap:6px">' + a.map(function (o) {
      return '<button class="b" onclick="' + o[1] + '">' + o[0] + "</button>";
    }).join("") + "</div>";
  }
}
function initHJ() {
  var e = new Date();
  $("hgd") && ($("hgd").value = e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0"));
  var n = hjParts(e);
  $("hjm") && !$("hjm").options.length && ($("hjm").innerHTML = HJM.map(function (r, t) {
    return '<option value="' + (t + 1) + '">' + r + "</option>";
  }).join("")), n && ($("hjy") && ($("hjy").value = n.year), $("hjm") && ($("hjm").value = n.month), $("hjd") && ($("hjd").value = n.day)), hjFromGreg(), hjFromHijri();
  try {
    hjSeason();
  } catch (_unused75) {}
}
function hjFromGreg() {
  var e = $("hgd").value;
  if (!e) {
    $("hgr").textContent = "اختر تاريخاً";
    return;
  }
  var n = e.split("-"),
    r = new Date(+n[0], +n[1] - 1, +n[2]);
  r.setHours(12, 0, 0, 0);
  var t = hjParts(r);
  if (!t) {
    $("hgr").textContent = "تعذر التحويل على هذا الجهاز";
    return;
  }
  $("hgr").innerHTML = "<bdi>" + hjGregFmt(r) + "</bdi> يوافق <bdi><b>" + t.day + " " + hjMonthName(t.month) + " " + t.year + "هـ</b></bdi>";
}
function hjFromHijri() {
  var e = parseInt($("hjy").value, 10),
    n = parseInt($("hjm").value, 10),
    r = parseInt($("hjd").value, 10);
  if (!e || !n || !r) {
    $("hhr").textContent = "اكتب السنة والشهر واليوم";
    return;
  }
  var t = hjFindDate(e, n, r);
  if (!t) {
    $("hhr").textContent = "تاريخ هجري غير صالح (الشهر قد يكون 29 يوماً)";
    return;
  }
  $("hhr").innerHTML = "<bdi>" + r + " " + hjMonthName(n) + " " + e + "هـ</bdi> يوافق <bdi><b>" + hjGregFmt(t) + "</b></bdi>";
}
;
var KMS = [],
  KMN = 0,
  KMT = "";
function kmInit() {
  return _kmInit.apply(this, arguments);
}
function _kmInit() {
  _kmInit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
    var _t10, _t11;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          _context0.p = 0;
          _t10 = S.length;
          if (_t10) {
            _context0.n = 2;
            break;
          }
          _context0.n = 1;
          return j(API + "surah");
        case 1:
          S = _context0.v.data;
        case 2:
          KMS = S.filter(function (t) {
            return t.number >= 78;
          });
          $("kmS").options.length || ($("kmS").innerHTML = KMS.map(function (t) {
            return '<option value="' + t.number + '">' + t.name + "</option>";
          }).join(""));
          kmLoad(+$("kmS").value || 78);
          _context0.n = 4;
          break;
        case 3:
          _context0.p = 3;
          _t11 = _context0.v;
          $("kmB") && ($("kmB").textContent = "تعذر التحميل، تحقق من الإنترنت");
        case 4:
          return _context0.a(2);
      }
    }, _callee0, null, [[0, 3]]);
  }));
  return _kmInit.apply(this, arguments);
}
function kmLoad(_x9) {
  return _kmLoad.apply(this, arguments);
}
function _kmLoad() {
  _kmLoad = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(t) {
    var n, i, _t12;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          KMN = t, $("kmB").textContent = "...";
          _context1.p = 1;
          _context1.n = 2;
          return j(API + "surah/" + t + "/quran-uthmani");
        case 2:
          n = _context1.v.data;
          i = n.ayahs.map(function (e, o) {
            var a = clean(e.text);
            return o === 0 && t != 1 && t != 9 && (a = a.split(" ").slice(4).join(" ")), '<div class="kma" style="margin:6px 0;padding:8px 10px;border-radius:10px;background:#f4fafc;text-align:right"><div class="kmt">' + a + ' <span class="num">﴿' + e.numberInSurah + '﴾</span></div><div style="margin-top:2px"><button class="b" style="font-size:14px;padding:4px 12px" onclick="kmTog(this)">إخفاء</button></div></div>';
          }).join("");
          $("kmB").innerHTML = i, KMT = n.name;
          _context1.n = 4;
          break;
        case 3:
          _context1.p = 3;
          _t12 = _context1.v;
          $("kmB").textContent = "تعذر التحميل";
        case 4:
          return _context1.a(2);
      }
    }, _callee1, null, [[1, 3]]);
  }));
  return _kmLoad.apply(this, arguments);
}
function kmTog(t) {
  var n = t.parentNode,
    i = n.querySelector(".kmt");
  i.style.visibility === "hidden" ? (i.style.visibility = "visible", t.textContent = "إخفاء") : (i.style.visibility = "hidden", t.textContent = "إظهار");
}
function kmHideAll(t) {
  Array.prototype.forEach.call(document.querySelectorAll("#kmB .kma"), function (n) {
    var i = n.querySelector(".kmt"),
      e = n.querySelector(".b");
    i.style.visibility = t ? "hidden" : "visible", e.textContent = t ? "إظهار" : "إخفاء";
  });
}
function kmPlay() {
  var t = $("ka");
  t && (t.src = "https://cdn.mp3quran.net/audio/muhammad-minshawi/r3/" + pad(KMN) + ".mp3", t.play().catch(function () {}));
}
;
var TTST = !1;
function ttsT(o) {
  var e = o || document.querySelector("section.on .ttsb");
  if (e) {
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) {
      e.style.background = "#c62828", setTimeout(function () {
        e.style.background = "";
      }, 2500);
      return;
    }
    if (TTST || speechSynthesis.speaking) {
      speechSynthesis.cancel(), TTST = !1, e.style.background = "";
      return;
    }
    var c = document.querySelector("section.on");
    if (c) {
      var r = (c.innerText || "").replace(/\s+/g, " ").trim();
      if (!r) {
        e.style.background = "#c62828", setTimeout(function () {
          e.style.background = "";
        }, 1500);
        return;
      }
      var i = (r.match(/[^.؟!]{1,160}[.؟!]?/g) || [r]).map(function (n) {
          return n.trim();
        }).filter(Boolean).slice(0, 400),
        s = (speechSynthesis.getVoices() || []).filter(function (n) {
          return /^ar/i.test(n.lang || "");
        })[0];
      !s && typeof toast == "function" && toast("لا يوجد صوت عربي مثبت في جهازك، ستكون القراءة بجودة أقل. يمكن تثبيت صوت عربي من إعدادات النظام."), TTST = !0, e.style.background = "#0c7f8a", i.forEach(function (n, a) {
        var t = new SpeechSynthesisUtterance(n);
        t.lang = "ar-SA", s && (t.voice = s), t.rate = .95, t.pitch = 1, a === i.length - 1 && (t.onend = function () {
          TTST = !1, e.style.background = "";
        }), t.onerror = function () {
          TTST = !1, e.style.background = "";
        }, speechSynthesis.speak(t);
      });
    }
  }
}
;
var VIM = {};
function vimgClose() {
  var a = document.getElementById("vimgm");
  a && (a.style.display = "none");
}
function vimgFonts() {
  return '"Traditional Arabic","Amiri","Scheherazade New",serif';
}
function vimgWrap(a, i, r) {
  for (var l = i.split(" "), n = [], t = "", e = 0; e < l.length; e++) {
    var o = t ? t + " " + l[e] : l[e];
    a.measureText(o).width > r && t ? (n.push(t), t = l[e]) : t = o;
  }
  return t && n.push(t), n;
}
function vimgDraw(a, i, r) {
  var l = document.getElementById("vimgc");
  if (l) {
    var n = 1080,
      t = 1080;
    l.width = n, l.height = t;
    var e = l.getContext("2d"),
      o = e.createLinearGradient(0, 0, n, t);
    o.addColorStop(0, "#0f4c46"), o.addColorStop(.55, "#116b5d"), o.addColorStop(1, "#0d3550"), e.fillStyle = o, e.fillRect(0, 0, n, t), e.strokeStyle = "#d9c07a", e.lineWidth = 6, e.strokeRect(40, 40, n - 80, t - 80), e.strokeStyle = "#d9c07a66", e.lineWidth = 2, e.strokeRect(60, 60, n - 120, t - 120), e.direction = "rtl", e.textAlign = "center", e.textBaseline = "middle";
    for (var u = 54, f = [], c = 0, g = 0; g < 40 && (e.font = "700 " + u + "px " + vimgFonts(), f = vimgWrap(e, a, n - 220), c = u * 1.85, !(f.length * c <= t - 420)); g++) u -= 3;
    var s = f.length * c,
      d = t / 2 - s / 2 + 10;
    e.fillStyle = "#ffffff";
    for (var m = 0; m < f.length; m++) e.fillText(f[m], n / 2, d + m * c + c / 2);
    e.font = "700 40px " + vimgFonts(), e.fillStyle = "#f0d98a", e.fillText(i, n / 2, t - 186), e.font = "700 34px " + vimgFonts(), e.fillText(r, n / 2, t - 140), e.font = "700 34px " + vimgFonts(), e.fillStyle = "#eaf6f3", e.fillText("جَنَّةُ القُرءَانِ", n / 2, t - 124), e.font = "26px " + vimgFonts(), e.fillStyle = "#cfe7e1", e.fillText("samisaleh875-ai.github.io", n / 2, t - 80), e.font = "22px " + vimgFonts(), e.fillStyle = "#a9c6c0", e.fillText("نص القرآن: مشروع تنزيل tanzil.net — CC BY 3.0", n / 2, t - 42);
  }
}
function vimg() {
  return _vimg.apply(this, arguments);
}
function _vimg() {
  _vimg = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
    var a, i, r, l, n, t, _t13;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.p = _context10.n) {
        case 0:
          if (!(!cur || !sel)) {
            _context10.n = 1;
            break;
          }
          typeof toast == "function" && toast("اختر آية من المصحف أولاً");
          return _context10.a(2);
        case 1:
          a = document.getElementById("vimgm"), i = document.getElementById("vimgmsg");
          a.style.display = "block", i.textContent = "جارٍ التحضير...";
          _context10.p = 2;
          _context10.n = 3;
          return j(API + "ayah/" + cur + ":" + sel + "/quran-uthmani");
        case 3:
          r = _context10.v.data;
          l = clean(r.text);
          sel === 1 && cur !== 1 && cur !== 9 && typeof stripBas == "function" && (l = stripBas(l)), VIM = {
            s: cur,
            a: sel,
            t: l
          };
          n = r.surah && r.surah.name ? r.surah.name.replace("سُورَةُ ", "") : "سورة " + cur, t = String(sel).replace(/[0-9]/g, function (e) {
            return "٠١٢٣٤٥٦٧٨٩"[+e];
          });
          vimgDraw(l, n, "الآية " + t), i.textContent = "";
          _context10.n = 5;
          break;
        case 4:
          _context10.p = 4;
          _t13 = _context10.v;
          i.textContent = "تعذر تحضير الصورة، تحقق من الاتصال.";
        case 5:
          return _context10.a(2);
      }
    }, _callee10, null, [[2, 4]]);
  }));
  return _vimg.apply(this, arguments);
}
function vimgBlob(a) {
  var i = document.getElementById("vimgc");
  i && (i.toBlob ? i.toBlob(a, "image/png") : a(null));
}
function vimgSave() {
  vimgBlob(function (a) {
    if (!a) {
      document.getElementById("vimgmsg").textContent = "تعذر إنشاء الصورة";
      return;
    }
    var i = URL.createObjectURL(a),
      r = document.createElement("a");
    r.href = i, r.download = "ayah-" + (VIM.s || "") + "-" + (VIM.a || "") + ".png", document.body.appendChild(r), r.click(), r.remove(), setTimeout(function () {
      URL.revokeObjectURL(i);
    }, 4e3), document.getElementById("vimgmsg").textContent = "تم تحميل الصورة في مجلد التنزيلات.";
  });
}
function vimgShare() {
  vimgBlob(function (a) {
    if (a) {
      var i = new File([a], "ayah.png", {
        type: "image/png"
      });
      navigator.canShare && navigator.canShare({
        files: [i]
      }) ? navigator.share({
        files: [i],
        text: "آية من جَنَّةُ القُرءَانِ"
      }).catch(function () {}) : document.getElementById("vimgmsg").textContent = "المشاركة غير مدعومة في هذا المتصفح، استخدم زر التحميل.";
    }
  });
}
;
var FC = {
  ac: null,
  src: null,
  flt: null,
  gain: null,
  lfo: null,
  kind: "",
  vol: .35,
  tid: null,
  left: 0
};
function fcCtx() {
  if (!FC.ac) {
    var e = window.AudioContext || window.webkitAudioContext;
    if (!e) return null;
    FC.ac = new e();
  }
  return FC.ac.state === "suspended" && FC.ac.resume(), FC.ac;
}
function fcBuild() {
  var e = fcCtx();
  if (!e) return null;
  if (!FC.src) {
    for (var f = Math.floor(e.sampleRate * 3), l = e.createBuffer(1, f, e.sampleRate), n = l.getChannelData(0), t = 0, a = 0; a < f; a++) {
      var o = Math.random() * 2 - 1;
      t = (t + .02 * o) / 1.02, n[a] = t * 3.2;
    }
    var r = e.createBufferSource();
    r.buffer = l, r.loop = !0;
    var c = e.createBiquadFilter(),
      i = e.createGain();
    i.gain.value = 0, r.connect(c), c.connect(i), i.connect(e.destination), FC.src = r, FC.flt = c, FC.gain = i;
  }
  return FC;
}
function ambOn(e, f) {
  var l = fcBuild();
  if (!l) {
    typeof toast == "function" && toast("جهازك لا يدعم توليد الأصوات");
    return;
  }
  var n = FC.ac,
    t = FC.flt,
    a = FC.gain;
  if (FC.lfo) {
    try {
      FC.lfo.stop();
    } catch (_unused76) {}
    FC.lfo = null;
  }
  if (a.gain.cancelScheduledValues(n.currentTime), e === "rain") t.type = "lowpass", t.frequency.value = 1600, t.Q.value = .6, a.gain.setTargetAtTime(FC.vol, n.currentTime, .6);else if (e === "waves") {
    t.type = "lowpass", t.frequency.value = 520, t.Q.value = .8, a.gain.setTargetAtTime(FC.vol * .55, n.currentTime, .8);
    var o = n.createOscillator(),
      r = n.createGain();
    o.frequency.value = .09, r.gain.value = FC.vol * .45, o.connect(r), r.connect(a.gain), o.start(), FC.lfo = o;
  } else if (e === "wind") {
    t.type = "bandpass", t.frequency.value = 420, t.Q.value = .7, a.gain.setTargetAtTime(FC.vol * .7, n.currentTime, .8);
    var c = n.createOscillator(),
      i = n.createGain();
    c.frequency.value = .14, i.gain.value = FC.vol * .3, c.connect(i), i.connect(a.gain), c.start(), FC.lfo = c;
  }
  try {
    FC.src.start();
  } catch (_unused77) {}
  FC.kind = e, document.querySelectorAll(".fca").forEach(function (u) {
    u.style.background = u === f ? "#0c7f8a" : "";
  });
}
function ambOff() {
  if (FC.gain && FC.ac && FC.gain.gain.setTargetAtTime(0, FC.ac.currentTime, .4), FC.lfo) {
    try {
      FC.lfo.stop();
    } catch (_unused78) {}
    FC.lfo = null;
  }
  FC.kind = "", document.querySelectorAll(".fca").forEach(function (e) {
    e.style.background = "";
  });
}
function ambVol(e) {
  FC.vol = (+e || 0) / 100 * .6, FC.gain && FC.ac && FC.kind && FC.kind !== "waves" && FC.gain.gain.setTargetAtTime(FC.vol, FC.ac.currentTime, .2);
}
function fcShow() {
  var e = document.getElementById("fct");
  if (e) {
    if (!FC.left) {
      e.textContent = "لا مؤقت";
      return;
    }
    var f = Math.floor(FC.left / 60),
      l = FC.left % 60;
    e.textContent = "باقي " + f + ":" + (l < 10 ? "0" : "") + l;
  }
}
function fcTimer(e) {
  if (FC.tid && (clearInterval(FC.tid), FC.tid = null), !e) {
    FC.left = 0, fcShow();
    return;
  }
  FC.left = e * 60, fcShow(), FC.tid = setInterval(function () {
    if (FC.left--, FC.left <= 0) {
      clearInterval(FC.tid), FC.tid = null, FC.left = 0, fcShow(), ambOff(), typeof toast == "function" && toast("انتهى وقت التركيز. تقبّل الله.");
      return;
    }
    fcShow();
  }, 1e3);
}
;
var KE = {
    الزكاة: ["9:60", "2:110", "2:267", "9:103", "51:19"],
    الصيام: ["2:183", "2:184", "2:185", "2:187", "33:35"],
    الحج: ["2:196", "3:97", "22:27", "5:97"],
    الصلاة: ["2:238", "4:103", "17:78", "20:14", "29:45"],
    الوضوء: ["5:6"],
    "الذكر والدعاء": ["13:28", "2:152", "40:60", "7:55", "33:41"],
    "حسن الخلق وصلة الرحم": ["49:13", "17:23", "31:14", "4:36", "13:21"],
    "البيع والتجارة": ["2:275", "2:282", "62:10", "4:29", "83:1"],
    الميراث: ["4:11", "4:12", "4:176"],
    العلم: ["20:114", "39:9", "96:1", "58:11"],
    الإيمان: ["2:285", "49:15", "4:136", "8:2"],
    التوبة: ["39:53", "66:8", "25:70", "3:135"],
    النكاح: ["30:21", "4:3", "24:32", "2:228"],
    "الزهد والرقائق": ["57:20", "18:45", "102:1", "3:14"]
  },
  VAL = {
    الصبر: ["2:153", "3:200", "39:10"],
    التوكل: ["65:3", "3:159", "11:123"],
    "الوفاء بالعهد": ["17:34", "23:8", "5:1"],
    العدل: ["16:90", "4:58", "5:8"],
    "كظم الغيظ": ["3:134", "42:37", "24:22"],
    "بر الوالدين": ["17:23", "31:14", "46:15"],
    الأمانة: ["4:58", "2:283", "23:8"],
    الشكر: ["14:7", "2:152", "16:114"],
    العفو: ["24:22", "42:40", "3:134"],
    الرحمة: ["7:156", "21:107", "90:17"],
    الصدق: ["9:119", "33:70"],
    "الإحسان إلى الجار": ["4:36"]
  },
  KEN = {
    2: "البقرة",
    3: "آل عمران",
    4: "النساء",
    5: "المائدة",
    7: "الأعراف",
    8: "الأنفال",
    9: "التوبة",
    11: "هود",
    13: "الرعد",
    14: "إبراهيم",
    16: "النحل",
    17: "الإسراء",
    18: "الكهف",
    20: "طه",
    21: "الأنبياء",
    22: "الحج",
    23: "المؤمنون",
    24: "النور",
    25: "الفرقان",
    29: "العنكبوت",
    30: "الروم",
    31: "لقمان",
    33: "الأحزاب",
    39: "الزمر",
    40: "غافر",
    42: "الشورى",
    46: "الأحقاف",
    49: "الحجرات",
    51: "الذاريات",
    57: "الحديد",
    58: "المجادلة",
    62: "الجمعة",
    65: "الطلاق",
    66: "التحريم",
    83: "المطففين",
    90: "البلد",
    96: "العلق",
    102: "التكاثر"
  };
function keAr(n) {
  return String(n).replace(/[0-9]/g, function (t) {
    return "٠١٢٣٤٥٦٧٨٩"[+t];
  });
}
function keTopicsFor(n, t) {
  var i = n + ":" + t,
    r = [],
    e;
  for (e in KE) KE[e].indexOf(i) > -1 && r.push(e);
  return r;
}
function keBtnAy(n) {
  var t = n.split(":"),
    i = +t[0],
    r = +t[1],
    e = KEN[i] || "سورة " + i;
  return '<button onclick="openTaf(' + i + "," + r + ')">آية ' + e + " " + keAr(r) + "</button>";
}
function keBtnHt(n) {
  return "<button onclick=\"keGoHt('" + n + "')\">\u062D\u062F\u064A\u062B: " + n + "</button>";
}
function keGoHt(n) {
  try {
    show("htopic"), htShow(n);
  } catch (_unused79) {}
}
function keTaf(n, t) {
  var i = document.getElementById("ketf");
  if (i) {
    var r = keTopicsFor(n, t),
      e = "";
    if (r.length) {
      e = '<div class="src" style="text-align:right;font-size:16px;margin:2px 0 6px">أحاديث في الموضوع نفسه</div><div style="display:flex;flex-wrap:wrap;gap:6px">' + r.map(keBtnHt).join("") + "</div>";
      var a = [],
        x = n + ":" + t;
      r.forEach(function (p) {
        (KE[p] || []).forEach(function (o) {
          o != x && a.indexOf(o) < 0 && a.push(o);
        });
      }), a = a.slice(0, 4), a.length && (e += '<div class="src" style="text-align:right;font-size:16px;margin:10px 0 6px">آيات أخرى في الموضوع نفسه</div><div style="display:flex;flex-wrap:wrap;gap:6px">' + a.map(keBtnAy).join("") + "</div>");
    }
    var f = [],
      l = n + ":" + t;
    for (var c in VAL) VAL[c].indexOf(l) > -1 && VAL[c].forEach(function (p) {
      p != l && f.indexOf(p) < 0 && f.push(p);
    });
    f = f.slice(0, 4), f.length && (e += '<div class="src" style="text-align:right;font-size:16px;margin:10px 0 6px">آيات أخرى في القيمة نفسها</div><div style="display:flex;flex-wrap:wrap;gap:6px">' + f.map(keBtnAy).join("") + "</div>"), i.innerHTML = e;
  }
}
function keHt(n) {
  var t = document.getElementById("keht");
  if (t) {
    var i = KE[n] || [];
    if (!i.length) {
      t.innerHTML = "";
      return;
    }
    t.innerHTML = '<div class="src" style="text-align:right;font-size:16px;margin:2px 0 6px">آيات في هذا الموضوع (تُفتح في التفسير)</div><div style="display:flex;flex-wrap:wrap;gap:6px">' + i.map(keBtnAy).join("") + "</div>";
  }
}
;
var QAS = [["آدم", "أول إنسان خلقه الله وأسكنه الجنة، ثم أكل من الشجرة بعد وسوسة الشيطان فتاب الله عليه وهداه، وبدأت منه حياة البشر على الأرض.", [[2, 30, 38], [7, 11, 27], [20, 115, 123]]], ["إدريس", "من أوائل الأنبياء، وصفه الله بالصدق والنبوة، ورفعه مكانًا عليًّا.", [[19, 56, 57], [21, 85, 86]]], ["نوح", "دعا قومه إلى عبادة الله وحده سنين طويلة فكذّبوه، فنجّاه الله ومن آمن معه في السفينة، وأغرق المكذبين.", [[11, 25, 48], [23, 23, 30], [71, 1, 28], [29, 14, 15]]], ["هود", "أُرسل إلى قوم عاد الذين أعطاهم الله قوة وبنيانًا فاستكبروا، فحذّرهم من عاقبة الكبر، فكذّبوه فأهلكهم الله بريح شديدة.", [[11, 50, 60], [7, 65, 72], [41, 15, 16], [69, 6, 8]]], ["صالح", "أُرسل إلى ثمود وجاءهم بآية الناقة، فعقروها وتمادوا في الطغيان، فأخذتهم الصيحة ونجّى الله صالحًا ومن آمن.", [[11, 61, 68], [7, 73, 79], [26, 141, 159]]], ["إبراهيم", "خليل الله، حاجّ قومه في عبادة الأصنام وكسرها، وأُلقي في النار فجعلها الله بردًا وسلامًا، وهاجر في سبيل الله، وبنى الكعبة مع ابنه إسماعيل.", [[6, 74, 83], [21, 51, 70], [2, 124, 132], [37, 99, 111], [14, 35, 41]]], ["لوط", "أُرسل إلى قومه الذين ارتكبوا الفاحشة، فحذّرهم فتمادوا فيها، فقلب الله قريتهم وأنجاه وأهله إلا امرأته.", [[7, 80, 84], [11, 69, 83], [21, 71, 75], [26, 160, 175]]], ["إسماعيل", "ابن إبراهيم، وصفه الله بصدق الوعد، وشارك أباه في بناء الكعبة، ومن ذريته جاء النبي محمد صلى الله عليه وسلم.", [[19, 54, 55], [2, 125, 129]]], ["إسحاق", "ابن إبراهيم، بشّرت به الملائكة، وجعله الله نبيًّا، ومن ذريته يعقوب وأنبياء بني إسرائيل.", [[11, 69, 73], [37, 112, 113], [6, 84, 84]]], ["يعقوب", "ابن إسحاق وأبو الأسباط، صبر على فقد يوسف سنين طويلة، ولم ييأس من رحمة الله.", [[2, 132, 133], [12, 86, 87], [12, 99, 101]]], ["يوسف", "ألقاه إخوته في الجُبّ، ثم صار عزيز مصر بعد سنوات من الابتلاء، وجمع الله شمله بأبيه وأهله وعفا عن إخوته.", [[12, 4, 101]]], ["أيوب", "ضرب المثل في الصبر على البلاء في المال والولد والجسد، فلما دعا ربه كشف عنه الضر وردّ عليه أهله ومثلهم معهم.", [[21, 83, 84], [38, 41, 44]]], ["شعيب", "أُرسل إلى أهل مدين، ودعاهم إلى العدل في الميزان وعدم بخس الناس أشياءهم، فكذّبوه فأخذهم عذاب يوم الظلة.", [[7, 85, 93], [11, 84, 95], [26, 176, 191]]], ["موسى", "كلّمه الله، وأُرسل إلى فرعون بآياته، وأنجى الله بني إسرائيل معه بعد أن شق له البحر، وأنزل عليه التوراة.", [[20, 9, 98], [28, 3, 46], [7, 103, 136], [26, 10, 68]]], ["هارون", "أخو موسى، جعله الله وزيره وشدّ به أزره، وكان لسانه في دعوة فرعون.", [[20, 29, 36], [20, 88, 94], [7, 142, 151]]], ["داود", "آتاه الله الملك والحكمة، وقتل جالوت، وسخّر الله له الجبال والطير يسبّحن معه، وأنزل عليه الزبور.", [[2, 246, 251], [34, 10, 11], [38, 17, 26]]], ["سليمان", "ابن داود، ورث النبوة والملك، وسخّر الله له الريح والجن، وعلّمه منطق الطير، ولم يغره الملك عن ذكر ربه.", [[27, 15, 44], [21, 78, 82], [34, 12, 14]]], ["إلياس", "أُرسل إلى قومه الذين عبدوا صنمًا، فدعاهم إلى الله وحده، وكذّبه أكثرهم.", [[37, 123, 132]]], ["اليسع", "من أنبياء بني إسرائيل، أثنى الله عليه وذكره مع الصالحين.", [[6, 86, 86], [38, 48, 48]]], ["يونس", "أُرسل إلى قومه فخرج من بينهم، فالتقمه الحوت، فدعا الله في الظلمات فنجّاه، وآمن قومه فمتعهم الله إلى حين.", [[21, 87, 88], [37, 139, 148], [68, 48, 50]]], ["ذو الكفل", "من الأنبياء الذين أثنى الله عليهم وذكرهم مع الصابرين الصالحين.", [[21, 85, 86], [38, 48, 48]]], ["زكريا", "دعا ربه في الكبر أن يرزقه ذرية طيبة، فبشّره الله بيحيى رحمة منه.", [[19, 2, 11], [3, 37, 41], [21, 89, 90]]], ["يحيى", "آتاه الله الحكم صبيًّا، وكان سيدًا ونبيًّا من الصالحين، وبرًّا بوالديه.", [[19, 12, 15], [3, 39, 39]]], ["عيسى", "ابن مريم، خلقه الله بكلمة منه من غير أب، وتكلّم في المهد، وأيّده بالمعجزات، وأنزل عليه الإنجيل، ورفعه الله إليه.", [[3, 45, 59], [19, 16, 36], [4, 157, 158], [5, 110, 120]]], ["محمد صلى الله عليه وسلم", "خاتم الأنبياء، أرسله الله رحمة للعالمين، وبيّن به الدين وأتم به النعمة على الناس.", [[33, 40, 40], [21, 107, 107], [9, 128, 129], [68, 4, 4], [48, 29, 29]]]],
  QSC = {};
function qasAr(n) {
  return String(n).replace(/[0-9]/g, function (t) {
    return "٠١٢٣٤٥٦٧٨٩"[t];
  });
}
function renderQasas() {
  var n = document.getElementById("qs_l");
  n && (n.innerHTML = QAS.map(function (t, e) {
    return '<button class="b" style="margin:5px 4px;font-size:19px;padding:10px 14px" onclick="qasOpen(' + e + ')">' + t[0] + "</button>";
  }).join(""));
}
function qasSur(_x0) {
  return _qasSur.apply(this, arguments);
}
function _qasSur() {
  _qasSur = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(n) {
    var t;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.n) {
        case 0:
          if (!QSC[n]) {
            _context11.n = 1;
            break;
          }
          return _context11.a(2, QSC[n]);
        case 1:
          _context11.n = 2;
          return j(API + "surah/" + n + "/quran-uthmani");
        case 2:
          t = _context11.v.data;
          if (!(!t || !t.ayahs)) {
            _context11.n = 3;
            break;
          }
          throw 0;
        case 3:
          return _context11.a(2, (QSC[n] = t, t));
      }
    }, _callee11);
  }));
  return _qasSur.apply(this, arguments);
}
function qasOpen(_x1) {
  return _qasOpen.apply(this, arguments);
}
function _qasOpen() {
  _qasOpen = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(n) {
    var t, e, r, a, s, o, c, d, f, u, p, i, l, _t14;
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.p = _context12.n) {
        case 0:
          t = QAS[n];
          document.getElementById("qs_l").style.display = "none", document.getElementById("qs_v").style.display = "", document.getElementById("qsv_t").textContent = t[0], document.getElementById("qsv_s").textContent = t[1];
          e = document.getElementById("qsv_a");
          e.innerHTML = '<p class="src" style="font-size:19px">جارٍ تحميل الآيات…</p>', window.scrollTo(0, 0);
          r = "", a = 0;
        case 1:
          if (!(a < t[2].length)) {
            _context12.n = 9;
            break;
          }
          s = t[2][a][0], o = t[2][a][1], c = t[2][a][2];
          _context12.p = 2;
          _context12.n = 3;
          return qasSur(s);
        case 3:
          d = _context12.v;
          f = d.ayahs;
          u = String(d.name || "").replace(/^سُورَةُ\s*/, "").replace(/^سُورَةَ\s*/, "");
          p = "";
          i = o;
        case 4:
          if (!(i <= c)) {
            _context12.n = 6;
            break;
          }
          l = f[i - 1].text;
          s == 1 && i == 1 || (l = stripBas(l)), p += '<div style="font-size:22px;line-height:2.1;color:#123;margin:12px 0">' + l + ' <span style="color:#0e7490;font-size:18px">﴿' + qasAr(i) + "﴾</span></div>";
        case 5:
          i++;
          _context12.n = 4;
          break;
        case 6:
          r += '<div style="border-top:1px solid #dde;margin:16px 0;padding-top:10px"><div style="font-size:19px;color:#0e7490;margin-bottom:4px">سورة ' + u + " · الآيات من " + qasAr(o) + " إلى " + qasAr(c) + "</div>" + p + '<button class="b" onclick="openTaf(' + s + "," + o + ')" style="font-size:19px">تفسير هذا المقطع</button></div>';
          _context12.n = 8;
          break;
        case 7:
          _context12.p = 7;
          _t14 = _context12.v;
          r += '<p class="src" style="font-size:19px">تعذر تحميل سورة رقم ' + s + "، تحقق من الاتصال وحاول مرة أخرى.</p>";
        case 8:
          a++;
          _context12.n = 1;
          break;
        case 9:
          e.innerHTML = r;
        case 10:
          return _context12.a(2);
      }
    }, _callee12, null, [[2, 7]]);
  }));
  return _qasOpen.apply(this, arguments);
}
function qasBack() {
  document.getElementById("qs_v").style.display = "none", document.getElementById("qs_l").style.display = "", document.getElementById("qsv_a").innerHTML = "", window.scrollTo(0, 0);
}
(function () {
  try {
    for (var n = -1, t = 0; t < tabs.length; t++) tabs[t][0] == "tafsir" && (n = t);
    n < 0 && (n = tabs.length - 1), tabs.splice(n + 1, 0, ["qasas", "📖", "قصص الأنبياء"]);
    for (var e = 0; e < GRP.length; e++) GRP[e][1].indexOf("tafsir") >= 0 && GRP[e][1].indexOf("qasas") < 0 && GRP[e][1].splice(GRP[e][1].indexOf("tafsir") + 1, 0, "qasas");
    var r = tl;
    tl = function tl(a) {
      return a[0] == "qasas" ? navIco("qasas", "📖") + " قصص الأنبياء" : r(a);
    }, setLang = function (a) {
      return function (s) {
        a(s), renderQasas();
      };
    }(setLang), renderQasas(), buildNav();
  } catch (_unused80) {}
})();
;
var KH = {
    p: 604,
    d: 30,
    start: "",
    done: 0
  },
  SL = {
    date: "",
    p: [0, 0, 0, 0, 0],
    s: [0, 0],
    streak: 0,
    last: ""
  };
function mbAr(t) {
  return String(t).replace(/[0-9]/g, function (e) {
    return "٠١٢٣٤٥٦٧٨٩"[e];
  });
}
function mbToday() {
  var t = new Date();
  return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2);
}
function mbYesterday() {
  var t = new Date(Date.now() - 864e5);
  return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2);
}
function mbSave() {
  try {
    localStorage.setItem("jqc_kh", JSON.stringify(KH)), localStorage.setItem("jqc_sl", JSON.stringify(SL));
  } catch (_unused81) {}
}
function mbLoad() {
  try {
    var t = JSON.parse(localStorage.getItem("jqc_kh") || "null");
    t && t.d && t.p && (KH = t);
    var e = JSON.parse(localStorage.getItem("jqc_sl") || "null");
    e && e.p && e.p.length == 5 && (SL = e);
    var a = mbToday();
    SL.date != a && (SL.p = [0, 0, 0, 0, 0], SL.s = [0, 0], SL.date = a, mbSave());
  } catch (_unused82) {}
}
function mbTarget() {
  return Math.ceil(KH.p / Math.max(1, KH.d));
}
function mbLeft() {
  return Math.max(0, KH.p - KH.done);
}
function mbDaysLeft() {
  try {
    if (!KH.start) return 0;
    var t = new Date(KH.start + "T00:00:00"),
      e = Math.floor((new Date(mbToday() + "T00:00:00") - t) / 864e5);
    return Math.max(0, KH.d - e);
  } catch (_unused83) {
    return KH.d;
  }
}
function mbKhStart(t) {
  KH = {
    p: 604,
    d: t,
    start: mbToday(),
    done: 0
  }, mbSave(), mbRender();
  try {
    toast("بدأت ختمتك: " + mbAr(t) + " يومًا");
  } catch (_unused84) {}
}
function mbKhAdd() {
  if (KH.start) {
    var t = mbTarget();
    KH.done = Math.min(KH.p, KH.done + t), mbSave(), mbRender();
    try {
      toast(KH.done >= KH.p ? "تمت الختمة، تقبل الله" : "أضفت ورد اليوم: " + mbAr(t) + " صفحة");
    } catch (_unused85) {}
  }
}
function mbKhReset() {
  KH = {
    p: 604,
    d: KH.d || 30,
    start: "",
    done: 0
  }, mbSave(), mbRender();
}
function mbSl(t, e) {
  var a = e == "p" ? SL.p : SL.s;
  a[t] = a[t] ? 0 : 1;
  var r = SL.p[0] && SL.p[1] && SL.p[2] && SL.p[3] && SL.p[4],
    n = mbToday();
  r ? SL.last != n && (SL.streak = SL.last == mbYesterday() ? SL.streak + 1 : 1, SL.last = n) : SL.last == n && (SL.streak = Math.max(0, SL.streak - 1), SL.last = ""), mbSave(), mbRender();
}
function mbRender() {
  mbLoad();
  var t = document.getElementById("mb_kh");
  if (t) {
    var e = "";
    if (!KH.start) e += '<div style="font-size:21px;line-height:1.9;color:#123;margin:8px 0">الختمة: اختر عدد الأيام، والموقع يحسب لك ورد كل يوم.</div>', e += '<div style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0">', [30, 60, 90].forEach(function (o) {
      e += '<button class="b" style="font-size:20px;padding:12px 16px" onclick="mbKhStart(' + o + ')">' + mbAr(o) + " يومًا</button>";
    }), e += '</div><p class="src" style="font-size:18px">المصحف ٦٠٤ صفحات.</p>';else {
      var a = mbTarget(),
        r = mbLeft(),
        n = Math.round(KH.done / KH.p * 100);
      e += '<div style="font-size:21px;line-height:1.9;color:#123">ورد اليوم: <b style="color:#0e7490">' + mbAr(a) + "</b> صفحة · المتبقي: " + mbAr(r) + " صفحة · الأيام المتبقية: " + mbAr(mbDaysLeft()) + "</div>", e += '<div style="background:#e6eeea;border-radius:12px;height:22px;margin:10px 0;overflow:hidden"><div style="background:#0e7490;height:100%;width:' + n + '%"></div></div>', e += '<div style="font-size:19px;color:#0e7490;margin-bottom:10px">أنجزت ' + mbAr(KH.done) + " من " + mbAr(KH.p) + " صفحة (" + mbAr(n) + "٪)</div>", e += '<div style="display:flex;flex-wrap:wrap;gap:8px"><button class="b" style="font-size:20px;padding:12px 16px" onclick="mbKhAdd()">أنجزت ورد اليوم</button><button class="b" style="font-size:19px;padding:12px 14px" onclick="mbKhReset()">ختمة جديدة</button></div>';
    }
    t.innerHTML = e;
    var d = document.getElementById("mb_sl");
    if (d) {
      var p = ["الفجر", "الظهر", "العصر", "المغرب", "العشاء"],
        c = ["السنن الرواتب", "الوتر"],
        i = '<div style="border-top:1px solid #dde;margin-top:16px;padding-top:12px"><div style="font-size:21px;color:#123;margin-bottom:8px">صلواتي اليوم</div><div style="display:flex;flex-wrap:wrap;gap:8px">';
      p.forEach(function (o, l) {
        var s = SL.p[l];
        i += '<button class="b" style="font-size:20px;padding:12px 14px;' + (s ? "background:#0e7490;color:#fff" : "") + '" onclick="mbSl(' + l + ",'p')\">" + (s ? "✔ " : "") + o + "</button>";
      }), i += '</div><div style="font-size:21px;color:#123;margin:12px 0 8px">سنن اليوم</div><div style="display:flex;flex-wrap:wrap;gap:8px">', c.forEach(function (o, l) {
        var s = SL.s[l];
        i += '<button class="b" style="font-size:20px;padding:12px 14px;' + (s ? "background:#0e7490;color:#fff" : "") + '" onclick="mbSl(' + l + ",'s')\">" + (s ? "✔ " : "") + o + "</button>";
      }), i += '</div><div style="font-size:20px;color:#0e7490;margin-top:12px">أيام متتالية أكملت فيها الصلوات الخمس: ' + mbAr(SL.streak) + "</div></div>", d.innerHTML = i;
    }
  }
}
(function () {
  try {
    mbLoad(), mbRender();
    for (var t = -1, e = 0; e < tabs.length; e++) tabs[e][0] == "adhkar" && (t = e);
    t < 0 && (t = tabs.length - 1), tabs.splice(t + 1, 0, ["mutab", "📖", "وردك اليوم"]);
    for (var a = 0; a < GRP.length; a++) GRP[a][1].indexOf("adhkar") >= 0 && GRP[a][1].indexOf("mutab") < 0 && GRP[a][1].splice(GRP[a][1].indexOf("adhkar") + 1, 0, "mutab");
    var r = tl;
    tl = function tl(n) {
      return n[0] == "mutab" ? navIco("mutab", "📖") + " وردك اليوم" : r(n);
    }, setLang = function (n) {
      return function (d) {
        n(d), mbRender();
      };
    }(setLang), buildNav();
  } catch (_unused86) {}
})();
;
function mnNext(o, i) {
  try {
    var e = new Date();
    e.setHours(12, 0, 0, 0);
    for (var r = 0; r <= 420; r++) {
      var t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + r),
        n = hjParts(t);
      if (n && n.month === o && n.day === i) return [t, r];
    }
    return null;
  } catch (_unused87) {
    return null;
  }
}
function mnNextRange(o, i, e) {
  try {
    var r = new Date();
    r.setHours(12, 0, 0, 0);
    for (var t = 0; t <= 420; t++) {
      var n = new Date(r.getFullYear(), r.getMonth(), r.getDate() + t),
        a = hjParts(n);
      if (a && (o === 0 || a.month === o) && a.day >= i && a.day <= e) return [n, t];
    }
    return null;
  } catch (_unused88) {
    return null;
  }
}
function mnRender() {
  var o = document.getElementById("mn_l");
  if (o) {
    var i = [["أول رمضان", mnNext(9, 1), "شهر الصيام والقرآن"], ["العشر الأواخر من رمضان", mnNextRange(9, 21, 30), "وفيها ليلة القدر، وهي في الليالي الوتر منها"], ["عيد الفطر", mnNext(10, 1), "أول أيام شوال"], ["يوم عرفة", mnNext(12, 9), "التاسع من ذي الحجة"], ["عيد الأضحى", mnNext(12, 10), "العاشر من ذي الحجة"], ["يوم عاشوراء", mnNext(1, 10), "العاشر من محرم"], ["رأس السنة الهجرية", mnNext(1, 1), "أول محرم"], ["الأيام البيض", mnNextRange(0, 13, 15), "الثالث عشر والرابع عشر والخامس عشر من كل شهر هجري"]],
      e = i.filter(function (n) {
        return !!n[1];
      });
    e.forEach(function (n) {
      if (n[0] == "الأيام البيض" && n[1]) {
        var a = hjParts(n[1][0]);
        a && (n[2] = "الثالث عشر والرابع عشر والخامس عشر من شهر " + hjMonthName(a.month));
      }
    }), e.sort(function (n, a) {
      return n[1][1] - a[1][1];
    });
    var r = hjParts(new Date()),
      t = '<div style="font-size:21px;line-height:1.9;color:#0e7490;margin:6px 0 12px">اليوم: ' + (r ? keAr(r.day) + " " + hjMonthName(r.month) + " " + keAr(r.year) + " هـ" : "") + "</div>";
    e.forEach(function (n) {
      var a = n[1][1],
        l = a === 0 ? "اليوم" : a === 1 ? "غدًا" : "بعد " + keAr(a) + " يومًا",
        u = n[1][0].toLocaleDateString("ar-EG", {
          day: "numeric",
          month: "long",
          year: "numeric"
        });
      t += '<div style="border-top:1px solid #dde;padding:10px 0"><div style="font-size:21px;color:#123">' + n[0] + ' <span style="color:#0e7490">· ' + l + '</span></div><div style="font-size:19px;color:#456;line-height:1.8">' + u + " — " + n[2] + "</div></div>";
    }), t += '<p class="src" style="font-size:18px;margin-top:10px">لا نحدد تاريخًا ثابتًا لليلة القدر ولا لليلة الإسراء والمعراج، لأن التحديد فيه خلاف، والمعوّل عليه ما جاء في القرآن والسنة.</p>', o.innerHTML = t;
  }
}
(function () {
  try {
    mnRender();
    for (var o = -1, i = 0; i < tabs.length; i++) tabs[i][0] == "hijri" && (o = i);
    o < 0 && (o = tabs.length - 1), tabs.splice(o + 1, 0, ["munasab", "📅", "المناسبات الهجرية"]);
    for (var e = 0; e < GRP.length; e++) GRP[e][1].indexOf("hijri") >= 0 && GRP[e][1].indexOf("munasab") < 0 && GRP[e][1].splice(GRP[e][1].indexOf("hijri") + 1, 0, "munasab");
    var r = tl;
    tl = function tl(t) {
      return t[0] == "munasab" ? navIco("munasab", "📅") + " المناسبات الهجرية" : r(t);
    }, setLang = function (t) {
      return function (n) {
        t(n), mnRender();
      };
    }(setLang), buildNav();
  } catch (_unused89) {}
})();
;
var NWD = window.NWD || null;
function nwEnsure(cb) {
  if (window.NWD) {
    cb();
    return;
  }
  if (window.__nwdLoad) {
    document.addEventListener("nwdready", cb);
    return;
  }
  window.__nwdLoad = 1;
  var t = document.createElement("script");
  t.src = "/data/nwd.js";
  t.onload = function () {
    document.dispatchEvent(new Event("nwdready"));
  };
  t.onerror = function () {
    var b = document.getElementById("nw_l");
    if (b) b.textContent = "محتاج نت عشان تفتح الصفحة دي.";
  };
  document.head.appendChild(t);
  document.addEventListener("nwdready", cb);
}
function nwRender() {
  nwEnsure(function () {
    nwRender2();
  });
}
function nwRender2() {
  var b = document.getElementById("nw_l");
  b && (b.innerHTML = NWD.map(function (t, x) {
    return '<div style="border-top:1px solid #dde;padding:14px 0"><div style="font-size:20px;color:#0e7490;margin-bottom:6px">' + t.t + '</div><div style="font-size:21px;line-height:2.1;color:#123">' + t.x + '</div><div style="font-size:19px;color:#0e7490;margin-top:8px">الفائدة: ' + t.b + "</div></div>";
  }).join(""));
}
(function () {
  try {
    nwRender();
    for (var b = -1, t = 0; t < tabs.length; t++) tabs[t][0] == "hadith" && (b = t);
    b < 0 && (b = tabs.length - 1), tabs.splice(b + 1, 0, ["nawawi", "📜", "الأربعون النووية"]);
    for (var x = 0; x < GRP.length; x++) GRP[x][1].indexOf("hadith") >= 0 && GRP[x][1].indexOf("nawawi") < 0 && GRP[x][1].splice(GRP[x][1].indexOf("hadith") + 1, 0, "nawawi");
    var i = tl;
    tl = function tl(n) {
      return n[0] == "nawawi" ? navIco("nawawi", "📜") + " الأربعون النووية" : i(n);
    }, setLang = function (n) {
      return function (e) {
        n(e), nwRender();
      };
    }(setLang), buildNav();
  } catch (_unused90) {}
})();
;
var ASMA_ARM = ["ذو الرحمة الواسعة التي عمّت كل الخلق.", "ذو الرحمة الخاصة بعباده المؤمنين.", "المالك لكل شيء، المتصرف فيه وحده.", "المنزّه عن كل نقص وعيب.", "السالم من كل عيب، ومنه السلام لعباده.", "المصدّق رسله، المؤمّن عباده من الخوف.", "الرقيب الحفيظ على كل شيء.", "الغالب الذي لا يُغلَب.", "القاهر لخلقه، وجابر كل كسير.", "المتعالي عن كل ما لا يليق بجلاله.", "المبدع للخلق على غير مثال.", "المنشئ للخلق بريئًا من التفاوت.", "الذي صوّر خلقه كيف شاء.", "كثير المغفرة لذنوب عباده.", "القاهر لكل شيء بقدرته.", "كثير العطاء بلا مقابل.", "الذي يرزق كل مخلوق.", "الذي يفتح أبواب الخير، ويحكم بين عباده.", "المحيط علمه بكل شيء.", "الذي يقبض الرزق والأرواح بحكمته.", "الذي يبسط الرزق ويوسّعه.", "الذي يخفض من استحق الخفض.", "الذي يرفع أهل الطاعة درجات.", "الذي يعزّ من يشاء من عباده.", "الذي يذلّ من استحق الذل.", "الذي يسمع كل شيء.", "الذي يرى كل شيء.", "الذي يحكم بالعدل ولا معقّب لحكمه.", "الذي لا يجور في حكمه.", "البرّ بعباده، اللطيف بهم في تدبيره.", "العليم بحقائق الأشياء وبواطنها.", "الذي لا يعاجل بالعقوبة.", "ذو العظمة والجلال في ذاته.", "الساتر لذنوب عباده.", "الذي يثيب على القليل بالكثير.", "المتعالي فوق كل شيء.", "الكبير في ذاته وصفاته.", "الحافظ لعباده ولأعمالهم.", "الذي يطعم خلقه ويقوتهم.", "الكافي لعباده، المحاسب لهم.", "ذو الجلال والعظمة.", "كثير الخير والجود.", "المراقب لأحوال خلقه.", "الذي يجيب دعاء من دعاه.", "الواسع رحمةً وعلمًا وفضلًا.", "الذي يضع الأمور في مواضعها.", "المحب لأوليائه، المحبوب لهم.", "ذو المجد والشرف التام.", "الذي يبعث الخلق يوم القيامة.", "الحاضر لكل شيء، الشاهد على خلقه.", "الثابت الذي لا يزول.", "الكافي المتكفل بأمور عباده.", "التام القوة.", "الشديد القوة الذي لا تلحقه مشقة.", "الناصر لعباده المؤمنين.", "المحمود على كل حال.", "الذي أحصى كل شيء عددًا.", "الذي بدأ الخلق وأنشأه.", "الذي يعيد الخلق بعد الموت.", "الذي يحيي الموتى ويمنح الحياة.", "الذي يقدّر الموت على خلقه.", "الحي حياةً كاملة لا يلحقها فناء.", "القائم بنفسه، المقيم لغيره.", "الذي لا يعجزه شيء ولا يفقد ما يريد.", "ذو الكرم والمجد.", "الفرد الذي لا شريك له.", "الأحد في ذاته وصفاته، لا نظير له.", "السيد الذي تصمد إليه الخلائق في حوائجها.", "القادر على كل شيء.", "التام القدرة الذي لا يعجزه شيء.", "الذي يقدّم من يشاء من عباده.", "الذي يؤخر ما يشاء بحكمته.", "الذي لا بداية له.", "الذي لا نهاية له.", "الظاهر بأدلته وآثاره.", "العالم بما بطن وخفي.", "المالك المتصرف في الأمور.", "المرتفع عن كل ما لا يليق بجلاله.", "المحسن لعباده، كثير الخير.", "الذي يقبل توبة عباده.", "الذي ينتقم من الظالمين بعد الإمهال.", "الذي يعفو عن الذنوب.", "الشديد الرحمة والرأفة بعباده.", "المتصرف في ملكه كيف يشاء.", "ذو العظمة والفضل والإحسان.", "العادل الذي ينصف المظلوم.", "الذي يجمع الخلق ليوم الحساب، ويجمع المتفرقات.", "الغني عن كل ما سواه.", "الذي يغني من يشاء من خلقه.", "الذي يمنع بحكمته ما يشاء.", "الذي يقدّر الضر ابتلاءً وعدلًا.", "الذي يقدّر النفع لمن يشاء.", "الذي أنار الكون بنوره وهدى عباده.", "الذي يهدي عباده إلى الحق.", "الذي أبدع الخلق على غير مثال.", "الدائم الذي لا يزول.", "الباقي بعد فناء الخلق، ومالك كل شيء.", "الذي أفعاله كلها رشد وحكمة.", "الذي لا يعاجل بالعقوبة، يمهل ولا يهمل."],
  _asShow = asShow;
asShow = function asShow(t) {
  _asShow(t);
  try {
    var a = ASN && ASN[t],
      n = a && a.number ? a.number : t + 1,
      e = document.getElementById("as_ar");
    e && (e.textContent = ASMA_ARM[n - 1] || "");
  } catch (_unused91) {}
}, function () {
  try {
    var t = document.getElementById("as_d");
    t && (t.textContent = "اضغط على أي اسم لترى معناه بالعربية، ومعناه الإنجليزي من AlAdhan API.");
  } catch (_unused92) {}
}();
;
(function () {
  var T = ["h", "w", "f", "m", "gf", "gm", "s", "d", "gs", "gd", "fb", "fs", "pb", "ps", "mb", "ms"],
    B = {
      h: "الزوج",
      w: "الزوجة",
      f: "الأب",
      m: "الأم",
      gf: "الجد (أب الأب)",
      gm: "الجدة (أم الأب أو أم الأم)",
      s: "الابن",
      d: "البنت",
      gs: "ابن الابن",
      gd: "بنت الابن",
      fb: "الأخ الشقيق",
      fs: "الأخت الشقيقة",
      pb: "الأخ لأب",
      ps: "الأخت لأب",
      mb: "الأخ لأم",
      ms: "الأخت لأم"
    };
  function U(i, t) {
    for (; t;) {
      var e = i % t;
      i = t, t = e;
    }
    return i || 1;
  }
  function n(i, t) {
    t < 0 && (i = -i, t = -t);
    var e = U(Math.abs(i), t);
    return {
      n: i / e,
      d: t / e
    };
  }
  function h(i, t) {
    return n(i.n * t.d + t.n * i.d, i.d * t.d);
  }
  function M(i, t) {
    return n(i.n * t.d - t.n * i.d, i.d * t.d);
  }
  function $(i, t) {
    return n(i.n * t.n, i.d * t.d);
  }
  function H(i, t) {
    return n(i.n * t.d, i.d * t.n);
  }
  function y() {
    return {
      n: 0,
      d: 1
    };
  }
  function sum(d) {
    var l = y(),
      m;
    for (m in d) l = h(l, d[m]);
    return l;
  }
  function q(i, notes) {
    var e = {},
      g,
      u;
    for (g = 0; g < T.length; g++) {
      u = T[g];
      e[u] = Math.max(0, parseInt(i[u] || 0, 10) || 0);
    }
    if (e.s > 0) {
      e.gs = 0;
      e.gd = 0;
    }
    if (e.f > 0) {
      e.gf = 0;
    }
    if (e.m > 0) {
      e.gm = 0;
    }
    var s = e.s + e.d + e.gs + e.gd > 0,
      x = e.s + e.gs > 0,
      blocked = [];
    function bl(k) {
      if (e[k] > 0) {
        blocked.push(k);
        e[k] = 0;
      }
    }
    if (x) {
      bl("fb");
      bl("fs");
      bl("pb");
      bl("ps");
    }
    if (s) {
      bl("mb");
      bl("ms");
    }
    if (e.f > 0) {
      bl("fb");
      bl("fs");
      bl("pb");
      bl("ps");
    }
    if (e.gf > 0) {
      bl("mb");
      bl("ms");
    }
    if (e.fb > 0) {
      bl("pb");
      bl("ps");
    } /* الأخت الشقيقة اللي عصبت مع الفرع الوارث (بنت أو بنت ابن) بتبقى كالأخ الشقيق فبتحجب الأخ لأب. الزحيلي، الفقه الإسلامي وأدلته ج١٠ ص٧٨٠١ — https://hakikidinislam.com/Kulliyat/Fkh/4Hanbeli/pg_081_0198.htm */
    if (e.fs > 0 && (e.d > 0 || e.gd > 0)) {
      bl("pb");
      bl("ps");
    }
    var gfBro = e.gf > 0 && e.f === 0 ? e.fb + e.fs + e.pb + e.ps : 0;
    var C = e.fb + e.fs + e.pb + e.ps + e.mb + e.ms,
      d = {};
    function r(L, P) {
      d[L] = d[L] ? h(d[L], P) : P;
    }
    var umari = false;
    if (e.h) r("h", s ? n(1, 4) : n(1, 2));
    if (e.w) r("w", s ? n(1, 8) : n(1, 4));
    if (e.m) {
      if (s || C >= 2) r("m", n(1, 6));else if (e.f && !s && C === 0 && (e.h || e.w) && e.gm === 0) umari = true;else r("m", n(1, 3));
    }
    if (e.gm) r("gm", n(1, 6));
    var asaba = null,
      p = null,
      a = y();
    if (e.f) {
      if (x) r("f", n(1, 6));else {
        if (s) r("f", n(1, 6));
        asaba = "f";
      }
    } else if (e.gf && gfBro === 0) {
      if (x) r("gf", n(1, 6));else {
        if (s) r("gf", n(1, 6));
        asaba = "gf";
      }
    }
    if (e.s === 0) {
      if (e.d === 1) r("d", n(1, 2));else if (e.d >= 2) r("d", n(2, 3));
      if (e.gs === 0 && e.gd > 0) {
        if (e.d === 0) r("gd", e.gd === 1 ? n(1, 2) : n(2, 3));else if (e.d === 1) r("gd", n(1, 6));
      }
    }
    var hasGirl = e.d > 0 || e.gd > 0;
    if (gfBro === 0) {
      if (e.fb === 0 && e.fs > 0 && !hasGirl) r("fs", e.fs === 1 ? n(1, 2) : n(2, 3));
      if (e.fb === 0 && e.pb === 0 && e.ps > 0 && !hasGirl) {
        if (e.fs === 0) r("ps", e.ps === 1 ? n(1, 2) : n(2, 3));else if (e.fs === 1) r("ps", n(1, 6));
      }
    }
    var v = e.mb + e.ms;
    if (v === 1) r(e.mb ? "mb" : "ms", n(1, 6));else if (v >= 2) {
      if (e.mb) r("mb", n(e.mb, 3 * v));
      if (e.ms) r("ms", n(e.ms, 3 * v));
    }
    if (umari) {
      var fw = h(d.h || y(), d.w || y());
      r("m", H(M(n(1, 1), fw), n(3, 1)));
    }
    if (gfBro > 0) {
      var R = M(n(1, 1), sum(d));
      if (R.n < 0) R = n(0, 1);
      /* م.٢٢ من قانون المواريث المصري ٧٧ لسنة ١٩٤٣ — https://fahmqanon.com/laws/77-1943/22
         «إذا اجتمع الجد مع الإخوة والأخوات لأبوين أو لأب كانت له حالتان:
          الأولى: أن يقاسمهم كأخ إن كانوا ذكورًا فقط، أو ذكورًا وإناثًا، أو إناثًا عصبن مع الفرع الوارث من الإناث.
          الثانية: أن يأخذ الباقي بعد أصحاب الفروض بطريق التعصيب إذا كان مع أخوات لم يعصبن بالذكور أو مع الفرع الوارث من الإناث.
          على أنه إذا كانت المقاسمة أو الإرث بالتعصيب تحرم الجد من الإرث أو تنقصه عن السدس أعتبر صاحب فرض بالسدس،
          ولا يعتبر في المقاسمة من كان محجوبًا من الإخوة أو الأخوات لأب.»
         المقاسمة: الجد كأخ — سهم لكل ذكر ونصف سهم لكل أنثى (بوحدات الأنصاف: ٢ لكل ذكر و١ لكل أنثى). */
      var males = e.fb + e.pb,
        females = e.fs + e.ps,
        femDesc = e.d > 0 || e.gd > 0;
      var caseOne = males > 0 || females > 0 && femDesc;
      var best;
      if (caseOne) {
        var units = 2 * (1 + males) + females;
        best = $(R, n(2, units));
      } else {
        best = R;
      }
      if (M(n(1, 6), best).n > 0) best = n(1, 6);
      if (M(R, best).n < 0) best = R;
      if (best.n > 0) r("gf", best);
      var rest = M(R, best);
      if (rest.n > 0) {
        if (e.fb > 0) {
          var D = 2 * e.fb + e.fs;
          r("fb", n(rest.n * 2 * e.fb, rest.d * D));
          if (e.fs) r("fs", n(rest.n * e.fs, rest.d * D));
        } else if (e.pb > 0) {
          var E2 = 2 * e.pb + e.ps;
          r("pb", n(rest.n * 2 * e.pb, rest.d * E2));
          if (e.ps) r("ps", n(rest.n * e.ps, rest.d * E2));
        } else if (e.fs > 0) {
          r("fs", rest);
        } else if (e.ps > 0) {
          r("ps", rest);
        }
      }
      asaba = "gf";
      return {
        shares: d,
        awl: false,
        radd: false,
        umari: umari,
        asaba: asaba,
        C: e,
        notes: notes,
        blocked: blocked,
        unsupported: null,
        muaqasa: true
      };
    }
    a = M(n(1, 1), sum(d));
    if (a.n > 0) {
      if (e.s > 0) p = "children";else if (e.gs > 0) p = "grandchildren";else if (e.f > 0 && !x) p = "f";else if (e.gf > 0 && !x) p = "gf";else if (e.fb > 0) p = "fullbro";else if (e.pb > 0) p = "patbro";else if (e.fs > 0 && hasGirl) p = "sisters";else if (e.ps > 0 && hasGirl) p = "psisters";
    }
    if (p === "children") {
      var S = 2 * e.s + e.d;
      if (e.s) r("s", n(a.n * 2 * e.s, a.d * S));
      if (e.d) r("d", n(a.n * e.d, a.d * S));
    } else if (p === "grandchildren") {
      var G2 = 2 * e.gs + e.gd;
      if (e.gs && e.gd) {
        /* بنت الابن مع ابن الابن: تُعصَّب به إلا إذا كان فرضها أكبر من نصيبها بالتعصيب فتأخذ فرضها ويأخذ هو الباقي. الزحيلي، الفقه الإسلامي وأدلته ج١٠ ص٧٧٩٣ مثال ٥ — https://shamela.ws/new.php/book/384/7538 */var FD = y();
        if (e.d === 0) FD = e.gd === 1 ? n(1, 2) : n(2, 3);else if (e.d === 1) FD = n(1, 6);
        var AB = n(a.n * e.gd, a.d * G2);
        if (FD.n > 0 && M(FD, AB).n > 0) {
          var TK = M(FD, a).n > 0 ? a : FD;
          r("gd", TK);
          var RM = M(a, TK);
          if (RM.n > 0) r("gs", RM);
          p = "gdfard";
          notes.push("بنت الابن أخدت فرضها (السدس أو النصف) لأنه أكبر من نصيبها بالتعصيب مع ابن الابن، وابن الابن أخد الباقي.");
        } else {
          if (e.gs) r("gs", n(a.n * 2 * e.gs, a.d * G2));
          if (e.gd) r("gd", AB);
        }
      } else {
        if (e.gs) r("gs", n(a.n * 2 * e.gs, a.d * G2));
        if (e.gd) r("gd", n(a.n * e.gd, a.d * G2));
      }
    } else if (p === "f" || p === "gf") r(p, a);else if (p === "fullbro") {
      var D2 = 2 * e.fb + e.fs;
      if (e.fb) r("fb", n(a.n * 2 * e.fb, a.d * D2));
      if (e.fs) r("fs", n(a.n * e.fs, a.d * D2));
    } else if (p === "patbro") {
      var G3 = 2 * e.pb + e.ps;
      if (e.pb) r("pb", n(a.n * 2 * e.pb, a.d * G3));
      if (e.ps) r("ps", n(a.n * e.ps, a.d * G3));
    } else if (p === "sisters") r("fs", a);else if (p === "psisters") r("ps", a);
    a = M(n(1, 1), sum(d));
    var N = false,
      J = false;
    if (a.n > 0 && !p) {
      var O = {},
        j = y(),
        b;
      for (b in d) if (b !== "h" && b !== "w") {
        O[b] = d[b];
        j = h(j, d[b]);
      }
      if (j.n > 0) {
        notes.push("الباقي بعد الفروض مش بيتوزّع تلقائيًا: عند جمهور العلماء يروح لذوي الأرحام أو بيت المال، وعند الحنفية يُرَدّ على أصحاب الفروض بنسبة فروضهم.");
      } else notes.push("مفيش صاحب فرض غير الزوج/الزوجة، والباقي بيروح لذوي الأرحام أو بيت المال.");
    }
    if (a.n < 0) {
      var A = y(),
        E;
      for (E in d) A = h(A, d[E]);
      for (E in d) d[E] = H(d[E], A);
      J = true;
    }
    if (!J && !N && e.mb + e.ms > 0 && e.fb > 0 && !d.fb) notes.push("مسألة «المشتركة»: الحساب هنا على قول الجمهور إن الأخ الشقيق ما لوش نصيب لأن الفروض استغرقت التركة، وخالفه الحنفية فشاركوه. راجع عالمًا.");
    return {
      shares: d,
      awl: J,
      radd: N,
      umari: umari,
      asaba: p,
      C: e,
      notes: notes,
      blocked: blocked,
      unsupported: null
    };
  }
  var I = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function w(i) {
    return String(i).replace(/[0-9]/g, function (t) {
      return I[+t];
    });
  }
  function z(i) {
    var t = Math.round(i * 100) / 100,
      e = t.toFixed(2).split("."),
      g = e[0].replace(/\B(?=(\d{3})+(?!\d))/g, "٬"),
      u = g + (e[1] === "00" ? "" : "٫" + e[1]);
    return w(u);
  }
  function K(i) {
    var t = i.n / i.d * 100;
    return w(t.toFixed(t < 1 ? 2 : 1).replace(/\.0$/, "").replace(".", "٫")) + "٪";
  }
  function F(i) {
    return i.d === 1 ? w(i.n) + " صحيح" : w(i.n) + " من " + w(i.d);
  }
  var Q = [["الزوجية", ["h", "w"]], ["الأصول", ["f", "m", "gf", "gm"]], ["الفروع", ["s", "d", "gs", "gd"]], ["الإخوة والأخوات", ["fb", "fs", "pb", "ps", "mb", "ms"]]];
  function R() {
    var i = document.getElementById("irf");
    if (i && !i.dataset.built) {
      i.dataset.built = "1";
      var t = {};
      try {
        t = JSON.parse(localStorage.getItem("jq_ir") || "{}");
      } catch (_unused93) {
        t = {};
      }
      var e = '<div class="src" style="text-align:right;font-size:16px;line-height:1.8;margin-bottom:8px">اكتب قيمة التركة، ثم عدد كل وارث موجود عندكم (اكتب ٠ أو اتركه فارغًا لمن لا وجود له). الحساب في جهازك فقط.</div>';
      e += '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;justify-content:flex-end">', e += '<label style="font-size:16px">قيمة التركة<br><input id="irAmt" inputmode="decimal" value="' + (t.amt || "") + '" placeholder="مثال: ١٠٠٠٠٠" style="width:150px;padding:8px;font-size:17px;border-radius:10px;border:1px solid #9bb"></label>', e += '<label style="font-size:16px">ديون ووصية تُخصم أولًا<br><input id="irDebt" inputmode="decimal" value="' + (t.debt || "") + '" placeholder="اختياري" style="width:130px;padding:8px;font-size:17px;border-radius:10px;border:1px solid #9bb"></label>', e += "</div>", Q.forEach(function (g) {
        e += '<div class="navg" style="margin-top:12px">' + g[0] + '</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">', g[1].forEach(function (u) {
          e += '<label style="display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:16px;background:rgba(0,0,0,.04);border-radius:10px;padding:6px 8px"><span>' + B[u] + '</span><input data-h="' + u + '" inputmode="numeric" value="' + (t[u] || "") + '" style="width:58px;padding:6px;font-size:17px;text-align:center;border-radius:8px;border:1px solid #9bb"></label>';
        }), e += "</div>";
      }), e += '<div class="bk" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;justify-content:flex-end"><button class="btn" onclick="irGo()">احسب الميراث</button><button class="btn" onclick="irClear()">مسح</button></div>', i.innerHTML = e;
    }
  }
  function V() {
    try {
      localStorage.removeItem("jq_ir");
    } catch (_unused94) {}
    var i = document.getElementById("irf");
    i && (i.dataset.built = "", i.innerHTML = "");
    var t = document.getElementById("irr");
    t && (t.innerHTML = ""), R();
  }
  function W() {
    var i = {},
      t = 0,
      e = 0,
      g = [];
    try {
      t = parseFloat((document.getElementById("irAmt").value || "").replace(/[٫,٬\s]/g, "").replace(/[٠-٩]/g, function (f) {
        return I.indexOf(f);
      })) || 0;
    } catch (_unused95) {
      t = 0;
    }
    try {
      e = parseFloat((document.getElementById("irDebt").value || "").replace(/[٫,٬\s]/g, "").replace(/[٠-٩]/g, function (f) {
        return I.indexOf(f);
      })) || 0;
    } catch (_unused96) {
      e = 0;
    }
    document.querySelectorAll("#irf input[data-h]").forEach(function (f) {
      var l = parseInt((f.value || "").replace(/[٠-٩]/g, function (m) {
        return I.indexOf(m);
      }), 10) || 0;
      i[f.dataset.h] = l;
    });
    try {
      localStorage.setItem("jq_ir", JSON.stringify(Object.assign({
        amt: document.getElementById("irAmt").value,
        debt: document.getElementById("irDebt").value
      }, i)));
    } catch (_unused97) {}
    var u = t - e;
    u < 0 && (u = 0);
    var s = q(i, g),
      x = [],
      C = 0;
    for (var d in s.shares) {
      var r = s.shares[d];
      C += r.n / r.d, x.push([d, r]);
    }
    x.sort(function (f, l) {
      return l[1].n / l[1].d - f[1].n / f[1].d;
    });
    if (s.unsupported) {
      document.getElementById("irr").innerHTML = '<div style="padding:12px;border-radius:12px;background:rgba(200,120,0,.14);font-size:17px;line-height:1.9;text-align:right"><b>هذه الحالة غير محسوبة هنا.</b> ' + s.unsupported + "</div>";
      return;
    }
    var c = "";
    if (!x.length) {
      c += '<div style="padding:10px;border-radius:10px;background:rgba(200,120,0,.12);font-size:17px">لم تحدد أي وارث. اكتب عدد الورثة ثم اضغط «احسب الميراث».</div>', document.getElementById("irr").innerHTML = c;
      return;
    }
    c += '<div style="margin-top:14px">', x.forEach(function (f) {
      var l = f[1],
        m = u * (l.n / l.d),
        a = s.C && s.C[f[0]] || 1,
        p = "";
      if (a > 1) {
        var S = n(l.n, l.d * a);
        p = '<div style="font-size:15px;opacity:.9;margin-top:2px">لكل واحد: ' + F(S) + " — " + z(m / a) + "</div>";
      }
      c += '<div style="border-bottom:1px solid rgba(0,0,0,.12);padding:9px 2px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><span style="font-size:18px;font-weight:700">' + B[f[0]] + (a > 1 ? ' <span style="font-size:15px;font-weight:400;opacity:.75">(' + w(a) + ")</span>" : "") + '</span><span style="font-size:18px;font-weight:700;white-space:nowrap">' + z(m) + '</span></div><div style="font-size:16px;opacity:.9;margin-top:2px;white-space:nowrap">النصيب: ' + F(l) + " — " + K(l) + "</div>" + p + "</div>";
    }), c += "</div>", function () {
      var sel = {};
      document.querySelectorAll("#irf input[data-h]").forEach(function (f) {
        var l = parseInt((f.value || "").replace(/[٠-٩]/g, function (m) {
          return I.indexOf(m);
        }), 10) || 0;
        l > 0 && (sel[f.dataset.h] = l);
      });
      var none = Object.keys(sel).filter(function (k) {
        return !s.shares[k];
      });
      if (!none.length) return;
      c += '<div style="margin-top:10px">', none.forEach(function (k) {
        var r = "",
          hj = false;
        if (k === "gs" || k === "gd") {
          sel.s > 0 && (r = "وجود الابن بيحجب أولاد الابن", hj = true);
        } else if (k === "gf") {
          sel.f > 0 && (r = "وجود الأب بيحجب الجد", hj = true);
        } else if (k === "gm") {
          sel.m > 0 && (r = "وجود الأم بيحجب الجدة", hj = true);
        } else if (k === "fb" || k === "fs" || k === "pb" || k === "ps") {
          if (sel.s > 0 || sel.gs > 0) r = "وجود الابن أو ابن الابن بيحجب الإخوة والأخوات", hj = true;else if (sel.f > 0) r = "وجود الأب بيحجب الإخوة والأخوات", hj = true;else if ((k === "pb" || k === "ps") && sel.fb > 0) r = "وجود الأخ الشقيق بيحجب الأخ لأب", hj = true;else if ((k === "pb" || k === "ps") && sel.fs > 0 && (sel.d > 0 || sel.gd > 0)) r = "الأخت الشقيقة اللي عصبت مع البنت بتحجب الأخ لأب", hj = true;
        } else if (k === "mb" || k === "ms") {
          if (sel.s > 0 || sel.d > 0 || sel.gs > 0 || sel.gd > 0) r = "وجود الفرع الوارث بيحجب الإخوة لأم", hj = true;else if (sel.f > 0 || sel.gf > 0) r = "وجود الأب أو الجد بيحجب الإخوة لأم", hj = true;
        }
        if (!r) r = "الفروض استغرقت التركة قبل ما يوصل له";
        c += '<div style="border-bottom:1px solid rgba(0,0,0,.12);padding:9px 2px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><span style="font-size:18px;font-weight:700">' + B[k] + (sel[k] > 1 ? ' <span style="font-size:15px;font-weight:400;opacity:.75">(' + w(sel[k]) + ")</span>" : "") + '</span><span style="font-size:17px;font-weight:700;color:#a33;white-space:nowrap">' + (hj ? "محجوب" : "لا نصيب") + '</span></div><div style="font-size:16px;opacity:.9;margin-top:2px">' + r + "</div></div>";
      }), c += "</div>";
    }(), c += '<div class="src" style="text-align:right;font-size:15px;line-height:1.8;margin-top:8px">قيمة التركة بعد الدين والوصية: <b>' + z(u) + "</b>" + (e ? " (خُصم " + z(e) + " قبل التقسيم)" : "") + "</div>";
    var o = [];
    s.awl && o.push("المسألة فيها «عَوْل»: مجموع الفروض أكبر من التركة، فنُقص نصيب كل وارث بنسبة واحدة."), s.radd && o.push("المسألة فيها «رَدّ»: بقي فضل بعد الفروض ولا يوجد عاصب، فرُدّ الباقي على أصحاب الفروض (ما عدا الزوج/الزوجة) بنسبة فروضهم."), s.umari && o.push("هذه من مسائل «العُمَريَّتين»: الأم تأخذ ثلث الباقي بعد نصيب الزوج/الزوجة، والأب الباقي."), s.asaba && !s.muaqasa && o.push("الباقي بعد الفروض يأخذه العاصب: " + (s.asaba === "children" ? s.C.d > 0 ? "الأبناء مع البنات (للذكر مثل حظ الأنثيين)" : "الأبناء" : s.asaba === "grandchildren" ? s.C.gd > 0 ? "أبناء الابن مع بنات الابن (للذكر مثل حظ الأنثيين)" : "أبناء الابن" : s.asaba === "gdfard" ? "بنت الابن فرضًا، والباقي لابن الابن" : s.asaba === "f" ? "الأب" : s.asaba === "gf" ? "الجد" : s.asaba === "fullbro" ? s.C.fs > 0 ? "الإخوة الأشقاء مع الأخوات الشقيقات" : "الإخوة الأشقاء" : s.asaba === "patbro" ? s.C.ps > 0 ? "الإخوة لأب مع الأخوات لأب" : "الإخوة لأب" : "الأخوات مع البنات (تعصيبًا)") + "."), g.forEach(function (f) {
      o.push(f);
    });
    s.muaqasa && o.push("مسألة الجد مع الإخوة محسوبة على المادة ٢٢ من قانون المواريث المصري: الجد يقاسم الإخوة كأخ (سهم زي كل أخ، وللأنثى نصف سهم) إذا كانوا ذكورًا فقط أو ذكورًا وإناثًا أو إناثًا عصبن مع الفرع الوارث من الإناث، ويأخذ الباقي تعصيبًا مع الأخوات اللي ما عصبنش بذكور، وأقل حاجة السدس."), o.length && (c += '<div style="margin-top:10px;text-align:right"><div class="navg">ملاحظات</div><ul style="font-size:16px;line-height:1.9;padding-inline-start:18px">' + o.map(function (f) {
      return "<li>" + f + "</li>";
    }).join("") + "</ul></div>"), c += '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(14,116,144,.10);font-size:15px;line-height:1.8;text-align:right">النتيجة دي حساب استرشادي على الفروض المتفق عليها، ومش فتوى نهائية. لحالتك بالظبط راجع عالمًا موثوقًا أو دار الإفتاء، خصوصًا لو فيه وصية أو دَين أو وارث مش مذكور في القايمة.</div>', document.getElementById("irr").innerHTML = c;
    try {
      window.__irLast = s;
    } catch (_unused98) {}
  }
  window.irGo = W, window.irClear = V, window.buildIR = R, window.irSolve = q;
})();
;
(function () {
  var h = {
    ar: "حاسبة الميراث",
    en: "Inheritance calculator",
    fr: "Calculateur d'héritage",
    ur: "وراثت کیلکولیٹر",
    id: "Kalkulator waris",
    tr: "Miras hesaplayıcı",
    es: "Calculadora de herencia",
    hi: "विरासत कैलकुलेटर",
    bn: "উত্তরাধিকার ক্যালকুলেটর",
    pt: "Calculadora de herança",
    ru: "Калькулятор наследства",
    ja: "相続計算",
    zh: "遗产分配计算",
    de: "Erbschaftsrechner",
    sw: "Kikokotoo cha mirathi",
    fa: "ماشین‌حساب ارث"
  };
  try {
    Object.keys(h).forEach(function (a) {
      I[a] || (I[a] = {}), I[a].nav_irth = h[a], I[a].irT = h[a];
    });
  } catch (_unused99) {}
  try {
    for (var r = -1, t = 0; t < tabs.length; t++) tabs[t][0] == "zakat" && (r = t);
    r < 0 && (r = tabs.length - 1), tabs.splice(r + 1, 0, ["irth", "📊", "حاسبة الميراث"]);
    for (var c = -1, e = 0; e < GRP.length; e++) if (GRP[e][1].indexOf("zakat") >= 0) {
      c = e;
      break;
    }
    c >= 0 && GRP[c][1].push("irth"), buildNav();
  } catch (_unused100) {}
  try {
    var i = show;
    show = function show(a, n) {
      i(a, n);
      try {
        a == "irth" && window.buildIR && window.buildIR();
      } catch (_unused101) {}
    };
  } catch (_unused102) {}
})();
;
(function () {
  var c = {
      umrah: [{
        t: "الإحرام من الميقات",
        d: "النية والدخول في النسك من الميقات الذي تمرّ به، ولبس ملابس الإحرام للرجل، ثم الإكثار من التلبية: «لبيك اللهم لبيك…». الإحرام ركن، ولا تصح العمرة بدونه.",
        r: 1
      }, {
        t: "الطواف حول الكعبة سبعة أشواط",
        d: "تبدأ الشوط من الحجر الأسود وتنتهي عنده، والكعبة عن يسارك. الطهارة مطلوبة للطواف.",
        r: 1
      }, {
        t: "ركعتان بعد الطواف",
        d: "تُصلَّى خلف مقام إبراهيم إن تيسّر، أو في أي موضع من المسجد."
      }, {
        t: "السعي بين الصفا والمروة سبعة أشواط",
        d: "تبدأ من الصفا وتنتهي عند المروة، والذهاب شوط والرجوع شوط. السعي ركن في العمرة.",
        r: 1
      }, {
        t: "الحلق أو التقصير",
        d: "الحلق أفضل للرجل، والمرأة تقصّ قدر أنملة الإصبع. به تتحلل من العمرة."
      }, {
        t: "التحلل وانتهاء العمرة",
        d: "بانتهاء الحلق أو التقصير تمّت العمرة. والمتمتع يبقى حلالًا حتى يُحرم بالحج في يوم التروية."
      }],
      hajj: [{
        t: "يوم ٨ — التروية: الإحرام بالحج والذهاب إلى منى",
        d: "المتمتع يُحرم بالحج صبيحة اليوم الثامن بعد أن تحلل من عمرته، ويُستحب الاغتسال ثم لبس الإحرام والإكثار من التلبية. يصلي بمنى الظهر والعصر والمغرب والعشاء والفجر، ويقصر الرباعية بلا جمع. والمبيت بمنى سنة."
      }, {
        t: "يوم ٩ — عرفة: الوقوف إلى الغروب",
        d: "«الحج عرفة»: الوقوف ركن لا يصح الحج بدونه ولا يُقضى إن فات. يُستحب التبكير والتأكد من داخل حدود عرفة، وصلاة الظهر والعصر جمعًا وقصرًا، والإكثار من الذكر والدعاء مستقبلًا القبلة حتى تغرب الشمس. ويمتد الوقوف إلى فجر يوم العاشر.",
        r: 1
      }, {
        t: "ليلة ١٠ — مزدلفة",
        d: "بعد الغروب يُدفع إلى مزدلفة، فيصلي بها المغرب والعشاء والفجر، ويبقى للذكر والدعاء إلى قرب طلوع الشمس. ويجوز الدفع بعد منتصف الليل الشرعي لأصحاب الأعذار."
      }, {
        t: "يوم ١٠ — رمي جمرة العقبة",
        d: "سبع حصيات متعاقبات، لا دفعة واحدة، مع التكبير مع كل حصاة. تُجمع الحصى من أي مكان، والحصاة بقدر الحمصة."
      }, {
        t: "يوم ١٠ — الهدي",
        d: "واجب على المتمتع والقارن، ويجوز دفع ثمنه للجهات الخيرية المعتمدة (الصكوك) ليقوموا بالذبح والتوزيع."
      }, {
        t: "يوم ١٠ — الحلق أو التقصير",
        d: "الحلق أفضل، والمرأة تقصّ قدر أنملة. بالرمي والحلق يتحقق التحلل الأصغر، ويحل كل شيء إلا النساء."
      }, {
        t: "يوم ١٠ — طواف الإفاضة والسعي",
        d: "طواف الإفاضة ركن: سبعة أشواط حول الكعبة، ثم السعي سبعة أشواط بين الصفا والمروة. به يكتمل التحلل الأكبر.",
        r: 1
      }, {
        t: "أيام التشريق ١١–١٢ (و١٣ لمن تأخر)",
        d: "المبيت بمنى، ورمي الجمرات الثلاث كل واحدة بسبع حصيات: يبدأ بالجمرة الأولى (أبعدها عن مكة) ثم الوسطى ثم العقبة، ويقف للدعاء بعد الأولى والوسطى. ومن أتم رمي اليوم الثاني عشر جاز له التعجيل قبل غروب الشمس."
      }, {
        t: "طواف الوداع",
        d: "سبعة أشواط عند مغادرة مكة ثم الخروج، ويسقط عن الحائض والنفساء."
      }]
    },
    p = {
      hajj: ["الإحرام", "الوقوف بعرفة", "طواف الإفاضة", "السعي"],
      umrah: ["الإحرام", "الطواف", "السعي"]
    },
    i = "umrah";
  function d() {
    try {
      return JSON.parse(localStorage.getItem("jqc_mn") || "{}");
    } catch (_unused103) {
      return {};
    }
  }
  function m(t) {
    try {
      localStorage.setItem("jqc_mn", JSON.stringify(t));
    } catch (_unused104) {}
  }
  function l(t) {
    return String(t).replace(/[0-9]/g, function (e) {
      return "٠١٢٣٤٥٦٧٨٩"[+e];
    });
  }
  function u() {
    var t = document.getElementById("mnList");
    if (t) {
      var e = d()[i] || [],
        a = "";
      c[i].forEach(function (n, r) {
        var o = e.indexOf(r) >= 0;
        a += '<div style="border:1px solid rgba(0,0,0,.14);border-radius:12px;padding:10px 12px;margin-bottom:8px;text-align:right;' + (o ? "background:rgba(0,150,110,.10)" : "") + '"><label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" data-i="' + r + '"' + (o ? " checked" : "") + ' style="width:22px;height:22px;margin-top:4px;flex:0 0 auto;accent-color:#0a7"><span style="flex:1"><span style="font-size:17px;font-weight:700">' + l(r + 1) + ". " + n.t + (n.r ? ' <span style="font-size:13px;color:#0a7;border:1px solid #0a7;border-radius:6px;padding:0 5px;white-space:nowrap">ركن</span>' : "") + '</span><span style="display:block;font-size:16px;line-height:1.8;opacity:.92;margin-top:4px">' + n.d + "</span></span></label></div>";
      }), t.innerHTML = a, t.querySelectorAll("input[type=checkbox]").forEach(function (n) {
        n.addEventListener("change", function () {
          var r = d(),
            o = r[i] || [],
            h = +n.dataset.i,
            s = o.indexOf(h);
          n.checked ? s < 0 && o.push(h) : s >= 0 && o.splice(s, 1), r[i] = o, m(r);
          var f = n.parentNode.parentNode;
          f && (f.style.background = n.checked ? "rgba(0,150,110,.10)" : ""), g();
        });
      }), g();
    }
  }
  function g() {
    var t = d()[i] || [],
      e = c[i].length,
      a = t.length,
      n = document.getElementById("mnProg");
    n && (n.textContent = "أتممت " + l(a) + " من " + l(e) + " خطوة" + (a >= e ? " — تقبل الله" : ""));
    var r = document.getElementById("mnBar");
    r && (r.style.width = Math.round(a * 100 / e) + "%");
  }
  function b(t) {
    i = t, document.querySelectorAll("#mnTabs button").forEach(function (e) {
      var a = e.dataset.w == t;
      e.style.background = a ? "#0a7" : "", e.style.color = a ? "#fff" : "", e.style.borderColor = a ? "#0a7" : "", e.style.fontWeight = a ? "700" : "";
    }), u();
  }
  window.mnTab = b, window.buildMN = function () {
    var t = document.getElementById("mnBox");
    !t || t.dataset.built || (t.dataset.built = "1", t.innerHTML = "<div class=\"bk\" id=\"mnTabs\" style=\"justify-content:flex-end;margin-bottom:10px\"><button data-w=\"umrah\" onclick=\"mnTab('umrah')\">\u0627\u0644\u0639\u0645\u0631\u0629</button><button data-w=\"hajj\" onclick=\"mnTab('hajj')\">\u0627\u0644\u062D\u062C</button></div><div style=\"font-size:16px;text-align:right;margin-bottom:6px\"><b id=\"mnProg\"></b></div><div style=\"height:8px;background:rgba(0,0,0,.1);border-radius:6px;overflow:hidden;margin-bottom:12px\"><div id=\"mnBar\" style=\"height:100%;width:0;background:#0a7;transition:width .25s\"></div></div><div id=\"mnList\"></div><div class=\"src\" style=\"text-align:right;font-size:15px;line-height:1.8;margin-top:10px\">\u0623\u0631\u0643\u0627\u0646 \u0627\u0644\u062D\u062C: " + p.hajj.join("، ") + ". وأركان العمرة: " + p.umrah.join("، ") + ".</div>", u());
  };
})();
;
(function () {
  var n = {
    ar: "دليل الحج والعمرة",
    en: "Hajj & Umrah guide",
    fr: "Guide Hajj et Omra",
    ur: "حج و عمرہ رہنما",
    id: "Panduan Haji & Umrah",
    tr: "Hac ve Umre rehberi",
    es: "Guía de Hach y Umrah",
    hi: "हज और उमरा मार्गदर्शिका",
    bn: "হজ ও উমরাহ নির্দেশিকা",
    pt: "Guia de Hajj e Umrah",
    ru: "Гид по хаджу и умре",
    ja: "ハッジとウムラの手引き",
    zh: "朝觐与副朝指南",
    de: "Hadsch- und Umra-Leitfaden",
    sw: "Mwongozo wa Hija na Umra",
    fa: "راهنمای حج و عمره"
  };
  try {
    Object.keys(n).forEach(function (a) {
      I[a] || (I[a] = {}), I[a].nav_manasik = n[a], I[a].mnT = n[a];
    });
  } catch (_unused105) {}
  try {
    for (var r = -1, e = 0; e < tabs.length; e++) tabs[e][0] == "hijri" && (r = e);
    r < 0 && (r = tabs.length - 1), tabs.splice(r + 1, 0, ["manasik", "🕋", "دليل الحج والعمرة"]);
    for (var t = -1, i = 0; i < GRP.length; i++) if (GRP[i][1].indexOf("hijri") >= 0) {
      t = i;
      break;
    }
    t >= 0 && GRP[t][1].push("manasik"), buildNav();
  } catch (_unused106) {}
  try {
    var h = show;
    show = function show(a, c) {
      h(a, c);
      try {
        a == "manasik" && window.buildMN && window.buildMN();
      } catch (_unused107) {}
    };
  } catch (_unused108) {}
})();
;
(function () {
  var n = {
    ar: "بوابة المهتدين الجدد",
    en: "New Muslims portal",
    fr: "Portail des nouveaux musulmans",
    ur: "نئے مسلمانوں کی گائیڈ",
    id: "Panduan mualaf",
    tr: "Yeni Müslümanlar rehberi",
    es: "Portal para nuevos musulmanes",
    hi: "नए मुसलमानों के लिए मार्गदर्शन",
    bn: "নতুন মুসলিমদের নির্দেশিকা",
    pt: "Portal para novos muçulmanos",
    ru: "Путь для новых мусульман",
    ja: "新しいムスリムの方へ",
    zh: "新穆斯林指南",
    de: "Leitfaden für neue Muslime",
    sw: "Mwongozo kwa Waislamu wapya",
    fa: "راهنمای تازه‌مسلمانان"
  };
  try {
    Object.keys(n).forEach(function (a) {
      I[a] || (I[a] = {}), I[a].nav_muhtadi = n[a], I[a].mhT = n[a];
    });
  } catch (_unused109) {}
  try {
    for (var e = -1, t = 0; t < tabs.length; t++) tabs[t][0] == "fatwa" && (e = t);
    e < 0 && (e = tabs.length - 1), tabs.splice(e + 1, 0, ["muhtadi", "🌱", "بوابة المهتدين الجدد"]), buildNav();
  } catch (_unused110) {}
})();
;
(function () {
  var s = {
    ar: "الجمعيات الخيرية",
    en: "Charities",
    fr: "Associations caritatives",
    ur: "خیراتی ادارے",
    id: "Lembaga amal",
    tr: "Hayır kurumları",
    es: "Organizaciones benéficas",
    hi: "धर्मार्थ संस्थाएँ",
    bn: "দাতব্য সংস্থা",
    pt: "Instituições de caridade",
    ru: "Благотворительные фонды",
    ja: "寄付・慈善団体",
    zh: "慈善机构",
    de: "Hilfsorganisationen",
    sw: "Taasisi za hisani",
    fa: "مؤسسات خیریه"
  };
  try {
    Object.keys(s).forEach(function (a) {
      I[a] || (I[a] = {}), I[a].nav_charity = s[a], I[a].chT = s[a];
    });
  } catch (_unused111) {}
  try {
    for (var i = -1, t = 0; t < tabs.length; t++) tabs[t][0] == "sites" && (i = t);
    i < 0 && (i = tabs.length - 1), tabs.splice(i + 1, 0, ["charity", "🤝", "الجمعيات الخيرية"]);
    for (var e = -1, r = 0; r < GRP.length; r++) if (GRP[r][1].indexOf("sites") >= 0) {
      e = r;
      break;
    }
    e >= 0 && GRP[e][1].push("charity"), buildNav();
  } catch (_unused112) {}
})();
;
(function () {
  var f = {
    ar: "رجال حول الرسول",
    en: "Men Around the Prophet",
    fr: "Les Compagnons du Prophète",
    ur: "صحابہ کرام",
    id: "Para Sahabat",
    tr: "Sahabeler",
    es: "Los Compañeros",
    hi: "सहाबा",
    bn: "সাহাবাগণ",
    pt: "Os Companheiros",
    ru: "Сподвижники",
    ja: "教友たち",
    zh: "圣门弟子",
    de: "Die Gefährten",
    sw: "Masahaba",
    fa: "یاران پیامبر"
  };
  try {
    Object.keys(f).forEach(function (a) {
      I[a] || (I[a] = {}), I[a].nav_rijal = f[a];
    });
  } catch (_unused113) {}
  try {
    if (!tabs.some(function (a) {
      return a[0] === "rijal";
    })) {
      for (var e = -1, t = 0; t < tabs.length; t++) tabs[t][0] === "asma" && (e = t);
      e < 0 && (e = tabs.length - 1), tabs.splice(e + 1, 0, ["rijal", "▶", "رجال حول الرسول"]);
    }
    for (var h = !1, r = 0; r < GRP.length; r++) if (GRP[r][1].indexOf("rijal") < 0 && GRP[r][1].indexOf("hadith") >= 0) {
      GRP[r][1].push("rijal"), h = !0;
      break;
    }
    if (!h) {
      for (var n = 0; n < GRP.length; n++) if (GRP[n][1].indexOf("rijal") < 0) {
        GRP[n][1].push("rijal");
        break;
      }
    }
    buildNav();
  } catch (_unused114) {}
})();
;
window.BKOK = function (k) {
  var EX = ["asma9", "hc", "th", "lg", "pl", "qfs", "sami.bigmode", "sami.lastSura", "jq_pos", "jq_read", "jq_last", "jq_hf", "jq_days", "jq_pins", "jq_sn", "jq_kids1", "jq_rayk", "jq_senior", "jq_z", "jq_wird_off", "jqc_kh", "jqc_mn", "jqc_sl"],
    PR = ["jq_wird_", "jq_hero_", "akp:"],
    NO = ["jq_me", "sami_me", "vc_owner", "jq_ir", "jq_zk", "jq_bk_prev"];
  if (!k || NO.indexOf(k) >= 0) return false;
  if (EX.indexOf(k) >= 0) return true;
  for (var i = 0; i < PR.length; i++) if (k.indexOf(PR[i]) === 0) return true;
  return false;
};
window.BKLBL = {
  "jq_pos": "آخر موضع قراءة",
  "jq_read": "علامات القراءة",
  "jq_last": "آخر سورة",
  "jq_hf": "الحفظ",
  "jq_days": "أيام الورد",
  "jqc_kh": "الختمة",
  "jqc_mn": "المناسك",
  "jqc_sl": "الصلاة على النبي",
  "asma9": "أسماء الله",
  "jq_pins": "المحفوظات",
  "jq_sn": "السنن",
  "jq_kids1": "تقدّم الأطفال",
  "jq_rayk": "تقييم الموقع",
  "lg": "اللغة",
  "th": "المظهر",
  "qfs": "حجم الخط",
  "sami.bigmode": "الوضع الكبير",
  "jq_senior": "وضع كبار السن",
  "hc": "الإعدادات",
  "pl": "المدينة",
  "jq_z": "تكبير الصفحة"
};
window.BKNAME = function (k) {
  if (BKLBL[k]) return BKLBL[k];
  if (k.indexOf("jq_wird_") === 0) return "ورد سورة";
  if (k.indexOf("jq_hero_") === 0) return "الآية اليومية";
  if (k.indexOf("akp:") === 0) return "تقدّم الأذكار";
  return "إعداد";
};
window.BKSUM = function (keys) {
  var seen = {},
    out = [];
  keys.forEach(function (k) {
    var n = BKNAME(k);
    if (!seen[n]) {
      seen[n] = 1;
      out.push(n);
    }
  });
  return out.join("، ");
};
;
(function () {
  function d() {
    var e = [];
    try {
      for (var n = 0; n < localStorage.length; n++) {
        var t = localStorage.key(n);
        window.BKOK(t) && e.push(t);
      }
    } catch (_unused115) {}
    return e;
  }
  function r(e, n) {
    var t = document.getElementById("bk_msg");
    t && (t.textContent = e, t.style.color = n ? "#b00020" : "#0e7490");
  }
  window.bkSave = function () {
    var e = {
        app: "jannat-alquran",
        v: 2,
        saved: new Date().toISOString(),
        data: {}
      },
      n = 0;
    if (d().forEach(function (o) {
      try {
        e.data[o] = localStorage.getItem(o), n++;
      } catch (_unused116) {}
    }), !n) {
      r("لا توجد بيانات محفوظة بعد لتنسخها.", 1);
      return;
    }
    var t = new Date(),
      a = "jannat-backup-" + t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2) + ".json",
      i = !1;
    try {
      i = dlBlob(new Blob([JSON.stringify(e)], {
        type: "application/json"
      }), a);
    } catch (_unused117) {}
    r(i ? "تم حفظ النسخة في ملف باسم " + a + " (عدد العناصر: " + (window.bkArNum && window.bkArNum(n) || n) + "). احتفظ به في مكان آمن." : "تعذّر إنشاء الملف على هذا المتصفح.", !i);
  }, window.bkPick = function () {
    var e = document.getElementById("bk_file");
    e && (e.value = "", e.click());
  }, window.bkLoad = function (e) {
    var n = e.files && e.files[0];
    if (n) {
      var t = new FileReader();
      t.onerror = function () {
        r("تعذّرت قراءة الملف.", 1);
      }, t.onload = function () {
        var a;
        try {
          a = JSON.parse(t.result);
        } catch (_unused118) {
          r("هذا الملف ليس نسخة احتياطية صحيحة.", 1);
          return;
        }
        if (!a || a.app !== "jannat-alquran" || !a.data || _typeof(a.data) != "object") {
          r("هذا الملف ليس نسخة احتياطية من جَنَّةُ القُرءَانِ.", 1);
          return;
        }
        if (a.v !== 2 && a.v !== 1) {
          r("هذه النسخة بإصدار غير معروف للموقع. حدّث الصفحة وحاول مرة أخرى.", 1);
          return;
        }
        var BKVAL = function BKVAL(k, v) {
          if (k === "jq_z") {
            var n = parseFloat(v);
            return isFinite(n) && n >= 0.5 && n <= 3;
          }
          if (k === "qfs") {
            var m = parseFloat(v);
            return isFinite(m) && m >= 12 && m <= 40;
          }
          return true;
        };
        var i = Object.keys(a.data).filter(function (o) {
          return window.BKOK(o) && typeof a.data[o] == "string" && BKVAL(o, a.data[o]);
        });
        if (!i.length) {
          r("الملف لا يحتوي على بيانات تخص الموقع.", 1);
          return;
        }
        var ch = i.filter(function (o) {
          return localStorage.getItem(o) !== a.data[o];
        });
        if (!ch.length) {
          r("مفيش أي فرق: بياناتك الحالية هي هي اللي في الملف (" + (window.bkCnt && window.bkCnt(i.length) || i.length) + ").", 0);
          return;
        }
        if (confirm("النسخة فيها " + (window.bkCnt && window.bkCnt(i.length) || i.length) + " — هيتغيّر عندك " + (window.bkCnt && window.bkCnt(ch.length) || ch.length) + ":\n" + window.BKSUM(ch) + "\n\nهنحفظ نسخة من وضعك الحالي في ملف الأول قبل ما نكتب. نكمّل؟")) {
          try {
            var pv = {
              app: "jannat-alquran",
              v: 2,
              saved: new Date().toISOString(),
              data: {}
            };
            ch.forEach(function (o) {
              pv.data[o] = localStorage.getItem(o);
            });
            localStorage.setItem("jq_bk_prev", JSON.stringify(pv));
            var dt = new Date();
            dlBlob(new Blob([JSON.stringify(pv)], {
              type: "application/json"
            }), "jannat-backup-قبل-الاستعادة-" + dt.getFullYear() + "-" + ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2) + ".json");
          } catch (_unused119) {}
          try {
            ch.forEach(function (o) {
              localStorage.setItem(o, a.data[o]);
            });
          } catch (_unused120) {
            r("تعذّر الحفظ: مساحة المتصفح ممتلئة أو التخزين معطّل.", 1);
            return;
          }
          r("تمت الاستعادة (" + (window.bkCnt && window.bkCnt(ch.length) || ch.length) + "). ووضعك القديم اتحفظ في ملف نزل على جهازك. جارٍ إعادة تحميل الصفحة…"), setTimeout(function () {
            location.reload();
          }, 900);
        }
      }, t.readAsText(n);
    }
  };
  var l = document.querySelector("#mutab .card");
  if (l && !document.getElementById("bk_box")) {
    var c = document.createElement("div");
    c.id = "bk_box", c.className = "rjnote", c.style.cssText = "margin-top:18px;padding:12px;border:2px solid #6ba3bd;border-radius:14px", c.innerHTML = '<h3 style="margin:0 0 6px;font-size:20px">نسخة احتياطية من تقدمك</h3><p style="margin:4px 0;font-size:17px;line-height:1.9">ختمتك وورْدك وعلاماتك وإعداداتك محفوظة في هذا الجهاز فقط. احفظ نسخة في ملف، وإذا غيّرت الهاتف أو مسحت بيانات المتصفح ارفع الملف لتعود كما كنت. يعمل بدون إنترنت ولا يُرسل شيئًا لأي مكان.</p><div class="bk"><button type="button" onclick="bkSave()">حفظ نسخة في ملف</button><button type="button" onclick="bkPick()">استعادة من ملف</button></div><input type="file" id="bk_file" accept=".json,application/json" style="display:none" onchange="bkLoad(this)"><p id="bk_msg" style="margin:6px 0;font-size:17px;line-height:1.8"></p>', l.appendChild(c);
  }
})();
;
(function () {
  function f(t) {
    var r = t.match(/rgba?\(([^)]+)\)/);
    if (!r) return null;
    var e = r[1].split(",").map(parseFloat);
    return {
      r: e[0],
      g: e[1],
      b: e[2],
      a: e.length > 3 ? e[3] : 1
    };
  }
  function l(t) {
    function r(e) {
      return e /= 255, e <= .03928 ? e / 12.92 : Math.pow((e + .055) / 1.055, 2.4);
    }
    return .2126 * r(t.r) + .7152 * r(t.g) + .0722 * r(t.b);
  }
  function h(t, r) {
    var e = l(t),
      n = l(r);
    if (e < n) {
      var a = e;
      e = n, n = a;
    }
    return (e + .05) / (n + .05);
  }
  var S = {
    r: 23,
    g: 57,
    b: 74,
    a: 1
  };
  function w(t) {
    for (var r = t; r && r.nodeType == 1 && !(r.tagName == "BODY" || r.tagName == "HTML");) {
      var e = getComputedStyle(r),
        n = f(e.backgroundColor);
      if (n && n.a > .6) return n;
      if (e.backgroundImage && e.backgroundImage != "none") return null;
      r = r.parentElement;
    }
    return {
      r: 18,
      g: 48,
      b: 63,
      a: 1
    };
  }
  function b(t, r, e, n) {
    t.hasAttribute("data-dk" + n) || t.setAttribute("data-dk" + n, t.style.getPropertyValue(r) || "-"), t.style.setProperty(r, e, "important"), t.classList.add("dkf");
  }
  function A() {
    if (document.body.classList.contains("dark")) {
      var t = document.querySelector("section.on");
      if (t) {
        for (var r = t.querySelectorAll("*"), e = 0; e < r.length; e++) {
          var n = r[e],
            a = n.tagName;
          if (!(a == "SVG" || a == "svg" || a == "IMG" || a == "IFRAME" || a == "PATH" || a == "INPUT" || a == "SELECT" || a == "OPTION" || a == "CANVAS" || a == "A" && n.classList.contains("rjv")) && !(n.classList.contains("rjv") || n.closest && n.closest(".rjv"))) {
            var i = getComputedStyle(n);
            if (i.display != "none") {
              var m = f(i.backgroundColor);
              m && m.a > .6 && l(m) > .55 && !(i.backgroundImage && i.backgroundImage != "none") && b(n, "background-color", "#17394a", "b");
            }
          }
        }
        for (var v = 0; v < r.length; v++) {
          for (var u = r[v], p = 0, c = u.firstChild; c; c = c.nextSibling) if (c.nodeType == 3 && c.textContent.trim()) {
            p = 1;
            break;
          }
          if (p) {
            var y = getComputedStyle(u);
            if (!(y.display == "none" || y.visibility == "hidden")) {
              var o = f(y.color),
                k = w(u);
              if (!(!o || !k) && !(h(o, k) >= 4)) {
                if (u.tagName == "BUTTON" && o.r > 200 && o.g > 200) {
                  b(u, "background-color", "#3d5a6b", "b");
                  continue;
                }
                var d;
                u.tagName == "A" ? d = "#8fd0ff" : o.g > o.r + 15 && o.g >= o.b ? d = "#7fdfe0" : o.r > o.b + 40 && o.g > o.b ? d = "#e0b84a" : d = "#e6f1f5", b(u, "color", d, "c");
              }
            }
          }
        }
      }
    }
  }
  function T() {
    [].slice.call(document.querySelectorAll(".dkf")).forEach(function (t) {
      ["b:background-color", "c:color"].forEach(function (r) {
        var e = r.split(":")[0],
          n = r.split(":")[1],
          a = "data-dk" + e;
        if (t.hasAttribute(a)) {
          var i = t.getAttribute(a);
          i == "-" ? t.style.removeProperty(n) : t.style.setProperty(n, i), t.removeAttribute(a);
        }
      }), t.classList.remove("dkf");
    });
  }
  var g = 0;
  function s() {
    clearTimeout(g), g = setTimeout(A, 160);
  }
  window.dkGuard = s;
  try {
    var L = window.show;
    window.show = function () {
      var t = L.apply(this, arguments);
      return s(), setTimeout(s, 900), t;
    };
    var C = window.toggleTheme;
    window.toggleTheme = function () {
      var t = C.apply(this, arguments);
      return document.body.classList.contains("dark") ? s() : T(), t;
    }, new MutationObserver(function () {
      document.body.classList.contains("dark") && s();
    }).observe(document.body, {
      childList: !0,
      subtree: !0
    }), document.body.classList.contains("dark") && s();
  } catch (_unused121) {}
})();
;
(function () {
  var m = "jq_nt";
  function f() {
    try {
      var e = JSON.parse(localStorage.getItem(m) || "{}");
      return {
        on: !!e.on,
        m: e.m || "05:30",
        e: e.e || "17:30",
        last: e.last || {}
      };
    } catch (_unused122) {
      return {
        on: !1,
        m: "05:30",
        e: "17:30",
        last: {}
      };
    }
  }
  function d(e) {
    try {
      localStorage.setItem(m, JSON.stringify(e));
    } catch (_unused123) {}
  }
  function y() {
    var e = new Date();
    return e.getFullYear() + "-" + (e.getMonth() + 1) + "-" + e.getDate();
  }
  function w(e) {
    var t = (e || "").split(":");
    return +t[0] * 60 + +t[1];
  }
  function o(e, t) {
    var n = document.getElementById("nt_msg");
    n && (n.textContent = e, n.style.color = t ? "#b00020" : "#0e7490");
  }
  function v(e, t) {
    var n = e == "m" ? "أذكار الصباح" : "أذكار المساء",
      r = t ? "هذا تنبيه تجريبي. هكذا سيظهر تذكير الأذكار." : e == "m" ? "حان وقت أذكار الصباح. اضغط لفتحها." : "حان وقت أذكار المساء. اضغط لفتحها.",
      i = {
        body: r,
        icon: "/brand/jannat-v1/icon-192.png?v=2",
        tag: "jq-" + e,
        lang: "ar",
        dir: "rtl",
        data: {
          url: "./#adhkar"
        }
      };
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.ready) return navigator.serviceWorker.ready.then(function (a) {
        return a.showNotification(n, i);
      }).catch(function () {
        try {
          new Notification(n, i);
        } catch (_unused124) {}
      }), !0;
    } catch (_unused125) {}
    try {
      return new Notification(n, i), !0;
    } catch (_unused126) {
      return !1;
    }
  }
  function l() {
    var e = f();
    if (!(!e.on || !("Notification" in window) || Notification.permission !== "granted")) {
      var t = new Date(),
        n = t.getHours() * 60 + t.getMinutes(),
        r = y(),
        i = !1;
      ["m", "e"].forEach(function (a) {
        var s = w(e[a]);
        isNaN(s) || n >= s && n - s < 180 && e.last[a] !== r && (e.last[a] = r, i = !0, v(a, !1));
      }), i && d(e);
    }
  }
  window.ntTick = l, window.ntToggle = function (e) {
    var t = f();
    if (!e.checked) {
      t.on = !1, d(t), o("تم إيقاف التنبيهات.");
      return;
    }
    if (!("Notification" in window)) {
      e.checked = !1, o("هذا المتصفح لا يدعم التنبيهات.", 1);
      return;
    }
    if (Notification.permission === "denied") {
      e.checked = !1, o("التنبيهات محجوبة لهذا الموقع. يمكنك السماح بها من إعدادات الموقع في المتصفح.", 1);
      return;
    }
    var n = function n(i) {
      i === "granted" ? (t.on = !0, d(t), o("تم التفعيل. سيظهر التنبيه في الأوقات التي اخترتها."), l()) : (e.checked = !1, t.on = !1, d(t), o("لم تُمنح الصلاحية، لذلك لم تُفعَّل التنبيهات. لن نطلبها مرة أخرى.", 1));
    };
    try {
      var r = Notification.requestPermission(function (i) {
        n(i);
      });
      r && r.then && r.then(n);
    } catch (_unused127) {
      e.checked = !1, o("تعذّر طلب الصلاحية.", 1);
    }
  }, window.ntTime = function (e, t) {
    var n = f();
    n[e] = t, n.last && (n.last[e] = ""), d(n), o("تم حفظ الوقت."), l();
  }, window.ntTest = function () {
    if (!("Notification" in window)) {
      o("هذا المتصفح لا يدعم التنبيهات.", 1);
      return;
    }
    if (Notification.permission !== "granted") {
      o("فعّل التنبيهات أولًا.", 1);
      return;
    }
    o(v("m", !0) ? "أُرسل التنبيه التجريبي." : "تعذّر إظهار التنبيه.", 0);
  };
  function p(e) {
    for (var t = "٠١٢٣٤٥٦٧٨٩", n = function n(x) {
        return String(x).replace(/\d/g, function (N) {
          return t[+N];
        });
      }, r = "", i = 0; i < 24; i++) for (var a = 0; a < 60; a += 30) {
      var s = (i < 10 ? "0" : "") + i + ":" + (a ? "30" : "00"),
        g = i % 12;
      g === 0 && (g = 12), r += '<option value="' + s + '"' + (s === e ? " selected" : "") + ">" + n(g) + (a ? " و" + n(a) : "") + (i < 12 ? " ص" : " م") + "</option>";
    }
    return r;
  }
  var h = document.getElementById("adhkar");
  if (h && !document.getElementById("nt_box")) {
    var c = f(),
      u = document.createElement("div");
    u.className = "card", u.id = "nt_box", u.innerHTML = "<h2><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5-6.7V3.5a2 2 0 0 0-4 0v.8A7 7 0 0 0 5 11v5l-2 2v1h18v-1z\"/></svg> \u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062D \u0648\u0627\u0644\u0645\u0633\u0627\u0621</h2><p class=\"src\" style=\"text-align:right;font-size:16px;line-height:1.8\">\u0627\u062E\u062A\u064A\u0627\u0631\u064A. \u062A\u064F\u0641\u0639\u0651\u0644\u0647 \u0623\u0646\u062A \u0648\u062A\u062E\u062A\u0627\u0631 \u0627\u0644\u0648\u0642\u062A \u0648\u062A\u0648\u0642\u0641\u0647 \u0645\u062A\u0649 \u0634\u0626\u062A. \u0644\u0627 \u064A\u0648\u062C\u062F \u062E\u0627\u062F\u0645 \u0648\u0644\u0627 \u064A\u064F\u0631\u0633\u0644 \u0634\u064A\u0621 \u0644\u0623\u064A \u0645\u0643\u0627\u0646. \u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u064A\u0638\u0647\u0631 \u0645\u0627 \u062F\u0627\u0645 \u0627\u0644\u0645\u0648\u0642\u0639 \u0645\u0641\u062A\u0648\u062D\u064B\u0627 \u0623\u0648 \u0645\u062B\u0628\u0651\u062A\u064B\u0627 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0648\u0639\u0627\u0645\u0644\u064B\u0627 \u0641\u064A \u0627\u0644\u062E\u0644\u0641\u064A\u0629\u060C \u0648\u0644\u0627 \u064A\u0638\u0647\u0631 \u0625\u0630\u0627 \u0623\u064F\u063A\u0644\u0642 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062A\u0645\u0627\u0645\u064B\u0627.</p><label style=\"display:flex;gap:10px;align-items:center;font-size:20px;margin:10px 0\"><input type=\"checkbox\" id=\"nt_on\" style=\"width:26px;height:26px\" onchange=\"ntToggle(this)\"> \u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A</label><div class=\"nt-row\" style=\"display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:19px;margin:8px 0\"><label>\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062D <select id=\"nt_m\" style=\"font-size:20px;padding:8px;min-height:46px;min-width:150px\" onchange=\"ntTime('m',this.value)\">" + p(c.m) + "</select></label><label>\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621 <select id=\"nt_e\" style=\"font-size:20px;padding:8px;min-height:46px;min-width:150px\" onchange=\"ntTime('e',this.value)\">" + p(c.e) + '</select></label></div><div class="bk"><button type="button" onclick="ntTest()">تنبيه تجريبي</button></div><p id="nt_msg" style="margin:6px 0;font-size:17px;line-height:1.8"></p>', h.appendChild(u), document.getElementById("nt_m").value = c.m, document.getElementById("nt_e").value = c.e, ["m", "e"].forEach(function (e) {
      var t = document.getElementById("nt_" + e);
      if (t && t.value !== c[e]) {
        var n = document.createElement("option");
        n.value = c[e] || "06:00", n.textContent = c[e] || "06:00", t.appendChild(n), t.value = n.value;
      }
    }), document.getElementById("nt_on").checked = c.on && "Notification" in window && Notification.permission === "granted";
  }
  setInterval(l, 3e4), document.addEventListener("visibilitychange", function () {
    document.hidden || l();
  }), setTimeout(l, 4e3);
})();
;
(function () {
  var l = ["2:152", "2:153", "2:155", "2:186", "2:286", "3:139", "3:159", "3:173", "3:185", "4:28", "5:2", "6:162", "7:56", "8:46", "9:51", "9:129", "10:62", "11:88", "12:87", "13:11", "13:28", "14:7", "15:99", "16:90", "16:97", "17:9", "17:23", "17:80", "18:10", "18:46", "20:14", "20:25", "21:87", "23:118", "25:63", "28:77", "29:69", "31:17", "33:56", "39:10", "39:53", "40:60", "41:34", "42:19", "47:7", "49:10", "49:13", "55:60", "57:4", "59:18", "64:16", "65:2", "65:3", "67:2", "73:8", "93:3", "94:5", "94:6"],
    m = "https://api.alquran.cloud/v1/ayah/";
  function r(t) {
    return String(t).replace(/[&<>]/g, function (e) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;"
      }[e];
    });
  }
  function u() {
    var t = new Date();
    return Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5);
  }
  function c(t) {
    var e = NWD[t];
    if (!e) return "";
    var n = String(e.x || "").match(/\(\s*رواه[^)]*\)\s*$/),
      a = String(e.x || "").replace(/\(\s*رواه[^)]*\)\s*$/, "").trim(),
      i = n ? n[0].replace(/^\(|\)$/g, "").trim() : "";
    return '<div class="note" style="font-size:16px;margin:0 0 6px">حديث</div><div id="dm_t" style="font-size:21px;line-height:2;text-align:right;max-height:9.5em;overflow:hidden">' + r(a) + '</div><button type="button" class="b" id="dm_more" style="margin:6px 0" onclick="dmMore()">اقرأ الحديث كاملًا</button>' + (e.b ? '<div style="font-size:19px;line-height:1.9;margin:6px 0"><b>الفائدة:</b> ' + r(e.b) + "</div>" : "") + '<div class="src" style="font-size:16px;line-height:1.8">المصدر: الأربعون النووية للإمام النووي، ' + r(e.t || "") + (i ? " · " + r(i.length > 140 ? i.slice(0, 140) + "…" : i) : "") + "</div>";
  }
  window.dmMore = function () {
    var t = document.getElementById("dm_t"),
      e = document.getElementById("dm_more");
    if (t) {
      var n = t.style.maxHeight == "none";
      t.style.maxHeight = n ? "9.5em" : "none", e.textContent = n ? "اقرأ الحديث كاملًا" : "إخفاء";
    }
  };
  function g(t, e, n) {
    var a = e.surah.name.replace("سُورَةُ ", ""),
      i = String(e.text).replace(/^\uFEFF/, "").trim();
    return '<div class="note" style="font-size:16px;margin:0 0 6px">آية</div><div class="ayah" style="font-size:25px;line-height:2.2">﴿' + r(i) + '﴾</div><div class="src" style="font-size:17px;margin:2px 0 8px">سورة ' + r(a) + " - آية " + e.numberInSurah + '</div><div style="font-size:19px;line-height:1.95;text-align:right"><b>التفسير الميسر:</b> ' + r(String(n.text).trim()) + '</div><div class="src" style="font-size:16px;line-height:1.8;margin-top:6px">المصدر: نص القرآن من مشروع تنزيل (tanzil.net)، والتفسير الميسر من مجمع الملك فهد لطباعة المصحف الشريف.</div>';
  }
  function d() {
    var t = document.getElementById("dm_c");
    if (t) {
      if (typeof NWD === "undefined" || !NWD || !NWD.length) {
        setTimeout(d, 700);
        return;
      }
      var e = u(),
        n = e % 2 === 0,
        a = Math.floor(e / 2),
        i = a % NWD.length;
      if (!n) {
        t.innerHTML = c(i);
        return;
      }
      var h = l[a % l.length],
        v = !1;
      (window.__jqAyahP || fetch(m + h + "/editions/quran-uthmani,ar.muyassar").then(function (s) {
        if (!s.ok) throw 0;
        return s.json();
      })).then(function (s) {
        var o = s.data;
        if (!o || o.length < 2 || !o[0].text || !o[1].text) throw 0;
        t.innerHTML = g(h, o[0], o[1]), v = !0;
      }).catch(function () {
        t.innerHTML = c(i) + '<p class="src" style="font-size:15px">تعذّر تحميل آية اليوم الآن، فعرضنا حديث اليوم بدلًا منها.</p>';
      });
    }
  }
  if (window.dmRender = d, document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () {
    try {
      d();
    } catch (_unused128) {}
  });else try {
    d();
  } catch (_unused129) {}
})();
;
(function () {
  var M = [["أخضر هادئ", ["#0b4f43", "#1595a8"], "#ffffff", "#d9f3ea"], ["ليل أزرق", ["#0b1d27", "#16465c"], "#ffffff", "#bcd9e6"], ["رمل", ["#f6ecd7", "#e6d3a8"], "#2b2a1f", "#5a4a22"], ["سماء", ["#cfe8f7", "#8fd0ee"], "#0d2f3f", "#1d5873"], ["ليلكي", ["#2b2150", "#5b4b8f"], "#ffffff", "#d9d0f0"]],
    P = null,
    v = "a",
    m = 1,
    B = 0,
    b = null,
    A = null,
    C = [];
  function l(n) {
    return document.getElementById(n);
  }
  function j(n) {
    return String(n).replace(/\d/g, function (t) {
      return "٠١٢٣٤٥٦٧٨٩"[t];
    });
  }
  function o(n, t) {
    var e = l("cg_msg");
    e && (e.textContent = n || "", e.style.color = t ? "#b00020" : "#0e7490");
  }
  function R(n) {
    return String(n.x || "").replace(/\s*\(\s*رواه[^)]*\)/, "").trim();
  }
  function L(n) {
    var t = String(n.x || "").match(/\(\s*رواه[^)]*\)/);
    if (!t) return "";
    var e = [];
    return ["البخاري", "مسلم", "الترمذي", "أبو داود", "النسائي", "ابن ماجه", "أحمد"].forEach(function (r) {
      t[0].indexOf(r) >= 0 && e.push(r);
    }), e.length ? "رواه " + e.join(" و ") : "";
  }
  function w() {
    ["cg_ta", "cg_th"].forEach(function (n) {
      var t = l(n);
      t && (t.style.cssText = n == "cg_ta" && v == "a" || n == "cg_th" && v == "h" ? "background:#0e7490;color:#fff" : "");
    }), [1, 2].forEach(function (n) {
      var t = l("cg_z" + n);
      t && (t.style.cssText = m == n ? "background:#0e7490;color:#fff" : "");
    }), [].slice.call(document.querySelectorAll("#cg_bg button")).forEach(function (n, t) {
      n.style.outline = t == B ? "4px solid #0e7490" : "none";
    });
  }
  window.cgType = function (n) {
    v = n, l("cg_pa").style.display = n == "a" ? "block" : "none", l("cg_ph").style.display = n == "h" ? "block" : "none", w(), cgDraw();
  }, window.cgCustom = function (n, t) {
    P = {
      main: n,
      quote: !1,
      sub: "",
      src: t
    }, v = "c", l("cg_pa").style.display = "none", l("cg_ph").style.display = "none", show("cards"), cgInit(), w(), cgDraw();
  }, window.cgSize = function (n) {
    m = n, w(), cgDraw();
  }, window.cgBg = function (n) {
    B = n, w(), cgDraw();
  }, window.cgSur = function () {
    var n = A && A[+l("cg_s").value - 1],
      t = l("cg_n");
    if (t.innerHTML = "", !!n) for (var e = 1; e <= n.numberOfAyahs; e++) {
      var r = document.createElement("option");
      r.value = e, r.textContent = j(e), t.appendChild(r);
    }
  };
  function N() {
    fetch("https://api.alquran.cloud/v1/surah").then(function (n) {
      if (!n.ok) throw 0;
      return n.json();
    }).then(function (n) {
      A = n.data;
      var t = l("cg_s");
      t.innerHTML = "", A.forEach(function (e) {
        var r = document.createElement("option");
        r.value = e.number, r.textContent = j(e.number) + " - " + e.name.replace("سُورَةُ ", ""), t.appendChild(r);
      }), cgSur();
    }).catch(function () {
      o("تعذّر تحميل قائمة السور. تأكد من الاتصال.", 1);
    });
  }
  window.cgLoadAyah = function () {
    var n = +l("cg_s").value,
      t = +l("cg_n").value;
    if (!n || !t) {
      o("اختر السورة ورقم الآية.", 1);
      return;
    }
    o("جارٍ التحميل…"), fetch("https://api.alquran.cloud/v1/ayah/" + n + ":" + t + "/editions/quran-uthmani,ar.muyassar").then(function (e) {
      if (!e.ok) throw 0;
      return e.json();
    }).then(function (e) {
      var r = e.data;
      if (!r || r.length < 2 || !r[0].text) throw 0;
      var a = String(r[0].text).replace(/^\uFEFF/, "").trim();
      n == 1 && t == 1 || (a = stripBas(a)), b = {
        text: a,
        taf: String(r[1].text || "").trim(),
        ref: "سورة " + r[0].surah.name.replace("سُورَةُ ", "") + " - آية " + j(r[0].numberInSurah)
      }, o(""), cgDraw();
    }).catch(function () {
      b = null, o("تعذّر تحميل الآية الآن. تأكد من الاتصال.", 1);
    });
  };
  function O() {
    if (v == "c") return P;
    if (v == "a") {
      if (!b) return null;
      var n = l("cg_tf").checked;
      return {
        main: b.text,
        quote: !0,
        sub: n ? "التفسير الميسر: " + b.taf : "",
        src: b.ref + (n ? " · التفسير الميسر" : "")
      };
    }
    var t = C[+l("cg_h").value];
    return t ? {
      main: R(t),
      quote: !1,
      sub: t.b ? "الفائدة: " + t.b : "",
      src: "الأربعون النووية، " + (t.t || "") + (L(t) ? " · " + L(t) : "")
    } : null;
  }
  function G(n, t, e, r, a, c, S, h) {
    for (var g = [], d = a, f; d >= c; d -= 2) if (n.font = _AF(d, S), g = _wrap(n, t, e), f = Math.round(d * h), g.length * f <= r) return {
      fs: d,
      lines: g,
      lh: f,
      cut: !1
    };
    for (var u = [], _ = 0, x = 0; x < g.length && !(_ + f > r); x++) u.push(g[x]), _ += f;
    return u.length && (u[u.length - 1] = u[u.length - 1].replace(/\s+\S*$/, "") + "…"), {
      fs: c,
      lines: u,
      lh: f,
      cut: !0
    };
  }
  function z(n, t, e) {
    var r = n,
      a = r.getContext("2d");
    r.width = t, r.height = e;
    var c = M[B],
      S = a.createLinearGradient(0, 0, t * .3, e);
    S.addColorStop(0, c[1][0]), S.addColorStop(1, c[1][1]), a.fillStyle = S, a.fillRect(0, 0, t, e);
    var h = O();
    if (a.textAlign = "center", a.textBaseline = "middle", a.direction = "rtl", a.strokeStyle = c[3], a.globalAlpha = .45, a.lineWidth = 3, _rr(a, 40, 40, t - 80, e - 80, 36), a.stroke(), a.globalAlpha = 1, !h) {
      a.fillStyle = c[2], a.font = _AF(46, 600), a.fillText("اختر آية أو حديثًا لتظهر البطاقة", t / 2, e / 2);
      return;
    }
    var g = e * .09,
      d = e - 190,
      f = d - g,
      u = t - 200,
      _ = !!h.sub,
      x = _ ? f * .56 : f - 150,
      Y = (h.quote ? "﴿ " + h.main + " ﴾" : h.main).replace(/\s+/g, " "),
      s = G(a, Y, u, x, m == 1 ? 78 : 70, 28, 600, 1.75),
      i = null;
    _ && (i = G(a, h.sub.replace(/\s+/g, " "), u, f - s.lines.length * s.lh - 170, 44, 24, 500, 1.65));
    var Z = s.lines.length * s.lh + (i ? 60 + i.lines.length * i.lh : 0) + 90,
      p = g + Math.max(0, (f - Z) / 2);
    a.fillStyle = c[2], a.font = _AF(s.fs, 600);
    for (var D = 0; D < s.lines.length; D++) a.fillText(s.lines[D], t / 2, p + D * s.lh + s.lh / 2);
    if (p += s.lines.length * s.lh + 30, i) {
      a.globalAlpha = .4, a.fillStyle = c[3], a.fillRect(t / 2 - 80, p, 160, 3), a.globalAlpha = 1, p += 30, a.fillStyle = c[3], a.font = _AF(i.fs, 500);
      for (var T = 0; T < i.lines.length; T++) a.fillText(i.lines[T], t / 2, p + T * i.lh + i.lh / 2);
      p += i.lines.length * i.lh + 10;
    }
    a.fillStyle = c[3], a.font = _AF(40, 600);
    for (var q = G(a, h.src, u, 100, 40, 28, 600, 1.4), F = 0; F < q.lines.length; F++) a.fillText(q.lines[F], t / 2, e - 150 + F * q.lh);
    a.globalAlpha = .75, a.fillStyle = c[3], a.font = '500 28px "Segoe UI",Tahoma,sans-serif', a.fillText("جَنَّةُ القُرءَانِ · samisaleh875-ai.github.io", t / 2, e - 72), a.globalAlpha = 1;
  }
  window.cgDraw = function () {
    var n = l("cg_cv");
    if (n) {
      var t = 1080,
        e = m == 1 ? 1920 : 1080,
        r = document.createElement("canvas");
      z(r, t, e), n.width = 540, n.height = e / 2;
      var a = n.getContext("2d");
      a.drawImage(r, 0, 0, 540, e / 2);
    }
  };
  function K(n) {
    var t = 1080,
      e = m == 1 ? 1920 : 1080,
      r = document.createElement("canvas");
    if (z(r, t, e), !O()) {
      o("اختر آية أو حديثًا أولًا.", 1);
      return;
    }
    r.toBlob(function (a) {
      if (!a) {
        o("تعذّر إنشاء الصورة.", 1);
        return;
      }
      n(a);
    }, "image/png");
  }
  window.cgSave = function () {
    K(function (n) {
      var t = dlBlob(n, "jannat-card-" + Date.now() + ".png");
      o(t ? "تم حفظ الصورة في التنزيلات." : "تعذّر حفظ الصورة على هذا المتصفح.", !t);
    });
  }, window.cgShare = function () {
    K(function (n) {
      var t = null;
      try {
        t = new File([n], "jannat-card.png", {
          type: "image/png"
        });
      } catch (_unused130) {}
      if (t && navigator.canShare && navigator.canShare({
        files: [t]
      })) navigator.share({
        files: [t],
        title: "جَنَّةُ القُرءَانِ"
      }).then(function () {
        o("تمت المشاركة.");
      }).catch(function () {
        o("أُلغيت المشاركة.");
      });else {
        var e = dlBlob(n, "jannat-card-" + Date.now() + ".png");
        o(e ? "المشاركة المباشرة غير متاحة هنا، فحفظنا الصورة في التنزيلات لتشاركها يدويًا." : "تعذّر الحفظ.", !e);
      }
    });
  };
  var U = !1;
  window.cgInit = function () {
    if (!U) {
      U = !0;
      var n = "";
      M.forEach(function (e, r) {
        n += '<button type="button" onclick="cgBg(' + r + ')" style="font-size:17px;padding:6px 12px;color:' + e[2] + ";background:linear-gradient(135deg," + e[1][0] + "," + e[1][1] + ')">' + e[0] + "</button>";
      }), l("cg_bg").innerHTML = n;
      var t = l("cg_h");
      C = [];
      try {
        NWD.forEach(function (e) {
          R(e).length <= 480 && C.push(e);
        });
      } catch (_unused131) {}
      C.forEach(function (e, r) {
        var a = document.createElement("option");
        a.value = r, a.textContent = e.t + (e.b ? " - " + e.b.slice(0, 28) : ""), t.appendChild(a);
      }), N(), w(), cgDraw();
    }
  };
  try {
    var $ = {
      ar: "بطاقات الصور",
      en: "Share Cards",
      fr: "Cartes à partager",
      ur: "تصویری کارڈ",
      id: "Kartu Gambar",
      tr: "Görsel Kartlar",
      es: "Tarjetas",
      hi: "चित्र कार्ड",
      bn: "ছবির কার্ড",
      pt: "Cartões",
      ru: "Карточки",
      ja: "画像カード",
      zh: "分享图片",
      de: "Bildkarten",
      sw: "Kadi za Picha",
      fa: "کارت تصویری"
    };
    if (Object.keys($).forEach(function (n) {
      I[n] || (I[n] = {}), I[n].nav_cards = $[n];
    }), !tabs.some(function (n) {
      return n[0] === "cards";
    })) {
      for (var E = -1, k = 0; k < tabs.length; k++) tabs[k][0] === "rijal" && (E = k);
      E < 0 && (E = tabs.length - 1), tabs.splice(E + 1, 0, ["cards", "▣", "بطاقات الصور"]);
    }
    for (var y = 0; y < GRP.length; y++) if (GRP[y][1].indexOf("rijal") >= 0) {
      GRP[y][1].indexOf("cards") < 0 && GRP[y][1].push("cards");
      break;
    }
    buildNav();
  } catch (_unused132) {}
})();
;
(function () {
  var e = document.getElementById("btt");
  if (!e) return;
  var t = !1;
  function n() {
    t = !1;
    var o = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (o < 500) {
      e.style.display = "none";
      return;
    }
    e.style.display = "flex";
    var i = document.getElementById("foot"),
      r = 16;
    if (i) {
      var d = i.getBoundingClientRect();
      d.top < window.innerHeight && (r = Math.round(window.innerHeight - d.top + 12));
    }
    e.style.bottom = r + "px";
  }
  window.addEventListener("scroll", function () {
    t || (t = !0, requestAnimationFrame(n));
  }, {
    passive: !0
  }), window.addEventListener("resize", n), e.addEventListener("click", function () {
    try {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    } catch (_unused133) {
      window.scrollTo(0, 0);
    }
  }), n();
})();
;
var SND = [{
  t: "السواك",
  x: "لَوْلاَ أَنْ أَشُقَّ عَلَى أُمَّتِي ـ أَوْ عَلَى النَّاسِ ـ لأَمَرْتُهُمْ بِالسِّوَاكِ مَعَ كُلِّ صَلاَةٍ",
  s: "صحيح البخاري، حديث رقم 887"
}, {
  t: "السحور",
  x: "تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً",
  s: "صحيح البخاري، حديث رقم 1923"
}, {
  t: "تعجيل الفطر",
  x: "لاَ يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ",
  s: "صحيح البخاري، حديث رقم 1957"
}, {
  t: "تحية المسجد",
  x: "إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَرْكَعْ رَكْعَتَيْنِ قَبْلَ أَنْ يَجْلِسَ",
  s: "صحيح البخاري، حديث رقم 444"
}, {
  t: "إفشاء السلام",
  x: "لاَ تَدْخُلُونَ الْجَنَّةَ حَتَّى تُؤْمِنُوا وَلاَ تُؤْمِنُوا حَتَّى تَحَابُّوا . أَوَلاَ أَدُلُّكُمْ عَلَى شَىْءٍ إِذَا فَعَلْتُمُوهُ تَحَابَبْتُمْ أَفْشُوا السَّلاَمَ بَيْنَكُمْ",
  s: "صحيح مسلم، حديث رقم 194"
}, {
  t: "لعق الأصابع بعد الطعام",
  x: "إِذَا أَكَلَ أَحَدُكُمْ طَعَامًا فَلاَ يَمْسَحْ يَدَهُ حَتَّى يَلْعَقَهَا أَوْ يُلْعِقَهَا",
  s: "صحيح مسلم، حديث رقم 5294"
}, {
  t: "التيمن",
  x: "كَانَ النَّبِيُّ صلى الله عليه وسلم يُعْجِبُهُ التَّيَمُّنُ فِي تَنَعُّلِهِ وَتَرَجُّلِهِ وَطُهُورِهِ وَفِي شَأْنِهِ كُلِّهِ",
  s: "صحيح البخاري، حديث رقم 168"
}, {
  t: "ركعتا الفجر",
  x: "رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا",
  s: "صحيح مسلم، حديث رقم 1688"
}, {
  t: "الصلاة النافلة في البيوت",
  x: "اجْعَلُوا مِنْ صَلاَتِكُمْ فِي بُيُوتِكُمْ وَلاَ تَتَّخِذُوهَا قُبُورًا",
  s: "صحيح مسلم، حديث رقم 1820"
}, {
  t: "ركعتان بعد الوضوء",
  x: "مَنْ تَوَضَّأَ نَحْوَ وُضُوئِي هَذَا، ثُمَّ صَلَّى رَكْعَتَيْنِ، لاَ يُحَدِّثُ فِيهِمَا نَفْسَهُ، غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
  s: "صحيح البخاري، حديث رقم 159"
}, {
  t: "التسمية والأكل باليمين",
  x: "يَا غُلاَمُ سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ وَكُلْ مِمَّا يَلِيكَ",
  s: "صحيح البخاري، حديث رقم 5376"
}];
function snGet() {
  try {
    var t = JSON.parse(localStorage.getItem("jq_sn") || "null");
    if (t && _typeof(t) == "object") return t;
  } catch (_unused134) {}
  return {
    n: 0,
    days: {},
    per: {}
  };
}
function snIdx() {
  var t = new Date();
  return Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5) % SND.length;
}
function snEsc(t) {
  return String(t).replace(/[&<>]/g, function (n) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;"
    }[n];
  });
}
function snRender() {
  var t = document.getElementById("sn_c");
  if (t) {
    var n = snIdx(),
      s = SND[n],
      e = snGet(),
      r = e.days[mbToday()],
      a = '<div style="font-size:21px;font-weight:700;margin:4px 0;color:#0e7490">' + snEsc(s.t) + '</div><div style="font-size:23px;line-height:2.1;padding:10px;border-radius:12px;background:#f4fafc;color:#17303a">' + snEsc(s.x) + '</div><div class="src" style="font-size:16px;line-height:1.8;margin-top:6px">' + mbAr(snEsc(s.s)) + "</div>";
    a += '<div class="bk" style="margin-top:8px">' + (r ? '<span style="font-size:19px;color:#0e7490;padding:8px">أحسنت، سجّلت تطبيق سنة اليوم</span>' : '<button type="button" onclick="snDone()">طبّقتُ سنة اليوم</button>') + '<button type="button" onclick="snNext()">سنة أخرى</button></div>', a += '<div style="font-size:19px;margin-top:6px">' + (e.n ? "طبّقت السنن <bdi><b>" + mbAr(e.n) + "</b></bdi> " + (e.n == 1 ? "مرة" : e.n <= 10 ? "مرات" : "مرة") : "لم تسجّل تطبيقًا بعد") + '</div><div class="src" style="font-size:15px">العدّاد محفوظ على جهازك فقط.</div>', t.innerHTML = a;
  }
}
function snDone() {
  var t = snGet(),
    n = mbToday();
  if (!t.days[n]) {
    t.days[n] = 1, t.n = (t.n || 0) + 1;
    var s = SND[snIdx()].t;
    t.per[s] = (t.per[s] || 0) + 1;
    try {
      localStorage.setItem("jq_sn", JSON.stringify(t));
    } catch (_unused135) {
      toast("تعذّر الحفظ");
    }
    try {
      var e = JSON.parse(localStorage.getItem("jq_hf") || "null") || {
        m: "d",
        s: 78,
        done: {},
        bad: [],
        wq: [],
        w: null,
        days: {},
        last: ""
      };
      e.days = e.days || {}, e.days[n] = 1, localStorage.setItem("jq_hf", JSON.stringify(e));
    } catch (_unused136) {}
    snRender();
  }
}
var SNO = 0;
function snNext() {
  SNO = (SNO + 1) % SND.length;
  var t = document.getElementById("sn_c"),
    n = SND[(snIdx() + SNO) % SND.length],
    s = snGet();
  t.querySelector("div").textContent = n.t, t.children[1].textContent = n.x, t.children[2].textContent = mbAr(n.s);
}
snRender();
;
var WSD = [{
  t: "محبة الخير للناس",
  x: "لا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
  s: "صحيح البخاري، حديث رقم 13"
}, {
  t: "سلامة الناس من لسانك ويدك",
  x: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ، وَالْمُهَاجِرُ مَنْ هَجَرَ مَا نَهَى اللَّهُ عَنْهُ",
  s: "صحيح البخاري، حديث رقم 10"
}, {
  t: "الغضب",
  x: "لاَ تَغْضَبْ",
  s: "صحيح البخاري، حديث رقم 6116"
}, {
  t: "القوة الحقيقية",
  x: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
  s: "صحيح البخاري، حديث رقم 6114"
}, {
  t: "الرحمة",
  x: "مَنْ لاَ يَرْحَمُ لاَ يُرْحَمُ",
  s: "صحيح البخاري، حديث رقم 6013"
}, {
  t: "تعلّم القرآن",
  x: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
  s: "صحيح البخاري، حديث رقم 5027"
}, {
  t: "النصيحة",
  x: "الدِّينُ النَّصِيحَةُ",
  s: "صحيح مسلم، حديث رقم 196"
}, {
  t: "الصدقة",
  x: "اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ، فَإِنْ لَمْ تَجِدْ فَبِكَلِمَةٍ طَيِّبَةٍ",
  s: "صحيح البخاري، حديث رقم 6023"
}, {
  t: "صلة الرحم",
  x: "لَيْسَ الْوَاصِلُ بِالْمُكَافِئِ، وَلَكِنِ الْوَاصِلُ الَّذِي إِذَا قَطَعَتْ رَحِمُهُ وَصَلَهَا",
  s: "صحيح البخاري، حديث رقم 5991"
}, {
  t: "المعروف",
  x: "لاَ تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ",
  s: "صحيح مسلم، حديث رقم 6690"
}, {
  t: "الحياء",
  x: "الْحَيَاءُ لاَ يَأْتِي إِلاَّ بِخَيْرٍ",
  s: "صحيح مسلم، حديث رقم 158"
}];
function wsEsc(e) {
  return String(e).replace(/[&<>]/g, function (t) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;"
    }[t];
  });
}
function wsInit() {
  var e = document.getElementById("ws_b");
  if (!(!e || e.getAttribute("data-ok"))) {
    e.setAttribute("data-ok", "1");
    var t = "";
    WSD.forEach(function (n, s) {
      t += '<div class="du_i" style="border:1px solid #9cc7dc;border-radius:12px;padding:12px;margin:10px 0"><div style="font-size:19px;font-weight:700;color:#0e7490">' + wsEsc(n.t) + '</div><div style="font-size:23px;line-height:2.1;margin-top:4px">' + wsEsc(n.x) + '</div><div class="src" style="font-size:16px;line-height:1.8;margin-top:6px">' + wsEsc(mbAr(n.s)) + '</div><div class="bk" style="margin-top:8px"><button type="button" onclick="wsCopy(' + s + ')">نسخ</button><button type="button" onclick="wsImg(' + s + ')">حفظ كصورة</button></div><div id="ws_m_' + s + '" class="src" style="font-size:16px;color:#0e7490;min-height:1.4em"></div></div>';
    }), e.innerHTML = t;
  }
}
function wsCopy(e) {
  var t = WSD[e],
    n = t.x + "\n\n" + mbAr(t.s) + "\n\u062C\u064E\u0646\u064E\u0651\u0629\u064F \u0627\u0644\u0642\u064F\u0631\u0621\u064E\u0627\u0646\u0650",
    s = function s() {
      var i = document.getElementById("ws_m_" + e);
      i && (i.textContent = "تم النسخ", setTimeout(function () {
        i.textContent = "";
      }, 2e3));
    };
  navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(n).then(s, function () {
    duCopy2(n, s);
  }) : duCopy2(n, s);
}
function wsImg(e) {
  var t = WSD[e];
  cgCustom(t.x, mbAr(t.s));
}
(function () {
  try {
    var e = {
      ar: "وصايا نبوية مختصرة",
      en: "Short Prophetic Counsels",
      fr: "Conseils prophétiques brefs",
      ur: "مختصر نبوی نصیحتیں",
      id: "Wasiat Nabi Singkat",
      tr: "Kısa Nebevi Öğütler",
      es: "Consejos proféticos breves",
      hi: "संक्षिप्त नबवी नसीहतें",
      bn: "সংক্ষিপ্ত নববী উপদেশ",
      pt: "Conselhos proféticos breves",
      ru: "Краткие наставления Пророка",
      ja: "預言者の短い教え",
      zh: "圣训简短嘱托",
      de: "Kurze prophetische Ratschläge",
      sw: "Mawaidha mafupi ya Mtume",
      fa: "سفارش‌های کوتاه نبوی"
    };
    if (Object.keys(e).forEach(function (i) {
      I[i] || (I[i] = {}), I[i].nav_wasaya = e[i];
    }), !tabs.some(function (i) {
      return i[0] === "wasaya";
    })) {
      for (var t = -1, n = 0; n < tabs.length; n++) tabs[n][0] === "duaa" && (t = n);
      t < 0 && (t = tabs.length - 1), tabs.splice(t + 1, 0, ["wasaya", "★", "وصايا نبوية مختصرة"]);
    }
    for (var s = 0; s < GRP.length; s++) if (GRP[s][1].indexOf("hadith") >= 0) {
      GRP[s][1].indexOf("wasaya") < 0 && GRP[s][1].splice(GRP[s][1].indexOf("hadith") + 1, 0, "wasaya");
      break;
    }
    buildNav();
  } catch (_unused137) {}
})();
;
var LTD = [{
  t: "الخوف والخشية",
  x: "الخوف يتعلق بالمكروه ... والخشية تتعلق بمنزل المكروه، ولا يسمى الخوف من نفس المكروه خشية.",
  a: [{
    q: "يَخَافُونَ رَبَّهُم مِّن فَوْقِهِمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ ۩",
    r: "سورة النَّحۡلِ، الآية 50"
  }, {
    q: "وَمِنَ ٱلنَّاسِ وَٱلدَّوَآبِّ وَٱلْأَنْعَٰمِ مُخْتَلِفٌ أَلْوَٰنُهُۥ كَذَٰلِكَ ۗ إِنَّمَا يَخْشَى ٱللَّهَ مِنْ عِبَادِهِ ٱلْعُلَمَٰٓؤُا۟ ۗ إِنَّ ٱللَّهَ عَزِيزٌ غَفُورٌ",
    r: "سورة فَاطِرٍ، الآية 28"
  }],
  s: "الفروق اللغوية، أبو هلال العسكري، تحقيق محمد إبراهيم سليم، دار العلم والثقافة. مادة: الفرق بين الخوف والخشية"
}, {
  t: "الخوف والرهبة",
  x: "الرهبة طول الخوف واستمراره.",
  a: [{
    q: "يَٰبَنِىٓ إِسْرَٰٓءِيلَ ٱذْكُرُوا۟ نِعْمَتِىَ ٱلَّتِىٓ أَنْعَمْتُ عَلَيْكُمْ وَأَوْفُوا۟ بِعَهْدِىٓ أُوفِ بِعَهْدِكُمْ وَإِيَّٰىَ فَٱرْهَبُونِ",
    r: "سورة البَقَرَةِ، الآية 40"
  }],
  s: "الفروق اللغوية، أبو هلال العسكري، تحقيق محمد إبراهيم سليم، دار العلم والثقافة. مادة: الفرق بين الخوف والرهبة"
}, {
  t: "الشح والبخل",
  x: "الشح الحرص على منع الخير ... والبخل منع الحق.",
  a: [{
    q: "وَٱلَّذِينَ تَبَوَّءُو ٱلدَّارَ وَٱلْإِيمَٰنَ مِن قَبْلِهِمْ يُحِبُّونَ مَنْ هَاجَرَ إِلَيْهِمْ وَلَا يَجِدُونَ فِى صُدُورِهِمْ حَاجَةًۭ مِّمَّآ أُوتُوا۟ وَيُؤْثِرُونَ عَلَىٰٓ أَنفُسِهِمْ وَلَوْ كَانَ بِهِمْ خَصَاصَةٌۭ ۚ وَمَن يُوقَ شُحَّ نَفْسِهِۦ فَأُو۟لَٰٓئِكَ هُمُ ٱلْمُفْلِحُونَ",
    r: "سورة الحَشۡرِ، الآية 9"
  }],
  s: "الفروق اللغوية، أبو هلال العسكري، تحقيق محمد إبراهيم سليم، دار العلم والثقافة. مادة: الفرق بين الشح والبخل"
}, {
  t: "الخشوع والخضوع",
  x: "الخشوع ... فعل يرى فاعله أن من يخضع له فوقه وأنه أعظم منه. والخضوع هو التطامن والتطأطؤ.",
  a: [{
    q: "يَوْمَئِذٍۢ يَتَّبِعُونَ ٱلدَّاعِىَ لَا عِوَجَ لَهُۥ ۖ وَخَشَعَتِ ٱلْأَصْوَاتُ لِلرَّحْمَٰنِ فَلَا تَسْمَعُ إِلَّا هَمْسًۭا",
    r: "سورة طه، الآية 108"
  }, {
    q: "إِن نَّشَأْ نُنَزِّلْ عَلَيْهِم مِّنَ ٱلسَّمَآءِ ءَايَةًۭ فَظَلَّتْ أَعْنَٰقُهُمْ لَهَا خَٰضِعِينَ",
    r: "سورة الشُّعَرَاءِ، الآية 4"
  }],
  s: "الفروق اللغوية، أبو هلال العسكري، تحقيق محمد إبراهيم سليم، دار العلم والثقافة. مادة: الفرق بين الخشوع والخضوع"
}, {
  t: "الشك والارتياب",
  x: "الارتياب شك مع تهمة.",
  a: [{
    q: "إِنَّمَا ٱلْمُؤْمِنُونَ ٱلَّذِينَ ءَامَنُوا۟ بِٱللَّهِ وَرَسُولِهِۦ ثُمَّ لَمْ يَرْتَابُوا۟ وَجَٰهَدُوا۟ بِأَمْوَٰلِهِمْ وَأَنفُسِهِمْ فِى سَبِيلِ ٱللَّهِ ۚ أُو۟لَٰٓئِكَ هُمُ ٱلصَّٰدِقُونَ",
    r: "سورة الحُجُرَاتِ، الآية 15"
  }],
  s: "الفروق اللغوية، أبو هلال العسكري، تحقيق محمد إبراهيم سليم، دار العلم والثقافة. مادة: الفرق بين الشك والارتياب"
}, {
  t: "الحمد والمدح",
  x: "الحمد لا يكون إلا على إحسان.",
  a: [{
    q: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ",
    r: "سورة ٱلْفَاتِحَةِ، الآية 2"
  }],
  s: "الفروق اللغوية، أبو هلال العسكري، تحقيق محمد إبراهيم سليم، دار العلم والثقافة. مادة: الفرق بين الحمد والمدح"
}, {
  t: "الإثم والذنب",
  x: "الإثم في أصل اللغة التقصير.",
  a: [{
    q: "يَسْـَٔلُونَكَ عَنِ ٱلْخَمْرِ وَٱلْمَيْسِرِ ۖ قُلْ فِيهِمَآ إِثْمٌۭ كَبِيرٌۭ وَمَنَٰفِعُ لِلنَّاسِ وَإِثْمُهُمَآ أَكْبَرُ مِن نَّفْعِهِمَا ۗ وَيَسْـَٔلُونَكَ مَاذَا يُنفِقُونَ قُلِ ٱلْعَفْوَ ۗ كَذَٰلِكَ يُبَيِّنُ ٱللَّهُ لَكُمُ ٱلْءَايَٰتِ لَعَلَّكُمْ تَتَفَكَّرُونَ",
    r: "سورة البَقَرَةِ، الآية 219"
  }],
  s: "الفروق اللغوية، أبو هلال العسكري، تحقيق محمد إبراهيم سليم، دار العلم والثقافة. مادة: الفرق بين الإثم والذنب"
}, {
  t: "الرجاء والطمع",
  x: "الرجاء هو الظن بوقوع الخير الذي يعترى صاحبه الشك فيه إلا أن ظنه أغلب.",
  a: [{
    q: "قُلْ إِنَّمَآ أَنَا۠ بَشَرٌۭ مِّثْلُكُمْ يُوحَىٰٓ إِلَىَّ أَنَّمَآ إِلَٰهُكُمْ إِلَٰهٌۭ وَٰحِدٌۭ ۖ فَمَن كَانَ يَرْجُوا۟ لِقَآءَ رَبِّهِۦ فَلْيَعْمَلْ عَمَلًۭا صَٰلِحًۭا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِۦٓ أَحَدًۢا",
    r: "سورة الكَهۡفِ، الآية 110"
  }],
  s: "الفروق اللغوية، أبو هلال العسكري، تحقيق محمد إبراهيم سليم، دار العلم والثقافة. مادة: الفرق بين الرجاء والطمع"
}];
function ltEsc(e) {
  return String(e).replace(/[&<>]/g, function (n) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;"
    }[n];
  });
}
function ltInit() {
  var e = document.getElementById("lt_b");
  if (!(!e || e.getAttribute("data-ok"))) {
    e.setAttribute("data-ok", "1");
    var n = "";
    LTD.forEach(function (r, i) {
      n += '<div class="du_i" style="border:1px solid #9cc7dc;border-radius:12px;padding:12px;margin:10px 0"><div style="font-size:19px;font-weight:700;color:#0e7490">' + ltEsc(r.t) + '</div><div style="font-size:21px;line-height:2;margin-top:4px">' + ltEsc(r.x) + "</div>" + r.a.map(function (t) {
        return '<div style="font-size:23px;line-height:2.1;margin-top:6px;color:#0e7490">﴿' + ltEsc(t.q) + '﴾ <span class="src" style="font-size:16px">' + ltEsc(mbAr(t.r)) + "</span></div>";
      }).join("") + '<div class="src" style="font-size:16px;line-height:1.8;margin-top:6px">' + ltEsc(mbAr(r.s)) + '</div><div class="bk" style="margin-top:8px"><button type="button" onclick="ltCopy(' + i + ')">نسخ</button><button type="button" onclick="ltImg(' + i + ')">حفظ كصورة</button></div><div id="lt_m_' + i + '" class="src" style="font-size:16px;color:#0e7490;min-height:1.4em"></div></div>';
    }), e.innerHTML = n;
  }
}
function ltCopy(e) {
  var n = LTD[e],
    r = n.t + "\n" + n.x + "\n" + n.a.map(function (t) {
      return "﴿" + t.q + "﴾ " + mbAr(t.r);
    }).join("\n") + "\n\n" + mbAr(n.s) + "\n\u062C\u064E\u0646\u064E\u0651\u0629\u064F \u0627\u0644\u0642\u064F\u0631\u0621\u064E\u0627\u0646\u0650",
    i = function i() {
      var t = document.getElementById("lt_m_" + e);
      t && (t.textContent = "تم النسخ", setTimeout(function () {
        t.textContent = "";
      }, 2e3));
    };
  navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(r).then(i, function () {
    duCopy2(r, i);
  }) : duCopy2(r, i);
}
function ltImg(e) {
  var n = LTD[e];
  cgCustom(n.t + ": " + n.x, mbAr(n.s));
}
(function () {
  try {
    var e = {};
    if (["ar", "en", "fr", "ur", "id", "tr", "es", "hi", "bn", "pt", "ru", "ja", "zh", "de", "sw", "fa"].forEach(function (t) {
      e[t] = "لطائف لغوية";
    }), Object.keys(e).forEach(function (t) {
      I[t] || (I[t] = {}), I[t].nav_lugha = e[t];
    }), !tabs.some(function (t) {
      return t[0] === "lugha";
    })) {
      for (var n = -1, r = 0; r < tabs.length; r++) tabs[r][0] === "duaa" && (n = r);
      n < 0 && (n = tabs.length - 1), tabs.splice(n + 1, 0, ["lugha", "★", "لطائف لغوية"]);
    }
    for (var i = 0; i < GRP.length; i++) if (GRP[i][1].indexOf("hadith") >= 0) {
      GRP[i][1].indexOf("lugha") < 0 && GRP[i][1].splice(GRP[i][1].indexOf("hadith") + 1, 0, "lugha");
      break;
    }
    buildNav();
  } catch (_unused138) {}
})();
;
(function () {
  var e = document.getElementById("aauto"),
    c = document.getElementById("aautoB"),
    a = "jq_aa";
  function n() {
    if (!(!e || !c)) {
      var t = e.checked;
      c.textContent = t ? "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><rect x='7' y='5' width='3.6' height='14' rx='1.2' fill='currentColor'/><rect x='13.4' y='5' width='3.6' height='14' rx='1.2' fill='currentColor'/></svg> إيقاف المتابعة التلقائية" : "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><path d='M8 5.4v13.2L19 12z' fill='currentColor'/></svg> المتابعة التلقائية: متوقفة", c.style.background = t ? "#0c7f8a" : "#8a99a3", c.setAttribute("aria-pressed", t ? "true" : "false");
    }
  }
  window.aautoTog = function () {
    if (e) {
      e.checked = !e.checked;
      try {
        localStorage.setItem(a, e.checked ? "1" : "0");
      } catch (_unused139) {}
      n();
      try {
        toast(e.checked ? "المتابعة التلقائية مفعّلة" : "أُوقفت المتابعة التلقائية");
      } catch (_unused140) {}
    }
  };
  try {
    e.checked = localStorage.getItem(a) == "1";
  } catch (_unused141) {}
  n();
})();
;
var TDD = [{
  r: "2:186",
  q: "وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا۟ لِى وَلْيُؤْمِنُوا۟ بِى لَعَلَّهُمْ يَرْشُدُونَ",
  s: "سُورَةُ البَقَرَةِ",
  n: 186,
  t: "وإذا سألك -أيها النبي- عبادي عني فقل لهم: إني قريب منهم، أُجيب دعوة الداعي إذا دعاني، فليطيعوني فيما أمرتهم به ونهيتهم عنه، وليؤمنوا بي، لعلهم يهتدون إلى مصالح دينهم ودنياهم. وفي هذه الآية إخبار منه سبحانه عن قربه من عباده، القرب اللائق بجلاله.",
  src: "التفسير الميسّر — سورة البَقَرَةِ، الآية 186"
}, {
  r: "3:139",
  q: "وَلَا تَهِنُوا۟ وَلَا تَحْزَنُوا۟ وَأَنتُمُ ٱلْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ",
  s: "سُورَةُ آلِ عِمۡرَانَ",
  n: 139,
  t: 'ولا تضْعُفوا -أيها المؤمنون- عن قتال عدوكم، ولا تحزنوا لما أصابكم في "أُحد"، وأنتم الغالبون والعاقبة لكم، إن كنتم مصدقين بالله ورسوله متَّبعين شرعه.',
  src: "التفسير الميسّر — سورة آلِ عِمۡرَانَ، الآية 139"
}, {
  r: "13:28",
  q: "ٱلَّذِينَ ءَامَنُوا۟ وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ ٱللَّهِ ۗ أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ",
  s: "سُورَةُ الرَّعۡدِ",
  n: 28,
  t: "ويهدي الذين تسكن قلوبهم بتوحيد الله وذكره فتطمئن، ألا بطاعة الله وذكره وثوابه تسكن القلوب وتستأنس.",
  src: "التفسير الميسّر — سورة الرَّعۡدِ، الآية 28"
}, {
  r: "39:53",
  q: "قُلْ يَٰعِبَادِىَ ٱلَّذِينَ أَسْرَفُوا۟ عَلَىٰٓ أَنفُسِهِمْ لَا تَقْنَطُوا۟ مِن رَّحْمَةِ ٱللَّهِ ۚ إِنَّ ٱللَّهَ يَغْفِرُ ٱلذُّنُوبَ جَمِيعًا ۚ إِنَّهُۥ هُوَ ٱلْغَفُورُ ٱلرَّحِيمُ",
  s: "سُورَةُ الزُّمَرِ",
  n: 53,
  t: "قل -أيها الرسول- لعبادي الذين تمادَوا في المعاصي، وأسرفوا على أنفسهم بإتيان ما تدعوهم إليه نفوسهم من الذنوب: لا تَيْئسوا من رحمة الله؛ لكثرة ذنوبكم، إن الله يغفر الذنوب جميعًا لمن تاب منها ورجع عنها مهما كانت، إنه هو الغفور لذنوب التائبين من عباده، الرحيم بهم.",
  src: "التفسير الميسّر — سورة الزُّمَرِ، الآية 53"
}, {
  r: "40:60",
  q: "وَقَالَ رَبُّكُمُ ٱدْعُونِىٓ أَسْتَجِبْ لَكُمْ ۚ إِنَّ ٱلَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِى سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ",
  s: "سُورَةُ غَافِرٍ",
  n: 60,
  t: "وقال ربكم- أيها العباد-: ادعوني وحدي وخصُّوني بالعبادة أستجب لكم، إن الذين يتكبرون عن إفرادي بالعبودية والألوهية، سيدخلون جهنم صاغرين حقيرين.",
  src: "التفسير الميسّر — سورة غَافِرٍ، الآية 60"
}, {
  r: "94:5",
  q: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا",
  s: "سُورَةُ الشَّرۡحِ",
  n: 5,
  t: "فلا يثنك أذى أعدائك عن نشر الرسالة؛ فإن مع الضيق فرجًا، إن مع الضيق فرجًا.",
  src: "التفسير الميسّر — سورة الشَّرۡحِ، الآية 5"
}, {
  r: "2:152",
  q: "فَٱذْكُرُونِىٓ أَذْكُرْكُمْ وَٱشْكُرُوا۟ لِى وَلَا تَكْفُرُونِ",
  s: "سُورَةُ البَقَرَةِ",
  n: 152,
  t: "أمر تعالى المؤمنين بذكره، ووعد عليه أفضل الجزاء، وهو الثناء في الملأ الأعلى على مَنْ ذكره، وخصوني -أيها المؤمنون- بالشكر قولا وعملا ولا تجحدوا نعمي عليكم.",
  src: "التفسير الميسّر — سورة البَقَرَةِ، الآية 152"
}, {
  r: "3:159",
  q: "فَبِمَا رَحْمَةٍۢ مِّنَ ٱللَّهِ لِنتَ لَهُمْ ۖ وَلَوْ كُنتَ فَظًّا غَلِيظَ ٱلْقَلْبِ لَٱنفَضُّوا۟ مِنْ حَوْلِكَ ۖ فَٱعْفُ عَنْهُمْ وَٱسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِى ٱلْأَمْرِ ۖ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى ٱللَّهِ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُتَوَكِّلِينَ",
  s: "سُورَةُ آلِ عِمۡرَانَ",
  n: 159,
  t: 'فبرحمة من الله لك ولأصحابك -أيها النبي- منَّ الله عليك فكنت رفيقًا بهم، ولو كنت سيِّئ الخُلق قاسي القلب، لانْصَرَفَ أصحابك من حولك، فلا تؤاخذهم بما كان منهم في غزوة "أُحد"، واسأل الله -أيها النبي- أن يغفر لهم، وشاورهم في الأمور التي تحتاج إلى مشورة، …',
  src: "التفسير الميسّر — سورة آلِ عِمۡرَانَ، الآية 159"
}];
function tdEsc(t) {
  return String(t).replace(/[&<>]/g, function (n) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;"
    }[n];
  });
}
function tdInit() {
  var t = document.getElementById("td_b");
  if (!(!t || t.getAttribute("data-ok"))) {
    t.setAttribute("data-ok", "1");
    var n = "";
    TDD.forEach(function (r, e) {
      n += '<div class="du_i" style="border:1px solid #9cc7dc;border-radius:12px;padding:12px;margin:10px 0"><div style="font-size:23px;line-height:2.1;color:#0e7490;text-align:right">﴿' + tdEsc(r.q) + '﴾</div><div style="font-size:20px;line-height:2;margin-top:8px;text-align:right">' + tdEsc(r.t) + '</div><div class="src" style="font-size:16px;line-height:1.8;margin-top:6px">' + tdEsc(mbAr(r.src)) + '</div><div class="bk" style="margin-top:8px"><button type="button" onclick="tdCopy(' + e + ')">نسخ</button><button type="button" onclick="tdImg(' + e + ')">حفظ كصورة</button></div><div id="td_m_' + e + '" class="src" style="font-size:16px;color:#0e7490;min-height:1.4em"></div></div>';
    }), t.innerHTML = n;
  }
}
function tdCopy(t) {
  var n = TDD[t],
    r = "﴿" + n.q + "\uFD3E\n\n" + n.t + "\n\n" + mbAr(n.src) + "\n\u062C\u064E\u0646\u064E\u0651\u0629\u064F \u0627\u0644\u0642\u064F\u0631\u0621\u064E\u0627\u0646\u0650",
    e = function e() {
      var i = document.getElementById("td_m_" + t);
      i && (i.textContent = "تم النسخ", setTimeout(function () {
        i.textContent = "";
      }, 2e3));
    };
  navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(r).then(e, function () {
    duCopy2(r, e);
  }) : duCopy2(r, e);
}
function tdImg(t) {
  var n = TDD[t];
  cgCustom(n.t, mbAr(n.src));
}
(function () {
  try {
    if (["ar", "en", "fr", "ur", "id", "tr", "es", "hi", "bn", "pt", "ru", "ja", "zh", "de", "sw", "fa"].forEach(function (e) {
      I[e] || (I[e] = {}), I[e].nav_tadabbur = "تدبر آية";
    }), !tabs.some(function (e) {
      return e[0] === "tadabbur";
    })) {
      for (var t = -1, n = 0; n < tabs.length; n++) tabs[n][0] === "lugha" && (t = n);
      t < 0 && (t = tabs.length - 1), tabs.splice(t + 1, 0, ["tadabbur", "★", "تدبر آية"]);
    }
    for (var r = 0; r < GRP.length; r++) if (GRP[r][1].indexOf("lugha") >= 0) {
      GRP[r][1].indexOf("tadabbur") < 0 && GRP[r][1].splice(GRP[r][1].indexOf("lugha") + 1, 0, "tadabbur");
      break;
    }
    buildNav();
  } catch (_unused142) {}
})();
;
var ASDL = ["الله", "الرحمن", "الرحيم", "الملك", "القدوس", "السلام", "المؤمن", "المهيمن", "العزيز", "الجبار", "المتكبر", "الخالق", "البارئ", "المصور", "الغفار", "القهار", "الوهاب", "الرزاق", "الفتاح", "العليم", "القابض", "الباسط", "الخافض", "الرافع", "المعز", "المذل", "السميع", "البصير", "الحكم", "العدل", "اللطيف", "الخبير", "الحليم", "العظيم", "الغفور", "الشكور", "العلي", "الكبير", "الحفيظ", "المقيت", "الحسيب", "الجليل", "الكريم", "الرقيب", "المجيب", "الواسع", "الحكيم", "الودود", "المجيد", "الباعث", "الشهيد", "الحق", "الوكيل", "القوي", "المتين", "الولي", "الحميد", "المحصي", "المبدئ", "المعيد", "المحيي", "المميت", "الحي", "القيوم", "الواجد", "الماجد", "الواحد", "الصمد", "القادر", "المقتدر", "المقدم", "المؤخر", "الأول", "الآخر", "الظاهر", "الباطن", "الوالي", "المتعالي", "البر", "التواب", "المنتقم", "العفو", "الرؤوف", "مالك الملك", "ذو الجلال والإكرام", "المقسط", "الجامع", "الغني", "المغني", "المانع", "الضار", "النافع", "النور", "الهادي", "البديع", "الباقي", "الوارث", "الرشيد", "الصبور"];
function asInit() {
  var t = document.getElementById("as_b");
  if (!(!t || t.getAttribute("data-ok"))) {
    t.setAttribute("data-ok", "1");
    var a = '<div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;justify-content:center">';
    ASDL.forEach(function (e) {
      a += '<span style="font-size:21px;line-height:1.6;padding:8px 12px;border:1px solid #9cc7dc;border-radius:10px;color:#0e7490;background:#f6fbf9">' + e + "</span>";
    }), a += '</div><div style="text-align:center"><button type="button" class="b" onclick="asCopy()">نسخ الأسماء التسعة والتسعين</button></div><div id="as_m" class="src" style="font-size:16px;color:#0e7490;min-height:1.4em;text-align:center"></div>', t.innerHTML = a;
  }
}
function asCopy() {
  var t = ASDL.join("، ") + "\n\n\u0633\u0646\u0646 \u0627\u0644\u062A\u0631\u0645\u0630\u064A \u0663\u0665\u0660\u0667 (\u0636\u0639\u0651\u0641\u0647 \u0627\u0644\u0623\u0644\u0628\u0627\u0646\u064A)\n\u062C\u064E\u0646\u064E\u0651\u0629\u064F \u0627\u0644\u0642\u064F\u0631\u0621\u064E\u0627\u0646\u0650",
    a = function a() {
      var e = document.querySelector("#asmaa #as_m");
      e && (e.textContent = "تم النسخ", setTimeout(function () {
        e.textContent = "";
      }, 2e3));
    };
  navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(a, function () {
    duCopy2(t, a);
  }) : duCopy2(t, a);
}
(function () {
  try {
    if (["ar", "en", "fr", "ur", "id", "tr", "es", "hi", "bn", "pt", "ru", "ja", "zh", "de", "sw", "fa"].forEach(function (n) {
      I[n] || (I[n] = {}), I[n].nav_asmaa = "فضل الأسماء الحسنى";
    }), !tabs.some(function (n) {
      return n[0] === "asmaa";
    })) {
      for (var t = -1, a = 0; a < tabs.length; a++) tabs[a][0] === "tadabbur" && (t = a);
      t < 0 && (t = tabs.length - 1), tabs.splice(t + 1, 0, ["asmaa", "★", "فضل الأسماء الحسنى"]);
    }
    for (var e = 0; e < GRP.length; e++) if (GRP[e][1].indexOf("tadabbur") >= 0) {
      GRP[e][1].indexOf("asmaa") < 0 && GRP[e][1].splice(GRP[e][1].indexOf("tadabbur") + 1, 0, "asmaa");
      break;
    }
    buildNav();
  } catch (_unused143) {}
})();
;
var ADD = [{
  p: "آدم عليه السلام",
  q: "قَالَا رَبَّنَا ظَلَمْنَآ أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ ٱلْخَٰسِرِينَ",
  r: "سورة الأعراف، الآية 23"
}, {
  p: "نوح عليه السلام",
  q: "رَّبِّ ٱغْفِرْ لِى وَلِوَٰلِدَىَّ وَلِمَن دَخَلَ بَيْتِىَ مُؤْمِنًۭا وَلِلْمُؤْمِنِينَ وَٱلْمُؤْمِنَٰتِ وَلَا تَزِدِ ٱلظَّٰلِمِينَ إِلَّا تَبَارًۢا",
  r: "سورة نوح، الآية 28"
}, {
  p: "إبراهيم عليه السلام",
  q: "رَبَّنَا ٱغْفِرْ لِى وَلِوَٰلِدَىَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ ٱلْحِسَابُ",
  r: "سورة إبراهيم، الآية 41"
}, {
  p: "يوسف عليه السلام",
  q: "رَبِّ قَدْ ءَاتَيْتَنِى مِنَ ٱلْمُلْكِ وَعَلَّمْتَنِى مِن تَأْوِيلِ ٱلْأَحَادِيثِ ۚ فَاطِرَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ أَنتَ وَلِىِّۦ فِى ٱلدُّنْيَا وَٱلْءَاخِرَةِ ۖ تَوَفَّنِى مُسْلِمًۭا وَأَلْحِقْنِى بِٱلصَّٰلِحِينَ",
  r: "سورة يوسف، الآية 101"
}, {
  p: "أيوب عليه السلام",
  q: "وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُۥٓ أَنِّى مَسَّنِىَ ٱلضُّرُّ وَأَنتَ أَرْحَمُ ٱلرَّٰحِمِينَ",
  r: "سورة الأنبياء، الآية 83"
}, {
  p: "يونس عليه السلام",
  q: "وَذَا ٱلنُّونِ إِذ ذَّهَبَ مُغَٰضِبًۭا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ فَنَادَىٰ فِى ٱلظُّلُمَٰتِ أَن لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ",
  r: "سورة الأنبياء، الآية 87"
}, {
  p: "موسى عليه السلام",
  q: "قَالَ رَبِّ ٱشْرَحْ لِى صَدْرِى",
  r: "سورة طه، الآية 25"
}, {
  p: "زكريا عليه السلام",
  q: "هُنَالِكَ دَعَا زَكَرِيَّا رَبَّهُۥ ۖ قَالَ رَبِّ هَبْ لِى مِن لَّدُنكَ ذُرِّيَّةًۭ طَيِّبَةً ۖ إِنَّكَ سَمِيعُ ٱلدُّعَآءِ",
  r: "سورة ال عمران، الآية 38"
}, {
  p: "سليمان عليه السلام",
  q: "فَتَبَسَّمَ ضَاحِكًۭا مِّن قَوْلِهَا وَقَالَ رَبِّ أَوْزِعْنِىٓ أَنْ أَشْكُرَ نِعْمَتَكَ ٱلَّتِىٓ أَنْعَمْتَ عَلَىَّ وَعَلَىٰ وَٰلِدَىَّ وَأَنْ أَعْمَلَ صَٰلِحًۭا تَرْضَىٰهُ وَأَدْخِلْنِى بِرَحْمَتِكَ فِى عِبَادِكَ ٱلصَّٰلِحِينَ",
  r: "سورة النمل، الآية 19"
}, {
  p: "النبي صلى الله عليه وسلم",
  q: "وَقُل رَّبِّ ٱغْفِرْ وَٱرْحَمْ وَأَنتَ خَيْرُ ٱلرَّٰحِمِينَ",
  r: "سورة المؤمنون، الآية 118"
}];
function adEsc(n) {
  return String(n).replace(/[&<>]/g, function (t) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;"
    }[t];
  });
}
function adInit() {
  var n = document.getElementById("ad_b");
  if (!(!n || n.getAttribute("data-ok"))) {
    n.setAttribute("data-ok", "1");
    var t = "";
    ADD.forEach(function (a, i) {
      t += '<div class="du_i" style="border:1px solid #9cc7dc;border-radius:12px;padding:12px;margin:10px 0"><div style="font-size:19px;font-weight:700;color:#0e7490">' + adEsc(a.p) + '</div><div style="font-size:23px;line-height:2.1;margin-top:6px;text-align:right">﴿' + adEsc(a.q) + '﴾</div><div class="src" style="font-size:16px;line-height:1.8;margin-top:6px">' + adEsc(a.r) + '</div><div class="bk" style="margin-top:8px"><button type="button" onclick="adCopy(' + i + ')">نسخ</button><button type="button" onclick="adImg(' + i + ')">حفظ كصورة</button></div><div id="ad_m_' + i + '" class="src" style="font-size:16px;color:#0e7490;min-height:1.4em"></div></div>';
    }), n.innerHTML = t;
  }
}
function adCopy(n) {
  var t = ADD[n],
    a = "﴿" + t.q + "\uFD3E\n" + t.r + "\n\u062F\u0639\u0627\u0621 " + t.p + "\n\u062C\u064E\u0646\u064E\u0651\u0629\u064F \u0627\u0644\u0642\u064F\u0631\u0621\u064E\u0627\u0646\u0650",
    i = function i() {
      var e = document.getElementById("ad_m_" + n);
      e && (e.textContent = "تم النسخ", setTimeout(function () {
        e.textContent = "";
      }, 2e3));
    };
  navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(a).then(i, function () {
    duCopy2(a, i);
  }) : duCopy2(a, i);
}
function adImg(n) {
  var t = ADD[n];
  cgCustom(t.q, t.r + " — دعاء " + t.p);
}
(function () {
  try {
    if (["ar", "en", "fr", "ur", "id", "tr", "es", "hi", "bn", "pt", "ru", "ja", "zh", "de", "sw", "fa"].forEach(function (i) {
      I[i] || (I[i] = {}), I[i].nav_ad3iya = "أدعية الأنبياء";
    }), !tabs.some(function (i) {
      return i[0] === "ad3iya";
    })) {
      for (var n = -1, t = 0; t < tabs.length; t++) tabs[t][0] === "asmaa" && (n = t);
      n < 0 && (n = tabs.length - 1), tabs.splice(n + 1, 0, ["ad3iya", "★", "أدعية الأنبياء"]);
    }
    for (var a = 0; a < GRP.length; a++) if (GRP[a][1].indexOf("asmaa") >= 0) {
      GRP[a][1].indexOf("ad3iya") < 0 && GRP[a][1].splice(GRP[a][1].indexOf("asmaa") + 1, 0, "ad3iya");
      break;
    }
    buildNav();
  } catch (_unused144) {}
})();
;
var SRD = [{
  t: "أول الوحي في غار حراء",
  q: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ",
  r: "سورة العلق، الآية 1"
}, {
  t: "الجهر بالدعوة",
  q: "فَٱصْدَعْ بِمَا تُؤْمَرُ وَأَعْرِضْ عَنِ ٱلْمُشْرِكِينَ",
  r: "سورة الحجر، الآية 94"
}, {
  t: "الهجرة إلى المدينة",
  q: "إِلَّا تَنصُرُوهُ فَقَدْ نَصَرَهُ ٱللَّهُ إِذْ أَخْرَجَهُ ٱلَّذِينَ كَفَرُوا۟ ثَانِىَ ٱثْنَيْنِ إِذْ هُمَا فِى ٱلْغَارِ إِذْ يَقُولُ لِصَٰحِبِهِۦ لَا تَحْزَنْ إِنَّ ٱللَّهَ مَعَنَا ۖ فَأَنزَلَ ٱللَّهُ سَكِينَتَهُۥ عَلَيْهِ وَأَيَّدَهُۥ بِجُنُودٍۢ لَّمْ تَرَوْهَا وَجَعَلَ كَلِمَةَ ٱلَّذِينَ كَفَرُوا۟ ٱلسُّفْلَىٰ ۗ وَكَلِمَةُ ٱللَّهِ هِىَ ٱلْعُلْيَا ۗ وَٱللَّهُ عَزِيزٌ حَكِيمٌ",
  r: "سورة التوبة، الآية 40"
}, {
  t: "نصر بدر",
  q: "وَلَقَدْ نَصَرَكُمُ ٱللَّهُ بِبَدْرٍۢ وَأَنتُمْ أَذِلَّةٌۭ ۖ فَٱتَّقُوا۟ ٱللَّهَ لَعَلَّكُمْ تَشْكُرُونَ",
  r: "سورة ال عمران، الآية 123"
}, {
  t: "صلح الحديبية والفتح",
  q: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ إِنَّا فَتَحْنَا لَكَ فَتْحًۭا مُّبِينًۭا",
  r: "سورة الفتح، الآية 1"
}, {
  t: "فتح مكة",
  q: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ",
  r: "سورة النصر، الآية 1"
}, {
  t: "حجة الوداع",
  q: "حُرِّمَتْ عَلَيْكُمُ ٱلْمَيْتَةُ وَٱلدَّمُ وَلَحْمُ ٱلْخِنزِيرِ وَمَآ أُهِلَّ لِغَيْرِ ٱللَّهِ بِهِۦ وَٱلْمُنْخَنِقَةُ وَٱلْمَوْقُوذَةُ وَٱلْمُتَرَدِّيَةُ وَٱلنَّطِيحَةُ وَمَآ أَكَلَ ٱلسَّبُعُ إِلَّا مَا ذَكَّيْتُمْ وَمَا ذُبِحَ عَلَى ٱلنُّصُبِ وَأَن تَسْتَقْسِمُوا۟ بِٱلْأَزْلَٰمِ ۚ ذَٰلِكُمْ فِسْقٌ ۗ ٱلْيَوْمَ يَئِسَ ٱلَّذِينَ كَفَرُوا۟ مِن دِينِكُمْ فَلَا تَخْشَوْهُمْ وَٱخْشَوْنِ ۚ ٱلْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِى وَرَضِيتُ لَكُمُ ٱلْإِسْلَٰمَ دِينًۭا ۚ فَمَنِ ٱضْطُرَّ فِى مَخْمَصَةٍ غَيْرَ مُتَجَانِفٍۢ لِّإِثْمٍۢ ۙ فَإِنَّ ٱللَّهَ غَفُورٌۭ رَّحِيمٌۭ",
  r: "سورة المائـدة، الآية 3"
}, {
  t: "وفاته صلى الله عليه وسلم",
  q: "وَمَا مُحَمَّدٌ إِلَّا رَسُولٌۭ قَدْ خَلَتْ مِن قَبْلِهِ ٱلرُّسُلُ ۚ أَفَإِي۟ن مَّاتَ أَوْ قُتِلَ ٱنقَلَبْتُمْ عَلَىٰٓ أَعْقَٰبِكُمْ ۚ وَمَن يَنقَلِبْ عَلَىٰ عَقِبَيْهِ فَلَن يَضُرَّ ٱللَّهَ شَيْـًۭٔا ۗ وَسَيَجْزِى ٱللَّهُ ٱلشَّٰكِرِينَ",
  r: "سورة ال عمران، الآية 144"
}];
function srEsc(e) {
  return String(e).replace(/[&<>]/g, function (t) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;"
    }[t];
  });
}
function srInit() {
  var e = document.getElementById("sr_b");
  if (!(!e || e.getAttribute("data-ok"))) {
    e.setAttribute("data-ok", "1");
    var t = "";
    SRD.forEach(function (r, n) {
      t += '<div class="du_i" style="border:1px solid #9cc7dc;border-radius:12px;padding:12px;margin:10px 0"><div style="font-size:20px;font-weight:700;color:#0e7490">' + mbAr(r.t) + '</div><div style="font-size:22px;line-height:2.1;margin-top:6px;text-align:right">﴿' + srEsc(r.q) + '﴾</div><div class="src" style="font-size:16px;line-height:1.8;margin-top:6px">' + srEsc(r.r) + '</div><div class="bk" style="margin-top:8px"><button type="button" onclick="srCopy(' + n + ')">نسخ</button><button type="button" onclick="srImg(' + n + ')">حفظ كصورة</button></div><div id="sr_m_' + n + '" class="src" style="font-size:16px;color:#0e7490;min-height:1.4em"></div></div>';
    }), e.innerHTML = t;
  }
}
function srCopy(e) {
  var t = SRD[e],
    r = mbAr(t.t) + "\n\uFD3F" + t.q + "\uFD3E\n" + t.r + "\n\u062C\u064E\u0646\u064E\u0651\u0629\u064F \u0627\u0644\u0642\u064F\u0631\u0621\u064E\u0627\u0646\u0650",
    n = function n() {
      var i = document.getElementById("sr_m_" + e);
      i && (i.textContent = "تم النسخ", setTimeout(function () {
        i.textContent = "";
      }, 2e3));
    };
  navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(r).then(n, function () {
    duCopy2(r, n);
  }) : duCopy2(r, n);
}
function srImg(e) {
  var t = SRD[e];
  cgCustom(t.q, t.r + " — " + t.t);
}
(function () {
  try {
    if (["ar", "en", "fr", "ur", "id", "tr", "es", "hi", "bn", "pt", "ru", "ja", "zh", "de", "sw", "fa"].forEach(function (n) {
      I[n] || (I[n] = {}), I[n].nav_seera = "محطات السيرة";
    }), !tabs.some(function (n) {
      return n[0] === "seera";
    })) {
      for (var e = -1, t = 0; t < tabs.length; t++) tabs[t][0] === "ad3iya" && (e = t);
      e < 0 && (e = tabs.length - 1), tabs.splice(e + 1, 0, ["seera", "★", "محطات السيرة"]);
    }
    for (var r = 0; r < GRP.length; r++) if (GRP[r][1].indexOf("ad3iya") >= 0) {
      GRP[r][1].indexOf("seera") < 0 && GRP[r][1].splice(GRP[r][1].indexOf("ad3iya") + 1, 0, "seera");
      break;
    }
    buildNav();
  } catch (_unused145) {}
})();
;
var QRL = [["MenTorathena_MostafaAlmaraghey", "الحديث الديني الثالث للشيخ محمد مصطفى المراغي أمام الملك فاروق، تفسير آيات من سورة الملك (1952)"], ["MenTorathena_TahaHussien", "حديث للدكتور طه حسين عن الفاروق عمر بن الخطاب"], ["MenTorathena_AhmedAlsharabasy", "محاضرة للدكتور أحمد الشرباصي"], ["MenTorathenaAlEzaey272013", "خطبة للشيخ محمد الغزالي حول الإعجاز القرآني في سورة الشعراء"], ["MenTorathenaAlEzaey1982014", "خطبة للشيخ أحمد عبد الجواد الدومي حول سورة الرحمن"], ["MenTorathenaAlEzaey7102014", "حديث للشيخ جاد الحق علي جاد الحق"], ["MenTorathenaAlEzaey10122013", "حلقة حول الشيخ طه الفشني"], ["MenTorathenaAlEzaey21102014", "حلقة حول الشيخ محمد أحمد فرج السنهوري"], ["MenTorathenaAlEzaey4112014", "حلقة حول المبتهل الشيخ ممدوح عبد الجليل"], ["MenTorathenaAlEzaey28102014", "حلقة عن المبتهل إبراهيم فتح الله الإسكندراني"], ["MenTorathena_AlyMahmoud", "حلقة عن المنشد علي محمود"], ["MenTorathenaAlEzaey25112014", "حلقة حول د. فوزي خليل"], ["MenTorathenaAlEzaey18112014", "حلقة حول د. محمد كمال إمام وبرنامج «عيون التراث الإسلامي»"], ["MenTorathenaAlEzaey912122014", "حلقتان من برنامج «شفاء للناس»"], ["QutufMenHadaekAlEman", "«قطوف من حدائق الإيمان»"]];
function qrEsc(e) {
  return String(e).replace(/[&<>"]/g, function (t) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    }[t];
  });
}
function qrInit() {
  var e = document.getElementById("qr_b");
  if (!(!e || e.getAttribute("data-ok"))) {
    e.setAttribute("data-ok", "1");
    var t = document.createElement("audio"),
      n = !0,
      a = "";
    a += '<div class="wp-box"><div class="wp-hl">البث المباشر</div><div class="wp-big">إذاعة القرآن الكريم من القاهرة هي أول اختيار في «البث الصوتي المباشر» أعلى الصفحة. مشغّل واحد للجميع.</div>', a += '<div class="wp-row"><a class="b" style="text-decoration:none;display:inline-block" href="https://misrquran.gov.eg/" target="_blank" rel="noopener">افتح موقع الإذاعة الرسمي</a><a class="b" style="text-decoration:none;display:inline-block;background:#8a99a3" href="https://misrquran.gov.eg/about-the-broadcast" target="_blank" rel="noopener">تاريخ الإذاعة</a></div>', a += '<div class="src" style="font-size:16px;line-height:1.8">رابط البث مأخوذ من موقع الإذاعة الرسمي وقد يتغير. إن لم يعمل فاستخدم زر الموقع الرسمي.</div></div>', a += '<div class="wp-box"><div class="wp-hl">من تراثنا الإذاعي</div><div class="wp-big">حلقات وأحاديث من أرشيف الإذاعة على أرشيف الإنترنت (archive.org). تُفتح في صفحتها هناك، ولا نستضيف أي صوت.</div>', QRL.forEach(function (r) {
      a += '<div class="wp-day"><div>' + qrEsc(r[1]) + '</div><a class="b" style="text-decoration:none;white-space:nowrap" href="https://archive.org/details/' + qrEsc(r[0]) + '" target="_blank" rel="noopener">افتح</a></div>';
    }), a += '<div class="src" style="font-size:16px;line-height:1.8;margin-top:8px">الرخصة: كل عنصر في هذه القائمة موسوم من الرافع برخصة المشاع الإبداعي «نسب المصنف، غير تجاري، المشاركة بالمثل 3.0» (CC BY-NC-SA 3.0)، ومنسوب فيه الإنتاج إلى «إذاعة القرآن الكريم من القاهرة». لم نتحقق من هوية الرافع، فاحتفظ بنسبة المادة إلى مصدرها ولا تستعملها تجاريًا. للاطلاع على الرخصة: <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/deed.ar" target="_blank" rel="noopener">creativecommons.org</a>. وثمة تسجيلات نادرة أخرى على archive.org بلا رخصة معلنة، فلم نضعها هنا.</div></div>', a += '<div class="wp-box"><div class="src" style="font-size:16px;line-height:1.8">حقوق البث والتسجيلات محفوظة لأصحابها: الهيئة الوطنية للإعلام وإذاعة القرآن الكريم. جَنَّةُ القُرءَانِ تعرض روابط فقط، ولا تنسخ ولا تعيد بث أي مادة صوتية.</div></div>', e.innerHTML = a;
  }
}
(function () {
  try {
    if (["ar", "en", "fr", "ur", "id", "tr", "es", "hi", "bn", "pt", "ru", "ja", "zh", "de", "sw", "fa"].forEach(function (a) {
      I[a] || (I[a] = {}), I[a].nav_qradio = "إذاعة القرآن من القاهرة";
    }), !tabs.some(function (a) {
      return a[0] === "qradio";
    })) {
      for (var e = -1, t = 0; t < tabs.length; t++) tabs[t][0] === "radio" && (e = t);
      e < 0 && (e = tabs.length - 1), tabs.splice(e + 1, 0, ["qradio", "★", "إذاعة القرآن من القاهرة"]);
    }
    for (var n = 0; n < GRP.length; n++) if (GRP[n][1].indexOf("radio") >= 0) {
      GRP[n][1].indexOf("qradio") < 0 && GRP[n][1].splice(GRP[n][1].indexOf("radio") + 1, 0, "qradio");
      break;
    }
    buildNav();
  } catch (_unused146) {}
})();
;
(function () {
  var t = [[1, "سُورَةُ ٱلْفَاتِحَةِ", 7, 1], [2, "سُورَةُ البَقَرَةِ", 286, 0], [3, "سُورَةُ آلِ عِمۡرَانَ", 200, 0], [4, "سُورَةُ النِّسَاءِ", 176, 0], [5, "سُورَةُ المَائـِدَةِ", 120, 0], [6, "سُورَةُ الأَنۡعَامِ", 165, 1], [7, "سُورَةُ الأَعۡرَافِ", 206, 1], [8, "سُورَةُ الأَنفَالِ", 75, 0], [9, "سُورَةُ التَّوۡبَةِ", 129, 0], [10, "سُورَةُ يُونُسَ", 109, 1], [11, "سُورَةُ هُودٍ", 123, 1], [12, "سُورَةُ يُوسُفَ", 111, 1], [13, "سُورَةُ الرَّعۡدِ", 43, 0], [14, "سُورَةُ إِبۡرَاهِيمَ", 52, 1], [15, "سُورَةُ الحِجۡرِ", 99, 1], [16, "سُورَةُ النَّحۡلِ", 128, 1], [17, "سُورَةُ الإِسۡرَاءِ", 111, 1], [18, "سُورَةُ الكَهۡفِ", 110, 1], [19, "سُورَةُ مَرۡيَمَ", 98, 1], [20, "سُورَةُ طه", 135, 1], [21, "سُورَةُ الأَنبِيَاءِ", 112, 1], [22, "سُورَةُ الحَجِّ", 78, 0], [23, "سُورَةُ المُؤۡمِنُونَ", 118, 1], [24, "سُورَةُ النُّورِ", 64, 0], [25, "سُورَةُ الفُرۡقَانِ", 77, 1], [26, "سُورَةُ الشُّعَرَاءِ", 227, 1], [27, "سُورَةُ النَّمۡلِ", 93, 1], [28, "سُورَةُ القَصَصِ", 88, 1], [29, "سُورَةُ العَنكَبُوتِ", 69, 1], [30, "سُورَةُ الرُّومِ", 60, 1], [31, "سُورَةُ لُقۡمَانَ", 34, 1], [32, "سُورَةُ السَّجۡدَةِ", 30, 1], [33, "سُورَةُ الأَحۡزَابِ", 73, 0], [34, "سُورَةُ سَبَإٍ", 54, 1], [35, "سُورَةُ فَاطِرٍ", 45, 1], [36, "سُورَةُ يسٓ", 83, 1], [37, "سُورَةُ الصَّافَّاتِ", 182, 1], [38, "سُورَةُ صٓ", 88, 1], [39, "سُورَةُ الزُّمَرِ", 75, 1], [40, "سُورَةُ غَافِرٍ", 85, 1], [41, "سُورَةُ فُصِّلَتۡ", 54, 1], [42, "سُورَةُ الشُّورَىٰ", 53, 1], [43, "سُورَةُ الزُّخۡرُفِ", 89, 1], [44, "سُورَةُ الدُّخَانِ", 59, 1], [45, "سُورَةُ الجَاثِيَةِ", 37, 1], [46, "سُورَةُ الأَحۡقَافِ", 35, 1], [47, "سُورَةُ مُحَمَّدٍ", 38, 0], [48, "سُورَةُ الفَتۡحِ", 29, 0], [49, "سُورَةُ الحُجُرَاتِ", 18, 0], [50, "سُورَةُ قٓ", 45, 1], [51, "سُورَةُ الذَّارِيَاتِ", 60, 1], [52, "سُورَةُ الطُّورِ", 49, 1], [53, "سُورَةُ النَّجۡمِ", 62, 1], [54, "سُورَةُ القَمَرِ", 55, 1], [55, "سُورَةُ الرَّحۡمَٰن", 78, 0], [56, "سُورَةُ الوَاقِعَةِ", 96, 1], [57, "سُورَةُ الحَدِيدِ", 29, 0], [58, "سُورَةُ المُجَادلَةِ", 22, 0], [59, "سُورَةُ الحَشۡرِ", 24, 0], [60, "سُورَةُ المُمۡتَحنَةِ", 13, 0], [61, "سُورَةُ الصَّفِّ", 14, 0], [62, "سُورَةُ الجُمُعَةِ", 11, 0], [63, "سُورَةُ المُنَافِقُونَ", 11, 0], [64, "سُورَةُ التَّغَابُنِ", 18, 0], [65, "سُورَةُ الطَّلَاقِ", 12, 0], [66, "سُورَةُ التَّحۡرِيمِ", 12, 0], [67, "سُورَةُ المُلۡكِ", 30, 1], [68, "سُورَةُ القَلَمِ", 52, 1], [69, "سُورَةُ الحَاقَّةِ", 52, 1], [70, "سُورَةُ المَعَارِجِ", 44, 1], [71, "سُورَةُ نُوحٍ", 28, 1], [72, "سُورَةُ الجِنِّ", 28, 1], [73, "سُورَةُ المُزَّمِّلِ", 20, 1], [74, "سُورَةُ المُدَّثِّرِ", 56, 1], [75, "سُورَةُ القِيَامَةِ", 40, 1], [76, "سُورَةُ الإِنسَانِ", 31, 0], [77, "سُورَةُ المُرۡسَلَاتِ", 50, 1], [78, "سُورَةُ النَّبَإِ", 40, 1], [79, "سُورَةُ النَّازِعَاتِ", 46, 1], [80, "سُورَةُ عَبَسَ", 42, 1], [81, "سُورَةُ التَّكۡوِيرِ", 29, 1], [82, "سُورَةُ الانفِطَارِ", 19, 1], [83, "سُورَةُ المُطَفِّفِينَ", 36, 1], [84, "سُورَةُ الانشِقَاقِ", 25, 1], [85, "سُورَةُ البُرُوجِ", 22, 1], [86, "سُورَةُ الطَّارِقِ", 17, 1], [87, "سُورَةُ الأَعۡلَىٰ", 19, 1], [88, "سُورَةُ الغَاشِيَةِ", 26, 1], [89, "سُورَةُ الفَجۡرِ", 30, 1], [90, "سُورَةُ البَلَدِ", 20, 1], [91, "سُورَةُ الشَّمۡسِ", 15, 1], [92, "سُورَةُ اللَّيۡلِ", 21, 1], [93, "سُورَةُ الضُّحَىٰ", 11, 1], [94, "سُورَةُ الشَّرۡحِ", 8, 1], [95, "سُورَةُ التِّينِ", 8, 1], [96, "سُورَةُ العَلَقِ", 19, 1], [97, "سُورَةُ القَدۡرِ", 5, 1], [98, "سُورَةُ البَيِّنَةِ", 8, 0], [99, "سُورَةُ الزَّلۡزَلَةِ", 8, 0], [100, "سُورَةُ العَادِيَاتِ", 11, 1], [101, "سُورَةُ القَارِعَةِ", 11, 1], [102, "سُورَةُ التَّكَاثُرِ", 8, 1], [103, "سُورَةُ العَصۡرِ", 3, 1], [104, "سُورَةُ الهُمَزَةِ", 9, 1], [105, "سُورَةُ الفِيلِ", 5, 1], [106, "سُورَةُ قُرَيۡشٍ", 4, 1], [107, "سُورَةُ المَاعُونِ", 7, 1], [108, "سُورَةُ الكَوۡثَرِ", 3, 1], [109, "سُورَةُ الكَافِرُونَ", 6, 1], [110, "سُورَةُ النَّصۡرِ", 3, 0], [111, "سُورَةُ المَسَدِ", 5, 1], [112, "سُورَةُ الإِخۡلَاصِ", 4, 1], [113, "سُورَةُ الفَلَقِ", 5, 1], [114, "سُورَةُ النَّاسِ", 6, 1]],
    a = {
      f: "all",
      q: ""
    };
  function f(e) {
    return String(e).replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[\u0622\u0623\u0625\u0671]/g, "ا").replace(/\u0649/g, "ي").replace(/\u0629/g, "ه");
  }
  function s(e) {
    return mbAr(e);
  }
  window.fhInit = function () {
    var e = document.getElementById("fh_b");
    if (e) {
      var l = t.filter(function (u) {
        return u[3];
      }).length;
      e.innerHTML = '<div class="wp-box"><div class="wp-big">عدد السور <bdi>' + s(114) + "</bdi>: مكية <bdi>" + s(l) + "</bdi> ومدنية <bdi>" + s(114 - l) + "</bdi>. مجموع الآيات <bdi>" + s(6236) + '</bdi>.</div></div><div class="fh-tabs" role="group" aria-label="التصفية"><button type="button" class="fh-tab on" data-f="all">الكل</button><button type="button" class="fh-tab" data-f="1">المكية</button><button type="button" class="fh-tab" data-f="0">المدنية</button></div><input class="fh-in" id="fh_q" type="search" placeholder="ابحث بالاسم أو الرقم" aria-label="بحث"><div id="fh_l"></div>';
      for (var r = e.querySelectorAll(".fh-tab"), c = 0; c < r.length; c++) r[c].onclick = function () {
        a.f = this.getAttribute("data-f");
        for (var u = 0; u < r.length; u++) r[u].className = "fh-tab" + (r[u] === this ? " on" : "");
        n();
      };
      document.getElementById("fh_q").oninput = function () {
        a.q = this.value, n();
      }, n();
    }
  };
  function n() {
    var e = document.getElementById("fh_l");
    if (e) {
      var l = f(a.q.trim()).replace(/^\u0627\u0644/, ""),
        r = l.replace(/[\u0660-\u0669]/g, function (i) {
          return i.charCodeAt(0) - 1632;
        }),
        c = "",
        u = 0;
      t.forEach(function (i) {
        if (!(a.f !== "all" && String(i[3]) !== a.f)) {
          if (r) {
            var o = String(i[0]) === r || f(i[1]).replace(/^\u0627\u0644/, "").indexOf(r) >= 0;
            if (!o) return;
          }
          u++, c += '<div class="fh-row"><span class="fh-n"><bdi>' + s(i[0]) + '</bdi></span><span class="fh-t">' + i[1] + '<span class="fh-s">عدد الآيات: <bdi>' + s(i[2]) + '</bdi></span></span><span class="fh-tag ' + (i[3] ? "fh-m" : "fh-d") + '">' + (i[3] ? "مكية" : "مدنية") + "</span></div>";
        }
      }), e.innerHTML = c || '<div class="wp-box wp-big">لا توجد سورة بهذا الاسم.</div>';
    }
  }
})(), function () {
  try {
    if (["ar", "en", "fr", "ur", "id", "tr", "es", "hi", "bn", "pt", "ru", "ja", "zh", "de", "sw", "fa"].forEach(function (n) {
      I[n] || (I[n] = {}), I[n].nav_fahras = "فهرس السور";
    }), !tabs.some(function (n) {
      return n[0] === "fahras";
    })) {
      for (var t = -1, a = 0; a < tabs.length; a++) tabs[a][0] === "quran" && (t = a);
      t < 0 && (t = tabs.length - 1), tabs.splice(t + 1, 0, ["fahras", "★", "فهرس السور"]);
    }
    for (var f = 0; f < GRP.length; f++) if (GRP[f][1].indexOf("quran") >= 0) {
      GRP[f][1].indexOf("fahras") < 0 && GRP[f][1].push("fahras");
      break;
    }
    var s = document.getElementById("vstamp");
    buildNav();
  } catch (_unused147) {}
}(), function () {
  try {
    var t = (location.hash || "").slice(1);
    t === "fahras" && setTimeout(function () {
      inited[t] = 0, show(t, 1);
    }, 400);
  } catch (_unused148) {}
}();
;
(function () {
  var t = document.getElementById("toTop"),
    o = 0;
  function n() {
    o = 0;
    var e = window.pageYOffset || document.documentElement.scrollTop || 0;
    t.className = e > 500 ? "on" : "";
  }
  window.addEventListener("scroll", function () {
    o || (o = setTimeout(n, 100));
  }, {
    passive: !0
  }), t.onclick = function () {
    try {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    } catch (_unused149) {
      window.scrollTo(0, 0);
    }
  }, n();
})();
;
(function () {
  var s = function s(t) {
    return String(t).padStart(3, "0");
  };
  window.MQ = {
    "ar.alafasy": {
      id: 123,
      u: "https://cdn.mp3quran.net/audio/mishary-alafasy/r1/"
    },
    "ar.husary": {
      id: 118,
      u: "https://cdn.mp3quran.net/audio/mahmoud-husary/r1/"
    },
    "ar.minshawi": {
      id: 112,
      u: "https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/"
    },
    "ar.shaatree": {
      id: 4,
      u: "https://cdn.mp3quran.net/audio/abubakr-shatri/r1/"
    },
    "ar.hudhaify": {
      id: 74,
      u: "https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/"
    }
  };
  var a = {};
  function p(t, e) {
    var i = t.id + "_" + e;
    return a[i] ? Promise.resolve(a[i]) : fetch("https://www.mp3quran.net/api/v3/ayat_timing?surah=" + e + "&read=" + t.id).then(function (r) {
      if (!r.ok) throw 0;
      return r.json();
    }).then(function (r) {
      return a[i] = r, r;
    });
  }
  window.mqStop = function (t) {
    t && (t._tk = (t._tk || 0) + 1, clearInterval(t._iv));
  }, window.mqSeg = function (t, e, i, r, v, w) {
    mqStop(t);
    var o = t._tk;
    return p(e, i).then(function (_) {
      var d = null,
        f = null;
      if (_.forEach(function (n) {
        n.ayah === r && (d = n), n.ayah === v && (f = n);
      }), !d || !f) throw 0;
      var y = d.start_time / 1e3,
        k = f.end_time / 1e3,
        h = e.u + s(i) + ".mp3",
        c = 0;
      function m() {
        c || t._tk !== o || (c = 1, clearInterval(t._iv), t.pause(), w());
      }
      return new Promise(function (n, q) {
        function l() {
          if (t._tk !== o) return n();
          try {
            t.currentTime = y;
          } catch (_unused150) {}
          t.onended = m, t._iv = setInterval(function () {
            if (t._tk !== o) {
              clearInterval(t._iv);
              return;
            }
            t.currentTime >= k - .04 && m();
          }, 50);
          var u = t.play();
          u && u.then ? u.then(n, q) : n();
        }
        t.src === h && t.readyState > 0 ? l() : (t.preload = "metadata", t.onloadedmetadata = function () {
          t.onloadedmetadata = null, l();
        }, t.src = h, t.load());
      });
    });
  };
})();
;
(function () {
  try {
    var s = {
      ar: "تطبيقات",
      en: "Apps",
      fr: "Applications",
      ur: "ایپس",
      id: "Aplikasi",
      tr: "Uygulamalar",
      es: "Apps",
      hi: "ऐप्स",
      bn: "অ্যাপ",
      pt: "Apps",
      ru: "Приложения",
      ja: "アプリ",
      zh: "应用",
      de: "Apps",
      sw: "Programu",
      fa: "برنامه‌ها"
    };
    if (Object.keys(s).forEach(function (a) {
      I[a] || (I[a] = {}), I[a].nav_apps = s[a];
    }), !tabs.some(function (a) {
      return a[0] === "apps";
    })) {
      for (var t = -1, i = 0; i < tabs.length; i++) tabs[i][0] === "sites" && (t = i);
      t < 0 && (t = tabs.length - 1), tabs.splice(t + 1, 0, ["apps", "★", "تطبيقات"]);
    }
    for (var p = 0; p < GRP.length; p++) if (GRP[p][1].indexOf("sites") >= 0) {
      GRP[p][1].indexOf("apps") < 0 && GRP[p][1].push("apps");
      break;
    }
    buildNav();
  } catch (_unused151) {}
})(), function () {
  try {
    var s = (location.hash || "").slice(1);
    s === "apps" && setTimeout(function () {
      inited[s] = 0, show(s, 1);
    }, 400);
  } catch (_unused152) {}
}();
;
(function () {
  try {
    var a = (location.search || "") + (location.hash || ""),
      t = !1,
      r = !1;
    if (/[?&#]me=0(?:&|$)/.test(a)) try {
      localStorage.removeItem("jq_me");
    } catch (_unused153) {}
    if (/[?&#]me=1(?:&|$)/.test(a)) {
      t = !0, r = !0;
      try {
        localStorage.setItem("jq_me", "1");
      } catch (_unused154) {}
    } else try {
      localStorage.getItem("jq_me") === "1" && (t = !0);
    } catch (_unused155) {}
    var o = "https://jannat-counter.samisaleh875.workers.dev";
    if (t) {
      if (r) try {
        fetch(o + "/own?me=1", {
          method: "POST",
          keepalive: !0
        });
      } catch (_unused156) {}
      return;
    }
    if (sessionStorage.getItem("vc1")) return;
    sessionStorage.setItem("vc1", "1");
    var c = new AbortController(),
      i = setTimeout(function () {
        c.abort();
      }, 8e3);
    fetch(o + "/hit", {
      method: "POST",
      signal: c.signal
    }).then(function () {
      clearTimeout(i);
    }).catch(function () {
      clearTimeout(i);
    });
  } catch (_unused157) {}
})();
;
window.SAMI_INSTALL = {
  name: "جَنَّةُ القُرءَانِ",
  apk: "https://samisaleh875-ai.github.io/app/quran-qibla-1.3.33-notif.apk?v=1.3.33",
  web: "./",
  manifest: "manifest.webmanifest",
  sw: "sw.js"
};
;
(function () {
  function o() {
    try {
      var l = [["isbox", "i_btn"], ["bkbox", null]];
      l.forEach(function (t) {
        var e = document.getElementById(t[0]);
        if (!(!e || e.querySelector(".si-card"))) {
          var n = document.createElement("div");
          n.className = "si-host";
          var a = t[1] ? document.getElementById(t[1]) : null;
          a && a.parentNode === e ? e.insertBefore(n, a) : e.appendChild(n), window.SamiInstall && SamiInstall.mount && SamiInstall.mount(n);
        }
      });
    } catch (_unused158) {}
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", o) : o();
})();
;
function gregNow() {
  try {
    var t = (typeof LOC === "undefined" ? "undefined" : _typeof(LOC)) < "u" && LOC[LG] || "ar-EG";
    t === "en" && (t = "en-GB");
    var e = new Intl.DateTimeFormat(t, {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date());
    return e;
  } catch (_unused159) {
    return "";
  }
}
function updDates() {
  try {
    var t = document.getElementById("gnow");
    t && (t.textContent = gregNow());
  } catch (_unused160) {}
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", updDates) : updDates(), function () {
  var t = window.setLang;
  if (typeof t == "function" && !t.__gd) {
    var e = function e() {
      var n = t.apply(this, arguments);
      return updDates(), n;
    };
    e.__gd = 1, window.setLang = e;
  }
}(), document.addEventListener("change", function (t) {
  t.target && t.target.tagName === "SELECT" && setTimeout(updDates, 80);
}, !0);
;
(function () {
  function p(t) {
    return String(t).replace(/[0-9]/g, function (n) {
      return "٠١٢٣٤٥٦٧٨٩"[n];
    });
  }
  function d(t) {
    var n = p(t);
    return t === 1 ? "عنصر واحد" : t === 2 ? "عنصرين" : t >= 3 && t <= 10 ? n + " عناصر" : n + " عنصرًا";
  }
  function o(t, n) {
    var e = document.getElementById("bk_msg");
    e && (e.textContent = t, e.style.color = n ? "#b00020" : "#0e7490");
  }
  function b() {
    var t = [];
    try {
      for (var n = 0; n < localStorage.length; n++) {
        var e = localStorage.key(n);
        window.BKOK(e) && t.push(e);
      }
    } catch (_unused161) {}
    return t;
  }
  function m() {
    var t = {
        app: "jannat-alquran",
        v: 2,
        saved: new Date().toISOString(),
        data: {}
      },
      n = 0;
    return b().forEach(function (e) {
      try {
        t.data[e] = localStorage.getItem(e), n++;
      } catch (_unused162) {}
    }), {
      json: JSON.stringify(t),
      n: n
    };
  }
  function u(t) {
    return document.getElementById(t);
  }
  function f(t) {
    var n = u("bk_panel");
    if (!n) return null;
    n.hidden = !1;
    var e = u("bk_ta");
    e.readOnly = t === "copy", e.value = "", e.style.background = t === "copy" ? "#f4f9fb" : "#fff";
    var r = u("bk_actions");
    if (r.innerHTML = "", t === "paste") {
      var a = document.createElement("button");
      a.type = "button", a.textContent = "استعادة الآن", a.onclick = v;
      var i = document.createElement("button");
      i.type = "button", i.textContent = "إلغاء", i.onclick = function () {
        n.hidden = !0, e.value = "", r.innerHTML = "", o("");
      }, r.appendChild(a), r.appendChild(i);
    } else {
      var c = document.createElement("button");
      c.type = "button", c.textContent = "تم", c.onclick = function () {
        n.hidden = !0, o("");
      }, r.appendChild(c);
    }
    return e;
  }
  window.bkArNum = p, window.bkCnt = d, window.bkCopy = function () {
    var t = m();
    if (!t.n) {
      o("لسه مفيش تقدم محفوظ في الجهاز ده تنسخه.", 1);
      return;
    }
    var n = t.json,
      e = f("copy");
    if (!e) return;
    e.value = n;
    function r() {
      try {
        e.focus(), e.select();
        var i = document.execCommand("copy");
        if (i) return o("تم نسخ نسختك (" + d(t.n) + "). الصقها في ملاحظة أو رسالة لنفسك واحتفظ بها."), !0;
      } catch (_unused163) {}
      return !1;
    }
    function a() {
      r() || o("الحافظة مش متاحة على الجهاز ده — النسخة (" + d(t.n) + ") ظاهرة في المربع تحت، اضغط عليها مطوّلًا واختار «تحديد الكل» ثم «نسخ».");
    }
    try {
      navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(n).then(function () {
        o("تم نسخ نسختك (" + d(t.n) + "). الصقها في ملاحظة أو رسالة لنفسك واحتفظ بها.");
      }, a) : a();
    } catch (_unused164) {
      a();
    }
  }, window.bkPaste = function () {
    var t = f("paste");
    t && (o(""), t.focus());
  };
  function v() {
    var t = u("bk_ta");
    if (t) {
      var n = (t.value || "").trim();
      if (!n) {
        o("الصق نص النسخة الأول.", 1);
        return;
      }
      var e;
      try {
        e = JSON.parse(n);
      } catch (_unused165) {
        o("النص ده مش نسخة صحيحة — اتأكد إنك نسخته كامل من «انسخ نسختك».", 1);
        return;
      }
      if (!e || e.app !== "jannat-alquran" || !e.data || _typeof(e.data) != "object") {
        o("النص ده مش نسخة احتياطية من جَنَّةُ القُرءَانِ.", 1);
        return;
      }
      if (e.v !== 2 && e.v !== 1) {
        o("هذه النسخة بإصدار غير معروف للموقع. حدّث الصفحة وحاول مرة أخرى.", 1);
        return;
      }
      var r = Object.keys(e.data).filter(function (l) {
        return window.BKOK(l) && typeof e.data[l] == "string";
      });
      if (!r.length) {
        o("النسخة مفيهاش بيانات تخص الموقع.", 1);
        return;
      }
      var chg = r.filter(function (l) {
        return localStorage.getItem(l) !== e.data[l];
      });
      if (!chg.length) {
        o("مفيش أي فرق: بياناتك الحالية هي هي اللي في النسخة.", 0);
        return;
      }
      var a = u("bk_actions");
      a.innerHTML = "", o("النسخة دي فيها " + d(r.length) + "، وهيتغيّر عندك " + d(chg.length) + ": " + window.BKSUM(chg) + ". هنحفظ نسخة من وضعك الحالي في ملف الأول. نكمّل؟");
      var i = document.createElement("button");
      i.type = "button", i.textContent = "نعم، استعيد";
      var c = document.createElement("button");
      c.type = "button", c.textContent = "إلغاء", i.onclick = function () {
        try {
          var pv = {
            app: "jannat-alquran",
            v: 2,
            saved: new Date().toISOString(),
            data: {}
          };
          chg.forEach(function (l) {
            pv.data[l] = localStorage.getItem(l);
          });
          localStorage.setItem("jq_bk_prev", JSON.stringify(pv));
          var dt = new Date();
          dlBlob(new Blob([JSON.stringify(pv)], {
            type: "application/json"
          }), "jannat-backup-قبل-الاستعادة-" + dt.getFullYear() + "-" + ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2) + ".json");
          chg.forEach(function (l) {
            localStorage.setItem(l, e.data[l]);
          });
        } catch (_unused166) {
          o("تعذّر الحفظ: مساحة المتصفح ممتلئة أو التخزين معطّل.", 1);
          return;
        }
        o("تمت الاستعادة. جارٍ إعادة تحميل الصفحة…"), setTimeout(function () {
          location.reload();
        }, 900);
      }, c.onclick = function () {
        a.innerHTML = "", o("اتلغت الاستعادة.");
      }, a.appendChild(i), a.appendChild(c);
    }
  }
  function y() {
    var t = u("bk_box");
    if (!(!t || u("bk_panel"))) {
      var n = t.querySelector(".bk"),
        e = document.createElement("div");
      e.className = "bk", e.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px";
      var r = document.createElement("button");
      r.type = "button", r.textContent = "انسخ نسختك", r.onclick = function () {
        bkCopy();
      };
      var a = document.createElement("button");
      a.type = "button", a.textContent = "لصق نسخة", a.onclick = function () {
        bkPaste();
      }, e.appendChild(r), e.appendChild(a), n && (n.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px"), n && n.parentNode === t ? t.insertBefore(e, n.nextSibling) : t.appendChild(e);
      var i = document.createElement("div");
      i.id = "bk_panel", i.hidden = !0, i.style.cssText = "margin-top:10px;position:relative", i.innerHTML = '<textarea id="bk_ta" spellcheck="false" placeholder="الصق نص النسخة هنا" style="width:100%;min-height:130px;font-size:15px;line-height:1.6;direction:ltr;text-align:left;border:2px solid #6ba3bd;border-radius:10px;padding:8px;box-sizing:border-box"></textarea><div id="bk_actions" class="bk" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"></div>', t.appendChild(i);
    }
  }
  var s = 0;
  (function t() {
    if (s++, u("bk_box")) {
      y();
      return;
    }
    s < 40 && setTimeout(t, 250);
  })();
})();
;
(function () {
  function p(r) {
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", r) : r();
  }
  p(function () {
    var r = document.getElementById("mxchips");
    r && r.addEventListener("click", function (i) {
      var n = i.target.closest("button");
      if (n) {
        var e = n.getAttribute("data-sec");
        if (e === "quran" && typeof openQuran == "function") openQuran();else if (e === "tafsir" && typeof openTaf == "function" && typeof jqLastPos == "function" && jqLastPos()) {
          var o = jqLastPos();
          try {
            hideSplash();
          } catch (_unused167) {}
          openTaf(o.s, o.a || 1);
        } else if (e && typeof show == "function") {
          show(e);
          try {
            hideSplash();
          } catch (_unused168) {}
        }
        [].forEach.call(r.querySelectorAll("button"), function (a) {
          a.classList.toggle("on", a === n);
        });
      }
    });
    var c = document.getElementById("mxq");
    c && c.addEventListener("input", function () {
      var i = c.value.trim(),
        n = 0;
      document.querySelectorAll("#home .shelf").forEach(function (t) {
        var s = 0;
        t.querySelectorAll(".card").forEach(function (m) {
          var y = !i || m.textContent.indexOf(i) > -1;
          m.style.display = y ? "" : "none", y && (s++, n++);
        }), t.style.display = s || !i ? "" : "none";
      });
      var e = document.getElementById("mxfb"),
        o = document.querySelector(".mx-top");
      function a() {
        return e || (e = document.createElement("div"), e.id = "mxfb", e.className = "card", e.style.margin = "14px 0", o && o.parentNode ? o.parentNode.insertBefore(e, o.nextSibling) : document.getElementById("home").appendChild(e), e);
      }
      function l() {
        var t = c.value.trim();
        show("search");
        var s = document.getElementById("sqi");
        s && (s.value = t, s.focus()), typeof srGo == "function" && srGo();
      }
      if (i && n === 0) {
        a(), e.innerHTML = '<h2>لا نتائج في هذه الصفحة</h2><p class="src" style="text-align:right;font-size:17px;line-height:1.9">لم نجد هذا اللفظ في بطاقات هذه الصفحة. يمكنك البحث عنه في الموقع كله أو في نص القرآن الكريم.</p><div style="text-align:center;display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="b" type="button" id="mxfbb">ابحث في الموقع كله ←</button><button class="b" type="button" id="mxfbs" style="background:#0e7490">ابحث في القرآن ←</button></div>';
        var f = document.getElementById("mxfbb");
        f && f.addEventListener("click", l);
        var d = document.getElementById("mxfbs");
        d && d.addEventListener("click", function () {
          var t = document.getElementById("sqi");
          t && (t.value = c.value.trim()), show("search"), typeof srGo == "function" && srGo();
        }), e.style.display = "";
      } else if (i && n > 0) {
        a(), e.innerHTML = '<p class="src" style="text-align:right;font-size:16px;margin:0">ظهر ' + n + ' في بطاقات هذه الصفحة. <a href="#" id="mxfbm" style="color:#0e7490;font-weight:700">ابحث في الموقع كله ←</a></p>';
        var u = document.getElementById("mxfbm");
        u && u.addEventListener("click", function (t) {
          t.preventDefault(), l();
        }), e.style.display = "";
      } else e && (e.style.display = "none");
    });
  });
})();
;
(function () {
  var t = window.scrollY || 0,
    i = null;
  function r() {
    return window.innerWidth <= 560;
  }
  function a() {
    return document.querySelector(".nav4");
  }
  function n(e) {
    var s = a();
    s && (e ? s.classList.add("nav4h") : s.classList.remove("nav4h"));
  }
  function l() {
    var e = window.scrollY || 0;
    r() ? e < t - 8 ? (n(!1), clearTimeout(i), i = setTimeout(function () {
      n(!0);
    }, 2600)) : e > t + 8 && (n(!0), clearTimeout(i)) : e > t + 8 ? n(!0) : e < t - 8 && n(!1), t = e;
  }
  function o() {
    var e = a();
    e && (e.style.transition = "opacity .25s ease", r() && n(!0), window.addEventListener("scroll", l, {
      passive: !0
    }), window.addEventListener("resize", function () {
      r() || n(!1);
    }));
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", o) : o(), setTimeout(o, 1500);
})();
;
(function () {
  var f = {
    "\\u2190": 1,
    "\\u2192": 1,
    "\\u25C0": 1,
    "\\u25B6": 1
  };
  function i() {
    return '<svg class="jqarw" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>';
  }
  function c() {
    return '<svg class="jqtri" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  }
  function s(a) {
    var u = document.createElement("span");
    return u.className = "jqx", u.innerHTML = a === "t" ? c() : i(), u;
  }
  function o(a) {
    var u = a.nodeValue;
    if (u) {
      var e = u.match(/^(.*?)([\u2190\u2192\u25C0\u25B6\u25B2\u25BC])(.*)$/);
      if (e) {
        var t = e[2],
          n = t === "<svg class='icn' viewBox='0 0 24 24' aria-hidden='true'><path d='M8 5.4v13.2L19 12z' fill='currentColor'/></svg>" || t === "◀" || t === "▲" || t === "▼" ? "t" : "a",
          r = document.createDocumentFragment();
        e[1] && r.appendChild(document.createTextNode(e[1])), r.appendChild(s(n)), e[3] && r.appendChild(document.createTextNode(e[3])), a.parentNode.replaceChild(r, a);
      }
    }
  }
  function d(a) {
    for (var u = document.createTreeWalker(a, NodeFilter.SHOW_TEXT, null, !1), e = [], t; t = u.nextNode();) if (!(!t.nodeValue || !/[\u2190\u2192\u25C0\u25B6\u25B2\u25BC]/.test(t.nodeValue))) {
      var n = t.parentNode;
      !n || /^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(n.nodeName) || n.closest && n.closest("svg,script,style,[data-noi18n]") || e.push(t);
    }
    for (var r = 0; r < e.length; r++) o(e[r]);
  }
  function l() {
    d(document.body), new MutationObserver(function (a) {
      for (var u = 0; u < a.length; u++) {
        var e = a[u];
        if (e.type === "childList" && e.addedNodes) for (var t = 0; t < e.addedNodes.length; t++) {
          var n = e.addedNodes[t];
          n.nodeType === 3 ? /[\u2190\u2192\u25C0\u25B6\u25B2\u25BC]/.test(n.nodeValue || "") && o(n) : n.nodeType === 1 && d(n);
        }
      }
    }).observe(document.body, {
      childList: !0,
      subtree: !0
    });
  }
  setTimeout(l, 600);
})();
;
(function () {
  function i() {
    try {
      return window.jqLang === "en" || document.documentElement.lang === "en";
    } catch (_unused169) {
      return !1;
    }
  }
  var r = [["باقي آية واحدة على وردك", "One verse left in your portion"], ["ما شاء الله، أتممت وردك اليوم", "Well done, you finished today's portion"], ["آيات اليوم:", "Today's verses:"], [" سلسلة: لم تبدأ بعد", " series: not started yet"], [" سلسلة ", " series "], [" يومًا", " days"], [" يوم", " days"], ["باقي ", ""], [" آية على وردك", " verses left in your portion"], ["ختمتك:", "Your khatmah:"], [" من ", " of "], [" آية", " verses"], ["٪", "%"], ["— لم تبدأ بعد", "— not started yet"]];
  function o(e) {
    if (!(!i() || !e)) {
      var t = e.innerHTML,
        u = t,
        n;
      for (n = 0; n < r.length; n++) t = t.split(r[n][0]).join(r[n][1]);
      t = t.replace(/[\u0660-\u0669]/g, function (a) {
        return String(a.charCodeAt(0) - 1632);
      }), t !== u && (e.innerHTML = t, e.setAttribute("dir", "ltr"), e.style.textAlign = "left");
    }
  }
  function s() {
    var e = document.getElementById("daybox");
    e && (o(e), new MutationObserver(function () {
      o(e);
    }).observe(e, {
      childList: !0,
      subtree: !0,
      characterData: !0
    }));
  }
  setTimeout(s, 900);
})();
;
(function () {
  function A() {
    try {
      return window.jqLang === "en" || document.documentElement.lang === "en";
    } catch (_unused170) {
      return !1;
    }
  }
  var l = {
    الفاتحه: "Al-Faatiha",
    البقره: "Al-Baqara",
    العمران: "Aal-i-Imraan",
    النساء: "An-Nisaa",
    المائده: "Al-Maaida",
    الانعام: "Al-An'aam",
    الاعراف: "Al-A'raaf",
    الانفال: "Al-Anfaal",
    التوبه: "At-Tawba",
    يونس: "Yunus",
    هود: "Hud",
    يوسف: "Yusuf",
    الرعد: "Ar-Ra'd",
    ابراهيم: "Ibrahim",
    الحجر: "Al-Hijr",
    النحل: "An-Nahl",
    الاسراء: "Al-Israa",
    الكهف: "Al-Kahf",
    مريم: "Maryam",
    طه: "Taa-Haa",
    الانبياء: "Al-Anbiyaa",
    الحج: "Al-Hajj",
    المؤمنون: "Al-Muminoon",
    النور: "An-Noor",
    الفرقان: "Al-Furqaan",
    الشعراء: "Ash-Shu'araa",
    النمل: "An-Naml",
    القصص: "Al-Qasas",
    العنكبوت: "Al-Ankaboot",
    الروم: "Ar-Room",
    لقمان: "Luqman",
    السجده: "As-Sajda",
    الاحزاب: "Al-Ahzaab",
    سبا: "Saba",
    فاطر: "Faatir",
    يس: "Yaseen",
    الصافات: "As-Saaffaat",
    ص: "Saad",
    الزمر: "Az-Zumar",
    غافر: "Ghafir",
    فصلت: "Fussilat",
    الشوري: "Ash-Shura",
    الزخرف: "Az-Zukhruf",
    الدخان: "Ad-Dukhaan",
    الجاثيه: "Al-Jaathiya",
    الاحقاف: "Al-Ahqaf",
    محمد: "Muhammad",
    الفتح: "Al-Fath",
    الحجرات: "Al-Hujuraat",
    ق: "Qaaf",
    الذاريات: "Adh-Dhaariyat",
    الطور: "At-Tur",
    النجم: "An-Najm",
    القمر: "Al-Qamar",
    الرحمن: "Ar-Rahmaan",
    الواقعه: "Al-Waaqia",
    الحديد: "Al-Hadid",
    المجادله: "Al-Mujaadila",
    الحشر: "Al-Hashr",
    الممتحنه: "Al-Mumtahana",
    الصف: "As-Saff",
    الجمعه: "Al-Jumu'a",
    المنافقون: "Al-Munaafiqoon",
    التغابن: "At-Taghaabun",
    الطلاق: "At-Talaaq",
    التحريم: "At-Tahrim",
    الملك: "Al-Mulk",
    القلم: "Al-Qalam",
    الحاقه: "Al-Haaqqa",
    المعارج: "Al-Ma'aarij",
    نوح: "Nooh",
    الجن: "Al-Jinn",
    المزمل: "Al-Muzzammil",
    المدثر: "Al-Muddaththir",
    القيامه: "Al-Qiyaama",
    الانسان: "Al-Insaan",
    المرسلات: "Al-Mursalaat",
    النبا: "An-Naba",
    النازعات: "An-Naazi'aat",
    عبس: "Abasa",
    التكوير: "At-Takwir",
    الانفطار: "Al-Infitaar",
    المطففين: "Al-Mutaffifin",
    الانشقاق: "Al-Inshiqaaq",
    البروج: "Al-Burooj",
    الطارق: "At-Taariq",
    الاعلي: "Al-A'laa",
    الغاشيه: "Al-Ghaashiya",
    الفجر: "Al-Fajr",
    البلد: "Al-Balad",
    الشمس: "Ash-Shams",
    الليل: "Al-Lail",
    الضحي: "Ad-Dhuhaa",
    الشرح: "Ash-Sharh",
    التين: "At-Tin",
    العلق: "Al-Alaq",
    القدر: "Al-Qadr",
    البينه: "Al-Bayyina",
    الزلزله: "Az-Zalzala",
    العاديات: "Al-Aadiyaat",
    القارعه: "Al-Qaari'a",
    التكاثر: "At-Takaathur",
    العصر: "Al-Asr",
    الهمزه: "Al-Humaza",
    الفيل: "Al-Fil",
    قريش: "Quraish",
    الماعون: "Al-Maa'un",
    الكوثر: "Al-Kawthar",
    الكافرون: "Al-Kaafiroon",
    النصر: "An-Nasr",
    المسد: "Al-Masad",
    الاخلاص: "Al-Ikhlaas",
    الفلق: "Al-Falaq",
    الناس: "An-Naas"
  };
  function i(t) {
    return t = t.replace(/[\u064B-\u0655\u0670\u06D6-\u06ED\u0640]/g, "").replace(/سورة/g, ""), t = t.replace(/[\u0671\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي"), t.replace(/\s+/g, "").trim();
  }
  var u = [["أكمل من حيث توقفت", "Continue where you stopped"], ["باقي آية واحدة على وردك", "One verse left in your portion"], ["ما شاء الله، أتممت وردك اليوم", "Well done, you finished today's portion"], ["آيات اليوم:", "Today's verses:"], [" سلسلة: لم تبدأ بعد", " Series: not started yet"], [" سلسلة ", " Series "], [" يومًا", " days"], [" يوم", " days"], ["وردك اليوم:", "Your portion today:"], ["باقي ", ""], [" آية على وردك", " verses left in your portion"], ["ختمتك:", "Your khatmah:"], [" آية (", " verses ("], [" آية ", " , verse "], [" من ", " of "], [" آية", " verses"], ["٪", "%"], ["— لم تبدأ بعد", "— not started yet"]];
  function o(t) {
    if (!(!A() || !t)) {
      var a = t.innerHTML,
        n = a,
        r;
      for (r = 0; r < u.length; r++) a = a.split(u[r][0]).join(u[r][1]);
      a = a.replace(/Verse/g, "verses"), a = a.replace(/\s+,/g, ","), a = a.replace(/[\u0600-\u06FF][\u0600-\u06FF\s\u064B-\u0655\u0670\u06D6-\u06ED]*/g, function (e) {
        var d = i(e);
        return l[d] || e;
      }), a = a.replace(/[\u0660-\u0669]/g, function (e) {
        return String(e.charCodeAt(0) - 1632);
      }).replace(/\u066B/g, "."), a !== n && (t.innerHTML = a, t.setAttribute("dir", "ltr"), t.style.textAlign = "left");
    }
  }
  function s(t) {
    if (!(!A() || !t)) {
      var a = t.innerHTML,
        n = a;
      a = a.replace(/[\u0600-\u06FF][\u0600-\u06FF\s\u064B-\u0655\u0670\u06D6-\u06ED]*/g, function (r) {
        var e = i(r);
        return l[e] || r;
      }), a !== n && (t.innerHTML = a, t.setAttribute("dir", "ltr"), t.style.textAlign = "left");
    }
  }
  function h() {
    ["daybox", "mine"].forEach(function (t) {
      var a = document.getElementById(t);
      a && (o(a), a.getAttribute("data-jqw") || (a.setAttribute("data-jqw", "1"), new MutationObserver(function () {
        o(a);
      }).observe(a, {
        childList: !0,
        subtree: !0,
        characterData: !0
      })));
    });
  }
  function f() {
    ["surahs"].forEach(function (t) {
      var a = document.getElementById(t);
      a && (s(a), a.getAttribute("data-jqn") || (a.setAttribute("data-jqn", "1"), new MutationObserver(function () {
        s(a);
      }).observe(a, {
        childList: !0,
        subtree: !0,
        characterData: !0
      })));
    });
  }
  setTimeout(h, 900), setTimeout(h, 2500), setTimeout(f, 1200), setTimeout(f, 3e3);
})();
;
try {
  fetch("/versions.json", {
    cache: "no-cache"
  }).then(function (t) {
    return t.json();
  }).then(function (t) {
    for (var n = document.querySelectorAll("[data-ver]"), e = 0; e < n.length; e++) {
      var c = n[e].getAttribute("data-ver");
      t[c] && (n[e].textContent = t[c]);
    }
  }).catch(function () {});
} catch (_unused171) {}
;
(function () {
  function d(t) {
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t) : t();
  }
  function i() {
    try {
      return JSON.parse(localStorage.getItem("jq_last") || "null");
    } catch (_unused172) {
      return null;
    }
  }
  function u(t) {
    try {
      localStorage.setItem("jq_last", JSON.stringify(t));
    } catch (_unused173) {}
  }
  function o(t) {
    try {
      var n = S.find(function (e) {
        return e.number == t;
      });
      return n ? n.name.replace("سُورَةُ ", "") : "سورة " + t;
    } catch (_unused174) {
      return "سورة " + t;
    }
  }
  function s(t) {
    try {
      return window.jqLang === "en" ? String(t) : window.mbAr ? mbAr(t) : String(t);
    } catch (_unused175) {
      return String(t);
    }
  }
  var l = 0;
  window.jqLastPos = i, window.jqOpenLabel = function () {
    var t = document.getElementById("opencs");
    if (t) {
      var n = i();
      if (!n || !n.s) {
        t.textContent = "لم تحدد موضعًا بعد. سيبدأ من سورة الفاتحة.";
        return;
      }
      var e = n.n || o(n.s);
      t.textContent = "آخر موضع: " + e + " · آية " + s(n.a || 1), !n.n && l < 6 && (!S || !S.length) && (l++, setTimeout(window.jqOpenLabel, 1500));
      try {
        fetch("https://api.alquran.cloud/v1/ayah/" + n.s + ":" + (n.a || 1)).then(function (a) {
          return a.json();
        }).then(function (a) {
          a && a.data && a.data.page && (t.textContent = "آخر موضع: " + e + " · آية " + s(n.a || 1) + " · صفحة " + s(a.data.page));
        }).catch(function () {});
      } catch (_unused176) {}
    }
  }, window.jqGoAyah = function (t) {
    var n = document.querySelectorAll("#text .v"),
      e = n[t - 1];
    if (e) {
      try {
        e.scrollIntoView({
          block: "center"
        });
      } catch (_unused177) {}
      try {
        e.classList.add("sel");
      } catch (_unused178) {}
    }
  }, window.jqIdx = function () {
    var t = document.getElementById("surahs"),
      n = t && t.closest(".card");
    if (n) try {
      n.scrollIntoView({
        block: "start"
      });
    } catch (_unused179) {}
  }, window.jqPage = function () {
    var t = document.getElementById("pgc");
    if (t) try {
      t.scrollIntoView({
        block: "start"
      });
    } catch (_unused180) {}
  }, window.openQuran = function () {
    try {
      hideSplash();
    } catch (_unused181) {}
    var t = i(),
      n = t && t.s ? t.s : 1,
      e = t && t.a ? t.a : 1,
      a = t && t.n || o(n);
    try {
      show("quran");
    } catch (_unused182) {}
    var c = document.getElementById("mxchips");
    c && [].forEach.call(c.querySelectorAll("button"), function (r) {
      r.classList.toggle("on", r.getAttribute("data-sec") === "quran");
    });
    try {
      openS(n).then(function () {
        u({
          s: n,
          a: e,
          n: o(n)
        }), e > 1 && setTimeout(function () {
          jqGoAyah(e);
        }, 600), jqOpenLabel();
      });
    } catch (_unused183) {}
  }, d(function () {
    var t = document.getElementById("surahs"),
      n = t && t.closest(".card");
    n && (n.id = "idxcard"), ["click", "change", "keydown", "touchstart"].forEach(function (c) {
      document.addEventListener(c, function () {
        window.__jqTafUser = 1, setTimeout(function () {
          window.__jqTafUser = 0;
        }, 3e3);
      }, !0);
    });
    var e = window.pick;
    typeof e == "function" && (window.pick = function (c, r) {
      return u({
        s: cur,
        a: c,
        n: o(cur)
      }), e.apply(this, arguments);
    });
    var a = window.openS;
    typeof a == "function" && (window.openS = function (c) {
      return u({
        s: c,
        a: 1,
        n: o(c)
      }), a.apply(this, arguments);
    }), jqOpenLabel();
  });
})();
;
(function () {
  function c(n) {
    try {
      return window.jqLang === "en" ? String(n) : window.mbAr ? mbAr(n) : String(n);
    } catch (_unused184) {
      return String(n);
    }
  }
  var u = {
    pg: {},
    jz: {},
    ok: 0
  };
  function d(n) {
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", n) : n();
  }
  window.jqDrawS = function () {
    try {
      var n = document.getElementById("surahs");
      if (!n) return;
      var t = document.getElementById("q");
      t = t ? t.value.trim() : "", n.innerHTML = S.filter(function (e) {
        return !t || e.name.indexOf(t) > -1;
      }).map(function (e) {
        var r = u.pg[e.number],
          i = u.jz[e.number],
          a = [];
        return r && a.push("صفحة " + c(r)), i && a.push("جزء " + c(i)), a.push(c(e.numberOfAyahs) + " آية"), '<button onclick="openS(' + e.number + ')" style="text-align:right">' + e.number + ". " + e.name.replace("سُورَةُ ", "") + '<span class="src" style="display:block;font-size:14px;line-height:1.6;font-weight:400">' + a.join(" · ") + "</span></button>";
      }).join("");
    } catch (_unused185) {}
  }, d(function () {
    try {
      window.drawS = window.jqDrawS;
    } catch (_unused186) {}
    fetch("https://api.alquran.cloud/v1/meta").then(function (n) {
      return n.json();
    }).then(function (n) {
      var t = n.data;
      function e(r, i) {
        for (var a = 0, o = 0; o < r.length; o++) {
          var f = r[o];
          (f.surah < i || f.surah === i && f.ayah <= 1) && (a = o + 1);
        }
        return a || 1;
      }
      t.surahs.references.forEach(function (r) {
        u.pg[r.number] = e(t.pages.references, r.number), u.jz[r.number] = e(t.juzs.references, r.number);
      }), u.ok = 1, (typeof S === "undefined" ? "undefined" : _typeof(S)) < "u" && S.length && window.jqDrawS();
    }).catch(function () {});
  });
})();
;
(function () {
  function u(e) {
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e) : e();
  }
  window.jqQUrls = function (rec, sura, cb) {
    var k = "jq_qu_" + rec + "_" + sura,
      mem = window.__jqQU = window.__jqQU || {};
    if (mem[k]) {
      cb(mem[k]);
      return;
    }
    try {
      var c = localStorage.getItem(k);
      if (c) {
        var arr = JSON.parse(c);
        if (arr && arr.length) {
          mem[k] = arr;
          cb(arr);
          return;
        }
      }
    } catch (_unused187) {}
    fetch("https://api.quran.com/api/v4/recitations/" + rec + "/by_chapter/" + sura + "?per_page=300").then(function (r) {
      return r.json();
    }).then(function (j) {
      var u = (j.audio_files || []).map(function (f) {
        return "https://verses.quran.com/" + f.url;
      });
      mem[k] = u;
      try {
        localStorage.setItem(k, JSON.stringify(u));
      } catch (_unused188) {}
      cb(u);
    }).catch(function () {
      cb(null);
    });
  }, window.jqAyahs = function () {
    var e = document.getElementById("qa");
    if (!e) return;
    if (window.__jqPlaying) {
      window.jqStopAyah();
      return;
    }
    var o = (typeof cur === "undefined" ? "undefined" : _typeof(cur)) < "u" && cur ? cur : 1,
      a = 0;
    try {
      a = +((S.filter(function (r) {
        return +r.number === +o;
      })[0] || {}).numberOfAyahs || 0);
    } catch (_unused189) {}
    if (!a) return;
    window.jqQUrls(8, o, function (urls) {
      if (!urls || !urls.length) {
        var m = document.getElementById("qa");
        if (m) m.textContent = "تعذّر تحميل صوت السورة. اتأكد من الاتصال وجرّب تاني.";
        return;
      }
      for (var t = [], n = 1; n <= a; n++) t.push({
        a: n,
        u: urls[n - 1]
      });
      if (t.length) {
        window.__jqList = t, window.__jqPlaying = 1;
        var d = 0;
        try {
          if ((typeof sel === "undefined" ? "undefined" : _typeof(sel)) < "u" && sel) {
            for (var i = 0; i < t.length; i++) if (t[i].a === sel) {
              d = i;
              break;
            }
          }
        } catch (_unused190) {}
        jqPlayIx(d);
      }
    });
  }, window.jqPlayIx = function (e) {
    var o = document.getElementById("qa"),
      a = window.__jqList || [];
    if (!a[e]) {
      window.jqStopAyah();
      return;
    }
    window.__jqIx = e, o.src = a[e].u;
    try {
      var c = o.play();
      c && c.catch && c.catch(function () {});
    } catch (_unused191) {}
    [].forEach.call(document.querySelectorAll("#text .v.sel"), function (n) {
      n.classList.remove("sel");
    });
    var t = document.querySelectorAll("#text .v")[a[e].a - 1];
    if (t) {
      t.classList.add("sel");
      try {
        t.scrollIntoView({
          block: "center"
        });
      } catch (_unused192) {}
    }
  }, window.jqStopAyah = function () {
    window.__jqPlaying = 0;
    var e = document.getElementById("qa");
    try {
      e.pause();
    } catch (_unused193) {}
  }, u(function () {
    var e = document.getElementById("qa");
    e && e.addEventListener("ended", function () {
      window.__jqPlaying && window.jqPlayIx((window.__jqIx || 0) + 1);
    });
  });
})();
;
(function () {
  if (window.__v236) return;
  window.__v236 = 1;
  function u(e) {
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e) : e();
  }
  function s() {
    return (document.documentElement.lang || "").indexOf("en") === 0;
  }
  function m(e) {
    try {
      return nmz(e);
    } catch (_unused194) {
      return "";
    }
  }
  function f() {
    try {
      return last();
    } catch (_unused195) {
      return null;
    }
  }
  u(function () {
    var e = document.getElementById("quran"),
      n = document.getElementById("idxcard");
    if (!(!e || !n)) {
      e.firstElementChild !== n && e.insertBefore(n, e.firstElementChild);
      var a = document.getElementById("openc");
      if (a && (a.style.display = "none"), !document.getElementById("jqres")) {
        var o = f(),
          d = o && o.s ? o.s : 1,
          y = o && o.n || m(d) || "" + d,
          t = document.createElement("button");
        t.id = "jqres", t.type = "button", t.className = "jqres", t.innerHTML = (s() ? "Continue from Surah " : "أكمل القراءة من سورة ") + "<b>" + y + "</b>", t.onclick = function () {
          try {
            openS(d).then(function () {
              var r = document.getElementById("reader");
              r && r.scrollIntoView({
                block: "start"
              });
            });
          } catch (_unused196) {}
        };
        var i = document.getElementById("q");
        i && i.parentNode ? i.parentNode.insertBefore(t, i) : n.insertBefore(t, n.firstChild.nextSibling);
      }
      window.openQuran = function () {
        try {
          hideSplash();
        } catch (_unused197) {}
        try {
          show("quran");
        } catch (_unused198) {}
        var r = document.getElementById("mxchips");
        r && [].forEach.call(r.querySelectorAll("button"), function (c) {
          c.classList.toggle("on", c.getAttribute("data-sec") === "quran");
        });
        var l = document.getElementById("idxcard");
        if (l) try {
          l.scrollIntoView({
            block: "start"
          });
        } catch (_unused199) {
          window.scrollTo(0, 0);
        } else window.scrollTo(0, 0);
      };
    }
  });
})();
;
(function () {
  if (window.__v238) return;
  window.__v238 = 1;
  function c(t) {
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t) : t();
  }
  function u() {
    return (document.documentElement.lang || "").indexOf("en") === 0;
  }
  function d() {
    try {
      return JSON.parse(localStorage.getItem("jq_last") || "{}") || {};
    } catch (_unused200) {
      return {};
    }
  }
  function l(t) {
    try {
      var e = document.getElementById("surahs");
      if (e && e.children[t - 1]) {
        var n = (e.children[t - 1].textContent || "").replace(/^[\s\d\u0660-\u0669.]+/, "").split(/صفحة|Page/)[0].trim();
        if (n) return n;
      }
    } catch (_unused201) {}
    return "";
  }
  function r() {
    var t = document.getElementById("jqres");
    if (t) {
      var e = d(),
        n = e.s || 1,
        o = l(n) || e.n || "";
      if (o) {
        var a = (u() ? "Continue from Surah " : "أكمل القراءة من سورة ") + "<b>" + o + "</b>";
        t.innerHTML !== a && (t.innerHTML = a);
      }
    }
  }
  function i() {
    !u() || window.innerWidth > 480 || [].forEach.call(document.querySelectorAll(".bk button"), function (t) {
      var e = (t.textContent || "").trim();
      /^Listen to the page/.test(e) ? (t.setAttribute("aria-label", e), t.textContent = "Listen") : /^Download the page/.test(e) && (t.setAttribute("aria-label", e), t.textContent = "Download");
    });
  }
  c(function () {
    r(), i();
    var t = document.getElementById("surahs");
    t && window.MutationObserver && new MutationObserver(function () {
      r(), i();
    }).observe(t, {
      childList: !0
    }), [600, 1500, 3e3].forEach(function (e) {
      setTimeout(function () {
        r(), i();
      }, e);
    });
  });
})();
;
(function () {
  if (window.__v240) return;
  window.__v240 = 1;
  function o(n) {
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", n) : n();
  }
  function i() {
    if (!(window.innerWidth > 480)) {
      var n = (document.documentElement.lang || "").indexOf("en") === 0;
      [].forEach.call(document.querySelectorAll(".bk button"), function (e) {
        var t = (e.textContent || "").trim();
        n ? /^Listen to the page/.test(t) || t === "استمع للصفحة" || t === "استمع" ? (e.setAttribute("aria-label", "Listen to the page"), e.textContent = "Listen") : (/^Download the page/.test(t) || t === "تنزيل الصفحة" || t === "تنزيل") && (e.setAttribute("aria-label", "Download the page"), e.textContent = "Download") : t === "استمع للصفحة" ? (e.setAttribute("aria-label", t), e.textContent = "استمع") : t === "تنزيل الصفحة" && (e.setAttribute("aria-label", t), e.textContent = "تنزيل");
      });
    }
  }
  o(function () {
    i(), [400, 900, 1600, 2600, 4e3].forEach(function (n) {
      setTimeout(i, n);
    }), window.addEventListener("resize", i);
  });
})();
;
(function () {
  window.qfsSet = function (t) {
    t = Math.max(22, Math.min(56, t | 0)), document.documentElement.style.setProperty("--qfs", t + "px");
    try {
      localStorage.setItem("qfs", t);
    } catch (_unused202) {}
  };
  try {
    var e = +localStorage.getItem("qfs");
    e && window.qfsSet(e);
  } catch (_unused203) {}
})();
;
(function () {
  if (window.__v243) return;
  window.__v243 = 1;
  function c(t) {
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t) : t();
  }
  function r() {
    if (!(window.innerWidth > 480)) {
      var t = (document.documentElement.lang || "").indexOf("en") === 0,
        a = document.getElementById("reader");
      if (a) {
        var l = [].slice.call(a.querySelectorAll("button")),
          i = l.filter(function (e) {
            return /فهرس السور|^Index$/.test((e.textContent || "").trim());
          })[0];
        if (!(!i || !i.parentElement)) {
          var n = i.parentElement;
          n.classList.add("jqdnav");
          var d = l.filter(function (e) {
            return /أتممت|finish|Finished reading/i.test((e.textContent || "").trim());
          })[0];
          d && d.parentElement !== n && n.appendChild(d);
          var u = t ? {
            "فهرس السور": "Index",
            "رقم الصفحة": "Page",
            "آية بآية": "Verse by verse",
            "أتممت قراءة هذه السورة": "Done"
          } : {
            "فهرس السور": "الفهرس",
            "رقم الصفحة": "صفحة",
            "آية بآية": "آية بآية",
            "أتممت قراءة هذه السورة": "أتممت"
          };
          [].forEach.call(n.querySelectorAll("button"), function (e) {
            var o = (e.textContent || "").trim();
            u[o] && (e.setAttribute("title", o), e.textContent = u[o]);
          });
        }
      }
    }
  }
  c(function () {
    r(), [500, 1500, 3e3].forEach(function (t) {
      setTimeout(r, t);
    }), window.addEventListener("resize", r);
  });
})();
;
(function () {
  if (window.__v250) return;
  window.__v250 = 1;
  var v = [],
    R = null,
    c = [],
    l = [],
    m = [],
    O = [],
    h = null,
    g = null,
    P = 0;
  window.__acCalls = 0;
  function K(t) {
    for (var n = t.split(/\r?\n/), e = [], r = 0; r < n.length; r++) {
      var a = n[r];
      if (!(!a || a.charAt(0) === "#")) {
        var s = a.indexOf("|");
        if (!(s < 0)) {
          var u = a.indexOf("|", s + 1);
          if (!(u < 0)) {
            var f = +a.slice(0, s),
              i = +a.slice(s + 1, u),
              w = a.slice(u + 1);
            !f || !i || ((e[f] = e[f] || [])[i] = w);
          }
        }
      }
    }
    return e;
  }
  function z(t) {
    var n = new DOMParser().parseFromString(t, "text/xml"),
      e = [].slice.call(n.getElementsByTagName("sura")).map(function (i) {
        return {
          index: +i.getAttribute("index"),
          ayas: +i.getAttribute("ayas"),
          start: +i.getAttribute("start"),
          name: i.getAttribute("name"),
          ename: i.getAttribute("ename"),
          type: i.getAttribute("type")
        };
      }),
      r = {};
    e.forEach(function (i) {
      r[i.index] = i.start;
    });
    function a(i) {
      return {
        index: +i.getAttribute("index"),
        start: (r[+i.getAttribute("sura")] || 0) + (+i.getAttribute("aya") || 1) - 1
      };
    }
    var s = [].slice.call(n.getElementsByTagName("page")).map(a),
      u = [].slice.call(n.getElementsByTagName("juz")).map(a),
      f = [].slice.call(n.getElementsByTagName("quarter")).map(a);
    return {
      su: e,
      pg: s,
      jz: u,
      qt: f
    };
  }
  function N(t, n) {
    for (var e = 0, r = t.length - 1, a = t[0] ? t[0].index : 1; e <= r;) {
      var s = e + r >> 1;
      t[s].start <= n ? (a = t[s].index, e = s + 1) : r = s - 1;
    }
    return a;
  }
  function q(t, n) {
    return c[t - 1].start + n - 1;
  }
  function d(t) {
    for (var n = 1, e = c.length - 1; e >= 0; e--) if (c[e].start <= t) {
      n = c[e].index;
      break;
    }
    return {
      sn: n,
      an: t - c[n - 1].start + 1
    };
  }
  function y(t) {
    return "سُورَةُ " + c[t - 1].name;
  }
  function p(t, n) {
    var e = q(t, n);
    return {
      number: e + 1,
      text: v[t] ? v[t][n] : "",
      numberInSurah: n,
      juz: N(m, e),
      page: N(l, e),
      surah: {
        number: t,
        name: y(t),
        englishName: c[t - 1].ename
      }
    };
  }
  function o(t) {
    return new Response(JSON.stringify(t), {
      status: 200,
      headers: {
        "Content-Type": "application/json"
      }
    });
  }
  function A() {
    return g || (g = fetch("quran-data.xml").then(function (t) {
      return t.text();
    }).then(function (t) {
      var n = z(t);
      return c = n.su, l = n.pg, m = n.jz, O = n.qt || [], 1;
    }), g);
  }
  var SV = {},
    GF = null;
  function AF() {
    return GF || (GF = fetch("quran-uthmani.txt").then(function (t) {
      return t.text();
    }).then(function (t) {
      var n = K(t);
      for (var k in n) v[k] = n[k];
      return 1;
    }), GF);
  }
  function AS(t) {
    if (SV[t]) return SV[t];
    SV[t] = fetch("qtext/s" + t + ".txt").then(function (r) {
      if (!r || !r.ok) throw 0;
      return r.text();
    }).then(function (n) {
      var x = K(n);
      for (var k in x) v[k] = x[k];
      return 1;
    });
    SV[t].catch(function () {
      delete SV[t];
      return AF();
    });
    return SV[t];
  }
  function SURS(s, e) {
    var r = [],
      i,
      j = d(s).sn,
      k = d(e - 1).sn;
    for (i = j; i <= k; i++) r.push(i);
    return r;
  }
  function DEP(r, a) {
    try {
      if (r === "surah") return [a];
      if (r === "page") return SURS(l[a - 1].start, a < l.length ? l[a].start : 6236);
      if (r === "juz") return SURS(m[a - 1].start, a < m.length ? m[a].start : 6236);
      if (r === "quarter") return SURS(O[a - 1].start, a < O.length ? O[a].start : 6236);
      if (r === "tfe") return [a[0]];
      if (r === "search") {
        var y = [],
          i;
        for (i = 1; i <= 114; i++) y.push(i);
        return y;
      }
    } catch (e) {}
    return [];
  }
  function S(t) {
    for (var n = [], e = 1; e <= c[t - 1].ayas; e++) n.push(p(t, e));
    return {
      code: 200,
      status: "OK",
      data: {
        number: t,
        name: y(t),
        englishName: c[t - 1].ename,
        englishNameTranslation: c[t - 1].ename,
        revelationType: c[t - 1].type === "Meccan" ? "Meccan" : "Medinan",
        numberOfAyahs: c[t - 1].ayas,
        ayahs: n
      }
    };
  }
  function F() {
    return {
      code: 200,
      status: "OK",
      data: c.map(function (t) {
        return {
          number: t.index,
          name: y(t.index),
          englishName: t.ename,
          englishNameTranslation: t.ename,
          revelationType: t.type === "Meccan" ? "Meccan" : "Medinan",
          numberOfAyahs: t.ayas
        };
      })
    };
  }
  function J(t) {
    for (var n = l[t - 1].start, e = t < l.length ? l[t].start : 6236, r = [], a = n; a < e; a++) {
      var s = d(a);
      r.push(p(s.sn, s.an));
    }
    return {
      code: 200,
      status: "OK",
      data: {
        number: t,
        ayahs: r,
        surahs: [],
        edition: {
          identifier: "quran-uthmani"
        }
      }
    };
  }
  function E(t) {
    for (var n = m[t - 1].start, e = t < m.length ? m[t].start : 6236, r = [], a = n; a < e; a++) {
      var s = d(a);
      r.push(p(s.sn, s.an));
    }
    return {
      code: 200,
      status: "OK",
      data: {
        number: t,
        ayahs: r
      }
    };
  }
  function M(t) {
    for (var n = O[t - 1].start, e = t < O.length ? O[t].start : 6236, r = [], a = n; a < e; a++) {
      var s = d(a);
      r.push(p(s.sn, s.an));
    }
    return {
      code: 200,
      status: "OK",
      data: {
        number: t,
        ayahs: r
      }
    };
  }
  function T(t) {
    return String(t || "").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\uFEFF]/g, "").replace(/[\u0623\u0625\u0622\u0671]/g, "ا").replace(/\u0649/g, "ي").replace(/\u0629/g, "ه").replace(/\u0624/g, "و").replace(/\u0626/g, "ي").replace(/\s+/g, " ").trim();
  }
  function I() {
    if (h) return h;
    h = [];
    for (var t = 1; t <= 114; t++) {
      var n = v[t] || [];
      h[t] = [];
      for (var e = 1; e < n.length; e++) h[t][e] = T(n[e]);
    }
    return h;
  }
  function B(t) {
    var n = T(t),
      e = [],
      r = 0;
    if (n.length >= 2) {
      I();
      for (var a = 1; a <= 114; a++) for (var s = h[a] || [], u = 1; u < s.length; u++) s[u] && s[u].indexOf(n) > -1 && (r++, e.length < 200 && e.push({
        number: q(a, u) + 1,
        text: v[a][u],
        numberInSurah: u,
        surah: {
          number: a,
          name: y(a),
          englishName: c[a - 1].ename
        }
      }));
    }
    return {
      code: 200,
      status: "OK",
      data: {
        count: r,
        matches: e
      }
    };
  }
  function C() {
    function t(n) {
      var e = d(n);
      return {
        surah: e.sn,
        ayah: e.an
      };
    }
    return {
      code: 200,
      status: "OK",
      data: {
        surahs: {
          count: 114,
          references: c.map(function (n) {
            return {
              number: n.index,
              surah: n.index,
              ayah: 1,
              name: y(n.index),
              englishName: n.ename,
              numberOfAyahs: n.ayas,
              revelationType: n.type
            };
          })
        },
        pages: {
          count: 604,
          references: l.map(function (n) {
            return t(n.start);
          })
        },
        juzs: {
          count: 30,
          references: m.map(function (n) {
            return t(n.start);
          })
        },
        hizbQuarters: {
          count: 240,
          references: []
        },
        sajdas: {
          count: 15,
          references: []
        }
      }
    };
  }
  function D(t) {
    var n = t.match(/\/v1\/ayah\/(\d+)(?::(\d+))?\/quran-uthmani/);
    if (!n) return null;
    var e, r;
    if (n[2]) e = +n[1], r = +n[2];else {
      var a = d(+n[1] - 1);
      e = a.sn, r = a.an;
    }
    var s = p(e, r);
    return {
      code: 200,
      status: "OK",
      data: s
    };
  }
  var b = {};
  function _(t) {
    return b[t] || (b[t] = fetch("trans/en/s" + ("00" + t).slice(-3) + ".json").then(function (n) {
      if (!n.ok) throw 0;
      return n.json();
    }), b[t].catch(function () {
      delete b[t];
    })), b[t];
  }
  var x = {};
  function j(t, n) {
    var e = t + n;
    return x[e] || (x[e] = fetch("tafsir/" + t + "/" + ("00" + n).slice(-3) + ".json").then(function (r) {
      if (!r.ok) throw 0;
      return r.json();
    }), x[e].catch(function () {
      delete x[e];
    })), x[e];
  }
  window.__jqLocalServe = function (t) {
    try {
      var n = /quranenc\.com\/api\/v1\/translation\/sura\/arabic_moyassar\/(\d+)/.exec(t);
      if (n) return j("m", +n[1]).then(function (u) {
        var f = Object.keys(u).map(function (i) {
          return {
            aya: +i,
            translation: u[i]
          };
        });
        return f.sort(function (i, w) {
          return i.aya - w.aya;
        }), o({
          result: f
        });
      }).catch(function () {
        return window.__jqNativeFetch(t);
      });
      if (t.indexOf("api.alquran.cloud/v1/") < 0) return null;
      var e,
        r = null,
        a = 0;
      if (e = t.match(/\/v1\/surah\/(\d+)\/quran-uthmani/)) r = "surah", a = +e[1];else if (/\/v1\/surah(\?|$)/.test(t)) r = "list";else if (e = t.match(/\/v1\/page\/(\d+)\/quran-uthmani/)) r = "page", a = +e[1];else if (e = t.match(/\/v1\/juz\/(\d+)\/quran-uthmani/)) r = "juz", a = +e[1];else if (e = t.match(/\/v1\/hizbQuarter\/(\d+)\/quran-uthmani/)) r = "quarter", a = +e[1];else if (e = t.match(/\/v1\/ayah\/(\d+):(\d+)\/editions\/quran-uthmani,ar\.(muyassar|saadi)/)) r = "tfe", a = [+e[1], +e[2], e[3] === "saadi" ? "s" : "m"];else if (e = t.match(/\/v1\/ayah\/(\d+):(\d+)\/ar\.(muyassar|saadi)/)) r = "tf1", a = [+e[1], +e[2], e[3] === "saadi" ? "s" : "m"];else if (e = t.match(/\/v1\/surah\/(\d+)\/ar\.(muyassar|saadi)/)) r = "tfs", a = [+e[1], e[2] === "saadi" ? "s" : "m"];else if (e = t.match(/\/v1\/surah\/(\d+)\/en\.sahih/)) r = "trs", a = +e[1];else if (e = t.match(/\/v1\/ayah\/(\d+):(\d+)\/en\.sahih/)) r = "tr1", a = [+e[1], +e[2]];else if (e = t.match(/\/v1\/search\/([^\/]+)\/all\//)) r = "search", a = decodeURIComponent(e[1]);else if (/\/v1\/meta/.test(t)) r = "meta";else {
        var m2 = /\/v1\/ayah\/(\d+)(?::(\d+))?\/quran-uthmani/.exec(t);
        if (m2) return A().then(function () {
          var sn = m2[2] ? +m2[1] : d(+m2[1] - 1).sn;
          return AS(sn);
        }).then(function () {
          return o(D(t));
        });
        var s = D(t);
        return s ? Promise.resolve(o(s)) : null;
      }
      return A().then(function () {
        var dp = DEP(r, a);
        return dp.length ? Promise.all(dp.map(function (x) {
          return AS(x);
        })) : 1;
      }).then(function () {
        return r === "surah" ? o(S(a)) : r === "list" ? o(F()) : r === "page" ? o(J(a)) : r === "juz" ? o(E(a)) : r === "quarter" ? o(M(a)) : r === "search" ? o(B(a)) : r === "tfe" ? A().then(function () {
          return j(a[2], a[0]);
        }).then(function (u) {
          return o({
            code: 200,
            status: "OK",
            data: [{
              text: v[a[0]][a[1]] || ""
            }, {
              text: u[String(a[1])] || ""
            }]
          });
        }) : r === "tf1" ? j(a[2], a[0]).then(function (u) {
          return o({
            code: 200,
            status: "OK",
            data: {
              text: u[String(a[1])] || ""
            }
          });
        }) : r === "trs" ? _(a).then(function (u) {
          return o({
            code: 200,
            status: "OK",
            data: {
              number: a,
              ayahs: u.ayahs
            }
          });
        }) : r === "tr1" ? _(a[0]).then(function (u) {
          for (var f = "", i = 0; i < u.ayahs.length; i++) if (+u.ayahs[i].numberInSurah === a[1]) {
            f = u.ayahs[i].text;
            break;
          }
          return o({
            code: 200,
            status: "OK",
            data: {
              text: f
            }
          });
        }) : r === "tfs" ? j(a[1], a[0]).then(function (u) {
          return o({
            code: 200,
            status: "OK",
            data: {
              number: a[0],
              ayahs: Object.keys(u).map(function (f) {
                return {
                  numberInSurah: +f,
                  text: u[f]
                };
              })
            }
          });
        }) : o(C());
      }).catch(function () {
        return window.__acCalls++, window.__jqNativeFetch(t);
      });
    } catch (_unused204) {
      return null;
    }
  };
  try {
    A();
  } catch (_unused205) {}
})();
;
/* عدّاد التحميلات: بيقرا dl من sami-stats/n ويصلّح الرقم المعروض */
/* عدّاد التحميلات: بيقرا dl من sami-stats/n ويصلّح الرقم المعروض */
(function () {
  var U = 'https://sami-stats.samisaleh875.workers.dev/n?site=jannat';
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) {
      return "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".charAt(+d);
    });
  }
  function fallback(v, t, dl) {
    try {
      var f = document.querySelector('footer');
      if (!f || document.querySelector('.sami-counts')) return;
      var box = document.createElement('div');
      box.className = 'sami-counts';
      box.setAttribute('dir', 'rtl');
      box.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;margin:10px auto 4px;font-size:14px;color:#4d6a76';
      function cell(lab, val) {
        return '<span class="lab">' + lab + '</span><b style="color:#0a5b64;font-size:15px">' + val + '</b>';
      }
      box.innerHTML = cell('زوار الموقع', ar(v)) + '<span class="sep">·</span>' + cell('اليوم', ar(t)) + '<span class="sep">·</span>' + cell('تحميلات التطبيق', ar(dl));
      f.insertBefore(box, f.firstChild);
    } catch (e) {}
  }
  function apply(n) {
    var ls = document.querySelectorAll('.sami-counts .lab');
    for (var i = 0; i < ls.length; i++) {
      var l = ls[i];
      if (!/\u062a\u062d\u0645\u064a\u0644\u0627\u062a/.test(l.textContent)) continue;
      var b = l.nextElementSibling;
      if (!b || b.tagName !== 'B') continue;
      var cur = b.textContent || '';
      var want = /[0-9]/.test(cur) ? String(n) : ar(n);
      if (cur !== want) b.textContent = want;
    }
  }
  function run() {
    fetch(U, {
      cache: 'no-store'
    }).then(function (r) {
      return r.json();
    }).then(function (d) {
      var n = typeof d.dl === 'number' ? d.dl : null;
      var v = typeof d.total === 'number' ? d.total : null,
        t = typeof d.today === 'number' ? d.today : null;
      if (n !== null) {
        apply(n);
        setInterval(function () {
          apply(n);
        }, 2000);
      }
      if (v !== null && t !== null) fallback(v, t, n === null ? 0 : n);
    }).catch(function () {});
  }
  function _later() {
    try {
      if (window.requestIdleCallback) requestIdleCallback(run, {
        timeout: 2500
      });else setTimeout(run, 1200);
    } catch (e) {
      setTimeout(run, 1200);
    }
  }
  if (document.readyState === 'complete') _later();else window.addEventListener('load', _later);
})();
;
(function () {
  function o(n, t) {
    if (n) {
      if (!("IntersectionObserver" in window)) {
        try {
          t();
        } catch (_unused206) {}
        return;
      }
      var e = new IntersectionObserver(function (i) {
        i.forEach(function (a) {
          if (a.isIntersecting) {
            e.disconnect();
            try {
              t();
            } catch (_unused207) {}
          }
        });
      }, {
        rootMargin: "700px 0px"
      });
      e.observe(n);
    }
  }
  function c() {
    try {
      window._akL = 0, window.__jqAdkInj = 0;
    } catch (_unused208) {}
    if (typeof window.renderAK == "function") try {
      window.renderAK();
    } catch (_unused209) {}
    setTimeout(function () {
      var n = document.getElementById("ak");
      if (n && /جارٍ التحميل/.test(n.textContent)) {
        if (window.__akScript) {
          return;
        }
        window.__akScript = 1;
        var t = document.createElement("script");
        t.src = "/adhkar.js?v=ak1", t.onload = function () {
          try {
            window._akL = 0, window.renderAK();
          } catch (_unused210) {}
        }, t.onerror = function () {
          n.innerHTML = '<a href="/adhkar.html" style="font-weight:800">افتح الأذكار كاملة ←</a>';
        }, document.head.appendChild(t);
      }
    }, 2200);
  }
  function d() {
    if (typeof window.loadRuqya == "function") try {
      window.loadRuqya();
    } catch (_unused211) {}
  }
  function r() {
    o(document.getElementById("ak"), c), o(document.getElementById("rq"), d);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", r) : r();
})();
;
window.addEventListener("load", function () {
  try {
    var t = localStorage.getItem("lg");
    t && t !== "ar" && typeof setLang == "function" && setLang(t);
  } catch (_unused212) {}
});
;
(function () {
  window.JQFAIL = function (n, o) {
    if (n) {
      var e = document.createElement("div");
      e.className = "jqerr", e.style.cssText = "text-align:center;padding:14px;border:2px solid #d97706;border-radius:14px;background:#fff8e6;color:#7a5a00;font-weight:700;line-height:1.9", e.appendChild(document.createTextNode(navigator.onLine ? "تعذر التحميل، حاول تاني " : "محتاج نت للجزء ده — الصوت مش متخزن على جهازك "));
      var t = document.createElement("button");
      t.type = "button", t.textContent = "إعادة المحاولة", t.style.cssText = "font:inherit;font-weight:800;padding:8px 14px;border-radius:12px;border:2px solid #d97706;background:#fff;color:#7a5a00;cursor:pointer", t.onclick = function () {
        try {
          o && o();
        } catch (_unused213) {
          location.reload();
        }
      }, e.appendChild(t), n.textContent = "", n.appendChild(e);
    }
  };
})();
;
(function () {
  var o = ["ak", "rq", "t3v"],
    d = 12e3;
  function a(t) {
    return (t && t.textContent || "").replace(/\s+/g, " ").trim();
  }
  function i(t) {
    var n = a(t);
    return n ? /جارٍ التحميل|جارٍ تحميل|جاري التحميل|جاري تحميل|loading/i.test(n) && n.length < 90 : !0;
  }
  function l(t) {
    if (!t || t.querySelector(".jqerr")) return !1;
    var n = a(t);
    return n.length >= 20 && !i(t);
  }
  function u(t, n) {
    var e = document.createElement("div");
    e.className = "jqerr", e.style.cssText = "text-align:center;padding:14px;border:2px solid #d97706;border-radius:14px;background:#fff8e6;color:#7a5a00;font-weight:700;line-height:1.9", e.appendChild(document.createTextNode(navigator.onLine ? "تعذر التحميل، حاول تاني " : "محتاج نت للجزء ده — الصوت مش متخزن على جهازك "));
    var r = document.createElement("button");
    r.type = "button", r.textContent = "إعادة المحاولة", r.style.cssText = "font:inherit;font-weight:800;padding:8px 14px;border-radius:12px;border:2px solid #d97706;background:#fff;color:#7a5a00;cursor:pointer", r.onclick = function () {
      if (e.remove(), n.dataset.t0 = String(Date.now()), n.textContent = "جارٍ التحميل...", t === "ak") {
        window._akL = 0;
        try {
          window.renderAK();
        } catch (_unused214) {}
      } else if (t === "rq") try {
        window.loadRuqya();
      } catch (_unused215) {} else try {
        location.reload();
      } catch (_unused216) {}
    }, e.appendChild(r), n.textContent = "", n.appendChild(e);
  }
  function f() {
    for (var t = 0; t < o.length; t++) {
      var n = o[t],
        e = document.getElementById(n);
      if (e) {
        if (e.offsetParent === null && getComputedStyle(e).position !== "fixed") continue;
        if (l(e)) {
          e.dataset.t0 && delete e.dataset.t0;
          continue;
        }
        i(e) && (e.dataset.t0 || (e.dataset.t0 = String(Date.now())), !e.querySelector(".jqerr") && (Date.now() - Number(e.dataset.t0) < d || u(n, e)));
      }
    }
  }
  try {
    console.log("[jqwatch] armed v3"), setInterval(function () {
      f();
    }, 2e3);
  } catch (t) {
    console.log("[jqwatch] fail", t);
  }
})();
;
(function () {
  var n = [112, 113, 114, 108, 103, 110, 111, 106, 107, 105, 95, 97, 99, 101],
    s = "sami.kids.wird.v1",
    h = document.getElementById("wirdbox"),
    c = document.getElementById("wirdmsg"),
    y = document.getElementById("wirdstars"),
    l = document.getElementById("wirdread"),
    x = document.getElementById("wirdnext");
  if (!h) return;
  var e = {};
  try {
    e = JSON.parse(localStorage.getItem(s) || "{}") || {};
  } catch (_unused217) {
    e = {};
  }
  function w() {
    try {
      localStorage.setItem(s, JSON.stringify(e));
    } catch (_unused218) {}
  }
  function u(t) {
    return String(t).replace(/\d/g, function (d) {
      return "٠١٢٣٤٥٦٧٨٩"[+d];
    });
  }
  function g() {
    var t = new Date();
    return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2);
  }
  var r = null,
    a = null,
    f = 0,
    i = Math.floor(Date.now() / 864e5) % n.length;
  fetch("/kids.json").then(function (t) {
    return t.json();
  }).then(function (t) {
    r = t, a = n[i], o();
  }).catch(function () {
    c.textContent = "مش قادر أحمّل السور. جرّب تحدّث الصفحة.";
  });
  function o() {
    if (!(!r || !r[a])) {
      var t = r[a];
      c.innerHTML = '<div style="font-weight:800;color:#0a5b73;font-size:20px;text-align:right">' + t.name + "</div>" + t.ayahs.map(function (E) {
        return '<div style="font-size:24px;line-height:2.1;text-align:right;margin-top:6px">' + E.t + "</div>";
      }).join("");
      var d = g(),
        v = e[d] || {};
      f = v.reads || 0, l.textContent = "قرأتها مرة (" + u(f) + " من ٣)";
      var m = e.total || 0;
      y.textContent = "نجومك: " + (m ? u(m) + " نجمة" : "لا نجوم بعد") + (v.star ? " · حصلت على نجمة اليوم" : "");
    }
  }
  l.addEventListener("click", function () {
    var t = g();
    e[t] = e[t] || {
      reads: 0,
      star: !1
    }, e[t].reads < 3 && e[t].reads++, e[t].reads >= 3 && !e[t].star && (e[t].star = !0, e.total = (e.total || 0) + 1), w(), o();
  }), x.addEventListener("click", function () {
    i = (i + 1) % n.length, a = n[i], o();
  });
})();
;
(function () {
  var K = "jq_mic_ok",
    box = null,
    pending = null,
    pass = false;
  function ok() {
    try {
      return localStorage.getItem(K) === "1";
    } catch (e) {
      return false;
    }
  }
  function setOk() {
    try {
      localStorage.setItem(K, "1");
    } catch (e) {}
  }
  function clear() {
    try {
      localStorage.removeItem(K);
    } catch (e) {}
  }
  function close() {
    box && box.parentNode && box.parentNode.removeChild(box);
    box = null;
  }
  function state() {
    var el = document.getElementById("micState");
    if (!el) return;
    el.innerHTML = ok() ? "المايك مفتوح بموافقتك على الجهاز ده. <a href='#' id='micRevoke' style='color:#0e7490;font-weight:700'>اسحب الموافقة</a>" : "المايك مش هيفتح غير بعد موافقتك، وهنسألك أول مرة تدوس «ابدأ التسميع».";
    var rv = document.getElementById("micRevoke");
    rv && rv.addEventListener("click", function (e) {
      e.preventDefault();
      clear();
      state();
    });
  }
  function build() {
    if (box) return;
    box = document.createElement("div");
    box.id = "micGate";
    box.style.cssText = "position:fixed;inset:0;background:rgba(10,30,40,.62);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px";
    box.innerHTML = '<div style="background:#fffdf8;color:#17303a;border-radius:18px;max-width:430px;width:100%;padding:18px;text-align:right;box-shadow:0 10px 40px rgba(0,0,0,.35);max-height:90vh;overflow:auto">' + '<div style="font-size:21px;font-weight:800;color:#0a5b73;margin-bottom:8px">قبل ما المايك يشتغل</div>' + '<div style="font-size:17px;line-height:1.9">لكي يعمل التسميع، نحتاج موافقتك على فتح الميكروفون. وهذا ما يحدث في كل وضع:</div>' + '<div style="font-size:16px;line-height:1.9;margin-top:8px"><b>التسميع على الجهاز:</b> يُحلَّل الصوت داخل متصفحك بنموذج يُنزَّل على جهازك مرة واحدة، ولا يُرسَل الصوت إلى أي جهة.</div>' + '<div style="font-size:16px;line-height:1.9;margin-top:6px"><b>التسميع السريع:</b> بيستخدم خدمة التعرّف على الكلام اللي في متصفحك، والمتصفح بيبعت الصوت لخدمة التعرّف عشان يحوّله نص (في كروم دي خدمة جوجل، وإحنا ما بنتحكمش فيها).</div>' + '<div style="font-size:16px;line-height:1.9;margin-top:6px">نحن لا نسجّل صوتك عندنا ولا نحفظه على الموقع.</div>' + '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px">' + '<button type="button" id="micYes" style="font-size:17px;font-weight:800;padding:12px 18px;border-radius:12px;border:2px solid #0e7490;background:#0e7490;color:#fff;cursor:pointer">أوافق، شغّل المايك</button>' + '<button type="button" id="micNo" style="font-size:17px;font-weight:700;padding:12px 18px;border-radius:12px;border:2px solid #9bb;background:transparent;color:#17303a;cursor:pointer">لا، بدون ميكروفون</button>' + '</div></div>';
    document.body.appendChild(box);
    box.querySelector("#micYes").addEventListener("click", function () {
      setOk();
      close();
      state();
      var b = pending;
      pending = null;
      if (b) {
        pass = true;
        try {
          b.click();
        } catch (e) {}
        setTimeout(function () {
          pass = false;
        }, 800);
      }
    });
    box.querySelector("#micNo").addEventListener("click", function () {
      close();
      pending = null;
      var m = document.getElementById("t3msg");
      if (m) m.textContent = "من غير ميكروفون: استخدم وضع «اختبرني» أو التسميع السريع بعد ما توافق على المايك.";
    });
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.id === "t3btn" || t.id === "t3fast2" || t.id === "t3fast") break;
      t = t.parentNode;
    }
    if (!t || t === document || pass || ok()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    pending = t;
    build();
  }, true);
  window.__micState = state;
  if (document.readyState !== "loading") state();else document.addEventListener("DOMContentLoaded", state);
  setTimeout(state, 1500);
})();
;
/* عداد الزوار: الأرقام الحقيقية من sami-stats مباشرة (no-store) + وقت آخر تحديث */
(function () {
  var V = null,
    T = null,
    UPD = null,
    EL = null;
  function stamp() {
    var d = new Date();
    return (('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2)).replace(/[0-9]/g, function (x) {
      return '٠١٢٣٤٥٦٧٨٩'[+x];
    });
  }
  function find() {
    return document.getElementById('sami-counter') || document.querySelector('.sami-counts');
  }
  function A(n) {
    return String(n).replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    });
  }
  function apply() {
    var el = find();
    if (!el) return;
    if (el !== EL) {
      EL = el;
      try {
        new MutationObserver(apply).observe(el, {
          childList: true,
          subtree: true,
          characterData: true
        });
      } catch (e) {}
    }
    if (V === null) return;
    var bs = el.querySelectorAll('b');
    try {
      localStorage.setItem('jq_counts', JSON.stringify({
        v: V,
        t: T,
        u: UPD
      }));
    } catch (e) {}
    if (bs[0] && bs[0].textContent !== A(V)) bs[0].textContent = A(V);
    if (bs[1] && T !== null && bs[1].textContent !== A(T)) bs[1].textContent = A(T);
    var tx = '· آخر تحديث ' + UPD,
      s = el.querySelector('.sami-upd');
    if (!s) {
      s = document.createElement('span');
      s.className = 'sep sami-upd';
      s.setAttribute('dir', 'rtl');
      s.textContent = tx;
      el.appendChild(s);
    } else if (s.textContent !== tx) s.textContent = tx;
  }
  function wait(n) {
    if (find()) {
      apply();
      return;
    }
    if (n > 0) setTimeout(function () {
      wait(n - 1);
    }, 300);
  }
  function lastGood() {
    try {
      var j = JSON.parse(localStorage.getItem('jq_counts') || 'null');
      if (j && typeof j.v === 'number') {
        V = j.v;
        if (typeof j.t === 'number') T = j.t;
        if (j.u) UPD = j.u;
        apply();
      }
    } catch (e) {}
  }
  lastGood();
  try {
    fetch('https://sami-stats.samisaleh875.workers.dev/n?site=jannat', {
      cache: 'no-store',
      mode: 'cors'
    }).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (d) {
      if (!d || d.ok === false) {
        lastGood();
        return;
      }
      if (typeof d.total === 'number') V = d.total;
      if (typeof d.today === 'number') T = d.today;
      UPD = stamp();
      apply();
    }).catch(function () {});
  } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () {
    wait(120);
  });else wait(120);
  window.addEventListener('load', function () {
    setTimeout(apply, 1500);
    setTimeout(apply, 5000);
  });
})();
;
/* عدّاد حي لمواقيت الصلاة: باقي كام على الصلاة الجاية، بيتحدّث كل ثانية */
(function () {
  var tick = null;
  function ar() {
    try {
      return (document.documentElement.lang || 'ar').slice(0, 2) === 'ar';
    } catch (e) {
      return true;
    }
  }
  function dg(n) {
    var s = String(n);
    return ar() ? s.replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    }) : s;
  }
  function p2(n) {
    return ('0' + n).slice(-2);
  }
  function tz() {
    var e = document.getElementById('hj');
    if (!e) return null;
    var t = e.textContent || '';
    var k = t.indexOf('•');
    if (k < 0) return null;
    var z = t.slice(k + 1).trim();
    return /^[A-Za-z]+\/[A-Za-z_]+$/.test(z) ? z : null;
  }
  function nowSec(z) {
    try {
      var f = new Intl.DateTimeFormat('en-GB', {
        timeZone: z,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      var p = f.format(new Date()).split(':');
      return +p[0] * 3600 + +p[1] * 60 + +p[2];
    } catch (e) {
      var d = new Date();
      return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
    }
  }
  function rows() {
    var box = document.getElementById('ptimes');
    if (!box) return null;
    var out = [];
    var els = box.children;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var sp = el.querySelector('span');
      var nm = el.id ? el.id.replace('p_', '') : '';
      if (!sp || !nm) continue;
      var v = (sp.textContent || '').trim();
      if (!/^[0-9]{1,2}:[0-9]{2}$/.test(v)) continue;
      var q = v.split(':');
      out.push({
        id: el.id,
        name: nm,
        sec: +q[0] * 3600 + +q[1] * 60
      });
    }
    return out.length ? out : null;
  }
  function css() {
    if (document.getElementById('pcd-css')) return;
    var s = document.createElement('style');
    s.id = 'pcd-css';
    s.textContent = '#pnext{display:flex!important;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;background:linear-gradient(135deg,#0e7490,#0b5563);color:#fff!important;border-radius:16px;padding:10px 14px;margin:12px 0;font-size:17px!important;font-weight:800;line-height:1.6;box-shadow:0 4px 14px rgba(14,116,144,.25)}#pnext .pcd-lab{opacity:.95}#pnext .pcd-num{font-variant-numeric:tabular-nums;font-size:22px;letter-spacing:1px;background:rgba(255,255,255,.18);padding:2px 12px;border-radius:10px;direction:ltr}#pnext .pcd-sub{font-size:14px;opacity:.85;width:100%;text-align:center}';
    (document.head || document.documentElement).appendChild(s);
  }
  function tickNow() {
    var nx = document.getElementById('pnext');
    if (!nx) return;
    css();
    var R = rows();
    if (!R) return;
    var z = tz();
    var ns = nowSec(z);
    var pick = null;
    for (var i = 0; i < R.length; i++) {
      var r = R[i];
      if (r.name === 'Sunrise') continue;
      if (r.sec > ns) {
        pick = r;
        break;
      }
    }
    if (!pick) {
      for (var j = 0; j < R.length; j++) {
        if (R[j].name === 'Fajr') {
          pick = {
            id: R[j].id,
            name: R[j].name,
            sec: R[j].sec + 86400
          };
          break;
        }
      }
    }
    if (!pick) return;
    var left = pick.sec - ns;
    if (left < 0) left += 86400;
    var hh = Math.floor(left / 3600),
      mm = Math.floor(left % 3600 / 60),
      ss = left % 60;
    var nmEl = document.getElementById(pick.id);
    var label = nmEl ? (nmEl.querySelector('b') || {}).textContent || pick.name : pick.name;
    var clock = dg(p2(hh)) + ':' + dg(p2(mm)) + ':' + dg(p2(ss));
    var html = '<span class="pcd-lab">' + (ar() ? 'الصلاة القادمة: ' : 'Next: ') + label + '</span><span class="pcd-num">' + (ar() ? 'باقي ' : 'in ') + clock + '</span>';
    if (nx.getAttribute('data-pcd') !== clock) {
      nx.innerHTML = html;
      nx.setAttribute('data-pcd', clock);
    }
    var marked = document.querySelector('#ptimes .nx');
    if (marked && marked.id !== pick.id) marked.classList.remove('nx');
    if (nmEl && !nmEl.classList.contains('nx')) nmEl.classList.add('nx');
  }
  function start() {
    if (tick) return;
    tick = setInterval(function () {
      try {
        tickNow();
      } catch (e) {}
    }, 1000);
    try {
      tickNow();
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    try {
      if (!document.hidden) tickNow();
    } catch (e) {}
  });
  function boot() {
    setTimeout(function () {
      try {
        tickNow();
        start();
      } catch (e) {}
    }, 900);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);else boot();
  window.addEventListener('load', function () {
    setTimeout(function () {
      try {
        tickNow();
      } catch (e) {}
    }, 300);
  });
  function watch() {
    var nx = document.getElementById('pnext');
    if (!nx) {
      setTimeout(watch, 700);
      return;
    }
    try {
      new MutationObserver(function () {
        try {
          tickNow();
        } catch (e) {}
      }).observe(nx, _defineProperty(_defineProperty({
        childList: true
      }, "childList", true), "subtree", true));
    } catch (e) {}
  }
  watch();
})();
;
/* ورد باختيار + شيل التكرار + موضع القراءة */
(function () {
  function lget(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }
  function ar() {
    return (document.documentElement.lang || 'ar').indexOf('en') !== 0;
  }
  function T(el) {
    return el && el.textContent || '';
  }
  function goalFix() {
    if (lget('jq_goal') !== null) return;
    var w = document.getElementById('wird');
    if (!w) return;
    var sel = w.querySelector('select');
    var box = sel ? sel.parentNode : null;
    if (box) {
      var bs = box.querySelectorAll('b,bdi');
      for (var i = 0; i < bs.length; i++) bs[i].style.display = 'none';
      if (!document.getElementById('ngoalh')) {
        var head = document.createElement('div');
        head.id = 'ngoalh';
        head.style.cssText = 'font-size:18px;font-weight:800;margin-bottom:8px';
        head.textContent = ar() ? 'حدّد وردك اليومي' : 'Choose your daily portion';
        box.parentNode.insertBefore(head, box);
      }
      if (sel) {
        sel.style.fontSize = '17px';
        sel.style.padding = '8px 12px';
        sel.style.borderRadius = '10px';
      }
    }
    var srcs = w.querySelectorAll('.src');
    for (var s = 0; s < srcs.length; s++) {
      if (srcs[s].id === 'ngoalx') continue;
      if (/باقي|ما شاء الله|آية على وردك/.test(T(srcs[s]))) srcs[s].style.display = 'none';
    }
    var bars = w.querySelectorAll('.bar');
    for (var b = 0; b < bars.length; b++) bars[b].style.display = 'none';
    if (!document.getElementById('ngoalx')) {
      var hint = document.createElement('div');
      hint.id = 'ngoalx';
      hint.className = 'src';
      hint.style.cssText = 'font-size:15px;margin-top:6px';
      hint.textContent = ar() ? 'اختار عدد الآيات من القائمة، وهنحسب لك الباقي كل يوم.' : 'Pick a number of verses; we will track the rest each day.';
      w.appendChild(hint);
    }
  }
  function dedupe() {
    var c = document.getElementById('mydayc');
    if (!c) return;
    var ds = c.querySelectorAll('div');
    for (var i = 0; i < ds.length; i++) {
      var t = T(ds[i]);
      if (/آيات اليوم/.test(t) || /باقي/.test(t) && /وردك/.test(t)) ds[i].style.display = 'none';
    }
    var bs = c.querySelectorAll('button');
    for (var j = 0; j < bs.length; j++) {
      if (/وردك اليوم/.test(T(bs[j]))) bs[j].style.display = 'none';
    }
  }
  function pos() {
    function j(k) {
      try {
        return JSON.parse(localStorage.getItem(k) || 'null');
      } catch (e) {
        return null;
      }
    }
    var a = j('jq_read_pos'),
      b = j('jq_last'),
      p = null;
    if (a && a.s && b && b.s) p = Number(a.ts || 0) >= Number(b.ts || 0) ? a : b;else if (a && a.s) p = a;else if (b && b.s) p = b;
    if (!p) return;
    var el = document.getElementById('jqres');
    if (!el) return;
    var key = p.s + ':' + (p.a || 1);
    if (el.getAttribute('data-pos') === key) return;
    var lab = document.createTextNode(ar() ? 'أكمل القراءة من سورة ' : 'Continue from Surah ');
    var bb = document.createElement('b');
    bb.textContent = p.n || 'سورة ' + p.s;
    el.textContent = '';
    el.appendChild(lab);
    el.appendChild(bb);
    el.setAttribute('data-pos', key);
    el.onclick = function () {
      location.href = '/surah/' + p.s + '.html' + (p.a && p.a > 1 ? '#a' + p.a : '');
    };
    el.style.display = 'block';
  }
  var TM = null;
  function all() {
    try {
      goalFix();
    } catch (e) {}
    try {
      dedupe();
    } catch (e) {}
    try {
      pos();
    } catch (e) {}
  }
  function boot() {
    all();
    if (!TM) TM = setInterval(all, 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () {
    setTimeout(boot, 1500);
  });else setTimeout(boot, 1500);
  window.addEventListener('load', function () {
    setTimeout(all, 2200);
  });
})();
;
/* ترتيب آيات الصلاة: سنة النبي ﷺ أولًا، والاختيار الشخصي بعده ومكتوب إنه اختيار */
(function () {
  function T(e) {
    return e && e.textContent || '';
  }
  function fix() {
    var sec = document.getElementById('salahayat');
    if (!sec) return;
    var card = sec.querySelector('.card');
    if (!card) return;
    if (card.getAttribute('data-order') === '1') return;
    var divs = [].slice.call(card.children).filter(function (d) {
      return d.querySelector && d.querySelector('h3');
    });
    var personal = null,
      famous = null,
      sunnah = null;
    divs.forEach(function (d) {
      var t = T(d.querySelector('h3'));
      if (/مختارة/.test(t)) personal = d;else if (/مشهورة/.test(t)) famous = d;else if (/بالأحاديث/.test(t)) sunnah = d;
    });
    if (!sunnah || !personal) return;
    card.setAttribute('data-order', '1');
    sunnah.querySelector('h3').textContent = 'ما كان النبي ﷺ يقرأه في الصلاة';
    personal.querySelector('h3').textContent = 'آيات تختارها لنفسك';
    var p = personal.querySelector('p');
    if (p) p.textContent = 'اختيار شخصي من صاحب الموقع، ليس سنة ولا حديثًا.';
    card.insertBefore(sunnah, personal);
    card.insertBefore(personal, famous || null);
    var sa = document.getElementById('sa_list');
    if (sa && sa.previousSibling !== sunnah) {
      sunnah.parentNode.insertBefore(sa, sunnah.nextSibling);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () {
    setTimeout(fix, 1200);
  });else setTimeout(fix, 1200);
  window.addEventListener('load', function () {
    setTimeout(fix, 1800);
  });
  setInterval(fix, 3000);
})();
;
/* ورد باختيار: مفيش رقم قبل ما المستخدم يحدد */
(function () {
  function g() {
    try {
      return localStorage.getItem('jq_goal');
    } catch (e) {
      return null;
    }
  }
  function ar() {
    return (document.documentElement.lang || 'ar').indexOf('en') !== 0;
  }
  function build() {
    if (g() !== null) return;
    var w = document.getElementById('wird');
    if (!w) return;
    if (w.getAttribute('data-ngoal') === '1') return;
    w.setAttribute('data-ngoal', '1');
    w.innerHTML = '';
    var h = document.createElement('div');
    h.style.cssText = 'font-size:19px;font-weight:800;margin-bottom:10px';
    h.textContent = ar() ? 'حدّد وردك اليومي' : 'Choose your daily portion';
    var sel = document.createElement('select');
    sel.id = 'ngoalsel';
    sel.setAttribute('aria-label', ar() ? 'عدد الآيات في وردك اليومي' : 'Verses per day');
    sel.style.cssText = 'font-size:18px;padding:10px 14px;border-radius:12px;border:1px solid #cfe3ec;font-family:inherit';
    var opt0 = document.createElement('option');
    opt0.value = '';
    opt0.textContent = ar() ? 'اختار العدد…' : 'Choose…';
    sel.appendChild(opt0);
    [5, 10, 20, 50, 100, 200].forEach(function (n) {
      var o = document.createElement('option');
      o.value = String(n);
      o.textContent = String(n);
      sel.appendChild(o);
    });
    sel.onchange = function () {
      if (!sel.value) return;
      try {
        localStorage.setItem('jq_goal', sel.value);
      } catch (e) {}
      w.removeAttribute('data-ngoal');
      try {
        window.drawWird();
      } catch (e) {}
    };
    var hint = document.createElement('div');
    hint.className = 'src';
    hint.style.cssText = 'font-size:15px;margin-top:8px';
    hint.textContent = ar() ? 'اختار عدد الآيات، وهنحسب لك الباقي كل يوم.' : 'Pick a number of verses; we will track the rest each day.';
    w.appendChild(h);
    w.appendChild(sel);
    w.appendChild(hint);
  }
  function tick() {
    try {
      build();
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () {
    setTimeout(tick, 1400);
  });else setTimeout(tick, 1400);
  window.addEventListener('load', function () {
    setTimeout(tick, 2000);
  });
  setInterval(tick, 3000);
})();
;
/* خط النصوص: Noto Naskh 600 محلي + أسود + مقاسات واضحة (inline !important لضمان الأولوية) */
(function () {
  var F = "'JNaskh','Noto Naskh Arabic',Amiri,'Traditional Arabic',serif";
  function big() {
    return window.innerWidth >= 900;
  }
  function set(el, size) {
    if (!el || !el.style) return;
    var s = el.style;
    s.setProperty('font-family', F, 'important');
    s.setProperty('font-weight', '600', 'important');
    s.setProperty('color', '#1a1a1a', 'important');
    s.setProperty('line-height', '1.95', 'important');
    s.setProperty('letter-spacing', 'normal', 'important');
    s.setProperty('font-size', size, 'important');
  }
  function run() {
    var b = big();
    var had = document.querySelectorAll('.dhikr, #hb');
    for (var i = 0; i < had.length; i++) set(had[i], b ? '22px' : '21px');
    var taf = document.querySelectorAll('.tayt');
    for (var j = 0; j < taf.length; j++) set(taf[j], b ? '24px' : '22px');
    var ay = document.querySelectorAll('.v');
    for (var k = 0; k < ay.length; k++) set(ay[k], b ? '23px' : '21px');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () {
    setTimeout(run, 900);
  });else setTimeout(run, 900);
  window.addEventListener('load', function () {
    setTimeout(run, 1200);
  });
  window.addEventListener('resize', function () {
    setTimeout(run, 300);
  });
  setInterval(run, 2500);
})();
;
/* أرقام عربية-هندية في كل نص ظاهر (TreeWalker + محاولة دورية) */
(function () {
  var M = '٠١٢٣٤٥٦٧٨٩';
  function conv(s) {
    return s.replace(/[0-9]/g, function (d) {
      return M[+d];
    });
  }
  function run() {
    try {
      var w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT, null, false);
      var n,
        skip = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/;
      while (n = w.nextNode()) {
        try {
          var p = n.parentNode;
          if (!p || skip.test(p.tagName || '')) continue;
          var t = n.nodeValue;
          if (t && /[0-9]/.test(t)) n.nodeValue = conv(t);
        } catch (e) {}
      }
    } catch (e) {}
  }
  function boot() {
    run();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () {
    setTimeout(boot, 600);
  });else setTimeout(boot, 600);
  window.addEventListener('load', function () {
    setTimeout(run, 900);
  });
  setInterval(run, 1200);
})();
;
/* أيقونة زر الألوان: شعار الموقع نفسه بدل رمز لوحة الألوان القديم. */
(function () {
  function applySiteMark() {
    var b = document.getElementById("sami_colors") || document.getElementById("jqtBtn");
    if (!b) return;
    if (b.dataset.siteMarkApplied !== "1") {
      b.innerHTML = '<span class="sami-site-logo-small" aria-hidden="true"></span>';
      b.dataset.siteMarkApplied = "1";
      b.setAttribute("aria-label", "ألوان الموقع");
      b.title = "ألوان الموقع";
      b.style.padding = "0";
      b.style.overflow = "hidden";
      b.style.borderRadius = "12px";
      b.style.display = "flex";
      b.style.alignItems = "center";
      b.style.justifyContent = "center";
      b.style.width = "46px";
      b.style.height = "46px";
      b.style.minWidth = "46px";
      b.style.flex = "0 0 46px";
    }
    var lang = document.querySelector(".sami-headbar-lang");
    if (lang && b.parentNode === lang.parentNode && lang.nextElementSibling !== b) {
      lang.parentNode.insertBefore(b, lang.nextSibling);
    }
  }
  [400, 1200, 2500, 4000].forEach(function (ms) {
    setTimeout(applySiteMark, ms);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applySiteMark);else applySiteMark();
  new MutationObserver(applySiteMark).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();

/* ===== ١٤ لوحة ألوان: القايمة كلها بأسماء عربية، والاختيار بيتحفظ في jq_theme ===== */
(function () {
  var PAL = [{
    "k": "gold",
    "ar": "ذهبي"
  }, {
    "k": "emerald",
    "ar": "زمردي"
  }, {
    "k": "bronze",
    "ar": "برونزي"
  }, {
    "k": "sky",
    "ar": "سماوي"
  }, {
    "k": "night",
    "ar": "ليلي"
  }, {
    "k": "gray",
    "ar": "رمادي"
  }, {
    "k": "rose",
    "ar": "وردي"
  }, {
    "k": "violet",
    "ar": "بنفسجي"
  }, {
    "k": "turquoise",
    "ar": "تركواز"
  }, {
    "k": "olive",
    "ar": "زيتوني"
  }, {
    "k": "amber",
    "ar": "عنبرى"
  }, {
    "k": "charcoal",
    "ar": "فحمي"
  }, {
    "k": "navy",
    "ar": "كحلي"
  }, {
    "k": "sand",
    "ar": "صحراوي"
  }];
  var DOTS = {
    gold: '#b3893f',
    emerald: '#0d6b52',
    bronze: '#a8763f',
    sky: '#1b6d8c',
    night: '#16202c',
    gray: '#6b7a86',
    rose: '#c25b74',
    violet: '#7a5fc0',
    turquoise: '#15938c',
    olive: '#7c8a3a',
    amber: '#c98429',
    charcoal: '#343a40',
    navy: '#3a6ea5',
    sand: '#a9853f'
  };
  function cur() {
    try {
      return localStorage.getItem('jq_theme') || 'bronze';
    } catch (e) {
      return 'bronze';
    }
  }
  function apply(k) {
    document.documentElement.setAttribute('data-jqt', k);
    try {
      localStorage.setItem('jq_theme', k);
    } catch (e) {}
  }
  function build() {
    var sheet = document.getElementById('jqtSheet');
    if (!sheet) return;
    var box = sheet.querySelector('#jqtBox');
    if (!box) return;
    var have = box.querySelectorAll('.jqtOpt');
    if (have.length === PAL.length && box.dataset.p14 === '1') return;
    have.forEach(function (b) {
      b.remove();
    });
    var close = box.querySelector('#jqtClose');
    PAL.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'jqtOpt';
      b.setAttribute('data-k', p.k);
      b.innerHTML = '<span class="dot" style="background:' + (DOTS[p.k] || '#999') + '"></span><span>' + p.ar + '</span><span class="ck"></span>';
      b.setAttribute('aria-pressed', String(cur() === p.k));
      b.onclick = function () {
        apply(p.k);
        mark();
        setTimeout(function () {
          sheet.classList.remove('on');
        }, 180);
      };
      if (close) box.insertBefore(b, close);else box.appendChild(b);
    });
    box.dataset.p14 = '1';
    mark();
  }
  function mark() {
    var c = cur();
    document.querySelectorAll('.jqtOpt').forEach(function (b) {
      var on = b.getAttribute('data-k') === c;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var ck = b.querySelector('.ck');
      if (ck) ck.textContent = on ? '✓' : '';
    });
  }
  function boot() {
    build();
    var btn = document.getElementById('sami_colors');
    if (btn) {
      btn.addEventListener('click', function () {
        setTimeout(build, 60);
      });
    }
    apply(cur());
    setInterval(function () {
      build();
      mark();
    }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);else boot();
  window.addEventListener('load', boot);
})();

/* ===== التصليح الجذري =====
   1) d() بتستنى NWD بدل ما تفشل في صمت.
   2) إعادة محاولة لكل قسم معلّق: رسالة اليوم · سنة اليوم · الأذكار · الرقية.
   3) بتقف أول ما مفيش «جارٍ التحميل» ولا «التحميل واقف». */
(function () {
  function txt(e) {
    return e ? e.textContent : "";
  }
  function pend() {
    var out = [];
    var all = document.querySelectorAll('[id]');
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (/جارٍ التحميل/.test(txt(e)) && e.children.length < 3) out.push(e);else if (/^(التحميل واقف|تعذر التحميل)/.test(txt(e).trim()) && e.children.length <= 3) out.push(e);
    }
    return out;
  }
  function again() {
    if (!pend().length) return true;
    try {
      if (typeof window.dmRender === 'function') window.dmRender();
    } catch (e) {}
    try {
      if (typeof window.renderAK === 'function') window.renderAK();
    } catch (e) {}
    try {
      if (typeof window.loadRuqya === 'function') window.loadRuqya();
    } catch (e) {}
    return false;
  }
  [300, 900, 2000, 4000, 7000, 11000, 15000].forEach(function (t) {
    setTimeout(again, t);
  });
  window.jqPend = pend;
})();