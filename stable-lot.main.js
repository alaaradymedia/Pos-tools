/*! © تصميم وتنفيذ علاء راضي · Alaa Rady · All rights reserved. Unauthorized copying or reuse is prohibited. */
(function(){
// Lot auto-allocation for the cashier screen (panel "الدفعات").
//  - When Odoo opens its lot/date picker for a lot-tracked item, this handles it silently:
//    nearest non-expired expiry first, spilling across lots until the requested quantity is filled,
//    then the cursor goes back to the search box. No popup is left for the cashier.
//  - The batch number and the per-date quantities are hidden in that picker (CSS only, driven by a class
//    this module puts on the popup). Switch data-posx-lotview="off" on <html> brings the display back.
//  - It only ever acts when the picker is on screen; nothing else on the page is touched.
// No DOM is replaced. One cheap 300 ms check that only looks for the lot popup.
if(window.__posxLot)return;window.__posxLot=1;
if(location.pathname.indexOf('/pos')!==0)return;
var H=document.documentElement;
var LOTWORD='رقم التشغيلة';
var SB='.products-widget-control .pos-search-bar input';
var CARD='.product-list article.product,.product-list tr[data-product-id]';
var busy=false,seen=null,lastCard=null,plan=null;
function sw(k){return H.getAttribute('data-posx-'+k)!=='off';}
function box(){return document.querySelector(SB);}
function toSearch(){var i=box();if(!i)return;try{i.focus();i.select();}catch(e){}}
function num(t){var m=String(t||'').replace(/[^\d.,-]/g,'').replace(/,/g,'');var v=parseFloat(m);return isNaN(v)?null:v;}
function dt(t){
 var s=String(t||'').trim(),m;
 if((m=s.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/))){var y=+m[3];if(y<100)y+=2000;return new Date(y,+m[2]-1,+m[1]).getTime();}
 if((m=s.match(/(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/)))return new Date(+m[1],+m[2]-1,+m[3]).getTime();
 return null;
}
function lotPopup(){
 var p=document.querySelectorAll('.popup,.modal-dialog');
 for(var i=0;i<p.length;i++){
  var e=p[i];
  if(e.offsetParent===null)continue;
  if((e.innerText||'').indexOf(LOTWORD)>-1)return e;
 }
 return null;
}
function lots(p){
 var out=[],tr=p.querySelectorAll('tbody tr');
 for(var i=0;i<tr.length;i++){
  var c=tr[i].children;
  if(c.length<4)continue;
  var q=num(c[2].innerText);
  out.push({el:tr[i],name:String(c[0].innerText||'').trim(),exp:dt(c[1].innerText),qty:(q===null?0:q)});
 }
 return out;
}
function liveSorted(p){
 var t=new Date();t.setHours(0,0,0,0);
 var l=lots(p).filter(function(r){return r.qty>0&&r.exp!==null&&r.exp>=t.getTime();});
 l.sort(function(a,b){return a.exp-b.exp;});
 return l;
}
function qtyInputs(){return ['.pos-quantity input','.numpad input','.selected-orderline .qty input','.orderline.selected .qty input','.qty input'];}
function wanted(){
 var s=qtyInputs();
 for(var i=0;i<s.length;i++){var e=document.querySelector(s[i]);if(e){var v=num(e.value);if(v!==null&&v>0)return v;}}
 return 1;
}
function setQty(n){
 var s=qtyInputs();
 for(var i=0;i<s.length;i++){
  var e=document.querySelector(s[i]);
  if(e){
   var set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;
   set.call(e,String(n));
   e.dispatchEvent(new Event('input',{bubbles:true}));
   return true;
  }
 }
 return false;
}
function confirmBtn(p){
 var b=p.querySelectorAll('.button,button,div[role=button]');
 for(var i=0;i<b.length;i++){if((b[i].innerText||'').trim()==='موافق')return b[i];}
 for(var j=b.length-1;j>=0;j--){if(/confirm/i.test(b[j].className||''))return b[j];}
 return null;
}
function lotInput(p){var i=p.querySelectorAll('input');for(var k=0;k<i.length;k++){if(i[k].type!=='checkbox')return i[k];}return null;}
function setLot(p,name){
 var i=lotInput(p);if(!i||!name)return;
 try{if(i.value!==name){var set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(i,name);i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));}}catch(e){}
}
function fill(p,row,qty){
 try{row.el.click();}catch(e){}
 setLot(p,row.name);
 setQty(qty);
 var c=confirmBtn(p);
 if(c){c.click();return true;}
 return false;
}
function tick(){
 try{
  if(busy)return;
  var p=lotPopup();
  if(!p){seen=null;plan=null;return;}
  if(p===seen)return;
  seen=p;
  if(sw('lotview'))p.classList.add('posx-lot-hide');
  var list=liveSorted(p);
  if(!list.length)return;
  busy=true;
  var want=plan?plan.left:wanted();
  var row=list[0];
  var take=Math.min(want,row.qty);
  var left=want-take;
  plan=left>0?{left:left,card:lastCard}:null;
  var ok=fill(p,row,take);
  busy=false;
  if(!ok)return;
  if(plan&&plan.card){
   setTimeout(function(){try{setQty(plan.left);plan.card.click();}catch(e){}},700);
  }else{
   plan=null;
   setTimeout(toSearch,500);
  }
 }catch(e){busy=false;}
}
window.addEventListener('click',function(e){
 try{var t=e.target;if(t&&t.closest&&t.closest(CARD))lastCard=t.closest(CARD);}catch(x){}
},true);
var st=document.createElement('style');st.id='__posxLotCss';
st.textContent='html:not([data-posx-lotview=off]) .posx-lot-hide table{display:none!important}'+
 'html:not([data-posx-lotview=off]) .posx-lot-hide input{display:none!important}';
(document.head||H).appendChild(st);
setInterval(tick,300);
}());
