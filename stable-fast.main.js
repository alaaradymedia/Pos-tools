// Fast item load. Switch: data-posx-fast ("off" = original loader, nothing changed).
// What it does, in the order the POS asks:
//  1. At page start it already asks for the branch stock (one request) and reads the saved item list,
//     so neither waits for the POS to finish its own start-up.
//  2. The POS asks for the items page by page; every page is answered from the saved copy at once.
//  3. In the background it asks what changed since the saved copy, adds those items to the POS and redraws.
// If anything fails, the original request goes to the server untouched.
(function(){
if(window.__posxFastBoot)return;window.__posxFastBoot=1;
// Nothing runs during page load. Wait until the POS has drawn its own login screen, then start.
var __rt=0;
function __ready(){try{return !!(document.body&&window.odoo&&odoo.pos_session_id);}catch(e){return false;}}
(function __wait(){if(__ready()){__boot();return;}if(++__rt<12000)setTimeout(__wait,100);})();
function __boot(){
if(window.__posxFast)return;window.__posxFast=1;window.__posxReadyAt=performance.now();
var H=document.documentElement,PM='/pos.session/get_pos_ui_product_product_by_params',QM='/pos.session/get_pos_ui_stock_quant_by_params';
var MARGIN=10*60*1000,MAXAGE=7*864e5,T0=performance.now();
var DOM=[['sale_ok','=',true],['available_in_pos','=',true]];
var CFG=+((location.search.match(/config_id=(\d+)/)||[])[1]||0),KEY='cfg'+CFG;
function on(){return H.getAttribute('data-posx-fast')!=='off';}
function st(s){try{H.setAttribute('data-posx-fast-status',s);}catch(e){}}
function sec(){return ((performance.now()-T0)/1000).toFixed(1)+'s';}
// ---- saved copy on this device
function idb(){return new Promise(function(res,rej){try{var r=indexedDB.open('posx_fast',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};}catch(e){rej(e);}});}
function idbGet(k){return idb().then(function(d){return new Promise(function(res,rej){var q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=function(){res(q.result);};q.onerror=function(){rej(q.error);};});});}
function idbSet(k,v){return idb().then(function(d){return new Promise(function(res,rej){var t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=function(){res();};t.onerror=function(){rej(t.error);};});});}
// ---- server calls, same endpoints the POS uses
function rpc(model,method,args){return fetch('/web/dataset/call_kw/'+model+'/'+method,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:model,method:method,args:args,kwargs:S.kw}})}).then(function(r){var d=r.headers.get('Date');return r.json().then(function(j){if(j.error)throw new Error('rpc');return {res:j.result,date:d?new Date(d).getTime():Date.now()};});});}
function utc(ms){return new Date(ms).toISOString().slice(0,19).replace('T',' ');}
function findPos(){try{var root=odoo.__WOWL_DEBUG__.root,found=null;(function w(n,d){if(!n||found||d>14)return;var c=n.component;if(c&&c.env&&c.env.pos&&c.env.pos.db){found=c.env.pos;return;}var ch=n.children||{};for(var k in ch)w(ch[k],d+1);})(root.__owl__,0);return found;}catch(e){return null;}}
function findPW(){try{var root=odoo.__WOWL_DEBUG__.root,found=null;(function w(n,d){if(!n||found||d>30)return;var c=n.component;if(c&&('productsToDisplay' in c)){found=c;return;}var ch=n.children||{};for(var k in ch)w(ch[k],d+1);})(root.__owl__,0);return found;}catch(e){return null;}}
function strs(arr){var o=new Array(arr.length);for(var i=0;i<arr.length;i++)o[i]=JSON.stringify(arr[i]);return o;}
// Background work (changes since last open, stock figures, the rest of the first page) waits until the cashier is chosen, so the cashier step is the POS's own.
var LQ=[],LD=0;function later(f){if(LD)setTimeout(f,0);else LQ.push(f);}
function chk(c,i){try{var o=JSON.parse(c.strs[i]);return o&&o.id===c.ids[i]&&('display_name' in o)&&('lst_price' in o);}catch(e){return false;}}
function goodCopy(c,off,lim){var n=c.ids.length;if(!n||c.strs.length!==n)return false;var sl=c.strs.slice(off,off+lim);if(!sl.length||sl.length!==Math.min(lim,n-off))return false;return chk(c,0)&&chk(c,n-1)&&chk(c,n>>1);}
function verify(){try{var pos=findPos();if(!pos||!pos.db||!pos.db.product_by_id||S.servedN<50)return;var n=0,k;for(k in pos.db.product_by_id){if(++n>=50)break;}if(n>=50)return;rpc('pos.session','get_pos_ui_product_product_by_params',[S.sid,{offset:0,limit:S.pl||5000}]).then(function(r){var p2=findPos();if(p2&&r.res.length){p2._loadProductProduct(r.res);var w=findPW();if(w)w.render();}st('repaired '+r.res.length);}).catch(function(){});}catch(e){}}
function release(){if(LD)return;LD=1;setTimeout(verify,3500);var q=LQ;LQ=[];for(var i=0;i<q.length;i++){try{q[i]();}catch(e){}}}
setTimeout(release,120000);
var S={servedN:0,pl:0,kw:{},sid:null,limit:5000,cacheP:null,Q:null,loc:null,done:0,pageFn:null,all:null};
// ---- start both things immediately, before the POS asks for anything
S.cacheP=idbGet(KEY).catch(function(){return null;}).then(function(c){return (c&&c.v===3&&c.ids&&c.strs&&c.ids.length>1000&&c.ids.length===c.strs.length&&Date.now()-c.ts<MAXAGE)?c:null;});
function needSid(){
  var tries=0;
  (function look(){
    var sid=window.odoo&&odoo.pos_session_id;
    if(sid){S.sid=sid;return;}
    if(++tries<300)setTimeout(look,100);
  })();
}
function locGo(){
  if(S.loc)return Promise.resolve(S.loc);
  var p=findPos();if(p&&p.config&&p.config.location_id){S.loc=p.config.location_id[0];return Promise.resolve(S.loc);}
  if(!CFG)return Promise.reject(1);
  return rpc('pos.config','read',[[CFG],['location_id']]).then(function(r){var l=r.res&&r.res[0]&&r.res[0].location_id;if(!l)throw 1;S.loc=l[0];return S.loc;});
}
function quantGo(){
  if(S.Q||!S.sid)return S.Q;
  S.Q=locGo().then(function(loc){return rpc('pos.session','get_pos_ui_stock_quant_by_params',[S.sid,{domain:[['location_id','=',loc]]}]).then(function(r){return r.res;});});
  S.Q.catch(function(){S.Q=null;});
  return S.Q;
}
// ---- first ever open: all pages at the same time
function fromServer(pre){
  st('load');
  var idsP=rpc('product.product','search',[DOM]);
  var pg={};function page(i){if(!pg[i])pg[i]=rpc('pos.session','get_pos_ui_product_product_by_params',[S.sid,{offset:i*S.limit,limit:S.limit}]).then(function(r){return {s:strs(r.res),i:r.res.map(function(p){return p.id;})};});return pg[i];}
  S.pageFn=page;
  if(pre){
    pg[0]=Promise.resolve(pre);
    var save=function(ids,ss,d){return idbSet(KEY,{v:3,ids:ids,strs:ss,srv:d,ts:Date.now()}).catch(function(){});};
    return idsP.then(function(r){
      save(pre.i,pre.s,r.date);
      var n=Math.ceil(r.res.length/S.limit),ids=pre.i.slice(),ss=pre.s.slice(),seq=Promise.resolve();
      for(var i=1;i<n;i++)(function(i){seq=seq.then(function(){return page(i).then(function(x){ids=ids.concat(x.i);ss=ss.concat(x.s);});});})(i);
      return seq.then(function(){save(ids,ss,r.date);st('ok full '+ss.length+' '+sec());return {ids:ids,strs:ss};});
    });
  }
  for(var i=0;i<4;i++)page(i);
  idsP.then(function(r){var n=Math.ceil(r.res.length/S.limit);for(var i=4;i<n;i++)page(i);});
  return idsP.then(function(r){
    var n=Math.max(1,Math.ceil(r.res.length/S.limit)),ps=[];for(var i=0;i<n;i++)ps.push(page(i));
    return Promise.all(ps).then(function(all){
      var ss=[].concat.apply([],all.map(function(x){return x.s;})),ids=[].concat.apply([],all.map(function(x){return x.i;}));
      var out={ids:ids,strs:ss};
      setTimeout(function(){idbSet(KEY,{v:3,ids:ids,strs:ss,srv:r.date,ts:Date.now()}).catch(function(){});},4000);
      st('ok full '+ss.length+' '+sec());return out;
    });
  });
}
// ---- no saved copy: give the POS a small first batch now, the rest of its page in the background
var FIRST=300;
function coldFirst(lim){
  return rpc('pos.session','get_pos_ui_product_product_by_params',[S.sid,{offset:0,limit:FIRST}]).then(function(r){
    var first=r.res;
    var restP=new Promise(function(res,rej){later(function(){rpc('pos.session','get_pos_ui_product_product_by_params',[S.sid,{offset:FIRST,limit:lim-FIRST}]).then(res,rej);});});
    var tries=0;
    restP.then(function(r2){
      var pre={s:strs(first).concat(strs(r2.res)),i:first.concat(r2.res).map(function(p){return p.id;})};
      (function apply(){
        var pos=findPos();
        if(pos&&pos.db&&pos.db.product_by_id&&first.length&&pos.db.product_by_id[first[0].id]&&S.done){
          try{pos._loadProductProduct(r2.res);var w=findPW();if(w)w.render();}catch(e){}
          S.all=fromServer(pre);
        }else if(++tries<600)setTimeout(apply,200);else S.all=fromServer(pre);
      })();
    }).catch(function(){});
    S.servedN=first.length;return strs(first);
  });
}
// ---- next opens: saved copy at once, changes merged behind it
function merge(c){
  var t=utc(c.srv-MARGIN);
  var have={},ids=c.ids.slice(),ss=c.strs.slice(),i;
  for(i=0;i<ids.length;i++)have[ids[i]]=i;
  var dP=rpc('pos.session','get_pos_ui_product_product_by_params',[S.sid,{domain:DOM.concat(['|',['write_date','>',t],['product_tmpl_id.write_date','>',t]])}]);
  var iP=rpc('product.product','search',[DOM]);
  Promise.all([dP,iP]).then(function(r){
    var ch=r[0].res,idl=r[1].res,chS=strs(ch),added=[];
    for(i=0;i<ch.length;i++){var id=ch[i].id;if(id in have)ss[have[id]]=chS[i];else{have[id]=ids.length;ids.push(id);ss.push(chS[i]);added.push(ch[i]);}}
    var live={};for(i=0;i<idl.length;i++)live[idl[i]]=1;
    var miss=[];for(i=0;i<idl.length;i++)if(!(idl[i] in have))miss.push(idl[i]);
    var fin=function(extra){
      if(extra)for(var j=0;j<extra.length;j++){var id2=extra[j].id;if(!(id2 in have)){have[id2]=ids.length;ids.push(id2);ss.push(JSON.stringify(extra[j]));added.push(extra[j]);}}
      var oi=[],os=[];for(var k=0;k<ids.length;k++){if(live[ids[k]]){oi.push(ids[k]);os.push(ss[k]);}}
      idbSet(KEY,{v:3,ids:oi,strs:os,srv:Math.min(r[0].date,r[1].date),ts:Date.now()}).catch(function(){});
      var upd=ch.slice();if(extra)for(var q2=0;q2<extra.length;q2++)upd.push(extra[q2]);
      if(upd.length){try{var pos=findPos();if(pos&&pos.db&&pos._loadProductProduct){upsert(pos,upd);var w=findPW();if(w)w.render();}}catch(e){}}
      st('ok saved '+oi.length+' +'+ch.length+' '+sec());
    };
    if(!miss.length)return fin(null);
    rpc('pos.session','get_pos_ui_product_product_by_params',[S.sid,{domain:DOM.concat([['id','in',miss]])}]).then(function(m){fin(m.res);}).catch(function(){fin(null);});
  }).catch(function(){st('saved only');});
}
// ---- today's stock figure into each item (the item record carries one of its own)
function fresh(o,quants,off,lim){
  var m={};for(var i=0;i<quants.length;i++){var q=quants[i];if(q.product_id)m[q.product_id[0]]=(m[q.product_id[0]]||0)+(q.available_quantity||0);}
  var sl=o.strs.slice(off,off+lim),id=o.ids.slice(off,off+lim),re=/"qty_available":-?[0-9.eE+-]+/;
  for(var j=0;j<sl.length;j++)sl[j]=sl[j].replace(re,'"qty_available":'+(m[id[j]]||0));
  return sl;
}
// The POS's own add_products skips items it already has, so an edited item needs its fields (and its search entry) updated in place.
var SKIP={id:1,pos:1,applicablePricelistItems:1,product_tmpl_id:1};
function unacc(x){try{return x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}catch(e){return x.toLowerCase();}}
function upsert(pos,recs){
  var db=pos.db,fresh=[],nStr=0,i,k;
  for(i=0;i<recs.length;i++){
    var r=recs[i],p=db.product_by_id[r.id];
    if(!p){fresh.push(r);continue;}
    var oldS=null;try{oldS=db._product_search_string(p);}catch(e){}
    var oldBc=p.barcode;
    for(k in r){if(SKIP[k])continue;var nv=r[k],ov=p[k];if(Array.isArray(nv)!==Array.isArray(ov))continue;if(ov!==null&&nv!==null&&typeof ov!==typeof nv)continue;p[k]=nv;}
    if(oldBc&&oldBc!==p.barcode&&db.product_by_barcode[oldBc]===p)delete db.product_by_barcode[oldBc];
    if(p.barcode)db.product_by_barcode[p.barcode]=p;
    var newS=null;try{newS=db._product_search_string(p);}catch(e){}
    if(oldS!==null&&newS!==null&&oldS!==newS&&nStr<400){
      nStr++;
      var cats=[],c0=p.pos_categ_id?p.pos_categ_id[0]:db.root_category_id;cats.push(c0);
      var an=db.get_category_ancestors_ids(c0)||[];for(var j=0;j<an.length;j++)cats.push(an[j]);
      var o2=unacc(oldS),n2=unacc(newS);
      for(j=0;j<cats.length;j++){var cs=db.category_search_string;if(cs[cats[j]]===undefined)continue;var ix=cs[cats[j]].indexOf(o2);
        if(ix>=0){cs[cats[j]]=cs[cats[j]].slice(0,ix)+n2+cs[cats[j]].slice(ix+o2.length);}else cs[cats[j]]+=n2;}
    }
  }
  if(fresh.length)pos._loadProductProduct(fresh);
}
function qApply(c,quants){try{var m={};for(var i=0;i<quants.length;i++){var q=quants[i];if(q.product_id)m[q.product_id[0]]=(m[q.product_id[0]]||0)+(q.available_quantity||0);}
  var pos=findPos();if(!pos||!pos.db||!pos.db.product_by_id)return;var pb=pos.db.product_by_id,ch=0;
  for(var j=0;j<c.ids.length;j++){var p=pb[c.ids[j]];if(p){var v=m[c.ids[j]]||0;if(p.qty_available!==v){p.qty_available=v;ch=1;}}}
  if(ch){var w=findPW();if(w)w.render();}}catch(e){}}
// ---- answer the POS requests
var XO=XMLHttpRequest.prototype.open,XS=XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.open=function(m,u){try{if(typeof u==='string'&&u.indexOf('check_cashier_of_session')>0&&!LD){var xs=this;xs.addEventListener('loadend',function(){setTimeout(release,1500);});}this.__pxu=(typeof u==='string'&&u.indexOf('/pos.session/get_pos_ui_')>0)?u:null;}catch(e){}return XO.apply(this,arguments);};
function fake(x,text,u){var dp=Object.defineProperty;[['readyState',4],['status',200],['statusText','OK'],['response',text],['responseText',text],['responseURL',u]].forEach(function(p){dp(x,p[0],{value:p[1],configurable:true});});setTimeout(function(){try{x.dispatchEvent(new Event('readystatechange'));x.dispatchEvent(new Event('load'));x.dispatchEvent(new Event('loadend'));}catch(e){}},0);}
XMLHttpRequest.prototype.send=function(b){
  var u=this.__pxu;if(!u||typeof b!=='string'||!on()||S.done)return XS.apply(this,arguments);
  var x=this,a=arguments,d,ar,kind=null;
  try{d=JSON.parse(b);ar=d.params.args[1]||{};
    if(u.indexOf(PM)>0&&ar.offset!=null&&ar.limit&&!ar.domain)kind='p';
    }catch(e){kind=null;}
  if(!kind)return XS.apply(this,arguments);
  var go=function(){
    if(!S.sid)S.sid=d.params.args[0];if(d.params.kwargs&&!S.kwSet){S.kwSet=1;S.kw=d.params.kwargs;}
    if(kind==='p'){
      var lim=ar.limit,off=ar.offset;
      if(S.sid!==d.params.args[0])return Promise.reject(1);
      return S.cacheP.then(function(c){
        S.pl=lim;
        if(c&&!goodCopy(c,off,lim)){c=null;st('copy discarded');}
        if(c){if(!S.merged){S.merged=1;later(function(){merge(c);});}
          if(!S.qMerged){S.qMerged=1;later(function(){var q=quantGo();if(q)q.then(function(all){qApply(c,all);}).catch(function(){});});}
          S.servedN=Math.min(lim,c.ids.length-off);return Promise.resolve(c.strs.slice(off,off+lim));}
        if(!S.all&&!S.coldStarted&&off===0&&lim>FIRST){S.coldStarted=1;return coldFirst(lim);}
        if(S.coldStarted)return Promise.reject(1);
        if(!S.all)S.all=fromServer();
        return S.pageFn(off/lim).then(function(x2){return x2.s;});
      });
    }
    var set=null,loc=null;
    for(var i=0;i<ar.domain.length;i++){var c=ar.domain[i];if(c[0]==='product_id'&&c[1]==='in')set=c[2];if(c[0]==='location_id'&&c[1]==='=')loc=c[2];}
    if(!set||loc==null)return Promise.reject(1);
    if(!S.loc)S.loc=loc;
    return quantGo().then(function(all){var m={};for(var j=0;j<set.length;j++)m[set[j]]=1;var out=all.filter(function(q){return q.product_id&&m[q.product_id[0]];});fake(x,JSON.stringify({jsonrpc:'2.0',id:d.id,result:out}),u);});
  };
  var ok=function(sl){if(sl.length<ar.limit)S.done=1;fake(x,'{"jsonrpc":"2.0","id":'+d.id+',"result":['+sl.join(',')+']}',u);};
  try{
    if(kind==='p'){go().then(ok).catch(function(){st('original');XS.apply(x,a);});}
    else{go().catch(function(){st('original');try{XS.apply(x,a);}catch(e){}});}
  }catch(e){try{XS.apply(x,a);}catch(e2){}}
};
// ---- show the first rows at once, grow the rest while the screen is idle
var CH={on:0,first:300,step:1200,shown:0,timer:null,og:null,desc:null};
function grow(){
  var w=findPW();if(!w)return;
  var n=0;try{n=CH.og?CH.og.call(w).length:0;}catch(e){}
  if(CH.shown<n){CH.shown=Math.min(n,CH.shown+CH.step);try{w.render();}catch(e){}}
  if(CH.shown<n)CH.timer=setTimeout(grow,120);else CH.timer=null;
}
function chunkInstall(){
  if(CH.on)return;var w=findPW();if(!w)return;
  var pr=Object.getPrototypeOf(w),d=Object.getOwnPropertyDescriptor(pr,'productsToDisplay');
  if(!d||!d.get)return;
  CH.og=d.get;CH.desc=d;CH.on=1;
  Object.defineProperty(pr,'productsToDisplay',{configurable:true,enumerable:d.enumerable,get:function(){
    var list=CH.og.call(this);
    if(!on()||this.searchWord||!list||list.length<=CH.first)return list;
    if(CH.shown>=list.length)return list;
    if(!CH.shown){CH.shown=CH.first;if(!CH.timer)CH.timer=setTimeout(grow,150);}
    return list.slice(0,CH.shown);
  }});
}
setTimeout(needSid,0);
setInterval(function(){if(!CH.on)chunkInstall();},700);
window.__posxFast={status:function(){return H.getAttribute('data-posx-fast-status');},verify:verify,release:release};
}
})();
