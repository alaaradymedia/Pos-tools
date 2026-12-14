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
     1. سجل الميزات ومفاتيحها: كل ميزة تحت ليها مفتاح لوحدها، والمقفول معناه إن أثر الميزة
        اتشال فعلاً مش اتخفي. مفيش مفتاح رئيسي: الـbookmark هو التشغيل، وعمل تحديث للصفحة هو
        الإطفاء الحقيقي.
     2. البحث بتاعنا: بحث بالبادئة بالاسم والكود والباركود، والتابات التلاتة
        (الكل / أصناف فيها رصيد / أصناف بدون رصيد)، والمؤشر جوه خانة البحث أول ما الشاشة تفتح.
     3. رقم النسخة تحت اللوجو.
     4. إجمالي الشيفت.
     5. زر التحديث: أيقونة تجيب الأصناف من السيرفر من غير إعادة تحميل.

   لسه مش في الملف: تغيير طريقة الدفع، والمرتجع بالوحدات.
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

     شكل المدخل، خمس خانات:
       name     اسم ثابت للميزة، مثال:
                search.tabs
       group    العنوان اللي بيقعد تحته، مثال:
                search
       label    اللي بيقراه على الشاشة
       install  بيشغّل الميزة، ولازم يكون آمن لو اتنفّذ مرتين
       remove   بيقفلها، ولازم يشيل كل حاجة عملها التشغيل، عشان التيل يتصرف كأن الميزة ما كانتش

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
  KEEP.install = function (name) {
    var e = findEntry(name);
    if (!e || e.on) return false;
    try { e.install(); } catch (err) { return false; }
    e.on = true;
    return true;
  };
  KEEP.remove = function (name) {
    var e = findEntry(name);
    if (!e || !e.on) return false;
    try { e.remove(); } catch (err) {}
    e.on = false;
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

  /* مفيش مفتاح رئيسي بقصد طول ما إحنا شغالين بالـbookmarklet: كليك الـbookmark بيشغّل كل حاجة،
     وrefresh للصفحة هو الإطفاء الحقيقي — الصفحة بترجع زي ما كانت ومفيش فيها أي حاجة من الملف ده.
     اللي موجود مفتاح لكل ميزة، عشان ميزة واحدة تتقفل من غير ما الباقي يضيع. */
  window.__posxKeepSwitch = {
    install: KEEP.install,
    remove: KEEP.remove,
    group: KEEP.group,
    list: function () {
      var out = {};
      for (var i = 0; i < KEEP.entries.length; i++) {
        out[KEEP.entries[i].name] = { on: KEEP.entries[i].on, group: KEEP.entries[i].group, label: KEEP.entries[i].label };
      }
      return out;
    }
  };
  try { document.documentElement.setAttribute('data-posx-keep', 'on'); } catch (e) {}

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
      var dc = String(p.default_code || '').toLowerCase();
      var bc = String(p.barcode || '').toLowerCase();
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
      templateStock = null;
      try { localStorage.setItem(MODE_KEY, m); } catch (e) {}
      window.__posxStockMode = m;
      paintTabs();
      rerender();
    }
    function passesMode(db, p, m) {
      if (m === 'all') return true;
      var q = stockOf(p);
      if (m === 'in') return (q === null) ? true : (q > 0 || siblingHasStock(db, p));
      return (q === null) ? true : (q <= 0);
    }

    /* ---- البحث نفسه: التيل بينادي ده لكل تصنيف ولكل استعلام. */
    var cache = { key: null, value: null };
    function ourSearch(categoryId, query) {
      var db = this;
      var q = parseQuery(query);
      var m = mode();
      if (!q) {
        /* خانة فاضية معناها قائمة التصنيف العادية، ومفلترة بالتاب بس. */
        var all = db.product_by_category_id[categoryId] || [];
        var out = [];
        for (var i = 0; i < all.length; i++) {
          var p0 = db.product_by_id[all[i]];
          if (!p0 || !p0.active || !p0.available_in_pos) continue;
          if (!passesMode(db, p0, m)) continue;
          out.push(p0);
        }
        out.sort(byName);
        return out.slice(0, db.limit || 100);
      }
      var key = categoryId + '|' + m + '|' + (db.product_by_category_id[categoryId] || []).length + '|' + q.raw;
      if (cache.key === key && Date.now() - cache.at < 1500) return cache.value.slice();
      var ids = db.product_by_category_id[categoryId] || [];
      var hits = [];
      for (var j = 0; j < ids.length; j++) {
        var p = db.product_by_id[ids[j]];
        if (!p || !p.active || !p.available_in_pos) continue;
        var nm = stripPackWords(normalize(nameOf(p)));
        if (!nameMatches(nm, q) && !codeMatches(p, q)) continue;
        if (!passesMode(db, p, m)) continue;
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
        var list = original.call(this, categoryId);
        var m = mode();
        if (m === 'all' || !list) return list;
        var out = [];
        for (var i = 0; i < list.length; i++) {
          if (passesMode(this, list[i], m)) out.push(list[i]);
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
        try { return ourSearch.call(this, categoryId, query); }
        catch (e) { return original.call(this, categoryId, query); }
      };
      db.__posxKeepSearch = true;
      installed.push([db, original]);
      return true;
    }

    /* ---- التابات على الشاشة: تلات أزرار صغيرة فوق قائمة الأصناف. */
    var tabsEl = null;
    function searchInput() {
      return document.querySelector('.products-widget-control .pos-search-bar input') ||
             document.querySelector('.products-widget-control .search-box input') ||
             document.querySelector('.pos-search-bar input');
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
    function focusSearch() {
      var inp = searchInput();
      if (!inp || focused) return;
      if (document.querySelector('.modal-dialog .popup, .popup.popup-text')) return;
      try { inp.focus(); inp.select && inp.select(); focused = true; } catch (e) {}
    }

    /* ---- التسخين: بعد ما الشاشة تستقر، بنمشي على الكتالوج مرة واحدة بمطابقنا وبنبني خريطة
       الرصيد، عشان أول بحث عنده يبقى دافي. بيجري في وقت الخمول، ومش بيغيّر حاجة على الشاشة،
       وبيقف في اللحظة اللي القسم يتقفل فيها. */
    var warmTimer = null;
    function warmUp() {
      warmTimer = null;
      if (!KEEP.isOn('search.match')) return;
      var db = KEEP.db();
      if (!db) return;
      try {
        buildTemplateStock(db);
        var ids = db.product_by_category_id[0] || [];
        for (var i = 0; i < ids.length; i++) {
          var p = db.product_by_id[ids[i]];
          if (!p) continue;
          nameOf(p); stockOf(p); stripPackWords(normalize(nameOf(p)));
        }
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
      if (!installSearch()) return false;
      window.__posxStockMode = mode();
      ensureTabs();
      focusSearch();
      if (window.MutationObserver && document.body) {
        var obs = new MutationObserver(function () {
          ensureTabs();
          if (!focused) focusSearch();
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

    /* مدخلين تحت نفس العنوان: البحث نفسه، والتابات اللي بتفلتره. كل واحد بيتقفل من غير التاني. */
    KEEP.register({
      name: 'search.match',
      group: 'search',
      label: '\u0628\u062d\u062b \u0627\u0644\u0623\u0635\u0646\u0627\u0641',
      install: startFeature,
      remove: stopFeature
    });
    KEEP.install('search.match');
    KEEP.removeSearch = stopFeature;

    /* التابات مدخل لوحدها: تتقفل والبحث يفضل شغال، والعكس. والتاب هي كمان اللي بتفلتر القائمة
       لما الخانة تكون فاضية، فالفلتر ده بيتحط ويتشال معاها. */
    function installTabs() {
      var db = KEEP.db();
      if (db) installCategoryFilter(db);
      ensureTabs();
      if (!KEEP._tabsObserver && window.MutationObserver && document.body) {
        KEEP._tabsObserver = new MutationObserver(function () {
          ensureTabs();
          if (!focused) focusSearch();
        });
        KEEP._tabsObserver.observe(document.body, { childList: true, subtree: true });
      }
      paintTabs();
    }
    function removeTabs() {
      try { if (KEEP._tabsObserver) KEEP._tabsObserver.disconnect(); } catch (err) {}
      KEEP._tabsObserver = null;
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
    KEEP.install('search.tabs');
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
    var VERSION = '1.0.0';
    var label = null, timer = null;

    function place() {
      try {
        var top = document.querySelector('.pos-topheader');
        var logo = top && top.querySelector('.pos-branding .pos-logo, img.pos-logo');
        if (!top || !logo) return;
        if (!label) {
          label = document.createElement('div');
          label.id = '__posxKeepVer';
          label.style.cssText = 'position:absolute;width:60px;text-align:center;' +
            'font:600 9.5px Tahoma,Arial,sans-serif;color:#d7e6f0;line-height:1;' +
            'pointer-events:none;white-space:nowrap;';
          label.textContent = VERSION;
        }
        if (label.parentNode !== top) top.appendChild(label);
        var r = logo.getBoundingClientRect(), hr = top.getBoundingClientRect();
        label.style.left = Math.round(r.left - hr.left + r.width / 2 - 30) + 'px';
        label.style.top = Math.round(r.bottom - hr.top + 3) + 'px';
        if (label.textContent !== VERSION) label.textContent = VERSION;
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
    KEEP.install('version');
  })();


  /* =====================================================================================
     القسم 4 — إجمالي الشيفت.

     على شاشته: بوكس صغير في الشريط العلوي مكتوب فيه كلمة الشيفت وإجمالي كاش الشيفت المفتوح. لو
     وقف عليه بالماوس يطلب الرقم من السيرفر ويطلعله بيان الحركات اللي عملت الرقم (نفقات وإيرادات
     وتحصيل العملاء)، ولو داس عليه يطلب تاني، وبيتحدّث كمان بعد أي بيع أو استرداد يخلص.
     مفيش أي قراءة دورية في الخلفية.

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
    var placeTimer = null;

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
        tip.style.cssText = 'position:fixed;display:none;z-index:1;background:#fff;color:#4a4f5c;border-radius:8px;' +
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

    /* بعد أي بيع أو استرداد: بنستنى لحظة لحد ما الشاشة ترجع، وبعدها بنقرا الرقم تاني. مفيش
       مؤقت دوري، فالخلفية فاضية تماماً لما محدش بيستخدم البوكس. */
    var afterSaleTimer = null;
    function afterSale() {
      if (afterSaleTimer) clearTimeout(afterSaleTimer);
      afterSaleTimer = setTimeout(function () {
        afterSaleTimer = null;
        resolveSession().then(fetchTotals);
      }, 1500);
    }
    function onDocumentClick(ev) {
      try {
        var t = ev.target;
        if (!t || !t.closest) return;
        if (t.closest('.payment-screen .button, .cash-move .button.confirm, .receipt-screen .button')) afterSale();
      } catch (e) {}
    }
    function onVisible() {
      if (!document.hidden) resolveSession().then(fetchTotals);
    }

    function startShift() {
      state.loading = false;
      mount();
      resolveSession().then(fetchTotals);
      /* الشريط بيتحرك مع رسم الشاشة، فبنثبّت البوكس كل 1500 مللي. الده مش قراءة من السيرفر،
         ده بس مكان البوكس في الشريط. */
      placeTimer = setInterval(mount, 1500);
      document.addEventListener('click', onDocumentClick, true);
      document.addEventListener('visibilitychange', onVisible);
    }

    function stopShift() {
      if (placeTimer) { clearInterval(placeTimer); placeTimer = null; }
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
    KEEP.install('shift');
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
          state.button = b;
        }
        host.insertBefore(state.button, before);
      } catch (e) {}
    }

    /* السحب نفسه */
    async function runRefresh() {
      if (state.busy) return;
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
    KEEP.install('refresh');
    window.__posxKeepRefresh = runRefresh;
  })();

})();
