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
;(function(){ window.__posxGateH.begin("lot56z",["ltview", "lotview"]); })();

;/* 2.14.197: the popup's bridge writes data-posx-ltview (key ltview) while this file reads
   data-posx-lotview, so the switch never reached it. mirror the bridge's name onto the one this
   file already reads, at load and on every change. */
;(function(){
 function sync(){ try{ var v=document.documentElement.getAttribute('data-posx-ltview'); if(v!==null) document.documentElement.setAttribute('data-posx-lotview',v); }catch(e){} }
 sync();
 try{ new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-posx-ltview']}); }catch(e){}
})();
;(function(){
'use strict';
/* 2.14.195: the forced re-render is off by default. calling c.render() on the till's own Owl
   components left an order row with an undefined handler, which Owl reports as
   Invalid handler (expected a function, received: undefined) on the next event on that row. the
   flag stays so it can be turned back on in the console if the cart ever needs it. */
window.__posxNoForceRender=true;
function __posGate(){ try{ return (String(location.pathname||'').indexOf('/pos')===0)||!!document.querySelector('.pos-content'); }catch(e){ return false; } }
var __posRan=false, __posTries=0;
function __posBody(){
;(function(){try{if(window.__lot56Fix)return;window.__lot56Fix=1;var tries=0,timer=null,P=null;function find(){try{var m=window.odoo&&window.odoo.__DEBUG__&&window.odoo.__DEBUG__.services;if(!m)return null;var R=m['point_of_sale.Registries'],M=m['point_of_sale.models'];if(!R||!M||!R.Model||!M.Order)return null;var C=R.Model.get(M.Order);return C&&C.prototype?C.prototype:null;}catch(e){return null;}}function patch(name){try{var f=P[name];if(typeof f!=='function')return;P[name]=function(){if(window.__posxLocked)return f.apply(this,arguments);try{var ps=this&&this.pos;if(ps&&!ps.programs){ps.programs=[];}}catch(e){}return f.apply(this,arguments);};}catch(e){}}function install(){if(P)return true;var p=find();if(!p)return false;P=p;patch('_updateRewards');patch('set_partner');return true;}function loop(){timer=null;if(P)return;if(install())return;if(++tries<960)timer=setTimeout(loop,250);}try{loop();}catch(e){}}catch(e){}})();
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
/* lot allocation on one cart line, lot codes hidden in the cart: quantity stays on the line, the lots under it are filled
   nearest expiry first and spill across lots. Watches the cart, so a quantity typed at the
   till is allocated the same as any other. No picker, no messages, no config change.
   Typing is left alone except for one rule: a digit typed more than five seconds after the
   previous digit starts a new quantity instead of appending to the old one. Faster typing
   keeps appending, so 1-2-5 typed in one go still builds 125.
   Switch off with data-posx-lotview="off" on <html>: the switch now also stops the digit listener, so typing behaves exactly like the untouched POS. */
(function(){
/* 2.14.138: this file takes over instead of standing down. an older copy of it can already be
   running on the page (a bundled snapshot, an extension, or a cached file that loaded first),
   and until now this line made the fresh copy exit, so every key fix stayed invisible: the
   number under the logo came from the loader and went up, while the keys on the page were the
   old copy's. now the fresh copy always installs. when another copy is already there it takes
   the keyboard over and leaves the cart and lot work to the copy that is already patched in,
   so nothing is patched twice and no lot is written twice. */
var LOTVER='2.14.165';
var SUPERSEDED=!!window.__posxLot;
window.__posxLot=1;
window.__posxLotVer=LOTVER;
window.__posxLotSuperseded=SUPERSEDED?1:0;
function boot(){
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
/* 2.16.3: the lots come from the server, at the location this session is working in. the client's own
   get_product_lots() carries no location at all, so a lot it offered could sit in another warehouse and
   the till refused the line with "\u0627\u0644\u0643\u0645\u064a\u0629 \u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631\u0629 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0645\u0633\u062a\u0648\u062f\u0639". nothing here changes the
   distribution itself: the list keeps the same shape (name, quantity, expiration) and planDist reads it
   as before. if the server cannot answer, the list is empty and no lot is handed - the till asks. */
var SLOTS={}, SPEND={}, SLOC=null, SLOCT=0;
function srpc(model,method,args,kw){
 return fetch('/web/dataset/call_kw',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:model,method:method,args:args,kwargs:kw||{}}})})
  .then(function(r){return r.json();}).then(function(j){return j&&j.result!==undefined?j.result:null;});
}
function sessionLoc(){
 if(SLOC!==null&&Date.now()-SLOCT<60000)return Promise.resolve(SLOC);
 var cfg=null; try{cfg=curPos&&curPos.config?curPos.config:(findPos()&&findPos().config);}catch(e){cfg=null;}
 /* picking_type_id \u0628\u062a\u064a\u062c\u064a \u0632\u0648\u062c [id, name]\u060c \u0648\u0643\u0627\u0646\u062a .id \u0628\u062a\u0637\u0644\u0639 undefined \u0641\u064a\u062a\u0628\u0639\u062a \u0627\u0644\u0632\u0648\u062c \u0643\u0644\u0647
    \u0644\u0644\u0633\u064a\u0631\u0641\u0631 \u0641\u064a\u0631\u062c\u0639 \u062e\u0637\u0623 \u0648\u062a\u0641\u0636\u0644 \u0627\u0644\u0645\u062e\u0632\u0646 \u0641\u0627\u0636\u064a \u0648\u0645\u0641\u064a\u0634 \u0641\u0644\u062a\u0631 \u0645\u062e\u0632\u0646 \u062e\u0627\u0644\u0635. */
 var raw=cfg&&cfg.picking_type_id;
 var pt=Array.isArray(raw)?raw[0]:((raw&&raw.id)?raw.id:(raw||null));
 if(!pt){SLOC=0;SLOCT=Date.now();return Promise.resolve(0);}
 return srpc('stock.picking.type','read',[[pt],['default_location_src_id']]).then(function(r){
  var loc=(r&&r[0]&&r[0].default_location_src_id)?r[0].default_location_src_id[0]:0;
  SLOC=loc||0; SLOCT=Date.now(); return SLOC;
 }).catch(function(){SLOC=0;SLOCT=Date.now();return 0;});
}
/* ---------- \u0635\u0641\u0631 \u0644\u0648\u062a = \u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u0636\u062d\u0629\u060c \u0645\u0634 \u0644\u0648\u062a \u0635\u0641\u0631 ----------
   \u0644\u0648 \u0627\u0644\u0635\u0646\u0641 \u0645\u0644\u0648\u0634 \u0623\u064a \u0644\u0648\u062a \u0641\u064a\u0647 \u0631\u0635\u064a\u062f \u0641\u064a \u0645\u062e\u0632\u0646 \u0627\u0644\u062c\u0644\u0633\u0629\u060c \u0627\u0644\u062a\u0644 \u0643\u0627\u0646 \u0628\u064a\u062b\u0628\u0651\u062a \u0644\u0648\u062a \u0631\u0635\u064a\u062f\u0647 \u0635\u0641\u0631
   \u0648\u0628\u064a\u0637\u0644\u0651\u0639 \u00ab\u0627\u0644\u0643\u0645\u064a\u0629 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d\u0629\u00bb. \u0628\u062f\u0644 \u0643\u062f\u0647: \u0631\u0633\u0627\u0644\u0629 \u0645\u0646 \u0639\u0646\u062f\u0646\u0627 \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u062e\u0632\u0646\u060c \u0648\u0627\u0644\u0633\u0637\u0631
   \u0645\u0627\u064a\u062a\u0636\u0627\u0641\u0634 \u0623\u0635\u0644\u0627\u064b. \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0628\u062a\u0637\u0644\u0639 \u0628\u0633 \u0644\u0645\u0627 \u0627\u0644\u0633\u064a\u0631\u0641\u0631 \u0642\u0627\u0644 \u0625\u0646 \u0645\u0641\u064a\u0634 \u0648\u0644\u0627 \u0644\u0648\u062a \u0628\u0631\u0635\u064a\u062f\u060c
   \u0645\u0634 \u0644\u0645\u0627 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0644\u0633\u0647 \u0645\u0627\u062a\u062d\u0645\u0651\u0644\u062a\u0634. */
var LOCN=null, LOCNT=0;
function locName(){
 if(LOCN&&Date.now()-LOCNT<60000)return Promise.resolve(LOCN);
 return sessionLoc().then(function(loc){
  if(!loc){LOCN='';LOCNT=Date.now();return '';}
  return srpc('stock.location','read',[[loc],['display_name']]).then(function(r){
   LOCN=(r&&r[0]&&r[0].display_name)?String(r[0].display_name):'';
   LOCNT=Date.now();return LOCN;
  });
 }).catch(function(){LOCN='';LOCNT=Date.now();return '';});
}
function warnForeign(lotName){
 toast('\u0627\u0644\u0644\u0648\u0637 '+lotName+' \u0645\u0634 \u0645\u0646 \u0645\u062e\u0632\u0646 \u0627\u0644\u062c\u0644\u0633\u0629 \u2014 \u0627\u062e\u062a\u0627\u0631 \u0644\u0648\u0637 \u0645\u0646 \u0627\u0644\u0645\u062e\u0632\u0646');
}
function toast(msg){
 try{
  var id='__posxLotToast', old=document.getElementById(id);
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var d=document.createElement('div');
  d.id=id; d.textContent=msg;
  d.style.cssText='position:fixed;z-index:2147483000;top:16px;left:50%;transform:translateX(-50%);background:#b3261e;color:#fff;font:600 15px/1.55 system-ui,Tahoma,Arial;padding:10px 18px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.35);max-width:78vw;text-align:center;direction:rtl;';
  (document.body||document.documentElement).appendChild(d);
  var kill=function(){try{if(d.parentNode)d.parentNode.removeChild(d);}catch(e){}
   try{window.removeEventListener('keydown',kill,true);window.removeEventListener('pointerdown',kill,true);window.removeEventListener('input',kill,true);}catch(e){}};
  setTimeout(function(){try{window.addEventListener('keydown',kill,true);window.addEventListener('pointerdown',kill,true);window.addEventListener('input',kill,true);}catch(e){}},400);
 }catch(e){}
}
/* \u0627\u0644\u0633\u064a\u0631\u0641\u0631 \u0642\u0627\u0644 \u0628\u0627\u0644\u0641\u0639\u0644 \u0625\u0646 \u0645\u0641\u064a\u0634 \u0644\u0648\u062a \u0628\u0631\u0635\u064a\u062f \u0641\u064a \u0627\u0644\u0645\u062e\u0632\u0646 \u062f\u0647 (cached empty answer) */
function knownEmptyLots(id){
 try{
  if(id&&SLOTS[id]&&SLOTS[id].v&&SLOTS[id].v.length===0)return true;
  if(id&&cache[id]&&cache[id].v&&cache[id].v.length===0)return true;
 }catch(e){}
 return false;
}
function noStockWarn(p,line,order){
 try{
  if(!line||line.__posxNoStock)return;
  line.__posxNoStock=1;
  var nm=String((p&&p.display_name)||'').slice(0,48);
  locName().then(function(n){
   toast('\u0627\u0644\u0635\u0646\u0641 \u00ab'+nm+'\u00bb \u0645\u0644\u0648\u0634 \u0631\u0635\u064a\u062f \u0641\u064a \u0627\u0644\u0645\u062e\u0632\u0646: '+(n||'\u0627\u0644\u0645\u062e\u0632\u0646 \u0627\u0644\u062d\u0627\u0644\u064a'));
  });
  try{order.remove_orderline(line);}catch(e){}
 }catch(e){}
}
function fetchServerLots(product){
 var id=product&&product.id; if(!id)return;
 if(SPEND[id])return; SPEND[id]=1;
 var ids=[id];
 try{ var v=variantsOf(product); for(var i=0;i<v.length;i++){ if(v[i]&&v[i].id&&v[i].id!==id)ids.push(v[i].id); } }catch(e){}
 sessionLoc().then(function(loc){
  var dom=[['product_id','in',ids],['lot_id','!=',false]];
  if(loc)dom.push(['location_id','child_of',loc]);
  return srpc('stock.quant','search_read',[dom],{fields:['lot_id','quantity'],limit:500});
 }).then(function(qs){
  if(!qs||!qs.length){SLOTS[id]={t:Date.now(),v:[]};SPEND[id]=0;return;}
  var by={};
  for(var i=0;i<qs.length;i++){ var q=qs[i]; var l=q.lot_id&&q.lot_id[0]; if(!l)continue;
   by[l]=by[l]||{id:l,name:q.lot_id[1],qty:0}; by[l].qty+=Number(q.quantity||0); }
  var lids=Object.keys(by).map(function(k){return by[k].id;});
  return srpc('stock.lot','read',[lids,['name','expiration_date']]).then(function(ls){
   var ex={}; if(ls)for(var j=0;j<ls.length;j++)ex[ls[j].id]=ls[j].expiration_date||null;
   var out=[];
   var lz=lotZeroOn();
   for(var k in by){ if(!by.hasOwnProperty(k))continue; var b=by[k]; if(lz&&!(b.qty>0))continue;
    var e=ex[b.id]?new Date(String(ex[b.id])).getTime()||0:0;
    out.push({name:b.name,qty:Math.floor(b.qty),exp:e||1e15}); }
   out.sort(function(a,b2){return a.exp-b2.exp;});
   SLOTS[id]={t:Date.now(),v:out}; SPEND[id]=0;
  });
 }).catch(function(){SPEND[id]=0;});
}
function lotsFor(product){
 var id=product&&product.id;
 /* \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0644\u064a \u0627\u0644\u062a\u0644 \u0628\u064a\u0639\u0631\u0636\u0647\u0627 \u0645\u0646 \u0627\u0644\u0635\u0646\u0641 \u0646\u0641\u0633\u0647 \u0645\u0634 \u0645\u062d\u062f\u0648\u062f\u0629 \u0628\u0645\u062e\u0632\u0646 \u0627\u0644\u062c\u0644\u0633\u0629\u060c \u0648\u0643\u0627\u0646\u062a \u0628\u062a\u062e\u0644\u0651\u064a
    \u0644\u0648\u0637 \u0645\u0646 \u0645\u062e\u0632\u0646 \u062a\u0627\u0646\u064a (\u0645\u062b\u0644\u0627\u064b MATAFY) \u064a\u062a\u062b\u0628\u0651\u062a \u0639\u0644\u0649 \u0633\u0637\u0631 \u0645\u062e\u0632\u0646 \u062a\u0627\u0646\u064a. \u0644\u0645\u0627 \u0646\u0639\u0631\u0641 \u0645\u062e\u0632\u0646
    \u0627\u0644\u062c\u0644\u0633\u0629 \u0628\u0646\u0633\u062a\u0646\u0649 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0641\u0644\u062a\u0631\u0629 \u0645\u0646 \u0627\u0644\u0633\u064a\u0631\u0641\u0631 \u0648\u0645\u0627\u0646\u062e\u062f\u0634 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0639\u0627\u0645\u0629. */
 /* \u0645\u0641\u064a\u0634 \u0645\u062e\u0632\u0646 \u062c\u0644\u0633\u0629 \u0645\u0639\u0631\u0648\u0641 \u2192 \u0645\u0641\u064a\u0634 \u0627\u062e\u062a\u064a\u0627\u0631 \u062a\u0644\u0642\u0627\u0626\u064a \u062e\u0627\u0644\u0635\u060c \u0648\u0645\u0641\u064a\u0634 \u0644\u0648\u0637 \u0645\u0646 \u0645\u062e\u0632\u0646 \u062a\u0627\u0646\u064a. */
 if(SLOC<=0)return [];
 if(!(id&&SLOTS[id]&&Date.now()-SLOTS[id].t<15000)){
  if(id)fetchServerLots(product);
  return [];
 }
 if(id&&cache[id]&&cache[id].t&&Date.now()-cache[id].t<15000)return cache[id].v;
 /* the server's answer for this product, once it has one: the only list trusted for a hand */
 if(id&&SLOTS[id]){
  if(Date.now()-SLOTS[id].t<15000)return SLOTS[id].v;
  if(!SPEND[id]){SLOTS[id]=null;}
 }
 if(id)fetchServerLots(product);
 return [];
}
function lotsForClient(product){
 var id=product&&product.id;
 if(id&&cache[id]&&cache[id].t&&Date.now()-cache[id].t<15000)return cache[id].v;
 var out=[],lots=[];
 try{lots=product.get_product_lots()||[];}catch(e){lots=[];}
 var today=new Date();today.setHours(0,0,0,0);
 for(var i=0;i<lots.length;i++){
  var l=lots[i],q=0,ex=0;
  try{q=l.quantity;}catch(e){continue;}
  if(lotZeroOn()&&!(q>0))continue;
  try{ex=new Date(String(l.expiration_date)).getTime()||0;}catch(e){ex=0;}
  out.push({name:l.name,qty:Math.floor(q),exp:ex||1e15});
 }
 out.sort(function(a,b){return a.exp-b.exp;});
 if(id)cache[id]={t:Date.now(),v:out};
 return out;
}

/* the POS decides a line is valid only when get_required_number_of_lots() equals the number of
   lots on the line. for a lot-tracked product that number is 1 whatever the quantity, so the
   line carries exactly ONE lot: the nearest expiry that still covers the quantity, else the
   nearest expiry there is (and the quantity is capped to what that lot holds). for a serial
   product the number is the quantity, so there is one lot line per unit. spilling one line
   across several lots is what made the icon red before. */
/* how a lot-tracked line behaves when the nearest-expiry lot holds less than the quantity.
   'keep' (default) leaves the cashier's number alone and pins that lot anyway, 'cap' stops the
   quantity at that lot's stock. the choice is his, not this file's: switch with
   data-posx-lotcap on <html> or localStorage posx-lotcap. */
var CAPATTR='data-posx-lotcap',CAPKEY='posx-lotcap';
/* a lot with nothing available is never picked by this file: it is the lot the POS then refuses
   with \u00ab\u0627\u0644\u0643\u0645\u064a\u0629 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d\u0629\u00bb while the cashier never chose it. switch with
   data-posx-lotzero on <html> or localStorage posx-lotzero; off = the old behaviour, zero lots allowed. */
var LZATTR='data-posx-lotzero',LZKEY='posx-lotzero';
function lotZeroOn(){
 try{var a=H.getAttribute(LZATTR);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(LZKEY);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
function capMode(){
 try{var a=H.getAttribute(CAPATTR);if(a==='cap'||a==='keep')return a;}catch(e){}
 try{var v=localStorage.getItem(CAPKEY);if(v==='cap'||v==='keep')return v;}catch(e){}
 return 'keep';
}
function planDist(total,lots,tracking){
 var out=[],i,left=Math.round(total);
 if(tracking==='serial'){
  for(i=0;i<lots.length&&left>0;i++){
   var take=Math.min(left,lots[i].qty);
   for(var k=0;k<take;k++)out.push({lot:lots[i].name,qty:1});
   left-=take;
  }
  return out;
 }
 /* one cart line per lot, nearest expiry first, each line holding a single lot and its own
    quantity, which is the only shape the POS accepts as valid (one lot line per line). this is
    the same thing the cashiers do by hand: pick the item, take the lot, then add it again for
    the next lot. */
 for(i=0;i<lots.length&&left>0;i++){
  var t2=Math.min(left,lots[i].qty);
  if(t2>0){out.push({lot:lots[i].name,qty:t2});left-=t2;}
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
  pos.should_bypass_qty_check=function(){if(window.__posxLocked)return orig.apply(this,arguments);
   try{if(busy)return true;}catch(e){}
   return orig.apply(this,arguments);
  };
  pos.__posxBypass=1;
 }catch(e){}
}

var busy=false;
var SETTLE=800;
/* a restore from \u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628 is not the cashier's own typing: the POS re-adds every saved line
   itself, with the order's own quantity and its own lot. nothing in this file writes on a line
   during that pass and no stock guard runs, so an old order comes back exactly as it was and the
   serial-number warning never appears for it. */
var restoring=false,restoringUntil=0,restoreDepth=0;
/* after this file writes on a line the watch runs faster for a few seconds, so the real state of
   the line is known and shown as soon as it is true, not on the next slow beat. */
var fastUntil=0;
function restoreCall(options){return !!(options&&typeof options.quantity!=='undefined');}
function lotsOn(line){var n=[];try{line.pack_lot_lines.forEach(function(x){if(x&&x.lot_name)n.push(x.lot_name);});}catch(e){}return n;}
function validLine(line){try{var r=(typeof line.get_required_number_of_lots==='function')?line.get_required_number_of_lots():0;return r>0&&lotsOn(line).length===r;}catch(e){return false;}}

/* the POS paints the line's lot icon from has_valid_product_lot() at the moment it draws the line.
   a lot that lands after that draw leaves the red icon on a line that is already valid, which is
   the red the cashier sees flash and then turn. so: while this file is filling a line its red
   state is not painted at all, and once the POS itself calls the line valid the element is
   corrected to the green state. the other direction is never touched - a line with nothing to
   write keeps the POS's own red, and a restored line is left exactly as the POS drew it. */
var ICONSEL='.line-lot-icon',FILLCLS='posx-lotfilling',cssDone=false,fillPending=0;
function cssOnce(){
 try{
  if(cssDone)return;cssDone=true;
  if(document.getElementById('__posxLotFillCss'))return;
  var st=document.createElement('style');
  st.id='__posxLotFillCss';
  st.textContent='html.'+FILLCLS+' .orderline .line-lot-icon.oe_red{visibility:hidden!important}'+
                  '.orderline.posx-lotpending .line-lot-icon.oe_red{visibility:hidden!important}';
  (document.head||H).appendChild(st);
 }catch(e){}
}
function fillStart(){try{cssOnce();fillPending++;if(H.classList)H.classList.add(FILLCLS);}catch(e){}}
function fillEnd(order){
 try{
  if(fillPending<=0)return;
  fillPending--;
  if(fillPending>0)return;
  try{fastUntil=Date.now()+4000;armFast();}catch(e){}
  var off=function(){try{if(fillPending<=0&&H.classList)H.classList.remove(FILLCLS);}catch(e){}};
  var f=function(){
   try{syncIcons(order);}catch(e){}
   /* one more frame: a line the POS draws on the next frame is still covered by the rule. */
   try{if(typeof requestAnimationFrame==='function')requestAnimationFrame(off);else setTimeout(off,0);}catch(e){}
  };
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(f);else setTimeout(f,0);
 }catch(e){}
}
function syncIcons(order){
 try{
  if(!order||!order.get_orderlines)return;
  var lines=order.get_orderlines();
  var list=[];
  var els=document.querySelectorAll('.orderlines .orderline, .order .orderline');
  for(var i=0;i<els.length;i++){if(list.indexOf(els[i])<0)list.push(els[i]);}
  if(list.length!==lines.length){
   list=[];
   els=document.querySelectorAll('.orderline');
   for(var j=0;j<els.length;j++){if(list.indexOf(els[j])<0)list.push(els[j]);}
  }
  if(!list.length||list.length!==lines.length)return;
  for(var k=0;k<lines.length;k++){
   var ln=lines[k],el=list[k];
   var nm='';
   try{nm=(ln.product&&ln.product.display_name)||'';}catch(e){nm='';}
   if(nm&&(el.textContent||'').indexOf(nm)<0)continue;
   var ic=null;
   try{ic=el.querySelector(ICONSEL);}catch(e){ic=null;}
   if(!ic)continue;
   var valid=false;
   try{valid=!!ln.has_valid_product_lot();}catch(e){valid=false;}
   if(valid){
    try{if(el.classList)el.classList.remove('posx-lotpending');}catch(e){}
    var cls=ic.getAttribute('class')||'';
    if(cls.indexOf('oe_red')>=0){
     ic.setAttribute('class',cls.replace(/oe_red/g,'oe_green'));
     ic.setAttribute('aria-label','Valid product lot');
     ic.setAttribute('title','Valid product lot');
    }
    continue;
   }
   var waiting=false;
   try{
    var tp=ln.product||{};
    waiting=(tp.tracking==='lot'||tp.tracking==='serial')&&!tp.to_weight&&!ln.__posxRestored&&lotsFor(tp).length>0;
   }catch(e){waiting=false;}
   try{
    /* a line this file is still filling keeps its red state unpainted until the POS itself calls
       it valid: no time limit, so the cashier never sees the red of a line that is on its way to
       being complete. a line with nothing to write is never put here, so a real warning still
       shows. */
    if(waiting){if(el.classList)el.classList.add('posx-lotpending');}
    else{if(el.classList)el.classList.remove('posx-lotpending');}
   }catch(e){}
  }
 }catch(e){}
}
function soonPaint(order){
 try{
  if(!order)return;
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(function(){syncIcons(order);});
  else setTimeout(function(){syncIcons(order);},0);
 }catch(e){}
}

/* the cart line takes its batch row from the model and draws it only when the POS draws that line:
   the lot this file writes is on the model at once and the row shows up a second later, because
   nothing tells the line's component that the model changed. so the line's own component is asked
   to draw itself again, right here, and its own template writes the row - its text, its language,
   its shape. nothing is written into the cart by this file. */
function lineEls(order){
 var out=[];
 try{
  if(!order||!order.get_orderlines)return out;
  var lines=order.get_orderlines();
  var list=[];
  var els=document.querySelectorAll('.orderlines .orderline, .order .orderline');
  for(var i=0;i<els.length;i++){if(list.indexOf(els[i])<0)list.push(els[i]);}
  if(list.length!==lines.length){
   list=[];
   els=document.querySelectorAll('.orderline');
   for(var j=0;j<els.length;j++){if(list.indexOf(els[j])<0)list.push(els[j]);}
  }
  if(!list.length||list.length!==lines.length)return out;
  for(var k=0;k<lines.length;k++){
   var ln=lines[k],el=list[k],nm='';
   try{nm=(ln.product&&ln.product.display_name)||'';}catch(e){nm='';}
   if(nm&&(el.textContent||'').indexOf(nm)<0)continue;
   out.push({ln:ln,el:el});
  }
 }catch(e){}
 return out;
}
/* the component that drew this element. the POS's own components are asked to draw again the same
   way the theme itself does it (this.render()): the instance that owns the element is the one asked,
   and when the element does not carry it, the whole order widget is asked instead. */
/* Owl 2 keeps the component tree in odoo.__WOWL_DEBUG__.root.__owl__ (each node carries .component
   and .children); the DOM node itself does not carry the component. this is the same route the
   search tool uses to reach the products widget on the till. */
function walkTree(cb){
 try{
  var dbg=window.odoo&&window.odoo.__WOWL_DEBUG__;
  var root=dbg&&dbg.root;
  if(!root||!root.__owl__)return false;
  var seen=0;
  function walk(f,d){
   if(!f||d>60||seen>4000)return;
   seen++;
   var c=f.component;
   if(c){try{cb(c);}catch(e){}}
   var ch=f.children||{};
   for(var k in ch)walk(ch[k],d+1);
  }
  walk(root.__owl__,0);
  return true;
 }catch(e){}
 return false;
}
function findLineComp(line){
 var found=null;
 try{
  if(!line)return null;
  walkTree(function(c){
   if(found||!c||!c.props)return;
   var pl=c.props.line;
   if(!pl)return;
   if(pl===line||(pl.cid!==undefined&&line.cid!==undefined&&pl.cid===line.cid))found=c;
  });
 }catch(e){}
 return found;
}
/* the renders of the cart widget and of the whole chrome are counted with their times, so the meter
   can say whether the cart was drawn at the moment the lot went on the model or much later. */
var RENDERS={w:[],c:[]};
function wrapRender(comp,tag){
 try{
  if(!comp||typeof comp.render!=='function'||comp.__posxRW)return false;
  var orig=comp.render;
  comp.render=function(){
   try{
    var a=tag==='w'?RENDERS.w:RENDERS.c;
    a.push(Date.now());
    if(a.length>60)a.shift();
   }catch(e){}
   return orig.apply(this,arguments);
  };
  comp.__posxRW=tag;
  return true;
 }catch(e){}
 return false;
}
function wrapTree(){
 try{
  var rootComp=null,cart=null;
  walkTree(function(c){
   if(!rootComp)rootComp=c;
   if(!cart&&c&&('orderlinesArray' in c))cart=c;
  });
  if(rootComp)wrapRender(rootComp,'c');
  if(cart)wrapRender(cart,'w');
 }catch(e){}
}
/* 2.14.194: a forced render is only safe on a component that is still the one on the screen.
   measured cause of the red OwlError "Invalid handler (expected a function, received:
   'undefined')": Owl captures a row's event handler when the row is rendered, and throws that
   error when the handler on a row that is clicked came out undefined - which is what a row
   rendered by a component that has since been destroyed or detached looks like. this file asks
   the till's own components to draw again, so the ask is now guarded: nothing is rendered on a
   detached element, on a destroyed node, or on a node whose status is not the mounted one the
   live root reports. window.__posxNoForceRender turns the forced render off entirely so the
   same screen can be compared with and without it. */
var REDRAWSTAT={tried:0,rendered:0,skipped:0,why:''};
function owlRootStatus(){
 try{
  var dbg=window.odoo&&window.odoo.__WOWL_DEBUG__;
  var r=dbg&&dbg.root&&dbg.root.__owl__;
  if(r&&typeof r.status==='number')return r.status;
 }catch(e){}
 return null;
}
function owlNodeOf(c){
 try{ if(!c)return null; return c.__owl__||c; }catch(e){ return null; }
}
function owlMounted(c,el){
 try{
  if(el&&el.isConnected===false){REDRAWSTAT.why='detached';return false;}
  var n=owlNodeOf(c);
  if(!n){REDRAWSTAT.why='nonode';return false;}
  if(n.isDestroyed===true){REDRAWSTAT.why='destroyed';return false;}
  var ms=owlRootStatus();
  if(ms!==null&&typeof n.status==='number'&&n.status!==ms){REDRAWSTAT.why='status-'+n.status;return false;}
  var ne=n.el||null;
  if(ne&&ne.isConnected===false){REDRAWSTAT.why='node-detached';return false;}
  return true;
 }catch(e){REDRAWSTAT.why='check-err';return false;}
}
function safeRender(c,el){
 try{
  REDRAWSTAT.tried++;
  if(window.__posxNoForceRender){REDRAWSTAT.skipped++;REDRAWSTAT.why='off';return false;}
  if(!c||typeof c.render!=='function'){REDRAWSTAT.skipped++;REDRAWSTAT.why='norender';return false;}
  if(!owlMounted(c,el)){REDRAWSTAT.skipped++;return false;}
  c.render();
  REDRAWSTAT.rendered++;
  return true;
 }catch(e){REDRAWSTAT.skipped++;REDRAWSTAT.why='throw';return false;}
}
try{window.__posxRedrawStat=REDRAWSTAT;}catch(e){}
function compOf(el){
 try{
  var f=el&&el.__owl__;
  if(!f)return null;
  if(typeof f.render==='function')return f;
  if(f.component&&typeof f.component.render==='function')return f.component;
  if(f.comp&&typeof f.comp.render==='function')return f.comp;
 }catch(e){}
 return null;
}
function redrawLine(line){
 try{
  if(!line)return false;
  var oc=findLineComp(line);
  if(oc){safeRender(oc,null);return 'W';}
  var order=null;
  try{order=line.order||(curPos&&curPos.get_order&&curPos.get_order());}catch(e){}
  var pairs=lineEls(order);
  if(!pairs.length)return 'N0';
  for(var i=0;i<pairs.length;i++){
   if(pairs[i].ln!==line)continue;
   var c=compOf(pairs[i].el);
   if(c){safeRender(c,pairs[i].el);return 'C';}
   return 'C0';
  }
  return 'N0';
 }catch(e){}
 return false;
}
function redrawOrder(order){
 try{
  var root=document.querySelector('.order-container')||document.querySelector('.order');
  var c=compOf(root);
  if(c){return safeRender(c,root);}
 }catch(e){}
 return false;
}
/* the POS's own selection path: the same call it makes itself once a line's lot has been edited.
   used only when no component can be reached, so the line still reacts to the change. */
function reselect(order,line){
 try{
  if(!order||!order.select_orderline)return;
  if(order.selected_orderline===line&&order.deselect_orderline)order.deselect_orderline();
  order.select_orderline(line);
 }catch(e){}
}

var track=[];
function rec(line,q){
 var now=Date.now(),r=null;
 for(var i=0;i<track.length;i++){if(track[i].line===line){r=track[i];break;}}
 if(!r){r={line:line,q:q,t:now};track.push(r);return r;}
 if(r.q!==q){r.q=q;r.t=now;}
 return r;
}

/* one cart line per lot. the line the cashier is on keeps the first lot; the rest are added
   as their own lines through the POS's own add_product, then given their lot and quantity.
   lines are tagged so a second pass recognises its own work and does nothing. */
var GID=0;
function groupLines(order,gid){
 var out=[];
 try{order.get_orderlines().forEach(function(l){if(l.__posxGid===gid)out.push(l);});}catch(e){}
 return out;
}
function sumOf(ls){
 var t=0;
 for(var i=0;i<ls.length;i++){try{t+=ls[i].get_quantity();}catch(e){}}
 return t;
}
/* ONE pass per group: make the group's own lines match the plan, then leave them alone.
   nothing outside the group is touched, so adding another item cannot move these lines. */
function reconcile(order,p,gid,plan){
 try{
  var A=order.__posxA||(order.__posxA={});
  var rec=A[gid]||(A[gid]={pid:p.id,lines:[],total:0,requested:0});
  busy=true;
  fillStart();
  var ls=groupLines(order,gid);
  var guard=0;
  while(ls.length>plan.length&&guard++<12){
   var extra=ls.pop();
   try{order.remove_orderline(extra);}catch(e){}
  }
  guard=0;
  while(ls.length<plan.length&&guard++<12){
   var before=order.get_orderlines().length;
   order.add_product(p,{__posxNoHand:1,merge:false});
   var after=order.get_orderlines();
   if(after.length<=before)break;
   var nl=after[after.length-1];
   if(!nl||nl.product!==p)break;
   nl.__posxGid=gid;
   ls=groupLines(order,gid);
  }
  for(var i=0;i<plan.length&&i<ls.length;i++){
   var l=ls[i];
   var cur=[];try{l.pack_lot_lines.forEach(function(x){cur.push(x.lot_name);});}catch(e){}
   var wroteLot=false;
   /* \u0644\u0648 \u0627\u0644\u0633\u0637\u0631 \u0639\u0644\u064a\u0647 \u0644\u0648\u0637 \u0628\u0627\u0644\u0641\u0639\u0644 \u0645\u0627\u0646\u0643\u062a\u0628\u0634 \u0641\u0648\u0642\u0647 */
   if(cur.length){ if(plan[i].qty>0&&l.get_quantity()!==plan[i].qty)writeQty(l,plan[i].qty); continue; }
   if(cur.length!==1||cur[0]!==plan[i].lot){
    l.setPackLotLines({modifiedPackLotLines:{},newPackLotLines:[{lot_name:plan[i].lot}]});
    wroteLot=true;
   }
   if(plan[i].qty>0&&(wroteLot||l.get_quantity()!==plan[i].qty))writeQty(l,plan[i].qty);
   try{l.updateShowWarning&&l.updateShowWarning();}catch(e){}
   l.__posxGid=gid;
   l.__posxQty=plan[i].qty;
  }
  rec.lines=groupLines(order,gid);
  rec.total=sumOf(rec.lines);
  rec.requested=0;
  plan.forEach(function(x){rec.requested+=x.qty;});
  fillEnd(order);
  busy=false;
  return rec.lines.length===plan.length;
 }catch(e){busy=false;fillEnd(order);return false;}
}
/* a line that already belongs to a finished group is never re-planned. it is only looked at
   again when the cashier changes a number in that group himself. */
var pend={};
function groupPass(order,p,line){
 var gid=line.__posxGid;
 var A=order.__posxA||(order.__posxA={});
 var rec=A[gid];
 if(!rec)return null;
 var ls=groupLines(order,gid);
 if(!ls.length){delete A[gid];delete pend[gid];return null;}
 var sum=sumOf(ls);
 if(sum===rec.total)return true;
 /* a line whose number no longer equals the value this file last wrote on it is the cashier
    typing a new total for the whole group. his number wins, not the running sum of the other
    lines, so editing 125 down to 10 ends at 10 and editing 10 up to 125 ends at 125. */
 var want=sum;
 for(var i=0;i<ls.length;i++){
  var w=ls[i].__posxQty;
  if(typeof w==='number'&&Math.abs(ls[i].get_quantity()-w)>0.0001){want=ls[i].get_quantity();break;}
 }
 if(!(want>0))return null;
 /* one plan per change: wait until the number stops moving, so a keystroke never starts a plan */
 var pv=pend[gid];
 if(!pv||pv.v!==want){pend[gid]={v:want,t:Date.now()};return null;}
 if(Date.now()-pv.t<SETTLE)return null;
 var lots=lotsFor(p);
 if(lots.length&&overLimit(line,want,lots))return null;
 if(!lots.length){
  /* \u0645\u0641\u064a\u0634 \u0648\u0644\u0627 \u0644\u0648\u062a \u0628\u0631\u0635\u064a\u062f \u0641\u064a \u0645\u062e\u0632\u0646 \u0627\u0644\u062c\u0644\u0633\u0629: \u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u0636\u062d\u0629 \u0648\u0645\u0646\u0639 \u0627\u0644\u0633\u0637\u0631\u060c \u0645\u0634 \u0644\u0648\u062a \u0635\u0641\u0631 */
  if(lotZeroOn()&&knownEmptyLots(p&&p.id))noStockWarn(p,line,order);
  return null;
 }
 var plan=planDist(want,lots,p.tracking);
 if(!plan.length)return null;
 delete pend[gid];
 return reconcile(order,p,gid,plan)?true:null;
}

var LASTOK={};
/* \u0627\u0644\u062d\u062f \u0627\u0644\u0623\u0639\u0644\u0649 = \u0631\u0635\u064a\u062f \u0627\u0644\u0644\u0648\u0637 \u0627\u0644\u0645\u062e\u062a\u0627\u0631 \u0641\u064a \u0645\u062e\u0632\u0646 \u0627\u0644\u062c\u0644\u0633\u0629. \u0631\u0642\u0645 \u0623\u0643\u0628\u0631 \u0645\u0646\u0647 \u0645\u0627\u064a\u062a\u0643\u062a\u0628\u0634\u060c
   \u0648\u0627\u0644\u0633\u0637\u0631 \u0628\u064a\u0631\u062c\u0639 \u0644\u0622\u062e\u0631 \u0631\u0642\u0645 \u0633\u0644\u064a\u0645\u060c \u0648\u0631\u0633\u0627\u0644\u0629 \u062d\u0645\u0631\u0627 \u0628\u062a\u0642\u0648\u0644 \u0627\u0644\u0633\u0628\u0628. */
function lotStockOf(product,lots,name){
 /* \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062a\u0644 \u0646\u0641\u0633\u0647 \u0623\u0648\u0644\u0627\u064b: \u0647\u064a \u0627\u0644\u0644\u064a \u0628\u062a\u0639\u0631\u0636 \u0631\u0635\u064a\u062f \u0643\u0644 \u0644\u0648\u0637 \u0641\u064a \u0645\u062e\u0632\u0646 \u0627\u0644\u062c\u0644\u0633\u0629\u060c
    \u0648\u0647\u064a \u0627\u0644\u0644\u064a \u0627\u0644\u0643\u0627\u0634\u064a\u0631 \u0634\u0627\u064a\u0641\u0647\u0627 \u0642\u062f\u0627\u0645\u0647. */
 try{
  var pl=product&&product.get_product_lots?product.get_product_lots():null;
  if(pl)for(var k=0;k<pl.length;k++){ if(String(pl[k].name)===String(name))return Math.floor(Number(pl[k].quantity)||0); }
 }catch(e){}
 for(var i=0;i<lots.length;i++){ if(String(lots[i].name)===String(name)) return lots[i].qty; }
 return null;
}
function overLimit(product,line,want,lots){
 try{
  if(!line||!(want>0))return false;
  var pinned=lotsOn(line);
  if(!pinned.length)return false;
  var have=lotStockOf(product,lots,pinned[0]);
  if(have===null)return false;
  if(want<=have){ LASTOK[line.cid||line.id]=want; return false; }
  var back=LASTOK[line.cid||line.id];
  if(!(back>0))back=have;
  busy=true;
  try{ line.set_quantity(back); }catch(e){}
  busy=false;
  toast('\u0627\u0644\u0643\u0645\u064a\u0629 '+want+' \u0623\u0643\u0628\u0631 \u0645\u0646 \u0631\u0635\u064a\u062f \u0627\u0644\u062f\u0641\u0639\u0629 '+pinned[0]+' \u0641\u064a \u0645\u062e\u0632\u0646 \u0627\u0644\u062c\u0644\u0633\u0629 ('+have+')');
  return true;
 }catch(e){ return false; }
}
function handle(line,want){
 var order=line&&line.order,p=line&&line.product;
 if(!order||!p)return null;
 /* \u0627\u0644\u062d\u062f \u0627\u0644\u0623\u0639\u0644\u0649 \u0628\u064a\u062a\u062d\u0633\u0628 \u0642\u0628\u0644 \u0623\u064a \u062d\u0627\u062c\u0629 \u062a\u0627\u0646\u064a\u0629\u060c \u062d\u062a\u0649 \u0644\u0648 \u0627\u0644\u0644\u0648\u0637 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u0643\u0627\u0634\u064a\u0631 \u0628\u0646\u0641\u0633\u0647. */
 if(overLimit(p,line,want,lotsFor(p)))return null;
 /* \u0627\u0644\u0644\u0648\u0637 \u0627\u0644\u0644\u064a \u0627\u0644\u0643\u0627\u0634\u064a\u0631 \u0627\u062e\u062a\u0627\u0631\u0647 \u0628\u0646\u0641\u0633\u0647 \u0645\u0627\u064a\u062a\u063a\u064a\u0651\u0631\u0634 \u0623\u0628\u062f\u0627\u064b. */
 if(lotsOn(line).length)return null;
 /* the switch off is the switch off: nothing is written on any line, whichever path asks. */
 if(!on())return null;
 /* a line that came back from \u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628 keeps the shape the order was saved in. */
 if(line.__posxRestored)return null;
 if(line.__posxGid)return groupPass(order,p,line);
 if(p.tracking!=='lot'&&p.tracking!=='serial')return null;
 if(p.to_weight)return null;
 if(!(want>0))return null;
 var lots=lotsFor(p);
 if(!lots.length)return null;
 var plan=planDist(want,lots,p.tracking);
 if(!plan.length)return null;
 /* a line the POS already accepts needs nothing written on it: it carries the lot the plan
    would put there and its number already matches. rewriting a valid line is what put a second
    lot on a restored one. */
 if(validLine(line)&&plan.length===1){
  var vn=lotsOn(line);
  if(vn.length===1&&vn[0]===plan[0].lot&&Math.abs(line.get_quantity()-plan[0].qty)<0.0001)return null;
 }
 var target=0;
 plan.forEach(function(x){target+=x.qty;});
 var names=null;
 /* 2.14.84: 'keep' means keep. on a lot-tracked line the cashier's number is never changed:
    the lot pinned is the nearest expiry that still covers the number, and only when no single
    lot covers it does the nearest expiry there is get pinned, with the number left as typed.
    the number was being cut down to the first lot's stock here, which is the 'cap' behaviour,
    and that cut is what made a full refund come back short (4 -> 1, 2 -> 1). */
 /* 2.14.105: the split is back for every number the lots can cover exactly. a sale line whose
    number needs more than one lot becomes one line per lot, nearest expiry first, and the number
    stays whole - the shape a cashier gets by hand, and the shape the till calls valid on every
    line. the 'keep' rule below now only covers a number the lots cannot cover at all, where
    nothing is ever cut, and a refund line never reaches here (a negative number is left alone). */
 if(p.tracking==='lot'&&!names&&plan.length>1&&line.get_quantity()>0&&Math.abs(want-Math.round(want))<0.0001){
  var pTot=0;
  for(var pI=0;pI<plan.length;pI++)pTot+=plan[pI].qty;
  if(Math.abs(pTot-Math.round(want))<0.0001){
   var gidS=++GID;
   line.__posxGid=gidS;
   var AS=order.__posxA||(order.__posxA={});
   AS[gidS]={pid:p.id,lines:[line],total:0,requested:0};
   return reconcile(order,p,gidS,plan)?true:null;
  }
 }
 if(p.tracking==='lot'&&capMode()==='keep'){
  var wantN=Math.round(want);
  var cover=null;
  for(var ci=0;ci<lots.length;ci++){ if(lots[ci].qty>=wantN){cover=lots[ci];break;} }
  var pickLot=cover||lots[0];
  names=[pickLot.name];
  target=(Math.abs(want-wantN)<0.0001)?wantN:want;
 }
 /* more than one lot needed: hand the extra lots to their own cart lines */
 if(p.tracking==='lot'&&!names&&plan.length>1){
  var gid=++GID;
  line.__posxGid=gid;
  var A=order.__posxA||(order.__posxA={});
  A[gid]={pid:p.id,lines:[line],total:0,requested:0};
  return reconcile(order,p,gid,plan)?true:null;
 }
 /* serial keeps one lot line per unit; a lot-tracked line carries exactly one lot */
 if(p.tracking==='serial'){names=plan.map(function(x){return x.lot;});}
 else if(!names){target=plan[0].qty;names=[plan[0].lot];}
 /* never rewrite the lots while the cashier is still typing: wait until the
    number has been unchanged for a moment, so keystrokes are never disturbed. */
 var cur=[];
 try{line.pack_lot_lines.forEach(function(x){cur.push(x.lot_name);});}catch(e){cur=[];}
 var r=rec(line,want);
 /* a line that carries no lot yet is a line just put on the cart: the POS paints it red as
    invalid until a lot lands on it, and waiting for the typing to settle first is what left
    that red on the screen for a moment. there is nothing to disturb on a line with no lot,
    so the lot goes on at once; the settle stays only for a line that already has one. */
 if(cur.length&&Date.now()-r.t<SETTLE)return null;
 busy=true;
 fillStart();
 var ok=false;
 try{
  var wroteLot=false;
  if(cur.join('|')!==names.join('|')){
   line.setPackLotLines({modifiedPackLotLines:{},newPackLotLines:names.map(function(n){return {lot_name:n};})});
   wroteLot=true;
  }
  /* more than the lots actually hold: the line caps silently at what exists,
     and only after typing has stopped, never under the cashier's fingers. */
  /* writing the lot does not recompute the line's own warning flag, and that flag is what
     paints the red icon: it is computed inside set_quantity at the moment the number is
     written, which is before any lot is on the line. writing the number again here, once the
     lot is on, is the POS's own path for that recompute, and the call below is the same
     recompute on its own. nothing is hidden: a line that really is short stays red. */
  if(target>0&&(wroteLot||line.get_quantity()!==target))writeQty(line,target);
  try{line.updateShowWarning&&line.updateShowWarning();}catch(e){}
  ok=line.get_quantity()===target;
 }catch(e){ok=false;}
 busy=false;
 fillEnd(order);
 if(ok){
  /* the line is asked to draw itself again in this same tick, so the POS's own template writes the
     batch row now instead of whenever something else happens to redraw the cart. the path that ran
     is recorded for the corner meter: C the line's component drew itself, C0 the line's element has
     no component to ask, N0 the line's element was not found, then O the order widget drew, S the
     POS's own selection path, N nothing. */
  var drew=false,path='N';
  try{
   var rc=redrawLine(line);
   if(rc==='W'){
    drew=true;
    /* did the row show up in the same tick as the render? */
    var lotSeen=false;
    try{
     var els=document.querySelectorAll('.orderline'),ii;
     for(ii=0;ii<els.length;ii++){if((els[ii].textContent||'').indexOf(names[0])>=0){lotSeen=true;break;}}
    }catch(e){}
    path=lotSeen?'W+':'W-';
   }
   else if(rc==='C'){drew=true;path='C';}
   else if(rc==='C0'){path='C0';}
   else if(rc==='N0'){path='N0';}
  }catch(e){}
  if(!drew){try{if(redrawOrder(order)){drew=true;path=path==='N'?'O':path+'>O';}}catch(e){}}
  if(!drew){
   reselect(order,line);
   path=path==='N'?'S':path+'>S';
  }
  try{window.__posxPath=path;}catch(e){}
  soonPaint(order);
 }
 return ok?true:null;
}

function patch(line){
 if(!line)return false;
 var P=Object.getPrototypeOf(line);
 if(!P)return false;
 if(P.__posxLotPatch)return true;
 var orig=P.set_quantity;
 if(typeof orig!=='function')return false;
 P.set_quantity=function(quantity,keep_price){if(window.__posxLocked)return orig.apply(this,arguments);
  /* a quantity typed at the till goes through here, and the POS's own check refuses anything
     above the first lot's stock. the number is let through untouched and the watch below fills
     the lots on its next pass, outside this call. */
  var num=quantity;
  if(typeof num==='string'&&num!==''&&num!=='remove')num=parseFloat(num);
  if(busy||restoring||restoreDepth>0||!on()||typeof num!=='number'||!isFinite(num))return orig.apply(this,arguments);
  var p=null;
  try{p=this.product;}catch(e){p=null;}
  if(!p||(p.tracking!=='lot'&&p.tracking!=='serial')||p.to_weight)return orig.apply(this,arguments);
  /* 2.16.6: a lot that is not in the session warehouse (a MATAFY lot on an OSCAR line, say) is
     refused here with our own note. the number is not written and the till never gets a chance
     to answer with its vague stock message. the cashier's own lot choice is never changed: the
     line keeps its lot and only the quantity write is held back. */
  try{
   var ll=[];try{this.pack_lot_lines.forEach(function(x){if(x&&x.lot_name)ll.push(x.lot_name);});}catch(e){}
   if(ll.length&&SLOC>0){
    var known=null;
    try{if(SLOTS[p.id]&&Date.now()-SLOTS[p.id].t<15000)known=SLOTS[p.id].v;}catch(e){known=null;}
    if(known&&known.length){
     var okLot=false;
     for(var i2=0;i2<known.length;i2++){if(ll.indexOf(known[i2].name)>=0){okLot=true;break;}}
     if(!okLot){ busy=false; warnForeign(ll[0]); return false; }
    }
   }
  }catch(e){}
  /* a number above what the lots actually hold is never written, not even for a moment: the
     number is clamped to the stock before it is written, so the excess never appears on the
     line, and a red note says why. a line is never left at zero by this path. */
  try{
   /* 2.14.84: the clamp is the 'cap' behaviour only. on the default 'keep' the number the
      till writes is never cut, so a full refund keeps the quantities the order was sold in. */
   var lf=lotsFor(p),avail=0;
   for(var li=0;li<lf.length;li++)avail+=lf[li].qty;
   if(capMode()==='cap'&&avail>0&&num>avail+0.0001){warnOver(avail);num=avail;}
   /* a quantity written by the POS itself is not a pick: the lots may simply not be loaded yet,
      so nothing is said here. the note belongs to a product the cashier picked, nowhere else. */
  }catch(e){}
  busy=true;
  var res;
  try{res=orig.call(this,num,keep_price);}catch(e){busy=false;throw e;}
  busy=false;
  return res;
 };
 P.__posxLotPatch=1;
 return true;
}


/* a product whose every variant is empty must never reach the cart: the POS would create the
   line first and only then refuse the quantity, which is how a zero line with the invalid
   marker appeared. the check runs before the add, on the stock the POS itself holds, so a
   product whose lots simply have not loaded is never refused. */
/* the number the till itself shows on the row. the POS does not read qty_available for that:
   it adds up the quants it holds and takes off what is already sold but not yet synced, so a
   product can read 0 here while qty_available still holds an old figure. that gap is why a
   zero product was let through and the lot screen opened on an empty table. */
function qtyOf(p){
 try{
  var t=p.total_available_quantity;
  if(typeof t==='string')t=parseFloat(t);
  if(typeof t==='number'&&isFinite(t))return t;
 }catch(e){}
 try{
  var q=p.qty_available;
  if(typeof q==='string')q=parseFloat(q);
  return (typeof q==='number'&&isFinite(q))?q:null;
 }catch(e){return null;}
}
function variantsOf(p){
 var out=[];
 try{
  var pos=findPos();
  var tid=null;
  try{tid=(p.product_tmpl_id&&p.product_tmpl_id.id)||p.product_tmpl_id||null;}catch(e){}
  if(pos&&pos.db&&pos.db.product_by_id&&tid){
   var all=pos.db.product_by_id;
   for(var k in all){
    var q=all[k],t=null;
    try{t=(q.product_tmpl_id&&q.product_tmpl_id.id)||q.product_tmpl_id||null;}catch(e){t=null;}
    if(t&&t===tid)out.push(q);
   }
  }
 }catch(e){}
 if(!out.length)out.push(p);
 return out;
}
function stockAll(p){
 var v=variantsOf(p),tot=0,known=false;
 for(var i=0;i<v.length;i++){var q=qtyOf(v[i]);if(q!==null){known=true;tot+=q;}}
 return known?tot:null;
}
/* a short record of what the add saw, so the same row can be read back from the till:
   how many lots the line had at the moment of the add, what the stock said, what the
   quantity was before and after the write, and what the lots and quantity are a moment
   later. kept in window.__posxDiag, newest last, never more than 20 rows. */
function diag(d,line,p){
 try{
  var w=window.__posxDiag||(window.__posxDiag=[]);
  w.push(d);if(w.length>20)w.shift();
  setTimeout(function(){
   try{
    d.lotsLater=lotsFor(p).length;
    d.qtyLater=line.get_quantity();
   }catch(e){}
  },2500);
 }catch(e){}
}

/* pay_pos_order takes the current order with get_order() and then writes on it. when no order is
   selected at that moment, get_order() answers undefined and the restore dies on the first line
   with "Cannot read properties of undefined (reading 'add_product')". the POS only ever wants a
   real order there, so one is handed back: the first order in the list, or a fresh one, exactly
   the way set_start_order does. nothing else about the order list is touched. */
function patchGetOrder(pos){
 try{
  if(!pos)return;
  var P=Object.getPrototypeOf(pos);
  if(!P||P.__posxGetOrderPatch||typeof P.get_order!=='function')return;
  var orig=P.get_order;
  P.get_order=function(){
   var o=null;
   try{o=orig.apply(this,arguments);}catch(e){o=null;}
   if(o)return o;
   /* 2.14.137: our own reads never make an order. the tick below asks for the current order on
      every cycle, and during a refresh that question used to create a fresh empty draft each
      time the list was still empty, which is the row of empty drafts the cashier saw at the top
      of the list after a reload. */
   if(this.__posxNoMake)return o;
   /* 2.14.139: this is a read and nothing else. it never makes an order, and it never selects
      one: selecting an order here made the till re-draw the product pane with the order's own
      lines on it, which the cashier saw as his cart items turning up in the products list after
      a refresh. it answers with the order that has something in it, or with whatever the till
      itself answered, and it touches nothing. */
   try{
    if(this.orders&&this.orders.length){
     var i,best=null;
     for(i=0;i<this.orders.length;i++){
      var c=this.orders[i];
      try{ if(c&&c.get_orderlines&&c.get_orderlines().length){best=c;break;} }catch(e){}
     }
     if(best)return best;
     return this.orders[0];
    }
   }catch(e){}
   return o;
  };
  P.__posxGetOrderPatch=1;
 }catch(e){}
}

/* MEASUREMENT (temporary, this build only): the cashier's tap, the add, the moment the lot is on
   the model and the moment that lot is readable in the cart's DOM. nothing is shown when the whole
   thing took under 400ms; when it took longer the four numbers sit in the corner for 12 seconds so
   they can be read off the screen. it changes nothing about how the till works. */
var METER=false;  /* the corner bar (tap/add/model/dom/total/path/cart/chrome/lots) is off: the code stays here,
                     and putting true back on this one line is all it takes to see it again. nothing is drawn. */
var lastClick=0;
try{document.addEventListener('click',function(){lastClick=Date.now();},true);}catch(e){}
function showMeter(d){
 if(!METER)return;
 try{
  var total=d.tap+d.add+d.model+(d.dom>=0?d.dom:0);
  var id='posxMeter';
  var el=document.getElementById(id);
  if(!el){
   el=document.createElement('div');el.id=id;
   el.style.cssText='position:fixed;bottom:8px;left:8px;z-index:99999;background:#111;color:#fff;font:600 12px/1.5 ui-monospace,monospace;padding:6px 10px;border-radius:6px;direction:ltr;pointer-events:none;opacity:.92;';
   (document.body||document.documentElement).appendChild(el);
  }
  var path='N';
  try{path=window.__posxPath||'N';}catch(e){}
  var wt=(d.w&&d.w.length)?d.w.join(','):'-';
  var ct=(d.c&&d.c.length)?d.c.slice(0,6).join(','):'-';
  el.textContent='tap '+d.tap+' | add '+d.add+' | model '+d.model+' | dom '+(d.dom>=0?d.dom:'-')+' | total '+total+' ms | path '+path+' | cart '+wt+' | chrome '+ct+' | lots '+d.lots+' | '+d.track;
  clearTimeout(el.__h);
  el.__h=setTimeout(function(){try{el.remove();}catch(e){}},12000);
 }catch(e){}
}
function measure(line,p,tAdd,tOrigEnd){
 /* the render counters are wired here whether the bar is shown or not: it costs a timestamp per
    render, and it keeps the code behind METER working the moment it is switched back on. */
 try{wrapTree();}catch(e){}
 if(!METER)return;
 try{
  var tModel=Date.now();
  var lots=lotsFor(p)||[];
  var lot=null;
  try{line.pack_lot_lines.forEach(function(x){if(x&&x.lot_name&&!lot)lot=x.lot_name;});}catch(e){}
  if(!lot&&lots.length)lot=lots[0].name;
  if(!lot)return;
  var t0=lastClick||tAdd,start=Date.now(),done=false;
  try{window.__posxTModel=tModel;wrapTree();}catch(e){}
  function step(){
   if(done)return;
   var t=Date.now(),seen=false;
   try{
    var els=document.querySelectorAll('.orderline');
    for(var i=0;i<els.length;i++){if((els[i].textContent||'').indexOf(lot)>=0){seen=true;break;}}
   }catch(e){}
   if(seen||t-start>4000){
    done=true;
    var rw=[],rc2=[];
    try{
     rw=RENDERS.w.filter(function(x){return x>=tModel-5;}).map(function(x){return x-tModel;});
     rc2=RENDERS.c.filter(function(x){return x>=tModel-5;}).map(function(x){return x-tModel;});
    }catch(e){}
    showMeter({tap:tAdd-t0,add:tOrigEnd-tAdd,model:tModel-tAdd,dom:seen?t-tModel:-1,lots:lots.length,track:p.tracking,w:rw,c:rc2});
    return;
   }
   requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
 }catch(e){}
}

function patchOrder(order){
 try{
  if(!order||order.__posxAddPatch)return;
  var P=Object.getPrototypeOf(order);
  if(!P||typeof P.add_product!=='function')return;
  var orig=P.add_product;
  P.add_product=function(product,options){if(window.__posxLocked)return orig.apply(this,arguments);
   var tAdd=Date.now();
   var p=null;
   /* an add that carries a quantity while the history screen is open is the POS rebuilding a
      saved order: the quantity and the lot belong to that order, so no stock guard runs and
      nothing of this file writes on the line. merging is off too, so the order comes back with
      its own lines instead of being folded into one. */
   var rs=restoring||(restoreCall(options)&&!!histScreen());
   try{
    p=product||(options&&options.product);
    /* the note and the refusal belong to the sale screen only. on the refund, payment or history
       screen this file says nothing and refuses nothing: those lines are the POS's own work. */
    if(!rs&&prodScreenUp()){
     hideNoStock();
     if(p&&(p.tracking==='lot'||p.tracking==='serial')&&!p.to_weight){
      var st=stockAll(p);
      if(st!==null&&!(st>0)){warnNoStock(p.id);return;}
     }
    }
   }catch(e){}
   if(rs){try{options.merge=false;}catch(e){}}
   /* the quantity of a restored line is written by the POS while this call is running, and the
      POS's own guard refuses it on a line that has no lot yet. the guard is off for exactly the
      length of this call, nowhere else. */
   /* the red state of a new line is not painted while this add is running: the POS draws the line
      before this file has put its lot on it, and that single frame is the red the cashier sees. */
   /* THE LOT GOES ON THE LINE BEFORE THE LINE IS DRAWN.
      the POS's own add takes the lot as an option (draftPackLotLines) and writes it on the line
      inside this same call, before the cart is told anything. so the nearest-expiry lot is handed
      over here, in the options, and the very first draw of the row already carries it: no red
      icon, no empty space where it was, and no second draw of the line. only a one-lot line is
      handed over this way; a quantity that needs more than one lot is left to the fill below,
      which is the path that splits it across rows. a caller that already brought its own lot
      (a scan of a lot barcode, a restored order) is never overridden. */
   var handed=null,opts=options;
   try{
    if(!rs&&p&&(p.tracking==='lot'||p.tracking==='serial')&&!p.to_weight&&on()&&!(options&&options.__posxNoHand)){
     var dIn=(options&&options.draftPackLotLines)||null;
     var dNew=dIn&&dIn.newPackLotLines;
     if(!(dNew&&dNew.length)){
      /* 2.14.85: the POS turns a lot it is handed into the line's own number - setPackLotLines
         ends in set_quantity_by_lot, which writes \u00b1how many lots sit on the line - so a lot
         handed to a refund line of -4 wrote -1 on it, and that is the short refund. a lot is
         handed here only for a plain one-unit add; every other number, the refund's negative
         one included, is left to the POS and to the fill below. */
      var want0=(options&&typeof options.quantity!=='undefined')?parseFloat(options.quantity):1;
      var lf0=(want0===1)?lotsFor(p):[];
      if(lf0.length){
       var pl0=planDist(want0,lf0,p.tracking);
       if(pl0.length===1&&pl0[0]&&pl0[0].lot){
        opts=Object.assign({},options,{draftPackLotLines:{modifiedPackLotLines:{},newPackLotLines:[{lot_name:pl0[0].lot}]}});
        handed=pl0[0].lot;
       }
      }
     }
    }
   }catch(e){opts=options;handed=null;}
   var fill=false;
   if(!rs){try{if(p&&(p.tracking==='lot'||p.tracking==='serial')&&!p.to_weight){fill=true;fillStart();}}catch(e){fill=false;}}
   var res,wasBusy=busy;
   if(rs){restoreDepth++;busy=true;}
   try{res=handed?orig.call(this,product,opts):orig.apply(this,arguments);}
   catch(e){if(fill){fill=false;fillEnd(this);}throw e;}
   finally{if(rs){restoreDepth--;busy=wasBusy;}}
   var tOrigEnd=Date.now();
   /* the POS writes 1 onto a new line through its own set_quantity, and for a lot-tracked
      product that write is refused whenever the line's first lot holds nothing yet - either
      the lots are still loading or this variant is empty while a sibling carries the stock.
      the line is then left at the zero it was created with, which is what the cashier saw.
      one on the line is what a tap has always given, so it is written here, once, on the new
      line only, and the lot work takes over from there. nothing is written when the whole
      product is empty: that case never reaches this point. */
   try{
    if(rs){
     /* the POS appends this line's saved lot itself, right after this call. the line is marked so
        the watch below never re-plans it and never writes a second lot on it. */
     var rl=(res&&typeof res.get_quantity==='function')?res:null;
     if(!rl){
      var ra=this.get_orderlines();
      var rlast=ra[ra.length-1];
      if(rlast&&rlast.product===p)rl=rlast;
     }
     if(rl){rl.__posxRestored=1;rl.__posxGid=0;rl.__posxQty=null;}
    }else if(p&&(p.tracking==='lot'||p.tracking==='serial')&&!p.to_weight&&!busy){
     var nl=(res&&typeof res.get_quantity==='function')?res:null;
     if(!nl){
      var all=this.get_orderlines();
      var last=all[all.length-1];
      if(last&&last.product===p)nl=last;
     }
     if(nl&&nl.get_quantity()===0&&stockAll(p)>0){
      var d={pid:p.id,name:p.display_name,t:Date.now(),lotsAtAdd:0,stockAtAdd:stockAll(p),qtyAtAdd:nl.get_quantity(),qtyAfter:null,lotsLater:null,qtyLater:null};
      try{d.lotsAtAdd=lotsFor(p).length;}catch(e){}
      busy=true;
      try{nl.set_quantity(1,'keep price');}catch(e){}
      busy=false;
      try{d.qtyAfter=nl.get_quantity();}catch(e){}
      diag(d,nl,p);
     }
     /* the cart line paints a red lot icon for as long as it carries no lot, and the POS draws
        the line the moment it is added. a lot written from the watch below lands after that
        first draw, so a red moment is guaranteed however fast the write is. the lot goes on
        here instead, inside the same add, before anything is drawn: the very first paint of
        the line already has its lot, so there is nothing red to see. nothing is hidden and no
        warning is suppressed - the line is simply complete before it is shown. */
     if(nl&&(p.tracking==='lot'||p.tracking==='serial')){
      /* the lot is already on the line from the options handed over above: nothing to write, so
         nothing is drawn a second time. a serial line is filled here as well: it used to wait for
         the watch, which is the wait that left the row without its number for a moment. */
      var hn=false;
      try{var hnl=lotsOn(nl);hn=!!(handed&&hnl.length===1&&hnl[0]===handed);}catch(e){hn=false;}
      if(!hn){try{handle(nl,nl.get_quantity());}catch(e){}}
     }
     if(nl)measure(nl,p,tAdd,tOrigEnd);
    }
   }catch(e){busy=false;}
   if(fill)fillEnd(this);
   return res;
  };
  P.__posxAddPatch=1;
 }catch(e){}
}

/* a tap on a product row whose whole product holds nothing must not open the lot screen.
   the row's own click is stopped here, before the POS adds anything, and the same red note
   says there is no stock. this is the same rule as the add guard, applied one step earlier,
   so the empty lot table never appears. */
function rowGuard(){
 try{
  document.addEventListener('click',function(ev){
   try{
    if(!on())return;
    /* nothing is said off the sale screen, and leaving the screen takes the note with it */
    if(!prodScreenUp()){hideNoStock();return;}
    var t=ev.target;
    var el=(t&&t.closest)?t.closest('article.product, [data-product-id]'):null;
    if(!el)return;
    var pid=el.getAttribute('data-product-id');
    if(!pid)return;
    var pos=curPos||findPos();
    var pr=pos&&pos.db&&pos.db.product_by_id&&pos.db.product_by_id[pid];
    /* another product was picked: the last note goes, whatever that product is */
    if(!pr||(pr.tracking!=='lot'&&pr.tracking!=='serial')||pr.to_weight){hideNoStock();return;}
    var st=stockAll(pr);
    if(st!==null&&!(st>0)){
     ev.preventDefault();ev.stopPropagation();
     try{ev.stopImmediatePropagation();}catch(e){}
     warnNoStock(pr.id);
    }else hideNoStock();
   }catch(e){}
  },true);
 }catch(e){}
}

function autoAdd(pos){
 try{if(pos&&pos.config&&!pos.config.auto_add_lot_product_to_cart)pos.config.auto_add_lot_product_to_cart=true;}catch(e){}
}


/* cart display: hide only the "\u0628\u064a \u0625\u0646 <lot>" rows. every other row the POS renders,
   including the unit/price row and the discount row, stays exactly as it is. */
var LOTROW="\u0628\u064a \u0625\u0646";
function decorate(order){
 try{
  var els=document.querySelectorAll('.order .orderlines .orderline');
  for(var i=0;i<els.length;i++){
   var ul=els[i].querySelectorAll('ul.info-list');
   for(var j=0;j<ul.length;j++){
    /* the lot number stays visible under every line, split or not: no click, no hover, no flicker. */
    var t=(ul[j].textContent||'');
    if(t.indexOf(LOTROW)>=0&&ul[j].style.display==='none')ul[j].style.display='';
   }
  }
 }catch(e){}
}

/* Enter on a search result puts the item in the cart and the typing goes straight to that
   line's quantity; Tab takes the cashier back to the search box with its text selected. */
function si(){
 var s=document.querySelector('.products-widget-control .pos-search-bar input');
 if(s)return s;
 /* not every config keeps the product search under the same wrapper: on the table view the
    box sits in its own search bar. the field is the same field, so it is found by its place
    or by its own label rather than by one config's wrapper. */
 s=document.querySelector('.pos-search-bar input');
 if(s)return s;
 /* 2.14.142: on his config the box was not found at all, which is why every Tab fix before this
    one ended up back in the browser's own hands. the field is looked for inside the products
    widget itself, then anywhere in the POS screen, and open shadow roots are searched too. */
 try{
  var pos=curPos||findPos();
  var ps=pos&&pos.productScreen;
  var host=(ps&&ps.el)||document.querySelector('.pos-content');
  if(host){
   var q=host.querySelector('input[type="search"],input:not([type]),input[type="text"]');
   if(q)return q;
  }
 }catch(e){}
 try{
  var w=document.createTreeWalker(document.body||document.documentElement,1,null);
  var n,sh=[];
  while((n=w.nextNode())){ if(n.shadowRoot)sh.push(n.shadowRoot); }
  for(var j=0;j<sh.length;j++){ var q2=sh[j].querySelector('input'); if(q2)return q2; }
 }catch(e){}
 try{
  var all=document.querySelectorAll('.pos-content input');
  if(all.length)return all[0];
 }catch(e){}
 try{
  var a=document.querySelectorAll('input');
  for(var i=0;i<a.length;i++){var p=a[i].placeholder||'';if(p.indexOf('\u0627\u0644\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a')>=0)return a[i];}
 }catch(e){}
 return null;
}
/* 2.14.141: the box he types in is the box Tab must reach. on his config the one wrapper
   class the old lookup knew was not the one on screen, so Tab found no box and did nothing.
   this walks every visible field on the page and picks the one that is a search field. */
function siTab(){
 var s=si();
 if(s)return s;
 try{
  var a=document.querySelectorAll('input,textarea'),best=null;
  for(var i=0;i<a.length;i++){
   var el=a[i];
   if(el.disabled||el.readOnly)continue;
   var r=el.getBoundingClientRect?el.getBoundingClientRect():null;
   if(!r||r.width<=0||r.height<=0)continue;
   var t=(el.type||'').toLowerCase();
   var ph=(el.placeholder||'')+' '+(el.getAttribute('aria-label')||'')+' '+(el.name||'');
   var host=el.closest?el.closest('.pos-search-bar,.products-widget,.products-widget-control,.product-list,.leftpane,.search'):null;
   if(t==='search'||/\u0628\u062d\u062b|search/i.test(ph)||host){
    if(!best)best=el;
    if(t==='search'||/\u0628\u062d\u062b|search/i.test(ph))return el;
   }
  }
  return best;
 }catch(e){}
 return null;
}
function qtyMode(){
 var b=Array.from(document.querySelectorAll('.numpad *')).filter(function(e){return (e.textContent||'').trim()==='\u0627\u0644\u0643\u0645\u064a\u0629';});
 if(!b.length)return;
 var el=b[b.length-1];
 try{el.click();}catch(e){}
 try{el.focus();}catch(e){}
}
/* the POS puts its own autofocus back on the product search box whenever that box is
   re-created, so a tap on a search result hands the typing back to search before the cashier
   has typed the quantity. this holds the search box off the keyboard for a moment after an
   add and puts the typing on the quantity, the same hold the Enter path already uses. any key
   pressed in the search box, or a Tab out of the quantity, cancels the hold at once, so going
   back to search stays the cashier's own choice. */
function holdQty(ms){
 stealUntil=Date.now()+(ms||900);
 try{var s=si();if(s&&document.activeElement===s)s.blur();}catch(e){}
 qtyMode();
 setTimeout(steal,40);
}
/* a new digit after a pause starts a new quantity instead of appending to the old one.
   the gap is measured between keystrokes, never from what the field shows, so a slow
   display cannot turn one fast number into two. the POS keeps the typed number in its own
   number buffer and already has a switch for starting a new number; this only flips that
   switch on the keystroke, before the POS reads the key. the quantity itself is not written
   here, and search, barcode, lot allocation and the cart display are untouched. */
var GAP=1200;
/* 2.16.6: the pause reset below only runs when this flag is set, and it was never set by any
   file, so the till's own number buffer kept the old digits and "4" then "2" became 42.
   it is armed here, in this file, so it never depends on another module. */
try{window.__posxDigitOn=1;}catch(e){}
var lastDigitAt=0;
var curPos=null;
/* the switch for this one behaviour, in the same shape as the other tools: an attribute on
   <html> that the extension's panel sets, and the choice remembered in this browser so it
   survives a reload. on unless it is turned off; off leaves the field exactly as stock Odoo. */
var QATTR='data-posx-qtygap',QKEY='posx-qtygap';
function gapOn(){
 try{var a=H.getAttribute(QATTR);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(QKEY);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
function numBuf(){
 try{
  var s=window.odoo&&window.odoo.__DEBUG__&&window.odoo.__DEBUG__.services;
  return (s&&s['point_of_sale.NumberBuffer'])||null;
 }catch(e){return null;}
}
function digitKey(k){
 /* 2.14.200: the digit take-and-replay is off; typing behaves like the untouched POS. */
 if(!window.__posxDigitOn)return;
 if(!gapOn())return;
 var NB=numBuf();
 if(!NB||!NB.state)return;
 if(curPos&&curPos.numpadMode&&curPos.numpadMode!=='quantity')return;
 var now=Date.now(),gap=now-lastDigitAt;
 lastDigitAt=now;
 if(gap<=GAP)return;
 var st=NB.state;
 /* the POS reads keys on keyup and adds the digit to whatever the buffer holds, so the old
    number is emptied here, on the keystroke, and the digit lands on its own. the buffer is
    the POS's own typed number, not the quantity on the line. */
 try{st.buffer='';st.toStartOver=false;}catch(e){}
}

/* the number keys the cashier presses at the till. this POS decides between "typing a
   quantity" and "a barcode scanner" by how many keys land in a few milliseconds: two or
   fewer are typing, a burst is a scan, and a burst is what the barcode reader gets. three
   digits typed by hand therefore never reach the line and do reach the scanner, which is how
   "\u0628\u0627\u0631\u0643\u0648\u062f \u063a\u064a\u0631 \u0645\u0639\u0631\u0648\u0641 125" came up. so the keys are counted here as they are pressed, and on
   Enter a short human-speed number is written on the line as the quantity. a scan-shaped
   burst is left to the POS and to the barcode reader, exactly as before. */
var seqBuf='',seqLast=0,seqFast=0;
function noteDigit(k){
 var now=Date.now();
 if(!seqBuf||now-seqLast>GAP){seqBuf=k;seqFast=0;}
 else{seqBuf+=k;if(now-seqLast<30)seqFast++;}
 seqLast=now;
}
function scanShaped(){return seqBuf.length>=6||seqFast>=3;}
function reader(){
 var pos=curPos||findPos();
 try{if(pos&&pos.env&&pos.env.barcode_reader)return pos.env.barcode_reader;}catch(e){}
 return null;
}
function passScan(code){
 var r=reader();
 if(!r||typeof r.scan!=='function')return false;
 try{r.scan(code);return true;}catch(e){return false;}
}
function applyTypedQty(){
 var pos=curPos||findPos();
 if(!pos)return false;
 var l=null;
 try{l=pos.get_order().get_selected_orderline();}catch(e){l=null;}
 if(!l)return false;
 /* 2.16.6: the number is written when a line is selected and digits were typed, whatever mode the
    till's numpad happens to be in. the mode alone used to decide this, so a number typed after a
    keyboard selection was dropped here and went to the till's own buffer instead. */
 if(pos.numpadMode!=='quantity'&&!seqBuf)return false;
 var v=parseFloat(seqBuf);
 if(!isFinite(v))return false;
 /* 2.14.118: zero is not a quantity. a 0 typed on the pad and Entered used to be written on
    the line, which is a zero row in a live cart. the Enter is still taken here, so nothing
    else acts on it and the cart is left exactly as it was. */
 if(!(v>0)){ seqBuf=''; return true; }
 var before=0; try{ before=l.get_quantity(); }catch(e){ before=0; }
 var lots=[]; try{ lots=lotsOn(l)||[]; }catch(e){ lots=[]; }
 busy=true;
 var wrote=writeQty(l,v);
 busy=false;
 if(!wrote){ seqBuf=''; return true; }
 /* 2.14.118: the number is read back. a write the till refused, which leaves the row at zero,
    is put back to the number the row had, so the cart is exactly as it was. */
 var after=0; try{ after=l.get_quantity(); }catch(e){ after=0; }
 if(!(after>0)||Math.abs(after-v)>0.0001){
  if(before>0){
   try{ writeQty(l,before); }catch(e){}
   try{ if(lots.length&&(!l.pack_lot_lines||!l.pack_lot_lines.length))l.setPackLotLines({modifiedPackLotLines:{},newPackLotLines:lots.map(function(n){ return {lot_name:n}; })}); }catch(e){}
  }
  seqBuf='';
  return true;
 }
 seqBuf='';
 return true;
}

var stealUntil=0;
var lastAddAt=0;
/* a product was just added and the cashier is on its quantity: the next Tab belongs to the
   search box, not to the results list. set on every add, cleared by that Tab or by the
   cashier typing in the search box himself. */
var justAdded=0;
/* Enter on a focused search result: put that product on the cart through the POS's own
   add, then hand the typing to the new line's quantity. Barcode scanning is untouched:
   this only fires when the Enter lands on a product result, never in the search box. */
/* one scan, once. the POS's own barcode reader was registered before this file and has
   already seen the same keystrokes, so passing the code on without looking first adds the
   item a second time - two lines, the same lot, one each. the cart is checked a moment after
   Enter: if it changed, the POS took the scan and this file does nothing. */
function scanOnce(code){
 var pos=curPos||findPos(),n0=-1;
 try{n0=pos.get_order().get_orderlines().length;}catch(e){n0=-1;}
 setTimeout(function(){
  try{
   var n=pos.get_order().get_orderlines().length;
   if(n0>=0&&n!==n0)return;
  }catch(e){}
  passScan(code);
 },160);
}

function addFocused(){
 var a=document.activeElement;
 var art=(a&&a.closest)?a.closest('article.product, [data-product-id]'):null;
 if(!art)return false;
 var pid=art.getAttribute('data-product-id');
 if(!pid)return false;
 var pos=findPos();
 var pr=pos&&pos.db&&pos.db.product_by_id&&pos.db.product_by_id[pid];
 var o=pos&&pos.get_order&&pos.get_order();
 if(!pr||!o)return false;
 if(Date.now()-lastAddAt<500)return true;
 lastAddAt=Date.now();
 try{o.add_product(pr,{});}catch(e){return false;}
 return true;
}
function steal(){
 if(Date.now()>stealUntil)return;
 var s=si();
 if(s&&document.activeElement===s){try{s.blur();}catch(e){}}
 setTimeout(steal,80);
}
/* Tab from the search box goes to the first result with a clear outline, Tab again walks the
   results, and Tab after the last one comes back to the search box ready to type. Enter is
   untouched: it still adds through the POS's own add and puts the cursor on the quantity. */
/* which element held the focus just before the current one. the keyboard file steps Tab
   itself and this file only sees the step after it has already happened, so the previous
   element is the only way to tell a wrap from a first step. */
var fseq=[];
try{document.addEventListener('focusin',function(ev){try{fseq.push(ev.target);if(fseq.length>4)fseq.shift();}catch(e){}},true);}catch(e){}
var FOCUSCLS='posx-kb-focus';
function ensureFocusCss(){
 try{
  if(document.getElementById('posxKbCss'))return;
  var s=document.createElement('style');s.id='posxKbCss';
  s.textContent='.'+FOCUSCLS+'{outline:2px solid #317faf !important;outline-offset:-2px;box-shadow:inset 0 0 0 2px #dbe9f4 !important}'
   +'.product-list article:focus:not(.'+FOCUSCLS+'),.product-list article:focus-visible:not(.'+FOCUSCLS+'){outline:none !important;box-shadow:none !important}';
  (document.head||document.documentElement).appendChild(s);
 }catch(e){}
}
function themeRow(el){
 try{return !!(el&&el.closest&&el.closest('.sh_product_list, .sh_product_list_main, .product_list'));}catch(e){return false;}
}
function results(){
 try{
  /* 2.14.120: a result row is found by its data-product-id, which is how the till's own click
     path finds it, and by article.product for the card view. the theme also draws a list view
     inside .product_list, and its rows are not that shape on every config, so any element
     carrying the product id counts as one row here. */
  var all=document.querySelectorAll('article.product, [data-product-id]'),out=[],any=[];
  for(var i=0;i<all.length;i++){any.push(all[i]);if(all[i].offsetParent!==null)out.push(all[i]);}
  /* 2.14.115: a list the browser will not report as displayed is still the list. when the
     displayed test finds nothing, the rows themselves are used, so a rendering quirk can never
     make the walk see an empty list and do nothing. */
  var src=out.length?out:any;
  /* 2.14.131: the theme draws the same product twice on the searched screen, a card and a table
     row, so the walk stepped card, card, row, row and jumped backwards from the second card to
     the first row. one product is one step now: the first element carrying the id keeps its
     place in the list, and the theme's own list row takes that place when the page draws one,
     because that row is the line the cashier is reading. the product id is the same on both and
     Enter adds by that id, so the marked element only decides where the mark is drawn. */
  var seen={},list=[];
  for(var j=0;j<src.length;j++){
   var el=src[j],pid=el.getAttribute&&el.getAttribute('data-product-id');
   if(!pid){list.push(el);continue;}
   if(!(pid in seen)){seen[pid]=list.length;list.push(el);}
   else if(themeRow(el)&&!themeRow(list[seen[pid]]))list[seen[pid]]=el;
  }
  return list;
 }catch(e){return [];}
}
/* the mark comes off every result row, not only the rows on view: a row the visibility test
   skips keeps the class otherwise, and its edge stays painted on the screen after the frame has
   already moved to another row. one mark at a time, and never a second one left behind. */
function clearMarks(){
 if(!window.__posxMarkOn)return;
 try{
  var all=document.querySelectorAll('article.product, [data-product-id]');
  for(var i=0;i<all.length;i++){all[i].classList.remove(FOCUSCLS);
  try{
   var rest=[all[i]],rcells=all[i].querySelectorAll('[data-posx-bg]'),ri;
   for(ri=0;ri<rcells.length;ri++)rest.push(rcells[ri]);
   for(ri=0;ri<rest.length;ri++){
    var re=rest[ri],rs=re.getAttribute('data-posx-bg');
    if(rs===null)continue;
    var rp=rs.split('|'),rv=rp[0]||'',rr=rp[1]||'';
    try{ if(rv==='')re.style.removeProperty('background-color'); else re.style.setProperty('background-color',rv,rr); }catch(e5){}
    try{re.removeAttribute('data-posx-bg');}catch(e5){}
   }
  }catch(e){}try{all[i].removeAttribute('tabindex');}catch(e){}}
 }catch(e){}
}
/* the row the walk is standing on stays on the screen. the list it lives in is scrolled just
   enough to keep it inside, with a few rows of company under it, and nothing moves at all when
   the row is already in view. the same helper is used on every list this till walks: the cashier
   list, the customers, the search results and the orders on the refund screen. */
function keepVisible(el){
 if(!window.__posxMarkOn)return false;
 try{
  if(!el||!el.getBoundingClientRect)return false;
  var r=el.getBoundingClientRect();
  if(!r.height&&!r.width)return false;
  var n=el.parentElement,moved=false;
  while(n&&n.nodeType===1&&n!==document.body&&n!==document.documentElement){
   var st=null;
   try{st=window.getComputedStyle(n);}catch(e){st=null;}
   var ov=st?String(st.overflowY||''):'';
   var scrolls=(ov==='auto'||ov==='scroll'||ov==='overlay')&&(n.scrollHeight>n.clientHeight+1);
   if(scrolls){
    var cr=n.getBoundingClientRect(),pad=Math.max(24,Math.round(cr.height*0.25));
    if(r.bottom>cr.bottom-pad){n.scrollTop=n.scrollTop+(r.bottom-cr.bottom)+pad;}
    else if(r.top<cr.top+pad){n.scrollTop=n.scrollTop-(cr.top-r.top)-pad;}
    moved=true;
    break;
   }
   n=n.parentElement;
  }
  if(!moved){try{el.scrollIntoView({block:'nearest',inline:'nearest'});}catch(e){try{el.scrollIntoView(false);}catch(e2){}}}
  return true;
 }catch(e){}
 return false;
}
function markResult(el){
 /* 2.14.200: the marking layer is off. he asked for no colours and no selection of ours on the
    list; the allocation logic is untouched. switch on with window.__posxMarkOn=true. */
 if(!window.__posxMarkOn)return el;
 try{
  var prev=document.activeElement;
  clearMarks();
  if(!el)return;
  /* 2.14.103: the row the walk stands on is remembered by its product id, so the left arrow from
     the cart and a filter switch both come back to it instead of the top of the list. */
  try{noteRow(el);}catch(e){}
  try{var cl=document.querySelectorAll('.orderline.posx-kb-cart');for(var ci=0;ci<cl.length;ci++){try{cl[ci].classList.remove('posx-kb-cart');}catch(e2){}}}catch(e){}
  ensureFocusCss();
  el.classList.add(FOCUSCLS);
  /* 2.14.180: the filtered lists write an inline !important grey on every cell, which beats our
     stylesheet fill, so the fill goes inline here and is restored by clearMarks. */
  try{
   var paint=[el],pcells=el.querySelectorAll('td'),pi;
   for(pi=0;pi<pcells.length;pi++)paint.push(pcells[pi]);
   for(pi=0;pi<paint.length;pi++){
    var pe=paint[pi];
    if(pe.getAttribute('data-posx-bg')===null){
     pe.setAttribute('data-posx-bg',(pe.style.getPropertyValue('background-color')||'')+'|'+(pe.style.getPropertyPriority('background-color')||''));
    }
    try{pe.style.setProperty('background-color','rgb(217,234,246)','important');}catch(e4){}
   }
  }catch(e){}
  el.setAttribute('tabindex','-1');
  el.focus();
  keepVisible(el);
  /* the row that was walked off lets go of the cursor as well, so the browser's own ring cannot
     stay on it once the frame is on the new row */
  if(prev&&prev!==el&&prev.closest&&prev.closest('article.product, [data-product-id]')&&prev.blur){
   try{prev.blur();}catch(e){}
  }
 }catch(e){}
}
/* leaving the list leaves no mark behind: any focus that lands outside the result rows clears it. */
try{document.addEventListener('focusin',function(ev){
 try{
  var t=ev.target;
  if(t&&t.closest&&t.closest('article.product, [data-product-id]'))return;
  clearMarks();
 }catch(e){}
},true);}catch(e){}
/* the cursor goes back to the search box only when there is nothing to walk, and it never selects
   what is typed: the caret sits at the end, so the next keystroke adds to the search instead of
   replacing it and Tab can go down to the results. */
/* 2.14.104: coming back to the search box on Tab puts the cursor there with the text already
   typed selected, so the next keystroke replaces it and the next item is typed straight away. the
   text is never thrown away here: a click in the box drops the selection and the search he had is
   still there to keep. */
var selWant=0;
function selectSearchText(){
 try{
  var s=siTab();
  if(!s)return false;
  try{s.focus();}catch(e){}
  var n=String(s.value||'').length;
  try{s.setSelectionRange(0,n);}catch(e){}
  try{if(n&&s.select)s.select();}catch(e){}
  /* 2.14.133: the till's own search box puts the caret at the end the moment it takes the focus,
     so the selection was gone before the cashier could type over it. the selection is asked for
     again for a moment while the focus hold runs, and the first keystroke or click in the box
     ends it, so nothing ever selects what he is typing. */
  selWant=Date.now()+900;
  (function reselect(){
   if(Date.now()>selWant)return;
   try{
    var t=si();
    if(t&&document.activeElement===t){
     var len=String(t.value||'').length;
     if(t.selectionStart!==0||t.selectionEnd!==len)t.setSelectionRange(0,len);
    }
   }catch(e){}
   setTimeout(reselect,60);
  })();
  return true;
 }catch(e){return false;}
}
try{document.addEventListener('keydown',function(ev){
 try{
  var t=ev.target;
  if(!(t&&t.closest&&t.closest('.pos-search-bar')))return;
  if(ev.key==='Tab')return;
  selWant=0;
 }catch(e){}
},true);}catch(e){}
try{document.addEventListener('mousedown',function(ev){
 try{if(ev.target&&ev.target.closest&&ev.target.closest('.pos-search-bar'))selWant=0;}catch(e){}
},true);}catch(e){}
function focusSearchNoSelect(){
 var s=si();
 if(!s)return false;
 try{
  s.focus();
  var n=(s.value||'').length;
  try{s.setSelectionRange(n,n);}catch(e){}
 }catch(e){return false;}
 return true;
}
/* the POS puts its own focus back on the page right after a Tab that this file took, so a
   single focus() on the search box is undone before the cashier can type. this holds the box
   for a moment: it asks for the caret again every 70ms until the box has it, and it never
   touches what is typed. */
var holdSearchUntil=0;
function grabSearch(){
 if(Date.now()>holdSearchUntil)return;
 try{
  var s=siTab();
  if(s&&document.activeElement!==s){
   s.focus();
   var n=(s.value||'').length;
   try{s.setSelectionRange(n,n);}catch(e){}
  }
 }catch(e){}
 setTimeout(grabSearch,70);
}
function focusSearchHold(ms){
 holdSearchUntil=Date.now()+(ms||800);
 stealUntil=0;
 try{var s=siTab();if(s){s.focus();}}catch(e){}
 setTimeout(grabSearch,60);
 return true;
}

function backToSearch(){
 markResult(null);
 return focusSearchNoSelect();
}

/* --- order history: P pays the next unpaid order -------------------------------------
   the history screen (sh_pos_order_list) draws a Pay icon on every order whose state is
   'draft', and clicking that icon is what loads the order and opens the payment screen with
   its amount. P does the same thing: it clicks that same icon on the next unpaid order, and
   each press moves on to the following one. the unpaid orders are taken oldest first by their
   own date, because the table itself is not sorted by date. nothing about payment is
   re-implemented here: the POS's own click does the work. */
var payTurn=0,payTurnSig='';
function histScreen(){
 try{return document.querySelector('.sh_order_screen');}catch(e){return null;}
}
function unpaidRows(){
 var out=[];
 try{
  var rows=document.querySelectorAll('.sh_order_screen tr.sh_order_line');
  for(var i=0;i<rows.length;i++){
   var ic=rows[i].querySelector('i.pay_order');
   /* the pay icon is drawn only for an order in state 'draft' when payment is allowed, so its
      presence is the screen's own answer to "is this order still unpaid". */
   if(!ic)continue;
   var id=rows[i].getAttribute('data-order-id');
   var o=null;
   try{
    var pos=curPos||findPos();
    o=(pos&&pos.db)?((pos.db.order_by_id&&pos.db.order_by_id[id])||(pos.db.order_by_uid&&pos.db.order_by_uid[id])):null;
   }catch(e){o=null;}
   var d=(o&&(o.date_order||o.creation_date))||'';
   out.push({icon:ic,key:String(d)+'|'+String(id||'')});
  }
 }catch(e){}
 out.sort(function(a,b){return a.key<b.key?-1:(a.key>b.key?1:0);});
 return out;
}
function payNext(){
 var rows=unpaidRows();
 if(!rows.length)return false;
 var sig=rows.map(function(r){return r.key;}).join(',');
 /* a different set of unpaid orders is a new turn: the count starts from the oldest again. */
 if(sig!==payTurnSig){payTurnSig=sig;payTurn=0;}
 if(payTurn>=rows.length)payTurn=0;
 var target=rows[payTurn];
 payTurn++;
 try{target.icon.click();return true;}catch(e){return false;}
}

/* a tap on a search result: the POS adds the item, then its own search box takes the
   keyboard back. the hold starts only when the tap actually put a line on the cart, so a
   tap the stock guard refused changes nothing about where the typing goes. */
window.addEventListener('click',function(ev){
 try{
  var t=ev.target;
  if(!t||!t.closest)return;
  if(!t.closest('article.product, [data-product-id]'))return;
  var pos=curPos||findPos();
  var n0=-1;
  try{n0=pos.get_order().get_orderlines().length;}catch(e){n0=-1;}
  setTimeout(function(){
   try{
    var n=-1;
    try{n=pos.get_order().get_orderlines().length;}catch(e){n=-1;}
    if(n0>=0&&n<=n0)return;
    holdQty(900);
   }catch(e){}
  },60);
 }catch(e){}
},true);

/* 2.17.3: the box has text, so the digit is the cashier searching, not a quantity. the till's own
   numpad takes number keys while a line is selected, which used to eat that digit. this runs in
   the capture phase, puts the character in the box itself and stops the event there, so the box
   always gets it. an empty box is left alone: that is the quantity path below. */
try{
 window.addEventListener('keydown',function(ev){
  try{
   var key=ev.key;
   if(!key||key.length!==1||key<'0'||key>'9')return;
   var t=ev.target;
   if(!t||t.tagName!=='INPUT')return;
   if(!/\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a/.test(String(t.placeholder||'')))return;
   var v=String(t.value||'');
   /* 2.17.4: a digit never disappears. it becomes the quantity only when the box is empty and the
      cart has a line for it; in every other state the box gets it, typed here so no other handler
      can swallow it. */
   if(v===''){
    var take=false;
    try{
     var pq2=curPos||findPos();
     var ol2=(pq2&&pq2.get_order&&pq2.get_order().get_orderlines)?pq2.get_order().get_orderlines():[];
     var sel2=null;try{sel2=pq2.get_order().get_selected_orderline();}catch(e7){sel2=null;}
     var ae2=document.activeElement;
     var inCart2=!!(ae2&&ae2.closest&&(ae2.closest('.orderline')||ae2.closest('.order-container')));
     var onNow=false;try{onNow=on();}catch(e6){onNow=false;}
     take=!!(onNow&&ol2.length>0&&(sel2||inCart2));
    }catch(e5){take=false;}
    /* the cursor is on a line: the digit is that line's quantity, and the handler below owns it.
       otherwise the box gets the digit here. */
    if(take)return;
   }
   var a=(typeof t.selectionStart==='number')?t.selectionStart:v.length;
   var b=(typeof t.selectionEnd==='number')?t.selectionEnd:a;
   var nv=v.slice(0,a)+key+v.slice(b);
   try{var setV2=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setV2.call(t,nv);}catch(e2){t.value=nv;}
   try{t.setSelectionRange(a+1,a+1);}catch(e3){}
   try{t.dispatchEvent(new Event('input',{bubbles:true}));}catch(e4){}
   ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
  }catch(e){}
 },true);
}catch(e){}

window.addEventListener('keydown',function(ev){
 try{
  var k=ev.key;
  /* the cashier is typing in the search box himself: the hold is over, search keeps the keys. */
  try{var st=ev.target;if(st&&st.closest&&st.closest('.pos-search-bar')){stealUntil=0;justAdded=0;}}catch(e){}
  if(k.length===1&&k>='0'&&k<='9'){
   if(!on())return;
   var dt=ev.target;
   var inField=!!(dt&&(dt.tagName==='INPUT'||dt.tagName==='TEXTAREA'||dt.isContentEditable));
   /* 2.17.1: the cart cursor decides. when it stands on a line and the product search box is
      empty, a typed digit belongs to that line even though the search box holds the focus, which
      is what keep.js does to it. a burst is never split: the digits are held in the same buffer
      the scan path already uses, and Enter decides between a number and a barcode. */
   var takeForQty=inField;
   if(inField){
    takeForQty=false;
    try{
     var dt2=ev.target;
     var isSearch=!!(dt2&&/\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a/.test(String(dt2.placeholder||'')));
     var isEmpty=String(dt2&&dt2.value||'')==='';
     var hasCursor=!!(cursorRow&&cursorRow.isConnected&&((cursorRow.closest&&cursorRow.closest('.orderline'))||(cursorRow.classList&&cursorRow.classList.contains('order-container'))));
     var cartLines=0;
     try{var pT=curPos||findPos();cartLines=(pT&&pT.get_order&&pT.get_order().get_orderlines)?pT.get_order().get_orderlines().length:0;}catch(e){cartLines=0;}
     var selNow=null;
     try{var pS=curPos||findPos();selNow=(pS&&pS.get_order&&pS.get_order().get_selected_orderline)?pS.get_order().get_selected_orderline():null;}catch(e){selNow=null;}
     /* 2.17.2: keep.js parks the focus on the cart and the till drops its own selection when the
        search box takes the focus, so the cart having a line at all is what "the cursor is on a
        line" means here. the box must be empty: text in it is the cashier searching. */
     if(isSearch&&isEmpty&&cartLines>0&&(hasCursor||!!selNow))takeForQty=true;
    }catch(e){ takeForQty=false; }
   }
   if(!inField||takeForQty){
    var pos=curPos||findPos();
    var sel=null;
    try{ sel=(pos&&pos.get_order&&pos.get_order().get_selected_orderline)?pos.get_order().get_selected_orderline():null; }catch(e){ sel=null; }
    /* the line the cursor stands on is the line the number belongs to. keep.js parks the focus
       on the cart container itself, which is not inside any row, so the container counts as
       "in the cart": the till's own selection is used if it has one, else the line that was
       just added. */
    if(pos){
     try{
      var lnC=null;
      if(cursorRow&&cursorRow.isConnected){
       var prw=cartPair();
       for(var ri=0;ri<prw.length;ri++){ if(prw[ri]&&prw[ri].el===cursorRow){ lnC=prw[ri].ln||null; break; } }
      }
      if(!lnC){
       var ae2=document.activeElement;
       var rowEl2=(ae2&&ae2.closest)?ae2.closest('.orderline'):null;
       if(rowEl2){
        var pr2=cartPair();
        for(var r2=0;r2<pr2.length;r2++){ if(pr2[r2]&&pr2[r2].el===rowEl2){ lnC=pr2[r2].ln||null; break; } }
       }else{
        var inCart=!!(ae2&&((ae2.classList&&ae2.classList.contains('order-container'))||(ae2.closest&&ae2.closest('.order-container'))));
        if(inCart&&!sel){
         var ol=pos.get_order().get_orderlines?pos.get_order().get_orderlines():[];
         lnC=ol.length?ol[ol.length-1]:null;
        }
       }
      }
      if(lnC&&lnC!==sel){
       try{ if(pos.get_order().select_orderline)pos.get_order().select_orderline(lnC); }catch(e){}
       sel=lnC;
      }
     }catch(e){}
    }
    /* 2.17.2: the search box holds the focus but the cart cursor still names the line, so the line
       is resolved the same way here as it is with the focus on the cart. */
    if(takeForQty&&!sel){
     try{
      var olF=(pos&&pos.get_order&&pos.get_order().get_orderlines)?pos.get_order().get_orderlines():[];
      if(olF.length){ sel=olF[olF.length-1]; try{ if(pos.get_order().select_orderline)pos.get_order().select_orderline(sel); }catch(e){} }
     }catch(e){}
    }
    /* 2.16.6: a line selected from the keyboard leaves the till's numpad on another mode, and the
       mouse click is what used to put it on the quantity. the same call the click path makes is
       made here, on the first digit, so the number lands on the line without a mouse. */
    if(sel&&pos.numpadMode!=='quantity'){ try{ qtyMode(); }catch(e){} }
    noteDigit(k);digitKey(k);
    if(pos&&(sel||takeForQty)){
     ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
    }
   }
   return;
  }
  /* P is matched by its physical key code, never by the letter: on an Arabic layout the same
     key types a different character, and the key the cashier presses is still P. */
  if(ev.code==='KeyP'){
   var pt=ev.target;
   var pIn=!!(pt&&(pt.tagName==='INPUT'||pt.tagName==='TEXTAREA'||pt.isContentEditable));
   if(!pIn&&!ev.ctrlKey&&!ev.altKey&&!ev.metaKey&&histScreen()){
    if(payNext()){
     ev.preventDefault();
     ev.stopPropagation();
     try{ev.stopImmediatePropagation();}catch(e){}
    }
   }
   return;
  }
  if(k==='Enter'){
   var dte=ev.target;
   var inFe=!!(dte&&(dte.tagName==='INPUT'||dte.tagName==='TEXTAREA'||dte.isContentEditable));
   /* another handler has already acted on this Enter: the POS's own barcode reader, or the
      row click that puts the item in the cart. acting on it a second time is how one scan
      became two cart lines, so this file keeps its hands off an Enter someone else took. */
   /* 2.17.5: the till took this Enter before this file saw it, but the digits it belongs to are
      ours. a scan-shaped buffer still goes into the product box and to the reader, so a scan
      never vanishes. */
   if(ev.defaultPrevented){
    if(seqBuf&&Date.now()-seqLast<1500&&scanShaped()){
     var codeP=seqBuf;seqBuf='';
     try{
      var bxp=productBox();
      if(bxp&&String(bxp.value||'')===''){
       var setVP=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
       setVP.call(bxp,codeP);
       bxp.dispatchEvent(new Event('input',{bubbles:true}));
      }
     }catch(e){}
     scanOnce(codeP);
    }else{seqBuf='';}
    return;
   }
   /* 2.17.2: the same decision is made when the digits landed with the focus in the search box:
      an empty box plus a cart cursor on a line means those digits were a number or a scan, never
      a search. */
   var qtyCtx=false;
   if(inFe&&seqBuf){
    try{
     var dq=ev.target;
     var isSq=!!(dq&&/\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a/.test(String(dq.placeholder||'')));
     var isEq=String(dq&&dq.value||'')==='';
     var hcQ=!!(cursorRow&&cursorRow.isConnected&&((cursorRow.closest&&cursorRow.closest('.orderline'))||(cursorRow.classList&&cursorRow.classList.contains('order-container'))));
     var cnQ=0; try{ var pq=curPos||findPos(); cnQ=(pq&&pq.get_order&&pq.get_order().get_orderlines)?pq.get_order().get_orderlines().length:0; }catch(e){ cnQ=0; }
     var selQ=null; try{ var psq=curPos||findPos(); selQ=(psq&&psq.get_order&&psq.get_order().get_selected_orderline)?psq.get_order().get_selected_orderline():null; }catch(e){ selQ=null; }
     if(isSq&&isEq&&cnQ>0&&(hcQ||!!selQ))qtyCtx=true;
    }catch(e){ qtyCtx=false; }
   }
   if((!inFe||qtyCtx)&&seqBuf&&Date.now()-seqLast<1500){
    if(scanShaped()){
     var code=seqBuf;seqBuf='';
     ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
     /* 2.17.1: a burst was held back instead of being typed into the empty search box, so the
        code is put in the box here, as a scanner would have left it, before it is passed on. */
     try{
      var bx=productBox();
      if(bx&&String(bx.value||'')===''){
       var setV=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
       setV.call(bx,code);
       bx.dispatchEvent(new Event('input',{bubbles:true}));
      }
     }catch(e){}
     scanOnce(code);
     return;
    }else if(applyTypedQty()){
     ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
     return;
    }
   }
   seqBuf='';
   if(addFocused()){
    ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
    justAdded=Date.now();
    stealUntil=Date.now()+900;
    setTimeout(function(){holdQty(900);},60);
    /* 2.14.103: the cursor crosses to the cart on its own, onto the line that was just added. */
    try{focusCartAfterAdd();}catch(e){}
    return;
   }
   /* 2.14.131: with no result row marked there is nothing for Enter to put in the cart, and this
      file now leaves the key alone. it used to hand the focus to the numpad's quantity button
      here, and a barcode scanner ends every scan with Enter, so the cashier's cursor left the
      search box on every scan and the arrows then went nowhere. nothing marked means nothing
      happens: the cursor stays in the box he was typing in. */
  }/* the Tab order is handled in its own capture listener below. */
 }catch(e){}
},true);

var ticks=0;
var lastCount=0;
/* 2.16.7: a cart line at zero is never wanted. the till can leave one behind when a lot-tracked
   product is added and its lot is not on the line yet, and that row is what made the total read a
   step behind the quantity. the line gets the one unit a tap always gives, or goes when the
   product holds nothing at all. only lines that have been in the cart for a moment are touched,
   and never while this file itself is writing. */
var ZEROSEEN={};
function zeroLineGuard(pos){
 try{
  if(busy||restoring||restoreDepth>0||!on())return;
  var o=(pos&&pos.get_order)?pos.get_order():null;
  if(!o)return;
  var ls=o.get_orderlines()||[];
  var now=Date.now();
  for(var i=0;i<ls.length;i++){
   var l=ls[i],q=-1;
   try{q=l.get_quantity();}catch(e){continue;}
   if(q!==0)continue;
   var k=null;try{k=String(l.cid||l.id||'');}catch(e){k=null;}
   if(!k)continue;
   if(!ZEROSEEN[k]){ZEROSEEN[k]=now;continue;}
   if(now-ZEROSEEN[k]<700)continue;
   var p=null;try{p=l.product;}catch(e){p=null;}
   if(!p)continue;
   busy=true;
   try{
    if(stockAll(p)>0){ l.set_quantity(1,'keep price'); }
    else { o.remove_orderline(l); }
   }catch(e){}
   busy=false;
   delete ZEROSEEN[k];
  }
 }catch(e){}
}
function tick(){
 try{
  if(!on())return;
  try{
   var cut=Date.now()-15000;
   RENDERS.w=RENDERS.w.filter(function(x){return x>=cut;});
   RENDERS.c=RENDERS.c.filter(function(x){return x>=cut;});
  }catch(e){}
  var pos=findPos();
  if(!pos)return;
  curPos=pos;
  zeroLineGuard(pos);
  /* 2.14.138: when an older copy is already running it has the model patched. this copy leaves
     the cart, the lots and the order alone and only owns the keyboard, so nothing is patched
     twice and a lot is never written by two copies. */
  if(SUPERSEDED)return;
  if(ticks++<3||ticks%25===0)autoAdd(pos);
  patchBypass(pos);
  patchGetOrder(pos);
  paintSel();
  /* the restore flag lives while the history screen is open and goes off with it. */
  if(restoring){if(histScreen()){restoringUntil=Date.now()+12000;}else{restoring=false;}}
  if(restoring&&Date.now()>restoringUntil)restoring=false;
  var order=null;
  try{pos.__posxNoMake=1;order=pos.get_order&&pos.get_order();}catch(e){order=null;}
  finally{try{pos.__posxNoMake=0;}catch(e){}}
  try{patchOrder(order);}catch(e){}
  if(!order)return;
  var ls=order.get_orderlines();
  if(!ls.length)return;
  patch(ls[0]);
  var seen={};
  for(var i=0;i<ls.length;i++){
   var ln=ls[i];
   if(ln.__posxGid){if(seen[ln.__posxGid])continue;seen[ln.__posxGid]=1;}
   try{handle(ln,ln.get_quantity());}catch(e){}
  }
  decorate(order);
  syncIcons(order);
  /* a new line was just added (by Enter, a click, or the lot dialog): put the typing
     on that line's quantity straight away, the way the cashier expects. */
  if(ls.length>lastCount){
   lastCount=ls.length;
   /* the add is recorded here, whoever made it: the POS's own Enter, a click on the result,
      or this file. the Enter path below only sees the keys it was allowed to act on, and the
      POS takes its own Enter before that, so this is the one place that always knows a line
      just landed. */
   justAdded=Date.now();
   holdQty();
  }
  else if(ls.length<lastCount){lastCount=ls.length;}
 }catch(e){}
}


/* the red note for a quantity above stock. calm, plain, and it goes away on its own. */
var WARNID='posxWarn';
function warnOver(avail){
 try{
  var el=document.getElementById(WARNID);
  if(!el){
   el=document.createElement('div');
   el.id=WARNID;
   el.setAttribute('dir','rtl');
   el.style.cssText='position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:99999;background:#b3261e;color:#fff;font:600 15px/1.6 system-ui,-apple-system,Segoe UI,sans-serif;padding:10px 18px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.25);pointer-events:none;max-width:80vw;text-align:center;';
   (document.body||document.documentElement).appendChild(el);
  }
  el.textContent='\u0627\u0644\u0643\u0645\u064a\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0645\u062e\u0632\u0648\u0646 \u0627\u0644\u0645\u062a\u0627\u062d'+(avail?' ('+avail+')':'');
  el.style.display='block';
  clearTimeout(el.__posxT);
  el.__posxT=setTimeout(function(){try{el.style.display='none';}catch(e){}},1500);
 }catch(e){}
}

/* a product with nothing to sell: one note, one moment. it is raised only when the cashier picks
   a product on the sale screen whose stock is zero or less, it stays until he picks another
   product or leaves the screen, and no other path in this file raises it. */
var NOSTOCKPID=null,NOSTOCKWATCH=0;
function prodScreenUp(){
 try{
  if(document.querySelector('.ticket-screen')||document.querySelector('.payment-screen')||document.querySelector('.sh_order_screen'))return false;
  var s=document.querySelector('.product-screen');
  if(s&&s.classList&&s.classList.contains('oe_hidden'))return false;
  return true;
 }catch(e){return false;}
}
function noStockEl(){
 try{
  var el=document.getElementById(WARNID);
  if(el)return el;
  el=document.createElement('div');
  el.id=WARNID;
  el.setAttribute('dir','rtl');
  el.style.cssText='position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:99999;background:#b3261e;color:#fff;font:600 15px/1.6 system-ui,-apple-system,Segoe UI,sans-serif;padding:10px 18px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.25);pointer-events:none;max-width:80vw;text-align:center;display:none;';
  (document.body||document.documentElement).appendChild(el);
  return el;
 }catch(e){return null;}
}
function hideNoStock(){
 try{
  var el=document.getElementById(WARNID);
  if(el)el.style.display='none';
  NOSTOCKPID=null;
  if(NOSTOCKWATCH){clearInterval(NOSTOCKWATCH);NOSTOCKWATCH=0;}
 }catch(e){}
}
function warnNoStock(pid){
 try{
  var el=noStockEl();
  if(!el)return;
  el.textContent='\u0644\u0627 \u064a\u0648\u062c\u062f \u0645\u062e\u0632\u0648\u0646 \u0645\u062a\u0627\u062d \u0644\u0647\u0630\u0627 \u0627\u0644\u0635\u0646\u0641';
  el.style.display='block';
  NOSTOCKPID=(pid===undefined||pid===null)?null:pid;
  clearTimeout(el.__posxT);
  el.__posxT=setTimeout(function(){hideNoStock();},3000);
  /* leaving the sale screen takes it away, even when the way out was not a click */
  if(!NOSTOCKWATCH)NOSTOCKWATCH=setInterval(function(){if(!prodScreenUp())hideNoStock();},800);
 }catch(e){}
}

/* 2.14.142: Tab is taken at capture and the browser's own tabbing is refused outright, before
   anything of the till's can run, so no handler of theirs can move the focus between the rows.
   after that: if the caret is not in the search box it goes there; if it is already there
   nothing happens at all - the caret stays where it was and whatever text is in the box stays. */
/* 2.14.145: taking the key and refusing the browser's tabbing was not enough. his own till keeps
   its own highlighted row in the results list, and that row moved on Tab while the caret stayed
   in the box - so the key was still reaching a handler of theirs. the key is now stopped dead at
   both capture points above anything of theirs: window first, then document, and at release too.
   the event is marked so the second point does not run the body twice. */
function posxTabTake(ev){
 try{
  if(ev.key!=='Tab'||ev.shiftKey||ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(ev.__posxTabTaken)return;
  try{ev.__posxTabTaken=1;}catch(e){}
  ev.preventDefault();
  ev.stopPropagation();
  try{ev.stopImmediatePropagation();}catch(e){}
  probeSeen='\u0646\u0639\u0645';
  var s=siTab();
  if(!s){ probeFocus='\u0644\u0627 \u064a\u0648\u062c\u062f \u0645\u0631\u0628\u0639 \u0628\u062d\u062b'; probeDraw(); return; }
  if(document.activeElement===s){ probeFocus='\u0645\u0631\u0628\u0639 \u0627\u0644\u0628\u062d\u062b'; probeDraw(); return; }
  stealUntil=0;
  var gf=window.__posxFocusSearch;
  if(!(gf&&gf()))focusSearchHold(800);
  probeFocus='\u0645\u0631\u0628\u0639 \u0627\u0644\u0628\u062d\u062b'; probeDraw();
 }catch(e){}
}
/* 2.14.165: the net below used to take the focus back whenever it landed on a product row, no
   matter which key had put it there. the till moves its own highlight with the arrow keys and
   focuses the row as it goes, so the net fought his arrows. the page now remembers the last key
   it saw, and the net only acts when that key was Tab - the one key whose focus move it exists
   to undo. this recorder is registered first so it sees every key, including the Tab that our
   own handler stops. */
var lastKeyName='', lastKeyTs=0;
window.addEventListener('keydown',function(ev){ try{ lastKeyName=String(ev.key||''); lastKeyTs=Date.now(); }catch(e){} },true);
window.addEventListener('keydown',function(ev){ posxTabTake(ev); },true);
document.addEventListener('keydown',function(ev){ posxTabTake(ev); },true);

/* 2.14.141: the till answers Tab itself. its handler can run before ours (or swallow the key
   outright), and the browser then moves the focus onto the next product row - the walk he sees.
   so the key is no longer the only place this is caught: whenever a Tab lands the focus on a
   result row, the box takes it back. only a Tab does this, never our own arrow navigation,
   never a click, never a cart line, never a field inside a popup. */
var arrowNavUntil=0,pointerTs=0;
document.addEventListener('mousedown',function(){pointerTs=Date.now();},true);
document.addEventListener('touchstart',function(){pointerTs=Date.now();},true);
document.addEventListener('focusin',function(ev){
 try{
  /* our own arrows move the focus on purpose, and a press of the mouse or a finger is his own
     choice; neither is touched here */
  if(Date.now()<arrowNavUntil)return;
  if(Date.now()-pointerTs<600)return;
  /* 2.14.165: only a Tab may move the focus back to the box */
  if(lastKeyName!=='Tab'||Date.now()-lastKeyTs>900)return;
  var t=ev.target;
  if(!t||!t.closest)return;
  if(t===document.body||t===document.documentElement)return;
  if(t.closest('.order-container')||t.closest('.orderline'))return;
  if(t.closest('.popup')||t.closest('.modal-dialog')||t.closest('.modal'))return;
  var row=t.closest('article.product,[data-product-id]');
  if(!row)return;
  var s=siTab();
  if(!s)return;
  focusSearchHold(600);
  selectSearchText();
 }catch(e){}
},true);

/* 2.14.144: one small line of plain text on the page, temporary, answering one question on his
   own screen: which key the page last saw, whether our handler ran for it, and what has the focus
   now. it takes no key, sits out of the way in the corner, and comes out once Tab is settled. */
var probeKey='', probeSeen='', probeFocus='';
function probeEl(){
 try{
  return null;var el=document.getElementById('posxProbe');
  if(!el){
   el=document.createElement('div');
   el.id='posxProbe';
   el.style.cssText='position:fixed;left:6px;bottom:4px;z-index:99999;font:11px/1.3 monospace;'+
    'color:#444;background:rgba(255,255,255,.78);padding:2px 6px;border-radius:3px;'+
    'pointer-events:none;direction:rtl;max-width:60vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
   (document.body||document.documentElement).appendChild(el);
  }
  return el;
 }catch(e){ return null; }
}
function probeName(t){
 try{
  if(!t)return '\u0644\u0627 \u0634\u064a\u0621';
  var s=siTab();
  if(t===s)return '\u0645\u0631\u0628\u0639 \u0627\u0644\u0628\u062d\u062b';
  if(t.closest&&t.closest('article.product,[data-product-id]'))return '\u0635\u0641 \u0645\u0646\u062a\u062c';
  if(t.closest&&t.closest('.orderline,.order-container'))return '\u0633\u0637\u0631 \u0633\u0644\u0629';
  if(t===document.body||t===document.documentElement)return '\u0627\u0644\u0635\u0641\u062d\u0629';
  if(t.tagName==='INPUT'||t.tagName==='TEXTAREA')return '\u062d\u0642\u0644';
  if(t.tagName==='BUTTON'||(t.closest&&t.closest('button')))return '\u0632\u0631';
  return t.tagName?String(t.tagName).toLowerCase():'\u061f';
 }catch(e){ return '\u061f'; }
}
function probeDraw(){
 try{
  var el=probeEl(); if(!el)return;
  el.textContent='\u0622\u062e\u0631 \u0645\u0641\u062a\u0627\u062d: '+(probeKey||'\u2014')+' \u00b7 \u0645\u0639\u0627\u0644\u062c\u0646\u0627: '+(probeSeen||'\u2014')+' \u00b7 \u0627\u0644\u062a\u0631\u0643\u064a\u0632: '+(probeFocus||probeName(document.activeElement));
 }catch(e){}
}
window.addEventListener('keydown',function(ev){
 try{ probeKey=String(ev.key||''); probeSeen='\u0644\u0627'; probeDraw(); }catch(e){}
},true);
window.addEventListener('keyup',function(ev){
 try{ probeKey=String(ev.key||'')+'(\u0631\u0641\u0639)'; probeDraw(); }catch(e){}
},true);
document.addEventListener('focusin',function(ev){
 try{ probeFocus=probeName(ev.target); probeDraw(); }catch(e){}
},true);

/* 2.14.144: on his till Tab still ends on a product row, which means our keydown never ran there
   (something earlier on the path took the key) or something moved the focus after it. the keyup
   is not taken by that same handler, so Tab is answered there too: whichever listener saw the
   keydown, the release puts the caret back in the search box. text and caret are untouched when
   it is already there. */
window.addEventListener('keyup',function(ev){
 try{
  if(ev.key!=='Tab'||ev.shiftKey||ev.ctrlKey||ev.altKey||ev.metaKey)return;
  /* the release is stopped as well: a handler of theirs that listens for it must not see it */
  try{ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();}catch(e){}
  probeSeen='\u0646\u0639\u0645(\u0631\u0641\u0639)';
  var s=siTab();
  if(!s){ probeDraw(); return; }
  if(document.activeElement===s){ probeFocus='\u0645\u0631\u0628\u0639 \u0627\u0644\u0628\u062d\u062b'; probeDraw(); return; }
  stealUntil=0;
  focusSearchHold(700);
  probeFocus='\u0645\u0631\u0628\u0639 \u0627\u0644\u0628\u062d\u062b'; probeDraw();
 }catch(e){}
},true);

/* 2.14.119: the results panel is rebuilt after a barcode, and the cashier can press Down while it
   is being rebuilt: the list has no rows at that instant, so the key used to be lost. one pending
   Down is remembered, and the next time the list has rows the first row is marked, once. the
   watcher exists only while that pending key is armed, it disconnects itself after the one
   attempt, and it gives up on its own if the rows never come. no timer loop, no repeating retry. */
var downPending=0,listWatch=null;
function listRoot(){
 try{
  var r=results();
  if(r.length&&r[0].parentNode)return r[0].parentNode;
  var s=si();
  var c=s&&s.closest?s.closest('.products-widget-control'):null;
  if(c){var pl=c.querySelector('.product-list');if(pl)return pl;}
  return document.querySelector('.product-list')||document.body;
 }catch(e){ return null; }
}
function disarmListWatch(){
 try{ if(listWatch)listWatch.disconnect(); }catch(e){}
 listWatch=null;
}
function armListWatch(){
 try{
  if(listWatch)return true;
  if(typeof MutationObserver!=='function')return false;
  var root=listRoot();
  if(!root)return false;
  listWatch=new MutationObserver(function(){
   try{
    if(!downPending)return;
    if(Date.now()-downPending>1500){ downPending=0; disarmListWatch(); return; }
    var r=results();
    if(!r.length)return;
    downPending=0;
    disarmListWatch();
    /* the cashier has moved on to another field in the meantime: the pending key is dropped and
       nothing is marked, so the focus is never pulled away from where he put it. */
    var a=document.activeElement,s=si();
    var top=!a||a===document.body||a===document.documentElement||(s&&a===s);
    if(!top)return;
    markResult(r[0]);
    swallowUp=Date.now();
   }catch(e){}
  });
  listWatch.observe(root,{childList:true,subtree:true});
  return true;
 }catch(e){ return false; }
}
/* 2.14.102: the arrows walk the search results the same way Tab does. ArrowDown moves to the
   next result, ArrowUp to the previous one, the same mark follows the row, the same helper keeps
   it on the screen, and Enter adds the marked row through the POS's own add exactly as it does
   today. Tab is untouched: it keeps its own step and its own wrap. the walk stops at the ends of
   the list instead of wrapping, which is how a native list behaves. the arrows are only taken
   from the search box and from the result rows: every other field, a quantity being typed
   included, keeps its own arrows. */

/* 2.14.115: while this file is walking the list, the keyup of that same arrow is swallowed too.
   the till's search bar steps its selected search field on the arrow keyup, and a step there can
   rebuild the list under the row we just marked. a keydown handler cannot stop a keyup, so the
   keyup is taken here for the moment right after we took its keydown. */
var swallowUp=0;


/* 2.14.103: the cart side of the keyboard flow. the list walks with the arrows (2.14.102), the
   right arrow crosses to the cart, the left arrow comes back to the row the cashier left, Enter
   puts the cursor on the line it just added, and Backspace on a cart line takes that line off the
   cart. the search box, a quantity and every other input keep their own arrows and their own
   Backspace: these keys are only taken from the search box, the result rows and the cart lines.
   switch off with data-posx-cartkeys="off" on <html> (or posx-cartkeys in localStorage), the same
   shape as the other extras; off leaves the cart keys exactly as the POS has them. */
var CKATTR='data-posx-cartkeys',CKEY='posx-cartkeys';
function cartKeysOn(){
 try{var a=H.getAttribute(CKATTR);if(a==='off')return false;if(a==='on')return true;}catch(e){}
 try{var v=localStorage.getItem(CKEY);if(v==='off')return false;if(v==='on')return true;}catch(e){}
 return true;
}
var lastListId=null,lastListIdx=-1;
function noteRow(el){
 try{
  if(!el)return;
  var pid=el.getAttribute('data-product-id');
  if(pid)lastListId=pid;
  var r=results(),i=r.indexOf(el);
  if(i>=0)lastListIdx=i;
 }catch(e){}
}
function orderOf(){
 try{var p=curPos||findPos();return p&&p.get_order?p.get_order():null;}catch(e){return null;}
}
function cartPair(){
 try{var o=orderOf();return o?lineEls(o):[];}catch(e){return [];}
}
function popupOpen(){
 try{
  var d=document.querySelectorAll('.modal-dialog,.popup,.popup-selection');
  for(var i=0;i<d.length;i++){
   var el=d[i];
   if(el.classList&&el.classList.contains('oe_hidden'))continue;
   var r=el.getBoundingClientRect?el.getBoundingClientRect():null;
   if(!r||r.width<=0||r.height<=0)continue;
   var cs=null; try{ cs=getComputedStyle(el); }catch(e){}
   if(cs&&(cs.visibility==='hidden'||cs.display==='none'||cs.opacity==='0'))continue;
   return true;
  }
 }catch(e){}
 return false;
}
/* 2.14.141: the drawer he opens from the till's menu (\u0645\u0628\u064a\u0639\u0627\u062a \u0645\u0641\u0642\u0648\u062f\u0629, \u0645\u0644\u0627\u062d\u0638\u0629 \u0627\u0644\u0639\u0645\u064a\u0644, \u0627\u0644\u0627\u0633\u062a\u0631\u062f\u0627\u062f)
   is a .popup, so popupOpen() answered yes while it was on screen and the Tab handler gave the
   key back to the browser, which walked the focus into the product rows - exactly what he saw.
   an overlay only owns Tab when it is a real modal, when the focus is inside it, or when it
   actually covers the search box. a side menu does none of those. */
function overlayBlocksTab(s){
 try{
  var d=document.querySelectorAll('.modal-dialog,.modal,.popup,.popup-selection,.o_dialog');
  var a=document.activeElement;
  var sr=(s&&s.getBoundingClientRect)?s.getBoundingClientRect():null;
  var cx=sr&&sr.width>0?(sr.left+sr.width/2):null, cy=sr&&sr.height>0?(sr.top+sr.height/2):null;
  for(var i=0;i<d.length;i++){
   var el=d[i];
   if(!el)continue;
   if(el.classList&&el.classList.contains('oe_hidden'))continue;
   var r=el.getBoundingClientRect?el.getBoundingClientRect():null;
   if(!r||r.width<=0||r.height<=0)continue;
   var cs=null;try{cs=getComputedStyle(el);}catch(e){}
   if(cs&&(cs.visibility==='hidden'||cs.display==='none'||cs.opacity==='0'))continue;
   if(a&&a!==document.body&&a!==document.documentElement&&el.contains&&el.contains(a))return true;
   var cls=(el.className&&el.className.toString)?el.className.toString():'';
   if(/menu|drawer|side|popup-menu/i.test(cls))continue;
   var txt='';try{txt=el.textContent||'';}catch(e){}
   if(txt.indexOf('\u0645\u0628\u064a\u0639\u0627\u062a \u0645\u0641\u0642\u0648\u062f\u0629')>=0)continue;
   if(el.classList&&el.classList.contains('modal-dialog'))return true;
   if(cx!==null&&cx>=r.left&&cx<=r.right&&cy>=r.top&&cy<=r.bottom)return true;
  }
 }catch(e){}
 return false;
}
function typingEl(el){
 try{return !!(el&&(el.tagName==='INPUT'||el.tagName==='TEXTAREA'||el.tagName==='SELECT'||el.isContentEditable));}catch(e){return false;}
}
function cartCss(){
 try{
  /* 2.14.200: the blue frame on the selected cart line is off - he asked for no frame at all. */
  if(!window.__posxMarkOn)return;
  var rule='.order-container .orderline.selected{outline:2px solid #317faf !important;outline-offset:-2px;}';
  var st=document.getElementById('posxCartCss');
  if(!st){ st=document.createElement('style'); st.id='posxCartCss'; (document.head||document.documentElement).appendChild(st); }
  if(st.textContent!==rule)st.textContent=rule;
 }catch(e){}
}
/* 2.14.134: after a selection the till re-draws the cart lines and the new element replaces the
   one that had the focus, so the focus fell back to the page and the next key found no zone. the
   line the cashier crossed to is asked for again for a moment, and only while nothing is focused,
   so a click in the search box or a result row ends it at once. */
var cartHoldEl=null,cartHoldUntil=0;
function cartHold(el,ms){
 cartHoldEl=el||cartHoldEl;cartHoldUntil=Date.now()+(ms||900);
 (function again(){
  if(Date.now()>cartHoldUntil)return;
  try{
   var a=document.activeElement;
   if(!a||a===document.body||a===document.documentElement){
    var t=cartHoldEl;
    if(t&&!t.isConnected){var p=cartPair();t=p.length?p[p.length-1].el:null;cartHoldEl=t;}
    if(t){try{if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');t.focus({preventScroll:true});}catch(e){try{t.focus();}catch(e2){}}}
   }
  }catch(e){}
  setTimeout(again,70);
 })();
}
/* the product search box, by its placeholder: .pos-search-bar input is the customer box. */
function productBox(){
 try{
  var a=document.querySelectorAll('input');
  for(var i=0;i<a.length;i++){ if(/\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a/.test(String(a[i].placeholder||'')))return a[i]; }
 }catch(e){}
 return null;
}
var cursorRow=null;
/* 2.17.2: the cart focus keep.js parks on the container, and a row the cashier clicked, are the
   cart cursor too. without this the number keys only knew about rows this file had focused
   itself, so a number typed while keep.js held the cart said nothing about which line it was. */
try{
 document.addEventListener('focusin',function(ev){
  try{
   var t=ev.target;
   if(!t||!t.closest)return;
   var row=t.closest('.orderline');
   if(row){cursorRow=row;return;}
   if((t.classList&&t.classList.contains('order-container'))||t.closest('.order-container'))cursorRow=t;
  }catch(e){}
 },true);
}catch(e){}
function focusCartLine(el){
 try{
  if(!el)return false;
  cursorRow=el;
  cartCss();
  var all=document.querySelectorAll('.orderline');
  for(var i=0;i<all.length;i++){try{all[i].classList.remove('posx-kb-cart');}catch(e){}}
  if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');
  el.classList.add('posx-kb-cart');
  try{el.focus({preventScroll:true});}catch(e){el.focus();}
  cartHold(el,900);
  keepVisible(el);
  paintSel();
  return document.activeElement===el;
 }catch(e){return false;}
}
/* 2.14.126: the box / unit / pill switch is gone. the cashier's map has no unit change at all:
   the right arrow only crosses from the results to the cart, and on a cart line it does nothing.
   the unit conversion, the number-buffer commit, the lot re-plan, the group re-base and the
   restore path that existed only to put a switched line back all leave with it. what stays here
   is the one helper the cart keys use to know the line the till itself has selected. */
function selLine(){
 try{var pos=curPos||findPos();return (pos&&pos.get_order)?pos.get_order().get_selected_orderline():null;}catch(e){return null;}
}
/* 2.14.165: the border is painted from the row the till itself has selected, read at paint time,
   and the rule that draws it is created here, so it exists on a fresh page too. the inline style
   is set as well, so no stylesheet of theirs can win over it. */
function paintSel(){
 /* 2.14.165: the border is put on the row the till itself marks selected, by that class and nothing
    else. no index of ours is compared with the row list any more: an index and the rows on screen
    can disagree, and when they do the border lands on the row next to the blue one. */
 try{
  cartCss();
  var rows=document.querySelectorAll('.order-container .orderline');
  for(var i=0;i<rows.length;i++){
   if(rows[i].classList.contains('posx-kb-cart'))rows[i].classList.remove('posx-kb-cart');
   if(rows[i].style&&rows[i].style.outline)rows[i].style.removeProperty('outline');
   if(rows[i].style&&rows[i].style.outlineOffset)rows[i].style.removeProperty('outline-offset');
  }
 }catch(e){}
}
/* 2.14.165: this file never writes the product search box. 2.14.165 emptied it after a restore,
   and the pane did not follow: the till rebuilds its list from a real key, not from the event a
   script can send, so an emptied box sat on top of a list that still matched the old word, and
   the cashier lost the word he had typed. measured on the till: seven trusted keys filtered the
   pane from 100 tiles to 5, while setting the value and firing input left it at 100. */
/* the number a lot plan asks for. the plan is built from the lots, so the number is inside the
   lot by construction; the till's own check counts one lot at a time and can refuse it, which
   would leave the row at zero. the till's write is tried first, then the number is written. */
function writeQty(line,q){
 try{
  if(!(q>0))return false;
  try{ line.set_quantity(q,'keep price'); }catch(e){ return false; }
  var got=0; try{ got=line.get_quantity(); }catch(e){ got=0; }
  /* 2.16.7: a raw field write is gone. it skipped the till's own rounding and left the cart with a
     number the order did not know about, which is what made the total read one step behind. */
  if(got!==q)return false;
  /* 2.16.7: the same two steps the till runs when it changes a quantity itself. 'keep price' holds
     the unit price, and these put the line's price and its tax-included price back in step with
     the new quantity, so the total is never a step behind. */
  try{
   if(!(line.price_manually_set||line.price_automatically_set)){
    line.set_unit_price(line.product.get_price(line.order.pricelist,line.get_quantity(),line.get_price_extra()));
   }
  }catch(e){}
  try{ line.order.fix_tax_included_price(line); }catch(e){}
  return true;
 }catch(e){ return false; }
}
function cartLineEl(){
 var a=document.activeElement;
 return (a&&a.closest)?a.closest('.orderline'):null;
}
function focusCart(){
 var p=cartPair();
 if(!p.length)return false;
 var i=-1;
 try{
  var o=orderOf(),sel=o&&o.get_selected_orderline?o.get_selected_orderline():null;
  if(sel){for(var k=0;k<p.length;k++){if(p[k].ln===sel){i=k;break;}}}
 }catch(e){}
 if(i<0)i=p.length-1;
 return focusCartLine(p[i].el);
}
function backToList(){
 try{
  var r=results();
  if(!r.length)return focusSearchNoSelect();
  var el=null;
  if(lastListId!==null){
   for(var i=0;i<r.length;i++){if(r[i].getAttribute('data-product-id')===String(lastListId)){el=r[i];break;}}
  }
  if(!el&&lastListIdx>=0)el=r[Math.min(lastListIdx,r.length-1)];
  if(!el)el=r[0];
  markResult(el);
  return true;
 }catch(e){return false;}
}
function focusCartAfterAdd(){
 var tries=0;
 (function wait(){
  tries++;
  var a=document.activeElement;
  var inside=!!(a&&a.closest&&a.closest('.order-container'));
  if(!inside){
   var p=cartPair();
   if(p.length)focusCartLine(p[p.length-1].el);
  }
  if(tries<4)setTimeout(wait,150);
 })();
}
function removeLineAt(el){
 try{
  var o=orderOf();
  if(!o||!o.remove_orderline)return false;
  var p=cartPair(),idx=-1;
  for(var i=0;i<p.length;i++){if(p[i].el===el){idx=i;break;}}
  /* 2.14.111: the line the cashier stands on. the row under the cursor when the row can be
     matched, otherwise the line the till itself has selected. */
  var ln=(idx>=0)?p[idx].ln:null;
  if(!ln){ try{ ln=(o.get_selected_orderline&&o.get_selected_orderline())||null; }catch(e){ ln=null; } }
  if(!ln)return false;
  if(idx<0){ for(var j=0;j<p.length;j++){ if(p[j].ln===ln){ idx=j; break; } } }
  /* the till's own delete: the trash icon selects the line and then removes the selected line
     (removelineClick in the order line's own screen). the same two calls are made here. */
  try{ if(o.select_orderline&&o.get_selected_orderline()!==ln)o.select_orderline(ln); }catch(e){}
  var target=ln;
  try{ target=(o.get_selected_orderline&&o.get_selected_orderline())||ln; }catch(e){ target=ln; }
  try{ target.__posxGid=0; }catch(e){}
  try{ o.remove_orderline(target); }catch(e){}
  /* the line has to be off the order, not just "no error thrown" */
  var still=false;
  try{
   var now=o.get_orderlines?o.get_orderlines():[];
   for(var k=0;k<now.length;k++){ if(now[k]===target||now[k]===ln){ still=true; break; } }
  }catch(e){ still=false; }
  if(still){
   /* the till's own second way: a quantity of "remove" takes the line off the order */
   try{ if(ln.set_quantity)ln.set_quantity('remove','keep price'); }catch(e){}
   try{
    var now2=o.get_orderlines?o.get_orderlines():[];
    still=false;
    for(var k2=0;k2<now2.length;k2++){ if(now2[k2]===target||now2[k2]===ln){ still=true; break; } }
   }catch(e){}
  }
  if(still)return false;
  setTimeout(function(){
   try{
    var q=cartPair();
    if(q.length)focusCartLine(q[Math.min(idx,q.length-1)].el);
    else focusSearchNoSelect();
   }catch(e){}
  },160);
  return true;
 }catch(e){return false;}
}
/* 2.14.111: the cart keys no longer ask where the keyboard focus is. a cart row is a plain <li>
   with no tabindex (the till's own Orderline template), so clicking a line selects it without
   focusing it, and every test of the form "is the focus on a cart row" was false in the ordinary
   mouse flow: our key fell through, the till's own ArrowRight switched the unit and the till's own
   Backspace zeroed the line, and none of our code ran. the line is now found the way the till
   finds it, the line under the cursor when there is one and the till's selected line otherwise,
   and the key is taken the moment a line is identified so nothing of the till's runs after it. */
/* how many cart rows this product occupies: more than one means a lot split */
function groupSize(line){
 try{
  var o=orderOf(); if(!o||!o.get_orderlines||!line)return 1;
  if(line.__posxGid){
   var n=0;
   o.get_orderlines().forEach(function(l){if(l.__posxGid===line.__posxGid)n++;});
   if(n>0)return n;
  }
  var same=0,pid=line.product&&line.product.id;
  o.get_orderlines().forEach(function(l){if(l.product&&l.product.id===pid)same++;});
  return same||1;
 }catch(e){ return 1; }
}
function cartTarget(){
 try{
  var a=document.activeElement;
  var el=(a&&a.closest)?a.closest('.orderline'):null;
  if(el){ var ln=lineForEl(el); if(ln)return ln; }
 }catch(e){}
 return selLine();
}
function selectFor(ln){
 try{
  var o=orderOf();
  if(o&&o.select_orderline&&o.get_selected_orderline()!==ln)o.select_orderline(ln);
 }catch(e){}
}
function takeKey(ev){
 try{ev.preventDefault();ev.stopPropagation();}catch(e){}
 try{ev.stopImmediatePropagation();}catch(e){}
}
/* 2.14.115: nothing is drawn on his screen. the only trace of a handled key is an in-memory
   list on the window, never painted, so a diagnosis can still tell whether this file ran. */
function keyTrace(txt){
 try{
  var w=window, a=w.__posxKeys||(w.__posxKeys=[]);
  a.push(txt+'@'+Date.now());
  if(a.length>50)a.splice(0,a.length-50);
 }catch(e){}
}
/* 2.14.116: a number typed on the number pad and not yet applied to the line. the till holds
   those keystrokes on its own short timer before it turns them into a quantity, so the line can
   still carry its old number while the cashier already sees the new one on the pad. capture() is
   the till's own way to run them now, without waiting for that timer: the digits go through the
   till's own handler, which calls the line's own set_quantity and its stock check. */
/* 2.14.118: the till's own capture() is deliberately not used here any more. it replays the
   pad's keystrokes through the line's set_quantity, which the per-lot check can refuse and
   zero, so the arrow path reads the number instead of committing it. */
function bufferPending(){
 try{
  var NB=numBuf();
  if(!NB)return false;
  try{ if(NB.state&&NB.state.buffer)return true; }catch(e){}
  try{ if(NB.eventsBuffer&&NB.eventsBuffer.length)return true; }catch(e){}
 }catch(e){}
 return false;
}
window.addEventListener('keydown',function(ev){
 try{
  var k=ev.key;
  /* lot56h: the four arrows belong to keys170 only. this handler keeps exactly one key, the
     cart Backspace that removes the line, and nothing else. */
  if(k!=='Backspace')return;
  if(!cartKeysOn())return;
  if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
  if(ev.defaultPrevented&&!SUPERSEDED)return;
  if(ev.repeat)return;
  if(popupOpen())return;
  var s=si(),a=document.activeElement;
  var row=(a&&a.closest)?a.closest('article.product, [data-product-id]'):null;
  var inList=!!(row||(s&&a===s));
  if(typingEl(ev.target)||typingEl(a))return;
  if(bufferPending())return;
  if(inList)return;
  var lnB=cartTarget();
  if(!lnB)return;
  if(groupSize(lnB)>1)return;
  takeKey(ev);
  keyTrace(removeLineAt(cartLineEl())?'backspace':'backspace-miss');
 }catch(e){}
},true);
/* a filter switch (all / in stock / without stock) re-draws the product list: the row the cashier
   was standing on is found again by its product id and marked, so the walk does not jump back to
   the first result. */
document.addEventListener('click',function(ev){
 try{
  var t=ev.target;
  if(!t||!t.closest)return;
  if(!t.closest('#__posxStock'))return;
  if(lastListId===null)return;
  var want=String(lastListId),tries=0;
  (function wait(){
   tries++;
   var r=results();
   for(var i=0;i<r.length;i++){
    if(r[i].getAttribute('data-product-id')===want){markResult(r[i]);return;}
   }
   if(tries<14)setTimeout(wait,120);
  })();
 }catch(e){}
},true);

rowGuard();
/* the pay and edit icons on the history screen re-open a saved order through the POS's own
   pay_pos_order. that pass belongs to the POS, not to this file: it is marked here, in the
   capture phase, before the POS's own handler runs. */
function payGuard(){
 try{
  document.addEventListener('click',function(ev){
   try{
    var t=ev.target;
    var el=(t&&t.closest)?t.closest('.pay_order, .edit_order'):null;
    if(!el)return;
    restoring=true;restoringUntil=Date.now()+12000;
   }catch(e){}
  },true);
 }catch(e){}
}
payGuard();
window.__posxQtyGap={on:gapOn};
/* the POS itself, for the shortcut file: F2 opens the history screen through the POS's own bus
   when its button is not on the page. read-only, and only when something asks for it. */
window.__posxFindPos=findPos;
/* the batch painter, so it can be exercised without a till. it writes the row the POS itself draws. */
window.__posxRedraw=function(line){var ok=redrawLine(line);if(!ok)ok=redrawOrder(line&&line.order);return ok;};
/* 2.14.143: the till does not keep the cart across a page reload - the order is in memory only,
   so a refresh leaves an empty cart. the cashier's cart is written to this browser as it changes
   and put back on the way in, through the till's own add_product and the line's own set_quantity,
   so nothing is invented: the same products, the same numbers, the same lots. */
/* 2.14.194: the saved basket belongs to one session and to one page of it.
   his rule: an order he already sent or saved never comes back. the only basket that may come
   back is the one that was on the screen when the page was refreshed or the browser was closed,
   and only inside the same session. so the snapshot is keyed by the POS session, it carries the
   session and the page that wrote it, it is put back only on a later page of that same session,
   and it is wiped the moment its order is paid, sent or emptied, and when the session closes. */
var CARTKEY='posx-cart', cartRestored=false, cartBusy=false, cartRestoreTried=false, cartEmptyTicks=0, cartSeenLines=0;
var cartPageId=(function(){try{return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);}catch(e){return 'p';}})();
var cartPurged=false, cartOrderUid=null;
function cartOrder(pos){
 /* every read of the current order in this block goes through here. the till's own get_order can
    make a fresh empty draft when it has none, and those drafts are the empty orders the cashier
    finds waiting on the orders screen. this read never makes one. */
 var o=null;
 try{ if(!pos||!pos.get_order)return null; pos.__posxNoMake=1; o=pos.get_order(); }catch(e){ o=null; }
 try{ pos.__posxNoMake=0; }catch(e){}
 return o||null;
}
function cartSessId(){
 try{
  var pos=curPos||findPos(); if(!pos)return '0';
  var s=pos.session||pos.pos_session;
  if(s&&s.id)return String(s.id);
  var c=pos.config||{};
  var v=c.current_session_id||c.session_id||c.current_session||null;
  if(Object.prototype.toString.call(v)==='[object Array]'&&v.length)return String(v[0]);
  if(v&&typeof v==='object'&&v.id)return String(v.id);
  if(typeof v==='number')return String(v);
  if(typeof v==='string'&&v&&v!=='false'&&v!=='undefined')return v;
  var o=cartOrder(pos);
  var ov=o&&(o.pos_session_id||o.session_id);
  if(Object.prototype.toString.call(ov)==='[object Array]'&&ov.length)return String(ov[0]);
  if(ov&&typeof ov==='object'&&ov.id)return String(ov.id);
  if(typeof ov==='number')return String(ov);
 }catch(e){}
 return '0';
}
function cartStoreKey(){ var s=cartSessId(); return s==='0'?null:CARTKEY+'-s'+s; }
function cartPurge(){
 /* one snapshot is enough. anything left by another session, or by the config-keyed builds before
    2.14.194, is removed the first time this page knows which session it is in, so a basket from a
    closed session can never be read again on this PC. */
 if(cartPurged)return;
 var s=cartSessId(); if(s==='0')return;
 cartPurged=true;
 try{
  var del=[],i,k;
  for(i=0;i<localStorage.length;i++){
   k=localStorage.key(i);
   if(!k||k.indexOf(CARTKEY+'-')!==0)continue;
   if(k===CARTKEY+'-s'+s)continue;
   del.push(k);
  }
  for(i=0;i<del.length;i++)localStorage.removeItem(del[i]);
 }catch(e){}
}
function cartRead(){
 try{ var k=cartStoreKey(); if(!k)return null; var v=localStorage.getItem(k); return v?JSON.parse(v):null; }catch(e){ return null; }
}
var lastCartSig=null;
function cartWrite(){
 try{
  if(cartBusy)return;
  var pos=curPos||findPos(); if(!pos||!pos.get_order)return;
  var sess=cartSessId(); if(sess==='0')return;
  var o=cartOrder(pos); if(!o||!o.get_orderlines)return;
  var ls=o.get_orderlines();
  if(!ls.length){ return; }
  var out=[];
  for(var i=0;i<ls.length;i++){
   var l=ls[i];
   var pid=l.product&&l.product.id; if(!pid)continue;
   var q=0; try{ q=l.get_quantity(); }catch(e){ q=0; }
   if(!(q>0))continue;
   out.push({pid:pid,q:q,n:(l.product&&l.product.display_name)||''});
  }
  if(!out.length)return;
  var _sig=''; for(var _i2=0;_i2<out.length;_i2++)_sig+=out[_i2].pid+'x'+out[_i2].q+'|';
  if(_sig===lastCartSig)return;
  lastCartSig=_sig;
  var k=cartStoreKey(); if(!k)return;
  localStorage.setItem(k,JSON.stringify({ts:Date.now(),sess:sess,page:cartPageId,lines:out}));
  cartOrderUid=(o.uid!==undefined&&o.uid!==null)?String(o.uid):null;
 }catch(e){}
}
function cartClear(){ try{ var k=cartStoreKey(); if(k)localStorage.removeItem(k); }catch(e){} try{lastCartSig=null;}catch(e){} cartOrderUid=null; }
/* 2.14.144: when a line cannot come back because the branch has none of it, the cashier is told
   on the page instead of finding a shorter cart with no explanation. display only, it takes no
   key and disappears on its own. */
function cartNotice(names){
 try{
  var el=document.getElementById('posxCartNotice');
  if(!el){
   el=document.createElement('div');
   el.id='posxCartNotice';
   el.style.cssText='position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:100000;'+
    'background:#b3261e;color:#fff;padding:8px 14px;border-radius:6px;font:14px/1.4 sans-serif;'+
    'max-width:70vw;box-shadow:0 2px 8px rgba(0,0,0,.35);direction:rtl;text-align:right;pointer-events:none;';
   (document.body||document.documentElement).appendChild(el);
  }
  var list=names.slice(0,3).join('\u060c ');
  el.textContent='\u0644\u0645 \u064a\u064f\u0639\u064e\u062f '+names.length+' \u0635\u0646\u0641 \u0644\u0639\u062f\u0645 \u0648\u062c\u0648\u062f \u0645\u062e\u0632\u0648\u0646 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0641\u0631\u0639: '+list;
  el.style.display='block';
  clearTimeout(el.__posxT);
  el.__posxT=setTimeout(function(){ try{ el.style.display='none'; }catch(e){} },12000);
 }catch(e){}
}
/* 2.14.194: the till's own pay, send and session-close calls say when an order is finished, so
   the snapshot goes at that moment and not a second later. what they do is unchanged; only the
   snapshot is dropped before they run. a build of the till without them still has the empty-cart
   rule below. */
function cartHook(pos){
 try{
  if(!pos||pos.__posxCartHooked)return;
  var names=['push_order','closeSession','_closeSession','close_session'],i,done=false;
  for(i=0;i<names.length;i++){
   (function(n){
    var f=pos[n];
    if(typeof f!=='function')return;
    pos[n]=function(){ try{ cartClear(); }catch(e){} return f.apply(this,arguments); };
    done=true;
   })(names[i]);
  }
  if(done)pos.__posxCartHooked=1;
 }catch(e){}
}
function cartRestore(){
 if(cartRestored||cartBusy)return;
 var pos=curPos||findPos();
 if(!pos||!pos.get_order||!pos.db)return;
 if(!pos.__posxCartHooked)cartHook(pos);
 /* the session is the whole point: without it there is nothing to compare and nothing is read */
 var sess=cartSessId();
 if(sess==='0')return;
 cartPurge();
 var o=cartOrder(pos);
 if(!o)return;
 /* the POS screen is drawn before the cashier is chosen, and the order at that point is thrown
    away the moment he logs in. nothing is put back until the product screen itself is on the
    page, which only happens after the login. */
 if(!si())return;
 cartRestoreTried=true;
 var have=0; try{ have=o.get_orderlines().length; }catch(e){ have=0; }
 /* the cashier already has lines of his own: nothing is put back on top of them */
 if(have>0){ cartRestored=true; return; }
 var snap=cartRead();
 if(!snap||!snap.lines||!snap.lines.length)return;
 /* a basket from another session is never put back, whatever its age */
 if(String(snap.sess||'')!==sess)return;
 /* a basket this very page wrote is not a basket to put back: it is the one already on screen */
 if(!snap.page||String(snap.page)===cartPageId)return;
 if(Date.now()-(snap.ts||0)>12*3600*1000)return;
 /* 2.14.145: a saved line is only a memory of what was in the cart. his own snapshot was written
    before any of this, and one of its lines held a quantity that is not a positive number; put
    back as it was, that line is what turns the two totals into NaN. every saved line is checked
    before it is used, and one that is not a real positive number is never put back. */
 var want=[],i=0,dropped=[],tries={};
 for(var wi=0;wi<snap.lines.length&&want.length<40;wi++){
  var wl=snap.lines[wi]||{};
  var wq=Number(wl.q);
  if(!wl.pid||!isFinite(wq)||wq<=0){ dropped.push(wl.n||('#'+(wl.pid||'?'))); continue; }
  want.push({pid:wl.pid,q:wq,n:wl.n||''});
 }
 cartBusy=true;
 restoring=true; restoringUntil=Date.now()+20000;
 (function step(){
  if(i>=want.length){
   restoring=false; restoringUntil=0; cartBusy=false;
   var got=0; try{ got=o.get_orderlines().length; }catch(e){ got=0; }
   cartRestored=got>0;
   if(dropped.length)cartNotice(dropped);
   return;
  }
  var it=want[i];
  try{
   var p=pos.db.product_by_id[it.pid];
   /* the data layer is still filling when the first attempt runs: a product that is not loaded
      yet is not a dropped line, it is a line that is not ready. it waits, it is not reported. */
   if(!p){
    var dbn=0; try{ dbn=Object.keys(pos.db.product_by_id||{}).length; }catch(e){ dbn=0; }
    if(dbn<10){ setTimeout(step,600); return; }
    tries['m'+it.pid]=(tries['m'+it.pid]||0)+1;
    if(tries['m'+it.pid]>20){ i++; dropped.push(it.n||('#'+it.pid)); setTimeout(step,120); return; }
    setTimeout(step,600); return;
   }
    /* 2.14.144: the same check a person gets. a product with nothing in hand in this branch is
       not put back: the line is dropped and he is told, so the cart never shows a line the till
       would have refused. */
    var av=0; try{ av=parseFloat(p.qty_available); }catch(e){ av=0; }
    if(!isFinite(av)||!(av>0)){ i++; dropped.push(p.display_name||('#'+it.pid)); setTimeout(step,120); return; }
    var before=0; try{ before=o.get_orderlines().length; }catch(e){}
    o.add_product(p,{merge:false});
    var ls=o.get_orderlines();
    /* the very first add can land while the screen is still settling and go nowhere, so the same
       line is tried again twice before it is given up on - never dropped for that reason alone. */
    if(ls.length<=before){
     tries[it.pid]=(tries[it.pid]||0)+1;
     if(tries[it.pid]<3){ setTimeout(step,900); return; }
     i++; dropped.push(p.display_name||('#'+it.pid)); setTimeout(step,120); return;
    }
    i++;
    if(ls.length>before){
     var l=ls[ls.length-1];
     if(l&&it.q>0&&Math.abs((l.get_quantity?l.get_quantity():0)-it.q)>0.0001){
      try{ l.set_quantity(it.q,'keep price'); }catch(e){}
     }
     var q2=0; try{ q2=l.get_quantity(); }catch(e){ q2=0; }
     q2=Number(q2);
     /* the line only stays if its quantity is a real number the totals can use */
     if(!isFinite(q2)||!(q2>0)){ try{ o.remove_orderline(l); }catch(e){} dropped.push(p.display_name||('#'+it.pid)); }
    }
  }catch(e){}
  setTimeout(step,650);
 })();
}
function cartTick(){
 try{
  var pos=curPos||findPos(); if(!pos||!pos.get_order)return;
  if(!pos.__posxCartHooked)cartHook(pos);
  cartPurge();
  var o=cartOrder(pos); if(!o||!o.get_orderlines)return;
  var n=o.get_orderlines().length;
  if(n>0){ cartSeenLines=n; cartEmptyTicks=0; cartWrite(); }
  else{
   cartEmptyTicks++;
   /* 2.14.194: the order he was filling has been paid, sent or emptied. its snapshot goes on the
      first quiet round instead of after six, so a refresh a second later cannot bring back an
      order he has already saved. */
   if(cartSeenLines>0){ cartClear(); cartSeenLines=0; }
  }
 }catch(e){}
}
setInterval(cartTick,1500);
/* the POS screen is up before the cashier is chosen, and the order only exists after that, so the
   cart is put back on a slow retry rather than at one fixed moment: every four seconds, for three
   minutes, and it stops the first time it lands or the moment the cashier has lines of his own. */
var cartTries=0;
var cartTimer=setInterval(function(){
 cartTries++;
 if(cartRestored||cartTries>45){ clearInterval(cartTimer); return; }
 cartRestore();
},4000);
/* read-only view of this block, for checking a build on a real till: it answers questions and
   changes nothing. */
try{
 window.__posxCartDbg={
  key:function(){ return cartStoreKey(); },
  sess:cartSessId,
  page:function(){ return cartPageId; },
  read:cartRead,
  clear:cartClear,
  write:cartWrite,
  restore:cartRestore,
  tick:cartTick,
  state:function(){ return {restored:cartRestored,tried:cartRestoreTried,busy:cartBusy,seen:cartSeenLines,empty:cartEmptyTicks,uid:cartOrderUid,purged:cartPurged,page:cartPageId,sess:cartSessId()}; }
 };
}catch(e){}
setInterval(tick,400);

var FASTIV=null;
function fastTick(){try{if(Date.now()<fastUntil){tick();return;}}catch(e){}try{if(FASTIV){clearInterval(FASTIV);FASTIV=null;}}catch(e){}}
function armFast(){try{if(!FASTIV)FASTIV=setInterval(fastTick,120);}catch(e){}}
setTimeout(tick,1200);
}
/* 2.14.110: the till is also opened inside the web client, where the address is /web#... and not
   /pos. the module used to give up on that address, and every key in it stayed dead without a
   word. it now waits for the POS screen itself and starts when that screen is up. nothing on the
   web client pages can start it, because the POS screen is the only thing it waits for. */
function posScreenUp(){
 try{ if(document.querySelector('.pos-content')) return true; }catch(e){}
 return false;
}
if(location.pathname.indexOf('/pos')===0||posScreenUp()){
 try{ boot(); }catch(e){}
}else{
 var bootTries=0;
 var bootTimer=setInterval(function(){
  bootTries++;
  var up=false;
  try{ up=posScreenUp(); }catch(e){}
  if(up){
   clearInterval(bootTimer);
   try{ boot(); }catch(e){}
  }else if(bootTries>1800){
   clearInterval(bootTimer);
  }
 },800);
}
/* 2.14.140: the number under the logo is written by the loader, so it can say the newest version
   while the page is running an older copy of this file, or no copy at all. this file now takes
   that same number over in place: the spot the cashier is already reading says "lot56 <version>"
   instead of a bare version, and the document title says the same thing, so there is a second
   marker CSS cannot hide. display only, no key is touched. */
var VER_RE=/\d+\.\d+\.\d+/;
function stampBadge(){
 try{
  /* 2.14.175: the number under the logo used to be this file's own LOTVER (frozen at 2.14.165),
     so a fully loaded newer bundle showed an older number than the popup. take the live bundle
     version the loader recorded instead, and fall back to the old value only when there is none. */
  var want='';
  try{ want=(window.__posxRemote&&window.__posxRemote.version)||''; }catch(e){ want=''; }
  if(!want){ try{ want=document.documentElement.getAttribute('data-posx-ver')||''; }catch(e){ want=''; } }
  if(!want) want=LOTVER;
  var hit=0,i;
  /* 2.14.140: the number can sit in any element, with a v in front, with a word before it, or
     split across nodes. walk the text nodes themselves instead of guessing a selector: anything
     that carries a bare x.y.z version in the top strip of the page is taken over in place. */
  var roots=['.pos-topheader','.pos-logo','.pos-rightheader','.pos-leftheader','header','.o_main_navbar'];
  var scope=null;
  for(i=0;i<roots.length&&!scope;i++){scope=document.querySelector(roots[i]);}
  if(!scope)scope=document.body||document.documentElement;
  if(!scope)return false;
  var walker=document.createTreeWalker(scope,4,null);
  var node,list=[];
  while((node=walker.nextNode())){
   var t=node.nodeValue||'';
   if(!t||t.length>80)continue;
   if(t.indexOf('lot56')>=0)continue;
   if(VER_RE.test(t))list.push(node);
  }
  for(i=0;i<list.length;i++){
   var n=list[i],s=n.nodeValue;
   var only=s.match(/^\s*v?(\d+\.\d+\.\d+)\s*$/);
   if(only){n.nodeValue=want;hit++;continue;}
   var emb=s.match(/^(.*?)(v?\d+\.\d+\.\d+)(.*)$/);
   if(emb&&emb[1].length<30&&emb[3].length<30){n.nodeValue=emb[1]+want+emb[3];hit++;}
  }
  /* 2.14.165: the tab title is the till's own; this never writes it. */
  return hit>0;
 }catch(e){ return false; }
}
(function(){
 var tries=0;
 var t=setInterval(function(){
  tries++;
  var ok=false;
  try{ ok=stampBadge(); }catch(e){}
  clearInterval(t);
 },1500);
 /* 2.14.141: the loader that prints the number rewrites it a moment after we take it over, so the
    stamp showed and then vanished. the observer puts it back on the change itself, and the slow
    check covers a rewrite that reuses the node without a change we can see. our own write does
    not loop: text that already says lot56 is left alone. */
 try{
  if(typeof MutationObserver==='function'&&(document.body||document.documentElement)){
   var pend=0;
   var _scope=null;
   try{
    var _roots=['.pos-topheader','.pos-logo','.pos-rightheader','.pos-leftheader','header','.o_main_navbar'];
    for(var _pi=0;_pi<_roots.length&&!_scope;_pi++){_scope=document.querySelector(_roots[_pi]);}
   }catch(e){_scope=null;}
   if(!_scope)_scope=document.body||document.documentElement;
   new MutationObserver(function(){
    if(pend)return;
    pend=setTimeout(function(){pend=0;try{stampBadge();}catch(e){}},40);
   }).observe(_scope,{childList:true,subtree:true,characterData:true});
  }
 }catch(e){}
 /* 2.14.165: the empty 4-second interval that did nothing was removed. */
})();
}());

}
function __posStart(){ if(__posRan) return; if(!__posGate()) return; __posRan=true; try{ clearInterval(__posPoll); }catch(e){} try{ __posBody(); }catch(e){} }
__posStart();
var __posPoll=setInterval(function(){ __posTries++; if(__posTries>150){ try{clearInterval(__posPoll);}catch(e){} return; } __posStart(); }, 2000);
try{ window.addEventListener('hashchange',__posStart); }catch(e){}
})();
;(function(){ window.__posxGateH.end("lot56z"); })();
