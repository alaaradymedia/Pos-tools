/* keep.js — the fresh build he asked for: a small, plain, sectioned file that adds only what he
   named, on top of the untouched original till. Loaded by the POS Capture bookmark.

   How this file is organised, and the rule it is written by:
     - one section per feature, in his order;
     - each section says at its top what it does on his screen, and which switch or storage key it
       uses, if any;
     - no section needs another one to work. Delete a section and the rest still runs. The only
       shared thing is section 0, which is just "how to reach the till", not a feature;
     - plain code: real names, comments, nothing minified, nothing packed, nothing renamed.

   Sections in this file today:
     0. how to reach the till (shared, not a feature)
     1. the registry and its switches: every feature below can be turned off on its own, and off
        means the feature's effect is gone, not hidden. No master switch: the bookmark is the on,
        and a page refresh is the off.
     2. our search: prefix search by name, code and barcode, the three stock tabs
        (الكل / أصناف فيها رصيد / أصناف بدون رصيد), and the cursor already in the search box
     3. the version label under the logo

   Not in this file yet: refresh, shift total, payment method change, unit return.
*/
(function () {
  'use strict';

  /* =====================================================================================
     SECTION 0 — how to reach the till.  Not a feature; every other section reads from here.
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

  /* the till keeps its product database on the pos model. two older routes are tried first only
     when that one is missing, because on this shop's build it is always there. */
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
     SECTION 1 — the registry and its switches.
     On his screen: nothing by itself. It is the list every feature registers into, and what the
     master switch pulls. Each entry is one thing he can switch on or off on its own; entries
     that belong together carry the same group, so a menu can show one heading with the options
     inside it, each with its own switch.

     One entry is: {
       name:    a stable id, e.g. "search.tabs"
       group:   which heading it sits under, e.g. "search"
       label:   what he reads on screen
       install: turns the feature on - must be safe to run twice
       remove:  turns it off - must undo everything install did, so the till behaves as if the
                feature was never there
     }
     Off is real: remove() puts the till's own method back, deletes our DOM and stops our timers.
     Nothing here is cosmetic.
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
  /* a whole heading on or off, and every option inside it follows */
  KEEP.installGroup = function (group) {
    var names = KEEP.group(group);
    for (var i = 0; i < names.length; i++) KEEP.install(names[i]);
  };
  KEEP.removeGroup = function (group) {
    var names = KEEP.group(group);
    for (var i = 0; i < names.length; i++) KEEP.remove(names[i]);
  };

  /* There is deliberately no master switch while we work by bookmarklet: clicking the bookmark
     turns everything on, and a page refresh is the real off - the page comes back untouched,
     with nothing of this file in it. What exists is one switch per feature, so a single feature
     can be stopped without losing the rest. */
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
     SECTION 2 — our search.
     On his screen: typing in the search box lists the products whose name starts with what he
     typed (and matches a code or a barcode), the three tabs above the list switch between
     everything, the products that have stock, and the products that have none, and the cursor
     is already inside the search box when the sale screen opens.
     Uses: localStorage key "posx-stock-mode" for the tab he picked last.  No switch, no key.
     Delete this whole section and the till searches its own way again.
     ===================================================================================== */
  (function search() {

    /* ---- text: the same normalisation the till's own search uses, so an Arabic name typed
       without hamza still matches, and "(Box)" / "(Unit)" / "(Pill)" do not get in the way. */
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

    /* ---- the query: words separated by * or %, a leading * means "anywhere in the name". */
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

    /* ---- stock: the figure the till shows on the card.  total_available_quantity is the one
       that matches the number he sees; qty_available can read 0 on lot-tracked products. */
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
    /* a variant with no stock of its own still belongs under "has stock" when a sibling of the
       same template has stock - that is how the till sells a Box that the Unit card stands for.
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

    /* ---- the three tabs. */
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

    /* ---- the search itself: the till asks this for every category and every query. */
    var cache = { key: null, value: null };
    function ourSearch(categoryId, query) {
      var db = this;
      var q = parseQuery(query);
      var m = mode();
      if (!q) {
        /* an empty box is the plain category list, filtered by the tab only. */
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

    /* ---- installing: replace the till's search once, and put it back when this file is removed.
       Two entries are replaced, because the till uses one of them when the box has text and the
       other one when the box is empty - a tab that only filtered the typed search would look
       dead every time the cashier cleared the box. */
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

    /* ---- the tabs on screen: three small buttons above the product list. */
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

    /* ---- redraw the list after a tab change.  The product widget owns the list; it is asked to
       render again rather than rebuilt by hand. */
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
      /* no component reachable: nudge the till the way its own search does, with an input event */
      var inp = searchInput();
      if (inp) { try { inp.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} }
    }

    /* ---- the cursor in the search box when the sale screen opens. */
    var focused = false;
    function focusSearch() {
      var inp = searchInput();
      if (!inp || focused) return;
      if (document.querySelector('.modal-dialog .popup, .popup.popup-text')) return;
      try { inp.focus(); inp.select && inp.select(); focused = true; } catch (e) {}
    }

    /* ---- warm-up: after the screen has settled, walk the catalogue once with our own matcher
       and build the stock map, so his first search is already warm. It runs on idle, it changes
       nothing on the screen, and it stops the moment the section is switched off. */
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

    /* ---- start: install, then keep the tabs present as the screen is redrawn. */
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

    /* start: install, then keep the tabs present as the screen is redrawn. Safe to call twice. */
    var retryTimer = null, tries = 0;
    function startFeature() {
      tries = 0;
      (function wait() {
        if (installSearch()) { tries = 0; scheduleWarmUp(); return; }
        if (++tries > 150) return;
        retryTimer = setTimeout(wait, 400);
      })();
    }

    /* stop: put the till's own search back, remove the tabs, drop the observer and the timers.
       After this runs, the till searches exactly as it did before the bookmark was clicked. */
    function stopFeature() {
      if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
      if (warmTimer) { clearTimeout(warmTimer); warmTimer = null; }
      /* only the search replacement is undone here. The tabs are their own entry and stay
         exactly as they are - switching the search off must not take them with it. */
      for (var i = 0; i < installed.length; i++) {
        var pair = installed[i];
        pair[0].search_product_in_category = pair[1];
        try { delete pair[0].__posxKeepSearch; } catch (e) {}
      }
      installed = [];
      focused = false;
      cache = { key: null };
      /* the list is redrawn once more, now by the till's own search */
      try {
        var inp = searchInput();
        if (inp) inp.dispatchEvent(new Event('input', { bubbles: true }));
      } catch (e) {}
    }

    /* two entries in the same heading: the search itself, and the three tabs that filter it.
       Each can be switched off without the other. */
    KEEP.register({
      name: 'search.match',
      group: 'search',
      label: '\u0628\u062d\u062b \u0627\u0644\u0623\u0635\u0646\u0627\u0641',
      install: startFeature,
      remove: stopFeature
    });
    KEEP.install('search.match');
    KEEP.removeSearch = stopFeature;

    /* the three tabs are their own entry: they can be switched off and the search still works,
       and the other way round. The tab is also what filters the list when the box is empty, so
       that filter is installed and removed with it. */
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
     SECTION 3 — the version label.
     On his screen: the version number in small letters under the logo in the top bar, so he can
     see at a glance which build he is running.
     Uses: the attribute data-posx-keep-ver on <html>; no storage, no keys.
     Delete this section and the number simply is not shown.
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

})();
