/* ---- Ropa de Kerman · imágenes en la carpeta ropa/ ----
   Mantiene todas las prendas originales y añade una categoría deportiva independiente.
   Archivos deportivos: ropa/deportivo-negro.webp, ropa/deportivo-rojo.webp, ropa/deportivo-azul.webp. */
const ROPA=[{id:'rp-1',n:'Conjunto murciélago',c:'heroes',price:35,pos:{x:4.9,y:33.3,w:90.2}},
 {id:'rp-2',n:'Bata con bufanda',c:'casual',price:30,pos:{x:5.3,y:35.2,w:89.5}},
 {id:'rp-3',n:'Conjunto de mago',c:'fantasia',price:40,pos:{x:-1.2,y:1.6,w:102.2}},
 {id:'rp-4',n:'Capa de medusas',c:'fantasia',price:50,pos:{x:1.8,y:35.1,w:97.8}},
 {id:'rp-5',n:'Atuendo de Gambito',c:'heroes',price:60,fr:4,seq:[0,2,1,3,1,2],nb:1,pos:{x:2.65,y:6.68,w:95.06}},
 {id:'rp-6',n:'Traje de Wolverine',c:'heroes',price:45,ext:'webp',pos:{x:4.9,y:37.2,w:90.2}},
 {id:'rp-7',n:'Soldado del Invierno',c:'heroes',price:55,ext:'webp',pos:{x:4.9,y:37.4,w:90.2}},
 {id:'rp-9',n:'Traje de Deadpool',c:'heroes',price:55,ext:'webp',pos:{x:4.9,y:37.6,w:90.2}},
 {id:'rp-10',n:'Nightcrawler',c:'heroes',price:60,ext:'webp',nb:1,pos:{x:2.9,y:4.7,w:94.6}},
 {id:'yotaro',n:'Yotaro',c:'heroes',price:40,ext:'webp',nb:3,pos:{x:0,y:0,w:100}},
 {id:'rp-8',n:'Árbol de Navidad',c:'navidad',price:45,ext:'webp',nb:1,pos:{x:4.0,y:4.2,w:92.4}},
 {id:'rp-13',n:'Traje de Papá Noel',c:'navidad',price:40,ext:'webp',pos:{x:4.9,y:37.6,w:90.2}},
 {id:'rp-11',n:'Sirvienta gatita',c:'disfraces',price:50,ext:'webp',nb:2,pos:{x:7.2,y:9.2,w:86}},
 {id:'rp-14',n:'Sirvienta clásica',c:'disfraces',price:40,ext:'webp',pos:{x:4.9,y:36.6,w:90.2}},
 {id:'rp-12',n:'Esmoquin blanco',c:'disfraces',price:50,ext:'webp',pos:{x:4.9,y:35.9,w:90.2}},
 {id:'deportivo-negro',n:'Conjunto deportivo negro',c:'deportes',price:30,ext:'webp',pos:{x:0,y:0,w:100}},
 {id:'deportivo-rojo',n:'Conjunto deportivo rojo',c:'deportes',price:30,ext:'webp',pos:{x:0,y:0,w:100}},
 {id:'deportivo-azul',n:'Conjunto deportivo azul',c:'deportes',price:30,ext:'webp',pos:{x:0,y:0,w:100}},
 {id:'pillamaceleste',n:'Pijama celeste',c:'pijamas',price:25,ext:'webp',pos:{x:0,y:0,w:100}},
 {id:'pillamaazul',n:'Pijama azul',c:'pijamas',price:25,ext:'webp',pos:{x:0,y:0,w:100}},
 {id:'pillamarojo',n:'Pijama rojo',c:'pijamas',price:25,ext:'webp',alt:['pillamaroja'],pos:{x:0,y:0,w:100}},
 {id:'pillamarosa',n:'Pijama rosa',c:'pijamas',price:25,ext:'webp',pos:{x:0,y:0,w:100}}]; // pos = % sobre la imagen de Kerman
/* nb:1/2 = corta el cuerpo del modelo por debajo de la ropa · nb:3 = difumina solo el brazo izquierdo del modelo (traje con el brazo levantado; ver .rpnb3 en app.css) */
/* categorías de la tienda: para agregar otra, añade una línea aquí y pon c:'id' en la prenda */
const RP_CATS=[{id:'deportes',n:'Ropa deportiva',i:'r_shirt'},{id:'heroes',n:'Superhéroes',i:'r_heroes'},{id:'casual',n:'Ropa casual',i:'r_shirt'},{id:'fantasia',n:'Fantasía y magia',i:'r_fantasia'},{id:'navidad',n:'Navidad',i:'r_navidad'},{id:'disfraces',n:'Disfraces',i:'r_tag'},{id:'pijamas',n:'Pijamas',i:'r_moon'}];
Object.assign(IC,{r_navidad:_i('<path d="m12 3 5 7h-3l4 6H6l4-6H7z"/><path d="M12 16v5"/>'),r_all:_i('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),r_shirt:_i('<path d="M20.4 3.5 16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.1a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.3-2.2z"/>'),r_heroes:_i('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m12.5 8-2.5 4h4l-2.5 4"/>'),r_fantasia:_i('<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/>'),r_tag:_i('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/>')});
const rpFrame=(r,k)=>'ropa/'+r.id+'-'+(k+1)+'.webp',rpSrc=r=>r.fr?rpFrame(r,r.seq?r.seq[0]:0):'ropa/'+r.id+'.'+(r.ext||'png'),rpGet=id=>ROPA.find(r=>r.id==id);
const rpOwn=()=>(me&&prof(me).ropa)||[],rpNk=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4-432e5)/864e5)},rpNOf=id=>{try{return vtNight()?{ropaN:{k:rpNk(),id:id}}:{}}catch(e){return{}}},
rpOn=()=>{const p=me?prof(me):null;let o=p&&p.ropaOn;try{if(vtNight()){const N=p&&p.ropaN; /* de noche se pone pijama solo, pero si eliges otra ropa (o ninguna) esa noche, se respeta */
 if(N&&N.k==rpNk()&&(N.id===''||rpOwn().includes(N.id)))o=N.id;else{const P=rpOwn().filter(i=>i.startsWith('pillama'));if(P.length&&!P.includes(o))o=P[0]}}}catch(e){}return o&&rpOwn().includes(o)?o:''};
const rpAdjAll=()=>({});try{localStorage.removeItem('nos-rpf')}catch(e){}
const rpPos=r=>({...r.pos,...(rpAdjAll()[r.id]||{})});
const rpOv=(id,stage)=>{const r=rpGet(id);if(!r)return'';const p=rpPos(r);let x=p.x,y=p.y,w=p.w;
 if(stage){const S=RP_ST;x=(S.a*p.x/100*S.MW+S.bx)/S.W*100;y=(S.a*p.y/100*S.MH+S.by)/S.H*100;w=S.a*p.w/100*S.MW/S.W*100}
 return `<img class="kmcl" alt="" draggable="false"${r.alt?` data-alt="${r.alt.join(',')}" onerror="kmAlt(this)"`:''}${r.fr?` data-rpa="${r.id}"`:''} src="${rpSrc(r)}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;width:${w.toFixed(2)}%">`};
const RP_MODELO='ropa/modelo.png'; // maniquí: la rana sin ropa, para el preview de la tienda y el vestuario
const rpPrev=(id,wa)=>`<div class="rpv"><img class="rpf${(rpGet(id)||{}).nb?' rpnb'+((rpGet(id)||{}).nb>1?' rpnb'+(rpGet(id)||{}).nb:''):''}" alt="Kerman" draggable="false" src="${RP_MODELO}">${wa?accStack(id):(id?rpOv(id):'')}</div>`;
let rpPv=null,rpVi=null,rpDir=0,rpX0=null;
/* ---- Ropa puesta en Kerman ----
   Con ropa puesta, Kerman usa los cuadros SIN flor (ropa/ropa-*.webp, carpeta ropa) y la prenda va encima.
   Las posiciones de ROPA (x,y,w) están medidas sobre ropa/modelo.png; aquí se convierten al cuadro de Kerman. */
const RP_ST={a:1.0290,bx:-9.47,by:-29.24,W:640,H:590,MW:640,MH:629};
const rpList=()=>['',...ROPA.filter(r=>rpOwn().includes(r.id)&&(!rpVf||r.c==rpVf)).map(r=>r.id)];
let rpFil='';
const rpCard=r=>{const own=rpOwn().includes(r.id);return `<button class="rpc${own?' own':''}" data-a="zrps:${r.id}" aria-label="Ver ${esc(r.n)}"><span class="rpcv">${rpPrev(r.id)}</span><b>${esc(r.n)}</b><span class="rpcp">${own?'Tuya ✓':KC+' '+r.price}</span></button>`};
const rpGroups=()=>{const extra=ROPA.filter(r=>!RP_CATS.some(c=>c.id==r.c));return[...RP_CATS.map(c=>({...c,L:ROPA.filter(r=>r.c==c.id)})),...(extra.length?[{id:'otros',n:'Otras prendas',i:'r_tag',L:extra}]:[])].filter(g=>g.L.length)};
/* en la Tienda: un botón más, igual que los demás, que abre la subpágina de ropa */
const rpTile=()=>{const own=rpOwn(),n=ROPA.filter(r=>own.includes(r.id)).length;return `<button class="tile card" data-a="zrpg:"><i class="ic">${IC.r_shirt}</i><b>Ropa de Kerman</b><span>${ROPA.length} prendas · ${n} ${n==1?'tuya':'tuyas'}</span></button>`};
/* subpágina: filtros arriba (Todo + categorías) y la ropa hacia abajo, separada por títulos */
function ropaBody(nb){const G=rpGroups(),f=G.some(g=>g.id==rpFil)?rpFil:'';
 const bal=nb?'':me?`<div class="stat"><span>${KC} ${COINS(me)} ${KCN(COINS(me))}</span></div>`:'<p class="mu" style="text-align:center">Elige quién eres en Configuración para poder comprar ropa.</p>';
 const chips=`<div class="gt rpfl"><button class="chip rpchip${f?'':' on'}" data-a="zrpf:"><i>${IC.r_all}</i>Todo</button>${G.map(g=>`<button class="chip rpchip${f==g.id?' on':''}" data-a="zrpf:${g.id}"><i>${IC[g.i]}</i>${esc(g.n)}</button>`).join('')}</div>`;
 return bal+`<p class="sub" style="text-align:center">Toca una prenda para verla y comprarla. Se la pones desde el Vestuario de Kerman.</p>`+chips+G.filter(g=>!f||g.id==f).map(g=>`<div class="rph"><i class="ic">${IC[g.i]}</i><b>${esc(g.n)}</b><small>${g.L.length}</small></div><div class="rpg">${g.L.map(rpCard).join('')}</div>`).join('')+(rpPv?rpShopMd():'')}
function ropaV(){return hd('Ropa de Kerman',1)+ropaBody()}
/* ---- Accesorios y decoración de Kerman ----
   ACC = lentes y gorro de aviador (imágenes en ropa/). pos = % sobre ropa/modelo.png, igual que ROPA: si se ven corridos, ajusta x (izq-der), y (arriba-abajo) y w (tamaño).
   DECO = decoración de su casita (imágenes en deco/). La cama se coloca sola y, a la hora de dormir, Kerman se va a ella. */
const ACC=[{id:'ac-lentes-rosa',c:'lentes',n:'Lentes rosados',price:12,src:'ropa/ac-lentes-rosa.webp',pos:{x:15.36,y:19.15,w:69.47}},
 {id:'ac-lentes-cafe',c:'lentes',n:'Lentes café',price:12,src:'ropa/ac-lentes-cafe.webp',pos:{x:16.95,y:20.87,w:66.2}},
 {id:'ac-gorro-aviador',c:'gorros',n:'Gorro de aviador',price:20,src:'ropa/gorro-aviador.webp',pos:{x:2,y:2,w:96}},
 {id:'ac-gorro-pijama',n:'Gorro de pijama',c:'gorros',price:15,src:'ropa/gorropillama.webp',alt:['gorrodepillama'],pos:{x:0,y:0,w:100}},
 {id:'ac-collar-estrella',n:'Collar de estrella',c:'collares',price:15,src:'ropa/collarestrella.webp',pos:{x:10.66,y:6,w:78.91}},
 {id:'ac-collar-luna',n:'Collar de luna',c:'collares',price:15,src:'ropa/collarluna.webp',pos:{x:15.5,y:11.43,w:69.41}}];
const ACC_CATS=[{id:'lentes',n:'Lentes'},{id:'gorros',n:'Gorros'},{id:'collares',n:'Collares'}];
const DECO=[{id:'dc-alfombra',n:'Alfombra real',price:10,src:'deco/alfombra.webp',d:{x:42,b:6,w:52}},
 {id:'dc-lampara',n:'Lámpara corona',price:12,src:'deco/lampara.webp',d:{x:9,b:30,w:11}},
 {id:'dc-arbol',n:'Arbolito real',price:15,src:'deco/arbol.webp',d:{x:27,b:26,w:24}},
 {id:'dc-cama',n:'Cama de Kerman',price:45,src:'deco/cama.webp',bed:1},
 {id:'dc-ventana',n:'Ventana',price:20,src:'deco/ventanadia.webp',srcN:'deco/ventananoche.webp',srcR:'deco/ventanalluvia.webp',d:{x:72,b:150,w:26}}];
Object.assign(IC,{r_swap:_i('<path d="M7 7h11l-3-3"/><path d="M17 17H6l3 3"/>')});
const accOwn=()=>(me&&prof(me).acc)||[],accL=()=>{const p=me?prof(me):{};const l=Array.isArray(p.accOnL)?p.accOnL:(p.accOn?[p.accOn]:[]);return l.filter(id=>accOwn().includes(id)&&accGet(id))},accOn=()=>accL()[0]||'',dcOwn=()=>(me&&prof(me).deco)||[],bedOn=()=>dcOwn().includes('dc-cama');
const accGet=id=>ACC.find(a=>a.id==id);
/* accesorios con capas y ajuste (se guarda en este dispositivo) */
let accA=null,accSel='',accDg=null;
const accAdj=()=>{if(!accA){try{accA=JSON.parse(localStorage.getItem('nos-acc')||'{}')}catch(e){accA={}}}return accA},accSv=()=>{try{localStorage.setItem('nos-acc',JSON.stringify(accAdj()))}catch(e){}};
const accLy=id=>{const o=accAdj()[id];return o&&o.l!=null?o.l:1},accSig=()=>accL().map(id=>id+JSON.stringify(accAdj()[id]||0)).join(';');
const accNext=id=>[...accL().filter(x=>(accGet(x)||{}).c!=(accGet(id)||{}).c),id];
const accGeom=(a,stage)=>{const o=accAdj()[a.id]||{};let x=a.pos.x+(o.dx||0),y=a.pos.y+(o.dy||0),w=a.pos.w;
 if(stage){const S=RP_ST;x=(S.a*x/100*S.MW+S.bx)/S.W*100;y=(S.a*y/100*S.MH+S.by)/S.H*100;w=S.a*w/100*S.MW/S.W*100}return{x,y,w,s:o.s||1}};
const accOv=(id,stage)=>{const a=accGet(id);if(!a)return'';const g=accGeom(a,stage);
 return `<img class="kmcl kmacc${accLy(a.id)?'':' kmaccu'}" data-ac="${a.id}"${a.alt?` data-alt="${a.alt.join(',')}" onerror="kmAlt(this)"`:''} alt="" draggable="false" src="${a.src}" style="left:${g.x.toFixed(2)}%;top:${g.y.toFixed(2)}%;width:${g.w.toFixed(2)}%;transform:scale(${g.s})">`};
const accLayer=(l,stage)=>accL().filter(id=>accLy(id)==l).map(id=>accOv(id,stage)).join(''),accStack=(rid,stage)=>accLayer(0,stage)+(rid?rpOv(rid,stage):'')+accLayer(1,stage);
function accRefresh(){document.querySelectorAll('img[data-ac]').forEach(i=>{const a=accGet(i.dataset.ac);if(!a)return;const g=accGeom(a,!i.closest('.rpv'));i.style.left=g.x.toFixed(2)+'%';i.style.top=g.y.toFixed(2)+'%';i.style.width=g.w.toFixed(2)+'%';i.style.transform='scale('+g.s+')'})}
function kmAlt(i){const l=(i.dataset.alt||'').split(',').filter(Boolean),n=l.shift();if(!n){i.onerror=null;return}i.dataset.alt=l.join(',');i.src=i.src.replace(/[^\/]+(\.\w+)$/,n+'$1')}
/* ---- hora real del atardecer y amanecer donde vives (por fecha y ubicación) ---- */
const VT_DEF=[-35.5,-71.7]; // Maule, Chile (por si no hay ubicación guardada)
function vtLL(){let L=null;try{L=wxLoc()}catch(e){}let la=null,lo=null;const g=(o,ks)=>{for(const k of ks)if(o&&o[k]!=null&&isFinite(+o[k]))return +o[k];return null};
 if(Array.isArray(L)){la=+L[0];lo=+L[1]}else if(L){la=g(L,['lat','latitude','la']);lo=g(L,['lon','lng','longitude','lo'])}
 if(la==null||lo==null||!isFinite(la)||!isFinite(lo)||Math.abs(la)>66||Math.abs(lo)>180)return VT_DEF;return[la,lo]}
let vtSC={k:'',r:null,s:null};
function vtSunDay(){const d=new Date(),k=d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();if(vtSC.k==k)return vtSC;
 const[la,lo]=vtLL(),R=Math.PI/180,Y=d.getFullYear(),M=d.getMonth(),D=d.getDate(),N=Math.floor((Date.UTC(Y,M,D)-Date.UTC(Y,0,0))/864e5),lh=lo/15,noon=new Date(Y,M,D,12).getTime();
 const calc=up=>{const t=N+((up?6:18)-lh)/24,m=.9856*t-3.289;let L=(m+1.916*Math.sin(m*R)+.02*Math.sin(2*m*R)+282.634)%360;if(L<0)L+=360;
  let ra=Math.atan(.91764*Math.tan(L*R))/R;ra=(ra%360+360)%360;ra+=Math.floor(L/90)*90-Math.floor(ra/90)*90;ra/=15;
  const sd=.39782*Math.sin(L*R),cd=Math.cos(Math.asin(sd)),ch=(Math.cos(90.833*R)-sd*Math.sin(la*R))/(cd*Math.cos(la*R));if(ch>1||ch<-1)return null;
  let H=Math.acos(ch)/R;if(up)H=360-H;H/=15;const T=H+ra-.06571*t-6.622,ut=((T-lh)%24+24)%24;let ms=Date.UTC(Y,M,D)+ut*36e5;
  while(ms-noon>432e5)ms-=864e5;while(noon-ms>432e5)ms+=864e5;return ms};
 return vtSC={k,r:calc(1),s:calc(0)}}
/* 0 = de día · 1 = de noche; cambia de a poco (≈30 min antes y después del amanecer/atardecer) */
function vtDark(n){n=n||Date.now();const S=vtSunDay();if(S.r==null||S.s==null){const h=new Date(n).getHours();return h>=19||h<7?1:0}
 const W=18e5,ss=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 if(n<S.r-W)return 1;if(n<S.r+W)return 1-ss((n-(S.r-W))/(2*W));if(n<S.s-W)return 0;if(n<S.s+W)return ss((n-(S.s-W))/(2*W));return 1}
let vtRain=false;const vtNight=()=>vtDark()>=.5,dcSrc=it=>it.srcR&&vtRain?it.srcR:it.srcN&&vtNight()?it.srcN:it.src;
const vtSwap=()=>{try{document.documentElement.style.setProperty('--kmdk',vtDark().toFixed(3))}catch(e){}const it=DECO.find(d=>d.id=='dc-ventana');if(!it)return;const u=dcSrc(it);document.querySelectorAll('img[data-d="dc-ventana"],.dcimg[src*="ventana"]').forEach(i=>{if(!i.src.endsWith(u))i.src=u})};
const VT_R=c=>(c>=51&&c<=67)||(c>=80&&c<=82)||c>=95;
function vtWx(){const L=wxLoc();if(!L)return;wxFor(L).then(E=>{if(!E)return;const d=new Date(),k=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':00',h=E.h[k];if(!h)return;const r=VT_R(h.c);if(r!==vtRain){vtRain=r;vtSwap()}})}
setInterval(()=>{vtWx();vtSwap()},6e4);setTimeout(vtWx,3000);vtSwap();
Object.assign(IC,{r_moon:_i('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>')});
document.addEventListener('pointerdown',e=>{const v=e.target.closest&&e.target.closest('.rpst .rpv');if(!v||!accSel||!accL().includes(accSel))return;e.stopPropagation();rpX0=null;const r=v.getBoundingClientRect(),o=accAdj()[accSel]||(accAdj()[accSel]={});accDg={id:accSel,x:e.clientX,y:e.clientY,w:r.width,h:r.height,dx:o.dx||0,dy:o.dy||0};try{v.setPointerCapture(e.pointerId)}catch(x){}},true);
document.addEventListener('pointermove',e=>{if(!accDg)return;const o=accAdj()[accDg.id];o.dx=+(accDg.dx+(e.clientX-accDg.x)/accDg.w*100).toFixed(2);o.dy=+(accDg.dy+(e.clientY-accDg.y)/accDg.h*100).toFixed(2);accRefresh()});
const accEnd=()=>{if(accDg){accDg=null;accSv()}};document.addEventListener('pointerup',accEnd);document.addEventListener('pointercancel',accEnd);
document.addEventListener('input',e=>{if(e.target.id!='ac_s'||!accSel)return;const o=accAdj()[accSel]||(accAdj()[accSel]={});o.s=+e.target.value/100;accRefresh();accSv()});
let ktPv=null;
const accPrev=id=>`<div class="rpv"><img class="rpf" alt="Kerman" draggable="false" src="${RP_MODELO}">${accOv(id)}</div>`;
const ktItems=t=>t=='acc'?ACC:DECO,ktOwn=t=>t=='acc'?accOwn():dcOwn();
const ktItemCard=(t,it)=>{const own=ktOwn(t).includes(it.id);return `<button class="rpc${own?' own':''}" data-a="zkis:${t}:${it.id}" aria-label="Ver ${esc(it.n)}"><span class="rpcv">${t=='acc'?accPrev(it.id):`<img class="dcimg" alt="" draggable="false" src="${dcSrc(it)}">`}</span><b>${esc(it.n)}</b><span class="rpcp">${own?'Tuyo ✓':KC+' '+it.price}</span></button>`};
const ktDeco=()=>`<p class="sub" style="text-align:center">Accesorios para Kerman y cosas para su casita 🏡</p>${ACC_CATS.map(c=>{const L=ACC.filter(a=>a.c==c.id);return L.length?`<div class="rph"><b>${c.n}</b><small>${L.length}</small></div><div class="rpg">${L.map(a=>ktItemCard('acc',a)).join('')}</div>`:''}).join('')}<div class="rph"><b>Decoración</b><small>${DECO.length}</small></div><div class="rpg">${DECO.map(d=>ktItemCard('dc',d)).join('')}</div>`+ktItemMd();
function ktItemMd(){if(!ktPv)return'';const[t,id]=ktPv,it=ktItems(t).find(x=>x.id==id);if(!it)return'';const own=ktOwn(t).includes(id),on=t=='acc'&&accL().includes(id);
 const pv=t=='acc'?accPrev(id):`<img class="dcimg" alt="" draggable="false" src="${dcSrc(it)}">`;
 const note=t=='acc'?'Muévelo para verlo desde otro ángulo':it.bed?'Se coloca sola en la casita de Kerman. Cuando sea hora de dormir, se irá a su cama 🌙':'Se coloca en la casita de Kerman. Muévela con "Ajustar decoración" 🏡';
 const act=own?(t=='acc'?`<button class="bigb${on?' alt':''}" data-a="zace:${id}">${on?'Quitárselos':'Ponérselos'}</button>`:'<div class="mu" style="text-align:center">Ya está en la casita de Kerman ✓</div>'):`<button class="bigb" data-a="zkib:${t}:${id}">Comprar · ${KC} ${it.price}</button>`;
 return `<div class="md" data-a="zrpx:"><div class="mkc" data-a="znop:"><div class="mkh"><b>${t=='acc'?'Accesorios de Kerman':'Decoración de Kerman'}</b><button class="x" data-a="zrpx:" aria-label="Cerrar">✕</button></div><div class="rpbig">${pv}</div><p class="sub" style="text-align:center;margin:8px 0">${esc(it.n)}</p><p class="mu" style="text-align:center;margin:0 0 8px;font-size:.8rem">${note}</p>${act}${giftBtn(t,id,it)}</div></div>`}
function kmItemBuy(t,id){const it=ktItems(t).find(x=>x.id==id);if(!it||!me)return;const own=ktOwn(t);
 if(own.includes(id)){toast('Ya lo tienes ✓');return}
 if(COINS(me)<it.price){toast('Te faltan KermanCoins');return}
 if(D){try{const F=firebase.firestore.FieldValue,o={coins:F.increment(-it.price)};o[t=='acc'?'acc':'deco']=F.arrayUnion(id);if(t=='acc'){const nl=accNext(id);o.accOnL=nl;o.accOn=nl[0]||''}D.doc('profiles/'+me).set(o,{merge:true}).catch(er)}catch(e){er(e)}}
 else locP(me,t=='acc'?{coins:COINS(me)-it.price,acc:[...own,id],accOnL:accNext(id),accOn:accNext(id)[0]||''}:{coins:COINS(me)-it.price,deco:[...own,id]});
 stAdd(me,{gastado:it.price});avisar(oth(),{id:'kit-'+U(),k:'canje',who:me,n:(t=='acc'?'Accesorio':'Decoración')+' de Kerman: '+it.n});
 ktPv=null;toast(t=='acc'?'¡Comprados! Kerman ya los lleva puestos 🤓':'¡Comprada! Ya está en la casita de Kerman 🏡');render(1)}
const accSaveL=l=>{if(D){try{D.doc('profiles/'+me).set({accOnL:l,accOn:l[0]||''},{merge:true}).catch(er)}catch(e){er(e)}}else locP(me,{accOnL:l,accOn:l[0]||''})};
function accEquip(id){if(!me)return;let l=accL();const a=accGet(id);
 if(!id)l=[];else if(l.includes(id))l=l.filter(x=>x!=id);else{l=accNext(id);accSel=id}
 accSaveL(l);toast(!id?'Kerman sin accesorios':l.includes(id)?'¡Kerman se lo puso! ✨':'Se lo quitaste');render(1)}
/* accesorios dentro del Vestuario */
const accRow=()=>{const O=ACC.filter(a=>accOwn().includes(a.id));if(!O.length)return'';const W=accL();if(!W.includes(accSel))accSel=W[W.length-1]||'';
 const a=accSel&&accGet(accSel),o=a?(accAdj()[a.id]||{}):{},ly=a?accLy(a.id):1;
 const adj=a?`<div class="acadj"><b>Ajustar: ${esc(a.n)}</b>${W.length>1?`<div class="gt rpfl">${W.map(i=>`<button class="chip rpchip${i==accSel?' on':''}" data-a="zacs:${i}">${esc(accGet(i).n)}</button>`).join('')}</div>`:''}<div class="gt rpfl"><button class="chip rpchip${ly?' on':''}" data-a="zacl:1">Encima de la ropa</button><button class="chip rpchip${ly?'':' on'}" data-a="zacl:0">Debajo de la ropa</button></div><label class="acsz"><span>Tamaño</span><input type="range" id="ac_s" min="40" max="200" step="1" value="${Math.round((o.s||1)*100)}" aria-label="Tamaño del accesorio"></label><p class="mu" style="margin:6px 0;font-size:.8rem;text-align:center">Arrastra el accesorio sobre Kerman para moverlo</p><div class="gt rpfl"><button class="chip" data-a="zacr:">Restablecer</button></div></div>`:'';
 return adj};
/* cambio de puntos por KermanCoins (igual que en la Tienda de juegos) */
const ktConv=()=>{const mx=me?Math.floor(PTS(me)/COIN):0;
 return me?`<div class="card xconv"><b>Cambiar puntos por ${KC} KermanCoins</b><p class="sub" style="margin:4px 0 6px">Cada ${COIN} puntos = 1 ${KC}. Mueve la barra para elegir cuántos cambiar.</p>${mx?`<input id="cv_r" type="range" min="1" max="${mx}" value="${mx}" step="1" aria-label="KermanCoins a obtener"><div class="xconv-r"><span><b id="cv_p">${mx*COIN}</b> puntos</span><span>→</span><span>${KC} <b id="cv_n">${mx}</b></span></div><button class="bigb" data-a="zconv:">Cambiar</button>`:`<p class="mu" style="text-align:center;margin:8px 0 0">Necesitas al menos ${COIN} puntos para cambiar. Tienes ${PTS(me)}.</p>`}</div>`:''};
/* ---- Ajuste de la cama: posición/tamaño de la cama y cómo se acuesta Kerman (se guarda en este dispositivo) ---- */
const BJ_D={bx:37,B:20,W:58,X:28.5,Y:47,S:30,A:84};
const BJ_L=[['bx','Cama: izq ↔ der',-30,43,1],['B','Cama: altura',0,120,1],['W','Cama: tamaño',35,100,1],['X','Kerman: izq ↔ der',10,50,.5],['Y','Kerman: arriba ↔ abajo',25,70,.5],['S','Kerman: tamaño',20,45,.5],['A','Kerman: giro',60,100,1]];
let kmBedAdj=0,bjP=null;
const bjGet=()=>{if(!bjP){bjP={...BJ_D};try{Object.assign(bjP,JSON.parse(localStorage.getItem('nos-bed')||'{}'))}catch(e){}}return bjP};
const bjVars=()=>{const o=bjGet();return {'--bR':(40-o.bx)+'%','--bB':o.B+'px','--bW':o.W,'--fX':o.X/100,'--fY':o.Y/100,'--fS':o.S/100,'--fA':(-o.A)+'deg','--bZ':dcZ('dc-cama'),'--bC':Math.max(3,dcZ('dc-cama')+1)}};
const kmBedSt=()=>{if(!bedOn())return'';const v=bjVars();return Object.keys(v).map(k=>k+':'+v[k]).join(';')};
const dcLv=id=>{const v=(bjGet().L||{})[id];return v==null?(id=='dc-alfombra'||id=='dc-ventana'?0:1):v},dcZ=id=>{const L=dcLv(id);return L<2?L:L+2};
const dcD=it=>({...it.d,...((bjGet().d||{})[it.id]||{})});
const dcStyle=it=>{const o=dcD(it);return `left:${o.x}%;bottom:${o.b}px;width:${o.w}%;z-index:${dcZ(it.id)}`};
const kmDecoHtml=()=>DECO.filter(it=>!it.bed&&dcOwn().includes(it.id)).map(it=>`<img class="kmdeco" data-d="${it.id}"${it.srcR?` onerror="this.onerror=null;this.src='${it.src}'"`:''} alt="" draggable="false" src="${dcSrc(it)}" style="${dcStyle(it)}">`).join('');
const kmBedUI=()=>{if(!dcOwn().length)return'';const o=bjGet();
 const rows=DECO.filter(it=>dcOwn().includes(it.id)).map(it=>{const w=it.bed?o.W:dcD(it).w,L=dcLv(it.id);
  return `<div class="kmadjr"><b>${esc(it.n)}</b><label>Tamaño<input type="range" id="${it.bed?'bj_W':'bj_d_'+it.id}" min="${it.bed?35:5}" max="${it.bed?100:90}" step="1" value="${w}"></label><div class="kmcap"><span>Capa</span><button class="chip" data-a="zcap:${it.id}:-1"${L<=0?' disabled':''}>⬇ Atrás</button><button class="chip" data-a="zcap:${it.id}:1"${L>=5?' disabled':''}>⬆ Adelante</button><small>${L==0?'al fondo':L==1?'detrás de Kerman':'delante de Kerman'}${L>2?' (+'+(L-2)+')':''}</small></div></div>`}).join('');
 return `<button class="chip kmadjt" data-a="zbja:">${kmBedAdj?'Listo ✓':'Ajustar decoración'}</button>`+(kmBedAdj?`<div class="kmadj"><p class="sub" style="margin:0 0 4px;text-align:center">Mantén apretada una decoración (o a Kerman en su cama) y arrástrala para moverla 🌙</p>${rows}<div class="kmadjb"><button class="chip" data-a="zbjr:">Restablecer</button></div></div>`:'')};
document.addEventListener('input',e=>{const id=e.target&&e.target.id;if(!id||id.slice(0,3)!='bj_')return;const o=bjGet(),v=+e.target.value;
 if(id.slice(3,5)=='d_'){const did=id.slice(5),it=DECO.find(x=>x.id==did);if(!it)return;o.d=o.d||{};o.d[did]={...dcD(it),w:v};const el=document.querySelector('.kmdeco[data-d="'+did+'"]');if(el)el.style.width=v+'%'}
 else o[id.slice(3)]=v;
 try{localStorage.setItem('nos-bed',JSON.stringify(o))}catch(x){}
 const st=document.getElementById('kmStage');if(st){const vv=bjVars();for(const k in vv)st.style.setProperty(k,vv[k])}kmDfxSync()});
/* arrastrar para ajustar: en modo "Ajustar decoración", mantén apretada una decoración o la cama (la mueve) o a Kerman (lo mueve dentro de la cama) */
(()=>{let d=null;const AC={};
 const clamp=(v,k)=>{const L=BJ_L.find(x=>x[0]==k);return Math.max(L[2],Math.min(L[3],v))};
 const apply=()=>{const st=document.getElementById('kmStage');if(st){const v=bjVars();for(const k in v)st.style.setProperty(k,v[k])}};
 const inR=(e,r)=>e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
 const solid=(e,img)=>{const r=img.getBoundingClientRect();if(!inR(e,r))return false;
  try{let c=AC[img.src];if(!c){c=document.createElement('canvas');c.width=160;c.height=Math.max(1,Math.round(160*img.naturalHeight/img.naturalWidth));c.getContext('2d').drawImage(img,0,0,c.width,c.height);AC[img.src]=c}
   const x=Math.floor((e.clientX-r.left)/r.width*c.width),y=Math.floor((e.clientY-r.top)/r.height*c.height);return c.getContext('2d').getImageData(x,y,1,1).data[3]>25}catch(x){return true}};
 document.addEventListener('pointerdown',e=>{if(!kmBedAdj||!dcOwn().length)return;const st=document.getElementById('kmStage');if(!st||!st.contains(e.target))return;
  const sr=st.getBoundingClientRect(),bed=st.querySelector('.kmbed'),C=[];let idx=0;
  if(bed&&e.target.closest&&e.target.closest('#kmFrog'))C.push({m:'f',z:2,i:1e6});
  st.querySelectorAll('.kmdeco').forEach(x=>{if(solid(e,x))C.push({m:'d',el:x,z:+getComputedStyle(x).zIndex||0,i:idx});idx++});
  if(bed&&solid(e,bed))C.push({m:'b',z:+getComputedStyle(bed).zIndex||0,i:idx});
  if(!C.length)return;C.sort((p,q)=>q.z-p.z||q.i-p.i);const m=C[0].m,el=C[0].el;
  e.stopPropagation();e.preventDefault();
  const br=bed?bed.getBoundingClientRect():{width:1};
  d={m,el,x:e.clientX,y:e.clientY,o:JSON.parse(JSON.stringify(bjGet())),sw:sr.width,bw:br.width,bh:br.width*.5605};try{st.setPointerCapture(e.pointerId)}catch(x){}},true);
 document.addEventListener('pointermove',e=>{if(!d)return;e.stopPropagation();e.preventDefault();const dx=e.clientX-d.x,dy=e.clientY-d.y,o=bjGet();
  if(d.m=='b'){o.bx=clamp(d.o.bx+dx/d.sw*100,'bx');o.B=clamp(d.o.B-dy,'B');apply()}
  else if(d.m=='f'){o.X=clamp(d.o.X+dx/d.bw*100,'X');o.Y=clamp(d.o.Y+dy/d.bh*100,'Y');apply()}
  else{const it=DECO.find(x=>x.id==d.el.dataset.d),b0={...it.d,...((d.o.d||{})[it.id]||{})};o.d=o.d||{};
   o.d[it.id]={...b0,x:Math.max(-10,Math.min(110,b0.x+dx/d.sw*100)),b:Math.max(-20,b0.b-dy)};d.el.style.left=o.d[it.id].x+'%';d.el.style.bottom=o.d[it.id].b+'px';kmDfxSync()}},true);
 const up=e=>{if(!d)return;d=null;try{localStorage.setItem('nos-bed',JSON.stringify(bjGet()))}catch(x){}};
 document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true)})();
/* ---- Decoración con vida: lámpara que se enciende de noche, arbolito que titila, Kerman camina a su cama ---- */
const lampOn=()=>dcOwn().includes('dc-lampara')&&vtNight()&&!kmSleeping();
const DFX_TREE=[[.58,.38],[.40,.52],[.33,.66],[.62,.60],[.27,.80],[.72,.78],[.50,.28],[.45,.74]];
const kmDfxInner=()=>{let h='';const sl=kmSleeping(),g=id=>DECO.find(x=>x.id==id);
 if(lampOn()){const o=dcD(g('dc-lampara'));h+=`<i class="dcglow" style="left:${o.x}%;bottom:calc(${o.b}px + ${(o.w*2.967*.8).toFixed(2)}cqw);width:${(o.w*5.5).toFixed(2)}cqw;height:${(o.w*5.5).toFixed(2)}cqw"></i>`}
 if(dcOwn().includes('dc-arbol')&&!sl){const o=dcD(g('dc-arbol'));h+=DFX_TREE.map((p,i)=>`<i class="dcspk" style="left:calc(${o.x}% + ${((p[0]-.5)*o.w).toFixed(2)}cqw);bottom:calc(${o.b}px + ${((1-p[1])*o.w*1.562).toFixed(2)}cqw);animation-delay:${(i*.37).toFixed(2)}s"></i>`).join('')}
 return h};
function kmFxSync(){const st=document.getElementById('kmStage');if(!st)return;st.classList.toggle('lampon',lampOn());const c=document.getElementById('kmDfx');if(c){const h=kmDfxInner();if(c.dataset.h!=h){c.dataset.h=h;c.innerHTML=h}}}
const kmDfxSync=kmFxSync;
const kmStageOK=()=>V=='kerman'&&!!document.getElementById('kmStage');
const kmBN=()=>['¡Buenas noches! 🌙 Zzz…','A mimir… 💤 ¡Hasta mañana!','¡Qué sueñito! 🌙 Buenas noches 💚','Buenas noches 🐸 Zzz…'][Math.floor(Math.random()*4)];
let kmBedWalk=0;
function kmGoBed(done){const st=document.getElementById('kmStage'),fg=document.getElementById('kmFrog'),bed=st&&st.querySelector('.kmbed');
 let red=false;try{red=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
 if(!st||!fg||!bed||kmBedWalk||document.hidden||red){done();return}
 kmBedWalk=1;const a=st.getBoundingClientRect(),br=bed.getBoundingClientRect(),o=bjGet();
 if(kmWk&&kmWk.m=='walk')kmWalkStop(0);
 const w={x:kmX!=null?kmX/100*a.width:a.width/2,y:kmY},fh=fg.offsetHeight||fg.offsetWidth*.92;
 const tx=Math.max(20,Math.min(a.width-20,br.left-a.left+br.width*.30)),ty=Math.max(22,Math.min(kmYMax(a.height,fh),o.B-4));
 const dressed=!!(rpOn()||accOn());let last=performance.now(),ft=0,f=0;
 kmSay('¡Ya es hora! Me voy a mi camita 🌙',4500);fg.classList.add('walk');
 const end=()=>{kmBedWalk=0;fg.classList.remove('walk','wkb','wkc')};
 const step=now=>{if(!kmStageOK()){kmBedWalk=0;return}
  const dt=Math.min(.05,(now-last)/1000);last=now;const dx=tx-w.x,dy=ty-w.y,d=Math.hypot(dx,dy*1.3);
  if(d<4){w.x=tx;w.y=ty;kmApplyW(st,w);kmWSave(w);end();done();return}
  const sp=KM_WSP*1.5*dt;w.x+=dx/d*sp;w.y+=dy*1.3/d*sp/1.3;ft+=dt;if(ft>=.22){ft=0;f^=1}
  let key;if(Math.abs(dx)>=Math.abs(dy*1.3)*.9)key=dx<0?(f?'stepL':'sideL'):(f?'stepR':'sideR');else key=dy>0?'back':(f?'walkFR':'walkFL');
  if(dressed){fg.classList.add('wkc');fg.style.setProperty('--ln',((Math.abs(dx)>=Math.abs(dy*1.3)*.9)?(dx<0?-1:1)*3:0)+'deg')}else{fg.classList.toggle('wkb',key=='back');kmImg(key)}
  kmApplyW(st,w);requestAnimationFrame(step)};
 requestAnimationFrame(step)}
/* Kerman comenta cuando se detiene sobre o junto a una decoración */
const DECO_SAY={'dc-alfombra':['¡Qué suave está mi alfombra real! 👑','Me encanta pisar mi alfombra 🐸💚'],'dc-arbol':['¡Qué bonito está mi arbolito! 🎄','Las lucecitas del arbolito me encantan ✨'],'dc-lampara':['Mi lámpara corona 👑 ¡qué elegante!','Qué calentita la luz de mi lámpara 💡']};
let kmDecoSayT=0;
function kmDecoSay(st,w){if(Date.now()-kmDecoSayT<90000||kmBusy||kmSleeping()||Math.random()>.55)return;
 const a=st.getBoundingClientRect(),px=a.left+w.x,py=a.bottom-w.y;
 for(const el of st.querySelectorAll('.kmdeco')){const r=el.getBoundingClientRect(),id=el.dataset.d,lines=DECO_SAY[id];if(!lines)continue;
  if(px>=r.left-20&&px<=r.right+20&&py>=r.top&&py<=r.bottom+20){kmDecoSayT=Date.now();kmSay(lines[Math.floor(Math.random()*lines.length)],3200);return}}}
/* ---- regalos: le compras algo de la tienda de Kerman a la otra persona ---- */
const giftBtn=(t,id,it)=>{if(!me)return'';const to=oth(),f=t=='ro'?'ropa':t=='acc'?'acc':'deco';
 if((prof(to)[f]||[]).includes(id))return `<p class="mu" style="text-align:center;margin:8px 0 0;font-size:.8rem">${esc(pname(to))} ya lo tiene ✓</p>`;
 return `<button class="bigb alt" style="margin-top:8px" data-a="zgift:${t}:${id}">🎁 Regalar a ${esc(pname(to))} · ${KC} ${it.price}</button>`};
function kmGift(t,id){if(!me)return;const it=t=='ro'?rpGet(id):ktItems(t).find(x=>x.id==id);if(!it)return;
 const to=oth(),f=t=='ro'?'ropa':t=='acc'?'acc':'deco',have=prof(to)[f]||[];
 if(have.includes(id)){toast(pname(to)+' ya lo tiene ✓');return}
 if(COINS(me)<it.price){toast('Te faltan KermanCoins');return}
 if(D){try{const F=firebase.firestore.FieldValue;D.doc('profiles/'+me).set({coins:F.increment(-it.price)},{merge:true}).catch(er);D.doc('profiles/'+to).set({[f]:F.arrayUnion(id)},{merge:true}).catch(er)}catch(e){er(e)}}
 else{locP(me,{coins:COINS(me)-it.price});locP(to,{[f]:[...have,id]})}
 stAdd(me,{gastado:it.price,regalos:1});avisar(to,{id:'regalo-'+U(),k:'regalo',who:me,n:(t=='ro'?'Ropa de Kerman: ':t=='acc'?'Accesorio de Kerman: ':'Decoración de Kerman: ')+it.n});
 ktPv=null;rpPv=null;toast('¡Regalo enviado a '+pname(to)+'! 🎁');render(1)}
/* ---- Tienda de Kerman: comida · ropa · accesorios y decoración · cambio ---- */
const KM_PRICE={galleta:2,fresa:3,sandia:4,mosca:2,pececito:4,camaron:4,pezglobo:6,pulpo:8,pezdorado:10,tiburon:14,ballena:18}; // KermanCoins por unidad
const KM_GRP=[['Básicos',['galleta','fresa','sandia','mosca']],['Del mar',['pececito','camaron','pezglobo','pulpo','pezdorado','tiburon','ballena']]];
let ktTab='comida';
Object.assign(IC,{r_deco:_i('<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M4 18v2"/><path d="M20 18v2"/>')});
const ktTile=()=>`<button class="tile card" data-a="zkshop:"><i class="ic">${KI.tienda}</i><b>Tienda de Kerman</b><span>Comida · Ropa · Accesorios · Cambio</span></button>`;
function kmFoodBuy(id){const f=KFOOD[id],pr=KM_PRICE[id];if(!f||!pr||!me)return;
 if(COINS(me)<pr){toast('Te faltan KermanCoins');return}
 if(D){try{D.doc('profiles/'+me).set({coins:firebase.firestore.FieldValue.increment(-pr)},{merge:true}).catch(er)}catch(e){er(e)}}
 else locP(me,{coins:COINS(me)-pr});
 stAdd(me,{gastado:pr,comidaComprada:1});larderAdd(id,1);toast('¡Compraste '+f.n.toLowerCase()+'! Ya está en la despensa de Kerman 🐸');render(1)}
function ktiendaV(){
 const bal=me?`<div class="stat"><span>${KC} ${COINS(me)} ${KCN(COINS(me))}</span><span>⭐ ${PTS(me)} puntos</span></div>`:'<p class="mu" style="text-align:center">Elige quién eres en Configuración para poder comprar.</p>';
 const tab=(id,ic,t,x)=>`<button class="chip rpchip${ktTab==id?' on':''}${x?' soon':''}" data-a="zkt:${id}"><i>${ic}</i>${t}${x?'<em class="ktsoon">Pronto</em>':''}</button>`;
 const tabs=`<div class="gt rpfl kttabs">${tab('comida',KI.eat,'Comida')}${tab('ropa',IC.r_shirt,'Ropa')}${tab('deco',IC.r_deco,'Accesorios y decoración')}${tab('cambio',IC.r_swap,'Cambio')}</div>`;
 let body='';
 if(ktTab=='ropa')body=ropaBody(1);
 else if(ktTab=='deco')body=ktDeco();
 else if(ktTab=='cambio')body=`<p class="sub" style="text-align:center">Aquí cambias los puntos ⭐ que ganas jugando por ${KC} KermanCoins para comprarle cosas a Kerman 🐸</p>`+ktConv();
 else{const L=larder(),fav=kmFav();
  body=`<p class="sub" style="text-align:center">Compra comida para Kerman: va directo a su despensa. También la puedes conseguir pescando 🎣</p>`
  +KM_GRP.map(([t,ids])=>`<div class="rph"><b>${t}</b><small>${ids.length}</small></div><div class="ktf">${ids.map(k=>{const f=KFOOD[k],pr=KM_PRICE[k];return `<button class="tile card" data-a="zkfb:${k}" aria-label="Comprar ${esc(f.n)}">${k==fav?'<b class="ktfv" title="Su comida favorita">♥</b>':''}<i class="ic">${KI[k]||`<span class="kme">${FIC[k]||f.e}</span>`}</i><b>${esc(f.n)}</b><span>${KC} ${pr}</span><small class="mu">Tiene ${+L[k]||0}</small></button>`}).join('')}</div>`).join('')}
 return hd('Tienda de Kerman',1)+bal+tabs+body}
function rpShopMd(){const r=rpGet(rpPv);if(!r)return'';const own=rpOwn().includes(r.id);
 return `<div class="md" data-a="zrpx:"><div class="mkc" data-a="znop:"><div class="mkh"><b>Ropa de Kerman</b><button class="x" data-a="zrpx:" aria-label="Cerrar">✕</button></div><div class="rpbig">${rpPrev(r.id)}</div><p class="sub" style="text-align:center;margin:8px 0">${esc(r.n)}</p><p class="mu" style="text-align:center;margin:0 0 8px;font-size:.8rem">Muévelo para verlo desde otro ángulo</p>${own?'<div class="mu" style="text-align:center">Ya es tuya ✓ Póntela desde el Vestuario de Kerman</div>':`<button class="bigb" data-a="zrpb:${r.id}">Comprar · ${KC} ${r.price}</button>`}${giftBtn('ro',r.id,r)}</div></div>`}
let rpTab='ropa',rpVf='';
const accWCard=a=>{const w=accL().includes(a.id);return `<button class="rpc${w?' own':''}" data-a="zace:${a.id}" aria-pressed="${w}" aria-label="${esc(a.n)}"><span class="rpcv">${accPrev(a.id)}</span><b>${esc(a.n)}</b><span class="rpcp">${w?'Puesto ✓':'Ponérselo'}</span></button>`};
function rpVMd(){const L=rpList(),i=Math.max(0,Math.min(L.length-1,rpVi)),id=L[i],r=rpGet(id),on=rpOn()==id,acc=rpTab=='acc';
 const tabs=`<div class="gt rpfl rptabs" role="tablist"><button class="chip rpchip${acc?'':' on'}" role="tab" aria-selected="${!acc}" data-a="zrpt:ropa"><i>${IC.r_shirt}</i>Ropa</button><button class="chip rpchip${acc?' on':''}" role="tab" aria-selected="${acc}" data-a="zrpt:acc"><i>${IC.r_tag}</i>Accesorios${accL().length?' · '+accL().length:''}</button></div>`;
 let body;
 if(acc){const O=ACC.filter(a=>accOwn().includes(a.id));
  body=`<div class="rpsw"><button class="rpar" disabled style="visibility:hidden" aria-hidden="true" tabindex="-1">◀</button><div class="rpst">${rpPrev(rpOn(),1)}</div><button class="rpar" disabled style="visibility:hidden" aria-hidden="true" tabindex="-1">▶</button></div><p class="sub" style="text-align:center;margin:4px 0 8px">${accL().length?esc(accL().map(x=>accGet(x).n).join(' · ')):'Sin accesorios'}</p>${accL().length?'<div class="gt rpfl rptabs"><button class="chip" data-a="zace:">Quitar todos</button></div>':''}${accRow()}`
   +(O.length?ACC_CATS.map(c=>{const M=O.filter(a=>a.c==c.id);return M.length?`<div class="rph"><b>${c.n}</b><small>${M.length}</small></div><div class="rpg">${M.map(accWCard).join('')}</div>`:''}).join(''):'<p class="mu" style="text-align:center;margin-top:12px">Aún no tienes accesorios. Cómpralos en la Tienda de Kerman 🛍️</p>')}
 else{const cats=RP_CATS.filter(c=>ROPA.some(r=>r.c==c.id&&rpOwn().includes(r.id)));
  const fl=cats.length>1?`<div class="gt rpfl"><button class="chip rpchip${rpVf?'':' on'}" data-a="zrvf:"><i>${IC.r_all}</i>Todo</button>${cats.map(c=>`<button class="chip rpchip${rpVf==c.id?' on':''}" data-a="zrvf:${c.id}"><i>${IC[c.i]}</i>${esc(c.n)}</button>`).join('')}</div>`:'';
  const dots=L.map((x,j)=>`<i class="${j==i?'on':''}"></i>`).join(''),lb=id?(on?'Puesta ✓':'Ponérsela'):(on?'Sin ropa ✓':'Quitarle la ropa');
  body=`${fl}<div class="rpsw"><button class="rpar" data-a="zrpn:-1" aria-label="Anterior">◀</button><div class="rpst ${rpDir>0?'rpR':rpDir<0?'rpL':''}">${rpPrev(id,1)}</div><button class="rpar" data-a="zrpn:1" aria-label="Siguiente">▶</button></div><div class="rpdots">${dots}</div><p class="sub" style="text-align:center;margin:4px 0 10px">${r?esc(r.n):'Sin ropa'}</p>${L.length==1?'<p class="mu" style="text-align:center">Aún no tienes ropa. Cómprala en la Tienda 🛍️</p>':`<button class="bigb${on?' alt':''}" data-a="zrpe:${id}">${lb}</button>`}`}
 return `<div class="md" data-a="zrpx:"><div class="mkc" data-a="znop:"><div class="mkh"><b>Vestuario</b><button class="x" data-a="zrpx:" aria-label="Cerrar">✕</button></div>${tabs}${body}</div></div>`}
function rpBuy(id){const r=rpGet(id);if(!r||!me)return;
 if(rpOwn().includes(id)){toast('Ya la tienes ✓');return}
 if(COINS(me)<r.price){toast('Te faltan KermanCoins');return}
 if(D){try{const F=firebase.firestore.FieldValue;D.doc('profiles/'+me).set({coins:F.increment(-r.price),ropa:F.arrayUnion(id),ropaOn:id,...rpNOf(id)},{merge:true}).catch(er)}catch(e){er(e)}}
 else locP(me,{coins:COINS(me)-r.price,ropa:[...rpOwn(),id],ropaOn:id,...rpNOf(id)});
 stAdd(me,{gastado:r.price});avisar(oth(),{id:'ropa-'+U(),k:'canje',who:me,n:'Ropa de Kerman: '+r.n});
 rpPv=null;toast('¡Comprada! Kerman ya la lleva puesta 🐸');render(1)}
function rpEquip(id){if(!me)return;
 const o=vtNight()?{ropaN:{k:rpNk(),id:id}}:{ropaOn:id}; /* de noche solo cambia la ropa de esa noche (la de día queda guardada) */
 if(D){try{D.doc('profiles/'+me).set(o,{merge:true}).catch(er)}catch(e){er(e)}}else locP(me,o);
 toast(id?'¡Kerman se la puso! 👕':'Kerman sin ropa');render(1)}
/* ---- ropa animada: r.fr = nº de cuadros (ropa/<id>-1.webp …), r.seq = orden en que se reproducen ---- */
const rpPre=()=>ROPA.forEach(r=>{for(let k=0;k<(r.fr||0);k++){const i=new Image();i.src=rpFrame(r,k)}});
let rpAt=0;setTimeout(rpPre,1200);
setInterval(()=>{if(document.hidden)return;const L=document.querySelectorAll('img[data-rpa]');if(!L.length)return;
 try{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return}catch(e){}
 rpAt++;L.forEach(e=>{const r=rpGet(e.dataset.rpa);if(!r||!r.fr)return;const s=r.seq||[...Array(r.fr).keys()],u=rpFrame(r,s[rpAt%s.length]);if(e.getAttribute('src')!=u)e.src=u})},140);
const rpOpenV=()=>{rpVf='';rpTab='ropa';rpVi=Math.max(0,rpList().indexOf(rpOn()));rpDir=0;render(1)};
const rpNav=d=>{const n=rpList().length;rpVi=((rpVi||0)+d+n)%n;rpDir=d;render(1)};
document.addEventListener('pointerdown',e=>{rpX0=e.target.closest&&e.target.closest('.rpst')?e.clientX:null});
document.addEventListener('pointerup',e=>{if(rpX0==null)return;const dx=e.clientX-rpX0;rpX0=null;if(rpVi!=null&&Math.abs(dx)>40)rpNav(dx<0?1:-1)});
/* visor de ropa: se inclina siguiendo el dedo o el mouse */
(()=>{const tl=(e,b)=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.transition='transform .06s linear';b.style.transform='perspective(700px) rotateY('+(x*34).toFixed(1)+'deg) rotateX('+(-y*26).toFixed(1)+'deg)'};
const rs=b=>{b.style.transition='';b.style.transform=''};
document.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.rpbig');if(b)tl(e,b)});
document.addEventListener('pointerout',e=>{const b=e.target.closest&&e.target.closest('.rpbig');if(b&&!(e.relatedTarget&&b.contains(e.relatedTarget)))rs(b)});
document.addEventListener('pointerup',e=>{const b=e.target.closest&&e.target.closest('.rpbig');if(b&&e.pointerType!='mouse')rs(b)})})();
const GMK='nos-gm';let gmReady=0,gmSaved=null;
try{gmSaved=JSON.parse(localStorage.getItem(GMK)||'null')}catch(e){}
function gmSave(){
 if(!gmReady)return;
 try{
  if(V=='game'&&gm&&gmBusy()){
   const live=gm.g=='snake'||gm.g=='bub'||gm.g=='hilos'||gm.g=='run';
   const o=live?{g:gm.g,mode:gm.mode,lv:gm.lv,lvSel:gm.lvSel,sc:gm.sc,live:1,me}:{...gm,live:0,me,ask:0,paused:0,res:null};
   localStorage.setItem(GMK,JSON.stringify(o))
  }else localStorage.removeItem(GMK)
 }catch(e){}}
setInterval(gmSave,1200);
addEventListener('pagehide',gmSave);
document.addEventListener('visibilitychange',()=>{if(document.hidden)gmSave()});
addEventListener('beforeunload',e=>{if(gmReady&&V=='game'&&gm&&gmBusy()){gmSave();e.preventDefault();e.returnValue=''}});
function gmRestore(){
 gmReady=1;const o=gmSaved;gmSaved=null;if(!o||!o.g)return;
 try{
  if(o.me&&!me)me=o.me;
  if(o.live){ // culebrita / burbujas no se pueden retomar: se paga como rendición
   gm={g:o.g,mode:o.mode,lv:o.lv,lvSel:o.lvSel,sc:o.sc||0};
   const[t,L]=gmPay();gm=null;L.forEach(l=>award(l.k,l.p));localStorage.removeItem(GMK);
   const mine=L.find(l=>l.k==me);toast('Se recargó la página: tu partida sumó ⭐ +'+(mine?mine.p:0));return}
  delete o.live;gm=o;gm.lock=0;gm.over=0;
  if(gm.g=='mem'&&gm.c){gm.c.forEach(c=>{if(!c.d)c.f=0});gm.s=[]}
  gm.ask=1;gm.paused=1;V='game';render(1)
 }catch(e){gm=null;try{localStorage.removeItem(GMK)}catch(x){}}}
