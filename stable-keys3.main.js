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
/* a POS popup is rendered as <div role="dialog" class="modal-dialog"> and it carries oe_hidden
   while it is not showing. Esc belongs to the popup while one is up, so nothing here touches it. */
function popupOpen(){
 try{
  var d=document.querySelectorAll('.modal-dialog'),i;
  for(i=0;i<d.length;i++){if(!d[i].classList.contains('oe_hidden'))return true;}
  if(document.querySelector('.bi-popup'))return true;
 }catch(e){}
 return false;
}
/* the cursor is in a box the cashier is typing into: Esc is his, not ours. */
function typing(){
 try{
  var a=document.activeElement;
  if(!a)return false;
  var t=(a.tagName||'').toUpperCase();
  if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return true;
  if(a.isContentEditable)return true;
 }catch(e){}
 return false;
}
/* إهمال on تاريخ الطلب: it is the screen's own back button, the first of the two at the top of the
   order list. it is clicked, never called, so the screen does exactly what it does when he presses
   it. the second button next to it is Sync Orders (it carries the refresh icon) and is left alone. */
function discardButton(){
 try{
  var list=document.querySelector('.sh_order_list');
  if(!list)return null;
  var sc=list.closest('.screen')||list.parentNode||document;
  var bs=sc.querySelectorAll('.button'),i,b,tx;
  for(i=0;i<bs.length;i++){
   b=bs[i];
   if(b.querySelector('.fa-refresh'))continue;
   tx=(b.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
   if(tx.indexOf('sync')>=0||tx.indexOf('مزامنة')>=0)continue;
   if(tx.indexOf('discard')>=0||tx.indexOf('إهمال')>=0||tx.indexOf('اهمال')>=0)return b;
  }
 }catch(e){}
 return null;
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
  /* Esc presses إهمال on تاريخ الطلب. it works on that screen only: on the cashier screen there is
     no order list, so Esc does nothing and stays the POS's own key. a popup or a typing box keeps
     its own Esc, and so does every modified press. the button only closes the screen
     (back(){this.trigger("close-temp-screen")}) - it cancels no order and changes nothing. */
  if(ev.code==='Escape'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   if(typing()||popupOpen())return;
   var db=discardButton();
   if(!db)return;
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   try{db.click();}catch(e){}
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
