(function(){
if(window.__posxK182)return;window.__posxK182=1;
if(location.pathname.indexOf('/pos')!==0)return;
function on(k){try{if(document.documentElement.getAttribute('data-posx-'+k)==='off')return false;if(localStorage.getItem('posx-'+k)==='off')return false;}catch(e){}return true;}
function take(ev){try{ev.preventDefault();ev.stopPropagation();}catch(e){}try{ev.stopImmediatePropagation();}catch(e){}}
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
   var rc=p.getBoundingClientRect();
   if(rc&&rc.width>0&&rc.height>0)return true;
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
function noteLine(el){var ln=lineOf(el);if(ln)lastLine=ln;}
try{
 document.addEventListener('pointerdown',function(ev){noteLine(ev.target);},true);
 document.addEventListener('focusin',function(ev){noteLine(ev.target);},true);
}catch(e){}
function modelLine(){
 try{
  var pm=window.posmodel;if(!pm)return null;
  var o=pm.get_order?pm.get_order():null;if(!o)return null;
  var l=o.get_selected_orderline?o.get_selected_orderline():null;if(!l)return null;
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

window.addEventListener('keydown',function(ev){
 try{
  if(!ev||ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(String(location.pathname||'').indexOf('/pos')!==0)return;
  /* Tab does nothing on the till: he asked for it gone everywhere, not only in the discount popup */
  if(ev.key==='Tab'){take(ev);return;}
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
   if(discPopup()&&discStep(ev.key==='ArrowRight'?1:-1)){take(ev);return;}
   if(rfScreen()){
    if(ev.key==='ArrowRight'){if(rfToCart()){take(ev);return;}}
    else{if(rfToRows()){take(ev);return;}}
   }
   return;
  }
  if(ev.key==='ArrowUp'||ev.key==='ArrowDown'){
   if(selPopup()&&selStep(ev.key==='ArrowDown'?1:-1)){take(ev);return;}
   if(rfScreen()&&rfStep(ev.key==='ArrowDown'?1:-1)){take(ev);return;}
   return;
  }
  if(ev.key==='Enter'){
   var sp=selPopup();
   if(sp){
    var all=selItems(sp),i=selIndex(sp);
    if(i>=0&&all[i]){take(ev);try{all[i].click();}catch(e){}return;}
   }
   return;
  }
  if(ev.key!=='Backspace')return;
  if(!on('backspace'))return;
  if(popupUp())return;
  if(typing(document.activeElement))return;
  var ln=cartLine();
  if(!ln)return;
  if(killLine(ln)){take(ev);}
 }catch(e){}
},true);
})();
