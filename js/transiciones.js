/* Entrada suave al cambiar de sección. Para deshacer, quita su <script> en index.html. */
(()=>{
 const quieto=matchMedia('(prefers-reduced-motion:reduce)'),original=render,E='cubic-bezier(.22,1,.36,1)';
 let antes=null;
 render=function(force){
  const r=original(force),ahora=pk(),app=document.getElementById('app');
  if(ahora===antes||!app.firstElementChild)return r;
  antes=ahora;
  if(quieto.matches||!app.animate)return r;
  app.animate([{opacity:0},{opacity:1}],{duration:260,easing:'ease-out'});
  app.querySelectorAll('.grid>.tile').forEach((t,i)=>t.animate(
   [{opacity:0,transform:'translateY(16px) scale(.96)'},{opacity:1,transform:'none'}],
   {duration:420,delay:Math.min(i,8)*45,easing:E,fill:'backwards'}));
  return r;
 };
})();
