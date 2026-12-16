/* Imágenes: cada foto se guarda en su propio documento (colección "imgs") y el resto de los datos solo lleva una referencia "ref:ID". Se descargan una vez y quedan en el caché del teléfono. */
const IMGK=['img','menuImg','photo','src'],imc={},idOf=new Map(),raw={},busy={};let rht=0;
const setImg=(id,u)=>{imc[id]=u;idOf.set(u,id)};
function hyd(o){const r={...o};for(const k of IMGK){const v=r[k];if(typeof v=='string'&&v.startsWith('ref:')){const id=v.slice(4);r[k]=imc[id]||'';if(!imc[id])loadImg(id)}}return r}
async function loadImg(id){if(imc[id]||busy[id])return;busy[id]=1;let d=null;
 try{d=await D.doc('imgs/'+id).get({source:'cache'})}catch(e){}
 if(!d||!d.exists){try{d=await D.doc('imgs/'+id).get()}catch(e){busy[id]=0;return}}
 if(d.exists&&d.data().d){setImg(id,d.data().d);clearTimeout(rht);rht=setTimeout(()=>{for(const n in raw)data[n]=raw[n].map(hyd);render()},80)}}
async function pack(o){const r={...o};for(const k of IMGK){const v=r[k];if(typeof v=='string'&&v.startsWith('data:image/')){let id=idOf.get(v);if(!id){const ref=await D.collection('imgs').add({d:v});id=ref.id;setImg(id,v)}r[k]='ref:'+id}}return r}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const FBC={apiKey:"AIzaSyCWlMSeGcT3PHzmVFv7ltcOF3VV5lUOuKg",authDomain:"nuestro-rincon-7ffcc.firebaseapp.com",projectId:"nuestro-rincon-7ffcc",storageBucket:"nuestro-rincon-7ffcc.firebasestorage.app",messagingSenderId:"736123380069",appId:"1:736123380069:web:2e36c76d45ffcec187818c"};
function startDB(){if(started)return;started=1;['cats','items','projects','soon','stickers','placed','profiles','spots','secrets','events','memories','letters'].forEach(n=>D.collection(n).onSnapshot(s=>{raw[n]=s.docs.map(d=>({id:d.id,...d.data()}));data[n]=raw[n].map(hyd);render();if(n=='profiles')syncCartas()},e=>toast('Sin acceso a '+n+' ('+(e.code||'error')+')')))}
/* ===== Cartas con paloma mensajera ===== */
const CT_VEL=65,      // km/h promedio de una paloma sin viento ni lluvia
      CT_MIN=5;       // minutos mínimos de vuelo, aunque estén juntos
let ctD={title:'',body:''},ctOv=null,ctT=0,ctMapObj=null,ctSeen={},ctPrev=null,ctWv={};
try{ctD=JSON.parse(localStorage.getItem('nos-carta'))||ctD}catch(e){}
const ctKm=(a,b)=>{const r=Math.PI/180,h=Math.sin((b.lat-a.lat)*r/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((b.lon-a.lon)*r/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(h)))};
/* clima de la ruta (punto medio), hora a hora */
const ctWx=(a,b)=>fetch(`https://api.open-meteo.com/v1/forecast?latitude=${(a.lat+b.lat)/2}&longitude=${(a.lon+b.lon)/2}&hourly=precipitation,wind_speed_10m,wind_direction_10m,is_day&timeformat=unixtime&forecast_days=16`,{signal:AbortSignal.timeout(8000)}).then(r=>r.json()).then(j=>j.hourly).catch(()=>null);
/* plan de vuelo: de noche descansa; la lluvia y el viento en contra la frenan */
function ctPlanFly(a,b,km,wx,start){
 const rad=Math.PI/180,dl=(b.lon-a.lon)*rad,rumbo=Math.atan2(Math.sin(dl)*Math.cos(b.lat*rad),Math.cos(a.lat*rad)*Math.sin(b.lat*rad)-Math.sin(a.lat*rad)*Math.cos(b.lat*rad)*Math.cos(dl));
 const need=Math.max(km,CT_VEL*CT_MIN/60),plan=[];let t=start,hecho=0;
 for(let n=0;n<2000&&hecho<need;n++){
  const fin=(Math.floor(t/36e5)+1)*36e5,i=wx?wx.time.findIndex(x=>x*1000+36e5>t):-1,h=new Date(t).getHours();
  let v=CT_VEL,st='Volando con buen tiempo';
  if(i>=0?!wx.is_day[i]:(h<7||h>=20)){v=0;st='Descansando porque es de noche'}
  else if(i>=0){const cola=-wx.wind_speed_10m[i]*Math.cos(wx.wind_direction_10m[i]*rad-rumbo),ll=wx.precipitation[i];
   v+=cola*.6;if(cola<-12)st='Volando contra el viento';if(cola>12)st='Volando con viento a favor';
   if(ll>=4){v*=.45;st='Volando lento bajo lluvia fuerte'}else if(ll>=.3){v*=.7;st='Volando bajo la lluvia'}
   v=Math.max(20,Math.min(100,v))}
  plan.push({t,p:hecho/need,s:st});
  const paso=v*(fin-t)/36e5;
  if(v&&hecho+paso>=need){t+=(need-hecho)/v*36e5;hecho=need}else{hecho+=paso;t=fin}
 }
 plan.push({t,p:1,s:'Llegó'});return plan;
}
const ctWait=l=>Date.now()<(l.plan?l.plan[0].t:l.sent);
const ctLoc=t=>new Date(t-new Date(t).getTimezoneOffset()*6e4).toISOString().slice(0,16);
const ctAt=v=>{const t=new Date(v).getTime();return t>Date.now()+6e4&&t<=Date.now()+14*864e5?t:0};
const ctSeg=l=>{const P=l.plan;let i=0;while(i<P.length-2&&Date.now()>=P[i+1].t)i++;return i};
const ctTxt=ms=>{let s=Math.max(0,Math.ceil(ms/1000));const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);return (d?d+' d ':'')+(h?h+' h ':'')+(m?m+' min ':'')+(d?'':s%60+' s')};
const ctFecha=t=>new Date(t).toLocaleDateString('es-CL',{day:'numeric',month:'long',year:'numeric'});
const ctHora=t=>new Date(t).toLocaleString('es-CL',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const ctProg=l=>{const n=Date.now();if(n>=l.arrive)return 1;if(!l.plan)return Math.max(0,(n-l.sent)/(l.arrive-l.sent));const i=ctSeg(l),A=l.plan[i],B=l.plan[i+1];return A.p+(B.p-A.p)*Math.min(1,Math.max(0,(n-A.t)/(B.t-A.t)))};
const ctMine=()=>(data.letters||[]).filter(l=>(l.from==me||l.to==me)&&!(l.to==me&&l.from!=me&&ctWait(l))).sort((a,b)=>b.sent-a.sent);
const ctNew=()=>me?ctMine().filter(l=>l.to==me&&!l.read&&ctProg(l)>=1).length:0;
const CT_P={mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
 open:'<path d="M3 10v9a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-9l-9-6z"/><path d="m3 10 9 6 9-6"/>',
 bird:'<path d="M16 7a3 3 0 0 0-6 0v2C7 9 4 8 2 6c0 6 3 9 7 10l-3 4 7-3c4 0 6-3 6-7V9l3-2h-3z"/>',
 pen:'<path d="M20 4C11 4 7 10 6 18l-2 3M6 18c8 0 12-5 14-14M9 13h6"/>',
 pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 world:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'};
const ctS=n=>`<svg class="ct-s" viewBox="0 0 24 24" aria-hidden="true">${CT_P[n]}</svg>`,ctIc=n=>`<i class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${CT_P[n]}</svg></i>`;
const CT_RULO='<svg class="ct-rulo" viewBox="0 0 170 22" aria-hidden="true"><path d="M8 11c20-10 40 8 62 0M162 11c-20-10-40 8-62 0M70 11c8-3 5-10 0-6M100 11c-8-3-5-10 0-6M85 17c-9-5-7-13 0-7 7-6 9 2 0 7z"/></svg>';
const CT_SELLO={navidad:'<path d="M12 2v20M3 7l18 10M21 7 3 17"/>',noche:'<path d="m12 3 2.6 6 6.4.5-4.9 4.2 1.5 6.3-5.600-3.400-5.600 3.400 1.500-6.300L3 9.500 9.400 9z"/>',x:'<path d="M12 20C4 14 3 10 4.5 7.500S10 5 12 8.500C14 5 18 5 19.500 7.500S20 14 12 20z"/>'};
const ctEntry=()=>{const n=ctNew();return `<button class="card ct-box" data-a="go:cartas">${ctIc('mail')}<span><b>Cartas</b><span class="mu">${n?(n==1?'Te llegó una carta sin abrir':'Te llegaron '+n+' cartas sin abrir'):'Escríbanse y envíenlas con la paloma mensajera'}</span></span></button>`};
function cartasV(){
 const top=`<div class="top"><button class="bk" data-a="go:memories" aria-label="Volver">${IC.back}</button><h1>Cartas</h1></div>`;
 if(!me)return top+meSel();
 const loc=prof(me).loc,ol=prof(oth()).loc;
 const row=l=>{const p=ctProg(l),mio=l.from==me,ok=p>=1;
  return `<button class="card ct-box" data-c="open" data-i="${esc(l.id)}">${ok?`<i class="ct-me ct-s-${ctSt(l.style)}${mio||l.read?' ct-me-o':''}" aria-hidden="true">${!mio&&!l.read?'<u></u>':''}</i>`:ctIc('bird')}<span><strong>${ok||mio?esc(l.sub||l.title||'Sin título'):'Una carta viene en camino'}</strong><div class="mu">${mio?'Para '+esc(pname(l.to)):'De '+esc(pname(l.from))}, ${ctFecha(l.sent)}</div><div class="mu" ${ok?'':ctWait(l)?`data-go="${l.sent}"`:`data-eta="${l.arrive}" data-id="${esc(l.id)}"`}>${ok?(mio?(l.read?'Ya la abrió':'Entregada, aún sin abrir'):(l.read?'Leída':'¡Llegó! Tócala para abrirla')):ctWait(l)?'Programada: sale el '+ctHora(l.sent)+' y llega el '+ctHora(l.arrive):'Llega en '+ctTxt(l.arrive-Date.now())+', el '+ctHora(l.arrive)}</div></span></button>`};
 const L=ctMine();
 return top+`<div class="card" style="text-align:center"><div class="ct-mini"><i class="ct-c"></i></div><button class="pri" data-c="write">${ctS('pen')}Escribir una carta a ${esc(pname(oth()))}</button><p class="mu">${loc?'Tu ubicación se guardó el '+ctHora(loc.t):'Falta guardar tu ubicación para que la paloma sepa dónde encontrarte.'}<br>${ol?esc(pname(oth()))+' la actualizó el '+ctHora(ol.t):esc(pname(oth()))+' todavía no guarda su ubicación.'}</p><button class="chip" data-c="loc">${ctS('pin')}Actualizar mi ubicación</button></div>`+(L.length?L.map(row).join(''):'<p class="mu" style="margin-top:12px">El buzón está vacío. La primera carta puede ser tuya.</p>');
}
function ctGeo(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no();navigator.geolocation.getCurrentPosition(p=>{const loc={lat:+p.coords.latitude.toFixed(2),lon:+p.coords.longitude.toFixed(2),t:Date.now()};
 if(D)D.doc('profiles/'+me).set({loc},{merge:true}).catch(er);locP(me,{loc});ok(loc)},no,{timeout:15000,maximumAge:60000})})}
const ctNoGeo=()=>toast('No pude leer tu ubicación. Permítela en el navegador y vuelve a intentar');
function ctClose(k){if(ctMapObj){ctMapObj.remove();ctMapObj=null}clearInterval(ctT);ctT=0;if(ctOv){ctOv.remove();ctOv=null}if(!k&&ctPrev){try{ctPrev.focus()}catch(e){}ctPrev=null}}
function ctShow(h){const pv=ctOv?ctPrev:document.activeElement;ctClose(1);ctPrev=pv;ctOv=document.createElement('div');ctOv.className='ct-ov';ctOv.setAttribute('role','dialog');ctOv.setAttribute('aria-modal','true');ctOv.setAttribute('aria-label','Carta');ctOv.tabIndex=-1;ctOv.innerHTML='<div class="ct-in">'+h+'</div>';document.body.appendChild(ctOv);ctOv.focus({preventScroll:true})}
const ctX='<button data-c="close">Cerrar</button>';
const CT_ST={perg:'Pergamino',rosa:'Rosa',cielo:'Celeste',lavanda:'Lavanda',noche:'Noche estrellada',navidad:'Navidad'};
const ctSt=k=>CT_ST[k]?k:'perg';
function ctStyle(k){ctD.style=ctSt(k);try{localStorage.setItem('nos-carta',JSON.stringify(ctD))}catch(e){}
 ctOv.querySelector('.ct-paper').className='ct-paper ct-s-'+ctD.style;ctOv.querySelectorAll('.ct-pick button').forEach(b=>{const on=b.dataset.i==ctD.style;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
const CT_FN={par:['Elegante',"'Parisienne'"],dan:['Suave',"'Dancing Script'"],cav:['A mano',"'Caveat'"],lor:['Clásica',"'Lora'"]};
const ctFnt=k=>CT_FN[k]?k:'par';
const ctRich=t=>esc(t).replace(/\*\*([\s\S]+?)\*\*/g,'<strong>$1</strong>');
const ctSaveD=()=>{try{localStorage.setItem('nos-carta',JSON.stringify(ctD))}catch(e){}};
function ctFont(k){ctD.font=ctFnt(k);ctSaveD();if(!ctOv)return;const p=ctOv.querySelector('.ct-paper');if(p)p.className=p.className.replace(/ct-f-\w+/,'ct-f-'+ctD.font);ctOv.querySelectorAll('[data-c="font"]').forEach(x=>{const on=x.dataset.i==ctD.font;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});ctGrow()}
function ctBold(){const t=ctOv&&ctOv.querySelector('#ct_b');if(!t)return;let a=t.selectionStart,b=t.selectionEnd,v=t.value;
 if(a==b){t.value=v.slice(0,a)+'****'+v.slice(b);a=b=a+2}
 else if(v.slice(a-2,a)=='**'&&v.slice(b,b+2)=='**'){t.value=v.slice(0,a-2)+v.slice(a,b)+v.slice(b+2);a-=2;b-=2}
 else{t.value=v.slice(0,a)+'**'+v.slice(a,b)+'**'+v.slice(b);a+=2;b+=2}
 ctD.body=t.value;ctSaveD();t.focus();t.setSelectionRange(a,b);ctGrow()}
function ctWrite(){ctShow(`<div class="ct-pick">${Object.entries(CT_ST).map(([k,n])=>`<button class="${ctSt(ctD.style)==k?'on':''}" aria-pressed="${ctSt(ctD.style)==k}" style="--c:${{perg:'#f1e2bd',rosa:'#f6c1cd',cielo:'#bfe0ef',lavanda:'#cdbbe8',noche:'#17213f',navidad:'#b4202c'}[k]}" data-c="style" data-i="${k}">${n}</button>`).join('')}</div><div class="ct-tools" role="group" aria-label="Tipo de letra">${Object.entries(CT_FN).map(([k,v])=>`<button type="button" class="${ctFnt(ctD.font)==k?'on':''}" aria-pressed="${ctFnt(ctD.font)==k}" style="font-family:${v[1]},cursive" data-c="font" data-i="${k}">${v[0]}</button>`).join('')}<button type="button" class="ct-b" data-c="bold" aria-label="Negrita"><b>B</b></button></div><div class="ct-hint">Selecciona texto y toca <b>B</b> para ponerlo en negrita</div><div class="ct-paper ct-s-${ctSt(ctD.style)} ct-f-${ctFnt(ctD.font)}"><div class="ct-date">${ctFecha(Date.now())}</div><input id="ct_t" aria-label="Saludo: cómo empieza tu carta" maxlength="60" placeholder="Para ${esc(pname(oth()))}," value="${esc(ctD.title)}">${CT_RULO}<textarea id="ct_b" aria-label="Escribe tu carta" maxlength="4000" placeholder="Mi amor, hoy quería contarte…">${esc(ctD.body)}</textarea><div class="ct-sign">Con amor, ${esc(pname(me))}</div>${ctD.ps==null?'<button type="button" class="chip ct-addps" data-c="ps">+ Agregar P.D.</button>':'<div class="ct-psw"><textarea id="ct_p" class="ct-psb" aria-label="P.D." maxlength="600" rows="2" placeholder="P.D. …">'+esc(ctD.ps)+'</textarea><button type="button" class="chip" data-c="nops">Quitar P.D.</button></div>'}</div><div class="ct-btns">${ctX}<button class="pri" data-c="seal">Sellar la carta</button></div>`);ctGrow()}
const ctGrow=()=>{if(!ctOv)return;const y=ctOv.scrollTop;ctOv.querySelectorAll('#ct_b,#ct_p').forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'});ctOv.scrollTop=y};
document.addEventListener('input',e=>{const K={ct_t:'title',ct_b:'body',ct_p:'ps',ct_sub:'sub'}[e.target.id];if(!K)return;ctGrow();ctD[K]=e.target.value;e.target.classList.remove('bad');try{localStorage.setItem('nos-carta',JSON.stringify(ctD))}catch(x){}});
const ctEnv=(txt,btns,st,sp)=>ctShow(`<div class="ct-env ct-s-${ctSt(st)}"><div class="ct-flap"></div><div class="ct-seal"><svg viewBox="0 0 24 24">${CT_SELLO[st]||CT_SELLO.x}</svg></div>${window.esStamp?esStamp(sp,'env'):''}</div><p>${txt}</p><div class="ct-btns">${btns}</div>`);
let ctPlan=null;
function ctEta(){const e=ctOv&&ctOv.querySelector('#ct_eta');if(!e||!ctPlan)return;const{from,to,km,wx,at,later}=ctPlan;if(later&&!at){e.textContent='Elige una fecha y hora que aún no pasen (hasta 14 días).';return}const go=later?at:Date.now(),pl=ctPlanFly(from,to,km,wx,go),fin=pl[pl.length-1].t;e.textContent=later?`Saldrá el ${ctHora(go)} y llegará el ${ctHora(fin)}.`:`Saldrá ahora y llegará el ${ctHora(fin)}, en ${ctTxt(fin-Date.now()).replace(/(min) \d+ s$/,'$1')}.`}
document.addEventListener('input',e=>{if(e.target.id!='ct_dt'||!ctPlan)return;ctPlan.at=ctAt(e.target.value);ctEta()});
async function ctSeal(){
 if(!ctD.body.trim())return toast('La carta está en blanco. Escribe algo primero');
 const to=prof(oth()).loc;if(!to)return toast(pname(oth())+' debe entrar a Cartas y guardar su ubicación primero');
 let from;try{from=await ctGeo()}catch(e){return ctNoGeo()}
 const km=ctKm(from,to),wx=await ctWx(from,to),pl=ctPlanFly(from,to,km,wx,Date.now()),fin=pl[pl.length-1].t;ctPlan={from,to,km,wx};
 ctShow(`<div class="ct-env ct-s-${ctSt(ctD.style)}"><div class="ct-flap"></div><div class="ct-seal"><svg viewBox="0 0 24 24">${CT_SELLO[ctD.style]||CT_SELLO.x}</svg></div><span id="es_env">${window.esStamp?esStamp(ctD.stamp,'env'):''}</span></div><div class="ct-to">Para ${esc(pname(oth()))}</div><div class="ct-panel"><label for="ct_sub">Título de la carta</label><input id="ct_sub" maxlength="60" autocomplete="off" placeholder="Ej: Para cuando me extrañes" value="${esc(ctD.sub||'')}">${window.esPicker?esPicker():''}<div class="ct-sch"><button type="button" class="on" aria-pressed="true" data-c="when" data-i="now">Enviar ahora</button><button type="button" aria-pressed="false" data-c="when" data-i="later">Programar</button></div><div id="ct_sch" hidden><label for="ct_dt">Fecha y hora de salida</label><input type="datetime-local" id="ct_dt" min="${ctLoc(Date.now()+3e5)}" max="${ctLoc(Date.now()+13*864e5)}"></div><div class="ct-km">📍 Los separan ${Math.round(km)} km${wx?'':' · no pude consultar el clima'}</div><div id="ct_eta" aria-live="polite"></div><div class="ct-btns"><button data-c="write">Seguir escribiendo</button><button class="pri" id="ct_go" data-c="send">${ctS('bird')}Soltar la paloma</button></div></div>`);ctEta();
}
async function ctResched(l){const a=l.a,b=l.b;if(!a||!b)return toast('No puedo recalcular esta carta');
 const km=ctKm(a,b),wx=await ctWx(a,b);ctPlan={from:a,to:b,km,wx,at:l.sent,later:1,rid:l.id};
 ctShow(`<h2>Cambiar la hora de salida</h2><div class="ct-panel"><label for="ct_dt">Fecha y hora de salida</label><input type="datetime-local" id="ct_dt" value="${ctLoc(l.sent)}" min="${ctLoc(Date.now()+3e5)}" max="${ctLoc(Date.now()+13*864e5)}"><div id="ct_eta" aria-live="polite"></div><div class="ct-btns"><button data-c="rback" data-i="${esc(l.id)}">Volver</button><button data-c="rnow" data-i="${esc(l.id)}">Soltar ahora</button><button class="pri" data-c="rsave" data-i="${esc(l.id)}">Guardar</button></div></div>`);ctEta()}
function ctResave(l,now){if(!ctPlan||ctPlan.rid!=l.id)return;if(!now&&!ctPlan.at)return toast('Elige una fecha y hora que aún no pasen');
 const at=now?Date.now():Math.max(ctPlan.at,Date.now()),pl=ctPlanFly(ctPlan.from,ctPlan.to,ctPlan.km,ctPlan.wx,at),o={sent:at,arrive:pl[pl.length-1].t,plan:pl};ctPlan=null;upd('letters',l.id,o);
 ctEnv(now?`La paloma salió. Llegará el ${ctHora(o.arrive)}.`:`Hora cambiada. La paloma saldrá el ${ctHora(at)} y llegará el ${ctHora(o.arrive)}.`,ctX,l.style,l.stamp);toast(now?'La paloma salió volando':'Hora actualizada')}
function ctSend(){if(!ctPlan)return;const sb=(ctD.sub||'').trim();if(!sb){const i=ctOv&&ctOv.querySelector('#ct_sub');if(i){i.classList.add('bad');i.focus()}return toast('Ponle un título a tu carta')}if(ctPlan.later&&!ctPlan.at)return toast('Elige una fecha y hora que aún no pasen');const now=Date.now(),{from,to,km,wx}=ctPlan,at=ctPlan.later?Math.max(ctPlan.at,now):now,plan=ctPlanFly(from,to,km,wx,at),sch=at>now+6e4;ctPlan=null;
 const l={style:ctSt(ctD.style),from:me,to:oth(),title:ctD.title.trim(),sub:sb,body:ctD.body.trim(),ps:(ctD.ps||'').trim(),font:ctFnt(ctD.font),stamp:(typeof esHas=='function'&&esHas(me,ctD.stamp))?ctD.stamp:'',sent:at,arrive:plan[plan.length-1].t,plan,a:{lat:from.lat,lon:from.lon},b:{lat:to.lat,lon:to.lon},read:false};
 put('letters',l);ctD={title:'',body:''};try{localStorage.removeItem('nos-carta')}catch(e){}
 if(sch){ctEnv(`Carta programada. La paloma saldrá el ${ctHora(at)} y llegará el ${ctHora(l.arrive)}.`,ctX,l.style,l.stamp);toast('Carta programada')}else{ctTrack(l);toast('La paloma salió volando')}
}
let ctLf=null;
const ctLeaflet=()=>window.L?Promise.resolve():ctLf||(ctLf=new Promise((ok,no)=>{const c=document.createElement('link');c.rel='stylesheet';c.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';document.head.appendChild(c);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';s.onload=ok;s.onerror=()=>{ctLf=null;no()};document.head.appendChild(s)}));
let ctFlat=0,ctML=null;
const ctLibre=()=>window.maplibregl?Promise.resolve():ctML||(ctML=new Promise((ok,no)=>{const u='https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.0/dist/maplibre-gl',c=document.createElement('link');c.rel='stylesheet';c.href=u+'.css';document.head.appendChild(c);const s=document.createElement('script');s.src=u+'.js';s.onload=ok;s.onerror=()=>{ctML=null;no()};document.head.appendChild(s)}));
/* mundo 3D: globo, montañas con relieve y la cámara siguiendo a la paloma */
function ct3d(box,l){
 const A=[l.a.lon,l.a.lat],B=[l.b.lon,l.b.lat],at=p=>[A[0]+(B[0]-A[0])*p,A[1]+(B[1]-A[1])*p],km=ctKm(l.a,l.b),
 zoom=Math.max(3,Math.min(12,Math.log2(20000/Math.max(km,1))+1.6)),
 rumbo=Math.atan2((B[0]-A[0])*Math.cos(A[1]*Math.PI/180),B[1]-A[1])*180/Math.PI,
 cam={zoom,pitch:62,bearing:rumbo+90}, /* así avanza hacia la izquierda, hacia donde mira */
 st='https://tiles.stadiamaps.com/tiles/',linea=c=>({type:'Feature',geometry:{type:'LineString',coordinates:c}}),
 raster=(u,z)=>({type:'raster',tiles:[u],tileSize:256,maxzoom:z});
 const m=ctMapObj=new maplibregl.Map({container:box.querySelector('#ctMap'),center:at(.5),zoom:1.2,maxPitch:70,attributionControl:{compact:true},
  style:{version:8,projection:{type:'globe'},
   sky:{'sky-color':'#a9d3f0','horizon-color':'#fbe3cf','fog-color':'#f6ead8','atmosphere-blend':['interpolate',['linear'],['zoom'],0,1,6,.6,9,0]},
   sources:{base:{...raster(st+'stamen_watercolor/{z}/{x}/{y}.jpg',16),attribution:'© Stadia Maps © Stamen Design © OpenStreetMap'},
    nom:raster(st+'stamen_terrain_labels/{z}/{x}/{y}.png',16),
    alto:{type:'raster-dem',tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],encoding:'terrarium',tileSize:256,maxzoom:13},
    ruta:{type:'geojson',data:linea([A,B])},hecho:{type:'geojson',data:linea([A,at(ctProg(l))])}},
   terrain:{source:'alto',exaggeration:1.6},
   layers:[{id:'base',type:'raster',source:'base'},{id:'nom',type:'raster',source:'nom'},
    {id:'ruta',type:'line',source:'ruta',paint:{'line-color':'#7c1220','line-width':2,'line-dasharray':[2,3]}},
    {id:'hecho',type:'line',source:'hecho',paint:{'line-color':'#c2404a','line-width':5}}]}});
 let fallo=0,sigue=0;
 m.on('error',e=>{if(fallo||e.sourceId!='base')return;fallo=1;m.removeLayer('nom');
  m.getSource('base').setTiles(['https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}']);
  m.setPaintProperty('base','raster-saturation',.35);m.setPaintProperty('base','raster-hue-rotate',-12);m.setPaintProperty('base','raster-contrast',-.12)});
 [[A,l.from],[B,l.to]].forEach(([pt,k])=>{const e=document.createElement('div');e.className='ct-pin';e.textContent=pname(k);new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(pt).addTo(m)});
 const el=document.createElement('div');el.innerHTML='<div class="ct-sombra"></div><div class="ct-bird ct-vuela"><i class="ct-a"></i><i class="ct-b"></i><i class="ct-c"></i></div>';
 const bird=new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat(at(ctProg(l))).addTo(m);
 const seguir=()=>{if(ctMapObj!==m)return;m.flyTo({...cam,center:at(ctProg(l)),duration:4000});m.once('moveend',()=>sigue=1)};
 setTimeout(seguir,1500);
 m.on('dragstart',()=>sigue=0);
 const v=box.querySelector('[data-v]');
 v.onclick=()=>{if(sigue){sigue=0;m.flyTo({center:at(.5),zoom:1.5,pitch:0,bearing:0,duration:2500})}else seguir()};
 return(p,rest)=>{bird.setLngLat(at(p));el.querySelector('.ct-bird').classList.toggle('ct-rest',rest);
  const h=m.getSource('hecho');if(h)h.setData(linea([A,at(p)]));
  if(sigue)m.easeTo({center:at(p),duration:1000,easing:t=>t})};
}
function ctTrack(l){
 ctShow(`<h2>${ctS('bird')}${l.from==me?(ctWait(l)?'Tu paloma espera la hora de salida':'Tu paloma va en camino'):'Una paloma viene hacia ti'}</h2><div id="ctMap"></div><div class="ct-bar"><i id="ctBar"></i></div><p id="ctInfo"></p><div class="ct-btns">${ctFlat?'':'<button data-v>'+ctS('world')+'Ver el mundo / seguirla</button>'}${l.from==me&&ctWait(l)?`<button data-c="resched" data-i="${esc(l.id)}">Cambiar hora</button><button data-c="del" data-i="${esc(l.id)}" data-o="Cancelar envío">Cancelar envío</button>`:''}<button data-c="dim" data-i="${esc(l.id)}">${ctFlat?'Ver en 3D':'Ver mapa plano'}</button>${ctX}</div>`);
 ctOv.track=l;
 const box=ctOv,A=[l.a.lat,l.a.lon],B=[l.b.lat,l.b.lon],total=ctKm(l.a,l.b);
 const at=p=>[A[0]+(B[0]-A[0])*p,A[1]+(B[1]-A[1])*p];
 let bird=null,flown=null,g=null;
 const tick=()=>{const p=ctProg(l);box.querySelector('#ctBar').style.width=p*100+'%';
  box.querySelector('#ctInfo').innerHTML=ctWait(l)?`Esperando la hora de salida: ${ctHora(l.sent)}.<br>Llegará el ${ctHora(l.arrive)}.`:p<1?`Lleva ${(total*p).toFixed(1)} km y le faltan ${(total*(1-p)).toFixed(1)} km (${Math.floor(p*100)}%).<br>${l.plan?l.plan[ctSeg(l)].s+'.<br>':''}Llega en ${ctTxt(l.arrive-Date.now())}, el ${ctHora(l.arrive)}.`:'¡La paloma llegó con la carta!';
  if(g)g(p,p>=1||ctWait(l)||(!!l.plan&&l.plan[ctSeg(l)].s[0]=='D'));
  if(bird){bird.getElement().firstChild.classList.toggle('ct-rest',p>=1||ctWait(l)||(!!l.plan&&l.plan[ctSeg(l)].s[0]=='D'));bird.setLatLng(at(p));flown.setLatLngs([A,at(p)])}
  if(p>=1&&l.to==me){const x=(data.letters||[]).find(y=>y.id==l.id);if(x)ctEnv('Te llegó una carta de '+esc(pname(x.from)),ctX+`<button class="pri" data-c="break" data-i="${esc(x.id)}">Romper el sello</button>`,x.style,x.stamp)}};
 tick();ctT=setInterval(tick,1000);
 const plano=()=>ctLeaflet().then(()=>{if(ctOv!==box)return;
  ctMapObj=L.map(box.querySelector('#ctMap'));
  /* acuarela de Stamen (necesita registrar el dominio en Stadia); si no carga, mapa de Esri con filtro */
  const m=ctMapObj,st='https://tiles.stadiamaps.com/tiles/',op={maxNativeZoom:16,attribution:'© Stadia Maps © Stamen Design © OpenStreetMap'};
  const wc=L.tileLayer(st+'stamen_watercolor/{z}/{x}/{y}.jpg',op).addTo(m),nom=L.tileLayer(st+'stamen_terrain_labels/{z}/{x}/{y}.png',op).addTo(m);
  wc.once('tileerror',()=>{if(ctMapObj!==m)return;m.removeLayer(wc);m.removeLayer(nom);L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{attribution:'Mapa © Esri',className:'ct-tiles'}).addTo(m)});
  ctMapObj.fitBounds([A,B],{padding:[40,40],maxZoom:13});
  L.polyline([A,B],{color:'#7c1220',dashArray:'6 8'}).addTo(ctMapObj);
  flown=L.polyline([A,A],{color:'#c2404a',weight:5}).addTo(ctMapObj);
  [[A,l.from],[B,l.to]].forEach(([pt,k])=>L.circleMarker(pt,{radius:7,color:'#7c1220',fillOpacity:1}).addTo(ctMapObj).bindTooltip(esc(pname(k)),{permanent:true,direction:'top'}));
  bird=L.marker(at(ctProg(l)),{icon:L.divIcon({html:`<div class="ct-bird${l.b.lon>l.a.lon?' ct-east':''}"><i class="ct-a"></i><i class="ct-b"></i><i class="ct-c"></i></div>`,className:'',iconSize:[96,81]})}).addTo(ctMapObj);
 }).catch(()=>{const m=box.querySelector('#ctMap');if(m)m.style.display='none'});
 if(ctFlat)return plano();
 box.querySelector('#ctMap').className='ct-3d';
 ctLibre().then(()=>{if(ctOv===box)g=ct3d(box,l)}).catch(()=>{if(ctOv!==box)return;
  if(ctMapObj){ctMapObj.remove();ctMapObj=null}box.querySelector('#ctMap').className='';box.querySelectorAll('[data-v],[data-c="dim"]').forEach(b=>b.remove());plano()});
}
function ctRead(l,rise){
 if(l.to==me&&!l.read){upd('letters',l.id,{read:true});l.read=true}
 if(window.esCollect)esCollect(l);
 ctShow(`${l.sub?`<h2 class="ct-subh">${esc(l.sub)}</h2>`:''}<div class="ct-paper ct-s-${ctSt(l.style)} ct-f-${ctFnt(l.font)}${rise?' ct-rise':''}">${window.esStamp?esStamp(l.stamp,'paper'):''}<div class="ct-date">${ctFecha(l.sent)}</div><div class="ct-title">${esc(l.title)}</div>${CT_RULO}<div class="ct-body">${ctRich(l.body)}</div><div class="ct-sign">Con amor, ${esc(pname(l.from))}</div>${l.ps?`<div class="ct-ps"><b>P.D.</b> ${esc(l.ps)}</div>`:''}</div><div class="ct-btns">${ctX}<button data-c="del" data-i="${esc(l.id)}" data-o="Borrar">Borrar</button></div>`);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b){if(e.target.closest('[data-a]'))ctClose();return}
 const c=b.dataset.c,l=(data.letters||[]).find(x=>x.id==b.dataset.i);
 if(c=='close'){ctClose();render(1)}
 else if(c=='write')ctWrite();
 else if(c=='dim'){const t=ctOv.track;ctFlat=ctFlat?0:1;ctTrack(t)}
 else if(c=='style')ctStyle(b.dataset.i);else if(c=='font')ctFont(b.dataset.i);else if(c=='bold')ctBold();
 else if(c=='seal')ctSeal();
 else if(c=='send')ctSend();
 else if(c=='loc')ctGeo().then(()=>{toast('Ubicación guardada');render(1)}).catch(ctNoGeo);
 else if(c=='open'&&l){if(ctProg(l)<1)ctTrack(l);else if(l.to==me&&!l.read){ctEnv('Te llegó una carta de '+esc(pname(l.from)),ctX+`<button class="pri" data-c="break" data-i="${esc(l.id)}">Romper el sello</button>`,l.style,l.stamp)}else ctRead(l)}
 else if(c=='break'&&l){const e=ctOv&&ctOv.querySelector('.ct-env');if(!e||matchMedia('(prefers-reduced-motion:reduce)').matches)return ctRead(l,1);b.disabled=true;e.classList.add('ct-open');const o=ctOv;setTimeout(()=>{if(ctOv===o)ctRead(l,1)},1500)}
  else if(c=='when'&&ctPlan){const later=b.dataset.i=='later',i=ctOv.querySelector('#ct_dt');ctOv.querySelectorAll('[data-c="when"]').forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});ctOv.querySelector('#ct_sch').hidden=!later;ctPlan.later=later;
   if(later){if(!i.value){const d=new Date();d.setDate(d.getDate()+1);d.setHours(9,0,0,0);i.value=ctLoc(d.getTime())}ctPlan.at=ctAt(i.value)}
   ctOv.querySelector('#ct_go').innerHTML=ctS('bird')+(later?'Programar envío':'Soltar la paloma');ctEta()}
  else if(c=='ps'){ctD.ps=ctD.ps??'';ctWrite();const t=ctOv.querySelector('#ct_p');if(t){t.focus();t.scrollIntoView({block:'center'})}}
  else if(c=='nops'){const y=ctOv.scrollTop;delete ctD.ps;try{localStorage.setItem('nos-carta',JSON.stringify(ctD))}catch(x){}ctWrite();ctOv.scrollTop=y}
 else if(c=='resched'&&l)ctResched(l);
  else if(c=='rback'&&l){ctPlan=null;ctTrack(l)}
  else if(c=='rsave'&&l)ctResave(l,0);
  else if(c=='rnow'&&l)ctResave(l,1);
  else if(c=='del'&&l)sure(b,()=>{del('letters',l.id);ctClose();render(1)});
});
addEventListener('hashchange',()=>{if(V!='cartas')ctClose()});
document.addEventListener('keydown',e=>{if(!ctOv)return;if(e.key=='Escape'){ctClose();render(1);return}if(e.key!='Tab')return;const f=[...ctOv.querySelectorAll('button:not([disabled]),input,textarea')].filter(x=>x.offsetParent);if(!f.length){e.preventDefault();return}const a=f[0],z=f[f.length-1],on=document.activeElement;if(e.shiftKey&&(on===a||on===ctOv)){e.preventDefault();z.focus()}else if(!e.shiftKey&&on===z){e.preventDefault();a.focus()}});
/* cuenta regresiva del buzón y aviso de llegada */
setInterval(()=>{let done=0;document.querySelectorAll('#app [data-eta]').forEach(n=>{const left=n.dataset.eta-Date.now();if(left>0)n.textContent='Llega en '+ctTxt(left)+', el '+ctHora(+n.dataset.eta);else done=1});
 document.querySelectorAll('#app [data-go]').forEach(n=>{if(+n.dataset.go<=Date.now())done=1});
 if(me)(data.letters||[]).forEach(l=>{if(l.to!=me||l.from==me)return;const w=ctWait(l);if(ctWv[l.id]&&!w)done=1;ctWv[l.id]=w});
 if(me)ctMine().forEach(l=>{if(l.to!=me||l.read)return;const ok=ctProg(l)>=1;if(ok&&ctSeen[l.id]===false){toast('¡Llegó una carta para ti!');done=1}ctSeen[l.id]=ok});
 if(done&&!ctOv)render(1)},1000);

V=hv(location.hash.slice(1));applyPref();render(1);
(()=>{
 if(typeof firebase=='undefined'){seedLocal();syncCartas();render(1);return}
 try{firebase.initializeApp(FBC);D=firebase.firestore();D.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){D=null;seedLocal();syncCartas();render(1);return}
 startDB();
 seedCats();
 render(1);
})();
gmRestore();
/* precarga en segundo plano (no bloquea el inicio) */
setTimeout(()=>{try{const c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;loadMod('juegos').catch(()=>{})}catch(e){}},5000);
