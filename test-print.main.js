if(!window.__posxPrintLoader&&location.pathname.indexOf('/pos')===0){window.__posxPrintLoader=1;
// Auto-print suppression toggle: a small chip in the native top bar that turns the
// automatic Chrome print dialog after payment/refund validation on or off.
// ON (default from first load) = the auto dialog after save/refund is suppressed; OFF = original
// behavior, untouched. The manual "طباعة الإيصال" button calls ReceiptScreen.printReceipt
// directly and works in both states. State is remembered per browser (localStorage posx_printauto).
// Mechanism: patch ReceiptScreen.prototype.handleAutoPrint once, the single native entry point
// for auto printing both sale and refund receipts; nothing else on the payment/receipt path
// is touched and no listeners are added to it.
(function(){
var KEY='posx_printauto',CSSID='__posxPrintCss';
var box=null,mo=null,patched=false,curTxt='';
function L(){try{console.log.apply(console,['[POS print]'].concat([].slice.call(arguments)));}catch(e){}}
function suppress(){
 // default ON from first load: anything except an explicit '0' means suppression is active
 try{return localStorage.getItem(KEY)!=='0';}catch(e){return true;}
}
// --- one-time patch of the native auto-print entry point -------------------------
// ReceiptScreen only exists once a receipt mounts. Its handleAutoPrint runs inside a
// setTimeout(0) macrotask (plus image decoding), while MutationObserver callbacks are
// microtasks that run before it, so patching on the receipt screen's first DOM insertion
// always lands in time.
function tryPatch(){
 if(patched)return;
 try{
  if(!document.querySelector('.receipt-screen'))return;
  var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
  if(!root)return;
  var found=null,seen=0;
  (function walk(n,d){
   if(found||!n||d>60||seen>30000)return;seen++;
   var c=n.component||(n.__owl__&&n.__owl__.component);
   if(c&&typeof c.handleAutoPrint==='function'&&typeof c._shouldAutoPrint==='function'){found=c;return;}
   var ch=n.children||(n.__owl__&&n.__owl__.children);
   if(ch){var ks=Object.keys(ch);for(var i=0;i<ks.length;i++)walk(ch[ks[i]],d+1);}
  })(root.__owl__?root.__owl__:root,0);
  if(!found)return;
  var proto=Object.getPrototypeOf(found);
  if(proto.__posxPrintPatched){patched=true;return;}
  var orig=proto.handleAutoPrint;
  proto.handleAutoPrint=function(){
   if(suppress())return Promise.resolve();
   return orig.apply(this,arguments);
  };
  proto.__posxPrintPatched=true;
  patched=true;
  if(mo){try{mo.disconnect();}catch(e){}mo=null;}
 }catch(e){L('patch failed',e&&e.message);}
}
function hasReceipt(n){
 try{
  if(!n||n.nodeType!==1)return false;
  if(n.classList&&n.classList.contains('receipt-screen'))return true;
  var kids=n.children;
  for(var i=0;i<Math.min(kids.length,6);i++){if(kids[i].classList&&kids[i].classList.contains('receipt-screen'))return true;}
 }catch(e){}
 return false;
}
function watch(){
 if(mo||patched)return;
 mo=new MutationObserver(function(muts){
  if(patched){if(mo){try{mo.disconnect();}catch(e){}mo=null;}return;}
  for(var i=0;i<muts.length;i++){
   var add=muts[i].addedNodes;
   for(var j=0;j<add.length;j++){
    if(hasReceipt(add[j])){tryPatch();if(patched)return;break;}
   }
  }
 });
 mo.observe(document.body,{childList:true,subtree:true});
}
// --- top-bar chip -----------------------------------------------------------------
// Same design rule as the shift box: a normal inline child of the native top bar, mounted
// right after the shift box (or after العمولات when the shift box is absent). No fixed
// positioning, no z-index, no overlay handling: the bar's own native show/hide carries it.
function css(){
 if(document.getElementById(CSSID))return;
 var st=document.createElement('style');st.id=CSSID;
 st.textContent='#posx-print-box{display:inline-flex;align-items:center;align-self:center;flex:0 0 auto;height:22px;line-height:22px;padding:0 10px;margin:0 6px;border-radius:6px;'+
  'background:#fff;color:#4a4f5c;box-shadow:0 0 0 1px #dee2e6,0 1px 0 rgba(0,0,0,.08);white-space:nowrap;cursor:pointer;'+
  'font:500 12px/22px Roboto,"Segoe UI",system-ui,Arial,sans-serif;direction:rtl}'+
  '#posx-print-box b{font-weight:700;font-variant-numeric:tabular-nums;display:inline-block;margin-inline-start:5px}';
 (document.head||document.documentElement).appendChild(st);
}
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
  var sh=bar.querySelector('#posx-shift-box');
  if(sh&&sh.parentNode)return {p:sh.parentNode,next:sh.nextSibling};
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
 if(!box||!box.isConnected)return false;
 var a=anchorIn(bar);
 return box.parentNode===a.p&&box.nextSibling===a.next;
}
function paint(){
 if(!box)return;
 var on=suppress();
 var txt=on?'موقوفة':'شغالة';
 if(curTxt!==txt){curTxt=txt;
  var b=box.lastChild;
  b.textContent=txt;
  b.style.color=on?'#c0392b':'#1e8e5a';
 }
}
function mount(){
 var bar=barEl();
 if(!bar){
  if(box&&box.isConnected)box.parentNode.removeChild(box);
  return false;
 }
 if(!box){
  css();
  box=document.createElement('div');box.id='posx-print-box';
  box.appendChild(document.createTextNode('الطباعة التلقائية '));
  box.appendChild(document.createElement('b'));
  box.addEventListener('click',function(){
   try{localStorage.setItem(KEY,suppress()?'0':'1');}catch(e){}
   paint();
  });
  curTxt='';
 }
 if(!inPlace(bar)){var a=anchorIn(bar);a.p.insertBefore(box,a.next);}
 paint();
 return true;
}
function start(){
 watch();tryPatch();
 var t=null;
 var mnt=new MutationObserver(function(){
  // fast path, every batch, no layout reads: re-mount the moment the bar (re)appears
  // or the chip loses its place. Microtasks run before paint, so no flicker.
  if(!box||!box.isConnected||!box.closest('.pos-topheader')){
   if(t){clearTimeout(t);t=null;}
   mount();
  }
  if(t)return;t=setTimeout(function(){t=null;mount();},120);
 });
 mnt.observe(document.body,{childList:true,subtree:true});
 // first paint: retry until the bar exists so the chip renders with the bar's first paint
 var tries=0;
 (function firstMount(){
  if(mount())return;
  if(++tries<900)setTimeout(firstMount,100);
 })();
}
var go=function(){if(!document.body)return setTimeout(go,300);start();};
go();
window.__posxPrint={suppressed:suppress,patched:function(){return patched;}};
})();
}
