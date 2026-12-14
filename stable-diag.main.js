;/* 2.15.2: the diagnostics page, for Alaa's question "why does it work there and not here".
   A read-only status report of what this till actually has loaded: the module set the loader fetched and
   each module's own marker and size, every global our modules define, the last error any of them caught,
   and the browser's version, zoom and viewport. No item names, no customers, no order data - only module
   names, sizes, flag names and numbers.
   Ctrl+Alt+D on the till shows it in a box with a Copy button; the extension popup links to the same page.
   Nothing here changes the till: no clicks, no keys taken, no writes. */
;(function(){
 if(window.__posxDiagRan) return; window.__posxDiagRan=1;
 var DIAG_VERSION='2.15.2';
 try{ window.__posxSrc=window.__posxSrc||{}; window.__posxSrc['diag']='STABLE-diag'; }catch(e){}
 var LAST={err:null,when:null};
 try{
  window.addEventListener('error',function(e){ try{ var m=String((e&&e.message)||''); if(!m) return; LAST.err=m+' @ '+(e&&e.filename?String(e.filename).split('/').pop():'')+':'+((e&&e.lineno)||0); LAST.when=Date.now(); }catch(x){} },true);
  window.addEventListener('unhandledrejection',function(e){ try{ var m=String((e&&e.reason&&e.reason.message)||(e&&e.reason)||''); if(!m) return; LAST.err='promise: '+m; LAST.when=Date.now(); }catch(x){} },true);
 }catch(e){}
 function cached(){
  try{ var c=JSON.parse(localStorage.getItem('posx_remote_v1')||'null'); if(c&&c.files&&c.order) return c; }catch(e){}
  return null;
 }
 var GLOBALS=['__posxNoStock','__posxLotPlan','__posxPackSwitchOn','__posxPackNext','__posxDistribute','__posxDistOn',
  '__posxDriveLotDialog','__posxFixLineLot','__posxNearestLot','__posxKb201Reset','__posxPane','__posxSelPaint',
  '__posxSelUnpaint','__posxQtyCap','__posxTabRestore','__posxKb255p','__pxCashierOwn','__pxRefundOwn',
  '__posPrefixSearch','__posxStockMode','__posxSearchLoader','__pxUndo','__pxLotWrite','__posxGateH',
  '__posxFindPos','__posxLocked','__posxSrc','__posxRemote','__posxAddDbg','__px261RefundClick','__posxDiag'];
 function globalsState(){
  var out=[];
  for(var i=0;i<GLOBALS.length;i++){ var n=GLOBALS[i],v; try{ v=window[n]; }catch(e){ v=undefined; }
   out.push({ n:n, ok:(typeof v!=='undefined'), type:(typeof v) }); }
  return out;
 }
 function moduleRows(){
  var c=cached(), src=(window.__posxSrc||{}), rows=[];
  var order=(c&&c.order)?c.order:[];
  for(var i=0;i<order.length;i++){
   var f=order[i], base=String(f).replace(/\.main\.js$/,''), t=(c.files&&c.files[f])||'';
   var mark=src[base]||'';
   rows.push({ name:f, size:(typeof t==='string'?t.length:0), marker:mark, loaded:!!mark||(typeof t==='string'&&t.length>50) });
  }
  return rows;
 }
 function lastErr(){
  if(LAST.err) return LAST.err;
  var cands=['__posxErr','__pxErr','__pxStepErr','__pxKbErr'];
  for(var i=0;i<cands.length;i++){ try{ var v=window[cands[i]]; if(v&&(typeof v==='string'||(v.length&&v[0]))) return String(v.length?v[0]:v).slice(0,160); }catch(e){} }
  try{ if(window.__px261RefundClick&&window.__px261RefundClick.err) return 'refund: '+String(window.__px261RefundClick.err).slice(0,120); }catch(e){}
  return 'none';
 }
 function snapshot(){
  var c=cached();
  var d=document.documentElement;
  var rows=moduleRows();
  var gs=globalsState();
  var loadedCount=0; for(var i=0;i<rows.length;i++) if(rows[i].loaded) loadedCount++;
  var presentCount=0; for(var j=0;j<gs.length;j++) if(gs[j].ok) presentCount++;
  return {
   diag:DIAG_VERSION,
   set:{ channel:(c&&c.ch)||'', version:(c&&c.ver)||'', files:(c&&c.order?c.order.length:0),
         attrVer:d.getAttribute('data-posx-ver')||'', attrNext:d.getAttribute('data-posx-ver-next')||'' },
   modules:rows, modulesLoaded:loadedCount, modulesTotal:rows.length,
   globals:gs, globalsPresent:presentCount, globalsTotal:gs.length,
   lastError:lastErr(),
   browser:{ ua:navigator.userAgent, dpr:window.devicePixelRatio||1,
             viewport:(window.innerWidth||0)+'x'+(window.innerHeight||0),
             zoom:(function(){ try{ return Math.round((window.outerWidth/window.innerWidth)*100); }catch(e){ return 0; } })() },
   flags:(function(){ var o={}; try{ for(var i=0;i<d.attributes.length;i++){ var a=d.attributes[i]; if(String(a.name).indexOf('data-posx-')===0) o[a.name]=a.value; } }catch(e){} return o; })()
  };
 }
 function text(){
  var s=snapshot(), L=[];
  L.push('POS tools diagnostics '+s.diag);
  L.push('set: channel '+s.set.channel+' version '+s.set.version+' files '+s.set.files+' | attr '+s.set.attrVer+(s.set.attrNext?' next '+s.set.attrNext:''));
  L.push('modules '+s.modulesLoaded+'/'+s.modulesTotal);
  for(var i=0;i<s.modules.length;i++){ var m=s.modules[i];
   L.push('  '+(m.loaded?'+':'-')+' '+m.name+'  '+m.size+' chars  '+(m.marker||'(no marker)')); }
  L.push('globals '+s.globalsPresent+'/'+s.globalsTotal);
  var miss=[],have=[];
  for(var j=0;j<s.globals.length;j++){ (s.globals[j].ok?have:miss).push(s.globals[j].n); }
  L.push('  present: '+have.join(' '));
  L.push('  missing: '+(miss.length?miss.join(' '):'none'));
  L.push('last error: '+s.lastError);
  L.push('browser: '+(String(s.browser.ua).match(/Chrome\/[0-9.]+/)||['Chrome ?'])[0]+'  dpr '+s.browser.dpr+'  viewport '+s.browser.viewport+'  zoom ~'+s.browser.zoom+'%');
  return L.join('\n');
 }
 try{ window.__posxDiag=snapshot; window.__posxDiagText=text; }catch(e){}
 /* the popup cannot see this page's globals (it runs in its own world), so the same text is published
    into an inert <script type="application/json"> node that the extension's bridge can read and hand to
    the popup. it holds module names, sizes, flag names and numbers only. */
 function publish(){ try{ var n=document.getElementById('posx-diag-data');
   if(!n){ n=document.createElement('script'); n.type='application/json'; n.id='posx-diag-data'; (document.head||document.documentElement).appendChild(n); }
   n.textContent=text(); }catch(e){} }
 try{ publish(); setInterval(publish,2000); }catch(e){}
 function css(){
  if(document.getElementById('posx-diag-css')) return;
  var st=document.createElement('style'); st.id='posx-diag-css';
  st.textContent='#posx-diag-wrap{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:2147483000;display:flex;align-items:center;justify-content:center;direction:ltr}'+
   '#posx-diag-box{background:#fff;color:#0f172a;width:min(760px,92vw);max-height:86vh;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;font:12px/1.45 ui-monospace,Menlo,Consolas,monospace}'+
   '#posx-diag-box header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid #e2e8f0;font-weight:700;font-family:Roboto,Arial,sans-serif}'+
   '#posx-diag-box pre{margin:0;padding:12px;overflow:auto;white-space:pre-wrap;word-break:break-word}'+
   '#posx-diag-box footer{display:flex;gap:8px;justify-content:flex-end;padding:10px 12px;border-top:1px solid #e2e8f0}'+
   '#posx-diag-box button{font:inherit;padding:6px 12px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer}'+
   '#posx-diag-box button.p{background:#317faf;border-color:#317faf;color:#fff}';
  (document.head||document.documentElement).appendChild(st);
 }
 function show(){
  css();
  var old=document.getElementById('posx-diag-wrap'); if(old) old.remove();
  var w=document.createElement('div'); w.id='posx-diag-wrap';
  var b=document.createElement('div'); b.id='posx-diag-box';
  var h=document.createElement('header'); h.textContent='POS tools diagnostics';
  var pre=document.createElement('pre'); pre.id='posx-diag-pre'; pre.textContent=text();
  var f=document.createElement('footer');
  var cp=document.createElement('button'); cp.className='p'; cp.textContent='Copy';
  var rf=document.createElement('button'); rf.textContent='Refresh';
  var cl=document.createElement('button'); cl.textContent='Close';
  f.appendChild(rf); f.appendChild(cp); f.appendChild(cl);
  b.appendChild(h); b.appendChild(pre); b.appendChild(f); w.appendChild(b);
  (document.body||document.documentElement).appendChild(w);
  cp.onclick=function(){ try{ var t=pre.textContent; if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(t); } else { var ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } cp.textContent='Copied'; setTimeout(function(){ cp.textContent='Copy'; },1200); }catch(e){ cp.textContent='Copy failed'; } };
  rf.onclick=function(){ pre.textContent=text(); };
  cl.onclick=function(){ w.remove(); };
  w.onclick=function(ev){ if(ev.target===w) w.remove(); };
  return w;
 }
 try{ window.__posxDiagShow=show; }catch(e){}
 try{
  document.addEventListener('keydown',function(ev){
   try{
    if(!ev.ctrlKey||!ev.altKey) return;
    if(ev.code!=='KeyD'&&ev.key!=='d'&&ev.key!=='D') return;
    ev.preventDefault(); ev.stopPropagation(); try{ ev.stopImmediatePropagation(); }catch(e){}
    show();
   }catch(e){}
  },true);
 }catch(e){}
})();
