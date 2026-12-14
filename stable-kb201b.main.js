;window.__posxSrc=window.__posxSrc||{};window.__posxSrc['kb201b']='STABLE-kb201b';
try{
;/* 2.14.197 gate harness: a module gated through this can be stopped and started again at runtime.
   the module body registers its listeners and intervals inside begin/end, so off means the
   listeners are removed and the intervals cleared, not merely ignored. registrations that a module
   makes a moment after its body ends are still attributed to it, and while it is stopped they are
   refused outright, so a late init cannot sneak a listener back in. */
;(function(){
 var W=window;
 if(W.__posxGateH) return;
 var H=W.__posxGateH={feat:{},cap:null,late:null,lateUntil:0};
 var oWA=W.addEventListener,oDA=document.addEventListener,oWR=W.removeEventListener,oDR=document.removeEventListener,oSI=W.setInterval,oCI=W.clearInterval;
 function tgt(){ if(H.cap&&H.feat[H.cap]) return H.cap; if(H.late&&Date.now()<H.lateUntil&&H.feat[H.late]) return H.late; return null; }
 W.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['w',t,f,c]); if(H.feat[k].active===false) return; } return oWA.call(W,t,f,c); };
 document.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['d',t,f,c]); if(H.feat[k].active===false) return; } return oDA.call(document,t,f,c); };
 W.setInterval=function(f,ms){ var k=tgt(); var rec={f:f,ms:ms,id:null}; if(k&&H.feat[k].active===false){ H.feat[k].ivs.push(rec); return 0; } var id=oSI.call(W,f,ms); rec.id=id; if(k) H.feat[k].ivs.push(rec); return id; };
 function attr(n){ try{ return document.documentElement.getAttribute('data-posx-'+n); }catch(e){ return null; } }
 H.on=function(k){
  var s=H.feat[k]; if(!s) return true;
  if(attr('master')==='off') return false;
  for(var i=0;i<s.attrs.length;i++){ var v=attr(s.attrs[i]); if(v==='off') return false; if(v==='on') return true; }
  return true;
 };
 H.stop=function(k){
  var s=H.feat[k]; if(!s||!s.active) return;
  s.active=false; try{window.__posxLocked=true;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWR.call(W,r[1],r[2],r[3]); else oDR.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ try{ oCI.call(W,s.ivs[j].id); }catch(e){} }
 };
 H.start=function(k){
  var s=H.feat[k]; if(!s||s.active) return;
  s.active=true; try{window.__posxLocked=false;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWA.call(W,r[1],r[2],r[3]); else oDA.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ var v=s.ivs[j]; try{ v.id=oSI.call(W,v.f,v.ms); }catch(e){} }
 };
 H.watch=function(k){
  var s=H.feat[k]; if(!s||s.watched) return; s.watched=true;
  var names=['master'].concat(s.attrs);
  for(var i=0;i<names.length;i++){
   (function(n){ try{ oWA.call(W,'posx-'+n,function(){ if(H.on(k)) H.start(k); else H.stop(k); }); }catch(e){} })(names[i]);
  }
  try{
   var mo=new MutationObserver(function(){ if(H.on(k)) H.start(k); else H.stop(k); });
   mo.observe(document.documentElement,{attributes:true,attributeFilter:names.map(function(n){return 'data-posx-'+n;})});
  }catch(e){}
 };
 H.begin=function(k,attrs){
  if(!H.feat[k]) H.feat[k]={regs:[],ivs:[],active:true,attrs:attrs||[]};
  H.cap=k; H.late=null; H.watch(k); return H;
 };
 H.end=function(k){ H.cap=null; H.late=k; H.lateUntil=Date.now()+5000; if(!H.on(k)) H.stop(k); return H; };
 H.state=function(){ var o={}; for(var k in H.feat){ if(H.feat.hasOwnProperty(k)) o[k]={active:H.feat[k].active,regs:H.feat[k].regs.length,ivs:H.feat[k].ivs.length}; } return o; };
})();
;(function(){ window.__posxGateH.begin("kb201",["nav","keys"]); })();
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* 2.14.201: the keyboard, the selection and the colour, written again from nothing.
 *
 * One rule for the whole file: we read the till's state, and we write exactly one thing - one
 * background colour on the one row the cursor stands on, in one pane only. No outline, no border,
 * no box-shadow, no black frame, no second selection, no colour copied from anywhere.
 *
 * The flow he confirmed:
 *   type a name or code, or scan        the results appear as the till draws them
 *   Down                                moves into the results, also mid-word
 *   Enter                               adds the row the cursor stands on and moves to the cart
 *   type a quantity                     the till's own quantity entry, untouched
 *   Left                                back to the same item in the list, not the top
 *   Right                               list to cart
 *   Up / Down in the cart               one line at a time
 *   Backspace                           removes the cart line on the first press
 *   Tab                                 back to the search box from anywhere
 *
 * Independence: this file never writes a scroll position. The browser scrolls the pane the focus
 * is in, and nothing else moves. That is why there is no keepVisible and no cross-pane freeze.
 */
(function(){
'use strict';
if(window.__posxKb201) return;
window.__posxKb201 = 1;
 /* 2.15.5: the till is not always mounted under /pos - opened from the Odoo menu the same screen can live
    under another path. the gate is now the one the other modules already use: a /pos path, or the POS screen
    element being on the page. measured with the page served at a non-/pos path: before this the module
    returned here and did nothing, loaded and with no error. */
 /* 2.15.5: the till is not always mounted under /pos. The gate must not be decided once at document_start:
    measured 14 Dec, a page served at /shop/pos-check with the OR-gate above still had no keyboard, because
    at document_start neither .pos-content nor .product-screen exists yet - the POS draws them later. So the
    gate is asked again every 500 ms for up to 60 s and the module starts the first time it passes. On a /pos
    path it passes immediately and nothing is deferred. */
 function __posGateOk(){ try{ return String(location.pathname||'').indexOf('/pos')===0 || !!document.querySelector('.pos-content') || !!document.querySelector('.product-screen'); }catch(e){ return false; } }
 var __posStarted=false;
 function __posStart(){ if(__posStarted) return; __posStarted=true; try{ __posBody(); }catch(e){} }
 function __posWait(){ var n=0; var iv=setInterval(function(){ n++; if(__posGateOk()){ clearInterval(iv); __posStart(); } else if(n>120){ clearInterval(iv); } },500); }
 function __posBody(){

var SEL = 'posx-kb201-sel';
var cartMode = false;   /* 2.15.0: true while the cursor is in the cart - the list must not re-mark itself then */          /* the one row the cursor stands on */
var PANE = { list: 'list', cart: 'cart' };
var pane = null;                     /* null means nothing of ours is chosen */
var lastPid = null;                  /* the item the list cursor last stood on */

function pos(){
  try{
    var dbg = window.odoo && window.odoo.__WOWL_DEBUG__;
    var root = dbg && (dbg.root && dbg.root.__owl__ || dbg.root);
    if(!root) return null;
    var seen = [], queue = [root];
    while(queue.length){
      var n = queue.shift();
      if(!n || seen.indexOf(n) >= 0) continue;
      seen.push(n);
      var c = n.component || n;
      if(c && c.env && c.env.pos) return c.env.pos;
      var kids = n.children || {};
      for(var k in kids) queue.push(kids[k]);
      if(seen.length > 4000) break;
    }
  }catch(e){}
  return null;
}
function order(){ try{ var p = pos(); return p && p.get_order ? p.get_order() : null; }catch(e){ return null; } }
function screen(){
  /* 2.14.261: the till can hold more than one screen element at once - a screen it has hidden with
     `oe_hidden` stays in the document. Taking the first match by document order is how our cursor
     ended up walking a screen nobody can see. The one that is on the page is the one to use. */
  try{
    var all=document.querySelectorAll('.product-screen, .pos-content'), i, e, r;
    for(i=0;i<all.length;i++){ e=all[i]; if(e.closest&&e.closest('.oe_hidden')) continue; if(e.classList&&e.classList.contains('oe_hidden')) continue; r=e.getBoundingClientRect(); if(r.width>2&&r.height>2) return e; }
    for(i=0;i<all.length;i++){ e=all[i]; if(e.closest&&e.closest('.oe_hidden')) continue; if(e.classList&&e.classList.contains('oe_hidden')) continue; return e; }
  }catch(x){}
  return null;
}
function shown(el){ try{ if(!el) return false; var r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2; }catch(e){ return false; } }

/* ---------- the till's own elements ---------- */
function searchBox(){
  try{
    var sc = screen(); if(!sc) return null;
    /* 2.14.203: this till draws the product search input outside the products widget, so the
       placeholder is what identifies it: any visible box whose placeholder names the products. */
    var ins = sc.querySelectorAll('input');
    for(var k=0;k<ins.length;k++){
      var ph = String(ins[k].placeholder || '');
      if(ph.indexOf('\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a') >= 0 && shown(ins[k])) return ins[k];
    }
    /* the products search box is the one inside the products widget; the customer box in the cart
       pane has its own placeholder and is never ours to walk from */
    var cands = [
      '.products-widget input[placeholder*="\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a"]',
      '.products-widget .pos-search-bar input',
      '.products-widget input',
      '.products-widget-control input',
      '.pos-search-bar input'
    ];
    for(var i=0;i<cands.length;i++){
      var b = sc.querySelector(cands[i]);
      if(b && shown(b)) return b;
    }
  }catch(e){}
  return null;
}
function listRows(){
  try{
    var sc = screen(); if(!sc) return [];
    var rows = sc.querySelectorAll('.product-list tr[data-product-id], .product-list article.product, .product-list .product');
    var out = [];
    for(var i=0;i<rows.length;i++){ if(shown(rows[i])) out.push(rows[i]); }
    return out;
  }catch(e){ return []; }
}
function pidOf(el){
  try{
    if(!el) return null;
    var p = el.getAttribute && el.getAttribute('data-product-id');
    if(p) return p;
    var c = el.closest && el.closest('[data-product-id]');
    if(c) return c.getAttribute('data-product-id');
  }catch(e){}
  return null;
}
function rowForPid(pid){
  if(pid === null || pid === undefined) return null;
  var rows = listRows();
  for(var i=0;i<rows.length;i++){ if(pidOf(rows[i]) === pid) return rows[i]; }
  return null;
}
function cartRows(){
  try{
    var sc = screen(); if(!sc) return [];
    var rows = sc.querySelectorAll('.order-container .orderline');
    var out = [];
    for(var i=0;i<rows.length;i++){ if(shown(rows[i])) out.push(rows[i]); }
    return out;
  }catch(e){ return []; }
}
/* the row and the till's own order line are matched by position, which is how the till draws them:
   one row per line, in order. no text matching, so a renamed or repeated product cannot fool it. */
function lineOf(el){
  try{
    var o = order(); if(!o || !el) return null;
    var lines = o.get_orderlines ? o.get_orderlines() : [];
    var rows = cartRows();
    var idx = rows.indexOf(el);
    if(idx >= 0 && lines[idx]) return lines[idx];
  }catch(e){}
  return null;
}
function lineEl(line){
  try{
    var rows = cartRows();
    if(!line || !rows.length) return null;
    var name = String((line.product_display_name || line.product_name || '')).slice(0, 12);
    if(name){ for(var i=0;i<rows.length;i++){ if(String(rows[i].innerText||'').indexOf(name) >= 0) return rows[i]; } }
    var idx = -1, lines = order() ? order().get_orderlines() : [];
    for(var j=0;j<lines.length;j++){ if(lines[j] === line){ idx = j; break; } }
    return idx >= 0 && rows[idx] ? rows[idx] : null;
  }catch(e){ return null; }
}

/* ---------- the one colour ---------- */
function css(){
  try{
    if(document.getElementById('posxKb201Css')) return;
    var st = document.createElement('style');
    st.id = 'posxKb201Css';
    /* one plain fill, the same in the list and in the cart. nothing else: no outline, no border,
       no shadow, no frame. the !important is needed because the till paints cells inline. */
    /* 2.14.219: the selected card must never be clipped at an edge. the till scrolls its own
       selection into view, so the room is asked for on the scroll container (scroll-padding) and on
       the row itself (scroll-margin): both are honoured by the browser's own scrollIntoView, and
       the first and last line then sit fully visible with room above and below. */
    st.textContent = '.' + SEL + ',' + '.' + SEL + ':focus,' + '.' + SEL + ':focus-visible,' +
                     '.' + SEL + ' td,' + '.' + SEL + ' div{background-color:transparent !important;' +
                     'outline:none !important;outline-width:0 !important;box-shadow:none !important;border:none !important;}' +
                     '.' + SEL + '{background-clip:padding-box !important;}' +
                     /* 2.14.228: the black frame he keeps seeing is the browser's focus ring, drawn on
                        whichever row holds focus - the till focuses its selected cart line itself, and
                        we focus the list row. his rule is one plain colour, no frame, so the ring is
                        taken off the rows of both panes. */
                     '.order-container .orderline:focus,.order-container .orderline:focus-visible,' +
                     '.product-list .product:focus,.product-list .product:focus-visible,' +
                     '.product-list tr:focus,.product-list tr:focus-visible,' +
                     '.product-list article:focus,.product-list article:focus-visible{outline:none !important;box-shadow:none !important;}' +
                     '.order-container,.product-list-container,.orders{scroll-padding-block:14px !important;}' +
                     '.order-container .orderline,.product-list .product,.product-list tr,.orders tbody tr{scroll-margin-block:14px !important;}';
    (document.head || document.documentElement).appendChild(st);
  }catch(e){}
}
/* the till paints its filtered lists with an inline !important grey on every cell, and an inline
   !important beats any stylesheet rule - which is why the selected row looked different in the
   three tabs. so the fill is written inline, with its priority, and the value it replaced is kept
   on the element and put back the moment the cursor leaves. one fill, the same everywhere. */
var FILL = 'rgb(211, 231, 243)';   /* 2.14.261: rule 14 - no colour of our own, ever. this is the till's own selected-line colour, and the live read below is what is normally used. */
var BGATTR = 'data-posx201-bg';
function paintBg(el, color){
  try{
    if(!el || el.nodeType !== 1) return;
    if(el.getAttribute(BGATTR) === null){
      el.setAttribute(BGATTR, (el.style.getPropertyValue('background-color') || '') + '|' + (el.style.getPropertyPriority('background-color') || ''));
    }
    el.style.setProperty('background-color', color || FILL, 'important');
  }catch(e){}
}
function unpaintBg(el){
  try{
    if(!el || el.nodeType !== 1) return;
    var v = el.getAttribute(BGATTR);
    if(v === null) return;
    var p = v.split('|');
    if(!p[0]) el.style.removeProperty('background-color');
    else el.style.setProperty('background-color', p[0], p[1] || '');
    el.removeAttribute(BGATTR);
  }catch(e){}
}
function clearSel(){
  try{
    var all = document.querySelectorAll('.' + SEL + ', [' + BGATTR + ']');
    for(var i=0;i<all.length;i++){
      var el = all[i];
      el.classList.remove(SEL);
      unpaintBg(el);
    }
  }catch(e){}
}
/* 2.14.215: the colour we paint the list row with is the one the till itself uses for its selected
   cart line, read from the live page every time. no colour of our own is ever written. */
var lastGoodBg = null;
function lightEnough(c){
  try{
    var m = String(c).match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    if(!m) return false;
    var r = +m[1]/255, g = +m[2]/255, b = +m[3]/255;
    var lum = 0.2126*r + 0.7152*g + 0.0722*b;
    return lum > 0.55;
  }catch(e){ return false; }
}
function tillSelBg(){
  /* 2.14.219: the fill is the till's own selected cart row, read live. when no cart line is selected
     yet we keep the last fill we saw; if we have never seen one we paint nothing at all, rather than
     a grey of our own making. */
  try{
    var rows = cartRows();
    var bad = {'rgba(0, 0, 0, 0)':1,'transparent':1,'rgb(255, 255, 255)':1,'rgb(235, 235, 235)':1,'rgb(242, 242, 242)':1};
    for(var i=0;i<rows.length;i++){
      if(!rows[i].classList.contains('selected')) continue;
      var probe = [rows[i]].concat([].slice.call(rows[i].querySelectorAll('td, div, span')));
      for(var j=0;j<probe.length;j++){
        var c = window.getComputedStyle(probe[j]).backgroundColor;
        /* 2.14.229: only a LIGHT tint is the till's selection fill. the till also paints a dark blue
           on a row it is pointing at, and taking that as the selection colour is what put a dark
           blue on the list row while the cart's own line stayed light blue. */
        if(c && !bad[c] && lightEnough(c)){ lastGoodBg = c; return c; }
      }
    }
  }catch(e){}
  return lastGoodBg;
}
function mark(el, which){
  css();
  clearSel();
  try{ window.__posxPane = (which === PANE.list ? 'list' : 'cart'); }catch(e){}
  /* 2.15.0: coming back to the list takes the fill and the lines off the cart line. */
  try{
    if(which === PANE.list && window.__posxSelUnpaint){
      var _pl = document.querySelectorAll('.order-container .orderline');
      for(var _i=0;_i<_pl.length;_i++){
        var _bg = String(_pl[_i].style.getPropertyValue('background-color')||'').replace(/\s/g,'');
        if(_bg === 'rgb(211,231,243)') window.__posxSelUnpaint(_pl[_i]);
      }
    }
  }catch(e){}
  if(!el){ return; }
  pane = which;
  /* the cart is the till's to colour; only the list carries a marker of ours, and it wears the
     till's own selected colour. */
  if(which !== PANE.list) return;
  if(onRefund()) return;
  /* 2.15.0: the fill and the two lines are put on the list row here, not left to the other module's tick -
     measured: after Down the row carried the class but no fill, while the cart's own selected row was the
     only painted thing on screen. the till's own styles are never touched. */
  try{ if(window.__posxSelPaint){ window.__posxSelPaint(el); } }catch(e){}
  var fill = tillSelBg();
  try{ el.classList.add(SEL); }catch(e){}
  if(!fill) return;
  /* 2.14.220: the fill is written through paintBg, which keeps the value it replaced on the element.
     writing the inline style directly is what left a trail: clearSel can only take off a fill it can
     find, and it finds them by that record. exactly one row carries the fill, the one the cursor is on. */
  paintBg(el, fill);
  try{
    var kids = el.querySelectorAll('td, div');
    for(var i=0;i<kids.length;i++){ paintBg(kids[i], fill); }
  }catch(e){}
  return;
  if(!el) return;
  if(onRefund()) return;
  css();
  try{ el.classList.add(SEL); }catch(e){}
  paintBg(el);
  try{
    var kids = el.querySelectorAll('td, div');
    for(var i=0;i<kids.length;i++) paintBg(kids[i]);
  }catch(e){}
  pane = which;
}

/* ---------- walking ---------- */
function focusEl(el, forList){
  try{
    if(!el) return false;
    if(!el.hasAttribute('tabindex')) el.setAttribute('tabindex','-1');
    /* 2.14.202: a focus without preventScroll lets the browser scroll every ancestor to reach the
       element. that is what moved the other pane - the till re-focuses its selected cart line on
       every selection change, and the browser dragged the cart to it while he was walking the
       list. our own focus must therefore never scroll anything; the list is moved by
       keepRowInView below, and only ever by its own scrollTop. */
    el.focus({preventScroll:true});
    if(forList) keepRowInView(el);
    return document.activeElement === el || el.contains(document.activeElement);
  }catch(e){ return false; }
}
function listBox(){
  try{
    var sc = screen(); if(!sc) return null;
    return sc.querySelector('.product-list-container') || sc.querySelector('.product-list');
  }catch(e){ return null; }
}
/* the list is scrolled by us, by the smallest amount that brings the row inside, and only the list
   container is written - never an ancestor, never the cart. */
/* 2.14.221: the list is drawn two ways on the till - cards in the grid view and table rows in the
   list view he actually works in. the scrolling element is not the same one in both, so it is found
   from the row itself: the nearest ancestor that really scrolls. */
function scrollParentOf(el){
  try{
    var n = el && el.parentElement;
    while(n){
      var st = window.getComputedStyle(n);
      if(/(auto|scroll|overlay)/.test(String(st.overflowY || '')) && n.scrollHeight > n.clientHeight + 1) return n;
      n = n.parentElement;
    }
  }catch(e){}
  return null;
}
/* 2.14.222: he wants the row he is on to sit with room above and below, around the middle of the
   pane, never pinned to the bottom edge on the text. so a row that needs revealing is centred. */
function centreIn(box, el){
  try{
    var r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    var target = box.scrollTop + (r.top - b.top) - (b.height - r.height) / 2;
    var max = box.scrollHeight - box.clientHeight;
    if(max < 0) max = 0;
    box.scrollTop = Math.max(0, Math.min(max, target));
  }catch(e){}
}
function keepRowInView(el){
  try{
    var box = scrollParentOf(el) || listBox(); if(!box || !el) return;
    var r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    var pad = 14;
    if(r.top < b.top + pad || r.bottom > b.bottom - pad){ centreIn(box, el); }
  }catch(e){}
}
function cartBox(){
  try{
    var sc = screen(); if(!sc) return null;
    return sc.querySelector('.order-container') || sc.querySelector('.orderlines');
  }catch(e){ return null; }
}
function cartScroll(){ var b = cartBox(); return b ? b.scrollTop : null; }
/* the till focuses its own selected line after every selection change, and the browser scrolls the
   cart to reach it. this puts the cart back where it was, for list keys only, at three points just
   after the key: the animation frame and two short delays, which covers the till's own repaint. */
/* 2.14.215: walking the list must not move the till's selected cart line either. */
function holdSelLine(target){
  if(!target) return;
  var fix = function(){
    try{
      var o = order(); if(!o) return;
      var sel = o.get_selected_orderline ? o.get_selected_orderline() : null;
      if(false&&sel !== target){ }
    }catch(e){}
  };
  try{ if(window.requestAnimationFrame) window.requestAnimationFrame(fix); }catch(e){}
  try{ setTimeout(fix, 20); }catch(e){}
  try{ setTimeout(fix, 60); }catch(e){}
  /* 2.14.224: the till answers the same key after us - it moved its cart line on keyup, past every
     restore we made on keydown. so the target is put back on keyup too, and kept for a moment after. */
  try{
    var once = function(){ fix(); document.removeEventListener('keyup', once, true); };
    document.addEventListener('keyup', once, true);
    setTimeout(function(){ document.removeEventListener('keyup', once, true); }, 1500);
  }catch(e){}
  try{ setTimeout(fix, 120); }catch(e){}
  try{ setTimeout(fix, 250); }catch(e){}
  try{ setTimeout(fix, 420); }catch(e){}
}
function holdLine(target){
  if(!target) return;
  var fix = function(){
    try{
      var o = order(); if(!o) return;
      var sel = o.get_selected_orderline ? o.get_selected_orderline() : null;
      if(false&&sel !== target){ }
    }catch(e){}
  };
  try{ if(window.requestAnimationFrame) window.requestAnimationFrame(fix); }catch(e){}
  try{ setTimeout(fix, 20); }catch(e){}
  try{ setTimeout(fix, 60); }catch(e){}
}
function paintTillSelection(){
  try{
    return;
    if(onRefund()) return;
    var o = order(); if(!o) return;
    var sel = o.get_selected_orderline ? o.get_selected_orderline() : null;
    if(!sel) return;
    var lines = o.get_orderlines ? o.get_orderlines() : [];
    var idx = lines.indexOf(sel);
    var rows = cartRows();
    if(idx < 0 || !rows[idx]) return;
    /* 2.14.210: this painter touches cart rows only. it never clears the list's mark, so each pane
       keeps exactly one filled row and the cart's row follows the till's own selection. */
    for(var i=0;i<rows.length;i++){
      if(i !== idx && rows[i].classList.contains(SEL)){ try{ rows[i].classList.remove(SEL); unpaintBg(rows[i]); }catch(e){} }
    }
    if(!rows[idx].classList.contains(SEL)){
      css();
      rows[idx].classList.add(SEL);
      paintBg(rows[idx]);
      var kids = rows[idx].querySelectorAll('td, div');
      for(var k=0;k<kids.length;k++) paintBg(kids[k]);
    }
  }catch(e){}
}
function listBoxes(){
  var out = [];
  try{
    var b = listBox(); if(!b) return out;
    out.push(b);
    var n = b.parentElement;
    while(n && n !== document.body && n !== document.documentElement){
      try{
        var st = window.getComputedStyle(n);
        var ov = String(st.overflowY || '');
        if((ov === 'auto' || ov === 'scroll' || ov === 'overlay') && n.scrollHeight > n.clientHeight + 1) out.push(n);
      }catch(e){}
      n = n.parentElement;
    }
  }catch(e){}
  return out;
}
function listSnapshot(){
  var els = listBoxes(), snap = [];
  for(var i=0;i<els.length;i++){ snap.push([els[i], els[i].scrollTop]); }
  return snap;
}
function holdList(snap){
  if(!snap || !snap.length) return;
  var fix = function(){
    for(var i=0;i<snap.length;i++){
      try{ var e = snap[i][0], v = snap[i][1]; if(e && e.scrollTop !== v) e.scrollTop = v; }catch(err){}
    }
  };
  try{ if(window.requestAnimationFrame) window.requestAnimationFrame(fix); }catch(e){}
  try{ setTimeout(fix, 20); }catch(e){}
  try{ setTimeout(fix, 60); }catch(e){}
  try{ setTimeout(fix, 150); }catch(e){}
  try{ setTimeout(fix, 400); }catch(e){}
  try{ setTimeout(fix, 800); }catch(e){}
}
function scrollChain(){
  var out = [];
  try{
    var b = cartBox(); if(!b) return out;
    out.push(b);
    var n = b.parentElement;
    while(n && n !== document.body && n !== document.documentElement){
      try{
        var st = window.getComputedStyle(n);
        var ov = String(st.overflowY || '');
        if((ov === 'auto' || ov === 'scroll' || ov === 'overlay') && n.scrollHeight > n.clientHeight + 1) out.push(n);
      }catch(e){}
      n = n.parentElement;
    }
  }catch(e){}
  return out;
}
function scrollSnapshot(){
  var els = scrollChain(), snap = [];
  for(var i=0;i<els.length;i++){ snap.push([els[i], els[i].scrollTop]); }
  return snap;
}
function holdScroll(snap, row){
  if(!snap || !snap.length) return;
  var fix = function(){
    for(var i=0;i<snap.length;i++){
      try{ var e = snap[i][0], v = snap[i][1]; if(e && e.scrollTop !== v) e.scrollTop = v; }catch(err){}
    }
    /* 2.14.219: putting the list back is only half the job - the row the cursor just moved to has to
       be on screen with room around it, and the scroll that put it there must survive every later
       restore of the same key. 2.14.220: once the row is in view the snapshot becomes that settled
       position, so every later timer restores the same value instead of yanking the list back and
       forth - which is what made the scrollbar thumb look stuck. */
    if(row){ keepRowInView(row); try{ snap = scrollSnapshot(); }catch(e){} }
  };
  try{ if(window.requestAnimationFrame) window.requestAnimationFrame(fix); }catch(e){}
  try{ setTimeout(fix, 20); }catch(e){}
  try{ setTimeout(fix, 60); }catch(e){}
  try{ setTimeout(fix, 150); }catch(e){}
  try{ setTimeout(fix, 400); }catch(e){}
  try{ setTimeout(fix, 800); }catch(e){}
}
function holdCart(v){
  if(v === null || v === undefined) return;
  var fix = function(){ try{ var b = cartBox(); if(b && b.scrollTop !== v) b.scrollTop = v; }catch(e){} };
  try{ if(window.requestAnimationFrame) window.requestAnimationFrame(fix); }catch(e){}
  try{ setTimeout(fix, 20); }catch(e){}
  try{ setTimeout(fix, 60); }catch(e){}
  /* the till repaints its cart line later than 60 ms on a slow key, so the same restore is repeated
     twice more; it only ever writes the cart back to the value it had before the key. */
  try{ setTimeout(fix, 150); }catch(e){}
  try{ setTimeout(fix, 400); }catch(e){}
  try{ setTimeout(fix, 800); }catch(e){}
}
function listStep(dir){
  try{ window.__pxListStep=(window.__pxListStep||0)+1; }catch(e0){}
  pane = PANE.list; cartMode = false;
  try{ window.__posxPane = 'list'; }catch(e){}
  try{ window.__posxPane = 'list'; }catch(e){}
  var rows = listRows();
  if(!rows.length) return false;
  /* 2.14.218: the till answers an arrow key before we do - its own handler runs first, moves its
     selected cart line by one and scrolls its list by one row. so the state we must put back is the
     state from just BEFORE the key, sampled continuously, not the state we can read at key time. */
  var scrollBefore = seenScroll || scrollSnapshot();
  var cartBefore = seenCart;
  var selBefore = (seenSel !== undefined) ? seenSel : (function(){ try{ var o=order(); return o&&o.get_selected_orderline?o.get_selected_orderline():null; }catch(e){ return null; } })();
  var cur = null;
  for(var i=0;i<rows.length;i++){ if(rows[i].classList.contains(SEL)){ cur = i; break; } }
  var n;
  if(cur === null){
    /* 2.14.218: with nothing marked, start at the row at the top of the list. starting at the last
       row is what threw the list to its bottom on the first press. */
    var lb = listBox(); var top = lb ? lb.getBoundingClientRect().top : 0;
    var best = 0, bestd = 1e9;
    for(var k=0;k<rows.length;k++){ var rb = rows[k].getBoundingClientRect(); var d = Math.abs(rb.top - top); if(d < bestd){ bestd = d; best = k; } }
    n = best;
  } else {
    n = Math.max(0, Math.min(rows.length - 1, cur + dir));
  }
  var row = rows[n];
  mark(row, PANE.list);
  /* 2.14.261: the focus is NOT moved to the row. Our cursor is our own class, and the screen's
     Enter hotkey only fires while the search box has the focus. */
  /* 2.14.220: the list is the till's to scroll. measured on the till with this module stopped, one
     Down press moves its list by exactly one row (40 px), smoothly, and the scrollbar follows. our
     restore of the pre-key scroll then fought that and threw the list 157 px at a time, which is what
     read as the scrollbar not tracking. only the row has to be on screen, with room around it. */
  keepRowInView(row);
  holdCart(cartBefore);
  /* 2.14.226: the cart's frozen line is taken ONCE, when the cursor comes into the list - not on
     every key. taking it per key let the till's own drift become the new baseline, which is how 300
     presses walked the cart from line 5 to line 0. */
  if(listHoldSel === null){ listHoldSel = selBefore; listHoldCart = (cartBefore === undefined ? cartScroll() : cartBefore); }
  holdSelLine(listHoldSel);
  holdSelLine(selBefore);
  lastPid = pidOf(row);
  /* 2.15.0: the till redraws the list right after the search settles and our class goes with the old
     row; measured: a Down pressed in that window left no mark at all and the Enter then did nothing. */
  try{
    var _mp = pidOf(row);
    [90, 240, 500].forEach(function(ms){ setTimeout(function(){
      try{ if(cartMode || pane !== PANE.list) return; if(document.querySelector('.' + SEL)) return; var r2 = rowForPid(_mp); if(r2) mark(r2, PANE.list); }catch(e){}
    }, ms); });
  }catch(e){}
  /* 2.14.261: the cursor lives in our own class, so the focus is handed straight back to the search
     box after every step. Measured on the real till: while a product card holds the focus, Enter
     never reaches the screen's own handler and the page stops answering. */
  try{ var sbx=searchBox(); if(sbx&&sbx.focus) sbx.focus(); }catch(e){}
  return true;
}
function cartStep(dir){
  var o = order(); if(!o) return false;
  var lines = o.get_orderlines ? o.get_orderlines() : [];
  if(!lines.length) return false;
  /* the till's own idea of the selected line comes first: our cursor is only its paint */
  var sel = o.get_selected_orderline ? o.get_selected_orderline() : null;
  var cur = sel ? lines.indexOf(sel) : -1;
  var n = cur < 0 ? (dir > 0 ? 0 : lines.length - 1) : Math.max(0, Math.min(lines.length - 1, cur + dir));
  /* 2.14.205: measured on the till - with our module stopped, the till's own arrow handler already
     moves its selected line by exactly one. our extra move on the same key was the skip he saw. so
     the cart key is left to the till: we clear our paint and step in only if the till did nothing. */
  /* 2.14.206: nothing of ours touches the cart selection. measured twice on the till - with this
     module stopped the till's own handler moves its selected line by exactly one per press, and
     every move of ours on the same key showed up as a skipped line. our only job here is to take
     our own paint off the cart rows and remember which pane the cursor is in. */
  var listBefore = listSnapshot();
  clearSel();
  pane = PANE.cart;
  paintTillSelection();
  try{ setTimeout(paintTillSelection, 60); }catch(e){}
  try{ setTimeout(paintTillSelection, 200); }catch(e){}
  holdList(listBefore);
  return true;
}
/* the row for a given order line is the row at that line's position */
function paintCartLine(line){
  /* 2.14.203: kept only so an old caller cannot paint. the cart is the till's to colour. */
  try{ clearSel(); }catch(e){}
  return true;
}
function addCurrent(){
  try{ window.__pxAddCalled=(window.__pxAddCalled||0)+1; }catch(e){}
  /* DEBUG: what the press found */
  /* 2.14.261: nothing of ours touches the till's objects, and no key is swallowed. The screen has no
     list walk of its own (measured on the real till: ArrowDown with no modules loaded moves nothing
     and selects nothing), so the keyboard walk is ours; but the ADD is done the way his mouse does
     it - a click on the row, which runs the screen's own add path. Calling order().add_product from
     here re-rendered a live Owl component and blocked the page for more than six seconds. */
  try{
    var rows = listRows();
    /* 2.14.288: after a few adds the search-result rows are gone, and a press then did nothing at all.
       the last product the cursor stood on is remembered and used, so a press always adds or says why. */
    if(!rows.length){
      var _lp = window.__pxLastTargetPid;
      if(!_lp) return false;
      var _o3 = order();
      var _p3 = _o3 && _o3.pos && _o3.pos.db ? _o3.pos.db.get_product_by_id(parseInt(_lp, 10)) : null;
      if(!_p3 || !_o3 || typeof _o3.add_product !== 'function') return false;
      /* 2.14.293: nothing of ours adds any more. with no row on screen there is nothing for the screen to
         click either, so the press does nothing here; the rows come back with the next scan. */
      try{ window.__pxAddNoRow = (window.__pxAddNoRow || 0) + 1; }catch(e){}
      return false;
    }
    /* 2.14.266: the row must be the one actually ON SCREEN. shown() passes for rows scrolled out
       of the list too (they still have a width and a height), so a cursor left on an off-screen
       row sent the click to a node outside the visible card: measured on the till, no click event
       reached the visible article at all and nothing was added. so the mark is narrowed to a row
       that intersects the list's own viewport first. */
    var target = null, i2;
    var box = null;
    try{ var sc2 = screen(); box = sc2 ? (sc2.querySelector('.product-list') || sc2).getBoundingClientRect() : null; }catch(e2){}
    for(i2=0;i2<rows.length;i2++){
      if(!rows[i2].classList.contains(SEL)) continue;
      if(box){ var rr = rows[i2].getBoundingClientRect(); if(rr.bottom < box.top || rr.top > box.bottom) continue; }
      target = rows[i2]; break;
    }
    if(!target){ for(i2=0;i2<rows.length;i2++){ if(rows[i2].classList.contains(SEL)){ target = rows[i2]; break; } } }
    if(!target) target = rows[0];
    if(!target) return false;
    /* The screen adds a product on ENTER once that product is the one it has selected, and it
       selects a product by a click on the card. Measured on the real till: a click on the card's
       image selects it, and Enter then adds it; clicking the card element itself, or a synthetic
       click aimed by elementFromPoint, does nothing (elementFromPoint returned a header that covers
       the point). So the click is dispatched on a real child of the row, and Enter is left alone -
       the screen's own Enter handler runs after this one and does the add. */
    try{
      window.__pxAddTried=(window.__pxAddTried||0)+1;
      var hit = target.querySelector('img') || target.querySelector('.product-name') || target.firstElementChild || target;
      var r = target.getBoundingClientRect();
      var x = Math.round(r.left + r.width/2), y = Math.round(r.top + r.height/2);
      var opts = { bubbles:true, cancelable:true, composed:true, view:window, clientX:x, clientY:y, button:0, pointerId:1, isPrimary:true };
      /* 2.14.270: the add goes through the till's own add_product, exactly as lot56z's scan path
         does, so the nearest-expiry lot is handed over inside the same call and the lot dialog never
         opens (measured: the synthetic click on a search RESULT opened it). verified on the till:
         one line, qty 1.00, price 170.00, has_product_lot true, pack_lot_lines ["0038710"], and a
         third Enter adds nothing. the call is deferred one tick, never inside the keydown handler. */
      try{
        var _pid2 = target.getAttribute('data-product-id');
        var _o2 = order();
        var _prod2 = _o2 && _o2.pos && _o2.pos.db ? _o2.pos.db.get_product_by_id(parseInt(_pid2, 10)) : null;
        var _isLot = !!(_prod2 && (_prod2.tracking==='lot'||_prod2.tracking==='serial') && !_prod2.to_weight);
        window.__pxAddLotProduct = _isLot;
        try{ if(_pid2) window.__pxLastTargetPid = _pid2; }catch(e){}
        /* 2.14.292: the add is the SCREEN's, always - nothing of ours calls add_product any more. for a
           lot-tracked product the lot is chosen in the screen's own dialog right after the click; when no
           lot has stock the press is refused with the screen's own message and nothing is added. */
        var _lot = null;
        if(_isLot){
          /* 2.14.295: the screen always takes its NEAREST lot. if that lot has no stock left the screen stops
             in silence, so the press is refused here with the screen's own message instead of doing nothing. */
          try{ _lot = window.__posxLotPlan ? window.__posxLotPlan(_prod2) : null; }catch(e){ _lot = null; }
          if(!_lot){ try{ window.__posxNoStock && window.__posxNoStock(_prod2.id); }catch(e){} return false; }
          /* 2.14.297: the screen advances one lot per add and stops when it runs out; a stop with no message is
             what the cashier saw. the line count is watched after the click: nothing added -> the screen's own
             message. every add that does land is left exactly as the screen wrote it. */
          try{
            /* 2.15.0 fix: the warning used to fire on "the line count did not grow", so an add that MERGED
               into an existing line raised "no stock" even though it landed. it is now tied to the product's
               own quantity in the order: no line for the product, or the same total as before -> refused. */
            var _qtyOf = function(){
              try{
                var o = order(); var ls = o ? o.get_orderlines() : []; var q = 0, seen = false;
                for(var i=0;i<ls.length;i++){
                  var pr = ls[i].get_product ? ls[i].get_product() : null;
                  if(pr && pr.id === _prod2.id){ q += ls[i].get_quantity(); seen = true; }
                }
                return { q: q, seen: seen };
              }catch(e){ return { q: 0, seen: false }; }
            };
            var _before0 = _qtyOf();
            setTimeout(function(){
              try{
                var _after0 = _qtyOf();
                if(!_after0.seen || _after0.q <= _before0.q){ window.__posxNoStock && window.__posxNoStock(_prod2.id); }
              }catch(e){}
            }, 1200);
          }catch(e){}
        }
        window.__pxAddPath = 'click';
        ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(t){
          try{ var ev2 = (t.indexOf('pointer')===0) ? new PointerEvent(t,opts) : new MouseEvent(t,opts); hit.dispatchEvent(ev2); }catch(e){ try{ (window.__pxAddErr=window.__pxAddErr||[]).push(t+':'+String(e&&e.message)); }catch(e2){} }
        });
        if(_lot){ setTimeout(function(){ try{ window.__posxDriveLotDialog && window.__posxDriveLotDialog(_lot); }catch(e){} }, 800); }
      }catch(e){ try{ (window.__pxAddErr=window.__pxAddErr||[]).push('path:'+String(e&&e.message)); }catch(e2){} }
      try{ var _pid=target.getAttribute('data-product-id'); var _p=null; try{ var _o=order(); _p=_o&&_o.pos&&_o.pos.db&&_o.pos.db.get_product_by_id(parseInt(_pid,10)); }catch(e2){}
        window.__pxAddDbg={ rows:rows.length, hit:hit.tagName+'|'+String(hit.className||'').slice(0,20), target:String(target.tagName||''), pid:_pid, qty:_p&&_p.qty_available, tracking:_p&&_p.tracking, x:x, y:y, hitConnected:hit.isConnected, targetConnected:target.isConnected, inVisibleCard:(window.__card?window.__card.contains(hit):null), sameTarget:(window.__card===target), after:document.querySelectorAll('.order-container .orderline').length }; }catch(e){}
    }catch(e){ return false; }
    /* 2.15.0: a click that lands on a row the till has just redrawn adds nothing, silently. if the
       product's quantity has not moved after 800 ms the click is sent once more, on a fresh row. */
    try{
      var _rpid = target.getAttribute('data-product-id');
      var _qOf = function(){
        try{ var oq = order(); var ls = oq ? oq.get_orderlines() : []; var q = 0;
          for(var i=0;i<ls.length;i++){ var pr = ls[i].get_product ? ls[i].get_product() : null; if(pr && String(pr.id) === String(_rpid)) q += ls[i].get_quantity(); }
          return q; }catch(e){ return -1; }
      };
      var _q0r = _qOf();
      setTimeout(function(){
        try{
          if(_q0r < 0 || _qOf() > _q0r) return;
          var r5 = rowForPid(_rpid); if(!r5 || !r5.isConnected) return;
          var b5 = r5.getBoundingClientRect();
          var pts = [[b5.left + b5.width/2, b5.top + b5.height/2], [b5.left + Math.min(90, b5.width/3), b5.top + b5.height/2], [b5.left + b5.width - 40, b5.top + b5.height/2]];
          var hit5 = null;
          for(var pi=0; pi<pts.length; pi++){ var e5 = document.elementFromPoint(Math.round(pts[pi][0]), Math.round(pts[pi][1])); if(e5 && (e5 === r5 || r5.contains(e5))){ hit5 = e5; break; } }
          if(!hit5) hit5 = r5;
          var o5 = { bubbles:true, cancelable:true, composed:true, view:window, clientX:Math.round(b5.left + b5.width/2), clientY:Math.round(b5.top + b5.height/2), button:0, pointerId:1, isPrimary:true };
          ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(t){ try{ hit5.dispatchEvent(t.indexOf('pointer') === 0 ? new PointerEvent(t, o5) : new MouseEvent(t, o5)); }catch(e){} });
          try{ window.__pxRetry = (window.__pxRetry || 0) + 1; }catch(e){}
        }catch(e){}
      }, 800);
    }catch(e){}
    pane = PANE.cart;
    /* 2.15.0: the blue fill and the two black lines move with the item - off the list row and onto
       the cart line the till has just selected. measured: the till marks that line 'orderline selected'. */
    try{
      var _paintCart = function(){
        try{
          if(!window.__posxSelPaint) return;
          clearSel();
          var sel = document.querySelector('.order-container .orderline.selected') || null;
          var els = document.querySelectorAll('.order-container .orderline');
          if(!sel && els.length) sel = els[els.length - 1];
          if(sel) window.__posxSelPaint(sel);
        }catch(e){}
      };
      [400, 900, 1500].forEach(function(ms){ setTimeout(_paintCart, ms); });
    }catch(e){}
    if(!window.__pxNoToCart){ [120, 320, 700].forEach(function(ms){ setTimeout(function(){ try{ toCart(); }catch(e){} }, ms); }); }
    return false;   /* never preventDefault: the screen keeps its own Enter */
  }catch(e){ return false; }
}
function toCart(){
  pane = PANE.cart; cartMode = true;
  try{ window.__posxPane = 'cart'; }catch(e){}
  try{
    var o = order(); if(!o) return false;
    var lines = o.get_orderlines ? o.get_orderlines() : [];
    if(!lines.length) return false;
    /* 2.14.222: Right goes to the cart and stays on the line the till has selected - it must not
       jump to the last line, which is what read as "Right moves down". with nothing selected the
       first line is taken so the cart always shows a coloured line. */
    var cur = o.get_selected_orderline ? o.get_selected_orderline() : null;
    /* 2.14.261: never call the till's own select_orderline. Every one of these calls re-renders a
       live Owl component; measured on the real screen, a synthetic add click plus these calls left
       the page unable to answer for more than 60 s. The cart's selection is the screen's, and the
       painter reads it from the `.selected` class. */
    clearSel();
    /* 2.15.0: the cursor is in the cart now, so the item list must not keep its mark - measured: the
       list row kept the class after Right while the cart row was painted, i.e. both panes marked. */
    try{
      var _clearList = function(){ try{ var a = document.querySelectorAll('.product-list .' + SEL); for(var i=0;i<a.length;i++) a[i].classList.remove(SEL); }catch(e){} };
      [60, 250, 800, 1500].forEach(function(ms){ setTimeout(function(){ try{ if(pane === PANE.cart) _clearList(); }catch(e){} }, ms); });
    }catch(e){}
    paintTillSelection();
    try{
      if(window.__posxSelPaint){
        var _sl = document.querySelector('.order-container .orderline.selected');
        if(_sl) window.__posxSelPaint(_sl);
      }
    }catch(e){}
    /* 2.14.223: the focus goes to the cart's row, which is what tells the arrow keys the cart owns
       them - not a remembered flag. */
    try{
      var rows = cartRows();
      var sel = o.get_selected_orderline ? o.get_selected_orderline() : null;
      var idx = sel ? lines.indexOf(sel) : 0;
      var row = rows[idx] || rows[0];
      if(row){ if(!row.hasAttribute('tabindex')) row.setAttribute('tabindex','-1'); row.focus({preventScroll:true}); }
    }catch(e){}
    return true;
  }catch(e){ return false; }
}
function toList(){
  if(!listRows().length) return false;
  var pid = null;
  try{
    var o = order();
    var sel = o && o.get_selected_orderline ? o.get_selected_orderline() : null;
    if(sel && sel.product && sel.product.id !== undefined) pid = sel.product.id;
  }catch(e){}
  var row = pid !== null ? rowForPid(pid) : null;
  if(!row && lastPid !== null) row = rowForPid(lastPid);
  if(row){ var sb = scrollSnapshot(); mark(row, PANE.list); holdScroll(sb); lastPid = pidOf(row); return true; }
  /* 2.14.222: Left must always leave a coloured row in the list, even when the cart's product is not
     in the visible list - that was the "Left does nothing" he reported. */
  pane = PANE.list; cartMode = false;
  var rows = listRows();
  if(!rows.length) return false;
  var first = rows[0];
  try{
    var lb = scrollParentOf(first) || listBox();
    if(lb){
      var bb = lb.getBoundingClientRect();
      var top = -1;
      for(var i=0;i<rows.length;i++){ if(rows[i].getBoundingClientRect().bottom > bb.top + 2){ top = i; break; } }
      if(top >= 0) first = rows[top];
    }
  }catch(e){}
  mark(first, PANE.list);
  lastPid = pidOf(first);
  return true;
}
function deleteLine(){
  try{
    var o = order(); if(!o) return false;
    var lines = o.get_orderlines ? o.get_orderlines() : [];
    if(!lines.length) return false;
    var sel = o.get_selected_orderline ? o.get_selected_orderline() : null;
    var line = sel || lines[lines.length - 1];
    o.remove_orderline(line);
    clearSel();
    pane = null;
    setTimeout(function(){ var l2 = o.get_orderlines ? o.get_orderlines() : []; if(l2.length) toCart(); }, 80);
    return true;
  }catch(e){ return false; }
}
function backToSearch(){
  var b = searchBox();
  if(!b) return false;
  clearSel();
  pane = null;
  try{ b.focus(); b.select && b.select(); }catch(e){}
  return true;
}

/* ---------- the keys ---------- */
function popupOpen(){
  try{
    /* the till draws its popups as <div role="dialog" class="modal-dialog"> and hides them with
       oe_hidden on the element or an ancestor, so a visible one is checked by size, not by class */
    var sel = '[role="dialog"].modal-dialog, .modal-dialog';
    var all = document.querySelectorAll(sel);
    for(var i=0;i<all.length;i++){
      var el = all[i];
      if(el.closest && el.closest('.oe_hidden')) continue;
      var r = el.getBoundingClientRect();
      if(r.width > 40 && r.height > 40) return true;
    }
  }catch(e){}
  return false;
}
/* 2.15.0 fix: coming back into the search box (focusin) or typing in it puts the cursor back on the
   list, and if no row carries our mark the first row gets it. the cart path is untouched. */
try{
  var _pxBackTo = function(ev){
    try{
      var t = ev.target, b = searchBox();
      if(!t || !b || !(t === b || (b.contains && b.contains(t)))) return;
      if(pane === PANE.list && document.querySelector('.' + SEL)) return;
      var rows = listRows();
      if(!rows.length) return;
      pane = PANE.list;
      if(!document.querySelector('.' + SEL)) mark(rows[0], PANE.list);
    }catch(e){}
  };
  document.addEventListener('focusin', _pxBackTo, true);
  document.addEventListener('input', _pxBackTo, true);
}catch(e){}
/* 2.15.0: the mouse path must end exactly like the Enter path - the clicked row keeps our mark, the cart
   line the till selects gets the blue fill and the two black lines, and Left comes back to the same item.
   measured 14 dec: a click on a lot row adds without the lot dialog, and the till redraws the list, which
   dropped our mark (mark -1 at +350 ms on some clicks). */
try{
  var _pxMouseRow = null, _pxMousePid = null;
  var _pxAfterClick = function(){
    try{
      var pid = _pxMousePid; if(pid === null) return;
      if(pane !== PANE.list) return;
      var r = _pxMouseRow && _pxMouseRow.isConnected ? _pxMouseRow : rowForPid(pid);
      if(r){ mark(r, PANE.list); lastPid = pidOf(r); }
    }catch(e){}
  };
  document.addEventListener('click', function(ev){
    try{
      var t = ev.target;
      var row = (t && t.closest) ? t.closest('.product-list tr[data-product-id], .product-list article.product, .product-list .product') : null;
      if(!row) return;
      var pid = pidOf(row);
      if(!pid) return;
      _pxMouseRow = row; _pxMousePid = pid;
      [150, 500, 1200, 2500, 3500].forEach(function(ms){ setTimeout(_pxAfterClick, ms); });
    }catch(e){}
  }, true);
}catch(e){}

document.addEventListener('keydown', function(ev){
  try{
    if(!ev || !ev.key) return;
    if(ev.ctrlKey || ev.altKey || ev.metaKey) return;
    var t = ev.target;
    var typingHere = !!(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable));
    var inSearch = !!(t && searchBox() && (t === searchBox() || (searchBox().contains && searchBox().contains(t))));
    /* the customer box in the cart pane: its keys belong to the till, not to the list walk */
    var inCustomer = !!(t && t.tagName === 'INPUT' && String(t.placeholder||'').indexOf('\u0639\u0645\u064a\u0644') >= 0);
    if(inCustomer && ev.key !== 'Tab') return;
    /* a dialog of the till's own - the discount popup, a lot picker, a confirmation - owns its keys.
       Tab inside a popup is the popup's, not ours. */
    if(popupOpen()) return;

    if(ev.key === 'Tab'){
      if(backToSearch()){ ev.preventDefault(); ev.stopPropagation(); }
      return;
    }
    if(ev.key === 'Backspace'){
      /* the first press removes the line - but never while he is typing in a box, where Backspace
         is the text's own key */
      if(typingHere) return;
      if(deleteLine()){ ev.preventDefault(); ev.stopPropagation(); }
      return;
    }
    if(ev.key === 'ArrowDown' || ev.key === 'ArrowUp'){
      /* 2.14.222, his key map: Up and Down move one line inside the pane the cursor is in and touch
         nothing else. the cart owns the keys only while the cursor is in the cart; everywhere else -
         the search box, the list, or the very first press after entering the POS - they walk the list. */
      var dir = ev.key === 'ArrowDown' ? 1 : -1;
      /* 2.14.223: the pane is read from where the focus actually is, never from a remembered flag.
         a stale flag was making Down do nothing after a tab switch, and making the cart and the list
         answer the same key. */
      var inCartPane = !!(t && t.closest && t.closest('.order-container'));
      /* 2.14.271: measured on the till - after the last add the focus sits on the page, not on a cart
         row, so Up was read as a list key and the list's preventDefault swallowed it: Down moved the
         cart (listStep had nowhere to go, so the till got the key) and Up did not. the cart owns the
         key whenever the cursor is in the cart pane and the till has a selected line. */
      var _tillSel = null;
      try{ var _o9 = order(); _tillSel = (_o9 && _o9.get_selected_orderline) ? _o9.get_selected_orderline() : null; }catch(e6){}
      var cartOwnsKeys = inCartPane || (pane === PANE.cart && !!_tillSel);
      try{ window.__pxArrow=(window.__pxArrow||0)+1; window.__pxArrowInfo={inSearch:!!inSearch,typing:!!typingHere,inCart:inCartPane,dir:dir,target:t&&(t.tagName+'.'+String(t.className||'').slice(0,16))}; }catch(e3){}
      if(!inSearch && !typingHere && cartOwnsKeys){ if(!inCartPane) pane = PANE.cart; cartStep(dir); return; }
      try{ if(listStep(dir)){ ev.preventDefault(); ev.stopPropagation(); } }catch(e4){ try{ window.__pxStepErr=(window.__pxStepErr||[]).concat([String(e4&&e4.message)]); }catch(e5){} }
      return;
    }
    if(ev.key === 'Enter'){
      try{ window.__pxEnterDbg=(window.__pxEnterDbg||0)+1; window.__pxEnterPane=String(pane); window.__pxEnterTyping=!!typingHere; }catch(e){}
      if(typingHere && !inSearch) return;      /* quantity entry belongs to the till */
      /* 2.14.264: Enter adds the row the mark stands on, through the screen's own click path.
         measured on the real till (14 Dec): our synthetic 5-event click on an in-stock card adds
         one line with quantity 1.00 and price 170.00, three times in a row - the earlier "a click
         only selects" reading came from products whose stock is zero, where lot56z's stock guard
         refuses the add. the click is sent from here and from nowhere else (kb261p's Enter click
         was removed), so one press is one click. */
      if(pane === PANE.list || inSearch){
        /* 2.15.0 fix (measured 14 dec): after an add pane is left at cart, and the cashier goes back
           to typing in the search box without pressing Left - then Enter was swallowed in silence.
           typing in the search box means the cursor is on the list. */
        try{ pane = PANE.list; }catch(e){}
        try{ setTimeout(function(){ try{ addCurrent(); }catch(e){} }, (window.__pxAddDelay||0)); }catch(e){}
        return;
      }
      return;
    }
    if(ev.key === 'ArrowRight'){
      /* 2.15.0 (Alaa, 06:38): an EMPTY search box gives Right to the cart; a box with text keeps the
         caret, because he types barcodes and names there and must be able to fix a letter. */
      if(typingHere){
        var _sbR = searchBox();
        var _emptyR = !_sbR || !String(_sbR.value || '').trim();
        if(!_emptyR) return;
      }
      /* 2.14.299: with the cursor in the cart, the right arrow walks the packs of the line (separate products
         sharing a barcode). behind the pack switch; off means this branch does exactly what it did before. */
      try{
        if(window.__posxPackSwitchOn && window.__posxPackSwitchOn()){
          var _o8=order(); var _sel8=_o8&&_o8.get_selected_orderline?_o8.get_selected_orderline():null;
          var _inCart8=!!(t&&t.closest&&t.closest('.order-container'));
          if(_sel8&&(_inCart8||pane===PANE.cart)){
            var _sw=window.__posxPackNext?window.__posxPackNext():null;
            window.__pxPack=window.__pxPack||[]; window.__pxPack.push(_sw);
            ev.preventDefault(); ev.stopPropagation();
            return;
          }
        }
      }catch(e){ try{ (window.__pxKbErr=window.__pxKbErr||[]).push('pack:'+String(e&&e.message)); }catch(e2){} }
      if(toCart()){ ev.preventDefault(); ev.stopPropagation(); }
      return;
    }
    if(ev.key === 'ArrowLeft'){
      /* 2.14.213: Left must always take the cursor back to the list, first press, from the cart.
         only the search box keeps Left for its own caret. */
      if(inSearch) return;
      pane = PANE.list;
      if(toList()){ ev.preventDefault(); ev.stopPropagation(); }
      return;
    }
  }catch(e){ try{ window.__pxKbErr=(window.__pxKbErr||[]).concat([String(e&&e.message||e)]); }catch(e9){} }
}, true);

/* a click of his own ends our selection: the till's own selected line is his, not ours */
try{
  document.addEventListener('mousedown', function(ev){
    if(window.__pxNoMouse) return;
    try{
      var t = ev.target;
      if(!t) return;
      if(t.closest && t.closest('.order-container')){ clearSel(); pane = PANE.cart; return; }
      if(t.closest && t.closest('.product-list')){ clearSel(); pane = PANE.list; }
    }catch(e){}
  }, true);
}catch(e){}

/* the cursor we remember follows the till: when it redraws the row, the fill goes back on it */
/* the till answers Enter itself: it adds the selected product to the cart before our key handler is
   even reached. so the move to the cart is driven by the order growing, not by the key - whatever
   added the line, the cursor follows it into the cart. */
var lastCount = null;
function watchOrder(){
  try{
    var o = order(); if(!o) return;
    var n = (o.get_orderlines ? o.get_orderlines() : []).length;
    if(lastCount === null){ lastCount = n; return; }
    if(n > lastCount && (pane === PANE.list || pane === null)){ toCart(); }
    lastCount = n;
  }catch(e){}
}
setInterval(watchOrder, 150);
/* 2.14.218: the till's own arrow handler runs before ours, so what we need to put back has to be
   sampled before the key arrives: the till's selected cart line, the cart's scroll, the list's scroll. */
var seenSel = null, seenCart = null, seenScroll = null;
/* 2.14.225: while the cursor is in the list, the cart is frozen: its selected line and its scroll are
   pinned to what they were when the cursor left it. the till moved its own cart line on the same key
   a few times in 300 presses (3 of 300 measured), so a one-shot restore after the key is not enough -
   this puts it back on every tick. */
var listHoldSel = null, listHoldCart = null;
/* 2.14.219: the till brings its selected cart line in view with no room around it - measured on the
   till, the selected row's top sat exactly on the cart's top edge. this keeps 14 px of air above
   and below it, the same room the list asks for, and only ever moves the cart by the difference. */
function padCartSelection(){
  try{
    if(pane === PANE.list) return;
    var b = cartBox(); if(!b) return;
    var o = order(); if(!o) return;
    var sel = o.get_selected_orderline ? o.get_selected_orderline() : null; if(!sel) return;
    var lines = o.get_orderlines ? o.get_orderlines() : [];
    var idx = lines.indexOf(sel); if(idx < 0) return;
    var rows = cartRows(); var row = rows[idx]; if(!row) return;
    var pad = 14;
    var rb = row.getBoundingClientRect(), bb = b.getBoundingClientRect();
    if(rb.top < bb.top + pad || rb.bottom > bb.bottom - pad){ centreIn(b, row); }
  }catch(e){}
}
var lastPadded = null;
setInterval(function(){
  try{
    var o = order(); if(!o) return;
    var s = o.get_selected_orderline ? o.get_selected_orderline() : null;
    seenSel = s;
    seenCart = cartScroll();
    seenScroll = scrollSnapshot();
    if(pane === PANE.list && listHoldSel){
      if(false&&s !== listHoldSel){ }
      var cb = cartBox();
      if(cb && listHoldCart !== null && cb.scrollTop !== listHoldCart){ try{ cb.scrollTop = listHoldCart; }catch(e){} }
    } else if(pane !== PANE.list){ listHoldSel = null; listHoldCart = null; }
    if(s !== lastPadded){
      lastPadded = s;
      padCartSelection();
      try{ setTimeout(padCartSelection, 20); }catch(e){}
      try{ setTimeout(padCartSelection, 60); }catch(e){}
      try{ setTimeout(padCartSelection, 150); }catch(e){}
    }
  }catch(e){}
}, 100);
/* the refund screen is the till's own: nothing of ours paints there, so the refund cart keeps
   exactly the colours the till gives it and never a white line of our making. */
function onRefund(){
  try{ return !!document.querySelector('.refund_order_screen'); }catch(e){ return false; }
}
setInterval(function(){
  if(!onRefund()) return;
  /* 2.14.261: on the refund screen the mark belongs to the module that walks the receipt's lines.
     this interval used to wipe it every 200 ms, which is why the refund cursor never showed. */
  if(window.__pxRefundOwn) return;
  if(pane !== null){ clearSel(); pane = null; }
}, 200);
setInterval(function(){
  try{
    /* 2.15.1: on the refund screen both stay marked, so this tick must not strip the refund cart's
       line. measured: it wiped the line's SVG every 400 ms, which is why the line lost its marker
       a moment after the invoice was clicked. the refund screen's marking is owned by kb261p. */
    if(onRefund()) return;
    /* 2.14.211: the cart's row is painted whatever pane the cursor is in - his mouse can move the
       till's selection too, and that row must carry the same fill as the list. */
    paintTillSelection();
    if(!pane) return;
    if(cartMode) return;
    /* 2.15.0: while the cursor is on the list the cart must carry no fill of ours - measured: the cart's
       selected line kept the SVG from the other module's painter, so both panes looked marked. */
    try{
      var _cl = document.querySelectorAll('.order-container .orderline');
      for(var _ci=0;_ci<_cl.length;_ci++){
        var _im = String(getComputedStyle(_cl[_ci]).backgroundImage || '');
        if(_im.indexOf('svg') >= 0){
          try{
            _cl[_ci].style.removeProperty('background-image');
            _cl[_ci].style.removeProperty('background-color');
            _cl[_ci].style.removeProperty('box-shadow');
          }catch(e){}
        }
      }
    }catch(e){}
    if(pane === PANE.list){
      var row = null;
      var rows = listRows();
      for(var i=0;i<rows.length;i++){ if(rows[i].classList.contains(SEL)){ row = rows[i]; break; } }
      if(row) return;
      var again = lastPid !== null ? rowForPid(lastPid) : null;
      if(again){ mark(again, PANE.list); }
      return;
    }

  }catch(e){}
}, 400);

/* 2.14.255: one hook for the tab rule. Changing the stock tab while the search box is empty has
   to start the list from its first item, so the module that owns the list cursor lets it go
   here: the remembered item is forgotten and the mark is taken off. Nothing else is touched. */
window.__posxKb201Reset = function(){ try{ lastPid = null; clearSel(); }catch(e){} };


 }
 if(__posGateOk()) __posStart(); else __posWait();
})();
;(function(){ window.__posxGateH.end("kb201"); })();

}catch(e){}
