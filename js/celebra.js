/* Detalles al abrir cartas y ganar premios. Para deshacer, quita su <script> en index.html. */
(()=>{
 /* Iconos con el mismo trazo de la app y los colores del estilo elegido */
 const T={
  corazon:'<path d="M12 20s-8-4.8-8-11a4.4 4.4 0 0 1 8-2.5A4.4 4.4 0 0 1 20 9c0 6.200-8 11-8 11z"/>',
  flor:'<path d="M12 9.500C8 2 3 8 9.500 12 2 16 8 21 12 14.500 16 22 21 16 14.500 12 22 8 16 3 12 9.500z"/><circle cx="12" cy="12" r="2" fill="var(--sf)"/>',
  estrella:'<path d="M12 3l2.700 5.700 6.300.800-4.600 4.300 1.200 6.200-5.600-3.100-5.600 3.100 1.200-6.200L3 9.500l6.300-.8z"/>',
  brillo:'<path d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z"/>',
  carta:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M4 8l8 6 8-6" fill="none" stroke="var(--sf)"/>',
  regalo:'<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M3 7h18v3H3zM12 7c-6 0-4-6 0 0 4-6 6 0 0 0"/>'
 };
 window.nosIcono=(n,color)=>`<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" style="display:inline-block;vertical-align:-.15em;color:${color||'var(--ac)'}" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${T[n]||T.corazon}</svg>`;
 const quieto=matchMedia('(prefers-reduced-motion:reduce)');
 function lluvia(simbolos,n){
  if(quieto.matches||!document.body.animate)return;
  const capa=document.createElement('div');
  capa.setAttribute('aria-hidden','true');
  capa.style.cssText='position:fixed;inset:0;z-index:99999;pointer-events:none;overflow:hidden';
  document.body.appendChild(capa);
  for(let i=0;i<n;i++){
   const p=document.createElement('span'),x=(Math.random()-.5)*innerWidth*.9,y=-(innerHeight*(.15+Math.random()*.35)),g=(Math.random()-.5)*320;
   p.innerHTML=nosIcono(simbolos[i%simbolos.length],i%2?'var(--ac2)':'var(--ac)');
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
 ctRead=function(l,rise){const r=leer.apply(this,arguments);if(rise)lluvia(['corazon','flor','carta','brillo'],22);return r};
 /* Juegos: confeti al ganar */
 const fin=finish;
 finish=function(titulo){
  const nuevo=gm&&!gm.res,r=fin.apply(this,arguments);
  if(nuevo&&/^¡Gan/.test(titulo))lluvia(['brillo','estrella','corazon','flor'],30);
  return r;
 };
 /* Gachapón: destello al salir el premio */
 let ultimo=null;const pintar=render;
 render=function(){
  const r=pintar.apply(this,arguments);
  if(V=='game'&&gm&&gm.got&&gm.st!='spin'&&gm.got!==ultimo){ultimo=gm.got;lluvia(['brillo','estrella','regalo'],24)}
  return r;
 };
})();
