(function(){
// Order line: on the line's own discount row (the one that already reads e.g. "10.00% خصم") one more piece of text is added on the same row:
// the price before discount and the discount in pounds, e.g. "السعر الأصلي 243.00 · الخصم 24.30". Lines without a discount are not touched.
// The line price, the row layout and the row height stay as they are. Switch: popup row "ldisc".
// No timer, no polling: one MutationObserver that only reacts to changes inside the order lines.
if(window.__posxLdiscLoader)return;window.__posxLdiscLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
var ATTR='data-posx-ldisc',EVT='posx-ldisc',NB='\u00A0',DISC='\u062E\u0635\u0645';
var on=false,mo=null,env=null;
function findEnv(){
 if(env&&env.pos&&env.pos.get_order)return env;
 var found=null,root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
 function walk(n,d){if(!n||found||d>14)return;var c=n.component;if(c&&c.env&&c.env.pos&&c.env.pos.get_order){found=c.env;return;}var ch=n.children||{};for(var k in ch)walk(ch[k],d+1);}
 try{if(root)walk(root.__owl__,0);}catch(e){}
 env=found;return env;
}
function f2(x){var t=(Math.round(x*100)/100).toFixed(2).split('.');return t[0].replace(/\B(?=(\d{3})+(?!\d))/g,',')+'.'+t[1];}
// returns [original, discount] in the same price basis the line shows, or null
function amounts(line){
 try{
  var d=Number(line.get_discount());if(!(d>0))return null;
  var shown=line.get_display_price(),p=line.get_all_prices?line.get_all_prices():null,orig=null;
  if(p&&typeof p.priceWithTaxBeforeDiscount==='number'&&typeof p.priceWithTax==='number'&&Math.abs(p.priceWithTax-shown)<0.005)orig=p.priceWithTaxBeforeDiscount;
  else if(p&&typeof p.priceWithoutTaxBeforeDiscount==='number'&&typeof p.priceWithoutTax==='number'&&Math.abs(p.priceWithoutTax-shown)<0.005)orig=p.priceWithoutTaxBeforeDiscount;
  else if(d<100)orig=shown/(1-d/100);
  if(orig===null||!isFinite(orig))return null;
  var off=orig-shown;if(!(off>0))return null;
  return [orig,off];
 }catch(e){return null;}
}
function discRow(li){
 var r=li.querySelectorAll('li.info');
 for(var i=0;i<r.length;i++){if(r[i].textContent.indexOf(DISC)>=0&&r[i].className.indexOf('posx')<0)return r[i];}
 return null;
}
function apply(){
 var e=findEnv();if(!e)return;
 var o=e.pos.get_order();if(!o)return;
 var ls=o.get_orderlines(),lis=document.querySelectorAll('li.orderline');
 if(ls.length!==lis.length)return;
 for(var i=0;i<lis.length;i++){
  var li=lis[i],a=amounts(ls[i]),old=li.querySelector('span.posx-ld');
  if(!a){if(old&&old.parentNode)old.parentNode.removeChild(old);continue;}
  var row=discRow(li);if(!row){if(old&&old.parentNode)old.parentNode.removeChild(old);continue;}
  var t=' \u00B7 \u0627\u0644\u0633\u0639\u0631'+NB+'\u0627\u0644\u0623\u0635\u0644\u064A'+NB+f2(a[0])+' \u00B7 \u0627\u0644\u062E\u0635\u0645'+NB+f2(a[1]);
  if(old&&old.parentNode!==row){old.parentNode.removeChild(old);old=null;}
  if(!old){old=document.createElement('span');old.className='posx-ld';row.appendChild(old);}
  if(old.textContent!==t)old.textContent=t;
 }
}
function inLines(n){
 for(;n&&n!==document.body;n=n.parentNode){if(n.nodeType===1&&(n.tagName==='UL'&&n.className==='orderlines'||n.className&&String(n.className).indexOf('orderline')>=0))return true;}
 return false;
}
function handle(recs){
 try{
  var hit=false;
  for(var i=0;i<recs.length&&!hit;i++){
   var r=recs[i];
   if(r.target.nodeType===1&&r.target.className==='posx-ld')continue;
   if(r.type==='childList'&&r.addedNodes.length===1&&r.addedNodes[0].className==='posx-ld')continue;
   if(inLines(r.target)||(r.target.nodeType===1&&r.target.className==='order'))hit=true;
   else if(r.type==='childList'){var a=r.addedNodes;for(var j=0;j<a.length;j++){if(a[j].nodeType===1&&(a[j].className==='order'||(a[j].querySelector&&a[j].querySelector('li.orderline'))))hit=true;}}
  }
  if(hit)apply();
 }finally{if(mo)mo.takeRecords();}
}
function start(){
 if(mo)return;
 var go=function(){
  if(!on||mo)return;
  if(!document.body){setTimeout(go,300);return;}
  mo=new MutationObserver(handle);mo.observe(document.body,{childList:true,subtree:true,characterData:true});
  apply();
 };go();
}
function stop(){
 if(mo){try{mo.disconnect();}catch(e){}mo=null;}
 var x=document.querySelectorAll('span.posx-ld');for(var i=0;i<x.length;i++)x[i].parentNode.removeChild(x[i]);
}
function sync(v){on=(v!=='off');if(on)start();else stop();}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
})();
