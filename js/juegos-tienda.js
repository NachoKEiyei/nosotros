/* ===== Juegos, tienda, perfil y ruleta libre ===== */
const COIN=10; // puntos que hacen falta para ganar 1 KermanCoin
const KC=`<svg class="kc" viewBox="0 0 32 32" aria-label="KermanCoin" role="img"><circle cx="16" cy="16" r="15" fill="#e3a72b" stroke="#8a5a00" stroke-width="2"/><circle cx="16" cy="16" r="11.6" fill="none" stroke="#8a5a00" stroke-width=".8" stroke-dasharray="1.6 1.6"/><circle cx="11.6" cy="11.4" r="3.6" fill="#ffe27a" stroke="#7a4f00" stroke-width="1"/><circle cx="20.4" cy="11.4" r="3.6" fill="#ffe27a" stroke="#7a4f00" stroke-width="1"/><ellipse cx="16" cy="18" rx="8.2" ry="6.4" fill="#ffe27a" stroke="#7a4f00" stroke-width="1"/><circle cx="11.8" cy="11.4" r="1.7" fill="#fff"/><circle cx="20.2" cy="11.4" r="1.7" fill="#fff"/><circle cx="12" cy="11.5" r=".9" fill="#3a2500"/><circle cx="20" cy="11.5" r=".9" fill="#3a2500"/><path d="M10.6 18.4q5.4 4 10.8 0" fill="none" stroke="#7a4f00" stroke-width="1.3" stroke-linecap="round"/></svg>`,KCN=n=>n==1?'KermanCoin':'KermanCoins';
let gm=null,col=false,cic='🗂️',cpick=0,cname='',me=null;
try{me=localStorage.getItem('nos-me')}catch(e){}if(me!='y'&&me!='e')me=null;
const meSel=()=>`<div class="sec" style="margin-top:8px">Tu perfil</div><p class="sub">Aquí eliges quién eres. Tus puntos, KermanCoins y las cartas del calendario de Navidad se guardan en este perfil.</p><div class="g-pl">${['y','e'].map(k=>`<button class="${me==k?'on':''}" data-a="zme:${k}">${av(k)}<span><b>${esc(pname(k))}</b><small>${me==k?'✓ Eres tú':'Toca para elegir'}</small></span></button>`).join('')}</div>${me?'':'<p class="mu" style="text-align:center">Todavía no has elegido perfil.</p>'}`;
const oth=()=>me=='y'?'e':'y',pname=k=>PF(k).name,prof=k=>data.profiles.find(x=>x.id==k)||{},PTS=k=>+prof(k).pts||0,COINS=k=>+prof(k).coins||0;
const stt=h=>`<p class="g-st">${h}</p>`;
const locP=(k,o)=>{const i=data.profiles.findIndex(x=>x.id==k);i<0?data.profiles.push({id:k,...o}):Object.assign(data.profiles[i],o)};

/* ---- avisos entre los dos (se guardan en el perfil de quien los recibe) ---- */
const avisar=(to,a)=>{if(to!='y'&&to!='e')return;if((prof(to).avisos||[]).some(x=>x&&x.id==a.id))return;
 if(D){try{D.doc('profiles/'+to).set({avisos:firebase.firestore.FieldValue.arrayUnion(a)},{merge:true}).catch(()=>{})}catch(e){}}
 else{locP(to,{avisos:[...(prof(to).avisos||[]),a]})}};
const avTxt=a=>{const n=esc(pname(a.who));return a.k=='card'?`${n} consiguió la carta ${esc(((NosCard.CARDS||{})[a.card]||{}).name||'nueva')}`:a.k=='canje'?`${n} canjeó «${esc(a.n)}»`:a.k=='regalo'?`${n} te regaló «${esc(a.n)}» 🎁`:a.k=='uso'?`${n} usó el vale «${esc(a.n)}»`:''};
const avIc=a=>a.k=='card'?'🃏':a.k=='uso'?'🎟️':a.k=='regalo'?'🎁':'🛍️';
const avSave=l=>{if(!me)return;if(D){D.doc('profiles/'+me).set({avisos:l},{merge:true}).catch(er)}else{locP(me,{avisos:l});render(1)}};
const avList=()=>me?(prof(me).avisos||[]).filter(a=>a&&a.id&&a.who&&a.who!=me&&avTxt(a)):[];
const avisosV=()=>{const L=avList();if(!L.length)return'';
 return `<div class="card avs"><div class="row" style="justify-content:space-between"><b>🔔 Avisos</b><button class="chip" data-a="zavx:">Marcar todo como visto</button></div>${L.slice(-5).reverse().map(a=>`<div class="it"><i class="gi">${avIc(a)}</i><span class="t">${avTxt(a)}</span><button class="x" data-a="zavd:${esc(a.id)}" aria-label="Quitar aviso">✕</button></div>`).join('')}</div>`};
IC.games='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5"/><circle cx="16" cy="11.5" r=".8"/><circle cx="18.5" cy="14" r=".8"/></svg>';


/* iconos de línea (mismo estilo que el menú) */
const _i=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
Object.assign(IC,{
 g_gacha:_i('<circle cx="12" cy="9" r="6.5"/><path d="M7.5 14L6 21h12l-1.5-7"/><circle cx="9.8" cy="10" r="1.7"/><circle cx="14.2" cy="10.5" r="1.7"/><circle cx="12.3" cy="6.3" r="1.5"/><path d="M10.5 18h3"/>'),
 g_info:_i('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/>'),
 stats:_i('<path d="M4 20h16"/><path d="M7 20v-6M12 20V5M17 20v-10"/>'),
 g_ttt:_i('<path d="M8 3v18M16 3v18M3 8h18M3 16h18"/><circle cx="12" cy="12" r="2.3"/><path d="M4.2 4.2l2.6 2.6M6.8 4.2L4.2 6.8"/>'),
 g_c4:_i('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><circle cx="12" cy="9" r="1.5"/><circle cx="16" cy="9" r="1.5"/><circle cx="8" cy="14.5" r="1.5"/><circle cx="12" cy="14.5" r="1.5"/><circle cx="16" cy="14.5" r="1.5"/>'),
 g_mem:_i('<rect x="3.5" y="7" width="12" height="14" rx="2"/><path d="M7.5 4h11a2 2 0 0 1 2 2v11"/><path d="M9.5 16.4s-2.6-1.7-2.6-3.5a1.4 1.4 0 0 1 2.6-.8 1.4 1.4 0 0 1 2.6.8c0 1.8-2.6 3.5-2.6 3.5z"/>'),
 g_rps:_i('<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5L20 18M8 16.5L20 6"/>'),
 g_hang:_i('<path d="M5 21h9M8 21V4h8v3"/><circle cx="16" cy="9.6" r="2.4"/><path d="M16 12v4M16 13.3l-2 2M16 13.3l2 2"/>'),
 g_fish:_i('<path d="M3 12c2.6-4.6 7.6-6 12-3l3-2.4v10.8l-3-2.4c-4.4 3-9.4 1.6-12-3z"/><circle cx="7.6" cy="11" r=".9"/><path d="M12 9.4c.8 1.6.8 3.6 0 5.2"/>'),
 g_snake:_i('<path d="M4 20h9a4 4 0 0 0 0-8h-2a4 4 0 0 1 0-8h6"/><circle cx="19.2" cy="4" r="1.4"/>'),
 calc:_i('<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>'),
 roulette:_i('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.7"/><path d="M12 3v7.3M12 13.7V21M3 12h7.3M13.7 12H21M5.6 5.6l5.2 5.2M13.2 13.2l5.2 5.2M18.4 5.6l-5.2 5.2M10.8 13.2l-5.2 5.2"/>'),
 shop:_i('<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
 cards:_i('<rect x="4" y="6" width="11" height="15" rx="2"/><path d="M8 3.3l10.2 2.2a2 2 0 0 1 1.5 2.4L18 17"/><path d="M9.5 16s-2.6-1.7-2.6-3.5a1.4 1.4 0 0 1 2.6-.8 1.4 1.4 0 0 1 2.6.8c0 1.8-2.6 3.5-2.6 3.5z"/>'),
 lock:_i('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1"/>'),
 s_s1:_i('<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12"/><path d="M12 9C9 9 7.5 7.5 8.5 6s3.5-1 3.5 3c0-4 2.3-4.6 3.5-3S15 9 12 9z"/>'),
 s_s2:_i('<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6.5v11" stroke-dasharray="2 2"/>'),
 s_s3:IC.soon,
 trophy:_i('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5.5a1.5 1.5 0 0 0 0 4H8M16 6h2.5a1.5 1.5 0 0 1 0 4H16"/><path d="M12 13v4M9 17h6M8 20h8"/>')
});

Object.assign(IC,{g_run:_i('<path d="M3 20h18"/><path d="M5 20v-3a3 3 0 0 1 6 0v3"/><circle cx="15.5" cy="7" r="2.2"/><path d="M13 11.5l3 .8 2.2 3.2M13.5 12l-1.2 3.2L10 17"/>'),g_hilos:_i('<path d="M6 6v12M18 6v12"/><rect x="6" y="8.5" width="12" height="7" rx="1"/><path d="M9.5 8.5v7M13 8.5v7"/>')});
Object.assign(IC,{g_bub:_i('<circle cx="8.5" cy="14.5" r="5"/><circle cx="16.5" cy="8" r="3.8"/><circle cx="17" cy="17.5" r="2.4"/><path d="M6.4 12.8a2.6 2.6 0 0 1 1.8-1.5"/>')});

/* ---- puntos y KermanCoins ---- */
function award(k,p){ // los puntos se acumulan; se cambian por KermanCoins en la Tienda
 if(!p)return 0;
 if(D){try{D.doc('profiles/'+k).set({pts:firebase.firestore.FieldValue.increment(p)},{merge:true}).catch(er)}catch(e){er(e)}}
 else locP(k,{pts:PTS(k)+p});
 return 0}
/* dificultad: más difícil = más puntos */
const GLV={mem:1,hang:1,snake:1,bub:1,hilos:1,fish:1,run:1},LVN=['Fácil','Medio','Difícil'],LVM=[1,1.5,2];
const LVD={mem:['12 cartas (6 parejas)','16 cartas (8 parejas)','32 cartas (16 parejas)'],hang:['Palabras cortas, con pista','Palabras medianas, con pista','Palabras largas y sin pista'],hilos:['Sube una fila nueva en cada movimiento · candados raros','Sube una fila nueva en cada movimiento · candados a veces','Sube una fila nueva en cada movimiento · candados seguido'],snake:['Velocidad tranquila','Velocidad normal','Velocidad rápida'],bub:['4 colores · las burbujas bajan despacio','5 colores · bajan a ritmo normal','6 colores · bajan rápido'],fish:['Casi todo es fácil de pescar · pocas cosas raras','Más cosas raras (y más difíciles de pescar)','¡Monedas y pesca legendaria más seguido! Lo raro cuesta más'],run:['Paso tranquilo y pocos pozos','Más rápido y más pozos','¡A toda velocidad y con muchos pozos!']};
const lvp=p=>Math.round(p*(gm&&gm.lv!=null?LVM[gm.lv]:1));
const loadLv=g=>{try{const v=+(JSON.parse(localStorage.getItem('nos-lv')||'{}')[g]);return v>=0&&v<=2?v:1}catch(e){return 1}};
const saveLv=(g,v)=>{try{const o=JSON.parse(localStorage.getItem('nos-lv')||'{}');o[g]=v;localStorage.setItem('nos-lv',JSON.stringify(o))}catch(e){}};
const lvUI=g=>{if(!GLV[g])return'';const sl=gm.lvSel??1;return `<div class="g-lv">${LVN.map((n,i)=>`<button class="${sl==i?'on':''}" data-a="zlv:${i}"><b>${n}</b><small>×${LVM[i]} puntos</small></button>`).join('')}</div><p class="g-lvd">${LVD[g][sl]}${g=='hang'?' · solo cuando juegas solo':''}</p>`};
function payout(w){
 const duo=gm.mode!='cpu',L=[{k:me,p:duo?{me:50,oth:15,draw:25}[w]:{me:50,oth:10,draw:25}[w]}];
 if(duo)L.push({k:oth(),p:{me:15,oth:50,draw:25}[w]});
 return L.map(l=>({...l,p:lvp(l.p)}))}
const ttl=r=>r=='draw'?'¡Empate!':gm.mode=='cpu'?(r=='me'?'¡Ganaste!':'Ganó la compu'):'¡Ganó '+pname(r=='me'?me:oth())+'!';
const emo=r=>r=='draw'?'🤝':gm.mode=='cpu'&&r!='me'?'🤖':'🎉';
function finish(title,L,em){
 try{localStorage.removeItem('nos-gm')}catch(e){}
 if(!gm||gm.res)return;
 L.forEach(l=>{l.c=(l.c||0)+award(l.k,l.p);stAdd(l.k,{juegos:1,['j_'+gm.g]:1,puntosGanados:l.p})});
 if(gm.g=='fish')gm.xh=fishXh();
 gm.res={title,emoji:em||'🎉',L};gm.over=1;sfx('win');vib([30,40,30]);render(1)}
function resMd(){const r=gm.res;
 return `<div class="md"><div style="text-align:center"><div style="font-size:3rem">${r.emoji}</div><h2 style="margin:6px 0 12px">${esc(r.title)}</h2>${r.L.map(l=>`<div class="row" style="justify-content:center;gap:12px;margin:8px 0">${av(l.k)}<div style="text-align:left"><b>${esc(pname(l.k))}</b><div class="mu">⭐ +${l.p} punto${l.p==1?'':'s'}${l.c?` · ${KC} +${l.c} ${KCN(l.c)}`:''}</div></div></div>`).join('')}${gm.xh||''}${gm.lv!=null?`<div class="mu" style="margin-top:6px">Dificultad ${LVN[gm.lv]} · puntos ×${LVM[gm.lv]}</div>`:''}<div class="row" style="justify-content:center;margin-top:16px"><button class="pri" data-a="zagain:">Jugar otra vez</button><button data-a="zback:">Salir</button></div></div></div>`}

/* ---- rendirse al salir: la partida a medias también suma puntos ---- */
function gmBusy(){
 if(!gm||gm.setup||gm.over||gm.res)return false;
 switch(gm.g){
  case'bub':case'snake':case'run':return true;
  case'fish':return gm.used>0;
  case'hilos':return gm.mv>0;
  case'mem':return gm.mv>0;
  case'hang':return gm.ph=='play';
  case'ttt':case'c4':return gm.b.some(Boolean);
  case'rps':return gm.sc.me+gm.sc.oth>0||gm.ph!='p1';
 }return false}
function gmPay(){
 const g=gm.g,Z='🏳️';
 if(g=='hilos')return['Te rendiste · Filas completas: '+gm.sc,[{k:me,p:lvp(Math.min(30,Math.floor(gm.sc*1.5)))}],Z];
 if(g=='bub')return['Te rendiste · Burbujas: '+gm.sc,[{k:me,p:lvp(Math.min(60,Math.floor(gm.sc/3)))}],Z];
 if(g=='fish')return['Volviste a casa · ⭐ '+gm.pt,[{k:me,p:lvp(Math.min(FISH_CAP,gm.pt)),c:gm.cn}],Z];
 if(g=='run')return['Te rendiste · '+Math.floor(gm.dist/60)+' m · '+gm.fl+' moscas',[{k:me,p:lvp(Math.min(60,Math.floor(gm.dist/700)+gm.fl*2))}],Z];
  if(g=='snake')return['Te rendiste · Puntaje: '+gm.sc+(gm.sc==1?' manzana':' manzanas'),[{k:me,p:lvp(Math.min(60,gm.sc*2))}],Z];
 if(g=='mem'&&gm.mode=='cpu'){const f=gm.c.filter(c=>c.d).length/2;return['Te rendiste · '+f+' de '+gm.np+' parejas',[{k:me,p:lvp(Math.floor(f/gm.np*25))}],Z]}
 if(g=='hang'){
  if(gm.mode=='cpu')return['Te rendiste · era '+gm.w,[{k:me,p:lvp(5)}],Z];
  const s=hSet(),gu=hGue();return[pname(gu)+' se rindió · ganó '+pname(s)+' · era '+gm.w,[{k:s,p:50},{k:gu,p:10}],Z]}
 return['Te rendiste · '+ttl('oth'),payout('oth'),Z]}
function gmGuard(){ // true = hay una partida a medias: pregunta antes de salir
 if(V=='game'&&gm&&gmBusy()){if(!gm.ask){gm.ask=1;gm.paused=1;render(1)}return true}
 return false}
function gmSurrender(){
 if(!gm||gm.res)return;
 gm.ask=0;gm.paused=0;gm.run=0;
 const[t,L,em]=gmPay();finish(t,L,em)}
function askMd(){
 const L=gmPay()[1],mine=L.find(l=>l.k==me),p=mine?mine.p:0;
 return `<div class="md"><div style="text-align:center"><div style="font-size:3rem">🏳️</div><h2 style="margin:6px 0 8px">¿Te rindes?</h2><p class="sub" style="margin:0 0 4px">${p>0?`Si te rindes ahora sumas <b>⭐ +${p} punto${p==1?'':'s'}</b> por lo que llevas.`:'Si te rindes ahora todavía no sumas puntos; sigue un poquito más para llevarte alguno.'}</p><p class="mu" style="margin:0">Si sales sin rendirte, pierdes lo que llevas.</p><div style="display:grid;gap:10px;max-width:320px;margin:16px auto 0"><button class="bigb" data-a="zsur:">Rendirme${p>0?' y sumar puntos':''}</button><button class="bigb alt" data-a="zkeep:">Seguir jugando</button><button class="mu" style="background:none;border:0;font:inherit;text-decoration:underline;cursor:pointer;padding:6px" data-a="zbye:">Salir sin puntos</button></div></div></div>`}

/* ---- menú de juegos ---- */
const GAMES=[
 {id:'ttt',e:'⭕',t:'Tres en raya',d:'Hagan una línea de tres',m:'Los dos'},
 {id:'c4',e:'🔴',t:'4 en línea',d:'Conecta cuatro fichas',m:'Los dos'},
 {id:'mem',e:'🃏',t:'Memoria',d:'Encuentra las parejas',m:'Solo o los dos'},
 {id:'rps',e:'✂️',t:'Piedra, papel o tijera',d:'Gana quien llegue a 3 rondas',m:'Los dos'},
 {id:'hang',e:'🔤',t:'Ahorcado',d:'Adivina la palabra',m:'Solo o los dos'},
 {id:'snake',e:'🐍',t:'Culebrita',d:'Come y crece sin chocar',m:'Solo'},
 {id:'bub',e:'🫧',t:'Burbujas',d:'Junta 3 del mismo color y revienta todo antes de que bajen',m:'Solo'},
 {id:'hilos',e:'🧶',t:'Hilos',d:'Desliza los carretes y completa filas',m:'Solo'},
 {id:'fish',e:'🎣',t:'Pesca',d:'Kerman pesca su comida: peces, tesoros y KermanCoins',m:'Solo'},
 {id:'run',e:'🐸',t:'Camina y esquiva',d:'Kerman camina: salta los obstáculos y junta moscas',m:'Solo'}];
const DUO=[['duo','Los dos, por turnos']];
const GMODES={ttt:DUO,c4:DUO,mem:[['cpu','Yo solo'],['duo','Los dos, por turnos']],rps:[['duo','Los dos, pasándose el celular']],hang:[['cpu','Yo solo'],['duo1','Yo pongo la palabra'],['duo2','Yo adivino']],snake:[['cpu','Empezar']],bub:[['cpu','Empezar']],hilos:[['cpu','Empezar']],fish:[['cpu','Empezar']],run:[['cpu','Empezar']]};
let mkOpen=0; // marcador flotante abierto
function topV(){
 const L=['y','e'].map(k=>({k,p:PTS(k),c:COINS(k)})),
 row=(t,key,ic)=>{const s=L.slice().sort((a,b)=>b[key]-a[key]),mx=Math.max(1,s[0][key]),tie=s[0][key]==s[1][key];
  return `<div class="card"><b>${t}</b>${s.map((x,i)=>`<div class="it"><span style="width:1.4em;text-align:center">${i==0&&!tie&&x[key]>0?'👑':''}</span>${av(x.k)}<span class="t"><b>${esc(pname(x.k))}</b><div class="bar"><i style="width:${Math.round(x[key]/mx*100)}%"></i></div></span><b>${ic} ${x[key]}</b></div>`).join('')}${tie?'<div class="mu" style="text-align:center;margin-top:6px">¡Van empatados!</div>':''}</div>`};
 return `<div class="mkf" data-a="zmkx:"><div class="mkc" data-a="znop:"><div class="mkh"><b>${IC.trophy}Marcador</b><button class="x" data-a="zmkx:" aria-label="Cerrar">✕</button></div>`+row('Más puntos','p','⭐')+row('Más KermanCoins ahora','c',KC)+`</div></div>`}
function gamesV(){
 const pl=`<div class="g-pl">${['y','e'].map(k=>`<button class="${me==k?'on':''}" data-a="zme:${k}">${av(k)}<span><b>${esc(pname(k))}</b><small>⭐ ${PTS(k)} · ${KC} ${COINS(k)}</small></span></button>`).join('')}</div>`;
 return hd('Juegos y herramientas')
 +`<div class="gtop"><button class="rb" data-a="zmk:" aria-label="Ver marcador"><i>${IC.trophy}</i>Marcador</button><button class="rb" data-a="zshop:" aria-label="Ir a la tienda"><i>${IC.shop}</i>Tienda</button></div>`
 +pl+(me?'':'<p class="sub" style="text-align:center;margin-top:8px">Toca quién eres para sumarte los puntos (también lo cambias en Configuración).</p>')
 +`<div class="sec">Juegos</div><p class="sub">Ganan puntos jugando (más si eligen una dificultad mayor). En la Tienda pueden cambiar sus puntos por ${KC} KermanCoins: cada ${COIN} puntos = 1.</p><div class="grid sq">${GAMES.map(g=>`<button class="tile card" data-a="zg:${g.id}" title="${esc(g.d)}"><i class="ic">${IC['g_'+g.id]}</i><b>${g.t}</b></button>`).join('')}<button class="tile card" data-a="zg:gacha" title="Mete monedas y abre una cápsula"><i class="ic">${IC.g_gacha}</i><b>Gachapón</b></button></div>`
 +`<div class="sec">Herramientas</div><div class="grid sq"><button class="tile card" data-a="zrl:" title="Pon tus propias opciones y gírala"><i class="ic">${IC.roulette}</i><b>Ruleta</b></button><button class="tile card" data-a="zcalc:" title="Calculadora química y otros cálculos (notas por porcentajes, regla de tres…)"><i class="ic">${IC.calc}</i><b>Calculadora</b></button></div>`
 +(mkOpen?topV():'')}

/* ---- tienda ---- */
const SHOP=[ // {id,g:'p'|'m'|'g',emoji,name,price}
 {id:'v-peli',g:'p',emoji:'🎬',name:'Elegir película o serie',price:10},
 {id:'v-comer',g:'p',emoji:'🍽️',name:'Yo elijo dónde comer',price:10},
 {id:'v-musica',g:'p',emoji:'🎵',name:'Tú eliges la música todo el día',price:10},
 {id:'v-abrazo',g:'p',emoji:'🤗',name:'Abrazo largo y besos sin apuro',price:10},
 {id:'v-fotos',g:'p',emoji:'📸',name:'Sesión de fotos juntos',price:15},
 {id:'v-masaje',g:'p',emoji:'💆',name:'Masaje de 15 minutos',price:20},
 {id:'v-helado',g:'m',emoji:'🍦',name:'Te invito un helado',price:25},
 {id:'v-cocino',g:'m',emoji:'🍳',name:'Te cocino lo que quieras',price:40},
 {id:'v-gano',g:'m',emoji:'🏳️',name:'Gano una discusión pequeña, sin reclamos',price:40},
 {id:'v-desayuno',g:'m',emoji:'🥞',name:'Te compro un desayuno',price:45},
 {id:'v-paseo',g:'m',emoji:'🚶',name:'Paseo sorpresa',price:50},
 {id:'v-estrellas',g:'g',emoji:'🌙',name:'Picnic o noche de estrellas',price:80},
 {id:'v-cine',g:'g',emoji:'🎟️',name:'Salida al cine con todo incluido',price:100},
 {id:'v-cena',g:'g',emoji:'🕯️',name:'Cena especial, yo invito',price:120},
 {id:'v-dia',g:'g',emoji:'🗺️',name:'Un día entero planeado por mí',price:150},
 {id:'v-libre',g:'g',emoji:'👑',name:'Hago lo que quieras',price:200},
 {id:'s3',emoji:'✨',name:'Sorpresas',soon:1}];
Object.assign(IC,{
 's_v-peli':_i('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3 9l17-4 .6 3.6M8 7.9l3 4M14 6.5l3 3.8"/>'),
 's_v-comer':_i('<path d="M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3M17 21V3c-3 2-3.5 7-3 10h3"/>'),
 's_v-musica':_i('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
 's_v-abrazo':_i('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M8.5 11.5q3.5 3 7 0"/>'),
 's_v-fotos':_i('<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>'),
 's_v-masaje':_i('<path d="M7 13V6a1.5 1.5 0 0 1 3 0v5V4.5a1.5 1.5 0 0 1 3 0V11V6a1.5 1.5 0 0 1 3 0v7l2-2a1.6 1.6 0 0 1 2.3 2.2L15 19q-6 4-8-6z"/>'),
 's_v-helado':_i('<path d="M7 10a5 5 0 0 1 10 0zM7.5 10L12 21l4.5-11"/>'),
 's_v-cocino':_i('<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6V4M13 6V3M17 6V4"/>'),
 's_v-gano':_i('<path d="M5 21V4M5 5q4-2 7 0t7 0v9q-4 2-7 0t-7 0"/>'),
 's_v-desayuno':_i('<path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1a3 3 0 0 1 0 6h-1.5M8 5V3M12 5V3M4 22h15"/>'),
 's_v-paseo':_i('<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>'),
 's_v-estrellas':_i('<path d="M16 15A8 8 0 0 1 9 3a9 9 0 1 0 11 11 8 8 0 0 1-4 1zM17 4v4M15 6h4"/>'),
 's_v-cine':_i('<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM15 7v10"/>'),
 's_v-cena':_i('<path d="M9 10h6v11H9zM12 7c-2-1-1.5-3 0-5 1.5 2 2 4 0 5zM5 21h14"/>'),
 's_v-dia':_i('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'),
 's_v-libre':_i('<path d="M4 18L3 7l5 4 4-7 4 7 5-4-1 11zM4 21h16"/>')});
const SHOP_G=[['p','Vales pequeños'],['m','Vales medianos'],['g','Vales grandes']];

let shopSec=''; // categoría abierta en la tienda ('' = portada)
document.addEventListener('click',e=>{
 if(e.target.closest('[data-a="zshop:"]')){shopSec='';return}
 const b=e.target.closest('[data-sh]');if(!b)return;shopSec=b.dataset.sh;render(1);scrollTo(0,0)},true);
// términos y condiciones de los canjes (la novia es el perfil 'e')
const terminos=()=>{const ella=esc(pname('e')||'Ella'),li=a=>`<ul style="margin:6px 0;padding-left:20px;text-align:left">${a.map(t=>`<li style="margin-bottom:6px">${t}</li>`).join('')}</ul>`;
 return `<details class="card" style="margin-top:14px;padding:12px 14px"><summary style="cursor:pointer;font-weight:700">📜 Términos y condiciones</summary>
 <p class="sub" style="margin:10px 0 0"><b>Reglas para nosotros</b></p>${li(['Para que un canje sea válido, los dos debemos estar de acuerdo.','Si el canje implica gastar plata, se conversa el presupuesto con anterioridad para no generar un problema.','Los planes que necesitan tiempo (salidas, cenas, paseos) se avisan con anticipación.','Si no se puede cumplir ese día, no se pierde: se acuerda otra fecha.','Cada vale se usa una sola vez.'])}
 <p class="sub" style="margin:10px 0 0"><b>Excepciones: siempre válidos</b></p>${li(['«Gano una discusión pequeña, sin reclamos» vale siempre, aunque no estemos de acuerdo.','«Hago lo que quieras» vale siempre.',`<b>${ella}</b> siempre podrá hacer válidos sus canjes, sin excepción, aunque las reglas digan lo contrario.`])}
 <p class="sub" style="margin:10px 0 0">💗 Y ante todo: ningún vale obliga a nadie a hacer algo que le incomode o le haga daño.</p></details>`};
function shopV(){
 const bal=me?`<div class="stat"><span>${KC} ${COINS(me)} ${KCN(COINS(me))}</span><span>⭐ ${PTS(me)} puntos</span></div><p class="sub" style="text-align:center">KermanCoins de ${esc(pname(me))}</p>`:'<p class="mu" style="text-align:center">Elige quién eres en Configuración para ver tus KermanCoins.</p>';
 const mx=me?Math.floor(PTS(me)/COIN):0,
 conv=me?`<div class="card xconv"><b>Cambiar puntos por ${KC} KermanCoins</b><p class="sub" style="margin:4px 0 6px">Cada ${COIN} puntos = 1 ${KC}. Mueve la barra para elegir cuántos cambiar.</p>${mx?`<input id="cv_r" type="range" min="1" max="${mx}" value="${mx}" step="1" aria-label="KermanCoins a obtener"><div class="xconv-r"><span><b id="cv_p">${mx*COIN}</b> puntos</span><span>→</span><span>${KC} <b id="cv_n">${mx}</b></span></div><button class="bigb" data-a="zconv:">Cambiar</button>`:`<p class="mu" style="text-align:center;margin:8px 0 0">Necesitas al menos ${COIN} puntos para cambiar. Tienes ${PTS(me)}.</p>`}</div>`:'';
 const tile=s=>s.soon?`<div class="tile card" style="border-style:dashed"><i class="ic">${IC['s_'+s.id]||s.emoji}</i><b>${esc(s.name)}</b><span>Próximamente</span></div>`:`<button class="tile card" data-a="zbuy:${s.id}"><i class="ic">${IC['s_'+s.id]||s.emoji}</i><b>${esc(s.name)}</b><span>${KC} ${s.price}</span></button>`;
 if(shopSec=='vales')return hd('Tienda',1)+`<div style="text-align:center;margin-bottom:8px"><button class="chip" data-sh="">← Volver a la Tienda</button></div>`+bal+`<p class="sub" style="text-align:center;margin-top:12px">Lo que canjees aparecerá en tu perfil y le avisamos a la otra persona.</p>`+terminos()+SHOP_G.map(([k,n])=>`<div class="sec">${n}</div><div class="grid">${SHOP.filter(s=>s.g==k).map(tile).join('')}</div>`).join('');
 if(shopSec.startsWith('estampillas'))return hd('Tienda',1)+(window.esShopV?esShopV(shopSec,bal):'');
 // cada categoría es un cuadro; para agregar otra se suma un botón aquí
 return hd('Tienda',1)+bal+conv+`<div class="grid" style="margin-top:16px"><button class="tile card" data-sh="vales"><i class="ic">${IC.s_s2}</i><b>Vales</b></button>${window.esShopV?`<button class="tile card" data-sh="estampillas"><i class="ic">${esIc('stamps')}</i><b>Estampillas</b></button>`:''}${SHOP.filter(s=>!s.g).map(tile).join('')}</div>`}
function convPts(n){
 n=Math.floor(+n);if(!me||!(n>0)||n*COIN>PTS(me)){toast('No te alcanzan los puntos');return}
 if(D){try{const F=firebase.firestore.FieldValue;D.doc('profiles/'+me).set({pts:F.increment(-n*COIN),coins:F.increment(n)},{merge:true}).catch(er);stAdd(me,{ganado:n})}catch(e){er(e)}}
 else locP(me,{pts:PTS(me)-n*COIN,coins:COINS(me)+n});
 toast('Cambiaste '+n*COIN+' puntos por '+n+' '+KCN(n)+' ✓');render(1)}
document.addEventListener('input',e=>{if(e.target.id!='cv_r')return;const n=+e.target.value,p=$('#cv_p'),c=$('#cv_n');if(p)p.textContent=n*COIN;if(c)c.textContent=n});
function buy(id){
 const s=SHOP.find(x=>x.id==id);if(!s||s.soon||!me)return;
 if(COINS(me)<s.price){toast('Te faltan KermanCoins');return}
 if(!confirm('¿Canjear «'+s.name+'» por '+s.price+' KermanCoins?\nAl canjear aceptas los términos y condiciones.'))return;
 const c={id:U(),n:s.name,e:s.emoji,t:today()};
 if(D){try{const F=firebase.firestore.FieldValue;D.doc('profiles/'+me).set({coins:F.increment(-s.price),canjes:F.arrayUnion(c)},{merge:true}).catch(er)}catch(e){er(e)}}
 else locP(me,{coins:COINS(me)-s.price,canjes:[...(prof(me).canjes||[]),c]});
 stAdd(me,{gastado:s.price});avisar(oth(),{id:'canje-'+c.id,k:'canje',who:me,n:s.name});
 toast('Canjeado ✓ Míralo en tu perfil');render(1)}
function useCanje(id){const L=(prof(me).canjes||[]),x=L.find(y=>y.id==id);if(!me||!x||x.u)return;
 if(!confirm('¿Usar «'+x.n+'» ahora? Se le avisará a '+pname(oth())+'.'))return;
 const nl=L.map(y=>y.id==id?{...y,u:today()}:y);
 if(D){D.doc('profiles/'+me).set({canjes:nl},{merge:true}).catch(er)}else locP(me,{canjes:nl});
 avisar(oth(),{id:'uso-'+id,k:'uso',who:me,n:x.n});toast('Vale usado ✓ Le avisamos a '+pname(oth()));render(1)}

