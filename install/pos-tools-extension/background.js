importScripts('features.js');
var F=self.POSX_FEAT;
function iconData(on){try{var c=new OffscreenCanvas(32,32),x=c.getContext('2d');x.clearRect(0,0,32,32);x.beginPath();x.arc(16,16,15,0,Math.PI*2);x.fillStyle=on?'#16a34a':'#dc2626';x.fill();x.fillStyle='#ffffff';x.font='bold 17px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('P',16,17);return x.getImageData(0,0,32,32);}catch(e){return null;}}
// the icon is "on" when any tool marked icon:1 in the list is on
function apply(){
 F.load(function(x){
  var keys=x.list.filter(function(t){return t.icon;}).map(function(t){return t.key;});
  if(!keys.length)keys=x.list.map(function(t){return t.key;});
  var all=keys.concat([F.MASTER]);
  chrome.storage.local.get(all,function(r){
   var on=r[F.MASTER]!==false&&keys.some(function(k){return r[k]!==false;});
   try{var d=iconData(on);if(d)chrome.action.setIcon({imageData:d});}catch(e){}
   chrome.action.setTitle({title:on?'\u0623\u062f\u0648\u0627\u062a \u0646\u0642\u0637\u0629 \u0627\u0644\u0628\u064a\u0639 - \u0634\u063a\u0627\u0644\u0629':'\u0623\u062f\u0648\u0627\u062a \u0646\u0642\u0637\u0629 \u0627\u0644\u0628\u064a\u0639 - \u0645\u0637\u0641\u064a\u0629'});
  });
 });
}
chrome.runtime.onInstalled.addListener(apply);
chrome.runtime.onStartup.addListener(apply);
chrome.storage.onChanged.addListener(function(c,a){if(a==='local')apply();});
var BT={conn:['\u2022','#64748b'],wait:['...','#f59e0b'],ok:['\u2713','#16a34a'],off:['','#64748b']};
var ST={};
chrome.runtime.onMessage.addListener(function(m,s){if(m&&m.t==='status'&&s.tab){var o=ST[s.tab.id]=ST[s.tab.id]||{};o[m.k]=m.v;var v='ok';var vals=Object.keys(o).map(function(k){return o[k];});if(vals.indexOf('wait')>=0)v='wait';else if(vals.indexOf('conn')>=0)v='conn';var b=BT[v]||BT.conn;chrome.action.setBadgeText({tabId:s.tab.id,text:b[0]});chrome.action.setBadgeBackgroundColor({tabId:s.tab.id,color:b[1]});}});
chrome.tabs.onRemoved.addListener(function(id){delete ST[id];});
apply();
