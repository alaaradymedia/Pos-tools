(function(){
'use strict';
var A='data-posx-rfq', K='posx-rfq', P='posxrfq';
var WARN='هذا التغيير قد يؤثر على سعر البيع للكمية المتوفرة سابقا';
var PRE={picking_type_id:21, units_pricing:'cost', update_product_card_sale_price:true, use_tax_for_bonus_qty:true};
function norm(v){
  if(v===true||v===1||v==='on'||v==='true'||v==='1'||v==='yes'||v==='enable') return true;
  if(v===false||v===0||v==='off'||v==='false'||v==='0'||v==='no'||v==='disable') return false;
  return null;
}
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
function flagNow(){
  var a=attrState(); if(a!==null) return a;
  return lsState();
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
var storeFlag=null;
function isOn(){
  var a=attrState(); if(a!==null) return a;
  var l=lsState(); if(l!==null) return l;
  if(storeFlag!==null) return storeFlag;
  return false;
}
function isEmptyNew(args){
  try{
    if(!args||!Array.isArray(args[0])||args[0].length!==0) return false;
    var v=args[1];
    return !!v&&typeof v==='object'&&!Array.isArray(v)&&!v.id&&Object.keys(v).length===0;
  }catch(e){ return false; }
}
function cleanWarning(txt){
  try{
    var j=JSON.parse(txt);
    var w=j&&j.result&&j.result.warning;
    if(w&&String(w.message||'').indexOf(WARN)>=0){
      delete j.result.warning;
      window.__posxRfqWarn=(window.__posxRfqWarn||0)+1;
      return JSON.stringify(j);
    }
  }catch(e){}
  return txt;
}
if(!window.__posxRfqHook){
  window.__posxRfqHook=1;
  var XP=XMLHttpRequest.prototype, oOpen=XP.open, oSend=XP.send;
  var dRT=Object.getOwnPropertyDescriptor(XP,'responseText');
  var dRS=Object.getOwnPropertyDescriptor(XP,'response');
  try{
    if(dRT&&dRT.get){
      Object.defineProperty(XP,'responseText',{configurable:true,enumerable:!!dRT.enumerable,get:function(){
        var t=dRT.get.call(this);
        return this.__posxRfqResp?cleanWarning(t):t;
      }});
    }
    if(dRS&&dRS.get){
      Object.defineProperty(XP,'response',{configurable:true,enumerable:!!dRS.enumerable,get:function(){
        var v=dRS.get.call(this);
        if(!this.__posxRfqResp) return v;
        if(typeof v==='string') return cleanWarning(v);
        try{
          var w=v&&v.result&&v.result.warning;
          if(w&&String(w.message||'').indexOf(WARN)>=0){
            delete v.result.warning;
            window.__posxRfqWarn=(window.__posxRfqWarn||0)+1;
          }
        }catch(e){}
        return v;
      }});
    }
  }catch(e){}
  XP.open=function(m,u){ try{ this.__posxU=String(u); }catch(e){} return oOpen.apply(this,arguments); };
  XP.send=function(body){
    var hit=false;
    try{ hit=/\/web\/dataset\/call_kw\/purchase\.order\/onchange(\?|$)/.test(String(this.__posxU||'')); }catch(e){}
    var nb=body;
    if(hit){
      this.__posxRfqResp=1;
      if(typeof body==='string'&&isOn()){
        try{
          var j=JSON.parse(body), a=j.params&&j.params.args;
          if(isEmptyNew(a)){
            for(var k in PRE){ if(Object.prototype.hasOwnProperty.call(PRE,k)) a[1][k]=PRE[k]; }
            nb=JSON.stringify(j);
            window.__posxRfqFilled=(window.__posxRfqFilled||0)+1;
          }
        }catch(e){}
      }
    }
    return oSend.call(this,nb);
  };
}
window.__posxRfq={isOn:isOn, src:function(){ return {attr:attrState(), page:lsState(), store:storeFlag}; }};
if(readStore(function(hasApi,v){
  if(hasApi&&v!==null){ storeFlag=v; return; }
  if(flagNow()!==null) return;
  noApiBadge(hasApi?'RFQ:store?':'RFQ:noapi');
})===false && flagNow()===null){
  noApiBadge('RFQ:noapi');
}
})();
