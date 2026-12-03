(function(){
// Pin the totals / counts / global discount block at the bottom of the sales screen.
// Only the item lines scroll. CSS only, no timers, no observers. Switch: popup row "pin".
if(window.__posxPinLoader)return;window.__posxPinLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
var ATTR='data-posx-pin',EVT='posx-pin',CSSID='__posxPinCss';
var CSS='.product-screen .leftpane .order-container{display:flex!important;flex-direction:column!important;overflow:hidden!important}'+
'.product-screen .leftpane .order{display:flex!important;flex-direction:column!important;flex:1 1 auto!important;min-height:0!important;height:100%!important;overflow:hidden!important}'+
'.product-screen .leftpane .order .orderlines{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important;scrollbar-gutter:stable!important}'+
'.product-screen .leftpane .order .summary{flex:0 0 auto!important}';
function add(){if(document.getElementById(CSSID))return;var st=document.createElement('style');st.id=CSSID;st.textContent=CSS;(document.head||document.documentElement).appendChild(st);}
function del(){var st=document.getElementById(CSSID);if(st&&st.parentNode)st.parentNode.removeChild(st);}
function sync(v){if(v!=='off')add();else del();}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
})();
