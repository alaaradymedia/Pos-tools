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
;(function(){ window.__posxGateH.begin("keys199",["backspace", "delete"]); })();
(function(){
if(window.__posxK199)return;window.__posxK199=1;
if(location.pathname.indexOf('/pos')!==0)return;
function on(k){try{if(document.documentElement.getAttribute('data-posx-'+k)==='off')return false;if(localStorage.getItem('posx-'+k)==='off')return false;}catch(e){}return true;}
function take(ev){try{ev.preventDefault();ev.stopPropagation();}catch(e){}try{ev.stopImmediatePropagation();}catch(e){}}
/* ---- the product list: Down and Up walk it, Enter picks the row the walk stands on ---- */
var lastTile=null,lastTileIdx=-1,lastPid=null,swallowUp=0,enterSyncGen=0;
function visTiles(){
 try{
  var all=[].slice.call(document.querySelectorAll('article.product, .product, tr[data-product-id], [data-product-id]')),out=[],seen={},i,el,pid,r;
  for(i=0;i<all.length;i++){
   el=all[i];
   /* the drawn row first, then the product: the theme keeps a card and a table row for the same
      item in the page, and only one of the two is on the screen. keeping the first one met the
      hidden card in the rows view and the walk saw an empty list. */
   r=el.getBoundingClientRect();
   if(!(r&&r.width>0&&r.height>0))continue;
   pid=el.getAttribute?el.getAttribute('data-product-id'):null;
   /* one product is one step: the theme can draw the same item as a card and as a row */
   if(pid!==null&&pid!==''){if(seen[pid])continue;seen[pid]=1;}
   out.push(el);
  }
  return out;
 }catch(e){return [];}
}
function tileOf(el){try{return el&&el.closest?el.closest('article.product, .product, tr[data-product-id], [data-product-id]'):null;}catch(e){return null;}}
function pidOf(el){try{var t=tileOf(el);return t&&t.getAttribute?t.getAttribute('data-product-id'):null;}catch(e){return null;}}
function indexOfPid(ts,pid){
 try{for(var i=0;i<ts.length;i++){if(ts[i].getAttribute&&ts[i].getAttribute('data-product-id')===String(pid))return i;}}catch(e){}
 return -1;
}
/* one scroll rule for every panel. the cursor keeps a margin of rows above and below it, so the
   list does not creep one row at a time: nothing moves until he crosses into the margin, then the
   panel jumps a comfortable chunk and he is back in open space. at the true ends the panel sits
   flush at its own end, so the last row reaches the bottom edge and the first the top. */
var SCROLLOFF=3;
function scrollBox(el){
 try{
  var n=el&&el.parentNode;
  while(n&&n!==document.body&&n.nodeType===1){
   try{
    var oy='';
    try{oy=String((window.getComputedStyle&&window.getComputedStyle(n)||{}).overflowY||'');}catch(e){}
    if(n.scrollHeight>n.clientHeight+2&&(oy==='auto'||oy==='scroll'||oy==='overlay'))return n;
   }catch(e){}
   n=n.parentNode;
  }
 }catch(e){}
 return null;
}
function scrollToRow(el,dir){
 try{
  if(!el)return;
  var box=scrollBox(el);
  if(!box){try{el.scrollIntoView({block:dir>0?'end':'start'});}catch(e){try{el.scrollIntoView();}catch(e2){}}return;}
  var er=el.getBoundingClientRect?el.getBoundingClientRect():null;
  var br=box.getBoundingClientRect?box.getBoundingClientRect():null;
  var top,h,H=box.clientHeight,maxTop=box.scrollHeight-H;
  if(er&&br){top=(er.top-br.top)+box.scrollTop;h=er.height||0;}
  else{top=0;var p=el;while(p&&p!==box){top+=(p.offsetTop||0);p=p.offsetParent;}h=el.offsetHeight||0;}
  if(!h)h=40;
  var rowH=h;
  if(top+h>=box.scrollHeight-2){if(box.scrollTop!==maxTop)box.scrollTop=maxTop;return;}
  if(top<=2){if(box.scrollTop!==0)box.scrollTop=0;return;}
  var visible=Math.max(1,Math.floor(H/rowH));
  var keep=Math.max(1,Math.min(SCROLLOFF,Math.floor((visible-1)/3)));
  var margin=keep*rowH;
  var viewTop=box.scrollTop,viewBottom=viewTop+H;
  if(top-margin<viewTop){
   var up=Math.max(0,top-Math.floor((H-h)*2/3));
   if(up!==viewTop)box.scrollTop=up;
   return;
  }
  if(top+h+margin>viewBottom){
   var dn=Math.min(maxTop,top-Math.floor((H-h)/3));
   if(dn!==viewTop)box.scrollTop=dn;
  }
 }catch(e){}
}
function focusTile(t,dir){
 try{
  if(!t)return false;
  if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');
  t.focus({preventScroll:true});
  scrollToRow(t,dir>0?1:-1);
  if(document.activeElement===t){
   lastTile=t;panel='list';
   var pid=pidOf(t);if(pid!==null&&pid!=='')lastPid=pid;
   var ts=visTiles();var ix=ts.indexOf(t);if(ix>=0)lastTileIdx=ix;
   return true;
  }
  return false;
 }catch(e){return false;}
}
function searchBox(){
 try{
  var ins=document.querySelectorAll('input'),i;
  for(i=0;i<ins.length;i++){var ph=String(ins[i].placeholder||'');if(ph.indexOf('\u0627\u0644\u0628\u062d\u062b')>=0)return ins[i];}
 }catch(e){}
 return null;
}
function inSearch(el){
 try{var sb=searchBox();return !!(el&&(el===sb||(el.closest&&el.closest('.pos-search-bar'))));}catch(e){return false;}
}
function listStep(d){
 try{
  dropHold();
  if(popupUp())return false;
  var a=document.activeElement;
  if(typing(a)&&!inSearch(a))return false;
  var ts=visTiles();
  if(!ts.length)return false;
  var idx=ts.indexOf(tileOf(a));
  /* the row he stands on is remembered by its product id, and its place is worked out again at
     the moment of the key: the row element itself is replaced whenever the list is redrawn, so
     an index or a remembered element points at the wrong row after that. */
  if(idx<0&&lastPid!==null)idx=indexOfPid(ts,lastPid);
  if(idx<0&&lastTile)idx=ts.indexOf(lastTile);
  var n;
  if(idx<0)n=(d>0?0:ts.length-1);
  else{n=idx+d;if(n<0)n=0;if(n>ts.length-1)n=ts.length-1;}
  if(n!==idx||idx<0)focusTile(ts[n],d);
  swallowUp=Date.now()+400;
  return true;
 }catch(e){return false;}
}

/* ---- the discount popup: Left and Right switch the two modes, the cursor stays in the value ---- */
function discPopup(){try{return document.querySelector('.sh_discount_popup');}catch(e){return null;}}
function discRadios(p){try{return [].slice.call(p.querySelectorAll('.sh_custom_radio'));}catch(e){return [];}}
function discCur(rs){for(var i=0;i<rs.length;i++){var inp=rs[i].querySelector('input');if(inp&&inp.checked)return i;}return -1;}
function discValue(p){try{return p.querySelector('.sh_discount_value');}catch(e){return null;}}
function discStep(d){
 var p=discPopup();if(!p)return false;
 var rs=discRadios(p);if(rs.length<2)return false;
 var i=discCur(rs);if(i<0)i=0;
 var n=i+d;if(n<0)n=0;if(n>rs.length-1)n=rs.length-1;
 if(n!==i){try{rs[n].querySelector('input').click();}catch(e){}}
 var v=discValue(p);
 if(v){try{v.focus();var len=(v.value||'').length;if(v.setSelectionRange)v.setSelectionRange(len,len);}catch(e){}}
 return true;
}
/* ---- Backspace removes the cart line on the first press, whatever holds the focus ----
   his till moves the focus to a product row a moment after a key, so the line is remembered
   from the click and from the POS's own selection, never read from activeElement alone. */
function lineOf(el){try{return (el&&el.closest)?el.closest('.orderline'):null;}catch(e){return null;}}
function typing(el){
 try{
  if(!el||!el.tagName)return false;
  var t=el.tagName;
  if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return true;
  if(el.isContentEditable)return true;
 }catch(e){}
 return false;
}
function popupUp(){
 try{
  var ps=document.querySelectorAll('.popup'),i;
  for(i=0;i<ps.length;i++){
   var p=ps[i];
   try{if(p.classList.contains('oe_hidden'))continue;}catch(e){}
   var cls=String(p.className||'');
   /* the till leaves these two behind for the whole session, closed but still reporting a box */
   if(cls.indexOf('popup-alert')>=0||cls.indexOf('opening-cash-control')>=0)continue;
   var rc=p.getBoundingClientRect();
   if(!(rc&&rc.width>2&&rc.height>2))continue;
   if(rc.bottom<=0||rc.right<=0)continue;
   if(rc.top>=(window.innerHeight||0)||rc.left>=(window.innerWidth||0))continue;
   /* an empty shell the till keeps parked with a box of its own is not a popup he can see: if it
      has no text and no visible control there is nothing to confirm, so the key stays ours */
   try{
    var txt=String(p.innerText||'').replace(/\s+/g,'');
    var cs=window.getComputedStyle(p);
    if(cs&&(cs.visibility==='hidden'||cs.display==='none'||parseFloat(cs.opacity||'1')<0.05))continue;
    if(txt.length===0){
     var ctrl=p.querySelector('button,.btn,.button,input,textarea,select');
     if(!ctrl)continue;
     var cr=ctrl.getBoundingClientRect();
     if(!(cr&&cr.width>4&&cr.height>4))continue;
    }
   }catch(eT){}
   return true;
  }
 }catch(e){}
 return false;
}
/* after a delete the theme hands the focus to the next line's quantity box with its value
   selected, and the next keystroke lands there. the row itself takes the focus instead. */
function focusRowNow(line){
 try{
  var el=elForLine(line);
  if(!el)return false;
  if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');
  try{el.focus({preventScroll:true});}catch(e){try{el.focus();}catch(e2){}}
  return !!(document.activeElement===el||el.contains(document.activeElement));
 }catch(e){return false;}
}
var delAt=0,delIdx=-1,delGen=0;
/* one keystroke deletes the line he stands on and nothing else: the line that takes its place is
   ours again, its quantity untouched, and Backspace stays quiet for a third of a second so a held
   key or a repeat cannot reach the line that moved up. */
function reanchorAfterDelete(idx,gen){
 [60,180,320].forEach(function(ms){
  setTimeout(function(){
   try{
    if(gen!==delGen)return;
    if(panel!=='cart')return;
    var ls=orderLines();
    if(!ls.length){panel='list';return;}
    var j=idx;
    if(j<0||j>ls.length-1)j=ls.length-1;
    var target=ls[j];
    if(!target)return;
    cartRef=target;lastCart=target;holdLine=target;holdUntil=0;holdPane=0;
    try{var o=orderOf();if(o&&o.get_selected_orderline&&o.get_selected_orderline()!==target)o.select_orderline(target);}catch(e){}
    focusRowNow(target);
   }catch(e){}
  },ms);
 });
}
/* his rule for this key is one line out and nothing else moving, so every quantity in the cart is
   remembered a moment before the delete and any surviving line whose quantity the till changes is
   put back. the deleted line is never resurrected: it is gone from the order, so it is skipped. */
function qtyRead(el,ln){
 /* the till draws the quantity as text, not in an input: the model is the truth here, and the
    model's own reader is the only one that sees what the delete flow leaves behind */
 try{if(ln&&typeof ln.get_quantity==='function')return String(ln.get_quantity());}catch(e){}
 try{if(ln&&ln.qty!==undefined&&ln.qty!==null)return String(ln.qty);}catch(e){}
 try{var i=el&&el.querySelector?el.querySelector('input'):null;if(i&&i.value!==undefined&&String(i.value)!=='')return String(i.value);}catch(e){}
 return null;
}
function qtyWrite(el,ln,v){
 /* write through the till's own setter so the row is redrawn with the quantity he had */
 var done=false;
 try{if(ln&&typeof ln.set_quantity==='function'){ln.set_quantity(Number(v));done=true;}}catch(e){}
 if(!done){try{if(ln)ln.qty=Number(v);}catch(e){}}
 try{
  var i=el&&el.querySelector?el.querySelector('input'):null;
  if(i){i.value=String(v);try{i.dispatchEvent(new Event('input',{bubbles:true}));}catch(e){}try{i.dispatchEvent(new Event('change',{bubbles:true}));}catch(e){}}
 }catch(e){}
}
function qtySnap(){
 var out=[],p=cartPair(),k;
 for(k=0;k<p.length;k++){
  try{out.push({ln:p[k].ln,q:qtyRead(p[k].el,p[k].ln)});}catch(e){}
 }
 return out;
}
function qtyGuard(snap){
 /* the till's delete runs a server round trip and the neighbour's zero can land well after the
    row is gone, so the cart is watched for four seconds rather than re-asserted three times */
 var ticks=[60],t;
 for(t=120;t<=4000;t+=120)ticks.push(t);
 ticks.forEach(function(ms){
  setTimeout(function(){
   try{
    for(var k=0;k<snap.length;k++){
     var s=snap[k],ln=s.ln;
     if(!ln||s.q===null)continue;
     if(orderLines().indexOf(ln)<0)continue;
     var el=elForLine(ln);
     if(!el)continue;
     var now=qtyRead(el,ln);
     if(now===null)continue;
     if(String(now)===String(s.q))continue;
     /* a line he is typing in is his, not ours */
     var a=document.activeElement;
     if(a&&el.contains&&el.contains(a)&&String(now)!=='0'&&String(now)!=='')continue;
     qtyWrite(el,ln,s.q);
    }
   }catch(e){}
  },ms);
 });
}
function killLine(ln){
 try{
  var ic=ln.querySelector('.span_delete_icon, .fa-trash-o');
  if(!ic)return false;
  var snap=qtySnap();
  ic.click();
  qtyGuard(snap);
  return true;
 }catch(e){return false;
 }
}
var lastLine=null;
function noteLine(el){
 var ln=lineOf(el);
 if(ln){lastLine=ln;}
}
/* his own click says which pane he is in, so the arrows follow him without a key of ours first */
function notePane(el){
 try{
  var ln=lineOf(el);
  if(ln){
   panel='cart';var o=orderOf();var ls=orderLines();var p=cartPair(),i,hit=null;
   for(i=0;i<p.length;i++){if(p[i].el===ln){cartRef=p[i].ln;hit=p[i].ln;break;}}
   /* his click must leave the line selected in the till: the theme sometimes keeps the focus
      elsewhere and the blue never lands */
   if(hit){
    setTimeout(function(){
     try{
      var oo=orderOf();if(!oo||!oo.select_orderline)return;
      if(oo.get_selected_orderline()!==hit)oo.select_orderline(hit);
     }catch(e){}
    },0);
   }
   return;
  }
  var t=tileOf(el);
  if(t){panel='list';var pid=pidOf(t);if(pid!==null&&pid!=='')lastPid=pid;lastTile=t;}
 }catch(e){}
}
var mouseAddAt=0,addAt=0;
try{
 document.addEventListener('pointerdown',function(ev){noteLine(ev.target);notePane(ev.target);try{if(tileOf(ev.target))mouseAddAt=Date.now();}catch(eM){};},true);
 document.addEventListener('focusin',function(ev){noteLine(ev.target);},true);
}catch(e){}
function modelLine(){
 try{
  var o=orderOf();if(!o)return null;
  var l=o.get_selected_orderline?o.get_selected_orderline():null;if(!l)return null;
  var el=elForLine(l);if(el)return el;
  var nm=l.product?l.product.display_name:null;
  var els=[].slice.call(document.querySelectorAll('LI.orderline')),i;
  for(i=0;i<els.length;i++){if(nm&&(els[i].innerText||'').indexOf(nm)>=0)return els[i];}
 }catch(e){}
 return null;
}
function cartLine(){
 var a=document.activeElement;
 var ln=lineOf(a);
 if(ln)return ln;
 /* the till marks the line the cashier is on; his till can take the focus away a moment later,
    so that mark is the steadiest thing to read, before the model and before anything remembered */
 try{var sm=document.querySelector('LI.orderline.selected');if(sm)return sm;}catch(e){}
 ln=modelLine();
 if(ln)return ln;
 try{if(lastLine&&document.contains(lastLine))return lastLine;}catch(e){}
 return null;
}

/* ---- the refund screen: Down picks the first invoice, Right into the refund cart, Left back ---- */
var SELCLS='posx-sel';
function rfScreen(){try{return document.querySelector('.refund_order_screen');}catch(e){return null;}}
function rfRows(){
 try{
  var s=rfScreen();if(!s)return [];
  var t=s.querySelector('.order-table');if(!t)return [];
  var all=[].slice.call(t.querySelectorAll('tbody tr')),out=[],i;
  for(i=0;i<all.length;i++){if(/\u0637\u0644\u0628/.test(all[i].innerText||''))out.push(all[i]);}
  return out;
 }catch(e){return [];}
}
function rfCart(){
 try{
  var s=rfScreen();if(!s)return null;
  return s.querySelector('.order-container')||s.querySelector('.order-scroller')||null;
 }catch(e){return null;}
}
function rfIndex(){
 var rs=rfRows(),i;
 for(i=0;i<rs.length;i++){if(rs[i].classList.contains(SELCLS))return i;}
 return -1;
}
function rfMark(r){
 try{
  var rs=rfRows(),i;
  for(i=0;i<rs.length;i++){try{rs[i].classList.remove(SELCLS);}catch(e){}}
  if(!r)return;
  r.classList.add(SELCLS);
  r.setAttribute('tabindex','-1');
  try{r.focus();}catch(e){}
 }catch(e){}
}
function rfStep(d){
 var rs=rfRows();if(!rs.length)return false;
 var i=rfIndex(),n;
 if(i<0)n=0;
 else{n=i+d;if(n<0)n=0;if(n>rs.length-1)n=rs.length-1;}
 rfMark(rs[n]);
 return true;
}
/* the refund cart is a state of ours, not a focus: his till takes the focus away a moment later,
   so the arrow back to the invoices must not depend on where the cursor sits. */
var rfInCart=false;
function rfToCart(){
 var rc=rfCart();if(!rc)return false;
 rfInCart=true;
 var ln=rc.querySelector('.orderline');
 try{
  var ls=[].slice.call(rc.querySelectorAll('.orderline')),i;
  for(i=0;i<ls.length;i++){ls[i].classList.add(SELCLS);}
 }catch(e){}
 if(ln){try{ln.setAttribute('tabindex','-1');ln.focus();}catch(e){}}
 return true;
}
function rfToRows(){
 rfInCart=false;
 try{
  var rc=rfCart();
  if(rc){var ls=[].slice.call(rc.querySelectorAll('.orderline')),i;for(i=0;i<ls.length;i++){try{ls[i].classList.remove(SELCLS);}catch(e){}}}
 }catch(e){}
 var rs=rfRows();
 if(rs.length)rfMark(rs[0]);
 return rs.length>0;
}

/* ---- the cashier switch popup: the first name is already picked, Up and Down walk the names ---- */
function selPopup(){try{return document.querySelector('.popup-selection');}catch(e){return null;}}
function selItems(p){try{return [].slice.call(p.querySelectorAll('.selection-item'));}catch(e){return [];}}
function selCss(){
 try{
  if(document.getElementById('posxSelCss'))return;
  var s=document.createElement('style');
  s.id='posxSelCss';
  s.textContent='.'+SELCLS+'{outline:2px solid #317faf !important;outline-offset:-2px;background:rgb(217,234,246) !important}';
  (document.head||document.documentElement).appendChild(s);
 }catch(e){}
}
function selMark(it){
 try{
  var p=selPopup();if(!p||!it)return;
  var all=selItems(p),i;
  for(i=0;i<all.length;i++){try{all[i].classList.remove(SELCLS);}catch(e){}}
  it.classList.add(SELCLS);
  it.setAttribute('tabindex','-1');
  try{it.focus();}catch(e){}
 }catch(e){}
}
function selIndex(p){
 var all=selItems(p),i;
 for(i=0;i<all.length;i++){if(all[i].classList.contains(SELCLS))return i;}
 return -1;
}
function selPreselect(){
 try{
  var p=selPopup();
  if(!p)return;
  selCss();
  if(selIndex(p)>=0)return;
  var all=selItems(p);
  if(all.length)selMark(all[0]);
 }catch(e){}
}
function selStep(d){
 var p=selPopup();if(!p)return false;
 var all=selItems(p);if(!all.length)return false;
 var i=selIndex(p);if(i<0)i=0;
 var n=i+d;if(n<0)n=0;if(n>all.length-1)n=all.length-1;
 selMark(all[n]);
 return true;
}

/* ---- the marked stock row keeps the selection fill even when the search tool repaints it ---- */
var FOCUSCLS='posx-kb-focus',FILL='rgb(217,234,246)';
function repaint(){
 try{
  var rows=document.querySelectorAll('tr.'+FOCUSCLS),i,j;
  for(i=0;i<rows.length;i++){
   var tds=rows[i].querySelectorAll('td');
   for(j=0;j<tds.length;j++){
    var c=tds[j].style.getPropertyValue('background-color');
    if(c!==FILL||tds[j].style.getPropertyPriority('background-color')!=='important'){
     try{tds[j].style.setProperty('background-color',FILL,'important');}catch(e){}
    }
   }
  }
 }catch(e){}
}
setInterval(function(){try{selPreselect();}catch(e){};try{repaint();}catch(e){}},400);

try{
 document.addEventListener('keyup',function(ev){
  try{if(!ev||ev.key!=='ArrowDown')return;if(Date.now()>swallowUp)return;take(ev);}catch(e){}
 },true);
}catch(e){}
/* nothing focused at open: the first product takes the focus, so Down starts the walk with no click */
function ensureFocus(){
 try{
  /* never park the cursor on the first product row while he is in the cart: that is what made
     Down start again from the top of the list after the right arrow. an empty cart is not the
     cart: the moment the last line goes, the list holds the cursor again, so Down walks it */
  if(panel==='cart'){
   if(orderLines().length)return;
   panel='list';
  }
  if(Date.now()-addAt<2500)return;
  if(popupUp())return;
  if(!visTiles().length)return;
  var a=document.activeElement;
  if(a&&a!==document.body&&a!==document.documentElement)return;
  /* a refused item (no stock) takes the focus with it; the cursor goes back to the row he was on,
     never to the top of the list */
  var ts=visTiles(),t=null,i;
  if(lastPid!==null){var j=indexOfPid(ts,lastPid);if(j>=0)t=ts[j];}
  if(!t&&lastTile){for(i=0;i<ts.length;i++){if(ts[i]===lastTile){t=ts[i];break;}}}
  if(!t)t=ts[0];
  if(t)focusTile(t,1);
 }catch(e){}
}
setInterval(function(){try{ensureFocus();}catch(e){}},700);
/* ---- one navigation model across the product list and the cart ----
   Right: from the list into the cart. Left: from the cart back to the list.
   Up/Down: inside whichever panel holds the focus. The row you leave is the row you come back to.
   the pane is our own state, never read from the focus: the till moves the focus away a moment
   after a key, and a synthetic click on a cart line makes it redraw the line and drop the focus
   on the body. so the line is chosen through the till's own selection (order.select_orderline),
   the same path its own click takes, and the cart is walked by the line itself, not by whichever
   element happens to carry the focus. */
/* walking one pane must never move the other one. the theme answers the same arrow key on its own
   listener, registered before this file, and it scrolls the cart while the cursor is in the list
   (his exact reproduction: both panes at their end, Up in the list, the cart rides up with him).
   the pane that is not being walked is remembered continuously and put back after the key. */
var cartRest=null,listRest=null;
function paneBox(sel){
 try{
  var all=[].slice.call(document.querySelectorAll(sel)),i;
  for(i=0;i<all.length;i++){
   var e=all[i];
   if(e.scrollHeight>e.clientHeight+2)return e;
  }
 }catch(e){}
 return null;
}
function cartPane(){return paneBox('.order-container, .order-scroller, .orderlines-scroll');}
function listPane(){return paneBox('.product_list, .product-list, .product-list-container');}
setInterval(function(){
 try{
  var cb=cartPane(),lb=listPane();
  if(cb)cartRest=cb.scrollTop;
  if(lb)listRest=lb.scrollTop;
 }catch(e){}
},70);
function keepPane(el,top){
 if(!el||top===null||top===undefined)return;
 var put=function(){
  try{
   if(Date.now()-userTouchAt<400)return;
   if(el.scrollTop!==top)el.scrollTop=top;
  }catch(e){}
 };
 setTimeout(put,20);setTimeout(put,80);setTimeout(put,200);setTimeout(put,400);
}
var panel='list',cartRef=null,lastCart=null;
/* the theme scrolls the other pane on the same key; undoing that on the scroll event itself is
   invisible, where undoing it 20 to 400 ms later is the movement he sees */
var cartFrozen=null,listFrozen=null;
/* 2.14.195: the cross-pane freeze is gone. scrolling one pane must never write the other pane's
   scrollTop. with the cart as the active pane it pinned the items list at its old offset, so the
   list jumped back whenever he scrolled it, and the cart dragged the list with it. a pane written
   under a scroll is also what repaints a row for a fraction of a second. */
function cartLines(){try{return [].slice.call(document.querySelectorAll('.orderline'));}catch(e){return [];}}
function inCart(el){try{return !!lineOf(el);}catch(e){return false;}}
/* the till's own model, reached the way its components reach it */
var posCache=null,posCacheT=0;
function findPos(){
 var now=Date.now();
 if(posCache&&now-posCacheT<2000){try{if(posCache.get_order)return posCache;}catch(e){}}
 var found=null,root=null;
 try{root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;}catch(e){}
 if(root&&root.__owl__){
  (function w(n,d){
   if(!n||found||d>40)return;
   try{var c=n.component;if(c&&c.env&&c.env.pos&&c.env.pos.get_order){found=c.env.pos;return;}}catch(e){}
   var ch=n.children||{};
   for(var k in ch)w(ch[k],d+1);
  })(root.__owl__,0);
 }
 if(!found){try{if(window.posmodel&&window.posmodel.get_order)found=window.posmodel;}catch(e){}}
 posCache=found;posCacheT=now;
 return found;
}
function orderOf(){try{var p=findPos();return p&&p.get_order?p.get_order():null;}catch(e){return null;}}
function orderLines(){try{var o=orderOf();return o&&o.get_orderlines?o.get_orderlines():[];}catch(e){return [];}}
function orderSel(){try{var o=orderOf();return o&&o.get_selected_orderline?o.get_selected_orderline():null;}catch(e){return null;}}
function uniq(sel){
 try{var all=[].slice.call(document.querySelectorAll(sel)),out=[],i;for(i=0;i<all.length;i++){if(out.indexOf(all[i])<0)out.push(all[i]);}return out;}catch(e){return [];}
}
/* every cart row with the line it draws. the rows and the model lines are in the same order; when
   a count disagrees the rows are matched by the product name instead, so a redraw can never put a
   line and a row out of step. */
function cartPair(){
 var lines=orderLines(),els=uniq('.order-container .orderline'),out=[],i;
 if(els.length!==lines.length)els=uniq('.orderline');
 if(els.length===lines.length){
  for(i=0;i<lines.length;i++)out.push({ln:lines[i],el:els[i]});
  return out;
 }
 var pool=els.slice();
 for(i=0;i<lines.length;i++){
  var nm='';try{nm=(lines[i].product&&lines[i].product.display_name)||'';}catch(e){}
  for(var m=0;m<pool.length;m++){
   if(pool[m]&&nm&&(pool[m].textContent||'').indexOf(nm)>=0){out.push({ln:lines[i],el:pool[m]});pool[m]=null;break;}
  }
 }
 return out;
}
function elForLine(line){
 var p=cartPair(),i;
 for(i=0;i<p.length;i++){if(p[i].ln===line)return p[i].el;}
 return null;
}
var lastDir=1;
function focusLineNow(line,dir,noScroll){
 var el=elForLine(line);
 if(!el)return false;
 try{
  if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');
  var q=null;try{q=el.querySelector('input');}catch(e){}
  var t=q||el;
  try{t.focus({preventScroll:true});}catch(e){try{t.focus();}catch(e2){}}
  if(!noScroll)scrollToRow(el,dir>0?1:-1);
  return !!(document.activeElement===t||el.contains(document.activeElement));
 }catch(e){return false;}
}
/* the till redraws the line a moment after it is selected and the new element replaces the one
   that had the focus. while nothing at all is focused the line is asked for again, and only then,
   so a click of his own ends it at once. */
var holdLine=null,holdUntil=0,holdPane=0;
var userTouchAt=0;
/* when he last asked to be out of the cart (Left or Tab): a line the till adds a moment later
   must not take the pane back from him */
var leftCartAt=0;
try{document.addEventListener('mousedown',function(){userTouchAt=Date.now();},true);}catch(e){}
try{document.addEventListener('pointerdown',function(){userTouchAt=Date.now();},true);}catch(e){}
/* after Enter the cart keeps the focus even when the till hands it to its numpad, but a touch
   of his own in that window wins: that is him choosing the keypad. */
function enterFocusGuard(line,ms,armed){
 if(!line)return;
 if(armed&&userTouchAt>=armed)return;
 var gen=enterSyncGen;
 var until=Date.now()+(ms||900);
 (function again(){
  if(Date.now()>until)return;
  /* one owner of the focus: a list walk or a pane change after this was armed ends the guard */
  if(gen!==enterSyncGen){until=0;return;}
  try{
   if(armed&&userTouchAt>=armed){until=0;return;}
   if(panel!=='cart')return;
   var a=document.activeElement;
   if(!(a===line||inCart(a)))focusLineNow(line,lastDir,true);
  }catch(e){}
  setTimeout(again,80);
 })();
}
function holdLineFocus(line,ms){
 holdLine=line;holdUntil=Date.now()+(ms||1200);
 if(ms>0)holdPane=Date.now()+(ms||1200);
 (function again(){
  if(Date.now()>holdUntil)return;
  /* he has left the cart: a hold armed a moment ago must not drag him back */
  if(panel!=='cart')return;
  try{
   /* the till hands the focus back to a product row a moment after Enter, and an empty body in
      between: either way the cashier asked for the cart, so the line takes it back */
   var a=document.activeElement;
   var lost=!a||a===document.body||a===document.documentElement||(!!tileOf(a)&&panel!=='list');
   if(lost){
    if(Date.now()<holdPane)panel='cart';
    focusLineNow(holdLine,lastDir,true);
   }
  }catch(e){}
  setTimeout(again,80);
 })();
}
/* a barcode fills the search box and the till rebuilds the results panel, so the Down that
   follows can arrive while the list has no rows yet: the key used to be lost. one Down is
   remembered and the first row is taken the moment the list has rows, once, within 1.5 s. a list
   that already has rows is untouched and marks its first row at once, exactly as before. */
var downPending=0,downWatch=null,downDir=0;
function disarmDown(){
 try{if(downWatch)downWatch.disconnect();}catch(e){}
 downWatch=null;downPending=0;downDir=0;
}
function armDown(d){
 downPending=Date.now();downDir=(d>0?1:-1);
 try{
  if(downWatch)return true;
  downWatch=new MutationObserver(function(){
   try{
    if(!downPending)return;
    if(Date.now()-downPending>1500){disarmDown();return;}
    var a=document.activeElement;
    var here=!a||a===document.body||a===document.documentElement||(typing(a)&&inSearch(a));
    if(!here){disarmDown();return;}
    var ts=visTiles();
    if(!ts.length)return;
    var t=(downDir>0?ts[0]:ts[ts.length-1]);
    var dd=downDir;
    disarmDown();
    focusTile(t,dd);
   }catch(e){}
  });
  downWatch.observe(document.body||document.documentElement,{childList:true,subtree:true});
 }catch(e){}
 return true;
}
/* read-only: why a Down would or would not move the walk right now. nothing is changed by asking. */
window.__posxDownDiag=function(){
 try{
  var a=document.activeElement,ts=visTiles();
  return {active:dn(a),typing:typing(a),inSearch:inSearch(a),panel:panel,
   tiles:ts.length,firstTile:ts.length?dn(ts[0]):null,
   tileOfActive:dn(tileOf(a)),pending:!!downPending,
   cartLines:orderLines().length,popup:popupUp()};
 }catch(e){return {err:String(e&&e.message||e)};}
};
function tillSelRow(){
 try{
  var els=uniq('.order-container .orderline');if(!els.length)els=uniq('.orderline');
  for(var i=0;i<els.length;i++){if(String(els[i].className||'').indexOf('selected')>=0)return els[i];}
 }catch(e){}
 return null;
}
/* the theme answers the same arrow key on its own listener, which is registered before this file
   loads: one press moved the till two lines while the focus moved one, and that is the line he
   saw skipped with the ring on it. our target is re-asserted for a moment after the key, and only
   while no newer key has replaced it. */
var selGen=0;
function selectCartLine(line,dir){
 if(!line)return false;
 if(dir)lastDir=dir;
 try{var o=orderOf();if(o&&o.select_orderline&&o.get_selected_orderline()!==line)o.select_orderline(line);}catch(e){}
 cartRef=line;lastCart=line;panel='cart';
 focusLineNow(line,dir);
 holdLineFocus(line,1200);
 var g=++selGen;
 [70,180,360].forEach(function(ms){
  setTimeout(function(){
   try{
    if(g!==selGen||panel!=='cart')return;
    var o=orderOf();if(!o)return;
    if(o.get_selected_orderline()!==cartRef){o.select_orderline(cartRef);}
    var el=elForLine(cartRef);
    if(el&&document.activeElement!==el&&!el.contains(document.activeElement))focusLineNow(cartRef,dir);
   }catch(e){}
  },ms);
 });
 return true;
}
function selCartLine(){
 try{
  var ls=orderLines();
  if(cartRef&&ls.indexOf(cartRef)>=0)return cartRef;
  var s=orderSel();if(s)return s;
  return ls.length?ls[ls.length-1]:null;
 }catch(e){return null;}
}
function cartStep(d){
 try{
  if(popupUp())return false;
  if(rfScreen())return false;
  var a=document.activeElement;
  if(typing(a)&&!inCart(a))return false;
  var ls=orderLines();if(!ls.length)return false;
  var cur=(cartRef&&ls.indexOf(cartRef)>=0)?cartRef:orderSel();
  var i=cur?ls.indexOf(cur):-1;
  if(i<0)i=ls.length-1;
  var n=i+d;if(n<0)n=0;if(n>ls.length-1)n=ls.length-1;
  if(n===i)return false;
  return selectCartLine(ls[n],d);
 }catch(e){return false;}
}
function toCart(){
 try{
  if(popupUp())return false;
  if(rfScreen())return false;
  if(panel==='cart')return false;
  var a=document.activeElement;
  if(typing(a)&&!inSearch(a)&&!inCart(a))return false;
  var ls=orderLines();if(!ls.length)return false;
  var line=orderSel();
  if(!line||ls.indexOf(line)<0)line=ls[ls.length-1];
  return selectCartLine(line,-1);
 }catch(e){return false;}
}
function dropHold(){holdUntil=0;holdPane=0;holdLine=null;enterSyncGen++;}
function toList(){
 try{
  dropHold();
  if(popupUp())return false;
  if(rfScreen())return false;
  /* the way back is a state of ours, not a focus: it has to work even when the till has already
     taken the focus away, which it does a moment after the right arrow */
  if(panel!=='cart'&&!inCart(document.activeElement))return false;
  var ts=visTiles();if(!ts.length)return false;
  var t=null;
  if(lastPid!==null){var ix=indexOfPid(ts,lastPid);if(ix>=0)t=ts[ix];}
  if(!t&&lastTile){var iy=ts.indexOf(lastTile);if(iy>=0)t=ts[iy];}
  if(!t&&lastTileIdx>=0&&ts[lastTileIdx])t=ts[lastTileIdx];
  if(!t)t=ts[0];
  var okL=focusTile(t);
  panel='list';
  leftCartAt=Date.now();
  return okL;
 }catch(e){return false;}
}
/* read-only diagnosis hook: says which pane the module believes it is in and what one Down
   would do, without pressing anything. it paints nothing and changes nothing. */
function dn(el){try{if(!el)return 'null';if(el===document.body)return 'BODY';if(el===document.documentElement)return 'HTML';var t=el.tagName,c=String(el.className||'').split(' ').filter(Boolean).slice(0,2).join('.');var pid=el.getAttribute&&el.getAttribute('data-product-id');return t+(c?'.'+c:'')+(pid?'#'+pid:'');}catch(e){return '?';}}
window.__posxNavState=function(){
 try{
  var a=document.activeElement,ts=visTiles();
  return {panel:panel,lastPid:lastPid,cartRef:cartRef?((cartRef.product&&cartRef.product.display_name)||'?'):null,
   tiles:ts.length,lines:orderLines().length,active:dn(a),typing:typing(a),inSearch:inSearch(a),popup:popupUp(),
   idx:ts.indexOf(tileOf(a)),activeIsTile:!!tileOf(a)};
 }catch(e){return {err:String(e&&e.message||e)};}
};
window.__posxNavTry=function(d){
 var r={before:window.__posxNavState()};
 try{r.listStep=listStep(d||1);}catch(e){r.listStepErr=String(e&&e.message||e);}
 r.after={active:dn(document.activeElement),panel:panel,lastPid:lastPid};
 return r;
};
/* ---- the pane follows the till's own cart, not the key that filled it ----
   Enter is pressed by another module before this one, so the pane cannot be set from the keydown.
   a line appearing in the cart is the till's own answer that the cashier went to the cart: when it
   came from the keyboard the pane is the cart from that moment, and a click of his own leaves the
   list where it is. */
var prevLines=-1;
/* a line he just added is grey like the rest until he sets its quantity; the till keeps it
   selected underneath, only the paint waits. the till re-draws the row a moment after it
   appears and keeps re-drawing it while it is the selected row, so the row is found again from
   the line itself on every tick and the class is put back on whatever element now draws it. */
var quietLine=null,quietOff=true,quietCssDone=false,quietAt=0;
function quietCss(){
 if(quietCssDone)return;
 try{
  if(document.getElementById('posxQuietCss')){quietCssDone=true;return;}
  var st=document.createElement('style');st.id='posxQuietCss';
  st.textContent='.pos .order .orderline.posx-new-line.posx-new-line,.pos .order .orderline.posx-new-line.posx-new-line td,.pos .order .orderline.posx-new-line.posx-new-line div{background-color:#ebebeb !important}';
  (document.head||document.documentElement).appendChild(st);
  quietCssDone=true;
 }catch(e){}
}
function quietEl(){
 try{
  if(!quietLine)return null;
  if(orderLines().indexOf(quietLine)<0)return null;
  var el=elForLine(quietLine);
  if(el)return el;
  var rows=uniq('.order-container .orderline'),i,name='';
  try{name=String((quietLine.product&&quietLine.product.display_name)||'').slice(0,14);}catch(e){}
  if(name){for(i=rows.length-1;i>=0;i--){if(String(rows[i].innerText||'').indexOf(name)>=0)return rows[i];}}
  return rows.length?rows[rows.length-1]:null;
 }catch(e){return null;}
}
function applyQuiet(){
 if(quietOff||!quietLine)return;
 try{
  var el=quietEl();
  if(!el)return;
  /* the class alone paints the row: the rule in quietCss fixes it at #ebebeb. nothing here writes
     a style, so nothing here can repaint the row while he scrolls, and the till's own background
     is never copied or overridden. */
  if(String(el.className||'').indexOf('posx-new-line')<0)el.classList.add('posx-new-line');
 }catch(e){}
}
function quietEnd(){
 try{
  var el=quietEl();
  quietOff=true;quietLine=null;
  if(el){el.classList.remove('posx-new-line');}
 }catch(e){quietOff=true;}
}
function quietNewLine(line){
 try{
  if(!line)return;
  quietCss();
  /* only the line he just added waits; a mark left on an older row by an earlier add is cleared */
  try{var stale=uniq('.order-container .orderline.posx-new-line'),si;for(si=0;si<stale.length;si++){stale[si].classList.remove('posx-new-line');}}catch(e){}
  quietLine=line;quietOff=false;quietAt=Date.now();
  applyQuiet();
  setTimeout(quietEnd,8000);
 }catch(e){}
}
setInterval(applyQuiet,120);
/* the till sets the quantity to 1 itself when the line appears, which fires an input event we
   must not read as him typing: only a key he presses on the row ends the wait */
try{
 document.addEventListener('keydown',function(ev){
  try{
   if(quietOff||!ev||!ev.key)return;
   var k=String(ev.key);
   if(!(k.length===1||k==='Backspace'||k==='Delete'))return;
   var el=quietEl(),a=document.activeElement;
   if(el&&a&&(a===el||el.contains(a)))quietEnd();
  }catch(e){}
 },true);
 document.addEventListener('input',function(ev){
  try{
   if(quietOff)return;
   /* the till writes 1 into the quantity itself when the line appears; that is not him */
   if(Date.now()-quietAt<600)return;
   var el=quietEl(),t=ev&&ev.target;
   if(el&&t&&(t===el||el.contains(t)))quietEnd();
  }catch(e){}
 },true);
 document.addEventListener('change',function(ev){
  try{
   if(quietOff)return;
   var el=quietEl(),t=ev&&ev.target;
   if(el&&t&&(t===el||el.contains(t)))quietEnd();
  }catch(e){}
 },true);
}catch(e){}
function paneWatch(){
 try{
  var ls=orderLines(),n=ls.length;
  if(prevLines<0){prevLines=n;return;}
  if(n>prevLines){
   addAt=Date.now();
   try{quietNewLine(ls[ls.length-1]);}catch(eQ){}
   if(Date.now()-mouseAddAt>700&&Date.now()-leftCartAt>200){
    panel='cart';
    var l=ls[ls.length-1];
    if(l){cartRef=l;holdLineFocus(l,1800);}
   }
  }
  prevLines=n;
 }catch(e){}
}
setInterval(function(){try{paneWatch();}catch(e){}},120);
/* a different list (a new search, another stock tab) starts the walk again at its first row */
var listSig='';
setInterval(function(){
 try{
  var ts=visTiles();
  var sig=ts.length?ts.length+':'+(ts[0].getAttribute?ts[0].getAttribute('data-product-id'):''):'0';
  if(listSig&&sig!==listSig&&panel!=='cart'&&Date.now()-addAt>2000){
   lastPid=null;lastTile=null;lastTileIdx=-1;
  }
  listSig=sig;
 }catch(e){}
},250);
/* Backspace is taken in the capture phase, before the theme's own listener: the theme both
   deletes the line and lets the same key fall into the quantity box of the line that moved up,
   which is what set the neighbour to 0. one key, one delete, and nobody else sees the key. */
try{
 window.addEventListener('keydown',function(ev){
  try{
   if(!ev||ev.key!=='Backspace')return;
   var D=window.__posxBS||(window.__posxBS={seen:0,took:0,killed:0,why:'',snap:0});
   D.seen++;
   /* the delete rework is NOT in this release: unless it is switched on explicitly the key is left
      entirely to the till, exactly as it behaves today */
   if(document.documentElement.getAttribute('data-posx-delete')!=='on'){D.why='release-off';return;}
   if(ev.ctrlKey||ev.altKey||ev.metaKey){D.why='mod';return;}
   if(String(location.pathname||'').indexOf('/pos')!==0){D.why='path';return;}
   if(!on('backspace')){D.why='off';return;}
   /* a dialog on top of the till does not make Backspace the theme's: it would delete the line
      behind the dialog and leave the next one at zero. while a popup is up the key is swallowed */
   if(popupUp()){D.why='popup-taken';take(ev);return;}
   if(rfScreen()){D.why='rf';return;}
   var ae=document.activeElement;
   if(typing(ae)){
    var okQ=false;
    try{
     var ln0=lineOf(ae);
     if(ln0&&ae&&ae.tagName==='INPUT'){
      var v=String(ae.value==null?'':ae.value).replace(/[^0-9.\-]/g,'');
      var num=v===''?0:parseFloat(v);
      if(!isFinite(num)||num<=1)okQ=true;
     }
    }catch(eQ){}
    if(!okQ)return;
   }
   var ln=cartLine();
   if(!ln){D.why='noline';return;}
   /* the key is ours from here: stop it before the theme sees it, then delete once - and a
      repeat inside the guard window deletes nothing but still never reaches the theme */
   take(ev);D.took++;D.why='took';
   if(Date.now()-delAt<350)return;
   var pair=cartPair(),idx=-1,i;
   for(i=0;i<pair.length;i++){if(pair[i].el===ln){idx=i;break;}}
   if(killLine(ln)){
    D.killed++;D.snap=(window.__posxBS&&window.__posxBS.snap)||0;
    delAt=Date.now();delIdx=idx;delGen++;
    reanchorAfterDelete(idx,delGen);
   }else{D.why='killfailed';}
  }catch(e){}
 },true);
}catch(e){}
window.addEventListener('keydown',function(ev){
 try{
  if(!ev||ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(String(location.pathname||'').indexOf('/pos')!==0)return;
  if(ev.key==='Tab'&&discPopup()){take(ev);return;}
  if(ev.key==='Tab'&&on('nav')&&!discPopup()&&!popupUp()&&(panel==='cart'||inCart(document.activeElement))){
   var sbt=searchBox();
   if(sbt){
    try{sbt.focus();}catch(eT){}
    try{var vt=String(sbt.value||'');if(vt&&sbt.select){sbt.select();}else if(sbt.setSelectionRange){sbt.setSelectionRange(0,0);}}catch(eT2){}
    panel='list';
    leftCartAt=Date.now();
    take(ev);return;
   }
  }
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
   if(discPopup()&&discStep(ev.key==='ArrowRight'?1:-1)){take(ev);return;}
   if(rfScreen()){
    if(ev.key==='ArrowRight'){if(rfToCart()){take(ev);return;}}
    else{if(rfToRows()){take(ev);return;}}
    return;
   }
   if(on('nav')){
    if(ev.key==='ArrowRight'){
     if(panel==='cart'||inCart(document.activeElement)){take(ev);return;}
     if(toCart()){take(ev);return;}
    }else{
     if(toList()){take(ev);return;}
    }
   }
   return;
  }
  if(ev.key==='ArrowUp'||ev.key==='ArrowDown'){
   if(selPopup()&&selStep(ev.key==='ArrowDown'?1:-1)){take(ev);return;}
   if(rfScreen()&&rfStep(ev.key==='ArrowDown'?1:-1)){take(ev);return;}
   /* a cart with no lines cannot hold the arrows: the pane falls back to the list at once */
   if(panel==='cart'&&!orderLines().length)panel='list';
   /* he is walking whatever holds the cursor: a stale pane of ours must never send his Up into
      the cart while he stands in the list, which is what made the cart ride up with him */
   if(tileOf(document.activeElement))panel='list';
   /* a focused search box is the list, whatever our stored pane says: after an item goes into
      the cart the pane stays on the cart, and Down in the search box was being handed to the
      cart and swallowed, so the list never walked (his "arrows stop working") */
   if(typing(document.activeElement)&&inSearch(document.activeElement))panel='list';
   if(on('nav')&&(panel==='cart'||inCart(document.activeElement))){
    /* 2.14.198: moving in the basket must not move the items list. the theme scrolls the list when
       the cart's selection changes, so the list's own position is read before the key and put back
       three times inside the first 80ms. this is the only place in this file that writes the list's
       scrollTop: no wheel, no scroll listener, no timer, no pointer interaction. the basket's own
       scrolling is left to the till. */
    var lb0=listPane(),lbTop=lb0?lb0.scrollTop:null;
    var moved=cartStep(ev.key==='ArrowDown'?1:-1);
    if(lb0&&lbTop!==null){
     var keepList=function(){
      try{ if(lb0.isConnected&&Math.abs(lb0.scrollTop-lbTop)>0.5) lb0.scrollTop=lbTop; }catch(e){}
     };
     try{ if(window.requestAnimationFrame) window.requestAnimationFrame(keepList); }catch(e){}
     setTimeout(keepList,20);
     setTimeout(keepList,80);
    }
    if(moved){take(ev);return;}
    return;
   }
   /* the theme has already answered this key by the time this file runs, so the live scroll
      position is the one it just moved: the remembered one from before the key is the target */
   var cb0=cartPane(),cbTop=cartRest!==null?cartRest:(cb0?cb0.scrollTop:null);
   if(listStep(ev.key==='ArrowDown'?1:-1)){void 0;take(ev);return;}
   void 0;
   /* the results panel can be a moment away from being drawn, which is what a barcode does to it:
      the key is kept rather than dropped, and the first row is taken as soon as it exists */
   if(typing(document.activeElement)&&inSearch(document.activeElement)){armDown(ev.key==='ArrowDown'?1:-1);take(ev);return;}
   return;
  }
  if(ev.key==='Enter'){
   var sp=selPopup();
   if(sp){
    var all=selItems(sp),i=selIndex(sp);
    if(i>=0&&all[i]){take(ev);try{all[i].click();}catch(e){}return;}
   }
   var tl=tileOf(document.activeElement);
   if(tl&&!popupUp()){
    take(ev);
    try{tl.click();}catch(e2){}
    /* Enter is the way into the cart, so the pane is the cart from this key on whatever the
       focus does next: the till moves it to its numpad once the line is added, and it sets its
       own selected line a moment later, which is why the line is looked for again below. */
    panel='cart';
    var g=++enterSyncGen;
    var armedAt=Date.now();
    var sync=function(){
     if(g!==enterSyncGen)return;
     /* he has already left the cart with Left, Right or Tab: the late passes must not
        put the pane back into the cart behind him */
     if(panel!=='cart')return;
     try{
      var l=orderSel();
      if(!l){var ls=orderLines();l=ls.length?ls[ls.length-1]:null;}
      if(l){cartRef=l;panel='cart';holdLineFocus(l,900);enterFocusGuard(l,900,armedAt);}
     }catch(e3){}
    };
    setTimeout(sync,60);setTimeout(sync,300);setTimeout(sync,700);
    return;
   }
   return;
  }
  if(ev.key!=='Backspace')return;
  if(!on('backspace'))return;
  if(popupUp())return;
  /* the refund screen owns Backspace: it either goes back to the search box or it is the box's
     own key. deleting a sale line from behind that screen is never what he asked for. */
  if(rfScreen())return;
  if(Date.now()-delAt<350)return;
  var ae=document.activeElement;
  if(typing(ae)){
   var okQ=false;
   try{
    var ln0=lineOf(ae);
    if(ln0&&ae&&ae.tagName==='INPUT'){
     var v=String(ae.value==null?'':ae.value).replace(/[^0-9.\-]/g,'');
     var num=v===''?0:parseFloat(v);
     if(!isFinite(num)||num<=1)okQ=true;
    }
   }catch(eQ){}
   if(!okQ)return;
  }
  var ln=cartLine();
  if(!ln)return;
  var pair=cartPair(),idx=-1,i;
  for(i=0;i<pair.length;i++){if(pair[i].el===ln){idx=i;break;}}
  if(killLine(ln)){
   take(ev);
   delAt=Date.now();delIdx=idx;
   var gen=++delGen;
   dropHold();
   reanchorAfterDelete(idx,gen);
  }
 }catch(e){}
},true);
})();
;(function(){ window.__posxGateH.end("keys199"); })();
