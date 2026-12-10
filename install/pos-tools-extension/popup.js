var F=self.POSX_FEAT,listEl=document.getElementById('list'),hint=document.getElementById('hint'),verEl=document.getElementById('ver');
var MSG={ok:'\u2713 \u0645\u0631\u0643\u0651\u0628\u0629 \u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062d\u0629',wait:'... \u0628\u062a\u0633\u062a\u0646\u0649 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0623\u0635\u0646\u0627\u0641',conn:'\u2022 \u0645\u062a\u0635\u0644\u0629 \u0628\u0627\u0644\u0635\u0641\u062d\u0629',off:'\u2022 \u0645\u062a\u0635\u0644\u0629 (\u0645\u0637\u0641\u064a\u0629)'};
var feats=[],rows=[],sig='',lastRes=null,chan=null,MK=F.MASTER,mOn=true;
var masterEl=document.getElementById('master'),mSw=document.getElementById('mswitch'),mState=document.getElementById('mstate');
function showMaster(on){mOn=on;masterEl.classList.toggle('on',on);masterEl.classList.toggle('moff',!on);document.body.classList.toggle('mon',on);document.body.classList.toggle('moff',!on);listEl.classList.toggle('moff',!on);mState.textContent=on?'\u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0634\u063a\u0627\u0644\u0629':'\u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0645\u062a\u0648\u0642\u0641\u0629 - \u0627\u0644\u0640POS \u0632\u064a \u0645\u0627 \u0647\u0648 \u0627\u0644\u0623\u0635\u0644\u064a';paint();}
mSw.addEventListener('click',function(){var o={};o[MK]=!mOn;chrome.storage.local.set(o,function(){showMaster(!mOn);});});
chrome.storage.local.get(MK,function(st){showMaster(st[MK]!==false);});
function setVer(v){if(verEl&&v)verEl.textContent='v'+v;}
try{setVer(chrome.runtime.getManifest().version);}catch(e){}
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function show(row,on){row.classList.toggle('on',on);}
function render(list){
 var s=JSON.stringify(list);if(s===sig)return;sig=s;feats=list;
 listEl.textContent='';rows=[];
 list.forEach(function(f){
  var r=mk('div','row');r.dataset.k=f.k;r.dataset.key=f.key;
  var t=mk('div','txt');t.appendChild(mk('b',null,f.title));t.appendChild(mk('small',null,f.desc));t.appendChild(mk('em','pg','...'));
  var b=mk('button','sw');b.setAttribute('aria-label','\u062a\u0634\u063a\u064a\u0644 / \u0625\u064a\u0642\u0627\u0641');b.appendChild(document.createElement('i'));
  b.addEventListener('click',function(){chrome.storage.local.get(f.key,function(st){var n=!(st[f.key]!==false);var o={};o[f.key]=n;chrome.storage.local.set(o,function(){show(r,n);paint();});});});
  r.appendChild(t);r.appendChild(b);listEl.appendChild(r);rows.push(r);
 });
 chrome.storage.local.get(list.map(function(f){return f.key;}),function(st){rows.forEach(function(r){show(r,st[r.dataset.key]!==false);});paint();});
}
function paint(){
 rows.forEach(function(r){
  var f=feats.filter(function(x){return x.k===r.dataset.k;})[0],p=r.querySelector('.pg');
  if(!lastRes||!f||!f.sa){p.textContent='';return;}
  var v=lastRes.v&&lastRes.v[f.k];p.textContent=(mOn&&r.classList.contains('on'))?(MSG[v]||MSG.conn):MSG.off;
 });
}
function ping(){try{chrome.tabs.query({active:true,currentWindow:true},function(t){if(!t||!t[0]){return;}chrome.tabs.sendMessage(t[0].id,{t:'ping'},function(res){
 var bad=chrome.runtime.lastError||!res;lastRes=bad?null:res;
 if(!bad&&res.ver)setVer(res.ver);
 if(!bad&&res.ch&&res.ch!==chan){chan=res.ch;refetch();}
 hint.textContent=bad?'\u2717 \u0645\u0634 \u0645\u062a\u0635\u0644\u0629 \u0628\u0627\u0644\u0635\u0641\u062d\u0629 \u062f\u064a (\u0627\u0641\u062a\u062d \u0627\u0644\u0640POS \u0648\u0627\u0639\u0645\u0644 F5)':'';paint();});});}catch(e){}}
// first the saved list (or the built-in one) so the popup is never empty, then the live list from GitHub
function refetch(){F.fetchFor(chan||'stable',function(){});}
F.load(function(x){chan=x.ch;render(x.list);refetch();});
chrome.storage.onChanged.addListener(function(c,a){if(a==='local'&&c[MK])showMaster(c[MK].newValue!==false);if(a==='local'&&(c[F.CACHE]||c[F.CHKEY]))F.load(function(x){render(x.list);});});

// ---- remote look: <channel>-popup.css + <channel>-popup.json on GitHub Pages, last good copy cached; local popup.css is the fallback ----
var TK='posx_theme',TBASE=F.BASE;
function cleanCss(c){return(typeof c==='string'&&c.length<=60000&&!/@import|expression\(|javascript:|url\(\s*(?!['"]?data:)/i.test(c))?c:null;}
function t1(s,n){return typeof s==='string'?s.replace(/[\u0000-\u001f]/g,' ').trim().slice(0,n):'';}
function setTxt(id,v){var e=document.getElementById(id);if(e&&v)e.textContent=v;}
function applyTheme(t){
 if(!t)return;
 var s=document.getElementById('rtheme');if(!s){s=document.createElement('style');s.id='rtheme';document.documentElement.appendChild(s);}
 if(s.textContent!==t.css)s.textContent=t.css||'';
 var c=t.cfg||{};setTxt('ttl',t1(c.title,60));setTxt('by',t1(c.name,60));setTxt('sub',t1(c.sub,80));
 var cr=document.getElementById('credit');if(cr&&c.credit){cr.firstChild.nodeValue=t1(c.credit,60);}
 if(c.cls&&/^[a-z0-9-]{1,30}$/.test(c.cls))document.body.className=document.body.className.replace(/\btheme-\S+/g,'')+' theme-'+c.cls;
}
function showPage(){var h=document.getElementById('hide');if(h)h.remove();}
function fetchTheme(ch){
 var u=TBASE+ch+'-popup',q='?t='+Date.now();
 Promise.all([fetch(u+'.css'+q,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text();}),fetch(u+'.json'+q,{cache:'no-store'}).then(function(r){return r.ok?r.json():{};}).catch(function(){return {};})]).then(function(a){
  var css=cleanCss(a[0]);if(css==null)return;var t={css:css,cfg:a[1]&&typeof a[1]==='object'?a[1]:{}};
  chrome.storage.local.get(TK,function(st){var all=st[TK]||{};if(JSON.stringify(all[ch])!==JSON.stringify(t)){all[ch]=t;var o={};o[TK]=all;chrome.storage.local.set(o);}applyTheme(t);});
 }).catch(function(){});
}
try{setTimeout(showPage,400);chrome.storage.local.get([TK,F.CHKEY],function(st){var ch=st[F.CHKEY]==='test'?'test':'stable';applyTheme(st[TK]&&st[TK][ch]);showPage();fetchTheme(ch);});}catch(e){showPage();}
ping();setInterval(ping,1500);
