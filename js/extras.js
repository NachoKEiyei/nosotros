
/* ---- contadores: se guardan en profiles/{y|e}.stats ---- */
function stAdd(k,o){if(!k)return;try{if(D){const F=firebase.firestore.FieldValue,s={};for(const i in o)s[i]=F.increment(o[i]);D.doc('profiles/'+k).set({stats:s},{merge:true}).catch(er)}else{const s={...(prof(k).stats||{})};for(const i in o)s[i]=(s[i]||0)+o[i];locP(k,{stats:s})}}catch(e){}}

/* statsOf('y') o statsOf('e') devuelve todo como objeto, para usarlo en otras cosas */
function statsOf(k){const p=prof(k),s=p.stats||{},L=data.letters||[],C=p.canjes||[],n=a=>(a||[]).length;
 const suma=(ids,get)=>(ids||[]).reduce((t,i)=>{try{return t+((get(i)||{}).price||0)}catch(e){return t}},0);
 const llego=l=>{try{return ctProg(l)>=1}catch(e){return true}};
 const vales=C.reduce((t,c)=>t+((SHOP.find(x=>x.name==c.n)||{}).price||0),0),
 valor=suma(p.ropa,rpGet)+suma(p.acc,accGet)+suma(p.deco,i=>DECO.find(d=>d.id==i)),
 diarias=Object.values(p.claims||{}).reduce((t,v)=>t+(+v||0),0),
 gastado=Math.max(s.gastado||0,valor-(s.gachaValor||0)+vales);
 return{monedas:COINS(k),monedasDiarias:diarias,gastadoEnVales:vales,monedasGanadas:Math.max(s.ganado||0,diarias,COINS(k)+gastado),monedasGastadas:gastado,puntos:PTS(k),puntosGanados:s.puntosGanados||0,
 valorColeccion:suma(p.ropa,rpGet)+suma(p.acc,accGet)+suma(p.deco,i=>DECO.find(d=>d.id==i)),
 ropa:n(p.ropa),pijamas:(p.ropa||[]).filter(i=>i.startsWith('pillama')).length,accesorios:n(p.acc),decoraciones:n(p.deco),coleccionables:n(p.cards),
 canjes:C.length,canjesUsados:C.filter(c=>c.u).length,regalosHechos:s.regalos||0,
 juegosJugados:s.juegos||0,porJuego:Object.fromEntries(Object.entries(s).filter(([i])=>i.startsWith('j_')).map(([i,v])=>[i.slice(2),v])),
 cartasEnviadas:L.filter(l=>l.from==k).length,cartasRecibidas:L.filter(l=>l.to==k&&llego(l)).length,cartasSinLeer:L.filter(l=>l.to==k&&!l.read&&llego(l)).length,
 gacha:s.gacha||0,comidaComprada:s.comidaComprada||0,comidasDadas:s.comidas||0,banos:s.banos||0,abrazos:s.abrazos||0,
 recuerdos:n(data.memories),lugares:n(data.spots),proyectos:n(data.projects),eventos:n(data.events),itemsEnListas:n(data.items),itemsCumplidos:(data.items||[]).filter(i=>i.done).length}}

function statsShow(k){const S=statsOf(k),N={mem:'Memorice',hang:'Ahorcado',snake:'Culebrita',bub:'Burbujas',hilos:'Hilos',fish:'Pesca',run:'Carrera'};
 const G=[['Dinero',[['KermanCoins ahora','monedas'],['Ganadas en total (aprox.)','monedasGanadas'],['Gastadas (aprox.)','monedasGastadas'],['De recompensas diarias','monedasDiarias'],['Gastadas en vales','gastadoEnVales'],['Puntos ahora','puntos'],['Puntos ganados en juegos *','puntosGanados'],['Valor de ropa, accesorios y deco','valorColeccion']]],
 ['Colección',[['Prendas','ropa'],['Pijamas','pijamas'],['Accesorios','accesorios'],['Decoraciones','decoraciones'],['Coleccionables','coleccionables'],['Canjes','canjes'],['Canjes usados','canjesUsados'],['Cápsulas de gachapón *','gacha'],['Regalos hechos *','regalosHechos']]],
 ['Juegos',[['Partidas jugadas *','juegosJugados'],...Object.keys(S.porJuego).map(g=>[N[g]||g,'porJuego.'+g])]],
 ['Cartas',[['Enviadas','cartasEnviadas'],['Recibidas','cartasRecibidas'],['Sin leer','cartasSinLeer']]],
 ['Kerman',[['Comida comprada *','comidaComprada'],['Veces alimentado *','comidasDadas'],['Baños *','banos'],['Abrazos *','abrazos']]],
 ['Juntos',[['Recuerdos','recuerdos'],['Lugares','lugares'],['Proyectos','proyectos'],['Planes en calendario','eventos'],['Cosas en listas','itemsEnListas'],['Cosas cumplidas','itemsCumplidos']]]];
 const el=document.createElement('div');el.id='stats';
 el.innerHTML=`<div><h2>Estadísticas de ${esc(pname(k))}</h2>${G.map(([t,F])=>`<div class="sec">${t}</div>`+F.map(([a,c])=>`<p><span>${esc(a)}</span><b>${c.split('.').reduce((o,i)=>o[i],S)}</b></p>`).join('')).join('')}<p class="mu">* Se cuenta desde esta actualización.</p><div class="row" style="justify-content:flex-end"><button class="pri">Cerrar</button></div></div>`;
 el.onclick=e=>{if(e.target==el||e.target.closest('button'))el.remove()};document.body.appendChild(el)}

document.addEventListener('click',e=>{const b=e.target.closest('[data-stat]');if(b)return statsShow(b.dataset.stat);
 if(e.target.closest('[data-a="zkba:"]')&&!kmSleeping())stAdd(me,{banos:1})},true);
{const feed=kmFeed;kmFeed=function(id,d){const a=+larder()[id]||0,r=feed(id,d);if((+larder()[id]||0)<a)stAdd(me,{comidas:1});return r};
 const hug=kmHug;kmHug=function(){if(KS&&!kmBusy&&!kmSleeping())stAdd(me,{abrazos:1});return hug()}}

/* ---- paloma, lluvia y pijama ---- */
let kmNoche=null,kmMiro=0;
setInterval(()=>{try{
 const n=me&&V!='cartas'&&V!='game'?ctNew():0;let p=document.getElementById('paloma');
 if(!n){if(p)p.remove()}else{if(!p){p=document.createElement('button');p.id='paloma';p.dataset.a='go:cartas';p.setAttribute('aria-label','Tienes una carta sin leer');document.body.appendChild(p)}
  const h='🕊️<b>'+n+'</b>';if(p.dataset.h!=h){p.dataset.h=h;p.innerHTML=h}}
 const night=vtNight();if(kmNoche!==null&&night!=kmNoche&&V=='kerman'&&!kmBusy)render(1);kmNoche=night;
 const st=document.getElementById('kmStage'),fg=document.getElementById('kmFrog');
 if(V!='kerman'||!st||!fg)return;
 const w=st.querySelector('[data-d="dc-ventana"]');
 if(!vtRain||!w||kmBusy||kmGrab||kmSleeping()){fg.classList.remove('kmlook');return}
 if(Date.now()<kmMiro){if(kmWk){kmWk.m='rest';kmWk.u=performance.now()+3000}return}
 if(fg.classList.contains('kmlook')){fg.classList.remove('kmlook');kmMiro=0;fg.dataset.t=Date.now()+20000;return}
 if(Date.now()<+(fg.dataset.t||0))return;
 const a=st.getBoundingClientRect(),b=w.getBoundingClientRect(),x=b.left+b.width/2-a.left-20;
 if(kmWk){kmWalkStop();kmWk.x=x;kmWk.u=performance.now()+3000}
 fg.classList.add('kmlook');st.style.setProperty('--fx',x+'px');kmMiro=Date.now()+12000;kmSay('Está lloviendo… 🌧️ me gusta mirar las gotitas',5000)
}catch(e){}},2000);
