(function(){
if(window.__posxRecLoader)return;window.__posxRecLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
var EVT='posx-rec',ATTR='data-posx-rec',loaded=false,want=false,timer=null,tries=0;
function runRec(){
(function(){
/*
 * POS capture core - pure logic, no DOM, no network.
 *
 * Model: the cart is tracked as a draft order. Every line event carries the
 * draft id. A save signal (the user pressing "بيع سريع" or "دفعة") records the
 * draft's items at that moment. When the cart empties the draft closes with a
 * reason: saved, deleted, incomplete, or unknown.
 *
 * Only whitelisted product fields are ever read: product name, unit price,
 * quantity. No customer, patient, phone or note data. No PIN or password.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.POSCaptureCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var MAX_NAME = 120;

  function toNum(v) {
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    var n = parseFloat(String(v == null ? '' : v).replace(/[^0-9.,-]/g, '').replace(',', '.'));
    return isFinite(n) ? n : 0;
  }

  function sanitizeName(s) {
    return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);
  }

  // Whitelist only. Any other property on the raw object is dropped.
  // discount is kept as the text the POS shows (e.g. "2.79%") or empty.
  function sanitizeDiscount(v) {
    return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, 20);
  }

  function sanitizeLine(raw) {
    raw = raw || {};
    return {
      name: sanitizeName(raw.name),
      price: toNum(raw.price),
      qty: toNum(raw.qty),
      discount: sanitizeDiscount(raw.discount)
    };
  }

  function snapshot(rawLines) {
    return (rawLines || []).map(sanitizeLine).filter(function (l) { return l.name !== ''; });
  }

  function keyOf(line) { return line.name.toLowerCase(); }

  function aggregate(lines) {
    var map = {};
    (lines || []).forEach(function (l) {
      var k = keyOf(l);
      if (!map[k]) map[k] = { name: l.name, price: l.price, qty: 0, discount: l.discount || '' };
      map[k].qty += l.qty;
      if (l.discount) map[k].discount = l.discount;
    });
    return map;
  }

  // Compare two cart snapshots and return the cart events between them.
  function diff(prevLines, nextLines, at) {
    var ts = at == null ? Date.now() : at;
    var prev = aggregate(snapshot(prevLines));
    var next = aggregate(snapshot(nextLines));
    var events = [];
    Object.keys(next).forEach(function (k) {
      var n = next[k];
      if (!prev[k]) {
        events.push({ ts: ts, type: 'line_add', product: n.name, price: n.price, qty_from: 0, qty_to: n.qty });
      } else if (prev[k].qty !== n.qty) {
        events.push({ ts: ts, type: 'line_change', product: n.name, price: n.price, qty_from: prev[k].qty, qty_to: n.qty });
      }
    });
    Object.keys(prev).forEach(function (k) {
      if (!next[k]) {
        events.push({ ts: ts, type: 'line_remove', product: prev[k].name, price: prev[k].price, qty_from: prev[k].qty, qty_to: 0 });
      }
    });
    return events;
  }

  // Keep a floating bar inside the viewport.
  function clampPosition(x, y, w, h, vw, vh) {
    var maxX = Math.max(0, (vw || 0) - (w || 0) - 4);
    var maxY = Math.max(0, (vh || 0) - (h || 0) - 4);
    return {
      left: Math.min(Math.max(0, Math.round(x || 0)), maxX),
      top: Math.min(Math.max(0, Math.round(y || 0)), maxY)
    };
  }

  // ---- drafts -------------------------------------------------------------
  // draft_start / save / close events carry a draft id; line events carry it too.
  function draftsOf(events) {
    var map = {}, order = [];
    function ensure(id, at) {
      if (!map[id]) { map[id] = { id: id, at: at, save: null, close: null, lines: [] }; order.push(id); }
      return map[id];
    }
    (events || []).forEach(function (e) {
      if (!e) return;
      if (e.type === 'draft_start') { ensure(e.draft, e.at); }
      else if (e.type === 'save') { ensure(e.draft, e.at).save = e; }
      else if (e.type === 'close') { ensure(e.draft, e.at).close = e; }
      else if (e.type === 'scan_close' && e.reason === 'unselected') { ensure('B' + e.scan, e.at).close = { type: 'close', reason: 'scan', at: e.at, items: e.items || [] }; }
    });
    // A single line deleted from an order (Alaa: always goes to مش محفوظ, even
    // if the order is saved later). Skipped when the order itself was saved or
    // closed at that moment, because then the cart is just being emptied.
    var li = 0;
    (events || []).forEach(function (e) {
      if (!e || e.type !== 'line_remove' || !(e.qty_from > 0)) return;
      var d = map[e.draft];
      if (d && ((d.save && d.save.at <= e.ts + 3000) || (d.close && d.close.at <= e.ts + 3000))) return;
      li++;
      ensure('L' + li, e.ts).close = { type: 'close', reason: 'line', at: e.ts, items: [{ name: e.product, qty: e.qty_from, price: e.price }] };
    });
    return order.map(function (id) { return map[id]; });
  }

  function savedDrafts(events) {
    return draftsOf(events).filter(function (d) { return d.save && d.close && d.close.reason === 'saved'; });
  }

  function notSavedDrafts(events) {
    return draftsOf(events).filter(function (d) {
      return !d.save && d.close && (d.close.reason === 'deleted' || d.close.reason === 'incomplete' || d.close.reason === 'scan' || d.close.reason === 'line');
    });
  }

  function unknownDrafts(events) {
    return draftsOf(events).filter(function (d) {
      if (!d.close) return true;                       // never closed: state unclear
      if (d.close.reason === 'unknown') return true;    // ambiguous close
      if (d.save && d.close.reason !== 'saved') return true;
      return false;
    });
  }

  // ---- CSV ----------------------------------------------------------------
  var TYPE_LABELS = {
    line_add: 'إضافة صنف',
    line_change: 'تعديل كمية',
    line_remove: 'حذف صنف'
  };

  var REASON_LABELS = { line: 'صنف اتحذف من الطلب', scan: 'باركود اتعمله مسح ومااتختارش', deleted: 'اتحذف', incomplete: 'ماتكملش', unknown: 'غير معروف', saved: 'محفوظ' };

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function fmtTime(ts) {
    var d = new Date(ts == null ? Date.now() : ts);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) +
      ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
  }

  function csvCell(v) {
    var s = v == null ? '' : String(v);
    if (s !== '' && /^-?[0-9]+(\.[0-9]+)?$/.test(s)) return s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function csvFrom(rows) {
    var out = ['\uFEFFsep=,'];
    rows.forEach(function (r) { out.push(r.map(csvCell).join(',')); });
    return out.join('\r\n') + '\r\n';
  }

  function draftLabel(d) {
    return typeof d.id === 'string' ? (d.id.charAt(0) === 'L' ? 'صنف محذوف' : 'باركود') : 'طلب ' + d.id;
  }

  // Saved: the cart as it stood when he pressed "بيع سريع" / "دفعة".
  function toSavedCsv(events) {
    var rows = [['الوقت', 'رقم الطلب', 'الصنف', 'الكمية', 'السعر']];
    savedDrafts(events).forEach(function (d) {
      (d.save.items || []).forEach(function (it) {
        rows.push([fmtTime(d.save.at), draftLabel(d), it.name, it.qty, it.price]);
      });
    });
    return csvFrom(rows);
  }

  // Not saved: added to a draft that never got a save signal.
  function toNotSavedCsv(events) {
    var rows = [['الوقت', 'رقم الطلب', 'الصنف', 'الكمية', 'السعر', 'السبب']];
    notSavedDrafts(events).forEach(function (d) {
      var reason = REASON_LABELS[d.close.reason] || 'غير معروف';
      (d.close.items || []).forEach(function (it) {
        rows.push([fmtTime(d.close.at), draftLabel(d), it.name, it.qty, it.price, reason]);
      });
    });
    return csvFrom(rows);
  }

  // Items of a draft rebuilt from its line events (used when a draft never
  // produced a save or close snapshot).
  function itemsFromEvents(events, draftId) {
    var map = {};
    (events || []).forEach(function (e) {
      if (!e || e.draft !== draftId) return;
      if (e.type !== 'line_add' && e.type !== 'line_change' && e.type !== 'line_remove') return;
      var k = String(e.product || '').toLowerCase();
      if (!k) return;
      map[k] = { name: e.product, price: e.price, qty: e.qty_to };
    });
    return Object.keys(map).map(function (k) { return map[k]; }).filter(function (i) { return i.qty > 0; });
  }

  // Every draft resolved to one status: محفوظ / اتحذف / ماتكملش / غير معروف.
  // Drafts with no items at all are dropped (nothing to report).
  function resolvedDrafts(events) {
    return draftsOf(events).map(function (d) {
      var status, at, items;
      if (d.save && d.close && d.close.reason === 'saved') {
        status = 'محفوظ'; at = d.save.at; items = d.save.items || [];
      } else if (d.close && (d.close.reason === 'deleted' || d.close.reason === 'incomplete' || d.close.reason === 'scan' || d.close.reason === 'line')) {
        status = REASON_LABELS[d.close.reason]; at = d.close.at; items = d.close.items || [];
      } else {
        status = 'غير معروف';
        at = (d.close && d.close.at) || (d.save && d.save.at) || d.at;
        items = (d.close && d.close.items) || (d.save && d.save.items) || [];
        if (!items.length) items = itemsFromEvents(events, d.id);
      }
      return { id: d.id, status: status, at: at, items: items || [] };
    }).filter(function (r) { return r.items.length > 0; });
  }

  // Full log with a status column, including unknown drafts.
  function toStatusCsv(events) {
    var rows = [['الوقت', 'رقم الطلب', 'الحالة', 'الصنف', 'الكمية', 'السعر']];
    resolvedDrafts(events).forEach(function (r) {
      r.items.forEach(function (it) {
        rows.push([fmtTime(r.at), 'طلب ' + r.id, r.status, it.name, it.qty, it.price]);
      });
    });
    return csvFrom(rows);
  }

  // One workbook with every draft and its status: the safety copy.
  function statusRows(events) {
    var rows = sheetRows(resolvedDrafts(events),
      function (r) { return r.status; },
      function (r) { return r.at; },
      function (r) { return r.items; });
    rows[0][2] = 'الحالة';
    return rows;
  }

  function toStatusXlsx(events) { return xlsxBytes(statusRows(events)); }

  // ---- xlsx (built here, no libraries, no network) -------------------------
  function utf8Bytes(str) {
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c >= 0xd800 && c <= 0xdbff) {
        var c2 = str.charCodeAt(++i);
        var cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
        out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
      } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return new Uint8Array(out);
  }

  var CRC_TABLE = null;
  function crcTable() {
    if (CRC_TABLE) return CRC_TABLE;
    CRC_TABLE = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      CRC_TABLE[n] = c >>> 0;
    }
    return CRC_TABLE;
  }

  function crc32(bytes) {
    var t = crcTable(), c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = t[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function push16(a, v) { a.push(v & 0xff, (v >>> 8) & 0xff); }
  function push32(a, v) { a.push(v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff); }

  // ZIP with the "stored" method: no compression, so no library is needed.
  function zipStore(files) {
    var local = [], central = [], offset = 0;
    files.forEach(function (f) {
      var name = utf8Bytes(f.name);
      var data = f.data;
      var crc = crc32(data);
      var lh = [];
      push32(lh, 0x04034b50); push16(lh, 20); push16(lh, 0x0800); push16(lh, 0);
      push16(lh, 0); push16(lh, 0x21);
      push32(lh, crc); push32(lh, data.length); push32(lh, data.length);
      push16(lh, name.length); push16(lh, 0);
      var lhBytes = new Uint8Array(lh);
      local.push(lhBytes, name, data);

      var cd = [];
      push32(cd, 0x02014b50); push16(cd, 20); push16(cd, 20); push16(cd, 0x0800);
      push16(cd, 0); push16(cd, 0); push16(cd, 0x21);
      push32(cd, crc); push32(cd, data.length); push32(cd, data.length);
      push16(cd, name.length); push16(cd, 0); push16(cd, 0); push16(cd, 0); push16(cd, 0);
      push32(cd, 0); push32(cd, offset);
      central.push(new Uint8Array(cd), name);

      offset += lhBytes.length + name.length + data.length;
    });

    var centralSize = 0;
    central.forEach(function (c) { centralSize += c.length; });
    var eocd = [];
    push32(eocd, 0x06054b50); push16(eocd, 0); push16(eocd, 0);
    push16(eocd, files.length); push16(eocd, files.length);
    push32(eocd, centralSize); push32(eocd, offset);
    push16(eocd, 0);

    var total = offset + centralSize + eocd.length;
    var out = new Uint8Array(total);
    var p = 0;
    local.forEach(function (c) { out.set(c, p); p += c.length; });
    central.forEach(function (c) { out.set(c, p); p += c.length; });
    out.set(new Uint8Array(eocd), p);
    return out;
  }

  function xmlEscape(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  }

  function colName(i) {
    var s = '';
    i = i + 1;
    while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); }
    return s;
  }

  // Only real numbers become numeric cells: a product named "0000" must stay
  // text or Excel would show it as 0. sheetRows already passes qty/price/totals
  // as numbers via toNum, so strings are always safe to write as inlineStr.
  function isNumber(v) {
    return typeof v === 'number' && isFinite(v);
  }

  // rows: array of arrays. First row is the header (bold). Sheet is right-to-left.
  function xlsxBytes(rows) {
    var body = [];
    (rows || []).forEach(function (row, r) {
      var cells = [];
      row.forEach(function (val, c) {
        var ref = colName(c) + (r + 1);
        var style = r === 0 ? ' s="1"' : '';
        if (r > 0 && isNumber(val)) {
          cells.push('<c r="' + ref + '"' + style + '><v>' + String(val) + '</v></c>');
        } else {
          cells.push('<c r="' + ref + '" t="inlineStr"' + style + '><is><t xml:space="preserve">' +
            xmlEscape(val) + '</t></is></c>');
        }
      });
      body.push('<row r="' + (r + 1) + '">' + cells.join('') + '</row>');
    });

    var sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<sheetViews><sheetView rightToLeft="1" workbookViewId="0">' +
      '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>' +
      '</sheetView></sheetViews>' +
      '<cols>' +
      '<col min="1" max="1" width="11" customWidth="1"/>' +
      '<col min="2" max="2" width="19" customWidth="1"/>' +
      '<col min="3" max="3" width="13" customWidth="1"/>' +
      '<col min="4" max="4" width="36" customWidth="1"/>' +
      '<col min="5" max="5" width="9" customWidth="1"/>' +
      '<col min="6" max="6" width="11" customWidth="1"/>' +
      '<col min="7" max="7" width="9" customWidth="1"/>' +
      '<col min="8" max="8" width="16" customWidth="1"/>' +
      '</cols>' +
      '<sheetData>' + body.join('') + '</sheetData></worksheet>';

    var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      '</Types>';

    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      '</Relationships>';

    var workbook = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<sheets><sheet name="POS" sheetId="1" r:id="rId1"/></sheets></workbook>';

    var wbRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      '</Relationships>';

    var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font>' +
      '<font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
      '<fills count="2"><fill><patternFill patternType="none"/></fill>' +
      '<fill><patternFill patternType="gray125"/></fill></fills>' +
      '<borders count="1"><border/></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs>' +
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
      '</styleSheet>';

    return zipStore([
      { name: '[Content_Types].xml', data: utf8Bytes(contentTypes) },
      { name: '_rels/.rels', data: utf8Bytes(rels) },
      { name: 'xl/workbook.xml', data: utf8Bytes(workbook) },
      { name: 'xl/_rels/workbook.xml.rels', data: utf8Bytes(wbRels) },
      { name: 'xl/styles.xml', data: utf8Bytes(styles) },
      { name: 'xl/worksheets/sheet1.xml', data: utf8Bytes(sheet) }
    ]);
  }

  function round2(n) { return Math.round((n || 0) * 100) / 100; }

  // One invoice (one draft) = its items in order, then a total row, then a
  // blank separator row. The total is only qty x displayed price: no guessing.
  function sheetRows(drafts, opLabel, atOf, itemsOf) {
    var rows = [['رقم الفاتورة', 'وقت الفاتورة', 'العملية', 'الصنف', 'الكمية', 'السعر', 'الخصم', 'الإجمالي (كمية × سعر)']];
    var invoice = 0;
    (drafts || []).forEach(function (d) {
      var items = itemsOf(d) || [];
      if (!items.length) return;
      invoice++;
      var totalQty = 0, totalAmount = 0;
      var at = fmtTime(atOf(d));
      items.forEach(function (it) {
        var qty = toNum(it.qty), price = toNum(it.price);
        var line = round2(qty * price);
        totalQty += qty;
        totalAmount += line;
        rows.push([invoice, at, opLabel(d), it.name, qty, price, it.discount || '', line]);
      });
      rows.push([invoice, '', 'إجمالي الفاتورة', '', round2(totalQty), '', '', round2(totalAmount)]);
      rows.push([]);
    });
    while (rows.length > 1 && rows[rows.length - 1].length === 0) rows.pop();
    return rows;
  }

  // Rows for the two workbooks: invoice no, invoice time, operation/reason,
  // product, qty, price, discount, line total.
  function savedRows(events) {
    return sheetRows(savedDrafts(events), function () { return 'محفوظ'; },
      function (d) { return d.save.at; },
      function (d) { return d.save.items; });
  }

  function notSavedRows(events) {
    return sheetRows(notSavedDrafts(events),
      function (d) { return REASON_LABELS[d.close.reason] || 'غير معروف'; },
      function (d) { return d.close.at; },
      function (d) { return d.close.items; });
  }

  function toSavedXlsx(events) { return xlsxBytes(savedRows(events)); }
  function toNotSavedXlsx(events) { return xlsxBytes(notSavedRows(events)); }

  // Bounded ring buffer of events. Keeps the newest max events.
  function createStore(opts) {
    opts = opts || {};
    var max = opts.max || 500;
    var events = [];
    return {
      push: function (ev) {
        if (!ev) return;
        events.push(ev);
        if (events.length > max) events = events.slice(events.length - max);
      },
      pushAll: function (list) { (list || []).forEach(this.push.bind(this)); },
      all: function () { return events.slice(); },
      clear: function () { events = []; },
      toJSONL: function () { return events.map(function (e) { return JSON.stringify(e); }).join('\n'); },
      size: function () { return events.length; }
    };
  }

  return {
    MAX_NAME: MAX_NAME,
    sanitizeName: sanitizeName,
    sanitizeLine: sanitizeLine,
    snapshot: snapshot,
    diff: diff,
    clampPosition: clampPosition,
    draftsOf: draftsOf,
    savedDrafts: savedDrafts,
    notSavedDrafts: notSavedDrafts,
    unknownDrafts: unknownDrafts,
    createStore: createStore,
    TYPE_LABELS: TYPE_LABELS,
    REASON_LABELS: REASON_LABELS,
    fmtTime: fmtTime,
    csvCell: csvCell,
    csvFrom: csvFrom,
    xlsxBytes: xlsxBytes,
    sanitizeDiscount: sanitizeDiscount,
    sheetRows: sheetRows,
    savedRows: savedRows,
    notSavedRows: notSavedRows,
    toSavedXlsx: toSavedXlsx,
    toNotSavedXlsx: toNotSavedXlsx,
    toSavedCsv: toSavedCsv,
    toNotSavedCsv: toNotSavedCsv,
    itemsFromEvents: itemsFromEvents,
    toStatusCsv: toStatusCsv,
    resolvedDrafts: resolvedDrafts,
    statusRows: statusRows,
    toStatusXlsx: toStatusXlsx
  };
});

/*
 * POS Capture - content script / bookmarklet body.
 *
 * Tracks the POS cart as a draft order and records two outcomes:
 *   saved      the cart as it stood when he pressed "بيع سريع" or "دفعة"
 *   not saved  a draft that never got that press (deleted / never finished)
 * A draft whose state cannot be established stays "غير معروف" and is never
 * counted as saved.
 *
 * The strip is draggable: grab the handle and put it anywhere. Its position is
 * remembered in localStorage and kept inside the viewport.
 *
 * Local only: no network, no customer/patient data, no PIN.
 *
 * Requires core.js (window.POSCaptureCore) first.
 */
(function () {
  'use strict';
  if (window.__posCapturePanel) return;
  var CORE = window.POSCaptureCore;
  if (!CORE) { console.error('[POS Capture] core.js missing'); return; }

  var STORE_KEY = 'pos_capture_v1';
  var POS_KEY = 'pos_capture_pos_v2';
  var MAX_EVENTS = 500;
  // No button label counts as a save. Saved = the POS pushes the finished order (Payment -> validate,
  // quick sale, which validates the same way) or sends it to another session (Send Order).
  var SAVE_LABELS = [];
  var CLOSE_LABEL = 'إغلاق الجلسة';
  var XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

  function loadStore() {
    var s = CORE.createStore({ max: MAX_EVENTS });
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) {
        raw.split('\n').forEach(function (line) {
          if (!line) return;
          try {
            var ev = JSON.parse(line);
            if (!ev || !ev.type) return;
            if (ev.type.indexOf('line_') === 0 || ev.type === 'draft_start' ||
                ev.type === 'save' || ev.type === 'close' || ev.type === 'scan_close') s.push(ev);
          } catch (e) {}
        });
      }
    } catch (e) {}
    return s;
  }

  var store = loadStore();
  var config = { linesSelector: '.orderline', throttleMs: 250, enabled: true };
  var prev = [];
  var timer = null;
  var observer = null;
  var draft = null;
  var nextDraftId = 1;
  var auto = { session: true, hour: true };
  var lastBackup = null;
  var hourTimer = null;

  CORE.draftsOf(store.all()).forEach(function (d) {
    if (typeof d.id === 'number' && d.id >= nextDraftId) nextDraftId = d.id + 1;
  });

  // The POS prints a line discount as "بـ <em>2.79%</em> خصم". Read it as shown.
  function readDiscount(el) {
    var lis = el.querySelectorAll('li');
    for (var i = 0; i < lis.length; i++) {
      var t = lis[i].textContent || '';
      if (t.indexOf('خصم') === -1) continue;
      var em = lis[i].querySelector('em');
      return String((em ? em.textContent : t) || '').replace(/\s+/g, ' ').trim();
    }
    return '';
  }

  function readLines() {
    var els = document.querySelectorAll(config.linesSelector);
    var out = [];
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var nameEl = el.querySelector('.product-name');
      var priceEl = el.querySelector('.price');
      var qtyEl = el.querySelector('.info em');
      out.push({
        name: nameEl ? (nameEl.childNodes[0] ? nameEl.childNodes[0].textContent : nameEl.textContent) : '',
        price: priceEl ? priceEl.textContent : '',
        qty: qtyEl ? qtyEl.textContent : '',
        discount: readDiscount(el)
      });
    }
    return out;
  }

  function persist() {
    try { window.localStorage.setItem(STORE_KEY, store.toJSONL()); } catch (e) {}
    render();
  }

  function record(ev) { store.push(ev); persist(); }

  // Every line the draft ever held, keyed by product, with its last quantity
  // and discount. A line removed from the cart stays here, so a draft deleted
  // one line at a time still closes with all of its items.
  function noteLines(map, lines) {
    (lines || []).forEach(function (l) {
      var k = String(l.name || '').toLowerCase();
      if (!k) return;
      if (!map[k]) map[k] = { name: l.name, price: l.price, qty: 0, discount: '' };
      map[k].price = l.price;
      map[k].qty = l.qty;
      map[k].discount = l.discount || '';
    });
  }

  function itemsOfMap(map) {
    return Object.keys(map).map(function (k) { return map[k]; }).filter(function (i) { return i.qty > 0; });
  }

  function startDraft(at, lines) {
    draft = { id: nextDraftId++, at: at, items: {}, savedAt: null, savedItems: null, changedAfterSave: false };
    noteLines(draft.items, lines);
    record({ ts: at, type: 'draft_start', draft: draft.id, at: at });
  }

  function closeDraft(reason) {
    if (!draft) return;
    var items = draft.savedAt ? draft.savedItems : itemsOfMap(draft.items);
    var finalReason = reason;
    if (draft.savedAt) finalReason = draft.changedAfterSave ? 'unknown' : 'saved';
    record({ ts: Date.now(), type: 'close', draft: draft.id, at: Date.now(), reason: finalReason, items: items || [] });
    draft = null;
  }

  var lastSnap = null;
  function onProductScreen() {
    var ps = document.querySelector('.pos .product-screen');
    return !!ps && ps.offsetParent !== null && !ps.classList.contains('oe_hidden');
  }

  function tick() {
    if (!config.enabled) return;
    // Not on the product screen (payment, receipt, orders...): the cart is not drawn, so an
    // empty read is not a deleted cart. Wait for the product screen again.
    if (!onProductScreen()) return;
    var next = CORE.snapshot(readLines());
    if (next.length) lastSnap = next;
    var events = CORE.diff(prev, next, Date.now());

    if (!draft && next.length) startDraft(Date.now(), next);

    for (var i = 0; i < events.length; i++) {
      events[i].draft = draft ? draft.id : null;
      record(events[i]);
    }

    if (draft) {
      noteLines(draft.items, next);
      // A new or changed line AFTER the press means the saved picture is not
      // the whole story. The cart simply clearing is the expected result.
      if (draft.savedAt) {
        for (var j = 0; j < events.length; j++) {
          if (events[j].type === 'line_add' || events[j].type === 'line_change') draft.changedAfterSave = true;
        }
      }
      if (!next.length) closeDraft('deleted');
    }
    scanTick(events);
    prev = next;
  }


  // ---- scanned barcode that was never picked -------------------------------
  // A barcode (8+ digits) sitting in the search box starts a scan. If the
  // product is added to the order the scan is selected. If the box moves on
  // to something else without that, the scan is listed under "مش محفوظ".
  var scan = null, nextScanId = 1, doneBarcode = null;
  (function () { store.all().forEach(function (e) { if (e && e.type === 'scan_close' && typeof e.scan === 'number' && e.scan >= nextScanId) nextScanId = e.scan + 1; }); })();
  function searchValue() {
    var inp = document.querySelector('.products-widget-control input[type=text], .products-widget-control input:not([type]), .products-widget-control input');
    return inp ? String(inp.value || '').trim() : '';
  }
  function shownProducts() {
    var out = [], seen = {};
    var cards = document.querySelectorAll('.product-list article.product, .product-list .product');
    for (var i = 0; i < cards.length; i++) {
      var n = cards[i].querySelector('.product-name');
      var nm = n ? (n.getAttribute('title') || n.textContent) : '';
      nm = String(nm || '').replace(/\s+/g, ' ').trim();
      if (!nm || seen[nm.toLowerCase()]) continue;
      seen[nm.toLowerCase()] = 1;
      var pr = cards[i].querySelector('.price-tag');
      out.push({ name: nm, price: pr ? CORE.snapshot([{ name: 'x', price: pr.textContent, qty: 1 }])[0].price : 0 });
    }
    var nameIdx = -1;
    var ths = document.querySelectorAll('.product-list thead th, .product-list table th');
    for (var h = 0; h < ths.length; h++) { var ht = String(ths[h].textContent || '').trim(); if (ht === '\u0627\u0644\u0627\u0633\u0645') { nameIdx = h; break; } }
    var tds = document.querySelectorAll('.product-list tbody tr, .product-list table tr');
    for (var r = 0; r < tds.length; r++) {
      var cells = tds[r].querySelectorAll('td');
      for (var c = 0; c < cells.length; c++) {
        if (nameIdx >= 0 && c !== nameIdx) continue;
        var tx = String(cells[c].textContent || '').replace(/\s+/g, ' ').trim();
        if (tx.length < 3 || /^[\d.,\s]*(EGP)?[\d.,\s]*$/i.test(tx) || !/[A-Za-z\u0600-\u06FF]{3}/.test(tx) || seen[tx.toLowerCase()]) continue;
        seen[tx.toLowerCase()] = 1;
        out.push({ name: tx, price: 0, aux: true });
      }
    }
    return out;
  }
  function scanItems(sc) {
    var main = (sc.products || []).filter(function (p) { return p.aux; });
    if (!main.length) main = (sc.products || []).filter(function (p) { return !p.aux; });
    if (main.length) return main.map(function (p) { return { name: p.name, qty: 1, price: p.price, discount: '' }; });
    return [{ name: 'باركود ' + sc.barcode + ' (مفيش صنف ظهر)', qty: 1, price: 0, discount: '' }];
  }
  function finishScan(selected) {
    if (!scan) return;
    var sc = scan; scan = null;
    if (selected) { doneBarcode = sc.barcode; return; }
    record({ ts: Date.now(), type: 'scan_close', scan: sc.id, at: sc.at, reason: 'unselected', barcode: sc.barcode, items: scanItems(sc) });
  }
  function scanTick(events) {
    var v = searchValue();
    var isCode = /^[0-9]{8,}$/.test(v);
    if (scan) {
      for (var i = 0; i < events.length; i++) {
        var ev = events[i];
        if (ev.type !== 'line_add' && ev.type !== 'line_change') continue;
        var nm = String(ev.product || '').toLowerCase();
        var hit = (scan.products || []).some(function (p) { if (p.name.indexOf('...') !== -1 || p.name.indexOf('\u2026') !== -1) { var stem = p.name.replace(/[.\u2026]+$/, '').toLowerCase(); return stem.length >= 3 && nm.indexOf(stem) !== -1; } return p.name.toLowerCase() === nm || nm.indexOf(p.name.toLowerCase()) !== -1 || p.name.toLowerCase().indexOf(nm) !== -1; });
        if (hit) { finishScan(true); break; }
      }
    }
    if (scan && !(isCode && (v === scan.barcode || v.indexOf(scan.barcode) === 0 || scan.barcode.indexOf(v) === 0))) finishScan(false);
    if (doneBarcode && v !== doneBarcode) doneBarcode = null;
    if (!scan && isCode && !doneBarcode) scan = { id: nextScanId++, at: Date.now(), barcode: v, products: [] };
    if (scan && isCode) { scan.barcode = v.length > scan.barcode.length ? v : scan.barcode; var sp = shownProducts(); if (sp.length || !scan.products.length) scan.products = sp; }
  }

  function schedule() {
    if (timer) return;
    timer = window.setTimeout(function () { timer = null; tick(); }, config.throttleMs);
  }

  // The save signal: he pressed "بيع سريع" or "دفعة". Only the press is read.
  function onSavePress() {
    if (!config.enabled || !draft || draft.savedAt) return;
    draft.savedAt = Date.now();
    draft.savedItems = CORE.snapshot(readLines());
    if (!draft.savedItems.length && lastSnap) draft.savedItems = lastSnap;
    record({ ts: draft.savedAt, type: 'save', draft: draft.id, at: draft.savedAt, items: draft.savedItems });
  }

  // "Send Order" (إرسال طلب): the POS marks the order is_order_send and pushes it to the
  // chosen session right before it clears the cart. That push is a save signal, whatever
  // cashier/session name was chosen. Hooked once on the live POS object.
  var sendHooked = false, sendTries = 0;
  function hookSend() {
    if (sendHooked) return true;
    try {
      var env = envWithPos();
      var pos = env && env.pos;
      if (!pos || typeof pos.push_orders !== 'function') return false;
      var orig = pos.push_orders;
      pos.push_orders = function (o) {
        try { if (o && typeof o === 'object' && (o.is_order_send === true || o.finalized === true)) onSavePress(); } catch (e) {}
        return orig.apply(this, arguments);
      };
      // Payment -> method -> validate: the POS pushes the finished order here, then shows the receipt.
      var origS = pos.push_single_order;
      if (typeof origS === 'function') {
        pos.push_single_order = function (o) {
          try { if (o && typeof o === 'object') onSavePress(); } catch (e) {}
          return origS.apply(this, arguments);
        };
      }
      sendHooked = true;
      return true;
    } catch (e) { return false; }
  }
  function hookSendLoop() {
    if (hookSend() || ++sendTries > 300) return;
    window.setTimeout(hookSendLoop, 1000);
  }

  // Closing the POS session: the confirm button of the closing popup. The
  // short "إغلاق" in the top bar only opens that popup, so it is not the signal.
  function onSessionClose() {
    if (timer) { clearTimeout(timer); timer = null; }
    tick();                       // last cart state before the file is written
    finishScan(false);
    autoBackup('session');
  }

  function onClick(e) {
    var t = e.target;
    while (t && t !== document.body) {
      var label = (t.textContent || '').trim();
      if (SAVE_LABELS.indexOf(label) !== -1) { onSavePress(); return; }
      if (label === CLOSE_LABEL) { onSessionClose(); return; }
      t = t.parentNode;
    }
  }

  function onUnload() {
    finishScan(false);
    if (!draft) return;
    closeDraft(draft.savedAt ? 'unknown' : 'incomplete');
  }

  function attach() {
    if (observer) return;
    observer = new MutationObserver(schedule);
    hookSendLoop();
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    document.addEventListener('click', onClick, true);
    window.addEventListener('beforeunload', onUnload);
    tick();
  }

  function detach() {
    if (!observer) return;
    observer.disconnect();
    observer = null;
    document.removeEventListener('click', onClick, true);
    window.removeEventListener('beforeunload', onUnload);
  }

  // ---- header panel -------------------------------------------------------
  // A small 2-row grid that fills the empty blue area of the POS top bar:
  //   محفوظ   | تثبيت | JSON | إيقاف
  //   مش محفوظ | سحب   | مسح  | العدد
  // Every control is visible at once; nothing opens on top of the header.
  var bar, countEl, notEl, toggleBtn, pinBtn, dragBtn, backupBtn, lastEl;
  var drag = null;
  var pinned = false;

  function download(name, payload, mime) {
    var blob = new Blob([payload], { type: mime });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }

  // 12-hour local time, Windows-safe (no colon): 2026-12-01_10-34-PM
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function stampAt(at) {
    var d = new Date(at == null ? Date.now() : at);
    var h = d.getHours() % 12; if (h === 0) h = 12;
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) +
      '_' + pad2(h) + '-' + pad2(d.getMinutes()) + '-' + (d.getHours() < 12 ? 'AM' : 'PM');
  }
  function stamp() { return stampAt(); }

  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.setAttribute('dir', 'rtl');
      toastEl.style.cssText = 'position:fixed;z-index:2147483002;height:22px;padding:0 9px;border-radius:6px;' +
        'background:#fff;color:#4a4f5c;box-shadow:0 0 0 1px #dee2e6,0 1px 0 rgba(0,0,0,.08);' +
        'font:500 12px/22px Roboto,"Segoe UI",system-ui,Arial,sans-serif;white-space:nowrap;pointer-events:none';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    var r = bar ? bar.getBoundingClientRect() : { bottom: 30, left: 8, width: 0 };
    toastEl.style.top = (r.bottom + 4) + 'px';
    toastEl.style.left = Math.max(4, r.left) + 'px';
    toastEl.style.display = 'block';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.style.display = 'none'; }, 1000);
  }

  // Real .xlsx, built in the page: opens in Excel with Arabic intact.
  function exportSaved() {
    if (!CORE.savedDrafts(store.all()).length) { toast('لا توجد أصناف'); return false; }
    download('pos-saved-' + stamp() + '.xlsx', CORE.toSavedXlsx(store.all()), XLSX_MIME);
  }

  function exportNotSaved() {
    if (!CORE.notSavedDrafts(store.all()).length) { toast('لا توجد أصناف'); return false; }
    download('pos-notsaved-' + stamp() + '.xlsx', CORE.toNotSavedXlsx(store.all()), XLSX_MIME);
  }

  function exportJson() {
    download('pos-capture-' + stamp() + '.json', store.toJSONL(), 'application/json');
  }

  // ---- automatic backup ---------------------------------------------------
  // Two moments: when the session is closed, and once an hour while the page
  // is open. One .xlsx per moment, every draft with its status inside.
  function localStamp(at) {
    return stampAt(at);   // 2026-12-01_05-20-PM
  }

  function backupName(kind, at) {
    return (kind === 'session' ? 'pos-session-close-' : 'pos-backup-') + localStamp(at) + '.xlsx';
  }

  function autoBackup(kind, at) {
    var when = at == null ? Date.now() : at;
    if (kind === 'session' ? !auto.session : !auto.hour) return false;
    var all = store.all();
    if (!all.length) return false;                  // nothing recorded yet
    download(backupName(kind, when), CORE.toStatusXlsx(all), XLSX_MIME);
    lastBackup = { at: when, kind: kind };
    render();
    return true;
  }

  function startHourly() {
    if (!window.setInterval) return;
    if (hourTimer) window.clearInterval(hourTimer);
    hourTimer = window.setInterval(function () { if (window.__posxRecOn !== false) autoBackup('hour'); }, 60 * 60 * 1000);
  }

  function render() {
    if (!bar) return;
    var all = store.all();
    var saved = CORE.savedDrafts(all).length;
    var unk = CORE.unknownDrafts(all).length;
    if (countEl) {
      countEl.textContent = String(saved) + (unk ? '+' : '');
      countEl.title = saved + ' محفوظ' + (unk ? ' · ' + unk + ' غير معروف' : '');
      countEl.style.color = '#6ec89b';
    }
    if (notEl) {
      var ns = CORE.notSavedDrafts(all).length;
      notEl.textContent = String(ns);
      notEl.title = ns + ' غير محفوظ';
      notEl.style.color = '#e0665c';
    }
    if (toggleBtn) toggleBtn.textContent = config.enabled ? 'إيقاف' : 'تشغيل';
    if (toggleBtn) { toggleBtn.style.background = config.enabled ? '#6ec89b' : '#e0665c'; toggleBtn.style.color = '#fff'; }
    if (pinBtn) {
      pinBtn.title = pinned ? 'فك التثبيت' : 'ثبّت الشريط في مكانه';
      pinBtn.style.background = pinned ? '#1f5f87' : '#fff'; pinBtn.style.color = pinned ? '#fff' : '#4a4f5c';
    }
    if (dragBtn) { dragBtn.style.cursor = pinned ? 'pointer' : 'grab'; }
    if (backupBtn) {
      var on = auto.session && auto.hour;
      backupBtn.style.background = on ? '#6ec89b' : '#fff'; backupBtn.style.color = on ? '#fff' : '#4a4f5c';
      backupBtn.title = on
        ? 'النسخة التلقائية مفعّلة: عند قفل الجلسة وكل ساعة — دوس للإيقاف'
        : 'النسخة التلقائية موقوفة — دوس للتشغيل';
    }
    if (lastEl) {
      lastEl.textContent = lastBackup ? CORE.fmtTime(lastBackup.at).slice(11, 16) : '—';
      lastEl.title = lastBackup
        ? 'آخر نسخة تلقائية: ' + CORE.fmtTime(lastBackup.at)
        : 'لسه مفيش نسخة تلقائية في الصفحة دي';
    }
  }

  function savePos(left, top) {
    try {
      window.localStorage.setItem(POS_KEY, JSON.stringify({
        left: left, top: top, pinned: pinned,
        auto: { session: auto.session, hour: auto.hour }
      }));
    } catch (e) {}
  }

  function loadPos() {
    try {
      var raw = window.localStorage.getItem(POS_KEY);
      if (!raw) return null;
      var p = JSON.parse(raw);
      if (p.auto) {
        if (typeof p.auto.session === 'boolean') auto.session = p.auto.session;
        if (typeof p.auto.hour === 'boolean') auto.hour = p.auto.hour;
      }
      if (typeof p.left === 'number' && typeof p.top === 'number') return p;
    } catch (e) {}
    return null;
  }

  function place(left, top) {
    var w = bar.offsetWidth || 0;
    var h = bar.offsetHeight || 0;
    var pos = CORE.clampPosition(left, top, w, h, window.innerWidth || 0, window.innerHeight || 0);
    bar.style.left = pos.left + 'px';
    bar.style.top = pos.top + 'px';
    bar.style.right = 'auto';
    return pos;
  }

  function insideHeader(left, top) {
    var header = document.querySelector('.pos-topheader');
    if (!header || !header.getBoundingClientRect) return { left: left, top: top };
    var hr = header.getBoundingClientRect();
    if (!hr || !hr.width) return { left: left, top: top };
    var w = bar.offsetWidth || 0;
    var h = bar.offsetHeight || 0;
    var minLeft = Math.round(hr.left) + 4;
    var maxLeft = Math.max(minLeft, Math.round(hr.right) - 4 - w);
    var minTop = Math.round(hr.top) + 1;
    var maxTop = Math.max(minTop, Math.round(hr.bottom) - 1 - h);
    return {
      left: Math.min(Math.max(Math.round(left), minLeft), maxLeft),
      top: Math.min(Math.max(Math.round(top), minTop), maxTop)
    };
  }

  // Default spot: the empty blue area of the top bar, between the status
  // buttons on one side and the +/−/الطلبات/الإيرادات group on the other.
  // If that gap is too small, it sits at the far right of the bar instead.
  function defaultPlace() {
    var header = document.querySelector('.pos-topheader');
    var w = bar.offsetWidth || 0;
    var h = bar.offsetHeight || 0;
    var vw = window.innerWidth || 0;
    if (header && header.getBoundingClientRect) {
      var hr = header.getBoundingClientRect();
      if (hr && hr.width) {
        var top = Math.round(hr.top + (hr.height - h) / 2);
        var rightEdge = Math.round(hr.right) - 8;
        var lb = Math.round(hr.left) + 4;
        var rb = rightEdge;
        var brand = document.querySelector('.pos-branding');
        if (brand && brand.getBoundingClientRect) {
          var br = brand.getBoundingClientRect();
          if (br && br.width) rb = Math.round(br.left) - 6;
        }
        var cluster = document.querySelectorAll('.pos-rightheader .oe_status, .pos-rightheader .header-button');
        for (var i = 0; i < cluster.length; i++) {
          var b = cluster[i].getBoundingClientRect();
          if (b.width && b.height && Math.round(b.right) + 6 > lb) lb = Math.round(b.right) + 6;
        }
        var gap = rb - lb;
        var left = gap >= w ? lb + Math.round((gap - w) / 2) : rightEdge - w;
        var spot = insideHeader(left, top);
        return place(spot.left, spot.top);
      }
    }
    return place(vw - w - 12, 8);
  }

  function onPointerDown(e) {
    if (pinned) return;   // pinned: the strip stays where he put it
    drag = { dx: (e.clientX || 0) - (bar.offsetLeft || 0), dy: (e.clientY || 0) - (bar.offsetTop || 0) };
    if (e.preventDefault) e.preventDefault();
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
  }

  function onPointerMove(e) {
    if (!drag) return;
    place((e.clientX || 0) - drag.dx, (e.clientY || 0) - drag.dy);
  }

  function onPointerUp() {
    if (!drag) return;
    drag = null;
    document.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerup', onPointerUp);
    savePos(parseInt(bar.style.left, 10) || 0, parseInt(bar.style.top, 10) || 0);
  }

  var CELL = 'height:22px;padding:0 7px;border:0;border-radius:6px;cursor:pointer;' +
    'font:500 12px/22px Roboto,"Segoe UI",system-ui,Arial,sans-serif;background:#fff;color:#4a4f5c;' +
    'box-shadow:0 0 0 1px #dee2e6,0 1px 0 rgba(0,0,0,.08);white-space:nowrap';
  var CHIP = 'height:22px;line-height:22px;min-width:28px;padding:0 5px;text-align:center;border-radius:5px;' +
    'background:#fff;color:#6ec89b;box-shadow:0 1px 0 rgba(0,0,0,.15);font:700 12px/22px Roboto,"Segoe UI",system-ui,Arial,sans-serif';

  function cell(label, fn, title) {
    var b = document.createElement('button');
    b.textContent = label;
    if (title) b.title = title;
    b.style.cssText = CELL;
    b.addEventListener('click', fn);
    return b;
  }

  function column(children) {
    var d = document.createElement('div');
    d.style.cssText = 'display:flex;flex-direction:column;align-items:stretch;gap:2px';
    (children || []).forEach(function (c) { d.appendChild(c); });
    return d;
  }

  var moreBtn = null, menu = null, moveStart = null, moved = false;
  function moreUp(e) {
    document.removeEventListener('pointerup', moreUp);
    var dx = Math.abs((e.clientX || 0) - (moveStart ? moveStart.x : 0));
    var dy = Math.abs((e.clientY || 0) - (moveStart ? moveStart.y : 0));
    if (dx < 4 && dy < 4 && menu) menu.style.display = menu.style.display === 'none' ? 'flex' : 'none';
  }

  function buildBar() {
    bar = document.createElement('div');
    bar.id = '__pos_capture_panel';
    bar.setAttribute('dir', 'rtl');
    bar.style.cssText = 'position:fixed;top:6px;right:8px;display:flex;align-items:center;gap:5px;' +
      'background:transparent;color:#fff;border:0;' +
      'border-radius:8px;padding:0;white-space:nowrap;' +
      'font:500 12px/22px Roboto,"Segoe UI",system-ui,Arial,sans-serif;z-index:900';
    if (!document.getElementById('__pos_capture_css')) {
      var st = document.createElement('style');
      st.id = '__pos_capture_css';
      st.textContent = '#__pos_capture_panel button:hover{filter:brightness(.94)}#__pos_capture_panel button:active{filter:brightness(.88)}';
      (document.head || document.documentElement).appendChild(st);
    }

    pinBtn = cell('', function () {
      pinned = !pinned;
      render();
      savePos(parseInt(bar.style.left, 10) || 0, parseInt(bar.style.top, 10) || 0);
    }, 'ثبّت الشريط في مكانه أو فك التثبيت');
    pinBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M12 17v5"/><path d="M9 3h6l-1 7 3 3v2H7v-2l3-3z"/></svg>';
    pinBtn.style.cssText += ';display:inline-flex;align-items:center;justify-content:center;width:28px;padding:0;overflow:hidden';
    // The POS page CSS stretches svg elements, so fix the icon size with !important.
    var pinSvg = pinBtn.querySelector('svg');
    if (pinSvg) {
      var fix = { display: 'block', width: '14px', height: '14px', 'min-width': '14px', 'min-height': '14px',
        'max-width': '14px', 'max-height': '14px', margin: '0', padding: '0', flex: 'none', position: 'static', transform: 'none' };
      Object.keys(fix).forEach(function (k) { pinSvg.style.setProperty(k, fix[k], 'important'); });
    }

    dragBtn = document.createElement('button');
    dragBtn.textContent = '⠿';
    dragBtn.title = 'اسحب من هنا لتغيير المكان';
    dragBtn.style.cssText = CELL + ';cursor:grab';
    dragBtn.addEventListener('pointerdown', onPointerDown);
    dragBtn.setAttribute('data-role', 'drag-handle');

    backupBtn = cell('نسخة', function () {
      var on = !(auto.session && auto.hour);
      auto.session = on;
      auto.hour = on;
      if (on) startHourly();
      render();
      savePos(parseInt(bar.style.left, 10) || 0, parseInt(bar.style.top, 10) || 0);
    }, 'النسخة التلقائية: عند قفل الجلسة وكل ساعة');

    lastEl = document.createElement('div');
    lastEl.textContent = '—';
    lastEl.title = 'آخر نسخة تلقائية';
    lastEl.style.cssText = CHIP;

    countEl = document.createElement('div');
    countEl.textContent = '0';
    countEl.title = 'عدد الطلبات المحفوظة';
    countEl.style.cssText = CHIP;
    notEl = document.createElement('div');
    notEl.textContent = '0';
    notEl.title = 'عدد الطلبات غير المحفوظة';
    notEl.style.cssText = CHIP;
    function lbl(t) { var d = document.createElement('div'); d.textContent = t; d.style.cssText = CHIP + ';color:#4a4f5c;font-weight:500;padding:0 9px;flex:1 1 auto;text-align:start'; return d; }
    function rowOf(a, b) { var d = document.createElement('div'); d.style.cssText = 'display:flex;flex-direction:row;align-items:center;gap:5px'; d.appendChild(a); d.appendChild(b); return d; }

    // visible: محفوظ, مش محفوظ, pin icon, and one toggle (also the drag handle) for the dropdown
    bar.style.cssText += ';position:fixed';
    bar.appendChild(cell('محفوظ', exportSaved, 'تنزيل Excel بالأصناف اللي اتحفظت'));
    bar.appendChild(cell('مش محفوظ', exportNotSaved, 'تنزيل Excel بالأصناف اللي ماتحفظتش'));
    bar.appendChild(pinBtn);
    moreBtn = dragBtn;
    moreBtn.textContent = '\u22ef';
    moreBtn.title = 'المزيد (اسحب لتغيير المكان)';
    moreBtn.removeEventListener('pointerdown', onPointerDown);
    moreBtn.addEventListener('pointerdown', function (e) {
      moveStart = { x: e.clientX || 0, y: e.clientY || 0 };
      moved = false;
      onPointerDown(e);
      document.addEventListener('pointerup', moreUp);
    });
    bar.appendChild(moreBtn);

    menu = document.createElement('div');
    menu.id = '__pos_capture_menu';
    menu.setAttribute('dir', 'rtl');
    menu.style.cssText = 'position:absolute;top:100%;right:0;margin-top:4px;display:none;' +
      'background:#fff;border-radius:8px;padding:5px;box-shadow:0 3px 10px rgba(0,0,0,.25);border:1px solid #dee2e6;' +
      'flex-direction:column;gap:3px;z-index:2147483001';
    var ordersBlk = column([rowOf(lbl('الأوردرات المحفوظة'), countEl), rowOf(lbl('الأوردرات غير المحفوظة'), notEl)]);
    menu.appendChild(ordersBlk);
    menu.appendChild(column([backupBtn, lastEl]));
    menu.appendChild(column([
      cell('JSON', exportJson, 'الملف الخام'),
      cell('مسح', function () {
        store.clear();
        prev = [];
        draft = null;
        persist();
      }, 'مسح كل اللي اتسجل')
    ]));
    // menu rows are side by side pairs
    [].forEach.call(menu.children, function (r) { r.style.flexDirection = 'row'; });
    ordersBlk.style.flexDirection = 'column';
    bar.appendChild(menu);
    document.addEventListener('pointerdown', function (e) {
      if (menu && menu.style.display !== 'none' && !bar.contains(e.target)) menu.style.display = 'none';
    });

    var posRoot = document.querySelector('.pos') || document.body;
    posRoot.appendChild(bar);
    // Odoo may rebuild its root: put the panel back in the same frame, no timer.
    try {
      new MutationObserver(function () {
        var r = document.querySelector('.pos');
        if (r && bar.parentNode !== r) r.appendChild(bar);
      }).observe(document.body, { childList: true, subtree: false });
      new MutationObserver(function () {
        var r = document.querySelector('.pos');
        if (r && bar.parentNode !== r) r.appendChild(bar);
      }).observe(posRoot, { childList: true });
    } catch (e) {}

    var saved = loadPos();
    if (saved && saved.pinned) pinned = true;
    defaultPlace();   // always the default spot on load; a dragged position is not restored
    render();
  }

  window.__posCapture = {
    config: config,
    dump: function () { return store.all(); },
    jsonl: function () { return store.toJSONL(); },
    size: function () { return store.size(); },
    drafts: function () { return CORE.draftsOf(store.all()); },
    clear: function () { store.clear(); prev = []; draft = null; persist(); },
    flush: function () { if (timer) { clearTimeout(timer); timer = null; } tick(); },
    pressSave: function () { onSavePress(); },
    stampAt: stampAt,
    exportSaved: exportSaved,
    exportNotSaved: exportNotSaved,
    exportJson: exportJson,
    bar: function () { return bar; },
    pinned: function () { return pinned; },
    moveTo: function (x, y) { return place(x, y); },
    stop: function () { config.enabled = false; detach(); render(); },
    start: function () { config.enabled = true; attach(); render(); },
    session: function () { return readSession(); },
    checkSession: checkSession,
    backupNow: function (kind) { return autoBackup(kind === 'session' ? 'session' : 'hour'); },
    lastBackup: function () { return lastBackup; },
    auto: function () { return auto; }
  };

  // One log per POS session. The POS session name is read from the POS itself.
  // Same name: keep. A different name: the old list moves to one "previous session"
  // slot in localStorage (the auto backup file on session close is the main safe copy)
  // and the log starts empty. If the name cannot be read, nothing changes.
  var SES_KEY = 'pos_capture_session_v1';
  var PREV_KEY = 'pos_capture_prev_session_v1';
  function envWithPos() {
    // Real POS: window.owl.App.apps does not exist. The POS env is reached by
    // walking the component tree from odoo.__WOWL_DEBUG__.root (same path the POS debug tools use).
    try {
      var root = window.odoo && window.odoo.__WOWL_DEBUG__ && window.odoo.__WOWL_DEBUG__.root;
      var seen = 0;
      var walk = function (n, d) {
        if (!n || d > 40 || seen++ > 5000) return null;
        var e = n.component && n.component.env;
        if (e && e.pos) return e;
        var ch = n.children || {};
        for (var k in ch) { var r = walk(ch[k], d + 1); if (r) return r; }
        return null;
      };
      var env = root && walk(root.__owl__, 0);
      if (env) return env;
    } catch (e) {}
    try {
      var apps = window.owl && window.owl.App && window.owl.App.apps;
      var found = null;
      if (apps) apps.forEach(function (a) {
        try {
          var env2 = a.env || (a.root && a.root.component && a.root.component.env);
          if (env2 && env2.pos) found = env2;
        } catch (e) {}
      });
      return found;
    } catch (e) { return null; }
  }
  function readSession() {
    try {
      var env = envWithPos();
      var ps = env && env.pos && env.pos.pos_session;
      return ps && ps.name ? { name: String(ps.name), id: ps.id } : null;
    } catch (e) { return null; }
  }
  function checkSession() {
    var cur = readSession();
    if (!cur) return false;
    var saved = null;
    try { saved = JSON.parse(window.localStorage.getItem(SES_KEY) || 'null'); } catch (e) {}
    if (saved && saved.name && saved.name !== cur.name) {
      try {
        window.localStorage.setItem(PREV_KEY, JSON.stringify({ session: saved.name, at: Date.now(), jsonl: store.toJSONL() }));
      } catch (e) {}
      store.clear();
      prev = [];
      draft = null;
      nextDraftId = 1;
      persist();
    }
    try { window.localStorage.setItem(SES_KEY, JSON.stringify({ name: cur.name, id: cur.id })); } catch (e) {}
    return true;
  }
  var sesTries = 0;
  (function sesLoop() {
    var ok = false;
    try { ok = checkSession(); } catch (e) {}
    if (!ok && ++sesTries < 120) window.setTimeout(sesLoop, 1000);
  })();

  attach();
  buildBar();
  startHourly();
  window.__posCapturePanel = bar;
})();

})();
}
function bar(){var b=document.getElementById('__pos_capture_panel');return b;}
function on(){want=true;window.__posxRecOn=true;
 if(loaded&&window.__posCapture){try{window.__posCapture.start();}catch(e){}var b=bar();if(b)b.style.display='flex';return;}
 tries=0;go();}
function go(){timer=null;if(!want||loaded)return;
 if(document.body&&document.querySelector('.pos .product-screen')&&document.querySelector('.pos .status-buttons')&&!document.querySelector('.screen-login')&&document.readyState!=='loading'){
  try{runRec();loaded=true;}catch(e){console.warn('[POS rec]',e);}
 }
 if(!loaded&&++tries<200)timer=setTimeout(go,1000);}
function off(){want=false;window.__posxRecOn=false;if(timer){clearTimeout(timer);timer=null;}
 if(loaded&&window.__posCapture){try{window.__posCapture.stop();}catch(e){}var b=bar();if(b)b.style.display='none';}}
// Default OFF (Alaa, 2.2.8): the recorder must not start just because the extension is on.
// It runs only after he explicitly enables it (popup toggle off->on), remembered in page storage.
var ARM='posx_rec_armed',sawOff=false;
function armed(){try{return window.localStorage.getItem(ARM)==='1';}catch(e){return false;}}
function arm(v){try{if(v)window.localStorage.setItem(ARM,'1');else window.localStorage.removeItem(ARM);}catch(e){}}
function stat(v){try{if(v)document.documentElement.removeAttribute('data-posx-rec-status');else document.documentElement.setAttribute('data-posx-rec-status','off');}catch(e){}}
function apply(v){
 if(v==='off'){sawOff=true;arm(false);stat(false);off();return;}
 if(v==='on'){
  if(armed()){stat(true);on();return;}
  if(sawOff){arm(true);stat(true);on();return;}
  stat(false);off();return;
 }
 stat(false);off();
}
window.addEventListener(EVT,function(e){apply(e.detail);});
apply(document.documentElement.getAttribute(ATTR));
})();
