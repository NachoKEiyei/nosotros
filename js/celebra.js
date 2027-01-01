/* Detalles al abrir cartas y ganar premios. Para deshacer, quita su <script> en index.html. */
(()=>{
 const quieto=matchMedia('(prefers-reduced-motion:reduce)');
 function lluvia(simbolos,n){
  if(quieto.matches||!document.body.animate)return;
  const capa=document.createElement('div');
  capa.setAttribute('aria-hidden','true');
  capa.style.cssText='position:fixed;inset:0;z-index:99999;pointer-events:none;overflow:hidden';
  document.body.appendChild(capa);
  for(let i=0;i<n;i++){
   const p=document.createElement('span'),x=(Math.random()-.5)*innerWidth*.9,y=-(innerHeight*(.15+Math.random()*.35)),g=(Math.random()-.5)*320;
   p.textContent=simbolos[i%simbolos.length];
   p.style.cssText=`position:absolute;left:50%;top:62%;font-size:${16+Math.random()*16}px;opacity:0`;
   capa.appendChild(p);
   p.animate([
    {opacity:0,transform:'translate(0,0) scale(.4)'},
    {opacity:1,transform:`translate(${x*.7}px,${y}px) rotate(${g/2}deg)`,offset:.4},
    {opacity:0,transform:`translate(${x}px,${y+innerHeight*.35}px) rotate(${g}deg)`}
   ],{duration:1500+Math.random()*700,delay:Math.random()*180,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'});
  }
  setTimeout(()=>capa.remove(),2600);
 }
 /* Carta: pétalos y corazones cuando sale del sobre */
 const leer=ctRead;
 ctRead=function(l,rise){const r=leer.apply(this,arguments);if(rise)lluvia(['💗','🌸','💌','✨'],22);return r};
 /* Juegos: confeti al ganar */
 const fin=finish;
 finish=function(titulo){
  const nuevo=gm&&!gm.res,r=fin.apply(this,arguments);
  if(nuevo&&/^¡Gan/.test(titulo))lluvia(['🎉','✨','⭐','💗'],30);
  return r;
 };
 /* Gachapón: destello al salir el premio */
 let ultimo=null;const pintar=render;
 render=function(){
  const r=pintar.apply(this,arguments);
  if(V=='game'&&gm&&gm.got&&gm.st!='spin'&&gm.got!==ultimo){ultimo=gm.got;lluvia(['✨','⭐','🎁'],24)}
  return r;
 };
})();
