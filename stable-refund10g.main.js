;(function(){
'use strict';
function __posGate(){ try{ return (String(location.pathname||'').indexOf('/pos')===0)||!!document.querySelector('.pos-content'); }catch(e){ return false; } }
var __posRan=false, __posTries=0;
function __posBody(){
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the refund screen's search box, two things and nothing else:
   1. once Tab has put him on an order, Backspace takes him back to the box with everything in it
      already selected, so he types the next search straight away;
   2. a scanned code is caught on the way in when the box is not focused, and searched as a barcode,
      so scanning never depends on the caret.
   inside a text box every key is that box's own, and Esc, Tab and the scan path keep exactly the
   work they already do. the box itself opens exactly as it did before: this file does not touch
   the focus the POS gives it. */
(function(){
'use strict';
if(window.__posxRefundBack)return;window.__posxRefundBack=1;
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys',FOCUSCLS='posx-kb-focus';
var SCANGAP=140;
/* the same switch the other files read: off leaves the screen exactly as stock Odoo. */
function on(){
 try{var a=H.getAttribute(A);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(K);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
function shown(el){
 try{
  if(!el)return false;
  if(el.hidden===true)return false;
  if(el.classList&&el.classList.contains('oe_hidden'))return false;
  if(el.getClientRects){var r=el.getClientRects();if(r&&r.length)return true;}
  if(el.offsetParent!==null&&el.offsetParent!==undefined)return true;
  var b=el.getBoundingClientRect?el.getBoundingClientRect():null;
  return !!(b&&b.width>0&&b.height>0);
 }catch(e){}
 return false;
}
/* the refund screen only: the order-history screen is the POS's other ticket screen and is left
   alone. */
function screen(){
 try{
  var all=document.querySelectorAll('.ticket-screen'),i,sc;
  for(i=0;i<all.length;i++){
   sc=all[i];
   if(!sc.classList||!sc.classList.contains('refund_order_screen'))continue;
   if(sc.closest&&sc.closest('.sh_order_screen'))continue;
   if(!shown(sc))continue;
   return sc;
  }
 }catch(e){}
 return null;
}
function searchBox(){
 try{
  var sc=screen();if(!sc)return null;
  var b=sc.querySelector('.pos-search-bar input')||sc.querySelector('.search-box input');
  if(!b||!shown(b))return null;
  return b;
 }catch(e){return null;}
}
function popupOpen(){
 try{
  if(document.querySelector('.modal-dialog'))return true;
  if(document.querySelector('.popup'))return true;
  if(document.querySelector('.bi-popup'))return true;
 }catch(e){}
 return false;
}
/* a box takes its own keys: a letter is deleted, a letter is typed, nothing is taken from it. */
function typing(el){
 try{
  if(!el)return false;
  var t=String(el.tagName||'').toUpperCase();
  if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return true;
  if(el.isContentEditable)return true;
 }catch(e){}
 return false;
}
/* the order the cashier is standing on: the row the Tab walk marked. */
function markedRow(){
 try{
  var a=document.activeElement;
  if(!a||typing(a))return null;
  if(!a.classList||!a.classList.contains(FOCUSCLS))return null;
  return a;
 }catch(e){}
 return null;
}

/* ---------- 1. Backspace on an order goes back to the search ---------- */
function back(){
 try{
  if(!on())return false;
  var sc=screen();if(!sc)return false;
  var row=markedRow();if(!row)return false;
  var owner=row.closest?row.closest('.ticket-screen'):null;
  if(owner&&owner!==sc)return false;
  var b=searchBox();if(!b)return false;
  try{b.focus();}catch(e){}
  try{
   var v=String(b.value||'');
   if(v&&b.select){b.select();}
   else if(b.setSelectionRange){b.setSelectionRange(0,0);}
  }catch(e){}
  return true;
 }catch(e){}
 return false;
}
window.addEventListener('keydown',function(ev){
 try{
  if(!ev||(ev.key!=='Backspace'&&ev.code!=='Backspace'))return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
  if(!back())return;
  ev.preventDefault();
  ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
 }catch(e){}
},true);

/* ---------- 2. a scanned code is caught with no cursor in the box ---------- */
function refundSearch(){
 try{var a=window.__posxRefundSearch;return (a&&typeof a.fire==='function')?a:null;}catch(e){}
 return null;
}
function productByBarcode(code){
 try{
  var api=refundSearch();if(!api)return null;
  var c=api.comp?api.comp():null;
  var db=c&&c.env&&c.env.pos&&c.env.pos.db;
  if(!db||!code)return null;
  if(db.product_by_barcode&&db.product_by_barcode[code])return db.product_by_barcode[code];
  if(db.get_product_by_barcode)return db.get_product_by_barcode(code)||null;
 }catch(e){}
 return null;
}
function setBoxValue(b,v){
 try{
  var d=Object.getOwnPropertyDescriptor(window.HTMLInputElement&&HTMLInputElement.prototype,'value');
  if(d&&d.set)d.set.call(b,v);else b.value=v;
 }catch(e){try{b.value=v;}catch(e2){}}
}
var sbuf='',slast=0,scanAt=0;
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(!on())return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(!screen())return;
  if(popupOpen())return;
  var k=ev.key;
  if(!k||k.length!==1)return;
  if(typing(ev.target))return;
  if(typing(document.activeElement))return;
  var t=Date.now();
  if(t-slast>SCANGAP)sbuf='';
  slast=t;
  sbuf+=k;
  if(sbuf.length<3)return;
  if(!productByBarcode(sbuf))return;
  var b=searchBox();if(!b){sbuf='';return;}
  var api=refundSearch();if(!api){sbuf='';return;}
  var code=sbuf;
  sbuf='';
  scanAt=Date.now();
  setBoxValue(b,code);
  api.fire('PRODUCT_BARCODE',code);
 }catch(e){}
},true);
/* the Enter the reader sends at the end of a code belongs to the code, not to the screen. */
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(ev.code!=='Enter'&&ev.code!=='NumpadEnter'&&ev.key!=='Enter')return;
  if(!scanAt)return;
  if(Date.now()-scanAt>400){scanAt=0;return;}
  scanAt=0;
  if(!on())return;
  if(!screen())return;
  ev.preventDefault();
  ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
 }catch(e){}
},true);

window.__posxRefundBackApi={back:back,on:on,row:markedRow,box:searchBox,barcode:productByBarcode};
}());

}
function __posStart(){ if(__posRan) return; if(!__posGate()) return; __posRan=true; try{ clearInterval(__posPoll); }catch(e){} try{ __posBody(); }catch(e){} }
__posStart();
var __posPoll=setInterval(function(){ __posTries++; if(__posTries>150){ try{clearInterval(__posPoll);}catch(e){} return; } __posStart(); }, 2000);
try{ window.addEventListener('hashchange',__posStart); }catch(e){}
})();
