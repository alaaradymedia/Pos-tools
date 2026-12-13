/* 2.14.231 - pane handoff for the kb201 keyboard module. Loaded after kb201.
   kb201 gives Up/Down to the cart only while the focus sits inside .order-container, and the till
   pulls the focus back to its own cart line after every key. The result was that Right cleared the
   list mark but the next Up/Down walked the list again, and one list step later the cart took the
   keys. This module keeps the focus on the pane the cursor is actually in: Right puts it in the
   cart, Left puts it in the list, and after every Up/Down it is put back where the mark says. */
(function(){
  if (window.__posxKb231p) return;
  window.__posxKb231p = 1;
  var SEL = '.posx-kb201-sel', CART = '.order-container .orderline';
  function focusEl(el){
    if (!el || !el.focus) return false;
    try {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({preventScroll: true});
      return document.activeElement === el;
    } catch (e) { return false; }
  }
  function cartTarget(){
    var rows = document.querySelectorAll(CART), first = null;
    for (var i = 0; i < rows.length; i++) {
      if (!first) first = rows[i];
      if (rows[i].classList.contains('selected')) return rows[i];
    }
    return first;
  }
  function listTarget(){
    return document.querySelector('.product-list') || document.querySelector('.product-list-container');
  }
  function typing(t){
    return !!(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable));
  }
  function toCart(){ return focusEl(cartTarget()); }
  function toList(){ return focusEl(listTarget()); }
  document.addEventListener('keyup', function(ev){
    if (!ev || typing(ev.target)) return;
    if (ev.key === 'ArrowRight') {
      toCart();
      [40, 120, 250, 400].forEach(function(ms){ setTimeout(toCart, ms); });
      return;
    }
    if (ev.key === 'ArrowLeft') { toList(); setTimeout(toList, 40); return; }
    if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') {
      var keep = function(){ if (document.querySelector(SEL)) toList(); else toCart(); };
      keep();
      setTimeout(keep, 40);
    }
  }, true);
})();
