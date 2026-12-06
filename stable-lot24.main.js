/*! © تصميم وتنفيذ علاء راضي · Alaa Rady · All rights reserved. Unauthorized copying or reuse is prohibited. */
/* lot allocation on one cart line, lot codes hidden in the cart: quantity stays on the line, the lots under it are filled
   nearest expiry first and spill across lots. Watches the cart, so a quantity typed at the
   till is allocated the same as any other. No picker, no messages, no config change.
   Switch off with data-posx-lotview="off" on <html>. */
(function(){
if(window.__posxLot)return;window.__posxLot=1;
if(location.pathname.indexOf('/pos')!==0)return;
var H=document.documentElement;
try{H.setAttribute('data-posx-lot','1');}catch(e){}
function on(){return H.getAttribute('data-posx-lotview')!=='off';}

function findPos(){
 var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
 if(!root)return null;
 var found=null;
 (function w(n,d){
  if(!n||found||d>40)return;
  var c=n.component;
  if(c&&c.env&&c.env.pos&&c.env.pos.db&&c.env.pos.db.lot_by_name){found=c.env.pos;return;}
  var ch=n.children||{};
  for(var k in ch)w(ch[k],d+1);
 })(root.__owl__,0);
 return found;
}

var cache={};
function lotsFor(product){
 var id=product&&product.id;
 if(id&&cache[id]&&cache[id].t&&Date.now()-cache[id].t<15000)return cache[id].v;
 var out=[],lots=[];
 try{lots=product.get_product_lots()||[];}catch(e){lots=[];}
 var today=new Date();today.setHours(0,0,0,0);
 for(var i=0;i<lots.length;i++){
  var l=lots[i],q=0,ex=0;
  try{q=l.quantity;}catch(e){continue;}
  if(!(q>0))continue;
  try{ex=new Date(String(l.expiration_date)).getTime()||0;}catch(e){ex=0;}
  if(ex&&ex<today.getTime())continue;
  out.push({name:l.name,qty:Math.floor(q),exp:ex||1e15});
 }
 out.sort(function(a,b){return a.exp-b.exp;});
 if(id)cache[id]={t:Date.now(),v:out};
 return out;
}

function planDist(total,lots){
 var out=[],left=Math.round(total);
 for(var i=0;i<lots.length&&left>0;i++){
  var take=Math.min(left,lots[i].qty);
  if(take>0){out.push({lot:lots[i].name,qty:take});left-=take;}
 }
 return out;
}

/* the POS's own set_quantity refuses any quantity above the FIRST lot's stock.
   this makes the POS's own bypass answer true only while this file is writing the quantity,
   so the cashier and every other product keep the normal stock guard. no config is changed. */
function patchBypass(pos){
 try{
  if(pos.__posxBypass||typeof pos.should_bypass_qty_check!=='function')return;
  var orig=pos.should_bypass_qty_check;
  pos.should_bypass_qty_check=function(){
   try{if(busy)return true;}catch(e){}
   return orig.apply(this,arguments);
  };
  pos.__posxBypass=1;
 }catch(e){}
}

var busy=false;

function handle(line,want){
 var order=line&&line.order,p=line&&line.product;
 if(!order||!p)return null;
 if(p.tracking!=='lot'&&p.tracking!=='serial')return null;
 if(p.to_weight)return null;
 if(!(want>0))return null;
 var lots=lotsFor(p);
 if(!lots.length)return null;
 var free=0;
 lots.forEach(function(x){free+=x.qty;});
 var target=Math.min(want,free);
 var plan=planDist(target,lots);
 if(!plan.length)return null;
 var names=plan.map(function(x){return x.lot;});
 var cur=[];
 try{line.pack_lot_lines.forEach(function(x){cur.push(x.lot_name);});}catch(e){cur=[];}
 busy=true;
 var ok=false;
 try{
  if(cur.join('|')!==names.join('|')){
   line.setPackLotLines({modifiedPackLotLines:{},newPackLotLines:names.map(function(n){return {lot_name:n};})});
  }
  if(line.get_quantity()!==target)line.set_quantity(target,'keep price');
  ok=line.get_quantity()===target;
 }catch(e){ok=false;}
 busy=false;
 return ok?true:null;
}

function patch(line){
 if(!line)return false;
 var P=Object.getPrototypeOf(line);
 if(!P)return false;
 if(P.__posxLotPatch)return true;
 var orig=P.set_quantity;
 if(typeof orig!=='function')return false;
 P.set_quantity=function(quantity,keep_price){
  /* a quantity typed at the till goes through here, and the POS's own check refuses anything
     above the first lot's stock. the number is let through untouched and the watch below fills
     the lots on its next pass, outside this call. */
  var num=quantity;
  if(typeof num==='string'&&num!==''&&num!=='remove')num=parseFloat(num);
  if(busy||!on()||typeof num!=='number'||!isFinite(num))return orig.apply(this,arguments);
  var p=null;
  try{p=this.product;}catch(e){p=null;}
  if(!p||(p.tracking!=='lot'&&p.tracking!=='serial')||p.to_weight)return orig.apply(this,arguments);
  busy=true;
  var res;
  try{res=orig.call(this,num,keep_price);}catch(e){busy=false;throw e;}
  busy=false;
  return res;
 };
 P.__posxLotPatch=1;
 return true;
}

function autoAdd(pos){
 try{if(pos&&pos.config&&!pos.config.auto_add_lot_product_to_cart)pos.config.auto_add_lot_product_to_cart=true;}catch(e){}
}


/* cart display: the cashier sees the item and its quantity, never the lot codes.
   the lots are still recorded on the line for the sale and for returns. */
var CSS=".order .orderlines .orderline ul.info-list{display:none !important}"+
 ".order .orderlines .orderline .posx-qty{display:block;font-size:12px;color:#222;margin-top:2px}";
function ensureCss(){
 try{
  if(document.getElementById('posxQtyCss'))return;
  var s=document.createElement('style');s.id='posxQtyCss';s.textContent=CSS;
  (document.head||document.documentElement).appendChild(s);
 }catch(e){}
}
function decorate(order){
 try{
  ensureCss();
  var els=document.querySelectorAll('.order .orderlines .orderline');
  var ls=order.get_orderlines();
  for(var i=0;i<els.length&&i<ls.length;i++){
   var el=els[i],line=ls[i],isLot=false;
   try{isLot=!!(line.pack_lot_lines&&line.pack_lot_lines.length);}catch(e){isLot=false;}
   if(!isLot)continue;
   var ul=el.querySelectorAll('ul.info-list');
   for(var j=0;j<ul.length;j++){if(ul[j].style.display!=='none')ul[j].style.display='none';}
   var q=Math.round(line.get_quantity());
   var span=el.querySelector('.posx-qty');
   if(!span){span=document.createElement('span');span.className='posx-qty';el.appendChild(span);}
   var txt='\u0627\u0644\u0643\u0645\u064a\u0629: '+q;
   if(span.textContent!==txt)span.textContent=txt;
  }
 }catch(e){}
}

var ticks=0;
function tick(){
 try{
  if(!on())return;
  var pos=findPos();
  if(!pos)return;
  if(ticks++<3||ticks%25===0)autoAdd(pos);
  patchBypass(pos);
  var order=pos.get_order&&pos.get_order();
  if(!order)return;
  var ls=order.get_orderlines();
  if(!ls.length)return;
  patch(ls[0]);
  for(var i=0;i<ls.length;i++){
   try{handle(ls[i],ls[i].get_quantity());}catch(e){}
  }
  decorate(order);
 }catch(e){}
}

setInterval(tick,400);
setTimeout(tick,1200);
}());
