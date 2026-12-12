/* 2.14.190: the discount popup - Tab never switches the mode and never takes the cursor out of
   the value box. The theme's own Tab handler clicks the percentage radio and drops the cursor on
   the product search. A click nobody pointed at is not the cashier's, so it is stopped at the
   radio; Right and Left still switch the mode (those are this file's own clicks), and his own
   click on a radio still works. The cursor is only pulled back from another text field, so the
   popup's own confirm and cancel keep their own focus. */
(function(){
 if(window.__posxDisc1)return;window.__posxDisc1=1;
 try{
  if(String(location.pathname||'').indexOf('/pos')!==0)return;
 }catch(e){}
 var selfClick=0,lastPointer=0,sawDown={};
 function pop(){
  try{
   var p=document.querySelector('.sh_discount_popup');
   if(!p)return null;
   var cs=window.getComputedStyle?window.getComputedStyle(p):null;
   if(cs&&(cs.display==='none'||cs.visibility==='hidden'||cs.opacity==='0'))return null;
   var r=p.getBoundingClientRect();
   if(!(r&&r.width>2&&r.height>2))return null;
   return p;
  }catch(e){return null;}
 }
 function vbox(p){try{return p.querySelector('.sh_discount_value');}catch(e){return null;}}
 function toValue(p){
  var v=vbox(p);
  if(!v)return;
  try{v.focus();var n=String(v.value||'').length;if(v.setSelectionRange)v.setSelectionRange(n,n);}catch(e){}
 }
 function mode(p,i){
  var t=null;
  try{t=p.querySelector(i?'#discount_percentage_radio':'#discount_fixed_radio');}catch(e){}
  if(!t)return false;
  selfClick=Date.now();
  try{t.click();}catch(e){}
  toValue(p);
  return true;
 }
 function cur(p){
  var f=null,g=null;
  try{f=p.querySelector('#discount_fixed_radio');g=p.querySelector('#discount_percentage_radio');}catch(e){}
  if(g&&g.checked)return 1;
  if(f&&f.checked)return 0;
  return -1;
 }
 /* either arrow flips the mode, from wherever the cursor sits: an absolute direction made the key
    that matched the mode already on do nothing at all, which is what he was pressing. */
 function flip(p){
  var i=cur(p);
  return mode(p,i===0?1:0);
 }
 function typing(el){
  try{
   if(!el||!el.tagName)return false;
   if(el.tagName==='INPUT'||el.tagName==='TEXTAREA')return true;
   if(el.isContentEditable)return true;
  }catch(e){}
  return false;
 }
 document.addEventListener('pointerdown',function(){lastPointer=Date.now();},true);
 /* a radio click with no pointer behind it is not the cashier's: the theme's Tab does exactly that */
 document.addEventListener('click',function(ev){
  try{
   var p=pop();
   if(!p||!ev||!ev.target)return;
   var lab=ev.target.closest?ev.target.closest('.sh_custom_radio'):null;
   if(!lab||!p.contains(lab))return;
   if(ev.isTrusted)return;
   if(Date.now()-selfClick<400)return;
   ev.preventDefault();ev.stopPropagation();
   try{ev.stopImmediatePropagation();}catch(e){}
   toValue(p);
  }catch(e){}
 },true);
 /* the amount keeps the cursor: only another text field may take it away while the popup is open */
 document.addEventListener('focusin',function(ev){
  try{
   var p=pop();
   if(!p)return;
   if(!typing(ev.target))return;
   if(p.contains(ev.target))return;
   if(Date.now()-lastPointer<400)return;
   toValue(p);
  }catch(e){}
 },true);
 window.addEventListener('keydown',function(ev){
  try{
   if(!ev||ev.ctrlKey||ev.altKey||ev.metaKey)return;
   if(ev.key==='Tab'){
    var p=pop();
    if(!p)return;
    ev.preventDefault();ev.stopPropagation();
    try{ev.stopImmediatePropagation();}catch(e){}
    toValue(p);
    return;
   }
   if(ev.key!=='ArrowLeft'&&ev.key!=='ArrowRight'&&ev.key!=='ArrowUp'&&ev.key!=='ArrowDown')return;
   var q=pop();
   if(!q)return;
   sawDown[ev.key]=Date.now();
   if(flip(q)){ev.preventDefault();ev.stopPropagation();try{ev.stopImmediatePropagation();}catch(e){}}
  }catch(e){}
 },true);
 window.addEventListener('keyup',function(ev){
  try{
   if(!ev)return;
   if(ev.key!=='ArrowLeft'&&ev.key!=='ArrowRight'&&ev.key!=='ArrowUp'&&ev.key!=='ArrowDown')return;
   if(Date.now()-(sawDown[ev.key]||0)<600)return;
   var q=pop();
   if(!q)return;
   flip(q);
  }catch(e){}
 },true);
}());
