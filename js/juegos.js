/* módulo «juegos» — se carga bajo demanda desde index.html */


/* ---- empezar / jugar ---- */
function openGame(id){if(!me){toast('Primero toca quién eres 👆');return}if(id=='gacha'){gm={g:id,setup:1,m:'n',st:'idle'};V='game';render(1);return}gm={g:id,setup:1,lvSel:loadLv(id)};V='game';render(1)}
function startMode(m){const g=gm.g,sel=gm.lvSel??1;gm={g,mode:m,lvSel:sel,lv:(GLV[g]&&!(g=='hang'&&m!='cpu'))?sel:null};({ttt:iTtt,c4:iC4,mem:iMem,rps:iRps,hang:iHang,snake:iSnake,bub:iBub,hilos:iHilos,fish:iFish,run:iRun})[g]();render(1);if(g=='snake')snakeGo();if(g=='bub')bubGo();if(g=='fish')fishGo();if(g=='run')runGo()}
function gPlay(v){({ttt:pTtt,c4:pC4,mem:pMem,rps:pRps,hang:pHang})[gm.g](gm.g=='ttt'||gm.g=='c4'||gm.g=='mem'?+v:v)}
function gameV(){
 if(!gm)return hd('Juegos',1);
 if(gm.g=='gacha')return gachaV();
 const g=GAMES.find(x=>x.id==gm.g);
 if(gm.setup)return hd(g.t,1)+`<div class="card" style="text-align:center"><i class="ic" style="margin:0 auto 10px">${IC['g_'+g.id]}</i><p style="margin:6px 0">${esc(g.d)}.</p>${g.id=='fish'?'<button class="fs-i2" data-a="zfinfo:"><i>i</i>¿Cómo se juega?</button>':''}<p class="mu">Juegas como <b>${esc(pname(me))}</b>${GMODES[gm.g].length>1?'. ¿Cómo quieres jugar?':''}</p>${lvUI(gm.g)}<div style="display:grid;gap:10px;max-width:340px;margin:14px auto 0">${GMODES[gm.g].map(([k,l])=>`<button class="bigb" data-a="zm:${k}">${l}</button>`).join('')}</div></div>`+(fsInfo&&g.id=='fish'?fishInfoMd():'');
 return hd(g.t,1)+({ttt:gTtt,c4:gC4,mem:gMem,rps:gRps,hang:gHang,snake:gSnake,bub:gBub,hilos:gHilos,fish:gFish,run:gRun})[gm.g]()+(gm.res?resMd():gm.ask?askMd():'')+(fsInfo&&gm.g=='fish'?fishInfoMd():'')}

/* ===== Camina y esquiva: Kerman camina solo y tú lo haces saltar los obstáculos ===== */
/* CONFIGURA AQUÍ: velocidad inicial · aceleración por segundo · separación entre obstáculos (en segundos) · probabilidad de pozo — [Fácil, Medio, Difícil] */
const RUN_LV={spd:[230,270,310],acc:[5,6,7],gap:[[1.15,2.1],[1,1.8],[.85,1.55]],pond:[.12,.2,.3]};
const RUN_W=600,RUN_H=340,RUN_G=270; // lienzo y altura del suelo
/* ---- Camina y esquiva · estilo cuaderno de crayones ----
   Todo se dibuja "a mano": trazos temblorosos, relleno con grano de papel y capas que se mueven a distinta velocidad.
   Las capas fijas se pre-dibujan una sola vez (runLoad) y luego solo se desplazan, así que va suave. */
const RUN_S=2,RUN_INK='#4a3a33';
const runIm={};
function rnRng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function rnCv(w,h){const c=document.createElement('canvas');c.width=Math.ceil(w*RUN_S);c.height=Math.ceil(h*RUN_S);const x=c.getContext('2d');x.scale(RUN_S,RUN_S);x.lineJoin='round';x.lineCap='round';return[c,x]}
let RN_SP=null;
function rnSpeck(){if(RN_SP)return RN_SP;const[c,x]=rnCv(120,120),r=rnRng(7);x.fillStyle='#000';for(let i=0;i<560;i++){x.globalAlpha=.25+r()*.6;const s=.35+r()*.9;x.beginPath();x.ellipse(r()*120,r()*120,s,s*(.5+r()),r()*3,0,7);x.fill()}return RN_SP=c}
function rnGrain(c,a){const x=c.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-out';x.globalAlpha=a;x.fillStyle=x.createPattern(rnSpeck(),'repeat');x.fillRect(0,0,c.width,c.height);x.restore()}
function rnPath(x,p,r,amp,close){const q=p.map(([a,b])=>[a+(r()-.5)*amp,b+(r()-.5)*amp]),n=q.length;x.beginPath();
 if(close){x.moveTo((q[0][0]+q[n-1][0])/2,(q[0][1]+q[n-1][1])/2);for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n];x.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}x.closePath()}
 else{x.moveTo(q[0][0],q[0][1]);for(let i=1;i<n-1;i++){const a=q[i],b=q[i+1];x.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}x.lineTo(q[n-1][0],q[n-1][1])}}
// relleno + contorno doble (el contorno no coincide exacto con el relleno, como el crayón)
function rnInk(x,p,r,o){const amp=o.amp??2.2,cl=o.close!==false;
 if(o.fill){rnPath(x,p,r,amp,cl);x.fillStyle=o.fill;x.fill()}
 if(o.ink!==null){x.strokeStyle=o.ink||RUN_INK;for(let k=0;k<2;k++){rnPath(x,p,r,amp,cl);x.lineWidth=(o.lw||2.6)*(k?.5:1);x.globalAlpha=k?.65:.95;x.stroke()}x.globalAlpha=1}}
function rnHatch(x,x0,y0,x1,y1,gap,len,r,col,lw,al){x.save();x.strokeStyle=col;x.lineWidth=lw;x.globalAlpha=al;for(let py=y0;py<y1;py+=gap)for(let px=x0;px<x1;px+=gap){const a=px+(r()-.5)*gap*.7,b=py+(r()-.5)*gap*.7;x.beginPath();x.moveTo(a,b);x.lineTo(a-len*.55,b+len);x.stroke()}x.restore()}
function rnCirc(cx,cy,rad,n=9){const o=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;o.push([cx+Math.cos(a)*rad,cy+Math.sin(a)*rad])}return o}
function rnSky(){const[c,x]=rnCv(RUN_W,RUN_H),r=rnRng(3),g=x.createLinearGradient(0,0,0,RUN_G);g.addColorStop(0,'#b7dce0');g.addColorStop(.7,'#e4f0dc');g.addColorStop(1,'#fbf0d2');x.fillStyle=g;x.fillRect(0,0,RUN_W,RUN_H);
 for(const[bx,by,br,col]of[[110,70,120,'#ffffff'],[400,40,150,'#f8dfc0'],[560,120,110,'#d4ecdc'],[250,130,100,'#ffffff']]){x.globalAlpha=.22;x.fillStyle=col;x.beginPath();x.arc(bx,by,br,0,7);x.fill()}x.globalAlpha=1;
 x.strokeStyle='#e8b04e';x.lineWidth=2.4;x.globalAlpha=.85;for(let i=0;i<11;i++){const a=i/11*6.283+.2,l=29+r()*7;x.beginPath();x.moveTo(505+Math.cos(a)*31,56+Math.sin(a)*31);x.lineTo(505+Math.cos(a)*(31+l*.5),56+Math.sin(a)*(31+l*.5));x.stroke()}x.globalAlpha=1;
 rnInk(x,rnCirc(505,56,23,12),r,{fill:'#ffe18f',ink:'#d3963a',lw:2.4,amp:1.6});rnGrain(c,.28);return c}
function rnHills(TW,base,a1,a2,ph,col,ink,seed){const[c,x]=rnCv(TW,RUN_G+10),r=rnRng(seed),f=u=>base-a1*Math.sin(u*6.2832+ph)-a2*Math.sin(u*18.85+ph*2.3)-1.4*Math.sin(u*182+ph),pts=[];
 for(let px=0;px<=TW;px+=6)pts.push([px,f(px/TW)]);x.beginPath();x.moveTo(0,RUN_G+10);pts.forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(TW,RUN_G+10);x.closePath();x.fillStyle=col;x.fill();
 for(let i=0;i<46;i++){const px=r()*TW,py=f(px/TW)+10+r()*26;x.strokeStyle=ink;x.globalAlpha=.3;x.lineWidth=1.6;x.beginPath();x.moveTo(px,py);x.lineTo(px-4,py+8);x.stroke()}x.globalAlpha=.85;
 x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.strokeStyle=ink;x.lineWidth=2.2;x.stroke();x.globalAlpha=1;rnGrain(c,.22);return c}
function rnTrees(){const TW=720,[c,x]=rnCv(TW,RUN_G+6),r=rnRng(21);
 const tree=(cx,h,s)=>{const w=h*.28;rnInk(x,[[cx-w*.18,RUN_G+4],[cx-w*.14,RUN_G-h*.5],[cx+w*.14,RUN_G-h*.5],[cx+w*.18,RUN_G+4]],r,{fill:'#a98160',lw:2,amp:1.4,ink:'#5b4636'});
  const fy=RUN_G-h*.68,R=h*.34;rnInk(x,[[cx-R*1.05,fy+R*.4],[cx-R*.9,fy-R*.5],[cx-R*.2,fy-R*1.05],[cx+R*.6,fy-R*.9],[cx+R*1.05,fy-R*.1],[cx+R*.8,fy+R*.6],[cx,fy+R*.8]],r,{fill:s,lw:2.4,amp:2.6,ink:'#53684a'});
  rnInk(x,[[cx-R*.55,fy-R*.5],[cx-R*.1,fy-R*.8],[cx+R*.1,fy-R*.45],[cx-R*.3,fy-R*.2]],r,{fill:'rgba(255,255,255,.18)',ink:null,amp:1.4});
  rnHatch(x,cx-R*.2,fy+R*.1,cx+R*.8,fy+R*.7,6,6,r,'#4d7345',1.5,.5)};
 const bush=(cx,w)=>{rnInk(x,[[cx-w/2,RUN_G+3],[cx-w*.45,RUN_G-w*.3],[cx-w*.1,RUN_G-w*.5],[cx+w*.3,RUN_G-w*.4],[cx+w/2,RUN_G+3]],r,{fill:'#9ac98f',lw:2.1,amp:2,ink:'#53684a'});rnHatch(x,cx-w*.1,RUN_G-w*.3,cx+w*.4,RUN_G,5,5,r,'#5a8a52',1.4,.45)};
 const spots=[[60,92,'#8fbf84'],[190,70,'#9ccb8e'],[330,104,'#86b97c'],[470,78,'#9ccb8e'],[610,96,'#8fbf84']];
 [[125,46],[262,38],[400,50],[540,40],[675,44]].forEach(b=>bush(b[0],b[1]));spots.forEach(s=>tree(s[0],s[1],s[2]));rnGrain(c,.18);return c}
function rnGround(){const TW=600,top=24,[c,x]=rnCv(TW,RUN_H-RUN_G+top),r=rnRng(5),Hh=RUN_H-RUN_G+top,e=u=>top+Math.sin(u*6.2832*2)*1.6+Math.sin(u*6.2832*9+1)*.9;
 x.fillStyle='#a8825c';x.fillRect(0,top+16,TW,Hh);
 x.fillStyle='#98ce6e';x.beginPath();x.moveTo(0,Hh);for(let px=0;px<=TW;px+=5)x.lineTo(px,e(px/TW));x.lineTo(TW,top+18);for(let px=TW;px>=0;px-=5)x.lineTo(px,top+17+Math.sin(px/TW*6.2832*5+2)*3);x.closePath();x.fill();
 x.fillStyle='#98ce6e';x.fillRect(0,top+1,TW,10);
 x.beginPath();for(let px=0;px<=TW;px+=5){const y=e(px/TW);px?x.lineTo(px,y):x.moveTo(px,y)}x.strokeStyle=RUN_INK;x.lineWidth=2.6;x.stroke();
 x.beginPath();for(let px=0;px<=TW;px+=5){const y=top+17+Math.sin(px/TW*6.2832*5+2)*3;px?x.lineTo(px,y):x.moveTo(px,y)}x.strokeStyle='#6d8a4a';x.lineWidth=2;x.globalAlpha=.8;x.stroke();x.globalAlpha=1;
 rnHatch(x,4,top+24,TW-4,Hh-2,13,7,r,'#7d5c3d',1.7,.55);
 for(let i=0;i<9;i++){const px=20+r()*(TW-40),py=top+28+r()*(Hh-top-36),w=4+r()*5;rnInk(x,rnCirc(px,py,w,7),r,{fill:'#d8c3a0',lw:1.5,amp:1.2,ink:'#6b5038'})}
 x.strokeStyle='#5f9a46';x.lineWidth=2;for(let px=10;px<TW-10;px+=22+r()*14){const h=5+r()*7;for(const d of[-3,0,3]){x.beginPath();x.moveTo(px,top+3);x.quadraticCurveTo(px+d*.4,top-h*.6,px+d,top-h);x.stroke()}}
 const fl=(px,col)=>{const py=top-12-r()*4;x.strokeStyle='#5f9a46';x.lineWidth=1.8;x.beginPath();x.moveTo(px,top+3);x.quadraticCurveTo(px+2,top-5,px,py);x.stroke();
  for(let k=0;k<5;k++){const a=k/5*6.283;x.fillStyle=col;x.strokeStyle='#8c6f5e';x.lineWidth=1;x.beginPath();x.ellipse(px+Math.cos(a)*3.2,py+Math.sin(a)*3.2,2.5,2,a,0,7);x.fill();x.stroke()}x.fillStyle='#f6c744';x.beginPath();x.arc(px,py,2,0,7);x.fill()};
 [48,150,262,371,468,560].forEach((px,i)=>fl(px,['#fff7f0','#ffd3dc','#fff7f0','#ffe9a8','#ffd3dc','#fff7f0'][i]));
 rnGrain(c,.2);return c}
function rnFg(){const TW=900,[c,x]=rnCv(TW,46),r=rnRng(9);
 for(const px of[40,170,330,440,600,720,840]){const h=24+r()*18;for(const d of[-9,-4,0,5,10]){x.beginPath();x.moveTo(px+d*.6,48);x.quadraticCurveTo(px+d*1.5,48-h*.6,px+d*2.2+(r()-.5)*6,48-h*(.7+r()*.3));x.strokeStyle=d%2?'#4e8a3b':'#3f7a31';x.lineWidth=3.2;x.stroke()}}
 rnGrain(c,.15);return c}
function rnCloud(v){const[c,x]=rnCv(150,66),r=rnRng(40+v),cs=[[[40,40,20],[66,30,26],[96,38,20],[118,44,14],[26,46,13]],[[34,42,17],[58,32,23],[84,40,19],[108,45,13]],[[44,40,22],[74,28,28],[104,40,21],[130,46,13],[20,47,11]]][v];
 for(const[cx,cy,rad]of cs){rnPath(x,rnCirc(cx,cy,rad,10),r,2,true);x.strokeStyle='#9fb6bf';x.lineWidth=2.6;x.stroke()}
 x.fillStyle='#fffdf6';for(const[cx,cy,rad]of cs){rnPath(x,rnCirc(cx,cy,rad-.6,10),r,1.4,true);x.fill()}
 rnGrain(c,.12);return c}
function rnSprite(w,h,seed,fn){const P=12,[c,x]=rnCv(w+P*2,h+P*2),r=rnRng(seed);x.translate(P,P);fn(x,r,w,h);rnGrain(c,.2);c._p=P;return c}
function rnRock(v){return rnSprite(46,42,11+v*7,(x,r,w,h)=>{const p=v?[[0,h],[-3,h*.55],[6,h*.1],[w*.4,-2],[w*.78,h*.08],[w+3,h*.5],[w,h]]:[[0,h],[1,h*.5],[w*.2,h*.08],[w*.55,-1],[w*.92,h*.3],[w,h]];
 rnInk(x,p,r,{fill:'#b8bfc3',lw:3,amp:2.2});rnInk(x,[[w*.2,h*.55],[w*.22,h*.28],[w*.45,h*.14],[w*.52,h*.3],[w*.35,h*.5]],r,{fill:'#dde1e0',ink:null,amp:1.4});
 rnHatch(x,w*.5,h*.45,w*.92,h*.92,6,8,r,'#848c93',1.6,.65);rnInk(x,[[w*.28,h*.08],[w*.5,-3],[w*.78,h*.18],[w*.6,h*.3],[w*.42,h*.22]],r,{fill:'#92c46e',lw:1.9,amp:1.3,ink:'#4f7a3f'});
 if(v){x.strokeStyle='#5f9a46';x.lineWidth=1.8;x.beginPath();x.moveTo(w*.62,h*.1);x.quadraticCurveTo(w*.64,-8,w*.6,-12);x.stroke();x.fillStyle='#ffd3dc';x.strokeStyle='#8c6f5e';x.lineWidth=1;x.beginPath();x.arc(w*.6,-13,3.4,0,7);x.fill();x.stroke();x.fillStyle='#f6c744';x.beginPath();x.arc(w*.6,-13,1.4,0,7);x.fill()}})}
function rnLog(){return rnSprite(80,34,17,(x,r,w,h)=>{rnInk(x,[[2,h],[-1,h*.5],[6,2],[w-16,-1],[w-6,h*.45],[w-14,h],[w*.4,h+1]],r,{fill:'#b98558',lw:3,amp:2});
 x.strokeStyle='#8a5e3b';x.lineWidth=1.7;x.globalAlpha=.8;for(const[a,b,c2]of[[10,.3,.52],[22,.62,.8],[40,.28,.46],[52,.6,.78]]){x.beginPath();x.moveTo(a,h*b);x.quadraticCurveTo(a+9,h*(b+c2)/2-3,a+20,h*c2);x.stroke()}x.globalAlpha=1;
 rnInk(x,rnCirc(w-12,h*.5,h*.46,10).map(([a,b])=>[(a-(w-12))*.5+(w-12),b]),r,{fill:'#ecc896',lw:2.2,amp:1.2});x.strokeStyle='#a87a4c';x.lineWidth=1.3;for(const k of[.55,.28]){x.beginPath();x.ellipse(w-12,h*.5,6*k*1.8,h*.4*k*1.5,0,0,7);x.stroke()}
 rnInk(x,[[6,3],[w*.22,-3],[w*.3,4],[w*.14,8]],r,{fill:'#92c46e',lw:1.8,amp:1.2,ink:'#4f7a3f'});
 for(const[mx,my,s]of[[w*.5,-1,1],[w*.58,0,.7]]){x.fillStyle='#f4e7d4';x.strokeStyle=RUN_INK;x.lineWidth=1.6;x.beginPath();x.rect(mx-1.5*s,my-2,3*s,5);x.fill();x.stroke();x.fillStyle='#e8503f';x.beginPath();x.ellipse(mx,my-3,6*s,4.4*s,0,Math.PI,0);x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(mx-2*s,my-5*s,1,0,7);x.fill()}})}
function rnStump(){return rnSprite(42,66,23,(x,r,w,h)=>{rnInk(x,[[-3,h],[3,h*.7],[5,6],[w-5,6],[w-3,h*.7],[w+3,h]],r,{fill:'#b98558',lw:3,amp:2});
 x.strokeStyle='#8a5e3b';x.lineWidth=1.8;x.globalAlpha=.8;for(const a of[11,19,27,34]){x.beginPath();x.moveTo(a,14);x.quadraticCurveTo(a+(r()-.5)*5,h*.5,a+(a-w/2)*.3,h-2);x.stroke()}x.globalAlpha=1;
 rnInk(x,rnCirc(w/2,6,w/2-3,10).map(([a,b])=>[a,6+(b-6)*.38]),r,{fill:'#ecc896',lw:2.2,amp:1});x.strokeStyle='#a87a4c';x.lineWidth=1.3;for(const k of[.62,.3]){x.beginPath();x.ellipse(w/2,6,(w/2-4)*k,5*k,0,0,7);x.stroke()}
 x.strokeStyle='#5f9a46';x.lineWidth=2;x.beginPath();x.moveTo(w*.7,5);x.quadraticCurveTo(w*.78,-6,w*.7,-12);x.stroke();rnInk(x,[[w*.7,-12],[w*.9,-17],[w*.84,-8]],r,{fill:'#8fc06c',lw:1.6,amp:.8,ink:'#4f7a3f'});
 x.fillStyle='#f4e7d4';x.strokeStyle=RUN_INK;x.lineWidth=1.8;x.beginPath();x.rect(w-9,h-12,5,9);x.fill();x.stroke();x.fillStyle='#e8503f';x.beginPath();x.ellipse(w-6.5,h-12,9,7,0,Math.PI,0);x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(w-10,h-17,1.6,0,7);x.arc(w-4,h-15,1.2,0,7);x.fill()})}
function rnPond(){const w=116,P=12,[c,x]=rnCv(w+P*2,RUN_H-RUN_G+P+34),r=rnRng(31);x.translate(P,P+34);const top=0,Hh=RUN_H-RUN_G;
 rnInk(x,[[-2,top],[0,Hh*.5],[3,Hh+2],[w-3,Hh+2],[w,Hh*.5],[w+2,top]],r,{fill:'#7cc7e8',lw:2.8,amp:1.6,close:true});
 x.fillStyle='#5aa9d2';x.globalAlpha=.55;x.fillRect(3,top+30,w-6,Hh);x.globalAlpha=1;rnHatch(x,8,top+12,w-8,Hh,12,6,r,'#3f86ad',1.5,.5);
 rnInk(x,[[-6,top-3],[-1,top+8],[10,top+12],[14,top+2],[4,top-6]],r,{fill:'#98ce6e',lw:2,amp:1.2,ink:'#5f8a46'});rnInk(x,[[w+6,top-3],[w+1,top+8],[w-10,top+12],[w-14,top+2],[w-4,top-6]],r,{fill:'#98ce6e',lw:2,amp:1.2,ink:'#5f8a46'});
 rnInk(x,[[w*.5-16,top+9],[w*.5-6,top+4],[w*.5+12,top+6],[w*.5+17,top+13],[w*.5,top+16]],r,{fill:'#7fbf5a',lw:1.8,amp:1,ink:'#3f6e3a'});
 x.strokeStyle='#3f6e3a';x.lineWidth=1.4;x.beginPath();x.moveTo(w*.5+2,top+10);x.lineTo(w*.5+16,top+8);x.stroke();
 for(const[sx,hh]of[[-6,34],[4,44],[w+4,38],[w-6,30]]){x.strokeStyle='#6f9a4a';x.lineWidth=2.4;x.beginPath();x.moveTo(sx,top+4);x.quadraticCurveTo(sx+(sx<0?-3:3),top-hh*.5,sx+(sx<0?-1:1),top-hh);x.stroke();x.fillStyle='#8b5a3c';x.strokeStyle=RUN_INK;x.lineWidth=1.4;x.beginPath();x.ellipse(sx+(sx<0?-1:1),top-hh-5,3,7,0,0,7);x.fill();x.stroke()}
 rnGrain(c,.16);c._p=P;c._t=34;return c}
function runLoad(){if(runIm.ok)return;runIm.ok=1;const K=KMI(),mk=u=>{const i=new Image();i.src=u;return i};
 if(K&&K.walk){runIm.a=mk(K.walk.ladoDer);runIm.b=mk(K.walk.pasoDer)}else if(K){runIm.a=mk(K.f[0]);runIm.b=runIm.a}
 runIm.sky=rnSky();runIm.h1=rnHills(600,RUN_G-62,30,12,.6,'#cfe3b6','#9db98a',51);runIm.h2=rnHills(600,RUN_G-36,22,9,2.1,'#b6d99e','#86ac74',52);
 runIm.tr=rnTrees();runIm.gd=rnGround();runIm.fg=rnFg();runIm.cl=[0,1,2].map(rnCloud);runIm.rk=[rnRock(0),rnRock(1)];runIm.lg=rnLog();runIm.st=rnStump();runIm.pd=rnPond();
 runIm.ff=getComputedStyle(document.body).fontFamily||'sans-serif'}
const rnHeart=on=>`<svg class="rnh${on?'':' off'}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4S4.2 15.7 4.2 9.9A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.8 2.5c0 5.8-7.8 10.5-7.8 10.5z"/></svg>`;
const rnHearts=n=>[0,1,2].map(i=>rnHeart(i<n)).join('');
const RN_FLAG='<svg class="rnflag" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4M6 4.5h11l-2.4 3.6L17 11.7H6"/></svg>';
function rnTile(x,img,off,y,sp){const TW=img.width/RUN_S,hh=img.height/RUN_S,o=(((off*sp)%TW)+TW)%TW;for(let px=-o;px<RUN_W;px+=TW)x.drawImage(img,px,y,TW,hh)}
function rnSp(x,c,px,py){x.drawImage(c,px-c._p,py-c._p,c.width/RUN_S,c.height/RUN_S)}
function rnFly(x,cx,cy,t){x.save();x.translate(cx,cy);const f=Math.sin(t*46);x.fillStyle='rgba(228,244,252,.88)';x.strokeStyle='#6f93a6';x.lineWidth=1.2;
 for(const s of[-1,1]){x.save();x.rotate(s*(.55+.4*f));x.beginPath();x.ellipse(s*5,-6.5,3.8,8,s*.35,0,7);x.fill();x.stroke();x.restore()}
 x.fillStyle=RUN_INK;x.beginPath();x.ellipse(0,0,4.4,6.2,0,0,7);x.fill();x.beginPath();x.arc(0,-6.8,3.1,0,7);x.fill();x.fillStyle='#e0604f';x.beginPath();x.arc(-1.5,-7.3,1,0,7);x.arc(1.5,-7.3,1,0,7);x.fill();x.restore()}
function rnFx(G,k,px,py){const a=G.fx||(G.fx=[]),v=-(G.spd||230)*.85;
 if(k=='get'){a.push({k:'txt',x:px,y:py-10,vx:-60,vy:-48,l:.75,m:.75});for(let i=0;i<5;i++){const an=i/5*6.283+Math.random();a.push({k:'spk',x:px,y:py,vx:Math.cos(an)*80,vy:Math.sin(an)*80,l:.4,m:.4})}}
 else if(k=='hit'){for(let i=0;i<7;i++){const an=i/7*6.283;a.push({k:'star',x:px,y:py,vx:Math.cos(an)*130,vy:Math.sin(an)*130-60,l:.65,m:.65,r:Math.random()*6})}}
 else if(k=='land'){for(let i=0;i<6;i++)a.push({k:'puff',x:px+(i-2.5)*7,y:py-3,vx:v*.3+(i-2.5)*26,vy:-16-Math.random()*12,l:.5,m:.5,s:5+Math.random()*3})}
 else a.push({k:'puff',x:px,y:py-3,vx:v*.5,vy:-12,l:.34,m:.34,s:3.4})}
function rnFxStep(G,dt){const a=G.fx;if(!a)return;for(const f of a){f.l-=dt;f.x+=(f.vx||0)*dt;f.y+=(f.vy||0)*dt;if(f.k=='star')f.vy+=420*dt;else{f.vx*=.95;f.vy*=.95}}G.fx=a.filter(f=>f.l>0)}
function rnFxDraw(x,G){if(!G.fx)return;for(const f of G.fx){const al=Math.max(0,f.l/f.m);x.save();x.globalAlpha=Math.min(1,al*1.6);
 if(f.k=='txt'){x.font='800 18px '+runIm.ff;x.textAlign='center';x.lineWidth=4.5;x.strokeStyle=RUN_INK;x.strokeText('+1',f.x,f.y);x.fillStyle='#ffd45f';x.fillText('+1',f.x,f.y)}
 else if(f.k=='spk'){x.strokeStyle='#ffd45f';x.lineWidth=2.2;x.beginPath();x.moveTo(f.x-4,f.y);x.lineTo(f.x+4,f.y);x.moveTo(f.x,f.y-4);x.lineTo(f.x,f.y+4);x.stroke()}
 else if(f.k=='star'){x.translate(f.x,f.y);x.rotate(f.r+f.l*7);x.beginPath();for(let i=0;i<10;i++){const rr=i%2?3:7,a=i/10*6.283;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.closePath();x.fillStyle='#ff9d86';x.strokeStyle=RUN_INK;x.lineWidth=1.6;x.fill();x.stroke()}
 else{const s=f.s*(1+(1-al)*.9);x.globalAlpha=al*.85;x.fillStyle='#fff7e3';x.strokeStyle='#b9a583';x.lineWidth=1.3;x.beginPath();x.arc(f.x,f.y,s,0,7);x.fill();x.stroke()}x.restore()}}
function iRun(){const lv=gm.lv??1;Object.assign(gm,{y:0,vy:0,sc:0,dist:0,fl:0,lives:3,ob:[],it:[],cl:[{x:90,y:50},{x:320,y:30},{x:540,y:70}],t:0,base:RUN_LV.spd[lv],spd:RUN_LV.spd[lv],nx:520,wait:1,run:1,inv:0,shk:0,ff:0,hx:0,fx:[],sq:0,pf:0})}
function gRun(){return stt(`${FIC.mosca.replace('class="fi"','class="fi" style="width:1.3em;height:1.3em;vertical-align:-.3em"')} <b id="rnf">${gm.fl}</b> · ${RN_FLAG} <b id="rnd">${Math.floor(gm.dist/60)}</b> m · <span id="rnl" class="rnhs" data-n="${gm.lives}">${rnHearts(gm.lives)}</span> · ${LVN[gm.lv??1]}`)
 +`<div class="g-run"><canvas id="run" width="${RUN_W*RUN_S}" height="${RUN_H*RUN_S}"></canvas></div><p class="g-st" id="rnh" style="font-size:.95rem;color:var(--mu)">${gm.wait?'Toca la pantalla (o la barra espaciadora) para empezar':'Toca para saltar · mantén para saltar más alto'}</p><button class="pri" data-a="zrj:" style="display:block;margin:6px auto;min-width:220px;height:56px;font-size:1.05rem;touch-action:manipulation">${_i('<path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/>')}Saltar</button>`}
function runJump(){const G=gm;if(!G||G.g!='run'||!G.run||G.over||G.paused)return;
 if(G.wait){G.wait=0;const h=$('#rnh');if(h)h.textContent='Toca para saltar · mantén para saltar más alto'}
 if(G.y<=.5&&G.vy>=0){G.vy=-760;G.hold=1;sfx('jump');vib(8)}}
function runRel(){const G=gm;if(!G||G.g!='run')return;if(G.vy<-300)G.vy*=.55}
function runHud(G){const f=$('#rnf'),d=$('#rnd'),l=$('#rnl');if(f&&f.textContent!=G.fl)f.textContent=G.fl;const m=Math.floor(G.dist/60);if(d&&d.textContent!=m)d.textContent=m;if(l&&l.dataset.n!=G.lives){l.dataset.n=G.lives;l.innerHTML=rnHearts(Math.max(0,G.lives))}}
function runSpawn(G){const lv=G.lv??1,X=RUN_W+60;let o;
 if(Math.random()<RUN_LV.pond[lv]&&G.dist>700)o={t:'pond',x:X,w:116,h:0};
 else{const k=['rock','log','stump'][Math.floor(Math.random()*3)];o=k=='rock'?{t:k,x:X,w:46,h:42}:k=='log'?{t:k,x:X,w:80,h:34}:{t:k,x:X,w:42,h:66}}
 o.v=Math.random()*2|0;G.ob.push(o);
 if(Math.random()<.75)for(let j=0;j<3;j++)G.it.push({t:'fly',x:o.x+o.w/2+(j-1)*40,y:118+Math.sin(j/2*Math.PI)*50,ph:Math.random()*6});
 const g=RUN_LV.gap[lv];G.nx=G.spd*(g[0]+Math.random()*(g[1]-g[0]))+o.w}
function runEnd(G){const m=Math.floor(G.dist/60);finish('Recorriste '+m+' m · '+G.fl+(G.fl==1?' mosca':' moscas'),[{k:me,p:lvp(Math.min(60,Math.floor(G.dist/700)+G.fl*2))}],'🐸')}
function runStep(G,dt){const lv=G.lv??1,KX=120;
 G.t+=dt;G.spd=Math.min(G.base+150,G.base+RUN_LV.acc[lv]*G.t);const v=G.spd*dt;G.dist+=v;G.hx+=v;
 if(G.y>0||G.vy<0){G.vy+=2300*dt;G.y-=G.vy*dt;if(G.y<=0){if(G.vy>250){rnFx(G,'land',KX,RUN_G);G.sq=.16}G.y=0;G.vy=0}}
 G.ff+=dt*(G.spd/230)*7;if(G.inv>0)G.inv-=dt;if(G.shk>0)G.shk-=dt;if(G.sq>0)G.sq-=dt;G.pf=(G.pf||0)-dt;if(G.y<1&&G.pf<=0){G.pf=.22;rnFx(G,'step',KX-26,RUN_G)}rnFxStep(G,dt);
 for(const o of G.ob)o.x-=v;for(const i of G.it)i.x-=v;
 for(const c of G.cl){c.x-=v*.22;if(c.x<-110){c.x+=RUN_W+240;c.y=26+Math.random()*80}}
 G.nx-=v;if(G.nx<=0)runSpawn(G);
 for(const o of G.ob){if(o.dead||G.inv>0)continue;
  const hit=o.t=='pond'?(KX+22>o.x+18&&KX-22<o.x+o.w-18&&G.y<8):(KX+26>o.x+4&&KX-26<o.x+o.w-4&&G.y<o.h-6);
  if(hit){o.dead=1;G.lives--;rnFx(G,'hit',KX,RUN_G-G.y-60);G.inv=1.4;G.shk=.35;sfx('hit');vib([60,40,60]);runHud(G);if(G.lives<=0){runEnd(G);return}}}
 for(const i of G.it){if(i.got)continue;if(Math.abs(i.x-KX)<34&&i.y>=G.y-14&&i.y<=G.y+120){i.got=1;G.fl++;rnFx(G,'get',i.x,RUN_G-i.y);sfx('coin');vib(6);runHud(G)}}
 G.ob=G.ob.filter(o=>o.x+o.w>-60);G.it=G.it.filter(i=>i.x>-60&&!i.got)}
function runDraw(G,now){const c=document.getElementById('run');if(!c)return;if(!runIm.sky)runLoad();const x=c.getContext('2d'),W=RUN_W,H=RUN_H,G0=RUN_G,KX=120,dt=Math.min(.05,(now-(G._lt||now))/1000);G._lt=now;
 x.setTransform(RUN_S,0,0,RUN_S,0,0);x.clearRect(0,0,W,H);x.save();x.lineJoin='round';x.lineCap='round';
 if(G.shk>0)x.translate((Math.random()-.5)*8,(Math.random()-.5)*6);
 x.drawImage(runIm.sky,-8,-8,W+16,H+16);
 // pájaros
 x.strokeStyle='#6d7f83';x.lineWidth=2.2;for(let k=0;k<2;k++){const bx=((now/1000*(17+k*6)+k*290)%(W+120))-60,by=44+k*34+Math.sin(now/900+k)*5,w=Math.sin(now/130+k*2)*5;x.beginPath();x.moveTo(bx-9,by-w);x.quadraticCurveTo(bx-4,by-w-4,bx,by);x.quadraticCurveTo(bx+4,by-w-4,bx+9,by-w);x.stroke()}
 G.cl.forEach((c2,i)=>x.drawImage(runIm.cl[i%3],c2.x-75,c2.y-33,150,66));
 rnTile(x,runIm.h1,G.hx,0,.1);rnTile(x,runIm.h2,G.hx,0,.22);rnTile(x,runIm.tr,G.hx,0,.42);
 rnTile(x,runIm.gd,G.hx,G0-24,1);
 for(const o of G.ob)if(o.t=='pond'){const p=runIm.pd;rnSp(x,p,o.x,G0-p._t);x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2.2;for(let k=0;k<2;k++){const rx=o.x+26+k*44+Math.sin(now/600+k*2)*5,ry=G0+9+k*8;x.globalAlpha=.55+.4*Math.sin(now/420+k);x.beginPath();x.moveTo(rx-9,ry);x.quadraticCurveTo(rx,ry-3,rx+9,ry);x.stroke()}x.globalAlpha=1}
 // sombras bajo las moscas
 for(const i of G.it){const hh=Math.min(1,i.y/160);x.fillStyle='rgba(58,74,40,.2)';x.beginPath();x.ellipse(i.x,G0+4,9*(1-hh*.4),2.6*(1-hh*.4),0,0,7);x.fill()}
 for(const o of G.ob){if(o.t=='pond')continue;x.save();x.globalAlpha=o.dead?.45:1;const v=(o.v||0)%2;
  if(o.t=='rock')rnSp(x,runIm.rk[v],o.x,G0-o.h);else if(o.t=='log')rnSp(x,runIm.lg,o.x,G0-o.h);else rnSp(x,runIm.st,o.x,G0-o.h);x.restore()}
 for(const i of G.it){if(i.got)continue;rnFly(x,i.x,G0-i.y+Math.sin(now/260+i.ph)*4,now/1000+i.ph)}
 // Kerman
 const sh=Math.max(.45,1-G.y/220);x.fillStyle='rgba(58,74,40,.3)';x.beginPath();x.ellipse(KX,G0+5,38*sh,7*sh,0,0,7);x.fill();
 const air=G.y>1,im=(Math.floor(G.ff)%2||air)?runIm.b:runIm.a,h=150,w=h*640/604,t=G.sq>0?G.sq/.16:0;let sx=1+.13*t,sy=1-.12*t;if(air&&G.vy<-150){sx=.96;sy=1.06}
 const bob=air||G.wait?0:-Math.abs(Math.sin(G.ff*Math.PI))*3.5,blink=G.inv>0&&Math.floor(now/90)%2;
 if(!blink&&im&&im.complete){x.save();x.translate(KX,G0-G.y+bob);x.rotate(air?(G.vy<0?-.07:.06):0);x.scale(sx,sy);x.drawImage(im,-w/2,-h*580/604,w,h);x.restore()}
 else if(!blink&&!(im&&im.complete)){x.font='60px serif';x.textAlign='center';x.fillText('🐸',KX,G0-G.y)}
 rnFxDraw(x,G);
 rnTile(x,runIm.fg,G.hx,H-46,1.45);
 // pétalos
 if(!G.pt)G.pt=Array.from({length:9},()=>({x:Math.random()*W,y:Math.random()*H*.7,s:Math.random(),ph:Math.random()*6}));
 for(const p of G.pt){p.x-=((G.wait?0:(G.spd||200))*.5+14)*(.6+p.s*.7)*dt;p.y+=(12+p.s*10)*dt;if(p.x<-10||p.y>G0-6){p.x=W+10+Math.random()*60;p.y=Math.random()*G0*.5}
  x.save();x.translate(p.x,p.y+Math.sin(now/700+p.ph)*4);x.rotate(now/900+p.ph);x.fillStyle='#f9c9d3';x.strokeStyle='#a8647a';x.lineWidth=1;x.beginPath();x.ellipse(0,0,4.4,2.6,0,0,7);x.fill();x.stroke();x.restore()}
 if(G.wait){x.save();x.translate(W/2,86);x.rotate(-.025);rnInk(x,[[-128,-23],[128,-25],[131,23],[-126,25]],rnRng(3),{fill:'#fff6dc',lw:2.6,amp:2.2,ink:'#6a5547'});x.fillStyle='#5a463a';x.font='700 21px '+runIm.ff;x.textAlign='center';x.textBaseline='middle';x.fillText('Toca para empezar',0,1);x.restore()}
 x.restore()}

function runGo(){const G=gm;runLoad();G.run=1;let last=performance.now();
 const frame=now=>{if(gm!==G||V!='game')return;const dt=Math.min(.033,(now-last)/1000);last=now;if(!G.over&&!G.paused&&!G.wait)runStep(G,dt);runDraw(G,now);requestAnimationFrame(frame)};requestAnimationFrame(frame)}
document.addEventListener('pointerdown',e=>{if(!gm||gm.g!='run'||V!='game')return;if(e.target.id=='run'||(e.target.closest&&e.target.closest('[data-a="zrj:"]')))runJump()});
document.addEventListener('pointerup',()=>{if(gm&&gm.g=='run')runRel()});
document.addEventListener('keydown',e=>{if(V!='game'||!gm||gm.g!='run')return;if(e.key==' '||e.key=='ArrowUp'){e.preventDefault();if(!e.repeat)runJump()}});
document.addEventListener('keyup',e=>{if(gm&&gm.g=='run'&&(e.key==' '||e.key=='ArrowUp'))runRel()});
const FRAR=['Basura','Común','Poco común','Rara','Épica','Legendaria'],FRC=['#8a8f98','#4f9a3a','#2f86c6','#8a4fd0','#d9540f','#d19a12'];
const FWAIT=[1300,3900],FBITE=[5000,5000,5000];
/* DIFICULTAD POR LO QUE PESCAS (el nivel del juego solo cambia qué tan seguido sale cada cosa). Un valor por rareza: [basura, común, poco común, rara, épica, legendaria] */
const FDF={bar:[.46,.46,.34,.26,.19,.14],sp:[.65,.7,1,1.3,1.65,2],jit:[.26,.28,.4,.5,.62,.72],gain:[.32,.32,.26,.23,.21,.19],loss:[.06,.06,.11,.15,.2,.25]}; // tamaño de la barra verde · nervios del pez · cuánto salta · cuánto sube/baja el progreso // espera (ms) · ventana para jalar (ms) · tamaño de la barra verde por nivel · factor por rareza · nervios del pez
const FSH=[ // w = probabilidad relativa [Fácil, Medio, Difícil] · r = rareza (0 basura … 5 legendaria) · p = puntos · f = comida que queda en la despensa · c = KermanCoins
 {id:'bota',e:'🥾',n:'una bota vieja',r:0,p:0,w:[18,14,10]},
 {id:'lata',e:'🥫',n:'una lata vacía',r:0,p:0,w:[12,10,8]},
 {id:'mosca',e:'🪰',n:'una mosca',r:1,p:1,f:'mosca',w:[22,16,12]},
 {id:'pececito',e:'🐟',n:'un pececito',r:1,p:1,f:'pececito',w:[24,20,15]},
 {id:'camaron',e:'🦐',n:'un camarón',r:1,p:2,f:'camaron',w:[14,13,11]},
 {id:'fresa',e:'🍓',n:'una fresa flotando',r:2,p:2,f:'fresa',w:[6,7,7]},
 {id:'sandia',e:'🍉',n:'una sandía',r:2,p:3,f:'sandia',w:[4,5,6]},
 {id:'galleta',e:'🍪',n:'una galleta',r:2,p:3,f:'galleta',w:[4,5,6]},
 {id:'pezglobo',e:'🐡',n:'un pez globo',r:2,p:4,f:'pezglobo',w:[5,7,9]},
 {id:'pulpo',e:'🐙',n:'un pulpo',r:3,p:6,f:'pulpo',w:[1.6,3.2,5]},
 {id:'pezdorado',e:'🐠',n:'un pez dorado',r:3,p:8,f:'pezdorado',w:[1.2,2.6,4.5]},
 {id:'c1',e:'🪙',n:'1 KermanCoin',r:3,p:4,c:1,w:[.9,2,3.5]},
 {id:'c5',e:'🪙',n:'5 KermanCoins',r:3,p:8,c:5,w:[.35,.9,1.8]},
 {id:'c10',e:'💰',n:'10 KermanCoins',r:4,p:12,c:10,w:[.15,.45,1]},
 {id:'tiburon',e:'🦈',n:'un tiburón',r:4,p:15,f:'tiburon',w:[.4,1,2.2]},
 {id:'ballena',e:'🐋',n:'una ballenita',r:5,p:25,f:'ballena',w:[.15,.4,1.2]},
 {id:'c35',e:'💎',n:'35 KermanCoins',r:5,p:35,c:35,w:[.02,.12,.5]}];
const fishRoll=lv=>{const T=FSH.reduce((a,x)=>a+x.w[lv],0);let r=Math.random()*T;for(const x of FSH){r-=x.w[lv];if(r<0)return x}return FSH[2]};
function iFish(){Object.assign(gm,{used:0,pt:0,cn:0,st:'idle',tm:0,log:{},fi:null,msg:'',pop:null,pr:0,run:0,tc:0,tx:72,ty:62,cx:57,cy:33,bnd:0,dom:null,mood:'idle',last:0,hold:0,hb:.27,bc:.135,bv:0,fp:.5,ft:.5,fsp:1,rtm:0,pg:.3,perf:1,had:0,rt:0})}
function fishKer(G){const K=KMI();if(!K)return '<span class="fs-k fs-ke" id="fsk">🐸</span>';
 const o=rpOn(),r=o?rpGet(o):null; // Kerman con la ropa que tiene puesta
 return `<div class="fs-k fs-kw" id="fsk"><img id="fski" alt="Kerman" draggable="false"${r&&r.nb?` class="rpnb${r.nb==2?' rpnb2':''}"`:''} src="${kmSrcOf(K,G.mood)||kmSrcOf(K,'idle')}">${o?rpOv(o,1):''}</div>`}
const FWV=y=>`M-20 ${y}q5 -1.5 10 0`+'t10 0'.repeat(14);
function fishScene(){
 const wv=(y,c,o,w)=>`<g class="fs-wv ${c}"><path d="${FWV(y)}" fill="none" stroke="#fff" stroke-opacity="${o}" stroke-width="${w}"/></g>`;
 const cloud=(c,x,y,k)=>`<g class="fs-cl ${c}"><g fill="#fff" opacity=".92" transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="9" ry="3.3"/><ellipse cx="5" cy="-2.4" rx="5.6" ry="3.1"/><ellipse cx="-5" cy="-1.6" rx="4.6" ry="2.5"/></g></g>`;
 return `<svg class="fs-bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs>
<linearGradient id="fsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc1f2"/><stop offset=".75" stop-color="#d3f0ff"/><stop offset="1" stop-color="#fff4dc"/></linearGradient>
<linearGradient id="fsSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63c8f0"/><stop offset=".4" stop-color="#2b88c0"/><stop offset="1" stop-color="#123c68"/></linearGradient>
<radialGradient id="fsSun"><stop offset="0" stop-color="#fffbd0"/><stop offset=".3" stop-color="#ffe680" stop-opacity=".9"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>
<linearGradient id="fsWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c58a4b"/><stop offset="1" stop-color="#94602d"/></linearGradient></defs>
<rect width="100" height="45" fill="url(#fsSky)"/>
<circle cx="86" cy="14" r="19" fill="url(#fsSun)"/><circle cx="86" cy="14" r="6" fill="#fff6b0"/>
${cloud('',10,13,1)}${cloud('b',40,8,.8)}${cloud('c',70,19,.65)}
<path d="M0 45V37c7-5 13-3 20 0 8-6 16-8 24-2 9-5 18-3 26 1 9-4 19-3 30 2v7z" fill="#8cc1a6"/>
<path d="M0 45v-4c6-3 11-2 17 1 7-4 13-5 20-1 8-4 16-3 23 0 9-3 17-2 25 2 6-2 10-2 15 0v2z" fill="#4f9c78"/>
<g fill="#2f7a58"><path d="M6 43l3-9 3 9zM11 43l3-11 3 11zM72 43l3-9 3 9zM77 43l3-12 3 12zM90 43l3-8 3 8z"/></g>
<rect y="45" width="100" height="55" fill="url(#fsSea)"/><rect y="45" width="100" height="1.8" fill="#fff" opacity=".4"/>
${wv(50,'',.35,.6)}${wv(58,'b',.28,.6)}${wv(68,'c',.22,.7)}${wv(79,'b',.18,.7)}${wv(91,'',.14,.8)}
<g class="fs-gl" fill="#fff" opacity=".7"><ellipse cx="82" cy="52" rx="3.4" ry=".5"/><ellipse cx="90" cy="57" rx="2.6" ry=".4"/><ellipse cx="78" cy="62" rx="3" ry=".4"/><ellipse cx="88" cy="68" rx="2.4" ry=".4"/><ellipse cx="80" cy="74" rx="2.8" ry=".4"/></g>
<g fill="#37a053" stroke="#1f6a38" stroke-width=".35"><ellipse cx="14" cy="90" rx="5.4" ry="1.9"/><ellipse cx="24" cy="94" rx="4" ry="1.5"/><ellipse cx="60" cy="95" rx="5" ry="1.8"/></g><circle cx="15.6" cy="89.3" r="1.1" fill="#ff9ec4"/><circle cx="61.5" cy="94.3" r="1" fill="#fff"/>
<ellipse cx="22" cy="79" rx="24" ry="2.6" fill="#08304f" opacity=".28"/>
<g fill="#5a3818"><rect x="5" y="68" width="3.4" height="11"/><rect x="21" y="68" width="3.4" height="11"/><rect x="40" y="68" width="3.4" height="11"/></g>
<g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".35"><ellipse cx="6.7" cy="79.4" rx="3.2" ry=".8"/><ellipse cx="22.7" cy="79.4" rx="3.2" ry=".8"/><ellipse cx="41.7" cy="79.4" rx="3.2" ry=".8"/></g>
<rect x="0" y="62" width="48" height="5.4" fill="url(#fsWood)"/><rect x="0" y="67.4" width="48" height="2.6" fill="#6d4420"/>
<g stroke="#7a4d22" stroke-width=".4"><path d="M8 62v5.4M16 62v5.4M24 62v5.4M32 62v5.4M40 62v5.4"/></g><rect x="0" y="62" width="48" height=".9" fill="#e6b277" opacity=".7"/>
<g fill="#3a2a16"><circle cx="4" cy="64.7" r=".5"/><circle cx="12" cy="64.7" r=".5"/><circle cx="20" cy="64.7" r=".5"/><circle cx="28" cy="64.7" r=".5"/><circle cx="36" cy="64.7" r=".5"/><circle cx="44" cy="64.7" r=".5"/></g>
</svg>`}
function fishFg(){const D=[[-5,-9],[-2,-12],[3,-11],[6,-8],[-7,-5],[8,-5]];
 return `<svg class="fs-rod" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
<g id="fsrg"><ellipse class="fs-rp" rx="4.4" ry="1.4"/><ellipse class="fs-rp d" rx="4.4" ry="1.4"/></g>
<g id="fssp" class="fs-sp">${D.map(d=>`<circle r=".9" style="--dx:${d[0]}px;--dy:${d[1]}px"/>`).join('')}</g>
<path id="fsrod" d="M33 54Q44.5 37.5 56 21" fill="none" stroke="#17364d" stroke-width="2.7" stroke-linecap="round"/>
<path id="fsrod2" d="M33 54Q44.5 37.5 56 21" fill="none" stroke="#d29a4a" stroke-width="1.5" stroke-linecap="round"/>
<path d="M33 54l3.8-5.2" stroke="#17364d" stroke-width="4.4" stroke-linecap="round"/><path d="M33 54l3.8-5.2" stroke="#e3b58a" stroke-width="3" stroke-linecap="round"/>
<circle cx="37.6" cy="50.4" r="2.5" fill="#aab6c0" stroke="#17364d" stroke-width=".7"/><circle cx="37.6" cy="50.4" r="1" fill="#17364d"/><path d="M39.6 49.2l2.2-.8" stroke="#17364d" stroke-width=".8" stroke-linecap="round"/>
<circle cx="56" cy="21" r="1" fill="#e8c06a" stroke="#17364d" stroke-width=".4"/>
<path id="fsln" d="M56 21Q56.5 27 57 33" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width=".38"/>
<g id="fsbob" transform="translate(57 33)"><path d="M0 -5.6V-2.4" stroke="#17364d" stroke-width=".8" stroke-linecap="round"/><circle cy="-5.8" r=".9" fill="#ffd24a" stroke="#17364d" stroke-width=".3"/><path d="M-2.5 0a2.5 2.5 0 0 1 5 0z" fill="#e63946"/><path d="M-2.5 0a2.5 2.5 0 0 0 5 0z" fill="#fff"/><circle r="2.5" fill="none" stroke="#17364d" stroke-width=".5"/><path d="M-1.4 -1.2a1.8 1.8 0 0 1 1.6-.9" stroke="#fff" stroke-opacity=".7" stroke-width=".5" fill="none" stroke-linecap="round"/></g></svg>`}
function gFish(){
 return stt(`🎣 <b id="fsl">${FISH_CASTS-gm.used}</b> · ⭐ <b id="fsp">${gm.pt}</b> · ${LVN[gm.lv??1]}`)
 +`<div class="fs" id="fs">${fishScene()}${fishKer(gm)}${fishFg()}<div class="fs-say" id="fsay"></div>`
 +`<div class="fs-bar" id="fsbar"><div class="fs-trk"><i class="fs-cb" id="fscb"></i><b class="fs-fi" id="fsfi"></b></div><div class="fs-mt"><i id="fsmt"></i></div></div>`
 +`<div class="fs-tm" style="--d:${FBITE[gm.lv??1]}ms"><i></i></div><div class="fs-pop" id="fspop"></div><button class="fs-i" data-a="zfinfo:" aria-label="Cómo jugar" title="Cómo jugar">i</button></div>`
 +`<button class="bigb fs-btn" id="fsb">🎣 Lanzar</button>`
 +`<p class="g-st" style="font-size:.9rem;color:var(--mu)">Toca para lanzar y, cuando pique, ¡toca al instante! Luego mantén presionado para subir la barra verde y suelta para bajar.<br>🐸 Comida en la despensa de Kerman: <b id="fsd">${larderAll()}</b></p>`}
function fishBarDraw(G){const cb=$('#fscb'),fi=$('#fsfi'),mt=$('#fsmt');
 if(cb){cb.style.bottom=(G.bc-G.hb/2)*100+'%';cb.style.height=G.hb*100+'%'}
 if(fi){fi.style.bottom=G.fp*100+'%';const id=G.fi?G.fi.id:'pececito';if(fi.dataset.i!=id){fi.dataset.i=id;fi.innerHTML=G.fi?(FIC[id]||`<span style="font-size:1.7rem">${G.fi.e}</span>`):''}}
 if(mt){mt.style.height=G.pg*100+'%';mt.style.background=G.pg<.33?'#e8761d':G.pg<.66?'#e8c31d':'#3fcf3f'}}
function fishSync(G){const fs=$('#fs');if(!fs)return;
 fs.className='fs '+G.st;
 const b=$('#fsb');if(b){b.textContent=({idle:'🎣 Lanzar',cast:'🎣 …',wait:'⏳ Esperando… (aún no jales)',bite:'❗ ¡JALAR!',reel:'⬆ Mantén para subir',res:'…'})[G.st];b.className='bigb fs-btn '+G.st}
 const s=$('#fsay');if(s)s.textContent=G.msg||'';
 const l=$('#fsl');if(l)l.textContent=FISH_CASTS-G.used;
 const p=$('#fsp');if(p)p.textContent=G.pt;
 const d=$('#fsd');if(d)d.textContent=larderAll();
 const k=$('#fski'),K=KMI();if(k&&K){const u=kmSrcOf(K,G.mood)||kmSrcOf(K,'idle');if(u&&k.getAttribute('src')!=u)k.src=u}
 const o=$('#fspop');if(o){if(G.pop){o.innerHTML=G.pop;o.className='fs-pop on r'+G.pr}else{o.className='fs-pop'}}
 if(G.st=='reel')fishBarDraw(G)}
function fishReelStep(G,dt){ // física tipo Stardew: mantener = sube, soltar = cae; el pez se mueve y el medidor sube si está dentro
 const hb=G.hb,rr=G.fi.r;
 G.bv+=(G.hold?2.7:-2.1)*dt;G.bv=Math.max(-1.7,Math.min(1.7,G.bv));G.bc+=G.bv*dt;
 if(G.bc<hb/2){G.bc=hb/2;G.bv=Math.abs(G.bv)*.3}
 if(G.bc>1-hb/2){G.bc=1-hb/2;G.bv=0}
 G.rtm-=dt;if(G.rtm<=0){const J=FDF.jit[rr];G.ft=Math.max(.06,Math.min(.94,G.fp+(Math.random()*2-1)*J));G.rtm=(.5+Math.random()*.9)/G.fsp}
 G.fp+=(G.ft-G.fp)*Math.min(1,dt*3.4*G.fsp);
 const inb=Math.abs(G.fp-G.bc)<=hb/2+.01;
 if(inb)G.had=1;else if(G.had)G.perf=0;
 G.pg=Math.min(1,G.pg+(inb?FDF.gain[rr]:-FDF.loss[rr])*dt);G.rt+=dt;
 fishBarDraw(G);
 if(G.pg>=1)fishWin(G);else if(G.pg<=0||G.rt>35)fishFail(G,'Se soltó… 💦 el pez se escapó')}
function fishFrame(G,t,dt){const fs=$('#fs');if(!fs)return;
 if(G.dom!==fs){G.dom=fs;fishSync(G)}
 const TIP=[56,21],HOME=[57,33],S=G.st;
 if(S=='cast'){const u=Math.min(1,(t-G.tc)/650);G.cx=TIP[0]+(G.tx-TIP[0])*u;G.cy=TIP[1]+(G.ty-TIP[1])*u-Math.sin(u*Math.PI)*22}
 else{let gx=HOME[0],gy=HOME[1],k=7;
  if(S=='wait'||S=='bite'||S=='reel'){gx=G.tx;gy=G.ty+(S=='bite'?3+Math.sin(t/55)*1.4:S=='reel'?1.5+Math.sin(t/90):Math.sin(t/420)*.7);k=30}
  G.cx+=(gx-G.cx)*Math.min(1,dt*k);G.cy+=(gy-G.cy)*Math.min(1,dt*k)}
 if(S=='reel'&&!G.paused)fishReelStep(G,dt);
 /* la caña se dobla con la tensión del pez */
 const tg=S=='reel'?.45+.55*(1-G.pg):S=='bite'?.35+Math.sin(t/38)*.25:0;G.bnd+=(tg-G.bnd)*Math.min(1,dt*9);
 const off=G.bnd*9,rd=`M33 54Q${(44.5+.82*off).toFixed(2)} ${(37.5+.57*off).toFixed(2)} 56 21`,r1=$('#fsrod'),r2=$('#fsrod2');
 if(r1){r1.setAttribute('d',rd);r2.setAttribute('d',rd)}
 const sag=S=='wait'?3.2:S=='cast'?1.5:S=='reel'?.4:S=='bite'?1:2,cx=G.cx.toFixed(2),cy=G.cy.toFixed(2);
 const l=$('#fsln');if(l)l.setAttribute('d',`M56 21Q${((56+G.cx)/2).toFixed(2)} ${((21+G.cy)/2+sag).toFixed(2)} ${cx} ${cy}`);
 const b=$('#fsbob');if(b)b.setAttribute('transform',`translate(${cx} ${cy})`);
 const w=`translate(${G.tx.toFixed(2)} ${(G.ty+2.2).toFixed(2)})`,rg=$('#fsrg'),sp=$('#fssp');if(rg)rg.setAttribute('transform',w);if(sp)sp.setAttribute('transform',w)}
function fT(G,ms,fn){clearTimeout(G.tm);let left=ms,last=performance.now(); // el tiempo no corre mientras el juego está en pausa
 const w=()=>{if(gm!==G||G.over)return;const n=performance.now();if(!G.paused)left-=n-last;last=n;if(left<=0){fn();return}G.tm=setTimeout(w,Math.min(left,120))};
 G.tm=setTimeout(w,Math.min(ms,120))}
function fishGo(){const G=gm;G.run=1;let last=performance.now();
 const frame=t=>{if(gm!==G||V!='game'||G.over)return;const dt=Math.min(.05,(t-last)/1000);last=t;fishFrame(G,t,dt);requestAnimationFrame(frame)};requestAnimationFrame(frame)}
function fishAct(){const G=gm;if(!G||G.g!='fish'||G.setup||G.over||G.res||G.ask||G.paused)return;
 if(G.st=='reel'){G.hold=1;return}
 const n=performance.now();if(n-G.last<110)return;G.last=n;
 if(G.st=='idle')fishCast(G);
 else if(G.st=='wait'){clearTimeout(G.tm);fishFail(G,'¡Muy pronto! Se asustó el pez 🫣')}
 else if(G.st=='bite'){clearTimeout(G.tm);fishReel(G)}}
function fishCast(G){G.used++;G.st='cast';G.mood='idle';G.msg='¡Allá va! 🎣';G.pop=null;G.tc=performance.now();G.tx=64+Math.random()*22;G.ty=56+Math.random()*28;fishSync(G);
 fT(G,650,()=>{G.st='wait';G.msg='Esperando que pique… 🤫';fishSync(G);fT(G,FWAIT[0]+Math.random()*(FWAIT[1]-FWAIT[0]),()=>fishBite(G))})}
function fishBite(G){G.st='bite';G.mood='excited';G.msg='¡PICA! ❗ ¡Toca ya!';fishSync(G);sfx('bite');vib(80);
 fT(G,FBITE[G.lv??1],()=>{if(G.st=='bite')fishFail(G,'Se escapó… 💨 llegaste tarde')})}
function fishReel(G){const lv=G.lv??1,it=fishRoll(lv);G.fi=it;
 G.hb=FDF.bar[it.r];G.bc=G.hb/2;G.bv=0;G.hold=1;G.fp=.5;G.ft=.5;G.fsp=FDF.sp[it.r];G.rtm=0;G.pg=.3;G.perf=1;G.had=0;G.rt=0;
 G.st='reel';G.mood='excited';G.msg=it.r>=4?'¡Es enorme! 😱 Mantén para subir':'Mantén para subir, suelta para bajar';fishSync(G)}
function fishFail(G,msg){sfx('splash');vib(30);clearTimeout(G.tm);G.st='res';G.mood='sad';G.msg=msg;G.fi=null;G.pop=null;G.hold=0;fishSync(G);fT(G,1700,()=>fishNext(G))}
function fishWin(G){const it=G.fi;G.st='res';G.hold=0;G.mood=it.r==0?'sad':'happy';
 const perf=G.perf&&G.had&&it.p>0,p=it.p+(perf?Math.ceil(it.p*.5):0);
 G.msg=perf?'¡Pesca perfecta! ✨':it.r==0?'Ay, solo basura… 😅':it.r>=4?'¡INCREÍBLE! 🤩':it.r>=3?'¡Qué pesca! 🎉':'¡Pescaste algo!';
 G.pt+=p;sfx(it.c?'coin':it.r>=3?'win':it.r==0?'splash':'pop');vib(it.r>=3?[30,40,60]:20);if(it.c){G.cn+=it.c;addCoins(me,it.c)}if(it.f)larderAdd(it.f,1);G.log[it.id]=(G.log[it.id]||0)+1;
 G.pr=it.r;G.pop=`<div class="fs-ray"></div><b class="fs-pi">${FIC[it.id]||`<span class="fe">${it.e}</span>`}</b><span style="border-color:${FRC[it.r]}">${FRAR[it.r]} · ${it.n}</span><span>⭐ +${p}${perf?' ✨':''}${it.c?` · ${KC} +${it.c}`:''}${it.f?' · 🐸 a la despensa':''}</span>`;
 fishSync(G);try{navigator.vibrate&&navigator.vibrate(it.r>=3?[60,40,60]:40)}catch(e){}
 fT(G,it.r>=3?2700:1900,()=>fishNext(G))}
function fishNext(G){G.pop=null;if(G.used>=FISH_CASTS){G.run=0;finish('Pesca terminada · ⭐ '+G.pt,[{k:me,p:lvp(Math.min(FISH_CAP,G.pt)),c:G.cn}],'🎣');return}
 G.st='idle';G.mood='idle';G.msg='';fishSync(G)}
function fishXh(){const G=gm,ks=Object.keys(G.log||{});
 if(!ks.length)return '<p class="mu" style="margin:10px 0 0">No pescaste nada esta vez 🥲</p>';
 return '<div class="fs-sum">'+ks.map(id=>{const it=FSH.find(x=>x.id==id);return `<span title="${esc(it.n)}">${fIc(it)}<small>×${G.log[id]}</small></span>`}).join('')+'</div><p class="mu" style="margin:6px 0 0">Lo comestible ya está en la despensa de Kerman 🐸</p>'}
/* botón "i": cómo se juega (pausa la partida mientras está abierto) */
function fishInfo(on){fsInfo=on?1:0;if(gm){gm.hold=0;if(gm.g=='fish'&&!gm.setup){if(on)gm.paused=1;else if(!gm.ask)gm.paused=0}}render(1)}
function fishInfoMd(){const row=(i,t)=>`<div class="fs-ir"><b>${i}</b><span>${t}</span></div>`;
 return `<div class="md" data-a="zfinfox:"><div data-a="znop:"><h2 style="margin:0 0 8px;text-align:center">¿Cómo se juega?</h2>`
 +row('🎣','<b>Lanza</b> la caña tocando el botón o la escena.')
 +row('⏳','<b>Espera</b> a que pique. Si jalas antes, el pez se asusta.')
 +row('❗','Cuando pique, <b>toca al instante</b>: tienes unos 5 segundos.')
 +row('🟩','<b>Mantén presionado</b> para subir la barra verde y <b>suelta</b> para que baje. Mantén al pez dentro de ella.')
 +row('📊','El medidor de la derecha se llena si el pez está en tu barra y se vacía si se sale. ¡Llénalo para pescarlo!')
 +row('✨','Si el pez no se sale nunca de la barra, es una <b>pesca perfecta</b> y ganas puntos extra.')
 +row('💎','Mientras más rara la pesca, más puntos. Hay <b>monedas</b> de 1, 5 y 10, y la de 35 es rarísima. Más dificultad = más cosas raras.')
 +row('🐸','Lo comestible va a la <b>despensa de Kerman</b>: sin pescar, no hay comida.')
 +`<div class="fs-leg">${FRAR.map((n,i)=>`<span><i style="background:${FRC[i]}"></i>${n}</span>`).join('')}</div>`
 +`<button class="bigb" data-a="zfinfox:" style="margin-top:14px">¡Entendido!</button></div></div>`}
const fsDown=e=>{const G=gm;if(V!='game'||!G||G.g!='fish'||G.setup||G.over||G.res||G.ask||G.paused)return;const t=e.target;if(!t.closest||t.closest('.fs-i,.md'))return;if(t.closest('#fs,#fsb')){e.preventDefault();fishAct()}};
const fsUp=()=>{if(gm&&gm.g=='fish')gm.hold=0};
document.addEventListener('pointerdown',fsDown);
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,fsUp));window.addEventListener('blur',fsUp);
document.addEventListener('keydown',e=>{const G=gm;if(V!='game'||!G||G.g!='fish'||G.setup||G.over||G.res||G.ask)return;if(e.key==' '||e.key=='Enter'){e.preventDefault();if(e.repeat&&G.st!='reel')return;fishAct()}});
document.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter')fsUp()});

/* ---- tres en raya ---- */
const L3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const win3=b=>{for(const[a,c,d]of L3)if(b[a]&&b[a]==b[c]&&b[a]==b[d])return b[a];return b.every(x=>x)?'D':''};
function iTtt(){gm.b=Array(9).fill('');gm.t='X'}
function tttAfter(){const w=win3(gm.b);if(!w)return false;const r=w=='D'?'draw':w=='X'?'me':'oth';finish(ttl(r),payout(r),emo(r));return true}
function pTtt(i){
 if(gm.over||gm.b[i])return;
 gm.b[i]=gm.t;gm.t=gm.t=='X'?'O':'X';
 if(tttAfter())return;render(1)}
function gTtt(){const X=pname(me),O=pname(oth());
 return stt(gm.over?'&nbsp;':`Turno de <b>${esc(gm.t=='X'?X:O)}</b> ${gm.t=='X'?'❌':'⭕'}`)+`<div class="g-b g-ttt">${gm.b.map((v,i)=>`<button data-a="zc:${i}">${v=='X'?'❌':v=='O'?'⭕':''}</button>`).join('')}</div>`+stt(`❌ ${esc(X)} · ⭕ ${esc(O)}`)}

/* ---- 4 en línea ---- */
function iC4(){gm.b=Array(42).fill('');gm.t='X'}
function drop(b,c,t){for(let r=5;r>=0;r--)if(!b[r*7+c]){b[r*7+c]=t;return r}return -1}
function w4(b){const d=[[0,1],[1,0],[1,1],[1,-1]];for(let r=0;r<6;r++)for(let c=0;c<7;c++){const t=b[r*7+c];if(!t)continue;for(const[dr,dc]of d){let k=1;while(k<4){const rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>5||cc<0||cc>6||b[rr*7+cc]!=t)break;k++}if(k==4)return t}}return b.every(x=>x)?'D':''}
function c4After(){const w=w4(gm.b);if(!w)return false;const r=w=='D'?'draw':w=='X'?'me':'oth';finish(ttl(r),payout(r),emo(r));return true}
function pC4(c){
 if(gm.over||gm.b[c])return;
 drop(gm.b,c,gm.t);gm.t=gm.t=='X'?'O':'X';
 if(c4After())return;render(1)}
function gC4(){const X=pname(me),O=pname(oth()),dot=c=>`<i class="cc ${c}" style="display:inline-block;width:14px;height:14px;vertical-align:-2px"></i>`;
 return stt(gm.over?'&nbsp;':`Turno de <b>${esc(gm.t=='X'?X:O)}</b> ${dot(gm.t=='X'?'x':'o')}`)+`<div class="g-c4">${[0,1,2,3,4,5,6].map(c=>`<button data-a="zc:${c}" aria-label="Columna ${c+1}">${[0,1,2,3,4,5].map(r=>`<i class="cc ${gm.b[r*7+c]=='X'?'x':gm.b[r*7+c]=='O'?'o':''}"></i>`).join('')}</button>`).join('')}</div>`+stt(`${dot('x')} ${esc(X)} · ${dot('o')} ${esc(O)}`)}

/* ---- memoria ---- */
/* Iconos de "nosotros": imágenes en la carpeta iconos/ (junto a index.html). Hacen falta 16.
   Para cambiar uno, reemplaza el archivo con el mismo nombre. Las fotos con fondo (ph) se muestran a tarjeta completa. */
const MEMO=Array.from({length:16},(_,i)=>'iconos/m'+String(i+1).padStart(2,'0')+'.webp');
const MPH=['iconos/m11.webp','iconos/m12.webp'];
const mFace=e=>e.startsWith('iconos/')?`<img src="${e}" alt="" draggable="false" class="${MPH.includes(e)?'ph':''}">`:e;
const memCards=()=>{const pu=window.__mu||[],pd=window.__md||[];const h=gm.c.map((c,i)=>{const up=c.f||c.d;return `<button class="${up?'up':''} ${c.d?'dn':''} ${up&&!pu[i]?'fl':''} ${c.d&&!pd[i]?'mt':''}" data-a="zc:${i}">${up?mFace(c.e):''}</button>`}).join('');window.__mu=gm.c.map(c=>!!(c.f||c.d));window.__md=gm.c.map(c=>!!c.d);return h};
const mPre=()=>MEMO.forEach(u=>{const i=new Image();i.src=u});
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const MCOLS=4; // columnas del tablero de memoria
function iMem(){const np=[6,8,16][gm.lv??1];gm.np=np;const e=shuf(MEMO).slice(0,np);let L,t=0;
 do{L=shuf([...e,...e]);t++}while(t<500&&L.some((x,i)=>(i%MCOLS<MCOLS-1&&L[i+1]==x)||(i+MCOLS<L.length&&L[i+MCOLS]==x)));
 gm.c=L.map(x=>({e:x,f:0,d:0}));mPre();gm.s=[];gm.mv=0;gm.t='me';gm.sc={me:0,oth:0};gm.lock=0}
function memEnd(){
 if(gm.mode=='cpu'){const m=gm.mv,np=gm.np,p=lvp(m<=np*2?50:m<=np*2.75?40:30);finish('¡Encontraste todas!',[{k:me,p}],'🎉');return}
 const r=gm.sc.me==gm.sc.oth?'draw':gm.sc.me>gm.sc.oth?'me':'oth';finish(ttl(r)+` (${gm.sc.me}–${gm.sc.oth})`,payout(r),'🎉')}
function pMem(i){
 const c=gm.c[i];if(gm.over||gm.lock||!c||c.f||c.d)return;
 c.f=1;gm.s.push(i);
 if(gm.s.length<2){render(1);return}
 gm.mv++;const[a,b]=gm.s,G=gm;
 if(gm.c[a].e==gm.c[b].e){gm.c[a].d=gm.c[b].d=1;gm.sc[gm.t]++;gm.s=[];if(gm.c.every(x=>x.d))memEnd();else render(1)}
 else{gm.lock=1;render(1);setTimeout(()=>{if(gm!==G)return;G.c[a].f=G.c[b].f=0;G.s=[];G.lock=0;if(G.mode!='cpu')G.t=G.t=='me'?'oth':'me';render(1)},850)}}
function gMem(){const duo=gm.mode!='cpu',t=gm.t=='me'?me:oth();
 return stt(duo?`<b>${esc(pname(me))}</b> ${gm.sc.me} — ${gm.sc.oth} <b>${esc(pname(oth()))}</b><br>Turno de <b>${esc(pname(t))}</b>`:`Movimientos: <b>${gm.mv}</b> · Parejas: <b>${gm.c.filter(x=>x.d).length/2}</b>/${gm.np}`)+`<div class="g-b g-mem${gm.np>8?' big':''}">${memCards()}</div>`}

/* ---- piedra, papel o tijera ---- */
const RPSE={r:'🪨',p:'📄',s:'✂️'},RPSN={r:'Piedra',p:'Papel',s:'Tijera'};
function iRps(){gm.sc={me:0,oth:0};gm.ph='p1';gm.a=null;gm.b=null;gm.last=0}
const beat=(a,b)=>a==b?0:(a=='r'&&b=='s'||a=='p'&&b=='r'||a=='s'&&b=='p')?1:-1;
function rpsResolve(){
 const r=beat(gm.a,gm.b);if(r>0)gm.sc.me++;else if(r<0)gm.sc.oth++;gm.last=r;gm.ph='show';render(1);
 if(gm.sc.me>=3||gm.sc.oth>=3){const w=gm.sc.me>gm.sc.oth?'me':'oth',G=gm;setTimeout(()=>{if(gm===G)finish(ttl(w),payout(w),emo(w))},1300)}}
function pRps(ch){
 if(gm.over||gm.ph=='show'||!RPSE[ch])return;
 if(gm.ph=='p1'){gm.a=ch;gm.ph='p2';render(1)}
 else{gm.b=ch;rpsResolve()}}
function gRps(){
 const duo=gm.mode!='cpu',nA=pname(me),nB=pname(oth()),fin=gm.sc.me>=3||gm.sc.oth>=3;
 const sc=stt(`<b>${esc(nA)}</b> ${gm.sc.me} — ${gm.sc.oth} <b>${esc(nB)}</b>`);
 const btn=`<div class="g-rps">${Object.keys(RPSE).map(k=>`<button data-a="zc:${k}">${RPSE[k]}<small>${RPSN[k]}</small></button>`).join('')}</div>`;
 if(gm.ph=='p1')return sc+stt(`Elige, <b>${esc(nA)}</b>`)+btn;
 if(gm.ph=='p2')return sc+stt(`Pásale el celular a <b>${esc(nB)}</b> y que elija`)+btn;
 const r=gm.last;
 return sc+`<div class="g-rps" style="font-size:3rem;gap:26px;align-items:center"><span>${RPSE[gm.a]}</span><span style="font-size:1.1rem">vs</span><span>${RPSE[gm.b]}</span></div>`+stt(r>0?`Ganó la ronda ${esc(nA)}`:r<0?`Ganó la ronda ${esc(nB)}`:'Empate en esta ronda')+(fin?'':`<div style="text-align:center"><button class="pri" data-a="zn:">Siguiente ronda</button></div>`)}
function nextRps(){if(gm.g!='rps'||gm.ph!='show'||gm.over)return;gm.ph='p1';gm.a=gm.b=null;render(1)}

/* ---- ahorcado ---- */
const WORDS=[['GATO','Animal'],['PERRO','Animal'],['MARIPOSA','Animal'],['ELEFANTE','Animal'],['DELFIN','Animal'],['PINGUINO','Animal'],['CONEJO','Animal'],['PANDA','Animal'],['PIZZA','Comida'],['CHOCOLATE','Comida'],['EMPANADA','Comida'],['PALTA','Comida'],['SANDIA','Fruta'],['FRUTILLA','Fruta'],['MANZANA','Fruta'],['HELADO','Postre'],['TORTA','Postre'],['GALLETA','Postre'],['GUITARRA','Instrumento'],['PIANO','Instrumento'],['VIOLIN','Instrumento'],['CHILE','País'],['ARGENTINA','País'],['JAPON','País'],['ITALIA','País'],['MEXICO','País'],['PLAYA','Lugar'],['MONTAÑA','Lugar'],['BIBLIOTECA','Lugar'],['PARQUE','Lugar'],['CINE','Lugar'],['LIBRO','Cosa'],['AUDIFONOS','Cosa'],['PARAGUAS','Cosa'],['ESPEJO','Cosa'],['CAMARA','Cosa'],['VENTANA','Cosa'],['AMOR','Sentimiento'],['ABRAZO','Sentimiento'],['BESO','Sentimiento'],['CARIÑO','Sentimiento'],['NAVIDAD','Fiesta'],['CUMPLEAÑOS','Fiesta'],['REGALO','Fiesta'],['ESTRELLA','Cielo'],['LUNA','Cielo'],['ARCOIRIS','Cielo'],['VERANO','Estación'],['PRIMAVERA','Estación'],['INVIERNO','Estación'],['MEDICINA','Salud'],['FARMACIA','Salud'],['VITAMINA','Salud'],['DOCTOR','Profesión'],['PROFESORA','Profesión'],['COCINERO','Profesión']];
const KEYS='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split(''),clean=s=>String(s||'').toUpperCase().replace(/Ñ/g,'\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0001/g,'Ñ').replace(/[^A-ZÑ]/g,'');
function iHang(){gm.gs=[];if(gm.mode=='cpu'){const lv=gm.lv??1,pl=WORDS.filter(([w])=>{const n=clean(w).length;return lv==0?n<=6:lv==1?n>=7&&n<=8:n>=9}),pool=pl.length?pl:WORDS,[w,h]=pool[Math.random()*pool.length|0];gm.w=clean(w);gm.hint=h;gm.ph='play'}else{gm.w='';gm.hint='';gm.ph='set'}}
function hangSet(){if(!gm||gm.g!='hang'||gm.ph!='set')return;const w=clean(val('hw'));if(w.length<3||w.length>14){toast('Escribe una palabra de 3 a 14 letras');return}gm.w=w;gm.ph='play';render(1)}
function pHang(l){
 if(gm.over||gm.ph!='play'||gm.gs.includes(l))return;
 gm.gs.push(l);const wr=hWrong(),won=[...gm.w].every(c=>gm.gs.includes(c));
 if(!won&&wr<6){render(1);return}
 const lives=6-wr;let L,t,em;
 if(gm.mode=='cpu'){L=[{k:me,p:lvp(won?30+lives*4:5)}];t=won?'¡Lo adivinaste!':'Era '+gm.w;em=won?'🎉':'💭'}
 else{const s=hSet(),g=hGue();L=won?[{k:g,p:50},{k:s,p:15}]:[{k:s,p:50},{k:g,p:10}];t=won?'¡'+pname(g)+' adivinó!':'Ganó '+pname(s)+' · era '+gm.w;em=won?'🎉':'😜'}
 finish(t,L,em)}
const hangSvg=n=>`<svg viewBox="0 0 120 130" style="width:150px;display:block;margin:6px auto" fill="none" stroke="var(--fg)" stroke-width="3" stroke-linecap="round"><path d="M10 124h70M30 124V10h56v16" opacity=".75"/>${n>0?'<circle cx="86" cy="38" r="12"/>':''}${n>1?'<path d="M86 50v34"/>':''}${n>2?'<path d="M86 58l-16 14"/>':''}${n>3?'<path d="M86 58l16 14"/>':''}${n>4?'<path d="M86 84l-14 22"/>':''}${n>5?'<path d="M86 84l14 22"/>':''}</svg>`;
function gHang(){
 if(gm.ph=='set')return stt(`Pásale el celular a <b>${esc(pname(hSet()))}</b> para que escriba la palabra secreta`)+`<div class="card" style="text-align:center;max-width:380px;margin:14px auto"><input id="hw" type="password" autocomplete="off" placeholder="Palabra secreta" style="width:100%;text-align:center"><button class="bigb" data-a="zset:">Listo, a jugar</button></div>`;
 const wr=hWrong();
 return stt(gm.mode=='cpu'?(gm.lv==2?'Sin pista esta vez':`Pista: <b>${esc(gm.hint)}</b>`):`Adivina <b>${esc(pname(hGue()))}</b>`)+hangSvg(wr)+`<div class="g-w">${[...gm.w].map(c=>`<span>${gm.gs.includes(c)||gm.over?c:''}</span>`).join('')}</div><div class="g-k">${KEYS.map(k=>`<button data-a="zc:${k}" ${gm.gs.includes(k)||gm.over?'disabled':''}>${k}</button>`).join('')}</div>`+stt(`Errores: ${wr}/6`)}

/* ---- culebrita ---- */
const SNS=[170,120,82]; // ms por paso: fácil, medio, difícil
const APPLE=`<svg viewBox="0 0 24 24" style="width:1.15em;height:1.15em;vertical-align:-.22em" aria-hidden="true"><circle cx="12" cy="14" r="8" fill="#e3202f" stroke="#6d0a14" stroke-width="1.5"/><path d="M12 6c0-2 1-3.5 3-4" stroke="#5b3a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="16.5" cy="5" rx="3" ry="1.6" fill="#46b83f" transform="rotate(-25 16.5 5)"/></svg>`;
function iSnake(){gm.n=15;gm.sn=[[7,7],[6,7],[5,7]];gm.pv=gm.sn.map(s=>s.slice());gm.dr=[1,0];gm.nd=[1,0];gm.sc=0;gm.run=0;gm.wait=1;gm.bg=null;gm.ms=SNS[gm.lv??1];gm.tk=0;gm.ap=snApple()}
function snApple(){const o=new Set(gm.sn.map(s=>s[0]+','+s[1]));let p;do{p=[Math.random()*gm.n|0,Math.random()*gm.n|0]}while(o.has(p[0]+','+p[1]));return p}
function snBg(n,S){ // pasto: se dibuja una sola vez
 const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),s=S/n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=(i+j)%2?'#b4de78':'#a5d266';x.fillRect(i*s,j*s,s,s)}
 let r=11;const rd=()=>(r=r*16807%2147483647)/2147483647;
 for(let k=0;k<340;k++){const px=rd()*S,py=rd()*S;x.strokeStyle=rd()<.5?'#8cc04f':'#cdee94';x.lineWidth=2;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+(rd()-.5)*6,py-6,px+(rd()-.5)*10,py-8-rd()*6);x.stroke()}
 for(let k=0;k<16;k++){const px=(rd()*.9+.05)*S,py=(rd()*.9+.05)*S;x.fillStyle=['#ffffff','#ffe66d','#ffb3d1'][k%3];for(let a=0;a<5;a++){x.beginPath();x.arc(px+Math.cos(a*1.2566)*s*.07,py+Math.sin(a*1.2566)*s*.07,s*.055,0,7);x.fill()}x.fillStyle='#f5a623';x.beginPath();x.arc(px,py,s*.04,0,7);x.fill()}
 return c}
function drawSn(now){
 const cv=$('#sk');if(!cv||!gm||gm.g!='snake')return;
 const G=gm,x=cv.getContext('2d'),n=G.n,S=cv.width,s=S/n;
 if(!G.bg)G.bg=snBg(n,S);
 x.drawImage(G.bg,0,0);
 { // manzana
  const ax=(G.ap[0]+.5)*s,ay=(G.ap[1]+.5)*s,pu=1+.05*Math.sin(now/170);
  x.save();x.translate(ax,ay);x.scale(pu,pu);x.lineCap='round';
  x.fillStyle='rgba(0,40,0,.25)';x.beginPath();x.ellipse(0,s*.38,s*.3,s*.09,0,0,7);x.fill();
  const g=x.createRadialGradient(-s*.12,-s*.08,s*.03,0,s*.02,s*.42);g.addColorStop(0,'#ff8a8a');g.addColorStop(.5,'#e3202f');g.addColorStop(1,'#9c0d1c');
  x.fillStyle=g;x.strokeStyle='#5e0710';x.lineWidth=s*.05;x.beginPath();x.arc(0,s*.05,s*.36,0,7);x.fill();x.stroke();
  x.fillStyle='rgba(60,0,0,.45)';x.beginPath();x.ellipse(0,-s*.28,s*.09,s*.045,0,0,7);x.fill();
  x.strokeStyle='#5b3a1a';x.lineWidth=s*.07;x.beginPath();x.moveTo(0,-s*.28);x.quadraticCurveTo(s*.02,-s*.4,s*.08,-s*.47);x.stroke();
  x.fillStyle='#46b83f';x.strokeStyle='#1f6b1c';x.lineWidth=s*.03;x.beginPath();x.ellipse(s*.17,-s*.4,s*.15,s*.075,-.5,0,7);x.fill();x.stroke();
  x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(-s*.16,-s*.04,s*.07,s*.13,.45,0,7);x.fill();
  x.restore()}
 // serpiente (se mueve suave entre casillas)
 const L=G.sn.length,t=(G.wait||G.over)?1:Math.min(1,(now-G.tk)/G.ms);
 const P=G.sn.map((p,i)=>{const q=G.pv[i]||p;return[(q[0]+(p[0]-q[0])*t+.5)*s,(q[1]+(p[1]-q[1])*t+.5)*s]});
 const R=i=>{const d=L-1-i,k=Math.max(0,1-d/5)*(L>5?1:.5);return s*(.43-.24*k)};
 x.lineCap='round';x.lineJoin='round';
 for(const[k,col,ex]of[[1,'#0e3b1a',s*.09],[1,'#2c9a42',0],[.5,'#58c85f',0]]){x.strokeStyle=col;for(let i=L-1;i>=1;i--){x.lineWidth=2*R(i)*k+ex;x.beginPath();x.moveTo(P[i][0],P[i][1]);x.lineTo(P[i-1][0],P[i-1][1]);x.stroke()}}
 for(let i=2;i<L-1;i+=2){ // rombos del lomo
  const a=Math.atan2(P[i-1][1]-P[i+1][1],P[i-1][0]-P[i+1][0]),r=R(i);
  x.save();x.translate(P[i][0],P[i][1]);x.rotate(a);x.fillStyle='#ffd84a';x.strokeStyle='#8a5a00';x.lineWidth=1.5;
  x.beginPath();x.moveTo(r*.55,0);x.lineTo(0,r*.42);x.lineTo(-r*.55,0);x.lineTo(0,-r*.42);x.closePath();x.fill();x.stroke();x.restore()}
 const H=P[0],q=P[1]||H;let ang=Math.atan2(H[1]-q[1],H[0]-q[0]);if(Math.hypot(H[0]-q[0],H[1]-q[1])<1)ang=Math.atan2(G.dr[1],G.dr[0]);
 x.save();x.translate(H[0],H[1]);x.rotate(ang);
 const fl=Math.sin(now/230);
 if(fl>.2&&!G.over){const l=s*(.3+.35*fl),b=s*.45;x.strokeStyle='#e0203a';x.lineWidth=s*.06;x.beginPath();x.moveTo(b,0);x.lineTo(b+l,0);x.moveTo(b+l,0);x.lineTo(b+l+s*.12,-s*.1);x.moveTo(b+l,0);x.lineTo(b+l+s*.12,s*.1);x.stroke()}
 x.fillStyle='#35b04c';x.strokeStyle='#0e3b1a';x.lineWidth=s*.08;x.beginPath();x.ellipse(s*.08,0,s*.5,s*.42,0,0,7);x.fill();x.stroke();
 x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(-s*.02,0,s*.28,s*.14,0,0,7);x.fill();
 for(const sy of[-1,1]){x.fillStyle='#fff';x.strokeStyle='#0e3b1a';x.lineWidth=s*.035;x.beginPath();x.arc(s*.18,sy*s*.2,s*.13,0,7);x.fill();x.stroke();
  x.fillStyle='#111';x.beginPath();x.arc(s*.22,sy*s*.2,s*.065,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(s*.24,sy*s*.18,s*.02,0,7);x.fill()}
 x.fillStyle='#0e3b1a';[-1,1].forEach(sy=>{x.beginPath();x.arc(s*.46,sy*s*.1,s*.035,0,7);x.fill()});
 x.restore()}
function snakeGo(){
 const G=gm;G.run=1;
 const frame=t=>{if(gm!==G||V!='game')return;drawSn(t);requestAnimationFrame(frame)};requestAnimationFrame(frame);
 const step=()=>{
  if(gm!==G||V!='game'||G.over){G.run=0;return}
  if(!G.wait&&!G.paused){
   G.dr=G.nd;const h=[G.sn[0][0]+G.dr[0],G.sn[0][1]+G.dr[1]];
   if(h[0]<0||h[1]<0||h[0]>=G.n||h[1]>=G.n||G.sn.some(s=>s[0]==h[0]&&s[1]==h[1])){G.run=0;finish('Puntaje: '+G.sc+(G.sc==1?' manzana':' manzanas'),[{k:me,p:lvp(Math.min(60,G.sc*2))}],'🐍');return}
   G.pv=G.sn.map(s=>s.slice());G.sn.unshift(h);
   if(h[0]==G.ap[0]&&h[1]==G.ap[1]){G.sc++;sfx('coin');vib(8);G.ap=snApple();G.pv.push(G.pv[G.pv.length-1].slice());const e=$('#skc');if(e)e.textContent=G.sc}else G.sn.pop();
   G.tk=performance.now()}
  setTimeout(step,G.ms)};
 setTimeout(step,G.ms)}
function snDir(dx,dy){if(!gm||gm.g!='snake'||!gm.run)return;if(dx==-gm.dr[0]&&dy==-gm.dr[1])return;gm.nd=[dx,dy];if(gm.wait){gm.wait=0;gm.tk=performance.now();const h=$('#skh');if(h)h.textContent=''}}
function gSnake(){return stt(`${APPLE} <b id="skc">${gm.sc}</b> · ${LVN[gm.lv??1]}`)+`<div class="g-sk"><canvas id="sk" width="600" height="600"></canvas></div><p class="g-st" id="skh" style="font-size:.95rem;color:var(--mu)">${gm.wait?'Desliza sobre el tablero o toca una flecha para empezar':''}</p><div class="g-pad"><button class="u" data-a="zd:u" aria-label="Arriba">▲</button><button class="l" data-a="zd:l" aria-label="Izquierda">◀</button><button class="d" data-a="zd:d" aria-label="Abajo">▼</button><button class="r" data-a="zd:r" aria-label="Derecha">▶</button></div>`}
let swp=null;
document.addEventListener('pointerdown',e=>{if(e.target.id=='sk')swp=[e.clientX,e.clientY];const b=e.target.closest&&e.target.closest('.g-pad button');if(b&&b.dataset.a){const d={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[b.dataset.a.split(':')[1]];if(d)snDir(d[0],d[1])}});
document.addEventListener('pointerup',e=>{if(!swp)return;const dx=e.clientX-swp[0],dy=e.clientY-swp[1];swp=null;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;Math.abs(dx)>Math.abs(dy)?snDir(dx>0?1:-1,0):snDir(0,dy>0?1:-1)});
document.addEventListener('keydown',e=>{if(V!='game'||!gm||gm.g!='snake')return;const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();snDir(m[0],m[1])}});

/* ---- burbujas ---- */
const BW=600,BH=740,BCOLS=10,BR=BW/(2*BCOLS),BRH=BR*Math.sqrt(3),BLIM=11,BSX=BW/2,BSY=BH-56;
const BCOL=[['#ff8fbb','#d6336c'],['#bfa6ff','#6f4bd8'],['#5fe3b2','#12906a'],['#ffdc78','#d99a0b'],['#7ccbff','#1f7fcf'],['#ffa57c','#d9531e']];
const BLV=[{n:4,rows:4,k:8},{n:5,rows:5,k:6},{n:6,rows:6,k:5}];
const BUBI=`<svg viewBox="0 0 24 24" style="width:1.15em;height:1.15em;vertical-align:-.22em" aria-hidden="true"><circle cx="9" cy="14" r="6" fill="#bfa6ff" stroke="#6f4bd8" stroke-width="1.4"/><circle cx="17" cy="8" r="4" fill="#ff8fbb" stroke="#d6336c" stroke-width="1.4"/><ellipse cx="7" cy="12" rx="1.6" ry=".9" fill="#fff" opacity=".8" transform="rotate(-35 7 12)"/></svg>`;
const bOdd=r=>((r+gm.par)&1)==1,bCols=r=>BCOLS-(bOdd(r)?1:0),bPos=(r,c)=>[BR+c*2*BR+(bOdd(r)?BR:0),BR+r*BRH];
function bNb(r,c){const L=bOdd(r)?[[0,-1],[0,1],[-1,0],[-1,1],[1,0],[1,1]]:[[0,-1],[0,1],[-1,-1],[-1,0],[1,-1],[1,0]];return L.map(([a,b])=>[r+a,c+b]).filter(([a,b])=>a>=0&&a<gm.grid.length&&b>=0&&b<bCols(a))}
const BSP=[];
function bSpr(i){if(BSP[i])return BSP[i];const S=Math.ceil(BR*2)+4,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),m=S/2,[a,b]=BCOL[i];
 const g=x.createRadialGradient(m-BR*.3,m-BR*.35,BR*.08,m,m,BR);g.addColorStop(0,'#fff');g.addColorStop(.22,a);g.addColorStop(1,b);
 x.fillStyle=g;x.beginPath();x.arc(m,m,BR-1,0,7);x.fill();x.strokeStyle=b;x.globalAlpha=.7;x.lineWidth=2;x.stroke();x.globalAlpha=1;
 x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(m-BR*.36,m-BR*.4,BR*.24,BR*.12,-.6,0,7);x.fill();
 x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.ellipse(m+BR*.22,m+BR*.5,BR*.3,BR*.09,.5,0,7);x.fill();
 return BSP[i]=c}
const bSpot=(x,i,px,py,sc,al)=>{const s=bSpr(i);x.globalAlpha=al==null?1:al;if(sc&&sc!=1){x.drawImage(s,px-s.width*sc/2,py-s.height*sc/2,s.width*sc,s.height*sc)}else x.drawImage(s,px-s.width/2,py-s.height/2);x.globalAlpha=1};
function bPick(){const s=new Set();gm.grid.forEach(r=>r.forEach(v=>{if(v>=0)s.add(v)}));const a=[...s];return a.length?a[Math.random()*a.length|0]:Math.random()*gm.L.n|0}
function bFill(n){for(let r=0;r<n;r++)for(let c=0;c<bCols(r);c++)gm.grid[r][c]=Math.random()*gm.L.n|0}
function iBub(){const L=BLV[gm.lv??1];gm.L=L;gm.par=0;gm.grid=Array.from({length:BLIM+2},()=>Array(BCOLS).fill(-1));bFill(L.rows);gm.sc=0;gm.miss=0;gm.fx=[];gm.mv=null;gm.ang=Math.PI/2;gm.aim=0;gm.shake=0;gm.run=0;gm.cur=bPick();gm.nxt=bPick()}
const bHud=()=>{const n=gm.L.k-gm.miss;return `baja en ${n} ${n==1?'tiro':'tiros'}`};
function bUpd(){const a=$('#bbc'),b=$('#bbk');if(a)a.textContent=gm.sc;if(b)b.textContent=bHud()}
function bFx(r,c,type){const[px,py]=bPos(r,c);gm.fx.push({x:px,y:py,c:gm.grid[r][c],t:0,type,vy:-80-Math.random()*120,vx:(Math.random()-.5)*220})}
function bFlood(r,c){const col=gm.grid[r][c],seen=new Set([r+','+c]),q=[[r,c]],o=[];while(q.length){const p=q.pop();o.push(p);for(const[a,b]of bNb(p[0],p[1]))if(gm.grid[a][b]==col&&!seen.has(a+','+b)){seen.add(a+','+b);q.push([a,b])}}return o}
function bHit(x,y){const g=gm.grid;for(let r=0;r<g.length;r++){const py=BR+r*BRH;if(Math.abs(py-y)>BR*2)continue;for(let c=0;c<bCols(r);c++){if(g[r][c]<0)continue;if(Math.hypot(bPos(r,c)[0]-x,py-y)<BR*1.8)return true}}return false}
function bAddRow(){const g=gm.grid;g.unshift(Array(BCOLS).fill(-1));gm.par^=1;for(let c=0;c<bCols(0);c++)g[0][c]=Math.random()*gm.L.n|0;g.pop();gm.shake=14}
function bOver(){gm.run=0;finish('Burbujas: '+gm.sc,[{k:me,p:lvp(Math.min(60,Math.floor(gm.sc/3)))}],'🫧')}
function bLand(m){
 const g=gm.grid;gm.mv=null;let best=null,bd=1e9;
 for(let r=0;r<g.length;r++)for(let c=0;c<bCols(r);c++){if(g[r][c]>=0)continue;if(r>0&&!bNb(r,c).some(([a,b])=>g[a][b]>=0))continue;const[px,py]=bPos(r,c),d=Math.hypot(px-m.x,py-m.y);if(d<bd){bd=d;best=[r,c]}}
 if(!best){bOver();return}
 const[r,c]=best;g[r][c]=m.c;let pop=0,fall=0;const grp=bFlood(r,c);
 if(grp.length>=3){
  grp.forEach(([a,b])=>{bFx(a,b,'pop');g[a][b]=-1});pop=grp.length;
  const seen=new Set(),q=[];for(let cc=0;cc<bCols(0);cc++)if(g[0][cc]>=0){seen.add('0,'+cc);q.push([0,cc])}
  while(q.length){const[a,b]=q.pop();for(const[x,y]of bNb(a,b))if(g[x][y]>=0&&!seen.has(x+','+y)){seen.add(x+','+y);q.push([x,y])}}
  for(let a=0;a<g.length;a++)for(let b=0;b<bCols(a);b++)if(g[a][b]>=0&&!seen.has(a+','+b)){bFx(a,b,'fall');g[a][b]=-1;fall++}
 }
 gm.sc+=pop+fall;gm.miss=pop?0:gm.miss+1;
 if(gm.miss>=gm.L.k){gm.miss=0;bAddRow()}
 if(!g.some(row=>row.some(v=>v>=0))){gm.sc+=20;bFill(gm.L.rows)}
 gm.cur=gm.nxt;gm.nxt=bPick();bUpd();
 if(g.slice(BLIM).some(row=>row.some(v=>v>=0)))bOver()}
function bStep(dt){
 if(gm.shake>0)gm.shake=Math.max(0,gm.shake-dt*40);
 gm.fx=gm.fx.filter(p=>{if(p.type=='pop'){p.t+=dt/.3;return p.t<1}p.vy+=2400*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;return p.y<BH+BR*2});
 const m=gm.mv;if(!m)return;
 const n=Math.max(1,Math.ceil(Math.hypot(m.vx,m.vy)*dt/8)),sx=m.vx*dt/n,sy=m.vy*dt/n;let dx=sx;
 for(let i=0;i<n;i++){m.x+=dx;m.y+=sy;
  if(m.x<BR){m.x=BR;m.vx=-m.vx;dx=-dx}else if(m.x>BW-BR){m.x=BW-BR;m.vx=-m.vx;dx=-dx}
  if(m.y<=BR||bHit(m.x,m.y)){bLand(m);return}}}
function bFire(){if(!gm||gm.over||gm.paused||gm.mv||!gm.run)return;const a=gm.ang,sp=1300;gm.mv={x:BSX,y:BSY,vx:Math.cos(a)*sp,vy:-Math.sin(a)*sp,c:gm.cur}}
function bSwap(){if(!gm||gm.over||gm.paused||gm.mv)return;[gm.cur,gm.nxt]=[gm.nxt,gm.cur]}
function bAim(p){const dx=p[0]-BSX,dy=BSY-p[1];if(dy<14)return;gm.ang=Math.max(.2,Math.min(Math.PI-.2,Math.atan2(dy,dx)))}
function bGuide(){const o=[];let x=BSX,y=BSY,vx=Math.cos(gm.ang),vy=-Math.sin(gm.ang),d=0;for(let i=0;i<300;i++){x+=vx*6;y+=vy*6;d+=6;if(x<BR){x=BR;vx=-vx}else if(x>BW-BR){x=BW-BR;vx=-vx}if(y<=BR||bHit(x,y))break;if(d>40&&i%4==0)o.push([x,y])}return o}
const bRR=(x,a,b,w,h,r)=>{x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)};
/* tema de la app para el juego: el fondo, el cañón y los detalles usan los colores que elegiste */
let bThK='',bTh=null,bBGc=null;
const bHx=h=>{h=String(h||'').trim();if(/^#[0-9a-f]{3}$/i.test(h))h='#'+[...h.slice(1)].map(c=>c+c).join('');return/^#[0-9a-f]{6}$/i.test(h)?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):[255,245,247]};
const bMx=(a,b,t)=>{const A=bHx(a),B=bHx(b);return'rgb('+A.map((v,i)=>Math.round(v*t+B[i]*(1-t))).join(',')+')'};
const bRg=(h,a)=>'rgba('+bHx(h).join(',')+','+a+')';
function bHeart(x,cx,cy,s){x.beginPath();x.moveTo(cx,cy+s*.35);x.bezierCurveTo(cx-s*.9,cy-s*.1,cx-s*.45,cy-s*.75,cx,cy-s*.3);x.bezierCurveTo(cx+s*.45,cy-s*.75,cx+s*.9,cy-s*.1,cx,cy+s*.35);x.closePath()}
function bTheme(){const r=document.documentElement,k=r.dataset.theme+'|'+r.dataset.bg;if(bThK==k&&bTh)return bTh;const cs=getComputedStyle(r),g=n=>cs.getPropertyValue(n).trim();bThK=k;bBGc=null;return bTh={bg:g('--bg'),fg:g('--fg'),mu:g('--mu'),bd:g('--bd'),sf:g('--sf'),ac:g('--ac'),ac2:g('--ac2'),m:r.dataset.bg||'degradado'}}
function bBG(th){
 if(bBGc)return bBGc;
 const c=document.createElement('canvas');c.width=BW;c.height=BH;const x=c.getContext('2d');
 if(th.m=='estrellas'||th.m=='corazones'){x.fillStyle=bMx(th.bg,'#ffffff',1);x.fillRect(0,0,BW,BH);const g2=x.createLinearGradient(0,0,0,BH);g2.addColorStop(0,bRg(th.ac2,.10));g2.addColorStop(1,bRg(th.ac,.16));x.fillStyle=g2;x.fillRect(0,0,BW,BH)}
 else{const g=x.createLinearGradient(0,0,BW,BH);g.addColorStop(0,bMx(th.ac,th.bg,.30));g.addColorStop(1,bMx(th.ac2,th.bg,.30));x.fillStyle=g;x.fillRect(0,0,BW,BH)}
 const gl=x.createRadialGradient(BW/2,BH,10,BW/2,BH,460);gl.addColorStop(0,bRg(th.ac,.30));gl.addColorStop(1,bRg(th.ac,0));x.fillStyle=gl;x.fillRect(0,0,BW,BH);
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 if(th.m=='estrellas'){for(let i=0;i<46;i++){x.fillStyle=bRg(i%2?th.ac:th.ac2,.5);x.beginPath();x.arc(rnd()*BW,rnd()*BH,1.2+rnd()*1.8,0,7);x.fill()}}
 else if(th.m=='corazones'){for(let i=0;i<22;i++){x.fillStyle=bRg(th.ac,.16+rnd()*.12);bHeart(x,rnd()*BW,rnd()*BH,14+rnd()*14);x.fill()}}
 else{for(let i=0;i<9;i++){const cx=rnd()*BW,cy=rnd()*BH,r=16+rnd()*34;x.strokeStyle=bRg(th.sf,.55);x.lineWidth=2;x.fillStyle=bRg(th.sf,.18);x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();x.fillStyle=bRg(th.sf,.55);x.beginPath();x.ellipse(cx-r*.35,cy-r*.38,r*.2,r*.1,-.6,0,7);x.fill()}}
 return bBGc=c}
function bDraw(now){
 const cv=$('#bb');if(!cv||!gm||gm.g!='bub')return;
 const x=cv.getContext('2d'),G=gm,th=bTheme();
 x.drawImage(bBG(th),0,0);
 for(let i=0;i<6;i++){const sp=14+i*5,y=BH+30-((now/1000*sp+i*131)%(BH+60)),xx=(i*97+40)%BW+Math.sin(now/900+i)*10;x.fillStyle=bRg(i%2?th.ac:th.ac2,.22);bHeart(x,xx,y,9+i%3*4);x.fill()}
 x.save();if(G.shake>0)x.translate((Math.random()-.5)*G.shake,0);
 for(let r=0;r<G.grid.length;r++)for(let c=0;c<bCols(r);c++){const v=G.grid[r][c];if(v>=0){const[px,py]=bPos(r,c);bSpot(x,v,px,py)}}
 x.restore();
 const ly=BR+BLIM*BRH-BR;x.strokeStyle=bRg(th.ac,.85);x.lineWidth=3;x.setLineDash([14,10]);x.beginPath();x.moveTo(10,ly);x.lineTo(BW-10,ly);x.stroke();x.setLineDash([]);
 for(const p of G.fx){if(p.type=='pop'){bSpot(x,p.c,p.x,p.y,1+.35*p.t,1-p.t);x.fillStyle=BCOL[p.c][0];x.globalAlpha=1-p.t;for(let k=0;k<7;k++){const a=k*.897+.3,d=BR*(.5+1.5*p.t),qx=p.x+Math.cos(a)*d,qy=p.y+Math.sin(a)*d;if(k%2){bHeart(x,qx,qy,BR*.34*(1-p.t));x.fill()}else{x.beginPath();x.arc(qx,qy,BR*.16*(1-p.t),0,7);x.fill()}}x.globalAlpha=1}else bSpot(x,p.c,p.x,p.y)}
 if(!G.over&&!G.mv){x.fillStyle=bMx(th.ac,th.fg,.78);for(const[gx,gy]of bGuide()){x.beginPath();x.arc(gx,gy,4.5,0,7);x.fill()}}
 // zona del cañón
 x.fillStyle=bRg(th.sf,.6);bRR(x,10,BSY-62,BW-20,BH-(BSY-62)-10,26);x.fill();x.strokeStyle=bRg(th.ac,.5);x.lineWidth=2;x.stroke();
 x.fillStyle='rgba(0,0,0,.16)';x.beginPath();x.ellipse(BSX,BSY+34,64,14,0,0,7);x.fill();
 x.save();x.translate(BSX,BSY);x.rotate(Math.PI/2-G.ang);const cg=x.createLinearGradient(-18,0,18,0);cg.addColorStop(0,th.ac);cg.addColorStop(1,th.ac2);x.fillStyle=cg;x.strokeStyle=bRg(th.fg,.35);x.lineWidth=2.5;bRR(x,-18,-58,36,50,12);x.fill();x.stroke();x.restore();
 x.fillStyle=th.sf;x.strokeStyle=th.ac;x.lineWidth=3;x.beginPath();x.arc(BSX,BSY+8,30,Math.PI,0);x.lineTo(BSX+30,BSY+32);x.lineTo(BSX-30,BSY+32);x.closePath();x.fill();x.stroke();
 if(!G.mv&&!G.over)bSpot(x,G.cur,BSX,BSY);
 // siguiente (cambiar): el círculo arriba y el texto debajo, sin pisarlo
 x.fillStyle=bRg(th.sf,.8);x.beginPath();x.arc(70,BSY-14,34,0,7);x.fill();x.strokeStyle=th.ac;x.lineWidth=2;x.stroke();
 bSpot(x,G.nxt,70,BSY-14,.72);x.fillStyle=bRg(th.fg,.75);x.font='bold 13px sans-serif';x.textAlign='center';x.fillText('CAMBIAR',70,BSY+36);
 if(G.mv)bSpot(x,G.mv.c,G.mv.x,G.mv.y)}
function bubGo(){const G=gm;G.run=1;let last=performance.now();const f=t=>{if(gm!==G||V!='game')return;const dt=Math.min(.033,(t-last)/1000);last=t;if(!G.over&&!G.paused)bStep(dt);bDraw(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
function gBub(){return stt(`${BUBI} <b id="bbc">${gm.sc}</b> · ${LVN[gm.lv??1]} · <span id="bbk">${bHud()}</span>`)+`<div class="g-bub"><canvas id="bb" width="${BW}" height="${BH}"></canvas></div><p class="g-st" style="font-size:.92rem;color:var(--mu)">Arrastra para apuntar y suelta para lanzar. Toca el círculo de abajo a la izquierda para cambiar de burbuja.</p>`}
const bXY=e=>{const cv=$('#bb');if(!cv)return null;const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*BW/r.width,(e.clientY-r.top)*BH/r.height]};
document.addEventListener('pointerdown',e=>{if(e.target.id!='bb'||!gm||gm.g!='bub'||gm.over||gm.paused)return;const p=bXY(e);if(!p)return;if(Math.hypot(p[0]-70,p[1]-(BSY-4))<46){bSwap();return}gm.aim=1;bAim(p)});
document.addEventListener('pointermove',e=>{if(!gm||gm.g!='bub'||!gm.aim)return;const p=bXY(e);if(p)bAim(p)});
document.addEventListener('pointerup',()=>{if(!gm||gm.g!='bub'||!gm.aim)return;gm.aim=0;bFire()});
document.addEventListener('pointercancel',()=>{if(gm&&gm.g=='bub')gm.aim=0});
document.addEventListener('keydown',e=>{if(V!='game'||!gm||gm.g!='bub'||gm.over||gm.paused)return;if(e.key=='ArrowLeft'){e.preventDefault();gm.ang=Math.min(Math.PI-.2,gm.ang+.06)}else if(e.key=='ArrowRight'){e.preventDefault();gm.ang=Math.max(.2,gm.ang-.06)}else if(e.key==' '||e.key=='ArrowUp'){e.preventDefault();bFire()}});
/* ---- partida protegida: se guarda sola y se recupera si se recarga la página ---- */

/* ---- Hilos: desliza carretes, completa filas ----
   Puntos (para no inflar la economía): 1 fila = 1.5 pts base, tope 30 por partida
   (igual que Culebrita y Burbujas), luego × dificultad. El Poder de Kerman no da puntos. */
const HW=9,HH=10,HCOL=['#3b8fd9','#d6402f','#3a9d3f','#f1f1ee','#f2c230'],HRISE=[1,1,1];
/* carretes con candado 🔒: 4 casillas, no se pueden mover (solo caen). Probabilidad por fila nueva y máximo en el tablero según dificultad [Fácil, Medio, Difícil] */
const HLOCK=[.12,.22,.35],HLMAX=[1,1,2],HLEN=4;
const hR=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function hFill(r,a,b){let c=a;while(c<b){const l=Math.min(hR(1,4),b-c);gm.P.push({id:++gm.uid,r,c,len:l,col:hR(0,4)});c+=l}}
function hRow(r,lk){
 const lv=gm.lv??1;
 if(lk&&gm.P.filter(p=>p.lock).length<HLMAX[lv]&&Math.random()<HLOCK[lv]){ // fila con un carrete bloqueado de 4 y un hueco para poder mover los demás
  const L=hR(0,HW-HLEN),seg=[[0,L],[L+HLEN,HW]].filter(x=>x[1]>x[0]),sg=seg[hR(0,seg.length-1)],g=Math.min(hR(1,2),sg[1]-sg[0]),gs=hR(sg[0],sg[1]-g);
  gm.P.push({id:++gm.uid,r,c:L,len:HLEN,col:0,lock:1});
  seg.forEach(x=>{if(x===sg){hFill(r,x[0],gs);hFill(r,gs+g,x[1])}else hFill(r,x[0],x[1])});
  return}
 const g=hR(1,3),s=hR(0,HW-g);hFill(r,0,s);hFill(r,s+g,HW)}
function iHilos(){gm.P=[];gm.uid=0;gm.sc=0;gm.mv=0;gm.cd=0;gm.en=0;gm.busy=0;gm.run=1;for(let r=HH-4;r<HH;r++)hRow(r)}
const hSt=p=>`left:${p.c*100/HW}%;top:${p.r*100/HH}%;width:${p.len*100/HW}%;height:${100/HH}%`;
const hPc=p=>`<div class="hl-p${p.lock?' lock':''}" data-id="${p.id}" style="${hSt(p)}"><i style="--c:${HCOL[p.col]}">${p.lock?'🔒':''}</i></div>`;
const hKImg=()=>{const K=KMI(),u=K&&K.f&&K.f[0];let rid='';try{const o=rpOn();if(o&&K&&K.ropa&&rpGet(o))rid=o}catch(x){}
 if(rid){const r=rpGet(rid); // con ropa: cuadro sin flor + prenda encima, igual que Kerman en la pantalla
  return `<div class="hl-kd"><img${r.nb?` class="rpnb${r.nb==2?' rpnb2':''}"`:''} src="${kmSrcOf(K,'idle')}" alt="">${rpOv(rid,1)}</div>`}
 return u?`<img src="${u}" alt="">`:'<span>🐸</span>'};
function hJump(c){const e=$('#hkm');if(!e)return;const K=KMI();
 if(K&&K.f&&K.f[0]&&!e.querySelector('img'))e.innerHTML=hKImg();
 e.classList.remove('jump','spin');void e.offsetWidth;e.classList.add(c);
 const im=e.querySelector('img'),hp=K&&kmSrcOf(K,'happy');if(im&&typeof hp=='string'&&hp)im.src=hp;
 clearTimeout(e._t);e._t=setTimeout(()=>{e.classList.remove('jump','spin');const i=e.querySelector('img'),si=K&&kmSrcOf(K,'idle');if(i&&si)i.src=si},c=='spin'?900:680)}
function gHilos(){return stt(`🧶 Filas: <b id="hsc">${gm.sc}</b> · ${LVN[gm.lv??1]}`)+`<div class="hl"><div class="hl-pw">${kmOn()?`<div id="hkm" class="hl-ker">${hKImg()}</div>`:''}<div class="hl-pc"><div class="hl-bar"><i id="hpf" style="width:${gm.en/10}%"></i><span id="hpt">${gm.en}/1000</span></div><button id="hpk" data-a="zk:"${gm.en>=1000&&!gm.busy?' class="on"':' disabled'}>Poder de Kerman</button></div></div><div id="hb" class="hl-b">${gm.P.map(hPc).join('')}</div></div><p class="g-st" style="font-size:.92rem;color:var(--mu)">Desliza los carretes hacia los lados; si no tienen nada debajo, caen. Cada movimiento que hagas sube una fila nueva. Los carretes con candado 🔒 no se mueven: arma la fila moviendo los demás. Si dejas el tablero vacío, ¡ganas con bonus!</p>`}
const hGrid=()=>{const g=Array.from({length:HH},()=>Array(HW).fill(0));gm.P.forEach(p=>{for(let k=0;k<p.len;k++)g[p.r][p.c+k]=p.id});return g};
const hSl=ms=>new Promise(r=>setTimeout(r,ms));
function hSync(){
 const B=$('#hb');if(!B||!gm||gm.g!='hilos')return;const seen=new Set();
 gm.P.forEach(p=>{seen.add(p.id);const e=B.querySelector(`[data-id="${p.id}"]`);if(!e)B.insertAdjacentHTML('beforeend',hPc(p));else e.style.cssText=hSt(p)});
 [...B.children].forEach(e=>{if(!seen.has(+e.dataset.id)&&!e.classList.contains('out')){e.classList.add('out');setTimeout(()=>e.remove(),350)}});
 const t=(id,v)=>{const x=$(id);if(x)x.textContent=v};t('#hsc',gm.sc);t('#hnx',Math.max(1,HRISE[gm.lv??1]-(gm.cd||0)));t('#hpt',gm.en+'/1000');
 const f=$('#hpf');if(f)f.style.width=gm.en/10+'%';
 const b=$('#hpk'),ok=gm.en>=1000&&!gm.busy&&!gm.res;if(b){b.disabled=!ok;b.classList.toggle('on',ok)}}
async function hSettle(G){
 let tot=0;
 for(;;){
  let mv=0;
  for(const p of [...G.P].sort((a,b)=>b.r-a.r)){
   if(p.r>=HH-1)continue;const g=hGrid();let ok=1;
   for(let k=0;k<p.len;k++)if(g[p.r+1][p.c+k])ok=0;
   if(ok){p.r++;mv=1}}
  if(gm!==G)return;
  if(mv){hSync();await hSl(110);if(gm!==G)return;continue}
  const full=[];hGrid().forEach((row,r)=>{if(row.every(Boolean))full.push(r)});
  if(!full.length)return tot;
  tot+=full.length;
  G.P=G.P.filter(p=>!full.includes(p.r));G.sc+=full.length;sfx('coin');vib(15);G.en=Math.min(1000,G.en+full.length*150);
  hSync();await hSl(380);if(gm!==G)return}}
function hEnd(G){G.run=0;G.busy=0;finish('Filas completas: '+G.sc,[{k:me,p:lvp(Math.min(30,Math.floor(G.sc*1.5)))}],'🧶')}
function hWin(G){G.run=0;G.busy=0;finish('¡Tablero limpio! Filas completas: '+G.sc,[{k:me,p:lvp(Math.min(30,Math.floor((G.sc+5)*1.5)))}],'🧶')}
async function hRise(G){ // true = la partida terminó o se cambió de pantalla
 if(G.P.some(p=>p.r===0)){hEnd(G);return true}
 G.P.forEach(p=>p.r--);hRow(HH-1,1);hSync();await hSl(150);if(gm!==G)return true;
 await hSettle(G);return gm!==G}
const hMoves=G=>{const g=hGrid();return G.P.some(p=>!p.lock&&((p.c>0&&!g[p.r][p.c-1])||(p.c+p.len<HW&&!g[p.r][p.c+p.len])))};
async function hAfter(G){
 G.busy=1;hSync();hJump('jump');const n=await hSettle(G);if(gm!==G)return;
 if(n)hJump('spin');
 G.mv++;G.cd=(G.cd||0)+1;
 if(!G.P.length)return hWin(G);
 if(G.cd>=HRISE[G.lv??1]){G.cd=0;if(await hRise(G))return;if(!G.P.length)return hWin(G)}
 for(let k=0;k<3&&G.P.length&&!hMoves(G);k++){ // atascado: sin movimientos posibles, sube una fila
  if(await hRise(G))return;if(!G.P.length)return hWin(G)}
 G.busy=0;hSync()}
async function hPower(){
 const G=gm;if(!G||G.g!='hilos'||G.en<1000||G.busy||G.res||G.paused)return;
 G.busy=1;G.en=0;G.P=G.P.filter(p=>p.r<HH-2);hSync();hJump('spin');await hSl(400);if(gm!==G)return;
 await hSettle(G);if(gm!==G)return;
 if(!G.P.length)return hWin(G);
 for(let k=0;k<3&&!hMoves(G);k++){if(await hRise(G))return;if(!G.P.length)return hWin(G)}
 G.busy=0;hSync()}
let hSel=null;
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest&&e.target.closest('.hl-p');if(!el||!gm||gm.g!='hilos'||gm.busy||gm.paused||gm.res)return;
 const p=gm.P.find(x=>x.id==el.dataset.id);if(!p)return;
 if(p.lock){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),320);return}
 hSel={p,x0:e.clientX,c0:p.c,el,G:gm};el.classList.add('drag');try{el.setPointerCapture(e.pointerId)}catch(x){}});
document.addEventListener('pointermove',e=>{
 if(!hSel||gm!==hSel.G)return;const B=$('#hb');if(!B)return;
 const p=hSel.p,t=hSel.c0+Math.round((e.clientX-hSel.x0)/(B.clientWidth/HW));
 while(p.c!==t){const d=Math.sign(t-p.c),n=p.c+d,chk=d>0?p.c+p.len:n;if(chk<0||chk>=HW||hGrid()[p.r][chk])break;p.c=n}
 hSync()});
const hEndDrag=()=>{if(!hSel)return;hSel.el.classList.remove('drag');const s=hSel;hSel=null;if(gm===s.G&&s.p.c!==s.c0)hAfter(gm)};
document.addEventListener('pointerup',hEndDrag);document.addEventListener('pointercancel',hEndDrag);

/* ===== Gachapón de Kerman ===== */
/* CONFIGURA AQUÍ: precio y % de cada rareza [Común, Poco común, Raro, Épico, Legendario] */
const GA_M={n:{t:'Normal',price:1,w:[82,15,2.4,.5,.1]},p:{t:'Premium',price:25,w:[18,24,32,19,7]}};
const GA_R=[['Común','#a9d9b0'],['Poco común','#a8d3ee'],['Raro','#c9b6ec'],['Épico','#f6b3c6'],['Legendario','#f8d479']];
const gaTier=p=>p<=4?0:p<=11?1:p<=24?2:p<=39?3:4;
const GA_F={ro:'ropa',acc:'acc',deco:'deco'};
/* puede salir todo; si ropa, accesorio o deco ya es tuyo, se paga su valor en monedas */
function gaPool(m){
 return[...Object.entries(KFOOD).map(([id,f])=>({t:'food',id,n:f.n,price:KM_PRICE[id]})),
  ...[['ro',ROPA],['acc',ACC],['deco',DECO]].flatMap(([t,L])=>L.map(x=>({t,id:x.id,n:x.n,price:x.price})))/* vale legendario: solo en el premium (price solo define su rareza) */
  ,...(m=='p'?[{t:'vale',id:'v-libre',n:'Vale: hago lo que quieras',price:60,k:6}]:[])].filter(x=>x.price)}
/* probabilidad real de cada premio: rareza y, dentro de ella, lo más caro sale menos */
function gaOdds(m){const P=gaPool(m),W=GA_M[m].w,sum=GA_R.map((_,i)=>P.filter(x=>gaTier(x.price)==i).reduce((a,x)=>a+(x.k||1)/x.price,0)),tot=W.reduce((a,w,i)=>a+(sum[i]?w:0),0);
 return P.map(x=>{const r=gaTier(x.price);return{...x,r,pr:W[r]/tot*((x.k||1)/x.price)/sum[r]}})}
function gaPic(x){try{
 if(x.t=='vale')return IC['s_'+x.id];
 if(x.t=='food')return FIC[x.id]||`<span class="ga-e">${KFOOD[x.id].e}</span>`;
 const src=x.t=='ro'?rpSrc(rpGet(x.id)):x.t=='acc'?accGet(x.id).src:dcSrc(DECO.find(d=>d.id==x.id));
 return `<img src="${src}" alt="">`}catch(e){return'<span class="ga-e">🎁</span>'}}
function gaPull(){const G=gm,m=GA_M[G.m];if(!G||G.st!='idle')return;
 if(COINS(me)<m.price){toast('Te faltan KermanCoins');return}
 const O=gaOdds(G.m);let r=Math.random(),it=O[O.length-1];for(const x of O){r-=x.pr;if(r<0){it=x;break}}
 addCoins(me,-m.price);
 if(it.t=='food')larderAdd(it.id,1);
 else if(it.t=='vale'){const c={id:U(),n:it.n,e:'👑',v:it.id,t:today()};if(D){try{D.doc('profiles/'+me).set({canjes:firebase.firestore.FieldValue.arrayUnion(c)},{merge:true}).catch(er)}catch(e){er(e)}}else locP(me,{canjes:[...(prof(me).canjes||[]),c]});avisar(oth(),{id:'canje-'+c.id,k:'canje',who:me,n:it.n})}
 else if(((prof(me)||{})[GA_F[it.t]]||[]).includes(it.id)){it={...it,dup:1};addCoins(me,it.price)}
 else{const f=GA_F[it.t];if(D){try{D.doc('profiles/'+me).set({[f]:firebase.firestore.FieldValue.arrayUnion(it.id)},{merge:true}).catch(er)}catch(e){er(e)}}else locP(me,{[f]:[...(prof(me)[f]||[]),it.id]})}
 if(typeof stAdd=='function')stAdd(me,{gacha:1,gachaValor:it.t=='food'||it.t=='vale'||it.dup?0:it.price});
 G.st='spin';G.got=it;G.t0=Date.now();sfx('pop');vib(30);render(1);
 setTimeout(()=>{if(gm!==G)return;G.st='show';sfx(it.r>=3?'win':'coin');vib([30,40,30]);render(1)},1700)}
function gaBalls(){const c=GA_R.map(r=>r[1]);
 return[[62,150],[98,156],[136,152],[172,148],[204,154],[78,122],[118,126],[156,120],[190,124],[100,96],[140,92],[172,98]].map(([x,y],i)=>`<g class="ga-b" transform="translate(${x} ${y}) rotate(${i*47%70-35})"><circle r="17" fill="#fffaf3"/><path d="M-17 0A17 17 0 0 0 17 0Z" fill="${c[i*3%5]}"/><path d="M-17 1Q0 -3 17 0" fill="none"/><circle r="17" fill="none"/></g>`).join('')}
function gaMachine(){return `<svg class="ga-m" viewBox="0 0 270 340" aria-hidden="true"><defs><filter id="gacr" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency=".09" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/></filter></defs>
<g filter="url(#gacr)" stroke="#4a3a33" stroke-width="3" stroke-linecap="round">
<circle cx="135" cy="108" r="100" fill="#dff1fa" fill-opacity=".7"/>${gaBalls()}
<path d="M62 72Q78 34 118 24" fill="none" stroke="#fff" stroke-width="9"/>
<path d="M40 180Q135 200 230 180L246 322Q135 334 24 322Z" fill="#f4a9bd"/>
<path d="M48 205l-9 24M60 208l-14 40M214 262l-12 34M226 270l-9 26" stroke="#fff" opacity=".6"/>
<circle cx="135" cy="236" r="28" fill="#fff3d6"/><g class="ga-k"><path d="M112 236H158" stroke-width="10"/></g>
<path d="M96 318v-26q0-20 39-20t39 20v26Z" fill="#8c5f6d"/>
<path d="M118 14q17-16 34 0l-2 12h-30Z" fill="#f8d479"/></g></svg>`}
function gaInfo(){const O=gaOdds(gm.m),pc=v=>(v*100<1?(v*100).toFixed(2):(v*100).toFixed(1)).replace('.',',')+'%';
 return `<div class="ga-ov"><div class="ga-box"><div class="ga-hd"><i class="ga-i big">${IC.g_gacha}</i><h2>Probabilidades</h2><span>${GA_M[gm.m].t}, ${GA_M[gm.m].price} ${KC}</span></div>${GA_R.map(([n,c],i)=>{const L=O.filter(x=>x.r==i).sort((a,b)=>b.pr-a.pr);if(!L.length)return'';const t=L.reduce((a,x)=>a+x.pr,0);return `<details class="ga-r" style="--c:${c}"${i==4?' open':''}><summary><b>${n}</b><b>${pc(t)}</b><span class="ga-bar"><i style="width:${Math.max(3,t*100)}%"></i></span></summary><div class="ga-g">${L.map(x=>`<div class="ga-it"><div>${gaPic(x)}</div><span>${esc(x.n)}</span><b>${pc(x.pr)}</b></div>`).join('')}</div></details>`}).join('')}<p class="mu">Toca una rareza para ver sus premios. Si te sale algo que ya tienes, recibes su valor en monedas.</p><button class="pri" data-gc="info">Cerrar</button></div></div>`}
function gachaV(){const G=gm,m=GA_M[G.m],spin=G.st=='spin',x=G.got;
 return hd('Gachapón',1)+`<div class="card ga"><i class="ga-i big">${IC.g_gacha}</i><div class="ga-top"><span>${KC} <b>${COINS(me)}</b></span><button class="chip" data-gc="info"><i class="ga-i">${IC.g_info}</i>Probabilidades</button></div>
<div class="ga-modes">${Object.entries(GA_M).map(([k,v])=>`<button class="chip${G.m==k?' on':''}" data-gc="${k}">${v.t} · ${v.price} ${KC}</button>`).join('')}</div>
<div class="${spin?'ga-spin':''}" style="--d:-${spin?Date.now()-G.t0:0}ms">${gaMachine()}${spin?`<i class="ga-drop" style="--c:${GA_R[x.r][1]}"></i>`:''}</div>
<button class="bigb" data-gc="pull" ${spin?'disabled':''}>${spin?'Girando…':`Meter ${m.price} ${KC} y girar`}</button></div>${G.info?gaInfo():''}${G.st=='show'?`<div class="ga-ov"><div class="ga-prize" style="--c:${GA_R[x.r][1]}"><em>${GA_R[x.r][0]}</em><div>${gaPic(x)}</div><b>${esc(x.n)}</b><span>${x.dup?`¡Repetida! Te dan ${x.price} ${KC}`:x.t=='vale'?'Va a tus canjes':x.t=='food'?'Va a la despensa de Kerman':x.t=='ro'?'Va a su ropero':x.t=='acc'?'Va a sus accesorios':'Va a la casita de Kerman'}</span><button class="pri" data-gc="ok">Aceptar</button></div></div>`:''}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gc]');if(!b||!gm||gm.g!='gacha')return;const v=b.dataset.gc;
 if(v=='pull')return gaPull();if(v=='ok'){toast(gm.got.dup?'Monedas sumadas ✓':'Guardado en lo tuyo ✓');gm.st='idle';gm.got=null;return render(1)}if(v=='info')gm.info=!gm.info;else if(gm.st!='spin')gm.m=v;render(1)});
