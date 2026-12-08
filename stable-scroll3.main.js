/*! © تصميم وتنفيذ علاء راضي · Alaa Rady · All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the sale screen's product list goes back to the first result in two moments:
   1. the start of every new search - a key in the search box or Enter - so the first result is the
      one in front of him before the results are drawn;
   2. every switch between the stock filters (all / in stock / without stock). those are our own
      buttons (#__posxStock, one button per mode in data-m), and switching one re-draws the list, so
      the reset is repeated right after the redraw instead of only once at the click.
   the reset zeroes every scrolled element inside the products widget and up to the sale screen -
   whichever element the theme gives the overflow - and never the cart in the left pane. the
   products, the search and the cart stay the POS's own work, and no other screen is touched. */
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
/* the product search box: the left pane has a search box of its own, so the products widget is
   asked for its box first. */
function searchBox(){
 try{
  var sc=screen();if(!sc)return null;
  var b=sc.querySelector('.products-widget-control .pos-search-bar input')
   ||sc.querySelector('.products-widget .pos-search-bar input')
   ||sc.querySelector('.search-box input')
   ||sc.querySelector('.pos-search-bar input');
  if(!b||!shown(b))return null;
  return b;
 }catch(e){return null;}
}
/* the list containers, then whatever the theme gave the overflow. */
function toTop(){
 try{
  var sc=screen();if(!sc)return false;
  var sel=['.product-list-container','.product-list','.products-widget','.product-list-view'],i,j,list;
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
/* the strong reset used after a filter switch: every scrolled element inside the products widget,
   and every scrolled ancestor of it up to the sale screen. the cart's own pane is left alone. */
function zeroAll(){
 try{
  var sc=screen();if(!sc)return 0;
  var hit=0,seen=0,i,j,all,r;
  var w=sc.querySelector('.products-widget')||sc.querySelector('.product-list-container');
  var roots=[sc.querySelector('.product-list-container'),sc.querySelector('.product-list'),sc.querySelector('.products-widget'),sc.querySelector('.products-widget-control')];
  for(i=0;i<roots.length;i++){
   r=roots[i];
   if(!r)continue;
   try{if(r.scrollTop>0){r.scrollTop=0;hit++;}}catch(e){}
   try{
    all=r.querySelectorAll('*');
    for(j=0;j<all.length&&seen<8000;j++){
     seen++;
     try{if(all[j].scrollTop>0){all[j].scrollTop=0;hit++;}}catch(e){}
    }
   }catch(e){}
  }
  var n=w?w.parentNode:null,d=0;
  while(n&&d<8){
   try{
    if(!(n.classList&&n.classList.contains('leftpane'))&&n.scrollTop>0){n.scrollTop=0;hit++;}
   }catch(e){}
   if(n===sc)break;
   n=n.parentNode;d++;
  }
  return hit;
 }catch(e){}
 return 0;
}
/* after a filter switch the search tool re-draws the products component, so the reset is repeated
   until that redraw has landed: at once, on the next frame, a few times after, and on every change
   the list makes in the moment that follows. */
var FTM=[],FOBS=null;
function stopFilter(){
 try{for(var i=0;i<FTM.length;i++)clearTimeout(FTM[i]);}catch(e){}
 FTM=[];
 try{if(FOBS&&FOBS.disconnect)FOBS.disconnect();}catch(e){}
 FOBS=null;
}
function afterFilter(){
 try{
  if(!on())return;
  var sc=screen();
  if(!sc)return;
  stopFilter();
  zeroAll();
  try{if(window.requestAnimationFrame)window.requestAnimationFrame(function(){zeroAll();});}catch(e){}
  var d=[30,80,160,320,600,1000],i;
  for(i=0;i<d.length;i++){
   (function(ms){FTM.push(setTimeout(function(){zeroAll();},ms));})(d[i]);
  }
  try{
   if(window.MutationObserver){
    var w=sc.querySelector('.products-widget')||sc.querySelector('.product-list-container');
    if(w){
     var q=false;
     FOBS=new MutationObserver(function(){
      try{
       if(q)return;q=true;
       var run=function(){q=false;zeroAll();};
       if(window.requestAnimationFrame)window.requestAnimationFrame(run);else run();
      }catch(e){}
     });
     FOBS.observe(w,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']});
     FTM.push(setTimeout(function(){try{if(FOBS&&FOBS.disconnect)FOBS.disconnect();FOBS=null;}catch(e){}},1500));
    }
   }
  }catch(e){}
 }catch(e){}
}
/* ---------- 1. the start of a new search ---------- */
window.addEventListener('input',function(ev){
 try{
  if(!on())return;
  var b=searchBox();
  if(!b||!ev||ev.target!==b)return;
  toTop();
 }catch(e){}
},true);
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(ev.code!=='Enter'&&ev.code!=='NumpadEnter'&&ev.key!=='Enter')return;
  if(!on())return;
  var b=searchBox();
  if(!b)return;
  if(ev.target!==b&&document.activeElement!==b)return;
  toTop();
 }catch(e){}
},true);
/* ---------- 2. a switch between the stock filters ---------- */
/* our own filter: #__posxStock holds one button per mode, data-m = all / in / out. */
function filterButton(el){
 try{
  var n=el,d=0;
  while(n&&d<4&&n!==document.body){
   if(n.getAttribute&&n.getAttribute('data-m')&&n.parentNode&&n.parentNode.id==='__posxStock')return n;
   n=n.parentNode;d++;
  }
 }catch(e){}
 return null;
}
document.addEventListener('click',function(ev){
 try{
  if(!ev)return;
  if(!on())return;
  if(!filterButton(ev.target))return;
  if(!screen())return;
  afterFilter();
 }catch(e){}
},true);
/* every mode change counts, not only a click: the keyboard cycles the same buttons and the stored
   mode is restored on open. */
try{
 var mode=window.__posxStockMode;
 Object.defineProperty(window,'__posxStockMode',{
  configurable:true,
  get:function(){return mode;},
  set:function(v){mode=v;try{afterFilter();}catch(e){}}
 });
}catch(e){}
var lastMode=null;
try{
 setInterval(function(){
  try{
   if(!on())return;
   if(!screen())return;
   var m=window.__posxStockMode||'all';
   if(lastMode!==null&&m!==lastMode)afterFilter();
   lastMode=m;
  }catch(e){}
 },200);
}catch(e){}

window.__posxPosScrollApi={top:toTop,zero:zeroAll,screen:screen,box:searchBox,after:afterFilter};
}());
