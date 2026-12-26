{
const $=(s,r=document)=>r.querySelector(s), e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CER={si:'Documentado',fam:'Lo ha contado la familia',prob:'Muy probable, falta confirmarlo',hip:'Posible pariente, por confirmar'};
let lista=[], pos=0, filtro='';
const btnF=ids=>ids?.length?`<div class="fu"><span>De dónde sale</span>${ids.map(i=>`<button data-s="${i}">${e((x=>x[0].toUpperCase()+x.slice(1))(SRC[i].c||SRC[i].t))}</button>`).join('')}</div>`:'';
const btnP=ids=>ids?.length?`<div class="qu">${ids.map(i=>`<button data-p="${i}">${e(P[i].n)}${P[i].viv&&P[i].ap?' '+e(P[i].ap):''}</button>`).join('')}</div>`:'';
const per=i=>{const p=P[i],du=['prob','hip'].includes(p.cer)?'du':'';return p.viv?`<button class="per vv ${du}" data-p="${i}" id="n-${i}"><b>${e(p.n)}</b><span>${e(p.ap||'')}</span></button>`:`<button class="per ${p.abu?'abu':''} ${p.mis?'mis':''} ${p.f?'':'sf'} ${du}" data-p="${i}" id="n-${i}">${p.f?`<img src="img/${p.f}.m.jpg" alt="" draggable="false">`:''}${p.abu?'<small class="nf">Foto del pueblo</small>':''}<span class="t1">${p.y?`<small class="yr">${e(p.y)}</small>`:''}<b>${e(p.n)}</b>${p.mote?`<i>${e(p.mote)}</i>`:''}<span>${e(p.rel)}</span></span></button>`};
function pinta(){
  const S=[['arbol','El árbol'],F.caps.length&&['historia','Su historia'],F.linaje&&['linaje',F.linaje.s],F.tiempo.length&&['tiempo','Año a año'],F.origen&&['origen','De dónde venimos'],F.album.length&&['album','Álbum'],F.recuerdos.length&&['recuerdos','Así se vivía'],F.fuentes.length&&['fuentes','Fuentes'],F.preg.length&&['preguntas','Para preguntar']].filter(Boolean);
  $('#sec').innerHTML=S.map(([i,t])=>`<button data-i="${i}">${t}</button>`).join('');
  const cats=[...new Set(F.album.map(a=>a.k).filter(Boolean))];
  $('#m').innerHTML=`
  ${F.caps.length?`<section class="band" id="historia"><div class="in"><h2>${e(F.th)}</h2>
   ${F.caps.map(c=>`<article class="cap"><div><h3>${e(c.h)}</h3>${c.p.map(x=>`<p>${e(x)}</p>`).join('')}${c.q?`<blockquote>${e(c.q)}</blockquote>`:''}${btnP(c.g)}${btnF(c.s)}</div>${c.img?`<figure><button data-img="${c.img}"><img src="img/${c.img}.jpg" alt="${e(c.pie)}" loading="lazy"></button><figcaption>${e(c.pie)}</figcaption></figure>`:''}</article>`).join('')}
  </div></section>`:''}
  ${F.calle?`<section class="band calle"><div class="in"><h2>${e(F.calle.h)}</h2><p class="lead">${e(F.calle.p)}</p><ol>${F.calle.l.map(x=>`<li class="${x[1]?'s':''}">${e(x[0])}</li>`).join('')}</ol>${btnF(F.calle.s)}</div></section>`:''}
  ${F.linaje?`<section class="band" id="linaje"><div class="in"><h2>${e(F.linaje.h)}</h2><p class="lead">${e(F.linaje.p)}</p><div class="lin">${F.linaje.l.map(([y,n,o,k])=>`<button ${k[0]==='='?`data-s="${k.slice(1)}"`:`data-p="${k}"`}><time>${e(y)}</time><b>${e(n)}</b><span>${e(o)}</span></button>`).join('')}</div></div></section>`:''}
  <div class="manta"></div>
  ${F.tiempo.length?`<section class="band" id="tiempo"><div class="in"><h2>Año a año</h2><p>La familia, de los más antiguos a los de hoy. Toca un nombre para abrir su ficha.</p>${F.tiempo.some(t=>t.n)?`<div class="fil"><button data-t="1" class="on">La familia</button><button data-t="">Con la historia del pueblo</button></div>`:''}
   <ol class="t ${F.tiempo.some(t=>t.n)?'sf':''}">${F.tiempo.map(t=>`<li class="${t.n?'n':''}">${t.i?`<button data-img="${t.i}"><img src="img/${t.i}.jpg" alt="${e(t.t)}" loading="lazy">${t.pf?`<small class="pf">Foto: ${e(t.pf)}</small>`:''}</button>`:''}<div class="tx"><time>${e(t.y)}</time><h3>${e(t.t)}</h3><p>${e(t.d)}</p>${t.x?`<p>${e(t.x)}</p>`:''}${btnP(t.g)}${t.u?`<a href="${e(t.u)}" target="_blank" rel="noopener">Leer la fuente</a>`:''}</div></li>`).join('')}</ol></div></section>`:''}
  ${F.origen?`<section class="band" id="origen"><div class="in"><h2>De dónde venimos</h2>${F.origen.p.map(x=>`<p class="lead">${e(x)}</p>`).join('')}
   <div class="ori">${F.origen.ap.map(x=>{const mx=x.mapa?Math.max(...x.mapa.map(y=>y[1])):0;
   return `<article><h3>${e(x.n)}</h3><i>${e(x.m)}</i>${x.cifra&&x.cifra<1000?'<span class="raro">apellido raro</span>':''}${x.cifra?`<b class="cif">${x.cifra.toLocaleString('es-ES')}<small>personas lo llevan de primer apellido en España</small></b>`:''}<p>${e(x.t)}</p>${x.mapa?`<ol class="mapa">${x.mapa.map(([l,v])=>`<li><b>${e(l)}</b><span>${v.toLocaleString('es-ES')}</span><i><span style="width:${Math.round(v/mx*100)}%"></span></i></li>`).join('')}</ol>`:''}<div class="pi"><span>${e(x.s)}</span><a href="${e(x.u)}" target="_blank" rel="noopener">Ver la fuente</a></div></article>`}).join('')}</div>
   <h3 class="sub">La gente que fue llegando</h3><ol class="mig">${F.origen.mig.map(([y,t,d,u])=>`<li><time>${e(y)}</time><div><b>${e(t)}</b><p>${e(d)}</p><a href="${e(u)}" target="_blank" rel="noopener">Ver la fuente</a></div></li>`).join('')}</ol></div></section>`:''}
  <div class="manta"></div>
  ${F.album.length?`<section class="band" id="album"><div class="in"><h2>Álbum de ${e(F.pueblo)}</h2><p>${F.album.length} fotos. Toca una para verla grande y saber de dónde sale.</p>
   ${cats.length>1?`<div class="fil"><button data-k="" class="on">Todas</button>${cats.map(k=>`<button data-k="${e(k)}">${e(k)}</button>`).join('')}</div>`:''}<div class="alb" id="g"></div></div></section>`:''}
  ${F.recuerdos.length?`<section class="band" id="recuerdos"><div class="in"><h2>${e(F.tr||'Así se vivía')}</h2><div class="rec">${F.recuerdos.map(r=>`<div><h3>${e(r.h)}</h3>${r.k?`<small>En ${e(r.k)}</small>`:''}<p>${e(r.p)}</p>${r.q?`<p><em>«${e(r.q)}»</em></p>`:''}<a href="${e(r.u)}" target="_blank" rel="noopener">Leer la fuente</a></div>`).join('')}</div></div></section>`:''}
  <section class="band" id="fuentes"><div class="in"><h2>De dónde sale todo</h2><p>Pantallazos de los documentos y páginas. El amarillo lo hemos puesto nosotros para que se encuentre la frase.</p>
   <div class="src">${F.fuentes.map(i=>`<button data-s="${i}">${SRC[i].img?`<img src="src/${SRC[i].img}.jpg" alt="" loading="lazy">`:'<span class="sinf">Página web</span>'}<b>${e(SRC[i].t)}</b><span>${e(SRC[i].d||'')}</span></button>`).join('')}</div>${F.limite?`<p style="margin-top:28px">${e(F.limite)}</p>`:''}</div></section>
  ${F.preg.length?`<section class="band preg" id="preguntas"><div class="in"><h2>Para preguntar en casa</h2><p>Lo que ningún archivo nos ha sabido decir.</p><ol>${F.preg.map(q=>`<li>${e(q)}</li>`).join('')}</ol></div></section>`:''}`;
  galeria();
}
// --- Árbol como un mapa: arrastrar, pellizcar, rueda, botones y teclado
const V=$('#lienzo'),M=$('#mundo'),[MW,MH]=F.mundo;let vx=0,vy=0,vs=1,movido=0,raf=0;
M.style.width=MW+'px';M.style.height=MH+'px';
M.innerHTML=`<img class="fon" src="img/${F.foto}.jpg" alt="" draggable="false"><h1>${e(F.cabeza)}</h1><svg width="${MW}" height="${MH}" aria-hidden="true"></svg>`+F.eras.map(([y,t])=>`<p class="er" style="top:${y}px">${e(t)}</p>`).join('')+F.grupos.map(([x,y,t,q])=>`<p class="gp" style="left:${x}px;top:${y}px;color:${q}">${e(t)}</p>`).join('')+Object.keys(F.pos).map(per).join('');
for(const k in F.pos){const n=$('#n-'+k),[x,y]=F.pos[k];n.style.left=x-n.offsetWidth/2+'px';n.style.top=y+'px'}
for(const k in F.col)$('#n-'+k)?.style.setProperty('--c',F.col[k]);
function lineas(){const R=i=>{const n=$('#n-'+i),l=n.offsetLeft,t=n.offsetTop,w=n.offsetWidth,q=n.offsetHeight;return{x:l+w/2,t,b:t+q,l,r:l+w,m:t+Math.min(q/2,120)}};const U={};let d='',an='',pa='';
  for(const [ks,q,t] of F.panel){const b=ks.map(R),l=Math.min(...b.map(x=>x.l))-28,r=Math.max(...b.map(x=>x.r))+28,y=Math.min(...b.map(x=>x.t))-36,z=Math.max(...b.map(x=>x.b))+(t?70:28);pa+=`<rect class="pa" x="${l}" y="${y}" width="${r-l}" height="${z-y}" rx="26" style="--c:${q}"/>${t?`<text class="pt" x="${(l+r)/2}" y="${z-22}" style="--c:${q}">${e(t)}</text>`:''}`}
  for(const [a,b,cs] of F.bodas){const A=R(a),B=R(b),[L,D]=A.x<B.x?[A,B]:[B,A],x=(L.r+D.l)/2,y=Math.min(A.m,B.m);U[a+'+'+b]={x,b:y};an+=`<path class="bo ${cs?'':'su'}" d="M${L.r} ${y-3.5}H${D.l}M${L.r} ${y+3.5}H${D.l}"/><g class="an" transform="translate(${x} ${y})"><rect x="-32" y="-20" width="64" height="40" rx="20"/><circle cx="-9" r="15"/><circle cx="9" r="15"/></g>`}
  for(const [a,b,k] of F.lin){const p=U[a]||R(a),h=R(b),y=h.t-(k===2?52:64),z=16,s=Math.sign(h.x-p.x);d+=`<path class="${k?'':'d'}" style="--c:${F.col[b]||'var(--fam)'}" d="${Math.abs(h.x-p.x)<z*2?`M${p.x} ${p.b}V${y}H${h.x}V${h.t}`:`M${p.x} ${p.b}V${y-z}Q${p.x} ${y} ${p.x+s*z} ${y}H${h.x-s*z}Q${h.x} ${y} ${h.x} ${y+z}V${h.t}`}"/>`}
  $('#mundo svg').innerHTML=pa.replace(/<text.*?<\/text>/g,'')+d+(pa.match(/<text.*?<\/text>/g)||[]).join('')+an}
const pie=()=>$('#ir').offsetHeight,mn=()=>Math.min(V.clientWidth/MW,(V.clientHeight-pie())/MH)*.94;
function pon(suave){const w=V.clientWidth,q=V.clientHeight;vs=Math.max(mn(),Math.min(2,vs));const mx=w*.45,my=q*.45;vx=Math.min(mx,Math.max(w-MW*vs-mx,vx));vy=Math.min(my,Math.max(q-MH*vs-my,vy));
  M.classList.toggle('sv',!!suave);M.style.transform=`translate(${vx}px,${vy}px) scale(${vs})`;M.classList.toggle('lejos',vs<.3);M.style.setProperty('--z',1/vs);M.style.setProperty('--ex',Math.min(MW-900,Math.max(0,-vx/vs))+'px');const m=$('#mini i');m.style.left=-vx/vs/MW*100+'%';m.style.top=-vy/vs/MH*100+'%';m.style.width=w/vs/MW*100+'%';m.style.height=q/vs/MH*100+'%'}
function ve(x,y,s,suave=1){cancelAnimationFrame(raf);if(s)vs=Math.max(mn(),Math.min(2,s));vx=V.clientWidth/2-x*vs;vy=V.clientHeight/2-y*vs;pon(suave)}
const zoom=(f,x=V.clientWidth/2,y=V.clientHeight/2,suave)=>{cancelAnimationFrame(raf);const s=Math.max(mn(),Math.min(2,vs*f));vx=x-(x-vx)*s/vs;vy=y-(y-vy)*s/vs;vs=s;pon(suave)};
const ini=()=>V.clientWidth<600?Math.max(.4,V.clientWidth/840):Math.min(.82,Math.max(.55,Math.min(V.clientWidth/820,V.clientHeight/620)));
const cerca=k=>{const n=$('#n-'+k);if(!n)return;document.querySelectorAll('.per.sel').forEach(x=>x.classList.remove('sel'));n.classList.add('sel');ve(n.offsetLeft+n.offsetWidth/2,n.offsetTop+n.offsetHeight/2,Math.max(vs,ini()))};
const pt=new Map();let dist=0,vel=[0,0],tm=0;
V.addEventListener('pointerdown',ev=>{if(ev.target.closest('.ctl,#mini,#ir'))return;cancelAnimationFrame(raf);pt.set(ev.pointerId,[ev.clientX,ev.clientY]);if(pt.size===1)movido=0;$('#ir [aria-pressed=true]')?.setAttribute('aria-pressed','false');dist=0;vel=[0,0];tm=ev.timeStamp;$('#pista').classList.add('no')});
addEventListener('pointermove',ev=>{const a=pt.get(ev.pointerId);if(!a)return;const b=[ev.clientX,ev.clientY],o=V.getBoundingClientRect();
  if(pt.size===1){const dx=b[0]-a[0],dy=b[1]-a[1];movido+=Math.abs(dx)+Math.abs(dy);if(movido>7){vx+=dx;vy+=dy;const dt=Math.max(1,ev.timeStamp-tm);vel=[dx/dt,dy/dt];tm=ev.timeStamp;pon()}}
  pt.set(ev.pointerId,b);
  if(pt.size===2){movido=99;const [p,q]=[...pt.values()],n=Math.hypot(p[0]-q[0],p[1]-q[1]),c=[(p[0]+q[0])/2-o.left,(p[1]+q[1])/2-o.top];if(dist){vx+=c[0]-dist[1][0];vy+=c[1]-dist[1][1];zoom(n/dist[0],c[0],c[1])}dist=[n,c]}});
const suelta=ev=>{if(!pt.delete(ev.pointerId))return;dist=0;if(!pt.size&&movido>7&&ev.timeStamp-tm<60&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let [a,b]=vel,t=performance.now();const f=n=>{const dt=Math.min(40,n-t);t=n;vx+=a*dt;vy+=b*dt;a*=.95;b*=.95;pon();if(Math.hypot(a,b)>.03)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}};
addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);
V.addEventListener('click',ev=>{if(movido>7){ev.stopPropagation();ev.preventDefault();movido=0}},true);
V.addEventListener('wheel',ev=>{ev.preventDefault();const o=V.getBoundingClientRect();zoom(Math.exp(-ev.deltaY*(ev.ctrlKey?.01:.0016)),ev.clientX-o.left,ev.clientY-o.top)},{passive:false});
V.addEventListener('scroll',()=>{V.scrollTop=V.scrollLeft=0});
V.addEventListener('keydown',ev=>{const p={ArrowLeft:[90,0],ArrowRight:[-90,0],ArrowUp:[0,90],ArrowDown:[0,-90]}[ev.key];if(p){vx+=p[0];vy+=p[1];pon();ev.preventDefault()}if(ev.key==='+')zoom(1.25,undefined,undefined,1);if(ev.key==='-')zoom(.8,undefined,undefined,1)});
V.addEventListener('focusin',ev=>{const n=ev.target.closest('.per');if(n&&n.matches(':focus-visible'))cerca(n.dataset.p)});
$('#ir').innerHTML=F.ir.map(([t,x,y])=>`<button data-ir="${x},${y}">${e(t)}</button>`).join('');
$('#mini').innerHTML=Object.keys(F.pos).map(k=>`<b class="${P[k].abu?'g':''}" style="left:${F.pos[k][0]/MW*100}%;top:${(F.pos[k][1]+120)/MH*100}%"></b>`).join('')+'<i></i>';$('#mini').style.aspectRatio=MW+'/'+MH;
$('#mini').addEventListener('click',ev=>{const r=$('#mini').getBoundingClientRect();ve((ev.clientX-r.left)/r.width*MW,(ev.clientY-r.top)/r.height*MH)});
document.querySelector('.ctl').addEventListener('click',ev=>{const z=ev.target.closest('button')?.dataset.z;if(z==='+')zoom(1.35,undefined,undefined,1);if(z==='-')zoom(.74,undefined,undefined,1);if(z==='0'){const A=F.frente||MH;vs=Math.min(V.clientWidth/MW,(V.clientHeight-pie())/A)*.94;ve(MW/2,A/2+pie()/2/vs,vs)}});
$('#pista').textContent=matchMedia('(pointer:coarse)').matches?'Arrastra con el dedo. Toca a una persona para saber más.':'Arrastra con el ratón. Pulsa en una persona para saber más.';
['#ir','.ctl','#mini'].forEach(x=>$(x).addEventListener('click',()=>$('#pista').classList.add('no')));setTimeout(()=>$('#pista').classList.add('no'),7000);
$('#ir').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){$('#ir').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));const [x,y]=b.dataset.ir.split(',');ve(+x,+y,ini())}});
function galeria(){if(!$('#g'))return;lista=F.album.filter(a=>!filtro||a.k===filtro);
  $('#g').innerHTML=lista.map((a,i)=>`<button data-a="${i}"><img src="img/${a.f}.m.jpg" alt="${e(a.t)}" loading="lazy"><b>${e(a.t)}</b><span>${e(a.y||'')}</span></button>`).join('')}
const lados=()=>{let i=0;for(const l of document.querySelectorAll('#tiempo li')){const v=!$('#tiempo ol').classList.contains('sf')||l.classList.contains('n');l.classList.toggle('de',v&&i++%2===1)}};
const pila=[],marca=()=>history.state?.f||history.pushState({f:1},'');
const abre=(d,h)=>{d.innerHTML=h;if(!d.open){d.showModal();pila.push(d);marca()}d.scrollTop=0;d.querySelector('[data-x]')?.focus({preventScroll:true})};
for(const d of [$('#ficha'),$('#foto')])d.addEventListener('close',()=>{const i=pila.lastIndexOf(d);if(i>=0)pila.splice(i,1)});
addEventListener('popstate',()=>{const d=pila.pop();if(d){d.close();if(pila.length)marca()}});
const grupos=r=>{const g=[];for(const [t,k] of r){let x=g.find(y=>y[0]===t);if(!x)g.push(x=[t,[]]);if(!x[1].includes(k))x[1].push(k)}
  const O=['Padres','¿Padres?','Se casó con','¿Se casó con?','Hijos','¿Hijos?','Hermanos','¿Hermanos?'],U={Padres:['Padre','Madre'],Hijos:['Hijo','Hija'],Hermanos:['Hermano','Hermana']},n=t=>{const i=O.indexOf(t);return i<0?99:i};
  return g.sort((a,b)=>n(a[0])-n(b[0])).map(([t,ks])=>{const b=t.replace(/[¿?]/g,''),u=U[b];let v=t;if(u&&ks.length===1&&!/,| y /.test(P[ks[0]].n)){v=u[P[ks[0]].fem];if(t[0]==='¿')v=`¿${v}?`}else if(b==='Hermanos'&&ks.every(k=>P[k].fem))v=t.replace('Hermanos','Hermanas');else if(b==='Hijos'&&ks.every(k=>P[k].fem))v=t.replace('Hijos','Hijas');return[v,ks]})};
function ficha(id){const p=P[id];if(document.body.classList.contains('va'))cerca(id);
  abre($('#ficha'),`<div class="x"><button data-x>Cerrar</button></div><div class="fic" ${F.col[id]?`style="--fam:${F.col[id]};--famt:${F.col[id]}"`:''}>${p.f?`<figure class="fh"><img src="img/${p.f}.jpg" alt="${p.ret?'Retrato de '+e(p.n):'Foto del pueblo o de la época'}"><figcaption>${p.ret?'Su retrato':p.pie?e(p.pie):'Foto del pueblo o de la época. No es su retrato.'}</figcaption></figure>`:''}<div class="fi"><h2>${e(p.n)}${p.ap?' '+e(p.ap):''}</h2>${p.viv?`<i>${e(p.rel)}</i>`:''}${p.mote?`<i>${e(p.mote)}</i>`:''}<div><span class="cer">${p.cl||CER[p.cer]}</span></div>
  ${p.r?.length?`<div class="rel">${grupos(p.r).map(([t,ks])=>`<div><span>${e(t)}</span><p>${ks.map(k=>`<button data-p="${k}">${e(P[k].n)}${P[k].viv&&P[k].ap?' '+e(P[k].ap):''}</button>`).join('')}</p></div>`).join('')}</div>`:''}
  ${p.d?.length?`<dl>${p.d.filter(([k])=>!(p.r?.length&&/^(Se casó con|Hij[oa]s?|Padres?|Madre)$/.test(k))).map(([k,v])=>`<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join('')}</dl>`:''}${(p.p||[]).map(x=>`<p>${e(x)}</p>`).join('')}
  ${p.v?`<h3 style="margin-top:26px">Lo que vio</h3><ul class="viv">${p.v.map(([a,b])=>`<li><b>${e(a)}</b><span>${e(b)}</span></li>`).join('')}</ul>`:''}
  ${p.img&&p.img!==p.f?`<figure style="margin-top:18px"><button data-img="${p.img}"><img src="img/${p.img}.jpg" alt="${e(p.pie)}" style="max-width:420px"></button><figcaption>${e(p.pie)}</figcaption></figure>`:''}
  ${p.g?.length?`<h3 style="margin-top:28px">Su pueblo y su tiempo</h3><p style="font-size:16px;color:var(--soft)">Fotos del lugar y de la época. ${p.abu?'El retrato lo tenéis vosotros.':'No es su retrato.'}</p><div class="mg">${p.g.map(k=>{const a=F.album.find(x=>x.f===k);return a?`<button data-img="${k}"><img src="img/${k}.m.jpg" alt="${e(a.t)}"><span>${e(a.t)}</span></button>`:''}).join('')}</div>`:''}
  ${p.s?.length?`<h3 style="margin-top:28px">De dónde lo sabemos</h3>${p.s.map(i=>{const s=SRC[i];return`<div class="sr">${s.img?`<button data-s="${i}"><img src="src/${s.img}.jpg" alt="Pantallazo de la fuente"></button>`:'<span></span>'}<div><p><b>${e(s.t)}</b></p>${s.q?`<p><em>«${e(s.q)}»</em></p>`:''}<p>${s.img?`<button data-s="${i}" style="text-decoration:underline;color:var(--famt)">Ampliar</button> · `:''}${s.u?`<a href="${e(s.u)}" target="_blank" rel="noopener">Abrir la página original</a>`:''}</p></div></div>`}).join('')}`:''}</div></div>`)}
function foto(src,t,d,u,nav){abre($('#foto'),`<div class="x">${nav?'<button data-n="-1">Anterior</button><button data-n="1">Siguiente</button>':''}<button data-x>Cerrar</button></div>${src?`<img src="${src}" alt="${e(t)}">`:''}<div class="pie"><b>${e(t)}</b><p>${e(d)}</p>${u?`<a href="${e(u)}" target="_blank" rel="noopener">Abrir la página original</a>`:''}</div>`)}
const verA=i=>{pos=(i+lista.length)%lista.length;const a=lista[pos];foto(`img/${a.f}.jpg`,a.t,[a.y,a.c,a.a&&'Foto: '+a.a].filter(Boolean).join('. ').replace(/\.\./g,'.'),a.u,1)};
document.addEventListener('click',ev=>{const q=ev.target.closest('[data-t]');if(q){q.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===q));$('#tiempo ol').classList.toggle('sf',!!q.dataset.t);lados()}const b=ev.target.closest('button');if(ev.target.tagName==='DIALOG')return ev.target.close();if(!b)return;const D=b.dataset;
  if('x'in D)b.closest('dialog').close();else if(D.p)ficha(D.p);
  else if(D.s){const s=SRC[D.s];if(s.img)foto(`src/${s.img}.jpg`,s.t,[s.q&&'«'+s.q+'»',s.d].filter(Boolean).join(' '),s.u);else foto('',s.t,[s.q&&'«'+s.q+'»',s.d].filter(Boolean).join(' '),s.u)}
  else if(D.img){const cl=D.img;const a=F.album.find(x=>x.f===cl);a?(filtro='',galeria(),verA(lista.indexOf(a))):foto(`img/${cl}.jpg`,b.querySelector('img').alt,b.querySelector('.pf')?.textContent||'','')}
  else if(D.a)verA(+D.a);else if(D.n)verA(pos+ +D.n);
  else if('k'in D){filtro=D.k;document.querySelectorAll('.fil button').forEach(x=>x.classList.toggle('on',x===b));galeria()}
  else if(D.i)location.hash=D.i});
document.addEventListener('keydown',ev=>{if($('#foto').open&&$('[data-n]')){if(ev.key==='ArrowRight')verA(pos+1);if(ev.key==='ArrowLeft')verA(pos-1)}});
pinta();lados();
let listo=0;
function vista(){const v=location.hash.slice(1),w=v&&v!=='arbol'&&document.getElementById(v);document.body.classList.toggle('va',!w);document.querySelectorAll('#sec button').forEach(b=>b.setAttribute('aria-current',b.dataset.i===(w?v:'arbol')));$(`#sec [aria-current=true]`)?.scrollIntoView({block:'nearest',inline:'center'});
  if(w){const ir=()=>location.hash.slice(1)===v&&w.scrollIntoView({behavior:'instant'});let q=0;const no=()=>{q=1};['wheel','touchstart','pointerdown','keydown'].forEach(x=>addEventListener(x,no,{once:true,passive:true}));ir();[120,350,800,1500].forEach(t=>setTimeout(()=>q||ir(),t))}else{scrollTo(0,0);if(!listo){listo=1;ve(...F.centro,ini(),0)}else pon()}}
addEventListener('hashchange',vista);lineas();vista();document.fonts?.ready.then(lineas);addEventListener('load',lineas);
new ResizeObserver(()=>document.body.classList.contains('va')&&pon()).observe(V);
// el menú sigue la lectura
const mira=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&!document.body.classList.contains('va')){document.querySelectorAll('#sec button').forEach(b=>b.setAttribute('aria-current',b.dataset.i===x.target.id));const b=$('#sec [aria-current=true]');if(b)$('#sec').scrollTo({left:b.offsetLeft-60,behavior:'smooth'})}}),{rootMargin:'-20% 0px -75% 0px'});
document.querySelectorAll('#m section[id]').forEach(x=>mira.observe(x));
// pasar fotos con el dedo
let x0=null;$('#foto').addEventListener('touchstart',ev=>{x0=ev.touches.length===1?ev.touches[0].clientX:null},{passive:true});
$('#foto').addEventListener('touchend',ev=>{if(x0===null)return;const d=ev.changedTouches[0].clientX-x0;if(Math.abs(d)>60&&$('#foto [data-n]'))verA(pos+(d<0?1:-1))});
}
