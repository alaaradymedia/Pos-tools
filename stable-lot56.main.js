/* 2.14.147 - stamp only.
   nothing of ours runs on the till in this build: no key handling, no focus net, no cart
   restore, no product list work. the only thing it does is put the version number under the
   logo and keep it there, so the number on the screen is the number of the file that is loaded.
   display only, it takes no key and touches nothing else. */
var LOTVER='2.14.147';
window.__posxLotVer=LOTVER;
var VER_RE=/\d+\.\d+\.\d+/;
function stampBadge(){
 try{
  var want='lot56 '+LOTVER;
  var hit=0,i;
  var roots=['.pos-topheader','.pos-logo','.pos-rightheader','.pos-leftheader','header','.o_main_navbar'];
  var scope=null;
  for(i=0;i<roots.length&&!scope;i++){scope=document.querySelector(roots[i]);}
  if(!scope)scope=document.body||document.documentElement;
  if(!scope)return false;
  var walker=document.createTreeWalker(scope,4,null);
  var node,list=[];
  while((node=walker.nextNode())){
   var t=node.nodeValue||'';
   if(!t||t.length>80)continue;
   if(t.indexOf('lot56')>=0)continue;
   if(VER_RE.test(t))list.push(node);
  }
  for(i=0;i<list.length;i++){
   var n=list[i],s=n.nodeValue;
   var only=s.match(/^\s*v?(\d+\.\d+\.\d+)\s*$/);
   if(only){n.nodeValue=want;hit++;continue;}
   var emb=s.match(/^(.*?)(v?\d+\.\d+\.\d+)(.*)$/);
   if(emb&&emb[1].length<30&&emb[3].length<30){n.nodeValue=emb[1]+want+emb[3];hit++;}
  }
  try{ if(document.title!==want)document.title=want; }catch(e){}
  return hit>0;
 }catch(e){ return false; }
}
(function(){
 try{
  var tries=0;
  var t=setInterval(function(){
   tries++;
   try{ stampBadge(); }catch(e){}
   if(tries>240)clearInterval(t);
  },1500);
  if(typeof MutationObserver==='function'&&(document.body||document.documentElement)){
   var pend=0;
   new MutationObserver(function(){
    if(pend)return;
    pend=setTimeout(function(){pend=0;try{stampBadge();}catch(e){}},40);
   }).observe(document.body||document.documentElement,{childList:true,subtree:true,characterData:true});
  }
  setInterval(function(){
   try{ if((document.title||'').indexOf('lot56')<0)stampBadge(); }catch(e){}
  },4000);
 }catch(e){}
})();
