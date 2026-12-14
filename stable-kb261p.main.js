;window.__posxSrc=window.__posxSrc||{};window.__posxSrc['kb261p']='STABLE-kb261p';
try{
/* 2.14.261: one mark only, gradient lines, the till keeps its own selection, cashier list cursor, optional quantity cap, fill and the two black lines together, on the one place he stands.
   Product screen: the row he last ADDED carries the till's own selection colour rgb(211,231,243) and two
   black lines (top and bottom only, no sides). The hold is taken from the cart itself: whenever a line is
   added (Enter, click, double click, scanner) the newest cart line's product name is matched back to its
   list row and that row becomes the held row, so a second add always moves the fill and the lines to the
   new item. Arrow keys release the hold to the till's own cursor. The lines sit on the active pane only:
   while focus is inside the cart the list row keeps the fill but drops the lines, and the cart line carries
   them instead. It never picks or moves a row and never changes an amount.
   Refund screen: Down/Up step the receipt list and click the row so the till loads that receipt's items by
   itself, with the same fill and lines on the cursor row; Right moves into the refund cart, Left comes back. */
(function(){
 if(window.__px261)return; window.__px261=1;
 /* 2.14.261: these two flags tell the older modules that this file now owns the refund mark and
    the cashier list's arrows, so they stop clearing or swallowing what the screen itself does. */
 window.__pxRefundOwn=1; window.__pxCashierOwn=1;
 /* 2.14.261 TEMPORARY: the lot module's keyboard layer is off. Its Enter branch was neutralised but
    the module still stops the screen's Enter (measured: with it loaded, one Enter adds nothing; with
    it left out, Enter adds). Alaa's Enter matters more than the keyboard barcode until that module
    is rewritten, so its own switch is set off here - and this line is the one to delete when it is
    fixed. */
 /* 2.14.272: the temporary data-posx-lotview="off" line is gone. measured: while it was set, lot56z's on()
    returned false, so the add handed over no lot at all and the line came out has_product_lot=true with
    pack_lot_lines=[] - the empty-lot line. removing it brings back the hand-over inside the same call. */

 var SEL='posx-kb201-sel',C='rgb(211, 231, 243)',OL='inset 0 3px 0 0 #000, inset 0 -3px 0 0 #000';
 var GIMG="url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%204.4'%20preserveAspectRatio='none'%3E%3Cpath%20d='M0,0%20L100,0%20L100.00,0.40%20L97.50,0.41%20L95.00,0.46%20L92.50,0.55%20L90.00,0.67%20L87.50,0.84%20L85.00,1.03%20L82.50,1.26%20L80.00,1.52%20L77.50,1.79%20L75.00,2.08%20L72.50,2.37%20L70.00,2.66%20L67.50,2.94%20L65.00,3.19%20L62.50,3.42%20L60.00,3.62%20L57.50,3.78%20L55.00,3.90%20L52.50,3.98%20L50.00,4.00%20L47.50,3.98%20L45.00,3.90%20L42.50,3.78%20L40.00,3.62%20L37.50,3.42%20L35.00,3.19%20L32.50,2.94%20L30.00,2.66%20L27.50,2.37%20L25.00,2.08%20L22.50,1.79%20L20.00,1.52%20L17.50,1.26%20L15.00,1.03%20L12.50,0.84%20L10.00,0.67%20L7.50,0.55%20L5.00,0.46%20L2.50,0.41%20L0.00,0.40%20Z'%20fill='%23000'/%3E%3C/svg%3E\"), url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%204.4'%20preserveAspectRatio='none'%3E%3Cpath%20d='M0,4.40%20L100,4.40%20L100.00,4.00%20L97.50,3.99%20L95.00,3.94%20L92.50,3.85%20L90.00,3.73%20L87.50,3.56%20L85.00,3.37%20L82.50,3.14%20L80.00,2.88%20L77.50,2.61%20L75.00,2.32%20L72.50,2.03%20L70.00,1.74%20L67.50,1.46%20L65.00,1.21%20L62.50,0.98%20L60.00,0.78%20L57.50,0.62%20L55.00,0.50%20L52.50,0.42%20L50.00,0.40%20L47.50,0.42%20L45.00,0.50%20L42.50,0.62%20L40.00,0.78%20L37.50,0.98%20L35.00,1.21%20L32.50,1.46%20L30.00,1.74%20L27.50,2.03%20L25.00,2.32%20L22.50,2.61%20L20.00,2.88%20L17.50,3.14%20L15.00,3.37%20L12.50,3.56%20L10.00,3.73%20L7.50,3.85%20L5.00,3.94%20L2.50,3.99%20L0.00,4.00%20Z'%20fill='%23000'/%3E%3C/svg%3E\")";
 function gradOn(e){ try{ if(!e||!e.style)return; if(e.style.getPropertyValue('background-image')===GIMG&&e.style.getPropertyValue('background-size')==='100% 3.3px, 100% 3.3px')return; e.style.setProperty('background-image',GIMG,'important'); e.style.setProperty('background-position','0 2px, 0 calc(100% - 2px)','important'); e.style.setProperty('background-size','100% 3.3px, 100% 3.3px','important'); e.style.setProperty('background-repeat','no-repeat, no-repeat','important'); }catch(x){} }
 function gradOff(e){ try{ if(!e||!e.style)return; ['background-image','background-position','background-size','background-repeat'].forEach(function(p){ if(e.style.getPropertyValue(p)) e.style.removeProperty(p); }); }catch(x){} }
 var busy=0,seq=0,pending=0,order=new WeakMap(),holdPid=null,primed=0,lastSig='',lastCount=0,lastTouch=null,lastCart=null,normalBg=null;
 /* 2.14.261, rule 11: the element a mouse pick landed on, so a click shows exactly the mark a key
    shows. It is dropped on the next key, on typing in a box, and when a line is added. */
 var mouseAt=null;
 /* 2.14.261: which pane the cursor is in, and whether he is typing. Read from the keys and the
    mouse, not from where the focus happens to be: measured on the live till, Right moves its own
    selection but leaves the focus in the search box, so a focus test says "list" while he is in
    the cart. */
 var pane=null, typing=0, holdLineEl=null;
 /* 2.14.261, the tab rule by identity (Alaa's final decision at 21:58): while he is typing in the
    search box, a tab change moves the mark to the same product in the new tab, by product id;
    if that product is not in the new tab the mark is dropped. With the search box empty the tab
    module drops the mark itself and the first Down starts at the first item. The id is held for
    a moment because the list is redrawn more than once after a tab change. */
 var tabHoldPid=null, tabHoldUntil=0;
 try{ window.__posxTabRestore=function(pid){ if(pid===null||pid===undefined||pid==='') return; tabHoldPid=String(pid); tabHoldUntil=Date.now()+1800; }; }catch(x){}
 function setCursor(row){ try{ var r=rws(); for(var i=0;i<r.length;i++){ if(r[i]!==row) r[i].classList.remove(SEL); } row.classList.add(SEL); }catch(x){} }
 /* 2.14.261: the screen's own hotkey service owns Enter (it listens on window in the capture phase
    and stops the event), so no key handler of ours can ever see it - measured on the real till. What
    the mouse does is: a click on the card makes that product the screen's selection, and the next
    Enter adds it. So after every step of our walk we make the same click, and the screen's own
    Enter then adds the product the cursor stands on. Nothing of ours touches the screen's objects. */
 function clickCard(row){
  try{
   if(!row) return;
   var hit=row.querySelector?row.querySelector('img'):null; if(!hit) hit=row;
   var r=row.getBoundingClientRect();
   var x=Math.round(r.left+r.width/2), y=Math.round(r.top+r.height/2);
   var o={bubbles:true,cancelable:true,composed:true,view:window,clientX:x,clientY:y,button:0,pointerId:1,isPrimary:true};
   ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(t){
    try{ hit.dispatchEvent(t.indexOf('pointer')===0?new PointerEvent(t,o):new MouseEvent(t,o)); }catch(e){}
   });
  }catch(x){}
 }
 function clearCursor(){
  try{ var r=rws(); for(var i=0;i<r.length;i++) r[i].classList.remove(SEL); }catch(x){}
  try{ var a=document.querySelectorAll('.'+SEL); for(var j=0;j<a.length;j++) a[j].classList.remove(SEL); }catch(x){}
 }
 var ST={
runs:0,mark:0,painted:0,lines:0,adds:0,ev:0,hold:null,cart:0,steps:0,clicks:0,err:null,cashier:-1};
 try{ window.__px261State=ST; }catch(x){}
 function scn(){
  try{
   var all=document.querySelectorAll('.product-screen'), i, e, r;
   for(i=0;i<all.length;i++){ e=all[i]; if(e.closest&&e.closest('.oe_hidden')) continue; if(e.classList&&e.classList.contains('oe_hidden')) continue; r=e.getBoundingClientRect(); if(r.width>2&&r.height>2) return e; }
   for(i=0;i<all.length;i++){ e=all[i]; if(e.closest&&e.closest('.oe_hidden')) continue; if(e.classList&&e.classList.contains('oe_hidden')) continue; return e; }
  }catch(x){}
  return document;
 }
 function lst(){ return scn().querySelector('.product-list'); }
 function rws(){
  /* 2.14.261: on the live screen the product rows are <article class="product"> cards, not table
     rows; the table is there but hidden. Both are read, and only the ones on the page count. */
  var out=[],s=scn();
  function push(a){ for(var i=0;i<a.length;i++){ if(out.indexOf(a[i])<0) out.push(a[i]); } }
  try{ push([].slice.call(s.querySelectorAll('tr[data-product-id]'))); }catch(x){}
  try{ push([].slice.call(s.querySelectorAll('.product-list article.product, .product-list .product, .product-list article'))); }catch(x){}
  return out.filter(function(e){ try{ var r=e.getBoundingClientRect(); return r.width>2&&r.height>2; }catch(x){ return false; } });
 }
 function refundOpen(){ var s=document.querySelector('.refund_order_screen'); if(!s) return false; var b=s.getBoundingClientRect(); return b.width>2&&b.height>2; }
 function nc(v){ return String(v==null?'':v).replace(/\s+/g,'').toLowerCase(); }
 function isFill(v){ var n=nc(v); return n==='rgb(211,231,243)'||n==='#d3e7f3'; }
 function strip(e){ try{ if(e.style){ if(e.style.getPropertyValue('background-color')&&isFill(e.style.getPropertyValue('background-color'))) e.style.removeProperty('background-color'); if(e.style.getPropertyValue('box-shadow')) e.style.removeProperty('box-shadow'); gradOff(e); } }catch(x){} }
 function pidOf(e){
  try{
   if(!e||!e.getAttribute) return null;
   var p=e.getAttribute('data-product-id'); if(p) return p;
   var c=e.closest?e.closest('[data-product-id]'):null; if(c) return c.getAttribute('data-product-id');
   var k=e.querySelector?e.querySelector('[data-product-id]'):null; if(k) return k.getAttribute('data-product-id');
  }catch(x){}
  return null;
 }
 function pidFromName(nm){ if(!nm) return null; var r=rws(),i; for(i=0;i<r.length;i++){ if(norm(r[i].innerText||'').indexOf(nm)>=0) return pidOf(r[i]); } return null; }
 function rowByPid(p){ if(!p) return null; var r=rws(); for(var i=0;i<r.length;i++){ if(pidOf(r[i])===p) return r[i]; } return null; }
 function norm(s){ return String(s==null?'':s).replace(/\s+/g,' ').trim().toUpperCase(); }
 function lines(){ return [].slice.call(document.querySelectorAll('.order-container .orderline')); }
 function nameOf(li){ try{ var n=li.querySelector('.product-name'); return norm(n?n.innerText:''); }catch(x){ return ''; } }
 function qtyOf(li){ try{ var q=li.querySelector('.info em'); return norm(q?q.innerText:''); }catch(x){ return ''; } }
 function sigOf(){ var ls=lines(); return ls.length+'|'+ls.map(function(l){ return nameOf(l)+'x'+qtyOf(l); }).join('|'); }
 function addedName(prev){
  var ls=lines(),i,pn={};
  if(prev){ for(i=0;i<prev.length;i++){ pn[prev[i]]=(pn[prev[i]]||0)+1; } }
  for(i=ls.length-1;i>=0;i--){ var k=nameOf(ls[i])+'x'+qtyOf(ls[i]); if(!prev||!pn[k]) return nameOf(ls[i]); }
  return ls.length?nameOf(ls[ls.length-1]):null;
 }
 function pidFromCart(){
  var ls=lines(); if(!ls.length) return null;
  var nm=nameOf(ls[ls.length-1]); if(!nm) return null;
  var r=rws(),i;
  for(i=0;i<r.length;i++){ if(norm(r[i].innerText||'').indexOf(nm)>=0) return pidOf(r[i]); }
  for(i=0;i<r.length;i++){ var t=norm(r[i].innerText||''); if(nm.indexOf(t)>=0&&t.length>6) return pidOf(r[i]); }
  return null;
 }
 function selRow(){ var r=rws(),best=null,bs=-1; for(var i=0;i<r.length;i++){ if(r[i].classList.contains(SEL)){ var s=order.get(r[i])||0; if(s>bs){bs=s;best=r[i];} } } return best; }
 function settle(){
  if(busy){ pending=1; return; } busy=1; ST.runs++;
  try{
   var sig=sigOf(),cnt=lines().length,grew=0,prevParts=null;
   if(!primed){ primed=1; lastSig=sig; lastCount=cnt; }
   else if(sig!==lastSig){ grew=1; prevParts=lastSig.split('|').slice(1); lastSig=sig; lastCount=cnt; }
   if(grew){
    var np=pidFromName(addedName(prevParts))||lastTouch||pidOf(selRow());
    if(np){ holdPid=np; ST.adds++; ST.hold=np; }
    /* the line that was just added is held by its own element, never by its name: three lines of
       the same product are three different lines and the name matches the first of them. */
    var gl=lines(); holdLineEl=gl.length?gl[gl.length-1]:null;
    pane='cart'; mouseAt=null; typing=0;
   }
   ST.cart=cnt;
   if(!lst()||refundOpen()) return;
   var r=rws(),i,e;
   var ae=document.activeElement,inCart=false,focusLine=null,aeInput=false;
   try{ inCart=!!(ae&&ae.closest&&(ae.closest('.order-container')||(ae.classList&&ae.classList.contains('orderline')))); }catch(x){}
   try{ if(ae&&ae.closest) focusLine=ae.closest('.orderline'); }catch(x){}
   try{ aeInput=!!(ae&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA'||ae.isContentEditable)); }catch(x){}
   if(tabHoldPid){
    if(Date.now()>tabHoldUntil){ tabHoldPid=null; }
    else{
     var rr=rws(),hit=null;
     for(var t=0;t<rr.length;t++){ if(pidOf(rr[t])===tabHoldPid){ hit=rr[t]; break; } }
     if(hit){ setCursor(hit); pane='list'; }
    }
   }
   var cursor=selRow();
   var cs=lines(),ci,selLine=null;
   for(ci=0;ci<cs.length;ci++){ if(cs[ci].classList.contains('selected')) selLine=cs[ci]; }
   var heldLine=(holdLineEl&&holdLineEl.isConnected)?holdLineEl:null;
   var aePad=false;
   try{ aePad=!!(ae&&(ae.closest&&ae.closest('.numpad')||(ae.classList&&ae.classList.contains('mode-button')))); }catch(x){}
   var mt=null;
   try{ if(mouseAt&&mouseAt.el&&mouseAt.el.isConnected&&(Date.now()-mouseAt.t)<2500&&!rscr()) mt=mouseAt.el; }catch(x){}
   var target=null;
   /* rule 5, enforced on every tick rather than only on the key: while the search box has the focus
      and the cursor is not in the cart, there is no mark at all. Measured on the live till - a
      one-shot clear on Tab lost the race with the screen's own redraw. */
   var aeSearch=!!(ae&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA'));
   if(typing){ target=null; try{ window.__pxBr=0; }catch(x){} }
   else if(pane!=='cart' && document.querySelector('.product-list .posx-kb201-sel')){ target=document.querySelector('.product-list .posx-kb201-sel'); try{ window.__pxBr=1; }catch(x){} }
   else if(aeSearch&&pane!=='cart'){ target=(document.querySelector('.product-list .posx-kb201-sel')||null); try{ window.__pxBr=2; }catch(x){} }
   else if((window.__posxPane==='cart') && mt&&mt.closest&&mt.closest('.order-container')){ target=selLine||mt; try{ window.__pxBr=3; }catch(x){} }
   else if(window.__posxPane==='cart' || (window.__posxPane===undefined && pane==='cart')){ target=selLine||heldLine||lastCart||null; try{ window.__pxBr=4; }catch(x){} }
   else if(window.__posxPane==='list' || (window.__posxPane===undefined && pane==='list')){ target=cursor||null; try{ window.__pxBr=5; }catch(x){} }
   else if(mt){ target=mt; try{ window.__pxBr=6; }catch(x){} }
   else { target=cursor||heldLine||null; try{ window.__pxBr=7; }catch(x){} }
   try{
     window.__pxDbg={ br: window.__pxBr, typing: !!typing, pane: String(pane), posxPane: String(window.__posxPane),
       aeSearch: !!aeSearch, hasCursor: !!cursor, hasSelLine: !!selLine, hasMt: !!mt,
       tInList: !!(target && target.closest && target.closest('.product-list')),
       tInCart: !!(target && target.closest && target.closest('.order-container')), runs: ST.runs };
   }catch(x){}
   if(target&&lines().indexOf(target)>=0) lastCart=target;
   for(i=0;i<r.length;i++){ e=r[i];
    if(e===target) continue;
    var dirty=false;
    try{ dirty=isFill(e.style.getPropertyValue('background-color'))||String(e.style.getPropertyValue('background-image')).indexOf('svg+xml')>=0; }catch(x){}
    if(dirty){ var kids=e.querySelectorAll('*'); for(var j=0;j<kids.length;j++){ if(kids[j].getAttribute&&kids[j].getAttribute('style')) strip(kids[j]); } }
    strip(e); }
   if(!normalBg){ for(ci=0;ci<cs.length;ci++){ try{ if(!cs[ci].classList.contains('selected')){ var nb=getComputedStyle(cs[ci]).backgroundColor; if(nb&&nc(nb)!==nc(C)){ normalBg=nb; break; } } }catch(x){} } }
   if(!normalBg){ try{ var oc=document.querySelector('.order-container'); if(oc){ var ob=getComputedStyle(oc).backgroundColor; if(ob&&nc(ob)!==nc(C)) normalBg=ob; } }catch(x){} }
   for(ci=0;ci<cs.length;ci++){
    try{
      if(cs[ci]===target) continue;
      if(cs[ci].style){
        cs[ci].style.removeProperty('box-shadow');
        gradOff(cs[ci]);
        if(isFill(cs[ci].style.getPropertyValue('background-color'))) cs[ci].style.removeProperty('background-color');
      }
      if(cs[ci].classList.contains('selected')&&normalBg){ cs[ci].style.setProperty('background-color',normalBg,'important'); }
    }catch(x){}
   }
   ST.mark=target?1:0;
   if(target){
    if(target.style.getPropertyValue('background-color')!==C){ target.style.setProperty('background-color',C,'important'); ST.painted++; }
    gradOn(target); ST.lines++;
   }
  }catch(x){ ST.err=String(x&&x.message||x); }
  finally{ busy=0; if(pending){ pending=0; setTimeout(settle,0); } }
 }
 var AEL=EventTarget.prototype.addEventListener;
 function soon(){ try{ settle(); }catch(x){} try{ Promise.resolve().then(settle); }catch(x){} try{ setTimeout(settle,0); }catch(x){} try{ requestAnimationFrame(settle); }catch(x){} try{ setTimeout(settle,60); }catch(x){} }
 function key(ev){ if(!ev)return; var k=ev.key;
  /* 2.14.261: Tab takes him back to the search box, and the mark has to go with it (rule 5).
     Measured on the live till: without this the cart line kept its fill after Tab. */
  if(k==='Tab'){
   mouseAt=null; typing=0; pane='list';
   /* rule 5: back in the search box there is no mark at all. the older keyboard module keeps the
      item it last stood on and puts the class back on it from its own interval, so it has to let
      go of that item here - measured on the live till: the row kept its mark after Tab. */
   try{ if(window.__posxKb201Reset) window.__posxKb201Reset(); }catch(x){}
   try{ clearCursor(); }catch(x){}
   soon();
   return;
  }
  if(k!=='ArrowDown'&&k!=='ArrowUp'&&k!=='ArrowLeft'&&k!=='ArrowRight'&&k!=='PageUp'&&k!=='PageDown'&&k!=='Enter'&&k!=='Backspace')return;
  ST.ev++;
  if(k!=='Enter') mouseAt=null;
  typing=0;
  if(k==='ArrowRight'||k==='Enter') pane='cart';
  else if(k==='ArrowLeft') pane='list';
  else if(k==='Backspace') pane=pane||'list';
  else if(k==='ArrowDown'||k==='ArrowUp'||k==='PageUp'||k==='PageDown'){ if(pane!=='cart') pane='list'; }
  /* 2.14.261: on Enter this file does nothing at all. The screen's hotkey service owns Enter, and
     running a settle inside that same keydown was heavy enough to matter; the cart's own change
     wakes the loop anyway. */
  /* 2.14.261: Enter adds the product the cursor stands on, by the mouse's own path - a click on that
     card. This listener runs before the screen's hotkey service (measured: this one sees the key and
     the older keyboard module, on document capture, never does), and a click is exactly what the
     screen does when Alaa adds with the mouse: no Odoo object is called from here and nothing
     freezes. The key is not swallowed: the screen's own Enter still runs after it. */
  /* the add on Enter is done in one place only (the keyboard module's addCurrent); two clicks from
     two modules is how one press put three lines in the cart. */
  if(k==='Enter') return;
  else if(k==='ArrowDown'||k==='ArrowUp'||k==='PageUp'||k==='PageDown'){ holdPid=null; ST.hold=null; }
  if(!lst())return; soon(); }
 try{ AEL.call(window,'keydown',key,true); AEL.call(window,'keyup',key,true); }catch(x){ ST.err='ae:'+x; }
 try{
  AEL.call(document,'mousedown',function(ev){
   if(window.__pxNoMouse) return;
   try{
    var el=ev.target&&ev.target.closest?ev.target:null;
    var row=el&&el.closest?el.closest('tr[data-product-id], .product-list article, .product-list .product'):null;
    if(!row&&el&&el.closest){ var rr0=el.closest('[data-product-id]'); if(rr0&&rr0.closest&&rr0.closest('.product-list')) row=rr0; }
    if(row&&scn().contains(row)){ lastTouch=pidOf(row); setCursor(row); mouseAt={el:row,t:Date.now()}; pane='list'; typing=0; }
    else if(el&&el.closest){
      var li=el.closest('.orderline');
      if(li){ mouseAt={el:li,t:Date.now()}; pane='cart'; typing=0; }
    }
   }catch(x){}
   settle();
  },true);
  AEL.call(document,'mouseup',function(){ setTimeout(settle,0); },true);
  AEL.call(document,'click',function(){ setTimeout(settle,0); },true);
  AEL.call(document,'input',function(ev){ try{ var t=ev.target; if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable)){ mouseAt=null; typing=1; clearCursor(); settle(); } }catch(x){} },true);
 }catch(x){ ST.err='mouse:'+x; }
 var OBS=null,NODE=null,obsPending=0;
 function watch(){
  var l=lst(); if(!l) return;
  if(OBS){ try{ OBS.disconnect(); }catch(x){} OBS=null; }
  try{ OBS=new MutationObserver(function(ms){
    try{ for(var i=0;i<ms.length;i++){ var m=ms[i],t=m.target;
      if(t&&t.nodeType===1&&t.classList&&t.classList.contains(SEL)&&order.get(t)!==seq+1){ seq++; order.set(t,seq); }
      if(m.type==='childList'&&m.addedNodes&&m.addedNodes.length){ seq++; }
    } }catch(x){}
    /* 2.14.261: never settle once per mutation. A screen re-render fires hundreds of mutations, and
       a full settle walks every card in the list, so the page stopped answering entirely (measured
       on the real till: Enter -> no answer for more than 60 s). One settle per burst, 50 ms later. */
    if(!obsPending){ obsPending=1; setTimeout(function(){ obsPending=0; try{ settle(); }catch(x){} },50); }
   }); OBS.observe(l,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']}); }catch(x){ ST.err='obs:'+x; }
  NODE=l;
 }
 watch();
 var lastTick=0;
 function loop(){
  var n=Date.now();
  if(n-lastTick>=110){ lastTick=n; try{ settle(); if(lst()!==NODE) watch(); }catch(x){ ST.err='loop:'+x; } }
  try{ requestAnimationFrame(loop); }catch(x){}
 }
 try{ requestAnimationFrame(loop); }catch(x){ ST.err='raf:'+x; }
 setTimeout(function(){ watch(); settle(); },1000); setTimeout(function(){ watch(); settle(); },3000);
 settle();

 /* ---- refund screen: silence on the invoice list, the mark starts inside the refund cart ----
   2.14.261, Alaa's rule 9 (21:58): while he browses the refund's invoice list there is no mark at
   all - no fill and no lines. The first Right puts the mark on the FIRST item inside the refund
   cart, and from there Up and Down walk that cart's items. Left takes the mark off again and puts
   him back on the invoices. The invoice row is still clicked as he walks it, because that is what
   makes the till load that receipt's items; only the paint is held back. */
 function rscr(){ var s=document.querySelector('.refund_order_screen'); if(!s) return null; var b=s.getBoundingClientRect(); return (b.width>2&&b.height>2)?s:null; }
 function rvis(e){ try{ var r=e.getBoundingClientRect(); return r.width>2&&r.height>2; }catch(x){ return false; } }
 function rlines(){ var s=rscr(); if(!s) return [];
  var out=[].slice.call(s.querySelectorAll('.order-container .orderline'));
  if(!out.length) out=[].slice.call(s.querySelectorAll('.orderline'));
  return out.filter(rvis); }
 function rinvoices(){ var s=rscr(); if(!s) return []; return [].slice.call(s.querySelectorAll('tbody tr')).filter(rvis); }
 function paintR(e){ if(!e||!e.style)return; if(e.style.getPropertyValue('background-color')!==C)e.style.setProperty('background-color',C,'important'); gradOn(e); }
 function unpaintR(e){ if(!e||!e.style)return; if(isFill(e.style.getPropertyValue('background-color'))) e.style.removeProperty('background-color'); e.style.removeProperty('box-shadow'); gradOff(e); }
 try{ window.__posxSelPaint=paintR; window.__posxSelUnpaint=unpaintR; }catch(e){}
 function clearR(keep,keep2){ var a=rlines().concat(rinvoices()); for(var i=0;i<a.length;i++){ if(a[i]!==keep && a[i]!==keep2) unpaintR(a[i]); } }
 function clickRow(r){ try{ ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(t){ r.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true,view:window})); }); ST.clicks++; }catch(x){ ST.err=String(x&&x.message||x); } }
 var rmode=null,ridx=null,rlast=null,rtouched=false,lastInv=null;
 function rsig(){ var a=rinvoices(); return a.length+'|'+(a[0]?String(a[0].innerText||'').replace(/\s+/g,' ').slice(0,40):''); }
 function rstepInvoice(d){
  var rs=rinvoices(); if(!rs.length) return;
  var sg=rsig(); if(rlast!==sg){ rlast=sg; ridx=null; }
  if(ridx===null) ridx=(d>0?0:rs.length-1); else ridx=Math.max(0,Math.min(rs.length-1,ridx+d));
  var r=rs[ridx]; if(!r) return;
  clickRow(r);
  /* Alaa's final shape: Down marks the invoice he is on, and that is what makes the till load its
     items; nothing in the refund cart is marked until he presses Right. Clicking the invoice makes
     the till redraw the table, so the mark is put back on the row that is there afterwards -
     measured on the live till: the immediate paint was thrown away with the old row. */
  /* 2.15.1, rule 9 again (Alaa, 14 Dec): while he walks the invoice list there is no mark of ours on
     any invoice row - no fill and no lines. the row keeps the till's own pale blue and nothing else.
     the row is still clicked, because that is what makes the till load that receipt's items. */
  clearR(null); lastInv=r; mouseAt={el:r,t:Date.now()};
  var want=ridx;
  var repaint=function(){ try{ var a=rinvoices(), e=a[want]; if(e && lastInv!==e){ lastInv=e; } }catch(x){} };
  try{ setTimeout(repaint,60); setTimeout(repaint,180); setTimeout(repaint,400); }catch(x){}
  ST.steps++;
 }
 function rstepLine(d){
  var ls=rlines(); if(!ls.length) return;
  if(ridx===null) ridx=(d>0?0:ls.length-1); else ridx=Math.max(0,Math.min(ls.length-1,ridx+d));
  var l=ls[ridx]; if(!l) return;
  clickRow(l);
  paintR(l); clearR(l, (lastInv&&lastInv.isConnected)?lastInv:null); if(lastInv&&lastInv.isConnected){ try{ paintR(lastInv); }catch(x){} } mouseAt={el:l,t:Date.now()}; ST.steps++;
 }
 function rkey(ev){
  if(!ev)return; var k=ev.key;
  if(k!=='ArrowDown'&&k!=='ArrowUp'&&k!=='ArrowLeft'&&k!=='ArrowRight')return;
  if(!rscr()) return;
  if(rpopup()) return;
  if(k==='ArrowRight'){
   var ls=rlines();
   if(!ls.length){ ev.preventDefault(); ev.stopPropagation(); return; }
   rmode='lines'; ridx=0;
   var l=ls[0]; try{ l.setAttribute('tabindex','0'); l.focus(); }catch(x){}
   paintR(l); clearR(l, (lastInv&&lastInv.isConnected)?lastInv:null);
   /* 2.15.0: in the refund screen BOTH stay marked - the invoice he picked and the line he stands on. */
   if(lastInv&&lastInv.isConnected){ try{ paintR(lastInv); }catch(x){} }
   mouseAt={el:l,t:Date.now()};
   ev.preventDefault(); ev.stopPropagation();
   return;
  }
  if(k==='ArrowLeft'){
   rmode=null; ridx=null;
   var rs=rinvoices();
   /* 2.15.0: back on the invoice list, the invoice he picked is marked again and the line he was on
      keeps its mark too - on this screen both stay marked at the same time. */
   var keepLine=null, _ls0=rlines();
   for(var _i0=0;_i0<_ls0.length;_i0++){
     var _bg0=getComputedStyle(_ls0[_i0]).backgroundColor, _im0=(getComputedStyle(_ls0[_i0]).backgroundImage||'').indexOf('svg')>=0;
     if(_bg0==='rgb(211, 231, 243)'||_im0){ keepLine=_ls0[_i0]; break; }
   }
   var inv0=(lastInv&&lastInv.isConnected)?lastInv:(rs.length?rs[0]:null);
   /* 2.15.1: back on the invoice list nothing of ours is painted - rule 9. */
   clearR(null);
   if(inv0){ lastInv=inv0; try{ inv0.focus(); }catch(x){} }
   ev.preventDefault(); ev.stopPropagation();
   return;
  }
  if(rmode==='lines'){ rstepLine(k==='ArrowDown'?1:-1); ev.preventDefault(); ev.stopPropagation(); return; }
  rstepInvoice(k==='ArrowDown'?1:-1);
  ev.preventDefault(); ev.stopPropagation();
 }
 function rpopup(){ try{ var d=document.querySelectorAll('.modal-dialog, [role="dialog"].modal-dialog'); for(var i=0;i<d.length;i++){ var el=d[i]; if(el.closest&&el.closest('.oe_hidden')) continue; var r=el.getBoundingClientRect(); if(r.width>40&&r.height>40) return true; } }catch(x){} return false; }
 try{ AEL.call(window,'keydown',rkey,true); }catch(x){ ST.err='rkey:'+x; }
 /* ---- 2.15.1: the refund screen on the mouse path ----
   Alaa clicks an invoice with the mouse as often as he walks it with Down. The till paints the row
   pale blue by itself, but our two lines were only put on by the key path, so a click left the row
   with no marker. Now a click on an invoice paints that invoice, and the first line the till loads
   for it comes in marked too - both marked, the same shape as the key path. A click on a line inside
   the refund cart marks that line and keeps the invoice marked. */
 (function(){
  var RL={clicks:0,inv:0,line:0,auto:0,err:null};
  try{ window.__px261RefundClick=RL; }catch(x){}
  function sig(e){ try{ return String(e.innerText||'').replace(/\s+/g,' ').slice(0,60); }catch(x){ return ''; } }
  function keepInv(){ if(lastInv&&lastInv.isConnected){ try{ paintR(lastInv); }catch(x){} return lastInv; } return null; }
  function repaintInv(want){
   try{
    var a=rinvoices(), best=null;
    for(var i=0;i<a.length;i++){ if(sig(a[i])===want){ best=a[i]; break; } }
    if(!best) return;
    paintR(best); clearR(best, keepInv()); lastInv=best;
   }catch(x){ RL.err=String(x&&x.message||x); }
  }
  function markFirstLine(){
   try{
    var ls=rlines(); if(!ls.length) return;
    var first=ls[0]; paintR(first); clearR(first, keepInv());
    RL.auto++;
   }catch(x){ RL.err=String(x&&x.message||x); }
  }
  function onClick(ev){
   try{
    if(!rscr()) return;
    var t=ev.target; if(!t||!t.closest) return;
    var line=t.closest('.orderline'), inv=t.closest('tbody tr');
    if(line && rscr().contains(line)){
     var idxL=rlines().indexOf(line);
     paintR(line); clearR(line, keepInv()); if(lastInv&&lastInv.isConnected){ try{ paintR(lastInv); }catch(x){} } mouseAt={el:line,t:Date.now()}; RL.line++;
     /* the till redraws the refund line on the click, so the paint is put back on the line that is
        there afterwards - same treatment the invoice row gets. */
     var repaintL=function(){ try{ var ls=rlines(); var best=ls[idxL>=0?idxL:0];
        if(!best) return; paintR(best); clearR(best, keepInv()); }catch(x){ RL.err=String(x&&x.message||x); } };
     try{ setTimeout(repaintL,60); setTimeout(repaintL,200); setTimeout(repaintL,450); setTimeout(repaintL,900); }catch(x){}
     return;
    }
    if(inv && rscr().contains(inv)){
     var want=sig(inv);
     /* 2.15.1: a click on an invoice behaves like Down - the till loads the receipt and nothing of ours
        is painted on the row. */
     clearR(null); lastInv=inv; mouseAt={el:inv,t:Date.now()}; RL.inv++; RL.clicks++;
    }
   }catch(x){ RL.err=String(x&&x.message||x); }
  }
  try{ AEL.call(document,'click',onClick,true); }catch(x){ RL.err='bind:'+x; }
 })();


 /* ---- cashier selection list: the till's own mark, our two lines on it, no key of ours ----
   2.14.261, rule 10. The screen moves its own mark by putting the class `selected` on a
   `.selection-item`, and its own scroll_cashier walks that class. So this file takes no arrow key
   at all:
     - one name carries `selected` when the list opens and nothing does yet, which is the screen's
       own fallback on its first press;
     - the two gradient lines are painted on whichever name carries `selected`;
     - and if a press did not move the screen's mark at all, the step is supplied once, after the
       key has been left alone. The till keeps its key; we only add the move it did not make.
   No preventDefault, no stopPropagation, ever. */
 (function(){
  var STC={marks:0,seeded:0,fallback:0,err:null};
  try{ window.__px261Cashier=STC; }catch(x){}
  function shownEl(e){ try{ if(!e) return false; var r=e.getBoundingClientRect(); return r.width>2&&r.height>2; }catch(x){ return false; } }
  function items(){
   var out=[],sel=[];
   try{ sel=[].slice.call(document.querySelectorAll('.popup-selection .selection-item')); }catch(x){}
   if(!sel.length){ try{ sel=[].slice.call(document.querySelectorAll('.selection-item')); }catch(x){ sel=[]; } }
   for(var i=0;i<sel.length;i++){ if(shownEl(sel[i])) out.push(sel[i]); }
   return out;
  }
  function current(it){
   for(var i=0;i<it.length;i++){ try{ if(it[i].classList.contains('selected')) return it[i]; }catch(x){} }
   return null;
  }
  var seededFor=null;
  function tick(){
   try{
    var it=items();
    if(!it.length){ seededFor=null; return; }
    var cur=current(it);
    var host=it[0].parentElement;
    if(!cur){
     if(seededFor!==host){ try{ it[0].classList.add('selected'); }catch(x){} cur=it[0]; seededFor=host; STC.seeded++; }
     else return;
    }
    for(var i=0;i<it.length;i++){
     if(it[i]===cur){ try{ gradOn(it[i]); }catch(x){} }
     else { try{ gradOff(it[i]); }catch(x){} }
    }
    STC.marks++;
   }catch(x){ STC.err=String(x&&x.message||x); }
  }
  function step(key,before){
   try{
    var it=items(); if(!it.length) return;
    var after=current(it);
    if(after&&after!==before) return;
    var cur=before?it.indexOf(before):-1;
    var n=(key==='ArrowDown')?(cur<0?0:Math.min(it.length-1,cur+1)):(cur<0?it.length-1:Math.max(0,cur-1));
    var nx=it[n]; if(!nx) return;
    for(var i=0;i<it.length;i++){
     try{ if(it[i]===nx) it[i].classList.add('selected'); else it[i].classList.remove('selected'); }catch(x){}
    }
    try{ nx.scrollIntoView({block:'nearest'}); }catch(x){}
    STC.fallback++; tick();
   }catch(x){ STC.err=String(x&&x.message||x); }
  }
  var AEL2=EventTarget.prototype.addEventListener;
  try{
   AEL2.call(window,'keydown',function(ev){
    try{
     if(!ev||!ev.key) return;
     var key=ev.key;
     if(key!=='ArrowDown'&&key!=='ArrowUp') return;
     if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey) return;
     var t=ev.target;
     if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable)) return;
     var it=items(); if(!it.length) return;
     var before=current(it);
     setTimeout(function(){ step(key,before); },150);
    }catch(x){ STC.err=String(x&&x.message||x); }
   },true);
  }catch(x){}
  function loop2(){ try{ tick(); }catch(x){} try{ requestAnimationFrame(loop2); }catch(x){} }
  try{ requestAnimationFrame(loop2); }catch(x){}
 })();


 /* ---- optional quantity cap (OFF by default) ----
   Switch on only when documentElement[data-posx-qtycap="on"] or window.__posxQtyCap === 1.
   With the switch off this block does nothing at all: no listener changes any event.
   With it on, a numpad digit that would push the selected line's quantity above the batch's own
   available number (the "(of N)" the till prints in the line) is refused instead of being applied,
   so the till's own "الكمية غير متاحة برقم التشغيلة" error - which blocks every click and key - never appears. */
 (function(){
  var AELQ=EventTarget.prototype.addEventListener,buf='',lastSel=null;
  function on(){ try{ return (document.documentElement&&document.documentElement.getAttribute('data-posx-qtycap')==='on')||window.__posxQtyCap===1; }catch(x){ return false; } }
  function selLine(){ return document.querySelector('.order-container .orderline.selected'); }
  function avail(){ var l=selLine(); if(!l) return null; var m=(l.innerText||'').match(/\(of\s*([\d.,]+)\)/); if(!m) return null; var v=parseFloat(String(m[1]).replace(/,/g,'')); return isNaN(v)?null:v; }
  function press(ev){
   try{
    if(!on()) return;
    var t=ev.target; if(!t||!t.closest) return;
    var b=t.closest('.numpad .input-button'); if(!b) return;
    var d=(b.innerText||'').trim(); if(!/^[0-9]$/.test(d)) return;
    var a=avail(); if(a===null) return;
    var cur=selLine();
    if(cur!==lastSel){ lastSel=cur; buf=''; }
    buf+=d;
    var v=parseFloat(buf);
    if(!isNaN(v)&&v>a){ ev.preventDefault(); ev.stopPropagation(); buf=buf.slice(0,-1); ST.capBlocked=(ST.capBlocked||0)+1; }
   }catch(x){}
  }
  try{ AELQ.call(window,'mousedown',press,true); AELQ.call(window,'click',press,true); }catch(x){}
 })();
})();

}catch(e){}
