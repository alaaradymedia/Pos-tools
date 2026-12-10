;(function(){
'use strict';
function __posGate(){ try{ return (String(location.pathname||'').indexOf('/pos')===0)||!!document.querySelector('.pos-content'); }catch(e){ return false; } }
var __posRan=false, __posTries=0;
function __posBody(){
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the refund screen's search: the POS opens it on "Barcode" and searches only when Enter is
   pressed, so the cashier had to open the list of search fields and pick "Product Name" every
   time. here the method is set by itself and nothing else changes: what he types is searched as
   a product name while he types, the list of search fields is never drawn, and a code or a
   scanner burst is left to the scan path that already searches it. the search is the POS's own
   search event, the orders and the refund stay the POS's work, and no other screen is touched. */
(function(){
'use strict';
if(window.__posxRefundSearch)return;window.__posxRefundSearch=1;
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys';
var CSSID='posxRefundSearchCss',WAIT=150;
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
/* the refund screen is the POS's own ticket screen; the order-history screen is another one and is
   left alone */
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
/* the POS's own SearchBar component: it is what turns a field name and a term into the POS's own
   search. Owl 2 keeps the component tree in odoo.__WOWL_DEBUG__.root.__owl__. */
function searchBarComp(){
 var found=null;
 try{
  var dbg=window.odoo&&window.odoo.__WOWL_DEBUG__;
  var root=dbg&&dbg.root;
  if(!root||!root.__owl__)return null;
  var seen=0;
  (function walk(f,d){
   if(!f||found||d>60||seen>4000)return;
   seen++;
   var c=f.component;
   if(c&&c.state&&c.state.selectedSearchFieldId!==undefined&&c.props&&c.props.config&&c.props.config.searchFields){found=c;return;}
   var ch=f.children||{};
   for(var k in ch)walk(ch[k],d+1);
  })(root.__owl__,0);
 }catch(e){}
 return found;
}
function style(){
 try{
  if(document.getElementById(CSSID))return;
  var st=document.createElement('style');
  st.id=CSSID;
  /* the list of search fields is not drawn on the refund screen at all */
  st.textContent='.ticket-screen.refund_order_screen .pos-search-bar .fields{display:none !important}';
  (document.head||document.documentElement).appendChild(st);
 }catch(e){}
}
/* one search, with the field named here and never with whatever the list had highlighted. the
   field the POS keeps for itself is put back as it was, so the POS's own Enter (the scan path)
   still searches barcodes exactly as it does today. */
function posEnter(box){
 /* the component could not be reached: the POS's own search is started the way a hand starts it,
    a keyup Enter in the box, and the field stays the POS's own. nothing is searched here. */
 try{
  if(!box)return false;
  var ev=null;
  try{ev=new KeyboardEvent('keyup',{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true,cancelable:true});}catch(e){ev=null;}
  if(!ev){try{ev=document.createEvent('KeyboardEvent');ev.initKeyboardEvent('keyup',true,true,window,'Enter',13);}catch(e2){ev=null;}}
  if(!ev)return false;
  box.dispatchEvent(ev);
  return true;
 }catch(e){}
 return false;
}
function fire(field,term){
 try{
  var c=searchBarComp();
  if(!c)return posEnter(searchBox());
  var st=null,keep=null;
  try{st=c.env&&c.env.pos&&c.env.pos.TICKET_SCREEN_STATE&&c.env.pos.TICKET_SCREEN_STATE.ui?c.env.pos.TICKET_SCREEN_STATE.ui.searchDetails:null;}catch(e){st=null;}
  if(st)keep=st.fieldName;
  try{if(c.state)c.state.showSearchFields=false;}catch(e){}
  c.trigger('search',{fieldName:field,searchTerm:String(term||'')});
  if(st&&keep!==null){try{st.fieldName=keep;}catch(e){}}
  return true;
 }catch(e){}
 return false;
}
/* a value that is digits only is a code, never a product name: the scan path keeps it and the
   name search never runs on it. a name always carries a letter. */
function isCode(v){
 var s=String(v||'').replace(/\s+/g,'');
 return /^[0-9]{4,}$/.test(s);
}
var timer=null,swallow=0;
try{
 /* a scanner lands its code in one burst and the scan path searches it; a hand types a name one
    key at a time. the two are told apart exactly as the scan path tells them apart (five keys
    within 60ms of each other, the whole run inside 300ms), so a scan is never searched twice. */
 var STAMPS=[],MINRUN=5,GAP=60,MAXSPAN=300;
 function scanLike(){
  try{
   var n=STAMPS.length;
   if(n<MINRUN)return false;
   var run=1,i;
   for(i=n-1;i>0;i--){if(STAMPS[i]-STAMPS[i-1]<=GAP)run++;else break;}
   if(run<MINRUN)return false;
   return (STAMPS[n-1]-STAMPS[n-1-(run-1)])<=MAXSPAN;
  }catch(e){}
  return false;
 }
 document.addEventListener('input',function(ev){
  try{
   if(!on())return;
   var b=searchBox();
   if(!b||!ev||ev.target!==b)return;
   var v=String(b.value||'').trim();
   if(timer){clearTimeout(timer);timer=null;}
   if(!v){STAMPS.length=0;return;}
   STAMPS.push(Date.now());
   if(STAMPS.length>14)STAMPS.shift();
   /* a code, or a burst the scan path already searched: not a name, and nothing is sent here */
   if(isCode(v)||scanLike())return;
   timer=setTimeout(function(){
    timer=null;
    var bb=searchBox();
    if(!bb)return;
    var t=String(bb.value||'').trim();
    if(!t||isCode(t))return;
    fire('PRODUCT_NAME',t);
   },WAIT);
  }catch(e){}
 },true);
 document.addEventListener('keydown',function(ev){
  try{
   if(!ev||(ev.code!=='Enter'&&ev.code!=='NumpadEnter'))return;
   if(!on())return;
   var b=searchBox();
   if(!b||ev.target!==b)return;
   var v=String(b.value||'');
   if(!v)return;
   if(timer){clearTimeout(timer);timer=null;}
   var ok=isCode(v)?fire('PRODUCT_BARCODE',v):fire('PRODUCT_NAME',v);
   if(!ok)return;
   swallow=Date.now();
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
  }catch(e){}
 },true);
 /* the POS searches on keyup; the Enter that was just answered here must not search a second time
    with the field the list had highlighted */
 document.addEventListener('keyup',function(ev){
  try{
   if(!ev||(ev.code!=='Enter'&&ev.code!=='NumpadEnter'))return;
   if(!swallow)return;
   if(Date.now()-swallow>400){swallow=0;return;}
   swallow=0;
   var b=searchBox();
   if(!b||ev.target!==b)return;
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
  }catch(e){}
 },true);
}catch(e){}
style();
window.__posxRefundSearch={on:on,box:searchBox,comp:searchBarComp,fire:fire,barcode:isCode,screen:screen};
try{console.log('[POS refund search] loaded on',location.href);}catch(e){}
})();

}
function __posStart(){ if(__posRan) return; if(!__posGate()) return; __posRan=true; try{ clearInterval(__posPoll); }catch(e){} try{ __posBody(); }catch(e){} }
__posStart();
var __posPoll=setInterval(function(){ __posTries++; if(__posTries>150){ try{clearInterval(__posPoll);}catch(e){} return; } __posStart(); }, 2000);
try{ window.addEventListener('hashchange',__posStart); }catch(e){}
})();
