/* 2.14.244 fills the row kb201 marks with the till's own selection colour rgb(211,231,243), and follows
the cursor synchronously: the fill is redone on every key event and on every DOM change of the list, with
a periodic pass only as a safety net. It never picks or moves a row, and it removes any inline background
from every other row and cell so nothing but that one row carries colour. */
(function(){
 if(window.__px244)return; window.__px244=1;
 var SEL='posx-kb201-sel',C='rgb(211, 231, 243)',OL='inset 0 0 0 2px #000',busy=0,seq=0,pending=0;
 var ST={runs:0,keep:0,painted:0,err:null,ev:0};
 try{ window.__px244State=ST; }catch(x){}
 var order=new WeakMap();
 function scn(){ return document.querySelector('.product-screen')||document; }
 function lst(){ return scn().querySelector('.product-list'); }
 function rws(){ return [].slice.call(scn().querySelectorAll('tr[data-product-id]')); }
 function strip(e){ try{ if(e.style&&e.style.getPropertyValue('background-color')) e.style.removeProperty('background-color'); if(e.style&&e.style.getPropertyValue('background')) e.style.removeProperty('background'); if(e.style&&e.style.getPropertyValue('box-shadow')) e.style.removeProperty('box-shadow'); }catch(x){} }
 function settle(){
  if(busy){ pending=1; return; } busy=1; ST.runs++;
  try{
   if(!lst()) return;
   var r=rws(),i,e,keep=null,best=-1;
   for(i=0;i<r.length;i++){ if(r[i].classList.contains(SEL)){ var s=order.get(r[i])||0; if(s>best){best=s;keep=r[i];} } }
   if(!keep&&holdPid){ var hr=rowByPid(holdPid); if(hr){ hr.classList.add(SEL); keep=hr; } }
   for(i=0;i<r.length;i++){ e=r[i];
    if(e!==keep){ strip(e); }
    var kids=e.querySelectorAll('*');
    for(var j=0;j<kids.length;j++){ if(kids[j].getAttribute&&kids[j].getAttribute('style')) strip(kids[j]); } }
   ST.keep=keep?1:0;
   if(!keep) return;
   if(keep.style.getPropertyValue('background-color')!==C){ keep.style.setProperty('background-color',C,'important'); ST.painted++; }
   if(keep.style.getPropertyValue('box-shadow')!==OL){ keep.style.setProperty('box-shadow',OL,'important'); }
   var cls=document.querySelectorAll('.orderline'),ci,cl=null;
   for(ci=0;ci<cls.length;ci++){
    if(cls[ci].classList.contains('selected')){ cl=cls[ci]; }
    else { try{ if(cls[ci].style){ cls[ci].style.removeProperty('box-shadow'); if(cls[ci].style.getPropertyValue('background-color')===C) cls[ci].style.removeProperty('background-color'); } }catch(x){} }
   }
   if(cl){
    if(cl.style.getPropertyValue('background-color')!==C) cl.style.setProperty('background-color',C,'important');
    if(cl.style.getPropertyValue('box-shadow')!==OL) cl.style.setProperty('box-shadow',OL,'important');
   }
  }catch(x){ ST.err=String(x&&x.message||x); }
  finally{ busy=0; if(pending){ pending=0; setTimeout(settle,0); } }
 }
 var AEL=EventTarget.prototype.addEventListener;
 function soon(){ try{ Promise.resolve().then(settle); }catch(x){} settle(); try{ setTimeout(settle,0); }catch(x){} try{ requestAnimationFrame(settle); }catch(x){} try{ setTimeout(settle,60); }catch(x){} }
 var holdPid=null;
 function pidOf(e){ try{ return e&&e.getAttribute?e.getAttribute('data-product-id'):null; }catch(x){ return null; } }
 function rowByPid(p){ if(!p) return null; var r=rws(); for(var i=0;i<r.length;i++){ if(pidOf(r[i])===p) return r[i]; } return null; }
 function key(ev){ if(!ev)return; var k=ev.key;
  if(k!=='ArrowDown'&&k!=='ArrowUp'&&k!=='ArrowLeft'&&k!=='ArrowRight'&&k!=='PageUp'&&k!=='PageDown'&&k!=='Enter'&&k!=='Backspace')return;
  ST.ev++;
  if(k==='Enter'){ var kp=null,r0=rws(); for(var i=0;i<r0.length;i++){ if(r0[i].classList.contains(SEL)){ kp=pidOf(r0[i]); break; } } if(kp) holdPid=kp; }
  else if(k==='ArrowDown'||k==='ArrowUp'||k==='PageUp'||k==='PageDown') holdPid=null;
  if(!lst())return; soon(); }
 try{ AEL.call(window,'keydown',key,true); AEL.call(window,'keyup',key,true); }catch(x){ ST.err='ae:'+x; }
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
})();
