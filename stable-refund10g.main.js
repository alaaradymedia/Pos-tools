;/* 2.14.197 gate harness: a module gated through this can be stopped and started again at runtime.
   the module body registers its listeners and intervals inside begin/end, so off means the
   listeners are removed and the intervals cleared, not merely ignored. registrations that a module
   makes a moment after its body ends are still attributed to it, and while it is stopped they are
   refused outright, so a late init cannot sneak a listener back in. */
;(function(){
 var W=window;
 if(W.__posxGateH) return;
 var H=W.__posxGateH={feat:{},cap:null,late:null,lateUntil:0};
 var oWA=W.addEventListener,oDA=document.addEventListener,oWR=W.removeEventListener,oDR=document.removeEventListener,oSI=W.setInterval,oCI=W.clearInterval;
 function tgt(){ if(H.cap&&H.feat[H.cap]) return H.cap; if(H.late&&Date.now()<H.lateUntil&&H.feat[H.late]) return H.late; return null; }
 W.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['w',t,f,c]); if(H.feat[k].active===false) return; } return oWA.call(W,t,f,c); };
 document.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['d',t,f,c]); if(H.feat[k].active===false) return; } return oDA.call(document,t,f,c); };
 W.setInterval=function(f,ms){ var k=tgt(); var rec={f:f,ms:ms,id:null}; if(k&&H.feat[k].active===false){ H.feat[k].ivs.push(rec); return 0; } var id=oSI.call(W,f,ms); rec.id=id; if(k) H.feat[k].ivs.push(rec); return id; };
 function attr(n){ try{ return document.documentElement.getAttribute('data-posx-'+n); }catch(e){ return null; } }
 H.on=function(k){
  var s=H.feat[k]; if(!s) return true;
  if(attr('master')==='off') return false;
  for(var i=0;i<s.attrs.length;i++){ var v=attr(s.attrs[i]); if(v==='off') return false; if(v==='on') return true; }
  return true;
 };
 H.stop=function(k){
  var s=H.feat[k]; if(!s||!s.active) return;
  s.active=false; try{window.__posxLocked=true;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWR.call(W,r[1],r[2],r[3]); else oDR.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ try{ oCI.call(W,s.ivs[j].id); }catch(e){} }
 };
 H.start=function(k){
  var s=H.feat[k]; if(!s||s.active) return;
  s.active=true; try{window.__posxLocked=false;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWA.call(W,r[1],r[2],r[3]); else oDA.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ var v=s.ivs[j]; try{ v.id=oSI.call(W,v.f,v.ms); }catch(e){} }
 };
 H.watch=function(k){
  var s=H.feat[k]; if(!s||s.watched) return; s.watched=true;
  var names=['master'].concat(s.attrs);
  for(var i=0;i<names.length;i++){
   (function(n){ try{ oWA.call(W,'posx-'+n,function(){ if(H.on(k)) H.start(k); else H.stop(k); }); }catch(e){} })(names[i]);
  }
  try{
   var mo=new MutationObserver(function(){ if(H.on(k)) H.start(k); else H.stop(k); });
   mo.observe(document.documentElement,{attributes:true,attributeFilter:names.map(function(n){return 'data-posx-'+n;})});
  }catch(e){}
 };
 H.begin=function(k,attrs){
  if(!H.feat[k]) H.feat[k]={regs:[],ivs:[],active:true,attrs:attrs||[]};
  H.cap=k; H.late=null; H.watch(k); return H;
 };
 H.end=function(k){ H.cap=null; H.late=k; H.lateUntil=Date.now()+5000; if(!H.on(k)) H.stop(k); return H; };
 H.state=function(){ var o={}; for(var k in H.feat){ if(H.feat.hasOwnProperty(k)) o[k]={active:H.feat[k].active,regs:H.feat[k].regs.length,ivs:H.feat[k].ivs.length}; } return o; };
})();
;(function(){ window.__posxGateH.begin("refund10g",["nav"]); })();
;(function(){
'use strict';
function __posGate(){ try{ return (String(location.pathname||'').indexOf('/pos')===0)||!!document.querySelector('.pos-content'); }catch(e){ return false; } }
var __posRan=false, __posTries=0;
function __posBody(){
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the refund screen's search box, two things and nothing else:
   1. once Tab has put him on an order, Backspace takes him back to the box with everything in it
      already selected, so he types the next search straight away;
   2. a scanned code is caught on the way in when the box is not focused, and searched as a barcode,
      so scanning never depends on the caret.
   inside a text box every key is that box's own, and Esc, Tab and the scan path keep exactly the
   work they already do. the box itself opens exactly as it did before: this file does not touch
   the focus the POS gives it. */
(function(){
'use strict';
if(window.__posxRefundBack)return;window.__posxRefundBack=1;
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys',FOCUSCLS='posx-kb-focus';
var SCANGAP=140;
/* the same switch the other files read: off leaves the screen exactly as stock Odoo. */
function on(){
 try{var a=H.getAttribute(A);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(K);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
function shown(el){
 try{
  if(!el)return false;
  if(el.hidden===true)return false;
  if(el.classList&&el.classList.contains('oe_hidden'))return false;
  if(el.getClientRects){var r=el.getClientRects();if(r&&r.length)return true;}
  if(el.offsetParent!==null&&el.offsetParent!==undefined)return true;
  var b=el.getBoundingClientRect?el.getBoundingClientRect():null;
  return !!(b&&b.width>0&&b.height>0);
 }catch(e){}
 return false;
}
/* the refund screen only: the order-history screen is the POS's other ticket screen and is left
   alone. */
function screen(){
 try{
  var all=document.querySelectorAll('.ticket-screen'),i,sc;
  for(i=0;i<all.length;i++){
   sc=all[i];
   if(!sc.classList||!sc.classList.contains('refund_order_screen'))continue;
   if(sc.closest&&sc.closest('.sh_order_screen'))continue;
   if(!shown(sc))continue;
   return sc;
  }
 }catch(e){}
 return null;
}
function searchBox(){
 try{
  var sc=screen();if(!sc)return null;
  var b=sc.querySelector('.pos-search-bar input')||sc.querySelector('.search-box input');
  if(!b||!shown(b))return null;
  return b;
 }catch(e){return null;}
}
function popupOpen(){
 try{
  if(document.querySelector('.modal-dialog'))return true;
  if(document.querySelector('.popup'))return true;
  if(document.querySelector('.bi-popup'))return true;
 }catch(e){}
 return false;
}
/* a box takes its own keys: a letter is deleted, a letter is typed, nothing is taken from it. */
function typing(el){
 try{
  if(!el)return false;
  var t=String(el.tagName||'').toUpperCase();
  if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return true;
  if(el.isContentEditable)return true;
 }catch(e){}
 return false;
}
/* the order the cashier is standing on: the row the Tab walk marked. */
function markedRow(){
 try{
  var a=document.activeElement;
  if(!a||typing(a))return null;
  if(!a.classList||!a.classList.contains(FOCUSCLS))return null;
  return a;
 }catch(e){}
 return null;
}

/* ---------- 1. Backspace on an order goes back to the search ---------- */
function back(){
 try{
  if(!on())return false;
  var sc=screen();if(!sc)return false;
  var row=markedRow();if(!row)return false;
  var owner=row.closest?row.closest('.ticket-screen'):null;
  if(owner&&owner!==sc)return false;
  var b=searchBox();if(!b)return false;
  try{b.focus();}catch(e){}
  try{
   var v=String(b.value||'');
   if(v&&b.select){b.select();}
   else if(b.setSelectionRange){b.setSelectionRange(0,0);}
  }catch(e){}
  return true;
 }catch(e){}
 return false;
}
window.addEventListener('keydown',function(ev){
 try{
  if(!ev||(ev.key!=='Backspace'&&ev.code!=='Backspace'))return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
  if(!back())return;
  ev.preventDefault();
  ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
 }catch(e){}
},true);

/* ---------- 2. a scanned code is caught with no cursor in the box ---------- */
function refundSearch(){
 try{var a=window.__posxRefundSearch;return (a&&typeof a.fire==='function')?a:null;}catch(e){}
 return null;
}
function productByBarcode(code){
 try{
  var api=refundSearch();if(!api)return null;
  var c=api.comp?api.comp():null;
  var db=c&&c.env&&c.env.pos&&c.env.pos.db;
  if(!db||!code)return null;
  if(db.product_by_barcode&&db.product_by_barcode[code])return db.product_by_barcode[code];
  if(db.get_product_by_barcode)return db.get_product_by_barcode(code)||null;
 }catch(e){}
 return null;
}
function setBoxValue(b,v){
 try{
  var d=Object.getOwnPropertyDescriptor(window.HTMLInputElement&&HTMLInputElement.prototype,'value');
  if(d&&d.set)d.set.call(b,v);else b.value=v;
 }catch(e){try{b.value=v;}catch(e2){}}
}
var sbuf='',slast=0,scanAt=0;
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(!on())return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(!screen())return;
  if(popupOpen())return;
  var k=ev.key;
  if(!k||k.length!==1)return;
  if(typing(ev.target))return;
  if(typing(document.activeElement))return;
  var t=Date.now();
  if(t-slast>SCANGAP)sbuf='';
  slast=t;
  sbuf+=k;
  if(sbuf.length<3)return;
  if(!productByBarcode(sbuf))return;
  var b=searchBox();if(!b){sbuf='';return;}
  var api=refundSearch();if(!api){sbuf='';return;}
  var code=sbuf;
  sbuf='';
  scanAt=Date.now();
  setBoxValue(b,code);
  api.fire('PRODUCT_BARCODE',code);
 }catch(e){}
},true);
/* the Enter the reader sends at the end of a code belongs to the code, not to the screen. */
document.addEventListener('keydown',function(ev){
 try{
  if(!ev)return;
  if(ev.code!=='Enter'&&ev.code!=='NumpadEnter'&&ev.key!=='Enter')return;
  if(!scanAt)return;
  if(Date.now()-scanAt>400){scanAt=0;return;}
  scanAt=0;
  if(!on())return;
  if(!screen())return;
  ev.preventDefault();
  ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
 }catch(e){}
},true);

window.__posxRefundBackApi={back:back,on:on,row:markedRow,box:searchBox,barcode:productByBarcode};
}());

}
function __posStart(){ if(__posRan) return; if(!__posGate()) return; __posRan=true; try{ clearInterval(__posPoll); }catch(e){} try{ __posBody(); }catch(e){} }
__posStart();
var __posPoll=setInterval(function(){ __posTries++; if(__posTries>150){ try{clearInterval(__posPoll);}catch(e){} return; } __posStart(); }, 2000);
try{ window.addEventListener('hashchange',__posStart); }catch(e){}
})();

/* ---- re-applied from refund8: live product-name search, field list hidden (candidate, untested) ---- */
/*! © تصميم وتنفيذ علاء راضي · Alaa Rady · All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the refund screen's search: the POS opens it on "Barcode" and searches only when Enter is
   pressed, so the cashier had to open the list of search fields and pick "Product Name" every
   time. here the method is set by itself and nothing else changes: what he types is searched as
   a product name while he types, the list of search fields is never drawn, and a code or a
   scanner burst is left to the scan path that already searches it. the search is the POS's own
   search event, the orders and the refund stay the POS's work, and no other screen is touched. */
(function(){
'use strict';
if(window.__posxRefundSearch)return;window.__posxRefundSearch=1;
try{var P=String((window.location&&window.location.pathname)||'');if(P&&P.indexOf('/pos')<0)return;}catch(e){}
var H=document.documentElement,A='data-posx-keys',K='posx-keys';
var CSSID='posxRefundSearchCss',WAIT=150;
function on(){
 try{var a=H.getAttribute(A);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(K);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
function shown(el){
 try{
  if(!el)return false;
  if(el.hidden===true)return false;
  if(el.classList&&el.classList.contains('oe_hidden'))return false;
  if(el.getClientRects){var r=el.getClientRects();if(r&&r.length)return true;}
  if(el.offsetParent!==null&&el.offsetParent!==undefined)return true;
  var b=el.getBoundingClientRect?el.getBoundingClientRect():null;
  return !!(b&&b.width>0&&b.height>0);
 }catch(e){}
 return false;
}
/* the refund screen is the POS's own ticket screen; the order-history screen is another one and is
   left alone */
function screen(){
 try{
  var all=document.querySelectorAll('.ticket-screen'),i,sc;
  for(i=0;i<all.length;i++){
   sc=all[i];
   if(!sc.classList||!sc.classList.contains('refund_order_screen'))continue;
   if(sc.closest&&sc.closest('.sh_order_screen'))continue;
   if(!shown(sc))continue;
   return sc;
  }
 }catch(e){}
 return null;
}
function searchBox(){
 try{
  var sc=screen();if(!sc)return null;
  var b=sc.querySelector('.pos-search-bar input')||sc.querySelector('.search-box input');
  if(!b||!shown(b))return null;
  return b;
 }catch(e){return null;}
}
/* the POS's own SearchBar component: it is what turns a field name and a term into the POS's own
   search. Owl 2 keeps the component tree in odoo.__WOWL_DEBUG__.root.__owl__. */
function searchBarComp(){
 var found=null;
 try{
  var dbg=window.odoo&&window.odoo.__WOWL_DEBUG__;
  var root=dbg&&dbg.root;
  if(!root||!root.__owl__)return null;
  var seen=0;
  (function walk(f,d){
   if(!f||found||d>60||seen>4000)return;
   seen++;
   var c=f.component;
   if(c&&c.state&&c.state.selectedSearchFieldId!==undefined&&c.props&&c.props.config&&c.props.config.searchFields){found=c;return;}
   var ch=f.children||{};
   for(var k in ch)walk(ch[k],d+1);
  })(root.__owl__,0);
 }catch(e){}
 return found;
}
function style(){
 try{
  if(document.getElementById(CSSID))return;
  var st=document.createElement('style');
  st.id=CSSID;
  /* the list of search fields is not drawn on the refund screen at all */
  st.textContent='.ticket-screen.refund_order_screen .pos-search-bar .fields{display:none !important}';
  (document.head||document.documentElement).appendChild(st);
 }catch(e){}
}
/* one search, with the field named here and never with whatever the list had highlighted. the
   field the POS keeps for itself is put back as it was, so the POS's own Enter (the scan path)
   still searches barcodes exactly as it does today. */
function posEnter(box){
 /* the component could not be reached: the POS's own search is started the way a hand starts it,
    a keyup Enter in the box, and the field stays the POS's own. nothing is searched here. */
 try{
  if(!box)return false;
  var ev=null;
  try{ev=new KeyboardEvent('keyup',{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true,cancelable:true});}catch(e){ev=null;}
  if(!ev){try{ev=document.createEvent('KeyboardEvent');ev.initKeyboardEvent('keyup',true,true,window,'Enter',13);}catch(e2){ev=null;}}
  if(!ev)return false;
  box.dispatchEvent(ev);
  return true;
 }catch(e){}
 return false;
}
/* a barcode and an internal code are two different things, and neither is a name: each one is
   looked up in the POS's own products, and the product's name is what the order list is searched
   for. an internal code is never matched against a barcode and the other way round is only a
   fallback, so a code of one kind cannot land on a product of the other. */
function products(){
 try{
  var c=searchBarComp(),db=c&&c.env&&c.env.pos&&c.env.pos.db;
  if(!db)return [];
  if(db.products&&db.products.length)return db.products;
  if(db.product_by_id){var out=[],k;for(k in db.product_by_id){if(db.product_by_id[k])out.push(db.product_by_id[k]);}return out;}
 }catch(e){}
 return [];
}
function norm(s){return String(s||'').replace(/\s+/g,'').toUpperCase();}
var codeIx=null;
function add(map,key,p){
 if(!key||!p)return;
 if(!map[key])map[key]=[];
 if(map[key].indexOf(p)<0)map[key].push(p);
}
/* every product a code points at, not just the first one: two products can share a code, and then
   the code does not name one product and must not be read as if it did. */
function index(){
 if(codeIx)return codeIx;
 var ix={barcode:{},internal:{}},ps=products(),i,p;
 for(i=0;i<ps.length;i++){
  p=ps[i];if(!p)continue;
  add(ix.barcode,norm(p.barcode),p);
  add(ix.internal,norm(p.default_code),p);
 }
 try{
  var db=searchBarComp().env.pos.db;
  if(db&&db.product_by_barcode){for(var k in db.product_by_barcode){var q=db.product_by_barcode[k];if(q)add(ix.barcode,norm(k),q);}}
 }catch(e){}
 codeIx=ix;return ix;
}
function nameOf(p){
 try{return String(p&&(p.name||p.display_name)||'');}catch(e){}
 return '';
}
/* the distinct product names a code stands for. one name is a product; none is a code we know
   nothing about; more than one is an ambiguous code and is left alone rather than guessed. */
function namesFor(text,kind){
 var t=norm(text);if(!t)return [];
 var ix=index(),list=[];
 if(kind==='barcode')list=ix.barcode[t]||[];
 else list=ix.internal[t]||ix.barcode[t]||[];
 var names=[],i,n;
 for(i=0;i<list.length;i++){n=nameOf(list[i]);if(n&&names.indexOf(n)<0)names.push(n);}
 return names;
}
function productFor(text,kind){
 var names=namesFor(text,kind);
 if(names.length!==1)return null;
 var ix=index(),t=norm(text),list=(kind==='barcode'?ix.barcode[t]:ix.internal[t]||ix.barcode[t])||[];
 return list.length?list[0]:null;
}
/* one search, and it is always the Product Name field: a code is only ever a way to reach a
   product, never the term itself. a code that matches no product is not searched at all, so raw
   digits are never looked up as a name. the searched field and term stay in the POS's search
   details because the order list is drawn from them. */
function fire(field,term){
 try{
  var c=searchBarComp();
  if(!c)return posEnter(searchBox());
  var text=String(term||''),kind=field==='PRODUCT_BARCODE'?'barcode':'name',name='';
  var names=namesFor(text,kind);
  if(names.length===1)name=names[0];
  else if(names.length===0&&kind==='name')name=text;
  /* nothing is picked when a code stands for more than one product: an ambiguous code is not a
     product, and showing one of them would be a guess on his screen */
  if(!name)return false;
  try{if(c.state)c.state.showSearchFields=false;}catch(e){}
  c.trigger('search',{fieldName:'PRODUCT_NAME',searchTerm:name});
  return true;
 }catch(e){}
 return false;
}
/* a value that is digits only is a code, never a product name: the scan path keeps it and the
   name search never runs on it. a name always carries a letter. */
function isCode(v){
 var s=String(v||'').replace(/\s+/g,'');
 return /^[0-9]{4,}$/.test(s);
}
var timer=null,swallow=0;
try{
 /* a scanner lands its code in one burst and the scan path searches it; a hand types a name one
    key at a time. the two are told apart exactly as the scan path tells them apart (five keys
    within 60ms of each other, the whole run inside 300ms), so a scan is never searched twice. */
 var STAMPS=[],MINRUN=5,GAP=60,MAXSPAN=300;
 function scanLike(){
  try{
   var n=STAMPS.length;
   if(n<MINRUN)return false;
   var run=1,i;
   for(i=n-1;i>0;i--){if(STAMPS[i]-STAMPS[i-1]<=GAP)run++;else break;}
   if(run<MINRUN)return false;
   return (STAMPS[n-1]-STAMPS[n-1-(run-1)])<=MAXSPAN;
  }catch(e){}
  return false;
 }
 document.addEventListener('input',function(ev){
  try{
   if(!on())return;
   var b=searchBox();
   if(!b||!ev||ev.target!==b)return;
   var v=String(b.value||'').trim();
   if(timer){clearTimeout(timer);timer=null;}
   if(!v){STAMPS.length=0;return;}
   STAMPS.push(Date.now());
   if(STAMPS.length>14)STAMPS.shift();
   /* a burst is the scan path's, and it searches it; anything a hand types, a name or a code, is
      searched here by the product name the code belongs to */
   if(scanLike())return;
   timer=setTimeout(function(){
    timer=null;
    var bb=searchBox();
    if(!bb)return;
    var t=String(bb.value||'').trim();
    if(!t)return;
    fire(isCode(t)?'PRODUCT_BARCODE':'PRODUCT_NAME',t);
   },WAIT);
  }catch(e){}
 },true);
 document.addEventListener('keydown',function(ev){
  try{
   if(!ev||(ev.code!=='Enter'&&ev.code!=='NumpadEnter'))return;
   if(!on())return;
   var b=searchBox();
   if(!b||ev.target!==b)return;
   var v=String(b.value||'');
   if(!v)return;
   if(timer){clearTimeout(timer);timer=null;}
   var ok=isCode(v)?fire('PRODUCT_BARCODE',v):fire('PRODUCT_NAME',v);
   if(!ok)return;
   swallow=Date.now();
   ev.preventDefault();
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
  }catch(e){}
 },true);
 /* the POS searches on keyup; the Enter that was just answered here must not search a second time
    with the field the list had highlighted */
 document.addEventListener('keyup',function(ev){
  try{
   if(!ev||(ev.code!=='Enter'&&ev.code!=='NumpadEnter'))return;
   if(!swallow)return;
   if(Date.now()-swallow>400){swallow=0;return;}
   swallow=0;
   var b=searchBox();
   if(!b||ev.target!==b)return;
   ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
  }catch(e){}
 },true);
}catch(e){}
style();
window.__posxRefundSearch={on:on,box:searchBox,comp:searchBarComp,fire:fire,barcode:isCode,screen:screen,
 /* read-only: which product a code belongs to, and how many products carry a code at all. nothing
    is changed by asking. */
 product:productFor,nameOf:nameOf,names:namesFor,
 codes:function(){try{
  var ix=index(),k,dupB=[],dupI=[];
  for(k in ix.barcode){if(ix.barcode[k].length>1)dupB.push(k);}
  for(k in ix.internal){if(ix.internal[k].length>1)dupI.push(k);}
  return {barcodes:Object.keys(ix.barcode).length,internal:Object.keys(ix.internal).length,
   duplicateBarcodes:dupB.slice(0,5),duplicateInternal:dupI.slice(0,5)};
 }catch(e){return null;}}};
try{console.log('[POS refund search] loaded on',location.href);}catch(e){}
})();
;(function(){ window.__posxGateH.end("refund10g"); })();
