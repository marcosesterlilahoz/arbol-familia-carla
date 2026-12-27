// Repaso de errores. Va lo último de todo y manda sobre lo anterior.
{
const {SRC,P,FAM}=globalThis.X,A=FAM.arus,G=FAM.gomez;
// --- 1. Textos cortados a mitad de palabra
const limpia=s=>{if(!s)return s;s=String(s).replace(/\s+$/,'');
 if(/[a-záéíóúñ,]$/i.test(s)&&!/[.!?»)]$/.test(s)&&s.length>35){const i=s.lastIndexOf(' ');if(i>20)s=s.slice(0,i)}
 return s.replace(/[\s,;]+$/,'')};
for(const F of [A,G])for(const a of F.album){a.t=limpia(a.t);a.a=limpia(a.a);a.y=limpia(a.y);a.c=limpia(a.c);
 if(/^sin fecha/i.test(a.y||''))a.y='Sin fecha';
 if(/Army Map Service/.test(a.a||''))a.a='Army Map Service de Estados Unidos. Publicada por el Instituto Geográfico Nacional, CC BY 4.0';
 if(/Diputación Provincial de Cáceres/.test(a.a||''))a.a='Colección de la Diputación Provincial de Cáceres';
 if(/Juan Ramón Marchena/.test(a.a||''))a.a='Colección de Juan Ramón Marchena Pérez, Archivo de la Diputación de Cáceres';}
{const b=A.album.find(a=>a.f==='bg01');if(b)b.t='Benaguasil, el casco viejo desde el aire';}

// --- 2. La página de los Gómez tenía capítulos copiados de la otra
G.caps=G.caps.filter(c=>!/Por qué llevamos dos apellidos|Un apellido que es una pista|Lo que sabemos hoy/.test(c.h));
G.caps.push(
 {h:'Lo que sabemos hoy',p:['Esta página empieza por el final: Carla y Pablo, su madre Ana María y sus abuelos maternos, Felipe Gómez Martínez y Ángeles Navarro Cangas. Todo eso lo ha contado la familia y es seguro.','De ahí para atrás se abren cuatro bisabuelos de los que sabemos que existieron, porque sus apellidos llegaron hasta aquí, pero no sabemos ni sus nombres ni de qué pueblo eran.','La otra mitad de la familia, los Arús y los Castillo, tiene su propia página.'],s:['familia']},
 {h:'Por qué llevamos dos apellidos',p:['En España cada persona lleva el primer apellido de su padre y el primero de su madre. Para buscar es una suerte enorme: el apellido de una mujer no se pierde al casarse, como pasa en casi toda Europa.','Por eso, aunque no sepamos sus nombres, sabemos seguro que el padre de Felipe se apellidaba Gómez y su madre Martínez, y que el padre de Ángeles se apellidaba Navarro y su madre Cangas. Cada hueco del árbol es una pregunta con respuesta posible.'],s:['familia']},
 {h:'Un apellido raro y tres de los más corrientes',p:['Cangas lo llevan unas 430 personas en toda España. Es tan raro que, cuando aparezca uno en un papel antiguo, será casi seguro de la familia.','Gómez, Martínez y Navarro son justo lo contrario: entre los tres suman más de un millón y medio de personas. Con ellos, un nombre suelto no demuestra nada; hace falta además el pueblo, la casa o la edad.','Por eso toda la esperanza de esta rama está en el apellido Cangas.'],s:['ine']});

// --- 3. Datos mal dichos
{const m=G.origen.ap.find(x=>x.n==='Martínez');if(m)m.t=m.t.replace('El tercero más frecuente de España, y el más corriente de los ocho.','El sexto apellido más frecuente de España, y el más corriente de los ocho.')}
{const a=A.origen.ap.find(x=>x.n==='Arús');if(a)a.mapa=[['Molins de Rei',12],['Cerdanyola del Vallès',13],['Ripollet',11],['Rubí',10],['Martorell',6]];}
{const c=A.caps.find(x=>/Benaguasil: la pista/.test(x.h));if(c){
 c.p[1]='Allí nacieron 207 personas con el apellido Cervera: en proporción, noventa y una veces más que en la media de España. Y 136 con Castillo, ocho veces y media más de lo normal. Sumando los dos apellidos, ningún pueblo de la provincia se le acerca, aunque en Vilamarxant, que está al lado, hay todavía más Cervera en proporción: es el segundo sitio donde habría que mirar.';
 c.p[3]='Requena, en cambio, no destaca para estos dos apellidos. Si la familia también es de Requena, será por la otra rama: los Gómez o los Navarro.';}}

// --- 4. Luis Arús fuera del dibujo del árbol: no está probado que sea hermano
delete A.pos.luisA;delete A.col.luisA;
A.panel=A.panel.map(([ks,c,t])=>[ks.filter(k=>k!=='luisA'),c,t]);
A.lin=A.lin.filter(([a,b])=>a!=='luisA'&&b!=='luisA');A.bodas=A.bodas.filter(([a,b])=>a!=='luisA'&&b!=='luisA');
for(const k in P)if(P[k].r)P[k].r=P[k].r.filter(x=>x[1]!=='luisA');
{const c=A.caps.find(x=>/Luis Arús Rodríguez/.test(x.h));if(c)c.p[2]='No sabemos si es de la familia, y por eso no lo hemos dibujado en el árbol. Pero el apellido es tan raro y la época cuadra tan bien que, si alguien en casa recuerda un tío Luis, aquí hay un hilo del que tirar.';}

// --- 5. Lo que la página promete y lo que enseña
for(const [F,q] of [[A,'Esta página es la familia del padre de Carla: los Arús y los Castillo. La de la madre, los Gómez y los Navarro, va aparte.'],[G,'Esta página es la familia de la madre de Carla: los Gómez y los Navarro. La del padre, los Arús y los Castillo, va aparte.']]){
 const c=F.caps.find(x=>x.h==='Lo que sabemos hoy');if(c&&!c.p.some(p=>/va aparte/.test(p)))c.p.push(q);}
{const c=A.caps.find(x=>x.h==='Lo que sabemos hoy');if(c)c.p[1]='De ahí para atrás se abren cuatro bisabuelos de los que sabemos que existieron, porque sus apellidos llegaron hasta aquí, pero todavía no sabemos ni sus nombres ni de qué pueblo eran.';}

// --- 6. El dato de archivo que estaba mal y manda a la familia al sitio equivocado
A.limite='De la familia misma sabemos hasta los abuelos. De los bisabuelos solo conocemos el apellido. Lo que sale debajo del árbol son vecinos de los pueblos con nuestros apellidos: gente real, pero sin ningún papel que los una a la familia. Lo siguiente está en «Para preguntar».';
G.limite=A.limite;
G.caps.push({h:'Un aviso para quien vaya a buscar',p:['Requena pasó de la provincia de Cuenca a la de Valencia en 1851. Pero sus parroquias siguieron dependiendo del obispado de Cuenca hasta mediados del siglo XX.','Eso importa mucho a la hora de buscar: los papeles civiles antiguos pueden estar en Cuenca, y los libros de bautismos siguieron rigiéndose desde allí durante otro siglo. El propio archivo de Requena dice que su archivo arciprestal está hoy en la iglesia del Carmen del pueblo.','Es el tipo de detalle que ahorra un viaje en balde.'],s:[]});
}
{
const {SRC,FAM}=globalThis.X,A=FAM.arus,G=FAM.gomez;
SRC.lopez1788={t:'El mapa del Reino de Valencia de Tomás López, 1788',c:'el mapa de 1788',d:'Tomás López, 1788. Dominio público',
 q:'Mojón divisorio de Castilla y Valencia',u:'https://commons.wikimedia.org/wiki/Category:Maps_of_the_Kingdom_of_Valencia'};
A.fuentes.push('lopez1788');G.fuentes.push('lopez1788');
const C={h:'Dos reinos, sesenta kilómetros',p:[
 'Hay un detalle que a primera vista no se ve y que lo cambia todo. Hasta 1851, Requena no era valenciana: pertenecía a Castilla, a la provincia de Cuenca, y sus parroquias al obispado de Cuenca. Benaguasil, en cambio, siempre fue del Reino de Valencia.',
 'O sea que las dos mitades de esta familia vivían en reinos distintos, con leyes distintas y lengua distinta, separadas por sesenta kilómetros. En el mapa de Tomás López de 1788 todavía se lee, entre los dos pueblos, «mojón divisorio de Castilla y Valencia».',
 'Que acabaran juntas en Carla y en Pablo, dos siglos después, tiene su gracia.'],s:['lopez1788']};
A.caps.push(C);G.caps.push({...C});
}
{
const {SRC,FAM}=globalThis.X,A=FAM.arus,G=FAM.gomez;
SRC.libros={t:'Qué libros de bautismo se conservan',c:'el índice de parroquias',d:'raicesreinovalencia.com, índice de parroquias digitalizadas',
 q:'Requena, San Nicolás: índice de bautismos desde 1532',u:'https://www.raicesreinovalencia.com/sala/parroquias/indexadas/parroquias_digit.php'};
G.fuentes.push('libros');
G.caps.push({h:'Hasta dónde se podría llegar',p:[
 'El libro de bautismos más antiguo que se conserva de Requena es de 1532. Los matrimonios arrancan en 1564 y los difuntos en 1554.',
 'O sea que, si la familia es de Requena y los papeles acompañan, se podría llegar casi al siglo XVI. Cinco siglos. Está todo en la parroquia y en el archivo del pueblo, no en internet, pero existe.',
 'En Benaguasil es distinto: el pueblo era morisco y lo vaciaron en 1609, así que allí casi nada es anterior a la repoblación de 1611 y 1613.'],s:['libros']});
A.caps.push({h:'Hasta dónde se podría llegar',p:[
 'Benaguasil tiene una historia que corta en seco: era un pueblo morisco, y en 1609 echaron a sus vecinos. Se repobló con cartas de 1611 y 1613, y casi todos los apellidos de hoy arrancan ahí.',
 'Así que el techo de esta rama está en el siglo XVII, y la pregunta bonita es si los Cervera llegaron con aquellos repobladores.',
 'Del apellido Arús, en cambio, la mina está en Barcelona: FamilySearch tiene indexados más de ochocientos mil bautismos de esa provincia.'],s:['libros']});
}
{
// Cada página se queda con los recuerdos de su pueblo, y se limpian dos textos.
const {FAM}=globalThis.X,A=FAM.arus,G=FAM.gomez;
const R=A.recuerdos;
const esBen=r=>/Benaguasil|Camp de Túria|huerta valenciana|cebolla/i.test((r.k||'')+' '+(r.h||''));
const comun=r=>/Requena, Benaguasil|Requena frente a Benaguasil/i.test(r.k||'');
A.recuerdos=R.filter(r=>esBen(r)||comun(r));
G.recuerdos=R.filter(r=>!esBen(r)||comun(r));
// dos frases que no debían estar
for(const F of [A,G])for(const r of F.recuerdos){
 r.p=String(r.p||'')
  .replace(/Los abuelos la recuerdan como/g,'Quien lo vivió lo recuerda como')
  .replace(/\s*Aviso importante:\s*/g,' ')
  .replace(/Benaguasil NO es/g,'Benaguasil no es')
  .replace(/Conviene saberlo para no atribuirlas a los abuelos de joven\.?/g,'')
  .replace(/Muchos abuelos reconocen/g,'Mucha gente de allí reconoce')
  .replace(/\s{2,}/g,' ').trim();
}
A.tr='Así se vivía en Benaguasil';G.tr='Así se vivía en Requena';
}
{
const {SRC,FAM}=globalThis.X,A=FAM.arus;
SRC.repobla={t:'La repoblación de Benaguasil, 1611 y 1613',c:'el estudio de la repoblación',d:'Grau Escrihuela, revista Hispania, 1998',
 q:'ha restat despoblada y deserta la present Vila de Benaguazir',u:'https://aurelioalonsodura.wordpress.com/investigaciones-ineditas/los-senores-de-benaguacil-y-alcaides-del-castillo/'};
A.fuentes.push('repobla');
A.caps.push({h:'El pueblo se quedó vacío, y lo volvieron a llenar',p:[
 'En 1609 el rey expulsó de España a los moriscos, los musulmanes convertidos a la fuerza. Benaguasil tenía entonces doscientas cincuenta casas moriscas y ninguna cristiana. De un día para otro se quedó vacío. La carta de repoblación lo dice sin rodeos: «ha restat despoblada y deserta la present Vila de Benaguazir».',
 'El 9 de octubre de 1611 llegaron ciento treinta y dos pobladores nuevos. Año y medio después, en abril de 1613, solo quedaban setenta y seis: a muchos no les salió bien. Tres de cada cuatro eran labradores y casi todos valencianos.',
 'Eso significa que casi todos los apellidos de Benaguasil, los Cervera incluidos, arrancan ahí. La pregunta bonita es si algún Cervera venía en aquella lista de 1611. Los nombres existen, en el archivo de los duques de Medinaceli, pero no están en internet.'],s:['repobla']});
A.preg.push('¿Venían los Cervera en la repoblación de Benaguasil de 1611? La lista de pobladores está en el Archivo Ducal de Medinaceli y nadie la ha publicado.');
}
{
// Las casas del pueblo son mucho más anchas que la familia, así que la familia
// se quedaba en una esquina. La centramos sobre todo el ancho del lienzo.
for(const F of [globalThis.X.FAM.arus,globalThis.X.FAM.gomez]){
 const base=F.baseCasas;if(!base)continue;
 const fam=Object.keys(F.pos).filter(k=>F.pos[k][1]<base);
 if(!fam.length)continue;
 const xs=fam.map(k=>F.pos[k][0]);
 const centro=(Math.min(...xs)+Math.max(...xs))/2, d=F.mundo[0]/2-centro;
 if(Math.abs(d)<40)continue;
 for(const k of fam)F.pos[k][0]+=d;
 for(const g of F.grupos)if(!g.esCasa)g[0]+=d;
 for(const i of F.ir)if(!i.esCasa)i[1]+=d;
}
}
{
// Que los capítulos se lean como una historia, de lo cercano a lo antiguo.
const {FAM}=globalThis.X;
const ordena=(F,orden)=>{
 const resto=F.caps.filter(c=>!orden.includes(c.h));
 F.caps=orden.map(h=>F.caps.find(c=>c.h===h)).filter(Boolean).concat(resto);
};
ordena(FAM.arus,[
 'Lo que sabemos hoy',
 'Por qué llevamos dos apellidos',
 'El apellido Arús lleva a Barcelona',
 'Los Arús bajaron tarde, y eso se puede medir',
 'La Arús más antigua con fecha: 1819',
 'Un Arús en Valencia, en 1933',
 'Un Luis Arús Rodríguez, en 1957',
 'Dos Arús que no son de la familia',
 'Un apellido que es una pista',
 'Benaguasil: la pista que sí encaja',
 'Ciento dos de setecientos sesenta y tres',
 'Los Castillo de Benaguasil, desde 1868',
 'Cuatro de los dieciséis mayores propietarios eran Cervera',
 'Tres casillas seguidas en el mapa',
 'El apellido doble sigue allí',
 '¿De cuál de los tres pueblos?',
 'El pueblo se quedó vacío, y lo volvieron a llenar',
 'Dos reinos, sesenta kilómetros',
 'Hasta dónde se podría llegar']);
ordena(FAM.gomez,[
 'Lo que sabemos hoy',
 'Por qué llevamos dos apellidos',
 'Felipe y Dionisio, juntos, en Requena',
 'Requena, y esta vez con papeles',
 'Requena no es un pueblo, son diez',
 'Un apellido raro y tres de los más corrientes',
 'El pueblo de los Cangas está donde nadie lo esperaba',
 'Los anuarios, o quién era quién en cada pueblo',
 'Dos mil trescientos vecinos, leídos uno a uno',
 'Cómo se llamaba la gente entonces',
 'Cómo era un libro de nacimientos de entonces',
 'Los dos apellidos, ya juntos, hace dos siglos',
 'Mil ochocientos cuarenta y uno: cinco generaciones de golpe',
 'Dos reinos, sesenta kilómetros',
 'Hasta dónde se podría llegar',
 'Un aviso para quien vaya a buscar']);
// y el primer capítulo de los Arús, sin prometer de más
const c=FAM.arus.caps.find(x=>x.h==='Benaguasil: la pista que sí encaja');
if(c)c.h='Benaguasil, la primera pista';
}
{
// Corrección: no existe ningún «Miguel Cervera Durá» en los papeles. El concejal
// de 1896 era Miguel Cervera, y en la lista de 1882 el único Miguel Cervera del
// pueblo es Miguel Cervera Arrué. Y Juan Bautista sale dos veces, en dos fichas.
const {P,FAM}=globalThis.X,A=FAM.arus;
if(P.c_miguel){P.c_miguel.n='Miguel Cervera Arrué';
 P.c_miguel.p=['En noviembre de 1896 era concejal de Benaguasil: lo nombra, junto a los otros ocho del ayuntamiento, un papel de la Gaceta de Madrid.','El papel solo dice «Miguel Cervera». Que fuera Arrué lo deducimos de que en el censo del pueblo de 1882 no hay ningún otro Miguel Cervera.'];
 P.c_miguel.cer='prob';}
// quitar el Juan Bautista repetido de los anuarios y dejar solo el de la Gaceta
if(P.an_jbca&&P.c_juanb){
 P.c_juanb.p=['Fue alcalde constitucional de Benaguasil. El 24 de octubre de 1905 firmó un documento oficial del pueblo, y en 1908 seguía siéndolo según los anuarios del comercio.',
  'Era uno de cuatro hermanos Cervera Arrué que votaban en Benaguasil en 1882: Juan Bautista, Luis, Miguel y Victoriano.'];
 P.c_juanb.rel='alcalde de Benaguasil';
 delete P.an_jbca;
 for(const F of [A]){
  delete F.pos.an_jbca;delete F.col.an_jbca;
  F.panel=F.panel.filter(p=>{p[0]=p[0].filter(k=>k!=='an_jbca');return p[0].length});
  F.lin=F.lin.filter(l=>l[0]!=='an_jbca'&&l[1]!=='an_jbca');
  F.bodas=F.bodas.filter(b=>b[0]!=='an_jbca'&&b[1]!=='an_jbca');
 }
 for(const k in P)if(P[k].r)P[k].r=P[k].r.filter(r=>r[1]!=='an_jbca');
}
const c=A.caps.find(x=>x.h==='Cuatro de los dieciséis mayores propietarios eran Cervera');
if(c)c.p[1]='Y el alcalde del pueblo en 1905 y 1908 era Juan Bautista Cervera Arrué, uno de cuatro hermanos con esos dos apellidos que ya votaban allí en 1882.';
}
{
// === Segunda revisión: lo grave, arreglado ===
const {P,SRC,FAM}=globalThis.X;
const borra=(...ks)=>{for(const k of ks){delete P[k];
 for(const F of [FAM.arus,FAM.gomez]){
  delete F.pos[k];delete F.col[k];
  F.panel=F.panel.filter(p=>{p[0]=p[0].filter(x=>x!==k);return p[0].length});
  F.lin=F.lin.filter(l=>l[0]!==k&&l[1]!==k&&!String(l[0]).split('+').includes(k));
  F.bodas=F.bodas.filter(b=>b[0]!==k&&b[1]!==k);
 }}
 for(const x in P)if(P[x].r)P[x].r=P[x].r.filter(r=>!ks.includes(r[1]));
};
// 1. Dos personas citadas a un papel que no las nombra.
borra('a_isidoro','a_miguel');
// 2. Los nombres que salían de papeles de juzgado. No van en la web.
borra('q_atanasio','q_atanasio2','q_juan','q_emilio','q_nicolasa','q_elisa','q_jose','q_fco','q_carmen');
// 3. Genaro: el papel dice juez, no escribano.
if(P.r_genaro){P.r_genaro.rel='juez de primera instancia';
 P.r_genaro.d=(P.r_genaro.d||[]).filter(x=>x[0]!=='Trabajo').concat([['Trabajo','juez de primera instancia']]);}
// 4. Los cuatro de 1646 son Gómez y Martínez, de La Pobla de Vallbona: a su página.
for(const k of ['b_gomes','b_vicent','b_viuda','b_miguel'])if(P[k]){
 P[k].mote='La Pobla de Vallbona, 1646';
 P[k].p=['Vecino de La Pobla de Vallbona en el vecindario de 1646, escrito en valenciano. Es la gente más antigua de toda la búsqueda con nombre y apellido.'];}
// 5. Las fechas estimadas, dichas como lo que son.
for(const k in P){const p=P[k];
 if(p.y&&/^Nacid[oa] hacia /.test(p.y)&&!(p.s||[]).includes('familia')){
  p.y=p.y.replace(/^Nacid[oa] hacia /,'Por el papel, de hacia ');}
 if(p.d)p.d=p.d.map(x=>x&&x[0]==='Nació'?['Debió de nacer',x[1]]:x);}
// 6. Lo del obispado de Cuenca: fue hasta 1957, no 1851.
for(const F of [FAM.arus,FAM.gomez])for(const c of F.caps)if(c.p)c.p=c.p.map(t=>String(t)
 .replace(/siguieron dependiendo del obispado de \*\*?Cuenca\*\*? hasta mediados del siglo XX/,'siguieron dependiendo del obispado de Cuenca hasta 1957')
 .replace(/hasta mediados del siglo XX/g,'hasta 1957')
 .replace(/Está todo en la parroquia y en el archivo del pueblo, no en internet, pero existe\./,
  'Parte está ya en internet y gratis: el padrón de 1857 y los libros del registro civil de 1837 a 1870. Lo anterior está en la parroquia y en el archivo del pueblo, pero existe.'));
// 7. Los rótulos de las bandas, que no decían lo que había debajo.
const rot={arus:['Otras casas con nuestros apellidos','Vecinos de Benaguasil, Llíria y Cataluña, de 1646 a 1935','Las otras casas'],
 gomez:['Otras casas con nuestros apellidos','Vecinos de Requena y su comarca, de 1837 a 1960','Las otras casas']};
for(const r in rot){const F=FAM[r],[t,e,i]=rot[r];
 for(const g of F.grupos)if(g.esCasa)g[2]=t;
 for(const x of F.eras)if(x.esCasa)x[1]=e;
 for(const b of F.ir)if(b.esCasa)b[0]=i;}
}
{
// === El álbum: licencias, repetidas y pies cortados ===
const {FAM}=globalThis.X;
const COLAS=new Set(['de','del','la','el','los','las','en','y','a','con','por','para','un','una','desde','hacia','que','al','sobre','entre']);
const limpiaPie=s=>{if(!s)return s;s=String(s).replace(/[\s,;:·-]+$/,'');
 for(let i=0;i<3;i++){const m=s.match(/\s+([\wáéíóúñü.]+)$/i);
  if(m&&COLAS.has(m[1].toLowerCase())) s=s.slice(0,m.index).replace(/[\s,;:·-]+$/,''); else break}
 return s};
for(const F of [FAM.arus,FAM.gomez]){
 // fuera las que la licencia no deja reproducir
 F.album=F.album.filter(p=>!/\bND\b|NoDeriv|sin obra derivada/i.test(p.a||''));
 // fuera las repetidas
 const vistas=new Set();
 F.album=F.album.filter(p=>{if(vistas.has(p.f))return false;vistas.add(p.f);return true});
 for(const p of F.album){p.t=limpiaPie(p.t);p.a=limpiaPie(p.a);p.c=limpiaPie(p.c);
  // un enlace que no lleva a la foto no sirve de nada
  if(/GetCapabilities|\/fototeca\/?$|buscar\?|search\?$/i.test(p.u||''))p.u='';}
}
// cada pueblo, con sus fotos
const fuera=(F,re)=>{F.album=F.album.filter(p=>!re.test((p.t||'')+' '+(p.c||'')+' '+(p.k||'')))};
fuera(FAM.arus,/Requena|Utiel|vendimia|bobal|Siete Aguas/i);
fuera(FAM.gomez,/Benaguasil|Camp de Túria|Llíria|Vilamarxant|Terrassa|Sabadell|Molins|Ripollet|Cerdanyola|Vallès/i);
}
{
// El apellido Cangas, contado bien: no es viejo en Extremadura, se mueve en el XIX.
const {SRC,FAM}=globalThis.X,G=FAM.gomez;
SRC.arroyo={t:'Un solo Cangas en todo el archivo de Mérida-Badajoz',c:'el archivo de Mérida-Badajoz',
 d:'Archivo Eclesiástico de Mérida-Badajoz. Se buscó «Cangas» en 255 inventarios de 162 pueblos, unas 180.000 líneas, y en el catálogo de la Orden de Santiago de 1528 a 1871',
 q:'23 1889 Severino Cangas Cordero e Isabel García Machio',
 u:'https://archivoeclesiastico.meridabadajoz.net/wp-content/uploads/2025/07/Arroyo-de-San-Servan.pdf'};
G.fuentes.push('arroyo');
const c=G.caps.find(x=>/Cangas está donde nadie/.test(x.h));
if(c){c.h='El apellido Cangas, y por dónde se movió';
 c.p=['Cangas es el apellido raro de esta familia: lo llevan cuatrocientas treinta personas en toda España. Y durante un tiempo creímos que venía de Extremadura, porque el pueblo donde más hay, con diferencia, es Arroyo de San Serván, al lado de Mérida: allí es de uno de cada treinta y seis nacidos.',
  'Pero eso no se sostiene, y conviene decirlo. Se ha buscado «Cangas» en los inventarios de ciento sesenta y dos pueblos de la diócesis de Mérida-Badajoz, unas ciento ochenta mil líneas, y en el catálogo de la Orden de Santiago desde 1528. Aparece una sola vez: Severino Cangas Cordero, casado en Arroyo en 1889.',
  'O sea que allí el apellido tampoco es antiguo: entra en el siglo XIX y luego se multiplica, como pasa cuando llega una familia y echa raíces.',
  'Y en Valencia pasa lo mismo, y en las mismas fechas. Los Cangas que hemos encontrado aquí, Ángeles, Nunila y Juan, llevan todos el segundo apellido Larrinúa, y Nunila nació en Vizcaya.',
  'Así que el apellido es del norte, de Asturias y del País Vasco, y en el siglo XIX baja por dos caminos distintos: uno hacia Extremadura y otro hacia Valencia. El de esta familia es el segundo.'];
 c.s=['arroyo','maestra34'];}
}
{
// El matiz que faltaba sobre los Cangas, con los números del INE.
const {FAM}=globalThis.X,G=FAM.gomez;
const c=G.caps.find(x=>/apellido Cangas, y por dónde/.test(x.h));
if(c)c.p.splice(4,0,'Los números lo confirman. En Valencia no consta ni una sola persona nacida con el apellido Cangas, y sin embargo viven aquí seis que lo llevan de primero y trece de segundo. Es decir: llegaron de fuera, y el apellido se transmite sobre todo por vía de madre. Que es exactamente el caso de la abuela, Ángeles Navarro Cangas.');
}
{
// «Año a año» con los momentos de la propia familia, marcados con n:1.
const {FAM}=globalThis.X,A=FAM.arus,G=FAM.gomez;
G.tiempo.push(
 {y:'hacia 1750',t:'Tomás Gómez, el más antiguo con nombre',d:'La partida de una boda de Requena de 1841 nombra, como bisabuelo del novio, a un Tomás Gómez. Es la persona más antigua que hemos podido poner en este árbol.',u:'',n:1,k:'rc_tomas'},
 {y:'hacia 1825',t:'Un Gómez se casa con una Navarro',d:'Pedro Gómez y Victoriana Navarro, en Requena. Los dos apellidos de la madre de Carla, juntos por primera vez que sepamos.',u:'',n:1,k:'g_pedro'},
 {y:'24 de abril de 1841',t:'La boda que nombra a cinco generaciones',d:'Se casan Bonifacio Gómez, de treinta y cuatro años y viudo, y Eusebia Juana Martínez, de veinticuatro. La partida nombra a sus padres y a sus cuatro abuelos.',u:'',n:1,k:'rc_bonifacio'},
 {y:'1877',t:'Un Agustín Gómez Martínez vota en Requena',d:'Los dos apellidos del abuelo Felipe, en el mismo orden, en la lista de electores del pueblo.',u:'',n:1,k:'al_agustin'},
 {y:'1903 a 1911',t:'Bonifacio Gómez Navarro, cosechero de vinos',d:'Los anuarios del comercio lo listan tres años entre los que tenían viña y hacían vino en Requena.',u:'',n:1,k:'an_bonifacio'},
 {y:'septiembre de 1934',t:'Ángeles Cangas, maestra en dos aldeas de Requena',d:'La Gaceta de Madrid la destina al Rebollar y al Villar. Se llama como la abuela, y el apellido Cangas casi no existe.',u:'',n:1,k:'ca_angeles'},
 {y:'1959',t:'Un Dionisio Gómez Martínez en Batadejos',d:'Un anuncio del Boletín lo sitúa en esa aldea del término de Requena.',u:'',n:1},
 {y:'1992',t:'Felipe y Dionisio, nombrados juntos',d:'El Ayuntamiento de Requena publica los lindes del camino de los Molinos y nombra a «Dionisio i Felipe Gómez Martínez». Los dos hermanos, en el pueblo.',u:'',n:1});
A.tiempo.push(
 {y:'1611 y 1613',t:'Benaguasil se vuelve a llenar',d:'Tras la expulsión de los moriscos el pueblo queda vacío. Llegan 132 pobladores nuevos; año y medio después quedan 76. De ahí arrancan casi todos los apellidos del pueblo.',u:'',n:1},
 {y:'1819',t:'Nace Antonia Arús Lluís',d:'En Terrassa. Murió en 1912 con noventa y tres años, en la calle Quemada, número 4. Es la Arús más antigua de la que tenemos fecha.',u:'',n:1,k:'t_antonia'},
 {y:'1868',t:'El primer Castillo de Benaguasil',d:'Antonio Castillo Inglés vota ya en el censo del pueblo, así que había nacido antes de 1843.',u:'',n:1,k:'bn_inges'},
 {y:'1882',t:'Ciento dos de setecientos sesenta y tres',d:'En la lista de electores de Benaguasil, uno de cada siete hombres del pueblo se apellida Castillo o Cervera.',u:'',n:1},
 {y:'1882',t:'El primer Castillo Cervera',d:'Manuel, contribuyente de Llíria. Es la primera vez que vemos juntos los dos apellidos de la abuela.',u:'',n:1,k:'l_manuelcc'},
 {y:'1905',t:'Un Cervera, alcalde de Benaguasil',d:'Juan Bautista Cervera Arrué firma como alcalde constitucional del pueblo, y seguía siéndolo en 1908.',u:'',n:1,k:'c_juanb'},
 {y:'1923',t:'Valentín Castillo Cervera, en Vilamarxant',d:'Los dos apellidos de la abuela, en su orden, en el pueblo de al lado.',u:'',n:1,k:'v_valentin'},
 {y:'1933',t:'Un Arús baja a Valencia',d:'Ramón Arús Net, camarero, natural de Barcelona y vecino de Alcira. La prueba de que el camino que esta familia necesita existía.',u:'',n:1,k:'a_ramon'});
const ROM={I:1,II:2,III:3,IV:4,V:5,VI:6,VII:7,VIII:8,IX:9,X:10,XI:11,XII:12,XIII:13,XIV:14,XV:15,XVI:16,XVII:17,XVIII:18,XIX:19,XX:20,XXI:21};
 const año=t=>{const y=String(t.y);
  if(/^hoy|^ahora/i.test(y))return 3000;
  const m=y.match(/(\d{3,5})/);
  if(m){let v=+m[1];if(/a\.\s?C\./.test(y))v=-v;return v}
  const r=y.match(/s\.?\s*([IVX]+)/i);
  if(r){const v=(ROM[r[1].toUpperCase()]||1)*100-50;return /a\.\s?C\./.test(y)?-v:v}
  return 0};
for(const F of [A,G])F.tiempo.sort((a,b)=>año(a)-año(b));
}
{
// Derechos de autor, en serio: fuera las que no podemos reproducir.
const {FAM}=globalThis.X;
// autores muertos después de 1945 siguen protegidos en España (80 años, ley vieja)
const VIVOS=/Izard|Co i de Triola|Flaquer|Estasen|Gonz[áa]lez Mart[íi]n-Gamero/i;
const CEC=/Gallardo i Garriga|Bordas i Altarriba|Salvany i Blanch|Ricart i Baguer|Dom[èe]nech i S[àa]bat|Sol[àa] i Andreu|Armengol i Bas|Vidal, Lluís Mari[àa]/;
for(const F of [FAM.arus,FAM.gomez]){
 F.album=F.album.filter(p=>{const a=p.a||'';
  if(/In Copyright|rightsstatements\.org\/vocab\/InC/i.test(a))return false;
  if(VIVOS.test(a))return false;
  return true});
 for(const p of F.album){
  if(CEC.test(p.a||''))p.a=p.a.replace(/[\s,;]+$/,'')+'. Arxiu Fotogràfic del Centre Excursionista de Catalunya, CC BY-NC-ND 4.0';
  p.a=String(p.a||'').replace(/^«?CC BY 4\.0 (ign|scne)\.es»?.*$/i,'Instituto Geográfico Nacional, CC BY 4.0')
   .replace(/^«?Public domain».*$/i,'Dominio público')
   .replace(/^drets.*$/i,'').replace(/^sin autor en la ficha[^,]*,?\s*/i,'').replace(/^\s*dominio\s*$/i,'Dominio público');
  if(!p.a)p.a='Dominio público';
 }
}
}
{
// De los que sí tienen fecha exacta en el papel, no digamos «debió de nacer».
const {P}=globalThis.X;
const exacta={ca_angeles:['12 de agosto de 1906','Nació el 12 de agosto de 1906'],
 ca_nunila:['28 de marzo de 1893','Nació el 28 de marzo de 1893'],
 t_antonia:['hacia 1819, y murió en 1912 con 93 años','Nacida hacia 1819']};
for(const k in exacta){const p=P[k];if(!p)continue;const [d,y]=exacta[k];
 p.y=y;p.d=(p.d||[]).map(x=>x&&/nacer|Nació/.test(x[0])?['Nació',d]:x);}
}
