/*! © تصميم وتنفيذ علاء راضي · Alaa Rady · All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the point of sale opens with no cursor in the product search box, and it stays that way until the
   cashier puts it there himself: clicking the box, tabbing into it, or typing in it. the POS marks
   that box autofocus, so the browser hands it the caret every time the widget is drawn - this guard
   takes it back every time, not only in the first seconds after the screen opens. because the box
   has no caret, a scanned code is caught on the way in and handed to the POS's own search box
   exactly as a hand scan would: the code goes in, the search runs, and the POS adds the product.
   nothing else on the sale screen changes: typing in a box is that box's own, and every shortcut
   keeps its work. */
(function(){
'use strict';
if(window.__posxPosFocus)return;window.__posxPosFocus=1;
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys';
var SCANGAP=140,GESTUREMS=800,TICK=250;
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
/* the sale screen: the POS's own product screen, and nothing else. the ticket screens carry a
   search bar too and are left to their own file. */
function screen(){
 try{
  var all=document.querySelectorAll('.product-screen'),i,sc;
  for(i=0;i<all.length;i++){
   sc=all[i];
   if(sc.closest&&(sc.closest('.ticket-screen')||sc.closest('.sh_order_screen')))continue;
   if(!shown(sc))continue;
   return sc;
  }
 }catch(e){}
 return null;
}
function insideTicket(el){
 try{return !!(el&&el.closest&&(el.closest('.ticket-screen')||el.closest('.sh_order_screen')));}catch(e){}
 return false;
}
/* the product search box of the sale screen. the left pane has a search box of its own, so the
   products widget is asked for its box first. */
function box(){
 try{
  var b=null,sc=screen();
  if(sc){
   b=sc.querySelector('.products-widget-control .pos-search-bar input')
    ||sc.querySelector('.products-widget .pos-search-bar input')
    ||sc.querySelector('.search-box input')
    ||sc.querySelector('.pos-search-bar input');
  }
  if(!b){
   b=document.querySelector('.products-widget-control .pos-search-bar input');
   if(b&&insideTicket(b))b=null;
  }
  if(!b||!shown(b))return null;
  return b;
 }catch(e){}
 return null;
}
function typing(el){
 try{
  if(!el)return false;
  var t=String(el.tagName||'').toUpperCase();
  if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return true;
  if(el.isContentEditable)return true;
 }catch(e){}
 return false;
}
function popupOpen(){
 try{
  if(document.querySelector('.modal-dialog'))return true;
  if(document.querySelector('.popup'))return true;
  if(document.querySelector('.bi-popup'))return true;
 }catch(e){}
 return false;
}

/* ---------- 1. the caret is the cashier's, never the screen's ---------- */
var gestureAt=0,hisBox=false;
function gesture(){try{gestureAt=Date.now();}catch(e){}}
function fresh(){try{return Date.now()-gestureAt<GESTUREMS;}catch(e){return false;}}
function isBox(el){
 try{var b=box();return !!(b&&el&&(el===b||(b.contains&&b.contains(el))));}catch(e){}
 return false;
}
/* a click or a tap anywhere is the cashier at work; the POS focuses the box itself after some of
   those (picking a customer, the search icon), and that focus is his. */
function clicked(ev){
 try{
  if(!ev)return;
  gesture();
  if(isBox(ev.target))hisBox=true;
 }catch(e){}
}
document.addEventListener('pointerdown',clicked,true);
document.addEventListener('mousedown',clicked,true);
document.addEventListener('touchstart',clicked,true);
/* keys: a key typed on the page itself (a quantity, a scanned code) never asks for the search box,
   so it never counts. Tab, Enter, the arrows and the POS's own function-key shortcuts do. */
function printable(ev){
 try{
  var k=ev&&ev.key;
  if(!k||k.length!==1)return false;
  if(k===' ')return false;
  return true;
 }catch(e){return false;}
}
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(isBox(ev.target)||isBox(document.activeElement)){hisBox=true;gesture();return;}
  if(printable(ev))return;
  gesture();
 }catch(e){}
},true);
document.addEventListener('focusout',function(ev){
 try{var b=box();if(b&&ev&&ev.target===b)hisBox=false;}catch(e){}
},true);
/* the box carries autofocus, and a patched focus keeps the POS's own calls honest: it only takes
   the caret when the cashier has just asked for it. */
function harden(b){
 try{
  if(b.getAttribute&&b.getAttribute('autofocus')!==null){b.removeAttribute('autofocus');b.autofocus=false;}
 }catch(e){}
 try{
  if(!b.__posxFocusGuard){
   b.__posxFocusGuard=1;
   var orig=b.focus;
   b.focus=function(){
    try{
     if(!on())return orig.apply(b,arguments);
     if(hisBox||fresh())return orig.apply(b,arguments);
     return;
    }catch(e){return orig.apply(b,arguments);}
   };
  }
 }catch(e){}
}
function guard(){
 try{
  if(!on())return;
  var b=box();
  if(!b)return;
  harden(b);
  if(document.activeElement!==b)return;
  if(hisBox)return;
  if(fresh()){hisBox=true;return;}
  try{b.blur();}catch(e){}
  try{if(b.setSelectionRange)b.setSelectionRange(0,0);}catch(e){}
 }catch(e){}
}
document.addEventListener('focusin',function(ev){
 try{var b=box();if(b&&ev&&ev.target===b)guard();}catch(e){}
},true);
try{setInterval(guard,TICK);}catch(e){}
try{
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',guard);
 else guard();
}catch(e){}

/* ---------- 2. a scanned code still reaches the cart with no cursor in the box ---------- */
function productByBarcode(code){
 try{
  var dbg=window.odoo&&window.odoo.__WOWL_DEBUG__,root=dbg&&dbg.root;
  var db=null;
  if(root&&root.__owl__){
   var seen=0;
   (function walk(f,d){
    if(!f||db||d>60||seen>4000)return;
    seen++;
    var c=f.component;
    var p=c&&c.env&&c.env.pos;
    if(p&&p.db){db=p.db;return;}
    var ch=f.children||{};
    for(var k in ch)walk(ch[k],d+1);
   })(root.__owl__,0);
  }
  if(!db)return null;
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
function keyup(b,key,code,keyCode){
 try{
  var ev=null;
  try{ev=new KeyboardEvent('keyup',{key:key,code:code,keyCode:keyCode,which:keyCode,bubbles:true,cancelable:true});}catch(e){ev=null;}
  if(!ev){try{ev=document.createEvent('KeyboardEvent');ev.initKeyboardEvent('keyup',true,true,window,key,keyCode);}catch(e2){ev=null;}}
  if(ev)b.dispatchEvent(ev);
 }catch(e){}
}
/* the code goes into the POS's own search box, its search runs, and its Enter adds the product -
   the same three steps a hand scan does when the box has the caret. */
function scan(code){
 try{
  var b=box();if(!b)return false;
  setBoxValue(b,code);
  try{b.dispatchEvent(new Event('input',{bubbles:true}));}catch(e){}
  keyup(b,'Process','KeyX',88);
  keyup(b,'Enter','Enter',13);
  return true;
 }catch(e){}
 return false;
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
  var code=sbuf;
  sbuf='';
  if(!scan(code))return;
  scanAt=Date.now();
 }catch(e){}
},true);
/* the Enter the reader sends at the end of the code belongs to the code it just sent. */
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

window.__posxPosFocusApi={on:on,box:box,screen:screen,scan:scan,barcode:productByBarcode,guard:guard,his:function(){return hisBox;}};
}());
