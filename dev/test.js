(function(){
 try{
  var pos=window.posmodel;
  if(!pos){ console.warn('posx-dev: no posmodel'); return; }
  var o=pos.get_order&&pos.get_order();
  if(!o){ console.warn('posx-dev: no order'); return; }
  var P=Object.getPrototypeOf(o);
  if(P.__posxNoHand){ console.log('posx-dev: already on'); return; }
  var orig=P.add_product;
  P.add_product=function(product,options){
   var opts=options;
   if(options&&options.draftPackLotLines){ opts=Object.assign({},options); delete opts.draftPackLotLines; }
   var res=orig.call(this,product,opts);
   try{
    var ln=(res&&typeof res.get_quantity==='function')?res:null;
    if(!ln){ var ls=this.get_orderlines(); ln=ls[ls.length-1]||null; }
    if(ln&&ln.setPackLotLines){ ln.setPackLotLines({modifiedPackLotLines:{},newPackLotLines:[]}); }
   }catch(e){}
   return res;
  };
  P.__posxNoHand=1;
  document.documentElement.setAttribute('data-posx-nohand','on');
  console.log('posx-dev: automatic lot hand off');
 }catch(e){ console.warn('posx-dev: '+e.message); }
})();
