// Column sorting in the item list. Switch: data-posx-sort ("off" = the original alphabetical list, nothing changed).
// Click a header (name / code / quantity / price): first click ascending, second descending.
// Sorts the WHOLE result (all pages), also with the filters الكل / أصناف فيها رصيد / أصناف بدون رصيد.
(function(){
if(window.__posxSort&&window.__posxSort.stop){try{window.__posxSort.stop();}catch(e){}}
var H=document.documentElement,ST={col:null,dir:1},P=null,D=null,MO=null,STY=null,COL=null,RA=null;
try{COL=new Intl.Collator(undefined,{numeric:true});}catch(e){}
function on(){return H.getAttribute('data-posx-sort')!=='off';}
var MAP={1:'n',2:'c',3:'q',4:'p'};
function cmpS(a,b){return COL?COL.compare(a,b):(a<b?-1:a>b?1:0);}
function stock(p){var q;try{q=p.total_available_quantity;}catch(e){}if(typeof q!=='number'||isNaN(q)){try{q=p.qty_available;}catch(e){}}return (typeof q==='number'&&!isNaN(q))?q:0;}
function stockMap(db){
  var um={},os=[],i,j;try{os=db.get_orders()||[];}catch(e){}
  for(i=0;i<os.length;i++){var ls=(os[i].data&&os[i].data.lines)||[];for(j=0;j<ls.length;j++){var d=ls[j][2];if(d&&d.product_id!=null)um[d.product_id]=(um[d.product_id]||0)+(d.qty||0);}}
  return function(p){
    if((p.has_bom_lines&&!p.is_master)||(p.is_pack&&p.pack_ids&&p.pack_ids.length))return stock(p);
    var qs=db.quant_by_product&&db.quant_by_product[p.id],s=0;if(qs)for(var k=0;k<qs.length;k++)s+=qs[k].available_quantity;
    return s-(um[p.id]||0);
  };
}
function nameOf(p){return String(p.display_name||p.name||'').replace(/^\s*\[[^\]]*\]\s*/,'');}
function priceMap(w){
  var pl=null;try{var o=w.env.pos.get_order();pl=(o&&o.pricelist)||w.env.pos.default_pricelist;}catch(e){}
  var cache={};
  return function(p){
    var k=p.id;if(k in cache)return cache[k];
    var v=0;try{v=p.get_display_price(pl,1);}catch(e){try{v=p.lst_price;}catch(e2){v=0;}}
    if(typeof v!=='number'||isNaN(v))v=0;
    cache[k]=v;return v;
  };
}
var CC=null;
function sorted(list,db,w){
  var col=ST.col,dir=ST.dir,n=list.length,k=new Array(n),i,o=new Array(n);
  var fp=col+dir+'|'+n+'|'+(n?list[0].id+'|'+list[n>>1].id+'|'+list[n-1].id:'')+'|'+Math.floor(Date.now()/2000);
  if(CC&&CC.fp===fp)return CC.r.slice();
  var sf=col==='q'?stockMap(db):col==='p'?priceMap(w):null;
  for(i=0;i<n;i++){var p=list[i];k[i]={p:p,v:col==='n'?nameOf(p):col==='c'?String(p.default_code||''):sf(p)};}
  if(col==='q'||col==='p')k.sort(function(a,b){return (a.v-b.v)*dir;});
  else if(col==='c')k.sort(function(a,b){var x=a.v,y=b.v;if(!x&&y)return 1;if(x&&!y)return -1;return cmpS(x,y)*dir;});
  else k.sort(function(a,b){return cmpS(a.v,b.v)*dir;});
  for(i=0;i<n;i++)o[i]=k[i].p;CC={fp:fp,r:o};return o.slice();
}
function findPW(){try{var root=window.odoo&&odoo.__WOWL_DEBUG__&&odoo.__WOWL_DEBUG__.root,found=null;function w(n,d){if(!n||found||d>30)return;var c=n.component;if(c&&('productsToDisplay' in c)){found=c;return;}var ch=n.children||{};for(var k in ch)w(ch[k],d+1);}if(root)w(root.__owl__,0);return found;}catch(e){return null;}}
function clr(db){try{if(db.search_product_in_category&&typeof db.search_product_in_category.clear==='function')db.search_product_in_category.clear();}catch(e){}}
function install(){
  if(P)return true;var c=findPW();if(!c)return false;
  var pr=Object.getPrototypeOf(c),d=Object.getOwnPropertyDescriptor(pr,'productsToDisplay');if(!d||!d.get)return false;
  var og=d.get;P=pr;D=d;
  Object.defineProperty(pr,'productsToDisplay',{configurable:true,enumerable:d.enumerable,get:function(){
    if(!ST.col||!on())return og.call(this);
    try{
      var db=this.env.pos.db;
      if(this.searchWord!==''){
        var lim=db.limit,off=db.search_offset||0,full;
        db.limit=1e9;db.search_offset=0;clr(db);
        try{full=og.call(this);}finally{db.limit=lim;db.search_offset=off;clr(db);}
        var s=sorted(full.slice(),db,this),tot=s.length;
        db.search_total_count=tot;if(off>=tot){off=db.search_offset=0;}
        return s.slice(off,off+lim);
      }
      return sorted(og.call(this).slice(),db,this);
    }catch(e){return og.call(this);}
  }});
  return true;
}
function render(){try{var c=findPW();if(c)c.render();}catch(e){}}
function ths(){try{return document.querySelectorAll('.product-list.sh_product_list_main table thead th');}catch(e){return [];}}
function mark(){
  var l=ths(),i,onoff=on();
  for(i=0;i<l.length;i++){
    var th=l[i],c=MAP[i];
    if(onoff&&c){if(!th.hasAttribute('data-posx-sc'))th.setAttribute('data-posx-sc','1');}
    else if(th.hasAttribute('data-posx-sc'))th.removeAttribute('data-posx-sc');
    var want=(onoff&&c&&c===ST.col)?(ST.dir>0?'asc':'desc'):null,cur=th.getAttribute('data-posx-s');
    if(want){if(cur!==want)th.setAttribute('data-posx-s',want);}
    else if(cur)th.removeAttribute('data-posx-s');
  }
}
function onClick(e){
  try{
    if(!on())return;var th=e.target&&e.target.closest&&e.target.closest('.product-list.sh_product_list_main table thead th');if(!th)return;
    var i=Array.prototype.indexOf.call(th.parentNode.children,th),c=MAP[i];if(!c)return;
    install();
    if(ST.col===c)ST.dir=-ST.dir;else{ST.col=c;ST.dir=1;}
    try{var db=findPW().env.pos.db;db.search_offset=0;}catch(x){}
    CC=null;mark();render();
  }catch(x){}
}
function watch(){
  if(MO)return;var host=document.querySelector('.product-list.sh_product_list_main')||document.querySelector('.products-widget');
  if(!host||!window.MutationObserver)return;
  MO=new MutationObserver(function(){if(RA)return;RA=(window.requestAnimationFrame||function(f){return setTimeout(f,16);})(function(){RA=null;mark();});});
  MO.observe(host,{childList:true,subtree:true});
}
STY=document.createElement('style');STY.id='__posxSortCss';
STY.textContent='.product-list.sh_product_list_main table thead th[data-posx-sc]{cursor:pointer;user-select:none}'+
'.product-list.sh_product_list_main table thead th[data-posx-sc]::after{content:"\\21C5";display:inline-block;width:1.1em;margin-inline-start:2px;text-align:center;opacity:.5;font-size:.9em;line-height:1}'+
'.product-list.sh_product_list_main table thead th[data-posx-s="asc"]::after{content:"\\25B2";opacity:.95;font-size:.8em}'+
'.product-list.sh_product_list_main table thead th[data-posx-s="desc"]::after{content:"\\25BC";opacity:.95;font-size:.8em}'+
'#__posxStock{flex-wrap:wrap!important;max-width:100%!important;min-width:0!important}'+
'.products-widget-control .rightpane-header::-webkit-scrollbar:horizontal,.products-widget-control .categories-header::-webkit-scrollbar:horizontal,.products-widget-control::-webkit-scrollbar:horizontal,.product-list-container::-webkit-scrollbar:horizontal,.product-list.sh_product_list_main::-webkit-scrollbar:horizontal,.products-widget::-webkit-scrollbar:horizontal{display:none!important;height:0!important;background:transparent!important}'+
'.product-list.sh_product_list_main table thead th[data-posx-sc]:nth-child(n+3){padding-left:20px!important;padding-right:6px!important;font-size:13px!important;position:relative}'+
'.product-list.sh_product_list_main table thead th[data-posx-sc]:nth-child(n+3)::after{position:absolute;left:4px;top:50%;transform:translateY(-50%);width:14px;margin:0!important;text-align:center}';
(document.head||document.documentElement).appendChild(STY);
document.addEventListener('click',onClick,true);
setInterval(function(){if(!on()){if(ST.col){ST.col=null;render();}mark();return;}if(!P)install();watch();mark();},700);
window.__posxSort={state:ST,stop:function(){
  document.removeEventListener('click',onClick,true);
  try{if(MO)MO.disconnect();}catch(e){}MO=null;
  try{if(P&&D)Object.defineProperty(P,'productsToDisplay',D);}catch(e){}P=null;D=null;ST.col=null;CC=null;
  try{STY.remove();}catch(e){}
  var l=document.querySelectorAll('[data-posx-s],[data-posx-sc]');for(var i=0;i<l.length;i++){l[i].removeAttribute('data-posx-s');l[i].removeAttribute('data-posx-sc');}
  render();window.__posxSort=null;}};
})();
