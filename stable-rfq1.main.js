(function(){
'use strict';
var GATES=[
  {k:'matafy', a:'data-posx-matafy', pt:11, def:false, name:'Matafy Branch: Receipts'},
  {k:'suzan',  a:'data-posx-suzan',  pt:1,  def:false, name:'Suzan Shokry: Receipts'},
  {k:'rfq',    a:'data-posx-rfq',    pt:21, def:true,  name:'Oscar Branch: Receipts'}
];
var WARN='هذا التغيير قد يؤثر على سعر البيع للكمية المتوفرة سابقا';
var OTHER={units_pricing:'cost', update_product_card_sale_price:true, use_tax_for_bonus_qty:true};
function on(g){
  var v=null; try{ v=document.documentElement.getAttribute(g.a); }catch(e){}
  if(v==='off') return false;
  if(v==='on') return true;
  return !!g.def;
}
function target(){
  for(var i=0;i<GATES.length;i++){ if(on(GATES[i])) return GATES[i]; }
  return null;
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
try{ if(location.pathname.indexOf('/web')!==0) return; }catch(e){ return; }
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
      var g=target();
      if(g&&typeof body==='string'){
        try{
          var j=JSON.parse(body), a=j.params&&j.params.args;
          if(isEmptyNew(a)){
            a[1].picking_type_id=g.pt;
            for(var k in OTHER){ if(Object.prototype.hasOwnProperty.call(OTHER,k)) a[1][k]=OTHER[k]; }
            nb=JSON.stringify(j);
            window.__posxRfqFilled=(window.__posxRfqFilled||0)+1;
            window.__posxRfqWhich=g.k;
          }
        }catch(e){}
      }
    }
    return oSend.call(this,nb);
  };
}
var enterLast=0;
function isTextEntry(el){
  if(!el) return false;
  try{
    if(el.matches&&el.matches('.o_searchview_input')&&String(el.value||'')==='') return false;
  }catch(e){}
  var tag=String(el.tagName||'').toLowerCase();
  if(tag==='input'||tag==='textarea'||tag==='select') return true;
  if(el.isContentEditable) return true;
  try{
    if(el.closest&&el.closest('input, textarea, select, [contenteditable="true"], .o_searchview_input, .o-autocomplete--input')) return true;
  }catch(e){}
  return false;
}
function overlayOpen(){
  try{
    if(document.querySelector('.modal')) return true;
    if(document.querySelector('.dropdown-menu.show, .o-autocomplete--dropdown-menu, .o_popover, .o_dropdown_menu')) return true;
  }catch(e){}
  return false;
}
function onPurchaseList(){
  try{
    if(!document.querySelector('.o_list_view')) return false;
    if(document.querySelector('.o_form_view')) return false;
    var h=String(location.hash||'');
    if(h.indexOf('model=purchase.order')<0) return false;
    if(h.indexOf('view_type=form')>=0) return false;
    return true;
  }catch(e){ return false; }
}
function onEnterKey(e){
  if(e.key!=='Enter'&&e.keyCode!==13) return;
  if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey) return;
  if(e.defaultPrevented) return;
  if(!onPurchaseList()) return;
  if(overlayOpen()) return;
  if(isTextEntry(e.target)||isTextEntry(document.activeElement)) return;
  var btn=document.querySelector('.o_control_panel .o_list_button_add');
  if(!btn) return;
  var now=Date.now();
  if(now-enterLast<800) return;
  enterLast=now;
  e.preventDefault();
  e.stopPropagation();
  window.__posxRfqEnter=(window.__posxRfqEnter||0)+1;
  btn.click();
}
if(!window.__posxRfqEnterHook){
  window.__posxRfqEnterHook=1;
  document.addEventListener('keydown', onEnterKey, true);
}
var downLast=0;
var HEADER_NAMES={partner_id:1, picking_type_id:1, date_order:1, currency_id:1, dest_address_id:1, incoterm_id:1, payment_term_id:1, fiscal_position_id:1};
function onNewPurchaseForm(){
  try{
    var f=document.querySelector('.o_form_view');
    if(!f) return false;
    var h=String(location.hash||'').replace(/^#/,'');
    if(h.indexOf('model=purchase.order')<0) return false;
    if(h.indexOf('view_type=form')<0) return false;
    var parts=h.split('&');
    for(var i=0;i<parts.length;i++){
      var kv=parts[i].split('=');
      if(kv[0]==='id'&&/^[0-9]+$/.test(kv[1]||'')) return false;
    }
    var rid=f.getAttribute('data-res-id');
    if(rid&&rid!=='false'&&rid!=='') return false;
    return true;
  }catch(e){ return false; }
}
function inHeader(el){
  try{
    var w=el.closest('.o_field_widget');
    if(!w) return false;
    var name=w.getAttribute('name')||'';
    if(HEADER_NAMES[name]) return true;
    var sheet=document.querySelector('.o_form_view .o_form_sheet');
    if(!sheet) return false;
    var g=sheet.querySelector('.o_group');
    return !!(g&&g.contains(w));
  }catch(e){ return false; }
}
function menuOpen(){
  try{
    if(document.querySelector('.o-autocomplete--dropdown-menu, .dropdown-menu.show, .o_popover, .o_popover.show')) return true;
    var m=document.querySelector('.o-autocomplete--dropdown-menu');
    if(m&&m.offsetParent!==null) return true;
  }catch(e){}
  return false;
}
function vendorChosen(){
  try{
    var f=document.querySelector('.o_form_view .o_field_widget[name="partner_id"]');
    return !!(f&&f.querySelector('.o_external_button'));
  }catch(e){ return false; }
}
function onHeaderDown(e){
  var k=e.key||'';
  if(k!=='ArrowDown'&&e.keyCode!==40) return;
  if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey) return;
  if(e.defaultPrevented) return;
  var t=e.target;
  if(!t||!t.closest) return;
  if(!onNewPurchaseForm()) return;
  if(menuOpen()) return;
  if(!vendorChosen()) return;
  if(!inHeader(t)) return;
  var ref=document.querySelector('.o_form_view .o_field_widget[name="partner_ref"] input');
  if(!ref) return;
  var now=Date.now();
  if(now-downLast<150) return;
  downLast=now;
  e.preventDefault();
  e.stopPropagation();
  window.__posxRefJump=(window.__posxRefJump||0)+1;
  try{ ref.focus(); if(ref.select) ref.select(); }catch(err){}
}
if(!window.__posxDownHook){
  window.__posxDownHook=1;
  document.addEventListener('keydown', onHeaderDown, true);
}
var tabLast=0;
function dialogOpen(){
  try{ return !!document.querySelector('.modal'); }catch(e){ return false; }
}
function linesWidget(){
  try{ return document.querySelector('.o_form_view .o_field_widget[name="order_line"]'); }catch(e){ return null; }
}
function lineRows(){
  var w=linesWidget();
  return w?w.querySelectorAll('.o_data_row'):[];
}
function productInputOf(row){
  try{
    var c=row.querySelector('.o_field_widget[name="product_id"]');
    return c?c.querySelector('input'):null;
  }catch(e){ return null; }
}
function rowEmpty(row){
  try{
    var p=productInputOf(row);
    if(!p) return false;
    return String(p.value||'').trim()==='';
  }catch(e){ return false; }
}
/* 2.14.107: the entry line opens at the bottom of the form, below what is on the screen. giving the
   field the focus alone leaves the page where it was, so the line is brought into view as if it had
   been scrolled to, and put back if the form redraws the row a moment later. */
function scrollBoxOf(el){
  try{
    var e=el;
    while(e&&e.nodeType===1&&e!==document.body){
      var cs=null;
      try{ cs=getComputedStyle(e); }catch(x){}
      if(cs&&(cs.overflowY==='auto'||cs.overflowY==='scroll')&&e.scrollHeight>e.clientHeight+1) return e;
      e=e.parentElement;
    }
  }catch(e){}
  return null;
}
/* 2.14.108: the line is opened at the bottom of the form, inside the scrolling part of the page
   (.o_content), and it lands right against the bottom edge. it is brought to the middle of that
   area, which is what the cashier means by "scroll down to the entry", and it is left alone when
   it is already comfortably in view. */
function revealInput(inp){
  try{
    if(!inp||!inp.getBoundingClientRect) return false;
    var box=scrollBoxOf(inp);
    var r=inp.getBoundingClientRect();
    var bTop=box?box.getBoundingClientRect().top:0;
    var bBot=box?box.getBoundingClientRect().bottom:(window.innerHeight||0);
    var bH=box?box.clientHeight:(bBot-bTop);
    var margin=Math.min(90,Math.round(bH*0.15));
    if(r.top>=bTop+margin&&r.bottom<=bBot-margin) return false;
    if(box){
      var target=box.scrollTop+(r.top-bTop)-Math.round((bH-r.height)/2);
      var max=box.scrollHeight-box.clientHeight;
      box.scrollTop=Math.max(0,Math.min(max,target));
    }
    var r2=inp.getBoundingClientRect();
    if(r2.bottom>bBot-margin||r2.top<bTop+margin){
      try{ inp.scrollIntoView({block:'center',inline:'nearest'}); }
      catch(e){ try{ inp.scrollIntoView(); }catch(e2){} }
    }
    return true;
  }catch(e){ return false; }
}
function focusLastProduct(){
  try{
    var r=lineRows();
    if(!r.length) return false;
    var inp=productInputOf(r[r.length-1]);
    if(!inp) return false;
    inp.focus();
    if(inp.select) inp.select();
    revealInput(inp);
    window.__posxLineFocus=(window.__posxLineFocus||0)+1;
    /* the row is drawn again right after it appears: the focus and the view are put back on it if
       that redraw took them, and nothing is taken from a field the cashier already moved to */
    var steps=[80,260,600];
    for(var si=0;si<steps.length;si++){
      (function(ms){
        setTimeout(function(){
          try{
            var rr=lineRows();
            if(!rr.length) return;
            var row=rr[rr.length-1];
            var ii=productInputOf(row);
            if(!ii) return;
            var a=document.activeElement;
            if(a&&a!==document.body&&!row.contains(a)) return;
            if(a!==ii){ ii.focus(); if(ii.select) ii.select(); }
            revealInput(ii);
          }catch(e){}
        },ms);
      })(steps[si]);
    }
    return true;
  }catch(e){ return false; }
}
function addProductLine(){
  try{
    var w=linesWidget();
    if(!w) return false;
    var links=w.querySelectorAll('.o_field_x2many_list_row_add a');
    if(!links.length) return false;
    var add=links[0];
    try{ add.dispatchEvent(new MouseEvent('mousedown',{bubbles:true})); }catch(e){}
    add.click();
    return true;
  }catch(e){ return false; }
}
function onTabKey(e){
  var k=e.key||'';
  if(k!=='Tab'&&e.keyCode!==9) return;
  if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey) return;
  if(e.defaultPrevented) return;
  if(!onNewPurchaseForm()) return;
  if(menuOpen()||dialogOpen()) return;
  var t=e.target;
  if(t&&t.closest){
    var row=t.closest('.o_data_row');
    if(row&&!rowEmpty(row)) return;
  }
  var now=Date.now();
  if(now-tabLast<800) return;
  var r=lineRows();
  var useEmpty=!!(r.length&&rowEmpty(r[r.length-1]));
  var w=linesWidget();
  var canAdd=!!(w&&w.querySelector('.o_field_x2many_list_row_add a'));
  if(!useEmpty&&!canAdd) return;
  tabLast=now;
  e.preventDefault();
  e.stopPropagation();
  window.__posxTab=(window.__posxTab||0)+1;
  if(useEmpty){ focusLastProduct(); return; }
  var before=r.length;
  if(!addProductLine()){ return; }
  var tries=0;
  (function wait(){
    if(lineRows().length>before||tries>25){ focusLastProduct(); return; }
    tries++;
    setTimeout(wait,100);
  })();
}
if(!window.__posxTabHook){
  window.__posxTabHook=1;
  document.addEventListener('keydown', onTabKey, true);
}
var endLast=0;
function onPurchaseForm(){
  try{
    if(!document.querySelector('.o_form_view')) return false;
    var h=String(location.hash||'').replace(/^#/,'');
    return h.indexOf('model=purchase.order')>=0 && h.indexOf('view_type=form')>=0;
  }catch(e){ return false; }
}
function approveAllButton(){
  try{
    var sb=document.querySelector('.o_form_statusbar');
    if(!sb) return null;
    var bs=sb.querySelectorAll('button');
    for(var i=0;i<bs.length;i++){
      var t=String(bs[i].textContent||'').replace(/\s+/g,' ').trim();
      if(t==='إعتماد الكل') return bs[i];
    }
  }catch(e){}
  return null;
}
function hasLines(){
  try{ return lineRows().length>0; }catch(e){ return false; }
}
function onEndKey(e){
  var k=e.key||'';
  if(k!=='End'&&e.keyCode!==35) return;
  if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey) return;
  if(e.defaultPrevented) return;
  if(!onPurchaseForm()) return;
  if(menuOpen()||dialogOpen()) return;
  var btn=approveAllButton();
  if(!btn||btn.disabled) return;
  if(btn.offsetParent===null) return;
  if(!hasLines()) return;
  var now=Date.now();
  if(now-endLast<800) return;
  endLast=now;
  e.preventDefault();
  e.stopPropagation();
  window.__posxEnd=(window.__posxEnd||0)+1;
  try{ btn.click(); }catch(err){}
}
if(!window.__posxEndHook){
  window.__posxEndHook=1;
  document.addEventListener('keydown', onEndKey, true);
}
var insLast=0;
function createButton(){
  try{
    var b=document.querySelector('.o_control_panel .o_form_button_create');
    if(b) return b;
    var bs=document.querySelectorAll('.o_form_button_create');
    return bs.length?bs[0]:null;
  }catch(e){ return null; }
}
function onInsertKey(e){
  var k=e.key||'';
  if(k!=='Insert'&&e.keyCode!==45) return;
  if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey) return;
  if(e.defaultPrevented) return;
  if(!onPurchaseForm()) return;
  if(menuOpen()||dialogOpen()) return;
  var btn=createButton();
  if(!btn||btn.disabled) return;
  if(btn.offsetParent===null) return;
  var now=Date.now();
  if(now-insLast<800) return;
  insLast=now;
  e.preventDefault();
  e.stopPropagation();
  window.__posxInsert=(window.__posxInsert||0)+1;
  try{ btn.click(); }catch(err){}
}
if(!window.__posxInsertHook){
  window.__posxInsertHook=1;
  document.addEventListener('keydown', onInsertKey, true);
}
/* 2.14.121: Enter presses the form's own New button on a purchase order that is already
   confirmed, and nowhere else. the document state is read from what the screen itself shows: the
   form is in its readonly state, and the status bar no longer offers a confirm-type button
   (اعتماد / إعتماد / Confirm / Approve). a draft is editable and still carries that button, so
   Enter keeps its normal job while he is typing. the focus rule stays as a second net: no input,
   textarea, select, contenteditable or editable cell, and no menu or dialog open. */
var formEnterLast=0;
function formReadonly(){
  try{
    var f=document.querySelector('.o_form_view');
    if(!f) return false;
    if(f.classList.contains('o_form_editable')) return false;
    if(f.classList.contains('o_form_readonly')) return true;
    var r=f.querySelector('.o_form_renderer');
    if(r){
      if(r.classList.contains('o_form_editable')) return false;
      if(r.classList.contains('o_form_readonly')) return true;
    }
    /* no state class to read: a form with no editable field is a readonly one */
    return !f.querySelector('input:not([readonly]):not([type="hidden"]), textarea:not([readonly]), select:not([disabled])');
  }catch(e){ return false; }
}
function confirmButton(){
  try{
    var sb=document.querySelector('.o_form_statusbar');
    if(!sb) return null;
    var bs=sb.querySelectorAll('button');
    for(var i=0;i<bs.length;i++){
      var t=String(bs[i].textContent||'').replace(/\s+/g,' ').trim();
      if(!t) continue;
      if(t.indexOf('اعتماد')>=0||t.indexOf('إعتماد')>=0||/confirm|approve/i.test(t)) return bs[i];
    }
  }catch(e){}
  return null;
}
function inEditableCell(el){
  try{
    if(!el||!el.closest) return false;
    var cell=el.closest('.o_data_row, .o_data_cell, td, th');
    if(!cell) return false;
    var list=cell.closest('.o_field_x2many, .o_field_x2many_list, .o_list_renderer, table');
    return !!list;
  }catch(e){ return false; }
}
function onFormEnterKey(e){
  var k=e.key||'';
  if(k!=='Enter'&&e.keyCode!==13) return;
  if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey) return;
  if(e.defaultPrevented) return;
  if(!onPurchaseForm()) return;
  if(menuOpen()||dialogOpen()||overlayOpen()) return;
  /* the document state does the work: confirmed, and not still offering a confirm button */
  if(!formReadonly()) return;
  if(confirmButton()) return;
  if(isTextEntry(e.target)||isTextEntry(document.activeElement)) return;
  if(inEditableCell(e.target)||inEditableCell(document.activeElement)) return;
  var btn=createButton();
  if(!btn||btn.disabled) return;
  if(btn.offsetParent===null) return;
  var now=Date.now();
  if(now-formEnterLast<800) return;
  formEnterLast=now;
  e.preventDefault();
  e.stopPropagation();
  window.__posxFormEnter=(window.__posxFormEnter||0)+1;
  try{ btn.click(); }catch(err){}
}
if(!window.__posxFormEnterHook){
  window.__posxFormEnterHook=1;
  document.addEventListener('keydown', onFormEnterKey, true);
}
window.__posxRfq={active:function(){ var g=target(); return g?g.k:null; }, order:['matafy','suzan','rfq'], enter:function(){ return window.__posxRfqEnter||0; }, formEnter:function(){ return window.__posxFormEnter||0; }};
})();
