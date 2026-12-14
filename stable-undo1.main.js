/* 2.14.314 - Ctrl+Z puts back the last line the cashier removed.
   Alaa, 03:57: the Backspace takes the line off at once, and Ctrl+Z brings it back - the same line, the same
   quantity, the same lot, the same price, in the same place in the cart, and it never touches another line.
   The last ten removals are remembered, newest first.
   Behind a switch: data-posx-undo="on" on <html> or localStorage posx-undo = "on". Off means this file records
   nothing and the key does nothing. */
try {
  (function () {
    var MAX = 10;
    var U = (window.__pxUndo = { stack: [], done: 0, failed: 0, err: null, on: on, install: install });

    function on() {
      try { if (document.documentElement.getAttribute('data-posx-undo') === 'on') return true; } catch (e) {}
      try { if (localStorage.getItem('posx-undo') === 'on') return true; } catch (e) {}
      return false;
    }
    function order() {
      try { return window.posmodel && window.posmodel.get_order ? window.posmodel.get_order() : null; } catch (e) { return null; }
    }
    function lotsOn(line) {
      var out = [];
      try { (line.pack_lot_lines || []).forEach(function (x) { if (x && x.lot_name) out.push(x.lot_name); }); } catch (e) {}
      return out;
    }

    /* one record per removal: what the line was, and where it stood */
    function remember(order, line) {
      try {
        if (!line || !line.product) return;
        var idx = -1;
        try { idx = order.get_orderlines().indexOf(line); } catch (e) {}
        var rec = {
          product_id: line.product.id,
          qty: line.get_quantity(),
          price: line.get_unit_price(),
          lot: lotsOn(line)[0] || null,
          idx: idx,
          at: Date.now()
        };
        U.stack.push(rec);
        while (U.stack.length > MAX) U.stack.shift();
      } catch (e) { U.err = 'remember: ' + (e && e.message); }
    }

    /* the POS's own remove is the only place a line leaves the cart, so the record is taken there and nowhere
       else: a line the POS removes for its own reasons (a reload, a merge) is not a cashier's removal. */
    function install() {
      try {
        var o = order();
        if (!o) return false;
        var P = Object.getPrototypeOf(o);
        if (!P || P.__pxUndoPatch) return true;
        var orig = P.remove_orderline;
        if (typeof orig !== 'function') return false;
        P.remove_orderline = function (line) {
          try { if (on()) remember(this, line); } catch (e) { U.err = 'hook: ' + (e && e.message); }
          return orig.apply(this, arguments);
        };
        P.__pxUndoPatch = 1;
        return true;
      } catch (e) { U.err = 'install: ' + (e && e.message); return false; }
    }
    var tries = 0;
    (function loop() { if (install()) return; if (++tries < 960) setTimeout(loop, 250); })();

    function putBack(rec) {
      var o = order();
      if (!o) return false;
      var p = window.posmodel && window.posmodel.db && window.posmodel.db.product_by_id ? window.posmodel.db.product_by_id[rec.product_id] : null;
      if (!p) { U.err = 'product gone'; return false; }
      /* 2.14.317: measured on 2.15.0 - when the product still has another line in the cart the POS merges the
         restored unit into it, so the line count does not go up and the old check called that a refusal (1 of 10
         restored). the restore is real when the product's total went up, by a new line or by a merge. */
      var before = o.get_orderlines().length;
      var qtyOf = function () { var t = 0; o.get_orderlines().forEach(function (l) { try { if (l.product && l.product.id === p.id) t += l.get_quantity() || 0; } catch (e) {} }); return t; };
      var beforeQty = qtyOf();
      try { o.add_product(p, {}); } catch (e) { U.err = 'add: ' + (e && e.message); }
      var ls = o.get_orderlines();
      var afterQty = qtyOf();
      if (ls.length <= before && Math.abs(afterQty - beforeQty) < 0.001) { U.err = 'add refused'; return false; }
      var line = null;
      if (ls.length > before) line = ls[ls.length - 1];
      else { for (var li = ls.length - 1; li >= 0; li--) { try { if (ls[li].product && ls[li].product.id === p.id) { line = ls[li]; break; } } catch (e) {} } }
      if (!line) { U.err = 'no line'; return false; }
      /* the lot first, stamped so the POS's tick leaves it alone, then the number, then the price */
      if (rec.lot) {
        try {
          line.__pxOurLot = rec.lot;
          window.__pxLotWrite = true;
          try { line.setPackLotLines({ modifiedPackLotLines: {}, newPackLotLines: [{ lot_name: rec.lot }] }); } catch (e) {}
          window.__pxLotWrite = false;
          try { if (line.pack_lot_lines && line.pack_lot_lines[0]) line.pack_lot_lines[0].quantity = rec.qty; } catch (e) {}
        } catch (e) { U.err = 'lot: ' + (e && e.message); }
      }
      try { line.set_quantity(rec.qty); } catch (e) { U.err = 'qty: ' + (e && e.message); }
      try { if (typeof line.set_unit_price === 'function') line.set_unit_price(rec.price); else line.price = rec.price; } catch (e) {}
      /* back to the row it was standing in */
      try {
        if (rec.idx >= 0) {
          /* 2.14.315: measured - get_orderlines() hands back a copy, so moving the line inside it moved
             nothing and the restored line stood at the bottom. the order's own array is the one the screen
             draws from. */
          var arr = (o.orderlines && typeof o.orderlines.splice === 'function') ? o.orderlines : ls;
          var cur = arr.indexOf(line);
          if (cur >= 0 && cur !== rec.idx && rec.idx <= arr.length - 1) {
            arr.splice(cur, 1);
            arr.splice(rec.idx, 0, line);
            try { o.recompute(); } catch (e) {}
            try { if (o.trigger) o.trigger('change'); } catch (e) {}
          }
        }
      } catch (e) { U.err = 'move: ' + (e && e.message); }
      return true;
    }

    document.addEventListener('keydown', function (ev) {
      try {
        if (!ev || !on()) return;
        if (!(ev.ctrlKey || ev.metaKey) || ev.altKey) return;
        var k = String(ev.key || '').toLowerCase();
        if (k !== 'z' || ev.shiftKey) return;
        if (!U.stack.length) return;
        var rec = U.stack[U.stack.length - 1];
        if (putBack(rec)) { U.stack.pop(); U.done++; } else { U.failed++; }
        ev.preventDefault();
        ev.stopPropagation();
      } catch (e) { U.err = 'key: ' + (e && e.message); }
    }, true);
  })();
} catch (e) { try { window.__pxUndo = { err: String(e && e.message) }; } catch (e2) {} }
