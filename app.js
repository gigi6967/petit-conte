const D=DATA,$=(s,e=document)=>e.querySelector(s),livre=$('#livre'),CLE='conte_noel_v2';
let S={p:0,fait:{},trois:[],lan:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(CLE)||'{}'))}catch(e){}
const garde=()=>{try{localStorage.setItem(CLE,JSON.stringify(S))}catch(e){}};
const el=(tag,cls,txt,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;parent&&parent.append(e);return e};
const bouton=(p,t,f,cls)=>{const b=el('button',cls,t,p);b.onclick=()=>f(b);return b};

/* Panpan : un seul dessin, seuls les yeux et la bouche changent */
function lapin(h='content',w=70){
 const oeil=x=>h==='malin'&&x>50||h==='amour'?`<path d="M${x-5} 58q5-6 10 0" fill="none" stroke="#3b2a22" stroke-width="3"/>`:`<circle cx="${x}" cy="57" r="${h==='surpris'?6:4}" fill="#3b2a22"/>`;
 return `<svg viewBox="0 0 100 120" width="${w}" role="img" aria-label="Panpan le lapin"><g fill="#fffaf3" stroke="#b89a7a" stroke-width="2"><ellipse cx="36" cy="24" rx="9" ry="23"/><ellipse cx="66" cy="26" rx="9" ry="22" transform="rotate(${h==='oups'?50:14} 66 45)"/><ellipse cx="50" cy="100" rx="27" ry="18"/><circle cx="50" cy="62" r="28"/></g><ellipse cx="36" cy="24" rx="4" ry="15" fill="#f0a9ad"/>${oeil(39)}${oeil(61)}<path d="M46 67h8l-4 5z" fill="#d9707c"/><path d="${h==='oups'||h==='surpris'?'M45 80q5-6 10 0':'M41 75q9 9 18 0'}" fill="none" stroke="#3b2a22" stroke-width="2"/><path d="M28 87q22 10 44 0l-3 9q-19 7-38 0z" fill="#8b1e2d"/></svg>`}
function dit(p,texte,h){let z=$('.panpan',p)||el('div','panpan',null,p);z.innerHTML=lapin(h)+'<p></p>';$('p',z).textContent=texte}

const DECOR={
 parc:'<circle cx="55" cy="55" r="30" fill="#1f4d36"/><path d="M52 80h6v40h-6z" fill="#6b4226"/><path d="M90 92h80M90 104h80M100 104v18M160 104v18" stroke="#8b5a2b" stroke-width="7"/><text x="163" y="85" font-size="22">💥</text>',
 objets:'<text x="40" y="70" font-size="34">🧥 🍫</text><text x="40" y="115" font-size="34">🧣 🎁</text>',
 ghost:'<rect width="200" height="140" fill="#1b2233"/><path d="M75 110V60a25 25 0 0150 0v50l-12-9-13 9-13-9z" fill="#eef"/><circle cx="91" cy="62" r="4"/><circle cx="110" cy="62" r="4"/><text x="145" y="45" font-size="28">🧭</text>',
 statue:'<circle cx="165" cy="30" r="14" fill="#f0d48a"/><path d="M75 125h50v-15H75z" fill="#777"/><path d="M85 110l5-45h20l5 45z" fill="#aaa"/><circle cx="100" cy="52" r="15" fill="#aaa"/><circle cx="95" cy="50" r="3"/><circle cx="106" cy="50" r="3"/><text x="25" y="115" font-size="30">🌿</text>',
 repas:'<ellipse cx="100" cy="100" rx="75" ry="20" fill="#8b1e2d"/><text x="38" y="75" font-size="32">😂 🍝 🤣</text>',
 calin:'<text x="60" y="95" font-size="70">🫂</text><text x="45" y="45" font-size="24">❤️</text><text x="135" y="55" font-size="24">💢</text>'};
const art=n=>`<svg class="vignette" viewBox="0 0 200 140"><rect width="200" height="140" fill="#dfe9e4"/>${DECOR[n]}<circle cx="30" cy="20" r="2" fill="#fff"/><circle cx="120" cy="15" r="3" fill="#fff"/></svg>`;

/* Pages */
const pages=[{k:'couv'},{k:'accueil'},...D.chapitres.map((c,i)=>({k:'jeu',c,id:'c'+i})),...D.finales.map((c,i)=>({k:'jeu',c,id:'f'+i})),{k:'compteur'},{k:'lettre'},{k:'fin'}];
const bloque=i=>pages[i].k==='jeu'&&!S.fait[pages[i].id];

function gagne(id,box,msg,pan){S.fait[id]=1;garde();if(msg)el('p','msg',msg,box);dit(box,pan||'Bravo ! Tourne la page.','amour');bouton(box,'Continuer',()=>va(S.p+1));barre()}

function quiz(box,q,id,suite){el('h2',null,q.q,box);const z=el('div','choix',null,box),retour=el('p','msg',null,box);
 const fin=()=>{[...z.children].forEach((b,i)=>{b.disabled=true;if(q.o[i][1])b.className='ok'});retour.remove();suite?suite():gagne(id,box,q.win,q.panpan)};
 q.o.map((o,i)=>[o,Math.random()]).sort((a,b)=>a[1]-b[1]);
 q.o.forEach(o=>bouton(z,o[0],b=>{if(o[1])return fin();b.className='';void b.offsetWidth;b.className='non';retour.textContent=q.bad;dit(box,'Oups. Même moi je le savais.','oups')}));
 if(S.fait[id])fin();else if(q.h)bouton(box,'Un indice ?',b=>b.textContent=q.h)}

const OBJETS=[['🪢','Élastique'],['🧥','Pull'],['🍫','Chocolat'],['🧣','Plaid']];
const objet=(p,o,tag='div')=>{const b=el(tag,'objet',null,p);el('b',null,o[0],b);b.append(o[1]);return b};
const JEUX={
 quiz:(box,c,id)=>c.suite?quiz(box,c,id,()=>{el('p','msg',c.win,box);quiz(el('div',null,null,box),c.suite,id)}):quiz(box,c,id),
 memoire(box,c,id){const bonus=()=>{box.textContent='';quiz(box,c.bonus,id)};
  if(S.fait[id])return bonus();
  el('h2',null,'Ouvre bien les yeux',box);const z=el('div','ligne',null,box);
  bouton(box,'Je suis prête !',b=>{b.remove();OBJETS.forEach((o,i)=>{const d=objet(z,o);d.className+=' apparait';d.style.animationDelay=i*.3+'s'});dit(box,'Retiens tout ! Tu as 7 secondes.','surpris');
   setTimeout(()=>{z.textContent='';const pris=new Set(),info=el('p','msg','Retrouve les 4 objets.',box);
    [...OBJETS,['🧸','Peluche'],['🧤','Gants']].sort(()=>Math.random()-.5).forEach(o=>{const x=objet(z,o,'button');x.onclick=()=>{if(!OBJETS.some(y=>y[1]===o[1])){info.textContent='Celui-là n’y était pas !';return dit(box,'Un intrus !','oups')}x.classList.add('ok');pris.add(o[1]);if(pris.size===4)setTimeout(bonus,600)}})},7000)})},
 trois(box,c,id){el('h2',null,c.q,box);const z=el('div','choix',null,box),m=el('p','msg',null,box);let fini=false;
  const verifie=()=>{if(!fini&&S.trois.length===3){fini=true;gagne(id,box,c.fin,'Trois sur trois. Un câlin pour moi aussi ?')}};
  c.trois.forEach((t,i)=>{const b=bouton(z,t[0],()=>{m.textContent=t[1];if(!S.trois.includes(i)){S.trois.push(i);garde()}b.className='ok';b.textContent='✓ '+t[0];verifie()});if(S.trois.includes(i)){b.className='ok';b.textContent='✓ '+t[0]}});verifie()},
 date(box,c,id){el('h2',null,c.q,box);const z=el('div','ligne',null,box),v=S.fait[id]?[...c.reponse].map(Number):Array(8).fill(0);
  v.forEach((n,i)=>{bouton(z,n,b=>{v[i]=(v[i]+1)%10;b.textContent=v[i]}).disabled=!!S.fait[id];if(i===1||i===3)el('span',null,'/',z)});
  if(S.fait[id])return gagne(id,box);
  el('p','msg','Touche chaque case pour changer le chiffre.',box);
  bouton(box,'Valider',b=>{if(v.join('')!==c.reponse)return dit(box,'Pas encore… Demande-moi un indice !','malin');b.remove();[...z.children].forEach(x=>x.disabled=true);gagne(id,box)});let k=0;bouton(box,'Un indice ?',b=>{dit(box,c.h[k],'malin');k=Math.min(k+1,c.h.length-1);b.textContent='Un autre indice ?'})},
 lanternes(box,c,id){el('h2',null,c.q,box);el('p',null,c.texte,box);const z=el('div','ligne',null,box);let fini=false;
  const verifie=()=>{if(!fini&&S.lan.length===c.items.length){fini=true;gagne(id,box,c.win)}};
  c.items.forEach((t,i)=>{const b=bouton(z,'🏮 '+t,()=>{if(!S.lan.includes(i)){S.lan.push(i);garde()}b.classList.add('ok');verifie()},'lan');if(S.lan.includes(i))b.classList.add('ok')});verifie()}};

function duree(){const a=new Date(...D.debut),n=new Date();if(n<a)return[0,0,0];let m=(n.getFullYear()-a.getFullYear())*12+n.getMonth()-a.getMonth();
 const plus=k=>new Date(a.getFullYear(),a.getMonth()+k,a.getDate());if(plus(m)>n)m--;const d=plus(m);
 const j=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-d)/864e5);return[m,j,n.getHours()]}
let horloge;

function dessine(){clearInterval(horloge);const P=pages[S.p],pg=el('section','page');const face=()=>el('div','face',null,pg);
 if(P.k==='jeu'){const c=P.c,g=face();if(c.n){el('p',null,c.n,g);el('h1',null,c.t,g);el('p',null,c.intro,g);g.insertAdjacentHTML('beforeend',art(c.art));dit(g,c.say,'malin')}
  else{el('h1',null,c.t,g);el('p',null,'Encore un secret à percer pour ouvrir la fin du livre.',g);g.insertAdjacentHTML('beforeend',lapin('malin',130))}
  JEUX[c.type](face(),c,P.id);return pg}
 pg.classList.add('seule');const f=face();
 if(P.k==='couv'){pg.classList.add('couv');el('p',null,'❄ ✦ 🎄 ✦ ❄',f);el('h1',null,'Notre petit conte de Noël',f);f.insertAdjacentHTML('beforeend',lapin('content',150));el('p',null,'Une histoire écrite pour toi',f);bouton(f,'Ouvrir le livre',()=>va(1))}
 if(P.k==='accueil'){f.classList.add('fondu');D.accueil.split('\n\n').forEach((t,i)=>el('p',null,t,f).style.animationDelay=i*.7+'s');f.insertAdjacentHTML('beforeend',lapin())}
 if(P.k==='compteur'){el('h1',null,'Depuis le début de notre histoire',f);const z=el('div','temps',null,f),n=['mois','jours','heures'].map(u=>{const d=el('div',null,null,z),b=el('b',null,0,d);d.append(u);return b});
  const tic=()=>duree().forEach((v,i)=>n[i].textContent=v);tic();horloge=setInterval(tic,30000);el('p','msg',D.compteur,f);dit(f,'J’ai compté avec mes pattes.','amour')}
 if(P.k==='lettre'){el('h1',null,'Une lettre pour toi',f);bouton(f,'💌 Ouvrir l’enveloppe',b=>{b.remove();el('div','lettre fondu',D.lettre,f)})}
 if(P.k==='fin'){el('h1',null,'Fin… pour le moment',f);el('p','msg',D.fin,f);let n=0;const z=el('div',null,null,f);z.innerHTML=lapin('amour',140);z.onclick=()=>{if(++n===7)D.archives.forEach(t=>el('p','msg','📜 '+t,f))}}
 return pg}

function barre(){$('#num').textContent=S.p?S.p+' / '+(pages.length-1):'';$('#prec').disabled=!S.p;$('#suiv').disabled=S.p>=pages.length-1||bloque(S.p)}
addEventListener('keydown',e=>{if(e.key==='ArrowLeft')va(S.p-1);if(e.key==='ArrowRight'&&!bloque(S.p))va(S.p+1)});
$('#prec').onclick=()=>va(S.p-1);$('#suiv').onclick=()=>va(S.p+1);
$('#reset').onclick=()=>{if(confirm('Recommencer l’aventure depuis le début ?')){try{localStorage.removeItem(CLE)}catch(e){}location.reload()}};
for(let i=0;i<25;i++){const f=el('i','',null,$('#neige'));f.style.cssText=`left:${Math.random()*100}%;animation-duration:${9+Math.random()*10}s;animation-delay:-${Math.random()*15}s`}
S.p=Math.min(S.p,pages.length-1);livre.append(dessine());barre();
