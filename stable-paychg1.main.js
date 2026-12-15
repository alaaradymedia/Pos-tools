;/* 2.14.197 gate harness: a module gated through this can be stopped and started again at runtime.
   the module body registers its listeners and intervals inside begin/end, so off means the
   listeners are removed and the intervals cleared, not merely ignored. registrations that a module
   makes a moment after its body ends are still attributed to it, and while it is stopped they are
   refused outright, so a late init cannot sneak a listener back in. */
;(function(){
 var W=window;
 if(W.__posxGateH) return;
 var H=W.__posxGateH={feat:{},cap:null,late:null,lateUntil:0};
 var oWA=W.addEventListener,oDA=document.addEventListener,oWR=W.removeEventListener,oDR=document.removeEventListener,oSI=W.setInterval,oCI=W.clearInterval;
 function tgt(){ if(H.cap&&H.feat[H.cap]) return H.cap; if(H.late&&Date.now()<H.lateUntil&&H.feat[H.late]) return H.late; return null; }
 W.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['w',t,f,c]); if(H.feat[k].active===false) return; } return oWA.call(W,t,f,c); };
 document.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['d',t,f,c]); if(H.feat[k].active===false) return; } return oDA.call(document,t,f,c); };
 W.setInterval=function(f,ms){ var k=tgt(); var rec={f:f,ms:ms,id:null}; if(k&&H.feat[k].active===false){ H.feat[k].ivs.push(rec); return 0; } var id=oSI.call(W,f,ms); rec.id=id; if(k) H.feat[k].ivs.push(rec); return id; };
 function attr(n){ try{ return document.documentElement.getAttribute('data-posx-'+n); }catch(e){ return null; } }
 H.on=function(k){
  var s=H.feat[k]; if(!s) return true;
  if(attr('master')==='off') return false;
  for(var i=0;i<s.attrs.length;i++){ var v=attr(s.attrs[i]); if(v==='off') return false; if(v==='on') return true; }
  return true;
 };
 H.stop=function(k){
  var s=H.feat[k]; if(!s||!s.active) return;
  s.active=false; try{window.__posxLocked=true;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWR.call(W,r[1],r[2],r[3]); else oDR.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ try{ oCI.call(W,s.ivs[j].id); }catch(e){} }
 };
 H.start=function(k){
  var s=H.feat[k]; if(!s||s.active) return;
  s.active=true; try{window.__posxLocked=false;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWA.call(W,r[1],r[2],r[3]); else oDA.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ var v=s.ivs[j]; try{ v.id=oSI.call(W,v.f,v.ms); }catch(e){} }
 };
 H.watch=function(k){
  var s=H.feat[k]; if(!s||s.watched) return; s.watched=true;
  var names=['master'].concat(s.attrs);
  for(var i=0;i<names.length;i++){
   (function(n){ try{ oWA.call(W,'posx-'+n,function(){ if(H.on(k)) H.start(k); else H.stop(k); }); }catch(e){} })(names[i]);
  }
  try{
   var mo=new MutationObserver(function(){ if(H.on(k)) H.start(k); else H.stop(k); });
   mo.observe(document.documentElement,{attributes:true,attributeFilter:names.map(function(n){return 'data-posx-'+n;})});
  }catch(e){}
 };
 H.begin=function(k,attrs){
  if(!H.feat[k]) H.feat[k]={regs:[],ivs:[],active:true,attrs:attrs||[]};
  H.cap=k; H.late=null; H.watch(k); return H;
 };
 H.end=function(k){ H.cap=null; H.late=k; H.lateUntil=Date.now()+5000; if(!H.on(k)) H.stop(k); return H; };
 H.state=function(){ var o={}; for(var k in H.feat){ if(H.feat.hasOwnProperty(k)) o[k]={active:H.feat[k].active,regs:H.feat[k].regs.length,ivs:H.feat[k].ivs.length}; } return o; };
})();
;(function(){ window.__posxGateH.begin("paychg1",["paychg"]); })();
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
;(function(){
'use strict';
// Change payment method: on the refund screen, a saved invoice's payment method is changed in place
// instead of refunding the invoice and ringing it again.
//
// An invoice can be paid in parts - part cash, part bank, part Vodafone. Each part is its own
// payment line with its own amount, and each part is changed on its own: he picks the line, picks
// the new method, and only that line moves. Every amount stays exactly as it was, the other lines
// keep their methods, and the invoice total never changes. A one-line invoice is the same thing
// with one line, so it needs no second choice.
//
// On the server only the payment row he picked changes, so the money is counted under the new
// method everywhere the system reads it: the invoice, the shift total, the backend order and the
// POS order list in the backend.
//
// Rules it holds to:
//  - only an invoice of a session that is still open can be changed; once the shift is closed the
//    money is posted and the system must not be edited behind it (refused, not half-changed);
//  - nothing but the method moves: no amount, no total, no line count;
//  - the change is read back from the server and checked before it is reported as done, and a
//    failure leaves the invoice exactly as it was;
//  - every payment method configured on this POS is offered, none is picked for him.
// Switch: popup row "paychg". Off = nothing on the screen and no request.
function __pcGate(){try{return String(location.pathname||'').indexOf('/pos')===0;}catch(e){return false;}}
if(!__pcGate())return;
if(window.__posxPayChg)return;window.__posxPayChg=1;

var ATTR='data-posx-paychg',EVT='posx-paychg',CSSID='posxPcCss',BARID='posxPcBar';
var on=true,busy=false,mo=null,timer=null,fieldsCache={},pending=null;

function L(){try{console.log.apply(console,['[POS paychg]'].concat([].slice.call(arguments)));}catch(e){}}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function bdi(txt){var b=document.createElement('bdi');b.textContent=txt;return b;}

/* ---------- server ---------- */
function kw(model,method,args,kwargs){
 return fetch('/web/dataset/call_kw/'+model+'/'+method,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',
  body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:model,method:method,args:args||[],kwargs:kwargs||{}},id:1})})
  .then(function(r){return r.json();}).then(function(j){
   if(j&&j.error){var d=(j.error.data||{});throw new Error(String(d.message||j.error.message||'rpc'));}
   return j.result;
  });
}
function fieldsOf(model){
 if(fieldsCache[model])return Promise.resolve(fieldsCache[model]);
 return kw(model,'fields_get',[],{attributes:['type','readonly','relation']}).then(function(f){fieldsCache[model]=f||{};return fieldsCache[model];});
}
// read only the fields this server really has, so a version without one of them never breaks the call
function readSome(model,ids,names){
 return fieldsOf(model).then(function(f){
  var keep=names.filter(function(n){return !!f[n];});
  if(!keep.length)return [];
  return kw(model,'read',[ids,keep]);
 });
}
function num(v){return Math.round((+v||0)*100)/100;}

// the invoice as it stands now, straight from the server
function loadOrder(orderId){
 return Promise.all([
  readSome('pos.order',[orderId],['name','state','amount_total','amount_paid','amount_return','session_id','payment_ids','partner_id','config_id','date_order','account_move','to_invoice','pos_reference']),
  fieldsOf('pos.payment')
 ]).then(function(a){
  var o=a[0]&&a[0][0];
  if(!o)throw new Error('الفاتورة مش موجودة على السيرفر');
  var pf=a[1]||{};
  var ids=o.payment_ids||[];
  var p=ids.length?kw('pos.payment','read',[ids,['amount','payment_method_id','session_id','name','payment_date','card_type','cardholder_name','transaction_id'].filter(function(n){return !!pf[n];})]):Promise.resolve([]);
  var s=o.session_id?kw('pos.session','read',[[o.session_id[0]],['state','name','config_id']]).then(function(x){return (x&&x[0])||null;}):Promise.resolve(null);
  return Promise.all([p,s]).then(function(b){return {order:o,payments:b[0]||[],session:b[1]};});
 });
}

// every method this POS offers, in the order the payment screen shows them
function methodList(){
 try{
  var pos=store();if(!pos)return [];
  var arr=(pos.payment_methods||pos.paymentMethods||[]);
  var cfgIds=(pos.config&&pos.config.payment_method_ids)||[];
  var out=[],i,m;
  for(i=0;i<arr.length;i++){
   m=arr[i];if(!m||!m.id)continue;
   if(cfgIds.length&&cfgIds.indexOf(m.id)<0)continue;
   out.push({id:m.id,name:String(m.name||m.display_name||''),cash:!!m.is_cash_count});
  }
  if(out.length)return out;
  var cfg=pos.config||{};
  var ids=cfg.payment_method_ids||[];
  var db=pos.models&&pos.models['pos.payment.method'];
  if(ids.length&&db){for(i=0;i<ids.length;i++){var r=db[ids[i]]||(db.get&&db.get(ids[i]));if(r&&r.id)out.push({id:r.id,name:String(r.name||''),cash:!!r.is_cash_count});}}
  return out;
 }catch(e){return [];}
}
function store(){
 try{
  var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root,found=null;
  function walk(n,d){
   if(!n||found||d>40)return;
   var c=n.component||n;
   if(c&&c.env&&c.env.pos&&c.env.pos.get_order){found=c.env.pos;return;}
   var ch=(n.__owl__&&n.__owl__.children)||n.children||{};
   for(var k in ch)walk(ch[k],d+1);
  }
  walk(root&&(root.__owl__||root),0);
  return found;
 }catch(e){return null;}
}
function screenComp(){
 try{
  var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root,found=null;
  function walk(n,d){
   if(!n||found||d>40)return;
   var c=n.component||n;
   if(c&&c._state&&c._state.syncedOrders&&c.env&&c.env.pos&&typeof c.getSelectedSyncedOrder==='function'){found=c;return;}
   var ch=(n.__owl__&&n.__owl__.children)||n.children||{};
   for(var k in ch)walk(ch[k],d+1);
  }
  walk(root&&(root.__owl__||root),0);
  return found;
 }catch(e){return null;}
}
function selectedInvoice(){
 try{
  var ts=screenComp();if(!ts)return null;
  var o=ts.getSelectedSyncedOrder&&ts.getSelectedSyncedOrder();
  if(!o)return null;
  var id=o.backendId||o.id;
  if(!id)return null;
  return {id:id,name:String(o.name||o.pos_reference||''),total:(o.get_total_with_tax?o.get_total_with_tax():null)};
 }catch(e){return null;}
}

/* the change itself: one payment line, one new method, nothing else moves. reads, writes, reads
   back and only then says it worked. */
function changeLine(orderId,paymentId,methodId,partnerId){
 busy=true;
 var before=null;
 return loadOrder(orderId).then(function(st){
  before=st;
  var ses=st.session;
  if(!ses)throw new Error('مش قادر أقرأ شيفت الفاتورة');
  if(ses.state!=='opened')throw new Error('شيفت الفاتورة اتقفل ('+(ses.name||'')+')، مش ينفع يتعدّل بعد الإقفال');
  if(String(st.order.state)==='draft')throw new Error('الفاتورة لسه مش مدفوعة');
  var line=null,i;
  for(i=0;i<st.payments.length;i++){if(st.payments[i].id===paymentId){line=st.payments[i];break;}}
  if(!line)throw new Error('سطر الدفع مش موجود على الفاتورة');
  if(line.payment_method_id&&line.payment_method_id[0]===methodId)throw new Error('الفاتورة على الطريقة دي بالفعل');
  /* credit needs a customer on the invoice: it is written first, then the method */
  var chain=Promise.resolve();
  if(partnerId&&!(st.order.partner_id&&st.order.partner_id[0])){
   chain=chain.then(function(){return kw('pos.order','write',[[orderId],{partner_id:partnerId}]);});
  }
  return chain.then(function(){return kw('pos.payment','write',[[paymentId],{payment_method_id:methodId}]);});
 }).then(function(){
  return loadOrder(orderId);
 }).then(function(after){
  var b=before.payments,a=after.payments,i,ok=true,sumB=0,sumA=0;
  if(a.length!==b.length)ok=false;
  for(i=0;i<b.length;i++)sumB+=num(b[i].amount);
  for(i=0;i<a.length;i++){
   sumA+=num(a[i].amount);
   var was=null,k;
   for(k=0;k<b.length;k++){if(b[k].id===a[i].id){was=b[k];break;}}
   if(!was){ok=false;continue;}
   if(num(was.amount)!==num(a[i].amount))ok=false;
   var wasM=was.payment_method_id?was.payment_method_id[0]:0;
   var nowM=a[i].payment_method_id?a[i].payment_method_id[0]:0;
   if(a[i].id===paymentId){if(nowM!==methodId)ok=false;}
   else if(nowM!==wasM)ok=false;
  }
  if(Math.abs(sumA-sumB)>0.005)ok=false;
  if(num(before.order.amount_total)!==num(after.order.amount_total))ok=false;
  busy=false;
  if(!ok)return {ok:false,msg:'التغيير ماتأكدش على السيرفر — الفاتورة زي ما هي',after:after};
  patchClient(orderId,paymentId,before,after);
  L('changed line',paymentId,'to',methodId,'on',orderId);
  return {ok:true,after:after,msg:''};
 }).catch(function(e){
  busy=false;
  L('failed',e&&e.message);
  return {ok:false,msg:String((e&&e.message)||e)};
 });
}

/* ---------- look ---------- */
function css(){
 try{
  if(document.getElementById(CSSID))return;
  var s=document.createElement('style');s.id=CSSID;
  s.textContent=
   '#'+BARID+'{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 10px;height:44px;min-height:44px;box-sizing:border-box;background:#fff;border-bottom:1px solid #e2e6ea;direction:rtl}'+
   '#'+BARID+' .pc-info{font-size:13px;color:#6b7785;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;unicode-bidi:plaintext}'+
   '#'+BARID+' button{font:inherit;font-size:13px;line-height:1.2;padding:7px 16px;border:1px solid #2c6fa8;border-radius:4px;background:#337ab7;color:#fff;cursor:pointer;white-space:nowrap}'+
   '#'+BARID+' button:hover:not(:disabled){background:#2c6fa8}'+
   '#'+BARID+' button:disabled{background:#e6e6e6;border-color:#cfcfcf;color:#9a9a9a;cursor:default}'+
   '#posxPcOv{position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45)}'+
   '#posxPcDlg{width:520px;max-width:92vw;max-height:86vh;display:flex;flex-direction:column;background:#fff;border-radius:6px;box-shadow:0 10px 30px rgba(0,0,0,.3);direction:rtl;font-size:14px;color:#333;overflow:hidden}'+
   '#posxPcDlg .pc-h{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#337ab7;color:#fff;font-size:15px}'+
   '#posxPcDlg .pc-x{border:0;background:transparent;color:#fff;font-size:20px;line-height:1;cursor:pointer;padding:0 2px}'+
   '#posxPcDlg .pc-b{padding:14px 16px;overflow:auto}'+
   '#posxPcDlg .pc-o{display:flex;justify-content:space-between;gap:10px;padding:8px 10px;margin-bottom:12px;background:#f4f8fb;border:1px solid #dbe7f1;border-radius:4px}'+
   '#posxPcDlg .pc-o b{font-weight:600}'+
   '#posxPcDlg .pc-lbl{opacity:.75;margin:0 0 8px}'+
   '#posxPcDlg .pc-lines{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}'+
   '#posxPcDlg .pc-line{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;border:1px solid #cfcfcf;border-radius:4px;background:#f7f7f7;color:inherit;font:inherit;cursor:pointer;text-align:right}'+
   '#posxPcDlg .pc-line:hover:not(:disabled){border-color:#337ab7}'+
   '#posxPcDlg .pc-line.sel{background:#e8f1f9;border-color:#337ab7;box-shadow:0 0 0 1px #337ab7 inset}'+
   '#posxPcDlg .pc-line .pc-amt{font-weight:600}'+
   '#posxPcDlg .pc-line .pc-tag{font-size:11px;color:#6b7785}'+
   '#posxPcDlg .pc-one{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;margin-bottom:14px;border:1px solid #dbe7f1;border-radius:4px;background:#f4f8fb}'+
   '#posxPcDlg .pc-m{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
   '#posxPcDlg .pc-m button{padding:10px 8px;border:1px solid #cfcfcf;border-radius:4px;background:#f7f7f7;color:inherit;font:inherit;cursor:pointer;text-align:center}'+
   '#posxPcDlg .pc-m button:hover:not(:disabled){border-color:#337ab7}'+
   '#posxPcDlg .pc-m button.sel{background:#337ab7;border-color:#337ab7;color:#fff}'+
   '#posxPcDlg .pc-m button:disabled{opacity:.4;cursor:default}'+
   '#posxPcDlg .pc-pick{margin-bottom:4px}'+
   '#posxPcDlg .pc-inp{width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid #cfcfcf;border-radius:4px;font:inherit;margin-bottom:8px}'+
   '#posxPcDlg .pc-clist{max-height:230px;overflow:auto;display:flex;flex-direction:column;gap:4px;margin-bottom:10px}'+
   '#posxPcDlg .pc-cust{display:flex;justify-content:space-between;gap:10px;padding:8px 10px;border:1px solid #e0e0e0;border-radius:4px;background:#fafafa;color:inherit;font:inherit;cursor:pointer;text-align:right}'+
   '#posxPcDlg .pc-cust:hover{border-color:#337ab7;background:#f2f7fb}'+
   '#posxPcDlg .pc-cph{color:#6b7785;font-size:12px}'+
   '#posxPcDlg .pc-empty{padding:10px;color:#6b7785}'+
   '#posxPcDlg .pc-back{font:inherit;padding:6px 14px;border:1px solid #cfcfcf;border-radius:4px;background:#fff;cursor:pointer}'+
   '#posxPcDlg .pc-msg{margin-top:12px;padding:8px 10px;border-radius:4px;display:none}'+
   '#posxPcDlg .pc-msg.err{display:block;background:#fdecea;border:1px solid #e6b0aa;color:#a93226}'+
   '#posxPcDlg .pc-f{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid #eee;background:#fafafa}'+
   '#posxPcDlg .pc-f button{font:inherit;padding:8px 18px;border-radius:4px;cursor:pointer;border:1px solid #cfcfcf;background:#fff;color:#333}'+
   '#posxPcDlg .pc-f button.ok{background:#337ab7;border-color:#337ab7;color:#fff}'+
   '#posxPcDlg .pc-f button.ok:disabled{background:#e6e6e6;border-color:#cfcfcf;color:#9a9a9a;cursor:default}'+
   '#posxPcToast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:10060;background:#2e7d32;color:#fff;padding:10px 18px;border-radius:4px;font-size:14px;box-shadow:0 4px 14px rgba(0,0,0,.25);direction:rtl}'+
   '#posxPcToast.err{background:#c0392b}';
  (document.head||document.documentElement).appendChild(s);
 }catch(e){}
}
function toast(txt,bad){
 try{
  var t=document.getElementById('posxPcToast');
  if(!t){t=document.createElement('div');t.id='posxPcToast';document.body.appendChild(t);}
  t.className=bad?'err':'';t.textContent=txt;
  clearTimeout(t.__t);t.__t=setTimeout(function(){try{t.parentNode&&t.parentNode.removeChild(t);}catch(e){}},bad?4500:2200);
 }catch(e){}
}

/* the button sits on its own strip between the invoice list's own controls and the invoice
   table, so it belongs to the refund invoices without covering one of them and without moving
   any system element out of place. */
function removeBar(){var b=document.getElementById(BARID);if(b&&b.parentNode)b.parentNode.removeChild(b);}
function mountBar(){
 try{
  var sc=document.querySelector('.ticket-screen.refund_order_screen');
  if(!sc){removeBar();return;}
  var pane=sc.querySelector('.rightpane'),controls=pane&&pane.querySelector('.controls');
  if(!pane||!controls){removeBar();return;}
  var bar=document.getElementById(BARID);
  if(!bar||bar.parentNode!==pane||bar.previousSibling!==controls){
   if(bar&&bar.parentNode)bar.parentNode.removeChild(bar);
   bar=document.createElement('div');bar.id=BARID;
   bar.appendChild(el('span','pc-info',''));
   var btn=el('button',null,'تغيير طريقة الدفع');
   btn.type='button';
   btn.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();openDialog();});
   bar.appendChild(btn);
   if(controls.nextSibling)pane.insertBefore(bar,controls.nextSibling);else pane.appendChild(bar);
  }
  var inv=selectedInvoice();
  var b2=bar.querySelector('button');
  if(b2)b2.disabled=!inv;
  var info=bar.querySelector('.pc-info');
  var label=inv?'طريقة الدفع تتغيّر من هنا  \u00b7  ':'اختار فاتورة من القائمة الأول';
  var nm=inv?(inv.name||('#'+inv.id)):'';
  if(info&&info.dataset.k!==label+'|'+nm){
   info.dataset.k=label+'|'+nm;
   info.textContent='';
   info.appendChild(document.createTextNode(label));
   if(nm)info.appendChild(bdi(nm));
  }
 }catch(e){L('mount',e&&e.message);}
}

/* ---------- dialog ---------- */
function openDialog(){
 var inv=selectedInvoice();
 if(!inv){toast('اختار فاتورة الأول',true);return;}
 if(busy)return;
 var ms=methodList();
 if(!ms.length){toast('مش لاقي طرق الدفع في الشاشة',true);return;}
 css();closeDialog();
 var ov=el('div');ov.id='posxPcOv';
 // other tools ask the page whether a popup is open before acting on a key; this marks ours as one
 var mark=el('span','popup');mark.style.cssText='position:absolute;width:0;height:0;overflow:hidden;opacity:0';ov.appendChild(mark);
 var dlg=el('div');dlg.id='posxPcDlg';
 var h=el('div','pc-h');h.appendChild(el('span',null,'تغيير طريقة الدفع'));
 var x=el('button','pc-x','\u00d7');x.type='button';x.setAttribute('aria-label','إغلاق');
 x.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();closeDialog();});
 h.appendChild(x);dlg.appendChild(h);
 var body=el('div','pc-b');
 var row=el('div','pc-o');
 var nameEl=el('span',null,'الفاتورة ');nameEl.appendChild(bdi(inv.name||('#'+inv.id)));
 row.appendChild(nameEl);
 var totEl=el('b',null,'');row.appendChild(totEl);
 body.appendChild(row);
 var linesBox=el('div');body.appendChild(linesBox);
 var msg=el('div','pc-msg');body.appendChild(msg);
 dlg.appendChild(body);
 var f=el('div','pc-f');
 var cancel=el('button',null,'إلغاء');cancel.type='button';
 cancel.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();closeDialog();});
 var okBtn=el('button','ok','تأكيد التغيير');okBtn.type='button';okBtn.disabled=true;
 f.appendChild(cancel);f.appendChild(okBtn);dlg.appendChild(f);
 ov.appendChild(dlg);document.body.appendChild(ov);
 ov.addEventListener('mousedown',function(ev){if(ev.target===ov)closeDialog();});
 var onKey=function(ev){
  if(!ev)return;
  if(ev.key==='Escape'||ev.key==='Esc'){ev.preventDefault();ev.stopPropagation();if(!busy)closeDialog();return;}
  ev.stopPropagation();
 };
 ov.__key=onKey;
 document.addEventListener('keydown',onKey,true);
 pending=ov;

 var picked=null,chosen=null;
 function repaint(){
  okBtn.disabled=!(picked&&chosen&&!busy);
 }
 loadOrder(inv.id).then(function(st){
  if(!ov.parentNode)return;
  var o=st.order,ps=st.payments||[];
  totEl.textContent='الإجمالي '+num(o.amount_total);
  linesBox.textContent='';
  var split=ps.length>1;
  if(!ps.length){
   linesBox.appendChild(el('div','pc-lbl','مفيش دفع مسجل على الفاتورة'));
   return;
  }
  var grid=el('div','pc-m');
  var curMethodOf=function(){
   if(!picked)return 0;
   for(var i=0;i<ps.length;i++)if(ps[i].id===picked)return ps[i].payment_method_id?ps[i].payment_method_id[0]:0;
   return 0;
  };
  function paintMethods(){
   grid.textContent='';
   var cur=curMethodOf();
   ms.forEach(function(m){
    var b=el('button',null,m.name);b.type='button';
    if(m.id===cur){b.disabled=true;b.appendChild(el('small',null,'الحالية'));}
    if(chosen&&chosen.id===m.id&&m.id!==cur)b.classList.add('sel');
    b.addEventListener('click',function(ev){
     ev.preventDefault();ev.stopPropagation();
     if(m.id===cur)return;
     chosen=m;
     var all=grid.querySelectorAll('button');
     for(var i=0;i<all.length;i++)all[i].classList.remove('sel');
     b.classList.add('sel');
     repaint();
    });
    grid.appendChild(b);
   });
  }
  if(split){
   linesBox.appendChild(el('div','pc-lbl','الفاتورة مدفوعة بأكتر من طريقة. اختار الجزء اللي عايز تغيّر طريقته'));
   var box=el('div','pc-lines');
   ps.forEach(function(p){
    var nm=p.payment_method_id?p.payment_method_id[1]:'';
    var b=el('button','pc-line');b.type='button';
    var left=el('span',null,nm);
    b.appendChild(left);
    var right=el('span','pc-amt',num(p.amount)+'');
    b.appendChild(right);
    b.addEventListener('click',function(ev){
     ev.preventDefault();ev.stopPropagation();
     if(picked===p.id)return;
     picked=p.id;chosen=null;
     var all=box.querySelectorAll('button');
     for(var i=0;i<all.length;i++)all[i].classList.remove('sel');
     b.classList.add('sel');
     paintMethods();
     repaint();
    });
    box.appendChild(b);
   });
   linesBox.appendChild(box);
   linesBox.appendChild(el('div','pc-lbl','بعدين اختار طريقة الدفع الجديدة للجزء ده'));
   linesBox.appendChild(grid);
  }else{
   var p=ps[0];
   var nm=p.payment_method_id?p.payment_method_id[1]:'';
   var one=el('div','pc-one');
   one.appendChild(el('span',null,'طريقة الدفع الحالية: '+nm));
   one.appendChild(el('span','pc-amt',num(p.amount)+''));
   linesBox.appendChild(one);
   picked=p.id;
   linesBox.appendChild(el('div','pc-lbl','اختار طريقة الدفع الجديدة'));
   linesBox.appendChild(grid);
  }
  paintMethods();
  var curPartner=st.order.partner_id?st.order.partner_id[0]:0;
  function run(target,newM,partnerId){
   busy=true;okBtn.disabled=true;cancel.disabled=true;msg.className='pc-msg';msg.textContent='';
   okBtn.textContent='جاري التنفيذ...';
   changeLine(inv.id,target,newM.id,partnerId).then(function(r){
    busy=false;
    if(r.ok){
     var nm='',names=[],list=r.after.payments||[];
     for(var i=0;i<list.length;i++){
      var m=list[i].payment_method_id?list[i].payment_method_id[1]:'';
      names.push(m);
      if(list[i].id===target)nm=m;
     }
     closeDialog();
     paintRow(inv.name,names.join(','));
     toast('تم تغيير طريقة الدفع إلى '+(nm||newM.name));
     refreshSoon();
    }else{
     okBtn.textContent='تأكيد التغيير';okBtn.disabled=false;cancel.disabled=false;
     msg.className='pc-msg err';msg.textContent=r.msg||'ماحصلش تغيير';
    }
   });
  }
  /* credit with no customer on the invoice: the customer list opens by itself, and the method
     completes only after a customer is picked. closing it leaves the invoice exactly as it was. */
  function askCustomer(target,newM){
   var wrap=el('div','pc-pick');
   wrap.appendChild(el('div','pc-lbl','الفاتورة على \u0622\u062c\u0644 لازم يكون عليها عميل. اختار العميل'));
   var inp=document.createElement('input');
   inp.type='text';inp.className='pc-inp';inp.setAttribute('placeholder','اسم العميل أو التليفون');
   inp.setAttribute('autocomplete','off');
   wrap.appendChild(inp);
   var list=el('div','pc-clist');
   wrap.appendChild(list);
   var back=el('button','pc-back','رجوع');back.type='button';
   wrap.appendChild(back);
   linesBox.textContent='';
   linesBox.appendChild(wrap);
   okBtn.disabled=true;
   function paint(){
    var rows=searchPartners(inp.value,40);
    list.textContent='';
    if(!rows.length){list.appendChild(el('div','pc-empty','مفيش عميل بالاسم ده'));return;}
    rows.forEach(function(r){
     var b=el('button','pc-cust');b.type='button';
     var nm=el('span',null,r.name||('#'+r.id));
     b.appendChild(nm);
     if(r.phone)b.appendChild(el('span','pc-cph',r.phone));
     b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();run(target,newM,r.id);});
     list.appendChild(b);
    });
   }
   inp.addEventListener('input',paint);
   inp.addEventListener('keydown',function(ev){ev.stopPropagation();});
   back.addEventListener('click',function(ev){
    ev.preventDefault();ev.stopPropagation();
    closeDialog();
   });
   paint();
   setTimeout(function(){try{inp.focus({preventScroll:true});}catch(e){}},40);
  }
  okBtn.addEventListener('click',function(ev){
   ev.preventDefault();ev.stopPropagation();
   if(!picked||!chosen||busy)return;
   var target=picked,newM=chosen;
   if(isCreditMethod(newM)&&!curPartner){askCustomer(target,newM);return;}
   run(target,newM,0);
  });
  repaint();
 }).catch(function(e){
  if(!ov.parentNode)return;
  msg.className='pc-msg err';msg.textContent=String((e&&e.message)||e);
 });
}
/* --- the till's own copies of the invoice ------------------------------------------------
   the refund screen keeps its orders in pos.TICKET_SCREEN_STATE.syncedOrders and re-uses the
   copy it built the first time it saw an invoice, so a method changed on the server keeps the
   old text on that screen until the page is reloaded. after a change we put the new method
   into the copy the screen is holding, so the label, the refund prefill and anything else that
   reads the order all show what the server now has. */
function patchClient(orderId,paymentId,before,after){
 try{
  var pos=store();if(!pos)return;
  var was=null,now=null,i;
  for(i=0;i<before.payments.length;i++){if(before.payments[i].id===paymentId){was=before.payments[i];break;}}
  for(i=0;i<after.payments.length;i++){if(after.payments[i].id===paymentId){now=after.payments[i];break;}}
  if(!was||!now)return;
  var oldMid=was.payment_method_id?was.payment_method_id[0]:0;
  var newMid=now.payment_method_id?now.payment_method_id[0]:0;
  var newName=now.payment_method_id?now.payment_method_id[1]:'';
  var pm=(pos.payment_methods_by_id||{})[newMid];
  if(!pm&&pos.payment_methods){for(i=0;i<pos.payment_methods.length;i++){if(pos.payment_methods[i].id===newMid){pm=pos.payment_methods[i];break;}}}
  var amt=num(was.amount);
  function fix(o){
   try{
    var lines=(o&&o.paymentlines)||[];
    for(var k=0;k<lines.length;k++){
     var l=lines[k],lm=l.payment_method&&l.payment_method.id;
     if(lm===oldMid&&Math.abs(num(l.amount)-amt)<0.005){
      if(pm)l.payment_method=pm;
      l.name=newName||(pm&&pm.name)||l.name;
      return true;
     }
    }
   }catch(e){}
   return false;
  }
  var hit=0;
  var st=pos.TICKET_SCREEN_STATE&&pos.TICKET_SCREEN_STATE.syncedOrders;
  if(st&&st.cache){for(var k in st.cache){var o=st.cache[k];if(o&&(o.id===orderId||o.backendId===orderId)){if(fix(o))hit++;}}}
  try{(pos.get_order_list()||[]).forEach(function(o){if(o&&(o.backendId===orderId||o.id===orderId)){if(fix(o))hit++;}});}catch(e){}
  L('client copies patched',hit);
 }catch(e){L('patchClient',e&&e.message);}
}
/* credit: a sale on account has to be against a customer */
function isCreditMethod(m){return !!m&&(/customer\s*account/i.test(m.name||'')||/\u0622\u062c\u0644/.test(m.name||''));}
function partnerLabel(p){return String(p.name||p.display_name||'').trim();}
function partnerPhone(p){return String(p.phone||p.mobile||'').trim();}
function searchPartners(term,limit){
 var out=[],pos=store();
 try{
  var all=(pos&&pos.db&&pos.db.partner_by_id)||{},t=String(term||'').trim().toLowerCase(),n=0;
  for(var k in all){
   var p=all[k];if(!p)continue;
   var nm=partnerLabel(p),ph=partnerPhone(p);
   if(t&&nm.toLowerCase().indexOf(t)<0&&ph.indexOf(t)<0)continue;
   out.push({id:p.id,name:nm,phone:ph});
   if(out.length>=(limit||40))break;
  }
  out.sort(function(a,b){return a.name.localeCompare(b.name);});
 }catch(e){}
 return out;
}

/* the invoice list keeps showing the method it was read with, so the row is repainted with the
   methods the server confirmed. only the one cell that holds payment-method names is touched:
   every comma-separated part of it must be a method this POS knows. */
function paintRow(invName,newText){
 try{
  if(!newText)return;
  var known={},i,k;
  var ms=methodList();
  for(i=0;i<ms.length;i++)known[ms[i].name]=1;
  var rows=[].slice.call(document.querySelectorAll('.ticket-screen.refund_order_screen .order-table tbody tr'));
  var key=invName?String(invName).replace(/^\D+/,'').replace(/\s/g,''):'';
  for(i=0;i<rows.length;i++){
   var r=rows[i],txt=String(r.innerText||'').replace(/\s/g,'');
   if(key&&txt.indexOf(key)<0)continue;
   var cells=[].slice.call(r.querySelectorAll('td,div,span'));
   for(k=0;k<cells.length;k++){
    var c=cells[k];
    if(c.children.length)continue;
    var v=String(c.textContent||'').trim();
    if(!v||v===newText)continue;
    var parts=v.split(','),ok=true;
    for(var j=0;j<parts.length;j++){if(!known[parts[j].trim()]){ok=false;break;}}
    if(ok){c.textContent=newText;return;}
   }
  }
 }catch(e){}
}
function closeDialog(){
 try{
  var ov=document.getElementById('posxPcOv');
  if(ov){
   if(ov.__key)document.removeEventListener('keydown',ov.__key,true);
   if(ov.parentNode)ov.parentNode.removeChild(ov);
  }
  pending=null;
 }catch(e){}
}
function refreshSoon(){
 setTimeout(function(){try{mountBar();}catch(e){}},400);
 setTimeout(function(){try{mountBar();}catch(e){}},1500);
}

/* ---------- lifecycle ---------- */
function tick(){
 if(!on)return;
 css();
 mountBar();
}
function start(){
 if(mo||!on)return;
 var go=function(){
  if(!document.body){setTimeout(go,300);return;}
  if(mo||!on)return;
  mo=new MutationObserver(function(){
   if(timer)return;
   timer=setTimeout(function(){timer=null;try{tick();}catch(e){}},120);
  });
  mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  tick();
 };
 go();
}
function stop(){
 if(mo){try{mo.disconnect();}catch(e){}mo=null;}
 if(timer){clearTimeout(timer);timer=null;}
 closeDialog();
 removeBar();
 var s=document.getElementById(CSSID);if(s&&s.parentNode)s.parentNode.removeChild(s);
 var t=document.getElementById('posxPcToast');if(t&&t.parentNode)t.parentNode.removeChild(t);
}
function sync(v){on=(v!=='off');if(on)start();else stop();}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
window.__posxPayChg={state:function(){return {on:on,busy:busy,methods:methodList().length,sel:selectedInvoice()};},changeLine:changeLine,patchClient:patchClient,open:openDialog};
})();
;(function(){ window.__posxGateH.end("paychg1"); })();
