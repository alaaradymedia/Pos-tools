/*! © تصميم وتنفيذ علاء راضي · Alaa Rady · All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the refund screen's results list goes back to the first result at the start of every new search:
   the list is put back to the top the moment the search begins - the moment a key lands in the
   box or Enter is pressed - and not after the results arrive, so nothing fights the row the Tab
   walk scrolls into view. the list itself, the search, the orders and the refund stay the POS's
   own work, and no other screen is touched. */
(function(){
'use strict';
if(window.__posxRefundScroll)return;window.__posxRefundScroll=1;
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys',FOCUSCLS='posx-kb-focus';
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
/* the list is inside .table-scroll-wrapper, a static node the POS patches rows into and never
   rebuilds, so it keeps its scroll; it is put back to the top here. the wrapper's own ancestors
   are reset too, in case the theme puts the overflow higher up. */
function toTop(){
 try{
  var sc=screen();if(!sc)return false;
  var w=sc.querySelectorAll('.table-scroll-wrapper'),i;
  for(i=0;i<w.length;i++){try{w[i].scrollTop=0;w[i].scrollLeft=0;}catch(e){}}
  var n=sc.querySelector('.order-table')||sc.querySelector('.table-scroll-wrapper');
  var d=0;
  while(n&&d<8){
   try{if(n.scrollTop)n.scrollTop=0;}catch(e){}
   if(n===sc)break;
   n=n.parentNode;d++;
  }
  return true;
 }catch(e){}
 return false;
}
/* the Tab walk keeps its mark by the order itself, and the POS keeps its own copy of that mark;
   the POS drops it when the caret comes back into the search box, which is exactly what a new
   search means: the walk starts again from the first result. */
function restartWalk(){
 try{
  var b=searchBox();
  if(!b)return;
  var ev=null;
  try{ev=new Event('focusin',{bubbles:true});}catch(e){ev=null;}
  if(!ev)return;
  b.dispatchEvent(ev);
 }catch(e){}
}
/* a new search starts the moment a key lands in the box or Enter is pressed: the list goes back to
   the top now, before the results are fetched and drawn. */
window.addEventListener('input',function(ev){
 try{
  if(!on())return;
  var b=searchBox();
  if(!b||!ev||ev.target!==b)return;
  toTop();
 }catch(e){}
},true);
window.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(ev.code!=='Enter'&&ev.code!=='NumpadEnter'&&ev.key!=='Enter')return;
  if(!on())return;
  var b=searchBox();
  if(!b||ev.target!==b)return;
  toTop();
  restartWalk();
 }catch(e){}
},true);
window.__posxRefundScrollApi={top:toTop,screen:screen,box:searchBox};
}());
