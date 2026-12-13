/* 2.14.247 = 2.14.246 + 2.14.245 in one module.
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
 if(window.__px247)return; window.__px247=1;
 var SEL='posx-kb201-sel',C='rgb(211, 231, 243)',OL='inset 0 3px 0 0 #000, inset 0 -3px 0 0 #000';
 var busy=0,seq=0,pending=0,order=new WeakMap(),holdPid=null,primed=0,lastSig='',lastCount=0,lastTouch=null;
 var ST={runs:0,keep:0,painted:0,adds:0,ev:0,hold:null,cart:0,steps:0,clicks:0,err:null};
 try{ window.__px247State=ST; }catch(x){}
 function scn(){ return document.querySelector('.product-screen')||document; }
 function lst(){ return scn().querySelector('.product-list'); }
 function rws(){ return [].slice.call(scn().querySelectorAll('tr[data-product-id]')); }
 function refundOpen(){ var s=document.querySelector('.refund_order_screen'); if(!s) return false; var b=s.getBoundingClientRect(); return b.width>2&&b.height>2; }
 function nc(v){ return String(v==null?'':v).replace(/\s+/g,'').toLowerCase(); }
 function isFill(v){ var n=nc(v); return n==='rgb(211,231,243)'||n==='#d3e7f3'; }
 function strip(e){ try{ if(e.style){ if(e.style.getPropertyValue('background-color')&&isFill(e.style.getPropertyValue('background-color'))) e.style.removeProperty('background-color'); if(e.style.getPropertyValue('box-shadow')) e.style.removeProperty('box-shadow'); } }catch(x){} }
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
   var r=rws(),i,e,keep=null;
   if(holdPid){ keep=rowByPid(holdPid); }
   if(!keep) keep=selRow();
   for(i=0;i<r.length;i++){ e=r[i];
    if(e!==keep){
     strip(e);
     if(e.classList.contains(SEL)) e.classList.remove(SEL);
    }
    var kids=e.querySelectorAll('*');
    for(var j=0;j<kids.length;j++){ if(kids[j].getAttribute&&kids[j].getAttribute('style')) strip(kids[j]); } }
   ST.keep=keep?1:0;
   if(!keep) return;
   if(!keep.classList.contains(SEL)){ keep.classList.add(SEL); order.set(keep,++seq); }
   if(keep.style.getPropertyValue('background-color')!==C){ keep.style.setProperty('background-color',C,'important'); ST.painted++; }
   var cs=lines(),ci,selLine=null,heldLine=null;
   var keepName=keep?norm(keep.innerText||''):'';
   for(ci=0;ci<cs.length;ci++){
    if(cs[ci].classList.contains('selected')) selLine=cs[ci];
    var nm=nameOf(cs[ci]);
    if(keepName&&nm&&keepName.indexOf(nm)>=0) heldLine=cs[ci];
   }
   var ae=document.activeElement,inCart=false,focusLine=null;
   try{ inCart=!!(ae&&ae.closest&&(ae.closest('.order-container')||(ae.classList&&ae.classList.contains('orderline')))); }catch(x){}
   try{ if(ae&&ae.closest) focusLine=ae.closest('.orderline'); }catch(x){}
   var cl=(holdPid&&heldLine)?heldLine:(focusLine||selLine);
   for(ci=0;ci<cs.length;ci++){
    if(cs[ci]!==cl){ try{ if(cs[ci].style){ cs[ci].style.removeProperty('box-shadow'); if(isFill(cs[ci].style.getPropertyValue('background-color'))) cs[ci].style.removeProperty('background-color'); } }catch(x){} }
   }
   if(inCart&&cl){ if(keep.style.getPropertyValue('box-shadow')) keep.style.removeProperty('box-shadow'); }
   else if(keep.style.getPropertyValue('box-shadow')!==OL){ keep.style.setProperty('box-shadow',OL,'important'); }
   if(cl){
    if(cl.style.getPropertyValue('background-color')!==C) cl.style.setProperty('background-color',C,'important');
    if(inCart){ if(cl.style.getPropertyValue('box-shadow')!==OL) cl.style.setProperty('box-shadow',OL,'important'); }
    else if(cl.style.getPropertyValue('box-shadow')) cl.style.removeProperty('box-shadow');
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
 function paintR(e){ if(!e||!e.style)return; if(e.style.getPropertyValue('background-color')!==C)e.style.setProperty('background-color',C,'important'); if(e.style.getPropertyValue('box-shadow')!==OL)e.style.setProperty('box-shadow',OL,'important'); }
 function unpaintR(e){ if(!e||!e.style)return; e.style.removeProperty('background-color'); e.style.removeProperty('box-shadow'); }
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
})();
