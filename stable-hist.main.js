if(!window.__posxHistLoader&&location.pathname.indexOf('/pos')===0){window.__posxHistLoader=1;
// Return to Order History after saving, while orders remain.
// When an order is opened from the history list (TicketScreen) and then paid, the POS normally
// lands on the product screen. This tool sends the cashier back to the history list instead,
// as long as the list still holds more than the one order that was just saved. When nothing is
// left, the POS behaves exactly as before. No order, payment or money data is touched: the only
// thing changed is which screen the POS shows next.
// Toggle: data-posx-hist ('off' = tool inactive). Unset means ON.
// Mechanism: PosComponent.showScreen is the single funnel for every main-screen change
// (TicketButton, PaymentScreen after validate, ReceiptScreen "next order" all call it), so it is
// wrapped once. Nothing else is patched, and no listeners or DOM are added.
(function(){
var S={cur:null,count:-1,from:false,receipt:false,patched:false,last:''};
function st(v){try{document.documentElement.setAttribute('data-posx-hist-status',v);}catch(e){}}
st('wait');
function L(){try{console.log.apply(console,['[POS hist]'].concat([].slice.call(arguments)));}catch(e){}}
function on(){try{return document.documentElement.getAttribute('data-posx-hist')!=='off';}catch(e){return true;}}
// how many orders the history list is showing right now (all pages are not counted: only the
// page on screen; anything above one means there is still something to go back to)
function countRows(){try{return document.querySelectorAll('.ticket-screen .order-row').length;}catch(e){return -1;}}
// orders still waiting in the POS (not counting the new empty order the receipt screen just opened)
function remaining(comp){
 try{
  var pos=comp.env&&comp.env.pos;if(!pos||typeof pos.get_order_list!=='function')return -1;
  var cur=pos.get_order(),n=0,l=pos.get_order_list();
  for(var i=0;i<l.length;i++){var o=l[i];if(o===cur)continue;var ln=o.get_orderlines?o.get_orderlines():[];if(ln&&ln.length>0)n++;}
  return n;
 }catch(e){return -1;}
}
function findChrome(){
 try{
  var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
  if(!root)return null;
  var found=null,seen=0;
  (function walk(n,d){
   if(found||!n||d>60||seen>30000)return;seen++;
   var c=n.component||(n.__owl__&&n.__owl__.component);
   if(c&&c.mainScreen&&typeof c.showScreen==='function'){found=c;return;}
   var ch=n.children||(n.__owl__&&n.__owl__.children);
   if(ch){var ks=Object.keys(ch);for(var i=0;i<ks.length;i++)walk(ch[ks[i]],d+1);}
  })(root.__owl__?root.__owl__:root,0);
  return found;
 }catch(e){return null;}
}
// Chrome extends PosComponent; showScreen lives on PosComponent.prototype, found by walking up
function patch(comp){
 try{
  var p=Object.getPrototypeOf(comp),guard=0;
  while(p&&guard++<20&&!Object.prototype.hasOwnProperty.call(p,'showScreen'))p=Object.getPrototypeOf(p);
  if(!p)return false;
  if(p.__posxHistPatched){S.patched=true;st('ok');return true;}
  var orig=p.showScreen;
  if(typeof orig!=='function')return false;
  p.showScreen=function(name,props){
   try{
    if(on()){
     var prev=(comp.mainScreen&&comp.mainScreen.name)||S.cur;
     if(prev==='TicketScreen'&&name!=='TicketScreen'){
      // leaving the list: remember how many orders it held, and whether an order was opened
      S.count=countRows();
      S.from=(name==='ProductScreen'||name==='PaymentScreen');
      L('leave list',name,'rows',S.count);
     }
     if(name==='TicketScreen'){S.from=false;S.receipt=false;}
     else if(name==='ReceiptScreen'){S.receipt=true;}
     else if(name==='ProductScreen'&&S.receipt&&S.from){
      S.receipt=false;S.from=false;
      var rem=remaining(comp);
      var go=rem>=0?rem>0:S.count>1;
      L('after receipt','remaining',rem,'rowsWhenLeft',S.count,go?'-> list':'-> POS');
      S.last='after receipt: remaining '+rem+(go?' -> list':' -> POS');
      if(go){name='TicketScreen';props=undefined;}
     }
     S.cur=name;
    }
   }catch(e){}
   return orig.call(this,name,props);
  };
  p.__posxHistPatched=1;
  S.patched=true;st('ok');
  L('patched');
  return true;
 }catch(e){L('patch failed',e&&e.message);return false;}
}
var DELAYS=[500,1000,2000,4000,8000,16000,32000,60000];
function boot(i){
 i=i||0;
 if(S.patched)return;
 if(!document.body){return setTimeout(function(){boot(i);},300);}
 var c=findChrome();
 if(c&&patch(c))return;
 if(i<DELAYS.length){return setTimeout(function(){boot(i+1);},DELAYS[i]);}
 L('chrome not found');
}
var go=function(){if(!document.body)return setTimeout(go,300);boot(0);};
go();
window.__posxHist={state:S,patched:function(){return S.patched;}};
})();
}
