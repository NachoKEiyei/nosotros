/* módulo «calc» — se carga bajo demanda desde index.html */


/* ---- calculadora: química (principal) + otros cálculos ---- */
let clcS={t:'chem',v:{}};
const clcNum=x=>{x=String(x==null?'':x).trim().replace(/\s/g,'');if(!x)return NaN;
 if(/^-?\d{1,3}(\.\d{3})+$/.test(x))x=x.replace(/\./g,''); // 20.000 = veinte mil
 else if(x.includes(',')&&x.includes('.'))x=x.replace(/\./g,'').replace(',','.');
 else x=x.replace(',','.');
 return /^-?\d*\.?\d+$/.test(x)||/^-?\d+\.$/.test(x)?+x:NaN};
const clcFmt=n=>isFinite(n)?n.toLocaleString('es-CL',{maximumFractionDigits:2}):'—';
const clcGr=n=>n.toLocaleString('es-CL',{minimumFractionDigits:1,maximumFractionDigits:2});
const CLCT=[['notas','Notas por %'],['de','% de algo'],['qp','¿Qué %?'],['r3','Regla de tres']];
const CLCD={
 de:{h:'Saca el porcentaje de una cantidad.',f:[['a','Porcentaje (%)','10'],['b','Cantidad','25.000']],
  r:(a,b)=>[['El '+clcFmt(a)+'% de '+clcFmt(b),clcFmt(a/100*b)],['Sumándole el '+clcFmt(a)+'%',clcFmt(b*(1+a/100))],['Restándole el '+clcFmt(a)+'%',clcFmt(b*(1-a/100))]]},
 qp:{h:'Descubre qué porcentaje es una cantidad respecto del total.',f:[['a','Cantidad','30'],['b','Total','120']],
  r:(a,b)=>b?[[clcFmt(a)+' de '+clcFmt(b),clcFmt(a/b*100)+'%']]:null},
 r3:{h:'Regla de tres simple: si A equivale a B, ¿a cuánto equivale C?',f:[['a','A','4'],['b','equivale a B','60'],['c','C','10']],
  r:(a,b,c)=>a?[['C equivale a',clcFmt(b*c/a)]]:null}};
function clcRes(){
 const T=CLCD[clcS.t],v=clcS.v[clcS.t]||{},n=T.f.map(([id])=>clcNum(v[id]));
 if(n.some(x=>!isFinite(x)))return '<p class="sub" style="text-align:center">Escribe los valores para ver el resultado.</p>';
 const r=T.r(...n);
 if(!r)return '<p class="sub" style="text-align:center">Revisa los valores: no se puede dividir por cero.</p>';
 return r.map(([l,x])=>`<div class="card cr"><span>${esc(l)}</span><b>${esc(x)}</b></div>`).join('')}
/* notas por porcentajes */
const NTK='nos-notas';
let NT={rows:[{n:'',p:'20'},{n:'',p:'40'},{n:'',p:'40'}],meta:'4,0'};
try{const j=JSON.parse(localStorage.getItem(NTK)||'null');if(j&&Array.isArray(j.rows)&&j.rows.length)NT={rows:j.rows.slice(0,12).map(r=>({n:String(r.n||''),p:String(r.p||'')})),meta:String(j.meta||'4,0')}}catch(e){}
const ntSave=()=>{try{localStorage.setItem(NTK,JSON.stringify(NT))}catch(e){}};
function ntRes(){
 const rows=NT.rows.map(r=>({n:clcNum(r.n),p:clcNum(r.p)})),meta=clcNum(NT.meta),say=t=>`<p class="sub" style="text-align:center">${t}</p>`;
 if(rows.some(r=>!isFinite(r.p)||r.p<=0))return say('Escribe el porcentaje que vale cada nota.');
 const sum=a=>a.reduce((x,y)=>x+y,0),P=sum(rows.map(r=>r.p)),done=rows.filter(r=>isFinite(r.n)),pend=rows.filter(r=>!isFinite(r.n)),Pd=sum(done.map(r=>r.p)),Pp=sum(pend.map(r=>r.p)),S=sum(done.map(r=>r.n*r.p));
 let h='';
 if(Math.abs(P-100)>.01)h+=`<p class="sub" style="text-align:center;color:var(--no)">Los porcentajes suman ${clcFmt(P)}% (deberían sumar 100%). Igual calculo con lo que pusiste.</p>`;
 if(!done.length)return h+say('Escribe al menos una nota para ver el resultado.');
 const card=(l,x,s)=>`<div class="card cr"><span>${l}${s?`<br><small class="mu">${s}</small>`:''}</span><b>${esc(x)}</b></div>`,r1=n=>clcGr(Math.round(n*10)/10);
 if(!pend.length){const f=S/P;h+=card('Nota final',clcGr(f),'≈ '+r1(f)+' redondeada a un decimal');
  if(isFinite(meta))h+=`<p class="sub" style="text-align:center">${f>=meta-1e-9?'✓ Llegas a la meta de '+clcGr(meta):'No llegas a la meta de '+clcGr(meta)}</p>`;return h}
 const cur=S/Pd;h+=card('Promedio de lo que llevas','' +clcGr(cur),clcFmt(Pd)+'% evaluado hasta ahora');
 if(isFinite(meta)){const need=(meta*P-S)/Pp,sh=pend.length>1?`en cada una de las ${pend.length} notas que faltan (${clcFmt(Pp)}% en total)`:`en la nota que falta (${clcFmt(Pp)}%)`;
  if(need>7)h+=card('Necesitas más de 7,0',clcGr(need),'No alcanza ni con un 7,0 '+sh);
  else if(need<=1)h+=card('Meta asegurada','✓','Aunque saques 1,0 '+sh+' llegas a '+clcGr(meta));
  else h+=card('Necesitas sacar al menos',clcGr(need),sh+' para llegar a '+clcGr(meta))}
 return h}
function ntV(){
 return `<div class="card"><p class="sub" style="margin:0 0 6px">Escribe cada nota y cuánto vale. Deja en blanco la que aún no tienes para ver cuánto necesitas sacar.</p>${NT.rows.map((r,i)=>`<div class="row nrow"><span class="mu" style="min-width:58px">Nota ${i+1}</span><input data-nn="${i}" inputmode="decimal" autocomplete="off" placeholder="Nota" value="${esc(r.n)}"><input data-np="${i}" inputmode="decimal" autocomplete="off" placeholder="%" value="${esc(r.p)}"><span class="mu">%</span></div>`).join('')}<div class="row" style="margin-top:10px"><button data-a="znadd:">+ Agregar nota</button><button data-a="znrm:">Quitar última</button><button data-a="znclr:">Borrar notas</button></div><label class="clb">Nota que quieres tener (meta)<input data-nm inputmode="decimal" autocomplete="off" value="${esc(NT.meta)}"></label></div><div id="cres">${ntRes()}</div>`}
/* química (principal) */
let qAns='0',qLB=null;
const QM={H:1.008,He:4.0026,Li:6.94,Be:9.012,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Ne:20.18,Na:22.99,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,Ar:39.948,K:39.098,Ca:40.078,Cr:51.996,Mn:54.938,Fe:55.845,Co:58.933,Ni:58.693,Cu:63.546,Zn:65.38,Br:79.904,Ag:107.87,Sn:118.71,I:126.9,Ba:137.33,Au:196.97,Hg:200.59,Pb:207.2};
function qParse(s){let i=0;const qNum=()=>{const m=/^\d+/.exec(s.slice(i));if(m){i+=m[0].length;return +m[0]}return 1};
function grp(){const o={};while(i<s.length){const c=s[i];if(c=='('||c=='['){i++;const g=grp(),n=qNum();for(const k in g)o[k]=(o[k]||0)+g[k]*n}else if(c==')'||c==']'){i++;return o}else{const m=/^[A-Z][a-z]?/.exec(s.slice(i));if(!m)throw Error('Fórmula no válida: '+s);i+=m[0].length;if(!(m[0] in QM))throw Error('Elemento desconocido: '+m[0]);const n=qNum();o[m[0]]=(o[m[0]]||0)+n}}return o}
return grp()}
const qMm=o=>Object.keys(o).reduce((a,k)=>a+QM[k]*o[k],0);
const qFm=n=>!isFinite(n)?'—':(n!==0&&(Math.abs(n)>=1e6||Math.abs(n)<1e-3))?n.toExponential(4).replace(/e\+?(-?\d+)/,' ×10^$1'):String(+n.toPrecision(7));
const qSteps=(f,o)=>`${esc(f)}: ${Object.keys(o).map(k=>`${o[k]}×${QM[k]} (${k})`).join(' + ')} = <b>${qFm(qMm(o))} g/mol</b>`;
function qBal(sid='q_eq',oid='q_eqo'){qLB=null;const out=$('#'+oid);try{const raw=$('#'+sid).value.trim(),sd=raw.split(/=>|->|→|⇒|=/);if(sd.length!=2)throw Error('Usa una flecha o «=» entre reactivos y productos.');
const sp=sd.map(x=>x.split('+').map(t=>t.trim().replace(/^\d+\s*/,'')).filter(Boolean)),all=[...sp[0],...sp[1]],L=sp[0].length,ps=all.map(qParse);
const els=[...new Set(ps.flatMap(o=>Object.keys(o)))],A=els.map(e=>ps.map((o,j)=>(o[e]||0)*(j<L?1:-1))),n=all.length,piv=[];let r=0;
for(let c=0;c<n&&r<A.length;c++){let b=r;for(let k=r;k<A.length;k++)if(Math.abs(A[k][c])>Math.abs(A[b][c]))b=k;if(Math.abs(A[b][c])<1e-9)continue;[A[r],A[b]]=[A[b],A[r]];const d=A[r][c];A[r]=A[r].map(v=>v/d);for(let k=0;k<A.length;k++)if(k!=r){const f=A[k][c];A[k]=A[k].map((v,j)=>v-f*A[r][j])}piv.push(c);r++}
const free=[...Array(n).keys()].filter(c=>!piv.includes(c));if(free.length!=1)throw Error(free.length?'La ecuación tiene varias soluciones posibles; revisa las especies.':'No se puede balancear: revisa que los elementos coincidan en ambos lados.');
const x=Array(n).fill(0);x[free[0]]=1;piv.forEach((c,k)=>x[c]=-A[k][free[0]]);let co=null;
for(let k=1;k<=500&&!co;k++)if(x.every(v=>Math.abs(v*k-Math.round(v*k))<1e-6))co=x.map(v=>Math.round(v*k));
if(!co||co.some(v=>v<=0))throw Error('No se encontró un balance con coeficientes enteros positivos.');
const sidef=(a,b)=>all.slice(a,b).map((f,i)=>(co[a+i]>1?co[a+i]+' ':'')+f).join(' + '),res=sidef(0,L)+' → '+sidef(L,n),V='abcdefghijklmnopqrstuvwxyz';
const eqs=els.map(e=>{const t=(a,b)=>{const z=[];for(let j=a;j<b;j++)if(ps[j][e])z.push((ps[j][e]>1?ps[j][e]:'')+V[j]);return z.join(' + ')};return `${e}: ${t(0,L)} = ${t(L,n)}`});
qLB={all,L,ps,co,res};const cnt=(a,b,e)=>{let s=0;for(let j=a;j<b;j++)s+=(ps[j][e]||0)*co[j];return s},sm=(a,b)=>{let s=0;for(let j=a;j<b;j++)s+=qMm(ps[j])*co[j];return s};
out.innerHTML=`<div class="card"><h2 class="mono" style="margin:0">${esc(res)}</h2></div><p>Masas molares: ${all.map((f,j)=>esc(f)+' = '+qFm(qMm(ps[j]))+' g/mol').join(' · ')}</p><details><summary>Ver paso a paso</summary><ol><li>Reactivos: ${esc(sp[0].join(', '))}. Productos: ${esc(sp[1].join(', '))}. A cada especie se le asigna una letra (${all.map((f,j)=>V[j]+'='+esc(f)).join(', ')}).</li><li>Se plantea un balance por elemento (átomos a la izquierda = átomos a la derecha):<br><span class="mono">${eqs.join('<br>')}</span></li><li>Se resuelve el sistema por eliminación de Gauss y se escalan los resultados al menor conjunto de enteros: <span class="mono">${all.map((f,j)=>V[j]+'='+co[j]).join(', ')}</span>.</li><li>Verificación:<br>${els.map(e=>`${e}: ${cnt(0,L,e)} = ${cnt(L,n,e)} ✔`).join('<br>')}</li><li>Conservación de masa: ${qFm(sm(0,L))} g = ${qFm(sm(L,n))} g</li><li>Masas molares:<br>${all.map((f,j)=>qSteps(f,ps[j])).join('<br>')}</li></ol></details>`}catch(e){out.innerHTML=`<p style="color:var(--no)">${esc(e.message)}</p>`}}
function qConv(){const out=$('#q_cvo');try{const f=$('#q_cf').value.trim(),v=parseFloat($('#q_cn').value.replace(',','.')),u=$('#q_cu').value,Vl=parseFloat($('#q_cv').value.replace(',','.'));const o=qParse(f),m=qMm(o),NA=6.022e23;
if(isNaN(v))throw Error('Ingresa una cantidad.');const n=u=='g'?v/m:u=='mol'?v:v/NA,g=n*m,p=n*NA;
out.innerHTML=`<div class="card">Masa molar de ${esc(f)}: <b>${qFm(m)} g/mol</b><br>Masa: <b>${qFm(g)} g</b><br>Moles: <b>${qFm(n)} mol</b><br>Partículas: <b>${qFm(p)}</b>${Vl>0?`<br>Molaridad: <b>${qFm(n/Vl)} mol/L</b>`:''}</div><details><summary>Ver paso a paso</summary><ol><li>${qSteps(f,o)}</li><li>${u=='g'?`n = m / M = ${qFm(v)} / ${qFm(m)} = ${qFm(n)} mol`:u=='mol'?`n = ${qFm(v)} mol (dato)`:`n = partículas / N<sub>A</sub> = ${qFm(v)} / 6.022×10^23 = ${qFm(n)} mol`}</li><li>m = n × M = ${qFm(n)} × ${qFm(m)} = ${qFm(g)} g</li><li>partículas = n × N<sub>A</sub> = ${qFm(n)} × 6.022×10^23 = ${qFm(p)}</li>${Vl>0?`<li>M = n / V = ${qFm(n)} / ${qFm(Vl)} = ${qFm(n/Vl)} mol/L</li>`:''}</ol></details>`}catch(e){out.innerHTML=`<p style="color:var(--no)">${esc(e.message)}</p>`}}
const qNum=id=>parseFloat(($(id).value||'').replace(',','.'));
function qSto(){const out=$('#q_sto');qBal('q_se','q_sbo');if(!qLB){out.innerHTML='';return}
try{const{all,L,ps,co}=qLB,k=all.findIndex(f=>f.toLowerCase()===$('#q_sk').value.trim().toLowerCase());if(k<0)throw Error('Escribe una especie de la ecuación, tal como aparece.');
const v=qNum('#q_sq'),u=$('#q_su').value,y=(qNum('#q_sy')||100)/100;if(isNaN(v))throw Error('Ingresa la cantidad conocida.');
const nk=u=='g'?v/qMm(ps[k]):v,rows=all.map((f,j)=>{let n=nk*co[j]/co[k];if(j>=L)n*=y;return{f,j,n,m:qMm(ps[j]),g:n*qMm(ps[j])}});
out.innerHTML=`<table><tr><th>Especie</th><th>Moles</th><th>Gramos</th></tr>${rows.map(x=>`<tr><td>${esc(x.f)}</td><td>${qFm(x.n)}</td><td>${qFm(x.g)}</td></tr>`).join('')}</table>${y!=1?`<p class="mu">Rendimiento ${qFm(y*100)}% aplicado a los productos.</p>`:''}<details><summary>Ver paso a paso</summary><ol><li>${u=='g'?`Moles conocidos: n = m / M = ${qFm(v)} / ${qFm(qMm(ps[k]))} = ${qFm(nk)} mol de ${esc(all[k])}`:`Moles conocidos: ${qFm(nk)} mol de ${esc(all[k])}`}</li><li>Razón molar con los coeficientes: n(X) = n(conocida) × coef(X) / ${co[k]}</li>${rows.map(x=>`<li>${esc(x.f)}: n = ${qFm(nk)} × ${co[x.j]}/${co[k]}${x.j>=L&&y!=1?' × '+qFm(y):''} = ${qFm(x.n)} mol; m = n × M = ${qFm(x.n)} × ${qFm(x.m)} = ${qFm(x.g)} g</li>`).join('')}</ol></details>`}catch(e){out.innerHTML=`<p style="color:var(--no)">${esc(e.message)}</p>`}}
function qDose(){const o=$('#q_dso'),d=qNum('#q_dd'),w=qNum('#q_dw'),c=qNum('#q_dc'),f=qNum('#q_df');if(isNaN(d)||isNaN(w)){o.innerHTML='<p style="color:var(--no)">Ingresa dosis (mg/kg) y peso (kg).</p>';return}
const mg=d*w,ml=c>0?mg/c:null,dia=f>0?mg*f:null;o.innerHTML=`<div class="card">Dosis por toma: <b>${qFm(mg)} mg</b>${ml!=null?`<br>Volumen por toma: <b>${qFm(ml)} mL</b>`:''}${dia!=null?`<br>Total al día: <b>${qFm(dia)} mg</b>${c>0?` (${qFm(dia/c)} mL)`:''}`:''}</div><details><summary>Ver paso a paso</summary><ol><li>Dosis = ${qFm(d)} mg/kg × ${qFm(w)} kg = ${qFm(mg)} mg</li>${ml!=null?`<li>Volumen = dosis / concentración = ${qFm(mg)} / ${qFm(c)} = ${qFm(ml)} mL</li>`:''}${dia!=null?`<li>Total diario = ${qFm(mg)} × ${qFm(f)} tomas = ${qFm(dia)} mg</li>`:''}</ol></details><p class="mu">Contrasta siempre con la indicación médica y la etiqueta del producto.</p>`}
function qDil(){const o=$('#q_dlo'),a=['#q_c1','#q_v1','#q_c2','#q_v2'].map(qNum),e=a.map(isNaN).filter(Boolean).length;if(e!=1){o.innerHTML='<p style="color:var(--no)">Deja vacío exactamente un campo.</p>';return}
let[c1,v1,c2,v2]=a,t,st;if(isNaN(c1)){c1=c2*v2/v1;t='C1';st=`C1 = C2 × V2 / V1 = ${qFm(c2)} × ${qFm(v2)} / ${qFm(v1)} = ${qFm(c1)}`}else if(isNaN(v1)){v1=c2*v2/c1;t='V1';st=`V1 = C2 × V2 / C1 = ${qFm(c2)} × ${qFm(v2)} / ${qFm(c1)} = ${qFm(v1)}`}else if(isNaN(c2)){c2=c1*v1/v2;t='C2';st=`C2 = C1 × V1 / V2 = ${qFm(c1)} × ${qFm(v1)} / ${qFm(v2)} = ${qFm(c2)}`}else{v2=c1*v1/c2;t='V2';st=`V2 = C1 × V1 / C2 = ${qFm(c1)} × ${qFm(v1)} / ${qFm(c2)} = ${qFm(v2)}`}
o.innerHTML=`<div class="card">${t} = <b>${qFm({C1:c1,V1:v1,C2:c2,V2:v2}[t])}</b>${v2>v1?`<br>Diluyente a agregar (V2 − V1): <b>${qFm(v2-v1)}</b>`:''}</div><details><summary>Ver paso a paso</summary><ol><li>Se conserva la cantidad de soluto: C1 × V1 = C2 × V2</li><li>${st}</li></ol></details>`}
function qCalc(){const d=$('#q_cd');let e=d.value.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\^/g,'**').replace(/,/g,'.').replace(/Ans/g,'('+qAns+')');
try{if(!/^[0-9+\-*\/().eE\s]*$/.test(e))throw 0;const r=Function('"use strict";return ('+e+')')();if(typeof r!='number'||!isFinite(r))throw 0;qAns=String(r);d.value=qFm(r).replace(' ×10^','×10^')}catch(x){d.value='Error'}}

function qPct(){const v=qNum('#q_pc');$('#q_pco').innerHTML=isNaN(v)?'':`<div class="card">${qFm(v)}% p/v = <b>${qFm(v*10)} mg/mL</b> (1 g en 100 mL = 1.000 mg / 100 mL)</div>`}
const qS={v:{},o:{}};
const qv=(id,d)=>qS.v[id]!=null?qS.v[id]:d,qo=id=>qS.o[id]||'';
const qOUT=['q_eqo','q_cvo','q_sbo','q_sto','q_dso','q_dlo','q_pco'];
const qKeep=()=>qOUT.forEach(i=>{const e=$('#'+i);if(e)qS.o[i]=e.innerHTML});
const qi=(id,d,ph)=>`<input id="${id}" value="${esc(qv(id,d))}" placeholder="${esc(ph||'')}" autocomplete="off">`;
const qsel=(id,o,d)=>`<select id="${id}">${o.map(([v,t])=>`<option value="${v}"${qv(id,d)==v?' selected':''}>${t}</option>`).join('')}</select>`;
function qKey(v){const d=$('#q_cd');if(!d)return;if(v=='C')d.value='';else if(v=='⌫')d.value=d.value.slice(0,-1);else if(v=='=')qCalc();else{if(d.value=='Error')d.value='';d.value+=v}qS.v.q_cd=d.value}
function qView(){
 const B=['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','(',')','+','^','×10^','C','6.022×10^23','Ans','⌫','='],h=t=>`<h3 style="margin:0 0 8px;font-size:1.05rem">${t}</h3>`;
 return `<div class="qc"><div class="card"><input id="q_cd" class="qd" value="${esc(qv('q_cd',''))}" placeholder="0" inputmode="decimal" autocomplete="off"><div class="kp">${B.map(b=>`<button data-a="zk:${b}"${b=='='?' class="pri"':''}>${b}</button>`).join('')}</div><p class="mu" style="margin:8px 0 0">«6.022×10^23» inserta el número de Avogadro. «×10^» sirve para notación científica.</p></div>
<div class="card">${h('Balancear ecuación')}<input id="q_eq" style="width:100%" value="${esc(qv('q_eq','C2H6 + O2 = CO2 + H2O'))}" placeholder="Ej: Fe + O2 -> Fe2O3"><div class="row" style="margin-top:8px"><button class="pri" data-a="zqbal:">Balancear</button></div><div id="q_eqo">${qo('q_eqo')}</div></div>
<div class="card">${h('Masa molar y conversiones')}<div class="row">${qi('q_cf','H2SO4','Fórmula')}${qi('q_cn','10','Cantidad')}${qsel('q_cu',[['g','gramos'],['mol','moles'],['p','partículas']],'g')}${qi('q_cv','','Volumen (L) opc.')}</div><div class="row" style="margin-top:8px"><button class="pri" data-a="zqconv:">Calcular</button></div><div id="q_cvo">${qo('q_cvo')}</div></div>
<div class="card">${h('Estequiometría')}<input id="q_se" style="width:100%" value="${esc(qv('q_se','C2H6 + O2 = CO2 + H2O'))}"><div class="row" style="margin-top:8px">${qi('q_sk','C2H6','Especie')}${qi('q_sq','10','Cantidad')}${qsel('q_su',[['g','gramos'],['mol','moles']],'g')}${qi('q_sy','','Rendimiento % (100)')}</div><div class="row" style="margin-top:8px"><button class="pri" data-a="zqsto:">Calcular todas las especies</button></div><div id="q_sbo">${qo('q_sbo')}</div><div id="q_sto">${qo('q_sto')}</div></div>
<div class="card">${h('Dosis por peso')}<div class="row">${qi('q_dd','','mg/kg')}${qi('q_dw','','Peso (kg)')}${qi('q_dc','','Concentración mg/mL')}${qi('q_df','','Tomas al día')}</div><div class="row" style="margin-top:8px"><button class="pri" data-a="zqdose:">Calcular</button></div><div id="q_dso">${qo('q_dso')}</div></div>
<div class="card">${h('Dilución (C1·V1 = C2·V2)')}<div class="row">${qi('q_c1','','C1')}${qi('q_v1','','V1')}${qi('q_c2','','C2')}${qi('q_v2','','V2')}</div><p class="mu" style="margin:8px 0">Deja vacío el dato que buscas. Usa las mismas unidades en C1 y C2, y en V1 y V2.</p><button class="pri" data-a="zqdil:">Calcular</button><div id="q_dlo">${qo('q_dlo')}</div></div>
<div class="card">${h('% p/v a mg/mL')}<div class="row">${qi('q_pc','','% p/v')}<button class="pri" data-a="zqpct:">Convertir</button></div><div id="q_pco">${qo('q_pco')}</div></div></div>`}
function clcV(){
 const chip=(k,n)=>`<button class="chip${clcS.t==k?' on':''}" data-a="zct:${k}">${n}</button>`,
 top=`<div class="gt">${chip('chem','🧪 Química')}<span class="mu" style="align-self:center;white-space:nowrap;padding:0 6px">Otros cálculos:</span>${CLCT.map(([k,n])=>chip(k,n)).join('')}</div>`;
 if(clcS.t=='chem')return hd('Calculadora química',1)+top+qView();
 if(clcS.t=='notas')return hd('Notas por porcentajes',1)+top+ntV();
 const T=CLCD[clcS.t]||CLCD.de,v=clcS.v[clcS.t]||{};
 return hd('Calculadora',1)+top+`<div class="card"><p class="sub" style="margin:0 0 4px">${T.h}</p>${T.f.map(([id,l,ph])=>`<label class="clb">${l}<input data-c="${id}" inputmode="decimal" autocomplete="off" placeholder="Ej: ${ph}" value="${esc(v[id]!=null?v[id]:'')}"></label>`).join('')}<p class="mu" style="margin:10px 0 0">Para decimales usa coma (por ejemplo 2,5).</p></div><div id="cres">${clcRes()}</div>`}
document.addEventListener('input',e=>{const el=e.target;if(V!='calc'||!el.dataset)return;
 if(el.dataset.c){(clcS.v[clcS.t]=clcS.v[clcS.t]||{})[el.dataset.c]=el.value;const r=$('#cres');if(r)r.innerHTML=clcRes()}
 else if(el.dataset.nn!=null||el.dataset.np!=null||el.dataset.nm!=null){if(el.dataset.nn!=null)NT.rows[+el.dataset.nn].n=el.value;else if(el.dataset.np!=null)NT.rows[+el.dataset.np].p=el.value;else NT.meta=el.value;ntSave();const r=$('#cres');if(r)r.innerHTML=ntRes()}
 else if(el.id&&el.id.startsWith('q_'))qS.v[el.id]=el.value});
document.addEventListener('change',e=>{const el=e.target;if(V=='calc'&&el.id&&el.id.startsWith('q_'))qS.v[el.id]=el.value});
document.addEventListener('keydown',e=>{if(V=='calc'&&e.key=='Enter'&&e.target.id=='q_cd'){qCalc();qS.v.q_cd=e.target.value}});
