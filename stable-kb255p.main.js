;window.__posxSrc=window.__posxSrc||{};window.__posxSrc['kb255p']='STABLE-kb255p';
try{
/* 2.14.255: the tab rule, from Alaa's recording.
   With the search box empty, changing the stock tab starts the list from the top: the row our
   keyboard module was standing on is let go, and the list is put back at its first row, so the
   first Down press lands on the first item of the new tab instead of the item he was on in the
   old one. Left from the cart is not touched here: that path keeps the exact item he was on.
   The tab is recognised by what it says and by where it sits, never by one class of one build:
   the three labels (الكل / أصناف فيها رصيد / أصناف بدون رصيد) or the box that holds them under
   the search field. Nothing is recognised, nothing happens - a wrong click never moves a cursor.
   Nothing in this file writes an amount, a colour of its own, or the till's own selection. */
(function(){
 if(window.__posxKb255p) return; window.__posxKb255p=1;
 /* 2.15.5: the till is not always mounted under /pos - opened from the Odoo menu the same screen can live
    under another path. the gate is now the one the other modules already use: a /pos path, or the POS screen
    element being on the page. measured with the page served at a non-/pos path: before this the module
    returned here and did nothing, loaded and with no error. */
 /* 2.15.5: the gate is asked again every 500 ms for up to 60 s instead of once at document_start - at
    document_start neither .pos-content nor .product-screen exists yet, so a one-shot check can never pass
    on a page whose path does not start with /pos. */
 function __p255ok(){ try{ return String(location.pathname||'').indexOf('/pos')===0 || !!document.querySelector('.pos-content') || !!document.querySelector('.product-screen'); }catch(e){ return false; } }
 var __p255started=false;
 function __p255start(){ if(__p255started) return; __p255started=true; try{ __p255body(); }catch(e){} }
 function __p255wait(){ var n=0; var iv=setInterval(function(){ n++; if(__p255ok()){ clearInterval(iv); __p255start(); } else if(n>120){ clearInterval(iv); } },500); }
 function __p255body(){
 var SEL='posx-kb201-sel', BGATTR='data-posx201-bg', FILL='rgb(211, 231, 243)';
 var LABELS=['الكل','أصناف فيها رصيد','أصناف بدون رصيد'];
 var ST={clicks:0,resets:0,released:0,hook:0,err:null};
 try{ window.__px255State=ST; }catch(e){}
 function screenEl(){ try{ return document.querySelector('.product-screen')||document.querySelector('.pos-content'); }catch(e){ return null; } }
 function shown(el){ try{ if(!el) return false; var r=el.getBoundingClientRect(); return r.width>2&&r.height>2; }catch(e){ return false; } }
 function textOf(el){ return String((el&&el.innerText)||'').replace(/\s+/g,' ').trim(); }
 function searchBox(){
  try{
   var sc=screenEl(); if(!sc) return null;
   var ins=sc.querySelectorAll('input');
   for(var k=0;k<ins.length;k++){
    if(String(ins[k].placeholder||'').indexOf('المنتجات')>=0 && shown(ins[k])) return ins[k];
   }
   var c=sc.querySelector('.products-widget-control input, .products-widget input, .pos-search-bar input');
   if(c&&shown(c)) return c;
  }catch(e){}
  return null;
 }
 function searchEmpty(){ var b=searchBox(); if(!b) return true; return String(b.value||'').trim()===''; }
 /* the tab is one of the three labels, or anything inside the box that carries them */
 function isTab(el){
  try{
   var n=el, d=0;
   while(n && n.nodeType===1 && d<4){
    if(n.id==='__posxStock') return true;
    var t=textOf(n);
    if(t && t.length<=30){
     for(var i=0;i<LABELS.length;i++){ if(t===LABELS[i]) return true; }
    }
    n=n.parentElement; d++;
   }
  }catch(e){}
  return false;
 }
 function rows(){
  try{
   var sc=screenEl(); if(!sc) return [];
   var r=sc.querySelectorAll('.product-list tr[data-product-id], .product-list article.product, .product-list .product');
   var out=[];
   for(var i=0;i<r.length;i++){ if(shown(r[i])) out.push(r[i]); }
   return out;
  }catch(e){ return []; }
 }
 function unpaint(el){
  try{
   var v=el.getAttribute(BGATTR);
   if(v!==null){
    var p=v.split('|');
    if(!p[0]) el.style.removeProperty('background-color');
    else el.style.setProperty('background-color',p[0],p[1]||'');
    el.removeAttribute(BGATTR);
   } else if(el.style && String(el.style.getPropertyValue('background-color')).replace(/\s+/g,'')===String(FILL).replace(/\s+/g,'')){
    el.style.removeProperty('background-color');
   }
   if(el.style) el.style.removeProperty('box-shadow');
  }catch(e){}
 }
 function release(){
  try{
   var all=document.querySelectorAll('.'+SEL+', ['+BGATTR+']'), i;
   for(i=0;i<all.length;i++){ all[i].classList.remove(SEL); unpaint(all[i]); ST.released++; }
   var rs=rows();
   for(i=0;i<rs.length;i++){ if(rs[i].classList.contains(SEL)){ rs[i].classList.remove(SEL); unpaint(rs[i]); ST.released++; } }
  }catch(e){ ST.err=String(e&&e.message||e); }
 }
 function toTop(){
  try{
   var rs=rows(); if(!rs.length) return;
   var n=rs[0].parentElement;
   while(n && n!==document.body){
    var st=window.getComputedStyle(n);
    if(/(auto|scroll|overlay)/.test(String(st.overflowY||'')) && n.scrollHeight>n.clientHeight+1){ n.scrollTop=0; return; }
    n=n.parentElement;
   }
  }catch(e){ ST.err=String(e&&e.message||e); }
 }
 function standingPid(){
  /* the product he is standing on, by its own id: the tab rule follows the product, not the row */
  try{
   var all=document.querySelectorAll('.'+SEL+', ['+BGATTR+']'), i, p, c, k;
   for(i=0;i<all.length;i++){
    p=all[i].getAttribute&&all[i].getAttribute('data-product-id');
    if(p) return p;
    c=all[i].closest&&all[i].closest('[data-product-id]');
    if(c) return c.getAttribute('data-product-id');
    k=all[i].querySelector&&all[i].querySelector('[data-product-id]');
    if(k) return k.getAttribute('data-product-id');
   }
  }catch(e){}
  return null;
 }
 /* 2.14.261, Alaa's final tab rule: with the search box EMPTY a tab change drops the mark and the
    first Down starts at the first item of the new tab; while he is TYPING in the search box the
    mark follows the same product into the new tab, by product id, and is dropped if that product
    is not there. The old code returned early when the box was not empty, so nothing followed. */
 function reset(){
  if(!rows().length) return;
  if(!searchEmpty()){
   var pidTyping=standingPid();
   if(!pidTyping) return;
   ST.resets++;
   try{ if(window.__posxTabRestore) window.__posxTabRestore(pidTyping); }catch(e){}
   return;
  }
  ST.resets++;
  try{ if(window.__posxKb201Reset){ window.__posxKb201Reset(); ST.hook++; } }catch(e){ ST.err=String(e&&e.message||e); }
  release(); toTop();
 }
 function burst(){ reset(); setTimeout(reset,60); setTimeout(reset,200); setTimeout(reset,400); setTimeout(reset,700); }
 try{
  document.addEventListener('click', function(ev){
   try{
    var t=ev.target; if(!t) return;
    if(!isTab(t)) return;
    ST.clicks++;
    burst();
   }catch(e){ ST.err=String(e&&e.message||e); }
  }, true);
 }catch(e){ ST.err='ae:'+e; }
 }
 if(__p255ok()) __p255start(); else __p255wait();
})();

}catch(e){}
