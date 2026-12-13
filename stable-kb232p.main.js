/* 2.14.234 - cart hold for the kb201 keyboard module. Loaded last.
   kb201 puts the cart's frozen line back on a 100 ms tick, so a key that lands between two ticks
   shows one line of movement first. This module holds the line from the moment the cart's own
   selection changes: a mutation observer on the cart rows plus a short animation-frame burst after
   every key. It only acts while the list has our mark, which is when the cart must not move. */
(function(){
  if (window.__posxKb232p) return;
  window.__posxKb232p = 1;
  var SEL = '.posx-kb201-sel', CART = '.order-container';
  var holdLine = null, holdScroll = null, hadMark = false;
  function order(){ try{ return window.posmodel && window.posmodel.get_order ? window.posmodel.get_order() : null; }catch(e){ return null; } }
  function marked(){ return !!document.querySelector(SEL); }
  function box(){ return document.querySelector(CART); }
  function capture(){
    var o = order(); if (!o) return;
    try{ holdLine = o.get_selected_orderline ? o.get_selected_orderline() : null; }catch(e){ holdLine = null; }
    var b = box(); holdScroll = b ? b.scrollTop : null;
  }
  function restore(){
    if (!hadMark || !holdLine) return;
    var o = order(); if (!o) return;
    var cur = null;
    try{ cur = o.get_selected_orderline ? o.get_selected_orderline() : null; }catch(e){ return; }
    if (cur !== holdLine){ try{ o.select_orderline(holdLine); }catch(e){} }
    var b = box();
    if (b && holdScroll !== null && Math.abs(b.scrollTop - holdScroll) > 1){ try{ b.scrollTop = holdScroll; }catch(e){} }
  }
  /* the baseline is taken the first time the list carries our mark, and again whenever the mark
     leaves and comes back - never while it is held, so the till's own drift cannot become the new
     baseline */
  setInterval(function(){
    var m = marked();
    if (m && !hadMark) capture();
    hadMark = m;
  }, 50);
  function burst(){
    restore();
    var n = 0;
    (function step(){ if (n++ > 8) return; restore(); requestAnimationFrame(step); })();
  }
  try{
    new MutationObserver(function(list){
      if (!hadMark) return;
      for (var i = 0; i < list.length; i++){
        var t = list[i].target;
        if (t && t.nodeType === 1 && t.closest && t.closest(CART)){ restore(); return; }
      }
    }).observe(document.documentElement, {subtree: true, attributes: true, attributeFilter: ['class'], childList: false});
  }catch(e){}
  document.addEventListener('keydown', function(ev){
    if (ev && hadMark && (ev.key === 'ArrowUp' || ev.key === 'ArrowDown' || ev.key === 'ArrowLeft')) burst();
  }, true);
  document.addEventListener('keyup', function(ev){
    if (ev && hadMark && (ev.key === 'ArrowUp' || ev.key === 'ArrowDown' || ev.key === 'ArrowLeft')) burst();
  }, true);
})();
