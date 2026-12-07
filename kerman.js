/* Kerman: ahora usa las imágenes de la carpeta ropa/ (ya no van incrustadas aquí).
   Sin ropa  -> cuadros con flor: kerman-*.webp
   Con ropa  -> cuadros sin flor: ropa-*.webp (la prenda se pone encima)
   idle = quieto (con ropa: ropa-reposo) · happy = feliz · sad = triste · sleep = durmiendo · excited = emocionado · angry = enojado (al despertarlo)
   dirty = sucio (barro) · icon / sleepIcon / sadIcon = íconos chicos del Kerman flotante */
window.KERMAN={
 w:640,h:590,
 f:['ropa/kerman-flor.webp','ropa/kerman-feliz.webp','ropa/kerman-emocionado.webp','ropa/kerman-feliz.webp','ropa/kerman-emocionado.webp','ropa/kerman-feliz.webp','ropa/kerman-emocionado.webp','ropa/kerman-feliz.webp','ropa/kerman-emocionado.webp'],
 happy:'ropa/kerman-feliz.webp',
 sad:'ropa/kerman-triste.webp',
 surprised:'ropa/kerman-sorprendido.webp', // sorprendido con flor (sin ropa)
 sleep:'ropa/kerman-dormido.webp',
 excited:'ropa/kerman-emocionado.webp',
 angry:'ropa/kerman-enojado.webp',
 dirty:'ropa/kerman-sucio.webp',
 icon:'ropa/kerman-icono.webp',
 sleepIcon:'ropa/kerman-icono-dormido.webp',
 sadIcon:'ropa/kerman-icono-triste.webp',
 walk:{ // cuadros para caminar (solo sin ropa): de frente, de lado, de espalda
  frenteIzq:'ropa/kerman-camina-frente-izq.webp',frenteDer:'ropa/kerman-camina-frente-der.webp',
  ladoIzq:'ropa/kerman-lado-izq.webp',ladoDer:'ropa/kerman-lado-der.webp',
  pasoIzq:'ropa/kerman-paso-izq.webp',pasoDer:'ropa/kerman-paso-der.webp',
  espalda:'ropa/kerman-espalda.webp'
 },
 ropa:{
  idle:'ropa/ropa-reposo.webp',   // reposo con ropa (por defecto)
  dirty:'ropa/ropa-sucio.webp',   // sucio con ropa
  happy:'ropa/ropa-feliz.webp',
  surprised:'ropa/ropa-sorprendido.webp',
  sad:'ropa/ropa-triste.webp',
  sleep:'ropa/ropa-dormido.webp',
  excited:'ropa/ropa-emocionado.webp',
  angry:'ropa/ropa-enojado.webp'
 }
};
