/* ---- Recompensas diarias: se reclaman en el Calendario (solo el día de hoy) ----
   Diaria = RW_DAILY KermanCoins. Las fechas especiales dan más: cambia los números aquí. */
const RW_DAILY=10,RW_NAV=50,RW_ANO=25,RW_MES=30,RW_ANIV=100,RW_CUMPLE=50;
function rwFor(k){const d=pd(k),o={n:RW_DAILY,t:'Recompensa diaria',e:0},pk=(n,t)=>{if(n>o.n){o.n=n;o.t=t;o.e=1}};
 if(d.getMonth()==11&&d.getDate()==25)pk(RW_NAV,'Navidad 🎄');
 if(d.getMonth()==0&&d.getDate()==1)pk(RW_ANO,'Año Nuevo 🎆');
 const a=SINCE()?pd(SINCE()):null;
 if(a){const mo=(d.getFullYear()-a.getFullYear())*12+d.getMonth()-a.getMonth();if(mo>0&&d.getDate()==mk(d.getFullYear(),d.getMonth(),a.getDate()).getDate()){if(mo%12)pk(RW_MES,'Mesversario: '+mo+(mo==1?' mes':' meses')+' juntos 💗');else pk(RW_ANIV,'Aniversario: '+mo/12+(mo==12?' año':' años')+' 🎉')}}
 const b=me?(prof(me).bday||''):'';if(b){const bd=pd(b);if(bd.getMonth()==d.getMonth()&&bd.getDate()==d.getDate())pk(RW_CUMPLE,'Tu cumpleaños 🎂')}
 return o}
const rwGot=k=>me?((prof(me).claims||{})[k]):0;
let rwBusy='';
const rwBy=(k,pk)=>{try{return(prof(pk).claims||{})[k]}catch(e){return 0}};
function rwMark(k,td){let o='';const ds=['y','e'].filter(pk=>rwBy(k,pk));
 if(ds.length)o+='<span class="rwds">'+ds.map(pk=>`<i class="rwd ${pk}" title="${esc(pname(pk))}"></i>`).join('')+'</span>';
 if(me&&!rwBy(k,me)){const r=rwFor(k);if(k==td||(k>td&&r.e))o+='<span class="rwm">'+(r.e?'🎁':'🪙')+'</span>'}
 return o}
function rwCard(k){const td=today(),r=rwFor(k);
 const row=pk=>{const got=rwBy(k,pk),mine=pk==me;let st;
  if(got)st=`<span class="rwok">✓ Reclamó +${typeof got=='number'?got:r.n}</span>`;
  else if(mine&&k==td)st=`<button class="pri" data-a="xclaim:${k}">Reclamar</button>`;
  else st=`<span class="mu">${k>td?'Aún no es el día':k==td?'Aún no la reclama':'No la reclamó'}</span>`;
  return `<div class="row rwr"><i class="rwd ${pk}"></i>${av(pk)}<b style="flex:1">${esc(pname(pk))}${mine?' (tú)':''}</b>${st}</div>`};
 const hint=me?'':'<div class="mu" style="text-align:center;margin-top:8px">Elige quién eres en Configuración para reclamar.</div>';
 return `<div class="card rwc${r.e?' esp':''}" style="margin:8px 0"><div><b>${esc(r.t)}</b><div class="mu">${KC} ${r.n} ${KCN(r.n)}</div></div>${['y','e'].map(row).join('')}${hint}</div>`}
function claimRw(k){if(!me){toast('Elige quién eres en Configuración');return}
 if(k!=today()){toast('Solo puedes reclamar la recompensa de hoy');return}
 if(rwGot(k)||rwBusy==k)return;rwBusy=k;setTimeout(()=>{rwBusy=''},2500);
 const r=rwFor(k);
 if(D){try{const F=firebase.firestore.FieldValue;D.doc('profiles/'+me).set({coins:F.increment(r.n),claims:{[k]:r.n}},{merge:true}).catch(er);stAdd(me,{ganado:r.n})}catch(e){er(e)}}
 else locP(me,{coins:COINS(me)+r.n,claims:{...(prof(me).claims||{}),[k]:r.n}});
 toast('+'+r.n+' '+KCN(r.n)+' ✓');sfx('claim');vib([20,30,40]);render(1)}
/* clima en el calendario */
let wxC=null,wxBusy=0;
const WX_N='<path d="M7 19a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.6 1.5A3.3 3.3 0 0 1 17.5 19z" fill="#9db4c8"/>',
WX_I={sol:'<circle cx="12" cy="12" r="4.5" fill="#f5b301"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" stroke="#f5b301" stroke-width="1.8" stroke-linecap="round"/>',
 par:'<circle cx="9" cy="8.5" r="3.6" fill="#f5b301"/>'+WX_N,nub:WX_N,
 nie:WX_N+'<path d="M6 21h12M8 23h8" stroke="#9db4c8" stroke-width="1.6" stroke-linecap="round" transform="translate(0 -1)"/>',
 llu:WX_N+'<path d="M8.5 20.5l-1 2M12.5 20.5l-1 2M16.5 20.5l-1 2" stroke="#3b82f6" stroke-width="1.8" stroke-linecap="round" transform="translate(0 -1.5)"/>',
 nev:WX_N+'<circle cx="8.5" cy="21" r="1.2" fill="#7dd3fc"/><circle cx="12.5" cy="22" r="1.2" fill="#7dd3fc"/><circle cx="16.5" cy="21" r="1.2" fill="#7dd3fc"/>',
 tor:'<path d="M7 17a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.6 1.5A3.3 3.3 0 0 1 17.5 17z" fill="#6b7f95"/><path d="M12.5 13l-3 5h3l-1 4 4.5-6h-3z" fill="#f5b301"/>'};
const wxK=c=>c<2?['sol','Soleado']:c==2?['par','Parcialmente nublado']:c==3?['nub','Nublado']:c<50?['nie','Neblina']:c<70||c>=80&&c<83?['llu','Lluvia']:c<80||c==85||c==86?['nev','Nieve']:c>=95?['tor','Tormenta']:['llu','Chubascos'];
const wxSvg=(k,z)=>`<svg class="wxi" viewBox="0 0 24 24" width="${z}" height="${z}" aria-hidden="true">${WX_I[k]}</svg>`;
const wxLoc=()=>{try{return prof(me).loc||prof(oth()).loc||null}catch(e){return null}};
function wxLoad(){const L=wxLoc();if(!L)return null;const key=L.lat+','+L.lon;
 if(wxC&&wxC.key==key&&Date.now()-wxC.t<108e5)return wxC;
 if(!wxBusy){wxBusy=1;fetch(`https://api.open-meteo.com/v1/forecast?latitude=${L.lat}&longitude=${L.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=16`).then(r=>r.json()).then(j=>{const d=j.daily,m={};d.time.forEach((t,i)=>m[t]={c:d.weather_code[i],hi:Math.round(d.temperature_2m_max[i]),lo:Math.round(d.temperature_2m_min[i]),p:d.precipitation_probability_max[i]});wxC={key,t:Date.now(),m};
  if(document.querySelector('#cal_wx')){wxForm()}else if(document.querySelector('#app .cal')&&!ev)render(1)}).catch(()=>{wxC={key,t:Date.now()-105e5,m:{}}}).finally(()=>{wxBusy=0})}
 return wxC&&wxC.key==key?wxC:null}
const wxInner=(k,f)=>{const w=wxC&&wxC.m&&wxC.m[k];if(!w)return f&&wxC&&wxC.m&&Object.keys(wxC.m).length&&k>today()?'<span class="mu">Aún no hay pronóstico para esa fecha (hasta 15 días).</span>':'';const[i,n]=wxK(w.c);return `${wxSvg(i,22)}<span><b>${n}</b> · ${w.lo}°–${w.hi}°${w.p!=null?` · lluvia ${w.p}%`:''}</span>`};
const wxLine=k=>{const h=wxInner(k);return h?`<div class="wxl">${h}</div>`:''};
const wxCell=k=>{wxLoad();const w=wxC&&wxC.m&&wxC.m[k];if(!w)return'';const[i,n]=wxK(w.c);return `<span class="wxm" title="${n}, ${w.hi}°">${wxSvg(i,13)}</span>`};
const wxMini=k=>{const w=wxC&&wxC.m&&wxC.m[k];return w?`<span class="mu" style="display:inline-flex;align-items:center;gap:3px">${wxSvg(wxK(w.c)[0],14)}${w.hi}°</span>`:''};
const wxBtn=()=>wxLoc()?'':'<button class="chip" data-a="xwx:">☀️ Activar clima</button>';
document.addEventListener('change',e=>{if(['cal_d','cal_h','cal_p'].includes(e.target.id))wxForm()});
/* clima del lugar del plan, temperatura a la hora y aviso de lluvia */
let wxG={},wxQ=Promise.resolve(),wxTk=0;const wxCs={};
try{wxG=JSON.parse(localStorage.getItem('nos-geo')||'{}')}catch(e){}
const wxSave=()=>{try{localStorage.setItem('nos-geo',JSON.stringify(wxG))}catch(e){}};
const wxGet=u=>{const p=wxQ.then(()=>fetch(u)).then(r=>r.json());wxQ=p.catch(()=>{}).then(()=>new Promise(r=>setTimeout(r,1000)));return p};
async function wxGeo(s){
 if(s.lat!=null&&s.lon!=null)return{lat:+s.lat,lon:+s.lon};
 const u=s.url||'',m=u.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||u.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);if(m)return{lat:+(+m[1]).toFixed(2),lon:+(+m[2]).toFixed(2)};
 const q=(s.addr||'').trim();if(!q)return null;if(wxG[q]!==undefined)return wxG[q];
 for(const t of[q,q.split(',').pop().trim()]){if(!t)continue;
  try{const j=await wxGet('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(t));if(j&&j[0]){const o={lat:+(+j[0].lat).toFixed(2),lon:+(+j[0].lon).toFixed(2)};wxG[q]=o;wxSave();return o}}catch(e){return null}}
 wxG[q]=null;wxSave();return null}
function wxFor(L){const key=L.lat.toFixed(2)+','+L.lon.toFixed(2),c=wxCs[key];if(c&&Date.now()-c.t<108e5)return c.p;
 const p=fetch(`https://api.open-meteo.com/v1/forecast?latitude=${L.lat}&longitude=${L.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&hourly=temperature_2m,weather_code,precipitation_probability&timezone=auto&forecast_days=16`).then(r=>r.json()).then(j=>{const d=j.daily,h=j.hourly,m={},H={};d.time.forEach((t,i)=>m[t]={c:d.weather_code[i],hi:Math.round(d.temperature_2m_max[i]),lo:Math.round(d.temperature_2m_min[i]),p:d.precipitation_probability_max[i]});h.time.forEach((t,i)=>H[t]={t:Math.round(h.temperature_2m[i]),c:h.weather_code[i],p:h.precipitation_probability[i]});return{m,h:H}}).catch(()=>{delete wxCs[key];return null});
 wxCs[key]={p,t:Date.now()};return p}
async function wxEv(e,f){
 if(!e||!e.date||e.date<today())return'';
 const s=e.spot&&data.spots.find(x=>x.id==e.spot);let L=s?await wxGeo(s):null,w='tu zona';if(L)w=s.name;else L=wxLoc();if(!L)return'';
 const E=await wxFor(L);if(!E)return'';const D=E.m[e.date];
 if(!D)return e.date>today()?'<div class="wxl"><span class="mu">Aún no hay pronóstico para esa fecha (hasta 15 días).</span></div>':'';
 const hh=e.time?E.h[e.date+'T'+e.time.slice(0,2)+':00']:null,c=hh?hh.c:D.c,pr=hh?hh.p:D.p,[i,n]=wxK(c);
 let h=`<div class="wxl">${wxSvg(i,22)}<span><b>${n}</b> · ${hh?`${hh.t}° a las ${esc(e.time)}`:`${D.lo}°–${D.hi}°`}${pr!=null?` · lluvia ${pr}%`:''} <span class="mu">· ${esc(w)}</span></span></div>`;
 if(pr>=50||(c>=51&&c<70)||(c>=80&&c<83)||c>=95){
  const indoor=s&&(s.type=='resto'||s.type=='cafe');let alt='';
  if(!indoor)for(let k=1;k<=7;k++){const d=new Date(e.date+'T12:00');d.setDate(d.getDate()+k);const key=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),X=E.m[key];if(X&&X.p<=30&&X.c<51){alt=`El ${sh(key)} se ve mejor: ${X.hi}°, lluvia ${X.p}%.`;break}}
  h+=`<div class="wxa" role="status"><span>☔ ${indoor?'Podría llover. Lleva paraguas.':'Se espera lluvia. ¿Lo movemos?'} ${alt}</span>${!indoor&&!f&&e.id?`<button class="chip" data-a="xeed:" data-i="${esc(e.id)}">Cambiar fecha</button>`:''}</div>`}
 return h}
function wxForm(){const x=document.querySelector('#cal_wx');if(!x)return;const g=i=>{const e=document.querySelector('#'+i);return e?e.value:''},tk=++wxTk;
 wxEv({date:g('cal_d'),time:g('cal_h'),spot:g('cal_p')},1).then(h=>{if(tk==wxTk&&document.body.contains(x))x.innerHTML=h})}
function wxFill(){document.querySelectorAll('[data-wxe]').forEach(el=>{const e=data.events.find(x=>x.id==el.dataset.wxe);if(e)wxEv(e).then(h=>{if(document.body.contains(el))el.innerHTML=h})})}
function calV(){
 setTimeout(()=>{wxFill();wxForm()},0);
 if(!cs){const n=new Date();cs={y:n.getFullYear(),m:n.getMonth(),sel:today()}}
 const first=(new Date(cs.y,cs.m,1).getDay()+6)%7,dim=new Date(cs.y,cs.m+1,0).getDate(),td=today(),by={};
 [...data.events,...autoMonth(cs.y,cs.m)].forEach(e=>{(by[e.date]=by[e.date]||[]).push(e)});
 let cells='';for(let i=0;i<first;i++)cells+='<div></div>';
 for(let d=1;d<=dim;d++){const k=cs.y+'-'+pad(cs.m+1)+'-'+pad(d),n=(by[k]||[]).length;cells+=`<button class="dc ${k==td?'td':''} ${k==cs.sel?'sl':''}" data-a="xday:${k}"><span>${d}</span>${wxCell(k)}${rwMark(k,td)}${n?`<span class="dt">${'<i class="pt"></i>'.repeat(Math.min(n,3))}</span>`:''}</button>`}
 const evs=(by[cs.sel]||[]).slice().sort(cmpEv);
 const evCard=e=>{const sp=e.spot?data.spots.find(x=>x.id==e.spot):null;return `<div class="card" style="margin:8px 0;${e.date<td?'opacity:.65':''}"><div class="row">${e.time?`<span class="tag">🕒 ${esc(e.time)}</span>`:''}<b style="flex:1">${esc(e.title)}</b>${e.auto?'':`<button class="x" data-a="xeed:" data-i="${e.id}" aria-label="Editar">✎</button><button class="x" data-a="xdev:" data-i="${e.id}" data-o="🗑" aria-label="Borrar">🗑</button>`}</div>${e.auto||e.date<td?'':`<div data-wxe="${e.id}"></div>`}${sp?`<div class="row" style="margin-top:8px"><button class="chip" data-a="xopsp:${sp.id}">${esc(spIc(sp)+' '+sp.name)}</button></div>`:''}${e.note?`<div class="mu" style="margin-top:6px">${esc(e.note)}</div>`:''}</div>`};
 const form=ev?`<div class="card"><div class="sec" style="margin:0 0 8px">${ev.id?'Editar plan':'Nuevo plan'}</div><div class="row"><input id="cal_t" placeholder="¿Qué vamos a hacer? (ej: cena en…)" value="${esc(ev.title)}"></div><div class="row" style="margin-top:8px"><input id="cal_d" type="date" value="${esc(ev.date)}"><input id="cal_h" type="time" value="${esc(ev.time)}" style="max-width:130px"></div><div id="cal_wx" aria-live="polite"></div><div class="row" style="margin-top:8px"><select id="cal_p" style="flex:1"><option value="">📍 Sin lugar</option>${data.spots.map(x=>`<option value="${x.id}" ${ev.spot==x.id?'selected':''}>${esc(spIc(x)+' '+x.name)}</option>`).join('')}</select></div><div class="row" style="margin-top:8px"><input id="cal_n" placeholder="Nota (opcional)" value="${esc(ev.note)}"></div><div class="row" style="margin-top:10px"><button class="pri" data-a="xsaveev:">Guardar</button><button data-a="xcancelev:">Cancelar</button></div></div>`:'';
 const nw=new Date(),au=[0,1,2].flatMap(i=>{const d=new Date(nw.getFullYear(),nw.getMonth()+i,1);return autoMonth(d.getFullYear(),d.getMonth())}),up=[...data.events,...au].filter(e=>e.date>=td).sort(cmpEv).slice(0,5);
 return hd('Calendario')+`<div class="card"><div class="row" style="justify-content:space-between"><button data-a="xcm:-1" aria-label="Mes anterior">‹</button><b style="font-size:1.1rem;text-transform:capitalize">${MES[cs.m]} ${cs.y}</b><button data-a="xcm:1" aria-label="Mes siguiente">›</button></div><div class="row" style="justify-content:center;margin:8px 0"><button class="chip" data-a="xct:">Hoy</button>${wxBtn()}</div><div class="cal">${['L','M','X','J','V','S','D'].map(x=>`<div class="dh">${x}</div>`).join('')}${cells}</div></div>`
 +`<div class="sec" style="text-transform:capitalize">${lf(cs.sel)}</div>`+wxLine(cs.sel)+rwCard(cs.sel)+(evs.length?evs.map(evCard).join(''):'<p class="mu" style="margin:6px 0">Nada planeado este día.</p>')+(ev?'':`<button class="pri" data-a="xevn:" style="margin-top:6px">+ Planear algo</button>`)+form
 +(up.length?`<div class="sec">Próximos planes</div>${up.map(e=>`<div class="it" data-a="xday:${e.date}" style="cursor:pointer"><span class="tag">${sh(e.date)}</span><span class="t">${esc(e.title)}</span>${wxMini(e.date)}${e.time?`<span class="mu">${esc(e.time)}</span>`:''}</div>`).join('')}`:'')}
function rouletteV(){
 if(rl.src=='custom')return customRlV();
 const all=rlAll();
 if(all.length<2)return hd(rlT(),1)+`<div class="card" style="text-align:center">Agrega al menos 2 ${rl.src=='spots'?'lugares':'elementos'} para usar la ruleta.${rl.src=='spots'?'<div class="row" style="justify-content:center;margin-top:10px"><button class="pri" data-a="xnew:">+ Agregar lugar</button></div>':''}</div>`;
 if(!rl.sel){const pn=all.filter(x=>!x.done);rl.sel=new Set((pn.length>=2?pn:all).map(x=>x.id))}
 const L=all.filter(x=>rl.sel.has(x.id)),n=L.length,a=360/n;
 const pt=(g,r)=>{const t=g*Math.PI/180;return[(r*Math.sin(t)).toFixed(2),(-r*Math.cos(t)).toFixed(2)]};
 const cols=['var(--ac)','var(--ac2)','color-mix(in srgb,var(--ac) 55%,#fff)','color-mix(in srgb,var(--ac2) 55%,#fff)'];
 const fs=n<=6?11:n<=10?9:7.5,mx=n<=6?16:n<=10?12:9;
 const sl=n<2?'':L.map((x,i)=>{const a0=i*a,[x0,y0]=pt(a0,98),[x1,y1]=pt(a0+a,98),c=a0+a/2;const col=(i==n-1&&i%4==0)?cols[2]:cols[i%4];const nm=(x.name||'').length>mx?x.name.slice(0,mx-1)+'…':x.name;const lab=n>14?spIc(x):spIc(x)+' '+nm;const tr=c<=180?`rotate(${c-90})`:`rotate(${c+90})`;return `<path d="M0 0 L${x0} ${y0} A98 98 0 ${a>180?1:0} 1 ${x1} ${y1} Z" style="fill:${col};stroke:var(--sf);stroke-width:1.5"/><text transform="${tr}" x="${c<=180?88:-88}" text-anchor="${c<=180?'end':'start'}" dy=".35em" style="font-size:${fs}px;font-weight:600;fill:#fff;stroke:rgba(0,0,0,.35);stroke-width:.5px;paint-order:stroke">${esc(lab)}</text>`}).join('');
 const w=rl.winner&&all.find(x=>x.id==rl.winner);
 return hd(rlT(),1)+`<div class="card"><div class="sec" style="margin:0 0 8px">¿Entre cuáles elegimos?</div><div class="row" style="margin-bottom:10px"><button class="chip" data-a="xrs:pend">Por visitar</button><button class="chip" data-a="xrs:all">Todos</button>${rl.src=='spots'?'<button class="chip" data-a="xrs:resto">🍽️ Restaurantes</button><button class="chip" data-a="xrs:cafe">☕ Cafeterías</button>':''}<button class="chip" data-a="xrs:none">Ninguno</button></div><div class="row">${all.map(x=>`<button class="chip ${rl.sel.has(x.id)?'on':''}" data-a="xrt:${x.id}">${esc(spIc(x)+' '+x.name)}</button>`).join('')}</div></div>`
 +(n<2?'<p class="mu" style="text-align:center">Elige al menos 2 lugares.</p>':`<div class="card" style="text-align:center"><div style="position:relative;width:min(100%,320px);margin:14px auto"><div class="ptr"></div><div id="wh" style="transform:rotate(${rl.rot}deg)"><svg viewBox="-100 -100 200 200" style="display:block;width:100%">${sl}<circle r="9" style="fill:var(--sf);stroke:var(--bd)"/></svg></div></div><button class="bigb" style="width:100%;max-width:320px;margin:0 auto" data-a="xspin:">🎡 Girar la ruleta</button></div>`)
 +(w?`<div class="card" id="rres" style="text-align:center"><div class="eyebrow">Les tocó</div><div class="pcv" style="height:150px;margin-top:8px">${di(w.img)?`<img src="${esc(w.img)}" alt="">`:esc(spIc(w))}</div><div style="font-size:1.3rem;font-weight:600">${esc(w.name)}</div>${w.addr?`<div class="mu">📍 ${esc(w.addr)}</div>`:''}<div class="row" style="justify-content:center;margin-top:12px">${rl.src=='spots'?`<button class="pri" data-a="xplan:" data-i="${w.id}">📅 Planear ir</button><button data-a="xrsv:" data-i="${w.id}">Ver lugar</button>`:`<button class="pri" data-a="tg:" data-i="${w.id}">${w.done?'↩ Desmarcar':'✓ Marcar hecho'}</button>`}<button data-a="xspin:">Girar otra vez</button></div></div>`:'')}
function spinRl(){
 if(!rl||rl.spin||!rl.sel)return;const L=rlAll().filter(x=>rl.sel.has(x.id));if(L.length<2)return;
 const n=L.length,a=360/n,w=Math.floor(Math.random()*n),c=(w+.5)*a+(Math.random()-.5)*a*.7,tgt=Math.ceil(rl.rot/360)*360+1800+((360-c)%360),g=$('#wh');if(!g)return;
 rl.spin=1;rl.winner=null;const r=$('#rres');if(r)r.remove();
 g.style.transition='transform 4.2s cubic-bezier(.12,.7,.1,1)';rl.rot=tgt;g.getBoundingClientRect();g.style.transform='rotate('+tgt+'deg)';
 setTimeout(()=>{if(!rl)return;rl.spin=0;rl.winner=L[w].id;if(V=='roulette')render(1)},4400)}
function placesV(){
 const legacy=data.items.filter(i=>i.cat=='lugares');
 const F={todos:['Todos',()=>1],pend:['Por visitar',s=>!s.done],vis:['Visitados',s=>s.done],resto:['🍽️ Restaurantes',s=>s.type=='resto'],cafe:['☕ Cafeterías',s=>s.type=='cafe']};
 const L=data.spots.filter((F[plf]||F.todos)[1]);
 const tile=s=>{const t=TY[s.type]||TY.lugar,mn=hasMenu(s.type)&&((s.menu||[]).length||s.menuImg),nx=data.events.filter(e=>e.spot==s.id&&e.date>=today()).sort(cmpEv)[0];return `<div class="tile card" data-a="xsv:" data-i="${s.id}" style="cursor:pointer">${stks(s)}<div class="pcv">${di(s.img)?`<img src="${esc(s.img)}" alt="">`:esc(s.emoji||t.e)}</div><b>${esc(s.name)}</b><span>${s.addr?'📍 '+esc(s.addr):'Sin ubicación aún'}</span><div class="row" style="margin-top:6px"><span class="tag">${t.e} ${t.l}</span>${s.done?'<span class="tag">✓ Visitado</span>':''}${nx?`<span class="tag">📅 ${sh(nx.date)}</span>`:''}${mn?'<span class="tag">Menú</span>':''}</div></div>`};
 const add=`<button class="tile card" style="border-style:dashed;justify-content:center" data-a="xnew:"><i class="ic" style="font-size:1.8rem">+</i><b>Agregar lugar</b><span>Con foto, ubicación, mapa y menú</span></button>`;
 return hd('Lugares donde ir')+`<div class="row" style="justify-content:center;margin-bottom:6px"><button class="pri" data-a="xrl:">🎡 Ruleta</button>${Object.entries(F).map(([k,v])=>`<button class="chip ${plf==k?'on':''}" data-a="xfl:${k}">${v[0]}</button>`).join('')}</div><div class="grid">${L.map(tile).join('')}${add}</div>`+(legacy.length?`<div class="sec">De tu lista anterior</div><p class="sub">Lugares que anotaste antes de las tarjetas.</p>${itemsV('lugares',1)}`:'')}

function spotV(){
 const ex=sid&&sid!='new'?data.spots.find(x=>x.id==sid):null;
 if(sid!='new'&&!ex)return hd('Lugar',1)+'<p class="mu" style="text-align:center">Cargando…</p>';
 const d=sd||ex||{type:'lugar'},t=TY[d.type]||TY.lugar,et=ex?(TY[ex.type]||TY.lugar):t;
 const nxt=ex?data.events.filter(e=>e.spot==ex.id&&e.date>=today()).sort(cmpEv)[0]:null;
 const hero=ex?`<div class="card" style="padding:0;overflow:hidden"><div class="pcv" style="height:200px;border-radius:0;margin:0;font-size:4rem">${di(ex.img)?`<img src="${esc(ex.img)}" alt="">`:esc(ex.emoji||et.e)}</div><div style="padding:16px 18px"><div class="row"><b style="font-size:1.25rem">${esc(ex.name)}</b><span class="tag">${et.e} ${et.l}</span>${ex.done?'<span class="tag">✓ Visitado</span>':''}${nxt?`<span class="tag">📅 ${sh(nxt.date)}</span>`:''}</div>${ex.addr?`<div class="mu" style="margin-top:4px">📍 ${esc(ex.addr)}</div>`:''}${ex.note?`<p style="margin:10px 0 0">${esc(ex.note)}</p>`:''}<div class="row" style="margin-top:14px"><button class="pri" data-a="xmap:">🗺️ Ver mapa</button><button data-a="xmaps:">Abrir en Maps ↗</button><button data-a="xplan:">📅 Planear ir</button><button data-a="xmem:">📖 Guardar recuerdo</button><button data-a="xvis:">${ex.done?'Marcar por visitar':'Marcar visitado'}</button></div></div></div>`:'';
 const menu=ex&&hasMenu(ex.type)?`<div class="card"><div class="sec" style="margin:0 0 6px">Menú</div>${ex.menuImg?`<img class="pv" style="height:auto;max-height:360px;object-fit:contain;background:var(--sf)" src="${esc(ex.menuImg)}" alt="">`:''}<div class="row" style="margin-bottom:8px"><label class="chip" style="cursor:pointer">📷 ${ex.menuImg?'Cambiar':'Subir'} foto de la carta<input id="fmi" type="file" accept="image/*" hidden></label>${ex.menuImg?'<button class="x" data-a="xmx:">Quitar foto</button>':''}${okUrl(ex.menuUrl)?`<a href="${esc(ex.menuUrl)}" target="_blank" rel="noopener">Ver carta online ↗</a>`:''}</div>${(ex.menu||[]).map(m=>`<div class="it"><span class="t">${esc(m.n)}</span>${m.p?`<span class="tag">${esc(m.p)}</span>`:''}<button class="x" data-a="xdm:" data-i="${m.id}" data-o="🗑">🗑</button></div>`).join('')||'<p class="mu">Aún no hay platos. Agrega lo que quieras pedir o anota la carta.</p>'}<div class="row" style="margin-top:10px"><input id="m_n" placeholder="Plato o bebida"><input id="m_p" placeholder="Precio" style="max-width:110px"><button class="pri" data-a="xadd:">+</button></div></div>`:'';
 const form=`<div class="card"><div class="sec" style="margin:0 0 10px">${ex?'Editar datos':'Nuevo lugar'}</div><div class="pcv" style="height:150px">${di(d.img)?`<img src="${esc(d.img)}" alt="">`:esc(d.emoji||t.e)}</div><div class="row"><label class="chip" style="cursor:pointer">📷 ${d.img?'Cambiar foto':'Elegir foto'}<input id="fsp" type="file" accept="image/*" hidden></label>${d.img?'<button class="chip" data-a="xph:">Quitar foto</button>':''}</div><div class="row" style="margin-top:12px"><input id="s_e" style="max-width:70px" placeholder="${t.e}" value="${esc(d.emoji)}"><input id="s_n" placeholder="Nombre del lugar" value="${esc(d.name)}"></div><div class="row" style="margin-top:10px">${Object.entries(TY).map(([k,v])=>`<button class="chip ${(d.type||'lugar')==k?'on':''}" data-a="xty:${k}">${v.e} ${v.l}</button>`).join('')}</div><div class="row" style="margin-top:10px"><input id="s_a" placeholder="Ubicación o dirección (ej: 1 Norte 1234, Talca)" value="${esc(d.addr)}"></div><div class="row" style="margin-top:8px"><input id="s_u" placeholder="Link de Google Maps (opcional)" value="${esc(d.url)}"></div><p class="mu" style="margin:4px 0 0">Si pegas un link corto de Maps, escribe también la dirección para que el mapa de aquí lo ubique.</p><div class="row" style="margin-top:8px"><input id="s_t" placeholder="Nota (por qué queremos ir, qué pedir…)" value="${esc(d.note)}"></div>${hasMenu(d.type)?`<div class="row" style="margin-top:8px"><input id="s_mu" placeholder="Link de la carta o menú online (opcional)" value="${esc(d.menuUrl)}"></div>`:''}${!ex&&hasMenu(d.type)?'<p class="mu">El menú se agrega después de guardar.</p>':''}<p class="mu" id="msg"></p><div class="row" style="margin-top:6px"><button class="pri" data-a="xsave:">Guardar</button><button data-a="xcancel:">Cancelar</button>${ex?'<button class="x" data-a="xdel:" data-o="🗑 Borrar lugar">🗑 Borrar lugar</button>':''}</div></div>`;
 return hd(esc(ex?ex.name:'Nuevo lugar'),1)+hero+menu+form}
async function saveSpot(){
 const o=rd();if(!o.name){msg('Ponle un nombre al lugar');return}
 const c={emoji:o.emoji||'',name:o.name,type:o.type||'lugar',addr:o.addr||'',url:fixUrl(o.url),note:o.note||'',img:o.img||'',menuUrl:fixUrl(o.menuUrl)};
 if(sid=='new'){
  const full={...c,done:false,menu:[]};
  if(D){const r=await pack(full).then(x=>D.collection('spots').add(x)).catch(er);sid=r&&r.id?r.id:null}else{const id=U();data.spots.push({id,...full});sid=id}
  if(sid){sd={...full}}else{V='places';sd=null}
 }else{await upd('spots',sid,c);sd={...sd,...c}}
 toast('Guardado ✓');render(1)}
function addDish(){const n=val('m_n');if(!n)return;const s=data.spots.find(x=>x.id==sid);if(!s)return;const p=val('m_p');$('#m_n').value='';$('#m_p').value='';upd('spots',sid,{menu:[...(s.menu||[]),{id:U(),n,p}]});const f=$('#m_n');if(f)f.focus()}

function soonV(){
 const e=ed&&ed!='new'?data.soon.find(x=>x.id==ed):{};
 const form=ed?`<div class="card"><div class="row"><input id="se" style="max-width:70px" placeholder="✨" value="${esc(e.emoji)}"><input id="st" placeholder="Título" value="${esc(e.title)}"></div><div class="row" style="margin-top:8px"><input id="sn" placeholder="Nota o idea" value="${esc(e.note)}"></div><div class="row" style="margin-top:10px"><button class="pri" data-a="ss:">Guardar</button><button data-a="cancel:">Cancelar</button></div></div>`:`<button class="pri" data-a="new:">+ Agregar espacio</button>`;
 return hd('Próximamente')+form+(data.soon.length?'':'<p class="mu">Aquí irán las páginas que aún no están listas.</p>')+`<div class="grid">${data.soon.map(s=>`<div class="card" style="border-style:dashed">${di(s.img)?`<img class="pv" src="${esc(s.img)}" alt="">`:`<div style="font-size:34px">${esc(s.emoji||'✨')}</div>`}${stks(s)}<b>${esc(s.title)}</b><div class="mu">${esc(s.note)}</div><div class="row"><button class="x" data-a="dec:soon" data-i="${s.id}" title="Imagen y stickers">${IC.sticker}</button><button class="x" data-a="ed:" data-i="${s.id}">✎</button><button class="x" data-a="ds:" data-i="${s.id}" data-o="🗑">🗑</button></div></div>`).join('')}</div>`}

function cfgV(){
 const th=Object.entries(THEMES).map(([k,[n,a,b]])=>`<button class="${pref.theme==k?'on':''}" data-a="theme:${k}">${pref.theme==k?'<span class="ck">✓</span>':''}<span><i style="background:${a}"></i><i style="background:${b}"></i></span>${n}</button>`).join('');
 const ch=(o,k)=>Object.entries(o).map(([v,l])=>`<button class="chip ${pref[k]==v?'on':''}" data-a="${k}:${v}">${l}</button>`).join(' ');
 const hasBg=pref.bgImg||pref.bgUrl;
  return hd('Configuración')+meSel()+kmCfg()+`<div class="sec">Sonidos y vibración</div><p class="sub">Sonidos suaves al comer, pescar, jugar y reclamar recompensas, y una vibracioncita en el celular.</p><div class="row" style="margin-top:10px"><button class="chip ${SND?'on':''}" data-a="zsnd:">${_i(SND?'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>':'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>')}Sonidos</button><button class="chip ${VIB?'on':''}" data-a="zvib:">${_i('<rect x="8" y="3.5" width="8" height="17" rx="2"/><path d="M4.5 8.5v7M19.5 8.5v7M2 10.5v3M22 10.5v3"/>')}Vibración</button></div><div class="sec">Estilo de la app</div><p class="sub">Elige la paleta de colores con la que se ve toda la página.</p><div class="th">${th}</div>
 <div class="sec">Tamaño y accesibilidad</div><p class="sub">Ajusta el tamaño base de los textos sin cambiar el diseño de las tarjetas.</p><div class="row" style="margin-top:10px">${ch({compacto:'Compacto',normal:'Normal',grande:'Grande'},'size')}</div>
 <div class="sec">Fondo de la página</div><p class="sub">Usa una imagen propia. Se aplica una capa suave para que los textos sigan siendo legibles.</p><div class="row" style="margin-top:10px">${ch(BGS,'bg')}${hasBg?`<button class="chip ${pref.bg=='imagen'?'on':''}" data-a="bg:imagen">Mi imagen</button>`:''}</div>
 <label class="bigb">Elegir imagen<input id="fbg" type="file" accept="image/*" hidden></label>
 <div class="row" style="margin-top:12px"><input id="bu" placeholder="O pega un link de imagen (https://…)"><button data-a="bgu:">Usar link</button>${hasBg?'<button data-a="bgx:">Quitar</button>':''}</div><p class="mu" id="msg"></p>
 <div class="sec">Stickers</div><p class="sub">Súbelos una vez y ponlos donde quieras.</p>
 <label class="bigb">Subir stickers<input id="fst" type="file" accept="image/*" multiple hidden></label>
 <button class="bigb alt" data-a="stm:">Poner stickers en las páginas</button>
 <div class="sg">${data.stickers.filter(x=>di(x.src)).map(x=>`<div><img src="${esc(x.src)}" alt=""><button class="x" data-a="ds2:" data-i="${x.id}" data-o="✕">✕</button></div>`).join('')}</div>`}
let ready=0;
function render(force){if(drag){pend=1;return}if(V=='kerman'&&!force&&document.getElementById('kmStage')){kmUpd();return}if(V=='game'&&gm&&(gm.g=='snake'||gm.g=='hilos'||gm.g=='fish')&&gm.run&&!force){pend=1;return}if(V=='spot'&&sd&&$('#s_n'))sd=rd();if(V=='memories'&&mm&&$('#mm_t'))mm=rdMm();if(V=='vault'&&vt&&vt.open&&$('#vs_t'))vt.f=rdVt();if(V=='roulette'&&rl&&rl.spin){pend=1;return}if(V=='cal'&&ev&&$('#cal_t'))ev=rdEv();
 const a=document.activeElement;
 if(!force&&a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.value&&!a.closest('.md')){pend=1;return}
 pend=0;
 syncHash();const m={games:gamesV,game:gameV,shop:shopV,ropa:ropaV,home:homeV,cal:calV,roulette:rouletteV,calc:clcV,search:searchV,projects:projV,lists:listV,places:placesV,spot:spotV,secret:secretV,soon:soonV,cfg:cfgV,memories:memV,cartas:cartasV,vault:vaultV,kerman:kermanV,ktienda:ktiendaV};
 $('#app').innerHTML=m[V]()+pl();
 $('#fr').innerHTML=frame?`<div class="fr"><iframe src="${esc(frame)}" allow="autoplay; fullscreen"></iframe><div class="frb">${fext?`<a class="frx" href="${esc(fext)}" target="_blank" rel="noopener">Abrir en Maps ↗</a>`:''}<button class="frx" data-a="fx:">✕ Cerrar</button></div></div>`:'';
 $('#md').innerHTML=mdV()+trayV();if(V=='search')runSearch();kmSync();
}
function sure(b,f){if(b.dataset.s)return f();b.dataset.s=1;b.textContent='¿Seguro?';setTimeout(()=>{b.dataset.s='';b.textContent=b.dataset.o||'✕'},3000)}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;
 const [a,v]=b.dataset.a.split(/:(.*)/s),i=b.dataset.i;
 const go=x=>{if(gmGuard())return;V=x;mkOpen=0;cat=null;pf=null;ed=null;ev=null;col=false;cpick=0;render(1)};
 if(a=='go'){if(v=='search'){q=val('q')}go(v)}
 else if(a=='cat'){V='lists';cat=v;cpick=0;render(1)}
 else if(a=='up'){rpPv=rpVi=ktPv=null;if(V=='kerman'){V=kmFrom&&kmFrom!='kerman'?kmFrom:'home';render(1)}else if(V=='game'){if(!gmGuard()){gm=null;V='games';render(1)}}else if(V=='ktienda'){V='kerman';render(1)}else if(V=='ropa'){V='shop';render(1)}else if(V=='shop'||V=='calc'){V='games';render(1)}else if(V=='lists'&&col){col=false;render(1)}else if(V=='roulette'&&rl&&rl.src=='custom'){V='games';rl=null;render(1)}else if(V=='secret'||V=='vault'){V='search';vt=null;render(1)}else if(V=='roulette'){V=rl&&rl.src!='spots'?'lists':'places';rl=null;render(1)}else if(V=='spot'){V=rtn||'places';rtn=null;sd=null;sid=null;render(1)}else if(V=='lists'&&cat){cat=(data.cats.find(c=>c.id==cat)||{}).parent||null;render(1)}else if(V=='lists'&&pf){pf=null;render(1)}else go('home')}
 else if(a=='theme'||a=='bg'||a=='size'){pref[a]=v;applyPref();render(1)}
 else if(a=='lk'){toast('Se abre el 1 de diciembre 🎄')}
 else if(a=='open'){fext='';frame=okUrl(v)||null;render(1)}
 else if(a=='fx'){frame=null;fext='';render(1)}
 else if(a=='new'){ed='new';render(1)}else if(a=='ed'){ed=i;render(1)}else if(a=='cancel'){ed=null;render(1)}
 else if(a=='sp'){const o={emoji:val('pe'),title:val('pt'),desc:val('pd'),url:okUrl(val('pl')),kw:val('pkw')};if(!o.title)return;const k=ed;ed=null;k=='new'?put('projects',o):upd('projects',k,o)}
 else if(a=='dp')sure(b,()=>del('projects',i));
 else if(a=='ss'){const o={emoji:val('se'),title:val('st'),note:val('sn')};if(!o.title)return;const k=ed;ed=null;k=='new'?put('soon',o):upd('soon',k,o)}
 else if(a=='ds')sure(b,()=>del('soon',i));
 else if(a=='sc'){const n=val('cn');if(n){const em=cic;cname='';cic='🗂️';cpick=0;put('cats',{name:n,emoji:em,parent:cat||'',owner:pf})}}
 else if(a=='qc'){const [em,...r]=v.split(' ');put('cats',{name:r.join(' '),emoji:em,parent:'',owner:pf})}
 else if(a=='dc')sure(b,()=>{const c=data.cats.find(x=>x.id==cat),p=c&&c.parent||null;delCat(cat);cat=p;render(1)});
 else if(a=='ai')addItem(v);
 else if(a=='tg'){const it=data.items.find(x=>x.id==i);if(it)upd('items',i,{done:!it.done})}
 else if(a=='di')sure(b,()=>del('items',i));
 
 
 else if(a=='dec'){md={c:v,id:i};render(1)}
 else if(a=='mx'){if(e.target==b||b.tagName=='BUTTON'){md=null;render(1)}}
 else if(a=='stt'){const d=data[md.c].find(x=>x.id==md.id),l=d.stk||[];upd(md.c,md.id,{stk:l.includes(v)?l.filter(x=>x!=v):[...l,v]})}
 else if(a=='dimg')upd(md.c,md.id,{img:''})
 else if(a=='ds2')sure(b,()=>del('stickers',i))
 else if(a=='bgu'){const u=okUrl(val('bu'));if(!u)return msg('Pega un link que empiece con https://');const im=new Image();im.onload=()=>{pref.bgUrl=u;pref.bgImg='';pref.bg='imagen';applyPref();render(1)};im.onerror=()=>msg('No se pudo cargar ese link aquí. Descarga la imagen y súbela con “Elegir imagen”.');im.src=u}
 else if(a=='bgx'){pref.bgImg='';pref.bgUrl='';pref.bg='degradado';applyPref();render(1)}
 else if(a=='pf'){pf=v;cat=null;col=false;cpick=0;render(1)}
 else if(a=='sm'){sm=sm?null:{sel:null,pick:null};render(1)}
 else if(a=='stm'){V='home';cat=null;pf=null;sm={sel:null,pick:null};render(1)}
 else if(a=='sel'){sm.sel=sm.sel==v?null:v;sm.pick=null;render(1)}
 else if(a=='szs'){const q0=data.placed.find(x=>x.id==sm.pick);if(q0)upd('placed',q0.id,{w:Math.max(30,Math.min(300,Math.round((q0.w||84)*(v=='+'?1.2:.83))))})}
 else if(a=='dps'){del('placed',sm.pick);sm.pick=null}
 else if(a=='smcfg'){sm=null;V='cfg';render(1)}
 else if(a=='spn'){saveProf(md.id,{name:val('pn')||PF(md.id).name,bday:val('pb')});md=null;render(1)}
 
});
function addItem(cid){const t=val('it');if(!t)return;put('items',{cat:cid,text:t,done:false});$('#it').value='';$('#it').focus()}
document.addEventListener('input',e=>{if(e.target.id=='q'){q=e.target.value;runSearch()}if(e.target.id=='cn')cname=e.target.value});
document.addEventListener('keydown',e=>{if(e.key!='Enter')return;if(e.target.id=='it'){const b=document.querySelector('[data-a^="ai:"]');if(b)addItem(b.dataset.a.slice(3))}if(e.target.id=='q')runSearch()});
document.addEventListener('focusout',()=>{if(pend)setTimeout(()=>{const a=document.activeElement;if(!(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.value))render(1)},300)});
document.addEventListener('change',async e=>{const t=e.target,f=t.files;if(!f||!f.length)return;if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();msg('Guardando…');
 try{
  if(t.id=='fst'){for(const x of f){let u=await rz(x,240,'image/webp',.85);if(u.length>190000)u=await rz(x,150,'image/webp',.8);await put('stickers',{src:u})}}
  else if(t.id=='fbg'){pref.bgImg=await rz(f[0],1400,'image/jpeg',.8);pref.bgUrl='';pref.bg='imagen';applyPref();render(1)}
  else if(t.id=='fsp'){sd=rd();sd.img=await rzFit(f[0],800,100000);render(1)}
  else if(t.id=='fmi'&&sid){await upd('spots',sid,{menuImg:await rzFit(f[0],1000,100000)})}
  else if(t.id=='fcv'&&md){await upd(md.c,md.id,{img:await rzFit(f[0],700,100000)})}
  else if(t.id=='fmm'&&mm){mm=rdMm();mm.img=await rzFit(f[0],800,100000);render(1)}
  else if(t.id=='fvs'&&vt){vt.f=rdVt();vt.f.img=await rzFit(f[0],800,100000);render(1)}
  else if(t.id=='fpf'&&md){const nm=val('pn');await saveProf(md.id,{photo:await rz(f[0],320,'image/jpeg',.82),...(nm?{name:nm}:{})})}
 }catch(x){msg('No se pudo usar esa imagen.')}
 t.value=''});
document.addEventListener('click',e=>{if(!sm||e.target.closest('#tray,#fab,.ps'))return;e.preventDefault();e.stopPropagation();if(!sm.sel)return;const r=$('#app').getBoundingClientRect();put('placed',{k:pk(),s:sm.sel,x:+((e.clientX-r.left)/r.width*100).toFixed(2),y:Math.round(e.clientY-r.top),w:84})},true);
document.addEventListener('pointerdown',e=>{const t=sm&&e.target.closest('.ps');if(!t)return;e.preventDefault();const id=t.dataset.p,r=$('#app').getBoundingClientRect();let mv=0;drag=1;
 const f=v=>{mv=1;t.style.left=((v.clientX-r.left)/r.width*100)+'%';t.style.top=(v.clientY-r.top)+'px'};
 const u=v=>{removeEventListener('pointermove',f);removeEventListener('pointerup',u);drag=0;if(mv)upd('placed',id,{x:+((v.clientX-r.left)/r.width*100).toFixed(2),y:Math.round(v.clientY-r.top)});else{sm.pick=sm.pick==id?null:id;render(1)}};
 addEventListener('pointermove',f);addEventListener('pointerup',u)});

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b||sm)return;
 const [a,v]=b.dataset.a.split(/:(.*)/s),i=b.dataset.i;if(a[0]!='x')return;
 const ex=()=>data.spots.find(x=>x.id==sid);
 if(a=='xsv'){const s=data.spots.find(x=>x.id==i);if(!s)return;sid=i;sd={...s};rtn=null;V='spot';cat=null;pf=null;render(1)}
 else if(a=='xnew'){sid='new';sd={type:'lugar'};V='spot';render(1)}
 else if(a=='xfl'){plf=v;render(1)}
 else if(a=='xty'){sd=rd();sd.type=v;render(1)}
 else if(a=='xph'){sd=rd();sd.img='';render(1)}
 else if(a=='xcancel'){if(sid=='new'){V='places';sid=null;sd=null}else{sd={...ex()};['s_e','s_n','s_a','s_u','s_t','s_mu'].forEach(k=>{const el=$('#'+k);if(el)el.id=''})}render(1)}
 else if(a=='xsave')saveSpot();
 else if(a=='xdel')sure(b,()=>{const k=sid;V='places';sid=null;sd=null;del('spots',k);render(1)});
 else if(a=='xvis'){const s=ex();if(s)upd('spots',sid,{done:!s.done})}
 else if(a=='xmap'){const s=ex();if(s){fext=mapOut(s);frame=mapEmb(s);render(1)}}
 else if(a=='xmaps'){const s=ex();if(s)window.open(mapOut(s),'_blank','noopener')}
 else if(a=='xadd')addDish();
 else if(a=='xdm'){const s=ex();if(s)sure(b,()=>upd('spots',sid,{menu:(s.menu||[]).filter(x=>x.id!=i)}))}
 else if(a=='xmx')upd('spots',sid,{menuImg:''});
 else if(a=='xrl'){rl={src:'spots',sel:null,rot:0,spin:0,winner:null};V='roulette';render(1)}
 else if(a=='xrt'){if(!rl||rl.spin)return;rl.sel.has(v)?rl.sel.delete(v):rl.sel.add(v);rl.winner=null;render(1)}
 else if(a=='xrs'){if(!rl||rl.spin)return;const f={pend:x=>!x.done,all:x=>1,resto:x=>x.type=='resto',cafe:x=>x.type=='cafe',none:x=>0}[v]||(x=>1);rl.sel=new Set(rlAll().filter(f).map(x=>x.id));rl.winner=null;render(1)}
 else if(a=='xspin')spinRl();
 else if(a=='xrsv'){const x=data.spots.find(y=>y.id==i);if(x){sid=i;sd={...x};rtn='roulette';V='spot';render(1)}}
 else if(a=='xopsp'){const x=data.spots.find(y=>y.id==v);if(x){sid=v;sd={...x};rtn='cal';V='spot';render(1)}}
 else if(a=='xplan'){const id=i||sid;if(!cs){const n=new Date();cs={y:n.getFullYear(),m:n.getMonth(),sel:today()}}ev={date:cs.sel||today(),spot:id||'',title:'',time:'',note:''};V='cal';render(1)}
 else if(a=='xwx'){ctGeo().then(()=>{wxC=null;render(1)}).catch(ctNoGeo)}
 else if(a=='xcm'){const d=new Date(cs.y,cs.m+(+v),1);cs={y:d.getFullYear(),m:d.getMonth(),sel:cs.sel};render(1)}
 else if(a=='xct'){const n=new Date();cs={y:n.getFullYear(),m:n.getMonth(),sel:today()};render(1)}
 else if(a=='xclaim'){claimRw(v)}
 else if(a=='xday'){const d=pd(v);cs={y:d.getFullYear(),m:d.getMonth(),sel:v};render(1)}
 else if(a=='xevn'){ev={date:cs.sel,spot:'',title:'',time:'',note:''};render(1)}
 else if(a=='xeed'){const x=data.events.find(y=>y.id==i);if(x){ev={...x};render(1)}}
 else if(a=='xcancelev'){ev=null;render(1)}
 else if(a=='xsaveev'){const o=rdEv(),sp=o.spot?data.spots.find(x=>x.id==o.spot):null,title=o.title||(sp?'Ir a '+sp.name:'');if(!title||!o.date){toast('Falta el nombre o la fecha');return}const doc={title,date:o.date,time:o.time||'',spot:o.spot||'',note:o.note||''},id=ev.id,d=pd(doc.date);ev=null;cs={y:d.getFullYear(),m:d.getMonth(),sel:doc.date};if(id)upd('events',id,doc);else put('events',doc);render(1)}
 else if(a=='xdev')sure(b,()=>del('events',i));
 else if(a=='xr')goRes(v);
  else if(a=='xrlc'){rl={src:v,sel:null,rot:0,spin:0,winner:null};V='roulette';render(1)}
  else if(a=='xmmnew'){mm={date:today(),title:'',note:'',spot:'',img:''};render(1)}
  else if(a=='xmmed'){const x=data.memories.find(y=>y.id==i);if(x){mm={...x};render(1)}}
  else if(a=='xmmcancel'){mm=null;render(1)}
  else if(a=='xmmph'){mm=rdMm();mm.img='';render(1)}
  else if(a=='xmmsave'){const o=rdMm();if(!o.title){msg('Ponle un título');return}const doc={title:o.title,date:o.date||today(),note:o.note||'',spot:o.spot||'',img:o.img||''},id=o.id;mm=null;id?upd('memories',id,doc):put('memories',doc);toast('Guardado ✓');render(1)}
  else if(a=='xmmdel')sure(b,()=>del('memories',i));
  else if(a=='xmem'){const sp=ex();if(sp){mm={date:today(),title:'Salida a '+sp.name,note:'',spot:sp.id,img:''};V='memories';render(1)}}
  else if(a=='xlogo'){logoN++;clearTimeout(lt);lt=setTimeout(()=>{logoN=0},1500);if(logoN>=5){logoN=0;vt={open:0,h:'',f:{emoji:'💌'}};V='vault';render(1)}}
  else if(a=='xvin'){const c=val('vk');if(c.length<3)return msg('Mínimo 3 caracteres');sha(c).then(h=>{vt.h=h;vt.open=1;render(1)})}
  else if(a=='xvph'){vt.f=rdVt();vt.f.img='';render(1)}
  else if(a=='xvsave'){const o=rdVt();if(!o.title||!o.kw){msg('Falta el título o las palabras clave');return}put('secrets',{emoji:o.emoji||'💌',title:o.title,kw:o.kw,msg:o.msg||'',img:o.img||'',h:vt.h});vt.f={emoji:'💌'};toast('Secreto guardado ✓');render(1)}
  else if(a=='xvdel')sure(b,()=>del('secrets',i));
 else if(a=='xq'){q=v;const el=$('#q');if(el)el.value=v;runSearch()}
 else if(a=='xtab'){stab=v;runSearch()}
});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&(e.target.id=='m_n'||e.target.id=='m_p'))addDish();if(e.key=='Enter'&&e.target.id=='vk'){const b=document.querySelector('[data-a="xvin:"]');if(b)b.click()}});
IC.peliculas='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 8l3-5h3l-3 5M9 8l3-5h3l-3 5M15 8l3-5h3l-3 5"/></svg>';IC.memories='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h11a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3z"/><path d="M8 9h6M8 13h4"/></svg>';
const mk=(y,m,d)=>new Date(y,m,Math.min(d,new Date(y,m+1,0).getDate()));
const DESDE='2026-07-03';const SINCE=()=>DESDE;
function autoMonth(y,m){const o=[],a=SINCE()?pd(SINCE()):null,add=(d,t)=>o.push({id:'a'+fd(d)+t.length,date:fd(d),title:t,auto:1});
 if(a){const mo=(y-a.getFullYear())*12+m-a.getMonth();if(mo>0)add(mk(y,m,a.getDate()),mo%12?'💗 '+mo+' meses juntos':'🎉 Aniversario: '+mo/12+(mo==12?' año':' años'))}else add(mk(y,m,3),'💗 Mesversario');
 ['y','e'].forEach(k=>{const b=(data.profiles.find(x=>x.id==k)||{}).bday;if(b){const d=pd(b);if(d.getMonth()==m)add(mk(y,m,d.getDate()),'🎂 Cumpleaños de '+PF(k).name)}});return o}
function cdV(){const a=SINCE()?pd(SINCE()):null,n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()),dd=a?a.getDate():3;let d=mk(t.getFullYear(),t.getMonth(),dd);if(d<t)d=mk(t.getFullYear(),t.getMonth()+1,dd);
 const k=Math.round((d-t)/864e5),mo=a?(d.getFullYear()-a.getFullYear())*12+d.getMonth()-a.getMonth():0,lb=mo<1?'su mesversario':mo%12?(mo==1?'nuestro primer mes':'nuestros '+mo+' meses'):'su aniversario de '+mo/12+(mo==12?' año':' años'),ht=mo<1?'Hoy es su mesversario':mo%12?'Hoy cumplimos '+mo+(mo==1?' mes':' meses'):'Hoy cumplimos '+mo/12+(mo==12?' año':' años'),tg=a?Math.floor((t-a)/864e5):0;
 return `<div class="cd">${tg>0?`<div class="mu">Llevamos ${tg} días juntos 💗</div>`:''}${k?`<div style="margin-top:6px"><b>${k}</b> día${k==1?'':'s'} para ${lb}</div><div class="mu">${d.getDate()} de ${MES[d.getMonth()]}</div>`:`<div style="margin-top:6px;font-size:1.3rem"><b>🎉 ¡${ht}!</b></div>`}</div>`}
const rdMm=()=>{const o={...mm};[['mm_t','title'],['mm_d','date'],['mm_p','spot'],['mm_n','note']].forEach(([i,k])=>{const e=$('#'+i);if(e)o[k]=e.value.trim()});return o};
function memV(){const e=mm,
 form=e?`<div class="card"><div class="sec" style="margin:0 0 8px">${e.id?'Editar recuerdo':'Nuevo recuerdo'}</div>${di(e.img)?`<img class="pv" style="height:auto;max-height:260px" src="${esc(e.img)}" alt="">`:''}<div class="row"><label class="chip" style="cursor:pointer">📷 ${e.img?'Cambiar foto':'Agregar foto'}<input id="fmm" type="file" accept="image/*" hidden></label>${e.img?'<button class="chip" data-a="xmmph:">Quitar foto</button>':''}</div><div class="row" style="margin-top:8px"><input id="mm_t" placeholder="Título (ej: Nuestra primera cita)" value="${esc(e.title)}"></div><div class="row" style="margin-top:8px"><input id="mm_d" type="date" value="${esc(e.date)}"><select id="mm_p" style="flex:1"><option value="">📍 Sin lugar</option>${data.spots.map(x=>`<option value="${x.id}" ${e.spot==x.id?'selected':''}>${esc(spIc(x)+' '+x.name)}</option>`).join('')}</select></div><div class="row" style="margin-top:8px"><textarea id="mm_n" rows="3" placeholder="¿Qué pasó? ¿Qué sentiste?">${esc(e.note)}</textarea></div><p class="mu" id="msg"></p><div class="row"><button class="pri" data-a="xmmsave:">Guardar</button><button data-a="xmmcancel:">Cancelar</button></div></div>`:`<button class="pri" data-a="xmmnew:">+ Nuevo recuerdo</button>`,
 L=data.memories.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 return hd('Recuerdos')+ctEntry()+form+(L.length?'':'<p class="mu" style="margin-top:12px">Aquí va el diario de lo que vivimos.</p>')+L.map(m=>{const sp=m.spot&&data.spots.find(x=>x.id==m.spot);return `<div class="card mc"><div class="row"><span class="tag">${m.date?sh(m.date)+' '+pd(m.date).getFullYear():'Sin fecha'}</span><b style="flex:1">${esc(m.title)}</b><button class="x" data-a="xmmed:" data-i="${m.id}" aria-label="Editar">✎</button><button class="x" data-a="xmmdel:" data-i="${m.id}" data-o="🗑" aria-label="Borrar">🗑</button></div>${di(m.img)?`<img src="${esc(m.img)}" alt="">`:''}${m.note?`<p style="white-space:pre-wrap;margin:8px 0 0">${esc(m.note)}</p>`:''}${sp?`<div class="row" style="margin-top:8px"><button class="chip" data-a="xopsp:${sp.id}">${esc(spIc(sp)+' '+sp.name)}</button></div>`:''}</div>`}).join('')}
const rlAll=()=>{if(rl&&rl.src=='custom')return rl.opts.map(o=>({id:o.id,name:o.name}));if(!rl||rl.src=='spots')return data.spots;const c=data.cats.find(x=>x.id==rl.src)||{};return data.items.filter(i=>i.cat==rl.src).map(i=>({id:i.id,name:i.text,done:i.done,emoji:c.emoji||'🎯'}))};
const rlT=()=>rl&&rl.src=='custom'?'Ruleta':rl&&rl.src!='spots'?'Ruleta · '+((data.cats.find(c=>c.id==rl.src)||{}).name||'lista'):'Ruleta de lugares';
async function sha(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('nos:'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of 'nos:'+s)h=(h*33^c.charCodeAt(0))>>>0;return'f'+h}}
const rdVt=()=>{const o={...vt.f};[['vs_e','emoji'],['vs_t','title'],['vs_k','kw'],['vs_m','msg']].forEach(([i,k])=>{const e=$('#'+i);if(e)o[k]=e.value.trim()});return o};
function vaultV(){if(!vt)return'';
 if(!vt.open)return hd('Zona secreta',1)+`<div class="card" style="text-align:center"><p>Escribe tu código personal. Cada uno tiene el suyo y solo ve los secretos que creó con él.</p><div class="row"><input id="vk" type="password" placeholder="Tu código" autocomplete="off"><button class="pri" data-a="xvin:">Entrar</button></div><p class="mu" id="msg"></p></div>`;
 const f=vt.f,mine=data.secrets.filter(x=>x.h&&x.h==vt.h);
 return hd('Zona secreta',1)+`<div class="card"><div class="sec" style="margin:0 0 8px">Nuevo mensaje secreto</div><p class="sub">Cuando la otra persona escriba una de las palabras clave en el buscador, verá este mensaje.</p>${di(f.img)?`<img class="pv" style="height:auto;max-height:240px" src="${esc(f.img)}" alt="">`:''}<div class="row"><label class="chip" style="cursor:pointer">📷 ${f.img?'Cambiar imagen':'Agregar imagen'}<input id="fvs" type="file" accept="image/*" hidden></label>${f.img?'<button class="chip" data-a="xvph:">Quitar imagen</button>':''}</div><div class="row" style="margin-top:8px"><input id="vs_e" style="max-width:70px" placeholder="💌" value="${esc(f.emoji)}"><input id="vs_t" placeholder="Título" value="${esc(f.title)}"></div><div class="row" style="margin-top:8px"><input id="vs_k" placeholder="Palabras clave (separadas por coma)" value="${esc(f.kw)}"></div><div class="row" style="margin-top:8px"><textarea id="vs_m" rows="4" placeholder="Tu mensaje…">${esc(f.msg)}</textarea></div><p class="mu" id="msg"></p><div class="row"><button class="pri" data-a="xvsave:">Guardar secreto</button></div></div><div class="sec">Mis secretos</div>${mine.map(x=>`<div class="it"><i class="gi">${esc(x.emoji||'💌')}</i><span class="t">${esc(x.title)}<br><span class="mu">${esc(x.kw)}</span></span><button class="x" data-a="xvdel:" data-i="${x.id}" data-o="🗑" aria-label="Borrar">🗑</button></div>`).join('')||'<p class="mu">Aún no has creado ninguno.</p>'}`}
