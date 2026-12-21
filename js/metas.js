/* ---- Metas juntos ---- */
data.metas=data.metas||[];
let mtNew=null,mtSub=0,mtPick='';
/* mismo botón de icono que en las categorías de Perfil */
const mtIcon=(id,e)=>`<button data-mt="pick" data-i="${id}" aria-label="Elegir icono" style="font-size:1.5rem;line-height:1.2;border:1.5px solid var(--bd);border-radius:12px;padding:4px 12px;background:var(--sf)">${esc(e||'🎯')}</button>`;
const mtDraft={};
(()=>{const st=document.createElement('style');st.textContent='.mt{cursor:default;margin:10px 0}.mt .row{margin-top:8px}.mtimg{width:100%;height:140px;object-fit:cover;border-radius:16px;margin-bottom:8px}.mtbar{display:flex;height:14px;border-radius:99px;overflow:hidden;background:var(--bd);margin:10px 0 6px}.mtbar i{display:block}.mty{background:var(--ac)}.mte{background:var(--ac2)}.mtd{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}.mtfin{display:flex;gap:10px;align-items:center;font-weight:600;margin-top:8px}.mtfin .mdf{width:64px;height:64px}';document.head.appendChild(st)})();
const mtPlata=n=>'$'+Math.round(n).toLocaleString('es-CL'),
 mtNum=s=>+String(s||'').replace(/\D/g,'')||0,
 mtList=o=>Object.entries(o||{}).sort((a,b)=>a[1].o-b[1].o),
 mtDot=p=>`<i class="mtd mt${p}"></i>`,
 mtIn=(id,ph,extra='')=>`<input id="${id}" data-mtin placeholder="${ph}" aria-label="${ph}" value="${esc(mtDraft[id]||'')}" ${extra}>`;
function mtCard(m){const plata=m.tipo=='plata',ap=mtList(m.aportes),ps=mtList(m.pasos),
  sum=p=>plata?ap.filter(x=>x[1].p==p).reduce((s,x)=>s+x[1].n,0):ps.filter(x=>x[1].by==p).length,
  y=sum('y'),e=sum('e'),total=plata?m.objetivo:ps.length,pct=total?Math.min(100,Math.floor((y+e)*100/total)):0,
  w=v=>total?v*100/Math.max(total,y+e):0,show=v=>plata?mtPlata(v):v+(v==1?' paso':' pasos');
 let body='';
 if(plata)body=`<div class="row">${mtIn('a_'+m.id,'Monto','inputmode="numeric"')}${mtIn('n_'+m.id,'Nota (opcional)')}<button class="pri" data-mt="aporte" data-i="${m.id}">Aportar</button></div>`
  +(ap.length?`<details data-k="${m.id}" ${mtDraft['o_'+m.id]?'open':''}><summary class="mu">Historial (${ap.length})</summary>${ap.slice().reverse().map(([k,a])=>`<div class="row" style="flex-wrap:nowrap;align-items:center"><span style="flex:1;min-width:0;overflow-wrap:anywhere">${mtDot(a.p)}${esc(PF(a.p).name)}: <b>${mtPlata(a.n)}</b> <span class="mu">${sh(a.f)} ${esc(a.nota)}</span></span><button class="x" data-mt="delap" data-i="${m.id}" data-k="${k}" data-o="🗑" aria-label="Borrar aporte">🗑</button></div>`).join('')}</details>`:'');
 else body=ps.map(([k,s])=>`<div class="row" style="flex-wrap:nowrap;align-items:center"><button class="chip" data-mt="paso" data-i="${m.id}" data-k="${k}" aria-pressed="${!!s.by}">${s.by?'✓':'○'}</button><span data-mt="paso" data-i="${m.id}" data-k="${k}" style="flex:1;min-width:0;overflow-wrap:anywhere;cursor:pointer">${s.by?mtDot(s.by):''}<span style="${s.by?'text-decoration:line-through;opacity:.6':''}">${esc(s.t)}</span></span><button class="x" data-mt="delpaso" data-i="${m.id}" data-k="${k}" data-o="🗑" aria-label="Borrar paso">🗑</button></div>`).join('')
  +`<div class="row">${mtIn('s_'+m.id,'Nuevo paso')}<button data-mt="addpaso" data-i="${m.id}">Agregar</button></div>`;
 return `<div class="card mt">${di(m.img)?`<img class="mtimg" src="${esc(m.img)}" alt="">`:''}<div class="row" style="flex-wrap:nowrap;align-items:center">${mtIcon(m.id,m.emoji)}<b style="font-size:1.15rem;min-width:0;overflow-wrap:anywhere">${esc(m.nombre)}</b></div>${mtPick==m.id?iconPanel('zmt'):''}${m.fecha?`<div class="mu">Para el ${sh(m.fecha)} ${pd(m.fecha).getFullYear()}</div>`:''}
 <div class="mtbar"><i class="mty" style="width:${w(y)}%"></i><i class="mte" style="width:${w(e)}%"></i></div>
 <div><b>${pct}%</b> <span class="mu">${plata?mtPlata(y+e)+' de '+mtPlata(total):(y+e)+' de '+total+' pasos'}</span></div>
 <div class="mu">${mtDot('y')}${esc(PF('y').name)}: ${show(y)} &nbsp; ${mtDot('e')}${esc(PF('e').name)}: ${show(e)}</div>
 ${pct==100?`<div class="mtfin">${moodSvg(1,64)}<span>¡Lo lograron juntos!</span></div>`:''}${body}
 <div class="row"><button class="x" data-mt="del" data-i="${m.id}" data-o="Borrar meta">Borrar meta</button></div></div>`}
function metasV(){const f=mtNew;
 const form=f?`<div class="card mt"><b>Nueva meta</b><div class="row">${mtIcon('new',f.emoji)}${mtIn('f_n','Nombre (ej: viaje al sur)')}</div>${mtPick=='new'?iconPanel('zmt'):''}
 <div class="row">${[['plata','Juntar plata'],['pasos','Completar pasos']].map(([k,t])=>`<button class="chip ${f.tipo==k?'on':''}" data-mt="tipo" data-k="${k}">${t}</button>`).join('')}</div>
 ${f.tipo=='plata'?`<div class="row">${mtIn('f_o','Monto a juntar','inputmode="numeric"')}</div>`
 :f.pasos.map((t,j)=>`<div class="row" style="flex-wrap:nowrap;align-items:center"><span>○</span><span style="flex:1;min-width:0;overflow-wrap:anywhere">${esc(t)}</span><button class="x" data-mt="quitar" data-k="${j}" aria-label="Quitar paso">✕</button></div>`).join('')
 +`<div class="row">${mtIn('f_s','Escribe algo para tachar')}<button data-mt="nuevo">Agregar</button></div>`}
 <div class="row"><span class="mu">Fecha (opcional)</span>${mtIn('f_f','Fecha','type="date"')}<label class="chip" style="cursor:pointer">${f.img?'Cambiar foto':'Agregar foto'}<input id="mtfoto" type="file" accept="image/*" hidden></label></div>
 <div class="row"><button class="pri" data-mt="save">Crear meta</button><button data-mt="cancel">Cancelar</button></div></div>`:'<button class="pri" data-mt="new">+ Nueva meta</button>';
 return hd('Metas juntos')+form+(data.metas.length?data.metas.slice().sort((a,b)=>b.creada-a.creada).map(mtCard).join(''):'<p class="mu">Todavía no tienen metas. Creen la primera.</p>')}
/* cambia un solo campo, para no pisar lo que guardó la otra persona */
function mtSet(m,campo,k,v){if(D){const F=firebase.firestore.FieldValue;D.doc('metas/'+m.id).update({[campo+'.'+k]:v===null?F.delete():v}).catch(er)}
 else{const o={...m[campo]};if(v===null)delete o[k];else o[k]=v;m[campo]=o;render(1)}}
const mtClear=(...ids)=>ids.forEach(i=>{delete mtDraft[i];const el=$('#'+i);if(el)el.value=''});
document.addEventListener('input',e=>{if(e.target.matches('[data-mtin]'))mtDraft[e.target.id]=e.target.value});
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.k;if(V=='metas'&&k)mtDraft['o_'+k]=e.target.open},true);
document.addEventListener('change',async e=>{if(e.target.id!='mtfoto'||!e.target.files[0]||!mtNew)return;try{mtNew.img=await rzFit(e.target.files[0],700,150000);render(1)}catch(x){toast('No se pudo leer la foto')}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-mt]');if(!b)return;
 const a=b.dataset.mt,id=b.dataset.i,k=b.dataset.k,m=data.metas.find(x=>x.id==id),f=mtDraft;
 if(a=='pick'){mtPick=mtPick==id?'':id;render(1)}
 else if(a=='new'){mtPick='';mtNew={tipo:'plata',img:'',pasos:[]};render(1)}
 else if(a=='cancel'){mtNew=null;mtClear('f_n','f_o','f_f','f_s');render(1)}
 else if(a=='nuevo'){const t=(f.f_s||'').trim();if(!t)return;mtNew.pasos.push(t);mtClear('f_s');render(1);$('#f_s')?.focus()}
 else if(a=='quitar'){mtNew.pasos.splice(+k,1);render(1)}
 else if(a=='tipo'){mtNew.tipo=k;render(1)}
 else if(a=='save'){const nombre=(f.f_n||'').trim(),objetivo=mtNum(f.f_o),tipo=mtNew.tipo;
  if(!nombre||(tipo=='plata'&&!objetivo)){toast(tipo=='plata'?'Falta el nombre o el monto':'Falta el nombre');return}
  const o={nombre,tipo,objetivo,emoji:mtNew.emoji||'🎯',fecha:f.f_f||'',img:mtNew.img,aportes:{},pasos:{},creada:Date.now()};
  if(tipo=='pasos')[...mtNew.pasos,(f.f_s||'').trim()].filter(Boolean).forEach((t,j)=>o.pasos[U()]={t,by:'',o:Date.now()+j});
  mtNew=null;mtClear('f_n','f_o','f_f','f_s');put('metas',o);render(1)}
 else if(!m)return;
 else if(a=='del')sure(b,()=>del('metas',id));
 else if(a=='delap')sure(b,()=>mtSet(m,'aportes',k,null));
 else if(a=='delpaso')sure(b,()=>mtSet(m,'pasos',k,null));
 else if(!me){toast('Elige quién eres en Configuración')}
 else if(a=='aporte'){const n=mtNum(f['a_'+id]);if(!n){toast('Escribe un monto');return}
  const nota=(f['n_'+id]||'').trim();mtClear('a_'+id,'n_'+id);mtSet(m,'aportes',U(),{p:me,n,nota,f:today(),o:Date.now()});toast('Aporte guardado ✓')}
 else if(a=='addpaso'){const t=(f['s_'+id]||'').trim();if(!t)return;mtClear('s_'+id);mtSet(m,'pasos',U(),{t,by:'',o:Date.now()})}
 else if(a=='paso'){const s=m.pasos[k];mtSet(m,'pasos',k,{...s,by:s.by?'':me})}
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="zmt:"]');if(!b)return;const v=b.dataset.a.slice(4),id=mtPick;mtPick='';
 if(id=='new'&&mtNew){mtNew.emoji=v;render(1)}else if(data.metas.some(x=>x.id==id)){upd('metas',id,{emoji:v});render(1)}});
document.addEventListener('keydown',e=>{const i=e.target.id||'';if(e.key!='Enter'||!(i=='f_s'||i.startsWith('s_')))return;e.target.parentElement.querySelector('[data-mt]')?.click()});
/* botón en el inicio */
const mtHome=homeV;
homeV=function(){const t='<button class="tile card" data-a="go:metas"><i class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg></i><b>Metas juntos</b><span>Lo que queremos lograr</span></button>';
 return mtHome().replace('<button class="tile card" data-a="go:games"',x=>t+x)};
/* sincronización con Firebase */
const mtWait=setInterval(()=>{if(!D||mtSub)return;mtSub=1;clearInterval(mtWait);
 D.collection('metas').onSnapshot(s=>{data.metas=s.docs.map(d=>({id:d.id,...d.data()}));if(V=='metas'||V=='home')render()},er)},300);
