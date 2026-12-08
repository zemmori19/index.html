/* التقدير + شهادة التكريم/الامتياز في صفحة التلميذ — تُحمَّل بعد index.html */
(function () {
  var TEACHER_NAME = "كمال بلعمرية";
  var IMG_HONOR = "شهادة_تكريم.jpg";          // شهادة التكريم: من 10 إلى 16
  var IMG_EXCEL = "تصميم_بدون_عنوان.jpg";      // شهادة الامتياز: أكبر من 16 إلى 20
  var MIN_AVG = 10;                            // أقل معدل لاستحقاق شهادة
  var EXCEL_ABOVE = 16;                        // أكبر من هذا المعدل = امتياز
  // التقديرات: (أدنى معدل، التقدير) من الأعلى إلى الأدنى
  var GRADES = [[16.01, 'ممتاز'], [14, 'جيد جداً'], [12, 'جيد'], [10, 'مقبول'], [0, 'ضعيف']];

  var MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var TERMS = { 1: 'الأول', 2: 'الثاني', 3: 'الثالث' };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var f3 = function (n) { return String(Math.round(n * 1000) / 1000); };
  var $e = function (id) { return document.getElementById(id); };

  function estimate(avg) {
    var v = r2(avg);
    for (var i = 0; i < GRADES.length; i++) if (v >= GRADES[i][0]) return GRADES[i][1];
    return GRADES[GRADES.length - 1][1];
  }

  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap';
  document.head.appendChild(link);

  var css = document.createElement('style');
  css.textContent = [
    '@page cert{size:297mm 210mm;margin:0}',
    '.cert{page:cert;width:297mm;height:210mm;position:relative;overflow:hidden;background:#fff;color:#1b2333;break-after:page;font-family:Cairo,Tahoma,Arial,sans-serif;direction:rtl}',
    '.cert .bg{position:absolute;top:0;left:0;width:100%;height:100%}',
    '.cert div,.cert p{position:absolute;margin:0}',
    '.cert .q{top:346px;left:235px;width:655px;text-align:center;font-size:13px;color:#6b6f7a}',
    '.cert .h{top:369px;left:235px;width:655px;text-align:center;font-size:17px}',
    '.cert .nm{top:393px;left:235px;width:655px;text-align:center;font-size:17px;line-height:44px;white-space:nowrap}',
    '.cert .nm b{font-size:30px;color:#232a3d;margin-inline-start:8px}',
    '.cert .b{top:441px;left:235px;width:655px;text-align:center;font-size:16px;line-height:27px;text-wrap:balance}',
    '.cert .w{top:501px;left:235px;width:655px;text-align:center;font-size:16px}',
    '.cert .patch{left:775px;top:698px;width:190px;height:36px;background:#fff}',
    '.cert .dt{left:723px;top:702px;width:290px;text-align:center;font-size:19px;color:#1f2a44}',
    '.pv{width:100%;overflow:hidden;border:1px solid var(--bd);background:#fff;margin-top:10px}',
    '#certArea{display:none}',
    '@media print{body.pc main{display:none!important}body.pc #certArea{display:block}body.pc{background:#fff}}'
  ].join('\n');
  document.head.appendChild(css);

  var area = document.createElement('div');
  area.id = 'certArea';
  document.body.appendChild(area);

  // التقدير بجانب المعدل الفصلي
  var badge = document.createElement('span');
  badge.id = 'cbGrade';
  badge.style.cssText = 'font-weight:700;margin-inline-start:10px';
  $e('savg').parentElement.appendChild(badge);

  var box = document.createElement('div');
  box.className = 'card noprint hide';
  box.innerHTML =
    '<h2 id="cbTitle">🎓 شهادة</h2>' +
    '<p class="mu" id="cbMsg"></p>' +
    '<label for="cbG">أنا</label>' +
    '<select id="cbG"><option value="m">تلميذ</option><option value="f">تلميذة</option></select>' +
    '<div class="pv" id="cbBox"><div id="cbPv"></div></div>' +
    '<button class="p w" id="cbBtn">طباعة / حفظ الشهادة PDF</button>' +
    '<p class="mu">عند الطباعة اختر «حفظ كـ PDF» وتأكد من الاتجاه الأفقي.</p>';
  $e('sr').appendChild(box);

  var cur = null;

  function certHTML(c) {
    var f = c.female;
    var now = new Date(), y = now.getFullYear();
    var year = now.getMonth() >= 8 ? y + '-' + (y + 1) : (y - 1) + '-' + y;
    var date = now.getDate() + ' ' + MONTHS[now.getMonth()] + ' ' + y;
    var img = encodeURI(c.excellent ? IMG_EXCEL : IMG_HONOR);
    var what = c.subject ? 'في مادة ' + c.subject : 'في المعدل العام';
    return '<div class="cert">' +
      '<img class="bg" src="' + img + '" alt="">' +
      '<div class="patch"></div><div class="dt">' + esc(date) + '</div>' +
      '<p class="q">لكل مبدع إنجاز ولكل شكر قصيدة ولكل مقام مقال ولكل نجاح شكر وتقدير وثناء</p>' +
      '<p class="h">يسر الأستاذ “' + esc(TEACHER_NAME) + '” أن يهدي</p>' +
      '<p class="nm">' + (f ? 'للتلميذة' : 'للتلميذ') + ' : <b>' + esc(c.name) + '</b></p>' +
      '<p class="b">هذه الشهادة نظير ' + (f ? 'تميزها وتفوقها' : 'تميزه وتفوقه') + ' ' + esc(what) + ' بمعدل “' + f3(c.avg) + '” خلال الفصل ' + TERMS[c.term] + ' من العام الدراسي ' + year + '</p>' +
      '<p class="w">أتمنى ' + (f ? 'لكِ' : 'لك') + ' دوام التألق والنجاح في باقي المشوار الدراسي</p>' +
      '</div>';
  }

  function preview() {
    if (!cur) return;
    cur.female = $e('cbG').value === 'f';
    var b = $e('cbBox'), p = $e('cbPv');
    p.innerHTML = certHTML(cur);
    var s = b.clientWidth / 1123;
    p.style.width = '297mm';
    p.style.transformOrigin = 'top right';
    p.style.transform = 'scale(' + s + ')';
    b.style.height = Math.ceil(794 * s) + 'px';
  }

  function update() {
    var t = Number($e('st').value);
    var sw = 0, ss = 0, done = 0;
    SD.subjects.forEach(function (s) {
      var g = SD.grades.find(function (x) { return x.subject_id === s.id && x.term === t; });
      if (g && g.cc != null && g.hw != null && g.ex != null) {
        sw += s.coef; ss += ((g.cc + g.hw + g.ex * 2) / 4) * s.coef; done++;
      }
    });
    var avg = sw ? ss / sw : null;
    var complete = SD.subjects.length > 0 && done === SD.subjects.length;

    // التقدير أمام المعدل (لا يُعرض نهائياً إلا عند اكتمال نقاط كل المواد)
    if (avg == null) { badge.textContent = ''; }
    else if (!complete) { badge.textContent = '(النتيجة غير مكتملة)'; badge.style.color = 'var(--mu)'; }
    else { badge.textContent = '— ' + estimate(avg); badge.style.color = r2(avg) >= MIN_AVG ? 'var(--ok)' : 'var(--er)'; }

    // الشهادة
    var ok = complete && avg != null && r2(avg) >= MIN_AVG;
    box.classList.toggle('hide', !ok);
    if (ok) {
      var excellent = r2(avg) > EXCEL_ABOVE;
      cur = {
        name: SD.name, avg: avg, term: t, female: false, excellent: excellent,
        subject: SD.subjects.length === 1 ? SD.subjects[0].name : null
      };
      $e('cbTitle').textContent = excellent ? '🏅 شهادة امتياز' : '🎓 شهادة تكريم';
      $e('cbMsg').textContent = 'مبروك! معدلك في الفصل ' + TERMS[t] + ' هو ' + f3(avg) + ' من 20 (' + estimate(avg) + ')، وتستحق شهادة ' + (excellent ? 'امتياز' : 'تكريم') + '.';
      preview();
    } else cur = null;
  }

  var orig = window.renderS;
  window.renderS = function () { orig(); update(); };
  $e('st').onchange = window.renderS;
  $e('cbG').onchange = preview;

  $e('cbBtn').onclick = function () {
    if (!cur) return;
    area.innerHTML = certHTML(cur);
    document.body.classList.add('pc');
    var done = function () { document.body.classList.remove('pc'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    // انتظر تحميل صورة الخلفية قبل الطباعة
    var im = area.querySelector('img');
    var go = function () { setTimeout(function () { window.print(); }, 150); };
    if (im && !im.complete) { im.onload = go; im.onerror = go; } else go();
  };
})();
