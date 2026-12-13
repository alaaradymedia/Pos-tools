/* 2.14.229p - selection fill guard for the kb201 keyboard module. Loaded after kb201.
   kb201 takes the selection fill from whatever the till paints on its own active row, and the
   till also paints a dark blue there, so the list row could end up dark while the cart's own
   line stayed light. This module keeps the marked row on the till's light selection tint: if the
   fill is not a light tint it is repainted with the colour the cart's selected line uses. */
(function(){
  if (window.__posxKb229p) return;
  window.__posxKb229p = 1;
  var SEL = '.posx-kb201-sel', CART = '.order-container .orderline.selected';
  var FALLBACK = 'rgb(211, 231, 243)';
  function lum(c){
    var m = String(c || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    if (!m) return 0;
    return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255;
  }
  function cartBg(){
    var rows = document.querySelectorAll(CART);
    for (var i = 0; i < rows.length; i++) {
      var b = getComputedStyle(rows[i]).backgroundColor;
      if (b && lum(b) > 0.55) return b;
    }
    return FALLBACK;
  }
  function fixEl(el, want){
    if (!el || !el.style) return false;
    var b = getComputedStyle(el).backgroundColor;
    if (lum(b) <= 0.55) { el.style.setProperty('background-color', want, 'important'); return true; }
    return false;
  }
  function fixAll(){
    var rows = document.querySelectorAll(SEL);
    if (!rows.length) return;
    var want = cartBg();
    for (var i = 0; i < rows.length; i++) fixEl(rows[i], want);
  }
  try {
    var mo = new MutationObserver(function(list){
      var want = null;
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'attributes' && m.target && m.target.nodeType === 1 && m.target.matches(SEL)) {
          if (want === null) want = cartBg();
          fixEl(m.target, want);
        } else if (m.addedNodes && m.addedNodes.length) {
          fixAll();
          return;
        }
      }
    });
    mo.observe(document.documentElement, {subtree: true, attributes: true, attributeFilter: ['style', 'class'], childList: true});
  } catch (e) {}
  setInterval(fixAll, 150);
  document.addEventListener('keyup', fixAll, true);
  document.addEventListener('keydown', fixAll, true);
})();
