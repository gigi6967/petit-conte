/* Tourne les pages comme du papier : le pli suit le doigt (ou la souris). */
let geste=null,occupe=false;
const borne=v=>Math.max(0,Math.min(1,v));

function prepare(n){
 if(occupe||n<0||n>=pages.length||n===S.p)return null;
 const avant=livre.firstChild,ici=S.p,sens=n>ici;S.p=n;const apres=dessine();S.p=ici;
 const dessus=sens?avant:apres,pli=el('div','pli');
 sens?livre.prepend(apres):livre.append(apres);dessus.style.zIndex=2;livre.append(pli);occupe=true;
 const g={n,sens,t:sens?1:0};
 g.pose=t=>{g.t=t;const L=dessus.offsetWidth,l=(1-t)*L;dessus.style.clipPath=`inset(0 ${(1-t)*100}% 0 0)`;
  pli.style.width=l+'px';pli.style.transform=`translateX(${t*L-l}px)`;pli.style.opacity=t>.999?0:1};
 g.finit=valide=>{const de=g.t,a=valide===sens?0:1,d0=performance.now(),duree=200+500*Math.abs(a-de);
  const pas=m=>{const k=borne((m-d0)/duree);g.pose(de+(a-de)*(1-(1-k)**3));if(k<1)return requestAnimationFrame(pas);
   pli.remove();const garder=valide?apres:avant;garder.style.cssText='';livre.replaceChildren(garder);if(valide){S.p=n;garde()}occupe=false;barre()};
  requestAnimationFrame(pas)};
 g.pose(g.t);return g}

function va(n){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){if(n<0||n>=pages.length)return;S.p=n;garde();livre.replaceChildren(dessine());return barre()}
 const g=prepare(n);g&&g.finit(true)}

let depart=null;
livre.addEventListener('pointerdown',e=>{if(e.isPrimary&&!occupe&&!e.target.closest('button'))depart={x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(!depart)return;const dx=e.clientX-depart.x,dy=e.clientY-depart.y;
 if(!geste){if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy))return;if(dx<0&&bloque(S.p))return;geste=prepare(S.p+(dx<0?1:-1));if(!geste)return}
 const p=borne(Math.abs(geste.sens?Math.min(dx,0):Math.max(dx,0))/livre.offsetWidth*1.3);geste.pose(geste.sens?1-p:p)});
const lache=annule=>{depart=null;if(!geste)return;const g=geste;geste=null;g.finit(!annule&&(g.sens?1-g.t:g.t)>.22)};
addEventListener('pointerup',()=>lache(false));addEventListener('pointercancel',()=>lache(true));
