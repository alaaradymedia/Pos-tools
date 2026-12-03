if(!window.__posxShiftLoader&&location.pathname.indexOf('/pos')===0){window.__posxShiftLoader=1;
// Shift total: a small chip at the top of the POS showing the live cash total of this branch's
// cashier (POS1 / "receive") session - same number on every station of the branch.
// total = POS payments in cash methods (Cash-Suzan/Matafy/Oscar) of the open POS1 session
//       + cash in/out lines of that session (expenses negative, revenues positive)
//       + cash customer (آجل) repayments of that session.
// Drafts never have payments, so only POS1-finalized orders count. New session = new id = starts at zero.
// Poll: one small aggregated read every 12s, plus an instant refetch right after a local payment /
// cash-in-out / repayment. Hover shows the expense/revenue lines and the customers who paid.
// Switch: popup row "shift".
(function(){
var ATTR='data-posx-shift',EVT='posx-shift',on=true;
var POLL=12000;
var box=null,tip=null,timer=null,mo=null;
var anchorEl=null,lastGeo=0;
var cur={sid:0,cfg:0,total:0,txt:'',stmt:[],reps:[],loading:false};
function L(){try{console.log.apply(console,['[POS shift]'].concat([].slice.call(arguments)));}catch(e){}}
function kw(model,method,args,kwargs){
 return fetch('/web/dataset/call_kw',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',
  body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:model,method:method,args:args,kwargs:kwargs||{}},id:1})})
  .then(function(r){return r.json();}).then(function(j){if(j&&j.error)throw new Error('rpc');return j.result;});
}
function ownConfigId(){
 try{var m=/[?&]config_id=(\d+)/.exec(location.href);if(m)return +m[1];}catch(e){}
 try{var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;var found=null;
  function walk(n,d){if(!n||found||d>40)return;var c=n.component;if(c&&c.env&&c.env.pos&&c.env.pos.config){found=c;return;}var ch=n.children||{};for(var k in ch)walk(ch[k],d+1);}
  if(root)walk(root.__owl__,0);
  if(found&&found.env.pos.config)return found.env.pos.config.id;
 }catch(e){}
 return 0;
}
function branchOf(name){
 return String(name||'').replace(/\s*\([^)]*\)\s*/g,' ').replace(/\s*POS\s*\d+\s*/i,' ').replace(/\s+/g,' ').trim();
}
function resolveSession(){
 return kw('pos.config','search_read',[[]],{fields:['id','name','user_type'],limit:50}).then(function(cfgs){
  var ownId=ownConfigId();var own=null,i;
  for(i=0;i<cfgs.length;i++)if(cfgs[i].id===ownId)own=cfgs[i];
  if(!own){cur.sid=0;cur.cfg=0;return 0;}
  var recv=null;
  if(own.user_type==='receive')recv=own;
  else{var br=branchOf(own.name);
   for(i=0;i<cfgs.length;i++){if(cfgs[i].user_type==='receive'&&branchOf(cfgs[i].name)===br){recv=cfgs[i];break;}}}
  if(!recv){cur.sid=0;cur.cfg=0;return 0;}
  cur.cfg=recv.id;
  return kw('pos.session','search_read',[[['config_id','=',recv.id],['state','=','opened']]],{fields:['id','name'],limit:1,order:'id desc'})
   .then(function(ss){var s=ss&&ss[0];var sid=s?s.id:0;
    if(sid!==cur.sid){cur.sid=sid;cur.total=0;cur.stmt=[];cur.reps=[];cur.txt='';}
    return sid;});
 });
}
function fmt(n){
 try{var neg=n<0;var v=Math.abs(n);var s=(Math.round(v*100)/100).toFixed(2);
  var parts=s.split('.');parts[0]=parts[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');
  return (neg?'-':'')+parts[0]+'.'+parts[1];}catch(e){return String(n);}
}
function fetchTotal(){
 if(!on||cur.loading)return Promise.resolve();
 if(!cur.sid)return Promise.resolve();
 cur.loading=true;
 var sid=cur.sid;
 var pPay=kw('pos.payment','read_group',[[['session_id','=',sid],['payment_method_id','in',[1,5,6]]],['amount:sum'],[]],{});
 var pStmt=kw('account.bank.statement.line','search_read',[[['pos_cash_in_out','=',true],['pos_session_id','=',sid]]],{fields:['amount','cash_in_out_reason','payment_ref'],limit:200,order:'id asc'});
 var pRep=kw('cash.customer.payment','search_read',[[['pos_session_id','=',sid],['journal_id','in',[7,12,13]]]],{fields:['amount','partner_id','reference'],limit:200,order:'id asc'});
 return Promise.all([pPay,pStmt,pRep]).then(function(rs){
  cur.loading=false;
  if(sid!==cur.sid)return; // session changed mid-flight
  var pay=0;try{var g=rs[0]&&rs[0][0];pay=g?+g.amount||0:0;}catch(e){}
  var stmt=rs[1]||[],reps=rs[2]||[];
  var ssum=0;stmt.forEach(function(x){ssum+=+x.amount||0;});
  var rsum=0;reps.forEach(function(x){rsum+=+x.amount||0;});
  cur.total=pay+ssum+rsum;cur.stmt=stmt;cur.reps=reps;
  paint();
 }).catch(function(e){cur.loading=false;L('fetch failed',e&&e.message);});
}
function paint(){
 if(!box)return;
 var label=cur.sid?fmt(cur.total):'—';
 var txt='الشيفت '+label;
 if(cur.txt!==txt){cur.txt=txt;box.lastChild.textContent=label;}
}
function buildTip(){
 if(!tip){tip=document.createElement('div');tip.id='posx-shift-tip';
  tip.style.cssText='position:fixed;display:none;z-index:999;background:#fff;color:#4a4f5c;border-radius:8px;'+
   'box-shadow:0 4px 16px rgba(0,0,0,.25);padding:8px 12px;max-width:320px;max-height:300px;overflow-y:auto;'+
   'font:12px/1.6 Roboto,"Segoe UI",system-ui,Arial,sans-serif;direction:rtl;text-align:right';
  host().appendChild(tip);}
 var h='';
 if(!cur.stmt.length&&!cur.reps.length)h+='<div style="opacity:.6">لا توجد حركات بعد</div>';
 cur.stmt.forEach(function(x){
  var amt=+x.amount||0,reason=x.cash_in_out_reason||x.payment_ref||'';
  var kind=amt<0?'نفقات':'إيرادات';
  h+='<div style="display:flex;justify-content:space-between;gap:12px"><span style="white-space:nowrap"><span style="font-weight:600;color:'+(amt<0?'#c0392b':'#1e8e5a')+'">'+fmt(amt)+'</span> <span style="opacity:.55;font-size:11px">'+kind+'</span></span><span style="opacity:.8">('+String(reason).replace(/\n/g,' ')+')</span></div>';
 });
 if(cur.reps.length){
  h+='<div style="border-top:1px solid #eee;margin:4px 0 2px;padding-top:4px;font-weight:600">العملاء:</div>';
  cur.reps.forEach(function(x){
   var nm=x.partner_id?x.partner_id[1]:'?';
   var rr='';var m=/\s-\s(.+)$/.exec(x.reference||'');if(m)rr=m[1].trim();
   h+='<div style="display:flex;justify-content:space-between;gap:12px"><span style="font-weight:600;color:#1e8e5a">'+fmt(+x.amount||0)+'</span><span style="opacity:.8">'+nm+(rr?' ('+rr+')':'')+'</span></div>';
  });
 }
 tip.innerHTML=h;
 return tip;
}
function showTip(){
 var t=buildTip();if(!box)return;
 var r=box.getBoundingClientRect();
 t.style.display='block';
 var tw=t.offsetWidth,th=t.offsetHeight;
 var left=Math.min(Math.max(4,r.right-tw),window.innerWidth-tw-4);
 var top=r.bottom+6;if(top+th>window.innerHeight-4)top=Math.max(4,r.top-th-6);
 t.style.left=left+'px';t.style.top=top+'px';
}
function hideTip(){if(tip)tip.style.display='none';}

function receiptOpen(){
 try{
  var els=document.querySelectorAll('.receipt-screen');
  for(var i=0;i<els.length;i++){if(els[i].offsetWidth||els[i].offsetHeight)return true;}
 }catch(e){}
 return false;
}
function visEl(e){
 try{
  if(e.checkVisibility)return e.checkVisibility({checkVisibilityCSS:true,checkOpacity:true});
  if(!(e.offsetWidth||e.offsetHeight))return false;
  var cs=getComputedStyle(e);
  return cs.display!=='none'&&cs.visibility!=='hidden'&&cs.opacity!=='0';
 }catch(x){return false;}
}
function dimCheck(){
 if(!box||box.style.display==='none')return;
 if(!tip||tip.style.display!=='block')return;
 var open=false;
 try{
  var sels=['.modal','.o_dialog','.popup','.cash-move','.modal-backdrop','.payment-screen','.o-overlay','.overlay','.side-panel','.o_main_side_panel'];
  for(var i=0;i<sels.length&&!open;i++){var els=document.querySelectorAll(sels[i]);
   for(var j=0;j<els.length;j++){if(visEl(els[j])){open=true;break;}}}
 }catch(e){}
 if(open)hideTip();
}

function host(){return document.querySelector('.pos')||document.body;}
var CSSID='__posxShiftCss';
function css(){
 if(document.getElementById(CSSID))return;
 var st=document.createElement('style');st.id=CSSID;
 st.textContent='#posx-shift-box{position:fixed;z-index:3;height:22px;line-height:22px;padding:0 10px;border-radius:6px;'+
  'background:#fff;color:#4a4f5c;box-shadow:0 0 0 1px #dee2e6,0 1px 0 rgba(0,0,0,.08);white-space:nowrap;cursor:default;'+
  'font:500 12px/22px Roboto,"Segoe UI",system-ui,Arial,sans-serif;direction:rtl}'+
  '#posx-shift-box b{font-weight:700;color:#337ab7;font-variant-numeric:tabular-nums;min-width:70px;display:inline-block;text-align:left}';
 (document.head||document.documentElement).appendChild(st);
}
// Box belongs to the selling screen only: hidden on the loading page, login,
// payment, receipt, ticket and every other screen.
function onSaleScreen(){
 try{
  if(document.querySelector('.screen-login'))return false;
  var sc=document.querySelectorAll('.pos .screen');
  for(var i=0;i<sc.length;i++){var e=sc[i];
   if(e.offsetWidth||e.offsetHeight)return e.classList.contains('product-screen');}
 }catch(e){}
 return false;
}
function visApply(){
 if(!box)return false;
 if(!onSaleScreen()){if(box.style.display!=='none'){box.style.display='none';hideTip();}return false;}
 if(box.style.display==='none')box.style.display='';
 return true;
}
function geo(){
 var header=document.querySelector('.pos-topheader');
 if(!header||!header.getBoundingClientRect)return;
 var hr=header.getBoundingClientRect();if(!hr.width)return;
 var w=box.offsetWidth||120,h=box.offsetHeight||22;
 var top=Math.round(hr.top+(hr.height-h)/2);
 var left=null;
 try{
  var ic=null;
  if(anchorEl&&anchorEl.isConnected)ic=anchorEl;
  else{ic=[].slice.call(header.querySelectorAll('*')).filter(function(e){return e.children.length===0&&(e.textContent||'').trim()==='العمولات'})[0]||null;anchorEl=ic;}
  if(ic){var host=ic.closest('button,a,div')||ic;var ir=host.getBoundingClientRect();
   if(ir.width)left=Math.round(ir.right+10);}
 }catch(e){}
 if(left===null){
  left=Math.round(hr.left+(hr.width-w)/2);
  try{
   var rec=document.getElementById('__pos_capture_panel');
   if(rec&&rec.offsetParent){var rr=rec.getBoundingClientRect();
    if(rr.width){left=Math.round(rr.left-w-10);if(left<hr.left+4)left=Math.round(rr.right+10);}}
  }catch(e){}
 }
 if(left<hr.left+4)left=Math.round(hr.left)+4;
 if(left+w>hr.right-4)left=Math.max(Math.round(hr.left)+4,Math.round(hr.right-w-4));
 box.style.left=left+'px';box.style.top=top+'px';
}
function place(){
 if(!box)return;
 lastGeo=performance.now();
 if(visApply())geo();
}
function ensureBox(){
 if(box&&box.isConnected)return box;
 css();
 box=document.createElement('div');box.id='posx-shift-box';
 box.appendChild(document.createTextNode('الشيفت '));
 var b=document.createElement('b');b.textContent=cur.sid?fmt(cur.total):'—';box.appendChild(b);
 box.addEventListener('mouseenter',showTip);
 box.addEventListener('mouseleave',hideTip);
 box.addEventListener('click',function(){fetchTotal();});
 host().appendChild(box);
 cur.txt='';paint();place();
 return box;
}
function schedule(){if(timer)clearInterval(timer);timer=setInterval(function(){if(document.hidden)return;refresh(false);},POLL);}
// refetch right after local actions that change the total. The number must move only after
// the server has the record (sale confirmed, cash move confirmed) - never optimistically on click,
// so a cancelled flow never shows a bump-and-revert.
function bindInstant(){
 document.addEventListener('click',function(ev){
  if(!on)return;
  try{
   var t=ev.target;if(!t||!t.closest)return;
   var hit=false;
   if(t.closest('.payment-screen .button.next, .payment-screen .validate')){
    setTimeout(function(){if(!receiptOpen())refresh(false);},1500);
    setTimeout(function(){if(!receiptOpen())refresh(false);},4000);
    setTimeout(function(){if(!receiptOpen())refresh(false);},8000);
   }else if(t.closest('.receipt-screen .button.print, .receipt-screen .print-button, .receipt-screen .button.next')){
    setTimeout(function(){refresh(false,true);},1000);
    setTimeout(function(){refresh(false,true);},3000);
    setTimeout(function(){refresh(false,true);},6000);
    setTimeout(function(){refresh(false,true);},10000);
   }else if(t.closest('.footer.cash-move .button.confirm, .cash-move .button.confirm'))hit=true;
   else if((t.textContent||'').trim()==='Create'){
    var anc=t.closest('div');var hops=0;
    while(anc&&hops<8){if((anc.innerText||'').indexOf('Register Payment')>=0){hit=true;break;}anc=anc.parentElement;hops++;}
   }else if(t.closest('.pos .popup .button.confirm, .pos .popup .button.highlight'))hit=true;
   if(hit){
    setTimeout(function(){refresh(false);},1500);
    setTimeout(function(){refresh(false);},4000);
    setTimeout(function(){refresh(false);},8000);
   }
  }catch(e){}
 },true);
}
var resolving=false;
function refresh(reResolve,force){
 if(!on)return;
 if(!force&&receiptOpen())return;
 if(document.hidden)return;
 if(reResolve||!cur.cfg){
  if(resolving)return;resolving=true;
  resolveSession().then(function(){resolving=false;fetchTotal();}).catch(function(){resolving=false;});
 }else if(!cur.sid){
  // No session bound (lookup failed or none open at load): keep retrying the light
  // session search on every poll until one binds, instead of sitting at "—" forever.
  if(resolving)return;resolving=true;
  kw('pos.session','search_read',[[['config_id','=',cur.cfg],['state','=','opened']]],{fields:['id','name'],limit:1,order:'id desc'})
   .then(function(ss){resolving=false;var s=ss&&ss[0];var sid=s?s.id:0;
    if(sid!==cur.sid){cur.sid=sid;cur.total=0;cur.stmt=[];cur.reps=[];cur.txt='';}
    fetchTotal();}).catch(function(){resolving=false;});
 }else fetchTotal();
}
function start(){
 if(mo)return;
 var t=null;var receiptSeen=false;
 mo=new MutationObserver(function(){
  if(box&&(!box.isConnected)){if(document.querySelector('.pos .pos-topheader')){if(t){clearTimeout(t);t=null;}ensureBox();dimCheck();return;}}
  if(t)return;t=setTimeout(function(){t=null;ensureBox();
  if(visApply()){var np=performance.now();if(np-lastGeo>300){lastGeo=np;geo();}}
  dimCheck();
  var rs=receiptOpen();
  if(rs)receiptSeen=true;
  else if(receiptSeen){receiptSeen=false;
   setTimeout(function(){refresh(false);},500);
   setTimeout(function(){refresh(false);},2500);}
 },120);
 });
 mo.observe(document.body,{childList:true,subtree:true});
 window.addEventListener('resize',place);
 schedule();bindInstant();refresh(true);
}
function stop(){
 if(mo){try{mo.disconnect();}catch(e){}mo=null;}
 if(timer){clearInterval(timer);timer=null;}
 if(box&&box.parentNode)box.parentNode.removeChild(box);box=null;
 if(tip&&tip.parentNode)tip.parentNode.removeChild(tip);tip=null;
 var st=document.getElementById(CSSID);if(st&&st.parentNode)st.parentNode.removeChild(st);
 window.removeEventListener('resize',place);
 cur.sid=0;cur.cfg=0;cur.total=0;cur.txt='';
}
function sync(v){on=(v!=='off');if(on){css();start();ensureBox();}else stop();}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
var go=function(){if(!document.body)return setTimeout(go,300);sync(document.documentElement.getAttribute(ATTR)||'on');};
go();
window.__posxShift={refresh:function(){refresh(true);}};
})();

}
