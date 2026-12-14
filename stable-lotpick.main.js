/* 2.16.1 - the lot picker, on the till's own list.
   He picks an item with Down, presses Enter, and the system's lot list opens on the new cart line; he
   walks the lots with the arrows and presses Enter on the one he wants. Nothing here draws a list of
   its own: the list is the till's popup (.product_lot_line rows inside .modal-dialog), opened the way
   the mouse opens it - the line's own .line-lot icon - and the pick is the till's own row click and
   its own confirm button. What this adds is the keyboard: the first row is highlighted as the popup
   opens, Up and Down move the highlight, Enter takes the highlighted row. */
(function(){
 if(window.__pxLotPick) return; window.__pxLotPick=1;
 /* switch: data-posx-lotpick="off" on <html> stops the whole picker, for isolating it in a measurement. */
 function enabled(){ try{ return document.documentElement.getAttribute('data-posx-lotpick')!=='off'; }catch(e){ return true; } }
 /* the line's lot icon is not the same element on every build: on a clean base it carries .line-lot,
   with his package it does not - measured - but its title is "رقم الدفعة الخاص بالمنتج صحيح" in both.
   the title is what is looked for, and the class is kept as the second way in. */
 var ROW='.product_lot_line', ICON='i[title*="رقم الدفعة"],.line-lot', POP='.modal-dialog';
 var idx=-1, seen=0, armed=0;
 function popup(){
  try{
   var d=document.querySelectorAll(POP),i;
   for(i=0;i<d.length;i++){ if(d[i].getBoundingClientRect().width>2 && d[i].querySelector(ROW)) return d[i]; }
  }catch(e){}
  return null;
 }
 function rows(){ try{ var p=popup(); return p?[].slice.call(p.querySelectorAll(ROW)):[]; }catch(e){ return []; } }
 function paint(){
  var rs=rows(),i;
  for(i=0;i<rs.length;i++){
   var on=(i===idx);
   try{
    rs[i].style.outline=on?'2px solid #1565c0':'';
    rs[i].style.outlineOffset=on?'-2px':'';
    rs[i].style.backgroundColor=on?'rgba(21,101,192,0.12)':'';
   }catch(e){}
  }
  try{ window.__pxLotPickIdx=idx; window.__pxLotPickRows=rs.length; }catch(e){}
 }
 function click(el){
  try{
   el.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true}));
   el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,cancelable:true}));
   el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
   return true;
  }catch(e){ try{ el.click(); return true; }catch(e2){ return false; } }
 }
 function pick(){
  var rs=rows(); if(idx<0||idx>=rs.length) return false;
  /* the quantity he typed is his, not the lot's: it is read before the pick and written back after the
     till has applied the lot, because applying a lot rewrites the line's quantity to that lot's stock. */
  var keepQty=null, keepLine=null;
  try{
   var o=window.posmodel&&window.posmodel.get_order&&window.posmodel.get_order();
   if(o){ var ls=o.get_orderlines?o.get_orderlines():[], sl=(o.get_selected_orderline?o.get_selected_orderline():null);
     var ix=sl?ls.indexOf(sl):ls.length-1; keepLine=ls[ix]||null;
     if(keepLine) keepQty=keepLine.get_quantity(); }
  }catch(e){ keepQty=null; keepLine=null; }
  var r=rs[idx];
  click(r);
  /* the till's own confirm, pressed the way the mouse presses it, once the row has taken the click */
  setTimeout(function(){
   try{
    var p=popup(); if(!p) return;
    var c=p.querySelector('.button.confirm')||p.querySelector('.confirm');
    if(c) click(c);
    /* the till's confirm rewrites the line's quantity to the chosen lot's stock; the number he typed is
       his, so it is written back after the confirm has settled - more than once, because the till applies
       the lot asynchronously and a single write can land before it. */
    if(keepLine && keepQty!==null && keepQty>0){
     [300,700,1300].forEach(function(ms){
      setTimeout(function(){
       try{
        var got=0; try{ got=keepLine.get_quantity(); }catch(e){ got=0; }
        if(Math.abs(got-keepQty)>0.0001){ keepLine.set_quantity(keepQty,'keep price'); }
        try{ window.__pxLotKeptQty=keepQty; window.__pxLotKeptAt=Date.now(); }catch(e){}
       }catch(e){}
      },ms);
     });
    }
   }catch(e){}
  },140);
  return true;
 }
 function openFor(line){
  try{
   var ic=line&&line.querySelector(ICON);
   if(!ic) return false;
   click(ic);
   return true;
  }catch(e){ return false; }
 }
 /* the popup is the till's: as soon as one with lot rows is on screen, the first row is highlighted. */
 function sync(){
  var p=popup();
  if(p){ if(idx<0){ idx=0; paint(); } return; }
  if(idx!==-1){ idx=-1; }
 }
 setInterval(sync,200);
 /* after an add, open the list on the line that just arrived - only for a line that carries a lot icon,
   which is how a lot-tracked product announces itself. */
 /* the till appends the line's saved lot by itself, so the line arrives carrying a lot even when
   nothing of ours hands one over. his choice is the one that must land, so the lot the till put there
   is taken off before the list opens, and the list starts empty. */
 function clearLots(){
  try{
   var o=window.posmodel&&window.posmodel.get_order&&window.posmodel.get_order();
   if(!o) return false;
   var ls=o.get_orderlines?o.get_orderlines():[], sl=(o.get_selected_orderline?o.get_selected_orderline():null);
   var ix=sl?ls.indexOf(sl):ls.length-1;
   var l=ls[ix];
   if(!l||!l.setPackLotLines) return false;
   if(!l.pack_lot_lines||!l.pack_lot_lines.length) return false;
   l.setPackLotLines({modifiedPackLotLines:{},newPackLotLines:[]});
   try{ window.__pxLotCleared=(window.__pxLotCleared||0)+1; }catch(e){}
   return true;
  }catch(e){ return false; }
 }
 function selLine(){
  try{
   var o=window.posmodel&&window.posmodel.get_order&&window.posmodel.get_order();
   if(!o) return null;
   var ls=o.get_orderlines?o.get_orderlines():[], sl=(o.get_selected_orderline?o.get_selected_orderline():null);
   var ix=sl?ls.indexOf(sl):ls.length-1;
   var els=document.querySelectorAll('.order-container .orderline');
   if(!els.length) return null;
   return els[ix]||els[els.length-1]||null;
  }catch(e){ return null; }
 }
 function watchCart(){
  try{
   if(!enabled()) return;
   try{ (window.__pxLotDbg=window.__pxLotDbg||[]).push('tick:'+document.querySelectorAll('.order-container .orderline').length+'/'+seen); if(window.__pxLotDbg.length>40) window.__pxLotDbg.shift(); }catch(e){}
   var ls=document.querySelectorAll('.order-container .orderline');
   if(ls.length===seen) return;
   var grew=ls.length>seen;
   seen=ls.length;
   if(!grew||!ls.length) return;
   armed=Date.now();
   /* the line's lot icon is drawn a moment after the line itself, so it is looked for, not assumed:
      the click happens as soon as the icon is there, and is given up on after two seconds. */
   var tries=0;
   var go=function(){
    try{
     /* if he starts typing a quantity instead of picking a lot, the list never opens: the digits are his
        and the till's own quantity path owns them. measured: opening the list and leaving it rewrites the
        line's quantity to the lot's stock on the next Enter. */
     var sq0=null; try{ sq0=window.__pxSeqState?window.__pxSeqState():null; }catch(e){ sq0=null; }
     if(sq0&&sq0.at&&sq0.at>=armed) return;
     try{ (window.__pxLotDbg=window.__pxLotDbg||[]).push('go'+tries+':pop='+(popup()?1:0)+':ic='+((selLine()&&selLine().querySelector(ICON))?1:0)); }catch(e){}
     if(Date.now()-armed>3000) return;
     if(popup()){ idx=0; paint(); return; }
     /* the line the till itself has selected, found fresh on every attempt: the rows are rebuilt after
        an add, so a row remembered from before the redraw can be a detached node with no icon. */
     var ln=selLine()||ls[ls.length-1];
     /* the line's lot is left alone. taking it off first made the till re-apply one on the next Enter and
        cap the quantity to that lot's stock - measured: 5 became 2. the list opens on the line as it is,
        and a row he confirms replaces the lot. */
     var ic=ln?ln.querySelector(ICON):null;
     if(ic){
      openFor(ln);
      setTimeout(function(){ try{ if(popup()){ idx=0; paint(); } }catch(e){} },200);
     }
    }catch(e){}
    if(++tries<24) setTimeout(go,150);
   };
   setTimeout(go,180);
  }catch(e){}
 }
 setInterval(watchCart,250);
 window.addEventListener('keydown', function(ev){
  try{
   if(!ev) return;
   if(!enabled()) return;
   var p=popup(); if(!p) return;
   if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey) return;
   var rs=rows(); if(!rs.length) return;
   /* a digit is his quantity: the list gets out of the way with its own cancel and the key goes through
      untouched. nothing is written back here - the number is the till's to write, and a write-back of
      ours would overwrite it (measured: it left 1 where he typed 5). */
   if(/^[0-9]$/.test(String(ev.key||''))){
    try{ var cd=p.querySelector('.button.cancel')||p.querySelector('.cancel'); if(cd) click(cd); }catch(e){}
    idx=-1;
    return;
   }
   if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){
    ev.preventDefault(); ev.stopPropagation(); try{ev.stopImmediatePropagation();}catch(e){}
    if(idx<0) idx=0;
    else idx=((idx+(ev.key==='ArrowDown'?1:-1))%rs.length+rs.length)%rs.length;
    paint();
    return;
   }
   /* Enter is the till's own confirm button and Esc is its own cancel button: the keys are mapped to the
     buttons the screen already has, nothing else is interpreted here, and nothing of ours reads the
     quantity while this screen is up. */
   if(ev.key==='Enter'||ev.key==='NumpadEnter'){
    ev.preventDefault(); ev.stopPropagation(); try{ev.stopImmediatePropagation();}catch(e){}
    if(idx<0) idx=0;
    pick();
    return;
   }
   if(ev.key==='Escape'){
    ev.preventDefault(); ev.stopPropagation(); try{ev.stopImmediatePropagation();}catch(e){}
    try{ var cx=p.querySelector('.button.cancel')||p.querySelector('.cancel'); if(cx) click(cx); }catch(e){}
    idx=-1;
    return;
   }
  }catch(e){}
 }, true);
 try{ window.__pxLotPickOpen=function(){ var ls=document.querySelectorAll('.order-container .orderline'); return ls.length?openFor(ls[ls.length-1]):false; }; }catch(e){}
})();
