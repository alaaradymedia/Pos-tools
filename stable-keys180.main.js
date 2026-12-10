(function(){
if(window.__posxK180)return;window.__posxK180=1;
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
/* ---- Backspace on a cart line removes that line on the first press ---- */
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
function popupUp(){try{return !!document.querySelector('.popup');}catch(e){return false;}}
function killLine(ln){
 try{
  var ic=ln.querySelector('.span_delete_icon, .fa-trash-o');
  if(!ic)return false;
  ic.click();
  return true;
 }catch(e){return false;}
}

/* ---- the refund screen: Down picks the first invoice, Right into the refund cart, Left back ---- */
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

/* ---- the cashier switch popup: the first name is already picked, Up and Down walk the names ---- */
var SELCLS='posx-sel';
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
try{
 if(typeof MutationObserver==='function'){
  var mo=new MutationObserver(function(){selPreselect();});
  mo.observe(document.body,{childList:true,subtree:true});
 }
}catch(e){}
setTimeout(selPreselect,1200);
setTimeout(selPreselect,3000);
window.addEventListener('keydown',function(ev){
 try{
  if(!ev||ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(String(location.pathname||'').indexOf('/pos')!==0)return;
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
   if(discPopup()&&discStep(ev.key==='ArrowRight'?1:-1)){take(ev);return;}
   if(rfScreen()){
    if(ev.key==='ArrowRight'){
     var rc=rfCart();
     if(rc){take(ev);var rf=rc.querySelector('.orderline')||rc;try{rf.setAttribute('tabindex','-1');rf.focus();}catch(e){}return;}
    }else{
     var ri=rfIndex();
     if(ri>=0){take(ev);rfMark(rfRows()[ri]);return;}
    }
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
  var a=document.activeElement;
  if(typing(a))return;
  var ln=lineOf(a);
  if(!ln)return;
  if(killLine(ln)){take(ev);}
 }catch(e){}
},true);
})();
