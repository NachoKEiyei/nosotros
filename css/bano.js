/* módulo «bano» — se carga bajo demanda desde index.html */
const kmMud={};
const kmLoadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function kmMudPrep(K){ // el barro es la diferencia entre la rana sucia y la limpia
 if(kmMud.ok)return kmMud;
 const[a,b]=await Promise.all([kmLoadImg(K.f[0]),kmLoadImg(K.dirty||K.f[0])]),W=a.naturalWidth||K.w||397,H=a.naturalHeight||K.h||380;
 const get=i=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,W,H);return x.getImageData(0,0,W,H)};
 const A=get(a),B=get(b),mud=new ImageData(W,H),sil=new Uint8Array(W*H),idx=[];let tot=0,cells=new Set();
 for(let i=0;i<W*H;i++){const o=i*4;if(A.data[o+3]>40){sil[i]=1;cells.add(((i/W|0)/20|0)*100+((i%W)/20|0))}
  const d=Math.abs(A.data[o]-B.data[o])+Math.abs(A.data[o+1]-B.data[o+1])+Math.abs(A.data[o+2]-B.data[o+2]);
  if(d>28&&B.data[o+3]>40){const al=Math.min(255,(d-28)*5);mud.data[o]=B.data[o];mud.data[o+1]=B.data[o+1];mud.data[o+2]=B.data[o+2];mud.data[o+3]=al;idx.push(o+3);tot+=al}}
 return Object.assign(kmMud,{ok:1,W,H,mud,sil,idx:Uint32Array.from(idx),tot:tot||1,cells:cells.size});
}
const KM_SOAP='<svg viewBox="0 0 120 76" aria-hidden="true"><defs><linearGradient id="kmsg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9f4"/><stop offset="1" stop-color="#f4a6cf"/></linearGradient></defs><rect x="6" y="12" width="108" height="54" rx="24" fill="url(#kmsg)" stroke="#cf79a9" stroke-width="3"/><rect x="18" y="20" width="58" height="10" rx="5" fill="#fff" opacity=".6"/><text x="60" y="51" text-anchor="middle" font-size="16" font-weight="700" fill="#b4568b" font-family="sans-serif">JABÓN</text><circle cx="100" cy="28" r="6" fill="#fff" opacity=".85"/><circle cx="108" cy="12" r="4" fill="#fff" opacity=".7"/></svg>';
async function kmBath(){
 if(!KS||kmZzz())return;
 if(kmBathOn){kmBathEnd(1);return}
 if(kmBusy)return;
 const K=KMI(),fg=document.getElementById('kmFrog'),st=document.getElementById('kmStage'),im=document.getElementById('kmImg');
 if(!K||!fg||!st||!im||im.tagName!='IMG'||!K.f||!K.f[0]){kmBathQuick();return}
 kmBusy=1;kmTray=0;kmTrayUpd();kmGrab=0;const tok=++kmTok;
 let M;try{M=await kmMudPrep(K)}catch(e){kmBusy=0;kmBathQuick();return}
 if(tok!=kmTok||V!='kerman'||!document.getElementById('kmFrog')){kmBusy=0;return}
 const dirty=KS.d<30,mk=c=>{const e=document.createElement('canvas');e.width=M.W;e.height=M.H;e.className=c;fg.appendChild(e);return e},
  mc=mk('kmmud'),fc=mk('kmfoam'),mx=mc.getContext('2d',{willReadFrequently:true}),fx=fc.getContext('2d');
 if(dirty)mx.putImageData(M.mud,0,0);
 kmBathOn=1;fg.classList.add('bath');st.classList.add('bathing');im.src=K.f[0]; // abajo queda la rana limpia; el barro es una capa que se borra
 const soap=document.createElement('div');soap.id='kmSoap';soap.className='kmsoap hint';soap.innerHTML=KM_SOAP;st.appendChild(soap);
 const ui=document.createElement('div');ui.id='kmBathUi';ui.className='kmbathui';ui.innerHTML='<div class="kmbp"><i id="kmBpi"></i></div><button type="button" data-a="zkba:">Terminar</button>';st.appendChild(ui);
 const bb=document.querySelector('[data-a="zkba:"]');if(bb)bb.classList.add('on');
 const B=kmBT={tok,M,fg,st,im,mc,fc,mx,fx,soap,ui,dirty,d0:KS.d,p:0,foam:0,cells:new Set(),prev:null,lastCk:0,lastBub:0,said:0,ending:0};
 kmSay(dirty?'Estoy sucio 🥺 ¡Pásame el jabón! 🧼':'¡Hora del baño! Pásame el jabón 🧼',0);
 let drag=0;
 const stPos=e=>{const a=st.getBoundingClientRect();return[e.clientX-a.left,e.clientY-a.top,a]};
 soap.addEventListener('pointerdown',e=>{if(B.ending)return;e.preventDefault();drag=1;B.prev=null;soap.classList.remove('hint');soap.classList.add('on');try{soap.setPointerCapture(e.pointerId)}catch(x){}});
 soap.addEventListener('pointermove',e=>{if(!drag||B.ending)return;
  const[x,y,a]=stPos(e),cx=Math.max(30,Math.min(a.width-30,x)),cy=Math.max(30,Math.min(a.height-24,y));soap.style.left=cx+'px';soap.style.top=cy+'px';
  const r=im.getBoundingClientRect(),sx=(e.clientX-r.left)/r.width*M.W,sy=(e.clientY-r.top)/r.height*M.H;
  if(sx>=0&&sx<M.W&&sy>=0&&sy<M.H&&M.sil[(sy|0)*M.W+(sx|0)]){kmRub(B,sx,sy);const n=Date.now();if(n-B.lastBub>110){B.lastBub=n;kmBubble(cx,cy)}}else B.prev=null});
 const stop=()=>{drag=0;B.prev=null;soap.classList.remove('on')};
 soap.addEventListener('pointerup',stop);soap.addEventListener('pointercancel',stop);
}
function kmBubble(x,y){const f=document.getElementById('kmFx');if(!f)return;const o=document.createElement('span'),z=8+Math.random()*14;o.className='kmbb';o.style.cssText='left:'+(x+(Math.random()-.5)*30)+'px;top:'+(y+(Math.random()-.5)*20)+'px;width:'+z+'px;height:'+z+'px';f.appendChild(o);setTimeout(()=>o.remove(),1700)}
function kmRub(B,sx,sy){ // frota: borra barro poco a poco y deja espuma
 const{M,mx,fx}=B,p=B.prev||[sx,sy],dx=sx-p[0],dy=sy-p[1],dist=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(dist/7));
 for(let i=1;i<=n;i++){const x=p[0]+dx*i/n,y=p[1]+dy*i/n;
  if(B.dirty){const g=mx.createRadialGradient(x,y,0,x,y,34);g.addColorStop(0,'rgba(0,0,0,.12)');g.addColorStop(.6,'rgba(0,0,0,.08)');g.addColorStop(1,'rgba(0,0,0,0)');mx.save();mx.globalCompositeOperation='destination-out';mx.fillStyle=g;mx.beginPath();mx.arc(x,y,34,0,7);mx.fill();mx.restore()}
  if(B.foam<1400&&i%2==0)for(let k=0;k<2;k++){const a=Math.random()*6.283,rr=Math.random()*24,bx=x+Math.cos(a)*rr,by=y+Math.sin(a)*rr,ix=bx|0,iy=by|0;
   if(ix<0||iy<0||ix>=M.W||iy>=M.H||!M.sil[iy*M.W+ix])continue;
   const r=4+Math.random()*9,g=fx.createRadialGradient(bx-r*.3,by-r*.3,r*.1,bx,by,r);g.addColorStop(0,'rgba(255,255,255,.98)');g.addColorStop(.7,'rgba(255,255,255,.82)');g.addColorStop(1,'rgba(190,225,250,.6)');
   fx.fillStyle=g;fx.beginPath();fx.arc(bx,by,r,0,7);fx.fill();fx.strokeStyle='rgba(110,175,225,.55)';fx.lineWidth=1;fx.stroke();fx.fillStyle='rgba(255,255,255,.95)';fx.beginPath();fx.arc(bx-r*.35,by-r*.35,r*.18,0,7);fx.fill();
   B.foam++;B.cells.add((iy/20|0)*100+(ix/20|0))}}
 B.prev=[sx,sy];
 const now=Date.now();if(now-B.lastCk>160){B.lastCk=now;kmBathCheck(B)}
}
function kmBathCheck(B){
 let p;
 if(B.dirty){const d=B.mx.getImageData(0,0,B.M.W,B.M.H).data;let rem=0;const ix=B.M.idx;for(let i=0;i<ix.length;i++)rem+=d[ix[i]];p=Math.max(0,Math.min(1,1-rem/B.M.tot))}
 else p=Math.min(1,B.cells.size/(.6*B.M.cells));
 B.p=p;const bar=document.getElementById('kmBpi');if(bar)bar.style.width=Math.round(p*100)+'%';
 if(!B.ending){
  if(p>=.25&&B.said<1){B.said=1;kmSay('¡Qué rico! Sigue frotando 🧼',0)}
  if(p>=.6&&B.said<2){B.said=2;kmSay(B.dirty?'¡Ya casi sale el barro! ✨':'¡Cuánta espuma! 🫧',0)}
  if(p>=(B.dirty?.88:1))kmBathEnd(0)}
}
async function kmBathEnd(manual){
 const B=kmBT;if(!B||B.ending)return;B.ending=1;kmBathCheck(B);B.ending=1;const p=B.p;
 if(B.soap)B.soap.style.opacity=0;if(B.ui)B.ui.remove();
 const tok=B.tok,st=document.getElementById('kmStage'),f=document.getElementById('kmFx'),im=document.getElementById('kmImg');
 kmSay(manual&&p<.6?'Bueno… me enjuago así 🚿':'¡Ahora a enjuagar! 🚿',0);
 if(st&&f&&im){const a=st.getBoundingClientRect(),b=im.getBoundingClientRect();
  for(let i=0;i<34;i++)setTimeout(()=>{if(tok!=kmTok)return;const o=document.createElement('span');o.className='kmdrop';o.style.cssText='left:'+(b.left-a.left+b.width*(.05+Math.random()*.9))+'px;top:'+(b.top-a.top-20+Math.random()*30)+'px';f.appendChild(o);setTimeout(()=>o.remove(),1000)},i*40)}
 B.fc.classList.add('rinse');B.mc.classList.add('rinse');
 await kmSleep(1700);if(tok!=kmTok)return;
 let d1;if(B.dirty){d1=p>=.88?100:p>=.6?Math.min(100,B.d0+(100-B.d0)*p):Math.min(29,B.d0+(29-B.d0)*p/.6)}else d1=Math.min(100,B.d0+55*Math.min(1,p));
 if(!B.dirty&&p<.15)d1=B.d0;
 [B.mc,B.fc,B.soap].forEach(e=>e&&e.remove());const fg=document.getElementById('kmFrog');if(fg)fg.classList.remove('bath');if(st)st.classList.remove('bathing');
 kmBathOn=0;kmBT=null;const bb=document.querySelector('[data-a="zkba:"]');if(bb)bb.classList.remove('on');
 kmAdd('d',d1-KS.d);kmAdd('c',p>=.3?4:1);kmImg(KS.d>=30?'happy':'dirty');
 if(KS.d>=96)kmSay('¡Quedé limpiecito! ✨🫧 Gracias',4000);
 else if(B.dirty&&KS.d<30)kmSay('Me quedó barro 🥺 ¡Frota más!',4500);
 else if(B.dirty)kmSay('Quedé mejor 🫧 (todavía queda un poco de barro)',4500);
 else kmSay('¡Qué rica espuma! 🫧',3500);
 if(KS.d>=30){kmJump();kmSparks(8);kmHearts(3)}
 await kmSleep(1100);if(tok==kmTok)kmRestNow();kmBusy=0;
}
async function kmBathQuick(){if(!KS||kmBusy||kmZzz())return;kmBusy=1;const tok=++kmTok;kmTray=0;kmTrayUpd();
 kmSay(KS.d>=96?'¡Ya estoy limpiecito! ✨ Pero un chapuzón siempre se disfruta 🫧':'¡Splash! Qué rica agüita 🫧',3500);
 kmImg(KS.d<30?'dirty':'happy');
 const st=document.getElementById('kmStage'),im=document.getElementById('kmImg'),f=document.getElementById('kmFx');
 if(st&&im&&f){const a=st.getBoundingClientRect(),b=im.getBoundingClientRect();
  for(let i=0;i<16;i++)setTimeout(()=>{if(tok!=kmTok)return;const o=document.createElement('span'),z=10+Math.random()*18;o.className='kmbb';o.style.cssText='left:'+(b.left-a.left+b.width*(.1+Math.random()*.8))+'px;top:'+(b.top-a.top+b.height*(.35+Math.random()*.55))+'px;width:'+z+'px;height:'+z+'px';f.appendChild(o);setTimeout(()=>o.remove(),1700)},i*90)}
 await kmSleep(1000);if(tok!=kmTok){kmBusy=0;return}
 kmAdd('d',55);kmAdd('c',4);kmImg('happy');kmJump();
 await kmSleep(900);if(tok!=kmTok){kmBusy=0;return}
 kmSparks(8);kmHearts(3);await kmSleep(500);
 if(tok==kmTok)kmRestNow();kmBusy=0}
