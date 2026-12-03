(function(){
// Unit refund: on the POS refund screen, refund a returned strip / pill of a box that was sold.
// Options come from the item card (master / non-master variants + ratio). Nothing is hardcoded.
// Price = the chosen variant's own price from the item card. The refund line is the chosen variant,
// so stock comes back as that variant in the warehouse of the open session.
// The refunded amount of the sold line is counted in "sold-unit equivalents" (1 strip = 0.5 box) so a
// second refund can never go over what was sold. Switch: popup row "unit".
if(window.__posxUnitLoader)return;window.__posxUnitLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
var ATTR='data-posx-unit',EVT='posx-unit',on=true,mo=null,box=null,choice={},fixed={},fixing={},CSSID='__posxUnitCss',busy=false;
function L(){try{console.log.apply(console,['[POS unit]'].concat([].slice.call(arguments)));}catch(e){}}
function env(){try{var found=null,root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
 function walk(n,d){if(!n||found||d>40)return;var c=n.component;if(c&&c._state&&c._state.syncedOrders&&c.env&&c.env.pos){found=c;return;}var ch=n.children||{};for(var k in ch)walk(ch[k],d+1);}
 if(root)walk(root.__owl__,0);return found;}catch(e){return null;}}
function NB(){try{return window.odoo.loader.modules.get('point_of_sale.NumberBuffer');}catch(e){return null;}}
function fnum(v){var n=Math.round(v*100)/100;return String(n);}
function label(p){var m=/\(([^()]*)\)\s*$/.exec(String(p.display_name||p.name||''));return m?m[1]:'وحدة';}
function prod(pos,id){return pos.db.get_product_by_id(id);}
function ratioOf(p){var r=Number(p&&p.ratio);return r>0?r:1;}
// refunded_qty comes from the backend rounded to 4 decimals (2/3 becomes 0.6667), so a true whole
// unit can come back as 0.9999. Snap to the nearest integer when very close; real fractions stay.
function snapU(x){var r=Math.round(x);return Math.abs(x-r)<0.01?r:x;}
// all variants of the item card's family that are the same size or smaller than the sold one
function options(pos,sold){
 if(!sold)return [];
 var fam={},ids=[];
 var mid=sold.master_variant_id;mid=Array.isArray(mid)?mid[0]:mid;
 if(sold.is_master_variant||!mid){mid=sold.id;}
 ids.push(mid);(sold.non_master_variant_ids||[]).forEach(function(i){ids.push(i);});
 var sm=prod(pos,mid);if(sm&&sm.non_master_variant_ids&&sm.non_master_variant_ids.length){ids=[mid].concat(sm.non_master_variant_ids);}
 var out=[],seen={};
 ids.forEach(function(i){if(seen[i])return;seen[i]=1;var p=prod(pos,i);if(p&&ratioOf(p)>=ratioOf(sold))out.push(p);});
 out.sort(function(a,b){return ratioOf(a)-ratioOf(b);});
 return out.length>1?out:[];
}
function price(pos,p){
 try{var o=pos.get_order();var pl=(o&&o.pricelist)||pos.default_pricelist;if(pl&&p.get_price){var v=p.get_price(pl,1);if(typeof v==='number'&&isFinite(v))return v;}}catch(e){}
 return p.lst_price;
}
function css(){
 if(document.getElementById(CSSID))return;
 var st=document.createElement('style');st.id=CSSID;
 st.textContent='.ticket-screen .order-container{display:flex!important;flex-direction:column!important;overflow:hidden!important}'+
 '.ticket-screen .order-container .order-scroller{display:flex!important;flex-direction:column!important;flex:1 1 auto!important;min-height:0!important;height:100%!important;overflow:hidden!important}'+
'.ticket-screen .order-container .order{display:flex!important;flex-direction:column!important;flex:1 1 auto!important;min-height:0!important;height:100%!important;overflow:hidden!important}'+
 '.ticket-screen .order-container .order .orderlines{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important}'+
 '.ticket-screen .order-container .order>:not(.orderlines){flex:0 0 auto!important}'+
 '.ticket-screen .pads .subpads .numpad{display:none!important}'+
 '.ticket-screen .orderline li.refund-note{display:none!important}'+
 '.ticket-screen .orderline li.posx-rn{display:flex!important;justify-content:space-between;align-items:center;color:#d9261c!important;font-weight:600;margin-top:2px}'+
 '.ticket-screen .order-container .order .summary{margin-top:136px!important}'+
 '.ticket-screen .order-container .order #posx-unit-box+.summary{margin-top:0!important}'+
 '#posx-unit-box{box-sizing:border-box;height:136px;overflow:hidden;padding:4px 12px;border-top:1px solid #d9d9d9;border-bottom:1px solid #d9d9d9;text-align:right;direction:rtl}'+
 '#posx-unit-box .pu-t{display:flex;align-items:center;justify-content:space-between;height:18px;font-size:12px;line-height:1.2;margin-bottom:1px}'+
 '#posx-unit-box .pu-t span{opacity:.75}'+
 '#posx-unit-box .pu-x{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;flex:none;width:30px;min-width:30px;height:28px;min-height:28px;margin:0;padding:0;overflow:hidden;border:1px solid #cfcfcf;border-radius:4px;background:#f0eeee;color:#6c6c6c;cursor:pointer;transition:background .12s,color .12s}'+
 '#posx-unit-box .pu-x:hover:not(:disabled){background:#fdecea;color:#c0392b;border-color:#e6b0aa}'+
 '#posx-unit-box .pu-x:active:not(:disabled){background:#f5c6c0;color:#a93226}'+
 '#posx-unit-box .pu-x:disabled{opacity:.35;cursor:default}'+
 '#posx-unit-box .pu-x svg{display:block!important;width:16px!important;height:16px!important;max-width:16px!important;max-height:16px!important;flex:none!important;margin:0!important}'+
 '#posx-unit-box .pu-r{display:flex;gap:6px;flex-wrap:wrap}'+
 '#posx-unit-box .pu-b{flex:1 1 0;min-width:70px;padding:2px 6px;border:1px solid #cfcfcf;border-radius:4px;background:#f0eeee;color:inherit;cursor:pointer;text-align:center;font:inherit;line-height:1.25}'+
 '#posx-unit-box .pu-b small{display:block;opacity:.7;font-size:11px}'+
 '#posx-unit-box .pu-b.sel{background:var(--pu-bg,#337ab7);color:var(--pu-fg,#fff);border-color:var(--pu-bg,#337ab7)}'+
 '#posx-unit-box .pu-n{display:flex;gap:4px;margin-top:4px;height:30px;direction:ltr}'+
 '#posx-unit-box .pu-n button{flex:1 1 0;min-width:0;padding:0 2px;border:1px solid #cfcfcf;border-radius:4px;background:#f0eeee;color:inherit;cursor:pointer;font:inherit;font-size:15px;line-height:1}'+
 '#posx-unit-box .pu-n button.sel{background:var(--pu-bg,#337ab7);color:var(--pu-fg,#fff);border-color:var(--pu-bg,#337ab7)}'+
 '#posx-unit-box .pu-n .pu-q{flex:1.4 1 0;min-width:0;box-sizing:border-box;height:100%;margin:0;padding:0 4px;text-align:center;font:inherit;font-size:16px;font-weight:bold;color:inherit;background:#fff;border:1px solid #cfcfcf;border-radius:4px;outline:none;direction:ltr}'+
 '#posx-unit-box .pu-n .pu-q:focus{border-color:var(--pu-bg,#337ab7);box-shadow:0 0 0 1px var(--pu-bg,#337ab7)}'+
 '#posx-unit-box .pu-i{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;height:28px;font-size:12px;line-height:1.3}'+
 '#posx-unit-box .pu-it{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
 (document.head||document.documentElement).appendChild(st);
}
function paintColors(){
 try{var s=document.querySelector('.ticket-screen .mode-button.selected-mode');if(!s)return;var c=getComputedStyle(s);
  box.style.setProperty('--pu-bg',c.backgroundColor);box.style.setProperty('--pu-fg',c.color);}catch(e){}
}
function removeBox(){if(box&&box.parentNode)box.parentNode.removeChild(box);box=null;}
function selected(ts){
 try{var order=ts.getSelectedSyncedOrder();if(!order)return null;var id=ts.getSelectedOrderlineId();
  var line=order.orderlines.find(function(l){return l.id==id;});if(!line)return null;return {order:order,line:line};}catch(e){return null;}
}
// make the sold line's refunded amount count in sold-unit equivalents
async function fixRefunded(ts,order){
 var key=order.backendId;if(!key||fixing[key])return;
 fixing[key]=1;
 try{
  var pos=ts.env.pos,ids=order.orderlines.map(function(l){return l.id;}).filter(Boolean);
  if(!ids.length)return;
  var r=await fetch('/web/dataset/call_kw/pos.order.line/search_read',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:'pos.order.line',method:'search_read',args:[[['refunded_orderline_id','in',ids]]],kwargs:{fields:['refunded_orderline_id','product_id','qty']}}})});
  var j=await r.json();var rows=j.result||[];
  order.orderlines.forEach(function(l){
   var sp=l.product;if(!sp)return;
   var fam=options(pos,sp);var any=(sp.non_master_variant_ids&&sp.non_master_variant_ids.length)||sp.is_master_variant||sp.master_variant_id;
   if(!any)return;
   var eq=0;
   rows.forEach(function(x){if(x.refunded_orderline_id&&x.refunded_orderline_id[0]===l.id){var vp=prod(pos,x.product_id[0]);var rv=vp?ratioOf(vp):ratioOf(sp);eq+=(-x.qty)*ratioOf(sp)/rv;}});
   eq=Math.round(eq*10000)/10000;
   l.refunded_qty=eq;
   var d=pos.toRefundLines&&pos.toRefundLines[l.id];
   if(d&&!d.destinationOrderUid)d.orderline.refundedQty=eq;
  });
  fixed[key]=Date.now();
 }catch(e){L('fix failed',e&&e.message);}
 fixing[key]=0;
}
function detailOf(ts,line){return ts._getToRefundDetail(line);}
// Auto card refresh (popup row "sync"): when the refund screen shows an order, re-read its
// item cards from the server (read-only), so a card edit (Box+Unit -> Box only, price, ratio)
// is already applied when the screen opens. No F5, no button. Same in-place update the
// manual refresh button uses, so every open order and line keeps working.
var KEEP=['has_bom_lines','is_master','is_master_variant','master_variant_id','non_master_variant_ids','ratio','lst_price','tracking','taxes_id','is_pack','max_qty_for_sell','barcode','default_code','multi_barcodes','display_name','name'];
var syncLast={key:'',t:0},syncBusy=false;
async function syncCards(ts,order){
 if(!on||syncBusy)return;
 try{
  var pos=ts.env.pos,ids={};
  order.orderlines.forEach(function(l){var p=l.product;if(!p)return;ids[p.id]=1;
   var mv=p.master_variant_id;mv=Array.isArray(mv)?mv[0]:mv;if(mv)ids[mv]=1;
   (p.non_master_variant_ids||[]).forEach(function(i){ids[i]=1;});
   var mp=mv&&prod(pos,mv);if(mp)(mp.non_master_variant_ids||[]).forEach(function(i){ids[i]=1;});
  });
  var list=Object.keys(ids).map(Number);if(!list.length)return;
  var key=String(order.backendId||order.uid)+':'+list.join(','),now=Date.now();
  if(syncLast.key===key&&now-syncLast.t<3000)return;
  syncLast={key:key,t:now};syncBusy=true;
  var sess=window.odoo&&window.odoo.pos_session_id;
  var r=await fetch('/web/dataset/call_kw/pos.session/get_pos_ui_product_product_by_params',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:'pos.session',method:'get_pos_ui_product_product_by_params',args:[sess,{domain:[['id','in',list]]}],kwargs:{}}})});
  var j=await r.json();var rows=(j&&j.result)||[];var upd=0,add=0;
  rows.forEach(function(rp){var ex=pos.db.product_by_id[rp.id];
   if(ex){var oldN=ex.display_name;KEEP.forEach(function(k){if(k in rp){try{ex[k]=rp[k];}catch(e){}}});
    try{if(typeof ex.display_name==='string'&&typeof oldN==='string'&&!/^\s*\[/.test(oldN))ex.display_name=ex.display_name.replace(/^\s*\[[^\]]*\]\s*/,'');}catch(e){}
    upd++;}
   else{try{if(typeof rp.display_name==='string')rp.display_name=rp.display_name.replace(/^\s*\[[^\]]*\]\s*/,'');}catch(e){}
    try{if(typeof pos._loadProductProduct==='function'){pos._loadProductProduct([rp]);add++;}}catch(e){L('sync add',e&&e.message);}}
  });
  // second pass: siblings discovered only after the master updated (e.g. Unit added back to the card)
  var had={};list.forEach(function(i){had[i]=1;});
  var extra={};
  rows.forEach(function(rp){(rp.non_master_variant_ids||[]).forEach(function(i){if(!had[i])extra[i]=1;});
   var mv=rp.master_variant_id;mv=Array.isArray(mv)?mv[0]:mv;if(mv&&!had[mv])extra[mv]=1;});
  var exList=Object.keys(extra).map(Number);
  if(exList.length){
   var r2=await fetch('/web/dataset/call_kw/pos.session/get_pos_ui_product_product_by_params',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:'pos.session',method:'get_pos_ui_product_product_by_params',args:[sess,{domain:[['id','in',exList]]}],kwargs:{}}})});
   var j2=await r2.json();var rows2=(j2&&j2.result)||[];
   rows2.forEach(function(rp){var ex=pos.db.product_by_id[rp.id];
    if(ex){var oldN2=ex.display_name;KEEP.forEach(function(k){if(k in rp){try{ex[k]=rp[k];}catch(e){}}});
     try{if(typeof ex.display_name==='string'&&typeof oldN2==='string'&&!/^\s*\[/.test(oldN2))ex.display_name=ex.display_name.replace(/^\s*\[[^\]]*\]\s*/,'');}catch(e){}
     upd++;}
    else{try{if(typeof rp.display_name==='string')rp.display_name=rp.display_name.replace(/^\s*\[[^\]]*\]\s*/,'');}catch(e){}
     try{if(typeof pos._loadProductProduct==='function'){pos._loadProductProduct([rp]);add++;}}catch(e){L('sync add2',e&&e.message);}}
   });
   rows=rows.concat(rows2);
  }
  window.__posxSyncLast={t:Date.now(),ids:list.length,got:rows.length,upd:upd,add:add};
  L('cards synced',upd,'upd',add,'add');
  if(upd||add){if(box)box.dataset.sig='';refresh();}
 }catch(e){L('sync failed',e&&e.message);}
 syncBusy=false;
}
function ensureBox(){
 css();
 var host=document.querySelector('.ticket-screen .order-container .order');
 var anchor=host&&host.querySelector('.summary');
 if(!host||!anchor){removeBox();return null;}
 if(!box||!box.parentNode||box.parentNode!==host){removeBox();box=document.createElement('div');box.id='posx-unit-box';host.insertBefore(box,anchor);}
 paintColors();
 return box;
}
// same space always reserved, so the bottom block never moves
function blankBox(){var b=ensureBox();if(!b)return;if(b.dataset.sig==='blank')return;b.dataset.sig='blank';b.style.pointerEvents='';b.innerHTML='';}
function renderBox(ts,sel){
 var pos=ts.env.pos,line=sel.line,sold=line.product,opts=options(pos,sold);
 if(!opts.length)opts=[sold];
 if(!ensureBox())return;
 var cur=choice[line.id];if(cur&&!opts.some(function(p){return p.id===cur;}))cur=choice[line.id]=null;
 var d=detailOf(ts,line),rs=ratioOf(sold);
 var remainSold=line.quantity-(line.refunded_qty||0);
 var cp=prod(pos,cur||sold.id),rc=ratioOf(cp),remainUnits=snapU(remainSold*rc/rs),pr=price(pos,cp);
 var sig=[line.id,cur||'-',d.qty,fnum(remainUnits),pr,d.destinationOrderUid].join('|');
 if(box.dataset.sig===sig)return;box.dataset.sig=sig;box.style.pointerEvents='';
 var hadFocus=!!(document.activeElement&&document.activeElement.classList&&document.activeElement.classList.contains('pu-q')&&box.contains(document.activeElement));
 box.innerHTML='';
 var t=document.createElement('div');t.className='pu-t';var tt=document.createElement('span');tt.textContent='اختار وحدة الاسترداد';t.appendChild(tt);
 var tr=document.createElement('button');tr.type='button';tr.className='pu-x';tr.title='مسح الاختيار';tr.setAttribute('aria-label','مسح الاختيار');tr.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>';
 tr.disabled=!(cur||(d.qty||0)>0);
 tr.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();clearSel(ts,line);});
box.appendChild(t);
 var row=document.createElement('div');row.className='pu-r';box.appendChild(row);
 opts.forEach(function(p){
  var b=document.createElement('button');b.type='button';b.className='pu-b'+(cur&&p.id===cur?' sel':'');
  b.appendChild(document.createTextNode(label(p)));
  var sm=document.createElement('small');sm.textContent=fnum(price(pos,p))+' '+(pos.currency&&pos.currency.name||'');b.appendChild(sm);
  b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();pick(ts,line,p.id);});
  row.appendChild(b);
 });
 var nr=document.createElement('div');nr.className='pu-n';box.appendChild(nr);
 var maxN=Math.floor(remainUnits+1e-9),q0=d.qty||0;
 function mk(txt,n,cls){var b=document.createElement('button');b.type='button';b.textContent=txt;if(cls)b.className=cls;
  b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();setQty(ts,line,n);});nr.appendChild(b);return b;}
 if(cur&&!d.destinationOrderUid&&maxN>=1){
  if(maxN<=10){for(var i=1;i<=maxN;i++)mk(String(i),(q0===i?0:i),q0===i?'sel':'');}
  else{
   mk('\u2212',Math.max(0,Math.floor(q0)-1));
   var qs=document.createElement('input');qs.type='text';qs.className='pu-q';qs.setAttribute('inputmode','numeric');qs.setAttribute('autocomplete','off');qs.setAttribute('aria-label','الكمية');qs.maxLength=4;qs.value=fnum(q0);
   ['keydown','keypress','keyup'].forEach(function(k){qs.addEventListener(k,function(ev){ev.stopPropagation();});});
   qs.addEventListener('focus',function(){try{qs.select();}catch(e){}});
   qs.addEventListener('input',function(){
    var v=qs.value.replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-0x660);}).replace(/\D/g,'');
    var n=v===''?0:Math.min(maxN,parseInt(v,10)||0);
    if(v!==''&&String(n)!==v)qs.value=String(n);else if(v!=='')qs.value=v;else qs.value='';
    if(n!==(detailOf(ts,line).qty||0))setQty(ts,line,n);
   });
   nr.appendChild(qs);if(hadFocus)qs.dataset.keepfocus='1';
   mk('+',Math.min(maxN,Math.floor(q0)+1));
   mk('\u0627\u0644\u0643\u0644',(q0===maxN?0:maxN),q0===maxN?'sel':'');
  }
 }
 var inf=document.createElement('div');inf.className='pu-i';
 var q=d.qty||0;
 var s=cur?('المتاح للاسترداد: '+fnum(remainUnits)+' '+label(cp)):'اختار الوحدة الأول، وبعدين اختار الكمية';
 if(cur&&q>0){s+='  |  المطلوب: '+fnum(q)+' '+label(cp)+'  |  القيمة: '+fnum(q*pr)+' جنيه';}
 var it=document.createElement('span');it.className='pu-it';it.textContent=s;inf.appendChild(it);inf.appendChild(tr);box.appendChild(inf);
 var kf=box.querySelector('.pu-q[data-keepfocus]');if(kf){try{kf.focus({preventScroll:true});var L2=kf.value.length;if(kf.value==='0')kf.select();else kf.setSelectionRange(L2,L2);}catch(e){}}
}
function clearSel(ts,line){
 try{
  var d=detailOf(ts,line);if(d.destinationOrderUid)return;
  choice[line.id]=null;d.qty=0;lastKey={};
  var nb=NB();try{if(nb&&nb.reset)nb.reset();}catch(e){}
  if(box)box.dataset.sig='';
  try{ts.render(true);}catch(e){}
  refresh();
 }catch(e){L('clearSel',e&&e.message);}
}
function setQty(ts,line,n){
 try{
  var d=detailOf(ts,line);if(d.destinationOrderUid)return;
  d.qty=n;lastKey={};
  var nb=NB();try{if(nb&&nb.reset)nb.reset();}catch(e){}
  if(box)box.dataset.sig='';
  try{ts.render(true);}catch(e){}
  refresh();
 }catch(e){L('setQty',e&&e.message);}
}
function pick(ts,line,pid){
 var d=detailOf(ts,line);
 if(d.destinationOrderUid)return;
 if(choice[line.id]===pid){clearSel(ts,line);return;}
 choice[line.id]=pid;d.qty=0;lastKey={};
 try{
  var pos=ts.env.pos,sold=line.product;
  var rc=ratioOf(prod(pos,pid)),rs=ratioOf(sold);
  var remainUnits=snapU((line.quantity-(line.refunded_qty||0))*rc/rs);
  if(Math.floor(remainUnits+1e-9)===1)d.qty=1;
 }catch(e){}
 var nb=NB();try{if(nb&&nb.reset)nb.reset();}catch(e){}
 if(box)box.dataset.sig='';
 refresh();
}

// Display only: a "المرتجع" line under the native total (and tax) = value of everything chosen to refund. Red, negative.
function removeNotes(){document.querySelectorAll('.posx-rn').forEach(function(e){if(e.parentNode)e.parentNode.removeChild(e);});}
function renderNotes(ts){
 try{
  var order=ts.getSelectedSyncedOrder();var pos=ts.env.pos;
  var els=document.querySelectorAll('.ticket-screen .order-container .orderlines .orderline');
  if(!order){removeNotes();return;}
  order.orderlines.forEach(function(l,i){
   var el=els[i];if(!el)return;
   var d=pos.toRefundLines&&pos.toRefundLines[l.id];
   var cur=choice[l.id];
   var ok=d&&!d.destinationOrderUid&&d.qty>0&&cur;
   var ex=el.querySelector('.posx-rn');
   if(!ok){if(ex&&ex.parentNode)ex.parentNode.removeChild(ex);return;}
   var cp=prod(pos,cur),pr=cp?price(pos,cp):l.price;
   var left='مرتجع: '+fnum(d.qty)+' '+(cp?label(cp):'');
   var right='-'+(Math.round(d.qty*pr*(1-(l.discount||0)/100)*100)/100).toFixed(2)+' جنيه';
   var ul=el.querySelector('ul.info-list');if(!ul)return;
   if(!ex||ex.parentNode!==ul){if(ex&&ex.parentNode)ex.parentNode.removeChild(ex);ex=document.createElement('li');ex.className='info posx-rn';ex.appendChild(document.createElement('span'));ex.appendChild(document.createElement('span'));ul.appendChild(ex);}
   if(ex.children[0].textContent!==left)ex.children[0].textContent=left;
   if(ex.children[1].textContent!==right)ex.children[1].textContent=right;
  });
 }catch(e){L('notes',e&&e.message);}
}
function removeRT(){var e=document.getElementById('posx-rt');if(e&&e.parentNode)e.parentNode.removeChild(e);}
function renderRT(ts){
 try{
  var order=ts.getSelectedSyncedOrder();var pos=ts.env.pos;
  var tot=document.querySelector('.ticket-screen .order-container .summary .entry.total');
  if(!order||!tot||!tot.parentNode){removeRT();return;}
  var sum=0;
  order.orderlines.forEach(function(l){
   var d=pos.toRefundLines&&pos.toRefundLines[l.id];if(!d||d.destinationOrderUid||!(d.qty>0))return;
   var cur=choice[l.id],p;
   if(cur&&cur!==l.product.id){var cp=prod(pos,cur);p=cp?price(pos,cp):l.price;}else{p=l.price;}
   sum+=d.qty*p*(1-(l.discount||0)/100);
  });
  sum=Math.round(sum*100)/100;
  var none=!(sum>0);
  var txt;try{txt=pos.format_currency(none?0:-sum);}catch(e){txt=null;}
  if(!txt)txt=fnum(none?0:-sum)+' '+(pos.currency&&pos.currency.name||'');
  var e=document.getElementById('posx-rt');
  var tax=tot.querySelector(':scope > .subentry');
  if(!e||e.parentNode!==tot||(tax&&e.nextElementSibling!==tax)){
   removeRT();
   e=document.createElement('div');e.id='posx-rt';
   var b=document.createElement('span');b.className='badge';b.textContent='المرتجع: ';
   var v=document.createElement('span');v.className='value';
   e.appendChild(b);e.appendChild(v);
   var bv=tot.querySelector(':scope > .badge');
   e.style.color='#d9261c';e.style.marginTop='4px';
   if(bv){var cs=getComputedStyle(bv);e.style.fontSize=cs.fontSize;e.style.fontWeight=cs.fontWeight;}
   if(tax)tot.insertBefore(e,tax);else tot.appendChild(e);
  }
  e.style.visibility=none?'hidden':'visible';
  var val=e.querySelector('.value');if(val.textContent!==txt)val.textContent=txt;
  e.querySelectorAll('span').forEach(function(x){x.style.color='#d9261c';});
 }catch(err){L('rt',err&&err.message);}
}
// native Odoo keeps the to-refund selections in localStorage (TO_REFUND_LINES), so they survive going back and page refresh.
// Selections that were never turned into a refund order are dropped when the refund screen is opened or left.
var lastPos=null;
function clearStale(){
 try{
  var ts=env();var pos=(ts&&ts.env&&ts.env.pos)||lastPos;if(!pos||!pos.toRefundLines)return;
  var n=0;Object.keys(pos.toRefundLines).forEach(function(k){var d=pos.toRefundLines[k];if(d&&!d.destinationOrderUid){delete pos.toRefundLines[k];n++;}});
  if(n&&pos.db&&pos.db.save)pos.db.save('TO_REFUND_LINES',pos.toRefundLines);
  choice={};lastKey={};window.__posxUnit&&(window.__posxUnit.choice=choice);
  if(box)box.dataset.sig='';
 }catch(e){L('clear',e&&e.message);}
}
function refresh(){
 if(!on||busy)return;busy=true;
 try{
  var sc=document.querySelector('.ticket-screen');
  if(!sc){if(bound){clearStale();bound=null;prepKey=null;prepDone=false;prepBusy=false;}removeBox();return;}
  var ts=env();if(!ts){return;}
  lastPos=ts.env.pos;
  renderRT(ts);renderNotes(ts);
  var sel=selected(ts);
  if(!sel){var o0=ts.getSelectedSyncedOrder&&ts.getSelectedSyncedOrder();if(o0){syncCards(ts,o0);blankBox();}else removeBox();return;}
  prepare(ts,sel.order);
  if(!prepDone){if(!box||!box.dataset.sig||box.dataset.sig==='blank'){blankBox();}else{box.style.pointerEvents='none';}return;}
  renderBox(ts,sel);
 }catch(e){L('refresh',e&&e.message);}
 finally{busy=false;}
}
// capture-phase handlers on the screen root: they run before the screen's own handlers
// Keys typed quickly build one number (1 then 2 = 12). A key after a pause (over KEYGAP ms) starts a new number (1, pause, 2 = 2).
// Backspace and the decimal point never start a new number.
var KEYGAP=1500,lastKey={};
function newNumber(ev,line){
 try{
  var buf=ev.detail&&ev.detail.buffer;buf=buf==null?'':String(buf);
  var st=lastKey[line.id]||{b:'',t:0},now=Date.now();
  if(buf&&st.b&&buf.length===st.b.length+1&&buf.indexOf(st.b)===0&&now-st.t>KEYGAP){
   var ch=buf.charAt(buf.length-1);
   if(/[0-9]/.test(ch)&&st.b.slice(-1)!=='.'&&st.b!=='-'){
    var nb=NB();if(nb&&nb.set){nb.set(ch);ev.detail.buffer=ch;buf=ch;}
   }
  }
  lastKey[line.id]={b:buf,t:now};
 }catch(e){L('keygap',e&&e.message);}
}
function onUpdate(ev){
 if(!on)return;
 try{
  var ts=env();if(!ts)return;var sel=selected(ts);if(!sel)return;
  // unit mode: the quantity comes only from the number buttons in the bottom panel. The native keypad can't put a refund quantity on a line.
  ev.stopPropagation();
  try{var nbk=NB();if(nbk&&nbk.reset)nbk.reset();}catch(e){}
  return;
  var cur=choice[sel.line.id],sold=sel.line.product;
  if(cur===sold.id)return;
  ev.stopPropagation();
  var pos=ts.env.pos,d=detailOf(ts,sel.line);
  if(!cur){var nb1=NB();if(nb1&&nb1.reset)nb1.reset();d.qty=0;if(box)box.dataset.sig='';refresh();return;}
  if(d.destinationOrderUid){var nb0=NB();if(nb0)nb0.reset();return;}
  var rc=ratioOf(prod(pos,cur)),rs=ratioOf(sold);
  var remain=snapU((sel.line.quantity-(sel.line.refunded_qty||0))*rc/rs);
  remain=Math.round(remain*10000)/10000;
  var buffer=ev.detail&&ev.detail.buffer,nb=NB();
  if(buffer==null||buffer===''){d.qty=0;}
  else{
   var q=Math.abs(parseFloat(String(buffer).replace(',','.')));
   if(!isFinite(q)){d.qty=0;}
   else if(q>remain+1e-9){
    if(nb)nb.reset();d.qty=0;
    ts.showPopup('ErrorPopup',{title:'الكمية أكبر من المتاح',body:'المطلوب '+fnum(q)+' والمتاح للاسترداد '+fnum(remain)+' '+label(prod(pos,cur))+'.'});
   }else{d.qty=q;}
  }
  if(box)box.dataset.sig='';refresh();
 }catch(e){L('update',e&&e.message);}
}
function onRefund(ev){
 if(!on)return;
 try{
  var ts=env();if(!ts)return;var pos=ts.env.pos;var sel=selected(ts);if(!sel)return;
  var order=sel.order,any=false;
  order.orderlines.forEach(function(l){
   var cur=choice[l.id];if(!cur||cur===l.product.id)return;
   var d=pos.toRefundLines&&pos.toRefundLines[l.id];if(!d||d.destinationOrderUid)return;
   if(!(d.qty>0))return;
   var cp=prod(pos,cur);if(!cp)return;
   d.orderline.productId=cur;d.orderline.price=price(pos,cp);any=true;
  });
  // the selected line is in unit mode and nothing typed: do not let the one-item shortcut refund a whole box
  var cs=choice[sel.line.id];
  if(!cs||cs!==sel.line.product.id){
   var d0=pos.toRefundLines&&pos.toRefundLines[sel.line.id];
   if(!d0||!(d0.qty>0)){
    if(!any){ev.stopPropagation();try{ts._state.ui.highlightHeaderNote=!ts._state.ui.highlightHeaderNote;}catch(e){}return;}
   }
  }
 }catch(e){L('refund',e&&e.message);}
}
var prepKey=null,prepDone=false,prepBusy=false;
function prepare(ts,order){
 var key=String(order.backendId||order.uid);
 if(key===prepKey&&(prepDone||prepBusy))return;
 if(key!==prepKey){prepKey=key;prepDone=false;}
 prepBusy=true;
 Promise.all([fixRefunded(ts,order),syncCards(ts,order)]).then(function(){
  prepDone=true;prepBusy=false;
  if(box)box.dataset.sig='';
  refresh();
 });
}
var bound=null;
function bind(){
 var sc=document.querySelector('.ticket-screen');
 if(!sc||bound===sc)return;
 fixed={};choice={};window.__posxUnit&&(window.__posxUnit.choice=choice);prepKey=null;prepDone=false;prepBusy=false;clearStale();
 if(bound){try{bound.removeEventListener('update-selected-orderline',onUpdate,true);bound.removeEventListener('do-refund',onRefund,true);}catch(e){}}
 sc.addEventListener('update-selected-orderline',onUpdate,true);
 sc.addEventListener('do-refund',onRefund,true);
 bound=sc;
}
function tick(){if(!on)return;bind();refresh();}
function stop(){clearStale();removeRT();removeNotes();if(mo){try{mo.disconnect();}catch(e){}mo=null;}removeBox();var st=document.getElementById(CSSID);if(st&&st.parentNode)st.parentNode.removeChild(st);if(bound){try{bound.removeEventListener('update-selected-orderline',onUpdate,true);bound.removeEventListener('do-refund',onRefund,true);}catch(e){}bound=null;}}
function start(){
 if(mo||!on)return;
 var go=function(){if(!document.body){return setTimeout(go,300);}if(mo||!on)return;var t=null;mo=new MutationObserver(function(){if(box&&(!box.isConnected||!box.parentNode||!box.parentNode.matches('.ticket-screen .order-container .order'))){if(document.querySelector('.ticket-screen')){if(t){clearTimeout(t);t=null;}tick();return;}}if(t)return;t=setTimeout(function(){t=null;tick();},120);});mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});tick();};go();
}
function sync(v){on=(v!=='off');if(on){css();start();}else{stop();}}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
window.__posxUnit={refresh:refresh,choice:choice};
})();
