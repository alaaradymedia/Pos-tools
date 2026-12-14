;window.__posxSrc=window.__posxSrc||{};window.__posxSrc['keys201']='STABLE-keys201';
;/* 2.14.197 gate harness: a module gated through this can be stopped and started again at runtime.
   the module body registers its listeners and intervals inside begin/end, so off means the
   listeners are removed and the intervals cleared, not merely ignored. registrations that a module
   makes a moment after its body ends are still attributed to it, and while it is stopped they are
   refused outright, so a late init cannot sneak a listener back in. */
;(function(){
 var W=window;
 if(W.__posxGateH) return;
 var H=W.__posxGateH={feat:{},cap:null,late:null,lateUntil:0};
 var oWA=W.addEventListener,oDA=document.addEventListener,oWR=W.removeEventListener,oDR=document.removeEventListener,oSI=W.setInterval,oCI=W.clearInterval;
 function tgt(){ if(H.cap&&H.feat[H.cap]) return H.cap; if(H.late&&Date.now()<H.lateUntil&&H.feat[H.late]) return H.late; return null; }
 W.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['w',t,f,c]); if(H.feat[k].active===false) return; } return oWA.call(W,t,f,c); };
 document.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['d',t,f,c]); if(H.feat[k].active===false) return; } return oDA.call(document,t,f,c); };
 W.setInterval=function(f,ms){ var k=tgt(); var rec={f:f,ms:ms,id:null}; if(k&&H.feat[k].active===false){ H.feat[k].ivs.push(rec); return 0; } var id=oSI.call(W,f,ms); rec.id=id; if(k) H.feat[k].ivs.push(rec); return id; };
 function attr(n){ try{ return document.documentElement.getAttribute('data-posx-'+n); }catch(e){ return null; } }
 H.on=function(k){
  var s=H.feat[k]; if(!s) return true;
  if(attr('master')==='off') return false;
  for(var i=0;i<s.attrs.length;i++){ var v=attr(s.attrs[i]); if(v==='off') return false; if(v==='on') return true; }
  return true;
 };
 H.stop=function(k){
  var s=H.feat[k]; if(!s||!s.active) return;
  s.active=false; try{window.__posxLocked=true;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWR.call(W,r[1],r[2],r[3]); else oDR.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ try{ oCI.call(W,s.ivs[j].id); }catch(e){} }
 };
 H.start=function(k){
  var s=H.feat[k]; if(!s||s.active) return;
  s.active=true; try{window.__posxLocked=false;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWA.call(W,r[1],r[2],r[3]); else oDA.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ var v=s.ivs[j]; try{ v.id=oSI.call(W,v.f,v.ms); }catch(e){} }
 };
 H.watch=function(k){
  var s=H.feat[k]; if(!s||s.watched) return; s.watched=true;
  var names=['master'].concat(s.attrs);
  for(var i=0;i<names.length;i++){
   (function(n){ try{ oWA.call(W,'posx-'+n,function(){ if(H.on(k)) H.start(k); else H.stop(k); }); }catch(e){} })(names[i]);
  }
  try{
   var mo=new MutationObserver(function(){ if(H.on(k)) H.start(k); else H.stop(k); });
   mo.observe(document.documentElement,{attributes:true,attributeFilter:names.map(function(n){return 'data-posx-'+n;})});
  }catch(e){}
 };
 H.begin=function(k,attrs){
  if(!H.feat[k]) H.feat[k]={regs:[],ivs:[],active:true,attrs:attrs||[]};
  H.cap=k; H.late=null; H.watch(k); return H;
 };
 H.end=function(k){ H.cap=null; H.late=k; H.lateUntil=Date.now()+5000; if(!H.on(k)) H.stop(k); return H; };
 H.state=function(){ var o={}; for(var k in H.feat){ if(H.feat.hasOwnProperty(k)) o[k]={active:H.feat[k].active,regs:H.feat[k].regs.length,ivs:H.feat[k].ivs.length}; } return o; };
})();
;(function(){ window.__posxGateH.begin("keys",["keys"]); })();
;(function(){
'use strict';
function __posGate(){ try{ return (String(location.pathname||'').indexOf('/pos')===0)||!!document.querySelector('.pos-content'); }catch(e){ return false; } }
var __posRan=false, __posTries=0;
function __posBody(){
/* the shortcuts group: one switch, and the keys it turns off.
   the switch turns the whole group off together: F1 (discount), F2 (order history), P (pay
   the next order from the order history) and PgUp (the search-result filter), Enter on the login screen, Tab and Enter inside the
   cashier list, Enter for the password popup's Ok, and Esc for the discount popup's Cancel. it is
   read from the same place as the other tools -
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
/* \u0627\u0644\u0639\u0648\u062f\u0629 on the payment screen: the screen's own back button. Esc presses it exactly like the
   mouse does - it leaves the payment screen and takes no payment, and nothing on the order is
   read or changed. it is only found while the payment screen itself is the one on view, so the
   same button on any other screen is left to that screen. */
/* \u0627\u0644\u0639\u0648\u062f\u0629 on the refund screen: the TicketScreen's own Back button (it closes the screen through
   the POS's own close-screen). the order-history screen is a different screen and keeps its
   \u0625\u0647\u0645\u0627\u0644, so this never reaches it. */
/* the closing screen is the POS's own ClosePosPopup: a popup with the counted cash per payment
   method, a Discard button that leaves everything as it is, and a Close Session button that
   really closes. the button in the header is what opens it - it never closes anything itself. */
function closingPopup(){
 try{
  var p=document.querySelector('.close-pos-popup');
  if(!p||!visible(p))return null;
  return p;
 }catch(e){return null;}
}
function closeHeaderButton(){
 try{
  var bs=document.querySelectorAll('.header-button'),i,b,tx;
  for(i=0;i<bs.length;i++){
   b=bs[i];
   if(!visible(b)||dead(b))continue;
   if(b.classList&&b.classList.contains('lock-button'))continue;
   if(b.querySelector&&b.querySelector('i.fa-sign-out'))return b;
   tx=(b.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
   if(tx.indexOf('close')>=0||tx.indexOf('\u0625\u063a\u0644\u0627\u0642')>=0||tx.indexOf('\u0627\u063a\u0644\u0627\u0642')>=0)return b;
  }
 }catch(e){}
 return null;
}
/* the counted-cash box of the cash method on this screen: any method whose name starts with
   cash (Cash-Oscar, Cash-Matafy, Cash-Suzan...), and the first counted box when no row says
   cash, which is the POS's own default cash row. */
function cashInput(){
 try{
  var p=closingPopup();
  if(!p)return null;
  var rows=p.querySelectorAll('.payment-methods-overview tbody tr'),i,tr,td,tx,inp;
  for(i=0;i<rows.length;i++){
   tr=rows[i];
   td=tr.querySelector('td');
   tx=td?(td.textContent||'').replace(/\s+/g,' ').trim().toLowerCase():'';
   if(tx.indexOf('cash')!==0)continue;
   inp=tr.querySelector('input.pos-input')||tr.querySelector('input');
   if(inp&&!dead(inp))return inp;
  }
  var first=p.querySelector('input.pos-input')||p.querySelector('input[type=number]');
  if(first&&!dead(first))return first;
 }catch(e){}
 return null;
}
function closeSessionButton(){
 try{
  var p=closingPopup();
  if(!p)return null;
  var bs=p.querySelectorAll('footer .button'),i,b,tx;
  for(i=0;i<bs.length;i++){
   b=bs[i];
   if(!visible(b)||dead(b))continue;
   if(b.classList&&b.classList.contains('closing_popup_discard_button'))continue;
   tx=(b.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
   if(b.classList&&b.classList.contains('highlight'))return b;
   if(tx.indexOf('close session')>=0||tx.indexOf('\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u062c\u0644\u0633\u0629')>=0)return b;
  }
 }catch(e){}
 return null;
}
function discardSessionButton(){
 try{
  var p=closingPopup();
  if(!p)return null;
  var b=p.querySelector('footer .button.closing_popup_discard_button');
  if(!b){
   var bs=p.querySelectorAll('footer .button'),i,tx;
   for(i=0;i<bs.length;i++){
    tx=(bs[i].textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
    if(tx.indexOf('discard')>=0||tx.indexOf('\u0625\u0647\u0645\u0627\u0644')>=0||tx.indexOf('\u0627\u0647\u0645\u0627\u0644')>=0){b=bs[i];break;}
   }
  }
  if(!b||!visible(b)||dead(b))return null;
  return b;
 }catch(e){return null;}
}
/* the counted-cash box takes the cursor the moment the closing screen opens, so the amount can
   be typed at once. the cursor is only moved when it is not already inside that screen, so a
   cashier who has clicked somewhere in it keeps his place. */
var closingFocused=false;
function checkClosingFocus(){
 try{
  var p=closingPopup();
  if(!p){closingFocused=false;return;}
  var inp=cashInput();
  if(!inp)return;
  var a=document.activeElement;
  if(a&&a!==document.body&&p.contains&&p.contains(a)){closingFocused=true;return;}
  if(closingFocused)return;
  try{inp.focus();}catch(e){}
  try{inp.select();}catch(e){}
  closingFocused=true;
 }catch(e){}
}
function ticketBack(){
 try{
  var sc=document.querySelector('.ticket-screen');
  if(!sc||!visible(sc))return null;
  if(document.querySelector('.sh_order_screen'))return null;
  var b=sc.querySelector('.controls .buttons button.discard')||sc.querySelector('button.discard');
  if(!b||!visible(b)||dead(b))return null;
  return b;
 }catch(e){return null;}
}
/* the payment screen's amount entry. the cashier types the amount on the keypad: every digit goes
   straight into the payment line, and the POS keeps the digits it is in the middle of in its number
   buffer. while that entry is going on, Esc must not leave the screen and must not touch the amount:
   it only leaves the entry. the POS itself leaves the entry when a payment line is picked (it resets
   the buffer there), so that is the click Esc makes - the same click a hand makes on that line. */
var payTyped=false;
var PAYENTRY={Digit0:1,Digit1:1,Digit2:1,Digit3:1,Digit4:1,Digit5:1,Digit6:1,Digit7:1,Digit8:1,Digit9:1,
 Numpad0:1,Numpad1:1,Numpad2:1,Numpad3:1,Numpad4:1,Numpad5:1,Numpad6:1,Numpad7:1,Numpad8:1,Numpad9:1,
 Period:1,Comma:1,NumpadDecimal:1,NumpadAdd:1,NumpadSubtract:1,Minus:1,Equal:1,Backspace:1,Delete:1};
function paymentScreenEl(){
 try{
  var sc=document.querySelector('.payment-screen.screen')||document.querySelector('.payment-screen');
  if(!sc||!visible(sc))return null;
  return sc;
 }catch(e){return null;}
}
function paymentLineUnderAmount(){
 try{
  var sc=paymentScreenEl();
  if(!sc)return null;
  var el=sc.querySelector('.paymentline.selected')||sc.querySelector('.paymentline');
  if(!el||!visible(el)||dead(el))return null;
  return el;
 }catch(e){return null;}
}
function paymentBack(){
 try{
  var sc=document.querySelector('.payment-screen.screen')||document.querySelector('.payment-screen');
  if(!sc||!visible(sc))return null;
  var b=sc.querySelector('.button.back')||sc.querySelector('.back-button');
  if(!b||!visible(b)||dead(b))return null;
  return b;
 }catch(e){return null;}
}
/* \u0625\u0647\u0645\u0627\u0644 on \u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628: it is the screen's own back button, the first of the two at the top of the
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
   if(dead(b))continue;
   tx=(b.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
   if(tx.indexOf('sync')>=0||tx.indexOf('\u0645\u0632\u0627\u0645\u0646\u0629')>=0)continue;
   if(tx.indexOf('discard')>=0||tx.indexOf('\u0625\u0647\u0645\u0627\u0644')>=0||tx.indexOf('\u0627\u0647\u0645\u0627\u0644')>=0)return b;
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
/* ---- the login chain: the login screen, the cashier list, and the password popup ----
   everything below is the mouse, nothing else. the cashier is clicked in the POS's own list and
   the popup's own Ok is pressed, so the screen does exactly what a hand on it does. this file
   never calls the POS, never sets a cashier by hand and never starts or closes a session. */
function loginScreen(){
 try{
  var l=document.querySelector('.screen-login')||document.querySelector('.login-overlay')||document.querySelector('.login-body');
  if(!l)return null;
  /* a screen that is still in the document but hidden is not the login screen: acting on it would
     take a key from whatever screen is really showing. */
  try{
   if(l.closest&&l.closest('.oe_hidden'))return null;
   if(l.classList&&l.classList.contains('oe_hidden'))return null;
  }catch(e){}
  return l;
 }catch(e){return null;}
}
function dbg(m){try{console.log('[posx] '+m);}catch(e){}}
/* the corner diagnostic (this build only): a small line in the bottom right corner saying which
   build is loaded and what the login screen looks like from here. it is the answer to "is this file
   on this page at all": no box at all means this file never loaded there. */
var KV='2.14.54';
/* the corner box (keys / presses / enter / login) is off: nothing is drawn on the screen. the code
   stays here, and DIAGON=true on this one line is all it takes to see it again. */
var DIAGON=false;
var DIAG=null,DIAGSTICK=0;
/* what the keyboard actually receives: a press counter that moves on every keydown, and for Enter the
   branch that was reached. if the counter never moves on a press, the key never gets here at all. */
var KDIAG={press:0,enter:0,last:'-',why:'-'};
function diagEl(){
 try{
  if(!DIAGON)return null;
  if(DIAG&&DIAG.isConnected)return DIAG;
  var d=document.getElementById('posxLoginDiag');
  if(!d){
   d=document.createElement('div');
   d.id='posxLoginDiag';
   d.style.cssText='position:fixed;bottom:8px;right:8px;z-index:99999;background:#111;color:#fff;font:600 12px/1.5 ui-monospace,monospace;padding:5px 8px;border-radius:6px;direction:ltr;pointer-events:none;opacity:.92;white-space:pre;text-align:left;';
   (document.body||document.documentElement).appendChild(d);
  }
  DIAG=d;return d;
 }catch(e){return null;}
}
function diag(txt){
 try{var d=diagEl();if(d&&d.textContent!==txt)d.textContent=txt;}catch(e){}
}
function kdiag(stick){
 try{
  if(!DIAGON)return;
  if(stick)DIAGSTICK=Date.now()+6000;
  var l1='keys '+KV+' | presses '+KDIAG.press+' | last '+(KDIAG.last||'-');
  var l2='enter: '+(KDIAG.enter?('#'+KDIAG.enter+' '+KDIAG.why):'none');
  var l3;
  if(!loginScreen())l3='login: no-screen';
  else if(cashierPopup())l3='login: list open';
  else l3='login: '+(cashierButton()?'button ok':'no-button');
  diag(l1+'\n'+l2+'\n'+l3);
 }catch(e){}
}
function diagSay(state){
 KDIAG.why=state;
 kdiag(true);
}
function diagTick(){
 try{
  if(!DIAGON)return;
  if(Date.now()<DIAGSTICK)return;
  if(!loginScreen()){kdiag(false);return;}
  kdiag(false);
 }catch(e){}
}
try{setInterval(diagTick,600);}catch(e){}
try{diagTick();}catch(e){}

/* the cart takes the cursor: the order container is focused, nothing is selected and nothing is
   clicked. it is held for a moment afterwards, because the POS puts the cursor back in the search
   box when a popup closes. */
/* the cart takes the cursor with nothing drawn on it. the ring the browser paints for a focused
   element (and anything a stylesheet paints on :focus) is switched off on the cart itself, so the
   keyboard still works from there and nothing shows. this touches no other element. */
var NORING=false;
function noCartRing(){
 try{
  if(NORING)return;
  if(document.getElementById('posxNoRing')){NORING=true;return;}
  var st=document.createElement('style');
  st.id='posxNoRing';
  st.textContent='.order-container:focus,.order-container:focus-visible{outline:none !important;box-shadow:none !important;}';
  (document.head||document.documentElement).appendChild(st);
  NORING=true;
 }catch(e){}
}
function cartFocus(){
 try{
  var el=document.querySelector('.order-container');
  if(!el)return false;
  noCartRing();
  if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');
  try{if(el.style){el.style.outline='none';el.style.boxShadow='none';}}catch(e){}
  el.focus({preventScroll:true});
  return true;
 }catch(e){}
 return false;
}
function holdCart(ms){
 try{
  var until=Date.now()+(ms||900);
  var guard=function(){
   try{
    if(Date.now()>until){document.removeEventListener('focusin',guard,true);return;}
    var a=document.activeElement;
    if(a&&a.closest&&a.closest('.order-container'))return;
    cartFocus();
   }catch(e){}
  };
  document.addEventListener('focusin',guard,true);
  setTimeout(function(){try{document.removeEventListener('focusin',guard,true);}catch(e){}},until-Date.now()+80);
 }catch(e){}
}
/* the discount popup: the modal that asks for a percentage or a fixed amount. Esc presses its own
   Cancel, the same button a hand presses, and it does that even while the cursor sits in the value
   box. it is the only popup Esc acts on; every other popup keeps its own Esc. */
/* a popup that is still in the document but hidden is not in the way: only what is really on the
   screen may swallow a key. the check is deliberately loose - anything not clearly hidden counts. */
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
function discountPopup(){
 try{
  var p=document.querySelector('.sh_discount_popup')||document.querySelector('.sh_discount_modal_dialog');
  return visible(p)?p:null;
 }catch(e){return null;}
}
function discountCancel(){
 try{
  var p=discountPopup();
  if(!p)return null;
  var cb=p.querySelector('.sh_discount_footer .button.cancel')||p.querySelector('.button.cancel');
  return (cb&&!dead(cb))?cb:null;
 }catch(e){return null;}
}
/* the cashier list: a SelectionPopup whose title says cashier. */
function cashierPopup(){
 try{
  var l=document.querySelectorAll('.popup-selection'),i,p,h,tx;
  var onLogin=!!loginScreen();
  for(i=l.length-1;i>=0;i--){
   p=l[i];
   h=p.querySelector('header.title')||p.querySelector('.title');
   tx=h?(h.textContent||''):'';
   if(!visible(p))continue;
   if(onLogin)return p;
   if(/cashier/i.test(tx)||tx.indexOf('\u0623\u0645\u064a\u0646 \u0627\u0644\u0635\u0646\u062f\u0648\u0642')>=0||tx.indexOf('\u0627\u0645\u064a\u0646 \u0627\u0644\u0635\u0646\u062f\u0648\u0642')>=0)return p;
  }
 }catch(e){}
 return null;
}
function cashierItems(){
 try{
  var p=cashierPopup();
  if(!p)return [];
  var it=p.querySelectorAll('.selection-item');
  return it?[].slice.call(it):[];
 }catch(e){return [];}
}
var CHL=null;
function cashierStyle(){
 /* 2.14.201: no colour of ours anywhere - this rule is never injected. */
 if(1)return;
 try{
  if(CHL)return;
  var st=document.createElement('style');
  st.id='__posxCashierHl';
  st.textContent='.selection-item.posx-cashier-hl{background:#1565c0 !important;color:#fff !important;font-weight:700;}';
  (document.head||document.documentElement).appendChild(st);
  CHL=st;
 }catch(e){}
}
function cashierHl(){
 /* 2.14.201: nothing to highlight, because nothing is painted. */
 if(1)return -1;
 try{
  var it=cashierItems(),i;
  for(i=0;i<it.length;i++){if(it[i].classList.contains('posx-cashier-hl'))return i;}
 }catch(e){}
 return -1;
}
/* the row the walk is standing on stays on the screen. the list it lives in is scrolled just
   enough to keep it inside, with a few rows of company under it, and nothing moves at all when
   the row is already in view. the same helper is used on every list this till walks: the cashier
   list, the customers, the search results and the orders on the refund screen. */
function keepVisible(el){
 /* 2.14.201: this file writes no scroll position at all. */
 if(1)return false;
 try{
  if(!el||!el.getBoundingClientRect)return false;
  var r=el.getBoundingClientRect();
  if(!r.height&&!r.width)return false;
  var n=el.parentElement,moved=false;
  while(n&&n.nodeType===1&&n!==document.body&&n!==document.documentElement){
   var st=null;
   try{st=window.getComputedStyle(n);}catch(e){st=null;}
   var ov=st?String(st.overflowY||''):'';
   var scrolls=(ov==='auto'||ov==='scroll'||ov==='overlay')&&(n.scrollHeight>n.clientHeight+1);
   if(scrolls){
    var cr=n.getBoundingClientRect(),pad=Math.max(24,Math.round(cr.height*0.25));
    if(r.bottom>cr.bottom-pad){n.scrollTop=n.scrollTop+(r.bottom-cr.bottom)+pad;}
    else if(r.top<cr.top+pad){n.scrollTop=n.scrollTop-(cr.top-r.top)-pad;}
    moved=true;
    break;
   }
   n=n.parentElement;
  }
  if(!moved){try{el.scrollIntoView({block:'nearest',inline:'nearest'});}catch(e){try{el.scrollIntoView(false);}catch(e2){}}}
  return true;
 }catch(e){}
 return false;
}
function cashierMove(step){
 try{
  var it=cashierItems();
  if(!it.length)return false;
  cashierStyle();
  var cur=cashierHl(),n=it.length,i,next;
  if(cur<0)next=step<0?n-1:0;
  else next=(cur+step+n)%n;
  for(i=0;i<n;i++){
   if(i===next){it[i].classList.add('posx-cashier-hl');it[i].classList.add('selected');}
   else{it[i].classList.remove('posx-cashier-hl');it[i].classList.remove('selected');}
  }
  keepVisible(it[next]);
  return true;
 }catch(e){}
 return false;
}
function anyPopup(){
 try{
  var d=document.querySelectorAll('.modal-dialog'),i;
  for(i=0;i<d.length;i++){if(!d[i].classList.contains('oe_hidden')&&visible(d[i]))return true;}
  var ps=document.querySelectorAll('.popup'),k;
  for(k=0;k<ps.length;k++){if(visible(ps[k]))return true;}
  var one=document.querySelector('.popup');
  if(one&&visible(one))return true;
 }catch(e){}
 return false;
}
function cashierButton(){
 try{
  if(!loginScreen())return null;
  var b=document.querySelector('.login-button.select-cashier')||document.querySelector('.select-cashier');
  if(b)return b;
  var all=document.querySelectorAll('.login-body .button, .login-body button'),i,tx;
  for(i=0;i<all.length;i++){
   tx=(all[i].textContent||'').replace(/\s+/g,' ').trim();
   if(/select\s*cashier/i.test(tx)||tx.indexOf('\u062a\u062d\u062f\u064a\u062f \u0623\u0645\u064a\u0646 \u0627\u0644\u0635\u0646\u062f\u0648\u0642')>=0||tx.indexOf('\u062a\u062d\u062f\u064a\u062f \u0627\u0645\u064a\u0646 \u0627\u0644\u0635\u0646\u062f\u0648\u0642')>=0)return all[i];
  }
 }catch(e){}
 return null;
}
/* the password popup: the number popup that asks for a password. its Ok is bound to mousedown,
   so a mousedown is what is sent - a click would do nothing. an empty box means no press at all. */
function pinPopup(){
 try{
  var l=document.querySelectorAll('.popup-number.popup-password'),i;
  for(i=l.length-1;i>=0;i--){if(visible(l[i]))return l[i];}
  return null;
 }catch(e){return null;}
}
function pinValue(p){
 try{
  var b=p.querySelector('.popup-input');
  return b?(b.textContent||'').replace(/\s+/g,'').trim():'';
 }catch(e){return '';}
}
function pinOk(p){
 try{return p.querySelector('.footer .button.confirm')||p.querySelector('.button.confirm');}catch(e){return null;}
}
/* a button the POS itself has switched off. the mouse on it does nothing, so our key must do
   nothing either, and must not swallow the press: it is handed back to the page untouched.
   covers the native attribute, aria-disabled, the classes the POS and the branch module put on
   a switched-off button (disabled, o_disabled, sh_disabled, disabled-mode) and pointer-events:none
   on the button or on one of its wrappers. */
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
/* the search-result filter: three buttons under the search box (\u0627\u0644\u0643\u0644 / \u0623\u0635\u0646\u0627\u0641 \u0641\u064a\u0647\u0627 \u0631\u0635\u064a\u062f / \u0623\u0635\u0646\u0627\u0641
   \u0628\u062f\u0648\u0646 \u0631\u0635\u064a\u062f) that the search tool owns. PgUp only presses them in turn, so the filter, its colour
   and the redraw stay the search tool's own work and nothing is duplicated here. */
function stockRoot(){
 try{return document.getElementById('__posxStock');}catch(e){return null;}
}
function stockMode(){
 try{
  var r=stockRoot();
  if(!r)return null;
  var m=window.__posxStockMode;
  if(m==='in'||m==='out')return m;
  return 'all';
 }catch(e){return null;}
}
function nextStock(){
 try{
  var cur=stockMode();
  if(cur===null)return null;
  var next=cur==='all'?'in':(cur==='in'?'out':'all');
  var bs=stockRoot().querySelectorAll('button'),i;
  for(i=0;i<bs.length;i++){if(bs[i].getAttribute('data-m')===next)return bs[i];}
 }catch(e){}
 return null;
}
/* the POS's own buttons, pressed as they are: the quick sale button (its label is what the screen
   shows, so it is found by that label wherever it sits) and the pay button at the bottom of the sale
   screen (the same one the mouse presses, next to the customer button). */
var QUICK_LABEL='\u0628\u064a\u0639 \u0633\u0631\u064a\u0639';
function seen(el){
 try{
  if(!el)return false;
  if(el.offsetParent!==null)return true;
  var r=el.getBoundingClientRect?el.getBoundingClientRect():null;
  return !!(r&&r.width>0&&r.height>0);
 }catch(e){}
 return false;
}
function quickSaleButton(){
 try{
  var b=document.querySelector('.sh_pos_quick_order_control_button');
  if(seen(b)&&!dead(b))return b;
  var all=document.querySelectorAll('.control-button, button, .button'),i,el,tx;
  for(i=0;i<all.length;i++){
   el=all[i];
   tx=(el.textContent||'').replace(/\s+/g,' ').trim();
   if(tx!==QUICK_LABEL&&!/^quick\s*order$/i.test(tx))continue;
   if(!seen(el)||dead(el))continue;
   return el;
  }
 }catch(e){}
 return null;
}
/* the refund button is the POS's own control button (ProductScreen/ControlButtons/RefundButton):
   it opens the refund screen, nothing else. */
/* the quick sale, pay and refund buttons live on the sale screen only: on any other screen
   (payment, ticket/history, refund list) the key belongs to that screen. */
function offSaleScreen(){
 try{
  return !!(document.querySelector('.ticket-screen')||document.querySelector('.payment-screen')||document.querySelector('.sh_order_screen'));
 }catch(e){return false;}
}
function refundButton(){
 try{
  var all=document.querySelectorAll('.control-button'),i,el,tx;
  for(i=0;i<all.length;i++){
   el=all[i];
   tx=(el.textContent||'').replace(/\s+/g,' ').trim();
   if(!/refund/i.test(tx)&&tx.indexOf('\u0627\u0633\u062a\u0631\u062f\u0627\u062f')<0){
    var ic=el.querySelector('i[aria-label], i[title], i.fa-undo');
    var lab=ic?((ic.getAttribute('aria-label')||'')+' '+(ic.getAttribute('title')||'')+' '+(ic.className||'')):'';
    if(!/refund|undo|\u0627\u0633\u062a\u0631\u062f\u0627\u062f/i.test(lab))continue;
   }
   if(!seen(el)||dead(el))continue;
   return el;
  }
 }catch(e){}
 return null;
}
/* ---------- the Ctrl card ----------
   press Ctrl on the sale screen and every button we have a key for gets the same small dark badge
   the POS's own shortcut module draws, carrying our letter: Q quick sale, P pay, R refund, F1 the
   discount button, F2 the order history button, and on the payment screen one letter per method
   (C/V/I/A/B/N). Ctrl again takes them all off. these are labels only - no key changes, nothing is
   pressed, and Ctrl on its own still does nothing at all here. a button the POS module already
   marks with the same letter is left alone, so nothing is drawn twice. */
var KB_CLS='posx-kb', KB_HOST='posx-kb-host';
var kbOpen=false, kbMarked=[], kbCssDone=false;
function kbCss(){
 if(kbCssDone)return;
 kbCssDone=true;
 try{
  var st=document.createElement('style');
  st.id='posxKbCardCss';
  st.textContent='.posx-kb-host{position:relative !important}'+
   '.posx-kb{position:absolute;top:-7px;right:-7px;z-index:60;min-width:19px;height:19px;padding:0 3px;border-radius:50%;'+
   'background:#1d1d26;color:#fff;font:700 11px/19px system-ui,-apple-system,"Segoe UI",Arial,sans-serif;text-align:center;'+
   'box-shadow:0 0 0 2px rgba(0,0,0,.22);pointer-events:none;direction:ltr;box-sizing:border-box}'+
   '.posx-kb.posx-kb-left{right:auto;left:-7px}';
  (document.head||document.documentElement).appendChild(st);
 }catch(e){}
}
/* what the POS shortcut module already wrote on this button, if it marked it at all */
function kbModuleLetter(el){
 try{
  if(!el.classList.contains('overlay'))return '';
  var h=el.querySelector('.hidden_tags');
  if(h){var t=(h.textContent||'').replace(/\s+/g,'').toUpperCase();if(t)return t;}
  return '-';
 }catch(e){}
 return '';
}
function payLetter(name){
 if(!name)return '';
 if(name.indexOf('cash')===0)return 'C';
 if(name.indexOf('insta')===0&&name.indexOf('insurance')!==0)return 'I';
 if(name.indexOf('insurance')===0)return 'N';
 if(name.indexOf('vodafone')===0)return 'V';
 if(name.indexOf('customer')===0)return 'A';
 if(name.indexOf('bank')===0)return 'B';
 return '';
}
function histButtonEl(){
 try{
  var ic=document.querySelector('.control-button i.fa-history');
  if(ic){var b=ic.closest('a')||ic.closest('.control-button');if(b)return b;}
 }catch(e){}
 return null;
}
function discButtonEl(){
 try{
  var bs=document.querySelectorAll('button.mode-button, .mode-button'),i,tx;
  for(i=0;i<bs.length;i++){
   tx=(bs[i].textContent||'').replace(/\s+/g,' ').toLowerCase();
   if(tx.indexOf('disc')>=0||tx.indexOf('\u062e\u0635\u0645')>=0)return bs[i];
  }
 }catch(e){}
 return null;
}
function kbTargets(){
 var out=[];
 try{
  if(!offSaleScreen()){
   var q=quickSaleButton();if(q)out.push([q,'Q']);
   var p=payButtonEl();if(p)out.push([p,'P']);
   var r=refundButton();if(r)out.push([r,'R']);
   var d=discButtonEl();if(d)out.push([d,'F1']);
   var h=histButtonEl();if(h)out.push([h,'F2']);
  }
  var ps=payButtons(),i,L;
  for(i=0;i<ps.length;i++){L=payLetter(ps[i].name);if(L)out.push([ps[i].el,L]);}
 }catch(e){}
 return out;
}
function kbShow(){
 kbCss();
 var t=kbTargets(),i,el,L,mod,side;
 for(i=0;i<t.length;i++){
  el=t[i][0];L=t[i][1];
  if(!el||!seen(el))continue;
  try{if(el.querySelector('.'+KB_CLS))continue;}catch(e){}
  mod=kbModuleLetter(el);
  if(mod&&mod===L)continue;
  try{
   el.classList.add(KB_HOST);
   var b=document.createElement('span');
   b.className=KB_CLS;
   b.textContent=L;
   /* the corner the POS module does not use: its own badge sits top right, so when it has already
      marked this button ours goes to the other corner instead of landing on top of it. */
   side='';
   if(mod)side='left';
   else{try{side=(getComputedStyle(el).direction||'');}catch(e){}if(side==='rtl')side='left';}
   if(side==='left')b.className=KB_CLS+' posx-kb-left';
   el.appendChild(b);
   kbMarked.push([el,b]);
  }catch(e){}
 }
 kbOpen=true;
}
function kbHide(){
 var i,el,b;
 for(i=0;i<kbMarked.length;i++){
  try{
   el=kbMarked[i][0];b=kbMarked[i][1];
   if(b&&b.parentNode)b.parentNode.removeChild(b);
   if(el&&!el.querySelector('.'+KB_CLS))el.classList.remove(KB_HOST);
  }catch(e){}
 }
 kbMarked=[];
 kbOpen=false;
}
function payButtonEl(){
 try{
  var b=document.querySelector('.actionpad .button.pay')||document.querySelector('.button.pay.validation')||document.querySelector('button.button.pay');
  return (seen(b)&&!dead(b))?b:null;
 }catch(e){return null;}
}
/* payment methods on the payment screen. the names are the ones the POS shows: Cash-Oscar,
   Cash-Matafy and Cash-Suzan are three different cash methods, one per branch, so C takes whichever
   cash method is on this screen instead of matching a name. */
var PAYKEY={KeyC:'cash',KeyV:'vodafone',KeyI:'insta',KeyA:'customer',KeyB:'bank',KeyN:'insurance'};
function payScreen(){
 try{
  var s=document.querySelector('.payment-screen');
  if(!s)return null;
  if(s.classList&&s.classList.contains('oe_hidden'))return null;
  var m=s.querySelector('.paymentmethods');
  if(!m)return null;
  return m;
 }catch(e){return null;}
}
function payButtons(){
 try{
  var root=payScreen();
  if(!root)return [];
  var bs=root.querySelectorAll('.button.paymentmethod'),out=[],i,n,tx;
  for(i=0;i<bs.length;i++){
   n=bs[i].querySelector('.payment-name')||bs[i];
   tx=(n.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
   out.push({el:bs[i],name:tx});
  }
  return out;
 }catch(e){return [];}
}
function payPick(code){
 try{
  var want=PAYKEY[code];
  if(!want)return null;
  var bs=payButtons(),i,nm;
  for(i=0;i<bs.length;i++){
   if(dead(bs[i].el))continue;
   nm=bs[i].name;
   if(!nm)continue;
   if(want==='cash'){if(nm.indexOf('cash')===0)return bs[i].el;}
   else if(want==='insta'){if(nm.indexOf('insta')===0&&nm.indexOf('insurance')!==0)return bs[i].el;}
   else if(nm.indexOf(want)===0)return bs[i].el;
  }
 }catch(e){}
 return null;
}
/* the closing screen can be opened by Esc, by the mouse or by the POS itself: watch for it and
   put the cursor in the counted-cash box whichever way it came. */
try{
 if(window.MutationObserver){
  var mo=new MutationObserver(function(){try{checkClosingFocus();}catch(e){}});
  mo.observe(document.body,{childList:true,subtree:true});
 }
}catch(e){}
try{if(window.setInterval)window.setInterval(function(){try{checkClosingFocus();}catch(e){}},250);}catch(e){}
window.__posxClosingFocus=checkClosingFocus;
/* what counts as typing an amount on the payment screen: a digit, a sign, a decimal point or a
   backspace, pressed while that screen is up and no popup covers it. picking a payment line with
   the mouse ends the entry too, exactly as the POS does. */
try{document.addEventListener('keydown',function(ev){
 try{
  if(!on())return;
  var sc=paymentScreenEl();
  if(!sc){payTyped=false;return;}
  if(popupOpen())return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(!PAYENTRY[ev.code])return;
  var t=ev.target;
  if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
  payTyped=true;
 }catch(e){}
},true);}catch(e){}
try{document.addEventListener('click',function(ev){
 try{
  var t=ev&&ev.target;
  while(t&&t!==document){
   if(t.classList&&t.classList.contains('paymentline')){payTyped=false;return;}
   t=t.parentNode;
  }
 }catch(e){}
},true);}catch(e){}
window.addEventListener('keydown',function(ev){
 try{
  KDIAG.press++;
  KDIAG.last=ev.code||'';
  if(ev.code==='Enter'||ev.code==='NumpadEnter'){KDIAG.enter++;KDIAG.why='seen';}
  kdiag(false);
  if(!on()){
   var c=ev.code||'';
   if(c==='Enter'||c==='NumpadEnter'){KDIAG.why='switch off';kdiag(true);}
   if(c!=='F1'&&c!=='F2'&&c!=='KeyP')return;
   /* a box keeps every key it gets, switched on or off: F1/F2/P typed into a box are the box's */
   if(typing())return;
   /* the switch is off: the key is swallowed here, before any handler of the group runs. the
      key still does whatever Odoo itself does with it, as if the tool were not there. */
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   return;
  }
  /* the payment methods: one letter each, pressed as the method's own button, exactly what a hand
     on the screen does. the letter only picks the method; Enter is left alone, so it still confirms
     the payment the way the POS does. a letter types nothing, so nothing is written anywhere, and
     it does nothing while a box has the cursor or a popup is open. */
  /* Q is the quick sale button: it completes the sale, so it is never fired while the cashier is
     typing (the search box included), while a popup is open, or off the sale screen. */
  if(ev.code==='KeyQ'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   if(typing()||popupOpen()||offSaleScreen())return;
   var qb=quickSaleButton();
   if(!qb)return;
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   press(qb);
   return;
  }
  /* R is the refund control button: it opens the refund screen, exactly like the mouse. */
  if(ev.code==='KeyR'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   if(typing()||popupOpen()||offSaleScreen())return;
   var rb=refundButton();
   if(!rb)return;
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   press(rb);
   return;
  }
  /* P is the pay button at the bottom of the sale screen: it only opens the payment screen, exactly
     like the mouse. on the order-history screen P belongs to that screen and is left alone. */
  if(ev.code==='KeyP'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   /* a box's own typing is never touched: the letter goes in the box and nothing else happens */
   if(typing())return;
   if(document.querySelector('.sh_order_screen'))return;
   if(popupOpen())return;
   var pb2=payButtonEl();
   if(!pb2)return;
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   press(pb2);
   return;
  }
  /* End is the closing screen's Close Session, and nothing anywhere else. */
  if(ev.code==='End'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   var csb=closeSessionButton();
   if(!csb)return;
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   press(csb);
   return;
  }
  if(PAYKEY[ev.code]){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   if(popupOpen())return;
   var pa=document.activeElement;
   if(pa&&(pa.tagName==='INPUT'||pa.tagName==='TEXTAREA'||pa.isContentEditable))return;
   var pb=payPick(ev.code);
   if(!pb)return;
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   press(pb);
   return;
  }
  /* Esc presses \u0625\u0647\u0645\u0627\u0644 on \u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628. it works on that screen only: on the cashier screen there is
     no order list, so Esc does nothing and stays the POS's own key. a popup or a typing box keeps
     its own Esc, and so does every modified press. the button only closes the screen
     (back(){this.trigger("close-temp-screen")}) - it cancels no order and changes nothing. */
  if(ev.code==='Escape'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   /* the discount popup: Esc is its Cancel, and the value box does not take it away. */
   var dc=discountCancel();
   if(dc){
    ev.preventDefault();
    ev.stopPropagation();
    try{ev.stopImmediatePropagation();}catch(e){}
    press(dc);
    return;
   }
   /* the closing screen: Esc is its own Discard, and it goes back to the till. it is checked
      before the typing guard because the cursor sits in the counted-cash box there. */
   var dsc=discardSessionButton();
   if(dsc){
    ev.preventDefault();
    ev.stopPropagation();
    try{ev.stopImmediatePropagation();}catch(e){}
    press(dsc);
    return;
   }
   if(popupOpen())return;
   /* the payment screen's amount entry: while an amount is being typed, Esc leaves the entry only.
      the amount stays on the line exactly as typed, nothing goes back, and nothing is paid. */
   if(payTyped&&paymentScreenEl()){
    ev.preventDefault();
    ev.stopPropagation();
    try{ev.stopImmediatePropagation();}catch(e){}
    payTyped=false;
    var pl=paymentLineUnderAmount();
    if(pl)press(pl);
    return;
   }
   payTyped=false;
   /* the payment screen and the refund screen: Esc is their own \u0627\u0644\u0639\u0648\u062f\u0629 button, the same click the
      mouse makes, and it works wherever the cursor is - in the search box, in an amount box or on
      the screen itself. a popup on those screens keeps its own Esc (it is above this line), and
      nothing is paid, cancelled or refunded here. */
   var pback=paymentBack();
   if(pback){
    ev.preventDefault();
    ev.stopPropagation();
    try{ev.stopImmediatePropagation();}catch(e){}
    press(pback);
    return;
   }
   /* the refund screen: Esc is its own \u0627\u0644\u0639\u0648\u062f\u0629 button. */
   var tb=ticketBack();
   if(tb){
    ev.preventDefault();
    ev.stopPropagation();
    try{ev.stopImmediatePropagation();}catch(e){}
    press(tb);
    return;
   }
   /* \u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628: Esc is its own \u0625\u0647\u0645\u0627\u0644, wherever the cursor is on that screen. */
   var db=discardButton();
   if(db){
    ev.preventDefault();
    ev.stopPropagation();
    try{ev.stopImmediatePropagation();}catch(e){}
    try{db.click();}catch(e){}
    return;
   }
   /* the sale screen: Esc is the header's own Close button. it only opens the closing screen -
      nothing is closed and nothing is confirmed here. every other screen has already taken its
      own Esc above, and a screen that is not the till is never left through this button. a box on
      the till keeps its own Esc, so typing in the search box never opens the closing screen. */
   if(offSaleScreen())return;
   var hb=closeHeaderButton();
   if(!hb)return;
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   press(hb);
   return;
  }
  /* PgUp cycles the search-result filter: all -> in stock -> out of stock -> all. it types no
     character, so it works wherever the cursor is - in the search box or in the cart - and the
     typing goes on afterwards untouched. it does nothing while a popup is open or when the filter
     is not on the screen (so it is the cashier screen only). a modified press is left alone. */
  if(ev.code==='PageUp'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   if(popupOpen())return;
   var nb=nextStock();
   if(!nb)return;
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   try{nb.click();}catch(e){}
   /* the filter button must not keep the cursor: from there Tab fell through to the browser and
      landed in the search box with its text selected, so the cashier could not walk down to the
      results. the cursor goes back to the search box at the end of what is typed, with nothing
      selected - and only when it was on the filter bar or nowhere, so a cursor in the cart or in
      a popup is left exactly where it is. */
   setTimeout(function(){
    try{
     var a=document.activeElement;
     var bar=document.getElementById('__posxStock');
     var mine=!a||a===document.body||a===document.documentElement||(bar&&bar.contains&&bar.contains(a));
     if(!mine)return;
     var s=document.querySelector('.products-widget-control .pos-search-bar input')||document.querySelector('.pos-search-bar input');
     if(!s||!s.focus)return;
     s.focus();
     var n=(s.value||'').length;
     try{s.setSelectionRange(n,n);}catch(e){}
    }catch(e){}
   },0);
   return;
  }
  /* Enter in the discount popup: the POS applies the discount itself, so the key is left alone; once
     the popup is gone the cursor is put on the cart and held there, instead of going back to the
     search box. nothing is applied, cancelled or changed by this file. */
  if((ev.code==='Enter'||ev.code==='NumpadEnter')&&discountPopup()){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   KDIAG.why='discount';kdiag(true);
   setTimeout(function(){try{if(!discountPopup()){cartFocus();holdCart(900);}}catch(e){}},80);
   setTimeout(function(){try{if(!discountPopup())cartFocus();}catch(e){}},400);
   return;
  }
  /* Enter in the password popup presses its Ok, and only when there is something in the box.
     the topmost popup is the one meant, and the box being empty leaves Enter alone. */
  if(ev.code==='Enter'||ev.code==='NumpadEnter'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   var pp=pinPopup();
   if(pp){
    if(!pinValue(pp)){KDIAG.why='pin empty';kdiag(true);return;}
    var pok=pinOk(pp);
    if(!pok){KDIAG.why='pin no-ok';kdiag(true);return;}
    KDIAG.why='pin ok';kdiag(true);
    ev.preventDefault();
    ev.stopPropagation();
    try{ev.stopImmediatePropagation();}catch(e){}
    press(pok);
    return;
   }
  }
  /* the cashier list: Tab walks the names and the name being walked is shown as chosen,
     Enter presses the chosen name. only while that list is open. */
  /* 2.14.103: the cashier names walk with ArrowDown and ArrowUp as well as Tab. the walk is the
     same one Tab uses, so the name being walked is shown as chosen, the list scrolls to keep it
     on the screen, and Enter presses it exactly as it does after a Tab. a modified press is left
     alone, and nothing here acts unless that list is the popup that is open. */
  /* 2.14.261, rule 10: the cashier list's arrows belong to the screen. Its own scroll_cashier walks
     the `.selected` class, and this branch used to move the mark itself and then swallow the key,
     which is exactly why Down and Up did nothing on his screen. When the newer module is loaded the
     key is left alone; if that module is missing this behaves as before. */
  if(!window.__pxCashierOwn&&(ev.code==='ArrowDown'||ev.code==='ArrowUp')&&cashierPopup()){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   if(!cashierMove(ev.code==='ArrowUp'?-1:1))return;
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   return;
  }
  if(ev.code==='Tab'&&cashierPopup()){
   if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
   if(!cashierMove(ev.shiftKey?-1:1))return;
   dbg('cashier tab: items '+cashierItems().length+' hl '+cashierHl());
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   return;
  }
  if((ev.code==='Enter'||ev.code==='NumpadEnter')&&cashierPopup()){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   KDIAG.why='list';kdiag(true);
   var ci=cashierItems(),k;
   for(k=0;k<ci.length;k++){
    if(ci[k].classList.contains('posx-cashier-hl')){
     ev.preventDefault();
     ev.stopPropagation();
     try{ev.stopImmediatePropagation();}catch(e){}
     KDIAG.why='list pick';kdiag(true);
     press(ci[k]);
     return;
    }
   }
   KDIAG.why='list no-hl';kdiag(true);
   return;
  }
  /* Enter on the login screen itself opens the cashier list, so the whole way in is keyboard. */
  if(ev.code==='Enter'||ev.code==='NumpadEnter'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   var ls=loginScreen();
   if(!ls){diagSay('no-screen');return;}
   if(anyPopup()){diagSay('popup');dbg('login enter: screen yes, popup in the way');return;}
   var lb=cashierButton();
   dbg('login enter: screen yes, button '+(lb?'found':'missing'));
   if(!lb){diagSay('no-button');return;}
   diagSay('clicked');
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   press(lb);
   return;
  }
  /* 2.15.2: inside the discount popup Right takes the percentage and Left takes the fixed amount.
     the popup is the till's own: two radios (discount_percentage_radio / discount_fixed_radio) and the
     value box. the radio's own label is pressed, so the till's handler runs exactly as it does on a
     click, and the cursor is put back in the value box. */
  if((ev.code==='ArrowRight'||ev.code==='ArrowLeft')&&document.querySelector('input.sh_discount_value')){
   var _pr=document.getElementById('discount_percentage_radio'),_fr=document.getElementById('discount_fixed_radio');
   var _want=(ev.code==='ArrowRight')?_pr:_fr;
   if(_want){
    ev.preventDefault(); ev.stopPropagation(); try{ev.stopImmediatePropagation();}catch(e){}
    try{ var _lb=_want.closest('label')||_want; press(_lb); }catch(e){}
    try{ var _vi=document.querySelector('input.sh_discount_value'); if(_vi){ _vi.focus(); } }catch(e){}
    return;
   }
  }
  /* 2.15.2: F1 opens the discount. measured 14 Dec on the full set: the page received F1 (capture
     listener counted it) and nothing anywhere handled it - F2, handled a few lines below, opened the
     order history in the same run, so the key was delivered and simply had no owner. F1 presses the
     till's own discount key the way the mouse does, and if that only arms the keypad it presses the
     global-discount button too, then puts the cursor inside the discount value box. */
  if(ev.code==='F1'){
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   if(popupOpen()||histOpen())return;
   var _d=discButtonEl();
   if(_d){ ev.preventDefault(); ev.stopPropagation(); try{ev.stopImmediatePropagation();}catch(e){} press(_d); }
   setTimeout(function(){
    try{
     var _i=document.querySelector('input.sh_discount_value');
     if(!_i){
      var _bs=document.querySelectorAll('button,.button,[role=button],div'),_g=null,_k;
      for(_k=0;_k<_bs.length;_k++){ var _r=_bs[_k].getBoundingClientRect(); if(_r.width<30||_r.height<15) continue;
       var _t=String(_bs[_k].innerText||'').replace(/\s+/g,' ').trim(); if(_t.indexOf('\u0627\u0644\u062e\u0635\u0645 \u0627\u0644\u0639\u0627\u0644\u0645\u064a')>=0&&_t.length<26){ _g=_bs[_k]; break; } }
      if(_g) press(_g);
      setTimeout(function(){ try{ var _j=document.querySelector('input.sh_discount_value'); if(_j){ _j.focus(); if(_j.select)_j.select(); } }catch(e){} },250);
     } else { _i.focus(); if(_i.select)_i.select(); }
    }catch(e){}
   },250);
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
/* Ctrl on its own: the badges on, Ctrl again off. nothing is pressed and no event is touched, so
   the POS and its own shortcut module keep behaving exactly as they do without us. */
window.addEventListener('keyup',function(ev){
 try{
  if((ev.key||'')!=='Control'&&ev.code!=='ControlLeft'&&ev.code!=='ControlRight')return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
  if(!on())return;
  if(kbOpen)kbHide();else kbShow();
 }catch(e){}
},true);
window.__posxKeys={on:on,kb:{show:kbShow,hide:kbHide,open:function(){return kbOpen;},letters:function(){return kbTargets().map(function(x){return x[1];});}},stock:function(){var b=nextStock();if(b){b.click();return true;}return false;},cashierTab:function(d){return cashierMove(d||1);},cashierPick:function(){var it=cashierItems(),i;for(i=0;i<it.length;i++){if(it[i].classList.contains('posx-cashier-hl')){press(it[i]);return true;}}return false;},pinOk:function(){var p=pinPopup();if(!p||!pinValue(p))return false;var b=pinOk(p);return b?press(b):false;}};
}());

/* ---- caret (one block of this file) ---- */
try{
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the point of sale opens with no cursor in the product search box, and it stays that way until the
   cashier puts it there himself: clicking the box, tabbing into it, or typing in it. the POS marks
   that box autofocus, so the browser hands it the caret every time the widget is drawn - this guard
   takes it back every time, not only in the first seconds after the screen opens. because the box
   has no caret, a scanned code is caught on the way in and handed to the POS's own search box
   exactly as a hand scan would: the code goes in, the search runs, and the POS adds the product.
   nothing else on the sale screen changes: typing in a box is that box's own, and every shortcut
   keeps its work. */
(function(){
'use strict';
if(window.__posxPosFocusGuard2)return;window.__posxPosFocusGuard2=1;try{window.__posxPosFocus=1;}catch(e){}
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys';
var SCANGAP=140,GESTUREMS=800,TICK=150;
var FATTR='data-posx-focus',FKEY='posx-focus';
function keysOn(){
 try{var a=H.getAttribute(A);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(K);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
/* the caret guard has its own switch ("\u0645\u0624\u0634\u0631 \u0627\u0644\u0628\u062d\u062b" in the panel). off = the system's own
   behaviour, nothing taken and nothing patched. */
function focusOn(){
 try{var a=H.getAttribute(FATTR);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(FKEY);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
function on(){return keysOn()&&focusOn();}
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
/* the sale screen: the POS's own product screen, and nothing else. the ticket screens carry a
   search bar too and are left to their own file. */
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
function insideTicket(el){
 try{return !!(el&&el.closest&&(el.closest('.ticket-screen')||el.closest('.sh_order_screen')));}catch(e){}
 return false;
}
/* the product search box of the sale screen. the left pane has a search box of its own, so the
   products widget is asked for its box first. */
function box(){
 try{
  var b=null,sc=screen();
  if(sc){
   b=sc.querySelector('.products-widget-control .rightpane-header input')
    ||sc.querySelector('.products-widget-control .pos-search-bar input')
    ||sc.querySelector('.products-widget .rightpane-header input')
    ||sc.querySelector('.products-widget .pos-search-bar input')
    ||sc.querySelector('.rightpane-header input')
    ||sc.querySelector('.search-box input')
    ||sc.querySelector('.pos-search-bar input');
  }
  if(!b){
   b=document.querySelector('.products-widget-control .rightpane-header input')
    ||document.querySelector('.products-widget-control .pos-search-bar input');
   if(b&&insideTicket(b))b=null;
  }
  if(!b||!shown(b))return null;
  return b;
 }catch(e){}
 return null;
}
function typing(el){
 try{
  if(!el)return false;
  var t=String(el.tagName||'').toUpperCase();
  if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return true;
  if(el.isContentEditable)return true;
 }catch(e){}
 return false;
}
function popupOpen(){
 try{
  if(document.querySelector('.modal-dialog'))return true;
  if(document.querySelector('.popup'))return true;
  if(document.querySelector('.bi-popup'))return true;
 }catch(e){}
 return false;
}

/* ---------- 1. the caret is the cashier's, never the screen's ---------- */
var gestureAt=0,hisBox=false,hisEl=null,gestureNear=false;
/* a gesture only excuses the focus when it was aimed at the box or at the header it sits in.
   a click on the session card or the login button is not the cashier asking for the search box. */
function nearBox(el){
 try{
  if(!el)return false;
  if(isBox(el))return true;
  if(el.closest&&el.closest('.rightpane-header,.search-bar-container,.customer-search-box-container'))return true;
 }catch(e){}
 return false;
}
function gesture(el){try{gestureAt=Date.now();gestureNear=nearBox(el);}catch(e){}}
function fresh(){try{return gestureNear&&(Date.now()-gestureAt<GESTUREMS);}catch(e){return false;}}
function isBox(el){
 try{var b=box();return !!(b&&el&&(el===b||(b.contains&&b.contains(el))));}catch(e){}
 return false;
}
/* a click or a tap anywhere is the cashier at work; the POS focuses the box itself after some of
   those (picking a customer, the search icon), and that focus is his. */
function clicked(ev){
 try{
  if(!ev)return;
  gesture(ev.target);
  if(isBox(ev.target)){hisBox=true;hisEl=ev.target;}
 }catch(e){}
}
document.addEventListener('pointerdown',clicked,true);
document.addEventListener('mousedown',clicked,true);
document.addEventListener('touchstart',clicked,true);
/* keys: a key typed on the page itself (a quantity, a scanned code) never asks for the search box,
   so it never counts. Tab, Enter, the arrows and the POS's own function-key shortcuts do. */
function printable(ev){
 try{
  var k=ev&&ev.key;
  if(!k||k.length!==1)return false;
  if(k===' ')return false;
  return true;
 }catch(e){return false;}
}
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(isBox(ev.target)||isBox(document.activeElement)){hisBox=true;hisEl=box();gesture(ev.target);return;}
  if(printable(ev))return;
  gesture(ev.target);
 }catch(e){}
},true);
document.addEventListener('focusout',function(ev){
 try{var b=box();if(b&&ev&&ev.target===b){hisBox=false;hisEl=null;}}catch(e){}
},true);
/* the box carries autofocus, and a patched focus keeps the POS's own calls honest: it only takes
   the caret when the cashier has just asked for it. */
function harden(b){
 try{
  if(b.getAttribute&&b.getAttribute('autofocus')!==null){b.removeAttribute('autofocus');b.autofocus=false;}
 }catch(e){}
 try{
  if(!b.__posxFocusGuard){
   b.__posxFocusGuard=1;
   var orig=b.focus;
   b.focus=function(){
    try{
     if(!on())return orig.apply(b,arguments);
     if(hisBox||fresh())return orig.apply(b,arguments);
     return;
    }catch(e){return orig.apply(b,arguments);}
   };
  }
 }catch(e){}
}
function guard(){
 try{
  if(!on())return;
  var b=box();
  if(!b)return;
  harden(b);
  /* a re-drawn box is a fresh entry: the caret is the screen's again unless the cashier just
     clicked this very box. without this one excused focus kept the caret in the box forever. */
  if(b!==hisEl){hisEl=b;if(!fresh())hisBox=false;}
  if(document.activeElement!==b)return;
  if(hisBox)return;
  if(fresh()){hisBox=true;return;}
  try{b.blur();}catch(e){}
  try{if(b.setSelectionRange)b.setSelectionRange(0,0);}catch(e){}
 }catch(e){}
}
document.addEventListener('focusin',function(ev){
 try{var b=box();if(b&&ev&&ev.target===b)guard();}catch(e){}
},true);
try{setInterval(guard,TICK);}catch(e){}
try{
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',guard);
 else guard();
}catch(e){}

/* 2.14.83: the Backspace gesture that pulled the caret into the search box is gone. the cashier
   asked for it to be removed: the add cycle he uses every day (type, Tab, Enter, type the
   quantity, Tab) must stay exactly as the till does it on its own. */
/* the caret guard above refuses a focus the screen did not ask for, so a file that needs the
   caret in the search box (the add cycle, after the quantity) asks for it the same way the
   cashier's own gesture does: mark it as the cashier's, then focus. */
window.__posxFocusSearch=function(){
 try{
  var b=box();if(!b)return false;
  hisBox=true;hisEl=b;gesture(b);
  try{b.focus();}catch(e){}
  try{if(b.select)b.select();else if(b.setSelectionRange)b.setSelectionRange(0,String(b.value||'').length);}catch(e){}
  return document.activeElement===b;
 }catch(e){return false;}
};
/* 2.14.86: Backspace puts the caret back in the search box, and only in the one case the cashier
   asked for: the cart holds nothing and the caret is not already in a box. with a line on the
   cart Backspace stays the box's own key and nothing is taken from it. the focus is asked for
   through the same gesture path the add cycle uses (__posxFocusSearch), so the caret guard above
   lets it through and the Tab cycle keeps working exactly as it does now. */
function posNow(){
 try{
  var dbg=window.odoo&&window.odoo.__WOWL_DEBUG__,root=dbg&&dbg.root,found=null;
  if(root&&root.__owl__){
   var seen=0;
   (function walk(f,d){
    if(!f||found||d>60||seen>4000)return;
    seen++;
    var c=f.component,p=c&&c.env&&c.env.pos;
    if(p&&p.get_order){found=p;return;}
    var ch=f.children||{};
    for(var k in ch)walk(ch[k],d+1);
   })(root.__owl__,0);
  }
  return found;
 }catch(e){}
 return null;
}
function popupUp(){
 try{
  var d=document.querySelectorAll('.modal-dialog,.popup,.popup-selection'),i,el;
  for(i=0;i<d.length;i++){
   el=d[i];
   if(el.classList&&el.classList.contains('oe_hidden'))continue;
   if(el.getBoundingClientRect&&el.getBoundingClientRect().width>0)return true;
  }
 }catch(e){}
 return false;
}
function cartEmpty(){
 try{
  var p=posNow();if(!p)return false;
  var o=p.get_order&&p.get_order();
  if(!o)return true;
  var ls=o.get_orderlines?o.get_orderlines():null;
  return !!ls&&ls.length===0;
 }catch(e){}
 return false;
}
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(ev.key!=='Backspace'&&ev.code!=='Backspace')return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(!on())return;
  if(popupUp())return;
  var b=box();if(!b)return;
  if(typing(ev.target)||typing(document.activeElement))return;
  if(!cartEmpty())return;
  if(!window.__posxFocusSearch())return;
  ev.preventDefault();ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
 }catch(e){}
},true);
/* ---------- 2. a scanned code still reaches the cart with no cursor in the box ---------- */
function productByBarcode(code){
 try{
  var dbg=window.odoo&&window.odoo.__WOWL_DEBUG__,root=dbg&&dbg.root;
  var db=null;
  if(root&&root.__owl__){
   var seen=0;
   (function walk(f,d){
    if(!f||db||d>60||seen>4000)return;
    seen++;
    var c=f.component;
    var p=c&&c.env&&c.env.pos;
    if(p&&p.db){db=p.db;return;}
    var ch=f.children||{};
    for(var k in ch)walk(ch[k],d+1);
   })(root.__owl__,0);
  }
  if(!db)return null;
  if(db.product_by_barcode&&db.product_by_barcode[code])return db.product_by_barcode[code];
  if(db.get_product_by_barcode)return db.get_product_by_barcode(code)||null;
 }catch(e){}
 return null;
}
function setBoxValue(b,v){
 try{
  var d=Object.getOwnPropertyDescriptor(window.HTMLInputElement&&HTMLInputElement.prototype,'value');
  if(d&&d.set)d.set.call(b,v);else b.value=v;
 }catch(e){try{b.value=v;}catch(e2){}}
}
function keyup(b,key,code,keyCode){
 try{
  var ev=null;
  try{ev=new KeyboardEvent('keyup',{key:key,code:code,keyCode:keyCode,which:keyCode,bubbles:true,cancelable:true});}catch(e){ev=null;}
  if(!ev){try{ev=document.createEvent('KeyboardEvent');ev.initKeyboardEvent('keyup',true,true,window,key,keyCode);}catch(e2){ev=null;}}
  if(ev)b.dispatchEvent(ev);
 }catch(e){}
}
/* the code goes into the POS's own search box, its search runs, and its Enter adds the product -
   the same three steps a hand scan does when the box has the caret. */
function scan(code){
 try{
  var b=box();if(!b)return false;
  setBoxValue(b,code);
  try{b.dispatchEvent(new Event('input',{bubbles:true}));}catch(e){}
  keyup(b,'Process','KeyX',88);
  keyup(b,'Enter','Enter',13);
  return true;
 }catch(e){}
 return false;
}
var sbuf='',slast=0,scanAt=0;
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(!on())return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(!screen())return;
  if(popupOpen())return;
  var k=ev.key;
  if(!k||k.length!==1)return;
  if(typing(ev.target))return;
  if(typing(document.activeElement))return;
  var t=Date.now();
  if(t-slast>SCANGAP)sbuf='';
  slast=t;
  sbuf+=k;
  if(sbuf.length<3)return;
  if(!productByBarcode(sbuf))return;
  var code=sbuf;
  sbuf='';
  if(!scan(code))return;
  scanAt=Date.now();
 }catch(e){}
},true);
/* the Enter the reader sends at the end of the code belongs to the code it just sent. */
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(ev.code!=='Enter'&&ev.code!=='NumpadEnter'&&ev.key!=='Enter')return;
  if(!scanAt)return;
  if(Date.now()-scanAt>400){scanAt=0;return;}
  scanAt=0;
  if(!on())return;
  if(!screen())return;
  ev.preventDefault();
  ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
 }catch(e){}
},true);

window.__posxPosFocusApi={on:on,box:box,screen:screen,scan:scan,barcode:productByBarcode,guard:guard,his:function(){return hisBox;}};
}());
}catch(e){try{window.__posxErr=String((window.__posxErr?window.__posxErr+' | ':'')+'caret: '+e);}catch(_){}}
/* ---- listtop (one block of this file) ---- */
try{
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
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
if(window.__posxPosScrollGuard2)return;window.__posxPosScrollGuard2=1;try{window.__posxPosScroll=1;}catch(e){}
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
  var b=sc.querySelector('.products-widget-control .rightpane-header input')
   ||sc.querySelector('.products-widget-control .pos-search-bar input')
   ||sc.querySelector('.products-widget .rightpane-header input')
   ||sc.querySelector('.products-widget .pos-search-bar input')
   ||sc.querySelector('.rightpane-header input')
   ||sc.querySelector('.search-box input')
   ||sc.querySelector('.pos-search-bar input');
  if(!b||!shown(b))return null;
  return b;
 }catch(e){return null;}
}
/* the list containers, then whatever the theme gave the overflow. */
function toTop(){
 /* 2.14.201: no list resets. */
 if(1)return false;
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
   /* 2.14.195: the list itself only. zeroing every ancestor up to the screen took the cart's own
      scroll with it, which is the items list and the cart moving together under his hand. */
   break;
  }
  return true;
 }catch(e){}
 return false;
}
/* the strong reset used after a filter switch: every scrolled element inside the products widget,
   and every scrolled ancestor of it up to the sale screen. the cart's own pane is left alone. */
function zeroAll(){
 /* 2.14.201: no mass scroll resets. */
 if(1)return 0;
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
/* anything that scrolls the products list right after a switch (the tool putting the old row back
   in view, a late redraw) is undone for a moment, so the list really ends on the first row. */
var topGuardUntil=0;
function guardTop(){
 /* 2.14.201: the scroll guard is gone with the resets. */
 if(1)return;
 try{
  if(!on())return;
  if(Date.now()>topGuardUntil)return;
  var sc=screen();if(!sc)return;
  /* measured on the till: the list the cashier actually scrolls is .product-list-container.
     the inner .product-list is a theme list that stays at 0, so guarding only that one let the
     tool put the old row back. both are put back to the first row here. */
  var cs=sc.querySelectorAll('.product-list-container'),i;
  for(i=0;i<cs.length;i++){try{if(cs[i].scrollTop){cs[i].scrollTop=0;}}catch(e){}}
  var l=sc.querySelector('.product-list');
  if(l&&l.scrollTop){l.scrollTop=0;}
 }catch(e){}
}
/* 2.14.197: a scroll that starts outside the products list must never touch it. this listener used
   to fire on every scroll on the page, so wheeling the cart inside the five seconds after a filter
   switch slammed the list back to its first row under his hand, which reads as both panes moving. */
function inProductsList(t){
 try{
  if(!t||!t.closest)return false;
  return !!(t.closest('.products-widget')||t.closest('.products-widget-control')||t.closest('.product-list-container')||t.closest('.product-list'));
 }catch(e){return false;}
}
document.addEventListener('scroll',function(ev){
 if(!inProductsList(ev&&ev.target))return;
 guardTop();
},true);
function afterFilter(){
 try{
  if(!on())return;
  var sc=screen();
  if(!sc)return;
  topGuardUntil=Date.now()+5000;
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
     FTM.push(setTimeout(function(){try{if(FOBS&&FOBS.disconnect)FOBS.disconnect();FOBS=null;}catch(e){}},2500));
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
  while(n&&d<6&&n!==document.body){
   if(n.id==='__posxStock')return n;
   if(n.getAttribute&&n.getAttribute('data-m'))return n;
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
  setTimeout(afterFilter,160);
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
}catch(e){try{window.__posxErr=String((window.__posxErr?window.__posxErr+' | ':'')+'listtop: '+e);}catch(_){}}
/* ---- diff (one block of this file) ---- */
try{
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the payments-difference popup that comes after End closes the session: "Payments Difference - do
   you want to accept payments difference and post a profit/loss journal entry?" with its two
   buttons. while that popup is up, Enter presses its own confirm button (\u0645\u0648\u0627\u0641\u0642) and Esc presses its
   own cancel button (\u0625\u0644\u063a\u0627\u0621), both as a real mouse press on the button itself - nothing is called
   behind the POS's back. it is that popup only: any other popup, any other screen, a modified press
   and a box the cashier is typing in keep their own Enter and Esc, and while the popup is up the
   press is not passed on to the keys that belong to the closing screen. */
(function(){
'use strict';
if(window.__posxDiffGuard2)return;window.__posxDiffGuard2=1;try{window.__posxDiff=1;}catch(e){}
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys';
function on(){
 try{var a=H.getAttribute(A);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(K);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
function visible(el){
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
function flat(el){
 try{return String((el&&el.textContent)||'').replace(/\s+/g,' ').trim();}catch(e){}
 return '';
}
/* the popup is the POS's own ConfirmPopup: .popup-confirm with a title and a body. it is recognised
   by what it says, in either language, and only when both halves say it - the same component is used
   for other confirmations and those keep their own keys. */
var TITLES=['\u0641\u0631\u0642 \u0627\u0644\u062f\u0641\u0639','\u0641\u0631\u0642 \u0627\u0644\u0645\u062f\u0641\u0648\u0639\u0627\u062a','payments difference','payment difference'];
var BODIES=['\u062f\u0641\u062a\u0631 \u064a\u0648\u0645\u064a\u0629','\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629','journal entr','profit/loss','\u0627\u0644\u0623\u0631\u0628\u0627\u062d','\u0627\u0644\u062e\u0633\u0627\u0626\u0631','\u0627\u0644\u0627\u0631\u0628\u0627\u062d','\u0627\u0644\u062e\u0633\u0627\u0626\u0631'];
function has(list,txt){
 var i,l=String(txt||'').toLowerCase();
 for(i=0;i<list.length;i++){if(l.indexOf(String(list[i]).toLowerCase())>=0)return true;}
 return false;
}
function popup(){
 try{
  var all=document.querySelectorAll('.popup-confirm'),i,p,t,b;
  for(i=0;i<all.length;i++){
   p=all[i];
   if(!visible(p))continue;
   t=flat(p.querySelector('.title')||p);
   b=flat(p.querySelector('.body')||p);
   if(has(TITLES,t)&&has(BODIES,b))return p;
  }
 }catch(e){}
 return null;
}
function button(p,which){
 try{
  return p.querySelector('.footer .button.'+which)||p.querySelector('.button.'+which);
 }catch(e){}
 return null;
}
/* a real press: the same three events the mouse sends on the button itself. */
function press(el){
 try{
  if(!el)return false;
  el.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true,view:window}));
  el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,cancelable:true,view:window}));
  el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));
  return true;
 }catch(e){}
 try{el.click();return true;}catch(e){}
 return false;
}
var lastAt=0;
function go(which,ev){
 try{
  var p=popup();
  if(!p)return false;
  var b=button(p,which);
  if(!b)return false;
  if(Date.now()-lastAt<400)return true;
  lastAt=Date.now();
  if(ev&&ev.preventDefault){ev.preventDefault();}
  if(ev&&ev.stopPropagation){ev.stopPropagation();}
  if(ev&&ev.stopImmediatePropagation){ev.stopImmediatePropagation();}
  press(b);
  return true;
 }catch(e){}
 return false;
}
/* the popup's keys are taken before anything else on the page: while it is up, Enter and Esc belong
   to it and to nothing else. */
window.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
  var k=ev.key,code=ev.code;
  var isEnter=(code==='Enter'||code==='NumpadEnter'||k==='Enter');
  var isEsc=(code==='Escape'||k==='Escape'||k==='Esc');
  if(!isEnter&&!isEsc)return;
  if(!on())return;
  if(!popup())return;
  var t=ev.target;
  if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
  go(isEnter?'confirm':'cancel',ev);
 }catch(e){}
},true);

window.__posxDiffApi={
 popup:popup,
 confirm:function(){return go('confirm',null);},
 cancel:function(){return go('cancel',null);},
 on:on
};
}());
}catch(e){try{window.__posxErr=String((window.__posxErr?window.__posxErr+' | ':'')+'diff: '+e);}catch(_){}}


/* 2.14.83: the Backspace and Space gestures that pulled the caret into the search box are gone,
   and the add cycle gets the caret through the same gesture path.
   2.14.81: the customer screen's keys are read on window capture so Esc is not swallowed.
   2.14.80: shop buttons are pressed with the pointer sequence (a bare .click() did nothing on the
   customer screen's back button), and Tab after an add returns to the search box.
   2.14.78: F4 sends the order through the shop's own Send Order button, and the customer screen
   takes the caret by itself. Both read the live page, so they follow whatever a config shows. */
try{(function(){
 if(window.__posxSendGuard)return;window.__posxSendGuard=1;
 /* the shop's own buttons listen to the pointer, not to a bare .click(): on the till a
    .click() on the customer screen's back button did nothing while the pointer sequence
    closed it. every press this file makes on a shop button goes through here. */
 function pclick(el){
  if(!el)return false;
  try{
   var o={bubbles:true,cancelable:true,view:window};
   var seq=['pointerdown','mousedown','pointerup','mouseup'];
   for(var i=0;i<seq.length;i++){
    var ev;
    try{ev=new PointerEvent(seq[i],o);}catch(e){ev=new MouseEvent(seq[i],o);}
    el.dispatchEvent(ev);
   }
   el.dispatchEvent(new MouseEvent('click',o));
   return true;
  }catch(e){return false;}
 }
 window.__posxPClick=pclick;
 function sendBtn(){
  try{
   var a=document.querySelectorAll('.control-button');
   for(var i=0;i<a.length;i++){
    if(a[i].querySelector&&a[i].querySelector('.send_icon, .fa-paper-plane'))return a[i];
   }
  }catch(e){}
  return null;
 }
 function recv(){
  try{
   var p=document.querySelector('.sh_select_receiver_popup');
   if(p)return p;
   var ps=document.querySelectorAll('.popup');
   for(var i=0;i<ps.length;i++){
    var h=ps[i].querySelector('header.title')||ps[i].querySelector('header');
    if(h&&/Select Session|\u062d\u062f\u062f \u062c\u0644\u0633\u0629/.test(h.textContent||''))return ps[i];
   }
  }catch(e){}
  return null;
 }
 function rows(p){try{return p.querySelectorAll('tr.session_row');}catch(e){return [];}}
 function inBox(t){return !!(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable));}
 document.addEventListener('keydown',function(ev){
  try{
   if(!ev||ev.key!=='F4')return;
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
   if(inBox(ev.target))return;
   if(recv())return;
   if(document.querySelector('.popup, .modal-dialog'))return;
   var b=sendBtn();if(!b)return;
   ev.preventDefault();ev.stopPropagation();
   pclick(b);
   setTimeout(function(){
    try{
     var p=recv();if(!p)return;
     var r=rows(p);
     if(r.length===1)pclick(r[0]);
    }catch(e){}
   },350);
  }catch(e){}
 },true);
 document.addEventListener('keydown',function(ev){
  try{
   if(!ev)return;
   var p=recv();if(!p)return;
   var k=ev.key,code=ev.code;
   var isEnter=(code==='Enter'||k==='Enter');
   var isEsc=(code==='Escape'||k==='Esc');
   if(!isEnter&&!isEsc)return;
   if(inBox(ev.target))return;
   ev.preventDefault();ev.stopPropagation();
   if(isEsc){
    var c=p.querySelector('.footer .button.cancel')||p.querySelector('.button.cancel');
    if(c)pclick(c);
    return;
   }
   var hi=p.querySelectorAll('tr.session_row.highlight');
   if(hi.length){
    var cf=p.querySelector('.footer .button.confirm')||p.querySelector('.button.confirm');
    if(cf){pclick(cf);return;}
   }
   var r=rows(p);
   if(r.length===1)pclick(r[0]);
  }catch(e){}
 },true);
 window.__posxSendApi={button:sendBtn,popup:recv};
}());}catch(e){try{window.__posxErr=String((window.__posxErr?window.__posxErr+' | ':'')+'send: '+e);}catch(_){}}

try{(function(){
 if(window.__posxCustGuard)return;window.__posxCustGuard=1;
 function pScreen(){
  try{
   var a=document.querySelectorAll('.partnerlist-screen, .clientlist-screen');
   for(var i=0;i<a.length;i++){if(a[i].getBoundingClientRect().width>0)return a[i];}
  }catch(e){}
  return null;
 }
 function pInput(sc){try{return sc.querySelector('.search-bar-container input')||sc.querySelector('.pos-search-bar input')||sc.querySelector('input');}catch(e){return null;}}
 function pRows(sc){try{return sc.querySelectorAll('.partner-line');}catch(e){return [];}}
 var selIdx=-1,last=0;
 function paint(sc){
  var r=pRows(sc);
  for(var i=0;i<r.length;i++){
   if(i===selIdx){r[i].classList.add('__posxCustSel');try{r[i].style.outline='2px solid #1565c0';r[i].style.outlineOffset='-2px';}catch(e){}}
   else{r[i].classList.remove('__posxCustSel');try{if(r[i].style)r[i].style.outline='';}catch(e){}}
  }
  if(selIdx>=0&&r[selIdx]){keepVisible(r[selIdx]);}
 }
 function focusInput(){
  var sc=pScreen();if(!sc)return false;
  var inp=pInput(sc);if(!inp)return false;
  try{inp.focus();}catch(e){}
  return true;
 }
 setInterval(function(){
  try{
   var sc=pScreen();
   if(!sc){selIdx=-1;last=0;window.__posxCustSc=null;return;}
   if(sc!==window.__posxCustSc){window.__posxCustSc=sc;selIdx=-1;last=0;}
   var a=document.activeElement;
   if(!a||a===document.body||a===document.documentElement){
    var now=Date.now();
    if(now-last>250){last=now;focusInput();}
   }
  }catch(e){}
 },250);
 /* 2.14.81: the customer screen's keys are read on window capture, not document capture. on the
    till the Esc never reached the document listener: a handler above it took the key first, so
    the screen stayed open while the same back button closed it when it was pressed with the
    pointer. window capture runs before document capture, so this file now sees the key first. */
 window.addEventListener('keydown',function(ev){
  try{
   var sc=pScreen();if(!sc||!ev)return;
   var isTab=(ev.key==='Tab'||ev.code==='Tab');
   var isEnter=(ev.key==='Enter'||ev.code==='Enter');
   var isBack=(ev.key==='Backspace'||ev.code==='Backspace');
   var isEsc=(ev.key==='Escape'||ev.code==='Escape');
   if(isEsc){
    ev.preventDefault();ev.stopPropagation();
    selIdx=-1;
    var bk=sc.querySelector('.button.back')||sc.querySelector('.top-content .back');
    if(bk){var pc=window.__posxPClick; if(pc)pc(bk); else bk.click();}
    return;
   }
   if(isBack){
    var tg=ev.target;
    if(tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'||tg.isContentEditable))return;
    ev.preventDefault();ev.stopPropagation();
    focusInput();
    return;
   }
   if(!isTab&&!isEnter)return;
   var r=pRows(sc);if(!r.length)return;
   ev.preventDefault();ev.stopPropagation();
   if(isTab){
    var step=ev.shiftKey?-1:1;
    selIdx=(selIdx<0)?(step>0?0:r.length-1):((selIdx+step+r.length)%r.length);
    paint(sc);
    return;
   }
   if(selIdx<0)selIdx=0;
   paint(sc);
   r[selIdx].click();
   selIdx=-1;
  }catch(e){}
 },true);
 document.addEventListener('click',function(ev){
  try{
   var t=ev.target;if(!t)return;
   var sc=pScreen();if(!sc||!sc.contains(t))return;
   if(t.classList&&(t.classList.contains('fa-times')||t.classList.contains('clear'))){setTimeout(focusInput,60);}
  }catch(e){}
 },true);
 window.__posxCustApi={focus:focusInput,screen:pScreen};
}());}catch(e){try{window.__posxErr=String((window.__posxErr?window.__posxErr+' | ':'')+'cust: '+e);}catch(_){}}

/* 2.14.74: the caret guard, the list-to-top and the payments-difference keys travel inside this
   file so they load with a name the extension already knows. Each block is wrapped on its own,
   so one of them failing cannot stop the others. */
try{window.__posxLoaded=String((window.__posxLoaded?window.__posxLoaded+', ':'')+'keys23@2.14.83');}catch(e){}

}
function __posStart(){ if(__posRan) return; if(!__posGate()) return; __posRan=true; try{ clearInterval(__posPoll); }catch(e){} try{ __posBody(); }catch(e){} }
__posStart();
var __posPoll=setInterval(function(){ __posTries++; if(__posTries>150){ try{clearInterval(__posPoll);}catch(e){} return; } __posStart(); }, 2000);
try{ window.addEventListener('hashchange',__posStart); }catch(e){}
})();
;(function(){ window.__posxGateH.end("keys"); })();
