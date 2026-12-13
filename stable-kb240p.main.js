/* 2.14.240 fills the row kb201 marks with the till's own selection colour rgb(211,231,243), and follows
the cursor synchronously: the fill is redone on every key event and on every DOM change of the list, with
a periodic pass only as a safety net. It never picks or moves a row, and it removes any inline background
from every other row and cell so nothing but that one row carries colour. */
(function(){
 if(window.__px240)return; window.__px240=1;
 var SEL='posx-kb201-sel',C='rgb(211, 231, 243)',busy=0,seq=0,pending=0;
 var ST={runs:0,keep:0,painted:0,err:null,ev:0};
 try{ window.__px240State=ST; }catch(x){}
 var order=new WeakMap();
 function scn(){ return document.querySelector('.product-screen')||document; }
 function lst(){ return scn().querySelector('.product-list'); }
 function rws(){ return [].slice.call(scn().querySelectorAll('tr[data-product-id]')); }
 function strip(e){ try{ if(e.style&&e.style.getPropertyValue('background-color')) e.style.removeProperty('background-color'); if(e.style&&e.style.getPropertyValue('background')) e.style.removeProperty('background'); }catch(x){} }
 function settle(){
  if(busy){ pending=1; return; } busy=1; ST.runs++;
  try{
   if(!lst()) return;
   var r=rws(),i,e,keep=null,best=-1;
   for(i=0;i<r.length;i++){ if(r[i].classList.contains(SEL)){ var s=order.get(r[i])||0; if(s>best){best=s;keep=r[i];} } }
   for(i=0;i<r.length;i++){ e=r[i];
    if(e===keep) continue;
    if(keep&&e.contains&&e.contains(keep)) continue;
    strip(e);
    var kids=e.querySelectorAll('*');
    for(var j=0;j<kids.length;j++){ if(kids[j].getAttribute&&kids[j].getAttribute('style')) strip(kids[j]); } }
   ST.keep=keep?1:0;
   if(!keep) return;
   if(window.getComputedStyle(keep).backgroundColor!==C){ keep.style.setProperty('background-color',C,'important'); ST.painted++; }
  }catch(x){ ST.err=String(x&&x.message||x); }
  finally{ busy=0; if(pending){ pending=0; setTimeout(settle,0); } }
 }
 var AEL=EventTarget.prototype.addEventListener;
 function soon(){ try{ Promise.resolve().then(settle); }catch(x){} settle(); try{ setTimeout(settle,0); }catch(x){} try{ requestAnimationFrame(settle); }catch(x){} try{ setTimeout(settle,60); }catch(x){} }
 function key(ev){ if(!ev)return; var k=ev.key; if(k!=='ArrowDown'&&k!=='ArrowUp'&&k!=='ArrowLeft'&&k!=='ArrowRight'&&k!=='PageUp'&&k!=='PageDown'&&k!=='Enter'&&k!=='Backspace')return; ST.ev++; if(!lst())return; soon(); }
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
  if(n-lastTick>=120){ lastTick=n; try{ settle(); if(lst()!==NODE) watch(); }catch(x){ ST.err='loop:'+x; } }
  try{ requestAnimationFrame(loop); }catch(x){}
 }
 try{ requestAnimationFrame(loop); }catch(x){ ST.err='raf:'+x; }
 setTimeout(function(){ watch(); settle(); },1000); setTimeout(function(){ watch(); settle(); },3000);
 settle();
})();
