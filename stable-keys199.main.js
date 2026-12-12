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
function focusTile(t){
 try{
  if(!t)return false;
  if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');
  t.focus({preventScroll:true});
  try{t.scrollIntoView({block:'nearest'});}catch(e){}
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
  if(n!==idx||idx<0)focusTile(ts[n]);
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
   return true;
  }
 }catch(e){}
 return false;
}
function killLine(ln){
 try{
  var ic=ln.querySelector('.span_delete_icon, .fa-trash-o');
  if(!ic)return false;
  ic.click();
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
  if(ln){panel='cart';var o=orderOf();var ls=orderLines();var p=cartPair(),i;
   for(i=0;i<p.length;i++){if(p[i].el===ln){cartRef=p[i].ln;break;}}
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
  var t=visTiles()[0];
  if(t)focusTile(t);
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
var panel='list',cartRef=null,lastCart=null;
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
function focusLineNow(line){
 var el=elForLine(line);
 if(!el)return false;
 try{
  if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');
  var q=null;try{q=el.querySelector('input');}catch(e){}
  var t=q||el;
  try{t.focus({preventScroll:true});}catch(e){try{t.focus();}catch(e2){}}
  try{el.scrollIntoView({block:'nearest'});}catch(e){}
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
 var until=Date.now()+(ms||900);
 (function again(){
  if(Date.now()>until)return;
  try{
   if(armed&&userTouchAt>=armed){until=0;return;}
   if(panel!=='cart')return;
   var a=document.activeElement;
   if(!(a===line||inCart(a)))focusLineNow(line);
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
    focusLineNow(holdLine);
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
    disarmDown();
    focusTile(t);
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
function alignToTill(){
 try{
  if(panel!=='cart')return false;
  var r=tillSelRow();if(!r)return false;
  var p=cartPair(),i;
  for(i=0;i<p.length;i++){if(p[i].el===r){cartRef=p[i].ln;lastCart=p[i].ln;break;}}
  var q=null;try{q=r.querySelector('input');}catch(e){}
  var t=q||r;
  try{t.focus({preventScroll:true});}catch(e){try{r.focus({preventScroll:true});}catch(e2){}}
  return true;
 }catch(e){return false;}
}
function selectCartLine(line){
 if(!line)return false;
 try{var o=orderOf();if(o&&o.select_orderline&&o.get_selected_orderline()!==line)o.select_orderline(line);}catch(e){}
 cartRef=line;lastCart=line;panel='cart';
 focusLineNow(line);
 holdLineFocus(line,1200);
 /* the till re-renders a moment later and marks its own row: follow that mark */
 setTimeout(function(){try{alignToTill();}catch(e){}},80);
 setTimeout(function(){try{alignToTill();}catch(e){}},240);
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
  return selectCartLine(ls[n]);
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
  return selectCartLine(line);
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
function paneWatch(){
 try{
  var ls=orderLines(),n=ls.length;
  if(prevLines<0){prevLines=n;return;}
  if(n>prevLines){
   addAt=Date.now();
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
   if(on('nav')&&(panel==='cart'||inCart(document.activeElement))){cartStep(ev.key==='ArrowDown'?1:-1);take(ev);return;}
   if(listStep(ev.key==='ArrowDown'?1:-1)){take(ev);return;}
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
  if(killLine(ln)){take(ev);}
 }catch(e){}
},true);
})();
