(function(){
// Other-warehouses hint: a tiny "!" before the product name (list and cards).
// Hover shows Oscar / Suzan / Matafy stock (all except the warehouse this POS sells from)
// and the date of the last purchase bill. Read-only. Nothing is written to Odoo.
if(window.__posxWhLoader)return;window.__posxWhLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
var ATTR='data-posx-wh',EVT='posx-wh';
var W={on:false,env:null,wh:null,locWh:null,cur:null,initP:null,mo:null,mt:null,tip:null,cache:{},tries:0,timer:null,css:false};
var NAMES={OSCAR:'\u0623\u0648\u0633\u0643\u0627\u0631',SUZAN:'\u0633\u0648\u0632\u0627\u0646',MATAF:'\u0645\u0637\u0627\u0641\u064A'};
var ORDER=['OSCAR','SUZAN','MATAF'];
var TTL=3*60*1000;
function L(){try{console.log.apply(console,['[POS wh]'].concat([].slice.call(arguments)));}catch(e){}}

// ---- env ----------------------------------------------------------------
function findEnv(){
 try{
  if(W.env&&W.env.pos&&W.env.pos.db)return W.env;
  var found=null,root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
  function walk(n,d){if(!n||found||d>14)return;var c=n.component;if(c&&c.env&&c.env.pos&&c.env.pos.db){found=c.env;return;}var ch=n.children||{};for(var k in ch)walk(ch[k],d+1);}
  if(root)walk(root.__owl__,0);
  if(!found){var apps=window.owl&&window.owl.App&&window.owl.App.apps;if(apps)apps.forEach(function(a){try{var e=a.env||(a.root&&a.root.component&&a.root.component.env);if(!found&&e&&e.pos&&e.pos.db)found=e;}catch(x){}});}
  W.env=found;return found;
 }catch(e){return null;}
}

// ---- rpc (same session as the POS page, read methods only) ----------------
async function call(model,method,args,kwargs){
 var r=await fetch('/web/dataset/call_kw/'+model+'/'+method,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({jsonrpc:'2.0',method:'call',params:{model:model,method:method,args:args,kwargs:kwargs||{}}})});
 var j=await r.json();
 if(j.error)throw new Error((j.error.data&&j.error.data.message)||j.error.message||'rpc');
 return j.result;
}

// ---- warehouses ----------------------------------------------------------
function init(){
 if(W.initP)return W.initP;
 W.initP=(async function(){
  var env=findEnv();if(!env)throw new Error('no env');
  var whs=await call('stock.warehouse','search_read',[[]],{fields:['name','code'],context:{active_test:false}});
  var locs=await call('stock.location','search_read',[[['usage','=','internal']]],{fields:['warehouse_id'],context:{active_test:false}});
  var byId={};whs.forEach(function(w){byId[w.id]=w;});
  var lw={};locs.forEach(function(l){if(l.warehouse_id)lw[l.id]=l.warehouse_id[0];});
  W.wh=byId;W.locWh=lw;
  var cl=env.pos&&env.pos.config&&env.pos.config.location_id;var cid=cl&&(Array.isArray(cl)?cl[0]:cl);
  W.cur=cid&&lw[cid]?lw[cid]:null;
  return true;
 })();
 W.initP.catch(function(){W.initP=null;});
 return W.initP;
}
function whName(w){var c=String(w.code||'').toUpperCase();return NAMES[c]||w.name;}
function targets(){
 var ids=Object.keys(W.wh).map(Number).filter(function(i){return i!==W.cur;});
 ids.sort(function(a,b){var x=ORDER.indexOf(String(W.wh[a].code||'').toUpperCase()),y=ORDER.indexOf(String(W.wh[b].code||'').toUpperCase());return (x<0?9:x)-(y<0?9:y);});
 return ids;
}

// ---- number formatting ---------------------------------------------------
function boxWord(n){return n===1?'\u0639\u0644\u0628\u0629':n===2?'\u0639\u0644\u0628\u062A\u064A\u0646':(n>=3&&n<=10)?n+' \u0639\u0644\u0628':n+' \u0639\u0644\u0628\u0629';}
function stripWord(n){return n===1?'\u0634\u0631\u064A\u0637':n===2?'\u0634\u0631\u064A\u0637\u064A\u0646':(n>=3&&n<=10)?n+' \u0634\u0631\u0627\u0626\u0637':n+' \u0634\u0631\u064A\u0637';}
function pillWord(n){return n===1?'\u0642\u0631\u0635':n===2?'\u0642\u0631\u0635\u064A\u0646':(n>=3&&n<=10)?n+' \u0627\u0642\u0631\u0627\u0635':n+' \u0642\u0631\u0635';}
// variants: [{id,display_name,ratio}], qty: {variantId: quantity} for one warehouse.
// Returns text, or null when it cannot be computed reliably.
function compute(variants,qty){
 var baseQ=0,baseSeen=false,levels={},bad=false;
 var allZero=true;for(var kq in qty){if(qty[kq])allZero=false;}if(allZero)return '\u0644\u0627 \u064A\u0648\u062C\u062F';
 variants.forEach(function(v){
  var q=qty[v.id]||0,r=Number(v.ratio)||0,isBox=/\(\s*box\s*\)\s*$/i.test(v.display_name||'');
  if(isBox){ if(baseSeen&&baseQ&&q){bad=true;} baseSeen=true; baseQ+=q; return; }
  if(r>1){var k=String(r);var lv=levels[k]||(levels[k]={r:r,q:0,pill:false});lv.q+=q;if(/\(\s*pill\s*\)\s*$/i.test(v.display_name||''))lv.pill=true;return;}
  if(q)bad=true; // stock sitting in a variant with no usable ratio
 });
 if(bad){ if(variants.length===1&&!/\(\s*(box|pill|unit)\s*\)\s*$/i.test(variants[0].display_name||'')&&!(Number(variants[0].ratio)>1)){var sq=qty[variants[0].id]||0;return sq>0?String(sq):'\u0644\u0627 \u064A\u0648\u062C\u062F';} return null; }
 var lvs=Object.keys(levels).map(function(k){return levels[k];}).sort(function(a,b){return a.r-b.r;});
 if(lvs.length>=2)lvs[lvs.length-1].pill=true;
 if(!Number.isInteger(baseQ))return null;
 for(var i=0;i<lvs.length;i++){if(!Number.isInteger(lvs[i].q))return null;}
 if(!lvs.length){ if(baseQ<0)return null; return baseQ===0?'\u0644\u0627 \u064A\u0648\u062C\u062F':boxWord(baseQ); }
 var S=lvs[lvs.length-1].r;
 for(var j=0;j<lvs.length;j++){if(S%lvs[j].r!==0)return null;}
 var T=baseQ*S;
 for(var m=0;m<lvs.length;m++)T+=lvs[m].q*(S/lvs[m].r);
 if(T<0)return null;
 if(T===0)return '\u0644\u0627 \u064A\u0648\u062C\u062F';
 var boxes=Math.floor(T/S),rem=T-boxes*S,cnt=[];
 for(var n=0;n<lvs.length;n++){var unit=S/lvs[n].r;var c=Math.floor(rem/unit);rem-=c*unit;cnt.push(c);}
 var last=-1;for(var z=0;z<cnt.length;z++){if(cnt[z]>0)last=z;}
 var parts=[];if(boxes>0)parts.push(boxWord(boxes));
 for(var y=0;y<cnt.length;y++){if(cnt[y]>0)parts.push(lvs[y].pill?pillWord(cnt[y]):stripWord(cnt[y]));}
 if(!parts.length)return '\u0644\u0627 \u064A\u0648\u062C\u062F';
 return parts.join(' \u0648');
}
function fmtDate(s){var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');return m?(+m[3])+'/'+(+m[2])+'/'+m[1]:null;}

// ---- per-item data -------------------------------------------------------
async function lastBillDate(vids,wid){
 var lines=await call('purchase.order.line','search_read',[[['product_id','in',vids],['order_id.state','in',['purchase','done']],['order_id.picking_type_id.warehouse_id','=',wid],['qty_received','>',0]]],{fields:['invoice_lines'],order:'date_order desc, id desc',limit:15});
 var il=[];lines.forEach(function(l){(l.invoice_lines||[]).forEach(function(i){il.push(i);});});
 if(!il.length)return null;
 var ml=await call('account.move.line','read',[il,['move_id']],{});
 var mids={};ml.forEach(function(x){if(x.move_id)mids[x.move_id[0]]=1;});
 var ids=Object.keys(mids).map(Number);if(!ids.length)return null;
 var mv=await call('account.move','read',[ids,['invoice_date','state','move_type']],{});
 var best=null;mv.forEach(function(m){if(m.state==='posted'&&m.move_type==='in_invoice'&&m.invoice_date&&(!best||m.invoice_date>best))best=m.invoice_date;});
 return best;
}
async function loadItem(tid){
 await init();
 var tg=targets();
 var variants=await call('product.product','search_read',[[['product_tmpl_id','=',tid]]],{fields:['display_name','ratio'],context:{active_test:false}});
 var vids=variants.map(function(v){return v.id;});
 var res={rows:[]};
 var locIds=Object.keys(W.locWh).map(Number).filter(function(l){return tg.indexOf(W.locWh[l])>=0;});
 var quants=locIds.length?await call('stock.quant','search_read',[[['product_id','in',vids],['location_id','in',locIds]]],{fields:['product_id','location_id','quantity'],context:{active_test:false}}):[];
 var dates=await Promise.all(tg.map(function(w){return lastBillDate(vids,w).catch(function(){return undefined;});}));
 tg.forEach(function(w,i){
  var qty={};quants.forEach(function(q){if(W.locWh[q.location_id[0]]===w){var id=q.product_id[0];qty[id]=(qty[id]||0)+q.quantity;}});
  var txt=compute(variants,qty);
  var d=dates[i];
  res.rows.push({name:whName(W.wh[w]),text:txt,date:d===undefined?'x':fmtDate(d)});
 });
 return res;
}
function getItem(tid){
 var c=W.cache[tid];
 if(c&&Date.now()-c.t<TTL)return c.p;
 var p=loadItem(tid);W.cache[tid]={t:Date.now(),p:p};
 p.catch(function(){delete W.cache[tid];});
 return p;
}

// ---- tooltip ---------------------------------------------------------------
function tipEl(){
 if(W.tip&&W.tip.parentNode)return W.tip;
 var d=document.createElement('div');d.id='__posxWhTip';d.setAttribute('dir','rtl');
 d.style.cssText='position:fixed;display:none;z-index:2147483002;background:rgba(0,0,0,.74);color:#fff;border-radius:6px;padding:7px 11px;font:500 13px/1.75 Roboto,"Segoe UI",Tahoma,Arial,sans-serif;white-space:nowrap;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.22)';
 (document.body||document.documentElement).appendChild(d);W.tip=d;return d;
}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return c==='&'?'&amp;':c==='<'?'&lt;':'&gt;';});}
function fill(res,err){
 var t=tipEl();
 if(err){t.innerHTML='<div>\u063A\u064A\u0631 \u0645\u062A\u0627\u062D</div>';return;}
 if(res==='loading'){t.innerHTML='<div>...</div>';return;}
 if(res==='nocur'){t.innerHTML='<div>\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u062F\u064A\u062F \u0641\u0631\u0639 \u0627\u0644\u0643\u0627\u0634\u064A\u0631</div>';return;}
 t.innerHTML=res.rows.map(function(r){
  var d=r.date==='x'?'\u063A\u064A\u0631 \u0645\u062A\u0627\u062D':(r.date||'\u2014');
  return '<div><span style="font-weight:700">'+esc(r.name)+':</span> '+(r.text===null?'\u2014':esc(r.text))+' <span style="opacity:.8;margin-right:8px;direction:ltr;unicode-bidi:isolate;display:inline-block">'+esc(d)+'</span></div>';
 }).join('');
}
function place(icon){
 var t=W.tip,r=icon.getBoundingClientRect();t.style.display='block';
 var w=t.offsetWidth,h=t.offsetHeight,vw=window.innerWidth,vh=window.innerHeight;
 var x=r.right-w;if(x<4)x=4;if(x+w>vw-4)x=vw-w-4;
 var y=r.bottom+6;if(y+h>vh-4)y=Math.max(4,r.top-h-6);
 t.style.left=Math.round(x)+'px';t.style.top=Math.round(y)+'px';
}
var HOVER=0;
function show(icon,tid){
 var my=++HOVER;fill('loading');place(icon);
 init().then(function(){
  if(my!==HOVER)return;
  if(W.cur==null){fill('nocur');place(icon);return;}
  return getItem(tid).then(function(res){if(my!==HOVER)return;fill(res);place(icon);});
 }).catch(function(e){if(my!==HOVER)return;L('error',e&&e.message);fill(null,true);place(icon);});
}
function hide(){HOVER++;if(W.tip)W.tip.style.display='none';}

// ---- icons -----------------------------------------------------------------
var ICON_CSS='display:inline-block!important;width:11px!important;height:11px!important;min-width:11px!important;box-sizing:border-box!important;border:1px solid #9aa3ad!important;border-radius:50%!important;font:700 8px/9px Arial,sans-serif!important;text-align:center!important;color:#9aa3ad!important;background:transparent!important;opacity:.8;margin:0 4px!important;padding:0!important;vertical-align:1px!important;cursor:default;direction:ltr;unicode-bidi:isolate;position:static!important;float:none!important;text-indent:0!important;letter-spacing:0!important;text-transform:none!important';
function pidOf(row){var v=row.getAttribute('data-product-id');return v?Number(v):null;}
function tmplOf(pid){
 try{var p=W.env&&W.env.pos&&W.env.pos.db&&W.env.pos.db.product_by_id[pid];if(!p)return null;var t=p.product_tmpl_id;t=Array.isArray(t)?t[0]:t;return t||null;}catch(e){return null;}
}
function nameHost(row){
 if(row.tagName==='TR'){
  var pid=pidOf(row),p=pid&&W.env&&W.env.pos.db.product_by_id[pid],dn=p?String(p.display_name||'').trim():'';
  var tds=row.children;
  if(dn){for(var i=0;i<tds.length;i++){var tx=(tds[i].textContent||'').replace('!','').trim();if(tx===dn||tx===dn.replace(/^\s*\[[^\]]*\]\s*/,''))return tds[i];}}
  return tds.length>1?tds[1]:null;
 }
 return row.querySelector('.product-name');
}
function strongDir(s){
 for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);
  if((c>=0x41&&c<=0x5A)||(c>=0x61&&c<=0x7A))return 'ltr';
  if((c>=0x0590&&c<=0x08FF)||(c>=0xFB1D&&c<=0xFDFF)||(c>=0xFE70&&c<=0xFEFF))return 'rtl';}
 return 'ltr';
}
function decorate(row){
 var host=nameHost(row);if(!host)return;
 var ex=host.querySelector('.posx-wh');
 if(ex)return;
 var pid=pidOf(row),tid=tmplOf(pid);if(!tid)return;
 var ic=document.createElement('span');ic.className='posx-wh';ic.textContent='!';ic.setAttribute('aria-hidden','true');ic.setAttribute('style',ICON_CSS);
 ic.addEventListener('mouseenter',function(){ic.style.opacity='1';show(ic,tid);});
 ic.addEventListener('mouseleave',function(){ic.style.opacity='.8';hide();});
 ic.addEventListener('click',function(e){e.stopPropagation();});
 var txt=(host.textContent||'').trim();
 var hd=window.getComputedStyle(host).direction;
 if(strongDir(txt)===hd)host.insertBefore(ic,host.firstChild);else host.appendChild(ic);
 if(row.tagName!=='TR'&&(host.scrollHeight>host.clientHeight+1||host.scrollWidth>host.clientWidth+1)){
  // card name is clipped on one line: pin the icon at the visual start (left edge) of the name box
  if(window.getComputedStyle(host).position==='static')host.style.setProperty('position','relative','important');
  ic.style.setProperty('position','absolute','important');ic.style.setProperty('left','2px','important');
  ic.style.setProperty('top','50%','important');ic.style.setProperty('margin','-5px 0 0 0','important');
 }
}
function scan(){
 W.mt=null;W.ls=performance.now();if(!W.on)return;
 if(!findEnv())return;
 var rows=document.querySelectorAll('tr[data-product-id],article.product[data-product-id]');
 for(var i=0;i<rows.length;i++){try{decorate(rows[i]);}catch(e){}}
}
function sched(){if(W.mt||!W.on)return;W.mt=setTimeout(scan,60);}
function fastW(){if(!W.on)return;var n=performance.now();if(n-(W.ls||0)>60){if(W.mt){clearTimeout(W.mt);W.mt=null;}scan();}else sched();}
function removeAll(){
 try{var l=document.querySelectorAll('.posx-wh');for(var i=0;i<l.length;i++)l[i].parentNode.removeChild(l[i]);}catch(e){}
 hide();if(W.tip&&W.tip.parentNode)W.tip.parentNode.removeChild(W.tip);W.tip=null;
}

// ---- on / off --------------------------------------------------------------
function start(){
 if(W.on)return;W.on=true;
 try{
  var ob=function(){if(!document.body)return setTimeout(ob,300);W.mo=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.target&&m.target.id==='__posxWhTip')continue;if(m.target&&m.target.classList&&m.target.classList.contains('posx-wh'))continue;fastW();return;}});W.mo.observe(document.body,{childList:true,subtree:true});sched();};
  ob();
 }catch(e){}
 if(!W.timer)W.timer=setInterval(function(){if(W.on)sched();},2000);
}
function stop(){
 W.on=false;
 if(W.mo){try{W.mo.disconnect();}catch(e){}W.mo=null;}
 if(W.mt){clearTimeout(W.mt);W.mt=null;}
 if(W.timer){clearInterval(W.timer);W.timer=null;}
 removeAll();
}
function sync(v){if(v==='off')stop();else start();}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
window.__posxWh={compute:compute,fmtDate:fmtDate,scan:scan,state:W,item:getItem,start:start,stop:stop};
})();
