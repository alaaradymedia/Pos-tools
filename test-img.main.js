(function(){
// Lazy product pictures: the POS draws cards AND list rows (200 pictures) at once.
// Marking them loading=lazy + decoding=async makes the browser fetch only the ones
// that are on screen (or about to be). Same pictures, same size, same look.
// Read-only: nothing is sent to Odoo. A picture that is on screen always loads.
if(window.__posxImgLoader)return;window.__posxImgLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
function isProd(u){return typeof u==='string'&&u.indexOf('model=product.product')>=0;}
function mark(img){
 try{
  if(img.getAttribute('loading')!=='lazy')img.setAttribute('loading','lazy');
  if(img.getAttribute('decoding')!=='async')img.setAttribute('decoding','async');
 }catch(e){}
}
try{
 var P=HTMLImageElement.prototype,sa=P.setAttribute;
 P.setAttribute=function(n,v){
  try{if(String(n).toLowerCase()==='src'&&isProd(String(v)))mark(this);}catch(e){}
  return sa.apply(this,arguments);
 };
 var d=Object.getOwnPropertyDescriptor(P,'src');
 if(d&&d.set&&d.configurable){
  Object.defineProperty(P,'src',{configurable:true,enumerable:d.enumerable,get:d.get,set:function(v){
   try{if(isProd(String(v)))mark(this);}catch(e){}
   return d.set.call(this,v);
  }});
 }
}catch(e){}
// Fallback for pictures that arrive already carrying a src (cloned / parsed markup).
function fix(n){
 try{
  if(n.nodeType!==1)return;
  if(n.tagName==='IMG'){if(isProd(n.getAttribute('src')||''))mark(n);return;}
  var l=n.querySelectorAll&&n.querySelectorAll('img[src*="model=product.product"]');
  if(l)for(var i=0;i<l.length;i++)mark(l[i]);
 }catch(e){}
}
try{
 new MutationObserver(function(ms){
  for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++)fix(a[j]);}
 }).observe(document.documentElement,{childList:true,subtree:true});
}catch(e){}
})();
