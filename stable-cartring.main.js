;/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* cart focus ring. the till focuses the cart row it just crossed to, and the browser draws its own
   focus ring around that row, which reads as a second marker next to the blue selected line. this
   file removes the ring on a row that is not the selected one, and touches nothing else: the blue
   selected outline is left exactly as it is, and no row that is not selected gets any style. */
;(function(){
'use strict';
if(window.__posxCartRing)return;
window.__posxCartRing='2.14.169-ring';
var RULE='.order-container .orderline:focus:not(.selected){outline:none !important;}';
function apply(){
 try{
  var st=document.getElementById('posxCartRing');
  if(!st){ st=document.createElement('style'); st.id='posxCartRing'; (document.head||document.documentElement).appendChild(st); }
  if(st.textContent!==RULE)st.textContent=RULE;
 }catch(e){}
}
apply();
try{ window.addEventListener('hashchange',apply); }catch(e){}
var n=0,iv=setInterval(function(){ n++; apply(); if(n>150){ try{clearInterval(iv);}catch(e){} } },2000);
})();
