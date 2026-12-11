(function(){
if(window.__posxRf7)return;window.__posxRf7=1;
if(String(location.pathname||'').indexOf('/pos')!==0)return;
function take(ev){try{ev.preventDefault();ev.stopPropagation();}catch(e){}try{ev.stopImmediatePropagation();}catch(e){}}
var SEL='posx-rf-sel';
function css(){
 try{
  if(document.getElementById('posxRfCss'))return;
  var s=document.createElement('style');s.id='posxRfCss';
  s.textContent='.'+SEL+'{outline:2px solid #317faf !important;outline-offset:-2px}'+
   'tr.'+SEL+' td{background:rgb(217,234,246) !important}'+
   '.orderline.'+SEL+'{background:rgb(217,234,246) !important}';
  (document.head||document.documentElement).appendChild(s);
 }catch(e){}
}
function screen(){try{return document.querySelector('.refund_order_screen');}catch(e){return null;}}
function rows(){
 try{
  var s=screen();if(!s)return [];
  var t=s.querySelector('.order-table');if(!t)return [];
  var all=[].slice.call(t.querySelectorAll('tbody tr')),out=[],i;
  for(i=0;i<all.length;i++){if(/\u0637\u0644\u0628/.test(all[i].innerText||''))out.push(all[i]);}
  return out;
 }catch(e){return [];}
}
function cartBox(){
 try{var s=screen();if(!s)return null;return s.querySelector('.order-container')||s.querySelector('.order-scroller')||null;}catch(e){return null;}
}
function lines(){try{var c=cartBox();return c?[].slice.call(c.querySelectorAll('.orderline')):[];}catch(e){return [];}}
function searchBox(){try{var s=screen();return s?s.querySelector('input'):null;}catch(e){return null;}}
function mark(el,on){try{if(on)el.classList.add(SEL);else el.classList.remove(SEL);}catch(e){}}
var selIdx=-1,loadedIdx=-1,inCart=false,lineIdx=0;
function markRow(i){
 var rs=rows();if(i<0||i>=rs.length)return null;
 for(var k=0;k<rs.length;k++)mark(rs[k],k===i);
 var r=rs[i];
 try{r.setAttribute('tabindex','-1');r.focus({preventScroll:true});}catch(e){}
 try{r.scrollIntoView({block:'nearest'});}catch(e){}
 selIdx=i;
 return r;
}
function load(i){
 var rs=rows(),r=rs[i];
 if(!r)return false;
 if(loadedIdx===i)return true;
 try{r.click();}catch(e){return false;}
 loadedIdx=i;lineIdx=0;
 return true;
}
function step(d){
 var rs=rows();if(!rs.length)return false;
 var i=selIdx,n;
 if(i<0||i>=rs.length)n=(d>0?0:rs.length-1);
 else{n=i+d;if(n<0)n=0;if(n>rs.length-1)n=rs.length-1;}
 css();
 markRow(n);
 if(n!==i)load(n);
 setTimeout(function(){try{if(selIdx===n)markRow(n);}catch(e){}},250);
 return true;
}
function markLine(i){
 var ls=lines();if(!ls.length)return false;
 if(i<0)i=0;if(i>ls.length-1)i=ls.length-1;
 for(var k=0;k<ls.length;k++)mark(ls[k],k===i);
 var el=ls[i];
 try{el.setAttribute('tabindex','-1');el.focus({preventScroll:true});}catch(e){}
 try{el.scrollIntoView({block:'nearest'});}catch(e){}
 lineIdx=i;
 return true;
}
function lineStep(d){
 var ls=lines();if(!ls.length)return false;
 var n=lineIdx+d;
 if(n<0)n=0;if(n>ls.length-1)n=ls.length-1;
 return markLine(n);
}
function toCart(){
 if(!cartBox())return false;
 if(selIdx<0){var rs=rows();if(!rs.length)return false;markRow(0);}
 if(selIdx>=0)load(selIdx);
 inCart=true;
 return markLine(0);
}
function backToRows(){
 inCart=false;
 var ls=lines();for(var k=0;k<ls.length;k++)mark(ls[k],false);
 var rs=rows();if(!rs.length)return false;
 var i=selIdx;if(i<0||i>=rs.length)i=0;
 markRow(i);
 return true;
}
window.__posxRf7State=function(){
 try{var rs=rows(),ls=lines(),a=document.activeElement;
  return {rows:rs.length,selIdx:selIdx,loaded:loadedIdx,inCart:inCart,lines:ls.length,lineIdx:lineIdx,
   active:(a?(a.tagName+'.'+String(a.className||'').split(' ').slice(0,2).join('.')):'null')};
 }catch(e){return {err:String(e&&e.message||e)};}
};
window.addEventListener('keydown',function(ev){
 try{
  if(!ev||ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(!screen())return;
  var k=ev.key;
  if(k==='Tab'){
   var sb=searchBox();
   if(sb){inCart=false;try{sb.focus();}catch(e1){}try{if(sb.value&&sb.select)sb.select();else if(sb.setSelectionRange)sb.setSelectionRange(0,0);}catch(e2){}take(ev);}
   return;
  }
  if(k==='ArrowDown'||k==='ArrowUp'){
   var d=(k==='ArrowDown')?1:-1;
   if(inCart){if(lineStep(d))take(ev);}
   else if(step(d))take(ev);
   return;
  }
  if(k==='ArrowRight'){if(!inCart&&toCart())take(ev);return;}
  if(k==='ArrowLeft'){if(inCart&&backToRows())take(ev);return;}
 }catch(e){}
},true);
})();
