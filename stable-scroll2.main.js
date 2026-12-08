/*! © تصميم وتنفيذ علاء راضي · Alaa Rady · All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the sale screen's product list goes back to the first result at the start of every new search
   and on every switch between the stock filters (all / in stock / without stock):
   the moment a key lands in the search box or Enter is pressed the list is put back to the top, so
   the first result is the one in front of him. it happens when the search begins, not after the
   results are drawn, so nothing jumps under his hand. the products, the search and the cart stay
   the POS's own work, and no other screen is touched. */
(function(){
'use strict';
if(window.__posxPosScroll)return;window.__posxPosScroll=1;
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys';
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
/* the sale screen is the POS's own product screen; the ticket screens are another screen. */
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
/* the product list is patched row by row and its scroll container is never rebuilt, so it keeps
   its scroll; it is put back to the top here. the known containers are reset first, then every
   ancestor of the list up to the screen, because the theme may put the overflow higher up. */
function toTop(){
 try{
  var sc=screen();if(!sc)return false;
  var sel=['.product-list-container','.product-list','.products-widget','.product-list-view'];
  var i,j,list;
  for(i=0;i<sel.length;i++){
   list=sc.querySelectorAll(sel[i]);
   for(j=0;j<list.length;j++){try{list[j].scrollTop=0;list[j].scrollLeft=0;}catch(e){}}
  }
  var n=sc.querySelector('.product-list')||sc.querySelector('.product-list-container');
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
 }catch(e){}
},true);
/* the stock filters (all / in stock / without stock) are our own buttons above the list: a click on
   one of them is a new listing, so the list goes back to the top for it too. they are recognised by
   their own words and by a filter-ish class, never by being any click on the screen. */
var FILTERWORDS=['الكل','أصناف برصيد','أصناف بدون رصيد','all','in stock','out of stock','with stock','without stock'];
function filterWord(t){
 try{
  t=String(t||'').replace(/\s+/g,' ').trim().toLowerCase();
  if(!t||t.length>32)return false;
  var i;
  for(i=0;i<FILTERWORDS.length;i++){if(t===String(FILTERWORDS[i]).toLowerCase())return true;}
 }catch(e){}
 return false;
}
function isFilter(el){
 try{
  var n=el,d=0;
  while(n&&d<4&&n!==document.body){
   if(filterWord(n.textContent))return true;
   var cn=n.className;
   if(cn&&cn.baseVal!==undefined)cn=cn.baseVal;
   cn=String(cn||'');
   if(/filter|chip|sh_filter|stock_filter/i.test(cn)){
    var t=String(n.textContent||'').replace(/\s+/g,' ').trim();
    if(t.length<=32)return true;
   }
   n=n.parentNode;d++;
  }
 }catch(e){}
 return false;
}
document.addEventListener('click',function(ev){
 try{
  if(!on())return;
  if(!screen())return;
  if(!ev||!isFilter(ev.target))return;
  toTop();
  setTimeout(toTop,60);
  setTimeout(toTop,200);
 }catch(e){}
},true);
window.__posxPosScrollApi={top:toTop,screen:screen,box:searchBox,filter:isFilter};

}());
