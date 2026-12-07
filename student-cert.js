/* شهادة التكريم في صفحة التلميذ — تُحمَّل بعد index.html */
(function () {
  var TEACHER_NAME = "اسم الأستاذ"; //  كمال بلعمرية
  var MIN_AVG = 10;                   // أقل معدل لاستحقاق الشهادة
  var MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var TERMS = { 1: 'الأول', 2: 'الثاني', 3: 'الثالث' };
  var f3 = function (n) { return String(Math.round(n * 1000) / 1000); };

  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap';
  document.head.appendChild(link);

  var css = document.createElement('style');
  css.textContent = [
    '@page cert{size:297mm 210mm;margin:0}',
    '.cert{page:cert;width:297mm;height:210mm;position:relative;overflow:hidden;background:#fff;color:#1b2333;break-after:page;font-family:Cairo,Tahoma,Arial,sans-serif;direction:rtl}',
    '.cert div,.cert p{position:absolute;margin:0}',
    '.cert .tri1{top:0;right:0;width:100mm;height:64mm;background:#2c3038;clip-path:polygon(0 0,100% 0,100% 100%)}',
    '.cert .tri1b{top:0;right:0;width:100mm;height:64mm;background:#8d8f96;clip-path:polygon(60% 0,100% 0,100% 40%)}',
    '.cert .rib{top:0;right:34mm;width:30mm;height:76mm;background:#dcc7a3;clip-path:polygon(0 0,100% 0,100% 100%,50% 88%,0 100%)}',
    '.cert .seal{top:16.5mm;right:28.5mm;width:41mm;height:41mm;background:#e5b800;clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%);display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:12pt;line-height:1.3;padding:6mm;color:#2c3038}',
    '.cert .title{top:14mm;left:26mm;font-size:44pt;font-weight:700;color:#b9a27c;line-height:1.2}',
    '.cert .band{top:58mm;left:0;width:130mm;height:4mm;background:#eadfca}',
    '.cert .tri2{bottom:0;left:0;width:80mm;height:44mm;background:#3a3f4a;clip-path:polygon(0 0,0 100%,100% 100%)}',
    '.cert .tri3{bottom:0;left:0;width:48mm;height:26mm;background:#d9c3a0;clip-path:polygon(0 0,0 100%,100% 100%)}',
    '.cert .sym{bottom:12mm;right:14mm;width:38mm;height:38mm;border-radius:50%;background:#cf6b6b;color:#f6dcc0;font-size:44pt;font-weight:700;display:flex;align-items:center;justify-content:center}',
    '.cert .q{top:70mm;right:20mm;left:20mm;text-align:center;font-size:12.5pt;color:#555b6b}',
    '.cert .h{top:82mm;right:20mm;left:20mm;text-align:center;font-size:15pt}',
    '.cert .to{top:94mm;right:20mm;left:20mm;text-align:center;font-size:16pt}',
    '.cert .nm{top:104mm;right:20mm;left:20mm;text-align:center;font-size:30pt;font-weight:700;color:#232a3d;line-height:1.3}',
    '.cert .b{top:124mm;right:22mm;left:22mm;text-align:center;font-size:15pt;line-height:1.9;text-wrap:balance}',
    '.cert .w{top:150mm;right:20mm;left:20mm;text-align:center;font-size:15pt}',
    '.cert .dt{bottom:20mm;left:96mm;font-size:14pt}',
    '.cert .sc2{bottom:8mm;right:60mm;left:60mm;text-align:center;font-size:10.5pt;color:#7a8091}',
    '.pv{width:100%;overflow:hidden;border:1px solid var(--bd);background:#fff;margin-top:10px}',
    '#certArea{display:none}',
    '@media print{body.pc main{display:none!important}body.pc #certArea{display:block}body.pc{background:#fff}}'
  ].join('\n');
  document.head.appendChild(css);

  var area = document.createElement('div');
  area.id = 'certArea';
  document.body.appendChild(area);

  var box = document.createElement('div');
  box.className = 'card noprint hide';
  box.innerHTML =
    '<h2>🎓 شهادة تكريم</h2>' +
    '<p class="mu" id="cbMsg"></p>' +
    '<label for="cbG">أنا</label>' +
    '<select id="cbG"><option value="m">تلميذ</option><option value="f">تلميذة</option></select>' +
    '<div class="pv" id="cbBox"><div id="cbPv"></div></div>' +
    '<button class="p w" id="cbBtn">طباعة / حفظ الشهادة PDF</button>' +
    '<p class="mu">عند الطباعة اختر «حفظ كـ PDF» وتأكد من الاتجاه الأفقي.</p>';
  document.getElementById('sr').appendChild(box);

  var cur = null;

  function certHTML(c) {
    var f = c.female;
    var now = new Date(), y = now.getFullYear();
    var year = now.getMonth() >= 8 ? y + '-' + (y + 1) : (y - 1) + '-' + y;
    var date = now.getDate() + ' ' + MONTHS[now.getMonth()] + ' ' + y;
    return '<div class="cert">' +
      '<div class="tri1"></div><div class="tri1b"></div><div class="rib"></div>' +
      '<div class="seal">' + esc(TEACHER_NAME) + '</div>' +
      '<div class="title">شهادة امتياز</div><div class="band"></div>' +
      '<div class="tri2"></div><div class="tri3"></div><div class="sym">★</div>' +
      '<p class="q">لكل مبدع إنجاز ولكل شكر قصيدة ولكل مقام مقال ولكل نجاح شكر وتقدير وثناء</p>' +
      '<p class="h">يسر الأستاذ “' + esc(TEACHER_NAME) + '” أن يهدي</p>' +
      '<p class="to">' + (f ? 'للتلميذة' : 'للتلميذ') + ' :</p>' +
      '<p class="nm">' + esc(c.name) + '</p>' +
      '<p class="b">هذه الشهادة نظير ' + (f ? 'تميزها وتفوقها' : 'تميزه وتفوقه') + ' في المعدل العام بمعدل “' + f3(c.avg) + '” خلال الفصل ' + TERMS[c.term] + ' من العام الدراسي ' + year + '</p>' +
      '<p class="w">أتمنى ' + (f ? 'لكِ' : 'لك') + ' دوام التألق والنجاح في باقي المشوار الدراسي</p>' +
      '<div class="dt">' + date + '</div>' +
      '<p class="sc2">' + esc(SCHOOL_NAME) + '</p>' +
      '</div>';
  }

  function preview() {
    if (!cur) return;
    cur.female = document.getElementById('cbG').value === 'f';
    var b = document.getElementById('cbBox'), p = document.getElementById('cbPv');
    p.innerHTML = certHTML(cur);
    var s = b.clientWidth / 1123;
    p.style.width = '297mm';
    p.style.transformOrigin = 'top right';
    p.style.transform = 'scale(' + s + ')';
    b.style.height = Math.ceil(794 * s) + 'px';
  }

  function update() {
    var t = Number(document.getElementById('st').value);
    var sw = 0, ss = 0, done = 0;
    SD.subjects.forEach(function (s) {
      var g = SD.grades.find(function (x) { return x.subject_id === s.id && x.term === t; });
      if (g && g.cc != null && g.hw != null && g.ex != null) {
        sw += s.coef; ss += ((g.cc + g.hw + g.ex * 2) / 4) * s.coef; done++;
      }
    });
    var avg = sw ? ss / sw : null;
    // لا تظهر الشهادة إلا إذا اكتملت نقاط كل المواد وبلغ المعدل الحد المطلوب
    var ok = SD.subjects.length > 0 && done === SD.subjects.length && avg != null && avg >= MIN_AVG;
    box.classList.toggle('hide', !ok);
    if (ok) {
      cur = { name: SD.name, avg: avg, term: t, female: false };
      document.getElementById('cbMsg').textContent = 'مبروك! معدلك في الفصل ' + TERMS[t] + ' هو ' + f3(avg) + ' من 20، وتستحق شهادة تكريم.';
      preview();
    } else cur = null;
  }

  var orig = window.renderS;
  window.renderS = function () { orig(); update(); };
  document.getElementById('st').onchange = window.renderS;
  document.getElementById('cbG').onchange = preview;

  document.getElementById('cbBtn').onclick = function () {
    if (!cur) return;
    area.innerHTML = certHTML(cur);
    document.body.classList.add('pc');
    var done = function () { document.body.classList.remove('pc'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(function () { window.print(); }, 200);
  };
})();
