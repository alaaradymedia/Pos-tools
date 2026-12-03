if(!window.__posxHistLoader&&location.pathname.indexOf('/pos')===0){window.__posxHistLoader=1;
// Return to Order History (تاريخ الطلب) after saving an order that came from it, while orders remain.
// Order History here is the sh_pos_order_list temp screen (OrderListScreen), opened with
// showTempScreen('OrderListScreen'). Paying a row loads that order into the current order
// (is_edit = true) and goes Payment -> Receipt -> showScreen('ProductScreen') (receipt "next order").
// At that last step, when the order came from Order History and other draft orders are still waiting,
// the same Order History screen is opened again. Only which screen shows next changes: nothing is
// written, no order or payment data is touched. No listeners and no DOM are added.
// Toggle: data-posx-hist ('off' = inactive, unset = ON). Status for the popup: data-posx-hist-status.
// Debug build: the last 5 screen calls are kept in data-posx-hist-trace and window.__posxHist.trace,
// and after a receipt that followed Order History a normal POS notification says what was decided.
(function(){
var S={patched:false,listOpened:false,rcpt:false,rname:null,redit:false,last:''};
var T=[];
function st(v){try{document.documentElement.setAttribute('data-posx-hist-status',v);}catch(e){}}
st('wait');
function L(){try{console.log.apply(console,['[POS hist]'].concat([].slice.call(arguments)));}catch(e){}}
function on(){try{return document.documentElement.getAttribute('data-posx-hist')!=='off';}catch(e){return true;}}
function hms(d){function z(n){return (n<10?'0':'')+n;}return z(d.getHours())+':'+z(d.getMinutes())+':'+z(d.getSeconds());}
function trace(k,n){try{T.push(hms(new Date())+' '+k+' '+n);if(T.length>5)T.shift();document.documentElement.setAttribute('data-posx-hist-trace',T.join(' | '));}catch(e){}}
function curOrder(comp){try{return comp.env.pos.get_order();}catch(e){return null;}}
// draft orders still waiting in Order History, not counting the order that was just paid
function remaining(comp,paidRef){
 try{
  var db=comp.env.pos.db,seen={},n=0,lists=[db.all_display_order||[],db.all_order||[]];
  for(var a=0;a<lists.length;a++)for(var i=0;i<lists[a].length;i++){
   var o=lists[a][i];if(!o||o.state!=='draft')continue;
   var key=o.id||o.pos_reference||o.name;if(seen[key])continue;seen[key]=1;
   if(paidRef&&(o.pos_reference===paidRef||o.name===paidRef))continue;
   n++;
  }
  return n;
 }catch(e){return -1;}
}
function note(comp,msg){try{setTimeout(function(){try{comp.showNotification(msg,5000);}catch(e){}},60);}catch(e){}}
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
function protoWith(comp,fn){var p=Object.getPrototypeOf(comp),g=0;while(p&&g++<20&&!Object.prototype.hasOwnProperty.call(p,fn))p=Object.getPrototypeOf(p);return p;}
function patch(comp){
 try{
  var p=protoWith(comp,'showScreen');
  if(!p)return false;
  if(p.__posxHistPatched){S.patched=true;st('ok');return true;}
  var origS=p.showScreen;
  if(typeof origS!=='function')return false;
  p.showScreen=function(name,props){
   var go=false,rem=-1;
   try{
    trace('screen',name);
    if(on()){
     if(name==='ReceiptScreen'){
      var o=curOrder(comp);S.rcpt=true;S.rname=o&&o.name||null;S.redit=!!(o&&o.is_edit);
     }else if(name==='ProductScreen'&&S.rcpt){
      S.rcpt=false;
      if(S.redit||S.listOpened){
       rem=remaining(comp,S.rname);
       go=S.redit&&rem>0;
       S.last='after receipt: edit='+(S.redit?1:0)+' list='+(S.listOpened?1:0)+' remaining='+rem+(go?' -> history':' -> POS');
       L(S.last);
       note(comp,rem<0?'hist: مش قادر أعرف الطلبات الباقية':(go?'hist: باقي '+rem+' طلب، رجوع لتاريخ الطلب':(S.redit?'hist: مفيش طلبات باقية، شاشة البيع':'hist: الطلب مش جاي من تاريخ الطلب')));
      }
      S.listOpened=false;S.redit=false;S.rname=null;
     }
    }
   }catch(e){}
   var r=origS.call(this,name,props);
   if(go){try{setTimeout(function(){try{trace('tempscreen','OrderListScreen(auto)');comp.showTempScreen('OrderListScreen');}catch(e){L('reopen failed',e&&e.message);}},120);}catch(e){}}
   return r;
  };
  var origT=p.showTempScreen;
  if(typeof origT==='function'){
   p.showTempScreen=function(name,props){
    try{trace('temp',name);if(name==='OrderListScreen')S.listOpened=true;}catch(e){}
    return origT.call(this,name,props);
   };
  }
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
window.__posxHist={state:S,trace:T,patched:function(){return S.patched;}};
})();
}
