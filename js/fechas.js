/* Decoración en fechas especiales. Para deshacer, quita su <script> en index.html. */
(()=>{
 let lanzada=false;
 function hoy(){
  const d=new Date(),D=d.getDate(),M=d.getMonth()+1,es=(a,b)=>D==a&&M==b,L=[];
  try{
   if(SINCE()){const a=pd(SINCE()),n=(d.getFullYear()-a.getFullYear())*12+d.getMonth()-a.getMonth();
    if(D==a.getDate()&&n>0)L.push(n%12?['Feliz mesversario','corazon']:['Feliz aniversario','corazon'])}
   [me,me&&oth()].forEach(k=>{const b=k&&prof(k).bday;if(b){const x=pd(b);if(x.getDate()==D&&x.getMonth()==d.getMonth())L.push(['Feliz cumpleaños, '+pname(k),'regalo'])}});
  }catch(e){}
  if(es(14,2))L.push(['Feliz San Valentín','corazon']);
  if(es(21,9))L.push(['Día de las flores amarillas','flor']);
  if(es(24,12)||es(25,12))L.push(['Feliz Navidad','estrella']);
  if(es(31,12)||es(1,1))L.push(['Feliz Año Nuevo','brillo']);
  return L;
 }
 function llover(s){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!document.body.animate)return;
  for(let i=0;i<26;i++){
   const e=document.createElement('span');e.innerHTML=nosIcono(s,s=='flor'&&new Date().getMonth()==8?'#f2b705':i%2?'var(--ac2)':'var(--ac)');e.setAttribute('aria-hidden','true');
   e.style.cssText=`position:fixed;top:-40px;left:${Math.random()*95}%;font-size:${16+Math.random()*16}px;pointer-events:none;z-index:50`;
   document.body.appendChild(e);
   e.animate([{transform:'none'},{transform:`translate(${Math.random()*80-40}px,110vh) rotate(${Math.random()*360}deg)`}],{duration:3500+Math.random()*2500,delay:Math.random()*1500,fill:'backwards'}).onfinish=()=>e.remove();
  }
 }
 const pintar=render;
 render=function(){
  const r=pintar.apply(this,arguments);
  const hero=V=='home'&&document.querySelector('#app .hero'),L=hero?hoy():[];
  if(L.length&&!document.getElementById('fiesta')){
   const c=document.createElement('div');c.id='fiesta';
   c.style.cssText='width:fit-content;max-width:100%;margin:4px auto 12px;padding:8px 20px;border-radius:40px;text-align:center;font-weight:600;color:var(--on);background:linear-gradient(120deg,var(--ac),var(--ac2));box-shadow:0 6px 18px color-mix(in srgb,var(--ac) 35%,transparent)';
   c.innerHTML=L.map(([t,s])=>nosIcono(s,'var(--on)')+' '+esc(t)).join(' · ');hero.after(c);
   if(!lanzada){lanzada=true;llover(L[0][1])}
  }
  return r;
 };
 render();
})();
