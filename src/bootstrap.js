// Keep diagnostics outside the scene so startup failures cannot hide them.
function report(error,fatal){
 const text=error?.stack||error?.message||String(error);
 if(fatal)window.__clairFatal=true;
 let panel=document.getElementById('clair-diagnostic');
 if(!panel){panel=document.createElement('aside');panel.id='clair-diagnostic';panel.style.cssText='position:fixed;z-index:99999;left:12px;right:12px;bottom:12px;max-height:45vh;overflow:auto;background:#101b30;color:#fff;border:1px solid #8ca5c6;border-radius:10px;padding:14px;font:13px system-ui;pointer-events:auto;white-space:pre-wrap';document.body.append(panel);}
 panel.replaceChildren();const title=document.createElement('strong');title.textContent=fatal?'Clair de Lune — startup/runtime error':'Clair de Lune — graphics warning';const pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;max-height:24vh;overflow:auto';pre.textContent=text;const safe=document.createElement('a');const url=new URL(location.href);url.searchParams.set('safe','1');safe.href=url.href;safe.style.color='#b8d8ff';safe.textContent='Reload without postprocessing';const close=document.createElement('button');close.textContent='Hide';close.style.marginLeft='12px';close.onclick=()=>panel.remove();panel.append(title,pre,safe,close);
}
window.clairWarning=e=>report(e,false);
window.clairFailure=e=>report(e,true);
window.addEventListener('error',e=>{if(e.error)report(e.error,true);});
window.addEventListener('unhandledrejection',e=>report(e.reason,true));
import('./main.js').catch(e=>report(e,true));
