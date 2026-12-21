/* POS tools: spaces in the product search.
   Two or more spaces in the search box are read as the same separator the search already
   understands as "%", so "cobal   500" finds what "cobal%500" finds. One space, and any text
   without a double space, is left exactly as typed. Nothing here searches, draws or filters:
   the box value is rewritten before the search module reads it, and nothing else is touched. */
(function(){
'use strict';
if(window.__posxSpacePct)return;window.__posxSpacePct=1;
var KEY='spacepct';
function on(){
 try{
  var a=document.documentElement.getAttribute('data-posx-'+KEY);
  if(a==='off')return false;
  if(a==='on')return true;
 }catch(e){}
 try{
  var v=localStorage.getItem('posx-'+KEY);
  if(v==='off')return false;
  if(v==='on')return true;
 }catch(e){}
 return true; /* on by default: tested on the till 21/12/2026 */
}
/* the panel shows a row as open when nothing is stored for it, so the closed default is written
   where the panel reads it: the attribute on <html> and the browser's own copy. */
function markDefault(){
 try{
  var d=document.documentElement;
  if(!d.getAttribute('data-posx-'+KEY))d.setAttribute('data-posx-'+KEY,'on');
  if(!localStorage.getItem('posx-'+KEY))localStorage.setItem('posx-'+KEY,'on');
 }catch(e){}
}
markDefault();
function box(el){
 try{
  if(!el||!el.tagName||String(el.tagName).toLowerCase()!=='input')return null;
  if(!el.closest)return null;
  if(el.closest('.ticket-screen'))return null;          /* the refund/history search is not ours */
  if(el.closest('.pos-search-bar')&&el.closest('.product-screen'))return el;
  if(el.closest('.products-widget-control .pos-search-bar'))return el;
  return null;
 }catch(e){return null;}
}
/* the caret stays where he left it: count the characters that were removed before it */
function fix(el){
 try{
  var v=String(el.value==null?'':el.value);
  if(v.indexOf('  ')<0)return false;
  if(!/[^ \t]/.test(v))return false;   /* spaces alone: nothing to search, leave it */
  var caret=-1;
  try{caret=(typeof el.selectionStart==='number')?el.selectionStart:-1;}catch(e){caret=-1;}
  var nv='',i=0,n=v.length,newCaret=-1;
  while(i<n){
   var c=v.charAt(i);
   if(c===' '||c==='\t'){
    var j=i;while(j<n&&(v.charAt(j)===' '||v.charAt(j)==='\t'))j++;
    if(j-i>=2){
     nv+='%';
     if(caret>=0&&caret>i&&caret<=j)newCaret=nv.length;
    }else{
     nv+=v.slice(i,j);
    }
    i=j;
   }else{
    nv+=c;i++;
   }
  }
  if(nv===v)return false;
  try{
   var d=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value');
   if(d&&d.set)d.set.call(el,nv);else el.value=nv;
  }catch(e){try{el.value=nv;}catch(e2){return false;}}
  if(caret>=0){
   var pos=(newCaret>=0)?newCaret:Math.min(caret,nv.length);
   try{el.setSelectionRange(pos,pos);}catch(e){}
  }
  return true;
 }catch(e){return false;}
}
/* window capture runs before every listener the page or the search module put on document,
   so the search reads the rewritten value whatever version of the search is loaded */
function h(ev){
 try{
  if(!ev)return;
  if(!on())return;
  var el=box(ev.target);
  if(!el)return;
  fix(el);
 }catch(e){}
}
try{window.addEventListener('input',h,true);}catch(e){}
try{window.addEventListener('keyup',h,true);}catch(e){}
try{window.addEventListener('paste',function(){setTimeout(function(){try{var a=document.activeElement;var el=box(a);if(el&&on())fix(el);}catch(e){}},0);},true);}catch(e){}
})();
