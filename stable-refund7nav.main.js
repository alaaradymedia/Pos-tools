;/* 2.14.197 gate harness: a module gated through this can be stopped and started again at runtime.
   the module body registers its listeners and intervals inside begin/end, so off means the
   listeners are removed and the intervals cleared, not merely ignored. registrations that a module
   makes a moment after its body ends are still attributed to it, and while it is stopped they are
   refused outright, so a late init cannot sneak a listener back in. */
;(function(){
 var W=window;
 if(W.__posxGateH) return;
 var H=W.__posxGateH={feat:{},cap:null,late:null,lateUntil:0};
 var oWA=W.addEventListener,oDA=document.addEventListener,oWR=W.removeEventListener,oDR=document.removeEventListener,oSI=W.setInterval,oCI=W.clearInterval;
 function tgt(){ if(H.cap&&H.feat[H.cap]) return H.cap; if(H.late&&Date.now()<H.lateUntil&&H.feat[H.late]) return H.late; return null; }
 W.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['w',t,f,c]); if(H.feat[k].active===false) return; } return oWA.call(W,t,f,c); };
 document.addEventListener=function(t,f,c){ var k=tgt(); if(k){ H.feat[k].regs.push(['d',t,f,c]); if(H.feat[k].active===false) return; } return oDA.call(document,t,f,c); };
 W.setInterval=function(f,ms){ var k=tgt(); var rec={f:f,ms:ms,id:null}; if(k&&H.feat[k].active===false){ H.feat[k].ivs.push(rec); return 0; } var id=oSI.call(W,f,ms); rec.id=id; if(k) H.feat[k].ivs.push(rec); return id; };
 function attr(n){ try{ return document.documentElement.getAttribute('data-posx-'+n); }catch(e){ return null; } }
 H.on=function(k){
  var s=H.feat[k]; if(!s) return true;
  if(attr('master')==='off') return false;
  for(var i=0;i<s.attrs.length;i++){ var v=attr(s.attrs[i]); if(v==='off') return false; if(v==='on') return true; }
  return true;
 };
 H.stop=function(k){
  var s=H.feat[k]; if(!s||!s.active) return;
  s.active=false; try{window.__posxLocked=true;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWR.call(W,r[1],r[2],r[3]); else oDR.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ try{ oCI.call(W,s.ivs[j].id); }catch(e){} }
 };
 H.start=function(k){
  var s=H.feat[k]; if(!s||s.active) return;
  s.active=true; try{window.__posxLocked=false;}catch(e){}
  for(var i=0;i<s.regs.length;i++){ var r=s.regs[i]; try{ if(r[0]==='w') oWA.call(W,r[1],r[2],r[3]); else oDA.call(document,r[1],r[2],r[3]); }catch(e){} }
  for(var j=0;j<s.ivs.length;j++){ var v=s.ivs[j]; try{ v.id=oSI.call(W,v.f,v.ms); }catch(e){} }
 };
 H.watch=function(k){
  var s=H.feat[k]; if(!s||s.watched) return; s.watched=true;
  var names=['master'].concat(s.attrs);
  for(var i=0;i<names.length;i++){
   (function(n){ try{ oWA.call(W,'posx-'+n,function(){ if(H.on(k)) H.start(k); else H.stop(k); }); }catch(e){} })(names[i]);
  }
  try{
   var mo=new MutationObserver(function(){ if(H.on(k)) H.start(k); else H.stop(k); });
   mo.observe(document.documentElement,{attributes:true,attributeFilter:names.map(function(n){return 'data-posx-'+n;})});
  }catch(e){}
 };
 H.begin=function(k,attrs){
  if(!H.feat[k]) H.feat[k]={regs:[],ivs:[],active:true,attrs:attrs||[]};
  H.cap=k; H.late=null; H.watch(k); return H;
 };
 H.end=function(k){ H.cap=null; H.late=k; H.lateUntil=Date.now()+5000; if(!H.on(k)) H.stop(k); return H; };
 H.state=function(){ var o={}; for(var k in H.feat){ if(H.feat.hasOwnProperty(k)) o[k]={active:H.feat[k].active,regs:H.feat[k].regs.length,ivs:H.feat[k].ivs.length}; } return o; };
})();
;(function(){ window.__posxGateH.begin("rfnav",["unit"]); })();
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
   /* the returns cart keeps its own blue selection from the till; our marker is an outline, so the
      two can never be read as the same thing and nothing looks chosen before he goes right */
   '.orderline.'+SEL+'{outline:2px solid #317faf !important;outline-offset:-2px;background:transparent !important}'+
   /* he wants nothing looking chosen until he presses Right, and base POS selects line one the
      moment the invoice loads. only the paint is withheld: the till keeps that line selected for
      quantity entry and for the refund itself. */
   /* 2.14.198: the quiet selected line must look like every other line, not like a hole. it used to
      be painted transparent, which on the till's white page is pure white - his words: the refund
      never had items with no background, they all had a grey one. the colour is the same grey the
      module reads off an unselected line (see quietPaint), with rgb(245,245,245) as the fallback. */
   'html.posx-rf-quiet .refund_order_screen .order-container .orderline.selected,'+
   'html.posx-rf-quiet .refund_order_screen .order-container .orderline.selected>td,'+
   'html.posx-rf-quiet .refund_order_screen .order-container .orderline.selected>div'+
   '{background:var(--posx-rf-rowbg,rgb(245,245,245)) !important;'+
   'background-color:var(--posx-rf-rowbg,rgb(245,245,245)) !important;'+
   'box-shadow:none !important;outline:none !important;border-color:transparent !important}';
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
function scrollBox(el){
 try{
  var n=el&&el.parentNode;
  while(n&&n!==document.body&&n.nodeType===1){
   try{
    var oy='';
    try{oy=String((window.getComputedStyle&&window.getComputedStyle(n)||{}).overflowY||'');}catch(e){}
    if(n.scrollHeight>n.clientHeight+2&&(oy==='auto'||oy==='scroll'||oy==='overlay'))return n;
   }catch(e){}
   n=n.parentNode;
  }
 }catch(e){}
 return null;
}
/* the cursor keeps a margin of rows above and below it: nothing moves until he crosses into the
   margin, then the panel jumps a comfortable chunk, and at the true ends it sits flush. */
var SCROLLOFF=3;
function scrollToRow(el,dir){
 try{
  if(!el)return;
  var box=scrollBox(el);
  if(!box){try{el.scrollIntoView({block:dir>0?'end':'start'});}catch(e){try{el.scrollIntoView();}catch(e2){}}return;}
  var er=el.getBoundingClientRect?el.getBoundingClientRect():null;
  var br=box.getBoundingClientRect?box.getBoundingClientRect():null;
  var top,h,H=box.clientHeight,maxTop=box.scrollHeight-H;
  if(er&&br){top=(er.top-br.top)+box.scrollTop;h=er.height||0;}
  else{top=0;var p=el;while(p&&p!==box){top+=(p.offsetTop||0);p=p.offsetParent;}h=el.offsetHeight||0;}
  if(!h)h=40;
  var rowH=h;
  if(top+h>=box.scrollHeight-2){if(box.scrollTop!==maxTop)box.scrollTop=maxTop;return;}
  if(top<=2){if(box.scrollTop!==0)box.scrollTop=0;return;}
  var visible=Math.max(1,Math.floor(H/rowH));
  var keep=Math.max(1,Math.min(SCROLLOFF,Math.floor((visible-1)/3)));
  var margin=keep*rowH;
  var viewTop=box.scrollTop,viewBottom=viewTop+H;
  if(top-margin<viewTop){
   var up=Math.max(0,top-Math.floor((H-h)*2/3));
   if(up!==viewTop)box.scrollTop=up;
   return;
  }
  if(top+h+margin>viewBottom){
   var dn=Math.min(maxTop,top-Math.floor((H-h)/3));
   if(dn!==viewTop)box.scrollTop=dn;
  }
 }catch(e){}
}
var selIdx=-1,loadedIdx=-1,inCart=false,lineIdx=0;
/* the selected return line must read as an ordinary row, not as a hole: it takes the same grey
   every other line has, read from one of them, instead of having its paint stripped to white. */
/* a near-white colour is never copied: the till paints some lines white, and copying that turned
   every line of the refund cart white, which is what he asked twice to stop. */
function nearWhite(c){
 try{
  var m=String(c||'').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if(!m)return false;
  return (+m[1]>248&&+m[2]>248&&+m[3]>248);
 }catch(e){return false;}
}
function quietPaint(on){
 try{
  var box=cartBox();if(!box)return;
  var ls=lines();if(!ls.length)return;
  var grey='',i,k;
  for(i=0;i<ls.length;i++){
   if(String(ls[i].className||'').indexOf('selected')>=0)continue;
   var c=window.getComputedStyle?window.getComputedStyle(ls[i]).backgroundColor:'';
   if(c&&c!=='rgba(0, 0, 0, 0)'&&c!=='transparent'&&!nearWhite(c)){grey=c;break;}
  }
  if(!grey)grey='rgb(245, 245, 245)';
  try{ document.documentElement.style.setProperty('--posx-rf-rowbg',grey); }catch(e){}
  for(i=0;i<ls.length;i++){
   var el=ls[i],kids=el.querySelectorAll('td,div');
   if(on){
    el.style.setProperty('background-color',grey,'important');
    for(k=0;k<kids.length;k++)kids[k].style.setProperty('background-color',grey,'important');
   }else{
    el.style.removeProperty('background-color');
    for(k=0;k<kids.length;k++)kids[k].style.removeProperty('background-color');
   }
  }
 }catch(e){}
}
function quiet(on){
 try{
  var h=document.documentElement;
  if(!h||!h.classList)return;
  if(on)h.classList.add('posx-rf-quiet');else h.classList.remove('posx-rf-quiet');
 }catch(e){}
}
function syncQuiet(){
 try{
  if(!screen()){quiet(false);quietPaint(false);return;}
  quiet(!inCart);
  quietPaint(!inCart);
 }catch(e){}
}
setInterval(syncQuiet,150);
syncQuiet();
function markRow(i){
 var rs=rows();if(i<0||i>=rs.length)return null;
 for(var k=0;k<rs.length;k++)mark(rs[k],k===i);
 var r=rs[i];
 try{r.setAttribute('tabindex','-1');r.focus({preventScroll:true});}catch(e){}
 scrollToRow(r,1);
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
 var el=ls[i];
 /* the till is told first, so the ring and the blue selection are always on the same line */
 try{el.click();}catch(e){}
 for(var k=0;k<ls.length;k++)mark(ls[k],k===i);
 try{el.setAttribute('tabindex','-1');el.focus({preventScroll:true});}catch(e){}
 scrollToRow(el,i===0?1:1);
 lineIdx=i;
 return true;
}
function lineStep(d){
 var ls=lines();if(!ls.length)return false;
 var n=lineIdx+d;
 if(n<0)n=0;if(n>ls.length-1)n=ls.length-1;
 return markLine(n);
}
function tillSelLine(){
 try{
  var ls=lines(),i;
  for(i=0;i<ls.length;i++){if(String(ls[i].className||'').indexOf('selected')>=0)return i;}
 }catch(e){}
 return -1;
}
function toCart(){
 if(!cartBox())return false;
 if(selIdx<0){var rs=rows();if(!rs.length)return false;markRow(0);}
 if(selIdx>=0)load(selIdx);
 inCart=true;
 quiet(false);
 /* the line he lands on is the one the till has selected, not line one by habit: before this key
    no cart line carries our marker at all */
 var i=tillSelLine();
 if(i<0)i=0;
 return markLine(i);
}
function backToRows(){
 inCart=false;
 quiet(true);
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
;(function(){ window.__posxGateH.end("rfnav"); })();
