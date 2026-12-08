/*! © تصميم وتنفيذ علاء راضي · Alaa Rady · All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the point of sale opens with no cursor in the product search box. the cashier puts it there
   himself by clicking, and it stays with him when he does. because the box is not focused on
   open, a scanned code is caught on the way in and handed to the POS's own search box exactly
   as a hand scan would: the code goes in, the search runs, and the POS adds the product. nothing
   else on the sale screen changes: typing in a box is that box's own, and every shortcut keeps
   its work. */
(function(){
'use strict';
if(window.__posxPosFocus)return;window.__posxPosFocus=1;
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys';
var SCANGAP=140,OPENARM=2500,TOUCHMS=900;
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
function searchBox(){
 try{
  var sc=screen();if(!sc)return null;
  var b=sc.querySelector('.pos-search-bar input')||sc.querySelector('.search-box input');
  if(!b||!shown(b))return null;
  return b;
 }catch(e){return null;}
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

/* ---------- 1. no cursor in the box when the sale screen opens ---------- */
var openedAt=0,wasOpen=false,touchedAt=0;
try{
 setInterval(function(){
  try{
   var open=!!screen();
   if(open&&!wasOpen)openedAt=Date.now();
   if(!open)openedAt=0;
   wasOpen=open;
  }catch(e){}
 },400);
}catch(e){}
function touch(){try{touchedAt=Date.now();}catch(e){}}
function userHasIt(){try{return Date.now()-touchedAt<TOUCHMS;}catch(e){return false;}}
document.addEventListener('pointerdown',function(ev){
 try{var b=searchBox();if(b&&ev&&ev.target===b)touch();}catch(e){}
},true);
document.addEventListener('mousedown',function(ev){
 try{var b=searchBox();if(b&&ev&&ev.target===b)touch();}catch(e){}
},true);
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(ev.code!=='Tab'&&ev.key!=='Tab')return;
  var b=searchBox();
  if(!b)return;
  if(document.activeElement===b||(b.contains&&ev.target&&b.contains(ev.target)))touch();
 }catch(e){}
},true);
document.addEventListener('focusin',function(ev){
 try{
  if(!on())return;
  var b=searchBox();
  if(!b||!ev||ev.target!==b)return;
  if(userHasIt())return;
  if(!openedAt)return;
  if(Date.now()-openedAt>OPENARM)return;
  b.blur();
 }catch(e){}
},true);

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
  var b=searchBox();if(!b)return false;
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

window.__posxPosFocusApi={on:on,box:searchBox,screen:screen,scan:scan,barcode:productByBarcode};
}());
