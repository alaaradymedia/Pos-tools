/* 2.14.242 - the mark, rebuilt on one source of truth.
   The till's own selection is the only thing that paints a cart row: we never write a background colour
   on .order-container .orderline. In the cart we draw the two black lines on whichever row carries
   .selected, read-only decoration, nothing read back.
   The product list has no till selection, so there the mark is ours: one hard constant, the till's own
   selected-line colour, written together with the two lines in the same call. fill and lines are one
   write, so they cannot disagree.
   While the cursor is in the list the till's selected cart row still carries its own blue; that is
   suppressed by one scoped CSS rule so exactly one blue is on screen, behind a switch he can flip
   without a new build: data-posx-nativesel="off" on <html> turns the suppression off. */
(function(){
 if(window.__px241) return; window.__px241=1;
 var SEL='posx-kb201-sel', C='rgb(211, 231, 243)';
 var GIMG="url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%204.4'%20preserveAspectRatio='none'%3E%3Cpath%20d='M0,0%20L100,0%20L100.00,0.40%20L97.50,0.41%20L95.00,0.46%20L92.50,0.55%20L90.00,0.67%20L87.50,0.84%20L85.00,1.03%20L82.50,1.26%20L80.00,1.52%20L77.50,1.79%20L75.00,2.08%20L72.50,2.37%20L70.00,2.66%20L67.50,2.94%20L65.00,3.19%20L62.50,3.42%20L60.00,3.62%20L57.50,3.78%20L55.00,3.90%20L52.50,3.98%20L50.00,4.00%20L47.50,3.98%20L45.00,3.90%20L42.50,3.78%20L40.00,3.62%20L37.50,3.42%20L35.00,3.19%20L32.50,2.94%20L30.00,2.66%20L27.50,2.37%20L25.00,2.08%20L22.50,1.79%20L20.00,1.52%20L17.50,1.26%20L15.00,1.03%20L12.50,0.84%20L10.00,0.67%20L7.50,0.55%20L5.00,0.46%20L2.50,0.41%20L0.00,0.40%20Z'%20fill='%23000'/%3E%3C/svg%3E\"), url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%204.4'%20preserveAspectRatio='none'%3E%3Cpath%20d='M0,4.40%20L100,4.40%20L100.00,4.00%20L97.50,3.99%20L95.00,3.94%20L92.50,3.85%20L90.00,3.73%20L87.50,3.56%20L85.00,3.37%20L82.50,3.14%20L80.00,2.88%20L77.50,2.61%20L75.00,2.32%20L72.50,2.03%20L70.00,1.74%20L67.50,1.46%20L65.00,1.21%20L62.50,0.98%20L60.00,0.78%20L57.50,0.62%20L55.00,0.50%20L52.50,0.42%20L50.00,0.40%20L47.50,0.42%20L45.00,0.50%20L42.50,0.62%20L40.00,0.78%20L37.50,0.98%20L35.00,1.21%20L32.50,1.46%20L30.00,1.74%20L27.50,2.03%20L25.00,2.32%20L22.50,2.61%20L20.00,2.88%20L17.50,3.14%20L15.00,3.37%20L12.50,3.56%20L10.00,3.73%20L7.50,3.85%20L5.00,3.94%20L2.50,3.99%20L0.00,4.00%20Z'%20fill='%23000'/%3E%3C/svg%3E\")";
 /* 2.15.8: the till's own highlight on the cart's selected row is never suppressed. he said the row
    whitens the moment he goes back to the items list, which is exactly when the old suppression
    switched on; the cart row keeps whatever colour the till gives it, and we only add our own mark
    when the cursor is in the cart. the attribute is set here so the rule below can never apply. */
 try{ document.documentElement.setAttribute('data-posx-nativesel','off'); }catch(x){}
 var ST={runs:0,paintList:0,paintCart:0,err:null};
 try{ window.__px242State=ST; }catch(x){}
 function scn(){ return document.querySelector('.product-screen') || document; }
 function listRows(){ return [].slice.call(scn().querySelectorAll('.product-list .product, .product-list tr[data-product-id]')); }
 function cartRows(){ return [].slice.call(scn().querySelectorAll('.order-container .orderline')); }
 function css(){
  try{
   if(document.getElementById('posx242css')) return;
   var st=document.createElement('style'); st.id='posx242css';
   /* 2.15.9: the cart keeps its own colour (the rule above is inert - nativesel is off), and the LIST
      now loses the till's own highlight, hover included: he saw two light blue rows at once, ours on the
      row he stands on and the till's under his pointer, and he wants exactly one. our own fill is inline
      and important, so it still wins on the row we mark; every other list row is left plain, and the
      mouse still selects and adds exactly as before - this only stops the paint. */
   st.textContent='html:not([data-posx-nativesel="off"]) .order-container .orderline.selected{background-color:transparent !important;}'+
    '.product-list .product:hover,.product-list .product.selected,.product-list .product.oe_hover,'+
    '.product-list tr[data-product-id]:hover,.product-list tr[data-product-id].selected,'+
    '.product-list article.product:hover,.product-list article.product.selected'+
    '{background-color:transparent !important;}';
   (document.head||document.documentElement).appendChild(st);
  }catch(x){}
 }
 function gradOn(e){
  try{ if(!e||!e.style) return;
   /* written every pass - a re-render drops the inline image and the cached check kept it dropped. */
   e.style.setProperty('background-image',GIMG,'important');
   e.style.setProperty('background-position','0 2px, 0 calc(100% - 2px)','important');
   e.style.setProperty('background-size','100% 3.3px, 100% 3.3px','important');
   e.style.setProperty('background-repeat','no-repeat, no-repeat','important');
  }catch(x){}
 }
 function gradOff(e){ try{ if(!e||!e.style) return; ['background-image','background-position','background-size','background-repeat'].forEach(function(p){ if(e.style.getPropertyValue(p)) e.style.removeProperty(p); }); }catch(x){} }
 function fillOn(e){ try{ if(!e||!e.style) return; if(e.style.getPropertyValue('background-color')!==C) e.style.setProperty('background-color',C,'important'); }catch(x){} }
 function fillOff(e){ try{ if(!e||!e.style) return; if(e.style.getPropertyValue('background-color')===C) e.style.removeProperty('background-color'); }catch(x){} }
 /* the list mark: fill and lines in one call, one source (the constant) */
 function markList(e){ fillOn(e); gradOn(e); }
 function clearList(e){ fillOff(e); gradOff(e); }
 var cartN=-1, cartIdx=-1, cartTillIdx=-1, holdUntil=0, lastQ=[], seenAdd='', seenSeq=0, addUntil=0;
 function decorate(){
  ST.runs++;
  try{
   css();
   var i, keep=null, rows=listRows();
   for(i=0;i<rows.length;i++){ if(rows[i].classList.contains(SEL)){ keep=rows[i]; break; } }
   /* the mark is in the list only when the shared pane flag says the cursor is there. kb201 writes that
      flag in the same task it paints the row, so this cannot lag a frame behind. */
   /* 2.14.256: after an add the basket owns the mark for a moment even if the older keyboard module
      puts its list mark back - measured: the mark stayed in the list after a merge add. any Left press
      ends the window at once, so going back to the list is never delayed. */
   var listActive = !!keep && window.__posxPane !== 'cart' && Date.now() > addUntil;
   for(i=0;i<rows.length;i++){
    if(!listActive || rows[i]!==keep){
      clearList(rows[i]);
      /* the till's own highlight on a list row is taken away too, so exactly one blue is on screen.
         only the paint is suppressed - the row still takes the mouse and the click as before. */
      try{
       if(!native && getComputedStyle(rows[i]).backgroundColor===C){ rows[i].setAttribute('data-posx242hide','1'); rows[i].style.setProperty('background-color','transparent','important'); }
       else if(rows[i].getAttribute('data-posx242hide')!==null){ rows[i].removeAttribute('data-posx242hide'); rows[i].style.removeProperty('background-color'); }
      }catch(x){}
    } else if(rows[i].getAttribute('data-posx242hide')!==null){ rows[i].removeAttribute('data-posx242hide'); }
   }
   if(listActive){ markList(keep); ST.paintList++; }
   var cr=cartRows(), sel=null;
   for(i=0;i<cr.length;i++){ if(cr[i].classList.contains('selected')){ sel=cr[i]; break; } }
   /* 2.14.242b: the cart mark follows the line just added, not the till's stale selection. the till
      does not move its selection on an add through our click path (measured: three adds, its selected
      line stayed on the first). our own cursor: last line when the cart grows, the till's line when he
      moves with the arrows. we paint the blue and the lines on that row, one write, no colour read. */
   try{
    /* the cursor is an INDEX, never an element: the till rebuilds the cart rows on every add, so a
       remembered element goes stale and the mark falls back to the till's line. */
    var selIdx = sel ? cr.indexOf(sel) : -1;
    /* 2.14.252: an add that merges into an existing line does not grow the cart, so the count alone
       missed it and the mark stayed where it was. the line whose quantity went up is the line just
       added to - the mark goes there. */
    try{
     var q=[];
     for(i=0;i<cr.length;i++){ var qq=cr[i].getAttribute('data-posx242q')||''; q.push(qq); }
     var grewLine=-1;
     /* 2.14.255: the line just added to is read from the till's own add - the pid it put in the cart -
        not guessed from quantity deltas, which missed a merge into an existing line. */
     try{
      var la=String(window.__px242LastAdd||''), sq=Number(window.__px242AddSeq||0);
      if(la && sq!==seenSeq){
       seenSeq=sq;
       try{ var oo=window.posmodel&&window.posmodel.get_order&&window.posmodel.get_order();
         if(oo){ var ls2=oo.get_orderlines();
           for(var li=0;li<ls2.length;li++){ if(String(ls2[li].product&&ls2[li].product.id)===la) grewLine=li; } }
       }catch(e){}
      }
     }catch(e){}
     if(grewLine>=0 && grewLine<cr.length){ cartIdx=grewLine; holdUntil=Date.now()+600; addUntil=Date.now()+1200; try{ window.__posxPane='cart'; }catch(e){} }
    }catch(e){}
    if(cr.length>cartN){ cartIdx = cr.length-1; holdUntil = Date.now()+600; try{ window.__posxPane='cart'; }catch(e){} }
    else if(Date.now()>holdUntil && selIdx>=0 && selIdx!==cartTillIdx){ cartIdx = selIdx; }
    cartN=cr.length; cartTillIdx=selIdx;
    if(cartIdx>=0 && cartIdx<cr.length) sel=cr[cartIdx];
    else if(selIdx>=0){ cartIdx=selIdx; sel=cr[selIdx]; }
    /* 2.14.244: a cart with lines is never left unmarked - fall back to the till's line, then to the
       last line. "nothing marked anywhere" also stranded the next add. */
    if(!sel && cr.length){ cartIdx=cr.length-1; sel=cr[cartIdx]; }
    try{ window.__px242Dbg={ n:cr.length, cartN:cartN, idx:cartIdx, selIdx:selIdx, listActive:listActive }; }catch(x){}
   }catch(x){}
   if(!sel){
    /* the till's selected line by its own model - a row can be rebuilt without the class at the
       instant we look. this reads which line is selected, never a colour. */
    try{ var o=window.posmodel&&window.posmodel.get_order&&window.posmodel.get_order();
      var sl=o&&o.get_selected_orderline?o.get_selected_orderline():null;
      if(sl){ var ls=o.get_orderlines(); var ix=ls.indexOf(sl); if(ix>=0&&cr[ix]) sel=cr[ix]; }
    }catch(x){}
   }
   /* 2.15.8: the cart's own highlight is never suppressed, so the cart branch below always writes our
      own blue and the two lines together; the list keeps its suppression exactly as proven, because a
      second highlight beside our mark in the list would be a second mark on screen. */
   var native = false;
   for(i=0;i<cr.length;i++){
    if(!listActive && cr[i]===sel){
      /* the blue and the two lines in ONE write, from the same constant the list uses: one element,
         one source, so no frame can show one without the other. */
      fillOn(cr[i]); gradOn(cr[i]);
      try{ if(cr[i].getAttribute('data-posx242hide')!==null){ cr[i].removeAttribute('data-posx242hide'); } }catch(x){}
      ST.paintCart++;
    } else {
      /* a cart row we do not mark is left exactly as the till drew it: our lines and our fill come
         off, the till's own colour stays. nothing of ours writes transparent on a cart row any more. */
      gradOff(cr[i]);
      fillOff(cr[i]);
      try{ if(cr[i].getAttribute('data-posx242hide')!==null){ cr[i].removeAttribute('data-posx242hide'); } }catch(x){}
    }
   }
   try{ document.documentElement.setAttribute('data-posx-listmode', listActive?'1':'0'); }catch(x){}
  }catch(x){ ST.err=String(x&&x.message||x); }
 }
 /* 2.14.245: the cart's own step. the till's arrow handler moves ITS selected line, which is stale
    after an add, so Up from our cursor did nothing. our cursor moves here and the paint follows, in the
    same call - one source, one write, no call into the till. */
 try{
  window.__posxCartStep=function(dir){
   try{
    var cr=cartRows(); if(!cr.length) return false;
    if(cartN<1) cartN=cr.length;
    var n=(cartIdx<0?cr.length-1:cartIdx+dir);
    if(n<0) n=0; if(n>cr.length-1) n=cr.length-1;
    cartIdx=n; holdUntil=Date.now()+400;
    decorate();
    return true;
   }catch(x){ return false; }
  };
 }catch(x){}
 var lastSig='';
 function tick(){
  try{
   var sig='';
   try{ var l=document.querySelector('.product-list .'+SEL); sig=(l?(l.getAttribute('data-product-id')||'x'):'-')+'|'; }catch(x){}
   try{ var c=document.querySelector('.order-container .orderline.selected'); sig+=(c?String(c.getAttribute('data-orderline-id')||c.className||'x'):'-')+'|'+String(window.__posxPane); }catch(x){}
   /* every frame: a row the till re-rendered has lost our decoration even when its class is unchanged,
      so the paint is re-applied rather than remembered. measured: a signature check left the cart row
      blue without its lines for long stretches. */
   lastSig=sig; decorate();
  }catch(x){ ST.err='tick:'+String(x&&x.message||x); }
  try{ requestAnimationFrame(tick); }catch(x){}
 }
 try{ requestAnimationFrame(tick); }catch(x){}
 function observe(){
  try{
   var l=document.querySelector('.product-list'); if(l && !l.__px242o){ l.__px242o=1;
    new MutationObserver(function(){ decorate(); }).observe(l,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']}); }
   var c=document.querySelector('.order-container'); if(c && !c.__px242o){ c.__px242o=1;
    new MutationObserver(function(){ decorate(); }).observe(c,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']}); }
  }catch(x){ ST.err='obs:'+String(x&&x.message||x); }
 }
 try{ window.addEventListener('keydown', function(){ decorate(); }, true); }catch(x){}
 try{ window.addEventListener('keyup', function(){ decorate(); }, true); }catch(x){}
 /* bubble phase runs after the till's own key handler and still before the frame is painted, so the
    lines land in the same frame the till moves its selection. */
 try{ document.addEventListener('keydown', function(ev){ try{ if(ev&&ev.key==='ArrowLeft') addUntil=0; }catch(e){} decorate(); }, false); }catch(x){}
 try{ document.addEventListener('keyup', function(){ decorate(); }, false); }catch(x){}
 try{ document.addEventListener('click', function(){ decorate(); }, false); }catch(x){}
 setInterval(observe,1000); observe(); decorate();
 setTimeout(decorate,300); setTimeout(decorate,1200); setTimeout(decorate,3000);
})();
