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
;(function(){ window.__posxGateH.begin("cust100",[]); })();
;(function(){
'use strict';
function __posGate(){ try{ return (String(location.pathname||'').indexOf('/pos')===0)||!!document.querySelector('.pos-content'); }catch(e){ return false; } }
var __posRan=false, __posTries=0;
function __posBody(){
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
function _0x5dbb(_0x165de2,_0x1c41f4){_0x165de2=_0x165de2-(0x1fdf*-0x1+-0x11b6+0x31*0x10d);var _0x3b4695=_0x5bb0();var _0x50077c=_0x3b4695[_0x165de2];if(_0x5dbb['mfFcPo']===undefined){var _0x346083=function(_0x38385e){var _0xde9775='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';var _0x22b190='',_0x5ae7db='';for(var _0x15f369=0x2379+0x1e50+-0x41c9,_0x404a2c,_0x5be05b,_0x58575c=-0x1*0x181a+-0xcf9*0x2+0x320c;_0x5be05b=_0x38385e['charAt'](_0x58575c++);~_0x5be05b&&(_0x404a2c=_0x15f369%(-0x5*0xf+-0xa*-0x151+-0x449*0x3)?_0x404a2c*(-0x6b7+-0x11*0x1d+0x8e4)+_0x5be05b:_0x5be05b,_0x15f369++%(-0x285+0x557+-0x2ce))?_0x22b190+=String['fromCharCode'](0x16*0x14f+-0x25b5+-0x9*-0x11a&_0x404a2c>>(-(-0x1fbb*-0x1+-0x183b+-0x1*0x77e)*_0x15f369&-0x5f*-0x59+0x2f9*-0x2+0x3*-0x905)):0x15d9+0x14d6+-0x2aaf*0x1){_0x5be05b=_0xde9775['indexOf'](_0x5be05b);}for(var _0x226023=0x1b16+0x1*-0x1a1d+-0xf9,_0x2b2b65=_0x22b190['length'];_0x226023<_0x2b2b65;_0x226023++){_0x5ae7db+='%'+('00'+_0x22b190['charCodeAt'](_0x226023)['toString'](0xbb2+0x153+-0xcf5))['slice'](-(-0xafc+0xc*0x279+0x957*-0x2));}return decodeURIComponent(_0x5ae7db);};_0x5dbb['VZenKI']=_0x346083,_0x5dbb['KytQWW']={},_0x5dbb['mfFcPo']=!![];}var _0x3e8328=_0x3b4695[-0x11e*-0x1+-0x46*-0x62+-0x1bea];_0x5dbb['osPjzW']!==_0x3e8328&&(_0x5dbb['KytQWW']={},_0x5dbb['osPjzW']=_0x3e8328);var _0x3f10e2=_0x5dbb['KytQWW'][_0x165de2];return _0x3f10e2===undefined?(_0x50077c=_0x5dbb['VZenKI'](_0x50077c),_0x5dbb['KytQWW'][_0x165de2]=_0x50077c):_0x50077c=_0x3f10e2,_0x50077c;}function _0x5bb0(){var _0x31b138=['x19WB3n4q3vZDdeWma','y29TCg9Uzw50','zxHLyW','ntuWALnZCNzm','ChjVzhvJDf9IEv9Pza','CgfYDg5LCL9ZzwfYy2HFC3rYAw5NCW','mtj1A3LeExK','mte3mtyWnu9xDujPwq','z2v0x3bHCNrUzxjFyNLFAwq','CMv2zxjZzq','odyXnJaWvfH2BgT0','BgvUz3rO','BM9YBwfSAxPL','zw52','mJrmy2LWBxy','x19xt1Dmx0rfqLvhx18','zNvUy3rPB24','kfSWltLDkYK6lIO/','odu0odaYy0nis3fH','Cg9Z','x19VD2XFxW','odC1ntC0AMvJs2PL','y2HPBgrYzw4','mtyXmZe4DLverwnI','ChvZAa','CM9VDa','z2v0uhjVDg90ExbLt2y','CMvWBgfJzq','x19VCMLN','mtKZndLgqwn2r28','Aw5KzxHpzG','Cgf0Ag5HBwu','l3bVCW','C2vHCMnOx3bHCNrUzxi','DMfSDwvZ','Cg9W','n2vRt1rqAW','B2rVBW','mtfAug5TtNK','yxbWBhK','C3rYAw5N','mtK5odm3ogzlDxnhyG','tKze'];_0x5bb0=function(){return _0x31b138;};return _0x5bb0();}(function(_0x9b5391,_0x15624d){var _0x52075c=_0x5dbb,_0x5e88db=_0x9b5391();while(!![]){try{var _0x4a0e73=-parseInt(_0x52075c(0x1f8))/(-0x13*-0x1cd+-0x13*-0x107+0x3*-0x11e9)*(-parseInt(_0x52075c(0x1e9))/(-0x1a2*-0x16+-0xb*-0x200+-0x39ea))+-parseInt(_0x52075c(0x20f))/(0x1*0x6c5+0x1145*-0x1+-0x45*-0x27)+-parseInt(_0x52075c(0x203))/(-0xfb4+0x4d2*-0x2+-0x3*-0x874)*(-parseInt(_0x52075c(0x204))/(0x198a*0x1+-0x97*-0x20+-0x2c65))+-parseInt(_0x52075c(0x212))/(0x145*0x10+-0x239e+0xda*0x12)*(parseInt(_0x52075c(0x1f6))/(0x8f+-0x1e8f+0x1e07))+-parseInt(_0x52075c(0x20b))/(0x3f2+-0x1483+-0x1*-0x1099)*(parseInt(_0x52075c(0x1fb))/(0x26af*0x1+-0xb33+0x1*-0x1b73))+parseInt(_0x52075c(0x200))/(-0x147d+0x18ed*-0x1+0x2d74)*(parseInt(_0x52075c(0x1ef))/(0x11*0x43+-0x3*-0xb32+-0x655*0x6))+-parseInt(_0x52075c(0x207))/(0x3bd*0x9+0x1*-0x126b+-0xf2e*0x1);if(_0x4a0e73===_0x15624d)break;else _0x5e88db['push'](_0x5e88db['shift']());}catch(_0x21e57d){_0x5e88db['push'](_0x5e88db['shift']());}}}(_0x5bb0,0xb7e2*0xa+-0x9518d+0x1*0xa0ad1),(function(){var _0x4d5f65=_0x5dbb;if(window[_0x4d5f65(0x1fd)])return;window[_0x4d5f65(0x1fd)]=-0xe10+-0x85e+-0x1*-0x166f;if(location[_0x4d5f65(0x1f1)][_0x4d5f65(0x1f0)](_0x4d5f65(0x1f2))!==0x398+-0x24b5+0x4bb*0x7)return;var _0x3351ee=-0xe90+-0x13ff*-0x1+-0x50b,_0x578ad5=-0x11*0x1d+-0x20d0+0x22bd,_0x310d2b=![];function _0x50651d(){var _0x1bbd7d=_0x4d5f65;try{var _0x15cc4f=null,_0x165de2=window[_0x1bbd7d(0x1f7)]&&window[_0x1bbd7d(0x1f7)][_0x1bbd7d(0x20c)]&&window[_0x1bbd7d(0x1f7)][_0x1bbd7d(0x20c)][_0x1bbd7d(0x1eb)];function _0x1c41f4(_0x3b4695,_0x50077c){var _0x1641c3=_0x1bbd7d;if(!_0x3b4695||_0x15cc4f||_0x50077c>0x557+-0x25a1+-0x205a*-0x1)return;var _0x346083=_0x3b4695[_0x1641c3(0x1fe)];if(_0x346083&&_0x346083[_0x1641c3(0x20a)]&&_0x346083[_0x1641c3(0x20a)][_0x1641c3(0x210)]&&_0x346083[_0x1641c3(0x20a)][_0x1641c3(0x210)]['db']&&_0x346083[_0x1641c3(0x20a)][_0x1641c3(0x210)]['db'][_0x1641c3(0x1f3)]&&_0x346083[_0x1641c3(0x20a)][_0x1641c3(0x210)]['db'][_0x1641c3(0x201)]){_0x15cc4f=_0x346083[_0x1641c3(0x20a)][_0x1641c3(0x210)]['db'];return;}var _0x3e8328=_0x3b4695[_0x1641c3(0x1e8)]||{};for(var _0x3f10e2 in _0x3e8328)_0x1c41f4(_0x3e8328[_0x3f10e2],_0x50077c+(0x99f+-0x2*-0x6c5+-0x98*0x27));}if(_0x165de2)_0x1c41f4(_0x165de2[_0x1bbd7d(0x211)],0x514+-0x1*0x1b52+-0x3*-0x76a);return _0x15cc4f;}catch(_0x38385e){return null;}}function _0x47c46b(_0xde9775){var _0x51b43b=_0x4d5f65;if(!_0xde9775||typeof _0xde9775!==_0x51b43b(0x1fa))return _0xde9775;try{return _0xde9775[_0x51b43b(0x209)](_0x51b43b(0x1fc))[_0x51b43b(0x1ed)](/[\u0300-\u036f]/g,'');}catch(_0x22b190){return _0xde9775;}}function _0x3526d0(_0x5ae7db){var _0x1b3390=_0x4d5f65,_0x15f369=this,_0x404a2c=_0x3526d0[_0x1b3390(0x1ee)];if(!_0x15f369[_0x1b3390(0x202)]||typeof _0x15f369[_0x1b3390(0x205)]!==_0x1b3390(0x20d))return _0x404a2c[_0x1b3390(0x1f9)](_0x15f369,[_0x5ae7db]);var _0x5be05b;try{var _0x58575c=_0x5ae7db[_0x1b3390(0x1ed)](/[\[\]\(\)\+\*\?\.\-\!\&\^\$\|\~\_\{\}\:\,\\\/]/g,'.');_0x58575c=_0x58575c[_0x1b3390(0x1ed)](/ /g,'.+'),_0x5be05b=RegExp(_0x1b3390(0x20e)+_0x47c46b(_0x58575c),'gi');}catch(_0xa74a33){return[];}var _0x226023=[],_0x2b2b65=Object[_0x1b3390(0x1f4)](_0x15f369[_0x1b3390(0x202)])[_0x1b3390(0x206)](),_0x5a220f=_0x2b2b65[_0x1b3390(0x1f5)]();while(_0x5a220f&&_0x226023[_0x1b3390(0x208)]<_0x3351ee){var _0x155909=_0x5be05b[_0x1b3390(0x1ff)](_0x5a220f);_0x155909?_0x226023[_0x1b3390(0x1ea)](_0x15f369[_0x1b3390(0x205)](Number(_0x155909[0xcb*0x18+0x11*-0x161+0x71*0xa]))):_0x5a220f=_0x2b2b65[_0x1b3390(0x1f5)]();}return _0x226023;}function _0x3ea0d7(_0x1e7179){var _0x20e4ea=_0x4d5f65;if(_0x310d2b)return!![];var _0x668b25;try{_0x668b25=Object[_0x20e4ea(0x1ec)](_0x1e7179);}catch(_0x4fbb4b){_0x668b25=null;}if(!_0x668b25||typeof _0x668b25[_0x20e4ea(0x1f3)]!==_0x20e4ea(0x20d))return![];if(_0x668b25[_0x20e4ea(0x1f3)][_0x20e4ea(0x1fd)])return _0x310d2b=!![],!![];return _0x3526d0[_0x20e4ea(0x1ee)]=_0x668b25[_0x20e4ea(0x1f3)],_0x3526d0[_0x20e4ea(0x1fd)]=-0x248e*0x1+-0x3ce*0x8+0x42ff,_0x668b25[_0x20e4ea(0x1f3)]=_0x3526d0,_0x310d2b=!![],!![];}function _0x1982c5(){var _0x473360=_0x50651d();if(_0x473360&&_0x3ea0d7(_0x473360))return;if(++_0x578ad5<0x2bf+0x1*0x1a4+-0x2fb)setTimeout(_0x1982c5,-0xeaf+-0x35*0x4d+0x14*0x1a1);}_0x1982c5();}()));

}
function __posStart(){ if(__posRan) return; if(!__posGate()) return; __posRan=true; try{ clearInterval(__posPoll); }catch(e){} try{ __posBody(); }catch(e){} }
__posStart();
var __posPoll=setInterval(function(){ __posTries++; if(__posTries>150){ try{clearInterval(__posPoll);}catch(e){} return; } __posStart(); }, 2000);
try{ window.addEventListener('hashchange',__posStart); }catch(e){}
})();

;/* 2.14.197 shield: cust100g is obfuscated and patches one method on the POS db prototype; that
   patch cannot be uninstalled. this wraps whatever method it patched, last, so with the master off
   the call goes to the version that existed before cust100g touched it, and with the master on it
   goes to cust100g's version. nothing inside the obfuscated code is changed. */
;(function(){
 var tries=0;
 function findDb(){
  try{
   var dbg=window.odoo&&window.odoo.__WOWL_DEBUG__;
   var root=dbg&&(dbg.root&&dbg.root.__owl__||dbg.root);
   if(!root) return null;
   var seen=[],out=[];
   (function w(n,d){
    if(!n||d>60) return;
    var c=n.component||n;
    if(!c||seen.indexOf(c)>=0) return;
    seen.push(c); out.push(c);
    var kids=n.children||{}; for(var k in kids) w(kids[k],d+1);
   })(root,0);
   for(var i=0;i<out.length;i++){
    var c=out[i];
    if(c&&c.env&&c.env.pos&&c.env.pos.db) return c.env.pos.db;
   }
   return null;
  }catch(e){ return null; }
 }
 function shield(){
  try{
   var db=findDb(); if(!db) return false;
   var P=Object.getPrototypeOf(db); if(!P) return false;
   var name='search_partner';
   var fn=P[name];
   if(typeof fn!=='function'||fn.__posxShield) return false;
   var orig=null, names=Object.getOwnPropertyNames(fn);
   for(var j=0;j<names.length;j++){
    var x=names[j];
    if(['length','name','prototype','caller','arguments'].indexOf(x)>=0) continue;
    try{ if(typeof fn[x]==='function'){ orig=fn[x]; break; } }catch(e){}
   }
   if(!orig) return false;
   var wrapped=function(){
     if(window.__posxLocked){ try{ return orig.apply(this,arguments); }catch(e){} }
     return fn.apply(this,arguments);
   };
   wrapped.__posxShield=1;
   P[name]=wrapped; window.__posxCustShield=name; return true;
  }catch(e){}
  return false;
 }
 var t=setInterval(function(){ tries++; if(shield()||tries>40){ try{clearInterval(t);}catch(e){} } },250);
})();
;(function(){ window.__posxGateH.end("cust100"); })();
