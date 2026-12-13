try{
/* 2.14.254: one mark only, gradient lines, the till keeps its own selection, cashier list cursor, optional quantity cap, fill and the two black lines together, on the one place he stands.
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
 if(window.__px257)return; window.__px257=1;
 var SEL='posx-kb201-sel',C='rgb(211, 231, 243)',OL='inset 0 3px 0 0 #000, inset 0 -3px 0 0 #000';
 var GIMG="url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%204.4'%20preserveAspectRatio='none'%3E%3Cpath%20d='M0,0%20L100,0%20L100.00,0.40%20L97.50,0.41%20L95.00,0.46%20L92.50,0.55%20L90.00,0.67%20L87.50,0.84%20L85.00,1.03%20L82.50,1.26%20L80.00,1.52%20L77.50,1.79%20L75.00,2.08%20L72.50,2.37%20L70.00,2.66%20L67.50,2.94%20L65.00,3.19%20L62.50,3.42%20L60.00,3.62%20L57.50,3.78%20L55.00,3.90%20L52.50,3.98%20L50.00,4.00%20L47.50,3.98%20L45.00,3.90%20L42.50,3.78%20L40.00,3.62%20L37.50,3.42%20L35.00,3.19%20L32.50,2.94%20L30.00,2.66%20L27.50,2.37%20L25.00,2.08%20L22.50,1.79%20L20.00,1.52%20L17.50,1.26%20L15.00,1.03%20L12.50,0.84%20L10.00,0.67%20L7.50,0.55%20L5.00,0.46%20L2.50,0.41%20L0.00,0.40%20Z'%20fill='%23000'/%3E%3C/svg%3E\"), url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%204.4'%20preserveAspectRatio='none'%3E%3Cpath%20d='M0,4.40%20L100,4.40%20L100.00,4.00%20L97.50,3.99%20L95.00,3.94%20L92.50,3.85%20L90.00,3.73%20L87.50,3.56%20L85.00,3.37%20L82.50,3.14%20L80.00,2.88%20L77.50,2.61%20L75.00,2.32%20L72.50,2.03%20L70.00,1.74%20L67.50,1.46%20L65.00,1.21%20L62.50,0.98%20L60.00,0.78%20L57.50,0.62%20L55.00,0.50%20L52.50,0.42%20L50.00,0.40%20L47.50,0.42%20L45.00,0.50%20L42.50,0.62%20L40.00,0.78%20L37.50,0.98%20L35.00,1.21%20L32.50,1.46%20L30.00,1.74%20L27.50,2.03%20L25.00,2.32%20L22.50,2.61%20L20.00,2.88%20L17.50,3.14%20L15.00,3.37%20L12.50,3.56%20L10.00,3.73%20L7.50,3.85%20L5.00,3.94%20L2.50,3.99%20L0.00,4.00%20Z'%20fill='%23000'/%3E%3C/svg%3E\")";
 function gradOn(e){ try{ if(!e||!e.style)return; e.style.setProperty('background-image',GIMG,'important'); e.style.setProperty('background-position','left top, left bottom','important'); e.style.setProperty('background-size','100% 3.3px, 100% 3.3px','important'); e.style.setProperty('background-repeat','no-repeat, no-repeat','important'); }catch(x){} }
 function gradOff(e){ try{ if(!e||!e.style)return; ['background-image','background-position','background-size','background-repeat'].forEach(function(p){ if(e.style.getPropertyValue(p)) e.style.removeProperty(p); }); }catch(x){} }
 var busy=0,seq=0,pending=0,order=new WeakMap(),holdPid=null,primed=0,lastSig='',lastCount=0,lastTouch=null,lastCart=null,normalBg=null;
 var ST={runs:0,mark:0,painted:0,lines:0,adds:0,ev:0,hold:null,cart:0,steps:0,clicks:0,err:null,cashier:-1};
 try{ window.__px257State=ST; }catch(x){}
 function scn(){ return document.querySelector('.product-screen')||document; }
 function lst(){ return scn().querySelector('.product-list'); }
 function rws(){ return [].slice.call(scn().querySelectorAll('tr[data-product-id]')); }
 function refundOpen(){ var s=document.querySelector('.refund_order_screen'); if(!s) return false; var b=s.getBoundingClientRect(); return b.width>2&&b.height>2; }
 function nc(v){ return String(v==null?'':v).replace(/\s+/g,'').toLowerCase(); }
 function isFill(v){ var n=nc(v); return n==='rgb(211,231,243)'||n==='#d3e7f3'; }
 function strip(e){ try{ if(e.style){ if(e.style.getPropertyValue('background-color')&&isFill(e.style.getPropertyValue('background-color'))) e.style.removeProperty('background-color'); if(e.style.getPropertyValue('box-shadow')) e.style.removeProperty('box-shadow'); gradOff(e); } }catch(x){} }
 function pidOf(e){ try{ return e&&e.getAttribute?e.getAttribute('data-product-id'):null; }catch(x){ return null; } }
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
   if(grew){ var np=pidFromName(addedName(prevParts))||lastTouch||pidOf(selRow()); if(np){ holdPid=np; ST.adds++; ST.hold=np; } }
   ST.cart=cnt;
   if(!lst()||refundOpen()) return;
   var r=rws(),i,e;
   var ae=document.activeElement,inCart=false,focusLine=null,aeInput=false;
   try{ inCart=!!(ae&&ae.closest&&(ae.closest('.order-container')||(ae.classList&&ae.classList.contains('orderline')))); }catch(x){}
   try{ if(ae&&ae.closest) focusLine=ae.closest('.orderline'); }catch(x){}
   try{ aeInput=!!(ae&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA'||ae.isContentEditable)); }catch(x){}
   var cursor=selRow();
   var cs=lines(),ci,selLine=null,heldLine=null;
   var hr=holdPid?rowByPid(holdPid):null;
   var keepName=hr?norm(hr.innerText||''):'';
   for(ci=0;ci<cs.length;ci++){
    if(cs[ci].classList.contains('selected')) selLine=cs[ci];
    var nm=nameOf(cs[ci]);
    if(keepName&&nm&&keepName.indexOf(nm)>=0) heldLine=cs[ci];
   }
   var aePad=false;
   try{ aePad=!!(ae&&(ae.closest&&ae.closest('.numpad')||(ae.classList&&ae.classList.contains('mode-button')))); }catch(x){}
   var target=null;
   if(inCart) target=selLine||focusLine||heldLine;
   else if(aePad) target=selLine||lastCart||heldLine;
   else if(aeInput) target=null;
   else target=cursor||heldLine||null;
   if(target&&lines().indexOf(target)>=0) lastCart=target;
   for(i=0;i<r.length;i++){ e=r[i];
    var kids=e.querySelectorAll('*');
    for(var j=0;j<kids.length;j++){ if(kids[j].getAttribute&&kids[j].getAttribute('style')) strip(kids[j]); }
    if(e!==target) strip(e); }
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
  if(k!=='ArrowDown'&&k!=='ArrowUp'&&k!=='ArrowLeft'&&k!=='ArrowRight'&&k!=='PageUp'&&k!=='PageDown'&&k!=='Enter'&&k!=='Backspace')return;
  ST.ev++;
  if(k==='Enter'){ var sr=selRow(); if(sr) lastTouch=pidOf(sr); }
  else if(k==='ArrowDown'||k==='ArrowUp'||k==='PageUp'||k==='PageDown'){ holdPid=null; ST.hold=null; }
  if(!lst())return; soon(); }
 try{ AEL.call(window,'keydown',key,true); AEL.call(window,'keyup',key,true); }catch(x){ ST.err='ae:'+x; }
 try{
  AEL.call(document,'mousedown',function(ev){ try{ var t=ev.target&&ev.target.closest?ev.target.closest('tr[data-product-id]'):null; if(t&&scn().contains(t)) lastTouch=pidOf(t); }catch(x){} settle(); },true);
  AEL.call(document,'mouseup',function(){ setTimeout(settle,0); },true);
  AEL.call(document,'click',function(){ setTimeout(settle,0); },true);
 }catch(x){ ST.err='mouse:'+x; }
 var OBS=null,NODE=null;
 function watch(){
  var l=lst(); if(!l) return;
  if(OBS){ try{ OBS.disconnect(); }catch(x){} OBS=null; }
  try{ OBS=new MutationObserver(function(ms){
    try{ for(var i=0;i<ms.length;i++){ var m=ms[i],t=m.target;
      if(t&&t.nodeType===1&&t.classList&&t.classList.contains(SEL)&&order.get(t)!==seq+1){ seq++; order.set(t,seq); }
      if(m.type==='childList'&&m.addedNodes&&m.addedNodes.length){ seq++; }
    } }catch(x){}
    settle();
   }); OBS.observe(l,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']}); }catch(x){ ST.err='obs:'+x; }
  NODE=l;
 }
 watch();
 var lastTick=0;
 function loop(){
  var n=Date.now();
  if(n-lastTick>=16){ lastTick=n; try{ settle(); if(lst()!==NODE) watch(); }catch(x){ ST.err='loop:'+x; } }
  try{ requestAnimationFrame(loop); }catch(x){}
 }
 try{ requestAnimationFrame(loop); }catch(x){ ST.err='raf:'+x; }
 setTimeout(function(){ watch(); settle(); },1000); setTimeout(function(){ watch(); settle(); },3000);
 settle();

 /* ---- refund screen cursor ---- */
 function rscr(){ var s=document.querySelector('.refund_order_screen'); if(!s) return null; var b=s.getBoundingClientRect(); return (b.width>2&&b.height>2)?s:null; }
 function rrows(){ var s=rscr(); return s?[].slice.call(s.querySelectorAll('tbody tr')):[]; }
 function rlines(){ return [].slice.call(document.querySelectorAll('.refund_order_screen .order-container .orderline')); }
 function paintR(e){ if(!e||!e.style)return; if(e.style.getPropertyValue('background-color')!==C)e.style.setProperty('background-color',C,'important'); gradOn(e); }
 function unpaintR(e){ if(!e||!e.style)return; e.style.removeProperty('background-color'); e.style.removeProperty('box-shadow'); gradOff(e); }
 function clearR(keep){ rrows().forEach(function(r){ if(r!==keep) unpaintR(r); }); rlines().forEach(function(l){ if(l!==keep) unpaintR(l); }); }
 function clickRow(r){ try{ ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(t){ r.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true,view:window})); }); ST.clicks++; }catch(x){ ST.err=String(x&&x.message||x); } }
 var ridx=null;
 function rstep(d){
  var rs=rrows(); if(!rs.length) return;
  if(ridx===null) ridx=0; else ridx=Math.max(0,Math.min(rs.length-1,ridx+d));
  var r=rs[ridx]; if(!r) return;
  clickRow(r); paintR(r); clearR(r); ST.steps++;
 }
 function rkey(ev){
  if(!ev)return; var k=ev.key;
  if(k!=='ArrowDown'&&k!=='ArrowUp'&&k!=='ArrowLeft'&&k!=='ArrowRight')return;
  if(!rscr()) return;
  if(k==='ArrowDown'){ rstep(1); ev.preventDefault(); ev.stopPropagation(); }
  else if(k==='ArrowUp'){ rstep(-1); ev.preventDefault(); ev.stopPropagation(); }
  else if(k==='ArrowRight'){ var ls=rlines(); if(!ls.length) ls=lines(); if(ls.length){ var l=ls[0]; l.setAttribute('tabindex','0'); try{ l.focus(); }catch(x){} paintR(l); clearR(l); ev.preventDefault(); ev.stopPropagation(); } }
  else if(k==='ArrowLeft'){ var rs=rrows(); if(ridx!==null&&rs[ridx]){ paintR(rs[ridx]); clearR(rs[ridx]); try{ rs[ridx].focus(); }catch(x){} ev.preventDefault(); ev.stopPropagation(); } }
 }
 try{ AEL.call(window,'keydown',rkey,true); }catch(x){ ST.err='rkey:'+x; }


 /* ---- cashier selection list: the till's own selection, with the two lines on it ----
   2.14.257: the root cause of "the arrows do nothing" was this file, not the screen. Our keydown sat
   on window capture and called stopPropagation, so the till's own cashier-list handler never saw the
   arrow: the screen moves its mark by putting the class `selected` on a `.selection-item` and its
   `scroll_cashier()` walks that class, so a swallowed key froze it while our own paint moved.
   This file now takes no key at all: it only makes sure one name carries the till's `selected` class
   when the list opens (exactly the fallback the screen itself uses), and it paints the two gradient
   lines on whichever name carries that class. Everything the arrows do is the screen's own work. */
 (function(){
  var STC={marks:0,seeded:0,err:null};
  try{ window.__px257Cashier=STC; }catch(x){}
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
     /* the one and only place this file writes the screen's own class: the list just opened and
        nothing carries it yet - the same fallback the screen itself uses on its first arrow */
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
