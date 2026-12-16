/* ===== Estampillas: se compran en la Tienda, se envían en las cartas y se coleccionan =====
   Cómo agregar una estampilla nueva:
   1) guarda la imagen en la carpeta estampillas/ (minúsculas, sin espacios ni tildes)
   2) agrega una línea en EST con un id corto, sin espacios
      price:N -> se vende en la Tienda por N KermanCoins (aparece en su edición: set)
      need:[ids] -> se desbloquea sola al juntar todas esas estampillas (no se vende)
      gift:false -> no sale en los regalos al azar (igual se puede comprar)
      base:true -> siempre disponible para enviar, gratis
      sin price ni base -> solo se consigue cuando alguien te la envía en una carta
   3) si es una edición nueva, agrégala en ES_SETS
   Los ids no se deben cambiar después: se guardan en las cartas y en los perfiles. */
const ES_SETS={ // cada edición tiene su nombre e icono (icon: una clave de ES_ICO)
 nav26:{name:'Edición Navideña 2026',short:'Navidad 2026',icon:'tree'},
 nosotros:{name:'Nosotros',short:'Nosotros',icon:'heart',shop:false} // shop:false -> no se vende en la Tienda (solo regalos y cartas)
 // ejemplo: pri27:{name:'Edición Primavera 2027',short:'Primavera 2027',icon:'flower'},
};
const ES_ICO={ // iconos de línea (24x24); para uno nuevo agrega una clave aquí
 stamps:'<rect x="3.5" y="2.5" width="17" height="19" rx="1" stroke-width="1.9" stroke-dasharray="0.01 2.8"/><rect x="6.6" y="5.6" width="10.8" height="12.8" rx="1" stroke-width="1.4"/><path d="M9.6 9.4l.5-2 1.2 1.2.7-1.5.7 1.5 1.2-1.2.5 2" stroke-width="1.2"/><circle cx="10.2" cy="12.2" r=".9"/><circle cx="13.8" cy="12.2" r=".9"/><path d="M9.8 15.1q2.2 1.9 4.4 0" stroke-width="1.4"/>',
 heart:'<path d="M12 20.5s-7.5-4.6-7.5-10.4A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.5c0 5.8-7.5 10.4-7.5 10.4z"/><path d="M18.5 3.5v3M17 5h3" stroke-width="1.4"/><path d="M9 11.2q1 1.1 2.2.4" stroke-width="1.3"/>',
 tree:'<path d="M12 2.4l.9 1.8 2 .3-1.45 1.4.35 2L12 7l-1.8.95.35-2L9.1 4.5l2-.3z" stroke-width="1.3"/><path d="M12 8.6l-3.2 3.8h1.8L7.5 16.3h2.2L6 20.4h12l-3.7-4.1h2.2l-3.1-3.9h1.8z"/><path d="M12 20.4v1.6"/><circle cx="11" cy="17.6" r=".6"/><circle cx="13.4" cy="14.4" r=".6"/>'
};
function esIc(k){return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ES_ICO[k]||ES_ICO.stamps}</svg>`}
try{if(typeof IC!='undefined')IC.stamps=IC.est=IC.s_est=esIc('stamps')}catch(e){}
const EST={
 arbol:{name:'Feliz Navidad',src:'estampillas/arbol.webp',set:'nav26',price:3},
 globo:{name:'Kerman en el globo de nieve',src:'estampillas/globo.webp',set:'nav26',price:12},
 media:{name:'Kerman en la media navideña',src:'estampillas/media.webp',set:'nav26',price:15},
 trineo:{name:'Kerman en trineo',src:'estampillas/trineo.webp',set:'nav26',price:20},
 cocoa:{name:'Kerman con chocolate caliente',src:'estampillas/cocoa.webp',set:'nav26',price:25},
 muneco:{name:'Kerman y muñeco de nieve',src:'estampillas/muneco.webp',set:'nav26',price:30},
 mesv:{name:'Mesversario',src:'estampillas/mesversario.webp',set:'nosotros'},
 buzon:{name:'Cartas bajo el farol',src:'estampillas/buzon.webp',set:'nosotros'},
 claveles:{name:'Claveles',src:'estampillas/claveles.webp',set:'nosotros'},
 paraguas:{name:'Kerman bajo el paraguas',src:'estampillas/paraguas.webp',set:'nosotros'},
 collar:{name:'Collar de corazones',src:'estampillas/collar.webp',set:'nosotros'},
 casete:{name:'Nuestras canciones',src:'estampillas/casete.webp',set:'nosotros'},
 paraguasoro:{name:'Kerman bajo el paraguas dorado',src:'estampillas/paraguas-oro.webp',set:'nosotros',need:['mesv','buzon','claveles','paraguas','collar','casete']},
 oro:{name:'Globo de nieve dorado',src:'estampillas/oro.webp',set:'nav26',need:['arbol','globo','media','trineo','cocoa','muneco']}
};

const esOk=id=>!!(id&&EST[id]);
const esOwn=w=>{const a=(prof(w)||{}).stamps;return Array.isArray(a)?a.filter(esOk):[]};
const esNeed=(w,id)=>{const n=EST[id]&&EST[id].need;return !!(n&&n.length&&n.every(x=>esOk(x)&&(!!EST[x].base||esOwn(w).includes(x))))};
const esHas=(w,id)=>esOk(id)&&(!!EST[id].base||esOwn(w).includes(id)||esNeed(w,id));
const esList=w=>Object.keys(EST).filter(id=>esHas(w,id));
/* los const de un script no cuelgan de window: se exponen para que correo.js y otros los encuentren */
try{Object.assign(window,{EST,esOk,esOwn,esNeed,esHas,esList})}catch(e){}

/* la imagen de una estampilla; k = 'env' (sobre) o 'paper' (carta abierta) */
function esStamp(id,k){
 if(!esOk(id))return'';
 const s=EST[id];
 return `<img class="es-st es-st-${k||'paper'}" src="${esc(s.src)}" alt="Estampilla: ${esc(s.name)}" draggable="false" onerror="this.remove()">`;
}

/* selector dentro del panel de sellar la carta */
function esPicker(){
 const L=esList(me);
 if(ctD.stamp&&!esHas(me,ctD.stamp))ctD.stamp='';
 if(!L.length)return'';
 return `<div class="es-pk" role="group" aria-label="Estampilla de la carta"><span class="es-lb">Estampilla</span><div class="es-row">`
  +L.map(id=>`<button type="button" class="${ctD.stamp==id?'on':''}" aria-pressed="${ctD.stamp==id}" data-e="pick" data-i="${esc(id)}" aria-label="${esc(EST[id].name)}"><img src="${esc(EST[id].src)}" alt="" draggable="false"></button>`).join('')
  +`</div></div>`;
}

/* al abrir una carta con estampilla, pasa a la colección de quien la recibe
   (quien la envía la conserva: se copia, no se gasta) */
const esDone={};
function esCollect(l){
 if(!l||l.to!=me||!esOk(l.stamp)||esHas(me,l.stamp)||esDone[l.stamp])return;
 esDone[l.stamp]=1;
 const id=l.stamp,tengo=esOwn(me);
 try{
  if(D)D.doc('profiles/'+me).set({stamps:firebase.firestore.FieldValue.arrayUnion(id)},{merge:true}).catch(()=>{esDone[id]=0});
  else locP(me,{stamps:[...tengo,id]});
  toast('Nueva estampilla: '+EST[id].name);
 }catch(e){esDone[id]=0}
}

/* red de seguridad: si hay cartas que ya recibiste y abriste con una estampilla que aún no tienes en el perfil, la guarda */
function esSweep(){
 try{if(!me||!data||!Array.isArray(data.letters))return;
  data.letters.forEach(l=>{if(l&&l.to==me&&l.read&&esOk(l.stamp)&&!esHas(me,l.stamp))esCollect(l)})
 }catch(e){}}
setTimeout(esSweep,5000);setInterval(esSweep,30000);


/* ---- regalos: una estampilla al azar que aún no tengas (nunca las secretas) ---- */
const esPool=w=>Object.keys(EST).filter(id=>!EST[id].need&&EST[id].gift!==false&&!esHas(w,id));
function esGift(w,extra,msg){
 const L=esPool(w);if(!L.length)return null;
 const id=L[Math.floor(Math.random()*L.length)];
 try{
  if(D)D.doc('profiles/'+w).set({...extra,stamps:firebase.firestore.FieldValue.arrayUnion(id)},{merge:true}).catch(er);
  else locP(w,{...extra,stamps:[...esOwn(w),id]});
 }catch(e){try{er(e)}catch(_){}return null}
 toast((msg||'Nueva estampilla')+': '+EST[id].name+' 🎁');
 return id}
const esFecha=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');

/* el día 3 de cada mes (mesversario): regalo de una estampilla que no tengas, una vez por mes y por perfil */
let esMesDone='';
function esMesTick(){
 try{
  const d=new Date();if(d.getDate()!=3||!me)return;
  const k=esFecha(d).slice(0,7);if(esMesDone==k)return;
  const p=(data.profiles||[]).find(x=>x.id==me);
  if(D&&!p)return; // el perfil todavía no carga
  if(p&&p.stampMes==k){esMesDone=k;return}
  esMesDone=k;
  esGift(me,{stampMes:k},'¡Es día 3! Estampilla de regalo');
 }catch(e){}}
setTimeout(esMesTick,4000);setInterval(esMesTick,30000);

/* Kerman al 100% en todos sus estados: llama esKermanFull() cuando eso pase (máximo 1 regalo por día) */
let esKDone='';
function esKermanFull(){
 try{
  if(!me)return;const k=esFecha(new Date());
  if(esKDone==k||(prof(me)||{}).stampKerman==k)return;
  esKDone=k;
  esGift(me,{stampKerman:k},'Kerman está feliz al 100%')
 }catch(e){}}

/* ---- venta en la Tienda ---- */
const esBuying={};
function esBuy(id){
 const s=EST[id];if(!s||!s.price)return;
 if(!me){toast('Elige quién eres en Configuración');return}
 if(esHas(me,id)){toast('Ya tienes esta estampilla');return}
 if(esBuying[id])return;
 if(COINS(me)<s.price){toast('Te faltan KermanCoins');return}
 const antes=Object.keys(EST).filter(k=>EST[k].need&&esHas(me,k));
 if(!confirm('¿Comprar la estampilla «'+s.name+'» por '+s.price+' KermanCoins?'))return;
 esBuying[id]=1;setTimeout(()=>{esBuying[id]=0},2500);
 try{
  if(D){const F=firebase.firestore.FieldValue;D.doc('profiles/'+me).set({coins:F.increment(-s.price),stamps:F.arrayUnion(id)},{merge:true}).catch(er)}
  else locP(me,{coins:COINS(me)-s.price,stamps:[...esOwn(me),id]});
  stAdd(me,{gastado:s.price});
 }catch(e){esBuying[id]=0;er(e);return}
const nuevo=Object.keys(EST).find(k=>EST[k].need&&!antes.includes(k)&&EST[k].need.every(x=>x==id||esHas(me,x)));
 toast(nuevo?'¡Desbloqueaste la estampilla «'+EST[nuevo].name+'»! 🌟':'Nueva estampilla: '+s.name+' ✓');render(1)}

/* estampillas agrupadas por edición: {k, reg:[ids a la venta o normales], sec:[ids secretas]} */
function esGroups(){
 const g={};
 Object.keys(ES_SETS).forEach(k=>{g[k]={k,reg:[],sec:[]}});
 Object.keys(EST).forEach(id=>{const s=EST[id],k=s.set&&ES_SETS[s.set]?s.set:'otras';if(!g[k])g[k]={k,reg:[],sec:[]};(s.need?g[k].sec:g[k].reg).push(id)});
 return Object.values(g).filter(x=>x.reg.length||x.sec.length)}
const esSetName=k=>(ES_SETS[k]||{}).name||'Otras estampillas',esSetIc=k=>esIc((ES_SETS[k]||{}).icon||'stamps');
const esSecKey=id=>{const n=EST[id].need||[];return n.length};

/* la sección «Estampillas» de la Tienda: primero las ediciones, al tocar una se ven sus estampillas */
function esShopV(sec,bal){
 const k=(sec||'').split(':')[1],GS=esGroups().filter(g=>(ES_SETS[g.k]||{}).shop!==false).map(g=>({...g,reg:g.reg.filter(id=>EST[id].price)})).filter(g=>g.reg.length||g.sec.length),G=GS.find(x=>x.k==k),
 back=(t,l)=>`<div style="text-align:center;margin-bottom:8px"><button class="chip" data-sh="${t}">← ${l}</button></div>`,
 cnt=g=>{const all=g.reg.concat(g.sec);return me?all.filter(id=>esHas(me,id)).length:0};
 if(!G){
  return back('','Volver a la Tienda')+bal+`<p class="sub" style="text-align:center;margin-top:12px">Las estampillas se pegan en tus cartas. Cuando compras una es tuya para siempre y la puedes usar en todas las cartas que quieras.</p><div class="grid" style="margin-top:16px">`
   +GS.map(g=>{const t=g.reg.length+g.sec.length;return `<button class="tile card" data-sh="estampillas:${esc(g.k)}"><i class="ic">${esSetIc(g.k)}</i><b>${esc((ES_SETS[g.k]||{}).short||esSetName(g.k))}</b><span>${me?cnt(g)+' de '+t:t+' estampillas'}</span></button>`}).join('')+`</div>`}
 const card=id=>{const s=EST[id],own=me&&esHas(me,id),ok=me&&COINS(me)>=s.price;
  return `<div class="card es-pc${own?' es-own':''}"><img src="${esc(s.src)}" alt="Estampilla: ${esc(s.name)}" draggable="false"><b>${esc(s.name)}</b>${own?'<span class="es-got">✓ La tienes</span>':`<button type="button" class="es-buy${ok?'':' es-no'}" data-e="buy" data-i="${esc(id)}" aria-label="Comprar ${esc(s.name)} por ${s.price} KermanCoins">${KC} ${s.price}</button>`}</div>`},
 secret=id=>{const s=EST[id],own=me&&esHas(me,id),got=me?s.need.filter(x=>esHas(me,x)).length:0;
  return own?`<div class="card es-pc es-own es-one"><img src="${esc(s.src)}" alt="Estampilla: ${esc(s.name)}" draggable="false"><b>${esc(s.name)}</b><span class="es-got">✓ La tienes</span></div>`
  :`<div class="card es-pc es-sec es-one"><img src="${esc(s.src)}" alt="" draggable="false"><b>Estampilla secreta</b><span class="es-got">🔒 ${got} de ${s.need.length}</span><small>Se desbloquea al juntar las ${s.need.length} estampillas de la edición</small></div>`};
 return back('estampillas','Estampillas')+bal
  +`<div class="sec"><span class="es-eic">${esSetIc(k)}</span>${esc(esSetName(k))}${me?` · ${cnt(G)} de ${G.reg.length+G.sec.length}`:''}</div><div class="es-sh">${G.reg.map(card).join('')}</div>`
  +(G.sec.length?`<div class="sec">⭐ Estampilla secreta</div><div class="es-secw">${G.sec.map(secret).join('')}</div>`:'')}

/* pantalla de colección */
let esOv=null,esPrev=null;
const esFold={}; // edición -> abierta (true/false); por defecto solo la primera está abierta
function esClose(){
 if(!esOv)return;
 esOv.remove();esOv=null;
 try{esPrev&&esPrev.focus()}catch(e){}
 esPrev=null;
}
function esCol(w){
 w=w||me;
 const ids=Object.keys(EST),n=ids.filter(id=>esHas(w,id)).length;
 if(esOv){esOv.remove();esOv=null}else esPrev=document.activeElement;
 const it=id=>esHas(w,id)
   ?`<button type="button" class="es-it" data-e="big" data-i="${esc(id)}"><img src="${esc(EST[id].src)}" alt="" draggable="false"><small>${esc(EST[id].name)}</small></button>`
   :`<div class="es-it es-lk"><span aria-hidden="true">?</span><small>Sin descubrir</small></div>`,
 secIt=id=>esHas(w,id)
   ?`<button type="button" class="es-it es-gold" data-e="big" data-i="${esc(id)}"><img src="${esc(EST[id].src)}" alt="" draggable="false"><small>${esc(EST[id].name)}</small></button>`
   :`<div class="es-it es-lk es-gold-lk"><span aria-hidden="true">?</span><small>Estampilla secreta</small></div>`,
 grp=(g,i)=>{const t=g.reg.length+g.sec.length,c=g.reg.concat(g.sec).filter(id=>esHas(w,id)).length,op=esFold[g.k]!==undefined?esFold[g.k]:i==0;
  return `<div class="es-set${op?' open':''}"><button type="button" class="es-sh2" data-e="fold" data-i="${esc(g.k)}" aria-expanded="${op}"><span class="es-eic">${esSetIc(g.k)}</span><b>${esc(esSetName(g.k))}</b><span class="es-cnt">${c} de ${t}</span><i class="es-ch" aria-hidden="true"></i></button><div class="es-body"${op?'':' hidden'}>`
   +(g.reg.length?`<div class="es-grid">${g.reg.map(it).join('')}</div>`:'')
   +(g.sec.length?`<div class="es-scl">⭐ Estampilla secreta</div><div class="es-secrow">${g.sec.map(secIt).join('')}</div>`:'')+`</div></div>`};
 esOv=document.createElement('div');
 esOv.className='es-ov';esOv.setAttribute('role','dialog');esOv.setAttribute('aria-modal','true');esOv.setAttribute('aria-label','Estampillas');esOv.tabIndex=-1;
 esOv.innerHTML=`<div class="es-in"><div class="es-hd"><b>Estampillas de ${esc(pname(w))}</b><span>${n} de ${ids.length}</span><button type="button" class="es-x" data-e="x" aria-label="Cerrar">✕</button></div>`
  +esGroups().map(grp).join('')
  +`<p class="es-tip">Las estampillas nuevas las compras en la Tienda, te las regalan o llegan en las cartas que te envían.</p></div>`;
 document.body.appendChild(esOv);
 esOv.focus({preventScroll:true});
}

document.addEventListener('click',e=>{
 if(esOv&&e.target===esOv)return esClose();
 const b=e.target.closest('[data-e]');if(!b)return;
 const c=b.dataset.e;
 if(c=='col')esCol(b.dataset.i||me);
 else if(c=='x')esClose();
 else if(c=='fold'){const st=b.closest('.es-set'),bd=st&&st.querySelector('.es-body');if(!st||!bd)return;const op=!st.classList.contains('open');st.classList.toggle('open',op);bd.hidden=!op;b.setAttribute('aria-expanded',op);esFold[b.dataset.i]=op}
 else if(c=='buy')esBuy(b.dataset.i);
 else if(c=='big'&&esOv){
  const s=EST[b.dataset.i];if(!s)return;
  const o=esOv.querySelector('.es-bg');if(o)o.remove();
  const d=document.createElement('button');d.type='button';d.className='es-bg';d.dataset.e='bgx';d.setAttribute('aria-label','Volver a la colección');
  d.innerHTML=`<img src="${esc(s.src)}" alt="Estampilla: ${esc(s.name)}" draggable="false"><b>${esc(s.name)}</b><small>Toca para volver</small>`;
  esOv.appendChild(d);d.focus({preventScroll:true});
 }
 else if(c=='bgx')b.remove();
 else if(c=='pick'){
  const id=b.dataset.i;
  ctD.stamp=(ctD.stamp==id||!esHas(me,id))?'':id;
  ctSaveD();
  if(ctOv){
   ctOv.querySelectorAll('[data-e="pick"]').forEach(x=>{const on=x.dataset.i==ctD.stamp;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
   const h=ctOv.querySelector('#es_env');if(h)h.innerHTML=esStamp(ctD.stamp,'env');
  }
 }
});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&esOv){e.stopPropagation();esClose()}},true);
addEventListener('hashchange',esClose);

/* estilos propios (así no hay que tocar app.css) */
(()=>{const s=document.createElement('style');s.textContent=`
.ct-env,.ct-paper{position:relative}
.es-st{display:block;height:auto;pointer-events:none;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 2px 3px rgba(60,30,40,.3));z-index:2}
.es-st-env{position:absolute;top:7%;right:5%;width:clamp(44px,20%,72px);transform:rotate(7deg)}
.es-st-paper{position:absolute;top:10px;right:12px;width:clamp(52px,22%,84px);transform:rotate(5deg)}
.es-st-paper~.ct-date,.es-st-paper~.ct-title{padding-right:clamp(56px,24%,92px);box-sizing:border-box}
.es-pk{margin:4px 0 12px}
.es-lb{display:block;font-size:.85rem;margin-bottom:6px}
.es-row{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 8px;-webkit-overflow-scrolling:touch}
.es-row button{flex:0 0 auto;width:58px;height:70px;padding:4px;border-radius:10px;border:2px solid transparent;background:rgba(255,255,255,.55);cursor:pointer}
.es-row button.on{border-color:#c2404a;background:#fff}
.es-row button:focus-visible,.es-it:focus-visible,.es-x:focus-visible,.es-bg:focus-visible{outline:3px solid #c2404a;outline-offset:2px}
.es-row img{display:block;width:100%;height:100%;object-fit:contain}
.es-ov{position:fixed;inset:0;z-index:1000;display:flex;align-items:flex-end;justify-content:center;background:rgba(40,25,35,.55);outline:0}
.es-in{position:relative;width:100%;max-width:460px;max-height:86vh;overflow-y:auto;box-sizing:border-box;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));border-radius:22px 22px 0 0;background:#fffaf6;color:#4a3640}
@media(min-width:600px){.es-ov{align-items:center}.es-in{border-radius:22px}}
.es-hd{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.es-hd b{flex:1;font-size:1.05rem}
.es-hd span{font-size:.85rem;opacity:.7}
.es-x{border:0;background:transparent;color:inherit;font-size:1.1rem;width:36px;height:36px;border-radius:50%;cursor:pointer}
.es-set{margin-bottom:16px}
.es-sh2{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;margin:0;padding:11px 12px;border:0;border-radius:14px;background:#fff;color:inherit;font:inherit;font-size:.95rem;text-align:left;box-shadow:0 1px 4px rgba(74,54,64,.14);cursor:pointer}
.es-sh2 b{flex:1}
.es-sh2:focus-visible{outline:3px solid #c2404a;outline-offset:2px}
.es-cnt{font-size:.8rem;opacity:.7}
.es-ch{width:9px;height:9px;margin:0 3px 3px 2px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .2s;flex:0 0 auto}
.es-set.open .es-ch{transform:rotate(-135deg);margin-bottom:-3px}
.es-body{padding-top:12px}
.es-body[hidden]{display:none}
.es-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.es-grid .es-it{width:calc((100% - 16px)/3)}
.es-scl{margin:14px 0 8px;font-size:.85rem;font-weight:700;text-align:center;color:#8a5a00}
.es-secrow{display:flex;justify-content:center}
.es-secrow .es-it{width:34%;min-width:104px}
.es-gold{background:linear-gradient(160deg,#fff8e1,#ffe9a8);border:2px solid #e3a72b}
.es-gold-lk{border-color:rgba(138,90,0,.5);background:rgba(227,167,43,.08)}
.es-it{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;aspect-ratio:5/6;padding:6px;border-radius:14px;border:0;background:#fff;color:inherit;font:inherit;box-shadow:0 1px 4px rgba(74,54,64,.14);cursor:pointer}
.es-it img{width:100%;flex:1;min-height:0;object-fit:contain;filter:drop-shadow(0 2px 2px rgba(60,30,40,.25))}
.es-it small{font-size:.62rem;line-height:1.2;text-align:center}
.es-lk{cursor:default;background:transparent;border:2px dashed rgba(74,54,64,.28);box-shadow:none;opacity:.7}
.es-lk span{font-size:1.3rem}
.es-tip{margin:14px 0 0;font-size:.8rem;opacity:.7;text-align:center}
.es-bg{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;width:100%;border:0;padding:24px;background:rgba(40,25,35,.88);color:#fff;font:inherit;cursor:pointer}
.es-bg img{max-width:78%;max-height:62vh;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))}
.es-bg small{opacity:.75}
.es-sh{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.es-eic{display:inline-block;width:1.5em;height:1.5em;vertical-align:-.25em;margin-right:6px}
.es-eic svg{display:block;width:100%;height:100%}
.es-pc{display:flex;flex-direction:column;align-items:center;gap:5px;padding:8px 6px;text-align:center}
.es-pc img{width:62%;height:auto;filter:drop-shadow(0 2px 3px rgba(60,30,40,.3));user-select:none;-webkit-user-drag:none}
.es-pc b{font-size:.7rem;line-height:1.15}
.es-buy{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:32px;padding:3px 12px;border-radius:999px;border:0;background:#c2404a;color:#fff;font:inherit;font-size:.85rem;font-weight:700;cursor:pointer}
.es-buy .kc{width:1.2em;height:1.2em}
.es-buy.es-no{opacity:.55}
.es-buy:focus-visible{outline:3px solid #c2404a;outline-offset:2px}
.es-sec img{filter:brightness(0) opacity(.28)}
.es-sec small{font-size:.72rem;opacity:.7;line-height:1.2}
.es-secw{display:flex;justify-content:center}
.es-one{width:44%;min-width:128px}
.es-got{font-size:.78rem;font-weight:700;opacity:.75;min-height:32px;display:flex;align-items:center}
`;document.head.appendChild(s)})();
