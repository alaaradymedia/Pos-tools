/* the shortcuts switch.
   one switch turns the whole shortcuts group off together: F1 (discount), F2 and P (pay the
   next order from the order history). it is read from the same place as the other tools - an
   attribute on <html> that the extension's popup sets, remembered in this browser so it
   survives a refresh - and it is on unless it has been turned off.
   this file is loaded before the keyboard file on purpose: a key that must not act has to be
   stopped before the handler that acts on it ever sees it. when the switch is on, nothing here
   touches the event at all. */
(function(){
'use strict';
var H=document.documentElement;
var A='data-posx-keys',K='posx-keys';
function on(){
 try{var a=H.getAttribute(A);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(K);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
window.addEventListener('keydown',function(ev){
 try{
  if(on())return;
  var c=ev.code||'';
  if(c!=='F1'&&c!=='F2'&&c!=='KeyP')return;
  /* the switch is off: the key is swallowed here, before any handler of the group runs. the
     key still does whatever Odoo itself does with it, exactly as if the tool were not there. */
  ev.preventDefault();
  ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
 }catch(e){}
},true);
window.__posxKeys={on:on};
}());
