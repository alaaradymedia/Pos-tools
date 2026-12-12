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
;(function(){ window.__posxGateH.begin("scanfx2g",["kbscan", "scan"]); })();
;/* 2.14.197: the bridge writes data-posx-kbscan (key kbscan) while this file reads
   data-posx-scan, so the switch never reached it. mirror the bridge's name onto the one this file
   already reads, at load and on every change. */
;(function(){
 function sync(){ try{ var v=document.documentElement.getAttribute('data-posx-kbscan'); if(v!==null) document.documentElement.setAttribute('data-posx-scan',v); }catch(e){} }
 sync();
 try{ new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-posx-kbscan']}); }catch(e){}
})();
;(function(){
'use strict';
function __posGate(){ try{ return (String(location.pathname||'').indexOf('/pos')===0)||!!document.querySelector('.pos-content'); }catch(e){ return false; } }
var __posRan=false, __posTries=0;
function __posBody(){
/*! \u00a9 \u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0646\u0641\u064a\u0630 \u0639\u0644\u0627\u0621 \u0631\u0627\u0636\u064a \u00b7 Alaa Rady \u00b7 All rights reserved. Unauthorized copying or reuse is prohibited. */
(function(_0x4d9078,_0x4998e7){var _0x7c4bcf=_0xe7dd,_0x557eca=_0x4d9078();while(!![]){try{var _0x527df8=-parseInt(_0x7c4bcf(0x18b))/(-0x14b4+-0x2*-0xdd0+-0x17*0x4d)*(-parseInt(_0x7c4bcf(0x1b1))/(0x4*-0xef+-0x22c4+-0x35*-0xba))+-parseInt(_0x7c4bcf(0x1a6))/(0x1303+-0x1fae+-0x43a*-0x3)+-parseInt(_0x7c4bcf(0x1af))/(-0x2c0+-0x6*-0x481+0xe6*-0x1b)*(-parseInt(_0x7c4bcf(0x18e))/(-0x1*0x189d+-0x9*-0x389+-0x1*0x72f))+-parseInt(_0x7c4bcf(0x1b7))/(0x418*0x1+0x103f*0x1+-0x1451)*(-parseInt(_0x7c4bcf(0x1b9))/(-0x8f9*-0x2+-0x23e7+0x11fc))+parseInt(_0x7c4bcf(0x1b5))/(0x12bb+0x10f4+-0x23a7)*(-parseInt(_0x7c4bcf(0x1b2))/(0x1*0x139b+0x249b+-0x382d))+parseInt(_0x7c4bcf(0x199))/(0x5ac*0x4+-0x2173+0xacd)*(parseInt(_0x7c4bcf(0x198))/(0x1618+-0x95c+0x43b*-0x3))+parseInt(_0x7c4bcf(0x1a1))/(0x8*0x445+-0xd7*0x9+0x1*-0x1a8d)*(parseInt(_0x7c4bcf(0x18c))/(-0xcdb+-0x28d*-0x6+-0x2*0x133));if(_0x527df8===_0x4998e7)break;else _0x557eca['push'](_0x557eca['shift']());}catch(_0x12b146){_0x557eca['push'](_0x557eca['shift']());}}}(_0x3d6b,-0x1337be+0x11ef22+-0x1*-0xc0f5f),(function(){var _0xa93d8e=_0xe7dd;if(window[_0xa93d8e(0x1ab)])return;window[_0xa93d8e(0x1ab)]=0xb40+0xf5*0x1f+-0x1*0x28ea;if(location[_0xa93d8e(0x19c)][_0xa93d8e(0x196)](_0xa93d8e(0x195))!==-0x63d*-0x4+0x3*-0x9e4+0x4b8*0x1)return;var _0x16c8b9=_0xa93d8e(0x1ad),_0x133a6c=0xa*-0x19+-0x3b*-0x2f+0x9d3*-0x1,_0x23ba4f=-0x1*0x1282+0x1454+0x11*0x2,_0x5c45e9='',_0x25a61c='',_0x4345de=-0x1af*0x11+-0x9a5+-0x1322*-0x2,_0x59c237=null,_0x5140ff=null;function _0x381070(){var _0x467ef0=_0xa93d8e;try{var _0x2d1cc6=null,_0xcbd3ae=window[_0x467ef0(0x191)]&&window[_0x467ef0(0x191)][_0x467ef0(0x190)]&&window[_0x467ef0(0x191)][_0x467ef0(0x190)][_0x467ef0(0x1a5)];function _0x362059(_0x33b59a,_0x208ce9){var _0x515f32=_0x467ef0;if(!_0x33b59a||_0x2d1cc6||_0x208ce9>0xa16+0x277*0x1+-0x17*0x8b)return;var _0x3bd666=_0x33b59a[_0x515f32(0x1b4)];if(_0x3bd666&&_0x3bd666[_0x515f32(0x1a9)]&&_0x3bd666[_0x515f32(0x1a9)][_0x515f32(0x1a7)]&&_0x3bd666[_0x515f32(0x1a9)][_0x515f32(0x1a7)]['db']&&_0x3bd666[_0x515f32(0x1a9)][_0x515f32(0x1a7)]['db'][_0x515f32(0x1b6)]){_0x2d1cc6=_0x3bd666[_0x515f32(0x1a9)][_0x515f32(0x1a7)];return;}var _0x4d988d=_0x33b59a[_0x515f32(0x188)]||{};for(var _0x4b5898 in _0x4d988d)_0x362059(_0x4d988d[_0x4b5898],_0x208ce9+(-0x16*0x1b7+0xd41+0x1a*0xf1));}if(_0xcbd3ae)_0x362059(_0xcbd3ae[_0x467ef0(0x1ae)],-0x1*-0x157d+0x35*-0xb2+0xf5d);return _0x2d1cc6;}catch(_0xde83bc){return null;}}function _0x177d5a(){var _0x540ea9=_0xa93d8e;if(_0x5140ff)return _0x5140ff;if(!_0x59c237)_0x59c237=_0x381070();if(!_0x59c237||!_0x59c237['db']||!_0x59c237['db'][_0x540ea9(0x19e)])return null;return _0x5140ff=Object[_0x540ea9(0x1a0)](_0x59c237['db'][_0x540ea9(0x19e)]),_0x5140ff;}function _0x2149f9(_0x53e063){var _0x6c0016=_0xa93d8e,_0x4f2e36=_0x59c237&&_0x59c237['db']&&_0x59c237['db'][_0x6c0016(0x19e)];return!!(_0x4f2e36&&_0x4f2e36[_0x53e063]);}function _0x55a386(_0x59d6b2){var _0x563c50=_0xa93d8e,_0x2253d=_0x177d5a();if(!_0x2253d)return![];for(var _0x210e14=0x1*-0x269b+-0x4*0x886+0x48b3;_0x210e14<_0x2253d[_0x563c50(0x183)];_0x210e14++){var _0x1e918c=_0x2253d[_0x210e14];if(_0x1e918c[_0x563c50(0x183)]>_0x59d6b2[_0x563c50(0x183)]&&_0x1e918c[_0x563c50(0x196)](_0x59d6b2)===0x1d5b+-0x11f2*-0x1+-0x2f4d)return![];}return!![];}function _0x1f46dc(_0x50df0c){var _0x591656=_0xa93d8e;return!!(_0x50df0c&&_0x50df0c[_0x591656(0x18a)]&&_0x50df0c[_0x591656(0x18a)](_0x16c8b9)&&_0x50df0c[_0x591656(0x19d)]&&_0x50df0c[_0x591656(0x19d)](_0x591656(0x184)));}function _0x2abb8a(_0x552ce6,_0x3cc0a9){var _0x43df16=_0xa93d8e,_0x5a1ce8=Object[_0x43df16(0x19f)](HTMLInputElement[_0x43df16(0x189)],_0x43df16(0x19b))[_0x43df16(0x19a)];_0x5a1ce8[_0x43df16(0x1a2)](_0x552ce6,_0x3cc0a9);try{_0x552ce6[_0x43df16(0x1ba)](_0x3cc0a9[_0x43df16(0x183)],_0x3cc0a9[_0x43df16(0x183)]);}catch(_0x46c612){}try{_0x552ce6[_0x43df16(0x1a8)](new Event(_0x43df16(0x1aa),{'bubbles':!![]}));}catch(_0x4cbe62){}}function _0x2354f0(_0x28f22f){var _0x1970c9=_0xa93d8e;try{if(document[_0x1970c9(0x194)][_0x1970c9(0x1a4)](_0x1970c9(0x18f))===_0x1970c9(0x186))return;if(_0x28f22f[_0x1970c9(0x187)]||_0x28f22f[_0x1970c9(0x193)]||_0x28f22f[_0x1970c9(0x185)])return;var _0x28c155=_0x28f22f[_0x1970c9(0x1b0)];if(!_0x28c155||_0x28c155[_0x1970c9(0x183)]!==-0x41*0x84+-0x3*0xeb+0x1*0x2446)return;var _0xf69ed5=_0x28f22f[_0x1970c9(0x197)];if(!_0x1f46dc(_0xf69ed5))return;if(!window[_0x1970c9(0x1b3)])return;if(!_0x59c237)_0x59c237=_0x381070();var _0x43a580=Date[_0x1970c9(0x18d)]();(_0x43a580-_0x4345de>_0x23ba4f||!_0x5c45e9)&&(_0x5c45e9='',_0x25a61c=String(_0xf69ed5[_0x1970c9(0x19b)]||''));_0x4345de=_0x43a580,_0x5c45e9+=_0x28c155;if(_0x5c45e9[_0x1970c9(0x183)]<_0x133a6c)return;if(_0x25a61c==='')return;if(String(_0xf69ed5[_0x1970c9(0x19b)]||'')===_0x5c45e9)return;if(!_0x2149f9(_0x5c45e9))return;if(!_0x55a386(_0x5c45e9))return;_0x2abb8a(_0xf69ed5,_0x5c45e9),_0x28f22f[_0x1970c9(0x1b8)](),_0x28f22f[_0x1970c9(0x1a3)](),_0x5c45e9='';}catch(_0x174c8f){}}window[_0xa93d8e(0x192)](_0xa93d8e(0x1ac),_0x2354f0,!![]);}()));function _0xe7dd(_0x5140ff,_0x381070){_0x5140ff=_0x5140ff-(-0x43f*0x2+-0xdce+-0x73*-0x35);var _0x177d5a=_0x3d6b();var _0x2149f9=_0x177d5a[_0x5140ff];if(_0xe7dd['GJKFCQ']===undefined){var _0x55a386=function(_0x2d1cc6){var _0xcbd3ae='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';var _0x362059='',_0x33b59a='';for(var _0x208ce9=0x24a5+0xc2d*0x2+-0x3cff,_0x3bd666,_0x4d988d,_0x4b5898=-0x1*-0x1426+-0x68c*-0x4+-0x526*0x9;_0x4d988d=_0x2d1cc6['charAt'](_0x4b5898++);~_0x4d988d&&(_0x3bd666=_0x208ce9%(0x72e*0x1+0x65b+0xd85*-0x1)?_0x3bd666*(0x10aa+0x16c5*0x1+-0x272f)+_0x4d988d:_0x4d988d,_0x208ce9++%(0x1454+0x13d9+0x1bf*-0x17))?_0x362059+=String['fromCharCode'](-0x1af*0x11+-0x9a5+-0x2743*-0x1&_0x3bd666>>(-(0xa16+0x277*0x1+-0x13*0xa9)*_0x208ce9&-0x16*0x1b7+0xd41+0x1*0x187f)):-0x1*-0x157d+0x35*-0xb2+0xf5d){_0x4d988d=_0xcbd3ae['indexOf'](_0x4d988d);}for(var _0xde83bc=0x1*-0x269b+-0x4*0x886+0x48b3,_0x53e063=_0x362059['length'];_0xde83bc<_0x53e063;_0xde83bc++){_0x33b59a+='%'+('00'+_0x362059['charCodeAt'](_0xde83bc)['toString'](0x1d5b+-0x11f2*-0x1+-0x2f3d))['slice'](-(-0x41*0x84+-0x3*0xeb+0x1*0x2447));}return decodeURIComponent(_0x33b59a);};_0xe7dd['xOJZZJ']=_0x55a386,_0xe7dd['CpFxHS']={},_0xe7dd['GJKFCQ']=!![];}var _0x1f46dc=_0x177d5a[-0x1468+-0x1*0x1751+0xe93*0x3],_0x2abb8a=_0x5140ff+_0x1f46dc,_0x2354f0=_0xe7dd['CpFxHS'][_0x2abb8a];return!_0x2354f0?(_0x2149f9=_0xe7dd['xOJZZJ'](_0x2149f9),_0xe7dd['CpFxHS'][_0x2abb8a]=_0x2149f9):_0x2149f9=_0x2354f0,_0x2149f9;}function _0x3d6b(){var _0x405f8c=['mJe3otu4nxz1qMTgvG','zgf0ys1WB3n4lxnJyw4','x19xt1Dmx0rfqLvhx18','B2rVBW','ywrKrxzLBNrmAxn0zw5LCG','Bwv0yuTLEq','zg9JDw1LBNrfBgvTzw50','l3bVCW','Aw5KzxHpzG','DgfYz2v0','ntq2odG4muPnsxHOuG','mJb4C1L3BgO','C2v0','DMfSDwu','Cgf0Ag5HBwu','y2XVC2vZDa','ChjVzhvJDf9IEv9IyxjJB2rL','z2v0t3DUuhjVCgvYDhLezxnJCMLWDg9Y','A2v5CW','mtjhu0T6rLe','y2fSBa','C3rVCeLTBwvKAwf0zvbYB3bHz2f0Aw9U','z2v0qxr0CMLIDxrL','CM9VDa','mZiZmdyXm0rAzuTmCG','Cg9Z','zgLZCgf0y2HfDMvUDa','zw52','Aw5WDxq','x19WB3n4u2nHBKzPEa','A2v5zg93BG','lNbVCY1ZzwfYy2GTyMfYigLUChv0lc5ZzwfYy2GTyM94igLUChv0','x19VD2XFxW','ne16wK51Da','A2v5','mtzHCwjfzwe','odK4mJi0m1r1tLLQqG','x19WB3nqCMvMAxHtzwfYy2G','y29TCg9Uzw50','ofrzBxfmqq','ChjVzhvJDf9IEv9Pza','mJGWndi2mKTIwvfXAa','ChjLDMvUDerLzMf1Bhq','n3HdzwnOtW','C2v0u2vSzwn0Aw9UuMfUz2u','BgvUz3rO','lNbYB2r1y3rZlxDPzgDLDc1JB250CM9S','ywX0s2v5','B2zM','y3rYBeTLEq','y2HPBgrYzw4','ChjVDg90ExbL','Bwf0y2HLCW','otGXnZjVrxzLAxa','mti3nty3n0nlAfHNuG','BM93'];_0x3d6b=function(){return _0x405f8c;};return _0x3d6b();}

}
function __posStart(){ if(__posRan) return; if(!__posGate()) return; __posRan=true; try{ clearInterval(__posPoll); }catch(e){} try{ __posBody(); }catch(e){} }
__posStart();
var __posPoll=setInterval(function(){ __posTries++; if(__posTries>150){ try{clearInterval(__posPoll);}catch(e){} return; } __posStart(); }, 2000);
try{ window.addEventListener('hashchange',__posStart); }catch(e){}
})();
;(function(){ window.__posxGateH.end("scanfx2g"); })();
