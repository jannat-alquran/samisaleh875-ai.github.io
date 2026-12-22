/* جنة القرءان — لعبتين زيادة في ركن الأطفال: ترتيب كلمات الآية، والكلمة اللي تبدأ بالحرف */
(function () {
  'use strict';
  var KEY = 'jl_stars_v1';
  var box1 = document.getElementById('jgo_box');
  var box2 = document.getElementById('jgw_box');
  var btn1 = document.getElementById('jgo_start');
  var btn2 = document.getElementById('jgw_start');
  if (!document.getElementById('jgo_start')) return;
  var WORDS = [
    ['ا', 'أَسَد'], ['ب', 'بَاب'], ['ت', 'تَمْر'], ['ث', 'ثَلْج'], ['ج', 'جَمَل'], ['ح', 'حَجّ'],
    ['خ', 'خُبْز'], ['د', 'دَار'], ['ذ', 'ذِئْب'], ['ر', 'رَجُل'], ['ز', 'زَيْت'], ['س', 'سَمَاء'],
    ['ش', 'شَمْس'], ['ص', 'صَلَاة'], ['ض', 'ضَوْء'], ['ط', 'طَائِر'], ['ظ', 'ظِلّ'], ['ع', 'عَيْن'],
    ['غ', 'غَيْم'], ['ف', 'فِيل'], ['ق', 'قَمَر'], ['ك', 'كِتَاب'], ['ل', 'لَيْل'], ['م', 'مَاء'],
    ['ن', 'نَهْر'], ['ه', 'هُدًى'], ['و', 'وَرْد'], ['ي', 'يَد']
  ];
  var AYAHS = [
    {s:'سُورَةُ ٱلْفَاتِحَةِ', n:1, w:['بِسْمِ','ٱللَّهِ','ٱلرَّحْمَٰنِ','ٱلرَّحِيمِ']},
    {s:'سُورَةُ ٱلْفَاتِحَةِ', n:2, w:['ٱلْحَمْدُ','لِلَّهِ','رَبِّ','ٱلْعَٰلَمِينَ']},
    {s:'سُورَةُ ٱلْفَاتِحَةِ', n:4, w:['مَٰلِكِ','يَوْمِ','ٱلدِّينِ']},
    {s:'سُورَةُ ٱلْفَاتِحَةِ', n:5, w:['إِيَّاكَ','نَعْبُدُ','وَإِيَّاكَ','نَسْتَعِينُ']},
    {s:'سُورَةُ ٱلْفَاتِحَةِ', n:6, w:['ٱهْدِنَا','ٱلصِّرَٰطَ','ٱلْمُسْتَقِيمَ']},
    {s:'سُورَةُ النَّاسِ', n:1, w:['قُلْ','أَعُوذُ','بِرَبِّ','ٱلنَّاسِ']},
    {s:'سُورَةُ النَّاسِ', n:4, w:['مِن','شَرِّ','ٱلْوَسْوَاسِ','ٱلْخَنَّاسِ']},
    {s:'سُورَةُ النَّاسِ', n:5, w:['ٱلَّذِى','يُوَسْوِسُ','فِى','صُدُورِ','ٱلنَّاسِ']},
    {s:'سُورَةُ النَّاسِ', n:6, w:['مِنَ','ٱلْجِنَّةِ','وَٱلنَّاسِ']},
    {s:'سُورَةُ الفَلَقِ', n:1, w:['قُلْ','أَعُوذُ','بِرَبِّ','ٱلْفَلَقِ']},
    {s:'سُورَةُ الفَلَقِ', n:2, w:['مِن','شَرِّ','مَا','خَلَقَ']},
    {s:'سُورَةُ الفَلَقِ', n:3, w:['وَمِن','شَرِّ','غَاسِقٍ','إِذَا','وَقَبَ']},
    {s:'سُورَةُ الفَلَقِ', n:4, w:['وَمِن','شَرِّ','ٱلنَّفَّٰثَٰتِ','فِى','ٱلْعُقَدِ']},
    {s:'سُورَةُ الفَلَقِ', n:5, w:['وَمِن','شَرِّ','حَاسِدٍ','إِذَا','حَسَدَ']},
    {s:'سُورَةُ الإِخۡلَاصِ', n:1, w:['قُلْ','هُوَ','ٱللَّهُ','أَحَدٌ']},
    {s:'سُورَةُ الإِخۡلَاصِ', n:3, w:['لَمْ','يَلِدْ','وَلَمْ','يُولَدْ']},
    {s:'سُورَةُ الإِخۡلَاصِ', n:4, w:['وَلَمْ','يَكُن','لَّهُۥ','كُفُوًا','أَحَدٌۢ']},
    {s:'سُورَةُ المَسَدِ', n:1, w:['تَبَّتْ','يَدَآ','أَبِى','لَهَبٍۢ','وَتَبَّ']}
  ];

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- لعبة ١: رتّب كلمات الآية ---------- */

  function orderRound() {
    (function () {
      var list = AYAHS;
      var it = list[Math.floor(Math.random() * list.length)];
      var right = it.w.slice();
      var mixed = shuffle(right.slice());
      box1 = box('jgo_box'); if (!box1) return; box1.hidden = false;
      var h = '<div class="jlg_q">رتّب كلمات الآية بالترتيب</div>' +
        '<div class="jgo_line" id="jgo_line"></div>' +
        '<div class="jgo_pool" id="jgo_pool">' +
        mixed.map(function (w, i) { return '<button type="button" class="jgo_w" data-i="' + i + '">' + w + '</button>'; }).join('') +
        '</div><div id="jgo_msg" class="jlg_msg"></div>' +
        '<div class="src" style="font-size:15px;margin-top:6px">' + it.s + ' — آية ' + it.n + '</div>';
      box1.innerHTML = h;
      var picked = [];
      var line = document.getElementById('jgo_line');
      var msg = document.getElementById('jgo_msg');
      [].forEach.call(box1.querySelectorAll('.jgo_w'), function (b) {
        b.onclick = function () {
          if (b.disabled) return;
          picked.push(b.textContent);
          b.disabled = true;
          b.classList.add('picked');
          line.textContent = picked.join(' ');
          if (picked.length === right.length) {
            if (picked.join(' ') === right.join(' ')) {
              msg.textContent = 'أحسنت! رتّبت الآية صح ⭐';
              addStar();
              setTimeout(orderRound, 1600);
            } else {
              msg.textContent = 'الترتيب غير صحيح. انظر إلى الآية مرة أخرى وحاول من جديد.';
              setTimeout(function () {
                picked = [];
                line.textContent = '';
                [].forEach.call(box1.querySelectorAll('.jgo_w'), function (x) { x.disabled = false; x.classList.remove('picked'); });
              }, 1400);
            }
          }
        };
      });
    })();
  }

  /* ---------- لعبة ٢: الكلمة اللي تبدأ بالحرف ---------- */
  function wordRound() {
    var ans = Math.floor(Math.random() * WORDS.length);
    var opts = [ans];
    while (opts.length < 3) {
      var c = Math.floor(Math.random() * WORDS.length);
      if (opts.indexOf(c) < 0) opts.push(c);
    }
    shuffle(opts);
    box2 = box('jgw_box'); if (!box2) return; box2.hidden = false;
    var h = '<div class="jlg_q">أي كلمة تبدأ بحرف «' + WORDS[ans][0] + '»؟</div><div class="jlg_opts jgw_opts">' +
      opts.map(function (o) { return '<button type="button" class="jlg_o jgo_opt" data-o="' + o + '">' + WORDS[o][1] + '</button>'; }).join('') +
      '</div><div id="jgw_msg" class="jlg_msg"></div>';
    box2.innerHTML = h;
    var msg = document.getElementById('jgw_msg');
    [].forEach.call(box2.querySelectorAll('.jgo_opt'), function (b) {
      b.onclick = function () {
        if (+b.getAttribute('data-o') === ans) {
          b.classList.add('ok');
          msg.textContent = 'أحسنت! ' + WORDS[ans][1] + ' تبدأ بحرف ' + WORDS[ans][0] + ' ⭐';
          addStar();
          setTimeout(wordRound, 1300);
        } else {
          b.classList.add('no');
          msg.textContent = 'ليست هذه. جرّب كلمة تبدأ بحرف «' + WORDS[ans][0] + '».';
        }
      };
    });
  }

  function box(id) {
    var b = document.getElementById(id);
    if (b && b.isConnected) return b;
    var kids = document.getElementById('kids');
    if (!kids) return null;
    b = document.createElement('div');
    b.id = id; b.className = 'jlg_box';
    kids.appendChild(b);
    return b;
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.id) return;
    if (t.id === 'jgo_start') { var b1 = box('jgo_box'); if (b1) orderRound(); }
    else if (t.id === 'jgw_start') { var b2 = box('jgw_box'); if (b2) wordRound(); }
  }, true);
})();
