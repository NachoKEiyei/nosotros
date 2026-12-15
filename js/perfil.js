/* ---- ruleta libre ---- */
const RLK='nos-rul';
const loadOpts=()=>{try{const a=JSON.parse(localStorage.getItem(RLK)||'[]');return Array.isArray(a)?a.filter(x=>x&&x.id&&x.name):[]}catch(e){return[]}};
const saveOpts=()=>{try{localStorage.setItem(RLK,JSON.stringify(rl.opts))}catch(e){}};
function customRlV(){
 const all=rlAll(),n=all.length;rl.sel=new Set(all.map(x=>x.id));
 let wheel='';
 if(n>=2){
  const a=360/n,pt=(g,r)=>{const t=g*Math.PI/180;return[(r*Math.sin(t)).toFixed(2),(-r*Math.cos(t)).toFixed(2)]};
  const cols=['var(--ac)','var(--ac2)','color-mix(in srgb,var(--ac) 55%,#fff)','color-mix(in srgb,var(--ac2) 55%,#fff)'];
  const fs=n<=6?12:n<=10?10:n<=16?8:6.5,mx=n<=6?16:n<=10?13:n<=16?10:7;
  const sl=all.map((x,i)=>{const a0=i*a,[x0,y0]=pt(a0,98),[x1,y1]=pt(a0+a,98),c=a0+a/2,cl=(i==n-1&&i%4==0)?cols[2]:cols[i%4],t=x.name.length>mx?x.name.slice(0,mx-1)+'…':x.name,tr=c<=180?`rotate(${c-90})`:`rotate(${c+90})`;
   return `<path d="M0 0 L${x0} ${y0} A98 98 0 ${a>180?1:0} 1 ${x1} ${y1} Z" style="fill:${cl};stroke:var(--sf);stroke-width:1.5"/><text transform="${tr}" x="${c<=180?88:-88}" text-anchor="${c<=180?'end':'start'}" dy=".35em" style="font-size:${fs}px;font-weight:600;fill:#fff;stroke:rgba(0,0,0,.35);stroke-width:.5px;paint-order:stroke">${esc(t)}</text>`}).join('');
  wheel=`<div class="card" style="text-align:center"><div style="position:relative;width:min(100%,320px);margin:14px auto"><div class="ptr"></div><div id="wh" style="transform:rotate(${rl.rot}deg)"><svg viewBox="-100 -100 200 200" style="display:block;width:100%">${sl}<circle r="9" style="fill:var(--sf);stroke:var(--bd)"/></svg></div></div><button class="bigb" style="width:100%;max-width:320px;margin:0 auto" data-a="xspin:">🎡 Girar la ruleta</button></div>`}
 const w=rl.winner&&all.find(x=>x.id==rl.winner);
 return hd('Ruleta',1)+`<div class="card"><div class="row"><input id="rl_i" placeholder="Escribe una opción…" maxlength="40" autocomplete="off"><button class="pri" data-a="zra:">Agregar</button></div>${n?`<div class="row" style="margin-top:12px">${all.map(x=>`<span class="chip" style="display:inline-flex;align-items:center;gap:4px">${esc(x.name)}<button class="x" data-a="zrd:" data-i="${x.id}" aria-label="Quitar">✕</button></span>`).join('')}</div><div class="row" style="margin-top:8px"><button class="x" data-a="zrc:" data-o="Borrar todas">Borrar todas</button></div>`:''}${n<2?'<p class="mu" style="margin:10px 0 0">Agrega al menos 2 opciones para girar la ruleta.</p>':''}</div>`+wheel
 +(w?`<div class="card" id="rres" style="text-align:center"><div class="eyebrow">Salió</div><div style="font-size:1.6rem;font-weight:600;margin:8px 0 12px">${esc(w.name)}</div><div class="row" style="justify-content:center"><button class="pri" data-a="xspin:">Girar otra vez</button><button data-a="zrq:" data-i="${w.id}">Quitar esta opción</button></div></div>`:'')}

/* ---- perfil y coleccionables ---- */
const bdTxt=t=>{const d=pd(t);return d.getDate()+' de '+MES[d.getMonth()]};
function profHead(){
 const p=prof(pf),cj=p.canjes||[];
 return `<div class="card" style="text-align:center"><div style="display:flex;justify-content:center">${av(pf,'lg')}</div><div style="font-size:1.3rem;font-weight:600;margin-top:8px">${esc(pname(pf))}</div>${p.bday?`<div class="mu">🎂 ${esc(bdTxt(p.bday))}</div>`:''}<div class="stat"><span>⭐ ${PTS(pf)}</span><span>${KC} ${COINS(pf)}</span></div><button class="chip" data-a="dec:profiles" data-i="${pf}">✎ Editar foto, nombre y cumpleaños</button> <button class="chip" data-stat="${pf}"><i style="display:inline-block;width:17px;height:17px;vertical-align:-3px;margin-right:6px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round">${IC.stats}</i>Ver estadísticas</button></div>`
 +`<div class="sec">Canjes</div>`+(cj.length?`<div class="card">${cj.slice().reverse().map(x=>`<div class="it ${x.u?'dn':''}"><i class="gi">${IC['s_'+(x.v||(SHOP.find(s=>s.name==x.n)||{}).id)]||esc(x.e||'🎁')}</i><span class="t">${esc(x.n)}</span>${x.u?'<span class="tag">usado</span>':(x.id&&pf==me?`<button class="chip" data-a="zuse:${esc(x.id)}">Usar</button>`:'')}${x.t?`<span class="tag">${sh(x.t)}</span>`:''}</div>`).join('')}</div>`:`<div class="card" style="text-align:center"><span class="mu">Aquí aparecerán los canjes de la tienda.</span><div class="row" style="justify-content:center;margin-top:10px"><button data-a="zshop:">Ir a la tienda</button></div></div>`)
 +`<button class="tile card" style="width:100%;margin-top:14px" data-a="zcol:"><i class="ic">${IC.cards}</i><b>Coleccionables</b></button><button class="tile card" style="width:100%;margin-top:10px" data-e="col" data-i="${pf}"><i class="ic">${IC.sticker||IC.cards}</i><b>Estampillas</b></button><div class="sec">Categorías</div>`}
function gCol(){
 const own=[...new Set((prof(pf).cards||[]).filter(x=>typeof x=='string'&&x))],tot=Math.max(9,Math.ceil((own.length+1)/3)*3);
 return hd(' ',1)+`<div class="g-col">${Array.from({length:tot},(_,i)=>{const c=own[i];
  if(c&&NosCard.CARDS[c])return `<button class="gcd" data-a="zcv:${esc(c)}" aria-label="Ver carta ${esc(NosCard.CARDS[c].name)}">${NosCard.mini(c)}</button>`;
  if(c)return `<div><img src="${esc(c)}" alt=""></div>`;
  return `<div class="lk">${IC.lock}<small>Sin descubrir</small></div>`}).join('')}</div>`}

/* visor grande: se arrastra para girarla en 3D, un toque la voltea */
function cardOpen(id){
 const C=NosCard.CARDS[id];if(!C||document.getElementById('cvw'))return;
 const o=document.createElement('div');o.id='cvw';
 o.innerHTML=`<button class="cvx" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"/></svg></button><div class="cvh"></div><div class="cvt"><b>${esc(C.name)}</b><span>CARTA Nº ${String(C.n).padStart(3,'0')} · ${esc(C.tag)}</span></div><p class="cvp">Arrástrala para girarla · toca para voltearla</p>`;
 document.body.appendChild(o);
 const ctl=NosCard.view(o.querySelector('.cvh'),id),E=NosCard.E;
 ctl.tween({ry:0,s:1,ty:0,rz:0,op:1},1100,E.out,{ry:-540,s:.25,ty:12,rz:-12,op:0});
 let closing=0;
 const kd=e=>{if(e.key=='Escape')close()};
 const close=()=>{if(closing)return;closing=1;document.removeEventListener('keydown',kd);o.classList.add('out');ctl.tween({ry:ctl.S.ry+360,s:.3,ty:8,rz:8,op:0},480,E.in).then(()=>{ctl.destroy();o.remove()})};
 document.addEventListener('keydown',kd);
 o.addEventListener('click',e=>{if(e.target==o||e.target.closest('.cvx'))close()})}

/* cartas ganadas en el calendario de adviento: llegan a la colección de quien las tomó */
const CARTAS_LS='nos-cartas';
const CARTAS_OK='nos-cartas-ok';
function syncCartas(){
 let o={},ok=[];try{o=JSON.parse(localStorage.getItem(CARTAS_LS)||'{}')||{}}catch(e){}
 try{ok=JSON.parse(localStorage.getItem(CARTAS_OK)||'[]')||[]}catch(e){}
 const done=id=>{if(ok.includes(id))return;ok.push(id);try{localStorage.setItem(CARTAS_OK,JSON.stringify(ok))}catch(e){}};
 Object.keys(o).forEach(id=>{const w=o[id];if(!NosCard.CARDS[id]||(w!='e'&&w!='y'))return;
  if(ok.includes(id))return; // ya se entregó una vez: no volver a ponerla en el perfil
  if((prof(w).cards||[]).includes(id)){done(id);return}
  if(D){try{D.doc('profiles/'+w).set({cards:firebase.firestore.FieldValue.arrayUnion(id)},{merge:true}).then(()=>{done(id);avisar(w=='e'?'y':'e',{id:'card-'+id+'-'+w,k:'card',who:w,card:id})}).catch(()=>{})}catch(e){}}
  else{locP(w,{cards:[...(prof(w).cards||[]),id]});done(id);avisar(w=='e'?'y':'e',{id:'card-'+id+'-'+w,k:'card',who:w,card:id});render()}})}
addEventListener('storage',e=>{if(e.key==CARTAS_LS)syncCartas()});
const ICONS='📚 📖 📝 ✏️ 🎓 🧠 🔬 🧪 👗 👚 👕 👖 🧥 👟 👠 👜 🧢 🧣 💍 👓 🕶️ 🩴 🧸 🦄 🐱 🐶 🐰 🐻 🦊 🐼 🐸 🦋 🐾 🌸 🍽️ 🍕 🍔 🍟 🌮 🍣 🍜 🍝 🥗 🍰 🍩 🍪 🍫 🍦 🍓 🍒 🍑 🥑 ☕ 🧋 🍷 🍹 🎵 🎧 🎤 🎸 🎹 🎮 🕹️ 🎲 🧩 🎯 🎬 📺 🎁 💗 💖 💌 🌹 🌷 🌻 ⭐ 🌟 ✨ 🌈 ☀️ 🌙 🔥 🏠 🛋️ 🕯️ 🪴 🌱 🌿 🍀 💻 📱 📷 ⌚ 💡 🏃 🏋️ ⚽ 🏀 🎾 🚴 🏊 🧘 🎨 🖌️ 🧵 ✂️ ✈️ 🚗 🏖️ ⛺ 🗺️ 💄 💅 🧴 🛍️ 💰 🎂 🎈 🎉 🏆 🔮 🪐 🗂️'.split(' ');
const iconPanel=act=>`<div class="g-ic">${ICONS.map(e=>`<button data-a="${act}:${e}" aria-label="Icono ${e}">${e}</button>`).join('')}</div>`;
const DEFCATS=[['libros','📚','Libros'],['ropa','👗','Ropa'],['calzado','👟','Calzado'],['accesorios','👜','Accesorios y joyas'],['personajes','🧸','Personajes'],['comidas','🍽️','Comidas'],['postres','🍰','Postres'],['bebidas','☕','Bebidas'],['musica','🎵','Música'],['juegos','🎮','Juegos'],['regalos','🎁','Regalos que quiero'],['belleza','💄','Belleza y cuidado'],['arte','🎨','Arte y manualidades'],['plantas','🌱','Plantas'],['animales','🐾','Animales'],['hogar','🏠','Hogar y decoración'],['tecnologia','💻','Tecnología'],['deporte','🏃','Deporte'],['favoritas','💗','Cosas favoritas'],['metas','🌟','Metas y sueños']];
function seedLocal(){['y','e'].forEach(k=>{if(data.cats.some(c=>c.owner==k))return;DEFCATS.forEach(([s,e,n],i)=>data.cats.push({id:'d-'+k+'-'+s,name:n,emoji:e,parent:'',owner:k,ord:i}));});}
async function seedCats(){
 try{
  const cs=await D.collection('cats').get({source:'server'}),have=cs.docs.map(d=>d.data());
  for(const k of ['y','e']){
   const ref=D.doc('profiles/'+k),sn=await ref.get({source:'server'});
   if(sn.exists&&sn.data().seed)continue;
   const b=D.batch();
   DEFCATS.forEach(([s,e,n],i)=>{if(!have.some(c=>(c.owner||'')==k&&!c.parent&&String(c.name||'').trim().toLowerCase()==n.toLowerCase()))b.set(D.doc('cats/d-'+k+'-'+s),{name:n,emoji:e,parent:'',owner:k,ord:i})});
   b.set(ref,{seed:1},{merge:true});
   await b.commit();
  }
 }catch(e){}}
function listV(){
 if(!pf)return hd('Listas / Perfil')+`<div class="grid">${['y','e'].map(k=>{const n=data.cats.filter(c=>!c.parent&&(!c.owner||c.owner==k)).length;return `<button class="tile card" data-a="pf:${k}">${av(k,'lg')}<b>${esc(PF(k).name)}</b><span>${n} categoría(s)</span></button>`}).join('')}</div>`;
 if(col&&!cat)return gCol();
 const c=cat&&data.cats.find(x=>x.id==cat),mine=x=>!x.owner||x.owner==pf,subs=data.cats.filter(x=>mine(x)&&(x.parent||'')==(c?c.id:'')).sort((a,b)=>(a.ord??999)-(b.ord??999)),
 cnt=id=>data.items.filter(i=>i.cat==id).length+data.cats.filter(x=>x.parent==id).length,
 form=`<div class="card"><div class="row"><button class="x" data-a="zcpk:" aria-label="Elegir icono" style="font-size:1.5rem;line-height:1.2;border:1.5px solid var(--bd);border-radius:12px;padding:4px 12px;background:var(--sf)">${esc(cic)}</button><input id="cn" placeholder="${c?'Nueva subcategoría':'Nueva categoría'}" value="${esc(cname)}"><button class="pri" data-a="sc:">Crear</button></div>${cpick===1?iconPanel('zci'):''}</div>`;
 return hd(c?esc(((c.emoji||'')+' '+c.name).trim()):esc(PF(pf).name),1)+(c?'':profHead())+form+`<div class="grid">${subs.map(x=>`<button class="tile card" data-a="cat:${x.id}">${stks(x)}<i class="ic">${esc(x.emoji||'🗂️')}</i><b>${esc(x.name)}</b><span>${cnt(x.id)} elemento(s)</span></button>`).join('')}</div>`+(c?`<div class="row" style="margin-top:12px"><span class="mu">Icono</span><button class="x" data-a="zcpe:" aria-label="Cambiar icono" style="font-size:1.5rem;line-height:1.2;border:1.5px solid var(--bd);border-radius:12px;padding:4px 12px;background:var(--sf)">${esc(c.emoji||'🗂️')}</button></div>${cpick=='e'?iconPanel('zce'):''}`+itemsV(c.id)+`<p><button class="x" data-a="dec:cats" data-i="${c.id}">${IC.sticker} Stickers</button> <button class="x" data-a="dc:" data-o="🗑 Borrar categoría">🗑 Borrar categoría</button></p>`:'')}

/* ---- clics de esta sección ---- */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b||sm)return;
 const [a,v]=b.dataset.a.split(/:(.*)/s),i=b.dataset.i;if(a[0]!='z')return;
 if(a=='zme'){me=v;try{localStorage.setItem('nos-me',v)}catch(x){}render(1)}
 else if(a=='zmk'){mkOpen=1;render(1)}
 else if(a=='zmkx'){mkOpen=0;render(1)}
 else if(a=='znop'){}
 else if(a=='zkeat'){if(kmZzz())return;kmTray=kmTray?0:1;kmTrayUpd();if(kmTray&&!kmFdTip){kmFdTip=1;kmSay(kmT('Arrastra la comida hasta mi boca 😋')+' '+kmT('¡Mi comida favorita es: {x}! 💗').replace('{x}',kmFavName()),4800)}}
 else if(a=='zkf')kmFeed(v)
 else if(a=='zkhug')kmHug()
 else if(a=='zkba')kmBath()
 else if(a=='zksl')kmSleepNow()
 else if(a=='zkgr')kmGrabT()
 else if(a=='zkwk')kmWalkT()
 else if(a=='zsnd'){SND=!SND;try{localStorage.setItem('nos-snd',SND?'1':'0')}catch(e){}if(SND)sfx('pop');render(1)}
 else if(a=='zvib'){VIB=!VIB;try{localStorage.setItem('nos-vib',VIB?'1':'0')}catch(e){}if(VIB)vib(40);render(1)}
 else if(a=='zrj'){}
 else if(a=='zksay'){if(kmZzz())return;kmSay(kmFrase(),0);kmJump();kmHearts(2)}
 else if(a=='zkmt'){try{localStorage.setItem('nos-kmn-off',kmOn()?'1':'0')}catch(x){}render(1)}
 else if(a=='zkmv'){const x=document.getElementById('kmBubT');if(x)kmSpeak(x.textContent)}
 else if(a=='zkmvt'){const on=!kmVozOn();try{localStorage.setItem('nos-kmn-voz',on?'1':'0')}catch(x){}if(!on&&window.speechSynthesis)speechSynthesis.cancel();render(1);if(on)kmSpeak(kmLang()=='ru'?'Привет! Я Kerman, очень рад тебя видеть.':'你好！我是Kerman，很高兴见到你。',1)}
 else if(a=='zkml'){try{localStorage.setItem('nos-kmn-lang',v=='zh'||v=='ru'?v:'es')}catch(x){}render(1)}
 else if(a=='zkmo'){kmFrom='cfg';V='kerman';render(1)}
 else if(a=='zavd')avSave(avList().filter(x=>x.id!=v))
 else if(a=='zavx')avSave([])
 else if(a=='zuse')useCanje(v)
 else if(a=='zg'){fsInfo=0;openGame(v)}
 else if(a=='zfinfo')fishInfo(1)
 else if(a=='zfinfox')fishInfo(0)
 else if(a=='zm'){if(gm&&gm.setup)startMode(v)}
 else if(a=='zlv'){if(gm&&gm.setup){gm.lvSel=+v;saveLv(gm.g,gm.lvSel);render(1)}}
 else if(a=='zconv'){const r=$('#cv_r');convPts(r?r.value:0)}
 else if(a=='zc'){if(gm&&!gm.setup)gPlay(v)}
 else if(a=='zn')nextRps()
 else if(a=='zset')hangSet()
 else if(a=='zd')snDir(...({u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[v]||[0,0]))
 else if(a=='zk')hPower()
 else if(a=='zrps'){rpPv=v;render(1)}
 else if(a=='zrpg'){rpFil='';V='ropa';render(1)}
 else if(a=='zkshop'){V='ktienda';render(1)}
 else if(a=='zkt'){ktTab=v||'comida';render(1)}
 else if(a=='zkfb')kmFoodBuy(v)
 else if(a=='zkis'){ktPv=v.split(':');render(1)}
 else if(a=='zkib'){const p=v.split(':');kmItemBuy(p[0],p[1])}
 else if(a=='zace')accEquip(v)
 else if(a=='zacs'){accSel=v;render(1)}
 else if(a=='zacl'){const o=accAdj()[accSel]||(accAdj()[accSel]={});o.l=+v;accSv();render(1)}
 else if(a=='zacr'){delete accAdj()[accSel];accSv();render(1)}
 else if(a=='zgift'){const q=v.split(':');kmGift(q[0],q[1])}
 else if(a=='zbja'){kmBedAdj=kmBedAdj?0:1;render(1)}
 else if(a=='zcap'){const q=v.split(':'),o=bjGet();o.L=o.L||{};o.L[q[0]]=Math.max(0,Math.min(5,dcLv(q[0])+(+q[1])));try{localStorage.setItem('nos-bed',JSON.stringify(o))}catch(x){}render(1)}
 else if(a=='zbjr'){bjP={...BJ_D};try{localStorage.removeItem('nos-bed')}catch(x){}render(1)}
 else if(a=='zrpf'){rpFil=v||'';render(1)}
 else if(a=='zrpx'){rpPv=null;rpVi=null;ktPv=null;render(1)}
 else if(a=='zrpb')rpBuy(v)
 else if(a=='zrpv')rpOpenV()
 else if(a=='zrpn')rpNav(+v)
 else if(a=='zrpt'){rpTab=v=='acc'?'acc':'ropa';render(1)}
 else if(a=='zrvf'){rpVf=v||'';rpVi=rpList().length>1?1:0;rpDir=0;render(1)}
 else if(a=='zrpe')rpEquip(v)
 else if(a=='zagain'){if(gm)startMode(gm.mode)}
 else if(a=='zback'){try{localStorage.removeItem('nos-gm')}catch(x){}gm=null;V='games';render(1)}
 else if(a=='zcalc'){clcS.t='chem';V='calc';render(1)}
 else if(a=='zct'){clcS.t=v;render(1)}
 else if(a=='zk')qKey(v)
 else if(a=='zqbal'){qBal();qKeep()}
 else if(a=='zqconv'){qConv();qKeep()}
 else if(a=='zqsto'){qSto();qKeep()}
 else if(a=='zqdose'){qDose();qKeep()}
 else if(a=='zqdil'){qDil();qKeep()}
 else if(a=='zqpct'){qPct();qKeep()}
 else if(a=='znadd'){if(NT.rows.length<12){NT.rows.push({n:'',p:''});ntSave();render(1)}}
 else if(a=='znrm'){if(NT.rows.length>1){NT.rows.pop();ntSave();render(1)}}
 else if(a=='znclr'){NT.rows.forEach(r=>r.n='');ntSave();render(1)}
 else if(a=='zsur')gmSurrender()
 else if(a=='zkeep'){if(gm){gm.ask=0;gm.paused=0;render(1)}}
 else if(a=='zbye'){try{localStorage.removeItem('nos-gm')}catch(x){}gm=null;V='games';render(1)}
 else if(a=='zshop'){V='shop';render(1)}
 else if(a=='zbuy')buy(v)
 else if(a=='zrl'){rl={src:'custom',sel:null,rot:0,spin:0,winner:null,opts:loadOpts()};V='roulette';render(1)}
 else if(a=='zra'){if(!rl||rl.spin)return;const t=val('rl_i');if(!t)return;rl.opts.push({id:U(),name:t});rl.winner=null;saveOpts();render(1);const f=$('#rl_i');if(f)f.focus()}
 else if(a=='zrd'){if(!rl||rl.spin)return;rl.opts=rl.opts.filter(x=>x.id!=i);rl.winner=null;saveOpts();render(1)}
 else if(a=='zrq'){if(!rl||rl.spin)return;rl.opts=rl.opts.filter(x=>x.id!=i);rl.winner=null;saveOpts();render(1)}
 else if(a=='zrc'){if(!rl||rl.spin)return;sure(b,()=>{rl.opts=[];rl.winner=null;saveOpts();render(1)})}
 else if(a=='zcol'){col=true;render(1)}
 else if(a=='zcv')cardOpen(v)
 else if(a=='zcpk'){cname=val('cn');cpick=cpick===1?0:1;render(1)}
 else if(a=='zci'){cname=val('cn')||cname;cic=v;cpick=0;render(1)}
 else if(a=='zcpe'){cpick=cpick=='e'?0:'e';render(1)}
 else if(a=='zce'){cpick=0;if(cat)upd('cats',cat,{emoji:v});else render(1)}
});
document.addEventListener('keydown',e=>{if(e.key!='Enter')return;if(e.target.id=='rl_i'){const b=document.querySelector('[data-a="zra:"]');if(b)b.click()}if(e.target.id=='hw')hangSet()});

const HV=['home','search','projects','lists','places','cal','soon','cfg','cartas','memories','games','shop','ropa','ktienda','kerman','calc'];
const hv=h=>HV.includes(h)?h:h=='spot'&&sid?'spot':h=='game'&&gm?'game':h=='roulette'&&rl?'roulette':h=='secret'&&sid2?'secret':'home';
let hsk=0;const syncHash=()=>{const h=V=='home'?'':V;if(location.hash.slice(1)!==h){hsk=1;location.hash=h}};
addEventListener('hashchange',()=>{if(hsk){hsk=0;return}if(V=='game'&&gm&&hv(location.hash.slice(1))!='game'&&gmBusy()){if(!gm.ask){gm.ask=1;gm.paused=1}render(1);return}V=hv(location.hash.slice(1));if(V!='lists'){cat=null;pf=null}ed=null;ev=null;frame=null;md=null;sm=null;if(V!='vault')vt=null;render(1)});

