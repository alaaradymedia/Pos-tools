(function(){
if(window.__posxLvLoader)return;window.__posxLvLoader=1;
// Keeps the product screen a LIST (rows). Switch: popup row "lv".
// The POS theme hides the card block with jQuery inline styles. Odoo re-draws the products
// (screen change, filter tab, search) and the cards come back for a moment. Here the card
// block is hidden again in the same frame as the draw (MutationObserver runs before paint).
// Only while the list button is the highlighted one: if he picks cards himself, nothing is touched.
var ATTR='data-posx-lv',EVT='posx-lv',on=true,clicked=false,mo=null,CSSID='__posxLvCss';
// Same column widths on every filter tab (auto widths followed the text of each result set). Widths are TOTAL (border-box) and match the POS's own: image 114, code 90, qty 92, price 102, name = the rest.
var CSS='.product-list.sh_product_list_main table{table-layout:fixed!important;width:100%!important}'+
 '.product-list.sh_product_list_main table th{box-sizing:border-box!important}'+
 '.product-list.sh_product_list_main table th:nth-child(1){width:114px!important}'+
 '.product-list.sh_product_list_main table th:nth-child(3){width:90px!important}'+
 '.product-list.sh_product_list_main table th:nth-child(4){width:92px!important}'+
 '.product-list.sh_product_list_main table th:nth-child(5){width:102px!important}'+
 '.product-list.sh_product_list_main table td{overflow-wrap:anywhere}';
function cssOn(){if(document.getElementById(CSSID))return;var st=document.createElement('style');st.id=CSSID;st.textContent=CSS;(document.head||document.documentElement).appendChild(st);}
function cssOff(){var st=document.getElementById(CSSID);if(st&&st.parentNode)st.parentNode.removeChild(st);}
function fix(){
 if(!on)return;
 var lb=document.querySelector('.product_list_view');
 if(!lb)return;
 if(!clicked){
  // once per page load: if the POS opened on cards, press the list button
  if(document.querySelector('article.product[data-product-id],tr[data-product-id]')){
   clicked=true;
   if(!lb.classList.contains('highlight')){try{lb.click();}catch(e){}}
  }
 }
 if(!lb.classList.contains('highlight'))return;
 var first=document.querySelector('.product-list-container > .product-list');
 if(first&&!first.classList.contains('sh_product_list_main')&&first.style.display!=='none')first.style.setProperty('display','none');
 var g=document.querySelectorAll('.product_grid');
 for(var i=0;i<g.length;i++){if(g[i].style.display!=='none')g[i].style.setProperty('display','none');}
 var l=document.querySelectorAll('.product_list');
 for(var j=0;j<l.length;j++){if(l[j].style.display==='none')l[j].style.removeProperty('display');}
}
function stopMo(){if(mo){try{mo.disconnect();}catch(e){}mo=null;}}
function startMo(){
 if(mo||!on)return;
 var go=function(){if(!document.body){return setTimeout(go,200);}if(mo||!on)return;mo=new MutationObserver(fix);mo.observe(document.body,{childList:true,subtree:true});fix();};go();
}
function sync(v){on=(v!=='off');if(on){cssOn();startMo();}else{stopMo();cssOff();}}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
window.__posxLv={fix:fix};
})();
