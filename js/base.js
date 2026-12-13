/* ---- módulos: lo pesado se carga solo cuando se usa (la configuración, el tema y los datos son los mismos porque todo vive en la misma página) ---- */
const MODS={juegos:{js:'js/juegos.js?v=5',css:'css/juegos.css?v=5'},calc:{js:'js/calc.js?v=1',css:'css/calc.css?v=1'},bano:{js:'js/bano.js?v=1',css:'css/bano.css?v=1'}};
const modP={};
function loadMod(n){if(modP[n])return modP[n];const m=MODS[n];if(!m)return Promise.reject(new Error('mod '+n));
 return modP[n]=new Promise((ok,no)=>{let k=0;const need=m.css?2:1,done=()=>{if(++k==need)ok()},fail=()=>{delete modP[n];no(new Error('mod '+n))};
  const s=document.createElement('script');s.src=m.js;s.onload=done;s.onerror=fail;document.head.appendChild(s);
  if(m.css){const l=document.createElement('link');l.rel='stylesheet';l.href=m.css;l.onload=done;l.onerror=done;document.head.appendChild(l)}})}
const modView=n=>{loadMod(n).then(()=>render(1)).catch(()=>{try{toast('No se pudo cargar esta sección. Revisa tu conexión')}catch(e){}});return '<p class="g-st" style="margin-top:40px">Cargando…</p>'};
const modCall=(n,f,a)=>loadMod(n).then(()=>{if(window[f]&&window[f].__stub)throw new Error('falta '+f);return window[f](...a)}).catch(e=>{try{toast('No se pudo cargar. Revisa tu conexión')}catch(x){}console.warn(e)});
function openGame(...a){return modCall('juegos','openGame',a)}openGame.__stub=1;
function fishInfo(...a){return modCall('juegos','fishInfo',a)}fishInfo.__stub=1;
function gameV(){return modView('juegos')}gameV.__stub=1;
function clcV(){return modView('calc')}clcV.__stub=1;
function kmBath(...a){return modCall('bano','kmBath',a)}kmBath.__stub=1;

const $=s=>document.querySelector(s),U=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okUrl=u=>/^https:\/\//i.test(u||'')?u:'';
const THEMES={pastel:['Pastel clásico','#e88fab','#b3a1e3'],popsuave:['Pop noventero suave','#c97a9c','#6f8fc9'],popfuerte:['Pop noventero fuerte','#e8175d','#1d4ed8'],crema:['Editorial crema','#a86c50','#d8c3a5'],nocherosa:['Noche rosa','#f08fba','#9b7fd8'],naranja:['Naranja atardecer','#d9540f','#f2a01f'],verde:['Verde bosque','#2f7a4f','#9bb83a'],oscuro:['Modo oscuro','#5f5f63','#8f8f92']},BGS={degradado:'Degradado',liso:'Liso',estrellas:'Puntos',corazones:'Corazones'};
const BASE=[
 {id:'b-pag',emoji:'🎂',title:'Feliz cumpleaños',desc:'Sorpresa de cumpleaños: estrella, cartas, fotos, certificado y juego',url:'https://nachokeiyei.github.io/pag/',base:1},
 {id:'b-love',emoji:'💗',title:'¿Me amas?',desc:'Mensaje de aniversario con contador de días juntos',url:'https://nachokeiyei.github.io/love/',base:1},
 {id:'b-amarilla',emoji:'🌼',title:'Flores amarillas',desc:'Corazón de flores amarillas con un mensaje para ti',url:'https://nachokeiyei.github.io/amarilla/',base:1},
 {id:'b-liked',emoji:'🌌',title:'Todo lo que me gusta de ti',desc:'Un pequeño universo con recuerdos y una puerta secreta',url:'https://nachokeiyei.github.io/liked/',base:1},
 {id:'b-navidad',emoji:'🎄',title:'Feliz Navidad',desc:'Calendario de adviento: una sorpresa cada día hasta Navidad',url:'https://nachokeiyei.github.io/navidad/',base:1,unlock:'2026-12-01'}
];
const locked=p=>!!(p&&p.unlock&&today()<p.unlock);
const PIDX={
 'b-pag':{kw:'cumpleaños cumple estrella certificado fotos secretas vales razones juego trivia mapa carta aniversario predicción ecuación del amor amanecer',text:`Feliz cumpleaños, Fer. Toca la estrella, arranca el sello. Encontraste la estrella: planeo pasar toda mi vida contigo, amor. Gracias por aparecer en mi vida, espero celebrar todos tus cumpleaños juntos. Fotos secretas. El destino dice… predicción del amor. Certificado de amor: oficialmente la persona más importante de mi vida. Corazones tocados, tiempo juntos. Ecuación del amor: corazones por segundos juntos, esta es la cantidad de amor que siento por ti, amor. Un nuevo amanecer: que este sea el primero de muchos amaneceres juntos, mi amor. Hoy es tu día, y quería dejarte algo especial. Para ti, amor: feliz cumpleaños, que la pases lo mejor en tu día especial, ya cumples 20 años, tus estudios, gracias a esto nos pudimos conocer, fue mi mejor decisión haberte hablado, cada día te vuelves más hermosa para mis ojos, una película infinita para capturar cada momento del día junto a ti, me vuelves loco, eres la persona más importante para mí, te amo, muak. PD: hay un mensaje escondido por ahí. Nuestros momentos: nuestra primera foto juntos, mi primer regalo, nuestro primer aniversario, qué hermosos, me encanta esta foto. Dónde empezamos: mapa del CFT San Agustín en Talca, 03 de julio el día que empezamos. Nuestro mapa: primera vez que hablamos 26 de marzo, oficializamos 03 de julio, hoy. Mensaje de voz, escúchame. Razones para amarte. Vales para canjear: una cita sorpresa elegida por mí, el postre que tú quieras cuando quieras, una escapada solo nosotros dos, vemos la película que tú quieras, voy donde quieras y hacemos lo que quieras. Antes de irte: un juego rápido, trivia de cinco preguntas sobre cuándo oficializamos, la primera película que vimos, mi comida favorita, dónde fue la primera vez que hablamos y lo que más amo hacer contigo. Me conoces perfecto, gracias por ser tú, feliz cumpleaños, amor.`},
 'b-love':{kw:'aniversario me amas contador días juntos canción 3 de julio',text:`¿Me amas? Sí o No. Feliz aniversario, mi amor. Gracias por aparecer en mi vida y estar conmigo día a día. Cada momento contigo se siente como el lugar al que siempre quise pertenecer. Me haces el hombre más feliz del mundo entero. Gracias por tu paciencia, tu cariño y por elegirme una y otra vez. Contigo he aprendido lo que es amar de verdad, sin miedo y sin medida. Ojalá podamos estar juntos hasta el fin de los fines. Juntos desde el 3 de julio: días, horas, minutos y segundos. Canción.`},
 'b-amarilla':{kw:'flores amarillas girasol corazón carta canción día de las flores amarillas',text:`Corazón de flores amarillas. Toca para iniciar. Feliz Día de las Flores Amarillas. Para ti mi amor: hay personas que llegan y sin darse cuenta hacen que muchos de tus días cambien de color. Eso es lo que haces para mí todos los días, mi amor. Muak. Te amo muchísimo. Gracias por cada momento compartido, por las risas y por estar ahí incluso en lo más simple. Quiero que sepas cuánto vales y cuánto significas para mí. Canción de Flores Amarillas.`},
 'b-liked':{kw:'universo puerta recuerdos letras cifradas estrellas carta flor amarilla universo rojo',text:`Todo lo que me gusta de ti. Cargando nuestro amor. Toca el pequeño universo rosa. Tres instantes de nuestra historia, toca las estrellas azules. Para ti: hay personas que llegan y, sin darse cuenta, hacen que muchos de tus días sean mejores. Así eres tú para mí. Gracias por cada momento compartido, por las risas y por estar ahí incluso en lo simple. Que esta flor amarilla te recuerde, hoy y siempre, lo especial que eres. Leer tu carta. Una puerta para ti: necesitas encontrar las letras cifradas escondidas en los recuerdos, descifrar. La persona más especial para mí. La puerta lleva a otro universo, ¿entramos? Ir al nuevo universo. Volver al universo rojo. Nuestros recuerdos: gira para elegir una página. Viajando a nuestro siguiente universo.`}
};
const WHO={e:'💗 Ella',y:'💙 Él',a:'💞 Ambos'};
let md=null,mm=null,vt=null,logoN=0,lt=0,started=0,D=null,V='home',cat=null,ed=null,frame=null,fext='',sid=null,sd=null,plf='todos',sid2=null,stab='todo',rtn=null,rl=null,cs=null,ev=null,fw='',q='',pend=0;
const data={cats:[],items:[],projects:[],soon:[],stickers:[],placed:[],profiles:[],spots:[],secrets:[],events:[],memories:[],letters:[]};
let pref={theme:matchMedia('(prefers-color-scheme:dark)').matches?'oscuro':'pastel',bg:'degradado',size:'normal',bgImg:'',bgUrl:''};
try{Object.assign(pref,JSON.parse(localStorage.getItem('nos-pref')||'{}'))}catch(e){}
function applyPref(){const r=document.documentElement,u=pref.bgImg||pref.bgUrl;if(!THEMES[pref.theme])pref.theme='pastel';if(pref.bg=='imagen'&&!u)pref.bg='degradado';r.dataset.theme=pref.theme;r.dataset.bg=pref.bg;r.dataset.size=pref.size||'normal';if(u)r.style.setProperty('--bgimg','url("'+u.replace(/["\\\n]/g,'')+'")');try{localStorage.setItem('nos-pref',JSON.stringify(pref))}catch(e){}
 const cs=getComputedStyle(r),g=k=>cs.getPropertyValue(k).trim(),hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(v*t+hx(b)[i]*(1-t)).toString(16).padStart(2,'0')).join(''),tc=document.querySelector('meta[name=theme-color]');
 try{if(tc)tc.content=pref.bg=='degradado'?mx(mx(g('--ac'),g('--ac2'),.85),g('--bg'),.24):(g('--bg')||'#fff5f7')}catch(e){}}
/* ---- Sonidos suaves y vibración (se pueden apagar en Configuración) ---- */
let SND=1,VIB=1;try{SND=localStorage.getItem('nos-snd')!='0';VIB=localStorage.getItem('nos-vib')!='0'}catch(e){}
let _ac=null;
function _ctx(){if(!SND)return null;try{if(!_ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;_ac=new C()}if(_ac.state=='suspended')_ac.resume();return _ac}catch(e){return null}}
function _tone(f,t0,d,type,v,f2){const c=_ctx();if(!c)return;const t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.06,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.04)}
const SFX={
 tap:()=>_tone(560,0,.05,'sine',.022),
 pop:()=>_tone(380,0,.11,'sine',.05,720),
 wow:()=>_tone(480,0,.2,'sine',.05,900),
 eat:()=>{_tone(300,0,.08,'triangle',.06,200);_tone(280,.13,.08,'triangle',.06,190);_tone(320,.26,.08,'triangle',.05,210)},
 coin:()=>{_tone(880,0,.08,'sine',.05);_tone(1320,.07,.14,'sine',.045)},
 claim:()=>[660,880,1100].forEach((f,i)=>_tone(f,i*.08,.16,'sine',.05)),
 win:()=>[523,659,784,1047].forEach((f,i)=>_tone(f,i*.09,.2,'sine',.05)),
 bite:()=>{_tone(620,0,.06,'square',.025);_tone(820,.09,.06,'square',.025)},
 splash:()=>_tone(260,0,.18,'sine',.045,110),
 jump:()=>_tone(300,0,.13,'sine',.045,640),
 hit:()=>_tone(170,0,.2,'sawtooth',.035,70)};
const sfx=n=>{try{SFX[n]&&SFX[n]()}catch(e){}};
const vib=p=>{try{if(VIB&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
document.addEventListener('pointerdown',e=>{_ctx();const b=e.target.closest&&e.target.closest('button,[data-a]');if(b&&!b.closest('.kmfrog')){sfx('tap');vib(5)}},true);
let tt;const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';document.body.appendChild(e)}e.textContent=t;e.style.display='block';clearTimeout(tt);tt=setTimeout(()=>{e.style.display='none'},6000)};
const er=e=>toast('No se pudo guardar'+(e&&(e.code||e.message)?' ('+(e.code||e.message)+')':''));
const put=(n,o)=>{if(D)return pack(o).then(x=>D.collection(n).add(x)).catch(er);data[n].push({id:U(),...o});render(1)};
const upd=(n,id,o)=>{if(D)return pack(o).then(x=>D.doc(n+'/'+id).update(x)).catch(er);Object.assign(data[n].find(x=>x.id==id)||{},o);render(1)};
const del=(n,id)=>{if(D)return D.doc(n+'/'+id).delete().catch(er);data[n]=data[n].filter(x=>x.id!=id);render(1)};
function delCat(id){data.cats.filter(c=>c.parent==id).forEach(c=>delCat(c.id));data.items.filter(i=>i.cat==id).forEach(i=>del('items',i.id));del('cats',id)}
const hd=(t,b)=>`<div class="top"><button class="bk" data-a="${b?'up:':'go:home'}" aria-label="Volver">${IC.back}</button><h1>${t}</h1></div>`;
const val=id=>($('#'+id)?.value||'').trim();

const IC={};[['search','<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'],['projects','<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-4.5-4.5a1.5 1.5 0 0 0-2 0L6 20"/>'],['lists','<path d="M3 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H3z"/><path d="M21 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>'],['places','<path d="M19 10c0 5.5-7 11-7 11s-7-5.5-7-11a7 7 0 0 1 14 0z"/><circle cx="12" cy="10" r="2.5"/>'],['soon','<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17v4M17 19h4"/>'],['cfg','<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'],['sticker','<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01"/>']].forEach(([k,p])=>IC[k]=`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`);
const di=u=>/^data:image\//.test(u||''),sk=id=>data.stickers.find(x=>x.id==id),msg=t=>{const m=$('#msg');if(m)m.textContent=t};
const stks=(d,c='')=>{const l=(d.stk||[]).map(sk).filter(x=>x&&di(x.src));return l.length?`<div class="stk ${c}">${l.map(x=>`<img src="${esc(x.src)}" alt="">`).join('')}</div>`:''};
async function rzFit(f,mx,lim){let q=.78,m=mx,u=await rz(f,m,'image/jpeg',q);while(u.length>lim&&m>240){m=Math.round(m*.8);q=Math.max(.55,q-.05);u=await rz(f,m,'image/jpeg',q)}return u}
const rz=(f,mx,ty,qa)=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const k=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL(ty,qa))};im.src=r.result};r.readAsDataURL(f)});
let sm=null,pf=null,drag=0;IC.back='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
const PF=id=>{const p=data.profiles.find(x=>x.id==id)||{};return{name:p.name||(id=='y'?'Él':'Ella'),photo:di(p.photo)?p.photo:''}};
const av=(id,c='')=>{const p=PF(id);return p.photo?`<img class="av ${c}" src="${esc(p.photo)}" alt="">`:`<i class="av ${c}">${esc(p.name[0]||'?')}</i>`};
const pk=()=>V+(V=='lists'?':'+(pf||'')+':'+(cat||''):'');
function saveProf(id,o){const cur=data.profiles.find(x=>x.id==id)||{},n={...cur,...o};delete n.id;if(D)return pack(o).then(x=>D.doc('profiles/'+id).set(x,{merge:true})).catch(er);const i=data.profiles.findIndex(x=>x.id==id);i<0?data.profiles.push({id,...n}):data.profiles[i]={id,...n};render(1)}
function pl(){return data.placed.filter(x=>x.k==pk()).map(x=>{const t=sk(x.s);return t&&di(t.src)?`<img class="ps${sm?' ed':''}${sm&&sm.pick==x.id?' pk':''}" data-p="${x.id}" src="${esc(t.src)}" alt="" style="left:${+x.x||0}%;top:${+x.y||0}px;width:${+x.w||84}px">`:''}).join('')}
function trayV(){
 if(frame||(md&&!sm))return'';
 const fab=`<button id="fab" data-a="sm:" aria-label="Stickers">${IC.sticker}</button>`;if(!sm)return fab;
 const L=data.stickers.filter(x=>di(x.src)),pc=sm.pick&&data.placed.find(x=>x.id==sm.pick);
 return `<div id="tray">${L.length?`<div class="sg tr">${L.map(x=>`<button class="${sm.sel==x.id?'on':''}" data-a="sel:${x.id}"><img src="${esc(x.src)}" alt=""></button>`).join('')}</div><p class="mu" style="margin:8px 0 0">${sm.sel?'Toca la página para colocarlo':'Elige un sticker'}</p>`:'<p class="mu" style="margin:0">Aún no tienes stickers.</p>'}<div class="row" style="margin-top:10px">${L.length?'':'<button data-a="smcfg:">Subir stickers</button>'}${pc?'<button data-a="szs:-">−</button><button data-a="szs:+">+</button><button data-a="dps:">Eliminar</button>':''}<span style="flex:1"></span><button class="pri" data-a="sm:">Listo</button></div></div>`+fab}
function profMd(){const p=PF(md.id);return `<div class="md" data-a="mx:"><div style="text-align:center"><div style="display:flex;justify-content:center">${av(md.id,'lg')}</div><div class="row" style="justify-content:center;margin:12px 0"><label class="chip" style="cursor:pointer">Cambiar foto<input id="fpf" type="file" accept="image/*" hidden></label></div><input id="pn" value="${esc(p.name)}" placeholder="Nombre" style="width:100%;text-align:center"><input id="pb" type="date" value="${esc((data.profiles.find(x=>x.id==md.id)||{}).bday)}" style="width:100%;margin-top:8px"><p class="mu" style="margin:4px 0 0">Cumpleaños</p><p class="mu" id="msg" style="margin:8px 0 0"></p><div class="row" style="margin-top:16px;justify-content:flex-end"><button data-a="mx:">Cancelar</button><button class="pri" data-a="spn:">Guardar</button></div></div></div>`}
function mdV(){return md&&md.c=='profiles'?profMd():mdV0()}
function homeV(){
 const T=[['search','Buscador','Encuentra cualquier cosa nuestra en segundos'],['projects','Proyectos juntos','Las páginas que hice para ti'],['lists','Listas y perfil','Perfiles, categorías y coleccionables'],['places','Lugares','Dónde iremos juntos'],['memories','Recuerdos','Nuestro diario de momentos'],['peliculas','Películas','Lo que vemos juntos'],['cal','Calendario','Planear días y lugares juntos'],['games','Juegos','Minijuegos, ruleta y tienda de canjes'],['soon','Próximamente','Espacio para lo que viene'],['cfg','Configuración','Colores, fondo y stickers']];
 return `<div class="hero"><h1>Nuestro rincón</h1></div>${avisosV()}${cdV()}<div class="grid">${T.map(t=>`<button class="tile card" data-a="${t[0]=='peliculas'?'open:'+esc(new URL('peliculas.html',location.href).href):'go:'+t[0]}"><i class="ic">${IC[t[0]]}</i><b>${t[1]}</b><span>${t[2]}</span></button>`).join('')}</div>${D?'':'<p class="mu" style="text-align:center;margin-top:26px">Sin conexión · por ahora nada se guarda en línea</p>'}`}
function searchV(){
 const cl=['#4285f4','#ea4335','#fbbc05','#4285f4','#34a853','#ea4335','#4285f4','#fbbc05'];
 return `<div class="top"><button class="bk" data-a="go:home" aria-label="Volver">${IC.back}</button></div><div class="logo" data-a="xlogo:">${[...'Nosotros'].map((c,i)=>`<span style="color:${cl[i]}">${c}</span>`).join('')}</div>
 <div class="sb">🔍<input id="q" placeholder="Busca amor, un lugar, una lista, una palabra secreta…" value="${esc(q)}" autocomplete="off"></div>
 <div class="res" id="res" style="margin-top:22px"></div>`}
const fold=c=>{const r=c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return r.length==1?r:(c.toLowerCase().length==1?c.toLowerCase():c)};
const nf=t=>String(t==null?'':t).split('').map(fold).join('');
const toks=t=>nf(t).split(/\s+/).filter(w=>w.length>=2);
const vars=w=>{const a=[w];if(w.length>4){const b=w.replace(/(es|s)$/,'');if(b!==w&&b.length>=3)a.push(b)}return a};
function hl(seg,T){const n=nf(seg),m=new Array(seg.length).fill(0);T.forEach(w=>{if(!w)return;let k=n.indexOf(w);while(k>=0){for(let j=k;j<k+w.length&&j<m.length;j++)m[j]=1;k=n.indexOf(w,k+w.length)}});let o='',i=0;while(i<seg.length){let j=i;while(j<seg.length&&m[j]==m[i])j++;const part=esc(seg.slice(i,j));o+=m[i]?`<mark>${part}</mark>`:part;i=j}return o}
function snip(txt,T,len){txt=String(txt||'').replace(/\s+/g,' ').trim();if(!txt)return'';len=len||180;const n=nf(txt);let p=-1;for(const w of T){const k=n.indexOf(w);if(k>=0&&(p<0||k<p))p=k}let a=0;if(p>60){a=p-60;const sp=txt.indexOf(' ',a);if(sp>=0&&sp<p)a=sp+1}const b=Math.min(txt.length,a+len);return(a>0?'… ':'')+hl(txt.slice(a,b),T)+(b<txt.length?' …':'')}
function score(d,T,and){let sc=0,hit=0;for(const w of T){let f=0;for(const v of vars(w)){if(d.tn.includes(v))f=Math.max(f,6+(d.tn.startsWith(v)?3:0));if(d.kn.includes(v))f=Math.max(f,5);if(d.bn.includes(v)){let c=0,k=d.bn.indexOf(v);while(k>=0&&c<5){c++;k=d.bn.indexOf(v,k+v.length)}f=Math.max(f,1+c*.5)}}if(f){hit++;sc+=f}}return and?(hit==T.length?sc:0):sc}
function buildDocs(){
 const docs=[],P=id=>{const o=[];let c=data.cats.find(x=>x.id==id);while(c){o.unshift(c.name);c=data.cats.find(x=>x.id==c.parent)}return o};
 [...BASE,...data.projects].forEach(p=>{if(locked(p))return;const ix=PIDX[p.id]||{};let host='';try{const u=new URL(p.url);host=u.host+u.pathname.replace(/\/$/,'').replace(/\//g,' › ')}catch(e){}docs.push({t:'pag',e:p.emoji||'💌',title:p.title||'',site:host||'Nuestro rincón',path:'Proyectos juntos',kw:[p.kw,ix.kw].filter(Boolean).join(' '),body:[p.desc,ix.text].filter(Boolean).join(' · '),go:'proj:'+p.id})});
 data.spots.forEach(x=>{const t=TY[x.type]||TY.lugar,mn=(x.menu||[]).map(m=>m.n+(m.p?' '+m.p:'')).join(', ');docs.push({t:'lug',e:x.emoji||t.e,title:x.name||'',site:'Nuestro rincón',path:'Lugares › '+t.l,kw:t.l+(x.done?' visitado':' por visitar'),body:[x.addr&&'📍 '+x.addr,x.note,mn&&'Menú: '+mn].filter(Boolean).join(' · '),go:'spot:'+x.id})});
 data.items.filter(i=>i.cat=='lugares').forEach(i=>docs.push({t:'lug',e:'📍',title:i.text,site:'Nuestro rincón',path:'Lugares',kw:i.done?'visitado':'por visitar',body:'',go:'view:places'}));
 data.cats.forEach(c=>{const its=data.items.filter(i=>i.cat==c.id).map(i=>i.text),subs=data.cats.filter(x=>x.parent==c.id).map(x=>x.name);docs.push({t:'lis',e:c.emoji||'🗂️',title:c.name||'',site:'Nuestro rincón',path:['Listas',c.owner?PF(c.owner).name:null,...P(c.parent)].filter(Boolean).join(' › '),kw:'',body:[...subs,...its].join(' · '),go:'cat:'+c.id})});
 data.items.filter(i=>i.cat!='lugares').forEach(i=>{const c=data.cats.find(x=>x.id==i.cat),pa=c?P(c.id):[];docs.push({t:'lis',e:'📚',title:i.text||'',site:'Nuestro rincón',path:['Listas',...pa].join(' › '),kw:'',body:(c?'En la lista '+c.name:'')+(i.done?' · hecho ✓':''),go:'cat:'+i.cat})});
 data.events.forEach(e=>{const sp=e.spot&&data.spots.find(x=>x.id==e.spot);docs.push({t:'otr',e:'📅',title:e.title||'',site:'Nuestro rincón',path:'Calendario › '+lf(e.date),kw:'plan calendario',body:[e.time&&'🕒 '+e.time,sp&&'📍 '+sp.name,e.note].filter(Boolean).join(' · '),go:'day:'+e.date})});
 data.memories.forEach(m=>docs.push({t:'otr',e:'📖',title:m.title||'',site:'Nuestro rincón',path:'Recuerdos › '+(m.date?lf(m.date):''),kw:'recuerdo diario',body:m.note||'',go:'view:memories'}));
 data.soon.forEach(x=>docs.push({t:'otr',e:x.emoji||'✨',title:x.title||'',site:'Nuestro rincón',path:'Próximamente',kw:'',body:x.note||'',go:'view:soon'}));
 return docs}
/* PALABRAS SECRETAS: agrégalas aquí o en la colección "secrets" de la base de datos.
   Formato: {id:'s1',emoji:'💌',title:'Título',kw:'palabra1, palabra2',msg:'Mensaje',url:'https://…(opcional)'} */
const SECRETS=[];
const allSec=()=>[...SECRETS,...data.secrets];
const secHit=(x,qn)=>(x.kw||'').split(',').map(k=>nf(k).trim()).filter(k=>k.length>=2).some(k=>qn.includes(k));
const SUGG=['amor','flores','cumpleaños','aniversario','mapa','canción','carta','recuerdos'];
function runSearch(){
 const el=$('#res');if(!el)return;const T=toks(q),qn=nf(q.trim());
 if(!T.length){el.innerHTML=`<p class="mu" style="text-align:center">Escribe una palabra y te muestro dónde aparece en tus páginas, lugares y listas.</p><div class="row" style="justify-content:center;margin-top:8px">${[...SUGG,...data.spots.slice(0,2).map(x=>x.name),...data.cats.slice(0,2).map(x=>x.name)].filter(Boolean).map(w=>`<button class="chip" data-a="xq:${esc(w)}">${esc(w)}</button>`).join('')}</div>`;return}
 const docs=buildDocs().map(d=>({...d,tn:nf(d.title),kn:nf(d.kw),bn:nf(d.body)}));
 let r=docs.map(d=>({d,s:score(d,T,1)})).filter(x=>x.s>0),partial=0;
 if(!r.length&&T.length>1){r=docs.map(d=>({d,s:score(d,T,0)})).filter(x=>x.s>0);partial=1}
 r.sort((a,b)=>b.s-a.s);
 const H=[...new Set(T.flatMap(vars))],sec=allSec().filter(x=>secHit(x,qn));
 const cnt=k=>k=='todo'?r.length:r.filter(x=>x.d.t==k).length,TB=[['todo','Todo'],['pag','Páginas'],['lug','Lugares'],['lis','Listas']];
 if(stab!='todo'&&!cnt(stab))stab='todo';
 const shown=r.filter(x=>stab=='todo'||x.d.t==stab).slice(0,40);
 const feat=sec.map(x=>`<div class="card gf" data-a="xr:secret:${x.id}"><i class="gi">${esc(x.emoji||'💌')}</i><div style="flex:1;min-width:0"><div class="t1">${esc(x.title)}</div><div class="mu">${esc((x.msg||'').slice(0,90))}${(x.msg||'').length>90?'…':''}</div></div><span class="tag">✨ Secreto</span></div>`).join('');
 const tabs=r.length?`<div class="gt">${TB.filter(t=>t[0]=='todo'||cnt(t[0])).map(t=>`<button class="chip ${stab==t[0]?'on':''}" data-a="xtab:${t[0]}">${t[1]} · ${cnt(t[0])}</button>`).join('')}</div><div class="gst">${partial?'No hay nada con todas las palabras; te muestro lo más parecido · ':''}${shown.length} resultado${shown.length==1?'':'s'}</div>`:'';
 const list=shown.map(({d})=>`<div class="gr" data-a="xr:${esc(d.go)}"><div class="gs"><i class="gi">${esc(d.e)}</i><div style="min-width:0"><div class="s1">${esc(d.site)}</div><div class="s2">${esc(d.path)}</div></div></div><div class="gt2">${hl(d.title,H)}</div><div class="gsn">${snip(d.body,H)}</div></div>`).join('');
 const none=!r.length&&!sec.length?`<p class="mu" style="text-align:center;margin-top:24px">No encontré nada para “${esc(q)}”. Prueba con otra palabra.</p>`:'';
 el.innerHTML=feat+tabs+list+none}
function goRes(v){const[k,id]=v.split(/:(.*)/s);
 if(k=='spot'){const x=data.spots.find(y=>y.id==id);if(!x)return;sid=id;sd={...x};rtn='search';V='spot'}
 else if(k=='proj'){const x=[...BASE,...data.projects].find(y=>y.id==id);if(x&&!locked(x)&&okUrl(x.url)){fext='';frame=x.url;render(1);return}V='projects'}
 else if(k=='cat'){const c=data.cats.find(y=>y.id==id);V='lists';cat=id;pf=(c&&c.owner)||'y'}
 else if(k=='view'){V=id;cat=null;pf=null}
 else if(k=='secret'){V='secret';sid2=id}
 else if(k=='day'){const d=pd(id);cs={y:d.getFullYear(),m:d.getMonth(),sel:id};V='cal'}
 render(1)}
function secretV(){
 const x=allSec().find(y=>y.id==sid2);if(!x)return hd('Secreto',1)+'<p class="mu" style="text-align:center">No encontré este secreto.</p>';
 return hd(esc(x.title),1)+`<div class="card" style="position:relative;text-align:center;padding:26px 20px">${stks(x)}${(di(x.img)||/^\/_blob\//.test(x.img||''))?`<img class="pv" style="height:auto;max-height:340px" src="${esc(x.img)}" alt="">`:`<div style="font-size:3.6rem">${esc(x.emoji||'💌')}</div>`}<h2 style="margin:10px 0 0">${esc(x.title)}</h2>${x.msg?`<p style="white-space:pre-wrap;text-align:left;margin:14px 0 0">${esc(x.msg)}</p>`:''}${okUrl(x.url)?`<button class="pri" style="margin-top:16px" data-a="open:${esc(x.url)}">Abrir página</button>`:''}</div>`}

function projV(){
 const e=ed&&ed!='new'?data.projects.find(x=>x.id==ed):{};
 const form=ed?`<div class="card"><div class="row"><input id="pe" style="max-width:70px" placeholder="🌸" value="${esc(e.emoji)}"><input id="pt" placeholder="Título" value="${esc(e.title)}"></div><div class="row" style="margin-top:8px"><input id="pd" placeholder="Descripción corta" value="${esc(e.desc)}"></div><div class="row" style="margin-top:8px"><input id="pl" placeholder="Link de la página (https://…)" value="${esc(e.url)}"></div><div class="row" style="margin-top:8px"><input id="pkw" placeholder="Palabras clave para el buscador (amor, flores, carta…)" value="${esc(e.kw)}"></div><div class="row" style="margin-top:10px"><button class="pri" data-a="sp:">Guardar</button><button data-a="cancel:">Cancelar</button></div></div>`:'';
 const tile=p=>locked(p)?`<div class="tile card" data-a="lk:" style="cursor:pointer;border-style:dashed"><i class="ic">🔒</i><b>Próximamente</b><span>Se abre el 1 de diciembre</span></div>`:`<div class="tile card" ${okUrl(p.url)?`data-a="open:${esc(p.url)}" style="cursor:pointer"`:''}>${stks(p)}${di(p.img)?`<img class="pv" src="${esc(p.img)}" alt="">`:`<i class="ic">${esc(p.emoji||'💌')}</i>`}<b>${esc(p.title)}</b><span>${esc(p.desc)}</span>${p.base?'':`<div class="row" style="margin-top:8px"><button class="x" data-a="dec:projects" data-i="${p.id}" title="Imagen y stickers">${IC.sticker}</button><button class="x" data-a="ed:" data-i="${p.id}">✎</button><button class="x" data-a="dp:" data-i="${p.id}" data-o="🗑">🗑</button></div>`}</div>`;
 const add=`<button class="tile card" style="border-style:dashed;justify-content:center" data-a="new:"><i class="ic" style="font-size:1.8rem">+</i><b>Agregar proyecto</b><span>Suma una página nueva con su link</span></button>`;
 return hd('Proyectos juntos')+form+`<div class="grid">${[...BASE,...data.projects].map(tile).join('')}${add}</div>`}

function itemsV(cid,place){
 const its=data.items.filter(i=>i.cat==cid);
 return `<div class="card"><div class="row"><input id="it" placeholder="${place?'Un lugar donde ir…':'Agregar a la lista…'}"><button class="pri" data-a="ai:${cid}">+</button>${its.length>1&&!place?`<button data-a="xrlc:${cid}" title="Elegir al azar" aria-label="Elegir al azar">🎡</button>`:''}</div>${its.map(i=>`<div class="it ${i.done?'dn':''}"><button class="x" data-a="tg:" data-i="${i.id}" title="${place?'Visitado':'Hecho'}">${i.done?'☑':'☐'}</button><span class="t">${esc(i.text)}</span>${stks(i,'in')}<button class="x" data-a="dec:items" data-i="${i.id}" title="Stickers">${IC.sticker}</button><button class="x" data-a="di:" data-i="${i.id}">✕</button></div>`).join('')||'<p class="mu">Vacío por ahora.</p>'}</div>`}
const TY={lugar:{e:'📍',l:'Lugar'},resto:{e:'🍽️',l:'Restaurante'},cafe:{e:'☕',l:'Cafetería'},paseo:{e:'🌳',l:'Paseo'}};
const hasMenu=t=>t=='resto'||t=='cafe';
const fixUrl=u=>{u=(u||'').trim();if(!u)return'';return /^https?:\/\//i.test(u)?u.replace(/^http:/i,'https:'):'https://'+u};
function mapQ(s){const u=s.url||'';let m=u.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||u.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);if(m)return m[1]+','+m[2];m=u.match(/[?&](?:q|query)=([^&]+)/);if(m){try{return decodeURIComponent(m[1].replace(/\+/g,' '))}catch(e){}}return[s.name,s.addr].filter(Boolean).join(' ')}
const mapEmb=s=>'https://maps.google.com/maps?q='+encodeURIComponent(mapQ(s))+'&output=embed&z=15';
const mapOut=s=>okUrl(s.url)||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQ(s));
const rd=()=>{const o={...sd};['s_e:emoji','s_n:name','s_a:addr','s_u:url','s_t:note','s_mu:menuUrl'].forEach(p=>{const[i,k]=p.split(':'),el=$('#'+i);if(el)o[k]=el.value.trim()});return o};
function mdV0(){
 if(!md)return'';const d=(data[md.c]||[]).find(x=>x.id==md.id);if(!d)return'';
 const L=data.stickers.filter(x=>di(x.src));
 return `<div class="md" data-a="mx:"><div><div class="sec" style="margin-top:0">Imagen y stickers</div>${di(d.img)?`<img class="pv" src="${esc(d.img)}" alt="">`:''}<label class="bigb">Elegir imagen<input id="fcv" type="file" accept="image/*" hidden></label>${di(d.img)?'<button class="bigb alt" data-a="dimg:">Quitar imagen</button>':''}<p class="mu" id="msg"></p><div class="sec">Stickers</div>${L.length?`<div class="sg">${L.map(x=>`<button class="${(d.stk||[]).includes(x.id)?'on':''}" data-a="stt:${x.id}"><img src="${esc(x.src)}" alt=""></button>`).join('')}</div>`:'<p class="mu">Sube tus stickers en Configuración.</p>'}<div class="row" style="justify-content:flex-end;margin-top:16px"><button class="pri" data-a="mx:">Listo</button></div></div></div>`}

IC.cal='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
const pad=n=>String(n).padStart(2,'0'),fd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),today=()=>fd(new Date());
const pd=t=>{const[a,b,c]=String(t||'').split('-').map(Number);return new Date(a||2000,(b||1)-1,c||1)};
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DSEM=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const lf=t=>{const d=pd(t);return DSEM[d.getDay()]+' '+d.getDate()+' de '+MES[d.getMonth()]},sh=t=>{const d=pd(t);return d.getDate()+' '+MES[d.getMonth()].slice(0,3)};
const cmpEv=(a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||''));
const rdEv=()=>{const o={...ev};[['cal_t','title'],['cal_d','date'],['cal_h','time'],['cal_p','spot'],['cal_n','note']].forEach(([i,k])=>{const e=$('#'+i);if(e)o[k]=e.value.trim()});return o};
const spIc=x=>x.emoji||(TY[x.type]||TY.lugar).e;
