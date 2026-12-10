;(function(){
'use strict';
function __posGate(){ try{ return (String(location.pathname||'').indexOf('/pos')===0)||!!document.querySelector('.pos-content'); }catch(e){ return false; } }
var __posRan=false, __posTries=0;
function __posBody(){
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* F8 presses our own refresh button - the one the extension draws beside the commissions in the
   top bar - from anywhere on the sale screen, wherever the cursor is. it is pressed, never
   called, so it runs exactly what a hand on the screen runs. while a popup of the POS is open the
   key is the popup's and nothing is pressed, and if the button is not there or is closed the key
   does nothing at all. no other screen and no other key is touched. */
(function(){
'use strict';
if(window.__posxF8)return;window.__posxF8=1;
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys';
function on(){
 try{var a=H.getAttribute(A);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(K);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
function popupOpen(){
 try{
  var d=document.querySelectorAll('.modal-dialog'),i;
  for(i=0;i<d.length;i++){if(!d[i].classList.contains('oe_hidden'))return true;}
  if(document.querySelector('.bi-popup'))return true;
 }catch(e){}
 return false;
}
function visible(el){
 try{
  if(!el)return false;
  if(el.hidden===true)return false;
  if(el.classList&&el.classList.contains('oe_hidden'))return false;
  var st=null;
  try{st=window.getComputedStyle?window.getComputedStyle(el):null;}catch(e){}
  if(st&&(st.display==='none'||st.visibility==='hidden'||st.opacity==='0'))return false;
  return true;
 }catch(e){}
 return false;
}
function dead(el){
 try{
  if(!el)return true;
  if(el.disabled===true)return true;
  if(el.hasAttribute&&el.hasAttribute('disabled'))return true;
  var ar=el.getAttribute?el.getAttribute('aria-disabled'):null;
  if(ar&&String(ar).toLowerCase()==='true')return true;
  var cn=el.className;
  if(cn&&cn.baseVal!==undefined)cn=cn.baseVal;
  cn=' '+String(cn||'')+' ';
  if(cn.indexOf(' disabled ')>=0||cn.indexOf(' o_disabled ')>=0||cn.indexOf(' sh_disabled ')>=0||cn.indexOf(' disabled-mode ')>=0)return true;
  var n=el,d=0;
  while(n&&d<4){
   try{
    if(n.style&&n.style.pointerEvents==='none')return true;
    if(window.getComputedStyle){var cs=window.getComputedStyle(n);if(cs&&cs.pointerEvents==='none')return true;}
   }catch(e){}
   n=n.parentNode;d++;
  }
 }catch(e){}
 return false;
}
function press(el){
 try{
  if(dead(el))return false;
  el.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true}));
  el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,cancelable:true}));
  el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
  return true;
 }catch(e){}
 try{el.click();return true;}catch(e){}
 return false;
}

/* the sale screen is the POS's own product screen; the ticket screens are another screen and are
   left alone. */
function productScreen(){
 try{
  var all=document.querySelectorAll('.product-screen'),i,sc;
  for(i=0;i<all.length;i++){
   sc=all[i];
   if(sc.closest&&(sc.closest('.ticket-screen')||sc.closest('.sh_order_screen')))continue;
   if(!visible(sc))continue;
   return sc;
  }
 }catch(e){}
 return null;
}

/* our refresh button: the one the extension draws beside the commissions in the top bar. it is
   looked up by its own id first, then by the refresh icon inside the top bar's status buttons.
   the Sync Orders button of the order history is a different screen's button and is never this. */
function refreshButton(){
 try{
  var b=document.getElementById('__posxRefresh');
  if(b&&visible(b)&&!dead(b))return b;
  var bar=document.querySelector('.pos-topheader .status-buttons');
  if(bar){
   var bs=bar.querySelectorAll('div,button,a'),i,t;
   for(i=0;i<bs.length;i++){
    t=bs[i];
    if(dead(t)||!visible(t))continue;
    if(t.querySelector&&t.querySelector('.fa-refresh,.fa-sync,.fa-rotate-right'))return t;
   }
  }
 }catch(e){}
 return null;
}
window.addEventListener('keydown',function(ev){
 try{
  if(!ev||ev.code!=='F8')return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
  if(!on())return;
  if(popupOpen())return;
  if(!productScreen())return;
  var fb=refreshButton();
  if(!fb)return;
  ev.preventDefault();
  ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
  press(fb);
 }catch(e){}
},true);
window.__posxF8Api={button:refreshButton,press:press,on:on};
}());

}
function __posStart(){ if(__posRan) return; if(!__posGate()) return; __posRan=true; try{ clearInterval(__posPoll); }catch(e){} try{ __posBody(); }catch(e){} }
__posStart();
var __posPoll=setInterval(function(){ __posTries++; if(__posTries>150){ try{clearInterval(__posPoll);}catch(e){} return; } __posStart(); }, 2000);
try{ window.addEventListener('hashchange',__posStart); }catch(e){}
})();
