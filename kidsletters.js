/* جنة القرءان — حروف الهجاء وأصواتها + لعبة «اسمع واختار» + النجوم. الصوت مستضاف جوّه الموقع. */
(function () {
  'use strict';
  var L = [
    ['ا', 'أَلِف', ['ا', 'ا', 'ـا', 'ـا'], 'أَسَد'],
    ['ب', 'بَاء', ['ب', 'بـ', 'ـبـ', 'ـب'], 'بَاب'],
    ['ت', 'تَاء', ['ت', 'تـ', 'ـتـ', 'ـت'], 'تَمْر'],
    ['ث', 'ثَاء', ['ث', 'ثـ', 'ـثـ', 'ـث'], 'ثَلْج'],
    ['ج', 'جِيم', ['ج', 'جـ', 'ـجـ', 'ـج'], 'جَمَل'],
    ['ح', 'حَاء', ['ح', 'حـ', 'ـحـ', 'ـح'], 'حَجّ'],
    ['خ', 'خَاء', ['خ', 'خـ', 'ـخـ', 'ـخ'], 'خُبْز'],
    ['د', 'دَال', ['د', 'د', 'ـد', 'ـد'], 'دَار'],
    ['ذ', 'ذَال', ['ذ', 'ذ', 'ـذ', 'ـذ'], 'ذِئْب'],
    ['ر', 'رَاء', ['ر', 'ر', 'ـر', 'ـر'], 'رَجُل'],
    ['ز', 'زَاي', ['ز', 'ز', 'ـز', 'ـز'], 'زَيْت'],
    ['س', 'سِين', ['س', 'سـ', 'ـسـ', 'ـس'], 'سَمَاء'],
    ['ش', 'شِين', ['ش', 'شـ', 'ـشـ', 'ـش'], 'شَمْس'],
    ['ص', 'صَاد', ['ص', 'صـ', 'ـصـ', 'ـص'], 'صَلَاة'],
    ['ض', 'ضَاد', ['ض', 'ضـ', 'ـضـ', 'ـض'], 'ضَوْء'],
    ['ط', 'طَاء', ['ط', 'طـ', 'ـطـ', 'ـط'], 'طَائِر'],
    ['ظ', 'ظَاء', ['ظ', 'ظـ', 'ـظـ', 'ـظ'], 'ظِلّ'],
    ['ع', 'عَيْن', ['ع', 'عـ', 'ـعـ', 'ـع'], 'عَيْن'],
    ['غ', 'غَيْن', ['غ', 'غـ', 'ـغـ', 'ـغ'], 'غَيْم'],
    ['ف', 'فَاء', ['ف', 'فـ', 'ـفـ', 'ـف'], 'فِيل'],
    ['ق', 'قَاف', ['ق', 'قـ', 'ـقـ', 'ـق'], 'قَمَر'],
    ['ك', 'كَاف', ['ك', 'كـ', 'ـكـ', 'ـك'], 'كِتَاب'],
    ['ل', 'لَام', ['ل', 'لـ', 'ـلـ', 'ـل'], 'لَيْل'],
    ['م', 'مِيم', ['م', 'مـ', 'ـمـ', 'ـم'], 'مَاء'],
    ['ن', 'نُون', ['ن', 'نـ', 'ـنـ', 'ـن'], 'نَهْر'],
    ['ه', 'هَاء', ['ه', 'هـ', 'ـهـ', 'ـه'], 'هُدًى'],
    ['و', 'وَاو', ['و', 'و', 'ـو', 'ـو'], 'وَرْد'],
    ['ي', 'يَاء', ['ي', 'يـ', 'ـيـ', 'ـي'], 'يَد']
  ];
  var KEY = 'jl_stars_v1';
  var grid = document.getElementById('jlg');
  var info = document.getElementById('jli');
  var starsEl = document.getElementById('jls');
  var badgeEl = document.getElementById('jlb');
  var gameBtn = document.getElementById('jlg_start');
  var gameBox = document.getElementById('jlg_box');
  if (!grid) return;

  function stars() { try { return +localStorage.getItem(KEY) || 0; } catch (e) { return 0; } }
  function addStar(n) { try { localStorage.setItem(KEY, String(stars() + n)); } catch (e) {} paintStars(); }
  function paintStars() {
    var n = stars(), badge = 'برعم صغير';
    if (n >= 40) badge = 'بطل الحروف'; else if (n >= 20) badge = 'قارئ صغير'; else if (n >= 8) badge = 'نجمة صاعدة';
    if (starsEl) starsEl.textContent = n;
    if (badgeEl) badgeEl.textContent = badge;
  }
  var audio = null;
  function play(i) {
    try {
      if (audio) { audio.pause(); audio = null; }
      audio = new Audio('/letters/l' + (i < 9 ? '0' : '') + (i + 1) + '.mp3');
      audio.play().catch(function () {});
    } catch (e) {}
  }
  function renderGrid() {
    var h = '';
    L.forEach(function (it, i) {
      h += '<button type="button" class="jll" data-i="' + i + '" aria-label="حرف ' + it[1] + '">' + it[0] + '</button>';
    });
    grid.innerHTML = h;
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('.jll');
      if (!b) return;
      var i = +b.getAttribute('data-i');
      [].forEach.call(grid.children, function (c) { c.classList.toggle('on', c === b); });
      show(i);
      play(i);
    });
  }
  function show(i) {
    var it = L[i];
    info.innerHTML = '<div class="jli_h">حرف ' + it[0] + ' — ' + it[1] + '</div>' +
      '<div class="jli_r"><span>في الأول</span><b>' + it[2][1] + '</b></div>' +
      '<div class="jli_r"><span>في النص</span><b>' + it[2][2] + '</b></div>' +
      '<div class="jli_r"><span>في الآخر</span><b>' + it[2][3] + '</b></div>' +
      '<div class="jli_r"><span>مثال</span><b>' + it[3] + '</b></div>' +
      '<button type="button" class="b" id="jli_play" style="margin-top:8px">اسمع الحرف تاني</button>';
    var p = document.getElementById('jli_play');
    if (p) p.onclick = function () { play(i); };
    info.hidden = false;
  }
  function startGame() {
    var answer = Math.floor(Math.random() * L.length);
    var opts = [answer];
    while (opts.length < 4) {
      var c = Math.floor(Math.random() * L.length);
      if (opts.indexOf(c) < 0) opts.push(c);
    }
    opts.sort(function () { return Math.random() - 0.5; });
    var h = '<div class="jlg_q">اسمع الحرف واختار صح</div><button type="button" class="b" id="jlg_hear"><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.4 8.6a5 5 0 010 6.8M18 6.2a8.6 8.6 0 010 11.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg> اسمع تاني</button><div class="jlg_opts">';
    opts.forEach(function (o) {
      h += '<button type="button" class="jlg_o" data-o="' + o + '">' + L[o][0] + '</button>';
    });
    h += '</div><div id="jlg_msg" class="jlg_msg"></div>';
    gameBox.innerHTML = h;
    gameBox.hidden = false;
    play(answer);
    var hear = document.getElementById('jlg_hear');
    if (hear) hear.onclick = function () { play(answer); };
    var msg = document.getElementById('jlg_msg');
    [].forEach.call(gameBox.querySelectorAll('.jlg_o'), function (b) {
      b.onclick = function () {
        if (+b.getAttribute('data-o') === answer) {
          b.classList.add('ok');
          addStar(1);
          msg.textContent = 'أحسنت! هذا حرف ' + L[answer][1] + ' ⭐';
          setTimeout(startGame, 1200);
        } else {
          b.classList.add('no');
          msg.textContent = 'ليس هذا. حاول مرة أخرى، أو اضغط «اسمع مرة أخرى».';
        }
      };
    });
  }
  renderGrid();
  paintStars();
  show(0);
  if (gameBtn) gameBtn.onclick = startGame;
})();
