/* 2.14.231 - pane handoff for the kb201 keyboard module. Loaded after kb201.
   kb201 gives Up/Down to the cart only while the focus sits inside .order-container, and the till
   pulls the focus back to its own cart line after every key. The result was that Right cleared the
   list mark but the next Up/Down walked the list again. This module remembers which pane the cursor
   is in - Right means cart, Left means list, a click in either pane means that pane - and keeps the
   focus there after every key, so the first press in either direction is the right one. */
(function(){
  if (window.__posxKb231p) return;
  window.__posxKb231p = 1;
  var CART_ROW = '.order-container .orderline';
  var wantCart = false;
  function focusEl(el){
    if (!el || !el.focus) return false;
    try {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({preventScroll: true});
      return document.activeElement === el;
    } catch (e) { return false; }
  }
  function cartTarget(){
    var rows = document.querySelectorAll(CART_ROW), first = null;
    for (var i = 0; i < rows.length; i++) {
      if (!first) first = rows[i];
      if (rows[i].classList.contains('selected')) return rows[i];
    }
    return first;
  }
  function listTarget(){
    /* the marked row itself, the way kb201 focuses it - focusing the container instead made the
       next Down re-select the same row instead of stepping past it */
    var marked = document.querySelector('.posx-kb201-sel');
    if (marked) return marked;
    var row = document.querySelector('.product-list [data-product-id], .product-list-container [data-product-id]');
    if (row) return row;
    return document.querySelector('.product-list') || document.querySelector('.product-list-container');
  }
  function typing(t){
    return !!(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable));
  }
  function place(){
    if (wantCart) return focusEl(cartTarget());
    return focusEl(listTarget());
  }
  function placeSoon(){
    place();
    setTimeout(place, 40);
    setTimeout(place, 150);
  }
  document.addEventListener('mousedown', function(ev){
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('.order-container')) wantCart = true;
    else if (t.closest('.product-list') || t.closest('.product-list-container')) wantCart = false;
  }, true);
  document.addEventListener('keyup', function(ev){
    if (!ev || typing(ev.target)) return;
    if (ev.key === 'ArrowRight') { wantCart = true; placeSoon(); return; }
    if (ev.key === 'ArrowLeft') { wantCart = false; placeSoon(); return; }
    if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') placeSoon();
  }, true);
})();
