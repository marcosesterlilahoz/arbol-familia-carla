// Motor para "las otras casas": familias del pueblo con nuestros apellidos, puestas
// debajo del árbol. No está probado que sean parientes, y la web lo dice.
// Se usa así, desde otro fichero:
//   const {N,X,CASA,arma}=globalThis.X.casas;
//   N('clave','Nombre Apellido', 0, 1890, 'labrador', 'Calle Mayor, 4', 'Un párrafo.', ['fuente']);
//   CASA('arus',{t:'La casa de la calle Mayor', a:'padre', b:'madre', k:[{a:'hijo1'},{a:'hijo2'}]});
//   arma();   // al final de todo, una sola vez
{
const {P,FAM}=globalThis.X;
const LISTA={arus:[],gomez:[]};
// N: una persona. fem 1 si es mujer. y el año de nacimiento, 0 si no se sabe.
const N=(k,n,fem,y,oficio,casa,texto,fuentes)=>{P[k]={n,fem,rel:oficio||('Vecin'+(fem?'a':'o')),cer:'prob',
 y:y?`Nacid${fem?'a':'o'} hacia ${y}`:'',mote:casa||'',
 d:[y&&['Nació','hacia '+y],oficio&&['Trabajo',oficio],casa&&['Vivía en',casa]].filter(Boolean),
 p:[].concat(texto||[]),s:fuentes||[],r:[]}};
// X: alguien que existió seguro pero no sabemos su nombre
const X=(k,n,rel,texto,fem)=>{P[k]={n,fem,rel,cer:'prob',mis:1,cl:'Existió seguro, falta su nombre',y:'',d:[],p:[texto],s:[],r:[]}};
const CASA=(rama,c)=>LISTA[rama].push(c);
function arma(){
 const ANCHO=k=>P[k].abu?320:P[k].viv?172:P[k].f?250:212, HUECO=34, BODA=150, ALTO=380, MARGEN=200;
 const rel=(a,t,b)=>{if(P[a]&&P[b]&&!P[a].r.some(x=>x[1]===b))P[a].r.push([t,b])};
 const propio=n=>ANCHO(n.a)+(n.b?BODA+ANCHO(n.b):0);
 const ancho=n=>Math.max(propio(n),(n.k||[]).reduce((t,q)=>t+ancho(q)+HUECO,-HUECO));
 const hondo=n=>1+Math.max(0,...(n.k||[]).map(hondo));
 const claves=n=>[n.a,n.b,...(n.k||[]).flatMap(claves)].filter(Boolean);
 const pon=(n,x,y,F)=>{const w=ancho(n),m=x+w/2;
  F.pos[n.a]=[n.b?m-BODA/2-ANCHO(n.a)/2:m,y];
  if(n.b){F.pos[n.b]=[m+BODA/2+ANCHO(n.b)/2,y];{const v=[n.a,n.b,n.s?1:0];v.esCasa=1;F.bodas.push(v)}
   rel(n.a,n.s?'Se casó con':'¿Se casó con?',n.b);rel(n.b,n.s?'Se casó con':'¿Se casó con?',n.a)}
  const K=n.k||[];let q=m-K.reduce((t,z)=>t+ancho(z)+HUECO,-HUECO)/2;
  for(const z of K){pon(z,q,y+ALTO,F);q+=ancho(z)+HUECO;
   {const v=[n.b?n.a+'+'+n.b:n.a,z.a,z.c?1:0];v.esCasa=1;F.lin.push(v)}
   for(const p of [n.a,n.b])if(p){rel(p,z.c?'Hijos':'¿Hijos?',z.a);rel(z.a,z.c?'Padres':'¿Padres?',p)}
   for(const o of K)if(o!==z)rel(z.a,'¿Hermanos?',o.a)}};
 for(const rama in LISTA){const C=LISTA[rama];if(!C.length)continue;const F=FAM[rama];
  const COLOR='#7d7169';
  // La primera vez guardamos dónde acaba la familia. Cada llamada vuelve a colocar
  // TODAS las casas desde ahí, para que no se apilen bloques sueltos.
  if(F.baseCasas===undefined){F.baseCasas=F.mundo[1];F.anchoCasas=F.mundo[0]}
  const marca=(a,v)=>{v.esCasa=1;a.push(v);return v};
  for(const campo of ['grupos','eras','ir','panel','lin','bodas'])
   F[campo]=F[campo].filter(v=>!v.esCasa);
  const MH=F.baseCasas, MW=Math.max(F.anchoCasas,6200);
  F.frente=MH;
  marca(F.grupos,[MW/2,MH+110,F.tcasas||'Las otras casas del pueblo',COLOR]);
  marca(F.eras,[MH+90,F.ecasas||'Vecinos con nuestros apellidos']);
  let y=MH+330, maxx=F.anchoCasas;
  let fila=[],x=MARGEN;
  const suelta=()=>{if(!fila.length)return;let q=MARGEN,al=0;
   for(const c of fila){const ns=c.n||[c];let z=q;
    for(const n of ns){pon(n,z,y,F);z+=ancho(n)+HUECO;al=Math.max(al,hondo(n)*ALTO)}
    const ks=ns.flatMap(claves);ks.forEach(k=>F.col[k]=COLOR);marca(F.panel,[ks,COLOR,c.t||'']);
    if(!c.sueltos)for(const a of ns)for(const b of ns)if(a!==b)rel(a.a,'¿Hermanos?',b.a);
    q+=c.w+130}
   maxx=Math.max(maxx,q);y+=al+150;fila=[];x=MARGEN};
  for(const c of C){c.w=(c.n||[c]).reduce((t,n)=>t+ancho(n)+HUECO,-HUECO);
   if(fila.length&&x+c.w>MW-MARGEN){suelta();}
   fila.push(c);x+=c.w+130}
  suelta();
  F.mundo=[Math.max(F.anchoCasas,maxx+MARGEN),y+20];
  marca(F.ir,[F.icasas||'Las otras casas',Math.min(MW,F.anchoCasas)/2,MH+560]);}
}
globalThis.X.casas={N,X,CASA,arma,LISTA};
}
