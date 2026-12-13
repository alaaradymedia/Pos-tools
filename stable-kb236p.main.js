/* 2.14.236 keeps the cursor row filled with the till's own selection colour rgb(211,231,243).
kb201 marks the row, and something in the page paints each cell of it amber; with an empty cart the row
is marked and never coloured the till's way. This module only ever fills the row kb201 has already
marked (class posx-kb201-sel); it never picks or moves a row. Every tick it removes any inline cell or
row background on that row and on every other row, so nothing but that one row carries colour, and it
keeps its timer alive by leaving its hidden iframe in the page. */
(function(){
 if(window.__px236)return; window.__px236=1;
 var SEL='posx-kb201-sel',C='rgb(211, 231, 243)',busy=0;
 var ST={runs:0,keep:0,painted:0,err:null};
 try{ window.__px236State=ST; }catch(x){}
 function scn(){ return document.querySelector('.product-screen')||document; }
 function lst(){ return scn().querySelector('.product-list'); }
 function strip(e){ try{ e.classList.remove(SEL); if(e.style&&e.style.getPropertyValue('background-color')) e.style.removeProperty('background-color'); }catch(x){} }
 function settle(){
  if(busy) return; busy=1; ST.runs++;
  try{
   if(!lst()) return;
   var r=[].slice.call(scn().querySelectorAll('tr[data-product-id]')),keep=null,i,e;
   for(i=0;i<r.length;i++){ if(r[i].classList.contains(SEL)){ keep=r[i]; break; } }
   var all=[].slice.call(scn().querySelectorAll('tr[data-product-id][style*="background-color"], tr[data-product-id] [style*="background-color"], .'+SEL));
   for(i=0;i<all.length;i++){ e=all[i];
    if(e===keep) continue;
    if(keep&&e.contains&&e.contains(keep)) continue;
    strip(e); }
   ST.keep=keep?1:0;
   if(!keep) return;
   if(window.getComputedStyle(keep).backgroundColor!==C){ keep.style.setProperty('background-color',C,'important'); ST.painted++; }
  }catch(x){ ST.err=String(x&&x.message||x); }
  finally{ busy=0; }
 }
 var AEL=EventTarget.prototype.addEventListener;
 function key(ev){ if(!ev)return; var k=ev.key; if(k!=='ArrowDown'&&k!=='ArrowUp'&&k!=='ArrowLeft'&&k!=='ArrowRight')return; if(!lst())return; settle(); setTimeout(settle,60); }
 try{ AEL.call(window,'keydown',key,true); AEL.call(window,'keyup',key,true); }catch(x){ ST.err='ae:'+x; }
 var w=null;
 try{ var f=document.createElement('iframe'); f.setAttribute('style','display:none;width:0;height:0;border:0'); (document.documentElement||document.body).appendChild(f); w=f.contentWindow; }catch(x){ ST.err='if:'+x; }
 try{ if(w&&w.setInterval) w.setInterval(settle,200); }catch(x){ ST.err='iv:'+x; }
 function watch(){ var l=lst(); if(!l) return;
  try{ new MutationObserver(function(){ settle(); }).observe(l,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']}); }catch(x){} }
 watch(); setTimeout(watch,1000); setTimeout(watch,3000); setTimeout(settle,300);
})();
