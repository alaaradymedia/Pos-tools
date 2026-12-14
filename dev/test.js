/* POS Capture experiment: the quantity he types lands on the line and splits across the product's
   own lots at the warehouse this till sells from, nearest expiry first, one cart line per lot.

   Standalone on purpose: nothing here comes from the old modules and nothing here is needed by
   them. Four rules, each one measured on this shop's data:
     1. the product's own id only - never a sibling variant (a Box lot on a Unit line is refused);
     2. the warehouse is mandatory - if it cannot be resolved, no lot is handed at all;
     3. available quantity, not on hand (reserved stock is not sellable);
     4. whatever the cart already holds of that lot is subtracted before the split.

   Loaded by the POS Capture bookmark. Clicking it a second time reloads the file. */
(function () {
  'use strict';
  if (window.__posxSplit) return;
  window.__posxSplit = 1;

  var RPC_URL = '/web/dataset/call_kw';
  var LOTS_TTL = 15000;      // a lot list is good for 15s
  var LOC_TTL = 60000;       // the session's warehouse is good for a minute
  var GAP = 700;             // a pause this long starts a new number
  var log = [];
  function note(what, data) {
    try { log.push({ t: Date.now(), what: what, data: data }); if (log.length > 60) log.shift(); } catch (e) {}
  }
  window.__posxSplitLog = log;

  /* ---- the till itself ------------------------------------------------- */

  function pos() { try { return window.posmodel || null; } catch (e) { return null; } }
  function order() { try { var p = pos(); return p && p.get_order ? p.get_order() : null; } catch (e) { return null; } }
  function selectedLine() {
    try { var o = order(); return o && o.get_selected_orderline ? o.get_selected_orderline() : null; } catch (e) { return null; }
  }
  function rpc(model, method, args, kw) {
    return fetch(RPC_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params: { model: model, method: method, args: args, kwargs: kw || {} } })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || j.error) { note('rpc-error', { model: model, error: j && j.error && j.error.message }); return null; }
      return j.result === undefined ? null : j.result;
    });
  }

  /* ---- 1. the warehouse this session sells from ------------------------ */

  /* a many2one reaches us as [id, name] or {id, ...} or a bare id - always take the id. */
  function mid(v) {
    if (!v) return 0;
    if (Array.isArray(v)) return v[0] || 0;
    if (typeof v === 'object') return v.id || 0;
    return v;
  }
  var locValue = null, locAt = 0, locPending = null;
  function location() {
    if (locValue !== null && Date.now() - locAt < LOC_TTL) return Promise.resolve(locValue);
    if (locPending) return locPending;
    var cfg = null;
    try { var p = pos(); cfg = p && p.config ? p.config : null; } catch (e) { cfg = null; }
    var loc = 0;
    try { loc = mid(cfg && cfg.location_id); } catch (e) {}
    if (!loc) {
      try { loc = mid(cfg && cfg.picking_type_id && cfg.picking_type_id.default_location_src_id); } catch (e) {}
    }
    if (loc) { locValue = loc; locAt = Date.now(); return Promise.resolve(loc); }
    var pt = null;
    try { pt = mid(cfg && cfg.picking_type_id); } catch (e) {}
    if (!pt) { locValue = 0; locAt = Date.now(); return Promise.resolve(0); }
    locPending = rpc('stock.picking.type', 'read', [[pt], ['default_location_src_id']]).then(function (r) {
      var x = r && r[0] && r[0].default_location_src_id ? r[0].default_location_src_id[0] : 0;
      locValue = x || 0; locAt = Date.now(); locPending = null; return locValue;
    }).catch(function () { locValue = 0; locAt = Date.now(); locPending = null; return 0; });
    return locPending;
  }

  /* ---- 2. the product's own lots at that warehouse, nearest expiry first */

  var lotsCache = {};
  function available(q) {
    var av = q.available_quantity;
    if (typeof av === 'string') av = parseFloat(av);
    if (typeof av === 'number' && isFinite(av)) return av;
    return Number(q.quantity || 0) - Number(q.reserved_quantity || 0);
  }
  function lotsFor(product) {
    var id = product && product.id;
    if (!id) return Promise.resolve([]);
    var c = lotsCache[id];
    if (c && c.pending) return c.pending;
    if (c && Date.now() - c.at < LOTS_TTL) return Promise.resolve(c.lots);
    var p = location().then(function (loc) {
      if (!loc) return [];
      return rpc('stock.quant', 'search_read',
        [[['product_id', '=', id], ['lot_id', '!=', false], ['location_id', '=', loc]]],
        { fields: ['lot_id', 'available_quantity', 'quantity', 'reserved_quantity'], limit: 500 }
      ).then(function (qs) {
        if (!qs || !qs.length) return [];
        var by = {};
        qs.forEach(function (q) {
          var lid = q.lot_id && q.lot_id[0];
          if (!lid) return;
          var av = available(q);
          if (!(av > 0)) return;
          by[lid] = by[lid] || { id: lid, name: q.lot_id[1], qty: 0 };
          by[lid].qty += av;
        });
        var ids = Object.keys(by).map(function (k) { return by[k].id; });
        if (!ids.length) return [];
        return rpc('stock.lot', 'read', [ids, ['name', 'expiration_date']]).then(function (ls) {
          var name = {}, exp = {};
          (ls || []).forEach(function (l) { name[l.id] = l.name; exp[l.id] = l.expiration_date || null; });
          var out = [];
          for (var k in by) {
            if (!by.hasOwnProperty(k)) continue;
            var b = by[k];
            out.push({
              lot: name[b.id] || b.name,
              qty: Math.floor(b.qty),
              exp: exp[b.id] ? (new Date(String(exp[b.id])).getTime() || 0) : 0
            });
          }
          out.sort(function (a, b2) { return (a.exp || 1e15) - (b2.exp || 1e15); });
          return out;
        });
      });
    }).catch(function () { return []; });
    lotsCache[id] = { at: Date.now(), pending: p, lots: c ? c.lots : [] };
    p.then(function (lots) { lotsCache[id] = { at: Date.now(), lots: lots }; });
    return p;
  }

  /* ---- 3. what the cart already holds of a lot ------------------------- */

  function heldInCart(productId, lotName) {
    var held = 0;
    try {
      var o = order();
      if (!o) return 0;
      o.get_orderlines().forEach(function (l) {
        try {
          if (!l.product || l.product.id !== productId) return;
          var lots = l.pack_lot_lines || [];
          for (var i = 0; i < lots.length; i++) {
            if (lots[i] && lots[i].lot_name === lotName) { held += l.get_quantity(); break; }
          }
        } catch (e) {}
      });
    } catch (e) {}
    return held;
  }

  /* ---- 4. the plan: nearest expiry first, never more than a lot holds -- */

  function plan(total, lots, productId) {
    var left = total, lines = [];
    for (var i = 0; i < lots.length && left > 0; i++) {
      var avail = lots[i].qty - heldInCart(productId, lots[i].lot);
      if (!(avail > 0)) continue;
      var take = Math.min(avail, left);
      lines.push({ lot: lots[i].lot, qty: take });
      left -= take;
    }
    return { lines: lines, short: left };
  }

  /* ---- 5. writing it on the cart -------------------------------------- */

  function setLine(line, lot, qty) {
    try { line.setPackLotLines({ modifiedPackLotLines: {}, newPackLotLines: [{ lot_name: lot }] }); } catch (e) {}
    try { line.set_quantity(qty, 'keep price'); } catch (e) {}
    try { if (line.get_quantity() !== qty) { line.quantity = qty; line.quantityStr = String(qty); } } catch (e) {}
    try { line.updateShowWarning && line.updateShowWarning(); } catch (e) {}
  }
  function writeQty(line, qty) {
    try { line.set_quantity(qty, 'keep price'); } catch (e) {}
    try { if (line.get_quantity() !== qty) { line.quantity = qty; line.quantityStr = String(qty); } } catch (e) {}
    try { line.updateShowWarning && line.updateShowWarning(); } catch (e) {}
  }
  function redraw() {
    try {
      var el = document.querySelector('.order-container');
      var f = el && el.__owl__;
      var c = f && (typeof f.render === 'function' ? f : (f.component || f.comp));
      if (c && typeof c.render === 'function') { c.render(); return true; }
    } catch (e) {}
    return false;
  }
  /* one cart line per lot, always. after the chunks are written, any lot that ended up on more
     than one line is summed onto the first of them and the others are dropped. */
  function consolidate(o, product) {
    var first = {};
    var ls = o.get_orderlines().slice();
    for (var i = 0; i < ls.length; i++) {
      var l = ls[i];
      try {
        if (!l.product || l.product.id !== product.id) continue;
        var lots = l.pack_lot_lines || [];
        if (lots.length !== 1) continue;
        var name = lots[0].lot_name;
        if (!first[name]) { first[name] = l; continue; }
        var keep = first[name];
        setLine(keep, name, keep.get_quantity() + l.get_quantity());
        o.remove_orderline(l);
      } catch (e) {}
    }
  }
  function apply(o, product, line, chunks) {
    setLine(line, chunks[0].lot, chunks[0].qty);
    for (var i = 1; i < chunks.length; i++) {
      var before = o.get_orderlines().length;
      try { o.add_product(product, { merge: false, __posxNoHand: 1 }); } catch (e) {}
      var ls = o.get_orderlines();
      if (ls.length <= before) break;
      var nl = ls[ls.length - 1];
      if (!nl || nl.product !== product) break;
      setLine(nl, chunks[i].lot, chunks[i].qty);
    }
    consolidate(o, product);
    redraw();
  }

  /* ---- 6. a note he can see when the numbers do not work out ---------- */

  function flash(msg, bad) {
    try {
      var old = document.getElementById('posx-split-note');
      if (old) old.parentNode.removeChild(old);
      var d = document.createElement('div');
      d.id = 'posx-split-note';
      d.textContent = msg;
      d.style.cssText = 'position:fixed;top:10px;left:50%;transform:translateX(-50%);padding:8px 16px;' +
        'border-radius:8px;font:15px/1.4 sans-serif;z-index:99999;direction:rtl;color:#fff;' +
        'background:' + (bad === false ? '#1e8449' : '#c0392b');
      document.body.appendChild(d);
      setTimeout(function () { try { d.parentNode.removeChild(d); } catch (e) {} }, 4000);
    } catch (e) {}
  }

  /* ---- 7. the keys: digits in quantity mode, Enter writes the plan ---- */

  var buf = '', last = 0;

  function commit() {
    var q = parseInt(buf, 10);
    buf = '';
    if (!(q > 0)) return;
    var o = order(), line = selectedLine();
    if (!o || !line || !line.product) return;
    var product = line.product;
    if (product.tracking !== 'lot' && product.tracking !== 'serial') { writeQty(line, q); redraw(); return; }
    lotsFor(product).then(function (lots) {
      var nowLine = selectedLine();
      if (nowLine !== line) { note('line-moved', { wanted: q }); return; }
      if (!lots.length) {
        writeQty(line, q);
        redraw();
        flash('لا يوجد رصيد لهذا الصنف في مستودع هذه الجلسة');
        note('no-lots', { pid: product.id, q: q });
        return;
      }
      var pl = plan(q, lots, product.id);
      if (!pl.lines.length) {
        writeQty(line, q);
        redraw();
        flash('لا يوجد رصيد متاح لهذا الصنف');
        note('no-plan', { pid: product.id, q: q });
        return;
      }
      apply(o, product, line, pl.lines);
      if (pl.short > 0) flash('المطلوب ' + q + ' والمتاح ' + (q - pl.short));
      note('applied', { pid: product.id, q: q, plan: pl.lines, short: pl.short });
    }).catch(function (e) { note('commit-error', String(e && e.message)); });
  }

  window.addEventListener('keydown', function (ev) {
    var k = ev.key;
    if (!k || k.length !== 1 || k < '0' || k > '9') {
      if (k === 'Enter' && buf) {
        if (ev.defaultPrevented) { buf = ''; return; }
        ev.preventDefault(); ev.stopPropagation();
        try { ev.stopImmediatePropagation(); } catch (e) {}
        commit();
      }
      return;
    }
    var t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    var p = pos(), o = order();
    if (!p || !o) return;
    /* the till is in quantity mode and a line is selected: the digits belong to this file */
    if (p.numpadMode !== 'quantity') return;
    if (!selectedLine()) return;
    var now = Date.now();
    buf = (!buf || now - last > GAP) ? k : buf + k;
    last = now;
    ev.preventDefault(); ev.stopPropagation();
    try { ev.stopImmediatePropagation(); } catch (e) {}
  }, true);

  /* the old lot module reads this flag itself: it stops touching keys, lots and the cart. */
  try { document.documentElement.setAttribute('data-posx-lotview', 'off'); } catch (e) {}
  try { document.documentElement.setAttribute('data-posx-split', 'on'); } catch (e) {}

  note('loaded', { location: locValue });
  try {
    location().then(function (loc) {
      note('location', loc);
      if (!loc) flash('لم أستطع تحديد مستودع هذه الجلسة: لن يُسلَّم أي لوط');
    });
  } catch (e) {}

  window.__posxSplitState = {
    location: function () { return location(); },
    lots: function (pid) {
      var p = null;
      try { p = pos() && pos().db && pos().db.product_by_id[pid]; } catch (e) {}
      return p ? lotsFor(p) : Promise.resolve([]);
    },
    log: function () { return log.slice(); }
  };
})();
