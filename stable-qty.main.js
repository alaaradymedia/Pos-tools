(function(){
// Quantity cell keeps the real number on its first line; a second line inside the same cell shows closed boxes + loose remainder (list view only). Switch: popup row "qty".
// For an item whose card has a packaging breakdown (Box + Unit [+ Pill]), the quantity cell of EVERY row of that item
// gets the same second line, e.g. "26 علبة وشريط" (26 closed boxes, 1 loose strip). Items without a breakdown are not touched.
// The total comes from the stock the POS already holds (total_available_quantity of the smallest unit) and the card's own ratios.
// No timer, no polling, no render hook: one MutationObserver that only looks at the rows that were just added or changed.
if(window.__posxQtyLoader)return;window.__posxQtyLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
var ATTR='data-posx-qty',EVT='posx-qty';
var on=false,mo=null,env=null,gen=0,memo=Object.create(null);
function B(n){return n===1?'1\u00A0\u0639\u0644\u0628\u0629':n===2?'\u0639\u0644\u0628\u062A\u064A\u0646':(n>=3&&n<=10)?n+'\u00A0\u0639\u0644\u0628':n+'\u00A0\u0639\u0644\u0628\u0629';}
function S(n){return n===1?'\u0634\u0631\u064A\u0637':n===2?'\u0634\u0631\u064A\u0637\u064A\u0646':(n>=3&&n<=10)?n+'\u00A0\u0634\u0631\u0627\u0626\u0637':n+'\u00A0\u0634\u0631\u064A\u0637';}
function P(n){return n===1?'\u0642\u0631\u0635':n===2?'\u0642\u0631\u0635\u064A\u0646':(n>=3&&n<=10)?n+'\u00A0\u0627\u0642\u0631\u0627\u0635':n+'\u00A0\u0642\u0631\u0635';}
function findEnv(){
 if(env&&env.pos&&env.pos.db)return env;
 var found=null,root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
 function walk(n,d){if(!n||found||d>14)return;var c=n.component;if(c&&c.env&&c.env.pos&&c.env.pos.db){found=c.env;return;}var ch=n.children||{};for(var k in ch)walk(ch[k],d+1);}
 try{if(root)walk(root.__owl__,0);}catch(e){}
 env=found;return env;
}
function num(x){return typeof x==='number'&&!isNaN(x)?x:null;}
// text for one product, or null when it has no breakdown / cannot be computed reliably
function textFor(p,db){
 var m=p.master_variant_id,nm=p.non_master_variant_ids;
 if(!m||!nm||!nm.length)return null;
 var vs=[db.product_by_id[m[0]]];
 for(var i=0;i<nm.length;i++)vs.push(db.product_by_id[nm[i]]);
 var key=m[0]+'';
 var lv=[],small=null,r,q;
 for(i=0;i<vs.length;i++){
  var v=vs[i];if(!v)return null;
  r=Number(v.ratio);q=num(v.total_available_quantity);if(q===null)q=num(v.qty_available);
  if(!(r>=1)||q===null)return null;
  key+='|'+r+':'+q;
  if(r>1)lv.push({r:r,pill:/\(\s*pill\s*\)\s*$/i.test(v.display_name||'')});
  if(!small||r>small.r)small={r:r,q:q};
 }
 if(!lv.length)return null;
 var c=memo[key];if(c!==undefined)return c;
 c=calc(lv,small);memo[key]=c;return c;
}
function calc(lv,small){
 var Sz=small.r,T=small.q;
 if(!Number.isInteger(T)||T<=0)return null;
 lv.sort(function(a,b){return a.r-b.r;});
 for(var i=0;i<lv.length;i++){if(Sz%lv[i].r!==0)return null;}
 if(lv.length>=2)lv[lv.length-1].pill=true;
 var boxes=Math.floor(T/Sz),rem=T-boxes*Sz,parts=[];
 if(boxes>0)parts.push(B(boxes));
 for(var j=0;j<lv.length&&rem>0;j++){var u=Sz/lv[j].r,n=Math.floor(rem/u);rem-=n*u;if(n>0)parts.push(lv[j].pill?P(n):S(n));}
 return parts.length?parts.join(' \u0648'):null;
}
function fix(tr){
 if(tr.__posxG===gen)return;tr.__posxG=gen;
 var td=tr.children&&tr.children[3];if(!td)return;
 var e=findEnv();if(!e)return;
 var db=e.pos.db,p=db.product_by_id[tr.getAttribute('data-product-id')];if(!p)return;
 var t=textFor(p,db),d=td.querySelector(':scope > div.posx-qs');
 if(t===null){if(d)td.removeChild(d);return;}
 if(!d){d=document.createElement('div');d.className='posx-qs';d.style.cssText='font-size:12px;font-weight:400;color:#8a8f98;margin-top:16px;line-height:1.2;text-align:inherit';td.appendChild(d);}
 if(d.textContent!==t)d.textContent=t;
}
function handle(recs){
 try{ run(recs); }finally{ if(mo)mo.takeRecords(); }
}
function run(recs){
 gen++;
 // Only three kinds of change matter: a row added to a table body, the quantity cell (4th) being re-filled, or a whole table body/table added.
 for(var i=0;i<recs.length;i++){
  var r=recs[i],tg=r.target,tn=tg.nodeType===1?tg.tagName:(tg.parentNode?tg.parentNode.tagName:'');
  if(r.type==='characterData'){var td=tg.parentNode;if(td&&td.tagName==='TD'&&td.cellIndex===3&&td.parentNode.hasAttribute&&td.parentNode.hasAttribute('data-product-id'))fix(td.parentNode);continue;}
  if(tn==='TD'){if(tg.cellIndex===3&&tg.parentNode.hasAttribute('data-product-id'))fix(tg.parentNode);continue;}
  if(tn==='TBODY'){
   var a=r.addedNodes;
   for(var j=0;j<a.length;j++){var n=a[j];if(n.nodeType===1&&n.tagName==='TR'&&n.hasAttribute('data-product-id'))fix(n);}
   continue;
  }
  if(tn==='TABLE'||tn==='DIV'){
   var a2=r.addedNodes;
   for(var k=0;k<a2.length;k++){var m=a2[k];if(m.nodeType===1&&(m.tagName==='TBODY'||m.tagName==='TABLE'||(m.tagName==='DIV'&&String(m.className).indexOf('product')>=0))){var rs=m.querySelectorAll('tr[data-product-id]');for(var q=0;q<rs.length;q++)fix(rs[q]);}}
  }
 }
}
function start(){
 if(mo)return;
 var go=function(){
  if(!on||mo)return;
  if(!document.body){setTimeout(go,300);return;}
  mo=new MutationObserver(handle);mo.observe(document.body,{childList:true,subtree:true,characterData:true});
  gen++;var rs=document.querySelectorAll('tr[data-product-id]');for(var i=0;i<rs.length;i++)fix(rs[i]);
 };go();
}
function stop(){
 if(mo){try{mo.disconnect();}catch(e){}mo=null;}
 var x=document.querySelectorAll('div.posx-qs');for(var i=0;i<x.length;i++)x[i].parentNode.removeChild(x[i]);
}
function sync(v){on=(v!=='off');if(on)start();else stop();}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
window.__posxQty={textFor:textFor,calc:calc};
})();
