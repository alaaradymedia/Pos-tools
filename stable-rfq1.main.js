(function(){
'use strict';
var A='data-posx-rfq', K='posx-rfq';
var P='posxrfq';
function qFind(str){
  try{
    var body=String(str||'').replace(/^[?#]+/,''); if(!body) return null;
    var parts=body.split('&');
    for(var i=0;i<parts.length;i++){
      var kv=parts[i].split('='), k=kv[0].toLowerCase();
      if(k===P) return kv.length>1?decodeURIComponent(kv[1].replace(/\+/g,' ')):'';
    }
  }catch(e){}
  return null;
}
function qStrip(str){
  var sep=str.charAt(0), body=str.slice(1);
  if(!body) return str;
  var parts=body.split('&'), out=[], hit=false;
  for(var i=0;i<parts.length;i++){
    var k=parts[i].split('=')[0].toLowerCase();
    if(k===P){ hit=true; continue; }
    if(parts[i]!=='') out.push(parts[i]);
  }
  if(!hit) return str;
  return out.length?sep+out.join('&'):'';
}
function paramGate(){
  try{
    var v=qFind(location.search); if(v===null) v=qFind(location.hash);
    if(v===null) return;
    var on=norm(v); if(on===null) return;
    try{ localStorage.setItem(K, on?'on':'off'); }catch(e){ return; }
    var ns=qStrip(location.search||''), nh=qStrip(location.hash||'');
    try{ history.replaceState(history.state,'',location.pathname+ns+nh); }catch(e){}
  }catch(e){}
}
paramGate();
try{ if(location.pathname.indexOf('/web')!==0) return; }catch(e){ return; }
function attrState(){
  try{var a=document.documentElement.getAttribute(A); if(a==='off') return false; if(a==='on') return true;}catch(e){}
  return null;
}
function lsState(){
  try{var v=localStorage.getItem(K); if(v==='off') return false; if(v==='on') return true;}catch(e){}
  return null;
}
function norm(v){
  if(v===true||v===1||v==='on'||v==='true'||v==='1'||v==='yes'||v==='enable') return true;
  if(v===false||v===0||v==='off'||v==='false'||v==='0'||v==='no'||v==='disable') return false;
  return null;
}
function pickFromStore(all){
  if(!all||typeof all!=='object') return null;
  var keys=['rfq','posx-rfq','data-posx-rfq'], i, j, r;
  for(i=0;i<keys.length;i++){ if(keys[i] in all){ r=norm(all[keys[i]]); if(r!==null) return r; } }
  var objs=['posx-features','features','posxFlags','posx-flags','posxFeatures'];
  for(j=0;j<objs.length;j++){
    var o=all[objs[j]];
    if(o&&typeof o==='object'&&!Array.isArray(o)){
      for(i=0;i<keys.length;i++){ if(keys[i] in o){ r=norm(o[keys[i]]); if(r!==null) return r; } }
    }
    if(Array.isArray(o)){ if(o.indexOf('rfq')>=0||o.indexOf('posx-rfq')>=0) return true; }
  }
  for(var k in all){
    var v=all[k];
    if(typeof v==='string'&&v.indexOf('rfq')>=0&&v.indexOf('{')>=0){
      try{ var parsed=JSON.parse(v); var r3=pickFromStore(parsed); if(r3!==null) return r3; }catch(e){}
    }
  }
  return null;
}
function readStore(cb){
  try{
    if(typeof chrome!=='undefined'&&chrome.storage&&chrome.storage.local&&chrome.storage.local.get){
      chrome.storage.local.get(null,function(all){ cb(true,pickFromStore(all)); });
      return true;
    }
  }catch(e){}
  return false;
}
function noApiBadge(txt){
  try{
    if(document.getElementById('posx-rfq-badge')) return;
    var d=document.createElement('div');
    d.id='posx-rfq-badge';
    d.textContent=txt||'RFQ:noapi';
    d.title='posx rfq diag: '+txt;
    d.style.cssText='position:fixed;left:10px;bottom:10px;z-index:2147483000;background:#317faf;color:#fff;font:600 11px/1.2 Roboto,Tahoma,Arial,sans-serif;padding:5px 8px;border-radius:3px;opacity:.9;direction:ltr;pointer-events:auto';
    (document.body||document.documentElement).appendChild(d);
  }catch(e){}
}
function resolveFlag(cb){
  var a=attrState(); if(a!==null) return cb(a,'attr');
  var l=lsState(); if(l!==null) return cb(l,'local');
  var ok=readStore(function(hasApi,v){ if(!hasApi) return cb(false,'none'); cb(v===null?false:v,'store'); });
  if(!ok) cb(false,'none');
}
function flagOn(){ return attrState()===true || lsState()===true; }
var PT_NAME='Oscar Branch: Receipts';
var WARN='هذا التغيير قد يؤثر على سعر البيع للكمية المتوفرة سابقا';
var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
function fw(n){return document.querySelector('.o_form_view .o_field_widget[name="'+n+'"]');}
function fire(el,t){el.dispatchEvent(new Event(t,{bubbles:true}));}
function setVal(el,v){var d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value'); if(d&&d.set){d.set.call(el,v);} else {el.value=v;} }
async function closeWarnings(){
  var closed=0;
  for(var i=0;i<12;i++){
    var mods=Array.prototype.slice.call(document.querySelectorAll('.modal'));
    var target=null;
    for(var j=0;j<mods.length;j++){
      var txt=(mods[j].textContent||'').replace(/\s+/g,' ');
      if(txt.indexOf(WARN)>=0){ target=mods[j]; break; }
    }
    if(!target) break;
    var b=Array.prototype.slice.call(target.querySelectorAll('button')).filter(function(x){
      return /موافق|OK/.test((x.textContent||'').trim());});
    if(!b.length) break;
    b[0].click(); closed++;
    await sleep(450);
  }
  return closed;
}
async function waitFor(fn,ms){var t=Date.now(); while(Date.now()-t<ms){var v=fn(); if(v) return v; await sleep(120);} return null;}
async function setPickingType(){
  var w=fw('picking_type_id'); if(!w) return 'nofield';
  var inp=w.querySelector('input.o-autocomplete--input')||w.querySelector('input');
  if(!inp) return 'noinput';
  if((inp.value||'').trim()===PT_NAME) return 'already';
  inp.focus(); setVal(inp,PT_NAME); fire(inp,'input');
  var item=await waitFor(function(){
    var list=Array.prototype.slice.call(document.querySelectorAll('.o-autocomplete--dropdown-item, .ui-autocomplete .ui-menu-item, .dropdown-menu .dropdown-item'));
    for(var i=0;i<list.length;i++){ if(((list[i].textContent||'').indexOf(PT_NAME))>=0) return list[i]; }
    return null;
  },4000);
  if(!item) return 'nodropdown';
  ['mouseover','mousedown','mouseup','click'].forEach(function(t){item.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true}));});
  await sleep(700);
  return 'set';
}
async function setUnits(){
  var w=fw('units_pricing'); if(!w) return 'nofield';
  var sel=w.querySelector('select');
  if(sel){
    var want=null;
    for(var i=0;i<sel.options.length;i++){
      var o=sel.options[i], raw=o.value, v=raw;
      try{ v=JSON.parse(raw); }catch(e){}
      if(v==='cost'||/سعر التكلفة|Cost Price/.test(o.textContent||'')){ want=raw; break; }
    }
    if(want===null) return 'nooption';
    if(sel.value===want) return 'already';
    sel.value=want; fire(sel,'change'); await sleep(700);
    return 'set';
  }
  var btn=w.querySelector('.o_input_dropdown input, input');
  if(!btn) return 'noinput';
  btn.focus(); btn.click(); await sleep(400);
  var opts=Array.prototype.slice.call(document.querySelectorAll('.dropdown-menu .dropdown-item, .o-dropdown--menu .dropdown-item'));
  for(var j=0;j<opts.length;j++){ if(/سعر التكلفة|Cost Price/.test(opts[j].textContent||'')){ opts[j].click(); await sleep(700); return 'set'; } }
  return 'nooption';
}
async function setCheck(n){
  var w=fw(n); if(!w) return 'nofield';
  var cb=w.querySelector('input[type="checkbox"]');
  if(!cb) return 'nocb';
  if(cb.checked) return 'already';
  cb.click(); await sleep(500);
  return 'set';
}
function verify(){
  var o={};
  var p=fw('picking_type_id'); o.pt=p?((p.querySelector('input')||{}).value||''):'nofield';
  var u=fw('units_pricing'); if(u){var _s=u.querySelector('select'); o.units=_s?(_s.value+'|'+((_s.selectedOptions&&_s.selectedOptions[0]||{}).textContent||'')):'nosel';} else o.units='nofield';
  var s=fw('update_product_card_sale_price'); o.sale=s?!!(s.querySelector('input[type="checkbox"]')||{}).checked:'nofield';
  var t=fw('use_tax_for_bonus_qty'); o.tax=t?!!(t.querySelector('input[type="checkbox"]')||{}).checked:'nofield';
  var c=fw('receipt_reminder_email'); o.confirm=c?!!(c.querySelector('input[type="checkbox"]')||{}).checked:'nofield';
  o.modals=document.querySelectorAll('.modal').length;
  return o;
}
async function apply(){
  var form=await waitFor(function(){return document.querySelector('.o_form_view .o_field_widget[name="picking_type_id"]');},25000);
  if(!form) return {err:'noform'};
  var r={};
  r.pt=await setPickingType(); r.w1=await closeWarnings();
  r.units=await setUnits(); r.w2=await closeWarnings();
  r.sale=await setCheck('update_product_card_sale_price'); r.w3=await closeWarnings();
  r.tax=await setCheck('use_tax_for_bonus_qty'); r.w4=await closeWarnings();
  await sleep(400); r.w5=await closeWarnings();
  return r;
}
window.__posxRfq={apply:apply, verify:verify};
resolveFlag(function(on,src){
  window.__rfqSrc=src;
  if(on){ apply().then(function(r){ window.__rfqLast=r; }).catch(function(e){ window.__rfqLast={err:String(e)}; }); }
  else if(src==='none'){ noApiBadge('RFQ:noapi'); }
  else if(src==='store'){ noApiBadge('RFQ:store?'); }
});
})();
