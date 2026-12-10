// POS tools loader (2.14.180 package).
// Nothing is packed inside this extension: the tool files come from <channel>-version.json
// and its files on GitHub Pages. The last good copy is kept in this browser, so every page
// load starts instantly with the newest set it already has; a newer set downloads in the
// background and the page reloads itself once when the till is idle (see autoupd below).
(function(){
if(window.__posxLoaderRan)return;window.__posxLoaderRan=1;
var BASE='https://alaaradymedia.github.io/Pos-tools/',KEY='posx_remote_v1';
var ls;try{ls=window.localStorage;ls.getItem('x');}catch(e){return;}
var CH=ls.getItem('posx_channel')==='test'?'test':'stable';
function cmp(a,b){a=String(a).split('.');b=String(b).split('.');for(var i=0;i<3;i++){var x=+a[i]||0,y=+b[i]||0;if(x!==y)return x>y?1:-1;}return 0;}
function ver(v,src){try{document.documentElement.setAttribute('data-posx-ver',v+' '+src);}catch(e){}window.__posxRemote={version:v,source:src,channel:CH};}
var c=null;try{c=JSON.parse(ls.getItem(KEY)||'null');}catch(e){c=null;}
var off=ls.getItem('posx_remote_off')==='1';
function inject(o){
  for(var i=0;i<o.order.length;i++){var n=o.order[i],t=o.files[n];if(typeof t!=='string'||t.length<50)continue;
    try{var s=document.createElement('script');s.textContent=t+'\n//# sourceURL=posx-remote/'+n;(document.head||document.documentElement).appendChild(s);s.remove();}catch(e){}}
}
if(!off&&c&&c.ch===CH&&c.files&&c.order){inject(c);ver(c.ver,'link');}
function get(u){return fetch(u,{cache:'no-store',credentials:'omit'}).then(function(r){if(!r.ok)throw new Error(r.status);return r;});}
function check(){
  if(off)return;
  get(BASE+CH+'-version.json?t='+Date.now()).then(function(r){return r.json();}).then(function(j){
    if(!j||!j.version||!j.files||!j.files.length)return;
    var have=(c&&c.ch===CH&&c.ver)?c.ver:'0';
    if(cmp(j.version,have)<=0)return;
    return Promise.all(j.files.map(function(n){return get(BASE+CH+'-'+n+'?v='+encodeURIComponent(j.version)).then(function(r){return r.text();});})).then(function(txts){
      var files={};for(var i=0;i<j.files.length;i++){var t=txts[i];if(!t||t.length<50)throw new Error('empty '+j.files[i]);try{new Function(t);}catch(e){if(!(e instanceof EvalError))throw e;}files[j.files[i]]=t;}
      var o={ch:CH,ver:j.version,order:j.files,files:files,ts:Date.now()};
      ls.setItem(KEY,JSON.stringify(o));c=o;
      try{document.documentElement.setAttribute('data-posx-ver-next',j.version);}catch(e){}
    });
  }).catch(function(){});
}
function start(){setTimeout(check,3000);setInterval(check,1800000);}
if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();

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
