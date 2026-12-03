// Purchase-order product search that follows the POS search rules.
// The matching functions below are copied from search.main.js by build_po.py (same code, same rules).
// Read-only: it only reads product data and answers the product dropdown. It never writes anything.
(function(){
if(window.__posxPoLoader)return;window.__posxPoLoader=1;
var EVT='posx-po',ATTR='data-posx-po',want=true;
var NC={},CMC={};
function norm(s){s=String(s||'');if(!/[^\x00-\x7F]/.test(s))return s.toLowerCase().replace(/\s+/g,' ').trim();try{s=s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g,'');}catch(e){}s=s.replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647');return s.toLowerCase().replace(/\s+/g,' ').trim();}
function ps(s){s=s.replace(/(^|[^a-z0-9])(box|unit|pill)(?![a-z0-9])/g,'$1').replace(/\(\s*\)/g,'');return s.replace(/\s+/g,' ').trim();}
function nameOf(p){return String(p.display_name||p.name||'').replace(/^\s*\[[^\]]*\]\s*/,'');}
function match(n,parts,lead){var first=parts[0],pos;if(lead){pos=n.indexOf(first);if(pos<0)return false;}else{if(n.indexOf(first)!==0)return false;pos=0;}pos+=first.length;for(var k=1;k<parts.length;k++){var ix=n.indexOf(parts[k],pos);if(ix<0)return false;pos=ix+parts[k].length;}return true;}
function nname(p){var c=NC[p.id],d=p.display_name||p.name||'';if(!c||c[0]!==d){c=NC[p.id]=[d,ps(norm(nameOf(p)))];}return c[1];}
function cmInfo(p){var id=p.id,c=CMC[id],dc=p.default_code,bc=p.barcode,mb=p.multi_barcodes;if(!c||c.dc!==dc||c.bc!==bc||c.mb!==mb){c=CMC[id]={dc:dc,bc:bc,mb:mb,lc:String(dc||'').toLowerCase(),lb:String(bc||'').toLowerCase(),arr:mb?String(mb).toLowerCase().split('|'):null};}return c;}
function codeMatch(p,q,parts,lead){if(lead||parts.length!==1)return false;var t=parts[0];if(!t||/\s/.test(t))return false;var c=cmInfo(p);if(c.lc&&c.lc.indexOf(t)===0)return true;if(c.lb&&c.lb.indexOf(t)===0)return true;var a=c.arr;if(a){for(var i=0;i<a.length;i++){if(a[i]&&a[i].trim().indexOf(t)===0)return true;}}return false;}
var COL=null;try{COL=new Intl.Collator();}catch(e){}
function cmpName(a,b){var x=a.display_name||'',y=b.display_name||'';return COL?COL.compare(x,y):x.localeCompare(y);}
// db: {P:{id:product}, list:[products sorted by display_name]}
function makeDb(prods){var P={},list=[];for(var i=0;i<prods.length;i++){var p=prods[i];P[p.id]=p;list.push(p);}var tmp=list.map(function(p){return {p:p,d:p.display_name||''};});tmp.sort(function(x,y){return COL?COL.compare(x.d,y.d):x.d.localeCompare(y.d);});return {P:P,list:tmp.map(function(x){return x.p;})};}
// Same matching as the POS search (mode "all"): name from the start, * and % pieces in order, code/barcode/extra barcodes for one plain word.
// Scanned barcode (one plain code-like word): products whose code/barcode/extra barcode EQUALS it come first,
// and among those the Box record comes before the others (so Enter on the dropdown picks Box). Nothing is removed from the list.
function isBox(p){return /(^|[^a-z0-9])box(?![a-z0-9])/i.test(String(p.display_name||p.name||''));}
function exactCode(p,t){var c=cmInfo(p);if(c.lc===t||c.lb===t)return true;var a=c.arr;if(a){for(var i=0;i<a.length;i++){if(a[i]&&a[i].trim()===t)return true;}}return false;}
function codeLike(q){return q.length>=6&&q.length<=40&&/^[a-z0-9._\-]+$/.test(q);}
function searchScan(db,q,limit){var list=db.list,all=[],t=q;for(var i=0;i<list.length;i++){var p=list[i];if(!p||!p.active)continue;if(!match(nname(p),[q],false)&&!codeMatch(p,q,[q],false))continue;all.push(p);}
var a=[],b=[],c=[];for(var j=0;j<all.length;j++){var x=all[j];if(exactCode(x,t)){if(isBox(x))a.push(x);else b.push(x);}else c.push(x);}
var out=a.concat(b,c);return limit?out.slice(0,limit):out;}
function search(db,query,limit){var q=ps(norm(query));if(!q||q.replace(/[*%]/g,'')==='')return [];var lead=/^[*%]/.test(q);var parts=q.split(/[*%]/).filter(Boolean);if(!lead&&parts.length===1&&parts[0]===q&&codeLike(q))return searchScan(db,q,limit);var out=[],list=db.list;for(var i=0;i<list.length;i++){var p=list[i];if(!p||!p.active)continue;if(!match(nname(p),parts,lead)&&!codeMatch(p,q,parts,lead))continue;out.push(p);if(limit&&out.length>=limit)break;}return out;}
window.__posxPO={makeDb:makeDb,search:search,state:function(){return ST;}};
if(location.pathname.indexOf('/pos')===0)return;
// ---- backend part ----
var ST={ready:false,loading:false,db:null,n:0,ms:0,since:null,last:0,err:null,hits:0,passes:0,tpl:0,hooked:false,failed:false,tries:0,booted:false,full:0,fromCache:false};
function uctx(){try{var r=window.odoo.__WOWL_DEBUG__.root;var env=r.env||r.__owl__.component.env;return Object.assign({},env.services.user.context||{});}catch(e){return {};}}
function rpc(model,method,args,kwargs){kwargs=Object.assign({},kwargs||{});kwargs.context=Object.assign(uctx(),kwargs.context||{});return fetch('/web/dataset/call_kw/'+model+'/'+method,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:model,method:method,args:args||[],kwargs:kwargs||{}}})}).then(function(r){return r.json().then(function(j){if(j.error)throw new Error((j.error.data&&j.error.data.message)||'rpc');return {res:j.result,date:r.headers.get('Date')};});});}
var FIELDS=['name','default_code','barcode','product_tmpl_id','active','display_name'];
function toProd(r,mb){var code=r.default_code||'';var nm=r.name||'';var dn=r.display_name||((code?'['+code+'] ':'')+nm);var t=r.product_tmpl_id;return {id:r.id,display_name:dn,name:nm,default_code:r.default_code||false,barcode:r.barcode||false,multi_barcodes:mb[r.id]||false,product_tmpl_id:t,active:r.active!==false,available_in_pos:true};}
function utc(ms){var d=new Date(ms);function p(n){return n<10?'0'+n:''+n;}return d.getUTCFullYear()+'-'+p(d.getUTCMonth()+1)+'-'+p(d.getUTCDate())+' '+p(d.getUTCHours())+':'+p(d.getUTCMinutes())+':'+p(d.getUTCSeconds());}
function barcodeMap(){return rpc('product.template.barcode','search_read',[[],['product_id','name']],{}).then(function(x){var m={};(x.res||[]).forEach(function(l){if(l.product_id&&l.name){var id=l.product_id[0];m[id]=m[id]?m[id]+'|'+l.name:l.name;}});return m;}).catch(function(){return {};});}
function load(){if(ST.loading)return;ST.loading=true;var t0=performance.now();var srvNow=null;
rpc('product.product','search',[[]],{}).then(function(x){srvNow=x.date?new Date(x.date).getTime():Date.now();var ids=x.res||[];var parts=[];for(var i=0;i<ids.length;i+=2500)parts.push(ids.slice(i,i+2500));return Promise.all([Promise.all(parts.map(function(p){return rpc('product.product','read',[p,FIELDS],{});})),barcodeMap()]);}).then(function(a){var mb=a[1],prods=[];a[0].forEach(function(r){(r.res||[]).forEach(function(x){prods.push(toProd(x,mb));});});var db=makeDb(prods);ST.db=db;ST.n=prods.length;ST.ms=Math.round(performance.now()-t0);ST.since=utc(srvNow-120000);ST.last=Date.now();ST.full=Date.now();ST.ready=true;ST.loading=false;ST.err=null;ST.failed=false;ST.tries=0;toast(null);cachePut();}).catch(function(e){ST.err=String(e&&e.message||e);ST.tries++;if(ST.tries<4){var d=[5000,15000,30000][ST.tries-1];toast('تعذر تحميل المنتجات، إعادة المحاولة خلال '+(d/1000)+' ثانية...');setTimeout(function(){ST.loading=false;load();},d);}else{ST.loading=false;ST.failed=true;toast('تعذر تحميل المنتجات. اكتب في الحقل مرة أخرى لإعادة المحاولة.');}});}
// light refresh: only products changed since the last load/refresh
function refresh(){if(ST.loading||!ST.ready)return;ST.loading=true;var since=ST.since;var srv=null;
rpc('product.product','search',[['|',['write_date','>=',since],['product_tmpl_id.write_date','>=',since]]],{context:{active_test:false}}).then(function(x){srv=x.date?new Date(x.date).getTime():Date.now();var ids=x.res||[];return Promise.all([ids.length?rpc('product.product','read',[ids,FIELDS],{context:{active_test:false}}):{res:[]},barcodeMap()]);}).then(function(a){var mb=a[1],db=ST.db,P=db.P,recs=a[0].res||[];var all=db.list;recs.forEach(function(r){var np=toProd(r,mb);P[np.id]=np;});
// extra barcodes may change without the product changing: refresh them on all products
Object.keys(P).forEach(function(k){var p=P[k],v=mb[p.id]||false;if(p.multi_barcodes!==v)p.multi_barcodes=v;});
if(recs.length){var arr=Object.keys(P).map(function(k){return P[k];});ST.db=makeDb(arr);ST.n=arr.length;}ST.since=utc(srv-120000);ST.last=Date.now();ST.loading=false;ST.err=null;if(recs.length||ST.fromCache)cachePut();}).catch(function(e){ST.loading=false;ST.err=String(e&&e.message||e);});}

function toast(msg){try{var el=document.getElementById('posx-po-toast');if(!msg){if(el)el.remove();return;}if(!el){el=document.createElement('div');el.id='posx-po-toast';el.style.cssText='position:fixed;bottom:18px;left:18px;z-index:99999;background:#7a1f1f;color:#fff;padding:10px 16px;border-radius:6px;font:14px sans-serif;direction:rtl;max-width:360px';(document.body||document.documentElement).appendChild(el);}el.textContent=msg;}catch(e){}}
function idb(){return new Promise(function(res,rej){var r=indexedDB.open('posx_po',1);r.onupgradeneeded=function(){r.result.createObjectStore('c');};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};});}
function ckey(){return 'prods_'+(uctx().lang||'');}
function cachePut(){try{if(!ST.db)return;var snap={prods:ST.db.list,since:ST.since,full:ST.full,ts:Date.now()};idb().then(function(d){d.transaction('c','readwrite').objectStore('c').put(snap,ckey());}).catch(function(){});}catch(e){}}
function cacheGet(){return idb().then(function(d){return new Promise(function(res){var q=d.transaction('c').objectStore('c').get(ckey());q.onsuccess=function(){res(q.result||null);};q.onerror=function(){res(null);};});}).catch(function(){return null;});}
// start once: saved copy first (instant), then update by changed products; full load when there is no copy or it is older than 6 hours
function boot(){if(ST.booted)return;ST.booted=true;ST.loading=true;cacheGet().then(function(c){ST.loading=false;if(c&&c.prods&&c.prods.length&&c.since){ST.db=makeDb(c.prods);ST.n=c.prods.length;ST.since=c.since;ST.full=c.full||0;ST.last=0;ST.fromCache=true;ST.ready=true;if(Date.now()-(c.full||0)>21600000)load();else refresh();}else load();});}
function kick(){if(ST.failed){ST.failed=false;ST.tries=0;ST.loading=false;load();}else if(!ST.booted)boot();}
function emptyList(lim){var out=[],l=ST.db.list;for(var i=0;i<l.length&&out.length<lim;i++){if(l[i]&&l[i].active)out.push(l[i]);}return out;}
function answer(nm,lim){var r=(nm&&String(nm).trim()!=='')?search(ST.db,nm,lim):emptyList(lim);return r.map(function(p){return [p.id,p.display_name];});}
function onForm(){return /model=purchase\.order/.test(location.hash);}
function onProds(){return /model=product\.template/.test(location.hash);}
function findOrm(){try{var r=window.odoo&&odoo.__WOWL_DEBUG__&&odoo.__WOWL_DEBUG__.root;var env=r&&(r.env||(r.component&&r.component.env));if(!env&&r&&r.__owl__&&r.__owl__.component)env=r.__owl__.component.env;return env&&env.services&&env.services.orm;}catch(e){return null;}}
var ORIG=null,ORIGS=null,orm=null;
function wrap(orig){return function(model,method,args,kwargs){try{if(want&&model==='product.product'&&method==='name_search'&&onForm()){var nm=kwargs&&kwargs.name,lim=(kwargs&&kwargs.limit)||8,cancelled=false;kick();var pr=new Promise(function(res){(function go(){if(cancelled)return;if(ST.ready){if(Date.now()-ST.last>120000&&!ST.loading)refresh();ST.hits++;res(answer(nm,lim));}else if(ST.failed){res([]);}else setTimeout(go,150);})();});pr.abort=function(){cancelled=true;};return pr;}}catch(e){ST.err=String(e&&e.message||e);}return orig.apply(this,arguments);};}
function hook(){if(ST.hooked)return true;orm=findOrm();if(!orm||typeof orm.call!=='function')return false;ORIG=orm.call;orm.call=wrap(ORIG);if(orm.silent&&typeof orm.silent.call==='function'){ORIGS=orm.silent.call;orm.silent.call=wrap(ORIGS);}ST.hooked=true;return true;}
function unhook(){try{if(orm&&ORIG)orm.call=ORIG;if(orm&&orm.silent&&ORIGS)orm.silent.call=ORIGS;}catch(e){}ST.hooked=false;}

// Products page of the Purchase app (product.template): replace Odoo's text filter (8 'ilike' leaves on one text) by the POS rules.
var TERMS=['default_code','product_variant_ids.default_code','name','sh_arabic_name','barcode','qr_code','barcode_line_ids','product_variant_ids.barcode'];
function isLeaf(x,f){return Array.isArray(x)&&x.length===3&&x[0]===f&&x[1]==='ilike'&&typeof x[2]==='string';}
function fixDomain(d){if(!Array.isArray(d))return false;var changed=false;var i=0;while(i<d.length){var ok=isLeaf(d[i],TERMS[0]);if(ok&&i>=7){for(var k=0;k<8&&ok;k++){ok=isLeaf(d[i+k],TERMS[k])&&d[i+k][2]===d[i][2];}for(var j=1;j<=7&&ok;j++){ok=d[i-j]==='|';}}else ok=false;
if(ok){var txt=d[i][2];var found=ST.db?search(ST.db,txt,0):[];var seen={},ids=[];found.forEach(function(p){var t=p.product_tmpl_id;var id=Array.isArray(t)?t[0]:t;if(id&&!seen[id]){seen[id]=1;ids.push(id);}});d.splice(i-7,15,['id','in',ids]);i=i-7+1;changed=true;ST.tpl++;}else i++;}return changed;}
function fixBody(b){var j;try{j=JSON.parse(b);}catch(e){return b;}var pr=j&&j.params;if(!pr||pr.model!=='product.template')return b;var kw=pr.kwargs||{};var ctx=kw.context||{};if(!ctx.purchase_product_template)return b;
var ch=false;if(Array.isArray(kw.domain)&&JSON.stringify(kw.domain).indexOf('"active","=",false')<0)ch=fixDomain(kw.domain)||ch;if(pr.args&&Array.isArray(pr.args[0])&&pr.args[0].length&&(Array.isArray(pr.args[0][0])||typeof pr.args[0][0]==='string')&&JSON.stringify(pr.args[0]).indexOf('"active","=",false')<0)ch=fixDomain(pr.args[0])||ch;
return ch?JSON.stringify(j):b;}
function hookXhr(){if(XMLHttpRequest.prototype.__posxPO)return;XMLHttpRequest.prototype.__posxPO=1;var S0=XMLHttpRequest.prototype.send,A0=XMLHttpRequest.prototype.abort;XMLHttpRequest.prototype.abort=function(){this.__posxAb=true;return A0.apply(this,arguments);};XMLHttpRequest.prototype.send=function(b){try{if(want&&typeof b==='string'&&b.indexOf('product.template')>-1&&b.indexOf('ilike')>-1&&b.indexOf('purchase_product_template')>-1&&location.pathname.indexOf('/pos')!==0){var self=this;kick();if(ST.ready){if(Date.now()-ST.last>120000&&!ST.loading)refresh();b=fixBody(b);}else if(ST.failed){b=fixBody(b);}else{(function go(){if(self.__posxAb)return;if(ST.ready||ST.failed){try{S0.call(self,fixBody(b));}catch(e){}}else setTimeout(go,150);})();return;}}}catch(e){ST.err=String(e&&e.message||e);}return S0.call(this,b);};}
hookXhr();
var tries=0;(function wait(){if(hook()||++tries>200)return;setTimeout(wait,300);})();
// preload when any backend page opens
(function pre(){try{if(want&&ST.hooked&&document.readyState!=='loading'&&!ST.booted)boot();}catch(e){}if(!ST.booted)setTimeout(pre,1500);})();
window.addEventListener(EVT,function(e){want=e.detail!=='off';if(!want)unhook();else hook();});
want=document.documentElement.getAttribute(ATTR)!=='off';
})();
