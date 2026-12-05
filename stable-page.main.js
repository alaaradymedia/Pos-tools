(function(){
// Page size: how many products the screen loads and draws at once (50 when on, 100 when off).
// No UI on the POS screen. The switch lives in the extension popup; the choice is remembered here.
// Only the in-memory page size changes. Nothing is written to Odoo, nothing is sent anywhere.
if(window.__posxPageLoader)return;window.__posxPageLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
var ATTR='data-posx-page',EVT='posx-page';
var KEY='posx-page-size',DEF=50,SIZES=[50,100];
var S={on:false,want:DEF,db:null,mo:null};
function readSize(){
 try{var a=document.documentElement.getAttribute(ATTR);if(a==='off')return 100;if(a==='on')return 50;}catch(e){}
 try{var t=document.documentElement.getAttribute('data-posx-page-size');var tv=parseInt(t,10);if(SIZES.indexOf(tv)>=0)return tv;}catch(e){}
 try{var v=parseInt(localStorage.getItem(KEY),10);return SIZES.indexOf(v)>=0?v:DEF;}catch(e){return DEF;}
}
function saveSize(v){try{localStorage.setItem(KEY,String(v));}catch(e){}}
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
function tick(){
 if(!S.on)return;
 var db=S.db;
 if(!db||!db.product_by_id||!db.product_by_category_id)db=findDb();
 if(db&&db.limit!==S.want)db.limit=S.want;
}
function start(){
 if(S.on)return;S.on=true;
 S.want=readSize();
 apply();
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
 var db=S.db;if(db&&db.limit!==100){try{db.limit=100;}catch(e){}}
}
window.addEventListener('posx-page-size',function(){
 var v=readSize();
 if(v!==S.want){S.want=v;saveSize(v);apply();redraw();}
});
function sync(v){
 var nv=(v==='off')?100:50;
 S.want=nv;saveSize(nv);
 if(!S.on)start();else{apply();redraw();}
}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
})();
