(function(){
// Loyalty start-up guard. Odoo's POS sometimes builds its first order before the loyalty programs are loaded.
// Then Odoo's own _updateRewards reads pos.programs.length on undefined and shows the red error popup
// "Cannot read properties of undefined (reading 'length')" when the POS opens.
// This does one thing: when pos.programs is not loaded yet, _updateRewards returns without doing anything
// (Odoo's own code returns right away when there are no programs, so nothing is skipped that would have run).
// When pos.programs exists, the call goes straight to Odoo's original function with the same arguments and its result is returned unchanged.
// No timer after it is installed, nothing on the page is touched, no data is read or written. Switch: popup row "lguard". Off removes it completely.
if(window.__posxLguardLoader)return;window.__posxLguardLoader=1;
if(location.pathname.indexOf('/pos')!==0)return;
var ATTR='data-posx-lguard',EVT='posx-lguard',on=false,timer=null,tries=0,P=null,orig=null,own=false,wrap=null;
function find(){
 try{
  var m=window.odoo&&window.odoo.__DEBUG__&&window.odoo.__DEBUG__.services;if(!m)return null;
  var R=m['point_of_sale.Registries'],M=m['point_of_sale.models'];
  if(!R||!M||!R.Model||!R.Model.isFrozen||!M.Order)return null;
  var C=R.Model.get(M.Order);return C&&C.prototype?C.prototype:null;
 }catch(e){return null;}
}
function install(){
 if(P)return true;
 var p=find();if(!p)return false;
 if(typeof p._updateRewards!=='function')return true;
 orig=p._updateRewards;own=Object.prototype.hasOwnProperty.call(p,'_updateRewards');
 wrap=function(){var ps=this&&this.pos;if(ps&&!ps.programs)return;return orig.apply(this,arguments);};
 p._updateRewards=wrap;P=p;return true;
}
function loop(){timer=null;if(!on||P)return;
 if(install())return;
 if(++tries<960)timer=setTimeout(loop,250);
}
function start(){if(P||timer)return;tries=0;loop();}
function stop(){
 if(timer){clearTimeout(timer);timer=null;}
 if(P){try{if(P._updateRewards===wrap){if(own)P._updateRewards=orig;else delete P._updateRewards;}}catch(e){}}
 P=null;orig=null;wrap=null;
}
function sync(v){on=(v!=='off');if(on)start();else stop();}
window.addEventListener(EVT,function(e){sync(e&&e.detail);});
sync(document.documentElement.getAttribute(ATTR)||'on');
window.__posxLguard={state:function(){return {on:on,installed:!!P};}};
})();
