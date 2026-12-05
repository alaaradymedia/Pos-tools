(function(){
// Page size: how many products the screen loads and draws at once (50 by default, 100 on request).
// One small chip next to the stock filter flips it; the choice is remembered in this browser.
// Only the in-memory page size changes. Nothing is written to Odoo, nothing is sent anywhere.
if(window.__posxPageLoader)return;window.__posxPageLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
var ATTR='data-posx-page',EVT='posx-page';
var KEY='posx-page-size',DEF=50,SIZES=[50,100];
var S={on:false,want:DEF,db:null,mo:null,ui:null,btn:null};
var CSS='cursor:pointer;border:1px solid #b0bec5;border-radius:14px;padding:6px 10px;font:inherit;line-height:1.2;white-space:nowrap;background:#fff;color:#37474f';
function L(){try{console.log.apply(console,['[POS page]'].concat([].slice.call(arguments)));}catch(e){}}
function readSize(){try{var v=parseInt(localStorage.getItem(KEY),10);return SIZES.indexOf(v)>=0?v:DEF;}catch(e){return DEF;}}
function saveSize(v){try{localStorage.setItem(KEY,String(v));}catch(e){}}

// ---- find the POS database (same walk the other tools use) ----------------
function findDb(){
 try{
  if(S.db&&S.db.product_by_id&&S.db.product_by_category_id)return S.db;
  var found=null,root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
  function walk(n,d){
   if(!n||found||d>16)return;
   var c=n.component;
   if(c&&c.env&&c.env.pos&&c.env.pos.db&&c.env.pos.db.product_by_id){found=c.env.pos.db;return;}
   var ch=n.children||{};for(var k in ch)walk(ch[k],d+1);
  }
  if(root)walk(root.__owl__,0);
  if(!found){
   var apps=window.owl&&window.owl.App&&window.owl.App.apps;
   if(apps)apps.forEach(function(a){try{var e=a.env||(a.root&&a.root.component&&a.root.component.env);if(!found&&e&&e.pos&&e.pos.db&&e.pos.db.product_by_id)found=e.pos.db;}catch(x){}});
  }
  S.db=found||null;return S.db;
 }catch(e){return null;}
}
function findPw(){
 try{
  var found=null,root=window.odoo&&window.odoo.__WOWL_DEBUG__&&window.odoo.__WOWL_DEBUG__.root;
  function walk(n,d){
   if(!n||found||d>30)return;
   var c=n.component;
   if(c&&('productsToDisplay' in c)&&c.__owl__&&c.__owl__.status===1){found=c;return;}
   var ch=n.children||{};for(var k in ch)walk(ch[k],d+1);
  }
  if(root)walk(root.__owl__,0);
  return found;
 }catch(e){return null;}
}
// Set the size. Returns true when it actually changed the live value.
function apply(){
 var db=findDb();
 if(!db)return false;
 if(db.limit===S.want)return false;
 db.limit=S.want;
 return true;
}
function redraw(){
 try{if(window.__posPrefixSearch&&window.__posPrefixSearch.refresh){window.__posPrefixSearch.refresh();return true;}}catch(e){}
 try{var c=findPw();if(c&&c.render){c.render();return true;}}catch(e){}
 return false;
}

// ---- the chip -------------------------------------------------------------
function label(){return S.want===50?'50 \u0635\u0646\u0641':'100 \u0635\u0646\u0641';}
function paint(){try{if(!S.btn)return;var t=label();if(S.btn.textContent!==t)S.btn.textContent=t;}catch(e){}}
function build(){
 var d=document.createElement('div');
 d.id='__posxPage';
 d.setAttribute('dir','rtl');
 d.style.cssText='display:flex;flex:0 0 auto;gap:5px;align-items:center;margin:3px 10px 5px;justify-self:end;font:600 11.5px/1 Tahoma,Arial,sans-serif;box-sizing:border-box;position:relative;z-index:3';
 var b=document.createElement('button');
 b.type='button';b.setAttribute('data-p','1');b.style.cssText=CSS;
 b.title='\u0639\u062F\u062F \u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629 \u2014 \u0627\u0636\u063A\u0637 \u0644\u0644\u062A\u0628\u062F\u064A\u0644';
 b.textContent=label();
 b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();setSize(S.want===50?100:50);});
 d.appendChild(b);S.btn=b;
 return d;
}
function ensure(){
 try{
  if(S.ui&&S.ui.isConnected){var p=document.querySelectorAll('#__posxPage');if(p.length>1){for(var i=1;i<p.length;i++)if(p[i].parentNode)p[i].parentNode.removeChild(p[i]);}return;}
  var host=document.querySelector('.products-widget-control');
  if(!host)return;
  if(!S.ui)S.ui=document.getElementById('__posxPage')||build();
  var dup=document.querySelectorAll('#__posxPage');
  for(var j=1;j<dup.length;j++)if(dup[j].parentNode)dup[j].parentNode.removeChild(dup[j]);
  host.appendChild(S.ui);
  paint();
 }catch(e){}
}
function setSize(v){
 if(SIZES.indexOf(v)<0)v=DEF;
 S.want=v;saveSize(v);apply();paint();ensure();redraw();
}
function tick(){
 if(!S.on)return;
 var db=S.db;
 if(!db||!db.product_by_id||!db.product_by_category_id)db=findDb();
 if(db&&db.limit!==S.want)db.limit=S.want;
 if(!S.ui||!S.ui.isConnected)ensure();
}

// ---- on / off -------------------------------------------------------------
function start(){
 if(S.on)return;S.on=true;
 S.want=readSize();
 apply();ensure();
 try{
  if(!S.mo&&window.MutationObserver){
   var go=function(){if(!document.body)return setTimeout(go,300);S.mo=new MutationObserver(tick);S.mo.observe(document.body,{childList:true,subtree:true});tick();};
   go();
  }
 }catch(e){}
}
function stop(){
 S.on=false;
 if(S.mo){try{S.mo.disconnect();}catch(e){}S.mo=null;}
 try{var p=document.querySelectorAll('#__posxPage');for(var i=0;i<p.length;i++)if(p[i].parentNode)p[i].parentNode.removeChild(p[i]);}catch(e){}
 S.ui=null;S.btn=null;
 var db=S.db;if(db&&db.limit!==100){try{db.limit=100;}catch(e){}}
}
function sync(v){if(v==='off')stop();else start();}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
window.__posxPage={set:setSize,size:function(){return S.want;},apply:apply,state:S};
})();
