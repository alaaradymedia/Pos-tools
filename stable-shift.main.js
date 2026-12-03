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
var box=null,tip=null,timer=null,mo=null,gen=0,tDeb=null;
// every delayed job belongs to one on-cycle: switching the tool off bumps gen, so nothing
// scheduled earlier can mount or fetch afterwards (no late re-mount after off, none doubled after on).
function later(fn,ms){var g=gen;return setTimeout(function(){if(g!==gen||!on)return;fn();},ms);}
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
  tip.style.cssText='position:fixed;display:none;z-index:1;background:#fff;color:#4a4f5c;border-radius:8px;'+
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
function dimCheck(){
 // removed: no dimming/detection of overlays of our own. The box and its tip sit at
 // z-index 1 as the first child of .pos, so every native popup layer paints above them.
}

function host(){return document.querySelector('.pos')||document.body;}
var CSSID='__posxShiftCss';
function css(){
 if(document.getElementById(CSSID))return;
 var st=document.createElement('style');st.id=CSSID;
 st.textContent='#posx-shift-box{display:inline-flex;align-items:center;align-self:center;flex:0 0 auto;box-sizing:border-box;width:122px;min-width:122px;max-width:122px;height:22px;line-height:22px;padding:0 10px;margin:0 6px;border-radius:6px;contain:layout style;overflow:hidden;'+
  'background:#fff;color:#4a4f5c;box-shadow:0 0 0 1px #dee2e6,0 1px 0 rgba(0,0,0,.08);white-space:nowrap;cursor:default;'+
  'font:500 12px/22px Roboto,"Segoe UI",system-ui,Arial,sans-serif;direction:rtl}'+
  '#posx-shift-box b{font-weight:700;color:#337ab7;font-variant-numeric:tabular-nums;width:70px;min-width:70px;max-width:70px;display:inline-block;text-align:left;overflow:hidden;white-space:nowrap}';
 (document.head||document.documentElement).appendChild(st);
}
// The box is a normal inline child of the native top bar, in the same container as the
// العمولات button, on EVERY screen that shows the bar (product, orders list, payment,
// receipt, ticket). It is never hidden per-screen: the bar's own native show/hide carries
// the box with it, so where the page has no bar (loading, login) the box has no host and
// stays out of the DOM. Native stacking and native dimming handle every popup
// automatically; there is no positioning, z-index or dimming of our own.
function barEl(){
 try{
  var hs=document.querySelectorAll('.pos-topheader');
  for(var i=0;i<hs.length;i++){var h=hs[i];
   if(!h.isConnected)continue;
   if(h.checkVisibility){if(h.checkVisibility({checkVisibilityCSS:true}))return h;}
   else if(h.offsetWidth||h.offsetHeight)return h;}
 }catch(e){}
 return null;
}
function anchorIn(bar){
 try{
  var cm=bar.querySelector('.commissions_button');
  if(cm&&cm.parentNode)return {p:cm.parentNode,next:cm.nextSibling};
  var rf=bar.querySelector('#__posxRefresh');
  if(rf&&rf.parentNode)return {p:rf.parentNode,next:rf.nextSibling};
  var sb=bar.querySelector('.status-buttons');
  if(sb)return {p:sb,next:null};
 }catch(e){}
 return {p:bar,next:bar.firstChild};
}
function inPlace(bar){
 // true when the box already sits right after its anchor. Compare against the anchor's
 // CURRENT next sibling only when that is not the box itself (once placed, anchor.nextSibling
 // IS the box, so the old nextSibling test could never pass and the box was re-inserted
 // about 8 times a second, forever). A placed box is never touched again.
 if(!box||!box.isConnected)return false;
 if(!box.closest||box.closest('.pos-topheader')!==bar)return false;
 try{
  var cm=bar.querySelector('.commissions_button');
  if(cm&&cm.parentNode){var q=box.previousSibling;if(q&&q.id==='__posxRefresh')q=q.previousSibling;return box.parentNode===cm.parentNode&&q===cm;}
  // anchor momentarily missing (native re-render): leave the box where it is, no jump
  return true;
 }catch(e){return true;}
}
function settled(){
 // cheap check, no layout read: the box is attached right after the native commissions
 // button inside the bar. When true there is nothing to do at all.
 try{
  if(!box||!box.isConnected)return false;
  var p=box.previousSibling;
  var pp=p&&p.id==='__posxRefresh'?p.previousSibling:p;
  return !!(pp&&pp.classList&&pp.classList.contains('commissions_button')&&box.closest('.pos-topheader'));
 }catch(e){return false;}
}
function mount(){
 if(!on)return false;
 if(settled()){paint();return true;}
 var bar=barEl();
 if(!bar){
  if(box&&box.isConnected){hideTip();box.parentNode.removeChild(box);}
  return false;
 }
 if(!box){
  css();
  box=document.createElement('div');box.id='posx-shift-box';
  box.appendChild(document.createTextNode('الشيفت '));
  var b=document.createElement('b');b.textContent=cur.sid?fmt(cur.total):'—';box.appendChild(b);
  box.addEventListener('mouseenter',showTip);
  box.addEventListener('mouseleave',hideTip);
  box.addEventListener('click',function(){fetchTotal();});
  cur.txt='';
 }
 if(!inPlace(bar)){var a=anchorIn(bar);a.p.insertBefore(box,a.next);} // move keeps node+listeners: no flicker
 paint();
 return true;
}
function ensureBox(){mount();return box;}
function schedule(){if(timer)clearInterval(timer);timer=setInterval(function(){if(document.hidden)return;refresh(false);},POLL);}
// refetch right after local actions that change the total. The number must move only after
// the server has the record (cash move confirmed, repayment confirmed) - never optimistically,
// so a cancelled flow never shows a bump-and-revert. The validate -> receipt -> new-order flow
// has NO listener of ours at all: sale payments are picked up by the 12s poll and by the
// passive receipt-close DOM observation in the observer, nothing hooked into that path.
var clickBound=false;
function bindInstant(){
 if(clickBound)return;clickBound=true;
 document.addEventListener('click',function(ev){
  if(!on)return;
  try{
   var t=ev.target;if(!t||!t.closest)return;
   var hit=false;
   if(t.closest('.footer.cash-move .button.confirm, .cash-move .button.confirm'))hit=true;
   else if((t.textContent||'').trim()==='Create'){
    var anc=t.closest('div');var hops=0;
    while(anc&&hops<8){if((anc.innerText||'').indexOf('Register Payment')>=0){hit=true;break;}anc=anc.parentElement;hops++;}
   }else if(t.closest('.pos .popup .button.confirm, .pos .popup .button.highlight'))hit=true;
   if(hit){
    later(function(){refresh(false);},1500);
    later(function(){refresh(false);},4000);
    later(function(){refresh(false);},8000);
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
 // The popup/bridge event can arrive before <body> exists (the script runs at document start).
 // Do nothing then: go() calls sync() again as soon as the body is there. Never leave a
 // half-started state behind (an observer that was created but is not observing).
 if(!document.body)return;
 var receiptSeen=false;
 var mo0=new MutationObserver(function(){
  if(!on)return;
  // fast path, every batch, no layout reads: re-mount the moment the bar (re)appears
  // or the box loses its bar. MutationObserver callbacks are microtasks that run before
  // paint, so the box lands with the bar's first paint and never flickers.
  if(!box||!box.isConnected||!box.closest('.pos-topheader')){
   if(tDeb){clearTimeout(tDeb);tDeb=null;}
   mount();
  }
  if(tDeb)return;tDeb=later(function(){tDeb=null;mount();
  var rs=receiptOpen();
  if(rs)receiptSeen=true;
  else if(receiptSeen){receiptSeen=false;
   later(function(){refresh(false);},500);
   later(function(){refresh(false);},2500);}
 },120);
 });
 try{mo0.observe(document.body,{childList:true,subtree:true});}catch(e){return;}
 mo=mo0;
 schedule();bindInstant();refresh(true);
 // first paint: retry mounting until the bar exists so the box renders with the bar's
 // first paint at session open; once mounted, bind the session immediately if the early
 // resolve came back empty.
 var tries=0;
 (function firstMount(){
  if(mount()){if(!cur.sid&&!resolving)refresh(true);return;}
  if(++tries<900)later(firstMount,100);
 })();
}
function stop(){
 gen++;if(tDeb){clearTimeout(tDeb);tDeb=null;}resolving=false;cur.loading=false;
 if(mo){try{mo.disconnect();}catch(e){}mo=null;}
 if(timer){clearInterval(timer);timer=null;}
 if(box&&box.parentNode)box.parentNode.removeChild(box);box=null;
 if(tip&&tip.parentNode)tip.parentNode.removeChild(tip);tip=null;
 var st=document.getElementById(CSSID);if(st&&st.parentNode)st.parentNode.removeChild(st);
 cur.sid=0;cur.cfg=0;cur.total=0;cur.txt='';
}
function sync(v){var was=on;on=(v!=='off');if(on){css();if(!document.body)return;start();ensureBox();}else if(was||box||mo)stop();}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
var go=function(){if(!document.body)return setTimeout(go,300);
 var v=document.documentElement.getAttribute(ATTR)||'on';
 // one-time migration: show the box on open even when an older stored state says off; after
 // this flag exists the popup switch is honoured as usual.
 try{if(!localStorage.getItem('posx_shift_on_v235')){localStorage.setItem('posx_shift_on_v235','1');v='on';}}catch(e){}
 try{document.documentElement.setAttribute('data-posx-shift-v','2.3.6');}catch(e){}
 sync(v);};
go();
window.__posxShift={refresh:function(){refresh(true);}};
})();

}
