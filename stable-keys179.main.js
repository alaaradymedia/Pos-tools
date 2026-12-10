;/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the sale screen's keys, rewritten clean. five things only:
   1. the moment the product list appears, Down moves the selection in it with no click first,
      and Down and Up move one row per press.
   2. Right goes from the product list into the cart, on the line the till has selected.
   3. inside the cart, Down and Up move one line per press and land on every line.
   4. Left walks back from the cart to the product list, one step per press, on the product the
      selected line came from.
   5. Tab puts the cursor back in the product search field.
   and the focus ring is removed from a cart row that is not the selected one, so the only
   marker is the till's own blue line.
   no timers, no polling, no patches to the till's own code: one keydown listener, and the
   till's own order model decides what is selected. */
;(function(){
'use strict';
/* 2.14.175: an older copy of this file can already be in the page (a bundled snapshot, an older
   cached name, or an extension that shipped it), and the old guard made this file exit the moment
   that copy had claimed the marker, so every fix below stayed invisible while the popup still
   showed the new number. the claim now carries our version: the same build never installs twice,
   and any older claim is taken over instead of obeyed. the listener below also moved up to the
   window, which is ahead of a document-level copy on the same key, so this build answers first. */
if(window.__posxMin==='2.14.176')return;
window.__posxMin='2.14.176';

/* the cart-key section that already lives inside lot56g is switched off here, so only this file
   moves anything on the sale screen. lot56g reads this attribute on every keydown; the lot
   allocation, the hidden lot codes and the quantity-gap rule in that file are not touched. */
try{ document.documentElement.setAttribute('data-posx-cartkeys','off'); }catch(e){}

/* ---- switches: every feature reads its own key, default on ---- */
function on(k){
 try{
  if(document.documentElement.getAttribute('data-posx-'+k)==='off')return false;
  if(localStorage.getItem('posx-'+k)==='off')return false;
 }catch(e){}
 return true;
}

/* the row the box walk last stood on, and the keyup of a Down we took from the search box */
var lastTile=null,swallowUp=0;
/* ---- the till itself ---- */
function pos(){
 try{
  var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
  if(!root)return null;
  var found=null;
  (function w(n,d){
   if(!n||found||d>40)return;
   var c=n.component;
   if(c&&c.env&&c.env.pos&&c.env.pos.db&&c.env.pos.db.lot_by_name){found=c.env.pos;return;}
   var ch=n.children||{};
   for(var k in ch)w(ch[k],d+1);
  })(root.__owl__,0);
  return found;
 }catch(e){ return null; }
}
function order(){ try{ var p=pos(); return p&&p.get_order?p.get_order():null; }catch(e){ return null; } }

/* ---- the search field ---- */
function searchInput(){
 try{
  /* the product field first, by its own label: the search bar also holds the customer field, and
     taking the first input inside it puts the cursor in the customer box instead. */
  var a=document.querySelectorAll('input');
  for(var i=0;i<a.length;i++){
   var p=a[i].placeholder||'';
   if(p.indexOf('\u0627\u0644\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a')>=0)return a[i];
  }
  var s=document.querySelector('.products-widget-control .pos-search-bar input');
  if(s)return s;
 }catch(e){}
 return null;
}

/* ---- the rows on screen, in the same order as the order's lines ---- */
function pairs(){
 try{
  var o=order(); if(!o||!o.get_orderlines)return [];
  var ls=o.get_orderlines();
  var els=[].slice.call(document.querySelectorAll('.orderlines .orderline'));
  if(els.length!==ls.length)els=[].slice.call(document.querySelectorAll('.orderline'));
  var out=[];
  if(els.length===ls.length){
   for(var i=0;i<ls.length;i++)out.push({ln:ls[i],el:els[i]});
   return out;
  }
  var used={};
  for(var k=0;k<els.length;k++){
   var txt=els[k].textContent||'',hit=null;
   for(var m=0;m<ls.length;m++){
    if(used[m])continue;
    var nm='';
    try{ nm=(ls[m].product&&ls[m].product.display_name)||''; }catch(e){ nm=''; }
    if(nm&&txt.indexOf(nm)>=0){ hit=ls[m]; used[m]=1; break; }
   }
   if(hit)out.push({ln:hit,el:els[k]});
  }
  return out;
 }catch(e){ return []; }
}
function indexOfSelected(p){
 try{
  var o=order(); if(!o||!o.get_selected_orderline)return -1;
  var sel=o.get_selected_orderline();
  if(!sel)return -1;
  for(var i=0;i<p.length;i++){ if(p[i].ln===sel)return i; }
 }catch(e){}
 return -1;
}

/* ---- the only marker: the till's own selected line ---- */
function css(){
 try{
  var rule='.order-container .orderline:focus:not(.selected){outline:none !important;}';
  var st=document.getElementById('posxMinCss');
  if(!st){ st=document.createElement('style'); st.id='posxMinCss'; (document.head||document.documentElement).appendChild(st); }
  if(st.textContent!==rule)st.textContent=rule;
 }catch(e){}
}

function keepVisible(el){
 try{
  if(!el||!el.getBoundingClientRect)return;
  var r=el.getBoundingClientRect();
  if(!r.height&&!r.width)return;
  var n=el.parentElement;
  while(n&&n.nodeType===1&&n!==document.body&&n!==document.documentElement){
   var st=null;
   try{ st=window.getComputedStyle(n); }catch(e){ st=null; }
   var ov=st?String(st.overflowY||''):'';
   if((ov==='auto'||ov==='scroll'||ov==='overlay')&&n.scrollHeight>n.clientHeight+1){
    var cr=n.getBoundingClientRect(),pad=Math.max(24,Math.round(cr.height*0.25));
    if(r.bottom>cr.bottom-pad)n.scrollTop=n.scrollTop+(r.bottom-cr.bottom)+pad;
    else if(r.top<cr.top+pad)n.scrollTop=n.scrollTop-(cr.top-r.top)-pad;
    return;
   }
   n=n.parentElement;
  }
  try{ el.scrollIntoView({block:'nearest'}); }catch(e){}
 }catch(e){}
}

function take(ev){
 try{ ev.preventDefault(); }catch(e){}
 try{ ev.stopPropagation(); }catch(e){}
 try{ ev.stopImmediatePropagation(); }catch(e){}
}


/* ---- the product list ---- */
function tiles(){
 try{ return [].slice.call(document.querySelectorAll('.product')); }catch(e){ return []; }
}
function tileById(pid){
 try{
  var all=[].slice.call(document.querySelectorAll('[data-product-id="'+pid+'"]'));
  for(var i=0;i<all.length;i++){ var r=all[i].getBoundingClientRect(); if(r&&r.width>0&&r.height>0)return all[i]; }
  return all.length?all[0]:null;
 }catch(e){ return null; }
}
function listScroller(){
 try{
  var n=document.querySelector('tr[data-product-id], .product');
  while(n&&n!==document.body&&n.nodeType===1){
   var st=null; try{ st=window.getComputedStyle(n); }catch(e){ st=null; }
   var ov=st?String(st.overflowY||''):'';
   if((ov==='auto'||ov==='scroll'||ov==='overlay')&&n.scrollHeight>n.clientHeight+4)return n;
   n=n.parentElement;
  }
 }catch(e){}
 return null;
}
function lineEls(){
 try{ var a=[].slice.call(document.querySelectorAll('.orderlines .orderline')); if(!a.length)a=[].slice.call(document.querySelectorAll('.orderline')); return a; }catch(e){ return []; }
}
function linePut(k,tok){
 try{
  if(window.__posxLineTok!==tok)return;
  var b=lineEls(), n=b[k]||b[b.length-1]; if(!n)return;
  var a2=document.activeElement;
  if(a2===n)return;
  if(a2&&a2!==document.body&&a2!==document.documentElement&&!tileOf(a2))return;
  if(!n.hasAttribute('tabindex'))n.setAttribute('tabindex','-1');
  n.focus({preventScroll:true});
  try{ n.scrollIntoView({block:'nearest'}); }catch(e){}
 }catch(e){}
}
function focusLine(i){
 try{
  var a=lineEls(); if(!a.length)return;
  var k=Math.max(0,Math.min(i,a.length-1)), t=a[k]; if(!t)return;
  var tok=(window.__posxLineTok||0)+1; window.__posxLineTok=tok;
  if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');
  t.focus({preventScroll:true});
  try{ t.scrollIntoView({block:'nearest'}); }catch(e){}
  setTimeout(function(){ linePut(k,tok); },140);
  setTimeout(function(){ linePut(k,tok); },340);
 }catch(e){}
}
function cartLineNow(){
 try{ var s=document.querySelector('.orderlines .orderline.selected'); if(s)return s; }catch(e){}
 try{ var a=document.activeElement; if(a&&a.closest){ var l=a.closest('.orderline'); if(l)return l; } }catch(e){}
 return null;
}
function guardList(){
 try{
  var sc=listScroller(), top=sc?sc.scrollTop:0;
  var put=function(){
   try{
    var cur=cartLineNow();
    var a=document.activeElement;
    var onRow=!!(a&&a.closest&&a.closest('tr[data-product-id], article.product'));
    if(cur&&a!==cur&&(onRow||a===document.body||a===document.documentElement)){
     if(!cur.hasAttribute('tabindex'))cur.setAttribute('tabindex','-1');
     cur.focus({preventScroll:true});
    }
   }catch(e){}
   try{ if(sc&&sc.scrollTop!==top)sc.scrollTop=top; }catch(e){}
  };
  setTimeout(put,60); setTimeout(put,180); setTimeout(put,400);
 }catch(e){}
}
function visTiles(){
 try{
  var all=[].slice.call(document.querySelectorAll('.product, tr[data-product-id]'));
  var out=[];
  for(var i=0;i<all.length;i++){
   var r=all[i].getBoundingClientRect();
   if(r&&r.width>0&&r.height>0)out.push(all[i]);
  }
  return out;
 }catch(e){ return []; }
}
function tileOf(el){
 try{ return el&&el.closest?el.closest('.product, tr[data-product-id]'):null; }catch(e){ return null; }
}
function listIsUp(){
 try{ return !!(document.querySelector('.product-list')||tiles().length); }catch(e){ return false; }
}
function focusTile(t){
 try{
  window.__posxLineTok=(window.__posxLineTok||0)+1;
  if(!t)return false;
  if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');
  t.focus({preventScroll:true});
  try{ t.scrollIntoView({block:'nearest'}); }catch(e){}
  if(document.activeElement===t){ lastTile=t; return true; }
  return false;
 }catch(e){ return false; }
}
/* the keyboard owns the selection from the first second: as soon as the product list is on the
   page and nothing is focused, the first tile takes the focus. it is set again whenever the list
   re-renders, but never while the cashier is typing in a field or a popup is open. */
function ensureFocus(){
 try{
  if(popupUp())return;
  if(!listIsUp())return;
  var a=document.activeElement;
  if(a&&a!==document.body&&a!==document.documentElement)return;
  var tv0=visTiles(), t=tv0[0]||tiles()[0];
  if(t)focusTile(t);
 }catch(e){}
}

/* ---- keys ---- */
function isTyping(el){
 try{
  if(!el)return false;
  var t=(el.tagName||'').toUpperCase();
  return t==='INPUT'||t==='TEXTAREA'||t==='SELECT'||el.isContentEditable===true;
 }catch(e){ return false; }
}
function popupUp(){
 try{ return !!document.querySelector('.modal.show, .o_error_dialog'); }catch(e){ return false; }
}


/* 2.14.176: a small on-page line, off by default, that says what this file saw on the last arrow
   key: which element had the focus, how many product rows and cart lines were on the page, and
   whether the key reached this file at all. it never changes what a key does. turn it on with
   Ctrl+Alt+Shift+D (kept in this browser), or by adding posxdbg to the address; the same keys
   turn it off again. */
var DBG=0,DBGN=0,DBGLAST={};
function dbgFlag(){
 try{ if(location.hash.indexOf('posxdbg')>=0)return 1; if(localStorage.getItem('posx-dbg')==='1')return 1; }catch(e){}
 return 0;
}
function dbgBox(){
 try{
  var el=document.getElementById('posxDbg');
  if(el)return el;
  el=document.createElement('div');
  el.id='posxDbg';
  el.style.cssText='position:fixed;left:6px;bottom:4px;z-index:99999;font:11px/1.3 monospace;color:#111;background:rgba(255,255,255,.92);padding:2px 6px;border-radius:3px;border:1px solid #bbb;pointer-events:none;direction:ltr;max-width:92vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
  (document.body||document.documentElement).appendChild(el);
  return el;
 }catch(e){ return null; }
}
function dbgDraw(txt){
 try{
  var el=document.getElementById('posxDbg');
  if(!DBG){ if(el&&el.parentNode)el.parentNode.removeChild(el); return; }
  el=el||dbgBox();
  if(el&&el.textContent!==txt)el.textContent=txt;
 }catch(e){}
}
function dbgFocus(){
 try{
  var a=document.activeElement;
  if(!a)return 'none';
  if(a===document.body||a===document.documentElement)return 'page';
  if(a.closest&&a.closest('.pos-search-bar'))return 'search';
  var t=a.closest&&a.closest('article.product,[data-product-id]');
  if(t)return 'product#'+(t.getAttribute('data-product-id')||'?');
  if(a.closest&&a.closest('.orderline'))return 'cartrow';
  if(a.tagName==='INPUT'||a.tagName==='TEXTAREA')return 'field';
  return String(a.tagName||'?').toLowerCase()+(a.className?'.'+String(a.className).split(' ')[0]:'');
 }catch(e){ return '?'; }
}
function dbgCounts(){
 var t=-1,l=-1;
 try{ t=tiles().length; }catch(e){}
 try{ var o=order(); l=(o&&o.get_orderlines)?o.get_orderlines().length:-1; }catch(e){}
 return {t:t,l:l};
}
function dbgLine(d){
 return '179dbg #'+d.n+' '+d.k+' pre='+(d.prev?'YES':'no')+' took='+(d.took?'ours':'-')+' focus='+d.f+' tiles='+d.t+' lines='+d.l+' ver='+d.v+' from='+(d.fm==null?'-':d.fm)+' to='+(d.to==null?'-':d.to)+' el='+(d.el||'-');
}
function dbgVersion(){
 try{ return String(document.documentElement.getAttribute('data-posx-ver')||'').split(' ')[0]||'?'; }catch(e){ return '?'; }
}
/* runs before the key handler below: records what the page looked like when the key arrived */
window.addEventListener('keydown',function(ev){
 try{
  if(!ev||(ev.key!=='ArrowDown'&&ev.key!=='ArrowUp'&&ev.key!=='ArrowLeft'&&ev.key!=='ArrowRight'))return;
  DBGN++;
  var c=dbgCounts();
  DBGLAST[ev.key]={n:DBGN,k:ev.key,prev:ev.defaultPrevented?1:0,took:0,f:dbgFocus(),t:c.t,l:c.l,v:dbgVersion(),ts:Date.now()};
  if(DBG)dbgDraw(dbgLine(DBGLAST[ev.key]));
 }catch(e){}
},true);
/* the switch itself: three modifiers plus D, never a till key */
window.addEventListener('keydown',function(ev){
 try{
  if(!ev||!ev.ctrlKey||!ev.altKey||!ev.shiftKey)return;
  if(ev.code!=='KeyD'&&ev.key!=='D'&&ev.key!=='d')return;
  DBG=DBG?0:1;
  try{ localStorage.setItem('posx-dbg',DBG?'1':'0'); }catch(e){}
  ev.preventDefault();ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
  var c=dbgCounts();
  dbgDraw(DBG?('179dbg on #'+DBGN+' focus='+dbgFocus()+' tiles='+c.t+' lines='+c.l+' ver='+dbgVersion()):'');
 }catch(e){}
},true);
window.addEventListener('keydown',function(ev){
 try{
  if(!ev||ev.__posxMin)return;
  ev.__posxMin=1;
  try{ if(DBGLAST[ev.key])DBGLAST[ev.key].took=1; }catch(e){}
  if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(String(location.pathname||'').indexOf('/pos')!==0&&!document.querySelector('.pos-content'))return;

  /* Tab: back to the search field, from anywhere on the till */
  if(ev.key==='Tab'&&!ev.shiftKey&&on('tabtosearch')){
   if(popupUp())return;
   var s=searchInput();
   if(!s)return;
   take(ev);
   try{ s.focus(); }catch(e){}
   try{ if(s.setSelectionRange){ var n=(s.value||'').length; s.setSelectionRange(n,n); } }catch(e){}
   return;
  }

  var a=document.activeElement;
  var inCart=(a&&a.closest)?a.closest('.orderline'):null;
  var inList=tileOf(a);
  if(popupUp())return;
 /* 2.14.179: Enter on a focused product row picks it the same way a click does, so the walk can
 be used without the mouse. In the search box nothing changes: focus there is not a product row. */
 if(ev.key==='Enter'&&on('enterpick')){
  var tE=tileOf(a);
  if(tE){ take(ev); try{ tE.click(); }catch(e2){} return; }
 }
  /* 2.14.175: the till opens with the cursor already in the product search box, and every arrow
     used to be dropped there by the typing guard, so the keys looked dead until a product was
     clicked. from the search box Down now walks into the results with no click first. Up, Left
     and Right in the box are left exactly as the till has them. */
  var inSearch=false;
  try{ inSearch=!!(a&&(a===searchInput()||(a.closest&&a.closest('.pos-search-bar')))); }catch(e){ inSearch=false; }
  if(isTyping(a)&&!(inSearch&&ev.key==='ArrowDown'))return;

  /* right: from the product list into the cart, on the line the till has selected */
  if(ev.key==='ArrowRight'&&on('righttocart')){
   if(!inList)return;
   var pr=pairs();
   if(!pr.length)return;
   take(ev);
   var idx=indexOfSelected(pr);
   focusLine(idx>=0?idx:pr.length-1);
   return;
  }

  /* left: from the cart back to the product list, on the product of the selected line */
  if(ev.key==='ArrowLeft'&&on('backtolist')){
   if(!inCart)return;
   var ol=order(), sll=null;
   try{ sll=ol&&ol.get_selected_orderline?ol.get_selected_orderline():null; }catch(e){ sll=null; }
   if(!sll)return;
   var pid=null;
   try{ pid=sll.product&&sll.product.id; }catch(e){ pid=null; }
   var tile=null;
   if(pid)tile=tileById(pid);
   if(!tile){
    var all=visTiles(), nm='';
    try{ nm=(sll.product&&sll.product.display_name)||''; }catch(e){ nm=''; }
    for(var q=0;q<all.length;q++){ if(nm&&(all[q].textContent||'').indexOf(nm)>=0){ tile=all[q]; break; } }
   }
   if(!tile)return;
   take(ev);
   focusTile(tile);
   return;
  }

  if(ev.key!=='ArrowDown'&&ev.key!=='ArrowUp')return;
  var down=(ev.key==='ArrowDown');

  /* in the search box: Down steps into the results, and keeps walking from where it stood even if
     the till hands the focus back to the box */
  if(inSearch){
   if(!on('listarrows'))return;
   var tq=visTiles();
   if(!tq.length)return;
   var at=tq.indexOf(lastTile);
   var nq=at>=0?Math.min(at+1,tq.length-1):0;
   take(ev);
   focusTile(tq[nq]);
   swallowUp=Date.now()+400;
   return;
  }

  /* in the product list: one tile per press */
  if(inList){
   if(!on('listarrows'))return;
   var cartSel=null; try{ var oo=order(); cartSel=oo&&oo.get_selected_orderline?oo.get_selected_orderline():null; }catch(e){ cartSel=null; }
   var ts=visTiles();
   if(ts.length<2)return;
   var cur=ts.indexOf(inList);
   if(cur<0)return;
   var nx=down?Math.min(cur+1,ts.length-1):Math.max(cur-1,0);
   take(ev);
   if(nx!==cur)focusTile(ts[nx]); else lastTile=ts[nx];
   try{ var o2=order(); if(cartSel&&o2&&o2.get_selected_orderline&&o2.get_selected_orderline()!==cartSel)o2.select_orderline(cartSel); }catch(e){}
 try{ var dw=DBGLAST[ev.key]; if(dw){ dw.fm=cur; dw.to=nx; dw.el=String((ts[nx].getAttribute('data-product-id')||ts[nx].textContent||'')).replace(/\s+/g,' ').slice(0,24); if(DBG)dbgDraw(dbgLine(dw)); } }catch(e){}
   return;
  }

  /* 2.14.177: nothing is focused at cold open (the till leaves the cursor on the page body), so
 Down starts the walk on the first visible product tile and Up on the last. */
if(!inList&&!inCart&&!inSearch){
 if(!on('listarrows'))return;
 var tv=visTiles();
 if(!tv.length)return;
 var ft=tv[0];
 try{ var rc=ft.getBoundingClientRect(); if(!(rc&&rc.width>0&&rc.height>0))return; }catch(e){ return; }
 var tg=down?tv[0]:tv[tv.length-1];
 take(ev);
 focusTile(tg);
 swallowUp=Date.now()+400;
 try{ var dd=DBGLAST[ev.key]; if(dd){ dd.fm=-1; dd.to=(down?0:tv.length-1); dd.el=String(tg.getAttribute('data-product-id')||tg.textContent||'').replace(/\s+/g,' ').slice(0,24); if(DBG)dbgDraw(dbgLine(dd)); } }catch(e){}
 return;
}
/* 2.14.179: the cart's own Up and Down belong to the till, not to this file. while a cart line
   has the focus we only hold the product list still: same scroll, same row, and the focus back
   on the cart line if the till's movement pushed it into the list. */
  if(inCart){
   if(!on('cartisolation'))return;
   guardList();
   return;
  }
 }catch(e){}
},true);
/* the till's search bar steps its selected field on the arrow keyup; take that keyup while our own
   Down from the box is still the one being released, so the cursor stays on the row we walked to */
document.addEventListener('keyup',function(ev){
 try{
  if(!ev||ev.key!=='ArrowDown')return;
  if(Date.now()>swallowUp)return;
  take(ev);
 }catch(e){}
},true);

/* runs after the key handler: a release whose press never reached us is what a handler sitting
   ahead of this file looks like, so it gets its own line instead of a stale one. */
window.addEventListener('keyup',function(ev){
 try{
  if(!ev||String(ev.key||'').indexOf('Arrow')!==0)return;
  var d=DBGLAST[ev.key];
  if(d&&Date.now()-d.ts<4000){ if(DBG)dbgDraw(dbgLine(d)); return; }
  DBGN++;
  var c=dbgCounts();
  dbgDraw('179dbg #'+DBGN+' '+ev.key+' DOWN-LOST focus='+dbgFocus()+' tiles='+c.t+' lines='+c.l+' ver='+dbgVersion());
 }catch(e){}
},true);

/* the ring rule, the first focus, and a re-check after the product list re-renders: one observer
   on the products widget, no timer. */
function start(){
 css();
 ensureFocus();
 DBG=dbgFlag();
 if(DBG){ var _c=dbgCounts(); dbgDraw('179dbg ready focus='+dbgFocus()+' tiles='+_c.t+' lines='+_c.l+' ver='+dbgVersion()); }
 try{
  var host=document.querySelector('.product-list, .products-widget-control, .order-container, .orderlines');
  if(!host||typeof MutationObserver!=='function')return;
  if(window.__posxMinObs)return;
  window.__posxMinObs=new MutationObserver(function(){ css(); ensureFocus(); });
  window.__posxMinObs.observe(host,{childList:true,subtree:true});
 }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start); else start();
try{ window.addEventListener('hashchange',start); }catch(e){}
})();

