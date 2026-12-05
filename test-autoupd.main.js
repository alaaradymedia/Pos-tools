(function(){
if(window.__posxAutoupd)return;window.__posxAutoupd=1;
if(location.pathname.indexOf('/pos')!==0)return;
var T0=Date.now(),LOG=[];
function say(m){try{LOG.push(Date.now()-T0+':'+m);console.log('[POS autoupd]',m);}catch(e){}}
window.__posxAutoupdLog=LOG;
function findStore(){
  try{
    var root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root,found=null;
    function walk(n,d){if(!n||found||d>14)return;var c=n.component;if(c&&c.env&&c.env.pos)found=c.env.pos;if(n.children)for(var i=0;i<n.children.length&&!found;i++)walk(n.children[i],d+1);}
    walk(root,0);return found;
  }catch(e){return null;}
}
function modalOpen(){
  try{return !!(document.querySelector('.modal.show,.o_dialog,dialog[open],.o_dialog_container .modal,.popup'));}catch(e){return true;}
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
function decide(pos,ver){
  if(Date.now()-T0>60000)return Promise.resolve('old');
  if(!pos)return Promise.resolve('nostore');
  if(modalOpen())return Promise.resolve('modal');
  var cb=cartBusy(pos);if(cb)return Promise.resolve('cart');
  return queueBusy(pos).then(function(q){
    if(q)return q==='q'?'queue':'queueerr';
    var key='posx_autoupd_'+ver;
    try{if(sessionStorage.getItem(key)==='1')return 'done';sessionStorage.setItem(key,'1');}catch(e){}
    say('reload for '+ver);
    try{location.reload();}catch(e){}
    return 'reload';
  });
}
function check(ver,pos){return decide(pos||findStore(),ver).then(function(r){say('verdict '+r);return r;});}
window.__posxAutoupdCheck=check;
window.__posxAutoupdStore=findStore;
var fired=false;
function go(){
  if(fired)return;
  var v=document.documentElement.getAttribute('data-posx-ver-next');
  if(!v)return;
  fired=true;check(v);
}
function watch(){
  go();
  try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].attributeName==='data-posx-ver-next'){go();return;}}}).observe(document.documentElement,{attributes:true,attributeFilter:['data-posx-ver-next']});}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
