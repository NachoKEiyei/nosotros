/* Ambiente según la hora, encima del estilo elegido. Se guarda en cada celular. */
(()=>{
 const OP=[['no','Apagado'],['auto','Según la hora'],['dia','Día'],['tarde','Atardecer'],['noche','Noche']];
 let modo='no';try{modo=localStorage.getItem('nos-amb')||'no'}catch(e){}
 const estilo=document.createElement('style');
 estilo.textContent=`#amb{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
#amb[data-m=no]{display:none}
#amb[data-m=noche]{background:radial-gradient(90% 55% at 75% 8%,#2b3f86,transparent 70%),linear-gradient(#080d28,#131c48 60%,#232a5e)}
/* De noche se oscurecen fondo, tarjetas y letras; tus colores de acento quedan igual */
html:root[data-amb=noche]{--bg:#0d1336;--sf:#1a2250;--fg:#eef0ff;--mu:#aab2dc;--bd:#343e7a;color-scheme:dark}
#amb i{position:absolute;border-radius:50%;background:#fff;display:none;animation:brillo 3s ease-in-out infinite}
#amb[data-m=noche] i{display:block}
@keyframes brillo{50%{opacity:.25;transform:scale(.6)}}
#amb b{position:absolute;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;transition:left 1s,top 1s}
#amb[data-m=dia] b{background:radial-gradient(circle,#fff6c9 30%,#ffd45e 68%);box-shadow:0 0 30px 14px rgba(255,214,94,.55),0 0 90px 45px rgba(255,214,94,.25)}
#amb[data-m=tarde] b{width:96px;height:96px;margin:-48px 0 0 -48px;background:linear-gradient(#ffe08a,#ff7a59 85%);box-shadow:0 0 45px 20px rgba(255,140,90,.5),0 0 130px 70px rgba(255,120,130,.28)}
#amb[data-m=noche] b{width:52px;height:52px;margin:-26px 0 0 -26px;box-shadow:inset -15px 7px 0 #f4f1d8;transform:rotate(-12deg);filter:drop-shadow(0 0 12px rgba(220,225,255,.7))}
@media (prefers-reduced-motion:reduce){#amb i{animation:none}#amb b{transition:none}}`;
 document.head.appendChild(estilo);
 const capa=document.createElement('div');capa.id='amb';capa.setAttribute('aria-hidden','true');
 const astro=document.createElement('b');capa.appendChild(astro);
 for(let i=0;i<80;i++){
  const e=document.createElement('i'),t=i%9?1+Math.random()*1.6:3.2;
  e.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${t}px;height:${t}px;animation-delay:-${Math.random()*3}s`;
  capa.appendChild(e);
 }
 document.body.appendChild(capa);
 function aplicar(){
  const d=new Date(),h=d.getHours()+d.getMinutes()/60;
  const m=modo!='auto'?modo:h>=6.5&&h<18.5?'dia':h>=18.5&&h<21?'tarde':'noche';
  capa.dataset.m=m;document.documentElement.dataset.amb=m;
  /* El sol sale por la izquierda a las 6:30, llega arriba a media tarde y se pone a la derecha a las 21:00 */
  const enRango=h>=6.5&&h<=21,t=enRango?(h-6.5)/14.5:.5;
  let x=8+84*t,y=72-62*Math.sin(Math.PI*t);
  if(m=='tarde'&&modo=='tarde'){x=78;y=64}
  if(m=='noche'){
   /* La luna cruza de las 21:00 a las 6:30 */
   const n=modo=='auto'?((h-21+24)%24)/9.5:.8;x=8+84*n;y=40-30*Math.sin(Math.PI*n);
  }
  astro.style.left=x+'%';astro.style.top=y+'%';
 }
 function opciones(){
  if(V!='cfg'||document.getElementById('ambOp'))return;
  const s=document.createElement('div');s.id='ambOp';
  s.innerHTML='<h2 class="sec">Ambiente</h2><p class="sub">De día se suma el sol a tu fondo; de noche cambia el cielo.</p><div class="row">'
   +OP.map(([k,n])=>`<button class="chip${modo==k?' on':''}" data-amb="${k}">${n}</button>`).join('')+'</div>';
  const app=document.getElementById('app'),sig=[...app.querySelectorAll('.sec')].find(x=>x.textContent.startsWith('Tamaño'));
  if(sig)sig.before(s);else app.appendChild(s);
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-amb]');if(!b)return;
  modo=b.dataset.amb;try{localStorage.setItem('nos-amb',modo)}catch(x){}
  document.querySelectorAll('[data-amb]').forEach(x=>x.classList.toggle('on',x===b));
  aplicar();
 });
 const pintar=render;
 render=function(){const r=pintar.apply(this,arguments);opciones();return r};
 document.addEventListener('visibilitychange',aplicar);
 setInterval(aplicar,60000);
 aplicar();opciones();
})();
