if(!window.__posxPrintLoader&&location.pathname.indexOf('/pos')===0){window.__posxPrintLoader=1;
// Auto-print suppression: stops the automatic Chrome print dialog after payment/refund
// validation. Controlled from the extension popup (row "الطباعة التلقائية"): the bridge
// mirrors the switch to the data-posx-print attribute on <html> ('on'/'off'). Anything
// except an explicit 'off' means suppression is active, so it defaults ON from first load.
// The manual "طباعة الإيصال" button calls ReceiptScreen.printReceipt directly and works
// in both states. Mechanism: patch ReceiptScreen.prototype.handleAutoPrint once, the single
// native entry point for auto printing both sale and refund receipts; nothing else on the
// payment/receipt path is touched, and the tool adds no listeners and no DOM anywhere.
(function(){
var patched=false;
function L(){try{console.log.apply(console,['[POS print]'].concat([].slice.call(arguments)));}catch(e){}}
function suppress(){
 // default ON: anything except an explicit 'off' means suppression is active
 try{return document.documentElement.getAttribute('data-posx-print')!=='off';}catch(e){return true;}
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
var mo=null;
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
function start(){watch();tryPatch();}
var go=function(){if(!document.body)return setTimeout(go,300);start();};
go();
window.__posxPrint={suppressed:suppress,patched:function(){return patched;}};
})();
}
