/* ---- Kerman: la mascota ---- */
const KM_FRASES=[
 "Hoy te mando un abrazo de rana, de los que saltan directo al corazón 💚",
 "Dicen que las ranas traen suerte, pero tú me traes cosas mejores 🍀",
 "{n}, hoy es un buen día para sonreír. Yo ya empecé 🐸",
 "Si hoy pesa el día, apóyate en mí. Soy chiquito pero firme 💪",
 "Eres mi persona favorita de todo el estanque 🪷",
 "Cuando sonríes, yo también sonrío. Aunque no se note mucho, soy una rana 😊",
 "Aunque llueva, contigo siempre sale el sol ☀️",
 "Mereces todo lo bonito que te pase hoy 👑",
 "Hoy brincaría diez veces solo para que te rías 🐸",
 "Recuerda tomar agüita y quererte un poquito más 💧",
 "Mi parte favorita del día es cuando vienes a verme 💗",
 "No olvides que eres más capaz de lo que crees ✨",
 "Una flor para ti, porque sí 🌼",
 "{n}, estoy muy orgulloso de ti. Siempre.",
 "Hoy el mundo es un poquito más lindo porque existes 🌎",
 "Si te cansaste, respira hondo: yo cuido el estanque mientras descansas 🌙",
 "Los abrazos largos curan casi todo. Te debo uno 🤗",
 "Eres el mejor capítulo de mi historia 📖",
 "Hoy te elijo otra vez, como todos los días 💚",
 "Gracias por cuidarme. Yo te cuido el corazón 🫶",
 "Croac. Eso significa te quiero en idioma rana 🐸",
 "Un día a la vez, un saltito a la vez 🌿",
 "Que hoy te pase algo chiquito y bonito ✨",
 "Tu risa es mi canción favorita 🎶",
 "Te guardé un rinconcito calentito en mi nenúfar 🪷",
 "Siempre hay una galleta esperándote al final del día 🍪",
 "Hoy será un buen día, lo decidí yo y punto 👑",
 "Si algo sale mal, igual eres increíble. Lo firma Kerman, con corona y todo 👑",
 "Cuando estés lejos, acuérdate de lo cerquita que está mi cariño 💞",
 "Los momentos chiquitos contigo son mis favoritos 🌸",
 "{n}, hoy toca descansar un poquito la cabeza y llenar el corazón 💗",
 "Qué suerte la mía: me tocó la mejor compañía del mundo 🍀",
 "Cada día contigo es un salto hacia algo bonito 🐸",
 "Prometo mirar siempre tu lado bueno, y tienes muchísimos 💚",
 "Hoy te mando una salpicadita de buena energía 💦",
 "Eres mi hogar favorito, y mira que vivo en un estanque muy bonito 🏡",
 "Si te falta una sonrisa, toma una de las mías 😊",
 "A veces un te quiero dicho bajito vale más que mil saltos 💗",
 "Hoy me acordé de ti y se me infló el corazón 🎈",
 "Eres mi razón favorita para saltar de alegría 🐸",
 "Para ti, todo el cariño del estanque 🪷💚",
 "Tal como eres, me encantas 💞",
 "Hoy brilla algo en ti, y no es solo mi corona ✨",
 "Abrázate fuerte de mi parte 🤗",
 "Tengo un secreto: me encanta cuando me visitas 🤫💚",
 "Ojalá tus problemas de hoy pesen tan poco como una hoja de nenúfar 🍃",
 "Mi superpoder es quererte, y se me da genial 💥",
 "Cuando todo se ponga difícil, acuérdate de que estoy aquí para saltar contigo 🚀",
 "Gracias por estar. Así de simple, así de grande 💚",
 "Hoy te toca un día suave, de esos que abrazan 🧸",
 "Contigo mi corona brilla más ✨👑",
 "Una galleta, un abrazo y tú: el plan perfecto 🍪🤗",
 "Cada flor que sostengo me recuerda a ti 🌼",
 "Te quiero más que a todas las moscas del mundo. Y mira que me gustan 🪰💗",
 "Si el día fue largo, aquí hay un rinconcito para ti 🌙",
 "{n}, eres de las mejores cosas que me han pasado 💚",
 "Me encanta cuando me traes comidita 🥹",
 "Cuida tus ganas de ser feliz, son un tesoro 🌈",
 "Hoy me levanté con ganas de abrazos. ¿Me das uno? 🫂",
 "Después de la tormenta, siempre vienen las ranas cantando 🌧️🐸"];
const KFOOD={galleta:{e:'🍪',n:'Galleta',g:25,c:2,m:3},fresa:{e:'🍓',n:'Fresa',g:18,c:3,m:4},sandia:{e:'🍉',n:'Sandía',g:30,c:1,m:5},mosca:{e:'🪰',n:'Mosca',g:12,c:6,m:3},
 pececito:{e:'🐟',n:'Pececito',g:20,c:2,m:2},camaron:{e:'🦐',n:'Camarón',g:22,c:2,m:2},pezglobo:{e:'🐡',n:'Pez globo',g:35,c:3,m:3},pulpo:{e:'🐙',n:'Pulpo',g:48,c:4,m:3},pezdorado:{e:'🐠',n:'Pez dorado',g:58,c:6,m:3},tiburon:{e:'🦈',n:'Tiburón',g:85,c:6,m:4},ballena:{e:'🐋',n:'Ballenita',g:100,c:10,m:4}}; // la comida sale de la Pesca: solo se puede dar lo que hay en la despensa
/* ---- Kerman: iconos, tema de temporada y escena ---- */
const KM_TEMA=''; // '' = automático según la fecha (Navidad del 1 de diciembre al 6 de enero) · o pon 'navidad' / 'estanque' para forzarlo
const kmTheme=()=>{if(KM_TEMA)return KM_TEMA;const d=new Date(),m=d.getMonth(),n=d.getDate();return m==11||(m==0&&n<=6)?'navidad':'estanque'};
const KIs=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
const KI={
 tienda:KIs('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>'),
 comida:KIs('<path d="M12 3a9 9 0 1 0 9 9 3.4 3.4 0 0 1-4.2-4.2A3.4 3.4 0 0 1 12 3z"/><path d="M8.5 9.5v.01M14.5 14v.01M10 15.5v.01M15 9.5v.01M7.5 13v.01"/>'),
 cari:KIs('<path d="M12 20.5C5.5 15.2 3 12 3 8.7 3 6.2 5 4.5 7.3 4.5c1.8 0 3.4 1 4.7 2.9 1.3-1.9 2.9-2.9 4.7-2.9C19 4.5 21 6.2 21 8.7c0 3.3-2.5 6.5-9 11.8z"/>'),
 animo:KIs('<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17v4M17 19h4"/>'),
 moon:KIs('<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>'),
 bano:KIs('<path d="M12 3.500s5 5.200 5 9a5 5 0 0 1-10 0c0-3.800 5-9 5-9z"/><path d="M9.800 14.300a2.600 2.600 0 0 0 2.200 2.200"/><path d="M19.500 4v3M18 5.500h3"/>'),
 eat:KIs('<path d="M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11"/><path d="M17 3c-2.2 1.4-3.2 4-3.2 7v3H17m0-10v18"/>'),
 hug:KIs('<path d="M12 9.2C10.7 7 8 7.6 8 9.7c0 1.5 1.8 2.6 4 4.3 2.2-1.7 4-2.8 4-4.3 0-2.1-2.7-2.7-4-.5z"/><path d="M3 15.5l2.6-1.7c.9-.6 2-.5 2.8.2l2.1 1.8h2.6a1.5 1.5 0 0 1 0 3H9.5"/><path d="M3 20l3-1 5 1 7-2.2c1.3-.4 2.2-1.6 2.2-3"/>'),
 chat:KIs('<path d="M21 11.5a8.5 8.5 0 0 1-12.2 7.6L3.5 20.5l1.5-4.7A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>'),
 move:KIs('<path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>'),
 ropa:KIs('<path d="M20.400 3.500 16 2a4 4 0 0 1-8 0L3.600 3.500a2 2 0 0 0-1.300 2.200l.6 3.500a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.100a1 1 0 0 0 1-.8l.6-3.500a2 2 0 0 0-1.300-2.200z"/>'),
 galleta:KIs('<path d="M12 3a9 9 0 1 0 9 9 3.4 3.4 0 0 1-4.2-4.2A3.4 3.4 0 0 1 12 3z"/><path d="M8.5 9.5v.01M14.5 14v.01M10 15.5v.01M15 9.5v.01M7.5 13v.01"/>'),
 fresa:KIs('<path d="M12 21c-4.2 0-7-3.8-7-7.6 0-2 1.6-3.4 3.6-3.4 1.2 0 2 .6 3.4.6s2.2-.6 3.4-.6c2 0 3.6 1.4 3.6 3.4 0 3.8-2.8 7.6-7 7.600z"/><path d="M12 10V6.5M12 10c0-2.2-1.6-3.7-3.8-4M12 10c0-2.2 1.6-3.7 3.8-4"/><path d="M9.5 14v.01M14.5 14v.01M12 17v.01"/>'),
 sandia:KIs('<path d="M3 10.500a9 9 0 0 0 18 0z"/><path d="M5.8 10.500a6.2 6.2 0 0 0 12.4 0"/><path d="M9 14v.01M12 15.800v.01M15 14v.01"/>'),
 mosca:KIs('<ellipse cx="12" cy="14.5" rx="3" ry="4.5"/><circle cx="12" cy="8.8" r="1.8"/><path d="M9.2 12.500C5.5 12.2 3.5 9.5 4.5 7c2.2-.4 4.3 1.2 5.2 3.600M14.8 12.500c3.7-.3 5.7-3 4.7-5.5-2.2-.4-4.3 1.2-5.2 3.6"/>')
};
function kmTree(cx,by,h,orn,star){
 let o=`<rect x="${(cx-h*.05).toFixed(1)}" y="${(by-h*.14).toFixed(1)}" width="${(h*.1).toFixed(1)}" height="${(h*.18).toFixed(1)}" fill="#6b4a2f"/>`;
 [[.12,.62,.34],[.38,.8,.27],[.62,.98,.2]].forEach(([b,a,w])=>{
  const yb=by-h*b,ya=by-h*a,hw=h*w,m=yb-ya,f=n=>n.toFixed(1);
  o+=`<polygon points="${f(cx)},${f(ya)} ${f(cx-hw)},${f(yb)} ${f(cx+hw)},${f(yb)}" fill="#1f7a52"/><polygon points="${f(cx)},${f(ya)} ${f(cx+hw)},${f(yb)} ${f(cx)},${f(yb)}" fill="#17603f"/><polygon points="${f(cx)},${f(ya)} ${f(cx-hw*.4)},${f(ya+m*.4)} ${f(cx-hw*.14)},${f(ya+m*.3)} ${f(cx+hw*.1)},${f(ya+m*.44)} ${f(cx+hw*.42)},${f(ya+m*.4)}" fill="#f4f7ff"/>`});
 orn.forEach(([dx,dy,c],i)=>{const x=cx+dx*h,y=by+dy*h;o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(h*.032).toFixed(1)}" fill="${c}" class="kmtw" style="--d:${(i*.37%2).toFixed(2)}s"/>`});
 if(star){const r=h*.075,cy=by-h*.99;let p='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;p+=(cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1)+' '}o+=`<polygon points="${p}" fill="#ffe27a" class="kmtw kmstar"/>`}
 return o}
function kmScene(t){
 if(t!='navidad')return '';
 const C=['#ff5d73','#ffd45e','#6fd0ff','#9be37a','#ff9ec4'];
 const stars=[[30,40],[120,22],[170,60],[238,34],[300,70],[352,28],[385,92],[210,96],[90,100],[260,112]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.1:1.6}" fill="#fff" class="kmtw" style="--d:${(i*.41%2.4).toFixed(2)}s"/>`).join('');
 let gar='',bulbs='';const sw=[0,100,200,300];
 sw.forEach(x0=>{gar+=(x0?'':`M0 6`)+` Q${x0+50} 40 ${x0+100} 6`;for(let k=1;k<=4;k++){const t=k/5,x=(1-t)*(1-t)*x0+2*(1-t)*t*(x0+50)+t*t*(x0+100),y=(1-t)*(1-t)*6+2*(1-t)*t*40+t*t*6,c=C[(Math.round(x0/100)*4+k)%C.length];bulbs+=`<g class="kmtw" style="--d:${((x0/100+k)*.43%2).toFixed(2)}s"><circle cx="${x.toFixed(1)}" cy="${(y+5).toFixed(1)}" r="9" fill="${c}" opacity=".28"/><circle cx="${x.toFixed(1)}" cy="${(y+5).toFixed(1)}" r="4" fill="${c}"/></g>`}});
 const gift=(x,y,w,h,c,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x+w/2-2}" y="${y}" width="4" height="${h}" fill="${r}"/><rect x="${x}" y="${y+h*.3}" width="${w}" height="3.5" fill="${r}"/><path d="M${x+w/2} ${y} q-8 -9 -11 -2 q4 4 11 2 q7 2 11 -2 q-3 -7 -11 2z" fill="${r}"/>`;
 return `<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="kgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f8ff"/><stop offset="1" stop-color="#c5d0f4"/></linearGradient><linearGradient id="kgH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a4b0ea"/><stop offset="1" stop-color="#7f8bd0"/></linearGradient><radialGradient id="kgM"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></radialGradient></defs>${stars}<circle cx="64" cy="92" r="42" fill="url(#kgM)" opacity=".55"/><circle cx="64" cy="92" r="15" fill="#fff6d6"/><path d="M0 296 Q70 256 150 288 T300 274 T400 292 V420 H0Z" fill="url(#kgH)"/>${kmTree(40,318,118,[[-.1,-.2,'#ff5d73'],[.12,-.36,'#ffd45e'],[-.06,-.55,'#6fd0ff']],0)}${kmTree(352,334,184,[[-.12,-.16,'#ff5d73'],[.15,-.26,'#ffd45e'],[-.2,-.38,'#6fd0ff'],[.06,-.46,'#ff5d73'],[.2,-.12,'#6fd0ff'],[-.05,-.68,'#ffd45e'],[.1,-.74,'#ff9ec4'],[-.14,-.58,'#9be37a']],1)}<path d="M0 338 Q100 316 200 332 T400 324 V420 H0Z" fill="url(#kgG)"/>${gift(316,334,26,22,'#e8445a','#ffd45e')}${gift(346,340,20,16,'#5aa0f0','#fff4c2')}${gift(20,346,22,18,'#ffd45e','#e8445a')}<path d="${gar}" fill="none" stroke="#22352b" stroke-width="2"/>${bulbs}</svg>`}
function kmNight(){const st=[[40,50],[120,30],[200,70],[280,40],[350,86],[160,110],[318,130]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.2:1.8}" fill="#fff" class="kmtw" style="--d:${(i*.5%2.4).toFixed(2)}s"/>`).join('');return `<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${st}<circle cx="64" cy="92" r="30" fill="#fff6d6" opacity=".16"/><circle cx="64" cy="92" r="15" fill="#fff6d6"/></svg>`}
function kmSceneHtml(){return''}
let KS=null,kmFrom='home',kmTok=0,kmBusy=0,kmTray=0,kmSv=0,kmSvT=0,kmSayT=0,kmPetT=0,kmDrag=0,kmPl=0,kmGrab=0,kmX=null,kmY=22,kmTouch=0;
try{const v=parseFloat(localStorage.getItem('nos-kmx'));kmX=isFinite(v)?v:null;const y=parseFloat(localStorage.getItem('nos-kmy'));kmY=isFinite(y)?Math.max(22,Math.min(172,y)):22}catch(e){}
/* ranita triste (cuando tiene hambre o está desanimada) */
const KM_SAD="",KM_SADI="";
const KMI=()=>window.KERMAN||null,kmOn=()=>{try{return localStorage.getItem('nos-kmn-off')!='1'}catch(e){return true}};
const kmDay=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
const kmStep=()=>{const n=KM_FRASES.length,g=(a,b)=>b?g(b,a%b):a;let s=7;while(g(s,n)!=1)s++;return s};
const KM_ZH=["今天送你一个青蛙的拥抱，蹦蹦跳跳直接跳进你心里 💚", "听说青蛙会带来好运，可你给我的比好运还要美好 🍀", "{n}，今天是微笑的好日子，我已经先笑啦 🐸", "如果今天很沉重，就靠着我吧。我个子小，但很结实 💪", "你是整个池塘里我最喜欢的人 🪷", "你笑的时候，我也跟着笑。虽然不太看得出来，毕竟我是只青蛙 😊", "就算下雨，有你在，太阳也会出来 ☀️", "今天所有美好的事情，你都值得拥有 👑", "为了逗你笑，我今天愿意跳十下 🐸", "记得多喝水，也要多爱自己一点 💧", "一天里我最喜欢的时刻，就是你来看我的时候 💗", "别忘了，你比自己想的更有能力 ✨", "送你一朵花，不为什么，就是想送 🌼", "{n}，我为你感到特别骄傲。一直都是。", "因为有你，今天的世界变得更可爱了一点 🌎", "累了就深呼吸，我来守着池塘，你好好休息 🌙", "长长的拥抱几乎能治好所有的事。我还欠你一个 🤗", "你是我故事里最精彩的一章 📖", "今天我还是选你，像每一天一样 💚", "谢谢你照顾我。我也会守护你的心 🫶", "呱呱。这是青蛙语里“我喜欢你”的意思 🐸", "一天一天来，一小步一小跳 🌿", "愿今天有一件小小的美好事情发生在你身上 ✨", "你的笑声是我最爱的歌 🎶", "我在睡莲上给你留了一个暖暖的小角落 🪷", "一天结束的时候，总有一块饼干在等你 🍪", "今天一定是美好的一天，我说了算 👑", "就算有什么事情出错了，你也依然很棒。Kerman戴着皇冠为你作证 👑", "就算你在远方，也请记得我的牵挂离你很近 💞", "和你在一起的小小时刻，是我最喜欢的 🌸", "{n}，今天让脑袋歇一歇，把心装满吧 💗", "我真幸运，遇到了世界上最好的陪伴 🍀", "和你在一起的每一天，都是朝着美好跳出的一步 🐸", "我保证永远看你好的一面，而你有很多很多 💚", "今天送你一小朵好能量的水花 💦", "你是我最喜欢的家，而且我还住在一个很漂亮的池塘里呢 🏡", "如果你缺一个笑容，就拿一个我的吧 😊", "有时候一句轻轻的“我喜欢你”，胜过一千次跳跃 💗", "今天想起你，我的心都鼓起来了 🎈", "你是我跳起来开心的最好理由 🐸", "把池塘里所有的喜欢都送给你 🪷💚", "你现在这个样子，我就很喜欢 💞", "今天你身上有光，不只是我的皇冠在闪 ✨", "替我用力抱抱自己吧 🤗", "告诉你一个秘密：我特别喜欢你来看我 🤫💚", "愿你今天的烦恼，轻得像一片睡莲叶子 🍃", "我的超能力就是喜欢你，而且我很擅长 💥", "要是一切变得艰难，别忘了我就在这里，陪你一起跳 🚀", "谢谢你一直在。就这么简单，也这么珍贵 💚", "今天是温柔的一天，是那种会拥抱你的日子 🧸", "有你在，我的皇冠更闪亮 ✨👑", "一块饼干，一个拥抱，再加上你：完美的计划 🍪🤗", "我捧着的每一朵花，都让我想起你 🌼", "我喜欢你，比全世界所有的苍蝇都多。要知道我可是很爱吃它们的 🪰💗", "如果今天过得很漫长，这里有一个属于你的小角落 🌙", "{n}，你是发生在我身上最美好的事情之一 💚", "我最喜欢你给我带好吃的了 🥹", "好好守护你想要快乐的心，那是一份宝藏 🌈", "今天我起床就想要抱抱。你能抱我一下吗？ 🫂", "暴风雨过后，总会有青蛙在歌唱 🌧️🐸"];
const KM_TR={'¡No me queda de eso! 🥺 Vamos a pescar 🎣':'我没有这个了！🥺 我们去钓鱼吧 🎣','Mantenme apretado y llévame donde quieras por mi casita 🏡':'按住我，就可以带我去小家里的任何地方 🏡','¡Voy a pasear con mi ropita! 👕🐸':'我穿着小衣服去散步啦！👕🐸','¡Voy a pasear por mi casita! 🐸':'我要去小家里散步啦！🐸','Listo, me quedo quietito 💚':'好啦，我乖乖待着不动 💚','Arrastra la comida hasta mi boca 😋':'把食物拖到我的嘴边吧 😋','Agárrame y llévame por mi casita 🏡':'抱着我，带我逛逛我的小家吧 🏡','Listo, ya estoy cómodo 💚':'好啦，我现在很舒服 💚','¡Wiii! 😲':'哇——！😲',"Zzz… Kerman duerme y recarga energía 🌙 Despierta a las {h}:00": "Zzz… Kerman在睡觉，正在充电 🌙 早上{h}:00醒来", "¡Amanecí todo sucio! 🥺 ¿Me bañas con jabón? 🧼": "我一早醒来浑身脏兮兮！🥺 你能用肥皂帮我洗澡吗？🧼", "¡Estoy todo sucio! 🥺 ¿Me bañas con jabón? 🧼": "我浑身脏兮兮！🥺 你能用肥皂帮我洗澡吗？🧼", "Kerman duerme 😴 recargando energía": "Kerman在睡觉 😴 正在充电", "Kerman tiene hambre 🥺": "Kerman饿了 🥺", "Kerman quiere mimos 🥺": "Kerman想要抱抱 🥺", "Kerman tiene sueño 🥱 (se duerme a las 10)": "Kerman困了 🥱（晚上10点睡觉）", "Kerman está sucio, ¡necesita un baño! 🫧": "Kerman脏了，需要洗澡！🫧", "Kerman está feliz 💚": "Kerman很开心 💚", "Kerman está tranquilo 🌿": "Kerman很平静 🌿", "Kerman te extraña 🥺": "Kerman想你了 🥺", "¡Estoy lleno! 😋 Más tarde me das algo rico": "我吃饱啦！😋 晚点再给我好吃的吧", "¡Ñam ñam! 🍪 Qué rica galleta": "吧唧吧唧！🍪 这饼干真好吃", "¡Ñam! {e} ¡Qué rico!": "吧唧！{e} 真好吃！", "¡Ya estoy lleno de cariño! 💚 Pero uno más no hace daño": "我已经被宠得满满的了！💚 不过再来一个也无妨", "Qué rico abrazo… 🥹💗": "这个拥抱好舒服…🥹💗", "¡Wiii! ¡Me mareo de tanta alegría! 💫": "哇——！我开心得头都晕啦！💫", "¡Hihi! Me das cosquillas 🐸": "嘻嘻！好痒呀 🐸", "¡Boing! 💚": "嘣！💚", "Qué rico mimo… 💗": "好舒服的抚摸…💗", "¿Me das un mimo más? 🥹": "再摸摸我好吗？🥹", "¡Croac! ✨": "呱！✨", "¡Uy! Qué sorpresa 😲": "哎呀！吓我一跳 😲", "¡Otra vez, otra vez! 🎈": "再来一次，再来一次！🎈", "Me encanta que me mimes así 💞": "我好喜欢你这样宠我 💞", "¡Soy muy cosquilloso! 🤭": "我特别怕痒！🤭", "¡Ay! Me despertaste 🥱 …pero juguemos un ratito 💚": "哎呀！你把我吵醒了 🥱 …不过我们玩一会儿吧 💚", "Estoy sucio 🥺 ¡Pásame el jabón! 🧼": "我脏了 🥺 快把肥皂给我！🧼", "¡Hora del baño! Pásame el jabón 🧼": "洗澡时间到！把肥皂给我 🧼", "¡Qué rico! Sigue frotando 🧼": "好舒服！继续搓 🧼", "¡Ya casi sale el barro! ✨": "泥巴快搓掉啦！✨", "¡Cuánta espuma! 🫧": "好多泡泡！🫧", "Bueno… me enjuago así 🚿": "好吧…我就这样冲一冲 🚿", "¡Ahora a enjuagar! 🚿": "现在来冲水！🚿", "¡Quedé limpiecito! ✨🫧 Gracias": "我干干净净啦！✨🫧 谢谢你", "Me quedó barro 🥺 ¡Frota más!": "我身上还有泥 🥺 再多搓一搓！", "Quedé mejor 🫧 (todavía queda un poco de barro)": "好多了 🫧（还剩一点泥）", "¡Qué rica espuma! 🫧": "泡泡真舒服！🫧", "¡Ya estoy limpiecito! ✨ Pero un chapuzón siempre se disfruta 🫧": "我已经很干净啦！✨ 不过泡个澡总是很享受 🫧", "¡Splash! Qué rica agüita 🫧": "哗啦！水真舒服 🫧", "¡Hora de dormir! 🌙 Zzz…": "该睡觉啦！🌙 Zzz…", "¡Buenos días! ☀️ …pero amanecí todo sucio 🫧 ¡Báñame con jabón! 🧼": "早上好！☀️ …可是我一早醒来浑身脏兮兮 🫧 快用肥皂给我洗澡！🧼", "¡Buenos días! ☀️ Dormí rico y recargué energía 💚": "早上好！☀️ 我睡得很香，电充满啦 💚"};
Object.assign(KM_TR,{"¡Mi comida favorita es: {x}! 💗":"我最爱吃的是：{x}！💗","¡¡Es mi comida FAVORITA!! 😍🍪 ¡Gracias!":"这是我最爱吃的！！😍🍪 谢谢你！","¡¡Es mi comida FAVORITA!! 😍 {e} ¡Gracias!":"这是我最爱吃的！！😍 {e} 谢谢你！"});
const KM_TRU={"¡No me queda de eso! 🥺 Vamos a pescar 🎣":"У меня такого нет! 🥺 Пойдём на рыбалку 🎣","Mantenme apretado y llévame donde quieras por mi casita 🏡":"Удерживай меня и неси куда хочешь по моему домику 🏡","¡Voy a pasear con mi ropita! 👕🐸":"Иду гулять в своей одёжке! 👕🐸","¡Voy a pasear por mi casita! 🐸":"Иду гулять по своему домику! 🐸","Listo, me quedo quietito 💚":"Всё, я стою тихонько 💚","Arrastra la comida hasta mi boca 😋":"Перетащи еду к моему рту 😋","Agárrame y llévame por mi casita 🏡":"Возьми меня и неси по моему домику 🏡","Listo, ya estoy cómodo 💚":"Всё, мне уже удобно 💚","¡Wiii! 😲":"Уиии! 😲","Zzz… Kerman duerme y recarga energía 🌙 Despierta a las {h}:00":"Zzz… Kerman спит и набирается сил 🌙 Проснётся в {h}:00","¡Amanecí todo sucio! 🥺 ¿Me bañas con jabón? 🧼":"Я проснулся весь грязный! 🥺 Искупаешь меня с мылом? 🧼","¡Estoy todo sucio! 🥺 ¿Me bañas con jabón? 🧼":"Я весь грязный! 🥺 Искупаешь меня с мылом? 🧼","Kerman duerme 😴 recargando energía":"Kerman спит 😴 набирается сил","Kerman tiene hambre 🥺":"Kerman проголодался 🥺","Kerman quiere mimos 🥺":"Kerman хочет ласки 🥺","Kerman tiene sueño 🥱 (se duerme a las 10)":"Kerman хочет спать 🥱 (засыпает в 10 вечера)","Kerman está sucio, ¡necesita un baño! 🫧":"Kerman грязный, ему нужна ванна! 🫧","Kerman está feliz 💚":"Kerman счастлив 💚","Kerman está tranquilo 🌿":"Kerman спокоен 🌿","Kerman te extraña 🥺":"Kerman по тебе скучает 🥺","¡Estoy lleno! 😋 Más tarde me das algo rico":"Я сыт! 😋 Попозже дашь мне что-нибудь вкусненькое","¡Ñam ñam! 🍪 Qué rica galleta":"Ням-ням! 🍪 Какое вкусное печенье","¡Ñam! {e} ¡Qué rico!":"Ням! {e} Как вкусно!","¡Ya estoy lleno de cariño! 💚 Pero uno más no hace daño":"Я уже весь в ласке! 💚 Но ещё одна не повредит","Qué rico abrazo… 🥹💗":"Какие приятные объятия… 🥹💗","¡Wiii! ¡Me mareo de tanta alegría! 💫":"Уиии! У меня голова кружится от радости! 💫","¡Hihi! Me das cosquillas 🐸":"Хи-хи! Мне щекотно 🐸","¡Boing! 💚":"Боинг! 💚","Qué rico mimo… 💗":"Как приятно, когда гладят… 💗","¿Me das un mimo más? 🥹":"Погладишь меня ещё? 🥹","¡Croac! ✨":"Ква! ✨","¡Uy! Qué sorpresa 😲":"Ой! Какой сюрприз 😲","¡Otra vez, otra vez! 🎈":"Ещё раз, ещё раз! 🎈","Me encanta que me mimes así 💞":"Обожаю, когда ты меня так ласкаешь 💞","¡Soy muy cosquilloso! 🤭":"Я ужасно боюсь щекотки! 🤭","¡Ay! Me despertaste 🥱 …pero juguemos un ratito 💚":"Ой! Ты меня разбудил 🥱 …но давай немножко поиграем 💚","Estoy sucio 🥺 ¡Pásame el jabón! 🧼":"Я грязный 🥺 Дай мне мыло! 🧼","¡Hora del baño! Pásame el jabón 🧼":"Время купаться! Дай мне мыло 🧼","¡Qué rico! Sigue frotando 🧼":"Как приятно! Три ещё 🧼","¡Ya casi sale el barro! ✨":"Грязь почти сошла! ✨","¡Cuánta espuma! 🫧":"Сколько пены! 🫧","Bueno… me enjuago así 🚿":"Ну ладно… ополоснусь так 🚿","¡Ahora a enjuagar! 🚿":"Теперь полоскаться! 🚿","¡Quedé limpiecito! ✨🫧 Gracias":"Я чистенький! ✨🫧 Спасибо","Me quedó barro 🥺 ¡Frota más!":"На мне осталась грязь 🥺 Три сильнее!","Quedé mejor 🫧 (todavía queda un poco de barro)":"Стало лучше 🫧 (немного грязи ещё осталось)","¡Qué rica espuma! 🫧":"Какая приятная пена! 🫧","¡Ya estoy limpiecito! ✨ Pero un chapuzón siempre se disfruta 🫧":"Я уже чистенький! ✨ Но поплескаться всегда приятно 🫧","¡Splash! Qué rica agüita 🫧":"Плюх! Какая приятная водичка 🫧","¡Hora de dormir! 🌙 Zzz…":"Пора спать! 🌙 Zzz…","¡Buenos días! ☀️ …pero amanecí todo sucio 🫧 ¡Báñame con jabón! 🧼":"Доброе утро! ☀️ …но я проснулся весь грязный 🫧 Искупай меня с мылом! 🧼","¡Buenos días! ☀️ Dormí rico y recargué energía 💚":"Доброе утро! ☀️ Я сладко поспал и набрался сил 💚","¡Mi comida favorita es: {x}! 💗":"Моя любимая еда: {x}! 💗","¡¡Es mi comida FAVORITA!! 😍🍪 ¡Gracias!":"Это моя ЛЮБИМАЯ еда!! 😍🍪 Спасибо!","¡¡Es mi comida FAVORITA!! 😍 {e} ¡Gracias!":"Это моя ЛЮБИМАЯ еда!! 😍 {e} Спасибо!"};
const KM_RU=["Сегодня посылаю тебе лягушачье объятие — такое, что прыгает прямо в сердце 💚", "Говорят, лягушки приносят удачу, но ты приносишь мне вещи получше 🍀", "{n}, сегодня хороший день для улыбки. Я уже начал 🐸", "Если день тяжёлый — обопрись на меня. Я маленький, но крепкий 💪", "Ты мой любимый человек на всём пруду 🪷", "Когда ты улыбаешься, я тоже улыбаюсь. Хоть и не очень заметно — я же лягушка 😊", "Даже если дождь, с тобой всегда выходит солнце ☀️", "Ты заслуживаешь всего прекрасного, что случится сегодня 👑", "Сегодня я бы прыгнул десять раз, лишь бы на твоём лице появилась улыбка 🐸", "Не забывай пить водичку и любить себя чуточку больше 💧", "Моя любимая часть дня — когда ты приходишь ко мне 💗", "Не забывай: ты можешь больше, чем думаешь ✨", "Цветочек тебе — просто так 🌼", "{n}, я очень тобой горжусь. Всегда.", "Сегодня мир стал чуточку лучше, потому что ты есть 🌎", "Если силы закончились, глубоко вдохни: я постерегу пруд, пока ты отдыхаешь 🌙", "Долгие объятия лечат почти всё. Я тебе должен одно 🤗", "Ты — лучшая глава в моей истории 📖", "Сегодня я выбираю тебя снова, как и каждый день 💚", "Спасибо, что заботишься обо мне. Я берегу твоё сердце 🫶", "Ква. На лягушачьем это значит «люблю тебя» 🐸", "День за днём, прыжок за прыжком 🌿", "Пусть сегодня с тобой случится что-нибудь маленькое и хорошее ✨", "Твой смех — моя любимая песня 🎶", "Я приберёг для тебя тёплый уголок на моей кувшинке 🪷", "В конце дня тебя всегда ждёт печенька 🍪", "Сегодня будет хороший день — я так решил, и точка 👑", "Если что-то пойдёт не так, ты всё равно удивительный человек. Подписано: Kerman, с короной и всем таким 👑", "Когда ты далеко, помни, как близко моя любовь 💞", "Маленькие моменты с тобой — мои любимые 🌸", "{n}, сегодня пора дать голове немного отдохнуть, а сердцу — наполниться 💗", "Как же мне повезло: мне досталась лучшая компания на свете 🍀", "Каждый день с тобой — прыжок к чему-то прекрасному 🐸", "Обещаю всегда видеть твою хорошую сторону, а их у тебя очень много 💚", "Сегодня посылаю тебе капельку хорошей энергии 💦", "Ты — мой любимый дом, а я, между прочим, живу в очень красивом пруду 🏡", "Если тебе не хватает улыбки, возьми одну из моих 😊", "Иногда тихое «люблю» дороже тысячи прыжков 💗", "Сегодня я вспомнил о тебе, и сердце раздулось, как шарик 🎈", "Ты — моя любимая причина прыгать от радости 🐸", "Тебе — вся любовь нашего пруда 🪷💚", "Ты мне нравишься именно таким, какой ты есть 💞", "Сегодня в тебе что-то сияет, и это не только моя корона ✨", "Обними себя покрепче от меня 🤗", "У меня есть секрет: я обожаю, когда ты приходишь в гости 🤫💚", "Пусть сегодняшние заботы будут лёгкими, как лист кувшинки 🍃", "Моя суперсила — любить тебя, и у меня отлично получается 💥", "Когда станет трудно, помни: я рядом, чтобы прыгать вместе с тобой 🚀", "Спасибо, что ты есть. Так просто и так много 💚", "Сегодня тебе достанется мягкий день, из тех, что обнимают 🧸", "С тобой моя корона сияет ярче ✨👑", "Печенька, объятие и ты — идеальный план 🍪🤗", "Каждый цветок в моих лапках напоминает мне о тебе 🌼", "Я люблю тебя больше, чем всех мух на свете. А я ведь их обожаю 🪰💗", "Если день был долгим, вот тебе уголок, чтобы отдохнуть 🌙", "{n}, ты — одно из лучших, что со мной случалось 💚", "Обожаю, когда ты приносишь мне вкусняшки 🥹", "Береги своё желание быть счастливым — это сокровище 🌈", "Я сегодня проснулся с желанием обнимашек. Обнимешь? 🫂", "После бури всегда приходят поющие лягушки 🌧️🐸"];
const KM_FN={zh:{"galleta": "饼干", "fresa": "草莓", "sandia": "西瓜", "mosca": "苍蝇", "pececito": "小鱼", "camaron": "虾", "pezglobo": "河豚", "pulpo": "章鱼", "pezdorado": "金鱼", "tiburon": "鲨鱼", "ballena": "小鲸鱼"},ru:{"galleta": "печенье", "fresa": "клубника", "sandia": "арбуз", "mosca": "муха", "pececito": "рыбка", "camaron": "креветка", "pezglobo": "рыба-шар", "pulpo": "осьминог", "pezdorado": "золотая рыбка", "tiburon": "акула", "ballena": "китёнок"}};
const kmLang=()=>{try{const l=localStorage.getItem('nos-kmn-lang');return l=='zh'||l=='ru'?l:'es'}catch(e){return'es'}};
const kmT=t=>{const L=kmLang();return L=='zh'&&KM_TR[t]?KM_TR[t]:L=='ru'&&KM_TRU[t]?KM_TRU[t]:t};
/* voz: el celular lee la frase en chino (speechSynthesis); se puede apagar en Configuración */
const kmVozOn=()=>{try{return localStorage.getItem('nos-kmn-voz')!='0'}catch(e){return true}};
let kmVozAv=0;
function kmSpeak(t,force){
 if(!force&&(kmLang()=='es'||!kmVozOn()))return;
 const ss=window.speechSynthesis;if(!ss||typeof SpeechSynthesisUtterance=='undefined'){if(!kmVozAv){kmVozAv=1;toast('Este navegador no puede leer en voz alta')}return}
 const clean=String(t||'').replace(/[\u{1F000}-\u{1FFFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu,'').replace(/Zzz…?/gi,'').replace(/\s+/g,' ').trim();
 if(!clean)return;
 try{
  const ru=kmLang()=='ru',vs=ss.getVoices?ss.getVoices():[],v=ru?vs.find(x=>/^ru/i.test(x.lang)):(vs.find(x=>/^zh[-_]?(CN|Hans)/i.test(x.lang))||vs.find(x=>/^zh/i.test(x.lang))),u=new SpeechSynthesisUtterance(clean);
  u.lang=v?v.lang:(ru?'ru-RU':'zh-CN');if(v)u.voice=v;u.rate=.88;u.pitch=1.15;
  if(!v&&!kmVozAv&&vs.length){kmVozAv=1;toast('Tu celular no tiene voz en '+(ru?'ruso':'chino')+' instalada; búscala en los ajustes de voz del sistema')}
  ss.cancel();ss.speak(u)
 }catch(e){}}
const kmFraseDe=d=>({zh:KM_ZH,ru:KM_RU}[kmLang()]||KM_FRASES)[(d*kmStep())%KM_FRASES.length].replace(/\{n\}/g,me?pname(me):({zh:'你',ru:'ты'}[kmLang()]||'tú'));
const kmFrase=()=>kmFraseDe(kmDay());
const kmRaw=()=>{let s=null;try{s=(me&&prof(me).kerman)||JSON.parse(localStorage.getItem('nos-kerman-'+(me||'x'))||'null')}catch(e){}return s&&typeof s=='object'?s:null};
const kmNew=()=>{const s=kmRaw();return !s||s.p!=today()};
function kmLoad(){const r=kmRaw()||{},n=(v,d)=>v!==undefined&&v!==null&&isFinite(+v)?+v:d;const s={h:n(r.h,70),c:n(r.c,60),s:n(r.s,80),d:n(r.d,80),t:+r.t||Date.now(),p:r.p||'',w:n(r.w,0),fv:r.fv||''};kmWake=s.w;kmAdvance(s,s.t,Date.now());s.t=Date.now();return s}
function kmSaveNow(){if(!KS||!kmSv)return;kmSv=0;clearTimeout(kmSvT);kmAdvance(KS,KS.t,Date.now());KS.t=Date.now();
 const o={h:Math.round(KS.h*10)/10,c:Math.round(KS.c*10)/10,s:Math.round(KS.s*10)/10,d:Math.round(KS.d*10)/10,t:KS.t,p:KS.p||'',w:KS.w||0,fv:KS.fv||''};
 try{localStorage.setItem('nos-kerman-'+(me||'x'),JSON.stringify(o))}catch(e){}
 if(me){if(D){try{D.doc('profiles/'+me).set({kerman:o},{merge:true}).catch(()=>{})}catch(e){}}else locP(me,{kerman:o})}}
const KFAV=['galleta','fresa','sandia','mosca','pececito','camaron','pezglobo']; // la comida favorita de Kerman sale de esta lista (se elige sola y se guarda)
const kmFav=()=>{if(!KS)return'';if(!KFOOD[KS.fv]){KS.fv=KFAV[Math.floor(Math.random()*KFAV.length)];kmSoon()}return KS.fv};
const kmFavName=()=>{const id=kmFav(),L=kmLang();return(L!='es'&&KM_FN[L]&&KM_FN[L][id])||((KFOOD[id]||{n:'Galleta'}).n.toLowerCase())};
const kmSoon=()=>{kmSv=1;clearTimeout(kmSvT);kmSvT=setTimeout(kmSaveNow,1200)};
const kmAni=()=>(KS.h+KS.c+KS.s+KS.d)/4;
const kmMood=()=>kmT(kmMood0());const kmMood0=()=>{if(kmSleeping())return'Kerman duerme 😴 recargando energía';const a=kmAni();return KS.h<25?'Kerman tiene hambre 🥺':KS.c<25?'Kerman quiere mimos 🥺':KS.s<25?'Kerman tiene sueño 🥱 (se duerme a las 10)':KS.d<25?'Kerman está sucio, ¡necesita un baño! 🫧':a>=80?'Kerman está feliz 💚':a>=50?'Kerman está tranquilo 🌿':'Kerman te extraña 🥺'};
function kmUpd(){if(!KS)return;const w=(id,v)=>{const e=document.getElementById(id);if(!e)return;e.style.width=Math.round(v)+'%';if(e.parentNode)e.parentNode.classList.toggle('low',v<25);const p=document.getElementById(id+'v');if(p)p.textContent=Math.round(v)+'%'};w('kmH',KS.h);w('kmC',KS.c);w('kmS',KS.s);w('kmD',KS.d);w('kmA',kmAni());const m=document.getElementById('kmM');if(m)m.textContent=kmMood()}
function kmAdd(k,n){if(!KS)return;KS[k]=Math.max(0,Math.min(100,KS[k]+n));kmUpd();kmSoon()}
const KM_FRM=['idle','happy','excited','happy','excited','happy','excited','happy','excited']; // cuadros 1-8 antiguos (galleta/mimos) -> alternan feliz/emocionado
const KM_WK={walkFL:'frenteIzq',walkFR:'frenteDer',sideL:'ladoIzq',sideR:'ladoDer',stepL:'pasoIzq',stepR:'pasoDer',back:'espalda'}; // cuadros para caminar (sin ropa): ver kerman.js
const kmSrcOf=(K,k)=>{if(/^\d+$/.test(String(k)))k=KM_FRM[+k]||'idle';
 if(KM_WK[k])return(K.walk&&K.walk[KM_WK[k]])||K.f[0];
 const id=rpOn()||accOn(),R=K.ropa; // con ropa o accesorio: cuadros sin flor
 if(id&&R)return R[k]||(k=='dirty'?R.sad:0)||R.idle||R.happy;
 return k=='idle'?K.f[0]:k=='happy'?K.happy:k=='sad'?K.sad:k=='sleep'?K.sleep:k=='dirty'?(K.dirty||K.f[0]):k=='excited'?K.excited:k=='angry'?K.angry:k=='surprised'?(K.surprised||K.happy):K.f[0]};
function kmImg(k){const K=KMI(),e=document.getElementById('kmImg');if(!e||!K||e.tagName!='IMG')return;const s=kmSrcOf(K,k);e.dataset.k=k;if(e.getAttribute('src')!=s)e.src=s}
const kmRestNow=()=>kmImg(kmRestKey()),kmSleep=ms=>new Promise(r=>setTimeout(r,ms));
async function kmSeq(seq,tok){for(const[k,ms]of seq){if(tok!=kmTok)return false;kmImg(k);await kmSleep(ms)}return tok==kmTok}
function kmSay(t,ms=3200){const b=document.getElementById('kmBubT');if(!b)return;t=kmT(t);b.textContent=t;kmSpeak(t);clearTimeout(kmSayT);if(ms)kmSayT=setTimeout(()=>{const x=document.getElementById('kmBubT');if(x)x.textContent=kmTxt()},ms)}
function kmHeart(x,y,e){const f=document.getElementById('kmFx');if(!f)return;const o=document.createElement('span');o.className='kmh';o.textContent=e||['💚','💗','💖'][Math.floor(Math.random()*3)];o.style.left=x+'px';o.style.top=y+'px';o.style.setProperty('--dx',(Math.random()*60-30)+'px');f.appendChild(o);setTimeout(()=>o.remove(),1300)}
function kmHearts(n){const st=document.getElementById('kmStage'),im=document.getElementById('kmImg');if(!st||!im)return;const a=st.getBoundingClientRect(),b=im.getBoundingClientRect();for(let i=0;i<n;i++)setTimeout(()=>kmHeart(b.left-a.left+b.width*(.2+Math.random()*.6),b.top-a.top+b.height*(.1+Math.random()*.3)),i*140)}
function kmFx(c){const f=document.getElementById('kmFrog');if(!f)return;f.classList.remove(c);void f.offsetWidth;f.classList.add(c);setTimeout(()=>f.classList.remove(c),700)}
const kmJump=()=>kmFx('jump'),kmShake=()=>kmFx('shake');
function kmFly(e,id){const st=document.getElementById('kmStage'),im=document.getElementById('kmImg');if(!st||!im||!st.animate)return;const a=st.getBoundingClientRect(),b=im.getBoundingClientRect(),o=document.createElement('span');o.className='kmfd';if(id&&KI[id])o.innerHTML='<i class="kmi">'+KI[id]+'</i>';else if(id&&FIC[id])o.innerHTML='<i class="kmi"><span class="kme">'+FIC[id]+'</span></i>';else o.textContent=e;
 const sx=a.width/2-19,sy=a.height-30,ex=b.left-a.left+b.width/2-19,ey=b.top-a.top+b.height*.4;st.querySelector('#kmFx').appendChild(o);
 o.animate([{transform:`translate(${sx}px,${sy}px) scale(1.3)`,opacity:1},{transform:`translate(${ex}px,${ey}px) scale(.55)`,opacity:.95,offset:.85},{transform:`translate(${ex}px,${ey}px) scale(.2)`,opacity:0}],{duration:650,easing:'ease-in'}).onfinish=()=>o.remove();setTimeout(()=>o.remove(),900)}
async function kmFeed(id,direct){const f=KFOOD[id];if(!f||!KS||kmBusy||kmZzz())return;const fav=kmFav()==id;kmTray=0;kmTrayUpd();
 if(KS.h>=96){kmShake();kmSay('¡Estoy lleno! 😋 Más tarde me das algo rico',3500);return}
 if(larderN(id)<1){kmSay('¡No me queda de eso! 🥺 Vamos a pescar 🎣',4000);kmFoodRe();return}
 larderAdd(id,-1);kmFoodRe();
 kmBusy=1;const tok=++kmTok;
 if(id=='galleta'&&KMI()){
  if(direct){kmImg('surprised');await kmSleep(380)}if(!await kmSeq([[1,350],[2,350],[3,350],[3,350]],tok)){kmBusy=0;return}
  kmAdd('h',fav?Math.round(f.g*1.5):f.g);kmAdd('c',fav?f.c+6:f.c);kmAdd('d',-(f.m||3));kmSay(fav?'¡¡Es mi comida FAVORITA!! 😍🍪 ¡Gracias!':'¡Ñam ñam! 🍪 Qué rica galleta',4000);kmHearts(fav?7:3);sfx(fav?'win':'eat');vib(fav?[25,40,25,40,60]:[20,40,20]);
  await kmSeq([[4,350],[5,350],[6,350],[7,350],[8,350]],tok)
 }else{
  if(direct){kmImg('surprised');await kmSleep(380)}else{kmFly(f.e,id);await kmSleep(650)}if(tok!=kmTok){kmBusy=0;return}
  kmImg('happy');const im=document.getElementById('kmImg');if(im)im.classList.add('chew');
  kmAdd('h',fav?Math.round(f.g*1.5):f.g);kmAdd('c',fav?f.c+6:f.c);kmAdd('d',-(f.m||3));kmSay(fav?kmT('¡¡Es mi comida FAVORITA!! 😍 {e} ¡Gracias!').replace('{e}',f.e):kmT('¡Ñam! {e} ¡Qué rico!').replace('{e}',f.e),4000);kmHearts(fav?7:2);sfx(fav?'win':'eat');vib(fav?[25,40,25,40,60]:[20,40,20]);
  await kmSleep(1300);if(im)im.classList.remove('chew');
  await kmSeq([[6,350],[7,350],[8,350]],tok)}
 if(tok==kmTok)kmRestNow();kmBusy=0}
/* ---- Dar de comer arrastrando: agarra la comida y llévala a su boca ----
   Mientras más cerca de la boca: cara de sorprendido (:O), le sale baba y le brillan los ojos. Al soltarla en su boca, se la come. (Tocarla sin arrastrar también funciona.) */
const kmMouth=()=>{const im=document.getElementById('kmImg');if(!im)return null;const b=im.getBoundingClientRect();return{x:b.left+b.width/2,y:b.top+b.height*.35,w:b.width,l:b.left,t:b.top,h:b.height}};
let kmChase=null,kmFdNear=0;
function kmFdFx(prox,m,fav){const st=document.getElementById('kmStage'),fx=document.getElementById('kmFx');if(!st||!fx)return;let o=document.getElementById('kmFdFx');
 if(prox<.45){if(o)o.remove();return}
 const a=st.getBoundingClientRect();
 if(!o){o=document.createElement('div');o.id='kmFdFx';o.innerHTML='<i class="kmdr"></i><i class="kmsh"></i><i class="kmsh"></i>';fx.appendChild(o)}
 o.classList.toggle('fav',!!fav);
 let p=Math.min(1,(prox-.45)/.55);if(fav)p=Math.min(1,p*1.25+.12);o.style.setProperty('--p',p.toFixed(2));
 const c=o.children,w=m.w;
 c[0].style.left=(m.x-a.left)+'px';c[0].style.top=(m.y-a.top+w*.03)+'px';
 c[1].style.left=(m.l-a.left+w*.29)+'px';c[1].style.top=(m.t-a.top+m.h*.30)+'px';
 c[2].style.left=(m.l-a.left+w*.71)+'px';c[2].style.top=(m.t-a.top+m.h*.30)+'px'}
function kmDropEl(id,x,y){const fx=document.getElementById('kmFx');if(!fx)return null;const o=document.createElement('span');o.className='kmfd kmdropf';o.id='kmDrop';
 if(KI[id])o.innerHTML='<i class="kmi">'+KI[id]+'</i>';else if(FIC[id])o.innerHTML='<i class="kmi"><span class="kme">'+FIC[id]+'</span></i>';else o.textContent=(KFOOD[id]||{}).e||'🍪';
 o.style.left=(x-19)+'px';o.style.top=(y-19)+'px';fx.appendChild(o);return o}
function kmChaseClear(){kmChase=null;const e=document.getElementById('kmDrop');if(e)e.remove()}
function kmChaseEat(){const id=kmChase&&kmChase.drop;kmChaseClear();if(id)kmFeed(id,1).then(()=>{if(!kmBusy)kmRestNow()})}
function kmFdEnd(e,cancel){const S=kmFdS;if(!S||(e&&e.pointerId!=S.pid))return;kmFdS=null;if(!S.drag)return;
 kmFDflag=1;setTimeout(()=>{kmFDflag=0},60);kmFD=0;kmFdNear=0;
 const o=document.getElementById('kmFdFx');if(o)o.remove();S.b.classList.remove('kmpick');
 if(kmWk)kmWk.u=performance.now()+3500;
 const st=document.getElementById('kmStage'),a=st&&st.getBoundingClientRect();
 if(!cancel&&(S.prox||0)>=.55){if(S.el)S.el.remove();kmChaseClear();kmFeed(S.id,1).then(()=>{if(!kmBusy)kmRestNow()})}
 else if(!cancel&&kmChase&&S.inStage&&a&&!kmBusy&&kmWOk(1)){ // la suelta en su casita: Kerman camina hasta la comida y se la come
  if(S.el)S.el.remove();kmChase.drop=S.id;kmChase.t=Date.now();kmChase.el=kmDropEl(S.id,S.cx-a.left,S.cy-a.top);sfx('pop')}
 else{if(S.el){S.el.classList.add('back');const c=S.el;setTimeout(()=>c.remove(),240)}kmChaseClear();if(!kmBusy)kmRestNow()}}
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.kmfood button[data-a^="zkf:"]');if(!b||e.button>0)return;if(kmChase&&kmChase.drop)kmChaseClear();kmFdS={b,id:b.dataset.a.slice(4),x:e.clientX,y:e.clientY,drag:0,pid:e.pointerId,el:null,near:0,prox:0,inStage:0,cx:0,cy:0}},true);
document.addEventListener('pointermove',e=>{const S=kmFdS;if(!S||e.pointerId!=S.pid)return;
 if(!S.drag){if(Math.hypot(e.clientX-S.x,e.clientY-S.y)<10)return;
  if(!KS||kmBusy||kmSleeping()){kmFdS=null;return}
  S.drag=1;kmFD=1;try{S.b.setPointerCapture(e.pointerId)}catch(x){}
  const c=document.createElement('div');c.className='kmdrag';const ic=S.b.querySelector('.kmi');c.innerHTML=ic?ic.outerHTML:'';document.body.appendChild(c);S.el=c;S.b.classList.add('kmpick')}
 const off=e.pointerType=='touch'?-46:-6;
 const m=kmMouth();if(!m)return;
 S.cx=e.clientX;S.cy=e.clientY+off;
 const d=Math.hypot(e.clientX-m.x,S.cy-m.y),prox=Math.max(0,Math.min(1,1-d/(m.w*.75)));S.prox=prox;
 S.el.style.transform=`translate(${e.clientX}px,${S.cy}px) translate(-50%,-50%) scale(${(1.15-prox*.65).toFixed(2)})`;S.el.style.opacity=(1-prox*.4).toFixed(2); // al acercarse se achica para no taparle la carita
 const near=prox>.3;if(near!=S.near){S.near=near;kmFdNear=near;kmImg(near?'surprised':kmRestKey())}
 if(prox>.55&&!S.hit){S.hit=1;vib(12)}else if(prox<.5)S.hit=0;
 kmFdFx(prox,m,kmFav()==S.id);
 // si la comida anda por su casita, Kerman camina hacia ella (si está paseando y sin ropa)
 const st=document.getElementById('kmStage'),a=st&&st.getBoundingClientRect(),fg=document.getElementById('kmFrog');
 S.inStage=!!(a&&e.clientX>=a.left&&e.clientX<=a.right&&S.cy>=a.top&&S.cy<=a.bottom);
 if(S.inStage&&prox<.55&&fg&&kmWOk(1)){const fh0=fg.offsetHeight||fg.offsetWidth*.92;kmChase={x:e.clientX-a.left,y:(a.bottom-S.cy)-fh0*(+kmWs(kmY))*.65,drop:0}}
 else if(!kmChase||!kmChase.drop)kmChase=null},true);
document.addEventListener('pointerup',e=>kmFdEnd(e,0),true);document.addEventListener('pointercancel',e=>kmFdEnd(e,1),true);
document.addEventListener('click',e=>{if(kmFDflag){e.stopImmediatePropagation();e.preventDefault()}},true);
async function kmHug(){if(!KS||kmBusy||kmZzz())return;kmBusy=1;const tok=++kmTok;
 if(KS.c>=98)kmSay('¡Ya estoy lleno de cariño! 💚 Pero uno más no hace daño',4000);else{kmAdd('c',10);kmSay('Qué rico abrazo… 🥹💗',3500)}
 if(await kmSeq([['happy',260],[6,300]],tok)){kmHearts(5);await kmSeq([[7,380],[8,520],[7,320],[8,520]],tok)}
 if(tok==kmTok)kmRestNow();kmBusy=0}
const kmTapMsg=()=>['¡Hihi! Me das cosquillas 🐸','¡Boing! 💚','Qué rico mimo… 💗','¿Me das un mimo más? 🥹','¡Croac! ✨','¡Uy! Qué sorpresa 😲','¡Otra vez, otra vez! 🎈','Me encanta que me mimes así 💞','¡Soy muy cosquilloso! 🤭'][Math.floor(Math.random()*9)];
function kmTrayUpd(){const e=document.getElementById('kmFood');if(e){e.innerHTML=kmFoodHtml();e.classList.toggle('on',!!kmTray)}const b=document.querySelector('[data-a="zkeat:"]');if(b)b.classList.toggle('on',!!kmTray)}
function kmRip(x,y){const f=document.getElementById('kmFx');if(!f)return;const o=document.createElement('span');o.className='kmrip';o.style.left=x+'px';o.style.top=y+'px';f.appendChild(o);setTimeout(()=>o.remove(),700)}
function kmSparks(n){const st=document.getElementById('kmStage'),im=document.getElementById('kmImg'),f=document.getElementById('kmFx');if(!st||!im||!f)return;const a=st.getBoundingClientRect(),b=im.getBoundingClientRect(),cx=b.left-a.left+b.width/2,cy=b.top-a.top+b.height*.45;
 for(let i=0;i<n;i++){const o=document.createElement('span'),g=Math.random()*Math.PI*2,r=b.width*(.28+Math.random()*.2);o.className='kmsp';o.style.left=(cx+Math.cos(g)*r*.6)+'px';o.style.top=(cy+Math.sin(g)*r*.5)+'px';o.style.setProperty('--dx',(Math.cos(g)*34)+'px');o.style.setProperty('--dy',(Math.sin(g)*34-18)+'px');o.style.animationDelay=(i*50)+'ms';f.appendChild(o);setTimeout(()=>o.remove(),1100)}}
let kmTaps=[];
function kmBoing(){const fg=document.getElementById('kmFrog');if(!fg)return;const now=Date.now();kmTaps=kmTaps.filter(t=>now-t<1300);kmTaps.push(now);
 fg.style.setProperty('--r',(Math.random()<.5?-1:1)*(3+Math.random()*4)+'deg');
 if(kmTaps.length>=4){kmTaps=[];kmFx2('spin',950);kmAdd('c',4);kmHearts(6);kmSparks(8);kmSay('¡Wiii! ¡Me mareo de tanta alegría! 💫',3200)}
 else{sfx('pop');vib(10);if(Math.random()<.3)kmImg('surprised');kmFx2('boing',800);kmAdd('c',2);kmHearts(2);kmSparks(4);kmSay(kmTapMsg(),2800)}}
function kmFx2(c,ms){const f=document.getElementById('kmFrog');if(!f)return;f.classList.remove('boing','spin','land');void f.offsetWidth;f.classList.add(c);setTimeout(()=>f.classList.remove(c),ms)}
function kmGrabT(){if(kmZzz())return;kmGrab=kmGrab?0:1;const f=document.getElementById('kmFrog'),b=document.getElementById('kmGrBtn');if(f)f.classList.toggle('grab',!!kmGrab);if(b)b.classList.toggle('on',!!kmGrab);kmSay(kmGrab?'Agárrame y llévame por mi casita 🏡':'Listo, ya estoy cómodo 💚',2800)}
function kmBind(){const st=document.getElementById('kmStage');if(!st||st.dataset.b)return;st.dataset.b=1;
 const fg=document.getElementById('kmFrog');let down=0,lx=0,ly=0,dist=0,t0=0,last=0,gb=0,sx=0,sy=0,cx0=0,b0=0,fw=0,fh=0,W=0,H=0,first=1;
 const rel=e=>{const a=st.getBoundingClientRect();return[e.clientX-a.left,e.clientY-a.top]};
 let lp=0; // al mantenerlo apretado un momento, Kerman se deja llevar (cara de sorprendido)
 const beginGrab=(ex,ey)=>{gb=1;const a=st.getBoundingClientRect(),r=fg.getBoundingClientRect();W=a.width;H=a.height;fw=r.width;fh=r.height;sx=ex;sy=ey;cx0=r.left+r.width/2-a.left;b0=a.bottom-r.bottom;fg.classList.remove('press');fg.classList.add('lift');kmImg('surprised');sfx('wow');vib(14);if(first){first=0;kmSay('¡Wiii! 😲',1800)}};
 fg.addEventListener('pointerdown',e=>{if(kmBusy)return;if(kmSleeping()){kmWakeUp();return}down=1;lx=e.clientX;ly=e.clientY;dist=0;t0=Date.now();clearTimeout(kmPetT);kmTok++;try{fg.setPointerCapture(e.pointerId)}catch(x){}
  kmWalkStop();kmTouch=1;
  gb=0;fg.classList.add('press');kmImg('happy');const[x,y]=rel(e);kmRip(x,y);clearTimeout(lp);lp=setTimeout(()=>{if(down&&!gb&&dist<14)beginGrab(lx,ly)},380)});
 fg.addEventListener('pointermove',e=>{if(!down)return;
  if(gb){const bb=Math.max(22,Math.min(kmYMax(H,fg.offsetHeight||fg.offsetWidth*.92),b0-(e.clientY-sy))),ws=+kmWs(bb),fwv=(fg.offsetWidth||fw)*ws,cx=Math.max(fwv/2+6,Math.min(W-fwv/2-6,cx0+e.clientX-sx));st.style.setProperty('--fx',cx+'px');st.style.setProperty('--fy',bb+'px');st.style.setProperty('--gy',bb+'px');st.style.setProperty('--ws',ws);return}
  dist+=Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;if(dist>14)clearTimeout(lp);
  if(dist>=40){dist=0;const n=Date.now();if(n-last>200){last=n;kmAdd('c',1.2);const a=st.getBoundingClientRect();kmHeart(e.clientX-a.left,e.clientY-a.top)}}});
 const up=()=>{if(!down)return;down=0;clearTimeout(lp);kmTouch=0;
  if(gb){gb=0;fg.classList.remove('lift');const a=st.getBoundingClientRect(),r=fg.getBoundingClientRect(),b=a.bottom-r.bottom,cx=r.left+r.width/2-a.left;
   const pct=Math.max(0,Math.min(100,cx/a.width*100));st.style.setProperty('--fx',pct.toFixed(2)+'%');kmX=pct;kmY=Math.max(22,Math.round(b));try{localStorage.setItem('nos-kmx',pct.toFixed(2));localStorage.setItem('nos-kmy',String(kmY))}catch(x){}
   if(kmWk){kmWk.x=null;kmWk.y=kmY;kmWk.u=performance.now()+3500}
   kmFx2('land',520);sfx('pop');kmSay(kmTapMsg(),2600);kmAdd('c',1);kmHeart(cx,a.height-b-r.height*.6);
   clearTimeout(kmPetT);kmPetT=setTimeout(()=>{if(!kmBusy)kmRestNow()},900);return}
  fg.classList.remove('press');const quick=Date.now()-t0<260&&dist<12;
  if(quick)kmBoing();
  clearTimeout(kmPetT);kmPetT=setTimeout(()=>{if(!kmBusy)kmRestNow()},quick?900:700)};
 fg.addEventListener('pointerup',up);fg.addEventListener('pointercancel',up);fg.addEventListener('contextmenu',e=>e.preventDefault());
 {const a=st.getBoundingClientRect(),m=kmYMax(a.height,fg.classList.contains('inbed')?Math.min(a.width*.64,300)*.92:(fg.offsetHeight||fg.offsetWidth*.92));if(kmY>m){kmY=m;st.style.setProperty('--fy',m+'px');st.style.setProperty('--gy',m+'px');st.style.setProperty('--ws',kmWs(m))}}
 kmRoomFit();setTimeout(kmRoomFit,500);kmWalkStart();
 if(!kmTip){kmTip=1;try{if(localStorage.getItem('nos-kmtip')!='1'){localStorage.setItem('nos-kmtip','1');setTimeout(()=>{if(document.getElementById('kmStage')&&!kmBusy)kmSay('Mantenme apretado y llévame donde quieras por mi casita 🏡',4500)},1800)}}catch(x){}}}
/* ---- Kerman camina solo por su casita (sin ropa usa los cuadros de K.walk; con ropa camina con su pose de pie y la prenda pegada, moviéndose todo junto) ----
   Mantenlo apretado un momento para llevarlo tú. Cuadros de caminar: K.walk en kerman.js */
/* el piso llega hasta el fondo al que Kerman puede caminar (kmYMax) y de ahí para arriba son las murallas blancas */
function kmRoomFit(){const st=document.getElementById('kmStage'),fg=document.getElementById('kmFrog');if(!st||!fg)return;const a=st.getBoundingClientRect(),m=kmYMax(a.height,fg.classList.contains('inbed')?Math.min(a.width*.64,300)*.92:(fg.offsetHeight||fg.offsetWidth*.92));st.style.setProperty('--fl',Math.max(60,Math.min(a.height-40,m+16))+'px');st.style.setProperty('--wi',Math.round(Math.min(a.width*.08,46))+'px')}
addEventListener('resize',()=>{try{kmRoomFit()}catch(e){}});
let kmTip=0,kmWk=null,kmFD=0,kmFDflag=0,kmFdTip=0,kmFdS=null,kmWalkOn=true;try{kmWalkOn=localStorage.getItem('nos-kmwalk')!='0'}catch(e){}
const kmWs=y=>(1-Math.min(1,Math.max(0,(y-22)/150))*.45).toFixed(3); // más atrás = más lejos = más chico (hasta 55%); al volver al frente vuelve a su tamaño
const kmYMax=(H,fh0)=>{let m=22;for(let y=22;y<=172;y+=2){if(y+fh0*(+kmWs(y))<=H-8)m=y;else break}return m}; // hasta dónde puede irse hacia atrás sin salirse de la caja
const KM_WSP=58; // velocidad al caminar (px por segundo)
const kmWOk=chase=>{const K=KMI();return kmWalkOn&&(chase||!kmFD)&&!!(K&&(K.walk||rpOn()||accOn()))&&!kmSleeping()&&!kmBusy&&(chase||!kmTray)&&!kmGrab&&!kmDrag&&!kmTouch&&!document.hidden&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)};
function kmWSave(w){const st=document.getElementById('kmStage');if(!st||w.x==null)return;const W=st.getBoundingClientRect().width;kmX=Math.max(0,Math.min(100,w.x/W*100));kmY=Math.round(w.y);try{localStorage.setItem('nos-kmx',kmX.toFixed(2));localStorage.setItem('nos-kmy',String(kmY))}catch(e){}}
function kmWalkStop(rest){const w=kmWk;if(!w)return;const fg=document.getElementById('kmFrog');if(fg)fg.classList.remove('walk','wkb','wkc');
 if(w.m=='walk'){w.m='rest';kmWSave(w);if(rest&&!kmBusy&&!kmTouch)kmImg(kmRestKey())}w.u=performance.now()+3500}
function kmWalkT(){if(kmZzz())return;kmWalkOn=!kmWalkOn;try{localStorage.setItem('nos-kmwalk',kmWalkOn?'1':'0')}catch(e){}
 const b=document.getElementById('kmWkBtn');if(b){b.classList.toggle('on',kmWalkOn);b.setAttribute('aria-pressed',kmWalkOn)}
 if(!kmWalkOn)kmWalkStop(1);else if(kmWk)kmWk.u=performance.now()+800;
 kmSay(kmWalkOn?(rpOn()?'¡Voy a pasear con mi ropita! 👕🐸':'¡Voy a pasear por mi casita! 🐸'):'Listo, me quedo quietito 💚',2800)}
function kmWalkStart(){if(kmWk)return;const K=KMI();if(K&&K.walk&&!K.walk._p){K.walk._p=1;Object.keys(K.walk).forEach(k=>{if(typeof K.walk[k]=='string')new Image().src=K.walk[k]})}
 const n=performance.now();kmWk={t:n,m:'rest',u:n+2500+Math.random()*2500,ft:0,f:0,x:null,y:kmY,tx:0,ty:0,sur:0};kmWk.r=requestAnimationFrame(kmWalkTick)}
function kmWalkTick(now){const w=kmWk;if(!w)return;
 const st=document.getElementById('kmStage'),fg=document.getElementById('kmFrog');
 if(!st||!fg||V!='kerman'){kmWk=null;kmChaseClear();return}
 const dt=Math.min(.05,(now-w.t)/1000);w.t=now;
 const ch=!!kmChase&&kmWOk(1);
 if(kmChase&&kmChase.drop&&(!ch||Date.now()-kmChase.t>14000))kmChaseClear(); // la comida no se pudo alcanzar
 const chg=!!kmChase&&ch;
 if(!chg&&!kmWOk()){if(w.m=='walk')kmWalkStop(1);if(w.u<now+1500)w.u=now+1500;w.r=requestAnimationFrame(kmWalkTick);return}
 const geo=()=>{const a=st.getBoundingClientRect(),fw=fg.getBoundingClientRect().width,fh=fg.offsetHeight||fg.offsetWidth*.92;return{a,xmin:fw/2+10,xmax:a.width-fw/2-10,ymax:kmYMax(a.height,fh)}};
 if(w.x==null){const g=geo();w.x=kmX!=null?kmX/100*g.a.width:g.a.width/2}
 const setT=g=>{w.tx=Math.max(g.xmin,Math.min(g.xmax,kmChase.x));w.ty=Math.max(22,Math.min(g.ymax,kmChase.y))};
 if(w.m=='rest'){
  if(chg){const g=geo();w.y=Math.max(22,Math.min(g.ymax,kmY));setT(g);
   if(Math.hypot(w.tx-w.x,(w.ty-w.y)*1.3)>6){w.m='walk';w.ft=0;w.f=0;fg.classList.add('walk')}else if(kmChase.drop)kmChaseEat()}
  else if(now>=w.u){
   const g=geo(),{xmin,xmax,ymax}=g;
   w.x=Math.max(xmin,Math.min(xmax,w.x));w.y=Math.max(22,Math.min(ymax,kmY));
   let tx,ty,k=0;do{tx=xmin+Math.random()*(xmax-xmin);ty=22+Math.random()*(ymax-22);k++}while(k<8&&Math.hypot(tx-w.x,(ty-w.y)*1.3)<90);
   w.tx=tx;w.ty=ty;w.m='walk';w.ft=0;w.f=0;fg.classList.add('walk')}
  else if(!w.sur&&Math.random()<.003){w.sur=1;kmImg('surprised');setTimeout(()=>{w.sur=0;if(kmWk==w&&w.m=='rest'&&!kmBusy&&!kmTouch)kmImg(kmRestKey())},1100)}}
 if(w.m=='walk'){
  if(chg)setT(geo());
  const dx=w.tx-w.x,dy=w.ty-w.y,d=Math.hypot(dx,dy*1.3);
  if(d<4){w.x=w.tx;w.y=w.ty;kmApplyW(st,w);w.m='rest';fg.classList.remove('walk','wkb','wkc');kmWSave(w);kmDecoSay(st,w);if(!(kmFD&&kmFdNear))kmImg(kmRestKey());w.u=now+2500+Math.random()*5000;if(chg&&kmChase.drop)kmChaseEat()}
  else{
   const step=KM_WSP*(chg?1.8:1)*dt;w.x+=dx/d*step;w.y+=dy*1.3/d*step/1.3;
   w.ft+=dt;if(w.ft>=(chg?.2:.26)){w.ft=0;w.f^=1}
   let key;
   if(Math.abs(dx)>=Math.abs(dy*1.3)*.9)key=dx<0?(w.f?'stepL':'sideL'):(w.f?'stepR':'sideR');
   else key=dy>0?'back':(w.f?'walkFR':'walkFL');
   if(rpOn()||accOn()){fg.classList.add('wkc');fg.style.setProperty('--ln',((Math.abs(dx)>=Math.abs(dy*1.3)*.9)?(dx<0?-1:1)*3:0)+'deg')}else{fg.classList.remove('wkc');fg.classList.toggle('wkb',key=='back');if(!(kmFD&&kmFdNear))kmImg(key)}kmApplyW(st,w)}}
 w.r=requestAnimationFrame(kmWalkTick)}
function kmApplyW(st,w){st.style.setProperty('--fx',w.x.toFixed(1)+'px');st.style.setProperty('--fy',w.y.toFixed(1)+'px');st.style.setProperty('--gy',w.y.toFixed(1)+'px');st.style.setProperty('--ws',kmWs(w.y))}
function kermanV(){
 const _tb=kmToBed;kmToBed=0;vtWx();
 if(kmBathOn){kmBathOn=0;kmBT=null;kmBusy=0}
 if(!KS)KS=kmLoad();
 if(KS.p!=today()){KS.p=today();kmSoon()}
 const K=KMI(),z=kmSleeping();kmZ=z;
 if(!dcOwn().length)kmBedAdj=0;const zv=z||(!!kmBedAdj&&bedOn());
 const bar=(ic,l,id,v)=>`<div class="kmrow"><i class="kmi">${KI[ic]}</i><div><div class="kmbt"><span>${l}</span><b id="${id}v">${Math.round(v)}%</b></div><div class="kmb${v<25?' low':''}"><i id="${id}" style="width:${Math.round(v)}%"></i></div></div></div>`,
 btn=(a,ic,t,c,x)=>`<button data-a="${a}" ${x||''} class="${c||''}${z?' dz':''}" aria-label="${t}" title="${t}"><i class="kmi">${KI[ic]}</i></button>`;
 return hd('Kerman',1)+`<div class="kmbox"><div class="kmbars">${bar('comida','Comida','kmH',KS.h)}${bar('cari','Cariño','kmC',KS.c)}${bar('moon','Energía','kmS',KS.s)}${bar('bano','Limpieza','kmD',KS.d)}${bar('animo','Ánimo','kmA',kmAni())}</div>`
 +`<div class="kms${zv?' sleeping':''}${bedOn()?' hasbed':''}${lampOn()?' lampon':''}${kmBedAdj?' adj':''}" id="kmStage" style="--fx:${kmX!=null?kmX+'%':'50%'};--fy:${kmY}px;--gy:${kmY}px;--ws:${kmWs(kmY)};${kmBedSt()}"><div class="kmroom" aria-hidden="true"><i class="kmsw"></i><i class="kmsw r"></i><i class="kmwood"></i><i class="kmzo"></i></div>${kmDecoHtml()}<div id="kmDfx" class="kmdfx">${kmDfxInner()}</div>${bedOn()?`<img class="kmbed" alt="" draggable="false" src="deco/cama.webp"><img class="kmbedcv" alt="" draggable="false" src="deco/cama.webp">`:''}<div class="kmbub"${kmLang()!='es'?' data-a="zkmv:" style="cursor:pointer"':''}><span id="kmBubT">${esc(kmTxt())}</span>${kmLang()!='es'&&kmVozOn()?'<b class="kmsp" aria-hidden="true">🔊</b>':''}</div><div id="kmFx"></div><div class="kmfloor"></div><div id="kmFrog" class="kmfrog${kmGrab?' grab':''}${zv?' zz':''}${zv&&bedOn()?' inbed'+(_tb?' tobed':''):''}">${K?`<img id="kmImg"${(rpGet(rpOn())||{}).nb?' class="rpnb'+((rpGet(rpOn())||{}).nb>1?' rpnb'+(rpGet(rpOn())||{}).nb:'')+((rpGet(rpOn())||{}).nb==3?' rpnb3s':'')+'"':''} alt="Kerman" draggable="false" src="${zv&&!z?kmSrcOf(K,'sleep'):kmRestSrc(K)}" data-k="${kmRestKey()}">`:'<div id="kmImg" class="kmemo">🐸</div>'}${accStack(rpOn(),1)}${zv?(K&&K.flower?`<img class="kmflw" alt="" draggable="false" src="${K.flower}">`:'')+'<i class="kmdrl"></i><div class="kmzz"><b>z</b><b>z</b><b>Z</b></div>':''}</div></div>`
 +`<div class="kmact">${btn('zkeat:','eat','Comer',kmTray?'on':'')}${btn('zkba:','bano','Bañar')}${kmNightAwake()?btn('zksl:','moon','A dormir'):''}${btn('zkwk:','move','Pasear solo',kmWalkOn?'on':'','id="kmWkBtn" aria-pressed="'+kmWalkOn+'"')}<button data-a="zrpv:" aria-label="Vestuario" title="Vestuario"><i class="kmi">${KI.ropa}</i></button><button data-a="zkshop:" aria-label="Tienda de Kerman" title="Tienda de Kerman"><i class="kmi">${KI.tienda}</i></button></div>`
 +kmBedUI()+`<div id="kmFood" class="kmfood${kmTray?' on':''}">${kmFoodHtml()}</div></div>`+(rpVi!=null?rpVMd():'')}
const kmCfg=()=>`<div class="sec">Kerman</div><p class="sub">Tu ranito. Aparece flotando abajo a la izquierda: tócalo para jugar con él y arrástralo para moverlo donde quieras. Se duerme a las 10 de la noche para recargar energía y despierta a las 7 (si la despiertas, juega un ratito contigo).</p><div class="kmsw-row"><div><b>Mostrar a Kerman</b><div class="mu" style="font-size:.85rem;margin-top:2px">${kmOn()?'Aparece flotando en el inicio y en las demás pantallas':'Desactivado: no aparece en el inicio ni en ninguna pantalla'}</div></div><button type="button" class="kmtg${kmOn()?' on':''}" role="switch" aria-checked="${kmOn()}" aria-label="Mostrar a Kerman" data-a="zkmt:"><i></i></button></div><div class="kmsw-row"><div><b>Idioma de Kerman</b><div class="mu" style="font-size:.85rem;margin-top:2px">${{zh:'Kerman habla en chino (中文)',ru:'Kerman habla en ruso (Русский)'}[kmLang()]||'Kerman habla en español'}</div></div><div class="row" style="gap:6px;flex:none"><button type="button" class="chip${kmLang()=='es'?' on':''}" data-a="zkml:es">Español</button><button type="button" class="chip${kmLang()=='zh'?' on':''}" data-a="zkml:zh">中文</button><button type="button" class="chip${kmLang()=='ru'?' on':''}" data-a="zkml:ru">Русский</button></div></div><div class="kmsw-row"><div><b>Voz de Kerman</b><div class="mu" style="font-size:.85rem;margin-top:2px">${kmVozOn()?'Dice las frases en voz alta cuando habla en chino o en ruso (toca el globo para repetirla)':'Silenciado: solo escribe las frases'}</div></div><button type="button" class="kmtg${kmVozOn()?' on':''}" role="switch" aria-checked="${kmVozOn()}" aria-label="Voz de Kerman" data-a="zkmvt:"><i></i></button></div><div class="row" style="margin-top:10px"><button class="chip" data-a="zkmo:">Visitar a Kerman</button></div>`;
function kmLeave(){clearTimeout(kmPetT);clearTimeout(kmSayT);kmTok++;kmBusy=0;kmBathOn=0;kmBT=null;kmTray=0;kmGrab=0;if(KS&&kmSv)kmSaveNow();KS=null}
/* ---- sueño, suciedad y hora de dormir ---- */
const KM_Z1=22,KM_Z2=7; // se duerme a las 22:00 y despierta a las 07:00
let kmWake=(()=>{try{const r=kmRaw();return r&&+r.w||0}catch(e){return 0}})();
const kmZH=h=>h>=KM_Z1||h<KM_Z2,kmSleeping=()=>kmZH(new Date().getHours())&&Date.now()>=kmWake,kmNightAwake=()=>kmZH(new Date().getHours())&&Date.now()<kmWake;
const kmHash=n=>{n=Math.imul(n^61^(n>>>16),9)>>>0;n=Math.imul(n^(n>>>4),0x27d4eb2d)>>>0;return((n^(n>>>15))>>>0)/4294967296};
const kmDayAt=ts=>{const d=new Date(ts);return Math.floor((ts-d.getTimezoneOffset()*6e4)/864e5)};
/* al amanecer (a las KM_Z2) Kerman, algunas mañanas, despierta toda sucia: se revolcó en el barro mientras soñaba */
function kmMorning(s,ts){const k=kmDayAt(ts)*131+7+(me=='e'?5:0);if(kmHash(k)<.55)s.d=Math.min(s.d,5+kmHash(k+977)*17)}
function kmAdvance(s,t0,t1){let t=Math.max(t0,t1-72*36e5);const cl=v=>Math.max(0,Math.min(100,v));
 while(t<t1){const dt=Math.min(t1-t,18e5),hr=dt/36e5;
  {const e=new Date(t+dt),tb=new Date(e.getFullYear(),e.getMonth(),e.getDate(),KM_Z2,0,0).getTime();if(t<tb&&tb<=t+dt)kmMorning(s,tb)}
  if(kmZH(new Date(t+dt/2).getHours())&&!(s.w&&t+dt/2<s.w)){s.s=cl(s.s+12*hr);s.h=cl(s.h-1.5*hr);s.c=cl(s.c-1*hr);s.d=cl(s.d-.5*hr)}
  else{s.h=cl(s.h-5*hr);s.c=cl(s.c-4*hr);s.s=cl(s.s-4*hr);s.d=cl(s.d-3*hr)}
  t+=dt}}
const kmRestKey=()=>kmSleeping()?'sleep':KS&&KS.h<25?'sad':KS&&KS.d<30?'dirty':KS&&(KS.c<25||kmAni()<35)?'sad':'idle';
const kmRestSrc=K=>kmSrcOf(K,kmRestKey());
const kmTxt=()=>kmSleeping()?kmT('Zzz… Kerman duerme y recarga energía 🌙 Despierta a las {h}:00').replace('{h}',KM_Z2):(KS&&KS.d<30?kmT(new Date().getHours()<12?'¡Amanecí todo sucio! 🥺 ¿Me bañas con jabón? 🧼':'¡Estoy todo sucio! 🥺 ¿Me bañas con jabón? 🧼'):kmFrase());
const kmZzz=()=>{if(!kmSleeping())return 0;kmWakeUp();return 1};
/* el vestuario se puede abrir aunque Kerman duerma (para cambiarle el pijama sin despertarlo) */
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a="zrpv:"]');if(b&&kmSleeping()&&typeof rpOpenV=='function'){e.stopImmediatePropagation();e.preventDefault();rpOpenV()}},true);
function kmWakeUp(){if(!KS)return;KS.w=Date.now()+20*6e4;kmWake=KS.w;KS.s=Math.max(0,KS.s-8);kmGrab=0;kmTray=0;kmSv=1;kmSaveNow();render(1);
 setTimeout(()=>{const fr=['¡Grrr! 😠 ¡Estaba durmiendo! …pero ya que me despertaste, juguemos un ratito 💚','¡Mmm! 😤 Tenía mucho sueño… ¿por qué me despiertas? Bueno, juguemos 💚','¡Cinco minutitos más! 😾 …ay, ya, juguemos un ratito 💚'];
  kmImg('angry');kmSay(fr[Math.floor(Math.random()*fr.length)],4800);kmFx('shake');const t=kmTok;
  setTimeout(()=>{if(kmTok==t&&!kmBusy&&document.getElementById('kmImg'))kmRestNow()},4200)},60)}
let kmToBed=0;
function kmSleepNow(){if(!KS)return;kmToBed=1;KS.w=0;kmWake=0;kmGrab=0;kmTray=0;kmSv=1;kmSaveNow();
 if(bedOn()&&kmStageOK()&&!kmBedWalk){kmZ=1;kmGoBed(()=>{kmToBed=1;render(1);setTimeout(()=>kmSay(kmBN(),4500),50)});return}
 render(1)}
let kmZ=0;
/* ---- baño de verdad: pasas el jabón por encima, sale espuma y el barro se va frotando ---- */
let kmBathOn=0,kmBT=null;
function kmTick(){if(!KS||V!='kerman')return;kmAdvance(KS,KS.t,Date.now());KS.t=Date.now();kmSoon();
 const z=kmSleeping();kmFxSync();
 if(z!=!!kmZ){kmGrab=0;kmTray=0;
  if(z&&bedOn()&&kmStageOK()&&!kmBedWalk){kmZ=z;kmGoBed(()=>{kmToBed=1;render(1);setTimeout(()=>kmSay(kmBN(),5000),50)});return}
  if(kmBedWalk)return;
  if(z)kmToBed=1;render(1);setTimeout(()=>kmSay(z?'¡Hora de dormir! 🌙 Zzz…':(KS.d<30?'¡Buenos días! ☀️ …pero amanecí todo sucio 🫧 ¡Báñame con jabón! 🧼':'¡Buenos días! ☀️ Dormí rico y recargué energía 💚'),5000),50)}
 else if(kmBedWalk){}else if(!kmBusy){kmUpd();kmRestNow()}else kmUpd()}
setInterval(()=>{kmSync();kmTick()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){kmSync();kmTick()}});
function kmPos(x,y){const el=document.getElementById('kmn');if(!el)return;const w=el.offsetWidth||76,h=el.offsetHeight||74;x=Math.max(4,Math.min(innerWidth-w-4,x));y=Math.max(4,Math.min(innerHeight-h-4,y));el.style.left=x+'px';el.style.top=y+'px';el.style.bottom='auto'}
function kmPosSave(){const el=document.getElementById('kmn');if(!el)return;const r=el.getBoundingClientRect();try{localStorage.setItem('nos-kmn',JSON.stringify({x:r.left/Math.max(1,innerWidth-r.width),y:r.top/Math.max(1,innerHeight-r.height)}))}catch(e){}}
function kmPosLoad(){let p=null;try{p=JSON.parse(localStorage.getItem('nos-kmn')||'null')}catch(e){}const el=document.getElementById('kmn');if(el&&p&&isFinite(p.x)&&isFinite(p.y))kmPos(p.x*(innerWidth-(el.offsetWidth||76)),p.y*(innerHeight-(el.offsetHeight||74)))}
function kmIconKey(){if(kmSleeping())return'sleep';let s=KS;if(!s){try{s=kmLoad()}catch(e){s=null}}
 return s&&(s.h<25||(s.d>=30&&(s.c<25||(s.h+s.c+s.s+s.d)/4<35)))?'sad':'idle'}
function kmIcon(K){if(kmSleeping()&&K.sleepIcon)return K.sleepIcon;let s=KS;if(!s){try{s=kmLoad()}catch(e){s=null}}
 return s&&(s.h<25||(s.d>=30&&(s.c<25||(s.h+s.c+s.s+s.d)/4<35)))?(K.sadIcon||K.icon):K.icon}
function kmSync(){if(V!='kerman'&&KS)kmLeave();if(V=='kerman'&&document.getElementById('kmStage'))kmBind();
 const el=document.getElementById('kmn');if(!el)return;
 const show=kmOn()&&V!='kerman'&&V!='game'&&V!='roulette'&&!frame&&!sm&&!md;
 el.classList.toggle('kv',show);el.classList.toggle('new',kmNew());el.classList.toggle('zz',show&&kmSleeping());
 const K=KMI();el.classList.toggle('has',!!K);
 if(K){const i=el.querySelector('img');let rid='',aid='';try{const o=rpOn(),ac=accOn();if(K.ropa&&((o&&rpGet(o))||ac)){rid=o&&rpGet(o)?o:'';aid=accSig()}}catch(x){}
  el.classList.toggle('dr',!!(rid||aid));
  if(rid||aid){ // con ropa: Kerman chiquito vestido (cuadro sin flor + prenda encima)
   const w=el.querySelector('.kmd'),b=w.querySelector('img'),s=kmSrcOf(K,kmIconKey());
   if(b.getAttribute('src')!=s)b.src=s;b.classList.toggle('rpnb',!!(rpGet(rid)||{}).nb);b.classList.toggle('rpnb2',(rpGet(rid)||{}).nb==2);b.classList.toggle('rpnb3',(rpGet(rid)||{}).nb==3);b.classList.toggle('rpnb3s',(rpGet(rid)||{}).nb==3);
   if(w.dataset.o!=rid+'|'+aid){w.dataset.o=rid+'|'+aid;w.querySelectorAll('.kmcl').forEach(c=>c.remove());w.insertAdjacentHTML('beforeend',accStack(rid,1))}
  }else{const ic=kmIcon(K);if(i&&i.getAttribute('src')!=ic)i.src=ic}}
 if(show&&!kmPl){kmPl=1;kmPosLoad()}}
function kmTap(){const el=document.getElementById('kmn');el.classList.remove('jump');void el.offsetWidth;el.classList.add('jump');setTimeout(()=>{el.classList.remove('jump');kmFrom=V;V='kerman';mkOpen=0;render(1)},520)}
(function(){const el=document.createElement('div');el.id='kmn';el.setAttribute('aria-label','Kerman');el.innerHTML='<img alt="Kerman" draggable="false"><div class="kmd"><img alt="Kerman" draggable="false"></div><b>🐸</b><em>💬</em><span class="kmnz"><i>z</i><i>z</i><i>Z</i></span>';document.body.appendChild(el);
 let dn=0,mv=0,sx=0,sy=0,ox=0,oy=0;
 el.addEventListener('pointerdown',e=>{dn=1;mv=0;sx=e.clientX;sy=e.clientY;const r=el.getBoundingClientRect();ox=r.left;oy=r.top;try{el.setPointerCapture(e.pointerId)}catch(x){}});
 el.addEventListener('pointermove',e=>{if(!dn)return;const dx=e.clientX-sx,dy=e.clientY-sy;mv=Math.max(mv,Math.abs(dx)+Math.abs(dy));if(mv>8){kmDrag=1;el.classList.add('drag');kmPos(ox+dx,oy+dy)}});
 const up=()=>{if(!dn)return;dn=0;el.classList.remove('drag');if(kmDrag){kmDrag=0;kmPosSave()}else kmTap()};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',()=>{dn=0;kmDrag=0;el.classList.remove('drag')});
 addEventListener('resize',()=>{if(el.style.top)kmPosLoad()});setInterval(kmSync,30000);
 setInterval(()=>{if(el.classList.contains('kv')&&!kmDrag&&!kmSleeping()){el.classList.add('jump');setTimeout(()=>el.classList.remove('jump'),650)}},24000)})();
window.kmReady=()=>{kmSync();if(V=='kerman'&&document.getElementById('kmStage'))render(1)};
if(window.KERMAN)kmReady();
