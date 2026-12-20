/* keep.js
   البناء الجديد اللي طلبه: ملف صغير، عادي، مقسّم أقسام، بيضيف اللي هو سمّاه بس، فوق تيل أودو
   الأصلي من غير أي تعديل فيه. بيتحمّل من الـbookmark اللي اسمه:
   POS Capture

   إزاي الملف منظّم، والقاعدة اللي مكتوب بيها:
     - قسم لكل ميزة، بترتيبه هو.
     - كل قسم مكتوب فوقه بالعربي: بيعمل إيه على شاشته، والمفتاح أو مفتاح التخزين اللي بيستخدمه.
     - مفيش قسم محتاج قسم تاني عشان يشتغل. لو شلت قسم، الباقي بيفضل شغال. الحاجة المشتركة
       الوحيدة هي القسم 0، وهي بس إزاي نوصل للتيل، مش ميزة.
     - كود عادي: أسماء حقيقية، تعليقات، مفيش تصغير ولا تشفير ولا إعادة تسمية.
     - تعليق العربي دايماً في سطر لوحده فوق الكود، ومش بيتحط في آخر سطر فيه كود، عشان الحروف
       العربية والإنجليزية ميتلخبطوش في العرض.

   الأقسام اللي في الملف دلوقتي:
     0. إزاي نوصل للتيل (مشترك، مش ميزة)
     1. سجل الميزات ومفاتيحها، واللوحة اللي بتفتح من زر صغير جنب رقم النسخة.
        كل ميزة تحت ليها مفتاح لوحدها، والمقفول معناه إن أثر الميزة اتشال فعلاً مش اتخفي.
        المفاتيح بتفتكر نفسها: القسم اللي بيتقفل مابيتحمّلش خالص في أي كليك بعده، والقسم اللي
        لسه ما اتجرّبش ممكن يبدأ مقفول من الأصل (startsOff). مفيش مفتاح رئيسي: الـbookmark هو التشغيل.
     2. البحث بتاعنا: بحث بالبادئة بالاسم والكود والباركود، والتابات التلاتة
        (الكل / أصناف فيها رصيد / أصناف بدون رصيد)، والمؤشر جوه خانة البحث أول ما الشاشة تفتح.
     3. رقم النسخة تحت اللوجو.
     4. إجمالي الشيفت.
     5. زر التحديث: أيقونة تجيب الأصناف من السيرفر من غير إعادة تحميل.
     6. تغيير طريقة الدفع في شاشة فواتير الاسترداد.
     7. منع نافذة الطباعة التلقائية بعد الحفظ.
     8. المرتجع بالوحدات في شاشة مرتجع الطلبات.
     9. منع رسالة الخطأ عند فتح شاشة البيع (حارس برامج الولاء).
    10. سطر المرتجع الأحمر تحت الإجمالي في شاشة الاسترداد.
    11. الخصم والسعر الأصلي على سطر الصنف، وفي شاشة الاسترداد.
    12. المرتجع من غير طريقة دفع محددة.
    13. تفصيل الكمية تحت الكمية الفعلية.
    14. أثر تغيير طريقة الدفع على الفاتورة في الباك إند.
    15. سطر «طريقة الدفع اتغيرت» تحت شريط تغيير طريقة الدفع في شاشة المرتجع.
     16. زر العرض كقائمة بدل المربعات.
     17. علامة «!» الحمرا على الأصناف اللي رصيدها صفر.
     18. علامة «!» الرمادية على كل صنف: رصيد الفروع التانية، بتتفتح بالدوس.
     19. إصلاح مرجع سطر المرتجع عند الحفظ: تحويل «pos.order.line(N,)» لرقم قبل ما الطلب يخرج.
     20. تاريخ الطلب وإرسال الطلب: End و Enter على تيل الإرسال، و F2 و P على تيل الاستقبال،
         والتاب اللي «تاريخ الطلب» بيفتح عليه بعد كده.
     21. كاش «تاريخ الطلب»: الشاشة بتفتح من الذاكرة فوراً بدل ما تستنى السيرفر ~1.8 ثانية،
         وبعدها تحديث صامت في الخلفية (مفتاح hist.cache).
     22. كاش الإرسال: مايتسجلش طلب فاضي في unpaid_orders، وأي مدخل فاضي قديم بيتشال عند التحميل (كان بيخلي التل مايفتحش بعد reload).
     23. النافذة الفاضية اللي مالهاش كلام ولا زراير مابتقفلش الاختصارات.
     24. الدوسة بالماوس على «دفع» بتسجّل عدد المسودات زي P، فبعد الإيصال وEnter على «أمر جديد» بيرجع للمسودة.
     25. الرجوع للمسودة بعد «أمر جديد»: مانسيبش الشاشة قبل ما البيانات تتحمّل، ولو التيل ألغى فتح الشاشة بندوس الزرار نفسه.

   رقم النسخة: 1.9.99 — إشعار «باقي كام» مايفضلش معلّق لما السويتش يبقى مقفول (كان ممكن يطلع إشعار قديم بعدين). إصلاح 1.9.98 — إشعار «باقي كام» اللي كان بيضيع لو الرجوع بعد الحفظ جه في آخر
   عمر الواتش (الواتش القديم كان بيقفل بعد الطلب بلحظة). كل مفتاح فيه لوحده. المفاتيح اللي اتجرّبت بتشتغل من
   أول كليك، واللي لسه ما اتجرّبتش (hist.draft و hist.pay و hist.back و hist.all) بتتحمّل
   مقفولة من أول كليك لحد ما تتفتح من اللوحة بنفسها، عشان مايقدروش يعملوا حاجة على التيل قبل
   ما نشوفهم شغالين. مفيش مفتاح رئيسي: الـbookmark هو التشغيل، وتحديث الصفحة هو الإطفاء الحقيقي.
*/
(function () {
  'use strict';

  /* =====================================================================================
     القسم 0 — إزاي نوصل للتيل. مش ميزة؛ كل الأقسام التانية بتقرا من هنا.
     ===================================================================================== */
  var KEEP = window.__posxKeep || (window.__posxKeep = {});

  KEEP.pos = function () {
    try { return window.posmodel || null; } catch (e) { return null; }
  };

  KEEP.order = function () {
    try {
      var p = KEEP.pos();
      return p && p.get_order ? p.get_order() : null;
    } catch (e) { return null; }
  };

  /* قاعدة بيانات الأصناف بتاعة التيل ماسكة على pos model. الطريقتين الأقدم بيتجربوا بس لو
     دي مش موجودة، لأنها على بناء الصيدلية دي موجودة دايماً. */
  KEEP.db = function () {
    try {
      var p = KEEP.pos();
      if (p && p.db && p.db.product_by_id && p.db.product_by_category_id) return p.db;
    } catch (e) {}
    try {
      var apps = window.owl && window.owl.App && window.owl.App.apps;
      var found = null;
      if (apps) apps.forEach(function (a) {
        try {
          var env = a.env || (a.root && a.root.component && a.root.component.env);
          if (env && env.pos && env.pos.db && env.pos.db.product_by_id) found = env.pos.db;
        } catch (e) {}
      });
      return found;
    } catch (e) { return null; }
  };

  /* =====================================================================================
     القسم 1 — الـregistry ومفاتيحه.

     على شاشته: مفيش حاجة لوحده. ده السجل اللي كل ميزة بتسجّل نفسها فيه، وهو اللي بيسمح إن أي
     ميزة تحت تتقفل وتسيب التيل زي ما كان بالظبط. المداخل اللي بتروح لنفس المكان بتاخد نفس
     المجموعة، عشان القائمة تعرض عنوان واحد وتحته الخيارات، وكل خيار بمفتاحه.

     شكل المدخل، ست خانات (الخانة الأخيرة اختيارية):
       name       اسم ثابت للميزة، مثال:
                  search.tabs
       group      العنوان اللي بيقعد تحته، مثال:
                  search
       label      اللي بيقراه على الشاشة
       install    بيشغّل الميزة، ولازم يكون آمن لو اتنفّذ مرتين
       remove     بيقفلها، ولازم يشيل كل حاجة عملها التشغيل، عشان التيل يتصرف كأن الميزة ما كانتش
       startsOff  اختياري: الميزة بتبدأ مقفولة، واللي على التيل بيفتحها بنفسه من اللوحة. بيتحط
                  على الميزة اللي لسه ما اتجرّبتش على تيل حقيقي، فمابتحمّلش خالص من أول كليك.

     المقفول حقيقي: الإطفاء بيرجّع دالة أودو الأصلية، وبيشيل عناصر الصفحة اللي حطّها الملف ده،
     وبيوقف كل مؤقت شغّله. مفيش حاجة هنا شكلية.
     ===================================================================================== */
  if (KEEP.installed) return;            // same page, second click: do nothing at all
  KEEP.installed = true;

  KEEP.entries = [];
  KEEP.register = function (entry) {
    entry.on = false;
    KEEP.entries.push(entry);
    return entry;
  };
  function findEntry(name) {
    for (var i = 0; i < KEEP.entries.length; i++) {
      if (KEEP.entries[i].name === name) return KEEP.entries[i];
    }
    return null;
  }

  /* ---- المفاتيح بتفتكر نفسها ----
     اختيار كل قسم متخزن في المتصفح تحت مفتاح واحد: 'on' لو اللي على التيل فتحه، و'off' لو قفله.
     القسم اللي محدش لمسه مالهوش علامة، فبيعمل على حالته الأصلية: اللي مكتوب عليه startsOff بيبدأ
     مقفول، والباقي بيبدأ مفتوح. اختيار اليد بيغلب الأصل، فاللي اتقفل مابيتحمّلش خالص في أي كليك
     جديد - مش بيتحمّل ويتخبى. ده اللي بيخلي المفتاح مفتاح بجد. */
  var STORE_KEY = 'posxkeep.v1';
  function storedAll() {
    try { var raw = localStorage.getItem(STORE_KEY); return raw ? (JSON.parse(raw) || {}) : {}; }
    catch (e) { return {}; }
  }
  function storedState(name) {
    try {
      var v = storedAll()[name];
      return v === 'on' || v === 'off' ? v : '';
    } catch (e) { return ''; }
  }
  function storeSet(name, state) {
    try {
      var m = storedAll();
      if (state === 'on' || state === 'off') m[name] = state; else delete m[name];
      localStorage.setItem(STORE_KEY, JSON.stringify(m));
    } catch (e) {}
  }

  /* قسم بيسيب المكان بنفسه لأن نسخة تانية من نفس الحاجة موجودة على الصفحة. بنسجّل السبب عشان
     يبان في اللوحة، وبنحط علامة على الصفحة عشان يبان من غير ما حد يفتح حاجة. */
  KEEP.standdowns = {};
  KEEP.standdown = function (name, why) {
    KEEP.standdowns[name] = why || '';
    try { document.documentElement.setAttribute('data-posx-keep-standdown', name); } catch (e) {}
  };

  /* قسم ساب المكان بنفسه في الصفحة دي (مش مفتاح مقفول): بيشيل أثره دلوقتي، وبيبان مقفول في
     اللوحة، لكن مابيتخزنش - فالكليك الجاي بيرجع طبيعي. */
  KEEP.standdownOff = function (name, why) {
    var e = findEntry(name);
    if (e && e.on) { try { e.remove(); } catch (err) {} e.on = false; }
    KEEP.standdown(name, why);
  };

  /* التشغيل نفسه، من غير ما يسجّل اختيار: بيتنادى من الاتنين اللي تحت. */
  function turnOn(e) {
    if (!e || e.on) return false;
    try { e.install(); } catch (err) { return false; }
    e.on = true;
    try { document.documentElement.setAttribute('data-posx-keep', 'on'); } catch (err) {}
    return true;
  }
  /* دوسة بإيد: بتشغّل وبتسجّل الاختيار عشان يفضل في الكليك اللي بعده. */
  KEEP.install = function (name) {
    if (!turnOn(findEntry(name))) return false;
    storeSet(name, 'on');
    return true;
  };
  /* اللي بيتنادى وقت فتح الصفحة: المقفول مابيتحمّلش خالص، واللي ليه startsOff ومحدش فتحه
     مابيتحمّلش كمان. أي اختيار متخزن بيغلب الأصل في الحالتين، ومابنكتبش حاجة على التيل هنا. */
  KEEP.apply = function (name) {
    var e = findEntry(name);
    if (!e) return false;
    var state = storedState(name);
    if (state === 'off') return false;
    if (state === '' && e.startsOff) return false;
    return turnOn(e);
  };
  KEEP.remove = function (name) {
    var e = findEntry(name);
    if (!e) return false;
    storeSet(name, 'off');
    if (!e.on) return false;
    try { e.remove(); } catch (err) {}
    e.on = false;
    /* لما كل المفاتيح تتقفل، علامة الملف على الصفحة تتشال كمان، عشان الصفحة ترجع زي ما كانت */
    var anyOn = false;
    for (var i = 0; i < KEEP.entries.length; i++) { if (KEEP.entries[i].on) { anyOn = true; break; } }
    if (!anyOn) {
      try { document.documentElement.removeAttribute('data-posx-keep'); } catch (err) {}
    }
    return true;
  };
  KEEP.isOn = function (name) {
    var e = findEntry(name);
    return !!(e && e.on);
  };
  KEEP.group = function (group) {
    var out = [];
    for (var i = 0; i < KEEP.entries.length; i++) {
      if (KEEP.entries[i].group === group) out.push(KEEP.entries[i].name);
    }
    return out;
  };
  /* عنوان كامل يتقفل أو يتفتح، وكل خيار جواه يمشي وراه */
  KEEP.installGroup = function (group) {
    var names = KEEP.group(group);
    for (var i = 0; i < names.length; i++) KEEP.install(names[i]);
  };
  KEEP.removeGroup = function (group) {
    var names = KEEP.group(group);
    for (var i = 0; i < names.length; i++) KEEP.remove(names[i]);
  };

  /* مفيش مفتاح رئيسي بقصد: كليك الـbookmark بيشغّل الأقسام اللي مفتاحها مفتوح، والقسم المقفول
     مابيتحمّلش خالص. refresh للصفحة بيرجّعها زي ما كانت، ومفيش فيها أي حاجة من الملف ده. */
  window.__posxKeepSwitch = {
    install: KEEP.install,
    apply: KEEP.apply,
    remove: KEEP.remove,
    group: KEEP.group,
    standdown: KEEP.standdown,
    standdowns: KEEP.standdowns,
    list: function () {
      var out = {};
      for (var i = 0; i < KEEP.entries.length; i++) {
        out[KEEP.entries[i].name] = {
          on: KEEP.entries[i].on,
          group: KEEP.entries[i].group,
          label: KEEP.entries[i].label,
          startsOff: !!KEEP.entries[i].startsOff
        };
      }
      return out;
    }
  };
  try { document.documentElement.setAttribute('data-posx-keep', 'on'); } catch (e) {}

  /* =====================================================================================
     اللوحة — الوش اللي بيشوفه منه المفاتيح.

     على شاشته: زر صغير (ترس) جانب رقم النسخة تحت اللوجو. بيدوس عليه فتفتح لوحة صغيرة فيها كل
     قسم ومفتاحه، والمقفول بيبان مقفول. اللوحة بتتبني وقت ما تفتح وبتتشال لما تتقفل، فمفيش
     حاجة زيادة على شاشة البيع وهو مش محتاجها. Esc أو علامة × بتقفلها.

     المفتاح بيعمل حاجتين في نفس اللحظة: بيشيل أثر القسم من الصفحة دلوقتي، وبيتخزن مقفول عشان
     القسم ده مابيتحمّلش خالص في الكليك الجاي.

     مفيش مؤقت بيفضل شغال: الملف بيحاول يلاقي الشريط العلوي 40 مرة كل نص ثانية (20 ثانية)، وبعدها
     بيبطّل. وزر واحد صغير على الشاشة، مش أكتر.
     ===================================================================================== */
  (function switchesPanel() {
    var GROUP_LABEL = {
      search: '\u0627\u0644\u0628\u062d\u062b',
      display: '\u0627\u0644\u0634\u0627\u0634\u0629',
      header: '\u0627\u0644\u0634\u0631\u064a\u0637 \u0627\u0644\u0639\u0644\u0648\u064a',
      refund: '\u0627\u0644\u0627\u0633\u062a\u0631\u062f\u0627\u062f',
      print: '\u0627\u0644\u0637\u0628\u0627\u0639\u0629',
      loyalty: '\u0627\u0644\u0648\u0644\u0627\u0621',
      history: '\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628 \u0648\u0627\u0644\u0625\u0631\u0633\u0627\u0644',
      send: '\u0627\u0644\u0625\u0631\u0633\u0627\u0644',
      close: '\u0625\u063a\u0644\u0627\u0642 ا\u0644جلسة'
    };
    /* كل شكل اللوحة في مكان واحد، بنفس ألوان أدوات التيل، ومفيش ستايل مكرر على العناصر */
    var CSS = [
      /* الزر بيبان: مربع أبيض صريح بحد رقيق بلون الشريط، ومساحة دوس 19px. قبل كده كان 15px بلون
         فاتح وشفافية 70% على شريط أزرق، فكان بيضيع جانب رقم النسخة. */
      /* الزر قاعد جوه عنصر رقم النسخة نفسه، ملزوق على شماله: بيتحرك معاه أوتوماتيك، ومحتاجش
         أي حساب مكان ولا أي مؤقت. عنصر الرقم ممنوع من الدوس، فالزر بيفتح الدوس لنفسه. */
      '#__posxKeepBtn{flex:0 0 auto;width:16px;height:16px;padding:0;margin:0;',
      'border:0;background:transparent;pointer-events:auto;',
      'color:#d7e6f0;font:400 13px/16px Tahoma,Arial,sans-serif;text-align:center;cursor:pointer;',
      'opacity:.85}',
      '#__posxKeepBtn:hover{opacity:1;color:#fff}',
      '#__posxKeepPanel{position:fixed;top:46px;right:8px;width:300px;max-height:70vh;overflow:auto;direction:rtl;',
      'background:#f5f5f5;border:1px solid #e0e0e0;box-shadow:0 6px 18px rgba(0,0,0,.25);',
      'font:12px Roboto,Tahoma,Arial,sans-serif;color:#4a4f59;z-index:100000}',
      '#__posxKeepPanel .pk-head{display:flex;align-items:center;gap:8px;background:#317faf;color:#fff;padding:8px 12px}',
      '#__posxKeepPanel .pk-t{flex:1;font-size:13px;font-weight:700;text-align:right}',
      '#__posxKeepPanel .pk-v{font-size:10.5px;font-weight:600;color:#e0e0e0}',
      '#__posxKeepPanel .pk-x{border:0;background:transparent;color:#fff;font:700 16px/16px Tahoma;cursor:pointer;padding:0 2px}',
      '#__posxKeepPanel .pk-g{padding:6px 12px 4px;background:#f5f5f5;text-align:right;',
      'font:600 10.5px Tahoma,Arial,sans-serif;color:#80848f}',
      '#__posxKeepPanel .pk-r{position:relative;display:flex;align-items:center;gap:10px;background:#fff;',
      'border-bottom:1px solid #e0e0e0;padding:8px 12px;cursor:pointer}',
      '#__posxKeepPanel .pk-r.on::after{content:"";position:absolute;right:0;top:0;bottom:0;width:3px;background:#317faf}',
      '#__posxKeepPanel .pk-lw{flex:1;min-width:0;text-align:right}',
      '#__posxKeepPanel .pk-l{font:600 12.5px Roboto,Tahoma,Arial,sans-serif;color:#80848f}',
      '#__posxKeepPanel .pk-n{margin-top:2px;font:400 10px Tahoma,Arial,sans-serif;line-height:1.45;color:#9aa3ad}',
      '#__posxKeepPanel .pk-r.on .pk-l{color:#414141}',
      '#__posxKeepPanel .pk-s{position:relative;flex:0 0 auto;width:32px;height:18px;background:#e0e0e0}',
      '#__posxKeepPanel .pk-s i{position:absolute;top:2px;right:2px;width:14px;height:14px;background:#fff}',
      '#__posxKeepPanel .pk-r.on .pk-s{background:#317faf}',
      '#__posxKeepPanel .pk-r.on .pk-s i{right:16px}',
      '#__posxKeepPanel .pk-sd{background:#fff;border-bottom:1px solid #e0e0e0;padding:8px 12px;',
      'font-size:11px;line-height:1.5;color:#8a5a00;text-align:right}',
      '#__posxKeepPanel .pk-f{padding:8px 12px;font-size:10.5px;line-height:1.55;color:#80848f;text-align:right}'
    ].join('');

    var btn = null, tries = 0, okCount = 0, timer = null, box = null, listening = false, css = null;

    function addCss() {
      if (css) return;
      try {
        css = document.createElement('style');
        css.id = '__posxKeepCss';
        css.textContent = CSS;
        (document.head || document.documentElement).appendChild(css);
      } catch (e) { css = null; }
    }

    function place() {
      try {
        /* المرجع الوحيد: عنصر رقم النسخة اللي تحت اللوجو. بنحط الزر جواه، فمكانه هو مكان
           الرقم بالظبط، ولو الرقم اتحرك الزر بيتحرك معاه. مفيش رجوع لطرف الشريط. */
        var ver = document.getElementById('__posxKeepVer');
        if (!ver) return false;
        if (!btn) {
          btn = document.createElement('button');
          btn.id = '__posxKeepBtn';
          btn.type = 'button';
          btn.title = '\u0627\u0644\u0623\u062f\u0648\u0627\u062a';
          btn.textContent = '\u2699';
          btn.addEventListener('click', function (ev) {
            ev.preventDefault(); ev.stopPropagation(); toggle();
          });
        }
        /* الزر أول عنصر في الصف، قبل رقم النسخة: ملزوق فيه ووسط الصندوق معاه */
        if (btn.parentNode !== ver || ver.firstChild !== btn) ver.insertBefore(btn, ver.firstChild);
        return true;
      } catch (e) { return false; }
    }
    /* نفس أسلوب رقم النسخة: بنحاول كل ثانية لحد ما ينزل، وبعدها المؤقت بيقف. الشريط هنا بياخد
       40-60 ثانية، فمحاولة محدودة بـ20 ثانية كانت بتخلص قبل ما الشريط يظهر. سقف أمان 120 محاولة
       (دقيقتين) عشان مفيش مؤقت يفضل شغال على التيل للأبد. */
    function waitForTop() {
      timer = null;
      var ok = place();
      tries++;
      if (ok) okCount++;
      if (tries >= 120) return;
      /* بعد ما الزر يظهر بنعيد القياس 8 ثواني كمان كل ثانية: رقم النسخة بياخد لحظة لحد ما
         يستقر مكانه، والقياس قبل كده بيطلع بمكان غلط. بعد كده المؤقت بيقف خالص. */
      if (ok && okCount > 8) return;
      timer = setTimeout(waitForTop, 1000);
    }

    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }
    function row(entry) {
      var r = el('div', entry.on ? 'pk-r on' : 'pk-r');
      var lw = el('div', 'pk-lw');
      lw.appendChild(el('div', 'pk-l', entry.label));
      if (entry.note) lw.appendChild(el('div', 'pk-n', entry.note));
      r.appendChild(lw);
      var sw = el('span', 'pk-s');
      sw.appendChild(document.createElement('i'));
      r.appendChild(sw);
      r.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        if (entry.on) KEEP.remove(entry.name); else KEEP.install(entry.name);
        render();
      });
      return r;
    }
    function render() {
      var body = box && box.querySelector('.pk-body');
      if (!body) return;
      body.textContent = '';
      var names = Object.keys(KEEP.standdowns || {});
      for (var i = 0; i < names.length; i++) body.appendChild(el('div', 'pk-sd', KEEP.standdowns[names[i]]));
      var order = [], seen = {};
      for (var j = 0; j < KEEP.entries.length; j++) {
        var g = KEEP.entries[j].group || '';
        if (!seen[g]) { seen[g] = 1; order.push(g); }
      }
      for (var k = 0; k < order.length; k++) {
        body.appendChild(el('div', 'pk-g', GROUP_LABEL[order[k]] || order[k]));
        for (var m = 0; m < KEEP.entries.length; m++) {
          if ((KEEP.entries[m].group || '') === order[k]) body.appendChild(row(KEEP.entries[m]));
        }
      }
      body.appendChild(el('div', 'pk-f',
        '\u0627\u0644\u0645\u0642\u0641\u0648\u0644 \u0645\u0627\u0628\u064a\u062a\u062d\u0645\u0651\u0644\u0634 \u062e\u0627\u0644\u0635 \u0644\u0645\u0627 \u062a\u0641\u062a\u062d \u0627\u0644\u0635\u0641\u062d\u0629 \u062a\u0627\u0646\u064a.'));
    }
    function onKey(ev) {
      if (ev && (ev.key === 'Escape' || ev.key === 'Esc')) { ev.stopPropagation(); closePanel(); }
    }
    function openPanel() {
      if (box) return;
      box = el('div');
      box.id = '__posxKeepPanel';
      var head = el('div', 'pk-head');
      head.appendChild(el('b', 'pk-t', '\u0627\u0644\u0623\u062f\u0648\u0627\u062a'));
      head.appendChild(el('span', 'pk-v', KEEP.version || ''));
      var x = el('button', 'pk-x', '\u00d7');
      x.type = 'button';
      x.setAttribute('aria-label', '\u0625\u063a\u0644\u0627\u0642');
      x.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); closePanel(); });
      head.appendChild(x);
      box.appendChild(head);
      box.appendChild(el('div', 'pk-body'));
      document.body.appendChild(box);
      render();
      if (!listening) { document.addEventListener('keydown', onKey, true); listening = true; }
    }
    function closePanel() {
      if (listening) { document.removeEventListener('keydown', onKey, true); listening = false; }
      try { if (box && box.parentNode) box.parentNode.removeChild(box); } catch (e) {}
      box = null;
    }
    function toggle() { if (box) closePanel(); else openPanel(); }

    window.__posxKeepPanel = { open: openPanel, close: closePanel, isOpen: function () { return !!box; } };
    addCss();
    waitForTop();
  })();

  /* =====================================================================================
     القسم 2 — البحث بتاعنا.

     على شاشته: يكتب في خانة البحث فتظهر الأصناف اللي اسمها يبدأ باللي كتبه، وكمان اللي يطابق
     كود أو باركود. والتابات التلاتة فوق القائمة تبدّل بين الكل، والأصناف اللي فيها رصيد، واللي
     بدون رصيد. والمؤشر بيكون جوه خانة البحث أول ما شاشة البيع تفتح.

     بيستخدم مفتاح تخزين في المتصفح اسمه:
       posx-stock-mode
     وده بيتخزن فيه التاب اللي اختاره آخر مرة. مفيش سويتش ومفيش اختصار. لو شلت القسم ده كله،
     التيل بيرجع يبحث بطريقته.
     ===================================================================================== */
  (function search() {

    /* ---- النصوص: نفس التطبيع اللي بحث التيل بيستخدمه، عشان الاسم العربي المكتوب من غير همزة
       يطابق. ولاحقة العلبة أو الشريط أو الحبة في آخر الاسم بتتشال قبل المطابقة، عشان ميعطلوش
       البحث. */
    function normalize(s) {
      s = String(s || '');
      if (!/[^\x00-\x7F]/.test(s)) return s.toLowerCase().replace(/\s+/g, ' ').trim();
      try { s = s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g, ''); } catch (e) {}
      s = s.replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647');
      return s.toLowerCase().replace(/\s+/g, ' ').trim();
    }
    function stripPackWords(s) {
      return s.replace(/(^|[^a-z0-9])(box|unit|pill)(?![a-z0-9])/g, '$1').replace(/\(\s*\)/g, '').replace(/\s+/g, ' ').trim();
    }
    function nameOf(p) {
      return String(p.display_name || p.name || '').replace(/^\s*\[[^\]]*\]\s*/, '');
    }
    /* كاش الاسم المطبّع والأكواد: الحساب بيتعمل مرة واحدة لكل صنف بدل كل حرف، عشان البحث
       مايبقاش فيه شغل تقيل مع كل ضغطة زرار. بيتحدّث لو الاسم أو الكود اتغير. */
    var normCache = {};
    function normNameOf(p) {
      var id = p.id, raw = nameOf(p), c = normCache[id];
      if (c && c.r === raw) return c.v;
      var v = stripPackWords(normalize(raw));
      normCache[id] = { r: raw, v: v };
      return v;
    }
    var codeCache = {};
    function codesOf(p) {
      var id = p.id, c = codeCache[id];
      if (c && c.dc === p.default_code && c.bc === p.barcode) return c;
      c = { dc: p.default_code, bc: p.barcode,
            d: String(p.default_code || '').toLowerCase(),
            b: String(p.barcode || '').toLowerCase() };
      codeCache[id] = c;
      return c;
    }

    /* ---- الاستعلام: كلمات مفصولة بـ* أو %، والنجمة في الأول معناها "في أي مكان في الاسم". */
    function parseQuery(q) {
      q = stripPackWords(normalize(q));
      if (!q || q.replace(/[*%]/g, '') === '') return null;
      return { parts: q.split(/[*%]/).filter(Boolean), anywhere: /^[*%]/.test(q), raw: q };
    }
    function nameMatches(name, q) {
      var parts = q.parts, pos;
      if (q.anywhere) {
        pos = name.indexOf(parts[0]);
        if (pos < 0) return false;
      } else {
        if (name.indexOf(parts[0]) !== 0) return false;
        pos = 0;
      }
      pos += parts[0].length;
      for (var i = 1; i < parts.length; i++) {
        var at = name.indexOf(parts[i], pos);
        if (at < 0) return false;
        pos = at + parts[i].length;
      }
      return true;
    }
    function codeMatches(p, q) {
      if (q.anywhere || q.parts.length !== 1) return false;
      var t = q.parts[0];
      if (!t || /\s/.test(t)) return false;
      var cc = codesOf(p);
      var dc = cc.d;
      var bc = cc.b;
      if (dc && dc.indexOf(t) === 0) return true;
      if (bc && bc.indexOf(t) === 0) return true;
      var extra = p.multi_barcodes ? String(p.multi_barcodes).toLowerCase().split('|') : null;
      if (extra) for (var i = 0; i < extra.length; i++) {
        if (extra[i] && extra[i].trim().indexOf(t) === 0) return true;
      }
      return false;
    }

    /* ---- الرصيد: نفس الرقم اللي التيل بيعرضه على الكارت. الحقل الأول تحت هو اللي بيطابق اللي
       بيشوفه، والتاني ممكن يقرا صفر على الأصناف اللي باللوطات:
         total_available_quantity
         qty_available */
    function stockOf(p) {
      var q;
      try { q = p.total_available_quantity; } catch (e) {}
      if (typeof q !== 'number' || isNaN(q)) { try { q = p.qty_available; } catch (e) {} }
      return (typeof q === 'number' && !isNaN(q)) ? q : null;
    }
    function templateOf(p) {
      var t = p.product_tmpl_id;
      return Array.isArray(t) ? t[0] : t;
    }
    /* الصنف اللي مالوش رصيد بيدخل تحت "فيها رصيد" لو شقيق من نفس القالب عنده رصيد — كده التيل
       بيبيع علبة من كارت الوحدة.
       The answer is worked out once for the whole catalogue and reused until the tab changes or
       the list is redrawn, because asking it per product made the first switch of the tab take
       about 1.6 seconds on his catalogue. */
    var templateStock = null, templateStockAt = 0;
    function buildTemplateStock(db) {
      var m = {};
      var ids = db.product_by_category_id[0] || [];
      for (var i = 0; i < ids.length; i++) {
        var p = db.product_by_id[ids[i]];
        if (!p) continue;
        var t = templateOf(p);
        if (t == null) continue;
        var q = stockOf(p);
        if (q !== null && q > 0) m[t] = true;
        else if (!(t in m)) m[t] = false;
      }
      templateStock = m;
      templateStockAt = Date.now();
      return m;
    }
    function siblingHasStock(db, p) {
      var t = templateOf(p);
      if (t == null) return false;
      var m = (templateStock && Date.now() - templateStockAt < 5000) ? templateStock : buildTemplateStock(db);
      return m[t] === true;
    }

    /* ---- التابات التلاتة. */
    var MODES = [
      ['all', '\u0627\u0644\u0643\u0644'],
      ['in', '\u0623\u0635\u0646\u0627\u0641 \u0641\u064A\u0647\u0627 \u0631\u0635\u064A\u062F'],
      ['out', '\u0623\u0635\u0646\u0627\u0641 \u0628\u062F\u0648\u0646 \u0631\u0635\u064A\u062F']
    ];
    var MODE_KEY = 'posx-stock-mode';
    function mode() {
      try { return localStorage.getItem(MODE_KEY) || 'all'; } catch (e) { return 'all'; }
    }
    function setMode(m) {
      /* الرصيد مابيتغيّرش لما الكاشير يدوس تاب، فمفيش سبب نرمي خريطة الرصيد ونبنيها تاني كل
         دوسة - ده اللي كان بيخلي «أصناف فيها رصيد» تتقل نص ثانية عن التانيتين. */
      /* بنفتكر مكانه قبل إعادة الرسم: الصنف اللي الإطار عليه، وموضع التمرير. */
      var keepId = (KEEP.gridSel && KEEP.gridSel()) || null;
      var sc0 = (KEEP.listScroller && KEEP.listScroller()) || null;
      var keepTop = sc0 ? sc0.scrollTop : null;
      try { localStorage.setItem(MODE_KEY, m); } catch (e) {}
      window.__posxStockMode = m;
      try { armRows(); } catch (e) {}
      try { pinColumns(true); } catch (e) {}
      paintTabs();                       /* اللون الأول، قبل أي شغل تقيل */
      requestAnimationFrame(function () {
        rerender();
        /* بعد الرسم: الإطار يرجع على نفس الصنف لو لسه في التاب الجديد، وإلا التمرير يفضل مكانه */
        setTimeout(function () {
          try {
            if (keepId && KEEP.gridSelect && KEEP.gridSelect(keepId)) return;
            if (keepTop !== null) {
              var sc1 = (KEEP.listScroller && KEEP.listScroller()) || null;
              if (sc1 && Math.abs(sc1.scrollTop - keepTop) > 1) sc1.scrollTop = keepTop;
            }
          } catch (e) {}
        }, 60);
        setTimeout(function () { try { pinColumns(false); } catch (e) {} }, 120);
        setTimeout(function () { try { pinColumns(false); } catch (e) {} }, 450);
        setTimeout(function () { try { pinColumns(false); } catch (e) {} }, 1100);
        /* القائمة اتغيّرت: نثبّت الأعمدة تاني على رسم التيل الطبيعي لما نبقى على «الكل» */
        /* العروض بتتقاس مرة واحدة في عمر الصفحة، وبعد كده بتتطبّق زي ما هي. إعادة القياس كل
           مرة كانت بتطلّع رقم مختلف شوية (خطوط تفصيل الكمية بتظهر بعد الرسم)، والأعمدة تتحرك
           تاني - وده بالظبط اللي بنمنعه. */
      });
    }
    /* التل نفسه بيعتبر الخدمة والأصناف غير المخزّنة متاحة دايماً
       (hide_out_of_stock_products بيستثني type in ['service','consu'])، فبنعمل زيه. */
    function alwaysAvailable(p) {
      try { return !!(p && (p.type === 'service' || p.type === 'consu')); } catch (e) { return false; }
    }
    /* صنف «فيها رصيد»: رقمه > 0، أو خدمة/غير مخزّن، أو رقمه مش موجود خالص (مابنخفيهوش)،
       أو أخوه من نفس القالب عنده رصيد (العلبة/الشريط). غير كده = «بدون رصيد». */
    function isInStock(db, p) {
      if (alwaysAvailable(p)) return true;
      var q = stockOf(p);
      if (q === null) return true;
      if (q > 0) return true;
      try { return siblingHasStock(db, p); } catch (e) { return false; }
    }
    function passesMode(db, p, m) {
      if (m === 'all') return true;
      var ok = isInStock(db, p);
      return (m === 'in') ? ok : !ok;
    }

    /* ---- البحث نفسه: التيل بينادي ده لكل تصنيف ولكل استعلام. */
    var cache = { key: null, value: null };
    /* البحث المكتوب: الاسم المطبّع والكود بيتحسبوا مرة واحدة لكل صنف ويتخزنوا (normNameOf /
       codesOf)، فالشغلة الوحيدة مع كل ضغطة حرف هي مقارنة نصوص قصيرة على الكاش - زي ما التيل
       نفسه بيعمل بالظبط. مفيش أي شغل على الرصيد ولا على التابات هنا: التابات بتتفلتر على الصفوف
       اللي اتعرشت بعد الرسم. */
    function ourSearch(categoryId, query) {
      var db = this;
      var q = parseQuery(query);
      var ids = db.product_by_category_id[categoryId] || [];
      var key = categoryId + '|' + ids.length + '|' + q.raw;
      if (cache.key === key && Date.now() - cache.at < 1500) return cache.value.slice();
      var hits = [];
      for (var j = 0; j < ids.length; j++) {
        var p = db.product_by_id[ids[j]];
        if (!p || !p.active || !p.available_in_pos) continue;
        if (!nameMatches(normNameOf(p), q) && !codeMatches(p, q)) continue;
        hits.push(p);
      }
      hits.sort(byName);
      cache = { key: key, at: Date.now(), value: hits };
      return hits.slice();
    }
    var collator = null;
    try { collator = new Intl.Collator(); } catch (e) {}
    function byName(a, b) {
      var x = nameOf(a), y = nameOf(b);
      return collator ? collator.compare(x, y) : x.localeCompare(y);
    }

    /* ---- التركيب: نستبدل بحث التيل مرة واحدة، ونرجّعه لما الملف يتشال. بنستبدل مدخلين، لأن
       التيل بيستخدم واحد لما الخانة فيها نص والتاني لما تكون فاضية — تاب بيفلتر البحث المكتوب بس
       هيبان ميّت كل مرة الكاشير يفضّي الخانة. */
    var installed = [], installedCat = [];
    function installCategoryFilter(db) {
      if (typeof db.get_product_by_category !== 'function') return;
      if (db.__posxKeepCat) return;
      var original = db.get_product_by_category;
      db.get_product_by_category = function (categoryId) {
        var m = mode();
        if (m === 'all') return original.call(this, categoryId);
        /* التل بيرجّع أول limit صنف بس من التصنيف. لو فلترنا الـ100 دول بس، «فيها رصيد»
           بتعرض جزء من أول 100 مش أول 100 من اللي فيها رصيد. فبنمشي على التصنيف كله
           وبناخد أول limit صنف مطابق — نفس حجم صفحة التل بالظبط. */
        var ids = this.product_by_category_id && this.product_by_category_id[categoryId];
        if (!ids) return original.call(this, categoryId);
        var lim = (typeof this.limit === 'number' && this.limit > 0) ? this.limit : 100;
        var out = [];
        for (var i = 0; i < ids.length && out.length < lim; i++) {
          var p = this.product_by_id[ids[i]];
          if (!p || !p.active || !p.available_in_pos) continue;
          if (!passesMode(this, p, m)) continue;
          out.push(p);
        }
        return out;
      };
      db.__posxKeepCat = true;
      installedCat.push([db, original]);
    }
    function installSearch() {
      var db = KEEP.db();
      if (!db || typeof db.search_product_in_category !== 'function') return false;
      if (db.__posxKeepSearch) return true;
      var original = db.search_product_in_category;
      db.search_product_in_category = function (categoryId, query) {
        try {
          /* خانة فاضية: التيل يتصرف بنفسه (وقائمة التصنيف بتتفلتر بالتاب من get_product_by_category). */
          if (!parseQuery(query)) return original.call(this, categoryId, query);
          return ourSearch.call(this, categoryId, query);
        } catch (e) { return original.call(this, categoryId, query); }
      };
      db.__posxKeepSearch = true;
      installed.push([db, original]);
      return true;
    }

    /* ---- التابات على الشاشة: تلات أزرار صغيرة فوق قائمة الأصناف. */
    var tabsEl = null;
    function searchInput() {
      var a = document.querySelector('.products-widget-control .pos-search-bar input') ||
              document.querySelector('.products-widget-control .search-box input');
      if (a) return a;
      var all = document.querySelectorAll('.pos-search-bar input');
      for (var i = 0; i < all.length; i++) {
        if (!(all[i].closest && all[i].closest('.customer-search-box-container'))) return all[i];
      }
      return null;
    }
    function buildTabs() {
      var d = document.createElement('div');
      d.id = '__posxKeepTabs';
      d.setAttribute('dir', 'rtl');
      d.style.cssText = 'display:flex;flex:0 0 auto;gap:5px;align-items:center;margin:3px 10px 5px;' +
        'justify-self:end;font:600 11.5px/1 Tahoma,Arial,sans-serif;box-sizing:border-box;position:relative;z-index:3';
      MODES.forEach(function (pair) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-mode', pair[0]);
        b.textContent = pair[1];
        b.style.cssText = 'cursor:pointer;border:1px solid #b0bec5;border-radius:14px;padding:6px 10px;' +
          'font:inherit;line-height:1.2;white-space:nowrap';
        b.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          setMode(pair[0]);
        });
        d.appendChild(b);
      });
      return d;
    }
    function paintTabs() {
      if (!tabsEl) return;
      var bs = tabsEl.querySelectorAll('button');
      for (var i = 0; i < bs.length; i++) {
        var on = bs[i].getAttribute('data-mode') === mode();
        bs[i].style.background = on ? (mode() === 'out' ? '#d32f2f' : mode() === 'in' ? '#2e7d32' : '#1565c0') : '#fff';
        bs[i].style.color = on ? '#fff' : '#37474f';
        bs[i].style.borderColor = on ? 'transparent' : '#b0bec5';
      }
    }
    function ensureTabs() {
      var inp = searchInput();
      if (!inp) return;
      var host = inp.closest && inp.closest('.products-widget-control');
      if (!host) return;
      var existing = document.querySelectorAll('#__posxKeepTabs');
      for (var i = 1; i < existing.length; i++) existing[i].parentNode.removeChild(existing[i]);
      tabsEl = document.getElementById('__posxKeepTabs');
      if (tabsEl && tabsEl.parentNode === host) { paintTabs(); return; }
      if (!tabsEl) tabsEl = buildTabs();
      host.appendChild(tabsEl);
      paintTabs();
    }

    /* ---- إعادة رسم القائمة بعد تغيير التاب. القائمة ملك الـproduct widget، فبنطلب منه يرسم
       تاني بدل ما نبنيها بإيدينا. */
    function productWidget() {
      try {
        var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
        var found = null;
        function walk(n, depth) {
          if (!n || found || depth > 30) return;
          var c = n.component;
          if (c && ('productsToDisplay' in c)) { found = c; return; }
          var ch = n.children || {};
          for (var k in ch) walk(ch[k], depth + 1);
        }
        if (root) walk(root.__owl__ || root, 0);
        return found;
      } catch (e) { return null; }
    }
    function rerender() {
      cache = { key: null };
      var w = productWidget();
      if (w && typeof w.render === 'function') { try { w.render(); return; } catch (e) {} }
      /* مفيش component نوصل له: بننبّه التيل بطريقته هو، بـinput event على الخانة */
      var inp = searchInput();
      if (inp) { try { inp.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} }
    }

    /* ---- المؤشر في خانة البحث أول ما شاشة البيع تفتح. */
    var focused = false;
    var lastTypeAt = 0;
    function isField(el) {
      if (!el || !el.tagName) return false;
      if (el.isContentEditable) return true;
      var tag = el.tagName.toLowerCase();
      if (tag === 'textarea' || tag === 'select') return true;
      if (tag !== 'input') return false;
      var t = (el.getAttribute('type') || 'text').toLowerCase();
      return t !== 'button' && t !== 'submit' && t !== 'checkbox' && t !== 'radio';
    }
    function focusSearch() {
      var inp = searchInput();
      if (!inp || focused) return;
      /* بعد إضافة صنف أو قفل رسالة، المؤشر بيفضل في السلة (طلب علاء) — مفيش رجوع للبحث */
      if (Date.now() < (KEEP._noSearchFocusUntil || 0)) return;
      if (document.querySelector('.modal-dialog .popup, .popup.popup-text')) return;
      /* التركيز مابيتاخدش غصب عن الكاشير: لو المؤشر في أي خانة كتابة، أو حد كتب خلال آخر
         ٣ ثواني، بنسيبه مكانه. والتعليم على النص (select) اتشال: كان بيخلي الحرف الجاي
         يمسح اللي قبله. */
      if (Date.now() - lastTypeAt < 3000) return;
      var ae = document.activeElement;
      if (ae && ae !== document.body && isField(ae)) return;
      try { inp.focus(); focused = true; } catch (e) {}
    }

    /* ---- التسخين: بعد ما الشاشة تستقر، بنمشي على الكتالوج مرة واحدة بمطابقنا وبنبني خريطة
       الرصيد، عشان أول بحث عنده يبقى دافي. بيجري في وقت الخمول، ومش بيغيّر حاجة على الشاشة،
       وبيقف في اللحظة اللي القسم يتقفل فيها. */
    var warmTimer = null;
    /* التطبيع بيتحسب مرة واحدة عند التحميل، لكن على دفعات صغيرة في وقت الفراغ: 2500 صنف
       في المرة. قبل كده كان بيلف على 20,541 صنف مرة واحدة فيعلق الصفحة، ولو استنى لحد ما
       الكاشير يكتب يبقى الشغل دخل مسار الحرف. الدفعات دي بره الاتنين. */
    var warmQueue = null;
    function warmUp() {
      warmTimer = null;
      if (!KEEP.isOn('search.match2')) return;
      var db = KEEP.db();
      if (!db || !db.product_by_id) return;
      try {
        if (!warmQueue) warmQueue = (db.product_by_category_id[0] || []).slice();
        var n = 0;
        while (warmQueue.length && n < 2500) {
          var id = warmQueue.shift();
          n++;
          var p = db.product_by_id[id];
          if (!p) continue;
          normNameOf(p); codesOf(p); stockOf(p);
        }
        if (warmQueue.length) { scheduleWarmUp(); return; }
        ourSearch.call(db, 0, 'a');
        ourSearch.call(db, 0, '\u0627\u0644');
      } catch (e) {}
    }
    function scheduleWarmUp() {
      if (warmTimer) clearTimeout(warmTimer);
      var run = function () { warmTimer = setTimeout(warmUp, 900); };
      try {
        if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 2500 });
        else run();
      } catch (e) { run(); }
    }

    /* ---- التشغيل: نركّب، وبعدها نحافظ على التابات موجودة كل ما الشاشة ترسم تاني. */
    function start() {
      window.__posxStockMode = mode();
      ensureTabs();
      if (window.MutationObserver && document.body) {
        var pend = false;
        var obs = new MutationObserver(function () {
          if (pend) return;
          pend = true;
          var run = function () { pend = false; ensureTabs(); };
          if (window.requestAnimationFrame) window.requestAnimationFrame(run);
          else setTimeout(run, 50);
        });
        obs.observe(document.body, { childList: true, subtree: true });
        KEEP._tabsObserver = obs;
      }
      return true;
    }

    /* التشغيل: نركّب، وبعدها نحافظ على التابات موجودة كل ما الشاشة ترسم تاني. آمن لو اتنفذ مرتين. */
    var retryTimer = null, tries = 0;
    function startFeature() {
      tries = 0;
      (function wait() {
        if (installSearch()) { tries = 0; scheduleWarmUp(); return; }
        if (++tries > 150) return;
        retryTimer = setTimeout(wait, 400);
      })();
    }

    /* الإطفاء: نرجّع بحث التيل، ونشيل التابات، ونفصل الـobserver والـtimers. بعد تنفيذها التيل
       بيبحث بالظبط زي ما كان قبل ما الـbookmark يتكليك. */
    function stopFeature() {
      if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
      if (warmTimer) { clearTimeout(warmTimer); warmTimer = null; }
      /* هنا بنرجّع بديل البحث بس. التابات مدخل لوحده وبتفضل زي ما هي — قفل البحث مش بياخدها معاه. */
      for (var i = 0; i < installed.length; i++) {
        var pair = installed[i];
        pair[0].search_product_in_category = pair[1];
        try { delete pair[0].__posxKeepSearch; } catch (e) {}
      }
      installed = [];
      focused = false;
      cache = { key: null };
      /* القائمة تترسم مرة كمان، دلوقتي ببحث التيل نفسه */
      try {
        var inp = searchInput();
        if (inp) inp.dispatchEvent(new Event('input', { bubbles: true }));
      } catch (e) {}
    }

    /* تعديل البحث اتشال بالكامل: مفيش أي استبدال لدالة بحث التل، ومفيش مفتاح في اللوحة ليه.
       اللي فضل من القسم ده هو التابات (search.tabs) بس. */
    KEEP.removeSearch = function () {};

    /* التابات مدخل لوحدها: تتقفل والبحث يفضل شغال، والعكس. والتاب هي كمان اللي بتفلتر القائمة
       لما الخانة تكون فاضية، فالفلتر ده بيتحط ويتشال معاها. */
    var tabsRetry = null;

    /* ---- تثبيت عروض الأعمدة ----
       التيل بيرسم عرض كل عمود حسب أوسع محتوى في القائمة. أول ما التاب يغيّر القائمة، أوسع محتوى
       بيتغيّر، فالأعمدة بتتحرك (المقاس: الكود والكمية والسعر بيتزحزحوا 9 بكسل بين «الكل» و«فيها
       رصيد»). الحل: نقيس عروض الأعمدة اللي التيل نفسه رسمها، ونثبّتها، ونسيب عمود الاسم ياخد
       الباقي. القياس بيحصل وعلاماتنا مخفية، عشان الرقم يبقى رقم التيل مش رقمنا. */
    var COLS = 'posx-cols', MEAS = 'posx-measure', colsW = null, pinTimer = null, tabsRetry = null, lastCols = null, pinTries = 0, rowSig = '';
    function listTable() {
      var tr = document.querySelector('tr[data-product-id]');
      return tr && tr.closest ? tr.closest('table') : null;
    }
    function colsCss() {
      var st = document.getElementById('posxColsCss');
      if (!st) {
        st = document.createElement('style');
        st.id = 'posxColsCss';
        (document.head || document.documentElement).appendChild(st);
      }
      /* وقت القياس بنخفي كل حاجة إحنا ضفناها في الصف (العلامة، زر المتاجر، وسطر تفصيل الكمية)،
         عشان الرقم يطلع مقاس التيل نفسه بالظبط، مش مقاسنا فوقه. */
      /* التل بيعيد رسم الجدول عند كل دوسة تاب (عنصر table جديد من غير الكلاس بتاعنا)،
         فالقواعد بتتعلق بجدول الأصناف نفسه (:has) مش بكلاس بنحطه إحنا. كده التثبيت
         بيفضل شغال مهما التل رسم الجدول من جديد. */
      var TBL = 'table:has(tr[data-product-id])';
      var css = 'table.' + MEAS + ' div.posx-keep-qb{display:none!important}' +
        'table.' + MEAS + ' button.posx-stores-mark{display:none!important}' +
        'table.' + MEAS + ' tr.posx-zero>td.posx-flagcell::before{content:none!important}' +
        'table.' + MEAS + ' tr.posx-zero>td.posx-flagqty{color:inherit!important;font-weight:inherit!important}';
      if (colsW) {
        /* box-sizing ضروري: عرض الخلية في CSS بيتحسب من غير الحشو، والخلايا هنا حشوها 12 بكسل
           من كل ناحية، فالعمود كان بيطلع أعرض من المقاس بـ24 بكسل (114 بقيت 138). */
        var sumW = 0;
        for (var si = 0; si < colsW.length; si++) sumW += colsW[si];
        if (!sumW) sumW = 1;
        /* سطر تفصيل الكمية جوّه خانة «الكمية في اليد»: العمود بقى عرضه ثابت، فالسطر لازم يفضل
           جوّه الخانة (مش يزقّها) ومش يتقصّ من بره. لو مافيش مكان ليه بنخفيه من fitQtyNotes. */
        css += TBL + ' div.posx-keep-qb{max-width:100%;overflow:hidden;white-space:nowrap;' +
               'font-size:10px;line-height:1.2;text-align:inherit}' +
               TBL + '>tbody>tr>td{overflow:hidden}' +
               /* الجدول بياخد عرض الحاوية بالظبط (100%)، وكل عمود بنسبته من مجموع العروض
                  المقيسة: نفس التقسيم الأصلي بالحرف، بس مفيش أي زيادة على الحاوية، فمفيش
                  سكرول أفقي ولا الشريط الغامق اللي كان بيبان تحتها. */
               TBL + '{table-layout:fixed;width:100% !important;max-width:100% !important}' +
               TBL + '>thead>th,table.' + COLS + '>thead>tr>th{box-sizing:border-box}';
        /* الأعمدة بعروض التل الأصلية بالبكسل، مش نسب: النسبة كانت بتقسم المتاح بالتساوي
           فيضيّق السعر («33.00» سطر و«EGP» سطر) ويقصّ الاسم. عمود الاسم بس هو اللي
           بياخد الباقي، فباقي الأعمدة بتفضل بعرض محتواها اللي التل رسمه.
           ولو الشاشة أضيق من مجموع الأعمدة، بنصغّرها بنسبة واحدة عشان الجدول ما يتعداش
           الحاوية أبدًا (مفيش سكرول أفقي في أي عرض). */
        var nameIdx = 0;
        for (var ni = 1; ni < colsW.length; ni++) if (colsW[ni] > colsW[nameIdx]) nameIdx = ni;
        var sumFixed = 0;
        for (var si2 = 0; si2 < colsW.length; si2++) if (si2 !== nameIdx) sumFixed += colsW[si2];
        /* عرض الجدول نفسه: colsCss مابتعرفش المتغير t بتاع pinColumns، والرجوع ليه هنا
           كان بيرمي ReferenceError ويسيب ستايل التثبيت فاضي — فالعروض ماكانتش بتتطبق خالص. */
        var _tbl = null;
        try { var _tr = document.querySelector('tr[data-product-id]'); _tbl = _tr ? _tr.closest('table') : null; } catch (e) { _tbl = null; }
        var avail = _tbl ? (Math.round(_tbl.getBoundingClientRect().width) || 0) : 0;
        var nameMin = avail ? Math.min(200, Math.max(90, Math.round(avail * 0.3))) : 0;
        var scale = 1;
        if (avail && sumFixed > 0 && sumFixed + nameMin > avail) scale = (avail - nameMin) / sumFixed;
        if (avail && scale < 0.45) {
          nameMin = Math.max(60, Math.round(avail * 0.15));
          scale = (avail - nameMin) / sumFixed;
        }
        if (!(scale > 0)) scale = 1;
        for (var i = 0; i < colsW.length; i++) {
          if (i === nameIdx) continue;
          var wpx = Math.max(24, Math.floor(colsW[i] * scale)) + 'px';
          css += TBL + '>thead>th:nth-child(' + (i + 1) + '){width:' + wpx + ' !important}' +
                 TBL + '>thead>tr>th:nth-child(' + (i + 1) + '){width:' + wpx + ' !important}' +
                 TBL + '>tbody>tr>td:nth-child(' + (i + 1) + '){width:' + wpx + ' !important;max-width:' + wpx + ' !important}';
        }
      }
      try { if (st.textContent !== css) st.textContent = css; }
      catch (e) { try { window.__colsErr = String(e) + ' len=' + css.length; } catch (e2) {} }
    }
    /* القياس بيحصل على مرحلتين: قراءة، وبعد نص ثانية قراءة تانية. لو الرقمين اتطابقوا يبقى
       القائمة استقرت ونثبّت. لو اختلفوا (لسه بترسم، أو الصور لسه بتتحمّل) بنستنى ونعيد -
       القياس بدري كان بيطلع عرض صورة أوسع من الحقيقة وعمود اسم أضيق. */
    var MEAS_BOX = '__posxColsMeasureBox';
    function measureCols(t) {
      var rows = t.querySelectorAll('tr[data-product-id]').length;
      if (rows < 5) return null;
      if (!t.querySelectorAll('thead th').length) return null;
      /* القياس على نسخة من الجدول بره الشاشة (نفس عرضه): الجدول اللي على الشاشة مابيتلمسش
         ولا لحظة، فالأعمدة مابتحركش ولا مرة — لا وانت بتقلب بين التابات ولا وإحنا بنعيد القياس. */
      /* أول قياس (والجدول لسه مش مثبّت) بنقرا الجدول نفسه: دي عروض التيل الأصلية بالظبط،
         مفيش أي فرق تقريب. بعد التثبيت أي قياس جديد بيبقى على نسخة بره الشاشة عشان الجدول
         اللي على الشاشة مايتلمسش ولا لحظة. */
      if (!t.classList.contains(COLS)) {
        var thsLive = t.querySelectorAll('thead th');
        var wLive = [];
        for (var q = 0; q < thsLive.length; q++) wLive.push(Math.round(thsLive[q].getBoundingClientRect().width));
        if (wLive.length && wLive[0] > 0) return wLive;
      }
      var box = document.getElementById(MEAS_BOX);
      if (!box) {
        box = document.createElement('div');
        box.id = MEAS_BOX;
        box.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden;pointer-events:none;';
        (document.body || document.documentElement).appendChild(box);
      }
      var tw = Math.round(t.getBoundingClientRect().width);
      if (!tw) return null;
      box.style.width = tw + 'px';
      box.innerHTML = '';
      var c = t.cloneNode(true);
      c.classList.remove(COLS);
      c.classList.add(MEAS);
      box.appendChild(c);
      var ths = c.querySelectorAll('thead th');
      var w = [];
      for (var i = 0; i < ths.length; i++) w.push(Math.round(ths[i].getBoundingClientRect().width));
      box.innerHTML = '';
      return w.length ? w : null;
    }
    /* بصمة الصفوف الظاهرة: عددها وأول وآخر صنف. لما تتغيّر على القائمة الكاملة بنعيد القياس
       بدل ما نجمّد رقم واحد لبقية عمر الصفحة. */
    function visibleSig(t) {
      try {
        var rows = t.querySelectorAll('tr[data-product-id]');
        if (!rows.length) return '';
        var a = rows[0].getAttribute('data-product-id') || '';
        var b = rows[rows.length - 1].getAttribute('data-product-id') || '';
        return rows.length + '|' + a + '|' + b;
      } catch (e) { return ''; }
    }
    /* سطر تفصيل الكمية جوّه خانة الرصيد: لو مش لاقي مكانه جوّه عرض العمود بنخفيه، عشان مايزقّش
       العمود ومايتقصّش نصّه. */
    function fitQtyNotes() {
      try {
        var qbs = document.querySelectorAll('table.' + COLS + ' div.posx-keep-qb');
        for (var i = 0; i < qbs.length; i++) {
          var q = qbs[i], cell = q.parentNode;
          q.style.display = '';
          if (cell && q.scrollWidth > cell.clientWidth + 1) q.style.display = 'none';
        }
      } catch (e) {}
    }
    function sameCols(a, b) {
      if (!a || !b || a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 0.6) return false;
      return true;
    }
    /* القياس بيحصل في لحظة أول دوسة على تاب: وقتها القائمة كاملة ومستقرة، والعروض اللي على
       الشاشة هي عروض التيل نفسه. بنقيس قبل الرسم، فالقائمة بترسم على نفس العروض من أول مرة. */
    /* القياس لازم يكون قياس التيل وهو مستقر: الصور لسه بتتحمّل بتوسّع عمود الصورة وتضيّق الاسم،
       فالقراءة بتطلع مش مقاس التيل. بنستنى الصور تخلص، وبنقرا مرتين ورا بعض؛ لو الرقمين
       مااتطابقوش بنستنى ونعيد، عشان ما نثبّتش رقم قياس خد في نص الرسم. */
    function imagesReady(t) {
      var im = t.querySelectorAll('img'), i;
      for (i = 0; i < im.length; i++) if (!im[i].complete) return false;
      return true;
    }
    function pinColumns(measure) {
      /* القياس بيحصل مرة واحدة على القائمة الكاملة (تاب «الكل» من غير بحث)، والعروض
         المقيسة بتفضل هي هي في التلات تابات: عروض التل نفسه، مش نسب محسوبة عندنا.
         من غير كده كل تاب بيقيس على أوسع اسم فيه، فالأعمدة بتتحرك مع التاب. */
      var t = listTable();
      try { window.__colsDbg = { hasTable: !!t, rows: t ? t.querySelectorAll('tr[data-product-id]').length : 0,
        ths: t ? t.querySelectorAll('thead th').length : 0, colsW: !!colsW, pinTries: pinTries, measure: !!measure,
        mode: (function(){try{return mode();}catch(e){return 'err';}})() }; } catch (e) {}
      if (!t) return false;
      colsCss();
      /* البصمة والقرار على القائمة الكاملة بس: «الكل» من غير بحث. القائمة المفلترة أوسع اسم
         فيها أقصر، فقياسها بيرجّع عروض أضيق من الأصل. */
      var si = document.querySelector('.products-widget-control .pos-search-bar input');
      var fullList = (mode() === 'all') && !(si && String(si.value || '').trim());
      var sig = fullList ? visibleSig(t) : '';
      var changed = !!(sig && rowSig && sig !== rowSig);
      if (sig && sig !== rowSig) rowSig = sig;
      /* العروض المقيسة بتفضل مطبقة طول الوقت: مابنشيلهاش عشان نقيس، ولا بنسيبها فاضية لحظة. */
      if (colsW) { t.classList.add(COLS); fitQtyNotes(); }
      if (changed && fullList && !colsW) { lastCols = null; pinTries = 0; }
      var needMeasure = !colsW || (changed && fullList);
      if (!needMeasure) return !!colsW;
      if (!measure) {
        if (pinTries < 2) {
          pinTries++;
          setTimeout(function () { pinTries = Math.max(0, pinTries - 1); try { pinColumns(true); } catch (e) {} }, 450);
        }
        return !!colsW;
      }
      if (pinTries > 6) return !!colsW;
      /* العروض بتتقاس على «الكل» بس - ده رسم التيل الرئيسي. التانيتين بيعرضوا قوائم مختلفة،
         فأوسع اسم بيتغيّر والعروض تتحرك، وده بالظبط اللي بنمنعه. */
      /* القياس بيحصل على الليستة اللي على الشاشة دلوقتي، مرة واحدة في عمر الصفحة، وبعد كده
         الأرقام دي هي هي في التلات تابات. قبل كده كان لازم التاب يكون «الكل» — ولو الكاشير
         ساب تاب تاني، أو الصفحة فتحت على تاب متخزّن، القياس ماكانش بيحصل خالص والأعمدة
         تفضل تتحرك مع كل تاب. */
      var w = measureCols(t);
      try { window.__colsDbg.w = w; window.__colsDbg.wLen = w ? w.length : 0; } catch (e) {}
      if (!w) return !!colsW;
      /* القياس بيتقبل من أول مرة الصور تخلص: كان قبل كده لازم قياسين متطابقين ورا بعض،
         والفرق البسيط بينهم (سطر الكمية، تمرير، صورة بتتحمّل) كان بيخلي التثبيت ما يحصلش
         خالص — وده اللي كان بيسيب الأعمدة تتحرك مع كل تاب. */
      if (w.length) {
        colsW = w; pinTries = 0; lastCols = null;
        /* بنشيل ستايل التثبيت القديم ونكتبه من جديد: كان ساعات بيفضل نسخة قديمة مكتوبة قبل
           القياس (القواعد الأساسية بس من غير أي عرض)، فالتثبيت ماكانش بيوصل للجدول. */
        try { var _old = document.getElementById('posxColsCss'); if (_old && _old.parentNode) _old.parentNode.removeChild(_old); } catch (e) {}
        colsCss(); t.classList.add(COLS); fitQtyNotes(); colsGuard();
        return true;
      }
      lastCols = w; pinTries++;
      setTimeout(function () { pinTries--; try { pinColumns(true); } catch (e) {} }, 400);
      return !!colsW;
    }
    /* التيل بيعيد رسم جدول الأصناف عند كل دوسة تاب، وبيعمل جدول جديد من غير الكلاس بتاعنا.
       لو استنينا التايمرات (120/450/1100 مللي) العين بتشوف الهيدر بيتزحزح ويرجع — ده «الاهتزاز»
       اللي علاء شافه. المراقب ده بيلزق الكلاس تاني في نفس اللحظة اللي الجدول بيتغيّر فيها (قبل
       الرسم)، فالعمود بيترسم بعرضه الصح من أول فريم. */
    var colObs = null;
    function colsGuard() {
      if (colObs || !window.MutationObserver || !document.body) return;
      colObs = new MutationObserver(function () {
        try {
          if (!colsW) return;
          var t = listTable();
          if (!t || t.classList.contains(COLS)) return;
          t.classList.add(COLS);
          fitQtyNotes();
        } catch (e) {}
      });
      try { colObs.observe(document.body, { childList: true, subtree: true }); } catch (e) { colObs = null; }
    }
    function colsGuardOff() {
      if (colObs) { try { colObs.disconnect(); } catch (e) {} colObs = null; }
    }

    function unpinColumns() {
      if (pinTimer) { clearInterval(pinTimer); pinTimer = null; }
      colsGuardOff();
      var ts = document.querySelectorAll('table.' + COLS + ',table.' + MEAS);
      for (var i = 0; i < ts.length; i++) { ts[i].classList.remove(COLS); ts[i].classList.remove(MEAS); }
      colsW = null;
      colsTry = null;
      colsSeenAt = 0;
      lastCols = null;
      pinTries = 0;
      var st = document.getElementById('posxColsCss');
      if (st && st.parentNode) st.parentNode.removeChild(st);
    }

    /* الداتابيز بتتحمّل بعد الملف. لو تاب اتختار قبل ما الأصناف تخلص، التصفية بتتحسب على داتابيز
       ناقصة والقائمة تفضل فاضية لحد ما الكاشير يدوس تاب تاني. فبنستنى عدد الأصناف يثبت، وبعدها
       بنعيد تطبيق التاب مرة واحدة. */
    var readyTimer = null;
    function productCount(db) {
      var n = 0;
      try { for (var k in db.product_by_id) { n++; if (n > 30000) break; } } catch (e) {}
      return n;
    }
    function armReady() {
      if (readyTimer) return;
      var seen = -1, tries = 0;
      readyTimer = setInterval(function () {
        tries++;
        var db = KEEP.db();
        var n = db ? productCount(db) : 0;
        if (n > 0 && n === seen) {
          clearInterval(readyTimer); readyTimer = null;
          try { armRows(); } catch (e) {}
          try { if (mode() !== 'all') setMode(mode()); } catch (e) {}
          return;
        }
        seen = n;
        if (tries > 240) { clearInterval(readyTimer); readyTimer = null; }
      }, 500);
    }
    function installTabs() {
      /* بعد أي refresh التاب «الكل»: علاء طلبه صريح - الصفحة تفتح على الكل مش على تاب متخزن. */
      try { localStorage.setItem(MODE_KEY, 'all'); } catch (e) {}
      window.__posxStockMode = 'all';
      try { armRows(); } catch (e) {}      /* لو التاب القديم كان مخفي سطور، بنشيلها دلوقتي */
      /* armReady ممكن ترمي (بتحاول تقرا من التل قبل ما يبقى جاهز). قبل كده كانت من غير
         حماية، ولما كانت بترمي كان كل اللي بعدها بيتخطى — ومنه تركيب تثبيت عروض الأعمدة
         وحلقة إعادة المحاولة بتاعته، فالأعمدة كانت تفضل تتحرك مع كل تاب للأبد. */
      try { armReady(); } catch (e) {}
      try { pinColumns(false); } catch (e) {}
      /* تثبيت عروض الأعمدة لازم يحصل مرة واحدة على الأقل في عمر الصفحة، مهما كان التاب اللي
         الصفحة فتحت عليه أو إمتى الليستة بقت جاهزة. قبل كده كان بيتجرّب مرتين وقت التحميل
         وبعدها بيسيب — ولو الليستة ما كانتش جاهزة في اللحظتين دول، الأعمدة تفضل تتحرك مع
         كل تاب للأبد. الحلقة دي بتفضل تحاول لحد ما ينجح، وبعدها بتقف. */
      if (!KEEP._colsBoot) {
        var bn = 0;
        KEEP._colsBoot = setInterval(function () {
          if (colsW) { clearInterval(KEEP._colsBoot); KEEP._colsBoot = null; return; }
          pinTries = 0;
          try { pinColumns(true); } catch (e) {}
          if (++bn > 40) { clearInterval(KEEP._colsBoot); KEEP._colsBoot = null; }
        }, 1200);
      }
      var db = KEEP.db();
      if (db) installCategoryFilter(db);
      ensureTabs();
      /* العروض بتتثبّت أول ما الكاشير يدوس تاب، مش وقت التحميل: ساعتها الصور لسه بتتحمّل
         والقياس بيطلع غلط. لغاية أول دوسة، الجدول زي ما التيل رسمه بالظبط. */
      /* الملف بيتحمّل من الـbookmark قبل ما الصفحة يكون فيها body، وساعتها التابات ما كانتش
         بتتبني ولا مرة (المراقب نفسه مابيتحطش). بنعيد المحاولة لحد ما body يبقى موجود. */
      if (!tabsRetry) {
        var tn = 0;
        tabsRetry = setInterval(function () {
          ensureTabs();
          if ((tabsEl && tabsEl.parentNode) || ++tn > 60) { clearInterval(tabsRetry); tabsRetry = null; }
        }, 500);
      }
      if (colsW && !document.querySelector('table.' + COLS)) { try { pinColumns(false); } catch (e) {} }
      if (!KEEP._tabsObserver && window.MutationObserver && document.body) {
        KEEP._tabsObserver = new MutationObserver(function () {
          /* الفلتر بيتحط أول ما الداتابيز تبقى جاهزة. وقت التحميل بتبقى مش جاهزة، وكان الفلتر
             بيضيع كده: التاباب بتشتغل على البحث بس، والقائمة العادية ما بتتفلترش. */
          if (!installedCat.length) {
            var d = KEEP.db();
            if (d) { try { installCategoryFilter(d); } catch (err) {} }
          }
          ensureTabs();
          /* بنعيد تركيب التثبيت على الجدول الجديد بس لو العروض اتقاست قبل كده. القياس نفسه
             بيحصل في لحظة أول دوسة على تاب، مش هنا. */
          if (!focused) focusSearch();
        });
        KEEP._tabsObserver.observe(document.body, { childList: true, subtree: true });
      }
      paintTabs();
    }
    function removeTabs() {
      if (readyTimer) { clearInterval(readyTimer); readyTimer = null; }
      try { if (KEEP._tabsObserver) KEEP._tabsObserver.disconnect(); } catch (err) {}
      KEEP._tabsObserver = null;
      if (tabsRetry) { clearInterval(tabsRetry); tabsRetry = null; }
      var rows = document.querySelectorAll('#__posxKeepTabs');
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].parentNode) rows[i].parentNode.removeChild(rows[i]);
      }
      tabsEl = null;
      for (var c2 = 0; c2 < installedCat.length; c2++) {
        var cp = installedCat[c2];
        cp[0].get_product_by_category = cp[1];
        try { delete cp[0].__posxKeepCat; } catch (err) {}
      }
      installedCat = [];
      rerender();
    }
    KEEP.register({
      name: 'search.tabs',
      group: 'search',
      label: '\u0627\u0644\u062a\u0627\u0628\u0627\u062a: \u0627\u0644\u0643\u0644 / \u0641\u064a\u0647\u0627 \u0631\u0635\u064a\u062f / \u0628\u062f\u0648\u0646 \u0631\u0635\u064a\u062f',
      install: installTabs,
      remove: removeTabs
    });

    /* ---- فلترة الصفوف المعروضة: التيل بيكتب ويبحث بنفسه وبسرعته، وبعد ما يخلص رسم النتايج
       بنشوف كل صف ظاهر ونخفي اللي مش مطابق للمطابقة بتاعتنا أو للتاب المختار. مفيش أي شغل
       بيحصل وقت ضغطة الحرف: المراقب بيصحى بعد الرسم، وبعد مهلة قصيرة.
       When the box is empty there is nothing to do: the tabs filter the list through
       get_product_by_category, and we only clear any rows we hid before. */
    var ROW_HIDE = '__posxKeepRowHide';
    var rowObs = null, rowTimer = null, rowStyle = null;
    function rowsCssOn() {
      if (rowStyle) return;
      rowStyle = document.createElement('style');
      rowStyle.id = '__posxKeepRowCss';
      rowStyle.textContent = 'tr.' + ROW_HIDE + '{display:none !important}';
      (document.head || document.documentElement).appendChild(rowStyle);
    }
    function rowsCssOff() {
      if (rowStyle && rowStyle.parentNode) rowStyle.parentNode.removeChild(rowStyle);
      rowStyle = null;
      var hid = document.querySelectorAll('tr.' + ROW_HIDE);
      for (var i = 0; i < hid.length; i++) hid[i].classList.remove(ROW_HIDE);
      stripesClear();
    }
    /* ---- خطوط الصفوف: صف أبيض وصف رمادي على اللي ظاهر بس ----
       التيل بيلوّن الصفوف بالتناوب بقاعدة في الستايل بتاعة الثيم (nth-child)، والقاعدة دي بتعد
       الصفوف المخفية كأنها لسه موجودة. أول ما التاب يخفي صفوف، التناوب يتلخبط واللي ظاهر كله
       بيطلع نفس اللون - وده اللي علاء شافه في نتايج البحث.
       الحل: بنقرا لونين التيل نفسه من الصفوف قبل أي دهان (أبيض + الرمادي اللي جنبه)، وبعدين
       بنعيد التلوين على الصفوف الظاهرة بس بترتيبها على الشاشة. الدهان ده بتاعنا ومحدود:
       بنحط العلامة data-posx-stripe، وبالشيل بنشيل اللي إحنا حاطينه بس، فالصفوف ترجع لون التيل.
       لما مفيش صف مخفي مابنلمسش حاجة: التيل بيلوّن بنفسه وده الأصح. */
    var ST_MARK = 'data-posx-stripe';
    var stLast = null;
    function stRows() {
      return document.querySelectorAll('.products-widget .product_list tr[data-product-id]');
    }
    function stColor(el) {
      try {
        var c = getComputedStyle(el).backgroundColor || '';
        if (!c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)') return '';
        return c;
      } catch (e) { return ''; }
    }
    function stUnpaint(el) {
      try {
        if (!el || !el.hasAttribute || !el.hasAttribute(ST_MARK)) return;
        el.removeAttribute(ST_MARK);
        el.style.removeProperty('background-color');
      } catch (e) {}
    }
    function stripesClear() {
      stLast = null;
      var rows = stRows();
      for (var i = 0; i < rows.length; i++) {
        stUnpaint(rows[i]);
        var cells = rows[i].children || [];
        for (var j = 0; j < cells.length; j++) stUnpaint(cells[j]);
      }
    }
    function stripesApply() {
      if (!KEEP.isOn('search.stripes')) return;
      var rows = stRows();
      if (!rows.length) return;
      var hidN = document.querySelectorAll('tr.' + ROW_HIDE).length;
      var sig = mode() + '|' + rows.length + '|' + hidN + '|' +
        rows[0].getAttribute('data-product-id') + '>' + rows[rows.length - 1].getAttribute('data-product-id');
      if (sig === stLast) return;
      /* الصفوف الظاهرة بترتيب الشاشة */
      var vis = [];
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].classList.contains(ROW_HIDE)) continue;
        var dp = '';
        try { dp = getComputedStyle(rows[i]).display; } catch (e) {}
        if (dp === 'none') continue;
        vis.push(rows[i]);
      }
      if (!hidN || vis.length < 2) { stripesClear(); stLast = sig; return; }
      /* بنشيل دهاننا الأول عشان نقرا لون التيل زي ما هو */
      for (var a = 0; a < rows.length; a++) {
        stUnpaint(rows[a]);
        var c0 = rows[a].children || [];
        for (var b = 0; b < c0.length; b++) stUnpaint(c0[b]);
      }
      var first = '', second = '';
      for (var k = 0; k < rows.length; k++) {
        var c = stColor(rows[k]);
        if (!c && rows[k].children[0]) c = stColor(rows[k].children[0]);
        if (!c) continue;
        if (!first) { first = c; continue; }
        if (c !== first) { second = c; break; }
      }
      /* الأبيض هو أول لون دايماً، زي ما الصف الأول في التيل بيبان */
      var WHITE = 'rgb(255, 255, 255)';
      if (first !== WHITE) {
        if (second === WHITE) { var tmp = first; first = second; second = tmp; }
      }
      if (!first || !second) { stLast = sig; return; }   /* التيل مش مخطط: مابنخترعش ألوان */
      for (var v = 0; v < vis.length; v++) {
        var col = (v % 2 === 0) ? first : second;
        vis[v].setAttribute(ST_MARK, '1');
        vis[v].style.setProperty('background-color', col, 'important');
        var tds = vis[v].children || [];
        for (var t = 0; t < tds.length; t++) {
          tds[t].setAttribute(ST_MARK, '1');
          tds[t].style.setProperty('background-color', col, 'important');
        }
      }
      stLast = sig;
    }
    /* مجموعة الأصناف المسموحة للتاب: بتتحسب مرة واحدة لكل تاب وبتتخزن، وبعد كده الفلترة
       بمجرد بحث في الكائن - من غير أي حساب لكل صف. الحساب لكل صف هو اللي كان بيعلّق الصفحة. */
    var allowed = { key: null, set: null };
    function allowedSet(db, m) {
      if (allowed.key === m && allowed.set) return allowed.set;
      var set = {};
      var all = db.product_by_id;
      for (var id in all) {
        var p = all[id];
        if (!p) continue;
        var ok = (m === 'in') ? isInStock(db, p) : !isInStock(db, p);
        if (ok) set[id] = 1;
      }
      allowed = { key: m, set: set };
      return set;
    }
    function applyRows() {
      rowTimer = null;
      try { return applyRowsBody(); } catch (e) { window.__posxRowsErr = String(e && e.message || e); }
    }
    function applyRowsBody() {
      if (!rowObs) return;
      var hid = document.querySelectorAll('tr.' + ROW_HIDE);
      var m = mode();
      if (m === 'all') {                          /* تاب «الكل»: مفيش حاجة تتخفي */
        for (var h = 0; h < hid.length; h++) hid[h].classList.remove(ROW_HIDE);
        stripesClear();
        if (rowObs) { rowObs.disconnect(); rowObs = null; }
        return;
      }
      var db = KEEP.db();
      if (!db || !db.product_by_id) return;
      var set = allowedSet(db, m);
      var rows = document.querySelectorAll('.products-widget .product_list tr[data-product-id]');
      for (var i = 0; i < rows.length; i++) {
        var pid = String(rows[i].getAttribute('data-product-id'));
        if (set[pid]) rows[i].classList.remove(ROW_HIDE);
        else rows[i].classList.add(ROW_HIDE);
      }
      /* بعد الإخفاء: الصفوف الظاهرة تاخد التناوب من أول وجديد */
      try { stripesApply(); } catch (e) { window.__posxStripesErr = String(e && e.message || e); }
    }
    function scheduleRows() { if (!rowTimer) rowTimer = setTimeout(applyRows, 90); }
    window.__posxRowsDbg = { run: function () { try { applyRows(); return 'ok'; } catch (e) { return String(e && e.message || e); } },
      state: function () { return { obs: !!rowObs, timer: !!rowTimer, mode: mode(), db: !!KEEP.db() }; } };
    /* المراقب بيتحط بس لما يكون فيه تاب مختار غير «الكل». على «الكل» مفيش أي حاجة من عندنا
       شغالة على الصفحة: لا مراقب ولا فلترة، فالكتابة والبحث بسرعة التيل نفسه بالظبط. */
    function armRows() {
      if (mode() === 'all') {
        if (rowObs) { rowObs.disconnect(); rowObs = null; }
        if (rowTimer) { clearTimeout(rowTimer); rowTimer = null; }
        rowsCssOff();
        return true;
      }
      rowsCssOn();
      if (!rowObs) {
        if (!window.MutationObserver || !document.body) return false;
        rowObs = new MutationObserver(scheduleRows);
        rowObs.observe(document.body, { childList: true, subtree: true });
      }
      scheduleRows();
      return true;
    }
    function installRows() { return armRows(); }
    function removeRows() {
      if (rowObs) { rowObs.disconnect(); rowObs = null; }
      if (rowTimer) { clearTimeout(rowTimer); rowTimer = null; }
      rowsCssOff();
    }
    /* بحث التيل هو اللي بيشتغل افتراضياً (طلب علاء 19:32: «خليه زي الأصل»).
       بديل البحث بتاعنا اتقفل افتراضياً لأنه كان بيغيّر سلوك البحث نفسه: مفيش
       .clear() على الدالة (فأزرار «التالي/السابق» بتقع)، ومفيش limit/offset
       وsearch_total_count (فالترقيم و«البحث عن المزيد» مش زي الأصل)، والنتايج
       كانت بتترتب بالاسم مش بترتيب الكتالوج، ومفيش حد أقصى للنتايج.
       المفتاح فضل موجود — لو طلبه يتفتح من اللوحة. */
    KEEP.register({
      name: 'search.match2',
      group: 'search',
      startsOff: true,
      label: '\u0627\u0644\u0628\u062d\u062b: \u0645\u0637\u0627\u0628\u0642\u0629 \u0628\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0643\u0648\u062f (\u0645\u062a\u0639\u062f\u062f \u0627\u0644\u0643\u0644\u0645\u0627\u062a + \u0634\u064a\u0644 \u0643\u0644\u0645\u0627\u062a \u0627\u0644\u0639\u0644\u0628\u0629)',
      install: startFeature,
      remove: stopFeature
    });
    KEEP.apply('search.match2');
    KEEP.register({
      name: 'search.rows',
      group: 'search',
      label: '\u0641\u0644\u062a\u0631\u0629 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0628\u0639\u062f \u0627\u0644\u0628\u062d\u062b (\u0645\u0637\u0627\u0628\u0642\u062a\u0646\u0627 + \u0627\u0644\u062a\u0627\u0628\u0627\u062a)',
      install: installRows,
      remove: removeRows
    });
    KEEP.apply('search.rows');
    /* خطوط الصفوف مفتوحة افتراضي: علاء طلبها بنفسه. مقفولة: مفيش أي دهان من عندنا، والتيل
       بيلوّن بنفسه (وبيتلخبط لما نختفي صفوف - ده اختياره لو قفلها). */
    KEEP.register({
      name: 'search.stripes',
      group: 'search',
      label: '\u062e\u0637\u0648\u0637 \u0627\u0644\u0635\u0641\u0648\u0641: \u0635\u0641 \u0623\u0628\u064a\u0636 \u0648\u0635\u0641 \u0631\u0645\u0627\u062f\u064a \u0639\u0644\u0649 \u0627\u0644\u0644\u064a \u0638\u0627\u0647\u0631',
      install: function () { stLast = null; stripesApply(); return true; },
      remove: function () { stripesClear(); }
    });
    KEEP.apply('search.stripes');
    KEEP.apply('search.tabs');

    /* ---- البحث الضيق: نتايج التل نفسها (نفس السرعة ونفس الترتيب) بس مفلترة على القاعدة
       اللي طلبها علاء: الاسم من أوله أو الكود/الباركود من أوله.
       مابنستبدلش البحث بمسح كامل للكتالوج (ده اللي كان ببطّأ البحث)، بنعمل حاجتين:
         1. بناخد مرشّحي التل بنفس الـregex بتاعه على category_search_string (سطر لكل صنف).
         2. بنفلتر المرشّحين دول بقاعدتنا، وبعدها بنحط search_total_count ونرجّع صفحة
            (limit/offset) — فالترقيم و«البحث عن المزيد» بيفضلوا شغالين زي التل.
       لو الـregex بتاع التل اتغيّر أو مالوش mirror، بنرجّع بحث التل زي ما هو (مفيش بحث ميّت). */
    (function strictSearch() {
      var cache = { key: null, hits: null, cands: null };
      function unaccent(s) { try { return String(s == null ? '' : s).toLowerCase(); } catch (e) { return ''; } }
      function buildRe(db, query) {
        var q = String(query == null ? '' : query), re = null;
        try {
          if (db.dawa_search_logic) {
            if (db.search_by_equal_value) {
              q = unaccent(q);
              re = RegExp('(?:^|\\n)([0-9]+):(\\[' + q + '\\].*|(\\[.*\\]\\s)?' + q + '|.*\\|' + q + ')(\\||\\n)', 'gi');
            } else {
              q = q.replace(/[\[\]()*?\!&^$|~_{}:,\\\/]/g, '.')
                   .replace(/\+\s+"(.*)"/g, '\\|$1')
                   .replace(/"(.+)"/g, '\\|$1')
                   .replace(/\./g, '\\.')
                   .replace(/%/g, '.+')
                   .replace(/ /g, '.+')
                   .replace(/(\.\+)+/g, '.+');
              re = RegExp('(?:^|\\n)([0-9]+):.*?' + unaccent(q), 'gi');
            }
          } else {
            q = q.replace(/[\[\]\(\)\+\*\?\.\-\!\&\^\$\|\~\_\{\}\:\,\\\/]/g, '.').replace(/ /g, '.+');
            re = RegExp('([0-9]+):.*?' + unaccent(q), 'gi');
          }
        } catch (e) { re = null; }
        return re;
      }
      /* مرشّحي التل بترتيب الكتالوج، بنفس طريقته */
      function tillCandidates(db, categoryId, query) {
        try {
          var str = db.category_search_string && db.category_search_string[categoryId];
          if (typeof str !== 'string' || !str) return null;
          var re = buildRe(db, query);
          if (!re) return null;
          var out = [], seen = {}, m, guard = 0;
          while ((m = re.exec(str)) && guard++ < 60000) {
            var id = Number(m[1]);
            if (!id || seen[id]) continue;
            seen[id] = 1;
            var p = db.product_by_id && db.product_by_id[id];
            if (!p || !p.active || !p.available_in_pos) continue;
            out.push(p);
          }
          return out;
        } catch (e) { return null; }
      }
      function strictHits(db, categoryId, query) {
        var q = parseQuery(query);
        if (!q) return null;                       /* خانة فاضية أو رموز بس: التل يتصرف */
        var ids = db.product_by_category_id && db.product_by_category_id[categoryId];
        var md = mode();
        var key = categoryId + '|' + (ids ? ids.length : 0) + '|' + q.raw + '|' + md;
        if (cache.key === key && cache.hits) return cache;
        var cands = tillCandidates(db, categoryId, query);
        if (!cands) return null;                   /* مفيش mirror: نرجّع للتل */
        var hits = [];
        for (var i = 0; i < cands.length; i++) {
          var p = cands[i];
          if (!nameMatches(normNameOf(p), q) && !codeMatches(p, q)) continue;
          /* التاب المختار جزء من البحث: العدد اللي التل بيحسبه هو عدد المطابقين في التاب نفسه */
          if (md !== 'all' && !passesMode(db, p, md)) continue;
          hits.push(p);
        }
        cache = { key: key, hits: hits, cands: cands.length };
        return cache;
      }
      var installedStrict = [];
      function installStrict() {
        var db = KEEP.db();
        if (!db || typeof db.search_product_in_category !== 'function') return false;
        if (db.__posxKeepStrict) return true;
        var original = db.search_product_in_category;
        var wrapped = function (categoryId, query) {
          try {
            var r = strictHits(this, categoryId, query);
            if (r) {
              if (!r.cands) {
                /* المرشّحين صفر: ممكن الـmirror مش مطابق للتل — نشوف التل نفسه قبل ما نرجّع فاضي */
                var alt = original.apply(this, arguments);
                if (alt && alt.length) return alt;
              }
              var lim = (typeof this.limit === 'number' && this.limit > 0) ? this.limit : 100;
              var off = (typeof this.search_offset === 'number' && this.search_offset > 0) ? this.search_offset : 0;
              try { this.search_total_count = r.hits.length; } catch (e) {}
              return r.hits.slice(off, off + lim);
            }
          } catch (e) {}
          return original.apply(this, arguments);
        };
        wrapped.clear = function () {
          cache = { key: null, hits: null, cands: null };
          try { if (original && typeof original.clear === 'function') original.clear(); } catch (e) {}
        };
        try {
          db.search_product_in_category = wrapped;
          db.__posxKeepStrict = true;
        } catch (e) { return false; }
        installedStrict.push([db, original]);
        return true;
      }
      function removeStrict() {
        for (var i = 0; i < installedStrict.length; i++) {
          var pair = installedStrict[i];
          pair[0].search_product_in_category = pair[1];
          try { delete pair[0].__posxKeepStrict; } catch (e) {}
        }
        installedStrict = [];
        cache = { key: null, hits: null, cands: null };
        try {
          var inp = searchInput();
          if (inp) inp.dispatchEvent(new Event('input', { bubbles: true }));
        } catch (e) {}
      }
      var tries = 0;
      function startStrict() {
        tries = 0;
        (function wait() {
          if (installStrict()) return;
          if (++tries > 150) return;
          setTimeout(wait, 400);
        })();
      }
      KEEP.register({
        name: 'search.strict',
        group: 'search',
        label: '\u0627\u0644\u0628\u062d\u062b: \u0646\u062a\u0627\u064a\u062c \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u0645\u0643\u062a\u0648\u0628 \u0628\u0633 (\u0627\u0644\u0627\u0633\u0645 \u0645\u0646 \u0623\u0648\u0644\u0647 \u0623\u0648 \u0627\u0644\u0643\u0648\u062f/\u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062f \u0645\u0646 \u0623\u0648\u0644\u0647)\u060c \u0628\u0633\u0631\u0639\u0629 \u0627\u0644\u062a\u0644 \u0648\u0628\u0646\u0641\u0633 \u0627\u0644\u062a\u0631\u0642\u064a\u0645',
        install: startStrict,
        remove: removeStrict
      });
      window.__posxKeepStrictDbg = function (q) {
        try {
          var db = KEEP.db();
          var qq = (q == null) ? '' : String(q);
          var cands = tillCandidates(db, 0, qq);
          var hits = strictHits(db, 0, qq);
          return {
            cands: cands ? cands.length : null,
            hits: hits ? hits.length : null,
            limit: db && db.limit, offset: db && db.search_offset,
            total: db && db.search_total_count,
            first: hits ? hits.slice(0, 5).map(function (p) { return nameOf(p); }) : null
          };
        } catch (e) { return { err: String(e && e.message || e) }; }
      };
      if (!KEEP.isOn('search.match2')) KEEP.apply('search.strict');
    })();
    window.__posxKeepSearch = { mode: mode, setMode: setMode, rerender: rerender, input: searchInput };
  })();

  /* =====================================================================================
     القسم 3 — رقم النسخة.

     على شاشته: رقم النسخة بحروف صغيرة تحت اللوجو في الشريط العلوي، عشان يشوف بنظرة واحدة هو
     شغّال على أنهي بناء.

     بيستخدم خاصية على عنصر الصفحة الرئيسي اسمها:
       data-posx-keep-ver
     مفيش تخزين ومفيش اختصارات. لو شلت القسم ده، الرقم مش بيظهر خلاص.
     ===================================================================================== */
  (function versionLabel() {
    var VERSION = '1.9.444';
    try { window.__posxKeepVer = VERSION; } catch (e) {}
    var label = null, timer = null;

    function place() {
      try {
        var top = document.querySelector('.pos-topheader');
        var logo = top && top.querySelector('.pos-branding .pos-logo, img.pos-logo');
        if (!top || !logo) return;
        if (!label) {
          label = document.createElement('div');
          label.id = '__posxKeepVer';
          /* صف واحد وسط الصندوق: الزر ورقم النسخة جنب بعض. العرض على قد المحتوى (auto) مش 60px
             ثابتة — العرض الثابت كان بيزنق الرقم والزر على بعض ويقصهم. */
          label.style.cssText = 'position:absolute;width:auto;height:auto;display:flex;align-items:center;' +
            'justify-content:center;gap:3px;padding:0 1px;box-sizing:border-box;' +
            'font:600 10px Tahoma,Arial,sans-serif;color:#d7e6f0;line-height:16px;' +
            'pointer-events:none;white-space:nowrap;';
        }
        if (label.parentNode !== top) top.appendChild(label);
        /* النص الأول، وبعدين القياس: بنقيس بعد ما الرقم يتكتب عشان العرض يبقى عرضه الحقيقي. */
        var txt = label.querySelector('#__posxKeepVerTxt');
        if (!txt) { txt = document.createElement('span'); txt.id = '__posxKeepVerTxt'; label.appendChild(txt); }
        if (txt.textContent !== VERSION) txt.textContent = VERSION;
        var r = logo.getBoundingClientRect(), hr = top.getBoundingClientRect();
        var lr = label.getBoundingClientRect();
        var lw = Math.round(lr.width) || 60, lh = Math.round(lr.height) || 16;
        var ty = Math.round(r.bottom - hr.top + 3);
        /* لو الشريط مش سايب مساحة تحت اللوجو، بنرفع الصندوق جوه حدوده بدل ما يتقص من تحت */
        var maxTy = Math.round(hr.height - lh - 1);
        if (maxTy >= 0 && ty > maxTy) ty = maxTy;
        label.style.left = Math.round(r.left - hr.left + r.width / 2 - lw / 2) + 'px';
        label.style.top = ty + 'px';
      } catch (e) {}
    }

    function startLabel() {
      place();
      if (!timer) timer = setInterval(place, 1500);
      try { document.documentElement.setAttribute('data-posx-keep-ver', VERSION); } catch (e) {}
    }
    function stopLabel() {
      if (timer) { clearInterval(timer); timer = null; }
      try { if (label && label.parentNode) label.parentNode.removeChild(label); } catch (e) {}
      label = null;
      try { document.documentElement.removeAttribute('data-posx-keep-ver'); } catch (e) {}
    }

    KEEP.version = VERSION;
    KEEP.register({
      name: 'version',
      group: 'display',
      label: '\u0631\u0642\u0645 \u0627\u0644\u0646\u0633\u062e\u0629',
      install: startLabel,
      remove: stopLabel
    });
    KEEP.apply('version');
  })();


  /* =====================================================================================
     القسم 4 — إجمالي الشيفت.

     على شاشته: بوكس صغير في الشريط العلوي مكتوب فيه كلمة الشيفت وإجمالي كاش الشيفت المفتوح. لو
     وقف عليه بالماوس يطلب الرقم من السيرفر ويطلعله بيان الحركات اللي عملت الرقم (نفقات وإيرادات
     وتحصيل العملاء). وبيتحدّث لوحده من غير ما يعمل حاجة: أول ما يحفظ الفاتورة ويتحقق من الدفع،
     وأول ما تتحط دفعة كاش على الطلب، وأول ما يفتح طلب جديد، ولما يرجع للصفحة. مفيش أي قراءة
     دورية في الخلفية.

     بيستخدم: مفيش سويتش ومفيش تخزين.
     الرقم = مبيعات كاش الجلسة المفتوحة، وبتتقري من:
       pos.payment  على طرق الدفع 1 و5 و6
     + حركات الكاش داخل وخارج الجلسة، من:
       account.bank.statement.line  اللي عليها pos_cash_in_out
     + تحصيل العملاء، من:
       cash.customer.payment  على جورنال 7 و12 و13

     منقول من:
       shift.main.js
     نفس التلات قراءات، ونفس الترتيب، ونفس الإجمالي، ونفس التنسيق. لو شلت القسم ده، البوكس مش
     بيظهر خلاص.
     ===================================================================================== */
  (function shiftTotal() {
    var state = { sessionId: 0, configId: 0, total: 0, text: '', statement: [], receipts: [], loading: false };
    var box = null, tip = null, cssAdded = false;
    var placeTimer = null, hookTimer = null;

    function rpc(model, method, args, kwargs) {
      return fetch('/web/dataset/call_kw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params: { model: model, method: method, args: args, kwargs: kwargs || {} }, id: 1 })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.error) throw new Error('rpc');
        return j.result;
      });
    }

    /* إعداد الصفحة دي: من العنوان، أو من حالة التيل نفسها */
    function currentConfigId() {
      try {
        var m = /[?&]config_id=(\d+)/.exec(location.href);
        if (m) return +m[1];
      } catch (e) {}
      try {
        var p = KEEP.pos();
        if (p && p.config && p.config.id) return p.config.id;
      } catch (e) {}
      try {
        var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
        var found = null;
        (function walk(n, depth) {
          if (!n || found || depth > 40) return;
          var c = n.component;
          if (c && c.env && c.env.pos && c.env.pos.config) { found = c; return; }
          var ch = n.children || {};
          for (var k in ch) walk(ch[k], depth + 1);
        })(root && root.__owl__, 0);
        if (found && found.env.pos.config) return found.env.pos.config.id;
      } catch (e) {}
      return 0;
    }

    /* كاشير الكاش وكاشير البيع إعدادين بنفس اسم الفرع، والفرق بينهم في الجزء اللي بين القوسين.
       القوسين بيتشالوا من الاسم، وبعد كده بنلاقي التوأم اللي ماسك الكاش. ودي طريقة الأصل نفسه. */
    function branchName(name) {
      return String(name || '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s*POS\s*\d+\s*/i, ' ').replace(/\s+/g, ' ').trim();
    }

    function resolveSession() {
      return rpc('pos.config', 'search_read', [[]], { fields: ['id', 'name', 'user_type'], limit: 50 }).then(function (configs) {
        var myId = currentConfigId(), mine = null, i;
        for (i = 0; i < configs.length; i++) if (configs[i].id === myId) mine = configs[i];
        if (!mine) { state.sessionId = 0; state.configId = 0; return 0; }
        var cashConfig = null;
        if (mine.user_type === 'receive') cashConfig = mine;
        else {
          var branch = branchName(mine.name);
          for (i = 0; i < configs.length; i++) {
            if (configs[i].user_type === 'receive' && branchName(configs[i].name) === branch) { cashConfig = configs[i]; break; }
          }
        }
        if (!cashConfig) { state.sessionId = 0; state.configId = 0; return 0; }
        state.configId = cashConfig.id;
        return rpc('pos.session', 'search_read', [[['config_id', '=', cashConfig.id], ['state', '=', 'opened']]], { fields: ['id', 'name'], limit: 1, order: 'id desc' }).then(function (rows) {
          var row = rows && rows[0];
          var sid = row ? row.id : 0;
          if (sid !== state.sessionId) {
            state.sessionId = sid;
            state.total = 0;
            state.statement = [];
            state.receipts = [];
            state.text = '';
          }
          return sid;
        });
      });
    }

    function money(n) {
      try {
        var neg = n < 0, abs = Math.abs(n);
        var parts = (Math.round(abs * 100) / 100).toFixed(2).split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return (neg ? '-' : '') + parts[0] + '.' + parts[1];
      } catch (e) { return String(n); }
    }

    function fetchTotals() {
      if (state.loading || !state.sessionId) return Promise.resolve();
      state.loading = true;
      var sid = state.sessionId;
      var sales = rpc('pos.payment', 'read_group', [[['session_id', '=', sid], ['payment_method_id', 'in', [1, 5, 6]]], ['amount:sum'], []], {});
      var moves = rpc('account.bank.statement.line', 'search_read', [[['pos_cash_in_out', '=', true], ['pos_session_id', '=', sid]]], { fields: ['amount', 'cash_in_out_reason', 'payment_ref'], limit: 200, order: 'id asc' });
      var collects = rpc('cash.customer.payment', 'search_read', [[['pos_session_id', '=', sid], ['journal_id', 'in', [7, 12, 13]]]], { fields: ['amount', 'partner_id', 'reference'], limit: 200, order: 'id asc' });
      return Promise.all([sales, moves, collects]).then(function (res) {
        state.loading = false;
        if (sid !== state.sessionId) return;
        var cashSales = 0;
        try { var first = res[0] && res[0][0]; cashSales = first ? (+first.amount || 0) : 0; } catch (e) {}
        var moveRows = res[1] || [], collectRows = res[2] || [];
        var moveSum = 0, collectSum = 0;
        moveRows.forEach(function (r) { moveSum += +r.amount || 0; });
        collectRows.forEach(function (r) { collectSum += +r.amount || 0; });
        state.total = cashSales + moveSum + collectSum;
        state.statement = moveRows;
        state.receipts = collectRows;
        paint();
      }).catch(function () { state.loading = false; });
    }

    function paint() {
      if (!box) return;
      var value = state.sessionId ? money(state.total) : '\u2014';
      var line = '\u0627\u0644\u0634\u064a\u0641\u062a ' + value;
      if (state.text !== line) {
        state.text = line;
        box.lastChild.textContent = value;
      }
    }

    function buildTip() {
      if (!tip) {
        tip = document.createElement('div');
        tip.id = 'posx-keep-shift-tip';
        tip.style.cssText = 'position:fixed;display:none;z-index:99999;background:#fff;color:#4a4f5c;border-radius:8px;' +
          'box-shadow:0 4px 16px rgba(0,0,0,.25);padding:8px 12px;max-width:320px;max-height:300px;overflow-y:auto;' +
          'font:12px/1.6 Roboto,"Segoe UI",system-ui,Arial,sans-serif;direction:rtl;text-align:right';
        (document.querySelector('.pos') || document.body).appendChild(tip);
      }
      var html = '';
      if (!state.statement.length && !state.receipts.length) {
        html += '<div style="opacity:.6">\u0644\u0627 \u062a\u0648\u062c\u062f \u062d\u0631\u0643\u0627\u062a \u0628\u0639\u062f</div>';
      }
      state.statement.forEach(function (row) {
        var amount = +row.amount || 0;
        var reason = row.cash_in_out_reason || row.payment_ref || '';
        var kind = amount < 0 ? '\u0646\u0641\u0642\u0627\u062a' : '\u0625\u064a\u0631\u0627\u062f\u0627\u062a';
        html += '<div style="display:flex;justify-content:space-between;gap:12px"><span style="white-space:nowrap">' +
          '<span style="font-weight:600;color:' + (amount < 0 ? '#c0392b' : '#1e8e5a') + '">' + money(amount) + '</span> ' +
          '<span style="opacity:.55;font-size:11px">' + kind + '</span></span>' +
          '<span style="opacity:.8">(' + String(reason).replace(/\n/g, ' ') + ')</span></div>';
      });
      if (state.receipts.length) {
        html += '<div style="border-top:1px solid #eee;margin:4px 0 2px;padding-top:4px;font-weight:600">\u0627\u0644\u0639\u0645\u0644\u0627\u0621:</div>';
        state.receipts.forEach(function (row) {
          var who = row.partner_id ? row.partner_id[1] : '?';
          var ref = '';
          var m = /\s-\s(.+)$/.exec(row.reference || '');
          if (m) ref = m[1].trim();
          html += '<div style="display:flex;justify-content:space-between;gap:12px">' +
            '<span style="font-weight:600;color:#1e8e5a">' + money(+row.amount || 0) + '</span>' +
            '<span style="opacity:.8">' + who + (ref ? ' (' + ref + ')' : '') + '</span></div>';
        });
      }
      tip.innerHTML = html;
      return tip;
    }

    function showTip() {
      var el = buildTip();
      if (!box) return;
      var r = box.getBoundingClientRect();
      el.style.display = 'block';
      var w = el.offsetWidth, h = el.offsetHeight;
      var left = Math.min(Math.max(4, r.right - w), window.innerWidth - w - 4);
      var top = r.bottom + 6;
      if (top + h > window.innerHeight - 4) top = Math.max(4, r.top - h - 6);
      el.style.left = left + 'px';
      el.style.top = top + 'px';
    }
    function hideTip() { if (tip) tip.style.display = 'none'; }

    function visibleHeader() {
      try {
        var all = document.querySelectorAll('.pos-topheader');
        for (var i = 0; i < all.length; i++) {
          var el = all[i];
          if (!el.isConnected) continue;
          if (el.checkVisibility) { if (el.checkVisibility({ checkVisibilityCSS: true })) return el; }
          else if (el.offsetWidth || el.offsetHeight) return el;
        }
      } catch (e) {}
      return null;
    }

    /* مكان البوكس: بعد زر العمولات على طول، وإلا بعد أيقونة التحديث، وإلا في آخر أزرار الحالة —
       نفس الترتيب اللي الأصل بيستخدمه. */
    function slotFor(header) {
      try {
        var c = header.querySelector('.commissions_button');
        if (c && c.parentNode) return { parent: c.parentNode, before: c.nextSibling };
        var r = header.querySelector('#__posxRefresh');
        if (r && r.parentNode) return { parent: r.parentNode, before: r.nextSibling };
        var s = header.querySelector('.status-buttons');
        if (s) return { parent: s, before: null };
      } catch (e) {}
      return { parent: header, before: header.firstChild };
    }

    function css() {
      if (cssAdded || document.getElementById('__posxKeepShiftCss')) return;
      var st = document.createElement('style');
      st.id = '__posxKeepShiftCss';
      st.textContent = '#posx-keep-shift-box{display:inline-flex;align-items:center;align-self:center;flex:0 0 auto;' +
        'box-sizing:border-box;width:122px;min-width:122px;max-width:122px;height:22px;line-height:22px;padding:0 10px;' +
        'margin:0 6px;border-radius:6px;contain:layout style;overflow:hidden;background:#fff;color:#4a4f5c;' +
        'box-shadow:0 0 0 1px #dee2e6,0 1px 0 rgba(0,0,0,.08);white-space:nowrap;cursor:default;' +
        'font:500 12px/22px Roboto,"Segoe UI",system-ui,Arial,sans-serif;direction:rtl}' +
        '#posx-keep-shift-box b{font-weight:700;color:#337ab7;font-variant-numeric:tabular-nums;width:70px;' +
        'min-width:70px;max-width:70px;display:inline-block;text-align:left;overflow:hidden;white-space:nowrap}';
      (document.head || document.documentElement).appendChild(st);
      cssAdded = true;
    }

    function mount() {
      var header = visibleHeader();
      if (!header) {
        if (box && box.isConnected && box.parentNode) box.parentNode.removeChild(box);
        return false;
      }
      if (!box) {
        css();
        box = document.createElement('div');
        box.id = 'posx-keep-shift-box';
        box.appendChild(document.createTextNode('\u0627\u0644\u0634\u064a\u0641\u062a '));
        var b = document.createElement('b');
        b.textContent = state.sessionId ? money(state.total) : '\u2014';
        box.appendChild(b);
        box.addEventListener('mouseenter', function () { fetchTotals(); showTip(); });
        box.addEventListener('mouseleave', hideTip);
        box.addEventListener('click', function () { fetchTotals(); });
        state.text = '';
      }
      if (!box.isConnected || (box.closest && box.closest('.pos-topheader') !== header)) {
        var slot = slotFor(header);
        slot.parent.insertBefore(box, slot.before);
      }
      paint();
      return true;
    }

    /* التحديث بيحصل لوحده عند اللحظات اللي بتغيّر الرقم، ومفيش أي مؤقت دوري:
         - إضافة دفعة كاش على الطلب
         - حفظ/فاليديشن الفاتورة (وبعده الطلب الجديد بيفتح، فالنفس الحدث بيغطيه)
         - كليك على أزرار الدفع/التحقق/الإيصال
         - رجوع الصفحة للظهور
       منع التكرار: مؤقت واحد بس، ولو الطلب اتكرر وهو شغال بيتساب زي ما هو؛ وكمان بنسجّل وقت
       آخر قراءة وبنمنع أي قراءة تانية قبل 800 مللي منها. */
    var afterSaleTimer = null, lastReadAt = 0;
    function readTotals(reason) {
      var now = Date.now();
      if (now - lastReadAt < 800) return;
      lastReadAt = now;
      resolveSession().then(fetchTotals);
    }
    function afterSale(reason) {
      if (afterSaleTimer) return;
      afterSaleTimer = setTimeout(function () {
        afterSaleTimer = null;
        readTotals(reason || 'event');
      }, 1200);
    }

    /* ربط الأحداث بدوال الطلب نفسها، عشان الرقم يتحدّث من غير ما الكاشير يعمل أي حاجة.

       اتصلح في 1.9.87: قبل كده كنا بنزوّد على موديل Order الأساسي وبنسجّل «تم» حتى لو
       التزويق ماحصلش (الدوال كانت undefined على الكلاس ده)، فالأرقام كانت بتتحدّث بالهوفر بس.
       دلوقتي بنوصل للكلاس الشغال فعلاً من الطلبات المفتوحة على التل، ومانسجّلش «تم» غير لما
       نزوّق حاجة بجد. وبناخد كل دفعة (كاش أو آجل) مش الكاش بس. */
    function patchOrderProto(proto) {
      if (!proto || proto.__posxKeepShiftHooked) return 0;
      var n = 0;
      try {
        var addPayment = proto.add_payment;
        if (typeof addPayment === 'function') {
          proto.add_payment = function (payment) {
            var result = addPayment.apply(this, arguments);
            try {
              var method = payment && (payment.payment_method || payment.payment_method_id);
              afterSale(method && method.is_cash_count ? 'cash-payment' : 'payment');
            } catch (e) {}
            return result;
          };
          n++;
        }
      } catch (e) {}
      try {
        var fname = (typeof proto.finalize === 'function') ? 'finalize'
          : ((typeof proto._finalizeValidation === 'function') ? '_finalizeValidation' : '');
        if (fname) {
          var fin = proto[fname];
          proto[fname] = function () {
            var self = this, args = arguments;
            var out = fin.apply(self, args);
            try {
              if (out && typeof out.then === 'function') out.then(function () { afterSale('order-saved'); }, function () {});
              else afterSale('order-saved');
            } catch (e) {}
            return out;
          };
          n++;
        }
      } catch (e) {}
      if (n) { try { proto.__posxKeepShiftHooked = true; } catch (e) {} }
      return n;
    }

    /* الدوال الحقيقية مش على أول بروتوتايب: التيل بيورّث الطلب على أكتر من مستوى،
       add_payment و finalize بيتلاقوا فوق في السلسلة. فبنمشي على السلسلة كلها. */
    function chainProtos(obj, out, depth) {
      var p = obj ? Object.getPrototypeOf(obj) : null;
      var n = 0;
      while (p && n < 6) {
        out.push(p);
        p = Object.getPrototypeOf(p);
        n++;
      }
      return out;
    }
    function orderProtos() {
      var out = [];
      try {
        var pos = KEEP.pos();
        var list = (pos && pos.orders) || [];
        for (var i = 0; i < list.length && i < 3; i++) {
          if (list[i]) chainProtos(list[i], out, 0);
        }
        if (!out.length && pos && typeof pos.get_order === 'function') {
          var one = pos.get_order();
          if (one) chainProtos(one, out, 0);
        }
      } catch (e) {}
      try {
        var services = window.odoo && window.odoo.__DEBUG__ && window.odoo.__DEBUG__.services;
        var R = services && services['point_of_sale.Registries'];
        var M = services && services['point_of_sale.models'];
        if (R && M && R.Model && M.Order) chainProtos({ __p: R.Model.get(M.Order).prototype }, out, 0);
      } catch (e) {}
      return out;
    }

    function hookOrderModel() {
      var patched = 0;
      try {
        var protos = orderProtos();
        for (var i = 0; i < protos.length; i++) patched += patchOrderProto(protos[i]);
      } catch (e) { return false; }
      return patched > 0;
    }

    function onDocumentClick(ev) {
      try {
        var t = ev.target;
        if (!t || !t.closest) return;
        if (t.closest('.payment-screen .button, .cash-move .button.confirm, .receipt-screen .button')) afterSale();
      } catch (e) {}
    }
    function onVisible() {
      if (!document.hidden) readTotals('visible');
    }

    /* إشارة تانية مستقلة عن موديل الطلب: شاشة الإيصال بتظهر بعد أي حفظ (بيع، مرتجع، أي طريقة دفع).
       أول ما تظهر بنقرا أرقام الشيفت. مش بنعتمد على الموديل بس. */
    var receiptObs = null, receiptSeen = false;
    function startReceiptWatch() {
      if (receiptObs || !window.MutationObserver || !document.body) return;
      receiptObs = new MutationObserver(function () {
        var rc = document.querySelector('.receipt-screen');
        var vis = false;
        try { vis = !!(rc && rc.getClientRects().length); } catch (e) {}
        if (vis && !receiptSeen) { receiptSeen = true; afterSale('receipt'); }
        else if (!vis && receiptSeen) { receiptSeen = false; }
      });
      receiptObs.observe(document.body, { childList: true, subtree: true });
    }
    function stopReceiptWatch() {
      if (receiptObs) { try { receiptObs.disconnect(); } catch (e) {} receiptObs = null; }
      receiptSeen = false;
    }

    function startShift() {
      state.loading = false;
      mount();
      resolveSession().then(fetchTotals);
      /* تغيير طريقة الدفع بيحرّك الشيفت زي المحفظة: القسم 6 بينادي الدالة دي بعد ما التغيير
         يتأكد على السيرفر، فالشيفت بيقرا أرقامه من السيرفر في اللحظة نفسها مش مع المؤقت. */
      try { window.__posxShiftRefresh = fetchTotals; } catch (e) {}
      /* الشريط بيتحرك مع رسم الشاشة، فبنثبّت البوكس كل 1500 مللي. الده مش قراءة من السيرفر،
         ده بس مكان البوكس في الشريط. */
      placeTimer = setInterval(mount, 1500);
      document.addEventListener('click', onDocumentClick, true);
      document.addEventListener('visibilitychange', onVisible);
      hookOrderModel();
      /* بنفضل ندوّر: الطلب بيتغيّر كل ما فاتورة تتحفظ، وممكن الكلاس اللي بيحفظ يظهر بعد أول فاتورة.
         الفحص رخيص (شوية مقارنات على مصفوفة صغيرة) ومابيعملش أي قراءة من السيرفر. */
      if (!hookTimer) hookTimer = setInterval(hookOrderModel, 3000);
      startReceiptWatch();
    }

    function stopShift() {
      stopReceiptWatch();
      if (hookTimer) { clearInterval(hookTimer); hookTimer = null; }
      try { if (window.__posxShiftRefresh === fetchTotals) delete window.__posxShiftRefresh; } catch (e) {}
      if (placeTimer) { clearInterval(placeTimer); placeTimer = null; }
      if (hookTimer) { clearInterval(hookTimer); hookTimer = null; }
      if (afterSaleTimer) { clearTimeout(afterSaleTimer); afterSaleTimer = null; }
      document.removeEventListener('click', onDocumentClick, true);
      document.removeEventListener('visibilitychange', onVisible);
      hideTip();
      if (tip && tip.parentNode) tip.parentNode.removeChild(tip);
      tip = null;
      if (box && box.parentNode) box.parentNode.removeChild(box);
      box = null;
      var st = document.getElementById('__posxKeepShiftCss');
      if (st && st.parentNode) st.parentNode.removeChild(st);
      cssAdded = false;
      state.text = '';
    }

    KEEP.register({
      name: 'shift',
      group: 'header',
      label: '\u0625\u062c\u0645\u0627\u0644\u064a \u0627\u0644\u0634\u064a\u0641\u062a',
      install: startShift,
      remove: stopShift
    });
    KEEP.apply('shift');
  })();


  /* =====================================================================================
     القسم 5 — زر التحديث.

     على شاشته: أيقونة تحديث صغيرة في الشريط العلوي، بعد زر العمولات على طول. لما يدوس عليها
     بيجيب اللي اتغيّر على السيرفر من آخر سحب: أصناف جديدة، وأصناف اتعدلت، ورصيد مستودع الجلسة،
     ولوطات جديدة. ويحطهم في قاعدة التيل نفسه ويعيد رسم القائمة. مفيش إعادة تحميل للصفحة، ومفيش
     أي حاجة كتبها في السلة بتتلمس.

     بيستخدم: مفيش سويتش ومفيش تخزين.
     منقول من:
       refresh.main.js
     نفس التلات قراءات التفاضلية، ونفس توسيع الباركود والأشكال والشقيقات، ونفس دمج الأرصدة
     واللوطات، ونفس الترتيب. لو شلت القسم ده، الأيقونة مش بتظهر خلاص.
     ===================================================================================== */
  (function refreshButton() {
    var state = { busy: false, last: Date.now(), button: null, observer: null, observerTimer: null, toast: null, toastTimer: null };
    var cssAdded = false;

    /* بيئة التيل: كائن الـpos وخدمة الـrpc بتاعته. بتتقري من جذر الواجهة الشغال، زي ما الأصل
       بيعمل. كائن الـpos لوحده مش كفاية، لأن التحديث محتاج خدمة الـrpc. */
    function environment() {
      try {
        var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
        var found = null;
        (function walk(n, depth) {
          if (!n || found || depth > 14) return;
          var c = n.component;
          if (c && c.env && c.env.pos && c.env.pos.db) { found = c.env; return; }
          var ch = n.children || {};
          for (var k in ch) walk(ch[k], depth + 1);
        })(root && root.__owl__, 0);
        if (found) return found;
      } catch (e) {}
      try {
        var apps = window.owl && window.owl.App && window.owl.App.apps;
        var env = null;
        if (apps) apps.forEach(function (a) {
          try {
            var e2 = a.env || (a.root && a.root.component && a.root.component.env);
            if (!env && e2 && e2.pos && e2.pos.db) env = e2;
          } catch (e) {}
        });
        if (env) return env;
      } catch (e) {}
      try {
        var p = KEEP.pos();
        if (p && p.db) return { pos: p, services: { rpc: rpcCall }, env: null };
      } catch (e) {}
      return null;
    }

    /* rpc عادي، بيتستخدم بس لما نبض التيل نفسه مش متاح */
    function rpcCall(model, method, args, kwargs) {
      return fetch('/web/dataset/call_kw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params: { model: model, method: method, args: args, kwargs: kwargs || {} } })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.error) throw new Error('rpc');
        return j.result;
      });
    }

    function odooDateTime(ms) {
      var d = new Date(ms);
      function p2(n) { return (n < 10 ? '0' : '') + n; }
      return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate()) + ' ' +
             p2(d.getUTCHours()) + ':' + p2(d.getUTCMinutes()) + ':' + p2(d.getUTCSeconds());
    }

    function spin(on) {
      try {
        if (!state.button) return;
        state.button.style.background = on ? 'rgba(255,167,38,.35)' : 'transparent';
        var icon = state.button.firstChild;
        if (icon) icon.style.animation = on ? 'posxkeepspin .8s linear infinite' : 'none';
      } catch (e) {}
    }

    function toast(text, kind) {
      try {
        if (!state.toast) {
          state.toast = document.createElement('div');
          state.toast.id = 'posx-keep-toast';
          state.toast.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:99999;' +
            'padding:8px 16px;border-radius:8px;font:600 13px Tahoma,Arial,sans-serif;color:#fff;direction:rtl;' +
            'pointer-events:none;transition:opacity .2s';
          document.body.appendChild(state.toast);
        }
        state.toast.textContent = text;
        state.toast.style.background = kind === 'err' ? '#c0392b' : kind === 'busy' ? '#f39c12' : '#1e8e5a';
        state.toast.style.opacity = '1';
        if (state.toastTimer) clearTimeout(state.toastTimer);
        state.toastTimer = setTimeout(function () {
          try { if (state.toast) state.toast.style.opacity = '0'; } catch (e) {}
        }, 2200);
      } catch (e) {}
    }

    function css() {
      if (cssAdded || document.getElementById('__posxKeepRfCss')) return;
      var st = document.createElement('style');
      st.id = '__posxKeepRfCss';
      st.textContent = '@keyframes posxkeepspin{to{transform:rotate(360deg)}}' +
        '#__posxKeepRefresh:hover{background:rgba(255,255,255,.18)!important}';
      (document.head || document.documentElement).appendChild(st);
      cssAdded = true;
    }

    function placeButton() {
      try {
        var anchor = document.querySelector('.pos-topheader .status-buttons .commissions_button');
        if (!anchor || !anchor.parentNode) return;
        var host = anchor.parentNode;
        var before = anchor.nextSibling;
        if (before && before.id === 'posx-keep-shift-box') before = before.nextSibling;
        if (state.button && state.button.parentNode === host && state.button.previousSibling === anchor) return;
        css();
        if (!state.button) {
          var b = document.createElement('div');
          b.id = '__posxKeepRefresh';
          b.className = 'oe_status';
          b.title = '\u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0623\u0635\u0646\u0627\u0641';
          b.style.cssText = 'display:flex;align-items:center;justify-content:center;width:34px;height:48px;' +
            'color:#fff;cursor:pointer;user-select:none;-webkit-user-select:none';
          var i = document.createElement('i');
          i.className = 'fa fa-refresh';
          i.style.cssText = 'font-size:17px;display:inline-block';
          b.appendChild(i);
          b.addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            runRefresh();
          });
          /* التل بيعيد ترتيب الشريط العلوي كل لحظة، فالزرار بيتحرك بين ما الإصبع بينزل وما
             بيترفع — والنتيجة إن حدث الـclick مابيوصلش للزرار خالص، فالكاشير بيدوس على
             الأيقونة ومفيش أي حاجة بتحصل وبيحس إن الشاشة علّقت. عشان كده بنعتبر النزلة
             والرفعة على الزرار نفسه ضغطة واحدة، في أي نقطة جوّه الصندوق (مش الأيقونة بس). */
          var downAt = 0;
          b.addEventListener('pointerdown', function (ev) {
            downAt = Date.now();
            try { ev.preventDefault(); } catch (e) {}
          }, true);
          b.addEventListener('pointerup', function (ev) {
            try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {}
            if (!downAt || Date.now() - downAt > 2000) return;
            downAt = 0;
            runRefresh();
          }, true);
          state.button = b;
        }
        host.insertBefore(state.button, before);
      } catch (e) {}
    }

    /* السحب نفسه */
    async function runRefresh() {
      if (state.busy) return;
      /* ضغطة واحدة = تحديث واحد، حتى لو وصلنا الحدث مرتين (ضغط/رفع + click) */
      if (state.lastRun && Date.now() - state.lastRun < 700) return;
      state.lastRun = Date.now();
      var env = environment();
      if (!env || !env.pos) { toast('\u062a\u0639\u0630\u0651\u0631 \u0627\u0644\u062a\u062d\u062f\u064a\u062b', 'err'); return; }
      state.busy = true;
      spin(true);
      toast('\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u062f\u064a\u062b...', 'busy');
      var startedAt = performance.now();
      var info = { calls: [], newItems: 0, changed: 0, quants: 0 };
      try {
        var pos = env.pos;
        var rpc = (env.services && env.services.rpc) || rpcCall;
        var db = pos.db;
        var locationId = pos.config.location_id[0];
        var sessionId = (pos.pos_session && pos.pos_session.id) || (pos.session && pos.session.id) ||
                        (window.odoo && window.odoo.pos_session_id) || 0;
        var now = Date.now();
        var offset = 0;
        try {
          var head = await fetch('/web/static/src/img/favicon.ico', { method: 'HEAD', cache: 'no-store' });
          var dateHeader = head.headers.get('Date');
          if (dateHeader) offset = new Date(dateHeader).getTime() - Date.now();
        } catch (e) {}
        info.clockOffsetSec = Math.round(offset / 1000);
        var since = odooDateTime(state.last + offset - 1800000);
        var maxQuantId = 0;
        for (var pid in db.quant_by_product) {
          var arr = db.quant_by_product[pid];
          for (var qi = 0; qi < arr.length; qi++) if (arr[qi].id > maxQuantId) maxQuantId = arr[qi].id;
        }
        info.since = since;
        info.maxQ = maxQuantId;

        /* خدمة الـrpc في التيل ده بتاخد (route, params)، وده مش شكل اللي التحديث بيبعته، فالنداءات
           بتروح على /web/dataset/call_kw مباشرة — نفس المسار اللي باقي الملف بيستخدمه ونفس اللي
           التيل بيرد عليه. */
        async function call(tag, params) {
          var t0 = performance.now();
          var res = await rpcCall(params.model, params.method, params.args, params.kwargs || {});
          info.calls.push(tag + ':' + Math.round(performance.now() - t0) + 'ms/' + (res && res.length));
          return res;
        }

        var first = await Promise.all([
          call('ids', { model: 'product.product', method: 'search', args: [[['available_in_pos', '=', true]]] }),
          call('changed', { model: 'product.product', method: 'search', args: [[['available_in_pos', '=', true], ['write_date', '>=', since]]] }),
          call('quantsNew', { model: 'pos.session', method: 'get_pos_ui_stock_quant_by_params', args: [sessionId, { domain: [['location_id', '=', locationId], '|', ['write_date', '>=', since], ['id', '>', maxQuantId]] }] })
        ]);
        var allIds = first[0], changedIds = first[1], newQuants = first[2];

        var wanted = {};
        try {
          var barcodeLines = await call('barcodeLines', { model: 'product.template.barcode', method: 'search_read', args: [[['write_date', '>=', since]], ['product_id']], kwargs: {} });
          barcodeLines.forEach(function (row) { if (row.product_id && row.product_id[0]) wanted[row.product_id[0]] = 1; });
        } catch (e) { info.barcodeLinesErr = String(e && e.message || e); }

        var brandNew = 0;
        allIds.forEach(function (id) { if (!db.product_by_id[id]) { wanted[id] = 1; brandNew++; } });
        changedIds.forEach(function (id) { wanted[id] = 1; });

        var templates = {};
        newQuants.forEach(function (q) {
          var pid2 = q.product_id[0];
          wanted[pid2] = 1;
          var prod = db.product_by_id[pid2];
          if (!prod) return;
          var masterId = prod.master_variant_id && prod.master_variant_id[0];
          if (masterId) wanted[masterId] = 1;
          var master = masterId && db.product_by_id[masterId];
          var siblings = (master && master.non_master_variant_ids || []).concat(prod.non_master_variant_ids || []);
          siblings.forEach(function (sid) { wanted[sid] = 1; });
          var tmpl = prod.product_tmpl_id;
          tmpl = Array.isArray(tmpl) ? tmpl[0] : tmpl;
          if (tmpl) templates[tmpl] = 1;
        });
        var templateIds = Object.keys(templates).map(Number);
        if (templateIds.length) {
          try {
            var siblingIds = await call('siblings', { model: 'product.product', method: 'search', args: [[['product_tmpl_id', 'in', templateIds], ['available_in_pos', '=', true]]] });
            siblingIds.forEach(function (id) { wanted[id] = 1; });
          } catch (e) {}
        }

        var wantedIds = Object.keys(wanted).map(Number);
        info.newItems = brandNew;
        info.changed = wantedIds.length - brandNew;

        var freshProducts = [], freshQuants = [];
        if (wantedIds.length) {
          var pending = [];
          for (var off = 0; off < wantedIds.length; off += 500) {
            (function (slice) {
              pending.push(call('products', { model: 'pos.session', method: 'get_pos_ui_product_product_by_params', args: [sessionId, { domain: [['id', 'in', slice]] }] }).then(function (rows) {
                freshProducts = freshProducts.concat(rows);
              }));
            })(wantedIds.slice(off, off + 500));
          }
          pending.push(call('quantsOfNew', { model: 'pos.session', method: 'get_pos_ui_stock_quant_by_params', args: [sessionId, { domain: [['location_id', '=', locationId], ['product_id', 'in', wantedIds]] }] }).then(function (rows) {
            freshQuants = rows;
          }));
          await Promise.all(pending);
        }

        /* دمج الأصناف في قاعدة التيل مع الحفاظ على فهرس الباركود مظبوط */
        var toLoad = [], updated = 0;
        var copyFields = ['has_bom_lines', 'is_master', 'is_master_variant', 'master_variant_id', 'non_master_variant_ids', 'ratio', 'lst_price', 'tracking', 'taxes_id', 'is_pack', 'max_qty_for_sell', 'barcode', 'default_code', 'multi_barcodes', 'display_name', 'name'];
        freshProducts.forEach(function (row) {
          var existing = db.product_by_id[row.id];
          if (!existing) { toLoad.push(row); return; }
          var oldBarcode = existing.barcode, oldCode = existing.default_code, oldMulti = existing.multi_barcodes, oldName = existing.display_name;
          copyFields.forEach(function (field) {
            if (field in row) { try { existing[field] = row[field]; } catch (e) {} }
          });
          try {
            if (typeof existing.display_name === 'string' && typeof oldName === 'string' && !/^\s*\[/.test(oldName)) {
              existing.display_name = existing.display_name.replace(/^\s*\[[^\]]*\]\s*/, '');
            }
          } catch (e) {}
          try {
            if (existing.barcode !== oldBarcode && db.product_by_barcode) {
              if (oldBarcode && db.product_by_barcode[oldBarcode] === existing) delete db.product_by_barcode[oldBarcode];
              if (existing.barcode) db.product_by_barcode[existing.barcode] = existing;
            }
          } catch (e) {}
          updated++;
        });
        info.updatedProducts = updated;
        toLoad.forEach(function (row) {
          try {
            if (typeof row.display_name === 'string') row.display_name = row.display_name.replace(/^\s*\[[^\]]*\]\s*/, '');
          } catch (e) {}
        });
        if (toLoad.length) { try { pos._loadProductProduct(toLoad); } catch (e) {} }

        /* الأرصدة ولوطاتها */
        var seenQuant = {};
        var allQuants = newQuants.concat(freshQuants);
        allQuants.forEach(function (q) {
          if (seenQuant[q.id]) return;
          seenQuant[q.id] = 1;
          var pid3 = q.product_id[0];
          var list = db.quant_by_product[pid3];
          if (!list) { db.quant_by_product[pid3] = [q]; }
          else {
            var at = -1;
            for (var k = 0; k < list.length; k++) if (list[k].id === q.id) { at = k; break; }
            if (at >= 0) list[at] = q; else list.push(q);
          }
          if (q.lot_info) { try { pos._add_or_delete_lot(q.lot_info, true); } catch (e) {} }
        });
        info.quants = Object.keys(seenQuant).length;

        var lotIds = {};
        allQuants.forEach(function (q) { if (q.lot_id && q.lot_id[0]) lotIds[q.lot_id[0]] = 1; });
        var lotList = Object.keys(lotIds).map(Number);
        info.lotsNeeded = lotList.length;
        info.lotsAdded = 0;
        if (lotList.length) {
          try {
            var lots = await call('lots', { model: 'stock.lot', method: 'search_read', args: [[['id', 'in', lotList]], ['id', 'name', 'product_id', 'expiration_date', 'lot_tag_name']], kwargs: {} });
            lots.forEach(function (lot) {
              var known = db.lot_by_product && db.lot_by_product[lot.product_id[0]];
              var has = false;
              if (known) for (var j = 0; j < known.length; j++) if (known[j].id === lot.id) { has = true; break; }
              if (!has) {
                try { pos._add_or_delete_lot(lot, true); info.lotsAdded++; } catch (e) {}
              }
            });
          } catch (e) { info.lotsErr = String(e && e.message || e); }
        }

        state.last = now;

        /* إعادة الرسم: بحثنا الأول، وإلا keyup بتاع التيل على الخانة */
        try {
          if (window.__posxKeepSearch && window.__posxKeepSearch.rerender) window.__posxKeepSearch.rerender();
          else {
            var input = document.querySelector('.products-widget-control .pos-search-bar input');
            if (input) input.dispatchEvent(new window.KeyboardEvent('keyup', { bubbles: true, key: 'Process' }));
          }
        } catch (e) {}
        try {
          var order = pos.get_order && pos.get_order();
          if (order && order.updateAllShowWarnings) order.updateAllShowWarnings();
        } catch (e) {}

        info.ms = Math.round(performance.now() - startedAt);
        window.__posxKeepRefreshLast = info;
        toast('\u062a\u0645 \u0627\u0644\u062a\u062d\u062f\u064a\u062b', 'ok');
      } catch (e) {
        info.err = String(e && e.message || e);
        window.__posxKeepRefreshLast = info;
        toast('\u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u062f\u064a\u062b', 'err');
      }
      state.busy = false;
      spin(false);
    }

    function startRefresh() {
      placeButton();
      if (state.observer || !window.MutationObserver) return;
      state.observer = new MutationObserver(function () {
        if (state.observerTimer) return;
        state.observerTimer = setTimeout(function () {
          state.observerTimer = null;
          placeButton();
        }, 200);
      });
      state.observer.observe(document.documentElement, { childList: true, subtree: true });
    }

    function stopRefresh() {
      try { if (state.observer) state.observer.disconnect(); } catch (e) {}
      state.observer = null;
      if (state.observerTimer) { clearTimeout(state.observerTimer); state.observerTimer = null; }
      if (state.button && state.button.parentNode) state.button.parentNode.removeChild(state.button);
      state.button = null;
      if (state.toast && state.toast.parentNode) state.toast.parentNode.removeChild(state.toast);
      state.toast = null;
      if (state.toastTimer) { clearTimeout(state.toastTimer); state.toastTimer = null; }
      var st = document.getElementById('__posxKeepRfCss');
      if (st && st.parentNode) st.parentNode.removeChild(st);
      cssAdded = false;
    }

    KEEP.register({
      name: 'refresh',
      group: 'header',
      label: '\u0632\u0631 \u0627\u0644\u062a\u062d\u062f\u064a\u062b',
      install: startRefresh,
      remove: stopRefresh
    });
    KEEP.apply('refresh');
    window.__posxKeepRefresh = runRefresh;
  })();

  (function paymentMethodChange(){
  'use strict';
       /* =====================================================================================
القسم 6 — تغيير طريقة الدفع.

     على شاشته: في شاشة فواتير الاسترداد، شريط رفيع بين أزرار القائمة وجدول الفواتير، فيه زر
     "تغيير طريقة الدفع". يختار فاتورة، يدوس الزر، يختار الطريقة الجديدة، ويأكّد.

     فاتورة مدفوعة بأكتر من طريقة: كل جزء سطر دفع لوحده، وبيتغير لوحده. المبالغ ماتتغيرش،
     والإجمالي مايتغيرش، والسطور التانية بتفضل بطريقتها. وفي السيرفر بيتغير سطر الدفع اللي
     اختاره بس، فالفلوس بتتحسب بالطريقة الجديدة في الفاتورة وإجمالي الشيفت والباك إند.

     القواعد اللي بيمشي عليها:
       - فاتورة شيفت لسه مفتوح بس. لو الشيفت اتقفل، الفلوس اترحلت ومانلمسهاش،
         والرفض بيبقى رفض كامل مش نصف تغيير؛
       - مفيش حاجة بتتحرك غير الطريقة: لا مبلغ، لا إجمالي، لا عدد سطور؛
       - بيقرا من السيرفر بعد التغيير ويتأكد قبل ما يقول تم، ولو حاجة مش مطابقة
         بيقول إن التغيير ماتأكدش ومابيدّعيش نجاح؛
       - كل طرق الدفع المتسجلة على الماكينة بتتعرض، ومفيش طريقة بتتختار لوحدها؛
       - الآجل لازم يكون على عميل: العميل بيتكتب على الفاتورة الأول، وبيتقرا من السيرفر
         في لحطة التغيير، ولو مفيش عميل بتفتح قائمة العملاء لوحدها.

     بيستخدم: مفتاحه payment. لو شلت القسم ده، الشريط والزر مش بيظهروا خلاص
     ومفيش أي طلب بيتبعت للسيرفر.
     ولو لقى نسخة قديمة من نفس الزر على الصفحة (الإضافة القديمة)، بيسيب المكان
     وبيقول كده في اللوحة، عشان مايبقى شريطين على نفس الشاشة.
     ===================================================================================== */
  function __pcGate(){try{return String(location.pathname||'').indexOf('/pos')===0;}catch(e){return false;}}

var CSSID='posxPcCss',BARID='posxPcBar';
var on=false,busy=false,mo=null,timer=null,fieldsCache={},pending=null,recheck=null;

function L(){try{console.log.apply(console,['[POS paychg]'].concat([].slice.call(arguments)));}catch(e){}}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function bdi(txt){var b=document.createElement('bdi');b.textContent=txt;return b;}

/* ---------- server ---------- */
function kw(model,method,args,kwargs){
 return fetch('/web/dataset/call_kw/'+model+'/'+method,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',
  body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:model,method:method,args:args||[],kwargs:kwargs||{}},id:1})})
  .then(function(r){return r.json();}).then(function(j){
   if(j&&j.error){var d=(j.error.data||{});throw new Error(String(d.message||j.error.message||'rpc'));}
   return j.result;
  });
}
function fieldsOf(model){
 if(fieldsCache[model])return Promise.resolve(fieldsCache[model]);
 return kw(model,'fields_get',[],{attributes:['type','readonly','relation']}).then(function(f){fieldsCache[model]=f||{};return fieldsCache[model];});
}
// read only the fields this server really has, so a version without one of them never breaks the call
function readSome(model,ids,names){
 return fieldsOf(model).then(function(f){
  var keep=names.filter(function(n){return !!f[n];});
  if(!keep.length)return [];
  return kw(model,'read',[ids,keep]);
 });
}
function num(v){return Math.round((+v||0)*100)/100;}

// the invoice as it stands now, straight from the server
function loadOrder(orderId){
 return Promise.all([
  readSome('pos.order',[orderId],['name','state','amount_total','amount_paid','amount_return','session_id','payment_ids','partner_id','config_id','date_order','account_move','to_invoice','pos_reference']),
  fieldsOf('pos.payment')
 ]).then(function(a){
  var o=a[0]&&a[0][0];
  if(!o)throw new Error('الفاتورة مش موجودة على السيرفر');
  var pf=a[1]||{};
  var ids=o.payment_ids||[];
  var p=ids.length?kw('pos.payment','read',[ids,['amount','payment_method_id','session_id','name','payment_date','card_type','cardholder_name','transaction_id'].filter(function(n){return !!pf[n];})]):Promise.resolve([]);
  var s=o.session_id?kw('pos.session','read',[[o.session_id[0]],['state','name','config_id']]).then(function(x){return (x&&x[0])||null;}):Promise.resolve(null);
  return Promise.all([p,s]).then(function(b){return {order:o,payments:b[0]||[],session:b[1]};});
 });
}

// every method this POS offers, in the order the payment screen shows them
function methodList(){
 try{
  var pos=store();if(!pos)return [];
  var arr=(pos.payment_methods||pos.paymentMethods||[]);
  var cfgIds=(pos.config&&pos.config.payment_method_ids)||[];
  var out=[],i,m;
  for(i=0;i<arr.length;i++){
   m=arr[i];if(!m||!m.id)continue;
   if(cfgIds.length&&cfgIds.indexOf(m.id)<0)continue;
   out.push({id:m.id,name:String(m.name||m.display_name||''),cash:!!m.is_cash_count});
  }
  if(out.length)return out;
  var cfg=pos.config||{};
  var ids=cfg.payment_method_ids||[];
  var db=pos.models&&pos.models['pos.payment.method'];
  if(ids.length&&db){for(i=0;i<ids.length;i++){var r=db[ids[i]]||(db.get&&db.get(ids[i]));if(r&&r.id)out.push({id:r.id,name:String(r.name||''),cash:!!r.is_cash_count});}}
  return out;
 }catch(e){return [];}
}
function store(){
 try{
  var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root,found=null;
  function walk(n,d){
   if(!n||found||d>40)return;
   var c=n.component||n;
   if(c&&c.env&&c.env.pos&&c.env.pos.get_order){found=c.env.pos;return;}
   var ch=(n.__owl__&&n.__owl__.children)||n.children||{};
   for(var k in ch)walk(ch[k],d+1);
  }
  walk(root&&(root.__owl__||root),0);
  return found;
 }catch(e){return null;}
}
function screenComp(){
 try{
  var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root,found=null;
  function walk(n,d){
   if(!n||found||d>40)return;
   var c=n.component||n;
   if(c&&c._state&&c._state.syncedOrders&&c.env&&c.env.pos&&typeof c.getSelectedSyncedOrder==='function'){found=c;return;}
   var ch=(n.__owl__&&n.__owl__.children)||n.children||{};
   for(var k in ch)walk(ch[k],d+1);
  }
  walk(root&&(root.__owl__||root),0);
  return found;
 }catch(e){return null;}
}
function selectedInvoice(){
 try{
  var ts=screenComp();if(!ts)return null;
  var o=ts.getSelectedSyncedOrder&&ts.getSelectedSyncedOrder();
  if(!o)return null;
  var id=o.backendId||o.id;
  if(!id)return null;
  return {id:id,name:String(o.name||o.pos_reference||''),total:(o.get_total_with_tax?o.get_total_with_tax():null)};
 }catch(e){return null;}
}

/* the change itself: one payment line, one new method, nothing else moves. reads, writes, reads
   back and only then says it worked. */
function changeLine(orderId,paymentId,methodId,partnerId){
 busy=true;
 var before=null;
 return loadOrder(orderId).then(function(st){
  before=st;
  var ses=st.session;
  if(!ses)throw new Error('مش قادر أقرأ شيفت الفاتورة');
  if(ses.state!=='opened')throw new Error('شيفت الفاتورة اتقفل ('+(ses.name||'')+')، مش ينفع يتعدّل بعد الإقفال');
  if(String(st.order.state)==='draft')throw new Error('الفاتورة لسه مش مدفوعة');
  var line=null,i;
  for(i=0;i<st.payments.length;i++){if(st.payments[i].id===paymentId){line=st.payments[i];break;}}
  if(!line)throw new Error('سطر الدفع مش موجود على الفاتورة');
  /* credit is recorded against a customer. if the invoice on the server has none and no customer
     was picked, the change stops here - before anything is written. */
  if(isCreditById(methodId)&&!(st.order.partner_id&&st.order.partner_id[0])&&!partnerId){
   throw new Error('الفاتورة على \u0622\u062c\u0644 لازم يكون عليها عميل. اختار العميل الأول');
  }
  if(line.payment_method_id&&line.payment_method_id[0]===methodId)throw new Error('الفاتورة على الطريقة دي بالفعل');
  /* credit needs a customer on the invoice: it is written first, then the method */
  var chain=Promise.resolve();
  if(partnerId&&!(st.order.partner_id&&st.order.partner_id[0])){
   chain=chain.then(function(){return kw('pos.order','write',[[orderId],{partner_id:partnerId}]);});
  }
  return chain.then(function(){return kw('pos.payment','write',[[paymentId],{payment_method_id:methodId}]);});
 }).then(function(){
  return loadOrder(orderId);
 }).then(function(after){
  var b=before.payments,a=after.payments,i,ok=true,sumB=0,sumA=0;
  if(a.length!==b.length)ok=false;
  for(i=0;i<b.length;i++)sumB+=num(b[i].amount);
  for(i=0;i<a.length;i++){
   sumA+=num(a[i].amount);
   var was=null,k;
   for(k=0;k<b.length;k++){if(b[k].id===a[i].id){was=b[k];break;}}
   if(!was){ok=false;continue;}
   if(num(was.amount)!==num(a[i].amount))ok=false;
   var wasM=was.payment_method_id?was.payment_method_id[0]:0;
   var nowM=a[i].payment_method_id?a[i].payment_method_id[0]:0;
   if(a[i].id===paymentId){if(nowM!==methodId)ok=false;}
   else if(nowM!==wasM)ok=false;
  }
  if(Math.abs(sumA-sumB)>0.005)ok=false;
  if(num(before.order.amount_total)!==num(after.order.amount_total))ok=false;
  busy=false;
  if(!ok)return {ok:false,msg:'التغيير ماتأكدش على السيرفر — الفاتورة زي ما هي',after:after};
  patchClient(orderId,paymentId,before,after);
  /* اللي عايز يعرف إن فيه سطر اتغير (سطر «طريقة الدفع اتغيرت» في شاشة المرتجع) بيسمع من هنا.
     المستمع ده بيتسجّل بس لما مفتاحه يكون مفتوح، ولو مفيش مستمع مفيش أي حاجة بتحصل. */
  try{ if(typeof window.__posxPcPatched==='function') window.__posxPcPatched(orderId,paymentId,before,after); }catch(e){}
  /* الشيفت بيتحرك في اللحظة: بنقرا أرقام الجلسة من السيرفر بعد ما التغيير اتأكد، مش مع المؤقت. */
  try{ if(typeof window.__posxShiftRefresh==='function') window.__posxShiftRefresh(); }catch(e){}
  L('changed line',paymentId,'to',methodId,'on',orderId);
  var res={ok:true,after:after,msg:''};
  /* أثر التغيير: سطر على الفاتورة نفسها، بس لو مفتاحه مفتوح. لو الكتابة فشلت التغيير بيفضل تام،
     بس بنقول للكاشير إن الأثر ماتسجلش — مفيش تغيير بيسكت. */
  if(window.__posxTrail){
   try{
    var wasM=null,nowM=null,zz;
    for(zz=0;zz<b.length;zz++)if(b[zz].id===paymentId){wasM=b[zz].payment_method_id||null;break;}
    for(zz=0;zz<a.length;zz++)if(a[zz].id===paymentId){nowM=a[zz].payment_method_id||null;break;}
    return window.__posxTrail.record({
     orderId:orderId,
     orderName:(after.order&&(after.order.name||after.order.pos_reference))||'',
     fromId:wasM?wasM[0]:0,fromName:wasM?wasM[1]:'',
     toId:nowM?nowM[0]:methodId,toName:nowM?nowM[1]:'',
     partnerName:(after.order&&after.order.partner_id&&after.order.partner_id[1])||''
    }).then(function(t){res.trail=!!(t&&t.ok);if(!res.trail)L('trail failed',t&&t.why);return res;});
   }catch(e){res.trail=false;}
  }
  return res;
 }).catch(function(e){
  busy=false;
  L('failed',e&&e.message);
  return {ok:false,msg:String((e&&e.message)||e)};
 });
}

/* ---------- look ---------- */
function css(){
 try{
  if(document.getElementById(CSSID))return;
  var s=document.createElement('style');s.id=CSSID;
  s.textContent=
   '#'+BARID+'{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 10px;height:44px;min-height:44px;box-sizing:border-box;background:#fff;border-bottom:1px solid #e2e6ea;direction:rtl}'+
   '#'+BARID+' .pc-info{font-size:13px;color:#6b7785;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;unicode-bidi:plaintext}'+
   '#'+BARID+' button{font:inherit;font-size:13px;line-height:1.2;padding:7px 16px;border:1px solid #2c6fa8;border-radius:4px;background:#337ab7;color:#fff;cursor:pointer;white-space:nowrap}'+
   '#'+BARID+' button:hover:not(:disabled){background:#2c6fa8}'+
   '#'+BARID+' button:disabled{background:#e6e6e6;border-color:#cfcfcf;color:#9a9a9a;cursor:default}'+
   '#posxPcOv{position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45)}'+
   '#posxPcDlg{width:520px;max-width:92vw;max-height:86vh;display:flex;flex-direction:column;background:#fff;border-radius:6px;box-shadow:0 10px 30px rgba(0,0,0,.3);direction:rtl;font-size:14px;color:#333;overflow:hidden}'+
   '#posxPcDlg .pc-h{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#337ab7;color:#fff;font-size:15px}'+
   '#posxPcDlg .pc-x{border:0;background:transparent;color:#fff;font-size:20px;line-height:1;cursor:pointer;padding:0 2px}'+
   '#posxPcDlg .pc-b{padding:14px 16px;overflow:auto}'+
   '#posxPcDlg .pc-o{display:flex;justify-content:space-between;gap:10px;padding:8px 10px;margin-bottom:12px;background:#f4f8fb;border:1px solid #dbe7f1;border-radius:4px}'+
   '#posxPcDlg .pc-o b{font-weight:600}'+
   '#posxPcDlg .pc-lbl{opacity:.75;margin:0 0 8px}'+
   '#posxPcDlg .pc-lines{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}'+
   '#posxPcDlg .pc-line{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;border:1px solid #cfcfcf;border-radius:4px;background:#f7f7f7;color:inherit;font:inherit;cursor:pointer;text-align:right}'+
   '#posxPcDlg .pc-line:hover:not(:disabled){border-color:#337ab7}'+
   '#posxPcDlg .pc-line.sel{background:#e8f1f9;border-color:#337ab7;box-shadow:0 0 0 1px #337ab7 inset}'+
   '#posxPcDlg .pc-line .pc-amt{font-weight:600}'+
   '#posxPcDlg .pc-line .pc-tag{font-size:11px;color:#6b7785}'+
   '#posxPcDlg .pc-one{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;margin-bottom:14px;border:1px solid #dbe7f1;border-radius:4px;background:#f4f8fb}'+
   '#posxPcDlg .pc-m{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
   '#posxPcDlg .pc-m button{padding:10px 8px;border:1px solid #cfcfcf;border-radius:4px;background:#f7f7f7;color:inherit;font:inherit;cursor:pointer;text-align:center}'+
   '#posxPcDlg .pc-m button:hover:not(:disabled){border-color:#337ab7}'+
   '#posxPcDlg .pc-m button.sel{background:#337ab7;border-color:#337ab7;color:#fff}'+
   '#posxPcDlg .pc-m button:disabled{opacity:.4;cursor:default}'+
   '#posxPcDlg .pc-pick{margin-bottom:4px}'+
   '#posxPcDlg .pc-inp{width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid #cfcfcf;border-radius:4px;font:inherit;margin-bottom:8px}'+
   '#posxPcDlg .pc-clist{max-height:230px;overflow:auto;display:flex;flex-direction:column;gap:4px;margin-bottom:10px}'+
   '#posxPcDlg .pc-cust{display:flex;justify-content:space-between;gap:10px;padding:8px 10px;border:1px solid #e0e0e0;border-radius:4px;background:#fafafa;color:inherit;font:inherit;cursor:pointer;text-align:right}'+
   '#posxPcDlg .pc-cust:hover{border-color:#337ab7;background:#f2f7fb}'+
   '#posxPcDlg .pc-cname{display:flex;flex-direction:column;gap:2px;text-align:right;min-width:0}'+
   '#posxPcDlg .pc-nm{overflow:hidden;text-overflow:ellipsis}'+
   '#posxPcDlg .pc-cph{color:#6b7785;font-size:12px}'+
   '#posxPcDlg .pc-empty{padding:10px;color:#6b7785}'+
   '#posxPcDlg .pc-back{font:inherit;padding:6px 14px;border:1px solid #cfcfcf;border-radius:4px;background:#fff;cursor:pointer}'+
   '#posxPcDlg .pc-msg{margin-top:12px;padding:8px 10px;border-radius:4px;display:none}'+
   '#posxPcDlg .pc-msg.err{display:block;background:#fdecea;border:1px solid #e6b0aa;color:#a93226}'+
   '#posxPcDlg .pc-f{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid #eee;background:#fafafa}'+
   '#posxPcDlg .pc-f button{font:inherit;padding:8px 18px;border-radius:4px;cursor:pointer;border:1px solid #cfcfcf;background:#fff;color:#333}'+
   '#posxPcDlg .pc-f button.ok{background:#337ab7;border-color:#337ab7;color:#fff}'+
   '#posxPcDlg .pc-f button.ok:disabled{background:#e6e6e6;border-color:#cfcfcf;color:#9a9a9a;cursor:default}'+
   '#posxPcToast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:10060;background:#2e7d32;color:#fff;padding:10px 18px;border-radius:4px;font-size:14px;box-shadow:0 4px 14px rgba(0,0,0,.25);direction:rtl}'+
   '#posxPcToast.err{background:#c0392b}';
  (document.head||document.documentElement).appendChild(s);
 }catch(e){}
}
function toast(txt,bad){
 try{
  var t=document.getElementById('posxPcToast');
  if(!t){t=document.createElement('div');t.id='posxPcToast';document.body.appendChild(t);}
  t.className=bad?'err':'';t.textContent=txt;
  clearTimeout(t.__t);t.__t=setTimeout(function(){try{t.parentNode&&t.parentNode.removeChild(t);}catch(e){}},bad?4500:2200);
 }catch(e){}
}

/* the button sits on its own strip between the invoice list's own controls and the invoice
   table, so it belongs to the refund invoices without covering one of them and without moving
   any system element out of place. */
function removeBar(){var b=document.getElementById(BARID);if(b&&b.parentNode)b.parentNode.removeChild(b);}
function mountBar(){
 try{
  var sc=document.querySelector('.ticket-screen.refund_order_screen');
  if(!sc){removeBar();return;}
  var pane=sc.querySelector('.rightpane'),controls=pane&&pane.querySelector('.controls');
  if(!pane||!controls){removeBar();return;}
  var bar=document.getElementById(BARID);
  if(!bar||bar.parentNode!==pane||bar.previousSibling!==controls){
   if(bar&&bar.parentNode)bar.parentNode.removeChild(bar);
   bar=document.createElement('div');bar.id=BARID;
   bar.appendChild(el('span','pc-info',''));
   var btn=el('button',null,'تغيير طريقة الدفع');
   btn.type='button';
   btn.addEventListener('click',function(ev){
    ev.preventDefault();ev.stopPropagation();
    var inv=selectedInvoice();
    if(!inv){openDialog();return;}
    doorCheck(inv.id).then(function(msg){ if(msg){toast(msg,true);return;} openDialog(); });
   });
   bar.appendChild(btn);
   if(controls.nextSibling)pane.insertBefore(bar,controls.nextSibling);else pane.appendChild(bar);
  }
  var inv=selectedInvoice();
  var b2=bar.querySelector('button');
  if(b2)b2.disabled=!inv;
  var info=bar.querySelector('.pc-info');
  var label=inv?'طريقة الدفع تتغيّر من هنا  \u00b7  ':'اختار فاتورة من القائمة الأول';
  var nm=inv?(inv.name||('#'+inv.id)):'';
  if(info&&info.dataset.k!==label+'|'+nm){
   info.dataset.k=label+'|'+nm;
   info.textContent='';
   info.appendChild(document.createTextNode(label));
   if(nm)info.appendChild(bdi(nm));
  }
 }catch(e){L('mount',e&&e.message);}
}

/* ---------- dialog ---------- */
/* الباب: لو الفاتورة من شيفت تاني، بنقولها من غير ما نفتح حاجة خالص. الفلوس بتاعة شيفت
   ماتتلمسش من شاشة تانية، والمفتاح مايفتحش دايلوج على حاجة مش من حقه. */
function currentSessionId(){
 try{ var p=window.posmodel; return (p&&((p.pos_session&&p.pos_session.id)||(p.session&&p.session.id)))||0; }catch(e){ return 0; }
}
function doorCheck(orderId){
 return readSome('pos.order',[orderId],['session_id']).then(function(rows){
  var o=rows&&rows[0];
  if(!o)return '\u0627\u0644\u0641اتورة مش موجودة على السيرفر';
  var ref=o.session_id&&o.session_id[0]?o.session_id[0]:0;
  var mine=currentSessionId();
  if(ref&&mine&&ref!==mine)return '\u0627لفاتورة دي من \u0634يفت تاني ('+(o.session_id[1]||'')+')\u060c \u0645اينفعش \u062a\u062a\u063a\u064a\u0631 \u0645\u0646 \u0647\u0646\u0627';
  return null;
 }).catch(function(){ return '\u0645ش \u0642ادر \u0623\u0642\u0631\u0623 \u0634\u064a\u0641\u062a \u0627\u0644\u0641ا\u062a\u0648\u0631\u0629'; });
}

function openDialog(){
 var inv=selectedInvoice();
 if(!inv){toast('اختار فاتورة الأول',true);return;}
 if(busy)return;
 var ms=methodList();
 if(!ms.length){toast('مش لاقي طرق الدفع في الشاشة',true);return;}
 css();closeDialog();
 var ov=el('div');ov.id='posxPcOv';
 // other tools ask the page whether a popup is open before acting on a key; this marks ours as one
 var mark=el('span','popup');mark.style.cssText='position:absolute;width:0;height:0;overflow:hidden;opacity:0';ov.appendChild(mark);
 var dlg=el('div');dlg.id='posxPcDlg';
 var h=el('div','pc-h');h.appendChild(el('span',null,'تغيير طريقة الدفع'));
 var x=el('button','pc-x','\u00d7');x.type='button';x.setAttribute('aria-label','إغلاق');
 x.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();closeDialog();});
 h.appendChild(x);dlg.appendChild(h);
 var body=el('div','pc-b');
 var row=el('div','pc-o');
 var nameEl=el('span',null,'الفاتورة ');nameEl.appendChild(bdi(inv.name||('#'+inv.id)));
 row.appendChild(nameEl);
 var totEl=el('b',null,'');row.appendChild(totEl);
 body.appendChild(row);
 var linesBox=el('div');body.appendChild(linesBox);
 var msg=el('div','pc-msg');body.appendChild(msg);
 dlg.appendChild(body);
 var f=el('div','pc-f');
 var cancel=el('button',null,'إلغاء');cancel.type='button';
 cancel.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();closeDialog();});
 var okBtn=el('button','ok','تأكيد التغيير');okBtn.type='button';okBtn.disabled=true;
 f.appendChild(cancel);f.appendChild(okBtn);dlg.appendChild(f);
 ov.appendChild(dlg);document.body.appendChild(ov);
 ov.addEventListener('mousedown',function(ev){if(ev.target===ov)closeDialog();});
 var onKey=function(ev){
  if(!ev)return;
  if(ev.key==='Escape'||ev.key==='Esc'){ev.preventDefault();ev.stopPropagation();if(!busy)closeDialog();return;}
  ev.stopPropagation();
 };
 ov.__key=onKey;
 document.addEventListener('keydown',onKey,true);
 pending=ov;

 var picked=null,chosen=null;
 function repaint(){
  okBtn.disabled=!(picked&&chosen&&!busy);
 }
 loadOrder(inv.id).then(function(st){
  if(!ov.parentNode)return;
  var o=st.order,ps=st.payments||[];
  totEl.textContent='الإجمالي '+num(o.amount_total);
  linesBox.textContent='';
  var split=ps.length>1;
  if(!ps.length){
   linesBox.appendChild(el('div','pc-lbl','مفيش دفع مسجل على الفاتورة'));
   return;
  }
  var grid=el('div','pc-m');
  var curMethodOf=function(){
   if(!picked)return 0;
   for(var i=0;i<ps.length;i++)if(ps[i].id===picked)return ps[i].payment_method_id?ps[i].payment_method_id[0]:0;
   return 0;
  };
  function paintMethods(){
   grid.textContent='';
   var cur=curMethodOf();
   ms.forEach(function(m){
    var b=el('button',null,m.name);b.type='button';
    if(m.id===cur){b.disabled=true;b.appendChild(el('small',null,'الحالية'));}
    if(chosen&&chosen.id===m.id&&m.id!==cur)b.classList.add('sel');
    b.addEventListener('click',function(ev){
     ev.preventDefault();ev.stopPropagation();
     if(m.id===cur)return;
     chosen=m;
     var all=grid.querySelectorAll('button');
     for(var i=0;i<all.length;i++)all[i].classList.remove('sel');
     b.classList.add('sel');
     repaint();
    });
    grid.appendChild(b);
   });
  }
  if(split){
   linesBox.appendChild(el('div','pc-lbl','الفاتورة مدفوعة بأكتر من طريقة. اختار الجزء اللي عايز تغيّر طريقته'));
   var box=el('div','pc-lines');
   ps.forEach(function(p){
    var nm=p.payment_method_id?p.payment_method_id[1]:'';
    var b=el('button','pc-line');b.type='button';
    var left=el('span',null,nm);
    b.appendChild(left);
    var right=el('span','pc-amt',num(p.amount)+'');
    b.appendChild(right);
    b.addEventListener('click',function(ev){
     ev.preventDefault();ev.stopPropagation();
     if(picked===p.id)return;
     picked=p.id;chosen=null;
     var all=box.querySelectorAll('button');
     for(var i=0;i<all.length;i++)all[i].classList.remove('sel');
     b.classList.add('sel');
     paintMethods();
     repaint();
    });
    box.appendChild(b);
   });
   linesBox.appendChild(box);
   linesBox.appendChild(el('div','pc-lbl','بعدين اختار طريقة الدفع الجديدة للجزء ده'));
   linesBox.appendChild(grid);
  }else{
   var p=ps[0];
   var nm=p.payment_method_id?p.payment_method_id[1]:'';
   var one=el('div','pc-one');
   one.appendChild(el('span',null,'طريقة الدفع الحالية: '+nm));
   one.appendChild(el('span','pc-amt',num(p.amount)+''));
   linesBox.appendChild(one);
   picked=p.id;
   linesBox.appendChild(el('div','pc-lbl','اختار طريقة الدفع الجديدة'));
   linesBox.appendChild(grid);
  }
  paintMethods();
  var curPartner=st.order.partner_id?st.order.partner_id[0]:0;
  function run(target,newM,partnerId){
   busy=true;okBtn.disabled=true;cancel.disabled=true;msg.className='pc-msg';msg.textContent='';
   okBtn.textContent='جاري التنفيذ...';
   changeLine(inv.id,target,newM.id,partnerId).then(function(r){
    busy=false;
    if(r.ok){
     var nm='',names=[],list=r.after.payments||[];
     for(var i=0;i<list.length;i++){
      var m=list[i].payment_method_id?list[i].payment_method_id[1]:'';
      names.push(m);
      if(list[i].id===target)nm=m;
     }
     closeDialog();
     paintRow(inv.name,names.join(','));
     toast('تم تغيير طريقة الدفع إلى '+(nm||newM.name)+(r.trail===false?' — أثر التغيير ماتسجلش على الفاتورة':''));
     refreshSoon();
    }else{
     okBtn.textContent='تأكيد التغيير';okBtn.disabled=false;cancel.disabled=false;
     msg.className='pc-msg err';msg.textContent=r.msg||'ماحصلش تغيير';
    }
   });
  }
  /* credit with no customer on the invoice: the customer list opens by itself, and the method
     completes only after a customer is picked. closing it leaves the invoice exactly as it was. */
  function askCustomer(target,newM){
   var wrap=el('div','pc-pick');
   wrap.appendChild(el('div','pc-lbl','الفاتورة على \u0622\u062c\u0644 لازم يكون عليها عميل. اختار العميل'));
   var inp=document.createElement('input');
   inp.type='text';inp.className='pc-inp';inp.setAttribute('placeholder','اسم العميل أو التليفون');
   inp.setAttribute('autocomplete','off');
   wrap.appendChild(inp);
   var list=el('div','pc-clist');
   wrap.appendChild(list);
   var back=el('button','pc-back','رجوع');back.type='button';
   wrap.appendChild(back);
   linesBox.textContent='';
   linesBox.appendChild(wrap);
   okBtn.disabled=true;
   function paintRows(rows,empty){
    list.textContent='';
    if(!rows.length){if(empty)list.appendChild(el('div','pc-empty','مفيش عميل بالرقم أو الاسم ده'));return;}
    rows.forEach(function(r){
     var b=el('button','pc-cust');b.type='button';
     var box=el('span','pc-cname');
     box.appendChild(el('span','pc-nm',r.label||r.name||('#'+r.id)));
     if(r.phone)box.appendChild(el('span','pc-cph',r.phone));
     b.appendChild(box);
     b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();run(target,newM,r.id);});
     list.appendChild(b);
    });
   }
   var seq=0;
   function paint(){
    var mine=++seq,term=inp.value;
    paintRows(searchPartnersLocal(term,40),true);
    searchPartnersServer(term,40).then(function(rows){
     if(mine!==seq||!list.parentNode)return;
     paintRows(rows,true);
    }).catch(function(){});
   }
   inp.addEventListener('input',paint);
   inp.addEventListener('keydown',function(ev){ev.stopPropagation();});
   back.addEventListener('click',function(ev){
    ev.preventDefault();ev.stopPropagation();
    closeDialog();
   });
   paint();
   setTimeout(function(){try{inp.focus({preventScroll:true});}catch(e){}},40);
  }
  okBtn.addEventListener('click',function(ev){
   ev.preventDefault();ev.stopPropagation();
   if(!picked||!chosen||busy)return;
   var target=picked,newM=chosen;
   /* the customer is read from the invoice on the server at this moment, not from the copy the
      dialog was built with: a copy can be stale, and credit written against nobody is worse than
      a change that does not happen */
   if(!isCreditMethod(newM)){run(target,newM,0);return;}
   okBtn.disabled=true;
   loadOrder(inv.id).then(function(fresh){
    okBtn.disabled=false;
    var pid=fresh&&fresh.order&&fresh.order.partner_id?fresh.order.partner_id[0]:0;
    if(!pid){askCustomer(target,newM);return;}
    run(target,newM,0);
   }).catch(function(){
    okBtn.disabled=false;
    msg.className='pc-msg err';msg.textContent='مش قادر أتأكد من عميل الفاتورة على السيرفر';
   });
  });
  repaint();
 }).catch(function(e){
  if(!ov.parentNode)return;
  msg.className='pc-msg err';msg.textContent=String((e&&e.message)||e);
 });
}
/* --- the till's own copies of the invoice ------------------------------------------------
   the refund screen keeps its orders in pos.TICKET_SCREEN_STATE.syncedOrders and re-uses the
   copy it built the first time it saw an invoice, so a method changed on the server keeps the
   old text on that screen until the page is reloaded. after a change we put the new method
   into the copy the screen is holding, so the label, the refund prefill and anything else that
   reads the order all show what the server now has. */
function patchClient(orderId,paymentId,before,after){
 try{
  var pos=store();if(!pos)return;
  var was=null,now=null,i;
  for(i=0;i<before.payments.length;i++){if(before.payments[i].id===paymentId){was=before.payments[i];break;}}
  for(i=0;i<after.payments.length;i++){if(after.payments[i].id===paymentId){now=after.payments[i];break;}}
  if(!was||!now)return;
  var oldMid=was.payment_method_id?was.payment_method_id[0]:0;
  var newMid=now.payment_method_id?now.payment_method_id[0]:0;
  var newName=now.payment_method_id?now.payment_method_id[1]:'';
  var pm=(pos.payment_methods_by_id||{})[newMid];
  if(!pm&&pos.payment_methods){for(i=0;i<pos.payment_methods.length;i++){if(pos.payment_methods[i].id===newMid){pm=pos.payment_methods[i];break;}}}
  var amt=num(was.amount);
  function fix(o){
   try{
    var lines=(o&&o.paymentlines)||[],cand=[],k,l,lm;
    for(k=0;k<lines.length;k++){
     l=lines[k];lm=l.payment_method&&l.payment_method.id;
     if(lm===newMid)continue;
     if(Math.abs(num(l.amount)-amt)<0.005)cand.push(l);
    }
    if(!cand.length)return false;
    l=null;
    for(k=0;k<cand.length;k++){if(cand[k].payment_method&&cand[k].payment_method.id===oldMid){l=cand[k];break;}}
    if(!l&&cand.length===1)l=cand[0];
    if(!l)return false;
    if(pm)l.payment_method=pm;
    l.name=newName||(pm&&pm.name)||l.name;
    return true;
   }catch(e){}
   return false;
  }
  var hit=0,want=String(orderId);
  function same(o){return !!o&&String(o.backendId||o.server_id||o.id||'')===want;}
  var st=pos.TICKET_SCREEN_STATE&&pos.TICKET_SCREEN_STATE.syncedOrders;
  if(st&&st.cache){for(var k in st.cache){if(same(st.cache[k])){if(fix(st.cache[k]))hit++;}}}
  if(st&&st.toShow){for(var j=0;j<st.toShow.length;j++){if(same(st.toShow[j])){if(fix(st.toShow[j]))hit++;}}}
  try{(pos.get_order_list()||[]).forEach(function(o){if(same(o)){if(fix(o))hit++;}});}catch(e){}
  L('client copies patched',hit);
 }catch(e){L('patchClient',e&&e.message);}
}
/* credit: a sale on account has to be against a customer */
function isCreditById(methodId){
 try{
  var pos=store(),i,m;
  var arr=(pos&&(pos.payment_methods||pos.paymentMethods))||[];
  for(i=0;i<arr.length;i++){m=arr[i];if(m&&m.id===methodId)return isCreditMethod({name:String(m.name||'')});}
 }catch(e){}
 return false;
}
function isCreditMethod(m){return !!m&&(/customer\s*account/i.test(m.name||'')||/\u0622\u062c\u0644/.test(m.name||''));}
function partnerLabel(p){
 var nm=String(p.name||'').trim();
 if(!nm){var dn=String(p.display_name||'').trim();if(dn&&dn.charAt(0)!=='#')nm=dn;}
 return nm;
}
function partnerPhone(p){return String(p.phone||p.mobile||'').trim();}
/* one row for the list: what the customer is called, the number when the number is the name,
   and the phone underneath when there is one. */
/* one row as he wants to read it: the code first, then the name, like "11 - \u0645\u062d\u0645\u062f".
   a customer with no name shows by its code alone. */
function partnerCode(p){
 var c=String(p.customer_code||p.ref||p.barcode||'').trim();
 return c||String(p.id||'');
}
function partnerRow(p){
 var code=partnerCode(p),nm=String(p.name||p.display_name||'').trim();
 var label=nm?(code+' - '+nm):code;
 return {id:p.id,code:code,name:nm,label:label,phone:partnerPhone(p),named:!!nm,num:code};
}
function sameTerm(row,t){
 if(!t)return true;
 return row.name.toLowerCase().indexOf(t)>=0||row.label.toLowerCase().indexOf(t)>=0||
  row.phone.indexOf(t)>=0||row.code.toLowerCase().indexOf(t)>=0||String(row.id)===t;
}
function sortRows(out,limit){
 /* a cashier reads names first, then the numbered customers, then the rest */
 out.sort(function(a,b){
  if(a.named!==b.named)return a.named?-1:1;
  return String(a.label).localeCompare(String(b.label),'ar',{numeric:true});
 });
 return limit&&out.length>limit?out.slice(0,limit):out;
}
function searchPartnersLocal(term,limit){
 var out=[],pos=store();
 try{
  var all=(pos&&pos.db&&pos.db.partner_by_id)||{},t=String(term||'').trim().toLowerCase();
  for(var k in all){
   var p=all[k];if(!p)continue;
   var row=partnerRow(p);
   if(!sameTerm(row,t))continue;
   out.push(row);
  }
 }catch(e){}
 return sortRows(out,limit);
}
/* the server, not the copies the till loaded at start: a customer added a minute ago shows up
   in this list without the page being reloaded */
function searchPartnersServer(term,limit){
 var t=String(term||'').trim();
 /* every leaf is OR-ed, so the operator count is one less than the number of leaves */
 var leaves=[['name','ilike',t],['phone','ilike',t],['mobile','ilike',t],
  ['customer_code','ilike',t],['ref','ilike',t],['barcode','ilike',t]];
 if(t&&/^\d+$/.test(t))leaves.push(['id','=',parseInt(t,10)]);
 var dom=[];
 for(var i=1;i<leaves.length;i++)dom.push('|');
 dom=dom.concat(leaves);
 return kw('res.partner','search_read',[dom,['name','display_name','phone','mobile','ref','barcode','customer_code']],{limit:limit||40})
  .then(function(rows){
   var out=[];
   for(var i=0;i<(rows||[]).length;i++)out.push(partnerRow(rows[i]));
   return sortRows(out,limit);
  });
}

/* the invoice list keeps showing the method it was read with, so the row is repainted with the
   methods the server confirmed. only the one cell that holds payment-method names is touched:
   every comma-separated part of it must be a method this POS knows. */
function paintRow(invName,newText){
 try{
  if(!newText)return;
  var known={},i,k;
  var ms=methodList();
  for(i=0;i<ms.length;i++)known[ms[i].name]=1;
  var rows=[].slice.call(document.querySelectorAll('.ticket-screen.refund_order_screen .order-table tbody tr'));
  var key=invName?String(invName).replace(/^\D+/,'').replace(/\s/g,''):'';
  for(i=0;i<rows.length;i++){
   var r=rows[i],txt=String(r.innerText||'').replace(/\s/g,'');
   if(key&&txt.indexOf(key)<0)continue;
   var cells=[].slice.call(r.querySelectorAll('td,div,span'));
   for(k=0;k<cells.length;k++){
    var c=cells[k];
    if(c.children.length)continue;
    var v=String(c.textContent||'').trim();
    if(!v||v===newText)continue;
    var parts=v.split(','),ok=true;
    for(var j=0;j<parts.length;j++){if(!known[parts[j].trim()]){ok=false;break;}}
    if(ok){c.textContent=newText;return;}
   }
  }
 }catch(e){}
}
function closeDialog(){
 try{
  var ov=document.getElementById('posxPcOv');
  if(ov){
   if(ov.__key)document.removeEventListener('keydown',ov.__key,true);
   if(ov.parentNode)ov.parentNode.removeChild(ov);
  }
  pending=null;
 }catch(e){}
}
function refreshSoon(){
 setTimeout(function(){try{mountBar();}catch(e){}},400);
 setTimeout(function(){try{mountBar();}catch(e){}},1500);
}

/* ---------- lifecycle ---------- */
function tick(){
 if(!on)return;
 css();
 mountBar();
}
function start(){
 if(mo)return;
 var go=function(){
  if(!document.body){setTimeout(go,300);return;}
  if(mo||!on)return;
  mo=new MutationObserver(function(){
   if(timer)return;
   timer=setTimeout(function(){timer=null;try{tick();}catch(e){}},120);
  });
  mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  tick();
 };
 go();
}
function stop(){
 if(mo){try{mo.disconnect();}catch(e){}mo=null;}
 if(timer){clearTimeout(timer);timer=null;}
 closeDialog();
 removeBar();
 var s=document.getElementById(CSSID);if(s&&s.parentNode)s.parentNode.removeChild(s);
 var t=document.getElementById('posxPcToast');if(t&&t.parentNode)t.parentNode.removeChild(t);
}
/* نسخة تانية من نفس الزر على الصفحة؟ الإضافة القديمة بتحط __posxGateH وبتعمل الشريط بنفسها.
   ساعتها بنسيب المكان وبنقول كده في اللوحة، بدل ما يبقى فيه شريطين وكتابتين على نفس الفاتورة. */
function otherCopy(){
 try{ return !!(window.__posxGateH || (window.__posxPayChg && window.__posxPayChg.__keep!==true)); }catch(e){ return false; }
}
function install(){
 if(on)return;
 if(otherCopy()){ KEEP.standdownOff('payment','زر تغيير طريقة الدفع موجود من الإضافة القديمة على الجهاز ده - القسم ده مامسكش حاجة'); return; }
 on=true;
 window.__posxPayChg={__keep:true,state:function(){return {on:on,busy:busy,methods:methodList().length,sel:selectedInvoice()};},changeLine:changeLine,patchClient:patchClient,open:openDialog};
 try{ if(window.__posxTrailStart) window.__posxTrailStart(); }catch(e){}
 start();
 /* الإضافة القديمة بتتحمّل ملفاتها بعد التحميل بشوية: بنبص تاني مرة واحدة بس بعد 3 ثواني */
 recheck=setTimeout(function(){ recheck=null; if(otherCopy()){ try{ stop(); }catch(e){} on=false; KEEP.standdownOff('payment','زر تغيير طريقة الدفع جاء من الإضافة القديمة بعد ما القسم ده اشتغل - شلت الشريط وسيبت المكان'); } },3000);
}
function remove(){
 if(recheck){ clearTimeout(recheck); recheck=null; }
 try{ stop(); }catch(e){}
 try{ if(window.__posxTrailStop) window.__posxTrailStop(); }catch(e){}
 on=false;
 try{ window.__posxPayChg=null; }catch(e){}
}

KEEP.register({
 name:'payment',
 group:'refund',
 label:'\u062a\u063a\u064a\u064a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639',
 install:install,
 remove:remove
});
if(__pcGate())KEEP.apply('payment');
})();

  /* =====================================================================================
     القسم 7 — منع نافذة الطباعة التلقائية.

     على شاشته: بعد ما يحفظ الفاتورة ويتحقق من الدفع، نافذة الطباعة بتظهر لوحدها. القسم ده بيمنعها
     إنها تظهر من أصلها: مش بيفتحها ويقفلها، ولا بيرسم إطار ويزيله — الطباعة التلقائية مش بتتنفذ
     خالص.

     إزاي: بنلاقي كومبوننت شاشة الإيصال في التيل (اللي عنده الدالتين handleAutoPrint و
     _shouldAutoPrint) وبنلف دالة الطباعة التلقائية على الـprototype بتاعه بحيث ترجع فوراً بدون أي
     عمل. الطباعة اليدوية بتمشي على دالة تانية ومالهاش علاقة، فزر الطباعة اليدوي بيطبع عادي.

     بيستخدم: مفيش سويتش ومفيش تخزين. منقول من:
       print.main.js
     لو شلت القسم ده، نافذة الطباعة بترجع تظهر زي دلوقتي.
     ===================================================================================== */
  (function autoPrintOff() {
    var patched = null;          // { proto, original }
    var observer = null;

    /* كومبوننت شاشة الإيصال: بندور عليه في شجرة الواجهة، بنفس الشرط اللي الأصل بيستخدمه */
    function receiptComponent() {
      try {
        var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
        if (!root) return null;
        var found = null, visited = 0;
        (function walk(node, depth) {
          if (found || !node || depth > 60 || visited > 30000) return;
          visited++;
          var comp = node.component || (node.__owl__ && node.__owl__.component);
          if (comp && typeof comp.handleAutoPrint === 'function' && typeof comp._shouldAutoPrint === 'function') {
            found = comp;
            return;
          }
          var children = node.children || (node.__owl__ && node.__owl__.children);
          if (!children) return;
          var keys = Object.keys(children);
          for (var i = 0; i < keys.length; i++) walk(children[keys[i]], depth + 1);
        })(root.__owl__ ? root.__owl__ : root, 0);
        return found;
      } catch (e) { return null; }
    }

    function applyPatch() {
      if (patched) return true;
      var comp = receiptComponent();
      if (!comp) return false;
      var proto = Object.getPrototypeOf(comp);
      if (!proto || typeof proto.handleAutoPrint !== 'function') return false;
      var original = proto.handleAutoPrint;
      proto.handleAutoPrint = function () {
        /* السويتش بيتقرا وقت النداء نفسه، مش وقت التركيب، عشان لو القسم اتقفل يرجع يطبع فوراً */
        if (KEEP.isOn('print')) return Promise.resolve();
        return original.apply(this, arguments);
      };
      patched = { proto: proto, original: original };
      return true;
    }

    function looksLikeReceipt(node) {
      try {
        if (!node || node.nodeType !== 1) return false;
        if (node.classList && node.classList.contains('receipt-screen')) return true;
        var kids = node.children;
        for (var i = 0; i < kids.length && i < 6; i++) {
          if (kids[i].classList && kids[i].classList.contains('receipt-screen')) return true;
        }
      } catch (e) {}
      return false;
    }

    function startPrint() {
      applyPatch();
      if (observer || !window.MutationObserver || !document.body) return;
      observer = new MutationObserver(function (records) {
        if (patched) { observer.disconnect(); observer = null; return; }
        for (var i = 0; i < records.length; i++) {
          var added = records[i].addedNodes;
          for (var j = 0; j < added.length; j++) {
            if (looksLikeReceipt(added[j])) {
              applyPatch();
              if (patched && observer) { observer.disconnect(); observer = null; }
              return;
            }
          }
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }

    function stopPrint() {
      if (observer) { try { observer.disconnect(); } catch (e) {} }
      observer = null;
      if (patched) {
        try { patched.proto.handleAutoPrint = patched.original; } catch (e) {}
        patched = null;
      }
    }

    KEEP.register({
      name: 'print',
      group: 'print',
      label: 'منع نافذة الطباعة التلقائية',
      install: startPrint,
      remove: stopPrint
    });
    KEEP.apply('print');
    window.__posxKeepPrint = {
      patched: function () { return !!patched; },
      apply: applyPatch
    };
  })();

  /* =====================================================================================
     القسم 8 — المرتجع بالوحدات.

     على شاشته: في شاشة مرتجع الطلبات، تحت سطور الفاتورة، صندوق صغير فيه:
       - سطر عنوان "اختار وحدة الاسترداد" وعلى شماله زر مسح الاختيار (سلة).
       - أزرار الوحدات اللي الصنف بيتنزّل بيها (شريط / علبة / وحدة)، كل زر باسم الوحدة وسعرها.
       - سطر الكمية: أرقام من 1 لحد المتاح لو المتاح 10 أو أقل، وإلا سالب/زائد ومربع كمية
         وزر "الكل".
       - سطر معلومات: المتاح للاسترداد، والمطلوب، والقيمة بالجنيه، وزر "تنفيذ المرتجع".

     إزاي بيشتغل: التيل بيحسب تفصيلة الاسترداد لكل سطر في pos.toRefundLines، وبيعرضها من
     screen._getToRefundDetail(line). الصندوق ده بيكتب qty في نفس التفصيلة، وبيضبط
     orderline.orderUid على uid الطلب المختار، لأن التيل بيشترط الاتنين دول قبل ما يفعّل زرّي
     "مرتجع" و"مرتجع بالكامل":

       getHasItemsToRefund() {
         const order = this.getSelectedSyncedOrder();
         if (!order) return false;
         if (this._doesOrderHaveSoleItem(order)) return true;   // داواتك بترجّع false دايماً
         const total = Object.values(pos.toRefundLines)
           .filter((d) => d.orderline.orderUid === order.uid && !d.destinationOrderUid)
           .map((d) => d.qty).reduce((a, v) => a + v, 0);
         return !pos.isProductQtyZero(total);
       }

     يعني: من غير qty أكبر من صفر لتفصيلة تخص الطلب المختار، الزرّان يفضلوا ميتين. وده اللي
     الميزة القديمة كانت بتعمله بنفسها، ومن غيره مفيش استرداد بالوحدات.

     بيستخدم: مفتاح refund.units، مجموعة refund. منقول من:
       unit.main.js
     لو شلت القسم ده، الصندوق مش بيظهر خلاص، وأزرار التيل ترجع لحالتها زي ما هي.
     ===================================================================================== */
  (function unitRefund() {
    var BOX_ID = 'posx-unit-box';
    var CSS_ID = '__posxKeepUnitCss';
    var state = { on: false, observer: null, screenEl: null, choice: {}, orderUid: null, renderTimer: null };

    /* ---------- دوال صغيرة بتقرا من التيل ---------- */

    /* سعر الوحدة من قائمة أسعار الطلب، ولو مش متاح نرجع للسعر الأساسي */
    function priceOf(pos, product) {
      try {
        var order = pos.get_order();
        var pricelist = (order && order.pricelist) || pos.default_pricelist;
        if (pricelist && product.get_price) {
          var p = product.get_price(pricelist, 1);
          if (typeof p === 'number' && isFinite(p)) return p;
        }
      } catch (e) {}
      return product.lst_price;
    }

    /* اسم الوحدة: آخر حاجة بين قوسين في اسم الصنف، وإلا "وحدة" */
    function unitLabel(product) {
      var m = /\(([^()]*)\)\s*$/.exec(String(product.display_name || product.name || ''));
      return m ? m[1] : 'وحدة';
    }

    /* نسبة الوحدة للصنف الأساسي (الشريط = 20 علبة مثلاً) */
    function ratioOf(product) {
      var r = Number(product && product.ratio);
      return r > 0 ? r : 1;
    }

    /* تقريب لعدد صحيح لو الفرق صغير، عشان 3.0000001 تظهر 3 */
    function tidy(n) {
      var r = Math.round(n);
      return Math.abs(n - r) < 0.01 ? r : n;
    }

    function num(n) {
      return String(Math.round(n * 100) / 100);
    }

    /* الصنف بالمعرّف من قاعدة بيانات التيل: الطريقة الحديثة الأول، وبعدين المفتاح المباشر */
    function productById(pos, id) {
      try {
        if (pos.db && pos.db.get_product_by_id) {
          var p = pos.db.get_product_by_id(id);
          if (p) return p;
        }
      } catch (e) {}
      try {
        if (pos.db && pos.db.product_by_id) return pos.db.product_by_id[id] || null;
      } catch (e) {}
      return null;
    }

    /* وحدات الصنف المتاحة للاختيار: الصنف الأساسي وكل وحداته الأصغر منه */
    function unitProducts(pos, product) {
      if (!product) return [];
      var byId = function (id) { return productById(pos, id); };
      var master = product.master_variant_id;
      master = Array.isArray(master) ? master[0] : master;
      if (product.is_master_variant || !master) master = product.id;
      var ids = [master].concat(product.non_master_variant_ids || []);
      var masterProduct = byId(master);
      if (masterProduct && masterProduct.non_master_variant_ids && masterProduct.non_master_variant_ids.length) {
        ids = [master].concat(masterProduct.non_master_variant_ids);
      }
      var out = [], seen = {};
      ids.forEach(function (id) {
        if (seen[id]) return;
        seen[id] = 1;
        var p = byId(id);
        if (p && ratioOf(p) >= ratioOf(product)) out.push(p);
      });
      out.sort(function (a, b) { return ratioOf(a) - ratioOf(b); });
      return out.length > 1 ? out : [];
    }

    /* ---------- الوصول لشاشة المرتجع ---------- */

    function findScreen() {
      try {
        var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
        if (!root) return null;
        var found = null, visited = 0;
        (function walk(node, depth) {
          if (found || !node || depth > 60 || visited > 30000) return;
          visited++;
          var comp = node.component || (node.__owl__ && node.__owl__.component);
          if (comp && typeof comp.getHasItemsToRefund === 'function' && typeof comp._getToRefundDetail === 'function') {
            found = comp;
            return;
          }
          var children = node.children || (node.__owl__ && node.__owl__.children);
          if (!children) return;
          Object.keys(children).forEach(function (k) { walk(children[k], depth + 1); });
        })(root.__owl__ ? root.__owl__ : root, 0);
        return found;
      } catch (e) { return null; }
    }

    /* السطر المختار في الطلب المختار */
    function currentLine(screen) {
      try {
        var order = screen.getSelectedSyncedOrder();
        if (!order) return null;
        var id = screen.getSelectedOrderlineId();
        var line = order.orderlines.find(function (l) { return l.id === id; });
        return line ? { order: order, line: line } : null;
      } catch (e) { return null; }
    }

    /* تفصيلة الاسترداد مع ضبط orderUid، وهو الشرط اللي التيل بيقراه */
    function detailOf(screen, ctx) {
      var detail = screen._getToRefundDetail(ctx.line);
      if (detail && detail.orderline && !detail.orderline.orderUid) {
        detail.orderline.orderUid = ctx.order.uid;
      }
      return detail;
    }

    /* ---------- الكتابة في التيل ---------- */

    /* بنطلب من التيل يعيد رسم شاشته، عشان أزرار "مرتجع" تحسب حالتها من جديد */
    function refreshTill(screen) {
      try { if (screen && screen.render) screen.render(true); } catch (e) {}
    }

    /* تنفيذ المرتجع: بننادي مسار التيل نفسه (_onDoRefund) اللي بيجهّز طلب الاسترداد
       ويفتح شاشة الدفع. ده نفس الإجراء اللي بيشغّله زر "مرتجع" في التيل، والوحدة القديمة
       كانت بتعتمد عليه بعد ما تكتب الكمية. */
    function runRefund(screen, ctx) {
      try {
        var detail = detailOf(screen, ctx);
        if (!detail || !(detail.qty > 0)) return;
        if (typeof screen._onDoRefund === 'function') { screen._onDoRefund(); return; }
        var el = document.querySelector('.ticket-screen');
        if (el && typeof CustomEvent === 'function') el.dispatchEvent(new CustomEvent('do-refund'));
      } catch (e) {}
    }

    function setQty(screen, ctx, qty) {
      var detail = detailOf(screen, ctx);
      if (!detail || detail.destinationOrderUid) return;
      detail.qty = qty;
      if (detail.orderline) detail.orderline.orderUid = ctx.order.uid;
      refreshTill(screen);
      redraw(screen);
    }

    function clearChoice(screen, ctx) {
      var detail = detailOf(screen, ctx);
      if (!detail || detail.destinationOrderUid) return;
      state.choice[ctx.line.id] = null;
      detail.qty = 0;
      if (detail.orderline) detail.orderline.orderUid = ctx.order.uid;
      refreshTill(screen);
      redraw(screen);
    }

    /* اختيار وحدة: بنحوّل السطر لوحدة تانية بنفس القيمة، وبنحسب الكمية المتاحة بالوحدة دي */
    function chooseUnit(screen, ctx, productId) {
      var pos = screen.env.pos;
      var line = ctx.line;
      var baseRatio = ratioOf(line.product);
      var unit = productById(pos, productId);
      if (!unit) return;
      /* الضغط على نفس الوحدة تاني مش بيلغي، الإلغاء بزر المسح أو بالضغط على الكمية المختارة */
      state.choice[line.id] = productId;
      var detail = detailOf(screen, ctx);
      if (!detail || detail.destinationOrderUid) return;
      detail.qty = 0;
      detail.orderline.productId = productId;
      detail.orderline.price = priceOf(pos, unit);
      detail.orderline.orderUid = ctx.order.uid;
      var free = line.quantity - (line.refunded_qty || 0);
      var available = tidy(free * ratioOf(unit) / baseRatio);
      if (Math.floor(available + 1e-9) === 1) detail.qty = 1;
      refreshTill(screen);
      redraw(screen);
    }

    /* ---------- الرسم ---------- */

    function host() {
      var order = document.querySelector('.ticket-screen .order-container .order');
      if (!order) return null;
      var summary = order.querySelector('.summary');
      if (!summary) return null;
      var box = document.getElementById(BOX_ID);
      if (!box || box.parentNode !== order) {
        if (box && box.parentNode) box.parentNode.removeChild(box);
        box = document.createElement('div');
        box.id = BOX_ID;
        order.insertBefore(box, summary);
      }
      return box;
    }

    function dropBox() {
      var box = document.getElementById(BOX_ID);
      if (box && box.parentNode) box.parentNode.removeChild(box);
    }

    function redraw(screen) {
      if (!state.on) return;
      if (state.renderTimer) { clearTimeout(state.renderTimer); state.renderTimer = null; }
      var box = host();
      if (!box) return;
      var ctx = currentLine(screen);
      if (!ctx) { box.innerHTML = ''; box.dataset.sig = ''; return; }

      var pos = screen.env.pos;
      var line = ctx.line;
      var baseRatio = ratioOf(line.product);
      var units = unitProducts(pos, line.product);
      var detail = detailOf(screen, ctx);
      /* الوحدة المختارة بنقراها من تفصيلة الاسترداد نفسها، مش من ذاكرة الصفحة */
      var chosenId = (detail && detail.orderline && detail.orderline.productId) || null;
      var chosen = chosenId ? productById(pos, chosenId) : null;
      var free = line.quantity - (line.refunded_qty || 0);
      var available = tidy(free * (chosen ? ratioOf(chosen) : 1) / baseRatio);
      var qty = (detail && detail.qty) || 0;
      var unitPrice = priceOf(pos, chosen || line.product);

      /* التوقيع: لو مفيش حاجة اتغيرت مش بنعيد الرسم، عشان المؤشر ما يتهزش */
      var sig = [line.id, chosenId || '-', qty, available, unitPrice, detail && detail.destinationOrderUid].join('|');
      if (box.dataset.sig === sig) return;
      var keepFocus = document.activeElement && document.activeElement.classList &&
        document.activeElement.classList.contains('pu-q') && box.contains(document.activeElement);
      box.dataset.sig = sig;
      box.innerHTML = '';

      /* سطر العنوان وزر المسح */
      var head = document.createElement('div');
      head.className = 'pu-t';
      var title = document.createElement('span');
      title.textContent = 'اختار وحدة الاسترداد';
      head.appendChild(title);
      var clear = document.createElement('button');
      clear.type = 'button';
      clear.className = 'pu-x';
      clear.title = 'مسح الاختيار';
      clear.setAttribute('aria-label', 'مسح الاختيار');
      clear.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>';
      clear.disabled = !chosenId && !(qty > 0);
      clear.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        clearChoice(screen, ctx);
      });
      box.appendChild(head);

      /* أزرار الوحدات */
      var row = document.createElement('div');
      row.className = 'pu-r';
      box.appendChild(row);
      (units.length ? units : [line.product]).forEach(function (unit) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pu-b' + (chosenId && unit.id === chosenId ? ' sel' : '');
        btn.appendChild(document.createTextNode(unitLabel(unit)));
        var small = document.createElement('small');
        small.textContent = num(priceOf(pos, unit)) + ' ' + ((pos.currency && pos.currency.name) || '');
        btn.appendChild(small);
        btn.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          chooseUnit(screen, ctx, unit.id);
        });
        row.appendChild(btn);
      });

      /* سطر الكمية */
      var qrow = document.createElement('div');
      qrow.className = 'pu-n';
      box.appendChild(qrow);
      var max = Math.floor(available + 1e-9);
      function qbtn(text, value, cls) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = text;
        if (cls) b.className = cls;
        b.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          setQty(screen, ctx, value);
        });
        qrow.appendChild(b);
      }
      if (chosen && !(detail && detail.destinationOrderUid) && max >= 1) {
        if (max <= 10) {
          for (var i = 1; i <= max; i++) qbtn(String(i), qty === i ? 0 : i, qty === i ? 'sel' : '');
        } else {
          qbtn('−', Math.max(0, Math.floor(qty) - 1));
          var input = document.createElement('input');
          input.type = 'text';
          input.className = 'pu-q';
          input.setAttribute('inputmode', 'numeric');
          input.setAttribute('autocomplete', 'off');
          input.setAttribute('aria-label', 'الكمية');
          input.maxLength = 4;
          input.value = num(qty);
          ['keydown', 'keypress', 'keyup'].forEach(function (evt) {
            input.addEventListener(evt, function (ev) { ev.stopPropagation(); });
          });
          input.addEventListener('focus', function () { try { input.select(); } catch (e) {} });
          input.addEventListener('input', function () {
            var digits = input.value.replace(/[\u0660-\u0669]/g, function (ch) {
              return String(ch.charCodeAt(0) - 1632);
            }).replace(/\D/g, '');
            var wanted = digits === '' ? 0 : Math.min(max, parseInt(digits, 10) || 0);
            input.value = digits === '' ? '' : String(wanted);
            var now = (detailOf(screen, ctx) || {}).qty || 0;
            if (wanted !== now) setQty(screen, ctx, wanted);
          });
          qrow.appendChild(input);
          if (keepFocus) input.dataset.keepfocus = '1';
          qbtn('+', Math.min(max, Math.floor(qty) + 1));
          qbtn('الكل', qty === max ? 0 : max, qty === max ? 'sel' : '');
        }
      }

      /* سطر المعلومات */
      var info = document.createElement('div');
      info.className = 'pu-i';
      var text = document.createElement('span');
      text.className = 'pu-it';
      var label = unitLabel(chosen || line.product);
      var msg = chosen
        ? 'المتاح للاسترداد: ' + num(available) + ' ' + label
        : 'اختار الوحدة الأول، وبعدين اختار الكمية';
      if (chosen && qty > 0) {
        msg += '  |  المطلوب: ' + num(qty) + ' ' + label + '  |  القيمة: ' + num(qty * unitPrice) + ' جنيه';
      }
      text.textContent = msg;
      info.appendChild(text);
      var go = document.createElement('button');
      go.type = 'button';
      go.className = 'pu-go';
      go.textContent = 'تنفيذ المرتجع';
      go.disabled = !(qty > 0);
      go.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        runRefund(screen, ctx);
      });
      info.appendChild(go);
      info.appendChild(clear);
      box.appendChild(info);

      var again = box.querySelector('.pu-q[data-keepfocus]');
      if (again) {
        try {
          again.focus({ preventScroll: true });
          var n = again.value.length;
          if (again.value === '0') again.select(); else again.setSelectionRange(n, n);
        } catch (e) {}
      }
    }

    /* ---------- التشغيل والإطفاء ---------- */

    function addStyle() {
      if (document.getElementById(CSS_ID)) return;
      var style = document.createElement('style');
      style.id = CSS_ID;
      style.textContent = '.ticket-screen .order-container{display:flex!important;flex-direction:column!important;overflow:hidden!important}' +
        '.ticket-screen .order-container .order-scroller{display:flex!important;flex-direction:column!important;flex:1 1 auto!important;min-height:0!important;height:100%!important;overflow:hidden!important}' +
        '.ticket-screen .order-container .order{display:flex!important;flex-direction:column!important;flex:1 1 auto!important;min-height:0!important;height:100%!important;overflow:hidden!important}' +
        '.ticket-screen .order-container .order .orderlines{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important}' +
        '.ticket-screen .order-container .order>:not(.orderlines){flex:0 0 auto!important}' +
        '#posx-unit-box{box-sizing:border-box;height:136px;overflow:hidden;padding:4px 12px;border-top:1px solid #d9d9d9;border-bottom:1px solid #d9d9d9;text-align:right;direction:rtl}' +
        '#posx-unit-box .pu-t{display:flex;align-items:center;justify-content:space-between;height:18px;font-size:12px;line-height:1.2;margin-bottom:1px}' +
        '#posx-unit-box .pu-t span{opacity:.75}' +
        '#posx-unit-box .pu-x{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;flex:none;width:30px;min-width:30px;height:28px;min-height:28px;margin:0;padding:0;overflow:hidden;border:1px solid #cfcfcf;border-radius:4px;background:#f0eeee;color:#6c6c6c;cursor:pointer}' +
        '#posx-unit-box .pu-x:disabled{opacity:.35;cursor:default}' +
        '#posx-unit-box .pu-x svg{display:block!important;width:16px!important;height:16px!important;max-width:16px!important;max-height:16px!important;flex:none!important;margin:0!important}' +
        '#posx-unit-box .pu-r{display:flex;gap:6px;flex-wrap:wrap}' +
        '#posx-unit-box .pu-b{flex:1 1 0;min-width:70px;padding:2px 6px;border:1px solid #cfcfcf;border-radius:4px;background:#f0eeee;color:inherit;cursor:pointer;text-align:center;font:inherit;line-height:1.25}' +
        '#posx-unit-box .pu-b small{display:block;opacity:.7;font-size:11px}' +
        '#posx-unit-box .pu-b.sel{background:#337ab7;color:#fff;border-color:#337ab7}' +
        '#posx-unit-box .pu-n{display:flex;gap:4px;margin-top:4px;height:30px;direction:ltr}' +
        '#posx-unit-box .pu-n button{flex:1 1 0;min-width:0;padding:0 2px;border:1px solid #cfcfcf;border-radius:4px;background:#f0eeee;color:inherit;cursor:pointer;font:inherit;font-size:15px;line-height:1}' +
        '#posx-unit-box .pu-n button.sel{background:#337ab7;color:#fff;border-color:#337ab7}' +
        '#posx-unit-box .pu-n .pu-q{flex:1.4 1 0;min-width:0;box-sizing:border-box;height:100%;margin:0;padding:0 4px;text-align:center;font:inherit;font-size:16px;font-weight:bold;color:inherit;background:#fff;border:1px solid #cfcfcf;border-radius:4px;outline:none;direction:ltr}' +
        '#posx-unit-box .pu-i{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;height:28px;font-size:12px;line-height:1.3}' +
        '#posx-unit-box .pu-it{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '#posx-unit-box .pu-go{flex:none;padding:2px 10px;height:26px;border:1px solid #337ab7;border-radius:4px;background:#337ab7;color:#fff;font:inherit;font-size:12px;cursor:pointer}' +
        '#posx-unit-box .pu-go:disabled{opacity:.4;cursor:default;background:#f0eeee;color:#6c6c6c;border-color:#cfcfcf}';
      document.head.appendChild(style);
    }

    function paint() {
      if (!state.on) return;
      var screenEl = document.querySelector('.ticket-screen');
      if (!screenEl) { dropBox(); state.screenEl = null; return; }
      if (screenEl !== state.screenEl) {
        if (state.screenEl) {
          try { state.screenEl.removeEventListener('update-selected-orderline', onLinePicked, true); } catch (e) {}
        }
        state.screenEl = screenEl;
        screenEl.addEventListener('update-selected-orderline', onLinePicked, true);
      }
      var screen = findScreen();
      if (!screen) return;
      if (!currentLine(screen)) { dropBox(); return; }
      redraw(screen);
    }

    function onLinePicked() {
      if (state.renderTimer) clearTimeout(state.renderTimer);
      state.renderTimer = setTimeout(function () {
        state.renderTimer = null;
        var screen = findScreen();
        if (screen) redraw(screen);
      }, 60);
    }

    /* «مرتجع بالكامل» لازم يرجّع الفاتورة زي ما اتباعت بالظبط. لو الكاشير مالمسش صندوق
       الوحدة، الوحدة والكمية بيتاخدوا من سطر الفاتورة نفسه - مش من الوحدة اللي الصندوق
       واقف عليها. لو هو اختار وحدة بنفسه، اختياره بيكسب وبنمشي. */
    function mirrorInvoice(screen) {
      var order;
      try { order = screen.getSelectedSyncedOrder(); } catch (e) { return false; }
      if (!order || !order.orderlines) return false;
      var pos = screen.env.pos, changed = false;
      order.orderlines.forEach(function (line) {
        try {
          if (state.choice[line.id]) return;
          var detail = screen._getToRefundDetail(line);
          if (!detail || detail.destinationOrderUid) return;
          var free = tidy(line.quantity - (line.refunded_qty || 0));
          if (!(free > 0)) return;
          var prodId = (line.product && line.product.id) || detail.orderline.productId;
          if (prodId && detail.orderline.productId !== prodId) { detail.orderline.productId = prodId; changed = true; }
          var pr = priceOf(pos, line.product);
          if (pr != null && detail.orderline.price !== pr) { detail.orderline.price = pr; changed = true; }
          if (detail.qty !== free) { detail.qty = free; changed = true; }
          if (detail.orderline.orderUid !== order.uid) { detail.orderline.orderUid = order.uid; changed = true; }
        } catch (e) {}
      });
      if (changed) { try { screen.render(true); } catch (e) {} }
      return changed;
    }

    /* بنسمع الدوسة قبل التيل (capture) عشان القيم تبقى مضبوطة قبل ما التيل يقراها */
    function onFullRefund(ev) {
      try {
        if (!state.on) return;
        var t = ev.target;
        var btn = t && t.closest ? t.closest('.button') : null;
        if (!btn) return;
        if ((btn.textContent || '').trim() !== '\u0645\u0631\u062a\u062c\u0639 \u0628\u0627\u0644\u0643\u0627\u0645\u0644') return;
        var screen = findScreen();
        if (screen) mirrorInvoice(screen);
      } catch (e) {}
    }

    function start() {
      if (state.on) return;
      state.on = true;
      addStyle();
      document.addEventListener('click', onFullRefund, true);
      state.observer = new MutationObserver(function () {
        if (state.renderTimer) return;
        state.renderTimer = setTimeout(function () {
          state.renderTimer = null;
          paint();
        }, 120);
      });
      state.observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      paint();
    }

    function stop() {
      state.on = false;
      try { document.removeEventListener('click', onFullRefund, true); } catch (e) {}
      if (state.observer) { try { state.observer.disconnect(); } catch (e) {} state.observer = null; }
      if (state.renderTimer) { clearTimeout(state.renderTimer); state.renderTimer = null; }
      if (state.screenEl) {
        try { state.screenEl.removeEventListener('update-selected-orderline', onLinePicked, true); } catch (e) {}
        state.screenEl = null;
      }
      dropBox();
      var style = document.getElementById(CSS_ID);
      if (style && style.parentNode) style.parentNode.removeChild(style);
      state.choice = {};
      state.orderUid = null;
    }

    KEEP.register({
      name: 'refund.units',
      group: 'refund',
      label: 'المرتجع بالوحدات',
      install: start,
      remove: stop
    });
    KEEP.apply('refund.units');
    window.__posxKeepUnits = {
      dbg: function () { return { on: state.on, choice: state.choice, orderUid: state.orderUid, sig: (document.getElementById(BOX_ID) || {}).dataset }; },
      redraw: function () { var s = findScreen(); if (s) redraw(s); },
      setQty: function (q) { var s = findScreen(); var c = s && currentLine(s); if (s && c) setQty(s, c, q); }
    };
  })();



  /* =====================================================================================
     القسم 9 — منع رسالة الخطأ عند فتح شاشة البيع (حارس برامج الولاء).

     الحد اللي لازم يتقال بوضوح: الملف ده بيتحمّل بالكليك على الـbookmark، يعني بعد ما الصفحة تكون اتحمّلت.
     أول فتحة لجلسة جديدة بتحصل قبل الكليك، فالقسم ده مش بيمنعها، ومابندّعيش إنه بيحميها.
     اللي بيمسكه: أي حساب مكافآت بيحصل بعد ما الملف يشتغل - تغيير كاشير، طلب جديد بعد الدفع،
     وأي refresh للصفحة بيتعمل بعده. أول فتحة بتتحل بعمل refresh وبعدين كليك على الـbookmark تاني.
     الحل النهائي للأول فتحة محتاج كود يبقى موجود قبل الصفحة من الأساس، وده مش مكان الملف ده.

     على شاشته: مفيش حاجة، وده المقصود. لما شاشة البيع تفتح وبرامج الولاء لسه ماجاتش من
     السيرفر، أودو بيبني أول طلب ويحسب مكافآته قبل ما البيانات توصل، فيقف بـ TypeError ويطلع
     البوب أب الأحمر "Cannot Read Properties Of Undefined (Reading 'Length')" وميقدرش يوصل
     لشاشة الكاشير.

     اللي بيعمله: بيلف دالة أودو اللي بتحسب المكافآت على الطلب. لو برامج الولاء مش موجودة،
     بيرجع من غير ما يعمل حاجة - وأودو نفسه بيرجع فوراً لما مفيش برامج، فمفيش حاجة كانت
     هتحصل واتلغت. لو البرامج موجودة، النداء بيروح لدالة أودو الأصلية بنفس الوسائط ونفس النتيجة.

     بيستخدم: مفتاحه loyalty.guard. لو شلت القسم ده، دالة أودو الأصلية ترجع زي ما هي بالظبط.
     ولو لقى نسخة تانية من نفس الحارس على الصفحة، بيسيب المكان وبيقول كده في اللوحة.
     ===================================================================================== */
  (function loyaltyGuard() {
    var ATTR = 'data-posx-keep-lguard';
    /* بابين في نفس الموديول بيقروا بيانات لسه ماجاتش: _updateRewards بيقرا length، وset_partner
       بيقرا filter. الاتنين بيتقفلوا هنا، لأنهم عيب واحد مش عيبين. */
    var P = null, timer = null, tries = 0;
    var orig = null, own = false, wrap = null;
    var origPartner = null, ownPartner = false, wrapPartner = null;

    function find() {
      try {
        var m = window.odoo && window.odoo.__DEBUG__ && window.odoo.__DEBUG__.services;
        if (!m) return null;
        var R = m['point_of_sale.Registries'], M = m['point_of_sale.models'];
        if (!R || !M || !R.Model || !R.Model.isFrozen || !M.Order) return null;
        var C = R.Model.get(M.Order);
        return C && C.prototype ? C.prototype : null;
      } catch (e) { return null; }
    }
    function wrapIt() {
      if (P) return true;
      var p = find();
      if (!p) return false;
      if (typeof p._updateRewards === 'function') {
        orig = p._updateRewards;
        own = Object.prototype.hasOwnProperty.call(p, '_updateRewards');
        wrap = function () {
          var ps = this && this.pos;
          if (ps && !ps.programs) return;
          return orig.apply(this, arguments);
        };
        p._updateRewards = wrap;
      }
      if (typeof p.set_partner === 'function') {
        origPartner = p.set_partner;
        ownPartner = Object.prototype.hasOwnProperty.call(p, 'set_partner');
        /* set_partner لازم يكمل شغله - العميل بيتكتب على الطلب منه - فمش بنرجّع. بنحط قايمة برامج
           فاضية للحظة النداء بس: أودو نفسه بيتصرف مع القايمة الفاضية كإن مفيش برامج، والعميل
           بيتكتب زي ما هو، وبعدها القيمة الأصلية بترجع كما كانت. */
        wrapPartner = function () {
          var ps = this && this.pos;
          if (ps && !ps.programs) {
            var had = Object.prototype.hasOwnProperty.call(ps, 'programs');
            var prev = ps.programs;
            ps.programs = [];
            try { return origPartner.apply(this, arguments); }
            finally { if (had) ps.programs = prev; else { try { delete ps.programs; } catch (e) {} } }
          }
          return origPartner.apply(this, arguments);
        };
        p.set_partner = wrapPartner;
      }
      P = p;
      return true;
    }
    function loop() {
      timer = null;
      if (P) return;
      if (wrapIt()) return;
      if (++tries < 960) timer = setTimeout(loop, 250);
    }
    function start() {
      if (P || timer) return;
      if (window.__posxLguardLoader) {
        KEEP.standdown('loyalty.guard',
          'حارس الولاء موجود من نسخة تانية على الجهاز ده - القسم ده مامسكش حاجة');
        return;
      }
      window.__posxLguardLoader = 1;
      tries = 0;
      loop();
    }
    function stop() {
      if (timer) { clearTimeout(timer); timer = null; }
      if (P) {
        try {
          if (wrap && P._updateRewards === wrap) {
            if (own) P._updateRewards = orig; else delete P._updateRewards;
          }
          if (wrapPartner && P.set_partner === wrapPartner) {
            if (ownPartner) P.set_partner = origPartner; else delete P.set_partner;
          }
        } catch (e) {}
      }
      P = null; orig = null; wrap = null; origPartner = null; wrapPartner = null;
      try { window.__posxLguardLoader = 0; } catch (e) {}
      try { document.documentElement.removeAttribute(ATTR); } catch (e) {}
    }
    function state() {
      return { on: !!P, installed: !!P, tries: tries, rewards: !!(P && wrap && P._updateRewards === wrap), partner: !!(P && wrapPartner && P.set_partner === wrapPartner) };
    }

    KEEP.register({
      name: 'loyalty.guard',
      group: 'loyalty',
      label: 'منع رسالة الخطأ عند فتح شاشة البيع',
      note: '\u0628\u064a\u0645\u0633\u0643 \u0623\u064a \u062d\u0633\u0627\u0628 \u0645\u0643\u0627\u0641\u0622\u062a \u0628\u0639\u062f \u0645\u0627 \u0627\u0644\u0645\u0644\u0641 \u064a\u0634\u062a\u063a\u0644. \u0623\u0648\u0644 \u0641\u062a\u062d\u0629 \u0644\u0644\u062c\u0644\u0633\u0629 \u0628\u062a\u062d\u0635\u0644 \u0642\u0628\u0644 \u0627\u0644\u0643\u0644\u064a\u0643\u060c \u0641\u0627\u0644\u0642\u0633\u0645 \u062f\u0647 \u0645\u0634 \u0628\u064a\u0645\u0646\u0639\u0647\u0627 - refresh \u0648\u0628\u0639\u062f\u064a\u0646 \u0643\u0644\u064a\u0643 \u062a\u0627\u0646\u064a.',
      install: start,
      remove: stop
    });
    KEEP.apply('loyalty.guard');
    window.__posxKeepLguard = { state: state, stop: stop, start: start };
  })();


  /* =====================================================================================
     القسم 10 — سطر المرتجع الأحمر تحت الإجمالي.

     على شاشته: في شاشة فواتير الاسترداد، تحت الإجمالي اللي التيل بيعرضه، سطر أحمر
     صغير بيقول المرتجع كام للعميل. مفيش سطر لو مفيش سطور محددة للاسترداد.

     منين الرقم: من نفس المكان اللي التيل بياخد منه السعر. لكل سطر اختاره للاسترداد،
     بننادي دالة السعر بتاعة التيل نفسها (get_display_price) بنفس الكمية، فبترجع بنفس الضريبة
     وبنفس الخصم وبنفس التقريب لكل سطر، وبنجمعهم بعد كده. مابنحسبش بمعادلة من عندنا،
     عشان السطر الأحمر والفاتورة اللي بتتعمل مايختلفوش أبداً.

     بيستخدم: مفتاحه refund.total. لو شلت القسم ده، السطر مش بيظهر خلاص ومفيش أي حاجة بتتغير في شاشة الاسترداد.
     ===================================================================================== */
  (function refundTotalLine() {
    var BOX_ID = '__posxKeepRefundTotal';
    var NOTE = 'posx-keep-rn';
    var STYLE_ID = '__posxKeepRefundStyle';
    var RED = '#d9261c';
    var NB = '\u00A0';
    var state = { mo: null, timer: null, last: null };

    function pos() { try { return window.posmodel || null; } catch (e) { return null; } }
    function num(v) { return Math.round((+v || 0) * 100) / 100; }
    function qtyText(q) { return String(Math.abs(q - Math.round(q)) < 0.001 ? Math.round(q) : Math.round(q * 100) / 100); }

    /* شاشة الاسترداد نفسها */
    function refundScreen() {
      try { return document.querySelector('.ticket-screen.refund_order_screen'); } catch (e) { return null; }
    }

    /* السطور المختارة للاسترداد: نفس تعريف التيل — كمية أكبر من صفر ومفيش أمر استرداد لسه.
       القيمة بتتقرا من حساب الضرائب بتاع التيل نفسه، وبندوّر كل سطر لوحده. */
    function marked(p) {
      var map = p.toRefundLines || {};
      var keys = Object.keys(map);
      var out = [], i;
      for (i = 0; i < keys.length; i++) {
        var d = map[keys[i]];
        if (!d || d.destinationOrderUid) continue;
        var q = Math.abs(+d.qty || 0);
        if (!q) continue;
        if (p.isProductQtyZero && p.isProductQtyZero(q)) continue;
        out.push({ key: keys[i], det: d, qty: q, amount: lineAmount(p, d, q) });
      }
      return out;
    }
    function lineAmount(p, d, q) {
      try {
        var ol = d.orderline || {};
        var taxes = (ol.tax_ids || []).map(function (id) { return p.taxes_by_id[id]; }).filter(Boolean);
        var rounding = (p.currency && p.currency.rounding) || 0.01;
        var res = p.compute_all(taxes, +ol.price || 0, q, rounding, true);
        return num(res && res.total_included);
      } catch (e) { return 0; }
    }

    /* ---- السطر الأحمر تحت الإجمالي، بنفس شكل النسخة القديمة: badge + value، قبل سطر الضرائب ---- */
    function totalHost() {
      return document.querySelector('.ticket-screen.refund_order_screen .entry.total');
    }
    function drawTotal(p, list) {
      var box = totalHost();
      var line = document.getElementById(BOX_ID);
      if (!box || !list.length) { if (line && line.parentNode) line.parentNode.removeChild(line); return; }
      var total = 0, i;
      for (i = 0; i < list.length; i++) total += list[i].amount;
      total = num(total);
      var txt;
      try { txt = p.format_currency ? p.format_currency(-total) : null; } catch (e) { txt = null; }
      if (!txt) txt = '-' + total.toFixed(2) + NB + ((p.currency && p.currency.name) || '');
      if (!line) {
        line = document.createElement('div');
        line.id = BOX_ID;
        var b = document.createElement('span'); b.className = 'badge'; b.textContent = '\u0627\u0644\u0645\u0631\u062A\u062C\u0639: ';
        var v = document.createElement('span'); v.className = 'value';
        line.appendChild(b); line.appendChild(v);
        line.style.color = RED; line.style.marginTop = '4px';
      }
      var bv = box.querySelector('.badge');
      if (bv) { var cs = getComputedStyle(bv); line.style.fontSize = cs.fontSize; line.style.fontWeight = cs.fontWeight; }
      var tax = box.querySelector('.subentry');
      if (line.parentNode !== box || (tax && line.nextElementSibling !== tax)) {
        if (line.parentNode) line.parentNode.removeChild(line);
        if (tax) box.insertBefore(line, tax); else box.appendChild(line);
      }
      var val = line.querySelector('.value');
      if (val && val.textContent !== txt) val.textContent = txt;
      var spans = line.querySelectorAll('span');
      for (i = 0; i < spans.length; i++) spans[i].style.color = RED;
    }

    /* ---- السطر الأحمر تحت كل صنف مختار: "مرتجع: 1 شريط" على الشمال والقيمة على اليمين ---- */
    function syncedOrder() {
      try {
        var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
        if (!root || !root.__owl__) return null;
        var found = null;
        var walk = function (n, d) {
          if (!n || found || d > 18) return;
          var c = n.component;
          if (c && typeof c.getSelectedSyncedOrder === 'function') { found = c.getSelectedSyncedOrder() || null; return; }
          var ch = n.children || {};
          for (var k in ch) walk(ch[k], d + 1);
        };
        walk(root.__owl__, 0);
        return found;
      } catch (e) { return null; }
    }
    /* اسم الوحدة: آخر حاجة بين قوسين في اسم الصنف، وإلا "وحدة" */
    function unitWord(p, line) {
      var prod = null;
      try {
        var u = window.__posxKeepUnits;
        if (pick && p.db && p.db.get_product_by_id) prod = p.db.get_product_by_id(pick);
      } catch (e) { prod = null; }
      if (!prod) prod = line.product || (line.get_product ? line.get_product() : null);
      var m = /\(([^()]*)\)\s*$/.exec(String((prod && (prod.display_name || prod.name)) || ''));
      var word = m ? m[1].trim() : '';
      var arabic = { strip: '\u0634\u0631\u064A\u0637', box: '\u0639\u0644\u0628\u0629', unit: '\u0648\u062D\u062F\u0629', pill: '\u0642\u0631\u0635', tablet: '\u0642\u0631\u0635', sachet: '\u0643\u064A\u0633' };
      return arabic[word.toLowerCase()] || word || '\u0648\u062D\u062F\u0629';
    }
    function clearNotes() {
      var x = document.querySelectorAll('li.' + NOTE), i;
      for (i = 0; i < x.length; i++) if (x[i].parentNode) x[i].parentNode.removeChild(x[i]);
    }
    function drawNotes(p, list) {
      var els = document.querySelectorAll('.ticket-screen.refund_order_screen li.orderline');
      var order = syncedOrder();
      if (!list.length || !els.length || !order || !order.orderlines) { clearNotes(); return; }
      if (order.orderlines.length !== els.length) return;
      var byKey = {}, i;
      for (i = 0; i < list.length; i++) byKey[String(list[i].key)] = list[i];
      for (i = 0; i < order.orderlines.length; i++) {
        var l = order.orderlines[i], el = els[i];
        if (!el) continue;
        var item = byKey[String(l.id)];
        var ex = el.querySelector('li.' + NOTE);
        var ul = el.querySelector('ul.info-list');
        if (!item || !ul) { if (ex && ex.parentNode) ex.parentNode.removeChild(ex); continue; }
        if (!ex || ex.parentNode !== ul) {
          if (ex && ex.parentNode) ex.parentNode.removeChild(ex);
          ex = document.createElement('li');
          ex.className = 'info ' + NOTE;
          ex.appendChild(document.createElement('span'));
          ex.appendChild(document.createElement('span'));
          ul.appendChild(ex);
        }
        var left = '\u0645\u0631\u062A\u062C\u0639: ' + qtyText(item.qty) + ' ' + unitWord(p, l);
        var right = '-' + item.amount.toFixed(2) + ' \u062C\u0646\u064A\u0647';
        if (ex.children[0].textContent !== left) ex.children[0].textContent = left;
        if (ex.children[1].textContent !== right) ex.children[1].textContent = right;
      }
    }

    function styleOn() {
      if (document.getElementById(STYLE_ID)) return;
      var s = document.createElement('style');
      s.id = STYLE_ID;
      s.textContent =
        '.ticket-screen.refund_order_screen li.' + NOTE + '{display:flex!important;justify-content:space-between;align-items:center;color:' + RED + '!important;font-weight:600;margin-top:2px}' +
        '.ticket-screen.refund_order_screen li.' + NOTE + ' span{color:' + RED + '!important}';
      (document.head || document.documentElement).appendChild(s);
    }
    function styleOff() {
      var s = document.getElementById(STYLE_ID);
      if (s && s.parentNode) s.parentNode.removeChild(s);
    }

    function draw() {
      var p = pos();
      if (!p || !refundScreen()) { clearAll(); return; }
      var list = marked(p);
      drawTotal(p, list);
      drawNotes(p, list);
    }
    function clearAll() {
      var line = document.getElementById(BOX_ID);
      if (line && line.parentNode) line.parentNode.removeChild(line);
      clearNotes();
    }
    function start() {
      if (state.mo) return;
      styleOn();
      var attach = function () {
        if (state.mo) return;
        if (!document.body) { state.timer = setTimeout(attach, 300); return; }
        state.mo = new MutationObserver(function () {
          if (state.timer) return;
          state.timer = setTimeout(function () { state.timer = null; try { draw(); } catch (e) {} }, 150);
        });
        state.mo.observe(document.body, { childList: true, subtree: true, characterData: true });
        try { draw(); } catch (e) {}
      };
      attach();
    }
    function stop() {
      stopPoll();
      if (state.mo) { try { state.mo.disconnect(); } catch (e) {} state.mo = null; }
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      if (state.sweep) { clearInterval(state.sweep); state.sweep = null; }
      clearAll();
      styleOff();
    }

    KEEP.register({
      name: 'refund.total',
      group: 'refund',
      label: '\u0633\u0637\u0631 \u0627\u0644\u0645\u0631\u062a\u062c\u0639 \u0627\u0644\u0623\u062d\u0645\u0631 \u062a\u062d\u062a \u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a \u0648\u062a\u062d\u062a \u0643\u0644 \u0635\u0646\u0641',
      install: start,
      remove: stop
    });
    KEEP.apply('refund.total');
  })();


/* =====================================================================================
   11. الخصم والسعر الأصلي على سطر الصنف
   بيعمل إيه: على سطر الصنف في السلة، جنب نسبة الخصم اللي التيل راسمها، بيضيف على نفس السطر:
   "· الخصم 1.80 · السعر الأصلي 18.00" — الخصم الأول وبعده السعر الأصلي.
   السطر اللي ملوش خصم مابيتلمسش خالص. ونفس المعلومة في شاشة الاسترداد كسطر صغير تحت الصنف،
   لأن سطور الاسترداد مالهاش سطر خصم زي السلة.
   الأسعار بتتقرا من التيل نفسه: سعر السطر اللي هو راسمه، والسعر قبل الخصم من دالة الأسعار
   بتاعته لو موجودة، وإلا من نسبة الخصم اللي على السطر. مفيش سعر بنحسبه من عندنا غير الضرورة دي.
   مش بيغيّر سعر السطر ولا شكل السطر ولا ارتفاعه: النص بيتحط في آخر سطر الخصم نفسه.
   بيستخدم: مفتاحه discount.line، مجموعة cart.
   ===================================================================================== */
  (function lineDiscountBlock() {
    var CLS = 'posx-keep-disc';
    var ROWCLS = 'posx-keep-drow';
    var CSS_ID = '__posxKeepDiscCss';
    function css() {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.textContent =
        'li.info.' + ROWCLS + '{display:block !important;height:auto !important;min-height:0 !important;' +
        'max-height:none !important;white-space:normal !important;overflow:visible !important;' +
        'line-height:1.4 !important;padding-top:1px !important;padding-bottom:1px !important;}' +
        'li.info.' + ROWCLS + ' > *{display:inline !important;}' +
        'span.' + CLS + '{display:inline !important;white-space:nowrap !important;}';
      (document.head || document.documentElement).appendChild(st);
    }
    function cssOff() {
      var st = document.getElementById(CSS_ID);
      if (st && st.parentNode) st.parentNode.removeChild(st);
    }
    var NB = '\u00A0';
    var WORD = '\u062E\u0635\u0645';
    var DISC = '\u0627\u0644\u062E\u0635\u0645';
    var ORIG = '\u0627\u0644\u0633\u0639\u0631\u00A0\u0627\u0644\u0623\u0635\u0644\u064A';
    var state = { mo: null, timer: null, sweep: null };

    function pos() { try { return window.posmodel || null; } catch (e) { return null; } }
    function money(x) {
      var t = (Math.round((+x || 0) * 100) / 100).toFixed(2).split('.');
      return t[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + t[1];
    }

    /* السعر الأصلي والخصم بنفس أساس السعر اللي السطر بيعرضه */
    function amounts(line) {
      try {
        var d = Number(line.get_discount ? line.get_discount() : 0);
        if (!(d > 0)) return null;
        var shown = Number(line.get_display_price ? line.get_display_price() : 0);
        if (!isFinite(shown)) return null;
        var all = null;
        try { all = line.get_all_prices ? line.get_all_prices() : null; } catch (e) { all = null; }
        var orig = null;
        if (all) {
          if (typeof all.priceWithTaxBeforeDiscount === 'number' && typeof all.priceWithTax === 'number' && Math.abs(all.priceWithTax - shown) < 0.005) orig = all.priceWithTaxBeforeDiscount;
          else if (typeof all.priceWithoutTaxBeforeDiscount === 'number' && typeof all.priceWithoutTax === 'number' && Math.abs(all.priceWithoutTax - shown) < 0.005) orig = all.priceWithoutTaxBeforeDiscount;
        }
        if (orig === null && d < 100) orig = shown / (1 - d / 100);
        if (orig === null || !isFinite(orig)) return null;
        var off = orig - shown;
        if (!(off > 0.004)) return null;
        return { orig: orig, off: off, pct: d };
      } catch (e) { return null; }
    }

    function text(a, withPct) {
      var head = withPct ? ('\u0628\u0640' + NB + a.pct.toFixed(2) + '%' + NB + WORD + NB) : '';
      return head + '\u00B7 ' + DISC + NB + money(a.off) + ' \u00B7 ' + ORIG + NB + money(a.orig);
    }

    /* سطور السلة: كل li.orderline اللي مش جوه شاشة الاسترداد */
    function cartLines() {
      var out = [], all = document.querySelectorAll('li.orderline'), i;
      for (i = 0; i < all.length; i++) {
        if (all[i].closest && all[i].closest('.ticket-screen')) continue;
        out.push(all[i]);
      }
      return out;
    }
    /* سطر الخصم اللي التيل راسمه على الصنف، مش سطر من عندنا */
    function discRow(li) {
      var rows = li.querySelectorAll('li.info'), i;
      for (i = 0; i < rows.length; i++) {
        if (String(rows[i].className).indexOf(CLS) >= 0) continue;
        if ((rows[i].textContent || '').indexOf(WORD) >= 0) return rows[i];
      }
      return null;
    }
    function drop(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
    function clearRowCls(li) {
      try {
        var r = li.querySelectorAll('li.info.' + ROWCLS);
        for (var i = 0; i < r.length; i++) r[i].classList.remove(ROWCLS);
      } catch (e) {}
    }

    function drawCart(p) {
      var order = p.get_order ? p.get_order() : null;
      var lines = (order && order.get_orderlines) ? order.get_orderlines() : [];
      var lis = cartLines();
      if (!lis.length) return;
      if (lines.length !== lis.length) return;
      for (var i = 0; i < lis.length; i++) {
        var li = lis[i], a = amounts(lines[i]), old = li.querySelector('.' + CLS);
        if (!a) { drop(old); clearRowCls(li); continue; }
        var row = discRow(li);
        if (!row) { drop(old); continue; }
        /* النص بتاعنا جوه سطر النسبة بتاع التل نفسه (فوق سطر «بي إن»)، والسطر مسموح له
           يكبر ويلتف فالسطر اللي تحته بينزل معاه بدل ما نصنا يركب عليه. */
        row.classList.add(ROWCLS);
        if (!old) { old = document.createElement('span'); old.className = CLS; }
        if (old.parentNode !== row) row.appendChild(old);
        var t = text(a, false);
        if (old.textContent !== t) old.textContent = t;
      }
    }

    /* شاشة الاسترداد: الطلب المعروض على الشاشة. بنوصله من الشاشة نفسها، ولو مش موجود
       بنسيبها زي ما هي بدل ما نخمّن */
    function refundOrder() {
      try {
        var dbg = window.odoo && window.odoo.__WOWL_DEBUG__;
        var root = dbg && dbg.root;
        if (!root) return null;
        var found = null;
        var walk = function (n, d) {
          if (!n || found || d > 16) return;
          var c = n.component;
          if (c && c.props && c.props.order && c.props.order.get_orderlines) { found = c.props.order; return; }
          var ch = n.children || {};
          for (var k in ch) walk(ch[k], d + 1);
        };
        walk(root.__owl__, 0);
        return found;
      } catch (e) { return null; }
    }
    function drawRefund() {
      var lis = document.querySelectorAll('.ticket-screen li.orderline');
      if (!lis.length) return;
      var order = refundOrder();
      if (!order || !order.get_orderlines) return;
      var lines = order.get_orderlines();
      if (lines.length !== lis.length) return;
      for (var i = 0; i < lis.length; i++) {
        var li = lis[i], a = amounts(lines[i]), old = li.querySelector('li.' + CLS);
        var ul = li.querySelector('ul.info-list');
        if (!a || !ul) { drop(old); continue; }
        if (!old) { old = document.createElement('li'); old.className = CLS + ' info'; ul.appendChild(old); }
        var t = text(a, true);
        if (old.textContent !== t) old.textContent = t;
      }
    }

    function draw() {
      var p = pos();
      if (!p) return;
      try { drawCart(p); } catch (e) {}
      try { drawRefund(); } catch (e) {}
    }
    function inLines(n) {
      for (; n && n !== document.body; n = n.parentNode) {
        if (n.nodeType === 1) {
          var c = String(n.className || '');
          if ((n.tagName === 'UL' && c === 'orderlines') || c.indexOf('orderline') >= 0) return true;
        }
      }
      return false;
    }
    function onChange(recs) {
      try {
        var hit = false;
        for (var i = 0; i < recs.length && !hit; i++) {
          var r = recs[i], t = r.target;
          if (t && t.nodeType === 1 && String(t.className).indexOf(CLS) >= 0) continue;
          if (r.type === 'childList' && r.addedNodes.length === 1 && String(r.addedNodes[0].className).indexOf(CLS) >= 0) continue;
          if (inLines(t) || (t && t.nodeType === 1 && String(t.className) === 'order')) hit = true;
          else if (r.type === 'childList') {
            var a = r.addedNodes;
            for (var j = 0; j < a.length; j++) {
              if (a[j].nodeType === 1 && (String(a[j].className) === 'order' || (a[j].querySelector && a[j].querySelector('li.orderline')))) hit = true;
            }
          }
        }
        if (hit) draw();
      } finally { if (state.mo) { try { state.mo.takeRecords(); } catch (e) {} } }
    }

    function start() {
      if (state.mo) return;
      css();
      var attach = function () {
        if (state.mo) return;
        if (!document.body) { state.timer = setTimeout(attach, 300); return; }
        state.mo = new MutationObserver(onChange);
        state.mo.observe(document.body, { childList: true, subtree: true, characterData: true });
        try { draw(); } catch (e) {}
      };
      attach();
    }
    function stop() {
      if (state.mo) { try { state.mo.disconnect(); } catch (e) {} state.mo = null; }
      cssOff();
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      if (state.sweep) { clearInterval(state.sweep); state.sweep = null; }
      var x = document.querySelectorAll('.' + CLS);
      for (var i = 0; i < x.length; i++) drop(x[i]);
    }

    KEEP.register({
      name: 'discount.line',
      group: 'cart',
      label: '\u0627\u0644\u062E\u0635\u0645 \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0623\u0635\u0644\u064A \u0639\u0644\u0649 \u0633\u0637\u0631 \u0627\u0644\u0635\u0646\u0641',
      install: start,
      remove: stop
    });
    KEEP.apply('discount.line');
  })();


/* =====================================================================================
   12. المرتجع من غير طريقة دفع محددة
   بيعمل إيه: شاشة دفع المرتجع بتفتح من غير أي طريقة دفع مختارة، مهما كانت الفاتورة اتدفعت بيها،
   وهو اللي يختار الطريقة كل مرة. التيل بيحط سطر دفع جاهز بطريقة الفاتورة الأصلية، والقسم ده
   بيشيله أول ما شاشة الدفع تفتح، مرة واحدة لكل أمر مرتجع، وبعد كده مايتدخلش تاني — فاختياره
   هو اللي بيفضل. لو مفيش أمر مرتجع، مابيعملش أي حاجة خالص.
   بيستخدم: مفتاحه refund.nomethod، مجموعة refund.
   ===================================================================================== */
  (function refundNoMethod() {
    var state = { mo: null, timer: null, done: {} };

    function pos() { try { return window.posmodel || null; } catch (e) { return null; } }
    function isRefundOrder(o) {
      try {
        if (!o) return false;
        if (typeof o.isRefund === 'function') return !!o.isRefund();
        return !!(o.get_total_with_tax && o.get_total_with_tax() < 0);
      } catch (e) { return false; }
    }
    function sweep() {
      var p = pos();
      if (!p || !p.get_order) return;
      var o = p.get_order();
      if (!isRefundOrder(o)) return;
      var key = o.uid || o.cid || o.name;
      if (!key || state.done[key]) return;
      var lines = o.get_paymentlines ? o.get_paymentlines() : [];
      if (!lines.length) return;
      for (var i = 0; i < lines.length; i++) {
        try { o.remove_paymentline(lines[i]); } catch (e) {}
      }
      state.done[key] = true;
      try { if (o.trigger) o.trigger('change'); } catch (e) {}
    }
    function onChange() {
      if (state.timer) return;
      state.timer = setTimeout(function () {
        state.timer = null;
        try { if (document.querySelector('.payment-screen')) sweep(); } catch (e) {}
      }, 120);
    }
    function start() {
      if (state.mo) return;
      var attach = function () {
        if (state.mo) return;
        if (!document.body) { state.timer = setTimeout(attach, 300); return; }
        state.mo = new MutationObserver(onChange);
        state.mo.observe(document.body, { childList: true, subtree: true });
        try { if (document.querySelector('.payment-screen')) sweep(); } catch (e) {}
      };
      attach();
    }
    function stop() {
      if (state.mo) { try { state.mo.disconnect(); } catch (e) {} state.mo = null; }
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      if (state.sweep) { clearInterval(state.sweep); state.sweep = null; }
      state.done = {};
    }

    KEEP.register({
      name: 'refund.nomethod',
      group: 'refund',
      label: '\u0627\u0644\u0645\u0631\u062a\u062c\u0639 \u0645\u0646 \u063a\u064a\u0631 \u0637\u0631\u064a\u0642\u0629 \u062f\u0641\u0639 \u0645\u062d\u062f\u062f\u0629',
      install: start,
      remove: stop
    });
    KEEP.apply('refund.nomethod');
  })();


/* =====================================================================================
   13. تفصيل الكمية تحت الكمية الفعلية
   بيعمل إيه: في قائمة الأصناف (عرض الجدول)، تحت الرقم اللي في خانة الكمية الفعلية، بيكتب سطر
   صغير رمادي بيفصّل الرقم على وحدات الصنف زي ما هي متعرّفة على كارت الصنف نفسه: علب وشرائط
   وأقراص/وحدات. مثال: "397 علبة و 2 وحدات". الصنف اللي مالوش تقسيم (مالوش وحدة تانية على الكارت)
   بياخد رقم واحد بوحدته: "43 وحدة".
   الأرقام كلها من التيل: إجمالي أصغر وحدة (total_available_quantity) ونِسَب الوحدات (ratio) من
   كارت الصنف. مفيش تقسيم بنخترعه: لو الباقي مش داخل في وحدة أكبر، بنكتبه بوحدة الصنف الصغيرة.
   مش بيغيّر الرقم نفسه ولا عرض العمود: سطر تحت الرقم جوه نفس الخانة.
   بيستخدم: مفتاحه qty.breakdown، مجموعة cart.
   ===================================================================================== */
  (function qtyBreakdown() {
    var CLS = 'posx-keep-qb';
    var NB = '\u00A0';
    var state = { mo: null, timer: null, sweep: null, busy: 0 };

    function pos() { try { return window.posmodel || null; } catch (e) { return null; } }

    /* كلمة الوحدة من اسم الصنف نفسه: آخر حاجة بين قوسين */
    function kindOf(name) {
      var m = /\(([^()]*)\)\s*$/.exec(String(name || ''));
      var w = m ? m[1].trim().toLowerCase() : '';
      if (w.indexOf('box') >= 0) return 'box';
      if (w.indexOf('strip') >= 0) return 'strip';
      if (w.indexOf('pill') >= 0 || w.indexOf('tab') >= 0) return 'pill';
      if (w.indexOf('sachet') >= 0) return 'sachet';
      if (w.indexOf('unit') >= 0) return 'unit';
      return 'unit';
    }
    function num(n) { return Math.abs(n - Math.round(n)) < 0.001 ? String(Math.round(n)) : (Math.round(n * 10) / 10).toFixed(1); }
    function word(kind, n) {
      var one, two, few, many;
      if (kind === 'box') { one = '\u0639\u0644\u0628\u0629'; two = '\u0639\u0644\u0628\u062A\u064A\u0646'; few = '\u0639\u0644\u0628'; many = '\u0639\u0644\u0628\u0629'; }
      else if (kind === 'strip') { one = '\u0634\u0631\u064A\u0637'; two = '\u0634\u0631\u064A\u0637\u064A\u0646'; few = '\u0634\u0631\u0627\u0626\u0637'; many = '\u0634\u0631\u064A\u0637'; }
      else if (kind === 'pill') { one = '\u0642\u0631\u0635'; two = '\u0642\u0631\u0635\u064A\u0646'; few = '\u0623\u0642\u0631\u0627\u0635'; many = '\u0642\u0631\u0635'; }
      else if (kind === 'sachet') { one = '\u0643\u064A\u0633'; two = '\u0643\u064A\u0633\u064A\u0646'; few = '\u0623\u0643\u064A\u0627\u0633'; many = '\u0643\u064A\u0633'; }
      else { one = '\u0648\u062D\u062F\u0629'; two = '\u0648\u062D\u062F\u062A\u064A\u0646'; few = '\u0648\u062D\u062F\u0627\u062A'; many = '\u0648\u062D\u062F\u0629'; }
      if (n === 1) return num(n) + NB + one;
      if (n === 2) return two;
      if (n >= 3 && n <= 10) return num(n) + NB + few;
      return num(n) + NB + many;
    }

    /* السطر لصنف واحد، أو null لما مفيش حاجة تتكتب */
    /* العيلة: الماستر (العلبة) وكل وحداته التانية. بنوصلها من أي صف، عشان كل صفوف الصنف
       يطلع لها نفس الرقم. */
    function family(p, db) {
      var ids = [], i;
      var master = (p.master_variant_id && p.master_variant_id[0]) ? p.master_variant_id[0] : p.id;
      ids.push(master);
      var mp = db.product_by_id[master];
      var nm = (mp && mp.non_master_variant_ids) || [];
      for (i = 0; i < nm.length; i++) if (ids.indexOf(nm[i]) < 0) ids.push(nm[i]);
      var vs = [];
      for (i = 0; i < ids.length; i++) { var v = db.product_by_id[ids[i]]; if (v) vs.push(v); }
      return vs;
    }
    /* نفس قاعدة الإضافة القديمة بالحرف:
       الأساس = الوحدة اللي نسبتها أكبر (أصغر وحدة)، و T = إجماليها بالوحدة الصغيرة.
       العلب = floor(T / Sz)، والباقي بيتفصّل على المستويات بالترتيب. رقم العلبة نفسه مش داخل
       في الحساب، عشان مايتحسبش مرتين. لو أي نسبة مش بتقسم الأساس بالظبط، مفيش سطر خالص. */
    function textFor(p, db) {
      if (!p) return null;
      var vs = family(p, db), lv = [], S = 0, T = 0, boxQ = 0, boxKind = 'box', i, v, r, q;
      for (i = 0; i < vs.length; i++) {
        v = vs[i]; r = Number(v.ratio);
        q = (typeof v.total_available_quantity === 'number') ? v.total_available_quantity : Number(v.qty_available);
        if (!(r >= 1) || !isFinite(q) || q < 0) return null;
        if (r === 1) { boxKind = kindOf(v.display_name || v.name); boxQ = q; }
        if (r > 1) lv.push({ r: r, kind: kindOf(v.display_name || v.name) });
        /* إجمالي الصنف موجود على كل وحدة بوحدتها. بناخد الإجمالي من أصغر وحدة،
           وعدد العلب المقفولة من صف العلبة نفسه. مفيش جمع صف على صف. */
        if (r > S) { S = r; T = q; }
      }
      /* صنف مالوش تقسيم: رقمه هو بوحدته */
      if (!lv.length) {
        q = (typeof p.total_available_quantity === 'number') ? p.total_available_quantity : Number(p.qty_available);
        if (!isFinite(q) || !(q > 0)) return null;
        return word(kindOf(p.display_name || p.name), q);
      }
      if (!(S >= 1) || !isFinite(T) || !(T > 0)) return null;
      /* كل نسبة لازم تقسم أصغر وحدة بالظبط، وإلا الرقم مايتكتبش */
      for (i = 0; i < lv.length; i++) if (S % lv[i].r !== 0) return null;
      lv.sort(function (a, b) { return a.r - b.r; });
      /* المستوى الصغير من غير اسم (اسمه «Unit» مثلاً): بناخد الكلمة من اسم الصنف نفسه.
         فوار أو ساشيت = أكياس، وتلات مستويات = قرص، وغير كده = وحدة.
         عمرو ما بيرجع لشريط لصنف مفيهوش شريط. */
      if (lv.length && lv[lv.length - 1].kind === 'unit') {
        var fam = '';
        for (i = 0; i < vs.length; i++) fam += ' ' + String(vs[i].display_name || vs[i].name || '');
        if (/sach|\u0641\u0648\u0627\u0631|eff/i.test(fam)) lv[lv.length - 1].kind = 'sachet';
        else if (lv.length >= 3) lv[lv.length - 1].kind = 'pill';
      }
      var boxes = Math.floor(boxQ), rem = T - boxes * S, parts = [];
      if (!(rem >= 0)) rem = 0;
      if (boxes > 0) parts.push(word(boxKind, boxes));
      for (i = 0; i < lv.length && rem > 0; i++) {
        var u = S / lv[i].r, n = Math.floor(rem / u + 1e-9);
        rem -= n * u;
        if (n > 0) parts.push(word(lv[i].kind, n));
      }
      if (rem > 0.001) parts.push(word(lv[lv.length - 1].kind, rem));
      return parts.length ? parts.join(' \u0648') : null;
    }

    function fix(tr) {
      var p = pos();
      if (!p || !p.db) return;
      var td = tr.children && tr.children[3];
      if (!td) return;
      var prod = p.db.product_by_id[tr.getAttribute('data-product-id')];
      if (!prod) return;
      var t = null;
      try { t = textFor(prod, p.db); } catch (e) { t = null; }
      var old = td.querySelector(':scope > div.' + CLS);
      if (t === null) { if (old) td.removeChild(old); return; }
      if (!old) {
        old = document.createElement('div');
        old.className = CLS;
        /* السطر مابيأثرش على عرض العمود خالص: بيتحط فوق الخانة (absolute) جوّه حدودها،
           فالعمود عرضه بييجي من الرقم اللي التل بيرسمه بس — ونفس العرض في التلات تابات.
           قبل كده كان في مسار الجدول فبيوسّع خانة الكمية، والأعمدة كانت بتتحرك مع التاب.
           والنص محصور في الخانة: لو أطول منها بيتقصّ بالنقط ومابيدخلش على العمود اللي جنبه. */
        try { td.style.position = 'relative'; } catch (e) {}
        old.style.cssText = 'position:absolute;left:2px;right:2px;bottom:3px;font-size:12px;font-weight:400;'
          + 'color:#8a8f98;line-height:1.2;text-align:center;box-sizing:border-box;overflow:hidden;'
          + 'white-space:nowrap;text-overflow:ellipsis';
        td.appendChild(old);
      }
      if (old.textContent !== t) old.textContent = t;
    }
    function fixAll() {
      var rs = document.querySelectorAll('tr[data-product-id]');
      state.busy = 1;
      try { for (var i = 0; i < rs.length; i++) { try { fix(rs[i]); } catch (e) {} } }
      finally { state.busy = 0; }
    }
    function onChange(recs) {
      try {
        if (state.busy) return;               // ده تغيير عملناه إحنا، مش رسم جديد
        var hit = false;
        for (var i = 0; i < recs.length && !hit; i++) {
          var r = recs[i], tg = r.target;
          if (tg && tg.nodeType === 1 && String(tg.className).indexOf(CLS) >= 0) continue;
          /* أي كتابة جوه صف صنف (تبديل عرض، فلتر، بحث) معناها إن الخلية اترسمت من جديد */
          if (tg && tg.nodeType === 1 && tg.closest && tg.closest('tr[data-product-id]')) hit = true;
          if (r.type === 'childList') {
            var a = r.addedNodes;
            for (var j = 0; j < a.length; j++) {
              var n = a[j];
              if (n.nodeType === 1 && (n.tagName === 'TR' || (n.querySelector && n.querySelector('tr[data-product-id]')))) { hit = true; break; }
            }
          }
          if (!hit && tg && tg.nodeType === 1 && tg.tagName === 'TD' && tg.cellIndex === 3) hit = true;
        }
        if (hit) { if (state.timer) return; state.timer = setTimeout(function () { state.timer = null; fixAll(); }, 120); }
      } finally { if (state.mo) { try { state.mo.takeRecords(); } catch (e) {} } }
    }
    function start() {
      if (state.mo) return;
      var attach = function () {
        if (state.mo) return;
        if (!document.body) { state.timer = setTimeout(attach, 300); return; }
        state.mo = new MutationObserver(onChange);
        state.mo.observe(document.body, { childList: true, subtree: true, characterData: true });
        try { fixAll(); } catch (e) {}
      };
      attach();
      /* شبكة أمان: التيل هنا بياخد 40-60 ثانية، وأول رسم للجدول ممكن ييجي قبل ما المراقب يتمسك.
         بنعمل مسح كل ثانيتين لأول دقيقة، وبعدها بيقف — مفيش مؤقت بيفضل شغال على التيل. */
      var n = 0;
      state.sweep = setInterval(function () {
        try { if (state.mo) fixAll(); } catch (e) {}
        if (++n >= 30) { clearInterval(state.sweep); state.sweep = null; }
      }, 2000);
    }
    function stop() {
      if (state.mo) { try { state.mo.disconnect(); } catch (e) {} state.mo = null; }
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      if (state.sweep) { clearInterval(state.sweep); state.sweep = null; }
      var x = document.querySelectorAll('div.' + CLS);
      for (var i = 0; i < x.length; i++) if (x[i].parentNode) x[i].parentNode.removeChild(x[i]);
    }

    KEEP.register({
      name: 'qty.breakdown',
      group: 'cart',
      label: '\u062a\u0641\u0635\u064a\u0644 \u0627\u0644\u0643\u0645\u064a\u0629: \u0639\u0644\u0628 \u0648\u0634\u0631\u0627\u0626\u0637 \u0648\u0623\u0642\u0631\u0627\u0635',
      install: start,
      remove: stop
    });
    KEEP.apply('qty.breakdown');
  })();


  /* =====================================================================================
     14. أثر تغيير طريقة الدفع على الفاتورة

     بيعمل إيه: لما طريقة دفع فاتورة تتغير من شريط تغيير طريقة الدفع، بيكتب سطر في «الملاحظات
     الداخلية» على الفاتورة نفسها: الوقت، من إيه لإيه، العميل، والكاشير اللي غيّر. اللي يفتح
     الفاتورة في الباك إند يشوف التغيير، فمحدش يقدر يغيّر طريقة دفع في الخفا.

     ليه هنا بالظبط: pos.order في النسخة دي مالوش chatter (مفيش message_ids أصلاً)، فمفيش سجل
     رسائل على الفاتورة. حقل note هو المكان الوحيد الموجود على الفاتورة اللي بيظهر في فورم الأوردر
     في الباك إند، ومش بيطبع على إيصال العميل (الإيصال بيطبع customer_note بتاع السطور بس). يعني
     مفيش حقل جديد، ومفيش صف دفع جديد، ومفيش أي تغيير في المبلغ أو القيد المحاسبي أو المخزون.

     بيستخدم: مفتاح تغيير طريقة الدفع نفسه (payment). مفيش مفتاح لوحده للأثر.
     مقفول: مفيش أي كتابة خالص؛ والسطور اللي اتكتبت قبل القفل بتفضل على الفواتير (سجلات سيرفر).
     ===================================================================================== */
  (function payTrail() {
    var api = null;
    var TAG = '\u062a\u063a\u064a\u064a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639';
    var HEAD = '\u0623\u062b\u0631 \u062a\u063a\u064a\u064a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639';
    var SEP = '\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500';

    function pos() { try { return window.posmodel || null; } catch (e) { return null; } }
    function rpc(model, method, args, kwargs) {
      return fetch('/web/dataset/call_kw/' + model + '/' + method, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params: { model: model, method: method, args: args || [], kwargs: kwargs || {} }, id: 1 })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.error) { var d = (j.error.data || {}); throw new Error(String(d.message || j.error.message || 'rpc')); }
        return j.result;
      });
    }
    function two(n) { return (n < 10 ? '0' : '') + n; }
    function stamp(d) {
      d = d || new Date();
      var h = d.getHours(), ap = h < 12 ? '\u0635' : '\u0645', h12 = h % 12;
      if (h12 === 0) h12 = 12;
      return two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + h12 + ':' + two(d.getMinutes()) + ' ' + ap;
    }
    function cashier() {
      var p = pos(); if (!p) return '';
      try { if (p.get_cashier) { var c = p.get_cashier(); if (c && c.name) return c.name; } } catch (e) {}
      try { if (p.cashier && p.cashier.name) return p.cashier.name; } catch (e) {}
      try { if (p.user && p.user.name) return p.user.name; } catch (e) {}
      return '';
    }
    /* البلوك: عنوان، وبعده كل حاجة في سطر لوحدها. الملاحظة في فورم الأوردر بتتعرض بحقل نص
       بيحفظ الأسطر (white-space: pre-wrap)، فالسطور بتنزل تحت بعضها زي ما هي مكتوبة هنا. */
    /* سطر واحد عريض لكل تغيير: النوع، الوقت، من إيه لإيه، العميل، الكاشير، الفاتورة - كله في
       سطر واحد مفصول بـ·. علامة RTL مخفية في الأول بتخلي اتجاه السطر من اليمين. */
    function line(ctx) {
      var from = ctx.fromName || ('#' + ctx.fromId);
      var to = ctx.toName || ('#' + ctx.toId);
      var out = [], i;
      out.push(HEAD);
      out.push(stamp());
      out.push(SEP);
      out.push('\u2022 \u0645\u0646: ' + from);
      out.push('\u2022 \u0625\u0644\u0649: ' + to);
      out.push('\u2022 \u0627\u0644\u0639\u0645\u064a\u0644: ' + (ctx.partnerName || '\u0628\u062f\u0648\u0646 \u0639\u0645\u064a\u0644'));
      var c = cashier();
      if (c) out.push('\u2022 \u0627\u0644\u0643\u0627\u0634\u064a\u0631: ' + c);
      if (ctx.orderName) out.push('\u2022 \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629: ' + ctx.orderName);
      for (i = 0; i < out.length; i++) out[i] = '\u200F' + out[i];
      return out.join('\n');
    }
    /* بنقرا الملاحظة الحالية وبنضيف السطر في آخرها؛ لو السطر نفسه موجود مش بنكرره */
    function record(ctx) {
      if (!ctx || !ctx.orderId) return Promise.resolve({ ok: false, why: 'no-order' });
      var text = line(ctx);
      return rpc('pos.order', 'read', [[ctx.orderId], ['note']]).then(function (rows) {
        var cur = (rows && rows[0] && rows[0].note) ? String(rows[0].note) : '';
        if (cur.indexOf(text) >= 0) return { ok: true, skipped: true, text: text };
        var next = cur ? (cur.replace(/\s+$/, '') + '\n\n' + text) : text;
        return rpc('pos.order', 'write', [[ctx.orderId], { note: next }]).then(function () { return { ok: true, text: text }; });
      }).catch(function (e) { return { ok: false, why: String((e && e.message) || e) }; });
    }
    api = { record: record, line: line, cashier: cashier };

    /* مفيش مفتاح لوحده للأثر: هو جوه مفتاح تغيير طريقة الدفع نفسه، عشان المفتاح يملك الميزة
       كلها - الزر والشريط والأثر. مقفول: مفيش كتابة خالص. */
    function start() { window.__posxTrail = api; }
    function stop() { try { if (window.__posxTrail === api) window.__posxTrail = null; } catch (e) {} }
    window.__posxTrailStart = start;
    window.__posxTrailStop = stop;
    try { if (KEEP.isOn && KEEP.isOn('payment')) start(); else stop(); } catch (e) {}
  })();


  /* =====================================================================================
     15. سطر «طريقة الدفع اتغيرت» على شاشة المرتجع

     بيعمل إيه: أول ما طريقة الدفع تتغير من شريطنا، بيظهر تحت الشريط نفسه سطر صغير بلغة التيل:
     «طريقة الدفع اتغيرت: من كاش إلى بنك». بيفضل ظاهر طول ما الشاشة على نفس الفاتورة، وبينزل
     تلقائي لو الشاشة قفلت أو اتغيّرت.

     ليه هنا: الشريط بتاعنا هو المكان الوحيد اللي عارف الفاتورة والطريقة القديمة والجديدة في نفس
     اللحظة اللي التغيير بيحصل فيها. فالسطر معلّق على الشريط، ومش محتاج إن حد يختار فاتورة من جدول
     التيل، ومستحيل يتلغي لو الجدول مارضيش يستقبل كليك.

     إزاي: بنلف دالة patchClient بتاعة القسم 6 (اللي بتتنادى بعد ما التغيير يتأكد على السيرفر،
     وبتاخد الحالة قبل وبعد). من الاتنين بنطلع اسم الطريقة القديمة والجديدة، وبنكتب السطر تحت
     الشريط. مفيش أي تغيير في القسم 6 نفسه، ولو اتقفل السطر بيرجع زي ما كان.

     بيستخدم: مفتاحه refund.paychanged، مجموعة refund.
     مقفول: مفيش سطر خالص، والشريط زي ما هو.
     ===================================================================================== */
  (function payChangedLine() {
    var LINE_ID = 'posxPcChanged';
    var BAR_ID = 'posxPcBar';
    var ACT = '\u062a\u063a\u064a\u064a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639';
    /* عنوان بلوك الأثر كما بيكتبه القسم 14 في ملاحظة الفاتورة - بنقرا بيه التاريخ من الملاحظة. */
    var HEAD = '\u0623\u062b\u0631 \u062a\u063a\u064a\u064a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639';
    var state = { mo: null, timer: null, patched: null, shown: null, seq: 0, poll: null };

    function bar() { return document.getElementById(BAR_ID); }
    function line() { return document.getElementById(LINE_ID); }
    function css() {
      var id = 'posxPcChangedCss';
      if (document.getElementById(id)) return;
      var s = document.createElement('style');
      s.id = id;
      /* السطر جوه الشريط نفسه كسطر تاني: الشريط بياخد ارتفاع تلقائي لما السطر يظهر، عشان مايتقصّش
         ومايتغطاش بأي حاجة فوقه. الارتفاع بيرجع 44px تاني أول ما السطر ينزل. */
      /* شبكة بأعمدة ثابتة: كل خانة في مكانها بالظبط في كل السطور - التاريخ تحت التاريخ،
         والساعة تحت الساعة، والكاشير تحت الكاشير - مهما اختلف طول النص في السطر التاني.
         الفاصل عمود لوحده (حدّ شمال كل خانة) فبيقع على نفس الخط في كل السطور. */
      s.textContent =
        '#' + LINE_ID + '{flex:0 0 auto;align-self:flex-start;box-sizing:border-box;width:100%;padding:1px 8px 4px;margin:0;background:#fff;border-bottom:1px solid #e2e6ea;direction:rtl;' +
        'display:grid;grid-template-columns:132px minmax(0,1fr) minmax(0,1fr) 84px 58px minmax(0,1.1fr);column-gap:0;' +
        'font:400 11px Roboto,Tahoma,Arial,sans-serif;color:#6b7785;line-height:1.6}' +
        '#' + LINE_ID + '>div{display:contents}' +
        '#' + LINE_ID + '>div>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 6px;border-left:1px solid #e8ecef;text-align:right}' +
        '#' + LINE_ID + '>div>span:last-child{border-left:0}';
      (document.head || document.documentElement).appendChild(s);
    }
    function drop() {
      var l = line();
      if (l && l.parentNode) l.parentNode.removeChild(l);
    }
    /* مكان السطر: جوه الـrightpane اللي فيه الشريط، بعد الشريط على طول. الشريط نفسه مايتغيّرش
       ارتفاعه ولا شكله — السطر عنصر لوحده تحته. (الشريط قاعد جوه صندوق ارتفاعه 44px، ولو حطينا
       السطر جواه بيتقصّ أو يتغطى بأزرار الشاشة اللي بعده.) */
    /* مكان السطر: جوه نفس الصندوق اللي فيه الشريط، بعد الشريط على طول. الصندوق ده عمود فليكس،
       فالسطر بياخد ارتفاعه تحته وقائمة الفواتير بتنزل معاه. بره الصندوق (جنب القائمة) السطر
       بيتغطى بقائمة الفواتير ومايتشافش خالص. */
    function host() {
      var b = bar();
      if (!b || !b.parentNode) return null;
      return { box: b.parentNode, bar: b };
    }
    function show(orderId, text) {
      var h = host();
      if (!h) { drop(); return; }
      css();
      var l = line();
      if (!l) { l = document.createElement('div'); l.id = LINE_ID; }
      if (l.parentNode !== h.box || l.previousSibling !== h.bar) h.box.insertBefore(l, h.bar.nextSibling);
      if (l.textContent !== text) l.textContent = text;
      state.shown = String(orderId);
    }
    /* الفاتورة المختارة على الشاشة */
    function selId() {
      try {
        var st = window.__posxPayChg && window.__posxPayChg.state ? window.__posxPayChg.state() : null;
        var sel = st && st.sel;
        if (!sel) return null;
        return sel.id || sel.backendId || sel.server_id || null;
      } catch (e) { return null; }
    }
    /* كل التغييرات المسجلة على الفاتورة، من ملاحظتها على السيرفر: كل واحد بتاريخه وساعته
       والكاشير اللي عمله. السيرفر هو المرجع، فمهما كان عدد التغييرات كلها بتظهر. */
    function readNote(orderId) {
      return fetch('/web/dataset/call_kw/pos.order/read', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params: { model: 'pos.order', method: 'read', args: [[orderId], ['note']], kwargs: {} }, id: 1 })
      }).then(function (r) { return r.json(); }).then(function (j) {
        var rows = j && j.result;
        return (rows && rows[0] && rows[0].note) ? String(rows[0].note) : '';
      }).catch(function () { return ''; });
    }
    function parseNote(note) {
      var out = [], parts = String(note || '').split(HEAD), i;
      for (i = 1; i < parts.length; i++) {
        var b = parts[i];
        var when = (b.match(/(\d{2}\/\d{2}\/\d{4}\s+\d{1,2}:\d{2}\s*[\u0635\u0645])/) || [])[1] || '';
        var from = (b.match(/\u0645\u0646:\s*([^\n\r]+)/) || [])[1] || '';
        var to = (b.match(/\u0625\u0644\u0649:\s*([^\n\r]+)/) || [])[1] || '';
        var who = (b.match(/\u0627\u0644\u0643\u0627\u0634\u064a\u0631:\s*([^\n\r]+)/) || [])[1] || '';
        if (!from && !to) continue;
        var w2 = when.replace(/\s+/g, ' ').trim();
        var dm = w2.match(/^\d{2}\/\d{2}\/\d{4}/);
        out.push({ date: dm ? dm[0] : '', time: dm ? w2.slice(dm[0].length).trim() : w2, from: from.trim(), to: to.trim(), who: who.trim() });
      }
      return out;
    }
    function renderHistory(orderId) {
      /* رقم دورة: لو الكاشير داس فاتورة تانية والرد بتاع الأولى وصل متأخر، بنرميه. */
      var seq = ++state.seq;
      readNote(orderId).then(function (note) {
        if (seq !== state.seq) return;
        var list = parseNote(note), h = host();
        if (!h) return;                       /* الشريط لسه ماجاش: المحاولة الجاية تحطها */
        if (!list.length) { drop(); state.shown = String(orderId); return; }
        css();
        var l = line();
        if (!l) { l = document.createElement('div'); l.id = LINE_ID; }
        if (l.parentNode !== h.box || l.previousSibling !== h.bar) h.box.insertBefore(l, h.bar.nextSibling);
        var html = '', i;
        for (i = list.length - 1; i >= 0; i--) {   /* الأحدث فوق */
          var e = list[i];
          /* كل خانة معزولة لوحدها (FSI … PDI): الأسماء اللاتينية والأرقام جوه سطر عربي كانت
             بتتقلب وتبلع اللي جنبها. وكل خانة <span> في عمودها، فالسطور بتتراص تحت بعضها. */
          html += '<div>' +
            '<span>' + ACT + '</span>' +
            '<span>\u0645\u0646 ' + iso(e.from) + '</span>' +
            '<span>\u0625\u0644\u0649 ' + iso(e.to) + '</span>' +
            '<span>' + iso(e.date) + '</span>' +
            '<span>' + iso(e.time) + '</span>' +
            '<span>' + iso(e.who) + '</span>' +
            '</div>';
        }
        if (l.innerHTML !== html) l.innerHTML = html;
        state.shown = String(orderId);
      });
    }
    function esc(t) {
      return String(t == null ? '' : t).replace(/[&<>]/g, function (c) { return c === '&' ? '&amp;' : (c === '<' ? '&lt;' : '&gt;'); });
    }
    /* عزل ثنائي الاتجاه: U+2068 (FSI) … U+2069 (PDI). كل خانة بتاخد اتجاهها من أول حرف فيها،
       فالكلمة اللاتينية والرقم مايقلبوش السطر ولا يبلعوا اللي جنبهم. */
    function iso(t) {
      t = String(t == null ? '' : t);
      return t ? '\u2068' + esc(t) + '\u2069' : '';
    }
    /* المحاولة الدورية: مش مستنية أي حركة في الصفحة. كل 400 مللي بنبص الفاتورة المختارة،
       ولو اتغيّرت عن اللي معروض بنقرا تاريخها. كده السطر بيظهر مع كل دوسة، مش لما الصدفة
       تجيب حركة DOM في نفس اللحظة. */
    function tick() {
      if (!bar()) { if (line()) drop(); state.shown = null; return; }
      var id = selId();
      if (!id) return;
      if (String(id) === String(state.shown)) return;
      renderHistory(id);
    }
    function sync() { try { tick(); } catch (e) {} }
    function startPoll() {
      if (state.poll) return;
      state.poll = setInterval(function () { try { tick(); } catch (e) {} }, 400);
    }
    function stopPoll() {
      if (state.poll) { clearInterval(state.poll); state.poll = null; }
      state.shown = null;
    }
    /* من حالتي الدفع قبل وبعد: اسم الطريقة القديمة والجديدة */
    function names(before, after, paymentId) {
      var i, was = null, now = null;
      var b = (before && before.payments) || [], a = (after && after.payments) || [];
      for (i = 0; i < b.length; i++) if (b[i].id === paymentId) { was = b[i].payment_method_id || null; break; }
      for (i = 0; i < a.length; i++) if (a[i].id === paymentId) { now = a[i].payment_method_id || null; break; }
      if (!was || !now) return null;
      var f = was[1] || '', t = now[1] || '';
      if (!f || !t || f === t) return null;
      return { from: f, to: t };
    }
    /* السطر بيترسم من المستمع اللي القسم 6 بيناديه بعد ما التغيير يتأكد. القسم 6 بينادي دالته
       الداخلية مش النسخة اللي على window، فلو لفّينا النسخة بس السطر مايظهرش أبداً. */
    function onPatched(orderId, paymentId, before, after) {
      try {
        if (!KEEP.isOn('refund.paychanged')) return;
        var n = names(before, after, paymentId);
        if (n) show(orderId, '\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 \u0627\u062a\u063a\u064a\u0631\u062a: \u0645\u0646 ' + n.from + ' \u0625\u0644\u0649 ' + n.to);
        /* بعد أي تغيير بنعيد القراءة من السيرفر، فالسطر بيبقى هو اللي على الفاتورة مش اللي في الذاكرة */
        state.shown = null;
        setTimeout(function () { try { renderHistory(orderId); } catch (e) {} }, 600);
      } catch (e) {}
    }
    function wrap() {
      if (state.hooked) return true;
      var api = window.__posxPayChg;
      if (!api || typeof api.patchClient !== 'function') return false;
      try { window.__posxPcPatched = onPatched; state.hooked = true; } catch (e) {}
      if (state.patched) return !!state.hooked;
      var orig = api.patchClient;
      var own = Object.prototype.hasOwnProperty.call(api, 'patchClient');
      var fn = function (orderId, paymentId, before, after) {
        var out;
        try { out = orig.apply(this, arguments); } catch (e) { throw e; }
        try {
          if (KEEP.isOn('refund.paychanged')) {
            var n = names(before, after, paymentId);
            if (n) show(orderId, '\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 \u0627\u062a\u063a\u064a\u0631\u062a: \u0645\u0646 ' + n.from + ' \u0625\u0644\u0649 ' + n.to);
          }
        } catch (e) {}
        return out;
      };
      api.patchClient = fn;
      state.patched = { api: api, orig: orig, own: own };
      return true;
    }
    function unwrap() {
      try { if (window.__posxPcPatched === onPatched) delete window.__posxPcPatched; } catch (e) {}
      state.hooked = false;
      if (!state.patched) return;
      try {
        if (state.patched.own) state.patched.api.patchClient = state.patched.orig;
        else delete state.patched.api.patchClient;
      } catch (e) {}
      state.patched = null;
    }
    function start() {
      if (state.mo) return;
      wrap();
      startPoll();
      var attach = function () {
        if (state.mo) return;
        if (!document.body) { state.timer = setTimeout(attach, 300); return; }
        state.mo = new MutationObserver(function () {
          if (state.timer) return;
          state.timer = setTimeout(function () { state.timer = null; try { wrap(); sync(); } catch (e) {} }, 200);
        });
        state.mo.observe(document.body, { childList: true, subtree: true });
        try { sync(); } catch (e) {}
      };
      attach();
    }
    function stop() {
      if (state.mo) { try { state.mo.disconnect(); } catch (e) {} state.mo = null; }
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      if (state.sweep) { clearInterval(state.sweep); state.sweep = null; }
      unwrap();
      drop();
      state.shown = null;
    }

    KEEP.register({
      name: 'refund.paychanged',
      group: 'refund',
      label: '\u0633\u0637\u0631 \u062a\u063a\u064a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 \u0639\u0644\u0649 \u0634\u0627\u0634\u0629 \u0627\u0644\u0645\u0631\u062a\u062c\u0639',
      install: start,
      remove: stop
    });
    KEEP.apply('refund.paychanged');
  })();

  /* =====================================================================================
     16. الأصناف دايماً على القائمة (صفوف) مش المربعات

     بيعمل إيه: أول ما شاشة الأصناف تظهر، وأي مرة التيل يحاول يرجّعها مربعات (بعد بحث أو تصفية)،
     بيدوس زر القائمة اللي في الشاشة نفسه، فالأصناف تفضل صفوف.

     ليه بالدوس مش بتغيير حالة من تحت: زرين العرض هما اللي بيقروا الحالة، والدوس هو نفسه اللي
     بيعمله الكاشير بإيده، فمفيش حالة مخفية بنغيّرها في ضهر التيل.

     بيستخدم: مفتاحه items.listview، مجموعة search.
     مقفول: مفيش أي دوس خالص، والتيل زي ما هو بالظبط.
     ===================================================================================== */
  (function itemsListView() {
    var state = { mo: null, timer: null, boot: null };
    var lastKeyAt = 0;
    try {
      document.addEventListener('keydown', function () { lastKeyAt = Date.now(); }, true);
      document.addEventListener('input', function () { lastKeyAt = Date.now(); }, true);
    } catch (e) {}

    /* المربعات بتاعة نتايج البحث بتتقفل لوحدها: المربع الواحد هو ARTICLE.product مباشر جوه
       DIV.product-list، والجدول اللي تحته هو DIV.product_list (بشرطة تحت) - أسماء متشابهة
       ومختلفة. فبنخفي المربعات المباشرة بس، والجدول بيفضل زي ما هو وبيعرض نفس النتيجة. */
    function css() {
      var id = 'posxKeepListCss';
      if (document.getElementById(id)) return;
      var st = document.createElement('style');
      st.id = id;
      st.textContent =
        '.products-widget .product-list > .product{display:none !important}' +
        /* الصندوق الفاضي تحت القائمة: حاوية المربعات نفسها بتفضل واخدة مساحة كبيرة
           (3183 بكسل في القياس) حتى بعد ما خفينا كروتها، فبنشيلها كلها. */
        '.products-widget .product-list-container > div.product-list:not(.sh_product_list_main){display:none !important}' +
        /* اتشال من هنا: كنا بنخلي ارتفاع حاوية الأصناف على قد المحتوى (height:auto) عشان نشيل
           المساحة البيضا تحت آخر صف. التل نفسه بيحدد ارتفاعها بنسبة 68% من العمود، وهي وعاء
           التمرير بتاع القائمة — وأول ما بقى ارتفاعها على قد المحتوى بقت القائمة تطلع بره
           حدودها وترسم فوق السلة وقت التمرير (شكوى علاء، 18 ديسمبر). مفيش أي تغيير في
           الارتفاع من عندنا خلاص؛ المساحة اللي تحت آخر صف بتتعالج باللون في paintPane بس. */
        '.products-widget .suggestion-list{background:transparent !important;border:none !important;box-shadow:none !important}' +
        /* المستطيل الأبيض تحت آخر صف: جوه .suggestion-list فيه حاوية أصناف تانية خلفيتها بيضا،
           وعمود الأصناف نفسه خلفيته بيضا. الاتنين بقوا شفافين وبلون الصفحة، فالمساحة اللي بعد
           آخر صف بتبقى لون الصفحة. */
        '.products-widget .product-list-container{background:transparent !important}' +
        '.products-widget .suggestion-list .product-list-container{background:transparent !important;box-shadow:none !important}';
      (document.head || document.documentElement).appendChild(st);
    }
    function noCss() {
      var st = document.getElementById('posxKeepListCss');
      if (st && st.parentNode) st.parentNode.removeChild(st);
      var cs = document.querySelectorAll('.posx-short');
      for (var j = 0; j < cs.length; j++) cs[j].classList.remove('posx-short');
      showSuggestionBox();
      paintPane(false);
      var cs2 = document.querySelectorAll('.products-widget .product-list-container');
      for (var k = 0; k < cs2.length; k++) cs2[k].style.removeProperty('height');
      var sl2 = document.querySelectorAll('.products-widget .suggestion-list');
      for (var k2 = 0; k2 < sl2.length; k2++) sl2[k2].style.removeProperty('display');
    }
    /* الحاوية على قد المحتوى لما الصفوف ماتملاهاش */
    function fitList() {
      var c = document.querySelector('.products-widget .product-list-container');
      if (!c) return;
      var rows = c.querySelectorAll('tr[data-product-id]');
      if (!rows.length) { c.classList.remove('posx-short'); return; }
      var last = rows[rows.length - 1];
      var cr = c.getBoundingClientRect(), lr = last.getBoundingClientRect();
      /* المستطيل الأبيض اللي تحت آخر صف: الصفوف لما ماتملاش الحاوية، الأبيض اللي بيبان هو
         خلفية عمود الأصناف نفسه. لو الصفوف واصلة لآخر الحاوية بنسيب العمود زي ما التيل عمله،
         ولو فيه مساحة فاضية بنلوّن العمود بلون الصفحة عشان مايبقاش مستطيل أبيض. */
      c.classList.remove('posx-short');
      paintPane(false);
      hideEmptySuggestionBox();
      /* الشريط الرمادي وزرار «البحث عن المزيد» بنسيبهم زي الأصل: الزرار أهم من الشريط. */
    }
    /* المستطيل الأبيض اللي تحت آخر صف مش الحاوية: عمود الأصناف نفسه (.rightpane) خلفيته
       بيضا، فلما الحاوية تقصر بيبان الأبيض اللي وراها. لما الصفوف ماتملاش العمود بنخلي
       خلفية العمود نفس لون الصفحة (246,247,250)، ولما تملأ العمود بنرجّعها زي الأصل. */
    var PAGE_BG = 'rgb(246, 247, 250)';
    function paintPane(on) {
      var c = document.querySelector('.products-widget .product-list-container');
      var rp = c && c.closest ? c.closest('.rightpane') : null;
      if (!rp) return;
      if (on) {
        if (rp.getAttribute('data-posx-bg') === null) rp.setAttribute('data-posx-bg', rp.style.backgroundColor || '');
        /* خلفية العمود في التل متحددة بـ!important، فلازم نكتب بـ!important وإلا السطر مش بيتنفذ */
        rp.style.setProperty('background-color', PAGE_BG, 'important');
      } else if (rp.getAttribute('data-posx-bg') !== null) {
        var prev = rp.getAttribute('data-posx-bg');
        if (prev) rp.style.setProperty('background-color', prev, 'important');
        else rp.style.removeProperty('background-color');
        rp.removeAttribute('data-posx-bg');
      }
    }
    /* الصندوق الأبيض الفاضي تحت القائمة مش الحاوية الرئيسية: جوه .suggestion-list فيه
       حاوية أصناف تانية (178 بكسل وخلفية بيضا) بتفضل فاضية لما مفيش اقتراحات، فبتظهر
       مستطيل أبيض تحت آخر صف. بنخفيها لما تبقى فاضية بس، ولو فيها نتايج بنسيبها. */
    function hideEmptySuggestionBox() {
      var list = document.querySelectorAll('.products-widget .suggestion-list .product-list-container');
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        var has = el.querySelector('tr[data-product-id]');
        var btn = el.querySelector('.search-more-button, button, a');
        var txt = (el.innerText || '').trim();
        el.style.display = (has || btn || txt) ? '' : 'none';
      }
    }
    function showSuggestionBox() {
      var list = document.querySelectorAll('.products-widget .suggestion-list .product-list-container');
      for (var i = 0; i < list.length; i++) list[i].style.display = '';
    }
    function force() {
      css();
      fitList();
      var g = document.querySelector('.product_grid_view');
      var l = document.querySelector('.product_list_view');
      if (!g || !l) return;
      if (String(l.className).indexOf('highlight') >= 0) return;   // القائمة شغالة أصلاً
      try { l.click(); } catch (e) {}
    }
    function start() {
      if (state.mo) return;
      var attach = function () {
        if (state.mo) return;
        if (!document.body) { state.timer = setTimeout(attach, 300); return; }
        /* الكاشير بيكتب؟ منعملش أي قياس ولا تعديل في اللحظة دي: أي قراءة/كتابة على التخطيط
           وسط الكتابة هي اللي بتحسّس إن الحروف بتتأخر. بنستنى 450 مللي بعد آخر ضغطة. */
        state.mo = new MutationObserver(function () {
          if (state.timer) return;
          var idle = (Date.now() - lastKeyAt) > 400;
          state.timer = setTimeout(function () {
            state.timer = null;
            try {
              if ((Date.now() - lastKeyAt) < 300) return;
              force();
            } catch (e) {}
          }, idle ? 150 : 450);
        });
        state.mo.observe(document.body, { childList: true, subtree: true });
        try { force(); } catch (e) {}
      };
      attach();
      /* التيل بياخد 40-60 ثانية، والزرين ممكن يظهروا متأخرين: بنحاول كل ثانية لأول دقيقة */
      var n = 0;
      state.boot = setInterval(function () {
        try { force(); } catch (e) {}
        if (++n >= 60) { clearInterval(state.boot); state.boot = null; }
      }, 1000);
    }
    function stop() {
      if (state.mo) { try { state.mo.disconnect(); } catch (e) {} state.mo = null; }
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      if (state.boot) { clearInterval(state.boot); state.boot = null; }
      noCss();
    }

    KEEP.register({
      name: 'items.listview',
      group: 'search',
      label: '\u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u062f\u0627\u064a\u0645\u0627\u064b \u0642\u0627\u0626\u0645\u0629 (\u0635\u0641\u0648\u0641)',
      install: start,
      remove: stop
    });
    KEEP.apply('items.listview');
  })();

  /* =====================================================================================
     17. علامة «!» الحمرا على الأصناف اللي رصيدها صفر

     بيعمل إيه: أي صنف ورصيده صفر بياخد دايرة حمرا صغيرة فيها «!» قبل اسمه في القائمة، وعلى
     الكارت في العرض بالمربعات. ورقم الرصيد نفسه بيتلوّن بنفس أحمر العلامة، عشان العين تلاقيه
     من غير ما تدوّر. علامة بصرية بس.

     مكانها وحجمها زي القديم بالظبط: في القائمة قبل الاسم جوه خانة الاسم (22 بكسل، جوه النص،
     مش طايرة فوقه)، وعلى الكارت 30 بكسل في الركن. مفيش أي كتابة في أودو.

     بيستخدم: مفتاحه stock.flag، مجموعة search.
     مقفول: مفيش أي علامة ولا لون، والقائمة زي ما هي.
     ===================================================================================== */
  (function stockFlag() {
    var CLS = 'posx-zero';          // على الصنف نفسه: الصف أو الكارت
    var CELL = 'posx-flagcell';     // خانة الاسم
    var QTY = 'posx-flagqty';       // خانة الرصيد
    var state = { mo: null, timer: null, sweep: null, busy: 0 };

    function css() {
      var id = 'posxStockFlagCss';
      if (document.getElementById(id)) return;
      var st = document.createElement('style');
      st.id = id;
      st.textContent =
        'tr.' + CLS + '>td.' + CELL + '::before{content:"!";display:inline-block;' +
        'width:22px;height:22px;line-height:22px;border-radius:50%;background:#d32f2f;color:#fff;' +
        'font:900 15px/22px Tahoma,Arial,sans-serif;text-align:center;margin:0 6px;vertical-align:middle}' +
        'tr.' + CLS + '>td.' + QTY + '{color:#d32f2f!important;font-weight:900!important}' +
        'article.product.' + CLS + '{position:relative}' +
        'article.product.' + CLS + '::after{content:"!";position:absolute;top:6px;right:6px;' +
        'width:30px;height:30px;border-radius:50%;background:#d32f2f;color:#fff;' +
        'font:900 20px/30px Tahoma,Arial,sans-serif;text-align:center;z-index:5;pointer-events:none}';
      (document.head || document.documentElement).appendChild(st);
    }
    function dropCss() {
      var st = document.getElementById('posxStockFlagCss');
      if (st && st.parentNode) st.parentNode.removeChild(st);
    }
    function productOf(id) {
      try {
        var db = KEEP.db();
        return (db && db.product_by_id && db.product_by_id[id]) || null;
      } catch (e) { return null; }
    }
    function qtyOf(id) {
      var p = productOf(id);
      if (!p) return null;
      var q = (typeof p.total_available_quantity === 'number') ? p.total_available_quantity : Number(p.qty_available);
      return isFinite(q) ? q : null;
    }
    function nameOf(id) {
      var p = productOf(id);
      var dn = p ? String(p.display_name || p.name || '').trim() : '';
      return dn.replace(/^\s*\[[^\]]*\]\s*/, '');
    }
    /* خانة الاسم: الخانة اللي نصّها هو اسم الصنف، وإلا التانية */
    function nameCell(tr) {
      var dn = nameOf(tr.getAttribute('data-product-id'));
      var tds = tr.children;
      if (dn) {
        for (var i = 0; i < tds.length; i++) {
          var tx = (tds[i].textContent || '').replace(/!/g, '').trim();
          if (tx === dn || tx === String(dn)) return tds[i];
        }
      }
      return tds.length > 1 ? tds[1] : null;
    }
    /* خانة الرصيد: من عنوان العمود، مرة واحدة لكل جدول */
    var CIC = null;
    function qtyCell(tr) {
      try {
        var tb = tr.closest && tr.closest('table');
        if (!tb) return null;
        if (CIC && CIC.t === tb) return tr.children[CIC.i] || null;
        var th = tb.querySelectorAll('th');
        for (var i = 0; i < th.length; i++) {
          var x = (th[i].textContent || '').toLowerCase();
          /* اسم العمود عندنا «الكمية الفعلية»، وفي نسخ تانية «في اليد» أو On Hand */
          if (x.indexOf('on hand') >= 0 || x.indexOf('في اليد') >= 0 || x.indexOf('فياليد') >= 0 ||
              x.indexOf('الكمية') >= 0 || x.indexOf('الكميه') >= 0) {
            CIC = { t: tb, i: i };
            return tr.children[i] || null;
          }
        }
      } catch (e) {}
      return null;
    }
    function addClass(el, c) {
      if (el && String(el.className).indexOf(c) < 0) el.className = (el.className ? el.className + ' ' : '') + c;
    }
    function delClass(el, c) {
      if (el && String(el.className).indexOf(c) >= 0) el.className = String(el.className).replace(c, '').trim();
    }
    function markRow(tr) {
      var zero = (function () { var q = qtyOf(tr.getAttribute('data-product-id')); return q !== null && q <= 0; })();
      if (zero) {
        addClass(tr, CLS);
        addClass(nameCell(tr), CELL);
        addClass(qtyCell(tr), QTY);
      } else {
        delClass(tr, CLS);
        delClass(nameCell(tr), CELL);
        delClass(qtyCell(tr), QTY);
      }
    }
    function markCard(card) {
      var q = qtyOf(card.getAttribute('data-product-id'));
      if (q !== null && q <= 0) addClass(card, CLS);
      else delClass(card, CLS);
    }
    function scan() {
      state.busy = 1;
      CIC = null;
      try {
        var rows = document.querySelectorAll('tr[data-product-id]');
        for (var i = 0; i < rows.length; i++) { try { markRow(rows[i]); } catch (e) {} }
        var cards = document.querySelectorAll('article.product[data-product-id]');
        for (var j = 0; j < cards.length; j++) { try { markCard(cards[j]); } catch (e) {} }
      } finally { state.busy = 0; }
    }
    function start() {
      if (state.mo) return;
      css();
      var attach = function () {
        if (state.mo) return;
        if (!document.body) { state.timer = setTimeout(attach, 300); return; }
        state.mo = new MutationObserver(function () {
          if (state.busy || state.timer) return;
          state.timer = setTimeout(function () { state.timer = null; try { scan(); } catch (e) {} }, 150);
        });
        state.mo.observe(document.body, { childList: true, subtree: true });
        try { scan(); } catch (e) {}
      };
      attach();
      var n = 0;
      state.sweep = setInterval(function () {
        try { scan(); } catch (e) {}
        if (++n >= 30) { clearInterval(state.sweep); state.sweep = null; }
      }, 2000);
    }
    function stop() {
      if (state.mo) { try { state.mo.disconnect(); } catch (e) {} state.mo = null; }
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      if (state.sweep) { clearInterval(state.sweep); state.sweep = null; }
      var els = document.querySelectorAll('.' + CLS);
      for (var i = 0; i < els.length; i++) els[i].classList.remove(CLS);
      var cs = document.querySelectorAll('.' + CELL);
      for (var j = 0; j < cs.length; j++) delClass(cs[j], CELL);
      var qs = document.querySelectorAll('.' + QTY);
      for (var k = 0; k < qs.length; k++) delClass(qs[k], QTY);
      dropCSSAndReset();
    }
    function dropCSSAndReset() {
      CIC = null;
      dropCss();
    }
    KEEP.register({
      name: 'stock.flag',
      group: 'search',
      label: 'علامة «!» الحمرا على الأصناف اللي رصيدها صفر',
      install: start,
      remove: stop
    });
    KEEP.apply('stock.flag');
  })();

  /* =====================================================================================
     18. علامة «!» الرمادية على كل صنف: رصيد الفروع التانية

     بيعمل إيه: كل صنف في القائمة وفي العرض بالمربعات بياخد علامة صغيرة رمادية «!» قبل اسمه.
     العلامة دي رسم بس: مفيش أي طلب للسيرفر وقت الرسم، ولا حتى واحد، عشان القائمة ما تتقلش.

     أول ما الكاشير يدوس على العلامة، بنسأل عن الصنف ده لوحده: رصيده في الفروع التانية بس (الفرع
     اللي التيل واقف عليه بيتشال من الحساب)، وبيتعرضوا في لوحة صغيرة قصاد الصنف بالكلام اللي
     بنستخدمه في التيل نفسه (علبة وشريط وقرص). دوسة تانية على نفس الصنف في خلال دقيقتين بتبقى
     فورية من الكاش.

     قراءة بس: مفيش أي كتابة في أودو. والدوسة على العلامة مابتدخلش الصنف في الفاتورة.

     بيستخدم: مفتاحه stock.stores، مجموعة search.
     مقفول: مفيش أي علامة ولا لوحة، والقائمة زي ما هي.
     ===================================================================================== */
  (function stockStores() {
    var MARK = 'posx-stores-mark';
    var PANEL = 'posxStoresPanel';
    var TTL = 3 * 60 * 1000;
    var state = { mo: null, timer: null, sweep: null, busy: 0, panel: null, hideT: null,
                  cache: {}, wh: null, whP: null, cur: null, doc: null, scroll: null, hover: 0 };

    /* ---- الطلبات: نفس مسار الصفحة، قراءة بس ---- */
    function call(model, method, args, kwargs) {
      return fetch('/web/dataset/call_kw/' + model + '/' + method, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ jsonrpc: '2.0', method: 'call',
          params: { model: model, method: method, args: args, kwargs: kwargs || {} } })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j.error) throw new Error((j.error.data && j.error.data.message) || j.error.message || 'rpc');
        return j.result;
      });
    }

    /* ---- الفروع: مرة واحدة في العمر، وبتتخزن ---- */
    var NAMES = { OSCAR: 'أوسكار', SUZAN: 'سوزان', MATAF: 'مطافي' };
    var ORDER = ['OSCAR', 'SUZAN', 'MATAF'];

    function initWh() {
      if (state.wh) return Promise.resolve(state.wh);
      if (state.whP) return state.whP;
      state.whP = call('stock.warehouse', 'search_read', [[]], { fields: ['name', 'code'], context: { active_test: false } })
        .then(function (whs) {
          return call('stock.location', 'search_read', [[['usage', '=', 'internal']]],
            { fields: ['warehouse_id'], context: { active_test: false } })
            .then(function (locs) {
              var byId = {}, locWh = {};
              (whs || []).forEach(function (w) { byId[w.id] = w; });
              (locs || []).forEach(function (l) { if (l.warehouse_id) locWh[l.id] = l.warehouse_id[0]; });
              var pos = KEEP.pos();
              var cl = pos && pos.config && pos.config.location_id;
              var cid = cl && (Array.isArray(cl) ? cl[0] : cl);
              state.wh = { byId: byId, locWh: locWh };
              state.cur = cid && locWh[cid] ? locWh[cid] : null;
              return state.wh;
            });
        });
      state.whP.catch(function () { state.whP = null; });
      return state.whP;
    }
    function whName(w) {
      var c = String((w && w.code) || '').toUpperCase();
      return NAMES[c] || (w && w.name) || '';
    }
    function others() {
      var byId = state.wh.byId;
      var ids = Object.keys(byId).map(Number).filter(function (i) { return i !== state.cur; });
      ids.sort(function (a, b) {
        var x = ORDER.indexOf(String((byId[a] || {}).code || '').toUpperCase());
        var y = ORDER.indexOf(String((byId[b] || {}).code || '').toUpperCase());
        return (x < 0 ? 9 : x) - (y < 0 ? 9 : y);
      });
      return ids;
    }

    /* ---- الكمية بالكلام: علبة وشريط وقرص، زي باقي التيل ---- */
    function boxWord(n) { return n === 1 ? 'علبة' : n === 2 ? 'علبتين' : (n >= 3 && n <= 10) ? n + ' علب' : n + ' علبة'; }
    function stripWord(n) { return n === 1 ? 'شريط' : n === 2 ? 'شريطين' : (n >= 3 && n <= 10) ? n + ' شرائط' : n + ' شريط'; }
    function pillWord(n) { return n === 1 ? 'قرص' : n === 2 ? 'قرصين' : (n >= 3 && n <= 10) ? n + ' اقراص' : n + ' قرص'; }

    /* variants: [{id, display_name, ratio}]، و qty: {variantId: الكمية} لفرع واحد.
       بترجع الكلام، أو null لما الحساب مش مضمون. */
    function wordOf(variants, qty) {
      var boxes = 0, boxSeen = false, levels = {}, bad = false, any = false;
      for (var kq in qty) { if (qty[kq]) any = true; }
      if (!any) return 'لا يوجد';
      variants.forEach(function (v) {
        var q = qty[v.id] || 0, r = Number(v.ratio) || 0;
        var name = v.display_name || '';
        if (/\(\s*box\s*\)\s*$/i.test(name)) {
          if (boxSeen && boxes && q) bad = true;
          boxSeen = true; boxes += q; return;
        }
        if (r > 1) {
          var key = String(r);
          var lv = levels[key] || (levels[key] = { r: r, q: 0, pill: false });
          lv.q += q;
          if (/\(\s*pill\s*\)\s*$/i.test(name)) lv.pill = true;
          return;
        }
        if (q) bad = true;                        // رصيد في وحدة من غير نسبة معروفة
      });
      if (bad) {
        if (variants.length === 1 && !/\(\s*(box|pill|unit)\s*\)\s*$/i.test(variants[0].display_name || '') &&
            !(Number(variants[0].ratio) > 1)) {
          var only = qty[variants[0].id] || 0;
          return only > 0 ? String(only) : 'لا يوجد';
        }
        return null;
      }
      var lvs = Object.keys(levels).map(function (k) { return levels[k]; })
        .sort(function (a, b) { return a.r - b.r; });
      if (lvs.length >= 2) lvs[lvs.length - 1].pill = true;
      if (!Number.isInteger(boxes)) return null;
      for (var i = 0; i < lvs.length; i++) { if (!Number.isInteger(lvs[i].q)) return null; }
      if (!lvs.length) {
        if (boxes < 0) return null;
        return boxes === 0 ? 'لا يوجد' : boxWord(boxes);
      }
      var S = lvs[lvs.length - 1].r;
      for (var j = 0; j < lvs.length; j++) { if (S % lvs[j].r !== 0) return null; }
      var total = boxes * S;
      for (var m = 0; m < lvs.length; m++) total += lvs[m].q * (S / lvs[m].r);
      if (total < 0) return null;
      if (total === 0) return 'لا يوجد';
      var full = Math.floor(total / S), rem = total - full * S, cnt = [];
      for (var n = 0; n < lvs.length; n++) {
        var unit = S / lvs[n].r;
        var c = Math.floor(rem / unit);
        rem -= c * unit;
        cnt.push(c);
      }
      var parts = [];
      if (full > 0) parts.push(boxWord(full));
      for (var y = 0; y < cnt.length; y++) {
        if (cnt[y] > 0) parts.push(lvs[y].pill ? pillWord(cnt[y]) : stripWord(cnt[y]));
      }
      return parts.length ? parts.join(' و') : 'لا يوجد';
    }

    /* ---- آخر فاتورة شراء للفرع ده: أحدث فاتورة مورد مرحّلة استلمت الصنف ---- */
    function fmtDate(v) {
      var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || '');
      return m ? (+m[3]) + '/' + (+m[2]) + '/' + m[1] : null;
    }
    function lastBillDate(vids, wid) {
      if (!vids.length) return Promise.resolve(null);
      return call('purchase.order.line', 'search_read',
        [[['product_id', 'in', vids], ['order_id.state', 'in', ['purchase', 'done']],
          ['order_id.picking_type_id.warehouse_id', '=', wid], ['qty_received', '>', 0]]],
        { fields: ['invoice_lines'], order: 'date_order desc, id desc', limit: 15 })
        .then(function (lines) {
          var il = [];
          (lines || []).forEach(function (l) { (l.invoice_lines || []).forEach(function (i) { il.push(i); }); });
          if (!il.length) return null;
          return call('account.move.line', 'read', [il, ['move_id']], {})
            .then(function (ml) {
              var ids = {}, out = [];
              (ml || []).forEach(function (x) { if (x.move_id) ids[x.move_id[0]] = 1; });
              for (var k in ids) out.push(Number(k));
              if (!out.length) return null;
              return call('account.move', 'read', [out, ['invoice_date', 'state', 'move_type']], {})
                .then(function (mv) {
                  var best = null;
                  (mv || []).forEach(function (m) {
                    if (m.state === 'posted' && m.move_type === 'in_invoice' && m.invoice_date &&
                        (!best || m.invoice_date > best)) best = m.invoice_date;
                  });
                  return best;
                });
            });
        });
    }

    /* ---- صنف واحد: متغيراته ورصيده في الفروع التانية ---- */
    function loadItem(tid) {
      return initWh().then(function () {
        if (state.cur == null) throw new Error('nocur');
        var targets = others();
        return call('product.product', 'search_read', [[['product_tmpl_id', '=', tid]]],
          { fields: ['display_name', 'ratio'], context: { active_test: false } })
          .then(function (variants) {
            variants = variants || [];
            var vids = variants.map(function (v) { return v.id; });
            var locIds = Object.keys(state.wh.locWh).map(Number)
              .filter(function (l) { return targets.indexOf(state.wh.locWh[l]) >= 0; });
            var quants = (!vids.length || !locIds.length) ? Promise.resolve([]) :
              call('stock.quant', 'search_read',
                [[['product_id', 'in', vids], ['location_id', 'in', locIds]]],
                { fields: ['product_id', 'location_id', 'quantity'], context: { active_test: false } });
            var dates = Promise.all(targets.map(function (w) {
              return lastBillDate(vids, w).catch(function () { return undefined; });
            }));
            return Promise.all([quants, dates]).then(function (both) {
              var rows = both[0], ds = both[1];
              return targets.map(function (w, i) {
                var qty = {};
                (rows || []).forEach(function (x) {
                  if (!x.location_id || !x.product_id) return;
                  if (state.wh.locWh[x.location_id[0]] === w) {
                    var id = x.product_id[0];
                    qty[id] = (qty[id] || 0) + x.quantity;
                  }
                });
                var d = ds[i];
                return { name: whName(state.wh.byId[w]), text: wordOf(variants, qty),
                         date: d === undefined ? 'x' : fmtDate(d) };
              });
            });
          });
      });
    }
    function itemOf(tid) {
      var c = state.cache[tid];
      if (c && Date.now() - c.t < TTL) return c.p;
      var p = loadItem(tid);
      state.cache[tid] = { t: Date.now(), p: p };
      p.catch(function () { delete state.cache[tid]; });
      return p;
    }

    /* ---- الشكل ---- */
    function css() {
      var id = 'posxStoresCss';
      if (document.getElementById(id)) return;
      var st = document.createElement('style');
      st.id = id;
      st.textContent =
        /* نفس علامة الامتداد القديم بالظبط: 11 بكسل، حد رمادي رفيع، خلفية شفافة، قبل الاسم. */
        'button.' + MARK + '{display:inline-block;width:11px;height:11px;min-width:11px;' +
        'box-sizing:border-box;border:1px solid #9aa3ad;border-radius:50%;background:transparent;' +
        'color:#9aa3ad;font:700 8px/9px Arial,sans-serif;text-align:center;padding:0;margin:0 4px;' +
        'opacity:.8;vertical-align:1px;cursor:pointer;direction:ltr;unicode-bidi:isolate}' +
        'button.' + MARK + ':hover,button.' + MARK + '.on{opacity:1}' +
        '#' + PANEL + '{position:fixed;display:none;z-index:2147483000;direction:rtl;background:#fff;' +
        'border:1px solid #cfd8dc;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.18);' +
        'padding:9px 12px;font:600 13px/1.8 Tahoma,Arial,sans-serif;color:#263238;min-width:180px}' +
        '#' + PANEL + ' .posxStoresHead{font:700 11.5px/1.6 Tahoma,Arial,sans-serif;color:#546e7a;' +
        'border-bottom:1px solid #eceff1;padding-bottom:4px;margin-bottom:4px;max-width:260px;' +
        'overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
        '#' + PANEL + ' .posxStoresRow{white-space:nowrap}' +
        '#' + PANEL + ' .posxStoresName{color:#546e7a}' +
        '#' + PANEL + ' .posxStoresVal{font-weight:900;color:#263238;margin-right:6px}' +
        '#' + PANEL + ' .posxStoresDate{opacity:.8;margin-right:8px;direction:ltr;unicode-bidi:isolate;' +
        'display:inline-block;font-weight:600;color:#78909c}' +
        '#' + PANEL + ' .posxStoresWait{color:#90a4ae}';
      (document.head || document.documentElement).appendChild(st);
    }
    function dropCss() {
      var st = document.getElementById('posxStoresCss');
      if (st && st.parentNode) st.parentNode.removeChild(st);
    }

    /* ---- اللوحة ---- */
    function panelEl() {
      if (state.panel && state.panel.parentNode) return state.panel;
      var d = document.createElement('div');
      d.id = PANEL;
      d.setAttribute('dir', 'rtl');
      d.addEventListener('click', function (ev) { ev.stopPropagation(); });
      d.addEventListener('mousedown', function (ev) { ev.stopPropagation(); });
      d.addEventListener('mouseenter', function () { if (state.hideT) { clearTimeout(state.hideT); state.hideT = null; } });
      d.addEventListener('mouseleave', function () { hideSoon(); });
      (document.body || document.documentElement).appendChild(d);
      state.panel = d;
      return d;
    }
    function paint(title, rows, note) {
      var d = panelEl();
      while (d.firstChild) d.removeChild(d.firstChild);
      if (title) {
        var h = document.createElement('div');
        h.className = 'posxStoresHead';
        h.textContent = title;
        d.appendChild(h);
      }
      if (note) {
        var w = document.createElement('div');
        w.className = 'posxStoresWait';
        w.textContent = note;
        d.appendChild(w);
        return;
      }
      (rows || []).forEach(function (r) {
        var line = document.createElement('div');
        line.className = 'posxStoresRow';
        var n = document.createElement('span');
        n.className = 'posxStoresName';
        n.textContent = r.name + ':';
        var v = document.createElement('span');
        v.className = 'posxStoresVal';
        v.textContent = (r.text === null || r.text === undefined) ? '—' : r.text;
        line.appendChild(n);
        line.appendChild(v);
        var dt = document.createElement('span');
        dt.className = 'posxStoresDate';
        dt.textContent = r.date === 'x' ? 'غير متاح' : (r.date || '—');
        line.appendChild(dt);
        d.appendChild(line);
      });
    }
    function place(mark) {
      var d = panelEl();
      d.style.display = 'block';
      var r = mark.getBoundingClientRect();
      var w = d.offsetWidth, h = d.offsetHeight;
      var vw = window.innerWidth, vh = window.innerHeight;
      var x = r.left + r.width / 2 - w / 2;
      if (x < 6) x = 6;
      if (x + w > vw - 6) x = vw - w - 6;
      var y = r.bottom + 6;
      if (y + h > vh - 6) y = Math.max(6, r.top - h - 6);
      d.style.left = Math.round(x) + 'px';
      d.style.top = Math.round(y) + 'px';
    }
    function hide() {
      if (state.hideT) { clearTimeout(state.hideT); state.hideT = null; }
      if (state.panel) state.panel.style.display = 'none';
      var on = document.querySelectorAll('button.' + MARK + '.on');
      for (var i = 0; i < on.length; i++) on[i].classList.remove('on');
      state.hover = 0;
    }
    function hideSoon() {
      if (state.hideT) clearTimeout(state.hideT);
      state.hideT = setTimeout(function () { state.hideT = null; hide(); }, 250);
    }
    function show(mark, tid, title) {
      if (state.hideT) { clearTimeout(state.hideT); state.hideT = null; }
      var my = ++state.hover;
      var old = document.querySelectorAll('button.' + MARK + '.on');
      for (var i = 0; i < old.length; i++) old[i].classList.remove('on');
      mark.classList.add('on');
      paint(title, null, '...');
      place(mark);
      itemOf(tid).then(function (rows) {
        if (my !== state.hover) return;
        paint(title, rows, null);
        place(mark);
      }).catch(function (e) {
        if (my !== state.hover) return;
        var msg = (e && e.message === 'nocur') ? 'تعذّر تحديد فرع الكاشير' : 'غير متاح';
        paint(title, null, msg);
        place(mark);
      });
    }

    /* ---- العلامة على الصنف ---- */
    function productOf(pid) {
      try { var db = KEEP.db(); return (db && db.product_by_id && db.product_by_id[pid]) || null; }
      catch (e) { return null; }
    }
    function tmplOf(pid) {
      var p = productOf(pid);
      if (!p) return null;
      var t = p.product_tmpl_id;
      t = Array.isArray(t) ? t[0] : t;
      return t || null;
    }
    /* خانة الاسم: الخانة اللي نصّها هو اسم الصنف، وإلا التانية */
    function hostOf(el) {
      if (el.tagName === 'TR') {
        var p = productOf(el.getAttribute('data-product-id'));
        var dn = p ? String(p.display_name || '').trim() : '';
        var tds = el.children;
        if (dn) {
          for (var i = 0; i < tds.length; i++) {
            var tx = (tds[i].textContent || '').replace(/!/g, '').trim();
            if (tx === dn || tx === dn.replace(/^\s*\[[^\]]*\]\s*/, '')) return tds[i];
          }
        }
        return tds.length > 1 ? tds[1] : null;
      }
      return el.querySelector('.product-name');
    }
    function decorate(el) {
      var host = hostOf(el);
      if (!host) return;
      var there = host.querySelector('button.' + MARK);
      if (there) { if (host.firstChild !== there) host.insertBefore(there, host.firstChild); return; }
      var pid = el.getAttribute('data-product-id');
      var tid = tmplOf(pid);
      if (!tid) return;
      var p = productOf(pid);
      var title = p ? String(p.display_name || p.name || '').replace(/^\s*\[[^\]]*\]\s*/, '').trim() : '';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = MARK;
      b.textContent = '!';
      b.title = 'رصيد الفروع التانية';
      b.setAttribute('aria-label', 'رصيد الفروع التانية');
      b.addEventListener('mousedown', function (ev) { ev.stopPropagation(); });
      b.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        show(b, tid, title);
      });
      b.addEventListener('mouseenter', function () { show(b, tid, title); });
      b.addEventListener('mouseleave', function () { hideSoon(); });
      host.insertBefore(b, host.firstChild);
    }
    function scan() {
      state.busy = 1;
      try {
        var els = document.querySelectorAll('tr[data-product-id],article.product[data-product-id]');
        for (var i = 0; i < els.length; i++) { try { decorate(els[i]); } catch (e) {} }
      } finally { state.busy = 0; }
    }

    /* ---- تشغيل / إطفاء ---- */
    function start() {
      if (state.mo) return;
      css();
      if (!state.doc) {
        state.doc = function (ev) {
          if (!state.panel || state.panel.style.display === 'none') return;
          var t = ev.target;
          if (state.panel.contains(t)) return;
          if (t && t.closest && t.closest('button.' + MARK)) return;
          hide();
        };
        document.addEventListener('mousedown', state.doc, true);
      }
      /* القائمة لو اتحركت واللوحة مفتوحة، اللوحة تتقفل - أحسن من لوحة سايبة مكانها فوق صنف تاني */
      if (!state.scroll) {
        state.scroll = function () {
          if (state.panel && state.panel.style.display !== 'none') hide();
        };
        window.addEventListener('scroll', state.scroll, true);
      }
      var attach = function () {
        if (state.mo) return;
        if (!document.body) { state.timer = setTimeout(attach, 300); return; }
        state.mo = new MutationObserver(function () {
          if (state.busy || state.timer) return;
          state.timer = setTimeout(function () { state.timer = null; try { scan(); } catch (e) {} }, 150);
        });
        state.mo.observe(document.body, { childList: true, subtree: true });
        try { scan(); } catch (e) {}
      };
      attach();
      var n = 0;
      state.sweep = setInterval(function () {
        try { scan(); } catch (e) {}
        if (++n >= 30) { clearInterval(state.sweep); state.sweep = null; }
      }, 2000);
    }
    function stop() {
      if (state.mo) { try { state.mo.disconnect(); } catch (e) {} state.mo = null; }
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      if (state.sweep) { clearInterval(state.sweep); state.sweep = null; }
      if (state.doc) { try { document.removeEventListener('mousedown', state.doc, true); } catch (e) {} state.doc = null; }
      if (state.scroll) { try { window.removeEventListener('scroll', state.scroll, true); } catch (e) {} state.scroll = null; }
      hide();
      if (state.panel && state.panel.parentNode) state.panel.parentNode.removeChild(state.panel);
      state.panel = null;
      var marks = document.querySelectorAll('button.' + MARK);
      for (var i = 0; i < marks.length; i++) if (marks[i].parentNode) marks[i].parentNode.removeChild(marks[i]);
      state.cache = {};
      dropCss();
    }
    KEEP.register({
      name: 'stock.stores',
      group: 'search',
      label: 'علامة «!» الرمادية: رصيد الفروع التانية على كل صنف',
      install: start,
      remove: stop
    });
    KEEP.apply('stock.stores');
  })();
  /* =====================================================================================
     19. إصلاح مرجع سطر المرتجع عند الحفظ

     بيعمل إيه: التيل وهو بيحفظ فاتورة المرتجع بيبعت مرجع السطر الأصلي كنص
     «pos.order.line(122105,)» في خانة refunded_orderline_id، والخانة دي في قاعدة البيانات رقم
     صحيح. السيرفر بيرفض الحفظ كله بـ invalid input syntax for type integer، والمرتجع ما بيتحفظش
     خالص. الإصلاح هنا: قبل ما الطلب يخرج، بنحوّل النص ده لرقم عادي (122105).

     شرطين، ومش بنعمل غيرهم:
       - الخانة الوحيدة اللي بتتلمس هي refunded_orderline_id جوه سطور الطلب. مفيش أي حاجة تانية
         في الطلب بتتغيّر.
       - لو القيمة أصلاً رقم، أو مش بالشكل ده، بتعدي زي ما هي من غير أي لمس.

     قراءة وتعديل في الطلب الصادر بس: مفيش أي كتابة في أودو من هنا، ومفيش أي طلب زيادة.

     بيستخدم: مفتاحه refund.linefix، مجموعة refund.
     مقفول: الطلب بيخرج زي ما التيل بعته بالظبط، والغلط بيرجع زي ما كان.
     ===================================================================================== */
  (function refundLineFix() {
    var FIELD = 'refunded_orderline_id';
    var SHAPE = /^pos\.order\.line\(\s*(\d+)\s*,?\s*\)$/;
    var state = { on: false, orig: null, fixed: 0, seen: 0 };

    /* سطر واحد: لو فيه الخانة، وهي نص بالشكل ده، بنحوّلها لرقم. أي حالة تانية بتتساب. */
    function fixLine(line) {
      if (!line || typeof line !== 'object') return 0;
      if (!Object.prototype.hasOwnProperty.call(line, FIELD)) return 0;
      var v = line[FIELD];
      if (typeof v !== 'string') return 0;          /* رقم جاهز أو null: ما نلمسش */
      var m = SHAPE.exec(v.trim());
      if (!m) return 0;
      line[FIELD] = Number(m[1]);
      return 1;
    }
    function fixPayload(body) {
      var orders = body && body.params && body.params.args && body.params.args[0];
      if (!orders) return 0;
      var list = Array.isArray(orders) ? orders : [orders];
      var n = 0;
      for (var i = 0; i < list.length; i++) {
        var lines = list[i] && list[i].lines;
        if (!Array.isArray(lines)) continue;
        for (var j = 0; j < lines.length; j++) {
          var l = lines[j];
          if (Array.isArray(l)) {
            /* شكل أودو: [0, 0, {…}] أو [1, id, {…}] */
            for (var k = 2; k < l.length; k++) n += fixLine(l[k]);
          } else {
            n += fixLine(l);
          }
        }
      }
      return n;
    }
    function start() {
      if (state.on) return;
      state.on = true;
      state.orig = window.fetch;
      window.fetch = function (url, opts) {
        try {
          if (opts && typeof opts.body === 'string' && opts.body.indexOf('pos.order.line(') >= 0) {
            state.seen++;
            var body = JSON.parse(opts.body);
            var n = fixPayload(body);
            if (n) {
              state.fixed += n;
              opts = { method: opts.method, headers: opts.headers, credentials: opts.credentials,
                       body: JSON.stringify(body) };
            }
          }
        } catch (e) {}
        if (opts === undefined) return state.orig.call(this, url);
        return state.orig.call(this, url, opts);
      };
    }
    function stop() {
      if (!state.on) return;
      if (state.orig) { window.fetch = state.orig; state.orig = null; }
      state.on = false;
    }
    KEEP.register({
      name: 'refund.linefix',
      group: 'refund',
      label: 'إصلاح مرجع سطر المرتجع عند الحفظ',
      install: start,
      remove: stop
    });
    KEEP.apply('refund.linefix');
  })();

  /* =====================================================================================
     القسم 20 — تاريخ الطلب وإرسال الطلب.

     على شاشته: تيل الإرسال (Oscar POS2) بيبعت الطلب لتيل الاستقبال، وتيل الاستقبال (Oscar
     POS1) بيستلمه في «تاريخ الطلب» جوه تاب المسودة، ويدفع منه.

     إرسال الطلب له مفتاح واحد: keys.send في قسم اختصارات الكيبورد تحت.
     ومفيش أي دوسة صناعية على صف الكاشير ولا أي نداء لدوال الموديول.

     المفاتيح، كل واحد لوحده:
       hist.f2      F2   → يفتح «تاريخ الطلب»، وبينزّل الطلبات الجديدة من السيرفر
                          (نفس زرار «Sync Orders») عشان المرسل يبان.
       hist.draft   لما «تاريخ الطلب» يتفتح: لو فيه مسودات بينزّل على تاب المسودة،
                          عشان اللي اتبعت يبقى قدامه على طول.
       hist.pay     P    → بيدوس أيقونة الدفع على أول صف، في المسودة أو في الكل.
       hist.back    بعد الحفظ: لو لسه فيه مسودات بيرجع لـ«تاريخ الطلب» تاني عشان
                          يدفع اللي بعده. ولما المسودة تفضى، الشاشة بترجع على «كل الطلبات».

     اللي اتجرّب على تيل حقيقي: hist.f2 و الباقي كله.
     واللي لسه ما اتجرّبش على مسودة حقيقية: hist.draft و hist.pay و hist.back و hist.all —
     كلها مكتوب عليها startsOff، فبتبدأ مقفولة ومابتحمّلش خالص لحد ما تتفتح من اللوحة، وبتفضل
     ظاهرة في اللوحة زي أي مفتاح تاني. التيل من غيرهم بيتصرف زي ما هو.

     بيستخدم: مفيش تخزين، ومفيش أي قراءة في الخلفية وهو مش شغال. المؤقت الوحيد بيشتغل
     لحظة فتح «تاريخ الطلب» وبعد الدفع، وبيقف لوحده.
     ===================================================================================== */
  (function orderHistory() {
    var FILTER = 'select.sh-pos-order-filter';
    /* جدول الطلبات في «تاريخ الطلب». بنخبيه قبل ما الشاشة تفتح، ونوريه بعد ما التاب
       يتظبط ورسمة واحدة تعدّي: مفيش صف بيترسم على تاب غلط، ومفيش قفزة ولا اهتزاز. */
    var HIST_TABLE = 'table.sh_order_list';
    var preStyle = null, preTimer = null, preCover = null;
    /* غطاء بلون خلفية التيل بيغطي الشاشة كلها في لحظة الانتقال من الإيصال لتاريخ الطلب،
       عشان مايبانش شاشة بيع فاضية ولا جدول فاضي في النص. */
    function coverOn() {
      try {
        if (preCover) return;
        var bg = '#f9f9f9';
        try { bg = window.getComputedStyle(document.body).backgroundColor || bg; } catch (e) {}
        preCover = document.createElement('div');
        preCover.id = 'posx-keep-hist-cover';
        preCover.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:99998;background:' + bg + ';pointer-events:none;';
        document.body.appendChild(preCover);
      } catch (e) {}
    }
    function coverOff() {
      try { if (preCover && preCover.parentNode) preCover.parentNode.removeChild(preCover); } catch (e) {}
      preCover = null;
    }
    function preStart(withCover) {
      /* الشاشة بتفتح: دوسة Esc جديدة تبقى شغالة من أول مرة. */
      skipEpoch++;
      if (withCover) coverOn();
      try {
        if (!preStyle) {
          preStyle = document.createElement('style');
          preStyle.id = 'posx-keep-hist-pre';
          preStyle.textContent = '';   /* مفيش إخفاء خالص: لا جدول فاضي ولا شاشة مغطاة */
          document.head.appendChild(preStyle);
        }
        document.documentElement.classList.add('posx-hist-pre');
      } catch (e) {}
      if (preTimer) clearTimeout(preTimer);
      preTimer = setTimeout(preEnd, 5000);
    }
    function preEnd() {
      if (preTimer) { clearTimeout(preTimer); preTimer = null; }
      try { document.documentElement.classList.remove('posx-hist-pre'); } catch (e) {}
      coverOff();
    }
    var RECEIVER = '.sh_select_receiver_popup';
    var PAY_ICON = 'i.fa-money.pay_order';

    function shown(el) {
      if (!el) return false;
      if (el.isConnected === false) return false;
      if (el.classList && el.classList.contains('oe_hidden')) return false;
      var cs = getComputedStyle(el);
      if (!cs || cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
      var r = el.getBoundingClientRect();
      return r.width > 2 && r.height > 2;
    }

    function text(el) {
      return (el.innerText || '').replace(/\s+/g, ' ').trim();
    }

    /* زرار في آخر الشريط الأيمن بالاسم اللي على الشاشة. الشريط أطول من الشاشة، فالزرار
       ممكن يكون تحت وشغال، بنجيب الإحداثيات بنفس الطريقة اللي بيعملها التيل. */
    function controlButton(name) {
      var list = document.querySelectorAll('.control-button');
      for (var i = 0; i < list.length; i++) {
        if (text(list[i]) === name) return list[i];
      }
      return null;
    }

    /* زرار بالاسم في الشريط الجانبي، ولو الشريط مش على الشكل المعتاد (زي شاشة الإيصال)
       بندوّر على أي زرار في الصفحة بنفس النص. */
    function buttonByText(name) {
      var btn = controlButton(name);
      if (btn) return btn;
      var list = document.querySelectorAll('button, .button, .control-button');
      for (var i = 0; i < list.length; i++) {
        if (shown(list[i]) && text(list[i]) === name) return list[i];
      }
      return null;
    }

    /* الزرار في التيل جواه <a>، والدوسة اللي بتفتح الشاشة على الـ<a> نفسها.
       فبندوس اللي جوه لو موجود، وإلا الزرار نفسه. */
    function press(el) {
      if (!el) return;
      var inner = el.querySelector ? el.querySelector('a') : null;
      try { (inner || el).click(); } catch (e) {}
    }

    /* النافذة الفاضية اللي مالهاش كلام ولا زراير بتفضل في الصفحة بعد الإيصال، ومش نافذة
       حقيقية: مابتقفلش الاختصارات ولا بتمنع أي دوسة. */
    function realPopup(el) {
      try {
        if (String(el.innerText || '').trim()) return true;
        return !!el.querySelector('button, .button, input, select, textarea');
      } catch (e) { return true; }
    }

    function dialogOpen() {
      /* .modal-dialog هو وعاء النوافذ وموجود على الشاشة دايماً، فلو حسبناه نافذة مفتوحة
         كل الاختصارات بتقف. بنحسب النوافذ نفسها (.popup) بس. */
      var list = document.querySelectorAll('.popup');
      for (var i = 0; i < list.length; i++) {
        if (!shown(list[i])) continue;
        if (!realPopup(list[i])) continue;
        return true;
      }
      return false;
    }

    function filterSelect() {
      var s = document.querySelector(FILTER);
      return s && shown(s) ? s : null;
    }

    /* تثبيت التاب لازم يبقى فلتر حقيقي للبيانات مش شكل بس: بنغيّر قيمة الـselect، وبنبعت
       حدث change، ولو التيل ماعملش رندر بالفلتر بننادي دالة الفلتر بتاعته نفسه. */
    function setFilter(sel, value) {
      if (!sel) return;
      var setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
      setter.call(sel, value);
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      var comp = owlComponentOf(document.querySelector('.templateproductlist-screen'));
      if (comp && typeof comp.ShApplyFilter === 'function') {
        try { comp.ShApplyFilter(); } catch (e) {}
      }
    }

    /* حالة الصف زي ما هي مكتوبة في عمود الحالة في الجدول. المسودة بتظهر «جديد». */
    function rowState(row) {
      var cell = row.querySelector('.pos_order_state') || row.querySelector('.sh_orderlist_state_td');
      return cell ? text(cell) : '';
    }
    /* الجدول كله مسودات؟ ده اللي بيخلي التاب فلتر حقيقي. */
    function onlyDrafts() {
      var rows = document.querySelectorAll('table.sh_order_list tbody tr');
      var seen = 0, i;
      for (i = 0; i < rows.length; i++) {
        if (!shown(rows[i])) continue;
        if (!rows[i].querySelector(PAY_ICON)) continue;
        seen++;
        var st = rowState(rows[i]);
        if (st && st.indexOf('جديد') < 0 && st.indexOf('مسودة') < 0) return false;
      }
      return seen > 0;
    }

    function draftRows() {
      var rows = document.querySelectorAll('table tbody tr');
      var out = [];
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].querySelector(PAY_ICON) && shown(rows[i])) out.push(rows[i]);
      }
      return out;
    }

    /* ---- 3) F2: يفتح «تاريخ الطلب» ---- */
    var f2Key = null;
    function onF2(ev) {
      if (ev.key !== 'F2' && ev.code !== 'F2') return;
      if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (dialogOpen()) return;
      var btn = controlButton('\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628');
      if (!btn) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      try { btn.scrollIntoView({ block: 'center' }); } catch (e) {}
      preStart();
      hcArm();
      press(btn);
      /* على طول على المسودة، من غير أي قفزة على «الكل» */
      watchHistory(false, 'draft');
    }
    function startF2() {
      if (f2Key) return;
      f2Key = onF2;
      document.addEventListener('keydown', f2Key, true);
    }
    function stopF2() {
      if (!f2Key) return;
      document.removeEventListener('keydown', f2Key, true);
      f2Key = null;
    }

    /* الدوسة بالماوس على زرار «تاريخ الطلب» بتمشي على نفس مسار F2 بالظبط:
       بنسمع الدوسة، ولو كانت على الزرار ده بنشغّل نفس اللي F2 بتعمله (المسودة + تنزيل الطلبات). */
    var histClick = null;
    function onHistClick(ev) {
      try {
        var t = ev && ev.target;
        if (!t || !t.closest) return;
        var btn = t.closest('.control-button');
        if (!btn) return;
        if (text(btn) !== '\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628') return;
        if (Date.now() - lastOpenAt < 800) return;
        lastOpenAt = Date.now();
        /* بنخبي الجدول قبل ما الشاشة ترسم، وبندخل نفس مسار F2 على طول:
           مفيش «الكل» ولا انتظار، المسودة بتظهر من أول لحظة. */
        preStart();
        hcArm();
        watchHistory(false, 'draft');
      } catch (e) {}
    }
    function startHistClick() {
      if (histClick) return;
      histClick = onHistClick;
      document.addEventListener('click', histClick, true);
    }
    function stopHistClick() {
      if (!histClick) return;
      document.removeEventListener('click', histClick, true);
      histClick = null;
    }

    /* ---- رسالة «فاضل كام في المسودة» ----
       بتطلع بعد الحفظ والرجوع لـ«تاريخ الطلب»، بنفس شكل رسالة قسم التحديث بالظبط،
       عشان التيل يفضل على شكل واحد. العدد بيتقرا من الصفوف اللي لسه موجودة بعد التنزيل،
       مش تخمين. */
    var histToast = null, histToastTimer = null;
    /* الإشعار اللي تحت بعد الحفظ: بيقول إننا رجعنا للمسودة، وكام فاتورة باقية.
       الأرقام أرقام مش حروف، ويفضل ٣ ثواني، وشكله كارت أبيض بحرف أزرق زي التيل نفسه. */
    function remainingTitle() { return '\u0631\u062c\u0639\u0646\u0627 \u0644\u0644\u0645\u0633\u0648\u062f\u0629'; }
    function remainingCount(n) {
      if (n === 1) return '\u0628\u0627\u0642\u064a 1 \u0641\u0627\u062a\u0648\u0631\u0629';
      return '\u0628\u0627\u0642\u064a ' + n + ' \u0641\u0627\u062a\u0648\u0631\u0629';
    }
    function histToastShow(n) {
      try {
        if (!histToast) {
          histToast = document.createElement('div');
          histToast.id = 'posx-keep-hist-toast';
          histToast.setAttribute('dir', 'rtl');
          histToast.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);' +
            'z-index:100000;min-width:190px;padding:10px 16px;border-radius:8px;background:#fff;' +
            'border:1px solid #d6dee5;border-right:4px solid #1565c0;' +
            'box-shadow:0 6px 18px rgba(0,0,0,.18);direction:rtl;text-align:right;' +
            'pointer-events:none;opacity:0;transition:opacity .16s';
          var t = document.createElement('div');
          t.className = 'posx-toast-title';
          t.style.cssText = 'font:600 11.5px/1.5 Tahoma,Arial,sans-serif;color:#607d8b;margin:0 0 2px';
          t.textContent = remainingTitle();
          var c = document.createElement('div');
          c.className = 'posx-toast-count';
          c.style.cssText = 'font:700 15px/1.5 Tahoma,Arial,sans-serif;color:#263238;' +
            'font-variant-numeric:tabular-nums;white-space:nowrap';
          histToast.appendChild(t);
          histToast.appendChild(c);
          document.body.appendChild(histToast);
        }
        var countEl = histToast.querySelector('.posx-toast-count');
        if (countEl) countEl.textContent = remainingCount(n);
        histToast.style.opacity = '1';
        if (histToastTimer) clearTimeout(histToastTimer);
        histToastTimer = setTimeout(function () {
          try { if (histToast) histToast.style.opacity = '0'; } catch (e) {}
        }, 3000);
      } catch (e) {}
    }
    function histToastStop() {
      if (histToastTimer) { clearTimeout(histToastTimer); histToastTimer = null; }
      try { if (histToast && histToast.parentNode) histToast.parentNode.removeChild(histToast); } catch (e) {}
      histToast = null;
    }

    /* ---- 4 و 5 و 6) الشاشة بتفتح على إيه ----
       بعد ما «تاريخ الطلب» يتفتح: ننزّل الطلبات الجديدة مرة واحدة، وبعدها نختار التاب.
       فيه مسودات → المسودة. مفيش → كل الطلبات. ده اللي بيعمله «hist.draft» و«hist.all».
       وبعد الحفظ (hist.back) بنعيد نفس الحكاية عشان يدفع اللي بعده،
       وبنقوله فاضل كام واحد. */
    var watch = null;
    var watchStopTimer = null;
    var sayRemaining = false;
    var wantTab = null;
    /* عمر الواتش: أي طلب جديد بيطوّل عمره بدل ما يضيع.
       قبل كده لو الفتح العادي لسه شغال والطلب الجديد (رجوع بعد حفظ) جه في آخر لحظاته،
       الطلب كان بيرجع من غير ما يعمل حاجة، والواتش القديم يقف بعده بلحظة، فالرجوع يحصل
       من غير إشعار. اتقاس على التل: F2 ثم بعد 14 ثانية بالظبط حفظ ورجوع = مفيش إشعار. */
    function armWatchStop() {
      if (watchStopTimer) { clearTimeout(watchStopTimer); }
      watchStopTimer = setTimeout(function () { watchStopTimer = null; stopWatch(); }, 14000);
    }
    function watchHistory(remaining, target) {
      if (remaining) sayRemaining = true;
      if (target) wantTab = target;
      if (watch) { armWatchStop(); return; }
      var started = 0;
      var synced = false;
      var tabbed = false;
      var obs = null;
      var dispatches = 0;
      var stable = 0;
      var shownRows = false;
      preStart();
      /* التاب بيتظبط أول لحظة يبقى فيها الـselect في الصفحة، قبل الرسمة، فالجدول بيفتح
         على المسودة على طول من غير ما يبان أي حاجة قبله. */
      /* أي تغيير في الصفحة (رسمة جديدة أو إعادة رسم) بنتأكد فيه في نفس اللحظة إن التاب
         على «مسودة»، ولو التل رجّعه لأي سبب بنرجّعه على طول قبل ما الجدول يبان. */
      function tryTab() {
        var s2 = filterSelect();
        if (!s2) return;
        var want = wantTab || 'draft';
        if (s2.value === want) { tabbed = true; return; }
        tabbed = true;
        setFilter(s2, want);
        dispatches++;
      }
      if (window.MutationObserver) {
        try {
          obs = new MutationObserver(function () { tryTab(); });
          obs.observe(document.body, { childList: true, subtree: true });
        } catch (e) { obs = null; }
      }
      function stop() {
        if (obs) { try { obs.disconnect(); } catch (e) {} obs = null; }
        stopWatch();
        preEnd();
      }
      watch = setInterval(function () {
        started += 250;
        var sel = filterSelect();
        if (!sel) {
          if (started > 12000) { stop(); }
          return;
        }
        tryTab();
        /* أي إعادة رسم من التيل بترجّع التاب للافتراضي. بنرجّعه بهدوء: أول مرتين بحدث
           change (عشان الشاشة تعيد الرسم بالمسودة)، وبعد كده بنغيّر القيمة بس من غير حدث
           عشان ما نعملش رفة من إعادة رسم ورا بعضها. */
        var want = wantTab || 'draft';
        /* التثبيت لازم يغلب أي رسمة بترجّع التاب للافتراضي: بنعيد التطبيق كل ما القيمة
           تختلف، من غير سقف، طول ما الشاشة مفتوحة. */
        if (sel.value !== want) {
          stable = 0;
          setFilter(sel, want);
        } else {
          stable++;
        }
        if (!shownRows && stable >= 1) {
          if (onlyDrafts()) { shownRows = true; preEnd(); }
          else if (dispatches < 6) { dispatches++; setFilter(sel, want); }
        }
        /* الإشعار لازم يظهر في نفس لحظة الرجوع للمسودة: أول ما صفوف المسودة تبقى على الشاشة
           بنقوله، من غير ما نستنى مهلة land. الرقم بيتحدّث لو الصفوف زادت بعد كده. */
        if (sayRemaining) {
          /* السويتش مقفول: بنسيب الطلب يروح بدل ما يفضل معلّق ويطلع إشعار قديم بعدين. */
          if (!KEEP.isOn('hist.remaining')) { sayRemaining = false; }
          else {
            var nowRows = draftRows();
            if (nowRows.length) { sayRemaining = false; histToastShow(nowRows.length); }
          }
        }
        if (!synced) {
          synced = true;
          /* مفيش دوسة تنزيل من عندنا: الشاشة بتنزّل الطلبات لوحدها أول ما تفتح.
             إحنا كنا بندوس تاني فبيحصل تنزيلين ورا بعض والجسم بيفضل فاضي.
             بس لو فضل فاضي ٤ ثواني، بندوس «Sync Orders» مرة واحدة كخطة بديلة. */
          setTimeout(function () {
            try {
              if (draftRows().length > 0) return;
              var buttons = document.querySelectorAll('button, .button');
              for (var i = 0; i < buttons.length; i++) {
                if (text(buttons[i]) === 'Sync Orders') { buttons[i].click(); break; }
              }
            } catch (e) {}
          }, 4000);
          setTimeout(land, 1600);
          return;
        }
      }, 250);
      armWatchStop();
      function land() {
        var sel = filterSelect();
        if (!sel) return;
        if (!KEEP.isOn('hist.draft') && !KEEP.isOn('hist.all')) return;
        if (!tabbed) tryTab();
        setTimeout(function () {
          var rows = draftRows();
          /* مفيش صفوف لسه مش معناها مفيش مسودات: ممكن البيانات ماجتش. مانسيبش الشاشة
             ومانرجعش لنقطة البيع غير لما يكون في طلبات متحمّلة فعلًا. */
          var posNow = KEEP.pos();
          var loaded = !!(posNow && posNow.db && posNow.db.all_order && posNow.db.all_order.length);
          if (!rows.length && !loaded) return;
          if (rows.length) {
            /* فاضل مسودات: بيفضل على المسودة، وشريط أسود شفاف تحت بيقوله فاضل كام */
            if (sayRemaining) { sayRemaining = false; if (KEEP.isOn('hist.remaining')) histToastShow(rows.length); }
            if (sel.value !== 'draft') setFilter(sel, 'draft');
            if (KEEP.isOn('hist.pager')) fixPager();
            return;
          }
          /* خلصت المسودات: نرجع على نقطة البيع زي ما طلب. */
          if (sayRemaining) {
            sayRemaining = false;
            backToSell();
            return;
          }
          if (KEEP.isOn('hist.all') && sel.value !== 'all') setFilter(sel, 'all');
        }, 2200);
      }
    }
    /* الرجوع من «تاريخ الطلب» على شاشة البيع: زرار الرجوع في شاشة الطلبات. */
    function backToSell() {
      /* زرار الرجوع في شاشة «تاريخ الطلب»: أول زرار .back في الشريط اللي فوق
         (اللي اسمه Discard) — بيقفل الشاشة المؤقتة وبيرجع على نقطة البيع. */
      var screen = document.querySelector('.templateproductlist-screen');
      if (!screen) return;
      var list = screen.querySelectorAll('.top-content .button.back');
      for (var i = 0; i < list.length; i++) {
        if (text(list[i]) === 'Sync Orders') continue;
        try { list[i].click(); } catch (e) {}
        return;
      }
      if (list.length) { try { list[0].click(); } catch (e) {} }
    }

    function stopWatch() {
      if (watchStopTimer) { clearTimeout(watchStopTimer); watchStopTimer = null; }
      if (watch) { clearInterval(watch); watch = null; }
      /* لو لسه مستحقين إشعار (رجوع بعد حفظ) والصفوف على الشاشة، بنقوله قبل ما نقفل،
         عشان الإشعار ما يضيعش لو الواتش قفل في نفس لحظة الرجوع. */
      if (sayRemaining) {
        if (KEEP.isOn('hist.remaining')) {
          var rr = draftRows();
          if (rr.length) { sayRemaining = false; histToastShow(rr.length); }
        } else {
          sayRemaining = false;
        }
      }
    }

    /* ---- 5) P: أيقونة الدفع على صف المسودة ---- */
    var payKey = null;
    function onPay(ev) {
      /* P — والدفع شغال في «المسودة» وفي «الكل» زي بعض. */
      var isP = (ev.code === 'KeyP') || ev.key === 'p' || ev.key === 'P';
      if (!isP) return;
      if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
      var sel = filterSelect();
      if (!sel) return;
      var icon = document.querySelector(PAY_ICON);
      if (!icon || !shown(icon)) return;
      if (!hasCurrentOrder()) return;   /* بيمنع كراش التيل: get_order().add_product */
      ev.preventDefault();
      ev.stopImmediatePropagation();
      /* بنعد المسودات قبل الدفع، عشان نعرف بعده التاب اللي هنفتحه من غير ما نلف عليه */
      var draftsBefore = draftRows().length;
      /* بعد الحفظ مفيش رجوع تلقائي: بنسجّل عدد المسودات وبنسيب شاشة الإيصال زي ما هي
         عشان يطبع. الرجوع بيحصل بس لما يدوس Enter على «أمر جديد». */
      pendingDrafts = draftsBefore;
      try { icon.click(); } catch (e) {}
      
    }
    /* الدوسة بالماوس على أيقونة الدفع لازم تسجّل عدد المسودات زي P بالظبط، وإلا بعد الإيصال
       وEnter على «أمر جديد» التل بيرجع لشاشة البيع بدل ما يرجع للمسودة. */
    var payClick = null;
    function onPayClick(ev) {
      try {
        var t = ev && ev.target;
        if (!t || !t.closest) return;
        if (!t.closest('.pay_order')) return;
        if (!filterSelect()) return;
        pendingDrafts = draftRows().length;
      } catch (e) {}
    }
    function startPayClick() {
      if (payClick) return;
      payClick = onPayClick;
      document.addEventListener('click', payClick, true);
    }
    function stopPayClick() {
      if (!payClick) return;
      document.removeEventListener('click', payClick, true);
      payClick = null;
    }

    function startPay() {
      if (payKey) return;
      payKey = onPay;
      document.addEventListener('keydown', payKey, true);
    }
    function stopPay() {
      if (!payKey) return;
      document.removeEventListener('keydown', payKey, true);
      payKey = null;
    }

    /* ---- 6) بعد الحفظ: نرجع لـ«تاريخ الطلب» ----
       بنستنى شاشة الدفع تقفل، وبعدها بندوس «تاريخ الطلب» تاني، ونعيد نفس اختيار التاب.
       بعد الحفظ التيل بيروح على شاشة الإيصال («كيف ترغب في تلقي إيصالك؟»)، والشريط الجانبي
       فيها مافيهوش «تاريخ الطلب» خالص، فبنقفل الإيصال بـ«طلب جديد» الأول وبعدها بنفتح التاريخ.
       ولو الإيصال مش ظاهر (إعداد مخفّف) الزرار بيكون موجود على طول وبنفتحه من أول دورة.
       المؤقت بيفضل يحاول لحد ما واحدة من الحالتين تحصل، وبعدها بيقف. */
    var backTimer = null;
    /* Esc في تاريخ الطلب = دوسة واحدة على «تخطي» (الرجوع لنقطة البيع).
       دوسة واحدة بس على نفس الشاشة: الدوسة التانية في خلال ٧٠٠ مللي بتتشال من غير ما تعمل
       أي فعل تاني. المؤقت مربوط بفتحة الشاشة مش بالساعة بس: كل ما الشاشة تتفتح من جديد
       العدّاد بيتغير (أو الزرار نفسه يبقى عنصر جديد)، فأول دوسة Esc على أي شاشة جديدة
       بتنفّذ على طول مهما كان فيه دوسة قبلها بكام مللي. */
    var skipKey = null, skipBtn = null, lastSkipAt = 0, skipEpoch = 0, skipAtEpoch = -1;
    function skipButton() {
      var screen = document.querySelector('.templateproductlist-screen');
      if (!screen) return null;
      var list = screen.querySelectorAll('.top-content .button.back');
      for (var i = 0; i < list.length; i++) {
        if (text(list[i]) === 'Sync Orders') continue;
        return list[i];
      }
      return list.length ? list[0] : null;
    }
    function onSkipKey(ev) {
      try {
        if (!ev || (ev.key !== 'Escape' && ev.key !== 'Esc')) return;
        var now = Date.now();
        var btn = filterSelect() ? skipButton() : null;
        var same = skipAtEpoch === skipEpoch;
        /* زرار جديد معناه شاشة اتفتحت من جديد، حتى لو عدّاد الفتح مااتغيرش. */
        if (btn && skipBtn && btn !== skipBtn) same = false;
        /* دوسة تانية في خلال ٧٠٠ مللي من الدوسة اللي نفّذت: تتشال ومتعملش أي فعل تاني،
           حتى لو الشاشة اتقفلت خلاص (ما تفتحش نافذة إغلاق الجلسة على شاشة البيع). */
        if (same && now - lastSkipAt < 700) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          return;
        }
        if (!btn) return;
        if (dialogOpen()) return;
        skipAtEpoch = skipEpoch;
        skipBtn = btn;
        lastSkipAt = now;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        press(btn);
      } catch (e) {}
    }
    function startSkipKey() {
      if (skipKey) return;
      skipKey = onSkipKey;
      document.addEventListener('keydown', skipKey, true);
    }
    function stopSkipKey() {
      if (!skipKey) return;
      document.removeEventListener('keydown', skipKey, true);
      skipKey = null;
    }

    /* فتح «تاريخ الطلب» كشاشة مؤقتة فوق الشاشة الحالية، بنفس الحدث اللي الزرار بيبعته. */
    function owlComponentOf(el) {
      try {
        var o = el && el.__owl__;
        return (o && o.component) || null;
      } catch (e) { return null; }
    }
    var lastOpenAt = 0, openWatchdog = null;
    function openHistoryDirect() {
      try {
        var now = Date.now();
        if (now - lastOpenAt < 1500) return true;
        if (filterSelect()) return true;
        lastOpenAt = now;
        var el = document.querySelector('.receipt-screen') || document.querySelector('.product-screen');
        var comp = owlComponentOf(el);
        if (!comp || typeof comp.trigger !== 'function') return false;
        hcArm();
        comp.trigger('show-temp-screen', { name: 'OrderListScreen', props: {} });
        /* التيل ساعات بيلغي الطلب ده وهو لسه بيروح لشاشة البيع، فالشاشة ماتفتحش. بنتأكد
           بعد نص ثانية: لو مفيش شاشة ولا تاب، بندوس زرار «تاريخ الطلب» نفسه. */
        if (openWatchdog) { clearTimeout(openWatchdog); openWatchdog = null; }
        openWatchdog = setTimeout(function () {
          openWatchdog = null;
          try {
            if (filterSelect() || document.querySelector('.templateproductlist-screen')) return;
            var btn = buttonByText('\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628');
            if (!btn) return;
            lastOpenAt = Date.now();
            press(btn);
          } catch (e) {}
        }, 500);
        return true;
      } catch (e) { return false; }
    }

    /* الترقيم اللي تحت بيحسب كل الطلبات، وإحنا واقفين على المسودة. بنخليه يعدّد
       المسودات بس، من نفس القايمة اللي الشاشة بتقرا منها. */
    function fixPager() {
      try {
        var pos = KEEP.pos();
        var list = (pos && pos.db && pos.db.all_display_order) || [];
        var n = 0, i;
        for (i = 0; i < list.length; i++) { if (list[i] && list[i].state === 'draft') n++; }
        var jq = window.jQuery || (window.odoo && window.odoo.$) || null;
        if (!jq) return;
        var el = jq('.sh_pagination');
        if (!el || !el.length || !el.pagination) return;
        el.pagination('updateItems', n > 0 ? n : 1);
      } catch (e) {}
    }

    /* ---- كاش «تاريخ الطلب» ----
       الشاشة بتنادي pos.order.search_order أول ما تفتح وبتستنى السيرفر قبل ما ترسم أي صف،
       والطلب ده على تيلنا بياخد ~1.8 ثانية وبيرجع ~259 كيلوبايت (30 طلب و49 سطر).
       بنحمّل نفس الرد في الخلفية ونسيبه في الذاكرة، ولما الزرار يتدوس بنرجّع نفس الرد على
       طول من غير أي انتظار، وبعدها بنعمل تحديث صامت وبنرسم بس لو البيانات اتغيرت.
       الكاش بيخدم مرة واحدة بس لحظة فتح الشاشة: أي دفع أو تعديل بيروح للسيرفر زي ما هو. */
    var hc = { payload: null, at: 0, busy: false, armed: false, hooked: false, timer: null, pushHooked: false };
    function hcFetch(model, method, args) {
      return fetch('/web/dataset/call_kw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params: { model: model, method: method, args: args, kwargs: {} }, id: 1 })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.error) throw new Error('rpc');
        return j.result;
      });
    }
    function hcConfig() {
      try { var p = KEEP.pos(); return p && p.config ? p.config : null; } catch (e) { return null; }
    }
    function hcSig(p) {
      var o = (p && p.order) || [], out = [], i;
      for (i = 0; i < o.length; i++) out.push(o[i].id + ':' + o[i].state + ':' + (o[i].amount_total || 0));
      return out.join('|');
    }
    function hcScreenSig() {
      try {
        var pos = KEEP.pos();
        var list = (pos && pos.db && pos.db.all_order) || [], out = [], i;
        for (i = 0; i < list.length; i++) out.push(list[i].id + ':' + list[i].state + ':' + (list[i].amount_total || 0));
        return out.join('|');
      } catch (e) { return ''; }
    }
    /* تحميل صفحة 1 في الخلفية: طلب واحد، نفس اللي الشاشة بتطلبه بالظبط. */
    function hcLoad() {
      if (!KEEP.isOn('hist.cache')) return;
      if (hc.busy) return;
      var cfg = hcConfig();
      if (!cfg) return;
      hc.busy = true;
      hcFetch('pos.order', 'search_order', [cfg, 1]).then(function (p) {
        hc.busy = false;
        if (!p || !p.order) return;
        hc.payload = p;
        hc.at = Date.now();
      }).catch(function () { hc.busy = false; });
    }
    /* بنلف خدمة الـrpc بتاعة التيل: أول نداء search_order لصفحة 1 بعد الدوسة بيرجع من الكاش،
       وأي نداء تاني (صفحة تانية، أو اللي «دفع» بينادي عليه قبل ما يقرا بيانات الطلب)
       بيروح للسيرفر زي ما هو. */
    function hcHook() {
      if (hc.hooked) return true;
      try {
        var pos = KEEP.pos();
        var svc = pos && pos.env && pos.env.services;
        if (!svc || typeof svc.rpc !== 'function') return false;
        var orig = svc.rpc;
        svc.rpc = function (params, opts) {
          try {
            if (hc.armed && hc.payload && params && params.model === 'pos.order' &&
                params.method === 'search_order' && params.args && +params.args[1] === 1) {
              hc.armed = false;
              var payload = hc.payload;
              setTimeout(hcRefresh, 0);
              return Promise.resolve(payload);
            }
          } catch (e) {}
          return orig.apply(svc, arguments);
        };
        hc.hooked = svc.rpc !== orig;
        return hc.hooked;
      } catch (e) { return false; }
    }
    /* التحديث الصامت: بنجيب نفس الصفحة من السيرفر، ولو فيها فرق بنرسم من جديد. */
    function hcRefresh() {
      var cfg = hcConfig();
      if (!cfg) return;
      hcFetch('pos.order', 'search_order', [cfg, 1]).then(function (p) {
        if (!p || !p.order) return;
        var fresh = hcSig(p);
        hc.payload = p;
        hc.at = Date.now();
        if (fresh === hcScreenSig()) return;
        var screen = document.querySelector('.templateproductlist-screen');
        if (!screen) return;
        var pos = KEEP.pos();
        var db = pos && pos.db;
        if (!db) return;
        db.all_order = [];
        db.temp_order_by_id = {};
        try { db.all_orders(p.order); } catch (e) {}
        try { db.all_orders_line(p.order_line || []); } catch (e) {}
        var comp = screen.__owl__ && screen.__owl__.component ? screen.__owl__.component : null;
        if (comp) { try { comp.all_order = db.all_order; comp.render(); } catch (e) {} }
        setTimeout(function () {
          var sel = filterSelect();
          if (sel && KEEP.isOn('hist.draft') && sel.value !== 'draft') setFilter(sel, 'draft');
          if (KEEP.isOn('hist.pager')) fixPager();
        }, 80);
      }).catch(function () {});
    }
    function hcArm() {
      if (!KEEP.isOn('hist.cache')) return;
      hcHook();
      hc.armed = !!hc.payload;
    }
    /* التحميل بيحصل: مرة عند التحميل، ومرة بعد كل حفظ أو دفع (بعد ٣ ثواني)، ومرة كل دقيقة
       بس لما التل واقف على شاشة البيع ومفيش نافذة مفتوحة ولا شاشة دفع. */
    function hcStart() {
      if (hc.timer) return;
      hcLoad();
      try {
        var pos = KEEP.pos();
        if (pos && typeof pos.push_orders === 'function' && !hc.pushHooked) {
          var origPush = pos.push_orders;
          pos.push_orders = function () {
            var r = origPush.apply(pos, arguments);
            try { Promise.resolve(r).then(function () { setTimeout(hcLoad, 3000); }); } catch (e) {}
            return r;
          };
          hc.pushHooked = true;
        }
      } catch (e) {}
      hc.timer = setInterval(function () {
        try {
          if (document.hidden) return;
          if (shown(document.querySelector('.templateproductlist-screen'))) return;
          if (shown(document.querySelector('.payment-screen'))) return;
          if (dialogOpen()) return;
          hcLoad();
        } catch (e) {}
      }, 60000);
    }
    function hcStop() {
      if (hc.timer) { clearInterval(hc.timer); hc.timer = null; }
      hc.payload = null;
      hc.armed = false;
      hc.busy = false;
    }

    /* Enter على شاشة الإيصال = دوسة الماوس على «أمر جديد». بعدها بنرجع لتاريخ الطلب على
       المسودة لو فيه مسودات باقية، ولو مفيش بنسيب التيل على نقطة البيع. */
    var pendingDrafts = 0, newOrderKey = null;
    /* التيل بيرفض يفتح مسودة للدفع لو مفيش «طلب حالي» في نقطة البيع:
       OrderListScreen.pay_pos_order بينادي get_order().add_product والطلب بيكون undefined.
       فبنسأل التيل قبل ما ندخل تاريخ الطلب، وقبل ما ندوس دفع. */
    function hasCurrentOrder() {
      try {
        var pos = KEEP.pos();
        if (!pos || typeof pos.get_order !== 'function') return true;
        return !!pos.get_order();
      } catch (e) { return true; }
    }
    function onNewOrderEnter(ev) {
      try {
        if (!ev || (ev.key !== 'Enter' && ev.keyCode !== 13)) return;
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        var receipt = document.querySelector('.receipt-screen');
        if (!receipt || !shown(receipt)) return;
        var next = buttonByText('\u0637\u0644\u0628 \u062c\u062f\u064a\u062f');
        if (!next) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        press(next);
        var drafts = pendingDrafts;
        pendingDrafts = 0;
        if (!KEEP.isOn('hist.back')) return;
        if (drafts <= 1) return;          /* مفيش مسودات باقية: يفضل على نقطة البيع */
        /* بنستنى ظهور زرار «تاريخ الطلب» بأسرع ما يمكن (كل ٦٠ مللي) عشان مايقعدش
           على نقطة البيع، وأول ما يظهر بندوسه وندخل على المسودة. */
        preStart();
        watchHistory(true, 'draft');
        /* بعد «أمر جديد» التيل بيقفل الإيصال وبيروح لشاشة البيع، وإرسال حدث فتح الشاشة في
           اللحظة دي بيرجع فاضي (اتقاس على التل: openHistoryDirect=false). فبنستنى شاشة البيع
           تظهر فعلًا وزرار «تاريخ الطلب» يبقى ظاهر، وبعدها بندوس الزرار نفسه. */
        var waitedMs = 0;
        var hurry = setInterval(function () {
          try {
            waitedMs += 60;
            var rc = document.querySelector('.receipt-screen');
            if (rc && shown(rc) && waitedMs < 2000) return;
            if (filterSelect()) { clearInterval(hurry); return; }
            var btn = buttonByText('\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628');
            if (btn && shown(btn)) {
              clearInterval(hurry);
              lastOpenAt = Date.now();
              press(btn);
              return;
            }
          } catch (e) { clearInterval(hurry); }
        }, 60);
      } catch (e) {}
    }
    function startNewOrderKey() {
      if (newOrderKey) return;
      newOrderKey = onNewOrderEnter;
      document.addEventListener('keydown', newOrderKey, true);
    }
    function stopNewOrderKey() {
      if (!newOrderKey) return;
      document.removeEventListener('keydown', newOrderKey, true);
      newOrderKey = null;
    }

    KEEP.register({
      name: 'hist.f2',
      group: 'history',
      label: 'F2 — يفتح تاريخ الطلب وينزّل الطلبات الجديدة',
      install: startF2,
      remove: stopF2
    });
    KEEP.apply('hist.f2');

    KEEP.register({
      name: 'hist.draft',
      group: 'history',
      label: 'تاريخ الطلب يفتح على المسودة لو فيه مسودات (F2 أو بالماوس)',
      install: startHistClick,
      remove: function () { stopHistClick(); stopWatch(); }
    });
    KEEP.apply('hist.draft');

    KEEP.register({
      name: 'hist.pay',
      group: 'history',
      label: 'P — يدفع أول صف في المسودة أو في الكل',
      install: startPay,
      remove: stopPay
    });
    KEEP.apply('hist.pay');

    KEEP.register({
      name: 'hist.back',
      group: 'history',
      label: 'بعد الحفظ يفضل على الإيصال، و Enter على «أمر جديد» يرجع لتاريخ الطلب أو لنقطة البيع',
      install: function () { startNewOrderKey(); startPayClick(); },
      remove: function () { stopNewOrderKey(); stopPayClick(); histToastStop(); }
    });
    KEEP.apply('hist.back');

    KEEP.register({
      name: 'hist.pager',
      group: 'history',
      label: 'ترقيم الصفحات في تاريخ الطلب يعدّد المسودات بس',
      install: function () {},
      remove: function () {}
    });
    KEEP.apply('hist.pager');

    KEEP.register({
      name: 'hist.skip',
      group: 'history',
      label: 'Esc في تاريخ الطلب = «تخطي» (رجوع لنقطة البيع)',
      install: startSkipKey,
      remove: stopSkipKey
    });
    KEEP.apply('hist.skip');

    KEEP.register({
      name: 'hist.remaining',
      group: 'history',
      label: 'إشعار تحت بيقول رجعنا للمسودة وكام طلب باقي',
      install: function () {},
      remove: function () { histToastStop(); }
    });
    KEEP.apply('hist.remaining');

    KEEP.register({
      name: 'hist.lastdirect',
      group: 'history',
      label: 'لو المسودة فيها طلب واحد بس، بعد الحفظ يرجع لنقطة البيع على طول',
      install: function () {},
      remove: function () {}
    });
    KEEP.apply('hist.lastdirect');

    KEEP.register({
      name: 'hist.all',
      group: 'history',
      label: 'لما المسودة تفضى، تاريخ الطلب يفتح على كل الطلبات',
      install: function () {},
      remove: stopWatch
    });
    KEEP.apply('hist.all');

    KEEP.register({
      name: 'hist.cache',
      group: 'history',
      label: 'تاريخ الطلب يفتح فوراً من كاش في الذاكرة، وبعدها تحديث صامت في الخلفية',
      install: hcStart,
      remove: hcStop
    });
    KEEP.apply('hist.cache');
  })();


  /* =====================================================================================
     القسم 20 — اختصارات الكيبورد.

     على شاشته: كل زر بيدوس عليه كل يوم بقى له مفتاح، من غير ما يسيب مكانه على الشاشة.
       F8        زر التحديث اللي جانب رقم الشيفت.
       R         الاسترداد (مرتجع).
       Q         إرسال الطلب: بيدوس زرار «إرسال الطلب» زي الماوس بالظبط، فبتفتح نافذة
                 اختيار الجلسة. (البيع السريع بقى من اللوحة بس، مابقاش له Q.)
       F1        الخصم العالمي، وجوّاه: السهم يمين/شمال يقلب بين مثبت والنسبة والمؤشر
                 بيفضل على القيمة، و Enter تأكيد، و Esc إلغاء.
       Enter     جوّه نافذة اختيار الجلسة اللي «إرسال الطلب» بيفتحها: بيبعت، بنفس دوسة
                 الماوس على الكلمة اللي بتبعت. وجوّه شاشة المرتجع: أمر جديد.
       Esc       جوّه شاشة المرتجع: عودة. وعلى شاشة البيع: بيدوس «إغلاق» اللي فوق شمال،
                 فبتفتح نافذة إغلاق الجلسة والمؤشر على كاش أوسكار. وجوّه النافذة: تجاهل.
       End       جوّه نافذة إغلاق الجلسة: إغلاق الجلسة.

     القاعدة اللي الحروف ماشية عليها: الحرف بيشتغل اختصار من أي مكان على شاشة البيع، وبس
     لما المؤشر مش جوّه خانة كتابة. لو المؤشر جوّه خانة البحث، الحرف بيتكتب في البحث زي أي
     تيل عادي. مفاتيح F والأسهم و Enter و Esc مابيكتبوش حروف، فبتشتغل والمؤشر جوّه الخانة،
     لكن مش بتشتغل وفيه نافذة مفتوحة فوق الشاشة.

     الحرف بيتقرا من مكانه على الكيبورد مش من الحرف اللي طلع، فالاختصار واحد بالعربي
     وبالإنجليزي. وكل اختصار وراه مفتاحه في اللوحة: المفتاح المقفول بيشيل سماعه للمفتاح ده
     بس، والتيل بيرجع يتصرف زي ما كان.
     ===================================================================================== */
  (function () {
    /* اللي كل الاختصارات بتقراه من مكان واحد. مفيش سماع ولا مؤقت هنا، فالمفتاح المقفول
       مابيسيبش أي أثر. */

    /* ظاهر بجد على الشاشة، مش موجود في الصفحة وخلاص. التيل بيسيب عناصر مخفية كتير (زي صندوق
       تلميح «طرق البحث» اللي visibility:hidden)، ولو حسبناها نافذة مفتوحة كل الاختصارات هتتوقف. */
    function isShown(el) {
      if (!el) return false;
      if (el.classList && el.classList.contains('oe_hidden')) return false;
      try {
        if (el.getClientRects && el.getClientRects().length === 0) return false;
        if (el.isConnected === false) return false;
        var __rr = el.getBoundingClientRect();
        if (!(__rr.width > 2 && __rr.height > 2)) return false;
        var cs = window.getComputedStyle(el);
        if (!cs) return true;
        if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        if (cs.opacity === '0') return false;
      } catch (e) {}
      return true;
    }

    function visible(sel) {
      var el = null;
      try { el = document.querySelector(sel); } catch (e) { return false; }
      return isShown(el);
    }

    /* الشاشة اللي التيل فاتحها دلوقتي. بنسأل التيل نفسه الأول، ولو ماعندهوش الجواب بنقراه
       من الشاشة الظاهرة. */
    function screenName() {
      try {
        var p = KEEP.pos();
        if (p && p.mainScreen && p.mainScreen.name) return p.mainScreen.name;
      } catch (e) {}
      if (visible('.product-screen')) return 'ProductScreen';
      if (visible('.payment-screen')) return 'PaymentScreen';
      if (visible('.ticket-screen')) return 'TicketScreen';
      return '';
    }

    function onProductScreen() {
      return screenName() === 'ProductScreen';
    }

    /* خانة كتابة = المؤشر جوّه حاجة بتتكتب. الحروف مابتشتغلش اختصار وهي جوّاها. */
    function isTextField(el) {
      if (!el || !el.tagName) return false;
      if (el.isContentEditable) return true;
      var tag = el.tagName.toLowerCase();
      if (tag === 'textarea' || tag === 'select') return true;
      if (tag !== 'input') return false;
      var type = (el.getAttribute('type') || 'text').toLowerCase();
      return type !== 'button' && type !== 'submit' && type !== 'checkbox' && type !== 'radio';
    }

    function typingInField(ev) {
      if (isTextField(ev && ev.target)) return true;
      return isTextField(document.activeElement);
    }

    /* نافذة مفتوحة فوق الشاشة: مفيش اختصار بيشتغل وراها، عشان مايفتحش نافذة فوق نافذة
       ومايدوسش زر في نافذة تانية. العناصر المخفية مابتتحسبش. */
    /* النافذة الفاضية اللي مالهاش كلام ولا زراير بتفضل في الصفحة بعد الإيصال، ومش نافذة
       حقيقية: مابتقفلش الاختصارات ولا بتمنع أي دوسة. */
    function realPopup(el) {
      try {
        if (String(el.innerText || '').trim()) return true;
        return !!el.querySelector('button, .button, input, select, textarea');
      } catch (e) { return true; }
    }

    function popupOpen() {
      var list = document.querySelectorAll('.popup, #posxPcOv, #__posxKeepPanel');
      for (var i = 0; i < list.length; i++) {
        if (!isShown(list[i])) continue;
        if (list[i].classList && list[i].classList.contains('popup') && !realPopup(list[i])) continue;
        return true;
      }
      return false;
    }

    function find(sel, root) {
      try { return (root || document).querySelector(sel); } catch (e) { return null; }
    }

    function click(el) {
      if (!el) return false;
      try { el.click(); return true; } catch (e) { return false; }
    }

    /* الحرف من مكانه على الكيبورد (code) هو الحكم الوحيد لما المتصفح يبلّغ عنه. السبب: في
       الكيبورد العربي مفتاح R بيطلع حرف «ق»، فلو قبلنا الحرف كمان، مفتاح R كان بيشغّل البيع
       السريع مع الاسترداد. الحرف العربي والإنجليزي بيتقبلوا بس لو مفيش code خالص. */
    function isLetter(ev, code, latin, arabic) {
      if (!ev) return false;
      if (ev.code) return ev.code === code;
      var key = ev.key || '';
      if (key === latin || key === latin.toUpperCase()) return true;
      return !!(arabic && key === arabic);
    }

    function plain(ev) {
      return !!(ev && !ev.ctrlKey && !ev.altKey && !ev.metaKey);
    }

    /* ---- الأزرار اللي التيل نفسه رسمها، بنوصلها بشكلها مش بكلامها ---- */

    /* زر الاسترداد في شريط أزرار شاشة البيع: أيقونة الرجوع لفوق. */
    function refundControl() {
      var icon = find('.product-screen .control-button i.fa-undo');
      return icon && icon.closest ? icon.closest('.control-button') : null;
    }

    /* زر البيع السريع اللي جاي من موديول البيع السريع. */
    function quickSaleControl() {
      return find('.product-screen .sh_pos_quick_order_control_button');
    }

    /* زر الخصم العالمي. */
    function globalDiscountControl() {
      return find('.product-screen .global_discount_button');
    }

    /* أزرار شاشة المرتجع: أمر جديد (highlight) وعودة (discard). فيه نسخة للموبايل بأيقونة
       لوحدها من غير كلام، فبناخد اللي ليه كلام مكتوب. */
    function ticketButton(kind) {
      var list = document.querySelectorAll('.ticket-screen button');
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        if (!b.textContent || !b.textContent.trim()) continue;
        if (kind === 'new' && b.classList.contains('highlight')) return b;
        if (kind === 'back' && b.classList.contains('discard')) return b;
      }
      return null;
    }

    /* ---- F8: نفس زر التحديث ---- */
    var refreshKey = null;
    function onRefreshKey(ev) {
      if (!plain(ev) || ev.key !== 'F8') return;
      if (popupOpen()) return;
      var btn = document.getElementById('__posxKeepRefresh');
      if (!btn) return;
      ev.preventDefault();
      ev.stopPropagation();
      click(btn);
    }
    function startRefreshKey() {
      if (refreshKey) return;
      refreshKey = onRefreshKey;
      document.addEventListener('keydown', refreshKey, true);
    }
    function stopRefreshKey() {
      if (!refreshKey) return;
      document.removeEventListener('keydown', refreshKey, true);
      refreshKey = null;
    }

    /* ---- R: الاسترداد ---- */
    var refundKey = null;
    function onRefundKey(ev) {
      if (!plain(ev) || !isLetter(ev, 'KeyR', 'r', '\u0631')) return;
      if (typingInField(ev) || popupOpen() || !onProductScreen()) return;
      var btn = refundControl();
      if (!btn) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      click(btn);
    }
    function startRefundKey() {
      if (refundKey) return;
      refundKey = onRefundKey;
      document.addEventListener('keydown', refundKey, true);
    }
    function stopRefundKey() {
      if (!refundKey) return;
      document.removeEventListener('keydown', refundKey, true);
      refundKey = null;
    }

    /* ---- Q: البيع السريع بس.
       إرسال الطلب مابيبقاش من أي اختصار — علاء طلبه بالماوس بس، زي ما السيستم بيعمل. */
    var quickKey = null;

    function onQuickKey(ev) {
      if (!plain(ev) || !isLetter(ev, 'KeyQ', 'q', '\u0642')) return;
      if (typingInField(ev) || popupOpen() || !onProductScreen()) return;
      var quick = quickSaleControl();
      if (quick && !isShown(quick)) quick = null;
      if (!quick) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      click(quick);
    }
    function startQuickKey() {
      if (quickKey) return;
      quickKey = onQuickKey;
      document.addEventListener('keydown', quickKey, true);
    }
    function stopQuickKey() {
      if (!quickKey) return;
      document.removeEventListener('keydown', quickKey, true);
      quickKey = null;
    }

    /* ---- F1: الخصم العالمي، وجوّاه الأسهم و Enter و Esc ---- */
    var discountKey = null;

    function discountPopup() {
      return find('.sh_discount_popup');
    }

    /* المؤشر بيرجع على خانة القيمة بعد أي قلبة، عشان يكتب الرقم على طول. */
    function focusDiscountValue() {
      var input = find('.sh_discount_popup .sh_discount_value');
      if (!input) return;
      try {
        input.focus({ preventScroll: true });
        input.selectionStart = input.selectionEnd = input.value.length;
      } catch (e) {}
    }

    /* مثبت والنسبة اختيارين بس، فالسهمين بيعملوا نفس الحاجة: يقلبوا للتاني. */
    function flipDiscountMode(pop) {
      var fixed = find('#discount_fixed_radio', pop);
      var percent = find('#discount_percentage_radio', pop);
      if (!fixed || !percent) return;
      var target = fixed.checked ? percent : fixed;
      click(target);
      setTimeout(focusDiscountValue, 0);
    }

    function onDiscountKey(ev) {
      if (!plain(ev)) return;
      var pop = discountPopup();
      if (pop) {
        if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
          ev.preventDefault();
          ev.stopPropagation();
          flipDiscountMode(pop);
          return;
        }
        if (ev.key === 'Enter') {
          var ok = find('.sh_discount_footer .button.confirm', pop) || find('.button.confirm', pop);
          if (!ok) return;
          ev.preventDefault();
          ev.stopPropagation();
          click(ok);
          return;
        }
        if (ev.key === 'Escape' || ev.key === 'Esc') {
          var cancel = find('.sh_discount_footer .button.cancel', pop) || find('.button.cancel', pop);
          if (!cancel) return;
          ev.preventDefault();
          ev.stopPropagation();
          click(cancel);
        }
        return;
      }
      if (ev.key !== 'F1') return;
      if (popupOpen() || !onProductScreen()) return;
      var btn = globalDiscountControl();
      if (!btn) return;
      ev.preventDefault();
      ev.stopPropagation();
      click(btn);
      setTimeout(focusDiscountValue, 300);
    }
    function startDiscountKey() {
      if (discountKey) return;
      discountKey = onDiscountKey;
      document.addEventListener('keydown', discountKey, true);
    }
    function stopDiscountKey() {
      if (!discountKey) return;
      document.removeEventListener('keydown', discountKey, true);
      discountKey = null;
    }

    /* ---- D: «إزالة الخصم» على شاشة البيع ----
       مفتاح لوحده، ومابيشتغلش والمؤشر في أي خانة كتابة أو خانة كمية (typingInField بتغطي
       الاتنين)، ولا وفيه نافذة مفتوحة، ولا على شاشة غير شاشة البيع. الحرف بيتقري من مكانه
       الفيزيائي (event.code = KeyD) زي باقي حروفنا، فالكيبورد العربي والإنجليزي واحد عنده.

       زرار «إزالة الخصم» مالوش كلاس خاص بيه في التل (القالب: div.control-button جواه a.btn)،
       فبنلاقيه بكلامه جوه عمود أزرار شاشة البيع. لو الكلام مااتطابقش مابنعملش أي حاجة خالص:
       أحسن ما ندوس زرار تاني بالغلط زي «إنشاء أمر الشراء». */
    var REMOVE_DISC_RE = /remove\s*discount|إزالة\s*الخصم|ازالة\s*الخصم/i;

    function removeDiscountControl() {
      var gd = globalDiscountControl();
      var box = gd && gd.parentNode;
      if (!box) return null;
      var list = box.querySelectorAll('.control-button');
      for (var i = 0; i < list.length; i++) {
        var t = (list[i].textContent || '').replace(/\s+/g, ' ').trim();
        if (t && REMOVE_DISC_RE.test(t)) return list[i];
      }
      return null;
    }

    var gdiscKey = null;
    function onGlobalDiscKey(ev) {
      try {
        if (!plain(ev)) return;
        if (!isLetter(ev, 'KeyD', 'd', '\u062f')) return;
        if (typingInField(ev) || popupOpen() || !onProductScreen()) return;
        var btn = removeDiscountControl();
        if (!btn || !isShown(btn)) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        click(btn);
      } catch (e) {}
    }
    function startGlobalDiscKey() {
      if (gdiscKey) return;
      gdiscKey = onGlobalDiscKey;
      document.addEventListener('keydown', gdiscKey, true);
    }
    function stopGlobalDiscKey() {
      if (gdiscKey) { document.removeEventListener('keydown', gdiscKey, true); gdiscKey = null; }
    }

    /* ---- شاشة العميل (زرار «العميل»، حرفه Y) ----
       أول ما الشاشة تفتح المؤشر بيروح على خانة بحث العميل وبيبقى في آخر النص، وEsc = دوسة على
       زرار «تخطي» اللي فيها (الرجوع لنقطة البيع). التركيز بيحصل مرة واحدة عند الفتح: لو الكاشير
       نقل المؤشر بنفسه، مابنخطفهوش تاني. */
    var custKey = null, custTimer = null, custWasOpen = false;

    function custScreen() {
      var s = document.querySelector('.partnerlist-screen');
      if (!s) return null;
      return isShown(s) ? s : null;
    }
    function custSearchBox(s) {
      var root = s || custScreen();
      if (!root) return null;
      var box = root.querySelector('.pos-search-bar input') || root.querySelector('.searchbox-client input');
      return box && isShown(box) ? box : null;
    }
    function custSkipButton(s) {
      var root = s || custScreen();
      if (!root) return null;
      var list = root.querySelectorAll('.button.back');
      for (var i = 0; i < list.length; i++) {
        if (!isShown(list[i])) continue;
        if ((list[i].textContent || '').indexOf('Sync') >= 0) continue;
        return list[i];
      }
      return null;
    }
    function custTick() {
      try {
        var s = custScreen();
        if (!s) { custWasOpen = false; return; }
        if (custWasOpen) return;
        var box = custSearchBox(s);
        if (!box) return;
        custWasOpen = true;
        setTimeout(function () {
          try {
            box.focus({ preventScroll: true });
            var v = box.value || '';
            box.setSelectionRange(v.length, v.length);
          } catch (e) {}
        }, 60);
      } catch (e) {}
    }
    /* صفوف العملاء الظاهرة على الشاشة، والصف المحدد هو اللي التل عامل عليه highlight. */
    function custRows(s) {
      var root = s || custScreen();
      if (!root) return [];
      var all = root.querySelectorAll('table.partner-list tbody tr.partner-line, .partner-list tr.partner-line');
      var out = [];
      for (var i = 0; i < all.length; i++) {
        var r = all[i].getBoundingClientRect();
        if (r.height > 4 && r.width > 4) out.push(all[i]);
      }
      return out;
    }
    function custIndex(rows) {
      for (var i = 0; i < rows.length; i++) {
        if (/(^|\s)highlight(\s|$)/.test(String(rows[i].className || ''))) return i;
      }
      return -1;
    }
    function custMark(rows, i) {
      for (var k = 0; k < rows.length; k++) rows[k].classList.remove('highlight');
      var el = rows[i];
      if (!el) return;
      el.classList.add('highlight');
      try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
    }

    function onCustKey(ev) {
      try {
        if (!ev || ev.ctrlKey || ev.altKey || ev.metaKey) return;
        var k = ev.key || '';
        if (k !== 'Escape' && k !== 'Esc' && k !== 'ArrowUp' && k !== 'ArrowDown' && k !== 'Enter') return;
        if (popupOpen()) return;
        var s = custScreen();
        if (!s) return;
        if (k === 'Escape' || k === 'Esc') {
          var btn = custSkipButton(s);
          if (!btn) return;
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          realPress(btn);
          return;
        }
        /* فوق/تحت بين أسماء العملاء، وEnter يختار اللي واقف عليه. الأسهم بتتقفل هنا عشان
           ماتحركش المؤشر جوّه خانة البحث. */
        var rows = custRows(s);
        if (!rows.length) return;
        var n = rows.length;
        if (k === 'ArrowUp' || k === 'ArrowDown') {
          var at = custIndex(rows);
          var next = at < 0 ? (k === 'ArrowDown' ? 0 : n - 1)
                            : (k === 'ArrowDown' ? (at + 1) % n : (at - 1 + n) % n);
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          custMark(rows, next);
          return;
        }
        if (k === 'Enter') {
          var i2 = custIndex(rows);
          if (i2 < 0) return;               /* مفيش اسم متحدد: Enter للتل زي ما هو */
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          realPress(rows[i2]);
        }
      } catch (e) {}
    }
    function startCustScreen() {
      if (!custKey) { custKey = onCustKey; document.addEventListener('keydown', custKey, true); }
      if (!custTimer) custTimer = setInterval(custTick, 300);
      try { custTick(); } catch (e) {}
    }
    function stopCustScreen() {
      if (custKey) { document.removeEventListener('keydown', custKey, true); custKey = null; }
      if (custTimer) { clearInterval(custTimer); custTimer = null; }
      custWasOpen = false;
    }

    /* ---- شاشة المرتجع: الأسهم زي شاشة البيع، والبحث بالصنف وهو بيكتب ----
       شاشة البيع هي الأصل، والقواعد هنا نفسها:
         - فوق/تحت في القائمة: فاتورة واحدة كل دوسة، وأول دوسة تحت بتبدأ من أول فاتورة.
         - يمين: تدخل سلة الفاتورة (سطورها). فوق/تحت جوّه السلة: سطر واحد كل دوسة.
         - شمال: ترجع للقائمة وواقف على نفس الفاتورة اللي دخلتها.
         - Tab: المؤشر على خانة البحث.
         - الكتابة في البحث: القائمة بتتفلتر في نفس اللحظة (محليًا على اللي محمّل)، وبعدها
           بحث التل نفسه بالصنف بيجيب نتايج كل الفواتير ويحدّث القائمة.
       الحالة بتتصفّر كل مرة الشاشة تفتح، فأول دوسة تحت بتبدأ من الأول دايمًا. */
    var refundIdx = -1;
    var refundInItems = false;
    var refundTick = null;
    var refundWasOpen = false;
    try { KEEP.refundInList = function () { return !refundInItems; }; } catch (e) {}
    function refundScreenEl() { return document.querySelector('.ticket-screen.refund_order_screen'); }
    /* مكوّن شاشة المرتجع نفسه. التل بيحتفظ بفواتير الشاشة في _state.syncedOrders، والوصول
       ليه من شجرة odoo اللي عارضها. (كل قسم في الملف ده لوحده، فمفيش دالة من قسم تاني هنا.) */
    function refundTicketComp() {
      try {
        var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
        if (!root) return null;
        var found = null;
        function walk(n, d) {
          if (!n || found || d > 40) return;
          var c = n.component || n;
          if (c && c._state && c._state.syncedOrders && c.env && c.env.pos &&
              typeof c.getSelectedSyncedOrder === 'function') { found = c; return; }
          var ch = (n.__owl__ && n.__owl__.children) || n.children || {};
          for (var k in ch) walk(ch[k], d + 1);
        }
        walk(root.__owl__ ? root.__owl__ : root, 0);
        return found;
      } catch (e) { return null; }
    }
    /* صفوف القائمة الظاهرة بس: الصفوف اللي فلترها البحث المحلي مخفيّة مابتتحسبش. */
    function refundRows() {
      var scr = refundScreenEl();
      if (!scr) return [];
      var all = scr.querySelectorAll('tbody tr');
      var out = [];
      for (var i = 0; i < all.length; i++) {
        if (all[i].style && all[i].style.display === 'none') continue;
        out.push(all[i]);
      }
      return out;
    }
    function refundMarkRows(rows) {
      var scr = refundScreenEl();
      if (!scr) return [];
      var all = scr.querySelectorAll('tbody tr');
      var out = [];
      for (var i = 0; i < all.length; i++) out.push(all[i]);
      return out;
    }
    function markRefundRow(rows, row) {
      var all = refundMarkRows();
      for (var i = 0; i < all.length; i++) {
        try { all[i].classList.remove('posx-refund-sel'); } catch (e) {}
        try { all[i].style.outline = ''; } catch (e) {}
      }
      if (row) {
        try { row.classList.add('posx-refund-sel'); } catch (e) {}
        try { row.style.outline = '2px solid #2b7cd3'; } catch (e) {}
      }
    }
    /* كل صفوف الجدول (الظاهرة والمخفية) — عشان نعرف الفاتورة اللي ورا أي صف. */
    function refundAllRows() {
      var scr = refundScreenEl();
      return scr ? [].slice.call(scr.querySelectorAll('tbody tr')) : [];
    }
    function refundOrderForRow(row) {
      var all = refundAllRows();
      var i = all.indexOf(row);
      if (i < 0) return null;
      var ts = refundTicketComp();
      var st = ts && ts._state && ts._state.syncedOrders;
      var arr = (st && st.toShow) ? st.toShow : [];
      return arr[i] || null;
    }
    /* فتح فاتورة في السلة الجانبية بنفس مكان التل اللي الدوسة بتكتب فيه، بدل دوسة ماوس على
       الصف: الدوسة على صف مفتوح بتقفل الفاتورة (التل بيقلب الاختيار)، وإحنا عايزين كل دوسة
       تفتح اللي واقف عليه وتسيبها مفتوحة. */
    function refundOpenOrder(order) {
      var ts = refundTicketComp();
      if (!ts || !order) return false;
      try {
        var key = (order.backendId === undefined || order.backendId === null) ? order.id : order.backendId;
        ts._state.ui.selectedSyncedOrderId = key;
        var first = null;
        try { first = order.get_orderlines ? order.get_orderlines()[0] : null; } catch (e) {}
        if (first && ts._state.ui.selectedOrderlineIds) ts._state.ui.selectedOrderlineIds[key] = first.id;
        return true;
      } catch (e) { return false; }
    }
    function moveRefund(delta) {
      var rows = refundRows();
      if (!rows.length) return false;
      var next = refundIdx < 0 ? 0 : refundIdx + delta;
      if (next < 0) next = 0;
      if (next > rows.length - 1) next = rows.length - 1;
      var same = (next === refundIdx);
      refundIdx = next;
      refundInItems = false;
      var rowEl = rows[next];
      markRefundRow(rows, rowEl);
      if (!same) refundOpenOrder(refundOrderForRow(rowEl));
      /* فتحت فاتورة تانية وهو لسه في القائمة: مفيش إطار على سطر السلة، ومفيش سطر متلوّن،
         لحد ما يدوس «يمين» بنفسه — زي شاشة البيع. */
      try { refundOutlineLine(-1); } catch (e) {}
      /* السطور بترسم بعد لحظة من فتح الفاتورة، فبنعيد الترميم بعد الرسم كمان */
      setTimeout(function () { try { if (!refundInItems) refundOutlineLine(-1); } catch (e) {} }, 150);
      setTimeout(function () { try { if (!refundInItems) refundOutlineLine(-1); } catch (e) {} }, 500);
      /* التل بيعيد رسم الجدول لما الاختيار يتغيّر، والتعليم بيتشال مع الرسم. بنرجّعه
         على نفس الصف بعد الرسم. */
      setTimeout(function () {
        try { if (rowEl && rowEl.isConnected) markRefundRow(null, rowEl); } catch (e) {}
      }, 90);
      return true;
    }
    /* سطور الفاتورة المفتوحة في السلة الجانبية، واختيار التل على أي سطر. */
    function refundCartOrder() {
      var ts = refundTicketComp();
      try { return ts && ts.getSelectedSyncedOrder ? ts.getSelectedSyncedOrder() : null; } catch (e) { return null; }
    }
    try { KEEP.refundCartOrder = refundCartOrder; } catch (e) {}
    function refundCartLines() {
      var o = refundCartOrder();
      try { return o && o.get_orderlines ? o.get_orderlines() : []; } catch (e) { return []; }
    }
    function refundLineAt(i) {
      var scr = refundScreenEl();
      if (!scr) return null;
      var ls = scr.querySelectorAll('.order-container .orderline');
      return ls[i] || null;
    }
    /* حاوية تمرير السلة في شاشة المرتجع (جوه الشاشة بس، مش الصفحة) */
    function refundCartScroller(el) {
      var node = el && el.parentNode;
      while (node && node.nodeType === 1 && node !== document.body) {
        try {
          var st = getComputedStyle(node);
          if (node.scrollHeight - node.clientHeight > 4 && /(auto|scroll)/.test(st.overflowY || '')) return node;
        } catch (e) {}
        node = node.parentNode;
      }
      return null;
    }
    function refundRevealLine(i) {
      var el = refundLineAt(i);
      var ls = refundCartLines();
      if (!el) return;
      var sc = refundCartScroller(el);
      if (!sc) return;
      var max = Math.max(0, sc.scrollHeight - sc.clientHeight);
      if (i <= 0) { sc.scrollTop = 0; return; }
      if (i >= ls.length - 1) { sc.scrollTop = max; return; }
      var r = el.getBoundingClientRect(), b = sc.getBoundingClientRect();
      var keep = sc.scrollTop, want = keep;
      if (r.top < b.top) want = keep + (r.top - b.top);
      else if (r.bottom > b.bottom) want = keep + (r.bottom - b.bottom);
      else return;
      sc.scrollTop = Math.max(0, Math.min(max, want));
    }
    function refundOutlineLine(i) {
      var scr = refundScreenEl();
      if (!scr) return;
      var ls = scr.querySelectorAll('.order-container .orderline');
      /* نفس إطار شاشة البيع بالظبط: نفس الخط الأزرق ونفس الملء الأزرق على سطر واحد بس.
         بنستخدم نفس الدالة اللي بترسم في السلة على شاشة البيع، فالشكلين ما يختلفوش. */
      if (KEEP.framePaint) {
        try { KEEP.framePaint(ls, i); return; } catch (e) {}
      }
      for (var k = 0; k < ls.length; k++) {
        try { ls[k].style.outline = (k === i) ? '2px solid #2b7cd3' : ''; } catch (e) {}
      }
    }
    function refundSelectedLineIndex() {
      var ts = refundTicketComp();
      var o = refundCartOrder();
      if (!ts || !o) return -1;
      var id = null;
      try { id = ts.getSelectedOrderlineId ? ts.getSelectedOrderlineId() : null; } catch (e) {}
      var ls = refundCartLines();
      for (var i = 0; i < ls.length; i++) if (String(ls[i].id) === String(id)) return i;
      return -1;
    }
    /* اختيار سطر في السلة: بنكتبه في نفس مكان التل (selectedOrderlineIds) عشان أزرار المرتجع
       تشتغل على السطر اللي واقف عليه، وبنعلّمه كمان على الشاشة. */
    function refundSelectLine(i) {
      var ts = refundTicketComp();
      var o = refundCartOrder();
      var ls = refundCartLines();
      if (!ts || !o || !ls.length) return false;
      if (i < 0) i = 0;
      if (i > ls.length - 1) i = ls.length - 1;
      try {
        var key = (o.backendId === undefined || o.backendId === null) ? o.id : o.backendId;
        if (ts._state && ts._state.ui && ts._state.ui.selectedOrderlineIds) {
          ts._state.ui.selectedOrderlineIds[key] = ls[i].id;
        }
      } catch (e) {}
      refundOutlineLine(i);
      /* السلة لازم تتحرك مع السطر المختار، وبس هي: بنحرّك حاوية السلة نفسها بالظبط زي شاشة
         البيع. scrollIntoView كان بيحرّك الصفحة كلها معاه (الشاشة كانت بتنط لفوق لما يدوس
         يمين)، فمابنستخدموش هنا خالص. */
      try { refundRevealLine(i); } catch (e) {}
      return true;
    }
    function moveRefundLine(delta) {
      var ls = refundCartLines();
      if (!ls.length) return false;
      var at = refundSelectedLineIndex();
      var next = at < 0 ? 0 : at + delta;
      if (next < 0) next = 0;
      if (next > ls.length - 1) next = ls.length - 1;
      return refundSelectLine(next);
    }
    function refundIntoItems() {
      var ls = refundCartLines();
      if (!ls.length) return false;
      refundFrameOff = false;
      refundInItems = true;
      /* اللون بيمشي معاه: دخل السلة، فصف الفاتورة في القائمة يتشال منه الأزرق */
      try { markRefundRow(null, null); } catch (e) {}
      var at = refundSelectedLineIndex();
      return refundSelectLine(at < 0 ? 0 : at);
    }
    function refundBackToList() {
      if (!refundInItems) return false;
      refundInItems = false;
      refundOutlineLine(-1);
      var rows = refundRows();
      if (refundIdx >= 0 && rows[refundIdx]) markRefundRow(rows, rows[refundIdx]);
      return true;
    }
    /* الشاشة فتحت من جديد: مفيش فاتورة متحددة ولا سطر، فأول دوسة تحت بتبدأ من الأول. */
    /* إطار سلة المرتجع بيتحرك مع اختيار التل نفسه: التل بيحدد سطر أول ما الفاتورة تتفتح،
       فالإطار لازم يبان عليه في نفس اللحظة — زي شاشة البيع بالظبط. لو الكاشير رجع لخانة
       البحث (تاب) الإطار يتشال ويفضل مشال لحد ما يرجع للسلة. */
    var refundFrameOff = false;
    function refundFrameTick() {
      try {
        if (!refundScreenEl()) return;
        /* مفيش إطار على سطر السلة طول ما هو في قائمة الفواتير: الإطار بيظهر بعد «يمين» بس،
           زي شاشة البيع بالظبط. */
        if (!refundInItems) { refundOutlineLine(-1); return; }
        /* الإطار بيتشال بس وهو واقف في خانة البحث. لو المؤشر ساب الخانة (بالسهم أو بماوس)،
           الإطار بيرجع لوحده — مش بيفضل مشال لحد ما يدوس حاجة. */
        if (refundFrameOff) {
          var ae = document.activeElement;
          if (ae && ae.tagName === 'INPUT') return;
          refundFrameOff = false;
        }
        var ls = refundCartLines();
        if (!ls.length) { refundOutlineLine(-1); return; }
        var at = refundSelectedLineIndex();
        if (at < 0) at = 0;
        var scr = refundScreenEl();
        if (!scr) return;
        var rows = scr.querySelectorAll('.order-container .orderline');
        var painted = -1;
        for (var k = 0; k < rows.length; k++) if (rows[k].getAttribute('data-posx-frame') === '1') painted = k;
        if (painted !== at) refundOutlineLine(at);
      } catch (e) {}
    }
    function refundStateTick() {
      try {
        var open = visible('.ticket-screen.refund_order_screen');
        if (open && !refundWasOpen) {
          refundIdx = -1;
          refundInItems = false;
          refundFrameOff = false;
          markRefundRow(null, null);
          refundOutlineLine(-1);
        }
        refundWasOpen = open;
        refundFrameTick();
      } catch (e) {}
    }
    var refundNavKey = null;
    function onRefundNavKey(ev) {
      if (!plain(ev) || !visible('.ticket-screen.refund_order_screen')) return;
      if (popupOpen()) return;
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        var d = ev.key === 'ArrowDown' ? 1 : -1;
        /* مفيش فاتورة ظاهرة في الصفحة وفي نتايج من الفهرس: الأسهم جوّه صندوق النتايج */
        if (rxHits.length && !refundRows().length) {
          if (rxMoveHit(d)) {
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          }
          return;
        }
        var ok = refundInItems ? moveRefundLine(d) : moveRefund(d);
        if (ok) {
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          refundBlurSearch();
          /* سهم = خرج من خانة البحث، فالإطار يرجع على السطر المختار في السلة */
          refundFrameOff = false;
          try { refundFrameTick(); } catch (e) {}
        }
        return;
      }
      if (ev.key === 'ArrowRight') {
        /* يمين = رجوع للسلة، حتى لو الكاشير واقف في خانة البحث: الإطار يرجع على السطر
           اللي هو واقف عليه، زي شاشة البيع بالظبط (شمال بيطلّعه، ويمين بيرجّعه). */
        if (refundInItems) {
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          refundFrameOff = false;
          refundBlurSearch();
          try { refundOutlineLine(refundSelectedLineIndex() < 0 ? 0 : refundSelectedLineIndex()); } catch (e) {}
          return;
        }
        if (refundIntoItems()) {
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          refundBlurSearch();
        }
        return;
      }
      if (ev.key === 'ArrowLeft') {
        /* شمال = خرج من السلة في كل الحالات: الإطار بيتشال مهما كانت الحالة اللي قبلها. */
        try { refundOutlineLine(-1); } catch (e) {}
        if (refundBackToList()) {
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        }
        return;
      }
      if (ev.key === 'Tab') {
        var tin = refundSearchInput();
        if (!tin) return;
        ev.preventDefault();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        try {
          tin.focus({ preventScroll: true });
          var tv = tin.value || '';
          tin.setSelectionRange(tv.length, tv.length);
        } catch (e) {}
        return;
      }
      /* Enter هنا بيدوس «أمر جديد» والمؤشر فين ما كان: شاشة المرتجع بتفتح والمؤشر جوه خانة
         البحث بتاعتها، فلو استنينا المؤشر يطلع منها المفتاح ده كان مش هيشتغل أصلاً. البحث في
         الشاشة دي شغال وهو بيكتب، مش محتاج Enter. */
      if (ev.key === 'Enter') {
        if (rxHits.length && !refundRows().length && rxOpenCurrent()) {
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          return;
        }
        /* لو الخانة فيها كلام، Enter مش بيعمل أمر جديد: الكاشير بيكتب بحث، والقائمة
           بتتفلتر لوحدها. الأمر الجديد يفضل على الخانة الفاضية زي ما هو. */
        try {
          var sInp = refundSearchInput();
          if (sInp && String(sInp.value || '').replace(/^\s+|\s+$/g, '')) return;
        } catch (e) {}
        /* قارئ الباركود بيقفل القراءة بـEnter. لو ده Enter بتاع سكانر (قراءة سريعة لسه خلصت)
           مانعملش «أمر جديد» - الكاشير بيضرب باركود في خانة بحث الطلبات مش بيطلب أمر جديد. */
        if (Date.now() - (window.__posxScanAt || 0) < 400) return;
        var fresh = ticketButton('new');
        if (!fresh) return;
        ev.preventDefault();
        ev.stopPropagation();
        click(fresh);
        return;
      }
      if (ev.key === 'Escape' || ev.key === 'Esc') {
        var back = ticketButton('back');
        if (!back) return;
        ev.preventDefault();
        ev.stopPropagation();
        click(back);
      }
    }
    /* المؤشر بيطلع من خانة البحث بأول دوسة سهم: الكتابة بعدها مش بتروح للبحث، وTab
       بترجّعه (فوق). */
    function refundBlurSearch() {
      try {
        var inp = refundSearchInput();
        if (inp && document.activeElement === inp) inp.blur();
      } catch (e) {}
    }
    /* رجع لخانة البحث بالتاب في شاشة المرتجع: ساب السلة، فإطار السلة يتشال — زي شاشة البيع. */
    function onRefundFocus(ev) {
      try {
        var t = ev.target;
        if (!t || !t.tagName || t.tagName !== 'INPUT') return;
        var scr = refundScreenEl();
        if (!scr || !scr.contains(t)) return;
        /* أول ما المؤشر يدخل خانة البحث بنبني الفهرس في الخلفية، فيبقى جاهز قبل ما يكتب —
           والفتح نفسه لسه من غير أي نداء. */
        try { if (!rxIndex || (!rxIndex.ready && !rxIndex.building)) refundIndexBuild(); } catch (e) {}
        refundFrameOff = true;
        refundOutlineLine(-1);
      } catch (e) {}
    }
    function startRefundNavKey() {
      if (refundNavKey) return;
      refundNavKey = onRefundNavKey;
      document.addEventListener('focusin', onRefundFocus, true);
      /* على window في مرحلة الالتقاط: الأسهم لازم توصل لنا قبل أي مستمع على document
         أو على خانة البحث (المؤشر في شاشة المرتجع بيبقى جوه خانة البحث). */
      window.addEventListener('keydown', refundNavKey, true);
      if (!refundTick) refundTick = setInterval(refundStateTick, 250);
    }
    function stopRefundNavKey() {
      if (refundNavKey) { window.removeEventListener('keydown', refundNavKey, true); refundNavKey = null; }
      try { document.removeEventListener('focusin', onRefundFocus, true); } catch (e) {}
      if (refundTick) { clearInterval(refundTick); refundTick = null; }
      refundIdx = -1;
      refundInItems = false;
      refundWasOpen = false;
    }

    /* ---- فهرس الفواتير المدفوعة: بيتحمّل مرة واحدة لما الشاشة تفتح ----
       التل بيجيب الفواتير صفحة صفحة (٨٠ في الصفحة). عشان البحث بالصنف يبقى فوري على كل
       الفواتير من غير أي نداء وهو بيكتب، بنبني فهرس مرة واحدة عند فتح الشاشة:
         - ids الفواتير المدفوعة كلها (نداء واحد)
         - اسم كل صنف على كل فاتورة (نداء واحد)
         - اسم الإيصال والتاريخ والإجمالي (نداء واحد)
       بعد كده الكتابة بتفلتر في الفهرس في نفس اللحظة، وأي فاتورة مختارة بتتجاب لوحدها. */
    var rxIndex = null;
    var rxBuildTimer = null;
    var rxHits = [];
    var rxHitIdx = -1;
    var rxScreenOpen = false;

    function refundIndexBuild() {
      if (rxIndex && (rxIndex.building || rxIndex.ready)) return;
      var ts = refundTicketComp();
      if (!ts || typeof ts.rpc !== 'function') return;
      var pos = ts.env.pos;
      var ctx = ts.env.session && ts.env.session.user_context;
      var cfg = pos && pos.config ? pos.config.id : null;
      rxIndex = { building: true, ready: false, text: {}, meta: {}, ids: [], at: Date.now() };
      Promise.resolve()
        .then(function () {
          return ts.rpc({ model: 'pos.order', method: 'search_paid_order_ids',
            kwargs: { config_id: cfg, domain: [], limit: 5000, offset: 0 }, context: ctx });
        })
        .then(function (r) {
          var ids = (r && r.ids) || [];
          rxIndex.ids = ids;
          if (!ids.length) return null;
          return ts.rpc({ model: 'pos.order.line', method: 'search_read',
            args: [[['order_id', 'in', ids]], ['order_id', 'product_id']], context: ctx })
            .then(function (lines) {
              for (var i = 0; i < lines.length; i++) {
                var l = lines[i];
                if (!l || !l.order_id) continue;
                var oid = l.order_id[0];
                var pn = l.product_id ? String(l.product_id[1] || '') : '';
                /* الاسم العربي للصنف موجود في قاعدة التيل نفسها (name) مش في display_name،
                   فالكتابة بالعربي كانت مابتوصلش لصنف. بنضيفه من غير أي نداء إضافي. */
                var ar = '';
                try {
                  var pid = l.product_id ? l.product_id[0] : null;
                  var lp = pid != null && pos && pos.db && pos.db.product_by_id ? pos.db.product_by_id[pid] : null;
                  if (lp) ar = String(lp.name || '') + ' ' + String(lp.display_name || '');
                } catch (e) {}
                var hay = (pn + ' ' + ar).toLowerCase();
                if (!hay.replace(/\s/g, '')) continue;
                rxIndex.text[oid] = (rxIndex.text[oid] ? rxIndex.text[oid] + ' ' : '') + hay;
              }
            });
        })
        .then(function () {
          if (!rxIndex.ids.length) return null;
          return ts.rpc({ model: 'pos.order', method: 'search_read',
            args: [[['id', 'in', rxIndex.ids]], ['id', 'name', 'date_order', 'amount_total']], context: ctx })
            .then(function (rows) {
              for (var i = 0; i < rows.length; i++) {
                var o = rows[i];
                if (!o) continue;
                rxIndex.meta[o.id] = { name: String(o.name || ''), date: String(o.date_order || ''), total: o.amount_total };
                var nm = String(o.name || '').toLowerCase();
                rxIndex.text[o.id] = nm + ' ' + (rxIndex.text[o.id] || '');
              }
            });
        })
        .then(function () {
          rxIndex.building = false;
          rxIndex.ready = true;
          try {
            document.documentElement.setAttribute('data-posx-refund-index',
              'ready:' + rxIndex.ids.length + ':' + Object.keys(rxIndex.text).length);
          } catch (e) {}
          /* لو الكاشير بدأ يكتب وإحنا لسه بنحمّل، بنعيد الفلترة على الفهرس الجديد */
          try { if (rsTerm) refundApply(rsTerm, true); } catch (e) {}
        })
        .catch(function (err) {
          rxIndex.building = false;
          try {
            document.documentElement.setAttribute('data-posx-refund-index',
              'err:' + String(err && err.message || err).slice(0, 50));
          } catch (e) {}
        });
    }

    function refundIndexMatches(term) {
      if (!rxIndex || !rxIndex.ready || !term) return null;
      var t = String(term).toLowerCase();
      var out = [];
      for (var i = 0; i < rxIndex.ids.length; i++) {
        var id = rxIndex.ids[i];
        var hay = rxIndex.text[id];
        if (hay && hay.indexOf(t) >= 0) out.push(id);
      }
      return out;
    }

    /* ---- صندوق النتايج: الفواتير اللي فيها الكلمة وموجودة في الفهرس بس مش في الصفحة ---- */
    function rxPanel() {
      var scr = refundScreenEl();
      if (!scr) return null;
      var el = scr.querySelector('.posx-refund-hits');
      if (el) return el;
      var bar = scr.querySelector('.pos-search-bar');
      if (!bar || !bar.parentNode) return null;
      el = document.createElement('div');
      el.className = 'posx-refund-hits';
      el.style.cssText = 'position:relative;margin:6px 8px;background:#fff;border:1px solid #2b7cd3;' +
        'border-radius:6px;max-height:210px;overflow:auto;z-index:5;font-size:14px;';
      bar.parentNode.insertBefore(el, bar.nextSibling);
      return el;
    }
    function rxHidePanel() {
      var scr = refundScreenEl();
      if (!scr) return;
      var el = scr.querySelector('.posx-refund-hits');
      if (el && el.parentNode) el.parentNode.removeChild(el);
      rxHits = [];
      rxHitIdx = -1;
    }
    function rxFormatDate(s) {
      try { return String(s || '').replace('T', ' ').slice(0, 16); } catch (e) { return ''; }
    }
    function rxShowPanel(matches, term) {
      var el = rxPanel();
      if (!el) return;
      if (!matches || !matches.length) { rxHidePanel(); return; }
      rxHits = matches.slice(0, 12);
      if (rxHitIdx < 0 || rxHitIdx >= rxHits.length) rxHitIdx = 0;
      var html = '<div style="padding:4px 8px;background:#2b7cd3;color:#fff;">' +
        rxHits.length + ' / ' + matches.length + ' \u0641\u0627\u062a\u0648\u0631\u0629 \u0641\u064a\u0647\u0627 \u00ab' +
        String(term).replace(/[<>&]/g, '') + '\u00bb</div>';
      for (var i = 0; i < rxHits.length; i++) {
        var id = rxHits[i];
        var m = (rxIndex.meta && rxIndex.meta[id]) || {};
        var bg = (i === rxHitIdx) ? 'background:#e8f1fb;' : '';
        html += '<div class="posx-refund-hit" data-oid="' + id + '" style="padding:4px 8px;cursor:pointer;' + bg + '">' +
          String(m.name || id) + ' \u2014 ' + rxFormatDate(m.date) + ' \u2014 ' + (m.total == null ? '' : m.total) + '</div>';
      }
      el.innerHTML = html;
      var items = el.querySelectorAll('.posx-refund-hit');
      for (var k = 0; k < items.length; k++) {
        items[k].addEventListener('click', function (ev) {
          var oid = ev.currentTarget.getAttribute('data-oid');
          refundOpenById(parseInt(oid, 10));
        });
      }
    }
    function rxMoveHit(delta) {
      try { document.documentElement.setAttribute('data-posx-rxhits', 'move:' + rxHits.length + ':' + rxHitIdx + ':' + delta); } catch (e) {}
      if (!rxHits.length) return false;
      rxHitIdx += delta;
      if (rxHitIdx < 0) rxHitIdx = 0;
      if (rxHitIdx > rxHits.length - 1) rxHitIdx = rxHits.length - 1;
      var el = refundScreenEl() ? refundScreenEl().querySelector('.posx-refund-hits') : null;
      if (el) {
        var items = el.querySelectorAll('.posx-refund-hit');
        for (var i = 0; i < items.length; i++) {
          items[i].style.background = (i === rxHitIdx) ? '#e8f1fb' : '';
        }
        try { items[rxHitIdx].scrollIntoView({ block: 'nearest' }); } catch (e) {}
      }
      return true;
    }
    function rxOpenCurrent() {
      if (!rxHits.length || rxHitIdx < 0) return false;
      return refundOpenById(rxHits[rxHitIdx]);
    }

    /* فتح فاتورة واحدة من الفهرس: بتتجاب لوحدها (نداء واحد صغير) وتتحط في كاش الشاشة،
       وبعدها بنحددها زي ما التل بيعمل لما تدوس على الصف. */
    function refundOpenById(id) {
      var ts = refundTicketComp();
      if (!ts || !id) return false;
      var st = ts._state && ts._state.syncedOrders;
      if (!st) return false;
      var ctx = ts.env.session && ts.env.session.user_context;
      var pos = ts.env.pos;
      var show = function (order) {
        try {
          ts._state.ui.selectedSyncedOrderId = id;
          var ls = order && order.get_orderlines ? order.get_orderlines() : [];
          if (ls[0] && ts._state.ui.selectedOrderlineIds) ts._state.ui.selectedOrderlineIds[id] = ls[0].id;
        } catch (e) {}
        refundInItems = false;
        refundIdx = -1;
        rxHidePanel();
        return true;
      };
      if (st.cache && st.cache[id]) return show(st.cache[id]);
      var Order = (st.toShow && st.toShow[0]) ? st.toShow[0].constructor : null;
      if (!Order || typeof Order.create !== 'function') return false;
      Promise.resolve()
        .then(function () {
          return ts.rpc({ model: 'pos.order', method: 'export_for_ui', args: [[id]], context: ctx });
        })
        .then(function (json) {
          var arr = json || [];
          if (!arr.length) return null;
          return Promise.resolve(pos._loadMissingProducts ? pos._loadMissingProducts(arr) : null)
            .then(function () { return pos._loadMissingPartners ? pos._loadMissingPartners(arr) : null; })
            .then(function () {
              arr.forEach(function (o) { st.cache[o.id] = Order.create({}, { pos: pos, json: o }); });
              show(st.cache[id]);
            });
        })
        .catch(function () {});
      return true;
    }

    /* ---- البحث في شاشة المرتجع: بالصنف، والقائمة بتتفلتر وهو بيكتب ----
       التيل عنده خانة بحث في الطلبات، بس بيفتح بيها قائمة «طرق البحث» (رقم الإيصال/التاريخ/
       العميل) وبيدور بعد Enter وبس. إحنا بنشيل القائمة دي وبنخلي الكتابة نفسها تفلتر
       قائمة الفواتير على طول، والبحث باسم الصنف اللي جوّه الفاتورة.
       حاجتين بيحصلوا مع كل حرف: (١) فلترة محلية فورية على الفواتير المحمّلة، عشان النتيجة
       تبان في نفس اللحظة، (٢) بعد ٢٥٠ مللي بحث التل نفسه (search_paid_order_ids) بالصنف
       على كل الفواتير، والقائمة بتتحدّث بنتايج البحث الكامل. */
    var rsTabUp = null, rsFocusIn = null;
    var rsKeyUp = null, rsInputEv = null, rsTickTimer = null, rsTimer = null;
    var rsTerm = '', rsWant = null, rsRunning = false, rsPatched = false, rsServerTerm = '';

    function refundSearchInput() {
      var scr = refundScreenEl();
      if (!scr) return null;
      var all = scr.querySelectorAll('input');
      for (var i = 0; i < all.length; i++) {
        var it = all[i];
        if ((it.getAttribute('type') || 'text').toLowerCase() !== 'text') continue;
        if (/(^|\s)radius-left(\s|$)/.test(String(it.className || ''))) return it;
      }
      return null;
    }

    /* نص كل فاتورة محمّلة (رقم الإيصال + أسماء الأصناف) للفلترة المحلية. */
    function refundRowTexts() {
      var ts = refundTicketComp();
      var st = ts && ts._state && ts._state.syncedOrders;
      var arr = (st && st.toShow) ? st.toShow : [];
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        var o = arr[i], s = '';
        try { s += String(o.name || '') + ' ' + String(o.pos_reference || '') + ' '; } catch (e) {}
        try {
          var ls = o.get_orderlines ? o.get_orderlines() : [];
          for (var k = 0; k < ls.length; k++) {
            var p = null;
            try { p = ls[k].get_product ? ls[k].get_product() : null; } catch (e) {}
            if (p && p.display_name) s += p.display_name + ' ';
            if (ls[k].full_product_name) s += ls[k].full_product_name + ' ';
          }
        } catch (e) {}
        out.push(s.toLowerCase());
      }
      return out;
    }
    /* ---- تخطيط ألوان الصفوف وقت البحث ----
       التل بيلوّن الصفوف بـ nth-child على ترتيبها الأصلي. لما الفلترة بتخفي صفوف، الصفوف
       الظاهرة بتحتفظ بترتيبها القديم، فبيطلع صفين رماديين جنب بعض. بنعيد التخطيط إحنا على
       الصفوف الظاهرة بس (نفس رمادي التل #e5e5e5 والأبيض)، وبنشيله أول ما البحث يتفضّى.
       القائمة العادية (من غير بحث) مابتتلمسش خالص. المفتاح: refund.zebra. */
    var ZEBRA_CSS = 'posx-zebra-css';
    function zebraCss() {
      if (document.getElementById(ZEBRA_CSS)) return;
      var st = document.createElement('style');
      st.id = ZEBRA_CSS;
      /* لازم نفس قوة قاعدة التل أو أعلى: التل عنده
         .pos .refund_order_screen .rightpane .orders .order-table tbody tr:not(.posx-refund-sel):nth-child(2n)
         بـ!important، فأي قاعدة أضعف منها مابتأثرش. */
      st.textContent =
        '.pos .refund_order_screen .rightpane .orders .order-table tbody tr.posx-zebra-grey{background:#e5e5e5!important}' +
        '.pos .refund_order_screen .rightpane .orders .order-table tbody tr.posx-zebra-white{background:#ffffff!important}';
      (document.head || document.documentElement).appendChild(st);
    }
    function restripe(rows, term) {
      try {
        var on = KEEP.isOn('refund.zebra');
        var n = 0;
        for (var i = 0; i < rows.length; i++) {
          var r = rows[i];
          if (!on || !term) { try { r.style.removeProperty('background-color'); } catch (e) {} continue; }
          if (r.getBoundingClientRect().height <= 2) { try { r.style.removeProperty('background-color'); } catch (e) {} continue; }
          /* لون مباشر على الصف بـ!important: ده بيغلب أي قاعدة في التل، عشان قواعد التل
             على nth-of-type بـ!important وكانت بتغلب كلاساتنا. */
          try { r.style.setProperty('background-color', n % 2 ? '#e5e5e5' : '#ffffff', 'important'); } catch (e) {}
          n++;
        }
      } catch (e) {}
    }
    /* الفلترة الفورية: بتخفي الصفوف اللي مش مطابقة في نفس اللحظة. */
    function refundLocalFilter(term) {
      var scr = refundScreenEl();
      if (!scr) return;
      var rows = scr.querySelectorAll('tbody tr');
      /* القائمة دي جاية من بحث التل نفسه للكلمة دي بالظبط: كل صف فيها مطابق عند التل،
         فمش بنخفي حاجة. الفلترة المحلية كانت بتخفي صفوف التل رجّعها (٤٢ رجعت، ٢٠ ظاهرة). */
      if (term && rsServerTerm && String(term) === rsServerTerm) {
        for (var z = 0; z < rows.length; z++) { try { rows[z].style.display = ''; } catch (e) {} }
        /* حتى بعد ما نتيجة التل تيجي: الصفوف هي نفس عناصر الصفحة الأصلية، فترتيب
           nth-child بتاعها قديم — بنعيد التخطيط إحنا على الظاهر. */
        restripe(rows, term);
        return;
      }
      if (!term) {
        for (var i = 0; i < rows.length; i++) { try { rows[i].style.display = ''; } catch (e) {} }
        restripe(rows, null);
        return;
      }
      var texts = refundRowTexts();
      var t = String(term).toLowerCase();
      /* الفلترة بتبص على الفهرس كمان مش على نص الصفحة بس: اسم الصنف العربي على فاتورة
         مش محمّلة مش موجود في الصفحة، فكانت القائمة بتفضل كلها ظاهرة لحد ما يدوس Enter. */
      var idx = (rxIndex && rxIndex.ready) ? rxIndex : null;
      for (var j = 0; j < rows.length; j++) {
        var hay = texts[j] || '';
        var hit = hay.indexOf(t) >= 0;
        if (!hit && idx) {
          try {
            var oo = refundOrderForRow(rows[j]);
            var oid = oo ? ((oo.backendId === undefined || oo.backendId === null) ? oo.id : oo.backendId) : null;
            var itext = oid != null ? idx.text[oid] : '';
            if (itext && itext.indexOf(t) >= 0) hit = true;
          } catch (e) {}
        }
        try { rows[j].style.display = hit ? '' : 'none'; } catch (e) {}
      }
      restripe(rows, term);
      refundIdx = -1;
      refundInItems = false;
      markRefundRow(null, null);
    }

    /* مسار البحث بتاع التيل نفسه: بنحط الـdomain بتاعنا على prototype شاشة المرتجع مرة
       واحدة، وبعدها الـdomain بيرجع للي التيل بيحسبه لما الخانة تبقى فاضية. */
    function refundPatchDomain() {
      if (rsPatched) return true;
      var ts = refundTicketComp();
      if (!ts || !ts.constructor || !ts.constructor.prototype) return false;
      var proto = ts.constructor.prototype;
      if (typeof proto._computeSyncedOrdersDomain !== 'function') return false;
      if (proto.__posxRefundSearch) { rsPatched = true; return true; }
      var orig = proto._computeSyncedOrdersDomain;
      proto._computeSyncedOrdersDomain = function () {
        try {
          if (rsTerm) {
            var t = '%' + rsTerm + '%';
            /* علاء طلب إن بحث الاسترداد يبص على خانة اسم الصنف بس («الشغل على كل الخانات
               ده اتلغى»). مع المفتاح مفتوح الـdomain بيرجع اسم الصنف لوحده، ومقفول بيرجع
               زي ما كان: الصنف أو اسم العميل أو رقم الإيصال. */
            if (KEEP.isOn('refund.pname')) {
              /* نفس مجال التل بالحرف: خيار «Product Name» عنده modelField = lines.product_id
                 (مش lines.product_id.name). الفرق ده كان بيقلّل النتايج: ilike على
                 lines.product_id بيدوّر على اسم المنتج زي ما التل بيعرضه. */
              return [['lines.product_id', 'ilike', t]];
            }
            return ['|', '|', ['lines.product_id.name', 'ilike', t],
                            ['name', 'ilike', t],
                            ['pos_reference', 'ilike', t]];
          }
        } catch (e) {}
        return orig.call(this);
      };
      proto.__posxRefundSearch = true;
      rsPatched = true;
      return true;
    }

    /* بعد أي تغيير في القائمة: مفيش صف متحدد، والبحث الجديد هو اللي يحدد */
    function refundAfterList() {
      try {
        refundIdx = -1;
        refundInItems = false;
        markRefundRow(null, null);
        /* القائمة اتغيّرت: أي إخفاء من الفلترة المحلية القديمة بيتشال، وبعدين الفلترة
           بتتطبّق تاني على الصفوف الجديدة (التل بيعيد استخدام نفس عناصر الصفوف). */
        var scr = refundScreenEl();
        if (scr) {
          var rows = scr.querySelectorAll('tbody tr');
          for (var i = 0; i < rows.length; i++) { try { rows[i].style.display = ''; } catch (e) {} }
        }
        if (rsTerm) refundLocalFilter(rsTerm);
      } catch (e) {}
    }

    function refundRunSearch() {
      if (rsRunning) return;
      rsRunning = true;
      (function step() {
        if (rsWant === null) { rsRunning = false; return; }
        rsWant = null;
        var ts = refundTicketComp();
        if (!ts || typeof ts._fetchSyncedOrders !== 'function') { rsRunning = false; return; }
        var termNow = rsTerm;
        try { if (ts._state && ts._state.syncedOrders) ts._state.syncedOrders.currentPage = 1; } catch (e) {}
        Promise.resolve()
          .then(function () { return ts._fetchSyncedOrders(); })
          .then(function () {
            /* الخانة اتغيّرت وإحنا في الطريق (مثلًا بقى عربي): النتيجة دي قديمة، مش بنلمسها. */
            if (rsTerm !== termNow) return;
            rsServerTerm = termNow;
            refundAfterList();
            try {
              document.documentElement.setAttribute('data-posx-refund-search',
                'ok:' + rsTerm + ':' + refundRows().length);
            } catch (e) {}
          })
          .catch(function (err) {
            try {
              document.documentElement.setAttribute('data-posx-refund-search',
                'err:' + rsTerm + ':' + String(err && err.message || err).slice(0, 60));
            } catch (e) {}
          })
          .then(function () { setTimeout(step, 0); });
      })();
    }

    /* كلمة فيها حروف عربي: الفلترة على الشاشة بس. بحث التل على السيرفر بيدور على الاسم
       الأساسي للصنف (إنجليزي)، فلو رحنا له بكلمة عربية بيرجع فاضي ويمسح اللي ظهر على الشاشة. */
    function refundIsArabic(t) {
      return /[\u0600-\u06FF]/.test(String(t || ''));
    }
    function refundApply(term, now) {
      term = String(term == null ? '' : term).replace(/^\s+|\s+$/g, '');
      if (term === rsTerm && !now) return;
      rsTerm = term;
      if (rsServerTerm && rsServerTerm !== term) rsServerTerm = '';
      /* الفلترة المحلية على طول، من غير أي انتظار: هي النتيجة اللي بتظهر على الشاشة. */
      try { refundLocalFilter(term); } catch (e) {}
      if (rsTimer) { clearTimeout(rsTimer); rsTimer = null; }
      /* بحث التل على السيرفر بيتنادى في حالة واحدة بس: الكلمة موجودة ومفيش ولا فاتورة
         محمّلة فيها. غير كده مفيش أي نداء، فمفيش «جاري التحميل» ولا انتظار وهو بيكتب. */
      var localHits = 0;
      try { localHits = refundRows().length; } catch (e) {}
      /* الفهرس بيتبني هنا بس: أول ما يكتب كلمة (حرفين على الأقل)، وبعد مهلة قصيرة. الفتح
         نفسه مابيعملش أي نداء، والفلترة المحلية على الصفحة المحمّلة بتشتغل في نفس اللحظة. */
      try {
        if (term && term.length >= 1 && (!rxIndex || (!rxIndex.ready && !rxIndex.building))) {
          if (rxBuildTimer) clearTimeout(rxBuildTimer);
          rxBuildTimer = setTimeout(function () { rxBuildTimer = null; try { refundIndexBuild(); } catch (e) {} }, 250);
        }
      } catch (e) {}
      try {
        var matches = refundIndexMatches(term);
        /* مفيش صندوق نتايج منفصل: النتايج بتظهر في قائمة الفواتير نفسها. الصندوق بيتشال
           في كل الحالات عشان مايفضلش حاجة غريبة على الشاشة. */
        try { rxHidePanel(); } catch (e) {}
        document.documentElement.setAttribute('data-posx-refund-search',
          (term ? 'local:' : 'cleared:') + term + ':' + localHits + ':' + (matches ? matches.length : -1));
      } catch (e) {}
      /* مفتاح refund.pname مقفول: زي الأصل بالظبط — مفيش أي نداء للسيرفر من هنا. */
      if (!KEEP.isOn('refund.pname')) return;
      /* المفتاح مفتوح: الكلمة موجودة ومفيش ولا فاتورة محمّلة فيها، وبعد مهلة قصيرة عشان
         مايبقاش فيه نداء مع كل حرف. الـdomain وقتها اسم الصنف بس (شوف refundPatchDomain). */
      if (!term) return;
      /* مفيش شرط على localHits: التل نفسه بيسأل السيرفر وبيعرض كل الفواتير اللي فيها الصنف،
         وإحنا كنا بنقف عند الصفحة المحمّلة لما نلاقي فيها مطابقة — فالعدد كان بيطلع أقل من
         التل (مثال: «actylogluta» ٢٣ عندنا و٤٢ عند التل). الفلترة المحلية فضلت معاينة فورية بس،
         والنتيجة النهائية بتيجي من نفس بحث التل. */
      rsTimer = setTimeout(function () {
        rsTimer = null;
        if (!KEEP.isOn('refund.pname')) return;
        if (!refundScreenEl()) return;
        if (rsTerm !== term) return;
        if (!refundPatchDomain()) {
          try { document.documentElement.setAttribute('data-posx-refund-search', 'nopatch'); } catch (e) {}
          return;
        }
        rsWant = rsTerm;
        refundRunSearch();
      }, now ? 0 : 350);
    }

    /* keyup في خانة البحث: بنوقفه قبل ما يوصل للتيل، فقائمة طرق البحث ما بتفتحش
       وبحث Enter بتاع التيل ما بيشتغلش (إحنا بنفلتر وهو بيكتب). */
    function onRefundSearchKeyUp(ev) {
      try {
        var inp = refundSearchInput();
        if (!inp || ev.target !== inp) return;
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        if (ev.stopPropagation) ev.stopPropagation();
        refundApply(inp.value);
      } catch (e) {}
    }
    function onRefundSearchInput(ev) {
      try {
        var inp = refundSearchInput();
        if (!inp || ev.target !== inp) return;
        refundApply(inp.value);
      } catch (e) {}
    }
    /* الخانة اتفضّت (أو الشاشة اتقفلت وفتحت تاني): نرجّع القائمة كلها */
    /* التل بيرسم السلة من جديد بعد كل حركة، ولحظة الرسم بيلوّن سطر بالأزرق قبل ما إحنا
       نلحق نرجّعه رمادي — ده اللي كان بيبان كـ«وميض». المستمع ده بيشتغل بعد تغيير الصفحة
       وقبل ما المتصفح يرسم، فبنرجّع اللون في نفس اللحظة، فمفيش وميض خالص. */
    var refundDomObs = null;
    function refundDomWatchStart() {
      if (refundDomObs || !window.MutationObserver) return;
      refundDomObs = new MutationObserver(function () {
        try { refundFrameTick(); } catch (e) {}
      });
      try {
        var scr = refundScreenEl();
        if (scr) refundDomObs.observe(scr, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      } catch (e) {}
    }
    function refundDomWatchStop() {
      if (refundDomObs) { try { refundDomObs.disconnect(); } catch (e) {} refundDomObs = null; }
    }
    function refundSearchTick() {
      try { refundFrameTick(); } catch (e) {}
      try {
        if (refundScreenEl()) {
          if (!refundDomObs) refundDomWatchStart();
          else if (refundDomObs && refundDomObs.takeRecords) refundDomObs.takeRecords();
        }
      } catch (e) {}
      try {
        var openNow = !!refundScreenEl();
        /* مفيش أي بناء للفهرس وقت فتح الشاشة: الفتح لازم يبقى زي الأصل بالظبط، من غير أي
           نداء ومن غير «جاري التحميل». الفهرس بيتبني بعدين، وأول ما الكاشير يكتب بس. */
        if (openNow && !rxScreenOpen) { rxScreenOpen = true; }
        if (!openNow && rxScreenOpen) { rxScreenOpen = false; rxIndex = null; if (rxBuildTimer) { clearTimeout(rxBuildTimer); rxBuildTimer = null; } rxHidePanel(); }
        if (!refundScreenEl()) { if (rsTerm) rsTerm = ''; return; }
        var inp = refundSearchInput();
        if (!inp) return;
        if (!inp.value && rsTerm) refundApply('', true);
      } catch (e) {}
    }
    /* ---- Tab على شاشة المرتجع: بحث ← قائمة الفواتير ← سلة المرتجع ← بحث (وبالنص متحدد) ----
       نفس اللي هو متعوّد عليه في شاشة البيع: آخر لفة في الدورة بترجّعه للبحث والنص متحدد،
       فأول حرف بيكتبه بيمسح اللي قبله. */
    function rTabScreen() {
      try {
        var s = document.querySelector('.ticket-screen.refund_order_screen');
        if (!s) return null;
        if (s.classList.contains('oe_hidden')) return null;
        var r = s.getBoundingClientRect();
        return r.height > 10 ? s : null;
      } catch (e) { return null; }
    }
    function rTabInput(s) {
      try { return s ? s.querySelector('input.radius-left') : null; } catch (e) { return null; }
    }
    function rTabList(s) {
      try { return s ? s.querySelector('.order-table') : null; } catch (e) { return null; }
    }
    function rTabCart(s) {
      try {
        if (!s) return null;
        var line = s.querySelector('li.orderline');
        if (line && line.parentNode) return line.parentNode;
        return s.querySelector('.order-container') || s.querySelector('.rightpane .orders') || null;
      } catch (e) { return null; }
    }
    function rTabFocus(el, select) {
      if (!el) return false;
      try {
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus();
        if (select && el.select) { try { el.select(); } catch (e) {} }
        return true;
      } catch (e) { return false; }
    }
    /* التل بيمسك Tab على window قبلنا وبيمنع انتشار الحدث، فمفيش أي مستمع بعد كده بيشوفه.
       فبنشتغل على keyup: التل حرّك المؤشر زي ما هو عايز، وإحنا بنحطه إحنا في المكان اللي بعده
       في الدورة — ونحدد النص لما نرجع للبحث. */
    var rZone = null;
    function rZoneOf(s, el) {
      if (!s || !el) return null;
      var inp = rTabInput(s), list = rTabList(s), cart = rTabCart(s);
      if (inp && (el === inp || (inp.contains && inp.contains(el)))) return 'search';
      if (list && list.contains && list.contains(el)) return 'list';
      if (cart && cart.contains && cart.contains(el)) return 'cart';
      return null;
    }
    function onRefundFocusIn(ev) {
      try {
        var s = rTabScreen();
        if (!s) { rZone = null; return; }
        var z = rZoneOf(s, ev.target);
        if (z) rZone = z;
      } catch (e) {}
    }
    function onRefundTabUp(ev) {
      try {
        if (!ev) return;
        if (ev.key !== 'Tab' && ev.keyCode !== 9) return;
        var s = rTabScreen();
        if (!s) return;
        var inp = rTabInput(s), list = rTabList(s), cart = rTabCart(s);
        var z = rZoneOf(s, document.activeElement) || rZone;
        var next = (z === 'search') ? 'list' : (z === 'list' ? 'cart' : 'search');
        if (next === 'list') { if (rTabFocus(list)) { rZone = 'list'; return; } next = 'cart'; }
        if (next === 'cart') { if (rTabFocus(cart)) { rZone = 'cart'; return; } next = 'search'; }
        if (rTabFocus(inp, true)) rZone = 'search';
      } catch (e) {}
    }

    function startRefundSearch() {
      if (!rsKeyUp) { rsKeyUp = onRefundSearchKeyUp; window.addEventListener('keyup', rsKeyUp, true); }
      if (!rsInputEv) { rsInputEv = onRefundSearchInput; window.addEventListener('input', rsInputEv, true); }
      if (!rsTabUp) { rsTabUp = onRefundTabUp; window.addEventListener('keyup', rsTabUp, true); }
      if (!rsFocusIn) { rsFocusIn = onRefundFocusIn; document.addEventListener('focusin', rsFocusIn, true); }
      if (!rsTickTimer) rsTickTimer = setInterval(refundSearchTick, 400);
    }
    function stopRefundSearch() {
      if (rsTabUp) { window.removeEventListener('keyup', rsTabUp, true); rsTabUp = null; }
      if (rsFocusIn) { document.removeEventListener('focusin', rsFocusIn, true); rsFocusIn = null; }
      if (rsKeyUp) { window.removeEventListener('keyup', rsKeyUp, true); rsKeyUp = null; }
      if (rsInputEv) { window.removeEventListener('input', rsInputEv, true); rsInputEv = null; }
      if (rsTickTimer) { clearInterval(rsTickTimer); rsTickTimer = null; }
      if (rsTimer) { clearTimeout(rsTimer); rsTimer = null; }
      if (rsTerm) { rsTerm = ''; rsWant = ''; refundRunSearch(); }
      try { refundLocalFilter(''); } catch (e) {}
    }

    /* ---- Esc على شاشة البيع: زرار «إغلاق» اللي فوق شمال في الشريط الأزرق ----
       الزرار ده بيفتح نافذة إغلاق الجلسة، مش بيقفل الجلسة بنفسه. جوّاه: End = إغلاق الجلسة،
       و Esc = تجاهل. والمؤشر بيتحط على خانة كاش أوسكار عشان يكتب مبلغ الشيفت على طول. */
    var closeKey = null;

    /* التيل فيه زرارين بنفس الكلاس: واحد قفل الكاشير (lock-button) وواحد «إغلاق». بناخد اللي
       مكتوب عليه إغلاق، مش أول واحد في الصفحة، عشان Esc مايقفلش الكاشير. */
    function closeButton() {
      var heads = document.querySelectorAll('.header-button');
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].classList.contains('lock-button')) continue;
        if (heads[i].textContent && heads[i].textContent.trim()) return heads[i];
      }
      return null;
    }

    /* المؤشر على صف كاش جوّه النافذة: بنختار الصف اللي اسمه كاش، ولو مالقيناه بناخد أول خانة. */
    function focusCashCounted() {
      var pop = find('.close-pos-popup');
      if (!pop) return;
      var rows = pop.querySelectorAll('tbody tr');
      var pick = null;
      for (var i = 0; i < rows.length; i++) {
        var input = rows[i].querySelector('input.pos-input');
        if (!input) continue;
        if (!pick) pick = input;
        var label = rows[i].querySelector('td');
        if (label && label.textContent && label.textContent.indexOf('\u0643\u0627\u0634') > -1) {
          pick = input;
          break;
        }
      }
      if (!pick) return;
      try {
        pick.focus({ preventScroll: true });
        pick.select && pick.select();
      } catch (e) {}
    }

    function onCloseKey(ev) {
      if (!plain(ev)) return;
      var pop = find('.close-pos-popup');
      if (pop) {
        if (ev.key === 'End') {
          var shut = find('.footer .button.highlight', pop);
          if (!shut) return;
          ev.preventDefault();
          ev.stopImmediatePropagation();
          click(shut);
          return;
        }
        if (ev.key === 'Escape' || ev.key === 'Esc') {
          var skip = find('.closing_popup_discard_button', pop);
          if (!skip) return;
          ev.preventDefault();
          ev.stopImmediatePropagation();
          click(skip);
        }
        return;
      }
      if (ev.key !== 'Escape' && ev.key !== 'Esc') return;
      /* شاشة المرتجع مفتوحة؟ Esc هناك معناه «عودة»، مش «إغلاق الجلسة». */
      if (visible('.ticket-screen.refund_order_screen')) return;
      if (popupOpen() || !onProductScreen()) return;
      var btn = closeButton();
      if (!btn) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      click(btn);
      setTimeout(focusCashCounted, 400);
      setTimeout(focusCashCounted, 1400);
    }
    function startCloseKey() {
      if (closeKey) return;
      closeKey = onCloseKey;
      document.addEventListener('keydown', closeKey, true);
    }
    function stopCloseKey() {
      if (!closeKey) return;
      document.removeEventListener('keydown', closeKey, true);
      closeKey = null;
    }

    /* ---- Q: إرسال الطلب، و Enter: يبعت الجلسة ----
       طلب علاء: Q لإرسال الطلب، و Enter جوّه نافذة اختيار الجلسة بيعمل نفس اللي بيعمله
       الماوس على الكلمة اللي بتبعت. فمفيش أي دوسة صناعية على صف ولا نداء لدوال الموديول:
       بنعمل نفس اللي الدوسة بتعمله بالظبط — click على نفس العنصر اللي الماوس كان هيدوس عليه.

       لو التيل بيسمح باختيار أكتر من جلسة، الكلمة اللي بتبعت هي زرار الإرسال في فوتر
       النافذة. ولو مابيسمحش (اللي إحنا عليه دلوقتي)، الكلمة هي اسم الجلسة نفسه، لأن الدوسة
       عليه هي اللي بتبعت. ومفيش أي اختيار من عندنا: لو فيه أكتر من جلسة ومفيش واحدة متعلّمة،
       Enter مابيعملش حاجة.

       كله جوّه try/catch، ومفيش أي مرجع لدالة من نطاق تاني. */
    var SEND_CONTROL = '\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628';
    var SEND_POPUP = '.sh_select_receiver_popup';
    var sendQ = null, sendBusy = false;

    function sendShown(el) {
      if (!el) return false;
      try {
        if (el.classList && el.classList.contains('oe_hidden')) return false;
        if (el.getClientRects && el.getClientRects().length === 0) return false;
        if (el.isConnected === false) return false;
        var __rr = el.getBoundingClientRect();
        if (!(__rr.width > 2 && __rr.height > 2)) return false;
        var cs = window.getComputedStyle(el);
        if (!cs) return true;
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
      } catch (e) {}
      return true;
    }

    function sendPopup() {
      var p = null;
      try { p = document.querySelector(SEND_POPUP); } catch (e) { return null; }
      return sendShown(p) ? p : null;
    }

    function sendControlButton() {
      var list = document.querySelectorAll('.control-button');
      for (var i = 0; i < list.length; i++) {
        if ((list[i].innerText || '').replace(/\s+/g, ' ').trim() === SEND_CONTROL) return list[i];
      }
      return null;
    }

    function sendWord(p) {
      var b = p.querySelector('.footer .button.confirm');
      return sendShown(b) ? b : null;
    }

    function sendRows(p) {
      var out = [], list = p.querySelectorAll('tr.session_row');
      for (var i = 0; i < list.length; i++) {
        if (list[i].getAttribute('data-session-id')) out.push(list[i]);
      }
      return out;
    }

    /* تمرير محدود بمنطقة العنصر نفسه (قائمة الأصناف أو السلة)، وممنوع أي حاوية مشتركة.
       scrollIntoView كان بيتمرر كل الحاويات اللي فوق العنصر لحد الصفحة — يعني الحاوية الكبيرة
       اللي فيها القائمة والسلة مع بعض، فالاتنين كانوا بيتحركوا مع بعض (شكوى علاء، 18 ديسمبر). */
    function boundedReveal(el) {
      try {
        if (!el || !el.getBoundingClientRect) return;
        var inList = el.closest ? el.closest('.products-widget') : null;
        var inCart = el.closest ? el.closest('.order-container') : null;
        var guard = inList || inCart;
        if (!guard) return;                       /* بره المنطقتين: مفيش أي تمرير */
        var node = el.parentNode;
        while (node && node.nodeType === 1 && node !== document.body) {
          if (!guard.contains(node)) break;       /* طلعنا بره المنطقة: نقف */
          if (!inCart && node.querySelector && node.querySelector('.orderline')) break;
          var st = getComputedStyle(node);
          if (node.scrollHeight - node.clientHeight > 4 && /(auto|scroll)/.test(st.overflowY || '')) {
            var r = el.getBoundingClientRect(), b = node.getBoundingClientRect();
            if (r.top < b.top || r.bottom > b.bottom) {
              var delta = (r.top + r.height / 2) - (b.top + node.clientHeight / 2);
              var target = node.scrollTop + delta;
              var max = node.scrollHeight - node.clientHeight;
              if (target < 0) target = 0;
              if (target > max) target = max;
              node.scrollTop = target;
            }
            return;
          }
          node = node.parentNode;
        }
      } catch (e) {}
    }

    /* دوسة ماوس بالظبط: نفس التسلسل اللي المتصفح بيبعته لما بندوس بالماوس:
       pointerdown → mousedown → focus → pointerup → mouseup → click، كلها على العنصر
       نفسه وبإحداثياته الحقيقية، مش click مجرد. */
    function realPress(el) {
      if (!el) return false;
      var x = 0, y = 0;
      try {
        var r = el.getBoundingClientRect();
        x = Math.round(r.left + r.width / 2);
        y = Math.round(r.top + r.height / 2);
      } catch (e) {}
      boundedReveal(el);
      function make(type, Ctor, extra) {
        var o = {
          bubbles: true, cancelable: true, composed: true, view: window,
          clientX: x, clientY: y, screenX: x, screenY: y,
          button: 0, detail: 1
        };
        if (extra) { for (var k in extra) { if (extra.hasOwnProperty(k)) o[k] = extra[k]; } }
        try { return new Ctor(type, o); } catch (e) { return null; }
      }
      var seq = [
        ['pointerdown', window.PointerEvent, { buttons: 1, pointerId: 1, isPrimary: true, pointerType: 'mouse' }],
        ['mousedown', window.MouseEvent, { buttons: 1 }],
        ['pointerup', window.PointerEvent, { buttons: 0, pointerId: 1, isPrimary: true, pointerType: 'mouse' }],
        ['mouseup', window.MouseEvent, { buttons: 0 }],
        ['click', window.MouseEvent, { buttons: 0 }]
      ];
      var i, e;
      for (i = 0; i < seq.length; i++) {
        if (!seq[i][1]) continue;
        if (seq[i][0] === 'mousedown' || seq[i][0] === 'pointerdown') {
          try { if (el.focus) el.focus(); } catch (x2) {}
        }
        e = make(seq[i][0], seq[i][1], seq[i][2]);
        if (e) { try { el.dispatchEvent(e); } catch (x3) {} }
      }
      return true;
    }

    function quickSaleOnScreen() {
      var q = null;
      try { q = document.querySelector('.product-screen .sh_pos_quick_order_control_button'); } catch (e) { return false; }
      return sendShown(q);
    }

    function onSendQ(ev) {
      try {
        if (!plain(ev) || sendBusy) return;
        if (ev.code) {
          if (ev.code !== 'KeyQ') return;
        } else {
          var k = ev.key || '';
          if (k !== 'q' && k !== 'Q' && k !== '\u0642') return;
        }
        if (typingInField(ev)) return;
        if (sendPopup()) return;
        /* الأولوية: البيع السريع الأول لو موجود على الشاشة، وإرسال الطلب بعده. */
        if (quickSaleOnScreen()) return;
        var btn = sendControlButton();
        if (!btn) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        sendBusy = true;
        setTimeout(function () { sendBusy = false; }, 600);
        realPress(btn.querySelector('a') || btn);
      } catch (e) {}
    }

    /* Enter مابنلمسهوش خالص: التيل نفسه بيأكد نافذة اختيار الجلسة على keyup
       (PopupContainer._onWindowKeyup مع confirmKey = Enter). اختيار السطر جوّه النافذة بالماوس،
       والتل بيكمل لوحده. مفيش أي مفتاح عندنا بيدوس جوّه نافذة الجلسات: Q بتفتحها وبس (طلب علاء،
       17 ديسمبر 2026 — End اتشال بالكامل). */

    function startSendKeys() {
      if (!sendQ) { sendQ = onSendQ; document.addEventListener('keydown', sendQ, true); }
    }
    function stopSendKeys() {
      if (sendQ) { document.removeEventListener('keydown', sendQ, true); sendQ = null; }
    }

    /* ---- طرق الدفع بحروفها ----
       C كاش أوسكار، B بنك، N تأمين، V فودافون كاش، I انستا باي، A حساب عميل.
       التيل عنده حروفه في موديول الاختصارات، وفيه حرف واحد متكرر: C للكاش و C لزرار
       «العميل». الموديول بيشغّل زرار العميل الأول، فبيفتح قايمة العملاء بدل ما يختار الكاش.
       الحل: على شاشة الدفع بس، بنشيل حرف زرار العميل من إعدادات الموديول في الذاكرة (ونرجّعه
       زي ما كان أول ما نخرج من الشاشة)، وبننفّذ إحنا الحروف اللي فوق. ولو الموديول أصلاً
       حاطط نفس الحرف لنفس طريقة الدفع، بنسيبه هو يعملها عشان مايحصلش دوسة مزدوجة. */
    var JOURNAL_MAP = { C: 'cash', B: 'bank', N: 'insurance', V: 'vodafone', I: 'insta', A: 'customer' };
    var journalDown = null, journalTimer = null, journalGuard = null;

    function jnorm(v) { return String(v || '').toLowerCase().replace(/[\s_\-\.\/]/g, ''); }

    function journalKind(name) {
      var n = jnorm(name);
      if (!n) return '';
      if (n.indexOf('vodafone') >= 0) return 'vodafone';
      if (n.indexOf('insta') >= 0) return 'insta';
      if (n.indexOf('insurance') >= 0) return 'insurance';
      if (n.indexOf('customer') >= 0 || n.indexOf('account') >= 0) return 'customer';
      if (n.indexOf('bank') >= 0) return 'bank';
      if (n.indexOf('cash') >= 0) return 'cash';
      return '';
    }

    function journalButtons() {
      var box = null;
      try { box = document.querySelector('.paymentmethods'); } catch (e) { box = null; }
      if (!box) return [];
      var items = box.querySelectorAll('.paymentmethod');
      var out = [];
      for (var i = 0; i < items.length; i++) {
        var el = items[i];
        var label = el.querySelector ? el.querySelector('.payment-name') : null;
        var nm = label ? (label.innerText || '') : (el.innerText || '');
        out.push({ el: el, kind: journalKind(nm) });
      }
      return out;
    }

    /* الحرف اللي الموديول نفسه حاططه لطريقة الدفع دي، لو موجود */
    function moduleLetter(kind) {
      try {
        var pos = KEEP.pos();
        var list = (pos && pos.journal_key) || [];
        for (var i = 0; i < list.length; i++) {
          var it = list[i];
          if (!it || !it.key_journals) continue;
          var pm = it.payment_method_id || [];
          if (journalKind(pm[1]) === kind) return String(it.key_journals).toUpperCase();
        }
      } catch (e) {}
      return '';
    }

    function clickJournal(kind) {
      var list = journalButtons();
      for (var i = 0; i < list.length; i++) {
        if (list[i].kind === kind) {
          try {
            list[i].el.click();
            /* قسم pay.reveal بيزحّف صندوق طرق الدفع للزرار المختار، لو السويتش بتاعه مفتوح */
            if (KEEP.payReveal) KEEP.payReveal(list[i].el);
            return true;
          } catch (e) { return false; }
        }
      }
      return false;
    }

    /* زرار «العميل» حرفه U (مش C، عشان C بقت كاش أوسكار). الحرف بيتحط في إعدادات
       الموديول في الذاكرة، والزرار نفسه شغال بالماوس زي ما هو. لو طلب حرف تاني،
       بيتغير في CUSTOMER_KEY وبس. */
    var CUSTOMER_KEY = 'Y';
    /* حروف طرق الدفع بتاعتنا. أي حرف منهم ممنوع يوصل لحروف التل العامة على شاشة الدفع. */
    var JOURNAL_LETTERS = { C: 1, B: 1, N: 1, V: 1, I: 1, A: 1 };
    function shortcutSet() {
      try {
        var pos = KEEP.pos();
        var sid = pos && pos.config && pos.config.select_shortcut && pos.config.select_shortcut[0];
        return (sid && pos.db && pos.db.shortcuts_by_id) ? pos.db.shortcuts_by_id[sid] : null;
      } catch (e) { return null; }
    }
    /* حرف «الرجوع» في إعدادات التل. لو ده نفس حرف طريقة دفع، الرجوع بيفتح تأكيد «حذف طرق
       الدفع» — وده اللي حصل مع B. */
    function backLetter() {
      var set = shortcutSet();
      return set ? String(set.back_screen || '').toUpperCase() : '';
    }
    /* حرف زرار «سداد» اللي تحت في شاشة البيع. لو اتغير تاني، بيتغير هنا وبس. */
    var PAY_BUTTON_KEY = '';
    var guard = null;
    function guardApply() {
      try {
        var pos = KEEP.pos();
        var sid = pos && pos.config && pos.config.select_shortcut && pos.config.select_shortcut[0];
        var set = sid && pos.db && pos.db.shortcuts_by_id && pos.db.shortcuts_by_id[sid];
        if (!set) return;
        if (!guard || guard.set !== set) {
          if (guard) {
            try { guard.set.customer_screen = guard.customer; } catch (e) {}
            try { guard.set.next_screen = guard.next; } catch (e) {}
          }
          guard = { set: set, customer: set.customer_screen, next: set.next_screen, back: set.back_screen };
        }
        if (set.customer_screen !== CUSTOMER_KEY) set.customer_screen = CUSTOMER_KEY;
        /* زرار «سداد» اللي تحت في شاشة البيع بقى حرفه B عندنا، فبنشيل حرف الموديول بتاعه
           عشان مايبقاش فيه حرفين لنفس الزرار. */
        if (set.next_screen !== PAY_BUTTON_KEY) set.next_screen = PAY_BUTTON_KEY;
        /* لو حرف «الرجوع» في التل هو نفسه حرف طريقة دفع (B مثلاً)، بنشيله وهو على شاشة الدفع
           عشان مايفتحش تأكيد حذف طرق الدفع. الرجوع لسه موجود بـEsc، وبنرجّع الحرف زي ما كان
           أول ما نخرج من الشاشة. */
        if (set.back_screen && JOURNAL_LETTERS[String(set.back_screen).toUpperCase()]) set.back_screen = '';
      } catch (e) {}
    }
    function guardOff() {
      if (!guard) return;
      try { guard.set.customer_screen = guard.customer; } catch (e) {}
      try { guard.set.next_screen = guard.next; } catch (e) {}
      try { guard.set.back_screen = guard.back; } catch (e) {}
      guard = null;
    }

    /* الحرف بيتقرا من مكانه الفيزيائي على الكيبورد (KeyB/KeyC/...) مش من الحرف اللي طلع،
       عشان الاختصار يشتغل والكيبورد عربي أو إنجليزي. */
    var JOURNAL_CODES = { KeyC: 'C', KeyB: 'B', KeyN: 'N', KeyV: 'V', KeyI: 'I', KeyA: 'A' };
    function journalLetter(ev) {
      var c = ev && ev.code ? String(ev.code) : '';
      if (c && JOURNAL_CODES[c]) return JOURNAL_CODES[c];
      var k = String((ev && ev.key) || '').toUpperCase();
      return JOURNAL_MAP[k] ? k : '';
    }

    function onJournalDown(ev) {
      if (!ev) return;
      if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (!visible('.payment-screen')) return;
      if (typingInField(ev)) return;
      var pressed = journalLetter(ev);
      if (!pressed) return;
      var kind = JOURNAL_MAP[pressed];
      if (!kind) return;
      /* الموديول شايل نفس الحرف لطريقة الدفع، و«الرجوع» مش واخد نفس الحرف: نسيبه هو يدوس. */
      if (moduleLetter(kind) === pressed && backLetter() !== pressed) return;
      /* غير كده الحرف بتاعنا ومابيوصلش للتل خالص: ممكن التل يكون رابط نفس الحرف بـ«رجوع»،
         والرجوع بيفتح «هل أنت متأكد؟ حذف طرق الدفع». بنقفل الحدث من هنا (window capture) قبل
         ما يوصل لحروف التل، وبعدها بنضغط طريقة الدفع بنفسنا. */
      ev.preventDefault();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      ev.stopPropagation();
      clickJournal(kind);
    }

    function startJournalKey() {
      if (journalDown) return;
      journalDown = onJournalDown;
      window.addEventListener('keydown', journalDown, true);
      guardApply();
      journalTimer = setInterval(guardApply, 400);
    }
    function stopJournalKey() {
      if (journalDown) { window.removeEventListener('keydown', journalDown, true); journalDown = null; }
      if (journalTimer) { clearInterval(journalTimer); journalTimer = null; }
      guardOff();
    }

    /* ---- P: زرار «سداد» في شاشة الدفع، و Esc: «تجاهل» ----
       الاتنين بيدوسوا الزرار اللي على الشاشة بنفس دوسة الماوس، مش نداء لدالة من الموديول.
       Enter مابنلمسهوش. */
    var sadadKey = null, tajaholKey = null, payButtonKey = null;
    function paymentButton(sels) {
      for (var j = 0; j < sels.length; j++) {
        var list = document.querySelectorAll(sels[j]);
        for (var i = 0; i < list.length; i++) {
          if (isShown(list[i])) return list[i];
        }
      }
      return null;
    }
    function onSadad(ev) {
      try {
        if (!ev || !ev.key) return;
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        if (ev.code) { if (ev.code !== 'KeyP') return; }
        else { if (String(ev.key).toUpperCase() !== 'P') return; }
        if (!visible('.payment-screen')) return;
        if (typingInField(ev) || popupOpen()) return;
        var btn = paymentButton(['.payment-screen .button.next', '.payment-screen .button.highlight']);
        if (!btn) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        realPress(btn.querySelector('a') || btn);
      } catch (e) {}
    }
    function onTajahol(ev) {
      try {
        if (!ev || !ev.key) return;
        if (ev.key !== 'Escape' && ev.key !== 'Esc') return;
        if (!visible('.payment-screen')) return;
        if (typingInField(ev) || popupOpen()) return;
        var btn = paymentButton(['.payment-screen .button.back', '.payment-screen .header-button.back', '.payment-screen .button.discard']);
        if (!btn) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        realPress(btn.querySelector('a') || btn);
      } catch (e) {}
    }
    /* Enter على شاشة الدفع: بيدوس زرار التأكيد اللي تحت جنب خانة الملاحظة (سداد)،
       بنفس دوسة الماوس. محدود على الشاشة دي وبس، وفيه مهلة صغيرة ضد الدوسة المزدوجة. */
    var saveKey = null, lastSaveAt = 0;
    function onSaveKey(ev) {
      try {
        if (!ev || (ev.key !== 'Enter' && ev.keyCode !== 13)) return;
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        if (!visible('.payment-screen')) return;
        if (typingInField(ev) || popupOpen()) return;
        var now = Date.now();
        if (now - lastSaveAt < 700) { ev.preventDefault(); return; }
        var btn = paymentButton(['.payment-screen .button.next', '.payment-screen .button.highlight']);
        if (!btn) return;
        lastSaveAt = now;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        realPress(btn.querySelector('a') || btn);
      } catch (e) {}
    }
    /* P على شاشة البيع: بيدوس زرار «سداد» اللي تحت جنب إجمالي السلة (نفس دوسة الماوس).
       وعلى شاشة الدفع P لسه بتدوس سداد، و B لسه Bank — كل حرف حسب الشاشة اللي هو فيها. */
    function onPayButtonKey(ev) {
      try {
        if (!ev || !ev.key) return;
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        if (ev.code) { if (ev.code !== 'KeyP') return; }
        else { if (String(ev.key).toUpperCase() !== 'P') return; }
        if (visible('.payment-screen')) return;
        if (!onProductScreen()) return;
        if (typingInField(ev) || popupOpen()) return;
        var btn = paymentButton(['.product-screen .button.pay', '.button.pay']);
        if (!btn) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        realPress(btn.querySelector('a') || btn);
      } catch (e) {}
    }
    function startSadadKey() {
      if (!sadadKey) { sadadKey = onSadad; document.addEventListener('keydown', sadadKey, true); }
      if (!tajaholKey) { tajaholKey = onTajahol; document.addEventListener('keydown', tajaholKey, true); }
      if (!saveKey) { saveKey = onSaveKey; document.addEventListener('keydown', saveKey, true); }
      if (!payButtonKey) { payButtonKey = onPayButtonKey; document.addEventListener('keydown', payButtonKey, true); }
    }
    function stopSadadKey() {
      if (sadadKey) { document.removeEventListener('keydown', sadadKey, true); sadadKey = null; }
      if (tajaholKey) { document.removeEventListener('keydown', tajaholKey, true); tajaholKey = null; }
      if (saveKey) { document.removeEventListener('keydown', saveKey, true); saveKey = null; }
      if (payButtonKey) { document.removeEventListener('keydown', payButtonKey, true); payButtonKey = null; }
    }

    /* ---- التسجيل: اختصار واحد لكل مدخل، وكل واحد بمفتاحه ---- */
    KEEP.register({
      name: 'keys.refresh',
      group: 'keys',
      label: 'F8 \u2014 \u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0623\u0635\u0646\u0627\u0641',
      install: startRefreshKey,
      remove: stopRefreshKey
    });
    KEEP.apply('keys.refresh');

    KEEP.register({
      name: 'keys.refund',
      group: 'keys',
      label: 'R \u2014 \u0627\u0644\u0627\u0633\u062a\u0631\u062f\u0627\u062f',
      install: startRefundKey,
      remove: stopRefundKey
    });
    KEEP.apply('keys.refund');

    KEEP.register({
      name: 'keys.quicksale',
      group: 'keys',
      label: 'Q \u2014 \u0627\u0644\u0628\u064a\u0639 \u0627\u0644\u0633\u0631\u064a\u0639',
      install: startQuickKey,
      remove: stopQuickKey
    });
    KEEP.apply('keys.quicksale');

    KEEP.register({
      name: 'keys.send',
      group: 'keys',
      label: 'Q \u2014 \u064a\u0641\u062a\u062d \u0646\u0627\u0641\u0630\u0629 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u062c\u0644\u0633\u0629 (\u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631 \u0628\u0627\u0644\u0645\u0627\u0648\u0633\u060c \u0648 Enter \u0645\u0627\u0628\u0646\u0644\u0645\u0633\u0647\u0648\u0634)',
      install: startSendKeys,
      remove: stopSendKeys
    });
    KEEP.apply('keys.send');

    KEEP.register({
      name: 'keys.sadad',
      group: 'keys',
      label: 'P — زرار «سداد» تحت في شاشة البيع وفي شاشة الدفع، و Esc — تجاهل، و Enter — تأكيد وحفظ',
      install: startSadadKey,
      remove: stopSadadKey
    });
    KEEP.apply('keys.sadad');

    KEEP.register({
      name: 'keys.journal',
      group: 'keys',
      label: 'حروف طرق الدفع — C كاش أوسكار، B بنك، N تأمين، V فودافون كاش، I انستا باي، A حساب عميل، وزرار العميل Y',
      install: startJournalKey,
      remove: stopJournalKey
    });
    KEEP.apply('keys.journal');

    KEEP.register({
      name: 'keys.discount',
      group: 'keys',
      label: 'F1 \u2014 \u0627\u0644\u062e\u0635\u0645 \u0627\u0644\u0639\u0627\u0644\u0645\u064a',
      install: startDiscountKey,
      remove: stopDiscountKey
    });
    KEEP.apply('keys.discount');

    KEEP.register({
      name: 'keys.custscreen',
      group: 'keys',
      label: '\u0634\u0627\u0634\u0629 \u0627\u0644\u0639\u0645\u064a\u0644: \u0627\u0644\u0645\u0624\u0634\u0631 \u0641\u064a \u0627\u0644\u0628\u062d\u062b\u060c \u0623\u0633\u0647\u0645 \u0644\u0644\u0623\u0633\u0645\u0627\u0621\u060c Enter \u064a\u062e\u062a\u0627\u0631\u060c \u0648 Esc = \u062a\u062e\u0637\u064a',
      install: startCustScreen,
      remove: stopCustScreen
    });
    KEEP.apply('keys.custscreen');

    KEEP.register({
      name: 'keys.globaldisc',
      group: 'keys',
      label: 'D — إزالة الخصم على شاشة البيع',
      install: startGlobalDiscKey,
      remove: stopGlobalDiscKey
    });
    KEEP.apply('keys.globaldisc');

    KEEP.register({
      name: 'keys.refundnav',
      group: 'keys',
      label: 'Enter / Esc \u2014 \u062f\u0627\u062e\u0644 \u0634\u0627\u0634\u0629 \u0627\u0644\u0645\u0631\u062a\u062c\u0639',
      install: startRefundNavKey,
      remove: stopRefundNavKey
    });
    KEEP.apply('keys.refundnav');

    KEEP.register({
      name: 'keys.refundsearch',
      group: 'keys',
      label: '\u0627\u0644\u0628\u062d\u062b \u0641\u064a \u0634\u0627\u0634\u0629 \u0627\u0644\u0645\u0631\u062a\u062c\u0639 \u2014 \u0628\u0627\u0644\u0635\u0646\u0641\u060c \u0648\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0628\u062a\u062a\u0641\u0644\u062a\u0631 \u0648\u0647\u0648 \u0628\u064a\u0643\u062a\u0628',
      install: startRefundSearch,
      remove: stopRefundSearch
    });
    KEEP.apply('keys.refundsearch');

    KEEP.register({
      name: 'keys.close',
      group: 'keys',
      label: 'Esc / End \u2014 \u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u062c\u0644\u0633\u0629',
      install: startCloseKey,
      remove: stopCloseKey
    });
    KEEP.apply('keys.close');

  })();

  /* =====================================================================================
     القسم 22 — التنقل بالكيبورد في شاشة البيع.

     على شاشته: يشتغل على شاشة البيع بالكيبورد من غير ما يسيب مكانه، والماوس بيفضل شغال زي
       الباركود  لو المؤشر في خانة البحث واتقرأ باركود تاني، النص القديم بيتشال لوحده.
       Tab       بيرجّع المؤشر لخانة البحث من أي مكان، والنص اللي فيها بيتحدد عشان يكتب فوقه.
       PageUp    بيقلب بين التابات التلاتة: الكل / أصناف فيها رصيد / أصناف بدون رصيد.

     ===================================================================================== */
  (function () {
    var ZONE_SEARCH = 'search';
    var zone = ZONE_SEARCH;
    var idx = -1;

    /* ظاهر بجد على الشاشة، مش موجود في الصفحة وخلاص. التيل بيسيب عناصر مخفية كتير (زي صندوق
       تلميح «طرق البحث» اللي visibility:hidden)، ولو حسبناها نافذة مفتوحة كل الاختصارات هتتوقف. */
    function isShown(el) {
      if (!el) return false;
      if (el.classList && el.classList.contains('oe_hidden')) return false;
      try {
        if (el.getClientRects && el.getClientRects().length === 0) return false;
        if (el.isConnected === false) return false;
        var __rr = el.getBoundingClientRect();
        if (!(__rr.width > 2 && __rr.height > 2)) return false;
        var cs = window.getComputedStyle(el);
        if (!cs) return true;
        if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        if (cs.opacity === '0') return false;
      } catch (e) {}
      return true;
    }

    /* نافذة مفتوحة فوق الشاشة: مفيش اختصار بيشتغل وراها، عشان مايفتحش نافذة فوق نافذة
       ومايدوسش زر في نافذة تانية. العناصر المخفية مابتتحسبش. */
    /* النافذة الفاضية اللي مالهاش كلام ولا زراير بتفضل في الصفحة بعد الإيصال، ومش نافذة
       حقيقية: مابتقفلش الاختصارات ولا بتمنع أي دوسة. */
    function realPopup(el) {
      try {
        if (String(el.innerText || '').trim()) return true;
        return !!el.querySelector('button, .button, input, select, textarea');
      } catch (e) { return true; }
    }

    function popupOpen() {
      var list = document.querySelectorAll('.popup, #posxPcOv, #__posxKeepPanel');
      for (var i = 0; i < list.length; i++) {
        if (!isShown(list[i])) continue;
        if (list[i].classList && list[i].classList.contains('popup') && !realPopup(list[i])) continue;
        return true;
      }
      return false;
    }

    function productScreen() {
      return isShown(document.querySelector('.product-screen'));
    }

    function searchInput() {
      var a = document.querySelector('.products-widget-control .pos-search-bar input') ||
              document.querySelector('.products-widget-control .search-box input');
      if (a) return a;
      var all = document.querySelectorAll('.pos-search-bar input');
      for (var i = 0; i < all.length; i++) {
        if (!(all[i].closest && all[i].closest('.customer-search-box-container'))) return all[i];
      }
      return null;
    }
    function prodSearch() { return searchInput(); }
    function isProdSearch(el) {
      try {
        return !!(el && el.closest && el.closest('.pos-search-bar') && !el.closest('.customer-search-box-container'));
      } catch (e) { return false; }
    }
    function isCustSearch(el) {
      try { return !!(el && el.tagName === 'INPUT' && el.closest && el.closest('.customer-search-box-container')); }
      catch (e) { return false; }
    }


    /* التابات التلاتة بتاعتنا: أزرار جوّه صندوق التابات، ولكل واحد data-mode */
    function tabButtons() {
      var own = Array.prototype.slice.call(document.querySelectorAll('#__posxKeepTabs button[data-mode]'));
      if (own.length) return own;
      return Array.prototype.slice.call(document.querySelectorAll('button')).filter(function (b) {
        var t = (b.textContent || '').trim();
        return t === '\u0627\u0644\u0643\u0644' ||
          t === '\u0623\u0635\u0646\u0627\u0641 \u0641\u064a\u0647\u0627 \u0631\u0635\u064a\u062f' ||
          t === '\u0623\u0635\u0646\u0627\u0641 \u0628\u062f\u0648\u0646 \u0631\u0635\u064a\u062f';
      });
    }

    /* ترتيب التابات زي ما هي على الشاشة، واللي بعد «بدون رصيد» بيرجع لأول واحدة. */
    var TAB_ORDER = ['all', 'in', 'out'];

    /* التاب الشغال دلوقتي: بنقراه من الحالة نفسها (القسم 2 بيحفظها)، مش من لون الزرار.
       اللون بيتغيّر بعد الرسم، والحالة بتتغيّر في نفس لحظة الدوسة، فالحالة أضمن. */
    function currentMode() {
      try {
        var api = window.__posxKeepSearch;
        if (api && typeof api.mode === 'function') return api.mode();
      } catch (e) {}
      try { return localStorage.getItem('posx-stock-mode') || 'all'; } catch (e) { return 'all'; }
    }

    /* بنقلب التاب بنفس اللي بيحصل لما الكاشير يدوس عليه بالماوس: setMode بتاعة القسم 2.
       ولو مش موجودة (نسخة قديمة من القسم 2)، بندوس زرار التاب نفسه. */
    function goMode(m) {
      try {
        var api = window.__posxKeepSearch;
        if (api && typeof api.setMode === 'function') { api.setMode(m); return true; }
      } catch (e) {}
      var list = tabButtons();
      for (var i = 0; i < list.length; i++) {
        if (list[i].getAttribute('data-mode') === m) {
          try { list[i].click(); return true; } catch (e) {}
        }
      }
      return false;
    }

    function focusSearch(selectAll) {
      var inp = searchInput();
      if (!inp) return false;
      try {
        inp.focus({ preventScroll: true });
        var v = inp.value || '';
        if (selectAll && v) inp.select();
        else inp.setSelectionRange(v.length, v.length);
      } catch (e) {}
      return true;
    }

    /* القسم ده مابيعلّمش صفوف ومابيلمسش السلة: دوال التعليم والاختيار اتشالت مع الاختصارات اللي مش راجعة، وفضل هنا بس تصفير الحالة. */
    function clearRowMark() {
      zone = ZONE_SEARCH;
      idx = -1;
    }

    /* ---- 1) الباركود: قراءة تانية بتشيل النص القديم بدل ما تضيف عليه ----
       قارئ الباركود بيكتب ٦ حروف على الأقل بفاصل أقل من ٤٠ مللي بين الحرف والتاني (أكتر من
       ٢٥ حرف في الثانية). الإنسان مايوصلش لكده. بنستنى حدث input نفسه، يعني بعد ما الحرف
       دخل الخانة، فمفيش أي حساب زيادة على مسار الحرف: شوية مقارنات أرقام بس.
       مش بنقصّ غير لو الخانة كان فيها نص قديم قبل البيرست — ده كل الغرض: الباركود الجديد
       يشيل البحث القديم بدل ما يلزق فيه. */
    var bcAttached = null, bcBurst = 0, bcOld = 0, bcLastAt = 0;
    function isTextField(el) {
      if (!el) return false;
      var tag = String(el.tagName || '').toUpperCase();
      if (tag === 'TEXTAREA') return true;
      if (tag === 'INPUT') {
        var t = String(el.type || 'text').toLowerCase();
        return t === 'text' || t === 'search' || t === 'tel' || t === 'number' || t === '';
      }
      return !!el.isContentEditable;
    }
    function onBarcodeInput(ev) {
      var inp = ev.target;
      if (!isTextField(inp)) return;
      var v = inp.value || '';
      var now = Date.now();
      if (now - bcLastAt < 40) { bcBurst++; }
      else { bcBurst = 1; bcOld = v.length - 1; }
      bcLastAt = now;
      if (bcBurst < 6) return;
      /* لحظة قراءة سكانر: بتستعملها اختصارات شاشة المرتجع عشان ما تتصرفش على Enter بتاع القارئ. */
      window.__posxScanAt = now;
      if (bcOld <= 0) return;
      var keep = v.slice(v.length - bcBurst);
      if (!keep || keep === v) return;
      /* النص القديم اتشال خلاص، وده بيتحط قبل ما نبعت الحدث: الحدث بيدخل نفس الدالة تاني،
         ولو الشرط لسه شغال كانت هتقص تاني وتاكل أرقام من الباركود نفسه. */
      bcOld = 0;
      try {
        inp.value = keep;
        inp.setSelectionRange(keep.length, keep.length);
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      } catch (e) {}
    }
    function startBarcodeKey() {
      window.__bcStarted = (window.__bcStarted || 0) + 1;
      if (bcAttached) return;
      bcAttached = onBarcodeInput;
      document.addEventListener('input', bcAttached, true);
    }
    function stopBarcodeKey() {
      if (!bcAttached) return;
      document.removeEventListener('input', bcAttached, true);
      bcAttached = null;
      bcBurst = 0; bcOld = 0; bcLastAt = 0;
    }

    /* Tab: بيرجّع المؤشر لخانة البحث من أي مكان والنص اللي فيها متحدد.
       PageUp: بيقلب بين التابات التلاتة. الاتنين على شاشة البيع وبس. */
    var tabKey = null, tabsKey = null;
    /* المفتاح من مكانه على الكيبورد الأول (code)، والحرف كمان لو المتصفح مابلّغش عنه.
       Tab و PageUp مفاتيح مش بتتغيّر بالعربي ولا بالإنجليزي، بس بنقراها من مكانها زي باقي الاختصارات. */
    function isTabKey(ev) {
      return !!(ev && (ev.code === 'Tab' || ev.key === 'Tab' || ev.keyCode === 9));
    }
    /* تبديل التابات على PageUp (قرار علاء النهائي، 17 ديسمبر: مفيش تغيير هنا). */
    function isPageUpKey(ev) {
      return !!(ev && (ev.code === 'PageUp' || ev.key === 'PageUp' || ev.keyCode === 33));
    }
    function onTabKey(ev) {
      try {
        if (!isTabKey(ev)) return;
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        if (!productScreen() || popupOpen()) return;
        var inp = searchInput();
        /* Tab تاني والمؤشر جوه خانة البحث: بنشيل التحديد ونطلع المؤشر من الخانة خالص.
           (طلب علاء، 17 ديسمبر 2026: تاب تبديل، مش اتجاه واحد.) */
        if (inp && document.activeElement === inp) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          try {
            var len = (inp.value || '').length;
            inp.setSelectionRange(len, len);
          } catch (e) {}
          try { inp.blur(); } catch (e) {}
          return;
        }
        ev.preventDefault();
        ev.stopImmediatePropagation();
        /* Tab هو طريق علاء للرجوع للبحث: بنلغي حارس «المؤشر يفضل في السلة» عشان مايتعارضش معاه */
        KEEP._noSearchFocusUntil = 0;
        focusSearch(true);
      } catch (e) {}
    }
    function onTabsKey(ev) {
      try {
        if (!isPageUpKey(ev)) return;
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        if (!productScreen() || popupOpen()) return;
        var i = TAB_ORDER.indexOf(currentMode());
        if (i < 0) i = 0;
        var next = TAB_ORDER[(i + 1) % TAB_ORDER.length];
        ev.preventDefault();
        ev.stopImmediatePropagation();
        if (!goMode(next)) return;
        clearRowMark();
      } catch (e) {}
    }
    function startTabKey() {
      if (!tabKey) { tabKey = onTabKey; document.addEventListener('keydown', tabKey, true); }
    }
    function stopTabKey() {
      if (tabKey) { document.removeEventListener('keydown', tabKey, true); tabKey = null; }
    }
    function startTabsKey() {
      if (!tabsKey) { tabsKey = onTabsKey; document.addEventListener('keydown', tabsKey, true); }
    }
    function stopTabsKey() {
      if (tabsKey) { document.removeEventListener('keydown', tabsKey, true); tabsKey = null; }
    }

    KEEP.register({
      name: 'nav.barcode',
      group: 'nav',
      label: '\u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062f \u0627\u0644\u062c\u062f\u064a\u062f \u0628\u064a\u0634\u064a\u0644 \u0646\u0635 \u0627\u0644\u0628\u062d\u062b \u0627\u0644\u0642\u062f\u064a\u0645',
      install: startBarcodeKey,
      remove: stopBarcodeKey
    });
    KEEP.apply('nav.barcode');

    KEEP.register({
      name: 'nav.tab',
      group: 'nav',
      label: 'Tab \u064a\u0631\u062c\u0651\u0639 \u0627\u0644\u0645\u0624\u0634\u0631 \u0644\u0644\u0628\u062d\u062b \u0648\u0627\u0644\u0646\u0635 \u0645\u062a\u062d\u062f\u062f',
      install: startTabKey,
      remove: stopTabKey
    });
    KEEP.apply('nav.tab');

    KEEP.register({
      name: 'nav.tabs',
      group: 'nav',
      label: 'PageUp \u064a\u0642\u0644\u0628 \u0628\u064a\u0646 \u0627\u0644\u062a\u0627\u0628\u0627\u062a',
      install: startTabsKey,
      remove: stopTabsKey
    });
    KEEP.apply('nav.tabs');

    /* =====================================================================================
     الأسهم في شبكة الأصناف: تحت/فوق بيتنقّلوا بين الأصناف الظاهرة، والمحدد بيبان بإطار،
     و Enter بيختار الصنف (يضيفه للسلة، ولو ليه دفعات بيفتح شاشة الدفعات).
     الأسهم بتشتغل من خانة البحث كمان: تحت بينزّل على أول نتيجة.
     القائمة اللي بيتحرك فيها هي الظاهرة فعلاً (قائمة أو شبكة).
     ===================================================================================== */
    (function gridNav() {
      var CSS_ID = '__posxKeepGridNavCss';
      var SEL = 'posx-keep-sel';
      var selId = null, lastChosen = null, lastFrame = null, keyDown = null, onInput = null, zone = 'grid';
      /* بوباب اختيار (دفعة/خصائص) اتفتح من عندنا ولسه ماخلصش: مفيش اختيار تاني قبل ما يقفل */
      var popupBusy = false;
      /* آخر لحظة اتضاف فيها صنف: بعد الإضافة التيل بيختار السطر الجديد وبيتمرر له، وده مش
         «تحرك مع القائمة» - فالقفل بيسيب السلة في حالها في اللحظة دي. */
      var lastAddAt = 0;

      function css() {
        if (document.getElementById(CSS_ID)) return;
        var st = document.createElement('style');
        st.id = CSS_ID;
        st.textContent = '.' + SEL + '{outline:3px solid #2d7ff9;outline-offset:-3px;border-radius:4px;}' +
          '';
        (document.head || document.documentElement).appendChild(st);
      }
      function cssOff() {
        var st = document.getElementById(CSS_ID);
        if (st && st.parentNode) st.parentNode.removeChild(st);
        mark(null);
      }
      function visible(el) {
        try { var r = el.getBoundingClientRect(); return r.height > 4 && r.width > 4; } catch (e) { return false; }
      }
      function items() {
        var rows = [].slice.call(document.querySelectorAll('.product_list tr[data-product-id]')).filter(visible);
        if (rows.length) return rows;
        return [].slice.call(document.querySelectorAll('article.product[data-product-id]')).filter(visible);
      }
      function idOf(el) { return el ? String(el.getAttribute('data-product-id') || '') : ''; }
      function mark(el) {
        var old = document.querySelectorAll('.' + SEL);
        for (var i = 0; i < old.length; i++) old[i].classList.remove(SEL);
        if (el) el.classList.add(SEL);
      }
      function current() {
        var list = items();
        for (var i = 0; i < list.length; i++) if (idOf(list[i]) === selId) return { el: list[i], i: i, list: list };
        return null;
      }
      function select(el) {
        if (!el) return;
        selId = idOf(el);
        mark(el);
        scrollRowIntoView(el);   /* قائمة الأصناف بس — scrollIntoView كان بيحرّك السلة معاها */
      }
      /* التنقل في القائمة مابيحرّكش السلة — لا تمرير ولا اختيار سطر. بناخد صورة من السلة قبل
         الحركة (موضع التمرير + السطر المختار) وبنرجّعها لو اتغيّرت، لمدة نص ثانية (عشان لو
         التيل بيعمل تمرير متحرك smooth). القفل ده مش بيعتمد على سبب الحركة. */
      function cartSnap() {
        try {
          var o = cartOrder();
          var sel = o && o.get_selected_orderline ? o.get_selected_orderline() : null;
          var sc = cartScroller();
          return { cid: sel ? sel.cid : null, top: sc ? sc.scrollTop : null, left: sc ? sc.scrollLeft : null };
        } catch (e) { return null; }
      }
      function keepCartStill(why, snap) {
        try {
          if (Date.now() - lastAddAt < 1200) return;   /* لسه بيضيف: السلة بتتحرك بحق */
          snap = snap || cartSnap();
          if (!snap) return;
          var until = Date.now() + 550, movedS = false, movedC = false;
          var fix = function () {
            try {
              var sc = cartScroller();
              if (sc && snap.top !== null && sc.scrollTop !== snap.top) { sc.scrollTop = snap.top; movedS = true; }
              if (sc && snap.left !== null && sc.scrollLeft !== snap.left) { sc.scrollLeft = snap.left; movedS = true; }
              if (snap.cid !== null) {
                var o = cartOrder();
                var sel = o && o.get_selected_orderline ? o.get_selected_orderline() : null;
                var cid = sel ? sel.cid : null;
                if (cid !== snap.cid) {
                  var ls = o && o.get_orderlines ? o.get_orderlines() : [];
                  for (var i = 0; i < ls.length; i++) if (ls[i].cid === snap.cid) { o.select_orderline(ls[i]); movedC = true; break; }
                }
              }
            } catch (e) {}
            if (Date.now() < until && window.requestAnimationFrame) requestAnimationFrame(fix);
            else if (movedS || movedC) logEv('cartstill:' + why + (movedS ? ':scroll' : '') + (movedC ? ':sel' : ''));
          };
          if (window.requestAnimationFrame) requestAnimationFrame(fix);
        } catch (e) {}
      }
      function step(dir) {
        var list = items();
        if (!list.length) return false;
        keepCartStill('step');
        var cur = current();
        if (!cur) { select(dir > 0 ? list[0] : list[list.length - 1]); return true; }
        var next = cur.i + dir;
        if (next < 0) next = 0;
        if (next > list.length - 1) next = list.length - 1;
        if (next === cur.i) { select(list[cur.i]); return true; }
        select(list[next]);
        return true;
      }
      function onProductScreen() {
        return !!(document.querySelector('.product-screen') && !document.querySelector('.payment-screen:not(.oe_hidden)'));
      }
      /* عدد البوبابات المفتوحة في ستاك التيل نفسه (مش في الـDOM). ده الحكم الحقيقي:
         لو فيه أي بوباب في الستاك يبقى الشاشة مشغولة، مهما كان اللي ظاهر في الـDOM. */
      function tillPopupStack() {
        try {
          var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
          var found = null;
          (function walk(n, d) {
            if (!n || found || d > 80) return;
            var c = n.component || (n.__owl__ && n.__owl__.component);
            if (c && c.popups && c.constructor && /Popup/i.test(c.constructor.name || '')) { found = c; return; }
            var ch = n.children || {};
            Object.keys(ch).forEach(function (k) { walk(ch[k], d + 1); });
          })(root && (root.__owl__ ? root.__owl__ : root), 0);
          if (!(found && found.popups)) return 0;
          /* بوباب محسوب مفتوح بس لو عنصره موجود في الصفحة وله حجم ظاهر فعلاً.
             الستاك بيسيب مدخلات قديمة/مخفية، وكانت بتقفل كل مفاتيحنا من غير سبب. */
          var live = 0;
          for (var i = 0; i < found.popups.length; i++) {
            var p = found.popups[i];
            var el = null;
            try { el = p && ((p.__owl__ && p.__owl__.bdom && p.__owl__.bdom.el) || p.el || null); } catch (e) { el = null; }
            if (!el) continue;
            if (el.isConnected === false) continue;
            var cs = getComputedStyle(el);
            if (!cs || cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
            var rr = el.getBoundingClientRect();
            if (!(rr.width > 2 && rr.height > 2)) continue;
            live++;
          }
          return live;
        } catch (e) { return 0; }
      }
      /* بوباب مفتوح فعلاً: التيل بيسيب بوباب «طرق البحث» في الصفحة مخفي (visibility:hidden)،
         فبنشترط إنه يبان على الشاشة فعلاً قبل ما نعتبره مفتوح. */
      function popupOpen() {
        if (tillPopupStack() > 0) return true;
        var list = document.querySelectorAll('.modal, .popup, .o_dialog');
        for (var i = 0; i < list.length; i++) {
          var p = list[i];
          try {
            if (p.classList.contains('oe_hidden')) continue;
            var st = getComputedStyle(p);
            if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
            if (p.getBoundingClientRect().height > 10) return true;
          } catch (e) {}
        }
        return false;
      }
      /* نافذة الخصم مفتوحة؟ بنطابق نافذة الخصم نفسها (.sh_discount_popup) مش أي نافذة. */
      function discountPopupOpen() {
        try {
          var p = document.querySelector('.sh_discount_popup');
          if (!p) return false;
          var st = getComputedStyle(p);
          if (st.display === 'none' || st.visibility === 'hidden') return false;
          return p.getBoundingClientRect().height > 10;
        } catch (e) { return false; }
      }
      function inField(t) {
        return !!(t && t.tagName && /^(INPUT|TEXTAREA|SELECT)$/.test(String(t.tagName)));
      }
      /* نفس تتابع الدوس اللي التيل بيفهمه */
      function realPress(el) {
        var mk = function (t, C, extra) {
          try { return new C(t, Object.assign({ bubbles: true, cancelable: true }, extra || {})); } catch (e) { return null; }
        };
        var seq = [
          ['pointerdown', window.PointerEvent, { buttons: 1, pointerId: 1, isPrimary: true, pointerType: 'mouse' }],
          ['mousedown', window.MouseEvent, { buttons: 1 }],
          ['pointerup', window.PointerEvent, { buttons: 0 }],
          ['mouseup', window.MouseEvent, { buttons: 0 }],
          ['click', window.MouseEvent, { buttons: 0 }]
        ];
        for (var i = 0; i < seq.length; i++) {
          if (!seq[i][1]) continue;
          var ev = mk(seq[i][0], seq[i][1], seq[i][2]);
          if (ev) { try { el.dispatchEvent(ev); } catch (e) {} }
        }
      }
      /* الاختيار: بنضيف الصنف بنفس دالة التيل (نفس اللي بيحصل لما تدوس على الصنف)،
         وبعدها لو الصنف بياخد دفعات والسطر من غير دفعة، بنفتح شاشة الدفعات بتاعت التيل. */
      /* بعد الاختيار بنسلّم للتيل: بنحدد سطر السلة الجديد وبنشيل التركيز من خانة البحث،
         فأرقام الكيبورد بتروح على سطر السلة (زي ما بيحصل بالماوس). مفيش خانة كمية بنحددها. */
      /* الجزء النشط: 'grid' = قائمة الأصناف، 'cart' = السلة. الجزء التاني بيتجمّد. */
      /* تمرير الصف جوه قائمة الأصناف بس: scrollIntoView كان بيحرّك الحاوية الكبيرة كمان
         فالسلة كانت بتتحرك لفوق ولتحت مع القائمة. */
      /* تمرير الصف: بنمشي لفوق لحد أول حاوية بتتمرر فعلاً، وبنحرّكها هي بس.
         scrollIntoView كان بيحرّك كل الحاويات (فالسلة كانت بتتحرك)، وتثبيت الحاوية على
         .product-list-container كان غلط لما القايمة بتتمرر في حاوية تانية أو في الصفحة. */
      /* تمرير قائمة الأصناف بس. ممنوع أي حاوية تانية: لو لقينا حاوية فيها سطور السلة أو حاوية
         بره عمود الأصناف، بنقف - عشان فوق/تحت في القائمة مايحركوش السلة معاهم. ومفيش أي
         scrollIntoView احتياطي: دي كانت بتتمرر الحاوية اللي فيها الاتنين. */
      function scrollRowIntoView(el) {
        try {
          var node = el.parentNode;
          var widget = document.querySelector('.products-widget');
          while (node && node.nodeType === 1 && node !== document.body) {
            if (widget && !widget.contains(node)) break;
            if (node.querySelector && node.querySelector('.orderline')) break;
            var st = getComputedStyle(node);
            var scrollable = node.scrollHeight - node.clientHeight > 4 &&
              /(auto|scroll)/.test(st.overflowY || '');
            if (scrollable) {
              /* توسيط: الصف في نص الحاوية، مع الكلامب الطبيعي عند أول وآخر القائمة
                 (فوق خالص / تحت خالص) — والمتصفح بيقص القيمة لوحده على مدى التمرير. */
              var r = el.getBoundingClientRect(), b = node.getBoundingClientRect();
              var delta = (r.top + r.height / 2) - (b.top + node.clientHeight / 2);
              var target = node.scrollTop + delta;
              var max = node.scrollHeight - node.clientHeight;
              if (target < 0) target = 0;
              if (target > max) target = max;
              /* القائمة بتزحف مع التحديد بدل ما تنط: تمرير ناعم لمسافة صغيرة.
                 لو الفرق أقل من 2 بكسل مابنعملش حاجة (مفيش رجفة)، ولو المتصفح
                 ماعندهوش تمرير ناعم بنرجع للطريقة القديمة. */
              if (Math.abs(target - node.scrollTop) < 2) return;
              if (node.scrollTo) {
                try { node.scrollTo({ top: target, behavior: 'smooth' }); return; } catch (e) {}
              }
              node.scrollTop = target;
              return;
            }
            node = node.parentNode;
          }
        } catch (e) {}
      }
      function setZone(z) {
        zone = z;
        try {
          if (z === 'cart') document.body.classList.add('posx-keep-incart');
          else document.body.classList.remove('posx-keep-incart');
        } catch (e) {}
        if (z === 'cart') {
          frameWanted = true;
          /* بنفتكر الصنف اللي كان عليه الإطار قبل ما ندخل السلة، عشان الشمال يرجّعه هو */
          lastFrame = selId || lastFrame || lastChosen;
          selId = null;
          mark(null);
        } else {
          frameWanted = false;
          try { cartFrameOff(); } catch (e) {}
          var want = lastFrame || lastChosen;
          if (want) {
            var list = items();
            for (var i = 0; i < list.length; i++) {
              if (idOf(list[i]) === String(want)) { select(list[i]); return; }
            }
          }
        }
      }
      /* أي كتابة أو باركود في خانة البحث بيرجّع المنطقة للقائمة: بنشيل تجميد الأسهم وقاعدة
         pointer-events اللي كانت بتقفل كليكات الماوس على النتائج بعد أي إضافة. */
      function reactivateGrid() {
        try {
          if (zone !== 'grid') {
            zone = 'grid';
            document.body.classList.remove('posx-keep-incart');
          }
          if (selId) { selId = null; mark(null); }
        } catch (e) {}
      }
      function onSearchInput(ev) {
        try {
          var t = ev.target;
          if (!t || t.tagName !== 'INPUT') return;
          if (!(t.closest && t.closest('.pos-search-bar'))) return;
          if (t.closest('.customer-search-box-container')) return;   /* customer search is not ours to reset */
          reactivateGrid();
        } catch (e) {}
      }
      function handToCart(expectId, beforeCount) {
        setTimeout(function () {
          try {
            var pos = currentPos();
            var order = pos && pos.get_order ? pos.get_order() : null;
            var lines = order && order.get_orderlines ? order.get_orderlines() : [];
            var line = lines[lines.length - 1];
            if (line && order.select_orderline) order.select_orderline(line);
            lastAddAt = Date.now();
            setZone('cart');
          } catch (e) {}
          try { KEEP.keepFocusOutOfSearch(1500); } catch (e) {}
        }, 120);
      }
      function choose() {
        var cur = current();
        if (!cur) return false;
        var pos = currentPos();
        var order = pos && pos.get_order ? pos.get_order() : null;
        var product = pos && pos.db && pos.db.product_by_id ? pos.db.product_by_id[Number(selId)] : null;
        lastChosen = selId;
        if (!order || !product) { realPress(cur.el); return true; }
        /* عدد سطور السلة قبل الإضافة، عشان نعرف بعدها إذا كان السطر اتضاف ولا لأ */
        var beforeCount = order.get_orderlines ? order.get_orderlines().length : 0;
        /* صنف بياخد دفعات: بنفتح شاشة الدفعة الأول (بنفس دالة التيل اللي بتفتحها قبل الإضافة)،
           والسطر مابيتضافش غير لما يختار الدفعة ويأكد. صنف عادي: بيتضاف على طول. */
        var tracking = String(product.tracking || '');
        if (tracking === 'lot' || tracking === 'serial') {
          var scr = productScreen();
          if (scr) {
            /* نفس مسار التيل: بيسأل عن الدفعة الأول، ولو اتلغت بيرجع فاضي فمفيش إضافة */
            try {
              var self2 = scr;
              var run = function () {
                return scr._getAddProductOptions(product).then(function (opts) {
                  if (!opts) return null;
                  return self2._addProduct(product, opts);
                });
              };
              popupBusy = true;
              KEEP._popupBusy = true;
              logEv('lot-popup-open');
              var r2 = run();
              if (r2 && r2.then) r2.then(function () { popupBusy = false; KEEP._popupBusy = false; logEv('lot-popup-closed'); handToCart(selId, beforeCount); })
                .catch(function () { popupBusy = false; KEEP._popupBusy = false; logEv('lot-popup-failed'); });
              return true;
            } catch (e) {}
          }
        }
        try {
          var r = order.add_product(product, { merge: false, extras: {} });
          if (r && r.then) r.then(function () { handToCart(selId, beforeCount); }).catch(function () {});
          else handToCart(selId, beforeCount);
        } catch (e) { realPress(cur.el); handToCart(selId, beforeCount); }
        return true;
      }

      /* كومبوننت شاشة المنتجات نفسه — فيه دالة التيل اللي بتفتح شاشة الدفعة قبل الإضافة */
      function productScreen() {
        try {
          var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
          var found = null;
          (function walk(node, depth) {
            if (!node || found || depth > 60) return;
            var comp = node.component || (node.__owl__ && node.__owl__.component);
            if (comp && typeof comp._getAddProductOptions === 'function' && typeof comp._addProduct === 'function') { found = comp; return; }
            var ch = node.children || (node.__owl__ && node.__owl__.children) || {};
            Object.keys(ch).forEach(function (k) { walk(ch[k], depth + 1); });
          })(root && (root.__owl__ ? root.__owl__ : root), 0);
          return found;
        } catch (e) { return null; }
      }
      function currentPos() {
        try {
          var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
          var found = null;
          (function walk(node, depth) {
            if (!node || found || depth > 60) return;
            var comp = node.component || (node.__owl__ && node.__owl__.component);
            if (comp && comp.env && comp.env.pos && comp.env.pos.get_order) { found = comp.env.pos; return; }
            var ch = node.children || (node.__owl__ && node.__owl__.children) || {};
            Object.keys(ch).forEach(function (k) { walk(ch[k], depth + 1); });
          })(root && (root.__owl__ ? root.__owl__ : root), 0);
          return found;
        } catch (e) { return null; }
      }
      /* ---- سجل صغير للتشخيص: آخر 40 حدث في window.__posxLog، وآخر 12 منهم كمان في
         data-posx-log على <html> عشان يتقروا من بره من غير ما حد يفتح console. ---- */
      var LOG = (window.__posxLog = window.__posxLog || []);
      function logEv(what) {
        try {
          LOG.push(Date.now() + ' ' + what);
          if (LOG.length > 40) LOG.splice(0, LOG.length - 40);
          document.documentElement.setAttribute('data-posx-log', LOG.slice(-12).join(' | '));
        } catch (e) {}
      }
      /* ---- السلة: فوق/تحت سطر واحد لكل ضغطة، ومن غير أي تمرير من المتصفح. ---- */
      function cartScroller() {
        try {
          var cands = ['.order-container .orderlines', '.orderlines', '.order-container'];
          var first = null;
          for (var i = 0; i < cands.length; i++) {
            var el = document.querySelector(cands[i]);
            if (!el) continue;
            if (!first) first = el;
            var st = getComputedStyle(el);
            if (el.scrollHeight - el.clientHeight > 4 && /(auto|scroll)/.test(st.overflowY || '')) return el;
          }
          return first;
        } catch (e) { return null; }
      }
      function cartRows() {
        try {
          var all = [].slice.call(document.querySelectorAll('.order-container .orderline, .orderlines .orderline, .orderline'));
          return all.filter(function (el) {
            var r = el.getBoundingClientRect();
            return r.height > 6 && r.width > 6;
          });
        } catch (e) { return []; }
      }
      /* تمرير السلة بس لما السطر يطلع بره الشاشة، بحركة واحدة، من غير توسيط ومن غير أنيميشن */
      function revealCartLine(i) {
        try {
          var rows = cartRows();
          var row = rows[i];
          var sc = cartScroller();
          if (!row || !sc) return;
          var max = Math.max(0, sc.scrollHeight - sc.clientHeight);
          /* أول سطر = أول السلة بالظبط، وآخر سطر = آخر السلة بالظبط.
             قبل كده كنا بنسيب 6 بكسل هامش، فكان بيفضل فراغ صغير في الآخر. */
          if (i <= 0) { settleCart(sc, 0); return; }
          if (i >= rows.length - 1) { settleCart(sc, max); return; }
          var r = row.getBoundingClientRect(), b = sc.getBoundingClientRect();
          var keep = sc.scrollTop;
          var want = keep;
          if (r.top < b.top) want = keep + (r.top - b.top);
          else if (r.bottom > b.bottom) want = keep + (r.bottom - b.bottom);
          else return;
          settleCart(sc, Math.max(0, Math.min(max, want)));
        } catch (e) {}
      }
      /* التيل بيعمل تمرير تاني بعد ما بنحدد السطر (بيسيب هامش صغير)، فبنثبّت الموضع
         اللي إحنا عايزينه تاني بعد لحظة قصيرة. نفس القيمة بالظبط، فمفيش أي رجفة. */
      function settleCart(sc, target) {
        try {
          sc.scrollTop = target;
          setTimeout(function () { try { if (Math.abs(sc.scrollTop - target) > 1) sc.scrollTop = target; } catch (e) {} }, 70);
          setTimeout(function () { try { if (Math.abs(sc.scrollTop - target) > 1) sc.scrollTop = target; } catch (e) {} }, 180);
        } catch (e) {}
      }
      function cartOrder() {
        try {
          var p0 = currentPos();
          return p0 && p0.get_order ? p0.get_order() : null;
        } catch (e) { return null; }
      }
      /* السطر الحالي بنقراه من الشاشة الأول (الصف اللي التيل عامل عليه selected) وبعدين من
         الموديل. السبب: لو الموديل مامسوكش نفس السطر اللي على الشاشة، الحركة كانت بتنط سطر
         زيادة. وبنحرك خطوة واحدة بالظبط من السطر الظاهر. */
      function cartIndex(o, ls) {
        var rows = cartRows();
        if (rows.length === ls.length) {
          for (var j = 0; j < rows.length; j++) {
            var c = String(rows[j].className || '');
            if (/(^|\s)(selected|selected-orderline)(\s|$)/.test(c)) return j;
          }
        }
        var sel = o.get_selected_orderline ? o.get_selected_orderline() : null;
        return sel ? ls.indexOf(sel) : -1;
      }
      /* إطار السطر المحدد في السلة: نفس إطار سلة شاشة المرتجع بالظبط (خط أزرق ٢ بكسل)،
         بيتحرك مع الأسهم وبيتشال أول ما نخرج من السلة. قائمة الأصناف مالهاش أي علاقة. */
      function cartFrame() {
        try {
          var o = cartOrder();
          if (!o || !o.get_orderlines) return;
          var ls = o.get_orderlines();
          var sel = o.get_selected_orderline ? o.get_selected_orderline() : null;
          var si = -1;
          if (sel) {
            for (var i = 0; i < ls.length; i++) {
              if (ls[i] === sel || (sel.cid && ls[i].cid === sel.cid)) { si = i; break; }
            }
          }
          var rows = cartRows();
          /* الأزرق ملك الإطار: السطر اللي عليه الإطار هو الوحيد الأزرق، وأي سطر تاني بيرجع
             رمادي في نفس اللحظة. التل بيرسم الأزرق بتاعه متأخر سطر ورا الكاشير لما يدوس
             السهم بسرعة، فكان بيبقى فيه أكتر من سطر أزرق ومش باين هو واقف فين. بنحط اللون
             بنفس قيمة التل بالظبط (نفس الأزرق ونفس الرمادي)، فالفرق مش باين في الشكل. */
          framePaint(rows, si);
          return;
          for (var k = 0; k < rows.length; k++) { try { rows[k].style.outline = (k === si) ? '2px solid #2b7cd3' : ''; } catch (e) {} }
        } catch (e) {}
      }
      var FRAME_BLUE = 'rgb(211, 231, 243)', FRAME_GRAY = 'rgb(235, 235, 235)';
      /* اللون بيتكتب بقاعدة في الصفحة مش على السطر نفسه: التل بيعيد رسم السطور وبيحط لونه
         هو على السطر القديم، فالستايل المباشر بيتغلب. القاعدة هنا بأولوية أعلى من قاعدة التل
         (بيتقرا بعدها)، فاللي بيبان على الشاشة هو اللي إحنا محدّدينه بالظبط: أزرق على سطر
         الإطار بس، ورمادي على أي سطر تاني — مهما كان التل لسه بيرسم إيه. */
      function frameCss() {
        try {
          if (document.getElementById('posx-frame-css')) return;
          var st = document.createElement('style');
          st.id = 'posx-frame-css';
          /* الأولوية هنا أعلى من قاعدة التل (اللي بتلوّن السطر المختار بأزرق)، عشان اللون
             اللي يبان على الشاشة هو بتاعنا في كل الحالات. */
          st.textContent =
            '.order-container .orderline[data-posx-frame="1"],.orderlines .orderline[data-posx-frame="1"]{' +
            'background:' + FRAME_BLUE + ' !important;background-color:' + FRAME_BLUE + ' !important;' +
            'background-image:none !important;transition:none !important;' +
            'outline:2px solid #2b7cd3 !important;outline-offset:-2px !important;}' +
            '.order-container .orderline[data-posx-gray="1"]:not([data-posx-frame="1"]),' +
            '.orderlines .orderline[data-posx-gray="1"]:not([data-posx-frame="1"]){' +
            'background:' + FRAME_GRAY + ' !important;background-color:' + FRAME_GRAY + ' !important;' +
            'background-image:none !important;transition:none !important;}';
          (document.head || document.documentElement).appendChild(st);
        } catch (e) {}
      }
      try { KEEP.framePaint = framePaint; } catch (e) {}
      function framePaint(rows, si) {
        try {
          frameCss();
          for (var k = 0; k < rows.length; k++) {
            var r = rows[k];
            try {
              if (k === si) {
                if (r.getAttribute('data-posx-frame') !== '1') r.setAttribute('data-posx-frame', '1');
                if (r.getAttribute('data-posx-gray')) r.removeAttribute('data-posx-gray');
              } else {
                if (r.getAttribute('data-posx-frame')) r.removeAttribute('data-posx-frame');
                if (r.getAttribute('data-posx-gray') !== '1') r.setAttribute('data-posx-gray', '1');
              }
            } catch (e) {}
          }
        } catch (e) {}
      }
      /* سويتش لوحده: لون واحد بس على سطر الإطار. لما يتقفل، السلة بترجع لألوان التل الأصلية
         (اللي بيسيب الأزرق على سطر حتى بعد ما الإطار يتشال). */
      var frameOnlyBlue = false;
      function cartFrameOff() {
        try {
          var rows = cartRows();
          if (frameOnlyBlue) { framePaint(rows, -1); return; }
          for (var k = 0; k < rows.length; k++) {
            try {
              rows[k].style.outline = ''; rows[k].style.backgroundColor = '';
              if (rows[k].getAttribute('data-posx-frame')) rows[k].removeAttribute('data-posx-frame');
              if (rows[k].getAttribute('data-posx-gray')) rows[k].removeAttribute('data-posx-gray');
            } catch (e) {}
          }
        } catch (e) {}
      }
      function frameOnlyBlueSet(v) {
        frameOnlyBlue = !!v;
        try { if (frameOnlyBlue) framePaint(cartRows(), -1); else cartFrameOff(); } catch (e) {}
      }
      /* الإطار لازم يظهر في نفس لحظة ما السطر يتحدد — مع الملء الأزرق بالظبط، مش بعد أول
         ضغطة زرار. بنقارن السطر المحدد في الطلب بآخر سطر شفناه: أول ما التل يغيّره (صنف
         اتدفع واتاختار له دفعة، أو الكاشير نقر سطر) الإطار يترسم على طول. كل ده في فحص
         محلي سريع كل ١٢٠ مللي — مفيش أي نداء للسيرفر ومفيش أي حاجة بتتبعت للتل. */
      var frameFeatureOn = false, frameWanted = false, frameCid = null, framePoll = null;
      function frameSelCid(o) {
        try {
          var sel = o && o.get_selected_orderline ? o.get_selected_orderline() : null;
          if (!sel) return '';
          return String(sel.cid || sel.id || '');
        } catch (e) { return ''; }
      }
      function frameSync() {
        try {
          if (!frameFeatureOn) return;
          var o = cartOrder();
          var ls = o && o.get_orderlines ? o.get_orderlines() : [];
          var cid = frameSelCid(o);
          if (!ls.length || !cid) {
            if (frameWanted) { frameWanted = false; cartFrameOff(); }
            frameCid = cid;
            return;
          }
          /* السطر المحدد اتغيّر من التل نفسه: الإطار يظهر في نفس اللحظة، مش بعد ضغطة */
          if (cid !== frameCid) frameWanted = true;
          frameCid = cid;
          if (!frameWanted) return;
          cartFrame();
        } catch (e) {}
      }
      function frameStart() {
        if (framePoll) return;
        framePoll = setInterval(function () { try { frameSync(); } catch (e) {} }, 70);
      }
      function frameStop() {
        if (framePoll) { clearInterval(framePoll); framePoll = null; }
        frameWanted = false; frameCid = null;
        try { cartFrameOff(); } catch (e) {}
      }
      function frameFeatureSet(v) {
        frameFeatureOn = !!v;
        if (frameFeatureOn) frameStart(); else frameStop();
      }
      function moveCart(dir) {
        try {
          var o = cartOrder();
          if (!o || !o.get_orderlines) return false;
          var ls = o.get_orderlines();
          if (!ls.length) return false;
          var i = cartIndex(o, ls);
          var next;
          if (i < 0) next = dir > 0 ? 0 : ls.length - 1;
          else { next = i + dir; if (next < 0) next = 0; if (next > ls.length - 1) next = ls.length - 1; }
          if (i !== next && o.select_orderline) o.select_orderline(ls[next]);
          frameWanted = true;
          if (window.requestAnimationFrame) requestAnimationFrame(function () { revealCartLine(next); cartFrame(); });
          else { revealCartLine(next); cartFrame(); }
          return true;
        } catch (e) { return false; }
      }
      /* بعد الشمال: لو التركيز كان في خانة كمية جوه السلة، بننقله على قائمة الأصناف نفسها
         (من غير أي إطار ومن غير أي تمرير) — عشان أرقام الكيبورد ما تتكتبش على كمية سطر. */
      function focusGridQuiet() {
        try {
          var ae = document.activeElement;
          if (!ae || ae === document.body) return;
          if (!(ae.closest && (ae.closest('.orderline') || ae.closest('.orderlines') || ae.closest('.order-container')))) return;
          var box = document.querySelector('.product_list') || document.querySelector('.products-widget-control') || document.querySelector('.products-widget');
          if (!box) return;
          if (!box.hasAttribute('tabindex')) box.setAttribute('tabindex', '-1');
          box.classList.add('posx-keep-gridfocus');
          try { box.style.outline = 'none'; box.style.boxShadow = 'none'; } catch (e) {}
          box.focus({ preventScroll: true });
        } catch (e) {}
      }
      function hasCartLines() {
        try { var o = cartOrder(); return !!(o && o.get_orderlines && o.get_orderlines().length); } catch (e) { return false; }
      }
      function enterCart() {
        setZone('cart');
        try {
          var o = cartOrder();
          var ls = o && o.get_orderlines ? o.get_orderlines() : [];
          var sel = o && o.get_selected_orderline ? o.get_selected_orderline() : null;
          if (ls.length && !sel && o.select_orderline) o.select_orderline(ls[ls.length - 1]);
        } catch (e) {}
        try { if (KEEP.focusCart) KEEP.focusCart(); } catch (e) {}
        try { cartFrame(); } catch (e) {}
        return true;
      }

      /* تبديل الوحدة (علبة/وحدة/شريط) على السطر المحدد. التل ساعات بيسقط النداء
         وهو بيرسم الشاشة، فالضغطة كانت بتحصل من غير أي تبديل — وبعدها التل بيطلع
         تحذيره الأحمر. بنتأكد إن فيه سطر محدد، وبنقارن الصنف قبل وبعد، ولو ماحصلش
         تبديل بنعيد المحاولة مرة واحدة بعد إطار. */
      /* تبديل الوحدة (علبة/وحدة/شريط). التل بيعملها كده: بيشيل السطر وبيضيف سطر جديد
         في آخر السلة، وبينتظر تحميل المنتج (async) وقبل ما يكمّل بيتأكد إن السطر المحدد
         هو نفسه — فلو التحديد اتغيّر في النص، العملية بتلغي نفسها من غير أي رسالة.
         عشان كده: (1) مفتاح واحد بس في المرة، (2) بنرجّع السطر لمكانه بعد ما تخلص،
         (3) لو رقم الدفعة اللي جه مش بتاع المنتج الجديد بنمسحه. */
      var switchBusy = false;
      function fixLinePlace(o, line, idx) {
        try {
          if (!o || !line || idx < 0) return;
          /* get_orderlines() بترجّع نسخة، فلو حرّكناها مفيش حاجة بتتغيّر — لازم المصفوفة نفسها */
          var arr = o.orderlines || (o.get_orderlines ? o.get_orderlines() : null);
          if (!arr) return;
          var cur = arr.indexOf(line);
          if (cur < 0 || cur === idx) return;
          arr.splice(cur, 1);
          arr.splice(idx, 0, line);
          logEv('unit-switch-place');
        } catch (e) {}
      }
      function fixLineLot(line) {
        try {
          if (!line || !line.product) return;
          if (String(line.product.tracking || '') !== 'lot') return;
          var lots = line.product.get_product_lots ? (line.product.get_product_lots() || []) : [];
          if (!lots.length) return;
          var names = [];
          for (var i = 0; i < lots.length; i++) names.push(String(lots[i].name || ''));
          var pl = line.pack_lot_lines || [];
          var cur = pl[0] && (pl[0].get_lot_name ? String(pl[0].get_lot_name()) : String(pl[0].lot_name || '')) || null;
          if (cur && names.indexOf(cur) >= 0) return;      /* الدفعة بتاعة الصنف الجديد: سيبها */
          /* الدفعة القديمة أو مفيش دفعة: بنحط دفعة من دفعات الصنف الجديد (الأقرب انتهاءً) */
          var pick = lots[0].name;
          try { line.setPackLotLines({ modifiedPackLotLines: {}, newPackLotLines: [{ lot_name: pick }] }); }
          catch (e) {}
          logEv('unit-switch-lot-fixed');
        } catch (e) {}
      }
      /* نفس الإطار: التل بيشيل السطر ويضيفه آخر السلة. بنراقب قائمة السلة، وأول ما السطر
         الجديد يظهر في الآخر بنرجّعه لمكانه في نفس الإطار — قبل ما المتصفح يرسم. كده العين
         مابتشوفش أي حركة، وشكل السلة ما بيتغيّرش. */
      function restoreSameFrame(idx) {
        try {
          var ul = document.querySelector('.product-screen .order-container .orderlines');
          if (!ul) return null;
          var done = false, mo = null;
          var stop = function () { done = true; try { mo.disconnect(); } catch (e) {} };
          mo = new MutationObserver(function () {
            if (done) return;
            try {
              var lis = [].slice.call(ul.children).filter(function (c) {
                return c && c.classList && c.classList.contains('orderline');
              });
              if (lis.length <= idx + 1) return;
              var last = lis[lis.length - 1], target = lis[idx];
              if (last === target) { stop(); return; }
              /* نقفل المراقب قبل ما نحرّك: الحركة نفسها بتعمل mutation، ولو المراقب فضل
                 شغال بيعيد المحاولة على نفسه في حلقة مالهاش آخر — وده بيعلّق الصفحة. */
              stop();
              ul.insertBefore(last, target);
            } catch (e) {}
          });
          mo.observe(ul, { childList: true });
          setTimeout(stop, 1500);
          return mo;
        } catch (e) { return null; }
      }
      function switchUnitNow() {
        try {
          if (switchBusy) { logEv('unit-switch-busy'); return true; }
          var o = cartOrder();
          if (!o || !o.get_orderlines) return false;
          var ls = o.get_orderlines();
          if (!ls.length) return false;
          var sel = o.get_selected_orderline ? o.get_selected_orderline() : null;
          if (!sel && o.select_orderline) { o.select_orderline(ls[ls.length - 1]); sel = o.get_selected_orderline(); }
          if (!sel) return false;
          var idx = ls.indexOf(sel);
          var before = sel.product ? sel.product.id : null;
          var scr = productScreen();
          if (!scr || !scr._switchSelectedLineVariant) return false;
          switchBusy = true;
          var frameFix = restoreSameFrame(idx);
          try { scr._switchSelectedLineVariant(); } catch (e) { switchBusy = false; return false; }
          var t0 = Date.now(), seenAt = 0;
          var iv = setInterval(function () {
            try {
              var o2 = cartOrder();
              var s2 = o2 && o2.get_selected_orderline ? o2.get_selected_orderline() : null;
              var now = Date.now();
              if (s2 && s2.product && s2.product.id !== before) {
                /* التل بيحط الصنف الجديد قبل ما يخلص شغله، ولو التحديد أو الترتيب اتغيّر
                   في النص بيرجع في كلامه. عشان كده بنستنى الصنف الجديد يفضل ثابت
                   200 مللي قبل ما نلمس السطر أو نرجّعه لمكانه. */
                if (!seenAt) { seenAt = now; return; }
                if (now - seenAt >= 200) {
                  clearInterval(iv); switchBusy = false;
                  fixLinePlace(o2, s2, idx);
                  fixLineLot(s2);
                  logEv('unit-switch-ok');
                }
                return;
              }
              seenAt = 0;
              if (now - t0 > 2500) { clearInterval(iv); switchBusy = false; logEv('unit-switch-timeout'); }
            } catch (e) { clearInterval(iv); switchBusy = false; }
          }, 40);
          return true;
        } catch (e) { switchBusy = false; return false; }
      }
      function onKey(ev) {
        try {
          if (!ev) return;
          if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
          /* رسالة مفتوحة على الشاشة: Enter بيقفلها (قسم popup.enter) ومابيضيفش حاجة */
          if (KEEP.enterClaim && KEEP.enterClaim(ev)) {
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            return;
          }
          var k = ev.key;
          /* سهم يمين على سطر سلة = تبديل وحدة في التل. بنفتكر مكان السطر ونرجّعه في نفس
             الإطار مهما كان مصدر التبديل (كودنا أو التل) — قبل كده كان التجهيز ده مربوط
             بمنطقة «السلة» الداخلية، ولو الكاشير داس على السطر بالماوس ماكانتش بتتظبط. */
          if (k === 'ArrowRight') {
            try {
              var _t = ev.target;
              var _emptyField = !!(_t && _t.tagName === 'INPUT' && !String(_t.value || '').trim());
              if (window.__posxKeepSwitchUnit && onProductScreen() && !popupOpen() && (!typingInField(ev) || _emptyField)) {
                if (window.__posxKeepSwitchUnit()) {
                  ev.preventDefault();
                  if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
                  return;
                }
              }
            } catch (e) {}
            /* مفتاح cart.flicker: النداء ده كان بيسجّل مراقب على قائمة السلة لمدة 1.5 ثانية،
               وأول أي إعادة رسم كان بياخد آخر سطر في السلة وينقله مكان السطر المحدد — يعني
               السطر بيقفز لتحت/فوق من غير أي سبب. على سطر مالوش تقسيمة مفيش أي تبديل يحصل
               أصلاً، فمفيش حاجة محتاجة «ترجع لمكانها»، والمراقب ده كان بيسبب الرعشة لوحده.
               النداء ده زيادة: تبديل الوحدة بيعمل التثبيت بتاعه بنفسه. بالمفتاح مفتوح
               مابنحطش المراقب خالص؛ ومقفول، الكود زي ما كان بالظبط. */
            if (!KEEP.isOn('cart.flicker')) {
              try {
                var oA = cartOrder();
                var selA = oA && oA.get_selected_orderline ? oA.get_selected_orderline() : null;
                var idxA = (oA && selA && oA.get_orderlines) ? oA.get_orderlines().indexOf(selA) : -1;
                if (idxA >= 0) restoreSameFrame(idxA);
              } catch (e) {}
            }
          }
          /* نافذة الخصم مفتوحة: مفاتيحنا بتتقفل قبل المتصفح وقبل التل، فمفيش سطر في القائمة ولا
             في السلة بيتحرك وراها. مقصور على نافذة الخصم بس — مش ملكية كيبورد لكل النوافذ.
             مفاتيح النافذة نفسها (يمين/شمال وEnter وEsc) بتاخدها معالجة الخصم قبلنا لأنها
             مسجّلة قبلنا على document. */
          if (discountPopupOpen()) {
            if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'ArrowLeft' || k === 'ArrowRight' || k === 'Enter') {
              ev.preventDefault();
              if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            }
            return;
          }
          /* الكتابة في خانة البحث بتلغي التحديد القديم، عشان إنتر بعد الكتابة يروح للتيل */
          if (inField(ev.target) && k !== 'ArrowDown' && k !== 'ArrowUp' && k !== 'ArrowLeft' && k !== 'Enter' && k !== 'ArrowRight') {
            if (selId) { selId = null; mark(null); }
            return;
          }
          if (k !== 'ArrowDown' && k !== 'ArrowUp' && k !== 'Enter' && k !== 'ArrowLeft' && k !== 'ArrowRight') return;
          /* السلة: فوق/تحت بيحركوا السطر المحدد سطر واحد بس. بنمنع تمرير المتصفح الطبيعي
             (preventDefault) عشان مايبقاش فيه حركتين مع كل ضغطة — دي اللي كانت بترتعش. */
          if (zone === 'cart' && (k === 'ArrowDown' || k === 'ArrowUp') && !popupOpen() && onProductScreen()) {
            if (isCustSearch(ev.target) && String(ev.target.value || '').length) return;
            /* ضغطة واحدة = حركة واحدة: تكرار الكيبورد (الدوسة الطويلة) مابيتحركش تاني */
            if (ev.repeat) { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); return; }
            if (moveCart(k === 'ArrowDown' ? 1 : -1)) {
              ev.preventDefault();
              if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
              swallowArrowUp(k);
            }
            return;
          }
          /* شمال من السلة: نرجع للقائمة على آخر صنف — حتى لو المؤشر وقع في خانة «البحث عن عميل»
             جوه السلة. بنسيب شمال للتل بس لما المؤشر في خانة بحث الأصناف نفسها (مؤشر النص). */
          if (k === 'ArrowLeft') {
            var tL = ev.target;
            var inCustL = isCustSearch(tL);
            /* customer search field: with text, left/right move the caret - leave them.
               when empty, left takes him back to the list instead of trapping him there. */
            if (inCustL && String(tL.value || '').length) return;
            if (!inCustL && isProdSearch(tL)) return;
            if (zone !== 'cart' && !lastChosen && !inCustL) return;
            ev.preventDefault(); ev.stopImmediatePropagation();
            /* الإطار يرجع على نفس الصنف اللي كان عليه — ومفيش أي focus على خانة البحث.
               البحث بيتبلغ بـTab بس (طلب علاء). */
            setZone('grid');
            focusGridQuiet();
            return;
          }
          /* يمين في القائمة: ندخل السلة. يمين جوّه السلة: تبديل الوحدة — بننفّذها إحنا ونقفل
             المفتاح، عشان التل ماينقلش المؤشر لخانة «البحث عن عميل» زي ما كان بيحصل. */
          if (k === 'ArrowRight') {
            var tR = ev.target;
            var inCustR = isCustSearch(tR);
            if (inCustR && String(tR.value || '').length) return;
            /* from the customer search field: right goes into the cart, never stays there */
            if (inCustR) {
              ev.preventDefault(); ev.stopImmediatePropagation();
              /* جوّه السلة، يمين = تبديل الوحدة حتى لو المؤشر واقف في خانة «البحث عن عميل»
                 وهي فاضية. قبل كده كنا بنعيد الدخول للسلة، فالضغطة كانت بتضيع والكاشير
                 يحس إن التبديل «بيعلّق». لو الخانة فيها نص، بنسيبها للمتصفح (تحريك المؤشر). */
              if (zone === 'cart') {
                switchUnitNow();
                try { if (KEEP.focusCart) KEEP.focusCart(); } catch (e) {}
                return;
              }
              enterCart();
              return;
            }
            /* from the product search field: right enters the cart too. It used to be swallowed
               here, so after left took him back to the list he could not get in again. */
            if (isProdSearch(tR)) {
              if (!hasCartLines()) return;
              ev.preventDefault(); ev.stopImmediatePropagation();
              enterCart();
              return;
            }
            if (zone === 'cart') {
              /* التبديل بيتعمل في التل نفسه (دالته الداخلية مش مضمون إنها موجودة في كل
                 لحظة). اللي بنعمله إحنا حاجتين: بنفتكر مكان السطر، وبنرجّعه لمكانه في نفس
                 الإطار قبل ما المتصفح يرسم. مفيش منع للسهم، فمفيش ضغطة بتضيع. */
              try { cartFrameOff(); } catch (e) {}
              try {
                var oR = cartOrder();
                var selR = oR && oR.get_selected_orderline ? oR.get_selected_orderline() : null;
                var idxR = (oR && selR) ? oR.get_orderlines().indexOf(selR) : -1;
                if (idxR >= 0) restoreSameFrame(idxR);
              } catch (e) {}
              try { if (KEEP.focusCart) KEEP.focusCart(); } catch (e) {}
              return;
            }
            if (zone !== 'grid') return;
            if (!lastChosen) return;
            ev.preventDefault(); ev.stopImmediatePropagation();
            enterCart();
            return;
          }
          /* الأسهم بتتحرك في المنطقة النشطة (zone) مش في الخانة اللي المؤشر واقف فيها:
             بعد الشمال المنطقة بتبقى القائمة، فلازم فوق/تحت يحركوا القائمة حتى لو التركيز
             لسه على حاوية السلة. */
          if (zone !== 'grid') return;
          if (!onProductScreen() || popupOpen()) return;
          if (k === 'Enter') {
            /* فيه صنف محدد بالأسهم: إنتر بيختاره. مفيش: إنتر للتيل زي ما هو (باركود/بحث). */
            if (!current()) return;
            /* دوسة واحدة = اختيار واحد: تكرار الإنتر (دوسة طويلة) كان بيفتح بوباب الدفعة
               تاني قبل ما الأول يترسم، فالأول يتقفل ويبان كأنه اختفى. */
            if (ev.repeat) { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); logEv('enter-repeat-ignored'); return; }
            if (popupBusy) { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); logEv('enter-while-popup-busy'); return; }
            ev.preventDefault(); ev.stopImmediatePropagation();
            enterUpAt = Date.now();
            choose();
            return;
          }
          /* كل سهم في وضع القائمة بيتقفل هنا قبل أي حاجة. السبب: قبل كده سهم فوق والمؤشر في
             خانة البحث ومفيش صنف محدد كان بيعدّي للمتصفح، والمتصفح بيمرّر الحاوية اللي فيها
             السلة كمان لما قائمة الأصناف تبقى على آخر تمريرها. والتل كمان عنده حروف عامة
             بتتعامل مع ARROWUP/ARROWDOWN وبتدوس على السطر اللي قبل/بعد في السلة. فمفيش سهم
             بيوصل لا للمتصفح ولا للتل من هنا. */
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          /* الـkeyup بتاع نفس الدوسة بيتقفل برضه: وحدة اختصارات التل بتتعامل مع
             ARROWUP/ARROWDOWN وبتدوّر على سطر السلة اللي قبل/بعد. لو سبنا الـkeyup
             يعدّي، تحديد السلة بيمشي مع الكاشير وهو لسه في قائمة الأصناف. */
          swallowArrowUp(k);
          var hApiL = window.__posxHold, hOnL = !!(hApiL && hApiL.on());
          if (ev.repeat && !hOnL) return;
          var nL = hOnL ? hApiL.steps(ev, k) : 1;
          /* فوق في خانة البحث ومفيش صنف محدد: مفيش حركة (زي ما كانت) — بس السهم مقفول برضه */
          if (inField(ev.target) && k === 'ArrowUp' && !current()) { logEv('arrow-up-in-field-blocked'); return; }
          if (!items().length) return;
          for (var hl = 0; hl < nL; hl++) { if (!step(k === 'ArrowDown' ? 1 : -1)) break; }
        } catch (e) {}
      }
      /* لو القائمة اتغيّرت (بحث/تاب) المحدد القديم بيختفي: ننساه */
      function watch() {
        var mo = new MutationObserver(function () {
          try { frameSync(); } catch (e) {}
          if (!selId) return;
          /* الجدول بيتعاد رسمه بعد البحث أو التحديث، والعنصر بيتغيّر: التحديد بيتمسح.
             بنلاقي عنصر الصنف نفسه ونعيد عليه التحديد، وبنشيله بس لو الصنف اختفى فعلاً. */
          var list = items(), hit = null;
          for (var i = 0; i < list.length; i++) if (idOf(list[i]) === String(selId)) { hit = list[i]; break; }
          if (!hit) { selId = null; mark(null); return; }
          if (!hit.classList.contains(SEL)) mark(hit);
        });
        try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
        return mo;
      }
      var mo = null;
      /* Safety net: no arrow key may leave the caret in the customer search field.
         A real mouse click is always allowed; only an arrow-initiated focus is pulled back. */
      var lastArrowAt = 0, lastPointerAt = 0, arrowKey = null, arrowFocus = null, pointerMark = null;
      var arrowUpKey = null, enterUpKey = null;
      function markArrow(ev) {
        try {
          var k = ev.key;
          if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown') lastArrowAt = Date.now();
        } catch (e) {}
      }
      function markPointer() { lastPointerAt = Date.now(); }
      function onArrowFocus(ev) {
        try {
          /* رجع لخانة البحث بالتاب: ساب السلة، فإطار السلة يتشال. إطار قائمة الأصناف
             بيفضل زي ما هو — الشيل هنا للسلة بس. */
          if (isProdSearch(ev.target) || isCustSearch(ev.target)) {
            frameWanted = false;
            try { cartFrameOff(); } catch (e) {}
            return;
          }
          if (!isCustSearch(ev.target)) return;
          if (Date.now() - lastPointerAt < 700) return;
          if (Date.now() - lastArrowAt > 700) return;
          try { ev.target.blur(); } catch (e) {}
          if (zone === 'cart') { if (KEEP.focusCart) KEEP.focusCart(); }
          else { var p2 = prodSearch(); if (p2) p2.focus({ preventScroll: true }); }
        } catch (e) {}
      }
      /* الـkeyup بتاع السهم اللي إحنا استهلكناه: بيتقفل قبل ما يوصل لـwindow، زي اللي عملناه
         مع Backspace. لو التيل سامع السهم على keyup، الحركة كانت بتحصل مرتين. */
      var swallowKey = null, swallowAt2 = 0;
      function swallowArrowUp(k) { swallowKey = k; swallowAt2 = Date.now(); }
      function onArrowUp(ev) {
        try {
          if (!swallowKey) return;
          if (Date.now() - swallowAt2 > 1200) { swallowKey = null; return; }
          if (!ev || ev.key !== swallowKey) return;
          swallowKey = null;
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          if (ev.stopPropagation) ev.stopPropagation();
        } catch (e) {}
      }
      /* إنتر اللي بنختار بيه صنف: الـkeyup بتاعه لازم يتقفل قبل ما يوصل لـwindow.
         PosPopupController في التل سامع keyup على window وبيعمل confirm-popup لأي Enter
         وهدفه مش input — فأول ما بوباب الدفعة يفتح، الـkeyup بتاع نفس الدوسة بيأكده فوراً
         فالبوباب يختفي قبل ما الكاشير يختار. القفل هنا قبل المستمع بتاع التيل. */
      var enterUpAt = 0;
      function onEnterUp(ev) {
        try {
          if (!enterUpAt) return;
          if (Date.now() - enterUpAt > 1500) { enterUpAt = 0; return; }
          if (!ev || ev.key !== 'Enter') return;
          enterUpAt = 0;
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          if (ev.stopPropagation) ev.stopPropagation();
          logEv('enter-keyup-swallowed');
        } catch (e) {}
      }
      function start() {
        css();
        if (!keyDown) { keyDown = onKey; document.addEventListener('keydown', keyDown, true); }
        if (!enterUpKey) { enterUpKey = onEnterUp; document.addEventListener('keyup', enterUpKey, true); }
        if (!arrowUpKey) { arrowUpKey = onArrowUp; document.addEventListener('keyup', arrowUpKey, true); }
        if (!arrowKey) {
          arrowKey = markArrow; pointerMark = markPointer; arrowFocus = onArrowFocus;
          document.addEventListener('keydown', arrowKey, true);
          document.addEventListener('pointerdown', pointerMark, true);
          document.addEventListener('focusin', arrowFocus, true);
        }
        if (!onInput) { onInput = onSearchInput; document.addEventListener('input', onInput, true); }
        if (!mo) mo = watch();
        if (frameFeatureOn) frameStart();
      }
      function stop() {
        if (keyDown) { document.removeEventListener('keydown', keyDown, true); keyDown = null; }
        if (arrowUpKey) { document.removeEventListener('keyup', arrowUpKey, true); arrowUpKey = null; swallowKey = null; }
        if (enterUpKey) { document.removeEventListener('keyup', enterUpKey, true); enterUpKey = null; enterUpAt = 0; }
        if (arrowKey) {
          document.removeEventListener('keydown', arrowKey, true); arrowKey = null;
          document.removeEventListener('pointerdown', pointerMark, true); pointerMark = null;
          document.removeEventListener('focusin', arrowFocus, true); arrowFocus = null;
        }
        if (onInput) { document.removeEventListener('input', onInput, true); onInput = null; }
        if (mo) { try { mo.disconnect(); } catch (e) {} mo = null; }
        try { document.body.classList.remove('posx-keep-incart'); } catch (e) {}
        if (framePoll) { clearInterval(framePoll); framePoll = null; }
        cssOff();
        selId = null;
        zone = 'grid';
      }
      KEEP.gridSel = function () { return selId; };
      KEEP.gridSelect = function (id) {
        try {
          var list = items();
          for (var i = 0; i < list.length; i++) if (idOf(list[i]) === String(id)) { select(list[i]); return true; }
        } catch (e) {}
        return false;
      };
      /* حاوية تمرير القائمة الحقيقية (نفس اللي بنمرّرها وقت التنقل) */
      /* حاوية تمرير قائمة الأصناف بس: بنقف عند .products-widget وبترفض أي حاوية فيها سطور
         السلة — نفس قواعد scrollRowIntoView. قبل كده كانت بتطلع لفوق من غير حد، ولو حاوية
         الأصناف مش بتتمرر في اللحظة دي كانت بترجع حاوية مشتركة بين القائمة والسلة، فتبديل
         التاب كان بيحرّك الاتنين مع بعض. */
      KEEP.listScroller = function () {
        try {
          var list = items();
          var node = list[0] && list[0].parentNode;
          var widget = document.querySelector('.products-widget');
          while (node && node.nodeType === 1 && node !== document.body) {
            if (widget && !widget.contains(node)) break;
            if (node.querySelector && node.querySelector('.orderline')) break;
            var st = getComputedStyle(node);
            if (node.scrollHeight - node.clientHeight > 4 && /(auto|scroll)/.test(st.overflowY || '')) return node;
            node = node.parentNode;
          }
        } catch (e) {}
        return null;
      };
      window.__posxKeepGridNav = function () { return { sel: selId, items: items().length, last: lastChosen }; };
      window.__posxKeepGridNavReset = function () { selId = null; mark(null); };

      KEEP.register({
        name: 'nav.grid',
        group: 'nav',
        label: '\u0627\u0644\u0623\u0633\u0647\u0645 \u0641\u064a \u0627\u0644\u0623\u0635\u0646\u0627\u0641: \u062a\u062d\u062a/\u0641\u0648\u0642 \u0644\u0644\u062a\u0646\u0642\u0644\u060c \u0648 Enter \u064a\u062e\u062a\u0627\u0631',
        install: start,
        remove: stop
      });
      KEEP.apply('nav.grid');

      /* مفتاح لوحده للإطار: يظهر في نفس لحظة اختيار السطر (مع الملء الأزرق) وبيتحرك مع السهم */
      KEEP.register({
        name: 'nav.cartframe',
        group: 'nav',
        label: 'إطار السطر المختار في السلة: يظهر مع الاختيار فورًا ويتحرك مع السهم',
        install: function () { frameFeatureSet(true); },
        remove: function () { frameFeatureSet(false); }
      });
      KEEP.apply('nav.cartframe');

      /* مفتاح تاني: لون واحد بس. قبل كده التل كان بيسيب الأزرق بتاعه على سطر قديم، فالسلة
         كانت بتبان متحددة وهو لسه ما دخلش. دلوقتي السلة كلها رمادي لحد ما الإطار يظهر. */
      KEEP.register({
        name: 'nav.cartblue',
        group: 'nav',
        label: 'سطر السلة الملوّن: لون واحد بس على سطر الإطار، والسلة بدون أي تحديد قبل يمين',
        install: function () { frameOnlyBlueSet(true); },
        remove: function () { frameOnlyBlueSet(false); }
      });
      KEEP.apply('nav.cartblue');
    })();

    /* =====================================================================================
     Enter على رسالة التل: يقفل الرسالة اللي واقفة في النص (زي «الصنف منتهي الصلاحية» أو
     «رقم الدفعة غير صالح») ويكمّل الشغل، والصنف مابيتضافش. بنضغط زرار الرسالة نفسه، ومفيش
     أي إضافة أو إعادة محاولة هنا — ضغطة Enter واحدة = قفلة واحدة.
     ===================================================================================== */
    (function popupEnter() {
      var keyDown = null;

      function shown(el) {
        try {
          if (!el || !el.getBoundingClientRect) return false;
          if (el.classList && el.classList.contains('oe_hidden')) return false;
          var st = getComputedStyle(el);
          if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
          return el.getBoundingClientRect().height > 10;
        } catch (e) { return false; }
      }

      /* رسالة = بوباب مفيهوش اختيار: مفيش خانة كتابة، مفيش اختيار دفعة، وزرار واحد (أو اتنين كتير) */
      function messagePopup() {
        var list = document.querySelectorAll('.popup-error, .popup-alert, .popup');
        for (var i = 0; i < list.length; i++) {
          var p = list[i];
          if (!shown(p)) continue;
          if (p.querySelector('#product_lots, .product_lot_lines, input, select, textarea')) continue;
          var btns = [];
          var all = p.querySelectorAll('button, .button');
          for (var j = 0; j < all.length; j++) if (shown(all[j])) btns.push(all[j]);
          if (!btns.length || btns.length > 2) continue;
          return { popup: p, btn: btns[0] };
        }
        return null;
      }

      /* القفلة من باب التل نفسه: شاشة الرسائل بتسمع على posbus باسم close-popup،
         وبناخد آخر رسالة في الستاك ونقفلها بالـid بتاعها. الزرار لوحده مش كفاية
         (ضغطة برمجية على «موافق» مابتقفلش الرسالة على التل). */
      function popupController() {
        try {
          var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
          var found = null;
          (function walk(n, d) {
            if (!n || found || d > 80) return;
            var c = n.component || (n.__owl__ && n.__owl__.component);
            if (c && c.popups && c.constructor && /Popup/i.test(c.constructor.name || '')) { found = c; return; }
            var ch = n.children || {};
            Object.keys(ch).forEach(function (k) { walk(ch[k], d + 1); });
          })(root && (root.__owl__ ? root.__owl__ : root), 0);
          return found;
        } catch (e) { return null; }
      }

      function closeViaBus() {
        try {
          var c = popupController();
          if (!c || !c.popups || !c.popups.length) return false;
          var pos = KEEP.pos && KEEP.pos();
          var bus = pos && pos.env && pos.env.posbus;
          if (!bus || !bus.trigger) return false;
          var last = c.popups[c.popups.length - 1];
          /* بس رسالة: خطأ/تنبيه/معلومة. مش بوباب اختيار (دفعة، دفع، عميل) — القفلة على واحد
             من دول بتتحسب «تأكيد» عند التل فبتضيف الصنف. */
          var nm = String((last && last.name) || '');
          if (!/^(ErrorPopup|ErrorTracebackPopup|AlertPopup|WarningPopup|InfoPopup|NotificationPopup)$/.test(nm)) return false;
          var id = last && last.props ? last.props.id : null;
          if (id === null || id === undefined) return false;
          bus.trigger('close-popup', { popupId: id });
          return true;
        } catch (e) { return false; }
      }

      var lastEv = null;
      /* ضغطة إنتر واحدة = قفلة واحدة: بنسجّل الضغطة اللي قفلناها، فأي قسم تاني بيشوف
         نفس الضغطة بيعرف إنها اتقفلت ومابيعملش حاجة (مفيش إضافة ورا القفلة). */
      function claim(ev) {
        try {
          if (!ev || ev.key !== 'Enter') return false;
          if (ev.ctrlKey || ev.altKey || ev.metaKey) return false;
          /* رسالة خطأ من خدمة الحوارات (زي «منتهي الصلاحية») واقفة على الشاشة: الإنتر
             بيدوس زرارها هي بالظبط زي دوسة الماوس. لازم ده يحصل قبل أي حاجة تانية،
             لأن التل بيعتبر الإنتر «تأكيد» على الحوار وبيضيف الصنف المنتهي للسلة. */
          try {
            var epl = document.querySelectorAll('.popup-error');
            for (var epi = 0; epi < epl.length; epi++) {
              var epEl = epl[epi];
              if (!epEl || epEl.getBoundingClientRect().height < 10) continue;
              var epBtn = null;
              var epC = epEl.querySelectorAll('.button, button');
              for (var epj = 0; epj < epC.length; epj++) {
                if (String(epC[epj].innerText || '').trim() === 'موافق') { epBtn = epC[epj]; break; }
              }
              if (!epBtn) continue;
              lastEv = ev;
              window.__posxErrPress = (window.__posxErrPress || 0) + 1;
              epBtn.click();
              return true;
            }
          } catch (e) {}
          /* صنف مستني بوباب دفعة من عندنا: مفيش أي قفلة رسالة في اللحظة دي */
          if (KEEP._popupBusy) return false;
          if (ev === lastEv) return true;
          window.__posxEnterSeen = (window.__posxEnterSeen || 0) + 1;
          /* رسالة فوق بوباب اختيار دفعة: بنسيب Enter للتل. التل لما ياخد المفتاح بيقفل
             الرسالة ويرجّع بوباب الدفعات على نفس الصنف — زي دوسة الماوس بالظبط.
             لو قفلناها إحنا، الإطار بيرجع للقائمة والصنف بيضيع. */
          try {
            var vis = document.querySelectorAll('.popup');
            for (var vi = 0; vi < vis.length; vi++) {
              var vr = vis[vi].getBoundingClientRect();
              if (vr.width < 10 || vr.height < 10) continue;
              if (window.getComputedStyle(vis[vi]).visibility === 'hidden') continue;
              var vt = vis[vi].innerText || '';
              if (vt.indexOf('التشغيلة') >= 0 || vt.indexOf('رقم الدفعة') >= 0) {
                /* بنعمل نفس اللي الماوس بيعمله بالظبط: بندوس زرار «موافق» بتاع الرسالة
                   نفسها بدوسة حقيقية، فالتل بيقفل الرسالة ويرجّع بوباب الدفعات على نفس
                   الصنف. القفلة عن طريق الـbus كانت بترجّع للقائمة وتضيّع الصنف. */
                /* الرسالة دي (ErrorPopup بتاعت الصلاحية) مابتتقفلش بضغطة مبرمجة على
                   «موافق» — التل بيرد على ضغطة الماوس الحقيقية بس. فبنقفلها من باب التل
                   نفسه (نفس اللي زرار «موافق» بيعمله)، وبوباب الدفعات اللي وراها بيفضل
                   مكانه فمفيش حاجة بتختفي وتظهر. */
                /* رسالة «منتهي الصلاحية» دي بوباب من خدمة الحوارات (مش بوباب نقطة البيع)،
                   فمابتتقفلش من الـbus. زرار «موافق» بتاعها بيستجيب لدوسة عادية على العنصر
                   نفسه، فبندوسه بالطريقة اللي اتجربت على التل. */
                try {
                  var ep = document.querySelectorAll('.popup-error');
                  for (var ei = 0; ei < ep.length; ei++) {
                    if (ep[ei].getBoundingClientRect().height < 10) continue;
                    var eb = null;
                    var ec = ep[ei].querySelectorAll('.button, button');
                    for (var eci = 0; eci < ec.length; eci++) {
                      if (String(ec[eci].innerText || '').trim() === 'موافق') { eb = ec[eci]; break; }
                    }
                    if (eb) { lastEv = ev; window.__posxErrPress = (window.__posxErrPress || 0) + 1; eb.click(); return true; }
                  }
                } catch (e) {}
                try {
                  var al = document.querySelectorAll('.popup');
                  for (var ai = 0; ai < al.length; ai++) {
                    var ar = al[ai].getBoundingClientRect();
                    if (ar.width < 10 || window.getComputedStyle(al[ai]).visibility === 'hidden') continue;
                    if ((al[ai].innerText || '').indexOf('التشغيلة') >= 0) continue;
                    var okB = null;
                    var cands = al[ai].querySelectorAll('.button, button');
                    for (var ci = 0; ci < cands.length; ci++) {
                      if ((cands[ci].innerText || '').trim() === 'موافق') { okB = cands[ci]; break; }
                    }
                    if (okB) { lastEv = ev; window.__posxLotPress = (window.__posxLotPress || 0) + 1; realPress(okB); return true; }
                  }
                } catch (e) {}
                return false;
              }
            }
          } catch (e) {}
          var hit = messagePopup();
          if (!hit) return false;
          /* بنقفل رسالة بس. أي بوباب اختيار (زي اختيار الدفعة EditListPopup) بنسيبه للتل
             زي ما هو — القفلة عليه بتتحسب تأكيد وبتضيف الصنف. */
          /* الزرار الأول: رسالة «منتهي الصلاحية» بوباب من خدمة الحوارات وبيستجيب لدوسة
             على الزرار نفسه، والـbus مابيقفلهاش. الـbus بعدها للرسائل التانية. */
          try {
            if (hit.btn && hit.btn.click) hit.btn.click();
          } catch (e) {}
          if (document.querySelector('.popup-error')) { try { closeViaBus(); } catch (e) {} }
          lastEv = ev;
          try { if (KEEP.keepFocusOutOfSearch) KEEP.keepFocusOutOfSearch(1200); } catch (e) {}
          return true;
        } catch (e) { return false; }
      }

      function onKey(ev) {
        if (!claim(ev)) return;
        try {
          ev.preventDefault();
          ev.stopPropagation();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        } catch (e) {}
      }

      function start() {
        KEEP.enterClaim = claim;
        if (keyDown) return;
        keyDown = onKey;
        window.addEventListener('keydown', keyDown, true);
      }

      function stop() {
        if (KEEP.enterClaim === claim) delete KEEP.enterClaim;
        if (!keyDown) return;
        window.removeEventListener('keydown', keyDown, true);
        keyDown = null;
      }

      KEEP.register({
        name: 'popup.enter',
        group: 'nav',
        label: 'Enter \u064a\u0642\u0641\u0644 \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u062a\u0644 \u0648\u064a\u0643\u0645\u0651\u0644 \u0645\u0646 \u063a\u064a\u0631 \u0625\u0636\u0627\u0641\u0629',
        install: start,
        remove: stop
      });
      /* Enter مقفول: سايبينه للتل بالكامل. التل بيعالج Enter على الرسائل
       وبيرجّع الإطار بنفسه، وأي تدخّل مننا كان بيقفل الرسالة عن طريق bus ويخرّب
       سلسلة التأكيد (طلع TypeError في التل). */
    })();

    /* =====================================================================================
     المؤشر بيفضل في السلة: بعد ما صنف يتضاف، أو بعد ما رسالة تتقفل، مفيش رجوع لخانة البحث.
     بنمنع التركيز عليها لمدة قصيرة، وبنشيله لو التل حطه بنفسه في اللحظة دي.
     ===================================================================================== */
    (function keepFocusOut() {
      var guard = null, tick = null, lastCount = -1, mo = null;

      function order() {
        try { var p = KEEP.pos && KEEP.pos(); return p && p.get_order ? p.get_order() : null; } catch (e) { return null; }
      }
      function isSearchField(el) {
        try {
          return !!(el && el.tagName === 'INPUT' && el.closest && el.closest('.pos-search-bar') &&
            !el.closest('.customer-search-box-container'));
        } catch (e) { return false; }
      }
      /* المؤشر بيروح على منطقة السلة نفسها (السطر المضاف جواها) */
      var CSS_ID = '__posxKeepCartFocusCss';
      function css() {
        if (document.getElementById(CSS_ID)) return;
        var st = document.createElement('style');
        st.id = CSS_ID;
        /* مفيش أي إطار أو ظل حوالين السلة: التركيز بيتحط عليها من غير أي علامة بصرية */
        st.textContent = '.posx-keep-cartfocus,.posx-keep-cartfocus:focus,.posx-keep-cartfocus:focus-visible' +
          '{outline:none !important;box-shadow:none !important;}';
        (document.head || document.documentElement).appendChild(st);
      }
      function cssOff() {
        var st = document.getElementById(CSS_ID);
        if (st && st.parentNode) st.parentNode.removeChild(st);
      }
      function focusCart() {
        try {
          var box = document.querySelector('.order-container') || document.querySelector('.order-screen .orderlines') || document.querySelector('.orderlines');
          if (!box) return false;
          if (!box.hasAttribute('tabindex')) box.setAttribute('tabindex', '-1');
          box.classList.add('posx-keep-cartfocus');
          try { box.style.outline = 'none'; box.style.boxShadow = 'none'; } catch (e) {}
          box.focus({ preventScroll: true });
          return document.activeElement === box;
        } catch (e) { return false; }
      }
      function enforce(ms) {
        KEEP._noSearchFocusUntil = Date.now() + (ms || 2000);
        if (isSearchField(document.activeElement)) { try { document.activeElement.blur(); } catch (e) {} }
        focusCart();
      }
      KEEP.keepFocusOutOfSearch = function (ms) { enforce(ms); };
      KEEP.focusCart = focusCart;

      function onFocusIn(ev) {
        if (Date.now() >= (KEEP._noSearchFocusUntil || 0)) return;
        if (!isSearchField(ev.target)) return;
        try { ev.target.blur(); } catch (e) {}
        focusCart();
      }
      /* المستخدم بيدوس على خانة البحث بنفسه = نلغي الحارس فوراً ونسيبه يكتب */
      function onDown(ev) {
        if (isSearchField(ev.target)) KEEP._noSearchFocusUntil = 0;
      }
      /* أي سطر جديد في السلة (من أي مسار: إنتر، كليك، دفعة) = المؤشر يفضل في السلة */
      function watchLines() {
        var o = order();
        var n = o && o.get_orderlines ? o.get_orderlines().length : 0;
        if (lastCount === -1) { lastCount = n; return; }
        if (n > lastCount) { lastCount = n; enforce(2000); }
        else if (n < lastCount) { lastCount = n; }
      }
      function start() {
        if (guard) return;
        css();
        guard = onFocusIn;
        document.addEventListener('focusin', guard, true);
        document.addEventListener('pointerdown', onDown, true);
        tick = setInterval(watchLines, 200);
      }
      function stop() {
        if (guard) { document.removeEventListener('focusin', guard, true); guard = null; }
        document.removeEventListener('pointerdown', onDown, true);
        if (tick) { clearInterval(tick); tick = null; }
        if (mo) { try { mo.disconnect(); } catch (e) {} mo = null; }
        KEEP._noSearchFocusUntil = 0;
        lastCount = -1;
        cssOff();
        var cf = document.querySelectorAll('.posx-keep-cartfocus');
        for (var i = 0; i < cf.length; i++) { cf[i].classList.remove('posx-keep-cartfocus'); try { cf[i].style.outline = ''; cf[i].style.boxShadow = ''; } catch (e) {} }
      }
      KEEP.register({
        name: 'focus.cart',
        group: 'nav',
        label: '\u0627\u0644\u0645\u0624\u0634\u0631 \u064a\u0641\u0636\u0644 \u0641\u064a \u0627\u0644\u0633\u0644\u0629 \u0628\u0639\u062f \u0627\u0644\u0625\u0636\u0627\u0641\u0629',
        install: start,
        remove: stop
      });
      KEEP.apply('focus.cart');
    })();

    /* =====================================================================================
     الباركود بيدخل البحث مهما كان المؤشر فين: قارئ الباركود بيكتب حروف سريعة (أقل من ٤٠ مللي
     بين الحرف والتاني) وبينهي بـEnter. لو المؤشر في السلة، الأرقام دي كانت هتتكتب على كمية
     السطر — فبنكتشف البِيرست، بنرجّع كمية السطر زي ما كانت، وبنحوّل النص لخانة البحث.
     الكتابة اليدوية البطيئة في السلة بتفضل تعديل كمية زي ما هي.
     ===================================================================================== */
    (function scanRoute() {
      var keyDown = null;
      var burst = null;

      function order() {
        try { var p = KEEP.pos && KEEP.pos(); return p && p.get_order ? p.get_order() : null; } catch (e) { return null; }
      }
      function snapshot() {
        try {
          var o = order();
          var l = o && o.get_selected_orderline ? o.get_selected_orderline() : null;
          return l ? { line: l, qty: l.quantity } : null;
        } catch (e) { return null; }
      }
      function restore(snap) {
        try { if (snap && snap.line) snap.line.set_quantity(snap.qty); } catch (e) {}
      }
      function isSearchField(el) {
        try {
          return !!(el && el.tagName === 'INPUT' && el.closest && el.closest('.pos-search-bar') &&
            !el.closest('.customer-search-box-container'));
        } catch (e) { return false; }
      }
      function toSearch(txt) {
        try {
          KEEP._noSearchFocusUntil = 0;
          var inp = document.querySelector('.products-widget-control .pos-search-bar input');
          if (!inp) {
            var all = document.querySelectorAll('.pos-search-bar input');
            for (var i = 0; i < all.length; i++) {
              if (!(all[i].closest && all[i].closest('.customer-search-box-container'))) { inp = all[i]; break; }
            }
          }
          if (!inp) return false;
          inp.focus();
          var setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
          setter.call(inp, txt);
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          return true;
        } catch (e) { return false; }
      }
      function onKey(ev) {
        try {
          if (!ev || ev.ctrlKey || ev.altKey || ev.metaKey) return;
          var k = ev.key;
          if (typeof k !== 'string' || k.length !== 1) { if (k === 'Enter' || k === 'Tab') burst = null; return; }
          if (isSearchField(ev.target)) { burst = null; return; }
          var now = Date.now();
          if (!burst || now - burst.last > 60) { burst = { t: k, start: now, last: now, snap: snapshot() }; return; }
          burst.t += k;
          burst.last = now;
          if (burst.t.length < 6) return;
          if (now - burst.start > 350) { burst = { t: k, start: now, last: now, snap: snapshot() }; return; }
          /* ده باركود: بنرجّع الكمية وبنحوّل النص للبحث */
          var snap = burst.snap, txt = burst.t;
          restore(snap);
          if (toSearch(txt)) {
            setTimeout(function () { restore(snap); }, 220);
            burst = null;
          }
        } catch (e) {}
      }
      function start() {
        if (keyDown) return;
        keyDown = onKey;
        document.addEventListener('keydown', keyDown, true);
      }
      function stop() {
        if (!keyDown) return;
        document.removeEventListener('keydown', keyDown, true);
        keyDown = null;
        burst = null;
      }
      KEEP.register({
        name: 'scan.route',
        group: 'nav',
        label: '\u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062f \u064a\u062f\u062e\u0644 \u0627\u0644\u0628\u062d\u062b \u0645\u0647\u0645\u0627 \u0643\u0627\u0646 \u0627\u0644\u0645\u0624\u0634\u0631',
        startsOff: true,
        install: start,
        remove: stop
      });
      KEEP.apply('scan.route');
    })();

    /* =====================================================================================
     شاشة الدفعات: أول دفعة متحددة، وفوق/تحت بيتنقّلوا، وإنتر بيختار المتحدد ويأكد.
     الشاشة بتاعت التيل (بوباب «يتطلب الرقم التسلسلي/رقم الدفعة»)، وإحنا بس بنحرّك التحديد.
     ===================================================================================== */
    (function lotPick() {
      var CSS_ID = '__posxKeepLotPickCss';
      var SEL = 'posx-keep-lot-sel';
      var idx = -1, keyDown = null, mo = null;

      function css() {
        if (document.getElementById(CSS_ID)) return;
        var st = document.createElement('style');
        st.id = CSS_ID;
        st.textContent = '.' + SEL + '{outline:3px solid #2d7ff9;outline-offset:-2px;}';
        (document.head || document.documentElement).appendChild(st);
      }
      function cssOff() {
        var st = document.getElementById(CSS_ID);
        if (st && st.parentNode) st.parentNode.removeChild(st);
        clearMark();
      }
      function clearMark() {
        var old = document.querySelectorAll('.' + SEL);
        for (var i = 0; i < old.length; i++) old[i].classList.remove(SEL);
      }
      function popup() {
        var list = document.querySelectorAll('.popup, .modal, .o_dialog');
        for (var i = 0; i < list.length; i++) {
          var p = list[i];
          try {
            if (p.classList.contains('oe_hidden')) continue;
            var st = getComputedStyle(p);
            if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
            if (p.querySelector('#product_lots') && p.getBoundingClientRect().height > 10) return p;
          } catch (e) {}
        }
        return null;
      }
      function rows() {
        var pop = popup();
        if (!pop) return [];
        var box = pop.querySelector('#product_lots');
        if (!box) return [];
        var all = [].slice.call(box.querySelectorAll('.product_lot_lines > div, .product_lot_lines > tr'));
        return all.filter(function (el) {
          if (el.classList.contains('product_lot_line_titles')) return false;
          var r = el.getBoundingClientRect();
          return r.height > 4;
        });
      }
      /* بنحدد الصف وبنسجّله في التيل نفسه كمان (دوسة على الصف)، عشان لو الكاشير داس
         «موافق» بالماوس من غير ما يحرّك الأسهم، الدفعة تكون متختارة فعلاً ومفيش رسالة خطأ. */
      /* التمرير جوه قايمة الدفعات نفسها: الحاوية اللي حواليها هي اللي بتتمرر، مش الصفحة. */
      function scrollToRow(el) {
        try {
          var pop = popup();
          var node = el.parentNode;
          while (node && node.nodeType === 1 && node !== pop && node !== document.body) {
            var st = getComputedStyle(node);
            if (node.scrollHeight - node.clientHeight > 4 && /(auto|scroll)/.test(st.overflowY || '')) {
              var r = el.getBoundingClientRect(), b = node.getBoundingClientRect();
              var delta = (r.top + r.height / 2) - (b.top + node.clientHeight / 2);
              var target = node.scrollTop + delta;
              var max = node.scrollHeight - node.clientHeight;
              if (target < 0) target = 0;
              if (target > max) target = max;
              node.scrollTop = target;
              return;
            }
            node = node.parentNode;
          }
        } catch (e) {}
      }
      /* بنحدد الصف بإطار بس. مفيش أي دوسة تلقائية على صف: الدفعة بتتختار بإيده هو،
         والبوباب بيفتح على أول صف زي ما التل بيعمله. */
      function mark(i) {
        clearMark();
        var list = rows();
        if (!list.length) { idx = -1; return; }
        if (i < 0) i = 0;
        if (i > list.length - 1) i = list.length - 1;
        idx = i;
        try { list[i].classList.add(SEL); scrollToRow(list[i]); } catch (e) {}
      }
      function press(el) {
        try {
          el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
        } catch (e) {}
      }
      /* أول دفعة صلاحيتها سارية. لو كل الدفعات منتهية، مفيش دوسة تلقائية على أي صف:
         الدوسة التلقائية على دفعة منتهية هي اللي كانت بتطلّع رسالة «منتهي الصلاحية» بمجرد
         ما يختار الصنف، قبل ما يختار أي دفعة، وكانت بترجّع الصف اللي هو واقف عليه. */
      function firstValid() {
        var list = rows();
        if (!list.length) return -1;
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        for (var i = 0; i < list.length; i++) {
          var t = String(list[i].innerText || '').replace(/\s+/g, ' ');
          var m = t.match(/(\d{4})-(\d{2})-(\d{2})/);
          if (!m) return i;
          var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
          if (isNaN(d.getTime())) return i;
          if (d >= today) return i;
        }
        return -1;
      }
      function confirm() {
        var pop = popup();
        if (!pop) return false;
        if (idx < 0) return false;          /* مفيش دفعة متختارة: مفيش اختيار من عندنا */
        var list = rows();
        if (!list.length) return false;
        /* التل بيعتبر الإنتر على بوباب الدفعات تأكيد، فبيضيف الصنف بنفسه قبل ما إحنا نشوف
           الضغطة (المستمع بتاعه على window ومسجّل قبلنا). دوسة الصف لو دفعة منتهية بترجّع
           رسالة، والصنف كان بيفضل في السلة من غير ما حد ياخد باله. فبنحفظ السطور اللي
           موجودة قبل الدوسة، وبعد الرسالة بنشيل أي سطر جديد جه في اللحظة دي — الإنتر على
           دفعة منتهية مايضيفش سطر أبداً، زي الماوس بالظبط. */
        var beforeIds = null;
        try {
          var ob = KEEP.pos().get_order();
          beforeIds = ob.get_orderlines().map(function (l) { return l.id; });
        } catch (e) { beforeIds = null; }
        press(list[idx]);
        /* دوسة الصف لو دفعة منتهية بترجّع رسالة: ساعتها مفيش تأكيد، الرسالة بس هي الرد. */
        setTimeout(function () {
          try {
            /* رسالة منتهي الصلاحية: بنشيل السطر اللي التل ضافه لوحده، وبنسيب الرسالة
               والبوصاب زي ما هو. */
            if (document.querySelector('.popup-error')) {
              /* التل ضاف السطر بنفسه (الإنتر عنده تأكيد): بنشيله، وبنرجّع البوباب على نفس
                 الدفعة بعد ما الرسالة تتقفل. */
              if (beforeIds) {
                try {
                  var oa = KEEP.pos().get_order();
                  var removedProduct = null;
                  oa.get_orderlines().slice().forEach(function (l) {
                    if (beforeIds.indexOf(l.id) < 0) {
                      removedProduct = l.product || removedProduct;
                      try { oa.remove_orderline(l); } catch (e) {}
                    }
                  });
                  var nameNow = null;
                  try {
                    var popx = document.querySelector('.popup-text');
                    var rowsx = popx ? [].slice.call(popx.querySelectorAll('.product_lot_line')) : [];
                    var mNow = popx ? popx.querySelector('.posx-keep-lot-sel') : null;
                    var iNow = mNow ? rowsx.indexOf(mNow) : -1;
                    if (iNow > -1) {
                      var mm = String(rowsx[iNow].innerText || '').match(/\S+/);
                      nameNow = mm ? mm[0] : null;
                    }
                  } catch (e) {}
                  if (removedProduct && nameNow && typeof KEEP.lotReopen === 'function') {
                    KEEP.lotReopen(removedProduct, nameNow);
                  }
                } catch (e) {}
              }
              return;
            }
            var p2 = popup();
            if (!p2) return;
            var ok = [].slice.call(p2.querySelectorAll('.button.confirm, button.confirm')).filter(function (b) { return /موافق|OK|Confirm/i.test(b.innerText || ''); })[0]
                  || p2.querySelector('.button.confirm');
            if (ok) press(ok);
          } catch (e) {}
        }, 60);
        return true;
      }
      function onKey(ev) {
        try {
          if (!ev) return;
          if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
          /* رسالة (زي «منتهي الصلاحية») واقفة فوق بوباب الدفعات: الإنتر بيدوس «موافق»
             بتاعها بالظبط زي الماوس، وبعدها بنرجّع الإطار على نفس الصف اللي كان واقف عليه.
             ده بيتشيك قبل شرط بوباب الدفعات، لأن التل بيطوي بوباب الدفعات (ارتفاع صفر)
             وهو بيوري الرسالة. */
          var errPop = null, errList = document.querySelectorAll('.popup-error');
          for (var ei = 0; ei < errList.length; ei++) {
            if (errList[ei].getBoundingClientRect().height > 10) { errPop = errList[ei]; break; }
          }
          if (errPop) {
            if (ev.key !== 'Enter' && ev.keyCode !== 13) return;
            var okE = null, candE = errPop.querySelectorAll('.button, button');
            var firstE = null, oi;
            for (oi = 0; oi < candE.length; oi++) {
              var txE = String(candE[oi].innerText || '').replace(/\s+/g, ' ').trim();
              if (!firstE) firstE = candE[oi];
              if (txE === 'موافق' || txE.indexOf('موافق') > -1) { okE = candE[oi]; break; }
            }
            /* الرسالة ممكن تتّرسم بشكل تاني بعد أول استخدام (نص جوّه سبان، أو سطر زيادة)،
               فمش بنقف على مطابقة النص بالظبط: لو مفيش زرار مكتوب عليه «موافق» بناخد أول
               زرار في الرسالة — الرسالة اللي زي دي مالهاش زرار تاني غير الموافقة. */
            if (!okE) okE = firstE;
            if (!okE) return;
            /* تجربة ١: بنمنع السلوك الافتراضي بس، وبنسيب الحدث يوصل للتل. الافتراض إن التل نفسه
               هو اللي بيرجّع بوباب الدفعات بعد الرسالة، وإن وقفنا الحدث قبل كده هو اللي كان
               بيسيبه من غير بوباب. لو التجربة دي ضافت الصنف المنتهي للسلة، بنرجع لمسار إعادة
               الفتح (نفتح البوباب تاني ونرجّع الإطار على نفس الدفعة) — مش بنسيب الصنف. */
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            /* بنوقف كمان ضغطة الإفلات (keyup) بتاعة نفس الإنتر: التل بيرجّع بوباب الدفعات بعد
               ما الرسالة تتقفل بالماوس، ووقفنا للـkeydown لوحده كان بيخلي الـkeyup يوصل للتل
               فيقفل البوباب بدل ما يرجّعه. بنشيل المستمع بعد أول مرة عشان مايأثرش على أي
               إنتر تاني. */
            try {
              var swallowUp = function (e2) {
                try {
                  if (e2 && (e2.key === 'Enter' || e2.keyCode === 13)) {
                    e2.preventDefault();
                    if (e2.stopImmediatePropagation) e2.stopImmediatePropagation();
                  }
                } catch (err) {}
                window.removeEventListener('keyup', swallowUp, true);
              };
              window.addEventListener('keyup', swallowUp, true);
              setTimeout(function () { try { window.removeEventListener('keyup', swallowUp, true); } catch (err) {} }, 1200);
            } catch (err) {}
            var backTo = idx;
            okE.click();
            window.__posxErrPress = (window.__posxErrPress || 0) + 1;
            setTimeout(function () {
              try { if (popup() && backTo >= 0) mark(backTo); } catch (e) {}
            }, 250);
            return;
          }
          if (!popup()) return;
          var k = ev.key;
          if (k !== 'ArrowDown' && k !== 'ArrowUp' && k !== 'Enter') return;
          /* البوباب لسه فاتح وإحنا لسه ماحطّيناش الإطار (المراقب مالحقش): التل بيرسم أول
             دفعة متختارة، فبنعتبر أول صف هو المختار بدل ما ناكل الإنتر وخلاص. ده كان سبب
             إن أول إنتر بعد فتح البوباب بيروح هدر. */
          if (idx < 0 && rows().length) { idx = 0; mark(0); }
          ev.preventDefault();
          ev.stopImmediatePropagation();
          if (k === 'Enter') { confirm(); return; }
          /* لفّة: آخر دفعة وتحتها → أول دفعة، وأول دفعة وفوقها → آخر دفعة. */
          var nRows = rows().length;
          if (!nRows) return;
          var nextIdx;
          if (idx < 0) nextIdx = (k === 'ArrowDown') ? 0 : nRows - 1;
          else nextIdx = (idx + (k === 'ArrowDown' ? 1 : -1) + nRows) % nRows;
          mark(nextIdx);
        } catch (e) {}
      }
      /* اللي بيدوس صف دفعة بإيده: الإطار بتاعنا يمشي وراه. من غير كده الإنتر كان بيدوس
         على الصف القديم اللي إحنا محددينه، فدفعة سليمة تتحوّل لرسالة صلاحية. */
      var rowClick = null;
      function onRowClick(ev) {
        try {
          var t = ev.target;
          var pop = popup();
          if (!pop || !t) return;
          var row = t.closest ? t.closest('.product_lot_line') : null;
          if (!row || !pop.contains(row)) return;
          var list = rows();
          var i = list.indexOf(row);
          if (i > -1) { idx = i; mark(i); }
        } catch (e) {}
      }
      function arm() {
        css();
        if (!rowClick) { rowClick = onRowClick; document.addEventListener('click', rowClick, true); }
        /* على window بالـcapture: مستمعين document بالـcapture بيتنادوا بعده، فمفيش قسم تاني
           يقدر ياكل الإنتر قبل ما نشوفه (ده اللي كان بيوقّع الإنتر على رسالة الصلاحية بعد ما
           السلة يبقى فيها سطر ويتشال). */
        if (!keyDown) { keyDown = onKey; window.addEventListener('keydown', keyDown, true); }
        if (!mo) {
          mo = new MutationObserver(function () {
            /* البوباب اتقفل: مفيش تحديد من عندنا. اتفتح: الإطار على أول دفعة زي ما التل
               بيرسمه، من غير أي دوسة على الصف (الدوسة هي اللي كانت بتطلّع رسالة الصلاحية). */
            if (!popup()) { idx = -1; clearMark(); return; }
            if (idx < 0 && rows().length) mark(0);
          });
          try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
        }
        if (popup() && idx < 0 && rows().length) mark(0);
      }
      function start() { arm(); }
      function stop() {
        if (rowClick) { document.removeEventListener('click', rowClick, true); rowClick = null; }
        if (keyDown) { window.removeEventListener('keydown', keyDown, true); keyDown = null; }
        if (mo) { try { mo.disconnect(); } catch (e) {} mo = null; }
        cssOff();
        idx = -1;
      }
      window.__posxKeepLotPick = function () { return { open: !!popup(), rows: rows().length, idx: idx }; };

      KEEP.register({
        name: 'lot.pick',
        group: 'nav',
        label: '\u0634\u0627\u0634\u0629 \u0627\u0644\u062f\u0641\u0639\u0627\u062a: \u0623\u0648\u0644 \u062f\u0641\u0639\u0629 \u0645\u062a\u062d\u062f\u062f\u0629\u060c \u0648\u0641\u0648\u0642/\u062a\u062d\u062a \u062a\u0646\u0642\u0644\u060c \u0648 Enter \u064a\u062e\u062a\u0627\u0631',
        install: start,
        remove: stop
      });
      KEEP.apply('lot.pick');
    })();
  })();

  /* =====================================================================================
     القسم 21-ب — حارس الدفعة المنتهية (lot.guard).

     على شاشته: التل بيعتبر الإنتر على بوباب الدفعات «تأكيد»، فبيضيف الدفعة المختارة للسلة
     قبل ما أي حد تاني يشوف الضغطة (المستمع بتاعه على window ومسجّل قبلنا وبيمنع الانتشار).
     لو الدفعة اللي تحتها منتهية، الصنف كان بيتضاف للسلة من غير رسالة ومن غير ما يبان.

     إزاي: بنلف دالة التل نفسها اللي بتضيف الصنف (_addProduct). لو الدفعة اللي جاية منتهية،
     مش بنناديها خالص، وبنعمل اللي الماوس بيعمله: بندوس صف الدفعة المنتهية في البوباب،
     فالتل بيطلّع رسالته «You can't add product with expired date». البوباب بيفضل زي ما هو
     والإطار على نفس الدفعة، ومفيش سطر بيتضاف.

     بيستخدم: مفتاح lot.guard، مجموعة nav. لو اتقفل، التل بيرجع زي ما كان بالظبط.
     ===================================================================================== */
  (function lotGuard() {
    var comp = null, orig = null, timer = null;

    function today() { return new Date().toISOString().slice(0, 10); }

    function findComp() {
      var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
      var found = null;
      (function walk(n, d) {
        if (!n || found || d > 60) return;
        var c = n.component || (n.__owl__ && n.__owl__.component);
        if (c && typeof c._getAddProductOptions === 'function' && typeof c._addProduct === 'function') { found = c; return; }
        var ch = n.children || (n.__owl__ && n.__owl__.children) || {};
        Object.keys(ch).forEach(function (k) { walk(ch[k], d + 1); });
      })(root && (root.__owl__ ? root.__owl__ : root), 0);
      return found;
    }

    /* اسم الدفعة الجاية مع الإضافة */
    function lotName(options) {
      try {
        var d = options && options.draftPackLotLines;
        if (d && d.newPackLotLines && d.newPackLotLines.length) return d.newPackLotLines[0].lot_name || null;
      } catch (e) {}
      return null;
    }

    /* الدفعة دي منتهية؟ بنقارن الاسم بدفعات الصنف نفسه */
    function expired(product, name) {
      try {
        var lots = (product && product.lots) || [];
        for (var i = 0; i < lots.length; i++) {
          var l = lots[i];
          if (!l || String(l.name) !== String(name)) continue;
          return !!(l.expiration_date && l.expiration_date < today());
        }
      } catch (e) {}
      return false;
    }

    /* الدفعة منتهية؟ بنقراها من صف البوباب نفسه: الصف فيه الاسم والتاريخ والكمية.
       مابنعتمدش على رسالة سابقة ولا على توقيت، عشان الإضافة السليمة ماتتحجبش أبداً. */
    function rowExpired(name) {
      try {
        var pop = document.querySelector('.popup-text');
        if (!pop) return null;
        var rows = [].slice.call(pop.querySelectorAll('.product_lot_line'));
        for (var i = 0; i < rows.length; i++) {
          var txt = String(rows[i].innerText || '');
          if (txt.indexOf(String(name)) < 0) continue;
          var m = txt.match(/(\d{4}-\d{2}-\d{2})/);
          if (!m) return null;
          return m[1] < today();
        }
      } catch (e) {}
      return null;
    }

    /* دوسة صف الدفعة في البوباب = نفس اللي الماوس بيعمله، فالتل بيطلّع رسالته */
    function pressLotRow(name) {
      try {
        var pop = document.querySelector('.popup-text');
        if (!pop) return false;
        var rows = [].slice.call(pop.querySelectorAll('.product_lot_line'));
        for (var i = 0; i < rows.length; i++) {
          if (String(rows[i].innerText || '').indexOf(String(name)) > -1) { rows[i].click(); return true; }
        }
      } catch (e) {}
      return false;
    }

    /* ---- رجوعه لنفس الدفعة بعد الرسالة ----
       التل بيقفل بوباب الدفعات بنفسه لما الإنتر بتاعه يأكد، فبعد ما رسالة الصلاحية تتقفل
       مفيش بوباب نرجّعه. بنفتحه إحنا لنفس الصنف ونحط الإطار على نفس الدفعة. مرة واحدة بس
       لكل محاولة — لو الفتح نفسه طلّع رسالة تانية، مابنلفّش وراها. */
    var pending = null, poll = null;

    function markLot(name) {
      try {
        var pop = document.querySelector('.popup-text');
        if (!pop) return false;
        var rows = [].slice.call(pop.querySelectorAll('.product_lot_line'));
        for (var i = 0; i < rows.length; i++) {
          if (String(rows[i].innerText || '').indexOf(String(name)) > -1) {
            for (var k = 0; k < rows.length; k++) rows[k].classList.remove('posx-keep-lot-sel');
            rows[i].classList.add('posx-keep-lot-sel');
            return true;
          }
        }
      } catch (e) {}
      return false;
    }

    function watch(product, name) {
      if (pending) return;                      /* محاولة واحدة بس، مفيش لفّ */
      pending = { p: product, n: name, ticks: 0 };
      if (poll) { clearInterval(poll); poll = null; }
      poll = setInterval(function () {
        try {
          if (!pending) { clearInterval(poll); poll = null; return; }
          pending.ticks++;
          if (pending.ticks > 90) { pending = null; clearInterval(poll); poll = null; return; }
          var err = document.querySelector('.popup-error');
          if (err && err.getBoundingClientRect().height > 10) return;      /* الرسالة لسه ظاهرة */
          var pop = document.querySelector('.popup-text');
          if (pop && pop.querySelectorAll('.product_lot_line').length) {   /* رجع لوحده */
            pending = null; clearInterval(poll); poll = null; return;
          }
          var product2 = pending.p, name2 = pending.n;
          pending = null; clearInterval(poll); poll = null;
          var c2 = findComp();
          if (c2 && typeof c2._getAddProductOptions === 'function') {
            try { c2._getAddProductOptions(product2); } catch (e) {}
            setTimeout(function () { markLot(name2); }, 700);
            setTimeout(function () { markLot(name2); }, 1500);
          }
        } catch (e) {}
      }, 200);
    }

    function wrap(c) {
      if (!c) return;
      if (c.__posxLotGuard) return;
      c.__posxLotGuard = true;
      var original = c._addProduct;
      c._addProduct = function (product, options) {
        var self = this, args = arguments;
        try {
          var name = lotName(options);
          if (name) {
            var exp = rowExpired(name);
            if (exp === true) {
              /* منتهية: مفيش إضافة خالص. بندوس صفها عشان رسالة التل تطلع، وبعد ما تتقفل
                 بنرجّعه لنفس الدفعة. */
              pressLotRow(name);
              watch(product, name);
              return;
            }
          }
        } catch (e) {}
        return original.apply(this, arguments);
      };
      comp = c;
      orig = original;
    }

    KEEP.lotReopen = function (product, name) { try { watch(product, name); } catch (e) {} };

    function start() {
      wrap(findComp());
      if (!timer) timer = setInterval(function () { try { wrap(findComp()); } catch (e) {} }, 1500);
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      if (comp && orig) {
        try { comp._addProduct = orig; } catch (e) {}
        try { comp.__posxLotGuard = false; } catch (e) {}
      }
      comp = null; orig = null;
    }

    KEEP.register({
      name: 'lot.guard',
      group: 'nav',
      label: '\u062f\u0641\u0639\u0629 \u0645\u0646\u062a\u0647\u064a\u0629: \u0645\u0627\u062a\u062a\u0636\u0627\u0641\u0634 \u0644\u0644\u0633\u0644\u0629',
      install: start,
      remove: stop
    });
    KEEP.apply('lot.guard');
  })();

  /* =====================================================================================
     القسم 21-ج — الفراغ الأبيض تحت نتائج بحث الأصناف (search.gap).

     على شاشته: لما البحث بيرجّع كام صنف بس، تحت آخر صف كان فيه صندوق أبيض فاضي كبير
     (قائمة الاقتراحات القديمة اللي اتلغت)، والقائمة بتقف عنده بدل ما تكمّل لآخر الشاشة.

     إزاي: قائمة الاقتراحات بتتشال وهي فاضية (مالهاش نص)، وحاوية قائمة الأصناف بتاخد
     المساحة كلها. مفيش أي لمس للصفوف ولا الأعمدة ولا الألوان ولا حجم الصفحة ولا البحث.

     بيستخدم: مفتاح search.gap، مجموعة search. لو اتقفل، الشاشة بترجع زي ما كانت بالظبط.
     ===================================================================================== */
  (function searchGap() {
    var CSSID = 'posx-gap-css', mo = null, timer = null;

    function cssOn() {
      if (document.getElementById(CSSID)) return;
      var st = document.createElement('style');
      st.id = CSSID;
      st.textContent =
        '.products-widget .product-list-container{flex:1 1 auto!important;height:auto!important}' +
        '.products-widget .suggestion-list{display:none!important}' +
        '.posx-no-sugg{display:none!important}';
      (document.head || document.documentElement).appendChild(st);
    }
    function cssOff() {
      var st = document.getElementById(CSSID);
      if (st && st.parentNode) st.parentNode.removeChild(st);
      [].slice.call(document.querySelectorAll('.posx-no-sugg')).forEach(function (e) { e.classList.remove('posx-no-sugg'); });
    }
    /* قائمة الاقتراحات دي بقايا الكروت القديمة اللي اتلغت: بتفضل في الـDOM بارتفاع
       165px وكروت مش ظاهرة، فبتعمل الفراغ الأبيض تحت النتائج. بتتشال دايماً بالـCSS
       (مش بالقياس) لأن التل بيرسمها ويسيبها بأوقات مختلفة، والقياس كان بيسيبها أحياناً.
       القائمة نفسها (الصفوف والأعمدة والألوان) مش بتتلمس. */
    function apply() {
      try {
        if (!document.getElementById(CSSID)) cssOn();
      } catch (e) {}
    }
    function start() {
      cssOn();
      apply();
      if (!mo) {
        /* لو التل شال الستايل بتاعنا في أي إعادة رسم، بنرجّعه. */
        mo = new MutationObserver(function () {
          apply();
          if (timer) return;
          timer = setTimeout(function () { timer = null; apply(); }, 150);
        });
        try { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
      }
    }
    function stop() {
      if (mo) { try { mo.disconnect(); } catch (e) {} mo = null; }
      if (timer) { clearTimeout(timer); timer = null; }
      cssOff();
    }
    KEEP.register({
      name: 'search.gap',
      group: 'search',
      label: '\u0627\u0644\u0641\u0631\u0627\u063a \u0627\u0644\u0623\u0628\u064a\u0636 \u062a\u062d\u062a \u0646\u062a\u0627\u0626\u062c \u0627\u0644\u0628\u062d\u062b',
      install: start,
      remove: stop
    });
    KEEP.apply('search.gap');
  })();

  /* =====================================================================================
     القسم 22 — حارس كاش «الإرسال» (unpaid_orders).

     pos.db.save_unpaid_order بيسجّل الطلب في localStorage عشان يتبعت بعدين. لو الإرسال فشل
     والطلب لسه من غير أصناف، المدخل الفاضي بيفضل في الكاش، وأول reload بعدها التل مايفتحش
     خالص (خطأ init_from_JSON عند استرجاع الطلبات). الحارس ده بيعمل حاجتين:
       1. بيمنع تسجيل أي طلب من غير أصناف.
       2. بيشيل أي مدخل فاضي أو تالف موجود من قبل، عشان الـreload اللي بعده يفتح عادي.
     المفتاح: send.guard.
     ===================================================================================== */
  (function sendCacheGuard() {
    var KEY = 'unpaid_orders';
    var savedFn = null, savedDb = null;
    function storeKeys() {
      var out = [], i, k;
      try {
        for (i = 0; i < localStorage.length; i++) {
          k = localStorage.key(i);
          if (k && k.slice(-(KEY.length + 1)) === '_' + KEY) out.push(k);
        }
      } catch (e) {}
      return out;
    }
    /* المدخل الفاضي: مالوش أصناف. ده اللي بيوقّع التل عند التحميل. */
    function emptyEntry(entry) {
      var d = entry && entry.data;
      if (!d) return true;
      if (!d.lines || !d.lines.length) return true;
      return false;
    }
    function clean() {
      var total = 0;
      storeKeys().forEach(function (k) {
        try {
          var list = JSON.parse(localStorage.getItem(k) || '[]');
          if (!list || typeof list.length !== 'number') return;
          var keep = [], i;
          for (i = 0; i < list.length; i++) { if (!emptyEntry(list[i])) keep.push(list[i]); }
          if (keep.length !== list.length) {
            total += list.length - keep.length;
            localStorage.setItem(k, JSON.stringify(keep));
          }
        } catch (e) {
          try { localStorage.setItem(k, '[]'); } catch (e2) {}
        }
      });
      return total;
    }
    function hook() {
      try {
        var pos = KEEP.pos();
        var db = pos && pos.db;
        if (!db || typeof db.save_unpaid_order !== 'function' || savedFn) return;
        savedDb = db;
        savedFn = db.save_unpaid_order;
        db.save_unpaid_order = function (order) {
          try {
            var lines = null;
            if (order && typeof order.get_orderlines === 'function') lines = order.get_orderlines();
            else if (order && order.orderlines) lines = order.orderlines;
            if (!lines || !lines.length) return null;
          } catch (e) {}
          return savedFn.apply(db, arguments);
        };
      } catch (e) {}
    }
    function unhook() {
      try { if (savedDb && savedFn) savedDb.save_unpaid_order = savedFn; } catch (e) {}
      savedDb = null;
      savedFn = null;
    }
    KEEP.register({
      name: 'send.guard',
      group: 'send',
      label: '\u0643\u0627\u0634 \u0627\u0644\u0625\u0631\u0633\u0627\u0644: \u0645\u0627\u064a\u062a\u0633\u062c\u0644\u0634 \u0637\u0644\u0628 \u0641\u0627\u0636\u064a\u060c \u0648\u0623\u064a \u0645\u062f\u062e\u0644 \u0641\u0627\u0636\u064a \u0642\u062f\u064a\u0645 \u0628\u064a\u062a\u0634\u0627\u0644 \u0639\u0646\u062f \u0627\u0644\u062a\u062d\u0645\u064a\u0644',
      install: function () { clean(); hook(); },
      remove: unhook
    });
    KEEP.apply('send.guard');
  })();


  /* =====================================================================================
     القسم 23 — تنبيه «فرق الدفع» وقت إغلاق الجلسة.

     على شاشته: زرار صغير «موافق» بيظهر وقت ما تنبيه «فرق الدفع» بالتحديد يطلع، وبيدوس زرار
     «موافق» اللي جوّه التنبيه. وجوّه التنبيه بس: Enter = موافق، Esc = إلغاء. بره التنبيه
     الاتنين سايبين للتيل زي ما هما، ومفيش أي تصرف منهم. ما بيدوسش لوحده أبدًا: هو اللي يدوس.

     المفتاح: paydiff — بيبدأ مقفول (startsOff).
     ===================================================================================== */
  (function () {
    var DIALOG_TEXT = '\u0641\u0631\u0642 \u0627\u0644\u062f\u0641\u0639';
    var OK_TEXT = '\u0645\u0648\u0627\u0641\u0642';
    var CANCEL_TEXT = '\u0625\u0644\u063a\u0627\u0621';

    function shown(el) {
      if (!el) return false;
      try {
        if (el.classList && el.classList.contains('oe_hidden')) return false;
        if (el.getClientRects && el.getClientRects().length === 0) return false;
        if (el.isConnected === false) return false;
        var __rr = el.getBoundingClientRect();
        if (!(__rr.width > 2 && __rr.height > 2)) return false;
        var cs = window.getComputedStyle(el);
        if (!cs) return true;
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
      } catch (e) { return false; }
      return true;
    }

    /* التنبيه نفسه: أي حاوية ظاهرة فيها نص «فرق الدفع». مش بنعتمد على كلاس واحد،
       لأن التنبيه بيطلع من موديول التيل وممكن يتغيّر شكله. */
    function payDiffPopup() {
      var list = document.querySelectorAll('.modal-dialog, .popup, .modal, .o_dialog, .dialog');
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (!shown(el)) continue;
        var txt = String(el.innerText || '');
        if (txt.indexOf(DIALOG_TEXT) > -1) return el;
      }
      return null;
    }

    function buttonWith(pop, label) {
      var list = pop.querySelectorAll('button, .button, a.button');
      for (var i = 0; i < list.length; i++) {
        var t = String(list[i].innerText || '').replace(/\s+/g, ' ').trim();
        if (t === label) return list[i];
      }
      for (var j = 0; j < list.length; j++) {
        var t2 = String(list[j].innerText || '').replace(/\s+/g, ' ').trim();
        if (t2.indexOf(label) > -1) return list[j];
      }
      return null;
    }

    /* دوسة ماوس كاملة على الزرار، زي اللي بيحصل بالإيد. */
    function realPress(el) {
      if (!el) return false;
      var x = 0, y = 0;
      try { var r = el.getBoundingClientRect(); x = Math.round(r.left + r.width / 2); y = Math.round(r.top + r.height / 2); } catch (e) {}
      function mk(type, Ctor, extra) {
        var o = { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, detail: 1 };
        if (extra) { for (var k in extra) { if (extra.hasOwnProperty(k)) o[k] = extra[k]; } }
        try { return new Ctor(type, o); } catch (e) { return null; }
      }
      var seq = [
        ['pointerdown', window.PointerEvent, { buttons: 1, pointerId: 1, isPrimary: true, pointerType: 'mouse' }],
        ['mousedown', window.MouseEvent, { buttons: 1 }],
        ['pointerup', window.PointerEvent, { buttons: 0, pointerId: 1, isPrimary: true, pointerType: 'mouse' }],
        ['mouseup', window.MouseEvent, { buttons: 0 }],
        ['click', window.MouseEvent, { buttons: 0 }]
      ];
      for (var i = 0; i < seq.length; i++) {
        if (!seq[i][1]) continue;
        if (seq[i][0] === 'mousedown' || seq[i][0] === 'pointerdown') { try { el.focus && el.focus(); } catch (e2) {} }
        var ev = mk(seq[i][0], seq[i][1], seq[i][2]);
        if (ev) { try { el.dispatchEvent(ev); } catch (e3) {} }
      }
      return true;
    }

    /* زرارنا: بيظهر بس وقت ما التنبيه ظاهر، وبيتشال أول ما يقفل.
       timer لازم يكون معرّف هنا: الملف كله في strict mode، والكتابة على متغير مش معرّف بترمي
       ReferenceError كان بيبلعها try/catch، فالمؤقت ماكانش بيتحط خالص والزرار ماكانش يظهر. */
    var btn = null, timer = null;
    function ensureButton(pop) {
      if (!pop) {
        if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
        btn = null;
        return;
      }
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.id = '__posxKeepPayDiffOk';
        btn.textContent = '\u0645\u0648\u0627\u0641\u0642 (Enter)';
        btn.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:100001;cursor:pointer;' +
          'border:1px solid #1565c0;background:#1565c0;color:#fff;border-radius:6px;padding:8px 16px;' +
          'font:600 13px Tahoma,Arial,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.2);direction:rtl';
        btn.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          var pop2 = payDiffPopup();
          if (!pop2) return;
          var ok = buttonWith(pop2, OK_TEXT);
          if (ok) realPress(ok);
        });
        document.body.appendChild(btn);
      }
      return btn;
    }

    /* المراقبة: فحص خفيف كل ٤٠٠ مللي — مفيش أي قراءة من السيرفر، ومفيش أي أثر وهو مقفول. */
    function tick() {
      try {
        var pop = payDiffPopup();
        ensureButton(pop);
      } catch (e) {}
    }

    var keyDown = null;
    function onKey(ev) {
      try {
        if (!ev) return;
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        var isEnter = ev.key === 'Enter' || ev.keyCode === 13;
        var isEsc = ev.key === 'Escape' || ev.key === 'Esc' || ev.keyCode === 27;
        if (!isEnter && !isEsc) return;
        var pop = payDiffPopup();
        if (!pop) return;
        var target = isEnter ? buttonWith(pop, OK_TEXT) : buttonWith(pop, CANCEL_TEXT);
        if (!target) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        realPress(target);
      } catch (e) {}
    }

    /* التشغيل مابيرميش أي خطأ أبدًا: لو أي جزء فشل، المفتاح بيفضل شغال بالباقي بدل ما يقفل
       نفسه من غير ما نعرف السبب. */
    function start() {
      try { if (!timer) timer = setInterval(tick, 400); } catch (e) {}
      try { if (!keyDown) { keyDown = onKey; document.addEventListener('keydown', keyDown, true); } } catch (e) {}
      try { tick(); } catch (e) {}
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      if (keyDown) { document.removeEventListener('keydown', keyDown, true); keyDown = null; }
      if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
      btn = null;
    }

    KEEP.register({
      name: 'paydiff',
      group: 'close',
      label: '\u062a\u0646\u0628\u064a\u0647 \u00ab\u0641\u0631\u0642 \u0627\u0644\u062f\u0641\u0639\u00bb: \u0632\u0631 \u0645\u0648\u0627\u0641\u0642\u060c \u0648 Enter = \u0645\u0648\u0627\u0641\u0642 / Esc = \u0625\u0644\u063a\u0627\u0621 \u062c\u0648\u0651\u0647 \u0628\u0633',
      install: start,
      remove: stop
    });
    KEEP.apply('paydiff');
  })();


  /* =====================================================================================
     القسم 24 — Backspace: حذف سطر السلة المتحدد بدوسة واحدة.

     على شاشته: الكاشير بيدوس على سطر في السلة (اختيار التيل نفسه)، وبيدوس Backspace مرة واحدة
     فالسطر بيتشال على طول — من غير تحذير، ومن غير أحمرار، ومن غير دوسة تانية.

     بنستخدم اختيار التيل نفسه: بنلاقي السطر المتحدد، وبنضغط زرار الحذف بتاعه بنفس دوسة الماوس.
     مفيش أي حذف لو مفيش سطر متحدد. وخانة البحث/النص العادية Backspace فيها بيتصرف زي التيل.
     أما أي خانة كمية في أي طلب فـ Backspace ما بيوصلهاش خالص (شوف isQtyField تحت).

     المفتاح: basket.del.
     ===================================================================================== */
  (function () {
    /* كل الأسماء اللي اختيار السطر بياخدها في نسخ التيل المختلفة. */
    var SELECTED = [
      '.orderline.selected',
      '.orderline.selected-orderline',
      'tr.orderline.selected',
      '.order-line.selected',
      '.order .selected.orderline',
      '.order-summary .selected'
    ];
    var DELETE_BTN = ['.span_delete_icon', '.delete-button', '.line-remove', '.remove-button', '.orderline-delete', 'i.fa-trash-o', 'i.fa-trash'];

    function shown(el) {
      if (!el) return false;
      try {
        if (el.classList && el.classList.contains('oe_hidden')) return false;
        if (el.getClientRects && el.getClientRects().length === 0) return false;
        if (el.isConnected === false) return false;
        var __rr = el.getBoundingClientRect();
        if (!(__rr.width > 2 && __rr.height > 2)) return false;
        var cs = window.getComputedStyle(el);
        if (!cs) return true;
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
      } catch (e) { return false; }
      return true;
    }

    function onProductScreen() {
      try {
        var p = KEEP.pos();
        if (p && p.mainScreen && p.mainScreen.name) return p.mainScreen.name === 'ProductScreen';
      } catch (e) {}
      return shown(document.querySelector('.product-screen'));
    }

    function typingInField(ev) {
      var el = (ev && ev.target) || document.activeElement;
      if (!el || !el.tagName) return false;
      var tag = el.tagName.toLowerCase();
      if (el.isContentEditable) return true;
      if (tag === 'textarea' || tag === 'select') return true;
      if (tag !== 'input') return false;
      var type = (el.getAttribute('type') || 'text').toLowerCase();
      return type !== 'button' && type !== 'submit' && type !== 'checkbox' && type !== 'radio';
    }

    function popupOpen() {
      var list = document.querySelectorAll('.popup, #posxPcOv, #__posxKeepPanel');
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (!shown(el)) continue;
        if (el.classList && el.classList.contains('popup')) {
          var txt = String(el.innerText || '').trim();
          if (!txt && !el.querySelector('button, .button, input, select, textarea')) continue;
        }
        return true;
      }
      return false;
    }

    function selectedLine() {
      for (var i = 0; i < SELECTED.length; i++) {
        var el = document.querySelector(SELECTED[i]);
        if (el && shown(el)) return el;
      }
      return null;
    }

    function deleteButton(line) {
      for (var i = 0; i < DELETE_BTN.length; i++) {
        var el = line.querySelector(DELETE_BTN[i]);
        if (el && shown(el)) return el;
      }
      return null;
    }

    function realPress(el) {
      if (!el) return false;
      var x = 0, y = 0;
      try { var r = el.getBoundingClientRect(); x = Math.round(r.left + r.width / 2); y = Math.round(r.top + r.height / 2); } catch (e) {}
      function mk(type, Ctor, extra) {
        var o = { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, detail: 1 };
        if (extra) { for (var k in extra) { if (extra.hasOwnProperty(k)) o[k] = extra[k]; } }
        try { return new Ctor(type, o); } catch (e) { return null; }
      }
      var seq = [
        ['pointerdown', window.PointerEvent, { buttons: 1, pointerId: 1, isPrimary: true, pointerType: 'mouse' }],
        ['mousedown', window.MouseEvent, { buttons: 1 }],
        ['pointerup', window.PointerEvent, { buttons: 0, pointerId: 1, isPrimary: true, pointerType: 'mouse' }],
        ['mouseup', window.MouseEvent, { buttons: 0 }],
        ['click', window.MouseEvent, { buttons: 0 }]
      ];
      for (var i = 0; i < seq.length; i++) {
        if (!seq[i][1]) continue;
        var ev = mk(seq[i][0], seq[i][1], seq[i][2]);
        if (ev) { try { el.dispatchEvent(ev); } catch (e2) {} }
      }
      return true;
    }

    /* للتشخيص على التل بس: بيقول لقى إيه من غير ما يمسح حاجة. */
    window.__posxKeepDelDbg = function () {
      var line = selectedLine();
      return {
        found: !!line,
        lineClass: line ? String(line.className || '') : null,
        btn: line ? (deleteButton(line) ? String(deleteButton(line).className || deleteButton(line).tagName) : null) : null
      };
    };

    function cartOrder() {
      try { var p = KEEP.pos(); return p && p.get_order ? p.get_order() : null; } catch (e) { return null; }
    }
    /* أي خانة كمية، في أي طلب، في أي ترتيب: بنعرفها من مكانها ومن اسمها. الكشف واسع بالقصد،
       لإن اللي بيهمنا إن المفتاح ما يوصلش للخانة أصلاً - مش إننا نعرف نية الكاشير.
       المستثنى الوحيد: خانات البحث/النص (البحث عن صنف أو عميل) وخانات جوّه النوافذ. */
    function isQtyField(el) {
      try {
        if (!el || String(el.tagName || '').toUpperCase() !== 'INPUT') return false;
        var t = String(el.getAttribute('type') || 'text').toLowerCase();
        if (t !== 'text' && t !== 'number' && t !== 'tel') return false;
        if (el.readOnly || el.disabled) return false;
        if (el.closest) {
          if (el.closest('.pos-search-bar') || el.closest('.search-box') || el.closest('.popup') ||
              el.closest('.modal') || el.closest('.modal-dialog') || el.closest('#posxPcOv') ||
              el.closest('#__posxKeepPanel')) return false;
          if (el.closest('.orderline') || el.closest('.orderlines') || el.closest('.order-container') ||
              el.closest('.orderlist') || el.closest('.order-list') || el.closest('.order')) return true;
        }
        return /qty|quantity|num/i.test(String(el.className || ''));
      } catch (e) { return false; }
    }

    var keyDown = null, keyUp = null, beforeIn = null, swallowAt = 0;
    function onKey(ev) {
      try {
        if (!ev) return;
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        if (ev.key !== 'Backspace' && ev.keyCode !== 8) return;
        if (!onProductScreen()) return;
        if (popupOpen()) return;
        var qty = isQtyField(ev.target || document.activeElement);
        if (qty) {
          /* الثقب اللي كان بيفرّغ كمية السطر اللي فوق: المفتاح بيتقفل هنا قبل ما يوصل للخانة،
             في أي طلب، وحتى لو مفيش سطر متحدد. مفيش أي كتابة على كمية من عندنا. */
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          if (ev.stopPropagation) ev.stopPropagation();
        } else if (typingInField(ev)) {
          return;                      /* خانة بحث/نص عادية: الكتابة زي التيل */
        }
        var line = selectedLine();
        if (!line) {
          /* مفيش صف عليه علامة التحديد في الشاشة (بيحصل بعد إعادة رسم، زي بعد تبديل
             الوحدة). بنجيب السطر المتحدد من الطلب نفسه وبنختار صفه بالترتيب. */
          try {
            var pos0 = window.posmodel;
            var ord0 = pos0 && pos0.get_order ? pos0.get_order() : null;
            var ln0 = ord0 && ord0.get_selected_orderline ? ord0.get_selected_orderline() : null;
            var ix0 = (ord0 && ln0 && ord0.orderlines) ? ord0.orderlines.indexOf(ln0) : -1;
            if (ix0 >= 0) {
              var rows0 = document.querySelectorAll('.product-screen .order-container .orderline');
              if (rows0[ix0]) line = rows0[ix0];
            }
          } catch (e) {}
        }
        if (!line) return;
        /* بنشيل السطر بدالة التل نفسها اللي زرار الحذف بيناديها. ده مضمون مهما كانت
           حالة الصف في الشاشة (زرار مخفي، صف قديم بعد تبديل وحدة، إعادة رسم). */
        try { if (window.__posxKeepDisarm) window.__posxKeepDisarm(); } catch (e) {}
        try {
          var posM = window.posmodel;
          var ordM = posM && posM.get_order ? posM.get_order() : null;
          var lnM = ordM && ordM.get_selected_orderline ? ordM.get_selected_orderline() : null;
          if (ordM && lnM && ordM.remove_orderline) {
            if (!qty) {
              ev.preventDefault();
              if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            }
            swallowAt = Date.now();
            ordM.remove_orderline(lnM);
            return;
          }
        } catch (e) {}
        var btn = deleteButton(line);
        if (!btn) {
          /* زرار الحذف في السطر مابيبانش غير مع الهوفر، وبعد تبديل الوحدة بيفضل مقفول
             (مقاسه صفر). في الحالة دي بنستخدم دالة التل نفسها اللي الزرار بيناديها —
             نفس المسار، من غير أي كتابة من عندنا على أي بيانات. */
          try {
            var posD = window.posmodel;
            var ordD = posD && posD.get_order ? posD.get_order() : null;
            var lnD = ordD && ordD.get_selected_orderline ? ordD.get_selected_orderline() : null;
            if (ordD && lnD && ordD.remove_orderline) {
              if (!qty) {
                ev.preventDefault();
                if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
              }
              swallowAt = Date.now();
              ordD.remove_orderline(lnD);
              return;
            }
          } catch (e) {}
          return;
        }
        if (!qty) {
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        }
        /* الـkeyup بتاع نفس الدوسة بيتقفل كمان: التيل عنده NumberBuffer سامع keyup على window،
           وبيمسح رقم من بافره وبيكتب الناتج على السطر المتحدد - وبعد حذف سطر الاختيار بيروح على
           السطر اللي فوق، فالكمية بتتصفّر. القفل هنا قبل ما الحدث يوصل لـwindow. */
        swallowAt = Date.now();
        /* بنفتكر السطر نفسه قبل الدوسة: لو الزرار ماشالش، بنشيل نفس السطر ده بالظبط —
           مش السطر اللي بقى متحدد بعد الحذف (وده كان بيشيل سطر زيادة). */
        var lineBefore = null;
        try {
          var posB = window.posmodel;
          var ordB = posB && posB.get_order ? posB.get_order() : null;
          lineBefore = ordB && ordB.get_selected_orderline ? ordB.get_selected_orderline() : null;
        } catch (e) {}
        realPress(btn);                /* السطر بيتشال من زراره هو، مرة واحدة */
        /* لو الزرار ماشالش السطر (بيحصل بعد تبديل الوحدة: صف الشاشة بيفضل مربوط بالنسخة
           القديمة من السطر)، بنستخدم دالة الحذف بتاعة التل نفسها على السطر المتحدد. */
        try {
          setTimeout(function () {
            try {
              var posC = window.posmodel;
              var ordC = posC && posC.get_order ? posC.get_order() : null;
              if (!ordC) return;
              if (lineBefore && ordC.orderlines && ordC.orderlines.indexOf(lineBefore) >= 0 && ordC.remove_orderline) {
                ordC.remove_orderline(lineBefore);
              }
            } catch (e) {}
          }, 250);
        } catch (e) {}
      } catch (e) {}
    }
    /* قفل الـkeyup بتاع دوسة اتاخدت بالفعل. مابيتقفلش أي keyup تاني: الكتابة العادية في بافر
       الأرقام (تصحيح رقم بـBackspace) بتفضل شغالة زي التيل. */
    function onKeyUp(ev) {
      try {
        if (!swallowAt) return;
        if (Date.now() - swallowAt > 1500) { swallowAt = 0; return; }
        if (!ev || !(ev.key === 'Backspace' || ev.keyCode === 8)) return;
        swallowAt = 0;
        ev.preventDefault();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        if (ev.stopPropagation) ev.stopPropagation();
      } catch (e) {}
    }
    /* حزام تاني تحت الأول: لو أي حاجة قدرت توصل للخانة قبلنا (beforeinput)، بنقفل الحذف فيها
       كمان. الاتنين مع بعض معناهم إن مفيش مسار بيفرّغ كمية. */
    function onBeforeInput(ev) {
      try {
        if (!ev) return;
        if (String(ev.inputType || '').indexOf('delete') !== 0) return;
        if (!onProductScreen()) return;
        if (!isQtyField(ev.target || document.activeElement)) return;
        ev.preventDefault();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      } catch (e) {}
    }

    /* حذف السطر المتحدد بدالة التل نفسها — نفس اللي Backspace بيعمله بالظبط. */
    function deleteSelectedLine() {
      try {
        var pos = window.posmodel;
        var ord = pos && pos.get_order ? pos.get_order() : null;
        if (!ord) return false;
        var ln = ord.get_selected_orderline ? ord.get_selected_orderline() : null;
        if (!ln) {
          var row = document.querySelector('.product-screen .order-container .orderline.selected') ||
                    document.querySelector('.order .orderline.selected');
          if (row) {
            var ix = [].slice.call(document.querySelectorAll('.product-screen .order-container .orderline')).indexOf(row);
            if (ix >= 0 && ord.orderlines && ord.orderlines[ix]) ln = ord.orderlines[ix];
          }
        }
        if (!ln) return false;
        try { if (window.__posxKeepDisarm) window.__posxKeepDisarm(); } catch (e) {}
        ord.remove_orderline(ln);
        return true;
      } catch (e) { return false; }
    }
    KEEP.basketDeleteLine = deleteSelectedLine;

    function start() {
      if (keyDown) return;
      keyDown = onKey;
      keyUp = onKeyUp;
      beforeIn = onBeforeInput;
      document.addEventListener('keydown', keyDown, true);
      document.addEventListener('keyup', keyUp, true);
      document.addEventListener('beforeinput', beforeIn, true);
    }
    function stop() {
      if (!keyDown) return;
      document.removeEventListener('keydown', keyDown, true);
      if (keyUp) document.removeEventListener('keyup', keyUp, true);
      if (beforeIn) document.removeEventListener('beforeinput', beforeIn, true);
      keyDown = null;
      keyUp = null;
      beforeIn = null;
      swallowAt = 0;
    }

    KEEP.register({
      name: 'basket.del',
      group: 'nav',
      label: 'Backspace \u2014 \u062d\u0630\u0641 \u0633\u0637\u0631 \u0627\u0644\u0633\u0644\u0629 \u0627\u0644\u0645\u062a\u062d\u062f\u062f \u0628\u062f\u0648\u0633\u0629 \u0648\u0627\u062d\u062f\u0629',
      install: start,
      remove: stop
    });
    KEEP.apply('basket.del');
  })();


  /* =====================================================================================
     القسم 25 — زرارَي الشريط العلوي: «+» و«−».

     على شاشته: Insert بيدوس زرار «+» اللي في الشريط العلوي (اللي بيفتح صفحة/طلب جديد)،
     و Delete بيدوس زرار «−» (الرجوع). دوسة ماوس كاملة على نفس الزرار، مش نداء لدالة.

     المفاتيح: keys.plus (Insert)، keys.minus (Delete).
     ===================================================================================== */
  (function () {
    var PLUS = ['+', '\uFF0B', '\uFE62'];
    var MINUS = ['-', '\u2212', '\uFF0D'];

    function shown(el) {
      if (!el) return false;
      try {
        if (el.classList && el.classList.contains('oe_hidden')) return false;
        if (el.getClientRects && el.getClientRects().length === 0) return false;
        if (el.isConnected === false) return false;
        var __rr = el.getBoundingClientRect();
        if (!(__rr.width > 2 && __rr.height > 2)) return false;
        var cs = window.getComputedStyle(el);
        if (!cs) return true;
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
      } catch (e) { return false; }
      return true;
    }

    function onProductScreen() {
      try {
        var p = KEEP.pos();
        if (p && p.mainScreen && p.mainScreen.name) return p.mainScreen.name === 'ProductScreen';
      } catch (e) {}
      return shown(document.querySelector('.product-screen'));
    }

    function typingInField(ev) {
      var el = (ev && ev.target) || document.activeElement;
      if (!el || !el.tagName) return false;
      var tag = el.tagName.toLowerCase();
      if (el.isContentEditable) return true;
      if (tag === 'textarea' || tag === 'select') return true;
      if (tag !== 'input') return false;
      var type = (el.getAttribute('type') || 'text').toLowerCase();
      return type !== 'button' && type !== 'submit' && type !== 'checkbox' && type !== 'radio';
    }

    function popupOpen() {
      var list = document.querySelectorAll('.popup, #posxPcOv, #__posxKeepPanel');
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (!shown(el)) continue;
        if (el.classList && el.classList.contains('popup')) {
          var txt = String(el.innerText || '').trim();
          if (!txt && !el.querySelector('button, .button, input, select, textarea')) continue;
        }
        return true;
      }
      return false;
    }

    /* زرار الشريط. على التل الزرارين دول divs بأيقونة جوّاهم (fa-plus / fa-minus) ومالهمش نص،
       فبنقراهم من الكلاس بتاعهم الأول، وبعدين من الأيقونة، وبعدين من النص كخطة أخيرة. */
    function topBarButton(kind) {
      /* الزرارين بتوع «سلة جديدة» و«حذف السلة» مش لازم يكونوا جوه .pos-topheader في كل
         الثيمات، فبندور عليهم في الصفحة كلها الأول. */
      var byClass = (kind === 'plus')
        ? ['.add-order-button', '.new-order-button', '.order-add',
           '.pos-topheader .add-order-button', '.pos-topheader .new-order-button', '.pos-topheader .order-add']
        : ['.remove-order-button', '.delete-order-button', '.order-remove',
           '.pos-topheader .remove-order-button', '.pos-topheader .delete-order-button', '.pos-topheader .order-remove'];
      var i, el;
      for (i = 0; i < byClass.length; i++) {
        el = document.querySelector(byClass[i]);
        if (el && shown(el)) return el;
      }
      /* الأيقونات جوه الشريط العلوي بس — أي .fa-minus في الصفحة ممكن يكون زرار تاني خالص. */
      var byIcon = (kind === 'plus') ? ['.pos-topheader .fa-plus', '.pos-topheader .fa-plus-circle']
        : ['.pos-topheader .fa-minus', '.pos-topheader .fa-minus-circle'];
      for (i = 0; i < byIcon.length; i++) {
        el = document.querySelector(byIcon[i]);
        if (el && shown(el)) return (el.closest('div, button, a') || el);
      }
      var want = (kind === 'plus') ? PLUS : MINUS;
      var list = document.querySelectorAll('.pos-topheader button, .pos-topheader .button, .pos-topheader a, .pos-topheader div');
      for (i = 0; i < list.length; i++) {
        if (!shown(list[i])) continue;
        var t = String(list[i].innerText || '').replace(/\s+/g, '');
        for (var j = 0; j < want.length; j++) if (t === want[j]) return list[i];
      }
      return null;
    }

    function realPress(el) {
      if (!el) return false;
      var x = 0, y = 0;
      try { var r = el.getBoundingClientRect(); x = Math.round(r.left + r.width / 2); y = Math.round(r.top + r.height / 2); } catch (e) {}
      function mk(type, Ctor, extra) {
        var o = { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, detail: 1 };
        if (extra) { for (var k in extra) { if (extra.hasOwnProperty(k)) o[k] = extra[k]; } }
        try { return new Ctor(type, o); } catch (e) { return null; }
      }
      var seq = [
        ['pointerdown', window.PointerEvent, { buttons: 1, pointerId: 1, isPrimary: true, pointerType: 'mouse' }],
        ['mousedown', window.MouseEvent, { buttons: 1 }],
        ['pointerup', window.PointerEvent, { buttons: 0, pointerId: 1, isPrimary: true, pointerType: 'mouse' }],
        ['mouseup', window.MouseEvent, { buttons: 0 }],
        ['click', window.MouseEvent, { buttons: 0 }]
      ];
      for (var i = 0; i < seq.length; i++) {
        if (!seq[i][1]) continue;
        var ev = mk(seq[i][0], seq[i][1], seq[i][2]);
        if (ev) { try { el.dispatchEvent(ev); } catch (e2) {} }
      }
      return true;
    }

    window.__posxKeepTopDbg = function () {
      var p = topBarButton('plus'), m = topBarButton('minus');
      return {
        plus: p ? (p.tagName + '.' + String(p.className || '')) : null,
        minus: m ? (m.tagName + '.' + String(m.className || '')) : null,
        bar: Array.from(document.querySelectorAll('.pos-topheader button, .pos-topheader a')).map(function (b) {
          return String(b.innerText || '').replace(/\s+/g, '').slice(0, 8);
        }).slice(0, 20)
      };
    };

    var plusKey = null, minusKey = null, minusUpKey = null;

    /* خانة كمية جوه سلة: Delete/Backspace فيها مابيوصلوش للخانة خالص — بيمسحوا صفحة السلة،
       ومابيصفّروش سطر في طلب تاني. */
    function inOrderField(el) {
      try {
        return !!(el && el.tagName === 'INPUT' && el.closest &&
          (el.closest('.orderline') || el.closest('.orderlines') || el.closest('.order-container')));
      } catch (e) { return false; }
    }
    function currentOrder() {
      try { var p = KEEP.pos(); return p && p.get_order ? p.get_order() : null; } catch (e) { return null; }
    }
    /* خطة احتياطية لو الزرار مش في الصفحة: بننادي نفس دالة التيل اللي الزرار بيناديها. */
    function orderButtonComp() {
      try {
        var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
        var found = null;
        (function walk(node, depth) {
          if (!node || found || depth > 60) return;
          var comp = node.component || (node.__owl__ && node.__owl__.component);
          if (comp && (typeof comp._onCreateNewOrder === 'function' || typeof comp._onDeleteOrder === 'function')) { found = comp; return; }
          var ch = node.children || (node.__owl__ && node.__owl__.children) || {};
          Object.keys(ch).forEach(function (k) { walk(ch[k], depth + 1); });
        })(root && (root.__owl__ ? root.__owl__ : root), 0);
        return found;
      } catch (e) { return null; }
    }
    function onPlus(ev) {
      try {
        if (!ev || ev.ctrlKey || ev.altKey || ev.metaKey) return;
        if (!(ev.code === 'Insert' || ev.key === 'Insert' || ev.keyCode === 45)) return;
        if (popupOpen()) return;
        /* Insert ما بيكتبش حاجة في أي خانة، فبيشتغل من أي مكان حتى لو المؤشر في خانة بحث. */
        var b = topBarButton('plus');
        if (b) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          realPress(b);
          return;
        }
        var c = orderButtonComp();
        if (c && typeof c._onCreateNewOrder === 'function') {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          c._onCreateNewOrder();
        }
      } catch (e) {}
    }
    /* Delete = زرار «−» في الشريط العلوي وبس: بيشيل صفحة السلة، مش سطر، ومش كمية، ومش طلب تاني.
       الشروط: شاشة البيع بس (يعني الطلب اللي على الشاشة هو الطلب النشط)، ومفيش نافذة/تأكيد مفتوح،
       والزرار نفسه موجود وظاهر وشغال. مفيش أي نداء لدالة من جوه التيل هنا: بنعمل نفس اللي
       الكاشير بيعمله بإيده، فالتأكيد وتنفيذ الحذف كله بتاع التيل، ومفيش كتابة من عندنا على أي طلب. */
    function onMinus(ev) {
      try {
        if (!ev || ev.ctrlKey || ev.altKey || ev.metaKey) return;
        if (!(ev.code === 'Delete' || ev.key === 'Delete' || ev.keyCode === 46)) return;
        if (ev.repeat) return;                        /* دوسة واحدة = مرة واحدة، مفيش تكرار */
        if (popupOpen()) return;                      /* فيه نافذة مفتوحة: التيل بيتصرف */
        if (!onProductScreen()) return;               /* مش شاشة البيع: مفيش أي لمسة لطلب تاني */
        /* Delete مابيكتبش في أي خانة: لا بيمسح رقم كمية ولا حرف بحث - شغله الوحيد صفحة السلة. */
        if (typingInField(ev) || inOrderField(ev.target)) {
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        }
        /* Delete = حذف السطر المتحدد، زي Backspace. حذف الطلب كله فضل زي ما هو على زرار
           «−» في الشريط العلوي بالماوس. قبل كده كنا بندوس «−» فكان بيحذف الطلب كله. */
        if (KEEP.basketDeleteLine) {
          var gone = false;
          try { gone = KEEP.basketDeleteLine(); } catch (e) { gone = false; }
          if (gone) {
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            return;
          }
        }
        var b = topBarButton('minus');
        if (!b || b.disabled) return;
        if (b.classList && (b.classList.contains('disabled') || b.classList.contains('oe_hidden'))) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        realPress(b);
      } catch (e) {}
    }
    /* التيل عنده NumberBuffer سامع keyup على window، و«Delete» عنده في مفاتيحه: بيفرّغ البافر
       وبيعيد كتابة الناتج على السطر المتحدد — يعني بكمّية صفر. ده اللي كان بيصفّر آخر سطر في
       الفاتورة اللي قبل الفاضية: دوسة Delete كانت بتشيل الصفحة الفاضية (keydown) وبعدين الـkeyup
       بتاعها بيوصل للبافر وبيصفّر السطر اللي بقى متحدد في الفاتورة اللي وراها.
       الحل: دوسة Delete بتاعتنا بنقفلها في الاتنين — مفيش keyup لـDelete بيوصل للبافر على شاشة
       البيع، فمفيش كمية بتتصفّر. اللي جوّه خانة كتابة (كمية سطر) بنسيبه للخانة زي التيل. */
    function onMinusKeyUp(ev) {
      try {
        if (!ev || ev.ctrlKey || ev.altKey || ev.metaKey) return;
        if (!(ev.key === 'Delete' || ev.keyCode === 46)) return;
        if (!onProductScreen()) return;
        var t = ev.target;
        if (t && t.tagName && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
        ev.preventDefault();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        if (ev.stopPropagation) ev.stopPropagation();
      } catch (e) {}
    }
    function startPlus() {
      if (plusKey) return;
      plusKey = onPlus;
      document.addEventListener('keydown', plusKey, true);
    }
    function stopPlus() {
      if (!plusKey) return;
      document.removeEventListener('keydown', plusKey, true);
      plusKey = null;
    }
    function startMinus() {
      if (minusKey) return;
      minusKey = onMinus;
      minusUpKey = onMinusKeyUp;
      document.addEventListener('keydown', minusKey, true);
      document.addEventListener('keyup', minusUpKey, true);
    }
    function stopMinus() {
      if (!minusKey) return;
      document.removeEventListener('keydown', minusKey, true);
      if (minusUpKey) { document.removeEventListener('keyup', minusUpKey, true); minusUpKey = null; }
      minusKey = null;
    }

    KEEP.register({
      name: 'keys.plus',
      group: 'keys',
      label: 'Insert \u2014 \u0632\u0631\u0627\u0631 \u00ab+\u00bb \u0641\u064a \u0627\u0644\u0634\u0631\u064a\u0637 \u0627\u0644\u0639\u0644\u0648\u064a',
      install: startPlus,
      remove: stopPlus
    });
    KEEP.apply('keys.plus');

    /* Delete = زرار «−» بتاع الشريط العلوي، وبيتشغّل من اللوحة زي أي مفتاح تاني.
       شغله: صفحة السلة اللي واقف عليها بس. مابيلمسش أي طلب تاني، ولا أي سطر، ولا أي كمية:
       بنعمل نفس دوسة الماوس على الزرار بتاع التل، والتل هو اللي بيقرر.
       الشروط اللي بتمنع أي أثر على طلب تاني: شاشة البيع بس، مفيش نافذة مفتوحة، مفيش تكرار
       للدوسة، والزرار لازم يكون ظاهر وشغال.
       لسه محتاج تجربة على التل بالخطوات اللي طلبها علاء (فاتورة فيها ٥ أصناف، + لصفحة جديدة،
       Delete، والتأكد إن اللي وراها زي ما هي) قبل ما يتنشر. */
    /* Delete = زرار «−» في الشريط العلوي: بيشيل صفحة السلة اللي واقف عليها بس.
       شروطه: شاشة البيع، مفيش نافذة مفتوحة، دوسة واحدة، والزرار ظاهر وشغال. */
    KEEP.register({
      name: 'keys.minus',
      group: 'keys',
      label: 'Delete — زرار «−»: يشيل صفحة السلة اللي واقف عليها بس',
      install: startMinus,
      remove: stopMinus
    });
    KEEP.apply('keys.minus');
  })();





  /* =====================================================================================
     سطر السلة لما وحدته تتغيّر (بوكس ↔ بيل): الدفعة القديمة بتفضل على السطر، والتيل بيرفضه
     وقت الدفع برسالة «رقم الدفعة الخاص بالمنتج غير صالح»، والسطر بيبقى أحمر.

     المفتاح مقفول: أي سطر بيتغيّر صنفه (تبديل وحدة) بيرجع لصنفه الأول على طول.
     المفتاح مفتوح: التبديل بيمشي، والدفعة تتظبط على الوحدة الجديدة.

     اللي بيعمله: بيراقب سطور السلة. أي سطر صنفه بيتتبع بالدفعات، وفيه دفعة واحدة على الأقل
     مش من دفعات الصنف اللي على السطر دلوقتي، بيحطّ مكانها دفعة صالحة للصنف ده (الأقرب انتهاء
     والأولى بالصرف)، بعدد الدفعات اللي التيل نفسه بيطلبه: واحدة للصنف اللي بيتتبع بالدفعات،
     وبعدد القطع للصنف اللي بيتتبع بالسيريال.

     مابيلمسش سطر سليم، ومابيلمسش صنف مش متتبَّع بدفعات، ومابيغيّرش كمية ولا سعر ولا صنف.

     بيستخدم: مفتاح cart.unit، مجموعة cart.
     لو شلت القسم ده، السطور ترجع تتصرف زي ما التيل بيعملها بنفسه.
     ===================================================================================== */
  (function cartUnit() {
    var busy = false, timer = null, lastTry = {}, seen = {}, allow = false;

    function currentPos() {
      try {
        var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
        var found = null;
        (function walk(node, depth) {
          if (!node || found || depth > 60) return;
          var comp = node.component || (node.__owl__ && node.__owl__.component);
          if (comp && comp.env && comp.env.pos && comp.env.pos.get_order) { found = comp.env.pos; return; }
          var ch = node.children || (node.__owl__ && node.__owl__.children) || {};
          Object.keys(ch).forEach(function (k) { walk(ch[k], depth + 1); });
        })(root && (root.__owl__ ? root.__owl__ : root), 0);
        return found;
      } catch (e) { return null; }
    }
    function lotNames(line) {
      var out = [];
      try { line.pack_lot_lines.forEach(function (x) { if (x && x.lot_name) out.push(String(x.lot_name)); }); } catch (e) {}
      return out;
    }
    function lotsOf(product) {
      var out = [];
      try {
        (product.get_product_lots() || []).forEach(function (l) {
          if (!l || !l.name) return;
          var q = Number(l.quantity);
          if (!(q > 0)) return;
          var ex = 0;
          try { ex = new Date(String(l.expiration_date)).getTime() || 0; } catch (e) { ex = 0; }
          out.push({ name: String(l.name), exp: ex || 1e15 });
        });
      } catch (e) {}
      out.sort(function (a, b) { return a.exp - b.exp; });
      return out;
    }
    function fixLine(line) {
      var product = line && line.product;
      if (!product) return false;
      /* صنف السيريال مابنلمسوش: كل قطعة بمسلسلها، واختيار مسلسل مكان مسلسل غلط.
         اللي بنصلّحه هو صنف الدفعات: سطر عليه دفعة مش بتاعة الصنف اللي عليه دلوقتي،
         أو سطر مفيهوش دفعة خالص (وده اللي بيطلّع الأيقونة الحمرا ويمنع الدفع). */
      if (String(product.tracking || '') !== 'lot') return false;
      var lots = lotsOf(product);
      if (!lots.length) return false;             /* مش عارفين دفعات الصنف: مانلمسش */
      var cur = lotNames(line);
      var known = {};
      for (var i = 0; i < lots.length; i++) known[lots[i].name] = 1;
      var bad = false;
      for (var j = 0; j < cur.length; j++) { if (!known[cur[j]]) { bad = true; break; } }
      var missing = cur.length === 0;
      if (!bad && !missing) return false;         /* السطر سليم: مانلمسش */
      var key = String(product.id) + '|' + (cur.join(',') || 'empty');
      var now = Date.now();
      if (lastTry[key] && now - lastTry[key] < 4000) return false;
      lastTry[key] = now;
      /* دفعة واحدة بس، والأقرب انتهاءً (الأولى بالصرف) — نفس اللي التيل بيعمله لما يخطط الدفعات */
      var pick = [{ lot_name: lots[0].name }];
      try { line.setPackLotLines({ modifiedPackLotLines: {}, newPackLotLines: pick }); }
      catch (e) { return false; }
      return true;
    }
    /* المفتاح مقفول = مفيش تبديل وحدة خالص: أي سطر بيتغيّر صنفه بيرجع لصنفه الأول
       بنفس اللحظة. المفتاح مفتوح = التبديل بيمشي، والدفعة تتظبط على الوحدة الجديدة. */
    function revertLine(line, prevId) {
      try {
        var pos = currentPos();
        var order = pos && pos.get_order ? pos.get_order() : null;
        var prev = pos && pos.db && pos.db.product_by_id ? pos.db.product_by_id[prevId] : null;
        if (!prev || !order) return false;
        line.product = prev;
        try { line.set_unit_price(prev.get_price(order.pricelist, line.get_quantity())); } catch (e) {}
        try { order.recalculate(); } catch (e) {}
        try { order.trigger('change', order); } catch (e) {}
        return true;
      } catch (e) { return false; }
    }
    function sweep() {
      if (busy) return;
      busy = true;
      try {
        var p = currentPos();
        var order = p && p.get_order ? p.get_order() : null;
        var lines = order && order.get_orderlines ? order.get_orderlines() : [];
        var live = {};
        for (var i = 0; i < lines.length; i++) {
          var line = lines[i];
          try {
            var pid = line && line.product && line.product.id;
            if (!pid) continue;
            live[line.id] = 1;
            var was = seen[line.id];
            if (was === undefined) { seen[line.id] = pid; }
            else if (was !== pid) {
              if (allow) {
                seen[line.id] = pid;          /* التبديل مسموح: نسجّل الجديد ونصلّح الدفعة */
              } else {
                if (revertLine(line, was)) continue;   /* اتقفل: نرجّعه زي ما كان */
                seen[line.id] = pid;
              }
            }
            fixLine(line);
          } catch (e) {}
        }
        /* سطور اتشالت من السلة: ننسى أثرها */
        Object.keys(seen).forEach(function (k) { if (!live[k]) delete seen[k]; });
      } catch (e) {} finally { busy = false; }
    }
    /* المراقب بيفضل شغال في الحالتين: لما المفتاح مقفول هو اللي بيرجّع السطر لصنفه الأول،
       ولما مفتوح هو اللي بيصلّح الدفعة. عشان كده التشغيل/الإيقاف بيغيّر `allow` بس. */
    function start() { allow = true; arm(); }
    function stop() { allow = false; }
    /* الحجب المباشر: سهم تبديل الوحدة في التيل هو ArrowRight على السطر المحدد.
       لما المفتاح مقفول بنلغيه في مرحلة capture قبل ما يوصل للتيل، فمفيش تبديل أصلاً. */
    var keyDown = null;
    /* التبديل بيحصل في التل نفسه. إحنا مابنمسكش دفعة السطر القديم ولا بنرجّع أي سطر
       مكانه — ده اللي كان بيخلي التل يرفض الدفعة ويرجّع السطر زي ما كان. بعد التبديل بس
       بنشوف السطر الجديد ونظبّط عليه دفعة من دفعات الصنف الجديد نفسه (fixLine). */
    function onKey(ev) {
      try {
        if (!ev || ev.key !== 'ArrowRight' || ev.ctrlKey || ev.altKey || ev.metaKey) return;
        var t = ev.target;
        if (t && t.tagName && /^(INPUT|TEXTAREA|SELECT)$/.test(String(t.tagName))) return;
        /* مابنلمسش السطر في النص: التل بيشيل السطر ويضيف واحد جديد وبيتحقق من التحديد
           بعد ما يحمّل الصنف. أي تدخّل مننا قبل ما يخلص بيخلي العملية تلغي نفسها —
           وده اللي كان بيخلي السطر ينزل ويرجع من غير ما يتبدّل. قسم التنقل هو اللي
           بيستنى التبديل يخلص وبعدها بيرجّع السطر لمكانه ويظبّط الدفعة. */
      } catch (e) {}
    }
    function arm() {
      if (timer) return;
      timer = setInterval(sweep, 500);
      setTimeout(sweep, 300);
      if (!keyDown) { keyDown = onKey; document.addEventListener('keydown', keyDown, true); }
    }
    window.__posxKeepUnit = function () { return { allow: allow, lines: (function () {
      try { var p = currentPos(); var o = p && p.get_order && p.get_order(); var ls = o && o.get_orderlines ? o.get_orderlines() : [];
        return ls.map(function (l) { return { p: l.product && l.product.id, n: l.product && (l.product.display_name || l.product.name), lots: lotNames(l), tr: l.product && l.product.tracking }; }); } catch (e) { return []; }
    })() }; };

    /* تبديل الوحدة في مكانه: مابنخليش التل يشيل السطر ويضيف واحد جديد (وده اللي بيعمل
       القفزة). بنغيّر صنف السطر نفسه على نفس الكائن، في نفس مكانه في السلة، وبنظبّط
       السعر والدفعة. اللي بيتغيّر على الشاشة: اسم الوحدة وسعرها ورقم الدفعة. السطر
       نفسه مايتحركش ولا يتشالش ولا يرجع. */
    function switchUnitInPlace() {
      try {
        var pos = currentPos() || window.posmodel;
        var order = pos && pos.get_order ? pos.get_order() : null;
        if (!order || !pos.db || !pos.db.product_by_id) { window.__posxWhy = 'no-order'; return false; }
        var line = order.get_selected_orderline ? order.get_selected_orderline() : null;
        if (!line || !line.product) { window.__posxWhy = 'no-line'; return false; }
        /* مكان السطر قبل أي حاجة: لازم يفضل هو هو بعد التبديل */
        var arr0 = order.orderlines || (order.get_orderlines ? order.get_orderlines() : null);
        var idx0 = arr0 ? arr0.indexOf(line) : -1;
        var db = pos.db.product_by_id;
        var cur = line.product;
        var master = (cur.master_variant_id && cur.master_variant_id[0]) ? cur.master_variant_id[0] : cur.id;
        var mp = db[master];
        if (!mp) { window.__posxWhy = 'no-master'; return false; }
        var vs = [];
        try { (mp.non_master_variant_ids || []).forEach(function (id) { vs.push(id); }); } catch (e) { return false; }
        if (!vs.length) { window.__posxWhy = 'no-variants'; return false; }
        var all = [master].concat(vs);
        var at = all.indexOf(cur.id);
        if (at < 0) at = 0;
        var next = db[all[(at + 1) % all.length]];
        if (!next) { window.__posxWhy = 'no-next'; return false; }
        /* السعر: من قائمة أسعار الطلب، زي ما التل بيعمل */
        var price = null;
        try { price = next.get_price(order.pricelist, line.get_quantity()); } catch (e) { price = null; }
        line.product = next;
        if (price != null) { try { line.set_unit_price(price); } catch (e) {} }
        /* الدفعة: لو الصنف الجديد بيتتبع بالدفعات، بنسيب الدفعة لو موجودة في دفعاته، وإلا
           بنحط أول دفعة من دفعاته (الأقرب انتهاءً). */
        try {
          if (String(next.tracking || '') === 'lot') {
            var lots = lotsOf(next);
            var names = lots.map(function (l) { return l.name; });
            var curNames = lotNames(line);
            var okLot = curNames.length && names.indexOf(curNames[0]) >= 0;
            if (!okLot) {
              var pick = names.length ? [{ lot_name: names[0] }] : [];
              line.setPackLotLines({ modifiedPackLotLines: {}, newPackLotLines: pick });
            }
          } else {
            try { line.setPackLotLines({ modifiedPackLotLines: {}, newPackLotLines: [] }); } catch (e) {}
          }
        } catch (e) {}
        try { order.recalculate(); } catch (e) {}
        /* لو التل رتّب السطور تاني (أو شال وأضاف)، بنرجّع السطر لمكانه الأصلي في الموديل
           قبل أي إعادة رسم — عشان الشاشة والموديل يفضلوا متطابقين ومايحصلش نطّ. */
        try {
          if (arr0 && idx0 >= 0 && arr0.indexOf(line) !== idx0) {
            var at = arr0.indexOf(line);
            if (at >= 0) arr0.splice(at, 1);
            arr0.splice(idx0, 0, line);
          }
        } catch (e) {}
        /* السطر لازم يفضل متحدد بعد التبديل: لو التحديد ضاع، Backspace بعد كده مابيلاقيش
           سطر يحذفه، والتل بياخد الدوسة ويعمل حاجة تانية. */
        try { if (order.select_orderline) order.select_orderline(line); } catch (e) {}
        try { line.trigger('change', line); } catch (e) {}
        try { order.trigger('change', order); } catch (e) {}
        /* التل عنده مستمع للسهم على window (بيشتغل قبلنا)، فبعد ما بنغيّر الصنف في مكانه
           بيلاقي التبديل بتاعه هو كمان ويشيل السطر ويضيفه في الآخر في الموديل. بنرجّع ترتيب
           الموديل لمكانه الأصلي بعد ما يخلص، والشاشة أصلًا ما اتحركتش. */
        /* بنراقب ترتيب الموديل لحد 3 ثواني: التل بيعمل تبديله هو كمان (مستمع السهم بتاعه
           على window بيشتغل قبلنا)، وبيشيل السطر ويضيفه في الآخر. كل ما نلاقيه اتحرك بنرجّعه
           لمكانه الأصلي. الشاشة نفسها ما بتتحركش لأننا بنغيّر الصنف في مكانه. */
        var tries2 = 0;
        var fixTimer = setInterval(function () {
          try {
            tries2++;
            var arr = order.orderlines || (order.get_orderlines ? order.get_orderlines() : null);
            if (arr && idx0 >= 0) {
              var at = arr.indexOf(line);
              if (at < 0) {
                for (var i2 = 0; i2 < arr.length; i2++) {
                  if (arr[i2] && arr[i2].product && arr[i2].product.id === next.id) { at = i2; break; }
                }
              }
              /* السطر مش موجود خالص في الطلب (اتحذف): مفيش حاجة نرجّعها، والمراقبة تقف
                 على طول. قبل كده كانت بتفضل شغالة وتلاقي سطر تاني بنفس الصنف وترجّعه
                 لمكان السطر القديم، فالحذف بعد التبديل كان بيبان كأنه تبديل تاني. */
              if (at < 0) { clearInterval(fixTimer); return; }
              if (at >= 0 && at !== idx0) {
                var moved = arr.splice(at, 1)[0];
                arr.splice(idx0, 0, moved);
                try { order.trigger('change', order); } catch (e) {}
              }
            }
          } catch (e) {}
          if (tries2 > 30) clearInterval(fixTimer);
        }, 100);
        window.__posxWhy = (line.product && line.product.id === next.id) ? 'ok' : ('stuck:' + (line.product ? line.product.id : 'null') + '/' + next.id);
        return line.product && line.product.id === next.id;
      } catch (e) { return false; }
    }
    window.__posxKeepSwitchUnit = switchUnitInPlace;

    /* ===== التقاط دالة التبديل بتاعة التل نفسها =====
       التل بيربط مستمع السهم بتاعه على window قبلنا، فمستمعنا بيشتغل بعده دايمًا. الحل إننا
       نستبدل الدالة اللي مستمعهم بيناديها (`_switchSelectedLineVariant`) بنسخة بتغيّر وحدة
       السطر نفسه في مكانه بدل ما تشيله وتضيفه في الآخر. كده مهما كان ترتيب المستمعين،
       الطلب ما بيتغيّرش ترتيبه. */
    var origSwitch = null, patchedProto = null, patchedFn = null;
    function screenComp() {
      try {
        var el = document.querySelector('.product-screen');
        var n = el;
        while (n) {
          if (n.__owl__ && n.__owl__.component) return n.__owl__.component;
          n = n.parentElement;
        }
      } catch (e) {}
      return null;
    }
    function patchSwitch() {
      try {
        /* التل بيربط سهم اليمين على window من شاشة البيع نفسها، وبيتادي دالة على الشاشة
           اسمها `_switchSelectedLineVariant` (شوفناه في assets بتاع التل). بنستبدل الدالة
           دي على الشاشة، فأي دوسة سهم بتيجي من التل بتتنفّذ عندنا في المكان. */
        var comp = screenComp();
        if (!comp) return false;
        var proto = Object.getPrototypeOf(comp), guard = 0;
        while (proto && guard++ < 8) {
          if (Object.prototype.hasOwnProperty.call(proto, '_switchSelectedLineVariant')) {
            if (patchedProto === proto && proto._switchSelectedLineVariant === patchedFn) return true;
            origSwitch = proto._switchSelectedLineVariant;
            patchedProto = proto;
            patchedFn = function () {
              if (allow) {
                try { if (switchUnitInPlace()) return; } catch (e) {}
              }
              return origSwitch.apply(this, arguments);
            };
            proto._switchSelectedLineVariant = patchedFn;
            return true;
          }
          proto = Object.getPrototypeOf(proto);
        }
        return false;
      } catch (e) { return false; }
    }
    function unpatchSwitch() {
      try {
        if (patchedProto && patchedFn && patchedProto._switchSelectedLineVariant === patchedFn) {
          patchedProto._switchSelectedLineVariant = origSwitch;
        }
      } catch (e) {}
      patchedProto = null; patchedFn = null;
    }
    window.__posxKeepPatchSwitch = patchSwitch;
    patchSwitch();
    setInterval(function () { try { if (allow) patchSwitch(); } catch (e) {} }, 2000);

    /* ===== شبكة أمان على الطلب نفسه =====
       مستمع السهم بتاع التل بيشيل السطر ويضيف سطر جديد. بنمسك الدالتين دول على كائن الطلب
       وقت التبديل بس: لو التل حاول يشيل السطر اللي بنبدّله، بنغيّر وحدته في مكانه ونرجّع
       من غير حذف، وأي إضافة جاية من نفس التبديل بنبلعها. بره وقت التبديل مفيش أي تدخّل. */
    var guardOrder = null, guardUntil = 0, guardDid = false, guardLine = null;
    function guardOn() { return guardOrder && Date.now() < guardUntil; }
    function installGuard(order) {
      try {
        if (!order || order.__posxKeepGuard) return;
        order.__posxKeepGuard = true;
        /* دالة التل بتبدّل الوحدة كده: بتشيل السطر (remove_orderline) وبعدين بتضيف سطر جديد
           (add_product) بنفس الصنف الجديد. بنمسك الدالتين وقت التبديل بس:
           - الشيل: بنغيّر وحدة السطر في مكانه ونرجّع من غير حذف.
           - الإضافة اللي بعديه: بنبلعها ونرجّع السطر اللي عدّلناه. */
        var r0 = order.remove_orderline, a0 = order.add_product;
        order.remove_orderline = function (line) {
          try {
            window.__posxKeepHits = (window.__posxKeepHits || 0) + 1;
            window.__posxLastRemove = line && line.product ? line.product.display_name.slice(0, 12) : 'none';
            window.__posxGuardLineName = guardLine && guardLine.product ? guardLine.product.display_name.slice(0, 12) : 'none';
            window.__posxSame = (line === guardLine);
            /* بنقارن بالسطر اللي اتحدد وقت دوسة السهم — التل بيلغي التحديد قبل ما يشيل،
               فالمقارنة بالتحديد الحالي كانت بتفشل. */
            /* التل بيشيل كائن سطر مختلف عن اللي اتحدد (نفس الصنف بالظبط، كائن تاني)،
               فالمقارنة بالهوية مش بتنفع — بنقارن بالصنف. */
            /* بنعمل التبديل إحنا في مكانه على نفس السطر، وبنحافظ على الدفعة اللي على السطر.
               التل لما بيعمل تبديله هو بيفتح بوباب اختيار الدفعة على الأصناف المتتبَّعة —
               والبوباب ده هو اللي كان بيمنع Backspace إنه يوصل للسطر. مسارنا مابيفتحش بوباب. */
            if (guardOn() && line && line.product && guardLine && guardLine.product && line.product.id === guardLine.product.id) {
              if (switchUnitInPlace()) { guardDid = true; window.__posxKeepOk = (window.__posxKeepOk || 0) + 1; return; }
            }
          } catch (e) {}
          return r0.apply(this, arguments);
        };
        order.add_product = function (product, opts) {
          try {
            if (guardOn() && guardDid) {
              var sel = order.get_selected_orderline ? order.get_selected_orderline() : null;
              if (sel && product && sel.product && sel.product.id === product.id) {
                guardDid = false;
                return sel;
              }
            }
          } catch (e) {}
          return a0.apply(this, arguments);
        };
      } catch (e) {}
    }
    function armGuard() {
      try {
        var pos = currentPos() || window.posmodel;
        var order = pos && pos.get_order ? pos.get_order() : null;
        if (!order) return;
        installGuard(order);
        guardLine = order.get_selected_orderline ? order.get_selected_orderline() : null;
        guardOrder = order;
        guardUntil = Date.now() + 20000;
      } catch (e) {}
    }
    window.__posxKeepArmGuard = armGuard;
    /* بنفصل حماية التبديل قبل أي حذف: من غير كده الحماية بتفتكر إن الشيل ده هو تبديل
       وحدة، فبترجّع السطر لوحدته القديمة بدل ما يتشال. */
    window.__posxKeepDisarm = function () { guardUntil = 0; guardLine = null; guardDid = false; };
    window.__posxKeepDbg = function () { return {allow: !!allow, on: guardOn(), hasLine: !!guardLine, until: guardUntil - Date.now()}; };

    /* مستمع على window في مرحلة الالتقاط: ده أول مكان بيوصل له الحدث قبل أي مستمع على
       document — بما فيهم مستمع السهم بتاع التل نفسه. لما نعمل التبديل في مكانه بنقفل
       الحدث هنا، فالتل مايشوفهوش خالص ومايشيلش السطر ولا يضيفه في الآخر. */
    var unitCap = null;
    function onUnitCapture(ev) {
      try {
        /* التل بيستدعي دالة التبديل بتاعته بشكل غير متزامن، فمستمعنا بيوصل قبل التنفيذ
           الفعلي. هنا بنسلّح الحماية بس، من غير ما نلمس الحدث. */
        if (!allow || !ev || ev.key !== 'ArrowRight') return;
        var t0 = ev.target;
        if (t0 && t0.tagName && /^(INPUT|TEXTAREA|SELECT)$/.test(String(t0.tagName)) && String(t0.value || '').trim()) return;
        if (!document.querySelector('.product-screen')) return;
        armGuard();
        /* بنسجّل مكان السطر وصنفه قبل التبديل، وبعد ما التل يخلص بنرجّع السطر الجديد
           لنفس المكان في نفس الدفعة اللي اتغيّر فيها — الشاشة مش بتترسم في اللحظة دي،
           فمفيش قفزة، والسطر بيفضل سليم عند التل. */
        try {
          var p3 = currentPos() || window.posmodel;
          var o3 = p3 && p3.get_order ? p3.get_order() : null;
          var l3 = o3 && o3.get_selected_orderline ? o3.get_selected_orderline() : null;
          if (o3 && l3) {
            var idx3 = o3.orderlines.indexOf(l3);
            var pid3 = l3.product && l3.product.id;
            /* أصناف الوحدة التانية لنفس المنتج بس — عشان مانلمسش سطر تاني بالغلط */
            var fam3 = [pid3];
            try {
              var master3 = (l3.product.master_variant_id && l3.product.master_variant_id[0]) || pid3;
              fam3.push(master3);
              var mp3 = p3.db.product_by_id[master3];
              (mp3 && mp3.non_master_variant_ids || []).forEach(function (x) { fam3.push(x); });
            } catch (e) {}
            var n3 = 0;
            var t3 = setInterval(function () {
              try {
                n3++;
                var a3 = o3.orderlines;
                if (a3 && idx3 >= 0) {
                  var moved3 = null;
                  for (var j3 = 0; j3 < a3.length; j3++) {
                    if (j3 === idx3) continue;
                    var pp3 = a3[j3] && a3[j3].product;
                    if (pp3 && fam3.indexOf(pp3.id) >= 0 && pp3.id !== pid3) { moved3 = a3[j3]; break; }
                  }
                  if (moved3 && a3.indexOf(moved3) !== idx3) {
                    var at3 = a3.indexOf(moved3);
                    a3.splice(at3, 1);
                    a3.splice(idx3, 0, moved3);
                    try { o3.trigger('change', o3); } catch (e) {}
                    clearInterval(t3);
                  }
                }
              } catch (e) {}
              if (n3 > 60) clearInterval(t3);
            }, 50);
          }
        } catch (e) {}
        return;
        if (false) return;
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        var t = ev.target;
        if (t && t.tagName && /^(INPUT|TEXTAREA|SELECT)$/.test(String(t.tagName))) {
          if (String(t.value || '').trim()) return;      /* فيه كتابة في الخانة: سيبها للمتصفح */
        }
        var ps = document.querySelector('.product-screen');
        if (!ps || ps.getBoundingClientRect().width < 10) return;
        var pops = document.querySelectorAll('.popup');
        for (var i = 0; i < pops.length; i++) {
          var pr = pops[i].getBoundingClientRect();
          if (pr.width > 4 && pr.height > 4) return;      /* نافذة مفتوحة: مش شغلنا */
        }
        /* بنجهّز الرجوع قبل أي حاجة: لو التل مستمع السهم بتاعه اتسجل قبلنا على window
           (وده اللي بيحصل فعلًا) فهو بيشيل السطر ويضيفه في الآخر، وبنرجّع ترتيب الموديل
           لمكانه الأصلي بعد ما يخلص. الشاشة مش بتتحرك لأن الرسم مش بيحصل في اللحظة دي. */
        try {
          var pos2 = currentPos();
          var o2 = pos2 && pos2.get_order ? pos2.get_order() : null;
          var l2 = o2 && o2.get_selected_orderline ? o2.get_selected_orderline() : null;
          var arr2 = o2 ? o2.orderlines : null;
          if (l2 && arr2) {
            var idx2 = arr2.indexOf(l2);
            var pid2 = l2.product && l2.product.id;
            if (idx2 >= 0) {
              var n2 = 0;
              var t2 = setInterval(function () {
                try {
                  n2++;
                  var a = o2.orderlines || (o2.get_orderlines ? o2.get_orderlines() : null);
                  if (a) {
                    var at2 = a.indexOf(l2);
                    if (at2 < 0 && pid2 != null) {
                      for (var j2 = 0; j2 < a.length; j2++) {
                        if (a[j2] && a[j2].product && a[j2].product.id !== pid2) continue;
                        var nm2 = a[j2].product.display_name;
                        if (nm2 === l2.product.display_name) { at2 = j2; break; }
                      }
                    }
                    if (at2 >= 0 && at2 !== idx2) {
                      var mv2 = a.splice(at2, 1)[0];
                      a.splice(idx2, 0, mv2);
                      try { o2.trigger('change', o2); } catch (e) {}
                    }
                  }
                } catch (e) {}
                if (n2 > 40) clearInterval(t2);
              }, 100);
            }
          }
        } catch (e) {}
        armGuard();
        if (switchUnitInPlace()) {
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        }
      } catch (e) {}
    }
    function armCapture() {
      if (unitCap) return;
      unitCap = onUnitCapture;
      window.addEventListener('keydown', unitCap, true);
    }
    armCapture();

    KEEP.register({
      name: 'cart.unit',
      group: 'cart',
      label: '\u062a\u0628\u062f\u064a\u0644 \u0648\u062d\u062f\u0629 \u0627\u0644\u0633\u0637\u0631 (\u0628\u0648\u0643\u0633/\u0628\u064a\u0644): \u0645\u0642\u0641\u0648\u0644 = \u0645\u0641\u064a\u0634 \u062a\u0628\u062f\u064a\u0644 \u062e\u0627\u0644\u0635\u060c \u0645\u0641\u062a\u0648\u062d = \u0627\u0644\u062a\u0628\u062f\u064a\u0644 \u0634\u063a\u0627\u0644 \u0648\u0627\u0644\u062f\u0641\u0639\u0629 \u0645\u0638\u0628\u0648\u0637\u0629',
      install: start,
      remove: stop
    });
    KEEP.apply('cart.unit');
    arm();
  })();


  /* =====================================================================================
     تثبيت صندوق الإجماليات فوق سطور السلة.

     على شاشته: الإجمالي / الخصم العالمي / إجمالي المتجات / إجمالي الكمية بيفضلوا واقفين
     تحت عمود السلة، وسطور الأصناف هي اللي بتتمرر تحتهم. قبل كده الصندوق كان بيتحرك مع
     السطور، فلو السلة طويلة الإجمالي يطلع بره الشاشة.

     إزاي: عمود السلة بقى flex بالطول قد الشاشة، سطور الأصناف هي الجزء اللي بياخد المساحة
     الباقية وبيتمرر، وصندوق الإجماليات عنصر ثابت في الآخر مابيتحركش.
     المقاس على شاشة البيع: الإجمالي كان عند 683 (تحت الشاشة) وبقى 470 ثابت في التلات
     حالات (أول السلة / نصها / آخرها).

     المقصود شاشة البيع بس (product-screen)، شاشة الاسترداد والتاريخ مالهمش علاقة.
     بيستخدم: مفتاحه cart.totals، مجموعة cart.
     ===================================================================================== */
  (function cartTotalsPin() {
    var CSS_ID = '__posxKeepTotalsCss';
    function css() {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.textContent = ''
        + '.pos .product-screen .order-container{overflow:hidden !important;}'
        + '.pos .product-screen .order-container .order{display:flex !important;flex-direction:column !important;height:100% !important;min-height:0 !important;overflow:hidden !important;}'
        + '.pos .product-screen .order-container .order > .orderlines{flex:1 1 auto !important;min-height:0 !important;overflow-y:auto !important;}'
        + '.pos .product-screen .order-container .order > .summary{flex:0 0 auto !important;}';
      (document.head || document.documentElement).appendChild(st);
    }
    function cssOff() {
      var st = document.getElementById(CSS_ID);
      if (st && st.parentNode) st.parentNode.removeChild(st);
    }
    KEEP.register({
      name: 'cart.totals',
      group: 'cart',
      label: 'تثبيت صندوق الإجماليات فوق السلة: يفضل واقف تحت وسطور الأصناف هي اللي بتتمرر',
      install: css,
      remove: cssOff
    });
    KEEP.apply('cart.totals');
  })();

  /* =====================================================================================
     الإجمالي مع الخصم: لما يكون فيه خصم على الطلب، صندوق الإجمالي بيفضل بنفس مقاسه بالظبط،
     وبينكتب فيه السعر قبل الخصم مشطوب ورمادي، وجنبه الإجمالي بعد الخصم بالأخضر. مفيش أي خصم
     = الصندوق زي ما هو بالحرف. الأرقام من التل نفسه: الإجمالي بعد الخصم + قيمة الخصم.
     المفتاح: cart.disc_total.
     ===================================================================================== */
  (function discountTotal() {
    var on = false, obs = null, timer = null;

    function money(n) {
      try {
        var v = Number(n || 0);
        var parts = v.toFixed(2).split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return parts.join('.');
      } catch (e) { return '0.00'; }
    }
    function orderFor() {
      try {
        var scr = document.querySelector('.ticket-screen.refund_order_screen');
        if (scr && KEEP.refundCartOrder) {
          var ro = KEEP.refundCartOrder();
          if (ro && ro.get_orderlines) return ro;
        }
      } catch (e) {}
      try {
        var p = KEEP.pos && KEEP.pos();
        return p && p.get_order ? p.get_order() : null;
      } catch (e) { return null; }
    }
    function paint() {
      if (!on) return;
      try {
        var boxes = document.querySelectorAll('.entry.total');
        if (!boxes.length) return;
        var o = orderFor();
        if (!o || typeof o.get_total_with_tax !== 'function') return;
        var after = Number(o.get_total_with_tax() || 0);
        var disc = (typeof o.get_total_discount === 'function') ? Number(o.get_total_discount() || 0) : 0;
        var before = Math.round((after + disc) * 100) / 100;
        for (var i = 0; i < boxes.length; i++) {
          var box = boxes[i];
          var val = box.querySelector('span.value');
          if (!val) continue;
          if (!(disc > 0)) {
            if (val.getAttribute('data-posx-disc') === '1') {
              val.removeAttribute('data-posx-disc');
              val.textContent = money(after) + ' EGP';
            }
            continue;
          }
          if (val.getAttribute('data-posx-disc') === '1' && val.getAttribute('data-posx-a') === String(after)) continue;
          val.setAttribute('data-posx-disc', '1');
          val.setAttribute('data-posx-a', String(after));
          val.innerHTML =
            '<span style="color:#8a8a8a;text-decoration:line-through;font-weight:400">' + money(before) + '</span>' +
            '<span style="color:#1e8e5a;font-weight:800;margin:0 4px">' + money(after) + '</span>' +
            '<span style="font-size:11px;color:#1e8e5a">EGP</span>';
        }
      } catch (e) {}
    }
    function start() {
      on = true;
      paint();
      if (!obs && window.MutationObserver) {
        obs = new MutationObserver(function () { try { paint(); } catch (e) {} });
        try { obs.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
      }
      if (!timer) timer = setInterval(function () { try { paint(); } catch (e) {} }, 600);
    }
    function stop() {
      on = false;
      if (obs) { try { obs.disconnect(); } catch (e) {} obs = null; }
      if (timer) { clearInterval(timer); timer = null; }
      try {
        var boxes = document.querySelectorAll('.entry.total span.value[data-posx-disc="1"]');
        for (var i = 0; i < boxes.length; i++) {
          boxes[i].removeAttribute('data-posx-disc');
          boxes[i].removeAttribute('data-posx-a');
        }
      } catch (e) {}
    }

    KEEP.register({
      name: 'cart.disc_total',
      group: 'cart',
      label: '\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a \u0645\u0639 \u0627\u0644\u062e\u0635\u0645: \u0627\u0644\u0633\u0639\u0631 \u0642\u0628\u0644 \u0627\u0644\u062e\u0635\u0645 \u0645\u0634\u0637\u0648\u0628 \u0648\u0627\u0644\u0623\u062e\u064a\u0631 \u0628\u0639\u062f\u0647 \u0628\u0627\u0644\u0623\u062e\u0636\u0631 (\u0646\u0641\u0633 \u062d\u062c\u0645 \u0627\u0644\u0635\u0646\u062f\u0648\u0642)',
      install: start,
      remove: stop
    });
    KEEP.apply('cart.disc_total');
  })();

  /* =====================================================================================
     أزرق التل: ممنوع في أي مكان الكاشير مش واقف فيه.

     التل بيسيب أزرق بتاعه (rgb(230,247,255) في قائمة الفواتير، وrgb(211,231,243) على سطر
     السلة المختار) على المكان اللي الكاشير سابه: صف الفاتورة يفضل ملوّن وهو في السلة، وسطر
     السلة يفضل ملوّن وهو في القائمة. القسم ده بيشيل أزرق التل من كل صف في القائمة وفي السلة
     إلا المكان اللي هو واقف عليه بالظبط، وبيسيبه هو أزرق واحد بس: أزرق الإطار بتاعنا.
     المفتاح: frame.no_till_blue.
     ===================================================================================== */
  (function noTillBlue() {
    var on = false, obs = null, timer = null;
    var CSS_ID = 'posx-noblue-css';

    function ensureCss() {
      try {
        if (document.getElementById(CSS_ID)) return;
        var st = document.createElement('style');
        st.id = CSS_ID;
        /* سطور السلة: أزرق التل بيتشال من أي سطر مش عليه إطارنا (الملء والحدود والظل). */
        var css = '';
        /* سطور السلة: أزرق التل بيتشال من أي سطر مش عليه إطارنا (الملء والحدود والظل).
           قاعدة التل نفسها: .pos .order .orderline.selected { background: rgb(211,231,243) !important }
           فلازم أولوية أعلى منها، وإلا الأزرق بيفضل. */
        css += '.pos .order .orderline.selected:not([data-posx-frame="1"]),' +
               '.pos .order .orderline:not([data-posx-frame="1"]),' +
               '.order-container .orderline:not([data-posx-frame="1"]),' +
               '.orderlines .orderline:not([data-posx-frame="1"]){' +
               'background:#ebebeb !important;background-color:#ebebeb !important;' +
               'background-image:none !important;border-color:#ebebeb !important;' +
               'box-shadow:none !important;}';
        /* صفوف قائمة الفواتير: كلها أبيض/رمادي التبديل بتاع التل، مفيش أزرق خالص.
           التل بيرسم الأزرق بقاعدة .pos .refund_order_screen .rightpane .orders .order-table
           tbody .highlight_focus (أولوية عالية)، و.border-table tr.highlight — بنغلبهم بالأولوية. */
        css += '.pos .refund_order_screen .rightpane .orders .order-table tbody tr:not(.posx-refund-sel){' +
               'background:#fff !important;background-color:#fff !important;' +
               'background-image:none !important;box-shadow:none !important;}';
        css += '.pos .refund_order_screen .rightpane .orders .order-table tbody tr:not(.posx-refund-sel):nth-child(even){' +
               'background:#e5e5e5 !important;background-color:#e5e5e5 !important;}';
        /* الصف اللي هو واقف عليه في القائمة: أزرق الإطار بتاعنا بالظبط (نفس ملء السلة). */
        css += 'html[data-posx-rx-inlist="1"] .pos .refund_order_screen .rightpane .orders .order-table tbody tr.highlight_focus,' +
               '.pos .refund_order_screen .rightpane .orders .order-table tbody tr.posx-refund-sel{' +
               'background:#d3e7f3 !important;background-color:#d3e7f3 !important;' +
               'background-image:none !important;' +
               'outline:2px solid #2b7cd3 !important;outline-offset:-2px !important;}';
        st.textContent = css;
        (document.head || document.documentElement).appendChild(st);
      } catch (e) {}
    }
    /* الحالة: هو في القائمة ولا في السلة؟ ده اللي بيحدد مين ياخد الأزرق. */
    function tick() {
      if (!on) return;
      ensureCss();
      try {
        var scr = document.querySelector('.ticket-screen.refund_order_screen');
        var vis = false;
        try { vis = !!(scr && scr.getBoundingClientRect().height > 10); } catch (e) { vis = false; }
        var inList = false;
        try { inList = !!(KEEP.refundInList && KEEP.refundInList()); } catch (e) {}
        var root = document.documentElement;
        if (vis && inList) {
          if (root.getAttribute('data-posx-rx-inlist') !== '1') root.setAttribute('data-posx-rx-inlist', '1');
        } else if (root.getAttribute('data-posx-rx-inlist')) {
          root.removeAttribute('data-posx-rx-inlist');
        }
      } catch (e) {}
    }
    function start() {
      on = true;
      tick();
      if (!obs && window.MutationObserver) {
        obs = new MutationObserver(function () { try { tick(); } catch (e) {} });
        try { obs.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
      }
      if (!timer) timer = setInterval(function () { try { tick(); } catch (e) {} }, 400);
    }
    function stop() {
      on = false;
      if (obs) { try { obs.disconnect(); } catch (e) {} obs = null; }
      if (timer) { clearInterval(timer); timer = null; }
      try { var st = document.getElementById(CSS_ID); if (st && st.parentNode) st.parentNode.removeChild(st); } catch (e) {}
      try { document.documentElement.removeAttribute('data-posx-rx-inlist'); } catch (e) {}
    }

    KEEP.register({
      name: 'frame.no_till_blue',
      group: 'cart',
      label: '\u0645\u0641\u064a\u0634 \u0623\u0632\u0631\u0642 \u0628\u062a\u0627\u0639 \u0627\u0644\u062a\u0644 \u0628\u0631\u0647 \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0644\u064a \u0648\u0627\u0642\u0641 \u0641\u064a\u0647 (\u0642\u0627\u0626\u0645\u0629 \u0648\u0633\u0644\u0629\u060c \u0628\u064a\u0639 \u0648\u0645\u0631\u062a\u062c\u0639)',
      install: start,
      remove: stop
    });
    KEEP.apply('frame.no_till_blue');
  })();

  /* =====================================================================================
     بحث العملاء: الاسم زي ما هو مكتوب، بالأرقام اللي جواه، والنتيجة اللي هو بيدوّر عليها
     تطلع الأول.

     بحث التل نفسه (pos.db.search_partner) بيلف على كل العملاء بترتيب معكوس وبوقف عند 100
     نتيجة، فالعميل اللي اسمه «11 تامين صحي» بيتحط ورا مئات الأرقام اللي فيها 11 ومش بيوصل
     للشاشة أصلاً. القسم ده بيحط بحثنا مكانه: بيجمّع كل اللي فيه «11» في الاسم أو التليفون،
     وبيرتّب: الاسم اللي بيبدأ بالكلام الأول، بعده الاسم اللي فيه الكلمة، بعده الاسم اللي فيه
     الأرقام في النص، وفي الآخر التليفون. وبيعيد ترتيب الصفوف اللي التل رسمها بنفس الترتيب،
     فالصفوف بتظهر في القائمة نفسها — مفيش صندوق نتايج تاني.
     والأسهم: تحت/فوق بيمشوا على عميل واحد واحد بإطارنا، وإنتر بيختار اللي واقف عليه.
     المفتاح: partner.search.
     ===================================================================================== */
  (function partnerSearch() {
    var on = false, obs = null, timer = null, keyFn = null, inputFn = null, origSearch = null, origDb = null, reTimer = null;
    var CSS_ID = 'posx-partner-css';
    var FRAME_BLUE = '#d3e7f3', FRAME_LINE = '#2b7cd3';

    function screenEl() {
      try {
        var s = document.querySelector('.partnerlist-screen');
        if (!s) return null;
        var r = s.getBoundingClientRect();
        return r.height > 10 ? s : null;
      } catch (e) { return null; }
    }
    function searchInput() {
      var s = screenEl();
      if (!s) return null;
      var ins = s.querySelectorAll('input');
      for (var i = 0; i < ins.length; i++) {
        var ph = String(ins[i].placeholder || '');
        if (ph.indexOf('\u0627\u0644\u0639\u0645\u0644\u0627\u0621') > -1) return ins[i];
      }
      return null;
    }
    function rows() {
      var s = screenEl();
      if (!s) return [];
      var all = s.querySelectorAll('.partner-list tr.partner-line');
      var out = [];
      for (var i = 0; i < all.length; i++) {
        try { if (all[i].getBoundingClientRect().height > 4) out.push(all[i]); } catch (e) {}
      }
      return out;
    }
    function unaccent(x) {
      try { if (window.utils && window.utils.unaccent) return window.utils.unaccent(x); } catch (e) {}
      return String(x || '');
    }
    /* فهرس جاهز مرة واحدة، ونفس ترتيب البحث الخارجي بالظبط: كود العميل بالظبط، الأكواد
       اللي بتبدأ بالكلام، الاسم (بيبدأ / الكلمة / في نصه)، والتليفون في الآخر. */
    var cache = null, cacheN = 0;
    function index() {
      try {
        var pos = KEEP.pos && KEEP.pos();
        var db = pos && pos.db;
        if (!db) return null;
        var byId = db.partner_by_id || {}, n = 0, k;
        for (k in byId) n++;
        if (cache && cacheN === n) return cache;
        var arr = [];
        for (k in byId) {
          var pt = byId[k];
          if (!pt || !pt.name) continue;
          var ph = '', rf = '';
          try { ph = [pt.phone, pt.mobile, pt.vat].filter(Boolean).join(' ').toLowerCase(); } catch (e) {}
          var bc = 0;
          try { if (pt.barcode) bc = 1; } catch (e) {}
          try { rf = String(pt.barcode || pt.customer_code || pt.ref || '').toLowerCase(); } catch (e) {}
          arr.push({ pt: pt, ln: unaccent(String(pt.name).toLowerCase()).trim(), ph: unaccent(ph), rf: unaccent(rf), bc: bc });
        }
        cache = arr; cacheN = n;
        return arr;
      } catch (e) { return null; }
    }
    var memoQ = null, memoArr = null, memoRes = null;
    function ranked(query) {
      var db = (KEEP.pos && KEEP.pos() || {}).db;
      if (!db) return [];
      var q = unaccent(String(query || '').trim().toLowerCase());
      if (!q) return [];
      var lim = Number(db.limit || 100) || 100;
      var arr = index();
      if (!arr) return [];
      /* لازم نسخة جديدة كل مرة: التل بيرتّب المصفوفة اللي بترجعله أبجديًا في مكانها
         (res.sort داخل get partners)، ولو رجّعنا نفس المصفوفة المحفوظة هيتلغى ترتيبنا. */
      if (memoQ === q && memoArr === arr && memoRes) return memoRes.slice();
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        var e = arr[i], r = -1, ex = 1;
        if (e.rf && e.rf === q) { r = 0; ex = 0; }
        else if (e.rf && e.rf.indexOf(q) === 0) { r = 0; ex = 1; }
        else if (e.ln.indexOf(q) === 0) { r = 1; ex = 0; }
        else if (e.ln.indexOf(' ' + q) > -1) { r = 2; ex = 0; }
        else if (e.ln.indexOf(q) > -1) { r = 3; ex = 0; }
        else if (e.ph.indexOf(q) > -1) { r = 4; ex = 0; }
        else if (e.rf && e.rf.indexOf(q) > -1) { r = 5; ex = 0; }
        if (r < 0) continue;
        out.push({ r: r, ex: ex, n: e.ln, ne: e.ln ? 1 : 0, bc: e.bc || 0, pt: e.pt });
      }
      out.sort(function (a, b) { return a.r - b.r || a.ex - b.ex || b.bc - a.bc || b.ne - a.ne || (a.n < b.n ? -1 : a.n > b.n ? 1 : 0); });
      memoQ = q; memoArr = arr; memoRes = out.slice(0, lim).map(function (x) { return x.pt; });
      return memoRes;
    }
    /* بحثنا مكان بحث التل: نفس التوقيع، نفس اللي التل بينادي عليه. */
    function patchDb() {
      try {
        var pos = KEEP.pos && KEEP.pos();
        var db = pos && pos.db;
        if (!db || db.__posxPartnerPatched) return;
        origDb = db;
        origSearch = db.search_partner;
        db.search_partner = function (query) {
          try {
            var q = String(query || '').trim();
            if (!q) return origSearch.apply(db, arguments);
            var res = ranked(q);
            if (!res.length) return origSearch.apply(db, arguments);
            return res;
          } catch (e) {
            try { return origSearch.apply(db, arguments); } catch (e2) { return []; }
          }
        };
        db.__posxPartnerPatched = true;
      } catch (e) {}
    }
    function unpatchDb() {
      try {
        if (origDb && origSearch && origDb.__posxPartnerPatched) {
          origDb.search_partner = origSearch;
          origDb.__posxPartnerPatched = false;
        }
      } catch (e) {}
      origDb = null; origSearch = null;
    }
    function css() {
      try {
        if (document.getElementById(CSS_ID)) return;
        var st = document.createElement('style');
        st.id = CSS_ID;
        st.textContent =
          '.partnerlist-screen .partner-list tr.partner-line[data-posx-frame="1"]{' +
          'background:' + FRAME_BLUE + ' !important;background-color:' + FRAME_BLUE + ' !important;' +
          'background-image:none !important;outline:2px solid ' + FRAME_LINE + ' !important;' +
          'outline-offset:-2px !important;}' +
          '.partnerlist-screen .partner-list tr.partner-line:not([data-posx-frame="1"]){' +
          'background:#fff !important;background-color:#fff !important;' +
          'background-image:none !important;box-shadow:none !important;}';
        (document.head || document.documentElement).appendChild(st);
      } catch (e) {}
    }
    /* الصفوف اللي التل رسمها بتترتّب بنفس ترتيب بحثنا، فالمطلوب يطلع فوق.
       التل نفسه بيرتّب نتيجة البحث أبجديًا بالاسم (localeCompare) قبل ما يرسمها، فالترتيب
       بتاعنا بيتبني على الشاشة بعد كل رسم — والمراقب تحت هو اللي بيعيد الترتيب في نفس
       اللحظة اللي التل بيرسم فيها، قبل ما العين تشوف حاجة. */
    var ordering = false;
    function reorder() {
      try {
        if (ordering) return;
        var inp = searchInput();
        if (!inp) return;
        var q = String(inp.value || '').trim();
        var rs = rows();
        if (!rs.length) return;
        if (!q) return;
        var res = ranked(q);
        if (!res.length) return;
        var byId = {};
        for (var i = 0; i < rs.length; i++) byId[String(rs[i].getAttribute('data-id'))] = rs[i];
        var want = [], used = {};
        for (var j = 0; j < res.length; j++) {
          var row = byId[String(res[j].id)];
          if (row && !used[String(res[j].id)]) { used[String(res[j].id)] = 1; want.push(row); }
        }
        if (!want.length) return;
        var parent = rs[0].parentNode;
        if (!parent) return;
        /* لو اللي على الشاشة هو ترتيبنا بالفعل، مفيش أي لمسة للصفحة. */
        var same = parent.children.length >= want.length;
        if (same) {
          for (var m = 0; m < want.length; m++) if (parent.children[m] !== want[m]) { same = false; break; }
        }
        if (same) return;
        var framed = parent.querySelector('tr.partner-line[data-posx-frame="1"]');
        ordering = true;
        try {
          var frag = document.createDocumentFragment();
          for (var n = 0; n < want.length; n++) frag.appendChild(want[n]);
          parent.insertBefore(frag, parent.firstChild);
        } finally { ordering = false; }
        if (framed) {
          var now = rows(), at = -1;
          for (var z = 0; z < now.length; z++) if (now[z] === framed) { at = z; break; }
          if (at >= 0) paint(at); else idx = -1;
        }
      } catch (e) {}
    }
    /* التل بيرسم القايمة من جديد مع كل حرف (render كامل)، فالترتيب لازم يتعاد بعد كل رسم.
       المراقب بيسمع على القايمة بس (مش الصفحة كلها) وبيعيد الترتيب مرة واحدة في أول فريم. */
    var raf = 0;
    function relevant(muts) {
      try {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i], t = m.target;
          if (t && t.nodeType === 1 && t.closest && t.closest('.partner-list')) return true;
          var nodes = m.addedNodes || [], j;
          for (j = 0; j < nodes.length; j++) {
            var nd = nodes[j];
            if (!nd || nd.nodeType !== 1) continue;
            if (String(nd.className || '').indexOf('partner-list') > -1) return true;
            if (nd.querySelector && nd.querySelector('.partner-list')) return true;
          }
        }
      } catch (e) {}
      return false;
    }
    /* التل بيستبدل شاشة العملاء كلها مع كل حرف، فالمراقب لازم يكون على الصفحة نفسها
       (مش على عنصر الشاشة اللي بيتشال) وبيصفّي على تغييرات قايمة العملاء بس. */
    function watch() {
      try {
        if (obs || !on) return;
        obs = new MutationObserver(function (muts) {
          if (!on || ordering) return;
          if (!screenEl()) return;
          if (!relevant(muts)) return;
          /* الترتيب بيتبني هنا على طول، جوه نفس اللحظة اللي التل رسم فيها وقبل أي رسم
             للشاشة، فمفيش فريم واحد بيبان فيه ترتيب التل الأبجدي. */
          try { reorder(); } catch (e) {}
        });
        obs.observe(document.body, { childList: true, subtree: true });
      } catch (e) { obs = null; }
    }
    /* الإطار: الصف اللي واقف عليه في القائمة. */
    var idx = -1;
    function paint(at) {
      var rs = rows();
      for (var i = 0; i < rs.length; i++) {
        try {
          if (i === at) {
            if (rs[i].getAttribute('data-posx-frame') !== '1') rs[i].setAttribute('data-posx-frame', '1');
          } else if (rs[i].getAttribute('data-posx-frame')) {
            rs[i].removeAttribute('data-posx-frame');
          }
        } catch (e) {}
      }
      idx = at;
      if (at >= 0 && rs[at]) reveal(rs[at]);
    }
    function reveal(el) {
      try {
        var sc = null, node = el.parentNode;
        while (node && node !== document.body) {
          var st = getComputedStyle(node);
          if (node.scrollHeight - node.clientHeight > 4 && /(auto|scroll)/.test(st.overflowY || '')) { sc = node; break; }
          node = node.parentNode;
        }
        if (!sc) return;
        var r = el.getBoundingClientRect(), b = sc.getBoundingClientRect();
        if (r.top < b.top) sc.scrollTop = sc.scrollTop + (r.top - b.top);
        else if (r.bottom > b.bottom) sc.scrollTop = sc.scrollTop + (r.bottom - b.bottom);
      } catch (e) {}
    }
    function clickRow(row) {
      try {
        var target = row.querySelector('td div') || row;
        target.click();
      } catch (e) {}
    }
    function onKey(ev) {
      if (!on || !screenEl()) return;
      if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp' && ev.key !== 'Enter') return;
      var rs = rows();
      if (!rs.length) return;
      if (ev.key === 'Enter') {
        if (idx >= 0 && rs[idx]) {
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          clickRow(rs[idx]);
        }
        return;
      }
      var next = idx < 0 ? 0 : idx + (ev.key === 'ArrowDown' ? 1 : -1);
      if (next < 0) next = 0;
      if (next > rs.length - 1) next = rs.length - 1;
      paint(next);
      ev.preventDefault();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    }
    function tick() {
      if (!on) return;
      if (!screenEl()) { if (idx !== -1) idx = -1; return; }
      css();
      patchDb();
      watch();
      reorder();
    }
    function start() {
      on = true;
      css();
      patchDb();
      watch();
      if (!keyFn) { keyFn = onKey; window.addEventListener('keydown', keyFn, true); }
      if (!inputFn) {
        inputFn = function (ev) {
          try {
            var t = ev.target;
            if (!t || t.tagName !== 'INPUT') return;
            if (!screenEl()) return;
            if (idx !== -1) paint(-1);
            /* الترتيب بيتظبط على الكتابة نفسها، وبعد ١٥٠ مللي مرة واحدة كمان عشان التل
               بيرسم القايمة بتاعته بعد البحث. مفيش مراقب على الصفحة ولا مؤقت بيلف. */
            try { reorder(); } catch (e) {}
            if (reTimer) clearTimeout(reTimer);
            reTimer = setTimeout(function () { try { reorder(); } catch (e) {} }, 150);
          } catch (e) {}
        };
        document.addEventListener('input', inputFn, true);
      }
    }
    function stop() {
      on = false;
      if (keyFn) { try { window.removeEventListener('keydown', keyFn, true); } catch (e) {} keyFn = null; }
      if (inputFn) { try { document.removeEventListener('input', inputFn, true); } catch (e) {} inputFn = null; }
      if (obs) { try { obs.disconnect(); } catch (e) {} obs = null; }
      if (raf) { try { cancelAnimationFrame(raf); } catch (e) {} raf = 0; }
      if (timer) { clearInterval(timer); timer = null; }
      unpatchDb();
      try { var st = document.getElementById(CSS_ID); if (st && st.parentNode) st.parentNode.removeChild(st); } catch (e) {}
      try {
        var rs = document.querySelectorAll('.partner-list tr.partner-line[data-posx-frame]');
        for (var i = 0; i < rs.length; i++) rs[i].removeAttribute('data-posx-frame');
      } catch (e) {}
      idx = -1;
    }

    KEEP.register({
      name: 'partner.search',
      group: 'search',
      label: '\u0628\u062d\u062b \u0627\u0644\u0639\u0645\u0644\u0627\u0621: \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0644\u064a \u062c\u0648\u0647 \u0627\u0644\u0627\u0633\u0645 \u0628\u062a\u062a\u0644\u0627\u0642\u0649\u060c \u0648\u0627\u0644\u0646\u062a\u064a\u062c\u0629 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 \u062a\u0637\u0644\u0639 \u0627\u0644\u0623\u0648\u0644\u060c \u0648\u062a\u062d\u062a/\u0641\u0648\u0642 \u0628\u064a\u0645\u0634\u0648\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0648\u0625\u0646\u062a\u0631 \u0628\u064a\u062e\u062a\u0627\u0631',
      install: start,
      remove: stop
    });
    KEEP.apply('partner.search');
  })();

  /* =====================================================================================
     F2: من أي مكان على شاشة البيع، دوسة واحدة تحط المؤشر في خانة بحث العملاء.

     الحروف كلها محجوزة (التل بيكتب بيها في بحث الأصناف)، والأرقام بتحط كمية، وF1 للخصم
     العالمي وF8 لتحديث الأصناف وInsert/Delete لـ +/−. F2 فاضية تمامًا: مفيش ليها أي وظيفة
     في التل ولا في المتصفح، ومش حرف فمش ممكن تتكتب بالغلط وهي بيكتب اسم صنف.
     المفتاح: keys.customer.
     ===================================================================================== */
  (function customerKey() {
    var on = false, keyFn = null, prevFocus = null;

    function outerInput() {
      try {
        var c = document.querySelector('.customer-search-box-container');
        if (!c) return null;
        var i = c.querySelector('input');
        if (!i) return null;
        var r = i.getBoundingClientRect();
        return r.height > 4 ? i : null;
      } catch (e) { return null; }
    }
    function saleScreen() {
      try {
        var s = document.querySelector('.product-screen');
        if (!s) return null;
        if (s.classList.contains('oe_hidden')) return null;
        var r = s.getBoundingClientRect();
        return r.height > 10 ? s : null;
      } catch (e) { return null; }
    }
    function popupOpen() {
      try {
        var ps = document.querySelectorAll('.popup');
        for (var i = 0; i < ps.length; i++) {
          var st = getComputedStyle(ps[i]);
          if (st.visibility === 'visible' && ps[i].getBoundingClientRect().height > 10) return true;
        }
      } catch (e) {}
      return false;
    }
    /* العميل اللي على الطلب بيتشال لما يكون المؤشر جوه خانة بحث العملاء اللي فوق والنتيجة
       فاضية (يعني مفيش حرف هيتشال). لو في الخانة كلام، Backspace بيمسح حرف زي ما هو، ولو
       المؤشر في أي مكان تاني التل بيمسح سطر السلة زي ما هو بالظبط — إحنا مش بنلمس الحالة دي. */
    function clearPartner() {
      try {
        var pos = KEEP.pos && KEEP.pos();
        var o = pos && pos.get_order && pos.get_order();
        if (!o || typeof o.get_partner !== 'function') return false;
        if (!o.get_partner()) return false;
        if (typeof o.set_partner === 'function') o.set_partner(null);
        else if (typeof o.set_client === 'function') o.set_client(null);
        else return false;
        try { if (typeof o.updatePricelist === 'function') o.updatePricelist(null); } catch (e) {}
        return true;
      } catch (e) { return false; }
    }
    function onKey(ev) {
      if (!on) return;
      if (ev.ctrlKey || ev.altKey || ev.metaKey || ev.shiftKey) return;
      if (ev.key === 'Backspace' || ev.keyCode === 8) {
        if (popupOpen()) return;
        if (!saleScreen()) return;
        var bi = outerInput();
        if (!bi) return;
        if (document.activeElement !== bi) return;
        if (String(bi.value || '') !== '') return;
        if (!clearPartner()) return;
        ev.preventDefault();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        return;
      }
      if (ev.key !== 'PageDown' && ev.code !== 'PageDown' && ev.keyCode !== 34) return;
      if (popupOpen()) return;
      if (!saleScreen()) return;
      var inp = outerInput();
      if (!inp) return;
      ev.preventDefault();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      /* PageDown من أي مكان في شاشة البيع بيروح على بحث العميل — ومفيش توجل: الضغط
         تاني وهو في الخانة بيسيب المؤشر مكانه وبينتخب اللي مكتوب. */
      try { inp.focus(); } catch (e) {}
      try { inp.select(); } catch (e) {}
    }
    function start() {
      on = true;
      if (!keyFn) { keyFn = onKey; window.addEventListener('keydown', keyFn, true); }
    }
    function stop() {
      on = false;
      if (keyFn) { try { window.removeEventListener('keydown', keyFn, true); } catch (e) {} keyFn = null; }
    }

    KEEP.register({
      name: 'keys.customer',
      group: 'keys',
      label: 'PageDown \u2014 \u0645\u0646 \u0623\u064a \u0645\u0643\u0627\u0646 \u0641\u064a \u0634\u0627\u0634\u0629 \u0627\u0644\u0628\u064a\u0639: \u0627\u0644\u0645\u0624\u0634\u0631 \u0628\u064a\u0631\u0648\u062d \u0639\u0644\u0649 \u0628\u062d\u062b \u0627\u0644\u0639\u0645\u064a\u0644 \u0641\u0648\u0642 \u0627\u0644\u0643\u064a\u0628\u0648\u0631\u062f\u060c \u062c\u0627\u0647\u0632 \u0644\u0644\u0643\u062a\u0627\u0628\u0629',
      install: start,
      remove: stop
    });
    KEEP.apply('keys.customer');
  })();

  /* =====================================================================================
     بحث العملاء اللي فوق الكيبورد في شاشة البيع (خانة «البحث عن عميل...»).

     التل ما بيجيبش نتيجة غير لما الكلام يوصل ٣ حروف، فلو كتب «11» مفيش أي نتيجة خالص —
     ده سبب الشكوى نفسها. والنتايج بتاعته بتتجاهل الترتيب: اللي اسمه فيه الرقم بيتحط ورا
     التليفونات. القسم ده بيمسك الخانة من أول حرف: بيجيب كل عميل اسمه أو تليفونه فيه اللي
     كتبه، بيرتّب الاسم الأول، وبيرسم النتايج في نفس مكان نتايج التل (تحت الخانة بالظبط).
     فوق/تحت بيمشوا على اسم واحد كل دوسة بإطارنا، وإنتر بيختار اللي واقف عليه.
     المفتاح: partner.outer.
     ===================================================================================== */
  (function outerCustomerSearch() {
    var on = false, keyFn = null, inputFn = null, clickFn = null, guard = false, reTimer = null;
    var CSS_ID = 'posx-outercust-css';
    var FRAME_BLUE = '#d3e7f3', FRAME_LINE = '#2b7cd3';
    var idx = -1, shown = [], cache = null, cacheN = 0, boxEl = null;

    function boxContainer() {
      try {
        var c = document.querySelector('.customer-search-box-container');
        if (!c) return null;
        var r = c.getBoundingClientRect();
        return r.height > 4 ? c : null;
      } catch (e) { return null; }
    }
    function inputEl() {
      var c = boxContainer();
      return c ? c.querySelector('input') : null;
    }
    /* بنستخدم صندوق نتايج التل نفسه بنفس الكلاس، فالمنظر هو منظر التل بالحرف. */
    function resultsBox() {
      var c = boxContainer();
      if (!c) return null;
      /* صندوقنا بنفس كلاس التل (فالمنظر منظر التل بالحرف)، والتل بيعيد رسم صندوقه هو
         بعد البحث بتاعه — فبنخلي التل يرسم في صندوقه واحنا في صندوقنا، وصندوقه بيتخفي. */
      var b = c.querySelector('.customer-search-results[data-posx-ours="1"]');
      if (!b) {
        b = document.createElement('div');
        b.className = 'customer-search-results';
        b.setAttribute('data-posx-ours', '1');
        c.appendChild(b);
      }
      boxEl = b;
      return b;
    }
    function unaccent(x) {
      try { if (window.utils && window.utils.unaccent) return window.utils.unaccent(x); } catch (e) {}
      return String(x || '');
    }
    /* فهرس جاهز مرة واحدة (الاسم والتليفون بحروف صغيرة من غير تشكيل). كل حرف بيدوّر في
       المصفوفة دي بس — مفيش أي حساب تقيل مع الضغطة. */
    function index() {
      try {
        var pos = KEEP.pos && KEEP.pos();
        var db = pos && pos.db;
        if (!db) return null;
        var byId = db.partner_by_id || {}, n = 0, k;
        for (k in byId) n++;
        if (cache && cacheN === n) return cache;
        var arr = [];
        for (k in byId) {
          var pt = byId[k];
          if (!pt || !pt.name) continue;
          var ph = '', rf = '';
          try { ph = [pt.phone, pt.mobile, pt.vat].filter(Boolean).join(' ').toLowerCase(); } catch (e) {}
          var bc = 0;
          try { if (pt.barcode) bc = 1; } catch (e) {}
          try { rf = String(pt.barcode || pt.customer_code || pt.ref || '').toLowerCase(); } catch (e) {}
          arr.push({ pt: pt, ln: unaccent(String(pt.name).toLowerCase()).trim(), ph: unaccent(ph), rf: unaccent(rf), bc: bc });
        }
        cache = arr; cacheN = n;
        return arr;
      } catch (e) { return null; }
    }
    function ranked(query, lim) {
      var q = unaccent(String(query || '').trim().toLowerCase());
      if (!q) return [];
      var arr = index();
      if (!arr) return [];
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        var e = arr[i], r = -1;
        /* كود العميل (ref) هو اللي بيظهر قبل الاسم في القايمة («11 تامين صحي»)، فلو الكود
           بيبدأ بالكلام اللي اتكتب يبقى ده أول واحد زي الاسم اللي بيبدأ بيه بالظبط. */
        /* الترتيب اللي طلبه: كود العميل بالظبط، بعده الأكواد اللي بتبدأ بالكلام،
           بعده الاسم (بيبدأ / الكلمة / الأرقام في نصه)، وفي الآخر التليفون. */
        var ex = 1;
        if (e.rf && e.rf === q) { r = 0; ex = 0; }
        else if (e.rf && e.rf.indexOf(q) === 0) { r = 0; ex = 1; }
        else if (e.ln.indexOf(q) === 0) { r = 1; ex = 0; }
        else if (e.ln.indexOf(' ' + q) > -1) { r = 2; ex = 0; }
        else if (e.ln.indexOf(q) > -1) { r = 3; ex = 0; }
        else if (e.ph.indexOf(q) > -1) { r = 4; ex = 0; }
        else if (e.rf && e.rf.indexOf(q) > -1) { r = 5; ex = 0; }
        if (r < 0) continue;
        out.push({ r: r, ex: ex, n: e.ln, ne: e.ln ? 1 : 0, bc: e.bc || 0, pt: e.pt });
      }
      out.sort(function (a, b) { return a.r - b.r || a.ex - b.ex || b.bc - a.bc || b.ne - a.ne || (a.n < b.n ? -1 : a.n > b.n ? 1 : 0); });
      return out.slice(0, lim || 12).map(function (x) { return x.pt; });
    }
    function css() {
      try {
        if (document.getElementById(CSS_ID)) return;
        var st = document.createElement('style');
        st.id = CSS_ID;
        /* ستايل واحد بس: إطارنا على السطر اللي واقف عليه. كل حاجة تانية من ستايل التل. */
        st.textContent =
          '.customer-search-box-container .customer-search-results:not([data-posx-ours]){display:none !important;}' +
          '.customer-search-box-container .customer-search-results[data-posx-ours] .customer-search-result-item[data-posx-frame="1"]{' +
          'background:' + FRAME_BLUE + ' !important;outline:2px solid ' + FRAME_LINE + ' !important;' +
          'outline-offset:-2px !important;}';
        (document.head || document.documentElement).appendChild(st);
      } catch (e) {}
    }
    function clear() {
      var b = boxContainer() && boxContainer().querySelector('.customer-search-results[data-posx-ours="1"]');
      if (b) { try { b.parentNode.removeChild(b); } catch (e) {} }
      shown = []; idx = -1;
    }
    function paint(at) {
      var b = resultsBox();
      if (!b) { idx = -1; return; }
      var rows = b.querySelectorAll('.customer-search-result-item');
      for (var i = 0; i < rows.length; i++) {
        if (i === at) rows[i].setAttribute('data-posx-frame', '1');
        else if (rows[i].getAttribute('data-posx-frame')) rows[i].removeAttribute('data-posx-frame');
      }
      idx = at;
      if (at >= 0 && rows[at]) { try { rows[at].scrollIntoView({ block: 'nearest' }); } catch (e) {} }
    }
    function choose(pt) {
      try {
        var pos = KEEP.pos && KEEP.pos();
        var o = pos && pos.get_order && pos.get_order();
        if (o && pt) {
          if (typeof o.set_partner === 'function') o.set_partner(pt);
          else if (typeof o.set_client === 'function') o.set_client(pt);
        }
      } catch (e) {}
      var inp = inputEl();
      guard = true;
      if (inp) {
        try { inp.value = ''; } catch (e) {}
        try { inp.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
      }
      guard = false;
      clear();
      leaveSearch();
    }
    /* بعد ما يختار العميل المؤشر بيخرج من خانة بحث العميل وما بيروحش لأي خانة تانية —
       هو اللي بيحرك المؤشر بنفسه لما يحتاجه. */
    function leaveSearch() {
      try {
        var inp = inputEl();
        if (inp) inp.blur();
      } catch (e) {}
      try {
        var ae = document.activeElement;
        if (ae && ae !== document.body && ae.blur) ae.blur();
      } catch (e) {}
    }
    /* ونفس الحاجة لو اختار من نتايج التل نفسه: أي دوسة جوه صندوق النتايج بتخرج المؤشر. */
    function onResultClick(ev) {
      try {
        var t = ev && ev.target;
        if (!t || !t.closest) return;
        if (!t.closest('.customer-search-results')) return;
        setTimeout(leaveSearch, 350);
      } catch (e) {}
    }
    function rowHtml(pt) {
      var ph = [];
      try {
        if (pt.phone) ph.push('<i class="fa fa-phone"></i>' + String(pt.phone));
        if (pt.mobile && String(pt.mobile) !== String(pt.phone)) ph.push('<i class="fa fa-mobile"></i>' + String(pt.mobile));
      } catch (e) {}
      return '<div class="customer-result-name"></div>' +
             (ph.length ? '<div class="customer-result-contact">' + ph.join(' / ') + '</div>' : '');
    }
    function render() {
      if (!on) return;
      var inp = inputEl();
      if (!inp) return;
      var q = String(inp.value || '').trim();
      if (!q) { clear(); return; }
      var res = ranked(q, 12);
      if (!res.length) { clear(); return; }
      var b = resultsBox();
      if (!b) return;
      css();
      var sig = res.map(function (p) { return String(p.id); }).join(',');
      var ours = b.querySelector('.customer-search-result-item[data-posx-row="1"]');
      if (b.getAttribute('data-posx-sig') === sig && ours) return;
      b.setAttribute('data-posx-sig', sig);
      var frag = document.createDocumentFragment();
      for (var i = 0; i < res.length; i++) {
        var pt = res[i];
        var it = document.createElement('div');
        it.className = 'customer-search-result-item';
        it.setAttribute('data-id', String(pt.id));
        it.setAttribute('data-posx-row', '1');
        it.innerHTML = rowHtml(pt);
        try {
          var nm = String(pt.name || '');
          var rf = String(pt.barcode || pt.customer_code || pt.ref || '');
          it.querySelector('.customer-result-name').textContent = rf ? (rf + '/' + nm) : nm;
        } catch (e) {}
        (function (partner) {
          it.addEventListener('mousedown', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            choose(partner);
          });
        })(pt);
        frag.appendChild(it);
      }
      b.innerHTML = '';
      b.appendChild(frag);
      shown = res;
      idx = -1;
    }
    function onKey(ev) {
      if (!on || guard) return;
      var inp = inputEl();
      if (!inp) return;
      var c = boxContainer();
      if (!c) return;
      if (document.activeElement !== inp && !c.contains(document.activeElement)) return;
      var b = c.querySelector('.customer-search-results[data-posx-ours="1"]');
      if (!b) return;
      var rows = b.querySelectorAll('.customer-search-result-item');
      if (!rows.length) return;
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        var next = idx < 0 ? 0 : idx + (ev.key === 'ArrowDown' ? 1 : -1);
        if (next < 0) next = 0;
        if (next > rows.length - 1) next = rows.length - 1;
        paint(next);
        ev.preventDefault();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        return;
      }
      if (ev.key === 'Enter') {
        if (idx < 0) return;
        var pt = shown[idx];
        if (!pt) return;
        ev.preventDefault();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        choose(pt);
        return;
      }
      if (ev.key === 'Escape' || ev.key === 'Esc') { clear(); return; }
    }
    function onInput(ev) {
      if (!on || guard) return;
      try {
        var t = ev.target;
        if (!t || t.tagName !== 'INPUT') return;
        var c = boxContainer();
        if (!c || !c.contains(t)) return;
        render();
        if (reTimer) clearTimeout(reTimer);
        reTimer = setTimeout(function () { try { render(); } catch (e) {} }, 150);
      } catch (e) {}
    }
    function start() {
      on = true;
      css();
      try { index(); } catch (e) {}
      if (!keyFn) { keyFn = onKey; window.addEventListener('keydown', keyFn, true); }
      if (!inputFn) { inputFn = onInput; document.addEventListener('input', inputFn, true); }
      if (!clickFn) { clickFn = onResultClick; document.addEventListener('mousedown', clickFn, true); }
    }
    function stop() {
      on = false;
      if (clickFn) { try { document.removeEventListener('mousedown', clickFn, true); } catch (e) {} clickFn = null; }
      if (keyFn) { try { window.removeEventListener('keydown', keyFn, true); } catch (e) {} keyFn = null; }
      if (inputFn) { try { document.removeEventListener('input', inputFn, true); } catch (e) {} inputFn = null; }
      if (reTimer) { try { clearTimeout(reTimer); } catch (e) {} reTimer = null; }
      clear();
      try { var st = document.getElementById(CSS_ID); if (st && st.parentNode) st.parentNode.removeChild(st); } catch (e) {}
      cache = null; cacheN = 0;
    }

    KEEP.register({
      name: 'partner.outer',
      group: 'search',
      label: '\u0628\u062d\u062b \u0627\u0644\u0639\u0645\u064a\u0644 \u0641\u0648\u0642 \u0627\u0644\u0643\u064a\u0628\u0648\u0631\u062f: \u0645\u0646 \u0623\u0648\u0644 \u062d\u0631\u0641\u060c \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0644\u064a \u062c\u0648\u0647 \u0627\u0644\u0627\u0633\u0645 \u0628\u062a\u062a\u0644\u0627\u0642\u0649\u060c \u0648\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0628\u064a\u0637\u0644\u0639 \u0627\u0644\u0623\u0648\u0644\u060c \u0648\u0641\u0648\u0642/\u062a\u062d\u062a \u0648\u0625\u0646\u062a\u0631',
      install: start,
      remove: stop
    });
    KEEP.apply('partner.outer');
  })();

  /* =====================================================================================
     الأرقام اللي بتتكتب بتحل مكان الكمية القديمة بعد وقفة قصيرة.

     التل بيطبّق الرقم مع كل ضغطة، وبيسيب الأرقام السابقة في البفر، فلو السطر فيه 4 وكتب 2
     بعد ثانية، بيلزقها فيه ويقراها 42 — وبعدين يرفضها لأن الدفعة مفيهاش 42.
     القاعدة هنا: الأرقام اللي بتتكتب ورا بعض بسرعة بتتجمّع في رقم واحد (2 ثم 4 = 24)،
     وبعد وقفة PAUSE_MS الرقم الجديد يبدأ من الأول لوحده (4، وقفة، 2 = 2). الرقم النهائي
     بنحطه إحنا على السطر بعد كل ضغطة، فأي رقم التل حسبه بالغلط بيتصلّح في نفس اللحظة.
     المفتاح: cart.qty_down.
     ===================================================================================== */
  (function qtyReplace() {
    /* مدة الوقفة اللي بعدها الرقم الجديد يبدأ من الأول — رقم واحد سهل التغيير. */
    var PAUSE_MS = 1500;
    var on = false, keyFn = null, clickFn = null;
    var buf = '', line = null, lastAt = 0, applyTimer = null;

    function pos() { try { return KEEP.pos && KEEP.pos(); } catch (e) { return null; } }
    function curLine() {
      try {
        var p = pos();
        var o = p && p.get_order && p.get_order();
        if (!o) return null;
        return o.get_selected_orderline ? o.get_selected_orderline() : null;
      } catch (e) { return null; }
    }
    function onSaleScreen() {
      try {
        var s = document.querySelector('.product-screen');
        if (!s || s.classList.contains('oe_hidden')) return false;
        return s.getBoundingClientRect().height > 10;
      } catch (e) { return false; }
    }
    function lotError() {
      try {
        var ps = document.querySelectorAll('.popup');
        for (var i = 0; i < ps.length; i++) {
          var st = getComputedStyle(ps[i]);
          if (st.visibility !== 'visible') continue;
          if (ps[i].getBoundingClientRect().height < 10) continue;
          if (/\u0627\u0644\u0643\u0645\u064a\u0629 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d\u0629/.test(String(ps[i].innerText || ''))) return ps[i];
        }
      } catch (e) {}
      return null;
    }
    function dismiss(p) {
      try {
        var bs = p.querySelectorAll('.button,button');
        for (var i = 0; i < bs.length; i++) {
          if (/\u0645\u0648\u0627\u0641\u0642/.test(bs[i].innerText || '')) { bs[i].click(); return; }
        }
      } catch (e) {}
    }
    function digit(d) {
      if (!on || !onSaleScreen()) return;
      var l = curLine();
      if (!l) { buf = ''; line = null; return; }
      var now = Date.now();
      if (l !== line || now - lastAt > PAUSE_MS) buf = '';
      line = l; lastAt = now;
      buf += d;
      if (buf.length > 6) buf = buf.slice(-6);
      var want = Number(buf);
      if (applyTimer) clearTimeout(applyTimer);
      applyTimer = setTimeout(function () {
        try {
          var err = lotError();
          if (err) dismiss(err);
          /* بنصلّح بس لما التل يبقى كاتب رقم أكبر من اللي الكاشير قصده (يعني لزق القديم
             على الجديد). لو التل قبل رقم أكبر (تجميع حقيقي زي 24) بنسيبه زي ما هو. */
          var cur = Number(l.get_quantity ? l.get_quantity() : 0);
          if (cur > want) l.set_quantity(want);
        } catch (e) {}
      }, 40);
    }
    function isDigitKey(ev) {
      var k = ev.key || '';
      return /^[0-9]$/.test(k) || (ev.keyCode >= 48 && ev.keyCode <= 57) || (ev.keyCode >= 96 && ev.keyCode <= 105);
    }
    function digitOf(ev) {
      if (/^[0-9]$/.test(ev.key || '')) return ev.key;
      if (ev.keyCode >= 48 && ev.keyCode <= 57) return String.fromCharCode(ev.keyCode);
      if (ev.keyCode >= 96 && ev.keyCode <= 105) return String.fromCharCode(ev.keyCode - 48);
      return '';
    }
    function onKey(ev) {
      if (!on) return;
      if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (isDigitKey(ev)) { digit(digitOf(ev)); return; }
      buf = ''; line = null;
    }
    function onClick(ev) {
      if (!on) return;
      try {
        var t = ev.target;
        var b = t && t.closest ? t.closest('.input-button.number-char') : null;
        if (!b) return;
        var d = String(b.innerText || '').trim();
        if (!/^[0-9]$/.test(d)) return;
        digit(d);
      } catch (e) {}
    }
    function start() {
      on = true;
      if (!keyFn) { keyFn = onKey; window.addEventListener('keydown', keyFn, true); }
      if (!clickFn) { clickFn = onClick; document.addEventListener('click', clickFn, true); }
    }
    function stop() {
      on = false; buf = ''; line = null;
      if (applyTimer) { try { clearTimeout(applyTimer); } catch (e) {} applyTimer = null; }
      if (keyFn) { try { window.removeEventListener('keydown', keyFn, true); } catch (e) {} keyFn = null; }
      if (clickFn) { try { document.removeEventListener('click', clickFn, true); } catch (e) {} clickFn = null; }
    }

    KEEP.register({
      name: 'cart.qty_down',
      group: 'cart',
      label: '\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0644\u064a \u0628\u062a\u062a\u0643\u062a\u0628 \u0628\u062a\u062a\u062c\u0645\u0639 \u0648\u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u062c\u062f\u064a\u062f \u0628\u0639\u062f \u0648\u0642\u0641\u0629 \u0628\u064a\u0628\u062f\u0623 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644 (\u0645\u0634 \u0628\u064a\u0644\u0632\u0642 \u0639\u0644\u0649 \u0627\u0644\u0642\u062f\u064a\u0645)',
      install: start,
      remove: stop
    });
    KEEP.apply('cart.qty_down');
  })();


  /* =====================================================================================
     ارتفاع واحد لسطور السلة: كل سطر بنفس ارتفاع سطر التل نفسه.

     على شاشته: التل بيرسم السطر اللي عليه رقم دفعة (بي إن) 81 بكسل، والسطر اللي مالوش
     دفعة 62 بكسل، فالسطور بتطلع مش مستوية. القسم ده بيثبّت أقل ارتفاع لكل سطر على 81
     بالظبط — نفس ارتفاع التل الأصلي — فكل السطور بتبقى مستوية من غير ما نقص أي كلام،
     ومن غير ما نصغّر أي خط: رقم الدفعة بيفضل سطره زي ما التل بيرسمه.
     المقاس على شاشة البيع: [62,62,62,62] بقت [81,81,81,81].
     السطر اللي اسمه طويل وبياخد سطرين اسم بيفضل أطول (100) لأن الاسم مايتقصّش — وده
     ارتفاع التل نفسه لسطر زي ده، مفيش حاجة اتغيرت فيه.

     المقصود شاشة البيع بس (product-screen).
     بيستخدم: مفتاحه cart.rowh، مجموعة cart.
     ===================================================================================== */
  (function cartRowHeight() {
    var CSS_ID = '__posxKeepRowHCss';
    function css() {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.textContent = '.pos .product-screen .order-container .orderline{min-height:81px !important;}';
      (document.head || document.documentElement).appendChild(st);
    }
    function cssOff() {
      var st = document.getElementById(CSS_ID);
      if (st && st.parentNode) st.parentNode.removeChild(st);
    }
    KEEP.register({
      name: 'cart.rowh',
      group: 'cart',
      label: 'ارتفاع واحد لسطور السلة: كل سطر بارتفاع التل الأصلي 81، ومفيش كلام بيتقص',
      install: css,
      remove: cssOff
    });
    KEEP.apply('cart.rowh');
  })();


  /* =====================================================================================
     إظهار طريقة الدفع المختارة: أول ما الكاشير يدوس حرف طريقة الدفع (C/B/N/V/I/A)،
     صندوق طرق الدفع بيتزحّف للزرار اللي اتحدد لحد ما يبان كامل على الشاشة.

     المشكلة اللي بيحلها: الحرف بيختار الطريقة فعلاً، بس لو الطريقة تحت في القايمة
     الكاشير مايشوفش إنها اتحددت غير لما ينزل بنفسه — وده اللي علاء اشتكى منه.

     اللي بيعمله: بياخد الزرار اللي اتحدد، ويلاقي الحاوية اللي بتتمرر فوقه، وبيحرّكها
     بالمسافة اللي تخلي الزرار في نصها. لو الزرار ظاهر أصلاً مابيعملش أي حركة. مابيلمسش
     المؤشر ولا بيدوس أي حاجة تانية.

     بيستخدم: مفتاحه pay.reveal، مجموعة keys.
     لو شلت القسم ده، الشاشة ترجع زي ما كانت: الحرف يختار من غير أي تحريك.
     ===================================================================================== */
  (function payReveal() {
    var on = false;
    function scrollerOf(el) {
      var n = el && el.parentElement;
      while (n && n.nodeType === 1 && n !== document.body) {
        var st = getComputedStyle(n);
        if (n.scrollHeight - n.clientHeight > 4 && /(auto|scroll)/.test(st.overflowY || '')) return n;
        n = n.parentElement;
      }
      return null;
    }
    function reveal(el) {
      try {
        if (!el || !el.getBoundingClientRect) return false;
        var box = scrollerOf(el);
        if (!box) return false;
        var r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
        if (r.top >= b.top - 1 && r.bottom <= b.bottom + 1) return false;   /* ظاهر: مفيش حركة */
        var delta = (r.top + r.height / 2) - (b.top + box.clientHeight / 2);
        var max = box.scrollHeight - box.clientHeight;
        var target = box.scrollTop + delta;
        if (target < 0) target = 0;
        if (target > max) target = max;
        if (Math.abs(target - box.scrollTop) < 2) return false;
        box.scrollTop = target;
        return true;
      } catch (e) { return false; }
    }
    function api(el) {
      if (!on) return false;
      var done = reveal(el);
      /* التل بيرسم حالة الاختيار بعد الدوسة بلحظة: بنحاول تاني بعد الرسم */
      setTimeout(function () { if (on) reveal(el); }, 120);
      setTimeout(function () { if (on) reveal(el); }, 400);
      return done;
    }
    function start() { on = true; KEEP.payReveal = api; }
    function stop() { on = false; if (KEEP.payReveal === api) KEEP.payReveal = null; }
    KEEP.register({
      name: 'pay.reveal',
      group: 'keys',
      label: 'إظهار طريقة الدفع المختارة: الحرف بيزحّف صندوق طرق الدفع للزرار المختار',
      install: start,
      remove: stop
    });
    KEEP.apply('pay.reveal');
  })();

  /* =====================================================================================
     القسم 26 — الأسهم المضغوطة: تمرير سريع في القوائم.

     على شاشته: لما يفضل ماسك السهم فوق/تحت، القائمة (الأصناف، السلة، أسماء العملاء) بتتحرك
     بسرعة بدل ما تقف بعد أول حركة — الحركة بتزيد كل ما يفضل ماسك.

     إزاي: مفيش أي مستمع جديد هنا. القسم ده بيعرّف عدّاد الحركات (window.__posxHold) اللي
     معالجات الأسهم الموجودة بتقراه: أول 500 مللي حركة واحدة زي العادي، وبعدها 2، وبعدها 3،
     وبعد 1.8 ثانية 4 حركات مع كل تكرار كيبورد. الدوسة العادية (من غير تكرار) = حركة واحدة
     دايماً، ومفيش أي تغيير في أي حاجة تانية.

     بيستخدم: مفتاح keys.hold، مجموعة keys. لو اتقفل، الأسهم بترجع زي الأصل بالظبط
     (الدوسة الطويلة مابتحركش القائمة خالص، زي ما كانت).
     ===================================================================================== */
  (function holdScroll() {
    var key = null, started = 0;

    function on() { return KEEP.isOn('keys.hold'); }

    function steps(ev, k) {
      var now = Date.now();
      if (!ev || !ev.repeat || k !== key) { key = k; started = now; return 1; }
      var el = now - started;
      if (el < 500) return 1;
      if (el < 1100) return 2;
      if (el < 1800) return 3;
      return 4;
    }

    function start() { window.__posxHold = { on: on, steps: steps }; }
    function stop() {
      key = null; started = 0;
      try { delete window.__posxHold; } catch (e) { window.__posxHold = null; }
    }
    KEEP.register({
      name: 'keys.hold',
      group: 'keys',
      label: 'الأسهم المضغوطة: تمرير سريع في الأصناف والسلة والأسماء',
      install: start,
      remove: stop
    });
    KEEP.apply('keys.hold');
  })();

  /* =====================================================================================
     القسم 27 — رعشة سطر السلة لما يدوس يمين على سطر مالوش تقسيمة (cart.flicker).

     على شاشته: سطر في السلة مالوش تقسيمة، يدوس عليه شمال/يمين — السطر كان بيقفز من مكانه
     (سطر تاني بيتنقل فوقه) من غير أي تبديل.

     السبب: معالج سهم اليمين كان بيسجّل مراقب على قائمة السلة بعد كل دوسة (restoreSameFrame)،
     والمراقب ده بياخد آخر سطر في السلة وينقله مكان السطر المحدد عند أول إعادة رسم. على سطر
     فيه تقسيمة التبديل بيحصل فعلاً والمراقب ليه لازمة، لكن على سطر مالوش تقسيمة مفيش أي
     تبديل، فالمراقب كان بيحرّك السطر لوحده.

     إزاي: مع المفتاح مفتوح، النداء الزيادة ده مابيتنفذش (تبديل الوحدة بيعمل التثبيت بتاعه
     بنفسه). المفتاح: cart.flicker، مجموعة cart. مقفول = الكود القديم بالظبط.
     ===================================================================================== */
  (function cartFlicker() {
    function start() { KEEP.cartFlicker = true; }
    function stop() { KEEP.cartFlicker = false; }
    KEEP.register({
      name: 'cart.flicker',
      group: 'cart',
      label: 'رعشة سطر السلة: سهم يمين على سطر مالوش تقسيمة مايحرّكش السطر',
      install: start,
      remove: stop
    });
    KEEP.apply('cart.flicker');
  })();

  /* =====================================================================================
     القسم 28 — الخصم بالنسبة: الإجمالي بالمليم بالظبط (disc.pct_exact).

     على شاشته: خصم بالنسبة على الفاتورة (مثلاً 9.7%)، والإجمالي بيطلع مليم زيادة أو ناقص
     عن الحساب الصح، لأن التل بيقرّب كل سطر لوحده للمليم وبعدها بيجمع.

     إزاي: بنحسب الإجمالي الصح (مجموع أسعار السطور × (1 - النسبة)) ونقرّبه للمليم، وبنقارنه
     بمجموع السطور المقرّبة. لو الفرق مليم أو اتنين (تقريب مش خصم تاني)، بنظبط خصم أكبر سطر
     بالمليم اللي ناقص — من غير ما نلمس النسبة اللي كتبها ولا أي سطر تاني. الخصم المثبت
     مابيتغيّرش: بيطلع صح أصلاً، فمفيش فرق وبنخرج.

     شروط الأمان: كل السطور عليها نفس نسبة الخصم (خصم عالمي)، والفرق مليم أو اتنين بس،
     ومابنعملش أي حاجة لو الخصم صفر أو لو فيه خصم سطر مختلف.
     المفتاح: disc.pct_exact، مجموعة cart. مقفول = زي الأصل بالظبط.
     ===================================================================================== */
  (function pctExact() {
    var on = false, mo = null, timer = null, busy = false, applied = 0;

    function money(n) { return Math.round((+n || 0) * 100) / 100; }
    function order() { try { return KEEP.pos().get_order(); } catch (e) { return null; } }

    function fix() {
      if (!on || busy) return;
      try {
        var o = order();
        if (!o || !o.get_orderlines) return;
        var ls = o.get_orderlines();
        if (!ls.length) return;
        var d0 = ls[0].get_discount ? ls[0].get_discount() : 0;
        if (!(d0 > 0)) return;
        var i, d;
        for (i = 0; i < ls.length; i++) {
          d = ls[i].get_discount ? ls[i].get_discount() : 0;
          if (Math.abs(d - d0) > 0.0001) return;      /* خصم سطر مختلف: مش خصم عالمي */
        }
        var exact = 0, sum = 0, big = null, bigAmt = -1;
        for (i = 0; i < ls.length; i++) {
          var raw = ls[i].get_unit_price() * ls[i].get_quantity() * (1 - d0 / 100);
          exact += raw;
          var amt = money(raw);
          sum += amt;
          if (amt > bigAmt) { bigAmt = amt; big = ls[i]; }
        }
        exact = money(exact);
        sum = money(sum);
        var diff = money(exact - sum);
        if (!diff || Math.abs(diff) > 0.02) return;   /* مفيش فرق، أو الفرق مش تقريب */
        if (!big) return;
        var pq = big.get_unit_price() * big.get_quantity();
        if (!(pq > 0)) return;
        var target = money(bigAmt + diff);
        var nd = (1 - target / pq) * 100;
        if (!(nd >= 0) || nd === d0) return;
        busy = true;
        applied++;
        try {
          big.set_discount(nd);
          try { o.recalculate(); } catch (e) {}
        } catch (e) {}
        setTimeout(function () { busy = false; }, 250);
      } catch (e) { busy = false; }
    }

    function start() {
      on = true;
      if (mo) return;
      try {
        mo = new MutationObserver(function () {
          if (!on) return;
          if (timer) return;
          timer = setTimeout(function () { timer = null; fix(); }, 150);
        });
        var box = document.querySelector('.order-container') || document.body;
        mo.observe(box, { childList: true, subtree: true, characterData: true });
      } catch (e) { mo = null; }
      setTimeout(fix, 400);
    }
    function stop() {
      on = false;
      if (mo) { try { mo.disconnect(); } catch (e) {} mo = null; }
      if (timer) { clearTimeout(timer); timer = null; }
    }
    KEEP.register({
      name: 'disc.pct_exact',
      group: 'cart',
      label: 'الخصم بالنسبة: الإجمالي يطلع بالمليم بالظبط زي الحساب',
      install: start,
      remove: stop
    });
    KEEP.apply('disc.pct_exact');
  })();

  /* =====================================================================================
     القسم 29 — مفاتيح أمين الصندوق قبل شاشة البيع (keys.cashier).

     على شاشته: على شاشة الدخول، إنتر يفتح «تحديد أمين الصندوق»، وأول اسم بيتحدد، وفوق/تحت
     بيمشوا في الأسماء ويلفّوا من الآخر للأول، وإنتر بيختار الاسم المتحدد، و«إلغاء» = Esc.
     ولو ظهرت نافذة رقم سري: إنتر = موافق، Esc = إلغاء.

     إزاي: مستمع واحد على document. مابيلمسش أي حاجة إلا في حالتين: شاشة الدخول ظاهرة ومفيش
     نافذة مفتوحة (إنتر يفتح النافذة)، أو نافذة اختيار أمين الصندوق مفتوحة (الأسهم وإنتر
     وEsc). التحديد بتاعنا إطار أزرق على الاسم، والدوسة بتعمل نفس دوسة الماوس على الاسم.

     بيستخدم: مفتاح keys.cashier، مجموعة keys. مقفول = مفيش أي مفتاح مننا، زي الأصل.
     ===================================================================================== */
  (function cashierKeys() {
    var SEL = 'posx-cash-sel', CSSID = 'posx-cash-css';
    var on = false, keyFn = null, idx = -1;

    function css() {
      if (document.getElementById(CSSID)) return;
      var st = document.createElement('style');
      st.id = CSSID;
      st.textContent = '.' + SEL + '{outline:3px solid #2d7ff9;outline-offset:-3px;border-radius:4px}';
      (document.head || document.documentElement).appendChild(st);
    }
    function cssOff() {
      var st = document.getElementById(CSSID);
      if (st && st.parentNode) st.parentNode.removeChild(st);
      mark(-1);
    }
    function shown(el) {
      try { var r = el.getBoundingClientRect(); return r.height > 4 && r.width > 4; } catch (e) { return false; }
    }
    function popup() {
      var all = document.querySelectorAll('.popup.popup-selection');
      for (var i = 0; i < all.length; i++) {
        if (!shown(all[i])) continue;
        if (all[i].querySelectorAll('.selection-item').length) return all[i];
      }
      return null;
    }
    function items(p) {
      return [].slice.call(p.querySelectorAll('.selection-item')).filter(shown);
    }
    function mark(i) {
      var old = document.querySelectorAll('.' + SEL);
      for (var k = 0; k < old.length; k++) old[k].classList.remove(SEL);
      idx = i;
      if (i < 0) return;
      var p = popup();
      if (!p) return;
      var list = items(p);
      if (list[i]) {
        list[i].classList.add(SEL);
        try { list[i].scrollIntoView({ block: 'nearest' }); } catch (e) {}
      }
    }
    function loginBtn() {
      var all = document.querySelectorAll('.login-button');
      for (var i = 0; i < all.length; i++) if (shown(all[i])) return all[i];
      return null;
    }
    function cancelBtn(p) {
      var all = p.querySelectorAll('div.button, button');
      for (var i = 0; i < all.length; i++) {
        var t = String(all[i].innerText || '').trim();
        if (t === 'إلغاء' || t === 'الغاء' || /^Cancel$/i.test(t)) return all[i];
      }
      return null;
    }
    /* نافذة رقم سري: فيها خانة إدخال وزرار موافق/إلغاء */
    function pinPopup() {
      var all = document.querySelectorAll('.popup');
      for (var i = 0; i < all.length; i++) {
        if (!shown(all[i])) continue;
        var inp = all[i].querySelector('input[type=password], input[type=tel], input[type=number]');
        if (inp) return all[i];
      }
      return null;
    }
    function pinOk(p) {
      var all = p.querySelectorAll('div.button, button');
      for (var i = 0; i < all.length; i++) {
        var t = String(all[i].innerText || '').trim();
        if (t === 'موافق' || /^Ok$/i.test(t) || /^Confirm$/i.test(t)) return all[i];
      }
      return null;
    }
    function steps(ev, k) {
      var h = window.__posxHold;
      if (h && h.on && h.on()) { try { return h.steps(ev, k); } catch (e) {} }
      return 1;
    }

    function onKey(ev) {
      if (!on || !ev || ev.ctrlKey || ev.altKey || ev.metaKey) return;
      var k = ev.key || '';
      try {
        /* نافذة الرقم السري */
        var pin = pinPopup();
        if (pin) {
          if (k === 'Enter') {
            var okb = pinOk(pin);
            if (okb) { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); okb.click(); return; }
          }
          if (k === 'Escape' || k === 'Esc') {
            var cb0 = cancelBtn(pin);
            if (cb0) { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); cb0.click(); return; }
          }
          return;
        }
        var p = popup();
        if (p) {
          var list = items(p);
          if (!list.length) return;
          if (k === 'ArrowDown' || k === 'ArrowUp') {
            var n = list.length, cur = idx;
            if (cur < 0 || cur > n - 1) cur = (k === 'ArrowDown') ? -1 : 0;
            var mult = steps(ev, k), next = cur;
            for (var i2 = 0; i2 < mult; i2++) {
              next = (k === 'ArrowDown') ? (next + 1) % n : (next - 1 + n) % n;
            }
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            mark(next);
            return;
          }
          if (k === 'Enter') {
            if (idx < 0) { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); mark(0); return; }
            var pick = list[idx];
            if (!pick) return;
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            pick.click();
            idx = -1;
            return;
          }
          if (k === 'Escape' || k === 'Esc') {
            var cb = cancelBtn(p);
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            if (cb) cb.click();
            idx = -1;
            return;
          }
          return;
        }
        /* شاشة الدخول: إنتر يفتح نافذة أمين الصندوق وأول اسم يتحدد */
        if (k === 'Enter') {
          var lb = loginBtn();
          if (!lb) return;
          ev.preventDefault();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          lb.click();
          setTimeout(function () { if (on) mark(0); }, 250);
        }
      } catch (e) {}
    }

    function start() {
      on = true;
      css();
      if (!keyFn) { keyFn = onKey; document.addEventListener('keydown', keyFn, true); }
    }
    function stop() {
      on = false;
      if (keyFn) { document.removeEventListener('keydown', keyFn, true); keyFn = null; }
      cssOff();
    }
    KEEP.register({
      name: 'keys.cashier',
      group: 'keys',
      label: 'مفاتيح أمين الصندوق: إنتر يفتح الأسماء، فوق/تحت بيلفّوا، إنتر يختار، Esc إلغاء',
      install: start,
      remove: stop
    });
    KEEP.apply('keys.cashier');
  })();

  /* =====================================================================================
     القسم 30 — بحث الاسترداد على اسم الصنف بس (refund.pname).

     على شاشته: في شاشة الاسترداد، البحث بيرجع فواتير فيها الصنف اللي كتبه. قبل كده كان
     بيدوّر كمان على اسم العميل ورقم الإيصال (فكرة «كل الخانات»)، وهو قال إنها تتلغى.

     إزاي: الـdomain اللي بيتحط على شاشة المرتجع بيرجع شرط واحد: lines.product_id.name.
     الفلترة اللي على الشاشة أصلاً بتشتغل على أسماء الأصناف بس، فمفيش تغيير فيها.
     المفتاح: refund.pname، مجموعة refund. مقفول = الشروط التلاتة زي الأصل.
     ===================================================================================== */
  (function refundPname() {
    function start() { KEEP.refundPname = true; }
    function stop() { KEEP.refundPname = false; }
    KEEP.register({
      name: 'refund.pname',
      group: 'refund',
      label: 'بحث الاسترداد: اسم الصنف بس (من غير اسم العميل ورقم الإيصال)',
      install: start,
      remove: stop
    });
    KEEP.apply('refund.pname');
  })();

  /* =====================================================================================
     القسم 31 — ألوان صفوف الاسترداد وقت البحث (refund.zebra).

     على شاشته: وهو بيكتب في بحث الاسترداد، الصفوف اللي فاضلة كانت بتطلع صفين رماديين جنب
     بعض. السبب إن التل بيلوّن الصفوف بترتيبها الأصلي، ولما نخفي صفوف الترتيب بيتلخبط.

     إزاي: بنعيد تخطيط الألوان على الصفوف الظاهرة بس، بنفس رمادي التل (#e5e5e5) والأبيض،
     وبنشيل كلاساتنا أول ما البحث يتفضّى أو الشاشة تتقفل. القائمة العادية زي ما هي بالظبط.
     المفتاح: refund.zebra، مجموعة refund. مقفول = مفيش أي كلاس مننا على أي صف.
     ===================================================================================== */
  (function refundZebra() {
    function start() { try { KEEP.refundZebra = true; } catch (e) {} }
    function stop() {
      try {
        var all = document.querySelectorAll('.refund_order_screen .order-table tbody tr');
        for (var i = 0; i < all.length; i++) { try { all[i].style.removeProperty('background-color'); } catch (e) {} }
        var st = document.getElementById('posx-zebra-css');
        if (st && st.parentNode) st.parentNode.removeChild(st);
      } catch (e) {}
    }
    KEEP.register({
      name: 'refund.zebra',
      group: 'refund',
      label: 'ألوان صفوف الاسترداد وقت البحث: أبيض/رمادي بالتبادل على الصفوف الظاهرة',
      install: start,
      remove: stop
    });
    KEEP.apply('refund.zebra');
  })();



  /* =====================================================================================
     القسم 26 — شاشات المشتريات في الباك اند (نسخة البوكمارك).

     على شاشته: نفس الاختصارات اللي طلبها في فاتورة الشراء، وعلامتين الصح بيتفعّلوا لوحدهم،
     وطريقة التسعير بتمشي ورا المورد، وتلات مفاتيح مخزن (أوسكار / سوزان / مطافي) مقفولين في
     الأصل، ورقم نسخة وترس في نفس الصفحة يفتحوا اللوحة.

     بيستخدم مفاتيح تخزين في المتصفح: نفس مفاتيح اللوحة (posxkeep.v1) بأسماء po.*.
     القسم ده مابيتحمّلش خالص على شاشة البيع: أول سطر بيرجع لو الصفحة مش صفحة مشتريات.
     ===================================================================================== */
  (function purchaseScreens() {

    /* المورد ← طريقة التسعير، من جدول الـ50 مورد اللي اتظبط معاه. الاسم زي ما هو مخزّن في
       المورد، والمطابقة بتتطبّع (همزات وتاء مربوطة ومسافات) قبل ما تدور. */
    var VENDOR_METHOD = {
    "pharmaoverses": "cost",
    "IbnSina": "cost",
    "صيدليه اوسكار": "pricelist",
    "Elnour": "pricelist",
    "صيدليه السينما": "pricelist",
    "جرد": "cost",
    "El Andalous": "pricelist",
    "شركة ال هويدي فارما": "pricelist",
    "افاق ستورز": "cost",
    "elwatania": "pricelist",
    "elnahda": "pricelist",
    "صيدلية سوزان": "pricelist",
    "مخزن االراوي": "pricelist",
    "smart": "pricelist",
    "المطافي": "pricelist",
    "مخزن هاجر وشروق": "pricelist",
    "اسالم جرانزيا": "cost",
    "مخزن الصفا فارما": "pricelist",
    "مخزن الدواء بسيون": "pricelist",
    "الشمس فارم": "pricelist",
    "كارما فارما": "pricelist",
    "EVA": "cost",
    "تحت التصريف": "pricelist",
    "صيدلية احمد عتمان الجديدة": "cost",
    "المالح": "cost",
    "سيتى فارم": "pricelist",
    "سوزان شكري": "pricelist",
    "صيدليه المطافى": "pricelist",
    "فارما كير": "pricelist",
    "صيدلية سوزان": "pricelist",
    "شركة قنديل لالكسسوار": "cost",
    "مخزن الهدى": "pricelist",
    "مخزن دار الدواء": "pricelist",
    "CITY PHARM": "pricelist",
    "Multi Pharma": "cost",
    "bioderma": "cost",
    "ابو مهند": "cost",
    "المتحدة": "cost",
    "مشتريات": "pricelist",
    "Eucerin": "cost",
    "FAVELIN": "pricelist",
    "Sofico pharm": "cost",
    "dawaa": "pricelist",
    "oscar": "cost",
    "oscar pharmacy": "pricelist",
    "اليمان فارما": "pricelist",
    "شركة الزين": "cost",
    "صيدلية الصحة": "cost",
    "صيدليه النور": "pricelist",
    "مخزن الهنا": "pricelist"
    };

    /* مش بنعتمد على شكل اللينك لوحده: لو الرابط مختلف (منيو تاني، فيو محفوظ) بنبص على
       الصفحة نفسها — عناصر المشتريات اللي مفيش زيها في أي شاشة تانية. */
    function isPurchasePage() {
      var u = String(location.href || '') + ' ' + String(location.hash || '');
      if (/purchase/i.test(u) || /action=531/.test(u)) return true;
      try {
        return !!document.querySelector('button[name="action_validate_all"], .o_field_widget[name="units_pricing"], .o_field_widget[name="partner_ref"]');
      } catch (e) { return false; }
    }

    function norm(s) {
      s = String(s || '').replace(/[\u200b-\u200f\u202a-\u202e]/g, ' ');
      if (!/[^\x00-\x7F]/.test(s)) return s.toLowerCase().replace(/\s+/g, ' ').trim();
      try { s = s.normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, ''); } catch (e) {}
      s = s.replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064a').replace(/\u0629/g, '\u0647');
      return s.toLowerCase().replace(/\s+/g, ' ').trim();
    }

    var VENDOR_NORM = null;
    function vendorMethod(name) {
      if (!VENDOR_NORM) {
        VENDOR_NORM = {};
        for (var k in VENDOR_METHOD) {
          if (Object.prototype.hasOwnProperty.call(VENDOR_METHOD, k)) VENDOR_NORM[norm(k)] = VENDOR_METHOD[k];
        }
      }
      var n = norm(name);
      if (!n) return '';
      if (VENDOR_NORM[n]) return VENDOR_NORM[n];
      return '';
    }

    function fire(el, type) {
      try { el.dispatchEvent(new Event(type, { bubbles: true })); } catch (e) {}
    }
    function inPurchase() { return isPurchasePage() && !!document.querySelector('.o_form_view, .o_list_view'); }
    function field(name) { return document.querySelector('.o_field_widget[name="' + name + '"]'); }
    function inputOf(name) {
      var w = field(name);
      return w ? w.querySelector('input, textarea, select') : null;
    }
    function activeIn(name) {
      var a = document.activeElement, w = field(name);
      return !!(a && w && w.contains(a));
    }
    /* «إضافة منتج»: أول حاجة موجودة من التلاتة. لو مفيش زر، بنروح لأول خانة في جدول السطور
       (الباركود)، وده اللي بيخلي السكانر يشتغل على طول. */
    function addProductTarget() {
      var w = field('order_line');
      if (!w) return null;
      /* الرابط نفسه قبل الخانة: querySelector بيرجّع أول عنصر في ترتيب الصفحة، والخانة
         (td) بتيجي قبل الرابط اللي جواها، فكان بيرجع الخانة والدوسة عليها مابتعملش حاجة. */
      var c = w.querySelector('.o_field_x2many_list_row_add a') || w.querySelector('.o_field_x2many_list_row_add');
      if (c) return c;
      var els = w.querySelectorAll('a, button');
      for (var i = 0; i < els.length; i++) {
        if (/\u0625\u0636\u0627\u0641\u0629\s*\u0645\u0646\u062a\u062c|\u0627\u0636\u0627\u0641\u0629\s*\u0645\u0646\u062a\u062c/.test(els[i].textContent)) return els[i];
      }
      var cell = w.querySelector('tbody td input, tbody td');
      return cell || null;
    }
    /* التزحلق: بنحرّك أقرب صندوق بيتزحلق، وبعدها بنتأكد إن العنصر جوه الشاشة فعلاً. */
    function reveal(el) {
      try {
        if (!el || !el.getBoundingClientRect) return;
        el.scrollIntoView({ block: 'center', inline: 'nearest' });
        var r = el.getBoundingClientRect();
        if (r.top < 60 || r.bottom > (window.innerHeight || 800)) {
          window.scrollBy(0, r.top - Math.round((window.innerHeight || 800) / 3));
        }
      } catch (e) {}
    }
    function focusField(name) {
      var el = inputOf(name);
      if (!el) return false;
      try { el.focus(); } catch (e) { return false; }
      try { el.select && el.tagName === 'INPUT' && el.select(); } catch (e) {}
      return true;
    }
    function clickNew() {
      var b = document.querySelector('.o_form_button_create');
      if (!b) {
        var cands = document.querySelectorAll('.o_control_panel button, .o_cp_buttons button');
        for (var i = 0; i < cands.length; i++) {
          if (/\u062c\u062f\u064a\u062f/.test(cands[i].textContent)) { b = cands[i]; break; }
        }
      }
      if (!b) return false;
      b.click();
      return true;
    }
    /* بعد «جديد» الفورم بيتبني على مراحل، وأودو بترجّع التركيز على الزر بعد الرسم. فبنحط
       المؤشر على المورد كل 150 مللي لحد ما يثبت عليه، وبعد 2.5 ثانية بنبطّل. */
    /* المؤشر بينزل على المورد مرة واحدة ويثبت. قبل كده كنا بنعيد التركيز 6 ثواني، فكان
       بيتنقل وينزل ويرجع تاني — وده اللي كان بيبان على الشاشة. دلوقتي: محاولة، وبعدها تصحيح
       واحد بس لو التركيز راح على صفحة/زر (مش على خانة تانية). */
    var holdFocusUntil = 0, userClicked = false, pinUntil = 0, userTouchedForm = false;
    function pinPartner() {
      /* المسك على المورد بيقف أول ما هو يلمس الفورم أو يختار مورد — بعد كده ممنوع نرجّع
         المؤشر للمورد، وإلا بنلغى نزوله على رقم الفاتورة. */
      if (userTouchedForm || Date.now() > pinUntil) return;
      var el = inputOf('partner_id');
      if (!el) return;
      try { el.focus(); } catch (e) {}
    }
    function onFormPointer(ev) {
      var t = ev && ev.target;
      if (t && t.closest && t.closest('.o_form_view')) userTouchedForm = true;
    }
    function guardPinnedFocus() {
      if (userTouchedForm || Date.now() > pinUntil) return;
      var a = document.activeElement;
      if (!a || a.id === 'partner_id') return;
      if (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT') {
        if (a.id === 'partner_ref' || !a.id) { pinPartner(); }
      }
    }
    function onUserPointer() { userClicked = true; }
    function guardPartnerFocus() {
      if (userClicked || Date.now() > holdFocusUntil) return;
      var a = document.activeElement;
      if (!a || a.id !== 'partner_ref') return;
      var p = document.getElementById('partner_id');
      if (p) { try { p.focus(); } catch (e) {} }
    }
    /* بعد تأكيد المورد المؤشر بينزل على «مرجع المورد» (رقم الفاتورة) — أي طريقة تأكيد:
       اختيار من القايمة بالماوس، أو كتابة الاسم وEnter، أو Tab. بنحاول كذا مرة لأن أودو
       بتعيد رسم الخانة بعد رد الـonchange وبترجّع التركيز عليها. بنوقف فوراً لو المؤشر
       راح لخانة تانية بإيده. */
    var refTimer = null, refTries = 0, refUntil = 0, refStart = 0;
    function refStep() {
      refTimer = null;
      if (Date.now() > refUntil) return;
      var a = document.activeElement;
      var id = a && a.id, tag = a && a.tagName;
      if (id === 'partner_ref') return;
      /* المؤشر بقى في أي خانة تانية (سطر منتج، التوصيل إلى، التسعير…) — ممنوع نسحبه لفوق
         على مرجع المورد. ده اللي كان بيرجّعه لفوق بعد Enter التانية اللي بتضيف السطر. */
      if (a && a.closest) {
        var w = a.closest('.o_field_widget');
        if (w && w.getAttribute && w.getAttribute('name') !== 'partner_id') return;
      }
      if (id && id !== 'partner_id') return;
      if (tag && tag !== 'INPUT' && tag !== 'BODY') return;
      /* القايمة مفتوحة؟ يبقى لسه بيختار — مانلمسش التركيز. */
      /* القايمة بتقفل بعد الاختيار على طول في الاستخدام الحقيقي؛ بنستناها 700 مللي بالكتير
         وبعدها بننزل المؤشر برضه — ممنوع يفضل واقف على المورد. */
      if (dropdownOpen() && Date.now() - refStart < 700) { refTimer = setTimeout(refStep, 150); return; }
      var ref = document.getElementById('partner_ref');
      if (ref) { try { ref.focus(); } catch (e) {} }
      if (++refTries >= 10) return;
      refTimer = setTimeout(refStep, 220);
    }
    function vendorConfirmed() {
      pinUntil = 0;
      userTouchedForm = true;
      /* خلاص اتأكد: مفيش رد سيرفر تاني بعد كده يفتح الموضوع من جديد. */
      try { window.__posxVendorAt = 0; } catch (e) {}
      refUntil = Date.now() + 2500;
      refStart = Date.now();
      refTries = 0;
      if (refTimer) clearTimeout(refTimer);
      refTimer = setTimeout(refStep, 260);
    }
    function focusPartnerSoon() {
      function tryFocus() {
        var el = inputOf('partner_id');
        var a = document.activeElement;
        var tag = a && a.tagName;
        if (!el) return false;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true; // فيه خانة متظبطة خلاص
        try { el.focus(); } catch (e) {}
        return document.activeElement === el;
      }
      /* أودو بعد ما الفورم يفتح بتنقل المؤشر على رقم الفاتورة لوحده. بنحط المؤشر على المورد
         مرة واحدة، وبعدها بنمسك أي محاولة تنقله لرقم الفاتورة في نفس لحظة الحدث (قبل الرسم)،
         فمفيش حركة بتتصوّر على الشاشة. أول ما هو يدوس بالماوس بنبطّل المسك فوراً. */
      /* مؤشر واحد بس: بنحطه على المورد مرة واحدة. أودو بعدها بتنقله على رقم الفاتورة لوحدها،
         وده سلوك النظام نفسه — مابنحاولش نرجّعه لأن كل رجوع بيبان كحركة على الشاشة. */
      /* بنستنى شغل الفرع والتسعير يخلص (بيدور في أول ثانيتين) وبعدها بنحط المؤشر مرة واحدة،
         عشان مفيش حاجة تلمس التركيز بعده. */
      /* بنثبّتها على المورد: محاولة أولى، وبعدها بنمسك أي محاولة تنقلها لرقم الفاتورة في نفس
         لحظة الحدث (قبل الرسم). أول ما هو يدوس بالماوس بنبطّل المسك. */
      pinUntil = Date.now() + 4000;
      userTouchedForm = false;
      setTimeout(tryFocus, 300);
      setTimeout(function () { pinPartner(); }, 900);
      setTimeout(function () { pinPartner(); }, 1800);
    }
    function waitFor(fn, tries, done) {
      var n = 0;
      (function step() {
        var v = null;
        try { v = fn(); } catch (e) {}
        if (v) { done(v); return; }
        if (++n >= (tries || 40)) return;
        setTimeout(step, 120);
      })();
    }

    /* ---- 1) Enter على قايمة المشتريات = جديد، والمؤشر على المورد ---- */
    function onKeyList(ev) {
      if (ev.key !== 'Enter' || ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (!document.querySelector('.o_list_view') || document.querySelector('.o_form_view')) return;
      var a = document.activeElement;
      /* Enter بيفتح فاتورة جديدة من أي مكان على القايمة — حتى لو المؤشر في خانة البحث.
         بس لو فيه نافذة مفتوحة (تأكيد/تحذير) بنسيبها هي اللي تاخد الـEnter. */
      if (a && a.closest && a.closest('.modal')) return;
      if (a && a.tagName === 'TEXTAREA') return;
      /* لو هو بنفسه دخل خانة البحث وكتب فيها، الـEnter بتاع البحث مش بتاعنا. */
      if (a && a.classList && a.classList.contains('o_searchview_input') && String(a.value || '').trim()) return;
      ev.preventDefault();
      ev.stopPropagation();
      if (clickNew()) focusPartnerSoon();
    }
    function installEnterList() {
      window.addEventListener('keydown', onKeyList, true);
      /* مسك التركيز على المورد بعد ما الفاتورة تفتح، وحتى لو أودو نقلته لرقم الفاتورة. */
      document.addEventListener('focusin', guardPinnedFocus, true);
      document.addEventListener('pointerdown', onUserPointer, true);
      document.addEventListener('pointerdown', onFormPointer, true);
    }
    function removeEnterList() {
      window.removeEventListener('keydown', onKeyList, true);
      document.removeEventListener('focusin', guardPinnedFocus, true);
      document.removeEventListener('pointerdown', onUserPointer, true);
      document.removeEventListener('pointerdown', onFormPointer, true);
    }

    /* ---- 1ب) الصفحة تفتح من غير مؤشر في خانة البحث ----
       أودو بتحط المؤشر في البحث أول ما الصفحة تفتح، فأول ضغطة Enter كانت بتضيع في البحث.
       بنشيله أول 5 ثواني، وبنسيبها فوراً لو هو داس بنفسه على أي حاجة. */
    var touchHandler = null, blurTimer = null, userTouched = false;
    function onUserTouch() { userTouched = true; }
    function blurSearch() {
      if (userTouched) return;
      var a = document.activeElement;
      if (a && a.classList && a.classList.contains('o_searchview_input')) { try { a.blur(); } catch (e) {} }
    }
    function installNoFocus() {
      userTouched = false;
      document.addEventListener('pointerdown', onUserTouch, true);
      document.addEventListener('keydown', onUserTouch, true);
      blurSearch();
      var n = 0;
      blurTimer = setInterval(function () {
        blurSearch();
        if (++n >= 20) { clearInterval(blurTimer); blurTimer = null; }
      }, 250);
    }
    function removeNoFocus() {
      document.removeEventListener('pointerdown', onUserTouch, true);
      document.removeEventListener('keydown', onUserTouch, true);
      if (blurTimer) { clearInterval(blurTimer); blurTimer = null; }
    }

    /* ---- 2) سهم تحت من المورد = رقم الفاتورة (مرجع المورّد) ---- */
    function onKeyDown(ev) {
      if (ev.key !== 'ArrowDown' || ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (!activeIn('partner_id')) return;
      if (focusField('partner_ref')) { ev.preventDefault(); ev.stopPropagation(); }
    }
    function installDown() { window.addEventListener('keydown', onKeyDown, true); }
    function removeDown() { window.removeEventListener('keydown', onKeyDown, true); }

    /* ---- 3) Tab من رقم الفاتورة = إضافة منتج، والصفحة تتزحلق معاه ---- */
    function onKeyTab(ev) {
      if (ev.key !== 'Tab' || ev.shiftKey || ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (!activeIn('partner_ref')) return;
      var t = addProductTarget();
      if (!t) return;
      ev.preventDefault(); ev.stopPropagation();
      try { t.click(); } catch (e) {}
      reveal(t);
      var el = t.querySelector ? (t.querySelector('input') || t) : t;
      waitFor(function () { return (field('order_line') || {}).querySelector && field('order_line').querySelector('tbody td input'); }, 20, function (inp) {
        try { inp.focus(); } catch (e) {}
        reveal(inp);
      });
    }
    function installTab() { window.addEventListener('keydown', onKeyTab, true); }
    function removeTab() { window.removeEventListener('keydown', onKeyTab, true); }

    /* ---- نفس الاختصارين على keyup ----
       أودو بتسجّل اختصاراتها على window في الطور capture قبلنا، فبتاخد السهم وTab الأول
       وبتنقل التركيز بنفسها. فبنسجّل الخانة اللي كان فيها المؤشر وقت الضغط، وبعد ما الضغطة
       تخلص بننقل التركيز لمكانه الصح. النتيجة زي ما هو طالب بالظبط، من غير خناقة مع أودو. */
    var keyDownField = '';
    function fieldNameOf(el) {
      while (el && el !== document) {
        if (el.getAttribute && el.getAttribute('name') && (el.className || '').toString().indexOf('o_field_widget') >= 0) return el.getAttribute('name');
        el = el.parentElement;
      }
      return '';
    }
    function onAnyKeyDown(ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'Tab') keyDownField = fieldNameOf(ev.target || document.activeElement);
    }
    function onKeyUp(ev) {
      if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (ev.key === 'ArrowDown' && keyDownField === 'partner_id') {
        keyDownField = '';
        if (focusField('partner_ref')) { ev.preventDefault(); ev.stopPropagation(); }
        return;
      }
      if (ev.key === 'Tab' && !ev.shiftKey && keyDownField === 'partner_ref') {
        keyDownField = '';
        var t = addProductTarget();
        if (!t) return;
        reveal(t);
        waitFor(function () {
          var w = field('order_line');
          return w && w.querySelector('tbody td input');
        }, 20, function (inp) { try { inp.focus(); } catch (e) {} reveal(inp); });
      }
    }
    function installKeyUp() {
      window.addEventListener('keydown', onAnyKeyDown, true);
      window.addEventListener('keyup', onKeyUp, true);
    }
    function removeKeyUp() {
      window.removeEventListener('keydown', onAnyKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      keyDownField = '';
    }

    /* ---- 4) Enter جوه الفاتورة = فاتورة جديدة ---- */
    /* الفاتورة معتمدة؟ بنقراها من شريط الحالة نفسه: «أمر شراء» يعني اتاعتمدت،
       «طلب عرض سعر» يعني لسه بيتعبّى. */
    function invoiceApproved() {
      var cur = document.querySelector('.o_statusbar_status .o_arrow_button_current');
      if (!cur) return false;
      var t = String(cur.innerText || '');
      return /\u0623\u0645\u0631 \u0634\u0631\u0627\u0621|Purchase Order|Approved/i.test(t);
    }
    function onKeyEnterForm(ev) {
      if (ev.key !== 'Enter' || ev.ctrlKey || ev.altKey || ev.metaKey || ev.shiftKey) return;
      if (!document.querySelector('.o_form_view')) return;
      var a = document.activeElement;
      var tag = a && a.tagName;
      /* جوه خانة نص أو قايمة اختيار: Enter بتاعته، مش بتاعتنا */
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      /* Enter بتاع «فاتورة جديدة» بيشتغل بس على فاتورة معتمدة. وطول ما هو بيكتب
         في فاتورة، Enter بتاع السطور هو اللي بيشتغل. */
      if (!invoiceApproved()) return;
      ev.preventDefault();
      clickNew();
    }
    function installEnterForm() { window.addEventListener('keydown', onKeyEnterForm, true); }
    function removeEnterForm() { window.removeEventListener('keydown', onKeyEnterForm, true); }

    /* ---- 5) End جوه الفاتورة = اعتماد الكل ---- */
    function onKeyEnd(ev) {
      if (ev.key !== 'End' || ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (!document.querySelector('.o_form_view')) return;
      var a = document.activeElement;
      if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT')) return;
      var b = document.querySelector('button[name="action_validate_all"]');
      if (!b) return;
      ev.preventDefault();
      b.click();
    }
    function installEnd() { window.addEventListener('keydown', onKeyEnd, true); }
    function removeEnd() { window.removeEventListener('keydown', onKeyEnd, true); }

    /* ---- 6) علامتين الصح بيتفعّلوا لوحدهم على كل فاتورة جديدة ---- */
    var CHECK_NAMES = ['update_product_card_sale_price', 'use_tax_for_bonus_qty'];
    var checkTimer = null;
    function tickChecks() {
      if (!document.querySelector('.o_form_view')) return;
      for (var i = 0; i < CHECK_NAMES.length; i++) {
        var el = document.getElementById(CHECK_NAMES[i]);
        if (el && el.type === 'checkbox' && !el.checked && !el.disabled) {
          try { el.click(); } catch (e) {}
        }
      }
      dismissOurWarning();
    }
    /* التحذير بييجي من رد السيرفر نفسه (onchange) مش من الشاشة. فبنشيله من الرد قبل ما أودو
       تشوفه: أي رد على call_kw بنوع onchange بنمسح منه warning. كده مفيش نافذة تظهر أصلاً،
       مش نافذة تظهر وتتقفل. ولو أي تحذير ظهر بأي طريقة تانية، dismissOurWarning بيقفله في
       نفس اللحظة قبل ما يتصوّر. */
    /* التحذير اللي طلبه يتشال هو تحذير واحد بالظبط: تحذير onchange على purchase.order
       بسبب علم «تحديث سعر البيع على بطاقة الصنف» اللي بنحطه إحنا. أي تحذير تاني — موديل تاني،
       خانة تانية، أو نص تاني — بيمشي زي ما هو. الرد بيتقرأ من XMLHttpRequest (أودو مش بتستخدم
       fetch هنا)، وبنرجّع البروتوتايب الأصلي بالكامل لما المفتاح يتقفل. */
    /* أرقام المخازن وقائمة الأسعار: بنلقطها أول مرة من الطلب اللي أودو بتبعته بعد الاختيار،
       وبنحفظها عشان المرة الجاية نحط القيمة الصح قبل ما الفورم يترسم أصلاً. */
    var ID_KEY = 'posxpo.ids.v1';
    var IDS = { branches: {}, pricelist: 0 };
    var pendingBranch = '', pendingBranchName = '', pendingPricelist = false, pendingPricelistName = '';
    function loadIds() {
      try {
        var m = JSON.parse(localStorage.getItem(ID_KEY) || '{}');
        IDS.branches = m.branches || {};
        IDS.pricelist = m.pricelist || 0;
      } catch (e) {}
    }
    function saveIds() {
      try { localStorage.setItem(ID_KEY, JSON.stringify(IDS)); } catch (e) {}
    }
    loadIds();

    function enabledBranchKey() {
      if (KEEP.isOn('po.oscar')) return 'po.oscar';
      if (KEEP.isOn('po.suzan')) return 'po.suzan';
      if (KEEP.isOn('po.matafy')) return 'po.matafy';
      return '';
    }

    /* بنكتب القيم في رد السيرفر قبل ما أودو تبني السجل — فالفورم بيتولد صح من أول رسمة.
       أي شكل غلط هنا بيكسر الشاشة، فكل خطوة داخل try، ولو حصل أي استثناء بنرجّع الرد زي ما هو. */
    function rewritePurchase(reqBody, text) {
      try {
        if (typeof text !== 'string' || text.indexOf('"result"') < 0) return text;
        var req = JSON.parse(reqBody);
        var p = req && req.params;
        if (!p || p.model !== 'purchase.order') return text;
        if (p.method !== 'onchange' && p.method !== 'default_get') return text;
        var j = JSON.parse(text);
        var vals = (j.result && j.result.value) ? j.result.value : j.result;
        if (!vals || typeof vals !== 'object') return text;
        var touched = false;
        if (KEEP.isOn('po.checks')) {
          if ('update_product_card_sale_price' in vals && vals.update_product_card_sale_price !== true) { vals.update_product_card_sale_price = true; touched = true; }
          if ('use_tax_for_bonus_qty' in vals && vals.use_tax_for_bonus_qty !== true) { vals.use_tax_for_bonus_qty = true; touched = true; }
        }
        var bk = enabledBranchKey();
        if (bk && IDS.branches[bk] && 'picking_type_id' in vals) {
          var pair = IDS.branches[bk];
          if (!(Array.isArray(vals.picking_type_id) && vals.picking_type_id[0] === pair[0])) { vals.picking_type_id = pair; touched = true; }
        }
        if (KEEP.isOn('po.pricing') && vCache) {
          var method = vendorMethod(vCache);
          if (method) {
            var want = (method === 'cost') ? 'cost' : 'pricelist';
            if ('units_pricing' in vals && vals.units_pricing !== want) { vals.units_pricing = want; touched = true; }
            if (method === 'pricelist' && IDS.pricelist && 'pricelist_id' in vals) {
              var pl = IDS.pricelist;
              if (!(Array.isArray(vals.pricelist_id) && vals.pricelist_id[0] === pl[0])) { vals.pricelist_id = pl; touched = true; }
            }
          }
        }
        if (!touched) return text;
        return JSON.stringify(j);
      } catch (e) { return text; }
    }

    /* بنلقط الأرقام من الطلبات الخارجة بعد اختياراتنا الصامتة. */
    function captureIds(body) {
      if (typeof body !== 'string' || body.indexOf('purchase.order') < 0) return;
      try {
        var j = JSON.parse(body);
        var p = j && j.params;
        if (!p || p.model !== 'purchase.order') return;
        var vals = (p.args && p.args[1]) || {};
        if (pendingBranch && typeof vals.picking_type_id === 'number' && pendingBranchName) {
          IDS.branches[pendingBranch] = [vals.picking_type_id, pendingBranchName];
          pendingBranch = '';
          pendingBranchName = '';
          saveIds();
        }
        if (pendingPricelist && typeof vals.pricelist_id === 'number' && pendingPricelistName) {
          IDS.pricelist = [vals.pricelist_id, pendingPricelistName];
          pendingPricelist = false;
          pendingPricelistName = '';
          saveIds();
        }
      } catch (e) {}
    }

    var WARN_MARK = '\u0647\u0630\u0627 \u0627\u0644\u062a\u063a\u064a\u064a\u0631 \u0642\u062f \u064a\u0624\u062b\u0631 \u0639\u0644\u0649 \u0633\u0639\u0631 \u0627\u0644\u0628\u064a\u0639';
    /* WARN_TEXT: same text, used to close the dialog when it appears. */
    var WARN_TEXT = '\u0647\u0630\u0627 \u0627\u0644\u062a\u063a\u064a\u064a\u0631 \u0642\u062f \u064a\u0624\u062b\u0631 \u0639\u0644\u0649 \u0633\u0639\u0631 \u0627\u0644\u0628\u064a\u0639';;
    var xhrSaved = null;

    /* هل الطلب ده هو الـonchange بتاعنا؟ */
    function isOurOnchange(body) {
      try {
        var j = JSON.parse(body);
        var p = j && j.params;
        if (!p || p.model !== 'purchase.order' || p.method !== 'onchange') return false;
        var vals = (p.args && p.args[1]) || {};
        return Object.prototype.hasOwnProperty.call(vals, 'update_product_card_sale_price');
      } catch (e) { return false; }
    }
    /* بنشيل التحذير بس لو الطلب طلبنا والنص هو النص اللي طلبه. غير كده بنرجّع الرد زي ما هو. */
    function stripOurWarning(reqBody, text) {
      if (typeof text !== 'string' || text.indexOf('"warning"') < 0) return text;
      if (!isOurOnchange(reqBody)) return text;
      try {
        var j = JSON.parse(text);
        var w = j && j.result && j.result.warning;
        if (!w) return text;
        var msg = String(w.message || '') + ' ' + String(w.title || '');
        if (msg.indexOf(WARN_MARK) < 0) return text;
        delete j.result.warning;
        return JSON.stringify(j);
      } catch (e) { return text; }
    }
    /* ---- تعبئة الطلب قبل ما الفورم يتبني ----
       بدل ما نعدّل رد أودو (ده اللي كسر الشاشة قبل كده)، بنعدّل الطلب نفسه: بنحط المخزن
       والمفتاحين في القيم اللي رايحة للسيرفر، فالسيرفر بيرد بالفورم جاهز من أول رسمة.
       لو أي حاجة مش مظبوطة بنبعت الطلب زي ما هو. */
    var PREFILL_IDS = { picking: 0 };
    var PREFILL_PAIR = null;
    function prefillIds() {
      if (PREFILL_IDS.picking) return PREFILL_IDS.picking;
      try {
        var raw = localStorage.getItem('posxpo.prefill.v1');
        if (raw) { var o = JSON.parse(raw); if (o && o.picking) { PREFILL_IDS.picking = o.picking; if (o.pair) PREFILL_PAIR = o.pair; return o.picking; } }
      } catch (e) {}
      return 0;
    }
    function learnPrefillIds() {
      if (prefillIds()) return;
      try {
        fetch('/web/dataset/call_kw/stock.picking.type/search_read', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params: { model: 'stock.picking.type', method: 'search_read', args: [[['code', '=', 'incoming']]], kwargs: { fields: ['id', 'display_name'], limit: 40 } } })
        }).then(function (r) { return r.json(); }).then(function (j) {
          var rows = (j && j.result) || [];
          for (var i = 0; i < rows.length; i++) {
            if (/matafy|\u0645\u0637\u0627\u0641\u064a/i.test(String(rows[i].display_name || ''))) {
              PREFILL_IDS.picking = rows[i].id;
              PREFILL_PAIR = [rows[i].id, String(rows[i].display_name || '')];
              try { localStorage.setItem('posxpo.prefill.v1', JSON.stringify({ picking: rows[i].id, pair: PREFILL_PAIR })); } catch (e) {}
              return;
            }
          }
        }).catch(function () {});
      } catch (e) {}
    }
    /* بنجهّز رقم المخزن بدري أول ما السكربت يشتغل، عشان أول فاتورة يفتحها بعد التحديث
       تكون مظبوطة هي كمان، مش تاني واحدة. */
    setTimeout(function () { try { learnPrefillIds(); } catch (e) {} }, 400);
    function prefillRequest(body) {
      try {
        if (typeof body !== 'string') return body;
        if (body.indexOf('purchase.order') < 0) return body;
        if (!KEEP.isOn('po.matafy')) return body;
        var pid = prefillIds();
        if (!pid) { learnPrefillIds(); return body; }
        var j = JSON.parse(body);
        var p = j && j.params;
        if (!p || p.model !== 'purchase.order') return body;
        var changed = false;
        if (p.method === 'onchange' && p.args && p.args[0] && p.args[0].length === 0) {
          var vals = p.args[1];
          if (vals && typeof vals === 'object') {
            if (vals.picking_type_id !== pid) { vals.picking_type_id = pid; changed = true; }
            if (vals.update_product_card_sale_price !== true) { vals.update_product_card_sale_price = true; changed = true; }
            if (vals.use_tax_for_bonus_qty !== true) { vals.use_tax_for_bonus_qty = true; changed = true; }
          }
        } else if (p.method === 'default_get') {
          var ctx = p.kwargs && p.kwargs.context;
          if (ctx && typeof ctx === 'object') {
            if (ctx.default_picking_type_id !== pid) { ctx.default_picking_type_id = pid; changed = true; }
            if (ctx.default_update_product_card_sale_price !== true) { ctx.default_update_product_card_sale_price = true; changed = true; }
            if (ctx.default_use_tax_for_bonus_qty !== true) { ctx.default_use_tax_for_bonus_qty = true; changed = true; }
          }
        }
        return changed ? JSON.stringify(j) : body;
      } catch (e) { return body; }
    }
    /* بنحط المخزن والمفتاحين في رد أودو نفسه لفتح فاتورة جديدة — قبل ما الفورم يترسم خالص.
       بس أول نداء للفاتورة الجديدة (args[0] فاضية)، وعشان كده تغيير الفرع بإيده بعد كده
       بيفضل شغال. القيم هنا من السيرفر نفسه (نفس شكل [id, name])، مش مخترعة. */
    function prefillReply(reqBody, text) {
      try {
        if (typeof text !== 'string' || text.indexOf('picking_type_id') < 0) return text;
        if (!KEEP.isOn('po.matafy')) return text;
        var pair = PREFILL_PAIR || (prefillIds() ? (PREFILL_PAIR = [PREFILL_IDS.picking, 'Matafy Branch: Receipts']) : null);
        if (!pair || !pair[0]) return text;
        var j = JSON.parse(reqBody);
        var p = j && j.params;
        if (!p || p.model !== 'purchase.order' || p.method !== 'onchange') return text;
        if (!p.args || !p.args[0] || p.args[0].length !== 0) return text;
        var jr = JSON.parse(text);
        var v = jr && jr.result && jr.result.value;
        if (!v || typeof v !== 'object') return text;
        if (!Object.prototype.hasOwnProperty.call(v, 'picking_type_id')) return text;
        v.picking_type_id = pair;
        if (v.update_product_card_sale_price !== true) v.update_product_card_sale_price = true;
        if (v.use_tax_for_bonus_qty !== true) v.use_tax_for_bonus_qty = true;
        return JSON.stringify(jr);
      } catch (e) { return text; }
    }
    function fixReply(reqBody, text) {
      var t = text;
      try {
        if (window.__posxAwaitVendor && reqBody && reqBody.indexOf('purchase.order') >= 0 && reqBody.indexOf('onchange') >= 0) {
          window.__posxAwaitVendor = 0;
          setTimeout(function () { try { vendorConfirmed(); } catch (e) {} }, 30);
        }
      } catch (e) {}
      try { t = stripOurWarning(reqBody, t); } catch (e) {}
      try { t = prefillReply(reqBody, t); } catch (e) {}
      try { onServerConfirmed(t); } catch (e) {}
      return t;
    }
    /* المورد بيتأكد فعلاً لما رد السيرفر يرجع بالاسم، مش لما هو يدوس Enter. */
    function onServerConfirmed(text) {
      if (!text || text.indexOf('partner_id') < 0) return;
      var at = 0;
      try { at = window.__posxVendorAt || 0; } catch (e) {}
      if (!at || Date.now() - at > 15000) return;
      var j = JSON.parse(text);
      var v = j && j.result && j.result.value;
      var pid = v && v.partner_id;
      if (!pid || !pid[0]) return;
      try { window.__posxVendorAt = 0; } catch (e) {}
      try { vendorConfirmed(); } catch (e) {}
    }
    function silenceOnchangeWarnings() {
      if (xhrSaved || !window.XMLHttpRequest) return;
      var P = XMLHttpRequest.prototype;
      var oOpen = P.open, oSend = P.send;
      var dText = Object.getOwnPropertyDescriptor(P, 'responseText');
      var dResp = Object.getOwnPropertyDescriptor(P, 'response');
      P.open = function (m, u) { try { this.__posxU = u; } catch (e) {} return oOpen.apply(this, arguments); };
      P.send = function (body) {
        try { body = prefillRequest(body); } catch (e) {}
        try {
          if (typeof body === 'string' && body.indexOf('purchase.order') >= 0 && body.indexOf('onchange') >= 0) {
            var x = this, b = body;
            if (dText && dText.get) Object.defineProperty(x, 'responseText', { configurable: true, get: function () { return fixReply(b, dText.get.call(x)); } });
            if (dResp && dResp.get) Object.defineProperty(x, 'response', { configurable: true, get: function () { var v = dResp.get.call(x); return (typeof v === 'string') ? fixReply(b, v) : v; } });
          }
        } catch (e) {}
        return oSend.apply(this, arguments);
      };
      xhrSaved = { P: P, open: oOpen, send: oSend };
      /* للاختبار بس: بنشوف الدالة على نفس المدخلات من غير ما نلمس أي طلب حقيقي. */
      try { window.__posxKeepWarnTest = function (body, text) { return stripOurWarning(body, text); }; } catch (e) {}
    }
    function restoreFetch() {
      if (!xhrSaved) return;
      try { xhrSaved.P.open = xhrSaved.open; xhrSaved.P.send = xhrSaved.send; } catch (e) {}
      xhrSaved = null;
      try { delete window.__posxKeepWarnTest; } catch (e) {}
    }
    function dismissOurWarning() {
      var m = document.querySelector('.modal.d-block');
      if (!m) return;
      var txt = String(m.innerText || '');
      if (typeof WARN_TEXT !== 'string' || txt.indexOf(WARN_TEXT) < 0) return;
      var btns = m.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        if (/\u0645\u0648\u0627\u0641\u0642/.test(btns[i].textContent)) { try { btns[i].click(); } catch (e) {} return; }
      }
    }
    /* نفس القفل بس على لحظة ظهور النافذة: المراقب بيتنادى قبل الرسم، فالنافذة بتتقفل قبل ما
       تتصوّر على شاشته. المؤقت اللي تحت بيفضل شبكة أمان. */
    var warnObs = null;
    function watchWarnings() {
      if (warnObs) return;
      try {
        warnObs = new MutationObserver(function () { try { dismissOurWarning(); } catch (e) {} });
        warnObs.observe(document.body, { childList: true, subtree: true });
      } catch (e) { warnObs = null; }
    }
    function unwatchWarnings() {
      if (warnObs) { try { warnObs.disconnect(); } catch (e) {} warnObs = null; }
    }
    function installChecks() {
      silenceOnchangeWarnings();
      watchWarnings();
      tickChecks();
      checkTimer = setInterval(tickChecks, 700);
    }
    function removeChecks() {
      if (checkTimer) { clearInterval(checkTimer); checkTimer = null; }
      restoreFetch();
      unwatchWarnings();
    }

    /* ---- 7) طريقة التسعير بتمشي ورا المورد ---- */
    var priceTimer = null, lastVendor = '', pricingTries = 0;
    /* أودو بتفضّي خانة المورد بعد ما تختار، والاسم بيفضل في السجل مش في الصفحة. فبنحفظ آخر
       اسم قريبناه على الفورم، وبنصفّره أول ما الفورم نفسه يتغيّر (فاتورة تانية). */
    var vCache = '', vHash = null;
    function vendorName() {
      /* بنصفّر الاسم المحفوظ لما الصفحة نفسها تتغيّر (قايمة/فورم)، مش لما الفورم يعيد الرسم —
         إعادة الرسم بتحصل مع كل سطر جديد وكانت بتمسح الاسم. */
      var h = String(location.hash || '');
      if (h !== vHash) { vHash = h; vCache = ''; }
      var w = field('partner_id');
      if (!w) return vCache;
      var a = w.querySelector('.o_field_many2one_selection input');
      var v = a && a.value ? String(a.value).trim() : '';
      if (v) { vCache = v; return v; }
      var t = String(w.innerText || '').trim();
      if (t) { vCache = t; return t; }
      return vCache;
    }
    /* القايمة اللي تحت التسعير (pricelist_id) لازم تتظبط على أول اختيار: «قائمة أسعار عامة».
       بتظهر بس لما التسعير يبقى قوائم الأسعار. */
    var plBusy = 0, plAttempts = 0;
    function ensurePricelist() {
      var sel = document.getElementById('units_pricing');
      if (!sel) return;
      var cur = sel.options[sel.selectedIndex];
      if (!cur || !/\u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0623\u0633\u0639\u0627\u0631/.test(cur.text)) return;
      var inp = document.getElementById('pricelist_id');
      if (!inp) return;
      if (String(inp.value || '').trim()) return;
      if (plBusy && Date.now() - plBusy < 3000) return;
      if (plAttempts >= 8) return;
      plBusy = Date.now();
      plAttempts++;
      pendingPricelist = true;
      pendingPricelistName = PRICELIST_LABEL;
      silently(inp, function () { pickPricelist(inp); });
    }
    /* القايمة اللي بتتفتح على التسعير كانت بتفضل مفتوحة فوق الشاشة لو الاختيار ماضبطش.
       بعد المحاولة بنقفلها وبنشيل المؤشر منها — ممنوع تفضل مفتوحة على دماغه. */
    function closePricelistDropdown(inp) {
      try { inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true })); } catch (e) {}
      try { if (document.activeElement === inp) inp.blur(); } catch (e) {}
    }
    function pickPricelist(inp) {
      inp = document.getElementById('pricelist_id');
      if (!inp) return;
      try { inp.focus(); } catch (e) {}
      setTimeout(function () {
        var it = document.querySelectorAll('.o-autocomplete--dropdown-item');
        var open = false;
        for (var i = 0; i < it.length; i++) { if (it[i].getBoundingClientRect().height > 0) { open = true; break; } }
        if (open) closePricelistDropdown(inp);
      }, 1600);
      /* بنحفظ القيمة الحالية ونرجّعها لو الاختيار ماضبطش — ممنوع الخانة تفضل فاضية. */
      var keep = String(inp.value || '');
      inp.value = '';
      fire(inp, 'input');
      try { inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })); } catch (e) {}
      waitFor(function () {
        var items = document.querySelectorAll('.o-autocomplete--dropdown-item');
        for (var i = 0; i < items.length; i++) {
          if (/\u0642\u0627\u0626\u0645\u0629 \u0623\u0633\u0639\u0627\u0631 \u0639\u0627\u0645/.test(items[i].textContent)) return items[i];
        }
        return null;
      }, 15, function (item) { try { item.click(); } catch (e) {} closePricelistDropdown(inp); });
    }
    function applyPricing() {
      if (!document.querySelector('.o_form_view')) return;
      var st = brState();
      if (!st) return;
      /* مورد جديد = قرار جديد للفرع والتسعير، وبيتفتح لمدة قصيرة بس. */
      armBranch(vendorName());
      if (st.priceLocked) return;
      ensurePricelist();
      var name = vendorName();
      if (!name) return;
      /* اسم المورد لو اتغيّر بنبدأ العدّ من الأول؛ ولو هو هو بنفضل نراجع الخانة كل شوية،
         لأن رد السيرفر بعد تغيير «التوصيل إلى» بيرجّع التسعير لسعر التكلفة. قبل كده كنا
         بنقف عند أول مرة، فالتسعير كان بيفضل «سعر التكلفة» رغم إن المورد بتاع قوائم الأسعار. */
      if (name !== lastVendor) { lastVendor = name; pricingTries = 0; }
      var method = vendorMethod(name);
      if (!method) return;
      var sel = document.getElementById('units_pricing');
      if (!sel) return;
      /* القيمة في القايمة متخزنة بين علامتي تنصيص ("cost" و "pricelist")، فبنختار بالنص
         الظاهر مش بالقيمة: سعر التكلفة أو قوائم الأسعار. */
      var want = method === 'cost' ? /\u0633\u0639\u0631 \u0627\u0644\u062a\u0643\u0644\u0641\u0629/ : /\u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0623\u0633\u0639\u0627\u0631/;
      var cur = sel.options[sel.selectedIndex];
      if (cur && want.test(cur.text)) return;
      /* بره لحظة القرار مابنكتبش، والسقف أربع محاولات لو السيرفر بيرجّعها كل مرة. */
      if (Date.now() > st.armedUntil) return;
      if (pricingTries >= 4) return;
      pricingTries++;
      for (var oi = 0; oi < sel.options.length; oi++) {
        if (want.test(sel.options[oi].text)) {
          sel.selectedIndex = oi;
          fire(sel, 'change');
          fire(sel, 'input');
          return;
        }
      }
    }
    function installPricing() {
      applyPricing();
      priceTimer = setInterval(applyPricing, 400);
    }
    function removePricing() {
      if (priceTimer) { clearInterval(priceTimer); priceTimer = null; }
      lastVendor = '';
      pricingTries = 0;
    }

    /* ---- 8) تلات مفاتيح مخزن: اللي يتفتح يظبط «التوصيل إلى» على فرعه ----
       الفرع بيتقرر مرة واحدة على الفاتورة وبعد كده الخانة بتاعة إيده: لو غيّر «التوصيل إلى»
       أو «التسعير» بنفسه، مابنرجّعهاش ومابنكتبش فيها تاني خالص على الفاتورة دي. الحالة
       بتتصفّر لما يفتح فاتورة تانية. */
    /* الحالة متخزنة على عنصر الفورم نفسه: فاتورة جديدة = عنصر جديد = حالة جديدة. */
    function brState() {
      var f = document.querySelector('.o_form_view');
      if (!f) return null;
      if (!f.__posxBr) f.__posxBr = { done: '', locked: false, priceLocked: false, armedUntil: 0, vendor: '' };
      return f.__posxBr;
    }
    /* القرار بيتفتح بس لحظة اختيار المورد (٨ ثواني)، وبعدها مفيش كتابة على الفاتورة دي.
       كده حتى لو أودو أعادت رسم الفورم أو اتحفظت، مفيش حاجة بترجع تظبط الخانة لوحدها. */
    function armBranch(name) {
      var st = brState();
      if (!st) return;
      name = String(name || '');
      if (!name || name === st.vendor) return;
      st.vendor = name; st.done = ''; st.locked = false; st.priceLocked = false;
      st.armedUntil = Date.now() + 8000;
    }
    function branchTouch(ev) {
      if (!ev || !ev.isTrusted) return;   /* اللي إحنا بنعمله مش لمسة إيد */
      var t = ev.target;
      if (!t || !t.closest) return;
      var st = brState();
      if (!st) return;
      try {
        if (t.closest('.o_field_widget[name="picking_type_id"]')) st.locked = true;
        if (t.closest('.o_field_widget[name="units_pricing"]')) st.priceLocked = true;
      } catch (e) {}
    }
    document.addEventListener('keydown', branchTouch, true);
    document.addEventListener('mousedown', branchTouch, true);
    var BRANCH_LABEL = { 'po.oscar': 'Oscar Branch: Receipts', 'po.suzan': 'Suzan Shokry: \u0627\u0644\u0625\u064a\u0635\u0627\u0644\u0627\u062a', 'po.matafy': 'Matafy Branch: Receipts' };
    var PRICELIST_LABEL = '';
    var BRANCH = {
      'po.oscar': /oscar|\u0623\u0648\u0633\u0643\u0627\u0631|\u0627\u0648\u0633\u0643\u0627\u0631/i,
      'po.suzan': /suzan|susan|\u0633\u0648\u0632\u0627\u0646/i,
      'po.matafy': /matafy|\u0645\u0637\u0627\u0641\u064a|\u0645\u0637\u0641\u0649/i
    };
    /* تنفيذ خطوات المفاتيح من غير ما تتشاف: بنخفي الخانة والقايمة اللي بتتفتح لحظة التنفيذ،
       وبعد ما نخلص بنرجّع كل حاجة زي ما كانت. الفورم بيوصل للحالة الصح من غير خطوات ظاهرة. */
    var quietTimer = null;
    /* إخفاء قايمة الفرع لحظة التنفيذ من غير ما نلمس الخانة. */
    function quietMenu() {
      try {
        if (!document.getElementById('__posxPoQuiet')) {
          var st0 = document.createElement('style');
          st0.id = '__posxPoQuiet';
          st0.textContent = '.o-autocomplete--dropdown-menu,.o-autocomplete--dropdown{visibility:hidden!important}';
          (document.head || document.documentElement).appendChild(st0);
        }
        setTimeout(function () {
          var s2 = document.getElementById('__posxPoQuiet');
          if (s2 && s2.parentNode) s2.parentNode.removeChild(s2);
        }, 3200);
      } catch (e) {}
    }
    function silently(host, fn) {
      var box = host && host.closest ? (host.closest('.o_field_widget') || host) : host;
      if (box && box.__posxQuiet) { try { fn(); } catch (e) {} return; }
      if (box) box.__posxQuiet = true;
      var st = document.getElementById('__posxPoQuiet');
      if (!st) {
        st = document.createElement('style');
        st.id = '__posxPoQuiet';
        st.textContent = '.o-autocomplete--dropdown-menu,.o-autocomplete--dropdown{visibility:hidden!important}';
        (document.head || document.documentElement).appendChild(st);
      }
      if (box) box.style.visibility = 'hidden';
      function restore() {
        /* بنرجّع الظهور دايمًا (مش للحالة اللي لقيناها)، عشان مايفضلش مخفي لو اتظبط أكتر من مرة. */
        if (box) { box.style.visibility = ''; box.__posxQuiet = false; }
        var s2 = document.getElementById('__posxPoQuiet');
        if (s2 && s2.parentNode) s2.parentNode.removeChild(s2);
      }
      if (quietTimer) clearTimeout(quietTimer);
      quietTimer = setTimeout(restore, 1200);
      try { fn(); } catch (e) {}
    }
    /* آخر قيمة كانت في الخانة قبل ما نلمسها — عشان لو الاختيار ماضبطش نرجّعها زي ما كانت
       وممنوع الخانة تفضل فاضية. */
    var branchKeep = '';
    function setBranch(name) {
      var re = BRANCH[name];
      if (!re) return;
      var inp = document.getElementById('picking_type_id');
      if (!inp) return;
      branchKeep = String(inp.value || '').trim();
      if (!branchKeep) {
        try { var w0 = inp.closest('.o_field_widget'); branchKeep = String((w0 && w0.innerText) || '').trim(); } catch (e) {}
      }
      /* خلاص ظابط: مابنعيدش تاني، وإلا كل محاولة بتفضّي الخانة وتفتح القايمة من جديد. */
      if (re.test(String(inp.value || ''))) return;
      /* بنحفظ مكان المؤشر قبل ما نلمس الخانة، ونرجّعه بعد ما نختار — عشان المؤشر يفضل
         في المورد زي ما هو متوقع بعد Enter. */
      var prev = document.activeElement;
      pendingBranch = name;
      pendingBranchName = BRANCH_LABEL[name] || '';
      /* بنخفي القايمة بس، مش الخانة نفسها: خانة مخفية مابتعرفش تاخد المؤشر، والقايمة
         مابتتفتحش، فالفرع مابيتظبطش. ده اللي كان بيخلي الفرع يفشل أحياناً. */
      quietMenu();
      openAndPick(name, prev);
    }
    function openAndPick(name, prev) {
      var re = BRANCH[name];
      var tries = 0, started = false;
      /* أودو بتعيد رسم الفورم بعد رد المورد، فالخانة اللي في إيدنا بتتشال من الصفحة والسهم
         عليها بيروح في الأرض — والقايمة مابتتفتحش، والخانة كانت تفضل فاضية. فبناخد الخانة
         الجديدة كل محاولة، وبنحاول تاني لو مالقيناش الفرع. */
      function attempt() {
        /* بنستنى الفورم تخلص إعادة الرسم بعد رد المورد — القايمة مابتتفتحش والخانة لسه
           بتتبني، وده اللي كان بيخلي المحاولة تفشل وتسيب الخانة فاضية. */
        if (!started) {
          started = true;
          setTimeout(attempt, 450);
          return;
        }
        var inp = document.getElementById('picking_type_id');
        if (!inp || !document.contains(inp)) {
          if (++tries < 6) { setTimeout(attempt, 200); return; }
          return;
        }
        tries++;
        try { inp.focus(); } catch (e) {}
        inp.value = '';
        fire(inp, 'input');
        /* قايمة التوصيل إلى مابتتفتحش بحقن القيمة لوحدها؛ أودو بتفتحها على سهم تحت. */
        try { inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })); } catch (e) {}
        /* بنلف على عناصر قايمة «التوصيل إلى» بس — قايمة المورد ممكن تكون لسه مفتوحة وفيها
           اسم فرع، وكنا بناخد منها عنصر ونحط المورد غلط ونحسب إن الفرع اتظبط.
           وبعد ١٢ محاولة بنرجّع اللي كان في الخانة وبنعيد المحاولة كلها. */
        var n = 0;
        (function poll() {
          var box = document.querySelector('.o_field_widget[name="picking_type_id"]');
          var items = (box || document).querySelectorAll('.o-autocomplete--dropdown-item');
          var hit = null;
          for (var i = 0; i < items.length; i++) {
            if (re.test(items[i].textContent)) { hit = items[i]; break; }
          }
          if (!hit) {
            if (++n < 12) { setTimeout(poll, 120); return; }
            void('  no item, tries=' + tries);
            try {
              var e3 = document.getElementById('picking_type_id') || inp;
              if (e3) { e3.value = branchKeep || ''; fire(e3, 'input'); }
            } catch (e) {}
            if (tries < 4) setTimeout(attempt, 250);
            return;
          }
          void('  click item: ' + String(hit.textContent || '').trim().slice(0, 30));
          try { hit.click(); } catch (e) {}
          var st2 = brState();
          if (st2) st2.done = pendingBranch || '';
          setTimeout(function () {
            try {
              if (prev && prev.focus && document.contains(prev) && prev.id !== 'picking_type_id' && prev.id !== 'pricelist_id') prev.focus();
              else { var p2 = document.getElementById('partner_id'); if (p2) p2.focus(); }
            } catch (e) {}
          }, 60);
        })();
        /* حرس: الخانة ممنوع تفضل فاضية. */
        [400, 1200, 2600].forEach(function (ms) {
          setTimeout(function () {
            try {
              var e2 = document.getElementById('picking_type_id');
              if (e2 && !String(e2.value || '').trim() && branchKeep) { e2.value = branchKeep; fire(e2, 'input'); }
            } catch (e) {}
          }, ms);
        });
      }
      attempt();
    }
    /* المفتاح بيفضل شغال طول ما هو مفتوح: كل فاتورة جديدة بتيجي بالمخزن الافتراضي بتاعه
       (سوزان)، فبنعيد الظبط على كل فاتورة — مش مرة واحدة وبس. */
    function makeBranch(name) {
      var timer = null, attempts = 0;
      function matches(s) { return BRANCH[name].test(String(s || '')); }
      function otherBranch(s) {
        for (var k in BRANCH) { if (Object.prototype.hasOwnProperty.call(BRANCH, k) && BRANCH[k].test(String(s || ''))) return true; }
        return false;
      }
      function tick() {
        var st = brState();
        if (!st) { attempts = 0; return; }
        /* هو لمس الخانة بإيده: خلاص، الخانة له. مفيش كتابة تانية على الفاتورة دي. */
        if (st.locked) { attempts = 0; return; }
        if (st.done === name) {
          attempts = 0;
          /* إحنا ظبطناها مرة، وهي دلوقتي على فرع تاني: يعني هو غيّرها بإيده. بنسيبها.
             (الخانة الفاضية أو «جار التحميل» مش تغيير منه، فمابنقفلش عليها.) */
          var cur0 = document.getElementById('picking_type_id');
          var v0 = cur0 ? String(cur0.value || '').trim() : '';
          if (v0 && !matches(v0) && otherBranch(v0)) st.locked = true;
          return;
        }
        /* فاتورة اتفتحت وفيها مورد من الأول: القرار لسه ماتاخدش، فبنتخده دلوقتي. */
        if (!st.vendor) armBranch(vendorName());
        /* بره لحظة القرار مفيش كتابة خالص. */
        if (Date.now() > st.armedUntil) { attempts = 0; return; }
        /* القرار واحد: الفرع بتاع المورد اللي على الفاتورة بس هو اللي بيتكلم. قبل كده كل
           موديول كان بيحاول يظبط الخانة على فرعه هو، فالتلاتة كانوا بيتخانقوا على «التوصيل إلى»
           وهو لسه مفيش مورد أصلاً، والخانة كانت بتتنقل لوحدها والقايمة تفضل مفتوحة. */
        if (branchForVendor() !== name) { attempts = 0; return; }
        /* الاسم المحفوظ ممكن يكون لسه اسم المورد القديم لحظة التغيير، فبنشوف اللي مكتوب في
           الخانة دلوقتي: لو بيقول مورد تاني، القسم ده مابيكتبش حاجة خالص. */
        var pInp = document.getElementById('partner_id');
        var liveName = pInp ? String(pInp.value || '').trim() : '';
        if (liveName && !matches(liveName)) { attempts = 0; return; }
        var inp = document.getElementById('picking_type_id');
        if (!inp) return;
        if (matches(inp.value)) { attempts = 0; st.done = name; return; }
        /* سقف للمحاولات: مفيش لوب بيفضل يفتح القايمة كل نص ثانية لو الحاجة مش موجودة.
           ده اللي كان ممكن يعلّق الشاشة. */
        if (attempts >= 8) { if (timer) { clearInterval(timer); timer = null; } closeBranchDropdown(); return; }
        attempts++;
        setBranch(name);
      }
      return {
        install: function () {
          attempts = 0;
          tick();
          if (timer) clearInterval(timer);
          timer = setInterval(tick, 500);
        },
        remove: function () {
          if (timer) { clearInterval(timer); timer = null; }
          closeBranchDropdown();
        }
      };
    }
    /* قايمة «التوصيل إلى» ممنوع تفضل مفتوحة بعد ما الفرع اتقرر. */
    function closeBranchDropdown() {
      try {
        var inp = document.getElementById('picking_type_id');
        if (!inp) return;
        var open = false;
        var items = document.querySelectorAll('.o-autocomplete--dropdown-item');
        for (var i = 0; i < items.length; i++) {
          if (items[i].getBoundingClientRect().height > 0) { open = true; break; }
        }
        if (!open) return;
        closePricelistDropdown(inp);
      } catch (e) {}
    }

    /* ---- 8ب) خصم أفاق ستور: 6.90% على كل سطر جديد ----
       أول ما يتضاف سطر (بالسكانر أو بالكتابة) بنحط الخصم على السطر 6.90 لو لسه صفر.
       لو هو كتب رقم بنفسه مابنلمسوش. */
    var DISC = '6.90';
    var discObs = null, discTimer = null;
    function isAfaq() {
      var n = norm(vendorName());
      return n.indexOf('\u0627\u0641\u0627\u0642') >= 0 && n.indexOf('\u0633\u062a\u0648\u0631') >= 0;
    }
    function setNumValue(el, v) {
      try {
        var d = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value');
        if (d && d.set) d.set.call(el, v); else el.value = v;
      } catch (e) { try { el.value = v; } catch (e2) {} }
      fire(el, 'input');
      fire(el, 'change');
    }
    function applyDiscount() {
      if (!document.querySelector('.o_form_view')) return;
      if (!isAfaq()) return;
      var rows = document.querySelectorAll('.o_field_widget[name="order_line"] tbody tr.o_data_row');
      for (var i = 0; i < rows.length; i++) {
        var td = rows[i].querySelector('td[name="discount"]');
        var inp = td && td.querySelector('input');
        if (!inp) continue;
        var cur = String(inp.value == null ? '' : inp.value).replace(/\s+/g, '');
        if (cur === '' || cur === '0' || cur === '0.0' || cur === '0.00') setNumValue(inp, DISC);
      }
    }
    /* الاسم بيفضل في خانة المورد لحظة صغيرة بعد الاختيار، فبنلقطه من الحدث نفسه بدل ما نستنى
       المؤقت يشوفه. */
    /* الاسم اللي اختاره بإيده بيظهر على طول وبيفضل ظاهر: أودو بتفضّي الخانة وهي مستنية رد
       الـonchange، فبنرجّع الاسم في نفس اللحظة ونثبّته لحد ما الرد يوصل (الرد بيحمل نفس الاسم،
       فمفيش حاجة بتقفز). لو هو بنفسه دخل الخانة يكتب، بنبطّل فوراً. */
    var holdTimer = null, pickFocusTimer = null, lastKeyAt = 0, lastVendorAction = 0;
    document.addEventListener('keydown', function (ev) {
      if (!ev || !ev.target || ev.target.id !== 'partner_id') return;
      lastKeyAt = Date.now();
      /* تأكيد المورد بالكيبورد (Enter أو Tab): أودو بتنفّذ الاختيار وما بتبعتش change،
         فبنستنى لحظة ونتأكد إن الخانة بقى فيها اسم، وبعدها ننزّل المؤشر على مرجع المورد. */
      /* مابنحركش المؤشر على طول: بنستنى الاسم يتأكد فعلاً — القايمة تتقفل والخانة تبقى
         فيها اسم المورد النهائي — وبعدها بننزل المؤشر مرة واحدة. */
      if (ev.key === 'Enter' || (ev.key === 'Tab' && !ev.shiftKey)) {
        var typed = String((ev.target && ev.target.value) || '');
        waitVendorConfirmed(typed);
      }
    }, true);
    /* نفس فكرة تثبيت الاسم، بس لأي خانة: بنكتب النص اللي اختاره على طول وبيفضل ظاهر
       لحد ما رد أودو يوصل — فالخانة مابتفضاش ولا بتتأخر ولا لحظة. */
    var fieldHolds = {};
    function holdText(id, text) {
      if (!id || !text) return;
      if (fieldHolds[id]) { clearInterval(fieldHolds[id]); fieldHolds[id] = null; }
      var end = Date.now() + 3500;
      function put() {
        var el = document.getElementById(id);
        if (!el) return;
        if (String(el.value || '') === text) return;
        if (document.activeElement === el && Date.now() - lastKeyAt < 400) return;
        try { el.value = text; } catch (e) {}
      }
      put();
      fieldHolds[id] = setInterval(function () {
        if (Date.now() > end) { clearInterval(fieldHolds[id]); fieldHolds[id] = null; return; }
        put();
      }, 16);
    }
    /* تغيير المخزن بإيده: النص يظهر على طول. */
    document.addEventListener('click', function (ev) {
      var t = ev && ev.target;
      if (!t || !t.closest) return;
      var item = t.closest('.o-autocomplete--dropdown-item');
      if (!item) return;
      var owner = item.closest('.o_field_widget');
      if (!owner || owner.getAttribute('name') !== 'picking_type_id') return;
      var name = String(item.textContent || '').trim();
      if (name) holdText('picking_type_id', name);
    }, true);
    function holdVendorName(name) {
      if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
      if (!name) return;
      var end = Date.now() + 3500;
      holdTimer = setInterval(function () {
        var el = document.getElementById('partner_id');
        if (!el || Date.now() > end) { clearInterval(holdTimer); holdTimer = null; return; }
        /* لو بيكتب بنفسه بنسيبه؛ لو الخانة فاضية بعد الاختيار بنرجّع الاسم على طول. */
        if (Date.now() - lastKeyAt < 300) return;
        if (!String(el.value || '').trim()) { try { el.value = name; } catch (e) {} }
      }, 40);
      var el = document.getElementById('partner_id');
      if (el && String(el.value || '').trim() === '' && document.activeElement !== el) { try { el.value = name; } catch (e) {} }
    }
    /* بيستنى لحد ما الاسم يتأكد: القايمة تكون اتقفلت والخانة فيها اسم نهائي (اتغيّر عن
       اللي كتبه، أو ثبت 300 مللي من غير قايمة). بعد كده المؤشر ينزل مرة واحدة. */
    var confirmWatch = null;
    /* مابننزلش المؤشر غير لما التأكيد يبان فعلاً. */
    function waitVendorConfirmed(typed) {
      if (confirmWatch) { clearInterval(confirmWatch); confirmWatch = null; }
      var startT = Date.now();
      try { window.__posxAwaitVendor = startT; } catch (e) {}
      confirmWatch = setInterval(function () {
        var p = document.getElementById('partner_id');
        if (!p) { clearInterval(confirmWatch); confirmWatch = null; return; }
        var val = String(p.value || '').trim();
        if (!val) return;
        if (dropdownOpen()) return;
        if (val !== String(typed || '').trim()) { clearInterval(confirmWatch); confirmWatch = null; try { window.__posxAwaitVendor = 0; } catch (e) {} vendorConfirmed(); return; }
        if (Date.now() - startT > 3000) { clearInterval(confirmWatch); confirmWatch = null; try { window.__posxAwaitVendor = 0; } catch (e) {} vendorConfirmed(); }
      }, 80);
    }
    function onVendorPick(ev) {
      var t = ev && ev.target;
      if (!t || !t.closest) return;
      var item = t.closest('.o-autocomplete--dropdown-item');
      if (!item) return;
      var w = field('partner_id');
      if (!w || !w.contains(item) && !item.closest('.o_field_widget[name="partner_id"]')) {
        /* القايمة بتترسم في نفس الخانة أو جنبها؛ لو مش بتاعة المورد بنسيبها. */
        var owner = item.closest('.o_field_widget');
        if (!owner || owner.getAttribute('name') !== 'partner_id') return;
      }
      var name = String(item.textContent || '').trim();
      if (!name) return;
      vCache = name;
      try { var pel = document.getElementById('partner_id'); if (pel) pel.value = name; } catch (e) {}
      holdVendorName(name);
      pinUntil = 0;
      armBranch(name);
      try { applyPricing(); } catch (e) {}
      try { branchTick(); } catch (e) {}
      /* ده تأكيد حقيقي: هو داس على اسم المورد بإيده. بننزل المؤشر بعد ما القايمة تقفل. */
      setTimeout(function () { try { vendorConfirmed(); } catch (e) {} }, 260);
    }
    function onPartnerInput(ev) {
      var t = ev && ev.target;
      if (t && t.id === 'partner_id' && t.value) {
        vCache = String(t.value).trim();
        holdVendorName(vCache);
        armBranch(vCache);
        /* خلاص اختار المورد: المسك على المورد بيقف، والمؤشر بيروح لرقم الفاتورة زي ما بيعمل. */
        pinUntil = 0;
        /* بعد ما يختار المورد، المؤشر يروح لوحده على رقم الفاتورة (مرجع المورّد) — زي ما بيعمل
           بإيده، بس من غير ما يدوس سهم تحت. بنستنى لحظة صغيرة لحد ما الرد يرجع، وبنسيبه لو
           هو نفسه اتحرك لخانة تانية. */
        try { window.__posxVendorAt = Date.now(); } catch (e) {}
        /* أول ما يختار المورد بنظبط على طول بدل ما نستنى المؤقت. */
        try { applyPricing(); } catch (e) {}
        try { if (typeof branchTick === 'function') branchTick(); } catch (e) {}
      }
    }
    function installDisc() {
      /* بس لحظة الاختيار (change) — مش مع كل حرف بيكتبه. الحرف وهو بيكتب كان بيشغّل التسعير
         والفرع، فيتحرك التركيز وتنزل القايمة من نفسها وهو لسه بيكتب. */
      document.addEventListener('change', onPartnerInput, true);
      /* أودو مش بتبعت change لما تختار من القايمة بالماوس، فبنلقط الاختيار نفسه. */
      document.addEventListener('click', onVendorPick, true);
      applyDiscount();
      if (!discObs) {
        discObs = new MutationObserver(function () { try { applyDiscount(); } catch (e) {} });
      }
      try {
        discObs.disconnect();
        var w = field('order_line');
        if (w) discObs.observe(w, { childList: true, subtree: true });
      } catch (e) {}
      discTimer = setInterval(applyDiscount, 900);
    }
    function removeDisc() {
      document.removeEventListener('change', onPartnerInput, true);
      document.removeEventListener('click', onVendorPick, true);
      if (discObs) { try { discObs.disconnect(); } catch (e) {} discObs = null; }
      if (discTimer) { clearInterval(discTimer); discTimer = null; }
    }

    /* ---- 9) رقم النسخة والترس على صفحة المشتريات ---- */
    var chip = null, chipTimer = null;
    function chipHost() {
      /* مكان معقول: جوه شريط الأدوات جنب مسار الصفحة، وبيسيب الشاشة لو مالقيش. */
      try {
        var bc = document.querySelector('.o_control_panel .o_breadcrumb') || document.querySelector('.o_control_panel .o_cp_top_left');
        if (bc && bc.parentNode) return bc.parentNode;
      } catch (e) {}
      return null;
    }
    function placeChip() {
      if (!chip) {
        chip = document.createElement('div');
        chip.id = '__posxPoChip';
        chip.style.cssText = 'display:inline-flex;align-items:center;gap:4px;margin:0 6px;vertical-align:middle;' +
          'background:#317faf;color:#fff;border-radius:3px;padding:2px 6px;box-shadow:0 1px 3px rgba(0,0,0,.2);' +
          'font:600 10.5px Tahoma,Arial,sans-serif;direction:ltr;user-select:none;z-index:5;';
        var v = document.createElement('span');
        v.id = '__posxPoChipVer';
        v.textContent = KEEP.version || '';
        chip.appendChild(v);
        var g = document.createElement('button');
        g.type = 'button';
        g.id = '__posxPoChipGear';
        g.title = '\u0627\u0644\u0623\u062f\u0648\u0627\u062a';
        g.textContent = '\u2699';
        g.style.cssText = 'border:0;background:transparent;color:#fff;font:400 13px/13px Tahoma;cursor:pointer;padding:0 2px;';
        g.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          try { window.__posxKeepPanel && window.__posxKeepPanel.open(); } catch (e) {}
        });
        chip.appendChild(g);
      }
      var host = chipHost();
      if (host) {
        if (chip.parentNode !== host) host.appendChild(chip);
        chip.style.position = 'static';
      } else if (chip.parentNode !== document.body) {
        chip.style.position = 'fixed';
        chip.style.left = '8px';
        chip.style.bottom = '8px';
        chip.style.zIndex = '99999';
        document.body.appendChild(chip);
      }
      var vv = document.getElementById('__posxPoChipVer');
      if (vv && vv.textContent !== (KEEP.version || '')) vv.textContent = KEEP.version || '';
    }
    function installChip() {
      placeChip();
      chipTimer = setInterval(placeChip, 1500);
    }
    function removeChip() {
      if (chipTimer) { clearInterval(chipTimer); chipTimer = null; }
      try { if (chip && chip.parentNode) chip.parentNode.removeChild(chip); } catch (e) {}
      chip = null;
    }

    /* ---- التسجيل: كل حاجة بمفتاح لوحدها ---- */
    KEEP.register({ name: 'po.enter', group: 'purchase', label: '\u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a: Enter = \u062c\u062f\u064a\u062f \u0648\u0627\u0644\u0645\u0624\u0634\u0631 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0631\u062f', install: installEnterList, remove: removeEnterList });
    KEEP.register({ name: 'po.nofocus', group: 'purchase', label: '\u0627\u0644\u0635\u0641\u062d\u0629 \u0645\u0627\u062a\u0641\u062a\u062d\u0634 \u0648\u0627\u0644\u0645\u0624\u0634\u0631 \u0641\u064a \u0627\u0644\u0628\u062d\u062b', install: installNoFocus, remove: removeNoFocus });
    KEEP.register({ name: 'po.down', group: 'purchase', label: '\u0633\u0647\u0645 \u062a\u062d\u062a: \u0645\u0646 \u0627\u0644\u0645\u0648\u0631\u062f \u0625\u0644\u0649 \u0631\u0642\u0645 \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629', install: installDown, remove: removeDown });
    KEEP.register({ name: 'po.tab', group: 'purchase', label: 'Tab: \u0645\u0646 \u0631\u0642\u0645 \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629 \u0625\u0644\u0649 \u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062a\u062c', install: installTab, remove: removeTab });
    KEEP.register({ name: 'po.new', group: 'purchase', label: 'Enter \u062c\u0648\u0647 \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629 = \u0641\u0627\u062a\u0648\u0631\u0629 \u062c\u062f\u064a\u062f\u0629', install: installEnterForm, remove: removeEnterForm });
    KEEP.register({ name: 'po.keyup', group: 'purchase', label: '\u0627\u0644\u0633\u0647\u0645 \u0648Tab \u0639\u0644\u0649 keyup (\u062a\u0641\u0627\u062f\u064a \u0627\u062e\u062a\u0635\u0627\u0631\u0627\u062a \u0623\u0648\u062f\u0648)', install: installKeyUp, remove: removeKeyUp });
    KEEP.register({ name: 'po.end', group: 'purchase', label: 'End = \u0627\u0639\u062a\u0645\u0627\u062f \u0627\u0644\u0643\u0644', install: installEnd, remove: removeEnd });
    KEEP.register({ name: 'po.checks', group: 'purchase', label: '\u0639\u0644\u0627\u0645\u062a\u064a\u0646 \u0627\u0644\u0635\u062d \u0628\u062a\u062a\u0641\u0639\u0651\u0644 \u0644\u0648\u062d\u062f\u0647\u0645', install: installChecks, remove: removeChecks });
    KEEP.register({ name: 'po.pricing', group: 'purchase', label: '\u0627\u0644\u062a\u0633\u0639\u064a\u0631 \u062d\u0633\u0628 \u0627\u0644\u0645\u0648\u0631\u062f', install: installPricing, remove: removePricing });
    var oscar = makeBranch('po.oscar'), suzan = makeBranch('po.suzan'), matafy = makeBranch('po.matafy');
    /* الفرع بيتظبط للفرع اللي اسم المورد بتاعه بس — مش التلاتة مع بعض.
       قبل كده كنا بنشغّل التلاتة، وكل واحد فيهم بيحاول ثمان مرات، فكل محاولة فاشلة كانت
       بتبعت name_search وonchange للسيرفر — وده كان بيأخر أي دوسة بعد فتح الفاتورة. */
    function branchForVendor() {
      var n = String(vendorName() || '');
      if (!n) return '';
      if (BRANCH['po.oscar'].test(n)) return 'po.oscar';
      if (BRANCH['po.suzan'].test(n)) return 'po.suzan';
      if (BRANCH['po.matafy'].test(n)) return 'po.matafy';
      return '';
    }
    /* قرار واحد للفرع على الفاتورة: بنطبّقه مرة واحدة لكل مورد، وبعد كده مابنلمسش الخانة
       خالص. قبل كده كل نداء كان بيعيد التركيب، فالتوصيل إلى كان بيتنقل بين الفروع لوحده. */
    var branchDoneFor = '';
    function stopBranches() {
      try { oscar.remove(); } catch (e) {}
      try { suzan.remove(); } catch (e) {}
      try { matafy.remove(); } catch (e) {}
    }
    function branchTick() {
      var st = brState();
      if (st && st.locked) return;
      var want = branchForVendor();
      if (want) armBranch(vendorName());
      if (!want) { branchDoneFor = ''; stopBranches(); return; }
      if (branchDoneFor === want) return;
      branchDoneFor = want;
      stopBranches();
      var mod = want === 'po.oscar' ? oscar : (want === 'po.suzan' ? suzan : matafy);
      if (KEEP.isOn(want)) { try { mod.install(); } catch (e) {} }
    }
    KEEP.register({ name: 'po.oscar', group: 'purchase', label: '\u0634\u0631\u0627\u0621 \u0623\u0648\u0633\u0643\u0627\u0631', startsOff: true, install: oscar.install, remove: oscar.remove });
    KEEP.register({ name: 'po.suzan', group: 'purchase', label: '\u0634\u0631\u0627\u0621 \u0633\u0648\u0632\u0627\u0646', startsOff: true, install: suzan.install, remove: suzan.remove });
    KEEP.register({ name: 'po.matafy', group: 'purchase', label: '\u0634\u0631\u0627\u0621 \u0645\u0637\u0627\u0641\u064a', startsOff: true, install: matafy.install, remove: matafy.remove });
    /* ---- الضريبة على السطر: 14 أو صفر، واحدة بس ----
       لما يختار واحدة والتانية لسه موجودة، التانية بتتشال لوحدها — من غير ما يلمس حاجة. */
    var TAX_14 = /14/, TAX_0 = /(^|\D)0(\.0+)?(%|\D|$)/;
    var taxKeep = '', taxBusy = false;
    function taxCell() {
      var a = document.activeElement;
      var c = a && a.closest ? a.closest('td[name="taxes_id"]') : null;
      if (c) return c;
      var cells = document.querySelectorAll('td[name="taxes_id"]');
      return cells[cells.length - 1] || null;
    }
    function taxTags(cell) {
      if (!cell) return [];
      var all = cell.querySelectorAll('.o_tag');
      var out = [];
      for (var i = 0; i < all.length; i++) { if (String(all[i].innerText || '').trim()) out.push(all[i]); }
      return out;
    }
    function dropTag(tag) {
      var x = tag.querySelector('a.o_delete, .o_delete');
      if (x) { try { x.click(); return true; } catch (e) {} }
      return false;
    }
    function fixTaxes() {
      if (taxBusy) return;
      var cell = taxCell();
      var tags = taxTags(cell);
      if (tags.length < 2) return;
      var t14 = null, t0 = null;
      for (var i = 0; i < tags.length; i++) {
        var txt = String(tags[i].innerText || '').trim();
        if (!t14 && TAX_14.test(txt)) t14 = tags[i];
        else if (!t0 && TAX_0.test(txt)) t0 = tags[i];
      }
      if (!t14 || !t0) return;
      var keep14 = taxKeep ? (TAX_14.test(taxKeep) && !TAX_0.test(taxKeep)) : false;
      taxBusy = true;
      try { dropTag(keep14 ? t0 : t14); } catch (e) {}
      setTimeout(function () { taxBusy = false; }, 600);
    }
    function onTaxClick(ev) {
      var t = ev && ev.target;
      if (!t || !t.closest) return;
      var item = t.closest('.o-autocomplete--dropdown-item, .dropdown-item');
      if (!item) return;
      var txt = String(item.textContent || '').trim();
      /* بس خيارات الضريبة نفسها. */
      if (!/Purchase/.test(txt) && !/(^|\D)14(\D|$)/.test(txt) && !/(^|\D)0(\D|$)/.test(txt)) return;
      taxKeep = txt;
      /* أودو بترجع الضريبة التانية من السيرفر بعد ثانية تقريبًا، فبنحاول كذا مرة. */
      [200, 500, 900, 1300, 1800, 2400].forEach(function (ms) {
        setTimeout(function () { try { fixTaxes(); } catch (e) {} }, ms);
      });
    }
    function installTax() { document.addEventListener('click', onTaxClick, true); document.addEventListener('mousedown', onTaxClick, true); }
    function removeTax() { document.removeEventListener('click', onTaxClick, true); document.removeEventListener('mousedown', onTaxClick, true); }
    KEEP.register({ name: 'po.tax', group: 'purchase', label: '\u0627\u0644\u0636\u0631\u064a\u0628\u0629 14 \u0623\u0648 \u0635\u0641\u0631 \u0648\u0627\u062d\u062f\u0629 \u0628\u0633', install: installTax, remove: removeTax });
    /* ---- الصفر مابينزلش على السطر ----
       صنف ضريبته صفر: السطر بينزل من غير أي ضريبة خالص — من السجل نفسه مش من الشاشة بس.
       وصنف ضريبته 14 بينزل بـ14 زي ما هو. */
    var ZERO_IDS = [7];
    var tax0On = false, tax0Orig = null;
    function zeroIdsFromCmd(cmds) {
      var ids = [];
      for (var i = 0; i < cmds.length; i++) {
        var c = cmds[i];
        if (!c) continue;
        if (c[0] === 5) ids = [];
        else if (c[0] === 4 || c[0] === 0) ids.push(c[1]);
        else if (c[0] === 6) ids = (c[2] || []).slice();
        else if (c[0] === 3) ids = ids.filter(function (x) { return x !== c[1]; });
      }
      return ids;
    }
    function loadZeroIds() {
      try {
        var x = new XMLHttpRequest();
        x.open('POST', '/web/dataset/call_kw/account.tax/search_read', true);
        x.setRequestHeader('Content-Type', 'application/json');
        x.onload = function () {
          try {
            var d = JSON.parse(x.responseText), rows = d && d.result, ids = [];
            if (rows && rows.length) for (var i = 0; i < rows.length; i++) { if (rows[i] && rows[i].id) ids.push(rows[i].id); }
            if (ids.length) ZERO_IDS = ids;
          } catch (e) {}
        };
        x.send(JSON.stringify({ jsonrpc: '2.0', method: 'call', params: { model: 'account.tax', method: 'search_read', args: [[['amount', '=', 0], ['amount_type', '=', 'percent'], ['type_tax_use', 'in', ['purchase', 'all']]]], kwargs: { fields: ['id', 'name'], limit: 20 } } }));
      } catch (e) {}
    }
    function rewriteTax(resp) {
      var d;
      try { d = JSON.parse(resp); } catch (e) { return resp; }
      var v = d && d.result && d.result.value;
      if (!v || !v.taxes_id || !v.taxes_id.length) return resp;
      var ids = zeroIdsFromCmd(v.taxes_id);
      if (ids.length !== 1 || ZERO_IDS.indexOf(ids[0]) < 0) return resp;
      v.taxes_id = [[5, 0, 0]];
      try { return JSON.stringify(d); } catch (e) { return resp; }
    }
    function patchXhr(x) {
      try {
        var t = rewriteTax(String(x.responseText || ''));
        if (t !== x.responseText) {
          try { Object.defineProperty(x, 'responseText', { value: t, configurable: true }); } catch (e) {}
          try { Object.defineProperty(x, 'response', { value: t, configurable: true }); } catch (e) {}
        }
      } catch (e) {}
    }
    function installTax0() {
      if (tax0On) return;
      tax0On = true;
      loadZeroIds();
      var P = XMLHttpRequest.prototype;
      tax0Orig = { open: P.open, send: P.send };
      P.open = function (m, u) { this.__k0u = u; return tax0Orig.open.apply(this, arguments); };
      P.send = function () {
        var x = this, u = String(this.__k0u || '');
        if (/purchase\.order\.line\/onchange/.test(u)) {
          var f = x.onload;
          x.onload = function () { patchXhr(x); if (f) return f.apply(this, arguments); };
          var rsc = x.onreadystatechange;
          x.onreadystatechange = function () { if (x.readyState === 4) patchXhr(x); if (rsc) return rsc.apply(this, arguments); };
          var al = x.addEventListener;
          x.addEventListener = function (type, fn, opt) {
            if (type === 'load' || type === 'readystatechange') {
              var g = fn;
              fn = function () { if (type !== 'readystatechange' || x.readyState === 4) patchXhr(x); return g.apply(this, arguments); };
            }
            return al.call(this, type, fn, opt);
          };
        }
        return tax0Orig.send.apply(this, arguments);
      };
    }
    function removeTax0() {
      if (!tax0On) return;
      tax0On = false;
      var P = XMLHttpRequest.prototype;
      if (tax0Orig) { P.open = tax0Orig.open; P.send = tax0Orig.send; tax0Orig = null; }
    }
    KEEP.register({ name: 'po.tax0', group: 'purchase', startsOff: true, label: '\u0634\u064a\u0644 \u0627\u0644\u0636\u0631\u064a\u0628\u0629 \u0635\u0641\u0631 \u0645\u0646 \u0627\u0644\u0633\u0637\u0631', install: installTax0, remove: removeTax0 });
    /* ---- قايمة الاختيار مفتوحة؟ (بنقيس الظهور مش الكلاس) ---- */
    function dropdownOpen() {
      var items = document.querySelectorAll('.o-autocomplete--dropdown-item');
      for (var i = 0; i < items.length; i++) {
        var r = items[i].getBoundingClientRect();
        if (r.width > 0 && r.height > 0) return true;
      }
      return false;
    }
    /* ---- Tab في أي خانة = سطر جديد والمؤشر على المنتج ----
       طول ما هو على الفاتورة، Tab بتفتح سطر جديد تحت وتوقف على خانة المنتج جاهزة للكتابة.
       مابتنفعش لو فيه نافذة مفتوحة أو قايمة اختيار مفتوحة (يعني لسه بيختار/بيكتب). */
    function lastProductInput() {
      var w = field('order_line');
      if (!w) return null;
      var rows = w.querySelectorAll('tbody tr.o_data_row');
      var row = rows[rows.length - 1];
      if (!row) return null;
      return row.querySelector('td[name="product_id"] input') || row.querySelector('.o_field_widget[name="product_id"] input');
    }
    /* ---- Enter بينزل على نفس الخانة في السطر اللي تحته ----
       واقف في الكمية واضرب Enter: الكمية في السطر اللي بعده. السعر كمان، والمنتج كمان.
       مفيش سطر تحت؟ نضيف واحد وندخل على نفس الخانة فيه. */
    function cellOf(el) {
      if (!el || !el.closest) return null;
      return el.closest('td[name]') || el.closest('.o_field_widget[name]');
    }
    function rowOf(el) {
      if (!el || !el.closest) return null;
      return el.closest('tr.o_data_row');
    }
    function focusCell(row, name) {
      if (!row || !name) return false;
      var c = row.querySelector('td[name="' + name + '"], .o_field_widget[name="' + name + '"]');
      if (!c) return false;
      var inp = c.querySelector('input, textarea');
      if (!inp) { try { c.click(); } catch (e) {} inp = c.querySelector('input, textarea'); }
      /* خانة مقفولة على سطر فاضي (السعر والكمية قبل ما يختار الصنف)؟ ننزل على المنتج
         في نفس السطر — أقرب خانة شغالة، والعمود اللي هو واقف فيه بيتحفظ لما يرجع له. */
      if (!inp || inp.disabled || inp.readOnly) {
        var pc = row.querySelector('td[name="product_id"] input, .o_field_widget[name="product_id"] input');
        if (pc) inp = pc;
      }
      if (!inp) return false;
      try { inp.focus(); } catch (e) {}
      try { if (inp.select) inp.select(); } catch (e) {}
      try { reveal(inp); } catch (e) {}
      return true;
    }
    function enterDown(ev) {
      var a = document.activeElement;
      var cell = cellOf(a), row = rowOf(a);
      if (!cell || !row) return false;
      var name = cell.getAttribute('name');
      if (!name) return false;
      var w = field('order_line');
      if (!w) return false;
      var rows = Array.prototype.slice.call(w.querySelectorAll('tbody tr.o_data_row'));
      var idx = rows.indexOf(row);
      if (idx < 0) return false;
      var next = rows[idx + 1];
      if (next) {
        ev.preventDefault(); ev.stopPropagation();
        /* السطر اللي تحت لسه من غير صنف؟ ننزل على المنتج بتاعه، مش على رقم. */
        var nc = next.querySelector('td[name="product_id"]');
        if (!nc || !String(nc.innerText || '').trim()) { focusCell(next, 'product_id'); return true; }
        focusCell(next, name);
        return true;
      }
      var before = rows.length;
      var t = addProductTarget();
      if (!t) return false;
      ev.preventDefault(); ev.stopPropagation();
      try { t.click(); } catch (e) { return true; }
      var n = 0, retried = false;
      var iv = setInterval(function () {
        if (++n > 60) { clearInterval(iv); return; }
        var rr = w.querySelectorAll('tbody tr.o_data_row');
        if (rr.length > before) {
          clearInterval(iv);
          var last = rr[rr.length - 1];
          /* السطر الجديد دايماً من غير صنف، فالمؤشر بيروح على المنتج مش على رقم. */
          if (!focusCell(last, 'product_id')) { var inp = lastProductInput(); if (inp) { try { inp.focus(); } catch (e) {} } }
          return;
        }
        if (!retried && n === 15) { retried = true; try { addProductTarget().click(); } catch (e) {} }
      }, 100);
      return true;
    }
    function onEnterAny(ev) {
      if (ev.key !== 'Enter' || ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (!document.querySelector('.o_form_view')) return;
      if (document.querySelector('.modal.d-block, .modal.show')) return;
      /* مرجع المورّد: Enter — سواء القارئ كتبه أو هو كتبه — بينزّل على سطر جديد علطول. */
      var refEl = document.activeElement;
      if (refEl && refEl.closest && refEl.closest('.o_field_widget[name="partner_ref"]')) {
        ev.preventDefault(); ev.stopPropagation();
        /* مفيش نزول تاني على مرجع المورد: المؤشر رايح على السطر الجديد. */
        refUntil = 0;
        if (refTimer) { clearTimeout(refTimer); refTimer = null; }
        try { refEl.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {}
        try { refEl.blur(); } catch (e) {}
        if (!ensureLines()) return;
        addLineAndFocus();
        return;
      }
      /* Enter جاي من قارئ الباركود؟ مانضيفش سطر — أودو تكمّل الصنف اللي اتكتب في الخانة. */
      if (Date.now() - (window.__posxScanAt || 0) < 700) return;
      if (dropdownOpen()) return;
      var a = document.activeElement;
      if (a && a.closest && a.closest('.o_field_widget[name="partner_id"]')) return;
      if (a && a.tagName === 'TEXTAREA') return;
      var cc = cellOf(a);
      if (cc && cc.getAttribute('name') === 'product_id' && a && String(a.value || '').trim()) return;
      /* مرجع المورّد: بنثبّت اللي فيه قبل ما ننزل على السطر الجديد. */
      if (a && a.closest && a.closest('.o_field_widget[name="partner_ref"]')) {
        try { a.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {}
        try { a.blur(); } catch (e) {}
      }
      /* فاتورة معتمدة؟ Enter هنا بتاع «فاتورة جديدة» مش بتاع سطر. */
      if (typeof invoiceApproved === 'function' && invoiceApproved()) return;
      if (enterDown(ev)) return;
      ev.preventDefault(); ev.stopPropagation();
      addLineAndFocus();
    }
    function lineCount() {
      var w = field('order_line');
      return w ? w.querySelectorAll('tbody tr.o_data_row').length : 0;
    }
    function onTabFirstLine(ev) {
      if (ev.key !== 'Tab' || ev.shiftKey || ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (!document.querySelector('.o_form_view')) return;
      if (document.querySelector('.modal.d-block, .modal.show')) return;
      if (dropdownOpen()) return;
      if (lineCount() > 0) return;
      var a = document.activeElement;
      if (a && a.closest && a.closest('.o_field_widget[name="partner_id"]')) return;
      if (a && a.tagName === 'TEXTAREA') return;
      if (!addProductTarget()) return;
      ev.preventDefault(); ev.stopPropagation();
      addLineAndFocus();
    }
    /* تاب المنتجات ممكن تكون مقفولة، وساعتها زرار «إضافة منتج» مش موجود أصلاً.
       بنفتح التاب الأول وبعدين نضيف. */
    function linesTabLink() {
      var links = document.querySelectorAll('.o_notebook .nav-link, .nav-tabs .nav-link');
      for (var i = 0; i < links.length; i++) {
        if (/المنتجات/.test(String(links[i].innerText || ''))) return links[i];
      }
      return null;
    }
    function ensureLines() {
      if (addProductTarget()) return true;
      var t = linesTabLink();
      if (t) { try { t.click(); } catch (e) {} }
      return !!addProductTarget();
    }
    /* المنتج في سطر جديد مش فيه input غير لما الخانة تتفتح. بنفتحها بالكليك وبعدين نركّز. */
    function focusProductCell(row) {
      if (!row) return false;
      var cell = row.querySelector('td[name="product_id"]') || row.querySelector('.o_field_widget[name="product_id"]');
      if (!cell) return false;
      var inp = cell.querySelector('input');
      if (!inp) { try { cell.click(); } catch (e) {} inp = cell.querySelector('input'); }
      if (!inp) return false;
      try { inp.focus(); } catch (e) {}
      try { reveal(inp); } catch (e) {}
      return document.activeElement === inp;
    }
    function addLineAndFocus() {
      var before = lineCount();
      if (!addProductTarget()) { var lt = linesTabLink(); if (lt) { try { lt.click(); } catch (e) {} } }
      var t2 = addProductTarget();
      if (!t2) {
        /* التاب لسه بتفتح: بنحاول تاني جوه الحلقة تحت بدل ما نرجع بفشل. */
        var tries0 = 0;
        var iv0 = setInterval(function () {
          if (++tries0 > 30) { clearInterval(iv0); return; }
          var tt = addProductTarget();
          if (!tt) { var l2 = linesTabLink(); if (l2 && tries0 % 5 === 0) { try { l2.click(); } catch (e) {} } return; }
          clearInterval(iv0);
          try { tt.click(); } catch (e) {}
          var w0 = 0;
          var iv1 = setInterval(function () {
            if (++w0 > 60) { clearInterval(iv1); return; }
            if (lineCount() > before) {
              clearInterval(iv1);
              var rr1 = field('order_line').querySelectorAll('tbody tr.o_data_row');
              var last1 = rr1[rr1.length - 1];
              var n1 = 0;
              var iv2 = setInterval(function () {
                if (++n1 > 30) { clearInterval(iv2); return; }
                if (focusProductCell(last1)) clearInterval(iv2);
              }, 100);
            }
          }, 100);
        }, 100);
        return true;
      }
      setTimeout(function () { try { t2.click(); } catch (e) {} }, 0);
      var tries = 0, retried = false;
      var iv = setInterval(function () {
        if (++tries > 70) { clearInterval(iv); return; }
        if (lineCount() > before) {
          clearInterval(iv);
          var rr0 = field('order_line').querySelectorAll('tbody tr.o_data_row');
          var last0 = rr0[rr0.length - 1];
          var n0 = 0;
          var iv3 = setInterval(function () {
            if (++n0 > 30) { clearInterval(iv3); return; }
            if (focusProductCell(last0)) clearInterval(iv3);
          }, 100);
          return;
        }
        if (!retried && tries === 15) { retried = true; try { addProductTarget().click(); } catch (e) {} }
      }, 100);
      return true;
    }
    /* ---- Delete على سطر جديد فاضي = يشيله ----
       لو المؤشر في سطر لسه مافيهوش صنف، Delete بيشيل السطر. لو فيه صنف أو فيه كتابة،
       مابنلمسش حاجة عشان مايتشالش بالغلط. */
    function rowDeleteButton(row) {
      if (!row) return null;
      return row.querySelector('td.o_list_record_remove button, .o_list_record_remove button, button[name="delete"]');
    }
    function onDeleteKey(ev) {
      if (ev.key !== 'Delete') return;
      if (!document.querySelector('.o_form_view')) return;
      if (document.querySelector('.modal.d-block, .modal.show')) return;
      var a = document.activeElement;
      if (a && a.tagName === 'INPUT' && String(a.value || '').trim()) return;
      if (a && a.tagName === 'TEXTAREA' && String(a.value || '').trim()) return;
      var row = a && a.closest ? a.closest('tr.o_data_row') : null;
      if (!row) {
        var w = field('order_line');
        var rs = w ? w.querySelectorAll('tbody tr.o_data_row') : [];
        row = rs[rs.length - 1] || null;
      }
      if (!row) return;
      var pc = row.querySelector('td[name="product_id"]');
      if (pc && String(pc.innerText || '').trim()) return;
      var b = rowDeleteButton(row);
      if (!b) return;
      ev.preventDefault(); ev.stopPropagation();
      try { b.click(); } catch (e) {}
    }
    /* Tab بقى زي ما هو في أودو: مابنعملش بيه سطور خلاص — اللي بيعمل كده هو Enter. */
    function installTabAny() { window.addEventListener('keydown', onEnterAny, true); window.addEventListener('keydown', onDeleteKey, true); }
    function removeTabAny() { window.removeEventListener('keydown', onEnterAny, true); window.removeEventListener('keydown', onDeleteKey, true); }
    KEEP.register({ name: 'po.tabline', group: 'purchase', label: 'Tab \u0641\u064a \u0623\u064a \u062e\u0627\u0646\u0629 = \u0633\u0637\u0631 \u062c\u062f\u064a\u062f \u0648\u0627\u0644\u0645\u0624\u0634\u0631 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u062a\u062c', install: installTabAny, remove: removeTabAny });
    KEEP.register({ name: 'po.disc', group: 'purchase', label: '\u062e\u0635\u0645 \u0623\u0641\u0627\u0642 \u0633\u062a\u0648\u0631 6.90% \u0639\u0644\u0649 \u0643\u0644 \u0633\u0637\u0631', install: installDisc, remove: removeDisc });
    KEEP.register({ name: 'po.chip', group: 'purchase', label: '\u0631\u0642\u0645 \u0627\u0644\u0646\u0633\u062e\u0629 \u0648\u0627\u0644\u062a\u0631\u0633 \u0639\u0644\u0649 \u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a', install: installChip, remove: removeChip });

    /* أي خطأ في القسم ده بيبان في الشريحة نفسها بدل ما الصفحة تفضل ساكتة. */
    function showChipError(msg) {
      try {
        if (!chip) return;
        var v = document.getElementById('__posxPoChipVer');
        if (v) v.textContent = (KEEP.version || '') + ' \u2014 \u062e\u0637\u0623';
        chip.style.background = '#b3261e';
        chip.title = String(msg || '').slice(0, 200);
      } catch (e) {}
    }

    function installAll() {
      /* مفاتيح المخزن كمان: من غيرها المفتاح اللي فتحه بيتنسي مع أول تحديث للصفحة، والفاتورة
         الجديدة بترجع لمخزنها الافتراضي (سوزان) — وده اللي حصل عنده. */
      /* بنشغّل كل اللي اتسجّل فعلاً، مش قائمة أسماء ثابتة — عشان أي مفتاح جديد يتشغّل
         من غير ما حد ينسى يضيفه هنا. */
      var names = ['po.enter', 'po.down', 'po.tab', 'po.keyup', 'po.new', 'po.end', 'po.checks', 'po.pricing', 'po.disc', 'po.chip', 'po.nofocus', 'po.oscar', 'po.suzan', 'po.matafy', 'po.tax', 'po.tax0', 'po.tabline'];
      for (var i = 0; i < KEEP.entries.length; i++) {
        if (names.indexOf(KEEP.entries[i].name) < 0) names.push(KEEP.entries[i].name);
      }
      for (var j = 0; j < names.length; j++) {
        try { KEEP.apply(names[j]); } catch (e) { showChipError(e && e.message); }
      }
    }
    /* الصفحة ممكن تكون لسه بتفتح وقت الكليك، فبنحاول تاني بهدوء لحد دقيقة، وبعدها بنبطّل. */
    var tries = 0;
    function tryInstall() {
      if (isPurchasePage()) { installAll(); return; }
      if (++tries > 60) return;
      setTimeout(tryInstall, 1000);
    }
    tryInstall();
  })();

  /* =====================================================================================
     القسم 30 — الكمية المكتوبة وبوباب الدفعات مفتوح (lot.qty) و Esc يقفل البوباب (lot.esc).

     لو الكاشير كتب الكمية قبل ما يختار الدفعة، التل بيحط الرقم على السطر القديم اللي كان
     متحدد، والسطر الجديد بيتعمل بكمية 1. يعني «كتبت 4 واتحفظ 1».

     إزاي: بناخد صورة لكميات السطور أول ما بوباب الدفعات يفتح. أي سطر كميته اتغيرت والبوباب
     مفتوح بنرجّعها زي ما كانت وبنحفظ الرقم اللي اتكتب. أول ما البوباب يتقفل ويبقى في سطر
     جديد، بنحط الرقم اللي اتكتب على السطر الجديد — والتل نفسه هو اللي يرفض لو الدفعة مش
     كفاية، زي ما بيحصل لما الرقم يتكتب بعد اختيار الدفعة.
     ===================================================================================== */
  (function lotQty() {
    var timer = null, snap = null, typed = null, buf = '', clickFn = null, keyFn = null;

    /* الرقم اللي بيتكتب على النمباد وبوباب الدفعات مفتوح: بنجمّعه إحنا من الدوسات، لأن
       مفيش سطر جديد لسه عشان التل يحط عليه الرقم. */
    function numpadButton(el) {
      try {
        var n = el && el.closest ? el.closest('.sh_product_numpad, .numpad') : null;
        if (!n) return null;
        var b = el.closest('button, .button, div');
        var txt = b ? String(b.innerText || '').trim() : '';
        if (!txt) return null;
        return txt;
      } catch (e) { return null; }
    }
    function onClick(ev) {
      if (!lotPopup()) { buf = ''; return; }
      var txt = numpadButton(ev.target);
      if (!txt) return;
      if (/^[0-9]$/.test(txt)) { buf += txt; if (buf.length > 6) buf = buf.slice(-6); return; }
      if (txt === '.') { if (buf.indexOf('.') < 0) buf += '.'; return; }
      if (/\u0627\u0644\u0643\u0645\u064a\u0629/.test(txt)) {
        var v = Number(buf);
        if (!isNaN(v) && v > 0) typed = v;
        buf = '';
      }
    }
    function onKey(ev) {
      if (!lotPopup()) return;
      var k = ev.key || '';
      if (/^[0-9]$/.test(k)) { buf += k; if (buf.length > 6) buf = buf.slice(-6); }
      else if (ev.keyCode === 13 || ev.keyCode === 8) { if (ev.keyCode === 8) buf = ''; }
    }

    function lotPopup() {
      try {
        var ps = document.querySelectorAll('.popup-text, .popup');
        for (var i = 0; i < ps.length; i++) {
          var p = ps[i];
          if (p.classList.contains('oe_hidden')) continue;
          var st = getComputedStyle(p);
          if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
          if (p.getBoundingClientRect().height < 10) continue;
          if (p.querySelector('#product_lots') || p.querySelector('.product_lot_line')) return p;
        }
      } catch (e) {}
      return null;
    }
    function order() {
      try { return KEEP.pos && KEEP.pos() && KEEP.pos().get_order && KEEP.pos().get_order(); } catch (e) { return null; }
    }
    function lines() {
      var o = order();
      try { return o ? o.get_orderlines() : []; } catch (e) { return []; }
    }
    function qtyOf(l) {
      try { return Number(l.get_quantity ? l.get_quantity() : 0); } catch (e) { return 0; }
    }
    function take() {
      var ls = lines(), out = [];
      for (var i = 0; i < ls.length; i++) out.push({ l: ls[i], q: qtyOf(ls[i]) });
      return out;
    }
    function tick() {
      try {
        var pop = lotPopup();
        if (pop) {
          if (!snap) { snap = take(); }
          for (var i = 0; i < snap.length; i++) {
            var it = snap[i], q = qtyOf(it.l);
            if (q !== it.q) {
              typed = q;
              try { it.l.set_quantity(it.q); } catch (e) {}
            }
          }
          return;
        }
        if (!snap && !typed) return;
        var before = snap ? snap.length : lines().length, was = typed;
        snap = null; typed = null; buf = '';
        if (!was || was <= 0) return;
        var ls = lines();
        if (ls.length <= before) return;
        var nl = ls[ls.length - 1];
        try { if (qtyOf(nl) !== was) nl.set_quantity(was); } catch (e) {}
      } catch (e) {}
    }
    function start() {
      if (!timer) timer = setInterval(tick, 80);
      if (!clickFn) { clickFn = onClick; document.addEventListener('click', clickFn, true); }
      if (!keyFn) { keyFn = onKey; window.addEventListener('keydown', keyFn, true); }
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      if (clickFn) { document.removeEventListener('click', clickFn, true); clickFn = null; }
      if (keyFn) { window.removeEventListener('keydown', keyFn, true); keyFn = null; }
      snap = null; typed = null; buf = '';
    }

    KEEP.register({
      name: 'lot.qty',
      group: 'nav',
      label: '\u0627\u0644\u0643\u0645\u064a\u0629 \u0627\u0644\u0645\u0643\u062a\u0648\u0628\u0629 \u0642\u0628\u0644 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u062f\u0641\u0639\u0629 \u0628\u062a\u062a\u062d\u0641\u0637 \u0639\u0644\u0649 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u062c\u062f\u064a\u062f',
      install: start,
      remove: stop
    });
    KEEP.apply('lot.qty');
  })();

  /* Esc على بوباب الدفعات = نفس زر الإلغاء: البوباب يتقفل، والمؤشر يرجع على نفس السطر
     اللي كان واقف عليه قبل ما البوباب يفتح. */
  (function lotEsc() {
    var on = false, keyFn = null, lastLine = null, timer = null;

    function lotPopup() {
      try {
        var ps = document.querySelectorAll('.popup-text, .popup');
        for (var i = 0; i < ps.length; i++) {
          var p = ps[i];
          if (p.classList.contains('oe_hidden')) continue;
          var st = getComputedStyle(p);
          if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
          if (p.getBoundingClientRect().height < 10) continue;
          if (p.querySelector('#product_lots') || p.querySelector('.product_lot_line')) return p;
        }
      } catch (e) {}
      return null;
    }
    function order() {
      try { return KEEP.pos && KEEP.pos() && KEEP.pos().get_order && KEEP.pos().get_order(); } catch (e) { return null; }
    }
    /* بنفتكر السطر اللي كان متحدد قبل ما البوباب يفتح */
    function remember() {
      var pop = lotPopup();
      if (pop) {
        if (!lastLine) {
          try {
            var o = order();
            var l = o && o.get_selected_orderline ? o.get_selected_orderline() : null;
            if (l) lastLine = l;
          } catch (e) {}
        }
        return;
      }
      lastLine = null;
    }
    function onKey(ev) {
      if (!on) return;
      if (ev.key !== 'Escape' && ev.keyCode !== 27) return;
      var pop = lotPopup();
      if (!pop) return;
      var cancel = null;
      try {
        var bs = pop.querySelectorAll('.button, button');
        for (var i = 0; i < bs.length; i++) {
          if (/\u0625\u0644\u063a\u0627\u0621|\u0627\u0644\u063a\u0627\u0621|Cancel/i.test(bs[i].innerText || '')) { cancel = bs[i]; break; }
        }
      } catch (e) {}
      if (!cancel) return;
      ev.preventDefault();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      try { cancel.click(); } catch (e) {}
      var back = lastLine;
      setTimeout(function () {
        try {
          var o = order();
          if (back && o && o.select_orderline && o.get_orderlines().indexOf(back) > -1) o.select_orderline(back);
        } catch (e) {}
      }, 250);
    }
    function start() {
      if (on) return;
      on = true;
      keyFn = onKey;
      window.addEventListener('keydown', keyFn, true);
      timer = setInterval(remember, 150);
    }
    function stop() {
      on = false;
      if (keyFn) { window.removeEventListener('keydown', keyFn, true); keyFn = null; }
      if (timer) { clearInterval(timer); timer = null; }
      lastLine = null;
    }
    KEEP.register({
      name: 'lot.esc',
      group: 'nav',
      label: 'Esc \u0639\u0644\u0649 \u0628\u0648\u0628\u0627\u0628 \u0627\u0644\u062f\u0641\u0639\u0627\u062a = \u0625\u0644\u063a\u0627\u0621\u060c \u0648\u0627\u0644\u0645\u0624\u0634\u0631 \u064a\u0631\u062c\u0639 \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0633\u0637\u0631',
      install: start,
      remove: stop
    });
    KEEP.apply('lot.esc');
  })();


  /* =====================================================================================
     القسم 31 — أرقام النمباد على السطر (numpad.replace).

     التل بيلزق الرقم الجديد على القديم لما الرقم اللي قبله يترفض (مثلاً السطر 4، بيدوس 2
     وبعدها الكمية → بيبني 42، يترفض، والرقمين بيفضلوا في البافر، فأي رقم بعده بيتلزق).
     إحنا بنجمّع الرقم من دوسات النمباد، ولما «الكمية» تتضغط بنحط الرقم اللي اتكتب على السطر
     بالظبط — لو التل قبله أو رفضه، السطر بيبقى هو الرقم اللي الكاشير قصده.
     ===================================================================================== */
  (function numpadReplace() {
    var buf = '', clickFn = null, timer = null;

    function line() {
      try {
        var o = KEEP.pos && KEEP.pos() && KEEP.pos().get_order && KEEP.pos().get_order();
        if (!o) return null;
        var l = o.get_selected_orderline ? o.get_selected_orderline() : null;
        if (!l) { var ls = o.get_orderlines(); l = ls.length ? ls[ls.length - 1] : null; }
        return l || null;
      } catch (e) { return null; }
    }
    function lotPopupOpen() {
      try {
        var ps = document.querySelectorAll('.popup-text, .popup');
        for (var i = 0; i < ps.length; i++) {
          var p = ps[i];
          if (p.classList.contains('oe_hidden')) continue;
          var st = getComputedStyle(p);
          if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
          if (p.getBoundingClientRect().height < 10) continue;
          if (p.querySelector('#product_lots') || p.querySelector('.product_lot_line')) return true;
        }
      } catch (e) {}
      return false;
    }
    function onClick(ev) {
      try {
        var t = ev.target;
        if (!t || !t.closest) return;
        var n = t.closest('.sh_product_numpad, .numpad');
        if (!n) { buf = ''; return; }
        var b = t.closest('button, .button, div');
        var txt = b ? String(b.innerText || '').trim() : '';
        if (!txt) return;
        if (/^[0-9]$/.test(txt)) { buf += txt; if (buf.length > 6) buf = buf.slice(-6); return; }
        if (txt === '.') { if (buf.indexOf('.') < 0) buf += '.'; return; }
        if (!/\u0627\u0644\u0643\u0645\u064a\u0629/.test(txt)) { buf = ''; return; }
        var want = Number(buf);
        buf = '';
        if (!want || isNaN(want) || want <= 0) return;
        if (lotPopupOpen()) return;                 /* بوباب الدفعات له مساره هو */
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          timer = null;
          try {
            var l = line();
            if (!l) return;
            var cur = Number(l.get_quantity ? l.get_quantity() : 0);
            if (cur !== want) l.set_quantity(want);
          } catch (e) {}
        }, 120);
      } catch (e) {}
    }
    function start() { if (!clickFn) { clickFn = onClick; document.addEventListener('click', clickFn, true); } }
    function stop() {
      if (clickFn) { document.removeEventListener('click', clickFn, true); clickFn = null; }
      if (timer) { clearTimeout(timer); timer = null; }
      buf = '';
    }
    KEEP.register({
      name: 'numpad.replace',
      group: 'cart',
      label: '\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0646\u0645\u0628\u0627\u062f: \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0645\u0643\u062a\u0648\u0628 \u0628\u064a\u062d\u0644 \u0645\u0643\u0627\u0646 \u0627\u0644\u0642\u062f\u064a\u0645 \u0645\u0634 \u0628\u064a\u0644\u0632\u0642 \u0639\u0644\u064a\u0647',
      install: start,
      remove: stop
    });
    KEEP.apply('numpad.replace');
  })();


  /* =====================================================================================
     القسم 32 — أمر جديد: المؤشر بيروح على بحث الأصناف (neworder.focus).

     بعد التصديق و«طلب جديد» كان المؤشر بيفضل على لا حاجة، فالكاشير لازم يدوس بالماوس على
     خانة البحث قبل ما يكتب. بنلاحظ إن الطلب اتغيّر (uid جديد) وبعدها بنحط المؤشر في خانة
     بحث الأصناف — بس لو مفيش بوباب مفتوح ومفيش خانة تانية المؤشر واقف فيها.
     ===================================================================================== */
  (function newOrderFocus() {
    var timer = null, lastUid = null;

    function order() {
      try { return KEEP.pos && KEEP.pos() && KEEP.pos().get_order && KEEP.pos().get_order(); } catch (e) { return null; }
    }
    function saleScreen() {
      try {
        var s = document.querySelector('.product-screen');
        if (!s || s.classList.contains('oe_hidden')) return false;
        return s.getBoundingClientRect().height > 10;
      } catch (e) { return false; }
    }
    function popupOpen() {
      try {
        var ps = document.querySelectorAll('.popup, .modal');
        for (var i = 0; i < ps.length; i++) {
          var p = ps[i];
          if (p.classList.contains('oe_hidden')) continue;
          var st = getComputedStyle(p);
          if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
          if (p.getBoundingClientRect().height > 10) return true;
        }
      } catch (e) {}
      return false;
    }
    function prodInput() {
      try {
        var i = document.querySelector('input[placeholder*="\u0627\u0644\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a"]');
        if (!i) return null;
        var r = i.getBoundingClientRect();
        return r.height > 4 ? i : null;
      } catch (e) { return null; }
    }
    function tick() {
      try {
        var o = order();
        if (!o) return;
        var uid = o.uid || o.id || o.cid;
        if (lastUid === null) { lastUid = uid; return; }
        if (uid === lastUid) return;
        lastUid = uid;
        setTimeout(function () {
          try {
            if (!saleScreen() || popupOpen()) return;
            var a = document.activeElement;
            var ok = !a || a === document.body || (a.className && String(a.className).indexOf('order-container') > -1);
            if (!ok) return;
            var i = prodInput();
            if (i) { i.focus(); }
          } catch (e) {}
        }, 500);
      } catch (e) {}
    }
    function start() { if (!timer) timer = setInterval(tick, 400); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } lastUid = null; }
    KEEP.register({
      name: 'neworder.focus',
      group: 'nav',
      label: '\u0623\u0645\u0631 \u062c\u062f\u064a\u062f: \u0627\u0644\u0645\u0624\u0634\u0631 \u0628\u064a\u0631\u0648\u062d \u0639\u0644\u0649 \u0628\u062d\u062b \u0627\u0644\u0623\u0635\u0646\u0627\u0641',
      install: start,
      remove: stop
    });
    KEEP.apply('neworder.focus');
  })();


})();
