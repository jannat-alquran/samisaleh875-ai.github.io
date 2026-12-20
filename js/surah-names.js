var WNM = ["ٱلْفَاتِحَةِ", "البَقَرَةِ", "آلِ عِمۡرَانَ", "النِّسَاءِ", "المَائـِدَةِ", "الأَنۡعَامِ", "الأَعۡرَافِ", "الأَنفَالِ", "التَّوۡبَةِ", "يُونُسَ", "هُودٍ", "يُوسُفَ", "الرَّعۡدِ", "إِبۡرَاهِيمَ", "الحِجۡرِ", "النَّحۡلِ", "الإِسۡرَاءِ", "الكَهۡفِ", "مَرۡيَمَ", "طه", "الأَنبِيَاءِ", "الحَجِّ", "المُؤۡمِنُونَ", "النُّورِ", "الفُرۡقَانِ", "الشُّعَرَاءِ", "النَّمۡلِ", "القَصَصِ", "العَنكَبُوتِ", "الرُّومِ", "لُقۡمَانَ", "السَّجۡدَةِ", "الأَحۡزَابِ", "سَبَإٍ", "فَاطِرٍ", "يسٓ", "الصَّافَّاتِ", "صٓ", "الزُّمَرِ", "غَافِرٍ", "فُصِّلَتۡ", "الشُّورَىٰ", "الزُّخۡرُفِ", "الدُّخَانِ", "الجَاثِيَةِ", "الأَحۡقَافِ", "مُحَمَّدٍ", "الفَتۡحِ", "الحُجُرَاتِ", "قٓ", "الذَّارِيَاتِ", "الطُّورِ", "النَّجۡمِ", "القَمَرِ", "الرَّحۡمَٰن", "الوَاقِعَةِ", "الحَدِيدِ", "المُجَادلَةِ", "الحَشۡرِ", "المُمۡتَحنَةِ", "الصَّفِّ", "الجُمُعَةِ", "المُنَافِقُونَ", "التَّغَابُنِ", "الطَّلَاقِ", "التَّحۡرِيمِ", "المُلۡكِ", "القَلَمِ", "الحَاقَّةِ", "المَعَارِجِ", "نُوحٍ", "الجِنِّ", "المُزَّمِّلِ", "المُدَّثِّرِ", "القِيَامَةِ", "الإِنسَانِ", "المُرۡسَلَاتِ", "النَّبَإِ", "النَّازِعَاتِ", "عَبَسَ", "التَّكۡوِيرِ", "الانفِطَارِ", "المُطَفِّفِينَ", "الانشِقَاقِ", "البُرُوجِ", "الطَّارِقِ", "الأَعۡلَىٰ", "الغَاشِيَةِ", "الفَجۡرِ", "البَلَدِ", "الشَّمۡسِ", "اللَّيۡلِ", "الضُّحَىٰ", "الشَّرۡحِ", "التِّينِ", "العَلَقِ", "القَدۡرِ", "البَيِّنَةِ", "الزَّلۡزَلَةِ", "العَادِيَاتِ", "القَارِعَةِ", "التَّكَاثُرِ", "العَصۡرِ", "الهُمَزَةِ", "الفِيلِ", "قُرَيۡشٍ", "المَاعُونِ", "الكَوۡثَرِ", "الكَافِرُونَ", "النَّصۡرِ", "المَسَدِ", "الإِخۡلَاصِ", "الفَلَقِ", "النَّاسِ"],
  WSC = [7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6],
  WCUM = [];
(function () {
  var t = 0;
  WSC.forEach(function (n) {
    t += n, WCUM.push(t);
  });
})();
function wN(t) {
  return "<bdi>" + mbAr(t) + "</bdi>";
}
function wEsc(t) {
  return String(t).replace(/[&<>]/g, function (n) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;"
    }[n];
  });
}
function wLoad(t) {
  try {
    return JSON.parse(localStorage.getItem(t) || "null");
  } catch (_unused) {
    return null;
  }
}
function wSave(t, n) {
  try {
    n === null ? localStorage.removeItem(t) : localStorage.setItem(t, JSON.stringify(n));
  } catch (_unused2) {}
}
function wStrip(t, n, i) {
  if (t = String(t).replace(/[\u06DE\u06E9]/g, "").replace(/\s+/g, " ").trim(), i == 1 && n != 1) {
    var e = t.split(" ");
    e.length > 4 && /^ب[ِْ]?سْم/.test(e[0]) && (t = e.slice(4).join(" "));
  }
  return t;
}
function wLoc(t) {
  for (var n = 0; n < 114; n++) if (t <= WCUM[n]) return [n + 1, t - (n ? WCUM[n - 1] : 0)];
  return [114, 6];
}
function wRange(t, n) {
  var i = Math.floor((t - 1) * 6236 / n) + 1,
    e = Math.floor(t * 6236 / n),
    r = wLoc(i),
    a = wLoc(e),
    s;
  return r[0] == a[0] ? s = "سورة " + WNM[r[0] - 1] + "، من الآية " + wN(r[1]) + (a[1] != r[1] ? " إلى الآية " + wN(a[1]) : "") : s = "من سورة " + WNM[r[0] - 1] + " آية " + wN(r[1]) + " إلى سورة " + WNM[a[0] - 1] + " آية " + wN(a[1]), {
    t: s,
    a: r,
    b: a,
    n: e - i + 1
  };
}
function wDate(t, n) {
  var i = t.split("-"),
    e = new Date(+i[0], +i[1] - 1, +i[2] + (n || 0));
  return e;
}
function wDS(t) {
  return wN(t.getDate()) + "/" + wN(t.getMonth() + 1) + "/" + wN(t.getFullYear());
}
function wIso(t) {
  return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2);
}
var WP = null,
  WMODE = "min",
  WCALC = null,
  WDRAFT = {
    m: 20,
    mpp: 5,
    d: 30
  };
function wpToday() {
  var t = WP.s.split("-"),
    n = Date.UTC(+t[0], +t[1] - 1, +t[2]),
    i = new Date(),
    e = Date.UTC(i.getFullYear(), i.getMonth(), i.getDate());
  return Math.floor((e - n) / 864e5) + 1;
}
function wpInit() {
  var t = document.getElementById("wp_b");
  t && (WP = wLoad("wp_plan"), wpRender());
}
function wpMonths(t) {
  return t >= 45 ? " (نحو " + wN(Math.round(t / 30)) + " أشهر)" : "";
}
function wpRender() {
  var t = document.getElementById("wp_b");
  if (t) {
    var n = "";
    WP ? n += wpPlanView() : (n += '<div class="wp-row"><button type="button" class="wp-tab' + (WMODE == "min" ? " on" : "") + "\" onclick=\"wpMode('min')\">\u0628\u0627\u0644\u062F\u0642\u0627\u0626\u0642 \u0627\u0644\u064A\u0648\u0645\u064A\u0629</button><button type=\"button\" class=\"wp-tab" + (WMODE == "per" ? " on" : "") + "\" onclick=\"wpMode('per')\">\u0628\u0645\u062F\u0629 \u0627\u0644\u062E\u062A\u0645\u0629</button></div>", n += '<div class="wp-box">', WMODE == "min" ? n += '<label class="wp-lab" for="wp_m">كم دقيقة تقرأ كل يوم؟</label><input id="wp_m" class="wp-in" type="number" inputmode="numeric" min="1" max="600" value="' + WDRAFT.m + '">' : n += '<label class="wp-lab" for="wp_d">في كم يومًا تريد أن تختم؟</label><input id="wp_d" class="wp-in" type="number" inputmode="numeric" min="1" max="365" value="' + WDRAFT.d + '"><div class="wp-row"><button type="button" class="wp-tab" onclick="wpQ(30)">٣٠ يومًا</button><button type="button" class="wp-tab" onclick="wpQ(60)">٦٠ يومًا</button><button type="button" class="wp-tab" onclick="wpQ(90)">٩٠ يومًا</button></div>', n += '<label class="wp-lab" for="wp_p">سرعتك: كم دقيقة تقرأ الصفحة الواحدة؟</label><select id="wp_p" class="wp-in">' + [2, 3, 4, 5, 6, 8, 10].map(function (i) {
      return '<option value="' + i + '"' + (i == WDRAFT.mpp ? " selected" : "") + ">" + mbAr(i) + " دقائق</option>";
    }).join("") + "</select>", n += '<div class="wp-row"><button type="button" class="b" onclick="wpCalc()">احسب الخطة</button></div>', n += '<div class="src" style="font-size:16px;line-height:1.8">المصحف ٦٠٤ صفحات وستة آلاف ومئتان وست وثلاثون آية. السرعة تقديرية، فجرّب أيامًا ثم عدّلها.</div></div>', n += '<div id="wp_r"></div>'), t.innerHTML = n, !WP && WCALC && wpShowCalc();
  }
}
function wpMode(t) {
  WMODE = t, WCALC = null, wpRender();
}
function wpQ(t) {
  var n = document.getElementById("wp_d");
  n && (n.value = t), wpCalc();
}
function wpCalc() {
  var t = +document.getElementById("wp_p").value || 5,
    n,
    i;
  if (WDRAFT.mpp = t, WMODE == "min") {
    if (i = parseInt(document.getElementById("wp_m").value, 10), !(i >= 1)) return WCALC = {
      err: "اكتب عدد الدقائق (من ١ إلى ٦٠٠)."
    }, wpShowCalc();
    i > 600 && (i = 600), WDRAFT.m = i, n = Math.ceil(604 / (i / t)), n < 1 && (n = 1);
  } else {
    if (n = parseInt(document.getElementById("wp_d").value, 10), !(n >= 1)) return WCALC = {
      err: "اكتب عدد الأيام (من ١ إلى ٣٦٥)."
    }, wpShowCalc();
    n > 365 && (n = 365), WDRAFT.d = n;
  }
  if (n > 365) return WCALC = {
    err: "هذه الدقائق تحتاج أكثر من سنة. زد الدقائق أو قلّل وقت الصفحة."
  }, wpShowCalc();
  WCALC = {
    days: n,
    mpp: t,
    min: Math.ceil(604 / n * t)
  }, wpShowCalc();
}
function wpShowCalc() {
  var t = document.getElementById("wp_r");
  if (!(!t || !WCALC)) {
    var n = WCALC;
    if (n.err) {
      t.innerHTML = '<div class="wp-box wp-big">' + n.err + "</div>";
      return;
    }
    var i = Math.ceil(604 / n.days),
      e = Math.ceil(6236 / n.days),
      r = wRange(1, n.days);
    t.innerHTML = '<div class="wp-box"><div class="wp-hl">تختم في ' + wN(n.days) + " يومًا" + wpMonths(n.days) + '</div><div class="wp-big">كل يوم نحو ' + wN(i) + " صفحة، أي نحو " + wN(e) + " آية، وتحتاج نحو " + wN(n.min) + ' دقيقة يوميًا.</div><div class="wp-big">ورد اليوم الأول: ' + r.t + '</div><div class="wp-row"><button type="button" class="b" onclick="wpStart()">ابدأ هذه الخطة من اليوم</button></div></div>';
  }
}
function wpStart() {
  !WCALC || WCALC.err || (WP = {
    s: wIso(new Date()),
    days: WCALC.days,
    mpp: WCALC.mpp,
    min: WCALC.min,
    done: new Array(WCALC.days + 1).join("0")
  }, wSave("wp_plan", WP), wpRender());
}
function wpDoneCount() {
  return (WP.done.match(/1/g) || []).length;
}
function wpTog(t) {
  var n = WP.done.split("");
  n[t - 1] = n[t - 1] == "1" ? "0" : "1", WP.done = n.join(""), wSave("wp_plan", WP), wpRender();
}
function wpReset() {
  confirm("تحذف هذه الخطة وتبدأ خطة جديدة؟") && (WP = null, WCALC = null, wSave("wp_plan", null), wpRender());
}
function wpFirst() {
  var t = Math.min(Math.max(wpToday(), 1), WP.days),
    n = wRange(t, WP.days),
    i = document.getElementById("wp_a");
  i && (i.textContent = "جارٍ التحميل…", fetch("https://api.alquran.cloud/v1/ayah/" + n.a[0] + ":" + n.a[1] + "/quran-uthmani").then(function (e) {
    if (!e.ok) throw 0;
    return e.json();
  }).then(function (e) {
    i.innerHTML = '<div class="wp-q">﴿' + wEsc(wStrip(e.data.text, n.a[0], n.a[1])) + '﴾</div><div class="src" style="font-size:16px">سورة ' + WNM[n.a[0] - 1] + "، الآية " + wN(n.a[1]) + ". النص من المصحف (رسم عثماني) عبر alquran.cloud.</div>";
  }).catch(function () {
    i.textContent = "تعذّر التحميل. تأكد من الاتصال بالإنترنت.";
  }));
}
function wpPlanView() {
  var t = WP.days,
    n = wpToday(),
    i = wpDoneCount(),
    e = "",
    r = Math.min(Math.max(n, 1), t),
    a = wRange(r, t),
    s = Math.round(i / t * 100),
    f = 0,
    o;
  for (o = 1; o < r && o <= t; o++) WP.done.charAt(o - 1) != "1" && f++;
  if (n < 1 && (e += '<div class="wp-box wp-big">تبدأ خطتك بعد قليل.</div>'), i >= t) e += '<div class="wp-box"><div class="wp-hl">ما شاء الله، أتممت الختمة في خطتك. تقبّل الله منك.</div></div>';else {
    e += '<div class="wp-box"><div class="wp-big">اليوم ' + wN(r) + " من " + wN(t) + (n > t ? " (انتهت المدة المحددة)" : "") + '</div><div class="wp-hl">' + a.t + '</div><div class="wp-big">نحو ' + wN(a.n) + " آية، ونحو " + wN(WP.min) + " دقيقة.</div>";
    var c = WP.done.charAt(r - 1) == "1";
    e += '<div class="wp-row"><button type="button" class="b" onclick="wpTog(' + r + ')">' + (c ? "تراجع: لم أتم ورد اليوم" : "أتممت ورد اليوم") + '</button><button type="button" class="b" style="background:#8a99a3" onclick="wpFirst()">اعرض أول آية في وردك</button></div><div id="wp_a"></div>', f > 0 && (e += '<div class="wp-big wp-late">فاتك ' + (f == 1 ? "يوم واحد" : wN(f) + (f < 11 ? " أيام" : " يومًا")) + ". تقدر تعوّضه من الجدول أدناه.</div>"), e += "</div>";
  }
  for (e += '<div class="wp-box"><div class="wp-big">أنجزت ' + (i ? wN(i) : "لا شيء") + (i ? " من " + wN(t) + " يومًا (" + wN(s) + "٪)" : " بعد من " + wN(t) + " يومًا") + '</div><div class="bar"><i style="width:' + s + '%"></i></div></div>', e += '<details class="wp-box"><summary class="wp-big" style="cursor:pointer">جدول كل الأيام</summary>', o = 1; o <= t; o++) {
    var p = wRange(o, t),
      v = WP.done.charAt(o - 1) == "1",
      d = !v && o < r;
    e += '<div class="wp-day"><div>اليوم ' + wN(o) + " · " + wDS(wDate(WP.s, o - 1)) + (d ? ' <span class="wp-late">فائت</span>' : "") + "<br>" + p.t + '</div><button type="button" class="b" onclick="wpTog(' + o + ')">' + (v ? "تمّ" : "علّم تمّ") + "</button></div>";
  }
  return e += "</details>", e += '<div class="wp-row"><button type="button" class="b" style="background:#8a99a3" onclick="wpReset()">خطة جديدة</button></div><div class="src" style="font-size:16px;line-height:1.8">بدأت الخطة في ' + wDS(wDate(WP.s, 0)) + ". محفوظة في جهازك وحده، وتدخل في النسخة الاحتياطية.</div>", e;
}
var RT = {
    juz: 30,
    type: "mix",
    q: [],
    i: 0,
    sc: 0,
    pool: null,
    ans: null,
    st: null
  },
  RTD = {};
function rtInit() {
  var t = document.getElementById("rt_b");
  t && (RT.st = wLoad("rt_stat") || {
    rounds: 0,
    best: 0,
    total: 0
  }, rtHome());
}
function rtShuf(t) {
  t = t.slice();
  for (var n = t.length - 1; n > 0; n--) {
    var i = Math.floor(Math.random() * (n + 1)),
      e = t[n];
    t[n] = t[i], t[i] = e;
  }
  return t;
}
function rtHome(t) {
  var n = document.getElementById("rt_b"),
    i = "",
    e = RT.st;
  i += '<div class="wp-box"><label class="wp-lab" for="rt_j">اختر الجزء</label><select id="rt_j" class="wp-in">';
  for (var r = 1; r <= 30; r++) i += '<option value="' + r + '"' + (r == RT.juz ? " selected" : "") + ">الجزء " + mbAr(r) + (r == 30 ? " (جزء عمّ)" : "") + "</option>";
  i += '</select><label class="wp-lab" for="rt_t">نوع الأسئلة</label><select id="rt_t" class="wp-in">' + [["mix", "مختلط"], ["complete", "أكمل الآية"], ["surah", "من أي سورة هذه الآية؟"], ["next", "ما السورة التالية؟"]].map(function (a) {
    return '<option value="' + a[0] + '"' + (a[0] == RT.type ? " selected" : "") + ">" + a[1] + "</option>";
  }).join("") + '</select><div class="wp-row"><button type="button" class="b" onclick="rtStart()">ابدأ جولة من ١٠ أسئلة</button></div>' + (t ? '<div class="wp-fb">' + t + "</div>" : "") + '<div class="src" style="font-size:16px;line-height:1.8">' + (e.rounds ? "جولاتك: " + wN(e.rounds) + " · أعلى نتيجة: " + (e.best ? wN(e.best) + " من ١٠" : "لم تصب بعد") : "لم تبدأ أي جولة بعد.") + " النتائج محفوظة في جهازك وحده.</div></div>", n.innerHTML = i;
}
function rtStart() {
  if (RT.juz = +document.getElementById("rt_j").value, RT.type = document.getElementById("rt_t").value, RT.type == "next") {
    rtBuild(null);
    return;
  }
  var t = document.getElementById("rt_b");
  if (RTD[RT.juz]) {
    rtBuild(RTD[RT.juz]);
    return;
  }
  t.innerHTML = '<div class="wp-box wp-big">جارٍ تحميل الجزء…</div>', fetch("https://api.alquran.cloud/v1/juz/" + RT.juz + "/quran-uthmani").then(function (n) {
    if (!n.ok) throw 0;
    return n.json();
  }).then(function (n) {
    var i = {},
      e = [];
    if (n.data.ayahs.forEach(function (r) {
      var a = wStrip(r.text, r.surah.number, r.numberInSurah);
      e.push({
        s: r.surah.number,
        n: r.numberInSurah,
        t: a
      }), i[a] = (i[a] || 0) + 1;
    }), e = e.filter(function (r) {
      var a = r.t.split(" ").length;
      return i[r.t] == 1 && a >= 6 && a <= 25;
    }), e.length < 5) throw 0;
    RTD[RT.juz] = e, rtBuild(e);
  }).catch(function () {
    rtHome("تعذّر تحميل الجزء. تأكد من الاتصال بالإنترنت ثم أعد المحاولة.");
  });
}
function rtMake(t, n) {
  var i, e;
  if (t == "next") {
    var r = 1 + Math.floor(Math.random() * 113),
      a = WNM[r],
      s = [a],
      f,
      o = rtShuf(WNM.map(function (l, u) {
        return u;
      }));
    for (e = 0; e < o.length && s.length < 4; e++) o[e] != r && o[e] != r - 1 && s.push(WNM[o[e]]);
    return {
      k: "next",
      p: "ما السورة التي تأتي بعد سورة " + WNM[r - 1] + " في المصحف؟",
      o: rtShuf(s),
      c: a,
      ref: "بعد سورة " + WNM[r - 1] + " تأتي سورة " + a
    };
  }
  var c = n[Math.floor(Math.random() * n.length)];
  if (t == "surah") {
    var p = WNM[c.s - 1],
      v = [p],
      d = rtShuf(n.map(function (l) {
        return WNM[l.s - 1];
      }).filter(function (l, u, k) {
        return k.indexOf(l) == u && l != p;
      })),
      M = rtShuf(WNM.filter(function (l) {
        return l != p && d.indexOf(l) < 0;
      }));
    for (d = d.concat(M), e = 0; e < d.length && v.length < 4; e++) v.push(d[e]);
    return {
      k: "surah",
      p: "من أي سورة هذه الآية؟",
      ay: c.t,
      o: rtShuf(v),
      c: p,
      ref: "سورة " + p + "، الآية " + mbAr(c.n)
    };
  }
  var b = c.t.split(" "),
    m = Math.ceil(b.length / 2),
    _ = b.slice(0, m).join(" "),
    g = b.slice(m).join(" "),
    y = b.length - m,
    h = n.filter(function (l) {
      return l !== c && l.t !== c.t;
    }).map(function (l) {
      var u = l.t.split(" ");
      return u.slice(Math.ceil(u.length / 2)).join(" ");
    }).filter(function (l) {
      return l !== g && l.split(" ").length >= 2;
    });
  h = rtShuf(h);
  var x = h.filter(function (l) {
      var u = l.split(" ").length;
      return u >= y * .6 && u <= y * 1.5;
    }),
    w = [g];
  return x.concat(h).forEach(function (l) {
    w.length < 4 && w.indexOf(l) < 0 && w.push(l);
  }), w.length < 4 ? null : {
    k: "complete",
    p: "أكمل الآية:",
    hd: _,
    full: c.t,
    o: rtShuf(w),
    c: g,
    ref: "سورة " + WNM[c.s - 1] + "، الآية " + mbAr(c.n)
  };
}
function rtBuild(t) {
  for (var n = [], i = RT.type == "mix" ? ["complete", "surah", "next"] : [RT.type], e = 0; n.length < 10 && e < 200;) {
    e++;
    var r = i[n.length % i.length],
      a = rtMake(r, t);
    a && n.push(a);
  }
  if (n.length < 10) {
    rtHome("لا تكفي الآيات في هذا الجزء لهذا النوع. جرّب جزءًا آخر أو نوعًا آخر.");
    return;
  }
  RT.q = n, RT.i = 0, RT.sc = 0, RT.ans = null, rtShow();
}
function rtShow() {
  var t = document.getElementById("rt_b"),
    n = RT.q[RT.i],
    i = "";
  i += '<div class="wp-box"><div class="wp-big">السؤال ' + wN(RT.i + 1) + " من " + wN(10) + '</div><div class="bar"><i style="width:' + RT.i * 10 + '%"></i></div>', i += '<div class="wp-fb">' + n.p + "</div>", n.k == "complete" && (i += '<div class="wp-q">﴿' + wEsc(n.hd) + " …</div>"), n.k == "surah" && (i += '<div class="wp-q">﴿' + wEsc(n.ay) + "﴾</div>"), n.o.forEach(function (e, r) {
    i += '<button type="button" class="wp-opt" id="rt_o' + r + '" onclick="rtPick(' + r + ')">' + wEsc(e) + "</button>";
  }), i += '<div id="rt_f"></div></div>', t.innerHTML = i;
}
function rtPick(t) {
  if (RT.ans === null) {
    var n = RT.q[RT.i];
    RT.ans = t;
    var i = n.o[t] === n.c;
    i && RT.sc++, n.o.forEach(function (r, a) {
      var s = document.getElementById("rt_o" + a);
      s && (r === n.c ? (s.className = "wp-opt ok", s.innerHTML = wEsc(r) + ' <span class="wp-tag">(الإجابة الصحيحة)</span>') : a == t && (s.className = "wp-opt no", s.innerHTML = wEsc(r) + ' <span class="wp-tag">(اختيارك)</span>'));
    });
    var e = '<div class="wp-fb">' + (i ? "أحسنت، إجابة صحيحة." : "إجابة خاطئة. الصحيح هو الخيار المكتوب عليه «الإجابة الصحيحة».") + "</div>";
    n.k == "complete" && (e += '<div class="wp-q">﴿' + wEsc(n.full) + "﴾</div>"), e += '<div class="src" style="font-size:17px">' + n.ref + '</div><div class="wp-row"><button type="button" class="b" onclick="rtNext()">' + (RT.i < 9 ? "السؤال التالي" : "اعرض النتيجة") + "</button></div>", document.getElementById("rt_f").innerHTML = e;
  }
}
function rtNext() {
  if (RT.ans = null, RT.i < 9) {
    RT.i++, rtShow(), window.scrollTo(0, 0);
    return;
  }
  var t = RT.st;
  t.rounds++, t.total += RT.sc, RT.sc > t.best && (t.best = RT.sc), wSave("rt_stat", t);
  var n = RT.sc >= 9 ? "ما شاء الله، مراجعة ممتازة." : RT.sc >= 6 ? "جيد، وبالمراجعة تتحسن." : "لا بأس، راجع الجزء وأعد المحاولة.";
  document.getElementById("rt_b").innerHTML = '<div class="wp-box"><div class="wp-hl">' + (RT.sc ? "أصبت في " + wN(RT.sc) + " من " + wN(10) : "لم تصب في هذه الجولة") + '</div><div class="wp-big">' + n + "</div><div class=\"wp-row\"><button type=\"button\" class=\"b\" onclick=\"rtBuild(RT.type=='next'?null:RTD[RT.juz])\">\u062C\u0648\u0644\u0629 \u062C\u062F\u064A\u062F\u0629</button><button type=\"button\" class=\"b\" style=\"background:#8a99a3\" onclick=\"rtHome()\">\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u062C\u0632\u0621 \u0623\u0648 \u0627\u0644\u0646\u0648\u0639</button></div></div>";
}
(function () {
  try {
    ["ar", "en", "fr", "ur", "id", "tr", "es", "hi", "bn", "pt", "ru", "ja", "zh", "de", "sw", "fa"].forEach(function (t) {
      I[t] || (I[t] = {}), I[t].nav_wirdp = "ورد", I[t].nav_rattil = "رتّل";
    }), [["wirdp", "ورد", "seera"], ["rattil", "رتّل", "wirdp"]].forEach(function (t) {
      if (!tabs.some(function (r) {
        return r[0] === t[0];
      })) {
        for (var n = -1, i = 0; i < tabs.length; i++) tabs[i][0] === t[2] && (n = i);
        n < 0 && (n = tabs.length - 1), tabs.splice(n + 1, 0, [t[0], "★", t[1]]);
      }
      for (var e = 0; e < GRP.length; e++) if (GRP[e][1].indexOf("quran") >= 0) {
        GRP[e][1].indexOf(t[0]) < 0 && GRP[e][1].push(t[0]);
        break;
      }
    }), buildNav();
  } catch (_unused3) {}
})(), function () {
  try {
    var t = (location.hash || "").slice(1);
    (t === "wirdp" || t === "rattil") && setTimeout(function () {
      inited[t] = 0, show(t, 1);
    }, 400);
  } catch (_unused4) {}
}();