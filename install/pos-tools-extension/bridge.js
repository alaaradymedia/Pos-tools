(function(){
// One generic bridge. Each tool keeps its own event, attribute and storage key: posx-<k>, data-posx-<k>, on_<k>.
// The list of tools comes from features.js (built-in list, then the cached copy of <channel>-features.json).
var F=self.POSX_FEAT,list=F.DEFAULT,chan='stable',wired={},MK=F.MASTER;
try{chan=window.localStorage.getItem('posx_channel')==='test'?'test':'stable';}catch(e){}
function isOn(v){return v!==false;}
function cur(t){return t.sa?(document.documentElement.getAttribute(t.sa)||'conn'):'ok';}
function send(t){try{chrome.runtime.sendMessage({t:'status',k:t.k,v:cur(t)});}catch(e){}}
var pushed={};
function push(t,on){var v=on?'on':'off';if(pushed[t.k]===v&&document.documentElement.getAttribute('data-posx-'+t.k)===v)return;pushed[t.k]=v;document.documentElement.setAttribute('data-posx-'+t.k,v);window.dispatchEvent(new CustomEvent('posx-'+t.k,{detail:v}));}
function wire(t){
 if(wired[t.k])return;wired[t.k]=1;
 if(t.sa){try{new MutationObserver(function(){send(t);}).observe(document.documentElement,{attributes:true,attributeFilter:[t.sa]});}catch(e){}send(t);}
}
function applyAll(){
 var keys=list.map(function(t){return t.key;});keys.push(MK);
 chrome.storage.local.get(keys,function(r){var m=isOn(r[MK]);try{document.documentElement.setAttribute('data-posx-master',m?'on':'off');}catch(e){}list.forEach(function(t){wire(t);push(t,m&&isOn(r[t.key]));});});
}
function reload(){F.load(function(x){list=x.list;applyAll();});}
try{chrome.storage.local.set({posx_ch:chan});}catch(e){}
reload();
// refresh the list from GitHub once per page load; a new row reaches the popup, the icon and this bridge
F.fetchFor(chan,function(){});
chrome.storage.onChanged.addListener(function(c,a){
 if(a!=='local')return;
 if(c[F.CACHE]||c[F.CHKEY]){reload();return;}
 if(c[MK]){applyAll();return;}
 list.forEach(function(t){if(c[t.key])applyAll();});
});
chrome.runtime.onMessage.addListener(function(m,s,r){
 if(m&&m.t==='ping'){var o={};list.forEach(function(t){o[t.k]=cur(t);});r({v:o,ver:(document.documentElement.getAttribute('data-posx-ver')||'').split(' ')[0],ch:chan});}
});
})();


[exit code: 0]
