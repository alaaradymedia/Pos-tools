if(!window.__posxXdiscLoader&&location.pathname.indexOf('/pos')===0){window.__posxXdiscLoader=1;
// Exact fixed global discount.
// The POS global discount popup (sh_pos_order_discount) turns a fixed amount (e.g. 15) into ONE percentage
// and gives it to every line. Each line is then rounded to 0.01 on its own, so the total can end up
// 0.01 above or below the expected one (294.99 / 295.01 instead of 295.00).
// This tool runs only right after the cashier confirms a FIXED global discount in that popup: it lets the
// module do its normal work, then if the total is not exactly (total before - amount) it moves the missing
// cents onto ONE line (the largest) by nudging that line's discount percentage, using the module's own
// setter. Nothing else is touched: no order/payment data, no listeners, no DOM, no timers outside that moment.
// Toggle: data-posx-xdisc ('off' = inactive, unset = ON). Status: data-posx-xdisc-status.
(function(){
var S={patched:false,last:''};
function st(v){try{document.documentElement.setAttribute('data-posx-xdisc-status',v);}catch(e){}}
st('wait');
function L(){try{console.log.apply(console,['[POS xdisc]'].concat([].slice.call(arguments)));}catch(e){}}
function on(){try{return document.documentElement.getAttribute('data-posx-xdisc')!=='off';}catch(e){return true;}}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
function cents(x){return Math.round(x*100);}
function realLines(order){var a=[];try{a=order.get_orderlines().filter(function(l){return !l.from_promotion;});}catch(e){}return a;}
// read the popup BEFORE the module runs (the popup closes at the end of confirm)
function capture(pos){
 var fx=document.getElementById('discount_fixed_radio');
 if(!fx||!fx.checked||!pos||!pos.is_global_discount)return null;
 var inp=document.querySelector('.sh_discount_value');if(!inp)return null;
 var raw=inp.value;if(!raw||!/^\d*\.?\d*$/.test(String(parseFloat(raw))))return null;
 var value=parseFloat(raw);if(!(value>0))return null;
 var order=pos.get_order();if(!order)return null;
 var before=order.get_total_with_tax();
 var target=Math.round((before-value)*100)/100;
 if(!(target>0))return null;
 return {pos:pos,order:order,value:value,target:target,n:realLines(order).length};
}
// wait until the module finished giving the same percentage to every line (its setter can be async)
async function settled(ctx){
 for(var i=0;i<40;i++){
  var ls=realLines(ctx.order);
  if(ls.length&&ls.length===ctx.n){
   var d0=ls[0].get_discount(),ok=d0>0;
   for(var j=1;j<ls.length&&ok;j++)if(Math.abs(ls[j].get_discount()-d0)>1e-9)ok=false;
   if(ok){await sleep(0);return true;}
  }
  await sleep(50);
 }
 return false;
}
function allowed(pos,line,d){
 try{
  var c=pos.get_cashier();
  if(c&&c.sh_discount_limit){
   if(d>c.sh_discount_limit)return false;
   if(!c.sh_exceed_product_limit){var pl=line.get_product().sh_discount_limit;if(pl&&d>pl)return false;}
  }
 }catch(e){}
 return true;
}
function hit(ctx){return cents(ctx.target)===cents(ctx.order.get_total_with_tax());}
// give line l a new price (current price + diff cents + offset k); true when the total becomes exact
async function nudge(ctx,l,d0,p0,G,diff,KS,last){
 for(var k=0;k<KS.length;k++){
  var T=p0+(diff+KS[k])/100;if(T<0)continue;
  var d=(1-T/G)*100;if(!(d>0)||d>=100||!allowed(ctx.pos,l,d))continue;
  await l.set_custom_discount(d);
  if(Math.abs(l.get_discount()-d)>1e-9)return null;
  if(hit(ctx))return d;
  if(last)continue;
 }
 return false;
}
// returns a short text: 'exact' | 'fixed ...' | reason it was left alone
async function fix(ctx){
 var order=ctx.order;
 var diff=cents(ctx.target)-cents(order.get_total_with_tax());
 if(diff===0)return 'exact';
 if(Math.abs(diff)>10)return 'skip: gap '+diff+' cents';
 var ls=realLines(order).filter(function(l){return l.get_display_price()>0&&l.get_discount()>0&&l.get_discount()<100;});
 ls.sort(function(a,b){return b.get_display_price()-a.get_display_price();});
 var info=ls.map(function(l){var p=l.get_display_price(),d=l.get_discount();return {l:l,d0:d,p0:p,G:p/(1-d/100)};});
 var KS=[0,1,-1,2,-2,3,-3],KW=[0,1,-1,2,-2,3,-3,4,-4,5,-5];
 // 1) one line is enough
 for(var i=0;i<info.length&&i<6;i++){
  var a=info[i],r=await nudge(ctx,a.l,a.d0,a.p0,a.G,diff,KS,false);
  if(typeof r==='number'){try{await order._updateRewards();}catch(e){}return 'fixed 1 line '+a.d0.toFixed(4)+'->'+r.toFixed(4);}
  await a.l.set_custom_discount(a.d0);
  if(r===null)continue;
 }
 // 2) taxes can make single-cent steps unreachable on one line: split between two lines
 for(var x=0;x<info.length&&x<4;x++){
  var A=info[x];
  for(var m=0;m<KW.length;m++){
   var pa=A.p0+(Math.round(diff/2)+KW[m])/100;if(pa<0)continue;
   var da=(1-pa/A.G)*100;if(!(da>0)||da>=100||!allowed(ctx.pos,A.l,da))continue;
   await A.l.set_custom_discount(da);
   if(Math.abs(A.l.get_discount()-da)>1e-9)break;
   if(hit(ctx)){try{await order._updateRewards();}catch(e){}return 'fixed 1 line';}
   var rem=cents(ctx.target)-cents(order.get_total_with_tax());
   for(var y=0;y<info.length&&y<4;y++){
    if(y===x)continue;var B=info[y];
    var r2=await nudge(ctx,B.l,B.d0,B.p0,B.G,rem,KW,false);
    if(typeof r2==='number'){try{await order._updateRewards();}catch(e){}return 'fixed 2 lines';}
    await B.l.set_custom_discount(B.d0);
   }
  }
  await A.l.set_custom_discount(A.d0);
 }
 return 'skip: no line could take the gap';
}
async function after(ctx,comp){
 try{
  if(!(await settled(ctx))){S.last='skip: discount not uniform';st('ok');return;}
  var r=await fix(ctx);S.last=r;L(r);
  if(r.indexOf('skip')===0){try{comp.showNotification('خصم دقيق: ماقدرتش أظبط الإجمالي، اتساب زي ما هو',5000);}catch(e){}}
 }catch(e){S.last='error '+(e&&e.message);L('error',e&&e.message);}
}
function findChrome(){
 try{
  var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
  if(!root)return null;
  var found=null,seen=0;
  (function walk(n,d){
   if(found||!n||d>60||seen>30000)return;seen++;
   var c=n.component||(n.__owl__&&n.__owl__.component);
   if(c&&c.mainScreen&&typeof c.showScreen==='function'){found=c;return;}
   var ch=n.children||(n.__owl__&&n.__owl__.children);
   if(ch){var ks=Object.keys(ch);for(var i=0;i<ks.length;i++)walk(ch[ks[i]],d+1);}
  })(root.__owl__?root.__owl__:root,0);
  return found;
 }catch(e){return null;}
}
function findPopupClass(comp){
 try{
  var C=comp.constructor,g=0;
  while(C&&g++<30){
   if(Object.prototype.hasOwnProperty.call(C,'components')&&C.components&&C.components.GlobalDiscountPopupWidget)return C.components.GlobalDiscountPopupWidget;
   C=Object.getPrototypeOf(C);
  }
 }catch(e){}
 try{var m=window.odoo.loader.modules.get('point_of_sale.PosComponent');if(m&&m.components&&m.components.GlobalDiscountPopupWidget)return m.components.GlobalDiscountPopupWidget;}catch(e){}
 return null;
}
function patch(comp){
 try{
  var P=findPopupClass(comp);
  if(!P||!P.prototype||typeof P.prototype.confirm!=='function')return false;
  if(P.prototype.__posxXdisc){S.patched=true;st('ok');return true;}
  var orig=P.prototype.confirm;
  P.prototype.confirm=async function(){
   var ctx=null,self=this;
   try{if(on())ctx=capture(self.env.pos);}catch(e){ctx=null;}
   var r=await orig.apply(this,arguments);
   if(ctx)await after(ctx,comp);
   return r;
  };
  P.prototype.__posxXdisc=1;
  S.patched=true;st('ok');L('patched');
  return true;
 }catch(e){L('patch failed',e&&e.message);return false;}
}
var DELAYS=[500,1000,2000,4000,8000,16000,32000,60000];
function boot(i){
 i=i||0;
 if(S.patched)return;
 if(!document.body){return setTimeout(function(){boot(i);},300);}
 var c=findChrome();
 if(c&&patch(c))return;
 if(i<DELAYS.length){return setTimeout(function(){boot(i+1);},DELAYS[i]);}
 L('popup class not found');
}
var go=function(){if(!document.body)return setTimeout(go,300);boot(0);};
go();
window.__posxXdisc={state:S,fix:fix,capture:capture,patched:function(){return S.patched;}};
})();
}
