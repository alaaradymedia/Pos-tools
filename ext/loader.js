// Pos tools loader: reads <channel>-version.json from GitHub Pages and loads every file
// it lists, in order, into the page. Nothing else is needed: a fresh install works with
// this one file, and every new release is picked up on the next page refresh.
(function(){
if(window.__posxSimpleLoader)return;window.__posxSimpleLoader=1;
var BASE='https://alaaradymedia.github.io/Pos-tools/',CH='stable';
function bust(u){return u+(u.indexOf('?')<0?'?':'&')+'t='+Date.now();}
function inline(u){
  fetch(bust(u),{cache:'no-store',credentials:'omit'}).then(function(r){return r.ok?r.text():'';}).then(function(t){
    if(!t||t.length<50)return;
    try{var s=document.createElement('script');s.textContent=t;(document.head||document.documentElement).appendChild(s);s.remove();}catch(e){}
  }).catch(function(){});
}
fetch(bust(BASE+CH+'-version.json'),{cache:'no-store',credentials:'omit'})
 .then(function(r){return r.json();})
 .then(function(j){
   if(!j||!j.files||!j.files.length)return;
   var head=document.head||document.documentElement;
   j.files.forEach(function(n){
     var u=BASE+CH+'-'+n+'?v='+encodeURIComponent(j.version||'')+'&t='+Date.now();
     var s=document.createElement('script');
     s.src=u;s.async=false;
     s.onerror=function(){inline(BASE+CH+'-'+n);};
     head.appendChild(s);
   });
 }).catch(function(){});
})();
