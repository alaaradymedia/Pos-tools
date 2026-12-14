/* 2.15.8 - the stand-down. His till has an older full package installed, and that package injects its
   own modules at document_start on every load; the loader then injects this set on top, so the same
   tools ran twice and fought. His rule, from today: an update must remove the old completely, old and
   new must never run together.

   Every module in his installed package honours the same switch: `data-posx-<name>` on <html> with the
   value "off", plus an event `posx-<name>` that makes it re-read the switch. This file sets that
   switch for every embedded module the published set replaces, and re-asserts it, because an old
   module can write its own attribute back.

   The register below is the whole point: one row per embedded module, naming the published module
   that replaces it. A row goes in only when the published set really does that job; anything else
   stays live and must be reported as still live. */
(function(){
 if(window.__pxStanddown) return; window.__pxStanddown=1;

 /* embedded module, published module that replaces it */
 var REGISTER=[
  ['lguard','lot56z'],   /* the embedded stock guard refuses quantities our lot handling already covers */
  ['qty','lot56z']       /* the embedded quantity writer duplicates the typed-quantity path in lot56z */
 ];

 function keys(){
  var out=[],i;
  for(i=0;i<REGISTER.length;i++) out.push(REGISTER[i][0]);
  return out;
 }
 function apply(){
  try{
   var h=document.documentElement; if(!h) return;
   var ks=keys(),i,k,changed=false;
   for(i=0;i<ks.length;i++){
    k=ks[i];
    try{ if(h.getAttribute('data-posx-'+k)!=='off'){ h.setAttribute('data-posx-'+k,'off'); changed=true; } }catch(e){}
   }
   if(!changed) return;
   /* the event is what makes the old module re-read its own switch; it is sent on the window and on
      the document element, which is where the two shapes of that gate listen. */
   for(i=0;i<ks.length;i++){
    try{ window.dispatchEvent(new Event('posx-'+ks[i])); }catch(e){}
    try{ h.dispatchEvent(new Event('posx-'+ks[i])); }catch(e){}
   }
   try{ window.__pxStanddownAt=Date.now(); }catch(e){}
  }catch(e){}
 }
 /* what the page looks like from outside: which embedded switches are off, and which published
    module took each one's place. read by the diagnostics meter and by every measurement run. */
 try{
  window.__pxStanddownState=function(){
   var h=document.documentElement,out={},i;
   for(i=0;i<REGISTER.length;i++){
    var k=REGISTER[i][0];
    out[k]={off:(function(){try{return h.getAttribute('data-posx-'+k)==='off';}catch(e){return null;}})(),replacedBy:REGISTER[i][1]};
   }
   return out;
  };
 }catch(e){}

 apply();
 /* re-assert: every two seconds, and on every route change, because a reload of the POS shell or an
    old module writing its attribute back would otherwise undo it. */
 try{ setInterval(apply,2000); }catch(e){}
 try{ window.addEventListener('hashchange',apply); }catch(e){}
 try{ window.addEventListener('popstate',apply); }catch(e){}
 try{ document.addEventListener('visibilitychange',apply); }catch(e){}
 /* the POS switches screens by redrawing, not by navigating: a light watch on the body's children
    catches the new screen without touching any attribute (which would loop with apply). */
 try{
  if(window.MutationObserver && document.body){
   var n=0;
   new MutationObserver(function(){ n++; if(n%5===0) apply(); }).observe(document.body,{childList:true,subtree:false});
  }
 }catch(e){}
})();
