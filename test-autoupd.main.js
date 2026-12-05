(function(){
if(window.__posxAutoupd)return;window.__posxAutoupd=1;
if(location.pathname.indexOf('/pos')!==0)return;
var T0=Date.now(),LOG=[],tries=0,started=false,done=false;
function say(m){try{LOG.push(Date.now()-T0+':'+m);console.log('[POS autoupd]',m);}catch(e){}}
window.__posxAutoupdLog=LOG;
function findStore(){
  try{
    var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root,found=null;
    function walk(n,d){if(!n||found||d>30)return;var c=n.component||n;if(c&&c.env&&c.env.pos&&c.env.pos.get_order){found=c.env;return;}var ch=(n.__owl__&&n.__owl__.children)||n.children||{};for(var k in ch)walk(ch[k],d+1);}
    walk(root,0);return found&&found.pos?found.pos:null;
  }catch(e){return null;}
}
function modalOpen(){try{return !!(document.querySelector('.modal.show,.o_dialog,dialog[open],.o_dialog_container .modal,.popup'));}catch(e){return true;}}
function orderAny(pos){
  try{
    if(pos.get_order&&pos.get_order())return 'cur';
    var list=pos.get_order_list&&pos.get_order_list();
    if(list&&list.length)return 'list';
    return '';
  }catch(e){return 'err';}
}
function cartBusy(pos){
  try{
    var cur=pos.get_order&&pos.get_order();
    if(cur&&cur.get_orderlines&&cur.get_orderlines().length)return 'cur';
    var list=(pos.get_order_list&&pos.get_order_list())||[];
    for(var i=0;i<list.length;i++){var o=list[i];if(o&&o.get_orderlines&&o.get_orderlines().length)return 'list';}
    return '';
  }catch(e){return 'err';}
}
function queueBusy(pos){
  try{
    if(!pos.db||typeof pos.db.get_orders!=='function')return Promise.resolve('');
    return Promise.resolve(pos.db.get_orders()).then(function(o){return (o&&o.length)?'q':'';}).catch(function(){return 'qerr';});
  }catch(e){return Promise.resolve('qerr');}
}
function decide(ver,pos){
  if(done)return Promise.resolve('done');
  if(Date.now()-T0>60000){done=true;say('stop old');return Promise.resolve('old');}
  if(!pos)return Promise.resolve('nostore');
  if(modalOpen()){say('blocked modal');return Promise.resolve('modal');}
  var ob=orderAny(pos);if(ob){say('blocked order '+ob);return Promise.resolve('order');}
  var cb=cartBusy(pos);if(cb){say('blocked cart '+cb);return Promise.resolve('cart');}
  return queueBusy(pos).then(function(q){
    if(q){say('blocked queue '+q);return q==='q'?'queue':'queueerr';}
    var key='posx_autoupd_'+ver;
    try{if(sessionStorage.getItem(key)==='1'){done=true;return 'done';}sessionStorage.setItem(key,'1');}catch(e){}
    done=true;say('reload for '+ver);
    try{location.reload();}catch(e){}
    return 'reload';
  });
}
function attempt(ver,pos){
  return decide(ver,pos).then(function(r){
    if(r==='nostore'&&!done&&tries<25){tries++;setTimeout(function(){attempt(ver);},2000);}
    else if(r==='nostore'){say('gave up nostore');}
    else if(r!=='nostore'){say('verdict '+r);}
    return r;
  });
}
function start(ver){
  if(started||done)return;started=true;
  attempt(ver,findStore());
}
window.__posxAutoupdCheck=function(ver,pos){return decide(ver,pos);};
window.__posxAutoupdStore=findStore;
function go(){
  var v=document.documentElement.getAttribute('data-posx-ver-next');
  if(v)start(v);
}
function watch(){
  go();
  try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].attributeName==='data-posx-ver-next'){go();return;}}}).observe(document.documentElement,{attributes:true,attributeFilter:['data-posx-ver-next']});}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
