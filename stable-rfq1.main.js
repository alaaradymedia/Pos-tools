(function(){
'use strict';
var A='data-posx-rfq', K='posx-rfq';
try{ if(location.pathname.indexOf('/web')!==0) return; }catch(e){ return; }
function posxBadge(){
  try{
    if(document.getElementById('posx-rfq-badge')) return;
    var n=0, names=[];
    try{
      var h=document.documentElement;
      for(var i=0;i<h.attributes.length;i++){
        var nm=h.attributes[i].name;
        if(nm.indexOf('data-posx-')===0){ n++; names.push(nm.slice(10)+'='+h.attributes[i].value); }
      }
    }catch(e){}
    var d=document.createElement('div');
    d.id='posx-rfq-badge';
    d.textContent='RFQ'+(n?('+'+n):'');
    d.title='posx rfq diag: '+(n?names.join(','):'no data-posx-* attributes');
    d.style.cssText='position:fixed;left:10px;bottom:10px;z-index:2147483000;background:#317faf;color:#fff;font:600 11px/1.2 Roboto,Tahoma,Arial,sans-serif;padding:5px 8px;border-radius:3px;opacity:.9;direction:ltr;pointer-events:auto';
    (document.body||document.documentElement).appendChild(d);
  }catch(e){}
}
posxBadge();
setInterval(posxBadge, 2000);

function flagOn(){
  try{var a=document.documentElement.getAttribute(A); if(a==='off') return false; if(a==='on') return true;}catch(e){}
  try{var v=localStorage.getItem(K); if(v==='off') return false; if(v==='on') return true;}catch(e){}
  return false;
}
if(!flagOn()) return;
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
apply().then(function(r){ window.__rfqLast=r; }).catch(function(e){ window.__rfqLast={err:String(e)}; });
})();
