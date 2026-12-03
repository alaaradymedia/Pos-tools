// Refund payment: never pre-fill the refund payment method.
// Dawatech's bi_pos_payment module auto-adds the ORIGINAL order's payment methods as filled,
// selected payment lines when الدفع is clicked on a refund order (order.refund_order_payment_method_ids).
// Alaa's rule: the refund payment area must open EMPTY - he picks the method manually, every time.
// Fix: clear that property before the original الدفع handler runs. One property check per click,
// no render-loop work, no switch - always on.
if(!window.__posxRefundLoader&&location.pathname.indexOf('/pos')===0){window.__posxRefundLoader=1;
(function(){
function L(){try{console.log.apply(console,['[POS refund]'].concat([].slice.call(arguments)));}catch(e){}}
function patchProto(proto){
 if(!proto||proto.__posxRefundPatched)return !!proto;
 var orig=proto._onClickPay;
 if(typeof orig!=='function')return false;
 proto._onClickPay=function(){
  try{
   var o=this&&this.env&&this.env.pos&&this.env.pos.get_order&&this.env.pos.get_order();
   if(o&&o.refund_order_payment_method_ids)o.refund_order_payment_method_ids=null;
  }catch(e){}
  return orig.apply(this,arguments);
 };
 proto.__posxRefundPatched=true;
 L('patched _onClickPay: refund payment area will open empty');
 return true;
}
function findAndPatch(){
 try{
  var d=window.odoo&&window.odoo.__WOWL_DEBUG__;
  var root=d&&d.root;
  if(!root)return false;
  var found=null,seen=0;
  function walk(node,depth){
   if(found||!node||depth>60||seen>20000)return;
   seen++;
   var comp=node.component||(node.__owl__&&node.__owl__.component);
   if(comp&&comp.env&&comp.env.pos&&typeof comp._onClickPay==='function'){found=comp;return;}
   var ch=node.children||(node.__owl__&&node.__owl__.children);
   if(ch){var ks=Object.keys(ch);for(var i=0;i<ks.length;i++)walk(ch[ks[i]],depth+1);}
  }
  walk(root.__owl__||root,0);
  if(!found)return false;
  return patchProto(Object.getPrototypeOf(found));
 }catch(e){return false;}
}
var tries=0;
var timer=setInterval(function(){
 if(document.hidden)return;
 tries++;
 if(findAndPatch()){clearInterval(timer);timer=null;window.__posxRefund={patched:true,tries:tries};}
 else if(tries>300){clearInterval(timer);timer=null;L('gave up: ProductScreen not found');}
},1500);
if(findAndPatch()){clearInterval(timer);timer=null;window.__posxRefund={patched:true,tries:0};}
})();
}
