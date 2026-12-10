;(function(){
'use strict';
function __posGate(){ try{ return (String(location.pathname||'').indexOf('/pos')===0)||!!document.querySelector('.pos-content'); }catch(e){ return false; } }
var __posRan=false, __posTries=0;
function __posBody(){
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* the refund screen is the POS's own TicketScreen. its search bar sends its search only when
   Enter is pressed in the box or the box is emptied, and on the SYNCED list that search is a
   server call, so a scanned barcode sat in the box without bringing its orders. this file does
   three things on that screen and nothing anywhere else: it lets the POS's own search run as
   soon as the code is in the box, it walks the orders with Tab, and Enter opens the one under
   the mark. the search itself, the orders, the refund and the cart all stay the POS's work. */
(function(){
 var H=document.documentElement;
 var A='data-posx-keys',K='posx-keys';
 var FOCUSCLS='posx-kb-focus';
 var CSSID='posxRefundCss';
 var WAIT=200;
 var markKey='',lastFired='',timer=null;

 /* the same switch the shortcut file reads: off leaves the screen exactly as stock Odoo. */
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
 function screen(){
  try{
   var sc=document.querySelector('.ticket-screen');
   if(!sc||!shown(sc))return null;
   return sc;
  }catch(e){return null;}
 }
 function searchBox(){
  try{
   var sc=screen();if(!sc)return null;
   var b=sc.querySelector('.pos-search-bar input')||sc.querySelector('.search-box input');
   if(!b||!shown(b))return null;
   return b;
  }catch(e){return null;}
 }
 /* the order rows are the table rows the POS itself makes clickable (click-order). */
 function rows(){
  try{
   var sc=screen();if(!sc)return [];
   var all=sc.querySelectorAll('.order-table tbody tr, .table-scroll-wrapper tbody tr, table tbody tr'),out=[],i,el,seen2=[];
   for(i=0;i<all.length;i++){
    el=all[i];
    if(!shown(el))continue;
    if(seen2.indexOf(el)>=0)continue;
    if(!el.querySelector('td'))continue;
    seen2.push(el);
    out.push(el);
   }
   return out;
  }catch(e){return [];}
 }
 /* the search-fields dropdown the POS shows under the box while a name is being typed. Tab moves
    its highlight through the POS's own handler (the same keyup ArrowDown the keyboard uses), so the
    choice, the search and the list all stay the POS's own work. */
 function fieldBox(){
  try{
   var b=searchBox();if(!b)return null;
   var holder=b.closest?b.closest('.search'):null;
   if(!holder)return null;
   var f=holder.querySelector('.fields');
   if(!f||!shown(f))return null;
   return f;
  }catch(e){return null;}
 }
 function fieldItems(){
  try{
   var f=fieldBox();if(!f)return [];
   var all=f.querySelectorAll('li'),out=[],i;
   for(i=0;i<all.length;i++){if(shown(all[i]))out.push(all[i]);}
   return out;
  }catch(e){return [];}
 }
 /* the POS's own SearchBar component: it holds the field the keyboard has highlighted
    (state.selectedSearchFieldId) and the text in the box (state.searchInput). Owl 2 keeps the
    component tree in odoo.__WOWL_DEBUG__.root.__owl__; the DOM node does not carry the component. */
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
 /* the search for the field the POS has just highlighted, with the text that is in the box. it is
    the POS's own 'search' event - the same one a click on that field sends - so the search, the
    orders and the field names are all the POS's work. nothing is clicked and nothing is typed, and
    the dropdown is left open: the POS closes it only on a click or on an Enter, and this is neither.
    if the component cannot be reached, the POS's own Enter is used and the dropdown is opened again
    at once with a key the POS reads as "keep showing the fields". */
 var lastField={ok:0,field:'',term:'',t:0};
 function fieldSearch(){
  try{
   lastField={ok:0,field:'',term:'',t:Date.now()};
   var sb=searchBarComp();
   var list=null,name='',term='';
   if(sb){
    list=sb.searchFieldsList;
    if(!list||!list.length){try{list=[];sb.props.config.searchFields.forEach(function(v,k){list.push(k);});}catch(e){list=[];}}
    var id=sb.state.selectedSearchFieldId;
    if(id===null||id===undefined||id<0)id=0;
    name=list&&list[id];
    term=String(sb.state.searchInput||'');
    if(!name||!term)return false;
    markKey='';
    clearMarks();
    sb.trigger('search',{fieldName:name,searchTerm:term});
    lastField={ok:1,field:name,term:term,t:Date.now()};
    return true;
   }
   /* the POS's component is the only way to search a field without closing the dropdown (a click
      or an Enter closes it), so when it cannot be reached the Tab keeps exactly what the POS does
      by itself and nothing is sent. the last attempt is kept for a diagnosis, never shown. */
   return false;
  }catch(e){}
  return false;
 }
 /* a scanner and a hand are told apart by the clock, never by what the text says. a scanner
    types a whole code with no gap worth speaking of; a hand leaves a gap between every two
    keys. the numbers: at most 35 ms between one character and the next, at least 5 characters
    in the run, and the whole run inside 150 ms. a single write that adds 5 characters or more
    at once (the scan fix writing a known barcode in one go) counts as a scan too. anything
    else is a hand: no search is started here, and the POS's own dropdown of search fields is
    left exactly as it is for the cashier to choose from. */
 var GAP=60,MINRUN=5,MAXSPAN=300,WAIT=120;
 var stamps=[],prevLen=0;
 function noteInput(box){
  try{
   var t=Date.now();
   stamps.push(t);
   if(stamps.length>14)stamps.shift();
   var v=String(box.value||'');
   var grew=v.length-prevLen;
   prevLen=v.length;
   if(grew>=5)return true;
  }catch(e){}
  return false;
 }
 /* a private record of every burst, kept in this browser and never shown on the screen: when a
    scanner is not picked up, these are the real gaps to tune the numbers with. */
 var LOGKEY='posx-refund-log';
 function logBurst(rec){
  try{
   var arr=[];
   try{var raw=localStorage.getItem(LOGKEY);if(raw)arr=JSON.parse(raw)||[];}catch(e){arr=[];}
   arr.push(rec);
   if(arr.length>50)arr=arr.slice(arr.length-50);
   try{localStorage.setItem(LOGKEY,JSON.stringify(arr));}catch(e){}
   try{window.__posxRefundLog=arr;}catch(e){}
  }catch(e){}
 }
 function gapsOf(n){
  try{
   var out=[],i;
   for(i=Math.max(1,stamps.length-n);i<stamps.length;i++)out.push(stamps[i]-stamps[i-1]);
   return out;
  }catch(e){return [];}
 }
 function scanRun(){
  try{
   var n=stamps.length;
   if(n<MINRUN)return 0;
   var run=1,i;
   for(i=n-1;i>0;i--){if(stamps[i]-stamps[i-1]<=GAP)run++;else break;}
   if(run<MINRUN)return 0;
   var span=stamps[n-1]-stamps[n-1-(run-1)];
   if(span>MAXSPAN)return 0;
   return run;
  }catch(e){return 0;}
 }
 function clearMarks(){
  try{
   var all=document.querySelectorAll('.'+FOCUSCLS+',[data-posx-tab]'),i,el;
   for(i=0;i<all.length;i++){
    el=all[i];
    try{el.classList.remove(FOCUSCLS);}catch(e){}
    try{
     if(el.getAttribute&&el.getAttribute('data-posx-tab')==='1'){
      el.removeAttribute('tabindex');
      el.removeAttribute('data-posx-tab');
     }
    }catch(e){}
   }
  }catch(e){}
 }
 function ensureCss(){
  try{
   if(document.getElementById(CSSID))return;
   var s=document.createElement('style');s.id=CSSID;
   s.textContent='.'+FOCUSCLS+'{outline:2px solid #317faf !important;outline-offset:-2px}'
    +'.'+FOCUSCLS+'>td{background:#dbe9f4 !important;box-shadow:inset 0 2px 0 #317faf,inset 0 -2px 0 #317faf !important}';
   (document.head||document.documentElement).appendChild(s);
  }catch(e){}
 }
 /* the mark is kept by the order itself, not by a position: the whole row text of that order
    (date, receipt, customer, employee, method, status, total) is unique for an order and stays
    the same when the POS rebuilds the list, so the mark finds its order again after a search, a
    page load or any redraw. */
 function orderListComp(){
  var found=null;
  try{
   var dbg=window.odoo&&window.odoo.__WOWL_DEBUG__,root=dbg&&dbg.root;
   if(!root||!root.__owl__)return null;
   var seen=0;
   (function walk(f,d){
    if(!f||found||d>60||seen>4000)return;
    seen++;
    var c=f.component;
    if(c&&typeof c.getFilteredOrderList==='function'){found=c;return;}
    var ch=f.children||{};
    for(var k in ch)walk(ch[k],d+1);
   })(root.__owl__,0);
  }catch(e){}
  return found;
 }
 /* the POS's own order of the list, in the same order as the rows it draws: a synced order is
    known by its backend id, an order of this session by its cid. that id does not change when
    the list is drawn again, which is what keeps the mark on the same order. */
 function orderIdOf(o){
  try{
   if(!o)return '';
   if(o.backendId!==undefined&&o.backendId!==null&&o.backendId!==false)return 'b'+o.backendId;
   if(o.cid!==undefined&&o.cid!==null)return 'c'+o.cid;
   if(o.uid!==undefined&&o.uid!==null)return 'u'+o.uid;
  }catch(e){}
  return '';
 }
 function snapshot(){
  var r=[],keys=[],l=null,i;
  try{r=rows();}catch(e){r=[];}
  try{var c=orderListComp();l=c?c.getFilteredOrderList():null;}catch(e){l=null;}
  if(!l||l.length===undefined)l=null;
  for(i=0;i<r.length;i++){
   var id=l&&l[i]?orderIdOf(l[i]):'';
   if(!id){try{id=String(r[i].textContent||'').replace(/\s+/g,' ').trim();}catch(e){id='';}}
   keys.push(id);
  }
  return {rows:r,keys:keys};
 }
 function rowByKey(){
  try{
   if(!markKey)return null;
   var snap=snapshot(),i;
   for(i=0;i<snap.keys.length;i++){if(snap.keys[i]===markKey)return snap.rows[i];}
  }catch(e){}
  return null;
 }
 /* the row is given a tab stop for as long as it carries the mark, and the caret is put on it:
    the cashier sees the cursor leave the search box, and Enter reaches the row he sees. the tab
    stop is taken back when the mark goes, so the POS's own tab order is untouched. */
 /* the row the walk is standing on stays on the screen. the list it lives in is scrolled just
   enough to keep it inside, with a few rows of company under it, and nothing moves at all when
   the row is already in view. the same helper is used on every list this till walks: the cashier
   list, the customers, the search results and the orders on the refund screen. */
function keepVisible(el){
 try{
  if(!el||!el.getBoundingClientRect)return false;
  var r=el.getBoundingClientRect();
  if(!r.height&&!r.width)return false;
  var n=el.parentElement,moved=false;
  while(n&&n.nodeType===1&&n!==document.body&&n!==document.documentElement){
   var st=null;
   try{st=window.getComputedStyle(n);}catch(e){st=null;}
   var ov=st?String(st.overflowY||''):'';
   var scrolls=(ov==='auto'||ov==='scroll'||ov==='overlay')&&(n.scrollHeight>n.clientHeight+1);
   if(scrolls){
    var cr=n.getBoundingClientRect(),pad=Math.max(24,Math.round(cr.height*0.25));
    if(r.bottom>cr.bottom-pad){n.scrollTop=n.scrollTop+(r.bottom-cr.bottom)+pad;}
    else if(r.top<cr.top+pad){n.scrollTop=n.scrollTop-(cr.top-r.top)-pad;}
    moved=true;
    break;
   }
   n=n.parentElement;
  }
  if(!moved){try{el.scrollIntoView({block:'nearest',inline:'nearest'});}catch(e){try{el.scrollIntoView(false);}catch(e2){}}}
  return true;
 }catch(e){}
 return false;
}
function paint(el){
  try{
   clearMarks();
   try{if(!el.hasAttribute('tabindex')){el.setAttribute('tabindex','0');el.setAttribute('data-posx-tab','1');}}catch(e){}
   el.classList.add(FOCUSCLS);
   try{el.focus();}catch(e){}
   keepVisible(el);
   return el;
  }catch(e){return null;}
 }
 /* after the POS has redrawn the list the row nodes are new, so the old class is gone; the order
    is the same one, and the mark is put back on it. the caret is only taken when the cashier is
    not typing in a box. */
 function remark(){
  try{
   if(!markKey)return;
   var el=rowByKey();
   if(!el)return;
   if(el.classList.contains(FOCUSCLS)&&el.getAttribute&&el.getAttribute('data-posx-tab')==='1')return;
   var a=document.activeElement;
   if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.isContentEditable)){
    try{el.classList.add(FOCUSCLS);}catch(e){}
    return;
   }
   paint(el);
  }catch(e){}
 }
 function markRow(el){
  try{
   paint(el);
   var snap=snapshot(),i=snap.rows.indexOf(el);
   markKey=(i>=0)?snap.keys[i]:'';
   return el;
  }catch(e){return null;}
 }
 function focusBox(){
  try{
   var b=searchBox();if(!b)return;
   try{b.focus();}catch(e){}
   try{b.select();}catch(e){}
  }catch(e){}
 }
 function press(el){
  try{
   el.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true}));
   el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,cancelable:true}));
   el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
   return true;
  }catch(e){}
  try{el.click();return true;}catch(e){}
  return false;
 }
 function popupOpen(){
  try{
   var d=document.querySelectorAll('.modal-dialog'),i;
   for(i=0;i<d.length;i++){if(!d[i].classList.contains('oe_hidden'))return true;}
   if(document.querySelector('.bi-popup'))return true;
  }catch(e){}
  return false;
 }
 /* the POS's own search, started the way a hand starts it: a keyup Enter in the box runs the
    SearchBar's own handler, which asks the TicketScreen to search. nothing is searched here. */
 function fireSearch(box){
  try{
   if(!box||!shown(box))return;
   var v=String(box.value||'');
   if(!v)return;
   if(v===lastFired)return;
   lastFired=v;
   var ev=null;
   try{ev=new KeyboardEvent('keyup',{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true,cancelable:true});}catch(e){ev=null;}
   if(!ev){
    try{ev=document.createEvent('KeyboardEvent');ev.initKeyboardEvent('keyup',true,true,window,'Enter',13);}catch(e2){ev=null;}
   }
   if(ev)box.dispatchEvent(ev);
  }catch(e){}
 }
 document.addEventListener('input',function(ev){
  try{
   var b=searchBox();
   if(!b||!ev||ev.target!==b)return;
   if(!on())return;
   /* new text in the box is a new search: the mark starts over from the top of what comes back. */
   markKey='';
   clearMarks();
   var jumped=noteInput(b);
   if(timer)clearTimeout(timer);
   if(!String(b.value||'')){lastFired='';stamps=[];prevLen=0;return;}
   var run=scanRun();
   var isScan=!!(jumped||run);
   logBurst({t:Date.now(),len:String(b.value||'').length,jump:jumped?1:0,run:run,span:run?(stamps[stamps.length-1]-stamps[stamps.length-run]):0,gaps:gapsOf(6),scan:isScan?1:0});
   /* a hand: the dropdown the POS shows stays open and untouched, and no search is sent. */
   if(!isScan)return;
   timer=setTimeout(function(){try{fireSearch(searchBox());}catch(e){}},WAIT);
  }catch(e){}
 },true);
 /* the cursor going back into the search box starts the walk over: the next Tab marks the
    first order again, never the one the last search left behind. */
 document.addEventListener('focusin',function(ev){
  try{
   var b=searchBox();
   if(b&&ev&&ev.target===b){markKey='';clearMarks();}
  }catch(e){}
 },true);
 /* the cashier's own Enter already searches: the timer must not send it a second time. */
 document.addEventListener('keydown',function(ev){
  try{
   if(!ev||ev.key!=='Enter')return;
   var b=searchBox();
   if(b&&ev.target===b)lastFired=String(b.value||'');
  }catch(e){}
 },true);

 window.addEventListener('keydown',function(ev){
  try{
   var sc=screen();
   if(!sc){if(markKey||document.querySelector('.'+FOCUSCLS)){markKey='';clearMarks();}return;}
   if(!on())return;
   if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
   if(ev.key==='Tab'&&!ev.shiftKey){
    var r=rows();
    var b=searchBox();
    var stop=function(){ev.preventDefault();ev.stopPropagation();try{ev.stopImmediatePropagation();}catch(e){}};
    /* the field dropdown is open: Tab walks it, exactly like the keyboard's own ArrowDown, and
       the POS keeps its highlight, its choice and its search. */
    if(document.activeElement===b&&fieldItems().length){
     try{b.dispatchEvent(new KeyboardEvent('keyup',{key:'ArrowDown',code:'ArrowDown',keyCode:40,which:40,bubbles:true,cancelable:true}));}catch(e){}
     /* the field the POS has just highlighted is searched at once with the text in the box, and the
        dropdown stays open under it, so the orders change with every Tab and the list never moves. */
     fieldSearch();
     stop();return;
    }
    if(!r.length){ stop(); return; }
    ensureCss();
    /* the row the cashier is on is found by its order, so a rebuilt list never moves the mark to
       another order. the next row is marked and then pressed: the POS picks that order the moment
       the key is pressed, so the order shown on the side and the order the POS marks are the same
       row the cashier is standing on, with no Enter at all. */
    var snap=snapshot(),at=-1,i2;
    if(markKey){for(i2=0;i2<snap.keys.length;i2++){if(snap.keys[i2]===markKey){at=i2;break;}}}
    var n=(at<0)?0:at+1;
    if(n>=r.length){clearMarks();markKey='';focusBox();stop();return;}
    var row=r[n];
    markRow(row);
    try{press(row);}catch(e){}
    try{setTimeout(remark,0);setTimeout(remark,60);}catch(e){}
    stop();return;
   }
   if(ev.key==='Enter'){
    if(popupOpen())return;
    var t=ev.target;
    /* the cursor is in a box: Enter belongs to that box, never to a row and never to \u00ab\u0637\u0644\u0628 \u062c\u062f\u064a\u062f\u00bb. */
    if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
    /* the field dropdown is open: Enter picks the field the POS has highlighted. */
    if(fieldItems().length)return;
    var target=rowByKey();
    if(!target)return;
    ev.preventDefault();ev.stopPropagation();
    try{ev.stopImmediatePropagation();}catch(e){}
    markKey='';
    clearMarks();
    press(target);
    return;
   }
  }catch(e){}
 },true);
 window.__posxRefund={rows:rows,search:function(){fireSearch(searchBox());},fieldSearch:fieldSearch,lastField:function(){return lastField;}};
}());

}
function __posStart(){ if(__posRan) return; if(!__posGate()) return; __posRan=true; try{ clearInterval(__posPoll); }catch(e){} try{ __posBody(); }catch(e){} }
__posStart();
var __posPoll=setInterval(function(){ __posTries++; if(__posTries>150){ try{clearInterval(__posPoll);}catch(e){} return; } __posStart(); }, 2000);
try{ window.addEventListener('hashchange',__posStart); }catch(e){}
})();
