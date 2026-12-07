/* the shortcuts group: one switch, and the keys it turns off.
   the switch turns the whole group off together: F1 (discount), F2 (order history) and P (pay
   the next order from the order history). it is read from the same place as the other tools -
   an attribute on <html> that the extension's popup sets, remembered in this browser so it
   survives a refresh - and it is on unless it has been turned off.
   this file is loaded before the keyboard file on purpose: a key that must not act has to be
   stopped before the handler that acts on it ever sees it. when the switch is on, nothing here
   touches an event except F2, which opens the order history. */
(function(){
'use strict';
var H=document.documentElement;
var A='data-posx-keys',K='posx-keys';
function on(){
 try{var a=H.getAttribute(A);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(K);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
/* F2 opens the order history screen from anywhere in the POS. the screen is the POS's own temp
   screen, opened the same way its own Order History button opens it: the button is clicked when
   it is on the page, and the same request goes on the POS bus when it is not. nothing is opened
   twice: while the history screen is already up, F2 does nothing, and it stays out of the way
   while a popup is open. */
function histOpen(){
 try{return !!document.querySelector('.sh_order_screen');}catch(e){return false;}
}
function popupOpen(){
 try{return !!document.querySelector('.modal-dialog');}catch(e){return false;}
}
function openHistory(){
 if(histOpen()||popupOpen())return false;
 try{
  var ic=document.querySelector('.control-button i.fa-history');
  if(ic){
   var btn=ic.closest('a')||ic.closest('.control-button');
   if(btn){btn.click();return true;}
  }
 }catch(e){}
 try{
  var pos=(window.__posxFindPos&&window.__posxFindPos())||null;
  if(pos&&pos.posbus&&pos.posbus.trigger){
   pos.posbus.trigger('show-temp-screen',{name:'OrderListScreen',props:{},resolve:function(){}});
   return true;
  }
 }catch(e){}
 return false;
}
window.addEventListener('keydown',function(ev){
 try{
  if(!on()){
   var c=ev.code||'';
   if(c!=='F1'&&c!=='F2'&&c!=='KeyP')return;
   /* the switch is off: the key is swallowed here, before any handler of the group runs. the
      key still does whatever Odoo itself does with it, as if the tool were not there. */
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   return;
  }
  if(ev.code!=='F2')return;
  /* F2 is a function key: it never types a character, so it works wherever the cursor is,
     including inside the search box. only a modifier press is left alone. */
  if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
  if(openHistory()){
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
  }
 }catch(e){}
},true);
window.__posxKeys={on:on};
}());
